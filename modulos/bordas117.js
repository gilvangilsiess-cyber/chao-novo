/* ================= v117: PASSAGEM FÁCIL ENTRE MAPAS + ESCRITURA NUMA TELA SÓ ================= */
/* A troca de mapa acontece alguns blocos ANTES da borda (nada fica escondido atrás da barra ou do topo),
   só quando o personagem anda na direção da saída. Na chegada ele aparece um pouco mais pra dentro. */
const MARG117={u:3.5,d:4,l:3,r:3};
function saidas117(){return[
  [S,'r',6,10,()=>irPara('vila')],[VILA,'l',6,11,()=>irPara('fazenda')],
  [S,'d',10,14,()=>irPara('mata')],[MATA,'u',9,16,()=>irPara('fazenda_sul')],
  [VILA,'d',14,21,()=>irPara('litoral')],[LIT,'u',14,21,()=>irPara('vila_sul')],
  [VILA,'r',14,20,()=>irPara('serra')],[SERRA,'l',33,40,()=>irPara('vila_leste')],
  [S,'u',32,35,()=>vai42(TRILHA,'trilha',6,TRH-3,'up')],[TRILHA,'d',4,10,()=>vai42(S,'fazenda',33,3,'down','De volta ao sítio, pelo portão do norte.')],
  [TRILHA,'r',4,10,()=>vai42(ALTO,'alto',3,11,'right','Alto da Serra, pela trilha velha.')],[ALTO,'l',8,14,()=>vai42(TRILHA,'trilha',TRW-3,6,'left')],
  [MATA,'d',22,29,()=>vai42(BREJO,'brejo',25,2,'down')],[BREJO,'u',22,29,()=>vai42(MATA,'mata',25,36,'up','A Mata.')],
  [BREJO,'r',20,26,()=>vai42(LIT,'litoral',3,20,'right','Rio e Praia.')],[LIT,'l',17,25,()=>vai42(BREJO,'brejo',BRW-3,22,'left')],
  [ALTO,'d',17,24,()=>irPara('alto_desce')]]}
const dist117=l=>l==='l'?S.px/TS:l==='r'?(MAP.W||MW)-S.px/TS:l==='u'?S.py/TS:(MAP.H||MH)-S.py/TS; /* cada mapa tem o seu tamanho */
const faixa117=l=>l==='l'||l==='r'?Math.floor((S.py-3)/TS):Math.floor(S.px/TS);
const IDA117={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]},DIR117={up:'u',down:'d',left:'l',right:'r'},OPO117={u:'d',d:'u',l:'r',r:'l'};
let T117=0,M117=null;
/* chegou colado numa borda, olhando pra dentro: dá uns passos pra ficar bem à vista */
function chegada117(){const lado=OPO117[DIR117[S.dir]];if(!lado||!saidas117().some(e=>e[0]===MAP&&e[1]===lado))return;
  const [vx,vy]=IDA117[lado];let n=0;while(dist117(lado)<MARG117[lado]+.5&&n++<80){const x=S.px-vx,y=S.py-vy;if(colide(x,y))break;S.px=x;S.py=y}if(n)snapCam=true}
{const _u=update;update=function(dt){const M0=MAP,x0=S.px,y0=S.py;_u.apply(this,arguments);try{
  if(MAP!==M117){const primeiro=!M117;M117=MAP;if(!primeiro&&!MAP.interior&&!MAP.mina)chegada117();return}
  if(MAP!==M0||(paused&&paused())||busy>0)return;const dx=S.px-x0,dy=S.py-y0;if(Math.abs(dx)+Math.abs(dy)<.05||Math.abs(dx)+Math.abs(dy)>12)return;
  const now=performance.now();if(now<T117||now<VIA42)return;
  if(MAP.interior){if(dy>0&&dy>=Math.abs(dx)){const[a,b]=ptile();if(MAP.g[idx(a,b+1)]==='e'){T117=now+1200;sair()}}return}
  if(MAP.mina||P.act)return; /* indo fazer uma tarefa tocada: não troca de mapa */
  for(const[M,lado,a,b,ir]of saidas117()){if(M!==MAP)continue;const[vx,vy]=IDA117[lado],vai=dx*vx+dy*vy,lad=Math.abs(dx*vy)+Math.abs(dy*vx);
    if(vai<=.05||vai<lad*.6||dist117(lado)>MARG117[lado])continue;const f=faixa117(lado);if(f<a||f>b)continue;T117=now+1200;ir();return}}catch(e){console.error(e)}}}

/* ---------- escritura: tudo numa tela, sem rolar e sem o teclado na frente ---------- */
{const desc=()=>{const t=$('tipos58');if(!t)return;let d=$('desc117');if(!d){d=document.createElement('div');d.id='desc117';t.querySelector('.ls58').after(d)}const s=t.querySelector('.tp58.on span');d.textContent=s?s.textContent:''};
 const _m=montaEsc58;montaEsc58=function(){const r=_m.apply(this,arguments);try{desc();$('tipos58').addEventListener('click',()=>setTimeout(desc,0))}catch(e){}return r};
 let sai=0;const liga=(i,on)=>{const m=i.closest('#mNome,#mNome57');if(!m)return;clearTimeout(sai);if(on)m.classList.add('kb117');else sai=setTimeout(()=>m.classList.remove('kb117'),350)};
 const toque=()=>matchMedia('(pointer:coarse)').matches;
 document.addEventListener('focusin',e=>{if(e.target.matches&&e.target.matches('input')&&toque())liga(e.target,true)});
 document.addEventListener('focusout',e=>{if(e.target.matches&&e.target.matches('input'))liga(e.target,false)});
 const _pn=pedirNome;pedirNome=function(){$('mNome').classList.remove('kb117');return _pn.apply(this,arguments)}}
document.head.insertAdjacentHTML('beforeend',`<style>
html body #mNome.e31 .card.panel{max-width:min(96vw,860px)!important;width:min(96vw,860px)!important;max-height:97vh!important;overflow:auto!important;padding:9px 16px 12px!important;display:grid!important;grid-template-columns:1fr 190px;column-gap:12px;align-content:start}
html body #mNome.e31 .card.panel>*{grid-column:1/-1;min-width:0}
html body #mNome.e31 .card.panel>.x49{grid-column:auto}
html body #mNome.e31 h2::after{font-size:10px;margin-top:0}
html body #mNome.e31 p{font:400 12px/1.3 Georgia,serif!important;margin:4px 0 0!important;text-align:center}
html body #mNome.e31 #tipos58 .t58{display:none}
html body #mNome.e31 #tipos58 .ls58{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:7px;overflow:visible;padding:7px 3px 0}
html body #mNome.e31 #tipos58 .tp58{gap:1px;padding:5px;min-width:0;align-items:center;text-align:center}
html body #mNome.e31 #tipos58 .tp58 img{height:clamp(56px,22vh,120px);object-fit:contain;border:0;background:#1c3a18}
html body #mNome.e31 #tipos58 .tp58 b{font-size:12px;line-height:1.15}
html body #mNome.e31 #tipos58 .tp58 i{font-size:10px;line-height:1.15}
html body #mNome.e31 #tipos58 .tp58 span{display:none}
#desc117{font-size:11.5px;line-height:1.25;color:#5a4030;text-align:center;min-height:29px;display:flex;align-items:center;justify-content:center;margin-top:5px}
html body #mNome.e31 input{grid-column:1!important;grid-row:5;margin:0!important;padding:7px!important;align-self:center}
html body #mNome.e31 #nomeOk{grid-column:2!important;grid-row:5;margin:0!important;align-self:center;width:100%}
html body #mNome.e31 canvas.ass31{grid-column:1!important;grid-row:5;justify-self:end;align-self:end;margin:0 6px 0 0!important;pointer-events:none;width:190px;height:36px}
html body #mNome.e31 .lbl31{display:none}
html body #mNome.e31 .selo31{bottom:auto;top:6px;right:54px;width:50px;height:50px;font-size:6px}
html body #mNome.kb117,html body #mNome57.kb117{align-items:flex-start!important;justify-content:center!important;padding-top:6px!important}
html body #mNome.kb117 .card.panel{margin-top:0!important}
html body #mNome.kb117 #tipos58,html body #mNome.kb117 p,html body #mNome.kb117 h2::after,html body #mNome.kb117 .selo31{display:none!important}
html body #mNome57.kb117 .card.panel{margin-top:0!important;max-height:45vh!important;overflow:auto!important}
</style>`);
