/* ===== v157 · MENUS 185: moldura de madeira entalhada, tecido, pergaminho e mapa ilustrado com o cenário de verdade ===== */
{const U=n=>`url(icones/mundo/u_${n}.webp)`,TEC='.modal>.card.panel:not(.nota)',ex=['mArv','mCoz165','mTv168','mPensa165','mTalk','mVisual'].map(i=>`:not(#${i}>*)`).join('');
document.head.insertAdjacentHTML('beforeend',`<style>
${TEC}${ex}{background:${U('tecido')} 0 0/96px,linear-gradient(#27423a,#16261f)!important;image-rendering:auto}
#mTalk>.card.panel{background:${U('tecido')} 0 0/96px,linear-gradient(#27423af5,#16261ff8)!important}
#mArv>.card.panel{background:${U('tecido')} 0 0/96px,linear-gradient(170deg,#241838,#132a30)!important}
.modal>.card.panel.nota{background:${U('pergaminho')} 0 0/144px,linear-gradient(#f8f0dc,#efe2c2)!important}
#mTalk .tkPapel{background:${U('pergaminho')} 0 0/144px #f6efdf!important;box-shadow:inset 0 0 0 1px #c8a468,inset 0 0 14px #b8864433!important}
#bar,#right,#placa65{background:${U('madeira')} 0 0/144px 72px!important;image-rendering:pixelated}
#bar,#right{box-shadow:0 0 0 2px #1c0f08,inset 0 2px 0 #e8b06a88,inset 0 -3px 0 #2a160a99,0 4px 8px #0007!important}
#bar .slot,#bagBtn{box-shadow:inset 0 0 0 1px #140a05,inset 0 3px 5px #000a,0 1px 0 #e8b06a55!important}
#bar .slot.on{box-shadow:0 0 0 2px #ffd75e,inset 0 0 0 1px #2a170b,0 0 10px #ffd75e88!important}
#mSt40 .ch147{background:linear-gradient(#3a2818e6,#24180ee6)!important;border:1px solid #a8763e88}#mSt40 .bar40{background:#0a0604!important;box-shadow:inset 0 1px 3px #000}
#mold185{position:fixed;pointer-events:none;border:24px solid transparent;border-image:${U('moldura')} 20 / 24px / 0 round;image-rendering:pixelated;filter:drop-shadow(0 6px 10px #000a);display:none}
</style>`);
/* a moldura acompanha o painel que estiver aberto, sem mexer no tamanho dele */
const M=document.createElement('div');M.id='mold185';document.body.appendChild(M);const SEM=new Set(['mPesca29','mPeixe127','mPensa165','mTv168','mVisual','abertura','tela31']);let raf=0,ult='';
const aberto=()=>{let r=null;for(const m of document.querySelectorAll('.modal:not(.hide)')){if(SEM.has(m.id))continue;const c=m.querySelector(':scope>.card.panel');if(c&&c.offsetParent!==null||c&&getComputedStyle(m).display!=='none')r=[m,c]}return r};
function passo(){raf=0;const a=aberto();if(!a){if(ult){M.style.display='none';ult=''}return}const r=a[1].getBoundingClientRect(),s=getComputedStyle(a[1]),k=[r.left,r.top,r.width,r.height].map(Math.round).join()+s.opacity+a[0].id;if(k!==ult){ult=k;const f=7;M.style.cssText=`display:${r.width>60?'block':'none'};left:${r.left-f}px;top:${r.top-f}px;width:${r.width+f*2}px;height:${r.height+f*2}px;opacity:${s.opacity};z-index:${(+getComputedStyle(a[0]).zIndex||10)}`;if(M.previousElementSibling!==a[0])a[0].after(M)}raf=requestAnimationFrame(passo)}
new MutationObserver(()=>{if(!raf)raf=requestAnimationFrame(passo)}).observe(document.body,{subtree:true,attributes:true,attributeFilter:['class'],childList:false});
/* ---------- mapa: o chão do jogo em miniatura, com árvores e casas no lugar certo ---------- */
const MP=new WeakMap(),Q=16;let VEZ=0;
function base(MA,W,H){const est=S.est+'|'+MA.g.length;let c=MP.get(MA);if(c&&c.est===est)return c;const nova=()=>{const q=document.createElement('canvas');q.width=W*Q;q.height=H*Q;return q};c={est,chao:nova(),cv:nova(),W,H,n:0,ok:false,visto:0};c.g=c.cv.getContext('2d');c.h=c.chao.getContext('2d');MP.set(MA,c);return c}
/* o chão é pintado em pedaços pequenos enquanto se joga; ao abrir o mapa já está pronto */
const PD=document.createElement('canvas');PD.width=PD.height=128;function avanca(c,MA,ms){const E=__c176.E,D=__c176.troca(MA),nx=Math.ceil(c.W/4),ny=Math.ceil(c.H/4),t0=performance.now();do{if(c.n>=nx*ny)break;const x=c.n%nx,y=c.n/nx|0,b=new Uint32Array(16384),k=new Uint32Array(4096);E.pinta(D.id,x*128,y*128,128,128,b,k);PD.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(b.buffer),128,128),0,0);c.h.imageSmoothingEnabled=true;c.h.drawImage(PD,x*64,y*64,64,64);c.n++}while(performance.now()-t0<ms);if(c.n>=nx*ny)c.ok=true}
const tam=MA=>[MA.W||(MA===VILA?VLW:MW),MA.H||(MA===VILA?VLH:MH)];
setInterval(()=>{try{if(!MAP||MAP.interior||MAP.mina||CENA||!window.__c176||!__c176.ok||!__c176.troca||performance.now()<9000)return;const c=base(MAP,...tam(MAP));if(!c.ok)avanca(c,MAP,1)}catch(e){}},80);
function enche(c,MA){c.g.globalCompositeOperation='copy';c.g.drawImage(c.chao,0,0);c.g.globalCompositeOperation='source-over';const g=c.g,L=[],O=MA.o,G=MA.g,e=S.est,pu=(b,f)=>L.push([b,f]),sp=(im,x,y)=>{if(!im||!im.width)return;const w=im.width/4,h=im.height/4;g.drawImage(im,x-w/2,y-h,w,h)},A=(k,a,b)=>{try{return a()}catch(x){return null}};
  for(let y=0;y<c.H;y++)for(let x=0;x<c.W;x++){const i=y*64+x,o=O[i],t=G[i],X=x*Q+8,Y=y*Q+16,h=HS(x,y);
    if(t==='z'||t==='s')pu(Y-8,()=>{g.fillStyle=t==='s'?'#b8ac98':h%2?'#5e5a68':'#6e6a78';g.fillRect(x*Q,y*Q,Q,Q);if(t==='s'){g.fillStyle='#7c7468';for(let q=3;q<16;q+=4)g.fillRect(x*Q+2,y*Q+q,12,1)}else{g.fillStyle='#8f8b98';g.fillRect(x*Q+(h%7),y*Q+5,7,4);g.fillRect(x*Q+((h>>3)%8),y*Q+11,6,3);if(!'zs'.includes(G[i-64]||'')){g.fillStyle=e===3?'#eef4fa':'#5a9a30';g.fillRect(x*Q,y*Q-1,Q,4)}}});
    else if(t==='n')pu(Y-9,()=>{g.fillStyle='#a87040';g.fillRect(x*Q,y*Q,Q,Q);g.fillStyle='#7a4c28';for(let q=0;q<16;q+=4)g.fillRect(x*Q,y*Q+q,Q,1)});
    else if(t==='t')pu(Y-9,()=>{g.fillStyle='#6a4022';g.fillRect(x*Q,y*Q,Q,Q);g.fillStyle='#4e2c14';for(let q=1;q<16;q+=5)g.fillRect(x*Q,y*Q+q,Q,2);if(MA.crops&&MA.crops[i]){g.fillStyle='#4a9a3a';g.beginPath();g.arc(X,Y-7,5,0,7);g.fill();g.fillStyle='#8cd05a';g.beginPath();g.arc(X-1.5,Y-8.5,2.4,0,7);g.fill()}});
    if(!o)continue;if(o==='T'||o==='F'||o==='G')pu(Y,()=>{const ar=A(0,()=>arauc(x,y,o));sp(ar?A(0,()=>arauca162(1,e===3)):A(0,()=>arv33(h%6,e,o==='F')),X,Y+2)});
    else if(o==='C')pu(Y,()=>sp(__n177.pinta('palmas',h%3,3,[],[],''),X,Y+1));else if('BPN'.includes(o))pu(Y,()=>{g.fillStyle='#1c4a1e';g.beginPath();g.arc(X,Y-6,6,0,7);g.fill();g.fillStyle='#4ea432';g.beginPath();g.arc(X-1,Y-7.5,4.4,0,7);g.fill()});
    else if('RO'.includes(o))pu(Y,()=>sp(__n177.capim('pedra_p',h%4,4),X,Y));else if(o==='f')pu(Y,()=>{g.fillStyle='#7a4a24';g.fillRect(x*Q,Y-9,Q,2);g.fillRect(x*Q,Y-5,Q,2);g.fillStyle='#b87c44';g.fillRect(X-1,Y-12,3,11)});else if(o==='L')pu(Y,()=>sp(ART.lamp0,X,Y))}
  const at={gal:()=>ART.coop2,curral:()=>SPR_CURRAL,estabulo:()=>SPR_EST,fonte:()=>ART.fountain,casa_jaco:()=>ART.cabana_jaco0,casa_iris:()=>ART.base_iris0,casa_ana:()=>ART.base_ana0,coreto:()=>SPR_CORETO,caixa:()=>ART.quitanda,casa:()=>S.casa.nivel>=2?__f180.SP[(S.casa.nivel>=3?'casa3':'casa2')+'0'+(e===3)]:ART.house0};
  for(const b of(MA===S?BUILD:MA.build)||[]){if(!b.w||b.id.startsWith('placa'))continue;const im=A(0,()=>at[b.id]?at[b.id]():ART[b.spr]||ART[b.spr+'0']||ART[b.id+'0']||ART[b.id]);const Y=(b.y+b.h)*Q;if(im&&im.width)pu(Y+1,()=>sp(im,(b.x+b.w/2)*Q,Y+2));else if(b.w>=3&&!/^d3_/.test(b.id))pu(Y,()=>{g.fillStyle='#8a5a32';g.fillRect(b.x*Q,b.y*Q,b.w*Q,b.h*Q);g.fillStyle='#c0502c';g.fillRect(b.x*Q-1,b.y*Q-6,b.w*Q+2,b.h*Q*.55);g.strokeStyle='#2a1408';g.strokeRect(b.x*Q+.5,b.y*Q+.5,b.w*Q-1,b.h*Q-1)})}
  L.sort((a,b)=>a[0]-b[0]);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';for(const[,f]of L)try{f()}catch(x){}}
window.mapa185=(g,MA,ox,oy,k,W,H)=>{try{if(!window.__c176||!__c176.ok||!__c176.troca)return 0;const c=base(MA,W,H);if(!c.ok){avanca(c,MA,70);if(!c.ok)return 0}const n=performance.now();if(n-c.visto>1500)enche(c,MA);c.visto=n;g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.fillStyle='#0c1a10';g.fillRect(ox-3,oy-3,W*k+6,H*k+6);g.drawImage(c.cv,ox,oy,W*k,H*k);return 1}catch(e){return 0}}}
