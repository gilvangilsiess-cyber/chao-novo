/* ================= v125 · FERRAMENTAS INTELIGENTES =================
   O dedo manda: o quadrado tocado é o quadrado trabalhado, com a ferramenta certa.
   Toque durante um golpe não se perde: entra na fila (marcada no chão) e sai na ordem. */
const FILA125=[];FILA125.map=null;P.mao125=undefined;P.alvo125=null;P.arou125=-1e9;
const TRAB125=new Set(['Colher','Regar','Plantar','Pegar','Cortar','Quebrar','Roçar','Juntar','Arar','Adubar','Cavar','Encher','Desfazer','Recolher']);
const BRACAL125=new Set(['hoe','can','axe','pick','scythe']);
const golpeando125=()=>!!P.swingItem&&performance.now()-P.swing<durSwing(P.swingItem);
const dentro125=(x,y)=>x>=0&&y>=0&&x<MW&&y<MH;
/* verbos que faltavam: encher com o regador na mão em qualquer água, desfazer terra arada e recolher o que é seu */
{const _in=intencao;intencao=function(tx,ty){const r=_in.apply(this,arguments);if(r&&r.v!=='Pescar'||MAP.interior||!dentro125(tx,ty)||P.montado)return r;const s=segura(),i=idx(tx,ty),o=MAP.o[i],g=MAP.g[i];
  if(s==='can'&&g==='w'&&!o&&S.agua<capAgua())return{v:'Encher',t:'can',p:5};
  if(r)return r;if(s==='pick'&&MAP===S){if(g==='t'&&!o&&!(MAP.crops&&MAP.crops[i]))return{v:'Desfazer',p:2};if(o==='f'||o==='A'||o==='Z')return{v:'Recolher',p:4};const dv=S.postos&&S.postos[i];if(dv&&(dv==='muda'?o==='B':!o&&g==='p'&&!(MAP.crops&&MAP.crops[i])))return{v:'Retirar',p:1}}
  return r}}
/* o que fazer ali: com o que está na mão, ou com o que VOCÊ escolheu antes de ele trocar sozinho */
function intenc125(x,y){const it=intencao(x,y),c=P.mao125;if(c&&segura()!==c&&(!it||it.p<=3)){const k=slotDe(c);if(k>=0){const a=S.sel;let j=null;S.sel=k;try{j=intencao(x,y)}finally{S.sel=a}
  if(j&&TRAB125.has(j.v)&&(!it||j.p>=it.p||it.v==='Desfazer'))return Object.assign({},j,{slot:j.t?null:k,t:j.t})}}return it}
{const _se=selecionar;selecionar=function(k){const r=_se.apply(this,arguments);P.mao125=segura()||null;P.auto125=0;FILA125.length=0;return r}}
/* a mira do golpe em andamento é o quadrado tocado (partículas, água e corte caem no lugar certo) */
{const _al=alvo;alvo=function(){const A=P.alvo125;if(A&&A.map===MAP&&(performance.now()<A.ate||golpeando125()&&P.swing===A.sw))return[A.x,A.y];return _al.apply(this,arguments)}}
const AVISO125={};
function aviso125(id){const n=performance.now();if(n-(AVISO125.t||-1e9)<5000)return;AVISO125.t=n;
  toast(id==='hoe'?(MAP===S?'Aqui não dá pra arar.':'A enxada é pra terra da sua fazenda.'):id==='can'?'Nada pra regar aqui.':id==='axe'?'Nada pra cortar aqui.':id==='pick'?'Nada pra quebrar aqui.':'Nada pra roçar aqui.')}
/* ferramenta de trabalho não golpeia o vento: sem serviço naquele quadrado, ele não bate */
{const _us=usar;usar=function(tx,ty){try{const s=segura();if(BRACAL125.has(s)&&!MAP.interior&&!P.montado&&!P.fish&&!P.colo&&busy<=0&&dentro125(tx,ty)&&!(MAP.mina&&mobPerto(S.px,S.py-6,34))){const i=idx(tx,ty);
    if(!intencao(tx,ty)&&!MAP.o[i]&&!(MAP.crops&&MAP.crops[i])&&!buildingAt(tx,ty)&&MAP.g[i]!=='w'&&MAP.g[i]!=='q'){aviso125(s);return}}}catch(e){}
  return _us.apply(this,arguments)}}
function fazer125(x,y){const it=intenc125(x,y);if(!it)return false;if(P.mao125===undefined)P.mao125=segura()||null;const antes=segura();
  if(it.slot!=null||it.t&&slotDe(it.t)>=0)pegarFerramenta(it.t,it.slot);
  const[px,py]=ptile();if(x===px&&y===py)S.dir='down';else virarPara(x,y);
  const A=P.alvo125={x,y,map:MAP,ate:performance.now()+60,sw:0};if(it.v==='Arar')P.arou125=performance.now();
  usar(x,y);A.sw=P.swing;if(segura()!==antes&&segura()!==P.mao125)P.auto125=performance.now();P.idleT=0;return true}
/* acha o que o dedo quis tocar: copa de árvore vale a árvore, corpo de morador vale o morador, e o quadrado vence o boneco */
function mira125(wx,wy){const tx=Math.floor(wx/TS),ty=Math.floor(wy/TS),[px,py]=ptile(),forte=q=>q&&q.p>=4;
  const ab=dentro125(tx,ty+1)&&intencao(tx,ty+1);if(ab&&ab.v==='Falar'&&!(px===tx&&py===ty))return[tx,ty+1];
  const it=dentro125(tx,ty)?intenc125(tx,ty):null;if(forte(it))return[tx,ty];
  for(const d of[1,2])if(dentro125(tx,ty+d)&&MAP.o[idx(tx,ty+d)]==='T'&&intencao(tx,ty+d))return[tx,ty+d];
  if(it)return[tx,ty];
  if(tx===px&&ty===py-1&&wy>S.py-24)return[px,py]; /* corpo do boneco, sem serviço no quadrado de cima: vale o chão dele */
  let b=null,bd=FILA125.length?10:6;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const x=tx+dx,y=ty+dy;if(!dx&&!dy||!dentro125(x,y))continue;const q=intenc125(x,y);if(!q||q.p<5)continue;
    const ex=Math.max(x*TS-wx,0,wx-(x+1)*TS),ey=Math.max(y*TS-wy,0,wy-(y+1)*TS),d=Math.hypot(ex,ey);if(d<bd){bd=d;b=[x,y]}}
  return b||[tx,ty]}
const dist125=(x,y)=>{const[px,py]=ptile();return Math.max(Math.abs(x-px),Math.abs(y-py))};
function poe125(x,y,v){if(FILA125.map!==MAP){FILA125.length=0;FILA125.map=MAP}const o=MAP.o[idx(x,y)],lim=MULTI.has(o)||o==='%'?3:1;
  let n=0;for(const q of FILA125)if(q.x===x&&q.y===y)n++;if(n<lim&&FILA125.length<14)FILA125.push({x,y,v,indo:0,t:performance.now()});passo125()}
function passo125(){const F=FILA125;if(!F.length)return;if(F.map!==MAP||paused()||P.desmaio||P.fish||P.montado||P.colo||MAP.interior||performance.now()<P.cansaAte||jv.x||jv.y){F.length=0;return}
  if(busy>0||golpeando125())return;const q=F[0];if(q.indo&&P.target)return;
  const it=intenc125(q.x,q.y);if(!it||it.v!==q.v){F.shift();return}
  if(dist125(q.x,q.y)<=1){P.target=null;P.path=null;P.act=null;F.shift();fazer125(q.x,q.y);return}
  if(q.indo>=2){F.shift();return}
  const[px,py]=ptile(),c=acharCaminho(px,py,q.x,q.y,true);if(!c||PARCIAL){F.shift();if(!F.length)toast('Não achei caminho até lá.');return}
  q.indo++;P.act=null;P.trava=0;P.path=c.length?c:[[S.px,S.py]];const f=P.path[P.path.length-1];P.target={x:f[0],y:f[1],e49:1}}
{const _up=update;update=function(dt){_up.apply(this,arguments);if(FILA125.length)passo125();
  else if(P.auto125&&performance.now()-P.auto125>1100&&busy<=0&&!golpeando125()&&!CVHOLD&&!P.target&&!P.fish&&!P.moving){P.auto125=0;const c=P.mao125;if(c&&segura()!==c&&slotDe(c)>=0&&!paused())pegarFerramenta(c)}}}
/* o ponto do mundo é o de quando o dedo encostou (a câmera anda enquanto ele caminha) */
{const _tm=telaMundo;telaMundo=function(e){return e&&e.mundo?[e.mundo[0],e.mundo[1]]:_tm.apply(this,arguments)}}
/* toque na tela */
{const _cd=cvDown;cvDown=function(e){if(paused())return;if(P.place||P.decor||MAP.interior||P.montado||P.colo||P.carrega||P.fish||typeof isoOn==='function'&&isoOn())return _cd(e);
  const[wx,wy]=telaMundo(e),noBoneco=Math.abs(wx-S.px)<9&&wy<S.py+3&&wy>S.py-28,s=segura(),I=s&&ITEMS[s];
  if(MAP.mina){const m=mobPerto(wx,wy-4,18)||mobPerto(S.px,S.py-6,28);if(m&&Math.hypot(m.x-S.px,m.y-S.py)<46){ataque125(m);return}}
  if(noBoneco&&I&&(I.comida||I.vida44||typeof seguravel49==='function'&&seguravel49(s))&&wy>S.py-24)return _cd(e);
  const[x,y]=mira125(wx,wy);if(!dentro125(x,y))return _cd(e);const it=intenc125(x,y),d=dist125(x,y);P.tarefa=null;
  if(it&&TRAB125.has(it.v)){const arando=performance.now()-P.arou125<6000||FILA125.some(q=>q.v==='Arar');
    if(d<=1||it.v!=='Arar'||arando&&d<=4){if(!FILA125.length&&P.target){P.target=null;P.path=null;P.act=null}poe125(x,y,it.v);return}}
  else if(it&&d<=1){FILA125.length=0;P.target=null;P.path=null;P.act=null;if(busy>0||golpeando125()){FILA125.map=MAP;FILA125.push({x,y,v:it.v,indo:0})}else fazer125(x,y);return}
  FILA125.length=0;const[px,py]=ptile();if(x===px&&y===py){const[ax,ay]=alvo();if(intencao(ax,ay)&&s&&!BRACAL125.has(s))acao();return}
  P.target=null;P.path=null;if(d<=1)virarPara(x,y);irAte(wx,wy+4,x,y);P.tapT=performance.now()}}
/* o botão usa a mesma inteligência do toque */
{const _ac=acao;acao=function(){if(!paused()&&!MAP.interior&&!P.montado&&!P.fish&&!P.colo&&!P.carrega&&busy<=0&&!golpeando125()&&!(MAP.mina&&mobPerto(S.px,S.py-6,34))){const[x,y]=alvo(),it=dentro125(x,y)&&intenc125(x,y);if(it&&TRAB125.has(it.v)){FILA125.length=0;fazer125(x,y);return}}return _ac.apply(this,arguments)}}
/* luta: toque vira golpe na direção do bicho, e o toque adiantado emenda o próximo */
P.ataq125=0;
function ataque125(m){const k=ARMAS[segura()]?S.sel:melhorArma();if(k<0)return;if(P.mao125===undefined)P.mao125=segura()||null;if(k!==S.sel){pegarFerramenta(null,k);P.auto125=performance.now()+2500}
  if(busy>0||golpeando125()){P.ataq125=performance.now();return}
  if(m){const dx=m.x-S.px,dy=m.y-S.py;S.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up')}P.ataq125=0;P.target=null;P.path=null;const t0=P.swing,arma=segura();atacar(arma);
  /* avanço: se o bicho foi empurrado, ele dá o passo junto com o golpe */
  if(m&&P.swing!==t0&&!ARMAS[arma].tiro){const dx=m.x-S.px,dy=m.y-S.py,d=Math.hypot(dx,dy)||1,a=Math.min(18,d-15);if(a>1)P.av125={x:dx/d*a/130,y:dy/d*a/130,r:130}}}
{const _up=update;update=function(dt){const A=P.av125;if(A){const q=Math.min(dt,A.r);A.r-=q;const x=S.px+A.x*q,y=S.py+A.y*q;if(!colide(x,S.py))S.px=x;if(!colide(S.px,y))S.py=y;if(A.r<=0)P.av125=null}_up.apply(this,arguments)}}
{const _up=update;update=function(dt){_up.apply(this,arguments);if(P.ataq125&&busy<=0&&!golpeando125()){const v=performance.now()-P.ataq125<500;P.ataq125=0;if(v&&MAP.mina&&!paused())ataque125(mobPerto(S.px,S.py-6,46))}}}
/* segurar o dedo no mesmo quadrado repete o serviço; no resto, ele segue o dedo */
function segura125(e0){if(MAP.interior||P.montado||P.colo||P.carrega||P.place)return 0;const[wx,wy]=telaMundo(e0),[x,y]=mira125(wx,wy);if(!dentro125(x,y)||dist125(x,y)>1)return 0;const it=intenc125(x,y);
  return it&&TRAB125.has(it.v)?{x,y,v:it.v,ms:it.v==='Arar'||it.v==='Plantar'?420:260}:0}
/* fila marcada no chão */
function desenhaFila125(now){if(!FILA125.length||FILA125.map!==MAP)return;const a=.6+.25*Math.sin(now/160);ctx.lineWidth=.8;let n=0;const vis=new Set();
  for(const q of FILA125){const k=q.x+','+q.y;if(vis.has(k))continue;vis.add(k);const X=q.x*TS,Y=q.y*TS,m=n++?1.5:.5;ctx.fillStyle=`rgba(255,236,170,${a*.22})`;ctx.fillRect(X+m,Y+m,16-2*m,16-2*m);
    ctx.strokeStyle=`rgba(255,244,205,${a})`;ctx.beginPath();for(const[cx,cy,sx,sy]of[[X+m,Y+m,1,1],[X+16-m,Y+m,-1,1],[X+m,Y+16-m,1,-1],[X+16-m,Y+16-m,-1,-1]]){ctx.moveTo(cx+4*sx,cy);ctx.lineTo(cx,cy);ctx.lineTo(cx,cy+4*sy)}ctx.stroke()}}

/* ================= v125 · CORPO ARTICULADO: pernas, tronco, cabeça e braços de verdade em cada golpe ================= */
/* quadro: [k, mãoX, mãoY, ângulo, inclina, agacha, pulo, pernas, comprimento]; x positivo = pra frente */
const G125={
 over:{side:[[0,6,-7,.9,0,0,0,1,1],[.3,-3.5,-12.5,-.7,-.13,-.8,.5,1.06,1],[.46,-5,-13.5,-1,-.2,-1.1,3.2,1.1,1],[.6,8.5,-5,2.25,.25,2,0,1.25,1],[.74,8.2,-5.4,2.18,.2,1.6,0,1.22,1],[1,6,-7,.9,0,0,0,1,1]],
  down:[[0,4,-6,2.3,0,0,0,1,.85],[.3,7.5,-12,.35,.07,-.8,.5,1.06,.95],[.46,8,-13,.2,.1,-1.1,3.2,1.1,1],[.6,1,-3.2,3.1,-.03,2.2,0,1.28,.85],[.74,1,-3.6,3.08,-.02,1.8,0,1.24,.85],[1,4,-6,2.3,0,0,0,1,.85]],
  up:[[0,6,-8,.7,0,0,0,1,.9],[.3,7.5,-11,2.3,-.06,-.6,.5,1.05,.85],[.46,8,-11.5,2.6,-.09,-1,3.2,1.1,.85],[.6,7,-12,.12,.04,1.6,0,1.22,1],[.74,7,-11.8,.16,.03,1.3,0,1.2,1],[1,6,-8,.7,0,0,0,1,.9]]},
 talho:{side:[[0,6,-7,1.1,0,0,0,1,1],[.3,-5,-9.5,-1.25,-.14,.4,0,1.14,1],[.46,-6.5,-10,-1.55,-.2,.6,0,1.2,1],[.6,8.5,-7.5,1.85,.22,1.3,0,1.28,1],[.74,8.2,-7.6,1.78,.18,1.1,0,1.25,1],[1,6,-7,1.1,0,0,0,1,1]],
  down:[[0,5,-6,2.2,0,0,0,1,.85],[.3,8.5,-9,1.1,.09,.3,0,1.14,1],[.46,9.5,-10.5,.8,.13,.4,0,1.2,1],[.6,-1,-4.8,3.35,-.06,1.7,0,1.3,.88],[.74,-1,-5,3.3,-.05,1.5,0,1.27,.88],[1,5,-6,2.2,0,0,0,1,.85]],
  up:[[0,6,-8,.8,0,0,0,1,.9],[.3,9,-9,1.9,.08,.3,0,1.12,.95],[.46,9.5,-9,2.15,.12,.5,0,1.18,.95],[.6,5.5,-12.5,-.12,-.07,1.4,0,1.26,1],[.74,5.7,-12.3,-.08,-.05,1.2,0,1.24,1],[1,6,-8,.8,0,0,0,1,.9]]},
 foice:{side:[[0,5,-6,2,0,0,0,1,.95],[.3,-5,-6.5,4,-.1,1,0,1.18,.9],[.46,-7,-7,4.3,-.15,1.3,0,1.22,.9],[.6,8.5,-5.5,1.75,.18,1.6,0,1.3,1],[.74,8,-7.5,1.2,.12,1.1,0,1.25,.95],[1,5,-6,2,0,0,0,1,.95]],
  down:[[0,5,-6,2,0,0,0,1,.9],[.3,8.5,-7.5,1.7,.09,.8,0,1.16,.95],[.46,9.5,-8,1.45,.13,1,0,1.22,.95],[.6,-7,-5.5,4.2,-.1,1.6,0,1.3,.95],[.74,-8,-6.5,4.6,-.1,1.2,0,1.26,.95],[1,5,-6,2,0,0,0,1,.9]],
  up:[[0,-5,-8,-.9,0,0,0,1,.9],[.3,-8.5,-8,-1.5,-.08,.8,0,1.16,.95],[.46,-9.5,-8,-1.8,-.12,1,0,1.22,.95],[.6,8,-11,1.1,.09,1.4,0,1.28,.95],[.74,9,-10,1.5,.09,1.1,0,1.24,.95],[1,-5,-8,-.9,0,0,0,1,.9]]},
 esp0:{side:[[0,4,-7,1.1,0,0,0,1,1],[.22,-4,-12.5,-1,-.12,.2,0,1.12,1],[.34,-5.5,-13,-1.35,-.17,.3,0,1.16,1],[.55,9.5,-6,2.05,.24,1.7,0,1.34,1.05],[.7,8.5,-5,2.4,.2,1.4,0,1.3,1],[1,5,-7,1.4,0,0,0,1,1]],
  down:[[0,6,-7,2.1,0,0,0,1,.95],[.22,8.5,-12,.8,.09,.1,0,1.1,1],[.34,9.5,-12.5,.55,.13,.2,0,1.14,1],[.55,-7,-4.5,3.95,-.1,1.7,0,1.34,1],[.7,-8,-5,4.25,-.09,1.4,0,1.3,1],[1,6,-7,2.1,0,0,0,1,.95]],
  up:[[0,6,-8,.8,0,0,0,1,.95],[.22,-8,-9,-1.6,-.09,.2,0,1.1,1],[.34,-9,-9,-1.9,-.12,.4,0,1.14,1],[.55,8,-12.5,.9,.1,1.4,0,1.32,1.05],[.7,9,-11.5,1.3,.09,1.1,0,1.28,1],[1,6,-8,.8,0,0,0,1,.95]]},
 esp1:{side:[[0,7,-5,2.3,.1,1,0,1.2,1],[.18,-1,-4.5,3.7,.05,1.7,0,1.26,.95],[.28,-3,-5,4,.02,2,0,1.3,.95],[.55,9,-12,.65,-.04,-.6,1.6,1.16,1.05],[.7,7.5,-13.5,.25,-.08,-.8,1,1.1,1],[1,5,-7,1.4,0,0,0,1,1]],
  down:[[0,-7,-5,4.1,-.05,1,0,1.2,1],[.18,-9,-7,4.6,-.11,1.2,0,1.24,1],[.28,-9.5,-8,4.8,-.13,1.3,0,1.26,1],[.55,8,-5,2.15,.12,1,1,1.3,1],[.7,9,-7,1.7,.12,.6,.6,1.24,1],[1,6,-7,2.1,0,0,0,1,.95]],
  up:[[0,8,-10,1.3,.05,1,0,1.2,1],[.18,9.5,-9,1.8,.1,1.2,0,1.24,1],[.28,10,-9,2,.12,1.3,0,1.26,1],[.55,-8,-12.5,-.9,-.1,.6,1.4,1.3,1.05],[.7,-9,-11.5,-1.3,-.1,.4,.8,1.24,1],[1,6,-8,.8,0,0,0,1,.95]]}};
const CURV125=[easeO,easeO,easeI,t=>t,easeIO],SEQ125=['right','down','left','up'];
const TIPO125=id=>id==='axe'?'talho':id==='scythe'?'foice':id==='facao'?'esp'+Math.min(1,P.combo125||0):'over';
const giro125=id=>id==='facao'&&P.combo125===2;
function kf125(F,k){let i=0;while(i<F.length-2&&k>F[i+1][0])i++;const a=F[i],b=F[i+1],t=Math.max(0,Math.min(1,(k-a[0])/(b[0]-a[0]||1))),e=CURV125[i](t);return a.map((v,j)=>j?v+(b[j]-v)*e:k)}
function pose125(id,dir,k){if(giro125(id)){/* golpe final: gira o corpo inteiro com a lâmina esticada */
    const u=k<.2?0:k>.72?1:easeIO((k-.2)/.52),a0={down:0,right:-Math.PI/2,up:Math.PI,left:Math.PI/2}[dir],a=a0+u*Math.PI*2,cx=Math.sin(a),cy=Math.cos(a),r=k<.2?4+k*20:k>.72?8-(k-.72)*10:8;
    const vx=-cx,vy=cy*.55,th=Math.atan2(vx,-vy),q=((Math.round(a/(Math.PI/2))%4)+4)%4;
    return{h:[-cx*r,-7.5+cy*r*.42],th,len:.62+.42*Math.hypot(vx,vy),inc:0,ag:k<.2?k*8:k>.72?1.6*(1-(k-.72)/.28):.4,pulo:k>.2&&k<.72?Math.sin((k-.2)/.52*Math.PI)*3.5:0,per:1.2,tras:cy<-.1,um:1,dir:['down','left','up','right'][q],giro:1}}
  const lado=dir==='left'||dir==='right',v=kf125(G125[TIPO125(id)][lado?'side':dir],k),alto=v[2]<-11&&v[1]<0;
  return{h:[v[1],v[2]],th:v[3],inc:v[4],ag:v[5],pulo:id==='marreta'?v[6]*1.35:v[6],per:v[7],len:v[8],um:id==='facao',tras:lado?v[1]<-1&&id!=='scythe'||alto:dir==='up'?!(k>.12&&k<.5&&(id!=='scythe'&&id!=='facao')):false,dir}}
/* cores do braço saem da própria roupa */
let COR125=null;function cores125(){const im=ART.eu_down_ergue;if(COR125&&COR125.im===im)return COR125;const c={im,r:['#4a1016','#a82a30','#d84840'],p:['#8a4a34','#e8a07a','#ffd2ac']};
  try{const L={},d=im.getContext('2d').getImageData(0,0,im.width,im.height).data,e=im.width/24;for(let y=22;y<27;y++)for(let x=8;x<16;x++){const o=((y*e+e/2|0)*im.width+(x*e+e/2|0))*4;if(d[o+3]<200)continue;const k=d[o]+','+d[o+1]+','+d[o+2];L[k]=(L[k]||0)+1}
    const C=Object.keys(L).map(k=>k.split(',').map(Number)).sort((a,b)=>(a[0]*3+a[1]*6+a[2])-(b[0]*3+b[1]*6+b[2]));if(C.length){const f=(q,m=1)=>`rgb(${q.map(v=>Math.min(255,v*m|0)).join()})`;c.r=[f(C[0],.62),f(C[C.length>>1]),f(C[C.length-1],1.04)]}
    const P0=VIS.pele[(S.visual||{}).pele]||VIS.pele.clara;c.p=[P0[0],P0[2]||P0[1],P0[3]||P0[2]]}catch(e){}return COR125=c}
const q125=v=>Math.round(v*2)/2;
function braco125(ox,oy,mx,my,punho){const C=cores125(),dx=mx-ox,dy=my-oy,d=Math.hypot(dx,dy)||1,n=Math.max(2,Math.ceil(d*1.6)),cot=Math.min(1.6,Math.max(0,8-d)*.35),cxx=(ox+mx)/2-dy/d*0+(dx<0?-cot:cot)*.3,cyy=(oy+my)/2+cot;
  const pt=t=>[(1-t)*(1-t)*ox+2*(1-t)*t*cxx+t*t*mx,(1-t)*(1-t)*oy+2*(1-t)*t*cyy+t*t*my];
  ctx.fillStyle=C.r[0];for(let i=0;i<=n;i++){const p=pt(i/n);ctx.fillRect(q125(p[0]-1.75),q125(p[1]-1.75),3.5,3.5)}
  for(let i=0;i<=n;i++){const p=pt(i/n);ctx.fillStyle=C.r[1];ctx.fillRect(q125(p[0]-1),q125(p[1]-1),2,2)}
  ctx.fillStyle=C.r[2];for(let i=0;i<n;i++){const p=pt(i/n);ctx.fillRect(q125(p[0]-1),q125(p[1]-1),1,1)}
  if(punho!==false)mao125(mx,my)}
function mao125(x,y){const C=cores125();x=q125(x);y=q125(y);ctx.fillStyle=C.p[0];ctx.fillRect(x-2,y-1.5,4,3);ctx.fillRect(x-1.5,y-2,3,4);ctx.fillStyle=C.p[1];ctx.fillRect(x-1.5,y-1.5,3,3);ctx.fillStyle=C.p[2];ctx.fillRect(x-1.5,y-1.5,1.5,1.5)}
/* corpo em três partes: sem custo fora do golpe, 3 desenhos durante */
function corpo125(now,p,dir,olhos){const s=dir==='left'?-1:1,lado=dir==='left'||dir==='right',a=p.inc*(lado?s:1),ag=p.ag||0;
  const parte=(y0,y1,fn,st)=>{ctx.save();fn();ctx.beginPath();ctx.rect(-26,y0,52,y1-y0);ctx.clip();drawDoll('eu',0,0,Object.assign({dir,fase:0,mov:0,t:now,sy:1,pose:'segurar'},st));ctx.restore()};
  const tronco=()=>{ctx.translate(0,ag);ctx.translate(0,-3);ctx.rotate(a);ctx.scale(1+ag*.025,1-ag*.03);ctx.translate(0,3)};
  parte(ag<0?-6:-4.2,4,()=>ctx.scale(p.per||1,1));
  parte(-10,-2.6,tronco);
  parte(-40,-9.4,()=>{tronco();ctx.translate(lado?s*a*s*2.2:0,-9.5+(ag>0?ag*.35:0));ctx.rotate(a*(ag>0?.35:-.3));ctx.translate(0,9.5)},olhos?{pose:'',pisca:1}:null)}
/* ferramentas com a cor do metal: normal, cobre, ferro e ouro */
MAO_SPR.facao=pxa(14,38,(g,p)=>{p(6,28,3,9,'#5a2e18');p(6,28,1,9,'#8a5230');p(6,30,3,1,'#c89a5a');p(6,33,3,1,'#c89a5a');p(5,36,5,2,'#d8a83a');p(2,25,11,3,'#c8922e');p(2,25,11,1,'#ffe08a');p(1,24,2,3,'#e8b84a');p(12,24,2,3,'#a87420');
  p(5,5,5,20,'#c4ccd6');p(5,5,2,20,'#f6faff');p(9,5,1,20,'#8a94a4');p(7,7,1,16,'#a4aebc');p(6,2,4,3,'#dfe6ee');p(7,0,2,2,'#ffffff')});
const METAL125=[null,['#5e2c12','#a85a28','#e08c4c','#ffd2a6'],['#33455c','#647c98','#9ebcd8','#eef8ff'],['#75500e','#c08a1a','#f0c640','#fff4ae']],SPR125={};
function spr125(id){const b=MAO_SPR[id];if(!b)return null;let n=(S.tools&&S.tools[id])||0;if(id==='facao')n=n>=2?3:n?2:0;if(!n||!METAL125[n])return b;const k=id+n;if(SPR125[k])return SPR125[k];
  const c=document.createElement('canvas');c.width=b.width;c.height=b.height;const g=c.getContext('2d');g.drawImage(b,0,0);try{const I=g.getImageData(0,0,c.width,c.height),d=I.data,M=METAL125[n].map(h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)));
    for(let i=0;i<d.length;i+=4){if(d[i+3]<40)continue;const r=d[i],v=d[i+1],a=d[i+2],mx=Math.max(r,v,a),mn=Math.min(r,v,a);if(mx-mn>30||mx<70)continue;const L=(mx-70)/185,q=M[L>.82?3:L>.5?2:L>.18?1:0];d[i]=q[0];d[i+1]=q[1];d[i+2]=q[2]}g.putImageData(I,0,0)}catch(e){return b}return SPR125[k]=c}
const ESC125={facao:.95,marreta:1.22,scythe:1.24,hoe:1.18,axe:1.18,pick:1.2},PEGA125={facao:.12,marreta:.3,scythe:.34,hoe:.32,axe:.3,pick:.32};
function ponta125(id,p,f){const b=MAO_SPR[id],L=b.height/AR*ESC125[id]*p.len*(1-PEGA125[id])*(f||1);return[p.h[0]+Math.sin(p.th)*L,p.h[1]-Math.cos(p.th)*L]}
function ferr125(id,p){const b=spr125(id);if(!b)return;const e=ESC125[id],W=b.width/AR*e,H=b.height/AR*e;ctx.save();ctx.translate(p.h[0],p.h[1]);ctx.rotate(p.th);ctx.scale(1,p.len);ctx.drawImage(b,-W/2,-H*(1-PEGA125[id]),W,H);ctx.restore()}
/* rastro do golpe: fita que acompanha o caminho verdadeiro da ponta */
function rastro125(id,dir,k,dy){const ar=ARMAS[id]&&id!=='marreta',ini=id==='facao'?(giro125(id)?.2:.3):.47,fim=id==='facao'?(giro125(id)?.8:.74):.72;if(k<ini||k>fim)return;const t0=Math.max(ini,k-(giro125(id)?.24:.15)),N=giro125(id)?16:9,A=[],B=[];
  for(let i=0;i<=N;i++){const p=pose125(id,dir,t0+(k-t0)*i/N);A.push(ponta125(id,p,1));B.push(ponta125(id,p,ar?.42:.6));A[i][1]-=p.pulo-dy;B[i][1]-=p.pulo-dy}
  const ap=Math.min(1,(fim-k)/.12),n=(S.tools&&S.tools.facao)||0,cor=ar?(n>=2?['255,214,90','255,244,190']:n?['150,205,255','235,248,255']:['214,236,255','255,255,255']):['255,250,228','255,255,255'];
  for(let i=0;i<N;i++){const f=(i+1)/N;ctx.fillStyle=`rgba(${cor[0]},${(ar?.62:.34)*f*f*ap})`;ctx.beginPath();ctx.moveTo(A[i][0],A[i][1]);ctx.lineTo(A[i+1][0],A[i+1][1]);const m=1-f*.9;ctx.lineTo(B[i+1][0]+(A[i+1][0]-B[i+1][0])*m*.6,B[i+1][1]+(A[i+1][1]-B[i+1][1])*m*.6);const w=1-(i/N)*.9;ctx.lineTo(B[i][0]+(A[i][0]-B[i][0])*w*.6,B[i][1]+(A[i][1]-B[i][1])*w*.6);ctx.closePath();ctx.fill()}
  ctx.strokeStyle=`rgba(${cor[1]},${(ar?.95:.7)*ap})`;ctx.lineWidth=ar?1.1:.7;ctx.beginPath();for(let i=N>>1;i<=N;i++)i===N>>1?ctx.moveTo(A[i][0],A[i][1]):ctx.lineTo(A[i][0],A[i][1]);ctx.stroke()}
/* suor na testa */
const SUOR125=[];function suor125(n){const s=S.dir==='left'?1:S.dir==='right'?-1:0;for(let i=0;i<n;i++)SUOR125.push({x:S.px+(s||(i%2?1:-1))*(5+Math.random()*3),y:S.py-17-Math.random()*4,vx:(s||(i%2?1:-1))*(.018+Math.random()*.025),vy:-.035-Math.random()*.025,t:performance.now()})}
function desenhaSuor125(now){for(let i=SUOR125.length-1;i>=0;i--){const q=SUOR125[i],e=now-q.t;if(e>560){SUOR125.splice(i,1);continue}const x=q.x+q.vx*e,y=q.y+q.vy*e+.00016*e*e;ctx.globalAlpha=e>400?(560-e)/160:1;ctx.fillStyle='#3f86c4';ctx.fillRect(x-1,y-1.2,2,2.6);ctx.fillStyle='#d8f2ff';ctx.fillRect(x-.5,y-.8,1,1.4)}ctx.globalAlpha=1}
const ART125=new Set(['hoe','axe','pick','scythe','marreta','facao']);
/* em que pose o corpo está agora (null = desenho normal) */
function estado125(now){if(P.desmaio||P.montado||typeof isoOn==='function'&&isoOn()||!ART.eu_down_ergue)return null;const id=P.swingItem,sw=now-P.swing,k=id?sw/durSwing(id):2;
  if(k>=0&&k<1&&ART125.has(id))return{t:'golpe',id,k};if(k>=0&&k<1&&id==='can')return{t:'rega',k};if(k>=0&&k<1&&id==='estilingue')return{t:'tiro',k};if(P.puxada)return{t:'puxa',k:Math.min(1,(now-P.puxada.t0)/360)};if(P.lanca&&P.fish)return{t:'lanca',k:Math.min(1,(now-P.lanca.t0)/650)};if(P.fish)return{t:'espera',k:0};return null}
function heroi125(now,E){const dir=S.dir,s=dir==='left'?-1:1,lado=dir==='left'||dir==='right',osT=lado?[1.5,-1.5]:[4,-4];ctx.save();ctx.translate(Math.round(S.px*AR)/AR,Math.round(S.py*AR)/AR);
  try{if(E.t==='golpe'){const{id,k}=E,p=pose125(id,dir,k),av=id==='facao'&&k>.3&&k<.85?Math.sin((k-.3)/.55*Math.PI)*3:0,D=DIRS[dir];if(av&&!p.giro)ctx.translate(D[0]*av,D[1]*av*.8);
      /* no impacto o corpo treme um tiquinho; no preparo ele junta força */
      if(PESADA.has(id)&&k>.36&&k<.47)ctx.translate(Math.sin(now/14)*.25,0);
      ctx.translate(0,-p.pulo);const d2=p.dir,ld=d2==='left'||d2==='right',s2=d2==='left'?-1:1,fx2=fn=>{ctx.save();if(!p.giro&&s<0)ctx.scale(-1,1);fn();ctx.restore()};
      const ox=ld?1:0,ombros=[[ld?1.5:4,-8+p.ag],[ld?-1.5:-4,-8+p.ag]],bx=p.inc*5*(ld?1:0);
      const g2=dir==='down'&&Math.cos(p.th)<-.75?1.8:4.2,m2=p.um?null:[p.h[0]-Math.sin(p.th)*g2*p.len+(g2<3?-2.2:0),p.h[1]+Math.cos(p.th)*g2*p.len];
      const armas=()=>fx2(()=>{rastro125(id,dir,k,p.pulo);if(p.um){const o=!p.giro&&(ld||p.h[0]>=0)||p.giro&&p.h[0]>=0?ombros[0]:ombros[1];ferr125(id,p);braco125(o[0]+bx,o[1],p.h[0],p.h[1])}
        else{braco125(ombros[1][0]+bx,ombros[1][1],m2[0],m2[1],false);ferr125(id,p);braco125(ombros[0][0]+bx,ombros[0][1],p.h[0],p.h[1]);mao125(m2[0],m2[1])}});
      const livre=()=>{if(!p.um)return;fx2(()=>{const x=p.h[0]>0?-1:1,o=x<0?ombros[1]:ombros[0];braco125(o[0]+bx,o[1],o[0]+x*(4+p.ag),-5+p.ag*.3)})};
      if(p.tras)armas();if(d2==='up'||ld)livre();corpo125(now,p,d2,k>.4&&k<.8&&id!=='facao');if(d2==='down')livre();if(!p.tras)armas();else if(ld&&!p.giro)fx2(()=>braco125(ombros[0][0]+bx,ombros[0][1],p.h[0]+1,p.h[1]+.5))}
    else if(E.t==='rega'){const t=inclina48(E.k),q=pose48(dir,E.k),p={inc:lado?.13*t:0,ag:.4+t*.9,per:1+t*.14};const bal=Math.sin(now/45)*.25*t;ctx.translate(bal,0);const mx=q.x-S.px,my=q.y-S.py-(q.cima?-3.4:4.2),b=()=>{braco125((lado?-1.2*s:-4),-8+p.ag,mx-(lado?s*1.8:dir==='up'?2.5:2),my+.6);braco125((lado?1.6*s:4),-8+p.ag,mx+(lado?s*.8:1.6),my)};
      if(dir==='up')b();corpo125(now,p,dir,false);E.bracos=dir==='up'?null:b}
    else if(E.t==='tiro'){const t=Math.sin(Math.min(1,E.k*1.6)*Math.PI),p={inc:-.1*t,ag:.6*t,per:1+.16*t},D=DIRS[dir],mx=D[0]*7||(dir==='down'?4:5),my=dir==='down'?-5:dir==='up'?-12:-8.5;const b=()=>{braco125((lado?1.5*s:4),-8,mx,my);braco125((lado?-1.5*s:-4),-8,mx-(D[0]||0)*(4+4*t)-(lado?0:4*t),my+(lado?0:dir==='up'?2:-1));const c=ART.ic_estilingue;if(c)ctx.drawImage(c,mx-5,my-9,11,11)};if(dir==='up')b();corpo125(now,p,dir,false);if(dir!=='up')b()}
    else{const L=E.t,k=E.k;let inc=0,ag=.3,per=1.06,f=0;if(L==='lanca'){inc=k<.35?-.2*easeO(k/.35):k<.55?-.2+.44*easeI((k-.35)/.2):.24*(1-(k-.55)/.45);ag=k<.35?-.6:k<.6?1.6:.4;per=1+.24*Math.sin(Math.min(1,k*1.2)*Math.PI);f=k>.3&&k<.6}
      else if(L==='puxa'){const v=Math.sin(k*Math.PI);inc=-.26*v;ag=1.6*v;per=1+.3*v;f=1}else if(P.fish&&P.fish.st==='bite'){inc=-.12+Math.sin(now/50)*.03;ag=1.2;per=1.2;f=(now/300|0)%2}
      const p={inc:lado?inc:0,ag:lado?ag:ag+inc*-3,per},[hx,hy]=P.fish?rodTip():[S.px+DIRS[dir][0]*4.5,S.py-9],mx=hx-S.px,my=hy-S.py;
      const b=()=>{braco125((lado?-1.4*s:-4)+p.inc*s*5,-8+p.ag,mx-(lado?s*1.6:1),my+1.8);braco125((lado?1.6*s:4)+p.inc*s*5,-8+p.ag,mx,my)};
      if(dir==='up')b();corpo125(now,p,dir,f);if(dir!=='up')b()}
  }finally{ctx.restore()}}
/* vara com corpo, anéis e carretilha */
drawRod=function(now){const[hx,hy,tx,ty]=rodTip(),w=P.fish&&P.fish.st==='bite'?Math.sin(now/35)*1.2:0,cx=(hx+tx)/2+(tx-hx)*.05+w,cy=(hy+ty)/2-1.5,L=(lw,c,a,b)=>{ctx.strokeStyle=c;ctx.lineWidth=lw;ctx.beginPath();for(let i=0;i<=6;i++){const t=a+(b-a)*i/6,x=(1-t)*(1-t)*hx+2*(1-t)*t*cx+t*t*(tx+w),y=(1-t)*(1-t)*hy+2*(1-t)*t*cy+t*t*ty;i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke()};
  ctx.lineCap='round';ctx.lineJoin='round';const bx=hx-(tx-hx)*.2,by=hy-(ty-hy)*.2;ctx.strokeStyle='#2e1808';ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(bx,by);ctx.lineTo(hx,hy);ctx.stroke();L(2.4,'#2e1808',0,.55);L(1.8,'#2e1808',.5,1);
  ctx.strokeStyle='#8a4a22';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(bx,by);ctx.lineTo(hx,hy);ctx.stroke();L(1.3,'#c88a48',0,.55);L(.8,'#f0c486',.5,1);L(1.6,'#d8453a',.3,.34);L(1.3,'#d8453a',.62,.65);
  const rx=hx+(tx-hx)*.14,ry=hy+(ty-hy)*.14+1.3;ctx.fillStyle='#26303a';ctx.fillRect(rx-1.5,ry-1.5,3,3);ctx.fillStyle='#aebac6';ctx.fillRect(rx-1,ry-1,2,2)};
{const _dr=drawRod;drawRod=function(now){const f=P.fish,L=P.lanca;if(!f||!L||!f.lancando)return _dr.apply(this,arguments);const k=Math.min(1,(now-L.t0)/650),d=DIRS[S.dir],hx=S.px+d[0]*3*DK,hy=S.py-5.4*DK;let fx,fy;
  if(k<.35){fx=hx-d[0]*16-(d[0]?0:4);fy=hy-20-(S.dir==='down'?-6:0)}else if(k<.55){const u=(k-.35)/.2,ang=Math.PI*(1-u);fx=hx+Math.cos(ang)*16*(d[0]||1);fy=hy-Math.sin(ang)*18-4}else{const u=(k-.55)/.45;fx=hx+(f.bx-hx)*u;fy=hy-10+(f.by-hy+10)*u-Math.sin(u*Math.PI)*22}
  const real=[f.bx,f.by,f.st];f.bx=fx;f.by=fy;f.st='cast';try{_dr.apply(this,arguments)}finally{[f.bx,f.by,f.st]=real}}}
/* combo da espada: corte, corte de volta e giro */
P.combo125=0;P.cbT125=-1e9;
{const _an=anim;anim=function(id){if(id==='facao'){const n=performance.now();P.combo125=n-P.cbT125<900?((P.combo125||0)+1)%3:0;P.cbT125=n+[300,280,440][P.combo125]}const r=_an.apply(this,arguments);if(id==='facao'&&P.combo125===2)try{sfx('nivelx')}catch(e){}return r}}
{const _ga=golpeArma;golpeArma=function(id){if(id==='facao'&&P.combo125===2){const A=ARMAS.facao,sv=[A.alc,A.raio,A.dano,A.kb];A.alc=0;A.raio=30;A.dano+=1;A.kb=.26;try{const r=_ga.apply(this,arguments);RINGS.push({x:S.px,y:S.py-2,t:performance.now()});return r}finally{[A.alc,A.raio,A.dano,A.kb]=sv}}return _ga.apply(this,arguments)}}
{const _im=impacto;impacto=function(now){const id=P.swingItem;const r=_im.apply(this,arguments);try{if(PESADA.has(id)){const e=S.energia/energiaMax();suor125(e<.3?3:e<.6?2:Math.random()<.45?1:0);
    for(let k=0;k<4;k++)CACOS.push({k:'poeira',x:S.px+(k<2?-6:6)+(Math.random()-.5)*3,y:S.py,z:.5,vx:(k<2?-1:1)*.012,vy:0,vz:.004,r:1.2+Math.random(),t:now,vida:320+Math.random()*160})}}catch(e){}return r}}
if(window.I18N&&I18N.en)Object.assign(I18N.en,{'Desfazer':'Undo','Recolher':'Pick up','Aqui não dá pra arar.':"You can't till here.",'A enxada é pra terra da sua fazenda.':'The hoe is for your own farmland.','Nada pra regar aqui.':'Nothing to water here.','Nada pra cortar aqui.':'Nothing to chop here.','Nada pra quebrar aqui.':'Nothing to break here.','Nada pra roçar aqui.':'Nothing to cut here.','Não achei caminho até lá.':"I couldn't find a way there."});
