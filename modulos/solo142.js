/* =============== 142: terra arada em canteiros de verdade, cerca encorpada e aviso de regar =============== */
const SOLO142={};
const rnd142=(a,b,c)=>{let h=(a*374761393+b*668265263+(c||0)*2246822519)>>>0;h=((h^(h>>>13))*1274126177)>>>0;return((h^(h>>>16))>>>0)/4294967296};
/* m: vizinhos arados (1 cima, 2 direita, 4 baixo, 8 esquerda); v: variação; molhada */
function solo142(m,v,w){const k=m+'.'+v+'.'+w;if(SOLO142[k])return SOLO142[k];const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');
  const P=w?{fundo:'#3a2216',baixo:'#4a2d1c',meio:'#5c3a23',alto:'#70492c',luz:'#8a5e3a',borda:'#7a5232',contorno:'#2a170e',torrao:'#845838',brilho:'#9ab4d8'}
           :{fundo:'#6e4222',baixo:'#85532c',meio:'#9c6736',alto:'#b47c44',luz:'#d09a5c',borda:'#b8854e',contorno:'#553018',torrao:'#c8945a',brilho:'#e8c088'};
  const n=!!(m&1),l=!!(m&2),s=!!(m&4),o=!!(m&8),px=(x,y,cor)=>{g.fillStyle=cor;g.fillRect(x*2,y*2,2,2)};
  /* distância até a beirada aberta (cantos arredondados) */
  const dist=(x,y)=>{const dn=n?99:y+.5-1,ds=s?99:31-y-.5,dw=o?99:x+.5-1,de=l?99:31-x-.5;let d=Math.min(dn,ds,dw,de);const R=7;
    for(const[a,b]of[[dn,dw],[dn,de],[ds,dw],[ds,de]])if(a<R&&b<R)d=Math.min(d,R-Math.hypot(R-a,R-b));return d};
  for(let y=0;y<32;y++)for(let x=0;x<32;x++){const d=dist(x,y)+(rnd142(x>>1,y>>1,v+m*7)-.5)*1.4;if(d<0)continue;
    if(d<1){px(x,y,P.contorno);continue}
    /* leiras: 4 por quadrado, onduladas e contínuas de um quadrado pro outro */
    const onda=Math.round(Math.sin((x/32)*Math.PI*4+v*2)*.7),f=(((y+onda)%8)+8)%8;
    let cor=[P.baixo,P.alto,P.luz,P.alto,P.meio,P.meio,P.baixo,P.fundo][f];
    const r=rnd142(x,y,v*13+w);
    if(f===2&&r<.3)cor=P.alto;if(f===4&&r<.18)cor=P.alto;if(f>=4&&r>.88)cor=P.fundo;if(f===7&&r<.25)cor=P.baixo;
    if(d<2.6)cor=r<.5?P.borda:P.meio;
    px(x,y,cor)}
  /* torrões e pedrinhas com luz em cima e sombra embaixo */
  for(let i=0;i<7;i++){const x=3+(rnd142(i,m,v*5+1)*25|0),y=3+(rnd142(i,m+31,v*5+2)*25|0);if(dist(x,y)<3)continue;px(x,y,P.torrao);px(x+1,y,P.torrao);px(x,y,P.brilho);px(x,y+1,P.fundo);px(x+1,y+1,P.fundo)}
  if(w)for(let i=0;i<5;i++){const x=3+(rnd142(i,v,91)*25|0),y=3+(rnd142(i,v,92)*25|0);if(dist(x,y)>3){px(x,y,P.brilho)}}
  return SOLO142[k]=c}
const terra142=(x,y)=>x>=0&&y>=0&&x<MW&&y<MH&&MAP.g[idx(x,y)]==='t';
function desenharSolo142(x,y,X,Y){const m=(terra142(x,y-1)?1:0)|(terra142(x+1,y)?2:0)|(terra142(x,y+1)?4:0)|(terra142(x-1,y)?8:0);D(solo142(m,(x*7+y*3)%3,MAP.wet[idx(x,y)]?1:0),X,Y)}
/* ---------- cerca: mourões roliços com topo cortado e duas tábuas ---------- */
{const pinta=(c,fn)=>{const g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);fn((x,y,w,h,cor)=>{g.fillStyle=cor;g.fillRect(x*2,y*2,w*2,h*2)})};
  const E='#3a1f0e',S1='#6a3c1c',M='#94592c',C='#b8773c',L='#dca060',T='#eec488';
  pinta(SPR_MOURAO,R=>{R(2,3,8,33,E);R(3,3,6,32,M);R(3,3,2,32,C);R(4,3,1,32,L);R(7,3,2,32,S1);
    for(const[x,y]of[[5,9],[6,15],[4,22],[6,27],[5,31]])R(x,y,1,3,S1);R(5,12,2,1,E);R(4,25,2,1,E);
    R(3,1,6,1,E);R(2,2,1,4,E);R(9,2,1,4,E);R(3,2,6,4,T);R(4,3,4,2,L);R(5,3,2,2,C);R(3,6,6,1,S1);
    R(1,35,10,1,'rgba(30,20,10,.45)');for(const[x,y,h]of[[1,32,4],[2,33,3],[9,31,5],[10,33,3],[8,34,2]])R(x,y,1,h,'#4f8a2c');R(9,31,1,1,'#8ac850');R(1,32,1,1,'#8ac850')});
  pinta(SPR_TRAVH,R=>{for(const y0 of[1,11]){R(0,y0,34,7,E);R(0,y0+1,34,5,M);R(0,y0+1,34,1,L);R(0,y0+2,34,1,C);R(0,y0+5,34,1,S1);
      for(let x=3;x<32;x+=9){R(x,y0+3,4,1,S1);R(x+5,y0+4,2,1,S1)}R(4,y0+3,2,2,E);R(4,y0+3,1,1,'#c8ccd4');R(29,y0+3,2,2,E);R(29,y0+3,1,1,'#c8ccd4')}
    R(2,8,30,1,'rgba(30,20,10,.3)');R(2,18,30,1,'rgba(30,20,10,.3)')});
  pinta(SPR_TRAVV,R=>{R(1,0,6,36,E);R(2,0,4,36,M);R(2,0,1,36,L);R(3,0,1,36,C);R(5,0,1,36,S1);for(let y=3;y<34;y+=8){R(3,y,1,4,S1);R(4,y+4,1,2,C)}});}
/* ---------- precisa regar: só uma gotinha, sem bolota branca ---------- */
gota49=function(x,y,cor){ctx.save();ctx.translate(x,y+1);ctx.beginPath();ctx.moveTo(0,-3.2);ctx.bezierCurveTo(.6,-1.8,2,-.6,2,.6);ctx.arc(0,.6,2,0,Math.PI);ctx.bezierCurveTo(-2,-.6,-.6,-1.8,0,-3.2);ctx.closePath();
  ctx.globalAlpha=.92;ctx.lineWidth=1;ctx.strokeStyle='#12263a';ctx.stroke();ctx.fillStyle=cor;ctx.fill();ctx.globalAlpha=1;ctx.fillStyle='#e8f6ff';ctx.fillRect(-1.1,-.2,.8,1.2);ctx.restore()};
