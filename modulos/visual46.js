/* ================= VISUAL 46: criação de personagem completa + facilidades (móvel num toque, vender do baú e da mochila) ================= */

/* ---------- mais opções de cor ---------- */
Object.assign(VIS.cabelo,{rosa:['#6a2a48','#9a4070','#c86a98','#e898bc','#fcc8de'],azul:['#142a5a','#1e4488','#3a6ac0','#62a0e0','#9ccaf6'],roxo:['#2e1450','#4a2280','#7040b0','#9a6ad4','#c8a0ee'],
  verdeagua:['#0e3e3a','#16625a','#2a8e80','#4ebaa6','#8ee0cc'],branco:['#7a7a86','#a8a8b4','#ccccd6','#e8e8f0','#ffffff'],cobre:['#4a1e0a','#7a3414','#a8501e','#cc7230','#e8a060']});
Object.assign(VIS.pele,{bemclara:['#b87a64','#e4a088','#f8c4a8','#ffdcc4','#fff2e6'],retinta:['#1e0e08','#341a10','#4e2c1a','#683e26','#845436'],oliva:['#7a4e2a','#a06a3c','#c48c58','#dcac78','#eecaa0']});
Object.assign(VIS.roupa,{branca:['#7a7a86','#a8a8b4','#d4d4dc','#ececf2','#ffffff'],preta:['#121018','#201c2a','#322c40','#484058','#686078'],laranja:['#7a3a10','#b05a1a','#e07a2a','#f49a4a','#ffc07a'],
  marrom:['#3a1e10','#5a321e','#7e4a2e','#9c6440','#b88058'],agua:['#0e3e3a','#16625a','#2a8e80','#4ebaa6','#8ee0cc'],lilas:['#4a3a6a','#6a5a9a','#9080c0','#b4a8dc','#d8d0f2']});
const CALCA46={jeans:['#5a8ad4','#2a4688','#1a2a52'],preta:['#4a4658','#2a2836','#16141e'],marrom:['#9c6440','#5a321e','#2e1a0e'],verde:['#6a9a50','#2e5a2a','#16321a'],rosa:['#eea6c0','#b05a7a','#6a2a48'],branca:['#ffffff','#c8c8d2','#8a8a96'],vermelha:['#e86a60','#9a2a2a','#521414'],cinza:['#a8a8b4','#686874','#383844']};
const BOTA46={couro:['#cfa26c','#ad784a','#86502e','#56301a','#2a170c'],preta:['#6a6478','#4a4458','#2e2a3a','#1a1824','#0a0a10'],branca:['#ffffff','#e2e2ea','#b8b8c4','#8a8a96','#50505c'],vermelha:['#ff8a7a','#e04a40','#a82a28','#6a1414','#320808'],
  rosa:['#ffd0e0','#f0a0c0','#c86a98','#8a3a62','#4a1a32'],verde:['#a8d888','#6aa050','#3e7030','#22461a','#10240c'],amarela:['#fff0a0','#f0d050','#c8a020','#86680e','#4a3806']};
const CHAPEU_BASE46=['#8a6420','#b88c38','#d8b058','#ecca78','#fae4a4'];
const CHAPEU46={palha:CHAPEU_BASE46,branco:['#8a8a96','#b8b8c4','#dcdce4','#eeeef4','#ffffff'],preto:['#141218','#242030','#383246','#4e4860','#6a6480'],couro:['#3a1e10','#5a321e','#7e4a2e','#9c6440','#b88058'],
  rosa:['#7a3a52','#b05a7a','#d87ea0','#eea6c0','#fccadc'],azul:['#14285a','#1e3e88','#2e5cb8','#4a80d8','#7eaaf0'],verde:['#163e1e','#1e5a2a','#2e7a3a','#4a9a50','#76c07a'],lilas:['#4a3a6a','#6a5a9a','#9080c0','#b4a8dc','#d8d0f2']};
const FITA_BASE46={menino:['#5a1010','#8a1c1c','#c02a2a'],menina:['#7a1a3a','#b02a5a','#e04a7a']};
const FITA46={vermelha:['#5a1010','#8a1c1c','#c02a2a'],rosa:['#7a1a3a','#b02a5a','#e04a7a'],azul:['#14285a','#1e3e88','#3a6ac0'],preta:['#121018','#221e2c','#3a3448'],amarela:['#7a5a10','#b08a20','#e8c040'],verde:['#163e1e','#2a6a2a','#4a9a40'],branca:['#a8a8b4','#d4d4dc','#ffffff']};
const PENTEADO46=['curto','comprido','rabo','trancas','chiquinha','cacheado','coque','franja'];
const ROSTO46=['nada','bochechas','sardas','pinta'];
Object.assign(NOMES_OP.cabelo,{rosa:'Rosa',azul:'Azul',roxo:'Roxo',verdeagua:'Verde-água',branco:'Branco',cobre:'Cobre'});
Object.assign(NOMES_OP.pele,{bemclara:'Bem clara',retinta:'Retinta',oliva:'Oliva'});
Object.assign(NOMES_OP.roupa,{branca:'Branca',preta:'Preta',laranja:'Laranja',marrom:'Marrom',agua:'Verde-água',lilas:'Lilás'});
NOMES_OP.calca={jeans:'Jeans',preta:'Preta',marrom:'Marrom',verde:'Verde',rosa:'Rosa',branca:'Branca',vermelha:'Vermelha',cinza:'Cinza'};
NOMES_OP.bota={couro:'Couro',preta:'Preta',branca:'Branca',vermelha:'Vermelha',rosa:'Rosa',verde:'Verde',amarela:'Amarela'};
NOMES_OP.chapeu={palha:'Palha',branco:'Branco',preto:'Preto',couro:'Couro',rosa:'Rosa',azul:'Azul',verde:'Verde',lilas:'Lilás'};
NOMES_OP.fita={vermelha:'Vermelha',rosa:'Rosa',azul:'Azul',preta:'Preta',amarela:'Amarela',verde:'Verde',branca:'Branca'};
NOMES_OP.penteado={curto:'Curto',comprido:'Comprido',rabo:'Rabo de cavalo',trancas:'Tranças',chiquinha:'Maria-chiquinha',cacheado:'Cacheado',coque:'Coque',franja:'Franjinha'};
NOMES_OP.rosto={nada:'Nada',bochechas:'Bochechas rosadas',sardas:'Sardinhas',pinta:'Pintinha'};
const VIS46PAD={calca:'jeans',bota:'couro',chapeu:'palha',fita:null,penteado:'curto',rosto:'nada'};
const v46=v=>Object.assign({},VIS46PAD,{fita:v&&v.estilo==='menina'?'rosa':'vermelha'},v||{});

/* ---------- pintura dos penteados direto nos quadros do personagem (grade de 4px, igual ao desenho) ---------- */
function ancora46(cv){const g=cv.getContext('2d'),d=g.getImageData(0,0,cv.width,cv.height).data,W=cv.width;let top=-1;
  for(let y=0;y<cv.height&&top<0;y++)for(let x=0;x<W;x++)if(d[(y*W+x)*4+3]>40){top=y;break}
  let l=W,r=0;for(let y=top;y<top+10&&y<cv.height;y++)for(let x=0;x<W;x++)if(d[(y*W+x)*4+3]>40){l=Math.min(l,x);r=Math.max(r,x)}
  return{dy:Math.round((top-20)/4),dx:Math.round(((l+r)/2-48)/4)}}
function pintaPenteado46(cv,chave,v){const est=v.penteado,ro=v.rosto;if((!est||est==='curto')&&(!ro||ro==='nada'))return;
  const dir=chave.split('_')[0],g=cv.getContext('2d'),a=ancora46(cv),H=VIS.cabelo[v.cabelo]||VIS.cabelo.castanho,esp=dir==='left';
  const side=dir==='left'||dir==='right',fr=dir==='down',cos=dir==='up';
  const c=(x,y,cor,w,h)=>{g.fillStyle=cor;const X=esp?(23-x-(w||1)+1):x;g.fillRect((X+a.dx)*4,(y+a.dy)*4,(w||1)*4,(h||1)*4)};
  const atras=f=>{g.save();g.globalCompositeOperation='destination-over';f();g.restore()};
  const D=H[0],M=H[1],B=H[2],L=H[3],X=H[4];
  /* face (pixels finos de 2px) */
  if(fr||side){const f=(x,y,cor,w,h)=>{g.fillStyle=cor;const X=esp?(96-(x+(w||2))):x;g.fillRect(X+a.dx*4,y+a.dy*4,w||2,h||2)};
    if(ro==='bochechas'){g.globalAlpha=.55;if(fr){f(30,66,'#ff8a9a',6,3);f(60,66,'#ff8a9a',6,3)}else f(60,66,'#ff8a9a',6,3);g.globalAlpha=1}
    if(ro==='sardas'){const pts=fr?[[32,62],[36,64],[30,65],[60,62],[64,64],[66,61]]:[[58,62],[62,64],[64,61]];for(const[x,y]of pts)f(x,y,'#b86a48',2,2)}
    if(ro==='pinta'){if(fr)f(62,70,'#4a2418',2,2);else f(62,70,'#4a2418',2,2)}}
  if(!est||est==='curto')return;
  if(est==='comprido'){if(fr){atras(()=>{c(4,13,M,16,11);c(5,24,D,14,1)});c(4,16,B,2,6);c(18,16,B,2,6);c(4,22,M,2,2);c(18,22,M,2,2);c(5,16,L,1,4);c(18,16,L,1,4)}
    else if(cos){c(5,13,B,14,10);c(5,23,M,14,2);c(6,25,D,12,1);for(let k=0;k<4;k++)c(7+k*3,14,L,1,8)}
    else{c(4,13,B,6,10);c(4,23,M,6,2);c(5,25,D,4,1);c(5,14,L,1,8);atras(()=>c(9,13,M,4,9))}}
  if(est==='rabo'){if(fr){atras(()=>{c(17,14,M,3,6);c(18,20,D,2,2)})}else if(cos){c(11,13,'#e04a7a',2,1);c(10,14,B,4,8);c(11,22,M,2,3);c(11,15,L,1,6)}
    else{c(5,13,'#e04a7a',1,2);c(3,14,B,3,6);c(3,20,M,2,3);c(3,15,L,1,4);c(4,23,D,1,1)}}
  if(est==='trancas'){if(fr){for(const x of[4,18]){for(let k=0;k<4;k++){c(x,16+k*2,k%2?M:B,2,2);c(x+(k%2),16+k*2,L,1,1)}c(x,24,'#e04a7a',2,1);c(x,25,M,2,1)}}
    else if(cos){for(const x of[7,15]){for(let k=0;k<4;k++)c(x,14+k*2,k%2?M:B,2,2);c(x,22,'#e04a7a',2,1);c(x,23,M,2,1)}}
    else{for(let k=0;k<4;k++)c(4,15+k*2,k%2?M:B,2,2);c(4,23,'#e04a7a',2,1);c(4,24,M,2,1)}}
  if(est==='chiquinha'){const bun=(x,y)=>{c(x,y,M,3,4);c(x,y+4,D,3,1);c(x+1,y,L,1,2);c(x+1,y+1,X,1,1)};
    if(fr){bun(1,13);bun(20,13);c(4,13,'#e04a7a',1,2);c(19,13,'#e04a7a',1,2)}else if(cos){bun(2,13);bun(19,13);c(5,13,'#e04a7a',1,2);c(18,13,'#e04a7a',1,2)}else{bun(1,13);c(4,13,'#e04a7a',1,2)}}
  if(est==='cacheado'){const cacho=(x,y)=>{c(x,y,M,2,2);c(x,y,L,1,1);c(x+1,y+1,D,1,1)};
    if(fr){for(const[x,y]of[[2,12],[2,14],[1,16],[2,18],[3,20],[20,12],[20,14],[21,16],[20,18],[19,20]])cacho(x,y);atras(()=>c(3,12,M,18,10))}
    else if(cos){c(4,12,M,16,9);c(5,21,D,14,1);for(const[x,y]of[[5,13],[9,12],[13,13],[17,12],[6,16],[11,15],[15,16],[8,19],[13,19],[17,19]]){c(x,y,L,1,1);c(x+1,y+1,D,1,1)}c(3,14,M,1,5);c(20,14,M,1,5)}
    else{for(const[x,y]of[[2,12],[1,14],[2,16],[1,18],[3,20],[4,13],[4,17]])cacho(x,y);atras(()=>c(3,12,M,8,10))}}
  if(est==='coque'){if(cos){c(9,10,M,6,4);c(10,10,L,3,1);c(9,14,D,6,1);c(11,9,'#e04a7a',2,1)}else if(side){c(1,10,M,4,4);c(2,10,L,2,1)}else atras(()=>{c(16,10,M,4,3)})}
  if(est==='franja'&&fr){c(7,12,M,10,1);for(const x of[7,9,11,13,15])c(x,13,B,1,1);c(8,12,L,2,1);c(13,12,L,2,1)}}

/* ---------- aplicar tudo de uma vez (cabelo, pele, roupa, calça, bota, chapéu, fita, penteado, rosto) ---------- */
aplicaRoupa41=function(forca){const r=S.r40;const id=r&&r.eq&&r.eq.roupa&&r.tem&&r.tem[r.eq.roupa]?r.eq.roupa:null;if(id===ROUPA41_CUR&&!forca)return;ROUPA41_CUR=id;
  try{const v=v46(S.visual||visualPadrao()),base=EU_BASE[v.estilo]&&Object.keys(EU_BASE[v.estilo]).length?EU_BASE[v.estilo]:EU_BASE.menino;if(!base||!Object.keys(base).length)return;
    const pares=[[VIS.cabelo.castanho,VIS.cabelo[v.cabelo]||VIS.cabelo.castanho],[VIS.pele.clara,VIS.pele[v.pele]||VIS.pele.clara],[CHAPEU_BASE46,CHAPEU46[v.chapeu]||CHAPEU_BASE46]];
    const fb=FITA_BASE46[v.estilo==='menina'?'menina':'menino'];if(v.fita&&FITA46[v.fita])pares.push([fb,FITA46[v.fita]]);
    if(id){const q=RP41[id].pal;pares.push([VIS.roupa.vermelha,[tom41(q.shirt,.45),tom41(q.shirt,.72),q.shirt,tom41(q.shirt,1.28),tom41(q.shirt,1.5)]]);pares.push([CALCA41,[tom41(q.pants,1.2),q.pants,tom41(q.pants,.6)]]);pares.push([BOTA41,[tom41(q.boot,1.4),tom41(q.boot,1.15),q.boot,tom41(q.boot,.6),tom41(q.boot,.32)]])}
    else{pares.push([VIS.roupa.vermelha,VIS.roupa[v.roupa]||VIS.roupa.vermelha]);pares.push([CALCA41,CALCA46[v.calca]||CALCA41]);pares.push([BOTA41,BOTA46[v.bota]||BOTA41])}
    if(!soFim186(base)){const mapa=mapaDe(pares);for(const k in base){const cv=trocaPaleta(base[k],mapa);try{pintaPenteado46(cv,k,v)}catch(e){}ART['eu_'+k]=cv}}
    for(const k in ICON)if(k.startsWith('eu'))delete ICON[k]}catch(e){console.error(e)}};
{const _av=aplicarVisual;aplicarVisual=function(v){const r=_av.apply(this,arguments);try{const s=S.visual;S.visual=v||S.visual;aplicaRoupa41(true);S.visual=s}catch(e){}return r}}

/* ---------- tela de criação ---------- */
const GRUPOS46=[['Quem é você','estilo',()=>['menino','menina']],['Penteado','penteado',()=>PENTEADO46],['Cor do cabelo','cabelo',()=>Object.keys(VIS.cabelo),g=>VIS.cabelo[g][2]],
  ['Pele','pele',()=>Object.keys(VIS.pele),g=>VIS.pele[g][3]],['Rosto','rosto',()=>ROSTO46],['Blusa','roupa',()=>Object.keys(VIS.roupa),g=>VIS.roupa[g][2]],
  ['Calça','calca',()=>Object.keys(CALCA46),g=>CALCA46[g][1]],['Botas','bota',()=>Object.keys(BOTA46),g=>BOTA46[g][2]],['Chapéu','chapeu',()=>Object.keys(CHAPEU46),g=>CHAPEU46[g][2]],['Fita do chapéu','fita',()=>Object.keys(FITA46),g=>FITA46[g][2]]];
montarVisual=function(){VIS_TMP=v46(VIS_TMP);const v=VIS_TMP;let h=`<div class="vrow v46top"><button class="vchip v46r" data-g="__rand" data-v="1">🎲 Sortear tudo</button><small class="v46d">O personagem gira na prévia. Depois dá pra mudar no Status › Mudar o visual.</small></div>`;
  for(const[t,g,lista,cor]of GRUPOS46)h+=`<div class="vrow"><b>${t}</b><div>${lista().map(k=>vchipH(g,k,v[g]===k,cor?cor(k):null)).join('')}</div></div>`;
  if(PET_TMP){const p=PET_TMP;NOMES_OP.ptipo={cao:'Cachorro',gato:'Gato'};NOMES_OP.pcor={caramelo:'Caramelo',chocolate:'Chocolate',pretinho:'Pretinho',laranja:'Laranja',cinza:'Cinza'};
    h+=`<div class="vrow"><b>Seu bichinho</b><div>${['cao','gato'].map(k=>vchipH('ptipo',k,p.tipo===k)).join('')}</div></div>`;
    h+=`<div class="vrow"><b>Pelagem</b><div>${Object.keys(PET_COR[p.tipo]).filter(k=>k!=='base').map(k=>vchipH('pcor',k,p.cor===k,(PET_COR[p.tipo][k]||PET_COR[p.tipo].base)[2])).join('')}</div></div>`;
    h+=`<div class="vrow"><b>Nome do bichinho</b><input id="petNome" maxlength="14" placeholder="${p.tipo==='cao'?'Caramelo':'Mingau'}" value="${p.nome}" autocomplete="off"></div>`}
  const sc=$('visOps').scrollTop;$('visOps').innerHTML=h;$('visOps').scrollTop=sc;aplicarVisual(VIS_TMP)};
$('visOps').addEventListener('click',e=>{const b=e.target.closest('.vchip');if(!b)return;const g=b.dataset.g;
  if(g==='__rand'){e.stopImmediatePropagation();sfx('tap');const pick=a=>a[Math.floor(Math.random()*a.length)];for(const[,k,lista]of GRUPOS46){if(k==='estilo')continue;VIS_TMP[k]=pick(lista())}montarVisual();return}
  if(g==='estilo'){e.stopImmediatePropagation();sfx('tap');VIS_TMP.estilo=b.dataset.v;if(VIS_TMP.fita==='rosa'||VIS_TMP.fita==='vermelha')VIS_TMP.fita=VIS_TMP.estilo==='menina'?'rosa':'vermelha';montarVisual();return}
  if(['penteado','rosto','calca','bota','chapeu','fita'].includes(g)){e.stopImmediatePropagation();sfx('tap');VIS_TMP[g]=b.dataset.v;if(PET_TMP){const n=$('petNome');if(n)PET_TMP.nome=n.value}montarVisual()}},true);
document.head.insertAdjacentHTML('beforeend',`<style>#visOps{max-height:min(62vh,320px);overflow:auto;-webkit-overflow-scrolling:touch}.v46top{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.v46r{background:linear-gradient(180deg,#ffd86a,#e8a830)!important;color:#3a2208!important;font-weight:800}.v46d{opacity:.75;font-size:11.5px}</style>`);
/* atalho no Status */
{const _h=html40;html40=function(){return '<button class="btn" style="margin:0 0 8px 6px" onclick="sfx(\'tap\');fechar(\'mSt40\');abrirVisual(false)">👗 Mudar o visual</button>'+_h.apply(this,arguments)}}

/* ---------- móvel num toque só: se não cabe ali, procura o lugar livre mais perto ---------- */
{const _dt=decorTap;decorTap=function(tx,ty){try{const M=MAP,it=S.inv[S.sel];if(it&&MOV[it.id]&&!ITEMS[it.id].estilo&&!movAt(tx,ty)){const d=MOV[it.id],rx=tx-M.ox,ry=ty-M.oy;
      const xOf=rx=>rx-Math.floor((d.w-1)/2),yOf=ry=>d.tipo==='parede'?-1:ry-(d.h-1);
      if(d.tipo==='parede'&&ry>=0||d.tipo!=='parede'&&ry<0)return _dt.apply(this,arguments);
      let x=xOf(rx),y=yOf(ry),achou=validoMovel(it.id,x,y),longe=false;
      if(!achou){let best=null,bd=1e9;for(let yy=d.tipo==='parede'?-1:0;yy<(d.tipo==='parede'?0:M.h);yy++)for(let xx=0;xx<M.w;xx++){if(!validoMovel(it.id,xx,yy))continue;const dd=Math.hypot(xx-x,(yy-y)*1.2);if(dd<bd){bd=dd;best=[xx,yy]}}
        if(!best){toast('Não cabe em lugar nenhum da casa. No modo Decorar, toque num móvel pra tirar.');sfx('tap');return}[x,y]=best;achou=true;longe=bd>0}
      P.ghost={id:it.id,x,y,ok:true};const TX=M.ox+x+Math.floor((d.w-1)/2),TY=d.tipo==='parede'?M.oy-1:M.oy+y+d.h-1;const r=_dt.call(this,TX,TY);
      if(longe)setTimeout(()=>toast('Ali não cabia. Coloquei no lugar livre mais perto. Toque no móvel pra pegar de volta.'),400);return r}}catch(e){}return _dt.apply(this,arguments)}}

/* ---------- vender: da mochila e do baú, direto pro caixote da cooperativa ---------- */
function paraCaixa46(id,q){if(typeof vende31==='function'&&!vende31(id))return false;const QB=QBASE(id);let v=0;
  for(let u=0;u<q;u++){v+=preco(id);S.mercado[QB]=Math.max(.75,((S.mercado[QB])||1)*.992)}
  const ja=S.caixa.find(c=>c.id===id);if(ja){ja.q+=q;ja.v+=v}else S.caixa.push({id,q,v});return v}
{const _rb=renderBag;renderBag=function(){const r=_rb.apply(this,arguments);try{const s=S.inv[BAGSEL];if(!s||BAGMV>=0)return r;const a=$('bagActs');if(!a||a.querySelector('[data-a=vend46]')||a.querySelector('[data-a=larg44_1]'))return r;
  if(typeof vende31==='function'&&vende31(s.id))a.insertAdjacentHTML('beforeend',`<button class="btn" data-a="vend46">Vender${s.q>1?' ×'+s.q:''}</button>`)}catch(e){}return r}}
$('dBody').addEventListener('click',e=>{const b=e.target.closest('#bagActs [data-a=vend46]');if(!b)return;e.stopImmediatePropagation();const s=S.inv[BAGSEL];if(!s)return;
  const nm=ITEMS[s.id].nome,q=s.q,v=paraCaixa46(s.id,q);if(v===false){toast('A cooperativa não compra isso.');return}S.inv[BAGSEL]=null;sfx('moeda');vib(12);bar();renderBag();
  toast(`${q}× ${nm} foi pro caixote: +${v} de ouro amanhã cedo. Mudou de ideia? Tire do caixote.`)},true);
/* baú: modo vender */
let VB46=false;
{const card=document.querySelector('#mBau21 .acts');if(card){card.insertAdjacentHTML('afterbegin','<button class="btn" id="b21Vende">💰 Vender</button>');
  document.head.insertAdjacentHTML('beforeend','<style>#mBau21.vende46 .bau21{box-shadow:0 0 0 3px #ffd23a inset}#mBau21.vende46 #b21Vende{background:linear-gradient(180deg,#ffd86a,#e8a830);color:#3a2208}</style>')}}
function modoVende46(on){VB46=on;$('mBau21').classList.toggle('vende46',on);const d=document.querySelector('#mBau21 .b21d');if(d)d.textContent=on?'Modo vender: toque num item pra mandar o monte inteiro pro caixote da cooperativa. O dinheiro chega amanhã cedo.':'Toque num item pra passar pro outro lado. O monte inteiro vai junto.';
  const b=$('b21Vende');if(b)b.textContent=on?'✓ Vendendo (toque pra parar)':'💰 Vender'}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#mBau21 button');if(!b)return;
  if(b.id==='b21Vende'){e.stopImmediatePropagation();sfx('tap');modoVende46(!VB46);return}
  if(b.id==='b21Ok'){modoVende46(false);return}
  if(VB46&&b.classList.contains('slot')){e.stopImmediatePropagation();const A=caixa21(),arr=b.dataset.l==='m'?S.inv:A,k=+b.dataset.k,s=arr&&arr[k];if(!s)return;
    const v=paraCaixa46(s.id,s.q);if(v===false){toast('A cooperativa não compra isso.');sfx('tap');return}const nm=ITEMS[s.id].nome,q=s.q;arr[k]=null;sfx('moeda');vib(10);render21();bar();
    toast(`${q}× ${nm} no caixote: +${v} de ouro amanhã cedo.`)}},true);
window.paraCaixa46=paraCaixa46;
