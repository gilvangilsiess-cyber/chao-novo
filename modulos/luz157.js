/* ===== v146 · GRÁFICOS 157: cor de cinema, chão molhado com reflexo, feixes de luz e respingos =====
   As contas pesadas ficam na placa de vídeo (FS_LIT e FS_FINAL); aqui só se decide cor, lugar e força. */
const lim157=(v,a=0,b=1)=>v<a?a:v>b?b:v,mix157=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
const nivel157=()=>R3&&QLV>1?2:1;
/* ---------- 1. cor: sombra e luz têm tons próprios em cada hora, estação e tempo ---------- */
/* minuto, tom das sombras, tom das luzes, saturação, contraste */
const COR157=[[0,[.90,.98,1.18],[1.07,1.0,.92],.88,1.0],[300,[.92,.97,1.12],[1.06,.99,.95],.82,1.0],[350,[.97,.92,1.10],[1.07,.97,.99],.94,1.0],[400,[.99,.96,1.06],[1.07,1.0,.95],1.0,1.02],
  [500,[.95,1.0,1.06],[1.04,1.02,.96],1.03,1.03],[720,[.94,.99,1.07],[1.03,1.01,.97],1.03,1.04],[900,[.96,.98,1.05],[1.04,1.01,.95],1.01,1.04],[1010,[.97,.94,1.08],[1.03,1.01,.93],.92,1.03],
  [1070,[.95,.91,1.14],[1.04,1.0,.93],.88,1.02],[1120,[.92,.90,1.17],[1.08,.97,.97],.90,1.0],[1170,[.90,.94,1.16],[1.08,.99,.94],.84,1.0],[1230,[.90,.98,1.18],[1.07,1.0,.92],.88,1.0],[1600,[.90,.98,1.18],[1.07,1.0,.92],.88,1.0]];
const EST157=[[[1,1.01,1],[1.02,1.0,1.0],1.02],[[1.0,1.01,.98],[1.02,1.01,.97],1.04],[[1.01,.97,1.02],[1.02,.99,.96],.97],[[.94,.99,1.08],[.98,1.0,1.02],.92]];
const GR157={sh:[1,1,1],hi:[1,1,1],sat:1,con:1,amb:null,mapa:null,t:0,ch:0};
function minuto157(){return S.min+Math.min(10,tAcc/(7000*DIAK)*10)}
function grade157(U){const now=performance.now(),dt=Math.min(200,now-(GR157.t||now)),novo=GR157.mapa!==MAP||Math.abs(minuto157()-(GR157.m||0))>25;GR157.t=now;GR157.mapa=MAP;GR157.m=minuto157();
  let sh,hi,sat=1,con=1;
  if(MAP.mina){sh=[.86,.92,1.16];hi=[1.07,1.0,.90]}
  else{const m=minuto157();let a=COR157[0],b=COR157[COR157.length-1];for(let k=0;k<COR157.length-1;k++)if(m>=COR157[k][0]&&m<COR157[k+1][0]){a=COR157[k];b=COR157[k+1];break}
    const k=lim157((m-a[0])/((b[0]-a[0])||1));sh=mix157(a[1],b[1],k);hi=mix157(a[2],b[2],k);sat=a[3]+(b[3]-a[3])*k;con=a[4]+(b[4]-a[4])*k;
    if(MAP.interior){sh=mix157([1,1,1],sh,.55);hi=mix157([1,1,1],hi,.6);sat=1+(sat-1)*.5;con=1+(con-1)*.5}
    else{const e=EST157[S.est]||EST157[0];sh=sh.map((v,i)=>v*e[0][i]);hi=hi.map((v,i)=>v*e[1][i]);sat*=e[2];if(MAP===S){const ou=lim157((m-930)/90)*lim157((1140-m)/60);sat*=1-.15*ou}
      GR157.ch+=((S.chuva?1:0)-GR157.ch)*(novo?1:Math.min(1,dt/3000));if(GR157.ch>.01){sh=mix157(sh,[sh[0]*.93,sh[1]*1.0,sh[2]*1.07],GR157.ch);hi=mix157(hi,[hi[0]*.98,hi[1]*1.0,hi[2]*1.04],GR157.ch)}}}
  const q=novo?1:Math.min(1,dt/900);GR157.sh=mix157(GR157.sh,sh,q);GR157.hi=mix157(GR157.hi,hi,q);GR157.sat+=(sat-GR157.sat)*q;GR157.con+=(con-GR157.con)*q;
  U.sh=GR157.sh;U.hi=GR157.hi;U.sat*=GR157.sat;U.con*=GR157.con;
  /* a luz do dia muda aos poucos, sem degrau a cada 10 minutos; e a noite ganha um azul de luar em vez de breu */
  if(!MAP.interior&&!MAP.mina){const nt=lim157((S.min-1130)/90)+lim157((360-S.min)/60);if(nt>0)U.amb=U.amb.map((v,i)=>v*(1+([.46,.48,.24][i]+(S.chuva?.16:0))*Math.min(1,nt)));
    /* fim de tarde: dourado, sem deixar as pessoas cor de tijolo */const ou=lim157((S.min-920)/80)*lim157((1140-S.min)/60);if(ou>0)U.amb=mix157(U.amb,[1.07,.95,.80].map(v=>v*Math.min(1,(U.amb[0]+U.amb[1]+U.amb[2])/2.6)),.72*ou)}
  GR157.amb=GR157.amb&&!novo?mix157(GR157.amb,U.amb,Math.min(1,dt/1400)):U.amb.slice();U.amb=GR157.amb;
  const L=lim157((U.amb[0]+U.amb[1]+U.amb[2])/3,.12,1);U.fogC=[.86,.90,.96].map((v,i)=>Math.min(.95,v*(.25*L+.75*Math.min(1,U.amb[i]))));
  if(!MAP.interior&&!MAP.mina&&!S.chuva&&S.est!==3){const am=lim157((S.min-370)/40)*lim157((520-S.min)/70);U.rays=Math.max(U.rays,am*.55)}}
{const _tu=tempoU;tempoU=function(U){_tu.apply(this,arguments);try{grade157(U);molhado157(U)}catch(e){U.wet=0;avisoFalha('luz157: '+e.message)}}}

/* ---------- 2. chão molhado: poças que crescem com a chuva e secam depois ---------- */
const W157={v:0,t:0,g:null,mapa:null,vis:[],ini:false};
const SIG157='rgb(28,66,84)',PW157=60,PH157=28;
const PO157=new Map();
function poca157(forma,nv){const k=forma+'|'+nv;if(PO157.has(k))return PO157.get(k);
  const W=PW157*AR,H=PH157*AR,c=document.createElement('canvas'),m=document.createElement('canvas');c.width=W;c.height=H;m.width=W>>1;m.height=H>>1;
  const g=c.getContext('2d'),mg=m.getContext('2d'),im=g.createImageData(W,H),mi=mg.createImageData(W>>1,H>>1),D_=im.data,M_=mi.data;
  let sd=forma*977+13;const r=()=>(sd=(sd*16807)%2147483647)/2147483647,B=[];const n=3+(r()*3|0);for(let i=0;i<n;i++)B.push([W*(.5+(i/(n-1)-.5)*.62+(r()-.5)*.1),H*(.5+(r()-.5)*.34),W*(.10+r()*.09),H*(.17+r()*.13)]);
  const ph=r()*9,corte=1.72-nv*.17,F=new Float32Array(W*H);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const X=(x>>1)*2,Y=(y>>1)*2;let s=0;for(const b of B){const dx=(X-b[0])/b[2],dy=(Y-b[1])/b[3];s+=1/(.35+dx*dx+dy*dy)}s+=Math.sin(X*.11+Y*.09+ph)*.12+Math.sin(Y*.23-X*.07+ph*2)*.11+Math.sin(X*.31+ph*3)*.05;const bd=Math.min(x,W-1-x,(y)*1.6,(H-1-y)*1.6);if(bd<10)s*=bd/10;F[y*W+x]=s}
  let x0=W,x1=0,y0=H,y1=0;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const s=F[y*W+x],i=(y*W+x)*4;if(s>=corte){const cima=y<4||F[(y-4)*W+x]<corte,baixo=y>H-5||F[(y+4)*W+x]<corte;
      if(cima){D_[i]=30;D_[i+1]=26;D_[i+2]=26;D_[i+3]=150}else if(baixo&&F[Math.min(H-1,y+2)*W+x]<corte){D_[i]=176;D_[i+1]=196;D_[i+2]=206;D_[i+3]=84}
      else{D_[i]=28;D_[i+1]=66;D_[i+2]=84;D_[i+3]=255;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
      if(!cima){const j=((y>>1)*(W>>1)+(x>>1))*4;M_[j]=0;M_[j+1]=255;M_[j+2]=0;M_[j+3]=255}}
    else if(s>corte*.62){const a=(s-corte*.62)/(corte*.38);D_[i]=34;D_[i+1]=24;D_[i+2]=20;D_[i+3]=Math.round(a*4)/4*74}}
  g.putImageData(im,0,0);mg.putImageData(mi,0,0);const q={c,m,x0:x0/AR,x1:x1/AR,y0:y0/AR,y1:y1/AR,vazia:x1<=x0};PO157.set(k,q);return q}
const CHAO157=new Set(['g','p','c','h','d']);
function serve157(x,y){if(x<1||y<1||x>=(MAP.W||MW)-1||y>=(MAP.H||MH)-1)return false;const i=idx(x,y);return CHAO157.has(MAP.g[i])&&!MAP.o[i]&&!(MAP.crops&&MAP.crops[i])&&!buildingAt(x,y)}
/* cada quadradinho de 5x4 do mapa pode ter uma poça, sempre no mesmo lugar */
function lugar157(cx,cy){const h=HS(cx*3+7,cy*5+11),rua=t=>t==='c'||t==='p';for(let k=0;k<5;k++){const x=cx*5+1+((h>>(k*3))%4),y=cy*4+1+((h>>(k*2+4))%3);
    if(!serve157(x,y)||!serve157(x-1,y)||!serve157(x+1,y))continue;const g=MAP.g[idx(x,y)];if((h>>9)%100>=(rua(g)?66:34))return null;
    const livre=serve157(x,y+1)&&serve157(x+1,y+1)&&serve157(x-1,y+1);return{x:x*TS+8,y:y*TS+(livre?13:8),f:(h>>5)%7,mx:livre?4:2,lim:.08+((h>>13)%40)/100}}return null}
function atualiza157(now){const dt=Math.min(1000,now-(W157.t||now));W157.t=now;
  if(!W157.ini){W157.ini=true;W157.v=S.chuva&&S.est!==3?lim157((S.min-360)/90,.25,1):0}
  if(!paused())W157.v=S.est===3?0:S.chuva?Math.min(1,W157.v+dt/34000):Math.max(0,W157.v-dt/95000)}
function pocas157(now,list){atualiza157(now);W157.vis.length=0;if(W157.v<=.02||MAP.interior||MAP.mina||typeof isoOn==='function'&&isoOn())return;
  if(!W157.g||W157.mapa!==MAP||now-W157.gt>1500){W157.g=new Map();W157.mapa=MAP;W157.gt=now}
  const x0=Math.floor((camX-32)/(5*TS)),x1=Math.floor((camX+VW+32)/(5*TS)),y0=Math.floor((camY-20)/(4*TS)),y1=Math.floor((camY+VH+20)/(4*TS));
  const poe=(k,L)=>{if(!L)return;
    const nv=Math.min(L.mx,Math.floor((W157.v-L.lim)/(1-L.lim)*6));if(nv<0)return;const q=poca157(L.f,Math.max(0,nv));if(q.vazia)return;const X=Math.round((L.x-PW157/2)*AR)/AR,Y=Math.round((L.y-PH157/2)*AR)/AR;
    if(X>camX+VW+4||X+PW157<camX-4||Y>camY+VH+4||Y+PH157<camY-4)return;W157.vis.push({x0:X+q.x0,x1:X+q.x1,y0:Y+q.y0,y1:Y+q.y1,X,Y,q})};
  /* aos pés de cada poste junta água: é onde a luz mais bonita se reflete */
  const ocup=new Set();for(const[x,y]of postesVisiveis()){const k='L'+x+','+y;let L=W157.g.get(k);if(L===undefined){const h=HS(x,y);L=serve157(x,y+1)&&serve157(x-1,y+1)&&serve157(x+1,y+1)?{x:x*TS+8+(h%5)-2,y:(y+1)*TS+9,f:h%7,mx:3,lim:.06}:null;W157.g.set(k,L)}if(L){ocup.add(Math.floor((x-1)/5)+Math.floor((y)/4)*1000);poe(k,L)}}
  for(let cy=Math.max(0,y0);cy<=y1;cy++)for(let cx=Math.max(0,x0);cx<=x1;cx++){const k=cx+cy*1000;if(ocup.has(k))continue;let L=W157.g.get(k);if(L===undefined){L=lugar157(cx,cy);W157.g.set(k,L)}poe(k,L)}
  if(W157.vis.length)list.push({b:-3.9e5,d:()=>{for(const p of W157.vis){ctx.drawImage(p.q.c,p.X,p.Y,PW157,PH157);mctx.drawImage(p.q.m,p.X,p.Y,PW157,PH157)}aneis157(now)}})}
/* quem aparece no espelho d'água: pessoas, bichos, postes, árvores e casas por perto */
function refletidos157(){const R_=[],V=W157.vis;if(!V.length)return R_;
  const cabe=(x,yb,hw,h)=>{for(const p of V)if(x+hw>p.x0&&x-hw<p.x1&&yb>p.y0-h&&yb<p.y1)return true;return false},add=(x,yb,hw,h,pr)=>{if(cabe(x,yb,hw,h))R_.push([x,yb,hw,h,pr])};
  add(S.px,S.py,8,26*DK,9);
  if(MAP===VILA)for(const n of NPCS){const st=NST[n.id];if(st&&!st.inside)add(st.x,st.y,8,26*DK,7)}
  const feito=new Set();for(const p of V){const a=Math.floor((p.x0-14)/TS),b=Math.floor((p.x1+14)/TS),c=Math.floor(p.y0/TS)-2,d=Math.floor(p.y1/TS);
    for(let y=Math.max(0,c);y<=d;y++)for(let x=Math.max(0,a);x<=b;x++){const i=idx(x,y);if(feito.has(i))continue;feito.add(i);const o=MAP.o[i];if(o==='L')add(x*TS+8,y*TS+16,5,32,6);else if(o==='T'||o==='F'||o==='G')add(x*TS+8,y*TS+16,20,54,4);else if(o==='R'||o==='O'||o==='B'||o==='P'||o==='f')add(x*TS+8,y*TS+15,9,16,2);
      const k=buildingAt(x,y);if(k&&!feito.has(k)){feito.add(k);add((k.x+k.w/2)*TS,(k.y+k.h)*TS,k.w*TS/2,74,5)}}}
  return R_.sort((a,b)=>b[4]-a[4]).slice(0,10)}
const CEU157=[[0,[.24,.31,.48]],[340,[.34,.34,.52]],[390,[.76,.60,.62]],[470,[.48,.58,.64]],[900,[.47,.56,.62]],[1040,[.82,.62,.46]],[1110,[.70,.46,.56]],[1180,[.26,.32,.50]],[1600,[.24,.31,.48]]];
function molhado157(U){U.wet=0;if(MAP.interior||MAP.mina||!W157.vis.length)return;U.wet=1;U.rain=S.chuva?1:0;
  const m=minuto157();let a=CEU157[0],b=CEU157[1];for(let k=0;k<CEU157.length-1;k++)if(m>=CEU157[k][0]&&m<CEU157[k+1][0]){a=CEU157[k];b=CEU157[k+1];break}
  let c=mix157(a[1],b[1],lim157((m-a[0])/((b[0]-a[0])||1)));if(S.chuva)c=mix157(c,[.36,.43,.49].map(v=>v*(m>1130||m<360?.55:1)),.65);U.ceu=c;
  U.rf=nivel157()>1?refletidos157().map(r=>[r[0]*AR-cxi,r[1]*AR-cyi,r[2]*AR,r[3]*AR]):[]}

/* ---------- 3. feixes de luz ---------- */
const CONE157={};
function cone157(tipo){if(CONE157[tipo])return CONE157[tipo];const c=document.createElement('canvas'),g=c.getContext('2d'),W=c.width=tipo==='mina'?168:tipo==='jan'?96:112,H=c.height=tipo==='mina'?120:tipo==='jan'?72:96,im=g.createImageData(W,H),D_=im.data;
  const B4_=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){let a=0;
    if(tipo==='poste'){const v=y/(H-1),hw=W*(.045+.40*v),d=Math.abs(x+.5-W/2)/hw;a=d<1?Math.pow(1-d*d,1.5)*(.95-.62*v):0;if(v>.86)a*=(1-v)/.14;const ex=(x+.5-W/2)/(W*.44),ey=(y-H*.88)/(H*.115),e=ex*ex+ey*ey;if(e<1)a=Math.max(a,(1-e)*.42)}
    else if(tipo==='jan'){const v=y/(H-1),hw=W*(.17+.24*v),d=Math.abs(x+.5-W/2)/hw;a=d<1?Math.min(1,(1-d)*3.2)*Math.pow(1-v,1.25)*.9:0;if(Math.abs(x+.5-W/2)<W*(.014+.02*v))a*=.45}
    else{const v=x/(W-1),hw=H*(.05+.42*v),d=Math.abs(y+.5-H/2)/hw;a=d<1?Math.pow(1-d*d,1.3)*Math.pow(1-v,1.1):0}
    a=Math.floor(a*18+B4_[((y>>1)&3)*4+((x>>1)&3)]/16)/18;const i=(y*W+x)*4;D_[i]=255;D_[i+1]=tipo==='mina'?226:212;D_[i+2]=tipo==='mina'?168:140;D_[i+3]=Math.max(0,Math.min(255,a*255))}
  g.putImageData(im,0,0);return CONE157[tipo]=c}
let ANG157=0;
function ar157(){const n=typeof S.flags==='object'&&S.flags&&S.flags.neblinaHoje&&S.min<540?1:0;return .11+W157.v*(S.chuva?.13:.04)+n*.14}
function feixes157(now){if(MAP.interior)return;const G=ectx;G.save();try{
  if(MAP.mina){const al={right:0,down:Math.PI/2,left:Math.PI,up:-Math.PI/2}[S.dir]||0;let d=al-ANG157;d=Math.atan2(Math.sin(d),Math.cos(d));ANG157+=d*.14;
    const c=cone157('mina');G.translate(S.px,S.py-11);G.rotate(ANG157);G.globalAlpha=.20+.015*Math.sin(now/130);G.drawImage(c,2,-22,62,44);
    G.fillStyle='#ffe9c0';for(let i=0;i<9;i++){const u=((now*.000045*(1+i%3)+i*.137)%1),x=8+u*46,y=Math.sin(now/1700+i*2.3)*(3+u*15);G.globalAlpha=.55*Math.sin(u*Math.PI);G.fillRect(x,y,.75,.75)}return}
  const nf=S.min<330?1:S.min<380?(380-S.min)/50:lim157((S.min-1020)/110);if(nf<=.02)return;const f=ar157()*nf;
  const cp=cone157('poste');for(const[x,y]of postesVisiveis()){if(posteTapado(x,y))continue;const X=x*TS+8,Y=y*TS-9;if(X<camX-30||X>camX+VW+30||Y>camY+VH+10||Y<camY-40)continue;
    G.globalAlpha=f*(1.45+.08*Math.sin(now/210+x*3));G.drawImage(cp,X-17,Y,34,29);
    if(S.chuva){G.fillStyle='#ffe6b4';for(let i=0;i<7;i++){const u=((now*.0021+i*.143+x*.31)%1),hw=2+u*12,dx=(((i*.618+x*.27)%1)-.5)*2*hw-u*2;G.globalAlpha=nf*.5*(1-u*.6);G.fillRect(X+dx,Y+u*23,.5,2.2)}}
    else if(S.est<2){for(let i=0;i<2;i++){const t=now/(520+i*170)+x*2+i*3,mx=X+Math.cos(t)*(4+2*Math.sin(t*.37)),my=Y+1+Math.sin(t*1.3)*3;G.globalAlpha=nf*(.55+.45*Math.sin(now/40+i));G.fillStyle='#fff0c8';G.fillRect(mx,my,1,.75)}}}
  if(S.min>=1080||S.min<330){const cj=cone157('jan');G.globalAlpha=f*1.15;for(const[hx,hy]of houses()){if(hx>camX+VW||hx+80<camX||hy+105<camY||hy>camY+VH)continue;for(const wx of[17,63])G.drawImage(cj,hx+wx-14,hy+79,28,20)}}
  }finally{G.restore()}}
{const _ev=emissiveVila;emissiveVila=function(now){_ev.apply(this,arguments);try{feixes157(now)}catch(e){}}}

/* ---------- 4. respingos nas poças e poeira macia nos passos ---------- */
const ANEL157=[],PUF157=[];
const naPoca157=(x,y)=>{for(const p of W157.vis)if(x>p.x0&&x<p.x1&&y>p.y0-1&&y<p.y1+1){const q=p.q,ix=Math.floor((x-p.X)*AR/2),iy=Math.floor((y-p.Y)*AR/2);if(!q.md)q.md=q.m.getContext('2d').getImageData(0,0,q.m.width,q.m.height).data;const i=(iy*q.m.width+ix)*4+3;if(q.md[i]>0)return true}return false};
function aneis157(now){for(let i=ANEL157.length-1;i>=0;i--){const a=ANEL157[i],k=(now-a.t)/a.v;if(k>=1){ANEL157.splice(i,1);continue}if(k<0||a.m!==MAP)continue;ctx.globalAlpha=(1-k)*.75;ctx.strokeStyle='#dcf0fa';ctx.lineWidth=.5;ctx.beginPath();ctx.ellipse(a.x,a.y,1+k*a.r,.45+k*a.r*.42,0,0,7);ctx.stroke()}ctx.globalAlpha=1}
function pisaPoca157(x,y,forte){const n=performance.now();ANEL157.push({x,y,t:n,v:620,r:8,m:MAP},{x,y,t:n+120,v:700,r:11,m:MAP});if(ANEL157.length>24)ANEL157.splice(0,2);
  for(let i=0;i<(forte?9:4);i++){const s=i%2?1:-1;parts.push({x:x+s*(1+Math.random()*3),y:y-Math.random(),vx:s*(.012+Math.random()*.035),vy:-(.045+Math.random()*.055),g:.00028,a:0,life:300+Math.random()*160,c:['#e8f6ff','#bfe0f2','#9ccbe4'][i%3],s:i%3?.6:1.4})}
  if(forte)try{toca152('passo_molhado',{vol:.5,var:.12})}catch(e){}}
const PUFC157={p:['240,222,184'],c:['190,184,176'],a:['226,204,158'],t:['150,112,76'],d:['200,172,130']};
let PX157=0,PY157=0,PD157=0,PN157=0;const NPX157={};
function passos157(){if(MAP.interior||!S)return;const dx=S.px-PX157,dy=S.py-PY157,d=Math.hypot(dx,dy);PX157=S.px;PY157=S.py;
  if(W157.vis.length&&MAP===VILA)for(const n of NPCS){const st=NST[n.id];if(!st||st.inside||!st.moving)continue;const q=NPX157[n.id]||(NPX157[n.id]={x:st.x,y:st.y,d:0});q.d+=Math.abs(st.x-q.x)+Math.abs(st.y-q.y);q.x=st.x;q.y=st.y;if(q.d>13){q.d=0;if(st.x>camX&&st.x<camX+VW&&naPoca157(st.x,st.y))pisaPoca157(st.x,st.y,false)}}
  if(d<=0||d>10)return;PD157+=d;if(PD157<(P.montado?13:8.5))return;PD157=0;PN157++;
  if(naPoca157(S.px,S.py)){pisaPoca157(S.px,S.py,true);return}
  const now=performance.now(),g=MAP.mina?'c':MAP.g[idx(Math.floor(S.px/TS),Math.floor((S.py-3)/TS))],ux=dx/d,uy=dy/d;
  if(S.est===3&&!MAP.mina&&(S.neve||0)>.15){for(let i=0;i<4;i++)parts.push({x:S.px-ux*3+(Math.random()-.5)*5,y:S.py,vx:-ux*.012+(Math.random()-.5)*.03,vy:-.03-Math.random()*.03,g:.00018,a:0,life:380,c:i%2?'#ffffff':'#d8e8f8',s:.8});return}
  if(S.chuva&&!MAP.mina||W157.v>.35)return;const C=PUFC157[g]||(g==='g'&&MAP===S&&S.est!==3?['240,216,170']:null);if(!C||(g==='c'&&PN157%2))return;
  for(let i=0;i<(P.montado?3:2);i++)PUF157.push({x:S.px-ux*4+(Math.random()-.5)*4,y:S.py-.5,vx:-ux*.008+(Math.random()-.5)*.006,vy:-.006-Math.random()*.004-uy*.004,r:1.1+Math.random()*.8,t:now+i*40,v:520+Math.random()*220,c:C[0],a:g==='c'?.26:.55,m:MAP});if(PUF157.length>40)PUF157.splice(0,PUF157.length-40)}
/* a nuvenzinha é pixelada, como o resto da arte */
const NUV157=new Map();function nuv157(c,r){const k=c+r;if(NUV157.has(k))return NUV157.get(k);const n=r*4+2,q=document.createElement('canvas'),g=q.getContext('2d');q.width=q.height=n;for(let y=0;y<n;y++)for(let x=0;x<n;x++){const d=Math.hypot(x+.5-n/2,(y+.5-n/2)*1.25)/(n/2);if(d<1){g.fillStyle=`rgba(${c},${d<.55?1:d<.8?.7:.35})`;g.fillRect(x,y,1,1)}}NUV157.set(k,q);return q}
function puffs157(now,list){if(!PUF157.length)return;for(let i=PUF157.length-1;i>=0;i--){const p=PUF157[i];if(now-p.t>p.v||p.m!==MAP)PUF157.splice(i,1)}
  list.push({b:S.py-.4,d:()=>{for(const p of PUF157){const e=now-p.t,k=e/p.v;if(k<0)continue;const R0_=p.r*(1+k*1.7),im=nuv157(p.c,Math.max(1,Math.min(4,Math.round(R0_))));ctx.globalAlpha=p.a*(1-k)*(1-k*.3);const X=p.x+p.vx*e,Y=p.y+p.vy*e-k*1.5;ctx.drawImage(im,X-R0_,Y-R0_,R0_*2,R0_*2)}ctx.globalAlpha=1}})}
{const _dc=desenharColeta;desenharColeta=function(now,list){const r=_dc.apply(this,arguments);try{pocas157(now,list);puffs157(now,list)}catch(e){avisoFalha('poca157: '+e.message)}return r}}
{const _u=update;update=function(dt){_u.apply(this,arguments);try{if(!paused())passos157()}catch(e){}}}
if(Array.isArray(TESTE))TESTE.push(['Gráficos novos',[['Chuva agora, com poças',()=>{S.est=S.est===3?0:S.est;S.tempo='chuva';S.chuva=true;W157.v=1;hud();fechar('mTeste')}],['Noite de chuva',()=>{S.est=S.est===3?0:S.est;S.tempo='chuva';S.chuva=true;S.min=1200;W157.v=1;hud();fechar('mTeste')}],['Parar a chuva (as poças secam devagar)',()=>{S.tempo='sol';S.chuva=false;hud();fechar('mTeste')}]]]);

