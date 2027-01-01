/* ================= v115 · MEDIDOR DE TRAVADAS: grava 30 s no próprio celular e mostra um resumo ================= */
let MED115=null;
function medir115(){if(MED115)return;
  const M=MED115={ult:0,q:[],js:0,up:[],dr:[],gl:[],trav:0,fortes:0,doJogo:0,tela:[],tl:0,longas:0};
  const u0=update,d0=drawWorld,g0=R3&&R3.draw,R=R3;
  update=function(){const a=performance.now();u0.apply(this,arguments);const t=performance.now()-a;M.up.push(t);M.js+=t};
  if(g0)R.draw=function(){const a=performance.now();g0.apply(this,arguments);M.gl.push(performance.now()-a)};
  drawWorld=function(now){const a=performance.now();d0.apply(this,arguments);const t=performance.now()-a;M.dr.push(t);M.js+=t;
    if(M.ult&&now-M.ult<1000){const d=now-M.ult;M.q.push(d);if(d>25){M.trav++;if(M.js>12)M.doJogo++}if(d>50)M.fortes++}M.ult=now;M.js=0};
  let po=null;try{po=new PerformanceObserver(l=>{M.longas+=l.getEntries().length});po.observe({entryTypes:['longtask']})}catch(e){}
  let vivo=true;const vs=t=>{if(!vivo)return;if(M.tl)M.tela.push(t-M.tl);M.tl=t;requestAnimationFrame(vs)};requestAnimationFrame(vs);
  const tag=document.createElement('div');tag.style.cssText='position:fixed;left:50%;top:64px;transform:translateX(-50%);z-index:99;background:#c0392b;color:#fff;font:700 13px system-ui;padding:4px 12px;border-radius:99px;pointer-events:none';document.body.appendChild(tag);
  let s=30;const tic=()=>{tag.textContent='Medindo: ande pelo jogo · '+s+'s';if(s--<=0){fim();return}setTimeout(tic,1000)};
  const fim=()=>{vivo=false;update=u0;drawWorld=d0;if(g0)R.draw=g0;if(po)po.disconnect();tag.remove();MED115=null;
    const med=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0,pct=(a,p)=>a.length?[...a].sort((x,y)=>x-y)[Math.min(a.length-1,a.length*p|0)]:0,f=v=>v.toFixed(1);
    let gpu='?';try{const gl=R.gl,x=gl.getExtension('WEBGL_debug_renderer_info');gpu=x?gl.getParameter(x.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER)}catch(e){}
    const linhas=['Versão 164 · '+(S.mapa||'?')+' · '+Object.keys(S.crops||{}).length+' plantas',
      'Tela: '+Math.round(1000/(pct(M.tela,.5)||16.7))+' Hz · jogo: '+Math.round(1000/(med(M.q)||16.7))+' quadros/s',
      'Travadas: '+M.trav+' (fortes: '+M.fortes+', do jogo: '+M.doJogo+') em '+M.q.length+' quadros',
      'Quadro: 95% '+f(pct(M.q,.95))+' ms · pior '+f(pct(M.q,1))+' ms',
      'Lógica: '+f(med(M.up))+' / pior '+f(pct(M.up,1))+' ms',
      'Desenho: '+f(med(M.dr))+' / pior '+f(pct(M.dr,1))+' ms',
      'Envio à placa: '+f(med(M.gl))+' / pior '+f(pct(M.gl,1))+' ms',
      'Tarefas longas: '+M.longas+' · nível '+QLV+(K186<1?' ('+Math.round(K186*100)+'%)':'')+' · cena '+Math.round(SW)+'×'+Math.round(SHh)+' · tela '+cv.width+'×'+cv.height,
      String(gpu).slice(0,60)];
    nota('Resultado da medição','<p style="font-size:14px;line-height:1.5">'+linhas.join('<br>')+'</p><p class="muted">Tire um print desta tela e mande.</p>','Medidor')};
  tic()}
{const h=$('teste114');if(h){h.insertAdjacentHTML('afterend','<button class="btn go" id="med115" style="width:100%;margin:0 0 10px">Medir travadas (30 segundos)</button>');$('med115').addEventListener('click',()=>{fechar('mHelp');medir115()})}}
