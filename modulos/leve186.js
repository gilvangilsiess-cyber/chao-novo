/* ===== v158 · LEVE 186: a mesma imagem com muito menos trabalho =====
   Nada aqui muda desenho: muda onde e quando ele é feito. O que é pesado vai para o ajudante em segundo plano,
   o que se repetia fica guardado, e o que ninguém vê deixa de ser pintado. */
/* acabamento (o mesmo do módulo 183) e relevo (o mesmo do 160) em contas diretas: rodam aqui e no ajudante, sem usar nada de fora */
function pix186(){
 const hh=(x,y)=>{let h=(x*374761393+y*668265263)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)},lim=v=>v<0?0:v>255?255:v|0;
 function refina(D,w,h,modo){const n=w*h,P8=new Uint8ClampedArray(D),P=new Uint32Array(P8.buffer),gente=modo==='gente',movel=modo==='movel',bicho=modo==='bicho',planta=modo==='planta';
  {const Q=P.slice(),bw=w>>1,bh=h>>1,U=new Uint32Array(bw*bh),V=new Uint8Array(bw*bh);for(let Y=0;Y<bh;Y++)for(let X=0;X<bw;X++){const i=Y*2*w+X*2,a=P[i];if(a===P[i+1]&&a===P[i+w]&&a===P[i+w+1]){V[Y*bw+X]=1;U[Y*bw+X]=a}}
   for(let Y=0;Y<bh;Y++)for(let X=0;X<bw;X++){const j=Y*bw+X;if(!V[j])continue;if(Y&&!V[j-bw]||X<bw-1&&!V[j+1]||X&&!V[j-1]||Y<bh-1&&!V[j+bw])continue;const e=U[j],A=Y?U[j-bw]:0,B=X<bw-1?U[j+1]:0,C=X?U[j-1]:0,F=Y<bh-1?U[j+bw]:0,i=Y*2*w+X*2;if(C===A&&C!==F&&A!==B&&A!==e)Q[i]=A;if(A===B&&A!==C&&B!==F&&B!==e)Q[i+1]=B;if(F===C&&F!==B&&C!==A&&C!==e)Q[i+w]=C;if(B===F&&B!==A&&F!==C&&F!==e)Q[i+w+1]=F}P.set(Q)}
  const op=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&P8[(y*w+x)*4+3]>200,ca=(x,y,k)=>x<0||y<0||x>=w||y>=h?0:P8[(y*w+x)*4+k];
  const pe=(x,y)=>{if(x<0||y<0||x>=w||y>=h)return false;const o=(y*w+x)*4,r=P8[o],g=P8[o+1],b=P8[o+2];return P8[o+3]>200&&r>90&&r>g*1.16&&g>b*1.02&&g>r*.48&&b>r*.28&&r-b<130};
  const R=new Uint8ClampedArray(n*4),R4=new Uint32Array(R.buffer);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const o=(y*w+x)*4,r=P8[o],gg=P8[o+1],b=P8[o+2];if(P8[o+3]<=200){R4[o>>2]=P[o>>2];continue}let k=1;const lu=r*.3+gg*.59+b*.11,n1=(hh(x*3+7,y)%100)/100;
   if(gente){const alto=y<h*.60,pc=pe(x,y);if(pc&&alto){if(!pe(x,y-1)&&op(x,y-1)&&op(x,y-2))k*=.86}
    else if(alto){if(lu>26&&lu<235){const s=Math.sin(x*1.9+Math.sin(y*.35+x*.2)*1.6);k*=1+s*.11+(n1-.5)*.05}}
    else if(lu>24){k*=1+(((x+y)&1)?.025:-.025);if(pe(x,y-1)&&!pc)k*=.80;if(op(x,y+1)&&!pe(x,y+1)&&!pc&&Math.abs(ca(x,y+1,0)-r)+Math.abs(ca(x,y+1,1)-gg)+Math.abs(ca(x,y+1,2)-b)>120)k*=.84;if((x*5+y*3)%23===0)k*=.9}}
   else if(movel){const mad=r>gg*1.18&&gg>b*1.12&&r-b>34&&r<215,li=Math.abs(ca(x-1,y,0)-r)<9&&Math.abs(ca(x+1,y,0)-r)<9,co=Math.abs(ca(x,y-1,0)-r)<9&&Math.abs(ca(x,y+1,0)-r)<9;
    if(mad&&(li||co)){const dir=li&&!co?0:co&&!li?1:0,a=dir?y:x,c=dir?x:y,s=Math.sin(a*.21+(hh(c,3)%60)/8+Math.sin(a*.07+c)*1.5);k*=1+s*.09+((hh(c*7,1)%10)-4.5)*.012}else if(lu>30&&li&&co)k*=1+(((x*2+y)&3)===0?-.045:.012)}
   else if(bicho){if(lu>30&&lu<240)k*=1+Math.sin(x*1.4+y*1.1+Math.sin(y*.6)*2)*.055+(n1-.5)*.07}
   else if(planta){if(gg>r&&lu>30)k*=1+Math.sin(x*1.7-y*.9)*.07+(n1-.5)*.1}
   if(!op(x-1,y)||!op(x,y-1))k*=1.15;else if(!op(x+1,y)||!op(x,y+1))k*=.80;R[o]=lim(r*k);R[o+1]=lim(gg*k);R[o+2]=lim(b*k);R[o+3]=P8[o+3]}
  /* contorno escuro, puxado para a cor de quem está do lado */
  if(modo!=='sem')for(let y=0;y<h;y++)for(let x=0;x<w;x++){const o=(y*w+x)*4;if(R[o+3]>200)continue;let e=-1,es=1e9;for(let q=0;q<4;q++){const X=x+(q===1?1:q===2?-1:0),Y=y+(q===0?1:q===3?-1:0);if(!op(X,Y))continue;const j=(Y*w+X)*4,s=P8[j]+P8[j+1]+P8[j+2];if(e<0||s<=es){e=j;es=s}}if(e<0||es<110&&!gente)continue;R[o]=lim(P8[e]*.26+10);R[o+1]=lim(P8[e+1]*.22+6);R[o+2]=lim(P8[e+2]*.24+12);R[o+3]=255}
  return R}
 /* mapa de relevo de um ser vivo: redondo no meio, caindo nas bordas */
 function relevo(D_,w,h){const n=w*h,A=new Float32Array(n),L=new Float32Array(n);let sl=0,c=0,x0=w,x1=0,y0=h,y1=0;
  for(let i=0;i<n;i++)if(D_[i*4+3]>110){A[i]=1;const l=(D_[i*4]*.3+D_[i*4+1]*.59+D_[i*4+2]*.11)/255;L[i]=l;sl+=l;c++;const x=i%w,y=(i/w)|0;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  if(!(c>8&&sl/c>.055))return null;const esp=Math.min(x1-x0,y1-y0)+1,R=Math.max(1,Math.min(6,Math.round(esp*.15)));
  const borra=(S_,r)=>{const T=new Float32Array(n),O=new Float32Array(n),W=2*r+1;for(let y=0;y<h;y++){let s=0;for(let x=-r;x<=r;x++)s+=x>=0&&x<w?S_[y*w+x]:0;for(let x=0;x<w;x++){T[y*w+x]=s/W;s+=(x+r+1<w?S_[y*w+x+r+1]:0)-(x-r>=0?S_[y*w+x-r]:0)}}
   for(let x=0;x<w;x++){let s=0;for(let y=-r;y<=r;y++)s+=y>=0&&y<h?T[y*w+x]:0;for(let y=0;y<h;y++){O[y*w+x]=s/W;s+=(y+r+1<h?T[(y+r+1)*w+x]:0)-(y-r>=0?T[(y-r)*w+x]:0)}}return O};
  const R2=Math.max(2,Math.min(14,Math.round(esp*.26))),B=borra(borra(A,R),R),BL=borra(borra(A,R2),R2),xc=(x0+x1)/2,yc=(y0+y1)/2,rx=(x1-x0+2)*.62,ry=(y1-y0+2)*.62;let mb=.01;for(let i=0;i<n;i++)if(A[i]&&BL[i]>mb)mb=BL[i];const Lm=borra(L,1),Lg=borra(L,Math.max(2,R)),Am=borra(A,1),Ag=borra(A,Math.max(2,R)),V=new Float32Array(n);
  for(let i=0;i<n;i++){if(!A[i])continue;const dom=Math.sqrt(Math.max(0,Math.min(1,(B[i]-.34)/.62))),det=Lm[i]/(Am[i]||1)-Lg[i]/(Ag[i]||1),X=(i%w-xc)/rx,Y=((i/w|0)-yc)/ry,elip=1-Math.min(1,X*X*.55+Y*Y*.45);V[i]=.34+.20*dom+.22*BL[i]/mb+.20*elip+Math.max(-.05,Math.min(.05,det*.2))}
  const Vs=borra(V,1),S=new Uint8ClampedArray(n*4);for(let i=0;i<n;i++)if(A[i]){S[i*4+2]=Math.max(80,Math.min(255,Vs[i]/(Am[i]||1)*255));S[i*4+3]=255}return S}
 /* metade do tamanho, com a média de cada quadradinho de 2 por 2 (o relevo dos bichos grandes é calculado assim) */
 function metade(D,w,h){const W=w>>1,H=h>>1,O=new Uint8ClampedArray(W*H*4);for(let y=0;y<H;y++)for(let x=0;x<W;x++){let r=0,g=0,b=0,a=0;for(const j of[0,4,w*4,w*4+4]){const o=(y*2*w+x*2)*4+j,q=D[o+3];r+=D[o]*q;g+=D[o+1]*q;b+=D[o+2]*q;a+=q}const o=(y*W+x)*4;if(a){O[o]=r/a;O[o+1]=g/a;O[o+2]=b/a;O[o+3]=a/4}}return[O,W,H]}
 /* luz do sol baixo na borda da copa (a mesma conta do módulo 158) */
 function rim(P,w0,h0,w,h,lado){const D_=new Uint8ClampedArray(w*h*4),A=new Uint8Array(w*h),B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],N=Math.max(8,Math.round(w*.13)),e2=w0===w?0:1;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const s=((y>>e2)*w0+(x>>e2))*4,i=y*w+x,o=i*4;D_[o]=P[s];D_[o+1]=P[s+1];D_[o+2]=P[s+2];D_[o+3]=P[s+3];A[i]=P[s+3]>120?1:0}
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,o=i*4;if(!A[i]){D_[o+3]=0;continue}let k=1;for(;k<=N;k++){const X=x+lado*k,Y=y-(k*.75|0);if(X<0||X>=w||Y<0||!A[Y*w+X])break}
   const e=k>N?0:1-(k-1)/N,ver=D_[o+1]>=D_[o+2]*1.05||D_[o]>D_[o+2]*1.2;let a=e*e*.86;if(!ver)a*=.5;a=Math.floor(a*6+B[((y>>1)&3)*4+((x>>1)&3)]/16)/6;const q=e>.72?1:.55;
   D_[o]=Math.min(255,D_[o]*(1-q*.8)+255*q*.8+20);D_[o+1]=Math.min(255,D_[o+1]*(1-q*.62)+226*q*.62+16);D_[o+2]=Math.min(255,D_[o+2]*(1-q*.5)+112*q*.5);D_[o+3]=Math.max(0,Math.min(255,a*255))}
  return D_}
 /* poça de chuva (a mesma conta do módulo 157) */
 function poca(forma,nv,W,H){const D_=new Uint8ClampedArray(W*H*4),M_=new Uint8ClampedArray((W>>1)*(H>>1)*4);
  let sd=forma*977+13;const r=()=>(sd=(sd*16807)%2147483647)/2147483647,B=[];const n=3+(r()*3|0);for(let i=0;i<n;i++)B.push([W*(.5+(i/(n-1)-.5)*.62+(r()-.5)*.1),H*(.5+(r()-.5)*.34),W*(.10+r()*.09),H*(.17+r()*.13)]);
  const ph=r()*9,corte=1.72-nv*.17,F=new Float32Array(W*H);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const X=(x>>1)*2,Y=(y>>1)*2;let s=0;for(const b of B){const dx=(X-b[0])/b[2],dy=(Y-b[1])/b[3];s+=1/(.35+dx*dx+dy*dy)}s+=Math.sin(X*.11+Y*.09+ph)*.12+Math.sin(Y*.23-X*.07+ph*2)*.11+Math.sin(X*.31+ph*3)*.05;const bd=Math.min(x,W-1-x,(y)*1.6,(H-1-y)*1.6);if(bd<10)s*=bd/10;F[y*W+x]=s}
  let x0=W,x1=0,y0=H,y1=0;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const s=F[y*W+x],i=(y*W+x)*4;if(s>=corte){const cima=y<4||F[(y-4)*W+x]<corte,baixo=y>H-5||F[(y+4)*W+x]<corte;
      if(cima){D_[i]=30;D_[i+1]=26;D_[i+2]=26;D_[i+3]=150}else if(baixo&&F[Math.min(H-1,y+2)*W+x]<corte){D_[i]=176;D_[i+1]=196;D_[i+2]=206;D_[i+3]=84}
      else{D_[i]=28;D_[i+1]=66;D_[i+2]=84;D_[i+3]=255;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
      if(!cima){const j=((y>>1)*(W>>1)+(x>>1))*4;M_[j]=0;M_[j+1]=255;M_[j+2]=0;M_[j+3]=255}}
    else if(s>corte*.62){const a=(s-corte*.62)/(corte*.38);D_[i]=34;D_[i+1]=24;D_[i+2]=20;D_[i+3]=Math.round(a*4)/4*74}}
  return[D_,M_,[x0,x1,y0,y1]]}
 /* um pedido completo: F é o ateliê (módulo 161), m é o recado */
 function faz(F,m){if(m.poca){const q=poca(m.forma,m.nv,m.w,m.h);return{b:q[0],n:null,r:q[1],rw:m.w>>1,rh:m.h>>1,cx:q[2]}}if(m.rim)return{b:rim(m.d,m.w,m.h,m.W,m.H,m.rim),n:null,r:null,rw:0,rh:0};let b,n=null,r=null,rw=0,rh=0;if(m.r)b=refina(m.d,m.w,m.h,m.op.modo);else{b=m.g?F.RET161.faz(m.d,m.w,m.h,m.op):m.a?F.ACAB162.faz(m.d,m.w,m.h,m.op):F.ESC161.render(F.MOD161[m.mod](m.q),m.op);n=b.nor||null;if(n)delete b.nor;if(m.ref)b=refina(b,m.w,m.h,m.ref)}
  if(m.rel){let D=b,w=m.w||m.op.w,h=m.h||m.op.h;if(m.rel===2)[D,w,h]=metade(b,w,h);r=relevo(D,w,h);rw=w;rh=h}return{b,n,r,rw,rh}}
 return{refina,relevo,metade,faz}}
const PIX186=pix186();
/* cena no tamanho da tela: encolhe cada desenho com suavização, do mesmo jeito que antes se encolhia a cena inteira */
{const P=Object.getPrototypeOf(CTX158),de=Object.getOwnPropertyDescriptor(P,'imageSmoothingEnabled');let quer=false;
Object.defineProperty(CTX158,'imageSmoothingEnabled',{configurable:true,get:()=>quer,set(v){quer=v;de.set.call(CTX158,RS<1?true:v)}})}
resize.k='';resize();
/* mancha macia pronta (sombra de nuvem): antes era um degradê novo por nuvem, a cada quadro */
const NEV186=new Map();function nevoa186(cor,r0){const k=cor+r0;let c=NEV186.get(k);if(c)return c;c=document.createElement('canvas');c.width=c.height=192;const g=c.getContext('2d'),d=g.createRadialGradient(96,96,96*r0,96,96,96);d.addColorStop(0,`rgba(${cor},1)`);d.addColorStop(1,`rgba(${cor},0)`);g.fillStyle=d;g.fillRect(0,0,192,192);NEV186.set(k,c);return c}
/* ---------- árvore atrás de árvore ----------
   Numa mata fechada, metade de cada árvore fica escondida atrás das da frente. Aqui se calcula, uma vez por mapa e estação e aos pouquinhos,
   qual pedaço de cada uma aparece. Só as árvores da borda da mata (que ninguém corta nem atravessa) contam como cobertura, com folga para o balanço do vento. */
const REC186=new WeakMap();
function recorte186(i){const R=REC186.get(MAP);return R&&R.ok&&R.e===S.est&&R.n===nArv186()?R.q.get(i)||null:null}
let NARV186=0,NARVT186=0;function nArv186(){const t=performance.now();if(t-NARVT186>400){NARVT186=t;NARV186=window.__n177?Object.keys(__n177.IM).length:0}return NARV186}
{const MS=new WeakMap(),PQ=document.createElement('canvas'),PG=PQ.getContext('2d',{willReadFrequently:true});
/* molde de cada árvore em 1 ponto por unidade: o que tem tinta (com folga) e o que tapa de verdade (encolhido 2 pontos para os lados e 1 para cima) */
const molde=im=>{let m=MS.get(im);if(m)return m;const w=im.width>>2,h=im.height>>2,G=PTS186.get(im);let D,LW,e=0;if(G){D=G.d;LW=G.w;e=1}else{PQ.width=im.width;PQ.height=im.height;PG.drawImage(im,0,0);D=PG.getImageData(0,0,im.width,im.height).data;LW=im.width}const a=new Uint8Array(w*h),c=new Uint8Array(w*h);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){let mx=0,mn=255;for(let j=0;j<4;j+=2)for(let k=0;k<4;k+=2){const v=D[(((y*4+j)>>e)*LW+((x*4+k)>>e))*4+3];if(v>mx)mx=v;if(v<mn)mn=v}a[y*w+x]=mx>4?1:0;c[y*w+x]=mn>250?1:0}
 const t=new Uint8Array(w*h);for(let y=1;y<h-1;y++)for(let x=3;x<w-3;x++){let k=1;for(let j=-1;j<=1&&k;j++)for(let q=-3;q<=3;q++)if(!c[(y+j)*w+x+q]){k=0;break}t[y*w+x]=k}
 m={w,h,a,t};MS.set(im,m);return m};
let J=null;
function comeca(M){const W=M.W||MW,H=M.H||MH,L=[],s0=sway,o0=M.o;let q=null;/* pergunta ao próprio jogo que árvore vai em cada lugar */
 sway=function(im,dx,dy){if(!q)q=[im,dx,dy];};const T=[];try{for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=idx(x,y),o=o0[i];if(o!=='T'&&o!=='F')continue;q=null;try{if(!arvMapa61(o,x,y,x*16,y*16,0,0)&&!arauc(x,y,o))arvClassica(o,x,y,x*16,y*16,0,0)}catch(e){}if(q&&q[0].width<=1000)T.push({i,x,y,f:o==='F',im:q[0],dx:q[1],dy:q[2],b:y*16+16})}}finally{sway=s0;ctx.globalAlpha=1}
 return{M,W,H,T,k:T.length-1,cw:W*16+160,cov:new Uint8Array((W*16+160)*(H*16+240)),q:new Map(),e:S.est,n:nArv186(),o:[]}}
/* da frente para trás: marca o que cada uma tapa e anota o que sobra da próxima */
function passo(ms){const t0=performance.now();while(J.k>=0){const t=J.T[J.k--],m=molde(t.im),X=Math.round(t.dx)+80,Y=Math.round(t.dy)+200,cw=J.cw,C=J.cov;let x0=1e9,x1=-1,y0=1e9,y1=-1;
  for(let y=0;y<m.h;y++){const r=(Y+y)*cw+X;if(Y+y<0||r+m.w>C.length)continue;for(let x=0;x<m.w;x++)if(m.a[y*m.w+x]&&!C[r+x]){if(y<y0)y0=y;y1=y;if(x<x0)x0=x;if(x>x1)x1=x}}
  const F=4;if(x1<0)J.q.set(t.i,{w:t.im.width,h:t.im.height,q:[0,0,0,0]});else{const a=Math.max(0,x0-F)*4,b=Math.max(0,y0-F)*4,c=Math.min(t.im.width,(x1+1+F)*4),d=Math.min(t.im.height,(y1+1+F)*4);if((c-a)*(d-b)<t.im.width*t.im.height*.86)J.q.set(t.i,{w:t.im.width,h:t.im.height,q:[a,b,c-a,d-b]})}
  if(t.f)for(let y=0;y<m.h;y++){const r=(Y+y)*cw+X;if(Y+y<0||r+m.w>C.length)continue;for(let x=0;x<m.w;x++)if(m.t[y*m.w+x])C[r+x]=1}
  if(performance.now()-t0>ms)return false}return true}
setInterval(()=>{try{const M=MAP;if(!S||!ART.ready||!M||M.interior||M.mina||!M.o||nArv186()<35||performance.now()<8000)return;const R=REC186.get(M);if(R&&R.ok&&R.e===S.est&&R.n===nArv186()){J=null;return}if(!J||J.M!==M||J.e!==S.est||J.n!==nArv186()){J=comeca(M);return}if(passo(1.5)){REC186.set(M,{ok:1,e:J.e,n:J.n,q:J.q});J=null}}catch(e){J=null;avisoFalha('recorte186: '+e.message)}},34)}
/* moradores: o acabamento de cada pose fica pronto antes de a pessoa aparecer, começando por quem está no mapa */
{let L=null,k=0;setInterval(()=>{try{if(!S||!ART.ready||FILA161.length>1||performance.now()<9000||typeof W161==='undefined'||!W161)return;if(!L){L=Object.keys(ART).filter(q=>/^n_/.test(q)&&ART[q].width===96&&ART[q].height===128);const V=new Set(NPCS.filter(n=>NST[n.id]&&!NST[n.id].inside).map(n=>n.id));L.sort((a,b)=>(V.has(b.split('_')[1])?1:0)-(V.has(a.split('_')[1])?1:0));k=0}if(k>=L.length)return;for(let j=0;j<2&&k<L.length;j++){const im=ART[L[k++]];if(im&&!GENTE161.has(im)){VEZ161=Math.max(1,VEZ161);gente161(im)}}}catch(e){}},70)}
/* ---------- menus, avisos e telas por cima do jogo ----------
   O desfoque atrás do menu era refeito pelo navegador na tela inteira a cada quadro, com o mundo rodando a toda por trás.
   Agora a própria cena já sai desfocada e, parada atrás do menu, só é redesenhada umas 12 vezes por segundo. */
{const sem=new Set(['mTalk','abertura','tela31','mVisual']);let ult=0,fun=false;
const atras=()=>{for(let i=0;i<MODAIS.length;i++){const m=MODAIS[i];if(!m.classList.contains('hide')&&!sem.has(m.id))return true}return false};
{const _dw=drawWorld;drawWorld=function(now,dt){const f=!!R3&&!GL_PERDIDO&&atras()&&!CENA;if(f!==fun){fun=f;FUNDO186=f;ult=0}if(f){const t=performance.now();if(t-ult<83)return;ult=t}return _dw.apply(this,arguments)}}
const poe=()=>document.body.classList.toggle('gl186',!!R3);poe();setInterval(poe,3000)}
document.head.insertAdjacentHTML('beforeend',`<style>
html body.ui2.gl186 .modal:not(#abertura){-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
html body.ui2 #toast{background:rgba(16,28,22,.86)!important}html body.ui2 #label{background:rgba(16,28,22,.76)!important}html body.ui2 #notif .nt{background:rgba(16,28,22,.84)!important}html body.ui2 #lembrBanner{background:rgba(16,28,22,.88)!important}
html body.ui2 #toast,html body.ui2 #label,html body.ui2 #notif .nt,html body.ui2 #lembrBanner,html body.ui2 #placeBar,html body.ui2 #hud .panel,html body.ui2 #bottom #bar{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
.nt57{will-change:transform}
</style>`);
/* largura da tela guardada: perguntar ao navegador a cada quadro obrigava a refazer a conta da página */
{const mede=()=>{LCV186=cv.clientWidth||0;LARG186=innerWidth;ALT186=innerHeight};const _r=resize;resize=function(){const r=_r.apply(this,arguments);mede();return r};addEventListener('resize',()=>setTimeout(mede,60));if(window.ResizeObserver){let o=null,q=null;setInterval(()=>{if(q!==cv){q=cv;if(o)o.disconnect();o=new ResizeObserver(mede);o.observe(cv)}},1500)}else setInterval(mede,1500);mede()}
/* ---------- troca de mapa ----------
   O chão do outro mapa começa a ser pintado quando você chega perto da saída. Se ainda faltar algum pedaço na hora, a tela segue escura
   mais um instante, em vez de congelar. */
{let on=false,CH189=null,N189=0,T189=0;const F=$('fade'),liga=v=>{if(v!==on){on=v;F.classList.toggle('espera186',v)}};
document.head.insertAdjacentHTML('beforeend','<style>#fade.espera186{opacity:1!important;transition:none!important}</style>');
{const _dw=drawWorld;drawWorld=function(now,dt){if(MAP&&!MAP.interior&&!MAP.mina&&CH2ON&&ART.ready&&window.__c176&&!(typeof isoOn==='function'&&isoOn())){let p=true;try{if(ZOOM_FORA!==null){ZOOMT=ZOOM_FORA;ZOOM_FORA=null;resize();snapCam=true}p=__c176.pronto(MAP)}catch(e){avisoFalha('troca186: '+e.message)}if(!p){liga(true);snapCam=true;return}}
  if(M189.on&&ART.ready&&!FUNDO186){const M=MAP;if(CH189!==M){CH189=M;N189=0;T189=performance.now()}if(N189>=0&&(N189<40||performance.now()-T189<2500)){N189++;const F=M189.FRIO;F.on=true;F.falta=0;F.ate=performance.now()+7;snapCam=true;let r;try{r=_dw.apply(this,arguments)}finally{F.on=false}if(F.falta)liga(true);else{N189=-1;liga(false)}return r}}
  liga(false);return _dw.apply(this,arguments)}}
/* [de onde, lado, de, até, para onde, ladrilho da chegada] */
const L=()=>[[S,'r',6,10,VILA,2,8],[VILA,'l',6,11,S,S.W-2,8],[S,'d',10,14,MATA,12,1],[MATA,'u',9,16,S,12,S.H-2],[VILA,'d',14,21,LIT,17,1],[LIT,'u',14,21,VILA,17,VLH-2],[VILA,'r',14,20,SERRA,1,36],[SERRA,'l',33,40,VILA,VLW-2,16],[S,'u',32,35,TRILHA,6,TRH-3],[TRILHA,'d',4,10,S,33,3],[TRILHA,'r',4,10,ALTO,3,11],[ALTO,'l',8,14,TRILHA,TRW-3,6],[MATA,'d',22,29,BREJO,25,2],[BREJO,'u',22,29,MATA,25,36],[BREJO,'r',20,26,LIT,3,20],[LIT,'l',17,25,BREJO,BRW-3,22],[ALTO,'d',17,24,SERRA,GAL_ENT.x,GAL_ENT.y+1]];
setInterval(()=>{try{if(!S||!MAP||MAP.interior||MAP.mina||CENA||!window.__c176||!__c176.ok||paused())return;let m=null,md=15;for(const e of L()){if(e[0]!==MAP)continue;const d=dist117(e[1]),t=faixa117(e[1]);if(d<md&&t>e[2]-9&&t<e[3]+9){md=d;m=e}}if(m)__c176.prepara(m[4],m[5]*16+8,m[6]*16+12)}catch(e){}},180)}

/* ---------- capa, criação e filme ----------
   Eles cobrem a tela inteira. Pintar o mundo 60 vezes por segundo atrás deles só esquentava o celular e tirava fôlego da animação.
   Agora o mundo vai sendo preparado aos pouquinhos e depois descansa, até a hora de aparecer. */
{const _dw=drawWorld,el=$('tela31');let n=0,q=0,M=null;drawWorld=function(){if(!T31.modo||!el||el.classList.contains('hide')){n=q=0;return _dw.apply(this,arguments)}if(MAP!==M){M=MAP;n=0}if(window.__c176&&!__c176.ok&&!__c176.falhou&&performance.now()<25000||q++%(n<48?4:90))return;n++;return _dw.apply(this,arguments)}}

/* ---------- agenda dos moradores: o destino só muda com o relógio, não precisa ser perguntado 60 vezes por segundo ---------- */
{const memo=f=>{const M=new Map();let g=0;return function(n){const t=performance.now(),m=M.get(n.id);if(m&&t<m.t&&m.s===S.min&&m.p===MAP&&m.n===n)return m.v;const v=f.apply(this,arguments);M.set(n.id,{t:t+110+(g++%8)*9,s:S.min,p:MAP,n,v});return v}};
{const _n=npcTarget;npcTarget=function(n){const r=_n.apply(this,arguments);return Array.isArray(r)&&!n.regiao&&atrasArvore163(r[0],r[1])?[r[0],17.5+(NID5(n.id)%4)*.2]:r}}
npcTarget=memo(npcTarget);passeioDe=memo(passeioDe)}
/* ---------- a caneta da cena ----------
   Cada desenho passava por quatro camadas de conferência (tamanho da cena, fora da tela, recorte da água, relevo da luz), e várias delas
   perguntavam ao navegador onde a caneta estava. Agora é uma camada só, que sempre sabe onde está a caneta. */
{const c=CTX158,P=Object.getPrototypeOf(CTX158),nDI=P.drawImage,nST=P.setTransform,nSV=P.save,nRE=P.restore,mc=mctx,TI=TI173;
/* a matriz mora numa caixa fixa de números: guardar em variáveis soltas criava lixo a cada desenho */const KM=new Float64Array([1,0,0,1,0,0]),PI=new Float64Array(6*64);let np=0;
const base=()=>{if(KM[0]===AR&&KM[3]===AR&&KM[1]===0&&KM[2]===0&&KM[4]===-cxi&&KM[5]===-cyi){c.bs=true;c.lw=SW;c.lh=SHh}else c.bs=false};
c.setTransform=function(a,b,d,e,f,g){if(typeof a==='object'||a===undefined){const m=a||{a:1,b:0,c:0,d:1,e:0,f:0};nST.call(c,m.a,m.b,m.c,m.d,m.e,m.f);KM[0]=m.a/RS;KM[1]=m.b/RS;KM[2]=m.c/RS;KM[3]=m.d/RS;KM[4]=m.e/RS;KM[5]=m.f/RS;c.bs=false;return}
 KM[0]=a;KM[1]=b;KM[2]=d;KM[3]=e;KM[4]=f;KM[5]=g;base();if(RS===1)nST.call(c,a,b,d,e,f,g);else nST.call(c,a*RS,b*RS,d*RS,e*RS,f*RS,g*RS)};
c.save=function(){if(np<64)PI.set(KM,np*6);np++;nSV.call(c)};
c.restore=function(){if(np>0){np--;if(np<64)for(let i=0,j=np*6;i<6;i++)KM[i]=PI[j+i];base()}nRE.call(c)};
const mul=(a,b,d,e,f,g)=>{const a2=KM[0]*a+KM[2]*b,b2=KM[1]*a+KM[3]*b,c2=KM[0]*d+KM[2]*e,d2=KM[1]*d+KM[3]*e,e2=KM[0]*f+KM[2]*g+KM[4],f2=KM[1]*f+KM[3]*g+KM[5];KM[0]=a2;KM[1]=b2;KM[2]=c2;KM[3]=d2;KM[4]=e2;KM[5]=f2;c.bs=false};
{const f=P.translate;c.translate=function(x,y){mul(1,0,0,1,x,y);f.call(c,x,y)}}{const f=P.scale;c.scale=function(x,y){mul(x,0,0,y,0,0);f.call(c,x,y)}}
{const f=P.rotate;c.rotate=function(r){const s=Math.sin(r),k=Math.cos(r);mul(k,s,-s,k,0,0);f.call(c,r)}}{const f=P.transform;c.transform=function(a,b,d,e,g,h){mul(a,b,d,e,g,h);f.call(c,a,b,d,e,g,h)}}
{const f=P.resetTransform;c.resetTransform=function(){KM[0]=KM[3]=1/RS;KM[1]=KM[2]=KM[4]=KM[5]=0;c.bs=false;f.call(c)}}
/* v163: guarda onde a caneta estava e, se um desenho falhar no meio, põe tudo de volta */
{const visto=new Set();window.remenda163=function(q,e){if(!q)return{n:np,k:Array.from(KM),m:mc.getTransform()};while(np>q.n)c.restore();const k=q.k;c.setTransform(k[0],k[1],k[2],k[3],k[4],k[5]);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.filter='none';c.shadowBlur=0;mc.setTransform(q.m);mc.globalAlpha=1;
  const t=String(e&&e.message||e);if(!visto.has(t)&&visto.size<20){visto.add(t);console.warn('[objeto]',t,e&&e.stack)}}}
c.getTransform=function(){return{a:KM[0]*RS,b:KM[1]*RS,c:KM[2]*RS,d:KM[3]*RS,e:KM[4]*RS,f:KM[5]*RS}};
/* quem cair numa troca de tamanho recomeça do zero, como o navegador faz */
{const _r=resize;resize=function(){const w=scene.width,h=scene.height,r=_r.apply(this,arguments);np=0;if(scene.width!==w||scene.height!==h||resize.novo!==scene){KM[0]=KM[3]=1/RS;KM[1]=KM[2]=KM[4]=KM[5]=0;c.bs=false;resize.novo=scene}return r}}
/* recorte da água para o que é riscado na hora */
const opaca=s=>typeof s!=='string'||s[0]==='#'||(s=/,\s*([\d.]+)\)$/.exec(s))&&+s[1]>=.7,ok=()=>c.globalAlpha>.6&&c.globalCompositeOperation==='source-over';
const anota=(x,y,w,h)=>{TI.f=1;TI.X=(KM[0]*x+KM[2]*y+KM[4]+cxi)/AR;TI.Y=(KM[1]*x+KM[3]*y+KM[5]+cyi)/AR;TI.W=Math.abs(KM[0])*w/AR;TI.H=Math.abs(KM[3])*h/AR};
for(const k of['moveTo','arc','ellipse','roundRect','rect']){const f=P[k];if(f)c[k]=function(x,y){if(TI.on&&!TI.f){TI.x=x;TI.y=y}return f.apply(c,arguments)}}
for(const[k,st]of[['fill','fillStyle'],['stroke','strokeStyle']]){const f=P[k];c[k]=function(a,b){if(TI.on&&!TI.f&&!TI.s&&ok()&&opaca(c[st]))anota(TI.x||0,TI.y||0,0,0);return a===undefined?f.call(c):b===undefined?f.call(c,a):f.call(c,a,b)}}
{const f=P.fillRect;c.fillRect=function(x,y,w,h){if(c.bs){const X=x*AR-cxi,Y=y*AR-cyi;if(w>=0&&h>=0&&(X>=SW||Y>=SHh||X+w*AR<=0||Y+h*AR<=0))return}if(TI.on&&!TI.f&&!TI.s&&w*h>3&&ok()&&opaca(c.fillStyle))anota(x,y,w,h);f.call(c,x,y,w,h)}}
{const f=P.fillText;c.fillText=function(s,x,y,w){if(TI.on&&!TI.f&&!TI.s&&ok())anota(x,y,0,0);return w===undefined?f.call(c,s,x,y):f.call(c,s,x,y,w)}}
/* relevo do que está vivo e do que é feito de madeira, pedra e folha: mesma imagem, mesmo lugar, na camada da luz */
let LISTA=0,OBJ=false;const mST=(a,b,d,e,f,g)=>nST.call(mc,a*ESC,b*ESC,d*ESC,e*ESC,f*ESC,g*ESC),mBase=()=>mST(AR,0,0,AR,-cxi,-cyi);
function vivo(im,sx,sy,sw,sh,dx,dy,dw,dh,rec){if(c.globalAlpha<.5||c.globalCompositeOperation!=='source-over')return false;const W=Math.abs(KM[0])*dw+Math.abs(KM[2])*dh,H=Math.abs(KM[3])*dh+Math.abs(KM[1])*dw;if(W>150*AR||H>150*AR||H<3*AR)return false;const r=relevo160(im);if(!r)return false;
 mc.sujo112=true;if(!c.bs)mST(KM[0],KM[1],KM[2],KM[3],KM[4],KM[5]);if(rec){const p=r.width/im.width,q=r.height/im.height;nDI.call(mc,r,sx*p,sy*q,sw*p,sh*q,dx,dy,dw,dh)}else nDI.call(mc,r,dx,dy,dw,dh);if(!c.bs)mBase();
 if(ROT160.length<130){let x0=KM[0]*dx+KM[2]*dy,x1=x0,y0=KM[1]*dx+KM[3]*dy,y1=y0;for(let k=1;k<4;k++){const X=dx+(k&1?dw:0),Y=dy+(k&2?dh:0),q=KM[0]*X+KM[2]*Y,z=KM[1]*X+KM[3]*Y;if(q<x0)x0=q;if(q>x1)x1=q;if(z<y0)y0=z;if(z>y1)y1=z}ROT160.push([(x0+KM[4]+cxi)/AR,(y0+KM[5]+cyi)/AR,(x1+KM[4]+cxi)/AR,(y1+KM[5]+cyi)/AR])}return true}
function coisa(im,r,sx,sy,sw,sh,dx,dy,dw,dh,rec){if(c.globalAlpha<.5)return false;mc.sujo112=true;if(!c.bs)mST(KM[0],KM[1],KM[2],KM[3],KM[4],KM[5]);if(rec){const p=r.width/im.width,q=r.height/im.height;nDI.call(mc,r,sx*p,sy*q,sw*p,sh*q,dx,dy,dw,dh)}else nDI.call(mc,r,dx,dy,dw,dh);if(!c.bs)mBase();return true}
c.drawImage=function(im,a,b,d,e,f,g,h,i){const n=arguments.length,rec=n===9;let dx,dy,dw,dh;if(n===5){dx=a;dy=b;dw=d;dh=e}else if(rec){dx=f;dy=g;dw=h;dh=i}else{dx=a;dy=b;dw=im.width;dh=im.height}
 if(c.bs){const X=dx*AR-cxi,Y=dy*AR-cyi,W=dw*AR,H=dh*AR;if(W>=0&&H>=0&&(X>=SW||Y>=SHh||X+W<=0||Y+H<=0)){if(LISTA)MARC160=false;return}}
 let fau=false;if(LISTA){if(VIVO160&&im.width===96)im=gente161(im);else if(n===5&&im.width===64&&im.height===48&&FAU160.has(im)){const T=mata161(im);if(T&&T[0]){const q=T[1];im=T[0];dx=dx+dw/2-q[2]*.5;dy=dy+dh-1-q[3]*.5;dw=q[0]*.5;dh=q[1]*.5;fau=true}}}
 if(TI.on&&!TI.f&&!TI.s&&im.width>15&&ok())anota(dx,dy,dw,dh);
 c.nd++;if(rec)nDI.call(c,im,a,b,d,e,dx,dy,dw,dh);else nDI.call(c,im,dx,dy,dw,dh);
 if(LISTA){let m;if(fau||VIVO160||FAU160.has(im))m=vivo(im,a,b,d,e,dx,dy,dw,dh,rec);else{const r=OBJ&&NOR162.get(im);m=r?coisa(im,r,a,b,d,e,dx,dy,dw,dh,rec):false}MARC160=m;if(m)TI.m=1}};
lista160=function(list){if(!on160()){window.roda173?roda173(list):list.forEach(o=>o.d());return}if((FAUN160++)%240===0)fauna160();const m0=MASK71,l0=LISTA;LISTA=1;OBJ=QLV>1;MASK71=1;
 try{window.roda173?roda173(list):list.forEach(o=>o.d())}finally{MASK71=m0;LISTA=l0;MARC160=false;VIVO160=0}}}

/* ---------- retratos de uma lista: aparecem em sequência, sem segurar a tela na primeira vez ---------- */
{const _r=retratoDoll,Q=[];let on=false;const anda=()=>{const t0=performance.now();while(Q.length&&performance.now()-t0<5){const[c,id]=Q.shift();if(c.isConnected)try{_r(c,id)}catch(e){}}on=Q.length>0;if(on)requestAnimationFrame(anda)};
retratoDoll=function(c,id){if(c&&c.dataset&&c.dataset.n===id&&c.closest('#dBody')){Q.push([c,id]);if(!on){on=true;requestAnimationFrame(anda)}return}return _r.apply(this,arguments)}}
/* ---------- bolsões fechados pelo mato: a conferência de cada manhã é feita aos poucos (3 ms por vez), um mapa depois do outro ---------- */
{let k=9,i=0,G=null,t=0;const L=()=>[['VILA',VILA],['MATA',MATA],['SERRA',SERRA],['LIT',LIT],['ALTO',ALTO],['TRILHA',TRILHA],['BREJO',BREJO]];
const passo=()=>{t=0;const q=L()[k];if(!q)return;const M=q[1];try{if(!M||!M.g||!M.o){k++;i=0;G=null}else{const W=M.W||MW,H=M.H||MH,n=W*H;if(!G||G.length!==n){G=new Uint8Array(n);i=0}
  const M0=MAP,t0=performance.now();MAP=M;try{while(i<n&&performance.now()-t0<3)for(let j=0;j<24&&i<n;j++,i++)G[i]=solid(i%W,i/W|0)?2:1}finally{MAP=M0}if(i>=n){abreBolsoes71(q[0],G);k++;i=0;G=null}}}catch(e){k++;i=0;G=null}t=setTimeout(passo,45)};
window.manha186=()=>{k=0;i=0;G=null;if(!t)t=setTimeout(passo,1500)}}
/* ---------- inglês que faltava na visita da senhora do lume ---------- */
for(const[a,b]of[['Senhora do lume','Lady of the Flame'],['A semente do viajante','The traveler\'s seed'],
['Até que enfim. Andei muito pra achar esta porteira. Não pergunte meu nome: hoje eu sou só quem entrega.','At last. I walked a long way to find this gate. Don\'t ask my name: today I am only the one who delivers.'],
['Quem me mandou foi o senhor do banco de trás. Aquele que te deixou a escritura. Ele disse que à terra ainda faltava um coração.','The gentleman from the back seat sent me. The one who left you the deed. He said this land was still missing a heart.'],
['Mochila cheia: a semente entra assim que abrir um espaço.','Backpack full: the seed will go in as soon as there is room.'],['Você recebeu: Semente do Viajante','You received: Traveler\'s Seed'],
['É a única que existe neste mundo. Não se vende, não se troca, não se joga fora.','It is the only one in this world. You can\'t sell it, trade it or throw it away.'],
['Vou acordar um canteiro de pedras aqui ao lado da casa. Plante lá. A roça não alcança, e a casa pode crescer à vontade que não encosta.','I will wake a ring of stones here beside the house. Plant it there. The fields won\'t reach it, and the house can grow as much as it likes without touching it.'],
['Ela não pede rega. Cresce em quatro luas: broto, muda, árvore e, na quarta, o esplendor. E veste cada estação do seu jeito.','It asks for no water. It grows over four moons: sprout, sapling, tree and, on the fourth, its full splendor. And it wears each season in its own way.'],
['Quando o cansaço pesar, toque nela e cochile. O corpo se refaz devagar, e a hora passa. Quanto maior a árvore, melhor o descanso.','When you feel worn out, tap it and take a nap. Your body recovers slowly, and time goes by. The bigger the tree, the better the rest.'],
['Só não abuse: cada dia ela dá o que pode, e sua cama continua sendo sua cama. Minha parte acabou. Não me espere de volta.','Just don\'t overdo it: each day it gives what it can, and your bed is still your bed. My part is done. Don\'t wait for me to return.'],
['"Cuide bem dela."','"Take good care of it."']])try{tx148(a,b)}catch(e){}
