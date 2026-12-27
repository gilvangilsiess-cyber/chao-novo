/* ================= ORIENTAÇÃO NO MAPA (73) =================
   Na aba Aqui, o painel mostra a saída mais próxima e quantos passos faltam até ela.
   Quem se perde sabe pra onde ir sem adivinhar. Atualiza enquanto você anda. */
(()=>{const _ia=infoAqui32;
  const proxima73=()=>{const tx=Math.round(S.px/TS),ty=Math.round((S.py-6)/TS);let best=null;
    for(const e of SAIDAS32()){if(e.m!==MAP)continue;const d=Math.abs(e.x-tx)+Math.abs(e.y-ty);if(!best||d<best.d)best={e,d}}
    return best};
  let ultimo73='';
  setInterval(()=>{if(!MAP||MAP.interior||MAP.mina)return;const box=document.getElementById('mp32i');if(!box||document.getElementById('mMapa32').classList.contains('hide'))return;
    if(MP32.aba!=='aqui')return;const p=proxima73();if(!p)return;const k=p.e.nome+p.d;if(k===ultimo73)return;ultimo73=k;
    let el=document.getElementById('nav73');if(!el){el=document.createElement('div');el.id='nav73';box.appendChild(el)}
    const tx=Math.round(S.px/TS),ty=Math.round((S.py-6)/TS);
    const seta=(dx,dy)=>Math.abs(dx)>Math.abs(dy)?(dx>0?'→':'←'):(dy>0?'↓':'↑');
    const lugares=((MAP===S?BUILD:MAP.build)||[]).filter(b=>b.w&&!b.id.startsWith('placa')).map(b=>{const dx=b.x+Math.floor(b.w/2)-tx,dy=b.y+Math.floor(b.h/2)-ty;return{nome:NOME32[b.id]||b.nome||'',d:Math.abs(dx)+Math.abs(dy),s:seta(dx,dy)}}).filter(l=>l.nome).sort((a,b)=>a.d-b.d).slice(0,6);
    const lista=lugares.map(l=>`<li>${l.s} <b>${TC72(l.nome)}</b> · ${l.d} ${TC72('passos')}</li>`).join('');
    el.innerHTML=`<div class="como"><b>${TC72('Saída mais perto:')}</b> ${p.e.seta} ${TC72(p.e.nome)} · ${p.d} ${TC72(p.d===1?'passo':'passos')}</div>${lista?`<div class="como"><b>${TC72('Perto de você:')}</b><ul style="margin:4px 0 0;padding-left:18px">${lista}</ul></div>`:''}`},300);
  infoAqui32=function(){ultimo73='';return _ia.apply(this,arguments)};
})();
