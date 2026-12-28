
/* ===== v131 · MUNDO VIVO =====================================================
   A colheita salta da terra antes de ir pra mochila, a árvore range, tomba com
   peso e sacode o chão, ficam pegadas na areia, na neve e na lama, bate rajada
   de vento que leva folhas e balança o mato, e cada ação tem seu som. */
function som131(tipo,vol){if(!SOM||!AC||(typeof BUS!=='undefined'&&!BUS.ok))return;try{const t=AC.currentTime,v=vol||1,
  rz=(f1,f2,q,g0,a,d,tp='bandpass')=>{const n=AC.createBufferSource();n.buffer=ruido();n.loop=true;const f=AC.createBiquadFilter(),g=AC.createGain();f.type=tp;f.frequency.setValueAtTime(f1,t+a);f.frequency.exponentialRampToValueAtTime(f2,t+a+d);f.Q.value=q;g.gain.setValueAtTime(.0001,t+a);g.gain.exponentialRampToValueAtTime(g0*v,t+a+Math.min(.4,d*.35));g.gain.exponentialRampToValueAtTime(.0001,t+a+d);n.connect(f).connect(g).connect(AC.destination);n.start(t+a,Math.random()*.6);n.stop(t+a+d+.03)},
  tom=(f1,f2,g0,a,d,tp='sine')=>{const o=AC.createOscillator(),g=AC.createGain();o.type=tp;o.frequency.setValueAtTime(f1,t+a);o.frequency.exponentialRampToValueAtTime(f2,t+a+d);g.gain.setValueAtTime(.0001,t+a);g.gain.exponentialRampToValueAtTime(g0*v,t+a+.008);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);o.connect(g).connect(AC.destination);o.start(t+a);o.stop(t+a+d+.03)};
  if(tipo==='arranca'){rz(500,1800,1,.09,0,.1);tom(240,620,.08,.03,.11,'triangle')}
  else if(tipo==='plantar'){tom(190,95,.09,0,.09);rz(2400,900,1,.04,.02,.12);tom(700,900,.02,.07,.05)}
  else if(tipo==='adubo'){for(let i=0;i<4;i++)rz(3200-i*200,1600,1.5,.035,i*.045,.06)}
  else if(tipo==='range'){for(let i=0;i<5;i++)tom(150-i*11,96-i*7,.05,i*.085,.075,'sawtooth');rz(900,500,4,.04,0,.45)}
  else if(tipo==='baque'){tom(92,36,.3,0,.45);rz(420,90,.7,.35,0,.55,'lowpass');rz(3400,1500,.8,.08,.03,.7)}
  else if(tipo==='porta'){tom(170,118,.06,0,.12,'triangle');rz(1200,500,3,.05,.01,.14);tom(92,70,.08,.1,.1)}
  else if(tipo==='vento'){rz(320,900,.8,.05,0,2.2);rz(900,380,.9,.035,1.6,2.4)}}catch(e){}}

/* ---------- colheita: salta da terra, gira e só então voa pra mochila ---------- */
const SALTOS=[];let COLHENDO=null;
{const _c=colher;colher=function(i,tx,ty){const M=MAP,cr=M.crops&&M.crops[i];if(cr)COLHENDO={map:M,x:tx*TS+8,y:ty*TS+11};try{return _c.apply(this,arguments)}finally{COLHENDO=null}}}
{const _v=voarParaMochila;voarParaMochila=function(id,wx,wy){const h=COLHENDO;if(!h)return _v.apply(this,arguments);COLHENDO=null;const img=new Image();img.src=iconURL(id);
  SALTOS.push({map:h.map,x:h.x,y:h.y,img,id,t:performance.now(),lado:Math.random()<.5?-1:1,voar:()=>_v.call(this,id,h.x+0,h.y-16)});som131('arranca');
  burst(h.x,h.y,7,['#4e8a3a','#7ab04a','#a8d060'],{w:12,h:4,sp:.09,up:.07,g:.00035,leaf:1,life:520})}}

/* ---------- árvore caindo com peso ---------- */
const TOMBOS=[];
/* a árvore que cai é a mesma que estava em pé: mesmo desenho, mesmo tamanho */
function figuraArvore(x,y,padrao){const larga=(g,p)=>{const sp=arv33(hz61(x,y)%6,S.est,g,p),w=sp.width/AR,h=sp.height/AR;return{img:sp,ox:-w/2,oy:-h+3,w,h}},
  arau=k=>{const a=SPR_ARAUC[S.est===3?1:0];return{img:a,ox:-14*k,oy:-48*k,w:a.width/AR*k,h:a.height/AR*k}};
  try{if(MAP===S&&S.flags&&S.flags.arauc61===idx(x,y))return arau(2.3);const est=ESTILO61(),h=hz61(x,y);
    if(est==='mata')return larga(h%4===0,h%4===3);if(est==='serra')return arau(h%3===0?1.45:1.25);if(est)return larga(false,true);
    if(CH2ON){const sp=arv33(HS(x,y)%6,S.est,false,true),w=sp.width/AR,hh=sp.height/AR;return{img:sp,ox:-w/2,oy:-hh+3,w,h:hh}}
    if(arauc(x,y,'T'))return arau(1.3)}catch(e){}
  return{img:padrao,ox:-12,oy:-31,w:24,h:32}}
function puxaTombos(){while(falls.length){const f=falls.pop(),g=figuraArvore(f.x/TS|0,f.y/TS|0,f.spr);TOMBOS.push({map:MAP,x:f.x+8,y:f.y+16,dir:f.dir,g,t:performance.now(),bateu:false});som131('range')}}
const RANGE=420,CAI=820,FICA=900;
function desenharTombo(q,now){const e=now-q.t;let ang,alfa=1;
  if(e<RANGE){ang=Math.sin(e/34)*.035*(e/RANGE)+q.dir*.05*(e/RANGE)}
  else if(e<RANGE+CAI){const k=(e-RANGE)/CAI;ang=q.dir*(.05+1.47*k*k*k)}
  else{const k=Math.min(1,(e-RANGE-CAI)/260);ang=q.dir*(1.52-Math.sin(k*Math.PI)*.11);alfa=1-Math.max(0,(e-RANGE-CAI-450)/(FICA-450))}
  ctx.save();ctx.globalAlpha=Math.max(0,alfa);ctx.translate(q.x,q.y);ctx.rotate(ang);ctx.drawImage(q.g.img,q.g.ox,q.g.oy,q.g.w,q.g.h);ctx.restore()}
function tombos131(dt){const now=performance.now();for(let i=TOMBOS.length-1;i>=0;i--){const q=TOMBOS[i],e=now-q.t;
  if(!q.bateu&&e>=RANGE+CAI){q.bateu=true;const px=q.x+q.dir*q.g.h*.6;if(q.map===MAP){SHK={t:now+320,a:2.6};vib([40,30,60]);som131('baque');
    burst(px,q.y-4,26,LEAFC(),{w:30,h:10,sp:.16,up:.09,leaf:1,g:.0001,life:1400});burst(px,q.y,16,['#c8b48c','#a8906a','#e0d0b0'],{w:40,h:4,sp:.11,up:.02,g:.00004,life:700});
    for(let k=0;k<6;k++)CACOS.push({k:'poeira',x:q.x+q.dir*(8+k*q.g.h*.13),y:q.y+(Math.random()-.5)*5,z:1,vx:q.dir*.012,vy:0,vz:.012,r:2.5+Math.random()*2.5,t:now,vida:800+Math.random()*500})}}
  if(e>RANGE+CAI+FICA)TOMBOS.splice(i,1)}}

/* ---------- pegadas e poeira ---------- */
const PEGS=[];let PEG_X=0,PEG_Y=0,PEG_D=0,PEG_L=1;
function chaoPegada(){if(MAP.interior||MAP.mina||P.montado&&false)return null;const c=chaoAqui();
  if(c==='neve')return['rgba(90,120,170,.38)',14000];if(c==='areia')return['rgba(130,86,36,.55)',11000];
  if(S.chuva&&(c==='terra'||c==='grama'))return['rgba(52,34,20,.34)',7000];const[px,py]=ptile();if(MAP.g[idx(px,py)]==='t')return['rgba(50,30,14,.36)',12000];return null}
function pegadas131(){const dx=S.px-PEG_X,dy=S.py-PEG_Y,d=Math.hypot(dx,dy);PEG_X=S.px;PEG_Y=S.py;if(d<=0||d>10)return;PEG_D+=d;if(PEG_D<(P.montado?14:8))return;PEG_D=0;PEG_L=-PEG_L;
  const tipo=chaoPegada(),ux=dx/d,uy=dy/d;
  if(tipo){PEGS.push({map:MAP,x:S.px-uy*PEG_L*2.4,y:S.py+ux*PEG_L*1.8-1,a:Math.atan2(uy,ux),cor:tipo[0],t:performance.now(),vida:tipo[1],ferradura:!!P.montado});if(PEGS.length>70)PEGS.shift()}
  if(!S.chuva&&!MAP.interior&&!MAP.mina){const c=chaoAqui();if(c==='areia'||c==='terra'&&PEG_L>0)burst(S.px-ux*5,S.py-1,2,['rgba(210,185,140,.8)','rgba(190,160,115,.7)'],{w:5,h:2,sp:.02,up:.012,g:.00001,life:380,w:4})}
  if(S.chuva&&!MAP.interior&&PEG_L>0)burst(S.px,S.py,3,['#bfe4ff','#8fc4f0'],{w:5,h:1,sp:.06,up:.05,life:260})}
function desenharPegs(list){const now=performance.now();for(let i=PEGS.length-1;i>=0;i--){const q=PEGS[i],k=(now-q.t)/q.vida;if(k>=1){PEGS.splice(i,1);continue}if(q.map!==MAP)continue;if(q.x<camX-20||q.x>camX+VW+20||q.y<camY-20||q.y>camY+VH+20)continue;
  list.push({b:isoOn()?q.y:-4e5,d:()=>{ctx.globalAlpha=Math.min(1,(1-k)*2);ctx.fillStyle=q.cor;ctx.beginPath();if(q.ferradura){ctx.lineWidth=1.1;ctx.strokeStyle=q.cor;ctx.arc(q.x,q.y,2.1,q.a+.9,q.a+5.4);ctx.stroke()}else{ctx.ellipse(q.x,q.y,2.8,1.7,q.a,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(q.x-Math.cos(q.a)*3.5,q.y-Math.sin(q.a)*3.5,1.35,1.15,q.a,0,7);ctx.fill()}ctx.globalAlpha=1}})}}

/* ---------- rajadas de vento ---------- */
const VENTO131={ate:0,prox:performance.now()+12000,t0:0,dir:1,folhas:[]};
const CORV=[['#8ac85a','#f4a8c0','#ffffff'],['#4e9a3e','#7ab04a','#c8e070'],['#d8702a','#c8453a','#e8a83a'],['#ffffff','#e8f2ff','#c8d8ee']];
function soprar131(now){if(MAP.interior||MAP.mina)return;VENTO131.t0=now;VENTO131.ate=now+4200;VENTO131.dir=Math.random()<.5?-1:1;VENTO131.prox=now+22000+Math.random()*26000;
  const cor=CORV[S.est]||CORV[0],n=S.est===2?42:26;VENTO131.folhas.length=0;for(let i=0;i<n;i++)VENTO131.folhas.push({x:(VENTO131.dir>0?-40-Math.random()*VW:VW+40+Math.random()*VW),y:Math.random()*VH,v:.11+Math.random()*.1,f:Math.random()*6,c:cor[i%cor.length],r:1.5+Math.random()*1.4});
  som131('vento')}
function vento131(dt){const now=performance.now();if(now>VENTO131.prox&&!paused())soprar131(now);if(now>VENTO131.ate+2500){VENTO131.folhas.length=0;return}
  for(const f of VENTO131.folhas){f.x+=VENTO131.dir*f.v*dt;f.y+=(Math.sin(now/260+f.f)*.035+.012)*dt}
  /* mato, plantas e árvores à vista balançam enquanto a rajada passa */
  if(now<VENTO131.ate&&MAP.o){const W=MAP.W||MW,H=MAP.H||MH;for(let k=0;k<5;k++){const x=Math.floor((camX+Math.random()*VW)/TS),y=Math.floor((camY+Math.random()*VH)/TS);if(x<0||y<0||x>=W||y>=H)continue;const i=y*W+x,o=MAP.o[i];if(o==='T'||o==='W'||o==='B'||o==='P')shakes[i]=now}}}
function desenharVento(list){const now=performance.now();if(MAP.interior||MAP.mina||!VENTO131.folhas.length)return;list.push({b:isoOn()?S.py:1e7-1,d:()=>{const fim=Math.max(0,Math.min(1,(VENTO131.ate+2500-now)/1500));ctx.globalAlpha=fim*.9;
  for(const f of VENTO131.folhas){const X=camX+f.x,Y=camY+f.y;if(f.x<-10||f.x>VW+10)continue;const g=Math.sin(now/110+f.f);ctx.fillStyle=f.c;ctx.beginPath();ctx.ellipse(X,Y,f.r*1.6,Math.max(.6,Math.abs(g)*f.r),g*.6,0,7);ctx.fill();ctx.strokeStyle='rgba(40,30,20,.45)';ctx.lineWidth=.35;ctx.stroke()}
  ctx.globalAlpha=fim*.22;ctx.strokeStyle='#ffffff';ctx.lineWidth=.6;const k=(now-VENTO131.t0)/4200;for(let i=0;i<5;i++){const x=camX+((k*2.2+i*.23)%1.4-.2)*VW*1,xx=VENTO131.dir>0?x:camX*2+VW-x,y=camY+VH*((i*.37+.11)%1);ctx.beginPath();ctx.moveTo(xx,y);ctx.quadraticCurveTo(xx+VENTO131.dir*14,y-4,xx+VENTO131.dir*30,y);ctx.stroke()}
  ctx.globalAlpha=1}})}

/* ---------- saltos da colheita ---------- */
function desenharSaltos(list){const now=performance.now();for(const q of SALTOS){if(q.map!==MAP)continue;list.push({b:isoOn()?q.y+1:1e7-2,d:()=>{const k=Math.min(1,(now-q.t)/380),h=Math.sin(Math.min(1,k*1.15)*Math.PI*.62)*20,sq=k<.15?1-k*2:1;
  ctx.save();ctx.translate(q.x+q.lado*k*3,q.y-3-h);ctx.rotate(q.lado*Math.sin(k*Math.PI)*.35);ctx.scale(2-sq,sq);const s=10+Math.sin(k*Math.PI)*3;if(q.img.complete&&q.img.width)ctx.drawImage(q.img,-s/2,-s/2,s,s);ctx.restore();
  ctx.fillStyle='rgba(20,30,20,.25)';ctx.beginPath();ctx.ellipse(q.x,q.y+1,4*(1-h/40),1.4*(1-h/40),0,0,7);ctx.fill()}})}}

let DENTRO131=null;
{const _u=update;update=function(dt){_u.apply(this,arguments);try{const now=performance.now();
  for(let i=SALTOS.length-1;i>=0;i--)if(now-SALTOS[i].t>380){const q=SALTOS.splice(i,1)[0];if(q.map===MAP)q.voar()}
  puxaTombos();tombos131(dt);if(!paused())pegadas131();vento131(dt);
  const d=!!MAP.interior;if(DENTRO131!==null&&d!==DENTRO131)som131('porta');DENTRO131=d}catch(e){}}}
{const _dc=desenharColeta;desenharColeta=function(now,list){const r=_dc.apply(this,arguments);try{desenharPegs(list);for(const q of TOMBOS)if(q.map===MAP)list.push({b:q.y+1,d:()=>desenharTombo(q,performance.now())});desenharSaltos(list);desenharVento(list)}catch(e){}return r}}
/* plantar e adubar também se ouvem */
{const _us=usar;usar=function(tx,ty){const it=S.inv[S.sel],I=it&&ITEMS[it.id],ok=tx>=0&&ty>=0&&tx<MW&&ty<MH,i=ok?idx(tx,ty):-1,M=MAP,tinha=ok&&M.crops&&!!M.crops[i],adb=ok&&S.adubo&&S.adubo[i];const r=_us.apply(this,arguments);
  try{if(I&&ok){if(I.seed&&!tinha&&M.crops&&M.crops[i])som131('plantar');else if(I.adubo&&S.adubo&&S.adubo[i]!==adb)som131('adubo')}}catch(e){}return r}}
window._m131=()=>({SALTOS,TOMBOS,PEGS,VENTO131,soprar131});
