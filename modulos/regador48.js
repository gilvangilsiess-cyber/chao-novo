/* ================= REGADOR 48: regador desenhado no pixel do boneco, inclina de verdade e a água cai em arco até o canteiro ================= */
const GOTAS48=[];let ULT48=0;
function regadorK48(now){if(P.swingItem!=='can'||!P.swing)return-1;const k=(now-P.swing)/durSwing('can');return k>=0&&k<=1?k:-1}
const ease48=t=>t<0?0:t>1?1:t*t*(3-2*t);
function inclina48(k){return k<.22?ease48(k/.22):k<.8?1:1-ease48((k-.8)/.2)}
/* desenho do regador de lado, virado pra direita, origem na alça */
function canLado48(C){const r=(x,y,w,h,c)=>{C.fillStyle=c;C.fillRect(x,y,w,h)};
  const O='#123a5e',B='#2f7fc8',Bl='#62a8e8',Bd='#1f5a96',H='#d8f0ff',Mt='#8a96a2',Ml='#d0d8de';
  r(-3,-6,6,1,O);r(-4,-5,1,2,O);r(3,-5,1,2,O);                 /* alça */
  r(-5,-3,10,1,O);r(-6,-2,1,6,O);r(5,-2,1,6,O);r(-5,4,10,1,O); /* contorno */
  r(-5,-2,10,6,B);r(-5,-2,10,1,Bl);r(-5,3,10,1,Bd);r(-4,-1,1,3,H);r(-3,-1,1,1,Bl);r(2,2,3,1,Bd); /* corpo */
  r(5,1,2,2,O);r(7,0,2,2,O);r(9,-1,2,2,O);r(6,1,1,1,Bd);r(8,0,1,1,Bd);r(10,-1,1,1,B);              /* bico */
  r(11,-3,2,4,Mt);r(11,-3,1,4,Ml);r(13,-3,1,4,'#5a6470')}                                          /* crivo */
function canFrente48(C,abre){const r=(x,y,w,h,c)=>{C.fillStyle=c;C.fillRect(x,y,w,h)};const O='#123a5e',B='#2f7fc8',Bl='#62a8e8',Bd='#1f5a96',H='#d8f0ff';
  r(-2,-7,4,1,O);r(-3,-6,1,2,O);r(2,-6,1,2,O);r(-4,-4,8,1,O);r(-5,-3,1,6,O);r(4,-3,1,6,O);r(-4,3,8,1,O);
  r(-4,-3,8,6,B);r(-4,-3,8,1,Bl);r(-4,2,8,1,Bd);r(-3,-2,1,3,H);r(-1,3,2,2+abre,O);r(-2,4+abre,4,2,'#8a96a2');r(-2,4+abre,1,2,'#d0d8de')}
const SC48=.55;
function pose48(dir,k){const t=inclina48(k),side=dir==='left'?-1:1;
  if(dir==='left'||dir==='right')return{x:S.px+side*7,y:S.py-7.5*DK+t*1,side,ang:t*.6,lado:1};
  if(dir==='down')return{x:S.px+5,y:S.py-6.5*DK+t*.8,side:1,ang:0,lado:0,abre:Math.round(t*2)};
  return{x:S.px+4,y:S.py-13*DK-t*1.5,side:1,ang:0,lado:0,abre:Math.round(t*2),cima:1}}
function pontaBico48(dir,k){const q=pose48(dir,k);
  if(q.lado){const lx=13.5*SC48,ly=-1*SC48,ca=Math.cos(q.ang),sa=Math.sin(q.ang);return[q.x+q.side*(lx*ca-ly*sa),q.y+(lx*sa+ly*ca)]}
  if(q.cima)return[q.x,q.y-(5+q.abre)*SC48];return[q.x,q.y+(5+q.abre)*SC48]}
function desenhaCan48(now,camada){const k=regadorK48(now);if(k<0)return;const d=S.dir,up=d==='up';
  if(camada==='atras'&&!up||camada==='frente'&&up)return;const q=pose48(d,k);
  ctx.save();ctx.imageSmoothingEnabled=false;ctx.translate(q.x,q.y);
  if(q.lado){ctx.scale(q.side*SC48,SC48);ctx.rotate(q.ang);canLado48(ctx);ctx.restore();try{maoW(q.x,q.y-3)}catch(e){}}
  else if(!q.cima){ctx.scale(SC48,SC48);canFrente48(ctx,q.abre);ctx.restore();try{maoW(q.x-1,q.y-3)}catch(e){}}
  else{ctx.scale(SC48,-SC48);canFrente48(ctx,q.abre);ctx.restore()}}
/* água: gotas com gravidade saindo do crivo e caindo no alvo */
function agua48(now){const k=regadorK48(now);const dt=Math.min(40,now-(ULT48||now));ULT48=now;
  if(k>.24&&k<.84&&!MAP.interior){const[tx,ty]=alvo(),ex=tx*TS+8,ey=ty*TS+10,[sx,sy]=pontaBico48(S.dir,k);
    const n=Math.max(1,Math.round(dt/9));for(let j=0;j<n;j++){const T=210+Math.random()*60,g=.00022,jx=(Math.random()-.5)*5,jy=(Math.random()-.5)*2.5;
      GOTAS48.push({x:sx+(Math.random()-.5)*1.2,y:sy,vx:(ex+jx-sx)/T,vy:(ey+jy-sy)/T-.5*g*T,g,t:0,T,ex:ex+jx,ey:ey+jy})}}
  ctx.save();for(let i=GOTAS48.length-1;i>=0;i--){const q=GOTAS48[i];q.t+=dt;q.x+=q.vx*dt;q.vy+=q.g*dt;q.y+=q.vy*dt;
    if(q.t>=q.T){if(Math.random()<.35)burst(q.ex,q.ey,1,['#cfeaff','#9fd4ff'],{sp:.04,up:.03,life:220,w:1.2,h:1.2});GOTAS48.splice(i,1);continue}
    const a=q.t/q.T;ctx.globalAlpha=.9;ctx.fillStyle=a<.5?'#e4f4ff':'#9fd2ff';ctx.fillRect(q.x-.45,q.y-.7,.9,1.4)}
  if(k>.3&&k<.9&&!MAP.interior){const[tx,ty]=alvo(),ex=tx*TS+8,ey=ty*TS+10,rr=2+((now/110)%3);ctx.globalAlpha=.55*(1-((now/110)%3)/3);ctx.strokeStyle='#d8f0ff';ctx.lineWidth=.5;ctx.beginPath();ctx.ellipse(ex,ey+1,rr,rr*.4,0,0,7);ctx.stroke()}
  ctx.restore();if(GOTAS48.length>160)GOTAS48.splice(0,GOTAS48.length-160)}
/* liga no lugar do jato e do regador antigos */
jatoRegador=function(now){try{if(!(S.dir==='up'&&regadorK48(now)>=0))agua48(now)}catch(e){}};
{const _ds=drawSwing;drawSwing=function(now,k,tp,sy){if(P.swingItem==='can')return;return _ds.apply(this,arguments)}}
{const _dp=drawPlayer;drawPlayer=function(now){try{desenhaCan48(now,'atras');if(S.dir==='up'&&regadorK48(now)>=0)agua48(now)}catch(e){}const r=_dp.apply(this,arguments);try{desenhaCan48(now,'frente')}catch(e){}return r}}
