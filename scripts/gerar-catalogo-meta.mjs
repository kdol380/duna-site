import fs from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
import vm from "node:vm";
import "../shop-core.js";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(scriptDir, "..");
const siteBase = "https://dunafragrancias.com.br";

const appSource = await fs.readFile(path.join(rootDir, "app.js"), "utf8");
const skincareSource = await fs.readFile(path.join(rootDir, "skincare.html"), "utf8");

function extractLiteral(source, declaration, openChar, closeChar) {
  const declarationIndex = source.indexOf(declaration);
  if (declarationIndex < 0) throw new Error(`Declaração não encontrada: ${declaration}`);
  const start = source.indexOf(openChar, declarationIndex + declaration.length);
  if (start < 0) throw new Error(`Início não encontrado para: ${declaration}`);

  let depth = 0;
  let quote = null;
  let escaped = false;
  for (let index = start; index < source.length; index += 1) {
    const char = source[index];
    if (quote) {
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === quote) quote = null;
      continue;
    }
    if (char === '"' || char === "'" || char === "`") {
      quote = char;
      continue;
    }
    if (char === openChar) depth += 1;
    if (char === closeChar) depth -= 1;
    if (depth === 0) return source.slice(start, index + 1);
  }
  throw new Error(`Fim não encontrado para: ${declaration}`);
}

function evaluateLiteral(literal) {
  return Function(`"use strict"; return (${literal});`)();
}

function decodeHtml(value = "") {
  return value
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&middot;|&#183;/gi, "·")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function slug(value = "") {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function csvCell(value) {
  const text = String(value ?? "").replace(/\r?\n/g, " ").trim();
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function fullName(product) {
  return product.marca ? `${product.marca} ${product.nome}` : product.nome;
}

function genderForMeta(value) {
  if (value === "Masculino") return "male";
  if (value === "Feminino") return "female";
  if (value === "Unissex") return "unisex";
  return "";
}

function feedRow(product, kind) {
  const name = fullName(product);
  const productSlug = globalThis.DunaShop.productURL(product).split("/").pop().replace(/\.html$/, "");
  const page = kind === "skincare" ? "skincare" : "catalogo";
  const productType = kind === "skincare"
    ? "Skincare"
    : (/body spray/i.test(product.nome) ? "Perfumes > Body Spray" : "Perfumes > Frasco");

  return {
    id: `${kind}-${productSlug}`,
    title: `${name} (${product.tamanho})`,
    description: product.desc || product.descricao || product.inspiracao || `${name} disponível na Duna Fragrâncias.`,
    availability: product.disponivel === false ? "out of stock" : "in stock",
    condition: "new",
    price: `${globalThis.DunaShop.cardPrice(product.preco).toFixed(2)} BRL`,
    link: `${siteBase}/produtos/${productSlug}`, // sem .html: é o endereço final (a Cloudflare redireciona o .html)
    image_link: `${siteBase}/${product.foto}`,
    brand: product.marca,
    product_type: productType,
    size: product.tamanho,
    gender: kind === "perfume" ? genderForMeta(product.genero) : "unisex",
    age_group: "adult",
    custom_label_0: kind,
    custom_label_1: product.disponivel === false ? "esgotado" : "disponivel",
  };
}

const perfumesLiteral = extractLiteral(appSource, "const PERFUMES =", "[", "]");
const perfumes = evaluateLiteral(perfumesLiteral);
const guideLiteral = extractLiteral(appSource, "const SKINCARE_GUIDE =", "{", "}");
const skincareGuide = evaluateLiteral(guideLiteral);

const skincare = [];
const cardPattern = /<article class="skin-card([^\"]*)">([\s\S]*?)<\/article>/g;
for (const match of skincareSource.matchAll(cardPattern)) {
  const classes = match[1] || "";
  const card = match[2];
  const image = card.match(/<img[^>]+src="([^"]+)"/i)?.[1];
  const brand = decodeHtml(card.match(/<p class="skin-brand">([\s\S]*?)<\/p>/i)?.[1]);
  const name = decodeHtml(card.match(/<h3>([\s\S]*?)<\/h3>/i)?.[1]);
  const paragraphs = [...card.matchAll(/<p(?![^>]*class="skin-brand")[^>]*>([\s\S]*?)<\/p>/gi)];
  const descriptionLine = decodeHtml(paragraphs[0]?.[1]);
  const priceText = decodeHtml(card.match(/<strong class="skin-price">([\s\S]*?)<\/strong>/i)?.[1]);
  const priceMatch = priceText.match(/R\$\s*([\d.,]+)/i);
  if (!image || !brand || !name || !priceMatch) continue;

  const price = Number(priceMatch[1].replace(/\./g, "").replace(",", "."));
  skincare.push({
    nome: name,
    marca: brand,
    preco: price,
    tamanho: descriptionLine.split("·").pop().trim(),
    foto: image,
    disponivel: !/is-soldout/i.test(classes),
    descricao: skincareGuide[name]?.serve || descriptionLine,
  });
}

const excluded = perfumes.filter((product) => !(typeof product.preco === "number" && product.preco > 0));
const rows = [
  ...perfumes
    .filter((product) => typeof product.preco === "number" && product.preco > 0)
    .map((product) => feedRow(product, "perfume")),
  ...skincare.map((product) => feedRow(product, "skincare")),
];

// Decants (só no feed do Google): mesma régua do app.js, preço do decant no tamanho padrão (DECANT_ML_PADRAO), igual ao da página do decant.
const decantSource = appSource.slice(appSource.indexOf("const DECANT_FRASCO ="), appSource.indexOf("const colNav ="));
const decants = vm.runInNewContext(`${decantSource};DECANTS;`, {
  DunaShop: globalThis.DunaShop,
  PERFUMES: perfumes,
  estaDisponivel: (product) => product && product.disponivel !== false,
  temPreco: (product) => typeof product.preco === "number" && product.preco > 0,
  ehBodySpray: (product) => /body spray/i.test(product.nome),
}, { timeout: 1000 });
const decantRows = decants.map((product) => {
  const row = feedRow(product, "decant");
  const ml = product.mlPadrao;
  return {
    ...row,
    title: `${product.marca} ${product.base} · Decant ${ml} ml`,
    product_type: "Perfumes > Decant",
    size: `${ml} ml`,
    gender: genderForMeta(product.genero),
  };
});

const requiredFields = ["id", "title", "description", "availability", "condition", "price", "link", "image_link", "brand"];
const ids = new Set();
for (const row of [...rows, ...decantRows]) {
  for (const field of requiredFields) {
    if (!row[field]) throw new Error(`Campo obrigatório vazio (${field}) no produto ${row.id || row.title || "sem identificação"}.`);
  }
  if (ids.has(row.id)) throw new Error(`ID duplicado no feed: ${row.id}`);
  ids.add(row.id);
  if (!/^(in stock|out of stock)$/.test(row.availability)) throw new Error(`Disponibilidade inválida: ${row.id}`);
  if (!/^\d+\.\d{2} BRL$/.test(row.price)) throw new Error(`Preço inválido: ${row.id}`);
  const productPath = new URL(row.link).pathname + ".html";
  await fs.access(path.join(rootDir, productPath));
  new URL(row.image_link);
  const imageRelativePath = new URL(row.image_link).pathname.replace("/duna-site/", "");
  try {
    await fs.access(path.join(rootDir, imageRelativePath));
  } catch {
    throw new Error(`Imagem inexistente no feed: ${imageRelativePath}`);
  }
}

const headers = [
  "id", "title", "description", "availability", "condition", "price", "link", "image_link",
  "brand", "product_type", "size", "gender", "age_group", "custom_label_0", "custom_label_1",
];
const csv = [
  headers.join(","),
  ...rows.map((row) => headers.map((header) => csvCell(row[header])).join(",")),
].join("\n") + "\n";

await fs.writeFile(path.join(rootDir, "catalogo-meta.csv"), csv, "utf8");

// Google Merchant Center (listagens grátis do Google Shopping): mesmo conteúdo, formato RSS 2.0.
// Categoria Google: 479 = Perfumes e colônias; 567 = Cuidados com a pele. Sem GTIN, então identifier_exists = no.
const xml = value => String(value ?? "").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "")
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// O Google aceita id de até 50 caracteres. Ids maiores viram 41 caracteres + "-" + 8 do hash (estável e único).
const googleId = (id) => id.length <= 50 ? id
  : `${id.slice(0, 41).replace(/-+$/, "")}-${createHash("sha1").update(id).digest("hex").slice(0, 8)}`;
const googleIds = new Set();
const googleItems = [...rows, ...decantRows].map((row) => {
  const gid = googleId(row.id);
  if (gid.length > 50 || googleIds.has(gid)) throw new Error(`ID inválido no feed do Google: ${gid}`);
  googleIds.add(gid);
  const fields = {
    "g:id": gid,
    "g:title": row.title.slice(0, 150),
    "g:description": row.description.slice(0, 5000),
    "g:link": row.link,
    "g:image_link": row.image_link.split("?")[0],
    "g:availability": row.availability.replace(/ /g, "_"),
    "g:condition": "new",
    "g:price": row.price,
    "g:brand": row.brand,
    "g:identifier_exists": "no",
    "g:google_product_category": row.custom_label_0 === "skincare" ? "567" : "479",
    "g:product_type": row.product_type,
    "g:gender": row.gender,
    "g:age_group": row.age_group,
    "g:size": row.size,
    "g:custom_label_0": row.custom_label_0,
    "g:custom_label_1": row.custom_label_1,
  };
  return "    <item>\n" + Object.entries(fields).filter(([, v]) => v).map(([k, v]) => `      <${k}>${xml(v)}</${k}>`).join("\n") + "\n    </item>";
});
const googleFeed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>Duna Fragrâncias</title>
    <link>${siteBase}/</link>
    <description>Perfumes árabes, designer e nicho, e skincare — Duna Fragrâncias</description>
${googleItems.join("\n")}
  </channel>
</rss>
`;
await fs.writeFile(path.join(rootDir, "google-merchant.xml"), googleFeed, "utf8");

console.log(`Feeds (Meta e Google) criados com ${rows.length} produtos: ${rows.filter((row) => row.custom_label_0 === "perfume").length} perfumes e ${skincare.length} itens de skincare. O feed do Google também leva ${decantRows.length} decants.`);
if (excluded.length) {
  console.log(`Fora do feed por falta de preço (${excluded.length}): ${excluded.map(fullName).join(", ")}`);
}
