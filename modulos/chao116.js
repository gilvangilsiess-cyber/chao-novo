/* ================= v116 · CHÃO EM BLOCOS =================
   Capim, juncos, florzinhas, enfeites e as sombras do chão eram desenhados um por um a cada quadro (uns 900 desenhos).
   Agora cada pedaço de 8x8 ladrilhos fica pronto numa imagem. Os blocos se renovam em rodízio (~8 vezes por segundo),
   então o capim continua balançando; o bloco onde o jogador pisa se renova mais vezes.
   Tudo é múltiplo inteiro de pixel da cena: não há emenda nem linha entre os blocos. */
let BL116=true;const BT116=8,BP116=BT116*TS*AR,BLOCOS116=new Map(),LIVRES116=[];let BMAPA116=null,BEST116=-1;
function sombrasTile116(o,x,y,X,Y,contact,sunSh){
  if(o==='T'||o==='F'||o==='G'){sunSh.push([SEASON.treeSh,X-4,Y-15,Y+16]);contact.push([X+8,Y+15,8])}
  else if(o==='L'){sunSh.push([SH.lamp,X,Y-16,Y+16]);contact.push([X+8,Y+15,4])}
  else if(o==='R'||ORES[o])contact.push([X+8,Y+13,o==='R'?6:7]);
  else if(o==='B'||o==='P'||o==='b'||o==='k')contact.push([X+8,Y+14,7]);
  else if(o==='W'||o==='A'||o==='Z')contact.push([X+8,Y+14,5]);
  else if(o==='u'||o==='O')contact.push(sombra68(x,y,X,Y));
  else if(o==='C')contact.push([X+8,Y+15,5]);else if(o==='N')contact.push([X+8,Y+15,6]);
  else if(o==='M')contact.push([X+8,Y+14,8]);else if(o==='Q')contact.push([X+8,Y+15,7]);
  else if(o==='U'||o==='H'||o==='I'||o==='f')return;
  else if(SPR_MAQ[o]||OBJ25[o]||o==='8'||o==='9')contact.push([X+8,Y+14,7])}
function sol116(){const on=!MAP.mina&&!S.chuva&&S.min>=400&&S.min<1100,sk=(750-S.min)/330*1.1;
  return{sk,ly:.32+.3*Math.min(1,Math.abs(sk)),sa:on?.22*Math.max(0,Math.min(1,(S.min-400)/60,(1100-S.min)/90)):0}}
/* as sombras do bloco ficam prontas à parte e só se refazem quando algo muda (objeto, hora, estação) */
function pintaSombra116(b,X0,Y0,bw,contG,solG){
    const xc=Math.max(0,X0-4),xd=Math.min(MW-1,X0+BT116+3),yc=Math.max(0,Y0-2),yd=Math.min(MH-1,Y0+BT116+2),{sk,ly,sa}=sol116();
    let sig=S.mapa+','+X0+','+Y0+','+S.min+','+sa+','+S.est+','+(MAP===VILA?GV3:'')+',';for(const c of contG)sig+=c[0]+c[1]*3+c[2]*7+';';sig+=solG.length+',';
    for(let y=yc;y<=yd;y++)for(let x=xc;x<=xd;x++)sig+=(MAP.o[idx(x,y)]||' ');
    if(b.sig===sig)return;b.sig=sig;
    if(!b.s){b.s=document.createElement('canvas');b.s.width=b.s.height=BP116;b.sg=b.s.getContext('2d');b.sg.imageSmoothingEnabled=false}
    const contact=[],sunSh=[],perto=(x,y,m)=>x>X0*TS-m&&x<X0*TS+bw+m&&y>Y0*TS-m&&y<Y0*TS+bw+m,ctx=b.sg;
    ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.clearRect(0,0,BP116,BP116);ctx.setTransform(AR,0,0,AR,-cxi,-cyi);b.temS=false;
    for(let y=yc;y<=yd;y++)for(let x=xc;x<=xd;x++){const o=MAP.o[idx(x,y)];if(o)sombrasTile116(o,x,y,x*TS,y*TS,contact,sunSh)}
    {let n=0;for(const c of contact)if(perto(c[0],c[1],c[2]+2))contact[n++]=c;contact.length=n}
    for(const c of contG)if(perto(c[0],c[1],c[2]+2))contact.push(c);b.temS=contact.length>0;for(const s of solG)sunSh.push(s);
    for(const c of contact){const q=sombraPe(c[2]);ctx.drawImage(q,c[0]-q.width/(2*AR),c[1]-q.height/(2*AR),q.width/AR,q.height/AR)}
    if(sa>0){ctx.globalAlpha=sa;for(const[sp,dx,dy,bs]of sunSh){if(!sp)continue;const w=sp.width/AR,h=sp.height/AR,t=dy-bs,x1=dx+sk*t,x2=dx+sk*(t+h),y1=bs+ly*t,y2=bs+ly*(t+h);
        if(Math.max(x1,x2)+w<X0*TS||Math.min(x1,x2)>X0*TS+bw||Math.max(y1,y2)<Y0*TS||Math.min(y1,y2)>Y0*TS+bw)continue;
        ctx.setTransform(AR,0,AR*sk,AR*ly,-cxi,AR*bs-cyi);ctx.drawImage(sp,dx,t,w,h);b.temS=true}
      ctx.globalAlpha=1}
    if(MAP===VILA&&S.est<3&&typeof D3!=='undefined')for(const d of D3){if(d.t!=='tufo'||d.x>=X0*TS+bw||d.y>=Y0*TS+bw)continue;const im=ART['v3_tufo'+S.est+'_'+d.k];if(!im||!fixo145(d,im))continue;const w=im.width/AR,h=im.height/AR;if(d.x+w<=X0*TS||d.y+h<=Y0*TS)continue;ctx.setTransform(AR,0,0,AR,-cxi,-cyi);ctx.drawImage(im,d.x,d.y,w,h);b.temS=true}
}
/* flor de chão da vila que não encosta em água: fica pronta no bloco (antes eram ~100 desenhos por quadro) */
function fixo145(d,im){if(d.f145===undefined){const G=MAP.g;let a=false;for(let ty=Math.floor(d.y/16);ty<=Math.floor((d.y+im.height/AR)/16);ty++)for(let tx=Math.floor(d.x/16);tx<=Math.floor((d.x+im.width/AR)/16);tx++){const g=G[idx(tx,ty)];if(g==='w'||g==='q'||g==='n')a=true}for(const c of D3)if(c.t==='campo'&&d.x<c.x1+2&&d.x+20>c.x0&&d.y<c.y1+2&&d.y+20>c.y0)a=true;d.f145=!a}return d.f145}
function pintaBloco116(b,now,contG,solG){const e=S.est,X0=b.x*BT116,Y0=b.y*BT116,c0=ctx,ix=cxi,iy=cyi,bw=BT116*TS;
  ctx=b.g;cxi=X0*TS*AR;cyi=Y0*TS*AR;
  try{ctx.nd=0;ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.clearRect(0,0,BP116,BP116);ctx.setTransform(AR,0,0,AR,-cxi,-cyi);
    const xa=Math.max(0,X0-1),xb=Math.min(MW-1,X0+BT116),ya=Math.max(0,Y0-1),yb=Math.min(MH-1,Y0+BT116+1);
    for(let y=ya;y<=yb;y++)for(let x=xa;x<=xb;x++)capimTile116(x,y,x*TS,y*TS,e,now);
    pintaSombra116(b,X0,Y0,bw,contG,solG);ctx.setTransform(1,0,0,1,0,0);if(b.temS)ctx.drawImage(b.s,0,0);b.vazio=ctx.nd===0;
  }finally{ctx=c0;cxi=ix;cyi=iy;b.t=now}}
function blocos116(now,contG,solG){
  if(BMAPA116!==MAP||BEST116!==S.est){for(const b of BLOCOS116.values())LIVRES116.push(b);BLOCOS116.clear();BMAPA116=MAP;BEST116=S.est}
  const x0=Math.max(0,Math.floor(cxi/BP116)),y0=Math.max(0,Math.floor(cyi/BP116)),x1=Math.min(Math.ceil(MW/BT116)-1,Math.floor((cxi+SW)/BP116)),y1=Math.min(Math.ceil(MH/BT116)-1,Math.floor((cyi+SHh)/BP116));
  const px=S.px/TS/BT116,py=S.py/TS/BT116,m=1/BT116,vis=[],velhos=[];
  const pega=(x,y)=>{const k=x+y*1000;let b=BLOCOS116.get(k);
    if(!b){b=LIVRES116.pop();if(!b&&BLOCOS116.size>=(x1-x0+1)*(y1-y0+1)+8){let ve=null;for(const[kk,c]of BLOCOS116)if((c.x<x0||c.x>x1||c.y<y0||c.y>y1)&&(!ve||c.t<ve[1].t))ve=[kk,c];if(ve){BLOCOS116.delete(ve[0]);b=ve[1]}}
      if(!b){const c=document.createElement('canvas');c.width=c.height=BP116;b={c,g:rastreia145(c.getContext('2d'),()=>BP116,()=>BP116)};b.g.imageSmoothingEnabled=false}
      b.x=x;b.y=y;b.t=-1e9;b.sig='';BLOCOS116.set(k,b)}
    return b};
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const b=pega(x,y);vis.push(b);const id=Math.abs(now-b.t),pisa=px>x-m&&px<x+1+m&&py>y-m&&py<y+1+m;
    if(id>400||pisa&&id>45&&(P.moving||P.pisou116))pintaBloco116(b,now,contG,solG);else if(id>110)velhos.push(b)}
  P.pisou116=P.moving;
  /* v145: o próximo pedaço de chão fica pronto antes de entrar na tela, um por quadro (antes a fileira inteira era feita no quadro em que aparecia: um tranco) */
  if(P.moving){const M=112,a0=Math.max(0,Math.floor((cxi-M)/BP116)),b0=Math.max(0,Math.floor((cyi-M)/BP116)),a1=Math.min(Math.ceil(MW/BT116)-1,Math.floor((cxi+SW+M)/BP116)),b1=Math.min(Math.ceil(MH/BT116)-1,Math.floor((cyi+SHh+M)/BP116));
    adiante:for(let y=b0;y<=b1;y++)for(let x=a0;x<=a1;x++){if(x>=x0&&x<=x1&&y>=y0&&y<=y1)continue;const c=BLOCOS116.get(x+y*1000);if(c&&now-c.t<2000)continue;pintaBloco116(pega(x,y),now,contG,solG);break adiante}}
  velhos.sort((a,b)=>a.t-b.t);const n=Math.max(1,Math.ceil(vis.length/9));for(let i=0;i<n&&i<velhos.length;i++)pintaBloco116(velhos[i],now,contG,solG);
  ctx.setTransform(1,0,0,1,0,0);for(const b of vis)if(!b.vazio)ctx.drawImage(b.c,b.x*BP116-cxi,b.y*BP116-cyi);ctx.setTransform(AR,0,0,AR,-cxi,-cyi)}
