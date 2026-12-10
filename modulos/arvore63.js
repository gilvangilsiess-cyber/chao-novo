/* ================= ÁRVORE 63: árvores, araucárias, arbustos e flores redesenhados =================
   Copa feita de cachos de folha: cada cacho tem luz em cima à esquerda, sombra embaixo, textura de folhinha e um contorno
   escuro onde um cacho passa na frente do outro. Tronco com raiz aberta e casca. Cada estação com a sua cor:
   primavera com flor, verão verde fundo, outono em três tons (laranja, vermelho e amarelo), inverno pelado com neve. */
const BAYER63=[[0,.5],[.75,.25]];
const PAL63={
  pri:['#18401a','#22581f','#2e7226','#40902c','#5eac36','#8ccc52'],
  ver:['#143a18','#1c501e','#266824','#32822a','#469e32','#68ba44'],
  out:[['#5a2410','#7e3412','#a64c16','#ca6a1c','#e4922a','#f4be48'],['#4e1216','#741a1c','#9a2620','#c03c28','#dc6236','#ee9450'],['#5e420e','#866012','#ac8418','#cca420','#e4c436','#f4e070']],
  arauc:['#10301a','#173f20','#1f5226','#2a682e','#3a823a','#58a04c'],
  araucI:['#1c3424','#24422c','#2e5234','#3a643e','#4e7a50','#6c9468']};
const CASCA63=['#2e1c10','#44291a','#5c3a24','#76502e','#8e6a40'];
function copa63(W,H,cl,pal,o){/* devolve buffer [W*H] de cores (ou null) só da copa */
  const B=new Array(W*H).fill(null),own=new Int16Array(W*H).fill(-1),ton=new Float32Array(W*H);const L=[-.55,-.72,.42],ln=Math.hypot(...L);L[0]/=ln;L[1]/=ln;L[2]/=ln;
  cl.sort((a,b)=>a.cy-b.cy);
  for(let k=0;k<cl.length;k++){const c=cl[k];for(let y=Math.floor(c.cy-c.r-1);y<=c.cy+c.r+1;y++)for(let x=Math.floor(c.cx-c.r*c.ex-1);x<=c.cx+c.r*c.ex+1;x++){if(x<0||y<0||x>=W||y>=H)continue;
    const dx=(x+.5-c.cx)/(c.r*c.ex),dy=(y+.5-c.cy)/c.r,d2=dx*dx+dy*dy;
    /* borda do cacho recortada em folhinhas */const ragg=(hh33(x*3+k,y*5)%7)/7*.16;if(d2>1-ragg)continue;
    const z=Math.sqrt(Math.max(0,1-d2));let I=dx*L[0]+dy*L[1]+z*L[2];I=(I+.42)/1.3;
    if(dy>.55)I-=(dy-.55)*.55;/* sombra embaixo do cacho */
    const fol=((hh33((x>>1)+k*17,(y>>1)+k*29)%100)/100-.5)*.22;I+=fol;
    own[y*W+x]=k;ton[y*W+x]=I}}
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,k=own[i];if(k<0)continue;let t=ton[i]*5+BAYER63[y&1][x&1]*.6-.3;t=Math.max(0,Math.min(5,Math.floor(t)));
    /* contorno onde um cacho da frente cobre o de trás */for(const[dx,dy]of[[0,-1],[1,0],[-1,0],[0,1]]){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=W||yy>=H)continue;const kk=own[yy*W+xx];if(kk>k&&dy>=0){t=Math.min(t,1);break}}
    B[i]=pal[t]}
  if(o&&o.flor){for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(own[i]<0||ton[i]<.55)continue;const q=hh33(x*7+o.v,y*11);if(q%23===0){B[i]=o.flor[0];if(x+1<W&&own[i+1]>=0)B[i+1]=o.flor[1]}}}
  return B}
function tronco63(set,cx,base,top,w,v){for(let y=base;y>=top;y--){const k=(base-y)/(base-top),ww=w*(1-k*.25)+(base-y<4?(4-(base-y))*1.5:0),lean=Math.sin(k*1.8+v)*.8;
  for(let x=Math.floor(cx-ww+lean);x<=Math.ceil(cx+ww+lean);x++){const u=(x-(cx+lean-ww))/(2*ww+.01);let c=u<.18?1:u<.42?3:u<.72?2:u<.9?1:0;if(hh33(x,y*3+v)%9===0)c=Math.max(0,c-1);if((x+v)%4===0&&y%5<3)c=Math.max(0,c-1);set(x,y,CASCA63[c])}}}
const ARV63={};
function arv63(v,e,grande,peq){const key=v+'_'+e+'_'+(grande?1:0)+(peq?'p':'');if(ARV63[key])return ARV63[key];
  const W=peq?44:grande?66:58,H=peq?62:grande?96:82,cx=W>>1,base=H-3,R=a=>hh33(v*977+a,e*31+(grande?7:0)),rr=(a,b,c)=>b+(R(a)%1000)/1000*(c-b);
  const pal=e===0?PAL63.pri:e===1?PAL63.ver:PAL63.out[v%3];
  const crY=peq?23:grande?37:31,crR=peq?16:grande?28:24,cl=[];
  cl.push({cx:cx+rr(1,-1.5,1.5),cy:crY,r:crR*.62,ex:1.05});
  const n=7+(v%3);for(let k=0;k<n;k++){const a=-Math.PI*.95+k/(n-1)*Math.PI*1.9+rr(k+10,-.2,.2),dd=crR*rr(k+20,.48,.62);cl.push({cx:cx+Math.cos(a)*dd*1.12,cy:crY+Math.sin(a)*dd*.82-1,r:crR*rr(k+30,.4,.52),ex:1.08})}
  for(let k=0;k<3;k++)cl.push({cx:cx+(k-1)*crR*.55+rr(k+40,-1.5,1.5),cy:crY+crR*rr(k+50,.42,.58),r:crR*rr(k+60,.36,.44),ex:1.1});
  const flor=e===0&&v%2===0?{flor:[['#f6c8d8','#ffffff'],['#ffffff','#fff2c0']][(v>>1)%2],v}:null;
  const CB=copa63(W,H,cl,pal,flor);
  return ARV63[key]=px50(W,H,(set)=>{tronco63(set,cx,base,crY+4,peq?2.2:grande?3.6:3,v);
    /* galhos saindo do tronco pra dentro da copa */for(const sd of[-1,1]){let x=cx,y=crY+crR*.62;for(let t=0;t<crR*.55;t++){x+=sd*.8;y-=.7;set(x,y,CASCA63[1]);set(x,y+1,CASCA63[0])}}
    for(let i=0;i<W*H;i++)if(CB[i])set(i%W,(i/W)|0,CB[i])})}
{const _a=arv33;arv33=function(v,e,grande,peq){if(e===3)return _a.apply(this,arguments);try{return arv63(v,e,grande,peq)}catch(x){return _a.apply(this,arguments)}}}

/* ---------- araucária: copa em taça, galhos em candelabro, tufos escuros nas pontas ---------- */
function arauc63(neve){const W=28,H=48,cx=14,P=neve?PAL63.araucI:PAL63.arauc;
  const cl=[];/* tufos da taça (mais altos nas pontas) */
  for(let k=0;k<9;k++){const t=k/8*2-1,x=cx+t*12,y=9-Math.abs(t)*3.5+Math.sin(k*1.7)*.6;cl.push({cx:x,cy:y,r:3.1+(k%2)*.5,ex:1.25})}
  for(let k=0;k<6;k++){const t=k/5*2-1,x=cx+t*8,y=17-Math.abs(t)*2.4;cl.push({cx:x,cy:y,r:2.8,ex:1.2})}
  for(let k=0;k<3;k++){const t=k/2*2-1;cl.push({cx:cx+t*4.5,cy:24-Math.abs(t),r:2.4,ex:1.15})}
  const CB=copa63(W,H,cl,P,null);
  return px50(W,H,(set)=>{for(let y=H-1;y>=6;y--){const w=y>H-3?2:1;for(let x=cx-w;x<=cx+w-1;x++)set(x,y,CASCA63[x<cx?3:1])}
    /* galhos subindo até cada tufo */for(const c of cl){const n=Math.ceil(Math.abs(c.cx-cx));for(let s=0;s<=n;s++){const t=s/Math.max(1,n),x=cx+(c.cx-cx)*t,y=c.cy+3.5+(1-t)*(1-t)*4;set(x,y,CASCA63[1])}}
    for(let i=0;i<W*H;i++)if(CB[i])set(i%W,(i/W)|0,CB[i]);
    if(neve)for(const c of cl){for(let x=Math.floor(c.cx-c.r*c.ex+1);x<=c.cx+c.r*c.ex-1;x++){const y=Math.floor(c.cy-c.r+.8+Math.abs(x-c.cx)*.25);set(x,y,'#f4f8fc');if(hh33(x,y)%2)set(x,y+1,'#dce6ee')}}})}
try{SPR_ARAUC[0]=arauc63(false);SPR_ARAUC[1]=arauc63(true)}catch(e){console.error(e)}

/* ---------- arbustos: cachos com luz e sombra; o "P" ganha flor ou fruto conforme a estação ---------- */
function moita63(e,tipo){const pal=e===3?['#3a4a3e','#4a5c4c','#5c705c','#70846c','#8a9c84','#e8eef2']:e===2?PAL63.out[tipo==='P'?1:0]:e===1?PAL63.ver:PAL63.pri;
  const W=16,H=16,cl=[{cx:5,cy:9.5,r:4.6,ex:1.05},{cx:11,cy:9.2,r:4.4,ex:1.05},{cx:8,cy:6.5,r:4.8,ex:1.08},{cx:8,cy:11.5,r:4.2,ex:1.2}];
  const CB=copa63(W,H,cl,pal,null);
  return px50(W,H,(set)=>{for(let i=0;i<W*H;i++)if(CB[i])set(i%W,(i/W)|0,CB[i]);
    if(e===3){for(const c of cl)for(let x=Math.floor(c.cx-c.r+1);x<=c.cx+c.r-1;x++)set(x,Math.floor(c.cy-c.r+1+Math.abs(x-c.cx)*.3),'#f4f8fc')}
    else if(tipo==='P'){const C=e===0?['#ff9ec4','#ffffff']:e===1?['#d8283a','#ff7a7a']:['#7a2a8a','#b45ac8'];for(const[x,y]of[[4,8],[9,6],[12,10],[6,12],[10,13],[7,4]]){set(x,y,C[0]);set(x,y-1,C[1])}}
    else if(e===0){for(const[x,y]of[[5,7],[11,9]])set(x,y,'#fff6c0')}})}
{const _ap=aplicarArte2;aplicarArte2=function(){const r=_ap.apply(this,arguments);try{for(let e=0;e<4;e++){ART['bushB'+e]=moita63(e,'B');ART['bushP'+e]=moita63(e,'P')}}catch(x){console.error(x)}return r}}
try{for(let e=0;e<4;e++){ART['bushB'+e]=moita63(e,'B');ART['bushP'+e]=moita63(e,'P')}}catch(x){}

/* ---------- flores no capim (sítio, vila, serra e alto): canteirinhos naturais ---------- */
const FLORES63={};
function flores63(v,e){const k=v+'_'+e;if(FLORES63[k])return FLORES63[k];const C=[['#ff8ab0','#ffd0e0'],['#ffd23a','#fff4a0'],['#ffffff','#e8f0ff'],['#b88aff','#e0ccff'],['#ff7a3a','#ffc08a']][v%5];
  return FLORES63[k]=px50(12,10,(set,rnd)=>{const n=2+(v%2);for(let q=0;q<n;q++){const x=2+q*4+(rnd(q+v)*2|0),y=3+((q+v)%2)*3;for(let s=1;s<4;s++)set(x+(s%2?0:.0),y+s,'#3e7a2a');set(x-1,y+2,'#4e8a32');set(x,y,C[0]);set(x+1,y,C[0]);set(x,y-1,C[1]);set(x-1,y,C[0]);set(x,y+1,C[0])}})}
{const _t=tufo2;tufo2=function(x,y,X,Y,e,h,now){const r=_t.apply(this,arguments);try{if(e<3&&(MAP===S||MAP===VILA||MAP===SERRA||MAP===ALTO)){const q=hh33(x*13+5,y*7+3);if(q%29===0){const im=flores63(q>>5,e);D(im,X+2+(q%5),Y+3+((q>>3)%5))}}}catch(x){}return r}}
/* árvore de folha larga no sítio e na vila: tamanho de árvore de verdade (antes era a pequena) */
arvClassica=function(o,x,y,X,Y,sh,now){if(o!=='T'||!CH2ON)return false;const h=HS(x,y),sp=arv33(h%6,S.est,h%5===0,h%5===1),w=sp.width/AR,hh=sp.height/AR;sway(sp,X+8-w/2+sh,Y+16-hh+3,Y+16,.014,x*.7+y*.2,now);return true};
