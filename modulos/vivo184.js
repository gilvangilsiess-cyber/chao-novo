/* ===== v157 · VIVO 184: plantações e móveis pintados à mão; bonecos, bichos e o resto dos móveis com o acabamento novo ===== */
{const IM={},CV={},T=n=>'icones/mundo/'+n+'.webp',MV='cama_velha cama_casal cama_rosa cama_lia cama_simples cama_dossel mesa mesa_toalha mesa_doces cadeira estante prateleira potes_ervas rolos_tecido despensa armario cristaleira balcao recepcao sofa poltrona banco_igreja banco_espera tapete_retalho tapete_listrado tapete_persa lareira geladeira piano banheira aparador bancada mesa_prof lousa_grande armario_rem caixas toras escada_p'.split(' ');
const pega=(n,f)=>{const i=new Image();i.onload=()=>{IM[n]=i;f&&f()};i.src=T(n)};
/* ---------- plantações ---------- */
for(const k in CROPS)pega('r_'+k);const PL={};
const _p=planta33;planta33=planta49=function(tipo,st,v){const i=IM['r_'+tipo];if(!i)return _p.apply(this,arguments);const q=v===1?1:0,k=tipo+st+q;if(PL[k])return PL[k];const c=document.createElement('canvas');c.width=120;c.height=208;const g=c.getContext('2d');g.imageSmoothingEnabled=false;if(q){g.translate(120,0);g.scale(-1,1)}g.drawImage(i,st*60,0,60,104,0,0,120,208);FEITO162.add(c);return PL[k]=c};
/* ---------- móveis ---------- */
for(const n of MV)pega('m_'+n);const movel=n=>{if(CV[n])return CV[n];const i=IM['m_'+n];if(!i)return null;const c=document.createElement('canvas');c.width=i.width*2;c.height=i.height*2;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(i,0,0,c.width,c.height);c.r183=1;return CV[n]=c};
const icone=id=>{if(!ART['ic_'+id])return;delete ART['ic_'+id];delete ICON[id];try{iconeMovel(id)}catch(e){}};
function troca(){if(!S||!ART.ready)return;let vez=8;const aqui=MAP&&MAP.interior&&MAP.mov?MAP.mov.map(m=>m.id).filter(id=>MOV[id]):[];for(const id of[...aqui,...MV,...Object.keys(MOV)]){if(!MOV[id])continue;if(vez<=0)return;const giro=id.includes('~'),s=SPRM[id];if(s&&s.r183)continue;if(!giro&&MV.includes(id)){const c=movel(id);if(c){SPRM[id]=c;icone(id);vez--;for(const k in SPRM)if(k.startsWith(id+'~')){delete SPRM[k];try{__d170.garante(k)}catch(e){}}}continue}
    if(!s&&!giro){try{sprMov(id)}catch(e){continue}}const a=SPRM[id];if(!a||!a.width||/^tv168/.test(id))continue;const c=refina183(a,'movel');c.r183=1;SPRM[id]=c;vez--;if(!giro){icone(id);for(const k in SPRM)if(k.startsWith(id+'~')&&!(SPRM[k]||{}).r183){delete SPRM[k];try{__d170.garante(k)}catch(e){}}}}
  bichos()}
/* ---------- bichos ---------- */
const BI=/^(pet_|vc_|capivara|gralha|tucano|gaivota|carang|aranha|visagem|quati|chick)/;function bichos(){let vez=8;for(const k in ART){const a=ART[k];if(vez<=0)return;if(!BI.test(k)||!a||!a.getContext||a.r183)continue;const c=refina183(a,'bicho');c.r183=1;ART[k]=c;vez--}
  try{for(const L of GSPR)for(let j=0;j<L.length;j++)if(L[j]&&L[j].getContext&&!L[j].r183){const c=refina183(L[j],'bicho');c.r183=1;L[j]=c}}catch(e){}}
setInterval(()=>{try{troca()}catch(e){}},260);
/* ---------- gente: vale para todo morador e para qualquer cabelo, roupa e chapéu da sua personagem ---------- */
const G0=gente161;let VEZ=3,QD=0;const gente=im=>{if(!im||!im.width||im.r183)return im;const b=G0(im);if(b.r183)return b;if(b.q183)return b.q183;const n=performance.now();if(n-QD>14){QD=n;VEZ=3}if(VEZ<=0)return b;VEZ--;const c=refina183(b,'gente');c.r183=1;if(b!==im||b.width!==96)b.q183=c;else b.q183=c;return c};
gente161=gente;window.gente184=im=>{VEZ=Math.max(VEZ,1);return gente(im)};const _e=quadroEu;quadroEu=function(){return gente(_e.apply(this,arguments))};const _n=quadroNpc;quadroNpc=function(){const r=_n.apply(this,arguments);if(r&&r.img)r.img=gente(r.img);return r};
/* ---------- coreto da praça ---------- */
{const C={};for(const l of[0,1]){const i=new Image();i.onload=()=>{const c=document.createElement('canvas');c.width=i.width*2;c.height=i.height*2;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(i,0,0,c.width,c.height);c.fx=4;c.fy=10;c.novo180=1;C[l]=c;FEITO162.add(c)};i.src='icones/mundo/o_coreto'+l+'.webp'}let N=null;setInterval(()=>{try{const l=S.min>=1080||S.min<330?1:0;let c=C[l];if(!c)return;if(S.est===3){N=N||{};if(!N[l]){const n=document.createElement('canvas');n.width=c.width;n.height=c.height;n.getContext('2d').drawImage(c,0,0);n.fx=4;n.fy=10;n.novo180=1;__k178.neve(n,'coreto',.44);FEITO162.add(n);N[l]=n}c=N[l]}SPR_CORETO=c}catch(e){}},1000)}
window.__v184={IM,CV,PL,troca}}
