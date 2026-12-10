/* ================= HUD 65: a tela de jogo em madeira =================
   · Placa de madeira no canto de cima: relógio (dia, estação, hora, tempo) e, logo abaixo, o dinheiro.
   · Barra de ferramentas embaixo, no meio, numa régua de tábuas com encaixes.
   · Botões de cima sobre uma prateleira de madeira. */
(function(){
  const hud=$('hud'),clock=$('clock'),money=$('money');if(!hud||!clock||!money)return;
  const placa=document.createElement('div');placa.id='placa65';hud.insertBefore(placa,hud.firstChild);placa.appendChild(clock);placa.appendChild(money);
})();
document.head.insertAdjacentHTML('beforeend',`<style id="hud65">
:root{--mad1:#8a5a32;--mad2:#6e4424;--mad3:#4e2e16;--madL:#b07a48;--madE:#22120a}
html body #hud #placa65{display:flex;flex-direction:column;align-items:stretch;gap:0;padding:4px 6px 4px 4px;border-radius:10px;
  background:repeating-linear-gradient(0deg,var(--mad2) 0 9px,var(--mad3) 9px 10px),var(--mad2);
  box-shadow:0 0 0 2px var(--madE),inset 0 2px 0 var(--madL),inset 0 -3px 0 var(--mad3),0 4px 0 2px rgba(0,0,0,.35);margin-left:4px!important}
html body #hud #placa65 #clock.panel{margin:0!important;padding:2px 4px 3px 2px!important;background:none!important;box-shadow:none!important;border:0!important;border-bottom:2px solid var(--madE)!important;border-radius:0!important}
html body #hud #placa65 #money.panel{margin:3px 0 0!important;padding:2px 8px 1px 4px!important;align-self:flex-end;background:linear-gradient(#2a170b,#3a2210)!important;border-radius:6px!important;box-shadow:inset 0 1px 0 #000a,0 1px 0 var(--madL)!important;height:auto!important}
html body #hud #placa65 #money #mval{color:#ffd95a;text-shadow:0 1px 0 #000;font-size:15px}
html body #hud #right{background:repeating-linear-gradient(90deg,var(--mad1) 0 26px,var(--mad2) 26px 27px);border-radius:10px;padding:3px 5px!important;
  box-shadow:0 0 0 2px var(--madE),inset 0 2px 0 var(--madL),inset 0 -3px 0 var(--mad3),0 4px 0 2px rgba(0,0,0,.35)}
html body #hud #clock{margin-left:0!important}
html body div#bar.panel{left:50%!important;top:auto!important;bottom:max(5px,env(safe-area-inset-bottom))!important;transform:translateX(-50%)!important;flex-direction:row!important;
  z-index:8!important;gap:3px!important;padding:5px 6px!important;border-radius:10px!important;--s3:38px;
  background:repeating-linear-gradient(90deg,var(--mad1) 0 30px,var(--mad2) 30px 31px),var(--mad1)!important;
  box-shadow:0 0 0 2px var(--madE),inset 0 2px 0 var(--madL),inset 0 -3px 0 var(--mad3),0 4px 0 2px rgba(0,0,0,.35)!important;border:0!important}
html body div#bar.panel .slot,html body div#bar.panel #bagBtn{background:radial-gradient(circle at 50% 40%,#5a3a20,#3a2210 80%)!important;border:2px solid var(--madE)!important;border-radius:6px!important;box-shadow:inset 0 2px 2px #0008,0 1px 0 var(--madL)!important}
html body div#bar.panel .slot.on{border-color:#ffd95a!important;box-shadow:0 0 0 1px #7a4a08,0 0 8px rgba(255,217,90,.7),inset 0 2px 2px #0006!important;background:radial-gradient(circle at 50% 40%,#8a5a2a,#5a3618 80%)!important}
html body div#bar.panel .slot i{font-size:9px!important;right:-2px!important;bottom:-2px!important}
html body #hint{bottom:62px!important}
@media (max-height:360px){html body div#bar.panel{--s3:34px}}
</style>`);
