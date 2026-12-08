# junta os .tsv de cada idioma num dicionário pt->tradução e gera /tmp/vida/lang/<l>.js
import json,glob,os,sys,re
cat=json.load(open('/home/claude/chao-novo/i18n/cat_pt.json'))
out='window.I18N=window.I18N||{};\n'
for l in ['en','es','zh','ja','ko','de','fr','ru']:
    D={}
    for f in sorted(glob.glob(f'/home/claude/chao-novo/i18n/{l}/*.tsv')):
        for ln in open(f,encoding='utf-8'):
            ln=ln.rstrip('\n')
            if '\t' not in ln: continue
            i,t=ln.split('\t',1)
            if i.strip().isdigit() and int(i)<len(cat): D[cat[int(i)]]=cat[int(i)] if t=='=' else t.replace('⏎','\n')
    if not D: continue
    cob=len(D)/len(cat)
    if cob>=0.995: D['__pronto']=1
    print(l,len(D),f'{cob:.1%}',file=sys.stderr)
    out+=f'window.I18N.{l}='+json.dumps(D,ensure_ascii=False)+';\n'
open('/tmp/vida/lang/en.js','w').write(out)
