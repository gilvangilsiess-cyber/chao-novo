/* ================= FAZENDA 58: cinco terrenos pra escolher na escritura, cada um com o seu jeito de jogar ================= */
const TIPOS58={
  classico:{nome:'Sítio da Lavoura',bom:'Bom pra plantar',d:'Terra plana e funda, quase toda boa de arar. Não tem bônus: aqui quem manda é a enxada.'},
  rio:{nome:'Sítio Beira-Rio',bom:'Bom pra pescar',d:'Um ribeirão corta o sítio e alarga num remanso com ilhota. Menos terra pra plantar, mas a pesca no sítio às vezes rende dois peixes.'},
  mata:{nome:'Sítio da Mata',bom:'Bom pra coletar e tirar lenha',d:'Bosques fechados. Mais coisa pra colher no chão todo dia, árvores que voltam a brotar e mais lenha. Abrir roça dá trabalho.'},
  pedreira:{nome:'Sítio da Pedreira',bom:'Bom pra minerar e construir',d:'Um morro de pedra no lado leste. Toda manhã aparecem pedras novas, às vezes com minério dentro. Na pedreira não se planta.'},
  pasto:{nome:'Sítio do Pasto',bom:'Bom pra criar bichos',d:'Campo aberto de capim. Bicho que pasta aqui fica mais feliz a cada dia. Só que o capim volta todo dia e precisa ser roçado.'}};
const ORDEM58=['classico','rio','mata','pedreira','pasto'];
const tipo58=()=>(S.tipo58&&TIPOS58[S.tipo58])?S.tipo58:'classico';
/* zonas que nenhum terreno mexe: casa, estrada, terraço de cima, trilha da mata e o córrego do sul */
const guarda58=(x,y)=>y<=9||(x<=20&&y<=12)||(x>=10&&x<=14&&y>=28)||(x>=22&&x<=25&&y>=28)||x<2||x>FAZ_W-3||y>FAZ_H-3;
const zonaQ58=(x,y)=>{const a=(x-38.5)/7.6,b=(y-18.5)/8.6;return a*a+b*b<1};
const zonaPasto58=(x,y)=>x>=26&&y>=14&&!guarda58(x,y);
const BOSQ58=[[39,15,5.2],[41.5,30,5],[6,28,4.6],[31,34,3.6],[16,22,3.2],[33,23.5,2.8],[4.5,16,2.6]];
const naMata58=(x,y)=>BOSQ58.some(([cx,cy,r])=>(x-cx)**2+(y-cy)**2<r*r);
function esculpe58(tipo,G,O,HP,seed){if(tipo==='classico')return;const r=rng(seed||777),I=(x,y)=>idx(x,y),W=FAZ_W,H=FAZ_H;
  const ok=(x,y)=>x>=2&&y>=10&&x<W-2&&y<H-2&&!guarda58(x,y);
  const limpa=(x,y)=>{const i=I(x,y);if(O[i]&&O[i]!=='F'){O[i]='';delete HP[i]}};
  const poe=(x,y,o,hp)=>{const i=I(x,y);O[i]=o;if(hp)HP[i]=hp;else delete HP[i]};
  const disco=(cx,cy,rr,fn)=>{for(let y=Math.floor(cy-rr-1);y<=cy+rr+1;y++)for(let x=Math.floor(cx-rr-1);x<=cx+rr+1;x++)if((x+.5-cx)**2+(y+.5-cy)**2<=rr*rr)fn(x,y)};
  const sujeira=(x,y,dens)=>{const i=I(x,y);if(G[i]!=='g'||O[i])return;const v=r();if(v<dens*.55)poe(x,y,'W');else if(v<dens*.8)poe(x,y,'R',2);else if(v<dens*.92)poe(x,y,'v');else if(v<dens)poe(x,y,'T',6)};
  /* começa do zero no campo: tira o mato velho e refaz do jeito do terreno */
  for(let y=10;y<H-2;y++)for(let x=2;x<W-2;x++)if(ok(x,y))limpa(x,y);
  if(tipo==='rio'){
    const agua=(x,y)=>{if(!ok(x,y)&&!(x>=W-3&&y>=10&&y<=16))return;const i=I(x,y);if(x>=W-2)return;G[i]='w';O[i]='';delete HP[i]};
    const pts=[[47,13],[42.5,13.2],[38.5,15],[34.5,16.6],[31,18.8],[27.5,21.4]];
    for(let k=0;k<pts.length-1;k++){const[a,b]=pts[k],[c,d]=pts[k+1],n=Math.ceil(Math.hypot(c-a,d-b)*4);for(let s=0;s<=n;s++){const t=s/n;disco(a+(c-a)*t,b+(d-b)*t,1.35+Math.sin((k+t)*2.1)*.25,agua)}}
    for(let y=17;y<=30;y++)for(let x=18;x<=33;x++){const a=(x+.5-25.5)/5.6,b=(y+.5-23.6)/4.1;if(a*a+b*b<1)agua(x,y)}
    /* ilhota com uma árvore */
    for(let y=22;y<=24;y++)for(let x=25;x<=27;x++){const a=(x+.5-26.3)/1.7,b=(y+.5-23.4)/1.25;if(a*a+b*b<1){G[I(x,y)]='g';poe(x,y,r()<.5?'B':'P')}}poe(26,23,'T',6);
    /* areia nas margens e taboa */
    for(let y=10;y<H-2;y++)for(let x=2;x<W-2;x++){const i=I(x,y);if(G[i]!=='g'||!ok(x,y))continue;let viz=0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]])if(G[I(x+dx,y+dy)]==='w')viz++;if(viz&&r()<.18)poe(x,y,r()<.5?'B':'W')}
    /* pontes: sobre o rio (perto da cerca leste) e sobre o córrego do sul */
    for(const bx of [40,41])for(let y=10;y<=20;y++){const i=I(bx,y);if(G[i]==='w')G[i]='n'}
    for(const by of [32,33])for(let x=21;x<=26;x++){const i=I(x,by);if(G[i]==='w'){G[i]='n';O[i]=''}}
    for(let y=10;y<H-2;y++)for(let x=2;x<W-2;x++)if(ok(x,y))sujeira(x,y,.2);
  }
  if(tipo==='mata'){
    for(const[cx,cy,rr]of BOSQ58)disco(cx,cy,rr,(x,y)=>{if(!ok(x,y))return;const i=I(x,y);if(G[i]!=='g')return;const d=Math.hypot(x+.5-cx,y+.5-cy)/rr,v=r();
      if(d<.7){if(v<.62)poe(x,y,'T',6);else if(v<.72)poe(x,y,'u',8);else if(v<.8)poe(x,y,r()<.5?'B':'P');else if(v<.88)poe(x,y,'v')}
      else{if(v<.34)poe(x,y,'T',6);else if(v<.44)poe(x,y,r()<.5?'B':'P');else if(v<.52)poe(x,y,'W');else if(v<.58)poe(x,y,'v')}});
    for(let y=10;y<H-2;y++)for(let x=2;x<W-2;x++)if(ok(x,y)&&!naMata58(x,y)){const v=r();if(v<.05)poe(x,y,'T',6);else if(v<.08)poe(x,y,'u',8);else sujeira(x,y,.16)}
  }
  if(tipo==='pedreira'){
    for(let y=10;y<H-2;y++)for(let x=2;x<W-2;x++){if(!ok(x,y))continue;const i=I(x,y);
      if(zonaQ58(x,y)){G[i]='p';const v=r();if(v<.3)poe(x,y,'R',2);else if(v<.4)poe(x,y,'O',10)}
      else{const a=(x-38.5)/9,b=(y-18.5)/10;if(a*a+b*b<1&&r()<.35)poe(x,y,r()<.6?'T':'R',r()<.6?6:2);else{const v=r();if(v<.04)poe(x,y,'R',2);else sujeira(x,y,.15)}}}
    /* minazinha d'água no pé do morro */
    for(let y=24;y<=25;y++)for(let x=40;x<=42;x++){const i=I(x,y);G[i]='w';O[i]='';delete HP[i]}
  }
  if(tipo==='pasto'){
    for(let y=10;y<H-2;y++)for(let x=2;x<W-2;x++){if(!ok(x,y))continue;const v=r();
      if(zonaPasto58(x,y)){const tufo=Math.sin(x*.9)+Math.cos(y*1.3)+Math.sin((x+y)*.4)>.55;if(tufo&&v<.6)poe(x,y,'W');else if(v<.012)poe(x,y,'T',6);else if(v<.03)poe(x,y,'R',2)}
      else sujeira(x,y,.15)}
  }}
/* ---------- aplicar no jogo ---------- */
function aplica58(tipo){if(S.flags&&S.flags.tipo58)return;S.flags=S.flags||{};S.flags.tipo58=1;S.tipo58=tipo;
  S.hp=S.hp||{};esculpe58(tipo,S.g,S.o,S.hp,4242+ORDEM58.indexOf(tipo)*101);
  S.colet={};try{diaMundo()}catch(e){}if(typeof ALVO54!=='undefined')ALVO54.colet=tipo==='mata'?7:3;
  for(const k in S.colet){const i=+k;if(S.o[i]||S.g[i]!=='g')delete S.colet[k]}
  try{delete S.plac54;if(S.plac54)S.plac54=null}catch(e){}}
try{if(typeof ALVO54!=='undefined'&&S.tipo58==='mata')ALVO54.colet=7}catch(e){}

/* ---------- miniatura do terreno ---------- */
const COR58={g:'#6fae4c',p:'#b88d5a',w:'#3d82c8',n:'#9a6a3c',z:'#8c8a86',s:'#a8a6a0',h:'#557a36',t:'#7a4e2a'};
const CORO58={T:'#245a22',u:'#6a4426',R:'#a0a0a8',O:'#6c6c74',W:'#94d064',v:'#8a6a42',B:'#3c8c3a',P:'#3c8c3a',F:'#1c3a18',f:'#c8a070',L:'#e8d070',S:'#c8a070',X:'#c8a070'};
const MINI58={};
function mini58(tipo){if(MINI58[tipo])return MINI58[tipo];const G=S.g.slice(),O=S.o.slice(),HP=Object.assign({},S.hp);if(!(S.flags&&S.flags.tipo58))esculpe58(tipo,G,O,HP,4242+ORDEM58.indexOf(tipo)*101);
  const k=3,c=document.createElement('canvas');c.width=FAZ_W*k;c.height=(FAZ_H-1)*k;const g=c.getContext('2d');
  for(let y=0;y<FAZ_H-1;y++)for(let x=0;x<FAZ_W;x++){const i=idx(x,y);g.fillStyle=COR58[G[i]]||'#6fae4c';g.fillRect(x*k,y*k,k,k);const o=O[i];if(o&&CORO58[o]){g.fillStyle=CORO58[o];if(o==='F'||o==='T')g.fillRect(x*k,y*k,k,k);else g.fillRect(x*k+.5,y*k+.5,k-1,k-1)}}
  for(const b of BUILD){g.fillStyle=b.id==='casa'?'#b8503a':'#c8a070';g.fillRect(b.x*k,b.y*k,b.w*k,b.h*k);if(b.id==='casa'){g.fillStyle='#7a2a1e';g.fillRect(b.x*k,b.y*k,b.w*k,k)}}
  return MINI58[tipo]=c.toDataURL()}

/* ---------- escolha na escritura ---------- */
let ESC58='classico';
function montaEsc58(){const card=document.querySelector('#mNome .card');if(!card||$('tipos58'))return;
  const inp=$('nomeIn');inp.insertAdjacentHTML('beforebegin',`<div id="tipos58"><b class="t58">Que chão é esse?</b><div class="ls58">${ORDEM58.map(k=>`<button class="tp58${k===ESC58?' on':''}" data-t="${k}"><img src="${mini58(k)}" alt=""><b>${TIPOS58[k].nome}</b><i>${TIPOS58[k].bom}</i><span>${TIPOS58[k].d}</span></button>`).join('')}</div><b class="t58">E o nome dele?</b></div>`);
  $('tipos58').addEventListener('click',e=>{const b=e.target.closest('.tp58');if(!b)return;sfx('tap');ESC58=b.dataset.t;document.querySelectorAll('#tipos58 .tp58').forEach(x=>x.classList.toggle('on',x===b))})}
{const _pn=pedirNome;pedirNome=function(){const r=_pn.apply(this,arguments);try{if(!(S.flags&&S.flags.tipo58)){ESC58='classico';const t=$('tipos58');if(t)t.remove();montaEsc58()}}catch(e){console.error(e)}return r}}
document.addEventListener('click',e=>{if(!(e.target.closest&&e.target.closest('#nomeOk')))return;try{if(!(S.flags&&S.flags.tipo58))aplica58(ESC58)}catch(x){console.error(x)}},true);
document.head.insertAdjacentHTML('beforeend',`<style>
#mNome .card{max-height:92vh;overflow:auto;max-width:min(96vw,980px)}
#tipos58 .t58{display:block;margin:8px 0 6px;font-size:14px}
#tipos58 .ls58{display:flex;gap:8px;overflow-x:auto;padding:2px 2px 8px;scroll-snap-type:x mandatory}
#tipos58 .tp58{flex:0 0 172px;scroll-snap-align:start;display:flex;flex-direction:column;gap:3px;text-align:left;padding:7px;border-radius:12px;border:2px solid #8a5a2e;background:#fff3d8;color:#3a2414;font:inherit;cursor:pointer}
#tipos58 .tp58 img{width:100%;image-rendering:pixelated;border-radius:6px;border:1px solid #6a4426}
#tipos58 .tp58 b{font-size:13px}#tipos58 .tp58 i{font-style:normal;font-size:11px;font-weight:800;color:#6a8a2a}
#tipos58 .tp58 span{font-size:11px;line-height:1.25;color:#5a4030}
#tipos58 .tp58.on{border-color:#e8a830;box-shadow:0 0 0 3px #ffd86a;background:#fff8e4}
</style>`);

/* ---------- o jeito de cada terreno, todo dia ---------- */
const livre58=i=>S.g[i]==='g'&&!S.o[i]&&!(S.crops&&S.crops[i])&&!(S.colet&&S.colet[i])&&!(typeof buildingAt==='function'&&(()=>{const m=MAP;MAP=S;const b=buildingAt(i%MW,i/MW|0);MAP=m;return b})());
const longeDoJogador58=i=>MAP!==S||Math.hypot((i%MW)*TS+8-S.px,(i/MW|0)*TS+8-S.py)>3*TS;
function dia58(){const t=tipo58();if(t==='classico')return;const R=Math.random;
  const sorteia=(teste,n,fn,tent)=>{let k=0,f=0;while(k<n&&f++<(tent||600)){const x=2+(R()*(FAZ_W-4)|0),y=10+(R()*(FAZ_H-12)|0),i=idx(x,y);if(!teste(x,y,i))continue;fn(x,y,i);k++}};
  const conta=(teste,objs)=>{let n=0;for(let y=10;y<FAZ_H-2;y++)for(let x=2;x<FAZ_W-2;x++){const i=idx(x,y);if(teste(x,y)&&objs.includes(S.o[i]))n++}return n};
  if(t==='mata'){/* mudas voltam nos bosques, sem tapar a roça de ninguém */
    if(conta(naMata58,['T'])<150)sorteia((x,y,i)=>naMata58(x,y)&&livre58(i)&&longeDoJogador58(i),2,(x,y,i)=>{S.o[i]='T';S.hp[i]=6})}
  if(t==='pedreira'){const n=conta(zonaQ58,['R','O']);
    if(n<70)sorteia((x,y,i)=>zonaQ58(x,y)&&S.g[i]==='p'&&!S.o[i]&&longeDoJogador58(i),Math.min(6,70-n),(x,y,i)=>{if(R()<.15){S.o[i]='O';S.hp[i]=10}else{S.o[i]='R';S.hp[i]=2}})}
  if(t==='pasto'){if(conta(zonaPasto58,['W'])<90)sorteia((x,y,i)=>zonaPasto58(x,y)&&livre58(i)&&longeDoJogador58(i),7,(x,y,i)=>{S.o[i]='W'});
    const pastou=!S.chuva&&S.est!==3;if(pastou){for(const a of S.animais||[])a.afeto=Math.min(1000,(a.afeto||0)+12);for(const g of S.galinhas||[])g.afeto=Math.min(1000,(g.afeto||0)+8)}}}
{const _dm=diaMundo;diaMundo=function(){const r=_dm.apply(this,arguments);try{if(S.flags&&S.flags.tipo58)dia58()}catch(e){console.error(e)}return r}}
/* pedreira: pedra quebrada lá dentro às vezes traz minério */
{const _d=dar;dar=function(id,q,tx,ty){const r=_d.apply(this,arguments);try{if(id==='pedra'&&MAP===S&&tipo58()==='pedreira'&&tx!=null&&zonaQ58(tx,ty)){const v=Math.random();
  if(v<.06)_d('ferro',1,tx,ty);else if(v<.2)_d('cobre',1+(Math.random()<.3?1:0),tx,ty);else if(v<.23&&typeof ITEMS.carvao!=='undefined')_d('carvao',1,tx,ty)}}catch(e){}return r}}
/* beira-rio: pescando no próprio sítio, às vezes vem outro junto */
if(typeof ganha29==='function'){const _g=ganha29;ganha29=function(p,o){const r=_g.apply(this,arguments);try{if(MAP===S&&tipo58()==='rio'&&p!=='dourado'&&Math.random()<.22&&addItem(p,1)){bar();setTimeout(()=>toast('O ribeirão tá farto: veio mais um '+FISHD[p].nome.toLowerCase()+'!'),900)}}catch(e){}return r}}
