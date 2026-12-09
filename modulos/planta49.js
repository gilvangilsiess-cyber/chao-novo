/* ================= PLANTA 49: plantações redesenhadas (contorno, sombra, fruto grande e legível) + pacotes de semente ================= */
const PLA49={};
const hx49=h=>{h=h.replace('#','');return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]};
const mul49=(c,f)=>c.map(v=>Math.max(0,Math.min(255,Math.round(v*f))));
const FOL49=[[22,52,26],[34,86,36],[52,122,46],[84,160,62],[142,200,96]];
const FOLA49=[[20,52,52],[30,84,76],[46,118,104],[78,154,132],[140,200,176]];
const TERRA49={claro:[132,92,58],meio:[104,70,42],escuro:[76,50,30]};
function planta49(tipo,st,v){const key=tipo+'|'+st+'|'+v;if(PLA49[key])return PLA49[key];const C=CROPS[tipo];if(!C)return null;
  const alto=C.alto||['mandioca','feijao','milho','tomate'].includes(tipo),W=30,H=alto?50:34,buf=new Array(W*H).fill(null),cx=15,by=H-5;
  const rnd=(a)=>{const x=Math.sin((a+1)*12.9898+v*78.233+st*3.7+tipo.length*9.1)*43758.5453;return x-Math.floor(x)};
  const set=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<W&&y<H)buf[y*W+x]=c};
  const solo=new Set();
  const elip=(x0,y0,rx,ry,pal,luz)=>{for(let y=-Math.ceil(ry);y<=Math.ceil(ry);y++)for(let x=-Math.ceil(rx);x<=Math.ceil(rx);x++){const d=(x*x)/(rx*rx+.01)+(y*y)/(ry*ry+.01);if(d>1)continue;
      let s=.62-x/(rx+.01)*.18*(luz||1)-y/(ry+.01)*.32-d*.22;const i=Math.max(0,Math.min(pal.length-1,Math.floor(s*pal.length)));set(x0+x,y0+y,pal[i])}};
  const linha=(x0,y0,x1,y1,c)=>{const n=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))*2));for(let t=0;t<=n;t++)set(x0+(x1-x0)*t/n,y0+(y1-y0)*t/n,c)};
  const folha=(x0,y0,ang,len,larg,pal)=>{pal=pal||FOL49;for(let t=0;t<=len;t+=.4){const w=Math.sin(Math.min(1,t/len)*Math.PI)*larg,x=x0+Math.cos(ang)*t,y=y0+Math.sin(ang)*t;
      for(let d=-w;d<=w;d+=.4){const px=x-Math.sin(ang)*d,py=y+Math.cos(ang)*d;set(px,py,pal[d<-w*.35?1:d>w*.45?3:2])}if(t>.8&&t<len-.8)set(x,y,pal[3])}set(x0+Math.cos(ang)*len*.25,y0+Math.sin(ang)*len*.25-.4,pal[4])};
  const caule=(x0,y0,x1,y1,c)=>linha(x0,y0,x1,y1,c);
  /* cova */
  for(let x=-7;x<=7;x++)for(let y=-2;y<=1;y++)if(x*x/49+y*y/4<=1){set(cx+x,by+y,y<-1?TERRA49.claro:y<1?TERRA49.meio:TERRA49.escuro);solo.add((Math.round(by+y))*W+Math.round(cx+x))}
  const fr=hx49(C.cor),lz=hx49(C.luz||C.cor),c2=hx49(C.cor2||C.cor);
  const palF=[mul49(fr,.55),mul49(fr,.78),fr,lz,mul49(lz,1.12)];
  const fim=()=>{/* contorno escuro em volta da planta (não da terra) */const out=buf.slice();
      for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(buf[i])continue;let viz=null;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=W||Y>=H)continue;const j=Y*W+X;if(buf[j]&&!solo.has(j)){viz=buf[j];break}}
        if(viz)out[i]=[Math.round(viz[0]*.32),Math.round(viz[1]*.32),Math.round(viz[2]*.3)]}
      return PLA49[key]=blit33(tela33(W,H),W,H,out)};
  if(st===0){set(cx-2,by-1,[70,46,26]);set(cx+1,by-2,[70,46,26]);set(cx+3,by-1,[70,46,26]);set(cx,by-1,[200,170,110]);return fim()}
  if(st===1){caule(cx,by-1,cx,by-4,FOL49[2]);folha(cx,by-4,-2.6,4,1.6);folha(cx,by-4,-.55,4,1.6);return fim()}
  const k=st-1; /* 1..3 */
  switch(tipo){
  case'cenoura':{const n=3+k*2;for(let j=0;j<n;j++){const a=-Math.PI/2+(j-(n-1)/2)*.32+(rnd(j)-.5)*.12,len=5+k*2.4+rnd(j+9)*2;let x=cx,y=by-2;
      for(let t=0;t<len;t+=.5){x=cx+Math.cos(a)*t;y=by-2+Math.sin(a)*t;set(x,y,FOL49[2]);if(t>1.5&&((t*2)|0)%2===0){set(x+Math.cos(a+1.35)*1.4,y+Math.sin(a+1.35)*1.4,FOL49[3]);set(x+Math.cos(a-1.35)*1.4,y+Math.sin(a-1.35)*1.4,FOL49[1])}}
      set(x,y,FOL49[4])}
    if(st>=3){const pal=[[150,52,8],[204,88,18],[240,128,36],[255,176,90]];if(st===4){elip(cx,by-1.5,3.6,2.8,pal);for(const dx of[-2,0,2])set(cx+dx,by+.5,pal[0]);set(cx-1.5,by-3,pal[3]);set(cx-2,by-2,pal[3]);linha(cx-2,by-.5,cx-.5,by-.5,pal[1])}else elip(cx,by-1,2.2,1.6,pal)}
    break}
  case'batata':{const n=4+k*2;for(let j=0;j<n;j++){const a=-Math.PI/2+(j-(n-1)/2)*.5,len=3+k*1.8;folha(cx+(j-(n-1)/2)*.6,by-2,a,len,1.9+k*.25)}
    if(st===3)for(const[dx,dy]of[[-3,-9],[2,-10],[5,-7]]){set(cx+dx,by+dy,[238,232,250]);set(cx+dx+1,by+dy,[214,200,240]);set(cx+dx,by+dy+1,[214,200,240]);set(cx+dx+.5,by+dy+.5,[250,214,80])}
    if(st===4){for(const[dx,dy,r]of[[-5,0,2.6],[4,0,2.4],[0,1,2.2]]){elip(cx+dx,by+dy,r+.6,r,[[120,84,48],[160,120,72],[200,160,104],[226,192,138]]);set(cx+dx-1,by+dy-1,[110,76,44])}}break}
  case'morango':{const n=3+k;for(let j=0;j<n;j++){const a=-Math.PI/2+(j-(n-1)/2)*.75;const x=cx+Math.cos(a)*3,y=by-3+Math.sin(a)*2;for(const da of[-.45,0,.45])folha(x,y,a+da,2.6+k*.8,1.5)}
    if(st===3)for(const dx of[-5,4]){const x=cx+dx,y=by-4;for(const[ox,oy]of[[0,-1],[1,0],[0,1],[-1,0]])set(x+ox,y+oy,[248,248,240]);set(x,y,[250,214,70])}
    if(st===4)for(const[dx,dy]of[[-6,-2],[5,-1],[-1,0],[2,-6]]){const x=cx+dx,y=by+dy;elip(x,y,1.8,2.2,[[120,14,24],[186,26,40],[232,56,64],[255,140,140]]);set(x,y-2.4,FOL49[3]);set(x-1,y-2.2,FOL49[2]);set(x+1,y-2.2,FOL49[2]);set(x-.5,y,[255,230,150]);set(x+.8,y+1,[255,230,150])}break}
  case'tomate':{const hgt=10+k*7;caule(cx+3,by,cx+3,by-hgt-3,[150,112,64]);caule(cx+4,by,cx+4,by-hgt-3,[112,82,46]);
    for(let j=0;j<k*2+3;j++){const y=by-2-j*hgt/(k*2+3),s=j%2?1:-1;caule(cx,by-1,cx+s*.5,y,FOL49[1]);folha(cx,y,s>0?-.45:-2.7,3+k*1.2,1.7)}
    if(st>=3)for(let j=0;j<(st===4?5:3);j++){const s=j%2?1:-1,y=by-4-j*hgt/5.2;const pal=st===4?[[130,20,14],[196,40,28],[238,72,48],[255,180,150]]:[[50,100,34],[80,140,46],[118,180,70],[170,214,120]];elip(cx+s*3.5,y,2.1,2,pal);set(cx+s*3.5,y-2.2,FOL49[3]);if(st===4)set(cx+s*3.5-.8,y-.8,[255,220,200])}
    break}
  case'milho':{const hgt=12+k*9;caule(cx,by-1,cx+(v%2?1:-1),by-hgt,[120,170,70]);caule(cx+1,by-1,cx+1+(v%2?1:-1),by-hgt+1,[84,130,48]);
    for(let j=0;j<k+3;j++){const y=by-3-j*hgt/(k+3.2),s=j%2?1:-1;const len=7+k*1.4;for(let t=0;t<len;t+=.4){const x=cx+s*t,yy=y-t*.7+t*t*.07;set(x,yy,FOL49[2]);set(x,yy+.6,FOL49[1]);if(t<len*.6)set(x,yy-.5,FOL49[3])}}
    if(st>=3){for(let j=-2;j<=2;j++)linha(cx,by-hgt,cx+j*1.2,by-hgt-4-Math.abs(j)*.3,[232,204,110]);set(cx,by-hgt-4,[255,240,170])}
    if(st===4)for(const s of[-1,1]){const x=cx+s*3.2,y=by-hgt*.48;elip(x,y,1.8,4.2,[[120,150,60],[160,190,80],[190,214,110]]);for(let q=-2;q<=2;q++)set(x+s*.3,y+q,q%2?[250,214,60]:[255,236,120]);linha(x,y-4.5,x+s*1.2,y-7,[220,190,120])}
    break}
  case'melancia':case'abobora':{const ab=tipo==='abobora';for(let j=0;j<4+k*2;j++){const a=(j%2?Math.PI:0)+(rnd(j)-.5)*.9-(j%2?-.25:.25),len=4+k*2;caule(cx,by-1,cx+Math.cos(a)*len,by-1+Math.sin(a)*len*.3,FOL49[1]);
      const lx=cx+Math.cos(a)*len*.7,ly=by-2+Math.sin(a)*len*.2;elip(lx,ly-1.2,1.9+k*.3,1.6+k*.2,FOL49)}
    if(st===3){if(ab){set(cx-3,by-6,[250,200,40]);set(cx-2,by-6,[250,220,80]);set(cx-3,by-7,[255,230,110]);set(cx-4,by-6,[240,180,30])}
      elip(cx+3,by-2,2.6,2,ab?[[60,110,40],[90,150,50],[130,190,80]]:[[24,70,30],[46,120,48],[90,170,80]])}
    if(st===4){if(ab){const pal=[[150,64,10],[206,100,24],[240,138,44],[255,190,110]];elip(cx+2,by-4,6.4,4.8,pal);for(const dx of[-3,0,3])linha(cx+2+dx,by-8.4,cx+2+dx*1.25,by-.4,[176,78,14]);caule(cx+2,by-9,cx+3,by-11,[96,80,40]);set(cx,by-7,[255,214,150])}
      else{const pal=[[22,70,30],[40,118,52],[90,170,80],[160,214,130]];elip(cx+2,by-4,7,4.8,pal);for(const dx of[-4,-1,2,5])linha(cx+2+dx,by-8.2,cx+2+dx*1.1,by-.6,[22,70,30]);set(cx-1,by-7,[200,240,180]);set(cx,by-8,[200,240,180])}}break}
  case'berinjela':case'pimenta':{const pim=tipo==='pimenta';const n=4+k*2;for(let j=0;j<n;j++){const a=-Math.PI/2+(j-(n-1)/2)*.42;caule(cx,by-1,cx+Math.cos(a)*(3+k*2),by-1+Math.sin(a)*(3+k*2),FOL49[1]);folha(cx+Math.cos(a)*(2+k*1.6),by-1+Math.sin(a)*(2+k*1.6),a,2.6+k*.8,1.6+(pim?0:.4))}
    if(st===3)for(const dx of[-3,3]){const x=cx+dx,y=by-6-k;for(const[ox,oy]of[[0,-1],[1,0],[0,1],[-1,0]])set(x+ox,y+oy,pim?[250,250,240]:[176,120,220]);set(x,y,[250,214,70])}
    if(st===4)for(const[dx,dy]of pim?[[-4,-6],[3,-7],[-1,-10],[5,-3]]:[[-4,-4],[4,-5],[0,-8]]){const x=cx+dx,y=by+dy;
      if(pim){linha(x,y-1,x+.6,y+3,[200,20,20]);linha(x+.6,y-1,x+1.1,y+2.6,[236,60,40]);set(x+.3,y-1.6,FOL49[3])}
      else{elip(x,y+1.4,2,3,[[46,14,60],[84,34,110],[128,70,160],[200,160,230]]);set(x,y-2,FOL49[3]);set(x-1,y-1.6,FOL49[2]);set(x+1,y-1.6,FOL49[2]);set(x-.8,y+.6,[220,190,240])}}break}
  case'couve':{const n=5+k*2;for(let j=0;j<n;j++){const a=-Math.PI/2+(j-(n-1)/2)*.48;folha(cx,by-2,a,3.5+k*2,2.4+k*.3,FOLA49)}elip(cx,by-3,1.6+k*.4,1.4+k*.3,FOLA49);break}
  case'alho':{const n=4+k;for(let j=0;j<n;j++){const a=-Math.PI/2+(j-(n-1)/2)*.22,len=5+k*3.2;for(let t=0;t<len;t+=.4){const x=cx+(j-(n-1)/2)*.5+Math.cos(a)*t,y=by-2+Math.sin(a)*t+t*t*.012*(j%2?1:-1);set(x,y,FOLA49[2]);set(x+.5,y,FOLA49[3])}}
    if(st===4){elip(cx,by-1,3,2.4,[[180,170,150],[222,214,196],[246,240,228],[255,255,250]]);linha(cx,by-3.4,cx,by+.8,[200,190,170])}break}
  case'feijao':{const hgt=12+k*8;for(const dx of[-3,3])caule(cx+dx,by,cx,by-hgt-3,[150,112,64]);
    for(let j=0;j<k*2+3;j++){const y=by-2-j*hgt/(k*2+3),s=j%2?1:-1;elip(cx+s*2.4,y,1.8,1.4,FOL49)}
    if(st>=3)for(let j=0;j<(st===4?4:2);j++){const s=j%2?1:-1,y=by-4-j*hgt/4.5;const c=st===4?[[110,90,40],[160,140,70]]:[[70,130,46],[110,170,70]];linha(cx+s*3.5,y,cx+s*4,y+4,c[0]);linha(cx+s*4,y,cx+s*4.5,y+3.6,c[1])}break}
  case'mandioca':{const hgt=12+k*9;caule(cx,by-1,cx+(v%2?1:-1),by-hgt,[150,100,64]);caule(cx+1,by-1,cx+1+(v%2?1:-1),by-hgt+1,[110,72,44]);
    for(let j=0;j<k+2;j++){const y=by-hgt+j*hgt/(k+3)+2;for(let q=0;q<5;q++)folha(cx+(v%2?1:-1)*(1-j/(k+2)),y,-Math.PI/2+(q-2)*.62,3+k*.8,1.1)}
    if(st===4)for(const s of[-1,1])elip(cx+s*4,by,2.8,1.4,[[110,64,36],[150,96,56],[190,136,90]]);break}
  default:{const n=4+k*2;for(let j=0;j<n;j++)folha(cx,by-2,-Math.PI/2+(j-(n-1)/2)*.45,3+k*1.6,1.8);if(st===4)elip(cx,by-6,2.4,2.4,palF)}}
  return fim()}
planta33=planta49;

/* ---------- pacotes de semente ---------- */
function pacote49(k){const C=CROPS[k];if(!C)return;const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.imageSmoothingEnabled=false;
  const r=(x,y,w,h,cor)=>{g.fillStyle=cor;g.fillRect(x*2,y*2,w*2,h*2)};const fr=C.cor,lz=C.luz||C.cor;
  r(6,3,20,27,'#3e2814');r(7,4,18,25,'#efe0bc');r(7,4,18,1,'#fff6dc');r(24,5,1,23,'#d2be94');r(7,28,18,1,'#c8b088');
  r(7,4,18,6,fr);r(7,4,18,1,lz);r(7,9,18,1,'#00000033');for(const x of[7,10,13,16,19,22])r(x,3,2,1,'#3e2814');
  r(9,6,3,2,'#ffffff55');
  const ic=ART['ic_'+k];if(ic&&ic.width){g.drawImage(ic,0,0,ic.width,ic.height,9*2,11*2,14*2,14*2)}else{const im=planta49(k,4,1);if(im){const w=im.width/AR,h=im.height/AR,s=Math.min(16/w,17/h);g.drawImage(im,0,0,im.width,im.height,(16-w*s/2)*2,(27.5-h*s)*2,w*s*2,h*s*2)}}
  ART['ic_s_'+k]=c;try{delete ICON['s_'+k]}catch(e){}try{if(typeof iconeSel==='function')iconeSel(k)}catch(e){}}
function pacotes49(){for(const k in CROPS)try{pacote49(k)}catch(e){}try{if(S&&S.inv&&typeof UIC!=='undefined'&&UIC.mochila)bar()}catch(e){}}
pacotes49();
{const _a2=aplicarArte2;aplicarArte2=function(){const r=_a2.apply(this,arguments);pacotes49();return r}}
