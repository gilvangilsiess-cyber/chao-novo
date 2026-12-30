/* ===== v156 · TOQUE 175: o boneco nunca mais fica preso =====
   Se o celular "esquece" de avisar que um dedo saiu da tela (aviso do sistema, tela que apagou, gesto de voltar), o jogo achava que ele
   continuava ali e ignorava todo toque novo. O primeiro dedo de um toque novo agora sempre zera o que sobrou do anterior. */
{const zera=()=>{DEDOS.clear();if(PINCA){PINCA=null}if(GUIA.id!=null)guiaFim();if(jid!=null){jid=null;knob.style.transform=''}jv={x:0,y:0};CVHOLD=null};
addEventListener('pointerdown',e=>{if(e.isPrimary&&(DEDOS.size||PINCA||GUIA.id!=null||jid!=null))zera()},true);
addEventListener('touchend',e=>{if(e.touches&&!e.touches.length)setTimeout(()=>{if(DEDOS.size||GUIA.id!=null)zera()},120)},{passive:true,capture:true});
addEventListener('touchcancel',e=>{if(!e.touches||!e.touches.length)zera()},{passive:true,capture:true});
addEventListener('blur',zera);addEventListener('pagehide',zera);document.addEventListener('visibilitychange',()=>{if(document.hidden)zera()});
/* rede de segurança: "ocupado" sem nada acontecendo por 6 segundos solta o boneco */
let T0=0;setInterval(()=>{try{const travado=busy>0&&!P.desmaio&&!CENA&&!paused()&&!(P.swingItem&&performance.now()-P.swing<3000)&&!P.fish;if(!travado){T0=0;return}if(!T0){T0=performance.now();return}if(performance.now()-T0>6000){T0=0;busy=0;P.come44=null}}catch(e){}},500);
window.__t175={zera}}
