const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const xml = fs.readFileSync(path.join(root, "google-merchant.xml"), "utf8");
const all = (tag) => [...xml.matchAll(new RegExp(`<${tag}>([^<]*)</${tag}>`, "g"))].map((m) => m[1]);

test("feed do Google: id até 50 caracteres e sem repetir", () => {
  const ids = all("g:id");
  assert.ok(ids.length > 0);
  for (const id of ids) assert.ok(id.length <= 50, `id longo: ${id}`);
  assert.equal(new Set(ids).size, ids.length);
});

test("feed do Google: disponibilidade só com valores aceitos", () => {
  for (const v of all("g:availability")) assert.match(v, /^(in_stock|out_of_stock)$/);
});

test("feed do Google: foto existe e o formato bate com a extensão", () => {
  const magic = { jpg: [0xff, 0xd8], jpeg: [0xff, 0xd8], png: [0x89, 0x50], webp: [0x52, 0x49] };
  for (const link of all("g:image_link")) {
    assert.ok(!link.includes("?"), `link com parâmetro: ${link}`);
    const file = path.join(root, new URL(link).pathname);
    const head = fs.readFileSync(file).subarray(0, 12);
    const ext = path.extname(file).slice(1).toLowerCase();
    assert.deepEqual([...head.subarray(0, 2)], magic[ext], `formato errado: ${link}`);
    if (ext === "webp") assert.equal(head.subarray(8, 12).toString(), "WEBP");
  }
});

// O feed ficou parado de 17 a 31/12/2026 porque a rotina gerava o arquivo e não o publicava.
test("rotinas da Central publicam o feed do Google", () => {
  for (const f of [".github/workflows/sincronizar-central.yml", "scripts/vigiar-central.sh"]) {
    const linha = fs.readFileSync(path.join(root, f), "utf8").split("\n").find(l => l.trim().startsWith("git add"));
    assert.ok(linha && linha.includes("google-merchant.xml"), f);
  }
});
