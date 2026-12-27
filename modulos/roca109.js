/* ====== ROÇA 109: no sítio, um resumo do que a plantação precisa agora ====== */
{const st=document.createElement('style');st.textContent=`#roca109{position:fixed;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top) + 40px);z-index:14;display:none;pointer-events:none;white-space:nowrap;padding:2px 12px;border-radius:11px;background:rgba(20,14,8,.78);border:1px solid #e0b05099;color:#fff3d6;font:700 12px Fira,sans-serif}
body:has(.modal:not(.hide)) #roca109,body:has(.modal:not(.hide)) #notif,body:has(#area56.on) #roca109{display:none!important}body:has(#roca109[style*="block"]) #toast{margin-top:20px}`;document.head.appendChild(st)}
document.body.insertAdjacentHTML('beforeend','<div id="roca109"></div>');
setInterval(()=>{const el=$('roca109');let t='';if(S&&MAP===S&&!paused()){let seca=0,pronta=0;for(const i in S.crops){const c=S.crops[i],C=c&&CROPS[c.tipo];if(!C||c.morta)continue;if(c.idade>=C.dias)pronta++;else if(!S.wet[i]&&!S.chuva)seca++}
  const en=LANG==='en',p=[];if(seca)p.push('💧 '+seca+(en?' to water':' pra regar'));if(pronta)p.push('🧺 '+pronta+(en?' to harvest':' pra colher'));t=p.join('  ·  ')}
  if(el.textContent!==t)el.textContent=t;el.style.display=t?'block':'none'},600);
