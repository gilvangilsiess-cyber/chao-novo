
/* ===== v130 · BICHOS COM VIDA =================================================
   Carinho com reação própria de cada espécie, quem gosta muito de você vem te
   receber, galinhas se espantam se você passa correndo, todo mundo corre pra
   dentro quando chove ou anoitece (e sai de manhã), filhote cresce um pouco
   por dia e dorme quem tem que dormir. */
const EMO130=[];                      /* corações e sons que sobem na tela */
function emo130(map,x,y,txt,cor,dur,atraso){EMO130.push({map,x,y,txt,cor,t0:performance.now()+(atraso||0),dur:dur||1300});if(EMO130.length>30)EMO130.shift()}
const FALA130={vaca:'Muuu!',cabra:'Méééé!',ovelha:'Béééé!',porco:'Oinc!',galinha:'Có có!',cao:'Au au!',gato:'Miau~'};
function voz130(tipo){if(!SOM||tipo==='galinha')return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();
  const V={vaca:[[150,112,.75,'sawtooth',520]],cabra:[[420,390,.55,'sawtooth',1300,26]],ovelha:[[300,280,.55,'sawtooth',900,18]],porco:[[190,120,.14,'square',700],[210,130,.14,'square',700]],cao:[[420,240,.12,'square',1100],[470,260,.13,'square',1100]],gato:[[640,860,.18,'triangle',2400],[860,520,.26,'triangle',2400]]}[tipo];if(!V)return;
  let t=AC.currentTime;for(const[f0,f1,d,onda,corte,treme]of V){const o=AC.createOscillator(),g=AC.createGain(),lp=AC.createBiquadFilter();o.type=onda;lp.type='lowpass';lp.frequency.value=corte;
    o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.05,t+d*.15);g.gain.exponentialRampToValueAtTime(.0001,t+d);
    if(treme){const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=treme;lg.gain.value=22;l.connect(lg).connect(o.frequency);l.start(t);l.stop(t+d)}
    o.connect(lp).connect(g).connect(AC.destination);o.start(t);o.stop(t+d+.02);t+=d+.06}}catch(e){}}
/* festa do carinho: corações em leque e a voz do bicho */
function carinho130(map,o,tipo,alt){const agora=performance.now();o.feliz=agora+2600;for(let i=0;i<4;i++)emo130(map,o.x+(i-1.5)*4,o.y-(alt||16),'♥','#ff6a82',1100,i*170);emo130(map,o.x,o.y-(alt||16)-7,FALA130[tipo]||'♥','#fff4dc',1600,250);voz130(tipo)}

/* ---------- filhote cresce um pouquinho por dia ---------- */
{const _d=desenharAnimal;desenharAnimal=function(a,x,y,dir,f,parado,pasto){
  const idade=a.nasc==null?99:diaAbs()-a.nasc;const reb=REB130(a),now=performance.now();
  let dy=0,dx=0,sx=1,sy=1;
  if(reb&&reb.feliz>now){const t=(reb.feliz-now)/1000;if(a.tipo==='cabra'){dy=-Math.abs(Math.sin(t*9))*6}else if(a.tipo==='vaca'){dx=Math.sin(t*7)*1.2;sy=1+Math.sin(t*14)*.025}else{dy=-Math.abs(Math.sin(t*8))*3}}
  const alvo=idade<14?.56+.44*Math.max(0,idade)/14:1,base=idade<10?.64:1,k=alvo/base;
  if(k===1&&!dx&&!dy&&sy===1)return _d.apply(this,arguments);
  ctx.save();ctx.translate(x+dx,y+dy);ctx.scale(k*sx,k*sy);ctx.translate(-x,-y);try{return _d.apply(this,arguments)}finally{ctx.restore()}}}
const REB130=a=>{for(const A of REB)if(A.a===a)return A;return null};
{const _d=desenharGalinha;desenharGalinha=function(c,k,now){if(c.feliz>now){const dy=-Math.abs(Math.sin((c.feliz-now)/110))*4;ctx.save();ctx.translate(0,dy);c.flap=Math.max(c.flap||0,60);try{_d.apply(this,arguments)}finally{ctx.restore()}return}
  return _d.apply(this,arguments)}}

/* ---------- carinho ---------- */
{const _ia=interagirAnimal;interagirAnimal=function(A){const a=A.a,antes=a.dia;const r=_ia.apply(this,arguments);if(a.dia!==antes){carinho130(MAP,A,a.tipo,a.tipo==='vaca'?22:18);A.wait=2800;A.tx=0;A.dir=S.px<A.x?'left':'right'}return r}}
{const _us=usar;usar=function(tx,ty){let c=-1,g=null,antes=false;if(!P.montado&&MAP===S){c=chAt(tx,ty);if(c>=0){g=S.galinhas[c];antes=!!g.afagou}}const r=_us.apply(this,arguments);
  if(g&&!antes&&g.afagou){const o=CH[c];carinho130(MAP,o,'galinha',14);o.segue=performance.now()+9000;o.wait=1400}return r}}
{const _cp=carinhoPet;carinhoPet=function(){const r=_cp.apply(this,arguments);if(PETP&&S.pet){carinho130(MAP,PETP,S.pet.tipo,13);PETP.gira=performance.now()+2200;PETP.cx=PETP.x;PETP.cy=PETP.y}return r}}
{const _ap=atualizarPet;atualizarPet=function(dt){const now=performance.now();
  if(PETP&&S.pet&&PETP.gira>now&&PETP.map===MAP){const t=(PETP.gira-now)/1000,cao=S.pet.tipo==='cao',r=cao?9:5,v=cao?8:3.4;const nx=PETP.cx+Math.sin(t*v)*r,ny=PETP.cy+(Math.cos(t*v)-1)*r*.4;
    if(petLivre(nx,ny)){PETP.dir=nx>PETP.x?'right':'left';PETP.x=nx;PETP.y=ny;PETP.mov=true;PETP.st='segue';return}PETP.gira=0}
  const antes=PETP&&PETP.mov;_ap.apply(this,arguments);
  /* na chuva, quando para, se sacode */
  if(PETP&&S.chuva&&MAP===S&&!MAP.interior&&antes&&!PETP.mov)for(let i=0;i<3;i++)burst(PETP.x+(i-1)*4,PETP.y-7,3,['#bfe4ff','#ffffff'],{w:2,h:2,sp:.09,up:.05,life:420})}}

/* ---------- entrar e sair: nada some nem aparece do nada ---------- */
const CORRE130=[];let GF130=null,AF130=null;
const portaGal=()=>{const c=coopB();return[(c.x+c.w/2)*TS,(c.y+c.h)*TS+3]};
const portaCur=()=>[(CUR.x+CUR.w/2)*TS,(CUR.y+CUR.h)*TS+3];
function transicao130(){if(MAP!==S){GF130=AF130=null;CORRE130.length=0;return}
  const g=galFora(),a=anFora();
  if(GF130!==null&&g!==GF130&&coopB()){const[px,py]=portaGal();CH.forEach((c,k)=>{if(!g)CORRE130.push({gal:1,k,c:Object.assign({},c,{wait:0}),x:c.x,y:c.y,tx:px,ty:py,v:.06+k*.004});else{c.destino=[c.x,c.y];c.x=px;c.y=py+k*.5;c.tx=c.destino[0];c.ty=c.destino[1];c.wait=k*350}});
    if(!g&&CH.length){emo130(S,px,py-30,S.chuva?'Pra dentro!':'Hora de dormir','#fff4dc',1800)}}
  if(AF130!==null&&a!==AF130&&S.curral){const[px,py]=portaCur();REB.forEach((A,k)=>{if(!a)CORRE130.push({A,x:A.x,y:A.y,tx:px,ty:py,v:.045+k*.003,f:A.f||0});else{const d=[A.x,A.y];A.x=px;A.y=py+2;A.tx=d[0];A.ty=d[1];A.wait=k*600}})}
  GF130=g;AF130=a}
function andaPraCasa(dt){for(let i=CORRE130.length-1;i>=0;i--){const q=CORRE130[i],dx=q.tx-q.x,dy=q.ty-q.y,d=Math.hypot(dx,dy),sp=q.v*dt;if(d<=sp){CORRE130.splice(i,1);continue}
  q.x+=dx/d*sp;q.y+=dy/d*sp;if(q.gal){q.c.x=q.x;q.c.y=q.y;q.c.dir=dx>=0?'right':'left';q.c.moving=true;q.c.anim+=dt*2}else{q.f+=sp*.28;q.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up')}}}

/* ---------- vontade própria ---------- */
function vontade130(dt){if(MAP!==S||paused())return;const now=performance.now(),corre=P.moving;
  if(galFora())CH.forEach((c,k)=>{const g=S.galinhas[k],d=Math.hypot(S.px-c.x,S.py-c.y);
    if(corre&&d<22&&!(c.segue>now)&&!(c.susto>now)){c.susto=now+900;c.flap=700;const a=Math.atan2(c.y-S.py,c.x-S.px);c.fx=Math.cos(a);c.fy=Math.sin(a);if(Math.random()<.5){cacarejo();emo130(S,c.x,c.y-20,'!','#ffd24a',700)}}
    if(c.susto>now){const nx=c.x+c.fx*.05*dt,ny=c.y+c.fy*.05*dt;if(!solid(Math.floor(nx/TS),Math.floor((ny-2)/TS))){c.x=nx;c.y=ny}c.dir=c.fx>=0?'right':'left';c.moving=true;c.anim+=dt*2;c.wait=400;c.tx=0;return}
    const amiga=g&&(g.afeto||0)>=600&&d<60&&d>20&&!corre;
    if((c.segue>now&&d>16&&d<140)||amiga){const sp=Math.min(d-16,.028*dt),nx=c.x+(S.px-c.x)/d*sp,ny=c.y+(S.py-c.y)/d*sp;if(!solid(Math.floor(nx/TS),Math.floor((ny-2)/TS))){c.x=nx;c.y=ny;c.dir=S.px>=c.x?'right':'left';c.moving=true;c.anim+=dt;c.wait=120;c.tx=0}}});
  if(anFora())for(const A of REB){const d=Math.hypot(S.px-A.x,S.py-A.y);
    if((A.a.afeto||0)>=450&&d<80&&d>26&&!corre&&!(A.feliz>now)){const sp=Math.min(d-26,.02*dt),nx=A.x+(S.px-A.x)/d*sp,ny=A.y+(S.py-A.y)/d*sp;
      if(!solid(Math.floor(nx/TS),Math.floor((ny-3)/TS))){A.x=nx;A.y=ny;A.mov=true;A.f+=sp*.26;A.wait=150;A.tx=0;A.dir=Math.abs(S.px-A.x)>Math.abs(S.py-A.y)?(S.px>A.x?'right':'left'):(S.py>A.y?'down':'up');
        if(A.oi!==diaAbs()){A.oi=diaAbs();emo130(S,A.x,A.y-24,FALA130[A.a.tipo]||'♥','#fff4dc',1500);voz130(A.a.tipo)}}}}}
{const _u=update;update=function(dt){_u.apply(this,arguments);try{transicao130();andaPraCasa(dt);vontade130(dt)}catch(e){}}}

/* ---------- desenho: quem está correndo pra casa, quem dorme, e os corações ---------- */
function bichos130(list){const now=performance.now();
  if(MAP===S)for(const q of CORRE130){list.push({b:q.y,d:()=>{if(q.gal)desenharGalinha(q.c,q.k,performance.now());else desenharAnimal(q.A.a,q.x,q.y,q.dir||'down',q.f,false,false)}})}
  for(let i=EMO130.length-1;i>=0;i--){const e=EMO130[i],t=(now-e.t0)/e.dur;if(t>=1){EMO130.splice(i,1);continue}if(t<0||e.map!==MAP)continue;
    list.push({b:1e7+2,d:()=>{ctx.globalAlpha=Math.min(1,(1-t)*2);ctx.textAlign='center';ctx.font='700 '+(e.txt==='♥'?7:5.5)+'px "Serra",sans-serif';ctx.fillStyle='#2a1a1f';ctx.fillText(e.txt,e.x+.5,e.y-t*12+.5);ctx.fillStyle=e.cor;ctx.fillText(e.txt,e.x,e.y-t*12);ctx.globalAlpha=1}})}}
{const _dc=desenharColeta;desenharColeta=function(now,list){const r=_dc.apply(this,arguments);try{bichos130(list)}catch(e){}return r}}
/* de noite, lá dentro, eles dormem */
function sono130(L,pos,list,now){if(S.min<1140&&S.min>=360)return;L.forEach((o,k)=>{o.wait=Math.max(o.wait||0,500);o.tx=0;o.mov=false;o.moving=false;const[x,y]=pos(o);
  list.push({b:1e7,d:()=>{for(let i=0;i<2;i++){const t=(now/1700+k*.37+i*.5)%1;ctx.globalAlpha=1-t;ctx.fillStyle='#dfeaff';ctx.font='700 '+(5+t*3)+'px sans-serif';ctx.textAlign='center';ctx.fillText('z',x+5+t*6,y-16-t*11)}ctx.globalAlpha=1}})})}
{const _c=INTX.curral;INTX.curral=function(M,list,now){const r=_c.apply(this,arguments);try{sono130(RI,o=>[o.x,o.y],list,now)}catch(e){}return r}}
{const _g=INTX.galinheiro;INTX.galinheiro=function(M,list,now){const r=_g&&_g.apply(this,arguments);try{sono130(CI,o=>ciPos(o),list,now)}catch(e){}return r}}
window._m130=()=>({EMO130,CORRE130,CH,REB});
if(window.I18N&&I18N.en)Object.assign(I18N.en,{'Muuu!':'Moo!','Méééé!':'Maaa!','Béééé!':'Baaa!','Oinc!':'Oink!','Có có!':'Cluck!','Au au!':'Woof!','Miau~':'Meow~','Pra dentro!':'Get inside!','Hora de dormir':'Bedtime'});
