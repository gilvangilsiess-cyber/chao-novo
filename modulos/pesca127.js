/* ================= v128 · A PESCA VIVA =================
   Cada espécie tem corpo, cores e jeito próprios, nada de mancha preta igual pra todos.
   Na briga, três comportamentos novos pedem leitura: investida (segure!), cabeçada (solte!) e enrosco (puxe com calma).
   Pescador no trapiche, água em camadas e cartão de captura com tamanho e recorde. */
/* forma: c comum · a comprido · d alto · b bagre (bigodes) · l chato · r arraia · g agulhão · o baiacu
   cores: lombo, barriga, nadadeira, desenho (b barras, p pintas, f faixa, m mancha no rabo), cor do desenho · cm mín, máx */
const PX127={
 lambari:['c','#7f9a8c','#e8efe4','#f0b030','m','#20282a',6,15],lambari_rv:['c','#8a9a80','#eef0e0','#e0402a','m','#20282a',6,16],
 piaba:['c','#95a89a','#eef2ea','#e8c860','f','#4a6a70',4,10],tilapia:['d','#6a7a72','#cfd2c4','#c06a6a','b','#4a5650',18,45],
 traira:['a','#4a4028','#c8b878','#6a5028','p','#241c0c',25,65],truta:['c','#5a6a4a','#e8d8c0','#c87850','p','#2a2018',22,60],
 truta_arco:['c','#4a6a5a','#e8e0d8','#d0885a','f','#e06a8a',25,65],truta_pico:['c','#3a5a7a','#e0e8f0','#e8a070','f','#f07aa0',28,70],
 carpa:['d','#8a6a20','#f0d078','#c89030','p','#6a4a10',25,75],sardinha:['c','#2a6a8a','#e4eef4','#8ab0c0','f','#cfe8f8',10,22],
 tainha:['c','#4a6270','#dce4e4','#7a8a90','f','#8aa0a8',25,60],pescada:['c','#9a8430','#f4e8a0','#d8b840','','#000',30,80],
 robalo:['a','#3a4a52','#e0e6e4','#6a747a','f','#161c20',35,100],garoupa:['d','#6a3a2a','#d0a080','#8a4a32','p','#e8c0a0',40,120],
 dourado:['c','#e09a10','#ffe884','#f07018','p','#a05a00',60,130],cascudo:['b','#3a3428','#8a7a5a','#4a4230','p','#c8b080',12,35],
 bagre_cego:['b','#d8b8b0','#f4e4de','#d89890','','#000',15,30],bagre:['b','#4a4a48','#c8c4b4','#5a564a','p','#222',25,60],
 jundia:['b','#6a4a2a','#d8c490','#8a6438','p','#2a1c0c',25,55],mandi:['b','#8a7a40','#e8dca0','#c8a848','p','#3a3010',15,35],
 surubim:['b','#5a6468','#eef0ea','#4a545a','p','#10161a',70,180],pintado:['b','#6a6e72','#f0f0ec','#5a6066','p','#14181c',60,160],
 pacu:['d','#5a5a5a','#e8a840','#d86020','','#000',20,50],piranha:['d','#5a646c','#e0503a','#a83020','p','#c8d0d8',15,35],
 cara:['d','#5a6a3a','#d8c870','#c86830','b','#2a3420',10,25],acara:['d','#c8c8b8','#f4f0e0','#e8d890','b','#222',10,22],
 piau:['c','#8a8450','#e8e4b8','#d8a038','p','#2a2a18',18,40],piapara:['c','#6a7a68','#e8ecd8','#e0b840','f','#9aa890',25,60],
 curimbata:['c','#6a7276','#d8dcd4','#c89850','b','#50585c',20,55],tabarana:['a','#6a6a4a','#f0e8c0','#e05828','f','#d8c870',25,65],
 jacunda:['a','#5a6030','#d0c870','#c87830','b','#202410',15,35],mucum:['a','#3a3020','#a08848','#4a3c24','p','#181208',40,100],
 cambeva:['b','#7a6a40','#d8c890','#9a8450','p','#3a2c14',8,18],cachorra:['a','#6a7a8a','#e8eef2','#e07030','m','#202830',40,100],
 tucunare:['c','#4a6a20','#f0c838','#e06018','b','#14200a',25,75],anchova:['c','#2a5a6a','#d8e8e8','#b8b860','','#000',30,75],
 linguado:['l','#8a7450','#d8c8a0','#a89068','p','#3a2c18',25,65],arraia:['r','#8a7a60','#e0d4b8','#76664c','p','#d8c8a0',40,110],
 bonito:['c','#1a3a6a','#d0dce8','#2a4a7a','b','#0a1a3a',40,80],cavala:['a','#1a6a6a','#e0eeee','#3a7a7a','b','#0a3038',35,90],
 olho_de_boi:['c','#4a5a6a','#e8e4d0','#d0a840','f','#e0c050',60,150],pampo:['d','#7a96a8','#f0f0d8','#e8c030','','#000',20,55],
 badejo:['d','#4a4a3a','#b8b090','#5a5440','p','#e0d8b0',35,100],baiacu:['o','#8a8a3a','#f4f0d0','#c8b848','p','#2a2a10',8,25],
 xareu:['d','#3a5a5a','#e8e8c8','#d8b030','m','#101818',35,100],agulhao:['g','#16386a','#c8d8e8','#2a5aa0','b','#6a9ae0',90,250]};
const pv127=p=>PX127[p]||['c','#5a7080','#dce4e8','#8090a0','','#000',15,50];
/* desenha o peixe olhando para a direita, centro em (0,0), comprimento L; a espinha ondula */
function peixe127(c,p,L,fase,amp,sombra){const[fm,lombo,barriga,nad,des,cd]=pv127(p),N=22;
  const alt={c:.17,a:.11,d:.27,b:.15,l:.2,r:.06,g:.12,o:.3}[fm]*L;
  const esp=u=>Math.sin(fase-u*4.2)*amp*L*(fm==='a'?.09:fm==='o'?.02:.065)*(u*u*1.2+.12);/* u: 0 focinho, 1 rabo */
  const X=u=>L*(.45-u*.82),perf=u=>{if(fm==='o')return Math.sin(Math.PI*Math.min(.98,u*.9+.04))**.6;if(fm==='b')return u<.2?.55+u*2.2:Math.max(.16,1-(u-.2)*1.06);
    const v=Math.sin(Math.PI*Math.pow(u,fm==='d'?.8:.72));return Math.max(u>.8?.17:.04,v**(fm==='d'?.72:.9))};
  const cor=k=>sombra?'#05141c':k;
  c.save();c.lineJoin='round';
  if(fm==='r'){const bat=Math.sin(fase*.7)*amp*L*.12;c.fillStyle=cor(lombo);c.beginPath();c.moveTo(L*.36,0);c.quadraticCurveTo(L*.1,-L*.3-bat,-L*.12,-L*.34-bat);c.quadraticCurveTo(-L*.1,-L*.1,-L*.24,0);
      c.quadraticCurveTo(-L*.1,L*.1,-L*.12,L*.34+bat);c.quadraticCurveTo(L*.1,L*.3+bat,L*.36,0);c.fill();
    c.strokeStyle=cor(nad);c.lineWidth=L*.025;c.lineCap='round';c.beginPath();c.moveTo(-L*.22,0);c.quadraticCurveTo(-L*.45,Math.sin(fase)*L*.1,-L*.66,Math.sin(fase-1.4)*L*.14);c.stroke();
    if(!sombra){c.fillStyle=cd;for(let i=0;i<9;i++){c.beginPath();c.arc(L*(.18-(i%5)*.08),((i*7)%5-2)*L*.07,L*.014,0,7);c.fill()}}
    for(const s of[-1,1]){c.fillStyle=sombra?'#9ae0ff':'#fff';c.beginPath();c.arc(L*.2,s*L*.07,L*.028,0,7);c.fill();c.fillStyle='#111';c.beginPath();c.arc(L*.205,s*L*.07,L*.014,0,7);c.fill()}
    c.restore();return}
  /* rabo */
  {const tx=X(1),ty=esp(1),ang=Math.cos(fase-4.6)*amp*.35;c.save();c.translate(tx+L*.02,ty);c.rotate(ang);c.fillStyle=cor(nad);c.beginPath();const t=alt*(fm==='d'?1:1.15);
    c.moveTo(L*.02,0);c.quadraticCurveTo(-L*.08,-t*.5,-L*.17,-t);if(fm==='b'||fm==='l'||fm==='o')c.quadraticCurveTo(-L*.2,0,-L*.17,t);else{c.lineTo(-L*.09,0);c.lineTo(-L*.17,t)}c.quadraticCurveTo(-L*.08,t*.5,L*.02,0);c.fill();
    if(!sombra){c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=.8;for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(0,0);c.lineTo(-L*.14,i*t*.32);c.stroke()}}c.restore()}
  /* nadadeiras de cima e de baixo */
  const bar=(u0,u1,s,h)=>{c.fillStyle=cor(nad);c.beginPath();const a=u=>[X(u),esp(u)+s*alt*perf(u)*.9];const[x0,y0]=a(u0),[x1,y1]=a(u1);c.moveTo(x0,y0);c.quadraticCurveTo((x0+x1)/2-L*.03,(y0+y1)/2+s*alt*h+Math.sin(fase*.8)*amp*2,x1-L*.02,y1+s*alt*h*.35);c.lineTo(x1,y1);c.fill()};
  if(fm==='g'){c.fillStyle=cor(nad);c.beginPath();c.moveTo(X(.2),esp(.2)-alt*.6);c.quadraticCurveTo(X(.28),-alt*3.2,X(.62),esp(.62)-alt*.5);c.fill()}
  else if(fm==='l'){bar(.15,.85,-1,.7);bar(.2,.85,1,.6)}else{bar(.3,.62,-1,fm==='d'?.95:.85);bar(.62,.8,1,.7);bar(.4,.52,1,.75)}
  /* corpo */
  const corpo=()=>{c.beginPath();for(let i=0;i<=N;i++){const u=i/N;const x=X(u),y=esp(u)-alt*perf(u);i?c.lineTo(x,y):c.moveTo(x,y)}for(let i=N;i>=0;i--){const u=i/N;c.lineTo(X(u),esp(u)+alt*perf(u)*(fm==='b'?.85:1))}c.closePath()};
  corpo();if(sombra)c.fillStyle='#10202a';else{const g=c.createLinearGradient(0,-alt,0,alt);g.addColorStop(0,lombo);g.addColorStop(.45,lombo);g.addColorStop(.72,barriga);g.addColorStop(1,barriga);c.fillStyle=g}c.fill();
  c.strokeStyle=sombra?'rgba(150,225,255,.85)':'rgba(8,14,18,.75)';c.lineWidth=sombra?1.6:Math.max(1,L*.012);c.stroke();
  if(!sombra){c.save();corpo();c.clip();c.fillStyle=cd;c.strokeStyle=cd;
    if(des==='b'){c.globalAlpha=.6;for(let k=0;k<6;k++){const u=.26+k*.11;c.lineWidth=L*.03;c.beginPath();c.moveTo(X(u),esp(u)-alt*1.1);c.quadraticCurveTo(X(u)-L*.03,esp(u),X(u),esp(u)+alt*.45);c.stroke()}}
    else if(des==='p'){c.globalAlpha=.75;for(let i=0;i<30;i++){const u=.24+((i*37)%70)/100,v=((i*53)%17)/17*1.5-.9;c.beginPath();c.arc(X(u),esp(u)+v*alt*perf(u),L*(.009+(i%3)*.004),0,7);c.fill()}}
    else if(des==='f'){c.globalAlpha=.8;c.lineWidth=alt*.22;c.beginPath();for(let i=4;i<=N;i++){const u=i/N;i>4?c.lineTo(X(u),esp(u)):c.moveTo(X(u),esp(u))}c.stroke()}
    else if(des==='m'){c.beginPath();c.ellipse(X(.9),esp(.9),L*.05,alt*.32,0,0,7);c.fill()}
    /* escamas e brilho */
    c.globalAlpha=.16;c.strokeStyle='#000';c.lineWidth=.7;if(fm!=='b')for(let i=5;i<17;i++)for(let j=-2;j<=2;j++){const u=i/N;c.beginPath();c.arc(X(u)+(j&1)*L*.018,esp(u)+j*alt*.3,L*.022,1.9,4.4);c.stroke()}
    c.globalAlpha=.3;c.strokeStyle='#fff';c.lineWidth=alt*.14;c.beginPath();for(let i=2;i<=N-5;i++){const u=i/N;i>2?c.lineTo(X(u),esp(u)-alt*perf(u)*.62):c.moveTo(X(u),esp(u)-alt*perf(u)*.62)}c.stroke();c.restore();
    if(fm==='o'){c.strokeStyle=cd;c.lineWidth=1;for(let i=0;i<16;i++){const a=i/16*Math.PI*2,rx=L*.3,ry=alt*.92;c.beginPath();c.moveTo(Math.cos(a)*rx+L*.06,Math.sin(a)*ry);c.lineTo(Math.cos(a)*(rx+4)+L*.06,Math.sin(a)*(ry+4));c.stroke()}}}
  /* cabeça: guelra, boca, olho, bigodes, bico */
  const ex=X(.13),ey=esp(.13)-alt*perf(.13)*.35;
  c.strokeStyle=sombra?'rgba(140,210,240,.35)':'rgba(0,0,0,.45)';c.lineWidth=Math.max(1,L*.011);c.beginPath();c.arc(X(.16),esp(.16),alt*perf(.23)*.72,-1,1);c.stroke();
  c.beginPath();c.moveTo(X(0),esp(0)+alt*.08);c.lineTo(X(.09),esp(.09)+alt*.22);c.stroke();
  if(!sombra){c.fillStyle=nad;c.globalAlpha=.85;c.beginPath();const fx=X(.27),fy=esp(.27)+alt*.2,ab=Math.sin(fase*1.3)*amp*.3;c.moveTo(fx,fy);c.quadraticCurveTo(fx-L*.1,fy+alt*(.15+ab),fx-L*.13,fy+alt*(.62+ab));c.quadraticCurveTo(fx-L*.02,fy+alt*.5,fx,fy);c.fill();c.globalAlpha=1}
  if(fm==='b'){c.strokeStyle=sombra?'#10202a':lombo;c.lineWidth=Math.max(1,L*.012);for(const[s,l]of[[-.3,1],[.5,.85],[1,.6]]){c.beginPath();c.moveTo(X(.03),esp(0)+alt*s*.3);c.quadraticCurveTo(X(0)+L*.1*l,esp(0)+alt*s,X(.06)+L*.04*l,esp(0)+alt*(s+1.1*l)+Math.sin(fase+s*3)*3);c.stroke()}}
  if(fm==='g'){c.strokeStyle=cor(lombo);c.lineWidth=L*.022;c.lineCap='round';c.beginPath();c.moveTo(X(.02),esp(0)-alt*.1);c.lineTo(X(0)+L*.26,esp(0)-alt*.3);c.stroke()}
  const olhos=fm==='l'?[[ex,ey],[ex-L*.07,ey-alt*.12]]:[[ex,ey]];
  if(p!=='bagre_cego')for(const[ox,oy]of olhos){const r=L*(fm==='o'?.052:.036);c.fillStyle=sombra?'#9ae0ff':'#f6f4e8';c.beginPath();c.arc(ox,oy,sombra?r*.6:r,0,7);c.fill();if(!sombra){c.fillStyle='#0c0c10';c.beginPath();c.arc(ox+r*.2,oy,r*.58,0,7);c.fill();c.fillStyle='#fff';c.fillRect(ox+r*.25,oy-r*.45,r*.3,r*.3)}}
  c.restore()}

/* ---------- cenário parado (desenhado uma vez por briga) ---------- */
function fundo127(g,W,H,sup){const d=Math.min(2,devicePixelRatio||1),cv=document.createElement('canvas');cv.width=Math.round(W*d);cv.height=Math.round(H*d);const c=cv.getContext('2d');c.scale(d,d);
  const mar=PESCA_MAR,noite=S.min>=1110||S.min<330,tarde=S.min>=990&&!noite,inv=S.est===3,out=S.est===2,chuva=S.chuva;
  const grad=(y0,y1,cs)=>{const gr=c.createLinearGradient(0,y0,0,y1);cs.forEach((k,i)=>gr.addColorStop(i/(cs.length-1),k));return gr};
  c.fillStyle=grad(0,sup,noite?['#070c22','#24305a']:chuva?['#5a6a7a','#a8b4bc']:tarde?['#3a3a80','#c86a78','#ffb060']:['#4a9ae0','#a8d8f4','#e8f6fa']);c.fillRect(0,0,W,sup);
  if(noite){c.fillStyle='#fff';for(let i=0;i<46;i++){c.globalAlpha=.4+(i%4)*.2;c.fillRect((i*97+13)%W,(i*41)%(sup-26),i%7?1:2,i%7?1:2)}c.globalAlpha=1;c.fillStyle='#f4f0d8';c.beginPath();c.arc(W*.62,sup*.3,11,0,7);c.fill()}
  else if(!chuva){const sx=W*.62,sy=tarde?sup*.62:sup*.3,h=c.createRadialGradient(sx,sy,4,sx,sy,48);h.addColorStop(0,'rgba(255,245,200,.95)');h.addColorStop(1,'rgba(255,220,150,0)');c.fillStyle=h;c.fillRect(sx-48,sy-48,96,96);c.fillStyle='#fff6d0';c.beginPath();c.arc(sx,sy,10,0,7);c.fill()}
  c.fillStyle=noite?'rgba(120,130,170,.25)':chuva?'rgba(120,130,145,.7)':'rgba(255,255,255,.85)';for(const[nx,ny,k]of[[.33,.2,.8],[.48,.13,.7],[.83,.5,.6]]){const x=W*nx,y=sup*ny;for(const[a,b,r]of[[0,0,11],[14,-5,14],[30,0,10],[15,4,12]]){c.beginPath();c.arc(x+a*k,y+b*k,r*k,0,7);c.fill()}}
  const serra=(base,amp,f,cor,fz)=>{c.fillStyle=cor;c.beginPath();c.moveTo(0,sup);for(let x=0;x<=W+8;x+=8)c.lineTo(x,base-Math.sin(x*f+fz)*amp-Math.sin(x*f*2.7+fz*2)*amp*.4);c.lineTo(W,sup);c.fill()};
  if(mar){c.fillStyle=noite?'#10243c':'#2a78a8';c.fillRect(0,sup-22,W,22);c.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<40;i++)c.fillRect((i*67)%W,sup-20+(i*7)%18,6+i%5,1);
    c.fillStyle=noite?'#0c1a20':'#3a6a5a';c.beginPath();c.moveTo(W*.68,sup-22);c.quadraticCurveTo(W*.78,sup-52,W*.9,sup-22);c.fill();
    c.fillStyle='#f4f0e4';c.beginPath();c.moveTo(W*.45,sup-20);c.lineTo(W*.45,sup-42);c.lineTo(W*.49,sup-22);c.fill();c.fillStyle='#6a4028';c.fillRect(W*.43,sup-20,W*.08,4)}
  else{serra(sup-34,10,.012,noite?'#182240':tarde?'#8a5a80':'#8ab4c8',1);serra(sup-20,8,.02,noite?'#101a2a':tarde?'#5a4060':'#5a8a78',4);
    const copa=out?['#a86020','#c88a28','#7a6a20']:inv?['#4a6050','#5a7058','#3a5040']:['#2e6a30','#3f8438','#24542a'];
    for(let i=0,x=4;x<W+20;i++,x+=17+(i*7)%13){const h=14+(i*11)%18,y=sup-5;c.fillStyle='#4a3020';c.fillRect(x-1,y-h*.5,2.5,h*.5);
      if(i%4===1){c.fillStyle=noite?'#0c1c18':'#24503a';for(let k=0;k<3;k++){c.beginPath();c.moveTo(x-9+k*2,y-k*h*.34);c.lineTo(x,y-k*h*.34-h*.6);c.lineTo(x+9-k*2,y-k*h*.34);c.fill()}}
      else{c.fillStyle=noite?'#0e2018':copa[i%3];for(const[a,b,r]of[[0,-h*.75,h*.36],[-h*.26,-h*.52,h*.28],[h*.26,-h*.5,h*.28]]){c.beginPath();c.arc(x+a,y+b,r,0,7);c.fill()}c.fillStyle='rgba(255,255,230,.13)';c.beginPath();c.arc(x-2,y-h*.85,h*.18,0,7);c.fill()}}
    c.fillStyle=noite?'#16281c':'#4a7a32';c.fillRect(0,sup-6,W,6)}
  /* água e fundo */
  c.fillStyle=grad(sup,H,mar?(noite?['#14405a','#06182a']:['#2aa0b8','#146888','#08304a']):(noite?['#123a40','#041416']:['#4aa890','#247060','#0c3030']));c.fillRect(0,sup,W,H-sup);
  const chao=(y,amp,cor,fz)=>{c.fillStyle=cor;c.beginPath();c.moveTo(0,H);for(let x=0;x<=W+8;x+=10)c.lineTo(x,y-Math.sin(x*.021+fz)*amp-Math.sin(x*.063+fz)*amp*.35);c.lineTo(W,H);c.fill()};
  chao(H-30,8,mar?'rgba(150,130,90,.45)':'rgba(40,60,40,.55)',2);chao(H-13,5,mar?'#a89060':'#4a3822',5);chao(H-5,3,mar?'#c8b078':'#5e482c',1);
  for(const[rx,rr]of[[.19,17],[.23,10],[.55,9],[.78,21],[.83,12]]){const x=W*rx,y=H-9;c.fillStyle=mar?'#6a6a66':'#4a564a';c.beginPath();c.ellipse(x,y,rr,rr*.66,0,Math.PI,0);c.fill();c.fillStyle='rgba(255,255,255,.14)';c.beginPath();c.ellipse(x-rr*.3,y-rr*.4,rr*.35,rr*.16,-.3,0,7);c.fill()}
  if(mar){for(const[rx,cor]of[[.34,'#e0606a'],[.66,'#f0a040'],[.92,'#c060a0']]){const x=W*rx;c.strokeStyle=cor;c.lineWidth=4;c.lineCap='round';for(const[a,b]of[[-10,-20],[0,-30],[11,-17]]){c.beginPath();c.moveTo(x,H-8);c.quadraticCurveTo(x+a*.3,H-20,x+a,H-8+b);c.stroke()}}
    c.fillStyle='#e87a40';const x=W*.47,y=H-8;c.beginPath();for(let i=0;i<10;i++){const a=i/10*6.283-1.57,r=i%2?3:8;c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r*.7)}c.fill()}
  /* trapiche e pescador (o corpo; braços e vara se mexem) */
  c.fillStyle='#4a2c18';for(const x of[14,52,84]){c.fillRect(x,sup-6,7,46);c.fillStyle='rgba(20,60,60,.45)';c.fillRect(x,sup+2,7,38);c.fillStyle='#4a2c18'}
  c.fillStyle='#8a5a32';c.fillRect(0,sup-13,98,9);c.fillStyle='#b88050';c.fillRect(0,sup-13,98,3);c.fillStyle='#5a381e';for(let x=14;x<98;x+=14)c.fillRect(x,sup-13,1,9);
  return cv}
/* roupa do pescador: aproveita a cor que o jogador escolheu */
function roupa127(){const v=S.visual||{};const h=x=>typeof x==='string'&&x[0]==='#'?x:null;return{camisa:h(v.camisa)||h(v.cor)||'#c8503f',calca:h(v.calca)||'#3b5ea8',pele:h(v.pele)||'#f2b98e'}}
function pescador127(c,g,sup,t){const R=roupa127(),chao=sup-13,esf=Math.min(1,g.ten/100),inc=g.hold?-.16-esf*.12:esf*.08,x=56,O='#22141a';
  c.save();c.lineCap='round';c.lineJoin='round';
  const q=(x0,y0,x1,y1,w,cor)=>{c.strokeStyle=O;c.lineWidth=w+2.4;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();c.strokeStyle=cor;c.lineWidth=w;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke()};
  const qx=x-3,qy=chao-17;q(qx,qy,x-12,chao-2,6,R.calca);q(qx,qy,x+9,chao-2,6,R.calca);q(x-13,chao-1,x-8,chao-1,4,'#5a3820');q(x+9,chao-1,x+14,chao-1,4,'#5a3820');
  const ox=qx+Math.sin(inc)*20,oy=qy-Math.cos(inc)*20,cx=ox+Math.sin(inc)*11,cy=oy-Math.cos(inc)*11;
  q(qx,qy,ox,oy,12,R.camisa);c.fillStyle=O;c.beginPath();c.arc(cx,cy,9.6,0,7);c.fill();c.fillStyle=R.pele;c.beginPath();c.arc(cx,cy,8.4,0,7);c.fill();
  c.fillStyle=O;c.fillRect(cx+3,cy-1,2,g.ten>80?1.2:3);if(g.ten>80){c.fillStyle='#8ad0ff';c.beginPath();c.arc(cx-9,cy-3+(t*30)%8,1.6,0,7);c.fill()}
  c.fillStyle=O;c.beginPath();c.ellipse(cx,cy-5,14,4.4,inc*.6,0,7);c.fill();c.fillStyle='#e8b854';c.beginPath();c.ellipse(cx,cy-5.4,12.6,3.2,inc*.6,0,7);c.fill();c.beginPath();c.arc(cx-.5,cy-6,7,Math.PI,0);c.fill();c.fillStyle='#b0473c';c.fillRect(cx-7.4,cy-8,14,2.6);
  const mx=ox+13,my=oy+9+(g.hold?-2:0);q(ox,oy+3,mx,my,4.6,R.camisa);c.fillStyle=R.pele;c.beginPath();c.arc(mx,my,3,0,7);c.fill();
  /* vara que verga e carretilha */
  const px=mx+44-esf*6,py=my-44+esf*36,kx=mx+30+esf*8,ky=my-42+esf*4;
  c.strokeStyle='#2e1808';c.lineWidth=4.4;c.beginPath();c.moveTo(mx-10,my+7);c.lineTo(mx,my);c.quadraticCurveTo(kx,ky,px,py);c.stroke();c.strokeStyle='#d0a060';c.lineWidth=1.9;c.stroke();
  c.save();c.translate(mx+4,my+1);c.rotate(g.hold?t*16:g.mode==='corre'?-t*24:0);c.fillStyle='#26303a';c.beginPath();c.arc(0,0,4.6,0,7);c.fill();c.fillStyle='#c8d4e0';c.fillRect(-3.6,-.8,7.2,1.6);c.restore();
  c.restore();return[px,py]}

/* ---------- o desenho da briga ---------- */
desenha29=function(now,dt){const g=G29,c=cx29,W=LW,H=LH,t=now/1000,sup=Math.round(H*.3);g.sup=sup;
  if(!g.bg||g.bgW!==W||g.bgH!==H){g.bg=fundo127(g,W,H,sup);g.bgW=W;g.bgH=H;g.peq=Array.from({length:7},(_,i)=>({x:Math.random()*W,y:sup+30+Math.random()*(H-sup-70),v:(i%2?1:-1)*(9+Math.random()*14),s:5+Math.random()*6}));g.aneis=[]}
  g.treme=Math.max(0,(g.treme||0)-dt*2.4);
  c.save();if(g.treme>0)c.translate(Math.sin(t*71)*g.treme*5,Math.cos(t*57)*g.treme*4);
  c.drawImage(g.bg,0,0,W,H);
  /* raios de luz, peixinhos, plantas */
  c.fillStyle='rgba(220,250,255,.07)';for(let i=0;i<5;i++){const x=W*(.1+i*.21)+Math.sin(t*.4+i*2)*22;c.beginPath();c.moveTo(x,sup);c.lineTo(x+22+i%2*14,sup);c.lineTo(x-34,H);c.lineTo(x-78,H);c.fill()}
  c.fillStyle='rgba(8,30,36,.42)';for(const q of g.peq){q.x+=q.v*dt;if(q.x<-20)q.x=W+20;if(q.x>W+20)q.x=-20;const d=q.v>0?1:-1,y=q.y+Math.sin(t*2+q.x*.05)*2;c.beginPath();c.ellipse(q.x,y,q.s,q.s*.36,0,0,7);c.fill();c.beginPath();c.moveTo(q.x-d*q.s*.8,y);c.lineTo(q.x-d*q.s*1.7,y-q.s*.45+Math.sin(t*14+q.s)*1.5);c.lineTo(q.x-d*q.s*1.7,y+q.s*.45+Math.sin(t*14+q.s)*1.5);c.fill()}
  c.lineCap='round';for(let i=0;i<11;i++){const x=(i*W/10.4+(i%3)*17+110)%W,h=22+(i*13)%34;c.strokeStyle=PESCA_MAR?(i%2?'#2a7a5a':'#4a9a5a'):(i%2?'#2a6a30':'#468a3a');c.lineWidth=3.4;c.beginPath();c.moveTo(x,H-5);c.quadraticCurveTo(x+Math.sin(t*1.3+i)*9,H-5-h*.55,x+Math.sin(t*1.1+i)*14,H-5-h);c.stroke()}
  /* o peixe: posição e postura conforme o que está fazendo */
  const J=g.J,m=g.mode,x0=158,x1=W-70,dif=FISHD[g.p].dif||1,L=Math.min(150,62+dif*30+(J.lend?28:0));
  let fxT=x0+(x1-x0)*g.dist/100;g.fx=g.fx==null?fxT:g.fx+(fxT-g.fx)*Math.min(1,dt*(m==='avanca'?3:6));
  const fundoY=J.fundo?.74:.46,alvoY=m==='corre'?Math.min(.9,fundoY+.2):m==='enrosca'?.96:m==='cansado'?.16:m==='avanca'?.3:fundoY+Math.sin(t*.7)*.14;
  g.y+=(alvoY-g.y)*Math.min(1,dt*(m==='enrosca'?2.6:1.8));let fy=sup+28+(H-sup-62)*g.y,fx=g.fx,incl=(alvoY-g.y)*.9,face=m==='corre'||m==='enrosca'?1:-1;
  if(m==='salto'){const e=Math.min(1,g.mt/g.salto.dur);fy=sup+22-Math.sin(e*Math.PI)*(sup*.86+22);incl=(e-.5)*1.9;if(g.fase127!=='ar'){g.fase127='ar';respingo127(g,fx,sup,26)}}
  else if(g.fase127==='ar'){g.fase127='';respingo127(g,fx,sup,34)}
  if(m==='cabecada'){fx+=Math.sin(t*34)*7;incl+=Math.sin(t*27)*.3}
  g.fyy=fy;const rap=m==='corre'?24:m==='avanca'?20:m==='cabecada'?30:m==='cansado'?3:10,amp=m==='cansado'?.35:m==='corre'||m==='cabecada'?1.5:1;g.nado=(g.nado||0)+dt*rap;
  /* pescador, vara e linha */
  const[tipx,tipy]=pescador127(c,g,sup,t),tb=Math.min(1,g.ten/100);
  const mx=fx+face*L*.44*Math.cos(incl),my=fy+L*.44*Math.sin(incl)*(face>0?1:-1)*.5;
  c.strokeStyle=tb>.86?'#ff5a4a':tb>.7?'#ffdc90':'rgba(245,250,255,.92)';c.lineWidth=tb>.86?2:1.2;c.beginPath();c.moveTo(tipx,tipy);
  c.quadraticCurveTo((tipx+mx)/2+(tb>.86?Math.sin(t*90)*2:0),Math.max(tipy,my)*.55+(tipy+my)*.225+(1-tb)*34,mx,my);c.stroke();
  if(g.tesouro){const bx=mx-face*4,by=my+18+Math.sin(t*3)*2;c.fillStyle='#2e1808';c.fillRect(bx-9,by-7,18,14);c.fillStyle='#8a5a30';c.fillRect(bx-7.5,by-5.5,15,11);c.fillStyle='#f2c94c';c.fillRect(bx-7.5,by-2,15,2);c.fillRect(bx-1.5,by-1,3,4);if((t*2|0)%2){c.fillStyle='#fff6c0';c.fillRect(bx+8,by-10,2,2)}}
  const sombra=!conhece29(g.p);
  if(m!=='salto'){c.fillStyle='rgba(0,0,0,.16)';c.beginPath();c.ellipse(fx,H-11,L*.34*(.5+g.y*.6),4,0,0,7);c.fill()}
  c.save();c.translate(fx,fy);c.scale(face,1);c.rotate(incl*(face>0?1:-1));peixe127(c,g.p,L,g.nado,amp,sombra);c.restore();
  if(m==='enrosca'){for(let i=-3;i<=3;i++){c.strokeStyle=i%2?'#3a7a34':'#58a040';c.lineWidth=4;c.beginPath();c.moveTo(fx+i*17,H-3);c.quadraticCurveTo(fx+i*12+Math.sin(t*8+i)*6,H-30,fx+i*9+Math.sin(t*6+i)*9,H-44-(i&1)*12);c.stroke()}
    c.fillStyle='#0008';c.fillRect(fx-32,fy-L*.34-12,64,9);c.fillStyle='#8ef08a';c.fillRect(fx-31,fy-L*.34-11,62*Math.min(1,g.solta/1.1),7)}
  if(m==='aviso'&&!g.novo){c.fillStyle='#ffd75a';c.strokeStyle='#3a1c08';c.lineWidth=4;c.font='800 30px "Serra",sans-serif';c.textAlign='center';c.strokeText('!',fx,fy-L*.3-6);c.fillText('!',fx,fy-L*.3-6)}
  if(m==='cansado'){c.fillStyle='#fff6a0';for(let i=0;i<3;i++){const a=t*4+i*2.1;c.fillRect(fx+face*L*.3+Math.cos(a)*12-1.5,fy-L*.24+Math.sin(a)*4-1.5,3,3)}}
  /* bolhas, gotas e anéis */
  if(Math.random()<dt*(m==='corre'||m==='enrosca'?22:4))g.bolhas.push({x:fx+face*L*.4,y:fy-4,v:1,r:1.2+Math.random()*2.2});
  for(const b of g.bolhas){b.y-=dt*44;b.v-=dt*.6;c.strokeStyle=cA('rgba(235,250,255,',Math.max(0,b.v)*.75);c.lineWidth=1;c.beginPath();c.arc(b.x+Math.sin(b.y*.18)*2.5,b.y,b.r||2,0,7);c.stroke()}g.bolhas=g.bolhas.filter(b=>b.v>0&&b.y>sup+2);
  /* superfície */
  c.fillStyle='rgba(190,235,250,.22)';c.beginPath();c.moveTo(0,sup+7);for(let x=0;x<=W+8;x+=8)c.lineTo(x,sup+Math.sin(x*.05+t*2.2)*1.8);c.lineTo(W,sup+7);c.fill();
  c.strokeStyle='rgba(255,255,255,.65)';c.lineWidth=1.4;c.beginPath();for(let x=0;x<=W+8;x+=8)c.lineTo(x,sup+Math.sin(x*.05+t*2.2)*1.8);c.stroke();
  if(m==='corre'&&Math.random()<dt*9)g.aneis.push({x:fx,v:1});for(const a of g.aneis){a.v-=dt*1.1;c.strokeStyle=cA('rgba(255,255,255,',Math.max(0,a.v)*.6);c.beginPath();c.ellipse(a.x,sup+1,(1-a.v)*34+4,(1-a.v)*5+1,0,0,7);c.stroke()}g.aneis=g.aneis.filter(a=>a.v>0);
  for(const q of g.pinta){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=230*dt;q.v-=dt;c.fillStyle=cA('rgba(225,244,255,',Math.max(0,Math.min(1,q.v*1.6)));c.beginPath();c.arc(q.x,q.y,q.r||2,0,7);c.fill()}g.pinta=g.pinta.filter(q=>q.v>0);
  if(S.chuva){c.strokeStyle='rgba(200,220,240,.45)';c.lineWidth=1;for(let i=0;i<40;i++){const x=(i*71+t*60)%W,y=(i*47+t*330)%sup;c.beginPath();c.moveTo(x,y);c.lineTo(x-3,y+9);c.stroke()}}
  c.restore();
  painel127(c,g,W,H,t)}
function respingo127(g,x,sup,n){for(let i=0;i<n;i++)g.pinta.push({x:x+(Math.random()-.5)*26,y:sup,vx:(Math.random()-.5)*150,vy:-50-Math.random()*130,v:.5+Math.random()*.55,r:1+Math.random()*2.4});g.aneis.push({x,v:1},{x:x+9,v:.8});g.treme=Math.max(g.treme||0,.8)}
function caixa127(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
/* painel: nome, distância, fôlego, tensão grande e o que fazer agora */
function painel127(c,g,W,H,t){const m=g.mode,tb=Math.min(1,g.ten/100);
  c.fillStyle='rgba(16,10,6,.72)';caixa127(c,W-206,8,198,48,10);c.fill();c.strokeStyle='#c8a060';c.lineWidth=1.5;c.stroke();
  c.textAlign='left';c.fillStyle='#fff1d6';c.font='700 14px "Serra","Fira",sans-serif';c.fillText(g.quem,W-196,26);
  c.font='600 10px "Fira",sans-serif';c.fillStyle='#e0c898';c.fillText(Math.max(0,g.dist*.35).toFixed(1)+' m',W-196,44);
  const fr=Math.max(0,Math.min(1,g.fol/g.fol0));c.fillStyle='#e0c898';c.fillText('fôlego',W-148,44);c.fillStyle='#1e1008';caixa127(c,W-100,36,82,9,4);c.fill();if(fr>.01){c.fillStyle=m==='cansado'?'#8ef08a':fr>.5?'#f0a040':'#f0d060';caixa127(c,W-99,37,80*fr,7,3);c.fill()}
  /* barra de tensão */
  const bw=Math.min(250,W*.4),bx=(W-bw)/2,by=H-24;c.fillStyle='rgba(16,10,6,.78)';caixa127(c,bx-6,by-6,bw+12,26,11);c.fill();
  c.fillStyle='#8a7030';c.fillRect(bx,by,bw*.35,14);c.fillStyle='#48a83c';c.fillRect(bx+bw*.35,by,bw*.5,14);c.fillStyle='#d04030';c.fillRect(bx+bw*.85,by,bw*.15,14);c.fillStyle='rgba(255,255,255,.2)';c.fillRect(bx,by,bw,4);
  const px=bx+bw*tb;c.fillStyle='#fff';c.strokeStyle='#1e1008';c.lineWidth=2;caixa127(c,px-3.5,by-5,7,24,3);c.fill();c.stroke();
  c.font='700 9px "Fira",sans-serif';c.textAlign='center';c.fillStyle='#fff';c.fillText('TENSÃO',bx+bw/2,by+10.5);
  /* o que fazer agora */
  let v='PUXE',cor='#3a9a30';if(m==='corre'||m==='salto'||m==='cabecada')[v,cor]=['SOLTE','#d03c28'];else if(m==='avanca')[v,cor]=['PUXE!','#e08a10'];else if(m==='aviso')[v,cor]=['CUIDADO','#c08010'];else if(tb>.82)[v,cor]=['SOLTE','#d03c28'];else if(m==='enrosca')[v,cor]=['PUXE','#3a9a30'];
  const pulso=1+(m==='nada'?0:Math.sin(t*12)*.05),vx=W-58,vy=H-50;c.save();c.translate(vx,vy);c.scale(pulso,pulso);c.fillStyle=cor;c.beginPath();c.arc(0,0,36,0,7);c.fill();c.strokeStyle='#fff3c4';c.lineWidth=3;c.stroke();
  if(g.hold){c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=5;c.beginPath();c.arc(0,0,29,0,7);c.stroke()}c.fillStyle='#fff';c.font=`800 ${v.length>5?11:14}px "Serra","Fira",sans-serif`;c.textBaseline='middle';c.fillText(v,0,1);c.textBaseline='alphabetic';c.restore();
  if(g.msg&&g.msg[2]>0){g.msg[2]-=1/60;c.font='700 17px "Serra","Fira",sans-serif';c.textAlign='center';c.lineWidth=4;c.strokeStyle='rgba(20,10,4,.85)';c.strokeText(g.msg[0],W/2,g.sup+30);c.fillStyle=g.msg[1];c.fillText(g.msg[0],W/2,g.sup+30)}}

/* ---------- a briga, com mais jeitos de o peixe lutar ---------- */
const INVESTE127=new Set(['tucunare','cachorra','anchova','bonito','cavala','xareu','olho_de_boi','truta','truta_arco','truta_pico','robalo','dourado','tabarana','agulhao','traira','piapara','pampo']);
const SACODE127=new Set(['traira','piranha','dourado','tucunare','cachorra','pacu','carpa','garoupa','badejo','surubim','pintado','bagre','piau','jacunda','robalo','pescada','tabarana','xareu']);
function proximo127(g){const J=g.J,op=[['corre',1]];if(J.salta&&g.dist>12)op.push(['salto',.75]);if(INVESTE127.has(g.p)&&g.dist>26)op.push(['avanca',.55]);if(SACODE127.has(g.p))op.push(['cabecada',.55]);if((J.fundo||g.p==='traira'||g.p==='carpa')&&g.dist>18&&!g.enroscou)op.push(['enrosca',.6]);
  let s=op.reduce((a,b)=>a+b[1],0)*Math.random();for(const[k,w]of op){s-=w;if(s<=0)return k}return'corre'}
loop29=function(now){const g=G29;if(!g)return;const dt=Math.min(.05,(now-g.last)/1000);g.last=now;g.t+=dt;const J=g.J,H=g.hold,dif=FISHD[g.p].dif||1;
  g.mt+=dt;const volta=espera=>{g.mode='nada';g.mt=0;g.next=(espera+Math.random()*2)/J.agil};
  if(g.mode==='nada'){g.next-=dt;if(g.fol<=0){g.mode='cansado';g.mt=0;msg29('Cansou! Recolha rápido!','#8ef08a',3);vib(30)}
    else if(g.next<=0){const k=g.forcar||proximo127(g);g.forcar=null;
      if(k==='salto'){g.mode='salto';g.mt=0;g.salto={dur:1.05,errou:false};msg29('Pulou! Solte a linha!','#ffd75a',1.1);vib([20,20,20])}
      else{g.mode='aviso';g.mt=0;g.prox=k;msg29(k==='avanca'?'Vai vir pra cima...':k==='cabecada'?'Vai sacudir...':k==='enrosca'?'Vai se esconder...':'Vai puxar...','#f0c070',.6)}}}
  else if(g.mode==='aviso'&&g.mt>.5){const k=g.prox||'corre';g.mode=k;g.mt=0;
    if(k==='corre'){g.dur=(.8+Math.random()*1.4)*(J.fundo?1.4:1)*(J.lend?1.3:1);msg29('Ele está correndo! Solte!','#ff8a6a',g.dur);try{somAgua(1)}catch(e){}}
    else if(k==='avanca'){g.dur=1.3+Math.random()*.6;msg29('Investiu! Recolha, senão afrouxa!','#ffb040',g.dur)}
    else if(k==='cabecada'){g.dur=1.1+Math.random()*.7;msg29('Cabeçada! Solte!','#ff8a6a',g.dur)}
    else{g.dur=4.5;g.solta=0;g.enroscou=1;msg29('Enroscou! Puxe no verde!','#ffd75a',2)}vib([40,30,40])}
  else if((g.mode==='corre'||g.mode==='avanca'||g.mode==='cabecada')&&g.mt>g.dur)volta(1.2);
  else if(g.mode==='enrosca'){if(H&&g.ten>=25&&g.ten<=88)g.solta+=dt;else g.solta=Math.max(0,g.solta-dt*.4);
    if(g.solta>=1.1){g.fol-=20;msg29('Soltou! Muito bem!','#8ef08a',1.2);respingo127(g,g.fx,g.sup||60,8);volta(1.4)}
    else if(g.mt>g.dur){g.dist=Math.min(100,g.dist+16);msg29('Ele puxou mais linha!','#f0a070',1.4);volta(1)}}
  else if(g.mode==='salto'){if(H&&g.mt>.25&&g.mt<.95)g.salto.errou=true;if(g.mt>g.salto.dur){try{somAgua(1)}catch(e){}
      if(g.salto.errou){g.ten+=40*g.mul;msg29('Segurou no salto! A linha quase foi.','#ff8a6a',1.3);vib(80)}else{g.fol-=18;msg29('Boa! O peixe gastou fôlego.','#8ef08a',1.2)}volta(1.4)}}
  else if(g.mode==='cansado'&&g.mt>3.4){g.fol=g.fol0*.32;msg29('Recuperou o fôlego!','#f0c070',1);g.mode='nada';g.next=1.2}
  /* linha */
  const m=g.mode,corre=m==='corre',cans=m==='cansado',salto=m==='salto',av=m==='avanca',cab=m==='cabecada',enr=m==='enrosca';
  if(H){g.tick+=dt;if(g.tick>.08){g.tick=0;somReel29(g.ten)}
    if(corre){g.dist-=1*dt;g.ten+=58*J.forca*g.mul*dt}else if(salto){g.dist-=3*dt;g.ten+=12*g.mul*dt}
    else if(cab){g.dist-=2*dt;g.ten+=(30+38*Math.max(0,Math.sin(g.t*17)))*J.forca*g.mul*dt}
    else if(av){g.dist-=15*dt;g.ten+=(g.ten<55?34:6)*g.mul*dt}
    else if(enr)g.ten+=(g.ten<60?44:12)*g.mul*dt;
    else{g.dist-=(cans?26:13+g.a*3)*dt*(1-g.ten/260);g.ten+=(cans?7:20*J.forca)*g.mul*dt}}
  else{g.ten-=(corre?30:av?70:cab?52:42)*dt;if(corre)g.dist+=13*J.forca*dt;else if(!cans&&!av&&!enr)g.dist+=1.6*dt*J.forca}
  g.ten=Math.max(0,g.ten);g.dist=Math.min(100,g.dist);g.maxTen=Math.max(g.maxTen,g.ten);
  const zona=g.ten>=35&&g.ten<=85;g.fol-=dt*(zona?14:g.ten>85?8:2)/(.6+dif*.45)+(corre?3*dt:0);
  if(g.ten<7&&!cans&&!salto&&!cab&&!enr){g.slack+=dt*(av?1.3:1);if(g.slack>.9&&g.slack-dt<=.9)msg29('Linha frouxa! Recolha!','#ffd75a',1)}else g.slack=Math.max(0,g.slack-dt*2);if(g.slack>1)g.frouxo=true;
  if(g.ten>88&&Math.random()<dt*6){vib(15);la152('linha',{rate:1+(g.ten-88)/40})}
  if(g.ten>=100){fim29(false,'A linha arrebentou! Faltou dar linha quando ele puxou.');return}
  if(g.slack>2.5){fim29(false,'A linha ficou frouxa e o peixe cuspiu o anzol.');return}
  if(g.dist<=0){window.T29=g.t;fim29(true);return}
  desenha29(now,dt);requestAnimationFrame(loop29)};

/* ---------- o cartão da captura ---------- */
{const st=document.createElement('style');st.textContent=`#mPeixe127{z-index:70;touch-action:manipulation}#mPeixe127 .x49{display:none!important}#mPeixe127 .c127{width:min(92vw,520px);max-height:94vh;overflow:auto;border-radius:18px;border:3px solid #1e1008;box-shadow:0 0 0 2px #c8a060,0 12px 34px rgba(0,0,0,.65);
background:linear-gradient(#4a2c18,#2a180c);color:#fff1d6;text-align:center;padding:8px 14px 12px;animation:sobe127 .35s cubic-bezier(.2,1.5,.4,1)}
@keyframes sobe127{from{transform:scale(.6) translateY(40px);opacity:0}to{transform:none;opacity:1}}
#mPeixe127 canvas{width:100%;height:min(40vh,170px);display:block;border-radius:12px}#mPeixe127 h2{margin:6px 0 2px;font:800 21px "Serra","Fira",sans-serif}
#mPeixe127 .d127{font:700 15px "Fira",sans-serif;color:#ffe09a}#mPeixe127 .s127{display:inline-block;margin:5px 3px 0;padding:3px 10px;border-radius:20px;font:800 12px "Fira",sans-serif;background:#d8452e;color:#fff}
#mPeixe127 button{margin-top:9px;padding:9px 34px;border-radius:30px;border:2px solid #fff3c4;background:#3a8a30;color:#fff;font:800 16px "Serra","Fira",sans-serif}`;document.head.appendChild(st)}
document.body.insertAdjacentHTML('beforeend','<div class="modal hide" id="mPeixe127"><div class="c127"><canvas width="520" height="190"></canvas><h2></h2><div class="d127"></div><div class="selos127"></div><button type="button">Guardar</button></div></div>');
let CARTAO127=null;
function medir127(p,o){const[,,,,,,a,b]=pv127(p),k=Math.min(1,Math.pow(Math.random(),1.7)*(o.perfeita?1.25:1)+(o.prof||0)*.07),cm=Math.round(a+(b-a)*k);return{cm,k,kg:Math.max(.02,Math.round(cm*cm*cm*.000013*100)/100)}}
function cartao127(p,o,med,novo,recorde){const m=$('mPeixe127');m.querySelector('h2').textContent=FISHD[p].nome;
  m.querySelector('.d127').textContent=`${med.cm} cm · ${localStorage.getItem('or_lang')==='en'?med.kg.toFixed(2):med.kg.toFixed(2).replace('.',',')} kg · ${'★'.repeat(1+Math.round(med.k*4))}`;
  m.querySelector('.selos127').innerHTML=[novo?'PEIXE NOVO':'',recorde?'NOVO RECORDE':'',o.perfeita?'PESCA PERFEITA':''].filter(Boolean).map(x=>`<span class="s127">${x}</span>`).join('');
  abrir('mPeixe127');const cv=m.querySelector('canvas'),c=cv.getContext('2d'),t0=performance.now();CARTAO127={p,t0};
  const q=now=>{if(!CARTAO127||CARTAO127.t0!==t0||m.classList.contains('hide'))return;const t=(now-t0)/1000,e=Math.min(1,t/.7),W=520,H=190;
    const gr=c.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#8ad0f0');gr.addColorStop(.72,'#e8f6fa');gr.addColorStop(.73,'#3a98a8');gr.addColorStop(1,'#14586a');c.fillStyle=gr;c.fillRect(0,0,W,H);
    c.save();c.translate(W/2,86);c.rotate(t*.25);c.fillStyle='rgba(255,230,120,.32)';for(let i=0;i<12;i++){c.rotate(Math.PI/6);c.beginPath();c.moveTo(0,0);c.lineTo(360,-34);c.lineTo(360,34);c.fill()}c.restore();
    const y=88+Math.pow(1-e,2)*150-Math.sin(e*Math.PI)*34+(e>=1?Math.sin(t*3)*4:0),L=Math.min(330,190+med.k*150);
    c.save();c.translate(W/2,y);c.rotate((1-e)*-.7+Math.sin(t*5)*.03);peixe127(c,p,L,t*(e<1?18:7),e<1?1.3:.6,false);c.restore();
    c.fillStyle='rgba(230,248,255,.9)';for(let i=0;i<26;i++){const u=t*1.25-.04-(i%5)*.03;if(u<0||u>1)continue;const vx=((i*37)%23-11)*17,vy=-150-(i%7)*24;c.beginPath();c.arc(W/2+vx*u,142+vy*u+300*u*u,2.4+(i%3),0,7);c.fill()}
    for(let i=0;i<7;i++){const a=(t*1.3+i*.37)%1,x=(i*83+40)%W,yy=20+(i*47)%100,r=Math.sin(a*Math.PI)*6;c.fillStyle='#fffbe0';c.fillRect(x-r,yy-1,r*2,2);c.fillRect(x-1,yy-r,2,r*2)}
    requestAnimationFrame(q)};requestAnimationFrame(q)}
$('mPeixe127').querySelector('button').addEventListener('click',()=>{if(!CARTAO127||performance.now()-CARTAO127.t0<500)return;CARTAO127=null;fechar('mPeixe127')});
{const _gp=ganha29;ganha29=function(p,o){o=o||{};const antes=S.inv.reduce((a,s)=>a+(s&&s.id===p?s.q:0),0),novo=!conhece29(p);_gp.apply(this,arguments);
  try{const depois=S.inv.reduce((a,s)=>a+(s&&s.id===p?s.q:0),0);if(depois<=antes||o.miudo)return;const med=medir127(p,o),r=diario().peixe[p];const rec=!!(r&&r.cm&&med.cm>r.cm);if(r)r.cm=Math.max(r.cm||0,med.cm);
    setTimeout(()=>cartao127(p,o,med,novo,rec),260)}catch(e){avisoFalha&&avisoFalha('cartao127: '+e.message)}}}
if(window.I18N&&I18N.en)Object.assign(I18N.en,{'PUXE':'REEL','PUXE!':'REEL!','SOLTE':'LET GO','CUIDADO':'CAREFUL','TENSÃO':'TENSION','fôlego':'stamina','Guardar':'Keep','PEIXE NOVO':'NEW FISH','NOVO RECORDE':'NEW RECORD','PESCA PERFEITA':'PERFECT CATCH',
  'Vai vir pra cima...':"It's about to charge...",'Vai sacudir...':"It's about to shake...",'Vai se esconder...':"It's about to hide...",'Investiu! Recolha, senão afrouxa!':'It charged! Reel or the line goes slack!','Cabeçada! Solte!':'Head shake! Let go!','Enroscou! Puxe no verde!':'Snagged! Pull in the green!','Soltou! Muito bem!':'Free! Well done!','Ele puxou mais linha!':'It took more line!'});
window._p127=()=>({especie:p=>{const g=G29;g.p=p;g.J=jeito29(p);g.fol=g.fol0=g.J.folego;g.dist=60;g.ten=20},passo:t=>loop29(t),G:()=>G29,FISHD,PX127,peixe127,forcar:k=>{if(G29){G29.forcar=k;G29.mode='nada';G29.next=0}},ganha:(p,o)=>ganha29(p,o)});
