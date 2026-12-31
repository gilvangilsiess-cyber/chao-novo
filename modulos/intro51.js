/* ================= INTRO 51: a abertura com atmosfera =================
   Mesmas seis batidas e a mesma trilha, mas cada cena agora tem luz, profundidade e clima:
   chuva em camadas, asfalto molhado refletindo neon, relâmpago, gotas escorrendo no para-brisa,
   luz de poste varrendo o carro, neblina nos vales da serra e poeira dourada na porteira. */
const W51=480,H51=222;const tr51=x=>{try{return window.T43?window.T43(x):x}catch(e){return x}};
const TMP51=document.createElement('canvas');TMP51.width=W51;TMP51.height=H51;const tg51=TMP51.getContext('2d');
function lin51(g,x0,y0,x1,y1,st){const gr=g.createLinearGradient(x0,y0,x1,y1);for(const[o,c]of st)gr.addColorStop(o,c);return gr}
function rad51(g,x,y,r,st){const gr=g.createRadialGradient(x,y,0,x,y,r);for(const[o,c]of st)gr.addColorStop(o,c);return gr}
function brilho51(g,x,y,r,cor,a){if(a<=0||r<=0)return;g.save();g.globalCompositeOperation='lighter';g.fillStyle=rad51(g,x,y,r,[[0,cor.replace('A',a)],[.4,cor.replace('A',a*.35)],[1,cor.replace('A',0)]]);g.fillRect(x-r,y-r,r*2,r*2);g.restore()}
function px51(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
/* pós: vinheta, grão de filme e respiro de cor */
function pos51(g,t,vin=.55,grao=.05,tom=null){g.save();
  if(tom){g.globalCompositeOperation='soft-light';g.fillStyle=tom;g.fillRect(0,0,W51,H51);g.globalCompositeOperation='source-over'}
  g.fillStyle=rad51(g,W51/2,H51/2,W51*.62,[[0,'rgba(0,0,0,0)'],[.55,'rgba(0,0,0,0)'],[1,cA('rgba(0,0,0,',vin)]]);g.fillRect(0,0,W51,H51);
  const f=Math.floor(t*24);for(let i=0;i<260;i++){const x=hz38(i,f)*W51|0,y=hz38(f,i*3)*H51|0;g.fillStyle=hz38(i*7,f)<.5?cA('rgba(255,255,255,',grao):cA('rgba(0,0,0,',grao*1.6);g.fillRect(x,y,1,1)}g.restore()}
/* chuva em camadas */
function chuva51(g,t,o){const{n=160,ang=.18,len=9,vel=320,a=.35,cor='200,215,255',x0=0,x1=W51,y0=0,y1=H51,seed=1,w=1}=o;g.save();g.strokeStyle=cA('rgba('+cor+',',a);g.lineWidth=w;g.beginPath();
  const dx=Math.sin(ang)*len,dy=Math.cos(ang)*len,hh=y1-y0+len;for(let i=0;i<n;i++){const sp=vel*(.8+hz38(i,seed)*.4),y=y0+((hz38(seed,i)*hh+t*sp)%hh)-len,x=x0+((hz38(i*3,seed)*(x1-x0)+(y-y0)*Math.tan(ang))%(x1-x0));g.moveTo(Math.round(x),Math.round(y));g.lineTo(Math.round(x+dx),Math.round(y+dy))}g.stroke();g.restore()}
function respingos51(g,t,o){const{n=40,y0=150,y1=222,seed=4,cor='210,225,255'}=o;for(let i=0;i<n;i++){const ph=(t*2.2+hz38(i,seed))%1,x=hz38(seed,i*5)*W51,y=y0+hz38(i*9,seed)*(y1-y0);if(ph>.25)continue;const r=1+ph*10;g.fillStyle=cA('rgba('+cor+',',.5*(1-ph*4));g.fillRect(Math.round(x-r),Math.round(y),Math.round(r*.6),1);g.fillRect(Math.round(x+r*.4),Math.round(y),Math.round(r*.6),1);if(ph<.08)g.fillRect(Math.round(x),Math.round(y-2-ph*20),1,1)}}
/* reflexo no chão molhado: espelha o que está acima de hz, com ondulação */
function reflexo51(g,hz,a,t,escuro='rgba(4,6,14,.55)'){tg51.clearRect(0,0,W51,H51);tg51.drawImage(g.canvas,0,0);const h=H51-hz;
  for(let y=0;y<h;y+=2){const sy=hz-y-2;if(sy<0)break;const off=Math.sin(y*.55+t*3.2)*(1+y*.04);g.globalAlpha=a*(1-y/h*.6);g.drawImage(TMP51,0,sy,W51,2,Math.round(off),hz+y,W51,2)}g.globalAlpha=1;g.fillStyle=escuro;g.fillRect(0,hz,W51,h)}
/* um sedã de perfil (anda pra esquerda) */
function sedan51(g,x,y,t,o={}){const{farol=1,pisca=0,freio=.6,cor='#2a3448',cor2='#3e4c66',luzInt=0}=o;x=Math.round(x);y=Math.round(y);
  g.fillStyle='rgba(0,0,0,.55)';g.beginPath();g.ellipse(x+40,y+1,44,3,0,0,7);g.fill();
  px51(g,x+2,y-14,78,10,cor);px51(g,x+2,y-14,78,1,cor2);px51(g,x,y-10,82,7,cor);px51(g,x,y-4,82,2,'#141a26');
  g.fillStyle=cor;g.beginPath();g.moveTo(x+18,y-14);g.lineTo(x+28,y-24);g.lineTo(x+56,y-24);g.lineTo(x+68,y-14);g.fill();px51(g,x+28,y-24,28,1,cor2);
  g.fillStyle=lerpC('#0c1220','#e8c890',luzInt);g.beginPath();g.moveTo(x+21,y-14);g.lineTo(x+29,y-22);g.lineTo(x+41,y-22);g.lineTo(x+41,y-14);g.fill();g.beginPath();g.moveTo(x+43,y-14);g.lineTo(x+43,y-22);g.lineTo(x+55,y-22);g.lineTo(x+65,y-14);g.fill();
  px51(g,x+30,y-21,6,1,'rgba(160,190,255,.35)');px51(g,x+45,y-21,7,1,'rgba(160,190,255,.35)');
  px51(g,x+42,y-14,1,10,'#141a26');px51(g,x+36,y-10,4,1,'#8a96aa');px51(g,x+56,y-10,4,1,'#8a96aa');
  for(const wx of[14,64]){g.fillStyle='#08090c';g.beginPath();g.arc(x+wx,y-3,6,0,7);g.fill();g.fillStyle='#3a3e46';g.beginPath();g.arc(x+wx,y-3,3,0,7);g.fill();px51(g,x+wx-1,y-4,2,2,'#7a808a')}
  px51(g,x,y-12,3,3,'#fff4d0');px51(g,x+79,y-12,3,3,'#d8201a');if(pisca){px51(g,x,y-9,2,2,'#ffb020');px51(g,x+80,y-9,2,2,'#ffb020')}
  if(farol){g.save();g.globalCompositeOperation='lighter';g.fillStyle=lin51(g,x,y,x-150,y,[[0,cA('rgba(255,240,200,',.38*farol)],[1,'rgba(255,240,200,0)']]);g.beginPath();g.moveTo(x+1,y-12);g.lineTo(x-150,y-26);g.lineTo(x-150,y+8);g.lineTo(x+1,y-9);g.fill();g.restore();brilho51(g,x+1,y-11,12,'rgba(255,240,200,A)',.9*farol)}
  brilho51(g,x+80,y-11,9,'rgba(255,40,30,A)',freio);if(pisca){brilho51(g,x+1,y-8,8,'rgba(255,170,40,A)',.8);brilho51(g,x+81,y-8,8,'rgba(255,170,40,A)',.8)}}
/* homem de chapéu e sobretudo, silhueta */
function homem51(g,x,y,t,anda,luz){x=Math.round(x);y=Math.round(y);const p=anda?Math.sin(t*6):0,c='#07080c',l=luz||0;
  g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(x,y,7,1.5,0,0,7);g.fill();
  px51(g,x-3+p,y-12,3,12,c);px51(g,x+1-p,y-12,3,12,c);g.fillStyle=c;g.beginPath();g.moveTo(x-6,y-10);g.lineTo(x-4,y-30);g.lineTo(x+5,y-30);g.lineTo(x+7,y-10);g.fill();
  px51(g,x-3,y-36,7,7,c);px51(g,x-7,y-37,15,2,c);px51(g,x-4,y-41,9,5,c);
  if(l>0){px51(g,x+5,y-30,1,20,cA('rgba(255,200,120,',.6*l));px51(g,x+4,y-36,1,6,cA('rgba(255,200,120,',.6*l));px51(g,x+7,y-37,1,1,cA('rgba(255,200,120,',.8*l));px51(g,x+5,y-41,1,4,cA('rgba(255,200,120,',.5*l))}}
/* prédios com janelas (camada guardada) */
function skyline51(k,cor,jan,dens,hMin,hMax,seed,detalhe){return camada38('sk51'+k,W51+120,170,(g,w,h)=>{let x=0,i=0;while(x<w){const bw=16+hz38(seed,i)*34|0,bh=(hMin+hz38(i,seed)*(hMax-hMin))|0;g.fillStyle=cor;g.fillRect(x,h-bh,bw,bh);
    if(detalhe){g.fillStyle='rgba(255,255,255,.04)';g.fillRect(x,h-bh,1,bh);if(hz38(i*3,seed)<.35){g.fillStyle=cor;g.fillRect(x+bw/2-1,h-bh-10,2,10);g.fillStyle='#ff3020';g.fillRect(x+bw/2-1,h-bh-11,2,1)}if(hz38(i*5,seed)<.3){g.fillStyle=cor;g.fillRect(x+3,h-bh-4,bw-6,4)}}
    for(let yy=h-bh+5;yy<h-4;yy+=5)for(let xx=x+3;xx<x+bw-3;xx+=4){const r=hz38(xx+seed*7,yy);if(r<dens){g.fillStyle=jan[r<dens*.2?1:r<dens*.45?2:0];g.fillRect(xx,yy,2,2)}}
    x+=bw+(hz38(seed,i*7)*3|0);i++}})}
/* ---------------- 1. A cidade, quatro da manhã ---------------- */
function i51cidade(t){res38(W51,H51);const g=g31,cam=ease38(t/5.5),oy=Math.round(-56*(1-cam)),hz=158+oy;
  g.fillStyle=lin51(g,0,oy-60,0,hz,[[0,'#020309'],[.45,'#0a0c1e'],[.75,'#2a1a34'],[1,'#5a2a3a']]);g.fillRect(0,0,W51,H51);
  /* nuvens pesadas, acesas por baixo pela cidade */
  for(let i=0;i<9;i++){const cx=((i*83+t*5)%(W51+200))-100,cy=oy+10+i*9;g.fillStyle=`rgba(${60+i*6},${30+i*3},${60+i*2},.28)`;g.beginPath();g.ellipse(cx,cy,90+i*8,10+i,0,0,7);g.fill();g.fillStyle='rgba(255,140,110,.05)';g.beginPath();g.ellipse(cx,cy+6,80,4,0,0,7);g.fill()}
  /* relâmpago */
  const rl=(t>1.55&&t<1.68)?1:(t>1.8&&t<1.86)?.7:0;
  if(rl){g.strokeStyle='rgba(230,235,255,.9)';g.lineWidth=1;g.beginPath();let bx=330,by=oy-20;g.moveTo(bx,by);for(let k=0;k<9;k++){bx+=(hz38(k,7)-.5)*18;by+=14;g.lineTo(bx,by)}g.stroke();brilho51(g,330,oy+30,160,'rgba(200,210,255,A)',.35*rl)}
  /* skyline em três profundidades, com névoa entre elas */
  const par=t*2;g.drawImage(skyline51('a','#1a1630',['#5a4a6a','#8a6a7a','#6a5a7a'],.15,40,120,3,0),-((par*.3)%120),hz-170+12);
  g.fillStyle=lin51(g,0,hz-80,0,hz,[[0,'rgba(90,50,80,0)'],[1,'rgba(120,60,80,.45)']]);g.fillRect(0,hz-80,W51,80);
  g.drawImage(skyline51('b','#0e0c1c',['#c8a050','#ffe0a0','#e0b070'],.2,50,140,9,1),-((par*.6)%120)-30,hz-170+4);
  g.fillStyle=lin51(g,0,hz-30,0,hz,[[0,'rgba(60,30,50,0)'],[1,'rgba(80,40,60,.5)']]);g.fillRect(0,hz-30,W51,30);
  /* prédios de perto, emoldurando a rua */
  px51(g,0,hz-120,92,120,'#07070e');px51(g,92,hz-104,4,104,'#0c0c16');for(let yy=hz-112;yy<hz-24;yy+=12)for(let xx=8;xx<84;xx+=14){const r=hz38(xx,yy-oy);if(r<.35){px51(g,xx,yy,7,8,r<.1?'#ffd890':'#6a5030');px51(g,xx,yy+8,7,1,'#000')}}
  px51(g,390,hz-132,90,132,'#06060c');for(let yy=hz-124;yy<hz-30;yy+=12)for(let xx=398;xx<472;xx+=14){const r=hz38(xx,yy-oy+5);if(r<.3)px51(g,xx,yy,7,8,r<.08?'#ffe0a0':'#5a4430')}
  /* neon: farmácia (cruz verde) e bar (vermelho que falha) */
  const fl=hz38(Math.floor(t*9),3)<.15?0:1;
  px51(g,58,hz-64,22,22,'#0a120c');const cx=69,cy=hz-53;g.fillStyle=cA('rgba(60,255,120,',.9);g.fillRect(cx-2,cy-7,4,14);g.fillRect(cx-7,cy-2,14,4);brilho51(g,cx,cy,40,'rgba(60,255,120,A)',.55);
  px51(g,402,hz-48,40,10,'#140608');g.font='bold 8px monospace';g.fillStyle=fl?'#ff3050':'#401018';g.fillText(tr51('BAR 24H'),404,hz-40);if(fl)brilho51(g,422,hz-44,34,'rgba(255,40,70,A)',.5);
  /* calçada e meio-fio */
  px51(g,0,hz-2,W51,3,'#1a1620');px51(g,0,hz-2,W51,1,'#3a3040');
  /* postes com cone de luz de sódio */
  for(const lx of[150,330]){px51(g,lx,hz-78,2,76,'#101018');px51(g,lx-10,hz-79,12,2,'#101018');px51(g,lx-12,hz-78,6,2,'#ffd080');
    g.save();g.globalCompositeOperation='lighter';g.fillStyle=lin51(g,0,hz-76,0,hz+8,[[0,'rgba(255,170,70,.35)'],[1,'rgba(255,170,70,.02)']]);g.beginPath();g.moveTo(lx-14,hz-76);g.lineTo(lx-44,hz+6);g.lineTo(lx+18,hz+6);g.lineTo(lx-4,hz-76);g.fill();g.restore();brilho51(g,lx-9,hz-77,22,'rgba(255,190,90,A)',.8);
    chuva51(g,t,{n:40,x0:lx-44,x1:lx+18,y0:hz-76,y1:hz,len:7,a:.55,cor:'255,210,140',seed:lx,vel:300})}
  /* o carro parado, pisca-alerta, e o passageiro chegando */
  const pis=Math.floor(t*1.6)%2;sedan51(g,250,hz+18,t,{farol:1,pisca:pis,freio:.5});
  for(let k=0;k<4;k++){const ph=(t*.6+k/4)%1;g.fillStyle=cA('rgba(180,180,200,',.18*(1-ph));g.beginPath();g.arc(334+ph*14,hz+12-ph*10,2+ph*6,0,7);g.fill()}
  const hx=40+Math.min(1,t/8)*188,lz=Math.max(0,1-Math.abs(hx-140)/50);homem51(g,hx,hz+16,t,t<8.2,lz);
  /* chão molhado refletindo tudo */
  reflexo51(g,hz+19,.75,t,'rgba(6,6,16,.35)');
  /* rua: faixa tracejada, poças e os rastros de luz no molhado */
  for(let x=-((t*0)%40);x<W51;x+=40)px51(g,x,hz+40,18,2,'rgba(200,190,170,.18)');
  const rastro=(x,w,cor,a,y0=hz+20,y1=H51)=>{g.save();g.globalCompositeOperation='lighter';g.fillStyle=lin51(g,0,y0,0,y1,[[0,cor.replace('A',a)],[1,cor.replace('A',0)]]);for(let y=y0;y<y1;y+=2){const o=Math.sin(y*.7+t*4)*1.5;g.fillRect(Math.round(x-w/2+o),y,w,1)}g.restore()};
  rastro(141,10,'rgba(255,180,80,A)',.45);rastro(321,10,'rgba(255,180,80,A)',.45);rastro(69,8,'rgba(60,255,120,A)',.35);if(fl)rastro(422,14,'rgba(255,40,70,A)',.3);rastro(251,6,'rgba(255,240,200,A)',.5,hz+20,hz+70);rastro(330,4,'rgba(255,40,30,A)',.4,hz+20,hz+60);
  for(let i=0;i<7;i++){const x=hz38(i,21)*W51,y=hz+30+hz38(21,i)*36,ph=(t*.9+hz38(i,5))%1;g.strokeStyle=cA('rgba(200,210,255,',.25*(1-ph));g.beginPath();g.ellipse(x,y,2+ph*12,1+ph*3,0,0,7);g.stroke()}
  respingos51(g,t,{n:50,y0:hz+20,y1:H51});
  chuva51(g,t,{n:120,len:6,a:.18,seed:2,vel:260});chuva51(g,t,{n:60,len:14,a:.3,seed:5,vel:420,w:1});
  if(rl){g.fillStyle=cA('rgba(220,225,255,',.22*rl);g.fillRect(0,0,W51,H51)}
  pos51(g,t,.7,.05,'#3a2050')}
/* ---------------- 2. Dentro do carro ---------------- */
function i51carro(t){res38(W51,H51);const g=g31,bump=Math.round(Math.sin(t*9)*.6+Math.sin(t*2.3)*.5),band=(t*.42)%1,pass=Math.max(0,1-Math.abs(band-.5)*4);
  g.save();g.translate(0,bump);const VX=240,VY=96;
  /* lá fora: avenida molhada correndo em direção ao ponto de fuga */
  g.fillStyle=lin51(g,0,0,0,VY,[[0,'#06060e'],[1,'#2a1c30']]);g.fillRect(0,-4,W51,VY+4);
  g.fillStyle=lin51(g,0,VY,0,170,[[0,'#2a2030'],[1,'#0c0a12']]);g.fillRect(0,VY,W51,90);
  for(const s2 of[-1,1]){g.fillStyle='#0a0812';g.beginPath();g.moveTo(VX+s2*6,VY);g.lineTo(VX+s2*240,10);g.lineTo(VX+s2*240,VY+6);g.lineTo(VX+s2*8,VY+2);g.fill();
    for(let k=0;k<14;k++){const ph=((k/14)+t*.25)%1,d=ph*ph,x=VX+s2*(10+d*230),y0=VY-2-d*70,h=4+d*40;if(hz38(k,s2+3)<.6){g.fillStyle=cA('rgba(255,200,120,',.5*d+.1);g.fillRect(Math.round(x),Math.round(y0),Math.max(1,Math.round(d*8)),Math.round(h*.5))}}}
  for(let k=0;k<6;k++){const ph=((k/6)+t*.5)%1,d=ph*ph;g.fillStyle=cA('rgba(220,210,190,',.35*d);const w=Math.max(1,d*10);g.fillRect(Math.round(VX-w/2),Math.round(VY+2+d*90),Math.round(w),Math.round(1+d*12))}
  /* carro da frente: lanternas e o rastro vermelho no asfalto */
  brilho51(g,VX-14,VY+6,14,'rgba(255,40,30,A)',.9);brilho51(g,VX+14,VY+6,14,'rgba(255,40,30,A)',.9);px51(g,VX-18,VY+2,36,8,'#0a0a10');px51(g,VX-16,VY+5,4,2,'#ff3a2a');px51(g,VX+12,VY+5,4,2,'#ff3a2a');
  g.save();g.globalCompositeOperation='lighter';for(const dx of[-14,14]){g.fillStyle=lin51(g,0,VY+10,0,VY+60,[[0,'rgba(255,40,30,.35)'],[1,'rgba(255,40,30,0)']]);for(let y=VY+10;y<VY+60;y+=2)g.fillRect(VX+dx-1+Math.sin(y+t*5),y,3,1)}g.restore();
  /* bokeh dos postes e semáforos passando */
  for(let i=0;i<34;i++){const sp=.6+hz38(i,2)*1.4,ph=(hz38(2,i)+t*.09*sp)%1,s2=hz38(i,9)<.5?-1:1,d=ph*ph,x=VX+s2*(20+d*260)+(hz38(i,5)-.5)*30,y=VY-10-d*60+(hz38(i,4)-.5)*20,r=1.5+d*14;if(ph<.08)continue;
    const c=hz38(i,6),cor=c<.55?'255,170,80':c<.68?'255,60,50':c<.8?'80,255,140':'220,230,255';g.save();g.globalCompositeOperation='lighter';g.fillStyle=cA('rgba('+cor+',',.32*Math.min(1,ph*3));g.beginPath();g.arc(x,y,r,0,7);g.fill();g.restore()}
  /* para-brisa: gotas que refratam a luz, escorridas, e o limpador */
  const per=1.6,wp=(t%per)/per,wa=wp<.5?ease38(wp*2):ease38(2-wp*2),angW=2.95-wa*2.25;
  for(let i=0;i<70;i++){const x=70+hz38(i,11)*340,y=34+hz38(11,i)*112;const ang=Math.atan2(150-y,x-(x<240?150:330)),passou=wp<.5?ang>angW:ang>angW;const idade=hz38(i,Math.floor(t/per));if(passou&&idade<.6)continue;
    const r=1+(hz38(i,17)*2|0),slide=hz38(i,13)<.15?((t*10+i*7)%30):0;g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.arc(x,y+slide,r+.5,0,7);g.fill();g.fillStyle='rgba(255,210,160,.35)';g.beginPath();g.arc(x,y+slide,r,0,7);g.fill();g.fillStyle='rgba(255,255,255,.7)';g.fillRect(Math.round(x-r*.4),Math.round(y+slide-r*.5),1,1);
    if(slide){g.fillStyle='rgba(200,210,255,.12)';g.fillRect(Math.round(x),Math.round(y),1,Math.round(slide))}}
  for(const px0 of[150,330]){const L=px0===150?150:128,ex=px0+Math.cos(angW)*L,ey=152-Math.sin(angW)*L;g.strokeStyle='#020204';g.lineWidth=2;g.beginPath();g.moveTo(px0,152);g.lineTo(px0+Math.cos(angW)*L*.35,152-Math.sin(angW)*L*.35);g.stroke();
    g.lineWidth=3;g.beginPath();g.moveTo(px0+Math.cos(angW)*L*.3,152-Math.sin(angW)*L*.3);g.lineTo(ex,ey);g.stroke()}
  /* moldura: teto, colunas e painel */
  g.fillStyle='#030305';g.beginPath();g.moveTo(0,-4);g.lineTo(W51,-4);g.lineTo(W51,24);g.lineTo(420,30);g.lineTo(60,30);g.lineTo(0,24);g.fill();
  g.beginPath();g.moveTo(0,24);g.lineTo(60,30);g.lineTo(34,160);g.lineTo(0,172);g.fill();g.beginPath();g.moveTo(W51,24);g.lineTo(420,30);g.lineTo(446,160);g.lineTo(W51,172);g.fill();
  g.fillStyle=lin51(g,0,140,0,H51,[[0,'#0e0c12'],[1,'#030304']]);g.beginPath();g.moveTo(0,170);g.quadraticCurveTo(240,138,W51,170);g.lineTo(W51,H51+8);g.lineTo(0,H51+8);g.fill();
  g.strokeStyle=cA('rgba(255,180,110,',.15+pass*.4);g.lineWidth=1;g.beginPath();g.moveTo(0,170);g.quadraticCurveTo(240,138,W51,170);g.stroke();
  /* painel: mostrador azul e o celular com a rota até a rodoviária */
  brilho51(g,160,170,30,'rgba(60,180,255,A)',.5);g.strokeStyle='rgba(110,210,255,.9)';g.beginPath();g.arc(160,172,10,Math.PI*.9,Math.PI*2.1);g.stroke();g.beginPath();g.moveTo(160,172);g.lineTo(160+Math.cos(-2.2)*8,172+Math.sin(-2.2)*8);g.stroke();
  px51(g,316,122,38,56,'#06080c');px51(g,318,124,34,50,'#0c1a26');g.strokeStyle='#4ab0ff';g.lineWidth=2;g.beginPath();g.moveTo(324,168);g.lineTo(330,152);g.lineTo(342,148);g.lineTo(346,134);g.stroke();
  px51(g,343,130,6,6,'#ff4a4a');px51(g,321,127,20,3,'#1e3a52');brilho51(g,335,148,36,'rgba(80,170,255,A)',.5);
  /* você, de costas, com a borda acesa pela rua */
  const rim=.3+pass*.7;g.fillStyle='#040406';g.beginPath();g.ellipse(118,120,22,26,0,0,7);g.fill();g.beginPath();g.moveTo(64,H51+8);g.quadraticCurveTo(76,150,118,144);g.quadraticCurveTo(170,150,178,H51+8);g.fill();
  g.strokeStyle=cA('rgba(255,180,110,',rim);g.lineWidth=1.5;g.beginPath();g.ellipse(118,120,22,26,0,-1.3,.4);g.stroke();g.beginPath();g.moveTo(140,146);g.quadraticCurveTo(170,152,174,196);g.stroke();
  g.strokeStyle='#0a0a0e';g.lineWidth=6;g.beginPath();g.ellipse(160,196,44,16,0,Math.PI*1.05,Math.PI*1.95);g.stroke();g.strokeStyle=cA('rgba(255,180,110,',rim*.4);g.lineWidth=1;g.beginPath();g.ellipse(160,194,44,16,0,Math.PI*1.2,Math.PI*1.6);g.stroke();
  /* retrovisor: o velho no banco de trás. Os olhos aparecem quando a luz passa. */
  const mx=262,my=32;px51(g,mx-2,22,4,12,'#020203');px51(g,mx-62,my,124,36,'#020203');g.save();g.beginPath();g.rect(mx-59,my+3,118,30);g.clip();g.fillStyle=lin51(g,0,my,0,my+34,[[0,'#120e16'],[1,'#06050a']]);g.fillRect(mx-59,my+3,118,30);
  g.translate(mx+10,my+22);g.scale(.62,.62);velho39(0,0,.12+pass*.88);g.restore();px51(g,mx-59,my+3,118,1,'rgba(255,255,255,.18)');brilho51(g,mx+10,my+20,30,'rgba(255,200,140,A)',.18*pass);
  /* luz do poste varrendo o interior */
  g.save();g.globalCompositeOperation='lighter';const sx=-80+band*(W51+160);g.fillStyle=lin51(g,sx-70,0,sx+70,0,[[0,'rgba(255,160,70,0)'],[.5,cA('rgba(255,160,70,',.2*pass+.05)],[1,'rgba(255,160,70,0)']]);g.fillRect(sx-70,-4,140,H51+8);g.restore();
  g.restore();
  pos51(g,t,.6,.045)}
/* ---------------- objetos: envelope, chave, pinhão ---------------- */
function envelope51(g,x,y,s,luz){g.save();g.translate(x,y);g.scale(s,s);g.rotate(-.08);
  g.fillStyle='rgba(0,0,0,.45)';g.fillRect(-27,-14,58,34);g.fillStyle=lerpC('#5a5040','#efe2c4',luz);g.fillRect(-30,-17,58,34);g.fillStyle=lerpC('#4a4234','#dccca8',luz);g.beginPath();g.moveTo(-30,-17);g.lineTo(-1,4);g.lineTo(28,-17);g.fill();
  g.strokeStyle=lerpC('#3a3428','#b8a888',luz);g.lineWidth=.6;g.beginPath();g.moveTo(-30,17);g.lineTo(-6,0);g.moveTo(28,17);g.lineTo(4,0);g.stroke();
  g.fillStyle=lerpC('#3a0a0a','#b81e1e',luz);g.beginPath();g.arc(-1,3,5,0,7);g.fill();g.fillStyle=lerpC('#2a0606','#8a1010',luz);g.beginPath();g.arc(-1,3,3,0,7);g.fill();g.fillStyle=cA('rgba(255,200,180,',.5*luz);g.fillRect(-3,0,1.5,1);
  g.strokeStyle=lerpC('#2a2a30','#2a3a6a',luz);g.lineWidth=.7;g.beginPath();g.moveTo(-22,10);for(let k=0;k<9;k++)g.lineTo(-22+k*2.4,10+Math.sin(k*1.7)*1.5);g.stroke();g.restore()}
function chave51(g,x,y,s,luz,brilho){g.save();g.translate(x,y);g.scale(s,s);g.rotate(.35);const c=lerpC('#1a1816','#5a5048',luz),c2=lerpC('#2a2622','#8a7e70',luz);
  g.strokeStyle=c;g.lineWidth=2.4;g.beginPath();g.arc(0,0,4.5,0,7);g.stroke();g.strokeStyle=c2;g.lineWidth=.8;g.beginPath();g.arc(-.5,-.5,4,3.6,5.2);g.stroke();
  g.fillStyle=c;g.fillRect(4,-1.2,20,2.4);g.fillRect(19,1,2,4);g.fillRect(22,1,2,3);g.fillRect(16,1,1.5,2);g.fillStyle=c2;g.fillRect(5,-1.2,18,.7);g.restore();if(brilho>0)brilho51(g,x+6*s,y-2*s,10*s,'rgba(255,240,210,A)',brilho)}
function pinhao51(g,x,y,s,luz,rot=.6){g.save();g.translate(x,y);g.scale(s,s);g.rotate(rot);g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(1,1.5,9,3.6,0,0,7);g.fill();
  g.fillStyle=lerpC('#2a140c','#8a3a22',luz);g.beginPath();g.moveTo(-9,0);g.quadraticCurveTo(-2,-4.5,9,-.5);g.quadraticCurveTo(-1,4.5,-9,0);g.fill();g.fillStyle=lerpC('#3a1e10','#b85a32',luz);g.beginPath();g.moveTo(-7,-.5);g.quadraticCurveTo(-1,-3.6,7,-1);g.quadraticCurveTo(0,-1.2,-7,-.5);g.fill();
  g.fillStyle=lerpC('#5a4a3a','#f0d8b0',luz);g.fillRect(-9.5,-.6,1.6,1.2);g.restore()}
/* ---------------- 3. O banco de trás ---------------- */
function i51banco(t){res38(W51,H51);const g=g31,bate=t>.9&&t<1.15?Math.round(Math.sin((t-.9)*80)*2*(1.15-t)*4):0,dome=t<.9?1:Math.max(0,1-(t-.9)/1.6),z=1+ease38((t-1.5)/8)*.5,fx=234,fy=180;
  const band=((t-2.6)*.32)%1,pass=t>2.6?Math.max(0,1-Math.abs(band-.5)*3.5):0,luz=Math.min(1,.34+dome*.6+pass*.6);
  g.save();g.translate(bate,-ease38((t-1.5)/7)*92);g.translate(fx,fy);g.scale(z,z);g.translate(-fx,-fy);
  /* vidro traseiro: rua molhada lá fora, desfocada */
  g.fillStyle='#030306';g.fillRect(-40,-40,W51+80,H51+80);
  g.save();g.beginPath();g.moveTo(90,16);g.lineTo(390,16);g.lineTo(410,82);g.lineTo(70,82);g.clip();g.fillStyle=lin51(g,0,16,0,82,[[0,'#0c0c1a'],[1,'#2a1e2a']]);g.fillRect(60,10,360,80);
  for(let i=0;i<22;i++){const x=80+hz38(i,31)*320,y=30+hz38(31,i)*46,r=3+hz38(i,32)*9,c=hz38(i,33);g.save();g.globalCompositeOperation='lighter';g.fillStyle=`rgba(${c<.6?'255,170,80':c<.8?'255,60,60':'200,220,255'},.18)`;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.restore()}
  /* a silhueta indo embora debaixo do poste, em direção à rodoviária */
  if(t>.9){const sx=330+Math.min(60,(t-.9)*7),sz=Math.max(.35,1-(t-.9)*.06);brilho51(g,sx,58,40,'rgba(255,180,90,A)',.55);px51(g,sx+14,20,2,62,'#05050a');px51(g,sx+8,20,10,2,'#05050a');brilho51(g,sx+10,22,14,'rgba(255,200,110,A)',.9);g.save();g.translate(sx,76);g.scale(sz*.7,sz*.7);homem51(g,0,0,t,true,.4);g.restore();
    g.font='bold 7px monospace';g.fillStyle='rgba(120,200,255,.85)';g.fillText(tr51('RODOVIÁRIA'),350,30);brilho51(g,372,28,30,'rgba(90,180,255,A)',.35)}
  chuva51(g,t,{n:60,x0:70,x1:410,y0:16,y1:82,len:5,a:.3,seed:12,vel:200});
  for(let i=0;i<40;i++){const x=90+hz38(i,41)*300,y=20+hz38(41,i)*60,sl=hz38(i,42)<.3?(t*8+i*5)%20:0;g.fillStyle='rgba(220,220,255,.25)';g.fillRect(x|0,(y+sl)|0,1,2)}g.restore();
  px51(g,70,82,340,4,'#0a0a10');
  /* porta da direita: aberta, a chuva entrando; depois batida */
  if(t<.9){g.fillStyle='#0a0c16';g.fillRect(410,20,70,170);chuva51(g,t,{n:40,x0:410,x1:480,y0:20,y1:190,len:8,a:.5,seed:13,vel:380});brilho51(g,450,80,50,'rgba(255,180,90,A)',.3)}
  else{g.fillStyle='#08080c';g.fillRect(410,20,70,170);g.save();g.beginPath();g.rect(418,30,56,50);g.clip();g.fillStyle='#10101c';g.fillRect(418,30,56,50);chuva51(g,t,{n:20,x0:418,x1:474,y0:30,y1:80,len:4,a:.3,seed:14,vel:160});g.restore();px51(g,416,28,60,2,'#14141c')}
  /* o banco: tecido costurado, encostos de cabeça */
  const B=lerpC('#0c0a0a','#4a3a32',luz),B2=lerpC('#080606','#3a2c26',luz),B3=lerpC('#141010','#5e4a40',luz);
  g.fillStyle=B;g.beginPath();g.moveTo(60,86);g.quadraticCurveTo(240,78,420,86);g.lineTo(430,160);g.lineTo(50,160);g.fill();
  for(let k=0;k<7;k++){const x=90+k*48;g.fillStyle=B2;g.fillRect(x,92,2,64);g.fillStyle=B3;g.fillRect(x+2,92,1,64)}
  for(const hx of[140,340]){g.fillStyle=B;g.beginPath();g.ellipse(hx,74,30,14,0,0,7);g.fill();g.fillStyle=B3;g.fillRect(hx-26,66,52,2);px51(g,hx-8,86,3,6,'#2a2a2a');px51(g,hx+6,86,3,6,'#2a2a2a')}
  g.fillStyle=lerpC('#0a0808','#3e302a',luz);g.beginPath();g.moveTo(40,158);g.quadraticCurveTo(240,150,440,158);g.lineTo(450,206);g.lineTo(30,206);g.fill();g.fillStyle=B3;g.fillRect(40,158,400,2);
  /* o que ele deixou */
  envelope51(g,230,176,1.15,Math.min(1,luz+.15));chave51(g,292,186,1.3,luz,pass*.9+(dome>.3?.3:0));pinhao51(g,176,190,1.5,luz);
  /* luz do teto (amarela) e depois só a da rua passando */
  brilho51(g,240,10,200,'rgba(255,200,120,A)',.35*dome);
  g.save();g.globalCompositeOperation='lighter';const sx=-100+band*(W51+200);if(t>2.6){g.fillStyle=lin51(g,sx-80,0,sx+80,0,[[0,'rgba(255,170,80,0)'],[.5,cA('rgba(255,170,80,',.22*pass)],[1,'rgba(255,170,80,0)']]);g.fillRect(sx-80,-40,160,H51+80)}g.restore();
  g.restore();
  pos51(g,t,.75,.05,'#30203a')}
/* ---------------- 4. A carta, na mesa da cozinha ---------------- */
function i51carta(t){res38(W51,H51);const g=g31,z=1+ease38(t/9.6)*.22,pan=ease38((t-3)/6)*60;
  g.save();g.translate(240-pan*.5,111);g.scale(z,z);g.translate(-240,-111);
  /* mesa de madeira, veios */
  g.fillStyle='#2a1a10';g.fillRect(-60,-40,W51+120,H51+80);
  for(let k=0;k<12;k++){const y=-30+k*24;g.fillStyle=k%2?'#3a2414':'#332010';g.fillRect(-60,y,W51+120,23);g.fillStyle='#1a0e08';g.fillRect(-60,y+23,W51+120,1);
    for(let j=0;j<6;j++){const yy=y+3+hz38(k,j)*18;g.strokeStyle='rgba(90,56,30,.35)';g.beginPath();g.moveTo(-60,yy);for(let x=-60;x<W51+60;x+=20)g.lineTo(x,yy+Math.sin(x*.03+j+k)*2);g.stroke()}}
  /* luz do lampião */
  g.save();g.globalCompositeOperation='lighter';g.fillStyle=rad51(g,150,70,300,[[0,'rgba(255,190,110,.42)'],[.5,'rgba(255,150,70,.12)'],[1,'rgba(0,0,0,0)']]);g.fillRect(-60,-40,W51+120,H51+80);g.restore();
  /* a carta */
  g.save();g.translate(196,104);g.rotate(-.05);g.fillStyle='rgba(0,0,0,.45)';g.fillRect(-60,-74,130,156);g.fillStyle='#efe4c8';g.fillRect(-64,-78,128,154);g.fillStyle='rgba(120,90,50,.12)';for(let k=0;k<30;k++)g.fillRect(-64+hz38(k,51)*128|0,-78+hz38(51,k)*154|0,2,1);
  g.fillStyle='rgba(0,0,0,.08)';g.fillRect(-64,-2,128,2);g.font='italic 8px Georgia,serif';g.fillStyle='#3a2a1a';g.fillText(tr51('Vila da Oliveira, Serra'),-50,-60);
  const lin=Math.min(9,Math.floor(t*1.6));g.strokeStyle='#2a2a4a';g.lineWidth=.7;for(let k=0;k<lin;k++){const y=-44+k*11,w=k===lin-1?((t*1.6)%1)*100:100-(k%3)*10;g.beginPath();g.moveTo(-50,y);for(let x=0;x<w;x+=3)g.lineTo(-50+x,y+Math.sin(x*.9+k)*1.4+(hz38(x,k)-.5));g.stroke()}
  if(t>6){g.font='italic 7px Georgia,serif';g.fillStyle=cA('rgba(40,30,60,',Math.min(1,(t-6)));g.fillText(tr51('— um amigo de longe'),-10,62)}g.restore();
  /* o mapa rabiscado: trinta e duas curvas até uma porteira */
  g.save();g.translate(360,120);g.rotate(.12);g.fillStyle='rgba(0,0,0,.4)';g.fillRect(-44,-54,92,112);g.fillStyle='#e4d4ac';g.fillRect(-48,-58,92,112);g.strokeStyle='#6a3a1a';g.lineWidth=1;
  const nt=Math.min(1,Math.max(0,(t-2)/5));g.beginPath();let px=-30,py=44;g.moveTo(px,py);const N=40;for(let k=1;k<=N*nt;k++){py=44-k*2.2;px=-20+Math.sin(k*.75)*16;g.lineTo(px,py)}g.stroke();
  if(nt>=1){g.strokeStyle='#a0201a';g.lineWidth=1.4;g.beginPath();g.moveTo(px-4,py-4);g.lineTo(px+4,py+4);g.moveTo(px+4,py-4);g.lineTo(px-4,py+4);g.stroke();g.font='italic 7px Georgia,serif';g.fillStyle='#6a3a1a';g.fillText(tr51('o sítio'),px+6,py+2)}
  g.fillStyle='#4a6a3a';for(const[a,b]of[[18,-30],[24,-20],[-38,10],[14,20]]){g.fillRect(a,b-6,1,6);g.fillRect(a-3,b-6,7,1)}g.restore();
  /* chave, pinhão, envelope rasgado e a xícara fumegando */
  chave51(g,104,168,1.3,1,.4+.3*Math.sin(t*2));pinhao51(g,300,196,1.3,1,-.4);envelope51(g,84,58,1,.9);
  g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(424,40,18,7,0,0,7);g.fill();g.fillStyle='#e8e0d0';g.beginPath();g.ellipse(420,34,16,7,0,0,7);g.fill();g.fillStyle='#3a1e0e';g.beginPath();g.ellipse(420,33,12,4.5,0,0,7);g.fill();
  for(let k=0;k<5;k++){const ph=(t*.35+k/5)%1;g.fillStyle=cA('rgba(255,240,220,',.16*(1-ph));g.beginPath();g.ellipse(420+Math.sin(ph*6+k)*5,28-ph*40,3+ph*6,5+ph*5,0,0,7);g.fill()}
  /* poeira dançando na luz */
  for(let i=0;i<30;i++){const x=80+hz38(i,61)*200+Math.sin(t*.5+i)*8,y=20+hz38(61,i)*140+Math.cos(t*.4+i)*6;g.fillStyle=cA('rgba(255,220,160,',.25+.25*Math.sin(t*2+i));g.fillRect(x|0,y|0,1,1)}
  g.restore();pos51(g,t,.8,.04,'#503018')}
/* ---------------- 5. Serra acima, ao amanhecer ---------------- */
function cume51(seed,y0,amp,f){return x=>y0-amp*(.55*Math.sin(x*f+seed)+.3*Math.sin(x*f*2.3+seed*3)+.15*Math.sin(x*f*5.1+seed*7))}
function camadaMonte51(g,fy,cor,ox){g.fillStyle=cor;g.beginPath();g.moveTo(-10,H51+40);for(let x=-10;x<=W51+10;x+=4)g.lineTo(x,fy(x+ox));g.lineTo(W51+10,H51+40);g.fill()}
function nevoa51(g,y,h,a,t,v,cor='255,230,220'){for(let i=0;i<5;i++){const x=((i*140+t*v)%(W51+300))-150;g.fillStyle=rad51(g,x,y,160,[[0,cA('rgba('+cor+',',a)],[1,`rgba(${cor},0)`]]);g.save();g.translate(x,y);g.scale(1,h/160);g.translate(-x,-y);g.fillRect(x-160,y-160,320,320);g.restore()}}
function i51serra(t){res38(W51,H51);const g=g31,d=ease38(t/9.6),oy=Math.round(26-d*34),sol=Math.min(1,t/7);
  g.fillStyle=lin51(g,0,-40+oy,0,170+oy,[[0,lerpC('#0e1430','#2a4a7a',sol)],[.45,lerpC('#3a2a5a','#a86a8a',sol)],[.75,lerpC('#7a3a4a','#f0a070',sol)],[1,lerpC('#c86a4a','#ffe0a0',sol)]]);g.fillRect(0,0,W51,H51);
  /* estrelas indo embora */for(let i=0;i<60;i++){const a=(1-sol)*(.4+.4*Math.sin(t*3+i));if(a<=0)continue;g.fillStyle=cA('rgba(255,255,255,',a);g.fillRect(hz38(i,71)*W51|0,(hz38(71,i)*70+oy-20)|0,1,1)}
  /* o sol nascendo atrás da serra, com raios */
  const sx=330,sy=150-sol*58+oy;brilho51(g,sx,sy,170,'rgba(255,190,120,A)',.55);g.fillStyle='#fff4d0';g.beginPath();g.arc(sx,sy,11,0,7);g.fill();brilho51(g,sx,sy,40,'rgba(255,250,220,A)',.8);
  g.save();g.globalCompositeOperation='lighter';for(let k=0;k<9;k++){const a=-Math.PI/2+(k-4)*.24+Math.sin(t*.2+k)*.03;g.fillStyle=cA('rgba(255,220,160,',.05*sol);g.beginPath();g.moveTo(sx,sy);g.lineTo(sx+Math.cos(a-.05)*400,sy+Math.sin(a-.05)*400);g.lineTo(sx+Math.cos(a+.05)*400,sy+Math.sin(a+.05)*400);g.fill()}g.restore();
  /* cinco serras, cada vez mais perto e mais escuras, com neblina entre elas */
  const P=[['#8a7aa0','#d8a8b0',112,10,.012,1,.05],['#6a6a90','#b88a9a',124,16,.016,2,.1],['#4a5a7a','#7a7a8a',136,22,.02,3,.18],['#2a4050','#4a5a5a',150,24,.026,4,.3],['#122430','#203430',168,20,.034,5,.5]];
  P.forEach(([c0,c1,y0,amp,f,sd,pp],k)=>{camadaMonte51(g,cume51(sd*1.7,y0+oy*(.6+k*.12),amp,f),lerpC(c0,c1,sol*.6),t*pp*3);
    if(k===1){/* a cidade lá embaixo, apagando as luzes */const cy=y0+oy*(.6+k*.12)+18;for(let i=0;i<70;i++){const x=20+hz38(i,81)*150,y=cy+hz38(81,i)*10;if(hz38(i,82)<1-sol*.8){g.fillStyle=hz38(i,83)<.7?'rgba(255,200,120,.8)':'rgba(255,255,255,.7)';g.fillRect(x|0,y|0,1,1)}}brilho51(g,95,cy+5,70,'rgba(255,170,90,A)',.25*(1-sol))}
    if(k<4)nevoa51(g,y0+oy*(.6+k*.12)+8,16,.18+.1*sol,t,6+k*3)});
  /* a estrada serpenteando no morro da direita, e o carro subindo */
  const rp=k=>{const y=214+oy-k*62,x=318+Math.sin(k*Math.PI*7.5)*42*(1-k*.45);return[x,y]};
  g.save();g.lineCap='round';g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=3.5;g.beginPath();for(let k=0;k<=1;k+=.003){const[x,y]=rp(k);k?g.lineTo(x,y+1):g.moveTo(x,y+1)}g.stroke();
  g.strokeStyle=lerpC('#26262e','#6a5e52',sol);g.lineWidth=2;g.beginPath();for(let k=0;k<=1;k+=.003){const[x,y]=rp(k);k?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();
  g.strokeStyle=cA('rgba(255,240,200,',.15+.2*sol);g.lineWidth=.6;g.setLineDash([2,3]);g.beginPath();for(let k=0;k<=1;k+=.003){const[x,y]=rp(k);k?g.lineTo(x,y-.5):g.moveTo(x,y-.5)}g.stroke();g.restore();
  const ck=Math.min(.97,.05+d*.85),[cx,cy]=rp(ck),[nx]=rp(ck+.004),esq=nx<cx;g.save();g.translate(cx,cy+1);g.scale((esq?1:-1)*.16,.16);sedan51(g,-41,0,t,{farol:1-sol*.8,freio:.4});g.restore();
  for(let i=0;i<14;i++){const k=hz38(i,151),[x,y]=rp(k);const dx=(hz38(151,i)-.5)*70;arauc38(x+dx,y+4,8+hz38(i,152)*8,'#0e1c1a','#16302a',false)}
  /* araucárias recortadas na frente */
  const fy=cume51(5*1.7,168+oy*(1.08),20,.034);for(let i=0;i<7;i++){const x=(i*71+10)%250,y=fy(x)+8+(i%3)*5;arauc38(x,y+4,24+(i%4)*9,'#0a1614','#12241e',i%3===0)}
  
  g.fillStyle=lin51(g,0,170+oy,0,H51,[[0,'rgba(6,10,14,0)'],[1,'rgba(6,10,14,.7)']]);g.fillRect(0,170+oy,W51,H51);
  /* bando de pássaros */for(let i=0;i<7;i++){const bx=((t*22+i*14)%560)-40,by=60+oy+i*3+Math.sin(t*2+i)*2,a=Math.floor(t*6+i)%2;g.fillStyle='#2a2030';g.fillRect(bx|0,by|0,1,1);g.fillRect((bx-2)|0,(by-a)|0,2,1);g.fillRect((bx+1)|0,(by-a)|0,2,1)}
  pos51(g,t,.5,.035,lerpC('#2a2050','#ffb080',sol))}
/* ---------------- 6. A porteira ---------------- */
function casaVelha51(g,x,y,l){const w=lerpC('#8a8070','#e8dcc0',l),w2=lerpC('#6a6050','#c8b898',l),tel=lerpC('#5a2a1a','#b85a3a',l),tel2=lerpC('#3a1a10','#8a3a22',l);
  g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x-2,y,70,3);px51(g,x,y-26,66,26,w);px51(g,x,y-26,66,2,w2);for(let k=0;k<8;k++)px51(g,x+hz38(k,91)*60,y-22+hz38(91,k)*18,4,3,w2);
  g.fillStyle=tel;g.beginPath();g.moveTo(x-6,y-26);g.lineTo(x+33,y-46);g.lineTo(x+72,y-26);g.fill();for(let r=0;r<5;r++)px51(g,x-4+r*4,y-28-r*4,70-r*8,1,tel2);for(const[a,b]of[[20,-36],[44,-32],[30,-30]])px51(g,x+a,y+b,5,3,'#2a1810');
  px51(g,x+8,y-20,12,12,'#2a2018');px51(g,x+9,y-19,5,10,'#3a3a40');px51(g,x+20,y-19,3,10,'#5a4030');px51(g,x+44,y-20,12,12,'#2a2018');px51(g,x+28,y-18,10,18,'#3a2818');px51(g,x+29,y-18,1,18,'#5a4030');
  for(let k=0;k<14;k++){const gx=x-4+k*5.4;g.fillStyle=lerpC('#2a4020','#6a9a3a',l);g.fillRect(gx|0,y-4-(k%3)*2,3,4+(k%3)*2)}}
function costas51(g,x,y,s,fase,anda){g.save();g.translate(Math.round(x),Math.round(y));g.scale(s,s);const p=anda?Math.sin(fase*7):0;
  g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(0,0,8,2.2,0,0,7);g.fill();
  px51(g,-4,-11+(p>0?-1:0),3,11,'#2a3a5a');px51(g,1,-11+(p<0?-1:0),3,11,'#2a3a5a');px51(g,-4,-1,3,1,'#2a1a10');px51(g,1,-1,3,1,'#2a1a10');
  px51(g,-5,-22,10,12,'#b8402e');px51(g,-7,-21+p,2,8,'#b8402e');px51(g,5,-21-p,2,8,'#b8402e');px51(g,-7,-13+p,2,2,'#d8a078');px51(g,5,-13-p,2,2,'#d8a078');
  px51(g,-4,-21,8,9,'#6a4426');px51(g,-4,-21,8,1,'#8a5a32');px51(g,-3,-16,6,1,'#4a2e18');px51(g,-1,-14,2,2,'#c8a040');
  px51(g,-3,-27,6,6,'#3a2414');px51(g,-7,-28,14,2,'#d8a848');px51(g,-4,-32,8,4,'#e8c060');px51(g,-4,-29,8,1,'#a85a2a');
  px51(g,5,-21,1,9,'rgba(255,230,160,.6)');px51(g,4,-32,1,4,'rgba(255,240,180,.7)');g.restore()}
function i51porteira(t,tit){res38(W51,H51);const g=g31,sol=1,sway=Math.sin(t*.8);
  const ab=tit?1:ease38((t-6.2)/2.2),eu=!tit;
  g.fillStyle=tit?lin51(g,0,0,0,150,[[0,'#1a2050'],[.4,'#6a4a7a'],[.75,'#e08060'],[1,'#ffc880']]):lin51(g,0,0,0,150,[[0,'#4a86c0'],[.55,'#9ac0d8'],[.85,'#f0d8a8'],[1,'#ffe8b8']]);g.fillRect(0,0,W51,H51);
  const sx=tit?360:400,sy=tit?112:38;brilho51(g,sx,sy,200,'rgba(255,220,150,A)',.6);g.fillStyle='#fffbe8';g.beginPath();g.arc(sx,sy,12,0,7);g.fill();brilho51(g,sx,sy,34,'rgba(255,255,235,A)',.9);
  for(let i=0;i<4;i++){const cx=((i*150+t*4)%(W51+200))-100,cy=26+i*9;for(const[dx,dy,r]of[[0,0,9],[12,-4,11],[25,-1,9],[36,2,7],[-10,2,7]]){g.fillStyle='#c8d4e4';g.beginPath();g.arc(cx+dx,cy+dy+2,r,0,7);g.fill()}for(const[dx,dy,r]of[[0,0,9],[12,-4,11],[25,-1,9],[36,2,7],[-10,2,7]]){g.fillStyle='#ffffff';g.beginPath();g.arc(cx+dx-1,cy+dy-1,r-1.5,0,7);g.fill()}px51(g,cx-18,cy+6,62,3,'#b8c6d8')}
  camadaMonte51(g,cume51(2,112,12,.014),'#8aa0b8',t*.3);camadaMonte51(g,cume51(5,124,10,.02),'#6a8aa0',t*.6);
  for(let i=0;i<12;i++){const x=(i*43+10)%W51;arauc38(x,cume51(5,124,10,.02)(x+t*.6)+4,14+(i%3)*4,'#4a6a7a','#5a7a8a',false)}
  nevoa51(g,128,14,.5,t,5,'255,245,230');
  /* morro do sítio, a casa velha e o caminho */
  g.fillStyle='#6a9a4a';g.beginPath();g.moveTo(-10,H51);g.lineTo(-10,140);g.quadraticCurveTo(200,118,W51+10,138);g.lineTo(W51+10,H51);g.fill();
  for(let y=132;y<H51;y+=1)if(y%3===0){g.fillStyle=y%6?'rgba(40,80,20,.10)':'rgba(255,255,200,.06)';g.fillRect(0,y,W51,1)}for(let i=0;i<220;i++){const x=hz38(i,101)*W51,y=134+hz38(101,i)*90;g.fillStyle=hz38(i,102)<.5?'#4e7e30':'#7aaa48';g.fillRect(x|0,y|0,2+(hz38(i,103)*3|0),1);g.fillRect((x+1)|0,(y-1)|0,1,1)}for(let i=0;i<10;i++){const x=120+hz38(i,104)*140,y=134+hz38(104,i)*8;g.fillStyle='#3e6a2a';g.beginPath();g.ellipse(x,y,7+hz38(i,105)*6,4,0,0,7);g.fill();g.fillStyle='#5a8a3a';g.beginPath();g.ellipse(x-1,y-1.5,5,2.5,0,0,7);g.fill()}arauc38(140,134,46,'#2a4a2a','#3a5a32',true);arauc38(268,132,36,'#2e4e2c','#3e6034',true)
  casaVelha51(g,170,136,1);
  g.fillStyle='#b89a6a';g.beginPath();g.moveTo(232,224);g.quadraticCurveTo(248,170,206,138);g.lineTo(212,138);g.quadraticCurveTo(262,170,272,224);g.fill();
  nevoa51(g,146,10,.35,t,8,'255,250,235');
  /* ipê amarelo, soltando flor */
  px51(g,402,92,5,64,'#4a3022');px51(g,402,92,2,64,'#6a4a32');g.strokeStyle='#4a3022';g.lineWidth=2;g.beginPath();g.moveTo(404,110);g.lineTo(386,94);g.moveTo(405,104);g.lineTo(424,88);g.stroke();
  for(let i=0;i<46;i++){const a=hz38(i,111)*Math.PI*2,r=hz38(111,i)*30,x=405+Math.cos(a)*r*1.3+sway*1.5,y=82+Math.sin(a)*r*.7;g.fillStyle=hz38(i,112)<.3?'#d8a010':hz38(i,112)<.7?'#f8c818':'#ffe870';g.beginPath();g.arc(x,y,4+hz38(i,113)*3,0,7);g.fill()}
  for(let i=0;i<14;i++){const ph=(t*.12+hz38(i,114))%1,x=390+hz38(114,i)*40-ph*120+Math.sin(t*2+i)*6,y=90+ph*120;g.fillStyle='#ffd830';g.fillRect(x|0,y|0,2,1)}
  /* cerca de arame e a porteira */
  const fy=168;for(let x=-10;x<W51;x+=46){if(x>200&&x<300)continue;px51(g,x,fy-26,4,28,'#5a3e26');px51(g,x,fy-26,1,28,'#7a5a36')}
  g.strokeStyle='rgba(60,50,40,.8)';g.lineWidth=1;for(const dy of[-20,-12]){g.beginPath();g.moveTo(-10,fy+dy);g.lineTo(212,fy+dy);g.moveTo(296,fy+dy);g.lineTo(W51,fy+dy);g.stroke()}
  px51(g,206,fy-36,8,40,'#4a3220');px51(g,206,fy-36,2,40,'#6a4a2c');px51(g,292,fy-36,8,40,'#4a3220');px51(g,292,fy-36,2,40,'#6a4a2c');px51(g,204,fy-38,12,3,'#3a2414');px51(g,290,fy-38,12,3,'#3a2414');
  const gw=78*Math.cos(ab*1.25);g.save();g.translate(214,fy);const cor=(k)=>k%2?'#8a6a44':'#9a7a50';for(let k=0;k<5;k++){px51(g,0,-30+k*7,gw,3,cor(k));px51(g,0,-30+k*7,gw,1,'#b8986a')}
  g.strokeStyle='#7a5a38';g.lineWidth=3;g.beginPath();g.moveTo(2,-2);g.lineTo(gw-2,-28);g.stroke();px51(g,gw-3,-32,3,34,'#6a4a2c');g.restore();
  if(ab<.05){g.strokeStyle='#5a5a60';g.lineWidth=1.5;g.beginPath();for(let k=0;k<6;k++)g.lineTo(288+(k%2)*3,fy-24+k*3);g.stroke();px51(g,286,fy-12,6,6,'#4a4a52');px51(g,287,fy-11,4,1,'#8a8a92')}
  /* você chegando de mochila, destranca e entra */
  if(eu){let x,y,s,anda=true;if(t<4.6){const k=ease38(t/4.6);x=250;y=232-k*58;s=2.1-k*.6}else if(t<8.4){x=250;y=174;s=1.5;anda=false}else{const k=ease38((t-8.4)/4.4);x=250-k*36;y=174-k*36;s=1.5-k*.9}
    if(t>4.8&&t<6.2)brilho51(g,286,fy-10,10,'rgba(255,250,220,A)',.9*Math.sin((t-4.8)/1.4*Math.PI));costas51(g,x,y,s,t,anda)}
  /* capim alto balançando na frente */
  for(let i=0;i<260;i++){const x=hz38(i,121)*W51,h=8+hz38(121,i)*26,b=H51-hz38(i,122)*20,sw=Math.sin(t*1.6+x*.05)*3*(h/30);g.strokeStyle=hz38(i,123)<.5?'#4a7a2e':'#6a9a3a';g.lineWidth=1;g.beginPath();g.moveTo(x,b);g.quadraticCurveTo(x+sw*.3,b-h*.5,x+sw,b-h);g.stroke();if(hz38(i,124)<.08){g.fillStyle=hz38(i,125)<.5?'#ffffff':'#f8d040';g.fillRect((x+sw-1)|0,(b-h-1)|0,2,2)}}
  /* raios de sol e poeira dourada */
  g.save();g.globalCompositeOperation='lighter';for(let k=0;k<5;k++){const x0=sx-k*70;g.fillStyle=lin51(g,x0,0,x0-160,H51,[[0,'rgba(255,230,170,.06)'],[1,'rgba(255,230,170,0)']]);g.beginPath();g.moveTo(x0,0);g.lineTo(x0+20,0);g.lineTo(x0-140,H51);g.lineTo(x0-180,H51);g.fill()}g.restore();
  for(let i=0;i<40;i++){const x=(hz38(i,131)*W51+t*6+Math.sin(t*.6+i)*10)%W51,y=40+hz38(131,i)*150+Math.cos(t*.5+i)*8;g.fillStyle=cA('rgba(255,240,190,',.35+.35*Math.sin(t*2.5+i));g.fillRect(x|0,y|0,1,1)}
  if(tit){g.save();g.globalCompositeOperation='multiply';g.fillStyle='rgba(255,170,120,.35)';g.fillRect(0,0,W51,H51);g.restore();
    for(let i=0;i<26;i++){const x=hz38(i,141)*W51+Math.sin(t*.7+i)*12,y=150+hz38(141,i)*60+Math.cos(t*.9+i*2)*6,a=Math.max(0,Math.sin(t*1.8+i*1.3));if(a<.1)continue;brilho51(g,x,y,5,'rgba(220,255,120,A)',a*.7);g.fillStyle=cA('rgba(240,255,170,',a);g.fillRect(x|0,y|0,1,1)}
    g.fillStyle=lin51(g,0,0,0,70,[[0,'rgba(10,10,30,.55)'],[1,'rgba(10,10,30,0)']]);g.fillRect(0,0,W51,70)}
  pos51(g,t,tit?.6:.4,.03,tit?'#ff9a60':'#ffd8a0')}
/* ---------------- no roteiro: mesmas falas, mesmos tempos da trilha ---------------- */
ROT38[0].f=i51cidade;ROT38[1].f=i51carro;ROT38[2].f=i51banco;ROT38[3].f=i51carta;ROT38[4].f=i51serra;ROT38[5].f=i51porteira;
CENAS31.length=0;for(const c of ROT38)CENAS31.push(c);
i38porteira=i51porteira;
