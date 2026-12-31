/* ================= CASA QUE CRESCE (137): casa média com varanda, casarão de dois andares com quintal,
   obra à vista com o Tião indo e voltando a pé, segundo andar e móveis novos ================= */
const CG137={};
/* ---------- pincel: 1 unidade = meio pixel do jogo ---------- */
function tela137(w,h,fn){const c=document.createElement('canvas');c.width=w*2;c.height=h*2;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.scale(2,2);
  const R=(x,y,wd,hg,cor)=>{g.fillStyle=cor;g.fillRect(x,y,wd,hg)};fn(R,g);return c}
const sem137=(a,b)=>((a*73856093)^(b*19349663))>>>0;
/* telhado de telhas: trapézio de (x0..x1) no beiral até (t0..t1) na cumeeira */
function telhado137(R,x0,x1,t0,t1,yT,yB){const T=['#8a4a26','#9c5a30','#ac6a3a','#7c3e20'],alt=yB-yT;
  for(let y=yT;y<yB;y++){const k=(y-yT)/alt,a=Math.round(t0+(x0-t0)*k),b=Math.round(t1+(x1-t1)*k),fi=((y-yT)/6)|0,ly=(y-yT)%6;
    R(a,y,b-a,1,'#5a2a14');
    for(let x=a+1;x<b-1;){const o=(fi%2)*4,ini=x,seg=8-((x+o)%8),fim=Math.min(b-1,x+seg),q=sem137((x+o)>>3,fi)%4;
      if(ly<5)R(ini,y,fim-ini,1,T[q]);if(ly===0)R(ini,y,fim-ini,1,'#c8844c');if(fim<b-1)R(fim-1,y,1,1,'#5a2a14');x=fim}
    R(a,y,2,1,'#d8955a');R(b-2,y,2,1,'#4a2010')}
  R(t0-2,yT-3,t1-t0+4,3,'#6a3418');R(t0-2,yT-3,t1-t0+4,1,'#e0a066');R(x0-2,yB,x1-x0+4,4,'#4a2412');R(x0-2,yB,x1-x0+4,1,'#8a5a32');
  if(S.est===3){/* neve na cumeeira, no alto do telhado e no beiral */for(let y=yT;y<yT+alt*.45;y++){const k=(y-yT)/alt,a=Math.round(t0+(x0-t0)*k),b=Math.round(t1+(x1-t1)*k);
      for(let x=a;x<b;x+=4)if(sem137(x>>2,y)%100>k*230)R(x,y,Math.min(4,b-x),1,y%3?'#f4f8ff':'#d4e0f0')}
    R(t0-3,yT-5,t1-t0+6,4,'#f4f8ff');R(t0-3,yT-2,t1-t0+6,1,'#c4d2e8');for(let x=x0-2;x<x1;x+=6)R(x,yB-1,Math.min(6,x1+2-x),2+sem137(x,3)%3,'#f4f8ff')}}
function empena137(R,cx,meia,yT,yB,cor){for(let y=yT;y<yB;y++){const w=Math.round((y-yT)/(yB-yT)*meia);R(cx-w,y,w*2,1,cor||((y%5===0)?'#8a5a32':'#b07a46'));
    R(cx-w-5,y,6,1,'#7c3e20');R(cx+w-1,y,6,1,'#5a2a14');R(cx-w-5,y,2,1,'#d8955a')}
  R(cx-3,yT-3,6,4,'#6a3418');R(cx-3,yT-3,6,1,'#e0a066')}
function tabuas137(R,x,y,w,h){R(x,y,w,h,'#b07a46');for(let j=0;j<h;j+=7){R(x,y+j,w,1,'#d29a62');R(x,y+j+6,w,1,'#7c4e28');
    for(let i=(sem137(j,3)%23)+6;i<w;i+=31)R(x+i,y+j+1,1,5,'#8a5a32')}R(x,y,3,h,'#6a4020');R(x+w-3,y,3,h,'#5a3418')}
function pedras137(R,x,y,w,h){R(x,y,w,h,'#5e5a56');for(let j=0,l=0;j<h;j+=8,l++){for(let i=-((l%2)*7);i<w;i+=14){const a=Math.max(0,i),b=Math.min(w,i+13);if(b-a<2)continue;const q=sem137(i+99,l)%3;
      R(x+a,y+j,b-a,Math.min(7,h-j),['#a8a29a','#968f88','#b4aea4'][q]);R(x+a,y+j,b-a,1,'#ccc6bc');if(h-j>6)R(x+a,y+j+6,b-a,1,'#7c766e')}}}
function reboco137(R,x,y,w,h){R(x,y,w,h,'#eadcb8');for(let k=0;k<w*h/90;k++){const q=sem137(k,w);R(x+q%w,y+(q>>8)%h,1,1,(q&1)?'#dccaa0':'#f6ecd0')}R(x,y,w,3,'#cdb888')}
function viga137(R,x,y,w,h){R(x,y,w,h,'#6a4020');R(x,y,w>h?w:1,w>h?1:h,'#9a6a3c');if(w>h)R(x,y+h-1,w,1,'#43260f');else R(x+w-1,y,1,h,'#43260f')}
function janela137(R,x,y,w,h,lit,est,flor,venez){
  if(venez!==false){for(const vx of[x-9,x+w+2]){R(vx,y-1,7,h+2,'#1f4a68');R(vx+1,y,5,h,'#33719a');for(let j=2;j<h-1;j+=4)R(vx+1,y+j,5,1,'#24587c');R(vx+1,y,1,h,'#5a9cc2')}}
  R(x-2,y-3,w+4,h+5,'#4a2a12');R(x-1,y-2,w+2,h+3,'#f4ead2');R(x+1,y,w-2,h-1,lit?'#ffd66e':'#6c9cbe');
  if(lit){R(x+1,y,w-2,5,'#fff0b4');R(x+2,y+h-6,w-4,4,'#f0b048')}else{R(x+1,y,w-2,5,'#a8cce0');for(let k=0;k<6;k++)R(x+3+k,y+9-k,2,1,'#d8ecf6')}
  R(x+1,y,5,9,'#d8564a');R(x+w-6,y,5,9,'#d8564a');R(x+1,y+9,3,3,'#b83c32');R(x+w-4,y+9,3,3,'#b83c32');
  R(x+(w>>1)-1,y,2,h-1,'#f4ead2');R(x+1,y+(h>>1),w-2,2,'#f4ead2');
  if(flor){R(x-3,y+h+2,w+6,6,'#6a3a1c');R(x-3,y+h+2,w+6,1,'#a86a38');flores137(R,x-2,y+h-1,w+4,est)}}
function flores137(R,x,y,w,est){for(let i=0;i<w;i+=3){R(x+i,y+1+(i%2),3,3,i%6?'#4c7c24':'#6a9c30');
  if(est<3&&i%6===0)R(x+i,y-1+(i%4?1:0),3,3,est===2?['#e88a2c','#c8502a','#f0b838'][(i/6|0)%3]:['#f06a8a','#f8dc60','#f4f0ff','#e85a5a'][(i/6|0)%4]);
  if(est===3&&i%9===0)R(x+i,y,3,2,'#eef4fa')}}
function porta137(R,x,y,w,h,lit){R(x-4,y-5,w+8,h+5,'#43260f');R(x-2,y-3,w+4,h+3,'#d8c8a4');R(x,y,w,h,'#7a4624');
  for(let i=4;i<w;i+=7)R(x+i,y,1,h,'#56301a');R(x,y,w,2,'#a86c3c');R(x,y+12,w,3,'#43260f');R(x,y+h-14,w,3,'#43260f');
  R(x+5,y+3,w-10,9,lit?'#ffd66e':'#4a6c8a');R(x+(w>>1)-1,y+3,2,9,'#7a4624');R(x+w-6,y+(h>>1)+3,3,3,'#f0c040');R(x+w-6,y+(h>>1)+3,1,1,'#fff0a0')}
function lampiao137(R,x,y,lit){R(x,y,8,11,'#2a1c10');R(x+1,y+2,6,7,lit?'#ffe488':'#8a7c5c');R(x+3,y+2,1,7,'#2a1c10');R(x-1,y-2,10,2,'#2a1c10');R(x+3,y-5,2,3,'#2a1c10');if(lit)R(x+2,y+3,2,3,'#fff8d0')}
function chamine137(R,x,y,w,h){pedras137(R,x,y,w,h);R(x,y,2,h,'#ccc6bc');R(x+w-3,y,3,h,'#4e4a46');R(x-3,y-5,w+6,6,'#4e4a46');R(x-3,y-5,w+6,1,'#8a857e')}
function pilar137(R,x,y,h){R(x,y,6,h,'#e8dcc0');R(x,y,2,h,'#fff6de');R(x+4,y,2,h,'#b0a084');R(x-2,y,10,4,'#d8c8a4');R(x-2,y+h-6,10,6,'#c4b490');R(x-2,y+h-6,10,1,'#fff6de')}
function guarda137(R,x,y,w,h){R(x,y,w,3,'#f4ead2');R(x,y+3,w,1,'#a89878');for(let i=2;i<w-2;i+=8){R(x+i,y+3,3,h-6,'#e8dcc0');R(x+i+2,y+3,1,h-6,'#b0a084')}R(x,y+h-3,w,3,'#d8c8a4')}
function deck137(R,y,h,w,porta){R(0,y,w,h,'#8a5a32');R(0,y,w,2,'#d29a62');for(let i=0;i<w;i+=13){R(i,y+2,1,h-5,'#6a4020');R(i+1,y+2,1,h-5,'#a87444')}R(0,y+h-3,w,3,'#43260f');
  R(porta-20,y+h-9,40,9,'#8e8880');R(porta-20,y+h-9,40,2,'#d0cac0');R(porta-15,y+h-14,30,5,'#a8a29a');R(porta-15,y+h-14,30,1,'#e0dad0')}
function canteiro137(R,x,y,w,est){R(x,y+4,w,8,'#5a3418');R(x+1,y+4,w-2,2,'#7c4e28');flores137(R,x+2,y+1,w-4,est);flores137(R,x+4,y+4,w-8,est);
  for(let i=0;i<w;i+=8){R(x+i,y+5,4,9,'#f4ead2');R(x+i+1,y+3,2,2,'#f4ead2');R(x+i+3,y+5,1,9,'#b8a88a')}R(x,y+8,w,2,'#e4d6b6')}
function hera137(R,x,y,h,est){for(let k=0;k<h;k+=3){const q=sem137(k,x),dx=(q%9)-4;R(x+dx,y+k,4,3,['#3c6818','#54862a','#74a23a'][q%3]);if(q%5===0)R(x+dx+3,y+k+1,3,3,est===2?'#c86a24':'#3c6818')}}
/* ---------- casa média: mais larga, frontão no meio e varanda na frente ---------- */
function casaMedia137(lit,est){return tela137(224,200,(R)=>{const cx=112;
  chamine137(R,172,20,20,62);
  telhado137(R,4,220,38,186,44,100);
  empena137(R,cx,52,10,70);
  R(cx-13,34,26,26,'#43260f');R(cx-10,37,20,20,lit?'#ffd66e':'#6c9cbe');R(cx-10,37,20,5,lit?'#fff0b4':'#a8cce0');R(cx-1,37,2,20,'#f4ead2');R(cx-10,46,20,2,'#f4ead2');R(cx-13,60,26,3,'#d29a62');
  tabuas137(R,14,104,196,46);pedras137(R,14,150,196,36);viga137(R,14,147,196,5);
  /* varanda: telhado, pilares e guarda-corpo */
  telhado137(R,4,220,16,208,104,124);
  janela137(R,34,139,30,28,lit,est,true);janela137(R,160,139,30,28,lit,est,true);
  porta137(R,98,136,28,50,lit);lampiao137(R,84,142,lit);lampiao137(R,132,142,lit);
  deck137(R,184,16,224,cx);
  for(const x of[8,72,146,210])pilar137(R,x,128,58);
  guarda137(R,14,167,58,19);guarda137(R,152,167,58,19);
  canteiro137(R,2,186,68,est);canteiro137(R,154,186,68,est);
  hera137(R,18,130,52,est)})}
/* ---------- casarão: dois andares, sacada, duas águas-furtadas ---------- */
function casarao137(lit,est){return tela137(224,224,(R)=>{const cx=112;
  chamine137(R,30,14,18,52);chamine137(R,178,14,18,52);
  telhado137(R,4,220,44,180,22,82);
  for(const x of[44,148]){R(x+2,44,28,26,'#a86c3c');R(x+2,44,2,26,'#d29a62');empena137(R,x+16,17,24,46,'#8a5a32');
    R(x+7,48,18,18,'#43260f');R(x+9,50,14,14,lit?'#ffd66e':'#6c9cbe');R(x+9,50,14,4,lit?'#fff0b4':'#a8cce0');R(x+15,50,2,14,'#f4ead2');R(x+5,66,22,4,'#d29a62')}
  empena137(R,cx,40,4,50);
  R(cx-9,24,18,18,'#43260f');R(cx-7,26,14,14,lit?'#ffd66e':'#6c9cbe');R(cx-1,26,2,14,'#f4ead2');R(cx-7,32,14,2,'#f4ead2');
  /* andar de cima */
  reboco137(R,14,86,196,52);for(const x of[14,68,150,205])viga137(R,x,86,5,52);viga137(R,14,86,196,5);
  for(let k=0;k<16;k++){R(19+k,136-k*3,3,3,'#6a4020');R(200-k,136-k*3,3,3,'#6a4020')}
  janela137(R,36,98,24,24,lit,est,false);janela137(R,164,98,24,24,lit,est,false);
  R(92,96,40,42,'#43260f');R(94,98,36,40,'#d8c8a4');for(const x of[96,113]){R(x,100,15,38,lit?'#ffd66e':'#6c9cbe');R(x,100,15,7,lit?'#fff0b4':'#a8cce0');R(x+7,100,1,38,'#f4ead2');R(x,116,15,2,'#f4ead2')}
  /* térreo */
  tabuas137(R,14,142,196,30);pedras137(R,14,172,196,36);viga137(R,14,169,196,5);
  janela137(R,34,168,30,26,lit,est,true);janela137(R,160,168,30,26,lit,est,true);
  porta137(R,98,162,28,46,lit);lampiao137(R,84,170,lit);lampiao137(R,132,170,lit);
  /* sacada */
  R(4,138,216,10,'#8a5a32');R(4,138,216,2,'#d29a62');R(4,146,216,3,'#43260f');for(let i=10;i<214;i+=18)R(i,149,4,5,'#6a4020');
  guarda137(R,4,118,88,20);guarda137(R,132,118,88,20);
  for(const x of[12,54,88,130]){R(x,112,9,8,'#b05a3a');R(x,112,9,1,'#e08a62');flores137(R,x-1,107,11,est)}
  for(const x of[168,200]){R(x,112,9,8,'#b05a3a');R(x,112,9,1,'#e08a62');flores137(R,x-1,107,11,est)}
  deck137(R,208,16,224,cx);
  for(const x of[8,72,146,210])pilar137(R,x,148,62);
  canteiro137(R,2,210,68,est);canteiro137(R,154,210,68,est);
  hera137(R,18,92,112,est);hera137(R,206,150,54,est)})}
/* ---------- quintal do casarão: pergolado, mesa e bancos ---------- */
function quintal137(est){return tela137(64,96,(R)=>{
  R(2,54,60,40,'#9a948a');for(let j=0;j<40;j+=10)for(let i=(j%20?7:0);i<56;i+=15){R(2+i,54+j,13,8,sem137(i,j)%2?'#b4aea4':'#a8a29a');R(2+i,54+j,13,1,'#ccc6bc')}
  for(const x of[4,56]){R(x,16,4,58,'#6a4020');R(x,16,1,58,'#a87444')}
  R(20,66,24,4,'#c8925a');R(20,66,24,1,'#e8b880');R(22,70,3,12,'#6a4020');R(39,70,3,12,'#6a4020');R(27,61,6,5,'#f4ead2');R(33,63,3,2,'#f4ead2');
  for(const x of[9,47]){R(x,74,10,4,'#a86c3c');R(x,74,10,1,'#d29a62');R(x+1,78,2,8,'#6a4020');R(x+7,78,2,8,'#6a4020')}
  for(const x of[6,50]){R(x,86,9,8,'#b05a3a');R(x,86,9,1,'#e08a62');flores137(R,x-1,81,11,est)}
  for(const y of[12,22]){R(0,y,64,4,'#8a5a32');R(0,y,64,1,'#d29a62')}for(let i=2;i<62;i+=10)R(i,8,4,20,'#7c4e28');
  for(let k=0;k<70;k++){const q=sem137(k,7),x=q%60,y=6+((q>>9)%20);R(x,y,5,4,['#3c6818','#54862a','#74a23a'][q%3]);if(est<2&&k%9===0)R(x+1,y+3,3,6,'#a878d0');if(est===2&&k%11===0)R(x+1,y+2,3,3,'#d8702c')}})}
function sprCasa137(nivel){const lit=S.min>=1080||S.min<330,k=nivel+':'+(lit?1:0)+':'+S.est;return CG137[k]||(CG137[k]=nivel>=3?casarao137(lit,S.est):casaMedia137(lit,S.est))}
const sprQuintal137=()=>CG137['q'+S.est]||(CG137['q'+S.est]=quintal137(S.est));

/* ---------- estado da obra grande ---------- */
function obraCasa137(){if(!S.casa.obra)return null;const o=obraAtual();return o&&o.id==='casa'?o:null}
const obraComecou137=()=>{const o=obraCasa137();return !!(o&&diaAbs()>=o.ini)};
const largura137=()=>S.casa.nivel>=2||obraComecou137();

/* ---------- o terreno: a casa ocupa mais espaço ---------- */
function abrirEspaco137(x0,y0,x1,y1){const guardar={f:'cerca',A:'aspersor',Z:'aspersor2',8:'bau_madeira',9:'bau_ferro'};
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=idx(x,y),o=S.o[i];
    if(o){if(MAQ[o]){const m=S.maq&&S.maq[i];if(!(m&&m.out)&&addItem(MAQ[o].id,1)){S.o[i]='';delete S.maq[i]}else continue}
      else if(o==='8'||o==='9'){const A=(S.baus21||{})[i];if(A&&A.some(Boolean))continue;if(!addItem(guardar[o],1))continue;S.o[i]=''}
      else if(guardar[o]){if(!addItem(guardar[o],1))continue;S.o[i]=''}else{S.o[i]='';if(S.hp)delete S.hp[i]}}
    if(S.crops[i]){ganho156('s_'+S.crops[i].tipo,1);delete S.crops[i]}
    if(S.g[i]==='t')S.g[i]='g';if(S.postos)delete S.postos[i]}}
function sincCasa137(){const c=BUILD.find(b=>b.id==='casa');if(!c)return;const grande=largura137(),quintal=S.casa.nivel>=3;
  const qi=BUILD.findIndex(b=>b.id==='quintal137');
  if(grande){c.x=4;c.w=7}else{c.x=5;c.w=5}
  if(quintal&&qi<0)BUILD.push({id:'quintal137',x:4,y:8,w:2,h:3});else if(!quintal&&qi>=0)BUILD.splice(qi,1);
  if(MAP!==S)return;const marca=(grande?1:0)+(quintal?2:0);
  if(marca&&(S.casa.terreno137||0)<marca){abrirEspaco137(4,3,10,6);if(quintal)abrirEspaco137(4,8,5,10);
    S.casa.terreno137=marca;bar()}
  /* ninguém fica preso dentro da parede */
  const[px,py]=ptile();if(py>=3&&py<=6&&((grande&&px>=4&&px<=10))){S.px=7*TS+8;S.py=7*TS+12;snapCam=true}}
{const _u=update;update=function(dt){_u.apply(this,arguments);try{sincCasa137()}catch(e){avisoFalha('casa137: '+e.message)}}}
{const _u=usar;usar=function(tx,ty){if(MAP===S&&!P.place&&busy<=0){const b=buildingAt(tx,ty);if(b&&b.id==='quintal137'){toast('Seu quintal. Sombra, mesa posta e cheiro de flor.');sfx('tap');return}}return _u.apply(this,arguments)}}

/* ---------- o desenho ---------- */
function desenhaCasa137(nivel){const X=4*TS,Yb=7*TS,im=sprCasa137(nivel),w=im.width/AR,h=im.height/AR;ctx.drawImage(im,X,Yb-h,w,h);
  if(S.est<3){const now=performance.now(),L=nivel>=3?[[19.5,-108],[93.5,-108]]:[[90,-91]];for(const[dx,dy]of L)for(let k=0;k<3;k++){const a=((now/1400+k/3)%1);ctx.fillStyle=cA('rgba(210,210,215,',.55*(1-a));ctx.beginPath();ctx.arc(X+dx+a*5+Math.sin(now/500+k),Yb+dy-2-a*16,1+a*2.5,0,7);ctx.fill()}}}
/* janelas e lampiões acesos à noite, e as luzinhas de Natal */
const JAN137={2:[[17,69,15,14],[80,69,15,14],[50,19,10,10],[42,71,4,5],[66,71,4,5]],3:[[17,83,15,13],[80,83,15,13],[47,49,18,19],[18,49,12,12],[82,49,12,12],[26,25,7,7],[78,25,7,7],[42,85,4,5],[66,85,4,5]]};
const casaGrande137=()=>MAP===S&&S.casa.nivel>=2&&!MAP.interior;
{const _ll=lightsList;lightsList=function(){const L=_ll.apply(this,arguments);if(!casaGrande137()||S.min<1020)return L;const nf=Math.min(1,(S.min-1020)/120),X=4*TS,Y=7*TS-(S.casa.nivel>=3?112:100);
  for(const[x,y,w,h]of JAN137[Math.min(3,S.casa.nivel)])if(w>8)L.push([(X+x+w/2)*AR,(Y+y+h/2)*AR,34*AR,.6*nf,WARM]);L.push([(X+56)*AR,(Y+(S.casa.nivel>=3?96:84))*AR,52*AR,.9*nf,[1.2,.75,.35]]);return L}}
{const _em=emissive;emissive=function(){_em.apply(this,arguments);if(S.min<1080||!casaGrande137())return;const X=4*TS,Y=7*TS-(S.casa.nivel>=3?112:100);
  ectx.fillStyle='rgba(255,200,90,.45)';for(const[x,y,w,h]of JAN137[Math.min(3,S.casa.nivel)])ectx.fillRect(X+x,Y+y,w,h)}}
{const _dc=desenharColeta;desenharColeta=function(now,list){const r=_dc.apply(this,arguments);try{if(casaGrande137()&&natal53()){const X=4*TS,y=7*TS-(S.casa.nivel>=3?40:36);list.push({b:7*TS+.6,d:()=>{for(const q of cordao53(X+4,y,X+108,y,4,18,now,7))LUZ53.push(q)}})}}catch(e){}return r}}
{const _dc=desenharColeta;desenharColeta=function(now,list){const r=_dc.apply(this,arguments);try{if(MAP===S&&S.casa.nivel>=3){list.push({b:11*TS-1,d:()=>{const im=sprQuintal137();ctx.drawImage(im,4*TS,11*TS-48,32,48)}})}}catch(e){}return r}}

/* ---------- a obra: casa nova subindo por trás do andaime ---------- */
function andaime137(p,alto){const x0=4*TS-3,x1=11*TS+3,yb=7*TS;const poste=x=>{rr(x-.4,yb-alto,1.9,alto+2,'#3e3e46');rr(x,yb-alto,1,alto+1,'#a8aeb8')};
  for(const x of[x0,x0+26,x0+44,x1-44,x1-26,x1])poste(x);
  for(const y of[yb-30,yb-60,yb-alto+4]){if(y<yb-alto)continue;for(const[a,b]of[[x0,x0+44],[x1-44,x1]]){rr(a-1,y,b-a+3,2.5,MD[0]);rr(a-.5,y+.25,b-a+2,1.5,MD[4])}}
  ctx.strokeStyle='rgba(70,70,82,.85)';ctx.lineWidth=.6;ctx.beginPath();for(const[a,b]of[[x0,x0+26],[x1-26,x1]]){ctx.moveTo(a,yb-2);ctx.lineTo(b,yb-30);ctx.moveTo(b,yb-30);ctx.lineTo(a,yb-58)}ctx.stroke();
  /* lona e escada */
  if(p<.75){rr(x1-42,yb-alto+8,30,16,'#3e7aa6');rr(x1-42,yb-alto+8,30,2,'#7ab0d4');rr(x1-42,yb-alto+22,30,2,'#2a5878')}
  for(const x of[x0+8,x0+17])rr(x,yb-32,1.2,34,MD[1]);for(let k=0;k<7;k++)rr(x0+8,yb-28+k*4.4,10,1,MD[3])}
{const _do=desenharObraFaz;desenharObraFaz=function(now,list){const o=MAP===S&&obraCasa137();if(!o)return _do.apply(this,arguments);if(diaAbs()<o.ini)return;
  const p=obraProg(o),alvoN=Math.min(3,S.casa.nivel+1),im=sprCasa137(alvoN),w=im.width/AR,h=im.height/AR,X=4*TS,Yb=7*TS,vis=Math.max(.12,p)*h;
  list.push({b:Yb+.5,d:()=>{ctx.save();ctx.beginPath();ctx.rect(X-2,Yb-vis,w+4,vis+2);ctx.clip();ctx.drawImage(im,X,Yb-h,w,h);ctx.restore();
    ctx.save();ctx.globalAlpha=.18;ctx.beginPath();ctx.rect(X-2,Yb-h-2,w+4,h-vis+2);ctx.clip();ctx.drawImage(im,X,Yb-h,w,h);ctx.restore();andaime137(p,Math.min(h-12,vis+22))}});
  list.push({b:Yb+9,d:()=>{const n=Math.max(1,Math.ceil((1-p)*6));pilhaMadeira(11*TS+1,Yb+9,n);cavaleteSerra(3*TS-4,Yb+11,p<.9);
    for(let k=0;k<Math.ceil((1-p)*8);k++){const bx=3*TS+(k%4)*5,by=Yb+2-((k/4)|0)*3.5;rr(bx,by,4.5,3,'#8a3a22');rr(bx,by,4.5,.8,'#c86a46')}}})}}
{const _rt=remendosTelhado;remendosTelhado=function(){if(S.casa.nivel>=2){if((S.casa.etapa||0)>=4)return;const x=4*TS,y=7*TS-(S.casa.nivel>=3?86:72);
      ctx.fillStyle='#3a2418';fr(x+22,y+2,7,4);fr(x+84,y+6,6,4);ctx.fillStyle='#4a6a7a';fr(x+70,y-2,13,8);ctx.fillStyle='#5a7e90';fr(x+70,y-2,13,2);return}
    if(obraComecou137())return;return _rt.apply(this,arguments)}}

/* ---------- o Tião: sai da vila, vem a pé pela estrada, trabalha e volta só pra dormir ---------- */
const obraHoje137=()=>{const o=obraAtual();return o&&diaAbs()>=o.ini&&diaAbs()<=o.last?o:null};
const SAIDA137=[1.6,8.4];
let ROTA137=null,ROTA137K='';
function rotaSitio137(dest){const k=diaAbs()+':'+dest.join()+':'+(MAP===S?1:0);if(ROTA137K===k&&ROTA137)return ROTA137;
  const sx=S.W-2,sy=8,tx=Math.floor(dest[0]),ty=Math.floor(dest[1]);let pts=null;
  if(MAP===S){const prev=new Map([[idx(sx,sy),-1]]),fila=[[sx,sy]];
    for(let h=0;h<fila.length&&fila.length<2500;h++){const[x,y]=fila[h];if(x===tx&&y===ty)break;for(const[dx,dy]of[[-1,0],[0,-1],[0,1],[1,0]]){const a=x+dx,b=y+dy;if(a<0||b<0||a>=S.W||b>=S.H)continue;const j=idx(a,b);if(prev.has(j)||(solid(a,b)&&!(a===tx&&b===ty)))continue;prev.set(j,idx(x,y));fila.push([a,b])}}
    if(prev.has(idx(tx,ty))){pts=[];for(let j=idx(tx,ty);j>=0;j=prev.get(j))pts.push([(j%MW)+.5,((j/MW)|0)+.6]);pts.reverse();pts.push(dest)}}
  if(!pts)pts=[[sx+.5,8.6],[dest[0],8.6],dest];ROTA137=pts;ROTA137K=k;return pts}
function naRota137(pts,f){const L=[0];for(let i=1;i<pts.length;i++)L.push(L[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));
  const d=Math.max(0,Math.min(1,f))*L[L.length-1];let i=1;while(i<pts.length-1&&L[i]<d)i++;const a=pts[i-1],b=pts[i],s=L[i]-L[i-1]||1,t=(d-L[i-1])/s;
  const dx=b[0]-a[0],dy=b[1]-a[1];return{x:a[0]+dx*t,y:a[1]+dy*t,dir:Math.abs(dx)>Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'up':'down'),d}}
const minFino137=()=>S.min+Math.min(.99,tAcc/(7000*DIAK))*10;
const FALA_VOLTA137=['Vou indo. Amanhã cedo tô aqui de novo.','Por hoje chega. Serrote guardado, amanhã a gente continua.'],FALA_IDA137=['Bom dia! Deixei a marcenaria fechada. Enquanto a obra não acaba, sou todo seu.','Cheguei cedo. Parede boa se levanta com o sol ainda fraco.'];
function postoObra137(o){if(o.id==='casa'){const t=((minFino137()-480)/90)|0,L=[[3.5,7.85,'right'],[10.6,7.85,'left'],[5.4,7.5,'right'],[9.3,7.5,'left']];return L[((t%4)+4)%4]}
  if(o.id==='casaI')return[3.4,7.75,'right'];return[o.x+o.w+.45,o.y+o.h-.1,'left']}
{const _to=tiaoObra;tiaoObra=function(){const o=obraHoje137(),m=S.min;if(!o||m<430||m>=1080)return null;
  const P0=postoObra137(o),falta=Math.max(1,o.last+1-diaAbs());
  if(m>=480&&m<1020){const base=_to();const fala=base?base.fala:[`Mais ${falta} dia(s) e fica pronto.`];return{mapa:()=>S,x:P0[0],y:P0[1],dir:P0[2],obra:o,custom:desenharTiaoObra,fala}}
  const volta=m>=1020,f=volta?(minFino137()-1020)/55:(minFino137()-430)/48,pts=rotaSitio137([P0[0],P0[1]]);
  const q=naRota137(volta?pts.slice().reverse():pts,f),andando=f<1;
  return{mapa:()=>S,x:q.x,y:q.y,dir:andando?q.dir:'down',obra:o,anda:andando,passo:q.d*TS,custom:andando?desenharTiaoAndando137:desenharTiaoObra,fala:volta?FALA_VOLTA137:FALA_IDA137}}}
function desenharTiaoAndando137(now,list,n,st,p){const X=st.px,Y=st.py,dir=st.talking?st.pdir||p.dir:p.dir;
  list.push({b:Y,d:()=>{ctx.fillStyle='rgba(20,30,20,.3)';ctx.beginPath();ctx.ellipse(X,Y-.5,5.5*DK,1.8*DK,0,0,7);ctx.fill();
    drawDoll('tiao',X,Y,{dir,fase:st.talking?0:p.passo*.2,mov:st.talking?0:1,t:now,pisca:now%4100<140,olha:0});bolhaNPC(n,st,X,Y,now)}})}
/* na vila: de manhã ele caminha até a estrada do sítio; no fim do dia volta andando pra casa */
{const _nt=npcTarget;npcTarget=function(n){if(n.id==='tiao'){try{if(obraHoje137()&&!festaAgora()&&!(luau&&luau())){const m=S.min,st=NST.tiao;
      if(m>=390&&m<430)return SAIDA137;
      if(m>=1080){if(st.voltou137!==diaAbs()&&m<1140){st.voltou137=diaAbs();st.inside=false;st.fora=false;st.x=SAIDA137[0]*TS;st.y=SAIDA137[1]*TS;st.rt3=null}return'casa'}
      return'casa'}}catch(e){}}
    return _nt.apply(this,arguments)}}
{const _am=acaoMovel;acaoMovel=function(m){const d=MOV[m.id];if(d&&d.acao==='marcenaria'&&obraHoje137()){toast('Placa no balcão: “Fechado pra obra na fazenda. Volto só pra dormir. Tião”.');sfx('tap');return}return _am.apply(this,arguments)}}

/* ---------- pedir a reforma: prazo maior e nada de duas obras juntas ---------- */
const DIAS137=[0,3,5];
function reformaRow137(){const N=S.casa.nivel;if(N>=3)return null;const hz=cor(S.amigos.tiao.pts);
  const C=N===1?{p:30000,m:{madeira:300,pedra:150},t:'Reforma: casa média com varanda',d:`A casa fica mais larga, com frontão, varanda e canteiros. Por dentro, 12×8. ${DIAS137[1]} dias de obra, com a marcenaria fechada.`}
    :{p:150000,m:{madeira:600,pedra:300,ferro:30},t:'Reforma: casarão de dois andares',d:`Sobrado com sacada, quintal com pergolado e um segundo andar inteiro. ${DIAS137[2]} dias de obra, com a marcenaria fechada.`,req:4};
  return{id:'madeira',nome:C.t,p:C.p,m:C.m,d:C.d,bloq:obraAtual()||S.pend?'Termine a outra obra':C.req&&hz<C.req?`Precisa de ${C.req} ♥`:'',
    fn:()=>{S.casa.obra=diaAbs()+DIAS137[N]+1;S.flags.obraIni=null;fechar('mShop');salvar();toastLongo(`Fechado! Amanhã cedo o Tião vem pro sítio. São ${DIAS137[N]} dias de obra, e a marcenaria fica fechada até acabar.`)}}}

/* ---------- segundo andar ---------- */
let ANDAR137=0;
const temAndar137=()=>S.casa.nivel>=3;
const escada137=M=>({x:M.w-2,y:0,w:2,h:2});
const cima137=()=>S.casa.cima||(S.casa.cima=[{id:'tapete_listrado',x:5,y:3},{id:'vaso_samambaia',x:0,y:0}].filter(m=>MOV[m.id]));
{const _mi=montarInterior;montarInterior=function(id){const M=_mi.apply(this,arguments);if(id!=='minha'||!temAndar137())return M;
  if(ANDAR137!==1){recalcBlk(M);return M}
  const w=13,h=7,ox=Math.floor((MW-w)/2),oy=Math.floor((MH-h)/2)+1,g=Array(MW*MH).fill('v');
  for(let y=oy;y<oy+h;y++)for(let x=ox;x<ox+w;x++)g[idx(x,y)]='n';
  for(let x=ox-1;x<=ox+w;x++){g[idx(x,oy-1)]='x';g[idx(x,oy-2)]='x';g[idx(x,oy+h)]='x'}for(let y=oy-2;y<=oy+h;y++){g[idx(ox-1,y)]='x';g[idx(ox+w,y)]='x'}
  Object.assign(M,{g,ox,oy,w,h,andar:1,R:Object.assign({},ROOMS.minha,{jan:[2,6],porta:6}),mov:cima137()});recalcBlk(M);return M}}
const celEsc137=M=>{const e=escada137(M),L=[];for(let y=0;y<e.h;y++)for(let x=0;x<e.w;x++)L.push([e.x+x,e.y+y]);return L};
{const _cp=celulasParede;celulasParede=function(M){return M.andar?[]:_cp.apply(this,arguments)}}
{const _rb=recalcBlk;recalcBlk=function(M){_rb.apply(this,arguments);if(M.id==='minha'&&temAndar137())for(const[x,y]of celEsc137(M))M.blk.add(idx(M.ox+x,M.oy+y))}}
{const _vm=validoMovel;validoMovel=function(id,x,y){const M=MAP,d=MOV[id];if(M.id==='minha'&&temAndar137()&&d&&!d.tipo){const e=escada137(M);if(x<e.x+e.w&&x+d.w>e.x&&y<e.y+e.h&&y+d.h>e.y)return false}
  if(M.id==='minha'&&!M.andar&&temAndar137()&&d&&!d.tipo){if(!_vm.apply(this,arguments))return false;const e=escada137(M);M.mov.push({id,x,y});recalcBlk(M);const r=alcancaPorta(M,M.ox+e.x,M.oy+e.h);M.mov.pop();recalcBlk(M);return r}
  if(M.andar){if(!d)return false;if(d.tipo==='parede'){if(y!==-1||x<0||x+d.w>M.w)return false;for(let k=0;k<d.w;k++)if(M.R.jan.includes(x+k))return false}else if(x<0||y<0||x+d.w>M.w||y+d.h>M.h)return false;
      return !M.mov.some(m=>{const o=MOV[m.id];return o&&(o.tipo||'')===(d.tipo||'')&&x<m.x+o.w&&x+d.w>m.x&&(d.tipo==='parede'||y<m.y+o.h&&y+d.h>m.y)})}
  return _vm.apply(this,arguments)}}
for(const nome of['casaParedes','casaClima']){const _f=nome==='casaParedes'?casaParedes:casaClima;const g=function(M){if(M.andar)return;return _f.apply(this,arguments)};if(nome==='casaParedes')casaParedes=g;else casaClima=g}
{const _ix=INTX.minha;INTX.minha=function(M,list,now,dt){if(!M.andar&&_ix)_ix.apply(this,arguments);if(!temAndar137())return;const X=(M.ox+M.w-2)*TS,Y=M.oy*TS;
  list.push({b:Y+2,d:()=>desenharEscada137(X,Y,M.andar)})}}
function desenharEscada137(X,Y,desce){ctx.fillStyle='rgba(20,12,6,.28)';fr(X+1,Y+28,31,4);
  if(desce){fr1(X+1,Y+1,30,30,'#43260f');for(let k=0;k<7;k++){const y=Y+3+k*4;fr1(X+4,y,24,3.5,k<2?'#2a1a0c':k<4?'#4a2c14':'#8a5a32');fr1(X+4,y,24,.7,'rgba(255,220,170,.35)')}
    for(const x of[X+2,X+28]){fr1(x,Y-6,2,36,'#6a4020');fr1(x-.5,Y-7,3,2,'#d29a62')}fr1(X+2,Y-6,28,1.6,'#c8925a');return}
  for(let k=0;k<8;k++){const y=Y+28-k*5.6,x=X+2+k*.6,w=28-k*1.2;fr1(x,y,w,4,'#b07a46');fr1(x,y,w,1,'#e8b880');fr1(x,y+4,w,1.8,'#6a4020');fr1(x+w*.36,y,w*.28,4,'#a83a34')}
  for(const x of[X,X+30]){fr1(x,Y-18,2,50,'#6a4020');fr1(x,Y-18,.7,50,'#a87444');fr1(x-1,Y-21,4,4,'#d29a62')}}
function fr1(x,y,w,h,c){ctx.fillStyle=c;fr(x,y,w,h)}
function naEscada137(tx,ty){if(!MAP.interior||MAP.id!=='minha'||!temAndar137())return false;const e=escada137(MAP);return tx>=MAP.ox+e.x&&tx<MAP.ox+e.x+e.w&&ty>=MAP.oy+e.y-1&&ty<MAP.oy+e.y+e.h}
let SUBINDO137=false;
function trocarAndar137(){if(SUBINDO137)return;SUBINDO137=true;const f=$('fade');f.classList.add('show');sfx('tap');
  setTimeout(()=>{const sobe=!MAP.andar;ANDAR137=sobe?1:0;MAP=montarInterior('minha');const e=escada137(MAP);let x=MAP.ox+e.x,y=MAP.oy+e.y+e.h;
    for(const[a,b]of[[0,0],[1,0],[-1,0],[-1,-1],[0,1],[-2,0]])if(!intSolid(x+a,y+b)){x+=a;y+=b;break}
    S.px=x*TS+8;S.py=y*TS+12;S.dir='down';P.target=null;P.path=null;P.decor=false;P.ghost=null;snapCam=true;hud();setTimeout(()=>{f.classList.remove('show');SUBINDO137=false},140)},260)}
{const _in=intencao;intencao=function(tx,ty){if(naEscada137(tx,ty))return{v:MAP.andar?'Descer':'Subir',p:8};return _in.apply(this,arguments)}}
{const _us=usar;usar=function(tx,ty){if(!P.decor&&naEscada137(tx,ty)){const[px,py]=ptile();if(Math.abs(px-tx)+Math.abs(py-ty)<=3){trocarAndar137();return}}return _us.apply(this,arguments)}}
{const _ae=acordarEmCasa;acordarEmCasa=function(){ANDAR137=0;const temCama=L=>(L||[]).some(m=>MOV[m.id]&&MOV[m.id].acao==='cama');
  if(temAndar137()&&!temCama(S.casa.moveis)&&temCama(S.casa.cima))ANDAR137=1;return _ae.apply(this,arguments)}}
{const _cf=conforto;conforto=function(){let c=_cf.apply(this,arguments);const v={};for(const m of S.casa.moveis)v[m.id]=(v[m.id]||0)+1;
  for(const m of S.casa.cima||[]){const d=MOV[m.id];if(!d)continue;v[m.id]=(v[m.id]||0)+1;c+=Math.round(d.conf/v[m.id])}return c}}
{const _pr=casaPronta;casaPronta=function(){return _pr.apply(this,arguments)||S.casa.nivel>=2&&(S.casa.cima||[]).some(m=>m.id==='cama_casal')}}
{const _pc=posConjuge;posConjuge=function(){return MAP&&MAP.andar?null:_pc.apply(this,arguments)}}
/* os filhos ficam no térreo: lá em cima não desenha nem responde ao toque */
{const _fe=filhoEm27;filhoEm27=function(tx,ty){return MAP&&MAP.andar?null:_fe.apply(this,arguments)}}
{const _u=update;update=function(dt){if(!MAP.interior||MAP.id!=='minha')ANDAR137=0;_u.apply(this,arguments);
  if(temAndar137()&&S.casa.escada137!==1){const c=[];for(let y=0;y<2;y++)for(let x=13;x<15;x++)c.push([x,y]);const dev=liberarArea(c);S.casa.escada137=1;bar();
    if(dev.length)toast(`Guardei na mochila o que estava no lugar da escada: ${dev.join(', ')}.`)}}}

/* ---------- móveis novos, à venda depois da reforma ---------- */
const MOVEIS137=[
 ['luminaria_pe',2,2000,{madeira:10,ferro:2},{nome:'Luminária de pé',w:1,h:1,sh:60,conf:10,d:'Luz amarela e macia pro canto da leitura.',spr:(g,p)=>{p(9,54,14,5,'#3a2a1a');p(15,16,3,39,'#8a6a3a');p(15,16,1,39,'#c8a060');p(7,4,18,15,'#e8c878');p(9,2,14,3,'#f8e0a0');p(7,4,3,15,'#fff0c0');p(6,19,20,2,'#a8803a')}}],
 ['aparador',2,3500,{madeira:35},{nome:'Aparador com retratos',w:2,h:1,sh:46,conf:14,d:'Retratos da família e um vaso que nunca fica vazio.',spr:(g,p)=>{p(2,20,60,22,'#6a4020');p(2,18,60,4,'#c8925a');p(6,25,24,13,'#8a5a32');p(34,25,24,13,'#8a5a32');p(17,31,3,2,'#f0c040');p(45,31,3,2,'#f0c040');p(5,42,4,4,'#43260f');p(55,42,4,4,'#43260f');p(8,6,12,12,'#d8a83a');p(10,8,8,8,'#a8cce0');p(24,9,10,9,'#d8a83a');p(26,11,6,5,'#f4c8a0');p(46,8,8,10,'#4a7ab0');p(44,1,4,8,'#4c7c24');p(50,2,4,7,'#4c7c24');p(43,0,4,4,'#f06a8a');p(51,0,4,4,'#f8dc60')}}],
 ['tapete_persa',2,5000,{fibra:60},{nome:'Tapete bordado grande',w:3,h:2,tipo:'chao',sh:64,conf:18,d:'Bordado à mão, ponto por ponto. Esquenta a sala inteira.',spr:(g,p)=>{p(2,4,92,56,'#7a1c24');p(6,8,84,48,'#d8b060');p(10,12,76,40,'#8a2830');for(let i=0;i<6;i++){p(16+i*12,18,5,5,'#e8c878');p(16+i*12,41,5,5,'#e8c878')}p(36,24,24,16,'#2e5a7a');p(42,28,12,8,'#e8c878');p(46,30,4,4,'#d8564a');for(let y=6;y<58;y+=5){p(0,y,2,2,'#f4ead2');p(94,y,2,2,'#f4ead2')}}}],
 ['banheira',3,10000,{ferro:12,pedra:60},{nome:'Banheira de louça',w:2,h:1,sh:48,conf:28,d:'Água quente depois de um dia de roça. Não precisa dizer mais nada.',spr:(g,p)=>{p(4,20,56,20,'#e8ecf0');p(2,16,60,7,'#ffffff');p(8,18,48,4,'#8ac4e0');p(14,17,8,3,'#e0f4fc');p(30,16,10,4,'#f4fcff');p(6,36,52,5,'#c0c8d0');p(8,41,6,6,'#d8a83a');p(50,41,6,6,'#d8a83a');p(54,6,3,11,'#d8a83a');p(48,6,9,3,'#d8a83a');p(10,8,6,8,'#f2b8c6')}}],
 ['piano',3,22000,{madeira:120,ferro:8},{nome:'Piano de armário',w:2,h:1,sh:60,conf:36,acao:'txt',d:'Um acorde e a casa inteira parece domingo.',spr:(g,p)=>{p(4,8,56,48,'#2a1a14');p(2,5,60,6,'#4a2e22');p(8,14,48,16,'#3a241a');p(20,16,24,12,'#f4ead2');for(let y=18;y<27;y+=3)p(22,y,20,1,'#8a7a6a');p(4,32,56,8,'#f8f6ee');for(let x=8;x<60;x+=5){p(x,32,1,8,'#a8a098');if((x/5|0)%3)p(x-1,32,3,5,'#1a1210')}p(6,40,6,18,'#2a1a14');p(52,40,6,18,'#2a1a14');p(24,3,4,3,'#d8a83a');p(36,3,4,3,'#d8a83a')}}],
 ['cama_dossel',3,28000,{madeira:150,fibra:80},{nome:'Cama de dossel',w:2,h:2,sh:92,conf:44,acao:'cama',d:'Cortinado branco e colchão alto. Cama de casarão.',spr:(g,p)=>{for(const x of[3,57]){p(x,0,4,88,'#6a4020');p(x,0,1,88,'#c8925a')}p(3,0,58,6,'#f4ead2');for(let x=4;x<60;x+=8)p(x,6,6,5,'#e8dcc0');p(7,6,8,44,'#f4ead2');p(49,6,8,44,'#f4ead2');p(7,28,50,56,'#6a4020');p(9,30,46,50,'#f4efe4');p(13,32,38,12,'#ffffff');p(9,48,46,32,'#8a3a52');p(9,48,46,4,'#c87a90');for(let y=56;y<78;y+=8)for(let x=13;x<52;x+=10)p(x,y,3,3,'#e8c878')}}]];
for(const[id,niv,p,m,o]of MOVEIS137){ITEMS[id]={nome:o.nome,movel:1};movel(id,o);iconeMovel(id)}
/* depois da reforma, cada loja da vila ganha peças novas, cada uma no seu ofício */
const ONDE137={luminaria_pe:'lia',tapete_persa:'rosa',banheira:'bento'};
function pecas137(loja,titulo){const N=S.casa.nivel;if(N<2)return;
  const rows=MOVEIS137.filter(x=>x[1]<=N&&(ONDE137[x[0]]||'tiao')===loja).map(([id,niv,p,m,o])=>({id,p,m,d:o.d,fn:compraItem(id)}));
  if(rows.length)$('shopList').insertAdjacentHTML('beforeend','<p class="muted" style="margin-top:10px">'+titulo+'</p>'+linhasVenda(rows))}
{const _lt=lojaTiao;lojaTiao=function(){_lt.apply(this,arguments);pecas137('tiao','Pra casa nova · peças sob medida');VENDA_REF=lojaTiao}}
{const _lr=lojaRosa;lojaRosa=function(){_lr.apply(this,arguments);pecas137('rosa','Pra casa nova · bordados');VENDA_REF=lojaRosa}}
{const _ll=lojaLia;lojaLia=function(){_ll.apply(this,arguments);pecas137('lia','Pra casa nova · do ateliê');VENDA_REF=lojaLia}}
{const _lb=lojaBento;lojaBento=function(){_lb.apply(this,arguments);pecas137('bento','Pra casa nova · ferro fundido');VENDA_REF=lojaBento}}
