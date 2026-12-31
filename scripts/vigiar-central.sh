#!/usr/bin/env bash
# Vigia a Central: confere preço e disponibilidade a cada minuto e publica no site
# só quando algo muda. Erros passageiros (Central fora do ar, push recusado,
# teste falhando) não derrubam a vigia: ela registra e tenta de novo no minuto seguinte.
set -u
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
fim=$((SECONDS + ${VIGIA_SEGUNDOS:-20700}))
while [ "$SECONDS" -lt "$fim" ]; do
  git fetch -q origin main && git reset -q --hard origin/main
  if node scripts/sincronizar-central.mjs > /tmp/sync.json 2> /tmp/sync.err; then
    if ! git diff --quiet -- app.js skincare.html; then
      if node scripts/gerar-paginas-produtos.mjs > /dev/null \
        && node scripts/gerar-catalogo-meta.mjs > /dev/null \
        && node --test tests/*.test.cjs > /tmp/testes.log 2>&1; then
        node scripts/gerar-lista-pdf.mjs --obrigatorio > /dev/null 2>&1 || echo "PDF não refeito; o anterior continua no ar"
        git add app.js skincare.html skincare-data.js catalogo-meta.csv google-merchant.xml sitemap.xml index.html catalogo.html produtos/ lista.html duna-lista-de-precos.pdf dados/lista-pdf.json
        if git commit -q -m 'Sincroniza preço e disponibilidade da Central' && git push -q origin HEAD:main; then
          echo "$(date -u +%FT%TZ) publicado"; cat /tmp/sync.json
        else
          echo "$(date -u +%FT%TZ) push recusado; tenta de novo"
        fi
      else
        echo "$(date -u +%FT%TZ) testes falharam; nada publicado"; tail -20 /tmp/testes.log
      fi
    fi
  else
    echo "$(date -u +%FT%TZ) Central indisponível: $(tail -1 /tmp/sync.err)"
  fi
  sleep 60
done
