/* ================= v113 · TESTE GERAL: libera tudo no seu save, com cópia pra voltar atrás =================
   Abre tocando 7 vezes em "Ajustes" (ou "Ajuda"). */
const ANTES113=KEY+'_antes';
function muitaPlanta113(){const T=Object.keys(CROPS);let n=0;
  for(let y=2;y<MH-2;y++)for(let x=2;x<MW-2;x++){if(!(x>=33||y>=31))continue;const i=idx(x,y);
    if(S.g[i]!=='g'||S.o[i])continue;if(x%9===0||y%7===0)continue;/* corredores pra andar */
    const t=T[((x/4|0)+(y/3|0)*3)%T.length],d=CROPS[t].dias||6;S.g[i]='t';S.crops[i]={tipo:t,idade:(x+y*2)%3===0?Math.max(0,d-2):d};
    if((x+y)%5)S.wet[i]=1;n++}
  return n}
function testeGeral113(){
  try{if(!localStorage.getItem(ANTES113)){salvar();localStorage.setItem(ANTES113,JSON.stringify(S))}}catch(e){toast('Não consegui guardar a cópia do save. Nada foi mexido.');return}
  fimDeJogo(true,()=>{let n=0;try{if(MAP===S)n=muitaPlanta113()}catch(e){console.error(e)}
    S.minaMax=Math.max(S.minaMax||0,30);S.cavFundo=Math.max(S.cavFundo||0,8);S.flags.espada72=1;S.flags.marreta72=1;S.flags.facao=1;
    for(const id of Object.keys(ARMAS).concat('lanterna','marreta'))if(ITEMS[id]&&!contar(id))if(!addItem(id,1))S.flags.pend14=(S.flags.pend14||[]).concat(id);
    hud();bar();salvar();toast(`Pronto pra testar! ${n} plantações novas no terreno de baixo e do lado.`)})}
function voltarSave113(){const d=localStorage.getItem(ANTES113);if(!d){toast('Não há cópia guardada: o teste geral ainda não foi usado.');return}
  window.SEMSALVAR=true;localStorage.setItem(KEY,d);localStorage.removeItem(ANTES113);location.reload()}
{const g=TESTE.find(g=>g[0]==='Fim de jogo');const L=[['TESTE GERAL (guarda seu save antes)',testeGeral113],['Voltar ao meu save de antes',voltarSave113]];
  if(g){TESTE.splice(TESTE.indexOf(g),1);g[1].unshift(...L);TESTE.unshift(g)}else TESTE.unshift(['Fim de jogo',L])}
/* abre o painel tocando 7 vezes no título "Olive Ridge", em Ajustes › Ajuda */
{let n=0,t0=0;document.addEventListener('click',e=>{const t=e.target;if(!t.closest||!t.closest('#mHelp')||(t.textContent||'').trim()!=='Olive Ridge')return;const a=performance.now();if(a-t0>1500)n=0;t0=a;if(++n>=7){n=0;fechar('mHelp');abrirTeste()}},true)}
/* v114: botão à vista na Ajuda (tirar antes de lançar) */
{const h=document.querySelector('#mHelp h2');if(h){h.insertAdjacentHTML('afterend','<button class="btn go" id="teste114" style="width:100%;margin:4px 0 10px">Teste geral (versão 158)</button>');$('teste114').addEventListener('click',()=>{fechar('mHelp');abrirTeste()})}}
