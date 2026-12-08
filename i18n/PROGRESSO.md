# Tradução — como continuar
- Catálogo: i18n/cat_pt.json (7404 frases, índice = linha). Cópia em /tmp/i18n/cat.json.
- Cada idioma: i18n/<lang>/NN.tsv com "índice<TAB>tradução" ("=" = igual ao PT).
- Blocos de 480: imprimir com python (L[a:b]) em /tmp/i18n/cN.txt, ler, escrever NN.tsv.
- Montar: python3 /tmp/i18n/monta.py (cópia em i18n/monta.py) gera /tmp/vida/lang/en.js; idioma só aparece com ≥99,5%.
- Depois: bash /tmp/rebuild.sh, testes, publicar.
- Inglês: feito até 7099 (blocos 00-14). Próximo: 7100.
