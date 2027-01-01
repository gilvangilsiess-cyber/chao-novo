/* ================= NOVAS 50: 15 culturas novas, com planta, colheita e semente desenhadas à mão ================= */
const NOVAS50={
  alface:{nome:'Alface',est:[0,2,3],preco:25,venda:55,dias:5,cor:'#7ac84a',luz:'#c8f090',forma:'oval'},
  rabanete:{nome:'Rabanete',est:[0,2],preco:20,venda:45,dias:4,cor:'#d8305a',luz:'#ff8aa8',forma:'raiz'},
  beterraba:{nome:'Beterraba',est:[2,3],preco:40,venda:110,dias:7,cor:'#7a1a4a',luz:'#c04a7a',forma:'raiz'},
  cebola:{nome:'Cebola',est:[0,3],preco:30,venda:90,dias:8,cor:'#c88a3a',luz:'#f0c070',forma:'raiz'},
  brocolis:{nome:'Brócolis',est:[2,3],preco:50,venda:150,dias:9,cor:'#2e6a3a',luz:'#5aa05a',forma:'oval'},
  couve_flor:{nome:'Couve-flor',est:[3],preco:60,venda:200,dias:11,cor:'#f0ead8',luz:'#fffcf0',forma:'oval'},
  ervilha:{nome:'Ervilha',est:[0],preco:40,venda:40,dias:7,regrow:3,cor:'#7ac850',luz:'#b8ec88',forma:'baga',alto:1},
  pepino:{nome:'Pepino',est:[1],preco:40,venda:50,dias:8,regrow:3,cor:'#3a8a3a',luz:'#7ac868',forma:'baga',alto:1},
  quiabo:{nome:'Quiabo',est:[1],preco:40,venda:45,dias:8,regrow:3,cor:'#5aa040',luz:'#9ad070',forma:'baga',alto:1},
  pimentao:{nome:'Pimentão',est:[1,2],preco:50,venda:60,dias:9,regrow:4,cor:'#d8301e',luz:'#ff7a5a',forma:'baga'},
  maracuja:{nome:'Maracujá',est:[1,2],preco:120,venda:110,dias:14,regrow:5,cor:'#e8c030',luz:'#fff08a',forma:'baga',alto:1},
  uva:{nome:'Uva',est:[1,2],preco:150,venda:130,dias:16,regrow:6,cor:'#5a2a7a',luz:'#9a6ac0',forma:'baga',alto:1},
  abacaxi:{nome:'Abacaxi',est:[1],preco:180,venda:520,dias:18,cor:'#e8a028',luz:'#ffd870',forma:'grande'},
  girassol:{nome:'Girassol',est:[1,2],preco:60,venda:160,dias:10,cor:'#f8c818',luz:'#fff070',forma:'espiga',alto:1},
  batata_doce:{nome:'Batata-doce',est:[2],preco:50,venda:150,dias:10,cor:'#a8405a',luz:'#d87890',forma:'raiz'}};
for(const k in NOVAS50){const c=CROPS[k]=NOVAS50[k];ITEMS['s_'+k]={nome:'Sementes de '+c.nome,seed:k};ITEMS[k]={nome:c.nome,venda:c.venda};
  {const s='s_'+k+'_sel',n=c.nome.toLowerCase();ITEMS[s]={nome:'Selecionadas de '+n,seed:k,sel:1};DESC[s]=`Sementes tiradas de uma colheita ouro de ${n}. A planta que nasce delas puxa a qualidade da mãe: muito mais chance de prata e ouro.`}
  ITEMS[k+'_p']={nome:c.nome+' prata',venda:Math.round(c.venda*1.25),base:k,ql:1};ITEMS[k+'_o']={nome:c.nome+' ouro',venda:Math.round(c.venda*1.5),base:k,ql:2}}
ITEMS.s_batata_doce.nome='Ramas de batata-doce';ITEMS.s_abacaxi.nome='Coroas de abacaxi';ITEMS.s_uva.nome='Mudas de videira';ITEMS.s_maracuja.nome='Mudas de maracujá';
try{Object.assign(DESC,{alface:'Alface crespa, colhida de manhã com orvalho ainda.',rabanete:'Redondinho e ardido. Fica pronto rapidinho.',beterraba:'Roxa por dentro e por fora. Mancha a mão e a tábua.',
  cebola:'Cebola de cabeça dourada. Sem ela, nenhuma panela começa.',brocolis:'Buquê verde-escuro. Gosta do frio da serra.',couve_flor:'Branca como nuvem. Só cresce no inverno.',
  ervilha:'Vagem docinha que sobe pela vara. Produz de novo.',pepino:'Pepino de rama, crocante. Produz de novo.',quiabo:'Quiabo de pé alto. Com frango, vira almoço de domingo.',
  pimentao:'Pimentão gordo e brilhante. Produz de novo.',maracuja:'Flor roxa que vira fruta azedinha. Demora, mas dá por muito tempo.',
  uva:'Videira de serra fria. Cachos roxos que valem a espera.',abacaxi:'Demora a estação inteira. Um só vale por uma caixa de cenoura.',
  girassol:'Vira a cara pro sol a manhã toda. A cabeça cheia de semente vale bem.',batata_doce:'Rama que cobre o chão. Embaixo, batata roxa e doce.'})}catch(e){}
try{GRUPO.horta.push('alface','rabanete','beterraba','cebola','brocolis','couve_flor','ervilha','pepino','quiabo','pimentao','batata_doce');GRUPO.fruta.push('maracuja','uva','abacaxi')}catch(e){}

/* ---------- desenho das plantas (fases 2 a 4) ---------- */
{const _p49=planta49;
planta49=function(tipo,st,v){if(!NOVAS50[tipo]||st<2)return _p49.apply(this,arguments);const key=tipo+'|'+st+'|'+v;if(PLA49[key])return PLA49[key];const C=CROPS[tipo];
  const alto=!!C.alto,W=30,H=alto?50:34,buf=new Array(W*H).fill(null),cx=15,by=H-5,solo=new Set();
  const set=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<W&&y<H)buf[y*W+x]=c};
  const elip=(x0,y0,rx,ry,pal)=>{for(let y=-Math.ceil(ry);y<=Math.ceil(ry);y++)for(let x=-Math.ceil(rx);x<=Math.ceil(rx);x++){const d=(x*x)/(rx*rx+.01)+(y*y)/(ry*ry+.01);if(d>1)continue;let s=.62-x/(rx+.01)*.18-y/(ry+.01)*.32-d*.22;set(x0+x,y0+y,pal[Math.max(0,Math.min(pal.length-1,Math.floor(s*pal.length)))])}};
  const linha=(x0,y0,x1,y1,c)=>{const n=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))*2));for(let t=0;t<=n;t++)set(x0+(x1-x0)*t/n,y0+(y1-y0)*t/n,c)};
  const folha=(x0,y0,ang,len,larg,pal)=>{pal=pal||FOL49;for(let t=0;t<=len;t+=.4){const w=Math.sin(Math.min(1,t/len)*Math.PI)*larg,x=x0+Math.cos(ang)*t,y=y0+Math.sin(ang)*t;
      for(let d=-w;d<=w;d+=.4){const px=x-Math.sin(ang)*d,py=y+Math.cos(ang)*d;set(px,py,pal[d<-w*.35?1:d>w*.45?3:2])}if(t>.8&&t<len-.8)set(x,y,pal[3])}};
  const rnd=a=>{const x=Math.sin((a+1)*12.9898+v*78.233+st*3.7)*43758.5453;return x-Math.floor(x)};
  for(let x=-7;x<=7;x++)for(let y=-2;y<=1;y++)if(x*x/49+y*y/4<=1){set(cx+x,by+y,y<-1?TERRA49.claro:y<1?TERRA49.meio:TERRA49.escuro);solo.add(Math.round(by+y)*W+Math.round(cx+x))}
  const k=st-1,F=FOL49,FA=FOLA49,FC=[[40,96,30],[70,140,40],[110,180,60],[160,214,100],[210,240,160]];
  const estaca=(dx,h)=>{linha(cx+dx,by,cx+dx,by-h,[150,112,64]);linha(cx+dx+1,by,cx+dx+1,by-h,[112,82,46])};
  const flor=(x,y,pet,meio)=>{for(const[ox,oy]of[[0,-1],[1,0],[0,1],[-1,0]])set(x+ox,y+oy,pet);set(x,y,meio)};
  switch(tipo){
  case'alface':{const n=6+k*2;for(let j=0;j<n;j++){const a=-Math.PI/2+(j-(n-1)/2)*.55;elip(cx+Math.cos(a)*(1.5+k),by-2+Math.sin(a)*(1+k*.6),2+k*.6,1.6+k*.45,FC)}
    elip(cx,by-2-k,1.8+k*.9,1.5+k*.7,[[90,160,50],[130,196,80],[180,226,120],[220,246,170]]);if(st===4)for(let j=0;j<6;j++)set(cx-3+j*1.2,by-5-((j*7)%3),[230,250,190]);break}
  case'rabanete':case'beterraba':case'batata_doce':{const bet=tipo==='beterraba',bd=tipo==='batata_doce';
    if(bd){for(let j=0;j<5+k*2;j++){const a=(j%2?Math.PI:0)+(rnd(j)-.5)*1.1,len=3+k*2.4;linha(cx,by-1,cx+Math.cos(a)*len,by-1+Math.sin(a)*len*.35,[120,60,80]);const lx=cx+Math.cos(a)*len*.75,ly=by-2+Math.sin(a)*len*.25;elip(lx,ly-1,1.7+k*.3,1.5+k*.25,[[30,80,40],[50,120,50],[80,160,70],[130,200,100]]);set(lx,ly-1,[150,60,90])}}
    else{const n=3+k*2;for(let j=0;j<n;j++){const a=-Math.PI/2+(j-(n-1)/2)*.42,len=3.5+k*1.8;if(bet)linha(cx,by-2,cx+Math.cos(a)*len*.6,by-2+Math.sin(a)*len*.6,[150,30,70]);folha(cx+Math.cos(a)*len*.3,by-2+Math.sin(a)*len*.3,a,len,1.6+k*.3,bet?[[40,60,30],[60,90,40],[86,124,54],[130,160,80],[150,40,80]]:F)}}
    if(st>=3){const pal=bet?[[60,10,36],[110,24,64],[160,50,96],[210,110,150]]:bd?[[110,30,50],[160,60,80],[200,100,120],[240,160,170]]:[[150,20,50],[210,48,90],[250,110,150],[255,190,210]];
      if(bd){if(st===4)for(const[dx,r]of[[-4,2.2],[3,2.4]]){elip(cx+dx,by,r+1.2,r*.8,pal)}}
      else{const r=st===4?(bet?3.2:2.6):1.6;elip(cx,by-r*.6,r,r,pal);if(!bet&&st===4){set(cx,by+2,[250,240,240]);set(cx,by+1.5,[250,240,240])}if(st===4)set(cx-r*.5,by-r,pal[3])}}break}
  case'cebola':{const n=3+k;for(let j=0;j<n;j++){const a=-Math.PI/2+(j-(n-1)/2)*.26,len=5+k*3;for(let t=0;t<len;t+=.4){const x=cx+(j-(n-1)/2)*.6+Math.cos(a)*t,y=by-2+Math.sin(a)*t;set(x,y,FA[2]);set(x+.5,y,FA[3]);if(t>len-1)set(x,y,FA[1])}}
    if(st>=3){const pal=[[140,80,24],[190,120,44],[226,166,80],[250,210,140]],r=st===4?3.4:2;elip(cx,by-r*.7,r,r*.85,pal);if(st===4){linha(cx-1.5,by-4,cx-1,by,pal[0]);linha(cx+1.5,by-4,cx+1,by,pal[0])}}break}
  case'brocolis':case'couve_flor':{const cf=tipo==='couve_flor',n=5+k*2;for(let j=0;j<n;j++){const a=-Math.PI/2+(j-(n-1)/2)*.5;folha(cx,by-2,a,3.5+k*2,2.2+k*.35,FA)}
    if(st>=3){const r=st===4?3.6:2.2;if(cf){for(let j=0;j<9;j++)elip(cx+(rnd(j)-.5)*r*1.4,by-4-k+(rnd(j+5)-.5)*r*.8,1.4,1.2,[[200,190,160],[232,224,200],[248,244,228],[255,255,248]])}
      else for(let j=0;j<10;j++)elip(cx+(rnd(j)-.5)*r*1.5,by-4-k+(rnd(j+5)-.5)*r*.9,1.3,1.2,[[20,60,30],[36,92,44],[60,130,64],[110,170,100]])}break}
  case'ervilha':case'pepino':case'maracuja':case'uva':{const hgt=12+k*8;estaca(-5,hgt+3);estaca(5,hgt+3);linha(cx-5,by-hgt-3,cx+6,by-hgt-3,[150,112,64]);linha(cx-5,by-hgt*.5,cx+6,by-hgt*.5,[150,112,64]);
    const vin=tipo==='uva'?[110,80,50]:[60,120,40];let x=cx,y=by-1;for(let t=0;t<hgt*2;t++){x=cx+Math.sin(t*.35+v)*4;y=by-1-t*.5;set(x,y,vin)}
    const fpal=tipo==='uva'?[[30,70,30],[50,110,40],[80,150,60],[120,190,90],[170,220,130]]:F;
    for(let j=0;j<4+k*3;j++){const yy=by-3-j*hgt/(4+k*3),xx=cx+Math.sin(j*1.3+v)*4.5;if(tipo==='uva'||tipo==='maracuja')elip(xx,yy,2.2,1.8,fpal);else folha(xx,yy,j%2?-.5:-2.6,2.6+k*.6,1.4,fpal)}
    if(st===3){for(let j=0;j<3;j++){const yy=by-6-j*hgt/3.5,xx=cx+(j%2?4:-3);if(tipo==='maracuja'){flor(xx,yy,[200,160,240],[250,250,250]);set(xx,yy-2,[140,80,200]);set(xx-2,yy,[140,80,200])}else if(tipo==='uva')set(xx,yy,[160,200,90]);else flor(xx,yy,tipo==='pepino'?[250,214,40]:[250,250,250],[250,214,70])}}
    if(st===4)for(let j=0;j<(tipo==='uva'?3:4);j++){const yy=by-5-j*hgt/4.4,xx=cx+(j%2?4.5:-4);
      if(tipo==='ervilha'){linha(xx,yy,xx+.8,yy+6,[90,170,60]);linha(xx+.8,yy,xx+1.6,yy+6,[150,220,100]);linha(xx+1.6,yy+.5,xx+2.2,yy+5.5,[110,190,70]);set(xx+1,yy+2,[220,250,170]);set(xx+1.3,yy+4,[220,250,170])}
      else if(tipo==='pepino'){for(let q=0;q<3;q++)linha(xx+q*.8,yy,xx+q*.8+.8,yy+7,[[30,80,30],[60,130,50],[100,170,80]][q]);set(xx+.8,yy+2,[180,220,140]);set(xx+1.6,yy+5,[180,220,140]);set(xx+1,yy-1,[250,214,40])}
      else if(tipo==='maracuja')elip(xx,yy+1.5,2.2,2.4,[[170,120,10],[220,170,30],[248,210,70],[255,240,160]]);
      else{const pal=[[40,14,56],[80,36,110],[120,70,160],[180,140,220]];for(const[ox,oy]of[[0,0],[1.6,0],[-1.6,0],[.8,1.5],[-.8,1.5],[0,3],[2.4,1.4],[-2.4,1.4],[1.5,3],[-1.5,3],[0,4.5]])elip(xx+ox,yy+oy,1,1,pal);linha(xx,yy-1,xx,yy-2.5,[110,80,50])}}
    break}
  case'quiabo':{const hgt=12+k*8;linha(cx,by,cx,by-hgt,[90,140,50]);linha(cx+1,by,cx+1,by-hgt,[60,110,40]);
    for(let j=0;j<k+3;j++){const y=by-3-j*hgt/(k+3.2),s=j%2?1:-1;for(let q=-1;q<=1;q++)folha(cx,y,(s>0?-.4:-2.75)+q*.35,3+k*.8,1.3)}
    if(st===3)for(const s of[-1,1]){const x=cx+s*3,y=by-hgt*.6;flor(x,y,[250,230,120],[150,40,40]);set(x+s,y-1,[250,230,120])}
    if(st===4)for(let j=0;j<4;j++){const s=j%2?1:-1,x=cx+s*2.5,y=by-4-j*hgt/4.5;linha(x,y,x+s*.5,y-4.5,[70,130,40]);linha(x+.6,y,x+s*.5+.6,y-4,[120,180,70])}break}
  case'pimentao':{const n=4+k*2;for(let j=0;j<n;j++){const a=-Math.PI/2+(j-(n-1)/2)*.45;linha(cx,by-1,cx+Math.cos(a)*(3+k*2),by-1+Math.sin(a)*(3+k*2),F[1]);folha(cx+Math.cos(a)*(2+k*1.5),by-1+Math.sin(a)*(2+k*1.5),a,2.8+k*.8,1.9)}
    if(st===3)for(const dx of[-3,3])flor(cx+dx,by-6-k,[250,250,240],[250,214,70]);
    if(st>=3)for(const[dx,dy]of st===4?[[-4,-4],[4,-5],[0,-8]]:[[3,-4]]){const x=cx+dx,y=by+dy,pal=st===4?[[130,14,10],[196,36,20],[236,80,56],[255,170,150]]:[[40,90,30],[70,140,40],[110,180,70],[170,220,130]];
      elip(x,y,2.4,2.6,pal);set(x,y-3,F[1]);set(x,y-3.6,F[2]);set(x-.8,y-1,pal[3])}break}
  case'abacaxi':{const n=7+k*2;for(let j=0;j<n;j++){const a=-Math.PI/2+(j-(n-1)/2)*.4,len=4+k*2.2+(j%2)*1.5;for(let t=0;t<len;t+=.4){const x=cx+Math.cos(a)*t,y=by-2+Math.sin(a)*t;set(x,y,[70,120,90]);set(x+.5,y,[110,160,120]);if(t<len*.5)set(x-.5,y,[50,90,70])}}
    if(st>=3){const r=st===4?3.2:2,cy=by-5-k;const pal=st===4?[[150,80,10],[210,130,30],[240,180,60],[255,220,120]]:[[60,110,60],[90,150,80],[130,180,100],[170,210,140]];elip(cx,cy,r,r*1.35,pal);
      if(st===4)for(let y=-3;y<=3;y+=2)for(let x=-2;x<=2;x+=2)set(cx+x+(y%4?1:0),cy+y,[120,60,10]);for(let j=-2;j<=2;j++)linha(cx,cy-r*1.3,cx+j*1.3,cy-r*1.3-3-Math.abs(j)*-.3,[70,130,90])}break}
  case'girassol':{const hgt=14+k*9;linha(cx,by,cx,by-hgt,[90,140,50]);linha(cx+1,by,cx+1,by-hgt,[60,110,40]);
    for(let j=0;j<k+2;j++){const y=by-4-j*hgt/(k+2.5),s=j%2?1:-1;folha(cx,y,s>0?-.25:-2.9,3.5+k*1.2,2.2)}
    if(st===3)elip(cx,by-hgt-1,2,2,[[50,110,40],[80,150,60],[120,190,80]]);
    if(st===4){const y=by-hgt-2;for(let a=0;a<14;a++){const an=a/14*Math.PI*2;folha(cx+Math.cos(an)*2.4,y+Math.sin(an)*2.4,an,3.4,1.1,[[180,120,10],[220,160,20],[248,200,30],[255,232,90],[255,248,170]])}elip(cx,y,2.8,2.8,[[50,26,10],[80,44,16],[110,66,26],[150,96,40]]);for(let j=0;j<5;j++)set(cx-2+j,y-1+(j%2),[40,20,8])}break}
  }
  const out=buf.slice();for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(buf[i])continue;let vz=null;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=W||Y>=H)continue;const j=Y*W+X;if(buf[j]&&!solo.has(j)){vz=buf[j];break}}if(vz)out[i]=[Math.round(vz[0]*.32),Math.round(vz[1]*.32),Math.round(vz[2]*.3)]}
  return PLA49[key]=blit33(tela33(W,H),W,H,out)};
planta33=planta49}

/* ---------- ícones de colheita (32x32 desenhado, 64x64 final) ---------- */
function icone50(fn){const N=32,B=new Array(N*N).fill(null);const set=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<N&&y<N)B[y*N+x]=c};
  const elip=(x0,y0,rx,ry,pal,inc)=>{for(let y=-Math.ceil(ry);y<=Math.ceil(ry);y++)for(let x=-Math.ceil(rx);x<=Math.ceil(rx);x++){const d=(x*x)/(rx*rx+.01)+(y*y)/(ry*ry+.01);if(d>1)continue;let s=.66-x/(rx+.01)*.2-y/(ry+.01)*.3-d*.25;set(x0+x,y0+y,pal[Math.max(0,Math.min(pal.length-1,Math.floor(s*pal.length)))])}};
  const linha=(x0,y0,x1,y1,c,w)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)*2));for(let t=0;t<=n;t++){const x=x0+(x1-x0)*t/n,y=y0+(y1-y0)*t/n;set(x,y,c);if(w)set(x+1,y,c)}};
  const folha=(x0,y0,ang,len,larg,pal)=>{for(let t=0;t<=len;t+=.4){const w=Math.sin(Math.min(1,t/len)*Math.PI)*larg,x=x0+Math.cos(ang)*t,y=y0+Math.sin(ang)*t;for(let d=-w;d<=w;d+=.4)set(x-Math.sin(ang)*d,y+Math.cos(ang)*d,pal[d<-w*.35?0:d>w*.45?2:1]);if(t>1&&t<len-1)set(x,y,pal[2])}};
  fn(set,elip,linha,folha);
  const out=B.slice();for(let y=0;y<N;y++)for(let x=0;x<N;x++){if(B[y*N+x])continue;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<N&&Y<N&&B[Y*N+X]){out[y*N+x]=[34,22,14];break}}}
  const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');for(let i=0;i<N*N;i++){const v=out[i];if(!v)continue;g.fillStyle=`rgb(${v[0]},${v[1]},${v[2]})`;g.fillRect((i%N)*2,(i/N|0)*2,2,2)}return c}
const FV50=[[50,110,40],[84,160,62],[150,210,100]],FE50=[[30,80,40],[50,120,56],[100,170,100]];
const ICN50={
  alface:(s,e,l,f)=>{for(let j=0;j<9;j++){const a=j/9*Math.PI*2;e(16+Math.cos(a)*6,18+Math.sin(a)*5,5,4,[[60,130,40],[100,176,60],[150,214,100],[200,240,150]])}e(16,17,6,5,[[110,186,70],[150,214,100],[196,238,140],[232,250,190]]);for(let j=0;j<5;j++)l(16,17,16+Math.cos(j*1.25)*6,17+Math.sin(j*1.25)*5,[120,190,80])},
  rabanete:(s,e,l,f)=>{f(16,12,-2.1,9,2.6,FV50);f(16,12,-1.1,9,2.6,FV50);f(16,12,-1.6,8,2.2,FV50);e(16,18,6.5,6,[[150,20,50],[210,48,90],[250,110,150],[255,200,220]]);l(16,24,16,29,[240,230,230]);s(13,15,[255,220,230])},
  beterraba:(s,e,l,f)=>{for(const a of[-2.2,-1.6,-1])l(16,13,16+Math.cos(a)*9,13+Math.sin(a)*9,[160,30,70]);f(16,13,-2.2,10,2.6,[[40,70,30],[70,110,40],[110,150,70]]);f(16,13,-1,10,2.6,[[40,70,30],[70,110,40],[110,150,70]]);e(16,19,7,6.5,[[60,10,36],[110,24,64],[160,50,96],[210,110,150]]);l(16,25,17,30,[110,24,64])},
  cebola:(s,e,l,f)=>{e(16,19,8,8,[[140,80,24],[190,120,44],[226,166,80],[250,214,150]]);for(const dx of[-4,0,4])l(16+dx*.4,11,16+dx,27,[160,96,30]);l(16,11,16,5,[200,150,70],1);for(const dx of[-2,0,2])s(16+dx,28,[220,200,170])},
  brocolis:(s,e,l,f)=>{l(16,30,16,17,[90,150,70],1);l(14,28,12,20,[90,150,70]);l(18,28,20,20,[90,150,70]);for(const[x,y,r]of[[11,15,4.5],[21,15,4.5],[16,11,5],[16,17,4],[8,19,3],[24,19,3]])e(x,y,r,r*.9,[[20,60,30],[36,92,44],[60,130,64],[110,170,100]])},
  couve_flor:(s,e,l,f)=>{for(const a of[-2.6,-.5,-1.55,-3.4,.4])f(16,20,a,11,4,FE50);for(const[x,y,r]of[[12,16,4],[20,16,4],[16,12,4.5],[16,18,4.2]])e(x,y,r,r*.85,[[200,190,160],[232,224,200],[248,244,228],[255,255,250]])},
  ervilha:(s,e,l,f)=>{for(let t=0;t<22;t++){const x=6+t,y=22-Math.sin(t/22*Math.PI)*8;for(let d=-3;d<=3;d++)s(x,y+d,d<-1?[80,150,50]:d>1?[40,100,30]:[110,180,70])}for(let j=0;j<5;j++)e(9+j*4,19-Math.sin((3+j*4)/22*Math.PI)*8+1,2,2,[[90,170,50],[140,210,90],[200,240,150]]);l(4,22,7,25,[90,150,60])},
  pepino:(s,e,l,f)=>{for(let t=0;t<20;t++){const x=7+t,y=25-t*.75;e(x,y,3.6,3.4,[[30,80,30],[50,120,40],[90,160,70],[150,200,120]])}for(let j=0;j<7;j++)s(9+j*3,23-j*2.2,[180,220,140]);l(27,10,29,7,[110,160,70],1)},
  quiabo:(s,e,l,f)=>{for(let t=0;t<20;t++){const w=4-t*.18;for(let d=-w;d<=w;d+=.5)s(10+t*.6+d,28-t+d*.3,d<-w*.3?[60,120,40]:d>w*.4?[40,90,30]:[110,180,70])}l(10,28,9,30,[70,120,40],1);for(let t=2;t<18;t+=3)s(10+t*.6,28-t,[160,214,110])},
  pimentao:(s,e,l,f)=>{e(12,19,6,8,[[130,14,10],[196,36,20],[236,80,56],[255,170,150]]);e(20,19,6,8,[[130,14,10],[196,36,20],[236,80,56],[255,170,150]]);e(16,20,5,8.5,[[150,18,12],[210,44,26],[244,96,70],[255,180,160]]);l(16,11,17,6,[60,120,40],1);l(13,12,19,12,[60,120,40]);s(11,15,[255,220,210]);s(12,14,[255,220,210])},
  maracuja:(s,e,l,f)=>{f(22,9,-2.4,9,3,FV50);e(15,18,9,9,[[170,120,10],[220,170,30],[248,210,70],[255,240,170]]);for(const[x,y]of[[12,14],[18,15],[14,21],[19,21],[10,19]])s(x,y,[200,150,30]);s(11,13,[255,250,220]);l(16,9,20,5,[110,90,40],1)},
  uva:(s,e,l,f)=>{f(18,7,-.4,10,3.4,FV50);l(15,5,15,9,[110,80,50],1);const pal=[[40,14,56],[80,36,110],[120,70,160],[190,150,230]];for(const[x,y]of[[11,11],[16,11],[21,11],[13,15],[18,15],[23,15],[11,19],[16,19],[21,19],[13,23],[18,23],[16,27]])e(x,y,2.8,2.8,pal)},
  abacaxi:(s,e,l,f)=>{e(16,21,7,9,[[150,80,10],[210,130,30],[240,180,60],[255,220,130]]);for(let y=14;y<30;y+=3)for(let x=10;x<23;x+=3)s(x+((y/3|0)%2?1.5:0),y,[130,66,10]);for(let j=-3;j<=3;j++)f(16,12,-Math.PI/2+j*.32,6+(3-Math.abs(j))*1.6,1.4,[[40,90,70],[70,130,90],[120,180,130]])},
  girassol:(s,e,l,f)=>{for(let a=0;a<16;a++){const an=a/16*Math.PI*2;f(16+Math.cos(an)*6,16+Math.sin(an)*6,an,7,2.2,[[200,140,10],[248,196,30],[255,236,110]])}e(16,16,7,7,[[50,26,10],[80,44,16],[110,66,26],[150,96,40]]);for(let j=0;j<9;j++)s(12+(j%3)*4,12+(j/3|0)*4,[40,20,8])},
  batata_doce:(s,e,l,f)=>{for(let t=0;t<16;t++){const r=4.6*Math.sin((t+1)/17*Math.PI)+1.2;e(8+t*1.1,22-t*.55,r,r*.85,[[110,30,50],[160,60,80],[200,100,120],[240,160,170]])}s(12,17,[250,200,210]);s(13,16,[250,200,210]);l(26,12,29,9,[120,60,70])}};
function icones50(){for(const k in ICN50){try{ART['ic_'+k]=icone50(ICN50[k]);delete ICON[k];estrela12(k);delete ICON[k+'_p'];delete ICON[k+'_o']}catch(e){}try{pacote49(k)}catch(e){}}}
icones50();
{const _a2=aplicarArte2;aplicarArte2=function(){const r=_a2.apply(this,arguments);icones50();return r}}
