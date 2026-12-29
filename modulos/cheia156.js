/* ===== v146 · MOCHILA CHEIA: presente nunca se perde. Fica guardado, e ao fim da conversa abre a tela pra liberar espaço ===== */
const T156=(pt,en)=>t148(tx148(pt,en));
const fila156=()=>S.fila156||(S.fila156=[]);
let GANHO156=0,NOVO156=1,SEL156=-1,CONF156=false,CHIP156=0,RECEB156=[];
/* entrega garantida: se não couber, entra na fila (e a história segue sem travar) */
function ganho156(id,q){if(!ITEMS[id])return false;GANHO156++;try{return addItem(id,q||1)}finally{GANHO156--}}
function guarda156(id,q){const F=fila156(),j=ITEMS[id].tool?null:F.find(g=>g.id===id);if(j)j.q+=q;else if(especial156(ITEMS[id]))F.unshift({id,q});else F.push({id,q});NOVO156=1;selo156()}
let DIRETO156=null;
{const _a=addItem;DIRETO156=_a;addItem=function(id,q){const r=_a.apply(this,arguments);if(r)return r;if(ITEMS[id]&&(GANHO156||CENA)){guarda156(id,q||1);return true}return r}}
/* entrega o que couber; devolve o que entrou */
function entrega156(){const F=fila156(),foi=[];for(let i=0;i<F.length;){if(!ITEMS[F[i].id]){F.splice(i,1);continue}if(DIRETO156(F[i].id,F[i].q)){foi.push(F[i]);F.splice(i,1)}else i++}if(foi.length){bar();salvar()}return foi}
/* o que cai de árvore, pedra e bicho com a mochila cheia fica no chão, pra pegar depois */
function cai156(id,q,x,y){try{if(!MAP||MAP.interior||!ITEMS[id])return false;const L=chao44(),j=L.find(g=>g.id===id&&Math.hypot(g.x-x,g.y-y)<18);
  if(j){j.q+=q;j.d=diaAbs()}else L.push({id,q,x,y,d:diaAbs(),t:performance.now()});toast(T156('Mochila cheia! Ficou no chão: toque em cima pra pegar.','Backpack full! It is on the ground: tap it to pick it up.'));return true}catch(e){return false}}
{const _ea=entrarAndar;entrarAndar=function(){if(fila156().some(g=>g.id==='facao')){abre156();return}try{if(S.chao44)for(const k in S.chao44)if(k==='?'||/^mina|^cav/i.test(k))delete S.chao44[k]}catch(e){}return _ea.apply(this,arguments)}}

document.body.insertAdjacentHTML('beforeend',`<button id="ch156" class="hide" type="button"></button><button id="sl156" class="hide" type="button"></button>
<div class="modal hide" id="mCheia156"><div class="card panel c156"><h2 id="c156T"></h2><div class="c156g"><div class="c156p" id="c156P"></div>
<div><div id="c156G" class="bagg"></div><div id="c156D"></div></div></div><div class="acts"><button class="btn" type="button" id="c156F"></button></div></div></div>`);
document.head.insertAdjacentHTML('beforeend',`<style>
#mCheia156{z-index:70}.c156{width:min(820px,96vw);max-height:96vh;overflow:auto;padding-top:10px}.c156 h2{margin-bottom:6px}
.c156g{display:grid;grid-template-columns:minmax(150px,.8fr) 2fr;gap:12px;align-items:start}
.c156p{text-align:center;font-size:14px;line-height:1.35}.c156p .it{display:inline-flex;flex-direction:column;align-items:center;margin:2px 6px 6px;font-weight:700;font-size:13px}
.c156p .it img{width:52px;height:52px;image-rendering:pixelated;animation:c156 1.6s ease-in-out infinite}@keyframes c156{50%{transform:translateY(-4px)}}
#c156G{grid-template-columns:repeat(9,minmax(0,1fr));gap:3px;padding:5px;max-height:none}#c156G .slot{position:relative;aspect-ratio:1;min-height:0;height:auto;padding:0}#c156G .slot img{width:78%;height:78%}#c156G .slot.fixo{opacity:.45}
#c156D{margin-top:8px;min-height:74px;font-size:13px}#c156D .btns{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:6px;margin-top:6px}#c156D .btn{min-height:42px;width:100%!important;min-width:0;font-size:13px!important;padding:6px 8px;margin:0!important;line-height:1.2}
#mCheia156.trava .acts,#mCheia156.trava>.x49{display:none!important}.c156 .acts .btn{margin-top:8px;min-height:42px}
#ch156,#sl156{position:fixed;z-index:72;border:2px solid #e0b050;border-radius:14px;background:#2a1a0eee;color:#fff3d6;font:700 14px/1.2 system-ui,sans-serif;padding:10px 14px;min-height:44px}
#ch156{left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom) + 92px)}#sl156{z-index:14;left:calc(env(safe-area-inset-left) + 8px);top:calc(env(safe-area-inset-top) + 150px);display:flex;align-items:center;gap:6px;padding:5px 10px}
#sl156{font-size:12px!important}#sl156 img{width:26px;height:26px;image-rendering:pixelated}#ch156.hide,#sl156.hide,body.cine #sl156,body.cine #ch156,body:has(.modal:not(.hide)) #sl156{display:none}
@media (orientation:portrait){.c156g{grid-template-columns:1fr}.c156p .it img{width:42px;height:42px}}
</style>`);
function selo156(){const b=$('sl156'),F=S?fila156():[];if(!F.length){b.classList.add('hide');b.dataset.k='';return}const k=F[0].id+F.length;b.classList.remove('hide');if(b.dataset.k===k)return;b.dataset.k=k;
  b.innerHTML=`<img src="${iconURL(F[0].id)}" alt=""><span>${T156('Guardado pra você','Kept for you')}${F.length>1?' · '+F.length:''}</span>`}
function chip156(){const b=$('ch156');b.textContent='🎒 '+T156('Abrir espaço na mochila','Make room in the backpack');b.classList.remove('hide');clearTimeout(CHIP156);CHIP156=setTimeout(()=>b.classList.add('hide'),5000)}
{const _t=toast;toast=function(m){const r=_t.apply(this,arguments);try{if(/^(Mochila cheia|Backpack full)/.test(String(m))&&!CENA&&$('mTalk').classList.contains('hide')&&$('mCheia156').classList.contains('hide'))chip156()}catch(e){}return r}}

/* ---------- pra onde cada coisa pode ir ---------- */
const MIUDO156=/^(cerca|pedrinha|adubo2?|ficha|piso_|papel_)/,MIU156=new Set(Object.keys(ITEMS).filter(k=>MIUDO156.test(k)).map(k=>ITEMS[k]));
const especial156=it=>!!(it.tool||it.unico||!(it.venda>0||it.seed||MIU156.has(it)));
/* importante: ferramenta, arma e tudo que não é mercadoria comum. Não dá pra adiar */
const importante156=()=>fila156().some(g=>ITEMS[g.id]&&especial156(ITEMS[g.id]));
const podeAmpliar156=()=>{const c=custoBag56();return!!(c&&S.dinheiro>=c.p&&Object.entries(c.m).every(([i,q])=>contar(i)>=q))};
const podeTirar156=s=>!!s&&(vende31(s.id)||!especial156(ITEMS[s.id])||(!ITEMS[s.id].unico&&!ITEMS[s.id].tool&&!!bau156(s)));
/* trava só quando existe mesmo uma saída: ninguém fica preso na tela */
const trava156=()=>importante156()&&(podeAmpliar156()||S.inv.some(podeTirar156));
function bau156(s){const cabe=A=>(!ITEMS[s.id].tool&&A.some(x=>x&&x.id===s.id))||A.includes(null);
  for(let i=0;i<S.o.length;i++){const t=BAU_DE_O21[S.o[i]];if(!t)continue;S.baus=S.baus||{};const A=S.baus[i]||(S.baus[i]=[]);while(A.length<BAUS21[t].cap)A.push(null);if(cabe(A))return A}
  for(const m of (S.casa&&S.casa.moveis||[]).concat(S.casa&&S.casa.cima||[])){if(!BAUS21[m.id])continue;const A=m.itens||(m.itens=[]);while(A.length<BAUS21[m.id].cap)A.push(null);if(cabe(A))return A}
  return null}
function sugere156(){let k=-1,v=1e9;S.inv.forEach((s,i)=>{if(!s||!vende31(s.id)||ITEMS[s.id].seed)return;const t=preco(s.id)*s.q;if(t<v){v=t;k=i}});return k}
function abre156(){NOVO156=0;CONF156=false;RECEB156=[];SEL156=sugere156();$('ch156').classList.add('hide');pinta156();abrir('mCheia156')}
function pinta156(){const F=fila156(),livre=S.inv.filter(s=>!s).length,G=F.length?F:RECEB156,ok=!F.length&&RECEB156.length;
  const tr=trava156();$('mCheia156').classList.toggle('trava',tr);
  $('c156T').textContent=ok?T156('Recebido!','Got it!'):T156('Sua mochila está cheia','Your backpack is full');
  $('c156P').innerHTML=G.map(g=>`<span class="it"><img src="${iconURL(g.id)}" alt=""><span>${T43(ITEMS[g.id].nome)}${g.q>1?' ×'+g.q:''}</span></span>`).join('')+'<div>'+(ok?T156('Já está na sua mochila.','It is in your backpack now.')
    :tr?T156('Isto é muito importante. Abra um espaço na mochila pra receber e continuar.','This is very important. Free up a backpack slot to receive it and continue.')
    :F.length?T156('Isto é seu e está guardado. Libere um espaço e ele entra sozinho.','This is yours and it is safe. Free up one slot and it goes in by itself.')
    :livre?T156('Pronto, abriu espaço!','Done, there is room now!'):T156('Escolha um item pra tirar da mochila.','Choose an item to take out of the backpack.'))+'</div>';
  $('c156G').innerHTML=S.inv.map((s,k)=>`<button type="button" class="slot${k===SEL156?' on':''}${s&&ITEMS[s.id].tool?' fixo':''}" data-k="${k}">${s?`<img src="${iconURL(s.id)}" alt="">`+(s.q>1?`<i>${s.q}</i>`:''):''}</button>`).join('');
  $('c156F').textContent=ok||(!F.length&&livre)?T156('Continuar','Continue'):T156('Deixar pra depois','Leave it for later');$('c156F').classList.toggle('go',!!(ok||(!F.length&&livre)));
  const s=S.inv[SEL156],D=$('c156D');let h='';
  if(s){const it=ITEMS[s.id],n=T43(it.nome)+(s.q>1?' ×'+s.q:'');h=`<b>${n}</b>`;let b='';
    if(vende31(s.id))b+=`<button type="button" class="btn go" data-a="vende">${T156('Vender','Sell')} · ${T156('paga amanhã','paid tomorrow')}</button>`;
    if(!it.unico&&!it.tool&&bau156(s))b+=`<button type="button" class="btn" data-a="bau">${T156('Mandar pro baú','Send to the chest')}</button>`;
    if(!especial156(it))b+=`<button type="button" class="btn no" data-a="fora">${CONF156?T156('Confirmar: jogar fora','Confirm: throw away'):T156('Jogar fora','Throw away')}</button>`;
    h+=b?`<div class="btns">${b}</div>`:`<div>${it.tool?T156('Ferramenta não sai daqui. Escolha outro item.','Tools stay with you. Choose another item.'):T156('Item especial. Só dá pra guardar num baú.','Special item. It can only be stored in a chest.')}</div>`}
  const c=custoBag56();if(podeAmpliar156())h+=`<div class="btns"><button type="button" class="btn" data-a="amplia">🎒 ${T156('Ampliar: +9 espaços','Upgrade: +9 slots')} · ${c.p.toLocaleString('pt-BR')} 🪙</button></div>`;
  D.innerHTML=h}
function fecha156(){if(trava156()){sfx('erro');pinta156();return}fechar('mCheia156');RECEB156=[];SEL156=-1;bar();selo156();salvar();try{if(!$('mShop').classList.contains('hide'))loja139()}catch(e){}}
$('ch156').addEventListener('click',e=>{e.stopPropagation();abre156()});$('sl156').addEventListener('click',e=>{e.stopPropagation();if(!CENA&&!paused())abre156()});
$('mCheia156').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();sfx('tap');
  if(b.id==='c156F'){fecha156();return}
  if(b.dataset.k!=null){SEL156=+b.dataset.k;CONF156=false;pinta156();return}
  const a=b.dataset.a,s=S.inv[SEL156];
  if(a==='amplia'){const c=custoBag56();if(!c||S.dinheiro<c.p||!Object.entries(c.m).every(([i,q])=>contar(i)>=q))return;S.dinheiro-=c.p;for(const[i,q]of Object.entries(c.m))tirar(i,q);S.bagLvl=(S.bagLvl||0)+1;for(let k=0;k<9;k++)S.inv.push(null);sfx('nivel');hud()}
  else if(!s)return;
  else if(a==='vende'){if(!vende31(s.id))return;S.caixa=S.caixa||[];const QB=QBASE(s.id);let v=0;for(let u=0;u<s.q;u++){v+=preco(s.id);S.mercado[QB]=Math.max(.75,(S.mercado[QB]||1)*.992)}
    const ja=S.caixa.find(c=>c.id===s.id);if(ja){ja.q+=s.q;ja.v+=v}else S.caixa.push({id:s.id,q:s.q,v});S.inv[SEL156]=null;sfx('moeda')}
  else if(a==='bau'){const A=bau156(s);if(!A||!colocarEm21(A,s))return;S.inv[SEL156]=null;sfx('pop')}
  else if(a==='fora'){if(especial156(ITEMS[s.id]))return;if(!CONF156){CONF156=true;pinta156();return}S.inv[SEL156]=null}
  CONF156=false;const foi=entrega156();if(foi.length){RECEB156=RECEB156.concat(foi);sfx('nivel')}SEL156=fila156().length||!S.inv.includes(null)?sugere156():-1;bar();salvar();pinta156()});
/* espera a conversa acabar de verdade antes de abrir */
let CALMO156=0;
setInterval(()=>{try{if(!S||!S.nomeFazenda||(typeof T31!=='undefined'&&T31&&T31.modo))return;
  const L=S.flags&&S.flags.pend14;if(L&&L.length){S.flags.pend14=[];for(const id of L)if(ITEMS[id])guarda156(id,1)}
  const F=fila156();if(!F.length){selo156();CALMO156=0;return}selo156();
  if(CENA||paused()||busy>0||P.desmaio||document.body.classList.contains('cine')||$('fade').classList.contains('show')){CALMO156=0;return}
  if(++CALMO156<2)return;const foi=entrega156();if(foi.length){sfx('nivel');toast(T156('Entrou na mochila:','Added to your backpack:')+' '+foi.map(g=>T43(ITEMS[g.id].nome)).join(', '));selo156()}
  if(fila156().length&&(NOVO156||trava156()))abre156()}catch(e){avisoFalha('cheia156: '+e.message)}},350);
if(Array.isArray(TESTE))TESTE.push(['Mochila cheia',[['Encher a mochila e receber um presente',()=>{const ids=Object.keys(ITEMS).filter(i=>vende31(i)&&!contar(i));for(let k=0;k<S.inv.length;k++)if(!S.inv[k])S.inv[k]={id:ids.pop(),q:3};bar();fechar('mTeste');ganho156('muda',1)}]]]);
window.__t156={fila156,entrega156,abre156,ganho156};
