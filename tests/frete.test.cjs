const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const core = () => import(path.join(root, "frete-core.js"));
const funcao = () => import(path.join(root, "functions/api/frete.js"));
const ORIGEM = "01001000";

// Resposta no formato da documentação do Melhor Envio (api/v2/me/shipment/calculate).
const respostaME = [
  { id: 1, name: "PAC", price: "31.50", custom_price: "29.90", custom_delivery_time: 7, company: { id: 1, name: "Correios" } },
  { id: 2, name: "SEDEX", price: "58.00", custom_price: "55.10", custom_delivery_time: 2, company: { id: 1, name: "Correios" } },
  { id: 3, name: ".Package", price: "20.00", custom_price: "19.00", custom_delivery_time: 5, company: { id: 2, name: "Jadlog" } },
  { id: 33, name: "Standard", price: "24.00", custom_price: "23.40", custom_delivery_time: 6, company: { id: 9, name: "J&T Express" } },
  { id: 34, name: "Standard", price: "30.00", custom_price: "30.00", custom_delivery_time: 4, company: { id: 10, name: "JeT" } },
  { id: 17, name: "Mini Envios", error: "Serviço indisponível para o trecho.", company: { id: 1, name: "Correios" } },
];

test("cotação: decants usam a caixa informada e o site não decide a medida", async () => {
  const { montarCotacao } = await core();
  const c = montarCotacao({ cep: "30130-010", itens: [{ tipo: "decant", quantidade: 3, largura: 99 }], valor: 102.5 }, ORIGEM);
  assert.equal(c.ok, true);
  assert.deepEqual(c.body.from, { postal_code: ORIGEM });
  assert.deepEqual(c.body.to, { postal_code: "30130010" });
  assert.deepEqual(c.body.products, [{ id: "pedido-duna", width: 12, height: 4, length: 15, weight: 0.5, insurance_value: 102.5, quantity: 1 }]);
});

test("cotação: até 3 decants numa caixa; de 4 a 6, medida dobrada (2 caixas)", async () => {
  const { montarCotacao } = await core();
  const tres = montarCotacao({ cep: "30130010", itens: [{ tipo: "decant", quantidade: 3 }], valor: 90 }, ORIGEM).body.products[0];
  assert.equal(tres.quantity, 1);
  assert.equal(tres.insurance_value, 90);
  const quatro = montarCotacao({ cep: "30130010", itens: [{ tipo: "decant", quantidade: 4 }], valor: 120 }, ORIGEM).body.products[0];
  assert.deepEqual([quatro.quantity, quatro.insurance_value, quatro.width, quatro.height, quatro.length, quatro.weight], [2, 60, 12, 4, 15, 0.5]);
  assert.equal(montarCotacao({ cep: "30130010", itens: [{ tipo: "decant", quantidade: 6 }] }, ORIGEM).body.products[0].quantity, 2);
});

test("cotação: CEP inválido, pedido misto ou grande ficam para o WhatsApp", async () => {
  const { montarCotacao } = await core();
  assert.equal(montarCotacao({ cep: "123", itens: [{ tipo: "decant", quantidade: 1 }] }, ORIGEM).motivo, "cep");
  assert.equal(montarCotacao({ cep: "11111111", itens: [{ tipo: "decant", quantidade: 1 }] }, ORIGEM).motivo, "cep");
  assert.equal(montarCotacao({ cep: "30130010", itens: [{ tipo: "perfume", quantidade: 1 }] }, ORIGEM).motivo, "a_confirmar");
  assert.equal(montarCotacao({ cep: "30130010", itens: [{ tipo: "decant", quantidade: 1 }, { tipo: "skincare", quantidade: 1 }] }, ORIGEM).motivo, "a_confirmar");
  assert.equal(montarCotacao({ cep: "30130010", itens: [{ tipo: "decant", quantidade: 7 }] }, ORIGEM).motivo, "a_confirmar");
  assert.equal(montarCotacao({ cep: "30130010", itens: [{ tipo: "decant", quantidade: 0 }] }, ORIGEM).motivo, "vazio");
  assert.equal(montarCotacao({ cep: "30130010", itens: [{ tipo: "decant", quantidade: 1 }] }, "").motivo, "desligado");
});

test("opções: só Correios e J&T, sem erro, da mais barata para a mais cara", async () => {
  const { filtrarOpcoes } = await core();
  const opcoes = filtrarOpcoes(respostaME);
  assert.deepEqual(opcoes.map((o) => [o.nome, o.preco, o.prazo]), [
    ["J&T Express · Standard", 23.4, 6],
    ["Correios · PAC", 29.9, 7],
    ["J&T Express · Standard", 30, 4],
    ["Correios · SEDEX", 55.1, 2],
  ]);
  assert.deepEqual(filtrarOpcoes({ message: "Unauthenticated." }), []);
});

function ambiente({ token = "token-de-teste", resposta = respostaME, status = 200 } = {}) {
  const chamadas = [];
  const guardados = new Map();
  globalThis.caches = { default: {
    match: async (req) => guardados.get(req.url)?.clone(),
    put: async (req, res) => { guardados.set(req.url, res); },
  } };
  globalThis.fetch = async (url, init) => {
    chamadas.push({ url, init });
    return new Response(JSON.stringify(resposta), { status });
  };
  const env = { MELHOR_ENVIO_TOKEN: token, MELHOR_ENVIO_CEP_ORIGEM: ORIGEM, MELHOR_ENVIO_SANDBOX: "1", MELHOR_ENVIO_USER_AGENT: "Teste (teste@exemplo.com)" };
  const pedir = (corpo) => ({ request: new Request("https://x/api/frete", { method: "POST", body: JSON.stringify(corpo) }), env, waitUntil: (p) => p });
  return { chamadas, env, pedir };
}

test("função: sem token fica desligada e não chama o Melhor Envio", async () => {
  const { onRequestGet, onRequestPost } = await funcao();
  const { chamadas, env, pedir } = ambiente({ token: "" });
  assert.deepEqual(await (await onRequestGet({ env })).json(), { ativo: false });
  const r = await (await onRequestPost(pedir({ cep: "30130010", itens: [{ tipo: "decant", quantidade: 1 }] }))).json();
  assert.equal(r.motivo, "desligado");
  assert.equal(chamadas.length, 0);
});

test("função: cota no sandbox com o token no cabeçalho e guarda no cache", async () => {
  const { onRequestPost } = await funcao();
  const { chamadas, pedir } = ambiente();
  const corpo = { cep: "30130010", itens: [{ tipo: "decant", quantidade: 2 }], valor: 70 };
  const r = await (await onRequestPost(pedir(corpo))).json();
  assert.equal(r.ok, true);
  assert.equal(r.opcoes[0].nome, "J&T Express · Standard");
  assert.equal(chamadas[0].url, "https://sandbox.melhorenvio.com.br/api/v2/me/shipment/calculate");
  assert.equal(chamadas[0].init.headers.Authorization, "Bearer token-de-teste");
  assert.equal(chamadas[0].init.headers["User-Agent"], "Teste (teste@exemplo.com)");
  await onRequestPost(pedir(corpo));
  assert.equal(chamadas.length, 1, "a segunda cotação igual sai do cache");
});

test("função: token vencido vira 'frete a confirmar', sem quebrar o carrinho", async () => {
  const { onRequestPost } = await funcao();
  const { pedir } = ambiente({ status: 401, resposta: { message: "Unauthenticated." } });
  const r = await (await onRequestPost(pedir({ cep: "30130010", itens: [{ tipo: "decant", quantidade: 1 }] }))).json();
  assert.deepEqual(r, { ok: false, motivo: "indisponivel" });
});

test("nada de segredo no repositório e frete fora da linha do total", () => {
  const funcaoTexto = fs.readFileSync(path.join(root, "functions/api/frete.js"), "utf8");
  assert.doesNotMatch(funcaoTexto, /Bearer [A-Za-z0-9]{20,}/);
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  assert.match(app, /\\nFrete escolhido no site: /);
  assert.doesNotMatch(app, /\\nTotal estimado[^`]*freteEscolhido/);
});
