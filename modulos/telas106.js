/* ================= TELAS 106: nada por cima de nada ================= */
document.head.insertAdjacentHTML('beforeend',`<style>
body:has(.modal:not(.hide)) #obj56,body:has(.modal:not(.hide)) #area56{display:none!important}
.dup106{display:none!important}
#bag56,#bag56 small{color:#fff3d6!important;opacity:1!important}
#bag56 button:disabled{opacity:.75!important;color:#fff3d6!important}
#t31txt:not(:empty),#abT:not(:empty){background:linear-gradient(90deg,transparent,rgba(0,0,0,.72) 18%,rgba(0,0,0,.72) 82%,transparent)}
#digita106{position:fixed;left:50%;transform:translateX(-50%);z-index:200;box-sizing:border-box;width:min(520px,80vw);padding:9px 16px;border-radius:14px;background:#fff8e8;color:#3a2414;border:3px solid #e0b050;box-shadow:0 4px 14px #000a;font:700 18px/1.25 system-ui,sans-serif;text-align:center;pointer-events:none;white-space:nowrap;overflow:hidden}
#digita106 small{display:block;font-size:11px;opacity:.7}
#digita106 i{display:inline-block;width:2px;height:1.05em;background:#3a2414;vertical-align:text-bottom;margin-left:1px}
</style>`);
/* o X vermelho vale sozinho: esconde o "Fechar" repetido e não deixa o X ficar em cima da janela */
function arruma106(){for(const m of document.querySelectorAll('.modal:not(.hide)')){const x=m.querySelector(':scope>.x49');if(!x)continue;
  for(const b of m.querySelectorAll('button:not(.x49):not(.dup106)'))if(/^\s*(fechar|close|✕|×)\s*$/i.test(b.textContent))b.classList.add('dup106');
  const c=[...m.children].find(e=>e!==x&&e.tagName!=='CANVAS'&&e.offsetWidth>100);if(!c)continue;const rx=x.getBoundingClientRect(),rc=c.getBoundingClientRect();
  if(rc.right>rx.left-4&&rc.top<rx.bottom){const max=2*(rx.left-6)-innerWidth;if(max>260){c.style.setProperty('max-width',max+'px','important');c.style.setProperty('min-width','0','important')}}}}
setInterval(arruma106,200);
/* teclado aberto: o que se digita aparece numa faixa no alto, sempre visível */
{let alvo=null,digitou=false,cheia=innerHeight;const cx=document.createElement('div');cx.id='digita106';cx.style.display='none';document.body.appendChild(cx);
const mostra=()=>{cheia=Math.max(cheia,innerHeight);const h=window.visualViewport?visualViewport.height:innerHeight;if(!alvo||!(digitou||h<cheia*.75)){cx.style.display='none';return}const r=alvo.closest('#mNome,#esc163')?'Nome do sítio':alvo.id==='petNome'?'Nome do bichinho':'Seu nome';const t=window.T43?T43(r):r;
  cx.textContent='';const s=document.createElement('small');s.textContent=t;const v=document.createElement('span');v.textContent=alvo.value;cx.append(s,v,document.createElement('i'));
  cx.style.top=((window.visualViewport?visualViewport.offsetTop:0)+8)+'px';cx.style.display='block'};
const some=()=>{alvo=null;cx.style.display='none'};
document.addEventListener('focusin',e=>{const i=e.target;if(i.matches&&i.matches('input:not([type]),input[type=text]')&&matchMedia('(pointer:coarse)').matches){alvo=i;digitou=false;mostra()}});
addEventListener('resize',mostra);if(window.visualViewport)visualViewport.addEventListener('resize',mostra);
document.addEventListener('focusout',e=>{if(e.target===alvo)some()});
document.addEventListener('input',e=>{if(e.target===alvo){digitou=true;mostra()}});
document.addEventListener('keydown',e=>{if(alvo&&e.key==='Enter')alvo.blur()});
setInterval(()=>{if(alvo&&(!alvo.isConnected||!alvo.offsetParent))some()},300)}
/* Status: o título vem primeiro, os atalhos depois */
{const _r=render40;render40=function(){const r=_r.apply(this,arguments);try{const h=document.querySelector('#mSt40 h2');if(h&&h.previousElementSibling)h.parentNode.prepend(h)}catch(e){}return r}}
