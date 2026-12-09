/* ================= VISUAL 47: um armário pra cada um (menino e menina), penteados de verdade, criação com abas e miniaturas ================= */
const PENT47={menino:['curto','arrepiado','cacheado','cabeludo','rabicho'],menina:['solto','comprido','chanel','rabo','trancas','chiquinha','cacheado','coque']};
const ROSTO47={menino:['nada','sardas','barba','bigode','cicatriz'],menina:['nada','bochechas','sardas','pinta']};
const PRESO47=new Set(['chanel','rabo','trancas','chiquinha','coque']);
Object.assign(NOMES_OP.penteado,{arrepiado:'Arrepiado',cabeludo:'Cabeludo',rabicho:'Rabicho',solto:'Solto',chanel:'Chanel'});
Object.assign(NOMES_OP.rosto,{barba:'Barba rala',bigode:'Bigode',cicatriz:'Cicatriz'});
NOMES_OP.flor={vermelha:'Vermelha',rosa:'Rosa',azul:'Azul',preta:'Preta',amarela:'Amarela',verde:'Verde',branca:'Branca'};
const FLOR_BASE47=['#7a1a3a','#b02a5a','#e04a7a','#f47aa0','#ffb0c8'];
const FLOR47={rosa:FLOR_BASE47,vermelha:['#5a1010','#8a1c1c','#c02a2a','#e85a4a','#ff9a8a'],azul:['#14285a','#1e3e88','#3a6ac0','#62a0e0','#9ccaf6'],amarela:['#7a5a10','#b08a20','#e8c040','#f8dc70','#fff2b0'],
  branca:['#8a8a96','#b8b8c4','#dcdce4','#eeeef4','#ffffff'],verde:['#163e1e','#2a6a2a','#4a9a40','#76c07a','#b0e8a0'],preta:['#121018','#221e2c','#3a3448','#544c66','#7a7090']};
const padrao47=e=>e==='menina'?{penteado:'solto',rosto:'nada',fita:'rosa'}:{penteado:'curto',rosto:'nada',fita:'vermelha'};
function v47(v){v=Object.assign({},VIS46PAD,v||{});const e=v.estilo==='menina'?'menina':'menino',p=padrao47(e);
  if(!PENT47[e].includes(v.penteado))v.penteado=p.penteado;if(!ROSTO47[e].includes(v.rosto))v.rosto=p.rosto;
  const cores=e==='menina'?FLOR47:FITA46;if(!v.fita||!cores[v.fita])v.fita=p.fita;return v}

/* ---------- paleta completa ---------- */
function pares47(v,id){const pares=[[VIS.cabelo.castanho,VIS.cabelo[v.cabelo]||VIS.cabelo.castanho],[VIS.pele.clara,VIS.pele[v.pele]||VIS.pele.clara],[CHAPEU_BASE46,CHAPEU46[v.chapeu]||CHAPEU_BASE46]];
  if(v.estilo==='menina')pares.push([FLOR_BASE47,FLOR47[v.fita]||FLOR_BASE47]);else pares.push([FITA_BASE46.menino,FITA46[v.fita]||FITA_BASE46.menino]);
  if(id){const q=RP41[id].pal;pares.push([VIS.roupa.vermelha,[tom41(q.shirt,.45),tom41(q.shirt,.72),q.shirt,tom41(q.shirt,1.28),tom41(q.shirt,1.5)]]);pares.push([CALCA41,[tom41(q.pants,1.2),q.pants,tom41(q.pants,.6)]]);pares.push([BOTA41,[tom41(q.boot,1.4),tom41(q.boot,1.15),q.boot,tom41(q.boot,.6),tom41(q.boot,.32)]])}
  else{pares.push([VIS.roupa.vermelha,VIS.roupa[v.roupa]||VIS.roupa.vermelha]);pares.push([CALCA41,CALCA46[v.calca]||CALCA41]);pares.push([BOTA41,BOTA46[v.bota]||BOTA41])}return pares}
const roupaId47=()=>{const r=S.r40;return r&&r.eq&&r.eq.roupa&&r.tem&&r.tem[r.eq.roupa]?r.eq.roupa:null};
function quadro47(v,k,id){const e=v.estilo==='menina'?'menina':'menino',base=EU_BASE[e]&&Object.keys(EU_BASE[e]).length?EU_BASE[e]:EU_BASE.menino;if(!base[k])return null;
  const mapa=mapaDe(pares47(v,id)),cv=trocaPaleta(base[k],mapa);try{pinta47(cv,k,v,()=>EU_BASE.menino&&EU_BASE.menino[k]?trocaPaleta(EU_BASE.menino[k],mapa):null)}catch(x){}return cv}
aplicaRoupa41=function(forca){const id=roupaId47();if(id===ROUPA41_CUR&&!forca)return;ROUPA41_CUR=id;
  try{const v=v47(S.visual||visualPadrao()),e=v.estilo==='menina'?'menina':'menino',base=EU_BASE[e]&&Object.keys(EU_BASE[e]).length?EU_BASE[e]:EU_BASE.menino;if(!base||!Object.keys(base).length)return;
    for(const k in base){const cv=quadro47(v,k,id);if(cv)ART['eu_'+k]=cv}for(const k in ICON)if(k.startsWith('eu'))delete ICON[k]}catch(x){console.error(x)}};

/* ---------- pintura ---------- */
function pinta47(cv,chave,v,doador){const est=v.penteado,ro=v.rosto,menina=v.estilo==='menina';
  const dir=chave.split('_')[0],g=cv.getContext('2d'),a=ancora46(cv),H=VIS.cabelo[v.cabelo]||VIS.cabelo.castanho,esp=dir==='left';
  const side=dir==='left'||dir==='right',fr=dir==='down',cos=dir==='up';const D=H[0],M=H[1],B=H[2],L=H[3],X=H[4];
  const c=(x,y,cor,w,h)=>{g.fillStyle=cor;const XX=esp?(23-x-(w||1)+1):x;g.fillRect((XX+a.dx)*4,(y+a.dy)*4,(w||1)*4,(h||1)*4)};
  const f=(x,y,cor,w,h,al)=>{g.globalAlpha=al==null?1:al;g.fillStyle=cor;const XX=esp?(96-(x+(w||2))):x;g.fillRect(XX+a.dx*4,y+a.dy*4,w||2,h||2);g.globalAlpha=1};
  const atras=fn=>{g.save();g.globalCompositeOperation='destination-over';fn();g.restore()};
  /* menina com cabelo preso: tira o cabelo solto de baixo e põe a blusa do menino no lugar */
  if(menina&&PRESO47.has(est)){const W=cv.width,Hh=cv.height,img=g.getImageData(0,0,W,Hh),d=img.data,cores=new Set(H.map(h=>h.toLowerCase()));
    const corte=(est==='chanel'?80:(cos?72:68))+a.dy*4,dn=doador&&doador(),dd=dn?dn.getContext('2d').getImageData(0,0,W,Hh).data:null;
    for(let y=corte;y<Hh;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4;if(d[i+3]<20)continue;const hx='#'+[d[i],d[i+1],d[i+2]].map(n=>n.toString(16).padStart(2,'0')).join('');if(!cores.has(hx))continue;
      if(fr&&x>=26+a.dx*4&&x<=70+a.dx*4&&y<84+a.dy*4)continue;
      if(dd&&dd[i+3]>20){d[i]=dd[i];d[i+1]=dd[i+1];d[i+2]=dd[i+2];d[i+3]=dd[i+3]}else d[i+3]=0}
    if(dd)for(let y=corte;y<Math.min(Hh,104+a.dy*4);y++)for(let x=0;x<W;x++){const i=(y*W+x)*4;if(d[i+3]<20||dd[i+3]>20)continue;const lum=(d[i]*3+d[i+1]*5+d[i+2]*2)/10;if(lum<70)d[i+3]=0}
    g.putImageData(img,0,0)}
  /* rosto */
  if(fr||side){const cx=side?1:0;
    if(ro==='bochechas'){if(fr){f(28,74,'#ff7a8e',8,4,.5);f(60,74,'#ff7a8e',8,4,.5)}else f(68,74,'#ff7a8e',8,4,.5)}
    if(ro==='sardas'){for(const[x,y]of fr?[[30,72],[34,74],[31,76],[62,72],[58,74],[63,76]]:[[68,72],[72,74],[69,76]])f(x,y,'#a8583a',2,2,.9)}
    if(ro==='pinta')f(fr?62:72,80,'#3a1a10',2,2);
    if(ro==='barba'){g.globalAlpha=.55;const pts=fr?[[28,78],[30,80],[32,82],[36,84],[40,84],[44,86],[48,86],[52,84],[56,84],[60,82],[62,80],[64,78],[46,82],[50,82]]:[[66,80],[70,82],[74,84],[78,84],[80,82],[60,78]];for(const[x,y]of pts)f(x,y,D,2,2,.55);g.globalAlpha=1}
    if(ro==='bigode'){if(fr){f(40,76,M,16,2);f(38,78,D,4,2);f(54,78,D,4,2);f(42,76,L,4,1)}else{f(70,76,M,10,2);f(78,78,D,3,2)}}
    if(ro==='cicatriz'){const p=fr?[[58,62],[60,64],[62,66],[64,68],[66,70],[68,72]]:[[66,62],[68,64],[70,66],[72,68],[74,70]];for(const[x,y]of p)f(x,y,'#8a2a2a',2,2);for(const[x,y]of fr?[[59,66],[63,70]]:[[67,66],[71,70]])f(x,y,'#e8c8b8',4,1)}}
  /* cabelo: manchas com contorno, sombra e brilho (grade de 4px, igual ao boneco) */
  const mir=sp=>sp.map(([y,x0,x1])=>[y,23-x1,23-x0]);
  const massa=(sp,o)=>{o=o||{};const by=new Map(sp.map(s=>[s[0],s]));const ys=sp.map(s=>s[0]),y0=Math.min(...ys),y1=Math.max(...ys);
    const pinta=()=>{for(const[y,x0,x1]of sp){c(x0,y,M,x1-x0+1,1);const t=(y-y0)/Math.max(1,y1-y0);
      if(x1-x0>=2&&t<.7)c(x0+1+((y%3)===0?1:0),y,t<.35?L:B,1,1);if(x1-x0>=4&&t<.5&&o.brilho!==false)c(Math.round((x0+x1)/2),y,t<.25?X:L,1,1);
      if(o.contorno!==false){c(x0,y,D,1,1);c(x1,y,D,1,1);const ab=by.get(y+1);if(!ab){c(x0,y,D,x1-x0+1,1)}else{if(ab[1]>x0)c(x0,y,D,ab[1]-x0,1);if(ab[2]<x1)c(ab[2]+1,y,D,x1-ab[2],1)}}}};
    if(o.atras)atras(pinta);else pinta()};
  const cachos=(pts,o)=>{for(const[x,y]of pts){const p=()=>{c(x,y,M,2,2);c(x,y,L,1,1);c(x+1,y+1,D,1,1);c(x+1,y,B,1,1)};if(o&&o.atras)atras(p);else p()}};
  const laco=(x,y)=>{const F=FLOR47[v.fita]||FLOR_BASE47;c(x-1,y,F[2],1,1);c(x+1,y,F[2],1,1);c(x,y,F[1],1,1);c(x-1,y+1,F[1],1,1);c(x+1,y+1,F[1],1,1)};
  if(!menina){
    if(est==='arrepiado'){if(fr){const L1=[[13,4,5],[14,3,5],[15,4,5],[16,5,5]];massa(L1);massa(mir(L1));for(const x of[7,10,13,16])c(x,14,M,1,1);c(10,14,L,1,1)}
      else if(cos){massa([[17,5,18],[18,5,18],[19,6,17]]);for(const x of[5,8,11,14,17])c(x,20,M,1,1);for(const x of[6,9,12,15])c(x,20,D,1,1)}
      else{massa([[13,4,6],[14,3,6],[15,2,5],[16,3,5],[17,3,5],[18,2,4],[19,3,4]])}}
    if(est==='cacheado'){if(fr){const A=[[13,4,6],[14,3,6],[15,3,6],[16,3,5],[17,3,5],[18,4,5]];massa(A);massa(mir(A));cachos([[3,14],[4,16],[19,14],[18,16]])}
      else if(cos){massa([[13,4,19],[14,4,19],[15,4,19],[16,4,19],[17,4,19],[18,5,18],[19,6,17]]);cachos([[6,14],[10,13],[14,14],[17,15],[8,17],[13,17]])}
      else{massa([[13,3,8],[14,2,8],[15,2,7],[16,2,7],[17,3,7],[18,3,6]]);cachos([[3,14],[2,16],[4,17]])}}
    if(est==='cabeludo'){if(fr){const A=[[13,4,6],[14,3,6],[15,3,6],[16,3,5],[17,3,5],[18,3,5],[19,3,5],[20,4,5],[21,4,4]];massa(A);massa(mir(A));massa([[14,6,17],[15,6,17],[16,6,17],[17,6,17],[18,6,17],[19,6,17],[20,6,17]],{atras:true,brilho:false})}
      else if(cos){massa([[13,4,19],[14,4,19],[15,4,19],[16,4,19],[17,4,19],[18,4,19],[19,4,19],[20,5,18],[21,5,8],[21,10,13],[21,15,18]])}
      else{massa([[13,3,9],[14,2,9],[15,2,8],[16,2,8],[17,2,8],[18,2,8],[19,3,7],[20,3,6],[21,4,5]])}}
    if(est==='rabicho'){if(cos){massa([[19,10,13],[20,10,13],[21,11,12],[22,11,12]]);c(10,19,'#3a2a1a',4,1)}else if(side){massa([[15,4,7],[16,3,7],[17,3,6],[18,3,5],[19,3,5],[20,4,5]]);c(6,15,'#3a2a1a',1,2)}}
  }else{
    if(est==='comprido'){if(fr){const A=[[19,3,6],[20,3,6],[21,3,6],[22,3,5],[23,4,5],[24,4,4]];massa(A);massa(mir(A));massa([[20,6,17],[21,6,17],[22,6,17],[23,6,17]],{atras:true,brilho:false})}
      else if(cos){massa([[21,4,19],[22,4,19],[23,4,19],[24,5,18],[25,5,8],[25,11,12],[25,15,18],[26,6,7],[26,16,17]])}
      else{massa([[20,2,8],[21,2,8],[22,2,7],[23,3,7],[24,3,6],[25,4,5]])}}
    if(est==='chanel'){if(fr){const A=[[17,4,6],[18,4,6],[19,5,6]];massa(A);massa(mir(A))}else if(cos){massa([[17,4,19],[18,4,19],[19,5,18]])}else massa([[17,3,8],[18,3,8],[19,4,7]])}
    if(est==='rabo'){if(cos){massa([[16,9,14],[17,9,14],[18,9,14],[19,10,13],[20,10,13],[21,10,13],[22,10,12],[23,11,12],[24,11,11]]);laco(11,15)}
      else if(side){massa([[15,4,7],[16,3,7],[17,3,6],[18,2,6],[19,2,5],[20,2,5],[21,3,5],[22,3,4],[23,3,3]]);laco(6,14)}else massa([[15,18,20],[16,18,20],[17,19,20]],{atras:true})}
    if(est==='trancas'){const tr=(x,y)=>{for(let k=0;k<4;k++){const yy=y+k*2;massa([[yy,x,x+1],[yy+1,x,x+1]]);c(x+(k%2),yy,L,1,1)}laco(x+1,y+8);c(x,y+9,M,2,1);c(x,y+10,D,2,1)};if(fr){tr(3,17);tr(19,17)}else if(cos){tr(6,17);tr(16,17)}else{massa([[15,4,7],[16,4,7]]);tr(4,17)}}
    if(est==='chiquinha'){const bun=(x,y)=>{massa([[y,x+1,x+2],[y+1,x,x+3],[y+2,x,x+3],[y+3,x,x+3],[y+4,x+1,x+2]])};if(fr){bun(0,14);bun(20,14);laco(4,14);laco(19,14)}else if(cos){bun(1,14);bun(19,14);laco(5,14);laco(18,14)}else{massa([[15,4,6],[16,4,6]]);bun(2,14);laco(6,14)}}
    if(est==='cacheado'){if(fr){const A=[[13,2,6],[14,1,6],[15,1,6],[16,1,6],[17,1,6],[18,1,6],[19,1,6],[20,2,6],[21,2,5],[22,3,4]];massa(A);massa(mir(A));cachos([[1,14],[2,16],[1,18],[2,20],[20,14],[19,16],[20,18],[19,20]])}
      else if(cos){massa([[13,3,20],[14,2,21],[15,2,21],[16,2,21],[17,2,21],[18,2,21],[19,2,21],[20,2,21],[21,3,20],[22,4,19],[23,5,7],[23,10,13],[23,16,18]]);cachos([[4,14],[8,13],[12,14],[16,13],[19,15],[5,18],[10,17],[15,18],[7,21],[13,21],[18,20]])}
      else{massa([[13,1,8],[14,0,8],[15,0,8],[16,0,7],[17,0,7],[18,0,7],[19,0,6],[20,1,6],[21,1,5],[22,2,4]]);cachos([[1,14],[0,16],[2,18],[1,20],[4,15]])}}
    if(est==='coque'){if(cos){massa([[15,9,14],[16,8,15],[17,8,15],[18,8,15],[19,9,14]]);laco(11,14)}else if(side){massa([[14,3,6],[15,2,7],[16,2,7],[17,3,6]]);laco(5,13)}}
  }}
pintaPenteado46=(cv,k,v)=>pinta47(cv,k,v,null);

/* ---------- tela de criação com abas e miniaturas ---------- */
let ABA47='corpo';const THUMB47={};
function thumb47(v,prop,val){const key=[v.estilo,v.cabelo,v.pele,v.chapeu,v.fita,v.roupa,prop,val].join('|');if(THUMB47[key])return THUMB47[key];
  const vv=Object.assign({},v,{[prop]:val}),k=['rabo','coque','rabicho','comprido'].includes(val)&&prop==='penteado'?(val==='comprido'?'down_parado0':'right_parado0'):'down_parado0';
  const cv=quadro47(vv,k,null);if(!cv)return'';const o=document.createElement('canvas');o.width=o.height=64;const g=o.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(cv,8,16,80,80,0,0,64,64);return THUMB47[key]=o.toDataURL()}
const ABAS47=[['corpo','Corpo'],['cabelo','Cabelo'],['roupa','Roupa'],['chapeu','Chapéu']];
function cores47(g,lista,cor,atual){return`<div class="sw47">${lista.map(k=>`<button class="vchip sw ${atual===k?'on':''}" data-g="${g}" data-v="${k}" title="${(NOMES_OP[g]||{})[k]||k}"><i style="background:${cor(k)}"></i></button>`).join('')}</div>`}
function fotos47(g,lista,v){return`<div class="ft47">${lista.map(k=>`<button class="vchip ft ${v[g]===k?'on':''}" data-g="${g}" data-v="${k}"><img src="${thumb47(v,g,k)}" alt=""><span>${(NOMES_OP[g]||{})[k]||k}</span></button>`).join('')}</div>`}
montarVisual=function(){VIS_TMP=v47(VIS_TMP);const v=VIS_TMP,e=v.estilo==='menina'?'menina':'menino',ela=e==='menina';
  let h=`<div class="ab47">${ABAS47.map(([k,t])=>`<button class="vchip ab ${ABA47===k?'on':''}" data-g="__aba" data-v="${k}">${t}</button>`).join('')}<button class="vchip v46r" data-g="__rand" data-v="1">🎲 Sortear</button></div><div class="pn47">`;
  if(ABA47==='corpo'){h+=`<div class="vrow"><b>Quem é você</b><div>${['menino','menina'].map(k=>vchipH('estilo',k,v.estilo===k)).join('')}</div></div>`;
    h+=`<div class="vrow"><b>Pele</b>${cores47('pele',Object.keys(VIS.pele),k=>VIS.pele[k][3],v.pele)}</div>`;
    h+=`<div class="vrow"><b>Rosto</b>${fotos47('rosto',ROSTO47[e],v)}</div>`}
  if(ABA47==='cabelo'){h+=`<div class="vrow"><b>Penteado</b>${fotos47('penteado',PENT47[e],v)}</div>`;h+=`<div class="vrow"><b>Cor do cabelo</b>${cores47('cabelo',Object.keys(VIS.cabelo),k=>VIS.cabelo[k][2],v.cabelo)}</div>`}
  if(ABA47==='roupa'){h+=`<div class="vrow"><b>${ela?'Blusa':'Camisa'}</b>${cores47('roupa',Object.keys(VIS.roupa),k=>VIS.roupa[k][2],v.roupa)}</div>`;
    h+=`<div class="vrow"><b>${ela?'Saia':'Calça'}</b>${cores47('calca',Object.keys(CALCA46),k=>CALCA46[k][1],v.calca)}</div>`;
    h+=`<div class="vrow"><b>${ela?'Sapatos':'Botas'}</b>${cores47('bota',Object.keys(BOTA46),k=>BOTA46[k][2],v.bota)}</div>`;
    if(roupaId47())h+=`<small class="v46d">Você está usando uma roupa especial do Status. Tire ela lá pra ver estas cores.</small>`}
  if(ABA47==='chapeu'){h+=`<div class="vrow"><b>Chapéu</b>${cores47('chapeu',Object.keys(CHAPEU46),k=>CHAPEU46[k][2],v.chapeu)}</div>`;
    h+=ela?`<div class="vrow"><b>Flor do chapéu</b>${cores47('fita',Object.keys(FLOR47),k=>FLOR47[k][2],v.fita)}</div>`:`<div class="vrow"><b>Fita do chapéu</b>${cores47('fita',Object.keys(FITA46),k=>FITA46[k][2],v.fita)}</div>`}
  h+='</div>';
  if(PET_TMP){const p=PET_TMP;NOMES_OP.ptipo={cao:'Cachorro',gato:'Gato'};NOMES_OP.pcor={caramelo:'Caramelo',chocolate:'Chocolate',pretinho:'Pretinho',laranja:'Laranja',cinza:'Cinza'};
    h+=`<div class="vrow pet47"><b>Seu bichinho</b><div>${['cao','gato'].map(k=>vchipH('ptipo',k,p.tipo===k)).join('')}</div>${cores47('pcor',Object.keys(PET_COR[p.tipo]).filter(k=>k!=='base'),k=>(PET_COR[p.tipo][k]||PET_COR[p.tipo].base)[2],p.cor)}
      <input id="petNome" maxlength="14" placeholder="${p.tipo==='cao'?'Caramelo':'Mingau'}" value="${p.nome}" autocomplete="off"></div>`}
  const sc=$('visOps').scrollTop;$('visOps').innerHTML=h;$('visOps').scrollTop=sc;aplicarVisual(VIS_TMP)};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#visOps .vchip');if(!b)return;e.stopImmediatePropagation();const g=b.dataset.g,val=b.dataset.v;sfx('tap');
  if(PET_TMP){const n=$('petNome');if(n)PET_TMP.nome=n.value}
  if(g==='__aba'){ABA47=val;montarVisual();$('visOps').scrollTop=0;return}
  if(g==='__rand'){const pick=a=>a[Math.floor(Math.random()*a.length)],e2=VIS_TMP.estilo==='menina'?'menina':'menino';
    Object.assign(VIS_TMP,{penteado:pick(PENT47[e2]),rosto:Math.random()<.5?'nada':pick(ROSTO47[e2]),cabelo:pick(Object.keys(VIS.cabelo).filter(k=>Math.random()<.6||['castanho','preto','loiro','ruivo'].includes(k))),pele:pick(Object.keys(VIS.pele)),
      roupa:pick(Object.keys(VIS.roupa)),calca:pick(Object.keys(CALCA46)),bota:pick(Object.keys(BOTA46)),chapeu:pick(Object.keys(CHAPEU46)),fita:pick(Object.keys(e2==='menina'?FLOR47:FITA46))});montarVisual();return}
  if(g==='estilo'){if(VIS_TMP.estilo!==val){VIS_TMP.estilo=val;const p=padrao47(val);Object.assign(VIS_TMP,{penteado:p.penteado,rosto:p.rosto,fita:p.fita})}montarVisual();return}
  if(g==='ptipo'){PET_TMP.tipo=val;PET_TMP.cor=val==='cao'?'caramelo':'laranja';montarVisual();return}
  if(g==='pcor'){PET_TMP.cor=val;montarVisual();return}
  VIS_TMP[g]=val;montarVisual()},true);
document.head.insertAdjacentHTML('beforeend',`<style>
.ab47{display:flex;gap:6px;flex-wrap:wrap;position:sticky;top:0;z-index:2;padding:2px 0 8px;background:inherit}
.ab47 .ab{padding:7px 14px;font-weight:800}.ab47 .ab.on{background:linear-gradient(180deg,#ffd86a,#e8a830);color:#3a2208}
.ab47 .v46r{margin-left:auto}
#mVisual .card,#mVisual .panel{background-clip:padding-box}
.sw47{display:flex;flex-wrap:wrap;gap:7px}.vchip.sw{width:34px;height:34px;padding:0;border-radius:50%;display:grid;place-items:center}
.vchip.sw i{width:24px;height:24px;border-radius:50%;margin:0;box-shadow:inset 0 -3px 0 rgba(0,0,0,.25),0 0 0 1px rgba(0,0,0,.35)}
.vchip.sw.on{box-shadow:0 0 0 3px #ffd23a}
.ft47{display:grid;grid-template-columns:repeat(auto-fill,minmax(74px,1fr));gap:6px}
.vchip.ft{display:flex;flex-direction:column;align-items:center;gap:2px;padding:4px 3px 5px;border-radius:12px;height:auto}
.vchip.ft img{width:56px;height:56px;image-rendering:pixelated;border-radius:8px;background:radial-gradient(circle at 50% 40%,#5a7a4a,#2a3a24)}
.vchip.ft span{font-size:11px;line-height:1.1;text-align:center}
.vchip.ft.on{box-shadow:0 0 0 3px #ffd23a}
.pet47 input{margin-top:6px}
</style>`);
{const _av=abrirVisual;abrirVisual=function(){ABA47='corpo';return _av.apply(this,arguments)}}
{const _vo=$('visOk');_vo&&_vo.addEventListener('click',()=>{try{S.visual=v47(S.visual)}catch(e){}},true)}
