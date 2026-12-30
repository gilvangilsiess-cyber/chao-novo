/* ================= HUD 68: interface mais enxuta =================
   O Gilvan achou a placa do relógio/ouro, a prateleira de botões (Mapa, Caderno...), o objetivo,
   o botão de ação e as barras de vida/energia grandes demais. A barra de ferramentas fica como está.
   · Placa: relógio e ouro numa linha só, sem espaço vazio, ~30% menor.
   · Prateleira de botões ~40% menor (é a que mais tapava a tela).
   · Objetivo do topo em letra menor.
   · Botão de ação e barras de vida/energia um pouco menores. */
document.head.insertAdjacentHTML('beforeend',`<style id="hud68">
html body #hud #placa65{zoom:.7;flex-direction:row!important;align-items:center!important;gap:6px!important;width:max-content!important;min-width:0!important;padding:3px 6px 3px 3px!important}
html body #hud #placa65 #clock.panel{border-bottom:0!important;border-right:2px solid var(--madE)!important;padding:1px 6px 1px 1px!important;width:max-content!important;min-width:0!important;max-width:none!important;flex:0 0 auto!important;transform:none!important;zoom:.76}
html body #hud #placa65 #money.panel{margin:0!important;align-self:center!important}
html body #hud #right{zoom:.88}
@media (max-width:700px){html body #hud #right{zoom:.78}}
html body #obj56>div{font-size:inherit!important}
html body #obj56{font-size:10.5px!important;padding:3px 9px 3px 7px!important;border-width:1.5px!important;border-radius:11px!important;gap:4px!important;max-width:min(38vw,320px)!important}
html body #obj56 img,html body #obj56 canvas{max-width:14px;max-height:14px}
html body #act{transform:scale(.8);transform-origin:70% 70%}
html body #hud #right #vida44,html body #hud #right #energy{zoom:.92}
</style>`);
