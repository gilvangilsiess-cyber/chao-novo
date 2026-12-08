/* ================= i18n43: idiomas =================
   O jogo foi escrito em português. A tradução acontece na hora de mostrar: todo texto que vai pra tela (HTML, canvas,
   confirmações) passa por T(), que procura a frase no dicionário do idioma escolhido. Frases com partes variáveis
   ("Colher {0} plantas") viram moldes. Um idioma só aparece na escolha com bandeira quando está 100% traduzido. */
const LANGS43=[['pt','Português','br'],['en','English','us'],['es','Español','es'],['zh','中文','cn'],['ja','日本語','jp'],['ko','한국어','kr'],['de','Deutsch','de'],['fr','Français','fr'],['ru','Русский','ru']];
const I18N=window.I18N||{};
const PRONTOS43=['pt'].concat(Object.keys(I18N).filter(k=>I18N[k]&&I18N[k].__pronto));
let LANG=(()=>{try{const l=localStorage.getItem('cn_lang');return l&&PRONTOS43.includes(l)?l:'pt'}catch(e){return'pt'}})();
let DIC43=null,MOL43=null,CACHE43=new Map(),VAL43=null;
function prepara43(){DIC43=null;MOL43=null;CACHE43=new Map();if(LANG==='pt')return;const D=I18N[LANG];if(!D)return;DIC43=new Map();const mol=[];
  for(const k in D){if(k==='__pronto')continue;const v=D[k];if(/\{\w+\}/.test(k)){const partes=k.split(/(\{\w+\})/),nomes=[];let re='^';
      for(const p of partes){const m=/^\{(\w+)\}$/.exec(p);if(m){nomes.push(m[1]);re+='([\\s\\S]+?)'}else re+=p.replace(/[.*+?^$()|[\]\\]/g,'\\$&')}
      const lit=partes.filter(p=>!/^\{\w+\}$/.test(p)).join('');if(lit.trim().length<1)continue;
      mol.push({re:new RegExp(re+'$'),nomes,v,lit:lit.length,ini:/^\{/.test(k)?'':k.slice(0,3)})}else DIC43.set(k,v)}
  mol.sort((a,b)=>b.lit-a.lit);MOL43={por:new Map(),livres:[]};for(const m of mol){if(m.ini){(MOL43.por.get(m.ini)||MOL43.por.set(m.ini,[]).get(m.ini)).push(m)}else MOL43.livres.push(m)}}
function T(s,fundo){if(LANG==='pt'||!DIC43||typeof s!=='string')return s;const c=CACHE43.get(s);if(c!==undefined)return c;
  const ini=s.match(/^\s*/)[0],fim=s.match(/\s*$/)[0],t=s.trim();let r=null;
  if(!t||!/[A-Za-zÀ-ú]/.test(t))r=s;else{const d=DIC43.get(t);if(d!==undefined)r=ini+d+fim;
    else if(/^["“”·:—→←↑↓♪📖🎂\s]/u.test(t)&&/[A-Za-zÀ-ú]/.test(t.replace(/^["“”·:—→←↑↓♪📖🎂\s]+/u,''))&&(fundo||0)<8){const p=t.match(/^["“”·:—→←↑↓♪📖🎂\s]+/u)[0],q=t.slice(p.length),q2=q.replace(/["“”]+$/,''),fq=q.slice(q2.length),tr=T43ok(q2,(fundo||0)+1);if(tr!==null)r=ini+p+tr+fq+fim}
    if(r===null&&d===undefined&&(fundo||0)<8){const lista=(MOL43.por.get(t.slice(0,3))||[]).concat(MOL43.livres);
      for(const m of lista){const mm=m.re.exec(t);if(!mm)continue;if(m.lit<6&&mm.slice(1).some(g=>/\s\S+\s/.test(g.trim())&&!DIC43.has(g.trim())&&!/,/.test(g)))continue;let v=m.v,ok=1;for(let i=0;i<m.nomes.length&&ok;i++){const g=mm[i+1],tr=T43ok(g,(fundo||0)+1);if(tr===null)ok=0;else v=v.split('{'+m.nomes[i]+'}').join(tr)}if(!ok)continue;r=ini+v+fim;break}}}
  if(r===null){r=s;if(window.FALTA43)FALTA43.F=1}if(window.FALTA43&&!fundo){if(FALTA43.F&&!(VAL43||(VAL43=new Set(Object.values(I18N[LANG])))).has(t))FALTA43.add(t);FALTA43.F=0}if(CACHE43.size>20000)CACHE43.clear();CACHE43.set(s,r);return r}
function T43ok(g,f){const t=g.trim();if(!t||!/[A-Za-zÀ-ú]/.test(t))return g;if(DIC43.has(t))return T(g,f);if(f>=8)return null;const ff=window.FALTA43,F0=ff&&ff.F;const c=CACHE43.get(g);if(c!==undefined)return c===g&&!VAL43ok(t)?null:c;
  const sv=window.FALTA43;window.FALTA43={add(){},F:0};let r;try{r=T(g,f)}finally{const bad=window.FALTA43.F;window.FALTA43=sv;if(bad){CACHE43.delete(g);r=null}}return r}
function VAL43ok(t){return(VAL43||(VAL43=new Set(Object.values(I18N[LANG]||{})))).has(t)}
/* ---------- onde o texto aparece ---------- */
const VISTO43=new WeakMap(),PULA43=new Set(['tkT','t31txt']);window.T43=s=>LANG==='pt'?s:T(s);
function trNo43(n){if(n.nodeType===3){const p=n.parentNode;if(p&&(p.nodeName==='SCRIPT'||p.nodeName==='STYLE'||PULA43.has(p.id)))return;const v=n.nodeValue;if(VISTO43.get(n)===v)return;const t=T(v);VISTO43.set(n,t);if(t!==v)n.nodeValue=t;return}
  if(n.nodeType!==1)return;if(n.nodeName==='SCRIPT'||n.nodeName==='STYLE')return;
  for(const a of['placeholder','title','aria-label'])if(n.hasAttribute&&n.hasAttribute(a)){const v=n.getAttribute(a),t=T(v);if(t!==v)n.setAttribute(a,t)}
  if((n.nodeName==='INPUT'&&/^(button|submit)$/i.test(n.type))&&n.value){const t=T(n.value);if(t!==n.value)n.value=t}
  for(let c=n.firstChild;c;c=c.nextSibling)trNo43(c)}
let OBS43=null;
function liga43(){if(OBS43){OBS43.disconnect();OBS43=null}if(LANG==='pt')return;trNo43(document.body);document.title=T(document.title);
  OBS43=new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')trNo43(m.target);else if(m.type==='attributes')trNo43(m.target);else for(const n of m.addedNodes)trNo43(n)}});
  OBS43.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['placeholder','title','aria-label']})}
{const P=CanvasRenderingContext2D.prototype;for(const f of['fillText','strokeText','measureText']){const o=P[f];P[f]=function(t,...a){return o.call(this,LANG==='pt'?t:T(String(t)),...a)}}}
for(const f of['confirm','alert','prompt']){const o=window[f];window[f]=function(t,...a){return o.call(window,LANG==='pt'?t:T(String(t)),...a)}}
function mudaIdioma43(l){LANG=l;try{localStorage.setItem('cn_lang',l)}catch(e){}if(l==='pt'){location.reload();return}prepara43();liga43()}
/* ---------- bandeiras desenhadas (aparecem iguais em qualquer celular) ---------- */
function bandeira43(cod){const c=document.createElement('canvas');c.width=60;c.height=40;const g=c.getContext('2d'),R=(x,y,w,h,k)=>{g.fillStyle=k;g.fillRect(x,y,w,h)},
  est=(x,y,r,k,rot)=>{g.fillStyle=k;g.beginPath();for(let i=0;i<10;i++){const a=(rot||0)-Math.PI/2+i*Math.PI/5,rr=i%2?r*.42:r;g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}g.fill()};
  if(cod==='br'){R(0,0,60,40,'#1a9a3a');g.fillStyle='#f8d020';g.beginPath();g.moveTo(30,4);g.lineTo(56,20);g.lineTo(30,36);g.lineTo(4,20);g.fill();g.fillStyle='#1a3a8a';g.beginPath();g.arc(30,20,8.5,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=1.6;g.beginPath();g.arc(30,26,10,-2.6,-.55);g.stroke()}
  else if(cod==='us'){for(let i=0;i<13;i++)R(0,i*40/13,60,40/13+.3,i%2?'#fff':'#c8102e');R(0,0,26,21.5,'#2a3a7a');for(let y=0;y<5;y++)for(let x=0;x<6;x++)R(2+x*4+(y%2)*2,2+y*4,1.4,1.4,'#fff')}
  else if(cod==='es'){R(0,0,60,40,'#c60b1e');R(0,10,60,20,'#ffc400');R(12,15,6,10,'#a8381e')}
  else if(cod==='cn'){R(0,0,60,40,'#de2910');est(11,11,6,'#ffde00');for(const[x,y,a]of[[21,4,.6],[24,8,.2],[24,13,0],[21,17,.6]])est(x,y,2,'#ffde00',a)}
  else if(cod==='jp'){R(0,0,60,40,'#fff');g.fillStyle='#bc002d';g.beginPath();g.arc(30,20,11,0,7);g.fill();g.strokeStyle='#ddd';g.strokeRect(.5,.5,59,39)}
  else if(cod==='kr'){R(0,0,60,40,'#fff');g.fillStyle='#cd2e3a';g.beginPath();g.arc(30,20,9,Math.PI,0);g.fill();g.fillStyle='#0047a0';g.beginPath();g.arc(30,20,9,0,Math.PI);g.fill();
    g.fillStyle='#cd2e3a';g.beginPath();g.arc(25.5,20,4.5,0,7);g.fill();g.fillStyle='#0047a0';g.beginPath();g.arc(34.5,20,4.5,0,7);g.fill();
    for(const[x,y,a]of[[10,8,-.98],[50,8,.98],[10,32,.98],[50,32,-.98]]){g.save();g.translate(x,y);g.rotate(a);for(let k=-1;k<=1;k++)R(-5,k*2.6-.9,10,1.8,'#000');g.restore()}g.strokeStyle='#ddd';g.strokeRect(.5,.5,59,39)}
  else if(cod==='de'){R(0,0,60,14,'#000');R(0,13,60,14,'#dd0000');R(0,26,60,14,'#ffce00')}
  else if(cod==='fr'){R(0,0,20,40,'#0055a4');R(20,0,20,40,'#fff');R(40,0,20,40,'#ef4135')}
  else if(cod==='ru'){R(0,0,60,14,'#fff');R(0,13,60,14,'#0039a6');R(0,26,60,14,'#d52b1e');g.strokeStyle='#ddd';g.strokeRect(.5,.5,59,39)}
  return c.toDataURL()}
/* ---------- a tela de escolha, logo no início ---------- */
function escolha43(primeira){const ok=LANGS43.filter(l=>PRONTOS43.includes(l[0]));if(primeira&&ok.length<2)return;
  const old=document.getElementById('idioma43');if(old)old.remove();const d=document.createElement('div');d.id='idioma43';
  d.innerHTML=`<style>#idioma43{position:fixed;inset:0;z-index:99999;background:radial-gradient(ellipse at 50% 30%,#3a5a3a,#142014);display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:system-ui,sans-serif;color:#f6eed8}
    #idioma43 .gr{display:grid;grid-template-columns:repeat(${Math.min(ok.length,5)},minmax(84px,120px));gap:12px;margin-top:14px}
    #idioma43 button{background:rgba(255,255,255,.1);border:2px solid rgba(255,255,255,.18);border-radius:12px;padding:10px 6px;color:#f6eed8;font-size:15px;display:flex;flex-direction:column;align-items:center;gap:6px}
    #idioma43 button.on{border-color:#f4cc54;background:rgba(244,204,84,.18)}#idioma43 img{width:60px;height:40px;border-radius:3px;box-shadow:0 2px 6px rgba(0,0,0,.4)}#idioma43 .tt{font-size:20px;letter-spacing:.5px}</style>
    <div class="tt">🌐</div><div class="gr">${ok.map(([c,n,f])=>`<button data-l="${c}" class="${c===LANG?'on':''}"><img src="${bandeira43(f)}" alt="">${n}</button>`).join('')}</div>`;
  d.addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(!b)return;d.remove();try{localStorage.setItem('cn_lang_ok','1')}catch(x){}if(b.dataset.l!==LANG)mudaIdioma43(b.dataset.l)});
  document.body.appendChild(d)}
prepara43();if(LANG!=='pt')setTimeout(liga43,0);
try{if(!localStorage.getItem('cn_lang_ok'))setTimeout(()=>escolha43(true),50)}catch(e){}
/* botão Idioma nos Ajustes */
setTimeout(function b43(){if(PRONTOS43.length<2)return;const t=document.getElementById('ajTabs');if(!t){setTimeout(b43,800);return}if(document.getElementById('aj43'))return;const b=document.createElement('button');b.id='aj43';b.style.cssText='--c:#2e6a6a';b.textContent='Idioma';
  b.addEventListener('click',e=>{e.stopPropagation();e.preventDefault();escolha43(false)},true);t.appendChild(b)},700);
