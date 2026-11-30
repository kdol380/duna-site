# Google Shopping grátis (Merchant Center)

O site gera sozinho o arquivo **https://dunafragrancias.com.br/google-merchant.xml** com os perfumes e o skincare
(foto, preço em até 3x, estoque, marca). Ele é refeito pelo mesmo script do feed da Meta:

```
node scripts/gerar-catalogo-meta.mjs   # gera catalogo-meta.csv (Meta) e google-merchant.xml (Google)
```

## Configurar uma vez (Josué)

1. Entre em https://merchants.google.com com a conta Google da Duna e crie a conta da loja
   (país Brasil, moeda Real, site dunafragrancias.com.br).
2. **Verifique o site.** O Merchant Center oferece algumas formas. A mais simples é pelo Google Search Console,
   se já estiver ligado. Se pedir uma tag ou arquivo, me mande o código que eu coloco no site.
3. **Frete:** em Configurações → Envio, crie uma regra simples (ex.: "frete a calcular" com um valor fixo
   ou por região). O Google exige alguma regra de frete para mostrar os produtos.
4. **Produtos → Fontes de dados → Adicionar → Arquivo → "Buscar por URL" (busca programada)**:
   - URL: `https://dunafragrancias.com.br/google-merchant.xml`
   - Frequência: diária.
5. Marque **"Listagens gratuitas"** (aparecer na aba Shopping sem pagar anúncio).

## Regras do feed

- Preço = o mesmo da página (preço em até 3x). O Google reprova produto com preço diferente da página.
- Links sem `.html` (endereço final; a Cloudflare redireciona o `.html`).
- Sem código de barras: `identifier_exists = no`. Categoria Google 479 (perfumes) e 567 (skincare).
- Esgotados ficam no feed como `out_of_stock`.
