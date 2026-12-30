/* ===== v149 · GRÁFICOS 160: todo ser vivo ganha corpo. Cada quadro de gente, bicho e monstro vira um mapa de relevo
   (redondo no meio, caindo nas bordas, com as dobras da roupa e do pelo) e a placa de vídeo bate a luz no lado certo:
   sol, lua, poste, fogueira, lareira, janela e a lamparina na mina ===== */
let VIVO160=0,MARC160=false;const ROT160=[];/* quem já foi desenhado neste quadro: quem vier na frente recorta */
const on160=()=>R3&&QLV>0;
const REL160=new WeakMap(),FAU160=new WeakSet();let ASSA160=0,NREL160=0,FAUN160=0;
const PEQ160=document.createElement('canvas'),PG160=PEQ160.getContext('2d',{willReadFrequently:true});
function relevo160(im){const z=NOR162.get(im);if(z)return z;let r=REL160.get(im);if(r!==undefined)return r;if(ASSA160<=0||!im.width)return null;ASSA160--;NREL160++;r=null;
  try{const k=Math.min(.5,120/Math.max(im.width,im.height)),q=im.width<=24?1:k,w=Math.max(2,Math.round(im.width*q)),h=Math.max(2,Math.round(im.height*q)),n=w*h;PEQ160.width=w;PEQ160.height=h;PG160.clearRect(0,0,w,h);PG160.imageSmoothingEnabled=q<1;PG160.drawImage(im,0,0,w,h);
    const d=PG160.getImageData(0,0,w,h),D_=d.data,A=new Float32Array(n),L=new Float32Array(n);let sl=0,c=0,x0=w,x1=0,y0=h,y1=0;
    for(let i=0;i<n;i++)if(D_[i*4+3]>110){A[i]=1;const l=(D_[i*4]*.3+D_[i*4+1]*.59+D_[i*4+2]*.11)/255;L[i]=l;sl+=l;c++;const x=i%w,y=(i/w)|0;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
    if(c>8&&sl/c>.055){const esp=Math.min(x1-x0,y1-y0)+1,R=Math.max(1,Math.min(6,Math.round(esp*.15)));
      const borra=(S_,r)=>{const T=new Float32Array(n),O=new Float32Array(n),W=2*r+1;for(let y=0;y<h;y++){let s=0;for(let x=-r;x<=r;x++)s+=x>=0&&x<w?S_[y*w+x]:0;for(let x=0;x<w;x++){T[y*w+x]=s/W;s+=(x+r+1<w?S_[y*w+x+r+1]:0)-(x-r>=0?S_[y*w+x-r]:0)}}
        for(let x=0;x<w;x++){let s=0;for(let y=-r;y<=r;y++)s+=y>=0&&y<h?T[y*w+x]:0;for(let y=0;y<h;y++){O[y*w+x]=s/W;s+=(y+r+1<h?T[(y+r+1)*w+x]:0)-(y-r>=0?T[(y-r)*w+x]:0)}}return O};
      const R2=Math.max(2,Math.min(14,Math.round(esp*.26))),B=borra(borra(A,R),R),BL=borra(borra(A,R2),R2),xc=(x0+x1)/2,yc=(y0+y1)/2,rx=(x1-x0+2)*.62,ry=(y1-y0+2)*.62;let mb=.01;for(let i=0;i<n;i++)if(A[i]&&BL[i]>mb)mb=BL[i];const Lm=borra(L,1),Lg=borra(L,Math.max(2,R)),Am=borra(A,1),Ag=borra(A,Math.max(2,R));
      const V=new Float32Array(n);for(let i=0;i<n;i++){if(!A[i])continue;const dom=Math.sqrt(Math.max(0,Math.min(1,(B[i]-.34)/.62))),det=Lm[i]/(Am[i]||1)-Lg[i]/(Ag[i]||1),X=(i%w-xc)/rx,Y=((i/w|0)-yc)/ry,elip=1-Math.min(1,X*X*.55+Y*Y*.45);V[i]=.34+.20*dom+.22*BL[i]/mb+.20*elip+Math.max(-.05,Math.min(.05,det*.2))}
      /* alisa por dentro, pra pele e pelo não ficarem pontilhados */const Vs=borra(V,1);
      for(let i=0;i<n;i++){const o=i*4;if(!A[i]){D_[o+3]=0;continue}D_[o]=0;D_[o+1]=0;D_[o+2]=Math.max(80,Math.min(255,Vs[i]/(Am[i]||1)*255));D_[o+3]=255}
      PG160.putImageData(d,0,0);r=document.createElement('canvas');r.width=w;r.height=h;r.getContext('2d').drawImage(PEQ160,0,0)}
  }catch(e){r=null}REL160.set(im,r);return r}
/* mesma imagem, mesmo lugar, na camada de relevo */
function marca160(g,im,n,a,b,c,d,e,f,h,i){const sx=n===9;let dx,dy,dw,dh;if(n===3){dx=a;dy=b;dw=im.width;dh=im.height}else if(n===5){dx=a;dy=b;dw=c;dh=d}else{dx=e;dy=f;dw=h;dh=i}
  if(g.globalAlpha<.5||g.globalCompositeOperation!=='source-over')return false;const M=g.getTransform(),W=Math.abs(M.a)*dw+Math.abs(M.c)*dh,H=Math.abs(M.d)*dh+Math.abs(M.b)*dw,u=AR*RS;if(W>150*u||H>150*u||H<3*u)return false;
  const r=relevo160(im);if(!r)return false;const k=ESC/RS;mctx.save();mctx.setTransform({a:M.a*k,b:M.b*k,c:M.c*k,d:M.d*k,e:M.e*k,f:M.f*k});mctx.globalAlpha=1;mctx.globalCompositeOperation='source-over';mctx.imageSmoothingEnabled=false;
  if(sx){const p=r.width/im.width,q=r.height/im.height;mctx.drawImage(r,a*p,b*q,c*p,d*q,dx,dy,dw,dh)}else mctx.drawImage(r,dx,dy,dw,dh);mctx.restore();
  const X=[M.a*dx+M.c*dy,M.a*(dx+dw)+M.c*dy,M.a*dx+M.c*(dy+dh),M.a*(dx+dw)+M.c*(dy+dh)],Y=[M.b*dx+M.d*dy,M.b*(dx+dw)+M.d*dy,M.b*dx+M.d*(dy+dh),M.b*(dx+dw)+M.d*(dy+dh)];
  if(ROT160.length<130)ROT160.push([((Math.min(...X)+M.e)/RS+cxi)/AR,((Math.min(...Y)+M.f)/RS+cyi)/AR,((Math.max(...X)+M.e)/RS+cxi)/AR,((Math.max(...Y)+M.f)/RS+cyi)/AR]);return true}
/* objeto parado: caminho curto, sem contas de recorte (é o que mais aparece na tela) */
function marca162(g,im,n,a,b,c,d,e,f,h,i,B0){if(g.globalAlpha<.5)return false;const r=NOR162.get(im),M=g.getTransform(),k=ESC/RS,sm=mctx.imageSmoothingEnabled;mctx.imageSmoothingEnabled=false;mctx.setTransform({a:M.a*k,b:M.b*k,c:M.c*k,d:M.d*k,e:M.e*k,f:M.f*k});
  if(n===9){const p=r.width/im.width,q=r.height/im.height;mctx.drawImage(r,a*p,b*q,c*p,d*q,e,f,h,i)}else if(n===5)mctx.drawImage(r,a,b,c,d);else mctx.drawImage(r,a,b,im.width,im.height);mctx.imageSmoothingEnabled=sm;mctx.setTransform(B0);return true}
/* fauna solta: reconhecida pela própria imagem */
function fauna160(){for(const k in ART)if(/^(quati|tucano|carang|capivara|gaivota|morcego|aranha|cascudo|corvo|mob_|boss|n_|eu_)/.test(k)&&ART[k]&&typeof ART[k]==='object')FAU160.add(ART[k]);const junta=v=>{if(!v)return;if(Array.isArray(v))v.forEach(junta);else if(v.getContext||v.src!==undefined)FAU160.add(v)};
  try{junta(SPR_PASS)}catch(e){}try{junta(GSPR)}catch(e){}try{junta(SPC49)}catch(e){}try{junta(NOEL53)}catch(e){}}
/* desenha a lista do quadro com o relevo ligado */
function lista160(list){if(!on160()){list.forEach(o=>o.d());return}const g=CTX158,tem=Object.prototype.hasOwnProperty.call(g,'drawImage'),ant=g.drawImage,obj=QLV>1,B0=mctx.getTransform();if((FAUN160++)%240===0)fauna160();
  g.drawImage=function(im,a,b,c,d,e,f,h,i){const n=arguments.length;if(VIVO160&&im.width===96)im=gente161(im);else if(n===5&&im.width===64&&im.height===48&&FAU160.has(im)){const T=mata161(im);if(T&&T[0]){const q=T[1];im=T[0];a=a+c/2-q[2]*.5;b=b+d-1-q[3]*.5;c=q[0]*.5;d=q[1]*.5;ant.call(g,im,a,b,c,d);MARC160=marca160(g,im,5,a,b,c,d);return}}n===5?ant.call(g,im,a,b,c,d):n===3?ant.call(g,im,a,b):ant.call(g,im,a,b,c,d,e,f,h,i);MARC160=VIVO160||FAU160.has(im)?marca160(g,im,n,a,b,c,d,e,f,h,i):obj&&NOR162.has(im)?marca162(g,im,n,a,b,c,d,e,f,h,i,B0):false};
  const m0=MASK71;MASK71=1;try{list.forEach(o=>o.d())}finally{MASK71=m0;MARC160=false;VIVO160=0;if(tem)g.drawImage=ant;else delete g.drawImage}}
const toca160=(x,y,w,h)=>{for(const r of ROT160)if(x<r[2]&&x+w>r[0]&&y<r[3]&&y+h>r[1])return true;return false};
const vive160=f=>function(){VIVO160++;try{return f.apply(this,arguments)}finally{VIVO160=Math.max(0,VIVO160-1)}};
drawDoll=(f=>function(id,X,Y,st){if(st&&st.g)return f.apply(this,arguments);VIVO160++;try{return f.apply(this,arguments)}finally{VIVO160=Math.max(0,VIVO160-1)}})(drawDoll);
drawPlayer=vive160(drawPlayer);desenharAnimal=vive160(desenharAnimal);desenharGalinha=vive160(desenharGalinha);desenharCavalo=vive160(desenharCavalo);desenharMob=vive160(desenharMob);
/* os que entram na fila de desenho por conta própria */
const fila160=f=>function(now,list){const n=Array.isArray(list)?list.length:0,r=f.apply(this,arguments);if(Array.isArray(list))for(let k=n;k<list.length;k++)list[k].d=vive160(list[k].d);return r};
desenharPet=fila160(desenharPet);desenharBichos=fila160(desenharBichos);
{const _dw=drawWorld;drawWorld=function(){ROT160.length=0;ASSA160=3;return _dw.apply(this,arguments)}}

/* ---------- a luz que pega no corpo ---------- */
function corpo160(U){U.viv=on160()?1:0;if(!U.viv)return;let v=[0,-1],f=.2,c=[1,1,1];const m=minuto157(),nt=noite159();
  if(MAP.mina){f=.10;c=[.45,.5,.7]}
  else if(MAP.interior){const F=facho159();if(F&&!F.difusa){v=[-F.sk*.9,-.8];f=.30+.45*F.f;c=F.cor.map(x=>x/255)}else{f=.28;c=[.9,.85,.8]}}
  else{const h=lim157((m-745)/345,-1,1),b=Math.abs(h),q=lim157((b-.4)/.55),nub=S.chuva||tempoRuim();const dia=1-nt;v=[-h*1.15,-.62];f=nub?.32:.80+.20*q;c=nub?[.72,.80,.88]:mix157([1,.97,.88],h<0?[1,.84,.58]:[1,.70,.42],q);
    if(nt>0){const lu=S.chuva?.10:.14+.34*cheia159();v=mix157(v,[-.55,-.8],nt);f=f*dia+lu*nt;c=mix157(c,[.50,.64,1],nt)}}
  const L=Math.hypot(v[0],v[1])||1;U.vDir=[v[0]/L,v[1]/L,f];U.vCor=c;U.pj=[S.px*AR,(S.py-10)*AR]}
{const _t=tempoU;tempoU=function(U){_t.apply(this,arguments);try{corpo160(U)}catch(e){U.viv=0;avisoFalha('vivo160: '+e.message)}}}
/* a luz-errante da mina ilumina quem está perto dela */
{const _l=lightsList;lightsList=function(){const L=_l.apply(this,arguments);if(MAP.mina&&MAP.mobs)for(const m of MAP.mobs)if(m.tipo===7&&m.hp>0&&L.length<24)L.push([m.x*AR,(m.y-9)*AR,46*AR,.8,[.35,1,.95]]);return L}}

