/* ===== v148 · GRÁFICOS 159: neblina viva, lua e estrelas na água, fogo de verdade, sol e luar pela janela ===== */
const semTeto159=()=>!MAP.interior&&!MAP.mina;
/* ---------- fase da lua: um ciclo por estação, cheia no meio dela ---------- */
const fase159=()=>{const d=((S.dia-1)%28+28)%28;return (d+.5)/28};/* 0 nova · .5 cheia · 1 nova */
const cheia159=()=>.5-.5*Math.cos(fase159()*Math.PI*2);
const noite159=()=>{const m=minuto157();return m<330?1:m<400?1-lim157((m-330)/50):lim157((m-1125)/85)};

/* ---------- 1. neblina: nasce na água, enche a mata, abre pra quem passa e queima com o sol ---------- */
const N159={v:0,t:0,mapa:null,tr:[],ux:0,uy:0,ut:0,buf:new Float32Array(48)};
const LUGAR159=m=>m===MATA?[1,.60]:m===SERRA?[.95,.48]:m===S?[.9,.30]:m===VILA?[.55,.16]:m===LIT?[.6,.12]:[.85,.42];
function alvoNeblina159(){if(!semTeto159())return 0;const m=minuto157(),h=HS(S.dia*7+3,S.est*5+1)%100/100,dia=S.flags&&S.flags.neblinaHoje?1.25:.55+h*.4,est=[.9,.72,1.1,1][S.est]||1;
  const man=lim157((m-300)/60)*lim157((575-m)/150),noi=lim157((m-1100)/110)*.42+(m<300?.42:0),umido=typeof W157!=='undefined'&&!S.chuva?W157.v*.22:0;
  return Math.min(1,(man*dia+noi*(.6+h*.6)+umido*(man>0||noi>0?1:.4))*est)*(S.chuva?.55:1)*(tempoRuim()&&!S.chuva?.4:1)}
function neblina159(U){const now=performance.now(),dt=Math.min(250,now-(N159.t||now)),novo=N159.mapa!==MAP||Math.abs(minuto157()-(N159.m||0))>25;N159.t=now;N159.m=minuto157();if(N159.mapa!==MAP){N159.mapa=MAP;N159.tr=[]}
  const a=R3&&QLV>0?alvoNeblina159():0;N159.v+=(a-N159.v)*(novo?1:Math.min(1,dt/1800));U.nev=0;if(N159.v<.02)return;
  /* rastro: o caminho fica aberto atrás de quem anda e fecha devagar */
  const T=N159.tr,d=Math.hypot(S.px-N159.ux,S.py-N159.uy);if(d>9){if(T.length&&d<60||!T.length)T.push([S.px,S.py-3,now]);N159.ux=S.px;N159.uy=S.py;if(T.length>7)T.shift()}while(T.length&&now-T[0][2]>5200)T.shift();
  const B=N159.buf;B.fill(0);let n=0;const poe=(x,y,r,f)=>{if(n<16){B[n*3]=x*AR-cxi;B[n*3+1]=y*AR-cyi;B[n*3+2]=f*r*AR;n++}};
  poe(S.px,S.py-5,27,1);for(const q of T)poe(q[0],q[1],21*(1-(now-q[2])/5200)+3,1);for(const p of GENTE158)if(n<15&&p.x>camX-20&&p.x<camX+VW+20&&p.y>camY-20&&p.y<camY+VH+20)poe(p.x,p.y-5,17,1);
  const L=LUGAR159(MAP);U.nev=N159.v;U.nevA=L[0];U.nevT=L[1];U.nevN=n;U.nevP=B;U.fog*=.3;
  /* cor: branca de manhã, rosada no primeiro sol, azul de luar à noite */
  const m=minuto157(),al=lim157((m-345)/35)*lim157((450-m)/50),b=U.fogC||[.86,.9,.96];U.nevC=[b[0]*(1+.10*al),b[1]*(1+.01*al),b[2]*(1-.07*al)].map(v=>Math.min(.97,v*1.03));/* de manhã a névoa é mais clara que a sombra em volta */const g=(U.nevC[0]+U.nevC[1]+U.nevC[2])/3,cl=lim157((m-330)/50)*lim157((620-m)/60);U.nevC=mix157(U.nevC,[.93+.03*al,.94-.02*al,.95-.07*al],.72*cl);if(cl<=0)U.nevC=mix157(U.nevC,[g*1.05,g*1.22,g*1.5],.6)}
{const _n=neblina;neblina=function(){if(R3&&QLV>0&&N159.v>.02)return;return _n.apply(this,arguments)}}

/* ---------- 2. lua e estrelas na água ---------- */
const LUA159={x:0,y:0,on:0,mapa:null,t:0,alvo:null};
function fundo159(x,y){const G=MAP.g,w=MAP.W||MW,h=MAP.H||MH;let s=0;for(let dy=-2;dy<=3;dy++)for(let dx=-2;dx<=2;dx++){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=w||Y>=h)continue;const g=G[idx(X,Y)];if(g==='w'||g==='q')s++}return s}
function acha159(){const x0=Math.max(1,Math.floor(camX/TS)+2),x1=Math.min((MAP.W||MW)-2,Math.floor((camX+VW)/TS)-2),y0=Math.max(1,Math.floor(camY/TS)+2),y1=Math.min((MAP.H||MH)-2,Math.floor((camY+VH)/TS)-3);let b=null,bs=-1e9;
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){if(MAP.g[idx(x,y)]!=='w'||(MAP.o[idx(x,y)]&&MAP.o[idx(x,y)]!=='-'))continue;const f=fundo159(x,y);if(f<13)continue;const a=LUA159.alvo,q=f*2.2-Math.hypot(x*TS-S.px,(y*TS-S.py)*1.2)/26+(a&&Math.hypot(a[0]-x*TS-8,a[1]-y*TS-8)<40?12:0);if(q>bs){bs=q;b=[x*TS+8,y*TS+8]}}return b}
function lua159(U){U.noite=0;U.lua=null;if(!semTeto159()||S.chuva||!R3||QLV<1)return;const n=noite159();if(n<=.02||!AGUA145)return;U.noite=n*(tempoRuim()?.3:1)*(S.est===3?.8:1);
  const L=LUA159,now=performance.now(),dt=Math.min(200,now-(L.ta||now));L.ta=now;if(L.mapa!==MAP){L.mapa=MAP;L.on=0;L.alvo=null;L.t=0}
  if(now-L.t>700){L.t=now;const a=acha159();if(a&&(!L.alvo||Math.hypot(a[0]-L.alvo[0],a[1]-L.alvo[1])>6)){if(!L.alvo||L.on<.03){L.alvo=a;L.x=a[0];L.y=a[1]}else L.troca=a}else if(!a)L.troca=[0,0,1];else L.troca=null}
  /* a lua nunca escorrega pelo barranco: apaga de um lago e acende no outro */
  L.on+=((L.troca||!L.alvo?0:1)-L.on)*Math.min(1,dt/420);if(L.troca&&L.on<.03){L.alvo=L.troca[2]?null:L.troca;if(L.alvo){L.x=L.alvo[0];L.y=L.alvo[1]}L.troca=null}
  if(!L.alvo||L.on<.02)return;const cx=camX+VW/2,cy=camY+VH/2,px=lim157((cx-L.x)*.10,-7,7),py=lim157((cy-L.y)*.10,-5,5),c=cheia159();
  U.lua=[(L.x+px)*AR,(L.y+py)*AR,25,L.on*(.34+.66*c)];U.fase=fase159()}

/* ---------- 3. fogo: a chama é simulada ponto a ponto, então nunca se repete ---------- */
const PAL159=(()=>{const C=[[0,0,0,0],[70,16,10,150],[128,26,12,220],[186,42,16,255],[226,72,22,255],[246,112,30,255],[255,152,44,255],[255,190,70,255],[255,222,118,255],[255,244,190,255],[255,252,232,255]],P=[];for(let i=0;i<=40;i++){P.push(C[Math.round(i/40*(C.length-1))])}return P})();
const FOGOS159={};
function chama159(tipo){let F=FOGOS159[tipo];if(!F){const[w,h,fr]=tipo==='grande'?[30,46,1.02]:tipo==='media'?[24,30,1.55]:[24,18,2.5];F=FOGOS159[tipo]={w,h,fr,b:new Float32Array(w*h),n:new Float32Array(w*h),t:0};F.c=document.createElement('canvas');F.c.width=w;F.c.height=h;F.g=F.c.getContext('2d');F.im=F.g.createImageData(w,h);for(let k=0;k<70;k++)passo159(F,k*55);pinta159(F)}
  const now=performance.now();if(now-F.t>52){F.t=now;passo159(F,now);pinta159(F)}return F.c}
function passo159(F,now){const{w,h,b,n}=F,t=now/1000,lg=.5+.06*Math.sin(t*2.3)+.04*Math.sin(t*5.1);
  for(let x=0;x<w;x++){const u=Math.abs((x+.5)/w*2-1),v=u<lg+.24?40*Math.min(1,(lg+.30-u)/.20)*(.78+Math.random()*.22):0;b[(h-1)*w+x]=Math.max(0,Math.min(40,v))}
  const sop=Math.sin(t*1.7)*.35+Math.sin(t*3.9+1)*.25;
  for(let y=0;y<h-1;y++)for(let x=0;x<w;x++){const u=(x+.5)/w*2-1,r=Math.random(),dx=(r<.28?-1:r>.72?1:0)+(Math.random()<Math.abs(sop)*.35?Math.sign(sop):0),X=x+dx,A=X<0||X>=w?0:b[(y+1)*w+X],B2=b[(y+1)*w+x];
    n[y*w+x]=Math.max(0,A*.72+B2*.28-Math.random()*F.fr*1.5-F.fr*(.12+u*u*1.5*(1-y/h*.6)))}
  for(let i=0;i<(h-1)*w;i++)b[i]=n[i]}
function pinta159(F){const D_=F.im.data,b=F.b;for(let i=0;i<b.length;i++){const c=PAL159[Math.max(0,Math.min(40,b[i]|0))];D_[i*4]=c[0];D_[i*4+1]=c[1];D_[i*4+2]=c[2];D_[i*4+3]=c[3]}F.g.putImageData(F.im,0,0)}
/* x,y: base do fogo; w,h em unidades do mundo */
const CALOR159=[];let CALORN159=[];
function queima159(x,y,w,h,tipo,now,o){o=o||{};const c=chama159(tipo),sm=ctx.imageSmoothingEnabled;ctx.imageSmoothingEnabled=false;ctx.drawImage(c,x-w/2,y-h,w,h);ctx.imageSmoothingEnabled=sm;
  const ga=ectx.globalAlpha;ectx.globalAlpha=.42;ectx.drawImage(c,x-w/2,y-h,w,h);ectx.globalAlpha=ga;
  /* brasas: cada uma sobe rodopiando, esfria e apaga */
  const nb=o.brasas==null?9:o.brasas,alt=o.alt||h*2.3;for(let k=0;k<nb;k++){const s=k*1.713+x*.37,vel=.00020+((k*37)%11)*.000019,q=(now*vel+s)%1,ci=Math.floor(now*vel+s),j=Math.sin(ci*12.9+k*7.7)*.5,X=x+j*w*.5+Math.sin(q*7+s*3)*(1.2+q*4.5)+q*q*3*Math.sin(now/2300),Y=y-h*.35-q*alt*(.62+.38*Math.abs(j*2)),a=(1-q)*Math.min(1,q*9)*(.65+.35*Math.sin(now/70+k*3));
    if(a<=.02)continue;const z=q<.45?.75:.5;ectx.fillStyle=q<.35?cA('rgba(255,226,140,',a):q<.7?cA('rgba(255,156,60,',a):cA('rgba(232,84,34,',a);ectx.fillRect(Math.round((x+(X-x))*4)/4,Math.round(Y*4)/4,z,z)}
  if(o.fumaca)for(let k=0;k<4;k++){const q=(now/3600+k/4)%1,X=x+Math.sin(q*4+k*2)*2.5+q*5*Math.sin(now/5200),Y=y-h*.9-q*alt*.8,r=1.4+q*4;ctx.fillStyle=cA('rgba(96,90,96,',.17*(1-q)*Math.min(1,q*5));ctx.beginPath();ctx.ellipse(X,Y,r,r*.8,0,0,7);ctx.fill()}
  if(o.calor!==0)CALORN159.push([x,y-h*.55,w*.62,h*(o.calor||1.9)])}
{const _f=fogueira;fogueira=function(now){if(!R3)return _f.apply(this,arguments);const X=FOGO[0]*TS+8,Y=FOGO[1]*TS+12;
  ctx.fillStyle='rgba(20,10,4,.35)';ctx.beginPath();ctx.ellipse(X,Y,9,3,0,0,7);ctx.fill();
  const pedra=q=>{const sx=X+Math.cos(q)*8,sy=Y-1+Math.sin(q)*2.8;ctx.fillStyle='#4c4a52';ctx.beginPath();ctx.ellipse(sx,sy,2,1.45,0,0,7);ctx.fill();ctx.fillStyle=Math.sin(q)>0?'#7a7a82':'#a8704c';ctx.beginPath();ctx.ellipse(sx-.1,sy-.3,1.6,1,0,0,7);ctx.fill();ctx.fillStyle=Math.sin(q)>0?'#9a9aa2':'#ffb070';fr(sx-1,sy-1,1.2,.5)};
  for(let a=0;a<12;a++){const q=a/12*Math.PI*2;if(Math.sin(q)<=0)pedra(q)}
  ctx.fillStyle='#24140c';ctx.beginPath();ctx.ellipse(X,Y-1,6.4,2.2,0,0,7);ctx.fill();const pul=.5+.5*Math.sin(now/420);for(let k=0;k<9;k++){const a=k*2.4,r=1+(k%4)*1.35;ctx.fillStyle=(k+(now/600|0))%3?'#e8501e':'#ffb04a';fr(X+Math.cos(a)*r,Y-1.2+Math.sin(a)*r*.33,1,.5);ectx.fillStyle=cA('rgba(255,110,40,',.25+.3*pul);ectx.fillRect(X+Math.cos(a)*r,Y-1.2+Math.sin(a)*r*.33,1,.5)}
  const tora=(a,c)=>{ctx.save();ctx.translate(X,Y-2);ctx.rotate(a);ctx.fillStyle='#20120a';ctx.fillRect(-7.2,-1.5,14.4,3);ctx.fillStyle=c;ctx.fillRect(-7,-1.2,14,2.4);ctx.fillStyle='#1c0e08';ctx.fillRect(-3,-1.2,6,2.4);ctx.fillStyle='#ff7a2a';ctx.fillRect(-2.2,-.9,1.2,.6);ctx.fillRect(.6,.1,1.5,.6);ctx.fillStyle='#c8a070';ctx.fillRect(-7,-1.2,1,2.4);ctx.restore()};
  tora(.35,'#5a3418');tora(-.35,'#6a4426');queima159(X,Y-1.6,13,22,'grande',now,{brasas:16,alt:46,fumaca:1});for(let a=0;a<12;a++){const q=a/12*Math.PI*2;if(Math.sin(q)>0)pedra(q)}}}
{const _dc=desenharColeta;desenharColeta=function(now,list){const r=_dc.apply(this,arguments);if(R3&&semTeto159()){
  if(MAP===VILA&&braseiro()){const X=BRAS[0]*TS,Y=BRAS[1]*TS;list.push({b:Y+.1,d:()=>queima159(X,Y-7.4,10,12,'media',now,{brasas:9,alt:30})})}
  if(MAP===LIT&&luau()){const X=20.3*TS,Y=37.2*TS;list.push({b:Y+.1,d:()=>queima159(X,Y+.4,12,19,'grande',now,{brasas:14,alt:44,fumaca:1})})}}return r}}
/* a luz do fogo respira: muda de força, de tamanho e balança de lugar */
{const _l=lightsList;lightsList=function(){const L=_l.apply(this,arguments);const t=performance.now()/1000;for(const l of L){const c=l[4];if(!c||c[0]<1.25||c[2]>.37)continue;const s=l[0]*.013+l[1]*.007,a=Math.sin(t*7.3+s)*.5+Math.sin(t*12.7+s*2)*.3+Math.sin(t*3.1+s)*.4;l[0]+=Math.sin(t*5.3+s)*2.2*AR/2;l[1]+=a*1.1*AR/2;l[2]*=1.06+a*.045;l[3]*=1.02+a*.10}return L}}

/* ---------- 4. sol e luar pela janela ---------- */
const JAN159={tela:null,k:''};
/* onde a luz cai: de manhã de um lado, ao meio-dia curta, à tarde do outro */
function facho159(){const m=minuto157();if(S.min>=330&&S.min<1140){const f=diaF();if(f<=0)return null;const h=lim157((m-745)/345,-1,1),b=Math.abs(h),q=lim157((b-.45)/.5),cor=h<0?mix157([255,240,208],[255,204,150],q):mix157([255,240,208],[255,170,96],q);
    if(S.chuva)return{sk:h*.35,len:26,ini:2,f:.20*f/.55,cor:[196,214,232],dia:1,difusa:1};return{sk:h*1.15,len:22+b*b*24+(S.est===3?8:0),ini:3+b*4,f:(.62+.3*q)*Math.min(1,lim157((m-350)/45)*lim157((1140-m)/50))*(tempoRuim()?.45:1),cor,dia:1}}
  if(S.chuva||tempoRuim())return null;let t=m<420?m+1440:m;const h=lim157((t-1480)/300,-1,1),f=lim157((t-1175)/70)*lim157((1790-t)/40)*(.22+.78*cheia159());return f<=.02?null:{sk:h*1.0,len:30+Math.abs(h)*12,ini:4,f:f*.62,cor:[150,184,255],dia:0}}
/* o desenho da luz no chão: quatro vidros, a cruz da janela e a beirada em pontinhos */
function vidro159(F){const k=[F.sk.toFixed(2),F.len|0,F.difusa||0,F.cor.map(v=>v>>3)].join();if(JAN159.k===k)return JAN159;const q=2,H=Math.ceil((F.len+2)*q),L=Math.ceil((14+Math.abs(F.sk)*(F.len+F.ini)+4)*q),c=JAN159.tela||(JAN159.tela=document.createElement('canvas'));c.width=L;c.height=H;const g=c.getContext('2d'),im=g.createImageData(L,H),D_=im.data,B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],ox=(F.sk<0?Math.abs(F.sk)*(F.len+F.ini):0)*q+4;
  for(let y=0;y<H;y++)for(let x=0;x<L;x++){const v=y/(F.len*q),u=(x-ox-F.sk*(y+F.ini*q))/(10*q);if(u<-.06||u>1.06||v>1)continue;let a=1;const bo=Math.min(u+.03,1.03-u)*10,pt=Math.min(v,1-v)*F.len;a*=lim157(bo/(.5+v*1.2))*lim157(pt/1.4);if(!F.difusa){const cr=Math.min(Math.abs(u-.5)*10/(.55+v*.35),Math.abs(v-.5)*F.len/(.9+F.len*.012));a*=lim157(cr*1.6-.55)}a*=1-v*.42;a=Math.floor(a*8+(B[(y&3)*4+(x&3)]+.5)/16)/8;if(a<=0)continue;const i=(y*L+x)*4;D_[i]=F.cor[0];D_[i+1]=F.cor[1];D_[i+2]=F.cor[2];D_[i+3]=a*255}
  g.putImageData(im,0,0);JAN159.k=k;JAN159.ox=ox/q;JAN159.w=L/q;JAN159.h=H/q;return JAN159}
/* chão: a luz pousa antes dos móveis; ar: o facho com a poeira passa por cima de tudo */
window.janela159=function(M,ox,oy,W,H,fase,now){const F=facho159();if(!F)return true;const J=M.R.jan;if(!J.length)return true;const V=vidro159(F);
  if(fase===0){ctx.save();ectx.save();try{for(const G of[ctx,ectx]){G.beginPath();G.rect(ox,oy,W,H);G.clip();G.imageSmoothingEnabled=false}ctx.globalCompositeOperation='overlay';ctx.globalAlpha=Math.min(1,F.f*(F.dia?.85:.5));for(const j of J)ctx.drawImage(V.tela,ox+j*TS+3-V.ox,oy+F.ini,V.w,V.h);
      ectx.globalAlpha=F.f*(F.dia?.17:.22);for(const j of J)ectx.drawImage(V.tela,ox+j*TS+3-V.ox,oy+F.ini,V.w,V.h)}finally{ctx.restore();ectx.restore()}return true}
  if(F.difusa)return true;const G=ectx,y0=oy-2*TS+9,y1=oy+F.ini+F.len*.86,c=F.cor.map(v=>v|0).join();G.save();try{G.beginPath();G.rect(ox,oy-2*TS+2,W,H+2*TS-2);G.clip();
    for(const j of J){const x=ox+j*TS+3,sk=F.sk*(F.ini+F.len*.86),g=G.createLinearGradient(0,y0,0,y1);g.addColorStop(0,cA('rgba('+c+',',(F.dia?.20:.14)*F.f));g.addColorStop(.45,cA('rgba('+c+',',(F.dia?.10:.07)*F.f));g.addColorStop(1,`rgba(${c},0)`);
      G.fillStyle=g;for(const[a,b]of[[0,10],[.6,4.4],[5.6,9.4]]){G.beginPath();G.moveTo(x+a,y0);G.lineTo(x+b,y0);G.lineTo(x+b+sk,y1);G.lineTo(x+a+sk,y1);G.closePath();G.fill()}
      for(let k=0;k<11;k++){const s=k*2.17+j*3.1,v=((s*.137+now*.000011*(1+k%3))%1),u=.5+.46*Math.sin(now*.00016*(1+k%4*.3)+s*4),p=Math.sin(v*Math.PI)*(.45+.55*Math.sin(now*.0011+s*5));if(p<=0)continue;const Y=y1-v*(y1-y0),X=x+u*10+sk*((Y-y0)/(y1-y0));G.fillStyle=`rgba(${F.dia?'255,244,214':'206,222,255'},${p*F.f*.85})`;G.fillRect(Math.round(X*4)/4,Math.round(Y*4)/4,.5,.5)}}
  }finally{G.restore()}return true};
/* a claridade que o chão devolve pro cômodo */
{const _l=luzesInt;luzesInt=function(){const L=_l.apply(this,arguments);try{const M=MAP,F=facho159();if(F&&M.R.jan)for(const j of M.R.jan)if(L.length<20)L.push([((M.ox+j)*TS+8+F.sk*(F.ini+F.len*.5))*AR,(M.oy*TS+F.ini+F.len*.5)*AR,(F.dia?58:46)*AR,F.f*(F.dia?.26:.40),F.cor.map(v=>v/225)])}catch(e){}return L}}
/* fogo dentro de casa: chama viva, brasas e a sombra de quem está na frente dançando no chão */
const DENTRO159={lareira:[7.5,8.5,'media',6],fogao:[5.6,4.6,'baixa',3],forja:[10,9,'media',9]};
window.fogoInt159=function(M,ox,oy,now,list){for(const m of M.mov){const q=DENTRO159[m.id];if(!q)continue;const d=MOV[m.id];if(!d.emit)continue;const[ex,ey,ew,eh]=d.emit,s=sprMov(m.id),X=ox+m.x*TS+(ex+ew/2)/2,Y=oy+(m.y+d.h)*TS-s.height/AR+(ey+eh)/2;list.push({b:oy+(m.y+d.h)*TS-.95,d:()=>queima159(X,Y-(m.id==='fogao'?0:.6),q[0],q[1],q[2],now,{brasas:q[3],alt:15,calor:m.id==='fogao'?0:1.3})})}};
{const _p=desenharPetInt;window.desenharPetInt=desenharPetInt=function(now,list){if(R3&&MAP.interior)try{fogoInt159(MAP,MAP.ox*TS,MAP.oy*TS,now,list)}catch(e){avisoFalha('fogo159: '+e.message)}if(R3&&QLV>0&&MAP.interior)list.push({b:-1e6,d:()=>{try{sombraInt159(now)}catch(e){avisoFalha('fogo159: '+e.message)}}});return _p.apply(this,arguments)}}
function sombraInt159(now){const M=MAP,F=[];for(const m of M.mov){const d=MOV[m.id];if(!d||!d.luz||d.luz[2][0]<1.2)continue;const t=now/1000,s=m.x*1.7;F.push([(M.ox+m.x+d.w/2)*TS+Math.sin(t*5.3+s)*1.3,(M.oy+m.y+d.h)*TS-5+Math.sin(t*7.1+s)*.8,d.luz[0]*.85])}const k=S.min>=1080||S.min<390?1:.4,J=facho159(),jan=J&&!J.difusa?J:null;if(!F.length&&!jan)return;
  ctx.save();ctx.beginPath();ctx.rect(M.ox*TS,M.oy*TS,M.w*TS,M.h*TS);ctx.clip();const sm=ctx.imageSmoothingEnabled;ctx.imageSmoothingEnabled=true;try{const g=[{x:S.px,y:S.py,im:quadroEu158(now),fl:false}].concat(GENTE158.slice(0,6));for(const p of g){if(!p.im)continue;/* quem fica no facho da janela corta a luz */if(jan){const v=p.y-M.oy*TS;if(v>jan.ini-2&&v<jan.ini+jan.len)for(const j of M.R.jan){const d=Math.abs(p.x-((M.ox+j)*TS+8+jan.sk*v));if(d<8){const c0=ctx,q=(1-d/8*.6);/* apaga o brilho do chão dentro da sombra */ctx=ectx;ectx.save();try{ectx.globalCompositeOperation='destination-out';joga158(p.im,24,32,30.5,p.fl,p.x,p.y,p.x-jan.sk*30,p.y-30*.62,.95*q,.8)}finally{ectx.restore();ctx=c0}
        joga158(p.im,24,32,30.5,p.fl,p.x,p.y,p.x-jan.sk*30,p.y-30*.62,Math.min(.62,jan.f*.75)*q,.8);break}}}let b=null,bk=0;for(const l of F){const D=Math.hypot(p.x-l[0],(p.y-l[1])/.8);if(D<6||D>l[2])continue;const a=Math.pow(1-D/l[2],.7);if(a>bk){bk=a;b=l}}if(b)joga158(p.im,24,32,30.5,p.fl,p.x,p.y,b[0],b[1],Math.min(.6,bk*.85*k))}}
  finally{ctx.setTransform(AR,0,0,AR,-cxi,-cyi);ctx.restore();ctx.imageSmoothingEnabled=sm;ctx.globalAlpha=1}}

/* ---------- 5. os efeitos conversam entre si ---------- */
/* a sombra dança junto com a chama */
{const _f=fontes158;fontes158=function(){const F=_f.apply(this,arguments);if(!MAP.mina){const t=performance.now()/1000;for(const l of F)if(l[2]!==76){const s=l[0]*.05;l[0]+=Math.sin(t*5.3+s)*1.5+Math.sin(t*11.1)*.5;l[1]+=Math.sin(t*7.1+s)*.9;l[3]*=1+Math.sin(t*9.7+s)*.08}}return F}}
/* névoa deixa o facho do poste, da janela e do sol mais cheio */
{const _a=ar157;ar157=function(){return _a.apply(this,arguments)+(semTeto159()?N159.v*.13:0)}}
{const _r=raios158;raios158=function(now){const f=SOL158.f;SOL158.f=f*(1+N159.v*.55);try{return _r.apply(this,arguments)}finally{SOL158.f=f}}}

/* ---------- entrega tudo pra placa de vídeo ---------- */
const CB159=new Float32Array(16);
{const _t=tempoU;tempoU=function(U){_t.apply(this,arguments);try{neblina159(U)}catch(e){U.nev=0;avisoFalha('neblina159: '+e.message)}try{lua159(U)}catch(e){U.noite=0;U.lua=null;avisoFalha('lua159: '+e.message)}
  CB159.fill(0);const n=QLV>0?Math.min(4,CALORN159.length):0;for(let i=0;i<n;i++){const c=CALORN159[i];CB159[i*4]=c[0]*AR-cxi;CB159[i*4+1]=c[1]*AR-cyi;CB159[i*4+2]=c[2]*AR;CB159[i*4+3]=c[3]*AR}U.calN=n;U.cal=CB159;CALORN159.length=0}}

