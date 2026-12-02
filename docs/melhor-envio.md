# Frete no carrinho (Melhor Envio)

## O que já funciona

- O carrinho mostra **"Calcular frete"** quando o pedido tem **só decants** e o cliente digita um CEP válido.
- As opções vêm do Melhor Envio, filtradas para **Correios e J&T Express**, da mais barata para a mais cara.
- O frete escolhido vai na mensagem do WhatsApp numa linha própria, "Frete escolhido no site: …".
  O **total do pedido não muda**: a Central continua lendo só a linha "Total estimado no cartão".
- Pedido com perfume inteiro ou skincare continua com "frete a confirmar no WhatsApp", até a Duna informar
  a medida e o peso dessas embalagens.
- Sem token configurado (ou com o token vencido), o carrinho fica exatamente como antes.

## Embalagem usada na cotação (`frete-core.js`)

| Pedido | Caixa | Peso | Informado em |
|---|---|---|---|
| 1 a 3 decants | 15 × 12 × 4 cm | 0,5 kg | 02/12/2026 |
| 4 a 6 decants | medidas dobradas (cotado como 2 caixas iguais) | 1 kg | 02/12/2026 |

- Acima de 6 decants, a cotação volta para o WhatsApp.
- Para incluir frasco de 100 ml, kit ou skincare, acrescente a embalagem em `EMBALAGENS` e ajuste `pedidoFrete()` em `discovery.js`.

## Como ligar (Josué)

O token é como uma senha: ele fica só no painel da Cloudflare, nunca no código nem no chat.

1. **Teste primeiro no Sandbox** (ambiente de teste, sem custo).
   - Crie a conta em https://sandbox.melhorenvio.com.br (é separada da conta real).
   - Gere um token com a permissão de **cotação de fretes** (`shipping-calculate`).
   - No painel do Melhor Envio, procure em **Integrações → Permissões de acesso → Gerar novo token**.
   - Se essa opção não aparecer, use **Integrações → Área Dev → Cadastrar aplicativo**.
2. Na Cloudflare: **Workers & Pages → projeto do site → Settings → Variables and Secrets**, em *Production*:
   - `MELHOR_ENVIO_TOKEN`: o token, como **Secret**;
   - `MELHOR_ENVIO_CEP_ORIGEM`: o CEP de onde os pedidos saem;
   - `MELHOR_ENVIO_USER_AGENT`: `Duna Fragrancias (seu-email-de-contato)`. O Melhor Envio pede um contato;
   - `MELHOR_ENVIO_SANDBOX`: `1` enquanto for teste. Apague essa variável para usar a conta real.
3. As variáveis valem a partir da próxima publicação. Depois de salvar, publique de novo pelo painel (*Deployments → Retry deployment*) ou faça qualquer merge.
4. Teste no site: coloque 1 decant no pedido, abra **Entrega**, digite um CEP e toque em **Calcular frete**.
   - O Sandbox só tem Correios e Jadlog, então ali aparecem só os Correios. A J&T só aparece na conta real.
5. Na conta real, repita os passos 1 a 3 com o token de produção e sem `MELHOR_ENVIO_SANDBOX`.

## Validade do token

- Token gerado por aplicativo vale **30 dias**. Quando vence, o carrinho volta sozinho para "frete a confirmar", sem erro para o cliente.
- O sinal de token vencido é a mensagem `Melhor Envio respondeu 401` no log da função na Cloudflare.
- Para resolver, gere um token novo e troque o `MELHOR_ENVIO_TOKEN`.

## Próxima etapa: etiqueta pela Central

Gerar a etiqueta usa outras permissões (`cart-write`, `shipping-checkout`, `shipping-generate`, `shipping-print`)
e paga com o saldo da carteira do Melhor Envio. Isso fica na Central, com um botão "Gerar etiqueta" que o Josué
aperta depois de confirmar o pagamento do pedido.
