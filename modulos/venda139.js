/* ================= VENDA 139: Quitanda e Barraca no mesmo padrão das lojas =================
   A regra de venda continua a mesma (por31, tira31, porNaBarraca); muda só a tela. */
document.head.insertAdjacentHTML('beforeend',`<style id="css139v">
#mCaixa31 .card.panel.lj139card,#mBarraca .card.panel.lj139card{width:min(940px,97vw)!important;max-width:97vw!important;height:min(560px,95vh)!important;max-height:95vh!important;padding:10px!important;overflow:hidden!important;display:flex!important;flex-direction:column}
#mCaixa31 .lj139card>:not(.lj139),#mBarraca .lj139card>:not(.lj139){display:none!important}
.lj-meio{display:flex;flex-direction:column;gap:6px;min-height:0;min-width:0}
.lj-meio .lj-vit{flex:1;grid-template-columns:repeat(auto-fill,minmax(76px,1fr))}
.lj-meio .lj-it{min-height:88px;padding:7px 3px 5px}
.lj-meio .lj-it img.g,.lj-meio .lj-it .ic{width:34px;height:34px}
.lj-aviso{display:flex;gap:10px;align-items:center;flex-wrap:wrap;font-size:11px;line-height:1.3;background:rgba(255,210,122,.1);border:1px dashed rgba(255,210,122,.4);border-radius:9px;padding:4px 8px}
.lj-aviso img{width:17px;height:17px;image-rendering:pixelated;vertical-align:-4px;margin-right:3px}
.lj-aviso.ok{background:rgba(126,200,80,.18);border-style:solid;border-color:#7ec850}
.lj-faixa{flex:0 0 auto;display:flex;gap:5px;align-items:center;overflow-x:auto;scrollbar-width:none;border-radius:10px;padding:5px;min-height:54px;background:repeating-linear-gradient(0deg,#8a5a2e 0 15px,#7a4e24 15px 17px);box-shadow:inset 0 0 0 3px #5a3418}
.lj-faixa::-webkit-scrollbar{display:none}
.lj-faixa em{flex:0 0 auto;font:700 10px "Serra","Fira",sans-serif;font-style:normal;text-transform:uppercase;color:#ffe9b0;text-shadow:0 1px 2px #000;padding:0 4px;max-width:66px;line-height:1.2}
.lj-faixa button{position:relative;flex:0 0 44px;height:44px;border-radius:8px;border:2px solid rgba(0,0,0,.35);background:rgba(246,230,198,.95);padding:0;display:grid;place-items:center}
.lj-faixa button.vaz{background:rgba(0,0,0,.25);border-style:dashed;border-color:rgba(255,233,176,.35)}
.lj-faixa button.on{border-color:#ffd86a;box-shadow:0 0 0 2px #ffd86a}
.lj-faixa button img{width:28px;height:28px;image-rendering:pixelated}
.lj-faixa button i{position:absolute;right:2px;bottom:0;font:700 11px "Fira",sans-serif;font-style:normal;color:#3a2414}
.lj-faixa button u{position:absolute;left:3px;top:3px;width:8px;height:8px;border-radius:50%}
.lj-faixa .dica{font:italic 11.5px "Fira",sans-serif;color:#f6e2b8;padding:0 6px}
.lj-it .mk{position:absolute;left:5px;bottom:24px;font-size:11px;font-weight:700}.mk.up{color:#8ef07e}.mk.dn{color:#ff8a7a}
.lj-preco{display:grid;grid-template-columns:repeat(3,1fr);gap:4px}
.lj-preco button{border-radius:9px;border:2px solid rgba(255,255,255,.14);background:rgba(0,0,0,.25);padding:4px 2px;font-size:11px;line-height:1.3;min-height:38px}
.lj-preco button.on{border-color:#ffd86a;background:rgba(255,216,106,.25)}
.lj-pill{display:flex;align-items:center;gap:6px;white-space:nowrap}
.lj-pill small{font:600 10px "Fira",sans-serif;opacity:.8;text-transform:uppercase}
@media (max-height:390px){.lj-aviso{display:none}.lj-faixa{min-height:48px}.lj-faixa button{flex-basis:38px;height:38px}}
</style>`);
const V139={cx:{cat:'',tipo:'m',k:null,q:1},br:{cat:'',tipo:'m',k:null,q:1},conf:''};
const num139=v=>Math.round(v).toLocaleString('pt-BR');
function cat139(id){const I=ITEMS[id]||{},b=QBASE(id);
  if(CROPS[b])return'Colheita';
  if(/^(ovo|ovo_pata|leite|leite_cabra|la|la_preta|pelo_coelho|pe_coelho|barriga_porco|trufa)$/.test(b))return'Criação';
  if(I.artes||/^defumado_|^tecido_/.test(id))return'Artesanato';
  if(FISHD[b]||/^(camarao|lagostim|caranguejo|siri|ostra)$/.test(b))return'Peixes';
  if(I.caseira||(I.comida&&!I.coleta&&!I.cru49))return'Cozinha';
  if(I.coleta||I.cru49)return'Do mato';
  if(/^(madeira|pedra|fibra|cobre|ferro|ouro|cristal|ametista|agua_marinha|topazio|diamante)$/.test(b))return'Materiais';
  return'Achados'}
const ORD139=['Colheita','Criação','Artesanato','Cozinha','Peixes','Do mato','Materiais','Achados'];
const valorQt139=(id,q)=>{const b=QBASE(id),m0=S.mercado[b];let v=0;for(let u=0;u<q;u++){v+=preco(id);S.mercado[b]=Math.max(.75,(S.mercado[b]||1)*.992)}if(m0==null)delete S.mercado[b];else S.mercado[b]=m0;return v};
function host139(modal){const card=$(modal).querySelector('.card');let h=card.querySelector(':scope>.lj139');
  if(!h){h=document.createElement('div');h.className='lj139';card.classList.add('lj139card');card.appendChild(h);
    h.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;e.stopPropagation();e.preventDefault();clique139(modal,b)})}
  return h}
/* a parte comum: categorias, mochila e quantidade */
function mochila139(E){const slots=S.inv.map((s,k)=>({s,k})).filter(o=>o.s&&vende31(o.s.id));slots.forEach(o=>o.cat=cat139(o.s.id));
  const cats=ORD139.filter(c=>slots.some(o=>o.cat===c));if(E.cat&&!cats.includes(E.cat))E.cat='';
  return{slots,cats,vis:slots.filter(o=>!E.cat||o.cat===E.cat).sort((a,b)=>ORD139.indexOf(a.cat)-ORD139.indexOf(b.cat))}}
function rail139(E,m){const ic=c=>{const o=m.slots.find(x=>!c||x.cat===c);return o?`<img src="${iconURL(o.s.id)}" alt="">`:''};
  return[['','Tudo']].concat(m.cats.map(c=>[c,c])).map(([v,t])=>`<button type="button" class="lj-cat${E.cat===v?' on':''}" data-cat="${v}">${ic(v)}<span>${t}</span><i>${v?m.slots.filter(o=>o.cat===v).length:m.slots.length}</i></button>`).join('')}
const qt139=(E,max,q1)=>max>1?`<div class="lj-qt"><button type="button" data-q="-1">−</button><output>${E.q}</output><button type="button" data-q="1">+</button><button type="button" data-q="5">+5</button><button type="button" data-q="max">Tudo</button></div>`:'';
const qdIni139=(s,fila)=>/^(Materiais|Achados)$/.test(cat139(s.id))?1:s.q;
function escrever139(h,html){const a=h.querySelector('.lj-vit'),b=h.querySelector('.lj-cats'),c=h.querySelector('.lj-faixa'),y=a?a.scrollTop:0,y2=b?b.scrollTop:0,x=c?c.scrollLeft:0;
  h.innerHTML=html;h.querySelector('.lj-vit').scrollTop=y;h.querySelector('.lj-cats').scrollTop=y2;h.querySelector('.lj-faixa').scrollLeft=x}
/* ---------- Quitanda ---------- */
function totalCx139(){const sub=S.caixa.reduce((a,c)=>a+c.v,0),tipos=new Set(S.caixa.map(c=>c.id)).size,bv=vVar31(tipos),P=pedido31();
  const pb=P&&!P.pago&&noCaixote31(P.id)>=P.q?bonusPed31(P):0;return{sub,tipos,bv,P,tot:sub+Math.round(sub*bv)+pb}}
function quitanda139(){const E=V139.cx,h=host139('mCaixa31'),m=mochila139(E),T=totalCx139();
  if(E.tipo==='c'&&!S.caixa[E.k])E.tipo='m',E.k=null;
  if(E.tipo==='m'&&!m.vis.some(o=>o.k===E.k)){const o=m.vis[0];E.k=o?o.k:null;if(o)E.q=qdIni139(o.s)}
  CX31=E.tipo==='m'?E.k:null;
  const moeda=`<img src="${UIC.moeda}" alt="">`;
  const tiles=m.vis.map(({s,k})=>{const b=QBASE(s.id),mk=S.alta===b?'<span class="mk up">▲</span>':((S.mercado[b]||1)<.97?'<span class="mk dn">▼</span>':'');
    return`<button type="button" class="lj-it${E.tipo==='m'&&E.k===k?' on':''}" data-m="${k}"><span class="tem">${s.q}</span>${mk}<span class="ic"><img class="g" src="${iconURL(s.id)}" alt=""></span><span class="nm">${ITEMS[s.id].nome}</span><span class="pr">${moeda}${num139(preco(s.id))}</span></button>`}).join('')
    ||'<div class="lj-vazio">Nada pra vender na mochila.<br>Colheita, peixe, ovo, leite, mel e minério: a cooperativa compra tudo.</div>';
  const faixa=`<em>No caixote</em>`+(S.caixa.length?S.caixa.map((c,i)=>`<button type="button" class="${E.tipo==='c'&&E.k===i?'on':''}" data-c="${i}" aria-label="${ITEMS[c.id].nome}"><img src="${iconURL(c.id)}" alt=""><i>${c.q}</i></button>`).join(''):'<span class="dica">vazio: escolha o que vai pra cidade</span>');
  const P=T.P,tem=P?noCaixote31(P.id):0,prox=T.tipos<3?3:T.tipos<4?4:T.tipos<6?6:0;
  const aviso=`<div class="lj-aviso${P&&tem>=P.q?' ok':''}">${P?(P.pago?'<span>Pedido de hoje já pago.</span>':`<span><img src="${iconURL(P.id)}" alt=""><b>Pedido:</b> ${P.q}× ${ITEMS[P.id].nome} · bônus ${num139(bonusPed31(P))}${tem>=P.q?' ✓':` · falta ${P.q-tem}`}</span>`):''}<span><b>Variedade:</b> ${T.tipos} tipo(s)${T.bv?` +${Math.round(T.bv*100)}%`:''}${prox?` · com ${prox} dá +${Math.round(vVar31(prox)*100)}%`:' · máxima'}</span></div>`;
  let det='<div class="lj-desc">Toque num item da mochila pra mandar, ou num item do caixote pra tirar.</div>';
  if(E.tipo==='m'&&E.k!=null&&S.inv[E.k]){const s=S.inv[E.k],b=QBASE(s.id);E.q=Math.max(1,Math.min(E.q,s.q));const v=valorQt139(s.id,E.q);
    det=`<div class="lj-cab"><div class="lj-qd"><img src="${iconURL(s.id)}" alt=""></div><div><b>${ITEMS[s.id].nome}</b><small>Na mochila: ${s.q} · ${cat139(s.id)}</small></div></div>
    <div class="chips"><span class="chip">${moeda}${num139(preco(s.id))} cada</span></div>
    ${S.alta===b?'<div class="lj-desc"><span class="mk up">▲ Em alta hoje.</span></div>':(S.mercado[b]||1)<.97?'<div class="lj-desc"><span class="mk dn">▼ Mercado cheio: o preço está caindo.</span></div>':''}
    ${P&&!P.pago&&b===P.id&&tem<P.q?`<div class="lj-desc"><b>Conta pro pedido do dia.</b></div>`:''}
    <div class="lj-pe">${qt139(E,s.q)}<button type="button" class="lj-ok" data-por="1">Mandar ${E.q} · +${num139(v)}</button></div>`}
  else if(E.tipo==='c'){const c=S.caixa[E.k];
    det=`<div class="lj-cab"><div class="lj-qd"><img src="${iconURL(c.id)}" alt=""></div><div><b>${ITEMS[c.id].nome}</b><small>No caixote: ${c.q}</small></div></div>
    <div class="chips"><span class="chip ok">${moeda}${num139(c.v)}</span></div><div class="lj-desc">Vai na carroça de madrugada.</div>
    <div class="lj-pe"><button type="button" class="lj-ok" data-tirar="1">Tirar de volta</button></div>`}
  const tudo=E.cat&&!/^(Materiais|Achados)$/.test(E.cat)?`<button type="button" class="lj-so" data-tudo="1">${V139.conf===E.cat?'Confirmar?':'Mandar tudo'}</button>`:'';
  escrever139(h,`<div class="lj-topo"><h3>Quitanda</h3><p>O dinheiro chega quando você acordar.</p><span class="lj-ouro lj-pill"><small>amanhã</small>${moeda}<b id="cxTot139">${num139(T.tot)}</b></span></div>
    <div class="lj-cats">${rail139(E,m)}${tudo}</div><div class="lj-meio">${aviso}<div class="lj-faixa">${faixa}</div><div class="lj-vit">${tiles}</div></div><div class="lj-det">${det}</div>`)}
/* ---------- Barraca ---------- */
function barraca139(){const B=S.barraca;if(!B)return;const E=V139.br,h=host139('mBarraca'),m=mochila139(E);
  if(E.tipo==='p'&&!B.slots[E.k])E.tipo='m',E.k=null;
  if(E.tipo==='m'&&!m.vis.some(o=>o.k===E.k)){const o=m.vis[0];E.k=o?o.k:null;if(o){E.q=qdIni139(o.s);const j=B.slots.find(x=>x&&x.id===o.s.id);E.niv=j?j.nivel:'justo'}}
  const moeda=`<img src="${UIC.moeda}" alt="">`,falta=id=>S.falta&&S.falta.includes(QBASE(id));
  const tiles=m.vis.map(({s,k})=>`<button type="button" class="lj-it${E.tipo==='m'&&E.k===k?' on':''}" data-m="${k}"><span class="tem">${s.q}</span>${falta(s.id)?'<span class="mk up">★</span>':''}<span class="ic"><img class="g" src="${iconURL(s.id)}" alt=""></span><span class="nm">${ITEMS[s.id].nome}</span><span class="pr">${moeda}${num139(preco(s.id))}</span></button>`).join('')
    ||'<div class="lj-vazio">Nada pra vender na mochila.</div>';
  const usados=B.slots.filter(Boolean).length;
  const faixa=`<em>Prateleira ${usados}/${B.slots.length}</em>`+B.slots.map((s,k)=>s?`<button type="button" class="${E.tipo==='p'&&E.k===k?'on':''}" data-p="${k}" aria-label="${ITEMS[s.id].nome}"><u style="background:${COR_NIV[s.nivel]}"></u><img src="${iconURL(s.id)}" alt=""><i>${s.q}</i></button>`:`<button type="button" class="vaz" data-p="${k}" aria-label="Espaço livre"></button>`).join('');
  const niveis=(id,at)=>`<div class="lj-preco">${Object.entries(NIV).map(([n,v])=>`<button type="button" class="${at===n?'on':''}" data-niv="${n}">${v.n}<br><b>${num139(preco(id)*v.k)}</b></button>`).join('')}</div>`;
  const dica={barato:'Sai rápido e agrada quem compra.',justo:'Preço de vila: vende bem.',caro:'Ganha mais, mas demora e desagrada.'};
  let det='<div class="lj-desc">Toque num item da mochila pra pôr na prateleira.</div>';
  if(E.tipo==='m'&&E.k!=null&&S.inv[E.k]){const s=S.inv[E.k];E.q=Math.max(1,Math.min(E.q,s.q));const cheia=!B.slots.some(x=>!x||x.id===s.id),u=Math.round(preco(s.id)*NIV[E.niv].k);
    det=`<div class="lj-cab"><div class="lj-qd"><img src="${iconURL(s.id)}" alt=""></div><div><b>${ITEMS[s.id].nome}</b><small>Na mochila: ${s.q}${falta(s.id)?' · ★ em falta na vila':''}</small></div></div>
    ${niveis(s.id,E.niv)}<div class="lj-desc">${dica[E.niv]}</div>${cheia?'<div class="lj-bloq">Prateleira cheia. O Tião faz uma extra.</div>':''}
    <div class="lj-pe">${qt139(E,s.q)}<button type="button" class="lj-ok" data-por="1" ${cheia?'disabled':''}>Pôr ${E.q} · até ${num139(u*E.q)}</button></div>`}
  else if(E.tipo==='p'){const s=B.slots[E.k];E.q=Math.max(1,Math.min(E.q,s.q));
    det=`<div class="lj-cab"><div class="lj-qd"><img src="${iconURL(s.id)}" alt=""></div><div><b>${ITEMS[s.id].nome}</b><small>Na prateleira: ${s.q}</small></div></div>
    ${niveis(s.id,s.nivel)}<div class="lj-desc">${dica[s.nivel]}</div><div class="lj-pe">${qt139(E,s.q)}<button type="button" class="lj-ok" data-dev="1">Devolver ${E.q}</button></div>`}
  escrever139(h,`<div class="lj-topo"><h3>Barraca do Sítio</h3><p>${(textoMercado()||'O mercado da vila está calmo hoje.').replace(/<[^>]+>/g,'')}</p><span class="lj-ouro lj-pill"><small>hoje · ${B.cli} cliente(s)</small>${moeda}${num139(B.hoje)}</span></div>
    <div class="lj-cats">${rail139(E,m)}</div><div class="lj-meio"><div class="lj-aviso"><span>Quem passa compra. O que sobrar, a carroça leva de madrugada e o dinheiro cai quando você acorda.</span></div><div class="lj-faixa">${faixa}</div><div class="lj-vit">${tiles}</div></div><div class="lj-det">${det}</div>`)}
function clique139(modal,b){const cx=modal==='mCaixa31',E=cx?V139.cx:V139.br,d=b.dataset,B=S.barraca,pinta=cx?quitanda139:barraca139;
  if(!d.tudo)V139.conf='';
  if(d.cat!=null){E.cat=d.cat;E.tipo='m';E.k=null}
  else if(d.m!=null){E.tipo='m';E.k=+d.m;const s=S.inv[E.k];E.q=qdIni139(s);if(!cx){const j=B.slots.find(x=>x&&x.id===s.id);E.niv=j?j.nivel:'justo'}}
  else if(d.c!=null){E.tipo='c';E.k=+d.c}
  else if(d.p!=null){const k=+d.p;if(!B.slots[k])return;E.tipo='p';E.k=k;E.q=B.slots[k].q}
  else if(d.q){const max=E.tipo==='p'?B.slots[E.k].q:S.inv[E.k].q;E.q=d.q==='max'?max:Math.max(1,Math.min(max,E.q+(+d.q)))}
  else if(d.niv){if(E.tipo==='p')B.slots[E.k].nivel=d.niv;else{E.niv=d.niv;const j=B.slots.find(x=>x&&x.id===S.inv[E.k].id);if(j)j.nivel=d.niv}salvar()}
  else if(d.tirar){tira31(E.k);return}
  else if(d.tudo){if(V139.conf!==E.cat){V139.conf=E.cat;sfx('tap');pinta();return}V139.conf='';
    for(const o of mochila139(E).vis){CX31=o.k;por31(1e9)}E.cat='';E.tipo='m';E.k=null;salvar();return}
  else if(d.por){if(cx){CX31=E.k;const q=E.q;por31(q);if(!S.inv[E.k])E.k=null;else E.q=qdIni139(S.inv[E.k]);salvar();pinta();return}
    const s=S.inv[E.k],id=s.id,niv=E.niv;porNaBarraca(E.k,E.q);const j=B.slots.find(x=>x&&x.id===id);if(j)j.nivel=niv;E.tipo='m';if(!S.inv[E.k])E.k=null;else E.q=qdIni139(S.inv[E.k]);salvar()}
  else if(d.dev){const s=B.slots[E.k];if(!addItem(s.id,E.q)){toast('Mochila cheia!');return}s.q-=E.q;if(s.q<=0){B.slots[E.k]=null;E.tipo='m';E.k=null}else E.q=s.q;sfx('pop');bar();salvar()}
  sfx('tap');pinta()}
pintaCaixa31=quitanda139;montarBarraca=barraca139;
{const _ac=abrirCaixa31;abrirCaixa31=function(pre){V139.conf='';const E=V139.cx;E.cat='';E.tipo='m';E.k=null;const s=S.inv[S.sel];if(s&&vende31(s.id)&&pre!==false){E.k=S.sel;E.q=qdIni139(s)}return _ac.apply(this,arguments)}}
{const _ab=abrirBarraca;abrirBarraca=function(){const E=V139.br;E.cat='';E.tipo='m';E.k=null;return _ab.apply(this,arguments)}}
