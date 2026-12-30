/* ===== v156 · NATUREZA 177: árvores, araucárias, coqueiros, pedras, tocos, capim, juncos e paredões refeitos =====
   Pintadas à parte, no mesmo capricho das cavernas. A cor da folha e do capim entra aqui, conforme a estação e o mapa. */
{const IM={},ESP=[],nomes=['arv0','arv1','arv2','nua0','nua1','nua2','arauc0','arauc1','arauc2','arauc3','palmas','ipe','laranja','moitas','rocha','pedra_p','pedra_g','toco_p','toco_g','mato','tufo','junco','taboa','seca','samambaia','bromelia','tronco','paredao2','paredao1','canto2','canto1','escada2','escada1','deck','queda'];
for(const k of nomes){const i=new Image();i.onload=()=>{IM[k]=i;for(const f of ESP)f(k)};i.src='icones/mundo/'+k+'.webp'}
const FO=['#020103','#020113','#020123','#020133','#020143','#020153','#020163'],AR_=['#020200','#020201','#020202','#020203','#020204','#020205','#020207'],MC=['#010203','#010213','#010223','#010233','#010243','#010253','#010263','#010273'],rgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
/* recorta o quadro q da folha, troca as cores marcadas e devolve pronto (4 pontos por unidade, como o resto do jogo) */
/* neve assentada em cima do que estiver no alto de cada coluna */
function neva(c,ate){const w=c.width/2,h=c.height/2,g=c.getContext('2d',{willReadFrequently:true}),d=g.getImageData(0,0,c.width,c.height).data,op=(x,y)=>y>=0&&y<h&&d[(y*2*c.width+x*2)*4+3]>200,L=Math.round(h*(ate||.75));for(let x=0;x<w;x++){let n=0;for(let y=0;y<L&&n<3;y++)if(op(x,y)&&!op(x,y-1)){let r=0;while(r<14&&op(x,y+r))r++;if(r<4)continue;n++;const e=Math.min(r-2,(n===1?4:3)+((hh33(x>>2,y>>3)%3))-(hh33(x,7)%2));for(let j=0;j<e;j++){g.fillStyle=j===e-1?'#b4c8dc':j===e-2?'#dce8f2':'#fbfdff';g.fillRect(x*2,(y+j)*2,2,2)}y+=r}}return c}
window.neva177=neva;const PR=new Map();function pinta(k,q,n,de,pa,chave,extra){const id=k+q+'|'+chave+(S&&S.est===3?'*':'');let c=PR.get(id);if(c)return c;const i=IM[k];if(!i)return null;const w=i.width/n,h=i.height,a=document.createElement('canvas');a.width=w;a.height=h;const g=a.getContext('2d',{willReadFrequently:true});g.drawImage(i,q*w,0,w,h,0,0,w,h);const D=g.getImageData(0,0,w,h),d=D.data,M=new Map();de.forEach((x,j)=>{const r=rgb(x);M.set(r[0]<<16|r[1]<<8|r[2],typeof pa[j]==='string'?rgb(pa[j]):pa[j])});
  for(let p=0;p<d.length;p+=4){if(!d[p+3]||d[p]>3)continue;const v=d[p]<<16|d[p+1]<<8|d[p+2],r=M.get(v);if(r){d[p]=r[0];d[p+1]=r[1];d[p+2]=r[2]}}if(extra)extra(d,w,h,M);g.putImageData(D,0,0);
  c=document.createElement('canvas');c.width=w*2;c.height=h*2;const G=c.getContext('2d');G.imageSmoothingEnabled=false;G.drawImage(a,0,0,w*2,h*2);if(S&&S.est===3&&/^(rocha|pedra|toco|tronco|moita|seca|laranja|palma)/.test(k))neva(c);FEITO162.add(c);PR.set(id,c);return c}
const VERDE={0:['#17481c','#22641f','#33842a','#4ea432','#7ac844','#b6e664','#0b2611'],1:['#103a1c','#184f22','#256a2a','#388634','#58a63e','#8ccc54','#081f0f'],0.1:['#12402a','#1b5834','#277a3a','#3a9844','#5cba50','#94d86c','#08201a'],0.2:['#26501a','#346c1e','#4a9026','#6cb032','#98cc46','#ccea70','#12280c'],1.1:['#0e3222','#154828','#205e2e','#30783a','#4c9444','#78b856','#061c12'],1.2:['#1c421a','#28581e','#387426','#549032','#7cae42','#aed060','#0e220c'],l:['#642810','#923e14','#c05e18','#e28624','#f6aa36','#ffd668','#34120a'],v:['#54141a','#7e221e','#ae3222','#d4502e','#ee7a42','#fbae6c','#2c0a0e'],a:['#64460e','#927012','#bc9418','#deb626','#f2d248','#fdee90','#342406']};
const flori=C=>(d,w,h,M)=>{const a=rgb(VERDE[0][3]),b=rgb(VERDE[0][4]),c=rgb(VERDE[0][5]),F=C.map(rgb);for(let y=1;y<h-1;y++)for(let x=1;x<w-2;x++){const p=(y*w+x)*4,q=[a,b,c].some(z=>d[p]===z[0]&&d[p+1]===z[1]&&d[p+2]===z[2]);if(!q||hh33(x*7+3,y*11)%19)continue;const f=F[hh33(x,y)%2];for(const e of[0,4,w*4])if(d[p+e+3]){d[p+e]=f[0];d[p+e+1]=f[1];d[p+e+2]=f[2]}}};
/* ---------- árvore de folha larga ---------- */
{const _a=arv33;arv33=function(v,e,grande,peq){const t=peq?0:grande?2:1,q=v%4;let c;if(e===3)c=pinta('nua'+t,q,4,[],[],'n');else if(e===2)c=pinta('arv'+t,q,4,FO,VERDE['lva'[v%3]],'o'+v%3);else{const m=e+(v%3)/10,K=e===0&&v%4===2?VERDE[0]:VERDE[m]||VERDE[e];c=pinta('arv'+t,q,4,FO,K,e===0&&v%4===2?'f'+(v>>2):m,e===0&&v%4===2?flori(v>3?['#ffb8d4','#ffe4f0']:['#ffffff','#fff2c0']):null)}return c||_a.apply(this,arguments)}}
/* ---------- araucária ---------- */
const ARC=['#12402a','#1d5a36','#2e7a44','#429a52','#6cbc66','#a8e084','#0a2416'],ARN=['#1c3c34','#2c5a48','#4a7a62','#8caca0','#d4e4e8','#ffffff','#0c1e1a'];
{const _a=arauca162;arauca162=function(k,neve){const j=k>2?3:k>1.38?2:k>1.2?1:0,c=pinta('arauc'+j,0,1,AR_,neve?ARN:ARC,neve?'n':'v');if(!c)return _a.apply(this,arguments);c.pe162=2.5*[1.15,1.3,1.45,2.3][j];return c}}
/* ---------- figuras soltas: medida própria, sempre com o pé no ladrilho ---------- */
const pal=()=>{const e=S.est,M=MAP,p=M.pg61?M.pg61[e]:M.alto?PI2_ALTO[e]:PI33.grama[e];return[window.__c176.oito(p),(M.pg61?S.mapa:M.alto?'alto':'g')+e]};
const capim=(k,q,n)=>{const[p,c]=pal();return pinta(k,q,n,MC,p,c)};
const poe=(c,X,Y,dy,am,x,now)=>{if(!c)return false;const w=c.width/AR,h=c.height/AR;if(am)sway(c,X+8-w/2,Y+16-h+dy,Y+16,am,x,now,X+8);else D(c,X+8-w/2,Y+16-h+dy);return true};
/* copa grande não pode esconder porta de casa: na frente das portas fica moita baixa */
const PORTAS=new WeakMap();function baixa(M,x,y){let q=PORTAS.get(M);if(!q||q.n!==(M.build||[]).length){q=new Set();q.n=(M.build||[]).length;for(const b of M.build||[])if(b.w>=3&&b.h>=2&&b.w<=8)for(let j=0;j<=4;j++)for(let i=-1;i<=b.w;i++)q.add((b.y+b.h+j)*64+b.x+i);PORTAS.set(M,q)}return q.has(y*64+x)}
{const _m=arvMapa61;arvMapa61=function(o,x,y,X,Y,sh,now){if(!IM.moitas||!baixa(MAP,x,y))return _m.apply(this,arguments);return nat177('B',x,y,X,Y,sh,now)||_m.apply(this,arguments)}}
window.nat177=(o,x,y,X,Y,sh,now)=>{const h=HS(x,y),e=S.est;
  if(o==='C')return poe(IM.palmas&&pinta('palmas',h%3,3,[],[],''),X+sh,Y,4,.03,x*.8+y,now);
  if(o==='B'||o==='P')return poe(IM.moitas&&pinta('moitas',(o==='P'?2:0)+h%2,4,FO.concat(['#030101','#030111']),(e===3?['#5c7480','#7c94a0','#a4b8c4','#c8d6e0','#e8f0f6','#ffffff','#2c3c48']:e===2?VERDE['lva'[h%3]]:VERDE[e]).concat(e===1?['#d8283a','#ff9a8a']:e===2?['#7a2a8a','#d08ae8']:['#ff9ec4','#ffffff']),e+'_'+(e===2?h%3:0)),X,Y,2.5,.02,x*1.3,now);
  if(o==='W')return e<3&&poe(capim('mato',h%4,4),X+sh,Y,1,.07,x+y,now);
  if(o==='N')return poe(IM.samambaia&&pinta('samambaia',0,1,[],[],''),X+sh,Y,3,.03,x*.9+y,now);
  if(o==='M')return poe(capim('tronco',0,1),X+sh,Y,4,0);
  if(o==='I')return poe(IM.bromelia&&pinta('bromelia',h%3,3,[],[],''),X,Y,3,.03,x+y*.7,now);
  if(o==='F'&&MAP.serra)return poe(capim('rocha',h%4,4),X,Y,4,0);return false};
{const _d=desenhaObj68;desenhaObj68=function(spr,o,X,Y,x,y){const h=HS(x,y);if(o==='R'){const c=capim('pedra_p',(x*7+y*13)%4,4);if(c){poe(c,X,Y,3,0);return}}else if(o==='O'){const d=duplo68(x,y),c=d?capim('pedra_g',h%3,3):capim('pedra_p',(h+1)%4,4);if(c){poe(c,X+(d?8:0),Y,d?5:3,0);return}}else if(o==='u'){const d=duplo68(x,y),c=capim(d?'toco_g':'toco_p',h%2,2);if(c){poe(c,X+(d?8:0),Y,d?6:4,0);return}}return _d.apply(this,arguments)}}
{const _s=seca61;seca61=function(v){return IM.seca&&S.est<3?capim('seca',v%4,4):_s.apply(this,arguments)}}{const _t=taboa61;taboa61=function(v,e){return IM.taboa&&e<3?capim('taboa',v%4,4):_t.apply(this,arguments)}}{const _r=rocha61;rocha61=function(v,e){return capim('rocha',v%4,4)||_r.apply(this,arguments)}}
/* tufos e juncos usam a imagem guardada em ART: troca conforme o mapa */
let TU='';function tufos(){if(!IM.tufo||!IM.junco||!ART.ready)return;const e=S.est,[,c]=pal(),k=c+PR.size;if(TU===c&&ART['tuft'+e]===TUF)return;TU=c;if(e<3){const o=document.createElement('canvas');o.width=o.height=0;TUF=ART['tuft'+e]=capim('tufo',2,6);ART.reed=capim('junco',0,2)}}let TUF=null;
window.tufo177=h=>S.est<3&&IM.tufo?capim('tufo',h%6,6):null;
/* árvores de enfeite da vila */
function vila(){for(const e of[0,1]){if(IM.ipe){const c=e?pinta('ipe',0,1,[],[],''):null;if(c&&ART.v3_ipe1!==c)ART.v3_ipe1=c}if(IM.arv1&&ART.v3_ipe0!==(IPV||0))ART.v3_ipe0=IPV=arv33(1,1,false,false);if(IM.laranja){ART.v3_laranja1=pinta('laranja',0,1,FO,VERDE[1],1);ART.v3_laranja0=arv33(2,0,false,true)}}}let IPV=null;
setInterval(()=>{try{if(ART.ready&&S){vila();if(MAP&&!MAP.interior&&!MAP.mina)tufos()}}catch(e){}},900);
/* ---------- paredões e escadas: pedra de verdade, contínua de um ladrilho pro outro ---------- */
const parede=(M,x,y)=>{if(x<0||y<0||x>=(M.W||MW)||y>=(M.H||MH))return 0;const g=M.g[idx(x,y)];return g==='z'?1:g==='s'?2:0};
window.falesia177=(x,y,X,Y,g)=>{const M=MAP;if(!IM.paredao2||!IM.paredao1||!IM.escada2||!IM.escada1||!IM.canto2||!IM.canto1||!window.__c176.ok)return false;const cima=!!parede(M,x,y-1),dois=cima||!!parede(M,x,y+1),t=dois?2:1,e=S.est,[p,ch]=pal(),oy=Y-5-(cima?16:0),fx=(k,q,n)=>pinta(k,q,n,MC,p,ch);
  const parte=(c,sx,w,dx)=>{const H=c.height,y0=cima?84:0,y1=cima?H:dois?84:H;ctx.drawImage(c,sx*2,y0,w*2,y1-y0,dx,oy+y0/4,w/2,(y1-y0)/4);if(AGUA145){mctx.globalCompositeOperation='destination-out';mctx.drawImage(c,sx*2,y0,w*2,y1-y0,dx,oy+y0/4,w/2,(y1-y0)/4);mctx.globalCompositeOperation='source-over'}};
  const E=parede(M,x-1,y),R=parede(M,x+1,y);if(g==='s')parte(fx('escada'+t,E!==2&&R!==2?3:E!==2?1:R!==2?2:0,4),0,32,X);else parte(fx('paredao'+t,0,1),(x%12)*32,32,X);
  if(!E)parte(fx('canto'+t,0,2),0,40,X-9);if(!R)parte(fx('canto'+t,1,2),0,40,X+5);return true};
{let D0=null;setInterval(()=>{try{if(IM.deck&&ART.ready){if(!D0){D0=[0,1,2,3].map(k=>pinta('deck',k,4,[],[],''))}if(ART.deck!==D0[0])ART.deck=D0[0]}if(IM.queda&&ART.ready)for(let f=0;f<4;f++){const c=pinta('queda',f,4,[],[],'');if(ART['queda'+f]!==c)ART['queda'+f]=c}}catch(e){}},1100);window.deck177=(x,y)=>D0&&D0[(x*7+y*3)%4]}
window.__n177={IM,pinta,capim}}
