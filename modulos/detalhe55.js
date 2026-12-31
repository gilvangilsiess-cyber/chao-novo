/* ================= DETALHE 55: cada mapa ganha cantinhos próprios, com segredos e dicas ================= */
const DET55=()=>[
  {m:MATA,k:'anel',f:[.3,.45],w:2,spr:'ANEL55'},{m:MATA,k:'tronco',f:[.7,.3],w:2,spr:'TRONCO55',sol:1},{m:MATA,k:'totem',f:[.55,.72],spr:'TOTEM55',sol:1},
  {m:SERRA,k:'cairn',f:[.35,.62],spr:'CAIRN55',sol:1},{m:SERRA,k:'cristal',f:[.72,.82],spr:'CRISTAL55',sol:1},{m:SERRA,k:'placaV',f:[.6,.4],spr:'PLACAV55',sol:1},
  {m:LIT,k:'castelo',f:[.55,.66],spr:'CASTELO55',sol:1},{m:LIT,k:'barco',f:[.78,.7],w:3,spr:'BARCO55',sol:1},{m:LIT,k:'sol',f:[.33,.68],spr:'SOL55'},
  {m:S,k:'poco',f:[.25,.55],spr:'POCO55',sol:1},{m:S,k:'pedraM',f:[.8,.28],spr:'PEDRAM55',sol:1}];
/* ---------- arte ---------- */
const ART55={
  ANEL55:px50(30,12,set=>{for(let a=0;a<9;a++){const t=a/9*Math.PI*2,x=15+Math.cos(t)*12,y=6+Math.sin(t)*4.5;for(let dx=-1;dx<=1;dx++)set(x+dx,y-1,a%3?'#d8402a':'#e8d8b0');set(x,y-2,a%3?'#e85a40':'#f4e8c8');set(x,y,'#f0e8d0');set(x,y+1,'#d8c8a8');if(a%3)set(x-1,y-1,'#ffffff')}}),
  TRONCO55:px50(30,13,set=>{for(let y=2;y<12;y++)for(let x=2;x<28;x++){const d=(y-7)/5;if(d*d>1)continue;set(x,y,y<4?'#9a6a3a':y>9?'#4a2e18':'#7a5030')}for(let y=3;y<11;y++)for(let x=1;x<6;x++){const d=((x-3)/2.5)**2+((y-7)/4)**2;if(d<1)set(x,y,d<.45?'#1a0e06':'#c8a070')}
    for(let x=8;x<27;x+=5)set(x,5,'#5a3a1e');for(const[x,y]of[[10,2],[11,2],[18,2],[24,3]])set(x,y,'#4a8a3a');set(20,1,'#d8d0b0');set(20,2,'#c84030')}),
  TOTEM55:px50(14,24,set=>{for(let y=3;y<23;y++)for(let x=2;x<12;x++){const r=y<6?(y-3):9;if(Math.abs(x-7)>r/1.8+.5&&y<6)continue;set(x,y,x<5?'#6a6a70':x>9?'#8a8a92':'#7a7a82')}
    for(const[x,y]of[[4,8],[5,9],[6,10],[7,9],[8,8],[6,13],[7,14],[6,15],[5,16],[8,16],[6,18]])set(x,y,'#3a3a44');for(let x=2;x<12;x++)if(x%3)set(x,22,'#4a8a3a');for(const[x,y]of[[2,14],[3,15],[10,11],[11,12],[3,6],[10,19]])set(x,y,'#5a9a40')}),
  CAIRN55:px50(14,20,set=>{const pedra=(cx,cy,rx,ry,c)=>{for(let y=-ry;y<=ry;y++)for(let x=-rx;x<=rx;x++)if((x*x)/(rx*rx)+(y*y)/(ry*ry)<=1)set(cx+x,cy+y,y<-ry*.3?'#b0b0b8':c)};
    pedra(7,17,6,2.5,'#7a7a84');pedra(7,13,5,2,'#8a8a92');pedra(7,9.5,4,1.8,'#7a7a84');pedra(7,6.5,3,1.5,'#9a9aa2');pedra(7,4,2,1.2,'#8a8a92');set(7,2,'#e8e0d0')}),
  CRISTAL55:px50(14,16,set=>{for(let y=10;y<16;y++)for(let x=1;x<13;x++)if(Math.abs(x-7)<6-(y-10)*.3)set(x,y,'#6a6070');
    const pont=(x0,h,c1,c2)=>{for(let y=0;y<h;y++){const w=y<2?0:1;for(let x=-w;x<=w;x++)set(x0+x,12-y,x<0?c2:c1)}};pont(7,11,'#c8a0ff','#8a60d8');pont(4,7,'#d8b8ff','#9a70e0');pont(10,8,'#c8a0ff','#8a60d8');set(7,3,'#ffffff');set(4,7,'#ffffff')}),
  PLACAV55:px50(16,18,set=>{for(let y=6;y<18;y++){set(3,y,'#5a3a1e');set(12,y,'#5a3a1e')}for(let y=2;y<9;y++)for(let x=1;x<15;x++)set(x,y,y===2?'#8a6a48':'#7a5a3a');for(const x of[3,4,6,9,10,12])set(x,5,'#4a3020');set(13,3,'#4a8a3a');set(1,8,'#4a8a3a')}),
  CASTELO55:px50(20,16,set=>{const a='#e8c888',b='#c8a868';for(let y=8;y<16;y++)for(let x=2;x<18;x++)set(x,y,x<5?b:a);for(const[x0,h]of[[2,12],[8,15],[14,12]])for(let y=16-h;y<9;y++)for(let x=x0;x<x0+4;x++)set(x,y,x===x0?b:a);
    for(const x0 of[2,8,14])for(let x=x0;x<x0+4;x+=2)set(x,16-([2,8,14].indexOf(x0)===1?15:12)-1,a);set(9,11,'#8a6a40');set(10,11,'#8a6a40');set(9,12,'#8a6a40');set(10,12,'#8a6a40');for(let y=0;y<3;y++)set(10,y,'#8a6a40');set(11,0,'#d8262a');set(12,0,'#d8262a');set(11,1,'#d8262a');for(let x=0;x<20;x++)if(x%2)set(x,15,'#d8b870')}),
  BARCO55:px50(46,20,set=>{for(let y=8;y<17;y++){const k=(y-8)/9,w=21-k*k*6;for(let x=Math.round(23-w);x<=Math.round(23+w);x++)set(x,y,y<10?'#e8e0d0':y<12?'#2e6a9a':'#6a4a2e')}
    for(let x=4;x<43;x+=4)set(x,13,'#4a3020');for(let y=0;y<9;y++)set(24,y,'#5a3a1e');set(24,0,'#ffffff');for(const[x,y]of[[8,16],[9,17],[36,16],[30,17]])set(x,y,'#d8c888');for(let x=10;x<22;x++)set(x,9,'#c8c0b0');set(30,8,'#8a5a3a');set(31,8,'#8a5a3a');set(30,9,'#8a5a3a')}),
  SOL55:px50(22,26,set=>{for(let y=0;y<8;y++){const w=y*1.4+2;for(let x=Math.round(11-w);x<=Math.round(11+w);x++)set(x,y+1,(Math.floor((x-11+20)/3))%2?'#d8262a':'#ffffff')}for(let y=8;y<25;y++)set(11,y,'#d8d0c0');
    for(let y=18;y<24;y++)for(let x=2;x<9;x++)set(x,y,y===18?'#2e7ad8':'#3a8ae8');for(let y=21;y<26;y++){set(2,y,'#a89878');set(8,y,'#a89878')}}),
  POCO55:px50(22,26,set=>{for(let y=14;y<24;y++)for(let x=1;x<21;x++){const t=Math.abs(x-11)/10;if(t>1)continue;set(x,y,((x+Math.floor(y/2)*2)%5===0||y%3===0)?'#6a6a70':'#8a8a92')}for(let x=3;x<19;x++){set(x,14,'#1a2a3a');set(x,15,'#24405a')}
    for(let y=3;y<15;y++){set(3,y,'#5a3a1e');set(18,y,'#5a3a1e')}for(let y=0;y<5;y++)for(let x=1+y;x<21-y;x++)set(x,4-y+0,y===0?'#8a3a22':'#a8483a');for(let x=5;x<17;x++)set(x,7,'#7a5a3a');for(let y=7;y<12;y++)set(11,y,'#c8b088');set(10,12,'#6a4a2a');set(11,12,'#6a4a2a');set(12,12,'#6a4a2a');set(10,13,'#6a4a2a');set(12,13,'#6a4a2a')}),
  PEDRAM55:px50(16,12,set=>{for(let y=1;y<12;y++)for(let x=0;x<16;x++){const d=((x-8)/8)**2+((y-6.5)/5.5)**2;if(d<1)set(x,y,y<4?'#a8a8b0':d>.7?'#6a6a72':'#8a8a92')}for(const[x,y]of[[4,6],[5,5],[5,7],[6,6],[9,5],[9,6],[9,7],[10,7],[11,5],[11,6],[7,8],[8,9],[7,9],[8,8]])set(x,y,'#3a3a44');set(2,10,'#4a8a3a');set(13,10,'#4a8a3a')})};
/* ---------- onde fica cada um ---------- */
function lugar55(M,f){const W=M.W||MW,H=M.H||MH,cx=Math.round(f[0]*W),cy=Math.round(f[1]*H),M0=MAP;MAP=M;let r=null;
  try{for(let d=0;d<10&&!r;d++)for(let dy=-d;dy<=d&&!r;dy++)for(let dx=-d;dx<=d&&!r;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!==d)continue;const x=cx+dx,y=cy+dy;if(x<3||y<3||x>W-4||y>H-4)continue;const i=idx(x,y),g=M.g[i];
    if(g&&!'pcnwqzxse'.includes(g)&&!M.o[i]&&!solid(x,y)&&!solid(x+1,y)&&!solid(x,y+1)&&!(M.crops&&M.crops[i])){let ok=true;for(let yy=-1;yy<=1;yy++)for(let xx=-1;xx<=2;xx++){const j=idx(x+xx,y+yy),gg=M.g[j];if(gg==='p'||gg==='c'||gg==='n'||gg==='w'||gg==='q')ok=false}if(ok)r=[x,y]}}}catch(e){}MAP=M0;return r}
function dets55(){const out=[];for(const d of DET55()){if(!d.m)continue;if(!d.m.det55)d.m.det55={};if(d.m.det55[d.k]===undefined)d.m.det55[d.k]=lugar55(d.m,d.f);const p=d.m.det55[d.k];if(p)out.push(Object.assign({x:p[0],y:p[1]},d))}return out}
function detAqui55(tx,ty){for(const d of dets55()){if(d.m!==MAP)continue;const w=d.w||1;if(tx>=d.x&&tx<d.x+w&&(ty===d.y||ty===d.y-1))return d}return null}
{const _sol=solid;solid=function(tx,ty){try{if(MAP&&MAP.det55)for(const k in MAP.det55){const p=MAP.det55[k];if(!p)continue;const d=DET55().find(e=>e.m===MAP&&e.k===k);if(d&&d.sol&&ty===p[1]&&tx>=p[0]&&tx<p[0]+(d.w||1))return true}}catch(e){}return _sol(tx,ty)}}
{const _dc=desenharColeta;desenharColeta=function(now,list){const r=_dc.apply(this,arguments);try{if(MAP.interior||MAP.mina)return r;const noite=S.min>=1080||S.min<300;
  for(const d of dets55()){if(d.m!==MAP)continue;const im=ART55[d.spr];if(!im)continue;const w=im.width/AR,h=im.height/AR,X=d.x*TS+(d.w||1)*8-w/2,Y=(d.y+1)*TS-2;
    list.push({b:d.k==='anel'?Y-10:Y,d:()=>{D(im,X,Y-h);
      if(d.k==='anel'&&noite){for(let a=0;a<9;a++){const t=a/9*Math.PI*2,x=X+15+Math.cos(t)*12,y=Y-h+6+Math.sin(t)*4.5,g=.4+.4*Math.sin(now/300+a);ctx.fillStyle=cA('rgba(180,255,200,',g);ctx.fillRect(x-.5,y-3,1,1)}}
      if(d.k==='cristal'){const g=.25+.2*Math.sin(now/500);ctx.fillStyle=cA('rgba(200,160,255,',g);ctx.beginPath();ctx.arc(X+7,Y-h+6,6,0,7);ctx.fill()}}})}}catch(e){}return r}}
{const _ll=lightsList;lightsList=function(){const L=_ll();try{if(!MAP.interior&&!MAP.mina)for(const d of dets55()){if(d.m!==MAP)continue;if(d.k==='cristal')L.push([(d.x*TS+8)*AR,(d.y*TS)*AR,30*AR,.7,[1,.8,1.3]]);if(d.k==='anel'&&(S.min>=1080||S.min<300))L.push([(d.x*TS+16)*AR,(d.y*TS+8)*AR,34*AR,.6,[.8,1.3,.9]])}}catch(e){}return L}}
/* ---------- o que cada um faz ---------- */
const DICAS55=['Dizem que o peixe dourado só morde pra quem tem paciência. E que ele mora no rio, não no mar.','Atrás da água que cai, tem escuro. E no escuro tem brilho. Quem tem lanterna, vê.','Cogumelo que nasce em roda é coisa antiga. Volte quando a lua estiver alta.','A passarela do brejo quebrou em três lugares. Madeira resolve.','Quem fala todo dia com a mesma pessoa, um dia ouve um segredo dela.','O Seu Jacó sabe ler a neblina. Pergunte a ele antes de subir.'];
function marca55(k){S.det55=S.det55||{};return S.det55}
function interage55(d){const R=marca55(),hoje=diaAbs();sfx('tap');
  const da=(ids)=>{for(const[id,q]of ids)if(ITEMS[id]){if(!ganho156(id,q)){toast('Mochila cheia!');return false}}bar();try{burst(S.px,S.py-12,14,['#fff6c0','#c8a0ff','#ffffff'],{sp:.06,up:.07,life:700})}catch(e){}sfx('nivel');salvar();return true};
  switch(d.k){
  case'anel':{const noite=S.min>=1080||S.min<300,sem=Math.floor(hoje/7);if(noite&&R.anel!==sem){if(da([['cogumelo',3],['fruta_lobo',1]])){R.anel=sem;toast('🍄 O anel de cogumelos brilha. No meio dele, alguém deixou um presente: 3 cogumelos e uma fruta-do-lobo.')}}
    else toast(noite?'🍄 O brilho já se apagou esta semana. Volte na semana que vem.':'🍄 Um círculo perfeito de cogumelos. Dizem que, à noite, ele brilha.');break}
  case'tronco':{if(!R.tronco){if(da([['ametista',1],['mel',1]])){R.tronco=1;toast('🪵 Dentro do tronco oco tinha um embrulho de pano: uma ametista e um pote de mel. E um bilhete: "Pra quem cuida da mata."')}}else toast('🪵 Um tronco oco, velho e cheio de musgo. Agora só mora um sapo aqui.');break}
  case'totem':{R.totem=(R.totem||0)+1;toast('🗿 Pedra antiga com riscos. Parece dizer: "'+DICAS55[(R.totem-1)%DICAS55.length]+'"');break}
  case'cairn':{if(R.cairn!==hoje){R.cairn=hoje;try{xp('coleta',8)}catch(e){}toast('🪨 Pedras empilhadas marcam o caminho. Você põe mais uma em cima, pra dar sorte.')}else toast('🪨 Sua pedra continua lá em cima. Equilibrada.');break}
  case'cristal':{const k=S.ano*10+S.est;if(R.cristal!==k){if(da([['ametista',2]])){R.cristal=k;toast('💎 O cristal soltou duas lascas de ametista. Ele volta a crescer na próxima estação.')}}else toast('💎 Um cristal roxo brotando da rocha. Ainda está crescendo de novo.');break}
  case'placaV':toast('🪧 Placa velha, desbotada: "Mirante — 300 passos. Cuidado com a neblina." Embaixo, alguém riscou: "M. esteve aqui."');break;
  case'castelo':toast('🏰 Um castelo de areia caprichado, com bandeirinha e tudo. As crianças da vila juram que foi o mar que fez.');break;
  case'barco':{if(!R.barco){R.barco=1;S.dinheiro+=150;hud();sfx('moeda');toast('⛵ Embaixo do banco do barco encalhado tinha uma lata com moedas antigas: +150 de ouro. E um papel: "O dourado sobe o rio no fim da tarde."');salvar()}else toast('⛵ Barco encalhado faz anos. O Seu Nonato diz que um dia ainda conserta.');break}
  case'sol':{if(R.sol!==hoje){R.sol=hoje;S.energia=Math.min(energiaMax(),S.energia+12);hud();toast('⛱️ Você descansa um pouco na sombra do guarda-sol. +12 de energia.')}else toast('⛱️ Sombra boa. Mas tem trabalho esperando.');break}
  case'poco':{if(R.poco===hoje){toast('🪣 Já fez seu pedido hoje. O poço guarda.');break}if(S.dinheiro<10){toast('🪣 Um poço antigo. Dizem que quem joga uma moeda faz um pedido. Você não tem moeda sobrando.');break}
    R.poco=hoje;S.dinheiro-=10;hud();if(Math.random()<.2){S.dinheiro+=80;sfx('moeda');toast('🪣 Você joga 10 de ouro e faz um pedido... lá do fundo vem um brilho. O balde sobe com 80 de ouro!')}else toast('🪣 Você joga 10 de ouro no poço e faz um pedido. Plic. Quem sabe amanhã...');salvar();break}
  case'pedraM':toast('🪨 Uma pedra com letras gravadas: "M., 1971". Seria a Marta, de quem o Seu Jacó tanto fala? O sítio guarda histórias.');break}}
{const _ua=usarAgora;usarAgora=function(tx,ty){try{if(busy<=0&&!MAP.interior&&!MAP.mina){const d=detAqui55(tx,ty);if(d){interage55(d);return}}}catch(e){}return _ua.apply(this,arguments)}}
