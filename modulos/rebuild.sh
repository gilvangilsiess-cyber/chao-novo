cd /home/claude/fazenda; cp index_antes_iso33.html index.html; python3 - <<'P'
p='/home/claude/fazenda/index.html';s=open(p).read()
s=s.replace("const wx=(e.clientX*dpr+offX)/scale,wy=(e.clientY*dpr+offY)/scale","const[wx,wy]=telaMundo(e)")
a="const telaDe=(wx,wy)=>[(wx*scale-offX)/dpr,(wy*scale-offY)/dpr];"
assert s.count(a)==1
s=s.replace(a,"const telaDe=(wx,wy)=>telaDeIso(wx,wy);")
b="vy=(keys.arrowdown||keys.s?1:0)-(keys.arrowup||keys.w?1:0);if(vx||vy)P.target=null}"
assert s.count(b)==1
s=s.replace(b,b+"[vx,vy]=jvMundo(vx,vy);")
h1="for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=idx(x,y),g=MAP.g[i],X=x*TS,Y=y*TS;\n    if(g==='z'||g==='s')"
assert s.count(h1)==1
s=s.replace(h1,h1.replace("Y=y*TS;\n","Y=y*TS;if(CH2ON&&CH2T[g]&&chao2Ativo())continue;if((g==='m'||g==='r')&&mina39Ativo())continue;\n"))
h2="for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=idx(x,y),g=MAP.g[i],X=x*TS,Y=y*TS;\n    if(g==='w'&&MAP.g[idx(x,y-1)]==='n')D(ART.deck_pe,X,Y);"
assert s.count(h2)==1
s=s.replace(h2,h2+"if(CH2ON&&CH2E[g]&&chao2Ativo()){if(g==='w'||g==='q')agua2(x,y,X,Y,now);continue}")
h3="for(const c of [ctx,ectx,mctx])c.setTransform(AR,0,0,AR,-cxi,-cyi);mctx.fillStyle='#fff';"
assert s.count(h3)==1
s=s.replace(h3,h3+"chao2Desenha(now);mina39Desenha(now);")
h4="ctx.fillStyle='#0c0806';ctx.fillRect(0,0,SW,SHh);"
assert s.count(h4)==1
s=s.replace(h4,"fundoInt();")
h10="if(S.mapa==='caverna'){MAP=SERRA;S.mapa='serra';S.px=19*TS+8;S.py=11*TS+12}"
assert s.count(h10)>=1,'h10'
h11="d.textContent=mina?'MINA':"
assert s.count(h11)==1,'h11'
s=s.replace(h11,"d.textContent=mina?(MAP.galeria?'SERRA':MAP.cav?'GRUTA':'MINA'):")
h12="if(mina){e.textContent='Andar '+MAP.andar;"
assert s.count(h12)==1,'h12'
s=s.replace(h12,"if(mina){e.textContent=MAP.galeria?'Galeria':'Andar '+MAP.andar;")
for a,b in [("Bom dia! Você é quem comprou o sítio lá de cima, não é?","Bom dia! Você é quem ficou com o sítio lá de cima, não é? A vila inteira quer saber quem foi que te deu aquela escritura."),
  ("Boa tarde. Você deve ser quem comprou o sítio. Fico feliz: terra parada é como livro fechado.","Boa tarde. Você deve ser quem chegou pro sítio parado. Fico feliz: terra parada é como livro fechado."),
  ("Depois de anos abrindo portas e levando os outros aos seus destinos, você juntou o que pôde e comprou um sítio abandonado na <span class=\"nVila\">Vila da Oliveira</span>. A casa é um cômodo só e o mato tomou conta. Mas, pela primeira vez, a terra tem o seu nome.","Na última corrida da noite, um passageiro desconhecido deixou no banco de trás uma escritura com o seu nome: um sítio parado há trinta anos na <span class=\"nVila\">Vila da Oliveira</span>. Quem deu, e por quê, ninguém sabe ainda. A casa é um cômodo só e o mato tomou conta. Mas, pela primeira vez, a terra tem o seu nome."),
  ("O papel está dobrado com cuidado. Falta só uma coisa: o nome que você vai dar a esta terra.","Escritura de doação. No lugar do nome de quem doou, só um lacre com uma araucária. Falta uma coisa: o nome que você vai dar a esta terra.")]:
    assert s.count(a)==1,a[:40]
    s=s.replace(a,b)
s=s.replace(h10,h10+"if(S.mapa==='galeria'||S.mapa==='alto'){MAP=SERRA;S.mapa='serra';S.px=38*TS+8;S.py=11*TS+12}")
h9="function menuEsp(n,txt){const m=missaoEsp(n.id),ops=[['top','Quer me explicar uma coisa?']];"
assert s.count(h9)==1,'h9'
s=s.replace(h9,"function menuEsp(n,txt){const m=missaoEsp(n.id),ops=(TOPICOS[n.id]||[]).length?[['top','Quer me explicar uma coisa?']]:[];")
h8="const O=OFICIO[n.id],el=$('tkOpt');if(!CENA&&el){el.innerHTML='';if(O&&O.aberto()){const t=typeof O.b==='function'?O.b():O.b;if(t)el.innerHTML=`<button class=\"btn tk15\" data-of=\"${n.id}\">${t}</button>`}}"
assert s.count(h8)==1,'h8'
s=s.replace(h8,"const O=OFICIO[n.id],el=$('tkOpt');if(!CENA&&el){if(ESPM){if(O&&O.aberto()&&!el.querySelector('.tk15')){const t=typeof O.b==='function'?O.b():O.b;if(t)el.insertAdjacentHTML('afterbegin',`<button class=\"btn tk15\" data-of=\"${n.id}\">${t}</button>`)}}else{el.innerHTML='';if(O&&O.aberto()){const t=typeof O.b==='function'?O.b():O.b;if(t)el.innerHTML=`<button class=\"btn tk15\" data-of=\"${n.id}\">${t}</button>`}}}")
h5="else if(h%6===0)sway(ART['tuft'+e],X+(h>>3)%9,Y+(h>>6)%8+2,Y+(h>>6)%8+8,.14,x*.6+y*.3,now,X+(h>>3)%9+3);"
assert s.count(h5)==1
s=s.replace(h5,"else if(CH2ON&&chao2Ativo()){tufo2(x,y,X,Y,e,h,now)}"+h5)
h6="else sway(o==='F'?SEASON.forest:SEASON.tree,X-4+sh,Y-15,Y+16,ar?.01:o==='F'?.012:.022,x*.7+y*.2,now)"
assert s.count(h6)==1
s=s.replace(h6,"else if(!arvClassica(o,x,y,X,Y,sh,now))"+h6[5:])
h7="const cr=MAP.crops[i];if(cr){const st=stage(cr),img=ART[`crop_${cr.tipo}_${st}`];list.push({b:Y+14,d:()=>{"
assert s.count(h7)==1
s=s.replace(h7,h7+"if(plantaClassica(cr,st,x,y,X,Y,now,i))return;")

for a,b in [("escrever(){const t=TK.falas[TK.k];","escrever(){const t=window.T43?T43(TK.falas[TK.k]):TK.falas[TK.k];"),("escrever=function(){const t=TK.falas[TK.k];","escrever=function(){const t=window.T43?T43(TK.falas[TK.k]):TK.falas[TK.k];"),("Math.min(C.txt.length,","Math.min((window.T43?T43(C.txt):C.txt).length,"),("el.textContent=C.txt.slice(0,n)","el.textContent=(window.T43?T43(C.txt):C.txt).slice(0,n)"),("function texto31(s){","function texto31(s){if(window.T43)s=T43(s);"),("S.ovos.push({x,y})","S.ovos.push({x,y,id:window.ovoDe45?ovoDe45(g):'ovo'})"),("if(!g.ninho&&Math.random()<.85)g.ninho=true","if(!g.ninho&&!g.esp&&Math.random()<.85)g.ninho=true"),("addItem('ovo',1)){S.ovos.splice(e,1);addFx(tx,ty,'+1 Ovo','#fff');crouch();segurar('ovo');","addItem(S.ovos[e].id||'ovo',1)){const _id=S.ovos[e].id||'ovo';S.ovos.splice(e,1);addFx(tx,ty,'+1 '+ITEMS[_id].nome,'#fff');crouch();segurar(_id);"),("D(ART.ovo_chao,X,Y)","D((o.id&&ART['chao45_'+o.id])||ART.ovo_chao,X,Y)"),("if(S.coop&&S.galinhas.length<4)ex.push(['galinha','Galinha',800,{},'Bota ovos se receber carinho todo dia.']);","if(S.coop&&S.galinhas.filter(g=>!g.esp).length<4)ex.push(['galinha','Galinha',800,{},'Bota ovos se receber carinho todo dia.']);if(window.loja45)loja45(ex);"),("else{S.galinhas.push({nome:NOMES[S.galinhas.length],afeto:0,afagou:false});chInit();","else if(window.compra45&&compra45(x)){}else{S.galinhas.push({nome:NOMES[S.galinhas.filter(g=>!g.esp).length],afeto:0,afagou:false});chInit();"),("ctx.globalAlpha=1}\n  fireflies(now,dt);emissive();emissiveVila(now);","ctx.globalAlpha=1}try{window.desenharDano44&&desenharDano44(now)}catch(e){}\n  fireflies(now,dt);emissive();emissiveVila(now);"),("ctx.globalAlpha=1}\n  const noite=S.min>=1080||S.min<390;","ctx.globalAlpha=1}try{window.desenharDano44&&desenharDano44(now)}catch(e){}\n  const noite=S.min>=1080||S.min<390;"),("if(s&&ITEMS[s].comida)v='Comer'","if(s&&(ITEMS[s].comida||ITEMS[s].vida44))v=window.verboCons44?verboCons44(s):'Comer'"),("if(I.comida)return'Comer'","if(I.comida||I.vida44)return window.verboCons44?verboCons44(s):'Comer'"),("v!=='Comer'","!(window.VERBOS44?VERBOS44.has(v):v==='Comer')"),("S.energia=Math.max(0,S.energia-v)","window.hpOk44?(hpOk44(),S.hp44=Math.max(0,S.hp44-v)):(S.energia=Math.max(0,S.energia-v))"),("if(S.energia<=0){toast('Você desmaiou na gruta...');fimDoDia(true)}","if(window.desmaiouHP44?S.hp44<=0:S.energia<=0){if(window.desmaiouHP44)desmaiouHP44();else{toast('Você desmaiou na gruta...');fimDoDia(true)}}"),("machucar(m.dmg,dx,dy);if(S.energia<=0)return}}","machucar(m.dmg,dx,dy);if((window.desmaiouHP44?S.hp44:S.energia)<=0)return}}"),("ctx.drawImage(img,-12,-30.5,24,32);ctx.restore();\n  if(e>1150)","ctx.drawImage(img,-12,-30.5,24,32);eqDeitado40(now,lado);ctx.restore();\n  if(e>1150)")]:
    assert s.count(a)>=1,a;s=s.replace(a,b)
m=open('/tmp/vida/iso33.js').read()+'\n'+open('/tmp/vida/arte33.js').read()+'\n'+open('/tmp/vida/chao2.js').read()+'\n'+open('/tmp/vida/int2.js').read()+'\n'+open('/tmp/vida/teste34.js').read()+'\n'+open('/tmp/vida/gal35.js').read()+'\n'+open('/tmp/vida/alto36.js').read()+'\n'+open('/tmp/vida/alto37.js').read()+'\n'+open('/tmp/vida/semana37.js').read()+'\n'+open('/tmp/vida/intro38.js').read()+'\n'+open('/tmp/vida/fix39.js').read()+'\n'+open('/tmp/vida/intro39.js').read()+'\n'+open('/tmp/vida/velho39.js').read()+'\n'+open('/tmp/vida/mina39.js').read()+'\n'+open('/tmp/vida/entrada39.js').read()+'\n'+open('/tmp/vida/rpg40.js').read()+'\n'+open('/tmp/vida/roupa41.js').read()+'\n'+open('/tmp/vida/caminhos42.js').read()+'\n'+open('/tmp/vida/vida44.js').read()+'\n'+open('/tmp/vida/dano44.js').read()+'\n'+open('/tmp/vida/mega45.js').read()+'\n'+open('/tmp/vida/visual46.js').read()+'\n'+open('/tmp/vida/visual47.js').read()+'\n'+open('/tmp/vida/regador48.js').read()+'\n'+open('/tmp/vida/planta49.js').read()+'\n'+open('/tmp/vida/novas50.js').read()+'\n'+open('/tmp/vida/cuidado49.js').read()+'\n'+open('/tmp/vida/cena50.js').read()+'\n'+open('/tmp/vida/intro51.js').read()+'\n'+open('/tmp/vida/som52.js').read()+'\n'+open('/tmp/vida/natal53.js').read()+'\n'+open('/tmp/vida/ajuste54.js').read()+'\n'+open('/tmp/vida/detalhe55.js').read()+'\n'+open('/tmp/vida/guia56.js').read()+'\n'+open('/tmp/vida/lang/en.js').read()+'\n'+open('/tmp/vida/i18n43.js').read();assert s.count("const energiaMax=()=>100+")==1;s=s.replace("const energiaMax=()=>100+","let energiaMax=()=>100+");s=s.replace("if(id==='eu'&&ART.eu_down_parado0)","if(false&&id==='eu'&&ART.eu_down_parado0)");
x='const lst=caps.map(c=>`<button class="btn" data-cap="${c.n}"';assert s.count(x)==1,'cap';s=s.replace(x,'const lst=caps.map((c,i)=>`<button class="btn" data-cap="${c.n||i+1}"');s=s.replace('📖 ${nomeCap28(c.n)}','📖 ${nomeCap28(c.n||i+1)}');k="const atlas2Img=";s=s.replace(k,m+"\n"+k);open(p,'w').write(s)
x='while(Object.keys(reg).length<12&&t++<900){const x=2+(Math.random()*(SER_W-4)|0)';assert s.count(x)>=1,'while(Object.keys(reg).length<';s=s.replace(x,'while(Object.keys(reg).length<6&&t++<900){const x=2+(Math.random()*(SER_W-4)|0)')
x='while(Object.keys(reg).length<12&&t++<900){const x=2+(Math.random()*(LIT_W-4)|0)';assert s.count(x)>=1,'while(Object.keys(reg).length<';s=s.replace(x,'while(Object.keys(reg).length<6&&t++<900){const x=2+(Math.random()*(LIT_W-4)|0)')
x='S.flags.amuletoMata?22:14';assert s.count(x)>=1,'S.flags.amuletoMata?22:14';s=s.replace(x,'S.flags.amuletoMata?11:7')
x='espalharColeta(VILA,VILA.g,VILA.o,true,7)';assert s.count(x)>=1,'espalharColeta(VILA,VILA.g,VIL';s=s.replace(x,'espalharColeta(VILA,VILA.g,VILA.o,true,3)')
x='espalharColeta(S,S.g,S.o,false,6)';assert s.count(x)>=1,'espalharColeta(S,S.g,S.o,false';s=s.replace(x,'espalharColeta(S,S.g,S.o,false,3)')
x='{const[a,b2]=ptile(),j=idx(a,b2),rg=coletaMap();if(rg&&rg[j])pegarColeta(j)}';assert s.count(x)>=1,'{const[a,b2]=ptile(),j=idx(a,b';s=s.replace(x,'')
x="D(SPR_MAQ[o],X,Y-4)";assert s.count(x)>=1,'esp49';s=s.replace(x,"(o==='\u00ca'?sway(SPR_MAQ[o],X+8-SPR_MAQ[o].width/AR/2,Y+15-SPR_MAQ[o].height/AR,Y+15,.012,X*.3,performance.now(),X+8):D(SPR_MAQ[o],X,Y-4))")
open(p,'w').write(s)
P
bash /tmp/mkdbg.sh
sed -i "s|<title>|<script>try{localStorage.setItem('or_iso','0')}catch(e){}</script><title>|" dbg2.html dbg3.html
sed "s|localStorage.setItem('or_iso','0')|localStorage.setItem('or_iso2','1')|" dbg2.html > dbgI.html
