/* ================= BARRANCO NOVO (72) =================
   O barranco de 2D (a elevação do terreno) ganha acabamento: borda de grama com tufos, sombra embaixo da borda,
   camadas de terra com cor variada, pedras com brilho, raízes e base escura pra dar a sensação de degrau.
   Mesmo tamanho e mesmo contorno dos sprites antigos; só trocamos as imagens. */
(()=>{const CL72=(v,topo)=>pxa(32,34,(g,p)=>{
  const terra=['#9a6a3a','#8c5e32','#a6764a'],riscos='#5e3a1c';
  /* terra: faixas de cor alternada, com um risco escuro entre elas */
  let y0=topo?8:0;
  for(let y=y0,k=0;y<29;y+=4,k++){p(0,y,32,4,terra[(k+v)%3]);p(0,y+3,32,1,riscos)}
  /* pedras: sombra embaixo, brilho em cima */
  for(const[x,y]of v?[[5,15],[21,23],[13,27]]:[[22,13],[8,22],[16,10]]){ell(p,x,y,3,2,'#6e675f');ell(p,x,y-1,2,1,'#a8a097');p(x-1,y-1,1,1,'#d8d2c8')}
  /* raízes pendendo da borda */
  for(const x of v?[6,19,27]:[3,12,24]){p(x,y0,1,3+((x*3+v)%4),'#4a2e16');p(x,y0+3+((x+v)%4),1,1,'#4a2e16')}
  if(topo){/* borda de grama: topo com luz, tufos e uma sombra nítida embaixo */
    p(0,0,32,7,'#5aa040');p(0,0,32,2,'#7cc254');
    for(let x=0;x<32;x+=2)p(x,7,2,1+((x*5+v*3)%3),'#3e7a2e');
    p(0,6,32,1,'#2e5a22');
    for(let x=(v*3)%5;x<32;x+=7)p(x,2,1,2,'#8ed46a')}
  else{/* parede contínua: escurece o topo, que continua o barranco de cima */
    p(0,0,32,3,'#5c3a1c')}
  /* base: sombra no chão */
  p(0,29,32,2,'#4a2e16');p(0,31,32,3,'#2e1c0e');
});
const novo=[[0,1].map(v=>CL72(v,true)),[0,1].map(v=>CL72(v,false))];
try{for(let v=0;v<2;v++){SPR_CLIFF[v]=novo[0][v];SPR_CLIFF2[v]=novo[1][v]}}catch(e){}})();
