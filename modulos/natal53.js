/* ================= NATAL 53: o inverno inteiro vira Natal =================
   Pisca-pisca em todas as casas, árvore gigante na praça, Papai Noel, bonecos de neve, guirlandas,
   neve caindo, presente todo dia debaixo da árvore do sítio, Ceia de Natal no dia 25, comidas e músicas natalinas. */
const natal53=()=>S&&S.est===3;
/* ---------- arte ---------- */
const COR53=['#ff3a3a','#3aff6a','#ffd23a','#3ab0ff','#ffffff','#ff7ad8'];
function arvore53(W,H){return px50(W,H,(set,rnd)=>{const cx=W/2|0,base=H-1;
  for(let y=base-7;y<=base;y++)for(let x=cx-2;x<=cx+2;x++)set(x,y,x<cx?'#5a3a22':'#7a5030');
  const tiers=5,top=7,alt=base-8-top;
  for(let t=0;t<tiers;t++){const y0=top+t*alt/tiers*.82,y1=top+(t+1)*alt/tiers+2,w1=(W/2-2)*(.38+.62*(t+1)/tiers);
    for(let y=Math.floor(y0);y<=y1;y++){const k=(y-y0)/(y1-y0),w=1+w1*k;for(let x=Math.round(cx-w);x<=Math.round(cx+w);x++){const lado=(x-cx)/w;let c=lado<-.45?'#1a4a2a':lado>.35?'#3a8a4a':'#2a6a3a';if(y>y1-2&&rnd(x*7+y)<.7)c='#eef6ff';if(rnd(x*13+y*5)<.06)c='#4aa05a';set(x,y,c)}}}
  for(let k=0;k<26;k++){const y=top+6+rnd(k)*(alt-4),w=(W/2-3)*((y-top)/alt),x=cx+(rnd(k+50)-.5)*2*w;const c=['#d8262a','#ffd23a','#3a7aff','#c8c8d8','#ff7ad8'][k%5];set(x,y,c);set(x+1,y,c);set(x,y+1,c);set(x,y,c==='#ffd23a'?'#fff2a0':c)}
  for(let k=0;k<60;k++){const u=k/60,y=top+6+u*(alt-6),w=(W/2-3)*((y-top)/alt),x=cx-w+((u*3.2)%1)*2*w;set(x,y,'#ffe27a')}
  const sy=2;for(const[dx,dy]of[[0,-2],[0,-1],[-1,0],[0,0],[1,0],[-3,0],[3,0],[-2,0],[2,0],[-1,1],[0,1],[1,1],[-2,2],[2,2],[-1,2],[1,2],[0,-3]])set(cx+dx,sy+dy+2,dy<0||dx===0?'#fff4b0':'#ffd23a')})}
const ARV53=arvore53(64,112),ARVP53=arvore53(30,50);
const PRES53=[['#d8262a','#ffd23a'],['#2e8a3e','#ffffff'],['#3a6aff','#ffd23a'],['#ffffff','#d8262a'],['#a040c0','#7af0ff']].map(([a,b])=>px50(11,10,set=>{for(let y=2;y<10;y++)for(let x=0;x<11;x++)set(x,y,x===5?b:y===5?b:x<2?a:a);for(let x=0;x<11;x++)set(x,2,b);set(3,0,b);set(4,1,b);set(7,0,b);set(6,1,b);set(5,1,b);}));
const NOEL53=px50(18,27,(set)=>{const r='#d8262a',r2='#a81a1e',w='#ffffff',sk='#f0c8a0';
  for(let y=0;y<5;y++)for(let x=6+y*0;x<13-y*.0;x++)set(x+(y<2?2:0),y,y<1?r:r);set(13,1,w);set(14,2,w);set(14,1,w);
  for(let x=4;x<14;x++)set(x,5,w);for(let y=6;y<10;y++)for(let x=6;x<12;x++)set(x,y,sk);set(7,7,'#2a1a10');set(10,7,'#2a1a10');set(8,9,'#e07a70');set(9,9,'#e07a70');
  for(let y=9;y<14;y++)for(let x=5+(y-9)*.3;x<13-(y-9)*.3;x++)set(x,y,w);
  for(let y=12;y<22;y++)for(let x=3;x<15;x++)set(x,y,x<5?r2:r);for(let y=12;y<22;y++)set(9,y,w);for(let x=3;x<15;x++)set(x,18,'#1a1a1a');set(8,18,'#ffd23a');set(9,18,'#ffd23a');set(10,18,'#ffd23a');
  for(let y=13;y<19;y++){set(1,y,r);set(2,y,r);set(15,y,r);set(16,y,r)}set(1,19,'#1a1a1a');set(16,19,'#1a1a1a');
  for(let y=22;y<26;y++){set(5,y,r2);set(6,y,r2);set(11,y,r2);set(12,y,r2)}for(const x of[4,5,6,7,10,11,12,13])set(x,26,'#1a1a1a')});
const SACO53=px50(14,14,set=>{for(let y=3;y<14;y++){const w=3+Math.min(4,(y-3)*.8);for(let x=7-w;x<=7+w;x++)set(x,y,x<6?'#8a6a3a':'#a8844a')}for(let x=4;x<11;x++)set(x,3,'#6a4a22');set(5,1,'#d8262a');set(6,2,'#ffd23a');set(8,1,'#3a7aff');set(9,2,'#2e8a3e')});
const BONECO53=px50(18,24,set=>{const b='#f4f8ff',s='#c8d4e8';const bola=(cx,cy,r)=>{for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++)if(x*x+y*y<=r*r)set(cx+x,cy+y,x+y>r*.5?s:b)};
  bola(9,18,6);bola(9,10,4.5);bola(9,4,3.2);for(let x=5;x<14;x++)set(x,1,'#1a1a1a');for(let y=-3;y<1;y++)for(let x=6;x<12;x++)set(x,y+1,'#1a1a1a');for(let x=6;x<12;x++)set(x,0,'#d8262a');
  set(8,4,'#1a1a1a');set(10,4,'#1a1a1a');set(9,5,'#ff8a2a');set(10,5,'#ff8a2a');set(11,5,'#e06a1a');
  for(let x=5;x<14;x++)set(x,7,'#d8262a');set(12,8,'#d8262a');set(12,9,'#d8262a');for(const y of[9,11,13])set(9,y,'#2a2a2a');
  for(let k=0;k<5;k++){set(4-k,9-k*.6,'#6a4a2a');set(14+k,9-k*.6,'#6a4a2a')}});
const GUIR53=px50(14,14,set=>{for(let a=0;a<40;a++){const t=a/40*Math.PI*2;for(const r of[4.5,5.5])set(7+Math.cos(t)*r,7+Math.sin(t)*r,(a+r*2)%3<1?'#2a7a3a':'#1a5a2a')}for(const[x,y]of[[3,4],[10,4],[11,9],[2,9],[7,2]])set(x,y,'#ff3030');
  for(const[x,y]of[[5,11],[6,11],[8,11],[9,11],[7,12],[6,12],[8,12],[7,13]])set(x,y,'#d8262a');set(7,11,'#ff5050')});
/* pisca-pisca: fio caído com lâmpadas que acendem em sequência */
function cordao53(x0,y0,x1,y1,sag,n,now,ofs=0){ctx.strokeStyle='rgba(20,40,20,.9)';ctx.lineWidth=.5;ctx.beginPath();for(let k=0;k<=20;k++){const u=k/20;const x=x0+(x1-x0)*u,y=y0+(y1-y0)*u+Math.sin(u*Math.PI)*sag;k?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke();
  const pts=[];for(let k=0;k<n;k++){const u=(k+.5)/n,x=x0+(x1-x0)*u,y=y0+(y1-y0)*u+Math.sin(u*Math.PI)*sag+1;const cor=COR53[(k+ofs)%COR53.length],on=((Math.floor(now/450)+k+ofs)%3)!==0;ctx.fillStyle=on?cor:'#3a3a44';ctx.fillRect(x-.8,y-.4,1.6,1.8);if(on){ctx.fillStyle='rgba(255,255,255,.7)';ctx.fillRect(x-.5,y-.3,.6,.6)}pts.push([x,y,cor,on])}return pts}
/* ---------- onde vai cada enfeite ---------- */
const VILA53={arv:[22.5,17],noel:[24.4,17],boneco:[[26.5,14],[9.5,19]]},FAZ53={arv:[12.5,7],pres:[12,7],boneco:[[16.5,12]]};
const LAMP53=new Map();
function casas53(){try{return houses()}catch(e){return[]}}
{const _sol=solid;solid=function(tx,ty){if(natal53()){if(MAP===VILA&&((tx===22&&ty===16)||(tx===24&&ty===16)||(tx===26&&ty===13)||(tx===9&&ty===18)))return true;if(MAP===S&&((tx===12&&ty===6)||(tx===16&&ty===11)))return true}return _sol(tx,ty)}}
const LUZ53=[];
{const _dc=desenharColeta;desenharColeta=function(now,list){const r=_dc.apply(this,arguments);try{if(!natal53()||MAP.interior||MAP.mina)return r;LUZ53.length=0;
  for(const[hx,hy]of casas53()){list.push({b:hy+80.5,d:()=>{const p=cordao53(hx+3,hy+33,hx+77,hy+33,3,13,now,hx|0);for(const q of p)LUZ53.push(q);D(GUIR53,hx+33,hy+48)}})}
  const L=(typeof lamps==='function'?lamps():[])||[];for(const[x,y]of L)list.push({b:y*TS+15.5,d:()=>{const X=x*TS+8,Y=y*TS-13;ctx.fillStyle='#d8262a';ctx.fillRect(X-3,Y,6,2);ctx.fillRect(X-4,Y+2,2,3);ctx.fillRect(X+2,Y+2,2,3);ctx.fillStyle='#2a7a3a';ctx.fillRect(X-2,Y+5,4,1.5)}});
  {const P=L.map(([x,y])=>[x*TS+8,y*TS-14,y]);const usados=new Set();for(let i=0;i<P.length;i++){let best=-1,bd=1e9;for(let j=0;j<P.length;j++){if(j===i||usados.has(i+'-'+j)||usados.has(j+'-'+i))continue;const d=Math.hypot(P[i][0]-P[j][0],P[i][1]-P[j][1]);if(d<bd){bd=d;best=j}}
    if(best>=0&&bd<14*TS){usados.add(i+'-'+best);const a=P[i],b=P[best];list.push({b:Math.max(a[2],b[2])*TS+15.6,d:()=>{for(const q of cordao53(a[0],a[1],b[0],b[1],10+bd*.04,Math.max(6,bd/7|0),now,i))LUZ53.push(q)}})}}}
  if(MAP===VILA){const[ax,ay]=VILA53.arv;list.push({b:ay*TS,d:()=>{D(ARV53,ax*TS-32,ay*TS-112);luzesArvore53(ax*TS,ay*TS-112,64,112,now);
      [[-16,-6,0],[-9,-4,1],[8,-5,2],[15,-7,3],[-2,-2,4]].forEach(([dx,dy,k])=>D(PRES53[k],ax*TS+dx-5,ay*TS+dy-5))}});
    for(const[x,y]of VILA53.boneco)list.push({b:y*TS,d:()=>D(BONECO53,x*TS-9,y*TS-24)});
    if(noelAqui53()){const[nx,ny]=VILA53.noel;list.push({b:ny*TS,d:()=>{const bob=Math.sin(now/300)*.5;D(SACO53,nx*TS+5,ny*TS-14);D(NOEL53,nx*TS-9,ny*TS-27+bob)}})}}
  if(MAP===S){const[ax,ay]=FAZ53.arv;list.push({b:ay*TS,d:()=>{D(ARVP53,ax*TS-15,ay*TS-50);luzesArvore53(ax*TS,ay*TS-50,30,50,now)}});
    if(presenteHoje53()){const[px,py]=FAZ53.pres;list.push({b:(py+1)*TS-2,d:()=>{const k=S.dia%PRES53.length,pulo=Math.abs(Math.sin(now/260))*1.5;D(PRES53[k],px*TS+3,(py+1)*TS-12-pulo);ctx.fillStyle=cA('rgba(255,240,160,',.5+.5*Math.sin(now/200));ctx.fillRect(px*TS+8,(py+1)*TS-16-pulo,1,1)}})}
    for(const[x,y]of FAZ53.boneco)list.push({b:y*TS,d:()=>D(BONECO53,x*TS-9,y*TS-24)})}
}catch(e){}return r}}
function luzesArvore53(cx,top,W,H,now){for(let k=0;k<Math.round(W*.7);k++){const u=((k*.618)%1),y=top+10+u*(H-20),w=(W/2-3)*((y-top-6)/(H-14)),x=cx+((k*.377)%1-.5)*2*w;const on=((Math.floor(now/380)+k)%4)!==0,c=COR53[k%COR53.length];ctx.fillStyle=on?c:'#2a3a2a';ctx.fillRect(x-.7,y-.7,1.4,1.4);if(on)LUZ53.push([x,y,c,1])}
  const tw=.6+.4*Math.sin(now/300);ctx.fillStyle=cA('rgba(255,240,150,',.25*tw);ctx.beginPath();ctx.arc(cx,top+4,5+tw*2,0,7);ctx.fill()}
/* de noite as lâmpadas brilham de verdade */
{const _em=emissive;emissive=function(){const r=_em.apply(this,arguments);try{if(natal53()&&(S.min>=1020||S.min<390)&&!MAP.interior)for(const[x,y,c,on]of LUZ53)if(on){ectx.fillStyle=c;ectx.fillRect(x-1,y-.6,2,2.2)}}catch(e){}return r}}
{const _ll=lightsList;lightsList=function(){const L=_ll();try{if(natal53()&&!MAP.interior&&!MAP.mina){if(MAP===VILA){const[ax,ay]=VILA53.arv;L.push([ax*TS*AR,(ay*TS-56)*AR,110*AR,1.2,[1.2,.95,.7]])}if(MAP===S){const[ax,ay]=FAZ53.arv;L.push([ax*TS*AR,(ay*TS-26)*AR,50*AR,.9,[1.2,.9,.7]])}}}catch(e){}return L}}
/* ---------- neve caindo sempre no inverno, lá fora ---------- */
const FLOCO53=[];for(let i=0;i<90;i++)FLOCO53.push({x:Math.random(),y:Math.random(),z:.4+Math.random()*.9,f:Math.random()*6});
{const _dd=desenharDano44;desenharDano44=function(now){try{if(natal53()&&!MAP.interior&&!MAP.mina){const t=now/1000;for(const f of FLOCO53){const x=camX+(((f.x*VW+Math.sin(t*.8+f.f)*8*f.z+t*4*f.z)%VW)+VW)%VW,y=camY+((f.y*VH+t*14*f.z)%VH);ctx.fillStyle=cA('rgba(255,255,255,',.45+.4*f.z);ctx.fillRect(x,y,f.z>1?1.4:1,f.z>1?1.4:1)}}}catch(e){}return _dd.apply(this,arguments)}}
/* ---------- Papai Noel na praça (fim de tarde e noite) e presente do dia no sítio ---------- */
const noelAqui53=()=>natal53()&&S.min>=900&&S.min<1380;
const presenteHoje53=()=>natal53()&&S.presNatal53!==S.ano*100+S.dia;
const PREMIO53=[['chocolate_quente',2],['biscoito_natal',3],['panetone',1],['rabanada',2],['s_couve_flor',5],['s_brocolis',5],['s_beterraba',5],['ouro',2],['ametista',1],['mel',2],['queijo',2],['diamante',1]];
function abrePresente53(lista,txt){const ok=lista.filter(([id])=>ITEMS[id]);const[id,q]=ok[Math.random()*ok.length|0]||['ouro',1];if(!ganho156(id,q)){toast('Mochila cheia! Abra espaço pra abrir o presente.');return false}
  sfx('nivel');vib&&vib(30);try{burst(S.px,S.py-14,24,COR53,{sp:.08,up:.09,life:900})}catch(e){}toast(`🎁 ${txt} ${q}× ${ITEMS[id].nome}!`);bar&&bar();salvar();return true}
{const _ua=usarAgora;usarAgora=function(tx,ty){try{if(natal53()&&busy<=0){
  if(MAP===S&&presenteHoje53()&&tx===FAZ53.pres[0]&&ty===FAZ53.pres[1]){if(abrePresente53(PREMIO53,'Presente de Natal debaixo da árvore:'))S.presNatal53=S.ano*100+S.dia;return}
  if(MAP===VILA&&noelAqui53()&&tx===24&&(ty===16||ty===15)){S.noel53=S.noel53||{};const k=S.ano*100+S.dia;
    if(S.dia===25&&!S.noel53['n'+S.ano]){if(abrePresente53([['diamante',1],['panetone',3],['ametista',2],['chocolate_quente',4]],'Ho ho ho! Feliz Natal! Papai Noel te deu'))S.noel53['n'+S.ano]=1;return}
    if(S.noel53.d!==k){if(abrePresente53([['biscoito_natal',2],['chocolate_quente',1],['bala53',3]],'Ho ho ho! Papai Noel te deu'))S.noel53.d=k;return}
    toast(S.dia<25?`🎅 Ho ho ho! Volte amanhã. Faltam ${25-S.dia} dias pro Natal!`:'🎅 Ho ho ho! Feliz Natal! Volte amanhã!');return}
  if(MAP===VILA&&((tx===22&&ty===16)||(tx===26&&ty===13)||(tx===9&&ty===18))){toast(tx===22?'🎄 A árvore de Natal da praça. Dizem que dá pra ver a estrela lá da serra.':'⛄ Alguém fez um boneco de neve caprichado.');return}
  if(MAP===S&&tx===16&&ty===11){toast('⛄ Seu boneco de neve. Ele cuida do sítio no inverno.');return}}}catch(e){}return _ua.apply(this,arguments)}}
/* ---------- Ceia de Natal (dia 25) ---------- */
FESTAS.push({id:'natal',nome:'Ceia de Natal',est:3,dia:25,ini:1080,fim:1380,cores:['#d8262a','#2e8a3e','#ffd23a','#ffffff','#d8262a','#2e8a3e'],txt:'Hoje é Natal! Ceia na praça das 18h às 23h. Papai Noel está lá com um presente especial pra você!'});
/* ---------- comidas de Natal ---------- */
ITEMS.bala53={nome:'Bala de Natal',venda:8,comida:6};
const NATAL_PRATOS53={rabanada:{r:['pao','#leite','#doce'],e:70,v:160,n:'Rabanada',d:'Pão dormido, leite, ovo e açúcar com canela. Cheiro de Natal.'},
  panetone:{r:['#grao','#ovo','#doce','uva'],e:95,v:280,n:'Panetone',d:'Fofo, com uva passa. Rende uma família inteira.'},
  chocolate_quente:{r:['#leite','#doce','#doce'],e:50,v:120,n:'Chocolate quente',d:'Grosso e quentinho, pra noite fria da serra.'},
  biscoito_natal:{r:['#grao','#ovo','#doce'],e:40,v:110,n:'Biscoito de Natal',d:'Biscoito em forma de estrela e de pinheiro.'},
  ceia_natal:{r:['batata','cebola','abobora','#ovo'],e:160,v:460,n:'Ceia de Natal',d:'Farofa, batata assada e abóbora no forno. Comida de reunir gente.'}};
for(const k in NATAL_PRATOS53){const p=NATAL_PRATOS53[k];PRATOS[k]={r:p.r,e:p.e,v:p.v,n:p.n};if(!ITEMS[k])ITEMS[k]={nome:p.n,venda:p.v,comida:p.e,caseira:1};try{DESC[k]=p.d+` Recupera ${p.e} de energia.`}catch(e){}}
try{DESC.bala53='Bala listrada de vermelho e branco. Presente do Papai Noel.'}catch(e){}
/* ---------- recado quando o inverno chega ---------- */
{const _fd=fimDoDia;fimDoDia=function(){const e0=S.est;const r=_fd.apply(this,arguments);try{if(S.est===3&&e0!==3)setTimeout(()=>toast('🎄 O inverno chegou e a Serra virou Natal! Todo dia tem presente debaixo da árvore do sítio.'),4500);
  else if(natal53()&&S.dia===25)setTimeout(()=>toast('🎅 Feliz Natal! Hoje tem Ceia na praça às 18h.'),4500)}catch(e){}return r}}

/* ---------- o trenó do Papai Noel cruzando o céu de noite ---------- */
const RENA53=px50(12,9,set=>{const c='#a8743a';for(let x=2;x<10;x++){set(x,4,c);set(x,5,c)}set(10,3,c);set(11,3,c);set(10,2,c);set(9,1,c);set(11,1,c);set(8,0,c);set(10,0,c);for(const x of[3,4,8,9])for(let y=6;y<9;y++)set(x+(y===8?(x%2?1:-1):0),y,c);set(1,4,c)});
const TRENO53=px50(22,12,set=>{for(let x=4;x<20;x++)for(let y=4;y<9;y++)set(x,y,y<5?'#e0303a':'#b8202a');for(let x=2;x<22;x++)set(x,10,'#ffd23a');set(2,9,'#ffd23a');set(21,9,'#ffd23a');
  for(let y=0;y<5;y++)for(let x=12;x<17;x++)set(x,y,'#d8262a');set(14,0,'#ffffff');set(13,1,'#f0c8a0');set(15,1,'#f0c8a0');for(let x=12;x<17;x++)set(x,2,'#ffffff');for(let y=0;y<5;y++)for(let x=5;x<10;x++)set(x,y,y%2?'#3a7aff':'#2e8a3e')});
let TREN53={ate:0,ini:0};
{const _dd=desenharDano44;desenharDano44=function(now){try{const noite=S.min>=1110||S.min<300;if(natal53()&&noite&&!MAP.interior&&!MAP.mina){
  if(!TREN53.ini&&now>TREN53.ate){TREN53.ini=now;TREN53.y=.12+Math.random()*.15}
  if(TREN53.ini){const u=(now-TREN53.ini)/11000;if(u>1){TREN53.ini=0;TREN53.ate=now+60000+Math.random()*90000}else{const x0=camX+VW*(1.15-u*1.4),y0=camY+VH*TREN53.y+Math.sin(u*9)*3;
    ctx.fillStyle='rgba(0,0,0,.18)';ctx.beginPath();ctx.ellipse(x0+40,y0+38,34,3,0,0,7);ctx.fill();ctx.fillStyle='rgba(255,240,180,.10)';ctx.beginPath();ctx.ellipse(x0+40,y0+6,46,12,0,0,7);ctx.fill();
    for(let k=0;k<4;k++){const bob=Math.sin(now/120+k)*1.2;D(RENA53,x0+k*13,y0+bob);ctx.fillStyle='#e8d0a0';ctx.fillRect(x0+k*13+3,y0+bob+4,5,.8);if(k===0){ctx.fillStyle=cA('rgba(255,40,40,',.7+.3*Math.sin(now/90));ctx.fillRect(x0+.5,y0+3.6+bob,1.4,1.4)}}
    ctx.strokeStyle='rgba(200,160,80,.7)';ctx.lineWidth=.4;ctx.beginPath();ctx.moveTo(x0+12,y0+5);ctx.lineTo(x0+56,y0+9);ctx.stroke();D(TRENO53,x0+54,y0+1);
    for(let k=0;k<10;k++){const tx=x0+76+k*5+Math.sin(now/100+k)*2,ty=y0+10+Math.sin(k+now/200)*2;ctx.fillStyle=cA('rgba(255,240,170,',.9-k*.07);ctx.fillRect(tx,ty,1.4,1.4)}}}}}catch(e){}return _dd.apply(this,arguments)}}
/* ---------- dentro das casas: festão na parede, arvorezinha com presentes ---------- */
function arvInt53(){const M=MAP;if(!M||!M.interior)return null;if(M.arv53!==undefined)return M.arv53;M.arv53=null;
  const ocup=new Set();try{for(const m of M.mov||[])ocup.add(m.x+','+m.y)}catch(e){}
  for(const y of[M.oy+M.h-1,M.oy+M.h-2,M.oy,M.oy+1])for(let x=M.ox+M.w-1;x>=M.ox;x--){if(Math.abs(x-(M.ox+M.R.porta))<2)continue;if(!_solidBase53(x,y)&&!ocup.has(x+','+y)&&!_solidBase53(x,y+1)){M.arv53=[x,y];return M.arv53}}
  return null}
let _solidBase53=null;
{const _s2=solid;_solidBase53=_s2;solid=function(tx,ty){try{if(natal53()&&MAP&&MAP.interior){const a=MAP.arv53;if(a&&a[0]===tx&&a[1]===ty)return true}}catch(e){}return _s2(tx,ty)}}
{const _dc2=desenharPetInt;desenharPetInt=function(now,list){const r=_dc2.apply(this,arguments);try{if(!natal53()||!MAP.interior)return r;const M=MAP;
  list.push({b:(M.oy-.5)*TS,d:()=>{const x0=M.ox*TS+2,x1=(M.ox+M.w)*TS-2,y=(M.oy-1)*TS+2;
    ctx.strokeStyle='#1e5a2a';ctx.lineWidth=2.2;ctx.beginPath();const n=Math.max(2,M.w/2|0);for(let k=0;k<=n*8;k++){const u=k/(n*8),x=x0+(x1-x0)*u,yy=y+Math.abs(Math.sin(u*n*Math.PI))*4;k?ctx.lineTo(x,yy):ctx.moveTo(x,yy)}ctx.stroke();
    for(let k=0;k<=n;k++){const x=x0+(x1-x0)*k/n;ctx.fillStyle='#d8262a';ctx.fillRect(x-1.5,y-1,3,2);ctx.fillRect(x-2.5,y+1,1.5,2);ctx.fillRect(x+1,y+1,1.5,2)}
    for(let k=0;k<n*4;k++){const u=(k+.5)/(n*4),x=x0+(x1-x0)*u,yy=y+Math.abs(Math.sin(u*n*Math.PI))*4+1.5,on=((Math.floor(now/420)+k)%3)!==0;ctx.fillStyle=on?COR53[k%COR53.length]:'#333';ctx.fillRect(x-.6,yy,1.2,1.4)}}});
  const a=arvInt53();if(a){const[x,y]=a;list.push({b:(y+1)*TS-1,d:()=>{D(ARVP53,x*TS-7,(y+1)*TS-50);luzesArvore53(x*TS+8,(y+1)*TS-50,30,50,now);D(PRES53[(x+y)%5],x*TS-4,(y+1)*TS-9);D(PRES53[(x+y+2)%5],x*TS+9,(y+1)*TS-8)}})}
}catch(e){}return r}}
/* ---------- os moradores falam do Natal ---------- */
const FALA_NATAL53={geral:['Já montou sua árvore? Aqui em casa a gente monta no primeiro dia de inverno, é tradição.','Natal na serra é outra coisa. Frio, lareira e a vila inteira acesa.','Viu o Papai Noel na praça? Ele dá bala pra todo mundo, até pra gente grande!','Dia 25 tem Ceia na praça. Ninguém passa o Natal sozinho por aqui.','Eu já embrulhei os presentes. Só falta lembrar onde escondi.','O pisca-pisca da loja queimou duas vezes esse ano. A Rosa não desiste.','De noite, olha pro céu. Tem gente que jura que viu um trenó passando.','Rabanada no café da manhã de Natal. Quem inventou isso merece um prêmio.','Neve de verdade na serra, olha só. Faz anos que não caía assim.','Fiz um boneco de neve atrás de casa. Ficou meio torto, mas é meu.'],
  rosa:['A loja tá cheia de enfeite, viu? Pisca-pisca, fita, bola... pode olhar à vontade.','No Natal eu faço panetone pra vila toda. Se sobrar, é seu.'],
  antonio:['Quem acende a estrela da árvore da praça sou eu. Quarenta anos fazendo isso.','No Natal a capela fica cheia. Até quem não vem o ano inteiro aparece.'],
  lia:['Esse ano eu pedi ao Papai Noel uma vara de pescar nova. Já mandei a carta!','Natal é o único dia que meu pai não vai pro rio. Ele diz que até o peixe descansa.'],
  bento:['No Natal eu faço a farofa da ceia. Receita da minha avó, ninguém tira de mim.','Embrulhei uma ferradura de presente pro Tião. Ele vai achar graça.'],
  tiao:['Natal é tempo de agradecer a colheita do ano. Até a que deu errado.','Lá na roça a gente fazia presépio com bicho de verdade. A vaca nunca ficava parada.']};
{const _fv=falaViva;falaViva=function(n){try{if(natal53()&&Math.random()<.75){const L=(FALA_NATAL53[n.id]||[]).concat(FALA_NATAL53.geral);return L[Math.random()*L.length|0]}}catch(e){}return _fv.apply(this,arguments)}}
{const _ll2=lightsList;lightsList=function(){const L=_ll2();try{if(natal53()&&MAP.interior&&MAP.arv53){const[x,y]=MAP.arv53;L.push([(x*TS+8)*AR,(y*TS-12)*AR,46*AR,.8,[1.25,.95,.75]])}}catch(e){}return L}}
