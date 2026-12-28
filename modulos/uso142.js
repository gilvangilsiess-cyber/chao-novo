/* ================= v143 · ITENS EM USO: ferramentas, regador, comida e máquinas =================
   Arte pintada uma vez e guardada. Os movimentos são poucos retângulos por quadro, só no que aparece. */
const U142=(()=>{const{R,E,B,PG,L,S_,folha,fazer,rnd}=P142;
/* ---------- metal por nível: 0 pedra-de-ferro, 1 cobre, 2 aço, 3 ouro ---------- */
const METAL=[['#3c3e48','#747884','#b4b8c4','#f0f2f8'],['#6a2c10','#b8602c','#e8945c','#ffd8b8'],['#2c4a6c','#6a94bc','#b8d8f0','#ffffff'],['#7a4c04','#d89c14','#ffd444','#fff8c0']];
const CABO=['#4a2a10','#8a5a2c','#c08c50'];
function cabo(y0,h,t){/* cabo de madeira com veio e empunhadura de couro */
  R(19,y0,10,h-y0,CABO[0]);R(20,y0,8,h-y0-1,CABO[1]);R(21,y0,3,h-y0-1,CABO[2]);for(let y=y0+6;y<h-24;y+=11)R(25,y,2,5,CABO[0]);
  R(17,h-22,14,20,'#3a1c10');R(18,h-21,12,18,'#7a3c24');for(let y=h-20;y<h-4;y+=4){L(18,y+3,30,y,'#a86040',1)}R(18,h-21,3,18,'#9a5434');R(16,h-3,16,3,'#2a140a');
  if(t>0){R(18,h-27,12,4,METAL[t][1]);R(18,h-27,12,1,METAL[t][3])}}
const virola=(y,M)=>{R(17,y,14,9,M[0]);R(18,y+1,12,7,M[1]);R(19,y+1,3,7,M[2]);E(24,y+4.5,2,2,M[0]);E(23.5,y+4,1,1,M[3])};
const FERR={
 axe(M){cabo(8,80,this.t);PG([[26,6],[36,7],[46,1],[48,18],[46,34],[37,26],[26,25]],M[0]);PG([[27,8],[36,9],[44,5],[46,18],[43,29],[37,23],[27,23]],M[1]);PG([[28,9],[36,10],[42,8],[41,13],[28,14]],M[2]);L(45,6,46,29,M[3],2);R(10,9,12,14,M[0]);R(11,10,10,12,M[1]);R(12,10,3,12,M[2]);virola(11,M)},
 hoe(M){cabo(8,80,this.t);PG([[24,4],[40,4],[46,10],[47,34],[37,33],[36,16],[24,15]],M[0]);PG([[25,6],[39,6],[44,11],[45,31],[39,31],[38,13],[25,13]],M[1]);L(26,7,38,7,M[2],2);L(43,14,44,30,M[2],2);L(39,32,46,32,M[3],2);R(14,5,10,11,M[0]);R(15,6,9,9,M[1]);R(16,6,3,9,M[2]);virola(7,M)},
 pick(M){cabo(10,80,this.t);PG([[0,24],[6,12],[15,5],[24,3],[33,5],[42,12],[48,24],[40,19],[32,15],[24,14],[16,15],[8,19]],M[0]);PG([[3,20],[8,12],[16,7],[24,5],[32,7],[40,12],[45,20],[36,14],[24,11],[12,14]],M[1]);L(9,12,22,6,M[2],2);L(26,6,38,11,M[2],2);L(1,23,6,15,M[3],1);virola(6,M)},
 scythe(M){cabo(12,80,this.t);PG([[18,6],[30,2],[40,5],[46,14],[47,28],[44,40],[41,28],[36,18],[28,14],[18,16]],M[0]);PG([[20,7],[30,4],[39,7],[44,15],[45,27],[43,33],[40,24],[35,15],[27,11],[20,13]],M[1]);L(22,7,37,7,M[2],2);L(39,9,44,18,M[2],2);L(30,13,40,23,M[3],1);L(40,23,43,36,M[3],1);virola(10,M)},
 marreta(M){cabo(20,80,this.t);PG([[5,4],[43,4],[47,9],[47,28],[43,33],[5,33],[1,28],[1,9]],M[0]);PG([[6,6],[42,6],[45,10],[45,27],[42,31],[6,31],[3,27],[3,10]],M[1]);R(6,7,36,6,M[2]);R(8,8,14,2,M[3]);R(6,26,36,4,M[0]);for(const x of[9,37]){R(x,5,4,27,M[0]);R(x+1,5,1,27,M[2])}virola(24,M);for(const[x,y]of[[4,19],[44,19]]){E(x,y,2,3,M[3])}},
 facao(M){PG([[17,56],[17,14],[22,4],[28,0],[31,8],[31,56]],M[0]);PG([[19,54],[19,15],[23,7],[28,3],[29,9],[29,54]],M[1]);PG([[19,54],[19,15],[23,7],[24,9],[23,54]],M[2]);L(20,16,20,52,M[3],1);L(26,14,26,48,M[0],1);
   PG([[9,55],[39,55],[37,61],[11,61]],'#7a4c04');R(11,56,26,3,'#e8b83c');R(11,56,26,1,'#fff0a0');E(9,57,3,3,'#e8b83c');E(39,57,3,3,'#e8b83c');R(19,61,10,15,'#3a1c10');R(20,61,8,14,'#7a3c24');for(let y=62;y<74;y+=4)L(20,y+3,28,y,'#c89a5a',1);E(24,77,6,3.4,'#a87420');E(23,76,3,1.6,'#ffe08a')}};
const CACHE={};
function ferramenta(id,t){const k=id+t;return CACHE[k]||(CACHE[k]=fazer(function(){FERR[id].call({t},METAL[t])},id,48,id==='facao'?80:80))}
/* ---------- regador ---------- */
function regador(vista,t){const k='can'+vista+t;if(CACHE[k])return CACHE[k];
  const P=[['#123a5e','#2f7fc8','#62a8e8','#d8f0ff'],['#5a2408','#b4602a','#e8985c','#ffe0c4'],['#24405c','#628cb4','#b0d2ee','#ffffff'],['#6a4200','#d09410','#ffd23c','#fff8c4']][t],M=METAL[0];
  return CACHE[k]=fazer(()=>{if(vista==='lado'){/* 88x56: origem (28,32) */
      L(14,14,22,4,P[0],4);L(22,4,38,4,P[0],4);L(38,4,46,14,P[0],4);L(23,4,37,4,P[2],2);
      PG([[46,30],[72,14],[77,21],[48,44]],P[0]);PG([[47,32],[72,17],[74,20],[48,40]],P[1]);L(50,32,70,20,P[2],2);
      PG([[70,8],[80,6],[86,26],[77,29]],M[0]);PG([[72,10],[79,9],[84,25],[78,27]],M[2]);for(let y=12;y<26;y+=4){R(79+(y>18?2:0),y,2,2,M[0])}L(73,10,77,25,M[3],1);
      PG([[10,14],[46,14],[50,20],[48,46],[42,50],[14,50],[8,46],[6,20]],P[0]);PG([[11,16],[45,16],[48,21],[46,45],[41,48],[15,48],[10,45],[8,21]],P[1]);
      R(12,19,6,26,P[2]);R(13,21,2,18,P[3]);R(38,19,7,27,P[0]);R(36,19,2,27,P[1]);E(28,15,18,3.5,P[0]);E(28,15,15,2.4,'#1a2a3a');E(25,15,8,1.4,'#5aa8e8');R(9,27,39,3,P[0]);R(9,27,39,1,P[2]);R(9,42,39,3,P[0]);R(9,42,39,1,P[2])}
    else{/* 40x56: origem (20,30) */L(10,13,12,4,P[0],3);L(12,4,28,4,P[0],3);L(28,4,30,13,P[0],3);L(13,4,27,4,P[2],1);
      PG([[5,13],[35,13],[37,19],[35,40],[30,43],[10,43],[5,40],[3,19]],P[0]);PG([[7,15],[33,15],[35,20],[33,39],[29,41],[11,41],[7,39],[5,20]],P[1]);R(8,18,5,21,P[2]);R(9,19,2,15,P[3]);R(29,18,4,22,P[0]);R(5,24,30,2,P[2]);
      E(20,14,15,3,P[0]);E(20,14,12,2,'#1a2a3a');R(16,30,8,16,P[0]);R(17,31,4,14,P[1]);E(20,48,9,5,M[0]);E(20,47,8,4,M[2]);for(const x of[15,19,23])R(x,47,2,2,M[0]);R(15,44,7,1,M[3])}},k,vista==='lado'?88:40,56)}
/* ---------- comida na mão, com mordida de verdade ---------- */
const MORD={};
function mordida(id,img,n){if(!n)return img;const k=id+n;if(MORD[k])return MORD[k];const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(img,0,0,64,64);
  g.globalCompositeOperation='destination-out';for(const[x,y,r]of[[58,22,13],[48,10,12],[60,40,11],[36,6,12],[54,50,10]].slice(0,n*2-1)){g.beginPath();g.arc(x,y,r,0,7);g.fill();for(let a=0;a<6;a++){g.beginPath();g.arc(x+Math.cos(a*1.05)*r,y+Math.sin(a*1.05)*r,3.5,0,7);g.fill()}}
  return MORD[k]=c}
/* ---------- máquinas e aspersores (64x80 / 64x64) ---------- */
const TAB=['#3c2008','#7a4a20','#a8743c','#d4a468'],PEDRA=['#3c3a44','#6c6a74','#98969e','#c8c6cc'],TIJ=['#5a2414','#9c4428','#c46444','#e89070'],COBRE=METAL[1],ACO=METAL[2],OURO=METAL[3];
const sombra=(rx)=>E(32,76,rx||28,4,'#2c1c14');
const tab=(x,y,w,h,veio)=>{R(x,y,w,h,TAB[0]);R(x+1,y+1,w-2,h-2,TAB[2]);R(x+1,y+1,w-2,2,TAB[3]);R(x+1,y+h-3,w-2,2,TAB[1]);if(veio)for(let i=x+veio;i<x+w-2;i+=veio){R(i,y+1,1,h-2,TAB[0]);R(i+1,y+2,1,h-4,TAB[3])}};
const tijolos=(x,y,w,h)=>{R(x,y,w,h,TIJ[0]);for(let j=0;j*7<h-2;j++)for(let i=-(j%2)*6;i<w-2;i+=13){const a=Math.max(x+1,x+1+i),b=Math.min(x+w-1,x+i+13);if(b>a){R(a,y+1+j*7,b-a,6,TIJ[1+((i+j)&1)]);R(a,y+1+j*7,b-a,1,TIJ[3])}}};
const aro=(x,y,w)=>{R(x,y,w,5,METAL[0][0]);R(x,y+1,w,2,METAL[0][2]);for(let i=x+4;i<x+w-2;i+=11)R(i,y+1,2,2,METAL[0][3])};
const MAQS={
 J(){sombra();tijolos(9,46,46,30);R(7,44,50,5,PEDRA[0]);R(8,44,48,3,PEDRA[2]);E(32,70,12,13,'#1c0804');R(20,70,24,6,'#1c0804');E(32,71,8,9,'#c83c08');E(32,72,6,7,'#ff8a18');E(32,74,4,5,'#ffd850');R(22,75,20,3,TAB[1]);
   B(32,34,25,15,COBRE);R(8,26,48,9,COBRE[1]);R(12,28,7,12,COBRE[2]);R(13,29,3,8,COBRE[3]);E(32,26,26,7,COBRE[0]);E(32,25,24,6,COBRE[2]);E(32,26,21,4.6,'#4a0c10');E(32,27,19,3.6,'#a8241c');E(26,26,6,1.6,'#e85a3c');
   for(const x of[4,54]){R(x,28,6,8,COBRE[0]);R(x+1,29,4,3,COBRE[2])}L(36,26,56,4,TAB[0],6);L(36,25,55,4,TAB[2],3);E(56,4,4,3,TAB[3])},
 K(){sombra();tab(8,66,7,12);tab(49,66,7,12);tab(4,62,56,7);for(let y=12;y<64;y++){const w=21+Math.sin((y-12)/52*3.1416)*6;R(32-w,y,w*2,1,TAB[0]);R(32-w+2,y,w*2-4,1,TAB[2])}
   for(let x=13;x<54;x+=8){R(x,14,1,48,TAB[1]);R(x+1,16,1,44,TAB[3])}R(15,14,6,46,TAB[3]);aro(9,20,46);aro(6,38,52);aro(9,55,46);E(32,12,21,6,TAB[0]);E(32,11,19,5,TAB[3]);E(32,11,15,3.6,TAB[2]);for(let x=22;x<44;x+=7)R(x,8,1,7,TAB[1]);
   E(32,47,6,6,TAB[0]);E(32,47,4,4,TAB[1]);R(29,46,12,5,OURO[0]);R(30,47,10,2,OURO[2]);R(36,50,4,7,OURO[0]);R(37,50,2,6,OURO[2]);R(33,41,3,6,OURO[1])},
 D(){sombra();for(const x of[7,53]){R(x,20,6,58,'#5a6424');R(x+1,20,3,58,'#a8b450');for(let y=28;y<76;y+=13){R(x,y,6,2,'#4a5418');R(x+1,y+2,3,1,'#d8e088')}}
   PG([[32,0],[62,20],[2,20]],'#7a5410');PG([[32,2],[57,19],[7,19]],'#c89c30');for(let i=0;i<34;i++){const x=10+rnd()*44;L(32+(x-32)*.3,6+rnd()*5,x,19,i%2?'#f0cc60':'#a07c20',1)}R(2,19,60,5,'#8a6418');for(let x=3;x<62;x+=4)R(x,22,2,4,'#d8b048');
   let n=0;for(const y of[34,51,68]){R(5,y,54,7,TAB[0]);R(6,y+1,52,3,'#e8d498');for(let x=8;x<58;x+=4)R(x,y+1,1,5,'#a88c50');for(let x=16;x<50;x+=11){const c=[['#8c1c10','#e8603c'],['#a86400','#ffc02c'],['#5c1c5c','#b860a8']][(n+(x>>3))%3];E(x,y-1,5,3.6,c[0]);E(x-.6,y-2,3.4,2.2,c[1]);R(x-2,y-3,2,1,'#fff0d0')}n++}},
 Y(){sombra(24);tab(13,66,6,12);tab(45,66,6,12);tab(8,62,48,6);const cx=(y,h,P)=>{R(10,y,44,h,P[0]);R(11,y+1,42,h-2,P[1]);R(11,y+1,42,2,P[2]);for(let x=20;x<52;x+=10)R(x,y+3,1,h-5,P[0]);R(12,y+3,4,h-6,P[2]);R(27,y+h-8,10,3,P[0])};
   cx(43,20,['#2c5478','#6c9cc8','#b0d4f0']);cx(24,20,['#8a6408','#f0c43c','#ffe890']);R(6,13,52,12,ACO[0]);R(7,14,50,9,ACO[1]);R(7,14,50,3,ACO[2]);PG([[9,13],[20,6],[44,6],[55,13]],ACO[0]);PG([[12,13],[21,8],[43,8],[52,13]],ACO[2]);R(22,8,14,1,ACO[3]);
   R(22,56,20,5,'#1c1008');R(14,61,36,4,TAB[3]);E(32,33,5,5,'#8a5408');E(32,33,3.4,3.4,'#ffb414');R(30,31,2,2,'#fff0a0');R(30,58,3,2,'#f4c020');R(36,57,3,2,'#f4c020')},
 E(){sombra();tab(6,66,52,11,13);tab(9,14,7,54);tab(48,14,7,54);tab(6,14,52,9);R(29,2,6,32,METAL[0][0]);R(30,2,3,32,METAL[0][2]);for(let y=25;y<34;y+=3)R(28,y,8,1,METAL[0][3]);R(14,3,36,6,METAL[0][0]);R(15,4,34,2,METAL[0][2]);E(14,6,4,4,METAL[0][1]);E(50,6,4,4,METAL[0][1]);
   tab(17,32,30,7);R(17,40,30,24,TAB[0]);for(let x=18;x<46;x+=6){R(x,41,4,22,TAB[2]);R(x,41,1,22,TAB[3])}aro(16,45,32);aro(16,56,32);R(22,39,20,3,'#8c1c58');R(28,64,8,4,METAL[0][1]);PG([[23,67],[41,67],[39,77],[25,77]],'#5c7c94');R(26,69,12,7,'#9c1c68');R(26,69,3,7,'#e868b0')},
 X(){sombra();tab(8,48,48,29);R(14,57,36,13,TAB[0]);R(15,58,34,11,TAB[1]);R(15,58,34,2,TAB[3]);E(32,64,3,2.4,OURO[2]);tab(5,44,54,7);R(27,34,10,12,METAL[0][0]);R(29,34,4,12,METAL[0][2]);
   PG([[8,14],[56,14],[38,36],[26,36]],METAL[0][0]);PG([[11,15],[53,15],[36,34],[28,34]],'#a09078');PG([[13,16],[22,16],[31,33],[29,33]],'#d0c0a4');E(32,14,25,6,OURO[0]);E(32,13,23,5,OURO[1]);E(32,13,20,3.6,'#8a6414');for(let i=0;i<22;i++){const x=15+rnd()*34;R(x,10+rnd()*5,3,2,i%2?'#ffe488':'#e8b830')}
   E(55,32,8,8,METAL[0][0]);E(55,32,6,6,METAL[0][2]);E(55,32,2.4,2.4,METAL[0][0]);L(55,32,62,25,METAL[0][0],3);E(62,25,2.6,2.6,TAB[3])},
 '6'(){sombra();tab(5,6,8,72);tab(51,6,8,72);tab(3,4,58,8);tab(12,66,40,7);R(13,14,38,22,'#2c1808');for(let x=15;x<50;x+=3){R(x,13,1,24,'#f4ecd8')}tab(11,35,42,6);
   R(13,41,38,24,'#8c1c20');for(let y=42;y<64;y+=5){R(13,y,38,3,'#c43830');R(13,y,38,1,'#e86c54')}for(let x=17;x<48;x+=9){R(x,47,4,3,'#f4d060');R(x,57,4,3,'#f4d060')}R(13,63,38,3,'#f4ecd8');L(14,30,44,30,TAB[3],4);R(42,28,12,5,OURO[1])},
 '7'(){sombra();tijolos(7,52,50,25);E(32,70,10,9,'#1c0804');R(22,70,20,6,'#1c0804');E(32,72,6,6,'#e05408');E(32,73,3.6,4,'#ffc030');R(5,49,54,5,PEDRA[0]);R(6,49,52,3,PEDRA[2]);tab(12,20,40,30,10);PG([[8,22],[32,7],[56,22]],TAB[0]);PG([[13,21],[32,10],[51,21]],TAB[1]);L(13,21,32,10,TAB[3],2);
   R(20,27,24,18,'#241008');for(const x of[23,30,37]){L(x+2,27,x+2,31,'#d8c090',1);E(x+2,36,2.8,6,'#a86420');E(x+1.4,34,1.4,3,'#e0a050');PG([[x,41],[x+4,41],[x+2,44]],'#a86420')}for(const y of[29,37])R(19,y,26,2,METAL[0][0]);R(42,0,10,16,METAL[0][0]);R(44,0,4,16,METAL[0][2]);R(40,0,14,4,METAL[0][1])},
 '5'(){sombra(22);R(29,2,6,28,TAB[0]);R(30,2,3,28,TAB[3]);R(20,2,24,6,TAB[0]);R(21,3,22,3,TAB[2]);for(let y=30;y<76;y++){const w=14+(y-30)*.17;R(32-w,y,w*2,1,TAB[0]);R(32-w+2,y,w*2-4,1,TAB[2])}for(let x=23;x<46;x+=7)R(x,32,1,42,TAB[1]);R(20,32,5,42,TAB[3]);aro(17,40,30);aro(14,64,36);E(32,30,16,5,TAB[0]);E(32,29,14,4,TAB[3]);E(32,28,6,2.4,TAB[0]);E(29,26,4,3,'#fff4c0');E(37,27,3,2,'#ffe478')}};
const aspersor=M=>()=>{E(32,60,20,4,'#2c1c14');E(32,56,17,6,PEDRA[0]);E(32,54,16,5,PEDRA[2]);E(27,53,6,1.6,PEDRA[3]);R(27,24,10,31,M[0]);R(29,24,6,30,M[1]);R(30,24,2,30,M[3]);R(25,44,14,5,M[0]);R(26,45,12,2,M[2]);
  R(8,18,48,8,M[0]);R(9,19,46,5,M[1]);R(9,19,46,2,M[2]);for(const x of[4,52]){R(x,15,8,14,M[0]);R(x+1,16,6,11,M[2]);R(x+2,17,2,8,M[3])}E(32,20,10,10,M[0]);E(32,19,8,8,M[1]);E(30,16,4,3.4,M[2]);E(29,15,1.6,1.4,M[3]);E(32,8,4,4,'#3c9ce8');R(30,6,2,2,'#e0f6ff')};
return{ferramenta,regador,mordida,MAQS,aspersor,METAL,fazer}})();
/* ---------- ferramenta na mão segue o nível dela ---------- */
{const _ds=drawSwing;drawSwing=function(now,k,tp,sy){const id=P.swingItem;if(MAO_SPR[id]&&['axe','hoe','pick','scythe','marreta','facao'].includes(id))MAO_SPR[id]=U142.ferramenta(id,Math.max(0,Math.min(3,(S.tools&&S.tools[id])||0)));return _ds.apply(this,arguments)}}
{const nv=()=>Math.max(0,Math.min(3,(S.tools&&S.tools.can)||0));
 canLado48=function(C){C.drawImage(U142.regador('lado',nv()),-7,-8,22,14)};
 canFrente48=function(C,abre){C.drawImage(U142.regador('frente',nv()),-5,-7.5,10,14+(abre||0)*.5)}}
/* ---------- comer: o alimento é grande na mão e vai ficando mordido ---------- */
{const _dc=desenharCons44;desenharCons44=function(now){const c=P.come44;if(!c||c.tipo!=='comer')return _dc.apply(this,arguments);
  const e=now-c.t0,lado=S.dir==='left'?-1:S.dir==='right'?1:0,img=icone44(c.id);if(!img||(img.complete===false))return;
  const mx=S.px+lado*7+(lado?0:2),my=S.py-15*DK,hx=S.px+lado*9+(lado?0:6),hy=S.py-7*DK,fase=(e/c.dur)*3,n=Math.min(3,Math.floor(fase)),f=fase-Math.floor(fase),ida=f<.45?f/.45:f<.6?1:1-(f-.6)/.4;
  if(n!==c.mordida&&f>.42&&n<3){c.mordida=n;somCons44('comer',n);burst(mx,my+1,6,['#e8c070','#f6dca0','#c89a4a','#fff2c8'],{w:1.4,h:1.4,sp:.05,up:.025,life:420})}
  const m=U142.mordida(c.id,img,f>.45?n+1:n);ctx.drawImage(m,hx+(mx-hx)*ida-7,hy+(my-hy)*ida-7,14,14);
  maoW(hx+(mx-hx)*ida-(lado||1)*3,hy+(my-hy)*ida+5)}}
/* ---------- máquinas e aspersores novos ---------- */
function maquinas142(){for(const k in U142.MAQS){if(!SPR_MAQ[k])continue;const c=U142.fazer(U142.MAQS[k],'maq'+k,64,80);SPR_MAQ[k]=c;const id=MAQ[k]&&MAQ[k].id;if(id&&ITEMS[id]){ART['ic_'+id]=ICONE_DE(c);delete ICON[id]}}
  for(const[id,M]of[['aspersor',U142.METAL[2]],['aspersor2',U142.METAL[3]]]){ART[id]=U142.fazer(U142.aspersor(M),id);ART['ic_'+id]=ART[id];delete ICON[id]}}
{const _a=aplicarArte2;aplicarArte2=function(){const r=_a.apply(this,arguments);try{maquinas142()}catch(e){console.warn('maq 143',e)}return r}}
/* ---------- trabalhando: cada máquina se mexe do seu jeito ---------- */
function trabalho142(k,i,X,Y,now){const px=(cx,cy,w,h,c)=>{ctx.fillStyle=c;fr(X+cx/4,Y-5+cy/4,w/4,h/4)},t=now+i*97,f=(p,d)=>((t/p+d)%1);
  if(k==='J'){for(let j=0;j<3;j++){const a=f(700,j/3);px(18+j*11+Math.sin(a*6)*3,24,6-a*2,4,'#e85a3c')}for(let j=0;j<4;j++){const a=f(1500,j/4);ctx.globalAlpha=.6*(1-a);px(22+j*6+Math.sin(a*5+j)*6,20-a*44,7,7,'#fff6ee');ctx.globalAlpha=1}px(29,70+Math.sin(t/70)*2,6,6,'#ffe878')}
  else if(k==='K'){for(let j=0;j<3;j++){const a=f(1300,j/3);px(20+j*11+Math.sin(a*8)*3,10-a*22,4,4,'#f8e8c0')}const a=f(900,0);px(37,57+a*18,3,4,'#c83c70')}
  else if(k==='D'){for(let j=0;j<3;j++){const a=f(1800,j/3);ctx.globalAlpha=.8*Math.sin(a*3.14);px(14+j*16,30+j*17-a*8,6,1,'#fff4b0');px(16+j*16,28+j*17-a*8,2,5,'#fff4b0');ctx.globalAlpha=1}}
  else if(k==='E'){const d=Math.abs(Math.sin(t/600))*5;px(17,32+d,30,5,'#d4a468');px(17,37+d,30,2,'#3c2008');const a=f(800,0);px(31,66+a*4,2,4,'#e868b0')}
  else if(k==='X'){for(let j=0;j<3;j++){const a=f(650,j/3);px(27+j*4,36+a*10,3,3,'#ffe488')}const g=t/180;px(54+Math.cos(g)*7,31+Math.sin(g)*7,4,4,'#d4a468')}
  else if(k==='6'){const a=Math.sin(t/260);px(27+a*13,28,12,5,'#ffd444');px(13,33+Math.abs(a)*3,38,2,'#f4ecd8')}
  else if(k==='7'){for(let j=0;j<4;j++){const a=f(2200,j/4);ctx.globalAlpha=.55*(1-a);px(43+Math.sin(a*6+j)*7+a*8,-4-a*38,8+a*6,8+a*6,'#e4e0e0');ctx.globalAlpha=1}px(30,72+Math.sin(t/80)*2,4,4,'#ffe878')}
  else if(k==='5'){const d=Math.round(Math.sin(t/220)*6);px(29,2+d,6,24,'#7a4a20');px(30,2+d,2,24,'#d4a468');px(20,2+d,24,6,'#a8743c');if(f(440,0)<.3)px(40,24,4,4,'#fff4c0')}}
function esguicho142(o,i,X,Y,now){const R2=o==='Z'?22:14,cx=X+8,cy=Y+1;ctx.fillStyle='#d4efff';
  for(let j=0;j<4;j++){const an=now/420+j*1.571+i;for(let n=1;n<=5;n++){const a=((now/260+n/5)%1),r=a*R2;ctx.globalAlpha=.9*(1-a*.7);fr(cx+Math.cos(an-a*.5)*r,cy+Math.sin(an-a*.5)*r*.55-Math.sin(a*3.14)*6,1,1)}}ctx.globalAlpha=1}
{const _dm=desenharMaquinas;desenharMaquinas=function(now,list){const r=_dm.apply(this,arguments);try{if(MAP===S){const t=tAbs();for(const k in S.maq||{}){const i=+k,o=S.o[i],m=S.maq[k];if(!U142.MAQS[o]||o==='Y'||!m.out||t>=m.pronto)continue;const X=(i%MW)*TS,Y=(i/MW|0)*TS;list.push({b:Y+16.1,d:()=>trabalho142(o,i,X,Y,now)})}
   if(S.min>=360&&S.min<480&&!S.chuva){const x0=Math.max(0,Math.floor(camX/TS)-2),x1=Math.min(MW-1,x0+Math.ceil(VW/TS)+4),y0=Math.max(0,Math.floor(camY/TS)-2),y1=Math.min(MH-1,y0+Math.ceil(VH/TS)+4);
     for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=idx(x,y),o=S.o[i];if(o==='A'||o==='Z')list.push({b:y*TS+17,d:()=>esguicho142(o,i,x*TS,y*TS,now)})}}}}catch(e){}return r}}
/* arma guardada nas costas: mesma arte da ferramenta em uso */
{const _de=desenhaEq40;desenhaEq40=function(C,id,X,Y,dir){
  if(id!=='#marreta'&&id!=='#facao')return _de.apply(this,arguments);
  if(arguments[6]!=='tudo'&&(dir!=='up')!==(arguments[6]==='tras'))return;
  const k=id.slice(1),spr=U142.ferramenta(k,Math.max(0,Math.min(3,(S.tools&&S.tools[k])||0))),up=dir==='up';
  const[x,y,a,h]=k==='marreta'?(up?[-3.4,-1.6,.72,11]:[-3.4,-5,-.4,11]):(up?[2.8,-2.2,-.53,12.5]:[5,-5.2,.27,10.5]),w=h*spr.width/spr.height;
  C.save();C.translate(X,Y);if(dir==='right')C.scale(-1,1);C.translate(x,y);C.rotate(a);C.imageSmoothingEnabled=false;C.drawImage(spr,-w/2,-h,w,h);C.restore()}}
