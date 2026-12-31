function TC72(s){return typeof T==="function"&&typeof s==="string"?T(s):s}
/* ================= MAPA MODERNO (72) =================
   Só o desenho do Mapa mudou. Os dados (REG32, LIG32, SAIDAS32, info32, infoAqui32) e os cliques continuam os mesmos.
   Região: cartões com ícone, caminhos de terra, legenda e o ponto vermelho de "você".
   Aqui: terreno com luz e sombra, prédios com nome, saídas em destaque, bússola e legenda. */
function rr72(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.lineTo(x+w-r,y);g.quadraticCurveTo(x+w,y,x+w,y+r);g.lineTo(x+w,y+h-r);g.quadraticCurveTo(x+w,y+h,x+w-r,y+h);g.lineTo(x+r,y+h);g.quadraticCurveTo(x,y+h,x,y+h-r);g.lineTo(x,y+r);g.quadraticCurveTo(x,y,x+r,y);g.closePath()}
const ICO72={sitio:'🏡',vila:'🏘️',mata:'🌲',mina:'⛏️',serra:'⛰️',caverna:'🕳️',praia:'🏖️'};
/* posições pensadas pra não se sobrepor (os lugares extras vêm de outros módulos com posições antigas) */
const POS72={sitio:[.12,.46],vila:[.40,.46],mata:[.12,.75],mina:[.33,.61],praia:[.42,.80],brejo:[.74,.92],
  trilha:[.44,.14],alto:[.82,.14],galeria:[.62,.32],serra:[.56,.64],caverna:[.80,.46]};
/* a faixa de área do jogo (#area56) não deve aparecer por cima do mapa */
{const _am=abrirMapa32;abrirMapa32=function(){const e=document.getElementById('area56');if(e)e.classList.add('hide');return _am.apply(this,arguments)}}

pintaRegiao32=function(cv,g,W,H){const t=performance.now();
  /* fundo: campo com luz vinda do alto e um leve relevo */
  const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#3d5c33');bg.addColorStop(1,'#26381f');g.fillStyle=bg;g.fillRect(0,0,W,H);
  g.fillStyle='rgba(255,255,255,.035)';for(let i=0;i<160;i++){g.beginPath();g.arc((i*131)%W,(i*71)%H,1+(i%3),0,7);g.fill()}
  g.strokeStyle='rgba(255,255,255,.05)';g.lineWidth=2;for(let r=1;r<=4;r++){g.beginPath();g.ellipse(W*.5,H*.5,W*.14*r,H*.16*r,0,0,7);g.stroke()}
  /* rio no sul, com brilho */
  const rv=g.createLinearGradient(0,H*.88,0,H);rv.addColorStop(0,'#3f7ab5');rv.addColorStop(1,'#2a5a8c');g.fillStyle=rv;g.beginPath();g.moveTo(0,H*.92);
  for(let x=0;x<=W;x+=12)g.lineTo(x,H*.92+Math.sin(x*.04+t/900)*3);g.lineTo(W,H);g.lineTo(0,H);g.fill();
  const P=k=>{const p=POS72[k]||[REG32[k].x,REG32[k].y];return[p[0]*W,p[1]*H]},aqui=regiaoAtual32();
  /* caminhos: estrada de terra (trilhas são tracejadas) */
  g.lineCap='round';g.lineJoin='round';
  for(const[a,b]of LIG32){const[x1,y1]=P(a),[x2,y2]=P(b),sub=REG32[b].sub,mx=(x1+x2)/2,my=(y1+y2)/2-18;
    g.beginPath();g.moveTo(x1,y1);g.quadraticCurveTo(mx,my,x2,y2);
    if(sub){g.strokeStyle='rgba(20,12,4,.55)';g.lineWidth=5;g.setLineDash([]);g.stroke();g.strokeStyle='#e9d49a';g.lineWidth=2.5;g.setLineDash([6,6]);g.stroke()}
    else{g.strokeStyle='rgba(20,12,4,.55)';g.lineWidth=12;g.setLineDash([]);g.stroke();g.strokeStyle='#c9a46a';g.lineWidth=8;g.stroke();g.strokeStyle='#e9d49a';g.lineWidth=1.5;g.setLineDash([8,8]);g.stroke()}
    g.setLineDash([])}
  MP32.hit=[];g.font='700 13px Fira,sans-serif';
  for(const k in REG32){const r=REG32[k],[x,y]=P(k),sub=!!r.sub,h=sub?34:42,w=g.measureText(TC72(r.nome)).width+(sub?46:54),sel=MP32.sel===k,cur=k===aqui;
    g.font=`700 ${sub?11:13}px Fira,sans-serif`;const ww=g.measureText(TC72(r.nome)).width+(sub?46:54),X=x-ww/2,Y=y-h/2;
    /* sombra do cartão */
    g.fillStyle='rgba(0,0,0,.35)';rr72(g,X+2,Y+4,ww,h,12);g.fill();
    /* cartão */
    const cg=g.createLinearGradient(0,Y,0,Y+h);cg.addColorStop(0,r.cor);cg.addColorStop(1,'rgba(20,14,8,.85)');g.fillStyle=cg;rr72(g,X,Y,ww,h,12);g.fill();
    g.lineWidth=sel?3.5:(cur?3:1.5);g.strokeStyle=sel?'#fff4c8':cur?'#f6c65a':'rgba(255,240,210,.55)';g.stroke();
    /* ícone e nome */
    g.font=`${sub?13:16}px sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(ICO72[k]||'📍',X+(sub?22:24),y+1);
    g.font=`700 ${sub?11:13}px Fira,sans-serif`;g.textAlign='left';g.lineWidth=3;g.strokeStyle='rgba(20,12,4,.8)';g.strokeText(TC72(r.nome),X+40,y+1);g.fillStyle='#fff6e0';g.fillText(TC72(r.nome),X+40,y+1);g.textBaseline='alphabetic';
    if(k==='caverna'&&!contar('lanterna')){g.font='12px sans-serif';g.textAlign='center';g.fillText('🔒',X+ww-9,Y+10)}
    /* o ponto de "você" */
    if(cur){const b=Math.sin(t/250)*3,px=x,py=Y-16+b;g.fillStyle='#c83a2a';g.beginPath();g.arc(px,py,8,0,7);g.fill();g.beginPath();g.moveTo(px-6,py+4);g.lineTo(px,py+14);g.lineTo(px+6,py+4);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(px,py,3,0,7);g.fill()}
    MP32.hit.push([k,x,y,ww*.5+6]);
  }
  /* legenda */
  const lx=8,ly=H-30;g.fillStyle='rgba(15,22,12,.78)';rr72(g,lx,ly,250,24,8);g.fill();g.font='600 11px Fira,sans-serif';g.textAlign='left';g.textBaseline='middle';
  g.strokeStyle='#c9a46a';g.lineWidth=6;g.beginPath();g.moveTo(lx+10,ly+12);g.lineTo(lx+32,ly+12);g.stroke();g.fillStyle='#fff6e0';g.fillText(TC72('Estrada'),lx+38,ly+12);
  g.strokeStyle='#e9d49a';g.lineWidth=2;g.setLineDash([4,4]);g.beginPath();g.moveTo(lx+100,ly+12);g.lineTo(lx+122,ly+12);g.stroke();g.setLineDash([]);g.fillStyle='#fff6e0';g.fillText(TC72('Trilha'),lx+128,ly+12);
  g.fillStyle='#c83a2a';g.beginPath();g.arc(lx+184,ly+12,4.5,0,7);g.fill();g.fillStyle='#fff6e0';g.fillText(TC72('Você'),lx+194,ly+12);
  g.textAlign='left';g.fillStyle='rgba(255,246,224,.85)';g.font='11px Fira,sans-serif';g.fillText(TC72('Toque num lugar para ver como chegar'),10,12);g.textBaseline='alphabetic';
};

pintaAqui32=function(cv,g,W,H){const M=MAP.interior?null:MAP;
  if(!M||M.mina){g.fillStyle='#2a2a2e';g.fillRect(0,0,W,H);g.fillStyle='#fff1d6';g.font='600 15px Fira,sans-serif';g.textAlign='center';g.fillText(M&&M.mina?'Lá embaixo o mapa é você que faz. Procure a escada!':'Aqui dentro não precisa de mapa :)',W/2,H/2);return}
  const MWx=M.W||(M===S?S.W:M===VILA?VLW:MW),MHx=M.H||(M===S?S.H:M===VILA?VLH:MH),k=Math.min((W-16)/MWx,(H-16)/MHx),ox=(W-MWx*k)/2,oy=(H-MHx*k)/2,t=performance.now();
  g.fillStyle='#1d2a17';g.fillRect(0,0,W,H);
  /* terreno: cores com um tom alternado pra dar textura */
  for(let y=0;y<MHx;y++)for(let x=0;x<MWx;x++){const i=idx(x,y),c=M.g[i],o=M.o[i];let col=corTile32(c,o);if((x+y)%2&&(c==='g'||c==='h'))col=c==='g'?'#63923f':'#477636';
    g.fillStyle=col;g.fillRect(ox+x*k,oy+y*k,Math.ceil(k),Math.ceil(k));
    if((c==='w'||c==='q')&&k>=3){const s=Math.sin(t/600+x*.8+y*.5);g.fillStyle=cA('rgba(255,255,255,',.08+.06*s);g.fillRect(ox+x*k+k*.2,oy+y*k+k*.45,k*.6,Math.max(1,k*.12))}}
  /* prédios: telhado com borda e nome */
  const blds=(M===S?BUILD:M.build)||[];MP32.hit=[];
  for(const b of blds){if(!b.w||b.id.startsWith('placa'))continue;const nm=TC72(NOME32[b.id]||(b.nome)||''),bx=ox+b.x*k,by=oy+b.y*k,bw=b.w*k,bh=b.h*k;
    g.fillStyle='rgba(0,0,0,.3)';g.fillRect(bx+1.5,by+2,bw,bh);
    g.fillStyle='#9a4f2c';g.fillRect(bx,by,bw,bh);g.fillStyle='#b8663a';g.fillRect(bx,by,bw,Math.max(1.5,bh*.35));g.strokeStyle='#3a1e0c';g.lineWidth=1;g.strokeRect(bx+.5,by+.5,bw-1,bh-1);
    if(nm&&b.w>=2){g.font=`700 ${Math.max(9,Math.min(12,k*1.1))}px Fira,sans-serif`;g.textAlign='center';g.lineWidth=3;g.strokeStyle='rgba(15,8,4,.9)';const cx=bx+bw/2,cy=by-4;g.strokeText(nm,cx,cy);g.fillStyle='#fff6e0';g.fillText(nm,cx,cy)}}
  /* saídas: pílula dourada com a seta e o destino */
  for(const e of SAIDAS32()){if(e.m!==M)continue;const cx=ox+(e.x+.5)*k,cy=oy+(e.y+.5)*k,pulse=1+.12*Math.sin(t/400);
    g.fillStyle='rgba(246,198,90,.25)';g.beginPath();g.arc(cx,cy,Math.max(7,k*1.2)*pulse,0,7);g.fill();
    g.fillStyle='#f6c65a';g.beginPath();g.arc(cx,cy,Math.max(4.5,k*.7),0,7);g.fill();g.strokeStyle='#2a1a06';g.lineWidth=1.5;g.stroke();
    g.font='700 12px Fira,sans-serif';const tx=e.seta+' '+TC72(e.nome),tw=g.measureText(tx).width+14;let lx=cx+(e.dx>0?12:e.dx<0?-12-tw:-tw/2),ly=cy+(e.dy>0?22:e.dy<0?-14:6);
    lx=Math.max(4,Math.min(W-tw-4,lx));ly=Math.max(16,Math.min(H-4,ly));g.fillStyle='rgba(30,18,8,.88)';rr72(g,lx,ly-13,tw,18,6);g.fill();
    g.textAlign='left';g.fillStyle='#ffe08a';g.fillText(tx,lx+7,ly);}
  /* moradores andando em volta (só na vila) */
  try{if(M===VILA)for(const n of NPCS){const st=NST[n.id];if(!st||st.inside||st.fora)continue;g.fillStyle='#fff';g.beginPath();g.arc(ox+st.x/TS*k,oy+st.y/TS*k,Math.max(2,k*.35),0,7);g.fill()}}catch(e){}
  /* você */
  const px=ox+S.px/TS*k,py=oy+(S.py-6)/TS*k,pu=4+2*Math.sin(t/220);
  g.fillStyle='rgba(200,58,42,.3)';g.beginPath();g.arc(px,py,pu*2.4,0,7);g.fill();g.fillStyle='#c83a2a';g.beginPath();g.arc(px,py,Math.max(4,k*.55),0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=2;g.stroke();
  /* bússola */
  g.fillStyle='rgba(15,22,12,.72)';g.beginPath();g.arc(W-24,24,16,0,7);g.fill();g.fillStyle='#f6c65a';g.font='700 12px Fira,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('N',W-24,12);g.fillStyle='#fff6e0';g.fillText('↑',W-24,26);g.textBaseline='alphabetic';
};
