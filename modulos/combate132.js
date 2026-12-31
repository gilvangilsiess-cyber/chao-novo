
/* ===== v132 · MINA E COMBATE ================================================
   Todo golpe de monstro avisa antes de acertar e dá pra desviar. Cada bicho
   ataca do seu jeito. O Minhocão ganhou entrada, fúria, pedras e um fim. */
function som132(tipo){if(!SOM||!AC||(typeof BUS!=='undefined'&&!BUS.ok))return;try{const t=AC.currentTime,
  tom=(f1,f2,g0,a,d,tp='sine')=>{const o=AC.createOscillator(),g=AC.createGain();o.type=tp;o.frequency.setValueAtTime(f1,t+a);o.frequency.exponentialRampToValueAtTime(f2,t+a+d);g.gain.setValueAtTime(.0001,t+a);g.gain.exponentialRampToValueAtTime(g0,t+a+.01);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);o.connect(g).connect(AC.destination);o.start(t+a);o.stop(t+a+d+.03)};
  if(tipo==='arma')tom(520,1040,.035,0,.18,'square');
  else if(tipo==='guincho'){tom(1800,2900,.04,0,.12,'sawtooth');tom(2900,2100,.03,.12,.16,'sawtooth')}
  else if(tipo==='pisao'){tom(110,38,.28,0,.4);tom(70,40,.2,.02,.5,'triangle')}
  else if(tipo==='rugido'){for(let i=0;i<7;i++){tom(88-i*3,52,.09,i*.11,.22,'sawtooth');tom(133-i*5,80,.05,i*.11,.18,'square')}}
  else if(tipo==='cuspe'){tom(300,90,.09,0,.16,'triangle');tom(900,200,.03,0,.1,'sawtooth')}}catch(e){}}
const dentro132=(x,y,r,ry)=>{const dx=S.px-x,dy=(S.py-3)-y;return(dx/r)**2+(dy/(ry||r*.6))**2<1};
const fere132=(dano,x,y)=>{const now=performance.now();if(now>INV&&!(P.iframe>now))machucar(dano,S.px-x||.1,S.py-y)};
function caco132(m,n,v,fase,cor,dmg,vida){const now=performance.now();MAP.tiros=MAP.tiros||[];for(let k=0;k<n;k++){const a=fase+k*Math.PI*2/n;MAP.tiros.push({x:m.x,y:m.y-6,vx:Math.cos(a)*v,vy:Math.sin(a)*v,dono:'m',dmg,fim:now+(vida||1100),c:cor})}}

/* ---------- morcego, aranha e cascudo: armam o golpe, depois atacam onde você estava ---------- */
{const _me=mobEsp;mobEsp=function(m,dt,now,dx,dy,d){
  if(m.tipo===9)return _me.apply(this,arguments);
  if(m.stun>now){if(m.st==='mira')m.st='voa';else if(m.st==='arma')m.st='corre';else if(m.st==='pisao')m.st='anda';return _me.apply(this,arguments)}
  const mira=(px,py)=>{const ax=px-m.x,ay=py-m.y,l=Math.hypot(ax,ay)||1;return[ax/l,ay/l]};
  if(m.tipo===4){if(m.st==='voa'&&d<88&&now>(m.next||0)){m.st='mira';m.t=now+430;m.ax=S.px;m.ay=S.py;m.vx=m.vy=0;som132('guincho')}
    if(m.st==='mira'){m.alt=10+Math.sin(now/35);if(now>=m.t){const[ux,uy]=mira(m.ax,m.ay);m.st='mergulho';m.t=now+460;m.vx=ux*.15;m.vy=uy*.15}return true}}
  else if(m.tipo===5){if(m.st==='corre'&&d<30){m.st='arma';m.t=now+360;m.ax=S.px;m.ay=S.py;m.vx=m.vy=0;som132('arma')}
    if(m.st==='arma'){if(now>=m.t){const[ux,uy]=mira(m.ax,m.ay);m.st='bote';m.t=now+240;m.vx=ux*.19;m.vy=uy*.19}return true}}
  else if(m.tipo===8){if(m.st==='anda'&&d<26&&now>(m.cd||0)){m.st='pisao';m.t=now+800;m.vx=m.vy=0;som132('arma')}
    if(m.st==='pisao'){if(now>=m.t){m.st='anda';m.cd=now+2600;m.parado=now+700;SHK={t:now+320,a:3};vib([60,30,60]);som132('pisao');RINGS.push({x:m.x,y:m.y,t:now});
        burst(m.x,m.y,22,['#8e8780','#c8c2ba','#5a5a62'],{w:30,h:8,sp:.16,up:.05,life:700});if(dentro132(m.x,m.y,30))fere132(Math.round(m.dmg*1.2),m.x,m.y)}return true}
    if(m.parado>now){m.vx=m.vy=0;return true}}
  return _me.apply(this,arguments)}}

/* ---------- gosmas: cada cor tem um jeito ----------
   verde pula onde você estava · azul deixa poça grudenta · vermelha pula duas vezes
   · a de cristal estoura em estilhaços ao cair */
{const _mu=mobsUpdate;mobsUpdate=function(dt){if(!MAP.mina||!MAP.mobs)return _mu.apply(this,arguments);
  const antes=MAP.mobs.map(m=>[m,m.st]);_mu.apply(this,arguments);try{const now=performance.now();
  for(const[m,st]of antes){if(m.tipo>3||m.hp<=0)continue;
    if(m.st==='prep'&&st!=='prep'&&!m.segundo){m.ax=S.px;m.ay=S.py}
    if(m.st==='pulo'&&st==='prep'){if(m.ax!=null){const ax=m.ax-m.x,ay=m.ay-m.y,l=Math.hypot(ax,ay)||1,s=.17+m.tipo*.015;m.vx=ax/l*s;m.vy=ay/l*s}}
    else if(st==='pulo'&&m.st==='cansado'){
      if(m.tipo===1){MAP.pocas132=MAP.pocas132||[];MAP.pocas132.push({x:m.x,y:m.y,fim:now+4500});if(MAP.pocas132.length>8)MAP.pocas132.shift();burst(m.x,m.y,10,GOSMA_COR[1],{w:14,h:3,sp:.08,life:450})}
      else if(m.tipo===2){if(!m.segundo){m.segundo=1;m.st='prep';m.t=now+330;m.ax=S.px;m.ay=S.py;m.vx=m.vy=0}else m.segundo=0}
      else if(m.tipo===3){caco132(m,6,.075,Math.random(),GOSMA_COR[3][0],Math.round(m.dmg*.5),650);som132('cuspe')}}
    if(m.stun>now)m.segundo=0}
  if(MAP.pocas132)MAP.pocas132=MAP.pocas132.filter(p=>p.fim>now)}catch(e){}}}
{const _co=colide;let passo=0;colide=function(x,y){const r=_co.apply(this,arguments);if(r)return r;if((x!==S.px||y!==S.py)&&MAP.mina&&MAP.pocas132&&!P.dash&&MAP.pocas132.some(p=>dentro132(p.x,p.y,11,6))){passo=(passo+1)%5;if(passo<2)return true}return false}}

/* ---------- avisos desenhados no chão ---------- */
function zona132(x,y,rx,ry,k,cor){const p=.5+.5*Math.sin(performance.now()/55);ctx.fillStyle=cA('rgba('+cor+',',.13+.12*k);ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,7);ctx.fill();
  ctx.fillStyle=cA('rgba('+cor+',',.28);ctx.beginPath();ctx.ellipse(x,y,rx*k,ry*k,0,0,7);ctx.fill();ctx.strokeStyle=cA('rgba('+cor+',',.55+.4*p);ctx.lineWidth=.8;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,7);ctx.stroke()}
function seta132(m,ax,ay,cor){const ang=Math.atan2(ay-m.y,ax-m.x),l=Math.min(70,Math.hypot(ax-m.x,ay-m.y)+10);ctx.strokeStyle=cA('rgba('+cor+',',.5+.3*Math.sin(performance.now()/55));ctx.lineWidth=1.1;ctx.setLineDash([3,3]);ctx.beginPath();ctx.moveTo(m.x,m.y-3);ctx.lineTo(m.x+Math.cos(ang)*l,m.y-3+Math.sin(ang)*l);ctx.stroke();ctx.setLineDash([])}
const clamp01=v=>Math.max(0,Math.min(1,v));
function avisos132(now,list){
  for(const p of MAP.pocas132||[])list.push({b:-9e4,d:()=>{ctx.globalAlpha=Math.min(1,(p.fim-performance.now())/800);ctx.fillStyle='rgba(90,160,230,.5)';ctx.beginPath();ctx.ellipse(p.x,p.y,11,5.5,0,0,7);ctx.fill();ctx.fillStyle='rgba(200,235,255,.6)';ctx.fillRect(p.x-4+Math.sin(performance.now()/300+p.x)*2,p.y-2,3,1);ctx.globalAlpha=1}});
  for(const m of MAP.mobs||[]){const t=m.tipo;
    if(t<=3&&(m.st==='prep'||m.st==='pulo')&&m.ax!=null)list.push({b:-8e4,d:()=>zona132(m.ax,m.ay-2,9,5,m.st==='pulo'?1:clamp01(1-(m.t-performance.now())/540),'255,80,60')});
    else if(t<=3&&m.st==='mirar')list.push({b:-8e4,d:()=>seta132(m,S.px,S.py,'255,140,90')});
    else if((t===4&&m.st==='mira')||(t===5&&m.st==='arma'))list.push({b:-8e4,d:()=>{seta132(m,m.ax,m.ay,'255,80,60');zona132(m.ax,m.ay-2,8,4.5,clamp01(1-(m.t-performance.now())/(t===4?430:360)),'255,80,60')}});
    else if(t===8&&m.st==='pisao')list.push({b:-8e4,d:()=>zona132(m.x,m.y,30,18,clamp01(1-(m.t-performance.now())/800),'255,120,40')});
    else if(t===7&&m.st==='avanco')list.push({b:-8e4,d:()=>zona132(m.x,m.y,22,13,clamp01(1-(m.t-performance.now())/1600),'80,240,230')});
    else if(t===6&&m.st==='grito')list.push({b:-8e4,d:()=>zona132(m.x,m.y,54,32,clamp01(1-(m.t-performance.now())/800),'170,220,255')})}
  for(const q of MAP.pedras132||[]){const k=clamp01(1-(q.t-now)/1000);list.push({b:-8e4,d:()=>zona132(q.x,q.y,11,7,k,'255,80,60')});
    if(k>.6)list.push({b:q.y+20,d:()=>{const h=(1-k)/.4*70;ctx.fillStyle='#6a625c';ctx.beginPath();ctx.arc(q.x,q.y-h-4,5,0,7);ctx.fill();ctx.fillStyle='#9a948e';ctx.fillRect(q.x-2.5,q.y-h-8,3.5,2.5)}})}}
{const _dc=desenharColeta;desenharColeta=function(now,list){const r=_dc.apply(this,arguments);try{if(MAP.mina)avisos132(now,list)}catch(e){}return r}}

/* ---------- o Minhocão ---------- */
document.head.insertAdjacentHTML('beforeend',`<style>#faixa132{position:fixed;left:0;right:0;top:34%;z-index:45;pointer-events:none;text-align:center;font:800 34px Serra,Fira,serif;letter-spacing:4px;color:#ffe6c0;padding:12px 0 14px;background:linear-gradient(90deg,transparent,rgba(30,10,5,.85) 25%,rgba(30,10,5,.85) 75%,transparent);text-shadow:0 3px 0 #5a1a0a;opacity:0}#faixa132 small{display:block;font-size:12px;letter-spacing:2px;color:#e8b080}#faixa132.on{animation:faixa132 2.4s ease forwards}@keyframes faixa132{0%{opacity:0;transform:scale(1.35)}14%{opacity:1;transform:scale(1)}80%{opacity:1}100%{opacity:0}}</style>`);
document.body.insertAdjacentHTML('beforeend','<div id="faixa132"></div>');
function faixa132(t,s){const el=$('faixa132');el.innerHTML='<span></span><small></small>';el.firstChild.textContent=t;el.lastChild.textContent=s;el.classList.remove('on');void el.offsetWidth;el.classList.add('on')}
function chuvaPedras132(n){const now=performance.now();MAP.pedras132=MAP.pedras132||[];for(let k=0;k<n;k++){const a=Math.random()*6.28,r=k?18+Math.random()*48:0;MAP.pedras132.push({x:S.px+Math.cos(a)*r,y:S.py-3+Math.sin(a)*r*.7,t:now+1000+k*110})}}
function chefe132(m,now){const meia=m.hp<m.max*.5,st=m.st;
  if(st!=='dorme'&&!m.apresentado){m.apresentado=1;faixa132('MINHOCÃO','O que mora debaixo da mina');som132('rugido')}
  if(meia&&!m.furia&&st!=='dorme'){m.furia=1;faixa132('ENFURECIDO','As pedras do teto começam a cair');som132('rugido');SHK={t:now+1200,a:3};vib([100,60,100,60,100])}
  if(st!==m.stAnt){m.stAnt=st;if(st==='exposto')m.cuspe=now+(meia?550:850);if(st==='cava'&&m.furia)chuvaPedras132(6);if(st==='tonto'&&m.furia)chuvaPedras132(4)}
  if(st==='exposto'&&m.cuspe&&now>m.cuspe){m.cuspe=0;som132('cuspe');const dmg=Math.round(m.dmg*.55);
    if(meia)caco132(m,12,.07,m.ciclo*.26,'#a8784a',dmg,1500);
    else{const a=Math.atan2(S.py-m.y,S.px-m.x);for(let k=-1;k<=1;k++)(MAP.tiros=MAP.tiros||[]).push({x:m.x,y:m.y-14,vx:Math.cos(a+k*.3)*.085,vy:Math.sin(a+k*.3)*.085,dono:'m',dmg,fim:now+1800,c:'#a8784a'})}}}
{const _mu=mobsUpdate;mobsUpdate=function(dt){_mu.apply(this,arguments);try{if(!MAP.mina)return;const now=performance.now(),b=(MAP.mobs||[]).find(m=>m.tipo===9);if(b)chefe132(b,now);else if(MAP.pedras132)MAP.pedras132.length=0;
  for(let k=(MAP.pedras132||[]).length-1;k>=0;k--){const q=MAP.pedras132[k];if(now<q.t)continue;MAP.pedras132.splice(k,1);burst(q.x,q.y,10,['#86868e','#5a5a62','#b0b0b8'],{sp:.12,life:400});SHK={t:now+140,a:1};
    if(dentro132(q.x,q.y,11,7)&&b)fere132(Math.round(b.dmg*.6),q.x,q.y)}}catch(e){}}}
/* o fim dele: três estouros e o chão engole, só depois vem o prêmio */
{const _f=fimBoss29;fimBoss29=function(){const M=MAP,x=M.ult132?M.ult132[0]:S.px,y=M.ult132?M.ult132[1]:S.py;MAP.pedras132=[];MAP.tiros=[];
  /* o prêmio entra na hora (sair ou fechar o jogo não perde nada); só o aviso espera a comemoração */
  let aviso=null;const _r=recado;recado=function(){aviso=arguments};try{_f.apply(this,arguments)}finally{recado=_r}try{salvar()}catch(e){}
  for(let k=0;k<5;k++)setTimeout(()=>{if(MAP!==M)return;const n=performance.now();SHK={t:n+260,a:2.4+k*.3};burst(x+(Math.random()-.5)*18,y-6-Math.random()*24,22,['#c8946a','#a8724a','#ffe6c0','#7a5a3a'],{w:14,h:10,sp:.2,up:.1,life:800});RINGS.push({x,y,t:n});som132(k===4?'rugido':'pisao');vib(40)},k*300);
  setTimeout(()=>{if(MAP===M)faixa132('VITÓRIA','O Minhocão voltou pro fundo da terra')},1500);
  setTimeout(()=>{if(aviso)recado.apply(null,aviso)},3400)}}
{const _mu=mobsUpdate;mobsUpdate=function(dt){const b=MAP.mina&&MAP.mobs&&MAP.mobs.find(m=>m.tipo===9);if(b)MAP.ult132=[b.x,b.y];return _mu.apply(this,arguments)}}
if(window.I18N&&I18N.en)Object.assign(I18N.en,{'O que mora debaixo da mina':'What lives beneath the mine','ENFURECIDO':'ENRAGED','As pedras do teto começam a cair':'Rocks start falling from the ceiling','VITÓRIA':'VICTORY','O Minhocão voltou pro fundo da terra':'The Great Worm returned to the deep','MINHOCÃO':'GREAT WORM'});
window._m132=()=>({faixa132,chuvaPedras132});
