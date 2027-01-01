/* ===== v150 · GRÁFICOS 161: arte nova de todo ser vivo =====
   Bichos e monstros são esculpidos em volume e viram pixel art em qualquer direção e passo.
   Os personagens mantêm desenho e cores; o acabamento (luz, mecha, trama, dobra, contorno) é refeito.
   Tudo é gerado num ajudante em segundo plano: o jogo nunca espera por um desenho. */
function fonte161(){
/* ---------- escultor: elipsoides em volume -> pixel art com contorno, 5 tons e olhos ---------- */
const ESC161=(()=>{
const hx=c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)],lm=(v,a,b)=>v<a?a:v>b?b:v;
const misto=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
/* rampa: sombra puxa pro roxo, luz puxa pro amarelo */
const RC={};function rampa(c){if(Array.isArray(c))return c;if(RC[c])return RC[c];const b=hx(c),l=(b[0]*.3+b[1]*.59+b[2]*.11)/255,e=l>.75?.8:1;return RC[c]=[misto(b,[42,20,58],.52*e+.06),misto(b,[70,36,84],.27*e+.02),b,misto(b,[255,246,214],l<.35?.10+l*.28:.30),misto(b,[255,252,236],l<.35?.20+l*.5:.60)].map(v=>v.map(x=>Math.round(lm(x,0,255))))}
const mul=(A,B)=>{const R=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)R.push(A[i*3]*B[j]+A[i*3+1]*B[3+j]+A[i*3+2]*B[6+j]);return R};
const ap=(A,v)=>[A[0]*v[0]+A[1]*v[1]+A[2]*v[2],A[3]*v[0]+A[4]*v[1]+A[5]*v[2],A[6]*v[0]+A[7]*v[1]+A[8]*v[2]];
const rz=a=>{const c=Math.cos(a),s=Math.sin(a);return[c,-s,0,s,c,0,0,0,1]},ry=a=>{const c=Math.cos(a),s=Math.sin(a);return[c,0,s,0,1,0,-s,0,c]},rx=a=>{const c=Math.cos(a),s=Math.sin(a);return[1,0,0,0,c,-s,0,s,c]};
const tr=A=>[A[0],A[3],A[6],A[1],A[4],A[7],A[2],A[5],A[8]];
/* M: {p:[prims], o:[olhos/carimbos]}  prim: {c,r,z(giro no plano),y,x,m(material),g(grupo)} */
function render(M,opt){const W=opt.w,H=opt.h,OX=opt.ox,OY=opt.oy,K=opt.k||1,SS=3,w=W*SS,h=H*SS,n=w*h,yaw=opt.yaw||0,pit=opt.pit==null?.42:opt.pit,V=mul(rx(pit),ry(yaw));
  const Z=new Float32Array(n).fill(-1e9),NX=new Float32Array(n),NY=new Float32Array(n),NZ=new Float32Array(n),MT=new Int16Array(n).fill(-1),GR=new Int16Array(n),mats=[],mi={},SM=(opt.sm||3)*K;
  const L0=opt.luz||[-.20,.80,.56],ll=Math.hypot(...L0),L=L0.map(v=>v/ll);
  const mat=c=>{const k=typeof c==='string'?c:c.join();if(mi[k]==null){mi[k]=mats.length;mats.push(rampa(c))}return mi[k]};
  for(const P of M.p){const Rp=mul(ry(P.y||0),mul(rz(P.z||0),rx(P.x||0))),r=P.r.map(v=>Math.max(.4,v*K)),c=ap(V,P.c.map(v=>v*K)),VR=mul(V,Rp),IV=tr(VR),mx=Math.max(...r)+.5,cx=OX+c[0],cy=OY-c[1],x0=Math.max(0,Math.floor((cx-mx)*SS)),x1=Math.min(w-1,Math.ceil((cx+mx)*SS)),y0=Math.max(0,Math.floor((cy-mx)*SS)),y1=Math.min(h-1,Math.ceil((cy+mx)*SS)),m0=P.m!=null?mat(P.m):0,G=P.g||0;
    if(P.gr){const G_=P.gr,u_=ap(V,G_);P.nb=[u_[0],u_[1],u_[2],G_[3]]}const v=[IV[2]/r[0],IV[5]/r[1],IV[8]/r[2]],vv=v[0]*v[0]+v[1]*v[1]+v[2]*v[2];
    for(let y=y0;y<=y1;y++){const dy=cy-(y+.5)/SS;for(let x=x0;x<=x1;x++){const dx=(x+.5)/SS-cx,a=(IV[0]*dx+IV[1]*dy)/r[0],b=(IV[3]*dx+IV[4]*dy)/r[1],d=(IV[6]*dx+IV[7]*dy)/r[2],uv=a*v[0]+b*v[1]+d*v[2],D=uv*uv-vv*(a*a+b*b+d*d-1);if(D<0)continue;const t=(-uv+Math.sqrt(D))/vv,z=c[2]+t,i=y*w+x,s=P.liso==null?SM:P.liso*K;if(z<Z[i]-s||(z<Z[i]&&GR[i]!==G))continue;
        const q=[a+v[0]*t,b+v[1]*t,d+v[2]*t],e=[q[0]/r[0],q[1]/r[1],q[2]/r[2]];/* faces lascadas: a superfície assume a direção da quina mais próxima */if(P.fac){let bd=-9,bf=null;for(const F of P.fac){const dd=F[0]*q[0]+F[1]*q[1]+F[2]*q[2];if(dd>bd){bd=dd;bf=F}}const el_=Math.hypot(e[0],e[1],e[2])||1;for(let j=0;j<3;j++)e[j]=e[j]/el_*.22+bf[j]*.78}let nx=VR[0]*e[0]+VR[1]*e[1]+VR[2]*e[2],ny=VR[3]*e[0]+VR[4]*e[1]+VR[5]*e[2],nz=VR[6]*e[0]+VR[7]*e[1]+VR[8]*e[2];/* tufo de folha: pega a luz do cacho e da copa inteira */if(P.nb){const l0=Math.hypot(nx,ny,nz)||1,N=P.nb;nx=nx/l0*N[3]+N[0];ny=ny/l0*N[3]+N[1];nz=nz/l0*N[3]+N[2]}const l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;
        let k=1;const mesmo=GR[i]===G&&Z[i]>-1e8&&Math.abs(z-Z[i])<s;if(mesmo){k=.5+.5*(z-Z[i])/s}
        if(mesmo){nx=NX[i]*(1-k)+nx*k;ny=NY[i]*(1-k)+ny*k;nz=NZ[i]*(1-k)+nz*k;const l2=Math.hypot(nx,ny,nz)||1;nx/=l2;ny/=l2;nz/=l2}
        NX[i]=nx;NY[i]=ny;NZ[i]=nz;Z[i]=Math.max(z,Z[i]);if(k>=.5){let mm=m0;if(P.f){const pm=ap(Rp,[q[0]*r[0]/K,q[1]*r[1]/K,q[2]*r[2]/K]),o=P.f(P.c[0]+pm[0],P.c[1]+pm[1],P.c[2]+pm[2]);if(o)mm=mat(o)}MT[i]=mm;GR[i]=G}}}}
  /* reduz por votação: tira o serrilhado sem borrar */
  const out=new Uint8ClampedArray(W*H*4),mm=new Int16Array(W*H).fill(-1),tt=new Int8Array(W*H),zz=new Float32Array(W*H).fill(-1e9),gg=new Int16Array(W*H),LIM=M.lim||opt.lim||[-.22,.27,.64,.89];
  const nor=opt.norm?new Uint8ClampedArray(W*H*4):null;for(let Y=0;Y<H;Y++)for(let X=0;X<W;X++){const V_={};let c=0,bk=null,bv=0;for(let j=0;j<SS;j++)for(let i=0;i<SS;i++){const q=(Y*SS+j)*w+X*SS+i;if(MT[q]<0)continue;c++;const l=NX[q]*L[0]+NY[q]*L[1]+NZ[q]*L[2];let T=l<LIM[0]?0:l<LIM[1]?1:l<LIM[2]?2:l<LIM[3]?3:4;const k=MT[q]*8+T,v=V_[k]=V_[k]||[0,0,0,0,0];v[0]++;v[1]+=Z[q];v[2]=GR[q];v[3]+=NX[q];v[4]+=NY[q];if(v[0]>bv){bv=v[0];bk=k}}
    if(c>=5){const i=Y*W+X,v=V_[bk];mm[i]=bk>>3;tt[i]=bk&7;zz[i]=v[1]/v[0];gg[i]=v[2];if(nor){nor[i*4]=51;nor[i*4+1]=Math.round((.5-v[4]/v[0]*.5)*94);nor[i*4+2]=Math.round(64+191*(.5+v[3]/v[0]*.5));nor[i*4+3]=255}}}
  /* contorno interno: onde uma parte passa na frente da outra */
  const T2=tt.slice(),lim=2.6*K;for(let Y=0;Y<H;Y++)for(let X=0;X<W;X++){const i=Y*W+X;if(mm[i]<0)continue;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const x=X+a,y=Y+b;if(x<0||y<0||x>=W||y>=H)continue;const j=y*W+x;if(mm[j]>=0&&zz[j]-zz[i]>lim&&(gg[j]!==gg[i]||zz[j]-zz[i]>lim*1.8)){T2[i]=Math.max(0,Math.min(T2[i],2)-(b===-1?2:1));break}}}
  for(let i=0;i<W*H;i++)if(mm[i]>=0){const c=mats[mm[i]][T2[i]];out[i*4]=c[0];out[i*4+1]=c[1];out[i*4+2]=c[2];out[i*4+3]=255}
  const pinta=(X,Y,c)=>{if(X<0||Y<0||X>=W||Y>=H)return;const i=Y*W+X;if(mm[i]<0)return;const q=typeof c==='string'?hx(c):c;out[i*4]=q[0];out[i*4+1]=q[1];out[i*4+2]=q[2]};
  /* olhos, narinas, bochechas: carimbos presos a um ponto do modelo */
  for(const o of M.o||[]){const p=ap(V,o.c.map(v=>v*K)),n=ap(V,o.n||[0,0,1]);if(n[2]<(o.min==null?.12:o.min))continue;const X=Math.round(OX+p[0]-.5),Y=Math.round(OY-p[1]-.5);if(X<0||Y<0||X>=W||Y>=H)continue;const i=Y*W+X;if(mm[i]<0||zz[i]-p[2]>(o.tol||3.2)*K)continue;const est=Math.abs(n[2])<.55;
    for(const[a,b,c,t]of o.d){if(est&&t==='l')continue;pinta(X+a,Y+b,c)}}
  /* contorno de fora: a cor escura da própria parte, nunca preto puro */
  if(!opt.semContorno)for(let Y=0;Y<H;Y++)for(let X=0;X<W;X++){const i=Y*W+X;if(mm[i]>=0)continue;let b=null,bz=-1e9;for(const[a,c]of[[1,0],[-1,0],[0,1],[0,-1]]){const x=X+a,y=Y+c;if(x<0||y<0||x>=W||y>=H)continue;const j=y*W+x;if(mm[j]>=0&&zz[j]>bz){bz=zz[j];b=mats[mm[j]][0]}}if(b){const q=misto(b,[26,14,30],.62);out[i*4]=q[0];out[i*4+1]=q[1];out[i*4+2]=q[2];out[i*4+3]=255}}
  if(nor){out.nor=nor;for(let i=0;i<W*H;i++)if(out[i*4+3]&&!nor[i*4+3]){nor[i*4]=51;nor[i*4+1]=47;nor[i*4+2]=160;nor[i*4+3]=255}}return out}
const el=(c,r,m,o)=>Object.assign({c,r,m},o||{});
/* membro: fila de bolas entre A e B, afinando */
function membro(A,B,a,b,m,o){const d=Math.hypot(B[0]-A[0],B[1]-A[1],B[2]-A[2]),n=Math.max(2,Math.ceil(d/Math.max(.9,Math.min(a,b)*.55))),R=[];for(let i=0;i<=n;i++){const k=i/n,r=a+(b-a)*k;R.push(el([0,1,2].map(j=>A[j]+(B[j]-A[j])*k),[r,r,r],m,o))}return R}
return{render,el,membro,rampa}})();
/* olho grande e vivo; piscando vira um risquinho */
const olho161=(c,n,pisca,cor,T)=>({c,n,tol:4,d:pisca?[[-1,1,'#2a1a1c'],[0,1,'#2a1a1c'],[1,1,'#2a1a1c','l']]:T===1?[[0,0,'#1a1014'],[0,1,'#1a1014'],[1,1,'#1a1014'],[1,0,'#ffffff']]:[[0,-1,'#1a1014'],[1,-1,'#ffffff'],[0,0,'#1a1014'],[1,0,'#1a1014'],[0,1,cor||'#4a2c22'],[1,1,'#1a1014']]});
/* ---------- os modelos ---------- */
const PASSO161=(t,ph,amp,alt,apoio)=>{const d=apoio||.60,u=((t+ph)%1+1)%1;if(u<d)return[amp*(1-2*u/d),0];const v=(u-d)/(1-d),e=v*v*(3-2*v);return[amp*(-1+2*e),Math.sin(v*Math.PI)*alt]};
function vaca161(q){const{el,membro}=ESC161,p=[],o=[],C=q.C,and=q.modo==='passo',t=q.t,dei=q.modo==='dorme',b=and?Math.abs(Math.sin(t*Math.PI*2))*1.1:0,ar=q.modo==='parado'?Math.sin(t*Math.PI*2)*.45:0,Y=(dei?-12:0)+b,H=q.cria?1.34:1.1,past=q.pasto;
  const man=(x,y,z)=>{if(!C.mancha)return null;for(const s of[[-13,31,7,7.5],[-3,33,-8,6.5],[2,27,10,5.6],[-17,24,-8,6.5],[10,33,3,4.6],[-8,20,11,4]])if(Math.hypot(x-s[0],(y-Y-s[1])*1.05,(z-s[2])*.8)<s[3])return C.mancha;return null},corpo={g:1,f:man};
  p.push(el([-3,25+Y,0],[17,11.2+ar,10.2+ar*.6],C.cor,corpo),el([9,26+Y,0],[9.5,11,9.6],C.cor,corpo),el([-15,26+Y,0],[9.6,10.8,9.8],C.cor,corpo),el([-2,20.5+Y,0],[14,7.6,9],C.cor,corpo));
  /* pernas */const A=and?6.2:0,LE=[[11,5.8,0],[11,-5.8,.5],[-15,5.8,.5],[-15,-5.8,0]];
  LE.forEach(([x,z,ph],k)=>{if(dei){const fr=k<2;p.push(...membro([x+(fr?1:0),7,z*1.15],[x+(fr?9:8),3,z*1.35],4,3,C.cor,{g:10+k}),el([x+(fr?11:10),2.6,z*1.35],[2.6,2.4,2.6],C.casco,{g:10+k}));return}
    const[s,l]=PASSO161(t,ph,A,3.6),jx=x+s*.45+(k<2?1:-1)*l*.35,jy=11+l*.6;p.push(...membro([x,21+Y,z],[jx,jy,z],4.5,3.4,C.cor,{g:10+k}),...membro([jx,jy,z],[x+s,4+l,z],3.4,3,C.meia||C.cor,{g:10+k}),el([x+s+.4,1.9+l,z],[3.5,2.3,3.4],C.casco,{g:10+k,liso:.5}))});
  if(!q.cria&&!dei)p.push(el([-9,14.5+Y,0],[5,4,5.2],C.rosa,{g:2}),el([-8,11+Y,3],[1.1,1.8,1.1],C.rosa,{g:2}),el([-11,11+Y,3],[1.1,1.8,1.1],C.rosa,{g:2}));
  /* rabo */const rb=(and?Math.sin(t*6.283)*3:q.rabo||0);p.push(...membro([-24,31+Y,0],[-27,20+Y,rb*.7],1.4,1.1,C.cor,{g:3}),el([-27.4,16+Y,rb],[2,4,2],C.tufo,{g:3,liso:.5}));
  /* pescoço e cabeça */const hb=and?Math.sin(t*12.566)*.7:ar*.6,hx=past?25:dei?21:22,hy=past?13+(q.masca||0):(dei?27:38)+Y+hb,ang=past?-.75:-.12;
  p.push(...membro([12,28+Y,0],[hx-3,hy-1,0],8,6.4*H,C.cor,{g:1,f:man}));
  const ca=Math.cos(ang),sa=Math.sin(ang),R=(x,y,z)=>[hx+(x*ca-y*sa)*H,hy+(x*sa+y*ca)*H,z*H];
  const face=(x,y,z)=>C.mancha&&Math.hypot(x-hx+3*H,y-hy-4*H,(z-6*H)*.9)<7.4*H?C.mancha:null;
  p.push(el(R(1,0,0),[8.6*H,8*H,8.2*H],C.cor,{g:4,z:ang,f:C.mancha?face:null}),el(R(7,-3.4,0),[5.4*H,4.9*H,6.2*H],C.focinho,{g:4,z:ang,liso:1.2}));
  for(const s of[1,-1]){const or=q.orelha&&s===1?1.4:0;p.push(el(R(-3.2,3.2+or,10.4*s),[1.9*H,2.7*H,4.6*H],C.cor,{g:20+s,x:s*(.32-or*.2),f:C.mancha&&s>0?()=>C.mancha:null}),el(R(-2.4,2.8+or,10.8*s),[1.5*H,1.7*H,3*H],C.rosa,{g:20+s,x:s*.32}));
    if(!q.cria)p.push(...membro(R(-1.6,7,4.6*s),R(-1.2,11.6,7.2*s),1.8,1,C.chifre,{g:30+s}));
    o.push(olho161(R(6.2,1.6,5.4*s),[.62,.1,.78*s],q.pisca,'#5a3426'),{c:R(12,-2.6,2.4*s),n:[.9,0,.42*s],tol:3,d:[[0,0,C.narina]]},{c:R(5.8,-2.4,6.3*s),n:[.4,0,.9*s],tol:3,d:[]})}
  p.push(el(R(.6,7.6,0),[3.8*H,2.5*H,3.8*H],C.tufo2||C.cor,{g:5,liso:1}));
  if(q.sino)p.push(el([hx-5,hy-9*H,0],[2.2,2.4,2.2],'#e8b030',{g:6}));
  return{p,o}}

const pernas161=(p,q,L)=>{const{el,membro}=ESC161,and=q.modo==='passo';L.forEach((e,k)=>{const[x,z,ph,alt,r1,r2,rh,A,cor,meia,casco]=e;if(q.modo==='dorme'){const fr=k<2;p.push(...membro([x,r1+1.6,z*1.12],[x+alt*.42,r2,z*1.3],r1,r2,cor,{g:10+k}),el([x+alt*.5,r2*.85,z*1.3],[rh,rh*.75,rh],casco,{g:10+k}));return}
  const[s,l]=and?PASSO161(q.t,ph,A,A*.55):[0,0],jx=x+s*.45+(k<2?1:-1)*l*.35,jy=alt*.5+l*.6;p.push(...membro([x,alt,z],[jx,jy,z],r1,r2*1.05,cor,{g:10+k}),...membro([jx,jy,z],[x+s,rh+l,z],r2*1.05,r2,meia||cor,{g:10+k}),el([x+s+.3,rh*.62+l,z],[rh*1.05,rh*.72,rh],casco,{g:10+k,liso:.5}))})};
const esclera161=(c,n,pisca)=>({c,n,tol:4.5,d:pisca?[[-1,1,'#14101a'],[0,1,'#14101a'],[1,1,'#14101a','l']]:[[0,-1,'#fffaf0'],[1,-1,'#14101a'],[0,0,'#fffaf0'],[1,0,'#14101a'],[0,1,'#d8ccc0'],[1,1,'#14101a']]});
function cabra161(q){const{el,membro}=ESC161,p=[],o=[],C=q.C,and=q.modo==='passo',t=q.t,dei=q.modo==='dorme',Y=(dei?-9.5:0)+(and?Math.abs(Math.sin(t*6.283)):0),ar=q.modo==='parado'?Math.sin(t*6.283)*.35:0,H=q.cria?1.35:1.08;
  p.push(el([-3,18.5+Y,0],[12.5,7.6+ar,7.2],C.cor,{g:1}),el([5,19.5+Y,0],[7.5,8,6.8],C.cor,{g:1}),el([-11,19.5+Y,0],[6.8,7.6,6.9],C.cor,{g:1}),el([-3,14.8+Y,0],[10,5,6],C.barriga,{g:1}));
  pernas161(p,q,[[6.5,4.2,0,16,3.2,2.2,2.3,5,C.cor,C.meia,C.casco],[6.5,-4.2,.5,16,3.2,2.2,2.3,5,C.cor,C.meia,C.casco],[-11.5,4.2,.5,16,3.5,2.2,2.3,5,C.cor,C.meia,C.casco],[-11.5,-4.2,0,16,3.5,2.2,2.3,5,C.cor,C.meia,C.casco]]);
  if(!q.cria&&!dei)p.push(el([-7,11+Y,0],[2.8,2.4,3],C.rosa,{g:2}));
  p.push(...membro([-17,24+Y,0],[-20,28+Y,(q.rabo||0)*.5],2.1,1.1,C.cor,{g:3}));
  const past=q.pasto,hx=past?17.5:16,hy=past?8+(q.masca||0):(dei?25:31)+Y+ar,ang=past?-.8:-.22,ca=Math.cos(ang),sa=Math.sin(ang),R=(x,y,z)=>[hx+(x*ca-y*sa)*H,hy+(x*sa+y*ca)*H,z*H];
  p.push(...membro([8,22+Y,0],[hx-2,hy-1,0],5.6,4.2*H,C.cor,{g:1}));
  p.push(el(R(0,0,0),[6.2*H,6*H,5.8*H],C.cor,{g:4,z:ang,f:C.faixa?(x,y,z)=>Math.abs(z)<2*H&&x>hx?C.faixa:null:null}),el(R(5.6,-2.6,0),[4.8*H,3.6*H,3.9*H],C.focinho||C.cor,{g:4,z:ang,f:C.faixa?(x,y,z)=>Math.abs(z)<1.8*H&&y>hy-2.6*H?C.faixa:null:null}),el(R(9,-2.4,0),[1.7*H,1.5*H,2.3*H],C.rosa,{g:4,z:ang,liso:.8}));
  if(!q.cria)p.push(...membro(R(5.4,-6,0),R(4.6,-10.6,0),1.7,.7,C.barba,{g:7}));
  for(const s of[1,-1]){const or=q.orelha&&s===1?1.4:0;p.push(el(R(-2.4,1.4+or,7.8*s),[1.7*H,1.7*H,4*H],C.cor,{g:20+s,x:s*(.55-or*.2)}),el(R(-1.6,1+or,8.1*s),[1.2*H,1*H,2.6*H],C.rosa,{g:20+s,x:s*.55}));
    if(!q.cria)p.push(...membro(R(-1,5,2.6*s),R(-4,10,3.4*s),1.9,1.6,C.chifre,{g:30+s}),...membro(R(-4,10,3.4*s),R(-9.5,10.6,5.2*s),1.6,.8,C.chifre,{g:30+s}));else p.push(el(R(-1,6,2.6*s),[1.2,1.4,1.2],C.chifre,{g:30+s}));
    o.push(olho161(R(3.6,1,4.2*s),[.6,.1,.8*s],q.pisca,'#b87a24'),{c:R(10.3,-1.8,1.3*s),n:[.9,0,.42*s],tol:3,d:[[0,0,C.narina]]})}
  if(q.cria)p.push(el(R(0,6,0),[2.6*H,1.6*H,2.4*H],C.barba,{g:5}));return{p,o}}
function ovelha161(q){const{el,membro}=ESC161,p=[],o=[],C=q.C,and=q.modo==='passo',t=q.t,dei=q.modo==='dorme',tos=q.tos,Y=(dei?-8.5:0)+(and?Math.abs(Math.sin(t*6.283)):0),ar=q.modo==='parado'?Math.sin(t*6.283)*.35:0,H=q.cria?1.32:1.08;
  if(tos)p.push(el([-3,18+Y,0],[12.5,7.6+ar,7.4],C.pele,{g:1}),el([6,18.6+Y,0],[6.5,7.4,6.6],C.pele,{g:1}));
  else{p.push(el([-3,19+Y,0],[12.5,9,8.6],C.cor,{g:1}));/* lã: bolinhas em espiral, cada cacho com a sua luz */let s=7;const rd=()=>(s=s*16807%2147483647)/2147483647,N=q.cria?46:60;for(let i=0;i<N;i++){const a=Math.acos(1-2*(i+.5)/N),b=i*2.39996,r=4.1+rd()*1.1;const x=Math.cos(a),y=Math.sin(a)*Math.cos(b),z=Math.sin(a)*Math.sin(b);p.push(el([-3+x*14,19.4+Y+y*(8.8+ar),z*8.4],[r,r*.95,r],C.cor,{g:40+i%5,liso:.9}))}}
  pernas161(p,q,[[5,4.6,0,13,2.9,2.3,2.4,4.4,C.cara,C.cara,C.casco],[5,-4.6,.5,13,2.9,2.3,2.4,4.4,C.cara,C.cara,C.casco],[-11,4.6,.5,13,2.9,2.3,2.4,4.4,C.cara,C.cara,C.casco],[-11,-4.6,0,13,2.9,2.3,2.4,4.4,C.cara,C.cara,C.casco]]);
  p.push(el([-18,21+Y,(q.rabo||0)*.4],[2.6,3.4,2.6],tos?C.pele:C.cor,{g:3}));
  const past=q.pasto,hx=past?16.5:15.5,hy=past?8.5+(q.masca||0):(dei?23:27)+Y+ar,ang=past?-.7:-.2,ca=Math.cos(ang),sa=Math.sin(ang),R=(x,y,z)=>[hx+(x*ca-y*sa)*H,hy+(x*sa+y*ca)*H,z*H];
  p.push(...membro([7,20+Y,0],[hx-2,hy,0],tos?5:6.4,4.4*H,tos?C.pele:C.cor,{g:1}));
  p.push(el(R(1,0,0),[6*H,6*H,5.7*H],C.cara,{g:4,z:ang}),el(R(6,-2.4,0),[4.4*H,3.7*H,4*H],C.cara,{g:4,z:ang}),el(R(9.4,-1.9,0),[1.3*H,1.2*H,1.8*H],C.nariz,{g:4,z:ang,liso:.8}));
  if(!tos)for(const[a,b,c,r]of[[-1.5,5.6,0,4.4],[-3.5,4,3.6,3.7],[-3.5,4,-3.6,3.7],[1.6,5.8,2,3.1],[1.6,5.8,-2,3.1],[-5,1,0,4.6]])p.push(el(R(a,b,c),[r*H,r*.9*H,r*H],C.cor,{g:45,liso:.9}));
  for(const s of[1,-1]){const or=q.orelha&&s===1?1.4:0;p.push(el(R(-1.6,.8+or,8*s),[1.7*H,1.9*H,4*H],C.cara,{g:20+s,x:s*(.42-or*.2)}),el(R(-.8,.5+or,8.3*s),[1.1*H,1*H,2.4*H],C.rosa,{g:20+s,x:s*.42}));o.push((C.claro?olho161:esclera161)(R(4.4,1,4.2*s),[.62,.1,.78*s],q.pisca,'#5a4030'))}
  return{p,o}}
function porco161(q){const{el,membro}=ESC161,p=[],o=[],C=q.C,and=q.modo==='passo',t=q.t,dei=q.modo==='dorme',Y=(dei?-6.5:0)+(and?Math.abs(Math.sin(t*6.283))*.9:0),ar=q.modo==='parado'?Math.sin(t*6.283)*.45:0,H=q.cria?1.28:1.1;
  const man=(x,y,z)=>{if(!C.mancha)return null;for(const s of[[-12,20,7,6],[1,21,-6,5.5],[3,15,9,4.4],[-7,14,9,3.6],[-14,18,-7,5]])if(Math.hypot(x-s[0],y-Y-s[1],(z-s[2])*.8)<s[3])return C.mancha;return null},g1={g:1,f:man};
  p.push(el([-4,16.5+Y,0],[14.5,10.4+ar,10.2+ar],C.cor,g1),el([5,16.5+Y,0],[8.5,9.8,9.4],C.cor,g1),el([-13,16.5+Y,0],[7,9.2,9],C.cor,g1));
  pernas161(p,q,[[6,5.4,0,9,3.7,2.9,2.8,3.6,C.cor,null,C.casco],[6,-5.4,.5,9,3.7,2.9,2.8,3.6,C.cor,null,C.casco],[-12,5.4,.5,9,4,2.9,2.8,3.6,C.cor,null,C.casco],[-12,-5.4,0,9,4,2.9,2.8,3.6,C.cor,null,C.casco]]);
  /* rabinho enrolado */for(let i=0;i<=14;i++){const a=i/14*8+(q.rabo||0)*.3;p.push(el([-19.4-i*.22,20+Y+Math.sin(a)*2.1,Math.cos(a)*1.7],[1.05,1.05,1.05],C.escuro,{g:3,liso:.4}))}
  const past=q.pasto,hx=past?14.5:14,hy=past?9.5+(q.masca||0):18.5+Y+ar*.8,ang=past?-.5:-.06,ca=Math.cos(ang),sa=Math.sin(ang),R=(x,y,z)=>[hx+(x*ca-y*sa)*H,hy+(x*sa+y*ca)*H,z*H];
  p.push(el(R(0,0,0),[8*H,7.9*H,8.2*H],C.cor,{g:4,z:ang,f:C.mancha?(x,y,z)=>Math.hypot(x-hx+2,y-hy-4*H,z-5*H)<5.4*H?C.mancha:null:null}),el(R(6.4,-1.8,0),[3.6*H,3.6*H,4.4*H],C.cor,{g:4,z:ang,liso:1.6}),el(R(9.4,-1.5,0),[1.3*H,3*H,3.8*H],C.focinho,{g:6,z:ang,liso:.4}));
  for(const s of[1,-1]){const or=q.orelha&&s===1?1.6:0;p.push(...membro(R(-1,6.4,5*s),R(3+or*.3,8.4+or-1,7.8*s),3.1*H,1.2*H,C.cor,{g:20+s}),...membro(R(0,6,5.6*s),R(3+or*.3,7.4+or-1,7.9*s),1.7*H,.8*H,C.focinho,{g:20+s}));
    o.push(olho161(R(4.8,2,5.4*s),[.62,.1,.78*s],q.pisca,'#5a3426'),{c:R(10.6,-1.4,1.5*s),n:[.95,0,.3*s],tol:3,min:.05,d:[[0,0,C.narina],[0,-1,C.narina,'l']]},{c:R(4.4,-2.6,7*s),n:[.35,0,.93*s],tol:3,d:C.bochecha?[[0,0,C.bochecha],[-1,0,C.bochecha],[0,1,C.bochecha]]:[]})}
  return{p,o}}
function cavalo161(q){const{el,membro}=ESC161,p=[],o=[],C=q.C,and=q.modo==='passo'||q.modo==='trote'||q.modo==='galope',tro=q.modo==='trote',gal=q.modo==='galope',t=q.t,dei=q.modo==='dorme',Y=(dei?-20:0)+(gal?Math.sin((t-.12)*6.283)*2.4+1.4:tro?Math.abs(Math.sin(t*6.283))*2.4:and?Math.sin(t*12.566)*.7+.5:0),YF=gal?Math.sin((t+.16)*6.283)*2.6:0,YT=gal?-Math.sin((t+.16)*6.283)*2.2:0,ar=q.modo==='parado'?Math.sin(t*6.283)*.45:0,cam=q.camada||'tudo',H=1.2,so=(c,f)=>{if(c)f()};
  const tras=cam!=='frente'||q.vista==='U',cab=cam!=='frente'&&!(cam==='base'&&q.vista==='D')||cam==='frente'&&q.vista==='D';
  const corpo=cam!=='frente',anca=cam==='tudo'||cam==='base'&&q.vista!=='U'||cam==='frente'&&q.vista==='U';
  so(corpo,()=>p.push(el([-2,35+Y,0],[17,9.8+ar,9.2],C.cor,{g:1}),el([11,36.5+Y+YF,0],[9.4,11.2,9],C.cor,{g:1}),el([-2,31+Y,0],[13,7,8],C.cor,{g:1})));
  so(anca,()=>p.push(el([-15.5,37+Y+YT,0],[10.4,10.8,9.6],C.cor,{g:1})));
  /* passo em quatro tempos, trote em diagonais, galope com voo no meio */const GA=gal?{a:15,h:9.5,d:.34,f:[.46,.58,0,.12]}:tro?{a:10,h:7,d:.46,f:[0,.5,.5,0]}:{a:8,h:4.4,d:.64,f:[.25,.75,0,.5]};
  [[12,5],[12,-5],[-17,5.2],[-17,-5.2]].forEach(([x,z],k)=>{if(k<2?!corpo:!anca)return;const m=C.meia&&(k===2||k===1)?C.meia:C.cor,yo=k<2?YF:YT;if(dei){p.push(...membro([x,7,z*1.2],[x+10,3,z*1.35],4,2.6,C.cor,{g:10+k}),el([x+12,2.4,z*1.35],[2.6,2.2,2.6],C.casco,{g:10+k}));return}
    const[s,l]=and?PASSO161(t,GA.f[k],GA.a,GA.h,GA.d):[0,0],dob=l/(GA.h||1),fx=x+s,jx=k<2?x+s*.42+dob*5.4+1:x+s*.5-dob*3.4-1.6,jy=(k<2?17:18)+l*(k<2?.75:.55),cx=k<2?fx-dob*3.2:fx-dob*2.6,cy=4.8+l;p.push(...membro([x,31+Y+yo,z*.95],[jx,jy,z],k<2?5:6.2,3.2,C.cor,{g:10+k}),...membro([jx,jy,z],[cx,cy,z],2.9,2.3,m,{g:10+k}),el([cx+.3,cy-.3,z],[2.8,2.2,2.7],m,{g:10+k}),el([cx+1-dob*1.2,1.9+l+dob*.6,z],[3.4,2.4,3.1],C.casco,{g:10+k,z:-dob*.9,liso:.4}))});
  so(anca,()=>{const on=Math.sin(t*6.283),rb=and?on*2.4:(q.rabo||0)*1.3,ve=gal?1:tro?.5:0,y0=42+Y+YT,A1=[-29-ve*5,34+Y+YT+ve*7+on*ve,rb*.3],A2=[-29.5-ve*13,19+Y+ve*15-on*ve*3.4,rb];p.push(...membro([-24.5,y0,0],A1,2.6,3.6,C.crina,{g:3}),...membro(A1,A2,3.7,1.7,C.crina,{g:3}),...membro([-27,y0-1,1.4],[A2[0]+1.4,A2[1]+3,rb+1.4],1.2,1,C.crinaL,{g:3}))});
  const past=q.pasto,hx=past?33:gal?33:tro?29.5:28,hy=past?12+(q.masca||0):(dei?46:q.vista?54:59)-(gal?5:0)+Y+YF*.7+ar+(gal?Math.sin((t+.3)*6.283)*1.6:tro?Math.sin(t*12.566)*.6:and?Math.sin(t*12.566)*1.3:0),ang=past?-1.0:gal?-.34:-.55,ca=Math.cos(ang),sa=Math.sin(ang),R=(x,y,z)=>[hx+(x*ca-y*sa)*H,hy+(x*sa+y*ca)*H,z*H];
  if(cab){p.push(...membro([14,40+Y+YF,0],[hx-3,hy-2,0],8.4,5.2,C.cor,{g:cam==='frente'?1:1}));
    p.push(el(R(0,0,0),[7.4*H,6.4*H,5.9*H],C.cor,{g:4,z:ang,f:C.faixa?(x,y,z)=>Math.abs(z)<1.9&&(x-hx)*(-sa)+(y-hy)*ca>1?C.faixa:null:null}),el(R(8,-.8,0),[7*H,4.6*H,4.5*H],C.cor,{g:4,z:ang,f:C.faixa?(x,y,z)=>Math.abs(z)<1.7&&(x-hx)*(-sa)+(y-hy)*ca>.6?C.faixa:null:null}),el(R(13.4,-1.2,0),[3.4*H,3.8*H,4.1*H],C.focinho,{g:4,z:ang,liso:1.2}));
    /* crina em mechas */const n=7;for(let i=0;i<=n;i++){const k=i/n,bx=11+(hx-8-11)*k,by=47+Y+(hy+4-47-Y)*k,sop=gal?1:tro?.45:0,cai=Math.sin(t*6.283+i*1.1)*(and?.9:0);p.push(...membro([bx-1,by+1,.6],[bx-5.6-(1-k)*1.5-sop*4,by-6.5+sop*7+cai,2.6],2.9,1.5,i%3===1?C.crinaL:C.crina,{g:50+i%3}))}
    p.push(...membro(R(-1,6.6,0),R(5.6,3.8,1.2),2.8,1.3,C.crina,{g:52}));
    for(const s of[1,-1]){const or=q.orelha&&s===1?-.9:0;p.push(...membro(R(-3.2,5.4,3.2*s),R(-3.6+or,12,3.9*s),2.1*H,.8,C.cor,{g:20+s}),el(R(-2.4,7.6,3.9*s),[.9,2,.9],C.dentro,{g:20+s}));
      o.push(olho161(R(3.4,1.6,4.7*s),[.45,.1,.88*s],q.pisca,'#5a3020'),{c:R(15.8,.1,2.5*s),n:[.8,0,.6*s],tol:3,d:[[0,0,C.narina],[0,1,C.narina,'l']]})}
    if(q.sela){for(const s of[1,-1])p.push(...membro(R(11.5,3.2,2*s),R(11.5,-3.4,3.8*s),.85,.85,'#5a3018',{g:60}),...membro(R(11.5,-2,4.4*s),R(-2,-3.4,5.4*s),.8,.8,'#5a3018',{g:60}));p.push(...membro(R(11.5,-2.6,4.4),[8,46+Y,5],.6,.6,'#5a3018',{g:61}))}}
  if(q.sela&&corpo){p.push(el([-2,40+Y,0],[9.4,6,10.4],'#b8352c',{g:62,liso:.5,f:(x,y,z)=>Math.abs(Math.abs(x+2)-7)<.9?'#f0d080':null}),el([-2,44.6+Y,0],[7,3.2,6.6],'#7a4424',{g:63,liso:.5}),el([4,47+Y,0],[1.8,2.6,2.4],'#8a5230',{g:63}),el([-8,46.6+Y,0],[1.8,2.8,5],'#8a5230',{g:63}))}
  return{p,o}}
function galinha161(q){const{el,membro}=ESC161,p=[],o=[],C=q.C,t=q.t,an=q.modo==='passo',ci=q.modo==='cisca',ba=q.modo==='asa',dei=q.modo==='dorme',Y=(ba?3:0)+(dei?-4:0)+(an?Math.abs(Math.sin(t*6.283))*.8:0),ar=q.modo==='parado'?Math.sin(t*6.283)*.3:0;
  if(!dei)for(const s of[1,-1]){const[a,l]=an?PASSO161(t,s>0?0:.5,2.8,1.8):[0,0],yb=ba?2+l:l;p.push(...membro([-.5,7+Y,2.4*s],[a,1.4+yb,2.4*s],1,.85,C.pe,{g:10+s}));for(const d of[-1.4,0,1.4])p.push(...membro([a,.9+yb,2.4*s],[a+3,.6+yb,2.4*s+d],.75,.6,C.pe,{g:10+s}))}
  p.push(el([-1,11+Y,0],[7.6,6.6+ar,6],C.cor,{g:1}),el([3,11.4+Y,0],[5.4,6,5.4],C.cor,{g:1}));
  for(const[a,b,c]of[[-13,20,0],[-13.6,17.6,2],[-13.6,17.6,-2],[-11,21.4,1.2],[-11,21.4,-1.2],[-13,14.8,0]])p.push(...membro([-6,13+Y,c*.5],[a,b+Y+(q.rabo||0)*.3,c],2.3,1.2,c?C.asa:C.rabo,{g:3+(c>0?1:0)}));
  for(const s of[1,-1]){if(ba){const f=Math.sin(t*6.283);for(let k=0;k<4;k++)p.push(...membro([1-k*1.6,14+Y,5*s],[-1-k*2.6,14+Y+f*7-k*.6,(13-k*1.4)*s],1.9,1.1,k%2?C.rabo:C.asa,{g:20+k}))}else p.push(el([-2,11.6+Y,5.2*s],[5.4,3.9,1.8],C.asa,{g:20,liso:.8,z:.12,f:(x,y,z)=>x<-3&&((x+y*.8+40)%2.6)<.9?C.rabo:null}))}
  const hx=ci?9.5:dei?4:7+(an?Math.sin(t*12.566)*1.1:0),hy=ci?6.5+(q.masca||0):(dei?14:20.5)+Y+ar;p.push(...membro([3.6,14+Y,0],[hx-.6,hy-1,0],4,3.4,C.cor,{g:1}),el([hx,hy,0],[4.4,4.4,4.2],C.cor,{g:1}));
  for(const[a,b,r]of[[2.6,4.2,1.3],[.4,5.2,1.7],[-1.9,4.6,1.4]])p.push(el([hx+a,hy+b,0],[r,r*1.25,1],'#e03a30',{g:30,liso:.5}));for(const s of[.9,-.9])p.push(el([hx+3.6,hy-3.4,s],[1.1,1.9,.9],'#e03a30',{g:31}));
  p.push(...membro([hx+3.8,hy-.4,0],[hx+6.8,hy-1.2,0],1.5,.6,'#f2b02a',{g:32}));
  for(const s of[1,-1])o.push({c:[hx+2.2,hy+.9,3.6*s],n:[.5,.1,.85*s],tol:3.4,d:q.pisca||dei?[[0,0,'#2a1a1c'],[1,0,'#2a1a1c']]:[[0,0,'#1a1014'],[0,-1,'#ffffff'],[1,0,'#1a1014'],[1,-1,'#1a1014'],[0,1,'#1a1014','l']]});
  return{p,o}}
const MOD161={vaca:vaca161,cabra:cabra161,ovelha:ovelha161,porco:porco161,cavalo:cavalo161,galinha:galinha161};

/* ---------- monstros da mina ---------- */
const COM161=[{r:['#123a1c','#23702c','#46b043','#86de62','#d8ffae'],n:'#1c5a26',o:'#0e2412'},{r:['#12265c','#2350a6','#3f8ce6','#84c8fa','#e2f8ff'],n:'#2a5cb4',o:'#0c1634'},{r:['#2c1056','#5a249c','#9448dc','#c88af8','#f4dcff'],n:'#5c2aa4',o:'#1c0a34'},{r:['#5a0e14','#a42018','#e8482c','#ff9040','#ffe08a'],n:'#a82a18',o:'#2e080a'}];
const hex161=c=>[1,3,5].map(k=>parseInt(c.slice(k,k+2),16));
function gosma161(q){const{el,membro}=ESC161,p=[],o=[],T=q.tipo,C=COM161[T],R=C.r.map(hex161),t=q.t,m=q.modo;let sx=1,sy=1,Y=0;
  if(m==='parado'){const a=Math.sin(t*6.283);sx=1+a*.05;sy=1-a*.07}else if(m==='prep'){sx=1.24;sy=.66}else if(m==='pulo'){sx=.86;sy=1.22;Y=1}else if(m==='cansado'){const a=Math.sin(t*6.283);sx=1.2+a*.03;sy=.70-a*.03}else if(m==='mirar'){sx=.92;sy=1.12}else if(m==='dor'){sx=1.14;sy=.82}
  const r=9.4;/* corpo: gota com saia no chão */p.push(el([0,8.2*sy+Y,0],[r*sx,8.2*sy,r*.92*sx],R,{g:1}),el([0,3.4*sy+Y,0],[(r+1.5)*sx,3.5*sy,(r+.6)*sx],R,{g:1}));
  for(let k=0;k<5;k++){const a=k*1.256+.5;p.push(el([Math.cos(a)*(r+.4)*sx,1.9+Y,Math.sin(a)*(r-.6)*sx],[2.7,1.9,2.4],R,{g:1}))}
  const top=15.2*sy+Y;
  if(T===0){p.push(...membro([0,top,0],[.4,top+4+sy,0],1,.8,'#3c7a2a',{g:5}),el([3.4,top+5.4*sy,.6],[3.6,1.5,2.2],'#6cc43c',{g:6,z:.45}),el([-2.8,top+4.9*sy,-.4],[3,1.4,2],'#58ac34',{g:7,z:-.5}))}
  if(T===1){for(const[x,h,z]of[[0,7,0],[-4.4,4.6,.6],[4.4,4.6,.6]])p.push(...membro([x,top-2.4-Math.abs(x)*.42,z],[x*1.35,top-1.4+h-Math.abs(x)*.3,z],2.1,.6,[[60,120,190],[110,176,232],[176,224,250],[226,248,255],[255,255,255]],{g:5+(x>0?1:x<0?2:0)}))}
  if(T===2){for(const s of[1,-1])p.push(...membro([4.4*s,top-2.6,0],[8.6*s,top+1.4,0],2.4,1.8,'#5a4a68',{g:6+s}),...membro([8.6*s,top+1.4,0],[8*s,top+5.8,0],1.8,.6,'#8a78a0',{g:6+s}))}
  if(T===3){const f=Math.sin(t*6.283)*1.2;for(const[x,h,c]of[[-3.4,6,'#ff7a2a'],[3.4,5.4,'#ff7a2a'],[0,9.4,'#ffb03a']])p.push(...membro([x,top-2.2,0],[x*1.1+f*.8,top-2+h,0],2.9,.6,[[178,44,20],[226,86,28],[255,140,44],[255,196,84],[255,240,170]],{g:5+(x>0?1:x<0?2:0),liso:1.4}))}
  /* olhos: humor de cada momento */const ey=8.6*sy+Y,ex=3.9*sx,ez=(r-.8)*sx;for(const s of[1,-1]){const c=[ex*s+(q.olha||0),ey,ez],n=[.2*s,.1,1];let d;const E=C.o,W='#ffffff';
    if(m==='cansado')d=[[-1,-1,E],[0,0,E],[1,1,E],[1,-1,E],[-1,1,E]];else if(m==='dor'||q.pisca)d=[[-1,0,E],[0,0,E],[1,0,E]];
    else{d=[];for(let y=-2;y<=1;y++)for(let x=-1;x<=1;x++)d.push([x,y,W]);const px=s>0?-1:0;d.push([px,-1,E],[px+1,-1,E],[px,0,E],[px+1,0,E],[px,1,E],[px+1,1,E]);if(T>0||m==='prep'||m==='mirar'||m==='pulo'){/* sobrancelha brava */d.push([s>0?-1:1,-2,E],[0,-2,E],[s>0?1:-1,-3,E],[s>0?-1:1,-1,E])}}
    o.push({c,n,d,tol:5,min:.05})}
  o.push({c:[q.olha||0,ey-3.6*sy,ez+1.2],n:[0,0,1],tol:5,d:m==='prep'||m==='mirar'||m==='pulo'?[[-2,0,C.o],[-1,0,C.o],[0,0,C.o],[1,0,C.o],[-1,1,'#fff'],[1,1,'#fff']]:m==='cansado'?[[-1,0,C.o],[0,0,C.o],[0,1,'#ff9aa8'],[-1,1,'#ff9aa8']]:[[-1,0,C.o],[0,1,C.o],[1,0,C.o]]});
  /* brilho molhado e bolhas dentro */o.push({c:[-4.6*sx,12.4*sy+Y,5.4],n:[0,.4,.9],tol:7,d:[[0,0,'#ffffff'],[1,0,'#ffffff'],[0,1,'#ffffff'],[-1,1,C.r[4]],[2,0,C.r[4]]]},{c:[6*sx,4.4*sy+Y,8],n:[0,0,1],tol:7,d:[[0,0,C.r[3]]]},{c:[-6*sx,3.4*sy+Y,8],n:[0,0,1],tol:7,d:[[0,0,C.r[3]],[1,1,C.r[3]]]});
  return{p,o}}
function morcego161(q){const{el,membro}=ESC161,p=[],o=[],t=q.t,f=Math.sin(t*6.283),P='#5a3c78',M='#8a4a86',Y=8;
  p.push(el([0,Y,0],[5.4,5.2,4.8],P,{g:1}),el([0,Y+3.4,1.6],[4.6,4.2,4],P,{g:1}),el([0,Y-1.2,3],[3,3,2.4],'#8c6aa4',{g:1}));
  for(const s of[1,-1]){p.push(...membro([2.4*s,Y+6.6,1],[4.6*s,Y+12,0],2.1,.8,P,{g:3+s}),...membro([2.8*s,Y+7.2,2],[4.3*s,Y+10.6,1.2],1,.5,'#d88aa0',{g:3+s}));
    /* asa: ossos compridos e couro entre eles */const ox=[3.6*s,Y+2,-1],e=[11*s,Y+5+f*6,-1.5],pt=[[19*s,Y+1+f*9,-2],[16.5*s,Y-5+f*6.4,-2],[11.6*s,Y-6.4+f*3.4,-2]];p.push(...membro(ox,e,1.5,1.1,P,{g:10+s}));for(const a of pt)p.push(...membro(e,a,1,.6,P,{g:10+s}));
    for(let i=0;i<=7;i++)for(let k=0;k<=5;k++){const u=i/7,v=k/5,cu=(1-u)*(1-u),A=[ox[0]+(e[0]-ox[0])*Math.min(1,u*2)+(u>.5?(pt[0][0]-e[0])*(u-.5)*2:0),ox[1]+(e[1]-ox[1])*Math.min(1,u*2)+(u>.5?(pt[0][1]-e[1])*(u-.5)*2:0)],B=u<.5?[ox[0]+(pt[2][0]-ox[0])*u*2,Y-3+(pt[2][1]-Y+3)*u*2]:[pt[2][0]+(pt[0][0]-pt[2][0])*(u-.5)*2,pt[2][1]+(pt[0][1]-pt[2][1])*(u-.5)*2+Math.sin((u-.5)*12.5)*1.2];p.push(el([A[0]+(B[0]-A[0])*v,A[1]+(B[1]-A[1])*v,-2.6],[1.7,1.7,.6],M,{g:8+s,liso:1}))}
    o.push({c:[1.9*s,Y+3.9,5.4],n:[.2*s,0,1],tol:4,d:[[0,-1,'#ffe25a'],[s>0?1:-1,-1,'#ffe25a'],[0,0,'#ff4a3a'],[s>0?1:-1,0,'#ffe25a']]},{c:[1.1*s,Y+.9,5.6],n:[0,0,1],tol:4,d:[[0,0,'#ffffff'],[0,1,'#ffffff']]})}
  return{p,o}}
function aranha161(q){const{el,membro}=ESC161,p=[],o=[],t=q.t,and=q.modo==='passo',bote=q.modo==='bote',P='#4a3040',D='#d8602a',Y=bote?2:and?Math.abs(Math.sin(t*12.566))*.8:Math.sin(t*6.283)*.4;
  const des=(x,y,z)=>{const d=y-Y-12;if(Math.abs(x)<1.5+Math.abs(d)*.34&&Math.abs(d)<4.4&&Math.abs(d)>.7)return D;return null};
  p.push(el([0,11.6+Y,-7],[9,8.2,9],P,{g:1,f:des}),el([0,8.4+Y,3.6],[6.2,5.4,5.6],P,{g:2}));
  for(let i=0;i<4;i++)for(const s of[1,-1]){const ph=((i+(s>0?0:2))%2)*.5,[a,l]=and?PASSO161(t,ph,2.4,2.4):[0,0],z=5.6-i*3.4,xf=[11.5,18.5,21,17][i]*s,zf=[14,8,-3,-13][i]+a+(bote&&i===0?5:0),yk=[12.5,16,19,21][i]+l+(bote&&i===0?6:0);p.push(...membro([4.6*s,8.4+Y,z*.62],[xf*.62,yk,(z+zf)/2],1.35,1.05,P,{g:10+i*2+(s>0?1:0)}),...membro([xf*.62,yk,(z+zf)/2],[xf,.9+l+(bote&&i===0?7:0),zf],1.05,.6,'#3a2434',{g:10+i*2+(s>0?1:0)}),el([xf*.62,yk,(z+zf)/2],[1.25,1.25,1.25],D,{g:10+i*2+(s>0?1:0)}))}
  for(const s of[1,-1]){p.push(...membro([2*s,6+Y,8],[1.7*s,3+Y,9.4],1.5,.7,'#2a1620',{g:4+s}));o.push({c:[2.1*s,9.4+Y,8.6],n:[0,0,1],tol:4,d:[[0,-1,'#ff5a3a'],[s>0?1:-1,-1,'#ff5a3a'],[0,0,'#c81e1e'],[s>0?1:-1,0,'#ff5a3a'],[0,-1,'#ffd0a0']]},{c:[4.6*s,11+Y,7],n:[0,0,1],tol:4,d:[[0,0,'#ff5a3a']]},{c:[1*s,12+Y,7.4],n:[0,0,1],tol:4,d:[[0,0,'#ff5a3a']]},{c:[1.8*s,3.4+Y,10],n:[0,0,1],tol:4,d:[[0,0,'#f4e8d8']]})}
  return{p,o}}
function cascudo161(q){const{el,membro}=ESC161,p=[],o=[],t=q.t,and=q.modo==='passo',Y=and?Math.abs(Math.sin(t*6.283))*1:0,P='#8c8690',V='#5a8a4a';
  p.push(el([0,11+Y,-1],[13,10.4,11.5],P,{g:1}));/* placas de pedra */for(const[x,y,z,a,b]of[[0,19,2,6,4],[-7,15.6,4.6,5,4],[7,15.6,4.6,5,4],[-10.4,9.6,3,4,4.4],[10.4,9.6,3,4,4.4],[0,14.4,8,5.4,3.6]])p.push(el([x,y+Y,z],[a,b,a*.8],P,{g:20+(x>0?1:x<0?2:0)+(y>15?3:0),liso:.7}));
  p.push(el([-5,20.4+Y,1],[3.4,1.6,3],V,{g:30,liso:.8}),el([-8.6,17.6+Y,3],[2.4,1.4,2.2],V,{g:30,liso:.8}));
  for(const[x,z,h,c]of[[5,-1,8,1],[8.4,-2,5.4,2],[1.6,-3,5,3]])p.push(...membro([x,17+Y,z],[x*1.24,17+h+Y,z],2.1,.7,[[34,96,140],[56,150,200],[104,212,238],[176,244,252],[240,255,255]],{g:31+c,liso:.6}));
  p.push(el([0,6.6+Y,9],[7.4,4.6,4.2],'#4c4450',{g:5}));
  for(const s of[1,-1]){for(let i=0;i<3;i++){const[a,l]=and?PASSO161(t,((i+(s>0?0:1))%2)*.5,2,2):[0,0],z=6-i*5;p.push(...membro([9*s,6+Y,z],[14.6*s,7+l,z+a],2,1.6,'#6a606e',{g:10+i+(s>0?4:0)}),...membro([14.6*s,7+l,z+a],[16.4*s,1+l,z+a+1],1.6,.8,'#4c4450',{g:10+i+(s>0?4:0)}))}
    /* pinças */p.push(...membro([7*s,5+Y,10],[10*s,5.4+Y,14],2,2,'#6a606e',{g:18+s}),el([10.4*s,5.6+Y,15.6],[3.4,3,3],'#7c7280',{g:18+s}));
    o.push({c:[2.9*s,7.4+Y,13],n:[0,0,1],tol:5,d:[[0,-1,'#ffb03a'],[1,-1,'#ffb03a'],[0,0,'#ff7a1a'],[1,0,'#ffb03a'],[s>0?1:0,-2,'#2a2030']]})}
  return{p,o}}
function errante161(q){const{el,membro}=ESC161,p=[],o=[],t=q.t,f=Math.sin(t*6.283),A=[[12,84,104],[24,150,170],[78,222,214],[176,250,238],[244,255,252]],av=q.modo==='avanco';
  p.push(el([0,8,0],[6.4,6.4,6],A,{g:1}));for(const[x,h,k]of[[0,11,0],[-3,8,1],[3,8.4,2],[-5,5,3],[5,5,4]])p.push(...membro([x,10,0],[x*.9+Math.sin(t*6.283+k*1.7)*1.6-(av?3:0),10+h+Math.sin(t*6.283*2+k)*1.2,-1],3.4-Math.abs(x)*.22,.6,A,{g:1,liso:2}));
  for(const s of[1,-1])o.push({c:[2.6*s,9.6,6],n:[0,0,1],tol:7,d:[[0,-1,'#0a3040'],[1,-1,'#0a3040'],[0,0,'#0a3040'],[1,0,'#0a3040'],[0,1,'#0a3040'],[1,1,'#0a3040'],[s>0?1:0,-2,'#0a3040'],[0,-1,'#ffffff']]});o.push({c:[0,6,6],n:[0,0,1],tol:7,d:av?[[-1,0,'#0a3040'],[0,0,'#0a3040'],[1,0,'#0a3040'],[-1,1,'#0a3040'],[0,1,'#0a3040'],[1,1,'#0a3040']]:[[-1,0,'#0a3040'],[0,1,'#0a3040'],[1,0,'#0a3040']]});
  return{p,o}}
Object.assign(MOD161,{gosma:gosma161,morcego:morcego161,aranha:aranha161,cascudo:cascudo161,errante:errante161});

/* ---------- companheiros e bichos da mata ---------- */
function pet161(q){const{el,membro}=ESC161,p=[],o=[],C=q.C,g=q.gato,and=q.modo==='passo',t=q.t,sen=q.modo==='senta',dei=q.modo==='dorme',b=and?Math.abs(Math.sin(t*6.283))*.9:0,ar=(sen||q.modo==='parado')?Math.sin(t*6.283)*.3:0;
  const li=C.listra?(x,y,z)=>y>6&&Math.sin(x*1.55+z*.2)>.62?C.listra:null:null;let hx,hy,H=1;
  if(dei){p.push(el([-2,4.4+ar*.4,0],[8.6,4.6+ar*.5,6.4],C.cor,{g:1,f:li}),el([-6,4.4,1],[5,4.6,5.6],C.cor,{g:1,f:li}),...membro([-9,3,3],[-2,2.2,8],1.9,1.4,C.rabo||C.cor,{g:3}),...membro([-2,2.2,8],[5,2,7.6],1.4,1,C.ponta||C.rabo||C.cor,{g:3}));hx=6;hy=5.4}
  else if(sen){p.push(el([-3.4,5.6,0],[5.4,5.2,5.2],C.cor,{g:1,f:li}),...membro([-2.4,7,0],[2,11.4+ar,0],4.7,4,C.cor,{g:1,f:li}),el([3.4,9.4+ar,0],[2.6,4.2,3],C.peito,{g:1}));for(const s of[1,-1])p.push(...membro([3,8.4,2.5*s],[3.8,1.6,2.6*s],1.8,1.5,C.meia||C.cor,{g:10+s}),el([4.7,1.1,2.6*s],[2,1.1,1.6],C.meia||C.cor,{g:10+s}),el([-2.6,3.4,4.2*s],[4,3.4,2],C.cor,{g:14+s,f:li}),el([.4,1.1,4.4*s],[2.4,1.1,1.5],C.meia||C.cor,{g:14+s}));
    const r=(q.rabo||0);if(g)p.push(...membro([-7,2.6,0],[-11.4,2.4,3+r],1.5,1.3,C.rabo||C.cor,{g:3}),...membro([-11.4,2.4,3+r],[-10,2.6,8+r],1.3,.9,C.ponta||C.cor,{g:3}));else p.push(...membro([-7.6,4,0],[-12,8.6,r],1.9,1.3,C.rabo||C.cor,{g:3}));hx=4;hy=17.4+ar}
  else{p.push(el([-2,9.6+b,0],[8.6,g?4.4:4.9,4.4],C.cor,{g:1,f:li}),el([4.4,10+b,0],[4.6,g?4.5:5.3,4.4],C.cor,{g:1,f:li}),el([-1,7.6+b,0],[7,3.2,3.4],C.peito,{g:1}));
    for(const[x,z,ph,k]of[[4.6,2.7,0,0],[4.6,-2.7,.5,1],[-7,2.7,.5,2],[-7,-2.7,0,3]]){const[s,l]=and?PASSO161(t,ph,3.8,2.4):[0,0];p.push(...membro([x,8.4+b,z],[x+s*.5,4.4+l*.6,z],k>1?2.4:2,1.6,C.cor,{g:10+k}),...membro([x+s*.5,4.4+l*.6,z],[x+s,1.4+l,z],1.6,1.45,C.meia||C.cor,{g:10+k}),el([x+s+.8,1.1+l,z],[1.9,1.1,1.5],C.meia||C.cor,{g:10+k}))}
    const r=and?Math.sin(t*12.566)*2:(q.rabo||0);if(g)p.push(...membro([-9.4,11+b,0],[-13.4,15.4+b,r*.4],1.5,1.3,C.rabo||C.cor,{g:3}),...membro([-13.4,15.4+b,r*.4],[-12,20.4+b,r],1.3,1,C.ponta||C.cor,{g:3}));else p.push(...membro([-9.4,11.4+b,0],[-13.6,16.6+b,r],2,1.2,C.rabo||C.cor,{g:3}));hx=9;hy=16+b;p.push(...membro([4.6,11.4+b,0],[hx-1,hy-1.4,0],3.9,3.6,C.cor,{g:1,f:li}))}
  const R=(x,y,z)=>[hx+x*H,hy+y*H,z*H];p.push(el(R(0,0,0),g?[5.2,4.9,5.5]:[5.4,5.2,5.4],C.cor,{g:4,f:g&&C.listra?(x,y,z)=>y>hy+2.4&&Math.abs(Math.abs(z)-1.6)<.6?C.listra:null:null}));
  if(g)p.push(el(R(3.7,-1.6,0),[2,1.7,2.6],C.peito,{g:4,liso:1}),el(R(5.3,-.7,0),[.8,.7,.9],C.nariz,{g:5,liso:.3}));else p.push(el(R(4.5,-1.5,0),[3.2,2.3,2.7],C.peito,{g:4,liso:1.2}),el(R(7.2,-.4,0),[1.2,1.1,1.5],C.nariz,{g:5,liso:.3}));
  for(const s of[1,-1]){if(g)p.push(...membro(R(-.6,3.2,3*s),R(-1,8.2+(q.orelha&&s===1?-1:0),4*s),2.1,.6,C.cor,{g:20+s}),el(R(.3,5,3.5*s),[.9,1.8,.9],C.rosa,{g:20+s}));else p.push(el(R(-1.2,1.2+(q.orelha&&s===1?1.4:0),5.3*s),[2.2,3.7,1.4],C.orelha,{g:20+s,x:.16*s}));
    o.push(g?{c:R(3.6,.7,3.2*s),n:[.62,.1,.78*s],tol:3.4,d:q.pisca||dei?[[0,0,'#2a1a1c'],[1,0,'#2a1a1c']]:[[0,-1,C.olho],[1,-1,'#1a1014'],[0,0,C.olho],[1,0,'#1a1014']]}:{c:R(3.6,.9,3*s),n:[.62,.1,.78*s],tol:3.4,d:q.pisca||dei?[[0,0,'#2a1a1c'],[1,0,'#2a1a1c']]:[[0,-1,'#1a1014'],[1,-1,'#ffffff'],[0,0,'#1a1014'],[1,0,'#1a1014']]})}
  if(!g&&(q.lingua||and&&t>.4))o.push({c:R(6.4,-3,0),n:[1,0,.2],tol:4,min:.05,d:[[0,0,'#f07a86'],[0,1,'#f07a86']]});if(C.coleira&&!dei)p.push(el(R(-1.6,-4.4,0),[3.6,1.1,3.9],C.coleira,{g:6,liso:.3}));return{p,o}}
function capivara161(q){const{el,membro}=ESC161,p=[],o=[],t=q.t,ar=Math.sin(t*6.283)*.3,P='#a5713c',B='#c08a50',E='#6e4626';
  p.push(el([-3,9+ar*.5,0],[10.4,6.8+ar,6.4],P,{g:1}),el([-8,9,0],[6,6.6,6.2],P,{g:1}),el([-2,5.6,0],[8.4,3.4,5],B,{g:1}));for(const[x,z,k]of[[3.6,3.6,0],[3.6,-3.6,1],[-8.6,3.6,2],[-8.6,-3.6,3]])p.push(...membro([x,5.6,z],[x+.4,1.6,z],2.4,1.8,E,{g:10+k}),el([x+1,1,z],[2,1,1.8],'#4a2e1c',{g:10+k}));
  p.push(...membro([2,11,0],[8,12.6+ar,0],5.6,4.6,P,{g:1}),el([9,13+ar,0],[4.8,4.7,4.6],P,{g:4}),el([12.6,12.2+ar,0],[3.4,3.9,3.9],B,{g:4,liso:1.4}),el([15.2,13.4+ar,0],[1,1.5,2],E,{g:4,liso:.5}));
  for(const s of[1,-1]){p.push(el([6.6,17+ar+(q.orelha&&s===1?.8:0),2.9*s],[1.4,1.6,1],E,{g:20+s}));o.push({c:[10.2,14.8+ar,3.9*s],n:[.45,.1,.88*s],tol:3.4,d:q.pisca?[[0,0,'#2a1a1c'],[1,0,'#2a1a1c']]:[[0,0,'#1a1014'],[1,0,'#1a1014'],[1,-1,'#ffffff'],[0,-1,'#1a1014']]})}return{p,o}}
function quati161(q){const{el,membro}=ESC161,p=[],o=[],t=q.t,and=q.modo==='passo',b=and?Math.abs(Math.sin(t*6.283))*.8:0,P='#a8683a',B='#dcb07a',E='#4e2e20',hx=8.6,hy=11.6+b+(and?0:Math.sin(t*6.283)*.6);
  p.push(el([-2,8.4+b,0],[7.8,4.4,4],P,{g:1}),el([3.6,8.6+b,0],[4.4,4.2,3.8],P,{g:1}),el([0,6.4+b,0],[6.4,2.6,3],B,{g:1}));for(const[x,z,ph,k]of[[4,2.6,0,0],[4,-2.6,.5,1],[-6.4,2.6,.5,2],[-6.4,-2.6,0,3]]){const[s,l]=and?PASSO161(t,ph,3.4,2.2):[0,0];p.push(...membro([x,7+b,z],[x+s,1.4+l,z],2,1.3,E,{g:10+k}),el([x+s+.8,1+l,z],[1.7,.9,1.3],E,{g:10+k}))}
  for(let i=0;i<=12;i++){const k=i/12;p.push(el([-8.4-Math.sin(k*2.2)*3.8,9+b+k*13,Math.sin(t*6.283+k*2)*1.2*k],[2-k*.8,1.5,2-k*.8],(i/2|0)%2?E:P,{g:3,liso:.3}))}
  p.push(...membro([4,10+b,0],[hx-1,hy,0],3.4,3.1,P,{g:1}),el([hx,hy,0],[4,3.8,3.9],P,{g:4}),...membro([hx+2.4,hy-.6,0],[hx+7.6,hy-.6+(q.fareja?1:0),0],2.4,1.2,B,{g:4}),el([hx+8.6,hy-.4+(q.fareja?1:0),0],[1,1,1.1],'#2a1a1a',{g:5,liso:.3}));
  for(const s of[1,-1]){p.push(el([hx-1.6,hy+3.4,2.9*s],[1.3,1.6,.9],P,{g:20+s}));o.push({c:[hx+2,hy+.9,3*s],n:[.5,.1,.86*s],tol:3.2,d:[[0,0,'#1a1014'],[1,0,'#1a1014'],[1,-1,'#ffffff'],[0,-1,'#1a1014'],[-1,0,'#f4e6cc']]})}return{p,o}}
/* o Minhocão: anéis que ondulam, boca redonda cheia de dentes */
function minhocao161(q){const{el,membro}=ESC161,p=[],o=[],t=q.t,ton=q.modo==='tonto',am=ton?7:4.4,N=11,A=['#b8764a','#a0603c'],brabo=q.bravo;const cor=k=>brabo?['#c0563c','#a03c30'][k%2]:A[k%2];let hx=0,hy=0;
  for(let k=0;k<=N;k++){const f=k/N,x=Math.sin(f*2.5+t*6.283)*am*f,y=3+f*50,r=17.4-f*4.6;p.push(el([x,y,0],[r,4.6,r*.94],cor(k),{g:1+k%2,liso:1}),el([x,y-.6,r*.62],[r*.52,3.6,r*.42],'#e8bc8c',{g:1+k%2,liso:1.6}));hx=x;hy=y}
  hy+=6;const z=6;p.push(el([hx,hy,2],[14.4,12.4,13],brabo?'#a83e30':'#96583a',{g:20}),el([hx,hy+4,1],[13,8,11.4],brabo?'#a83e30':'#96583a',{g:20}));
  /* beiço e boca */for(let i=0;i<22;i++){const a=i/22*6.283;p.push(el([hx+Math.cos(a)*8.6,hy-2.4+Math.sin(a)*6.9,13.6],[2.6,2.6,2.2],'#d8906a',{g:21}))}p.push(el([hx,hy-2.4,13.4],[7.8,6.1,1.6],[[24,8,14],[34,10,18],[52,14,24],[84,24,34],[120,40,44]],{g:22,liso:.3}));
  for(let i=0;i<12;i++){const a=i/12*6.283+.2;p.push(...membro([hx+Math.cos(a)*7.4,hy-2.4+Math.sin(a)*5.8,15],[hx+Math.cos(a)*4.4,hy-2.4+Math.sin(a)*3.3,15.8],1.15,.45,'#fff4dc',{g:23}))}
  for(const s of[1,-1]){p.push(...membro([hx+8*s,hy+10,3],[hx+12*s,hy+17,1],2.6,.9,'#e8d6ae',{g:30+s}));o.push({c:[hx+6.4*s,hy+7.4,12],n:[0,.2,1],tol:7,d:ton?[[-1,-1,'#2a1014'],[0,0,'#2a1014'],[1,1,'#2a1014'],[1,-1,'#2a1014'],[-1,1,'#2a1014']]:[[-1,-1,'#ffe25a'],[0,-1,'#ffe25a'],[1,-1,'#ffe25a'],[-1,0,'#ffe25a'],[0,0,'#2a1014'],[1,0,'#ffe25a'],[0,-1,'#2a1014'],[s>0?-1:1,-1,'#2a1014'],[s>0?-1:1,-2,'#2a1014'],[0,-2,'#5a2418'],[s>0?1:-1,-3,'#5a2418']]})}
  return{p,o}}
Object.assign(MOD161,{pet:pet161,capivara:capivara161,quati:quati161,minhocao:minhocao161});
/*NAT*/const rnd162=s=>()=>(s=s*16807%2147483647)/2147483647;
const ruido162=(x,y,z,s)=>{const f=v=>{const q=Math.sin(v*12.9898+s*78.233)*43758.5453;return q-Math.floor(q)};const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z);return f(X+Y*57.3+Z*113.7)};
const faces162=(s,n)=>{const r=rnd162(s*271+17),F=[];for(let i=0;i<n;i++){const a=Math.acos(1-2*(i+.5)/n)+(r()-.5)*.5,b=i*2.39996+(r()-.5)*.9;F.push([Math.sin(a)*Math.cos(b),Math.cos(a),Math.sin(a)*Math.sin(b)])}return F};
/* pedra lascada: corpo cortado por quinas, rachas finas e musgo no alto */
function pedra162(q){const{el}=ESC161,p=[],r=rnd162(q.s*7919+13),G=q.g||1,C=q.C||{cor:'#868894',racha:'#4c4c5a',musgo:'#5f9a3c'},gr=G>1.3,f=(x,y,z)=>{const a=x/G,b=y/G,c=z/G;if(q.musgo&&b>9+Math.sin(a*1.1+q.s)*1.5+c*.1&&ruido162(a*.6,b*.6,c*.6,q.s)>.30)return C.musgo;const k=Math.sin(a*.55+b*.95+q.s*2.1)+Math.sin(b*.75-a*.45+c*.3+q.s);return Math.abs(k)<.075&&b<9&&b>1.4?C.racha:null};
  /* blocos encaixados, cada um com suas quinas */const V=[[[0,5.8,-1,6.6,6.2,6],[-5,3.8,2.2,4.4,4.2,4.4],[4.8,3.6,2.6,4.6,4,4.4],[-.4,3,5,4.6,3.2,3]],[[-1.6,6,-1,6,6.4,5.8],[4.4,4.6,1.4,5,5,5],[-5.2,3.2,3,3.8,3.4,3.8],[.8,2.6,5.2,3.8,2.8,2.8]],[[1.8,6,-1,6.2,6.2,5.8],[-4.4,4.8,1.2,5,5.2,5],[4.8,3,3.6,4,3.2,3.6],[-1,2.4,5.4,3.6,2.6,2.6]]][q.s%3];
  V.forEach(([x,y,z,a,b,c],k)=>p.push(el([x*G,y*G,z*G],[a*G,b*G,c*G],C.cor,{g:1+k,f,z:(r()-.5)*.6,liso:.2,fac:faces162(q.s*5+k,gr?16:12)})));if(gr)p.push(el([2.2*G,9.4*G,-2*G],[4*G,3.4*G,4*G],C.cor,{g:6,f,liso:.2,z:.3,fac:faces162(q.s+77,12)}));
  for(let k=0;k<(gr?4:2);k++){const a=(k%2?1:-1)*(8+r()*2.4)*G*.98;p.push(el([a,1.1,3*G+r()*2],[1.6+r()*1.1,1.2+r()*.6,1.5],C.cor,{g:8+k,fac:faces162(q.s+k+40,8)}))}return{p,o:[],lim:[.10,.42,.70,.88]}}
/* toco: casca em sulcos, raízes que agarram o chão, corte com anéis */
function toco162(q){const{el,membro}=ESC161,p=[],r=rnd162(q.s*4241+7),G=q.g||1,H=(q.h||8.4)*G,R=6.4*G,B='#7a4e2c',E='#54331e',casca=(x,y,z)=>{const a=Math.atan2(z,x);return Math.sin(a*13+Math.sin(y*.5/G+q.s)*1.1)>.62?E:q.musgo&&y>H*.35&&a>1.9&&ruido162(a*4,y*.5,0,q.s)>.35?'#5f8f3a':null};
  for(let k=0;k<=6;k++){const y=1.6+k*(H-1.6)/6,rr=R*(1+.24*Math.pow(1-k/6,2));p.push(el([0,y,0],[rr,2.2*G,rr],B,{g:1,f:casca}))}
  for(let k=0;k<6;k++){const a=k*1.047+.35+r()*.3,L=R*(1.55+r()*.35);p.push(...membro([Math.cos(a)*R*.8,3.2*G,Math.sin(a)*R*.8],[Math.cos(a)*L,.9,Math.sin(a)*L],2.3*G,1,B,{g:1,f:casca}))}
  p.push(el([0,H+.9*G,0],[R*1.03,1.5*G,R*1.03],B,{g:2,liso:.4}),el([0,H+1.7*G,0],[R*.86,1.1*G,R*.86],'#d9a868',{g:3,liso:.3,f:(x,y,z)=>{const d=Math.hypot(x-.4*G,z)/G;return Math.abs((d+Math.sin(Math.atan2(z,x)*3+q.s)*.22)%1.7-.85)<.34?'#b67f45':d<.7?'#9a6636':Math.abs(z-.3*x)<.22*G&&x>0?'#a06c3a':null}}));
  if(q.cog)for(const[x,y,z,s]of[[R*.9,H*.42,R*.72,1],[R*1.12,H*.64,R*.42,.8],[R*.7,H*.72,R*.86,.7]])p.push(el([x,y,z],[2.1*s*G**.5,1*s*G**.5,1.7*s*G**.5],'#d9552f',{g:6,liso:.4,f:(a,b,c)=>ruido162(a*1.4,b,c*1.4,3)>.72?'#fff0d8':null}));
  if(q.broto)p.push(...membro([-R*.4,H+1.5*G,1],[-R*.5,H+5*G,1],.7,.5,'#4f8a30',{g:7}),el([-R*.5-1.6,H+5.4*G,1],[2,1,1.2],'#7cc24a',{g:7,z:.5}),el([-R*.5+1.5,H+6*G,1],[2,1,1.2],'#6ab03e',{g:7,z:-.5}));return{p,o:[]}}
/* folhagem: centenas de tufos em cachos, cada cacho com a sua luz */
const folha162=(c,s)=>(x,y,z)=>{const v=ruido162(x*.62+z*.31,y*.62,z*.2,s);return v>.86?c.luz:v<.13?c.som:c.flor&&v>.825&&v<=.86?c.flor:null};
const FR162={};function verde162(C){const k=C.cor+C.luz+C.alto+(C.flor||'');if(FR162[k])return FR162[k];const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),L=hx(C.luz),f=c=>{const R=ESC161.rampa(c),b=R[2];return[R[0],R[1],b,b.map((v,i)=>Math.round(v+(L[i]-v)*.34)),b.map((v,i)=>Math.round(v+(L[i]-v)*.74))]};return FR162[k]={cor:f(C.cor),alto:f(C.alto),baixo:f(C.baixo),luz:f(C.luz),som:f(C.som),flor:C.flor}}
function copa162(p,cx,cy,cz,rx,ry,rz,n,t,C_,s,g0,T){const{el}=ESC161,C=verde162(C_),r=rnd162(s*3571+11);for(let i=0;i<n;i++){const a=Math.acos(1-2*(i+.5)/n),b=i*2.39996+r()*.3,x=Math.sin(a)*Math.cos(b),y=Math.cos(a),z=Math.sin(a)*Math.sin(b),k=t*(.82+r()*.4);if(z<-.55&&y<.3)continue;const X=cx+x*rx,Y=cy+y*ry,ZZ=cz+z*rz;let gr=null,h=y;if(T){const a1=(X-T[0])/T[3],b1=(Y-T[1])/T[4],c1=(ZZ-T[2])/T[5]+.25;gr=[x*.50+a1*.62,y*.50+b1*.62,z*.50+c1*.55,.62];h=y*.5+b1*.75-a1*.18}p.push(el([X,Y,ZZ],[k,k*.82,k],h>.42?C.alto:h<-.30?C.baixo:C.cor,{g:T?g0:g0+i%4,liso:1.1,gr,f:folha162(C,s+i%3)}))}p.push(el([cx,cy,cz-1],[rx*.92,ry*.92,rz*.8],C.baixo,{g:g0}))}
function arbusto162(q){const p=[];copa162(p,0,7.4,0,6.4,4.6,5.2,26,3.6,q.C,q.s,1,q.liso?null:[0,7.4,0,8,7,7]);if(q.fruta){const r=rnd162(q.s*97+5);for(let k=0;k<9;k++){const a=r()*2.6-1.3,b=r();p.push(ESC161.el([Math.sin(a)*7,4+b*7.6,Math.cos(a)*6.4+2.6],[1.35,1.35,1.2],q.fruta,{g:20+k,liso:.3}))}}return{p,o:[]}}
function arvore162(q){const{el,membro}=ESC161,p=[],B='#7a5030',E='#543420',casca=(x,y,z)=>Math.sin(x*1.9+Math.sin(y*.35)*1.6)>.60?E:null,C=q.C;
  for(let k=0;k<=9;k++){const f=k/9,rr=3.4+2.4*Math.pow(1-f,3);p.push(el([Math.sin(f*2)*.7,1.6+f*18,0],[rr,2.6,rr*.95],B,{g:1,f:casca}))}for(let k=0;k<5;k++){const a=k*1.256+.5;p.push(...membro([Math.cos(a)*3,3,Math.sin(a)*3],[Math.cos(a)*8.4,.9,Math.sin(a)*6.4],2,.9,B,{g:1,f:casca}))}
  p.push(...membro([-1,15,1],[-9,24,2],2.2,1.3,B,{g:2,f:casca}),...membro([1,16,1],[9,25,2],2.2,1.3,B,{g:3,f:casca}));
  if(!q.nua){copa162(p,0,36,0,15,11.5,11,64,5.2,C,q.s,4);copa162(p,-10.5,28.5,3.4,8,6.4,7,26,4.3,C,q.s+3,8);copa162(p,10.5,29.5,3.4,8,6.6,7,26,4.3,C,q.s+5,12);copa162(p,0,28.4,8,8.6,5.6,5.6,24,4.1,C,q.s+7,16)}return{p,o:[]}}
/* minério: bloco de rocha escura com veios que saltam */
function minerio162(q){const{el,membro}=ESC161,b=pedra162({s:q.s,g:1.06,C:{cor:'#6f6872',racha:'#38333f',musgo:'#5f9a3c'}}),p=b.p,r=rnd162(q.s*131+3),V=q.veio;if(q.cristal)for(const[x,h,z,a,w]of[[0,12,1,.05,2.5],[-4.6,8.4,2,-.42,2],[4.8,9,2,.40,2.1],[-1.6,6.4,5,-.12,1.7],[2.6,5.6,5.4,.22,1.6]])p.push(...membro([x,6,z],[x+Math.sin(a)*h,6+Math.cos(a)*h,z+1],w,.5,V,{g:20+(x>0?1:x<0?2:0)+(z>4?3:0),liso:.4}));
  else for(let k=0;k<8;k++){const a=(k/8-.5)*2.4+(r()-.5)*.3,y=3+(k*5%8)*1.05;p.push(el([Math.sin(a)*7.4,y,Math.cos(a)*6.4+1.4],[1.9+r()*.6,1.5+r()*.5,1.5],V,{g:20+k,liso:.35,z:r()*2,fac:faces162(k+q.s*9,8)}))}return{p,o:[],lim:b.lim}}

/* árvore de verdade: copa em cachos cheios de tufos, galhos aparecendo por baixo, raízes abertas. t: 0 pequena, 1 média, 2 grande */
const DIM162=[[62,33,28,5.4],[84,47,39,7],[100,56,46,8.2]];
function tronco162(p,q,H,R,B,E){const{el,membro}=ESC161,r=rnd162(q.s*911+7),lean=(r()-.5)*.10,casca=(x,y,z)=>{const v=Math.sin(x*1.15*(6/R)+Math.sin(y*.16+q.s)*1.5+z*.5);return v>.62?E:q.musgo&&y<H*.45&&x<0&&ruido162(x*.3,y*.22,z*.3,q.s)>.62?'#5f8a38':null},n=Math.ceil(H/3.2);
  for(let k=0;k<=n;k++){const f=k/n,rr=R*(.62+.62*Math.pow(1-f,4)+.10*(1-f));p.push(el([Math.sin(f*2.2+q.s)*1.6+lean*f*H,1.6+f*H,0],[rr,7,rr*.95],B,{g:1,liso:rr,f:casca}))}
  for(let k=0;k<7;k++){const a=k*.898+.35+r()*.3,L=R*(1.7+r()*.7);p.push(...membro([Math.cos(a)*R*.7,R*.95,Math.sin(a)*R*.7],[Math.cos(a)*L,.8,Math.sin(a)*L*.8],R*.42,1.1,B,{g:1,f:casca}))}return casca}
function arv162(q){const{membro}=ESC161,p=[],r=rnd162(q.s*2713+17),[cy,rx,ry,R]=DIM162[q.t],B='#7a5030',E='#51321e',C=q.C;const TT=[0,cy,0,rx,ry,rx*.8],casca=tronco162(p,q,q.nua?cy*.78:cy-ry*.35,R,B,E);
  if(q.nua){const neve=[];const ramo=(x,y,a,L,w,n)=>{const X=x+Math.sin(a)*L,Y=y+Math.cos(a)*L,z=(r()-.5)*4;p.push(...membro([x,y,0],[X,Y,z],w,Math.max(.8,w*.55),B,{g:2,f:casca}));if(q.neve)for(let k=0;k<4;k++){const f=.2+k*.24;if(r()<Math.abs(Math.sin(a))*1.5-.15)neve.push([x+(X-x)*f-Math.sign(Math.sin(a))*w*.3,y+(Y-y)*f+w*(1-f*.4)*.78,z*f+.8,Math.max(1,w*.5)])}if(n>0){const m=n>1?3:2;for(let k=0;k<m;k++)ramo(X,Y,a+(k-(m-1)/2)*(.62+r()*.25)+(r()-.5)*.2,L*(.62+r()*.16),Math.max(.95,w*.55),n-1)}};
    const h0=cy*.72;ramo(0,h0,-.62-r()*.15,rx*.42,R*.50,2);ramo(0,h0+2,.60+r()*.15,rx*.42,R*.50,2);ramo(0,h0+4,(r()-.5)*.3,rx*.40,R*.46,2);ramo(0,h0*.80,q.s%2?1.05:-1.05,rx*.34,R*.34,1);
    for(const[x,y,z,w]of neve)p.push(ESC161.el([x,y,z],[w*1.5,w*.85,w],'#f2f7ff',{g:30,liso:.5}));return{p,o:[]}}
  p.push(...membro([-1,cy-ry*.9,2],[-rx*.5,cy-ry*.2,3],R*.42,R*.25,B,{g:2,f:casca}),...membro([1,cy-ry*.85,2],[rx*.5,cy-ry*.2,3],R*.42,R*.25,B,{g:2,f:casca}));
  const tu=4.6+q.t*.5,n=8+q.s%3;copa162(p,0,cy+ry*.18,-rx*.12,rx*.66,ry*.62,rx*.5,52+q.t*22,tu*1.12,C,q.s,3,TT);
  for(let k=0;k<n;k++){const a=-2.95+k/(n-1)*5.9+(r()-.5)*.3,x=Math.sin(a)*rx*.62,y=cy+Math.cos(a)*ry*.55,s=.36+r()*.10;copa162(p,x,y,rx*(.10+.22*(1-Math.cos(a))/2),rx*s,ry*s*.92,rx*s*.8,22+q.t*7,tu,C,q.s+k*3+1,8+k*4,TT)}
  for(let k=0;k<3;k++)copa162(p,(k-1)*rx*.40+(r()-.5)*4,cy-ry*.16+(r()-.5)*ry*.35,rx*.42,rx*.33,ry*.30,rx*.26,18+q.t*5,tu*.94,C,q.s+k*5+40,60+k*4,TT);
  if(q.fruta){for(let k=0;k<15;k++){const a=r()*6.28,d=Math.sqrt(r())*.78;p.push(ESC161.el([Math.cos(a)*rx*d,cy+Math.sin(a)*ry*d-1,rx*.74*Math.sqrt(1-d*d*.7)+3],[2.5,2.5,2.2],q.fruta,{g:90+k,liso:.2}))}}
  return{p,o:[]}}
/* araucária: tronco reto e alto, candelabro de galhos com tufos de agulha no alto. e = escala */
function arauc162(q){const{el,membro}=ESC161,p=[],r=rnd162(q.s*331+3),e=q.e||1,H=74*e,B='#7c5238',E='#4a2f20',C=q.C,V_=verde162(C);const casca=(x,y,z)=>Math.sin(y*1.05/Math.sqrt(e)+Math.sin(x*.9)*1.1)>.66?E:null;for(let k=0;k<=30;k++){const f=k/30,rr=(4.6-1.7*f+2.4*Math.pow(1-f,7))*e;p.push(el([0,1.6*e+f*H,0],[rr,2.6*e,rr],B,{g:1,f:casca}))}
  for(let k=0;k<5;k++){const a=k*1.256+.4;p.push(...membro([Math.cos(a)*3*e,4*e,Math.sin(a)*3*e],[Math.cos(a)*8*e,.9,Math.sin(a)*6*e],2*e,1,B,{g:1,f:casca}))}
  const AND=[[60,24,11,3.9],[68,25.5,12,4.2],[76,21,10,4.2],[83,13,7,4]];AND.forEach(([y,R,n,t],j)=>{for(let k=0;k<n;k++){const a=k/n*6.283+j*.35+r()*.15,x=Math.sin(a)*R*e,z=Math.cos(a)*R*e*.62,Y=(y+2.2+Math.sin(a*2)*1)*e;if(z>-6*e)p.push(...membro([0,(y-5)*e,0],[x*.86,(y)*e,z*.86],1.5*e,1*e,B,{g:2+j,f:casca}));for(let m=0;m<6;m++){const b=m*1.047,d=m?t*.72*e:0,s=t*(.62+r()*.2)*e;p.push(el([x+Math.cos(b)*d,Y+(m?0:t*.3*e)+r(),z+Math.sin(b)*d*.7],[s*1.12,s*.66,s],m%3===0?V_.alto:V_.cor,{g:20+j*14+k,liso:1,f:folha162(V_,q.s+k)}))}
      if(q.neve)p.push(el([x,Y+t*.62*e,z+.6],[t*1.12*e,t*.36*e,t*.9*e],'#f4f9ff',{g:20+j*14+k,liso:.5}))}});return{p,o:[]}}
/* coqueiro: tronco curvo anelado, folhas arqueadas de folíolos e cocos */
function coco162(q){const{el,membro}=ESC161,p=[],r=rnd162(q.s*71+9),lado=q.s%2?-1:1,H=54,X=f=>lado*(f*f*9-3),B='#a87c4c',E='#765232';for(let k=0;k<=30;k++){const f=k/30;p.push(el([X(f),1.4+f*H,0],[3-.8*f+1.8*Math.pow(1-f,6),1.8,2.8-.7*f],k%3===0?E:B,{g:1+k%3,liso:.5}))}
  const tx=X(1),ty=H+2,F_=verde162({cor:'#3a9634',alto:'#4fae3a',baixo:'#22682c',luz:'#a4d850',som:'#22682c'});for(let k=0;k<11;k++){const a=k/11*6.283+.25,L=21+r()*4,cx=Math.sin(a),cz=Math.cos(a),alt=k%2?7.5:3.5;for(let m=0;m<13;m++){const f=(m+1)/13,x=tx+cx*L*f,y=ty+alt*Math.sin(f*2.2)*1.25-f*f*12,z=cz*L*.72*f,w=3.4*Math.sin(Math.min(1,f*1.25+.12)*2.6)+.5;p.push(el([x,y,z],[1.9+Math.abs(cz)*w*.55,Math.max(.8,1+w*.30),1.4+Math.abs(cx)*w*.7],m%3===2?F_.baixo:f>.7?F_.alto:F_.cor,{g:10+k,liso:.6,z:cx*(f*1.5-.5)*-.8}));if(m%2&&w>1.4)for(const l of[-1,1])p.push(el([x+cz*l*w*.7,y-1.2-w*.35,z-cx*l*w*.6],[1.1,1.8+w*.2,.9],F_.baixo,{g:10+k,liso:.5}))}}
  for(const[a,b,c]of[[-2.6,-1.6,3],[1,-2.4,3.8],[3.4,-1,2.4]])p.push(el([tx+a,ty+b,c],[2.4,2.5,2.3],'#7a4d28',{g:40+a,liso:.2}));return{p,o:[]}}
/* figueira centenária: copa aberta em dois braços, tronco sulcado, raízes de tábua, oco e cipós */
function figueira162(q){const{el,membro}=ESC161,p=[],r=rnd162(77),C=q.C,B='#6e4c34',E='#452c20',casca=(x,y,z)=>{const v=Math.sin(x*.62+Math.sin(y*.06+1)*2.2+z*.2);return v>.55?E:x<-6&&y<70&&ruido162(x*.12,y*.09,z*.1,4)>.60?'#587f36':null};
  for(let k=0;k<=34;k++){const f=k/34,rr=30-7*f+9*Math.pow(1-f,3);p.push(el([0,3+f*108,0],[rr,13,rr*.62],B,{g:1,liso:16,f:casca}))}
  for(const[x,z,w]of[[-74,8,11],[-52,18,10],[74,8,11],[50,18,10],[-26,24,8],[27,24,8]]){const L_=Math.hypot(x*.64,31),nx=31/L_,ny=x*.64/L_,ff=(a,b)=>{const d=(a-x)*nx+(b-3)*ny;return Math.sin(d*.95+Math.sin(a*.11)*.9)>.60?E:d>w*.45&&ruido162(a*.10,b*.10,z*.1,9)>.56?'#587f36':null};p.push(...membro([x*.36,34,z*.5],[x,3,z],w,4,B,{g:1,liso:6,f:ff}))};
  p.push(...membro([-8,100,4],[-52,146,4],15,8,B,{g:2,f:casca}),...membro([8,100,4],[50,150,4],15,8,B,{g:2,f:casca}),...membro([0,104,6],[2,140,8],10,6,B,{g:2,f:casca}));
  p.push(el([0,30,20],[14,21,5],[[12,7,8],[14,8,9],[18,11,10],[24,15,12],[30,19,15]],{g:3,liso:9}));for(let k=0;k<18;k++){const a=k/18*6.283;p.push(el([Math.cos(a)*15.5,30+Math.sin(a)*22,19.5],[3.4,3.4,3],'#8a6242',{g:4,f:casca}))}
  const L=[[-60,150,0,30,22],[-38,176,-4,34,24],[38,180,-4,34,24],[64,152,0,28,22],[0,162,-8,34,22],[-66,128,8,25,17],[-30,136,12,27,18],[30,134,12,28,18],[66,126,8,24,17],[-8,190,-10,28,17],[-46,112,14,20,13],[44,110,14,20,13],[0,142,16,24,15]];L.forEach(([x,y,z,a,b],k)=>copa162(p,x,y,z,a*.80,b*.80,a*.6,40,6.4,C,31+k*3,10+k*4,[0,148,0,92,54,40]));
  for(const[x,y,h]of[[-47,104,58],[17,122,30],[45,104,66],[-22,122,24]]){let ax=x;for(let k=0;k<h/2.6;k++){ax+=(Math.sin(k*.35+x)*.35);p.push(el([ax,y-k*2.6,26],[1.2,2,1.1],k%4===2?'#7bb544':'#4e8a34',{g:80,liso:.4}))}}return{p,o:[]}}
Object.assign(MOD161,{pedra:pedra162,toco:toco162,arbusto:arbusto162,arvore:arvore162,minerio:minerio162,arv:arv162,arauc:arauc162,coco:coco162,figueira:figueira162});
/* ---------- acabamento dos personagens: mesma estrutura e mesmas cores, outra qualidade ----------
   Cada ponto guarda a cor que o artista deu; o que muda é a luz: volume redondo no lugar do corte reto,
   mechas e brilho no cabelo, trama na palha, dobra no pano, sombra embaixo do chapéu e do queixo, contorno colorido. */
const RET161=(()=>{
const lm=(v,a,b)=>v<a?a:v>b?b:v;
const hsl=(r,g,b)=>{r/=255;g/=255;b/=255;const M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m,l=(M+m)/2;let h=0;if(d){h=M===r?((g-b)/d+6)%6:M===g?(b-r)/d+2:(r-g)/d+4;h*=60}return[h,d?d/(1-Math.abs(2*l-1)+1e-6):0,l,d]};
const rgb=(h,s,l)=>{h=(h%360+360)%360;const c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs(h/60%2-1)),m=l-c/2,q=h<60?[c,x,0]:h<120?[x,c,0]:h<180?[0,c,x]:h<240?[0,x,c]:h<300?[x,0,c]:[c,0,x];return q.map(v=>Math.round((v+m)*255))};
/* gira a matiz: sombra vai pro violeta, luz vai pro amarelo, pelo caminho mais curto */
const gira=(h,alvo,g)=>{let d=((alvo-h+540)%360)-180;return h+Math.sign(d)*Math.min(Math.abs(d),g)};
function faz(D,W,H,op){op=op||{};const n=W*H,out=new Uint8ClampedArray(D),C=[],A=new Uint8Array(n);for(let i=0;i<n;i++){if(D[i*4+3]>120)A[i]=1;C.push(hsl(D[i*4],D[i*4+1],D[i*4+2]))}
  const PAL=new Uint8Array(n);let t0=H,b0=0;for(let i=0;i<n;i++)if(A[i]){const y=i/W|0;t0=Math.min(t0,y);b0=Math.max(b0,y)}if(op.chapeu&&!op.loiro)for(let i=0;i<n;i++){const c=C[i];if(A[i]&&c[0]>32&&c[0]<58&&c[1]>.32&&c[2]>.36&&(i/W|0)<t0+(b0-t0)*.40)PAL[i]=1}
  const R=new Int32Array(n).fill(-1),L=[],par=(a,b)=>{if(PAL[a]!==PAL[b])return false;const p=C[a],q=C[b],cp=p[3],cq=q[3];if(cp<.10&&cq<.10)return Math.abs(p[2]-q[2])<.24;if((cp<.10)!==(cq<.10))return Math.abs(p[2]-q[2])<.07&&Math.abs(cp-cq)<.05;let dh=Math.abs(p[0]-q[0]);dh=Math.min(dh,360-dh);return dh<14&&Math.abs(p[2]-q[2])<.20};
  for(let s=0;s<n;s++){if(!A[s]||R[s]>=0)continue;const id=L.length,P=[s];R[s]=id;for(let k=0;k<P.length;k++){const i=P[k],x=i%W,y=i/W|0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b;if(X<0||Y<0||X>=W||Y>=H)continue;const j=Y*W+X;if(A[j]&&R[j]<0&&par(i,j)){R[j]=id;P.push(j)}}}
    let x0=W,x1=0,y0=H,y1=0,sl=0,sr=0,sg=0,sb=0;for(const i of P){const x=i%W,y=i/W|0;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);sl+=C[i][2];sr+=D[i*4];sg+=D[i*4+1];sb+=D[i*4+2]}const m=P.length;L.push({P,x0,x1,y0,y1,n:m,l:sl/m,c:[sr/m,sg/m,sb/m]})}
  let top=H,bot=0;for(let i=0;i<n;i++)if(A[i]){const y=i/W|0;top=Math.min(top,y);bot=Math.max(bot,y)}const alt=bot-top+1,cab=top+alt*.60;
  for(const r of L){const h=hsl(...r.c),cy=(r.y0+r.y1)/2,quente=h[0]>8&&h[0]<36&&h[3]>.12;r.h=h;if(PAL[r.P[0]]&&r.n>=9){r.t='chapeu';continue}if(quente&&h[2]>.60&&h[3]>.22){r.t=r.n<9?'miudo':'pele';continue}if(r.n<9||(quente&&r.n<34&&cy>top+alt*.6&&cy<top+alt*.86&&h[2]>.5)){r.t='miudo';continue}
    if(r.y0>top+alt*.84)r.t='sapato';else if(op.chapeu&&!op.loiro&&h[0]>28&&h[0]<58&&h[1]>.32&&h[2]>.40&&r.y0<top+alt*.36&&!(r.y1>top+alt*.5))r.t='chapeu';else if(cy<cab){if(!op.chapeu&&quente&&h[2]>.62&&h[1]>.45)r.t='pele';else if(quente&&h[2]>.30&&r.y0>top+2&&r.y1>top+alt*.36&&!(h[2]<.40&&r.y0<top+alt*.22))r.t='pele';else if(op.chapeu&&r.y0<=top+alt*.27&&r.y1<top+alt*.44)r.t='chapeu';else r.t='cabelo'}else r.t=quente&&r.n<46&&h[2]>.36&&r.x1-r.x0<10&&r.y1-r.y0<10?'pele':'roupa'}
  const LN=new Float32Array(n);for(let i=0;i<n;i++)LN[i]=C[i][2];
  for(const r of L){if(r.t==='miudo')continue;const w=r.x1-r.x0+3,h=r.y1-r.y0+3,B=new Float32Array(w*h),O=new Float32Array(w*h);for(const i of r.P){const k=((i/W|0)-r.y0+1)*w+(i%W)-r.x0+1;B[k]=1;O[k]=C[i][2]}
    const bl=(S,q)=>{const T=new Float32Array(w*h),Q=new Float32Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){let s=0;for(let k=-q;k<=q;k++){const X=x+k;if(X>=0&&X<w)s+=S[y*w+X]}T[y*w+x]=s/(2*q+1)}for(let x=0;x<w;x++)for(let y=0;y<h;y++){let s=0;for(let k=-q;k<=q;k++){const Y=y+k;if(Y>=0&&Y<h)s+=T[Y*w+x]}Q[y*w+x]=s/(2*q+1)}return Q};
    const q=Math.max(1,Math.min(4,Math.round(Math.min(w,h)*.18))),F=bl(bl(B,q),q),S1=bl(O,1),A1=bl(B,1),cx=(r.x0+r.x1)/2,cy=(r.y0+r.y1)/2,rx=(r.x1-r.x0+2)/2,ry=(r.y1-r.y0+2)/2;
    /* quanto a luz original varia nesta parte: a nova usa a mesma folga */let va=0;for(const i of r.P)va+=Math.abs(C[i][2]-r.l);va=lm(va/r.n*2.3,.07,.17);
    const K={pele:.30,cabelo:.50,chapeu:.50,roupa:.60,sapato:.35}[r.t],amp={pele:va*.85,cabelo:va*1.0,chapeu:va*1.0,roupa:va*1.05,sapato:va}[r.t];
    for(const i of r.P){const x=i%W,y=i/W|0,k=(y-r.y0+1)*w+x-r.x0+1,g=(a,c)=>{const j=k+c*w+a;return j>=0&&j<w*h?F[j]:0};let nx=-(g(1,0)-g(-1,0))*2.1+(x-cx)/rx*.55,ny=-(g(0,1)-g(0,-1))*2.1+(y-cy)/ry*.62;
      let s=lm(-nx*.42-ny*.80+.10,-1,1);
      /* detalhe fino (costura, listra, xadrez) não é luz: fica */const med=S1[k]/(A1[k]||1),fino=Math.abs(C[i][2]-med)>.045?1:0;
      let l=C[i][2]*(1-K)+(r.l+s*amp+(C[i][2]-med)*.9)*K;if(fino)l=C[i][2]*.72+l*.28;
      if(r.t==='cabelo'&&r.n>16){const an=Math.atan2(x-cx,(y-r.y0)+6),me=Math.sin(an*12+Math.sin(y*.5)*.55);if(me<-.55)l-=.045+r.l*.07;else if(me>.62)l+=.025+r.l*.03;const fx=(y-r.y0)/Math.max(9,ry*2),u=(x-cx)/rx,ar=fx-.27-u*u*.16;if(r.n>50&&Math.abs(ar)<.07&&u>-.80&&u<.62&&me>-.55)l+=.07+r.l*.12}
      else if(r.t==='chapeu'){if(r.h[0]>28&&r.h[0]<56&&r.h[1]>.35&&r.h[2]>.42&&r.n>30){const tr=(x+(y&1)*2)&3;if(tr===0)l-=.040;else if(tr===2)l+=.026}}
      else if(r.t==='roupa'&&r.n>50&&!fino){const v=(y-r.y0)/(r.y1-r.y0+1),u=(x-cx)/rx,d=Math.sin(u*7.5+v*3.2*(u>0?1:-1));if(v>.45&&d>.80)l-=.05*v;else if(v>.45&&d<-.86)l+=.035*v}
      LN[i]=l}}
  /* sombras de encontro: chapéu/cabelo sobre o rosto, queixo sobre a roupa, manga sobre o corpo */
  for(let i=W;i<n;i++){if(!A[i])continue;const r=L[R[i]];if(r.t==='miudo')continue;for(let d=1;d<=2;d++){const j=i-W*d;if(j<0||!A[j]||R[j]===R[i])continue;const o=L[R[j]];if(o.n<12)continue;const f=d===1?1:.5;if(r.t==='pele'&&(o.t==='chapeu'||o.t==='cabelo')){LN[i]-=.085*f;break}if(r.t==='cabelo'&&o.t==='chapeu'){LN[i]-=.06*f;break}if(r.t==='roupa'&&o.t==='pele'&&(j/W|0)<cab+5){LN[i]-=.07*f;break}}}
  for(let i=0;i<n;i++){if(!A[i]||L[R[i]].t==='miudo')continue;const c=C[i],q=1/28,l0=c[2],l=lm(Math.round(LN[i]/q)*q,.05,.965),d=l-l0,pl=L[R[i]].t==='pele';let h=c[0],s=c[1];if(c[3]>.03){if(d<0){const q0=pl||c[0]>8&&c[0]<30&&c[1]>.2;h=gira(h,q0?352:c[0]>=30&&c[0]<80?26:262,lm(-d*(q0?32:c[0]>=30&&c[0]<80?22:100),0,q0||c[0]>=30&&c[0]<80?5:13));s=lm(s*(1-d*(pl?.1:.45)),0,1)}else{h=gira(h,48,pl?0:lm(d*40*Math.max(0,(l-.45)*2.6),0,7));s=lm(s*(1-d*(l<.45?.9:.15)),0,1)}}else if(d<0){h=262;s=lm(s+(-d)*.5,0,.18)}
    /* a cor não pode ficar mais viva só porque escureceu */s=Math.min(s,c[3]*(d<0?1.10:1.04)/(1-Math.abs(2*l-1)+1e-3)+.02);const o=rgb(h,s,l);out[i*4]=o[0];out[i*4+1]=o[1];out[i*4+2]=o[2]}
  const fin=new Uint8ClampedArray(out);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(A[i])continue;let b=-1;for(const[a,c]of[[0,1],[1,0],[-1,0],[0,-1]]){const X=x+a,Y=y+c;if(X>=0&&Y>=0&&X<W&&Y<H&&A[Y*W+X]){b=Y*W+X;break}}if(b>=0){const c=[0,1,2].map(z=>out[b*4+z]*.24+[30,16,34][z]*.76);fin[i*4]=c[0];fin[i*4+1]=c[1];fin[i*4+2]=c[2];fin[i*4+3]=255}}
  return fin}
return{faz}})();
/* ---------- acabamento de construções, móveis e objetos ----------
   Tira o corte diagonal das partes lisas, dá volume, sombra do beiral, telha com variação, vidro com brilho,
   reboco com textura, musgo no pé da parede e contorno colorido. O desenho e as cores continuam os do artista. */
const ACAB162=(()=>{
const lm=(v,a,b)=>v<a?a:v>b?b:v;
const hsl=(r,g,b)=>{r/=255;g/=255;b/=255;const M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m,l=(M+m)/2;let h=0;if(d){h=M===r?((g-b)/d+6)%6:M===g?(b-r)/d+2:(r-g)/d+4;h*=60}return[h,d?d/(1-Math.abs(2*l-1)+1e-6):0,l,d]};
const rgb=(h,s,l)=>{h=(h%360+360)%360;const c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs(h/60%2-1)),m=l-c/2,q=h<60?[c,x,0]:h<120?[x,c,0]:h<180?[0,c,x]:h<240?[0,x,c]:h<300?[x,0,c]:[c,0,x];return q.map(v=>Math.round((v+m)*255))};
const gira=(h,a,g)=>{const d=((a-h+540)%360)-180;return h+Math.sign(d)*Math.min(Math.abs(d),g)};
const hh=(x,y)=>{let n=(x*374761393+y*668265263)|0;n=(n^(n>>>13))*1274126177|0;return((n^(n>>>16))>>>0)/4294967296};
const vn=(x,y,e,s)=>{const X=x/e+s*7.3,Y=y/e+s*3.1,i=Math.floor(X),j=Math.floor(Y),f=X-i,g=Y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return (hh(i,j)*(1-u)+hh(i+1,j)*u)*(1-v)+(hh(i,j+1)*(1-u)+hh(i+1,j+1)*u)*v};
function faz(D,W,H,op){op=op||{};const n=W*H,out=new Uint8ClampedArray(D),C=[],A=new Uint8Array(n);for(let i=0;i<n;i++){if(D[i*4+3]>120)A[i]=1;C.push(hsl(D[i*4],D[i*4+1],D[i*4+2]))}
  const LN=new Float32Array(n),SN=new Float32Array(n),HN=new Float32Array(n);const VX=new Float32Array(n),VY=new Float32Array(n).fill(-.12);for(let i=0;i<n;i++){LN[i]=C[i][2];HN[i]=C[i][0];SN[i]=0}
  /* famílias de cor ligadas */
  const R=new Int32Array(n).fill(-1),L=[],par=(a,b)=>{const p=C[a],q=C[b],cp=p[3],cq=q[3],dl=Math.abs(p[2]-q[2]);if(cp<.10&&cq<.10)return dl<(p[2]>.58&&q[2]>.58?.25:.15);if((cp<.10)!==(cq<.10))return dl<.10&&Math.abs(cp-cq)<.08;let dh=Math.abs(p[0]-q[0]);dh=Math.min(dh,360-dh);return dh<13&&dl<.16};
  for(let s=0;s<n;s++){if(!A[s]||R[s]>=0)continue;const id=L.length,P=[s];R[s]=id;for(let k=0;k<P.length;k++){const i=P[k],x=i%W,y=i/W|0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b;if(X<0||Y<0||X>=W||Y>=H)continue;const j=Y*W+X;if(A[j]&&R[j]<0&&par(i,j)){R[j]=id;P.push(j)}}}
    let x0=W,x1=0,y0=H,y1=0,sl=0;for(const i of P){const x=i%W,y=i/W|0;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);sl+=C[i][2]}const m=P.length;L.push({P,x0,x1,y0,y1,n:m,l:sl/m})}
  let top=H,bot=0;for(let i=0;i<n;i++)if(A[i]){const y=i/W|0;top=Math.min(top,y);bot=Math.max(bot,y)}
  /* beiral: última linha em que a silhueta ainda tem a largura do telhado */
  let bei=-1;if(op.casa){const lar=[];let mx=0;for(let y=0;y<H;y++){let a=-1,b=-1;for(let x=0;x<W;x++)if(A[y*W+x]){if(a<0)a=x;b=x}lar.push(a<0?0:b-a+1)}const lim=top+(bot-top)*.72;for(let y=top+8;y<lim;y++)mx=Math.max(mx,lar[y]);for(let y=top+8;y<lim;y++)if(lar[y]>=mx-2)bei=y;if(op.bei!=null)bei=op.bei;else if(bei>=lim-2)bei=-1}
  /* partes lisas: o corte diagonal some; fica um degradê suave de cima pra baixo */
  for(const r of L){const lar=r.x1-r.x0+1,alt=r.y1-r.y0+1;if(r.n<(op.casa?60:26)||lar<4||alt<4)continue;
    /* quanto de borda interna tem? textura (telha, tijolo) fica como está */let bo=0;const nv={};for(const i of r.P){const x=i%W;if(x<W-1&&R[i+1]===R[i]&&Math.abs(C[i][2]-C[i+1][2])>.012)bo++;if(i+W<n&&R[i+W]===R[i]&&Math.abs(C[i][2]-C[i+W][2])>.012)bo++;const k=Math.round(C[i][2]*60);nv[k]=(nv[k]||0)+1}
    const tex=bo/r.n;if(tex>.34)continue;const w=lar+2,h=alt+2,B=new Float32Array(w*h),O=new Float32Array(w*h);for(const i of r.P){const k=((i/W|0)-r.y0+1)*w+(i%W)-r.x0+1;B[k]=1;O[k]=C[i][2]}
    const bl=(S,q)=>{const T=new Float32Array(w*h),Q=new Float32Array(w*h);for(let y=0;y<h;y++){let s=0;for(let k=0;k<=q&&k<w;k++)s+=S[y*w+k];for(let x=0;x<w;x++){T[y*w+x]=s/(2*q+1);if(x+q+1<w)s+=S[y*w+x+q+1];if(x-q>=0)s-=S[y*w+x-q]}}for(let x=0;x<w;x++){let s=0;for(let k=0;k<=q&&k<h;k++)s+=T[k*w+x];for(let y=0;y<h;y++){Q[y*w+x]=s/(2*q+1);if(y+q+1<h)s+=T[(y+q+1)*w+x];if(y-q>=0)s-=T[(y-q)*w+x]}}return Q};
    const S1=bl(O,1),A1=bl(B,1),q=Math.max(1,Math.min(op.casa?3:4,Math.round(Math.min(w,h)*.2))),F=bl(bl(B,q),q),cx=(r.x0+r.x1)/2,cy=(r.y0+r.y1)/2,rx=lar/2,ry=alt/2;let va=0;for(const i of r.P)va+=Math.abs(C[i][2]-r.l);va=lm(va/r.n*2.2,.035,.13);
    const plana=op.casa&&r.n>150;for(const i of r.P){const x=i%W,y=i/W|0,k=(y-r.y0+1)*w+x-r.x0+1,g=(a,c)=>F[k+c*w+a]||0,med=S1[k]/(A1[k]||1),de=C[i][2]-med,fino=Math.abs(de)>.04;let s;if(plana)s=(cy-y)/ry*.45+(g(0,1)-g(0,-1))*.6;else{const nx=-(g(1,0)-g(-1,0))*2+(x-cx)/rx*.45,ny=-(g(0,1)-g(0,-1))*2+(y-cy)/ry*.7;s=lm(-nx*.38-ny*.78,-1,1);const q=Math.max(1,Math.hypot(nx,ny));VX[i]=nx/q*.9;VY[i]=ny/q*.9}
      let l=r.l+s*va*(plana?.8:1.15)+de*(fino?1:.35);if(plana){/* reboco: manchas quase invisíveis */const t=hh(x>>2,y>>1);l+=t>.86?.018:t<.12?-.018:0}const K=plana?.86:.62;LN[i]=C[i][2]*(1-K)+l*K}}
  if(op.casa&&bei>0){const larT=[];/* cor da telha: a família que manda acima do beiral */const hi=new Float32Array(37);for(let y=top;y<bei;y++)for(let x=0;x<W;x++){const c=C[y*W+x];if(A[y*W+x])hi[c[3]<.07?36:c[0]/10|0]+=c[2]>.72&&c[3]<.07?0:1}let hm=0;for(let k=0;k<37;k++)if(hi[k]>hi[hm])hm=k;const tel=c=>hm===36?c[3]<.09&&c[2]<.62:c[3]>=.05&&Math.min(Math.abs(c[0]-hm*10-5),360-Math.abs(c[0]-hm*10-5))<17&&c[2]<.74,sem=(W*7+H*3+hm)%31;for(let y=top;y<=bei;y++){let a=-1,b=-1;for(let x=0;x<W;x++)if(A[y*W+x]){if(a<0)a=x;b=x}larT[y]=[a,b]}
    const la0=larT[Math.min(bei,Math.round(top+(bei-top)*.18))]||[0,0],la1=larT[bei],empena=(la0[1]-la0[0])<(la1[1]-la1[0])*.5,meio=(la1[0]+la1[1])/2;
    for(let i=0;i<n;i++){if(!A[i])continue;const x=i%W,y=i/W|0;VX[i]=0;VY[i]=-.06;if(y<bei-1&&tel(C[i])){VX[i]=empena?lm((x-meio)/5,-1,1)*.60:0;VY[i]=empena?-.42:-.62}
      if(y<bei-1){/* telhado: cada telha com o seu tom, cumeeira clara, base mais escura */const f=(y-top)/(bei-top+1),fi=y>>2,te=hh(((x+(fi&1)*2)>>2)+7,fi*3+1);if(tel(C[i])){LN[i]+=(te-.5)*.075+(.5-f)*.05;if(te>.93)HN[i]=gira(HN[i],40,6);if(op.musgo){const q=vn(x,y*1.5,9,sem)*.7+vn(x,y,3,sem+5)*.3+(f-.55)*.35;if(q>.70&&C[i][2]>.13)SN[i]=q>.75?1:2}}const la=larT[y];if(la&&(x-la[0]<2||la[1]-x<2)&&f<.96)LN[i]+=.05}
      else{/* parede: sombra do beiral em dois tons, pé da parede encardido */const d=y-bei;if(d>=1&&d<=5)LN[i]-=.155;else if(d>5&&d<=7)LN[i]-=.075;const b=bot-y;if(b<6&&b>=0)LN[i]-=.045*(1-b/6)+.012}}
    /* laterais da parede recuam */for(let y=bei+2;y<=bot;y++){let a=-1,b=-1;for(let x=0;x<W;x++)if(A[y*W+x]){if(a<0)a=x;b=x}if(a<0)continue;for(let k=0;k<3;k++){if(b-k>a)LN[y*W+b-k]-=.055*(1-k/3);LN[y*W+a+k]-=.030*(1-k/3);VX[y*W+b-k]=.6-k*.2;VX[y*W+a+k]=-.6+k*.2}}
    /* musgo no pé, só na pedra */for(let x=0;x<W;x++)for(let y=bot-6;y<=bot;y++){const i=y*W+x;if(!A[i]||C[i][3]>.13||C[i][2]<.28||C[i][2]>.72)continue;if(vn(x,y,5,3)*.65+vn(x,y,2,8)*.35>.52+(bot-y)*.06)SN[i]=(bot-y)<3?1:2}}
  /* vidro: reflexo do céu em diagonal */for(let i=0;i<n;i++){if(!A[i])continue;const c=C[i];if(c[0]>194&&c[0]<222&&c[1]>.30&&c[2]>.40&&c[2]<.86&&(!op.casa||bei<0||(i/W|0)>top+6)&&L[R[i]].n<230){const x=i%W,y=i/W|0,k=(x+y*1)%17;if(k<3)LN[i]+=.10;else if(k===4)LN[i]+=.06;else LN[i]-=.012}}
  for(let i=0;i<n;i++){if(!A[i])continue;const c=C[i],l0=c[2],l=lm(LN[i],.035,.975),d=l-l0;if(SN[i]){const t=hh(i%W,i/W|0),m=SN[i]===1?.62:.34,v=rgb(88+t*16,.40,lm(l*.86+(t-.5)*.05,.13,.44)),b=rgb(c[0],c[1],l),o=v.map((q,k)=>q*m+b[k]*(1-m));out[i*4]=o[0];out[i*4+1]=o[1];out[i*4+2]=o[2];continue}if(Math.abs(d)<.004&&HN[i]===c[0])continue;let h=HN[i],s=c[1];const qu=c[0]<80||c[0]>330;
    if(c[0]>186&&c[0]<226&&c[3]>.05){s=c[1]}else if(c[3]>.03){if(d<0)h=gira(h,qu?(c[0]>=30&&c[0]<80?22:350):262,lm(-d*(qu?26:80),0,qu?5:11));else h=gira(h,48,lm(d*26,0,5));s=Math.min(s*(1+Math.max(0,-d)*.35),c[3]*(d<0?1.10:1.03)/(1-Math.abs(2*l-1)+1e-3)+.015)}else if(d<0){h=256;s=lm(s+(-d)*.55,0,.16)}
    const o=rgb(h,lm(s,0,1),l);out[i*4]=o[0];out[i*4+1]=o[1];out[i*4+2]=o[2]}
  /* pra que lado cada ponto está virado, com o relevo da própria textura */if(op.norm){const N=out.nor=new Uint8ClampedArray(n*4),g=(i,j)=>j>=0&&j<n&&A[j]?LN[j]:LN[i];for(let i=0;i<n;i++){if(!A[i])continue;const x=i%W;let a=VX[i]-((x<W-1?g(i,i+1):LN[i])-(x?g(i,i-1):LN[i]))*.9,b=VY[i]-(g(i,i+W)-g(i,i-W))*.9;const q=Math.max(1,Math.hypot(a,b));N[i*4]=51;N[i*4+1]=Math.round((.5+b/q*.5)*94);N[i*4+2]=Math.round(64+191*(.5+a/q*.5));N[i*4+3]=255}}
  return out}
return{faz}})();
return{ESC161,MOD161,RET161,ACAB162}}
const COR161={
 vaca:{'':{cor:'#f4efe6',mancha:'#3a3230',meia:'#f4efe6',casco:'#4a3c38',rosa:'#f0a8a4',tufo:'#3a3230',focinho:'#f2b8b0',narina:'#a85a5c',chifre:'#e8d6ae'},marrom:{mancha:'#7e4826',tufo:'#7e4826'},caramelo:{cor:'#d0924e',mancha:'#f6f0e4',meia:'#f6f0e4',tufo:'#9a5c2a',focinho:'#f2c4aa'},preta:{cor:'#46403e',mancha:null,meia:'#f4efe6',tufo:'#2c2624',focinho:'#c89a94',narina:'#6a4444'}},
 cabra:{'':{cor:'#c8843e',barriga:'#e8c898',meia:'#f4ead8',casco:'#3e302c',rosa:'#e8a498',faixa:'#f6ecd8',barba:'#f6ecd8',chifre:'#8a7a68',narina:'#7a4038'},branca:{cor:'#f2ece0',barriga:'#faf6ee',meia:'#f2ece0',faixa:null,barba:'#fffaf0'},preta:{cor:'#4a4240',barriga:'#766a64',meia:'#4a4240',barba:'#6a5e58',faixa:'#e8e0d4'}},
 ovelha:{'':{cor:'#f0e8d8',cara:'#4a403e',pele:'#ecd0bc',casco:'#2c2424',rosa:'#c88a88',nariz:'#6a5552'},creme:{cor:'#ecd6ae'},preta:{cor:'#625850',cara:'#2c2524',pele:'#8a7a70'}},
 porco:{'':{cor:'#f2b0a8',escuro:'#dc8e8a',casco:'#7a4a48',focinho:'#ee9490',narina:'#a04a50',bochecha:'#f08c8c'},malhado:{mancha:'#4c3e3a'},preto:{cor:'#524846',escuro:'#3c3432',focinho:'#8a6c66',narina:'#2c2020',casco:'#2c2424',bochecha:null}},
 cavalo:{'':{cor:'#a85e34',crina:'#3a2620',crinaL:'#5c4030',meia:'#f2ead8',casco:'#3a302c',focinho:'#7c4630',narina:'#3a1e18',faixa:'#f6eedc',dentro:'#d8948a'}},
 galinha:{'0':{cor:'#f8f4ea',asa:'#e6dccb',rabo:'#cdbfa8',pe:'#eaa426'},'1':{cor:'#c0622f',asa:'#a04c22',rabo:'#5e2c18',pe:'#eaa426'},'2':{cor:'#4a4a54',asa:'#3a3a44',rabo:'#2e3a4a',pe:'#d8962a'},'3':{cor:'#e6b050',asa:'#cc9238',rabo:'#8a5a1e',pe:'#eaa426'}}};
const cor161=(e,p)=>Object.assign({},COR161[e]['']||{},COR161[e][p||'']||{});
/* tela de cada espécie: largura, altura e onde fica o pé (2 pontos por unidade do mundo) */
const TELA161={vaca:[88,84,42,72],cabra:[72,76,32,64],ovelha:[68,64,32,54],porco:[68,60,32,50],cavalo:[122,112,58,94],galinha:[48,44,22,36],gosma:[44,48,22,40],morcego:[52,44,26,32],errante:[36,44,18,34],aranha:[60,48,30,36],cascudo:[52,56,26,42],pet:[44,44,22,36],capivara:[40,36,20,28],quati:[44,40,22,32],minhocao:[76,92,38,82]};
const SPR161=new Map(),GENTE161=new WeakMap(),RETQ161=[];let W161=null,L161=null,NID161=0,VOO161=0;const PED161=new Map(),FILA161=[];
try{const u=URL.createObjectURL(new Blob(['const F=('+fonte161.toString()+')(),X=('+pix186.toString()+')();onmessage=e=>{const m=e.data;let q;try{q=X.faz(F,m)}catch(x){postMessage({id:m.id,erro:String(x&&x.message)});return}q.id=m.id;const t=[q.b.buffer];if(q.n)t.push(q.n.buffer);if(q.r)t.push(q.r.buffer);postMessage(q,t)}'],{type:'text/javascript'}));W161=new Worker(u);W161.onmessage=e=>{const m=e.data;window.M189.fila(()=>chega161(m))};W161.onerror=()=>{W161=null;VOO161=0;for(const[id,p]of PED161)FILA161.push(p);PED161.clear()}}catch(e){W161=null}
function chega161(m){const p=PED161.get(m.id);PED161.delete(m.id);VOO161=Math.max(0,VOO161-1);if(p&&!m.erro)p.pronto(m.b,m.n,m);else if(p&&m.erro){p.pronto(null);avisoFalha('arte161: '+m.erro)}anda161()}
function anda161(){if(!FILA161.length)return;if(W161){while(FILA161.length&&VOO161<3){const p=FILA161.shift();p.msg.id=++NID161;PED161.set(p.msg.id,p);VOO161++;W161.postMessage(p.msg)}}
  else if(!L161||performance.now()-L161.t>90){/* sem ajudante: um desenho de cada vez, espaçado */if(!L161)L161=fonte161();L161.t=performance.now();const p=FILA161.shift();try{const q=PIX186.faz(L161,p.msg);p.pronto(q.b,q.n,q)}catch(e){p.pronto(null)}}}
/* o relevo já vem calculado junto com o desenho: a placa de vídeo não precisa devolver pontos no meio do jogo */
const relevoPronto=(c,q)=>{if(q&&'rw'in q&&q.rw)REL160.set(c,q.r?tela161(q.r,q.rw,q.rh):null)};
const tela161=(b,w,h)=>{if(M189.on)return M189.figura(b,w,h,1);const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').putImageData(new ImageData(b,w,h),0,0);return c};
/* pede um quadro; devolve já se existir */
function spr161(mod,chave,q,vista,k){const id=mod+'|'+chave+'|'+vista+'|'+(k||1);const r=SPR161.get(id);if(r!==undefined)return r;SPR161.set(id,null);const[w,h,ox,oy]=TELA161[mod],yaw=vista==='D'?-Math.PI/2:vista==='U'?Math.PI/2:vista==='L'?(mod==='pet'||mod==='quati'||mod==='capivara'?-.3:-.22):0;
  FILA161.push({msg:{mod,q,op:{w,h,ox,oy,yaw,k:k||1,pit:mod==='minhocao'?.2:undefined},rel:w<=24?1:Math.max(w,h)<=240?2:0},pronto:(b,n,q)=>{if(b){const c=tela161(b,w,h);c.nit=true;relevoPronto(c,q);SPR161.set(id,c)}else SPR161.set(id,false)}});if(FILA161.length>240)FILA161.splice(0,0);anda161();return null}
/* quadro que ainda não chegou: usa o último daquele bicho em vez de piscar */
const ULT161=new WeakMap();
function poe161(dono,mod,chave,q,vista,k,x,y,flip,o){let c=spr161(mod,chave,q,vista,k);if(!c){const u=dono&&ULT161.get(dono);if(u&&u.v===vista&&u.k===(k||1))c=u.c}else if(dono)ULT161.set(dono,{c,v:vista,k:k||1});if(!c)return false;const[w,h,ox,oy]=TELA161[mod],s=.5;ctx.save();ctx.translate(q2(x),q2(y));if(flip)ctx.scale(-1,1);if(o&&o.sy)ctx.scale(o.sx||1,o.sy);const sm=ctx.imageSmoothingEnabled;ctx.imageSmoothingEnabled=false;ctx.drawImage(c,-ox*s,-oy*s,w*s,h*s);ctx.imageSmoothingEnabled=sm;ctx.restore();return true}
/* deixa pronto antes de aparecer: um quadro parado de cada bicho, em cada lado */
function base161(dono,mod,sig,q,V,k){const c=spr161(mod,'base'+sig,Object.assign({modo:'parado',t:0},q),V,k||1);if(c&&dono&&!ULT161.get(dono))ULT161.set(dono,{c,v:V,k:k||1});return c}
function apronta161(){if(typeof S==='undefined'||!S||FILA161.length>40)return;try{
  if(MAP===S||MAP.id==='curral')for(const a of S.animais||[]){if(!MOD161OK[a.tipo])continue;const i=a.nasc==null?99:diaAbs()-a.nasc,k=i<14?Math.round((.60+.40*Math.max(0,i)/14)*20)/20:1,cria=i<10?1:0,tos=a.tipo==='ovelha'&&tosq12(a)?1:0;for(const V of['L','D','U'])base161(null,a.tipo,(a.pel||'')+(cria?'c':'')+(tos?'t':''),{C:cor161(a.tipo,a.pel),cria,tos},V,k)}
  if(MAP===S||MAP.id==='galinheiro')(S.galinhas||[]).forEach((g,k)=>base161(null,'galinha','|'+k%4,{C:COR161.galinha[k%4]},'L'));
  if(S.cavalo)for(const V of['L','D','U'])base161(null,'cavalo','',Object.assign({C:COR161.cavalo['']},V==='L'?{}:{vista:V}),V);
  if(MAP.mina&&MAP.mobs)for(const x of MAP.mobs){const T=x.tipo;if(T<4)base161(null,'gosma',''+T,{tipo:T},'F');else if(T===4)base161(null,'morcego','',{},'F');else if(T===5)base161(null,'aranha','',{},'F');else if(T===7)base161(null,'errante','',{},'F');else if(T===8)base161(null,'cascudo','',{},'F');else if(T===9)spr161('minhocao','n0',{modo:'x',bravo:false,t:0},'F',1)}
}catch(e){}}
setInterval(apronta161,1200);
const vista161=d=>d==='down'?'D':d==='up'?'U':'L';

/* ---------- animais do sítio ---------- */
/* vida parada: respira, pisca, mexe a orelha e o rabo, cada um no seu tempo */
function quieto161(sem,now){const t=((now+sem*977)/1500|0)*0+Math.floor((now+sem*977)/340)%4,pisca=(now+sem*1301)%3900<150,or=!pisca&&(now+sem*733)%5300<190,rb=[0,2,0,-2][Math.floor((now+sem*411)/ ( (Math.floor((now+sem*411)/2600)%2)?230:1300))%4];return{t:t/4,pisca,orelha:or,rabo:rb,ch:t+(pisca?'p':or?'o':'')+rb}}
const SEM161=new WeakMap();let NSEM161=1;const sem161=a=>{let s=SEM161.get(a);if(!s)SEM161.set(a,s=NSEM161++);return s};
const antigoAnimal161=desenharAnimal;
desenharAnimal=function(a,x,y,dir,f,parado,pasto){if(!MOD161OK[a.tipo])return antigoAnimal161.apply(this,arguments);traits12(a);const now=performance.now(),e=a.tipo,idade=a.nasc==null?99:diaAbs()-a.nasc,cria=idade<10,k=idade<14?Math.round((.60+.40*Math.max(0,idade)/14)*20)/20:1,tos=e==='ovelha'&&tosq12(a),dig=DIG12.has(a),V=vista161(dir),s=sem161(a),reb=REB130(a),pz=(pasto||dig)&&!(reb&&reb.dorme);
  const dorme=parado&&!pz&&(reb&&reb.dorme||MAP.id==='curral'&&(S.min>=1200||S.min<350));let q,ch;
  if(!parado){const fr=((f|0)%8+8)%8;q={modo:'passo',t:fr/8};ch='a'+fr}else if(pz){const m=Math.floor((now+s*300)/260)%2;q={modo:'parado',t:0,pasto:1,masca:m*.9};ch='g'+m}else if(dorme){const m=Math.floor((now+s*500)/900)%2;q={modo:'dorme',t:m*.5,pisca:1};ch='d'+m}else{const v=quieto161(s,now);q={modo:'parado',t:v.t,pisca:v.pisca,orelha:v.orelha,rabo:v.rabo};ch='q'+v.ch}
  if(cria){q.cria=1;ch+='c'}if(tos){q.tos=1;ch+='t'}q.C=cor161(e,a.pel);ch+=(a.pel||'');
  let dy=0,dx=0,sy=0;if(reb&&reb.feliz>now){const t=(reb.feliz-now)/1000;if(e==='cabra')dy=-Math.abs(Math.sin(t*9))*6;else if(e==='vaca'){dx=Math.sin(t*7)*1.2;sy=1+Math.sin(t*14)*.025}else dy=-Math.abs(Math.sin(t*8))*3}else if(reb&&reb.pula>now)dy=-Math.abs(Math.sin((reb.pula-now)/105))*4;
  const lado=V==='L',SZ={vaca:[14,7.5],cabra:[10,5.5],ovelha:[11,7],porco:[11.5,7]}[e]||[10,6];if(!SPR161.get(e+'|'+ch+'|'+V+'|'+k)&&(!ULT161.get(a)||ULT161.get(a).v!==V)&&!(ULT161.delete(a),base161(a,e,(a.pel||'')+(cria?'c':'')+(tos?'t':''),{C:q.C,cria:cria?1:0,tos:tos?1:0},V,k))){spr161(e,ch,q,V,k);return antigoAnimal161.apply(this,arguments)}
  ctx.fillStyle='rgba(20,30,20,.3)';ctx.beginPath();ctx.ellipse(x,y+.4,(lado?SZ[0]:SZ[1])*k,(lado?3.2:3.8)*k,0,0,7);ctx.fill();
  if(!poe161(a,e,ch,q,V,k,x+dx,y+dy,dir==='left',sy?{sy}:null))return antigoAnimal161.apply(this,arguments);
  if(ctx===CTX158&&BICHO158N.length<16)BICHO158N.push({x,y,v:e==='vaca'});
  if(dig&&Math.random()<.18){const d=dir==='left'?-1:1;burst(x+d*(lado?11:0),y-1,1,['#6a4a2a','#8a6a3a'],{sp:.03,up:.04,life:380})}
  if(dorme&&(now/1100+s|0)%2===0){const z=(now%1100)/1100;ctx.fillStyle=cA('rgba(255,255,255,',.85*(1-z));ctx.font='700 5px "Fira",sans-serif';ctx.textAlign='center';ctx.fillText('z',x+(dir==='left'?-12:12)*k+z*3,y-14*k-z*7)}
  if(!cria&&a.pronto&&diaAbs()===a.pronto&&e!=='porco'){const hy=y-({vaca:30,cabra:27,ovelha:24}[e]||24)+Math.sin(now/500)*.6;if(e==='ovelha'){ctx.fillStyle='#fffaf0';for(const[p,r]of[[-1.4,0],[1.4,0],[0,-1.2]]){ctx.beginPath();ctx.arc(x+p,hy+r,1.5,0,7);ctx.fill()}}else{ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(x,hy,2.2,0,7);ctx.fill();ctx.fillStyle='#e8eef2';ctx.fillRect(x-.6,hy-3,1.2,1.6)}}};
const MOD161OK={vaca:1,cabra:1,ovelha:1,porco:1};
const antigaGal161=desenharGalinha;
desenharGalinha=function(c,k,now){now=now||performance.now();const g=S.galinhas[k],pula=c.feliz>now?-Math.abs(Math.sin((c.feliz-now)/110))*4:0,s=k*7+3;let q,ch;const asa=c.flap>0||c.feliz>now;
  if(asa){const f=Math.floor(now/70)%4;q={modo:'asa',t:f/4};ch='b'+f}else if(c.moving){const f=Math.floor((c.anim||0)/80)%8;q={modo:'passo',t:f/8};ch='a'+f}else if(c.peck>0){const m=Math.floor(now/170)%2;q={modo:'cisca',t:0,masca:m*1.3};ch='c'+m}
  else if(MAP.interior&&(S.min>=1140||S.min<350)){const m=Math.floor((now+s*300)/900)%2;q={modo:'dorme',t:m*.5};ch='d'+m}else{const v=quieto161(s,now);q={modo:'parado',t:v.t,pisca:v.pisca,rabo:v.rabo};ch='q'+v.t+(v.pisca?'p':'')+v.rabo}
  q.C=COR161.galinha[k%4];ch+='|'+k%4;const pr=SPR161.get('galinha|'+ch+'|L|1');if(!pr&&!ULT161.get(c)&&!base161(c,'galinha','|'+k%4,{C:q.C},'L')){spr161('galinha',ch,q,'L',1);return antigaGal161.apply(this,arguments)}
  ctx.fillStyle='rgba(20,30,20,.28)';ctx.beginPath();ctx.ellipse(c.x,c.y,5,1.8,0,0,7);ctx.fill();poe161(c,'galinha',ch,q,'L',1,c.x,c.y+pula,c.dir==='left');
  if(g&&Math.hypot(S.px-c.x,S.py-c.y)<30&&!P.moving){ctx.font='bold 5px Fira, sans-serif';ctx.textAlign='center';ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillText(g.nome,c.x+.4,c.y-19.6);ctx.fillStyle='#fff4dc';ctx.fillText(g.nome,c.x,c.y-20);ctx.textAlign='left'}};
/* cavalo: solto, e montado em duas camadas com o cavaleiro no meio */
const antigoCav161=desenharCavalo,CAVD161={L:{},D:{},U:{},Lf:{},Df:{},Uf:{}};
desenharCavalo=function(x,y,dir,f,parado,camada,montada){const now=performance.now(),V=vista161(dir),pz=parado==='pasto',fr=((f|0)%8+8)%8,frente=camada==='frente';let q,ch;
  if(!parado){const md=montada?GALOPE161.modo:'passo',n=md==='galope'?12:10,ft=Math.floor((montada?GALOPE161.t:(f/8%1+1)%1)*n)%n;q={modo:md,t:ft/n};ch=md[0]+ft}else if(pz){const m=Math.floor(now/280)%2;q={modo:'parado',t:0,pasto:1,masca:m};ch='g'+m}else if(!montada&&!CAV.mov&&(S.min>=1230||S.min<340)&&camada==='tudo'&&MAP.interior){const m=Math.floor(now/900)%2;q={modo:'dorme',t:m*.5,pisca:1};ch='d'+m}else{const v=quieto161(5,now);q=montada?{modo:'parado',t:v.t}:{modo:'parado',t:v.t,pisca:v.pisca,orelha:v.orelha,rabo:v.rabo};ch=montada?'q'+v.t:'q'+v.ch}
  if(montada){q.sela=1;ch+='s'}if(V!=='L')q.vista=V;if(montada&&V!=='L'){q.camada=frente?'frente':'base';ch+=frente?'F':'B'}q.C=COR161.cavalo[''];const dono=CAVD161[V+(frente?'f':'')];
  if(!SPR161.get('cavalo|'+ch+'|'+V+'|1')&&!ULT161.get(dono)&&!(frente&&V==='L')&&!(!montada&&base161(dono,'cavalo','',Object.assign({C:q.C},V==='L'?{}:{vista:V}),V))){spr161('cavalo',ch,q,V,1);if(montada&&V!=='L'){const q2=Object.assign({},q,{camada:frente?'base':'frente'});spr161('cavalo',ch.slice(0,-1)+(frente?'B':'F'),q2,V,1)}return antigoCav161.apply(this,arguments)}
  if(!frente){ctx.fillStyle='rgba(20,30,20,.3)';ctx.beginPath();ctx.ellipse(x,y+.5,V==='L'?16:8,V==='L'?3.6:4.4,0,0,7);ctx.fill()}
  if(frente&&V==='L'){perninhaCavaleiro(x,y+(parado?0:-bobCav161()*DK/AR+ciclo(fr/8,'trote').bob*DK/AR),parado?0:fr/8,dir==='left');return}
  poe161(dono,'cavalo',ch,q,V,1,x,y,dir==='left')};

/* andamento: a passada tem o tamanho certo pra velocidade, então o casco não patina */
const GALOPE161={v:0,t:0,modo:'passo',r:0,ux:0,uy:0};
const PASSADA161={passo:17,trote:39,galope:60},BATE161={passo:[0,.25,.5,.75],trote:[0,.5],galope:[0,.12,.46]};
const bobCav161=()=>{const t=GALOPE161.t*6.283;return GALOPE161.modo==='galope'?Math.sin(t-.75)*3.2+1.4:GALOPE161.modo==='trote'?Math.abs(Math.sin(t))*3.6:Math.sin(t*2)*.8+.5};
/* quanto a égua soma ao passo de quem monta: sai devagar, embala e só então galopa; curva fechada faz perder embalo */
function embalo161(dx,dy,d,dt,af){const G=GALOPE161,ux=dx/d,uy=dy/d,dot=ux*G.ux+uy*G.uy;if(d>.01){if(dot<.3)G.r*=.45;G.ux=G.ux*.8+ux*.2;G.uy=G.uy*.8+uy*.2;const l=Math.hypot(G.ux,G.uy)||1;G.ux/=l;G.uy/=l}G.r=Math.min(1,G.r+dt/1500);const e=G.r*G.r*(3-2*G.r);return -.58+e*(.58+.34+.30*af)}
function pisa161(d,dt){const G=GALOPE161,v=d/Math.max(1,dt)*1000;G.v+=(v-G.v)*Math.min(1,dt/140);G.modo=G.modo==='galope'?(G.v<84?'trote':'galope'):G.modo==='trote'?(G.v>94?'galope':G.v<46?'passo':'trote'):(G.v>54?'trote':'passo');
  const t0=G.t;G.t=(G.t+d/PASSADA161[G.modo])%1;for(const b of BATE161[G.modo]){const p=G.t>=t0?(b>=t0&&b<G.t):(b>=t0||b<G.t);if(!p)continue;clop(G.modo==='passo'?.55:G.modo==='trote'?.8:1);if(G.modo!=='passo'){const n=G.modo==='galope'?3:1;burst(S.px-G.ux*9+(Math.random()-.5)*5,S.py-.5-G.uy*3,n,S.chuva?['rgba(190,215,235,.85)','rgba(150,180,205,.8)']:['rgba(225,212,180,.9)','rgba(200,186,150,.85)'],{w:4,h:1,sp:.05,up:G.modo==='galope'?.05:.03,g:.00004,life:G.modo==='galope'?460:320})}}}
/* parou: assenta, e se vinha a galope levanta poeira na freada */
function para161(dt){const G=GALOPE161;if(G.modo==='galope'&&G.v>90)for(let k=0;k<7;k++)burst(S.px+G.ux*8+(Math.random()-.5)*8,S.py-.5,1,['rgba(225,212,180,.9)','rgba(200,186,150,.85)'],{w:3,h:1,sp:.07,up:.03,life:420});G.v=0;G.r=Math.max(0,G.r-dt/260);G.modo='passo'}

/* ---------- monstros ---------- */
const antigoMob161=desenharMob;
desenharMob=function(m,now){const T=m.tipo;if(T>8||T===6)return antigoMob161.apply(this,arguments);const s=sem161(m),hit=m.hit>now;let mod,q,ch,alt=0,sx=1,sy=1;
  if(T<4){mod='gosma';const j=Math.max(0,1-(now-(m.jump||0))/350);alt=Math.sin(j*Math.PI)*(m.st==='pulo'?0:4);let md='parado';if(m.st==='pulo'){md='pulo';alt=Math.sin(lim157(1-(m.t-now)/340)*Math.PI)*8}else if(m.st==='prep')md='prep';else if(m.st==='mirar')md='mirar';else if(m.st==='cansado'||m.stun>now)md='cansado';else if(j>.3)md='pulo';if(hit)md='dor';
    const v=Math.floor((now+s*271)/150)%6,pis=md==='parado'&&(now+s*911)%3300<140,ol=md==='parado'&&Math.hypot(S.px-m.x,S.py-m.y)<110?Math.sign(Math.round((S.px-m.x)/30)):0;q={tipo:T,modo:md,t:v/6,pisca:pis,olha:ol};ch=T+md[0]+md[2]+v+(pis?'p':'')+ol;if(md==='prep'){const k=lim157(1-(m.t-now)/540);sx=1+.06*Math.sin(now/22)*k}}
  else if(T===4){mod='morcego';const f=Math.floor((now+s*130)/(m.st==='mergulho'?46:72))%6;q={t:f/6};ch='v'+f;alt=(m.alt||8)-1}
  else if(T===5){mod='aranha';const md=m.st==='bote'||m.st==='recua'?'bote':Math.hypot(m.vx||0,m.vy||0)>.01?'passo':'parado',f=Math.floor(md==='passo'?(m.passo||0)/2.2:(now+s*200)/260)%6;q={modo:md,t:((f+6)%6)/6};ch=md[0]+md[1]+(f+6)%6}
  else if(T===7){mod='errante';const f=Math.floor((now+s*90)/85)%8,av=m.st==='avanco';q={t:f/8,modo:av?'avanco':'x'};ch=(av?'v':'x')+f;alt=2+Math.sin(now/260+m.x)*2}
  else{if(m.st==='dorme')return antigoMob161.apply(this,arguments);mod='cascudo';const and=Math.hypot(m.vx||0,m.vy||0)>.004,f=Math.floor(and?(m.passo||0)/2.6:0)%6;q={modo:and?'passo':'parado',t:((f+6)%6)/6};ch=(and?'a':'q')+(f+6)%6}
  if(!SPR161.get(mod+'|'+ch+'|F|1')&&!ULT161.get(m)&&!base161(m,mod,T<4?''+T:'',T<4?{tipo:T}:{},'F')){spr161(mod,ch,q,'F',1);return antigoMob161.apply(this,arguments)}
  const r=T===8?8:T===5?9:T<4?6:4;ctx.fillStyle='rgba(10,8,6,.38)';ctx.beginPath();ctx.ellipse(m.x,m.y,r*(1-Math.min(.4,alt*.03)),r*.32,0,0,7);ctx.fill();
  if(T===5&&m.st==='espreita'){ctx.strokeStyle='rgba(235,240,245,.6)';ctx.lineWidth=.3;ctx.beginPath();ctx.moveTo(m.x,m.y-9);ctx.lineTo(m.x,m.y-30);ctx.stroke()}
  const tr=T===8&&m.st==='acorda'?(Math.random()-.5)*1.5:0;const ga=ctx.globalAlpha;if(hit&&((now/45)|0)%2)ctx.globalAlpha=.62;poe161(m,mod,ch,q,'F',1,m.x+tr,m.y-alt,T>=4&&T!==5&&(m.vx||0)<0,sx!==1?{sx,sy:1}:null);ctx.globalAlpha=ga;
  if(T===7){ectx.fillStyle=cA('rgba(90,224,216,',m.st==='avanco'?.55:.30);ectx.beginPath();ectx.arc(m.x,m.y-alt-5,6.5+Math.sin(now/120)*.6,0,7);ectx.fill()}
  if(T===3){ectx.fillStyle=cA('rgba(255,140,50,',.26+.08*Math.sin(now/90));ectx.beginPath();ectx.ellipse(m.x,m.y-alt-9,3.4,3.6,0,0,7);ectx.fill()}
  if(T===8&&m.st==='acorda'&&Math.random()<.3)burst(m.x,m.y-2,2,['#8e8780','#c8c2ba'],{sp:.06,life:300});
  const hy={4:alt+13,5:18,7:alt+18,8:22}[T]||17+alt;
  if(T<4&&(m.st==='prep'||m.st==='mirar')){const on=(now/90|0)%2;ctx.fillStyle=on?'#ff4a3a':'#ffe066';ctx.font='700 7px "Serra",sans-serif';ctx.textAlign='center';ctx.fillText('!',m.x,m.y-hy-1);if(m.st==='mirar'){ectx.fillStyle=cA('rgba(255,120,80,',.3+.3*on);ectx.fillRect(m.x-2,m.y-6,4,3)}}
  if(T<4&&(m.st==='cansado'||m.stun>now))for(let k=0;k<3;k++){const a=now/200+k*2.1;ctx.fillStyle='#ffe066';fr(q2(m.x+Math.cos(a)*5),q2(m.y-hy+2+Math.sin(a)*1.4),.75,.75)}
  if(m.hp<m.max){ctx.fillStyle='#000a';fr(m.x-5,m.y-hy-1,10,1.2);ctx.fillStyle='#e0503a';fr(m.x-5,m.y-hy-1,10*Math.max(0,m.hp)/m.max,1.2)}};

/* ---------- cachorro, gato, quati e capivara ---------- */
const CORPET161={cao:{'':{cor:'#c8843e',peito:'#f2dcb4',orelha:'#8a4e26',nariz:'#2a1a1c',meia:'#f2dcb4',coleira:'#d83a34'}},gato:{'':{cor:'#e08434',listra:'#b85c20',peito:'#f8e4c4',nariz:'#e88a8a',rosa:'#f0a8a0',olho:'#7ad04a',ponta:'#f8e4c4'}}};
/* a cor vem da paleta que o jogador escolheu */
function corPet161(tipo,cor){const k=tipo+cor;if(CORPET161[k])return CORPET161[k];const B=CORPET161[tipo][''],P=PET_COR[tipo]&&PET_COR[tipo][cor];if(!P||cor==='base'||!Array.isArray(P))return CORPET161[k]=B;const o=Object.assign({},B,{cor:P[2]||B.cor,orelha:P[0]||B.orelha});if(tipo==='gato'){o.listra=P[1]||P[0];o.ponta=P[4]||P[3]}const c=parseInt((P[2]||'#888888').slice(1,3),16);if(tipo==='cao'&&c<90)o.orelha='#a85c2a';return CORPET161[k]=o}
const VC161={cao:{cor:'#40404c',peito:'#f0dcb8',orelha:'#a85c2a',nariz:'#1a1418',meia:'#f0dcb8'},gato:{cor:'#8e939e',listra:'#6a6e7a',peito:'#e8e4dc',nariz:'#d88a90',rosa:'#e0a0a0',olho:'#8ad84a'}};
function petq161(o,gato,C,kc,mov,dir,st,now){const s=sem161(o);let q,ch,V='L';if(mov){const f=Math.floor(now/(gato?78:66)+s)%8;q={modo:'passo',t:f/8};ch='a'+f;V=vista161(dir)}else if(st==='dorme'){const m=Math.floor((now+s*400)/900)%2;q={modo:'dorme',t:m*.5};ch='d'+m}else{const v=quieto161(s,now);q={modo:'senta',t:v.t,pisca:v.pisca,orelha:v.orelha,rabo:v.rabo*1.4,lingua:!gato&&Math.floor((now+s*900)/2600)%2===0};ch='s'+v.ch+(q.lingua?'l':'');if(dir==='down')V='D'}q.gato=gato?1:0;q.C=C;return['pet',ch+'|'+kc,q,V]}
const antigoPet161=desenharPet;
desenharPet=function(now,list){if(S.pet&&PETP&&P.colo){const p=S.pet,g=p.tipo==='gato',a=petq161(PETP,g,corPet161(p.tipo,p.cor),p.tipo+p.cor,false,S.dir==='down'?'down':'left','senta',now);if(!SPR161.get(a[0]+'|'+a[1]+'|'+a[3]+'|1')&&!ULT161.get(PETP)){spr161(...a,1);return antigoPet161.apply(this,arguments)}
    list.push({b:S.py+(S.dir==='up'?-.5:.5),d:()=>{poe161(PETP,...a,1,S.px,S.py-9,S.dir==='left');if(PETP.coracao&&now<PETP.coracao){ctx.fillStyle='#ff7a8a';ctx.font='7px sans-serif';ctx.textAlign='center';ctx.fillText('♥',S.px,S.py-32-(1-(PETP.coracao-now)/900)*6)}}});return}
  if(!S.pet||!PETP||PETP.map!==MAP||!petMapaOk())return antigoPet161.apply(this,arguments);const P2=PETP,p=S.pet,g=p.tipo==='gato',a=petq161(P2,g,corPet161(p.tipo,p.cor),p.tipo+p.cor,P2.mov,P2.dir,P2.st,now);if(!SPR161.get(a[0]+'|'+a[1]+'|'+a[3]+'|1')&&!ULT161.get(P2)){spr161(...a,1);return antigoPet161.apply(this,arguments)}
  list.push({b:P2.y,d:()=>{ctx.fillStyle='rgba(20,30,20,.3)';ctx.beginPath();ctx.ellipse(P2.x,P2.y,5.6,1.8,0,0,7);ctx.fill();poe161(P2,...a,1,P2.x,P2.y,P2.dir==='left');
    if(P2.st==='dorme'&&!P2.mov&&(now/900|0)%2===0){ctx.fillStyle='rgba(255,255,255,.8)';ctx.font='5px sans-serif';ctx.fillText('z',P2.x+6,P2.y-9-((now%900)/180))}
    if(P2.coracao&&now<P2.coracao){ctx.fillStyle='#ff7a8a';ctx.font='7px sans-serif';ctx.textAlign='center';ctx.fillText('♥',P2.x,P2.y-17-(1-(P2.coracao-now)/900)*6)}}})};
const antigosBichos161=desenharBichos;
desenharBichos=function(now,list){if(MAP!==VILA)return;const falta=BICHOS.some(b=>{const g=b.tipo==='gato',a=petq161(b,g,VC161[b.tipo],'vc'+b.tipo,b.st==='anda',b.dir,b.st,now);b.a161=a;if(!SPR161.get(a[0]+'|'+a[1]+'|'+a[3]+'|1')&&!ULT161.get(b)){spr161(...a,1);return true}return false});if(falta)return antigosBichos161.apply(this,arguments);
  for(const b of BICHOS){if(!(b.x>camX-20&&b.x<camX+VW+20&&b.y>camY-20&&b.y<camY+VH+30))continue;const a=b.a161;list.push({b:b.y,d:()=>{ctx.fillStyle='rgba(20,30,20,.3)';ctx.beginPath();ctx.ellipse(b.x,b.y,5.6,1.8,0,0,7);ctx.fill();poe161(b,...a,1,b.x,b.y,b.dir==='left');if(b.st==='dorme'&&(now/900|0)%2===0){ctx.fillStyle='rgba(255,255,255,.8)';ctx.font='5px sans-serif';ctx.textAlign='center';ctx.fillText('z',b.x+6,b.y-9-((now%900)/180))}}})}};
/* quati e capivara: troca o quadro antigo pelo esculpido na hora de desenhar */
function mata161(im){if(im===ART.quati0||im===ART.quati1||im===ART.quati2){const now=performance.now(),fa=im===ART.quati2,f=Math.floor(now/(fa?190:75))%(fa?2:8);return[spr161('quati',(fa?'f':'a')+f,fa?{modo:'x',t:f*.5,fareja:f}:{modo:'passo',t:f/8},'L',1),TELA161.quati]}
  if(im===ART.capivara0||im===ART.capivara1){const v=quieto161(9,performance.now());return[spr161('capivara','q'+v.t+(v.pisca?'p':'')+(v.orelha?'o':''),{t:v.t,pisca:v.pisca,orelha:v.orelha},'L',1),TELA161.capivara]}return null}

/* ---------- o Minhocão ---------- */
const antigoBoss161=desenhaBoss29,BOSSD161={};
desenhaBoss29=function(m,now){if(m.st==='dorme'||m.st==='cava'||m.st==='alerta')return antigoBoss161.apply(this,arguments);const ton=m.st==='tonto',bravo=m.hp<m.max*.5,f=Math.floor(now/(ton?70:m.st==='investida'?60:110))%12,ch=(ton?'t':'n')+(bravo?'b':'')+f,q={modo:ton?'tonto':'x',bravo,t:f/12};const c=spr161('minhocao',ch,q,'F',1)||(BOSSD161.c);if(!c)return antigoBoss161.apply(this,arguments);BOSSD161.c=c;
  const sub=m.st==='sobe'?lim157(1-(m.t-now)/260):1,X=m.x,Y=m.y,hit=m.hit>now,[w,h,ox,oy]=TELA161.minhocao;ctx.fillStyle='rgba(30,20,10,.5)';ctx.beginPath();ctx.ellipse(X,Y,17,6.4,0,0,7);ctx.fill();ctx.fillStyle='#2e1e12';ctx.beginPath();ctx.ellipse(X,Y-.4,14,5,0,0,7);ctx.fill();
  ctx.save();ctx.beginPath();ctx.rect(X-40,Y-70,80,71.5);ctx.clip();const sm=ctx.imageSmoothingEnabled;ctx.imageSmoothingEnabled=false;if(hit&&((now/45)|0)%2)ctx.globalAlpha=.62;ctx.drawImage(c,X-ox*.5+(m.st==='investida'?(Math.random()-.5):0),Y-oy*.5+(1-sub)*44,w*.5,h*.5);ctx.imageSmoothingEnabled=sm;ctx.restore();
  /* torrões em volta do buraco */for(let k=0;k<11;k++){const a=k/11*6.283,r=1+(k*7%3)*.4;if(Math.sin(a)<-.2)continue;ctx.fillStyle=k%2?'#6a4a30':'#54381f';ctx.beginPath();ctx.ellipse(X+Math.cos(a)*15,Y+Math.sin(a)*5,2.4*r,1.6*r,0,0,7);ctx.fill()}
  if(ton){ctx.fillStyle='#ffe066';for(let i=0;i<4;i++){const a=now/200+i*1.57;ctx.fillRect(X+Math.cos(a)*10,Y-44+Math.sin(a)*2.6,1.5,1.5)}}};
/* a gosma de fogo e a luz-errante clareiam a gruta */
{const _l=lightsList;lightsList=function(){const L=_l.apply(this,arguments);if(MAP.mina&&MAP.mobs)for(const m of MAP.mobs)if(m.tipo===3&&m.hp>0&&L.length<24)L.push([m.x*AR,(m.y-7)*AR,34*AR,.55,[1.15,.6,.3]]);return L}}

/* ---------- acabamento dos personagens ---------- */
const CHAP161=/^(eu|n_(lia|tiao|ze|jaco|iris|nonato|v_turista|v_turista2|v_caixeiro|v_violeiro|pedro|rafael|davi|beto|gael|toninho|zeca|ana|julia|val|braganca|tomas))_/,QUEM161=new WeakMap();let NQ161=0;
function quem161(){for(const k in ART)if(ART[k]&&ART[k].width===96&&ART[k].height===128&&/^(eu_|n_)/.test(k)&&!QUEM161.has(ART[k]))QUEM161.set(ART[k],k)}
const PEQ161=document.createElement('canvas');PEQ161.width=48;PEQ161.height=64;const PG161=PEQ161.getContext('2d',{willReadFrequently:true});let VEZ161=2;
function gente161(im){let r=GENTE161.get(im);if(r!==undefined)return r||im;if(im.width!==96||im.height!==128||VEZ161<=0||FILA161.length>30)return im;VEZ161--;if(!QUEM161.has(im)&&(NQ161++)%40===0)quem161();const k=QUEM161.get(im)||'eu_';GENTE161.set(im,null);
  try{PG161.clearRect(0,0,48,64);PG161.imageSmoothingEnabled=false;PG161.drawImage(im,0,0,48,64);const d=PG161.getImageData(0,0,48,64).data;FILA161.push({msg:{g:1,d,w:48,h:64,ref:'gente',rel:1,op:{chapeu:CHAP161.test(k),loiro:k.startsWith('n_ana_')}},pronto:(b,n_,q)=>{if(!b)return;let c;if(M189.on)c=M189.figura(b,48,64,2);else{c=document.createElement('canvas');c.width=96;c.height=128;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(tela161(b,48,64),0,0,96,128)}c.r183=1;relevoPronto(c,q);GENTE161.set(im,c);GENTE161.set(c,c)}});anda161()}catch(e){}return im}

{const _dw=drawWorld;drawWorld=function(){VEZ161=2;if(!W161)anda161();return _dw.apply(this,arguments)}}

/* ---------- inteligência dos animais: rebanho, soneca, filhote atrás da mãe, comida favorita na mão ---------- */
const DIRP161=(dx,dy)=>Math.abs(dx)>Math.abs(dy)*.8?(dx>0?'right':'left'):(dy>0?'down':'up');
function livre161(x,y){return !solid(Math.floor(x/TS),Math.floor((y-3)/TS))}
function anda1610(A,tx,ty,v,dt){const dx=tx-A.x,dy=ty-A.y,d=Math.hypot(dx,dy)||1,sp=Math.min(d,v*dt);let nx=A.x+dx/d*sp,ny=A.y+dy/d*sp;
  /* não passa por dentro do vizinho */for(const B of REB){if(B===A)continue;const ex=nx-B.x,ey=(ny-B.y)*1.5,e=Math.hypot(ex,ey)||1;if(e<15){nx+=ex/e*(15-e)*.10;ny+=ey/e*(15-e)*.07}}
  if(!livre161(nx,ny)){if(livre161(nx,A.y))ny=A.y;else if(livre161(A.x,ny))nx=A.x;else return false}A.x=nx;A.y=ny;A.mov=true;A.f+=sp*(A.a.tipo==='vaca'?.24:A.a.tipo==='cabra'?.32:.34);A.dir=DIRP161(dx,dy);return true}
anUpdate=function(dt){if(MAP!==S||!anFora()||paused())return;const now=performance.now(),mao=S.inv&&S.inv[S.sel];
  for(const A of REB){const a=A.a,e=a.tipo;if(P.act&&P.act.an===A){A.mov=false;A.dorme=0;continue}const dx=S.px-A.x,dy=S.py-A.y,d=Math.hypot(dx,dy),idade=a.nasc==null?99:diaAbs()-a.nasc,cria=idade<10,v0=e==='cabra'?.026:.018;
    /* viu o petisco preferido na mão: vem atrás e fica olhando */
    if(mao&&d<100&&(mao.id===a.fav||petiscoOk(a,mao.id))&&!(A.feliz>now)){A.dorme=0;A.tx=0;A.wait=350;if(d>24)anda1610(A,S.px,S.py,v0*1.7,dt);else{A.mov=false;A.dir=DIRP161(dx,dy);if(!(A.pediu>now)){A.pediu=now+3200;A.pula=now+420;emo130(S,A.x,A.y-26,'♥','#ff8aa0',1100)}}continue}
    if(A.dorme){if(now>A.dorme||(d<20&&P.moving)){A.dorme=0;A.wait=700;A.dir=DIRP161(dx,dy)}else{A.mov=false;continue}}
    if(cria){let M=null,md=1e9;for(const B of REB){if(B===A||B.a.tipo!==e||(B.a.nasc!=null&&diaAbs()-B.a.nasc<10))continue;const q=Math.hypot(B.x-A.x,B.y-A.y);if(q<md){md=q;M=B}}
      if(M&&md>36){A.tx=0;A.wait=0;anda1610(A,M.x-10,M.y+4,v0*2,dt);if(!(A.pula>now)&&Math.random()<.012)A.pula=now+420;continue}
      if(!A.mov&&!(A.pula>now)&&Math.random()<.004)A.pula=now+840}
    if(A.wait>0){A.wait-=dt;A.mov=false;if(d<30&&!P.moving&&A.wait>400&&!(A.olhou>now)){A.olhou=now+4000;A.dir=DIRP161(dx,dy)}continue}
    if(!A.tx){const sesta=S.min>=690&&S.min<870;if(Math.random()<(sesta?.42:.07)&&d>34){A.dorme=now+(sesta?14000:8000)+Math.random()*9000;A.mov=false;if(A.dir==='up'||A.dir==='down')A.dir=Math.random()<.5?'left':'right';continue}
      let cx=0,cy=0,n=0;for(const B of REB)if(B!==A&&B.a.tipo===e){cx+=B.x;cy+=B.y;n++}let x,y;if(n&&Math.random()<.6){x=Math.floor(cx/n/TS+(Math.random()-.5)*5);y=Math.floor(cy/n/TS+(Math.random()-.5)*4)}else{x=PASTO.x0+(Math.random()*(PASTO.x1-PASTO.x0+1)|0);y=PASTO.y0+(Math.random()*(PASTO.y1-PASTO.y0+1)|0)}
      x=lim157(x,PASTO.x0,PASTO.x1);y=lim157(y,PASTO.y0,PASTO.y1);if(!solid(x,y)){A.tx=x*TS+8;A.ty=y*TS+11;A.desde=now}else{A.wait=600;continue}}
    if(Math.hypot(A.tx-A.x,A.ty-A.y)<1.6||now-(A.desde||now)>22000){A.tx=0;A.wait=3000+Math.random()*7000;A.mov=false;continue}
    if(!anda1610(A,A.tx,A.ty,v0*(cria?1.35:1),dt)){A.tx=0;A.wait=900;A.mov=false}}};

/* ---------- inteligência dos monstros: não se amontoam, não atacam todos no mesmo instante, chamam ajuda e os fracos fogem ---------- */
{const _m=mobsUpdate;mobsUpdate=function(dt){const antes=MAP.mina&&MAP.mobs?new Map(MAP.mobs.map(m=>[m,m.hp])):null;const r=_m.apply(this,arguments);if(!antes||!MAP.mina||!MAP.mobs)return r;const now=performance.now(),L=MAP.mobs;
  for(let i=0;i<L.length;i++){const a=L[i];if(a.tipo>8)continue;for(let j=i+1;j<L.length;j++){const b=L[j];if(b.tipo>8||a.tipo===4||b.tipo===4||a.st==='dorme'||b.st==='dorme'||a.st==='espreita'||b.st==='espreita')continue;const dx=b.x-a.x,dy=(b.y-a.y)*1.3,d=Math.hypot(dx,dy);if(d<13&&d>.01){const f=(13-d)*.012*dt/16,ux=dx/d*f,uy=dy/d*f*.7;if(livre161(a.x-ux,a.y-uy)){a.x-=ux;a.y-=uy}if(livre161(b.x+ux,b.y+uy)){b.x+=ux;b.y+=uy}}
      if(a.tipo<4&&b.tipo<4&&a.st==='prep'&&b.st==='prep'&&Math.abs(a.t-b.t)<200&&!(b.vez>now)){b.t+=320;b.vez=now+1200}}
    if(a.tipo<4&&a.hp>0){const dx=S.px-a.x,dy=S.py-a.y,d=Math.hypot(dx,dy)||1;
      if(a.hit>now&&!(a.grito>now)){a.grito=now+3000;for(const b of L)if(b!==a&&b.tipo<4&&b.st==='vagar'&&Math.hypot(b.x-a.x,b.y-a.y)<78){b.next=Math.min(b.next||now,now+240);b.jump=now}}
      if(a.tipo<=1&&a.max>1&&a.hp<=a.max*.34&&a.st==='vagar'&&d<60){const nx=a.x-dx/d*.034*dt,ny=a.y-dy/d*.034*dt;if(livre161(nx,ny)){a.x=nx;a.y=ny;if(!(a.jump>now-380))a.jump=now;a.next=Math.max(a.next||0,now+350)}}
      /* a de chifre e a de fogo rodeiam em vez de esperar paradas */else if(a.tipo>=2&&a.st==='vagar'&&d<92&&d>26){const g=(sem161(a)%2?1:-1)*.020*dt,nx=a.x-dy/d*g,ny=a.y+dx/d*g;if(livre161(nx,ny)){a.x=nx;a.y=ny}}}}
  return r}}

