/* ================= PONTE 70: todas as pontes revistas =================
   Cada ponte agora é um retângulo que liga o caminho de uma margem ao caminho da outra, na largura do caminho,
   sem degrau torto e sem buraco de água no meio. Pedaços de "ponte" que não atravessavam água nenhuma
   (caminho correndo na beira do rio) viram caminho de terra. A máscara da água não passa mais por cima das
   tábuas (era ela que deixava a ponte meio transparente, como um reflexo), e toda ponte ganhou corrimão. */
const PONTES70=new Map();
function ajeitaPontes70(M){if(!M||!M.g||M.p70)return;M.p70=1;const M0=MAP;MAP=M;const L=[];
  try{const W=M.W||MW,H=M.H||MH,G=M.g,ok=(x,y)=>x>=0&&y>=0&&x<W&&y<H,gt=(x,y)=>ok(x,y)?G[idx(x,y)]:'#';
    const cam=g=>g==='p'||g==='c'||g==='s'||g==='a',agua=g=>g==='w'||g==='q',visto=new Set();
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i0=idx(x,y);if(G[i0]!=='n'||visto.has(i0))continue;
      const C=[],q=[[x,y]];visto.add(i0);while(q.length){const[a,b]=q.pop();C.push([a,b]);for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const xx=a+dx,yy=b+dy;if(!ok(xx,yy))continue;const j=idx(xx,yy);if(!visto.has(j)&&G[j]==='n'){visto.add(j);q.push([xx,yy])}}}
      if(C.length>14)continue;/* deque, píer e passarela do brejo ficam como estão */
      const inC=new Set(C.map(([a,b])=>a+','+b)),ends=[];
      for(const[a,b]of C)for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const xx=a+dx,yy=b+dy;if(!inC.has(xx+','+yy)&&cam(gt(xx,yy))&&!ends.some(e=>e[0]===xx&&e[1]===yy))ends.push([xx,yy])}
      /* agrupa as pontas: duas pontas perto (até 2 casas) são a mesma margem */
      const grp=[];for(const e of ends){let g=grp.find(G2=>G2.some(f=>Math.max(Math.abs(f[0]-e[0]),Math.abs(f[1]-e[1]))<=2));if(g)g.push(e);else grp.push([e])}
      for(let k=0;k<grp.length;k++)for(let j=k+1;j<grp.length;j++)if(grp[k].some(f=>grp[j].some(e=>Math.max(Math.abs(f[0]-e[0]),Math.abs(f[1]-e[1]))<=2))){grp[k].push(...grp[j]);grp.splice(j,1);j=k}
      const desfaz=()=>{for(const[a,b]of C){const i=idx(a,b);let w=0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]])if(agua(gt(a+dx,b+dy)))w++;G[i]='p'}};
      if(grp.length<2){/* píer: uma ponta só (atracadouro da canoa). Fica, mas sem degrau: vira retângulo */
        let x0=1e9,x1=-1,y0=1e9,y1=-1;for(const[a,b]of C){x0=Math.min(x0,a);x1=Math.max(x1,a);y0=Math.min(y0,b);y1=Math.max(y1,b)}
        if((x1-x0+1)*(y1-y0+1)<=C.length*2+1)for(let r=y0;r<=y1;r++)for(let c=x0;c<=x1;c++){const i=idx(c,r);if(agua(G[i])||G[i]==='n'){G[i]='n';visto.add(i)}}
        L.push({x0,x1,y0,y1,pier:1});continue}
      if(grp.length>2){desfaz();continue}
      const cen=g=>[g.reduce((s,e)=>s+e[0],0)/g.length,g.reduce((s,e)=>s+e[1],0)/g.length];let[A,B]=grp;const ca=cen(A),cb=cen(B),hz=Math.abs(cb[0]-ca[0])>=Math.abs(cb[1]-ca[1]);
      /* atravessa água de verdade? precisa de água dos dois lados do vão */
      const ux=hz?0:1,uy=hz?1:0;let atrav=false;for(const[a,b]of C){let s1=false,s2=false;for(let d=1;d<=3;d++){if(agua(gt(a-ux*d,b-uy*d)))s1=true;if(agua(gt(a+ux*d,b+uy*d)))s2=true}if(s1&&s2){atrav=true;break}}
      if(!atrav){desfaz();continue}
      if(hz){if(ca[0]>cb[0])[A,B]=[B,A];
        let xs=Math.max(...A.map(e=>e[0]))+1,xe=Math.min(...B.map(e=>e[0]))-1;if(xe<xs){const t=xs;xs=xe;xe=t}
        const rows=[...new Set(C.map(c=>c[1]).concat(A.map(e=>e[1])).concat(B.map(e=>e[1])))].sort((a,b)=>a-b);
        let y0=rows[0],y1=rows[rows.length-1];if(y1-y0>1){const conta=r=>C.filter(c=>c[1]===r).length;y0=conta(rows[0])>=conta(rows[rows.length-1])?rows[0]:rows[rows.length-1]-1;y1=y0+1}
        for(let r=y0;r<=y1;r++){while(xs>0&&(agua(gt(xs-1,r))||gt(xs-1,r)==='n'))xs--;while(xe<W-1&&(agua(gt(xe+1,r))||gt(xe+1,r)==='n'))xe++}
        for(const[a,b]of C)if(b<y0||b>y1||a<xs||a>xe)G[idx(a,b)]=agua(gt(a,b-1))||agua(gt(a,b+1))?'w':'p';
        for(let r=y0;r<=y1;r++)for(let c=xs;c<=xe;c++){const i=idx(c,r);G[i]='n';visto.add(i);if(M.o)M.o[i]=''}
        L.push({x0:xs,x1:xe,y0,y1,hz:1})}
      else{if(ca[1]>cb[1])[A,B]=[B,A];
        let ys=Math.max(...A.map(e=>e[1]))+1,ye=Math.min(...B.map(e=>e[1]))-1;if(ye<ys){const t=ys;ys=ye;ye=t}
        const cols=[...new Set(C.map(c=>c[0]).concat(A.map(e=>e[0])).concat(B.map(e=>e[0])))].sort((a,b)=>a-b);
        let x0=cols[0],x1=cols[cols.length-1];if(x1-x0>1){const conta=k=>C.filter(c=>c[0]===k).length;x0=conta(cols[0])>=conta(cols[cols.length-1])?cols[0]:cols[cols.length-1]-1;x1=x0+1}
        for(let k=x0;k<=x1;k++){while(ys>0&&(agua(gt(k,ys-1))||gt(k,ys-1)==='n'))ys--;while(ye<H-1&&(agua(gt(k,ye+1))||gt(k,ye+1)==='n'))ye++}
        for(const[a,b]of C)if(a<x0||a>x1||b<ys||b>ye)G[idx(a,b)]=agua(gt(a-1,b))||agua(gt(a+1,b))?'w':'p';
        for(let r=ys;r<=ye;r++)for(let c=x0;c<=x1;c++){const i=idx(c,r);G[i]='n';visto.add(i);if(M.o)M.o[i]=''}
        L.push({x0,x1,y0:ys,y1:ye,hz:0})}}}
  catch(e){console.error(e)}MAP=M0;PONTES70.set(M,L);if(typeof CH2C!=='undefined')try{CH2C.delete&&CH2C.delete(M)}catch(e){}}
function todasPontes70(){for(const k of ['VILA','MATA','SERRA','LIT','ALTO','TRILHA']){try{const M=eval(k);if(M)ajeitaPontes70(M)}catch(e){}}}
/* serra: o caminho descia a margem e "pisava" no rio várias vezes, com tábuas soltas em degrau.
   O caminho nunca precisou atravessar (a escada lá embaixo fica do mesmo lado), então ele passa a seguir
   a margem leste e o rio corre inteiro, sem tábua nenhuma. */
function serraRio70(){const M=SERRA;if(!M||!M.g||M.r70)return;const M0=MAP;MAP=M;try{const G=M.g,g=(x,y)=>G[idx(x,y)];
  if(g(13,19)!=='n'||g(12,20)!=='n'){MAP=M0;return}M.r70=1;
  for(let y=17;y<=23;y++)for(let x=8;x<=18;x++){const c=g(x,y);if(c==='n'||c==='w'||c==='p')G[idx(x,y)]='g'}
  const rio={16:[16,18],17:[15,16],18:[14,15],19:[13,14],20:[12,13],21:[10,12],22:[9,11],23:[8,10]};
  const cam={17:[17,20],18:[16,17],19:[15,16],20:[14,15],21:[13,14],22:[12,13],23:[12,12]};
  for(const y in rio)for(let x=rio[y][0];x<=rio[y][1];x++){const i=idx(x,+y);G[i]='w';if(M.o)M.o[i]=''}
  for(const y in cam)for(let x=cam[y][0];x<=cam[y][1];x++){const i=idx(x,+y);G[i]='p';if(M.o)M.o[i]=''}}catch(e){console.error(e)}MAP=M0}
serraRio70();todasPontes70();
/* serra: com o caminho seguindo a margem, o lado oeste do rio (e a trilha da cachoeira) precisa de ponte de verdade.
   E a parte alta, acima do paredão, nunca teve como chegar: ganha uma ponte também. */
function serraPontes70(){const M=SERRA;if(!M||!M.g||M.sp70||!M.r70)return;M.sp70=1;const M0=MAP;MAP=M;try{const G=M.g,L=PONTES70.get(M)||[];
  const faz=(x0,x1,y0,y1)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=idx(x,y);G[i]='n';if(M.o)M.o[i]=''}L.push({x0,x1,y0,y1,hz:1})};
  const trilha=pts=>{for(const[x,y]of pts){const i=idx(x,y);if(G[i]==='g'||G[i]==='h'){G[i]='p';if(M.o)M.o[i]=''}}};
  faz(12,14,19,20);trilha([[11,19],[11,20],[10,19],[10,20]]);
  faz(16,18,5,6);trilha([[15,5],[15,6],[14,5],[19,5],[19,6],[20,6]]);
  PONTES70.set(M,L)}catch(e){console.error(e)}MAP=M0}
serraPontes70();
/* corrimão: posts e travessa nas duas laterais da ponte */
const CORR70={m:'#8a5a30',l:'#b8844a',k:'#4a2c14'};
function corrimao70(list){const L=PONTES70.get(MAP);if(!L||!L.length)return;
  for(const p of L){if(p.pier)continue;const X0=p.x0*TS,X1=(p.x1+1)*TS,Y0=p.y0*TS,Y1=(p.y1+1)*TS;
    if(p.hz){for(const[yb,frente]of[[Y0+1,0],[Y1,1]]){list.push({b:yb+(frente?0:-1),d:()=>{const top=yb-7;ctx.fillStyle=CORR70.k;fr(X0,top+1,X1-X0,2.2);ctx.fillStyle=CORR70.l;fr(X0,top,X1-X0,1.4);
          for(let x=X0;x<=X1;x+=16){const px=Math.min(x,X1-2.5);ctx.fillStyle=CORR70.k;fr(px,top-1.5,2.5,8.5);ctx.fillStyle=CORR70.m;fr(px,top-1.5,1.6,8);ctx.fillStyle=CORR70.l;fr(px,top-1.5,1.6,1)}
          if(frente){ctx.fillStyle='rgba(10,20,30,.25)';fr(X0,yb,X1-X0,2.5)}}})}}
    else{for(const xr of [X0,X1-2.5])for(let y=p.y0;y<=p.y1;y++){const yb=(y+1)*TS;list.push({b:yb-1,d:()=>{ctx.fillStyle=CORR70.k;fr(xr,yb-16-5,2.5,16);ctx.fillStyle=CORR70.m;fr(xr+.4,yb-16-5,1.6,16);ctx.fillStyle=CORR70.l;fr(xr+.4,yb-16-5,.8,16);
          ctx.fillStyle=CORR70.k;fr(xr-.5,yb-6.5,3.5,6);ctx.fillStyle=CORR70.m;fr(xr,yb-6.5,2.5,5)}})}
      list.push({b:Y1,d:()=>{ctx.fillStyle='rgba(10,20,30,.25)';fr(X0,Y1,X1-X0,2.5)}})}}}
{const _dc=desenharColeta;desenharColeta=function(now,list){const r=_dc.apply(this,arguments);try{if(!MAP.interior&&!MAP.mina)corrimao70(list)}catch(e){}return r}}
/* a máscara da água (reflexo e ondulação) não pode cobrir as tábuas */
{const _dw=drawWorld;drawWorld=function(){const r=_dw.apply(this,arguments);try{if(MAP&&!MAP.interior&&!MAP.mina&&PONTES70.has(MAP)){const L=PONTES70.get(MAP);if(L.length){mctx.save();
  for(const p of L)mctx.clearRect(p.x0*TS-1,p.y0*TS-8,(p.x1-p.x0+1)*TS+2,(p.y1-p.y0+1)*TS+9);mctx.restore()}}}catch(e){}return r}}
