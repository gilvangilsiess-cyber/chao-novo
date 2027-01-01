/* ===== v154 · CASA 165: cozinha com geladeira e despensa, baú obrigatório, primeiro cansaço, fôlego e pinça lisa ===== */
{const T=(pt,en)=>tx148(pt,en),tr=s=>t148(s),LUG165=12;
/* ---------- comidinhas do começo ---------- */
Object.assign(ITEMS,{marmita165:{nome:T('Marmita da vizinha','Neighbor\'s lunchbox'),venda:4,comida:60},suco165:{nome:T('Suco de uva','Grape juice'),venda:3,comida:25},broa165:{nome:T('Broa de fubá','Corn loaf'),venda:3,comida:35}});
Object.assign(DESC,{marmita165:T('Arroz, feijão e couve, ainda morninha. Alguém da vila deixou pra você.','Rice, beans and collards, still warm. Someone from the village left it for you.'),suco165:T('Garrafa gelada, uva da serra.','A cold bottle of hill grapes.'),broa165:T('Dura por fora, macia por dentro. Dura dias na despensa.','Hard outside, soft inside. Keeps for days in the pantry.')});
ART.ic_marmita165=pxa(32,32,(g,p)=>{p(4,13,24,14,'#7a8aa0');p(4,13,24,2,'#c4d0e0');p(4,24,24,3,'#4e5a6e');p(5,9,22,5,'#e8e2d0');p(6,8,8,4,'#fffaf0');p(8,7,3,2,'#ffffff');p(14,8,7,4,'#6a3a24');for(const x of[15,17,19])p(x,8,1,1,'#a8644a');p(21,8,6,4,'#4a9a3a');p(22,7,3,2,'#7ac85a');p(2,16,2,6,'#c8a040');p(28,16,2,6,'#c8a040');p(12,3,1,4,'#ffffff90');p(17,2,1,5,'#ffffff90');p(22,3,1,4,'#ffffff90')});
ART.ic_suco165=pxa(32,32,(g,p)=>{p(13,3,6,3,'#c8a040');p(13,6,6,6,'#b8a8d8');p(11,11,10,17,'#6a2a8a');p(11,11,3,17,'#9a5aba');p(18,11,3,17,'#4a1a6a');p(11,16,10,7,'#fff2d8');p(14,17,2,2,'#6a2a8a');p(17,17,2,2,'#6a2a8a');p(15,19,3,2,'#6a2a8a');p(12,12,1,14,'#d8b8f0')});
ART.ic_broa165=pxa(32,32,(g,p)=>{p(5,14,22,11,'#c8802e');p(7,11,18,4,'#e0a04a');p(9,9,14,3,'#f0c070');p(5,22,22,3,'#94561c');for(const[x,y]of[[10,12],[16,11],[21,13]]){p(x,y,1,6,'#a8621e');p(x+1,y,1,6,'#f8dc98')}p(8,15,3,1,'#fff0c0')});
/* ---------- os móveis, desenhados na mesma densidade da arte da casa (64 pontos por quadrado) ---------- */
const tela=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),R=(x,y,a,b,k)=>{g.fillStyle=k;g.fillRect(Math.round(x),Math.round(y),Math.round(a),Math.round(b))},
  rr=(x,y,w,h,r,k)=>{for(let j=0;j<h;j++){const d=j<r?r-j-.5:j>=h-r?j-(h-r)+.5:0,m=d>0?Math.round(r-Math.sqrt(Math.max(0,r*r-d*d))):0;R(x+m,y+j,w-2*m,1,k)}};fn(g,R,rr);return c};
function geladeiraArte(aberta){return tela(64,160,(g,R,rr)=>{const O='#1c2e2a',B='#7fc0ac',L='#b4e4d2',H='#e2fbf0',D='#5a9a88',DD='#3f7567',Cr='#e8eef2',Cm='#a8b4c0',Cd='#6a7684';
  /* cesto de vime com pano em cima */R(14,6,30,14,'#3a2210');R(16,8,26,11,'#a8743e');for(let x=16;x<42;x+=4)R(x,8+(x%8?0:3),2,8,'#c89858');R(16,8,26,2,'#d8ac6a');R(18,2,12,7,'#7a2018');R(19,3,10,5,'#d84a3a');R(21,3,2,5,'#f8e8d8');R(26,3,2,5,'#f8e8d8');R(31,3,8,6,'#3a2210');R(32,4,6,5,'#e0a04a');R(33,4,3,1,'#f8dc98');
  /* pés */R(8,152,10,7,O);R(46,152,10,7,O);R(9,152,8,4,Cd);R(47,152,8,4,Cd);
  /* corpo */rr(2,18,60,136,11,O);rr(4,20,56,132,9,B);
  R(4,30,3,112,L);R(7,26,2,120,H);R(53,28,4,118,D);R(57,30,3,114,DD);
  if(!aberta){
    /* freezer */rr(8,24,46,36,7,DD);rr(8,24,45,34,7,B);rr(10,26,41,29,5,L);rr(12,29,38,25,4,B);R(14,28,30,1,H);R(12,32,1,18,H);
    /* emblema cromado */rr(20,34,18,9,4,Cd);rr(20,33,18,8,4,Cr);R(23,36,12,1,Cd);R(24,38,8,1,Cm);
    /* porta de baixo */rr(8,63,46,85,7,DD);rr(8,63,45,83,7,B);rr(10,65,41,78,5,L);rr(12,68,38,74,4,B);R(14,67,30,1,H);R(12,72,1,62,H);
    for(let y=74;y<138;y+=1)if(y%3===0)R(44,y,5,1,'#74b4a0');
    /* puxadores */for(const[y,h]of[[42,12],[70,24]]){R(43,y+1,6,h+1,O);R(43,y,5,h,Cd);R(43,y,3,h,Cr);R(43,y,5,2,'#ffffff');R(43,y+h-2,5,2,Cm)}
    /* desenho de criança e ímãs */R(16,82,21,25,'#5a4a34');R(15,81,21,25,'#fff8e4');R(15,81,21,1,'#ffffff');R(18,97,15,1,'#5aa84a');R(18,98,15,5,'#8ad06a');R(21,90,8,7,'#e8a04a');R(20,88,10,2,'#c8402e');R(22,87,6,1,'#c8402e');R(24,93,2,4,'#6a3a1a');R(31,84,3,3,'#f8c830');R(23,79,5,5,'#8a1a14');R(23,78,5,5,'#e8483a');R(24,79,2,1,'#ffb0a0');
    R(17,114,8,10,'#3a5a8a');R(17,113,8,10,'#6aa0e0');R(18,114,2,2,'#c8e4ff');R(29,117,7,7,'#a8781a');R(29,116,7,7,'#f8d048');R(30,117,2,1,'#fff4c0');
    R(10,140,41,3,D)}
  else{/* aberta: luz fria e prateleiras cheias */rr(8,24,46,124,6,O);rr(10,26,42,120,4,'#dff4fa');R(10,30,42,3,'#ffffff');for(const y of[56,86,114]){R(10,y,42,3,'#8ab0c0');R(10,y,42,1,'#ffffff')}
    R(14,40,9,16,'#b8c8d8');R(15,38,7,3,'#4a7ac8');R(15,42,3,12,'#ffffff');R(26,44,12,12,'#6a2a8a');R(26,44,3,12,'#9a5aba');R(29,38,5,6,'#6a2a8a');R(41,47,8,9,'#f2d27a');R(41,47,8,2,'#fff0b0');
    R(13,74,16,12,'#7a8aa0');R(13,74,16,3,'#c4d0e0');R(15,71,12,3,'#ffffff');R(34,70,7,16,'#4a9a3a');R(34,69,7,3,'#e8e8e8');R(43,76,7,10,'#c8453a');
    for(const[x,k]of[[13,'#f0a050'],[21,'#f0a050'],[29,'#e84a3a'],[37,'#e84a3a']]){R(x,105,8,9,k);R(x+1,105,3,3,'#ffffff80')}R(12,124,38,18,'#a8d0dc');R(12,124,38,2,'#ffffff');for(let x=14;x<46;x+=8){R(x,128,7,12,x%16<8?'#5ab04a':'#e8782a')}}})}
function piaArte(){return tela(128,132,(g,R,rr)=>{const O='#2a1608',M='#8a5a32',L='#b07c48',D='#64401f',P='#b8b4ac',PL='#e0dcd4',PD='#8a867e';
  /* filtro de barro */rr(92,2,26,18,5,'#4a1c0c');rr(94,3,22,16,4,'#c8642e');R(96,6,4,11,'#e89458');R(110,6,5,12,'#94421a');R(98,0,14,4,'#4a1c0c');R(99,0,12,3,'#d8783a');rr(91,19,28,31,5,'#4a1c0c');rr(93,20,24,29,4,'#c0582a');R(95,24,4,22,'#e48c50');R(111,23,5,24,'#8a3c16');R(93,30,24,2,'#a84a20');R(102,41,6,4,'#e8eef2');R(103,44,3,5,'#8a94a0');
  /* escorredor com pratos */R(6,34,34,14,O);for(let k=0;k<4;k++){R(9+k*7,24+(k%2)*2,6,22,'#8a94a0');R(9+k*7,24+(k%2)*2,4,22,k%2?'#f4f0e4':'#a8cce8');R(10+k*7,27+(k%2)*2,1,16,'#ffffff')}R(6,42,34,2,'#d8a860');R(6,46,34,3,'#a8743e');
  /* torneira */R(58,24,5,24,'#4a5462');R(59,24,3,24,'#e8eef2');R(59,22,14,5,'#4a5462');R(60,23,13,3,'#e8eef2');R(69,26,4,7,'#4a5462');R(70,26,2,6,'#c4ced8');R(55,29,11,3,'#c84a3a');
  /* tampo de pedra e cuba */R(0,48,128,16,O);R(1,49,126,12,P);R(1,49,126,3,PL);R(1,59,126,3,PD);for(const[x,y]of[[8,54],[27,56],[44,53],[92,55],[108,53],[119,56]])R(x,y,5,1,PD);rr(50,51,34,9,4,'#5a5a5e');rr(52,52,30,7,3,'#8e98a4');R(55,53,22,2,'#c8d2dc');
  /* armário */R(2,63,124,64,O);R(4,64,120,61,M);R(4,64,120,2,D);
  for(const x of[6,92]){R(x,68,30,53,D);R(x+1,69,28,50,L);R(x+4,73,22,42,D);R(x+5,74,20,40,M);R(x+5,74,20,2,'#c89458');R(x+5,74,2,40,'#a06c3c');R(x+(x<50?23:4),92,4,8,O);R(x+(x<50?23:4),92,3,6,'#e8c050')}
  /* cortininha xadrez */R(39,66,50,57,'#5a1814');R(40,67,48,55,'#f4ead8');for(let y=0;y<9;y++)for(let x=0;x<8;x++)if((x+y)%2)R(40+x*6,67+y*6.2,6,6.2,'#d8483a');for(let x=40;x<88;x+=12){R(x,70,2,52,'#00000022');R(x+6,70,2,52,'#ffffff40')}R(38,66,52,3,'#c89858');R(40,119,48,3,'#a83226');
  R(4,125,18,6,O);R(106,125,18,6,O)})}
const GF=geladeiraArte(false),GA=geladeiraArte(true);
movel('geladeira',{nome:T('Geladeira','Fridge'),w:1,h:1,sh:80,conf:6,acao:'geladeira165',d:T('Redonda, verdinha, de antigamente. Faz um barulhinho bom.','Round, minty and old-fashioned. Hums softly.'),spr:()=>{}});
movel('pia165',{nome:T('Pia da cozinha','Kitchen sink'),w:2,h:1,sh:66,conf:5,acao:'despensa165',d:T('Pia de pedra com filtro de barro. Os mantimentos ficam no armário.','Stone sink with a clay water filter. The pantry goods are kept in the cupboard.'),spr:()=>{}});
SPRM.geladeira=GF;SPRM.pia165=piaArte();for(const k of['geladeira','pia165']){ITEMS[k]={nome:MOV[k].nome,movel:1};DESC[k]=MOV[k].d;delete ART['ic_'+k];iconeMovel(k)}
/* ---------- o que tem guardado ---------- */
const arr=L=>{const a=Array(LUG165).fill(null);L.forEach(([id,q],k)=>a[k]={id,q});return a};
function coz(){if(!S.coz165)S.coz165={g:arr([['marmita165',2],['suco165',2]]),d:arr([['broa165',3],['pinhao_assado',2]])};return S.coz165}
const cheio=k=>coz()[k].some(Boolean),temComida=()=>['g','d'].find(k=>coz()[k].some(s=>s&&consumivel44(s.id)));
const cabe=id=>{const I=ITEMS[id];return!!I&&!I.tool&&!I.seed&&!I.movel&&!/^s_/.test(id)&&(consumivel44(id)||PODE_IR(id))};
function guarda(A,s){const j=A.find(x=>x&&x.id===s.id);if(j){j.q+=s.q;return true}const k=A.indexOf(null);if(k<0)return false;A[k]={id:s.id,q:s.q};return true}
/* casa: a cozinha entra uma vez só, num canto livre; quem já tinha casa montada não perde nada do lugar */
function monta165(){if(!S||!S.casa||!S.casa.moveis||S.flags.coz165)return;S.flags.coz165=1;coz();const M=S.casa.moveis,[W,H]=CASA_TAM[S.casa.nivel-1],et=S.casa.etapa||0;
  const inicial=!S.flags.bauAberto&&M.length<=5;if(inicial)for(const m of M){if(m.id==='mesa'){m.x=1;m.y=2}if(m.id==='cadeira'){m.x=3;m.y=2}}
  const livre=(x,y,w)=>{for(let a=x;a<x+w;a++){if(a<0||a>=W||y>=H)return false;if(et>=1&&(a===PAREDE_X||(y===VAO_Y&&Math.abs(a-PAREDE_X)===1)))return false;if(a===ROOMS.minha.porta&&y>=H-2)return false;if(et<3&&y===0&&(a===3||a===4)&&w===1&&!inicial)return false;
    for(const m of M){const d=MOV[m.id];if(!d||d.tipo)continue;if(a>=m.x&&a<m.x+d.w&&y>=m.y&&y<m.y+d.h)return false}}return true};
  const poe=(id,pref)=>{if(M.some(m=>m.id===id))return true;const w=MOV[id].w,L=[pref];for(let x=0;x<W;x++)L.push([x,0]);for(let y=1;y<H-1;y++)for(const x of[0,W-w])L.push([x,y]);const coz1=([x])=>et<1||x+w<=PAREDE_X,q=L.find(q=>coz1(q)&&livre(q[0],q[1],w))||(id==='geladeira'?L.find(([x,y])=>livre(x,y,w)):null);if(q){M.push({id,x:q[0],y:q[1]});return true}return false};
  if(!poe('geladeira',[0,0]))ganho156('geladeira',1);poe('pia165',[1,0]);if(MAP&&MAP.interior&&MAP.id==='minha'){MAP.mov=M;recalcBlk(MAP);MAP._ok=false}salvar()}
/* a janela sai de trás da geladeira */
ROOMS.minha.jan=[3,7];
{const _c=comecarVida;comecarVida=function(){monta165();return _c.apply(this,arguments)}}
setInterval(()=>{try{if(S&&S.nomeFazenda&&!T31.modo&&!CENA&&!document.querySelector('.modal:not(.hide)'))monta165()}catch(e){avisoFalha('monta165: '+e.message)}},1500);
/* ---------- tela da cozinha ---------- */
document.head.insertAdjacentHTML('beforeend',`<style>
html body #mCoz165 .card.panel.coz165{width:min(820px,95vw)!important;max-width:none!important;max-height:95dvh!important;display:grid;grid-template-columns:minmax(0,1.12fr) minmax(0,1fr);gap:12px;padding:12px!important;border-radius:20px!important;background:linear-gradient(170deg,#3b2817,#24160c)!important;border:2px solid #c89a58!important;overflow:hidden;text-align:left}
#mCoz165 .esq{border-radius:14px;padding:8px;display:flex;flex-direction:column;gap:6px;min-width:0;background:linear-gradient(180deg,#e6f6fa,#b9dbe6);box-shadow:inset 0 0 0 3px #6da694,inset 0 0 26px #ffffffb0}
#mCoz165.d .esq{background:linear-gradient(180deg,#a06f40,#744a26);box-shadow:inset 0 0 0 3px #4d2f16,inset 0 0 26px #00000040}
#mCoz165 .abas{display:flex;gap:6px;padding-right:0}#mCoz165 .abas button{flex:1;border:0;border-radius:11px;padding:9px 6px;font:700 14px "Fira",sans-serif;background:#0000002e;color:#fff;text-shadow:0 1px 2px #0007}
#mCoz165 .abas button.on{background:linear-gradient(180deg,#ffd86a,#e8a830);color:#3a2208;text-shadow:none}
#mCoz165 .prat{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0 7px;flex:1;align-content:space-evenly}
#mCoz165 .lug{position:relative;height:clamp(46px,17.5dvh,86px);border:0;background:none;padding:0 0 7px;border-bottom:5px solid #86aebc;display:flex;align-items:flex-end;justify-content:center;min-width:0}
#mCoz165.d .lug{border-bottom-color:#4d2f16}#mCoz165 .lug img{height:92%;max-width:90%;object-fit:contain;image-rendering:pixelated;filter:drop-shadow(0 3px 1px #0004)}
#mCoz165 .lug.on{background:radial-gradient(closest-side,#ffe07acc,transparent)}#mCoz165 .lug i{position:absolute;right:3px;bottom:5px;font:800 13px "Fira",sans-serif;font-style:normal;color:#fff;text-shadow:0 0 3px #000,0 1px 2px #000,0 0 2px #000}
#mCoz165 .dir{display:flex;flex-direction:column;gap:7px;min-width:0;min-height:0;color:#f6ecd8}
#mCoz165 .en{display:flex;align-items:center;gap:8px;font:700 13px "Fira",sans-serif;padding-right:46px;min-height:38px}#mCoz165 .en u{flex:1;height:13px;border-radius:7px;background:#0007;overflow:hidden;display:block;box-shadow:inset 0 0 0 1px #fff2;position:relative}#mCoz165 .en u b{display:block;height:100%;border-radius:7px;background:linear-gradient(90deg,#5cb83a,#a8f06a);transition:width .5s}#mCoz165 .en u s{position:absolute;top:0;height:100%;background:#fff6;transition:width .3s}
#mCoz165 .det{background:#ffffff12;border-radius:14px;padding:9px 11px;min-height:112px;display:flex;flex-direction:column;justify-content:center;gap:7px}#mCoz165 .det .t{display:flex;gap:10px;align-items:center}#mCoz165 .det img{width:48px;height:48px;image-rendering:pixelated;flex:none}
#mCoz165 .det b{font:700 16px "Serra","Fira",sans-serif;color:#ffe3a0;display:block}#mCoz165 .det small{font:500 12.5px/1.3 "Fira",sans-serif;opacity:.9;display:block}#mCoz165 .det .g{color:#b8f070;font-weight:800;opacity:1}
#mCoz165 .bt{display:flex;gap:7px}#mCoz165 .bt{width:100%}#mCoz165 .bt .btn{flex:1 1 0;width:auto!important;max-width:none!important;margin:0!important;padding:11px 6px!important;font-size:13.5px!important;min-width:0!important;white-space:nowrap}
#mCoz165 .rot{font:700 12.5px "Fira",sans-serif;color:#ffe3a0;margin:0}#mCoz165 .mch{display:grid;grid-template-columns:repeat(auto-fill,minmax(46px,1fr));gap:5px;overflow:auto;flex:1;min-height:50px;align-content:start}
#mCoz165 .mch button{position:relative;aspect-ratio:1;border:0;border-radius:10px;background:#00000050;box-shadow:inset 0 0 0 1px #ffffff20;padding:0}#mCoz165 .mch img{width:80%;height:80%;image-rendering:pixelated}#mCoz165 .mch i{position:absolute;right:3px;bottom:1px;font:800 11px "Fira",sans-serif;font-style:normal;color:#fff;text-shadow:0 1px 2px #000}#mCoz165 .nada{grid-column:1/-1;font:500 12.5px/1.35 "Fira",sans-serif;opacity:.75;margin:2px 0}
@media (orientation:portrait){html body #mCoz165 .card.panel.coz165{grid-template-columns:1fr;overflow:auto}}
/* o pensamento do cansaço */
#mPensa165{background:radial-gradient(ellipse at 50% 60%,rgba(20,14,30,.55),rgba(8,6,16,.86))!important}
html body #mPensa165 .card.panel{width:min(720px,94vw)!important;max-width:none!important;background:none!important;border:0!important;box-shadow:none!important;padding:0!important;display:flex;align-items:flex-end;gap:0;overflow:visible!important}
#mPensa165 canvas.eu{width:clamp(96px,17vw,150px);image-rendering:auto;flex:none;filter:drop-shadow(0 6px 10px #0008);animation:resp165 2.4s ease-in-out infinite;transform-origin:50% 100%}@keyframes resp165{50%{transform:scaleY(1.025)}}
#mPensa165 .bal{position:relative;flex:1;background:linear-gradient(180deg,#fffdf4,#f6ead0);color:#3a2614;border-radius:26px;padding:16px 18px;margin-left:26px;box-shadow:0 0 0 3px #3a2614,0 14px 34px #0009;text-align:left;animation:abre165 .35s cubic-bezier(.2,.9,.3,1.3)}@keyframes abre165{from{opacity:0;transform:scale(.86)}}
#mPensa165 .bal::before,#mPensa165 .bal::after{content:"";position:absolute;border-radius:50%;background:#fbf2dc;box-shadow:0 0 0 3px #3a2614}#mPensa165 .bal::before{width:20px;height:20px;left:-22px;bottom:52px}#mPensa165 .bal::after{width:11px;height:11px;left:-38px;bottom:34px}
#mPensa165 h2{margin:0!important;padding:0!important;border:0!important;background:none!important;color:#8a3a12!important;font:700 clamp(18px,5.4vh,24px) "Serra","Fira",sans-serif!important;text-align:left!important;text-shadow:none!important}#mPensa165 p{margin:4px 0 10px;font:500 14.5px/1.35 "Fira",sans-serif;color:#4a3422!important}
#mPensa165 .ops{display:grid;grid-template-columns:repeat(auto-fit,minmax(168px,1fr));gap:9px}#mPensa165 .ops button{display:flex;gap:10px;align-items:center;text-align:left;border:0;border-radius:15px;padding:10px;background:#fff;box-shadow:0 0 0 2px #d8a850,0 4px 0 #b88430;color:#3a2614;min-width:0}#mPensa165 .ops button:active{transform:translateY(3px);box-shadow:0 0 0 2px #d8a850,0 1px 0 #b88430}
#mPensa165 .ops img,#mPensa165 .ops canvas{width:46px;height:46px;object-fit:contain;image-rendering:pixelated;flex:none}#mPensa165 .ops b{display:block;font:700 14.5px "Fira",sans-serif;color:#7a3410}#mPensa165 .ops small{font:500 12.3px/1.28 "Fira",sans-serif;display:block;color:#5a4430}
#mPensa165 .x49{display:none!important}@media (orientation:portrait){#mPensa165 .ops{grid-template-columns:1fr}}
</style>`);
document.body.insertAdjacentHTML('beforeend','<div class="modal hide" id="mCoz165"><div class="card panel coz165"><div class="esq"><div class="abas"><button data-a="g"></button><button data-a="d"></button></div><div class="prat"></div></div><div class="dir"></div></div></div><div class="modal hide" id="mPensa165"><div class="card panel"><canvas class="eu" width="384" height="512"></canvas><div class="bal"><h2></h2><p></p><div class="ops"></div></div></div></div>');
let C={a:'g',k:-1};
const X={vazia:T('Prateleira vazia. Guarde aqui o que você comprar, colher ou cozinhar.','Empty shelf. Store here what you buy, harvest or cook.'),toque:T('Toque numa comida pra ver o que ela faz.','Tap a food to see what it does.'),comer:T('Comer agora','Eat now'),beber:T('Beber agora','Drink now'),levar:T('Pôr na mochila','Put in backpack'),
  moch:T('Da mochila pra cá · toque pra guardar','From your backpack · tap to store'),nada:T('Nada de comer na mochila agora. O que você comprar no armazém ou colher pode ficar guardado aqui.','No food in your backpack now. What you buy or harvest can be stored here.'),cheia:T('Aqui já está cheio.','This is already full.'),
  ing:T('Ingrediente pro fogão','Ingredient for the stove'),fome:T('Você está sem fome agora.','You are not hungry now.'),mcheia:T('Mochila cheia!','Backpack full!'),gel:T('Geladeira','Fridge'),des:T('Despensa','Pantry')};
function desenha(){const m=$('mCoz165'),A=coz()[C.a],s=A[C.k],mx=energiaMax()+bonusConforto();m.classList.toggle('d',C.a==='d');const q=(s,k)=>s?`<img src="${iconURL(s.id)}" alt="">`+(s.q>1?`<i>${s.q}</i>`:''):'';
  m.querySelectorAll('.abas button').forEach(b=>{b.classList.toggle('on',b.dataset.a===C.a);b.textContent=b.dataset.a==='g'?tr(X.gel):tr(X.des)});
  m.querySelector('.prat').innerHTML=A.map((s,k)=>`<button class="lug${k===C.k&&s?' on':''}" data-k="${k}">${q(s)}</button>`).join('');
  const g=s?ganhos44(s.id):null,ok=s&&consumivel44(s.id),bebe=ok&&tipoCons44(s.id)==='beber',M=S.inv.map((s,k)=>[s,k]).filter(([s])=>s&&cabe(s.id)),e=Math.min(100,S.energia/mx*100),mais=ok?Math.min(100-e,g.en/mx*100):0;
  m.querySelector('.dir').innerHTML=`<div class="en"><span>⚡ ${Math.round(S.energia)}/${mx}</span><u><b style="width:${e}%"></b><s style="left:${e}%;width:${mais}%"></s></u></div>
    <div class="det">${s?`<div class="t"><img src="${iconURL(s.id)}" alt=""><div><b>${ITEMS[s.id].nome}</b><small class="g">${ok?`+${g.en} ⚡`+(g.hp?` · +${g.hp} ♥`:''):tr(X.ing)}</small><small>${DESC[s.id]&&!/^Recupera/.test(DESC[s.id])?DESC[s.id]:''}</small></div></div><div class="bt">${ok?`<button class="btn go" data-b="come">${tr(bebe?X.beber:X.comer)}</button>`:''}<button class="btn" data-b="leva">${tr(X.levar)}</button></div>`:`<small>${tr(A.some(Boolean)?X.toque:X.vazia)}</small>`}</div>
    <p class="rot">${tr(X.moch)}</p><div class="mch">${M.length?M.map(([s,k])=>`<button data-m="${k}" title="${ITEMS[s.id].nome}">${q(s)}</button>`).join(''):`<p class="nada">${tr(X.nada)}</p>`}</div>`}
/* a geladeira pintada à mão fica; só a antiga abre e fecha */
const gela=ab=>{const s=SPRM.geladeira;if(!s||!s.r183)SPRM.geladeira=ab?GA:GF};
function abre165(a){const A=coz()[a];C={a,k:A.findIndex(s=>s&&consumivel44(s.id))};if(C.k<0)C.k=A.findIndex(Boolean);sfx('abrir');gela(a==='g');desenha();abrir('mCoz165')}
{const _f=fechar;fechar=function(id){const r=_f.apply(this,arguments);if(id==='mCoz165'){gela(false);bar();salvar()}return r}}
$('mCoz165').addEventListener('click',e=>{const b=e.target.closest('button');if(!b){if(e.target.id==='mCoz165')fechar('mCoz165');return}if(b.classList.contains('x49'))return;e.stopPropagation();const A=coz()[C.a];
  if(b.dataset.a){C={a:b.dataset.a,k:coz()[b.dataset.a].findIndex(Boolean)};gela(C.a==='g');sfx('abrir');desenha();return}
  if(b.dataset.k!=null){if(A[+b.dataset.k]){C.k=+b.dataset.k;sfx('tap');desenha()}return}
  if(b.dataset.m!=null){const s=S.inv[+b.dataset.m];if(!s)return;if(!guarda(A,s)){toast(tr(X.cheia));return}S.inv[+b.dataset.m]=null;C.k=A.findIndex(x=>x&&x.id===s.id);sfx('pop');bar();desenha();return}
  const s=A[C.k];if(!s)return;
  if(b.dataset.b==='leva'){if(!DIRETO156(s.id,s.q)){toast(tr(X.mcheia));return}A[C.k]=null;C.k=A.findIndex(Boolean);sfx('pop');bar();desenha();return}
  if(b.dataset.b==='come'){const g=ganhos44(s.id),mx=energiaMax()+bonusConforto();hpOk44();if(!(g.en>0&&S.energia<mx)&&!(g.hp>0&&S.hp44<hpMax44())){toast(tr(X.fome));return}
    const id=s.id;if(--s.q<=0){A[C.k]=null;C.k=A.findIndex(x=>x&&consumivel44(x.id));if(C.k<0)C.k=A.findIndex(Boolean)}const t=tipoCons44(id);for(let k=0;k<3;k++)setTimeout(()=>somCons44(t==='beber'?'beber':'comer',k),k*150);
    fimCons44({id,tipo:t,en:g.en,hp:g.hp});vib(12);desenha();salvar()}});
/* a prateleira mostra os potes quando tem o que mostrar */
setInterval(()=>{try{if(!S||!S.casa||!MAP||MAP.id!=='minha'||!ART.mo_despensa||SPRM.despensa&&SPRM.despensa.r183)return;const c=cheio('d')||S.despensa>0;if(c&&SPRM.despensa!==ART.mo_despensa)SPRM.despensa=ART.mo_despensa;else if(!c&&SPRM.despensa===ART.mo_despensa)delete SPRM.despensa}catch(e){}},250);
{const _am=acaoMovel;acaoMovel=function(m){const a=(MOV[m.id]||{}).acao;if(MAP.id==='minha'&&(a==='geladeira165'||a==='despensa165'||m.id==='despensa')){abre165(a==='geladeira165'?'g':'d');return}return _am.apply(this,arguments)}}
{const _i=intencao;intencao=function(tx,ty){const r=_i.apply(this,arguments);if(r&&MAP.interior&&MAP.id==='minha'&&r.v==='Ver'){const m=movAt(tx,ty);if(m&&['geladeira','pia165','despensa'].includes(m.id))return Object.assign({},r,{v:'Abrir'})}return r}}
/* o fogão usa também o que está guardado na cozinha */
{const junto=f=>function(){if(!PAN||!MAP||MAP.id!=='minha')return f.apply(this,arguments);const inv=S.inv,c=coz(),n=inv.length,t=inv.concat(c.g,c.d);S.inv=t;try{return f.apply(this,arguments)}finally{for(let k=0;k<n;k++)inv[k]=t[k];for(let k=0;k<LUG165;k++){c.g[k]=t[n+k]||null;c.d[k]=t[n+LUG165+k]||null}S.inv=inv;try{bar()}catch(e){}}};
 let dentro=0;const so1=f=>{const g=junto(f);return function(){if(dentro)return f.apply(this,arguments);dentro++;try{return g.apply(this,arguments)}finally{dentro--}}};
 desenharPanela=so1(desenharPanela);cozinharDireto=so1(cozinharDireto);cozinharPanela=so1(cozinharPanela);servir=so1(servir);
 $('panLista').addEventListener('click',e=>{const b=e.target.closest('button[data-i]');if(!b||!PAN||PAN.sel.length>=4)return;const id=b.dataset.i,na=S.inv.reduce((a,s)=>a+(s&&s.id===id?s.q:0),0)-PAN.sel.filter(x=>x===id).length;if(na>0)return;
   const c=coz(),la=[...c.g,...c.d].reduce((a,s)=>a+(s&&s.id===id?s.q:0),0);if(na+la>0){e.stopImmediatePropagation();PAN.sel.push(id);PAN.dica='';sfx('pop');vib(6);desenharPanela()}},true)}
/* ---------- não dá pra sair sem abrir o baú ---------- */
const ANTES=T('Antes de sair, preciso ver o que tem naquele baú velho.','Before leaving, I need to see what is in that old chest.'),NOBAU=T('Abra o baú primeiro. Depois dá pra mudar ele de lugar.','Open the chest first. Then you can move it.');let AV=0;
{const _s=sair;sair=function(){if(!window.NOINTRO&&MAP&&MAP.interior&&MAP.id==='minha'&&!S.flags.bauAberto&&MAP.mov.some(m=>m.id==='bau_velho')&&$('mTeste').classList.contains('hide')){const n=performance.now();P.target=null;P.path=null;P.tarefa=null;S.py=Math.min(S.py,(MAP.oy+MAP.h-1)*TS+7);S.dir='up';if(n-AV>2600){AV=n;recado(tr(ANTES),false,()=>!S.flags.bauAberto&&MAP.interior);sfx('tap');vib(20)}return}return _s.apply(this,arguments)}}
{const _d=decorTap;decorTap=function(tx,ty){const m=movAt(tx,ty);if(m&&m.id==='bau_velho'&&!S.flags.bauAberto){toast(tr(NOBAU));return}return _d.apply(this,arguments)}}
/* ---------- o primeiro cansaço: um pensamento com duas saídas ---------- */
const Y={t:T('Ufa… que cansaço.','Phew… I\'m worn out.'),p:T('Trabalhar de barriga vazia não dá. Preciso recuperar o fôlego.','I can\'t work on an empty stomach. I need to catch my breath.'),com:T('Comer alguma coisa','Eat something'),comd:T('Na geladeira e na despensa lá de casa tem comida.','There is food in the fridge and pantry at home.'),comm:T('Tenho comida aqui na mochila.','I have food in my backpack.'),
  coc:T('Tirar um cochilo','Take a nap'),cocd:T('Debaixo da Árvore da Aurora, ao lado de casa.','Under the Aurora Tree, next to the house.'),cocp:T('Plante a semente no canteiro ao lado de casa e cochile ali.','Plant the seed in the stone bed by the house and nap there.'),fon:T('Banho na fonte termal','Hot spring bath'),fond:T('Água quente na trilha, logo ao norte do sítio.','Warm water on the trail, just north of the farm.'),ofon:T('Relaxe na fonte termal','Relax in the hot spring'),ofond:T('Saia pelo portão de cima do sítio. A fonte fica na entrada da trilha.','Leave through the top gate of the farm. The spring is at the start of the trail.'),cam:T('Deitar na cama','Lie down in bed'),camd:T('Encerra o dia e acorda com a energia cheia.','Ends the day and wakes you up fully rested.'),
  ocom:T('Coma algo em casa','Eat something at home'),ocomd:T('Entre em casa e toque na geladeira ou na despensa.','Go home and tap the fridge or the pantry.'),ococ:T('Cochile na Árvore da Aurora','Nap at the Aurora Tree'),ococd:T('Ela fica ao lado da casa. Toque nela pra descansar.','It is next to the house. Tap it to rest.'),ocam:T('Descanse na sua cama','Rest in your bed'),ocamd:T('Entre em casa e toque na cama.','Go home and tap the bed.'),
  cans:T('Estou ficando cansado. Comida ou um cochilo resolvem.','I\'m getting tired. Food or a nap will help.')};
const M165=()=>energiaMax()+bonusConforto();
function podeCochilar(){const A=S.arv;return!!(A&&A.plantou&&!porque140())}
function pensa165(){const F=S.flags;F.cansa165=1;P.target=null;P.path=null;P.tarefa=null;const m=$('mPensa165'),c=m.querySelector('canvas.eu'),g=c.getContext('2d');g.clearRect(0,0,384,512);try{const im=eu163('down_cansa0',false,true)||eu163('down_pisca',false,true)||eu163('down_parado0',false,true);if(im)g.drawImage(im,0,0,384,512)}catch(e){}
  m.querySelector('h2').textContent=tr(Y.t);m.querySelector('p').textContent=tr(Y.p);const ops=m.querySelector('.ops');ops.innerHTML='';const op=(id,im,b,s)=>{const x=document.createElement('button');x.dataset.o=id;const i=typeof im==='string'?Object.assign(document.createElement('img'),{src:im}):im;const d=document.createElement('div'),bb=document.createElement('b'),ss=document.createElement('small');bb.textContent=tr(b);ss.textContent=tr(s);d.append(bb,ss);x.append(i,d);ops.append(x)};
  const k=S.inv.findIndex(s=>s&&consumivel44(s.id)&&ganhos44(s.id).en>=10);if(k>=0)op('bolsa',iconURL(S.inv[k].id),Y.com,Y.comm);else if(temComida())op('comida',iconURL('marmita165'),Y.com,Y.comd);
  const A=S.arv;if(A&&A.plantou?podeCochilar():A&&A.dada&&contar('semente_viajante')){const cv=document.createElement('canvas');cv.width=cv.height=64;const T1=arvore140(Math.max(1,fase140()),S.est);cv.getContext('2d').imageSmoothingEnabled=false;const e=Math.min(64/T1.W,64/T1.H);cv.getContext('2d').drawImage(T1.c,(64-T1.W*e)/2,64-T1.H*e,T1.W*e,T1.H*e);op('cochilo',cv,Y.coc,A.plantou?Y.cocd:Y.cocp)}
  if(S.min<1320&&!['tempestade','nevasca'].includes(tempo())){const cv=document.createElement('canvas');cv.width=cv.height=64;const g2=cv.getContext('2d');g2.fillStyle='#3aa4b0';g2.beginPath();g2.arc(32,32,30,0,7);g2.fill();g2.fillStyle='#8fe0d6';g2.beginPath();g2.ellipse(32,44,22,9,0,0,7);g2.fill();window.simbolo166&&simbolo166(g2,32,41,3.6,'#ffffff');op('fonte',cv,Y.fon,Y.fond)}
  if(ops.children.length<2)op('cama',iconURL('cama_velha'),Y.cam,Y.camd);sfx('tap');abrir('mPensa165')}
$('mPensa165').addEventListener('click',e=>{const b=e.target.closest('button[data-o]');if(!b)return;e.stopPropagation();const o=b.dataset.o;sfx('tap');fechar('mPensa165');if(o==='bolsa'){const k=S.inv.findIndex(s=>s&&consumivel44(s.id)&&ganhos44(s.id).en>=10);if(k>=0){busy=0;comer44(k)}return}S.flags.rumo165={o,d:diaAbs(),e:S.energia}});
const rumo=()=>{const F=S.flags,R=F&&F.rumo165;if(!R)return null;if(R.d!==diaAbs()||S.energia>=R.e+12||S.energia>M165()*.6||(R.o==='comida'&&!temComida())){F.rumo165=null;return null}return R.o};
window.rumo165=rumo;
function alvo165(){const o=rumo();if(!o)return null;if(MAP.interior){if(MAP.id!=='minha')return null;if(o==='cochilo'||o==='fonte'){for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(MAP.g[idx(x,y)]==='e')return[x,y];return null}
    const id=o==='cama'?null:temComida()==='d'&&MAP.mov.some(m=>m.id==='pia165')?'pia165':'geladeira',m=MAP.mov.find(m=>id?m.id===id:MOV[m.id]&&MOV[m.id].acao==='cama');return m?[MAP.ox+m.x+(MOV[m.id].w-1)/2,MAP.oy+m.y]:null}
  if(MAP!==S||o==='fonte')return null;if(o==='cochilo'&&S.arv&&S.arv.pos)return[S.arv.pos[0]+.5,S.arv.pos[1]];return[7,6]}
window.alvo165=alvo165;
{const _o=objAtual56;objAtual56=function(){try{if(S&&S.flags){const o=rumo();if(o)return{t:o==='comida'?Y.ocom:o==='cochilo'?Y.ococ:o==='fonte'?Y.ofon:Y.ocam,d:o==='comida'?Y.ocomd:o==='cochilo'?Y.ococd:o==='fonte'?Y.ofond:Y.ocamd,m:o==='fonte'?TRILHA:S}}}catch(e){}return _o.apply(this,arguments)}}
{const _d=desenharDano44;desenharDano44=function(now){_d.apply(this,arguments);try{if(CENA||T31.modo)return;const a=alvo165();if(!a)return;const X0=a[0]*TS+8,Y0=a[1]*TS+8;window.seta149(X0,Y0,now);
  const dx=X0-S.px,dy=Y0-(S.py-8),d=Math.hypot(dx,dy);if(d>70){const an=Math.atan2(dy,dx),r=24+Math.sin(now/220)*2;ctx.save();ctx.translate(S.px+Math.cos(an)*r,S.py-8+Math.sin(an)*r);ctx.rotate(an);for(const[c,s]of[['#2a1608',1.35],['#ffd23a',1]]){ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(6*s,0);ctx.lineTo(-3*s,-5*s);ctx.lineTo(-1*s,0);ctx.lineTo(-3*s,5*s);ctx.fill()}ctx.restore()}}catch(e){}}}
{const _s=sinalCansaco;sinalCansaco=function(){if(P.desmaio)return;if(!S.flags.cansa165&&!CENA){pensa165();return}return _s.apply(this,arguments)}}
setInterval(()=>{try{if(!S||!S.nomeFazenda||T31.modo||CENA||busy>0||P.fish||P.come44||AR140.nap||AR140.v||document.querySelector('.modal:not(.hide)')||(MAP&&MAP.mina))return;if(!S.flags.cansa165&&S.flags.bauAberto&&S.energia<=M165()*.25)pensa165()}catch(e){avisoFalha('pensa165: '+e.message)}},500);
/* cama no primeiro dia: só segura quem ainda tem força */
window.exausto165=()=>S.energia<=M165()*.25;
for(const[a,b]of[['Cada nível dá +2 de energia.','Each level gives +2 energy.'],['Você está exausto. Coma algo ou descanse.','You are exhausted. Eat something or rest.'],['Ufa... acabou o fôlego. Preciso comer ou tirar um cochilo.','Phew... I\'m out of breath. I need food or a nap.'],['As pernas tão tremendo... comida ou descanso, já.','My legs are shaking... food or rest, now.'],['Ô de casa! É o Tião. Uma semana na lida e você ainda de pé! Isso merece um presente.','Hello there! It\'s Tião. A week of hard work and you\'re still standing! That deserves a gift.'],['Ô de casa! Sou o Tião, seu vizinho de cerca, lá do outro lado da estrada. Faz uma semana que vejo você na lida e ainda não tinha vindo dar as boas-vindas!','Hello there! I\'m Tião, your neighbor from across the road. I\'ve watched you work hard for a week and still hadn\'t come to welcome you!']])T(a,b);
/* ---------- sentar pra tomar fôlego: rede de segurança, até um terço da energia e com teto por dia ---------- */
let AC165=0;{const _u=update;update=function(dt){const r=_u.apply(this,arguments);try{if(P.poseX==='senta'&&S.energia<M165()*.33&&!paused()){const F=S.flags;if(F.folegoD!==diaAbs()){F.folegoD=diaAbs();F.folego=0}if(F.folego<40){AC165+=dt;if(AC165>1500){AC165=0;S.energia+=1;F.folego++;hud();addFx(S.px/TS-.5,(S.py-30)/TS,'+1 ⚡','#b8f070')}}}else AC165=0}catch(e){}return r}}
/* ---------- objetivo: plantar a semente que a senhora entregou ---------- */
setTimeout(()=>{const k=OBJ56.findIndex(o=>o.id==='bau');OBJ56.splice(k+1,0,{id:'semente165',t:T('Plante a Semente do Viajante','Plant the Traveler\'s Seed'),d:T('Toque no canteiro de pedras ao lado da casa.','Tap the ring of stones next to the house.'),m:S,ok:()=>!(S.arv&&S.arv.dada&&!S.arv.plantou&&contar('semente_viajante'))})},60);
/* ---------- pinça: o dedo mexe só na imagem pronta; as telas internas são refeitas no fim ---------- */
let ZF=null;
const poeZ=()=>{const k=ZF.r/ZF.z;cv.style.transformOrigin='50% 50%';if(Math.abs(k-1)<.004){cv.style.transform='';return}
  /* a imagem anda junto pra terminar no mesmo ponto em que a câmera vai parar */const vw=VW||innerWidth/scale,vh=VH||innerHeight/scale,c=(p,v,t)=>v>=t?t/2:Math.max(v/2,Math.min(t-v/2,p)),W=MW*TS,H=MH*TS,dx=c(S.px,vw/k,W)-c(S.px,vw,W),dy=c(S.py-12,vh/k,H)-c(S.py-12,vh,H),u=innerWidth/vw,v=innerHeight/vh;
  cv.style.transform=`translate(${(-dx*u*k).toFixed(1)}px,${(-dy*v*k).toFixed(1)}px) scale(${k.toFixed(4)})`};
/* v159 */
let ALVO187=0,ULTZ187=0;const pede187=z=>{ULTZ187=performance.now();if(!VIVO187&&Math.abs(z-ZOOMT)<.004)return;ALVO187=z;if(!VIVO187){VIVO187=true;try{window.__c176&&__c176.folga&&__c176.folga()}catch(e){}}};
const passo187=()=>{if(!VIVO187)return;if(MAP&&MAP.interior||!R3){VIVO187=false;resize();return}const d=ALVO187-ZOOMT;if(Math.abs(d)>.003){ZOOMT=Math.abs(d)<.02?ALVO187:ZOOMT+d*.45;resize();snapCam=true}else if(!PINCA&&performance.now()-ULTZ187>140){VIVO187=false;ZOOMT=ALVO187;resize();snapCam=true;try{localStorage.setItem('fz_zoomt',ZOOMT)}catch(e){}}};
{const _dw=drawWorld;drawWorld=function(){try{passo187()}catch(e){VIVO187=false;avisoFalha('pinca187: '+e.message)}return _dw.apply(this,arguments)}}
const refaz=z=>{const g=ZOOMT;ZOOMT=z;resize();ZF.r=z;ZF.t=performance.now();snapCam=true};
window.zoomMax165=()=>{const d=Math.min(window.devicePixelRatio||1,2);let w=innerWidth*d,h=innerHeight*d;if(w*h>2.2e6){const k=Math.sqrt(2.2e6/(w*h));w*=k;h*=k}return Math.max(ZMIN+1,Math.min(ZMAX,Math.min(w,h)/(.6*(w>h*1.15?1.4:1)*16*AR)))};
zoomPara=function(z,salva){z=Math.max(ZMIN,Math.min(zoomMax165(),z));if(MAP&&MAP.interior){if(salva){ZOOM_FORA=z;try{localStorage.setItem('fz_zoomt',z)}catch(e){}}return}if(R3&&!GL_PERDIDO){pede187(z);return}if(!ZF)ZF={r:ZOOMT,z:ZOOMT,t:0};if(Math.abs(z-ZF.z)<.02)return;ZF.z=z;const n=performance.now();
  if(z>ZF.r+.02){/* (sem placa de vídeo) afastando: refaz já com folga, no máximo três vezes por segundo */if(n-ZF.t>330)refaz(Math.min(zoomMax165(),z+2.6));else z=ZF.z=ZF.r}
  ZOOMT=ZF.r;poeZ();clearTimeout(ZRES);ZRES=setTimeout(fimZ,PINCA?900:160)};
function fimZ(){if(!ZF)return;if(PINCA){ZRES=setTimeout(fimZ,400);return}const z=ZF.z;clearTimeout(ZRES);cv.style.transform='';ZF=null;ZOOMT=z;resize();snapCam=true;try{localStorage.setItem('fz_zoomt',ZOOMT)}catch(e){}}
for(const ev of['pointerup','pointercancel'])addEventListener(ev,()=>{if(ZF&&!PINCA)setTimeout(fimZ,30)});
window.__c165={coz,rumo,alvo165,pensa165,monta165,abre165,zf:()=>ZF};
}
