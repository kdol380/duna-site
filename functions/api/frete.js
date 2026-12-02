// Cotação de frete do carrinho (Cloudflare Pages Function em /api/frete).
// Variáveis no painel da Cloudflare (Settings → Variables and Secrets), nunca no repositório:
//   MELHOR_ENVIO_TOKEN        token do Melhor Envio (tipo "Secret")
//   MELHOR_ENVIO_CEP_ORIGEM   CEP de onde os pedidos saem
//   MELHOR_ENVIO_USER_AGENT   nome do app e e-mail de contato, ex.: "Duna Site (contato@exemplo.com)"
//   MELHOR_ENVIO_SANDBOX      "1" para usar o ambiente de teste
// Sem token ou sem CEP de origem, a função responde "desligado" e o carrinho segue com "frete a confirmar".
import { montarCotacao, filtrarOpcoes } from "../../frete-core.js";

const json = (dados, status = 200) => new Response(JSON.stringify(dados), {
  status,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
});
const ligado = (env) => Boolean(env.MELHOR_ENVIO_TOKEN && env.MELHOR_ENVIO_CEP_ORIGEM);
const baseURL = (env) => env.MELHOR_ENVIO_SANDBOX === "1" ? "https://sandbox.melhorenvio.com.br" : "https://melhorenvio.com.br";

export const onRequestGet = ({ env }) => json({ ativo: ligado(env) });

export async function onRequestPost({ request, env, waitUntil }) {
  if (!ligado(env)) return json({ ok: false, motivo: "desligado" });
  let entrada;
  try { entrada = await request.json(); } catch { return json({ ok: false, motivo: "invalido" }, 400); }

  const cotacao = montarCotacao(entrada, env.MELHOR_ENVIO_CEP_ORIGEM);
  if (!cotacao.ok) return json(cotacao);

  // Mesma cotação na mesma hora sai do cache: poupa chamadas ao Melhor Envio.
  const cache = caches.default;
  const chave = new Request(`https://cache.dunafragrancias.com.br/frete?${new URLSearchParams({ k: cotacao.chave, s: env.MELHOR_ENVIO_SANDBOX || "0" })}`);
  const salvo = await cache.match(chave);
  if (salvo) return json(await salvo.json());

  let resposta;
  try {
    resposta = await fetch(`${baseURL(env)}/api/v2/me/shipment/calculate`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${env.MELHOR_ENVIO_TOKEN}`,
        "User-Agent": env.MELHOR_ENVIO_USER_AGENT || "Duna Fragrancias Site",
      },
      body: JSON.stringify(cotacao.body),
    });
  } catch {
    return json({ ok: false, motivo: "indisponivel" });
  }
  // 401 = token vencido ou errado. O cliente vê "frete a confirmar"; o detalhe fica no log da Cloudflare.
  if (!resposta.ok) {
    console.log("Melhor Envio respondeu", resposta.status);
    return json({ ok: false, motivo: "indisponivel" });
  }

  const opcoes = filtrarOpcoes(await resposta.json().catch(() => []));
  const dados = opcoes.length ? { ok: true, opcoes } : { ok: false, motivo: "sem_opcoes" };
  if (opcoes.length) {
    waitUntil(cache.put(chave, new Response(JSON.stringify(dados), { headers: { "cache-control": "max-age=3600" } })));
  }
  return json(dados);
}
