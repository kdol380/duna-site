# Google Shopping grátis (Merchant Center)

O site gera sozinho o arquivo **https://dunafragrancias.com.br/google-merchant.xml** com os perfumes, os decants e o skincare
(foto, preço em até 3x, estoque, marca). Ele é refeito pelo mesmo script do feed da Meta:

```
node scripts/gerar-catalogo-meta.mjs   # gera catalogo-meta.csv (Meta) e google-merchant.xml (Google)
```

## Configurar uma vez (Josué)

1. Entre em https://merchants.google.com com a conta Google da Duna e crie a conta da loja
   (país Brasil, moeda Real, site dunafragrancias.com.br).
2. **Verifique o site.** O Merchant Center oferece algumas formas. A mais simples é pelo Google Search Console,
   se já estiver ligado. Se pedir uma tag ou arquivo, me mande o código que eu coloco no site.
3. **Frete:** sem regra cadastrada (o frete é combinado no WhatsApp). Em 30/11/2026 o Google não exigiu
   frete para as listagens gratuitas.
4. **Produtos → Fontes de dados → Adicionar → Arquivo → "Buscar por URL" (busca programada)**:
   - URL: `https://dunafragrancias.com.br/google-merchant.xml`
   - Frequência: diária.
5. Marque **"Listagens gratuitas"** (aparecer na aba Shopping sem pagar anúncio).

## Regras do feed

- Preço = o mesmo da página (preço em até 3x). O Google reprova produto com preço diferente da página.
- Links sem `.html` (endereço final; a Cloudflare redireciona o `.html`).
- Sem código de barras: `identifier_exists = no`. Categoria Google 479 (perfumes) e 567 (skincare).
- Esgotados ficam no feed como `out_of_stock`.
- Decants entram só no feed do Google (a Meta continua sem decants), com o preço do decant de 3 ml,
  que é o preço que a página do decant mostra primeiro.
- `id` com até 50 caracteres (limite do Google); ids maiores ganham um final curto com hash.
- Foto precisa ter o formato que a extensão diz (um `.jpg` que é WebP por dentro é reprovado).
- `tests/google-feed.test.cjs` confere id, disponibilidade e fotos.

## Estado em 30/11/2026

- Conta "Duna Fragrâncias" (ID 5920893735), política de devolução salva (7 dias, link `/trocas-e-devolucoes`).
- Fonte "PRODUCTS SOURCE 2" lendo o `google-merchant.xml` todo dia à meia-noite.
- Depois que os decants entrarem no feed, ocultar os produtos "Encontrado pelo Google"
  (Fontes de dados → ⋮ → Ocultar todos os produtos encontrados automaticamente), para não duplicar.
