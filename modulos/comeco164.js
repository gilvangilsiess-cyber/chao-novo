/* ===== v151 · ABERTURA 164: uma coisa de cada vez =====
   Todo aviso grande (nome do lugar, lembrança, recado) passa por esta fila. Só um aparece por vez,
   nenhum entra durante a troca de mapa, e o que perdeu a validade não aparece mais. */
{const EN=[['Personagem','Character'],['Uma névoa fina sobe da estrada...','A thin mist rises from the road...'],['Uma porteira velha, trinta anos de terra parada e a manhã inteira pela frente.','An old gate, land that has lain idle for thirty years, and the whole morning ahead.'],['Uma senhora muito velha para na sua frente. Na ponta do cajado, um lume que não faz fumaça.','A very old lady stops in front of you. At the tip of her staff, a flame that makes no smoke.']];for(const[a,b]of EN)tx148(a,b);}
document.head.insertAdjacentHTML('beforeend',`<style>
/* capa: menu à direita, o píer e o personagem ficam livres */
#t31toque{display:none!important}
#tela31.c163.menu::before{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(180deg,rgba(18,8,24,.62),rgba(18,8,24,.30) 26%,transparent 44%),linear-gradient(270deg,rgba(14,8,10,.55),rgba(14,8,10,.22) 26%,transparent 42%)}
#tela31.c163 #t31menu{left:auto;right:max(4vw,calc(env(safe-area-inset-right) + 18px));bottom:max(7vh,calc(env(safe-area-inset-bottom) + 12px));transform:none;flex-direction:column;align-items:stretch;gap:15px;width:clamp(200px,27vw,260px)}
#tela31.c163 #t31menu button{min-width:0;width:100%;padding:10px 14px 11px;font-size:17px}
#tela31.c163 #t31menu button small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:11.5px;line-height:1.25;margin-top:2px;opacity:.95}
body:has(#idioma43) #t31menu{visibility:hidden}
#t31conf{z-index:20}#tela31:has(#t31conf[style*="flex"]) #t31menu{visibility:hidden}
/* enquanto a história não termina, o jogo por baixo não aparece */
body.abre164 :is(#cv,#hud,#bottom,#obj56,#area56,#notif,#label,#fpsTag,#hint,#lembrBanner){visibility:hidden!important}
/* teclado aberto: só o campo, grande e inteiro */
body.tec164 #digita106{display:none!important}
body.tec164 #mVisual.v163 :is(.gira163,.ab47,.vrow:not(.nm57)){display:none!important}
body.tec164 #mVisual.v163 .card.panel{bottom:auto!important}
body.tec164 #mVisual.v163 #visOps{flex:0 0 auto}
body.tec164 #esc163 .selo,body.tec164 #esc163 .ass{display:none}
/* nome do lugar com a letra do jogo, sem etiqueta preta */
#area56{top:17%;z-index:8}#area56 b{font:700 clamp(28px,10.5vh,52px)/1.05 "Serra","Fira",sans-serif!important;letter-spacing:2px!important;color:#fff3cf!important;text-shadow:0 2px 0 #6b3510,0 4px 0 #3a1a06,0 0 20px rgba(20,8,2,.75)!important}
#area56 span{background:none!important;padding:0!important;margin-top:8px!important;font:italic 400 clamp(14px,4.1vh,19px)/1.2 Georgia,serif!important;color:#fff6dc!important;text-shadow:0 1px 0 #2a1206,0 1px 5px #1a0a02,0 0 14px rgba(20,8,2,.95)}
#area56 span:empty{display:none}#area56::before{content:"";position:absolute;left:50%;top:50%;width:min(92vw,760px);height:230%;transform:translate(-50%,-50%);z-index:-1;background:radial-gradient(closest-side,rgba(20,10,4,.60),rgba(20,10,4,.30) 55%,transparent)}
body:has(#area56.on) #nome110{opacity:0!important}
/* troca de mapa: nada fica pendurado no escuro */
#obj56,#lembrBanner,#toast,#label,#notif{transition-property:opacity}
body.troca164 :is(#obj56,#area56,#lembrBanner,#toast,#label,#notif,#nome110){opacity:0!important;animation:none!important;transition:opacity .15s!important}
body:has(.modal:not(.hide)) .voa{visibility:hidden}
</style>`);
/* ---------- a fila ---------- */
const FILA164={q:[],ate:0,pausa:0,agora:null,toque:-1e9};window.__fila164=FILA164;
document.addEventListener('pointerdown',()=>{FILA164.toque=performance.now()},true);document.addEventListener('keydown',()=>{FILA164.toque=performance.now()},true);
document.addEventListener('pointerdown',()=>{try{audio31()}catch(e){}},{once:true,capture:true});
const janela164=()=>!!document.querySelector('.modal:not(.hide)');
{const f=$('fade'),v=()=>{const on=f.classList.contains('show');if(on){document.body.classList.add('troca164');FILA164.pausa=performance.now()+900}else setTimeout(()=>{if(!f.classList.contains('show'))document.body.classList.remove('troca164')},260)};new MutationObserver(v).observe(f,{attributes:true,attributeFilter:['class']});v()}
const dura164=(m,longo)=>longo?Math.min(8000,Math.max(3000,1800+m.length*45)):Math.min(5000,Math.max(1600,900+m.length*36));
function mostra164(o){const n=performance.now();FILA164.agora=o;o.t=n;FILA164.ate=n+o.d+(o.tipo==='resposta'?0:420);o.faz()}
function poe164(o){const F=FILA164;o.nasc=performance.now();if(o.chave&&(F.q.some(x=>x.chave===o.chave)||(F.agora&&F.agora.chave===o.chave&&o.nasc<F.ate&&o.tipo!=='resposta')))return;if(o.tipo==='lugar')F.q.unshift(o);else F.q.push(o);anda164()}
function anda164(){const F=FILA164,n=performance.now();if(!F.q.length||T31.modo||janela164()||CENA||n<F.pausa||n<F.ate)return;
  while(F.q.length){const o=F.q.shift();if(o.vence&&n-o.nasc>o.vence)continue;if(o.vale&&!o.vale())continue;mostra164(o);return}}
setInterval(()=>{try{anda164()}catch(e){avisoFalha('fila164: '+e.message)}},140);
{const _r=recado;recado=function(m,longo,vale){m=String(m);const eu=this,F=FILA164,n=performance.now(),d=dura164(m,longo),o={chave:'r:'+m,d,vale,faz:()=>_r.call(eu,m,longo)},A=F.agora,ocup=n<F.ate&&A;
  /* resposta a um toque sai na hora; conversa e janela aberta também: ali não há outro aviso disputando */
  if(!T31.modo&&(CENA||janela164())){F.agora=Object.assign(o,{tipo:'resposta',t:n});F.ate=n+d;o.faz();return}
  if(n-F.toque<650&&n>=F.pausa){o.tipo='resposta';if(!ocup||A.tipo==='resposta'||A.tipo==='recado'){if(ocup&&A.tipo==='recado'&&A.chave!==o.chave&&n-A.t<A.d*.55&&A.d){A.nasc=n;F.q.unshift(A)}mostra164(o);return}o.vence=2600;poe164(o);return}
  o.tipo='recado';o.vence=45000;poe164(o)}}
{const _t=toastLongo;toastLongo=function(t,vale){recado(t,true,vale)}}
{const _a=mostraArea56;mostraArea56=function(el){const M=MAP,F=FILA164;/* o nome do lugar vem primeiro e sozinho */F.pausa=Math.max(F.pausa,performance.now()+350);if(F.agora&&F.agora.tipo==='recado'&&performance.now()<F.ate){clearTimeout(tt);$('toast').classList.remove('show');F.ate=0}
  F.q=F.q.filter(o=>o.tipo!=='lugar');poe164({tipo:'lugar',d:2900,vence:6000,vale:()=>MAP===M,faz:()=>_a(el)})}}
{const _m=mostraLembr;mostraLembr=function(k){/* chegar e abrir o baú já são cenas: a lembrança entra no álbum em silêncio */if(k==='chegada'||k==='bau')return;poe164({tipo:'lembranca',chave:'l:'+k,d:4600,vence:60000,faz:()=>_m(k)})}}
/* ---------- acorda dentro de casa, na porta por onde acabou de entrar ---------- */
comecarVida=function(){acordarEmCasa();S.min=420;S.px=(MAP.ox+MAP.R.porta)*TS+8;S.py=(MAP.oy+MAP.h-1)*TS+8;S.dir='up';P.target=null;P.path=null;snapCam=true;hud();salvar();
  anotar('Cheguei. A chave abre a porta da minha própria casa.');album('chegada');FILA164.pausa=performance.now()+2600;
  toastLongo(`${S.nomeFazenda}. Um cômodo só, mas é seu. Abra o baú velho no canto.`,()=>MAP.interior&&!S.flags.bauAberto)};
/* ---------- "Novo jogo" depois de apagar: direto pra história ---------- */
{let novo=false;try{novo=!!sessionStorage.getItem('or_novo164');sessionStorage.removeItem('or_novo164')}catch(e){}
 if(novo){const _m=menu31;menu31=function(){const eu=this,a=arguments,normal=()=>{const f=$('splash31f');if(f)f.style.display='none';_m.apply(eu,a)};T31.modo='menu';document.body.classList.add('abre164');
  carrega163('quarto').then(ok=>{if(!ok||!C163.ok){document.body.classList.remove('abre164');normal();return}const el=$('tela31');el.classList.add('c163');el.classList.remove('hide');el.insertBefore(C163.cv,el.firstChild);$('t31logo').style.opacity=0;$('t31fade').style.opacity=1;C163.vivo=true;T31.toque=true;cine31(T31.fim);setTimeout(tiraSplash31,950)}).catch(()=>{document.body.classList.remove('abre164');normal()})}}}
/* ---------- teclado nas telas do começo ---------- */
{const alvo=e=>e.target&&e.target.matches&&e.target.matches('#mVisual.v163 input,#esc163 input')&&matchMedia('(pointer:coarse)').matches;
 document.addEventListener('focusin',e=>{if(alvo(e))document.body.classList.add('tec164')});
 document.addEventListener('focusout',e=>{if(alvo(e))setTimeout(()=>{const a=document.activeElement;if(!a||!a.matches('#mVisual.v163 input,#esc163 input'))document.body.classList.remove('tec164')},260)});
 document.addEventListener('keydown',e=>{if(e.key==='Enter'&&alvo(e))e.target.blur()})}
