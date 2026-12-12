# Instruções do projeto Duna Fragrâncias

Este arquivo orienta qualquer assistente de código que trabalhe neste repositório. Leia também `GUIA-DE-ATUALIZACAO.md` antes de alterar catálogo, preços, estoque ou imagens.

## Objetivo e fonte oficial

- Este repositório é a fonte oficial do site Duna Fragrâncias.
- O site é estático: HTML, CSS e JavaScript, sem etapa de build.
- A branch de produção é `main`. A Cloudflare publica essa branch automaticamente em `https://dunafragrancias.com.br` (endereços sem `.html`).
- Josué e o colaborador `@isacrezendemarques380` estão autorizados a revisar e integrar atualizações.
- Padrão: branch própria + Pull Request.
- Exceção: commit direto na `main` somente quando Josué pedir explicitamente ("sobe pra main").
- Quando Isac estiver revisando, a revisão por Pull Request é obrigatória — nunca envie direto para `main`.
- O assistente prepara o commit; o Push é feito pelo Josué no GitHub Desktop (fora do modo tela cheia, se o assistente precisar controlar o app).

## Regras obrigatórias

1. Nunca invente preço, disponibilidade, descrição, volume, marca, notas ou promoção.
2. Se um pedido comercial estiver incompleto ou ambíguo, peça os dados que faltam antes de editar.
3. Faça a menor alteração necessária e preserve tudo que não foi solicitado.
4. Não altere o número em `CONFIG.whatsapp` sem pedido explícito do proprietário.
5. Nunca coloque senhas, tokens, credenciais ou chaves no repositório.
6. Não apague arquivos, produtos ou histórico para resolver conflitos. Pare e informe o conflito.
7. Antes de editar, confira o estado do Git. Preserve alterações existentes e sincronize com o remoto somente quando isso for seguro.
8. Antes de informar que uma atualização está no ar, abra `https://dunafragrancias.com.br` (e a página alterada, sem `.html`) e confirme que a mudança aparece.

## Decisões do projeto (já aprovadas — não refazer sem pedido)

- Manter o hero original da página inicial (vídeo, frase “Presença que se sente à distância”). Três redesenhos foram recusados. Em 30/11/2026 o Josué aprovou a capa compacta no celular (só frase + “Ver perfumes” e “Fazer o quiz”) e o botão do quiz no lugar do WhatsApp em todas as telas.
- Home (30/11/2026): capa → categorias com foto → faixa “5% OFF no Pix · 3x sem juros · Entrega” → **Mais procurados** → quiz → ofertas/novidades → resto. A lista dos Mais procurados é `MAIS_PROCURADOS` no topo do `app.js` (o Josué escolhe; esgotado some até voltar; lista vazia mostra “Destaques”).
- Sem depoimentos/avaliações no site até existirem clientes reais.
- Barra inferior no celular: Perfumes, Decants, Skincare, Buscar, Pedido. A aba da página atual fica marcada.
- Nos decants, o termo é “vidrinho de decant” (não “frasco incluso”, que confunde com o frasco do perfume). Não mostrar ao cliente o preço do vidrinho (decisão de 30/11/2026): só dizer que ele vem incluso e que não é o frasco original.
- Logo do cabeçalho: `assets/logo-assinatura.png` (assinatura horizontal oficial); não esticar.
- Botão flutuante de WhatsApp no celular.
- Preço único (29/11/2026): um preço em até 3x sem juros + selo “5% off no Pix”; sem escolha Pix/cartão no carrinho. Ver `docs/sincronizacao-central.md`.
- Cor de ação esmeralda (`--acao` em `styles.css`) só nos botões de compra; dourado e grafite seguem como cores da marca.
- Catálogo: famílias olfativas em barra visível (família → estilo/acorde); busca com sinônimos e tolerância a erro de digitação.
- Quiz: pergunta “Quais cheiros você ama?” (até 3) cruza com as notas reais; o orçamento compara com o preço exibido.
- Compra rápida no celular (30/11/2026): card com “+” esmeralda sobre a foto (tocar no card abre os detalhes; no computador segue o botão “Adicionar”); home com categorias em foto logo abaixo do hero; campo de busca fixo no topo (fora do catálogo, que tem o próprio); página de produto com barra de compra fixa ao rolar, convite para o decant e notas em etiquetas.
- Card já no pedido (30/11/2026): fica verde-claro com borda esmeralda e selo “✓ Adicionado”; o botão vira “− quantidade +” (celular: sobre a foto; computador: no lugar de “Adicionar”). Nos decants, conta por volume. O skincare segue o mesmo padrão (30/11/2026).

## Onde cada informação fica

| Conteúdo | Arquivo | Observação |
|---|---|---|
| Perfumes, preços e estoque | `app.js` | Array `PERFUMES`, no início do arquivo |
| Número do WhatsApp | `app.js` | Objeto `CONFIG` |
| Preço único = base à vista ÷ 0,95 arredondado ao real (vale em até 3x sem juros); Pix = preço − 5%; vidrinho de decant (R$ 8), faixas de desconto de decants | `shop-core.js` | Fonte única. Se mudar, ajuste também os textos de `catalogo.html` e as mensagens em `app.js`; o teste avisa se ficarem diferentes |
| Produtos de skincare | `skincare.html` | Cards HTML dentro de `.skin-grid` |
| Imagens | `assets/` | Use caminho relativo `assets/nome-do-arquivo.ext` |
| Página inicial | `index.html` | Não duplicar o catálogo manualmente |
| Catálogo de perfumes | `catalogo.html` | Os cards são gerados a partir de `PERFUMES` |
| Aparência e responsividade | `styles.css` | Preserve desktop e celular |
| Feed do catálogo Meta | `catalogo-meta.csv` | Gerado pelo script `scripts/gerar-catalogo-meta.mjs` |
| Feed do Google Shopping | `google-merchant.xml` | Gerado pelo mesmo `scripts/gerar-catalogo-meta.mjs`, com os decants (só no Google). Passo a passo em `docs/google-merchant.md` |
| Lista de preços (página `/lista`) | `lista.html`, `lista.css`, `lista.js` | `lista.html` é gerado por `scripts/gerar-lista-precos.mjs` (chamado por `gerar-paginas-produtos.mjs`). Não editar à mão |
| Lista de preços em PDF | `duna-lista-de-precos.pdf` | Gerado por `scripts/gerar-lista-pdf.mjs` a partir de `lista.html`, com o Chrome instalado. Na `main`, o workflow `atualizar-pdf-lista.yml` refaz o PDF minutos depois de qualquer mudança em `lista.html` (e a sincronização da Central também) |
| Frete no carrinho | `frete-core.js`, `functions/api/frete.js` | Cotação do Melhor Envio (só decants por enquanto). Token e CEP de origem ficam nas variáveis da Cloudflare. Ver `docs/melhor-envio.md` |
| Publicação | Cloudflare | Site estático publicado a partir da branch `main`; URLs sem `.html` |

## Integração com a Central

- Leia `docs/sincronizacao-central.md` antes de alterar preços, estoque, vínculos ou a rotina automática.
- Para produtos vinculados, preço de venda e disponibilidade vêm da Central. Edições manuais desses campos serão substituídas no próximo ciclo.
- A rotina autorizada de sincronização é a exceção de commits automáticos em `main`, limitada aos campos comerciais e arquivos gerados. Mudanças humanas continuam por branch e PR.
- Decants: desde 12/12/2026 o sincronizador iguala `precoDecantBase` ao preço da Central (só em perfumes que já têm decant). `disponivelDecant` continua manual; não sincronizar com estoque de frascos fechados.

## Regras do catálogo de perfumes

- `preco` é um número sem `R$`, por exemplo `preco:279`.
- Use `preco:null` somente quando o valor deve aparecer como “Sob consulta”.
- `disponivel:false` significa esgotado.
- Produto disponível pode usar `disponivel:true` ou não ter o campo `disponivel`.
- A foto deve existir em `assets/` e ser referenciada, por exemplo `foto:"assets/p-produto.webp"`.
- Ao adicionar um perfume, exija: nome, marca, preço, tamanho, disponibilidade e foto. Não crie os demais dados comerciais ou olfativos sem confirmação.
- Preserve a sintaxe e todos os campos usados por filtros, busca, quiz, carrinho e WhatsApp.
- Depois de qualquer mudança em produtos, preços, estoque, imagens ou skincare, execute `scripts/gerar-catalogo-meta.mjs` e inclua o `catalogo-meta.csv` e o `google-merchant.xml` atualizados no mesmo commit.
- Fotos de produto seguem um padrão (02/12/2026): fundo branco, 1000×1000, produto centralizado ocupando 84% do lado maior. Para foto nova com fundo claro, rode `python3 scripts/padronizar-fotos.py assets/p-novo.jpg`. Foto com cenário ou fundo colorido o script ignora: peça outra foto. Ainda fora do padrão: `p-bidaya-gris.webp`, `s-numbuzin-nad-collagen-eye-patches.jpg`, `s-medicube-deep-vita-c.webp`, `s-medicube-deep-vita-c-pad.webp`.
- Fotos novas: salvar em WebP (ou JPG) com no máximo 1000 px no lado maior. PNG grande deixa o site lento no celular. Os PNG antigos ficam na pasta porque a Central e anúncios antigos podem apontar para eles.

## Regras de skincare

- Os produtos de skincare não estão no array `PERFUMES`; eles são cards em `skincare.html`.
- Para marcar um item como esgotado, mantenha coerentes a classe `is-soldout`, o selo “Esgotado”, o preço exibido e o texto/link de aviso.
- Ao adicionar ou remover um item, atualize a quantidade mostrada em `skincare.html` e a quantidade de skincare registrada em `app.js`.
- Confirme que a imagem existe em `assets/` e que o texto alternativo identifica o produto.

## Fluxo de trabalho

1. Entenda o pedido e liste qualquer dado que esteja faltando.
2. Parta de uma versão atualizada de `main` e crie uma branch descritiva, como `catalogo/ajusta-fakhar-black`.
3. Faça apenas as alterações pedidas.
4. Revise o diff para detectar mudanças acidentais.
5. Verifique pelo menos:
   - sintaxe de `app.js`;
   - existência das imagens referenciadas;
   - abertura de `index.html`, `catalogo.html`, `skincare.html` e `catalogo-meta.csv`;
   - preço, estoque, busca, filtros e botão do WhatsApp afetados;
   - visualização em celular e desktop quando houver mudança visual.
6. Explique claramente o que mudou e o que foi verificado.
7. Quando autorizado a enviar a atualização, faça commit na branch e abra um Pull Request (ou commit direto na `main`, se Josué pediu). A revisão e a integração à `main` podem ser feitas por Josué ou por `@isacrezendemarques380`.

## Checklist antes de todo commit

Rode na raiz, nesta ordem, e inclua os arquivos gerados no mesmo commit:

```sh
node scripts/gerar-paginas-produtos.mjs   # páginas de produtos, lista.html, sitemap, skincare-data.js e ?v= dos CSS/JS
node scripts/gerar-catalogo-meta.mjs      # feed catalogo-meta.csv
node scripts/gerar-lista-pdf.mjs          # PDF da lista (só refaz se a lista mudou; precisa do Chrome)
node --test tests/*.test.cjs              # testes
```

- `gerar-paginas-produtos.mjs` já chama `scripts/versionar-assets.mjs`. Se só mudou CSS/JS, basta `node scripts/versionar-assets.mjs`.
- Sem Chrome na máquina, `gerar-lista-pdf.mjs` só avisa; depois do merge, o workflow `atualizar-pdf-lista.yml` gera o PDF na `main` em poucos minutos. Inclua `lista.html`, `duna-lista-de-precos.pdf` e `dados/lista-pdf.json` no commit quando mudarem.
- Abra o site no navegador em celular (≈390 px) e computador (≈1440 px): início, catálogo, decants, skincare, lista de preços e uma página de produto.
- Teste também os endereços sem `.html` (ex.: `/catalogo`), como o site funciona no ar — a barra inferior deve marcar a aba certa.
- Nenhum erro no console, nenhuma imagem quebrada, nada vazando para os lados no celular.

## Critérios para concluir

- Os valores exibidos correspondem exatamente aos dados fornecidos.
- Nenhum produto não solicitado foi modificado.
- Não há referência quebrada de imagem.
- O JavaScript continua válido.
- O Pull Request informa produtos alterados, preços/estoque anteriores e novos, e verificações realizadas.
