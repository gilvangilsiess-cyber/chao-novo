import re,json,sys
s=open('/home/claude/fazenda/index.html').read()
s=re.sub(r'data:[a-z]+/[a-z0-9+.-]+;base64,[A-Za-z0-9+/=]+','',s)
# separa o JS e o HTML: pega literais de string do script e textos do HTML estático
segs={}
def add(t,src):
    t=t.strip()
    if len(t)<2: return
    if not re.search(r'[A-Za-zÀ-ú]{2,}',t): return
    # parece código?
    if re.search(r'(=>|\bfunction\b|\bconst\b|\blet\b|ctx\.|\.fill|#[0-9a-fA-F]{3,8}\b|^[a-z_0-9]+$|^[a-z]+[A-Z]\w*$|px;|rgba?\(|\bvar\(--)',t): return
    if re.fullmatch(r'[a-z0-9_\-. #:,]+',t) and ' ' not in t: return
    if not re.search(r'[a-zà-ú]',t): 
        if len(t)<4: return
    segs.setdefault(t,src)
def split_tpl(body):
    # troca ${...} (com aninhamento) por {N}; devolve texto e lista de expressões
    out='';exprs=[];i=0;n=len(body)
    while i<n:
        if body.startswith('${',i):
            d=1;j=i+2
            while j<n and d>0:
                if body[j]=='{':d+=1
                elif body[j]=='}':d-=1
                j+=1
            exprs.append(body[i+2:j-1]);out+='{%d}'%(len(exprs)-1);i=j
        else: out+=body[i];i+=1
    return out,exprs
# literais
pat=re.compile(r"'((?:[^'\\\n]|\\.)*)'|\"((?:[^\"\\\n]|\\.)*)\"|`((?:[^`\\]|\\.)*)`",re.S)
cnt=0
for m in pat.finditer(s):
    a,b,c=m.groups()
    if c is not None:
        txt,exprs=split_tpl(c)
        for e in exprs:
            for mm in pat.finditer(e):
                aa,bb,cc=mm.groups()
                t=aa if aa is not None else bb if bb is not None else cc
                if t and '${' not in t: 
                    for part in re.split(r'<[^>]*>',t): add(part,'n')
        for part in re.split(r'<[^>]*>',txt):
            # renumera placeholders por parte
            ids=re.findall(r'\{(\d+)\}',part)
            k={};
            def rn(mo):
                x=mo.group(1)
                if x not in k:k[x]=len(k)
                return '{%d}'%k[x]
            part=re.sub(r'\{(\d+)\}',rn,part)
            if re.fullmatch(r'\s*(\{\d+\}\s*)*',part): continue
            add(part,'t')
    else:
        t=a if a is not None else b
        t=t.replace("\\'","'").replace('\\"','"').replace('\\n','\n')
        for part in re.split(r'<[^>]*>',t): add(part,'l')
print(len(segs))
words=sum(len(re.findall(r'[A-Za-zÀ-ú]+',t)) for t in segs)
print('palavras',words)
json.dump(list(segs.keys()),open('/tmp/i18n/pt.json','w'),ensure_ascii=False,indent=0)
