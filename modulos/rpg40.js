/* ================= rpg40: dois caminhos (Fazendeiro e Guerreiro), passivas, mochila em níveis, tela de Status
   e enfeites que mudam o boneco — fofos e grotescos, todos conquistados, nenhum dado de graça ================= */
function R40(){if(!S.r40){S.r40={fx:0,gx:0,eq:{cabeca:null,rosto:null,costas:null},tem:{},c:{colh:0,mortos:0,peixes:0,andar:0},vistos:{}};
    /* jogo novo começa com o embornal de 10 espaços */
    try{if(S.dia===1&&(S.ano||1)===1&&S.inv.length===18&&S.inv.slice(10).every(x=>!x)){S.inv.length=10;if(S.sel>=10)S.sel=0}}catch(e){}}
  const r=S.r40;r.eq=r.eq||{};r.tem=r.tem||{};r.c=r.c||{colh:0,mortos:0,peixes:0,andar:0};r.vistos=r.vistos||{};return r}
const need40=L=>Math.round(12*Math.pow(L,1.45)+20);
function nv40(x){let L=1;while(L<100&&x>=need40(L)){x-=need40(L);L++}return{L,x,prox:L<100?need40(L):0}}
/* ---------- as passivas: a primeira no nível 2, depois de 10 em 10 até o 100 ---------- */
const PAS40={
 f:[[2,'Mão de terra','+10 de energia máxima',{enMax:10}],[10,'Fôlego de roça','10% de chance de a ferramenta não gastar energia',{poupa:.1}],
    [20,'Colheita farta','8% de chance de colher em dobro',{dupla:.08}],[30,'Costas largas','+15 de energia máxima',{enMax:15}],
    [40,'Mão boa','+7% de colheita em dobro',{dupla:.07}],[50,'Sol nas costas','+10% de chance de não gastar energia',{poupa:.1}],
    [60,'Raiz funda','+20 de energia máxima',{enMax:20}],[70,'Terra que conhece o dono','+7% de colheita em dobro',{dupla:.07}],
    [80,'Olho de lavrador','+25% de experiência de Fazendeiro',{xpF:.25}],[90,'Incansável','+10% de chance de não gastar energia',{poupa:.1}],
    [100,'Lenda da Serra (lavoura)','+8% de colheita em dobro e +30 de energia máxima',{dupla:.08,enMax:30}]],
 g:[[2,'Braço firme','+10% de dano',{dano:.1}],[10,'Couro grosso','-10% de dano recebido',{defesa:.1}],
    [20,'Golpe pesado','+10% de dano',{dano:.1}],[30,'Olho de caçador','10% de chance de golpe crítico (dano em dobro)',{crit:.1}],
    [40,'Pele de pedra','-10% de dano recebido',{defesa:.1}],[50,'Fúria da mina','+15% de dano',{dano:.15}],
    [60,'Ponto fraco','+8% de chance de crítico',{crit:.08}],[70,'Casca de cascudo','-10% de dano recebido',{defesa:.1}],
    [80,'Sangue quente','cada bicho derrotado devolve 3 de energia',{vamp:3}],[90,'Mão de ferro','+15% de dano',{dano:.15}],
    [100,'Lenda da Serra (armas)','+7% de crítico e -10% de dano recebido',{crit:.07,defesa:.1}]]};
/* ---------- os enfeites ---------- */
const EQ40={
 laco:{n:'Laço de fita',s:'cabeca',e:'fofo',b:{xpF:.05},bt:'+5% exp. Fazendeiro',ok:r=>[nv40(r.fx).L>=5,'Fazendeiro nível 5']},
 orelhas:{n:'Orelhinhas de gato',s:'cabeca',e:'fofo',b:{enMax:6},bt:'+6 energia máx.',ok:r=>[nv40(r.fx).L>=12,'Fazendeiro nível 12']},
 coroa:{n:'Coroa de margaridas',s:'cabeca',e:'fofo',b:{dupla:.03},bt:'+3% colheita em dobro',ok:r=>[r.c.colh>=150,`Colher 150 plantas (${Math.min(150,r.c.colh)}/150)`]},
 morango:{n:'Chapéu de morango',s:'cabeca',e:'fofo',b:{enMax:10},bt:'+10 energia máx.',ok:r=>[r.c.colh>=500,`Colher 500 plantas (${Math.min(500,r.c.colh)}/500)`]},
 oculos:{n:'Óculos de coração',s:'rosto',e:'fofo',b:{xpF:.05,xpG:.05},bt:'+5% exp. nos dois caminhos',ok:r=>[nv40(r.fx).L>=25,'Fazendeiro nível 25']},
 cachecol:{n:'Cachecol de tricô',s:'rosto',e:'fofo',b:{poupa:.05},bt:'+5% de não gastar energia',ok:r=>[r.c.peixes>=50,`Pescar 50 peixes (${Math.min(50,r.c.peixes)}/50)`]},
 urso:{n:'Mochilinha de ursinho',s:'costas',e:'fofo',b:{enMax:8},bt:'+8 energia máx.',ok:r=>[S.inv.length>=40,'Ter a Mochila de couro (40 espaços)']},
 borboleta:{n:'Asinhas de borboleta',s:'costas',e:'fofo',b:{xpF:.1},bt:'+10% exp. Fazendeiro',ok:r=>[nv40(r.fx).L>=40,'Fazendeiro nível 40']},
 chifres:{n:'Chifres de bode',s:'cabeca',e:'grotesco',b:{dano:.08},bt:'+8% de dano',ok:r=>[nv40(r.gx).L>=5,'Guerreiro nível 5']},
 lobo:{n:'Capuz de cabeça de lobo',s:'cabeca',e:'grotesco',b:{defesa:.08},bt:'-8% dano recebido',ok:r=>[r.c.andar>=35,`Chegar ao andar 35 da Mina Velha (${r.c.andar}/35)`]},
 caveira:{n:'Máscara de caveira',s:'rosto',e:'grotesco',b:{dano:.12},bt:'+12% de dano',ok:r=>[r.c.mortos>=100,`Derrotar 100 bichos (${Math.min(100,r.c.mortos)}/100)`]},
 tapa:{n:'Tapa-olho remendado',s:'rosto',e:'grotesco',b:{crit:.05},bt:'+5% de crítico',ok:r=>[nv40(r.gx).L>=12,'Guerreiro nível 12']},
 colar:{n:'Colar de dentes do Minhocão',s:'rosto',e:'grotesco',b:{dano:.1,crit:.03},bt:'+10% dano, +3% crítico',ok:r=>[r.c.andar>=26,'Vencer o Minhocão do andar 25']},
 morcego:{n:'Asas de morcego',s:'costas',e:'grotesco',b:{crit:.06},bt:'+6% de crítico',ok:r=>[r.c.mortos>=300,`Derrotar 300 bichos (${Math.min(300,r.c.mortos)}/300)`]},
 capa:{n:'Capa de escama de Minhocão',s:'costas',e:'grotesco',b:{defesa:.12},bt:'-12% dano recebido',ok:r=>[r.c.andar>=51,'Vencer o Minhocão do andar 50']},
 gosminha:{n:'Gosminha de estimação',s:'costas',e:'grotesco',b:{xpG:.08},bt:'+8% exp. Guerreiro',ok:r=>[nv40(r.gx).L>=25,'Guerreiro nível 25']}};
const SLOT40={cabeca:'Cabeça',rosto:'Rosto',costas:'Costas'};
function ef40(){const r=R40(),e={enMax:0,poupa:0,dupla:0,xpF:0,xpG:0,dano:0,defesa:0,crit:0,vamp:0},add=o=>{for(const k in o)e[k]+=o[k]};
  const lf=nv40(r.fx).L,lg=nv40(r.gx).L;for(const p of PAS40.f)if(lf>=p[0])add(p[3]);for(const p of PAS40.g)if(lg>=p[0])add(p[3]);
  for(const s in r.eq){const id=r.eq[s];if(id&&EQ40[id]&&r.tem[id])add(EQ40[id].b)}
  e.poupa=Math.min(.45,e.poupa);e.defesa=Math.min(.6,e.defesa);e.crit=Math.min(.5,e.crit);return e}
let EF40=null,EF40T=0;const ef40c=()=>{const n=performance.now();if(!EF40||n-EF40T>1500){EF40=ef40();EF40T=n}return EF40};
/* ---------- ganhar experiência ---------- */
function ganha40(cam,n){if(!(n>0))return;const r=R40(),e=ef40c(),k=cam==='f'?'fx':'gx',a=nv40(r[k]).L;r[k]+=n*(1+(cam==='f'?e.xpF:e.xpG));const b=nv40(r[k]).L;
  if(b>a){EF40=null;const nome=cam==='f'?'Fazendeiro':'Guerreiro',p=PAS40[cam].find(p=>p[0]>a&&p[0]<=b);
    try{sfx('nivel');vib([20,40,20,40,80]);addFx(S.px/TS-.5,(S.py-30)/TS,nome+' '+b+'!',cam==='f'?'#9fe07a':'#ff9a6a');burst(S.px,S.py-10,22,cam==='f'?['#9fe07a','#fff6b0']:['#ff9a6a','#ffe0a0'],{w:10,sp:.13,up:.1,life:900})}catch(x){}
    if(p)recado(`${nome} nível ${b}! Passiva nova: ${p[1]} — ${p[2]}.`,true);else toast(`${nome} nível ${b}!`)}
  checar40()}
let CK40=0;function checar40(){const n=performance.now();if(n-CK40<800)return;CK40=n;const r=R40();
  for(const id in EQ40){if(r.tem[id])continue;let ok=false;try{ok=EQ40[id].ok(r)[0]}catch(e){}if(ok){r.tem[id]=1;const q=EQ40[id];
    setTimeout(()=>{try{sfx('nivel')}catch(e){}recado(`Enfeite conquistado: ${q.n} (${q.bt}). Vista em Status.`,true)},600)}}}
{const _x=xp;xp=function(k,n){const r=_x.apply(this,arguments);try{if(k==='mina'){ganha40('g',n*.6);ganha40('f',n*.4)}else ganha40('f',n)}catch(e){}return r}}
{const _em=energiaMax;energiaMax=()=>_em()+ef40c().enMax}
{const _g=gastar;gastar=function(n){try{const e=ef40c();if(e.poupa>0&&S.energia>=Math.max(1,Math.round(n*ESF))&&Math.random()<e.poupa)return true}catch(x){}return _g.apply(this,arguments)}}
{const _c=colher;colher=function(i,tx,ty){const cr=MAP.crops&&MAP.crops[i],tp=cr&&cr.tipo;const r=_c.apply(this,arguments);
  try{if(tp){const R=R40();R.c.colh++;if(ITEMS[tp]&&Math.random()<ef40c().dupla){if(addItem(tp,1)){addFx(tx,ty-.6,'+1 em dobro!','#fff6a0');bar()}}checar40()}}catch(e){}return r}}
{const _f=ferir;ferir=function(m,dn,ux,uy,kb,stun){let d=dn;try{const e=ef40c();d=dn*(1+e.dano);if(e.crit>0&&Math.random()<e.crit){d*=2;addFx(m.x/TS-.5,(m.y-18)/TS,'Crítico!','#ffd04a')}}catch(x){}
  const vivo=m.hp>0,r=_f.call(this,m,d,ux,uy,kb,stun);
  try{if(vivo&&m.hp<=0){const R=R40();R.c.mortos++;ganha40('g',6+(m.tipo||0)*3);const v=ef40c().vamp;if(v)S.energia=Math.min(energiaMax(),S.energia+v);checar40()}}catch(x){}return r}}
{const _m=machucar;machucar=function(v,dx,dy){let w=v;try{w=Math.max(1,Math.round(v*(1-ef40c().defesa)))}catch(x){}return _m.call(this,w,dx,dy)}}
{const _rp=registrarPeixe;registrarPeixe=function(){const r=_rp.apply(this,arguments);try{R40().c.peixes++;ganha40('f',4);checar40()}catch(e){}return r}}
{const _ea=entrarAndar;entrarAndar=function(n){const r=_ea.apply(this,arguments);try{const R=R40();if(n>R.c.andar){R.c.andar=n;ganha40('g',8+n)}checar40()}catch(e){}return r}}
/* ---------- a mochila em níveis: 10, 20, 40, 60 ---------- */
const BAG40=[{cap:10,n:'Embornal de pano'},{cap:20,n:'Mochila de lona',ouro:1500,it:{fibra:20,madeira:10}},
  {cap:40,n:'Mochila de couro',ouro:6000,it:{fibra:40,ferro:5,la:5},nv:15},{cap:60,n:'Mochila de escama de Minhocão',ouro:20000,it:{ouro:5,cristal:3,escama_minhocao:1},nv:35}];
const bagT40=()=>{const n=S.inv.length;return n>=60?3:n>=40?2:n>=20?1:0};
function podeBag40(){const t=bagT40()+1,B=BAG40[t];if(!B)return[false,'A sua mochila já é a maior que existe.'];const r=R40(),falta=[];
  if(B.nv&&Math.max(nv40(r.fx).L,nv40(r.gx).L)<B.nv)falta.push(`nível ${B.nv} em um dos caminhos`);if(S.dinheiro<B.ouro)falta.push(`${B.ouro} de ouro`);
  for(const k in B.it)if(contar(k)<B.it[k])falta.push(`${B.it[k]}× ${ITEMS[k].nome}`);return[!falta.length,falta.length?'Falta: '+falta.join(', ')+'.':'']}
function subirBag40(){const[ok,txt]=podeBag40();if(!ok){toast(txt);return}const B=BAG40[bagT40()+1];S.dinheiro-=B.ouro;for(const k in B.it)tirar(k,B.it[k]);
  while(S.inv.length<B.cap)S.inv.push(null);try{sfx('nivel');hud();bar()}catch(e){}recado(`${B.n}! Agora cabem ${B.cap} coisas na mochila.`,true);checar40();salvar();render40()}
/* ---------- a tela de Status ---------- */
const CSS40=`#mSt40 .card{max-width:640px;width:94vw;max-height:88vh;overflow:auto;text-align:left}
#mSt40 .tb40{display:flex;gap:6px;margin:6px 0 10px}#mSt40 .tb40 button{flex:1;padding:7px 4px;border-radius:9px;border:0;background:#e6d6b4;color:#5a3e22;font-weight:700}
#mSt40 .tb40 button.on{background:#7a5a36;color:#fff6e0}
#mSt40 .cam40{display:grid;grid-template-columns:1fr 1fr;gap:10px}#mSt40 .cx40{background:rgba(255,255,255,.45);border-radius:10px;padding:8px 10px}
#mSt40 .cx40 h3{margin:0 0 4px;font-size:15px}#mSt40 .bar40{height:9px;border-radius:5px;background:#d8c8a8;overflow:hidden;margin:4px 0 6px}#mSt40 .bar40 i{display:block;height:100%}
#mSt40 .ps40{font-size:12px;line-height:1.35;margin:3px 0;opacity:.45}#mSt40 .ps40.ok{opacity:1}#mSt40 .ps40 b{display:inline-block;min-width:28px}
#mSt40 .eq40{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:7px}#mSt40 .it40{border-radius:10px;padding:7px;background:rgba(255,255,255,.45);font-size:12px;border:2px solid transparent}
#mSt40 .it40.fofo{background:rgba(255,200,225,.55)}#mSt40 .it40.grotesco{background:rgba(120,110,100,.25)}#mSt40 .it40.uso{border-color:#7a5a36}#mSt40 .it40.lock{opacity:.5}
#mSt40 .it40 b{display:block;font-size:13px}#mSt40 .it40 canvas{float:right;margin-left:4px;image-rendering:pixelated}
#mSt40 .sl40{display:flex;gap:6px;margin-bottom:8px;flex-wrap:wrap}#mSt40 .sl40 span{background:rgba(255,255,255,.5);border-radius:8px;padding:4px 8px;font-size:12px}
#mSt40 .bag40{background:rgba(255,255,255,.45);border-radius:10px;padding:10px}#mSt40 .res40{font-size:12px;line-height:1.5}`;
let TAB40='status';
function html40(){const r=R40(),f=nv40(r.fx),g=nv40(r.gx),e=ef40();
  const caminho=(cam,nm,n,cor)=>`<div class="cx40"><h3>${nm} · nível ${n.L}</h3><div class="bar40"><i style="width:${n.prox?Math.round(n.x/n.prox*100):100}%;background:${cor}"></i></div>
    <div style="font-size:11px;opacity:.7">${n.prox?`${Math.floor(n.x)} / ${n.prox} pro nível ${n.L+1}`:'Nível máximo.'}</div>
    ${PAS40[cam].map(p=>`<div class="ps40${n.L>=p[0]?' ok':''}"><b>${p[0]}</b> ${n.L>=p[0]?'✔':'🔒'} <u>${p[1]}</u>: ${p[2]}</div>`).join('')}</div>`;
  const tabs=`<div class="tb40">${[['status','Status'],['enfeites','Enfeites'],['mochila','Mochila']].map(([k,l])=>`<button data-t40="${k}" class="${TAB40===k?'on':''}">${l}</button>`).join('')}</div>`;
  let body='';
  if(TAB40==='status'){body=`<div class="cam40">${caminho('f','Fazendeiro',f,'#6aa83a')}${caminho('g','Guerreiro',g,'#c8543a')}</div>
    <div class="cx40 res40" style="margin-top:10px"><b>Tudo somado agora</b><br>Energia máxima ${energiaMax()} · Dano +${Math.round(e.dano*100)}% · Crítico ${Math.round(e.crit*100)}% · Dano recebido -${Math.round(e.defesa*100)}%<br>
    Colheita em dobro ${Math.round(e.dupla*100)}% · Não gastar energia ${Math.round(e.poupa*100)}% · Exp. +${Math.round(e.xpF*100)}% / +${Math.round(e.xpG*100)}%<br>
    <span style="opacity:.7">Plantar, colher, pescar e coletar sobem o Fazendeiro. Derrotar bichos e descer a mina sobem o Guerreiro. Minerar dá um pouco pros dois.</span><br>
    <span style="opacity:.7">Bichos derrotados: ${r.c.mortos} · Plantas colhidas: ${r.c.colh} · Peixes: ${r.c.peixes} · Andar mais fundo: ${r.c.andar}</span></div>`}
  else if(TAB40==='enfeites'){body=`<div class="sl40">${Object.keys(SLOT40).map(s=>`<span>${SLOT40[s]}: <b>${r.eq[s]&&EQ40[r.eq[s]]?EQ40[r.eq[s]].n:'nada'}</b></span>`).join('')}</div>
    <div class="eq40">${Object.keys(EQ40).map(id=>{const q=EQ40[id],tem=!!r.tem[id],uso=r.eq[q.s]===id;let como='';try{como=q.ok(r)[1]}catch(x){}
      return`<div class="it40 ${q.e}${uso?' uso':''}${tem?'':' lock'}" data-e40="${id}"><canvas width="44" height="44" data-pv40="${id}"></canvas><b>${q.n}</b>${SLOT40[q.s]} · ${q.e==='fofo'?'fofo':'grotesco'}<br>${q.bt}<br>${tem?(uso?'<i>usando — toque pra tirar</i>':'<i>toque pra vestir</i>'):'🔒 '+como}</div>`}).join('')}</div>`}
  else{const t=bagT40(),B=BAG40[t],N=BAG40[t+1],[ok,txt]=podeBag40();
    body=`<div class="bag40"><b>${S.inv.length>=B.cap&&B.cap!==S.inv.length?B.n+' (ampliada)':B.n}</b> — ${S.inv.length} espaços.<br>
    ${BAG40.map((b,k)=>`<div class="ps40${k<=t?' ok':''}">${k<=t?'✔':'🔒'} ${b.n}: ${b.cap} espaços${b.ouro?` — ${b.ouro} de ouro, ${Object.keys(b.it).map(i=>b.it[i]+'× '+ITEMS[i].nome).join(', ')}${b.nv?`, nível ${b.nv} num caminho`:''}`:''}</div>`).join('')}
    ${N?`<p style="margin:8px 0 6px">${ok?'Você tem tudo pra próxima.':txt}</p><button class="btn${ok?'':' no'}" id="bag40Up">Fazer a ${N.n}</button>`:'<p>A maior mochila da serra é sua.</p>'}</div>`}
  return`<h2>Status</h2>${tabs}${body}<button class="btn no" id="st40Fecha" style="margin-top:10px">Voltar</button>`}
function render40(){const c=$('mSt40');if(!c||c.classList.contains('hide'))return;c.querySelector('.card').innerHTML=html40();
  c.querySelectorAll('canvas[data-pv40]').forEach(cv=>{const g=cv.getContext('2d');g.imageSmoothingEnabled=false;g.save();g.scale(2.4,2.4);try{desenhaEq40(g,cv.dataset.pv40,9.2,20.5,'down',performance.now(),'tudo')}catch(e){}g.restore()})}
function abrirStatus40(){R40();checar40();if(!$('mSt40')){const st=document.createElement('style');st.textContent=CSS40;document.head.appendChild(st);
    const m=document.createElement('div');m.className='modal hide';m.id='mSt40';m.innerHTML='<div class="card panel"></div>';document.body.appendChild(m);
    m.addEventListener('click',ev=>{const t=ev.target.closest('[data-t40]');if(t){TAB40=t.dataset.t40;sfx('tap');render40();return}
      if(ev.target.closest('#st40Fecha')){fechar('mSt40');return}if(ev.target.closest('#bag40Up')){subirBag40();return}
      const it=ev.target.closest('[data-e40]');if(it){const id=it.dataset.e40,q=EQ40[id],r=R40();if(!r.tem[id]){toast('Ainda não conquistado.');return}
        r.eq[q.s]=r.eq[q.s]===id?null:id;EF40=null;try{HDCACHE.clear()}catch(e){}sfx('pop');salvar();render40()}})}
  abrir('mSt40');render40()}
/* botão Status no canto, ao lado do Caderno */
function botao40(){if($('stBtn40')||!$('amBtn'))return;const b=$('amBtn').cloneNode(true);b.id='stBtn40';b.removeAttribute('data-h3');const l=b.querySelector('.l3');if(l)l.textContent='Status';
  const c=document.createElement('canvas');c.width=64;c.height=64;const g=c.getContext('2d');
  g.save();g.translate(32,32);g.rotate(-.6);g.fillStyle='#c8c8d0';g.fillRect(-3,-26,6,36);g.fillStyle='#8a8a94';g.fillRect(1,-26,2,36);g.fillStyle='#7a4a24';g.fillRect(-10,10,20,5);g.fillRect(-2.5,14,5,12);g.restore();
  g.save();g.translate(32,32);g.rotate(.6);g.fillStyle='#5aa83a';g.beginPath();g.ellipse(0,-8,9,18,0,0,7);g.fill();g.strokeStyle='#2e6a1e';g.lineWidth=2;g.beginPath();g.moveTo(0,-24);g.lineTo(0,14);g.stroke();g.restore();
  const im=b.querySelector('img');if(im)im.src=c.toDataURL();b.addEventListener('click',e=>{e.stopPropagation();e.preventDefault();abrirStatus40()},true);$('amBtn').after(b)}
setTimeout(function tenta40(){try{botao40()}catch(e){}if(!$('stBtn40'))setTimeout(tenta40,800)},600);
/* ---------- o boneco vestido: os enfeites desenhados por cima (e por trás) dele ---------- */
function desenhaEq40(C,id,X,Y,dir,t,camada){const q=EQ40[id];if(!q)return;const lado=dir==='left'||dir==='right',costas=dir==='up';
  C.save();C.translate(X,Y);if(dir==='right')C.scale(-1,1);
  const p=(x,y,w,h,c)=>{C.fillStyle=c;C.fillRect(x,y,w,h)},el=(x,y,rx,ry,c,a)=>{C.fillStyle=c;C.beginPath();C.ellipse(x,y,rx,ry,a||0,0,7);C.fill()},
    poly=(c,...pts)=>{C.fillStyle=c;C.beginPath();C.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)C.lineTo(pts[i],pts[i+1]);C.closePath();C.fill()};
  const tras=camada==='tras',frente=camada!=='tras',tudo=camada==='tudo';
  if(q.s==='costas'&&id!=='gosminha'){const atras=!costas;if(!tudo&&atras!==tras){C.restore();return}
    const bat=Math.sin(t/140);
    if(id==='borboleta'||id==='morcego'){const s=.75+.25*bat;for(const sd of lado?[1]:[-1,1]){C.save();C.translate(sd*(lado?2.5:2),-7.5);{const z=id==='morcego'?1.25:.95;C.scale(sd*s*z,z)}
        if(id==='borboleta'){el(3.4,-1.8,3.4,2.6,'#f7a8d0',-.4);el(3.2,-1.8,2.2,1.6,'#c8a0f0',-.4);el(2.8,1.6,2.4,1.8,'#ffd0e4',.4);p(4.2,-2.6,.8,.8,'#fff');p(2.2,1.2,.6,.6,'#fff')}
        else{poly('#4a2e40',0,-1,3,-4.5,7,-3,6.2,-1,7,1.5,5,.6,4,2.4,2.6,.8,1,1.6);C.strokeStyle='#a87a94';C.lineWidth=.35;C.beginPath();C.moveTo(.5,-1);C.lineTo(6.8,-3);C.moveTo(.8,-.5);C.lineTo(5,.6);C.stroke()}
        C.restore()}}
    else if(id==='capa'){if(costas){poly('#2e4a2a',-4.8,-7,4.8,-7,5.6,-.4,-5.6,-.4);for(let yy=-6;yy<-.5;yy+=1.4)for(let xx=-4.6+((yy*10|0)%2)*.7;xx<4.6;xx+=1.4){C.strokeStyle='#4e7a3a';C.lineWidth=.3;C.beginPath();C.arc(xx,yy,.65,0,Math.PI);C.stroke()}p(-4.8,-7.2,9.6,.8,'#1e3218')}
      else{poly('#2e4a2a',-4.6,-6.8,-6.6,-.6,-4.2,-.6);poly('#2e4a2a',4.6,-6.8,6.6,-.6,4.2,-.6);p(-4.8,-7,9.6,.7,'#1e3218')}}
    else if(id==='urso'){if(costas){el(0,-4.4,3.1,2.8,'#a8703e');el(0,-7.6,2.3,2.1,'#b87e48');el(-1.8,-9.3,.8,.8,'#a8703e');el(1.8,-9.3,.8,.8,'#a8703e');el(0,-7,1,.7,'#f0d8b0');p(-1,-8.2,.6,.6,'#1a1010');p(.5,-8.2,.6,.6,'#1a1010');p(-.25,-7.3,.5,.4,'#3a2010');p(-3.6,-6.6,.6,4,'#6a4422');p(3,-6.6,.6,4,'#6a4422')}
      else{if(lado){el(4.4,-4.6,1.8,2.6,'#a8703e');el(4.6,-7.4,1.2,1.1,'#b87e48')}}}
    C.restore();return}
  if(id==='gosminha'){if(tras&&!tudo){C.restore();return}const b=Math.abs(Math.sin(t/230))*.5,x=lado?2.6:4.6;el(x,-8.3-b,1.7,1.35+b*.2,'#7ad04a');el(x-.5,-8.8-b,.6,.35,'#c8ff9a');p(x-.6,-8.4-b,.35,.45,'#14200c');p(x+.3,-8.4-b,.35,.45,'#14200c');C.restore();return}
  if(tras&&!tudo){C.restore();return}
  /* cabeça */
  if(id==='laco'){const x=costas?-.8:lado?2.6:3.6;poly('#ff6fa4',x,-16,x-1.8,-17,x-1.8,-15);poly('#ff6fa4',x,-16,x+1.8,-17,x+1.8,-15);p(x-.45,-16.45,.9,.9,'#d83a78');p(x-.9,-15.4,.5,1.2,'#ff8ab4');p(x+.4,-15.4,.5,1.2,'#ff8ab4')}
  else if(id==='orelhas'){for(const sx of lado?[-1.6,2.6]:[-4.4,4.4]){poly('#f4ece0',sx-1.6,-15.8,sx+1.6,-15.8,sx+(sx<0?-.3:.3),-19.4);if(!costas)poly('#ff9ab8',sx-.8,-16.1,sx+.8,-16.1,sx+(sx<0?-.2:.2),-18.3)}}
  else if(id==='coroa'){const xs=lado?[-5.5,-3.5,-1.5,.5,2.5,4.5]:[-6,-4,-2,0,2,4,6];for(let k=0;k<xs.length;k++){const x=xs[k],y=-13.7+Math.abs(x)*.05;p(x-.2,y+.2,1.2,.5,'#5a9a3a');const c=k%3===2?'#ffd0e0':'#ffffff';p(x-.5,y-.5,1,1,c);p(x-.1,y-.9,.4,.4,c);p(x-.1,y+.5,.4,.3,c);p(x-.15,y-.15,.4,.4,'#f8c830')}}
  else if(id==='morango'){el(0,-14.3,7.6,3.1,'#d82c3e');el(0,-15.6,5.8,2.6,'#e8384a');el(-2.4,-16.4,2,.8,'#ff8a96');for(let k=0;k<14;k++){const a=k*2.4,x=Math.cos(a)*(2+k%4*1.2),y=-15+Math.sin(a)*1.6;p(x,y,.35,.5,'#ffe070')}
    for(const a of[-1.2,-.4,.4,1.2])poly('#4aa83a',0,-17.6,Math.sin(a)*3,-17.6-Math.cos(a)*.2+1.3,Math.sin(a)*1.6,-18.6);p(-.2,-19.6,.5,1.4,'#3a7a2a')}
  else if(id==='chifres'){for(const sd of lado?[1]:[-1,1]){C.save();if(lado)C.translate(1.2,0);C.translate(0,-15.5);C.scale(sd*.72,.72);C.translate(0,15.5);C.lineWidth=.5;poly('#3a2e22',2.2,-15.4,5.6,-17,8.2,-19.6,9.2,-23,7.2,-20.2,5,-18.6,2.6,-17.2);poly('#e8dcc0',2.6,-15.8,5.6,-17.3,7.9,-19.6,8.8,-22.4,7,-20,4.9,-18.2,2.8,-16.8);
      C.strokeStyle='#9a8a6a';C.lineWidth=.3;for(const k of[0,1,2]){C.beginPath();C.moveTo(3.6+k*1.3,-16.6-k*.5);C.lineTo(4+k*1.3,-15.4-k*.7);C.stroke()}C.restore()}}
  else if(id==='lobo'){el(0,-14.6,7.8,3.6,'#6e6e76');el(0,-15.6,6,2.8,'#8a8a92');for(let k=-6;k<=6;k+=1.5)p(k,-13.4+Math.abs(k)*.1,.4,1,'#5a5a62');
    for(const sx of lado?[-.5,2.5]:[-4.6,4.6])poly('#6e6e76',sx-1.4,-17,sx+1.4,-17,sx,-20);
    if(!costas){const sx=lado?-4:0;el(sx,-13,3,1.6,'#5e5e66');el(sx,-13.4,2.4,1,'#7a7a82');el(sx,-12.2,.9,.55,'#14141a');for(const tx of[-2,-1,0,1])poly('#f4f0e4',sx+tx-.1,-11.7,sx+tx+.6,-11.7,sx+tx+.25,-10.6);el(sx-2.6,-15.2,.7,.45,'#ff3a2a');if(!lado)el(sx+2.6,-15.2,.7,.45,'#ff3a2a');p(sx-3.4,-15.9,1.6,.35,'#3a3a40');if(!lado)p(sx+1.8,-15.9,1.6,.35,'#3a3a40')}}
  /* rosto */
  else if(costas&&q.s==='rosto'&&id!=='cachecol'&&id!=='colar'&&id!=='tapa'){}
  else if(id==='oculos'){const xs=lado?[-3.6]:[-2.4,2.4];for(const x of xs){poly('#ff4f8b',x-1.3,-10.5,x+1.3,-10.5,x,-8.6);el(x-.65,-10.6,.7,.6,'#ff4f8b');el(x+.65,-10.6,.7,.6,'#ff4f8b');p(x-.8,-10.9,.35,.35,'#ffe0ec')}if(!lado)p(-1.1,-10.5,2.2,.3,'#d83a6a')}
  else if(id==='caveira'){if(lado){poly('#efe8d8',-5.4,-12.4,-1,-12.4,-1,-7,-4.6,-7,-5.6,-9);el(-3.6,-10.2,.8,.7,'#140c0c');p(-5.2,-8,3,.6,'#cfc6b4');for(let k=0;k<4;k++)p(-5+k*.75,-7.9,.3,.5,'#3a3028')}
    else{C.fillStyle='#efe8d8';C.beginPath();C.ellipse(0,-10,4.7,3.4,0,0,7);C.fill();p(-3.2,-8,6.4,1.4,'#efe8d8');el(-2.2,-10.3,1,.9,'#140c0c');el(2.2,-10.3,1,.9,'#140c0c');p(-2.3,-10.6,.4,.3,'#ff3020');p(2.1,-10.6,.4,.3,'#ff3020');poly('#140c0c',0,-9.2,-.5,-8.4,.5,-8.4);for(let k=0;k<6;k++)p(-2.3+k*.8,-7.6,.3,.7,'#5a5048');p(-4.7,-11.5,1,.3,'#c8bca8')}}
  else if(id==='tapa'){if(!costas){const x=lado?-3.6:-2.4;el(x,-10,1.15,1,'#141414');p(x-.3,-10.4,.4,.3,'#3a3a3a');C.strokeStyle='#2a1e16';C.lineWidth=.4;C.beginPath();C.moveTo(lado?-5.6:-5.4,-11.8);C.lineTo(x,-10.6);C.lineTo(lado?1.5:5.4,-12.6);C.stroke()}else{p(-5,-12.2,10,.4,'#2a1e16')}}
  else if(id==='colar'){C.strokeStyle='#5a3a22';C.lineWidth=.35;C.beginPath();C.moveTo(-3.4,-6.9);C.quadraticCurveTo(0,-5.2,3.4,-6.9);C.stroke();if(!costas)for(let k=0;k<5;k++){const x=-2.4+k*1.2,y=-6.1+Math.abs(x)*-.15;poly(k===2?'#fff4d8':'#ece2c8',x-.35,y,x+.35,y,x,y+(k===2?1.6:1))}}
  else if(id==='cachecol'){for(let k=0;k<9;k++)p(-4.3+k*.95,-7.3,.95,1.4,k%2?'#f4e8e0':'#d84a6a');if(!costas){for(let k=0;k<3;k++)p(1.4,-6+k*.9,1.2,.9,k%2?'#f4e8e0':'#d84a6a');p(1.4,-3.3,.3,.5,'#d84a6a');p(2.3,-3.3,.3,.5,'#d84a6a')}}
  C.restore()}
function eqDeitado40(now,lado){try{if(!S.r40)return;const eq=eqLista40(S.r40),d=lado>0?'right':lado<0?'left':'down';ctx.save();ctx.scale(1.35,1.5);for(const c of ['tras','frente'])for(const k of eq)desenhaEq40(ctx,k,0,0,d,now,c);ctx.restore()}catch(e){}}
let eqLista40=r=>[r.eq.cabeca,r.eq.rosto,r.eq.costas].filter(k=>k&&r.tem[k]);
{const _dd40=drawDoll;drawDoll=function(id,X,Y,o){const pz=(o&&o.pose)||(!(o&&o.g)&&P.poseX&&P.poseX!=='desmaio'?P.poseX:null);if(id!=='eu'||!S.r40||pz==='desmaio')return _dd40.apply(this,arguments);
  const r=S.r40,eq=eqLista40(r);if(!eq.length)return _dd40.apply(this,arguments);
  const C=(o&&o.g)||ctx,dir=(o&&o.dir)||'down',t=(o&&o.t)||performance.now(),sy=(o&&o.sy)||1,bob=o&&o.mov?-Math.max(0,Math.sin((o.fase||0)*2))*.35:0;
  const dy=pz==='senta'?(Math.floor(t/1100)%2?1:1.5):pz==='cansa'?(Math.floor(t/280)%2?2:1.5):0;
  const lay=cam=>{C.save();C.translate(X,Y);C.scale(1,sy);C.translate(0,bob+dy);C.scale(1.35,1.5);for(const k of eq)try{desenhaEq40(C,k,0,0,dir,t,cam)}catch(e){}C.restore()};
  lay('tras');const res=_dd40.apply(this,arguments);lay('frente');return res}}
