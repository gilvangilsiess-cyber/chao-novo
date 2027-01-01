/* ================= MEGA 45: bestiário, drops com %, nível dos bichos, materiais exclusivos,
   acessórios fabricados, batedeira, bacon, pata e coelho ================= */

/* ---------- pixel art rápido pra ícones ---------- */
function ic45(id,f,w){const c=document.createElement('canvas');c.width=c.height=w||32;const g=c.getContext('2d');g.imageSmoothingEnabled=false;
  const r=(x,y,w,h,cor)=>{g.fillStyle=cor;g.fillRect(x,y,w,h)},e=(x,y,rx,ry,cor,a)=>{g.fillStyle=cor;g.beginPath();g.ellipse(x,y,rx,ry,a||0,0,7);g.fill()};f(g,r,e);ART['ic_'+id]=c;try{delete ICON[id]}catch(x){}return c}
const geleia45=(id,c1,c2,c3)=>ic45(id,(g,r,e)=>{e(16,20,11,8,c3);e(16,18,10,7.5,c1);e(12,15,4,2.5,c2);r(10,14,2,2,'#fff');e(22,23,2,1.4,c2)});

/* ---------- itens novos ---------- */
Object.assign(ITEMS,{
  geleia_verde:{nome:'Geleia verde',venda:35},geleia_azul:{nome:'Geleia azul',venda:55},geleia_roxa:{nome:'Geleia roxa',venda:80},geleia_rubra:{nome:'Geleia rubra',venda:120},
  guano:{nome:'Guano',venda:20},asa_morcego:{nome:'Asa de morcego',venda:90},olho_aranha:{nome:'Olho de aranha',venda:140},veu_visagem:{nome:'Véu de visagem',venda:600},
  faisca_azul:{nome:'Faísca azul',venda:220},casco_cascudo:{nome:'Casco de cascudo',venda:160},dente_minhocao:{nome:'Dente do Minhocão',venda:900},
  manteiga:{nome:'Manteiga',venda:260,artes:1,comida:25},iogurte:{nome:'Iogurte de cabra',venda:300,artes:1,comida:30},maionese:{nome:'Maionese de pata',venda:340,artes:1},
  barriga_porco:{nome:'Barriga de porco',venda:60},bacon:{nome:'Bacon defumado',venda:420,artes:1,comida:45},
  ovo_pata:{nome:'Ovo de pata',venda:95,comida:15},pelo_coelho:{nome:'Pelo de coelho',venda:150},pe_coelho:{nome:'Pé de coelho',venda:800},feltro:{nome:'Feltro de angorá',venda:520,artes:1},
  batedeira:{nome:'Batedeira de manivela',place:'5'},
  pata:{nome:'Pata'},coelho:{nome:'Coelho'},
  adubo_geleia:{nome:'Adubo de geleia',venda:40},adubo_guano:{nome:'Adubo de guano',venda:40},adubo_rubro:{nome:'Adubo rubro',venda:40},isca_geleia:{nome:'Isca de geleia',venda:10},unguento_roxo:{nome:'Unguento roxo',venda:150,vida44:50,remedio44:1},
  amolar:{nome:'Pedra de amolar de dente',venda:0},
  acc_carapaca:{nome:'Carapaça de cascudo',eq45:'carapaca'},acc_lampiao:{nome:'Lampião de faísca azul',eq45:'lampiao'},acc_veu:{nome:'Véu de visagem bordado',eq45:'veu'},
  acc_olhos:{nome:'Colar de olhos de aranha',eq45:'olhos'},acc_pe:{nome:'Amuleto de pé de coelho',eq45:'pe'}});
Object.assign(DESC,{
  geleia_verde:'Cai da gosma verde. Misturada com fibra, vira adubo.',geleia_azul:'Cai da gosma azul. Peixe grande não resiste a isca feita com ela.',
  geleia_roxa:'Cai da gosma roxa. Com mel, vira um unguento que fecha machucado.',geleia_rubra:'Cai da gosma vermelha. Quente na mão. O melhor adubo da serra sai dela.',
  guano:'Cocô de morcego. Fede, mas é ouro pra horta.',asa_morcego:'Fina como papel e forte como couro.',olho_aranha:'Ainda parece olhar pra você.',
  veu_visagem:'Um pedaço da visagem que não se desfez. Frio e leve feito neblina.',faisca_azul:'Uma faísca que não apaga. Fica pulando na palma da mão.',
  casco_cascudo:'Duro feito pedra. O Bento diz que dá pra fazer armadura.',dente_minhocao:'Do tamanho de uma mão. Corta ferro.',
  manteiga:'Leite batido na manivela até virar ouro amarelo.',iogurte:'Leite de cabra batido e descansado. Azedinho e cremoso.',maionese:'Ovo de pata batido na manivela. A da capital nem chega perto.',
  barriga_porco:'Do açougue da capital. No defumador, vira bacon.',bacon:'Barriga de porco defumada na lenha. O cheiro chega na vila.',
  ovo_pata:'Maior que o de galinha, gema laranjinha. Na batedeira vira maionese.',pelo_coelho:'Macio que só. Três deles viram feltro.',
  pe_coelho:'Raro. Os antigos dizem que traz sorte.',feltro:'Feltro fino de pelo de coelho. As lojas da capital pagam bem.',
  batedeira:'Leite vira manteiga, leite de cabra vira iogurte, ovo de pata vira maionese.',
  adubo_geleia:'Adubo feito de geleia de gosma. Funciona igual ao adubo forte.',unguento_roxo:'Geleia roxa com mel. Recupera 50 de vida.',
  amolar:'Amola a lâmina com o dente do Minhocão. Use pra deixar os golpes mais fortes, até 3 vezes.',
  acc_carapaca:'Use pra guardar no Status: -10% de dano recebido.',acc_lampiao:'Use pra guardar no Status: +6% de crítico.',acc_veu:'Use pra guardar no Status: -6% de dano recebido e +4% de crítico.',
  acc_olhos:'Use pra guardar no Status: +8% de crítico.',acc_pe:'Use pra guardar no Status: +4% de colheita em dobro e +3% de crítico.'});
/* ícones */
geleia45('geleia_verde','#6fcf4a','#b8f08a','#1f5a1e');geleia45('geleia_azul','#7aa6f2','#c8dcff','#1e3a8a');geleia45('geleia_roxa','#c08af2','#e8ccff','#4a1a8a');geleia45('geleia_rubra','#f28a7a','#ffd0c0','#8a1a1a');
geleia45('adubo_geleia','#7a5a2a','#b8f08a','#3a2a10');geleia45('adubo_guano','#5a4a3a','#8a7a62','#2a2018');geleia45('adubo_rubro','#8a3a2a','#f28a7a','#3a1a10');geleia45('isca_geleia','#d8c090','#7aa6f2','#8a6a3a');
ic45('guano',(g,r,e)=>{e(16,22,10,6,'#3a3028');e(13,19,5,4,'#5a4a3a');e(20,18,4,3,'#4a3e32');r(11,17,2,1,'#8a7a62')});
ic45('asa_morcego',(g,r,e)=>{g.fillStyle='#4a2e40';g.beginPath();g.moveTo(4,10);g.lineTo(14,6);g.lineTo(28,12);g.lineTo(24,16);g.lineTo(28,22);g.lineTo(20,20);g.lineTo(16,26);g.lineTo(12,18);g.closePath();g.fill();g.strokeStyle='#a87a94';g.lineWidth=1;g.beginPath();g.moveTo(5,10);g.lineTo(27,12);g.moveTo(6,11);g.lineTo(20,20);g.stroke()});
ic45('olho_aranha',(g,r,e)=>{e(16,16,10,9,'#f4ecdc');e(17,16,6,6,'#a8203a');e(17,16,3,3,'#120808');r(19,12,2,2,'#fff');r(6,10,3,1,'#c86a7a');r(5,20,4,1,'#c86a7a')});
ic45('veu_visagem',(g,r,e)=>{g.fillStyle='rgba(200,236,244,.85)';g.beginPath();g.moveTo(6,8);g.quadraticCurveTo(16,2,26,8);g.lineTo(28,26);g.lineTo(23,22);g.lineTo(19,27);g.lineTo(15,22);g.lineTo(11,27);g.lineTo(8,22);g.lineTo(4,26);g.closePath();g.fill();r(11,13,3,3,'#3a5a6a');r(18,13,3,3,'#3a5a6a')});
ic45('faisca_azul',(g,r,e)=>{e(16,16,9,9,'rgba(90,200,255,.25)');g.fillStyle='#bfefff';g.beginPath();g.moveTo(16,4);g.lineTo(19,13);g.lineTo(28,16);g.lineTo(19,19);g.lineTo(16,28);g.lineTo(13,19);g.lineTo(4,16);g.lineTo(13,13);g.closePath();g.fill();e(16,16,3,3,'#ffffff')});
ic45('casco_cascudo',(g,r,e)=>{e(16,18,12,9,'#4e4a46');e(16,16,11,8,'#8e8780');e(16,14,8,5,'#c8c2ba');r(15,8,2,17,'#4e4a46');r(9,15,4,2,'#6e6862');r(19,15,4,2,'#6e6862')});
ic45('dente_minhocao',(g,r,e)=>{g.fillStyle='#f4ead0';g.beginPath();g.moveTo(10,6);g.lineTo(22,6);g.lineTo(18,28);g.lineTo(16,30);g.closePath();g.fill();g.fillStyle='#c8b890';g.fillRect(18,8,3,14);r(10,5,12,3,'#8a6a4a')});
ic45('manteiga',(g,r,e)=>{r(5,18,22,8,'#c8b898');r(7,11,18,9,'#ffe27a');r(7,11,18,2,'#fff2b0');r(20,12,4,7,'#e8c04a');r(5,25,22,2,'#8a7a5a')});
ic45('iogurte',(g,r,e)=>{r(9,8,14,19,'#f4f0e8');r(9,8,14,3,'#e8e0d0');r(8,6,16,3,'#c8a0d8');r(11,14,10,7,'#e8d8f0');r(9,26,14,2,'#b8b0a0')});
ic45('maionese',(g,r,e)=>{r(10,9,12,18,'#fff6d8');r(10,9,12,2,'#ffffff');r(9,6,14,4,'#e8a030');r(12,15,8,6,'#f0d060');r(10,26,12,2,'#c8b890')});
ic45('barriga_porco',(g,r,e)=>{r(5,10,22,13,'#f0b8b0');r(5,13,22,2,'#fff0ea');r(5,18,22,2,'#fff0ea');r(5,22,22,2,'#c88078')});
ic45('bacon',(g,r,e)=>{for(let k=0;k<3;k++){const y=8+k*7;r(4,y,24,5,'#a8402a');r(4,y+1,24,1,'#f4d0b0');r(4,y+3,24,1,'#e8b090')}});
ic45('ovo_pata',(g,r,e)=>{e(16,17,8,10,'#d8ecee');e(14,13,3,3,'#f4fcfc')});
ic45('pelo_coelho',(g,r,e)=>{e(16,18,10,7,'#e8e0d4');e(12,15,5,4,'#f4f0e8');e(21,16,4,3,'#d8cfc0')});
ic45('pe_coelho',(g,r,e)=>{e(16,20,6,8,'#e8e0d4');e(14,27,2,2,'#f4c0c8');e(18,27,2,2,'#f4c0c8');r(15,6,2,8,'#d8a030');e(16,6,3,2,'#f0c040')});
ic45('feltro',(g,r,e)=>{r(5,9,22,15,'#e8dcd0');r(5,9,22,2,'#fff8ee');r(7,13,18,1,'#d0c4b4');r(7,18,18,1,'#d0c4b4');r(5,23,22,2,'#b8a898')});
ic45('unguento_roxo',(g,r,e)=>{r(8,12,16,15,'#7a5a3a');r(6,8,20,5,'#8a3ad8');r(6,8,20,2,'#c08af2');r(10,17,12,6,'#e8dcc0');r(12,19,8,2,'#8a3ad8')});
ic45('amolar',(g,r,e)=>{r(4,16,24,8,'#6e6a66');r(4,16,24,2,'#a8a29a');g.fillStyle='#f4ead0';g.beginPath();g.moveTo(14,4);g.lineTo(22,4);g.lineTo(19,16);g.closePath();g.fill()});
ic45('pata',(g,r,e)=>{e(15,20,10,7,'#f8f6f0');e(22,12,5,5,'#f8f6f0');r(26,12,5,3,'#f0a020');r(22,10,2,2,'#1a1a1a');r(10,26,3,3,'#f0a020');r(17,26,3,3,'#f0a020')});
ic45('coelho',(g,r,e)=>{e(15,21,10,7,'#c8b8a4');e(22,15,5,5,'#c8b8a4');e(20,6,2,6,'#c8b8a4');e(24,6,2,6,'#b8a894');e(20,6,1,4,'#f4c0c8');r(23,14,2,2,'#1a1a1a');e(6,20,3,3,'#ffffff')});
ic45('acc_carapaca',(g,r,e)=>{e(16,17,12,11,'#4e4a46');e(16,16,10,9,'#8e8780');r(15,6,2,20,'#4e4a46');r(8,10,3,2,'#e8e0d0')});
ic45('acc_lampiao',(g,r,e)=>{r(14,3,4,4,'#4a4a52');r(9,7,14,3,'#4a4a52');r(10,10,12,14,'rgba(150,230,255,.5)');e(16,17,4,5,'#bfefff');r(9,24,14,3,'#4a4a52')});
ic45('acc_veu',(g,r,e)=>{g.fillStyle='rgba(220,244,250,.9)';g.beginPath();g.moveTo(6,10);g.quadraticCurveTo(16,2,26,10);g.lineTo(26,26);g.lineTo(6,26);g.closePath();g.fill();for(let k=0;k<4;k++)e(9+k*5,24,1.5,1.5,'#f7a8d0')});
ic45('acc_olhos',(g,r,e)=>{g.strokeStyle='#5a4a3a';g.lineWidth=1.2;g.beginPath();g.arc(16,10,11,.3,Math.PI-.3);g.stroke();for(const[x,y]of[[8,17],[16,21],[24,17]]){e(x,y,3.4,3.2,'#f4ecdc');e(x,y,1.6,1.6,'#a8203a')}});
ic45('acc_pe',(g,r,e)=>{g.strokeStyle='#c89a3a';g.lineWidth=1.2;g.beginPath();g.arc(16,9,8,.2,Math.PI-.2);g.stroke();e(16,21,5,7,'#e8e0d4');e(14,27,1.6,1.6,'#f4c0c8');e(18,27,1.6,1.6,'#f4c0c8')});

/* ---------- batedeira (máquina) ---------- */
MAQ['5']={id:'batedeira',nome:'Batedeira de manivela'};SOLIDS.add('5');
SPR_MAQ['5']=pxa(32,40,(g,p)=>{p(8,30,16,9,'#6e4a2a');p(6,28,20,3,'#946036');p(9,12,14,17,'#c8b8a0');p(9,12,14,3,'#e8dccc');p(11,16,10,10,'#a89880');p(14,6,4,7,'#56341c');p(17,5,9,3,'#56341c');p(24,5,3,6,'#2a1a0e');p(9,27,14,2,'#8a7a62')});
ART.ic_batedeira=ICONE_DE(SPR_MAQ['5']);
const BAT45={leite:['manteiga',480],leite_cabra:['iogurte',720],ovo_pata:['maionese',360]};
{const _um=usarMaquina;usarMaquina=function(i,tx,ty){const o=MAP.o[i];const it=S.inv[S.sel],b=it&&QBASE(it.id);
  /* bacon no defumador */
  if(o==='7'&&b==='barriga_porco'){const m=maq(i);if(m.out){return _um.apply(this,arguments)}
    if(contar('madeira')<1){toast('Falta lenha: precisa de 1 madeira na mochila pra fazer fumaça.');return}
    it.q--;if(it.q<=0)S.inv[S.sel]=null;tirar('madeira',1);m.in=b;m.out='bacon';m.n=1;m.pronto=tAbs()+960;sfx('pop');vib(10);crouch();toast(`Lenha acesa, porta fechada. Bacon defumado em ${faltaTxt(m)}.`);bar();return}
  if(o!=='5')return _um.apply(this,arguments);
  const m=maq(i),now=tAbs();
  if(m.out&&now>=m.pronto){ORIGEM=[tx*TS+8,ty*TS];if(!addItem(m.out,m.n||1)){toast('Mochila cheia!');return}sfx('moeda');vib(14);burst(tx*TS+8,ty*TS,14,['#ffe066','#ffffff','#f4e8c8'],{sp:.1,up:.08,life:600});xp('coleta',8);S.stats.artes=(S.stats.artes||0)+1;
    toast(`${(m.n||1)>1?m.n+'× ':''}${ITEMS[m.out].nome}!`);delete m.out;delete m.in;delete m.pronto;delete m.n;bar();return}
  if(m.out){toast(`${ITEMS[m.out].nome} pront${oa163(ITEMS[m.out].nome)} em ${faltaTxt(m)}.`);return}
  const rec=b&&BAT45[b];if(!rec){toast('A batedeira pede leite, leite de cabra ou ovo de pata.');return}
  const n=QNIV(it.id)===2?2:1;it.q--;if(it.q<=0)S.inv[S.sel]=null;m.in=b;m.out=rec[0];m.n=n;m.pronto=tAbs()+rec[1];sfx('pop');vib(10);crouch();
  burst(tx*TS+8,ty*TS+4,8,['#fffaf0','#f4e8c8'],{sp:.05,up:.05,life:450});toast(`Manivela girando... ${ITEMS[m.out].nome} em ${faltaTxt(m)}.`);bar()}}
{const _dmq=desenharMaquinas;desenharMaquinas=function(now,list){const r=_dmq.apply(this,arguments);try{if(MAP===S&&S.maq){const t=tAbs();for(const k in S.maq){const i=+k;if(S.o[i]!=='5')continue;const m=S.maq[k];if(!m.out||t>=m.pronto)continue;
  if(Math.random()<.03){const X=(i%MW)*TS,Y=(i/MW|0)*TS;burst(X+8,Y-6,1,['#fffaf0'],{w:1.5,h:1.5,sp:.01,up:.02,life:500})}}}}catch(e){}return r}}

/* ---------- receitas novas ---------- */
RECEITAS.push(
  {id:'batedeira',q:1,mat:{madeira:40,ferro:3,cobre:2},req:['coleta',4],d:'Manivela e pá de madeira. Leite vira manteiga, leite de cabra vira iogurte, ovo de pata vira maionese.'},
  {id:'adubo_geleia',q:3,mat:{geleia_verde:2,fibra:2},req:['coleta',2],d:'Geleia de gosma verde com fibra. Funciona igual ao adubo forte.'},
  {id:'adubo_guano',q:4,mat:{guano:3},req:['coleta',3],d:'Guano de morcego curtido: 4 adubos fortes.'},
  {id:'adubo_rubro',q:8,mat:{geleia_rubra:1,guano:2},req:['coleta',6],d:'Geleia rubra com guano: 8 adubos fortes de uma vez.'},
  {id:'isca_geleia',q:8,mat:{geleia_azul:1,fibra:1},req:['pesca',3],d:'Geleia azul na massa: 8 iscas.'},
  {id:'unguento_roxo',q:2,mat:{geleia_roxa:1,mel:1},req:['coleta',4],d:'Recupera 50 de vida.'},
  {id:'feltro',q:1,mat:{pelo_coelho:3},req:['coleta',3],d:'Pelo de coelho batido e prensado. Vende bem na capital.'},
  {id:'acc_carapaca',q:1,mat:{casco_cascudo:5,ferro:3},req:['guerreiro',15],d:'Acessório de costas: -10% de dano recebido.'},
  {id:'acc_olhos',q:1,mat:{olho_aranha:4,seda:3},req:['guerreiro',18],d:'Acessório de rosto: +8% de crítico.'},
  {id:'acc_lampiao',q:1,mat:{faisca_azul:3,brasa_fria:2,ferro:2},req:['guerreiro',25],d:'Acessório de costas: +6% de crítico.'},
  {id:'acc_veu',q:1,mat:{veu_visagem:1,seda:5,lagrima:1},req:['guerreiro',30],d:'Acessório de cabeça: -6% de dano recebido e +4% de crítico.'},
  {id:'acc_pe',q:1,mat:{pe_coelho:1,fibra:2},req:['coleta',2],d:'Acessório de rosto: +4% de colheita em dobro e +3% de crítico.'},
  {id:'amolar',q:1,mat:{dente_minhocao:1,pedra:10},req:['guerreiro',25],d:'Deixa seus golpes 10% mais fortes. Até 3 vezes.'});
/* adubo de geleia vale como adubo forte */
{const _a=addItem;addItem=function(id,q){if(id==='adubo_geleia'||id==='adubo_guano'||id==='adubo_rubro')id='adubo2';else if(id==='isca_geleia')id='massa_isca';return _a.call(this,id,q)}}

/* ---------- acessórios fabricados ---------- */
const AC45={
  carapaca:['Carapaça de cascudo','costas','grotesco',{defesa:.10},'-10% de dano recebido'],
  lampiao:['Lampião de faísca azul','costas','fofo',{crit:.06},'+6% de crítico'],
  veu:['Véu de visagem bordado','cabeca','fofo',{defesa:.06,crit:.04},'-6% de dano recebido, +4% de crítico'],
  olhos:['Colar de olhos de aranha','rosto','grotesco',{crit:.08},'+8% de crítico'],
  pe:['Amuleto de pé de coelho','rosto','fofo',{dupla:.04,crit:.03},'+4% de colheita em dobro, +3% de crítico']};
for(const id in AC45){const[n,s,e,b,bt]=AC45[id];EQ40[id]={n,s,e,b,bt,ok:r=>[!!(S.acc45&&S.acc45[id]),'Fabricar no Caderno']}}
{const _de=desenhaEq40;desenhaEq40=function(C,id,X,Y,dir,t,camada){if(!(id in AC45))return _de.apply(this,arguments);
  const lado=dir==='left'||dir==='right',costas=dir==='up',tras=camada==='tras',tudo=camada==='tudo';
  C.save();C.translate(X,Y);if(dir==='right')C.scale(-1,1);
  const p=(x,y,w,h,c)=>{C.fillStyle=c;C.fillRect(x,y,w,h)},el=(x,y,rx,ry,c,a)=>{C.fillStyle=c;C.beginPath();C.ellipse(x,y,rx,ry,a||0,0,7);C.fill()};
  const s=AC45[id][1];
  if(id==='veu'){const vl=(a)=>{C.globalAlpha=a;C.fillStyle='#e4f6fb';C.beginPath();C.moveTo(-5.4,-14.6);C.quadraticCurveTo(0,-17.6,5.4,-14.6);C.lineTo(6.4,-5.6);C.quadraticCurveTo(0,-4.6,-6.4,-5.6);C.closePath();C.fill();C.globalAlpha=1};
    if(costas){if(!tras||tudo)vl(.6)}else{if(tras||tudo)vl(.55);if(!tras||tudo){const xs=lado?[-4,-2.4,-.8,.8]:[-4.4,-2.6,-.8,1,2.8,4.6];for(const x of xs){el(x,-14,.55,.55,'#f7a8d0');el(x,-14,.22,.22,'#fff6c0')}}}
    C.restore();return}
  if(s==='costas'){const atras=!costas;if(!tudo&&atras!==tras){C.restore();return}
    if(id==='carapaca'){if(lado){el(-3,-4,2.4,3.4,'#4e4a46');el(-2.9,-4.2,2,3,'#8e8780');p(-3.2,-7,.5,6,'#4e4a46')}else{el(0,-3.8,4.8,3.6,'#4e4a46');el(0,-4,4.2,3.1,'#8e8780');el(0,-4.8,2.4,1.4,'#c8c2ba');p(-.3,-7.2,.6,6.4,'#4e4a46');p(-3.2,-3.6,1.4,.5,'#6e6862');p(1.8,-3.6,1.4,.5,'#6e6862')}}
    else{const sw=Math.sin(t/300)*.4,lx=lado?-3.4:(costas?-3.6:4.4);p(lx-.2,-8,.4,1.4,'#4a4a52');p(lx-1+sw,-6.7,2,.5,'#4a4a52');el(lx+sw,-5.3,1,1.3,'rgba(150,230,255,.6)');el(lx+sw,-5.3,.5,.7,'#e8fbff');
      C.globalAlpha=.22+.1*Math.sin(t/120);el(lx+sw,-5.3,2.6,2.6,'#7adfff');C.globalAlpha=1;p(lx-.9+sw,-4,1.8,.5,'#4a4a52')}}
  else if(tras&&!tudo){C.restore();return}
  else if(id==='olhos'||id==='pe'){if(!costas){const y=-6.2;C.strokeStyle=id==='pe'?'#d8a83a':'#6a5a4a';C.lineWidth=.3;C.beginPath();C.arc(0,y-1.6,2.1,.4,Math.PI-.4);C.stroke();
      if(id==='olhos'){for(const x of lado?[-.8]:[-1.4,0,1.4]){el(x,y,.6,.55,'#f4ecdc');el(x+.08,y,.28,.28,'#a8203a')}}else{el(lado?-.6:0,y+.3,.55,.8,'#e8e0d4');el(lado?-.6:0,y+.95,.28,.2,'#f4c0c8')}}}
  C.restore()}}
function vestir45(slot){const it=S.inv[slot];if(!it)return;const eq=ITEMS[it.id].eq45;if(!eq)return;S.acc45=S.acc45||{};S.acc45[eq]=1;if(--it.q<=0)S.inv[slot]=null;bar();try{checar40()}catch(e){}
  sfx('moeda');toast(`${AC45[eq][0]} guardad${oa163(AC45[eq][0])}. Vista em Status › Acessórios.`)}
function amolar45(slot){const it=S.inv[slot];if(!it)return;if((S.afia45||0)>=3){toast('A lâmina já está no fio máximo.');return}S.afia45=(S.afia45||0)+1;if(--it.q<=0)S.inv[slot]=null;bar();sfx('moeda');burst(S.px,S.py-10,10,['#ffffff','#f4ead0'],{sp:.08,up:.05,life:400});toast(`Lâmina amolada! Golpes +${S.afia45*10}% (de 30%).`)}
/* botão na mochila */
{const _rb=renderBag;renderBag=function(){const r=_rb.apply(this,arguments);try{const s=S.inv[BAGSEL];if(!s||BAGMV>=0)return r;const I=ITEMS[s.id]||{},a=$('bagActs');if(!a)return r;
  if(I.eq45&&!a.querySelector('[data-a=vest45]'))a.insertAdjacentHTML('afterbegin','<button class="btn go" data-a="vest45">Guardar no Status</button>');
  if(s.id==='amolar'&&!a.querySelector('[data-a=amo45]'))a.insertAdjacentHTML('afterbegin','<button class="btn go" data-a="amo45">Amolar</button>')}catch(e){}return r}}
$('dBody').addEventListener('click',e=>{const b=e.target.closest('#bagActs [data-a]');if(!b)return;const a=b.dataset.a;if(a!=='vest45'&&a!=='amo45')return;e.stopImmediatePropagation();sfx('tap');
  if(a==='vest45')vestir45(BAGSEL);else amolar45(BAGSEL);renderBag()},true);

/* ---------- bichos: dados, nível e bestiário ---------- */
const BEST45=[
  {n:'Gosma verde',onde:'Mina Velha, andares 1 a 10',lv:[1,10],dica:'Devagar e previsível. Bom pra treinar o combo do facão.',d:[['gosma',.6,1],['cobre',.15,1],['geleia_verde',.2,1]]},
  {n:'Gosma azul',onde:'Mina Velha, andares 11 a 20',lv:[11,20],dica:'Pula mais longe. Espere ela cair e bata.',d:[['gosma',.6,1],['ferro',.2,1],['geleia_azul',.2,1]]},
  {n:'Gosma roxa',onde:'Mina Velha, andares 21 a 30',lv:[21,30],dica:'Aguenta mais pancada. Role pra trás quando ela crescer.',d:[['gosma',.6,1],['ouro',.25,1],['geleia_roxa',.18,1]]},
  {n:'Gosma vermelha',onde:'Mina Velha, andar 31 pra baixo',lv:[31,99],dica:'Bate forte. Leve remédio.',d:[['gosma',.6,1],['cristal',.3,1],['geleia_rubra',.15,1]]},
  {n:'Morcego',onde:'Gruta da Cachoeira',lv:[12,30],dica:'Voa em zigue-zague. Ataque quando ele mergulhar.',d:[['gosma',.3,1],['guano',.4,1],['asa_morcego',.12,1]]},
  {n:'Aranha da caverna',onde:'Gruta da Cachoeira',lv:[15,32],dica:'Corte a teia antes. Espreitando, ela não se mexe.',d:[['seda',.7,'1-2'],['olho_aranha',.1,1]]},
  {n:'Visagem',onde:'Gruta da Cachoeira, no fundo',lv:[22,40],dica:'Só dá pra ferir quando ela aparece inteira.',d:[['lagrima',1,1],['veu_visagem',.06,1]]},
  {n:'Luz-errante',onde:'Gruta da Cachoeira, no fundo',lv:[26,45],dica:'Não deixe ela chegar perto, ou ela estoura em você.',d:[['brasa_fria',1,1],['faisca_azul',.15,1]]},
  {n:'Cascudo de pedra',onde:'Gruta da Cachoeira',lv:[30,50],dica:'Parece pedra. Acerte enquanto ele acorda.',d:[['ametista',.5,'1-2'],['cristal',.5,'1-2'],['pedra',1,3],['casco_cascudo',.3,1]]},
  {n:'Grande Minhoca',onde:'Mina Velha, a cada 25 andares',lv:[25,99],chefe:1,dica:'Só é vulnerável quando sai da terra.',d:[['escama_minhocao',1,1],['dente_minhocao',.5,1]]}];
const EXTRA45={0:[['geleia_verde',.2]],1:[['geleia_azul',.2]],2:[['geleia_roxa',.18]],3:[['geleia_rubra',.15]],4:[['guano',.4],['asa_morcego',.12]],5:[['olho_aranha',.1]],6:[['veu_visagem',.06]],7:[['faisca_azul',.15]],8:[['casco_cascudo',.3]],9:[['dente_minhocao',.5]]};
const B45=()=>{S.best45=S.best45||{};return S.best45};
const nvG45=()=>{try{return nv40(S.r40.gx||0).L}catch(e){return 1}};
function lvMob45(m){if(m.lv45)return m.lv45;const n=MAP.andar||1;let lv;
  if(m.boss||m.tipo===9)lv=n+5;else if(MAP.cav){const base={4:12,5:15,6:22,7:26,8:30}[m.tipo]||15;lv=base+(n-1)*2}else if(m.tipo<=3&&MAP.mina)lv=n;else lv=15;
  return m.lv45=Math.max(1,Math.min(99,lv))}
const corLv45=d=>d>=10?'#9ad870':d>=0?'#ffffff':d>=-5?'#ffd23a':'#ff5a4a';
/* dano: nível conta, amolar conta */
{const _f=ferir;ferir=function(m,dn,ux,uy,kb,stun){const lv=lvMob45(m),d=Math.max(-15,Math.min(30,nvG45()-lv));
  dn=dn*(1+d*.012)*(1+.1*(S.afia45||0))*(1+(nvG45()-1)*.004);
  const vivo=m.hp>0,r=_f.call(this,m,dn,ux,uy,kb,stun);
  if(vivo&&m.hp<=0)try{morreu45(m)}catch(e){}return r}}
{const _m=machucar;machucar=function(v,ux,uy){let lv=MAP&&MAP.mina?(MAP.cav?12+((MAP.andar||1)-1)*2:(MAP.andar||1)):15;if(MAP&&MAP.mobs){let bd=40;for(const m of MAP.mobs){const dd=Math.hypot(m.x-S.px,m.y-S.py);if(dd<bd){bd=dd;lv=lvMob45(m)}}}
  const d=Math.max(-15,Math.min(30,nvG45()-lv));return _m.call(this,v*(1-d*.01),ux,uy)}}
function morreu45(m){const t=m.boss?9:m.tipo,B=B45(),k=B[t]||(B[t]={k:0,hp:[1e9,0],dmg:[1e9,0],lv:[1e9,0]});const novo=!k.k;k.k++;
  k.hp=[Math.min(k.hp[0],m.max||m.hp0||1),Math.max(k.hp[1],m.max||m.hp0||1)];k.dmg=[Math.min(k.dmg[0],m.dmg||0),Math.max(k.dmg[1],m.dmg||0)];const lv=lvMob45(m);k.lv=[Math.min(k.lv[0],lv),Math.max(k.lv[1],lv)];
  const tx=m.x/TS-.5,ty=(m.y-14)/TS;for(const[id,p]of EXTRA45[t]||[])if(Math.random()<p)dar(id,1,tx,ty);
  if(novo&&BEST45[t])setTimeout(()=>toast(`Novo bicho no Bestiário: ${BEST45[t].n}. Veja em Status › Bestiário.`),600);
  if(k.k===10&&BEST45[t])setTimeout(()=>toast(`${BEST45[t].n}: 10 abatidos. Agora você sabe a chance de cada item.`),900)}
/* nível em cima da barrinha de vida */
{const _dd=window.desenharDano44;window.desenharDano44=function(now){_dd(now);try{if(!MAP||!MAP.mobs)return;const c=ctx;c.save();c.font='700 4px "Fira",sans-serif';c.textAlign='center';c.lineJoin='round';
  for(const m of MAP.mobs){if(!m.hp0||m.hp<=0||!(m.hit&&now-m.hit<3000))continue;const lv=lvMob45(m),d=nvG45()-lv,x=Math.round(m.x),y=Math.round(m.y+10);c.globalAlpha=now-m.hit>2600?(3000-(now-m.hit))/400:1;
    const tx='Nv '+lv;c.lineWidth=1.6;c.strokeStyle='#1a0e08';c.strokeText(tx,x,y);c.fillStyle=corLv45(d);c.fillText(tx,x,y)}c.restore()}catch(e){}}}

/* ---------- bestiário ---------- */
function iconeMob45(t){const c=document.createElement('canvas');c.width=c.height=48;const g=c.getContext('2d');g.imageSmoothingEnabled=false;
  if(t<=3){const C=GOSMA_COR[t];g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(24,40,14,4,0,0,7);g.fill();g.fillStyle=C[2];g.beginPath();g.ellipse(24,30,15,11,0,0,7);g.fill();g.fillStyle=C[0];g.beginPath();g.ellipse(24,28,14,10,0,0,7);g.fill();
    g.fillStyle=C[1];g.beginPath();g.ellipse(19,24,5,3,0,0,7);g.fill();g.fillStyle='#141414';g.fillRect(18,28,3,4);g.fillRect(27,28,3,4);g.fillStyle='#fff';g.fillRect(18,28,1,1);g.fillRect(27,28,1,1);return c}
  if(t===9){for(let k=5;k>=0;k--){g.fillStyle=k%2?'#8a5a4a':'#a8705a';g.beginPath();g.ellipse(8+k*6,34-Math.sin(k)*6,7,6,0,0,7);g.fill()}g.fillStyle='#f4ead0';for(let k=0;k<4;k++)g.fillRect(4+k*3,30,2,4);return c}
  const nomes={4:/morcego/i,5:/aranha/i,6:/visag/i,7:/luz|errante|wisp/i,8:/cascudo/i}[t];const k=Object.keys(ART).find(x=>nomes&&nomes.test(x)&&ART[x]&&ART[x].width);
  if(k){const im=ART[k],s=Math.min(40/im.width,40/im.height);g.drawImage(im,24-im.width*s/2,44-im.height*s,im.width*s,im.height*s)}else{g.fillStyle=COR_ESP[t]?COR_ESP[t][0]:'#888';g.beginPath();g.arc(24,26,12,0,7);g.fill()}return c}
let MOBIC45={};
function abrirBest45(){const B=B45();if(!$('mBest45')){const d=document.createElement('div');d.id='mBest45';d.className='modal hide';
    d.innerHTML='<div class="card panel best45"><div class="bh45"><h2>Bestiário</h2><button class="btn no" data-x45>Fechar</button></div><p class="dica" id="b45s"></p><div id="b45L"></div></div>';document.body.appendChild(d);
    const st=document.createElement('style');st.textContent=`.best45{max-width:640px;width:94vw;max-height:88vh;overflow:auto}.bh45{display:flex;align-items:center;justify-content:space-between;gap:8px}
#b45L{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:8px}.mb45{display:flex;gap:9px;background:rgba(0,0,0,.06);border-radius:10px;padding:8px;border:1px solid rgba(0,0,0,.08)}
.mb45 canvas{width:52px;height:52px;image-rendering:pixelated;flex:none;background:radial-gradient(circle,#3a2a20,#1e140e);border-radius:8px}.mb45.nao canvas{filter:brightness(0) opacity(.55)}
.mb45 b{display:block;font-size:14px}.mb45 small{display:block;opacity:.8;line-height:1.35}.mb45 .dr45{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px}
.bh45 .btn{width:auto!important;flex:none;padding:6px 16px;margin:0}.dr45 span{display:inline-flex;align-items:center;gap:3px;background:rgba(0,0,0,.28);border-radius:6px;padding:1px 5px 1px 2px;font-size:11.5px}.dr45 img{width:16px;height:16px;image-rendering:pixelated}
.chefe45{color:#b0283c;font-weight:800}`;document.head.appendChild(st);
    d.addEventListener('click',e=>{if(e.target.closest('[data-x45]')||e.target===d){sfx('tap');fechar('mBest45')}})}
  const vistos=BEST45.filter((_,t)=>B[t]&&B[t].k).length,tot=Object.values(B).reduce((a,b)=>a+(b.k||0),0);
  $('b45s').textContent=`${vistos} de ${BEST45.length} bichos conhecidos · ${tot} abatidos · você é Guerreiro nível ${nvG45()}. A chance de cada item aparece depois de 10 abatidos.`;
  $('b45L').innerHTML=BEST45.map((b,t)=>{const k=B[t];if(!k||!k.k)return`<div class="mb45 nao" data-t="${t}"><canvas data-c="${t}" width="48" height="48"></canvas><div><b>???</b><small>${b.onde}</small><small>Nível ${b.lv[0]}${b.lv[1]<99?'–'+b.lv[1]:'+'}</small></div></div>`;
    const sabe=k.k>=10,nv=nvG45(),dif=nv-b.lv[0];const fac=dif>=10?'Fácil pra você':dif>=0?'Do seu tamanho':dif>=-5?'Difícil':'Muito perigoso';
    return`<div class="mb45"><canvas data-c="${t}" width="48" height="48"></canvas><div><b>${b.n}${b.chefe?' <span class="chefe45">chefe</span>':''}</b>
      <small><span>${b.onde}</span> · <span>Nível ${b.lv[0]}${b.lv[1]<99?'–'+b.lv[1]:'+'}</span> · <span style="color:${dif>=10?'#3a8a2a':dif>=0?'inherit':dif>=-5?'#a87a00':'#b0283c'};font-weight:700">${fac}</span></small>
      <small><span>Vida ${Math.round(k.hp[0])}${k.hp[1]>k.hp[0]?'–'+Math.round(k.hp[1]):''}</span> · <span>Força ${k.dmg[0]}${k.dmg[1]>k.dmg[0]?'–'+k.dmg[1]:''}</span> · <span>Fácil a partir do Guerreiro nível ${b.lv[0]+10}</span> · <span>${k.k} abatido${k.k>1?'s':''}</span></small>
      <div class="dr45">${b.d.map(([id,p,q])=>`<span><img src="${iconURL(id)}" alt=""><i style="font-style:normal">${ITEMS[id]?ITEMS[id].nome:id}</i>${q!==1?' ×'+q:''} · ${sabe?Math.round(p*100)+'%':'?%'}</span>`).join('')}</div>
      <small><i>${b.dica}</i></small></div></div>`}).join('');
  for(const c of $('b45L').querySelectorAll('canvas[data-c]')){const t=+c.dataset.c;const ic=MOBIC45[t]||(MOBIC45[t]=iconeMob45(t));const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(ic,0,0)}
  abrir('mBest45')}
{const _h=html40;html40=function(){return '<button class="btn go" style="margin:0 0 8px" onclick="sfx(\'tap\');abrirBest45()">📖 Bestiário: bichos, níveis e drops</button>'+_h.apply(this,arguments)}}
/* ---------- pata e coelho no galinheiro ---------- */
const NOMES45={pata:['Quaquá','Dona Pata','Patrícia','Pipa'],coelho:['Algodão','Paçoca','Orelha','Neve']};
function ovoDe45(g){if(g&&g.esp==='pata')return'ovo_pata';if(g&&g.esp==='coelho')return Math.random()<.06?'pe_coelho':'pelo_coelho';return'ovo'}
function loja45(ex){if(!S.coop)return ex;const n=e=>S.galinhas.filter(g=>g.esp===e).length,tot=S.galinhas.length;
  if(n('pata')<2&&tot<8)ex.push(['pata','Pata',3000,{},'Bota ovo de pata. Na batedeira vira maionese.']);
  if(n('coelho')<2&&tot<8)ex.push(['coelho','Coelho',4500,{},'Solta pelo macio. Às vezes, um pé de coelho.']);
  return ex}
function compra45(x){if(x==='pata'||x==='coelho'){const L=NOMES45[x],nm=L[S.galinhas.filter(g=>g.esp===x).length%L.length];S.galinhas.push({nome:nm,afeto:0,afagou:false,esp:x});try{chInit()}catch(e){}toast(`${nm} chegou na fazenda!`);return true}
  if(x==='barriga_porco'){if(!addItem('barriga_porco',1)){toast('Mochila cheia!');S.dinheiro+=90;return true}toast('Barriga de porco na mochila. Leve pro defumador.');return true}return false}
/* desenho */
function pataSpr(g,pose,f){const an=pose==='a',ph=f/4*Math.PI*2,bob=an?Math.abs(Math.sin(ph))*1.2:0,ci=pose==='c',ba=pose==='b',y=-bob-(ba?2:0);
  const pe=(x,o)=>{const s=an?Math.sin(ph+o)*3:0;g.strokeStyle='#e88a20';g.lineWidth=1.6;g.lineCap='round';g.beginPath();g.moveTo(x,y-8);g.lineTo(x+s,-1.2);g.stroke();g.fillStyle='#f0a030';g.beginPath();g.ellipse(x+s+1.2,-.9,2.4,1,0,0,7);g.fill()};
  if(!ba){pe(-2,Math.PI);pe(1.5,0)}
  g.fillStyle='#e8e4dc';g.beginPath();g.moveTo(-9,y-13);g.lineTo(-14,y-17);g.lineTo(-10,y-10);g.closePath();g.fill();
  g.fillStyle='#fbfaf6';g.beginPath();g.ellipse(-1,y-12,10,6.5,-.05,0,7);g.fill();g.fillStyle='#e8e4dc';g.beginPath();g.ellipse(-1,y-8.5,8.5,2.5,0,0,7);g.fill();
  g.fillStyle='#ece8e0';if(ba){g.beginPath();g.moveTo(-3,y-14);g.lineTo(-11,y-24);g.lineTo(0,y-12);g.closePath();g.fill()}else{g.beginPath();g.ellipse(-3,y-12.5,6,3.4,-.15,0,7);g.fill()}
  const cx=ci?6.5:5+(an?Math.sin(ph)*1.2:0),cy=ci?y-5:y-20;g.fillStyle='#fbfaf6';g.beginPath();g.moveTo(3,y-15);g.lineTo(cx-2,cy);g.lineTo(cx+2,cy+2);g.lineTo(6.5,y-11);g.closePath();g.fill();
  g.beginPath();g.ellipse(cx,cy,3.4,3.2,0,0,7);g.fill();g.fillStyle='#f0a030';g.beginPath();g.ellipse(cx+4.2,cy+.8,2.8,1.2,0,0,7);g.fill();g.fillStyle='#1a1a1a';g.fillRect(cx+.6,cy-1.4,1.3,1.3)}
function coelhoSpr(g,pose,f){const an=pose==='a',ph=f/4*Math.PI*2,pulo=an?Math.max(0,Math.sin(ph))*4:0,y=-pulo,ci=pose==='c';
  g.fillStyle='#b8a894';g.beginPath();g.ellipse(-2,-2+y*0+(-pulo),5,2.4,0,0,7);g.fill();
  g.fillStyle='#c8b8a4';g.beginPath();g.ellipse(-1,y-8,8.5,6.5,0,0,7);g.fill();g.fillStyle='#ffffff';g.beginPath();g.arc(-9,y-9,2.6,0,7);g.fill();
  g.fillStyle='#d8ccbc';g.beginPath();g.ellipse(-1,y-5,6,2.6,0,0,7);g.fill();
  const cx=ci?6:5,cy=ci?y-7:y-13;g.fillStyle='#c8b8a4';g.beginPath();g.ellipse(cx,cy,4,3.6,0,0,7);g.fill();
  const or=(x,a,cor,cin)=>{g.save();g.translate(cx+x,cy-2.5);g.rotate(a);g.fillStyle=cor;g.beginPath();g.ellipse(0,-5,1.6,5,0,0,7);g.fill();g.fillStyle=cin;g.beginPath();g.ellipse(0,-5,.7,3.6,0,0,7);g.fill();g.restore()};
  or(-1.4,-.35+(an?Math.sin(ph)*.15:0),'#b8a894','#e8b8bc');or(1,-.1,'#c8b8a4','#f4c0c8');
  g.fillStyle='#1a1a1a';g.fillRect(cx+1.2,cy-1,1.3,1.3);g.fillStyle='#f4a0a8';g.fillRect(cx+3.4,cy+.6,1.2,1)}
{const _gc=galCanvas;galCanvas=function(cor,pose,f){const gl=S.galinhas&&S.galinhas[cor],e=gl&&gl.esp;if(!e)return _gc.apply(this,arguments);
  const k='45'+e+pose+f;if(GALSPR[k])return GALSPR[k];const c=document.createElement('canvas');c.width=40;c.height=40;const g=c.getContext('2d');g.translate(20,36);(e==='pata'?pataSpr:coelhoSpr)(g,pose,f);return GALSPR[k]=nitido(c)}}
{const _ci=ciInit;ciInit=function(){const r=_ci.apply(this,arguments);try{const M=MAP;for(const c of CI)if(c.k>=4){c.x=(M.ox+1.5+(c.k-4)*1.8)*TS;c.y=(M.oy+3.6)*TS}}catch(e){}return r}}
/* coisas no chão do galinheiro */
{const mk=(id,f)=>{const b=ART.ovo_chao;if(!b)return;const c=document.createElement('canvas');c.width=b.width;c.height=b.height;const g=c.getContext('2d');g.imageSmoothingEnabled=false;f(g,c.width,c.height);ART['chao45_'+id]=c};
  const prep=()=>{if(!ART.ovo_chao||ART.chao45_ovo_pata)return;
    mk('ovo_pata',(g,w,h)=>{g.drawImage(ART.ovo_chao,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(150,210,220,.45)';g.fillRect(0,0,w,h)});
    mk('pelo_coelho',(g,w,h)=>{g.fillStyle='#e8e0d4';g.beginPath();g.ellipse(w/2,h*.62,w*.42,h*.3,0,0,7);g.fill();g.fillStyle='#f8f4ee';g.beginPath();g.ellipse(w*.4,h*.52,w*.2,h*.16,0,0,7);g.fill()});
    mk('pe_coelho',(g,w,h)=>{g.fillStyle='#e8e0d4';g.beginPath();g.ellipse(w/2,h*.55,w*.24,h*.36,0,0,7);g.fill();g.fillStyle='#f4c0c8';g.fillRect(w*.38,h*.8,w*.1,h*.08);g.fillRect(w*.54,h*.8,w*.1,h*.08)})};
  const _u=update;update=function(dt){try{prep()}catch(e){}return _u.apply(this,arguments)}}
{const _al=abrirLoja;abrirLoja=function(full){const r=_al.apply(this,arguments);try{if(full&&(LOJA31||'antonio')==='antonio')addSecao31('Do açougue da capital',[{id:'barriga_porco',nome:'Barriga de porco',p:90,d:'Do açougue da capital. No defumador vira bacon.',fn:compraItem('barriga_porco',1)}])}catch(e){}return r}}
window.ovoDe45=ovoDe45;window.loja45=loja45;window.compra45=compra45;window.abrirBest45=abrirBest45;
