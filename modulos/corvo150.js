/* =============== 150: o "xô!" derruba (e dá a dica do espantalho) =============== */
{let Q=null,ult=-1e9;const PENSA=tx148('Eu deveria fazer um espantalho…','I should build a scarecrow…'),XO=tx148('Xô!','Shoo!');
const temEsp=()=>S.o.indexOf(ESP49)>=0;
function tomba(dir){const now=performance.now();if(Q||now-ult<30000||P.montado||temEsp()||RIDE148)return;ult=now;
  Q={t:now,d:dir,bateu:false,careca:null};try{const v=S.visual;if(v&&v.forma!=='nenhum')Q.careca=quadro47(Object.assign({},v,{forma:'nenhum'}),'down_parado0','eu')}catch(e){}
  P.target=null;P.path=null;busy=2100;la152('xo',{var:.03});setTimeout(()=>la152('escorrega',{var:.03}),60);setTimeout(()=>la152('ideia',{var:0}),1650)}
{const _a=addFx;addFx=function(tx,ty,txt){if(txt==='Xô!'){const c=CORVOS49[0];tomba(c&&c.x>S.px?-1:1);arguments[2]=t148(XO)}return _a.apply(this,arguments)}}
/* chapéu de palha que sai voando */
const CHAPEU=tela140(32,20,(g,R)=>{R(2,12,28,5,'#5a3a18');R(3,12,26,3,'#d8a848');R(4,12,24,1,'#f0cc70');R(8,3,16,10,'#5a3a18');R(9,4,14,8,'#e8c060');R(10,4,8,2,'#f8dc90');R(9,9,14,3,'#a8482a');R(9,9,14,1,'#d0683a')});
const ease=k=>k*k*(3-2*k);
function pose(e){ /* [inclinação, altura, tremida] */
  if(e<220){const k=e/220;return[.55*ease(k),Math.sin(k*Math.PI*.5)*7,0]}
  if(e<430){const k=(e-220)/210;return[.55+.97*k*k,7*(1-k*k),0]}
  if(e<620){const k=(e-430)/190;return[1.52-Math.sin(k*Math.PI)*.16,Math.sin(k*Math.PI)*2.5,0]}
  if(e<1150)return[1.52,0,0];
  if(e<1550){const k=(e-1150)/400;return[1.52*(1-ease(k)),Math.sin(k*Math.PI)*3,0]}
  if(e<1950)return[0,0,Math.sin(e/28)*1.3];
  return[0,0,0]}
function desenhaQueda(now){const e=now-Q.t,[a,h,tr]=pose(e),d=Q.d,x=S.px,y=S.py;
  if(!Q.bateu&&e>=430){Q.bateu=true;SHK={t:now+220,a:1.6};vib([30,40,20]);la152('tombo_eu',{var:.02});la152('tonto',{var:0,vol:.9});burst(x+d*14,y-1,18,['#e0d0b0','#c8b48c','#a8906a'],{w:24,h:3,sp:.09,up:.03,g:.00005,life:650})}
  ctx.fillStyle='rgba(20,30,20,.3)';ctx.beginPath();ctx.ellipse(x+d*Math.sin(a)*8,y-.5,5.5*DK*(1+a*.55),1.8*DK,0,0,7);ctx.fill();
  const voando=e<1900,img=voando&&Q.careca?Q.careca:quadroEu({dir:'down',t:e>1150?0:700,pisca:e>430&&e<1150});
  if(img){ctx.save();ctx.translate(x+tr,y-h);ctx.rotate(d*a);ctx.drawImage(img,-12,-30.5,24,32);ctx.restore()}
  if(Q.careca&&voando){let hx,hy,r;const topo=y-25;
    if(e<650){const k=e/650;hx=x+d*k*30;hy=topo+22*k*k-Math.sin(k*Math.PI)*26;r=d*k*9}
    else if(e<1450){hx=x+d*30;hy=topo+22;r=d*9+Math.sin((e-650)/80)*.25*Math.max(0,1-(e-650)/500)}
    else{const k=ease((e-1450)/450);hx=x+d*30*(1-k);hy=topo+22*(1-k)-Math.sin(k*Math.PI)*14;r=d*9*(1-k)}
    ctx.save();ctx.translate(hx,hy);ctx.rotate(r);ctx.drawImage(CHAPEU,-8,-7,16,10);ctx.restore()}
  if(e>500&&e<1150)for(let i=0;i<3;i++){const g=e/150+i*2.09,sx=x+d*22+Math.cos(g)*7,sy=y-13+Math.sin(g)*2.5;ctx.fillStyle='#2a1608';ctx.beginPath();ctx.arc(sx,sy,2,0,7);ctx.fill();ctx.fillStyle='#ffd65a';ctx.beginPath();ctx.arc(sx,sy,1.2,0,7);ctx.fill()}}
{const _dp=drawPlayer;drawPlayer=function(now){if(Q&&performance.now()-Q.t<2100&&!P.desmaio)return desenhaQueda(performance.now());return _dp.apply(this,arguments)}}
function balaoPensa(now){const e=now-Q.t-1600;if(e<0)return;const k=Math.min(1,e/260),fim=Math.min(1,(3600-e)/300),pop=1+Math.sin(k*Math.PI)*.12;
  ctx.save();ctx.globalAlpha=Math.max(0,Math.min(k,fim));ctx.font='700 5px "Fira",sans-serif';ctx.textAlign='center';const txt=t148(PENSA),w=ctx.measureText(txt).width/2+7,cx=Math.max(camX+w+6,Math.min(camX+VW-w-6,S.px)),cy=S.py-46;
  const bola=(x,y,r)=>{ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.stroke();ctx.fill()};ctx.strokeStyle='#3a2414';ctx.lineWidth=1.4;ctx.fillStyle='#fffaf0';
  bola(S.px+1,S.py-30,1.4);bola(S.px+3,S.py-34.5,2.4);
  ctx.translate(cx,cy);ctx.scale(pop*k,pop*k);const nuvem=m=>{ctx.beginPath();const n=Math.max(6,w/5|0);for(let i=0;i<=n;i++){const x=-w+2*w*i/n;ctx.moveTo(x+6+m,-4);ctx.arc(x,-4,6+m,0,7);ctx.moveTo(x+6+m,4);ctx.arc(x,4,6+m,0,7)}ctx.rect(-w-m,-4-m,2*w+2*m,8+2*m)};
  ctx.fillStyle='#3a2414';nuvem(.8);ctx.fill();ctx.fillStyle='#fffaf0';nuvem(0);ctx.fill();ctx.fillStyle='#3a2414';ctx.fillText(txt,0,2);ctx.restore()}
{const _dc=desenharColeta;desenharColeta=function(now,list){const r=_dc.apply(this,arguments);if(Q){const n=performance.now();if(n-Q.t>5300)Q=null;else if(MAP===S)list.push({b:1e6+8,d:()=>Q&&balaoPensa(performance.now())})}return r}}
window.__t150={tomba:d=>{ult=-1e9;tomba(d||1)}};}
