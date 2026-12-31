/* ===== v147 · GRÁFICOS 158: sombras que giram com a luz, raios de sol entre as árvores, folhas contra a luz,
   água transparente na beira e fundo desfocado nas conversas ===== */
const CTX158=scene.getContext('2d'),nv158=()=>R3&&QLV>1;
/* ---------- quem está em cena (vale o quadro anterior: a diferença não se vê) ---------- */
let GENTE158=[],GENTE158N=[],BICHO158=[],BICHO158N=[];
{const _d=drawDoll;drawDoll=function(id,X,Y,st){if(ctx===CTX158&&st&&!st.g&&id!=='eu'&&GENTE158N.length<24){let im=null,fl=false;try{const r=quadroNpc(id,st);if(r){im=r.img;fl=r.flip}}catch(e){}GENTE158N.push({x:X,y:Y,im,fl})}return _d.apply(this,arguments)}}
{const _a=desenharAnimal;desenharAnimal=function(a,x,y){if(ctx===CTX158&&BICHO158N.length<16)BICHO158N.push({x,y,v:a&&a.tipo==='vaca'});return _a.apply(this,arguments)}}
/* silhueta macia: densa no pé, some na ponta */
const SIL158=new WeakMap();
function sil158(im){if(!im||!im.width)return null;let c=SIL158.get(im);if(c)return c;if(im.fig189&&!im.ex){c=M189.sombra(im);SIL158.set(im,c);return c}c=document.createElement('canvas');const k=Math.min(1,56/im.width),w=c.width=Math.max(4,Math.round(im.width*k))+4,h=c.height=Math.max(4,Math.round(im.height*k))+4,g=c.getContext('2d');
  g.imageSmoothingEnabled=true;g.globalAlpha=.5;for(const[a,b]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])g.drawImage(im,2+a,2+b,w-4,h-4);g.globalAlpha=1;g.globalCompositeOperation='source-in';g.fillStyle='#0a0c1a';g.fillRect(0,0,w,h);
  g.globalCompositeOperation='destination-in';const q=g.createLinearGradient(0,h,0,0);q.addColorStop(0,'rgba(0,0,0,1)');q.addColorStop(.35,'rgba(0,0,0,.8)');q.addColorStop(1,'rgba(0,0,0,.14)');g.fillStyle=q;g.fillRect(0,0,w,h);SIL158.set(im,c);return c}
let BOLA158=null;function bola158(){if(BOLA158)return BOLA158;const c=BOLA158=document.createElement('canvas'),g=c.getContext('2d');c.width=32;c.height=28;g.fillStyle='#000';g.beginPath();g.ellipse(16,16,13,11,0,0,7);g.fill();return c}
/* sombra projetada no chão por uma luz em (lx,ly): x,y é o pé de quem faz sombra */
function joga158(im,w,h,pe,fl,x,y,lx,ly,a,alt){const s=sil158(im);if(!s)return;const gx=x-lx,gy=(y-ly)/.62,D=Math.hypot(gx,gy)||1,n=[gx/D,gy/D],len=Math.min(1.75,.42+D/52)*(alt||1),vx=n[0]*len,vy=n[1]*.62*len;let px=-n[1],py=n[0]*.62;if(px<0){px=-px;py=-py}
  /* de lado, a sombra nunca vira um risco */const m=Math.hypot(px,py);if(m<.62){px*=.62/m;py*=.62/m}
  ctx.globalAlpha=a;ctx.setTransform(AR*px*(fl?-1:1),AR*py*(fl?-1:1),-AR*vx,-AR*vy,x*AR-cxi,y*AR-cyi);ctx.drawImage(s,-w/2,-pe,w,h)}
function fontes158(){const L=[];if(MAP.mina){L.push([S.px,S.py,104,1]);return L}
  const nf=S.min<330?1:lim157((S.min-1020)/120);if(nf<=.03)return L;
  for(const[x,y]of postesVisiveis())if(!posteTapado(x,y))L.push([x*TS+8,y*TS+15,76,nf]);
  const f=typeof festaHoje==='function'&&festaHoje();if(MAP===VILA&&f&&(f.id==='fogueira'||f.id==='arraial'))L.push([FOGO[0]*TS+8,FOGO[1]*TS+12,96,1.15]);
  if(MAP===VILA&&braseiro())L.push([BRAS[0]*TS,BRAS[1]*TS,72,1.1]);if(MAP===LIT&&luau())L.push([20.3*TS,36*TS,92,1.15]);return L}
function quadroEu158(now){try{return quadroEu({dir:S.dir,mov:P.moving||P.settle,fase:P.fase||0,t:now,pose:P.hold&&now-P.hold.t<1000?'segurar':''})}catch(e){return null}}
let QUEMSOMBRA158=0;
function sombras158(now){QUEMSOMBRA158=0;const F=fontes158(),sm=ctx.imageSmoothingEnabled,forte=nv158();ctx.save();ctx.imageSmoothingEnabled=true;
  try{const gente=[{x:S.px,y:S.py,im:quadroEu158(now),fl:false}].concat(forte?GENTE158:GENTE158.slice(0,4));
    /* de dia: gente e bicho também ganham sombra do sol, na mesma direção das árvores */
    const sol=sol116();if(sol.sa>0&&!MAP.mina){ctx.globalAlpha=Math.min(.5,sol.sa*1.5);for(const p of gente){const s=sil158(p.im);if(!s||p.x<camX-30||p.x>camX+VW+30||p.y<camY-20||p.y>camY+VH+40)continue;ctx.setTransform(AR*(p.fl?-1:1),0,AR*sol.sk,AR*sol.ly,p.x*AR-cxi,p.y*AR-cyi);ctx.drawImage(s,-12,-30.5,24,32);QUEMSOMBRA158++}
      for(const p of BICHO158){ctx.setTransform(AR,0,AR*sol.sk,AR*sol.ly,p.x*AR-cxi,p.y*AR-cyi);const w=p.v?30:20,h=p.v?22:16;ctx.drawImage(sil158(bola158()),-w/2,-h,w,h);QUEMSOMBRA158++}}
    if(!F.length)return;
    const lanca=(im,w,h,pe,fl,x,y,pula,alt)=>{if(!im||x<camX-40||x>camX+VW+40||y<camY-40||y>camY+VH+50)return;let a1=null,a2=null;for(const l of F){const d=Math.hypot(x-l[0],(y-l[1])/.8);if(d>l[2]||d<(pula||3))continue;const k=Math.pow(1-d/l[2],.75)*l[3]*Math.min(1,d/9);const q=[k,l];if(!a1||k>a1[0]){a2=a1;a1=q}else if(!a2||k>a2[0])a2=q}
      if(a1){joga158(im,w,h,pe,fl,x,y,a1[1][0],a1[1][1],Math.min(.74,a1[0]*1.12),alt);QUEMSOMBRA158++}if(a2&&forte&&a2[0]>.12){joga158(im,w,h,pe,fl,x,y,a2[1][0],a2[1][1],Math.min(.5,a2[0]*.74),alt);QUEMSOMBRA158++}};
    /* objetos parados perto de cada luz */
    const visto=new Set();let n=0;const teto=forte?46:14;
    for(const l of F){const r=Math.min(6,Math.ceil(l[2]/TS)),cx=Math.floor(l[0]/TS),cy=Math.floor((l[1]-2)/TS);for(let k=0;k<=r&&n<teto;k++)for(let dy=-k;dy<=k;dy++)for(let dx=-k;dx<=k;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!==k||n>=teto)continue;const x=cx+dx,y=cy+dy;if(x<0||y<0||x>=MW||y>=MH)continue;const i=idx(x,y);if(visto.has(i))continue;const o=MAP.o[i];if(!o||o==='L')continue;visto.add(i);const X=x*TS,Y=y*TS;
      if(o==='T'||o==='F'||o==='G'){if(o==='F'&&(x+y)%2)continue;lanca(SEASON.tree,34,44,43,false,X+8,Y+16,6,.8);n++}
      else if(o==='R'||ORES[o]){lanca(ART.rock,16,15,14.5,false,X+8,Y+14,6,.85);n++}
      else if(o==='O'||o==='u'){const s=sombra68(x,y,X,Y);lanca(bola158(),s[2]*2,s[2]*1.5,s[2]*1.4,false,s[0],s[1],8,.7);n++}
      else if(o==='B'||o==='P'){lanca(ART[(o==='B'?'bushB':'bushP')+S.est],16,16,15,false,X+8,Y+15,6,.8);n++}
      else if(o==='b'){lanca(ART.bench,16,16,15,false,X+8,Y+14,6,.6);n++}
      else if(o==='Q'||o==='S'){lanca(o==='Q'?ART.board:ART.sign,16,o==='Q'?24:16,o==='Q'?23:15,false,X+8,Y+15,6,.8);n++}}}
    if(MAP.mina){if(MAP.mobs)for(const m of MAP.mobs)if(m.hp>0)lanca(bola158(),15,13,11.5,false,m.x,m.y,8,.9)}
    else{for(const p of gente)lanca(p.im,24,32,30.5,p.fl,p.x,p.y,5);for(const p of BICHO158)lanca(bola158(),p.v?30:20,p.v?22:16,p.v?21:15,false,p.x,p.y,8)}
  }finally{ctx.restore();ctx.imageSmoothingEnabled=sm;ctx.setTransform(AR,0,0,AR,-cxi,-cyi);ctx.globalAlpha=1}}
{const _dc=desenharColeta;desenharColeta=function(now,list){const r=_dc.apply(this,arguments);try{if(!MAP.interior&&!(typeof isoOn==='function'&&isoOn()))list.push({b:-3.8e5,d:()=>{try{sombras158(now)}catch(e){avisoFalha('sombra158: '+e.message)}}})}catch(e){}return r}}
{const _dw=drawWorld;drawWorld=function(){GENTE158=GENTE158N;GENTE158N=[];BICHO158=BICHO158N;BICHO158N=[];VEZ158=(++NQ158%3)?0:1;VSOMA186=3;sol158();if(document.body.classList.contains('foco158')&&$('mTalk').classList.contains('hide'))document.body.classList.remove('foco158');return _dw.apply(this,arguments)}}

/* ---------- sol baixo: manhã vem de um lado, tarde do outro ---------- */
const SOL158={f:0,lado:1,n:0};let VEZ158=1,NQ158=0;
function sol158(){SOL158.f=0;SOL158.n=0;if(!S||MAP.interior||MAP.mina||S.chuva)return;const m=minuto157(),man=lim157((m-365)/35)*lim157((540-m)/80),tar=lim157((m-930)/70)*lim157((1125-m)/35),neve=S.est===3?.6:1;
  SOL158.f=Math.max(man*.85,tar)*neve*(tempoRuim()?.4:1);SOL158.lado=man>tar?1:-1}
/* folhas contra a luz: a borda da copa virada pro sol fica dourada, e o miolo perto dela clareia */
const RIM158=[new WeakMap(),new WeakMap()];
function rim158(im,lado){const M=RIM158[lado>0?1:0];let r=M.get(im);if(r!==undefined)return r;if(VEZ158<=0||FILA161.length>12)return null;const w=im.width,h=im.height;if(w*h>170000){M.set(im,null);return null}VEZ158--;
  let q=PTS186.get(im);if(!q)try{const c=rim158.c||(rim158.c=document.createElement('canvas'));c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0);q={d:g.getImageData(0,0,w,h).data,w,h}}catch(e){M.set(im,null);return null}
  M.set(im,null);FILA161.push({msg:{rim:lado,d:q.d,w:q.w,h:q.h,W:w,H:h},pronto:b=>{if(b&&M189.on)M.set(im,tela161(b,w,h));else if(b){const t=tela161(b,w,h),c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(t,0,0);M.set(im,c)}}});anda161();return null}
/* figura + luz numa tela só, refeita quando o sol anda um degrau (1/32) */
const SOMA186=new WeakMap();let VSOMA186=0;function soma186(im,m,lado){/* no motor, a figura e a luz são dois recortes: não precisa de uma tela com a soma */if(M189.on)return null;const k=Math.round(SOL158.f*.9*32)*lado;let c=SOMA186.get(im);if(c&&c.k===k)return c;if(VSOMA186<=0)return c&&c.k*k>0?c:null;VSOMA186--;if(!c){c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.g=c.getContext('2d');SOMA186.set(im,c);for(const p of['fx','fy','pe162'])if(im[p]!=null)c[p]=im[p]}
  const n=NOR162.get(im);if(n)NOR162.set(c,n);const q=CORTE145.get(im);if(q!==undefined)CORTE145.set(c,q);const g=c.g;g.globalAlpha=1;g.globalCompositeOperation='copy';g.drawImage(im,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=Math.abs(k)/32;g.drawImage(m,0,0);c.k=k;return c}
{const _s=sway;sway=function(img,dx,dy){if(SOL158.f>.05&&img&&img.height>=112&&ctx===CTX158&&nv158()&&!FAU160.has(img)){const m=rim158(img,SOL158.lado);if(m){const a=arguments,c=soma186(img,m,SOL158.lado);if(c)return _s(c,a[1],a[2],a[3],a[4],a[5],a[6],a[7]);const r=_s.apply(this,a),ga=ctx.globalAlpha;ctx.globalAlpha=ga*SOL158.f*.9;try{_s(m,a[1],a[2],a[3],a[4],a[5],a[6],a[7])}finally{ctx.globalAlpha=ga}return r}}return _s.apply(this,arguments)}}
/* raios que descem por entre as copas, presos no lugar: a gente anda e passa por eles */
let RAIO158=null;function raio158(){if(RAIO158)return RAIO158;const c=RAIO158=document.createElement('canvas'),g=c.getContext('2d'),W=c.width=64,H=c.height=192,im=g.createImageData(W,H),D_=im.data,B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const v=y/(H-1),u=(x+.5)/W*2-1,b=.62+.38*Math.sin(x*.42+1.3)*Math.sin(x*.17),lar=Math.pow(Math.max(0,1-u*u),1.4),q=Math.min(1,v/.14)*Math.pow(1-Math.max(0,(v-.3)/.7),1.35);let a=lar*b*q;a=Math.floor(a*20+B[((y>>1)&3)*4+((x>>1)&3)]/16)/20;const i=(y*W+x)*4;D_[i]=255;D_[i+1]=222;D_[i+2]=146;D_[i+3]=a*255}
  g.putImageData(im,0,0);return c}
function raios158(now){const f=SOL158.f;if(f<=.05||!nv158())return;const s=SOL158.lado,x0=Math.max(1,Math.floor(camX/TS)-4),x1=Math.min(MW-2,Math.ceil((camX+VW)/TS)+4),y0=Math.max(1,Math.floor(camY/TS)-2),y1=Math.min(MH-2,Math.ceil((camY+VH)/TS)+3),im=raio158(),G=ectx;let n=0;G.save();
  try{for(let y=y0;y<=y1&&n<16;y++)for(let x=x0;x<=x1&&n<16;x++){const o=MAP.o[idx(x,y)];if(o!=='T'&&o!=='F'&&o!=='G')continue;const h=HS(x*3+1,y*7+5);if(h%(o==='F'?7:3))continue;
      /* só onde há uma fresta do lado da sombra */const lx=x-s*2;if(lx<0||lx>=MW||'TFG'.includes(MAP.o[idx(lx,y)]||'-')&&'TFG'.includes(MAP.o[idx(lx,Math.min(MH-1,y+1))]||'-'))continue;
      const w=15+h%13,al=62+(h>>4)%22,X=x*TS+8-s*(5+(h>>3)%8),Y=y*TS-24-(h>>5)%8,vida=.62+.38*Math.sin(now/(2600+h%1700)+h);n++;
      G.save();G.translate(X,Y);G.transform(1,0,-s*.62,1,0,0);G.globalAlpha=f*.30*vida;G.drawImage(im,-w/2,0,w,al);G.globalAlpha=f*.22*vida;G.drawImage(im,-w*.1-6*s,4,w*.45,al*.9);
      G.fillStyle='#ffeeb8';for(let i=0;i<3;i++){const u=((now*.00003*(1+i*.4)+i*.37+(h%97)/97)%1);G.globalAlpha=f*.75*vida*Math.sin(u*Math.PI);G.fillRect(Math.sin(now/1900+i*2+h)*w*.28,8+u*(al-18),.75,.75)}G.restore()}
  }finally{G.restore()}SOL158.n=n}
{const _ev=emissiveVila;emissiveVila=function(now){_ev.apply(this,arguments);try{if(!MAP.interior&&!MAP.mina)raios158(now)}catch(e){}}}

/* ---------- conversa: foco em quem fala ---------- */
document.head.insertAdjacentHTML('beforeend',`<style>
html body #mTalk{background:linear-gradient(to top,rgba(4,10,8,.58),rgba(4,10,8,0) 58%)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;align-items:flex-end!important;padding-bottom:calc(14px + env(safe-area-inset-bottom,0px))!important}
html body.cine #mTalk{padding-bottom:calc(9vh + 6px)!important}
#hud,#bottom{transition:opacity .22s}body.foco158 #hud,body.foco158 #bottom,body.foco158 #label,body.foco158 #joy,body.foco158 #chObj,body.foco158 #objetivo{opacity:0!important}
</style>`);
/* a câmera sobe um pouco pra caixa de fala nunca tampar quem está conversando */
const CAM158={t:0,topo:0};
const falando158=()=>{const e=$('mTalk');return !!e&&!e.classList.contains('hide')&&(document.body.classList.contains('foco158')||document.body.classList.contains('cine'))};
window.camFala158=ty=>{if(!falando158()){CAM158.t=0;return ty}const n=performance.now();if(!CAM158.t||n-CAM158.t>300){CAM158.t=n;const r=$('mTalk').querySelector('.tk').getBoundingClientRect(),H=innerHeight;if(r.height)CAM158.topo=r.top/H}
  let pe=S.py;for(const p of GENTE158)if(Math.hypot(p.x-S.px,p.y-S.py)<46)pe=Math.max(pe,p.y);const topo=CAM158.topo*VH,cabeca=S.py-36-(document.body.classList.contains('cine')?.1*VH:0);return Math.max(ty,Math.min(pe+7-topo,cabeca))};
{const _a=abrir;abrir=function(id){if(id==='mTalk'&&$(id).classList.contains('hide')){CAM158.t=0;document.body.classList.toggle('foco158',!!(S&&MAP&&!MAP.mina&&nv158()))}return _a.apply(this,arguments)}}
const FOCO158={v:0,t:0,f:null};
function foco158(U){const now=performance.now(),dt=Math.min(120,now-(FOCO158.t||now));FOCO158.t=now;const tk=$('mTalk'),fala=nv158()&&!MAP.mina&&(!!CENA||tk&&!tk.classList.contains('hide'));
  FOCO158.v+=((fala?1:0)-FOCO158.v)*Math.min(1,dt/(fala?260:160));if(!fala&&FOCO158.v<.02){FOCO158.v=0;FOCO158.f=null}U.dof=FOCO158.v;if(U.dof<=0)return;
  if(fala){let a=S.px,b=S.px,c=S.py-13,d=S.py-13;for(const p of GENTE158)if(Math.hypot(p.x-S.px,p.y-S.py)<46){a=Math.min(a,p.x);b=Math.max(b,p.x);c=Math.min(c,p.y-13);d=Math.max(d,p.y-13)}
    const q=[(a+b)/2,(c+d)/2,Math.min(120,(b-a)/2+30),Math.min(100,(d-c)/2+30)];FOCO158.f=FOCO158.f?mix157(FOCO158.f,q,Math.min(1,dt/220)):q}
  const f=FOCO158.f;if(!f){U.dof=0;return}U.foco=[f[0]*AR-cxi,f[1]*AR-cyi,f[2]*AR,f[3]*AR]}
{const _tu=tempoU;tempoU=function(U){_tu.apply(this,arguments);try{U.raso=nv158()&&S.est!==3&&!MAP.interior?1:0;U.dof=0;foco158(U);if(SOL158.n>3)U.rays*=.5}catch(e){U.dof=0}}}

