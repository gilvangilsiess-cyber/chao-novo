/* ================= ATAQUE AUTOMÁTICO NA MINA (72) =================
   Ao entrar na mina, uma pergunta aparece: ataque sozinho ou não. Escolhida a opção, o botão recua pro canto,
   discreto, e pode ser ligado e desligado a qualquer hora. Ligado, a arma na mão ataca quem chegar perto.
   O estilingue fica de fora (precisa de pedra e de mira). */
(()=>{const css=`#a72{position:fixed;right:10px;top:62px;z-index:60;font:700 12px "Fira",sans-serif;display:flex;flex-direction:column;align-items:flex-end;gap:6px}
#a72 button{border:1px solid rgba(255,240,210,.28);background:rgba(20,14,8,.62);color:#fff6e0;border-radius:9px;padding:5px 9px;opacity:.78;font:inherit}
#a72 .card{background:rgba(30,20,10,.94);border:1px solid #f6c65a;border-radius:12px;padding:10px 12px;color:#fff6e0;text-align:center;max-width:240px;box-shadow:0 6px 18px rgba(0,0,0,.4)}
#a72 .card b{display:block;margin-bottom:8px;font-size:14px;color:#ffe6b0}
#a72 .card button{opacity:1;padding:8px 16px;margin:0 4px;background:rgba(246,198,90,.18);border-color:#f6c65a}`;
  document.head.insertAdjacentHTML('beforeend','<style>'+css+'</style>');
  document.body.insertAdjacentHTML('beforeend','<div id="a72"></div>');
  const box=()=>document.getElementById('a72');
  const render=()=>{const b=box();if(!b)return;
    if(!(MAP&&MAP.mina)){b.innerHTML='';return}
    if(S.a72ask72){b.innerHTML='<div class="card"><b>Atacar sozinho na mina?</b><button data-a="sim">Sim</button><button data-a="nao">Não</button></div>';return}
    b.innerHTML=`<button data-a="troca">⚔ Automático: ${S.auto72?'ligado':'desligado'}</button>`};
  box().addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const a=t.dataset.a;
    if(a==='sim'){S.auto72=true;S.a72ask72=false}
    else if(a==='nao'){S.auto72=false;S.a72ask72=false}
    else if(a==='troca'){S.auto72=!S.auto72}
    render()});
  const perto72=()=>{const it=S.inv[S.sel];if(!it)return null;const A=ARMAS[it.id];if(!A||A.tiro)return null;
    if(!MAP.mobs||!MAP.mobs.length)return null;const cx=S.px+8,cy=S.py+10,alc=(A.alc||13)+14;
    return MAP.mobs.some(m=>Math.hypot(m.x-cx,m.y-cy)<alc)?it.id:null};
  let estava=false;
  setInterval(()=>{const na=!!(MAP&&MAP.mina);
    if(na!==estava){estava=na;if(na)S.a72ask72=true;render()}
    if(!na)return;
    if(S.auto72&&!S.a72ask72&&busy<=0){const id=perto72();if(id)atacar(id)}},200)})();
