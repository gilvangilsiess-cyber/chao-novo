/* ===== v156 · FAZENDA 180: casa reformada, casarão, galinheiro, estábulo, curral e quintal repintados ===== */
{const IM={},SP={};for(const n of['casa20','casa21','casa30','casa31','galinheiro0','galinheiro1','estabulo0','estabulo1','curral0','curral1','quintal0','quintal1','quintal2','quintal3']){const i=new Image();i.onload=()=>{IM[n]=i;troca()};i.src='icones/mundo/f_'+n+'.webp'}
const LIM={casa2:.62,casa3:.43,galinheiro:.53,estabulo:.53,curral:.51};
function spr(n,q,fx,fy){const inv=S.est===3,k=n+q+inv;if(SP[k])return SP[k];const i=IM[n+q];if(!i)return null;const c=document.createElement('canvas');c.width=i.width*2;c.height=i.height*2;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(i,0,0,c.width,c.height);if(fx!=null){c.fx=fx/2;c.fy=fy/2}c.novo180=1;if(inv&&LIM[n]&&window.__k178)__k178.neve(c,n,LIM[n]);FEITO162.add(c);return SP[k]=c}
const lit=()=>S.min>=1080||S.min<330?1:0;
function troca(){if(!S)return;const l=lit();let c;if((c=spr('galinheiro',l,12,28))&&ART.coop2)ART.coop2=c;if(c=spr('estabulo',l,12,24))SPR_EST=c;if(c=spr('curral',l,12,20))SPR_CURRAL=c}
setInterval(()=>{try{troca()}catch(e){}},900);
const _dc=desenhaCasa137;desenhaCasa137=function(nivel){const g=nivel>=3,im=spr(g?'casa3':'casa2',lit());if(!im)return _dc.apply(this,arguments);const X=4*TS,Y=7*TS,w=im.width/AR,h=im.height/AR;ctx.drawImage(im,X-5,Y+4-h,w,h);
  const n=performance.now(),L=g?[[19,-113],[93.5,-113]]:[[91,-97]];for(const[dx,dy]of L)for(let k=0;k<5;k++){const a=(n/2600+k/5)%1;ctx.fillStyle=cA('rgba(226,226,234,',.5*Math.sin(Math.min(1,a*1.6)*Math.PI*.5)*(1-a));ctx.beginPath();ctx.arc(X+dx+a*9+Math.sin(n/600+k)*1.4,Y+dy-2-a*24,1.4+a*4,0,7);ctx.fill()}};
const _q=sprQuintal137;sprQuintal137=function(){return SP.q&&SP.qe===S.est?SP.q:(IM['quintal'+S.est]?(SP.qe=S.est,SP.q=recorta(IM['quintal'+S.est])):_q())};
/* o jogo desenha o quintal num quadro de 32×48: a figura nova tem folga, então entra na medida certa */
function recorta(i){const c=document.createElement('canvas');c.width=i.width*2;c.height=i.height*2;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(i,0,0,c.width,c.height);return c}
/* telhado remendado da casa velha: zinco, tábuas pregadas e telha faltando */
const _r=remendosTelhado;remendosTelhado=function(){const e=S.casa.etapa||0;if(e>=4)return;const x=5*TS,y=7*TS-80,R=(a,b,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x+a,y+b,w,h)};
  /* zinco ondulado */R(53,24.5,14,9,'#1a1416');for(let k=0;k<13;k+=2){R(53.5+k,25,1,8,'#9ab0bc');R(54.5+k,25,1,8,'#5e7684')}R(53.5,25,13,.5,'#dceaf0');R(57,30,3,2.5,'#a8623a');R(58,31.5,1.5,1.5,'#7a3c22');for(const a of[54.5,65])for(const b of[26,31.5])R(a,b,.5,.5,'#22282e');
  if(e<3){/* buraco com ripa aparecendo */R(17,29,9,5.5,'#1a0f0a');R(17.5,29.5,8,4.5,'#0c0706');R(17.5,31,8,1,'#8a5a32');R(21,29.5,1,4.5,'#6a4020')}
  if(e<2){ctx.save();ctx.translate(x+34,y+13);ctx.rotate(-.18);for(const[c,a,b,w,h]of[['#1a0f0a',-.5,-.5,13,4],['#c08a50',0,0,12,3],['#e8b880',0,0,12,.5],['#8a5a32',0,2.5,12,.5],['#e4e4e8',1,1,.5,.5],['#e4e4e8',10.5,1,.5,.5]]){ctx.fillStyle=c;ctx.fillRect(a,b,w,h)}ctx.restore()}};
window.__f180={troca,SP}}
