/* ====== PESCA 109: a mordida precisa ser vista e dar tempo de reagir ====== */
{const st=document.createElement('style');st.textContent=`#puxa109{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom) + 96px);transform:translateX(-50%);z-index:55;display:none;
min-width:190px;padding:14px 26px;border-radius:40px;border:3px solid #fff3c4;background:#d8452e;color:#fff;font:800 22px/1 inherit;text-shadow:0 2px 0 rgba(0,0,0,.45);box-shadow:0 0 0 3px #5a1c10,0 8px 22px rgba(0,0,0,.55);touch-action:none;animation:pux109 .45s ease-in-out infinite alternate}
@keyframes pux109{from{transform:translateX(-50%) scale(1)}to{transform:translateX(-50%) scale(1.1)}}`;document.head.appendChild(st)}
document.body.insertAdjacentHTML('beforeend','<button id="puxa109" type="button">🎣 PUXA!</button>');
$('puxa109').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();$('puxa109').style.display='none';if(P.fish)puxar()});
{const _u=update;update=function(dt){_u.apply(this,arguments);const f=P.fish;if(f&&f.st==='bite'&&!f.b109){f.b109=1;f.end+=850}
  const on=!!(f&&f.st==='bite'&&!paused()),b=$('puxa109');if((b.style.display==='block')!==on)b.style.display=on?'block':'none'}}
