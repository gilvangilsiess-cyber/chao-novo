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
m=open('/tmp/vida/iso33.js').read()+'\n'+open('/tmp/vida/arte33.js').read()+'\n'+open('/tmp/vida/chao2.js').read()+'\n'+open('/tmp/vida/int2.js').read()+'\n'+open('/tmp/vida/teste34.js').read()+'\n'+open('/tmp/vida/gal35.js').read()+'\n'+open('/tmp/vida/alto36.js').read()+'\n'+open('/tmp/vida/alto37.js').read()+'\n'+open('/tmp/vida/semana37.js').read()+'\n'+open('/tmp/vida/intro38.js').read()+'\n'+open('/tmp/vida/fix39.js').read()+'\n'+open('/tmp/vida/intro39.js').read()+'\n'+open('/tmp/vida/velho39.js').read()+'\n'+open('/tmp/vida/mina39.js').read()+'\n'+open('/tmp/vida/entrada39.js').read()+'\n'+open('/tmp/vida/rpg40.js').read()+'\n'+open('/tmp/vida/roupa41.js').read()+'\n'+open('/tmp/vida/caminhos42.js').read()+'\n'+open('/tmp/vida/vida44.js').read()+'\n'+open('/tmp/vida/dano44.js').read()+'\n'+open('/tmp/vida/mega45.js').read()+'\n'+open('/tmp/vida/visual46.js').read()+'\n'+open('/tmp/vida/visual47.js').read()+'\n'+open('/tmp/vida/regador48.js').read()+'\n'+open('/tmp/vida/planta49.js').read()+'\n'+open('/tmp/vida/novas50.js').read()+'\n'+open('/tmp/vida/cuidado49.js').read()+'\n'+open('/tmp/vida/cena50.js').read()+'\n'+open('/tmp/vida/intro51.js').read()+'\n'+open('/tmp/vida/som52.js').read()+'\n'+open('/tmp/vida/natal53.js').read()+'\n'+open('/tmp/vida/ajuste54.js').read()+'\n'+open('/tmp/vida/detalhe55.js').read()+'\n'+open('/tmp/vida/guia56.js').read()+'\n'+open('/tmp/vida/nome57.js').read()+'\n'+open('/tmp/vida/fazenda58.js').read()+'\n'+open('/tmp/vida/vilao59.js').read()+'\n'+open('/tmp/vida/braganca60.js').read()+'\n'+open('/tmp/vida/mapas61.js').read()+'\n'+open('/tmp/vida/chao62.js').read()+'\n'+open('/tmp/vida/arvore63.js').read()+'\n'+open('/tmp/vida/deco64.js').read()+'\n'+open('/tmp/vida/hud65.js').read()+'\n'+open('/tmp/vida/ponte70.js').read()+'\n'+open('/tmp/vida/tocao68.js').read()+'\n'+open('/tmp/vida/casas69.js').read()+'\n'+open('/tmp/vida/mundo71.js').read()+'\n'+open('/tmp/vida/mapa72.js').read()+'\n'+open('/tmp/vida/comida72.js').read()+'\n'+open('/tmp/vida/bau72.js').read()+'\n'+open('/tmp/vida/auto72.js').read()+'\n'+open('/tmp/vida/espada72.js').read()+'\n'+open('/tmp/vida/arma72.js').read()+'\n'+open('/tmp/vida/mapa73.js').read()+'\n'+open('/tmp/vida/mapa74.js').read()+'\n'+open('/tmp/vida/mapa75.js').read()+'\n'+open('/tmp/vida/signs76.js').read()+'\n'+open('/tmp/vida/lang/en.js').read()+'\n'+open('/tmp/vida/i18n43.js').read();assert s.count("const energiaMax=()=>100+")==1;s=s.replace("const energiaMax=()=>100+","let energiaMax=()=>100+");s=s.replace("if(id==='eu'&&ART.eu_down_parado0)","if(false&&id==='eu'&&ART.eu_down_parado0)");
x='const lst=caps.map(c=>`<button class="btn" data-cap="${c.n}"';assert s.count(x)==1,'cap';s=s.replace(x,'const lst=caps.map((c,i)=>`<button class="btn" data-cap="${c.n||i+1}"');s=s.replace('📖 ${nomeCap28(c.n)}','📖 ${nomeCap28(c.n||i+1)}');k="const atlas2Img=";s=s.replace(k,m+"\n"+k);open(p,'w').write(s)
x='while(Object.keys(reg).length<12&&t++<900){const x=2+(Math.random()*(SER_W-4)|0)';assert s.count(x)>=1,'while(Object.keys(reg).length<';s=s.replace(x,'while(Object.keys(reg).length<6&&t++<900){const x=2+(Math.random()*(SER_W-4)|0)')
x='while(Object.keys(reg).length<12&&t++<900){const x=2+(Math.random()*(LIT_W-4)|0)';assert s.count(x)>=1,'while(Object.keys(reg).length<';s=s.replace(x,'while(Object.keys(reg).length<6&&t++<900){const x=2+(Math.random()*(LIT_W-4)|0)')
x='S.flags.amuletoMata?22:14';assert s.count(x)>=1,'S.flags.amuletoMata?22:14';s=s.replace(x,'S.flags.amuletoMata?11:7')
x='espalharColeta(VILA,VILA.g,VILA.o,true,7)';assert s.count(x)>=1,'espalharColeta(VILA,VILA.g,VIL';s=s.replace(x,'espalharColeta(VILA,VILA.g,VILA.o,true,3)')
x='espalharColeta(S,S.g,S.o,false,6)';assert s.count(x)>=1,'espalharColeta(S,S.g,S.o,false';s=s.replace(x,'espalharColeta(S,S.g,S.o,false,3)')
x='{const[a,b2]=ptile(),j=idx(a,b2),rg=coletaMap();if(rg&&rg[j])pegarColeta(j)}';assert s.count(x)>=1,'{const[a,b2]=ptile(),j=idx(a,b';s=s.replace(x,'')
x="D(SPR_MAQ[o],X,Y-4)";assert s.count(x)>=1,'esp49';s=s.replace(x,"(o==='\u00ca'?sway(SPR_MAQ[o],X+8-SPR_MAQ[o].width/AR/2,Y+15-SPR_MAQ[o].height/AR,Y+15,.012,X*.3,performance.now(),X+8):D(SPR_MAQ[o],X,Y-4))")
x='const ip=Math.max(1,Math.floor(f));pix=ip;w/=f/ip;h/=f/ip';assert s.count(x)==1,'zoom57';s=s.replace(x,'if(f>=1){const ip=Math.floor(f);pix=ip;w/=f/ip;h/=f/ip}else pix=f')
x='RS=rsDe(QLV);ESC=Math.min(.5,RS)';assert s.count(x)==1,'rs57';s=s.replace(x,'RS=rsDe(QLV)*Math.min(1,pix);ESC=Math.min(.5,RS)')
x="nome:'Seu sítio',seta";assert s.count(x)==2,'saidas57';s=s.replace(x,"nome:S.nomeFazenda||'Seu sítio',seta")
x='const ZMIN=6,ZMAX=18';assert s.count(x)==1,'zmax57';s=s.replace(x,'const ZMIN=6,ZMAX=15')
x='Um dia eu pinto vocês dois no alto da serra.';assert s.count(x)>=1,'Um dia eu pinto você';s=s.replace(x,'Um dia eu faço um quadro de vocês dois no alto da serra.',1)
x="{q:'lia',f:'Eu pinto o que não quero esquecer. E eu não quero esquecer você nunca.'}";assert s.count(x)>=1,"{q:'lia',f:'Eu pinto";s=s.replace(x,"{q:'lia',f:'Eu faço quadro do que eu não quero esquecer. E eu não quero esquecer você nunca.'}",1)
x="lia:'Eu pinto o que eu não quero esquecer. Prometo pintar você a vida inteira,";assert s.count(x)>=1,"lia:'Eu pinto o que ";s=s.replace(x,"lia:'Eu faço quadro do que eu não quero esquecer. Prometo fazer o seu retrato a vida inteira,",1)
x='"Se quiser outro, eu pinto na outra estação, que a luz é outra."';assert s.count(x)>=1,'"Se quiser outro, eu';s=s.replace(x,'"Se quiser outro, eu faço na outra estação, que a luz é outra."',1)
x='Um professor disse que eu pinto luz como quem já esperou muito por ela.';assert s.count(x)>=1,'Um professor disse q';s=s.replace(x,'Um professor disse que a luz dos meus quadros parece de quem já esperou muito por ela.',1)
x="tete:'Eu pinto tudo de roxo porque roxo é a cor mais bonita. A Lia concorda.'";assert s.count(x)>=1,"tete:'Eu pinto tudo ";s=s.replace(x,"tete:'Nos meus desenhos é tudo roxo, porque roxo é a cor mais bonita. A Lia concorda.'",1)
x='Nas horas vagas, pinto.';assert s.count(x)>=1,'Nas horas vagas, pin';s=s.replace(x,'Nas horas vagas, faço meus quadros.',1)
x='Isso aí não dá recheio nem a pau.';assert s.count(x)>=1,'Isso aí não dá reche';s=s.replace(x,'Isso aí não vira recheio de jeito nenhum.',1)
x='Abelha não pica quem tá calmo.';assert s.count(x)>=1,'Abelha não pica quem';s=s.replace(x,'Abelha não ferroa quem tá calmo.',1)
x='Afunda gostoso. Perigoso depois do almoço.';assert s.count(x)>=1,'Afunda gostoso. Peri';s=s.replace(x,'Macio que só. Perigoso depois do almoço.',1)
x='Cama dura. Do jeito que ele gosta.';assert s.count(x)>=1,'Cama dura. Do jeito ';s=s.replace(x,'Colchão firme. Do jeito que ele prefere.',1)
x='Toma, a vara de pesca do meu pai. Cuida bem dela.';assert s.count(x)>=1,'Toma, a vara de pesc';s=s.replace(x,'Toma: era do meu pai, ele pescava com ela todo domingo. Cuida bem dela.',1)
x='Eu queria te dar uma coisa, mas sua mochila tá cheia!';assert s.count(x)>=1,'Eu queria te dar uma';s=s.replace(x,'Tenho um presente pra você, mas a sua mochila tá cheia!',1)
x="if(o==='T'||o==='F'||o==='G')list.push({b:Y+16,d:()=>{const fade=";assert s.count(x)==1,'arv61';s=s.replace(x,"if(o==='T'||o==='F'||o==='G')list.push({b:Y+16,d:()=>{if(o!=='G'&&typeof arvMapa61==='function'&&arvMapa61(o,x,y,X,Y,sh,now))return;const fade=")
x='PG=M.alto?PI2_ALTO[e]:PI33.grama[e]';assert s.count(x)==1,'pg61';s=s.replace(x,'PG=M.pg61?M.pg61[e]:M.alto?PI2_ALTO[e]:PI33.grama[e]')
x="k=Math.min(4,k+1);col=PG[k]}}";assert s.count(x)==1,'chao62';s=s.replace(x,"k=Math.min(4,k+1);col=M.sitio62?chaoSitio62(wx,wy,k,h,PG):PG[k]}}")
x="if(z)ZOOMT=z;else ZOOMT=ZOOM==='perto'?7.5:ZOOM==='longe'?14:10";assert s.count(x)==1,'zoom62';s=s.replace(x,"if(z)ZOOMT=localStorage.getItem('or_z62')?z:Math.min(z,8);else ZOOMT=ZOOM==='perto'?7:ZOOM==='longe'?12:8;localStorage.setItem('or_z62','1')")
x="if((h&15)===0)k=Math.max(0,k-1);col=PI33.trilha[k];";assert s.count(x)>=1,'tr62';s=s.replace(x,"if((h&15)===0)k=Math.max(0,k-1);col=(M.sitio62?TRILHA62[S.est]:PI33.trilha)[k];")
x='let DK=1.1;';assert s.count(x)==1,'dk66';s=s.replace(x,'let DK=1.5;')
x="if(g==='w'&&MAP.g[idx(x,y-1)]==='n')D(ART.deck_pe,X,Y);if(CH2ON&&CH2E[g]&&chao2Ativo()){if(g==='w'||g==='q')agua2(x,y,X,Y,now);continue}";assert s.count(x)==1,'pe67';s=s.replace(x,"if(CH2ON&&CH2E[g]&&chao2Ativo()){if(g==='w'||g==='q')agua2(x,y,X,Y,now);if(g==='w'&&MAP.g[idx(x,y-1)]==='n')D(ART.deck_pe,X,Y);continue}if(g==='w'&&MAP.g[idx(x,y-1)]==='n')D(ART.deck_pe,X,Y);")
x='PADL3=b.width>0?b.right+4:0;';assert s.count(x)==1,'padl67';s=s.replace(x,'PADL3=0;')
x="D(spr,X+sh,o==='O'?Y-1:Y)";assert s.count(x)==2,'d68';s=s.replace(x,"desenhaObj68(spr,o,X+sh,Y,x,y)")
x="else if(o==='u'||o==='O')contact.push([X+8,Y+14,8]);";assert s.count(x)==1,'c68';s=s.replace(x,"else if(o==='u'||o==='O')contact.push(sombra68(x,y,X,Y));")
x="troca(SPR_PLACA,'r_placa')}\n}\n</script>\n";assert s.count(x)==1,'hud68';s=s.replace(x,x+open('/tmp/vida/hud68.html').read()+"\n")
x="const D=(img,x,y)=>{if(img)ctx.drawImage(img,x,y,img.width/AR,img.height/AR)};";assert s.count(x)==1,'d71';s=s.replace(x,"let MASK71=0;const agua71=(x,y,w,h)=>{const G=MAP.g,x0=Math.max(0,Math.floor(x/16)),x1=Math.min(MW-1,Math.floor((x+w)/16)),y0=Math.max(0,Math.floor(y/16)),y1=Math.min(MH-1,Math.floor((y+h)/16));for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++){const g=G[idx(tx,ty)];if(g==='w'||g==='q'||g==='n')return true}return false};const D=(img,x,y)=>{if(img){ctx.drawImage(img,x,y,img.width/AR,img.height/AR);if(MASK71&&agua71(x,y,img.width/AR,img.height/AR)){mctx.globalCompositeOperation='destination-out';mctx.drawImage(img,x,y,img.width/AR,img.height/AR);mctx.globalCompositeOperation='source-over'}}};")
x="ctx.save();ctx.translate(0,base);ctx.transform(1,0,-s,1,0,0);ctx.drawImage(img,dx,dy-base,img.width/AR,img.height/AR);ctx.restore()}";assert s.count(x)==1,'sw71';s=s.replace(x,x[:-1]+";if(MASK71&&agua71(dx-4,dy,img.width/AR+8,img.height/AR)){mctx.save();mctx.globalCompositeOperation='destination-out';mctx.translate(0,base);mctx.transform(1,0,-s,1,0,0);mctx.drawImage(img,dx,dy-base,img.width/AR,img.height/AR);mctx.restore()}}")
x="list.sort((a,b)=>a.b-b.b).forEach(o=>o.d());desenharAneis(now);";assert s.count(x)==1,'ls71';s=s.replace(x,"MASK71=1;try{list.sort((a,b)=>a.b-b.b).forEach(o=>o.d())}finally{MASK71=0}desenharAneis(now);")
for k in (0,1):
  a,b=open('/tmp/vida/serra%d.b64'%k).read().split('\n');assert s.count(a)==1,'font'+str(k);s=s.replace(a,b)

c72=open('/tmp/vida/cliff72.js').read()
t="troca(SPR_ESCADA,'r_escada');"
assert s.count(t)==1,'t'
s=s.replace(t,c72+"\n"+t)
# ajuste 75: deslocamento da câmera arredondado para pixels inteiros do celular (linhas ao andar)
a75="gl.uniform2f(u.uFrac,camX*AR-Math.floor(camX*AR),camY*AR-Math.floor(camY*AR));"
assert s.count(a75)==1,'a75'
s=s.replace(a75,"gl.uniform2f(u.uFrac,Math.round((camX*AR-Math.floor(camX*AR))*PIX)/PIX,Math.round((camY*AR-Math.floor(camY*AR))*PIX)/PIX);")
b75="const fx=(camX*AR-Math.floor(camX*AR)+2)*PIX,fy=(camY*AR-Math.floor(camY*AR)+2)*PIX;"
assert s.count(b75)==1,'b75'
s=s.replace(b75,"const fx=Math.round((camX*AR-Math.floor(camX*AR)+2)*PIX),fy=Math.round((camY*AR-Math.floor(camY*AR)+2)*PIX);")
# ajuste 75b: mapa com nitidez de celular 3x (antes limitado a 2x)
a75b="d=Math.min(2,devicePixelRatio||1),W=cv.clientWidth"
assert s.count(a75b)==1,'a75b'
s=s.replace(a75b,"d=Math.min(3,devicePixelRatio||1),W=cv.clientWidth")
# ajuste 76: placas com nome em frente aos prédios
a76="MASK71=1;try{list.sort((a,b)=>a.b-b.b)"
assert s.count(a76)==1,'a76'
s=s.replace(a76,"signs76(list,now);"+a76)
# ajuste 104: lampiao da Pousada um tile para o lado, fora da placa
lp='[40,21],[45,20]'
if s.count(lp)==1: s=s.replace(lp,'[42,22],[45,20]')
else: assert s.count('[42,22],[45,20]')==1,'lamp104'
open(p,'w').write(s)
P
bash /tmp/mkdbg.sh
sed -i "s|<title>|<script>try{localStorage.setItem('or_iso','0')}catch(e){}</script><title>|" dbg2.html dbg3.html
sed "s|localStorage.setItem('or_iso','0')|localStorage.setItem('or_iso2','1')|" dbg2.html > dbgI.html

# v105: câmera afastada (resolução cheia + redução suave), luzes da noite (só as visíveis, até 32, teto de soma, poste atrás de árvore) e botão Status. Feito direto no index.html.
# v106: telas (modulos/telas106.js + ajustes em nome do sítio, atalhos de teclado, nome do lugar e Caderno). Feito direto no index.html.
# v107: começo do jogo (modulos/comeco107.js) e ajustes do 2o vídeo: objetivos de lugar, letreiro x aviso, neblina, raio, Status. Direto no index.html.
# v108: muro de arrimo de pedra, placas legíveis, salas maiores e assoalho novo (modulos/visual108.js). Direto no index.html.
# 109: botão PUXA! na pesca e mais tempo; Esquiva fora das barras; ícones que faltavam; Status legível; avisos não cobrem menus; resumo da roça; escritura e título (modulos/pesca109, mina109, status109, roca109)
# 110: placas grandes trocadas por símbolo na fachada + nome perto da porta + 'Me leve até' no Mapa; caixote virou a Quitanda (modulos/placas110.js)
# 111: desempenho (capim sem save/restore, sombras reaproveitadas, textura sem realocar, automático não baixa resolução, sem :has)
# v112: desempenho 2ª rodada (flores63 sem erro por quadro, paused sem querySelector, sway sem save/restore, camadas de brilho/água só quando usadas)
# v113: teste geral no painel escondido (Ajustes > Ajuda > 7 toques em 'Olive Ridge'), com cópia do save e botão pra voltar
# v114: botão visível do teste geral na Ajuda
# v115: medidor de travadas na Ajuda; ritmo de 60 quadros reavaliado o tempo todo em tela de 120 Hz
# v116: chão em blocos (capim+sombras), distância da margem da água em 2 passadas, texturas antigas da placa liberadas ao mudar o zoom
# v117: saída fácil entre mapas e escritura numa tela só (modulos/bordas117.js)
# v118: pontes feitas do zero e entradas acertadas (modulos/pontes118.js)
# v119: margens arredondadas de rio, lago e mar (campo119/agua119 no chão pintado, direto no index.html)
# v120: cabelos novos (modulos/cabelos120.js, embutido no index.html antes de const atlas2Img)
# v121: maria-chiquinha refeita com elásticos; risco de lado no pescoço removido
# v122: revisão dos 32 cabelos e harmonia com itens de cabeça (modulos/cabelos120.js)
# v123: desempenho: cena reduzida ao tamanho da tela antes de subir à placa (kTela em makeGL, shader final 1 amostra); blocos de chão com orçamento fixo por quadro
# v124: listas em categorias (modulos/categorias124.js): fabricar, lojas, bancada, amigos
# v125: ferramentas inteligentes (fila de toques, mira pelo dedo, volta pra ferramenta escolhida) e corpo articulado nos golpes (modulos/ferramentas125.js)
# v126: novo nome (Olive Ridge) e novo ícone (oliveira na serra); appId, endereço, chave e nome do APK continuam os mesmos
# v127: identificadores novos (app, chaves do aparelho, arquivos, endereço); saves antigos zerados a pedido
# v128: pesca viva (modulos/pesca127.js): peixe desenhado por espécie, pescador, investida/cabeçada/enrosco, cartão de captura
# v129: moradores com rotina, atividades visiveis, conversas e guarda-chuva
# v130: bichos com reacao ao carinho, correm pra dentro, filhote cresce e dormem
# v131: v131: mundo vivo - colheita salta, árvore tomba com peso, pegadas, rajadas de vento e sons das ações
# v132: v132: mina e combate - todo golpe avisa antes, cada monstro ataca do seu jeito, chefe com entrada, fúria, pedras e final
# v133: v133: recompensa do chefe garantida e guia do começo não retrocede
# v134: v134: virada do dia não quebra com pedidos dos vilões, bichos com Rafael, galinhas fora da água, limite do galinheiro
# v135: v135: peixes defumados com nome no gênero certo
# v136: Fazenda: receitas de Natal não travam a panela, chocolate quente tem receita própria, caminho de pedra e muda podem ser retirados
# v137: v137: casa cresce (media com varanda, casarao de dois andares com quintal), obra com o Tiao e moveis novos nas lojas
# v138: v138: economia refeita (plantacoes, produtos dos bichos, pratos, obras, ferramentas, lojas e projetos)
# v139: Lojas, Fabricar, Quitanda, Barraca e Bancada em telas novas, com categorias, quantidade e detalhe; preços de bichos e mochila ajustados
# v140: Árvore da Aurora: semente única, senhora do lume, 4 fases, estações e cochilo
# v141: Cochilo visível: animação de deitar, dormir e acordar; fica até o comando
# v142: v142: arte nova dos pratos e itens, defumado por peixe, terra arada, cerca, gota de regar e animacao de item pronto
# v143: v143: itens em uso refeitos (ferramentas por nivel, regador, comida mordida, arma nas costas, maquinas animadas, aspersores)
# v144: v144: historias dos moradores e Sr. Raimundo, vila viva, fama do sitio, segredos, visita por codigo, caminhada segurando item
# v145: v145: sons refeitos, desempenho, animacoes de quebrar e colher, comeco novo, queda do corvo, balao e passivas
# v146: v146: graficos novos (cor, pocas com reflexo, feixes de luz, passos), mochila cheia, seta do guia e cena da goteira
# v147: v147: sombras das luzes, raios de sol, folhas contra a luz, agua transparente e foco nas conversas
# v148: neblina viva, lua e estrelas na agua, fogo, luz da janela, arte nova dos animais e monstros, acabamento dos personagens, cavalo com passo trote e galope
# v149: v149: natureza esculpida do zero, construções e móveis com acabamento novo, luz direcional no mundo, tronco e pedra especiais menores
# v150: começo do jogo refeito, oito terrenos e correção das árvores perto da água
# v152: abertura e capa refeitas em 3D com luz traçada, imagem em alta, capa parada (só água, fumaça e pétalas se mexem)
# v153: personagem novo começa sem chapéu; o chapéu só aparece pra quem escolher
# v154: cozinha com geladeira e despensa, baú obrigatório, senhora do lume no começo, energia e cansaço revistos, Tião no dia 7, pinça lisa
# v155: fonte termal, TV com comerciais, rotina e falas novas da vila, pelada no campinho, desenhos das lojas refeitos, FPS por mapa
# v156: boneco nunca mais fica preso; chão, árvores, casas e objetos refeitos
# v157: plantações, móveis, gente, bichos e menus no traço novo
# v158: varredura de desempenho (modulos/leve186.js e ajustes no motor)
# v159: móveis que faltavam e telas de pesca, cozinha, TV e mapa da região no traço novo (modulos/telas187.js)
# v160: criação da personagem passo a passo, com conferência no fim (modulos/criacao188.js)
# v161: motor próprio na placa de vídeo (modulos/motor189.js, num <script> antes do jogo)
