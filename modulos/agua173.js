/* ===== v155 · ÁGUA 173: o que passa por cima da água não ondula mais junto com ela =====
   Figuras prontas já se recortavam da água sozinhas; o que é riscado na hora (placa, balão, faixa, pedra grande, texto) não.
   Agora cada desenho desses, quando está perto d'água, também se recorta. */
{const TI=TI173,g=CTX158,P=CanvasRenderingContext2D.prototype,opaca=s=>typeof s!=='string'||s[0]==='#'||(s=/,\s*([\d.]+)\)$/.exec(s))&&+s[1]>=.7;
for(const k of['moveTo','arc','ellipse','roundRect','rect']){const f=g[k];if(f)g[k]=function(x,y){if(TI.on&&!TI.f){TI.x=x;TI.y=y;TI.w=TI.h=0}return f.apply(g,arguments)}}
const anota=(x,y,w,h)=>{const M=g.getTransform(),X=((M.a*x+M.c*y+M.e)/RS+cxi)/AR,Y=((M.b*x+M.d*y+M.f)/RS+cyi)/AR;TI.f=1;TI.X=X;TI.Y=Y;TI.W=Math.abs(M.a)*w/AR/RS;TI.H=Math.abs(M.d)*h/AR/RS},ok=()=>TI.on&&!TI.f&&!TI.s&&g.globalAlpha>.6&&g.globalCompositeOperation==='source-over';
for(const[k,st]of[['fill','fillStyle'],['stroke','strokeStyle']]){const f=g[k];g[k]=function(){if(TI.on&&!TI.f&&opaca(g[st])&&ok())anota(TI.x||0,TI.y||0,0,0);return f.apply(g,arguments)}}
{const f=g.fillRect;g.fillRect=function(x,y,w,h){if(TI.on&&!TI.f&&w*h>3&&opaca(g.fillStyle)&&ok())anota(x,y,w,h);return f.apply(g,arguments)}}
{const f=g.fillText;g.fillText=function(s,x,y){if(ok())anota(x,y,0,0);return f.apply(g,arguments)}}
{const f=g.drawImage;g.drawImage=function(im,a,b,c,d,e,q,h,i){const n=arguments.length;if(ok()&&im.width>15){n===9?anota(e,q,h,i):anota(a,b,n===5?c:im.width,n===5?d:im.height)}return f.apply(g,arguments)}}
const molhado=()=>{const G=MAP.g,x0=Math.max(0,Math.floor(TI.X/16)-4),x1=Math.min(MW-1,Math.floor((TI.X+TI.W)/16)+4),y0=Math.max(0,Math.floor(TI.Y/16)-3),y1=Math.min(MH-1,Math.floor((TI.Y+TI.H)/16)+3);for(let y=y0;y<=y1;y++)for(let x=x0,i=idx(x0,y);x<=x1;x++,i++){const t=G[i];if(t==='w'||t==='q')return true}return false};
{const b=burst;burst=function(){if(TI.seco)return;return b.apply(this,arguments)}}
{const s=sway;sway=function(){const t=TI.s;TI.s=1;try{return s.apply(this,arguments)}finally{TI.s=t}}}
/* repete o desenho na camada da água, só pra apagar a ondulação daquele pedaço */
let SECA186=false;{const q=Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype,'globalCompositeOperation');Object.defineProperty(mctx,'globalCompositeOperation',{configurable:true,get(){return SECA186?'source-over':q.get.call(mctx)},set(v){if(!SECA186)q.set.call(mctx,v)}})}
function seca(d){const c0=ctx,m0=MASK71;MASK71=0;TI.on=0;TI.seco=1;mctx.save();mctx.globalAlpha=1;mctx.globalCompositeOperation='destination-out';SECA186=true;ectx.save();ectx.beginPath();ectx.rect(0,0,0,0);ectx.clip();ctx=mctx;
  try{d()}catch(e){}finally{ctx=c0;SECA186=false;mctx.restore();ectx.restore();MASK71=m0;TI.seco=0;TI.on=1}}
/* v163: se o desenho de um objeto falhar, só ele falta naquele quadro; os outros continuam na tela */
window.roda173=function(list){const R=window.remenda163,q=R?R():null;if(!AGUA145||MAP.interior||MAP.mina){for(const o of list)try{o.d()}catch(e){if(!q)throw e;R(q,e)}return}
  try{for(const o of list){TI.on=o.nx?0:1;TI.f=TI.m=TI.s=0;try{o.d()}catch(e){if(!q)throw e;R(q,e);continue}if(!o.nx&&TI.f&&!TI.m&&molhado())seca(o.d)}}finally{TI.on=0}};
{const _d=desenharDano44;desenharDano44=function(now){if(!AGUA145||!MAP||MAP.interior||MAP.mina)return _d.apply(this,arguments);roda173([{d:()=>_d.call(this,now)}])}}
}
