/* ================= CUIDADO 49: fechar sempre visível, energia, segurar item, economia, rega/corvos/pragas/espantalho ================= */
/* ---------- 1. botão vermelho de fechar em toda janela ---------- */
document.head.insertAdjacentHTML('beforeend',`<style>
.card{overflow-y:auto!important;-webkit-overflow-scrolling:touch}
#dList{max-height:46vh;overflow-y:auto}
.x49{position:absolute;top:max(8px,env(safe-area-inset-top));right:max(10px,env(safe-area-inset-right));width:46px;height:46px;border-radius:50%;background:#d8262a;color:#fff;font:900 26px/40px system-ui,sans-serif;border:3px solid #fff;box-shadow:0 3px 0 #7a0e10,0 0 0 3px #0006;z-index:60;padding:0;cursor:pointer;text-align:center}
.x49:active{transform:translateY(2px);box-shadow:0 1px 0 #7a0e10}
#mEn49 .card{max-width:min(560px,92vw);text-align:center}
.en49{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:10px 0}
.en49 div{background:#0003;border-radius:12px;padding:8px 4px;font-size:30px;line-height:1.15}
.en49 small{display:block;font-size:13px;line-height:1.2;margin-top:4px;opacity:.95}
.en49 b{font-size:18px}
</style>`);
const SEMX49=new Set(['abertura','mNome','mNome27','tela31','mFish','mPesca29','mTalk']);
const FECHA49={mDay:'dGo',mSleep:'sNo',mShop:'shClose',mAmigos:'amClose',mBarraca:'bFechar',mDiario:'dClose',mExp25:'e25Sai',mFam27:'fam27x',mFim28:'fim28b',mMapa32:'mp32f',mMina:'mnClose',mPar26:'par26x',mRadio30:'rad30x',mTeste:'testeFechar',mVisual:'visOk',mEn49:'en49ok',mNota:'notaOk'};
const TXTF49=/^\s*(✕|×|x|fechar|voltar|sair|pronto|entendi|continuar|close|back|leave|done|got it|continue)\s*$/i;
function fechaModal49(m){const id=m.id;try{
  if(id==='mBau21'&&typeof fechar21==='function'){fechar21();return}
  const b=FECHA49[id]&&document.getElementById(FECHA49[id]);if(b){b.click();return}
  const bs=[...m.querySelectorAll('button')].filter(x=>!x.classList.contains('x49')&&x.offsetParent!==null&&TXTF49.test(x.textContent));if(bs.length){bs[bs.length-1].click();return}
  fechar(id)}catch(e){try{fechar(id)}catch(e2){}}}
function poeX49(){for(const m of document.querySelectorAll('.modal')){if(!m.id||SEMX49.has(m.id)||m.classList.contains('hide'))continue;if(m.querySelector(':scope>.x49'))continue;
  const b=document.createElement('button');b.className='x49';b.type='button';b.setAttribute('aria-label','Fechar');b.textContent='✕';
  b.addEventListener('click',e=>{e.stopPropagation();e.preventDefault();try{sfx('tap')}catch(_){}fechaModal49(m)});m.appendChild(b)}}
setInterval(poeX49,300);

/* ---------- 2. energia: gasta menos + explicação no primeiro desmaio ---------- */
{const _g=gastar;gastar=function(n){const f=(+n||1)*.6+(S.enAcc49||0),k=Math.floor(f);
  if(k<1){if(S.energia<1)return _g.call(this,1);S.enAcc49=f;return true}
  const r=_g.call(this,k/(ESF||1));if(r)S.enAcc49=f-k;return r}}
document.body.insertAdjacentHTML('beforeend',`<div class="modal hide" id="mEn49"><div class="card panel"><h2>⚡ Energia</h2>
  <div class="en49"><div>🪓⛏️💧<small><b>−⚡</b></small></div><div>🍞🥕🍓<small><b>+⚡</b></small></div><div>🛏️🌙<small><b>⚡⚡⚡</b></small></div><div>⭐⬆️<small><b>⚡ máx +</b></small></div></div>
  <div class="en49" style="grid-template-columns:1fr 1fr"><div>⚡0 ➜ 😵<small><b>−10% 💰</b></small></div><div>🎒🍞 ➜ 👆🧑<small>toque em você pra comer</small></div></div>
  <button class="btn go" id="en49ok">Entendi</button></div></div>`);
$('en49ok').addEventListener('click',()=>fechar('mEn49'));
function dicaEnergia49(){S.flags=S.flags||{};S.flags.dicaEn49=1;delete S.flags.dicaEn49p;abrir('mEn49')}
{const _d=desmaiar;desmaiar=function(){S.flags=S.flags||{};if(!S.flags.dicaEn49)S.flags.dicaEn49p=1;return _d.apply(this,arguments)}}

/* ---------- 3. economia: o ouro tem valor ---------- */
const ECO49=.65;
function economia49(){for(const k in ITEMS){const I=ITEMS[k];if(!I||I._e49||!I.venda)continue;I.venda=Math.max(1,Math.round(I.venda*ECO49));I._e49=1}
  for(const k in CROPS){const C=CROPS[k];if(C._e49)continue;C.venda=Math.max(1,Math.round(C.venda*ECO49));C._e49=1}}
economia49();setTimeout(economia49,1500);setTimeout(economia49,6000);
{const _gp=gerarPedidos;gerarPedidos=function(){const r=_gp.apply(this,arguments);for(const p of S.pedidos||[])if(!p.e49){p.rec=Math.max(10,Math.round(p.rec*.7));p.e49=1}return r}}

/* ---------- 4. espantalho ---------- */
const ESP49='Ê';
MAQ[ESP49]={id:'espantalho',nome:'Espantalho'};SOLIDS.add(ESP49);
function espantalhoSpr49(){const W=26,H=38,B=new Array(W*H).fill(null),hx=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
  const set=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<W&&y<H)B[y*W+x]=typeof c==='string'?hx(c):c};
  const r=(x,y,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)set(x+i,y+j,c)};
  const rnd=k=>{const v=Math.sin(k*12.9898)*43758.5453;return v-Math.floor(v)};
  /* poste e travessa */
  r(12,15,3,22,'#6e4626');r(12,15,1,22,'#8e5e34');r(14,15,1,22,'#4e3018');for(let y=18;y<37;y+=4)set(13,y,'#5a381c');
  r(2,17,22,2,'#6e4626');r(2,17,22,1,'#8e5e34');
  /* camisa xadrez azul */
  const cam=(x,y)=>{const v=(x%4===0),h=(y%4===1);return v&&h?'#24406c':v?'#2e5088':h?'#3a62a0':'#4a78bc'};
  for(let y=16;y<29;y++){const ab=y<20?0:y<26?1:2;for(let x=7-ab;x<=19+ab;x++)set(x,y,cam(x,y))}
  for(let y=16;y<21;y++)for(let x=2;x<7;x++)set(x,y,cam(x,y));for(let y=16;y<21;y++)for(let x=20;x<25;x++)set(x,y,cam(x,y));
  for(let y=16;y<29;y++){set(13,y,'#2a4678');}for(let y=18;y<28;y+=3)set(14,y,'#e8e0c8');
  r(7,16,13,1,'#6a92d0');r(2,16,5,1,'#6a92d0');r(20,16,5,1,'#6a92d0');
  for(let x=5;x<=21;x++)set(x,28,'#1e3660');
  /* remendo vermelho costurado */
  r(16,21,4,4,'#c03a2a');r(16,21,4,1,'#e05a40');r(19,21,1,4,'#8e2618');for(const[x,y]of[[15,21],[15,23],[20,22],[20,24],[17,20],[18,25]])set(x,y,'#f0e0c0');
  /* cinto de corda */
  for(let x=6;x<=20;x++)set(x,26,(x%2)?'#c8a870':'#a8885a');set(13,27,'#c8a870');set(12,27,'#a8885a');
  /* palha saindo: mangas, gola, barra */
  const palha=['#b8902a','#e8c050','#f8e090'];
  for(let k=0;k<4;k++){set(1,17+k,palha[(k+1)%3]);set(0,18+k*.8,palha[k%3]);set(25,17+k,palha[(k+2)%3]);set(26-1,18+k,palha[k%3])}
  for(const[x,y,c]of[[0,17,1],[1,21,0],[0,21,2],[25,21,0],[24,22,1],[25,17,2]])set(x,y,palha[c]);
  for(let x=6;x<=20;x++){const l=1+((rnd(x)*3)|0);for(let j=0;j<l;j++)set(x,29+j,palha[(x+j)%3])}
  for(const x of[10,11,15,16])set(x,15,palha[x%3]);
  /* cabeça de saco de estopa */
  for(let y=6;y<15;y++)for(let x=8;x<=18;x++){const dx=(x-13)/5.6,dy=(y-10.2)/4.6;if(dx*dx+dy*dy>1)continue;let c=dx<-.35?'#f0d8a8':dx>.45?'#c09a68':'#dcbc88';if(dy>.82)c='#c8a272';if(rnd(x*7+y*3)<.18)c='#c8a676';set(x,y,c)}
  /* olhos de botão, nariz costurado, sorriso de linha */
  r(10,9,2,2,'#2a1a10');set(10,9,'#7a6a5a');r(15,9,2,2,'#2a1a10');set(15,9,'#7a6a5a');
  set(13,11,'#9a6a3a');
  for(const[x,y]of[[10,12],[11,13],[12,13],[13,13],[14,13],[15,13],[16,12]])set(x,y,'#6a3a1c');for(const x of[11,13,15])set(x,12,'#8a5a30');
  set(9,11,'#e8a888');set(17,11,'#e8a888');
  /* chapéu de palha com fita */
  for(let x=4;x<=22;x++){set(x,6,x<7||x>19?'#a87a30':'#c8963e');set(x,7,'#8a5e22')}set(3,7,'#8a5e22');set(23,7,'#8a5e22');
  for(let y=1;y<6;y++)for(let x=8;x<=18;x++){if(y===1&&(x<10||x>16))continue;set(x,y,x<11?'#f0c868':x>15?'#b8862e':'#dcaa4a')}
  for(let x=9;x<=17;x++)if(x%2)set(x,2,'#c89838');r(8,4,11,1,'#c0302a');r(8,5,11,1,'#8e1e18');set(17,3,'#e8e0c0');set(18,3,'#e05a40');
  /* corvo pousado no braço direito */
  r(3,12,4,3,'#1a1820');r(4,12,2,1,'#3a3848');r(2,11,2,2,'#1a1820');set(2,11,'#2e2c3a');set(1,12,'#e0a020');set(0,12,'#c08010');set(2,12,'#ffffff');r(7,13,2,1,'#1a1820');set(8,14,'#1a1820');set(4,15,'#e0a020');set(6,15,'#e0a020');r(4,13,3,1,'#2e2c3a');
  /* contorno escuro só por fora */
  const out=B.slice();for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(B[y*W+x])continue;let v=null;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<W&&Y<H&&B[Y*W+X]){v=B[Y*W+X];break}}if(v)out[y*W+x]=[v[0]*.28|0,v[1]*.26|0,v[2]*.26|0]}
  return blit33(tela33(W,H),W,H,out)}
SPR_MAQ[ESP49]=espantalhoSpr49();
ITEMS.espantalho={nome:'Espantalho',place:ESP49};
try{ART.ic_espantalho=ICONE_DE(SPR_MAQ[ESP49])}catch(e){}
RECEITAS.push({id:'espantalho',q:1,mat:{madeira:15,fibra:20},req:['cultivo',1],d:'Espanta os corvos: protege as plantas num raio de 4 casas.'});
{const _um=usarMaquina;usarMaquina=function(i,tx,ty){if(MAP.o[i]===ESP49){toast('Espantalho: os corvos não chegam perto das plantas em volta (4 casas).');sfx('tap');return}return _um.apply(this,arguments)}}
function protegida49(i){if(typeof naEstufa==='function'&&naEstufa(+i))return true;const x=i%MW,y=i/MW|0;
  for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=MW||Y>=MH)continue;if(S.o[idx(X,Y)]===ESP49)return true}return false}

/* ---------- 5. noite: secar, pragas, corvos ---------- */
const MSG49=[];
{const _fd=fimDoDia;fimDoDia=function(desm){const dia0=S.dia,est0=S.est;
  if(S.cuid49!==diaAbs()){S.cuid49=diaAbs();let secou=0,praga=0;
    for(const k in S.crops){const cr=S.crops[k];if(!cr)continue;const st=stage(cr);
      if(cr.praga49){cr.praga49++;S.wet[k]=0;if(cr.praga49>3){delete S.crops[k];praga++;continue}}
      if(st<4){if(S.wet[k])cr.seco49=0;else{cr.seco49=(cr.seco49||0)+1;if(cr.seco49>=3&&!S.chuva){delete S.crops[k];secou++;continue}}}}
    S.noite49={secou,praga}}
  const r=_fd.apply(this,arguments);
  if((S.dia!==dia0||S.est!==est0)&&S.noite49){const N=S.noite49;delete S.noite49;let corvo=0,nova=0;
    const ks=Object.keys(S.crops),livres=ks.filter(k=>!protegida49(+k)&&stage(S.crops[k])>=1);
    if(diaAbs()>=4&&livres.length>=6)for(const k of livres)if(Math.random()<.05&&corvo<4){delete S.crops[k];corvo++}
    if(diaAbs()>=6&&S.est!==3)for(const k of Object.keys(S.crops)){const cr=S.crops[k];if(!cr.praga49&&stage(cr)>=1&&stage(cr)<4&&!(typeof naEstufa==='function'&&naEstufa(+k))&&Math.random()<.03){cr.praga49=1;nova++}}
    MSG49.length=0;
    if(N.secou)MSG49.push(`🥀 ${N.secou} planta(s) secaram: ficaram 3 dias sem água.`);
    if(N.praga)MSG49.push(`🐛 As lagartas acabaram com ${N.praga} planta(s).`);
    if(corvo)MSG49.push(`🐦‍⬛ Os corvos comeram ${corvo} planta(s). Um espantalho protege a plantação.`);
    if(nova)MSG49.push(`🐛 Apareceram lagartas em ${nova} planta(s)! Toque nelas pra tirar.`);
    salvar()}
  return r}}
document.addEventListener('click',e=>{if(!e.target.closest('#dGo'))return;setTimeout(()=>{try{
  if(S.flags&&S.flags.dicaEn49p&&!S.flags.dicaEn49){setTimeout(dicaEnergia49,3600);return}
  MSG49.forEach((m,k)=>setTimeout(()=>toast(m),600+k*2600));MSG49.length=0}catch(_){}},400)},true);

/* ---------- 6. corvos de dia ---------- */
const CORVOS49=[];let corvoT49=0,corvoUlt49=0;
function sprCorvo49(f){const c=document.createElement('canvas'),W=12,H=9;c.width=W*AR;c.height=H*AR;const g=c.getContext('2d');const p=(x,y,w,h,cor)=>{g.fillStyle=cor;g.fillRect(x*AR,y*AR,w*AR,h*AR)};
  const k='#16141c',m='#2a2836',l='#4a4a60';
  if(f===2){p(3,4,6,3,k);p(4,4,4,1,m);p(1,6,3,2,k);p(0,7,2,1,'#e0a020');p(2,6,1,1,'#fff');p(8,3,3,2,k);p(5,7,1,2,'#3a2a1a');p(7,7,1,2,'#3a2a1a');return c}
  p(4,3,5,4,k);p(5,3,3,1,m);p(2,2,3,3,k);p(2,2,2,1,m);p(1,3,1,1,'#e0a020');p(0,3,1,1,'#c08010');p(3,3,1,1,'#fff');p(9,4,3,2,k);
  if(f===0){p(5,0,4,3,k);p(6,0,2,1,l)}else if(f===1){p(5,6,5,2,k);p(6,7,3,1,l)}else{p(5,4,4,2,m)}
  p(5,7,1,2,'#3a2a1a');p(7,7,1,2,'#3a2a1a');return c}
const SPC49=[0,1,3,2].map(sprCorvo49);
function cuidarCorvos49(now){if(MAP!==S||S.est===3)return;const dt=Math.min(100,now-(corvoUlt49||now));corvoUlt49=now;if(typeof paused==='function'&&paused())return;
  const dia=S.min>=360&&S.min<1080;
  if(dia&&diaAbs()>=4&&CORVOS49.length<2&&now>corvoT49){corvoT49=now+25000+Math.random()*30000;
    const L=Object.keys(S.crops).filter(k=>stage(S.crops[k])>=1&&!protegida49(+k));if(L.length>=3){const k=+L[Math.random()*L.length|0],x=k%MW,y=k/MW|0;
      const ox=x*TS+8+(Math.random()<.5?-1:1)*200,oy=y*TS-160;CORVOS49.push({k,x:ox,y:oy,tx:x*TS+8,ty:y*TS+4,e:'voa',t:0})}}
  for(let j=CORVOS49.length-1;j>=0;j--){const c=CORVOS49[j];c.t+=dt;const perto=Math.hypot(S.px-c.x,S.py-6-c.y)<44;
    if(c.e!=='foge'&&perto){c.e='foge';c.vx=(c.x>S.px?1:-1)*.12;c.vy=-.1;try{sfx('tap')}catch(_){};addFx(c.x/TS-.5,c.y/TS-1,'Xô!','#fff')}
    if(c.e==='voa'){const dx=c.tx-c.x,dy=c.ty-c.y,d=Math.hypot(dx,dy);if(d<2||!S.crops[c.k]){if(!S.crops[c.k]){c.e='foge';c.vx=.1;c.vy=-.1}else{c.e='come';c.t=0}}else{const v=.07*dt;c.x+=dx/d*Math.min(d,v);c.y+=dy/d*Math.min(d,v)}}
    else if(c.e==='come'){if(!S.crops[c.k]){c.e='foge';c.vx=.1;c.vy=-.1}else if(c.t>22000){const nm=CROPS[S.crops[c.k].tipo].nome;delete S.crops[c.k];toast(`Um corvo comeu ${nm.toLowerCase()} da plantação! Espante chegando perto, ou faça um espantalho.`);c.e='foge';c.vx=.1;c.vy=-.1;salvar()}}
    else{c.x+=c.vx*dt;c.y+=c.vy*dt;c.vy-=.00008*dt;if(c.y<-300||c.t>12000)CORVOS49.splice(j,1)}}}
function desenhaCorvos49(now){for(const c of CORVOS49){let f;if(c.e==='come')f=((now/260)|0)%5===0?3:2;else f=((now/110)|0)%2;const im=SPC49[f],w=im.width/AR,h=im.height/AR,esq=c.e==='voa'?c.tx<c.x:c.e==='foge'?c.vx<0:true;
  ctx.save();ctx.translate(c.x,c.y);if(!esq)ctx.scale(-1,1);if(c.e!=='come'){ctx.fillStyle='rgba(0,0,0,.18)'}ctx.drawImage(im,-w/2,-h,w,h);ctx.restore()}}

/* ---------- 7. desenho: gota (precisa regar), lagarta, corvos ---------- */
function gota49(x,y,cor){ctx.fillStyle='rgba(255,255,255,.85)';ctx.beginPath();ctx.arc(x,y,3.4,0,7);ctx.fill();ctx.fillStyle=cor;ctx.beginPath();ctx.moveTo(x,y-2.6);ctx.quadraticCurveTo(x+2.1,y+.2,x,y+2.2);ctx.quadraticCurveTo(x-2.1,y+.2,x,y-2.6);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(x-.9,y-.3,.7,.9)}
function lagarta49(x,y,now){const w=Math.sin(now/180)*0.8;const cs=['#4caf3a','#6cc84a','#4caf3a','#6cc84a'];for(let k=0;k<4;k++){ctx.fillStyle=cs[k];ctx.beginPath();ctx.arc(x+k*1.5,y+(k%2?w:-w)*.5,1.1,0,7);ctx.fill()}ctx.fillStyle='#2a3a1a';ctx.beginPath();ctx.arc(x-1.2,y,1.2,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(x-1.6,y-.6,.5,.5)}
function desenhaCuidado49(now){if(MAP!==S||MAP.interior)return;try{cuidarCorvos49(now)}catch(e){}
  const cx0=S.px-260,cx1=S.px+260,cy0=S.py-180,cy1=S.py+180;
  for(const k in S.crops){const cr=S.crops[k],i=+k,x=i%MW,y=i/MW|0,X=x*TS+8,Y=y*TS;if(X<cx0||X>cx1||Y<cy0||Y>cy1)continue;
    if(cr.praga49)lagarta49(X-2,Y+6,now);
    if(!S.wet[i]&&stage(cr)<4&&!S.chuva){const b=Math.sin(now/400+i)*1.2;gota49(X,Y-9+b,(cr.seco49||0)>=2?'#e0402a':(cr.seco49||0)>=1?'#e09a2a':'#3a9ae0')}}
  desenhaCorvos49(now)}
{const _dd=desenharDano44;desenharDano44=function(now){try{desenhaCuidado49(now)}catch(e){}return _dd.apply(this,arguments)};window.desenharDano44=desenharDano44}

/* ---------- 8. segurar item na mão: toque em você = comer; toque em alguém = dar ---------- */
function seguravel49(id){const I=ITEMS[id];if(!I||I.tool||I.seed||I.place||I.adubo||(typeof ARMAS!=='undefined'&&ARMAS[id])||(typeof MOV!=='undefined'&&MOV[id]))return false;return !!(I.comida||I.vida44||I.venda)}
const come49=id=>{const I=ITEMS[id];return !!(I&&(I.comida||I.vida44))};
function emMim49(tx,ty){const[px,py]=ptile();return tx===px&&(ty===py||ty===py-1)}
{const _ua=usarAgora;usarAgora=function(tx,ty){
  try{if(!P.fish&&busy<=0){
    if(MAP===S&&!MAP.interior){for(const c of CORVOS49)if(c.e!=='foge'&&Math.abs(c.x-(tx*TS+8))<14&&Math.abs(c.y-(ty*TS+8))<16){c.e='foge';c.vx=(c.x>S.px?1:-1)*.12;c.vy=-.1;addFx(tx,ty-1,'Xô!','#fff');return}
      const i=idx(tx,ty),cr=S.crops[i];if(cr&&cr.praga49){delete cr.praga49;sfx('pop');vib(10);crouch();burst(tx*TS+8,ty*TS+8,8,['#4caf3a','#6cc84a','#2a3a1a'],{sp:.06,up:.05,life:400});addFx(tx,ty,'Lagarta fora!','#bff08a');try{xp('cultivo',3)}catch(_){}salvar();return}}
    const it=S.inv[S.sel];
    if(it&&seguravel49(it.id)){
      const n=npcAt(tx,ty);if(n){const A=S.amigos[n.id];if(A&&A.conheceu&&!A.presente&&ITEMS[it.id].venda&&!DAR49.ok){const args=arguments,self=this;escolheDar49(n,it,()=>{DAR49.ok=1;try{usarAgora.apply(self,args)}finally{DAR49.ok=0}},()=>{DAR49.sem=n.id;_ua.apply(self,args)});return}return _ua.apply(this,arguments)}
      if(emMim49(tx,ty)&&!(MAP.interior?(typeof movAt==='function'&&movAt(tx,ty)):buildingAt(tx,ty))){if(come49(it.id)){if(typeof comer44==='function')comer44(S.sel);else comer(it)}else toast('Isso não dá pra comer. Toque em alguém pra dar de presente.');return}
      if(come49(it.id)){const I=ITEMS[it.id],c=I.comida,v=I.vida44;I.comida=0;I.vida44=0;try{return _ua.apply(this,arguments)}finally{I.comida=c;I.vida44=v}}}
  }}catch(e){avisoFalha&&avisoFalha('cuidado49: '+e.message)}
  return _ua.apply(this,arguments)}}
/* mantém o item erguido acima da cabeça enquanto estiver selecionado */
{const _dp=drawPlayer;drawPlayer=function(now){try{const it=S.inv[S.sel];
  if(it&&seguravel49(it.id)&&!P.desmaio&&!P.fish&&!P.come44){if(!P.hold||P.hold.k49||now-P.hold.t>950)P.hold={id:it.id,t:now-250,k49:1}}
  else if(P.hold&&P.hold.k49)P.hold=null}catch(e){}return _dp.apply(this,arguments)}}
/* toque no próprio boneco chega até a ação mesmo sem andar */
{const _sel=selecionar;selecionar=function(k){const r=_sel.apply(this,arguments);try{const it=S.inv[S.sel];if(it&&seguravel49(it.id)&&!(S.flags&&S.flags.dicaMao49)){S.flags=S.flags||{};S.flags.dicaMao49=1;toast(come49(it.id)?'Na mão! Toque em você pra comer, ou em alguém pra dar.':'Na mão! Toque em alguém pra dar de presente.')}}catch(e){}return r}}

/* frutas e verduras cruas também matam a fome (pouco) */
function comidaCrua49(){const L=Object.keys(CROPS).concat(['amora','pitanga','araca','cambuci','jabuticaba','fruta_lobo','pinhao','cogumelo']);
  for(const b of L)for(const k of[b,b+'_p',b+'_o']){const I=ITEMS[k];if(!I||I.comida||I.tool||I.seed)continue;const q=k.endsWith('_o')?1.5:k.endsWith('_p')?1.25:1;I.comida=Math.round(Math.max(4,Math.min(22,(CROPS[b]?CROPS[b].dias*1.6:8)))*q);I.cru49=1}}
comidaCrua49();setTimeout(comidaCrua49,1500);
/* ---------- trocar de mapa sem precisar encostar no canto ---------- */
function dimMapa49(){const M=MAP;const W=M.W||(M===VILA&&typeof VLW!=='undefined'?VLW:M===S?S.W:MW),H=M.H||(M===VILA&&typeof VLH!=='undefined'?VLH:M===S?S.H:MH);return[W,H]}
{const _up=update;update=function(dt){try{if(P.target&&!P.act&&!P.target.e49&&MAP&&!MAP.interior){P.target.e49=1;const[W,H]=dimMapa49(),f=P.target;let nx=null,ny=null;
  if(f.x<2.4*TS)nx=-TS;else if(f.x>(W-2.4)*TS)nx=(W+1)*TS;if(f.y<2.4*TS)ny=-TS;else if(f.y>(H-2.4)*TS)ny=(H+1)*TS;
  if(nx!==null||ny!==null){const p=[nx!==null?nx:f.x,ny!==null?ny:f.y];P.path=(P.path||[]).concat([p]);P.target={x:p[0],y:p[1],e49:1}}}}catch(e){}return _up.apply(this,arguments)}}

/* tocar em alguém segurando um item: pergunta se é pra dar de presente ou só conversar (e comprar) */
const DAR49={ok:0,sem:null};
document.body.insertAdjacentHTML('beforeend',`<div class="modal hide" id="mDar49"><div class="card panel" style="max-width:360px;text-align:center"><h2 id="dar49t" style="margin:0 0 10px"></h2><div style="display:grid;gap:8px"><button class="btn go" id="dar49s">🎁 Dar de presente</button><button class="btn" id="dar49n">💬 Só conversar</button></div></div></div>`);
let DAR49CB=null;
function escolheDar49(n,it,dar,conversar){$('dar49t').textContent=n.nome+' · '+ITEMS[it.id].nome;DAR49CB={dar,conversar};abrir('mDar49')}
$('dar49s').addEventListener('click',()=>{fechar('mDar49');const c=DAR49CB;DAR49CB=null;c&&c.dar()});
$('dar49n').addEventListener('click',()=>{fechar('mDar49');const c=DAR49CB;DAR49CB=null;c&&c.conversar()});
{const _f=falar;falar=function(n){if(DAR49.sem&&n&&DAR49.sem===n.id){DAR49.sem=null;const A=S.amigos[n.id],pv=A.presente;A.presente=true;try{return _f.apply(this,arguments)}finally{A.presente=pv}}return _f.apply(this,arguments)}}
