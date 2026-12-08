/* ================= roupa41: segunda leva — roupas inteiras que trocam a cor do boneco, arma pendurada nas costas e mais 15 enfeites ================= */
SLOT40.roupa='Roupa';
const RP41={
 chita:{n:'Vestido de chita',e:'fofo',pal:{shirt:'#f27aa0',shirtS:'#c85478',pants:'#f27aa0',pantsD:'#c85478',pantsL:'#ff9ab8',boot:'#f4e0d0',bootD:'#c8a898'},b:{enMax:5,dupla:.02},bt:'+5 energia, +2% colheita em dobro',ok:r=>[r.c.colh>=80,`Colher 80 plantas (${Math.min(80,r.c.colh)}/80)`]},
 jardineira:{n:'Jardineira lilás',e:'fofo',pal:{shirt:'#f4eef8',shirtS:'#d0c8dc',pants:'#a88ad8',pantsD:'#8466b8',pantsL:'#c8aef0',boot:'#7a5a48',bootD:'#5a3e30'},b:{xpF:.06},bt:'+6% exp. Fazendeiro',ok:r=>[nv40(r.fx).L>=20,'Fazendeiro nível 20']},
 pijama:{n:'Pijama de nuvem',e:'fofo',pal:{shirt:'#a8d4f4',shirtS:'#80b0d8',pants:'#a8d4f4',pantsD:'#80b0d8',pantsL:'#cce8ff',boot:'#f4f4f8',bootD:'#c8c8d4'},b:{poupa:.04},bt:'+4% de não gastar energia',ok:r=>[r.c.peixes>=25,`Pescar 25 peixes (${Math.min(25,r.c.peixes)}/25)`]},
 moletom:{n:'Moletom de ursinho',e:'fofo',pal:{shirt:'#c89a6a',shirtS:'#a07648',pants:'#6a5a4a',pantsD:'#4a3e32',pantsL:'#8a7a68',boot:'#f0e4d4',bootD:'#c8b8a4'},b:{enMax:12},bt:'+12 energia máx.',ok:r=>[nv40(r.fx).L>=50,'Fazendeiro nível 50']},
 cascudo:{n:'Couraça de cascudo',e:'grotesco',pal:{shirt:'#7e766c',shirtS:'#58524a',pants:'#4a443e',pantsD:'#34302a',pantsL:'#6a625a',boot:'#2a2622',bootD:'#1a1614'},b:{defesa:.06},bt:'-6% dano recebido',ok:r=>[r.c.mortos>=50,`Derrotar 50 bichos (${Math.min(50,r.c.mortos)}/50)`]},
 trapo:{n:'Trapos de assombração',e:'grotesco',pal:{shirt:'#5a6a4a',shirtS:'#3e4a32',pants:'#4a4038',pantsD:'#2e2822',pantsL:'#5e544a',boot:'#3a3028',bootD:'#221c16'},b:{xpG:.06},bt:'+6% exp. Guerreiro',ok:r=>[nv40(r.gx).L>=20,'Guerreiro nível 20']},
 gibao:{n:'Gibão de tropeiro',e:'grotesco',pal:{shirt:'#7a4a2a',shirtS:'#5a3418',pants:'#4a3a2a',pantsD:'#32261a',pantsL:'#5e4a36',boot:'#3a2414',bootD:'#22140a'},b:{dano:.06,enMax:6},bt:'+6% dano, +6 energia',ok:r=>[(S.cavFundo||0)>=12,'Chegar ao fundo da Caverna da Cachoeira']},
 ossos:{n:'Armadura de ossos',e:'grotesco',pal:{shirt:'#2a2628',shirtS:'#1a1618',pants:'#2a2628',pantsD:'#1a1618',pantsL:'#3a3638',boot:'#e8e0cc',bootD:'#b8ae98'},b:{defesa:.08,dano:.05},bt:'-8% dano recebido, +5% dano',ok:r=>[r.c.andar>=60,`Chegar ao Abismo de Cristal, andar 60 (${r.c.andar}/60)`]}};
for(const id in RP41){const q=RP41[id];EQ40[id]={n:q.n,s:'roupa',e:q.e,b:q.b,bt:q.bt,ok:q.ok,pal:q.pal}}
const NV41={
 tiara:['Tiara de estrelinhas','cabeca','fofo',{xpF:.04},'+4% exp. Fazendeiro',r=>[nv40(r.fx).L>=8,'Fazendeiro nível 8']],
 gorro:['Gorro de pompom','cabeca','fofo',{enMax:5},'+5 energia máx.',r=>[S.est===3||(S.ano||1)>1,'Passar um inverno na serra']],
 flor:['Flor de hibisco','cabeca','fofo',{dupla:.03},'+3% colheita em dobro',r=>[r.c.colh>=300,`Colher 300 plantas (${Math.min(300,r.c.colh)}/300)`]],
 purpurina:['Bochechas de purpurina','rosto','fofo',{xpF:.05,xpG:.03},'+5% / +3% exp.',r=>[nv40(r.fx).L>=30,'Fazendeiro nível 30']],
 bigode:['Bigodão de mentira','rosto','fofo',{poupa:.04},'+4% de não gastar energia',r=>[r.c.peixes>=100,`Pescar 100 peixes (${Math.min(100,r.c.peixes)}/100)`]],
 balao:['Balão de coração','costas','fofo',{enMax:8},'+8 energia máx.',r=>[nv40(r.fx).L>=60,'Fazendeiro nível 60']],
 raposa:['Cauda de raposa','costas','fofo',{xpF:.08,poupa:.03},'+8% exp. Fazendeiro, +3% poupar energia',r=>[nv40(r.fx).L>=75,'Fazendeiro nível 75']],
 capacete:['Capacete de mineiro','cabeca','grotesco',{xpG:.05},'+5% exp. Guerreiro',r=>[r.c.andar>=15,`Chegar ao andar 15 (${r.c.andar}/15)`]],
 espinhos:['Coroa de espinhos','cabeca','grotesco',{dano:.08},'+8% de dano',r=>[r.c.mortos>=200,`Derrotar 200 bichos (${Math.min(200,r.c.mortos)}/200)`]],
 boi:['Crânio de boi','cabeca','grotesco',{dano:.1,defesa:.05},'+10% dano, -5% dano recebido',r=>[nv40(r.gx).L>=50,'Guerreiro nível 50']],
 gas:['Máscara de gás da Fornalha','rosto','grotesco',{defesa:.08},'-8% dano recebido',r=>[r.c.andar>=45,`Chegar ao andar 45 (${r.c.andar}/45)`]],
 cicatriz:['Cicatriz costurada','rosto','grotesco',{crit:.05},'+5% de crítico',r=>[nv40(r.gx).L>=35,'Guerreiro nível 35']],
 aljava:['Aljava de ossos','costas','grotesco',{crit:.05,dano:.04},'+5% crítico, +4% dano',r=>[nv40(r.gx).L>=60,'Guerreiro nível 60']],
 corvo:['Asas de corvo esfarrapadas','costas','grotesco',{crit:.07},'+7% de crítico',r=>[nv40(r.gx).L>=75,'Guerreiro nível 75']],
 casco:['Casco de cascudo com espinhos','costas','grotesco',{defesa:.12},'-12% dano recebido',r=>[r.c.mortos>=600,`Derrotar 600 bichos (${Math.min(600,r.c.mortos)}/600)`]]};
for(const id in NV41){const[n,s,e,b,bt,ok]=NV41[id];EQ40[id]={n,s,e,b,bt,ok}}
/* ---------- a roupa troca as cores do boneco (repinta os quadros do personagem, como a criação de personagem faz) ---------- */
const CALCA41=['#5a8ad4','#2a4688','#1a2a52'],BOTA41=['#cfa26c','#ad784a','#86502e','#56301a','#2a170c'];
const tom41=(h,k)=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)).map(v=>k<1?v*k:v+(255-v)*(k-1));return'#'+c.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('')};
let ROUPA41_CUR=undefined;
function aplicaRoupa41(forca){const r=S.r40;const id=r&&r.eq&&r.eq.roupa&&r.tem[r.eq.roupa]?r.eq.roupa:null;if(id===ROUPA41_CUR&&!forca)return;ROUPA41_CUR=id;
  try{const v=S.visual||visualPadrao(),base=EU_BASE[v.estilo]&&Object.keys(EU_BASE[v.estilo]).length?EU_BASE[v.estilo]:EU_BASE.menino;if(!base||!Object.keys(base).length)return;
    const pares=[[VIS.cabelo.castanho,VIS.cabelo[v.cabelo]],[VIS.pele.clara,VIS.pele[v.pele]]];
    if(id){const q=RP41[id].pal;pares.push([VIS.roupa.vermelha,[tom41(q.shirt,.45),tom41(q.shirt,.72),q.shirt,tom41(q.shirt,1.28),tom41(q.shirt,1.5)]]);pares.push([CALCA41,[tom41(q.pants,1.2),q.pants,tom41(q.pants,.6)]]);pares.push([BOTA41,[tom41(q.boot,1.4),tom41(q.boot,1.15),q.boot,tom41(q.boot,.6),tom41(q.boot,.32)]])}
    else pares.push([VIS.roupa.vermelha,VIS.roupa[v.roupa]]);
    const mapa=mapaDe(pares);for(const k in base)ART['eu_'+k]=trocaPaleta(base[k],mapa);for(const k in ICON)if(k.startsWith('eu'))delete ICON[k]}catch(e){console.error(e)}}
{const _av=aplicarVisual;aplicarVisual=function(v){const r=_av.apply(this,arguments);try{if(S.r40&&S.r40.eq&&S.r40.eq.roupa)aplicaRoupa41(true)}catch(e){}return r}}
/* ---------- arma pendurada nas costas: a melhor que você carrega ---------- */
function armaCostas41(){const tem=id=>S.inv.some(s=>s&&s.id===id);if(P.swingItem&&ARMAS[P.swingItem])return null;return tem('marreta')?'marreta':tem('facao')?'facao':tem('estilingue')?'estilingue':null}
eqLista40=r=>{aplicaRoupa41();const l=[r.eq.cabeca,r.eq.rosto,r.eq.costas,r.eq.roupa].filter(k=>k&&r.tem[k]);const a=armaCostas41();if(a)l.push('#'+a);return l};
/* ---------- desenhos ---------- */
{const _de=desenhaEq40;desenhaEq40=function(C,id,X,Y,dir,t,camada){if(!(id in NV41)&&!(id in RP41)&&id[0]!=='#')return _de.apply(this,arguments);
  const lado=dir==='left'||dir==='right',costas=dir==='up',tras=camada==='tras',tudo=camada==='tudo';
  C.save();C.translate(X,Y);if(dir==='right')C.scale(-1,1);
  const p=(x,y,w,h,c)=>{C.fillStyle=c;C.fillRect(x,y,w,h)},el=(x,y,rx,ry,c,a)=>{C.fillStyle=c;C.beginPath();C.ellipse(x,y,rx,ry,a||0,0,7);C.fill()},
    poly=(c,...q)=>{C.fillStyle=c;C.beginPath();C.moveTo(q[0],q[1]);for(let i=2;i<q.length;i+=2)C.lineTo(q[i],q[i+1]);C.closePath();C.fill()},
    ln=(c,w,...q)=>{C.strokeStyle=c;C.lineWidth=w;C.beginPath();C.moveTo(q[0],q[1]);for(let i=2;i<q.length;i+=2)C.lineTo(q[i],q[i+1]);C.stroke()};
  const fim=()=>C.restore();
  /* coisas das costas: atrás do corpo quando ele está de frente ou de lado, na frente quando está de costas */
  const nasCostas=(id[0]==='#')||(NV41[id]&&NV41[id][1]==='costas'&&id!=='balao');
  if(nasCostas&&!tudo&&(!costas)!==tras){fim();return}
  if(!nasCostas&&tras&&!tudo){fim();return}
  if(id==='#marreta'){if(costas){ln('#7a5230',1,-3.5,-1.5,3.5,-9.5);p(2,-11.4,4,2.6,'#6a6a72');p(2,-11.4,4,.6,'#9a9aa4')}else{ln('#7a5230',1,-5.8,-12.5,-3,-5);p(-7.6,-14,3.6,2.4,'#6a6a72');p(-7.6,-14,3.6,.5,'#9a9aa4')}fim();return}
  if(id==='#facao'){if(costas){ln('#5a3a1e',1,2.6,-2.5,1.6,-4.5);poly('#c8ccd4',1.4,-4.6,2.1,-4.4,-2.2,-11.8,-3.2,-12.2)}else{ln('#5a3a1e',1,5,-6,5.6,-7.8);poly('#c8ccd4',5.3,-8,6,-7.8,7.6,-13,6.6,-13.4)}fim();return}
  if(id==='#estilingue'){const x=costas?2.4:lado?-3.6:3.8;ln('#7a5230',.6,x,-3.2,x,-4.6,x-.8,-5.8);ln('#7a5230',.6,x,-4.6,x+.8,-5.8);fim();return}
  /* roupas: detalhes por cima da cor */
  if(id in RP41){const pl=RP41[id].pal;if(lado&&!tudo){C.translate(-.4,0);C.scale(.66,1)}if(tudo){p(-4.4,-7,8.8,4.4,pl.shirt);p(-4.4,-7,8.8,.6,pl.shirtS);p(-3.6,-2.6,3.2,2.2,pl.pants);p(.4,-2.6,3.2,2.2,pl.pants);p(-3.6,-.4,3.2,1,pl.boot);p(.4,-.4,3.2,1,pl.boot)}else if(costas&&id!=='ossos'&&id!=='cascudo'){fim();return}
    if(id==='chita'){for(const[x,y]of[[-3,-6],[1,-5.5],[-1,-4],[3,-3.6],[-3.4,-3],[2,-6.4],[-.6,-2.2],[2.6,-2]])if(!lado||x<1){p(x,y,.7,.7,'#fff4b0');p(x+.2,y+.2,.3,.3,'#f8a030')}}
    else if(id==='jardineira'){p(-2.8,-6.8,.8,3.6,'#8466b8');p(2,-6.8,.8,3.6,'#8466b8');p(-2.6,-3.6,5.2,1.4,'#a88ad8');p(-1,-3.2,2,.9,'#8466b8');p(-2.4,-5,.5,.5,'#f4cc54');p(2.2,-5,.5,.5,'#f4cc54')}
    else if(id==='pijama'){for(const[x,y]of[[-3,-5.6],[1.4,-6],[-1,-3.6],[2.6,-3.8],[-2.6,-1.8],[1,-1.6]]){el(x,y,.8,.45,'#ffffff');el(x+.5,y-.2,.5,.35,'#ffffff')}}
    else if(id==='moletom'){if(!lado){el(-3.6,-7.4,1,1,'#a07648');el(3.6,-7.4,1,1,'#a07648')}p(-1.8,-4.2,3.6,1.5,'#a07648');p(-.2,-6.6,.3,2.2,'#f0e4d4')}
    else if(id==='cascudo'){for(let k=0;k<3;k++)ln('#3e3832',.35,-4.2,-6.4+k*1.5,4.2,-6.4+k*1.5);ln('#3e3832',.35,0,-6.8,0,-2.6);p(-4.6,-7.2,1.6,1.2,'#9e968c');p(3,-7.2,1.6,1.2,'#9e968c')}
    else if(id==='trapo'){for(const[x,y,w]of[[-3.8,-5.2,1.4],[1.6,-3.8,1.6],[-1,-6.2,1]])p(x,y,w,.9,'#2e3624');for(const x of[-4,-2.4,-.8,.8,2.4,3.6])poly('#3e4a32',x,-2.6,x+.8,-2.6,x+.3,-1.6);p(1.8,-5.8,.4,.4,'#c8d0a0')}
    else if(id==='gibao'){p(-4.4,-3.2,8.8,.8,'#2a1a0c');p(-.6,-3.3,1.2,1,'#c8a040');for(let k=0;k<3;k++)p(-.2,-6.4+k*1,.4,.4,'#c8a040');ln('#5a3418',.3,-3.6,-6.8,-2,-3.4);ln('#5a3418',.3,3.6,-6.8,2,-3.4)}
    else if(id==='ossos'){if(costas){p(-.4,-6.8,.8,4.4,'#e8e0cc');for(let k=0;k<4;k++)p(-2.6,-6.4+k*1,5.2,.45,'#e8e0cc')}else{p(-.35,-6.8,.7,4.2,'#e8e0cc');for(let k=0;k<4;k++){p(-3.6,-6.4+k*1,3,.45,'#e8e0cc');if(!lado)p(.6,-6.4+k*1,3,.45,'#e8e0cc')}el(-4.2,-6.9,1.2,.8,'#e8e0cc');if(!lado)el(4.2,-6.9,1.2,.8,'#e8e0cc')}}
    fim();return}
  /* cabeça */
  if(id==='tiara'){for(const[x,y,s]of[[-2.6,-17.6,.9],[0,-18.4,1.2],[2.6,-17.6,.9]]){poly('#ffe060',x,y-s,x+s*.3,y-s*.3,x+s,y,x+s*.3,y+s*.3,x,y+s,x-s*.3,y+s*.3,x-s,y,x-s*.3,y-s*.3);p(x-.15,y-.15,.3,.3,'#fffbe0')}ln('#f0c0e0',.35,-3.6,-16.6,0,-17.2,3.6,-16.6)}
  else if(id==='gorro'){el(0,-14.6,7.3,3.2,'#d84a4a');for(let k=-6;k<=6;k+=2)p(k-.5,-17.2+Math.abs(k)*.18,1,4.4-Math.abs(k)*.3,'#f4ece0');p(-7,-13.4,14,1.4,'#f4ece0');el(0,-18.8,1.5,1.4,'#ffffff');el(-.4,-19.2,.6,.5,'#f8f8ff')}
  else if(id==='flor'){const x=costas?3:lado?1.8:-4.2,y=-14.8;for(let k=0;k<5;k++){const a=k*1.2566;el(x+Math.cos(a)*1,y+Math.sin(a)*1,.85,.85,'#ff5a8a')}el(x,y,.6,.6,'#ffe060');p(x-.1,y-.1,.3,.3,'#c83a1a')}
  else if(id==='capacete'){el(0,-14.6,7.4,3.1,'#e8b830');el(0,-15.4,5.8,2.6,'#f4c840');p(-7.4,-13.6,14.8,1,'#b88a20');if(!costas){const x=lado?-4:0;el(x,-15.6,1.3,1.2,'#5a5a62');el(x,-15.6,.85,.8,'#fff6c0');const g=C.createRadialGradient(x,-15.6,0,x,-15.6,5);g.addColorStop(0,'rgba(255,246,190,.45)');g.addColorStop(1,'rgba(255,246,190,0)');C.fillStyle=g;C.fillRect(x-5,-20.6,10,10)}}
  else if(id==='espinhos'){for(let k=-4;k<=4;k+=1){const y=-16.2+Math.abs(k)*.12;poly('#3a2a1e',k-.4,y,k+.4,y,k+(k%2?.6:-.4),y-1.6-(k%2?.4:0))}ln('#4a3424',.6,-4.6,-16,4.6,-16)}
  else if(id==='boi'){for(const sd of lado?[1]:[-1,1]){poly('#e8e0cc',sd*2.5,-16.6,sd*6,-17.4,sd*9.2,-20.2,sd*8,-17.4,sd*3,-15.4);p(sd>0?8.4:-9.2,-21,.8,1,'#b8ae98')}
    if(!costas){const x=lado?-2:0;el(x,-15.6,3.4,2.6,'#efe8d8');p(x-1.6,-13.6,3.2,2.2,'#efe8d8');el(x-1.4,-15.8,.8,.7,'#140c0c');if(!lado)el(x+1.4,-15.8,.8,.7,'#140c0c');p(x-.8,-12.2,.4,.6,'#5a4a3a');p(x+.4,-12.2,.4,.6,'#5a4a3a')}else el(0,-15.6,3.4,2.6,'#d8d0bc')}
  /* rosto */
  else if(costas&&NV41[id][1]==='rosto'){}
  else if(id==='purpurina'){for(const x of lado?[-3.4]:[-3.4,3.4]){C.globalAlpha=.75;el(x,-8.6,1,.6,'#ff8ab0');C.globalAlpha=1;const s=.4+.25*Math.sin(t/180+x);p(x-.6,-9.6,s,s,'#fff8ff');p(x+.5,-8.2,s*.8,s*.8,'#ffe0f8')}}
  else if(id==='bigode'){const x=lado?-3.2:0;el(x-1.2,-8.1,1.5,.6,'#5a3418');el(x+1.2,-8.1,1.5,.6,'#5a3418');el(x-2.6,-8.5,.7,.5,'#5a3418',.6);el(x+2.6,-8.5,.7,.5,'#5a3418',-.6)}
  else if(id==='gas'){const xs=lado?[-3.6]:[-2.2,2.2];for(const x of xs){el(x,-10.2,1.35,1.25,'#5a5e5a');el(x,-10.2,.9,.85,'#1a2a22');p(x-.5,-10.6,.35,.3,'#8ab8a0')}const fx=lado?-4.2:0;p(fx-1.4,-8.8,2.8,2.4,'#4a4e48');p(fx-1,-6.6,2,1.2,'#3a5a3a');p(fx-1,-6.6,2,.3,'#5a7a5a');ln('#2a2a2a',.35,lado?-5.6:-5.4,-10.6,lado?1:5.4,-10.6)}
  else if(id==='cicatriz'){const x=lado?-.8:0;ln('#b02a2a',.4,x-3.8,-12.2,x-1.2,-8.2);for(let k=0;k<4;k++){const tx=x-3.5+k*.75,ty=-11.6+k*1;ln('#2a1a1a',.25,tx-.5,ty-.3,tx+.5,ty+.3)}}
  /* costas */
  else if(id==='balao'){const b=Math.sin(t/500)*.6,hx=lado?2:4.6,bx=hx+2.4+b*.4,by=-21+b;ln('#ffffff',.2,hx,-4.2,bx,by+2.4);
    poly('#ff3a5a',bx,by+2.6,bx-2.4,by-.2,bx+2.4,by-.2);el(bx-1.2,by-.6,1.3,1.3,'#ff3a5a');el(bx+1.2,by-.6,1.3,1.3,'#ff3a5a');el(bx-1.4,by-1,.45,.4,'#ffb0c0')}
  else if(id==='raposa'){const w=Math.sin(t/300)*.5;if(costas){poly('#e8742a',-.8,-3,1,-3,3+w,-7,1.6+w,-9.4,-1,-6);poly('#ffffff',3+w,-7,1.6+w,-9.4,1+w,-7.6)}
    else{const x=lado?3.2:3.6;poly('#e8742a',x,-3.6,x+.8,-2,x+4.6+w,-4.2,x+5.6+w,-7.4,x+3+w,-6.4);poly('#ffffff',x+4.6+w,-4.2,x+5.6+w,-7.4,x+5.9+w,-5.2)}}
  else if(id==='aljava'){if(costas){C.save();C.translate(0,-5);C.rotate(.5);p(-1.2,-3.4,2.4,6.4,'#6a4422');p(-1.2,-3.4,2.4,.6,'#8a6a3a');for(const x of[-.8,0,.8]){p(x-.2,-5.4,.45,2,'#e8e0cc');el(x,-5.6,.45,.35,'#e8e0cc')}C.restore()}
    else for(const[x,y]of[[-4.4,-9.4],[-3.6,-9.8],[-5.2,-9]]){p(x-.2,y,.45,2.2,'#e8e0cc');el(x,y,.45,.35,'#f4ecd8')}}
  else if(id==='corvo'){const s=.8+.2*Math.sin(t/160);for(const sd of lado?[1]:[-1,1]){C.save();C.translate(sd*(lado?2.4:2),-7.6);C.scale(sd*s*1.2,1.2);
      for(let k=0;k<5;k++)poly(k%2?'#1a1a22':'#24242e',0,-.4,1.6+k*1.3,-3.8+k*.6,2.4+k*1.3,-2.4+k*.9,1+k*.9,.6);C.restore()}}
  else if(id==='casco'){if(costas){el(0,-4.6,4.4,3.4,'#6e6862');el(0,-5,3.6,2.6,'#8a827a');for(const[x,y]of[[-2.6,-6.6],[0,-7.6],[2.6,-6.6],[-1.4,-4],[1.4,-4]])poly('#d8d0c0',x-.5,y+.4,x+.5,y+.4,x,y-1.6)}
    else for(const sx of lado?[3.6]:[-5,5])for(const k of[0,1])poly('#d8d0c0',sx-.5,-7.4+k*1.6,sx+.5,-7.4+k*1.6,sx+(sx<0?-.9:.9),-8.6+k*1.6)}
  fim()}}
/* roupa vestida também conta na tela (aba Enfeites já lista tudo do EQ40) */
