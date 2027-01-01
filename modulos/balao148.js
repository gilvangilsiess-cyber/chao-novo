/* ===== v148 · O BALÃO DO CAPITÃO VENTANIA: chega e parte pelo céu, pousa na vila às terças ===== */
const tx148=(pt,en)=>{try{window.I18N.en[pt]=en}catch(e){}try{if(DIC43&&!DIC43.has(pt)){DIC43.set(pt,en);CACHE43.clear();VAL43=null}}catch(e){}return pt};
const t148=s=>window.T43?T43(s):s;
const B4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
/* ---------- o envelope: esfera sombreada ponto a ponto, gomo por gomo ---------- */
const BALAO148=tela140(180,214,(g)=>{const W=180,H=214,cx=90,cy=88,R=86,fim=206,boca=17,im=g.createImageData(W,H),D_=im.data;
  const larg=y=>{if(y<cy)return Math.sqrt(Math.max(0,R*R-(cy-y)*(cy-y)));const u=(y-cy)/(fim-cy);return u>1?0:boca+(R-boca)*Math.pow(Math.cos(u*Math.PI/2),.82)};
  const CORES=[[196,44,52],[246,232,196],[30,124,130],[246,232,196]],OURO=[232,176,50],LINHA=[46,20,24];
  const put=(x,y,c)=>{const i=(y*W+x)*4;D_[i]=c[0];D_[i+1]=c[1];D_[i+2]=c[2];D_[i+3]=255};
  for(let y=0;y<H;y++){const w=larg(y+.5);if(w<=0)continue;for(let x=0;x<W;x++){const dx=x+.5-cx;if(Math.abs(dx)>w)continue;
    const s=dx/w,lon=Math.asin(s)/(Math.PI/2),gomo=(lon+1)*5,gi=Math.min(9,Math.floor(gomo)),f=gomo-gi;let cor=CORES[gi%4];
    const zz=Math.abs(((lon*9+20)%2)-1),faixa=y-(104+zz*11-s*s*9);
    if(faixa>-7&&faixa<9)cor=faixa>-4&&faixa<5?OURO:[96,34,40];if(y<20+s*s*16)cor=OURO;if(y>fim-12)cor=[120,66,40];
    const ny=(y-cy)/(y<cy?R:(fim-cy)*1.25),nz=Math.sqrt(Math.max(0,1-s*s*.96-ny*ny*.5));let luz=-s*.52-ny*.42+nz*.66;
    luz+=Math.sin(f*Math.PI)*.13-.06;let n=.56+luz*.55;n=Math.round(n*9+(B4[(y&3)*4+(x&3)]/16-.5))/9;n=Math.max(.34,Math.min(1.3,n));
    let c=cor.map((v,k)=>n<=1?v*n+[28,8,44][k]*(1-n)*.6:v+(255-v)*(n-1)*1.4);
    if(f<.07&&y>22)c=c.map(v=>v*.66);if(Math.abs(dx)>w-2.2||y<cy-R+2.5)c=LINHA;put(x,y,c.map(v=>Math.max(0,Math.min(255,v|0))))}}
  g.putImageData(im,0,0);
  const P=(x,y,a,b,k)=>{g.fillStyle=k;g.fillRect(x,y,a,b)},D2=(x,y,rx,ry,k)=>disco140(P,x,y,rx,ry,k);
  /* brasão: ramo de oliveira num medalhão */D2(72,70,25,25,'#2e1418');D2(72,70,22,22,'#e8b032');D2(72,70,18,18,'#fdf2d0');for(let k=0;k<16;k++)P(62+k,84-k*1.7,2,3,'#6a4a20');
  for(const[x,y,s]of[[64,76,1],[75,75,-1],[67,68,1],[79,66,-1],[71,60,1],[80,58,-1]]){D2(x,y,6,3,'#2e5a24');D2(x-s,y-1,4,2,'#6aa83a')}D2(70,73,3,3,'#3a1a4a');D2(76,62,2.5,2.5,'#3a1a4a');
  /* remendos costurados, de tanta aventura */for(const[x,y,a,b,k]of[[118,48,20,17,'#d8782c'],[34,132,17,19,'#4a8a3a'],[126,128,15,13,'#8a5ac0']]){P(x-1,y-1,a+2,b+2,'#2e1418');P(x,y,a,b,k);P(x,y,a,3,'rgba(255,255,255,.3)');for(let i=1;i<a;i+=4){P(x+i,y+2,2,1,'#fff4d0');P(x+i,y+b-3,2,1,'#fff4d0')}for(let i=4;i<b-3;i+=4){P(x+2,y+i,1,2,'#fff4d0');P(x+a-3,y+i,1,2,'#fff4d0')}}
  /* brilho */g.globalAlpha=.5;D2(52,36,13,8,'#ffffff');D2(68,24,5,3,'#ffffff');g.globalAlpha=1});
const CESTO148=tela140(68,52,(g,R)=>{R(6,8,56,42,'#2a1608');for(let y=10;y<48;y+=4)for(let x=8;x<60;x+=8){const o=((y/4)|0)%2?4:0;R(x+o,y,Math.min(7,60-x-o),3,x+o<18?'#d8a858':x+o>46?'#8a5a28':'#b8843c');R(x+o,y,Math.min(7,60-x-o),1,'#f0cc80')}
  for(let x=14;x<60;x+=16)R(x,10,2,38,'#6a421c');R(2,2,64,10,'#2a1608');R(4,4,60,6,'#8a3a24');R(4,4,60,2,'#c8603c');for(let x=8;x<64;x+=8){R(x,6,3,3,'#f0c858')}R(10,48,48,4,'#2a1608')});
const SACO148=tela140(14,20,(g,R)=>{R(6,0,2,5,'#4a2e14');disco140(R,7,13,6,6.5,'#2a1a0c');disco140(R,7,13,5,5.5,'#c8a468');disco140(R,5,11,2,2,'#e8cc94');R(3,6,8,3,'#8a6a3a')});
function capitao148(q){const k='cap'+q;if(AR140.cache[k])return AR140.cache[k];const c=tela140(48,68,(g,R)=>{
  R(14,50,8,14,'#4a3624');R(26,50,8,14,'#4a3624');R(12,62,11,5,'#1e120a');R(25,62,11,5,'#1e120a');
  for(let y=30;y<56;y++){const w=11+(y-30)*.14;R(23-w,y,w*2,1,'#2a1a12');R(24-w,y,w*2-2,1,'#8a5a30');R(24-w,y,4,1,'#b07a44')}R(22,32,3,24,'#4a2e18');for(let y=36;y<52;y+=6){R(19,y,2,2,'#ffd860');R(26,y,2,2,'#ffd860')}R(12,46,23,3,'#2a1a10');R(21,45,6,5,'#e8b032');
  if(q){R(34,20,6,16,'#8a5a30');R(q===1?35:39,12,7,9,'#efc39a');R(q===1?35:39,12,7,2,'#ffe0bc')}else{R(34,33,6,17,'#7a4e28');R(34,49,6,5,'#efc39a')}R(7,33,6,17,'#8a5a30');R(7,49,6,5,'#efc39a');
  disco140(R,23,20,11,11,'#2a1608');disco140(R,23,21,9,9,'#efc39a');R(31,20,3,5,'#d8a074');R(11,20,3,5,'#d8a074');
  disco140(R,23,12,11.5,8,'#2a1608');disco140(R,23,12,10,6.6,'#7a4424');R(12,13,23,4,'#7a4424');R(11,15,4,13,'#6a3a1e');R(32,15,4,13,'#6a3a1e');R(14,8,8,2,'#a86a3c');
  R(12,11,22,3,'#2a1608');for(const x of[17,29]){disco140(R,x,12,5,4,'#2a1608');disco140(R,x,12,3.6,2.8,'#8adcf0');R(x-2,10,2,2,'#ffffff')}
  R(18,20,3,3,'#1a1010');R(27,20,3,3,'#1a1010');R(18,20,1,1,'#fff');R(27,20,1,1,'#fff');R(16,17,6,2,'#c85a18');R(26,17,6,2,'#c85a18');disco140(R,23.5,23.5,3,2.6,'#e89a7a');
  for(const s of[-1,1]){for(let k=0;k<12;k++){const x=23+s*k*1.25,y=26+Math.sin(k*.33)*3-(k>8?(k-8)*1.6:0),w=k<7?5-k*.3:2.4;R(x-1.5,y,3,w,'#e8701c');R(x-1.5,y,3,1,'#ffa040')}}R(21,29,5,2,'#7a2a1a');R(22,29,3,1,'#fff');
  R(13,30,21,5,'#c82838');R(13,30,21,2,'#f04c58');R(30,34,5,6,'#a81c2c')});nitido(c);return AR140.cache[k]=c}
/* ---------- onde e quando ---------- */
const PISTA148=()=>{const L=LUGAR145.trem;return[(L.x+L.w/2)*TS,(L.y+L.h)*TS-4]};
const quer148=()=>!!(S&&projOk('trem')&&dSem()===1&&S.min>=600&&S.min<960);
const BL148={f:'fora',t:0,dia:0,poeira:0,x:0,y:0,h:0,s:1};const DUR148=20000;
const fora148=()=>!MAP.interior&&!MAP.mina;
function ruido148(dur,freq,vol){if(!SOM)return;try{ac52();if(!AC)return;const n=AC.sampleRate*dur|0,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++){const q=i/n;d[i]=(Math.random()*2-1)*Math.min(1,q*9)*(1-q)}
  const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=freq;f.Q.value=.7;g.gain.value=vol;s.connect(f).connect(g).connect(AC.destination);s.start()}catch(e){}}
function buzina148(){if(!SOM)return;try{ac52();const T=AC.currentTime;for(const[f,d]of[[392,0],[523,.22],[659,.44],[523,.7]]){const o=AC.createOscillator(),g=AC.createGain();o.type='sawtooth';o.frequency.value=f;g.gain.setValueAtTime(.0001,T+d);g.gain.exponentialRampToValueAtTime(.05,T+d+.04);g.gain.exponentialRampToValueAtTime(.0001,T+d+.24);o.connect(g).connect(AC.destination);o.start(T+d);o.stop(T+d+.3)}}catch(e){}}
let CHAMA148=0;
function passo148(){const ag=performance.now(),dt=Math.min(250,ag-(BL148.ant||ag));BL148.ant=ag;const d=diaAbs(),q=quer148();if(BL148.dia!==d){BL148.dia=d;BL148.f='fora';BL148.t=0}
  if(BL148.f==='fora'&&q){if(S.min<630){BL148.f='vindo';BL148.t=0;buzina148();toast(tx148('Olhe para o céu: o balão do Capitão Ventania está chegando!','Look up: Captain Windbag\'s balloon is coming!'))}else BL148.f='pousado'}
  else if(BL148.f==='pousado'&&!q&&!RIDE148){BL148.f='indo';BL148.t=0;buzina148();toast(tx148('O balão está indo embora. Olhe para o céu!','The balloon is leaving. Look up!'))}
  if(BL148.f==='vindo'||BL148.f==='indo'){BL148.t+=dt;if(BL148.t>=DUR148){if(BL148.f==='vindo'){BL148.f='pousado';BL148.poeira=performance.now();ruido148(.5,180,.25);if(MAP===VILA)toast(tx148('Pousou! Toque no balão para falar com o Capitão.','Touchdown! Tap the balloon to talk to the Captain.'))}else BL148.f='fora';BL148.t=0}}
  CHAMA148-=dt;if(CHAMA148<=0&&BL148.f!=='fora'){const voa=BL148.f!=='pousado';CHAMA148=voa?1600+Math.random()*900:6000+Math.random()*5000;BL148.sopro=performance.now();if(fora148()&&(voa||MAP===VILA&&Math.hypot(S.px-PISTA148()[0],S.py-PISTA148()[1])<200))ruido148(.8,520,voa?.12:.07)}}
const suave=u=>u*u*(3-2*u);
/* posição do cesto: primeiro cruza o céu na frente do jogador, depois desce na pista (a partida é o mesmo caminho ao contrário) */
function lugar148(){const[px,py]=PISTA148(),vila=MAP===VILA;if(BL148.f==='pousado')return{x:px,y:py,h:0,s:1};
  let u=BL148.t/DUR148;const indo=BL148.f==='indo';if(indo)u=1-u;const lado=indo?-1:1;
  const ceu=k=>({x:camX+VW/2+lado*(VW*.72-k*VW*.86),y:camY+VH*.78+Math.sin(k*5)*6,s:.3+.55*k});
  if(!vila){const c=ceu(u);return{x:camX+VW/2+lado*VW*(.72-u*1.44),y:camY+VH*.66+Math.sin(u*7)*7,h:0,s:.34+.32*(indo?u:u),longe:true}}
  if(u<.5){const c=ceu(u/.5);return{x:c.x,y:c.y,h:0,s:c.s,longe:true}}
  const k=suave((u-.5)/.5),c=ceu(1),ax=c.x+(px-c.x)*suave(Math.min(1,k*1.25)),h=(1-k)*95,ay=c.y+(py-c.y)*Math.min(1,k*1.15);
  return{x:ax+Math.sin(k*9)*(1-k)*9,y:ay,h:h*(1-k*.2),s:c.s+(1-c.s)*k,longe:k<.55}}
/* ---------- o desenho ---------- */
function balao148(now,x,y,s,h,parado,semPiloto){const bal=parado?Math.sin(now/1300)*.8:Math.sin(now/700)*2.2,tom=parado?Math.sin(now/1700)*.012:Math.sin(now/900)*.05,by=y-h+(h>2||!parado?Math.sin(now/520)*1.6:0),sopro=now-(BL148.sopro||0)<900;
  ctx.save();ctx.translate(x,by);ctx.scale(s,s);
  const bocaY=-42,topo=-42-103;
  /* cordas */ctx.strokeStyle='#3a2410';ctx.lineWidth=.8;for(const[a,b]of[[-16,-9],[-6,-5],[6,5],[16,9]]){ctx.beginPath();ctx.moveTo(a,-24);ctx.lineTo(b+bal,bocaY-2);ctx.stroke()}
  /* capitão */if(!semPiloto){const acena=((now/2600|0)%3===0)||!parado,im=capitao148(acena?1+((now/220|0)%2):0);ctx.drawImage(im,-12,-44+(parado?Math.sin(now/600)*.5:0),24,34);
    const v=Math.sin(now/150),lx=parado?1:-1;ctx.fillStyle='#c82838';ctx.beginPath();ctx.moveTo(4*lx,-28);ctx.lineTo(17*lx,-30+v*2.5);ctx.lineTo(15*lx,-25+v*3.5);ctx.lineTo(4*lx,-25);ctx.fill()}
  /* queimador e chama */ctx.fillStyle='#4a4a54';ctx.fillRect(-4,-39,8,3);const alt=sopro?13:5+Math.sin(now/80)*1.2;
  for(const[w,a,cor]of[[3.6,1,'#ff7a1a'],[2.4,.75,'#ffc830'],[1.2,.5,'#fff6c0']]){ctx.fillStyle=cor;ctx.beginPath();ctx.moveTo(-w,-39);ctx.quadraticCurveTo(-w*.8,-39-alt*a*.7,Math.sin(now/55)*.8,-39-alt*a-1);ctx.quadraticCurveTo(w*.8,-39-alt*a*.7,w,-39);ctx.fill()}
  /* envelope */ctx.save();ctx.translate(bal,bocaY);ctx.rotate(tom);const esc=1+Math.sin(now/900)*.006;ctx.drawImage(BALAO148,-45*esc,-103,90*esc,107);
    if(sopro){ctx.globalAlpha=.22*(1-(now-BL148.sopro)/900);ctx.fillStyle='#ffc860';ctx.beginPath();ctx.ellipse(0,-20,26,24,0,0,7);ctx.fill();ctx.globalAlpha=1}
    /* bandeirolas e flâmula */ctx.strokeStyle='#4a2e14';ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(-37,-37);ctx.quadraticCurveTo(0,-20,37,-37);ctx.stroke();
    for(let i=1;i<9;i++){const t=i/9,u=1-t,fx=u*u*-37+t*t*37,fy=u*u*-37+2*u*t*-20+t*t*-37,w=Math.sin(now/260+i)*1.4;ctx.fillStyle=['#f2c838','#4aa0d8','#e8483c','#62b858'][i%4];ctx.beginPath();ctx.moveTo(fx-2.6,fy);ctx.lineTo(fx+2.6,fy);ctx.lineTo(fx+w,fy+6);ctx.fill()}
    ctx.fillStyle='#4a2e14';ctx.fillRect(-.5,-112,1,10);ctx.fillStyle='#f2c838';const v=Math.sin(now/180);ctx.beginPath();ctx.moveTo(.5,-112);ctx.quadraticCurveTo(8,-113+v*2,17,-109+v*3);ctx.quadraticCurveTo(8,-107+v*2,.5,-106);ctx.fill();ctx.restore();
  /* cesto e sacos */ctx.drawImage(CESTO148,-17,-25,34,26);for(const[sx,f]of[[-19,0],[-13,1.7],[13,3.1],[19,4.4]]){ctx.drawImage(SACO148,sx-3.5+Math.sin(now/480+f)*(parado?.4:1.6),-18+Math.abs(sx%3),7,10)}
  ctx.fillStyle='#e8b032';ctx.fillRect(9,-17,4,5);ctx.fillStyle='#fff0a0';ctx.fillRect(10,-16,2,3);
  ctx.restore();
  if(sopro&&(S.min>=1080||S.min<390)){ectx.fillStyle='rgba(255,180,70,.6)';ectx.beginPath();ectx.arc(x,by-42*s,14*s,0,7);ectx.fill()}}
function pista148(now,bx,by){const[px,py]=PISTA148();ctx.fillStyle='rgba(20,30,15,.3)';ctx.beginPath();ctx.ellipse(px,py-10,31,15,0,0,7);ctx.fill();
  for(const[r,c]of[[29,'#5a3a1e'],[27,'#c8985a'],[20,'#a87a40'],[18,'#d8ac6c']]){ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(px,py-11,r,r*.48,0,0,7);ctx.fill()}
  ctx.fillStyle='#8a2a2a';for(let a=0;a<8;a++){const q=a*Math.PI/4;ctx.fillRect(px+Math.cos(q)*23-2,py-11+Math.sin(q)*11-1,4,2)}
  for(const[dx,dy]of[[-28,-22],[28,-22],[-30,0],[30,0]]){ctx.fillStyle='#4a2e14';ctx.fillRect(px+dx-1,py+dy-14,2,15);const v=Math.sin(now/300+dx);ctx.fillStyle=dx<0?'#e8483c':'#f2c838';ctx.beginPath();ctx.moveTo(px+dx+1,py+dy-14);ctx.lineTo(px+dx+11,py+dy-11+v*1.5);ctx.lineTo(px+dx+1,py+dy-8);ctx.fill()}}
function ancora148(x,y){ctx.strokeStyle='#4a3418';ctx.lineWidth=.8;for(const d of[-1,1]){ctx.beginPath();ctx.moveTo(x+d*15,y-12);ctx.quadraticCurveTo(x+d*24,y-4,x+d*29,y+2);ctx.stroke();ctx.fillStyle='#3a3a44';ctx.fillRect(x+d*29-2,y+1,4,3)}}
function desenha148(list,now){if(!fora148())return;const vila=MAP===VILA;if(BL148.f==='fora'||(!vila&&BL148.f==='pousado'))return;const p=lugar148(),parado=BL148.f==='pousado';
  if(vila&&!p.longe){const[,py]=PISTA148(),k=Math.max(.35,1-p.h/130);list.push({b:py-30,d:()=>{ctx.fillStyle=cA('rgba(10,20,10,',.32*k);ctx.beginPath();ctx.ellipse(p.x,(p.h?p.y:py)-3,26*k*p.s,9*k*p.s,0,0,7);ctx.fill()}})}
  list.push({b:parado?p.y+TS*1.5:1e6+5,d:()=>{balao148(now,p.x,p.y,p.s,p.h,parado);if(parado){ancora148(p.x,p.y);const q=(now-BL148.poeira)/900;if(q>=0&&q<1){ctx.fillStyle=cA('rgba(225,205,160,',.75*(1-q));for(let i=0;i<14;i++){const a=i/14*6.283;ctx.beginPath();ctx.arc(p.x+Math.cos(a)*(14+q*34),p.y-4+Math.sin(a)*(5+q*13),3+q*4,0,7);ctx.fill()}}}}})}
desenha145.trem=(now,bx,by)=>pista148(now,bx,by);
{const _dc=desenharColeta;desenharColeta=function(now,list){const r=_dc.apply(this,arguments);try{RIDE148?vista148(list,now):desenha148(list,now)}catch(e){avisoFalha('balao148: '+e.message)}return r}}
{const _u=update;update=function(dt){_u.apply(this,arguments);try{if(S&&S.nomeFazenda){passo148();passeio148()}}catch(e){avisoFalha('balao148p: '+e.message)}}}
/* ---------- o passeio: a vila vista lá de cima ---------- */
let RIDE148=null;
const ROTA148=[[56,20],[40,19],[24,17],[10,15],[14,31],[34,32],[44,21],[56,20]];
const LEG148=[[tx148('Segure firme! Se cair, não volta para buscar o chapéu.','Hold tight! If you fall, I am not going back for your hat.'),0],[tx148('Olha a praça! Dali de baixo ninguém vê que a fonte é torta.','Behold the square! From down there nobody sees the fountain is crooked.'),5000],
  [tx148('Uma vez dei a volta ao mundo. Voltei porque esqueci o fogão aceso.','I once flew around the world. Came back because I left the stove on.'),11000],[tx148('Daqui de cima, todo problema é do tamanho de um feijão.','From up here, every problem is the size of a bean.'),17000],[tx148('Pousando! Essa é a parte que eu ainda estou aprendendo.','Landing! This is the part I am still learning.'),22500]];
const DURR=27000;
function voar148(){RIDE148={t:0,x:S.px,y:S.py,z:ZOOMT,leg:-1};P.target=null;P.path=null;busy=DURR+300;document.body.classList.add('cine');zoomPara(ZMAX,false);ruido148(2,460,.2)}
function passeio148(){const R=RIDE148;if(!R)return;const ag=performance.now();R.t+=Math.min(250,ag-(R.ant||ag));R.ant=ag;P.target=null;P.path=null;S.px=R.x;S.py=R.y;if(MAP!==VILA||R.t>=DURR){RIDE148=null;busy=0;document.body.classList.remove('cine');zoomPara(R.z,false);snapCam=true;$('leg148').style.display='none';BL148.poeira=performance.now();return}
  let k=-1;for(let i=0;i<LEG148.length;i++)if(R.t>=LEG148[i][1])k=i;if(k!==R.leg){R.leg=k;const e=$('leg148');e.textContent=t148(LEG148[k][0]);e.style.display='block';ruido148(.9,520,.1)}}
document.body.insertAdjacentHTML('beforeend','<div id="leg148" style="display:none;position:fixed;left:50%;bottom:6%;transform:translateX(-50%);width:min(640px,88vw);background:rgba(20,14,8,.86);color:#fff4d8;border:2px solid #e8b032;border-radius:12px;padding:10px 14px;text-align:center;font:600 15px Fira,sans-serif;z-index:60"></div>');
function ponto148(){const u=suave(Math.min(1,RIDE148.t/DURR))*(ROTA148.length-1),i=Math.min(ROTA148.length-2,u|0),f=u-i,a=ROTA148[i],b=ROTA148[i+1];return[(a[0]+(b[0]-a[0])*f)*TS,(a[1]+(b[1]-a[1])*f)*TS]}
{const _dw=drawWorld2;drawWorld2=function(now,dt){if(!RIDE148)return _dw.apply(this,arguments);const x=S.px,y=S.py,p=ponto148();S.px=p[0];S.py=p[1];if(RIDE148.t<60)snapCam=true;try{return _dw.apply(this,arguments)}finally{S.px=x;S.py=y}}}
{const _dd=drawDoll;drawDoll=function(id){if(RIDE148&&id==='eu')return;return _dd.apply(this,arguments)}}
function vista148(list,now){list.push({b:1e6+9,d:()=>{const sobe=Math.min(1,RIDE148.t/3000,(DURR-RIDE148.t)/3000),cx=camX+VW/2;
  for(let i=0;i<7;i++){const w=VW+160,x=camX+((i*97-now*(.012+i%3*.006))%w+w)%w-80,y=camY+((i*61)%100)/100*VH;ctx.globalAlpha=.42*sobe;ctx.fillStyle='#ffffff';for(const[dx,dy,r]of[[0,0,13],[14,3,10],[-15,4,9],[5,-6,9]]){ctx.beginPath();ctx.ellipse(x+dx,y+dy,r*1.4,r*.7,0,0,7);ctx.fill()}ctx.globalAlpha=1}
  const s=Math.min(1.25,VH/150);balao148(now,cx-VW*.27,camY+VH*(1.3-.34*sobe),s*.85,0,false)}})}
/* ---------- o Capitão: conversa, comércio e histórias ---------- */
const NOME148=()=>t148(tx148('Capitão Ventania','Captain Windbag'));
const F148=(q,pt,en)=>({q,f:tx148(pt,en)});
const R148=()=>S.r148||(S.r148={visto:0,raro:0,hist:0});
const RARO148=[['cristal',2],['ouro',2],['mel',3],['queijo',2],['gema',1]];
const HIST148=[['Pousei uma vez numa nuvem tão fofa que dormi três dias. Acordei em Minas, devendo pão de queijo.','I once landed on a cloud so soft I slept three days. Woke up far away, owing someone a cheese bread.'],
  ['Um urubu quis ser meu copiloto. Demiti. Ele só sabia dar voltas.','A vulture wanted to be my co-pilot. I let him go. All he did was fly in circles.'],
  ['Meu bigode já me salvou duas vezes. Ele segura em galho.','My moustache has saved my life twice. It catches on branches.'],
  ['Dizem que eu exagero. Mentira: eu exagero muito mais do que dizem.','People say I exaggerate. False: I exaggerate far more than they say.'],
  ['Certa noite dei carona a um senhor de chapéu. No meio do caminho ele agradeceu e desceu. Estávamos a mil metros.','One night I gave a ride to a man in a hat. Halfway there he thanked me and stepped out. We were a mile up.']];
function falar148(){const R=R148();R.hist=R.hist|0;const it=S.inv[S.sel],vende=it&&ITEMS[it.id]&&ITEMS[it.id].venda&&!ITEMS[it.id].tool&&!ITEMS[it.id].unico;
  const total=vende?Math.round(preco(it.id)*1.3)*it.q:0,semana=Math.floor((diaAbs()-1)/7)+1,lista=RARO148.filter(r=>ITEMS[r[0]]),[rid,rq]=lista[semana%lista.length],rp=Math.round(preco(rid)*rq*1.8);
  let depois=null;const esc=[];
  if(vende)esc.push({t:()=>t148(tx148('Vender','Sell'))+' '+it.q+'× '+t148(ITEMS[it.id].nome)+' (+'+total.toLocaleString('pt-BR')+')',p:0,a:()=>{S.inv[S.sel]=null;S.dinheiro+=total;sfx('moeda');hud();bar()},r:['ventania',tx148('Negócio fechado! Vou vender isso a um rei. Ou a um primo que se diz rei.','Deal! I will sell this to a king. Or to a cousin who says he is one.')]});
  if(R.raro!==semana)esc.push({t:()=>t148(tx148('Comprar','Buy'))+' '+rq+'× '+t148(ITEMS[rid].nome)+' (-'+rp.toLocaleString('pt-BR')+')',p:0,a:()=>{if(S.dinheiro<rp){toast(tx148('Ouro insuficiente.','Not enough gold.'));return}if(!addItem(rid,rq)){toast(tx148('Mochila cheia.','Backpack full.'));return}S.dinheiro-=rp;R.raro=semana;sfx('moeda');hud();bar()},r:['ventania',tx148('Trouxe de muito longe. Não pergunte de onde, que eu invento.','Brought it from very far. Do not ask where, or I will make something up.')]});
  esc.push({t:()=>t148(tx148('Quero ver a vila lá de cima!','Take me up to see the village!')),p:0,a:()=>{depois=voar148},r:['ventania',tx148('Suba! Cinto não tem. Coragem, tem de sobra.','Climb in! No seat belts. Plenty of courage.')]});
  const h=HIST148[R.hist%HIST148.length];esc.push({t:()=>t148(tx148('Conte uma aventura','Tell me an adventure')),p:0,a:()=>{R.hist++},r:['ventania',tx148(h[0],h[1])]});
  const abre=R.visto?F148('ventania','Voltei! O vento me trouxe. Ele sempre traz, mesmo quando eu peço o contrário.','I am back! The wind brought me. It always does, even when I ask it not to.')
    :F148('ventania','Capitão Ventania, ao seu dispor! Aventureiro, comerciante e quase sempre aterrissado.','Captain Windbag, at your service! Explorer, trader, and very nearly always landed.');
  R.visto=1;P.target=null;P.path=null;CENA={ev:{id:'ventania',npc:'tiao',semMemoria:true,titulo:NOME148(),cena:[abre,{esc}],fim:()=>{if(depois)setTimeout(depois,60)}},k:-1};document.body.classList.add('cine');abrir('mTalk');proximaCena()}
function retrato148(c){const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.clearRect(0,0,c.width,c.height);const s=c.width/36;g.drawImage(capitao148(0),6,0,36,40,0,0,36*s,40*s*c.height/c.width)}
{const _mf=mostrarFala;mostrarFala=function(q,f){if(q!=='ventania')return _mf.apply(this,arguments);const r=_mf.call(this,'narr',f);document.querySelectorAll('.narr').forEach(e=>e.classList.remove('narr'));retrato148($('tkP'));$('tkN').textContent=NOME148();TKID='ventania';return r}}
{const _b=bustoEm;bustoEm=function(c,id){if(id!=='ventania')return _b.apply(this,arguments);retrato148(c)}}
{const _i=interagirVila;interagirVila=function(b,tx,ty){if(b.id==='trem'){if(BL148.f==='pousado'){falar148();return}
  toast(BL148.f==='vindo'?tx148('Ele ainda está descendo!','He is still coming down!'):tx148('Campo de pouso. O Capitão Ventania desce aqui toda terça, das 10h às 16h.','Landing field. Captain Windbag lands here every Tuesday, 10 am to 4 pm.'));return}return _i.apply(this,arguments)}}
if(Array.isArray(TESTE))TESTE.splice(3,0,['Balão',[['Ver o balão chegando',()=>{S.vila=S.vila||{};S.vila.trem='ok';aplicarVila();S.dia=Math.floor((S.dia-1)/7)*7+2;S.min=600;BL148.f='fora';BL148.dia=0;salvar();fechar('mTeste');tIr('vila',()=>{S.px=52*TS;S.py=23*TS;snapCam=true;BL148.f='fora'})}]]]);
/* ---------- o aviso: ninguém fica sem saber do balão ---------- */
const FALAS148={zeca:['Terça é dia do Capitão Ventania! Ele pousa no campo depois do rio, às dez, e compra bem.','Tuesday is Captain Windbag day! He lands on the field across the river at ten, and pays well.'],
 tete:['Você vai ver o balão? Eu vou gritar até o Capitão olhar!','Are you going to see the balloon? I will shout until the Captain looks!'],
 antonio:['Guarde sua melhor colheita pra terça: o Ventania paga 30% a mais que eu. Não conte que fui eu que disse.','Save your best crops for Tuesday: Windbag pays 30% more than I do. Do not tell anyone I said so.'],
 rosa:['Terça tem balão. Faço pão a mais, porque o Capitão come por três.','The balloon comes Tuesday. I bake extra, because the Captain eats for three.'],
 gael:['O tal balão pousa terça, das dez às quatro. Dizem que leva a gente pra ver a vila do alto.','That balloon lands Tuesday, ten to four. They say he takes people up to see the village.'],
 geral:['Já viu o balão? Toda terça, no campo depois do rio. Vale a pena falar com o Capitão.','Seen the balloon? Every Tuesday, on the field across the river. Talk to the Captain, it is worth it.']};
for(const k in FALAS148)tx148(...FALAS148[k]);
const CONVITE148=tx148('Se o campo de pouso ficasse pronto, um balão passaria aqui toda terça. O Seu Zeca sabe como.','If the landing field were built, a balloon would come every Tuesday. Zeca knows how.');
{const _f=falar;falar=function(n){const A=S.amigos[n.id],nova=A&&A.conheceu&&!A.falou;const r=_f.apply(this,arguments);try{if(nova&&A.falou&&typeof TK!=='undefined'&&TK&&TK.n===n){const d=dSem(),dia=diaAbs();
   if(projOk('trem')){if(d<=1||n.id==='zeca'){TK.falas.push(t148((FALAS148[n.id]||FALAS148.geral)[0]))}}
   else if(projOk('estrada')&&(n.id==='zeca'||d===1)&&R148().convite!==dia){R148().convite=dia;TK.falas.push(t148(CONVITE148))}}}catch(e){}return r}}
const livre148=()=>S&&S.nomeFazenda&&!CENA&&busy<=0&&!RIDE148&&!MAP.interior&&!document.querySelector('.modal:not(.hide)');
setInterval(()=>{try{if(!livre148()||!projOk('trem'))return;const R=R148(),dia=diaAbs(),d=dSem();
  if(!R.aviso){R.aviso=1;salvar();nota(t148(tx148('Carta do Seu Zeca','A letter from Zeca')),'<p>'+t148(tx148('O campo do balão está pronto, depois do rio, abaixo da estação.','The balloon field is ready, across the river, below the station.'))+'</p><p style="margin-top:8px">'+t148(tx148('Toda terça, das 10h às 16h, o Capitão Ventania pousa lá. Ele compra o que você segurar por 30% a mais, traz uma raridade por semana, conta aventuras e leva você para ver a vila do alto.','Every Tuesday, 10 am to 4 pm, Captain Windbag lands there. He pays 30% more for whatever you are holding, brings one rarity a week, tells tales and takes you up to see the village.'))+'</p>');return}
  if(R.dia!==dia&&(d===0||d===1&&S.min<600)){R.dia=dia;toast(d===0?tx148('Amanhã é terça: o balão do Capitão Ventania pousa às 10h.','Tomorrow is Tuesday: Captain Windbag\'s balloon lands at 10 am.'):tx148('Hoje tem balão! Ele chega às 10h, no campo depois do rio.','Balloon day! It arrives at 10 am, on the field across the river.'))}}catch(e){}},2500);
window.__t148={BL148,falar148,voar148,PISTA148};
aplicarVila();
