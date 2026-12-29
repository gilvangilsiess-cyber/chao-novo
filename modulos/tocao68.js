/* ================= TOCÃO 68: toco grande e pedregulho ocupam 2 quadrinhos =================
   Como nos jogos do gênero, o toco duro (machado de cobre) e o pedregulho (picareta de ferro) agora são peças grandes,
   2 quadrinhos de largura, com desenho caprichado: raízes abertas, anéis do corte, musgo, cogumelo; rocha em blocos
   com luz, rachaduras, musgo no topo e cascalho na base. O quadrinho da direita vira '%', parte sólida da mesma peça. */
SOLIDS.add('%');
const PEDRA68=['#34343e','#4a4a54','#62626c','#7c7c86','#9a9aa2','#bcbcc4'];
const MUSGO68=['#2c5a1e','#3e7626','#56922e','#76ae3c'];
function toco68(W,H,v){return px50(W,H,(set)=>{const cx=W/2,topY=Math.round(H*.3),rx=W*.36,ry=Math.max(3,W*.15),base=H-2;
  const C=CASCA63,h=(x,y)=>hh33(x*5+v*13,y*7+v);
  /* raízes abertas */const raiz=[[-1,.95],[-.55,1.15],[.15,1.05],[.7,1.2],[1,.9]];
  for(const[d,len]of raiz){const ex=cx+d*rx*.95,ln=rx*.4*len;for(let t=0;t<=1;t+=.04){const x=ex+Math.sign(d||1)*t*ln*(Math.abs(d)>.3?1:.2),y=base-5+t*4,w=2.6*(1-t*.6);
    for(let yy=Math.floor(y-w);yy<=y+w*.6;yy++)for(let xx=Math.floor(x-w);xx<=x+w;xx++){const u=(xx-(x-w))/(2*w+.01);set(xx,yy,C[yy<y-w*.4?3:u<.35?2:1])}}}
  /* corpo do toco */for(let y=topY;y<=base-3;y++){const k=(y-topY)/(base-3-topY),w=rx*(1+k*k*.25);
    for(let x=Math.floor(cx-w);x<=Math.ceil(cx+w);x++){const u=(x-(cx-w))/(2*w+.01);let c=u<.12?1:u<.4?3:u<.7?2:u<.88?1:0;
      if((x+v*3)%5===0&&h(x,y)%5)c=Math.max(0,c-1);if(h(x>>1,y>>2)%13===0)c=Math.min(4,c+1);set(x,y,C[c])}}
  /* fenda na casca */for(let y=topY+3;y<base-4;y++)set(Math.round(cx+rx*.35+Math.sin(y*.6+v)*.8),y,C[0]);
  /* tampo cortado com anéis */for(let y=Math.floor(topY-ry);y<=topY+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const dx=(x+.5-cx)/rx,dy=(y+.5-topY)/ry,d=Math.hypot(dx,dy);if(d>1)continue;
    let col;if(d>.86)col=d>.95?C[1]:C[2];else{const anel=Math.floor(d*7+Math.sin(Math.atan2(dy,dx)*3+v)*.35);col=['#e8c088','#a8703c','#dcac6c','#b07a44','#e2b67a','#9c6634','#d4a464'][anel%7];if(d<.12)col='#8a5a32';
      if(dx<-.2&&dy<-.1&&anel%2)col='#ecc48a'}set(x,y,col)}
  /* rachadura radial no tampo */for(let t=.1;t<.85;t+=.08)set(Math.round(cx+t*rx*.7),Math.round(topY+t*ry*.5),'#6a4426');
  /* musgo na borda esquerda e na base */for(let x=Math.floor(cx-rx);x<cx-rx*.2;x++){const y=Math.round(topY+Math.sqrt(Math.max(0,1-((x+.5-cx)/rx)**2))*ry);if(h(x,1)%3)set(x,y,MUSGO68[1+h(x,2)%3]);if(h(x,3)%2)set(x,y+1,MUSGO68[h(x,4)%2])}
  for(let x=Math.floor(cx-rx*.9);x<cx-rx*.1;x++)if(h(x,9)%3===0)set(x,base-3-(h(x,5)%2),MUSGO68[2]);
  /* cogumelos na raiz da direita */if(W>24){const mx=Math.round(cx+rx*.9),my=base-6;set(mx,my+2,'#efe6d0');set(mx,my+1,'#efe6d0');for(let x=-2;x<=2;x++)set(mx+x,my,x===-1?'#f08a5a':'#c8452c');for(let x=-1;x<=1;x++)set(mx+x,my-1,'#c8452c');set(mx,my-1,'#ffffff');
    set(mx+3,my+2,'#efe6d0');set(mx+2,my+1,'#c8452c');set(mx+3,my+1,'#c8452c');set(mx+4,my+1,'#a83a24')}
  /* broto */set(Math.round(cx-rx*.6),topY-2,MUSGO68[3]);set(Math.round(cx-rx*.6)+1,topY-3,MUSGO68[2]);set(Math.round(cx-rx*.6),topY-1,MUSGO68[1])})}
function pedreg68(W,H,v){return px50(W,H,(set)=>{const cl=[{cx:W*.5,cy:H*.52,r:H*.42,ex:1.28},{cx:W*.24,cy:H*.66,r:H*.28,ex:1.15},{cx:W*.78,cy:H*.64,r:H*.3,ex:1.1},{cx:W*.58,cy:H*.34,r:H*.24,ex:1.2}];
  const B=copa63(W,H,cl,PEDRA68,null),h=(x,y)=>hh33(x*3+v*11,y*5+v);
  for(let i=0;i<W*H;i++)if(B[i])set(i%W,(i/W)|0,B[i]);
  const dentro=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&B[y*W+x];
  /* rachaduras */const rach=[[W*.42,H*.28,.9,.9],[W*.66,H*.5,-.5,1],[W*.3,H*.55,.6,.8]];
  for(const[x0,y0,dx,dy]of rach){let x=x0,y=y0;for(let k=0;k<H*.32;k++){x+=dx*.6+(h(k,x|0)%3-1)*.35;y+=dy*.6;const X=Math.round(x),Y=Math.round(y);if(!dentro(X,Y))break;set(X,Y,PEDRA68[0]);if(dentro(X+1,Y))set(X+1,Y,PEDRA68[4])}}
  /* musgo no topo */for(let x=0;x<W;x++){let y=0;while(y<H&&!dentro(x,y))y++;if(y>=H||x<W*.25||x>W*.8)continue;const n=1+h(x,0)%3;for(let k=0;k<n;k++)if(dentro(x,y+k))set(x,y+k,MUSGO68[k===0?3:k===1?2:1])}
  /* veio claro (quartzo) */for(let k=0;k<6;k++){const X=Math.round(W*.6+k),Y=Math.round(H*.62+k*.5);if(dentro(X,Y))set(X,Y,'#d8d4cc')}
  /* cascalho dos lados */for(let k=0;k<6;k++){const lado=k%2?1:-1,X=Math.round(W/2+lado*(W*.42+(h(k,1)%3))),Y=H-2-(h(k,2)%4);if(X>=0&&X<W-1&&!dentro(X,Y)){set(X,Y,PEDRA68[3]);set(X+1,Y,PEDRA68[2]);if(k<2)set(X,Y-1,PEDRA68[4])}}})}
const TOCO68={g:[toco68(36,38,1),toco68(36,38,2)],p:[toco68(22,20,3),toco68(22,20,4)]};
const PEDREG68={g:[pedreg68(36,32,1),pedreg68(36,32,2)],p:[pedreg68(22,19,3),pedreg68(22,19,4)]};
function duplo68(x,y){return x+1<MW&&MAP.o[idx(x+1,y)]==='%'}
function desenhaObj68(spr,o,X,Y,x,y){if(o!=='u'&&o!=='O'){D(spr,X,o==='O'?Y-1:Y);return}
  const T=o==='u'?TOCO68:PEDREG68,v=HS(x,y)%2;
  if(duplo68(x,y)){const im=T.g[v],w=im.width/AR,hh=im.height/AR;D(im,X+16-w/2,Y+16-hh)}
  else{const im=T.p[v],w=im.width/AR,hh=im.height/AR;D(im,X+8-w/2,Y+16-hh)}}
function sombra68(x,y,X,Y){return duplo68(x,y)?[X+16,Y+14,15]:[X+8,Y+14,9]}
/* junta cada toco/pedregulho com o quadrinho do lado */
function livre68(j,x,y){if(MAP.o[j]||(MAP.crops&&MAP.crops[j]))return false;const g=MAP.g[j];if(!/[gthpa]/.test(g))return false;if(buildingAt(x,y))return false;const[px,py]=ptile();return !(px===x&&py===y)}
function pareia68(){if(!MAP||!MAP.o||MAP.interior||MAP.mina)return;const O=MAP.o,hp=MAP.hp||S.hp;
  for(let y=1;y<MH-1;y++)for(let x=1;x<MW-1;x++){const i=idx(x,y),o=O[i];
    if(o==='%'){const a=O[idx(x-1,y)];if(a!=='u'&&a!=='O')O[i]='';continue}
    if(o!=='u'&&o!=='O')continue;const r=idx(x+1,y);if(O[r]==='%')continue;
    if(livre68(r,x+1,y)){O[r]='%';continue}
    const l=idx(x-1,y);if(x>1&&livre68(l,x-1,y)&&O[idx(x-2,y)]!=='u'&&O[idx(x-2,y)]!=='O'){O[l]=o;if(hp){hp[l]=hp[i];delete hp[i]}O[i]='%';if(MAP.crops)delete MAP.crops[i]}}}
{let _c68=0,_m68=null;const _d=drawWorld;drawWorld=function(){if((_c68++%30)===0||_m68!==MAP){_m68=MAP;try{pareia68()}catch(e){}}return _d.apply(this,arguments)}}
/* tocar na parte da direita = tocar na peça */
{const _u=usar;usar=function(tx,ty){if(tx>0&&ty>=0&&tx<MW&&ty<MH&&MAP.o&&MAP.o[idx(tx,ty)]==='%')tx--;const r=_u.call(this,tx,ty,...[].slice.call(arguments,2));try{const i=idx(tx+1,ty);if(MAP.o[i]==='%'){const a=MAP.o[idx(tx,ty)];if(a!=='u'&&a!=='O')MAP.o[i]=''}}catch(e){}return r}}
{const _i=intencao;intencao=function(tx,ty){if(tx>0&&ty>=0&&tx<MW&&ty<MH&&MAP.o&&MAP.o[idx(tx,ty)]==='%')tx--;return _i.call(this,tx,ty)}}
