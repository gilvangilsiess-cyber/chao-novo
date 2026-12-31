/* ===== v155 · FONTE 166: a fonte termal da Trilha Velha =====
   Arte pronta em icones/fonte (pintada ponto a ponto, na densidade do jogo). Aqui: água viva, vapor, capivaras,
   a troca de roupa atrás do biombo, o banho, o cochilo dentro d'água e a volta. */
{const T=(pt,en)=>tx148(pt,en),tr=s=>t148(s),OX=56,OY=416,ux=x=>OX+x/2,uy=y=>OY+y/2;
const IM={};let CARGA=0,MASC=null,CAU=null,CAUT=0;const PUFF=[];
function carrega(){if(CARGA)return;CARGA=1;for(const k of['fundo','frente','biombo','mascara','caustica','capivara']){const i=new Image();i.onload=()=>{(i.decode?i.decode():Promise.resolve()).then(()=>IM[k]=i,()=>IM[k]=i)};i.onerror=()=>{CARGA=0};i.src='icones/fonte/'+k+'.webp'}
  for(let k=0;k<3;k++){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');for(let j=0;j<9;j++){const a=j*2.4+k,d=j?13:0,x=32+Math.cos(a)*d,y=32+Math.sin(a)*d*.8,r=13+((j*7+k*5)%6);const G=g.createRadialGradient(x,y,0,x,y,r);G.addColorStop(0,'rgba(255,255,255,.34)');G.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=G;g.fillRect(0,0,64,64)}PUFF.push(c)}}
/* ---------- lugar no mapa ---------- */
for(let y=28;y<=31;y++)for(let x=4;x<=13;x++){const i=idx(x,y);TRILHA.o[i]='';delete TRILHA.hp[i];if(TRILHA.g[i]==='g')TRILHA.g[i]='p'}
for(let x=5;x<=11;x++){const i=idx(x,32);if(TRILHA.o[i]){TRILHA.o[i]='';delete TRILHA.hp[i]}}
const duro=(x,y)=>(x>=5&&x<=12&&y>=27&&y<=30)||((x===4||x===5)&&(y===28||y===29))||(x===13&&y===28);
{const _s=solid;solid=function(tx,ty){if(MAP===TRILHA&&ty>=27&&ty<=30&&duro(tx,ty))return true;return _s.apply(this,arguments)}}
const naFonte=(x,y)=>MAP===TRILHA&&((x>=5&&x<=12&&y>=26&&y<=31)||(x>=4&&x<=5&&y>=28&&y<=30)||(x===13&&y>=28&&y<=30));
{const _i=intencao;intencao=function(tx,ty){if(naFonte(tx,ty))return{v:'Banhar',p:12};return _i.apply(this,arguments)}}
{const _u=usarAgora;usarAgora=function(tx,ty){if(busy<=0&&!P.fish&&naFonte(tx,ty)){entra();return}return _u.apply(this,arguments)}}
/* ---------- roupa de banho: feita em cima do próprio boneco ---------- */
let SW=null,SWK='';
function roupaBanho(){const v=v47(S.visual||visualPadrao()),k=JSON.stringify(v);if(SW&&SWK===k)return SW;const PL=VIS.pele[v.pele]||VIS.pele.clara,ela=v.estilo==='menina',MA=['#7a1e4a','#a8326a','#d84f8c','#f07fb0','#ffb8d4'],SU=['#6fe0e0','#1f8ea0','#0f5262'];
  /* tinge as peças com cores-marca e depois decide, ponto a ponto, o que é pele e o que é roupa de banho */
  const MK={r:['#01fa02','#02fa02','#03fa02','#04fa02','#05fa02'],c:['#fa0103','#fa0203','#fa0303'],b:['#0302fa','#0402fa','#0502fa','#0602fa','#0702fa']};
  VIS.roupa.__banho=MK.r;CALCA46.__banho=MK.c;BOTA46.__banho=MK.b;const v2=Object.assign({},v,{forma:'nenhum',roupa:'__banho',calca:'__banho',bota:'__banho'}),R={},hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),pl=PL.map(hx),ma=MA.map(hx),su=[hx('#0f5262'),hx('#17707f'),hx('#1f8ea0'),hx('#45bcc4'),hx('#8cf0ec')];
  for(const q of['down_parado0','down_parado1','down_pisca','up_parado0','left_parado0','right_parado0',...['down','up','left','right'].flatMap(d=>[0,1,2,3].map(n=>d+'_anda'+n))]){const im=quadro47(v2,q,null);if(!im)continue;const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0);const D=g.getImageData(0,0,c.width,c.height),p=D.data,W=c.width,e=W/48,lado=q.startsWith('left')||q.startsWith('right');
    for(let y=Math.round(38*e);y<c.height;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4;if(p[i+3]<200)continue;const r=p[i],gg=p[i+1],b=p[i+2];let t=-1,z='';if(gg===250&&b===2){t=r-1;z='r'}else if(r===250&&b===3){t=[3,2,1][gg-1];z='c'}else if(b===250&&gg===2){t=[4,3,2,1,0][r-3];z='b'}else if(b>r+28&&b>gg){t=2;z='c'}if(t<0)continue;
      const X=x/e,Y=y/e;let k;if(ela){const braco=!lado&&(X<18.5||X>29.5)&&z==='r'&&Y<55;k=braco||Y>=57?pl:ma}else k=Y>=48.5&&Y<58.5&&(lado||X>=16&&X<32)?(Y<50?null:su):pl;
      const o=k?k[t]:[255,250,236];p[i]=o[0];p[i+1]=o[1];p[i+2]=o[2]}
    g.putImageData(D,0,0);R[q]=c}
  delete VIS.roupa.__banho;delete CALCA46.__banho;delete BOTA46.__banho;
  /* quadros do espreguiçar e do cochilo, com a mesma roupa de banho */
  const guarda={},eq=desenhaEq40;try{for(const q in R){guarda[q]=ART['eu_'+q];ART['eu_'+q]=R[q]}desenhaEq40=()=>{};if(!AR140.doll)AR140.doll=drawDoll;R.Q=quadros140()}catch(e){avisoFalha('banho: '+e.message)}finally{for(const q in guarda)ART['eu_'+q]=guarda[q];desenhaEq40=eq}
  R.pele=PL;SWK=k;return SW=R}
/* ---------- o roteiro ---------- */
const B={on:false},DENTRO=[140,500],DEGRAU=[139.5,507],FUNDO=8.5;window.__fonte166=B;
const HORA=20,DIA=35,emax=()=>energiaMax()+bonusConforto();
function resta(){const F=S.flags;if(F.spaD!==diaAbs()){F.spaD=diaAbs();F.spaU=0}return Math.max(0,Math.round(emax()*DIA/100)-F.spaU)}
function naoDa(){if(S.min>=1380||S.min<330)return tr(T('Já é tarde. Amanhã a água continua quente.','It is late. The water will still be warm tomorrow.'));if(['tempestade','nevasca'].includes(tempo()))return tr(T('Com essa tempestade é perigoso. Volte quando passar.','Too dangerous in this storm. Come back later.'));return''}
const L={quente:T('Ahh… que água quentinha!','Ahh… the water is so warm!'),hum:T('Hmm…','Hmm…'),relax:T('Relaxando na água quente…','Relaxing in the warm water…'),coch:T('Cochilando na fonte…','Napping in the hot spring…'),troca:T('Trocando de roupa…','Changing clothes…'),sai:T('Saindo da água…','Getting out…'),bsai:T('Sair da água','Get out'),bpula:T('Pular','Skip'),ate:T('Descansou bem. Vista-se e siga o dia.','Well rested. Get dressed and carry on.'),ja:T('A água já está te esperando.','The water is waiting for you.'),dica:T('Toque para sair quando quiser.','Tap whenever you want to get out.'),cheio:T('Você está novinho em folha. Fique o quanto quiser.','You feel brand new. Stay as long as you like.'),
  leve:T('Corpo leve: hoje as ferramentas cansam menos.','Light body: tools tire you less today.'),entrar:T('Entrar na água','Enter the water'),nome:T('FONTE TERMAL','HOT SPRING'),olha:T('Uma fonte de água quente! Os tropeiros paravam aqui pra descansar. Dá pra entrar.','A hot spring! The old drovers used to rest here. You can get in.')};
document.head.insertAdjacentHTML('beforeend',`<style>#spa166{position:fixed;inset:0;z-index:45;display:none;align-items:flex-end;justify-content:center;touch-action:none}#spa166.on{display:flex}
#spa166 .p{margin-bottom:calc(env(safe-area-inset-bottom) + 14px);display:flex;gap:14px;align-items:center;background:linear-gradient(180deg,rgba(14,58,68,.94),rgba(8,34,44,.95));border:2px solid #9fe6d6;border-radius:18px;padding:10px 14px;color:#effffb;font:700 15px "Fira",sans-serif;box-shadow:0 8px 26px #0007}
#spa166 small{display:block;font:600 12.5px "Fira",sans-serif;color:#b8f070;margin-top:2px}#spa166 small.d{color:#cdeee8}#spa166 .btn{white-space:nowrap;width:auto!important;margin:0!important;flex:none}
body.spa166 :is(#bottom,#act,#obj56,#area56,#nome110,#label){opacity:0!important;pointer-events:none!important;transition:opacity .4s}</style>`);
document.body.insertAdjacentHTML('beforeend','<div id="spa166"><div class="p"><span><span id="spT"></span><small id="spS"></small></span><button class="btn go" id="spB"></button></div></div>');
function painel(){const f=B.f;$('spT').textContent=tr(f==='dentro'?(B.dorme?L.coch:L.relax):['bio','atras','troca','volta'].includes(f)&&!B.saindo?L.troca:B.saindo?L.sai:L.quente);const s=$('spS');s.classList.toggle('d',f!=='dentro');s.textContent=B.saindo||f!=='dentro'?tr(B.saindo?L.ate:L.ja):f==='dentro'?(resta()<=0||S.energia>=emax()-.5)&&S.hp44>=hpMax44()?tr(L.cheio):`+${Math.round(B.ge)} ⚡ · +${Math.round(B.gh)} ♥  ·  ${Math.floor(S.energia)}/${emax()}`:tr(L.dica);$('spB').textContent=tr(f==='dentro'?L.bsai:L.bpula)}
function camera(on){const [x,y]=telaDe(138,470);cv.style.transition='transform 1.6s cubic-bezier(.4,0,.2,1)';if(on){cv.style.transformOrigin=`${x}px ${y}px`;cv.style.transform='scale(1.22)'}else{cv.style.transform='';setTimeout(()=>{if(!B.on){cv.style.transition='';cv.style.transformOrigin=''}},1700)}}
function vai(pts,dep,vel){const de=[S.px,S.py];let d=0;const seg=[];for(const p of pts){const l=Math.hypot(p[0]-de[0],p[1]-de[1]);seg.push([de[0],de[1],p[0],p[1],l]);de[0]=p[0];de[1]=p[1];d+=l}B.w={seg,d,a:0,vel:vel||.062,dep}}
function anda(dt){const w=B.w;if(!w)return;w.a+=dt*w.vel;let r=w.a;for(const s of w.seg){if(r<=s[4]||s===w.seg[w.seg.length-1]){const k=s[4]?Math.min(1,r/s[4]):1,dx=s[2]-s[0],dy=s[3]-s[1];S.px=s[0]+dx*k;S.py=s[1]+dy*k;if(s[4]>.5)S.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'up':'down');break}r-=s[4]}if(w.a>=w.d){B.w=null;w.dep()}}
const fase=f=>{B.f=f;B.t=performance.now();painel()};
function entra(){const m=naoDa();if(m){toast(m);return}if(B.on)return;if(!IM.fundo){carrega();return}roupaBanho();P.target=null;P.path=null;P.tarefa=null;S.flags.fonte165=1;S.flags.rumo165=null;hpOk44();
  Object.assign(B,{on:true,tempo:0,p1:0,veste:'normal',ge:0,gh:0,min:S.min,saindo:false,dorme:false,roupas:0,gotas:0,afunda:0,bal:null,ret:[S.px,S.py]});document.body.classList.add('spa166');$('spa166').classList.add('on');camera(true);sfx('tap');
  fase('bio');vai([[56,Math.max(S.py,494)],[56,480],[74,480]],()=>{fase('troca');B.ini=1;la152('abrir')})}
function desce(){fase('volta');B.veste='banho';vai([[56,480],[56,502],[DEGRAU[0],513],DEGRAU],()=>{S.dir='up';fase('pe');la152('plop')})}
function pula(){B.w=null;B.veste='banho';B.roupas=1;S.px=DENTRO[0];S.py=DENTRO[1];S.dir='down';B.afunda=1;mergulhou()}
function mergulhou(){fase('dentro');B.min=S.min;B.dorme=false;S.dir='down';la152('agua_forte',{vol:.45});B.bal={t:performance.now(),s:tr(L.quente)};anel(S.px,487,3)}
function sai(){if(B.saindo)return;B.saindo=true;B.dorme=false;fase('acorda');B.bal=null}
function acaba(){const g=Math.round(B.ge),h=Math.round(B.gh);B.on=false;B.w=null;B.veste='normal';document.body.classList.remove('spa166');$('spa166').classList.remove('on');camera(false);S.px=76;S.py=502;S.dir='down';hud();salvar();
  if(B.tempo>=20&&!buffAtivo()){S.buff={t:'forca',n:1,dia:diaAbs(),de:'suco165'};try{hudBuff()}catch(e){}toast(tr(L.leve))}else if(g+h>0)toast(`+${g} ⚡ · +${h} ♥`)}
$('spa166').addEventListener('click',e=>{e.stopPropagation();if(!B.on||performance.now()-B.t<350)return;if(B.f==='dentro'){sai();return}if(!B.saindo)pula();else acaba()});
const ANEL=[];const anel=(x,y,n)=>{for(let k=0;k<n;k++)ANEL.push({x,y,t:performance.now()+k*220})};
{const _u=update;update=function(dt){if(!B.on)return _u.apply(this,arguments);P.target=null;P.path=null;jv.x=jv.y=0;for(const k in keys)keys[k]=0;const px=S.px,py=S.py;if(B.f==='dentro'&&!naoDa())tAcc+=dt*11;const m0=S.min,r=_u.apply(this,arguments);S.px=px;S.py=py;P.idleT=0;P.moving=false;
  const n=performance.now(),t=n-B.t;if(MAP!==TRILHA||CENA){acaba();return r}
  anda(dt);
  if(B.f==='troca'&&t>(B.saindo?2300:2700)){if(B.saindo){B.veste='normal';B.roupas=0;fase('fim');vai([[56,480],[56,498],[76,502]],acaba)}else{B.roupas=1;desce()}}
  else if(B.f==='pe'){if(t>300&&!B.p1){B.p1=1;anel(DEGRAU[0],494,2);B.bal={t:n,s:tr(L.hum)}}if(t>1500){B.p1=0;fase('desce')}}
  else if(B.f==='desce'){const k=Math.min(1,t/1500),e=k*k*(3-2*k);S.px=DEGRAU[0]+(DENTRO[0]-DEGRAU[0])*e;S.py=DEGRAU[1]+(DENTRO[1]-DEGRAU[1])*e;B.afunda=e;if(Math.random()<.12)anel(S.px,S.py-FUNDO*e,1);if(k>=1)mergulhou()}
  else if(B.f==='dentro'){if(!B.dorme&&t>6500){B.dorme=true;painel()}const passou=S.min-B.min;if(passou<0){acaba();return r}if(passou>0){B.min=S.min;B.tempo=(B.tempo||0)+passou;const g=Math.max(0,Math.min(emax()*HORA/100*passou/60,resta(),emax()-S.energia)),h=Math.max(0,Math.min(hpMax44()*.6*passou/60,hpMax44()-hpOk44()));S.energia+=g;S.flags.spaU+=g;S.hp44+=h;B.ge+=g;B.gh+=h;hud();try{vida44Hud()}catch(e){}painel()}if(naoDa()&&!B.saindo){toast(naoDa());sai()}}
  else if(B.f==='acorda'&&t>1900){fase('sobe');la152('plop')}
  else if(B.f==='sobe'){const k=Math.min(1,t/1400),e=k*k*(3-2*k);S.dir='down';S.px=DENTRO[0]+(DEGRAU[0]-DENTRO[0])*e;S.py=DENTRO[1]+(DEGRAU[1]-DENTRO[1])*e;B.afunda=1-e;B.gotas=n+3200;if(k>=1){fase('volta');vai([[DEGRAU[0],513],[56,502],[56,480],[74,480]],()=>{fase('troca');la152('abrir')})}}
  return r}}
{const _d=drawPlayer;drawPlayer=function(){if(B.on)return;return _d.apply(this,arguments)}}
{const _z=zoomPara;zoomPara=function(){if(B.on)return;return _z.apply(this,arguments)}}
{const _p=podeVisita56;podeVisita56=function(){return!B.on&&_p.apply(this,arguments)}}
/* ---------- desenho ---------- */
const suave=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)},q2p=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
function balao(x,y,s,a){ctx.save();ctx.globalAlpha=a;ctx.font='600 5.6px "Fira",sans-serif';const w=ctx.measureText(s).width+9;ctx.fillStyle='#2a1a10';ctx.beginPath();ctx.roundRect(x-w/2-1,y-11,w+2,12.4,5);ctx.fill();ctx.beginPath();ctx.moveTo(x-3,y+1);ctx.lineTo(x,y+5.4);ctx.lineTo(x+3,y+1);ctx.fill();ctx.fillStyle='#fffaf0';ctx.beginPath();ctx.roundRect(x-w/2,y-10,w,10.4,4);ctx.fill();ctx.beginPath();ctx.moveTo(x-2,y);ctx.lineTo(x,y+3.6);ctx.lineTo(x+2,y);ctx.fill();ctx.fillStyle='#3a2614';ctx.textAlign='center';ctx.fillText(s,x,y-3);ctx.restore()}
window.balao166=balao;
function simbolo(g,x,y,e,c){g.strokeStyle=c;g.lineWidth=1.15*e;g.lineCap='round';for(let k=-1;k<=1;k++){g.beginPath();for(let j=0;j<=8;j++){const yy=y-6.4*e+j*.72*e,xx=x+k*2.7*e+Math.sin(j*.8+.4)*.85*e;j?g.lineTo(xx,yy):g.moveTo(xx,yy)}g.stroke()}g.beginPath();g.ellipse(x,y+1.1*e,5.6*e,2.7*e,0,-.55,Math.PI+.55);g.stroke()}
window.simbolo166=simbolo;
function agua(now){/* luz dançando no fundo: três camadas recortadas na forma da poça */if(!MASC){MASC=document.createElement('canvas');MASC.width=352;MASC.height=216;CAU=MASC.getContext('2d');CAU.imageSmoothingEnabled=false}
  if(now-CAUT>70){CAUT=now;const g=CAU,f=Math.floor(now/110)%16,sx=f%4*128,sy=(f>>2)*64;g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,352,216);const dx=(now/260)%128,dy=(now/520)%64;g.globalAlpha=.46;for(let y=-1;y<3;y++)for(let x=-1;x<4;x++)g.drawImage(IM.caustica,sx,sy,128,64,Math.round(x*128+dx),Math.round(y*64+dy)+60,128,64);
    const f2=(f+7)%16;g.globalAlpha=.22;for(let y=0;y<2;y++)for(let x=-1;x<3;x++)g.drawImage(IM.caustica,f2%4*128,(f2>>2)*64,128,64,Math.round(x*176-dx*1.3),Math.round(y*88-dy)+76,176,88);
    g.globalAlpha=1;g.globalCompositeOperation='destination-in';g.drawImage(IM.mascara,0,0,352,216);g.globalCompositeOperation='source-over'}
  ctx.drawImage(MASC,OX,OY,176,108);
  /* queda d'água */for(let i=0;i<27;i++){const s=i*7.31,v=.05+.03*((i*37%10)/10);for(let k=0;k<2;k++){const y=((now*v+s*13+k*24)%47),h=4+((i*5+k*3)%6),y1=Math.min(46,y+h);if(y1>y)q2p(ux(153+i),uy(46+y),.5,(y1-y)/2,i%3?'rgba(255,255,255,.85)':'rgba(120,214,214,.8)')}}
  for(let i=0;i<13;i++){const t=(now/520+i*.37)%1,x=151+i*2.6+Math.sin(i*9+now/210)*1.5;ctx.fillStyle=cA('rgba(255,255,255,',.85*(1-t));ctx.beginPath();ctx.ellipse(ux(x),uy(93)+t*3.4,1.2+t*2.2,.7+t*.9,0,0,7);ctx.fill()}
  if(now%1600<20)anel(ux(166),uy(100),1);if(S.chuva&&Math.random()<.3)anel(ux(165+(Math.random()-.5)*170),uy(128+(Math.random()-.5)*50),1);
  for(let k=ANEL.length-1;k>=0;k--){const a=ANEL[k],e=(now-a.t)/1700;if(e<0)continue;if(e>=1){ANEL.splice(k,1);continue}ctx.strokeStyle=cA('rgba(255,255,255,',.65*(1-e));ctx.lineWidth=.8;ctx.beginPath();ctx.ellipse(a.x,a.y,3+e*17,1.2+e*6,0,0,7);ctx.stroke()}
  /* brilhos */for(let k=0;k<9;k++){const f=((now/1400+k*.61)%1),x=ux(165+Math.sin(k*41.7)*88),y=uy(130+Math.cos(k*17.3)*24),a=Math.sin(f*Math.PI);if(a>.55){ctx.fillStyle=cA('rgba(255,255,255,',(a-.55)*1.9);ctx.fillRect(x-1.5,y,3.5,.5);ctx.fillRect(x,y-1.5,.5,3.5)}}}
const linhaDagua=(x,y,w,now)=>{ctx.strokeStyle='rgba(240,255,250,.85)';ctx.lineWidth=.7;ctx.beginPath();ctx.ellipse(x,y,w+Math.sin(now/500)*.5,w*.33,0,.15,Math.PI-.15);ctx.stroke();ctx.fillStyle='rgba(30,120,140,.28)';ctx.beginPath();ctx.ellipse(x,y+1.2,w*.95,w*.34,0,0,Math.PI);ctx.fill()};
const CAPI=[{x:170,y:474,l:1,e:1,s:0},{x:100,y:483,l:0,e:1,s:3,f:1},{x:190,y:485,l:0,e:.62,s:7}];
function capi(c,now){const b=Math.sin(now/1100+c.s)*.5,olha=B.on&&B.f==='dentro'&&performance.now()-B.t<2600,k=(now/1000+c.s*2.3)%7,q=(c.l?0:3)+(olha||k<1.1?1:k>4&&k<4.22||k>4.4&&k<4.6?2:0),w=30*c.e,h=20*c.e;ctx.save();ctx.translate(c.x,c.y+b);if(c.f)ctx.scale(-1,1);ctx.drawImage(IM.capivara,q*120,0,120,66,-w/2,-h*.825,w,h*.825);ctx.restore();linhaDagua(c.x+(c.f?-3:3)*c.e,c.y+b*.4,11*c.e,now);if((now+c.s*900)%5200<30)anel(c.x,c.y,1)}
function roupasNoBiombo(k,now){/* k 0..1: as peças vão aparecendo penduradas */const v=v47(S.visual||visualPadrao()),R=VIS.roupa[v.roupa]||VIS.roupa.vermelha,Cc=CALCA46[v.calca]||CALCA46.jeans,Bb=BOTA46[v.bota]||BOTA46.couro,topo=uy(72);
  const cai=(a)=>{const e=Math.max(0,Math.min(1,(k-a)/.16));return e<=0?null:e<1?-7*Math.sin(e*Math.PI)-(1-e)*2:Math.sin(now/700+a*9)*.15},p=cai(.12);if(p!=null){const x=66,y=topo+p-.5;q2p(x-.5,y-.5,10,9,'#1e1410');q2p(x,y,9,8,R[2]);q2p(x,y,9,1.2,R[4]);q2p(x,y,2,8,R[3]);q2p(x+7,y,2,8,R[1]);q2p(x-1.5,y+.6,2,4.5,R[2]);q2p(x+8.6,y+.6,2,4.5,R[1])}
  const c=cai(.38);if(c!=null){const x=78.5,y=topo+c-.5;q2p(x-.5,y-.5,7,11,'#1e1410');q2p(x,y,6,3,Cc[1]);q2p(x,y,6,.8,Cc[0]);q2p(x,y+3,2.7,7,Cc[1]);q2p(x+3.3,y+3,2.7,7,Cc[1]);q2p(x,y+3,.7,7,Cc[0]);q2p(x+5.3,y+3,.7,7,Cc[2])}
  if(k>.6){const e=Math.min(1,(k-.6)/.14),y=486-Math.sin(e*Math.PI)*8;for(const x of[92.5,96.5]){q2p(x-.4,y-4.4,3.8,5,'#1e1410');q2p(x,y-4,3,4.2,Bb[2]);q2p(x,y-4,1,4.2,Bb[1])}}
  if(v.forma!=='nenhum'&&k>.74){try{const im=chapeuSolto165();ctx.drawImage(im,71,topo-6+(cai(.74)||0),11,11*im.height/im.width)}catch(e){}}}
function voce(now){const R=roupaBanho(),t=now-B.t,X=S.px,Y=S.py,banho=B.veste==='banho',f=B.f;
  if(f==='dentro'||f==='acorda'){const wl=Y-FUNDO,Q=R.Q;let o;if(f==='dentro'){const b=t<1700?Math.sin(Math.min(1,t/1700)*Math.PI):0,d=suave((t-6000)/900),c=(now/6200)%1;o={sen:0,braco:b*.85,boca:b*.6+(t>4300&&t<5900?Math.sin((t-4300)/1600*Math.PI):0),olhos:t<4300&&!(t%2600<140)&&b<.4,cab:d*(c>.86?1-Math.sin((c-.86)/.14*Math.PI)*.75:1),resp:Math.sin(now/650)>.25?.8:0}}
    else{const k=Math.sin(Math.min(1,Math.max(0,(t-500)/1300))*Math.PI);o={sen:0,cab:1-suave(t/500),olhos:t>300&&(t>800||(t/150|0)%2===0),braco:k,boca:k,resp:0}}
    const bo=Math.sin(now/900)*.5;ctx.save();ctx.beginPath();ctx.rect(X-26,Y-70,52,wl-(Y-70)+bo*.3);ctx.clip();ctx.translate(X-12,Y-30.5+bo);ctx.scale(.5,.5);corpo140(Q,o);ctx.restore();
    if(o.braco<.05){/* toalhinha dobrada na cabeça */ctx.save();ctx.translate(X,Y-15+bo);ctx.rotate(o.cab*.075);ctx.translate(-X,-(Y-15));const ty=Y-21.8+o.cab*.75;q2p(X-5.4,ty-3.2,10.8,4,'#2a2430');q2p(X-5,ty-2.8,10,3.2,'#f6f2e8');q2p(X-5,ty-2.8,10,1,'#ffffff');q2p(X-5,ty-1,10,.7,'#58b8c0');q2p(X+2.6,ty-2.8,2.4,3.2,'#d4ccbc');ctx.restore()}
    linhaDagua(X,wl,9.5,now);if(now%2600<20)anel(X,wl,1);
    if(B.dorme){const b=(now/3400)%1;if(b<.8){const r=.7+b*2.6;ctx.fillStyle='rgba(210,240,255,.65)';ctx.beginPath();ctx.arc(X+3+r*.8,Y-13,r,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(X+3+r*.5,Y-13.5-r*.4,1,1)}for(let k=0;k<3;k++){const q=(now/2600+k/3)%1;ze140(X+8+q*11+Math.sin(q*7)*1.5,Y-23-q*17,2.2+q*3.2,Math.sin(q*Math.PI))}}
    if(f==='dentro')for(let k=0;k<6;k++){const q=(now/1900+k/6)%1,a=k*1.05+now/3000;ctx.globalAlpha=Math.sin(q*Math.PI);ctx.fillStyle=k%2?'#fff4a0':'#9af0d0';ctx.fillRect(X+Math.cos(a)*(15-q*11),wl-3-q*13+Math.sin(a)*2,1.4,1.4)}ctx.globalAlpha=1;return}
  const and=!!B.w,dir=S.dir,k=and?dir+'_anda'+(Math.floor(B.w.a/5.2)%4):dir==='down'?'down_parado'+((now/700|0)%2):dir+'_parado0',im=(banho?R[k]||R[dir+'_parado0']:ART['eu_'+k]||ART['eu_'+dir+'_parado0']);if(!im)return;
  let y=Y,s=0;if(f==='desce'||f==='sobe'||f==='pe')s=FUNDO*(B.afunda||0);if(f==='desce'||f==='sobe'){const kk=(now/170|0)%4,i2=R[(f==='sobe'?'down':'up')+'_anda'+kk];const a=i2||im,hv=30.5+1.5-s;ctx.drawImage(a,0,0,a.width,a.height*(hv/32),X-12,Y-30.5,24,hv);if(s>1)linhaDagua(X,Y-s,8.5,now)}
  else{if(f==='troca'){const j=Math.sin(now/60)*.5;y+=Math.abs(Math.sin(now/130))*-1.6;ctx.drawImage(im,X-12+j,y-30.5,24,32)}else{ctx.fillStyle='rgba(20,15,40,.28)';ctx.beginPath();ctx.ellipse(X,Y-.4,5.6,1.9,0,0,7);ctx.fill();const pe=f==='pe'?Math.sin(Math.min(1,t/1200)*Math.PI)*1.2:0;ctx.drawImage(im,X-12,y-30.5-pe,24,32)}}
  if(banho&&B.gotas>now)for(let k=0;k<7;k++){const q=(now/480+k*.31)%1;ctx.fillStyle=cA('rgba(190,240,250,',.9*(1-q));ctx.fillRect(X-7+(k*5.3)%14,Y-24+q*24,.9,1.7)}}
function vapor(now,frente){const frio=S.est===3||S.min<480||S.min>1080||S.chuva,N=(QLV>0?22:12),a0=frio?.42:.27;for(let k=0;k<N;k++){if((k%3===0)!==frente)continue;const q=((now/(5200+k*190))+k*.173)%1,x=ux(165+Math.sin(k*12.9)*95)+Math.sin(now/1700+k)*5+q*7,y=uy(126+Math.cos(k*7.7)*26)-q*44,r=13+q*22;ctx.globalAlpha=Math.sin(q*Math.PI)*a0;ctx.drawImage(PUFF[k%3],x-r,y-r,r*2,r*2)}
  if(frente)for(let k=0;k<7;k++){/* a coluna que se vê de longe */const q=((now/9000)+k/7)%1,r=16+q*34;ctx.globalAlpha=Math.sin(q*Math.PI)*a0*1.25;ctx.drawImage(PUFF[k%3],ux(170)+Math.sin(q*5+k)*9+q*26-r,uy(96)-q*125-r,r*2,r*2)}ctx.globalAlpha=1}
function placa(x,y,now,seta){q2p(x-1.6,y-16,3.2,16.5,'#24140a');q2p(x-1,y-16,2,16,'#7a4c26');q2p(x-1,y-16,.8,16,'#a8743e');const w=seta?56:52;q2p(x-w/2-1,y-31,w+2,17,'#24140a');q2p(x-w/2,y-30,w,15,'#b07c44');q2p(x-w/2,y-30,w,1.4,'#e0b070');q2p(x-w/2,y-16.6,w,1.6,'#6a4220');q2p(x-w/2,y-23,w,.6,'#8a5a30');simbolo(ctx,x-w/2+8,y-21,1,'#8a1e14');ctx.fillStyle='#3a1c0a';ctx.font='700 5.4px "Fira",sans-serif';ctx.textAlign='left';ctx.textBaseline='alphabetic';const s=tr(L.nome).split(' ');ctx.fillText(s[0],x-w/2+16,y-23.6);ctx.fillText(s.slice(1).join(' '),x-w/2+16,y-17.6);if(seta){ctx.fillStyle='#8a1e14';const X=x+w/2-7,b=Math.sin(now/300)*.8;ctx.beginPath();ctx.moveTo(X,y-28+b);ctx.lineTo(X+4,y-23+b);ctx.lineTo(X+1.4,y-23+b);ctx.lineTo(X+1.4,y-18+b);ctx.lineTo(X-1.4,y-18+b);ctx.lineTo(X-1.4,y-23+b);ctx.lineTo(X-4,y-23+b);ctx.fill()}}
let PL166=null,PLT=0;function ondePlaca(){const n=performance.now();if(PL166&&n-PLT<4000)return PL166;PLT=n;const tapa=(X,Y)=>{for(let y=Math.floor(Y);y<=Y+4;y++)for(let x=Math.floor(X)-2;x<=Math.floor(X)+2;x++){if(x<0||y<0||x>=S.W||y>=S.H)continue;const o=S.o[idx(x,y)];if(o&&(y>=Math.floor(Y)?Math.abs(x+.5-X)<2.6:0))return 1}return 0};
  for(const c of[[31,4.2],[30.4,3.4],[36.6,5],[31.2,5.4],[36.8,6],[31,6.6],[36.6,7]])if(!tapa(c[0],c[1]))return PL166=c;return PL166=[31,6.6]}
const perto=()=>Math.hypot(S.px-138,S.py-505);
{const _dc=desenharColeta;desenharColeta=function(now,list){const r=_dc.apply(this,arguments);try{
  if(MAP===S&&!MAP.interior&&S.py<14*TS&&Math.abs(S.px-33*TS)<22*TS){carrega();const[px,py]=ondePlaca();list.push({b:py*TS,d:()=>placa(px*TS,py*TS,now,true)});list.push({b:1e6+3,d:()=>{for(let k=0;k<7;k++){const q=((now/7600)+k/7)%1,r=9+q*20;ctx.globalAlpha=Math.sin(q*Math.PI)*.34;ctx.drawImage(PUFF[k%3]||PUFF[0],34*TS+Math.sin(q*5+k)*8+q*20-r,14-q*30-r,r*2,r*2)}ctx.globalAlpha=1}})}
  if(MAP!==TRILHA||Math.abs(S.px-138)>330||Math.abs(S.py-480)>300)return r;carrega();if(!IM.fundo||!IM.frente||!IM.caustica||!IM.mascara||!IM.capivara||!IM.biombo)return r;const n=performance.now();
  list.push({b:-9e5,d:()=>{ctx.drawImage(IM.fundo,OX,OY,176,108);agua(n)}});for(const c of CAPI)list.push({b:c.y,d:()=>capi(c,n)});
  const k=!B.on?0:B.f==='troca'?(B.saindo?1-(n-B.t)/2100:(n-B.t)/2300):B.roupas?1:0;
  list.push({b:483,d:()=>{const j=B.on&&B.f==='troca'?Math.sin(n/45)*.35:0;ctx.drawImage(IM.biombo,OX+j,OY,176,108);if(k>0)roupasNoBiombo(k,n)}});
  list.push({b:501.5,d:()=>ctx.drawImage(IM.frente,OX,OY,176,108)});list.push({b:523,d:()=>placa(196,523,n,false)});
  if(B.on)list.push({b:B.f==='dentro'||B.f==='acorda'?492:['desce','sobe'].includes(B.f)?Math.min(S.py,500):S.py,d:()=>voce(n)});
  list.push({b:488,d:()=>vapor(n,false)});list.push({b:1e6+2,d:()=>{vapor(n,true);if(B.on&&B.bal){const e=(n-B.bal.t)/2600;if(e<1)balao(S.px,S.py-29,B.bal.s,Math.min(1,e*8,(1-e)*5))}
    if(!B.on&&!CENA){const d=perto();if(d<150){/* convite bem visível */const a=Math.min(1,(150-d)/40),b=Math.sin(n/330)*1.6,s=tr(L.entrar);ctx.save();ctx.globalAlpha=a;ctx.font='800 7.4px "Fira",sans-serif';const w=ctx.measureText(s).width+27,x=138,y=446+b;ctx.fillStyle='#3a1c06';ctx.beginPath();ctx.roundRect(x-w/2-1.4,y-9.4,w+2.8,19,9);ctx.fill();const G=ctx.createLinearGradient(0,y-8,0,y+8);G.addColorStop(0,'#ffe894');G.addColorStop(1,'#f0a830');ctx.fillStyle=G;ctx.beginPath();ctx.roundRect(x-w/2,y-8,w,16,8);ctx.fill();simbolo(ctx,x-w/2+11,y+1.6,1.05,'#8a1e14');ctx.fillStyle='#4a2408';ctx.textAlign='left';ctx.fillText(s,x-w/2+20,y+2.6);ctx.fillStyle='#f0a830';ctx.beginPath();ctx.moveTo(x-4,y+9);ctx.lineTo(x+4,y+9);ctx.lineTo(x,y+14);ctx.fill();ctx.restore()}}}});
}catch(e){avisoFalha('fonte166: '+e.message)}return r}}
{const _l=lightsList;lightsList=function(){const M=_l.apply(this,arguments);if(MAP===TRILHA){const nf=Math.max(0,Math.min(1,(S.min-1020)/100)),m=S.min<400?1:nf;if(m>0){for(const[x,y]of[[86.6,472],[194.5,475]])M.push([x*AR,y*AR,96*AR,1.15*m,[1.25,.86,.46]]);M.push([138*AR,482*AR,120*AR,.55*m,[.45,1.05,1.05]])}const[fx,fy]=TR42.pouso;if(S.min>=1080||S.min<360||E42().pouso===diaAbs())M.push([(fx*TS+8)*AR,(fy*TS+6)*AR,(62+Math.sin(performance.now()/90)*4)*AR,1,[1.3,.74,.34]])}return M}}
/* ---------- impossível passar batido: aviso, objetivo e seta ---------- */
setInterval(()=>{try{if(S&&S.flags&&MAP===TRILHA&&!S.flags.viuFonte166&&perto()<170&&!CENA){S.flags.viuFonte166=1;toastLongo(tr(L.olha),()=>MAP===TRILHA)}}catch(e){}},700);
setTimeout(()=>{const k=OBJ56.findIndex(o=>o.id==='regar');OBJ56.splice(k+1,0,{id:'fonte166',t:T('Siga o vapor na trilha do norte','Follow the steam on the north trail'),d:T('Saia do sítio pelo portão de cima. Tem uma fonte termal logo na entrada da trilha.','Leave the farm through the top gate. There is a hot spring right at the start of the trail.'),m:TRILHA,ok:()=>!!S.flags.fonte165||diaAbs()>12})},80);
{const _d=desenharDano44;desenharDano44=function(now){_d.apply(this,arguments);try{if(MAP===TRILHA&&!B.on&&!CENA&&((OBJ56ATUAL&&OBJ56ATUAL.id==='fonte166')||(window.rumo165&&rumo165()==='fonte')))window.seta149(139,516,now)}catch(e){}}}
{const _st=window.seta149;window.seta149=function(){if(B.on)return;return _st.apply(this,arguments)}}
B.entra=entra;B.roupaBanho=roupaBanho;B.duro=duro;
}
