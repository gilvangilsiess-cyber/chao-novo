/* =============== 149: os primeiros dez minutos =============== */
{const EN=[];const T=(pt,en)=>tx148(pt,en),tr=s=>t148(s);
const um=()=>S&&S.dia===1&&S.ano===1&&S.est===0;
const comecinho=()=>S&&S.ano===1&&S.est===0&&S.dia<=3&&S.flags&&S.flags.novo149;
/* abertura: mais rápida, e um toque pula para o próximo quadro */
{const D=[6,6.5,7,7,5.5,10];CENAS31.forEach((c,i)=>{if(D[i]&&c.d>D[i]){const f=c.f,k=c.d/D[i];c.f=function(lt){return f.call(this,lt*k)};c.d=D[i]}})}
$('tela31').addEventListener('click',e=>{if(T31.modo!=='cine'||e.target.closest('button'))return;const agora=performance.now(),t=(agora-T31.t0)/1000;let a=0;for(const c of CENAS31){if(t<a+c.d){const alvo=a+c.d-.55;if(t<alvo&&t-a>.4)T31.t0=agora-alvo*1000;return}a+=c.d}});
const DICA=T('toque para avançar','tap to continue');
$('tela31').insertAdjacentHTML('beforeend','<div id="dica149" style="position:absolute;right:16px;bottom:2.5vh;z-index:4;color:#f6ecd899;font:600 12px Fira,sans-serif;pointer-events:none;display:none"></div>');
/* o primeiro dia não acaba sem querer, e começa com a casa clara */
const CEDO=T('Ainda é cedo pra dormir. O primeiro dia está só começando!','Too early to sleep. Your first day is just starting!'),CAMA=T('Cama','Bed');
{const _a=abrir;abrir=function(id){if(id==='mSleep'&&um()&&S.min<1080&&!(window.exausto165&&exausto165())){toast(tr(CEDO));return}return _a.apply(this,arguments)}}
{const _i=intencao;intencao=function(){const r=_i.apply(this,arguments);if(r&&r.v==='Dormir'&&um()&&S.min<1080&&!(window.exausto165&&exausto165()))return Object.assign({},r,{v:'Cama'});return r}}
/* aviso de lembrança espera a janela fechar */
{const _al=album;album=function(k){const eu=this,vai=()=>{if(document.querySelector('.modal:not(.hide)')||CENA)setTimeout(vai,700);else _al.call(eu,k)};setTimeout(vai,250)}}
/* Seu Tião aparece um pouco depois de as primeiras plantas serem regadas */
const feito=id=>!!(S.flags&&S.flags.obj56&&S.flags.obj56[id]);
{const _p=podeVisita56;podeVisita56=function(){if(comecinho()&&um()&&feito('regar')){const F=S.flags;if(F.regou164==null)F.regou164=S.min;if(S.min<F.regou164+25)return false}if(comecinho()&&um()&&feito('regar')&&S.min<780){const m=S.min;S.min=780;try{return _p.apply(this,arguments)}finally{S.min=m}}return _p.apply(this,arguments)}}
/* primeiro dinheiro */
/* um agrado só, quando a primeira roça fica pronta: três avisos seguidos atropelavam o jogador */
const PREMIO=[['regar',150,T('Sítio voltando à vida! A vila mandou um agrado: +150 de ouro.','The farm is coming back to life! The village sent a gift: +150 gold.')]];
/* o balão passa lá longe: vontade de chegar nele */
let VOO=null;
const LONGE=T('Olhe pra cima! Um balão… dizem que toda terça ele cruza a serra.','Look up! A balloon… they say it crosses the hills every Tuesday.');
/* a primeira terça: ele passa baixo e perto, mesmo sem o campo pronto */
const VESPERA=T('Amanhã é terça. Fique de olho no céu pelas dez horas: dizem que o balão vem.','Tomorrow is Tuesday. Watch the sky around ten: they say the balloon is coming.'),HOJE=T('Hoje é terça! Pelas dez, olhe para o céu.','It is Tuesday! Around ten, look at the sky.'),PERTO=T('O BALÃO! Olha o tamanho dele! Com um campo de pouso, ele poderia descer aqui…','THE BALLOON! Look how big it is! With a landing field, it could come down here…');
let BAIXO=null;
setInterval(()=>{try{if(!S||!S.flags||T31.modo||!S.nomeFazenda||projOk('trem'))return;const F=S.flags;if(F.balao1a)return;
  if(CENA||busy>0||document.querySelector('.modal:not(.hide)'))return;const d=dSem(),dia=diaAbs();
  if(d===0&&F.balaoV!==dia&&S.min>=(dia===1?1140:720)&&!AR140.v){F.balaoV=dia;toast(tr(VESPERA));return}
  if(d!==1)return;if(S.min<600){if(F.balaoH!==dia){F.balaoH=dia;toast(tr(HOJE))}return}
  if(S.min<960&&(MAP===S||MAP===VILA)){F.balao1a=1;BAIXO={t:performance.now(),m:MAP,b2:false};toast(tr(PERTO));buzina148();salvar()}}catch(e){avisoFalha('balao1a: '+e.message)}},1100);
{const _dc=desenharColeta;desenharColeta=function(now,list){const r=_dc.apply(this,arguments);if(BAIXO&&(MAP===S||MAP===VILA)){const p=(performance.now()-BAIXO.t)/26000;
  if(p>=1)BAIXO=null;else{if(!BAIXO.b2&&p>.5){BAIXO.b2=true;buzina148()}const x=camX+VW*(-.2+p*1.4),y=camY+VH*.82+Math.sin(p*11)*5;
    list.push({b:1e6+6,d:()=>{ctx.fillStyle='rgba(10,20,10,.22)';ctx.beginPath();ctx.ellipse(x,y+14,30,9,0,0,7);ctx.fill();balao148(now,x,y,.92,6,false);window.sonho167&&sonho167(x,y,p)}})}}return r}}
setInterval(()=>{try{if(!S||!S.flags)return;
  const d=$('dica149');if(d){const c=T31.modo==='cine'&&(!C163.vivo||FILME163.ligado);d.style.display=c?'block':'none';if(c)d.textContent=tr(DICA)}
  if(T31.modo||!S.nomeFazenda)return;const F=S.flags;
  if(F.novo149===undefined)F.novo149=um()&&!F.bauAberto?1:0;
  if(F.novo149&&um()&&!F.bauAberto&&S.min<420){S.min=420;hud()}
  if(!comecinho()||CENA||busy>0||document.querySelector('.modal:not(.hide)'))return;
  const P=F.premio149||(F.premio149={});
  for(const[id,v,msg]of PREMIO)if(feito(id)&&!P[id]){P[id]=1;S.dinheiro+=v;sfx('moeda');hud();toast(tr(msg));return}
  if(P.regar&&!F.balao149&&MAP===S&&S.min>=660&&!AR140.v&&!(typeof V56!=='undefined'&&V56.on)){F.balao149=1;VOO=performance.now();toast(tr(LONGE));buzina148()}
}catch(e){avisoFalha('comeco149: '+e.message)}},900);
{const _dc=desenharColeta;desenharColeta=function(now,list){const r=_dc.apply(this,arguments);if(VOO&&MAP===S){const p=(performance.now()-VOO)/22000;if(p>=1)VOO=null;else {const x=camX+VW*(1.22-p*1.44),y=camY+VH*.44+Math.sin(p*9)*3;list.push({b:-1e6,d:()=>{ctx.save();ctx.fillStyle='rgba(16,24,20,.20)';for(const k of[1,.8]){ctx.beginPath();ctx.ellipse(x+26,y+VH*.40,30*k,12*k,0,0,7);ctx.fill()}ctx.restore()}});list.push({b:1e6+7,d:()=>{balao148(now,x,y,.95,8,false);window.sonho167&&sonho167(x,y,p)}})}}return r}}
/* seta: baú → porta → terra → sementes → regador */
function seta(x,y,now){const p=(Math.sin(now/220)+1)/2,ay=y-20-p*4;ctx.save();for(const[c,m]of[['#2a1608',2],['#ffd65a',0]]){ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x-5-m,ay-6-m);ctx.lineTo(x+5+m,ay-6-m);ctx.lineTo(x,ay+2+m*1.4);ctx.closePath();ctx.fill()}
  ctx.strokeStyle=cA('rgba(255,214,90,',.45+.45*p);ctx.lineWidth=1.5;ctx.strokeRect(x-8,y-8,16,16);ctx.restore()}
window.seta149=seta;let ALVO={t:0,v:null};
function ara149(x,y){const k=S.inv.findIndex(i=>i&&i.id==='hoe');if(k<0)return true;const q=S.sel;S.sel=k;try{const r=intencao(x,y);return!!(r&&r.v==='Arar')}finally{S.sel=q}}
function alvo149(){const F=S.flags;if(window.rumo165&&rumo165())return null;if(MAP===S&&S.arv&&S.arv.dada&&!S.arv.plantou&&S.arv.pos&&contar('semente_viajante'))return AR140.v?null:[S.arv.pos[0]+.5,S.arv.pos[1]];if(MAP.interior){if(MAP.id!=='minha'||!F.bauAberto||feito('regar'))return null;for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(MAP.g[idx(x,y)]==='e')return[x,y];return null}
  if(MAP!==S||!F.bauAberto||feito('regar'))return null;const px=S.px/TS|0,py=S.py/TS|0;
  const quer=!feito('arar')?i=>S.g[i]==='g'&&!S.o[i]&&!S.crops[i]:!feito('plantar')?i=>S.g[i]==='t'&&!S.crops[i]:i=>S.crops[i]&&!S.wet[i];
  /* v146: a seta só aponta pra onde o toque funciona: sem copa de árvore na frente e com caminho até lá */
  const copa=(x,y)=>[1,2].some(k=>'TFG'.includes(S.o[idx(x,y+k)]||'-')),chega=(x,y)=>{if(Math.max(Math.abs(x-px),Math.abs(y-py))<=1)return true;const c=acharCaminho(px,py,x,y,true);return!!c&&!PARCIAL};
  const v=ALVO.v;if(v&&Math.abs(v[0]-px)+Math.abs(v[1]-py)<12&&quer(idx(v[0],v[1]))&&!copa(v[0],v[1])&&(P.moving||chega(v[0],v[1])))return v;
  const L=[];for(let dy=-14;dy<=14;dy++)for(let dx=-14;dx<=14;dx++){const x=px+dx,y=py+dy,d=Math.abs(dx)+Math.abs(dy);if(d<1)continue;
    if(x>1&&y>1&&x<S.W-2&&y<S.H-2&&(feito('arar')||y>py+1)&&quer(idx(x,y))&&(feito('arar')||ara149(x,y)))L.push([x,y,d+(copa(x,y)?100:0)])}
  L.sort((p,q)=>p[2]-q[2]);for(const q of L.slice(0,10))if(chega(q[0],q[1]))return[q[0],q[1]];
  return L.length?[L[0][0],L[0][1]]:null}
{const _d=desenharDano44;desenharDano44=function(now){_d.apply(this,arguments);try{if(!comecinho()||CENA)return;if(now-ALVO.t>400){ALVO.t=now;ALVO.v=alvo149()}if(ALVO.v)seta(ALVO.v[0]*TS+8,ALVO.v[1]*TS+8,now)}catch(e){}}}
window.__t149={BAIXO:()=>BAIXO&&1,alvo:()=>alvo149(),VOA:()=>{VOO=performance.now()}};
}
