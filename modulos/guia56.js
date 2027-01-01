/* ================= GUIA 56: ninguém fica perdido =================
   1) o Tião visita o sítio no dia 7 e dá uma mochila maior, explicando as próximas;
   2) "🎯 O que fazer agora": um objetivo sempre na tela, com seta até o lugar;
   3) ao entrar num lugar, aparece o nome dele e pra que ele serve;
   4) a mochila se amplia de dentro dela mesma. */
document.head.insertAdjacentHTML('beforeend',`<style>
#obj56{position:fixed;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top) + 6px);z-index:40;background:rgba(20,14,8,.82);color:#fff3d6;border:2px solid #e0b050;border-radius:14px;padding:5px 12px 5px 9px;font:700 13px/1.2 system-ui,sans-serif;max-width:min(46vw,420px);display:flex;gap:6px;align-items:center;box-shadow:0 2px 0 #0006;pointer-events:auto}
#obj56.hide{display:none}#obj56 small{display:block;font-weight:600;opacity:.8;font-size:11px}
#obj56 .ok56{color:#9ae86a}
#area56{position:fixed;left:0;right:0;top:22%;text-align:center;z-index:39;pointer-events:none;opacity:0;transition:opacity .8s}
#area56.on{opacity:1}#area56 b{display:block;font:900 clamp(24px,5vw,42px)/1.1 Georgia,serif;color:#fff6dc;text-shadow:0 3px 0 #0008,0 0 18px #000a;letter-spacing:.5px}
#area56 span{display:inline-block;margin-top:6px;font:700 clamp(12px,2.4vw,16px)/1.2 system-ui,sans-serif;color:#ffe6a8;background:rgba(0,0,0,.45);padding:4px 12px;border-radius:12px}
#bag56{margin:8px 0 2px;padding:8px;border-radius:12px;background:rgba(255,220,150,.12);display:flex;gap:8px;align-items:center;justify-content:space-between}
#bag56 small{display:block;opacity:.8}
/* v163: cada linha com a altura do que tem dentro; botões em até três por linha */
#dBody[data-tab="mochila"]{grid-auto-rows:max-content}
html body.ui2 #dBody[data-tab="mochila"]>#bagDet{min-height:0;align-self:start;align-items:start}
#bagDet div:has(>.g44)>.eng{display:none}
#bagActs{flex-wrap:wrap;align-content:flex-start;margin-top:12px}html body #bagActs .btn{flex:1 1 22%;min-width:0;margin:0;padding-left:6px;padding-right:6px}
html body #bagActs:has(.btn:nth-child(5)) .btn{flex-basis:30%}html body #bagActs#bagActs#bagActs .btn[data-a=vend54]{flex-basis:100%;min-height:42px}
html body #bagActs .btn small{color:inherit!important;opacity:.85!important}
#dBody[data-tab="mochila"] .who .st{grid-template-columns:max-content minmax(0,1fr)!important;column-gap:10px!important}
@media (orientation:landscape) and (max-width:800px){html body.ui2 #dBody[data-tab="mochila"]>.who{grid-template-columns:62px minmax(0,1fr)!important;gap:10px!important;padding:8px!important}#dBody[data-tab="mochila"] #whoC{width:58px!important;height:auto!important}
  #dBody[data-tab="mochila"] .who .st{font-size:12.5px!important;row-gap:0!important}#dBody[data-tab="mochila"] #bagDet{grid-template-columns:48px minmax(0,1fr)!important}#dBody[data-tab="mochila"] #bagDet img{width:48px!important;height:48px!important}
  html body #bagActs .btn{flex-basis:40%;font-size:14.5px}html body #bagDet b{font-size:15px!important}#dBody[data-tab="mochila"] .who .st span{white-space:nowrap}}
html body #bagDet b{overflow-wrap:anywhere}
@media (orientation:landscape) and (max-width:700px){html body #bagDet b{font-size:13.5px!important}#dBody[data-tab="mochila"] .who .st{font-size:11.5px!important;column-gap:7px!important}}
</style>`);
document.body.insertAdjacentHTML('beforeend','<div id="obj56" class="hide"></div><div id="area56"><b></b><span></span></div>');
/* ---------- 3. nome e foco de cada lugar ---------- */
const AREA56=()=>[[S,S.nomeFazenda||'Seu Sítio','Plante, regue, colha e cuide dos bichos'],[VILA,'Vila da Oliveira','Lojas, amigos, pedidos e festas'],[MATA,'A Mata','Frutas, cogumelos, bichos e segredos'],[LIT,'Rio e Praia','Pesca no rio e no mar, conchas e o quiosque'],
  [SERRA,'A Serra','Minério, cristais, a gruta e o mirante'],[typeof BREJO!=='undefined'?BREJO:null,'Brejo do Sabiá','Várzea, garças e a passarela quebrada'],[typeof TRILHA!=='undefined'?TRILHA:null,'Trilha Velha','O caminho antigo da serra e a fonte termal'],[typeof ALTO!=='undefined'?ALTO:null,'Alto da Serra','O ponto mais alto. Vento, neblina e mistério']];
let AREA56ULT=null,AREA56T=0;function mostraArea56(el){el.classList.add('on');clearTimeout(AREA56T);AREA56T=setTimeout(()=>el.classList.remove('on'),2600)}
setInterval(()=>{try{if(!MAP||MAP.interior||MAP.mina||(typeof T31!=='undefined'&&T31&&T31.modo))return;if(MAP===AREA56ULT)return;AREA56ULT=MAP;const a=AREA56().find(([m])=>m===MAP);if(!a)return;
  S.visto56=S.visto56||{};const k=AREA56().indexOf(a);S.visto56[k]=1;const el=$('area56');el.querySelector('b').textContent=a[1];el.querySelector('span').textContent=jaVi56?'':a[2];mostraArea56(el)}catch(e){}},300);
/* ---------- 1. o Tião chega com a mochila ---------- */
const V56={on:false};
function podeVisita56(){return S&&!(S.flags&&S.flags.tiaoMochila)&&(S.bagLvl||0)===0&&diaAbs()>=7&&S.min>=540&&S.min<1140&&MAP===S&&!CENA&&busy<=0&&!document.querySelector('.modal:not(.hide)')&&!(typeof T31!=='undefined'&&T31&&T31.modo)}
function comecaVisita56(){V56.on=true;V56.x=(S.W-1.5)*TS;V56.y=8*TS+12;V56.st='vem';V56.fase=0;V56.dir='left';sfx('tap');setTimeout(()=>{if(V56.on)toast('Alguém vem pela estrada da vila...')},300)}
setInterval(()=>{try{if(!V56.on&&podeVisita56())comecaVisita56();
  /* se a conversa for interrompida (desmaio, sono, troca de mapa), ele tenta de novo depois */
  if(V56.on&&V56.st==='fala'&&!CENA){V56.fl=(V56.fl||0)+1;if(V56.fl>2){V56.fl=0;V56.st=S.flags&&S.flags.tiaoMochila?'vai':'vem'}}else V56.fl=0;
  /* garantia: do 9º dia em diante, se ainda não recebeu, a mochila chega pela manhã de qualquer jeito */
  if(!V56.on&&!(S.flags&&S.flags.tiaoMochila)&&(S.bagLvl||0)===0&&diaAbs()>=9&&S.min>=360&&S.min<540&&!CENA&&!document.querySelector('.modal:not(.hide)')&&!(typeof T31!=='undefined'&&T31&&T31.modo))entregaMochila56()
}catch(e){}},1000);
function entregaMochila56(){S.flags=S.flags||{};S.flags.tiaoMochila=1;S.bagLvl=1;for(let k=0;k<9;k++)S.inv.push(null);try{S.amigos.tiao.conheceu=true;S.amigos.tiao.pts=Math.min(1000,(S.amigos.tiao.pts||0)+60)}catch(e){}bar();salvar();sfx('nivel');
  toastLongo('🎒 Bilhete na porta: "Passei aqui e não te achei. Deixei a mochila de lona do meu menino pra você. Cabe bem mais coisa! Quando encher, a Luzia costura uma maior. Tião, seu vizinho de cerca."')}
function anda56(dt){if(!V56.on)return;if(MAP!==S){V56.on=false;return}const sp=.045*dt;
  if(V56.st==='vem'){const tx=S.px+(S.px>V56.x?-20:20),ty=S.py,dx=tx-V56.x,dy=ty-V56.y,d=Math.hypot(dx,dy);V56.fase+=dt*.012;
    if(d<4){V56.st='fala';V56.dir=S.px<V56.x?'left':'right';S.dir=S.px<V56.x?'right':'left';conversa56()}else{V56.x+=dx/d*Math.min(d,sp);V56.y+=dy/d*Math.min(d,sp);V56.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'up':'down')}}
  else if(V56.st==='vai'){const tx=(S.W+1)*TS,ty=8*TS+12,dx=tx-V56.x,dy=ty-V56.y,d=Math.hypot(dx,dy);V56.fase+=dt*.012;V56.dir=dx>0?'right':'left';if(d<6)V56.on=false;else{V56.x+=dx/d*sp;V56.y+=dy/d*sp}}}
{const _up=update;update=function(dt){const r=_up.apply(this,arguments);try{anda56(dt)}catch(e){}return r}}
{const _dc=desenharColeta;desenharColeta=function(now,list){const r=_dc.apply(this,arguments);try{if(V56.on&&MAP===S)list.push({b:V56.y,d:()=>{ctx.fillStyle='rgba(20,30,20,.3)';ctx.beginPath();ctx.ellipse(V56.x,V56.y-.5,5.5,1.8,0,0,7);ctx.fill();
  drawDoll('tiao',V56.x,V56.y,{dir:V56.dir,fase:V56.fase,mov:V56.st!=='fala',t:now,pisca:now%4100<140,olha:0})}})}catch(e){}return r}}
function conversa56(){P.target=null;P.path=null;const nome=(S.nome||'vizinho');
  CENA={ev:{id:'tiao_mochila',npc:'tiao',titulo:'A mochila do Tião',cena:[
    {q:'tiao',f:(S.amigos.tiao&&S.amigos.tiao.conheceu)?'Ô de casa! É o Tião. Uma semana na lida e você ainda de pé! Isso merece um presente.':'Ô de casa! Sou o Tião, seu vizinho de cerca, lá do outro lado da estrada. Faz uma semana que vejo você na lida e ainda não tinha vindo dar as boas-vindas!'},
    {q:'tiao',f:'Olha só pra você, carregando tudo na mão... Essa bolsinha não dá pra nada. Toma: era a mochila de lona do meu menino, antes dele ir pra cidade.'},
    {a:()=>{S.flags=S.flags||{};S.flags.tiaoMochila=1;S.bagLvl=1;for(let k=0;k<9;k++)S.inv.push(null);try{S.amigos.tiao.conheceu=true;S.amigos.tiao.pts=Math.min(1000,(S.amigos.tiao.pts||0)+60)}catch(e){}bar();sfx('nivel');vib&&vib([20,40,20]);try{burst(S.px,S.py-14,18,['#ffe27a','#ffffff','#c8f08a'],{sp:.07,up:.08,life:800})}catch(e){}toast('🎒 Mochila média! Agora cabem '+S.inv.length+' itens.')}},
    {q:'tiao',f:'Quando ela encher de novo, procura a Luzia, na vila. Ela costura uma maior sob medida. Ou abre a mochila e toca em "Ampliar": dá na mesma, ela manda pelo correio.'},
    {q:'tiao',f:'O dinheiro vem da terra: planta, rega todo dia, colhe e põe no baú da fazenda. Na manhã seguinte a cooperativa paga. Bom trabalho, vizinho!'}],
    fim:()=>{V56.st='vai'}},k:-1};
  document.body.classList.add('cine');abrir('mTalk');proximaCena()}
/* ---------- 4. ampliar a mochila de dentro dela ---------- */
function custoBag56(){const bl=S.bagLvl||0;if(bl>=2)return null;return bl?{p:10000,m:{ouro:5},n:'Mochila grande'}:{p:2000,m:{},n:'Mochila média'}}
{const _rb=renderBag;renderBag=function(){const r=_rb.apply(this,arguments);try{const g=$('bagGrid');if(!g)return r;let el=$('bag56');const c=custoBag56();
  if(!c){if(el)el.remove();return r}if(!el){el=document.createElement('div');el.id='bag56';g.insertAdjacentElement('afterend',el)}
  const falta=Math.max(0,c.p-S.dinheiro),mat=Object.entries(c.m),okM=mat.every(([i,q])=>contar(i)>=q),ok=!falta&&okM;
  el.innerHTML=`<div><b>🎒 ${S.inv.length} espaços</b><small><span>${c.n}</span> · <span>+9 espaços</span> · <span>${c.p} 🪙</span>${mat.map(([i,q])=>' · <span>'+q+'× '+ITEMS[i].nome+'</span>').join('')}${falta?' · <span>faltam '+falta+' 🪙</span>':''}</small></div><button class="btn ${ok?'go':''}" id="bag56b" ${ok?'':'disabled'}>Ampliar</button>`}catch(e){}return r}}
document.addEventListener('click',e=>{if(!e.target.closest('#bag56b'))return;e.stopPropagation();const c=custoBag56();if(!c)return;if(S.dinheiro<c.p||!Object.entries(c.m).every(([i,q])=>contar(i)>=q)){toast('Ainda não dá.');return}
  S.dinheiro-=c.p;for(const[i,q]of Object.entries(c.m))tirar(i,q);S.bagLvl=(S.bagLvl||0)+1;for(let k=0;k<9;k++)S.inv.push(null);sfx('nivel');hud();bar();try{renderBag()}catch(e){}toast('🎒 '+c.n+'! Agora cabem '+S.inv.length+' itens.');salvar()},true);
/* ---------- 2. o que fazer agora ---------- */
const st56=()=>S.stats||{};
const vis56=k=>!!(S.visto56&&S.visto56[k]);
function cntT56(){let t=0,pl=0,mo=0;for(let i=0;i<S.g.length;i++)if(S.g[i]==='t')t++;for(const k in S.crops){pl++;if(S.wet[k])mo++}return{t,pl,mo}}
const OBJ56=[
  {id:'arar',t:'Prepare a terra',d:'Pegue a enxada e toque na grama perto de casa. Faça 6 quadrados.',m:S,ok:()=>cntT56().t+cntT56().pl>=6,p:()=>Math.min(6,cntT56().t+cntT56().pl)+'/6'},
  {id:'plantar',t:'Plante as sementes',d:'Selecione as sementes de cenoura e toque na terra arada.',m:S,ok:()=>cntT56().pl>=5,p:()=>Math.min(5,cntT56().pl)+'/5'},
  {id:'regar',t:'Regue as plantas',d:'Selecione o regador e toque em cada planta. Sem água ela não cresce!',m:S,ok:()=>cntT56().mo>=5||(st56().colheitas||0)>0,p:()=>Math.min(5,cntT56().mo)+'/5'},
  {id:'vila',t:'Conheça a vila',d:'Siga a estrada para o leste, saindo do sítio.',m:VILA,ok:()=>vis56(1)},
  {id:'amigos',t:'Converse com 3 moradores',d:'Toque nas pessoas da vila. Amizade abre portas (e lojas).',m:VILA,ok:()=>Object.values(S.amigos||{}).filter(a=>a.conheceu).length>=3,p:()=>Math.min(3,Object.values(S.amigos||{}).filter(a=>a.conheceu).length)+'/3'},
  {id:'colher',t:'Colha sua primeira planta',d:'Regue todo dia. Quando estiver madura, toque nela.',m:S,ok:()=>(st56().colheitas||0)>=1},
  {id:'vender',t:'Venda a colheita',d:'Guarde no baú da fazenda e toque em "Vender pelo preço cheio". O dinheiro chega amanhã.',m:S,ok:()=>(st56().vendas||0)>=1||(S.flags&&S.flags.vendeu56)},
  {id:'mata',t:'Explore a Mata',d:'Saída ao sul do sítio. Frutas, cogumelos e segredos.',m:MATA,ok:()=>vis56(2)},
  {id:'praia',t:'Vá até o Rio e a Praia',d:'Saída ao sul da vila. Lá se pesca.',m:LIT,ok:()=>vis56(3)},
  {id:'peixe',t:'Pesque um peixe',d:'Com a vara, toque na água e puxe quando o peixe morder.',m:LIT,ok:()=>(st56().peixes||0)>=1},
  {id:'serra',t:'Suba a Serra',d:'Saída a leste da vila. Minério, cristais e a gruta.',m:SERRA,ok:()=>vis56(4)}];
function dicaViva56(){try{const ped=(S.pedidos||[])[0];if(ped&&ITEMS[ped.item]){const n=NPCS.find(x=>x.id===ped.npc);return{t:'Pedido: '+ped.q+'× '+ITEMS[ped.item].nome,d:'Entregue pra '+(n?n.nome:'quem pediu')+' na vila. Paga '+ped.rec+' de ouro.',m:VILA}}
  const{pl,mo}=cntT56();if(pl&&mo<pl&&S.min<1140&&!S.chuva)return{t:'Regue as plantas',d:'Faltam '+(pl-mo)+' plantas sem água hoje.',m:S,p:()=>mo+'/'+pl};
  const f=typeof festaHoje==='function'&&festaHoje();if(f)return{t:'Hoje: '+f.nome,d:f.txt,m:VILA};
  if((S.inv||[]).filter(Boolean).length>=S.inv.length-1)return{t:'Mochila cheia',d:'Guarde no baú da fazenda ou venda. Dá pra ampliar dentro da mochila.',m:S}}catch(e){}return null}
function objAtual56(){const o=OBJ56.find(x=>{try{return x.m&&!x.ok()}catch(e){return false}});if(o)return o;return dicaViva56()}
/* rota: por onde sair de cada lugar pra chegar no destino */
function rota56(de,para){const L=[[S,VILA,()=>[S.W-1,8]],[VILA,S,()=>[0,8]],[S,TRILHA,()=>[33.5,0]],[TRILHA,S,()=>[6.5,TRH-1]],[S,MATA,()=>[12.5,S.H-1]],[MATA,S,()=>[12,0]],[VILA,SERRA,()=>[VLW-1,16.5]],[SERRA,VILA,()=>[0,36]],[VILA,LIT,()=>[17.5,VLH-1]],[LIT,VILA,()=>[17,0]]];
  const viz=m=>L.filter(l=>l[0]===m);const fila=[[de,null]],vist=new Set([de]);while(fila.length){const[m,primeiro]=fila.shift();for(const[a,b,pos]of viz(m)){if(vist.has(b))continue;const p0=primeiro||pos;if(b===para)return p0();vist.add(b);fila.push([b,p0])}}return null}
let OBJ56ATUAL=null;
setInterval(()=>{try{const el=$('obj56');if(!S||!MAP||(typeof T31!=='undefined'&&T31&&T31.modo)||CENA||MAP.mina||S.flags&&S.flags.semObj56){el.classList.add('hide');return}
  const o=objAtual56();OBJ56ATUAL=o;if(!o){el.classList.add('hide');return}const prog=o.p?' <span class="ok56">'+o.p()+'</span>':'';
  const tx=(typeof T43==='function'?T43(o.t):o.t);el.innerHTML='🎯 <div>'+tx+prog+'</div>';el.classList.remove('hide')}catch(e){}},700);
$('obj56').addEventListener('click',()=>{const o=OBJ56ATUAL;if(!o)return;sfx('tap');toast('🎯 '+o.t+'. '+o.d)});
/* seta dourada perto do personagem apontando pro caminho */
{const _dd=desenharDano44;desenharDano44=function(now){try{const o=OBJ56ATUAL;if(o&&o.m&&!MAP.interior&&!MAP.mina&&!CENA&&MAP!==o.m&&!(window.__fonte166&&__fonte166.on)){const p=rota56(MAP,o.m);if(p){const X=p[0]*TS+8,Y=p[1]*TS+8,a=Math.atan2(Y-(S.py-8),X-S.px),r=22+Math.sin(now/220)*2,cx=S.px+Math.cos(a)*r,cy=S.py-8+Math.sin(a)*r;
  ctx.save();ctx.translate(cx,cy);ctx.rotate(a);ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.moveTo(6,1);ctx.lineTo(-3,-4);ctx.lineTo(-1,1);ctx.lineTo(-3,6);ctx.fill();ctx.fillStyle='#ffd23a';ctx.beginPath();ctx.moveTo(6,0);ctx.lineTo(-3,-5);ctx.lineTo(-1,0);ctx.lineTo(-3,5);ctx.fill();ctx.fillStyle='#fff3b0';ctx.fillRect(0,-1,3,1);ctx.restore()}}}catch(e){}return _dd.apply(this,arguments)}}
/* marca venda feita pela mochila ou pelo baú */
{const _pc=paraCaixa46;paraCaixa46=function(){const r=_pc.apply(this,arguments);try{if(r!==false){S.flags=S.flags||{};S.flags.vendeu56=1}}catch(e){}return r};window.paraCaixa46=paraCaixa46}
document.addEventListener('click',e=>{if(e.target.closest('#bagActs [data-a=vend54]')){S.flags=S.flags||{};S.flags.vendeu56=1}},true);
