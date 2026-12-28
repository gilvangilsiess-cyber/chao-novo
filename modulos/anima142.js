/* ================= v142 · ITEM PRONTO: ele salta, brilha e solta vapor =================
   Só CSS (a placa de vídeo faz o movimento): não mexe no FPS do jogo, some sozinho e não bloqueia toque. */
{const st=document.createElement('style');st.textContent=`
#festa142{position:fixed;inset:0;z-index:400;pointer-events:none;display:flex;flex-direction:column;align-items:center;justify-content:center;animation:f142fim 1.9s ease forwards}
#festa142 .f{position:relative;width:148px;height:148px;display:flex;align-items:center;justify-content:center}
#festa142 .raios{position:absolute;inset:-26px;border-radius:50%;background:repeating-conic-gradient(rgba(255,214,110,.55) 0 11deg,transparent 11deg 30deg);-webkit-mask:radial-gradient(circle,#000 30%,transparent 70%);mask:radial-gradient(circle,#000 30%,transparent 70%);animation:f142gira 3s linear infinite}
#festa142 .halo{position:absolute;inset:14px;border-radius:50%;background:radial-gradient(circle,rgba(255,240,190,.95),rgba(240,170,60,.5) 55%,transparent 72%)}
#festa142 img{position:relative;width:112px;height:112px;image-rendering:pixelated;animation:f142pula .75s cubic-bezier(.3,1.5,.5,1) both;filter:drop-shadow(0 6px 4px rgba(0,0,0,.45))}
#festa142 i{position:absolute;left:50%;top:50%;width:10px;height:10px;margin:-5px;background:#fff3b0;clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%);animation:f142solta .9s ease-out .18s both}
#festa142 .txt{margin-top:4px;text-align:center;background:rgba(22,14,8,.9);border:2px solid #f0b94a;border-radius:14px;padding:6px 18px;animation:f142sobe .5s ease .15s both}
#festa142 b{display:block;font:400 19px "Serra",serif;color:#ffd27a}#festa142 small{font:600 12px "Fira",sans-serif;color:#eef1e8}
@keyframes f142pula{0%{transform:translateY(34px) scale(.2)}55%{transform:translateY(-14px) scale(1.18,1.08)}75%{transform:translateY(3px) scale(1.06,.9)}100%{transform:none}}
@keyframes f142gira{to{transform:rotate(360deg)}}
@keyframes f142solta{0%{transform:translate(0,0) scale(.3);opacity:0}20%{opacity:1}100%{transform:translate(var(--x),var(--y)) scale(1.3) rotate(90deg);opacity:0}}
@keyframes f142sobe{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes f142fim{0%,82%{opacity:1}100%{opacity:0}}
@media (max-height:420px){#festa142 .f{width:120px;height:120px}#festa142 img{width:92px;height:92px}}`;document.head.appendChild(st)}
let FESTA142=0;
function festa142(id,sub,q){const I=ITEMS[id];if(!I)return;const v=document.getElementById('festa142');if(v)v.remove();clearTimeout(FESTA142);
  const d=document.createElement('div');d.id='festa142';
  let est='';for(let k=0;k<12;k++){const a=k/12*6.283,r=62+(k%3)*16;est+=`<i style="--x:${Math.round(Math.cos(a)*r)}px;--y:${Math.round(Math.sin(a)*r)}px;animation-delay:${.15+(k%4)*.07}s"></i>`}
  d.innerHTML=`<div class="f"><div class="raios"></div><div class="halo"></div><img src="${iconURL(id)}" alt="">${est}</div><div class="txt"><b></b><small></small></div>`;
  d.querySelector('b').textContent=(q>1?q+'× ':'')+I.nome;d.querySelector('small').textContent=sub||'Pronto!';
  document.body.appendChild(d);FESTA142=setTimeout(()=>d.remove(),1950)}
if(window.I18N&&I18N.en)Object.assign(I18N.en,{'Feito por você!':'Made by you!','Receita nova!':'New recipe!','Pronto!':I18N.en['Pronto!']||'Ready!'});
/* cozinhar */
{const _s=servir;servir=function(k,usa){const antes=contar(k),novo=!conhece(k),r=_s.apply(this,arguments);try{if(contar(k)>antes){const p=document.getElementById('panRev');if(p)p.remove();const P=PRATOS[k];festa142(k,(novo?'Receita nova!':'Pronto!')+(P.ef?' · '+EF[P.ef].n:''),1)}}catch(e){console.warn('festa',e)}return r}}
/* fabricar: vale pra um toque só e pra "fazer vários" (mostra uma vez, com o total) */
{let espera=null;const corpo=document.getElementById('dBody');if(corpo)corpo.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button[data-r],button[data-r5]');if(!b||b.disabled)return;
  const R=RECEITAS[+(b.dataset.r5!==undefined?b.dataset.r5:b.dataset.r)];if(!R)return;
  if(espera&&espera.id===R.id)return;const ref=espera={id:R.id,antes:contar(R.id)};
  setTimeout(()=>{if(espera===ref)espera=null;const n=contar(ref.id)-ref.antes;if(n>0)festa142(ref.id,'Feito por você!',n)},30)},true)}
