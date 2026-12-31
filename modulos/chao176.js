let MM186=null;
/* ===== v156 · CHÃO 176: o chão de todos os mapas refeito, com o dobro de pontos =====
   Capim em touceiras, terra seca com torrões, trilha com pedrinhas, calçamento de pedra cortada à mão com musgo na junta, areia com ondas,
   folhas caídas na mata. Beiradas em curva, com o capim caindo por cima da trilha e barranquinho na margem do rio.
   Fica pronto em pedaços de 8x8 ladrilhos: um ajudante pinta os próximos em segundo plano enquanto você anda. */
/* esta função não usa nada de fora: roda igual aqui e no ajudante */
function pintor176(){const E={M:{},T:null};
 const bil=(F,x,y)=>{let u=x/4-.5,v=y/4-.5;const w=F.w,h=F.h;u=u<0?0:u>w-1.001?w-1.001:u;v=v<0?0:v>h-1.001?h-1.001:v;const i=u|0,j=v|0,a=u-i,b=v-j,k=j*w+i,A=F.a;return(A[k]*(1-a)+A[k+1]*a)*(1-b)+(A[k+w]*(1-a)+A[k+w+1]*a)*b};
 const T=(s,x,y)=>E.T[((s>>2)*512+(y&511))*2048+(s&3)*512+(x&511)],TX=(s,x,y)=>T(s,x,y)>>4;/* 0 capim 1 mata 2 terra 4 trilha 5 areia 6 pedra · 3 e 7 são ruídos */
 E.pinta=function(id,x0,y0,w,h,U,K){const M=E.M[id],{W,H,tt,FA,FP,dep,pal,sit}=M,PG=pal.g,PM=pal.m,PT=pal.t,PP=pal.p,PA=pal.a,PC=pal.c,AG=pal.ag,MA=pal.mar,BA=pal.ba,G=W+4;let agua=0;
  const tp=(a,b)=>a<-2||b<-2||a>=W+2||b>=H+2?0:tt[(b+2)*G+a+2],dw=(a,b)=>a<0||b<0||a>=W||b>=H?0:dep[b*W+a],W2=W*32,H2=H*32;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const px=x0+i,py=y0+j,o=j*w+i;if(K&&!(px&1)&&!(py&1))K[(j>>1)*(w>>1)+(i>>1)]=0;
   const wx=(px+.5)/2,wy=(py+.5)/2,tx=px>>5,ty=py>>5,t0=tp(tx,ty),nf=T(3,px,py)/255-.5,ng=T(7,px,py)/255-.5;let c;
   const fa0=bil(FA,wx,wy);
   if(fa0>.04){const mar=t0===6||tp(tx+1,ty)===6||tp(tx-1,ty)===6||tp(tx,ty+1)===6||tp(tx,ty-1)===6,fa=fa0>.97?1:fa0+nf*(mar?.26:.15)+ng*(mar?.24:.13);
    if(fa>=.5||t0===7){agua=1;const u=wx/16-.5,v=wy/16-.5,ux=Math.floor(u),vy=Math.floor(v),a=u-ux,b=v-vy,su=a*a*(3-2*a),sv=b*b*(3-2*b),d=dw(ux,vy)*(1-su)*(1-sv)+dw(ux+1,vy)*su*(1-sv)+dw(ux,vy+1)*(1-su)*sv+dw(ux+1,vy+1)*su*sv+nf*.55+ng*.35+((px+py)&1)*.05;
     if(!mar&&t0!==7&&fa<.93){/* barranquinho: do lado de cima da água aparece a terra da margem */const s=fa-bil(FA,wx,wy-3.4)-nf*.15-ng*.13,ac=bil(FA,wx,wy-3.4)+nf*.15+ng*.13;if(ac<.5&&s>.02){const q=bil(FA,wx,wy-1.2)+nf*.15+ng*.13;let z=q<.5?1:3;z+=(T(4,px,py*2)>>4)>4?1:0;if(((px*7+(T(3,px,0)>>3))%23)===0)z=0;if(bil(FA,wx,wy-2.8)+nf*.15+ng*.13>=.5)z=0;U[o]=BA[z];continue}}
     const P=mar?MA:AG;let k=fa<.55?(mar?5:4):d<1.05?(mar?4:3):d<1.6?(mar?3:2):d<2.3?(mar?2:1):d<3.1?1:0;if(k<4&&k>0){const r=T(3,(px>>1)+(py>>2),py*2)/255;if(r>.80&&((px>>2)+py*3)%7<3)k++}
     U[o]=P[k];if(K&&!(px&1)&&!(py&1)&&t0!==7&&fa>=.5)K[(j>>1)*(w>>1)+(i>>1)]=0xffffffff;continue}
    if(mar&&fa>.40&&(t0===3||t0===6)){U[o]=PA[fa>.46?12:13];continue}
    if(!mar&&fa>.455){U[o]=BA[fa>.48?5:6];continue}/* fio escuro da beira */
   }
   /* tipo do ladrilho com a divisa um pouco torta */
   const jx=Math.floor((wx+nf*5+ng*3)/16),jy=Math.floor((wy+ng*5-nf*3)/16);let t=tp(jx,jy);if(t===5||t===6||t===7||t===8)t=t0;if(t===5||t===6||t===7||t===8)t=9;
   const fp0=bil(FP,wx,wy);let pav=0;
   if(fp0>.03){const lg=TX(0,px,py),e=nf*.24+ng*.10-(lg-2)*.022,fp=fp0>.985?1:fp0+e;
    if(fp>.5){pav=1;let q=t0;if(q!==1&&q!==2&&q!==3){let m=1e9;for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const z=tp(tx+a,ty+b);if(z===1||z===2||z===3){const X=Math.max(0,Math.abs((tx+a+.5)*16-wx)-8),Y=Math.max(0,Math.abs((ty+b+.5)*16-wy)-8),r=X*X+Y*Y;if(r<m){m=r;q=z}}}}else{const z=tp(jx,jy);if(z>=1&&z<=3&&z!==q&&(q===1||z===1))q=z}
     let sh=0;if(fp0<.93){const b=bil(FP,wx,wy-1.9)+e,b2=bil(FP,wx-1.2,wy-.6)+e;if(b<.5)sh=bil(FP,wx,wy-.9)+e<.5?3:2;else if(b2<.5)sh=1}
     if(q===2){const l=TX(6,px,py);if(sh&&l>3)c=PC[Math.max(4,l-sh)];else c=PC[l]}else if(q===3){c=PA[Math.max(0,TX(5,px,py)-(sh>>1))]}else{const l=TX(4,px,py);c=PP[l>7?Math.max(8,l-(sh?1:0)):Math.max(0,l-sh)]}
     U[o]=c;continue}
    if(fp0>.30){/* capim pendurado na beira: fio escuro embaixo, pontas claras em cima */const ab=bil(FP,wx,wy+.75)+e,ac=bil(FP,wx,wy-.75)+e;let l=lg;if(ab>.5)l=0;else if(bil(FP,wx,wy+2.2)+e>.5)l=Math.min(7,l+2);else if(ac>.5)l=Math.min(7,l+1);else if(fp>.40)l=Math.max(0,l-1);
     if(t!==4&&!(sit&&l===lg&&fp<.36)){U[o]=PG[l];continue}}}
   if(t===4||t===0){c=PM[TX(1,px,py)]}
   else if(sit){const m=sit.a[Math.min(sit.h-1,wy/2|0)*sit.w+Math.min(sit.w-1,wx/2|0)],a=wx/2-(wx/2|0),b=wy/2-(wy/2|0),i0=Math.min(sit.h-2,wy/2|0)*sit.w+Math.min(sit.w-2,wx/2|0),A=sit.a,f=(q)=>(A[q]*(1-a)+A[q+1]*a)*(1-b)+(A[q+sit.w]*(1-a)+A[q+sit.w+1]*a)*b,v=f(i0)+nf*.035-(TX(0,px,py)-2)*.004;
     if(v>.505){const v2=f(Math.min(A.length-sit.w-2,i0+sit.w))+nf*.035;let l=TX(0,px,py);if(v<.509)l=0;else if(v<.52&&v2<v)l=Math.min(7,l+1);c=PG[l]}else{let l=TX(2,px,py);if(v>.498)l=Math.max(0,l-2);else if(v>.47)l=Math.min(7,l+1);c=PT[l]}}
   else c=PG[TX(0,px,py)];
   U[o]=c}
  return agua};
 return E}
{const E=pintor176(),BL=new Map(),SOB=[],B8=8,PX=256,PG=PX+4;let IDM=0,VER=0,ATUAL=null,W=null,PEND=new Set(),PRONTO=false;const DADOS=new WeakMap();window.__c176={devolve:(...L)=>devolve(...L),folga:()=>folga187(),troca,trocaP,E,BL,PEND,DADOS,prepara:(...a)=>prepara(...a),pronto:M=>pronto(M),pede:(...a)=>pede(...a),dados:M=>troca(M),get W(){return W},oito:(p)=>oito(p),get ok(){return PRONTO}};
const u32=c=>(255<<24|c[2]<<16|c[1]<<8|c[0])>>>0,mix=(a,b,k)=>a.map((v,i)=>Math.round(v+(b[i]-v)*k)),U=l=>Uint32Array.from(l.map(u32)),hx=l=>l.map(hx3);
/* cinco tons viram oito: mais escuro embaixo da folha e a ponta que pega sol */
const NEVE_=['#8ea2b4','#a8bac8','#c4d2de','#d8e2ea','#e6eef4','#f0f5f9','#f8fbfd','#ffffff'].map(hx3),oito=(p,q)=>S.est===3?NEVE_:[mix(p[0],[10,24,20],.34),p[0],mix(p[1],p[2],.72),mix(p[2],p[3],.55),p[3],p[4],mix(p[4],[255,252,190],.26),mix(p[4],[255,252,200],q==null?.5:q)];
const MATA=[hx(['#14290f','#1b3814','#234819','#2d581f','#3c6a28','#5c7c30','#80803a','#a8743a']),hx(['#122a12','#183a18','#20491e','#2a5a26','#38702e','#568436','#76883a','#9a7a3a']),hx(['#2c2212','#3c2e16','#4c3a1a','#604a20','#7c5c26','#a4702c','#c8842e','#e0a040']),hx(['#7c8c9c','#94a4b2','#aebcc8','#c4d0da','#d8e2ea','#e6eef4','#f2f6fa','#ffffff'])];
const PEDRA=[hx(['#2a2826','#38332e','#355424','#588a34','#5a524a','#6c6258','#7e7366','#908474','#a29684','#b4a894','#c8bca8','#ded4c0']),null,hx(['#2a2420','#3a2f26','#5a4c20','#8c6c2a','#5e5248','#706254','#827262','#948270','#a69480','#b8a690','#ccbaa4','#e0d0ba']),hx(['#5c646e','#707a86','#a8b6c4','#dce6ee','#6c7078','#80868e','#949aa2','#a8aeb6','#bcc2ca','#d0d6dc','#e2e8ee','#f8fcff'])];PEDRA[1]=PEDRA[0];
const TRI=[hx(['#5e3c20','#76502c','#8c6236','#a07440','#b2864c','#c4985a','#d6ac6c','#e6c284','#66625e','#8a8680','#b0aaa0','#d8d2c4']),null,hx(['#5a3420','#74482a','#8c5a34','#a06c40','#b47e4e','#c6905e','#d8a674','#e8bc8c','#66605a','#8a847c','#b0a89c','#d8d0c2']),hx(['#76706c','#8e8883','#a69f99','#bab4ae','#ccc7c2','#dcd8d4','#eae7e4','#f8f7f5','#6c7078','#949aa2','#bcc2ca','#f0f4f8'])];TRI[1]=TRI[0];
const TRIS=[hx(['#9a6c38','#b0824a','#c2955a','#d0a468','#dcb276','#e6c088','#f0ce9a','#f8dcb0','#7a6c5e','#a0927e','#c4b69e','#eadcc4']),null,hx(['#8c5434','#a26a46','#b67e56','#c68e64','#d49e74','#e0ae86','#ecc09a','#f6d2b0','#766458','#9c8a7a','#c2b09c','#e8d6c2']),TRI[3]];TRIS[1]=TRIS[0];
const AREIA=hx(['#b08448','#c49a5c','#d4ac6c','#e0bc80','#eaca90','#f2d6a2','#f8e2b6','#fdeccc','#c47a62','#e6b4a4','#f2e0d0','#ffffff','#a8824e','#bc9660']);
const BARRO=[hx(['#2a1a10','#3e2817','#543822','#6e4a2c','#86603a','#1c3014','#2c481c']),null,null,hx(['#3a3430','#524a44','#6c635c','#867d76','#a29a94','#7e92a4','#a4b4c2'])];BARRO[1]=BARRO[0];BARRO[2]=hx(['#2a1a10','#3e2817','#543822','#6e4a2c','#86603a','#3c2c12','#584218']);
const SOLO=[hx(['#5a3a20','#74492a','#8c5a32','#a26c3c','#b57d49','#c79159','#d9a86f','#eecb94']),hx(['#5c3a1c','#784a26','#925c2e','#aa7038','#be8446','#d09a58','#e2b26e','#f4d294']),hx(['#54301e','#6e4028','#884e30','#9e603a','#b27246','#c48656','#d69e6c','#ecc292']),null];
const COD={p:1,c:2,a:3,h:4,w:5,q:6,n:7,z:8,s:8,t:9};
function* campoG(M,fn){const W=M.W||MW,H=M.H||MH,w=W*4,h=H*4;let a=new Float32Array(w*h),b=new Float32Array(w*h);for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(fn(M.g[idx(x,y)],x,y))for(let j=0;j<4;j++)a.fill(1,(y*4+j)*w+x*4,(y*4+j)*w+x*4+4);
  for(let p=0;p<3;p++){yield;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const k=y*w+x;b[k]=(a[x?k-1:k]+a[k]+a[x<w-1?k+1:k])/3}yield;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const k=y*w+x;a[k]=(b[y?k-w:k]+b[k]+b[y<h-1?k+w:k])/3}}yield;return{a,w,h}}
function dados(M){const g=dadosG(M);for(;;){const r=g.next();if(r.done)return r.value}}
function* dadosG(M){const W=M.W||MW,H=M.H||MH,e=S.est,G=W+4,tt=new Uint8Array(G*(H+4)),pg=M.pg61?M.pg61[e]:M.alto?PI2_ALTO[e]:PI33.grama[e];for(let y=0;y<H;y++)for(let x=0;x<W;x++)tt[(y+2)*G+x+2]=COD[M.g[idx(x,y)]]||9;
  /* fora do mapa repete a beirada */for(let y=-2;y<H+2;y++)for(let x=-2;x<W+2;x++)if(x<0||y<0||x>=W||y>=H)tt[(y+2)*G+x+2]=tt[(Math.min(H-1,Math.max(0,y))+2)*G+Math.min(W-1,Math.max(0,x))+2];
  yield;const FA=yield* campoG(M,g=>g==='w'||g==='q'||g==='n'),FP=yield* campoG(M,(g,x,y)=>g==='p'||g==='c'||g==='a'||g==='q'||(g==='n'&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>'pca'.includes(M.g[idx(x+a,y+b)]||'-')))),dep=prof2(M),C=CH2MAP.get(M)||(CH2MAP.set(M,{}),CH2MAP.get(M));C.F=FA;C.D=dep;C.ok=true;C.est=e;
  let sit=null;if(M===S){const w=W*8+2,h=H*8+2,a=new Float32Array(w*h);for(let y=0;y<h;y++){if(y%12===0)yield;for(let x=0;x<w;x++)a[y*w+x]=sm62(x*2/44+3.1,y*2/44+7.3)*.62+sm62(x*2/15+11,y*2/15+5)*.28+sm62(x*2/5+40,y*2/5+9)*.1}sit={a,w,h}}
  const m=e===3?PI2_MAR:PI2_MAR;return{W,H,tt,FA,FP,dep,sit,pal:{g:U(oito(pg,e===3?.6:null)),m:U(MATA[e]),t:U(e===3?NEVE_.map(c=>mix(c,[214,222,236],.25)):SOLO[e]),p:U(M===S?TRIS[e]:TRI[e]),a:U(AREIA),c:U(PEDRA[e]),ag:U(PI33.agua),mar:U(m),ba:U(BARRO[e])}}}
/* retrato do terreno que muda a forma do chão (sem contar roça e rega) */
/* igual à troca, mas sem pressa: devolve nada enquanto a conta não termina */
let AOS=null;function trocaP(M){const D=DADOS.get(M);if(D&&D.e===S.est&&D.n===M.g.length)return troca(M);if(AOS&&AOS.M===M&&AOS.e===S.est){if(!AOS.d)return null;const d=AOS.d;AOS=null;return troca(M,d)}const J=AOS={M,e:S.est,g:dadosG(M),d:null},passo=()=>{if(AOS!==J)return;const t0=performance.now();do{const r=J.g.next();if(r.done){J.d=r.value;return}}while(performance.now()-t0<2);M189.fila(passo)};M189.fila(passo);return null}
function troca(M,pre){const D=DADOS.get(M),e=S.est;if(D&&D.e===e&&D.n===M.g.length){let s=0;const g=M.g,W=M.W||MW,H=M.H||MH;if(D.passo++%20)return D;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const q=COD[g[y*64+x]]||9;s=(s*31+(q===9?4:q))|0}if(s===D.s)return D;if(!D.s1){D.s1=1;D.s=s;return D}}
  const d=pre||dados(M),n=++IDM,an=D?D.id:-1;let s=0;for(let y=0;y<d.H;y++)for(let x=0;x<d.W;x++){const q=COD[M.g[y*64+x]]||9;s=(s*31+(q===9?4:q))|0}if(an>=0)delete E.M[an];E.M[n]=d;const N={id:n,e,n:M.g.length,s,s1:1,passo:1,W:d.W,H:d.H};DADOS.set(M,N);if(W)W.postMessage({k:'mapa',id:n,d,fora:an});if(M===ATUAL){if(W&&BL.size){PEND.clear();for(const b of BL.values())b.vel=b.ok}else solta()}return N}
function solta(){for(const b of BL.values()){if(b.L){LIV.push(b.L);b.L=null}SOB.push(b)}BL.clear();PEND.clear()}const LIV=[];
const roca=(M,x,y)=>x>=0&&y>=0&&x<(M.W||MW)&&y<(M.H||MH)&&M.g[idx(x,y)]==='t';
/* roça por cima: canteiros prontos, em ladrilhos */
function canteiros(M,b){let s=7;const X=b.x*8,Y=b.y*8;for(let y=Y-1;y<Y+9;y++)for(let x=X-1;x<X+9;x++)if(roca(M,x,y)){const i=idx(x,y);s=(Math.imul(s,31)+(x-X+1)*16+(y-Y+1)*256+(M.wet&&M.wet[i]?1:0)+(M===S&&S.adubo&&S.adubo[i]||0)*2+((roca(M,x,y-1)?1:0)|(roca(M,x+1,y)?2:0)|(roca(M,x,y+1)?4:0)|(roca(M,x-1,y)?8:0))*4096)|0}return s}
const devolve=(...L)=>{if(!W)return;const b=L.filter(x=>x&&x.byteLength);if(b.length)try{W.postMessage({k:'volta',b},b)}catch(e){}};
function recebe(b,buf,ag,mk){b.base=b.base||tela(PG);b.base.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(buf),PG,PG),0,0);b.ag=ag;if(ag){b.m=b.m||tela(PG/2);b.m.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(mk),PG/2,PG/2),0,0)}devolve(buf,mk);b.ok=true;b.vel=false;b.sig=null;b.tp=-1e9;b.tem=undefined}
const tela=n=>{const c=document.createElement('canvas');c.width=c.height=n;return c};
function novo(x,y){let b=SOB.pop();if(!b){b={c:tela(PG)};b.g=b.c.getContext('2d');b.g.imageSmoothingEnabled=false}b.x=x;b.y=y;b.ok=false;b.vel=false;b.pd=0;b.sig=null;b.ag=0;b.m2ok=false;b.tp=-1e9;b.pon=null;BL.set(x+y*100,b);return b}
function pede(D,x,y,ja){const k=x+y*100;let b=BL.get(k);if(!b)b=novo(x,y);b.uso=performance.now();if(b.ok){if(b.vel&&!PEND.has(k)&&W){PEND.add(k);W.postMessage({k:'bloco',id:D.id,x,y,q:k})}return b}
  if(!W||ja&&b.pd&&b.uso-b.pd>1800){const buf=new Uint32Array(PG*PG),mk=new Uint32Array(PG*PG/4),ag=E.pinta(D.id,x*PX-2,y*PX-2,PG,PG,buf,mk);recebe(b,buf.buffer,ag,mk.buffer)}
  else if(!PEND.has(k)){PEND.add(k);b.pd=b.uso;W.postMessage({k:'bloco',id:D.id,x,y,q:k})}return b}
{const i=new Image();i.onload=()=>{try{const c=document.createElement('canvas');c.width=2048;c.height=1024;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0);const d=g.getImageData(0,0,2048,1024).data,t=new Uint8Array(2048*1024);for(let k=0;k<t.length;k++)t[k]=d[k*4]+4;for(let y=0;y<1024;y++)for(let x=1536;x<2048;x++)t[y*2048+x]-=4;E.T=t;PRONTO=true;c.width=1;i.onload=null;i.removeAttribute('src');
    try{const src='const LV={},pega=n=>{const l=LV[n*4],b=l&&l.pop();if(b){const u=new Uint32Array(b);u.fill(0);return u}return new Uint32Array(n)};const E=('+pintor176.toString()+')();onmessage=e=>{const m=e.data;if(m.k==="volta"){for(const b of m.b)if(b.byteLength){const l=LV[b.byteLength]||(LV[b.byteLength]=[]);if(l.length<12)l.push(b)}}else if(m.k==="tex")E.T=m.t;else if(m.k==="mapa"){delete E.M[m.fora];E.M[m.id]=m.d}else if(m.k==="mini"&&E.M[m.id]){for(let i=m.de;i<m.ate;i++){const x=i%m.nx,y=i/m.nx|0,b=pega(16384),k=pega(4096);E.pinta(m.id,x*128,y*128,128,128,b,k);(LV[16384]||(LV[16384]=[])).push(k.buffer);postMessage({mini:1,id:m.id,x,y,i,fim:i===m.ate-1,b:b.buffer},[b.buffer])}}else if(E.M[m.id]){const P='+PX+',Q=P+4,b=pega(Q*Q),k=pega(Q*Q/4),a=E.pinta(m.id,m.x*P-2,m.y*P-2,Q,Q,b,k);postMessage({id:m.id,q:m.q,a,b:b.buffer,k:k.buffer},[b.buffer,k.buffer])}}',w=new Worker(URL.createObjectURL(new Blob([src],{type:'text/javascript'})));w.onerror=()=>{W=null;PEND.clear()};w.onmessage=e=>{const d=e.data;window.M189.fila(()=>chega189(e),!d.mini||!$('mMapa32').classList.contains('hide'))};const chega189=e=>{const m=e.data,D=MAP&&DADOS.get(MAP);if(m.mini){window.mini185&&mini185(m);return}if(PRE&&m.id===PRE.id&&(!D||D.id!==m.id||MAP!==ATUAL)){PRE.voo--;PRE.Q.set(m.q,m);return}PEND.delete(m.q);const b=D&&D.id===m.id&&BL.get(m.q);if(b&&(!b.ok||b.vel))recebe(b,m.b,m.a,m.k);else devolve(m.b,m.k)};w.postMessage({k:'tex',t});W=w}catch(e){W=null}}catch(e){__c176.falhou=true;avisoFalha('chao176: '+e.message)}};i.onerror=()=>{__c176.falhou=true};i.src='icones/mundo/chao.png'}
/* v158: entrada em mapa. PRE guarda o chão do mapa vizinho pintado com antecedência */
let PRE=null,ENT=null;
function entra(M){ATUAL=M;const v=DADOS.get(M);if(v)v.passo=0;solta();const D=troca(M);if(PRE&&PRE.id===D.id)for(const[k,m]of PRE.Q){const b=BL.get(k)||novo(k%100,k/100|0);if(!b.ok)recebe(b,m.b,m.a,m.k)}larga189(PRE);PRE=null;return D}
function larga189(p){if(p)for(const m of p.Q.values())devolve(m.b,m.k)}
/* pedaços de chão à vista de quem está em (px,py) */
function janela(D,px,py){const vw=cv.width/scale,vh=cv.height/scale,mw=D.W*16,mh=D.H*16,cx=vw>=mw?(mw-vw)/2:Math.max(0,Math.min(mw-vw,px-vw/2)),cy=vh>=mh?(mh-vh)/2:Math.max(0,Math.min(mh-vh,py-12-vh/2)),L=[];for(let y=Math.max(0,Math.floor((cy-24)/128));y<=Math.min(Math.ceil(D.H/8)-1,Math.floor((cy+vh+24)/128));y++)for(let x=Math.max(0,Math.floor((cx-24)/128));x<=Math.min(Math.ceil(D.W/8)-1,Math.floor((cx+vw+24)/128));x++)L.push([x,y]);const mx=px/128-.5,my=py/128-.5;return L.sort((a,b)=>Math.hypot(a[0]-mx,a[1]-my)-Math.hypot(b[0]-mx,b[1]-my))}
function folga187(){if(!W||!PRONTO||!MAP||MAP!==ATUAL||!chao2Ativo())return;const D=troca(MAP),mw=D.W*16,mh=D.H*16,f=Math.max(1,(window.zoomMax165?zoomMax165():ZOOMT)/ZOOMT),vw=VW*f,vh=VH*f,cx=vw>=mw?(mw-vw)/2:Math.max(0,Math.min(mw-vw,S.px-vw/2)),cy=vh>=mh?(mh-vh)/2:Math.max(0,Math.min(mh-vh,S.py-12-vh/2)),L=[];for(let y=Math.max(0,Math.floor(cy/128));y<=Math.min(Math.ceil(D.H/8)-1,Math.floor((cy+vh)/128));y++)for(let x=Math.max(0,Math.floor(cx/128));x<=Math.min(Math.ceil(D.W/8)-1,Math.floor((cx+vw)/128));x++)L.push([x,y]);const mx=S.px/128-.5,my=S.py/128-.5;L.sort((a,b)=>Math.hypot(a[0]-mx,a[1]-my)-Math.hypot(b[0]-mx,b[1]-my));for(const[x,y]of L.slice(0,36))pede(D,x,y,false)}
function prepara(M,px,py){if(!W||!PRONTO||M===ATUAL||PEND.size||ENT)return;const D=trocaP(M);if(!D)return;if(!PRE||PRE.id!==D.id){larga189(PRE);PRE={id:D.id,Q:new Map(),F:new Set(),voo:0}}for(const[x,y]of janela(D,px,py)){if(PRE.voo>=2)return;const k=x+y*100;if(PRE.F.has(k))continue;PRE.F.add(k);PRE.voo++;W.postMessage({k:'bloco',id:D.id,x,y,q:k})}}
/* falta chão para mostrar o mapa em que se acabou de entrar? */
function pronto(M){if(!PRONTO&&!__c176.falhou&&performance.now()<25000)return false;if(!PRONTO||!W)return true;if(ATUAL!==M){entra(M);ENT={t:performance.now()}}if(!ENT)return true;const D=troca(M);let f=0;for(const[x,y]of janela(D,S.px,S.py))if(!pede(D,x,y,false).ok)f++;if(!f||performance.now()-ENT.t>2600){ENT=null;return true}return false}
{const _d=chao2Desenha;chao2Desenha=function(now){if(!chao2Ativo())return;if(!PRONTO)return _d.apply(this,arguments);const M=MAP;let D;try{if(ATUAL!==M)entra(M);D=troca(M)}catch(e){avisoFalha('chao176: '+e.message);return _d.apply(this,arguments)}
  /* v158: terra, paredão, deck, capim e sombra do chão viram uma imagem só por pedaço. Antes eram três camadas de tela cheia e dezenas de recortes por quadro */
  const XM=Math.ceil(D.W/8)-1,YM=Math.ceil(D.H/8)-1,x0=Math.max(0,Math.floor((camX-2)/128)),y0=Math.max(0,Math.floor((camY-2)/128)),x1=Math.min(XM,Math.floor((camX+VW+3)/128)),y1=Math.min(YM,Math.floor((camY+VH+3)/128));
  let nf=0;VIS.length=0;VIS.D=D;for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const b=pede(D,x,y,true);VIS.push(b);if(!b.ok){b.falta=true;continue}if(b.sig===null&&b.falta&&nf>1)continue;if(b.sig===null)nf++;fixo(M,b);if(AGUA145&&b.ag){const u0=x?1:0,v0=y?1:0,u=Math.min(129,D.W*16-x*128),v=Math.min(129,D.H*16-y*128),q=b.m2ok?2:1,m=b.m2ok?b.m2:b.m;mctx.drawImage(m,(1-u0)*q,(1-v0)*q,(u+u0)*q,(v+v0)*q,x*128-u0,y*128-v0,u+u0,v+v0)}}
  VIS.x0=x0;VIS.x1=x1;VIS.y0=y0;VIS.y1=y1;VIS.XM=XM;VIS.YM=YM;PISOK186=true;
  /* deixa pronto o que vem em volta */for(let y=Math.max(0,y0-1);y<=Math.min(YM,y1+1);y++)for(let x=Math.max(0,x0-1);x<=Math.min(XM,x1+1);x++)if((x<x0||x>x1||y<y0||y>y1)&&PEND.size<(VIVO187?8:3)&&W)pede(D,x,y,false);
  if(BL.size>40){let v=null;for(const[k,b]of BL)if(b.ok&&(b.x<x0-1||b.x>x1+1||b.y<y0-1||b.y>y1+1)&&(!v||b.uso<v[1].uso))v=[k,b];if(v){BL.delete(v[0]);if(v[1].L){LIV.push(v[1].L);v[1].L=null}SOB.push(v[1])}}}
const VIS=[],T186=BT116*TS,LG=PG*2,NADA=document.createElement('canvas').getContext('2d');NADA.canvas.width=NADA.canvas.height=1;
/* parte parada do pedaço: chão, canteiros, paredão, escada e deck. Só se refaz quando algo muda ali */
function fixo(M,b){if(b.tem===undefined){b.tem=0;for(let y=b.y*8-3;y<b.y*8+11;y++)for(let x=b.x*8-3;x<b.x*8+11;x++){if(x<0||y<0||x>=(M.W||MW)||y>=(M.H||MH))continue;const g=M.g[idx(x,y)];if(g==='t')b.tem|=1;else if(!CH2T[g])b.tem|=2}}
  const nI=b.tem&2?Object.keys(window.__n177?__n177.IM:{}).length+(window.deck177&&deck177(0,0)?100:0):0,s=(b.tem&1?canteiros(M,b):M===S?canteiros(M,b):1)*400+nI;if(s===b.sig)return;b.sig=s;b.tp=-1e9;const g=b.g;
  g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='copy';g.drawImage(b.base,0,0);g.globalCompositeOperation='source-over';const X0=b.x*8,Y0=b.y*8;
  if(s!==1)for(let y=Y0-1;y<Y0+9;y++)for(let x=X0-1;x<X0+9;x++)if(roca(M,x,y)){const i=idx(x,y),m=(roca(M,x,y-1)?1:0)|(roca(M,x+1,y)?2:0)|(roca(M,x,y+1)?4:0)|(roca(M,x-1,y)?8:0),px=(x-X0)*32+2,py=(y-Y0)*32+2;g.drawImage(solo142(m,(x*7+y*3)%3,M.wet&&M.wet[i]?1:0),px,py,32,32);const ad=M===S&&S.adubo&&S.adubo[i];if(ad){g.fillStyle=ad===2?'#a8dc78':'#e0d0a0';for(let k=0;k<(ad===2?16:11);k++){const h=hh33(x*31+k,y*17+k*7);g.fillRect(px+4+h%24,py+4+(h>>6)%24,2,1)}}}
  b.pon=null;b.m2ok=false;if(!(b.tem&2))return;
  const c0=ctx,a0=AGUA145,mk0=MASK71,wx=X0*16-1,wy=Y0*16-1;ctx=g;MASK71=0;AGUA145=!!b.ag;
  try{if(b.ag){if(!b.m2){b.m2=tela(PG);b.mg2=b.m2.getContext('2d');b.mg2.imageSmoothingEnabled=false}const q=b.mg2;q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='copy';q.drawImage(b.m,0,0,PG,PG);q.globalCompositeOperation='source-over';q.setTransform(2,0,0,2,-wx*2,-wy*2);MM186=q;b.m2ok=true}
    g.setTransform(2,0,0,2,-wx*2,-wy*2);const P=window.PONTA177||[];P.length=0;
    for(let y=Math.max(0,Y0-3);y<Math.min(M.H||MH,Y0+11);y++)for(let x=Math.max(0,X0-3);x<Math.min(M.W||MW,X0+11);x++){const t=M.g[idx(x,y)];if(!CH2T[t])tile186(x,y,S.est,0);else if(t==='w'&&y>0&&M.g[idx(x,y-1)]==='n')D(ART.deck_pe,x*16,y*16)}
    b.pon=P.splice(0);if(b.ag&&b.pon.length){ctx=NADA;for(const f of b.pon)f()}
  }finally{ctx=c0;AGUA145=a0;MASK71=mk0;MM186=null}}
/* capim e sombra por cima da parte parada */
/* a placa perdeu tudo (ou o motor caiu): pinta o chão de novo */
refaz189=()=>{for(const b of BL.values())if(b.L)b.L=null;LIV.length=0;if(M189.esquece)M189.esquece()};
function camada(b){if(b.L)return b.L;let L=LIV.pop();if(!L){const mo=M189.on&&!window.MINI186&&LG===520,c=mo?M189.chao():document.createElement('canvas');if(!mo)c.width=c.height=window.MINI186?8:LG;L={c,g:rastreia145(c.getContext('2d',{alpha:false}),()=>LG,()=>LG)};L.g.imageSmoothingEnabled=false}L.sig=null;L.temS=false;return b.L=L}
function pintaPiso(b,now,contG,solG){const e=S.est,X0=b.x*8,Y0=b.y*8,L=camada(b),c0=ctx,ix=cxi,iy=cyi;ctx=L.g;cxi=(X0*TS-1)*AR;cyi=(Y0*TS-1)*AR;const a0=AGUA145,mk0=MASK71;MASK71=0;
  try{ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;if(M189.on)ctx.clearRect(0,0,LG,LG);ctx.drawImage(b.c,0,0,LG,LG);ctx.setTransform(AR,0,0,AR,-cxi,-cyi);
    const xa=Math.max(0,X0-1),xb=Math.min(MW-1,X0+8),ya=Math.max(0,Y0-1),yb=Math.min(MH-1,Y0+9);for(let y=ya;y<=yb;y++)for(let x=xa;x<=xb;x++)capimTile116(x,y,x*TS,y*TS,e,now);
    sombra186(L,b,X0,Y0,contG,solG);if(L.temS){if(L.sg.toca)L.sg.toca(ctx);else{ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(L.s,0,0)}}
    if(b.pon&&b.pon.length){ctx.setTransform(AR,0,0,AR,-cxi,-cyi);AGUA145=false;for(const f of b.pon)f()}
  }finally{ctx=c0;cxi=ix;cyi=iy;AGUA145=a0;MASK71=mk0;b.tp=now}}
/* sombras do pedaço: o retrato do que há por perto virou conta de número (antes montava um texto enorme a cada vez) */
function sombra186(L,b,X0,Y0,contG,solG){const xc=Math.max(0,X0-4),xd=Math.min(MW-1,X0+11),yc=Math.max(0,Y0-2),yd=Math.min(MH-1,Y0+10),{sk,ly,sa}=sol116(),U0=X0*TS-1,V0=Y0*TS-1,UW=130,perto=(x,y,m)=>x>U0-m&&x<U0+UW+m&&y>V0-m&&y<V0+UW+m;
  let h=17;const mx=v=>{h=(Math.imul(h,31)+v)|0};mx(S.est);mx(sa*1000|0);if(sa>0)mx(S.min);if(MAP===VILA)mx(GV3);
  for(let y=yc;y<=yd;y++)for(let x=xc,i=idx(xc,y);x<=xd;x++,i++){const o=MAP.o[i];mx(o?o.charCodeAt(0)+x*7:0)}
  for(const c of contG)if(perto(c[0],c[1],c[2]+2))mx(c[0]*8+c[1]*64+c[2]*512|0);
  if(sa>0)for(const s of solG)if(s[0]&&s[1]<U0+UW+260&&s[1]>U0-260&&s[3]>V0-60&&s[3]<V0+UW+200)mx(s[1]*8+s[3]*64|0);
  if(L.sig===h&&L.sb===b)return;L.sig=h;L.sb=b;const contact=[],sunSh=[];L.temS=false;
  for(let y=yc;y<=yd;y++)for(let x=xc;x<=xd;x++){const o=MAP.o[idx(x,y)];if(o)sombrasTile116(o,x,y,x*TS,y*TS,contact,sunSh)}
  const cs=contact.filter(c=>perto(c[0],c[1],c[2]+2));for(const c of contG)if(perto(c[0],c[1],c[2]+2))cs.push(c);for(const s of solG)sunSh.push(s);
  const g=()=>{if(!L.s&&M189.on)L.s=L.sg=new M189.Grava();if(!L.s){L.s=document.createElement('canvas');L.s.width=L.s.height=window.MINI186?8:LG;L.sg=L.s.getContext('2d');L.sg.imageSmoothingEnabled=false}if(!L.temS){L.temS=true;L.sg.setTransform(1,0,0,1,0,0);L.sg.globalAlpha=1;L.sg.clearRect(0,0,LG,LG);L.sg.setTransform(AR,0,0,AR,-cxi,-cyi)}return L.sg};
  for(const c of cs){const q=sombraPe(c[2]),k=g();k.drawImage(q,c[0]-q.width/(2*AR),c[1]-q.height/(2*AR),q.width/AR,q.height/AR)}
  if(sa>0){for(const[sp,dx,dy,bs]of sunSh){if(!sp)continue;const w=sp.width/AR,al=sp.height/AR,t=dy-bs,q1=dx+sk*t,q2_=dx+sk*(t+al),r1=bs+ly*t,r2=bs+ly*(t+al);if(Math.max(q1,q2_)+w<U0||Math.min(q1,q2_)>U0+UW||Math.max(r1,r2)<V0||Math.min(r1,r2)>V0+UW)continue;const k=g();k.globalAlpha=sa;k.setTransform(AR,0,AR*sk,AR*ly,-cxi,AR*bs-cyi);k.drawImage(sp,dx,t,w,al)}if(L.temS)L.sg.globalAlpha=1}
  if(MAP===VILA&&S.est<3&&typeof D3!=='undefined')for(const d of D3){if(d.t!=='tufo'||d.x>=U0+UW||d.y>=V0+UW)continue;const im=ART['v3_tufo'+S.est+'_'+d.k];if(!im||!fixo145(d,im))continue;const w=im.width/AR,al=im.height/AR;if(d.x+w<=U0||d.y+al<=V0)continue;const k=g();k.setTransform(AR,0,0,AR,-cxi,-cyi);k.drawImage(im,d.x,d.y,w,al)}}
{const _b=blocos116;blocos116=function(now,contG,solG){if(!PISOK186)return _b.apply(this,arguments);
  const px=S.px/T186,py=S.py/T186,m=1/8,velhos=[];let feitos=0;
  for(const b of VIS){const id=Math.abs(now-b.tp),pisa=px>b.x-m&&px<b.x+1+m&&py>b.y-m&&py<b.y+1+m;if(!b.ok||b.sig===null)continue;if(!b.L&&b.falta&&feitos>1)continue;if(!b.L||id>2500&&!VIVO187&&feitos<2||pisa&&id>90&&(P.moving||P.pisou116)){pintaPiso(b,now,contG,solG);b.falta=false;feitos++}else if(id>120)velhos.push(b)}
  P.pisou116=P.moving;
  /* o próximo pedaço fica pronto antes de entrar na tela, um por quadro */
  if(!feitos&&P.moving)adiante:for(let y=Math.max(0,VIS.y0-1);y<=Math.min(VIS.YM,VIS.y1+1);y++)for(let x=Math.max(0,VIS.x0-1);x<=Math.min(VIS.XM,VIS.x1+1);x++){if(x>=VIS.x0&&x<=VIS.x1&&y>=VIS.y0&&y<=VIS.y1)continue;const b=BL.get(x+y*100);if(!b||!b.ok||b.L&&now-b.tp<2000)continue;const dx=x<VIS.x0?camX-(x+1)*128:x>VIS.x1?x*128-camX-VW:0,dy=y<VIS.y0?camY-(y+1)*128:y>VIS.y1?y*128-camY-VH:0;if(Math.max(dx,dy)>70)continue;if(nCam()>=VIS.length+9)poupa();fixo(MAP,b);pintaPiso(b,now,contG,solG);feitos++;break adiante}
  /* o capim balança em rodízio: com vento comum cada pedaço muda umas 5 vezes por segundo, que é o passo de um ponto na tela */
  if(velhos.length&&!VIVO187){velhos.sort((a,b)=>a.tp-b.tp);const n=Math.max(1,Math.round(VIS.length/14*Math.min(2,Math.max(.6,WIND))*.75));for(let i=feitos;i<n&&i<velhos.length;i++)pintaPiso(velhos[i],now,contG,solG)}
  ctx.setTransform(1,0,0,1,0,0);const D=VIS.D;for(const b of VIS){const u0=b.x?1:0,v0=b.y?1:0,u=Math.min(129,D.W*16-b.x*128),v=Math.min(129,D.H*16-b.y*128),X=(b.x*128-u0)*AR-cxi,Y=(b.y*128-v0)*AR-cyi;if(!b.L){pobre187(b,D,u0,v0,u,v,X,Y);continue}if(u0+v0===2&&u===129&&v===129)ctx.drawImage(b.L.c,X,Y);else ctx.drawImage(b.L.c,(1-u0)*AR,(1-v0)*AR,(u+u0)*AR,(v+v0)*AR,X,Y,(u+u0)*AR,(v+v0)*AR)}
  ctx.setTransform(AR,0,0,AR,-cxi,-cyi);
  if(AGUA145){const a=Math.max(0,Math.floor(camX/TS)-1),z=Math.min(MW-1,Math.ceil((camX+VW)/TS)+1),c=Math.max(0,Math.floor(camY/TS)-1),d=Math.min(MH-1,Math.ceil((camY+VH)/TS)+1);let ax=1e9,ay=1e9,bx=-1,by=-1;for(let y=c;y<=d;y++)for(let x=a,i=idx(a,y);x<=z;x++,i++){const g=MAP.g[i];if(g==='w'||g==='q'){agua2(x,y,x*TS,y*TS,now);if(x<ax)ax=x;if(x>bx)bx=x;if(y<ay)ay=y;by=y}}AGB186=bx<0?[0,0,0,0]:[(ax*16-14)*AR-cxi,(ay*16-14)*AR-cyi,(bx*16+30)*AR-cxi,(by*16+30)*AR-cyi]}}}
/* pedaço que ainda não tem capim e sombra (ou nem chegou): usa o que houver de melhor, por um instante */
const pobre187=(b,D,u0,v0,u,v,X,Y)=>{if(b.ok){const s=b.sig===null?b.base:b.c;ctx.drawImage(s,(1-u0)*2,(1-v0)*2,(u+u0)*2,(v+v0)*2,X,Y,(u+u0)*AR,(v+v0)*AR);return}
  const m=window.mini187&&mini187(MAP);if(m){const x=b.x*128-u0,y=b.y*128-v0,w=u+u0,h=v+v0;ctx.drawImage(m,Math.max(0,x),Math.max(0,y),w,h,X,Y,w*AR,h*AR);return}
  for(let j=0;j<8;j++)for(let i=0;i<8;i++){const x=b.x*8+i,y=b.y*8+j;if(x>=D.W||y>=D.H)continue;ctx.fillStyle=S.est===3?'#dfe8f0':corTile32(MAP.g[idx(x,y)],'');ctx.fillRect(x*TS*AR-cxi-1,y*TS*AR-cyi-1,TS*AR+2,TS*AR+2)}};
const nCam=()=>{let n=LIV.length;for(const b of BL.values())if(b.L)n++;return n},poupa=()=>{if(LIV.length)return;let v=null;for(const b of BL.values())if(b.L&&(b.x<VIS.x0||b.x>VIS.x1||b.y<VIS.y0||b.y>VIS.y1)&&(!v||b.tp<v.tp))v=b;if(v){LIV.push(v.L);v.L=null}};
}
}
