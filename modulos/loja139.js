/* ================= LOJA 139: uma tela só, inteligente, pra comprar, trocar e criar =================
   Ela é uma VITRINE por cima das listas que o jogo já monta: cada botão continua sendo o original,
   então preço, estoque, material e requisito seguem a mesma regra de sempre. */
document.head.insertAdjacentHTML('beforeend',`<style id="css139">
#mShop .card.lj139card{width:min(940px,97vw)!important;max-width:97vw!important;height:min(560px,95vh)!important;max-height:95vh!important;padding:10px!important;overflow:hidden!important;display:flex!important;flex-direction:column}
#mShop .lj139card>h2,#mShop .lj139card>#shopInfo,#mShop .lj139card>#shopList,#mShop .lj139card>#shClose{display:none!important}
#mShop .lj139card>#reset{position:absolute;left:14px;bottom:2px;font-size:9px;opacity:.45;margin:0}
#mShop .lj139card>#reset[style*="none"]{display:none!important}
#dBody.esc139{display:none!important}
.lj139{display:grid;grid-template-columns:122px minmax(0,1fr) minmax(190px,30%);grid-template-rows:auto minmax(0,1fr);gap:8px;min-height:0;height:100%;flex:1;text-align:left;font-family:"Fira",sans-serif;color:#f3ead2}
.lj139.emfab{grid-column:2;grid-row:1 / span 2;grid-template-columns:96px minmax(0,1fr) minmax(170px,33%)}
.lj-topo{grid-column:1/-1;display:flex;align-items:center;gap:10px;min-width:0;border-bottom:2px solid rgba(240,200,110,.18);padding:0 2px 7px}
.lj-topo h3{margin:0;font:700 19px "Serra","Fira",sans-serif;color:var(--gold);text-shadow:0 2px 0 #3a2210;white-space:nowrap;min-width:0;overflow:hidden;text-overflow:ellipsis}
@media (max-width:760px){.lj-topo h3{font-size:16px}.lj-topo p{display:none}}
.lj-topo p{margin:0;flex:1;min-width:0;font-size:12px;opacity:.72;font-style:italic;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lj-ouro{display:flex;align-items:center;gap:6px;background:linear-gradient(#4a3418,#2e1f0c);border:2px solid #a8783a;border-radius:20px;padding:3px 13px 3px 7px;font:700 15px "Serra","Fira",sans-serif;color:#ffe08a;white-space:nowrap}
.lj-ouro img{width:19px;height:19px;image-rendering:pixelated}
.lj-cats,.lj-vit,.lj-det{min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;scrollbar-width:none}
.lj-cats::-webkit-scrollbar,.lj-vit::-webkit-scrollbar,.lj-det::-webkit-scrollbar{display:none}
.lj-cats{display:flex;flex-direction:column;gap:5px}
.lj139 button{font-family:"Serra","Fira",sans-serif;cursor:pointer;color:inherit}
.lj-cat{flex:0 0 auto;display:flex;align-items:center;gap:5px;min-height:38px;padding:4px 5px;border-radius:10px;border:2px solid rgba(255,255,255,.08);background:rgba(0,0,0,.2);font-size:11.5px;line-height:1.15;text-align:left}
.lj-cat img{width:20px;height:20px;flex:0 0 20px;object-fit:contain;image-rendering:pixelated}
.lj-cat span{flex:1;min-width:0}.lj-cat i{font-style:normal;font-size:10px;opacity:.6}
.lj-cat.on{background:linear-gradient(#e0ac50,#b9822e);border-color:#ffe09a;color:#2a1804}.lj-cat.on i{opacity:.75}
.emfab .lj-cat{flex-direction:column;gap:2px;text-align:center;font-size:10px}.emfab .lj-cat i{display:none}
.lj-so{flex:0 0 auto;min-height:30px;padding:3px 10px;border-radius:16px;border:2px dashed rgba(255,255,255,.28);background:rgba(0,0,0,.2);font-size:11px;white-space:nowrap}.lj-so.on{background:linear-gradient(#5f9a4a,#3f7232);border-color:#b8f09a;color:#fff}
.lj-vit{display:grid;grid-template-columns:repeat(auto-fill,minmax(98px,1fr));grid-auto-rows:min-content;gap:7px;align-content:start;padding:1px}
.lj-sec{grid-column:1/-1;font:700 11px "Serra","Fira",sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#e8c878;opacity:.85;margin:4px 2px 0;border-bottom:1px solid rgba(232,200,120,.2);padding-bottom:3px}
.lj-it{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;padding:9px 5px 6px;border-radius:12px;border:2px solid rgba(255,255,255,.09);background:linear-gradient(rgba(255,255,255,.07),rgba(0,0,0,.18));min-height:112px;box-shadow:inset 0 1px 0 rgba(255,255,255,.06)}
.lj-it .ic{width:42px;height:42px;display:grid;place-items:center}
.lj-it img.g{width:42px;height:42px;object-fit:contain;image-rendering:pixelated;filter:drop-shadow(0 3px 2px rgba(0,0,0,.45))}
.lj-it .nm{font-size:10.5px;line-height:1.18;text-align:center;height:2.4em;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.lj-it .pr{margin-top:auto;display:flex;align-items:center;gap:3px;font:700 11.5px "Serra","Fira",sans-serif;color:#ffe08a}
.lj-it .pr img{width:13px;height:13px;image-rendering:pixelated}
.lj-it.nao .ic,.lj-it.nao .nm{opacity:.45}.lj-it.nao .pr{color:#e89a80}
.lj-it.lk .ic{opacity:.25;filter:grayscale(1)}.lj-it.lk .pr{color:#c8b890;font-size:10px}
.lj-it.pode::after{content:'';position:absolute;right:6px;top:6px;width:8px;height:8px;border-radius:50%;background:#8ee06a;box-shadow:0 0 6px #8ee06a}
.lj-it .tem{position:absolute;left:5px;top:4px;font:700 9.5px "Serra","Fira",sans-serif;color:#bfe0ff;background:rgba(0,0,0,.45);border-radius:6px;padding:0 4px}
.lj-it.on{border-color:#ffd86a;background:linear-gradient(rgba(255,216,106,.24),rgba(120,80,20,.22));box-shadow:0 0 0 2px rgba(255,216,106,.25),0 4px 12px rgba(0,0,0,.35)}
.lj-vazio{grid-column:1/-1;text-align:center;opacity:.65;font-size:13px;padding:26px 10px}
.lj-det{display:flex;flex-direction:column;gap:7px;background:rgba(0,0,0,.24);border:2px solid rgba(232,200,120,.22);border-radius:14px;padding:9px}
.lj-cab{display:flex;gap:9px;align-items:center}
.lj-qd{flex:0 0 54px;height:54px;border-radius:12px;display:grid;place-items:center;background:radial-gradient(#5a6a48,#27341f);border:2px solid #a8883a}
.lj-qd img{width:42px;height:42px;object-fit:contain;image-rendering:pixelated}
.lj-cab b{display:block;font:700 13.5px/1.2 "Serra","Fira",sans-serif;color:#fff2c8}
.lj-cab small{display:block;font-size:10.5px;color:#bfe0ff;margin-top:2px}
.lj-desc{font-size:11.5px;line-height:1.4;opacity:.86}
.lj-desc b{color:#9fd8ee;font-weight:700}
.lj-det .chips{display:flex;flex-wrap:wrap;gap:4px;margin:0}
.lj-bloq{font-size:11px;color:#ffb098;background:rgba(150,50,30,.3);border-radius:8px;padding:5px 8px}
.lj-pe{margin-top:auto;position:sticky;bottom:-9px;display:flex;flex-direction:column;gap:6px;background:linear-gradient(transparent,rgba(24,34,22,.97) 22%);padding:8px 0 9px;margin-bottom:-9px}
.lj-qt{display:flex;align-items:center;justify-content:space-between;gap:4px}
.lj-qt button{min-width:30px;flex:0 0 auto;height:34px;border-radius:9px;border:2px solid #7a6a3a;background:#34452c;font-size:15px;font-weight:700;padding:0 5px}
.lj-qt button[data-q="max"]{font-size:11px}
.lj-qt output{min-width:26px;flex:1 0 26px;text-align:center;font:700 17px "Serra","Fira",sans-serif;color:#fff}
.lj-ok{min-height:42px;border-radius:11px;border:2px solid #ffe09a;background:linear-gradient(#ffd36e,#d79a30);color:#2e1b02!important;font-size:14px;font-weight:700;box-shadow:0 3px 0 #7a5212}
.lj-ok:active{transform:translateY(2px);box-shadow:0 1px 0 #7a5212}
.lj-ok:disabled{background:#4a5240;border-color:#666c58;color:#a8ac98!important;box-shadow:none;transform:none}
.lj-ok.conf{background:linear-gradient(#ff9a6a,#d85a30);border-color:#ffd0b8;color:#2e0a02!important}
@media (max-width:640px){.lj139,.lj139.emfab{grid-template-columns:86px minmax(0,1fr);grid-template-rows:auto minmax(0,1fr) auto}.lj-det{grid-column:1/-1;max-height:38vh}}
#mExp25 .card.exp25{width:min(820px,96vw)!important;max-width:96vw!important;max-height:95vh!important;display:grid!important;grid-template-columns:minmax(0,38%) minmax(0,1fr);grid-template-rows:auto auto minmax(0,1fr) auto;gap:6px 14px;overflow:hidden!important}
#mExp25 .exp25>h2{grid-column:1;grid-row:1;margin:0!important}
#mExp25 .exp25>.e25d{grid-column:1;grid-row:2;margin:0!important;font-size:12.5px}
#mExp25 .exp25>#e25Res{grid-column:1;grid-row:3;align-self:start;margin:0!important;max-height:100%;overflow:auto}
#mExp25 .exp25>.acts{grid-column:1;grid-row:4;margin:0!important;display:flex;gap:6px}
#mExp25 .exp25>#e25Grid{grid-column:2;grid-row:1/-1;min-height:0;max-height:calc(95vh - 26px)!important;overflow:auto!important;align-content:start}
</style>`);
const LJ139={mem:{},so:false,conf:0,ocupado:false};
const esc139=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* lê a lista original: seções + cartões */
function ler139(el){const L=[];let sec='';for(const n of el.children){
  if(n.classList.contains('cat124'))continue;
  if(n.tagName==='P'){if(n.nextElementSibling)sec=n.textContent.trim();continue}
  if(!n.classList.contains('rc'))continue;
  const b=n.querySelector('b'),img=n.querySelector(':scope>img'),txt=b&&b.parentElement;if(!b||!txt)continue;
  const selo=b.querySelector('.t25'),nome=[...b.childNodes].filter(x=>x!==selo).map(x=>x.textContent).join('').trim();
  const sm=txt.querySelector(':scope>small:not(.lk)'),chips=txt.querySelector(':scope>.chips'),lk=txt.querySelector('.lk'),btns=[...n.querySelectorAll('.qty button')].filter(x=>!x.dataset.r5);
  if(!btns.length)continue;const B=btns[0];
  let row=null,rec=null,crop=null;if(B.dataset.v!=null)row=VENDA[+B.dataset.v];else if(B.dataset.r!=null)rec=RECEITAS[+B.dataset.r];else if(B.dataset.k)crop=CROPS[B.dataset.k];
  const x=B.dataset.x,preco=row?row.p||0:crop?crop.preco:x?+B.dataset.p:0,mats=row?row.m||{}:rec?rec.mat:{};
  const id=row?row.id:rec?rec.id:crop?'s_'+B.dataset.k:x&&ITEMS[x]?x:null;
  const bloqChip=chips&&[...chips.querySelectorAll('.chip.no')].find(c=>!c.querySelector('img'));
  const bloq=lk?lk.textContent:row&&row.bloq?row.bloq:bloqChip?bloqChip.textContent:'';
  const pode=!B.disabled&&!bloq;
  L.push({nome,sec:sec||(crop?'Sementes':'Geral'),ic:img?img.getAttribute('src'):'',desc:sm?sm.innerHTML:'',chips,bloq,pode,preco,mats,id,row,rec,crop,
    selo:selo?selo.textContent:'',verbo:rec?'Fazer':x?'Comprar':(row&&row.btn)||'Comprar'})}
  return L}
/* quantas vezes dá pra repetir (1 = compra única) */
function maximo139(it){if(!it.pode)return 0;const M=it.row&&/Hoje: (\d+)/.exec(it.row.d||''),I=it.id&&ITEMS[it.id];
  const pacote=it.row&&/^Comprar (\d+)$/.exec(it.row.btn||'');it.pack=pacote?+pacote[1]:1;if(pacote)it.verbo='Comprar';
  const repete=pacote||it.crop||it.rec||M||(!it.row&&I&&!I.tool&&!I.arma&&compravarios139(it)&&!/^(bag|up_|coop)/.test(it.id))||(it.row&&!it.row.btn&&I&&!I.tool&&!I.arma&&!Object.keys(it.mats).length&&!/^(bag|quadro_|livro|up_)/.test(it.id)&&!it.row.bloq&&compravarios139(it));
  if(!repete)return 1;let n=99;if(M)n=Math.min(n,+M[1]);if(it.preco)n=Math.min(n,Math.floor(S.dinheiro/it.preco));
  for(const[k,q]of Object.entries(it.mats))n=Math.min(n,Math.floor(contar(k)/q));return Math.max(1,n)}
/* obra, ferramenta e bicho são um de cada vez */
const compravarios139=it=>!/Reforma|Galinheiro|Estábulo|Curral|Estufa|Barraca|encomenda|Mochila|Vender|Buscar/i.test(it.nome+' '+it.verbo);
function tem139(it){const I=it.id&&ITEMS[it.id];if(!I||I.tool||I.arma)return 0;return contar(it.id)}
function desenhar139(host,el,chave,cab){
  const itens=ler139(el),M=LJ139.mem[chave]||(LJ139.mem[chave]={cat:'',sel:'',q:1,y:0,cy:0});
  const cats=[...new Set(itens.map(i=>i.sec))];if(M.cat&&!cats.includes(M.cat))M.cat='';
  const vis=itens.filter(i=>(!M.cat||i.sec===M.cat)&&(!LJ139.so||i.pode));
  let sel=vis.find(i=>i.nome===M.sel)||vis.find(i=>i.pode)||vis[0];if(sel&&sel.nome!==M.sel){M.sel=sel.nome;M.q=1}
  const max=sel?maximo139(sel):0;M.q=Math.max(1,Math.min(M.q,max||1));
  const moeda=`<img src="${UIC.moeda}" alt="">`,num=v=>v.toLocaleString('pt-BR');
  const tile=i=>{const t=tem139(i),m=Object.keys(i.mats).length;
    return`<button type="button" class="lj-it${i===sel?' on':''}${i.bloq?' lk':i.pode?' pode':' nao'}" data-it="${esc139(i.nome)}">${t?`<span class="tem">${t>999?'999+':t}</span>`:''}<span class="ic"><img class="g" src="${i.ic}" alt=""></span><span class="nm">${esc139(i.nome)}</span><span class="pr">${i.bloq?'🔒 bloqueado':i.preco?moeda+num(i.preco):m?(i.pode?'pronto pra fazer':'falta material'):'grátis'}</span></button>`};
  let vit='';for(const c of cats){const g=vis.filter(i=>i.sec===c);if(!g.length)continue;if(!M.cat&&cats.length>1)vit+=`<div class="lj-sec">${esc139(c)}</div>`;vit+=g.map(tile).join('')}
  if(!vit)vit=`<div class="lj-vazio">${itens.length?'Nada que dê pra levar agora nesta categoria.':(el.textContent.trim()||'Nada por hoje. Volte amanhã.')}</div>`;
  let det='<div class="lj-desc">Escolha um item na vitrine.</div>';
  if(sel){const t=tem139(sel),total=sel.preco*M.q,caro=total>=3000,conf=LJ139.conf&&LJ139.conf===chave+sel.nome+M.q;
    const custo=Object.keys(sel.mats).length||sel.preco?`<div class="chips">${sel.preco?`<span class="chip ${S.dinheiro>=total?'ok':'no'}">${moeda}${num(total)}</span>`:''}${Object.entries(sel.mats).map(([k,q])=>chip(k,q*M.q)).join('')}</div>`:'';
    let extra='';if(sel.crop){const c=sel.crop,v=ITEMS[sel.id.slice(2)]&&ITEMS[sel.id.slice(2)].venda,dias=28-S.dia;if(v&&!S.estufa&&c.est.includes(S.est)&&c.dias>dias&&!c.est.includes((S.est+1)%4))extra=`<div class="lj-bloq">Não dá tempo de colher: faltam ${dias} dia(s) pro fim da estação.</div>`}
    if(!extra&&(sel.crop||sel.rec||(sel.id&&ITEMS[sel.id]&&!/^(bag|up_)/.test(sel.id)&&compravarios139(sel)))&&!S.inv.some(s=>!s)&&!contar(sel.id))extra='<div class="lj-bloq">🎒 Mochila cheia: libere um espaço ou amplie no armazém.</div>';
    det=`<div class="lj-cab"><div class="lj-qd"><img src="${sel.ic}" alt=""></div><div><b>${esc139(sel.nome)}</b><small>${t?`Você tem ${t}`:esc139(sel.sec)}${sel.selo?' · '+esc139(sel.selo):''}</small></div></div>
    <div class="lj-desc">${sel.desc}</div>${custo}${sel.bloq?`<div class="lj-bloq">🔒 ${esc139(sel.bloq)}</div>`:''}${extra}
    <div class="lj-pe">${max>1?`<div class="lj-qt"><button type="button" data-q="-1">−</button><output>${M.q*(sel.pack||1)}</output><button type="button" data-q="1">+</button><button type="button" data-q="5">+5</button><button type="button" data-q="max">Máx</button></div>`:''}
    <button type="button" class="lj-ok${conf?' conf':''}" ${sel.pode?'':'disabled'}>${!sel.pode?(sel.bloq?'Bloqueado':sel.preco&&S.dinheiro<sel.preco?'Falta ouro':'Falta material'):conf?`Confirmar ${num(total)}?`:sel.verbo+(M.q*(sel.pack||1)>1?' '+M.q*(sel.pack||1):'')+(total?' · '+num(total):'')}</button></div>`}
  const icCat=c=>{const i=itens.find(x=>(!c||x.sec===c)&&x.ic);return i?`<img src="${i.ic}" alt="">`:''};
  const v0=host.querySelector('.lj-vit'),c0=host.querySelector('.lj-cats');if(v0&&host.dataset.k===chave){M.y=v0.scrollTop;M.cy=c0.scrollTop}
  host.dataset.k=chave;
  host.innerHTML=`<div class="lj-topo"><h3>${esc139(cab.titulo)}</h3><p>${esc139(cab.fala||'')}</p><button type="button" class="lj-so${LJ139.so?' on':''}" data-so="1">${LJ139.so?'✓ ':''}Só o que dá</button><span class="lj-ouro">${moeda}${num(S.dinheiro)}</span></div>
   <div class="lj-cats">${[['','Tudo']].concat(cats.length>1?cats.map(c=>[c,c.split(' · ')[0]]):[]).map(([v,t])=>`<button type="button" class="lj-cat${M.cat===v?' on':''}" data-cat="${esc139(v)}">${icCat(v)}<span>${esc139(t)}</span><i>${v?itens.filter(i=>i.sec===v).length:itens.length}</i></button>`).join('')}
</div>
   <div class="lj-vit">${vit}</div><div class="lj-det">${det}</div>`;
  host.querySelector('.lj-vit').scrollTop=M.y;host.querySelector('.lj-cats').scrollTop=M.cy;
  host._d={el,chave,cab,itens,sel,M,max};window.lojaExtra167&&lojaExtra167(host,cab)}
function refazer139(host){const d=host._d;if(d)desenhar139(host,d.el,d.chave,d.cab)}
/* comprar: aperta o botão original quantas vezes for pedido */
function comprar139(host){const d=host._d,it0=d.sel,q=d.M.q,nome=it0.nome;let feitos=0;LJ139.ocupado=true;
  const achar=()=>[...d.el.querySelectorAll(':scope>.rc')].find(c=>{const b=c.querySelector('b');if(!b)return false;const s=b.querySelector('.t25');return[...b.childNodes].filter(x=>x!==s).map(x=>x.textContent).join('').trim()===nome});
  while(feitos<q){const c=achar();if(!c)break;const bs=[...c.querySelectorAll('.qty button')].filter(x=>!x.dataset.r5);
    let btn=bs[0],n=1;const cinco=bs.find(x=>x.dataset.q==='5');if(cinco&&q-feitos>=5&&!cinco.disabled){btn=cinco;n=5}
    if(!btn||btn.disabled)break;const antes=JSON.stringify([S.dinheiro,S.inv,S.casa.obra,S.pend,S.tools,S.bagLvl]);btn.click();
    if(JSON.stringify([S.dinheiro,S.inv,S.casa.obra,S.pend,S.tools,S.bagLvl])===antes&&it0.preco)break;feitos+=n;
    if(!host.isConnected||host.closest('.modal.hide'))break}
  LJ139.ocupado=false;d.M.q=1;if(feitos>1)toast(`${feitos*(it0.pack||1)}× ${nome}`);
  if(host.isConnected&&!host.closest('.modal.hide'))refazer139(host)}
function ligar139(host){if(host._on)return;host._on=true;host.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();e.preventDefault();const d=host._d;if(!d||b.disabled)return;const M=d.M;
  if(b.dataset.cat!=null){M.cat=b.dataset.cat;M.y=0;host.dataset.k='';M.sel='';LJ139.conf=0;sfx('tap')}
  else if(b.dataset.so){LJ139.so=!LJ139.so;M.sel='';sfx('tap')}
  else if(b.dataset.it!=null){M.sel=b.dataset.it;M.q=1;LJ139.conf=0;sfx('tap')}
  else if(b.dataset.q){const v=b.dataset.q;M.q=v==='max'?d.max:Math.max(1,Math.min(d.max,M.q+(+v)));LJ139.conf=0;sfx('tap')}
  else if(b.classList.contains('lj-ok')){const total=d.sel.preco*M.q,k=d.chave+d.sel.nome+M.q;
    if(total>=3000&&LJ139.conf!==k){LJ139.conf=k;sfx('tap')}else{LJ139.conf=0;comprar139(host);return}}
  refazer139(host)})}
/* lojas */
function loja139(){const el=$('shopList'),card=el.parentElement;let host=card.querySelector(':scope>.lj139');
  if(!host){host=document.createElement('div');host.className='lj139';card.insertBefore(host,el);card.classList.add('lj139card')}ligar139(host);
  const titulo=card.querySelector('h2').textContent,info=$('shopInfo').textContent,m=/"([^"]+)"|“([^”]+)”/.exec(info);
  desenhar139(host,el,'loja:'+titulo,{titulo,fala:m?'“'+(m[1]||m[2])+'”':info.replace(/Você tem [\d.]+ de ouro\.?\s*/,'')})}
/* fabricar (dentro do caderno) */
function fab139(){const el=$('dBody'),card=el.parentElement;let host=card.querySelector(':scope>.lj139');
  if(DTAB!=='fab'){if(host)host.remove();el.classList.remove('esc139');return}
  if(!host){host=document.createElement('div');host.className='lj139 emfab';card.insertBefore(host,el)}el.classList.add('esc139');ligar139(host);
  desenhar139(host,el,'fab',{titulo:'Fabricar',fala:'Colocar na fazenda: segure o item e use no chão.'})}
function olhar139(id,fn){const el=$(id);if(!el)return;new MutationObserver(()=>{if(LJ139.ocupado)return;try{fn()}catch(e){avisoFalha('loja139: '+e.message)}}).observe(el,{childList:true})}
olhar139('shopList',loja139);olhar139('dBody',fab139);
{const _ab=abrir;abrir=function(id){if(id==='mShop'&&$(id).classList.contains('hide')){LJ139.conf=0;LJ139.so=false}const r=_ab.apply(this,arguments);if(id==='mShop')try{loja139()}catch(e){avisoFalha('loja139: '+e.message)}return r}}
