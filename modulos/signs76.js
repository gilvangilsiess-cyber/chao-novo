/* ================= PLACAS COM NOME NOS PRÉDIOS (76) =================
   Cada casa, loja, gruta ou estabelecimento com nome ganha uma placa de madeira
   em frente, com letra grande e contrastada, para o jogador ler de longe. */
const SIGN76={};
/* nomes que faltavam nas placas (vêm das casas e da figueira já existentes no jogo) */
Object.assign(NOME32,{casa_julia:'Apiário da Júlia',casa_jaco:'Cabana do Seu Jacó',casa_iris:'Base da Íris',casa_jurema:'Casa da Dona Jurema',casa_nonato:'Casa do Seu Nonato',casa_ana:'Estação da Ana',figueira:'Figueira velha',casaA:'Casa amarela',casaG:'Casa verde',casaK:'Casa de pedra',casaV:'Casa azul'});
function signCanvas76(nm0){const nm=(typeof T==="function")?T(nm0):nm0;if(SIGN76[nm])return SIGN76[nm];
  const A=AR,fs=10*A,f=`700 ${fs}px Fira,sans-serif`;const m=document.createElement('canvas').getContext('2d');m.font=f;
  const tw=m.measureText(nm).width,W=Math.ceil(tw+16*A),H=Math.ceil(16*A),c=document.createElement('canvas');c.width=W;c.height=H+8*A;
  const g=c.getContext('2d');g.imageSmoothingEnabled=false;
  /* postes */
  g.fillStyle='#4a2c14';g.fillRect(W*.2,H,2*A*1.5,8*A);g.fillRect(W*.8-3*A,H,2*A*1.5,8*A);
  /* tábua */
  g.fillStyle='#3a2210';g.fillRect(0,0,W,H);g.fillStyle='#8a5e34';g.fillRect(2*A/2,2*A/2,W-2*A,H-2*A);
  g.fillStyle='#a8784a';g.fillRect(2*A/2,2*A/2,W-2*A,2*A/2);g.fillStyle='#6a4424';g.fillRect(2*A/2,H-3*A/2,W-2*A,2*A/2);
  /* letra com contorno escuro */
  g.font=f;g.textAlign='center';g.textBaseline='middle';g.lineWidth=3*A/2;g.strokeStyle='#1e1006';g.strokeText(nm,W/2,H/2+A/2);g.fillStyle='#fff6e0';g.fillText(nm,W/2,H/2+A/2);
  return SIGN76[nm]=c}
function signs76(list,now){
  if(MAP.interior||MAP.mina||!MAP)return;
  /* entrada da Caverna da Cachoeira: placa logo abaixo da queda grande (a entrada é a parte de cima) */
  if(MAP===SERRA){const c=signCanvas76('Caverna da Cachoeira'),w=c.width/AR,h=c.height/AR,X=11.5*TS,Y=12*TS;list.push({b:Y+1,d:()=>ctx.drawImage(c,X-w/2,Y,w,h)})}
  const blds=(MAP===S?BUILD:(MAP.build||[]));
  for(const b of blds){if(!b.w||b.id.startsWith('placa'))continue;
    const nm=NOME32[b.id]||b.nome||(/^casa[A-Z]$/.test(b.id)?'Casa':'');if(!nm)continue;
    const c=signCanvas76(nm),w=c.width/AR,h=c.height/AR,X=(b.x+b.w/2)*TS,Y=(b.y+b.h)*TS+2;
    list.push({b:Y+1,d:()=>ctx.drawImage(c,X-w/2,Y,w,h)})}
}
