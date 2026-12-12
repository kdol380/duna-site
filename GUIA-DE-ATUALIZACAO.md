# Guia de atualização do site Duna Fragrâncias

- **Responsáveis autorizados:** Josué e Isac (`@isacrezendemarques380`)
- **Execução:** Josué ou Isac com apoio do Codex
- **Última atualização:** 07/10/2026
**Revisão:** sempre que o catálogo ou a forma de publicação mudar

## Finalidade

Este guia permite que outra pessoa atualize preços, estoque, produtos, fotos e textos sem depender do histórico desta conversa. O GitHub guarda a versão oficial e a Cloudflare publica a branch `main` em `https://dunafragrancias.com.br`.

## Escopo

Este processo cobre alterações de perfumes, skincare, preços, disponibilidade, imagens e textos do site. Também cobre revisão pelo GitHub e publicação pela Cloudflare.

Não cobre compartilhamento de senhas, compra ou configuração de domínio e mudanças comerciais sem confirmação do responsável.

## O que cada responsável precisa

1. Uma conta própria no GitHub.
2. Aceitar o convite para o repositório `kdol380/duna-site`.
3. Abrir o repositório no Codex.
4. Informar dados comerciais exatos. O Codex não deve adivinhar preços, estoque ou informações de produtos.

Nunca compartilhe senhas ou códigos de acesso. Cada pessoa usa sua própria conta.

## Responsabilidades

| Etapa | Isac | Codex | Josué | Cloudflare |
|---|---|---|---|---|
| Informar a mudança | Pode solicitar | Ajuda a identificar dados faltantes | Pode solicitar | — |
| Alterar o site | Acompanha | Executa e verifica | — | — |
| Conferir preço e estoque | Autorizado | Mostra exatamente o que mudou | Autorizado | — |
| Aprovar a publicação | Autorizado | Prepara o Pull Request | Autorizado | — |
| Colocar no ar | Aprova a integração | — | Aprova a integração | Publica automaticamente a branch `main` |

## Fluxo simples

```text
Pedido com dados exatos
        ↓
Codex atualiza uma branch separada
        ↓
Codex testa e envia para revisão no GitHub
        ↓
Josué ou Isac confere a prévia local ou a branch de revisão
        ↓
Aprovação e publicação no site oficial
```

## Preço e estoque pela Central

Com a sincronização ativada, altere o preço de venda e o estoque dos produtos vinculados na Central. Estoque zero ou produto inativo aparece como esgotado após uma execução e publicação; há atraso de alguns minutos, sem prazo garantido. Fotos, textos, layout e inclusão de produtos continuam no GitHub. Veja configuração, pausa e tratamento de falhas em `docs/sincronizacao-central.md`.

Os exemplos manuais abaixo valem para produtos ainda não vinculados e mudanças editoriais. Para um produto vinculado, corrija o dado comercial na Central.

## Lista de preços e PDF para enviar

A página `https://dunafragrancias.com.br/lista` mostra perfumes, decants e skincare numa lista só, com busca e filtros por gênero, marca e disponibilidade. O PDF (`duna-lista-de-precos.pdf`) sai da mesma lista, em formato de celular, com índice clicável por gênero e faixa de preço.

- **Mandar o PDF pelo celular:** abra `/lista` e toque em **Enviar o PDF**. O compartilhamento do celular abre com o arquivo anexado; escolha o WhatsApp e o contato. No computador, use **Baixar PDF**.
- **Mandar uma lista já filtrada:** envie o link com o filtro, por exemplo `dunafragrancias.com.br/lista?genero=Feminino` ou `dunafragrancias.com.br/lista?marca=Lattafa&disponiveis=1`.
- **Sincronização:** a lista e o PDF são gerados a partir dos mesmos dados do site. Quando um PR muda produtos, a página `/lista` muda no merge e o PDF é refeito pela automação “Atualizar PDF da lista de preços” poucos minutos depois (ela grava um commit “Atualiza PDF da lista de preços” na `main`, e a Cloudflare publica). Mudanças vindas da Central refazem o PDF na própria sincronização. A capa traz a data da última atualização. Um PDF já enviado não muda no celular do cliente; para valores atuais, mande de novo ou envie o link.
- **Se o PDF não atualizar:** no GitHub, abra **Actions** → **Atualizar PDF da lista de preços** → **Run workflow** (branch `main`). Em seguida, confira a data na capa do PDF.
- Os pedidos feitos pelo PDF chegam no WhatsApp com “Vi na lista de preços”, para identificar a origem.

## Como pedir uma alteração

Use uma solicitação objetiva:

> No site Duna, altere o preço do Fakhar Black de R$ 220 para R$ 239. Ele está disponível. Não modifique os outros produtos. Teste e envie a atualização para revisão no GitHub.

Para marcar um produto como esgotado:

> Marque o Turathi Electric como esgotado. Mantenha o preço atual e não altere os demais produtos. Teste e envie para revisão.

Para adicionar um produto novo, informe:

- nome completo;
- marca;
- preço;
- tamanho ou volume;
- disponível ou esgotado;
- foto do produto;
- descrição e características, caso devam aparecer no site.

Se alguma informação estiver faltando, o Codex deve perguntar antes de fazer a alteração.

## Passo a passo de uma atualização

### 1. Abrir e sincronizar

**Quem:** Josué ou Isac com apoio do Codex

**Quando:** antes de toda atualização

**Como:** abrir o repositório `duna-site` e pedir ao Codex para conferir se está sincronizado com o GitHub. Se houver alterações de outra pessoa ainda não concluídas, não sobrescrever.

**Resultado:** trabalho iniciado a partir da versão correta.

### 2. Informar os dados

**Quem:** Josué ou Isac

**Quando:** depois da sincronização

**Como:** enviar o pedido com produto, valor, estoque e demais informações exatas. Anexar a foto quando necessário.

**Resultado:** solicitação completa, sem espaço para o chat inventar dados.

### 3. Atualizar e testar

**Quem:** Codex

**Quando:** depois de confirmar todos os dados

**Como:** criar uma branch separada, modificar somente o necessário e conferir páginas, imagens, preços, estoque e WhatsApp.

**Resultado:** alteração pronta sem afetar o site oficial.

### 4. Enviar para revisão

**Quem:** Codex com autorização de quem solicitou a atualização

**Quando:** depois dos testes

**Como:** enviar a branch ao GitHub e abrir um Pull Request descrevendo exatamente o que mudou.

**Resultado:** link de revisão e prévia local quando necessário.

### 5. Aprovar e publicar

**Quem:** Josué ou Isac

**Quando:** depois de conferir o Pull Request e a prévia

**Como:** validar valores, estoque, fotos, textos e aparência. Aprovar a integração somente se tudo estiver correto.

**Resultado:** a Cloudflare publica automaticamente a nova versão da branch `main`.

## Conferência antes de aprovar

- [ ] O nome do produto está correto.
- [ ] O preço está exatamente como foi informado.
- [ ] A disponibilidade está correta.
- [ ] A foto corresponde ao produto e aparece no site.
- [ ] Nenhum outro produto foi alterado sem pedido.
- [ ] O botão do WhatsApp abre com o produto correto.
- [ ] O catálogo funciona no celular e no computador.
- [ ] A prévia e o site no ar (`dunafragrancias.com.br`) estão corretos.

## Situações especiais

| Situação | O que fazer |
|---|---|
| Duas pessoas alteraram o mesmo produto | Não escolher uma versão automaticamente; confirmar qual informação é a válida. |
| Preço ou estoque não foi informado | Perguntar antes de editar. |
| A foto não foi enviada | Manter a foto atual ou aguardar o arquivo; não usar imagem aleatória. |
| Produto novo sem descrição ou características | Solicitar os dados; não inventar alegações sobre o produto. |
| A prévia está diferente do esperado | Não aprovar; corrigir na mesma branch e conferir novamente. |
| Alteração urgente | Manter a revisão. Urgência não justifica publicar preço ou estoque sem conferência. |

## Padrão esperado

| Indicador | Meta |
|---|---|
| Preços ou estoque publicados incorretamente | Zero |
| Produtos modificados sem solicitação | Zero |
| Atualizações de colaborador revisadas antes da produção | 100% |
| Imagens quebradas após atualização | Zero |

## Arquivos relacionados

- `AGENTS.md`: regras automáticas para o Codex.
- `app.js`: catálogo de perfumes, preços, estoque e WhatsApp.
- `skincare.html`: catálogo de skincare.
- `assets/`: imagens do site.
- `catalogo-meta.csv`: feed público para o catálogo do Meta Commerce Manager.
- `scripts/gerar-catalogo-meta.mjs`: recria e valida o feed da Meta depois de qualquer alteração de produto, preço, estoque ou imagem.
- `https://dunafragrancias.com.br`: endereço público do site (Cloudflare, páginas sem `.html`).

## Páginas individuais e recursos de descoberta

A lista completa do que conferir antes de cada commit está em `AGENTS.md`, seção “Checklist antes de todo commit”. Resumo — após atualizar catálogo, estoque, preços, imagens ou skincare, execute na raiz:

```sh
node scripts/gerar-paginas-produtos.mjs
node scripts/gerar-catalogo-meta.mjs
node --test tests/discovery.test.cjs
```

Inclua as páginas de `produtos/`, `skincare-data.js`, `sitemap.xml` e `catalogo-meta.csv` atualizados na mesma revisão. As páginas são geradas a partir de `app.js` e `skincare.html`; não edite os arquivos gerados manualmente.

`shop-core.js` centraliza orçamento, classificação do quiz e descontos. `discovery.js` e `discovery.css` implementam favoritos locais, comparação, kit e cotação manual. O CEP é opcional e vai na mensagem do pedido: não há cálculo automático de frete. Favoritos ficam somente neste navegador.

Os decants têm preço-base em `precoDecantBase` (igualado ao preço da Central pela sincronização desde 12/12/2026) e disponibilidade manual em `disponivelDecant`, sem acompanhar o estoque do frasco fechado e sem estoque separado de líquido. O controle de frascos abertos e volumes será tratado em uma etapa própria no Supabase.

**Régua de preço dos decants (24/11/2026).** O preço de cada tamanho sai do preço por ml do frasco: `precoDecantBase` dividido pelos ml de `tamanho`. Esse valor é multiplicado pelo fator do 10 ml, que é 1,6 até R$ 3,50 por ml do frasco e cai aos poucos até 1,3 a partir de R$ 6 por ml, sem degrau entre as faixas. O 5 ml usa 1,2 vez esse fator e o 3 ml usa 1,4 vez, então o ml fica mais caro quanto menor o decant. Some o vidrinho de R$ 8 e arredonde ao real. `descontoDecant` continua aplicando promoção sobre o resultado. Na padronização de 24/11/2026, `precoDecantBase` passou a ser o preço cheio do frasco (`precoAnterior` quando há oferta). Desde 12/12/2026, ao reajustar um frasco na Central, a vigia atualiza `precoDecantBase` sozinha (só a disponibilidade do decant segue manual).
