/* ================= v124 · LISTAS EM CATEGORIAS: fabricar, lojas, bancada e amigos ganham abas ================= */
const CAT124={fab:[
 ['Fazenda',['bancada25','cerca','pedrinha','aspersor','aspersor2','espantalho','pluviometro','composteira','comedouro','sementeira']],
 ['Máquinas',['tacho','secador','colmeia','barril_m','prensa','tear','defumador','batedeira','feltro']],
 ['Adubos',['adubo','adubo2','adubo_geleia','adubo_guano','adubo_rubro']],
 ['Pesca',['massa_isca','isca_geleia','covo']],
 ['Remédios',['curativo','cha_macela','unguento','unguento_roxo','elixir']],
 ['Aventura',['marreta','amolar','acc_carapaca','acc_olhos','acc_lampiao','acc_veu','acc_pe']],
 ['Casa e vila',['bau_madeira','bau_ferro','banco_quintal','lampiao_cera','canteiro_macela']]]};
const SEL124={};
function catFab124(id){const c=CAT124.fab.find(x=>x[1].includes(id));if(c)return c[0];const I=ITEMS[id]||{};
  return MOV[id]?'Casa e vila':I.adubo?'Adubos':I.isca?'Pesca':I.comida?'Remédios':'Outros'}
function catItem124(id){const I=ITEMS[id]||{};if(I.seed||/^s_/.test(id))return'Sementes';if(/isca|minhoca|covo/.test(id))return'Pesca';
  if(I.tool||ARMAS[id])return'Ferramentas';if(I.comida||(typeof CROPS!=='undefined'&&CROPS[String(id).replace(/_[po]$/,'')]))return'Comida e colheita';return'Materiais e outros'}
/* cada lista devolve grupos [{nome, nos}] na ordem em que devem aparecer */
function gruposFab124(el){const G=new Map(CAT124.fab.map(c=>[c[0],[]]));G.set('Outros',[]);
  const cards=[...el.querySelectorAll(':scope>.rc')];for(const c of cards){const b=c.querySelector('button[data-r]');const r=b&&RECEITAS[+b.dataset.r];G.get(r?catFab124(r.id):'Outros').push(c)}
  for(const L of G.values())L.sort((a,b)=>a.classList.contains('lock')-b.classList.contains('lock'));/* o que já dá pra fazer vem primeiro */
  return[...G].filter(g=>g[1].length).map(([nome,nos])=>({nome,nos}))}
function gruposLoja124(el){const G=new Map();let nome=null;
  for(const n of el.children){if(n.classList.contains('cat124'))continue;
    if(n.tagName==='P'&&n.classList.contains('muted')&&!/^(Nada |Nothing )/.test(n.textContent.trim())&&(n.nextElementSibling&&n.nextElementSibling.classList.contains('rc')||/^margin-top/.test(n.getAttribute('style')||''))){nome=n.textContent.trim()}
    const k=nome||(el.querySelector(':scope>.rc button[data-k]')?'Sementes':'Balcão');if(!G.has(k))G.set(k,[]);G.get(k).push(n)}
  return[...G].filter(g=>g[1].some(n=>n.classList.contains('rc'))).map(([nome,nos])=>({nome,nos}))}
function gruposBancada124(el){const G=new Map(['Materiais e outros','Sementes','Comida e colheita','Pesca','Ferramentas'].map(n=>[n,[]]));
  for(const b of el.querySelectorAll(':scope>button[data-m]'))G.get(catItem124(b.dataset.m)).push(b);
  return[...G].filter(g=>g[1].length).map(([nome,nos])=>({nome,nos}))}
function gruposAmigos124(el){const R=[],M=[];for(const c of el.querySelectorAll(':scope>.row, :scope>.rc'))(/Solteir|Namora|Noiv|Casad|Single|Dating|Married/.test(c.textContent)?R:M).push(c);
  return R.length&&M.length?[{nome:'Moradores',nos:M},{nome:'Namoro',nos:R}]:[]}
function abas124(el,chave,grupos,juntar){
  const velha=el.querySelector(':scope>.cat124');if(velha)velha.remove();el.querySelectorAll(':scope>.tit124').forEach(n=>n.remove());
  if(grupos.length<2)return;let sel=SEL124[chave]||'';if(!grupos.some(g=>g.nome===sel))sel='';
  if(juntar)for(const g of grupos){const h=document.createElement('p');h.className='muted tit124';h.textContent=g.nome;el.appendChild(h);g.nos.forEach(n=>el.appendChild(n));g.tit=h}
  if(juntar)for(const n of [...el.children])if(n.tagName==='P'&&!n.classList.contains('tit124')&&!grupos.some(g=>g.nos.includes(n)))el.appendChild(n);/* avisos ficam no fim */
  const barra=document.createElement('div');barra.className='cat124';
  barra.innerHTML=[['','Tudo']].concat(grupos.map(g=>[g.nome,g.nome.split(' · ')[0]])).map(([v,t])=>`<button type="button" data-cat="${v}">${t}</button>`).join('');el.prepend(barra);
  const mostra=()=>{barra.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.cat===sel));
    for(const g of grupos){const v=!sel||g.nome===sel;for(const n of g.nos)n.style.display=v?'':'none';if(g.tit)g.tit.style.display=sel?'none':''}};
  barra._ir=b=>{sel=SEL124[chave]=b.dataset.cat;sfx('tap');mostra();
    let p=el;while(p&&p!==document.body){if(p.scrollTop)p.scrollTop=0;p=p.parentElement}};
  mostra()}
/* na captura do documento: chega antes dos cliques das próprias telas (a Bancada engole qualquer botão) */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.cat124 button');if(!b)return;e.stopPropagation();b.parentElement._ir(b)},true);
function vigia124(id,fn){const el=$(id);if(!el)return;const o={childList:true};const mo=new MutationObserver(()=>{mo.disconnect();try{fn(el)}catch(e){console.warn('categorias',e)}mo.takeRecords();mo.observe(el,o)});mo.observe(el,o)}
vigia124('dBody',el=>{if(DTAB==='fab')abas124(el,'fab',gruposFab124(el),true);else if(DTAB==='amigos')abas124(el,'amigos',gruposAmigos124(el),false)});
vigia124('shopList',el=>abas124(el,'loja:'+$('mShop').querySelector('h2').textContent,gruposLoja124(el),false));
vigia124('e25Grid',el=>abas124(el,'bancada',gruposBancada124(el),false));
document.head.insertAdjacentHTML('beforeend',`<style>.cat124{position:sticky;top:0;z-index:5;display:flex;flex-wrap:wrap;gap:4px;padding:2px 0 6px;background:#22362a;margin-bottom:8px;grid-column:1/-1;justify-content:flex-start}
.cat124 button{min-height:32px;padding:2px 9px;border:0;background:#8a5a2e;color:#f6e2b8;font-family:"Serra","Fira",sans-serif;font-size:12px;box-shadow:inset 0 2px 0 #c08a52,inset 0 -3px 0 #5a3418}
.cat124 button.on{background:#c08a3a;color:#2a170b;box-shadow:inset 0 2px 0 #f2c878,inset 0 -3px 0 #8a5a1a}.tit124{margin:6px 0 8px;font-weight:700}
.e25g .cat124{margin:0;position:sticky;top:-6px}.e25g .cat124 button{min-height:34px;font-size:12px}.e25g .cat124 button img{display:none}</style>`);
if(window.I18N&&I18N.en)Object.assign(I18N.en,{'Tudo':'All','Fazenda':'Farm','Máquinas':'Machines','Adubos':'Fertilizers','Pesca':'Fishing','Remédios':'Remedies','Aventura':'Adventure','Casa e vila':'Home and village','Outros':'Other','Sementes':'Seeds','Balcão':'Counter','Ferramentas':'Tools','Comida e colheita':'Food and crops','Materiais e outros':'Materials and other','Moradores':'Villagers','Namoro':'Romance'});
