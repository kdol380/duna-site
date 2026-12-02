// Regras da cotação de frete (Melhor Envio). Usado pela função functions/api/frete.js e pelos testes.
// Sem segredos aqui: token, CEP de origem e contato ficam nas variáveis da Cloudflare.

// Embalagem informada pelo Josué em 02/12/2026: pedido só de decants sai numa caixa
// de 15 × 12 × 4 cm com cerca de 500 g, onde cabem 3 decants. De 4 a 6 decants, as
// medidas dobram (cotado como 2 caixas). Acima disso, o frete fica para o WhatsApp.
// Medidas em cm e peso em kg, como a API pede.
export const EMBALAGENS = {
  decant: { comprimento: 15, largura: 12, altura: 4, peso: 0.5, porCaixa: 3, maxItens: 6 },
};

// Transportadoras que a Duna usa. Comparação pelo nome da empresa, sem acento e sem espaço.
export const TRANSPORTADORAS = ["correios", "j&t", "jt", "jet"];

const soDigitos = (valor) => String(valor ?? "").replace(/\D/g, "");
export const cepValido = (valor) => /^\d{8}$/.test(soDigitos(valor)) && !/^(\d)\1{7}$/.test(soDigitos(valor));

// Valida o pedido vindo do site e monta o corpo da cotação.
// O site manda só o tipo e a quantidade; a medida da caixa é decidida aqui, nunca pelo navegador.
export function montarCotacao(entrada, cepOrigem) {
  const cep = soDigitos(entrada?.cep);
  if (!cepValido(cep)) return { ok: false, motivo: "cep" };
  if (!cepValido(cepOrigem)) return { ok: false, motivo: "desligado" };
  const itens = Array.isArray(entrada?.itens) ? entrada.itens : [];
  if (!itens.length) return { ok: false, motivo: "vazio" };

  const tipos = new Set(itens.map((item) => item?.tipo));
  if (tipos.size !== 1 || !EMBALAGENS[[...tipos][0]]) return { ok: false, motivo: "a_confirmar" };
  const caixa = EMBALAGENS[[...tipos][0]];
  const quantidade = itens.reduce((soma, item) => soma + (Number.isInteger(item?.quantidade) ? item.quantidade : NaN), 0);
  if (!Number.isInteger(quantidade) || quantidade < 1) return { ok: false, motivo: "vazio" };
  if (quantidade > caixa.maxItens) return { ok: false, motivo: "a_confirmar" };

  const valor = Number(entrada?.valor);
  const seguro = Number.isFinite(valor) && valor > 0 ? Math.min(valor, 5000) : 0;
  const caixas = Math.ceil(quantidade / caixa.porCaixa);

  return {
    ok: true,
    chave: `${cep}|${[...tipos][0]}|${quantidade}|${Math.round(seguro)}`,
    body: {
      from: { postal_code: soDigitos(cepOrigem) },
      to: { postal_code: cep },
      products: [{
        id: "pedido-duna",
        width: caixa.largura,
        height: caixa.altura,
        length: caixa.comprimento,
        weight: caixa.peso,
        insurance_value: Math.round(seguro / caixas * 100) / 100, // valor por caixa; o Melhor Envio multiplica pela quantidade
        quantity: caixas,
      }],
      options: { receipt: false, own_hand: false },
    },
  };
}

const normalizar = (texto) => String(texto ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\s+/g, "");

// Fica só com as opções válidas das transportadoras da Duna, da mais barata para a mais cara.
export function filtrarOpcoes(resposta, transportadoras = TRANSPORTADORAS) {
  if (!Array.isArray(resposta)) return [];
  return resposta
    .filter((opcao) => opcao && !opcao.error)
    .map((opcao) => {
      // O Melhor Envio chama a J&T de "JeT"; no site aparece com o nome conhecido.
      const empresa = /^(jet|jt|j&t)/.test(normalizar(opcao.company?.name)) ? "J&T Express" : (opcao.company?.name || "");
      const preco = Number(opcao.custom_price ?? opcao.price);
      const prazo = Number(opcao.custom_delivery_time ?? opcao.delivery_time);
      return {
        id: opcao.id,
        empresa,
        servico: opcao.name || "",
        nome: [empresa, opcao.name].filter(Boolean).join(" · "),
        preco: Math.round(preco * 100) / 100,
        prazo: Number.isFinite(prazo) && prazo > 0 ? prazo : null,
      };
    })
    .filter((opcao) => opcao.preco > 0 && transportadoras.some((nome) => normalizar(opcao.empresa).startsWith(nome)))
    .sort((a, b) => a.preco - b.preco || (a.prazo ?? 99) - (b.prazo ?? 99));
}
