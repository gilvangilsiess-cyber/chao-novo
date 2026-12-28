/* ===== v145 · A VILA VOLTA A VIVER: moinho, sino, trem, arraial e a Festa da Vila ===== */
ITEMS.fuba={nome:'Fubá da Serra',venda:Math.round(ITEMS.milho.venda*4.2)};
tx144('Fubá da Serra','Hill cornmeal');
if(typeof DESC!=='undefined')DESC.fuba=tx144('Milho moído na pedra do moinho da vila. Três milhos viram um saco.','Corn ground on the village millstone. Three ears make one sack.');
ART.ic_fuba=tela140(32,32,(g,R)=>{disco140(R,16,20,11,10,'#4a2e14');disco140(R,16,20,9.5,8.5,'#d8b878');disco140(R,13,17,4,4,'#eed4a0');R(10,9,12,4,'#4a2e14');R(11,9,10,3,'#d8b878');R(11,12,10,2,'#8a2a2a');
  disco140(R,16,8,5,3,'#f2c838');disco140(R,14,7,2,1.5,'#fff0a0');for(const[x,y]of[[13,21],[18,24],[20,19],[15,26]])R(x,y,2,2,'#f2c838')});
const NOVAS145=[
 {id:'moinho',nome:['Moinho d\'água','Water mill'],lider:'antonio',dias:3,req:{madeira:250,pedra:200},din:12000,pre:['ponte'],
  d:['A roda volta a girar no rio. Leve milho e saia com fubá, que vale muito mais.','The wheel turns in the river again. Bring corn and leave with cornmeal, worth far more.'],
  fala:['Moinho rodando! Faz trinta anos que eu não ouvia esse barulho. Traz o milho.','The mill is turning! I had not heard that sound in thirty years. Bring your corn.']},
 {id:'sino',nome:['Torre do sino','Bell tower'],lider:'bento',dias:3,req:{ferro:30,cobre:30},din:9000,pre:['luz'],
  d:['O sino volta a marcar o meio-dia. Quem ouve ganha um fôlego: +15 de energia por dia.','The bell marks noon again. Whoever hears it catches their breath: +15 energy a day.'],
  fala:['Fundi o sino com o cobre que você trouxe. Ouve só ao meio-dia.','I cast the bell with your copper. Listen at noon.']},
 {id:'trem',nome:['O trem de terça','The Tuesday train'],lider:'zeca',dias:4,req:{madeira:300,ferro:40},din:18000,pre:['estrada'],
  d:['Trilhos consertados. Toda terça o trem para e compra seu carregamento por 30% a mais.','Rails repaired. Every Tuesday the train stops and buys your load for 30% more.'],
  fala:['Ele parou. Na minha plataforma. Terça é dia de trem!','It stopped. At my platform. Tuesday is train day!']},
 {id:'arraial',nome:['Arraial da praça','Square bunting fair'],lider:'tiao',dias:2,req:{madeira:100,fibra:150},din:7000,pre:['coreto'],
  d:['Mastros, bandeirinhas e lanternas. Sábado à noite cada conversa na vila rende mais amizade.','Poles, bunting and lanterns. On Saturday nights every chat in the village earns more friendship.'],
  fala:['Bandeirinha em tudo quanto é canto. Sábado você aparece, hein.','Bunting everywhere. Do not miss Saturday.']}];
for(const p of NOVAS145)PROJ.push({id:p.id,nome:tx144(...p.nome),lider:p.lider,dias:p.dias,req:p.req,din:p.din,pre:p.pre,d:tx144(...p.d),fala:tx144(...p.fala)});
const LUGAR145={moinho:{x:48,y:18,w:4,h:3},sino:{x:39,y:8,w:2,h:2},trem:{x:54,y:6,w:6,h:2}};
/* ---------- desenhos, feitos uma vez em meio-pixel ---------- */
const MOINHO145=tela140(150,150,(g,R)=>{ /* casa de pedra e telhado */
  R(44,66,92,80,'#2a2026');R(46,68,88,76,'#a89c90');for(let y=72;y<140;y+=10)for(let x=48+((y/10)%2?0:8);x<130;x+=17){R(x,y,13,7,'#8a7e74');R(x,y,13,2,'#c4b8aa')}
  for(let k=0;k<34;k++){const w=14+k*1.6;R(90-w,30+k,w*2,1,'#3a1418');if(k>1)R(90-w+2,30+k,w*2-4,1,k%6<2?'#8a2c28':k%6<4?'#b4443a':'#c85a46')}R(30,63,120,5,'#3a1418');R(32,64,116,2,'#d8705a');
  disco140(R,90,48,8,8,'#2a2026');disco140(R,90,48,6,6,'#ffd878');R(84,47,12,2,'#4a2e14');R(89,42,2,12,'#4a2e14');
  R(96,104,26,42,'#2a1a10');R(98,106,22,40,'#7a4a24');for(let x=101;x<120;x+=6)R(x,106,1,40,'#4a2a12');R(114,126,3,3,'#f0c858');
  R(58,96,20,20,'#2a1a10');R(60,98,16,16,'#ffd878');R(67,98,2,16,'#4a2e14');R(60,105,16,2,'#4a2e14');R(56,116,24,4,'#7a4a24');for(let x=58;x<78;x+=5){disco140(R,x,115,2.5,2.5,x%10?'#e87ab0':'#ffd86a')}
  disco140(R,130,138,8,9,'#4a2e14');disco140(R,130,138,6.5,7.5,'#d8b878');R(126,128,8,4,'#8a2a2a')});
const RODA145=tela140(76,76,(g,R)=>{const c=38;for(let a=0;a<360;a+=2){const r=a*Math.PI/180;for(let d=26;d<=31;d++)R(c+Math.cos(r)*d,c+Math.sin(r)*d,2,2,d>29||d<28?'#3a2010':'#9a6a34')}
  for(let k=0;k<8;k++){const a=k*Math.PI/4;for(let d=0;d<28;d++)R(c+Math.cos(a)*d-1,c+Math.sin(a)*d-1,3,3,'#6a421e');const bx=c+Math.cos(a+.2)*32,by=c+Math.sin(a+.2)*32;disco140(R,bx,by,5,5,'#2a1808');disco140(R,bx,by,3.6,3.6,'#b4844a')}
  disco140(R,c,c,7,7,'#2a1808');disco140(R,c,c,5,5,'#c89838');disco140(R,c-1,c-1,2,2,'#fff0a8')});
const TORRE145=tela140(68,150,(g,R)=>{R(12,62,44,86,'#2a2026');R(14,64,40,82,'#e8e0d0');R(14,64,6,82,'#fff6e8');R(46,64,8,82,'#bcb0a0');for(let y=78;y<140;y+=14)R(16,y,36,1,'#c8bcac');
  R(26,116,16,30,'#2a1a10');disco140(R,34,116,8,8,'#2a1a10');R(28,118,12,28,'#7a4a24');R(33,118,1,28,'#4a2a12');
  R(10,58,48,6,'#2a2026');R(12,59,44,3,'#c8bcac');R(16,24,5,35,'#4a2e14');R(47,24,5,35,'#4a2e14');R(17,24,2,35,'#8a5a30');R(48,24,2,35,'#8a5a30');R(16,26,36,4,'#6a421e');
  for(let k=0;k<22;k++){const w=4+k*1.15;R(34-w,3+k,w*2,1,'#3a1418');if(k>1)R(34-w+2,3+k,w*2-4,1,k%5<2?'#8a2c28':'#c85a46')}R(33,0,2,6,'#c89838');disco140(R,34,1,2.5,2.5,'#ffe070')});
const SINO145=tela140(24,28,(g,R)=>{R(10,0,4,5,'#2a1808');for(let y=4;y<22;y++){const w=y<8?4+(y-4):y<18?8:8+(y-17);R(12-w,y,w*2,1,'#3a2408');R(12-w+1,y,w*2-2,1,'#d8a030');R(12-w+2,y,3,1,'#ffe080')}disco140(R,12,24,3,3,'#3a2408');disco140(R,12,24,1.8,1.8,'#c89838')});
const TREM145=tela140(196,84,(g,R)=>{ /* dormentes e trilhos */for(let x=0;x<196;x+=12)R(x,70,7,12,'#5a3a20');R(0,72,196,3,'#3a3a44');R(0,72,196,1,'#a8a8b8');R(0,79,196,3,'#3a3a44');R(0,79,196,1,'#a8a8b8');
  /* vagão de carga */R(6,20,84,46,'#2a1410');R(8,22,80,42,'#9a3a2a');for(let x=14;x<86;x+=8)R(x,22,1,42,'#6a2418');R(34,28,28,36,'#4a1c14');R(36,30,11,34,'#7a2e20');R(49,30,11,34,'#7a2e20');R(4,16,88,7,'#2a1410');R(6,17,84,3,'#c85a46');
  /* locomotiva */R(104,34,66,32,'#14141c');R(106,36,62,28,'#2e4a4a');R(106,38,62,4,'#5a8a86');for(let x=118;x<164;x+=16)R(x,36,3,28,'#c89838');R(104,10,30,56,'#14141c');R(106,12,26,52,'#8a2a2a');R(110,18,18,16,'#ffe0a0');R(118,18,2,16,'#4a1c14');R(100,6,38,7,'#14141c');
  R(148,14,12,22,'#14141c');R(150,16,8,20,'#3a3a44');R(145,10,18,6,'#14141c');R(170,46,8,12,'#14141c');disco140(R,172,48,4,4,'#ffe070');for(let k=0;k<12;k++)R(168+k,60+k*.8,16-k,2,'#c89838');
  for(const[x,r]of[[22,9],[46,9],[72,9],[116,11],[140,9],[160,9]]){disco140(R,x,68,r+1,r+1,'#14141c');disco140(R,x,68,r-1,r-1,'#4a4a58');disco140(R,x,68,3,3,'#c89838')}R(90,56,14,4,'#14141c')});
const terca145=()=>dSem()===1,sabado145=()=>ehSabado()&&S.min>=1140&&S.min<1380;
const obra145=(id,x,y,w,h)=>({id:'obra_'+id,spr:'_',x,y,w,h,draw:(list,contact,now,bx,by)=>{contact.push([bx+w*8,by-1,w*8]);list.push({b:by,d:()=>D(SPR_ANDAIME,bx,by-48)})}});
{const _a=aplicarVila;aplicarVila=function(){const r=_a.apply(this,arguments);const O=VILA.o,G=VILA.g;
  for(const id in LUGAR145){const L=LUGAR145[id],e=vilaEstado(id);if(!e||!(e==='ok'||e.obra))continue;
    for(let y=L.y;y<L.y+L.h;y++)for(let x=L.x;x<L.x+L.w;x++)O[idx(x,y)]='';
    if(e!=='ok'){VILA.build.push(obra145(id,L.x,L.y,L.w,L.h));continue}
    const draw=(list,contact,now,bx,by)=>{contact.push([bx+L.w*8,by-1,L.w*7]);list.push({b:by,d:()=>desenha145[id](now,bx,by)})};
    VILA.build.push({id,spr:'_',x:L.x,y:L.y,w:L.w,h:L.h,draw})}
  if(projOk('arraial'))VILA.build.push({id:'bandeiras',spr:'_',x:12,y:14,w:0,h:0,draw:(list,contact,now)=>list.push({b:1e6,d:()=>bandeiras145(now)})});
  return r}}
const desenha145={
 moinho(now,bx,by){ctx.drawImage(MOINHO145,bx-5,by-73,75,75);ctx.save();ctx.translate(bx+9,by-19);ctx.rotate(now/1400);ctx.drawImage(RODA145,-19,-19,38,38);ctx.restore();
   for(let k=0;k<7;k++){const q=(now/700+k/7)%1;ctx.globalAlpha=1-q;ctx.fillStyle=k%2?'#e8f8ff':'#8ac8e8';ctx.fillRect(bx-6+k*4+Math.sin(k*3)*3,by-3-Math.sin(q*3.14)*7,1.5,1.5)}ctx.globalAlpha=1;
   if(S.min>=1080||S.min<390){ectx.fillStyle='rgba(255,200,100,.5)';ectx.fillRect(bx+25,by-24,8,8);ectx.beginPath();ectx.arc(bx+40,by-49,4,0,7);ectx.fill()}},
 sino(now,bx,by){ctx.drawImage(TORRE145,bx-1,by-74,34,75);const toca=S.min>=720&&S.min<735,a=toca?Math.sin(now/160)*.55:Math.sin(now/1900)*.04;ctx.save();ctx.translate(bx+16,by-59);ctx.rotate(a);ctx.drawImage(SINO145,-6,0,12,14);ctx.restore();
   if(toca)for(let k=0;k<3;k++){const q=(now/900+k/3)%1;ctx.globalAlpha=(1-q)*.7;ctx.strokeStyle='#ffe8a0';ctx.lineWidth=1;ctx.beginPath();ctx.arc(bx+16,by-52,8+q*26,0,7);ctx.stroke()}ctx.globalAlpha=1},
 trem(now,bx,by){if(!terca145()){ctx.drawImage(TREM145,0,66,196,18,bx-1,by-9,98,9);return}ctx.drawImage(TREM145,bx-1,by-42,98,42);
   for(let k=0;k<6;k++){const q=(now/2200+k/6)%1;ctx.globalAlpha=(1-q)*.75;ctx.fillStyle='#e8e8f0';ctx.beginPath();ctx.arc(bx+76-q*26+Math.sin(q*9+k)*3,by-40-q*26,2+q*6,0,7);ctx.fill()}ctx.globalAlpha=1;
   if(S.min>=1080){ectx.fillStyle='rgba(255,210,130,.55)';ectx.fillRect(bx+54,by-33,9,8)}}};
const CORDAS145=[[[11,13],[19,11]],[[19,11],[27,13]],[[11,13],[11,21]],[[27,13],[27,21]]];
const COR145=['#e8483c','#f2c838','#4aa0d8','#62b858','#e87ab0','#ffffff'];
function bandeiras145(now){const noite=S.min>=1080||S.min<390;
  for(const[[ax,ay],[zx,zy]]of CORDAS145){const x0=ax*TS+8,y0=ay*TS-30,x1=zx*TS+8,y1=zy*TS-30;
    ctx.strokeStyle='#4a2e14';ctx.lineWidth=2;for(const[x,y]of[[x0,y0],[x1,y1]]){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y+30);ctx.stroke()}
    ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(x0,y0);ctx.quadraticCurveTo((x0+x1)/2,(y0+y1)/2+14,x1,y1);ctx.stroke();
    const n=Math.round(Math.hypot(x1-x0,y1-y0)/9);for(let i=1;i<n;i++){const t=i/n,u=1-t,x=u*u*x0+2*u*t*(x0+x1)/2+t*t*x1,y=u*u*y0+2*u*t*((y0+y1)/2+14)+t*t*y1,v=Math.sin(now/420+i)*.8;
      if(i%5===0){ctx.fillStyle='#ffd060';ctx.beginPath();ctx.arc(x,y+3,2.2,0,7);ctx.fill();if(noite){ectx.fillStyle='rgba(255,190,80,.6)';ectx.beginPath();ectx.arc(x,y+3,5,0,7);ectx.fill()}}
      else{ctx.fillStyle=COR145[i%6];ctx.beginPath();ctx.moveTo(x-2.6,y);ctx.lineTo(x+2.6,y);ctx.lineTo(x+v,y+6);ctx.fill()}}}}
/* ---------- o que cada obra faz ---------- */
{const _i=interagirVila;interagirVila=function(b,tx,ty){
  if(b.id==='moinho'){const n=Math.floor(contar('milho')/3);if(!n){toast(tx144('O moinho precisa de 3 milhos para um saco de fubá.','The mill needs 3 ears of corn for a sack of cornmeal.'));return}
    let f=0;for(let i=0;i<n;i++){tirar('milho',3);if(addItem('fuba',1))f++;else{addItem('milho',3);break}}bar();salvar();sfx('nivel');toast(f?'+'+f+' '+ITEMS.fuba.nome:tx144('Mochila cheia.','Backpack full.'));return}
  if(b.id==='sino'){toast(tx144('O sino toca ao meio-dia. Dá um fôlego em quem está acordado.','The bell rings at noon and gives everyone a second wind.'));sfx('abrir');return}
  if(b.id==='trem'){if(!terca145()){toast(tx144('Trilhos prontos. O trem para aqui toda terça.','The rails are ready. The train stops here every Tuesday.'));return}
    const it=S.inv[S.sel];if(!it||!ITEMS[it.id].venda){toast(tx144('Segure o que quer vender e toque no vagão.','Hold what you want to sell and tap the wagon.'));return}
    const total=Math.round(preco(it.id)*1.3)*it.q;if(!confirm((window.T43?T43(tx144('Vender ao trem','Sell to the train')):'Vender ao trem')+': '+it.q+'× '+ITEMS[it.id].nome+' = '+total.toLocaleString('pt-BR')+'?'))return;
    S.inv[S.sel]=null;S.dinheiro+=total;sfx('moeda');hud();bar();salvar();toast('+'+total.toLocaleString('pt-BR'));return}
  return _i.apply(this,arguments)}}
setInterval(()=>{try{if(S&&projOk('sino')&&S.min>=720&&S.min<780&&S.flags.sino145!==diaAbs()){S.flags.sino145=diaAbs();S.energia=Math.min(energiaMax(),S.energia+15);sfx('nivel');hud();toast(tx144('O sino tocou o meio-dia: +15 de energia.','The noon bell rang: +15 energy.'))}}catch(e){}},1500);
{const _f=falar;falar=function(n){const A=S.amigos[n.id],antes=A?A.pts:0;const r=_f.apply(this,arguments);if(A&&projOk('arraial')&&sabado145()&&MAP===VILA&&A.pts>antes)A.pts=Math.min(1000,A.pts+15);return r}}
/* ---------- a Festa da Vila: quando as onze obras ficam prontas ---------- */
let FOGOS145=0;
const tudo145=()=>PROJ.every(p=>projOk(p.id));
function festa145(){P.target=null;P.path=null;FOGOS145=performance.now()+60000;const L=(q,pt,en)=>({q,f:tx144(pt,en)});
  CENA={ev:{id:'festa145',npc:'rosa',semMemoria:false,titulo:tx144('A Festa da Vila','The Village Festival'),cena:[
   L('narr','A praça está cheia como ninguém mais se lembrava. Onze obras, e cada uma tem o seu nome no meio.','The square is fuller than anyone remembered. Eleven works, and your name is in the middle of every one.'),
   L('rosa','Quando você chegou, eu fazia pão pra metade das casas fechadas. Olha isso agora.','When you came, I was baking for a village of closed doors. Look at it now.'),
   L('antonio','Moinho, feira, rua calçada... Eu ia contar uma piada, mas entrou um cisco no olho.','Mill, market, paved streets... I had a joke ready, but something got in my eye.'),
   L('bento','Ferro bom e gente boa. O resto é conversa.','Good iron and good people. The rest is talk.'),
   L('tiao','Fiz o coreto. Mas quem encheu ele foi você.','I built the bandstand. You are the one who filled it.'),
   L('zeca','Desceu gente do trem perguntando onde fica a Vila da Oliveira. Eu chorei um pouco.','People got off the train asking where Vila da Oliveira is. I cried a little.'),
   {esc:[{t:tx144('Essa vila também me reconstruiu.','This village rebuilt me too.'),p:80,r:['rosa',tx144('Ah, meu bem. Então ficamos quites.','Oh, dear. Then we are even.')]},
         {t:tx144('Que venham as próximas.','Bring on the next ones.'),p:80,r:['antonio',tx144('Próximas?! Deixa eu sentar primeiro.','Next ones?! Let me sit down first.')]}]},
   L('narr','Os fogos sobem atrás da capela. Na beira da praça, um senhor de chapéu aplaude devagar. Quando você olha de novo, só a cadeira vazia.','Fireworks rise behind the chapel. At the edge of the square, a man in a hat claps slowly. When you look again, only the empty chair.')],
   fim:()=>{for(const id in S.amigos)if(S.amigos[id].conheceu)S.amigos[id].pts=Math.min(1000,S.amigos[id].pts+60);S.dinheiro+=15000;hud();anotar(window.T43?T43(tx144('A Vila voltou a viver. Teve festa.','The village came back to life. There was a festival.')):'A Vila voltou a viver. Teve festa.');salvar()}},k:-1};
  S.flags.festa145=diaAbs();document.body.classList.add('cine');abrir('mTalk');proximaCena()}
setInterval(()=>{try{if(S&&!S.flags.festa145&&MAP===VILA&&tudo145()&&S.min>=1080&&S.min<1320&&!CENA&&busy<=0&&!document.querySelector('.modal:not(.hide)'))festa145()}catch(e){avisoFalha('festa145: '+e.message)}},2000);
/* fogos: na festa e nos sábados à noite, depois que a vila está completa */
{const _dc=desenharColeta;desenharColeta=function(now,list){const r=_dc.apply(this,arguments);if(MAP===VILA&&(now<FOGOS145||(S.flags.festa145&&sabado145())))list.push({b:1e6+1,d:()=>{
  for(let k=0;k<3;k++){const T=now/1700+k*.37,n=Math.floor(T),q=T-n,x=S.px+Math.sin(n*7+k*3)*110,y=S.py-70-Math.abs(Math.cos(n*5+k))*40,cor=COR145[(n+k)%5];
    if(q<.3){ctx.fillStyle='#fff4c0';ctx.fillRect(x,y+(1-q/.3)*60,1.5,5);continue}const e=(q-.3)/.7;ctx.globalAlpha=1-e;ectx.fillStyle=cor;
    for(let i=0;i<18;i++){const a=i/18*6.283,d=e*(26+(i%3)*5),px=x+Math.cos(a)*d,py=y+Math.sin(a)*d+e*e*14;ctx.fillStyle=cor;ctx.fillRect(px,py,2,2);ectx.globalAlpha=1-e;ectx.fillRect(px-1,py-1,4,4)}ectx.globalAlpha=1;ctx.globalAlpha=1}}});return r}}
if(Array.isArray(TESTE))TESTE.splice(3,0,['Vila completa',[['Terminar todas as obras (festa às 18h)',()=>{S.vila=S.vila||{};for(const p of PROJ)S.vila[p.id]='ok';S.flags.festa145=0;aplicarVila();S.min=1085;salvar();fechar('mTeste');tIr('vila')}]]]);
aplicarVila();
