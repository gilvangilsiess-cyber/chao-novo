# Tradução — como continuar
- Catálogo: i18n/cat_pt.json (7404 frases, índice = linha). Cópia em /tmp/i18n/cat.json.
- Cada idioma: i18n/<lang>/NN.tsv com "índice<TAB>tradução" ("=" = igual ao PT).
- Blocos de 480: imprimir com python (L[a:b]) em /tmp/i18n/cN.txt, ler, escrever NN.tsv.
- Montar: python3 /tmp/i18n/monta.py (cópia em i18n/monta.py) gera /tmp/vida/lang/en.js; idioma só aparece com ≥99,5%.
- Depois: bash /tmp/rebuild.sh, testes, publicar.
- Inglês: COMPLETO (blocos 00-16; 16 = textos do HTML e moldes de frases montadas).
- Outros idiomas PAUSADOS a pedido do Gilvan: por ora só PT e EN. Se retomar, espanhol primeiro, mesmos índices de cat_pt.json.
