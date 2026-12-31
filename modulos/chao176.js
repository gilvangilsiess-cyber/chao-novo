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
{const E=pintor176(),BL=new Map(),SOB=[],B8=8,PX=256;let IDM=0,VER=0,ATUAL=null,W=null,PEND=new Set(),PRONTO=false;const DADOS=new WeakMap();window.__c176={troca,E,BL,oito:(p)=>oito(p),get ok(){return PRONTO}};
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
function campo(M,fn){const W=M.W||MW,H=M.H||MH,w=W*4,h=H*4;let a=new Float32Array(w*h),b=new Float32Array(w*h);for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(fn(M.g[idx(x,y)],x,y))for(let j=0;j<4;j++)a.fill(1,(y*4+j)*w+x*4,(y*4+j)*w+x*4+4);
  for(let p=0;p<3;p++){for(let y=0;y<h;y++)for(let x=0;x<w;x++){const k=y*w+x;b[k]=(a[x?k-1:k]+a[k]+a[x<w-1?k+1:k])/3}for(let y=0;y<h;y++)for(let x=0;x<w;x++){const k=y*w+x;a[k]=(b[y?k-w:k]+b[k]+b[y<h-1?k+w:k])/3}}return{a,w,h}}
function dados(M){const W=M.W||MW,H=M.H||MH,e=S.est,G=W+4,tt=new Uint8Array(G*(H+4)),pg=M.pg61?M.pg61[e]:M.alto?PI2_ALTO[e]:PI33.grama[e];for(let y=0;y<H;y++)for(let x=0;x<W;x++)tt[(y+2)*G+x+2]=COD[M.g[idx(x,y)]]||9;
  /* fora do mapa repete a beirada */for(let y=-2;y<H+2;y++)for(let x=-2;x<W+2;x++)if(x<0||y<0||x>=W||y>=H)tt[(y+2)*G+x+2]=tt[(Math.min(H-1,Math.max(0,y))+2)*G+Math.min(W-1,Math.max(0,x))+2];
  const FA=campo(M,g=>g==='w'||g==='q'||g==='n'),FP=campo(M,(g,x,y)=>g==='p'||g==='c'||g==='a'||g==='q'||(g==='n'&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>'pca'.includes(M.g[idx(x+a,y+b)]||'-')))),dep=prof2(M),C=CH2MAP.get(M)||(CH2MAP.set(M,{}),CH2MAP.get(M));C.F=FA;C.D=dep;C.ok=true;C.est=e;
  let sit=null;if(M===S){const w=W*8+2,h=H*8+2,a=new Float32Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++)a[y*w+x]=sm62(x*2/44+3.1,y*2/44+7.3)*.62+sm62(x*2/15+11,y*2/15+5)*.28+sm62(x*2/5+40,y*2/5+9)*.1;sit={a,w,h}}
  const m=e===3?PI2_MAR:PI2_MAR;return{W,H,tt,FA,FP,dep,sit,pal:{g:U(oito(pg,e===3?.6:null)),m:U(MATA[e]),t:U(e===3?NEVE_.map(c=>mix(c,[214,222,236],.25)):SOLO[e]),p:U(M===S?TRIS[e]:TRI[e]),a:U(AREIA),c:U(PEDRA[e]),ag:U(PI33.agua),mar:U(m),ba:U(BARRO[e])}}}
/* retrato do terreno que muda a forma do chão (sem contar roça e rega) */
function troca(M){const D=DADOS.get(M),e=S.est;if(D&&D.e===e&&D.n===M.g.length){let s=0;const g=M.g,W=M.W||MW,H=M.H||MH;if(D.passo++%20)return D;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const q=COD[g[y*64+x]]||9;s=(s*31+(q===9?4:q))|0}if(s===D.s)return D;if(!D.s1){D.s1=1;D.s=s;return D}}
  const d=dados(M),n=++IDM;let s=0;for(let y=0;y<d.H;y++)for(let x=0;x<d.W;x++){const q=COD[M.g[y*64+x]]||9;s=(s*31+(q===9?4:q))|0}E.M={[n]:d};const N={id:n,e,n:M.g.length,s,s1:1,passo:1,W:d.W,H:d.H};DADOS.set(M,N);if(W)W.postMessage({k:'mapa',id:n,d});solta();return N}
function solta(){for(const b of BL.values())SOB.push(b);BL.clear();PEND.clear()}
const roca=(M,x,y)=>x>=0&&y>=0&&x<(M.W||MW)&&y<(M.H||MH)&&M.g[idx(x,y)]==='t';
/* roça por cima: canteiros prontos, em ladrilhos */
function canteiros(M,b){let s='';for(let y=b.y*8;y<b.y*8+8;y++)for(let x=b.x*8;x<b.x*8+8;x++)if(roca(M,x,y)){const i=idx(x,y);s+=(x&7)+8*(y&7)+(M.wet&&M.wet[i]?'m':'s')+(M===S&&S.adubo&&S.adubo[i]||0)+((roca(M,x,y-1)?1:0)|(roca(M,x+1,y)?2:0)|(roca(M,x,y+1)?4:0)|(roca(M,x-1,y)?8:0))+','}return s}
function monta(M,b){const s=canteiros(M,b);if(s===b.sig)return;b.sig=s;b.g.globalCompositeOperation='copy';b.g.drawImage(b.base,0,0);b.g.globalCompositeOperation='source-over';if(!s)return;for(let y=b.y*8;y<b.y*8+8;y++)for(let x=b.x*8;x<b.x*8+8;x++)if(roca(M,x,y)){const i=idx(x,y),m=(roca(M,x,y-1)?1:0)|(roca(M,x+1,y)?2:0)|(roca(M,x,y+1)?4:0)|(roca(M,x-1,y)?8:0);b.g.drawImage(solo142(m,(x*7+y*3)%3,M.wet&&M.wet[i]?1:0),(x&7)*32,(y&7)*32,32,32);const ad=M===S&&S.adubo&&S.adubo[i];if(ad){b.g.fillStyle=ad===2?'#a8dc78':'#e0d0a0';for(let k=0;k<(ad===2?16:11);k++){const h=hh33(x*31+k,y*17+k*7);b.g.fillRect((x&7)*32+4+h%24,(y&7)*32+4+(h>>6)%24,2,1)}}}}
function recebe(b,buf,ag,mk){b.base=b.base||tela(PX);b.base.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(buf),PX,PX),0,0);b.ag=ag;if(ag){b.m=b.m||tela(PX/2);b.m.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(mk),PX/2,PX/2),0,0)}b.ok=true;b.sig=null}
const tela=n=>{const c=document.createElement('canvas');c.width=c.height=n;return c};
function novo(x,y){let b=SOB.pop();if(!b){b={c:tela(PX)};b.g=b.c.getContext('2d')}b.x=x;b.y=y;b.ok=false;b.sig=null;b.ag=0;BL.set(x+y*100,b);return b}
function pede(D,x,y,ja){const k=x+y*100;let b=BL.get(k);if(!b)b=novo(x,y);b.uso=performance.now();if(b.ok)return b;
  if(ja||!W){const buf=new Uint32Array(PX*PX),mk=new Uint32Array(PX*PX/4),ag=E.pinta(D.id,x*PX,y*PX,PX,PX,buf,mk);recebe(b,buf.buffer,ag,mk.buffer)}
  else if(!PEND.has(k)){PEND.add(k);W.postMessage({k:'bloco',id:D.id,x,y,q:k})}return b}
{const i=new Image();i.onload=()=>{try{const c=document.createElement('canvas');c.width=2048;c.height=1024;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0);const d=g.getImageData(0,0,2048,1024).data,t=new Uint8Array(2048*1024);for(let k=0;k<t.length;k++)t[k]=d[k*4]+4;for(let y=0;y<1024;y++)for(let x=1536;x<2048;x++)t[y*2048+x]-=4;E.T=t;PRONTO=true;c.width=1;
    try{const src='const E=('+pintor176.toString()+')();onmessage=e=>{const m=e.data;if(m.k==="tex")E.T=m.t;else if(m.k==="mapa")E.M={[m.id]:m.d};else if(E.M[m.id]){const P='+PX+',b=new Uint32Array(P*P),k=new Uint32Array(P*P/4),a=E.pinta(m.id,m.x*P,m.y*P,P,P,b,k);postMessage({id:m.id,q:m.q,a,b:b.buffer,k:k.buffer},[b.buffer,k.buffer])}}',w=new Worker(URL.createObjectURL(new Blob([src],{type:'text/javascript'})));w.onerror=()=>{W=null;PEND.clear()};w.onmessage=e=>{const m=e.data,D=MAP&&DADOS.get(MAP);PEND.delete(m.q);if(!D||D.id!==m.id)return;const b=BL.get(m.q);if(b&&!b.ok)recebe(b,m.b,m.a,m.k)};w.postMessage({k:'tex',t});W=w}catch(e){W=null}}catch(e){avisoFalha('chao176: '+e.message)}};i.src='icones/mundo/chao.png'}
{const _d=chao2Desenha;chao2Desenha=function(now){if(!chao2Ativo())return;if(!PRONTO)return _d.apply(this,arguments);const M=MAP;let D;try{if(ATUAL!==M){ATUAL=M;DADOS.delete(M);solta()}D=troca(M)}catch(e){avisoFalha('chao176: '+e.message);return _d.apply(this,arguments)}
  const XM=Math.ceil(D.W/8)-1,YM=Math.ceil(D.H/8)-1,x0=Math.max(0,Math.floor((camX-2)/128)),y0=Math.max(0,Math.floor((camY-2)/128)),x1=Math.min(XM,Math.floor((camX+VW+3)/128)),y1=Math.min(YM,Math.floor((camY+VH+3)/128));
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const b=pede(D,x,y,true);monta(M,b);const w=Math.min(128,D.W*16-x*128),h=Math.min(128,D.H*16-y*128);ctx.drawImage(b.c,0,0,w*2,h*2,x*128,y*128,w,h);if(AGUA145&&b.ag)mctx.drawImage(b.m,0,0,w,h,x*128,y*128,w,h)}
  /* deixa pronto o que vem em volta */for(let y=Math.max(0,y0-1);y<=Math.min(YM,y1+1);y++)for(let x=Math.max(0,x0-1);x<=Math.min(XM,x1+1);x++)if((x<x0||x>x1||y<y0||y>y1)&&PEND.size<3&&W)pede(D,x,y,false);
  if(BL.size>44){let v=null;for(const[k,b]of BL)if(b.ok&&(b.x<x0-1||b.x>x1+1||b.y<y0-1||b.y>y1+1)&&(!v||b.uso<v[1].uso))v=[k,b];if(v){BL.delete(v[0]);SOB.push(v[1])}}}}
}
