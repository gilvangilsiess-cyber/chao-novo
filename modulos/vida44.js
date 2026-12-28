/* ================= VIDA 44: barra de vida, comer/beber/usar com animação, largar e dar da mochila ================= */
const hpMax44=()=>{let g=1;try{g=nv40(S.r40.gx||0).L}catch(e){}return 100+Math.floor((g-1)*1.5)};
function hpOk44(){if(typeof S.hp44!=='number'||isNaN(S.hp44))S.hp44=hpMax44();if(S.hp44>hpMax44())S.hp44=hpMax44();return S.hp44}

/* ---------- remédios (feitos no Caderno › Fabricar) ---------- */
Object.assign(ITEMS,{
  curativo:{nome:'Curativo de folha',venda:30,vida44:25,remedio44:1},
  cha_macela:{nome:'Chá de macela',venda:45,vida44:35,comida:10,beber44:1,remedio44:1},
  unguento:{nome:'Unguento de ervas',venda:110,vida44:70,remedio44:1},
  elixir:{nome:'Elixir de cristal',venda:260,vida44:999,comida:40,beber44:1,remedio44:1}});
Object.assign(DESC,{
  curativo:'Folha de hortelã amarrada com fibra trançada. Recupera 25 de vida.',
  cha_macela:'Chá de macela da serra, quentinho. Recupera 35 de vida e 10 de energia.',
  unguento:'Hortelã, macela e mel batidos num pote. Recupera 70 de vida.',
  elixir:'Cristal moído com mel e macela, brilha no escuro. Recupera toda a vida e 40 de energia.'});
SKL.guerreiro='Guerreiro';
{const _nv=nivel;nivel=function(k){if(k==='guerreiro'){try{return nv40(S.r40.gx||0).L}catch(e){return 1}}return _nv.apply(this,arguments)}}
RECEITAS.push(
  {id:'curativo',q:2,mat:{fibra:3,hortela:1},req:['coleta',2],d:'Folha de hortelã e fibra. Recupera 25 de vida.'},
  {id:'cha_macela',q:1,mat:{macela:2},req:['coleta',3],d:'Chá quente de macela. Recupera 35 de vida e 10 de energia.'},
  {id:'unguento',q:1,mat:{hortela:2,macela:2,mel:1},req:['coleta',5],d:'Pomada de ervas com mel. Recupera 70 de vida.'},
  {id:'elixir',q:1,mat:{cristal:1,mel:2,macela:2},req:['guerreiro',20],d:'Recupera toda a vida e 40 de energia.'});
/* ícones dos remédios */
{const mk=(id,f)=>{const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d');g.imageSmoothingEnabled=false;f(g);ART['ic_'+id]=c;delete ICON[id]};
 const r=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 mk('curativo',g=>{g.save();g.translate(16,16);g.rotate(-.6);r(g,-11,-5,22,10,'#3e7a2a');r(g,-11,-5,22,2,'#6ab84a');r(g,-10,-3,20,6,'#58a03a');r(g,-3,-6,6,12,'#d8c48a');r(g,-3,-6,6,2,'#f0e0aa');r(g,-1,-6,1,12,'#a8925a');r(g,-11,4,22,1,'#24481a');g.restore()});
 mk('cha_macela',g=>{r(g,7,11,16,15,'#f4ead8');r(g,7,11,16,2,'#fff');r(g,9,13,12,4,'#c89a3a');r(g,9,13,12,1,'#e8c060');r(g,23,14,4,8,'#f4ead8');r(g,24,16,2,4,'#7a5a3a');r(g,7,25,16,2,'#b8a888');r(g,5,27,20,2,'#8a7a5a');
   g.fillStyle='rgba(255,255,255,.7)';r(g,11,5,2,4,'rgba(255,255,255,.6)');r(g,15,3,2,5,'rgba(255,255,255,.5)');r(g,19,6,2,3,'rgba(255,255,255,.6)');r(g,12,18,2,2,'#fff6c0');r(g,17,20,2,2,'#fff6c0')});
 mk('unguento',g=>{r(g,8,12,16,15,'#7a5a3a');r(g,8,12,16,2,'#a8825a');r(g,9,15,14,11,'#9a7448');r(g,6,8,20,5,'#4e8a3a');r(g,6,8,20,2,'#7ac25a');r(g,10,17,12,6,'#e8dcc0');r(g,12,19,8,2,'#4e8a3a');r(g,8,26,16,1,'#4a3220')});
 mk('elixir',g=>{r(g,13,3,6,4,'#8a5a2a');r(g,14,7,4,4,'#cfe8f4');r(g,9,11,14,16,'#cfe8f4');r(g,10,13,12,13,'#5ac8e8');r(g,10,13,12,3,'#9aeaff');r(g,11,20,4,3,'#ffffff');r(g,17,16,2,2,'#ffffff');r(g,9,26,14,2,'#7ab0c8');
   g.fillStyle='rgba(150,240,255,.35)';g.fillRect(6,9,20,20)})}

/* ---------- o que cada coisa faz ---------- */
const BEBE44=/^(agua|cafe|cha|suco|leite|garapa|chimarrao|vitamina|licor|vinho|caldo|refresco|chocolate_quente)/;
function tipoCons44(id){const I=ITEMS[id]||{};if(I.beber44||BEBE44.test(id)||/^(Água|Café|Chá|Suco|Leite|Garapa|Chimarrão|Vitamina|Licor|Refresco|Caldo)/.test(I.nome||''))return'beber';if(I.remedio44)return'usar';return'comer'}
const VERBOS44=new Set(['Comer','Beber','Usar']);
function verboCons44(id){const t=tipoCons44(id);return t==='beber'?'Beber':t==='usar'?'Usar':'Comer'}
function ganhos44(id){const I=ITEMS[id]||{};const en=I.comida||0;const hp=I.vida44!=null?I.vida44:Math.ceil(en*.35);return{en,hp}}
const consumivel44=id=>{const I=ITEMS[id]||{};return!!(I.comida||I.vida44)};

/* ---------- comer / beber / usar, com animação ---------- */
P.come44=null;
function somCons44(tipo,k){if(!SOM)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime;
  if(tipo==='comer'){const b=AC.createBuffer(1,AC.sampleRate*.07,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,2);
    const s=AC.createBufferSource();s.buffer=b;const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=900+k*260;f.Q.value=1.4;const g=AC.createGain();g.gain.value=.22;s.connect(f).connect(g).connect(AC.destination);s.start(t)}
  else if(tipo==='beber'){const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.setValueAtTime(420-k*30,t);o.frequency.exponentialRampToValueAtTime(170,t+.12);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.16,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.14);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+.16)}
  else{[523,659,784,1046].forEach((fq,i)=>{const o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.value=fq;const a=t+i*.07;g.gain.setValueAtTime(.0001,a);g.gain.exponentialRampToValueAtTime(.09,a+.02);g.gain.exponentialRampToValueAtTime(.0001,a+.22);o.connect(g).connect(AC.destination);o.start(a);o.stop(a+.25)})}}catch(e){}}
function comer44(slot){const it=S.inv[slot];if(!it||!consumivel44(it.id))return false;if(P.come44)return false;
  const id=it.id,tipo=tipoCons44(id),{en,hp}=ganhos44(id),max=energiaMax()+(typeof bonusConforto==='function'?bonusConforto():0);hpOk44();
  const precisaEn=en>0&&S.energia<max,precisaHp=hp>0&&S.hp44<hpMax44();
  if(!precisaEn&&!precisaHp){toast(tipo==='usar'?'Você já está bem, não precisa disso agora.':tipo==='beber'?'Você está sem sede agora.':'Você está sem fome agora.');return false}
  if(--it.q<=0)S.inv[slot]=null;bar();
  if(S.dir==='up')S.dir='down';
  const dur=tipo==='usar'?1000:1150;P.come44={id,tipo,en,hp,t0:performance.now(),dur,mordida:-1};busy=Math.max(busy,dur);P.target=null;P.path=null;
  return true}
function fimCons44(c){const max=energiaMax()+(typeof bonusConforto==='function'?bonusConforto():0);hpOk44();
  const dEn=Math.max(0,Math.min(max,S.energia+c.en)-S.energia),dHp=Math.max(0,Math.min(hpMax44(),S.hp44+c.hp)-S.hp44);S.energia+=dEn;S.hp44+=dHp;
  const tx=S.px/TS-.5,ty=(S.py-22*DK-6)/TS;if(dHp>0){if(window.dano44)dano44(S.px-5,S.py-26*DK,'+'+Math.round(dHp),'cura');else addFx(tx-.35,ty,'+'+Math.round(dHp)+' ♥','#ff6a7a')}if(dEn>0)addFx(tx+.45,ty-.25,'+'+Math.round(dEn)+' ⚡','#b8f070');
  const nm=ITEMS[c.id].nome;label(c.tipo==='beber'?'Você bebeu '+nm:c.tipo==='usar'?'Você usou '+nm:'Você comeu '+nm);
  if(c.tipo==='usar'||dHp>=20)somCons44('usar',0);vib(12);hud();vida44Hud()}
comer=function(it){const k=S.inv.indexOf(it);comer44(k>=0?k:S.sel)};
function desenharCons44(now){const c=P.come44;if(!c)return;const e=now-c.t0,k=Math.min(1,e/c.dur),lado=S.dir==='left'?-1:S.dir==='right'?1:0;
  const img=icone44(c.id);if(!img)return;
  const mx=S.px+lado*5+(lado?0:2),my=S.py-17*DK,hx=S.px+lado*6+(lado?0:5),hy=S.py-9*DK;
  ctx.save();
  if(c.tipo==='comer'){const fase=(e/c.dur)*3,n=Math.floor(fase),f=fase-n,ida=f<.45?f/.45:f<.6?1:1-(f-.6)/.4;
    const x=hx+(mx-hx)*ida,y=hy+(my-hy)*ida,sc=(1-.2*n)*(8.5);
    if(n!==c.mordida&&f>.42&&n<3){c.mordida=n;somCons44('comer',n);burst(mx,my+1,4,['#e8c070','#f6dca0','#c89a4a','#fff2c8'],{w:1.4,h:1.4,sp:.05,up:.025,life:420})}
    ctx.translate(x,y);ctx.drawImage(img,-sc/2,-sc/2,sc,sc)}
  else if(c.tipo==='beber'){const sobe=Math.min(1,e/260),x=hx+(mx-hx)*sobe,y=hy+(my-hy)*sobe,ang=sobe*(lado<0?.9:-.9)*(e>c.dur-200?(c.dur-e)/200:1);
    const n=Math.floor(Math.max(0,e-260)/260);if(n!==c.mordida&&e>260&&n<3){c.mordida=n;somCons44('beber',n);burst(mx+(lado<0?-2:2),my+2,2,['#9adcff','#e0f6ff'],{w:1.2,h:1.6,sp:.03,up:.01,life:380})}
    ctx.translate(x,y);ctx.rotate(ang);ctx.drawImage(img,-4.5,-4.5,9,9)}
  else{const sobe=Math.min(1,e/300),x=hx,y=hy-sobe*2;ctx.globalAlpha=e>c.dur-250?(c.dur-e)/250:1;ctx.translate(x,y);ctx.drawImage(img,-4.5,-4.5,9,9);ctx.restore();ctx.save();
    if(e>250&&Math.random()<.35)burst(S.px+(Math.random()-.5)*12,S.py-8-Math.random()*14,1,['#7aff9a','#c8ffd8','#ff8aa0'],{w:1.5,h:1.5,sp:.015,up:.035,g:0,life:600})}
  ctx.restore();
  if(c.tipo==='usar'&&e>350){const a=Math.min(1,(e-350)/200)*(e>c.dur-200?(c.dur-e)/200:1);ctx.save();ctx.globalAlpha=a;ctx.fillStyle='#ff6a7a';ctx.font='bold 7px sans-serif';ctx.textAlign='center';ctx.fillText('♥',S.px,S.py-30*DK-(e-350)/90);ctx.restore()}}

/* ---------- ícones pra desenhar no mundo ---------- */
const IC44=new Map();
function icone44(id){if(IC44.has(id))return IC44.get(id);const a=ART['ic_'+id];if(a){IC44.set(id,a);return a}const u=iconURL(id);if(!u)return null;const im=new Image();im.src=u;IC44.set(id,im);return im}

/* ---------- largar no chão e pegar de volta ---------- */
const mapaKey44=()=>MAP===S?'fazenda':(MAP&&(MAP.id||MAP.nome))||'?';
const chao44=()=>{S.chao44=S.chao44||{};const k=mapaKey44();return S.chao44[k]||(S.chao44[k]=[])};
let QUEDAS44=[],LONGE44=new WeakSet();
function largar44(slot,q){if(S.inv[slot]&&ITEMS[S.inv[slot].id]&&ITEMS[S.inv[slot].id].unico)return;const it=S.inv[slot];if(!it)return false;const I=ITEMS[it.id]||{};
  if(MAP&&(MAP.mina||MAP.cav||MAP.galeria)){toast('Aqui embaixo, o que cai some no escuro. Largue lá em cima.');return false}
  if(I.tool&&!I.place){toast('Ferramenta não se larga por aí.');return false}
  q=Math.min(q,it.q);it.q-=q;if(it.q<=0)S.inv[slot]=null;bar();
  const dx=S.dir==='left'?-1:S.dir==='right'?1:0,dy=S.dir==='up'?-1:S.dir==='down'?1:0;let x=S.px+dx*14,y=S.py+dy*10+2;if(colide(x,y)){x=S.px+(Math.random()-.5)*6;y=S.py+3}
  const g={id:it.id,q,x,y,d:diaAbs(),t:performance.now()};chao44().push(g);LONGE44.add(g);
  QUEDAS44.push({g,x0:S.px+dx*4,y0:S.py-12,t0:performance.now()});sfx('pop');vib(8);
  if(!S.chao44aviso){S.chao44aviso=1;setTimeout(()=>toast('O que fica no chão some em 3 dias. Toque em cima pra pegar de volta.'),500)}
  return true}
function pegarChao44(now){if(!MAP||MAP.mina||paused()||P.come44)return;const L=chao44();if(!L.length)return;
  for(let i=L.length-1;i>=0;i--){const g=L[i];if(QUEDAS44.some(q=>q.g===g))continue;const d=Math.hypot(S.px-g.x,S.py-g.y);
    if(LONGE44.has(g)){if(d>22)LONGE44.delete(g);continue}
    if(d<26&&d>=11){g.x+=(S.px-g.x)*.12;g.y+=(S.py-g.y)*.12}
    if(d<11){if(addItem(g.id,g.q)){L.splice(i,1);sfx('pop');label('+'+g.q+' '+ITEMS[g.id].nome);bar();burst(g.x,g.y-3,4,['#fff6c0','#ffffff'],{sp:.04,up:.03,life:300})}
      else if(!g.cheio||now-g.cheio>4000){g.cheio=now;toast('Mochila cheia!')}}}}
function desenharChao44(now){if(!MAP)return;const L=(S.chao44||{})[mapaKey44()];if(!L||!L.length)return;
  for(const g of L){if(QUEDAS44.some(q=>q.g===g))continue;const img=icone44(g.id);if(!img)continue;const b=Math.sin(now/420+g.x*.3)*.8;
    ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(g.x,g.y,4.2,1.6,0,0,7);ctx.fill();
    ctx.drawImage(img,g.x-5,g.y-11+b,10,10);
    if(g.q>1){ctx.font='bold 5px sans-serif';ctx.textAlign='right';ctx.lineWidth=1.6;ctx.strokeStyle='#2a170b';ctx.strokeText(g.q,g.x+6,g.y-1+b);ctx.fillStyle='#fff';ctx.fillText(g.q,g.x+6,g.y-1+b)}
    if(((now/1300+g.x)%3)<.08){ctx.fillStyle='rgba(255,255,230,.9)';ctx.fillRect(g.x+2,g.y-11+b,1,1)}}
  QUEDAS44=QUEDAS44.filter(q=>{const e=(now-q.t0)/380;const img=icone44(q.g.id);if(e>=1){burst(q.g.x,q.g.y,3,['rgba(225,212,180,.9)','rgba(200,186,150,.8)'],{w:3,h:1,sp:.04,up:.02,g:0,life:260});return false}
    const x=q.x0+(q.g.x-q.x0)*e,y=q.y0+(q.g.y-q.y0)*e-Math.sin(e*Math.PI)*12;ctx.fillStyle='rgba(0,0,0,.18)';ctx.beginPath();ctx.ellipse(q.x0+(q.g.x-q.x0)*e,q.y0+12+(q.g.y-q.y0-12)*e,3,1.2,0,0,7);ctx.fill();
    if(img){ctx.save();ctx.translate(x,y-5);ctx.rotate(e*6);ctx.drawImage(img,-5,-5,10,10);ctx.restore()}return true})}
{const _dc=desenharColeta;desenharColeta=function(){const r=_dc.apply(this,arguments);try{desenharChao44(performance.now())}catch(e){}return r}}
{const _dp=drawPlayer;drawPlayer=function(now){const r=_dp.apply(this,arguments);try{desenharCons44(now)}catch(e){}return r}}

/* ---------- vida: dano, regeneração, desmaio ---------- */
let DIA44=null,REG44=0;
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);const now=performance.now();try{hpOk44();
  const c=P.come44;if(c&&now-c.t0>=c.dur){P.come44=null;fimCons44(c)}
  const dk=S.ano+'.'+S.est+'.'+S.dia;if(DIA44===null)DIA44=dk;else if(dk!==DIA44){DIA44=dk;S.hp44=S.hp44f?Math.ceil(hpMax44()*.5):hpMax44();S.hp44f=0;
    if(S.chao44){const h=diaAbs();for(const k in S.chao44)S.chao44[k]=S.chao44[k].filter(g=>h-g.d<3)}}
  if(!paused()&&MAP&&!MAP.mina&&S.hp44<hpMax44()){REG44+=dt*(P.poseX==='senta'?1/700:1/4000);if(REG44>=1){const n=Math.floor(REG44);REG44-=n;S.hp44=Math.min(hpMax44(),S.hp44+n)}}
  pegarChao44(now);vida44Hud()}catch(e){}return r}}
function desmaiouHP44(){S.hp44=0;S.hp44f=1;vida44Hud();toast(MAP&&MAP.mina?'Sua vida acabou. Você desmaiou lá embaixo...':'Sua vida acabou. Você desmaiou...');fimDoDia(true)}

/* ---------- HUD: coração ao lado da energia ---------- */
function coracao44(){const c=document.createElement('canvas');c.width=c.height=16;const g=c.getContext('2d');
  const m=['..XXX...XXX..','.XooXX.XXooX.','XoowoXXXoooox','XowooooooooX','XooooooooooX','.XoooooooooX.','..XoooooooX..','...XoooooX...','....XoooX....','.....XoX.....','......X......'];
  m.forEach((l,y)=>[...l].forEach((ch,x)=>{if(ch==='.')return;g.fillStyle=ch==='X'?'#4a0e14':ch==='w'?'#ffd0d8':y>6?'#c8283c':'#ff4a5e';g.fillRect(x+1.5|0,y+2,1,1)}));return c.toDataURL()}
let HUD44=null;
function montaHud44(){if(HUD44||!$('energy'))return;const e=$('energy'),v=e.cloneNode(true);v.id='vida44';
  const map={'#energy':'#vida44','#eb':'#vb44','#ef':'#vf44','#enum':'#vnum44','#eico':'#vico44'};
  v.querySelector('#eb').id='vb44';v.querySelector('#ef').id='vf44';v.querySelector('#enum').id='vnum44';v.querySelector('#eico').id='vico44';v.classList.remove('low','baixa');
  e.parentNode.insertBefore(v,e);
  const css=[];const varre=(rules,wrap)=>{for(const r of rules){if(r.cssRules&&r.media){const sub=[];const w=css.length;varre(r.cssRules,'@media '+r.media.mediaText);continue}
      if(!r.selectorText||!/#(energy|eb|ef|enum|eico)\b/.test(r.selectorText))continue;let t=r.cssText;for(const k in map)t=t.split(k).join(map[k]);css.push(wrap?wrap+'{'+t+'}':t)}};
  for(const sh of document.styleSheets){try{varre(sh.cssRules,null)}catch(x){}}
  const st=document.createElement('style');st.textContent=css.join('\n')+`
#vida44.panel{right:calc(max(6px,env(safe-area-inset-right)) + 34px)!important}
#vida44 #vf44{background:linear-gradient(180deg,#ff8a9a,#d42a44)!important;transition:height .25s}
#vida44.baixa44{animation:vida44p 1s ease-in-out infinite}
#vida44.baixa44 #vico44{animation:vida44b .7s ease-in-out infinite}
@keyframes vida44p{0%,100%{filter:none}50%{filter:drop-shadow(0 0 6px #ff3a4a)}}
@keyframes vida44b{0%,100%{transform:scale(1)}30%{transform:scale(1.25)}}
#vid44{position:fixed;inset:0;pointer-events:none;z-index:4;opacity:0;transition:opacity .4s;box-shadow:inset 0 0 70px 18px rgba(200,20,40,.55)}
#vid44.on{animation:vida44v 1.1s ease-in-out infinite}
@keyframes vida44v{0%,100%{opacity:.35}50%{opacity:.8}}
#vida44.dano44 #vf44{background:#fff!important}`;
  document.head.appendChild(st);
  v.style.setProperty('right','calc(max(6px, env(safe-area-inset-right)) + 34px)','important');$('vico44').src=coracao44();$('vico44').style.imageRendering='pixelated';
  const vg=document.createElement('div');vg.id='vid44';document.body.appendChild(vg);HUD44={v,ult:null}}
function vida44Hud(){if(!HUD44){try{montaHud44()}catch(e){}if(!HUD44)return}const hp=hpOk44(),mx=hpMax44(),r=Math.max(0,hp/mx);
  const k=Math.round(hp)+'/'+mx;if(HUD44.ult===k)return;const caiu=HUD44.ult&&hp<+HUD44.ult.split('/')[0];HUD44.ult=k;
  $('vf44').style.height=(r*100).toFixed(1)+'%';$('vnum44').textContent=Math.round(hp);
  HUD44.v.classList.toggle('baixa44',r<=.25);$('vid44').classList.toggle('on',r<=.25&&!!(MAP&&MAP.mina));
  if(caiu){HUD44.v.classList.add('dano44');setTimeout(()=>HUD44&&HUD44.v.classList.remove('dano44'),120)}}
{const _h=hud;hud=function(){const r=_h.apply(this,arguments);try{vida44Hud()}catch(e){}return r}}

/* ---------- mochila: comer, dar, largar ---------- */
let BAGLARG44=false;
{const _rb=renderBag;renderBag=function(){const r=_rb.apply(this,arguments);try{
  const s=S.inv[BAGSEL];if(!s||BAGMV>=0)return r;const I=ITEMS[s.id]||{};const a=$('bagActs');if(!a)return r;
  if(BAGLARG44&&s.q>1){a.innerHTML=`<button class="btn" data-a="larg44_1">Largar 1</button><button class="btn" data-a="larg44_all">Largar ${s.q}</button><button class="btn no" data-a="larg44_x">Cancelar</button>`;return r}
  let h=`<button class="btn go" data-a="use">${BAGSEL<9?'Segurar':'Pra barra'}</button>`;
  if(consumivel44(s.id)){const g=ganhos44(s.id);h+=`<button class="btn go" data-a="come44">${verboCons44(s.id)}</button>`}
  if(!I.tool&&!I.unico)h+=`<button class="btn" data-a="dar44">Dar</button>`;
  if(!I.tool&&!I.unico)h+=`<button class="btn" data-a="larg44">Largar</button>`;
  h+=`<button class="btn" data-a="move">Mover</button>`;a.innerHTML=h;
  try{const L=[...document.querySelectorAll('#dBody *')].find(x=>x.children.length===0&&x.textContent.trim()==='Energia'&&!x.dataset.v44);if(L&&L.nextElementSibling&&!document.getElementById('vrow44')){const a1=L.cloneNode(true),b1=L.nextElementSibling.cloneNode(true);a1.textContent='Vida';a1.id='vrow44';b1.id='vval44';L.nextElementSibling.after(a1,b1)}const vv=document.getElementById('vval44');if(vv)vv.textContent=Math.round(hpOk44())+'/'+hpMax44()}catch(x){}
  const d=$('bagDet');if(d&&consumivel44(s.id)){const g=ganhos44(s.id),sm=d.querySelector('div');if(sm&&!sm.querySelector('.g44')){const x=document.createElement('small');x.className='g44';x.style.cssText='color:#b0283c;font-weight:700';x.textContent=[g.hp>0?(g.hp>=999?'Vida cheia':'+'+g.hp+' de vida'):'',g.en>0?'+'+g.en+' de energia':''].filter(Boolean).join(' · ');sm.appendChild(x)}}
  }catch(e){}return r}}
$('dBody').addEventListener('click',e=>{const b=e.target.closest('#bagActs [data-a]');if(!b)return;const a=b.dataset.a;if(!/44/.test(a))return;e.stopImmediatePropagation();sfx('tap');
  if(a==='come44'){const k=BAGSEL;fechar('mDiario');setTimeout(()=>comer44(k),180);return}
  if(a==='dar44'){if(BAGSEL>=9){const t=S.sel;[S.inv[t],S.inv[BAGSEL]]=[S.inv[BAGSEL],S.inv[t]];BAGSEL=t}else S.sel=BAGSEL;fechar('mDiario');bar();const it=S.inv[S.sel];if(it)setTimeout(()=>toast(`Segurando ${ITEMS[it.id].nome}. Toque em alguém pra dar de presente.`),200);return}
  if(a==='larg44'){const s=S.inv[BAGSEL];if(s&&s.q>1){BAGLARG44=true;renderBag();return}const k=BAGSEL;fechar('mDiario');setTimeout(()=>largar44(k,1),180);return}
  if(a==='larg44_1'||a==='larg44_all'){const s=S.inv[BAGSEL],k=BAGSEL;BAGLARG44=false;fechar('mDiario');setTimeout(()=>largar44(k,a==='larg44_1'?1:(s?s.q:1)),180);return}
  if(a==='larg44_x'){BAGLARG44=false;renderBag();return}},true);
$('dBody').addEventListener('click',e=>{if(e.target.closest('#bagGrid [data-b]'))BAGLARG44=false},true);

/* segurar um remédio e tocar: usa */
{const _ua=usarAgora;usarAgora=function(tx,ty){const it=S.inv[S.sel];if(it&&ITEMS[it.id]&&ITEMS[it.id].vida44&&!ITEMS[it.id].comida&&!P.fish&&busy<=0&&!npcAt(tx,ty)){comer44(S.sel);return}return _ua.apply(this,arguments)}}
window.verboCons44=verboCons44;window.VERBOS44=VERBOS44;window.desmaiouHP44=desmaiouHP44;window.hpOk44=hpOk44;
