# Preços e disponibilidade pela Central

## Funcionamento

A Central é a fonte de preço de venda e disponibilidade dos 145 produtos vinculados em `dados/central-vinculos.json`. O vínculo usa o ID permanente do Supabase; mudar um nome na Central não troca o produto do site. Produto inativo ou estoque menor ou igual a zero aparece como esgotado. Quantidades, custos, clientes e vendas não são publicados.

O workflow `.github/workflows/sincronizar-central.yml` consulta a projeção pública `duna_catalog_prices_v8`, atualiza os campos comerciais, regenera páginas, lista de preços e feed Meta, testa, refaz o PDF da lista quando ela mudou e grava somente os arquivos do catálogo em `main`. Falha no PDF não bloqueia preço e estoque: o PDF anterior continua publicado e o próximo ciclo tenta de novo. A Cloudflare publica essa alteração. Edições de layout, fotos, textos e novos produtos continuam pelo fluxo de branch e Pull Request. Antes de trabalhar, sincronize com a versão mais recente de `main`, pois a automação também gera commits.

A consulta está programada a cada cinco minutos, mas não é instantânea: filas do GitHub e a publicação podem aumentar o prazo. Agendamentos podem atrasar ou ser descartados, e o GitHub pode desativá-los após 60 dias sem atividade no repositório público. O cliente precisa recarregar a página para ver a versão publicada. A Meta tem seu próprio intervalo de leitura do feed.

Os cinco perfumes antigos sem vínculo na Central permanecem como estavam. Novos cadastros na Central não entram automaticamente no site.

## Decants

Desde 12/12/2026 (pedido do Josué), o sincronizador iguala `precoDecantBase` ao preço da Central sempre que o perfume já tem decant com preço-base: se o frasco muda de preço, o decant acompanha no mesmo ciclo da vigia. `disponivelDecant` continua manual e não acompanha o estoque do frasco fechado. Perfume sem `precoDecantBase` não ganha decant automaticamente. Um perfume novo não deve habilitar decants sem confirmação de preço-base e disponibilidade; use `disponivelDecant:false` enquanto não houver decisão.

## Configuração e ativação

1. Aplicar, nesta ordem, `supabase/20261101_catalog_prices.sql` e `supabase/20261129_catalog_prices.sql` no projeto correto. A função retorna somente ID, preço e disponibilidade da lista aprovada; não concede leitura das tabelas privadas.
2. Nas variáveis de Actions do repositório, configurar `DUNA_SUPABASE_PUBLISHABLE_KEY` com a chave publicável já usada pela Central. Nunca usar chave administrativa ou gravar chaves em arquivos do repositório.
3. Integrar a implementação por Pull Request.
4. Definir `DUNA_CENTRAL_SYNC_ENABLED` como `true` e executar manualmente o workflow na aba Actions.
5. Conferir resultado, eventual commit automático e publicação em `https://dunafragrancias.com.br` e uma página de produto sem `.html`.

A autorização comercial para esta rotina é alterar preço de venda e disponibilidade dos produtos vinculados conforme a Central. O commit automático em `main` é exclusivo dessa rotina; mudanças humanas seguem o fluxo normal de revisão.

## Falhas e pausa

Valores ausentes, duplicados, inválidos ou produtos extras interrompem o lote inteiro. Falhas de acesso, testes ou conflito com um commit humano também interrompem a execução. O site mantém a última publicação válida; não transforma falha de conexão em estoque zero. Consulte Actions se uma alteração não aparecer. O próximo ciclo tenta novamente, sem forçar o histórico.

Para pausar, definir `DUNA_CENTRAL_SYNC_ENABLED` como `false`. Antes de reverter um preço pelo GitHub, pausar a rotina ou corrigir a Central, para não reaplicar o valor anterior no ciclo seguinte. Reversão de código segue Pull Request; não apagar histórico ou produtos.

## Novos produtos

Cadastrar no site com dados e imagem aprovados, adicionar o ID e nome do site à lista de vínculos e atualizar a lista permitida da função SQL. Aplicar a projeção e publicar os vínculos coordenadamente; durante eventual diferença, o sincronizador rejeita o lote. Atualizar testes de quantidade, executar os geradores e conferir a visualização. Não associar produtos por semelhança de nomes.

## Validação local

Com a chave publicável disponível apenas no ambiente:

```sh
node scripts/sincronizar-central.mjs --check
node scripts/gerar-paginas-produtos.mjs
node scripts/gerar-catalogo-meta.mjs
node --test tests/*.test.cjs
```

`--check` compara sem gravar. Os testes simulam preço, esgotamento, reposição e respostas inválidas, e verificam que os decants permanecem iguais.

## Transição de novembro de 2026

A consulta v2 inclui os nove produtos novos. A v1 permanece com a lista anterior, permitindo preparar a v2 sem interromper o site publicado antes deste lote. O formato de resposta segue version: 1.

## Preço único — aprovado em 29/11/2026 (substitui a regra de 19/11)

- A Central continua guardando o valor à vista (base Pix). A importação não muda.
- O site mostra **um preço só**: `round(base ÷ 0,95)`, ao real mais próximo. Esse preço vale em **até 3x sem juros** (parcela = preço ÷ 3, em centavos).
- No Pix o cliente ganha **5% off sobre o preço exibido**: `Pix = preço × 0,95`, em centavos. Ex.: base R$ 389 → preço R$ 409 → Pix R$ 388,55.
- Diferença para a base da Central: no máximo ±R$ 0,48 por unidade, efeito do arredondamento do preço exibido.
- O carrinho não tem mais escolha Pix/cartão: mostra o total (3x sem juros) e, abaixo, o valor no Pix com 5% off. A mensagem do WhatsApp leva os dois.
- Decants: o preço de cada volumetria (com o vidrinho) passa pela mesma regra; o desconto de kit é convertido uma vez (`cardPrice(desconto)`).
- O filtro de orçamento compara com o preço exibido.
- Fonte única: `shop-core.js` (`PIX_DISCOUNT_PCT`, `INSTALLMENTS`, `cardPrice`, `pixPrice`, `installment`).

## Regra de preços aprovada em 19/11/2026 (substituída em 29/11/2026)

O preço de venda da Central continua sendo a base no Pix, sem taxa aplicada na importação. O preço padrão do site é `round(base * 1.05)`, arredondado ao real mais próximo por autorização do proprietário. Abaixo do preço aparece apenas “Desconto no Pix”, sem percentual prometido. A regra vale para perfumes, skincare e o total de cada volumetria de decant, incluindo o vidrinho, uma única vez. Os reajustes anteriores já incorporados à base dos decants são preservados.

Carrinhos somam os preços padrão por unidade e convertem o desconto de kit pela mesma regra. A escolha de pagamento no fechamento continua mostrando o total correspondente.

### Conferência de 19/11/2026

Consulta direta à tela Estoque da Central (nuvem atualizada): 117 produtos, 239 unidades. Cruzados por SKU os 116 vínculos existentes; oito mudanças de preço/disponibilidade aplicadas localmente. Não foi possível verificar o workflow remoto por falha de DNS. O Delilah Viola, SKU DUN-PAR-MAL-117, foi confirmado com base R$ 369 e cinco unidades; volume de 100 ml e decants foram autorizados. Cadastro preparado em `dados/pendentes/delilah-viola.json`; inclusão efetiva e novo vínculo aguardam arquivo de foto utilizável e ID permanente.

### Inclusão do Delilah Viola — 20/11/2026

Frasco 100 ml e decants 3/5/10 ml autorizados pelo proprietário; foto original incorporada. Base de preço R$ 369, preço padrão R$ 387; decants R$ 30/43/66. Cadastro incluído manualmente sem alterar os 116 vínculos da projeção v2. Vinculação automática deste produto permanece pendente do ID permanente e da atualização coordenada da projeção; a sincronização dos demais itens continua protegida.

Referências editoriais para família, gênero e notas: https://www.fragrantica.com/perfume/Maison-Alhambra/Delilah-Viola-136600.html e https://www.panvel.com/panvel/perfume-arabe-unissex-delilah-viola-maison-alhambra-eau-de-parfum-100ml/p-10084661 . Não foram atribuídas intensidade, ocasião ou performance.

Apresentação solicitada em 20/11: preço padrão seguido de “até 3x sem juros” e, abaixo, “5% de desconto no Pix”. Nenhum cálculo foi alterado nesta revisão de texto. Publicação aguarda aprovação do proprietário.

## Novidades de dezembro de 2026

Em 10/12/2026 entraram oito perfumes cadastrados na Central: Old Money (Armaf), Fluffy Pink e S*x on the Rocks (Bidaya), Asad, Asad Bourbon, Yara e Yara Elixir (Lattafa) e Rose Seduction VIP (Maison Alhambra). A consulta passou para `duna_catalog_prices_v4` (`supabase/20261210_catalog_prices.sql`), que soma estes IDs à v3. Tamanho, concentração e gênero vieram do site da marca ou de lojas; fotos do site da marca (Bidaya, Armaf) ou da Intense Oud (Lattafa, Maison Alhambra). Decants desses perfumes ficam desligados (`disponivelDecant:false`) até o Josué definir.

Em 11/12/2026 entraram oito lançamentos cadastrados na Central: Club de Nuit Intenso Fuego (Armaf), Liquid Brun (French Avenue), Ameer (Maison Asrar), Kit Queen of Arabia (Lattafa), 212 VIP Rosé (Carolina Herrera), 1 Million EDT e Million Gold For Her EDP (Rabanne) e Vibrato (Sospiro). A projeção passou a ser `duna_catalog_prices_v5` (v4 + estes 8 IDs), com 136 vínculos. Decants liberados por Josué para Intenso Fuego, Liquid Brun, Ameer e Vibrato.

Ainda em 11/12/2026 entraram oito skincares cadastrados na Central: Spot Cover Patch (SKIN1004), Pore+Dark Spot Brightening Cream (Celimax), Deep Vita C Capsule Serum, TXA Niacinamide 15 Serum, PDRN Pink Glutathione Capsule Cleansing Foam, PDRN Pink Collagen Airy Sun Stick e Red Succinic Acid Serum (Medicube) e No.9 NAD+ PDRN Glow Boosting Toner (Numbuzin). Preço = preço da Central. Tamanhos e guias vêm das páginas dos fabricantes; o protetor em bastão foi corrigido em 12/12 para o Airy Sun Stick (foto indicada por Josué; o Silky Sunscreen Stick era outro produto). A projeção passou a ser `duna_catalog_prices_v6` (v5 + estes 8 IDs), com 144 vínculos.

Em 12/12/2026 entrou o Vanilla Voyage (Maison Asrar), 100 ml EDP, com decant liberado por Josué. Notas pela Fragrantica (https://www.fragrantica.com/perfume/MAISON-ASRAR/Vanilla-Voyage-101562.html). A projeção passou a ser `duna_catalog_prices_v7` (v6 + este ID), com 145 vínculos. No mesmo dia o Dalal passou de R$ 599 para R$ 579 na Central e a vigia publicou sozinha.


## Vigia contínua (11/12/2026)

O agendamento de 5 em 5 minutos do GitHub roda, na prática, poucas vezes por dia. Para o site acompanhar a Central quase em tempo real, `.github/workflows/vigiar-central.yml` roda `scripts/vigiar-central.sh`: confere a Central a cada minuto por cerca de 5h45 e só publica quando preço ou disponibilidade mudam (gera páginas, roda os testes e envia os mesmos arquivos da sincronização). No fim, a própria vigia dispara a próxima execução (`workflow_dispatch`, permitido com o token padrão do GitHub). Um agendamento de hora em hora religa a vigia se a corrente parar. Não usa chave nova: só a chave pública que a sincronização já usava. Aprovado por Josué em 11/12/2026.

Para desligar: Actions → "Vigiar estoque e preços da Central" → "Disable workflow". A sincronização antiga continua como reserva.

Em 12/12/2026, a pedido do Josué, `precoDecantBase` passou a ser igual ao preço da Central em Dalal (579), Divine (429), Cedrus Blanc (429), Club de Nuit Elite (439), Emeer (249), La Vivacité (209) e La Vivacité Intensa (169). A partir daí o próprio sincronizador mantém o preço-base do decant igual ao da Central.

Em 17/12/2026 entraram seis Rasasi lançados na Central: Hawas Ice For Him (100 ml EDP, R$ 299, com decant) e Maryam, Murade, Najme, Jbeil e Emir Noir, todos de 30 ml a R$ 105 e sem decant (decisão do Josué: os de 30 ml vendem só o frasco; o decant do Emir Noir continua saindo do frasco de 80 ml). Notas e fotos pela Fragrantica. A projeção passou a ser `duna_catalog_prices_v8` (v7 + estes IDs), com 151 vínculos. No mesmo dia o Hawas Thunder passou de R$ 419 para R$ 379 na Central, e o decant acompanhou.
