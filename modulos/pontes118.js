/* ================= v118: PONTES FEITAS DO ZERO =================
   Cada ponte é um desenho só (tabuleiro, vigas, estacas, apoio nas margens e guarda-corpo), feito na hora e guardado.
   O chão das entradas é acertado na largura da ponte, sem pedra nem moita, e ninguém pisa em cima do corrimão. */
const agua118=g=>g==='w'||g==='q';
function conserta118(){
  const poe=(M,x,y,g)=>{const m=MAP;MAP=M;const i=idx(x,y);M.g[i]=g;if(M.o&&M.o[i]!=='Q')M.o[i]='';if(M.hp)delete M.hp[i];MAP=m};
  const le=(M,x,y)=>{const m=MAP;MAP=M;const c=M.g[idx(x,y)];MAP=m;return c};
  const ret=(M,x0,x1,y0,y1,g)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)poe(M,x,y,g)};
  try{/* vila: o atracadouro era um pedaço de "ponte" no lugar do chão; agora é chão com um trapiche curto na água */
    if(VILA&&VILA.g&&le(VILA,43,30)==='n'){for(let y=28;y<=31;y++)for(let x=42;x<=44;x++)if(le(VILA,x,y)==='n')poe(VILA,x,y,'p');ret(VILA,44,45,30,31,'n')}
    /* vila, ponte de baixo: era um degrau torto */
    if(VILA&&VILA.g&&le(VILA,46,41)==='n'&&le(VILA,45,41)!=='n'){ret(VILA,44,46,41,42,'n');poe(VILA,43,41,'p')}
    /* estrada da praia: a ponte tinha um bloco só de largura num caminho de três */
    if(LIT&&LIT.g&&le(LIT,17,13)==='n'&&le(LIT,16,13)!=='n')ret(LIT,16,18,13,14,'n');
    /* o córrego pegava um canto da saída sul: a ponte vai um bloco além */
    if(VILA&&LIT&&le(LIT,16,15)==='w')ret(LIT,16,18,15,15,'n')}catch(e){console.error(e)}
  try{/* Sítio Beira-Rio: a ponte de cima era uma escadinha de tábuas; agora é uma ponte reta sobre o ribeirão */
    if(S&&S.g&&le(S,41,12)==='n'&&le(S,40,13)==='n'&&le(S,40,15)==='n'&&le(S,40,12)!=='n'&&![[40,12],[41,15]].some(([x,y])=>{const m=MAP;MAP=S;const i=idx(x,y);MAP=m;return S.crops&&S.crops[i]}))ret(S,40,41,12,15,'n')}catch(e){console.error(e)}
  /* entradas: três blocos de caminho na largura da ponte e nada de pedra/moita em volta */
  for(const M of[VILA,MATA,SERRA,LIT]){if(!M||!M.g)continue;const m=MAP;MAP=M;try{
    const W=M.W||MW,H=M.H||MH,dentro=(x,y)=>x>1&&y>1&&x<W-2&&y<H-2,casa=(x,y)=>(M.build||[]).some(b=>b.w&&x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h);
    for(const p of pontes118(M)){if(p.tipo!=='ponte')continue;const pontas=p.hz?[[p.x0,-1,0],[p.x1,1,0]]:[[p.y0,0,-1],[p.y1,0,1]];
      for(const[ini,dx,dy]of pontas){const a0=p.hz?p.y0:p.x0,a1=p.hz?p.y1:p.x1;let piso='p';
        for(let k=1;k<=4;k++)for(let a=a0;a<=a1;a++){const x=p.hz?ini+dx*k:a,y=p.hz?a:ini+dy*k;if(dentro(x,y)&&M.g[idx(x,y)]==='c')piso='c'}
        for(let k=1;k<=3;k++)for(let a=a0-1;a<=a1+1;a++){const x=p.hz?ini+dx*k:a,y=p.hz?a:ini+dy*k;if(!dentro(x,y)||casa(x,y))continue;const i=idx(x,y),g=M.g[i],o=M.o[i];
          if(agua118(g)||g==='z'||g==='s'||g==='n')continue;if(o&&'TNIMvuRBPOGW%F'.includes(o)){M.o[i]='';if(M.hp)delete M.hp[i]}
          if(a>=a0&&a<=a1&&(g==='g'||g==='h'))M.g[i]=piso}}}}catch(e){console.error(e)}MAP=m}}
/* agrupa os blocos de ponte do mapa e diz o que cada grupo é */
const C118=new WeakMap();
function pontes118(M){const W=M.W||MW,H=M.H||MH,G=M.g,now=performance.now();let c=C118.get(M);if(c&&now-c.t<700)return c.L;
  const m0=MAP;MAP=M;let soma=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(G[idx(x,y)]==='n')soma=(soma*31+y*W+x+1)|0;
  if(c&&c.soma===soma){c.t=now;MAP=m0;return c.L}
  const L=[],visto=new Set(),gt=(x,y)=>x<0||y<0||x>=W||y>=H?'':G[idx(x,y)];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(gt(x,y)!=='n'||visto.has(y*W+x))continue;const C=[],q=[[x,y]];visto.add(y*W+x);
    while(q.length){const[a,b]=q.pop();C.push([a,b]);for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=a+dx,Y=b+dy;if(gt(X,Y)==='n'&&!visto.has(Y*W+X)){visto.add(Y*W+X);q.push([X,Y])}}}
    const xs=C.map(t=>t[0]),ys=C.map(t=>t[1]),p={x0:Math.min(...xs),x1:Math.max(...xs),y0:Math.min(...ys),y1:Math.max(...ys),C};
    const cheio=(p.x1-p.x0+1)*(p.y1-p.y0+1)===C.length;
    let tb=0,lr=0;for(let a=p.x0;a<=p.x1;a++){tb+=agua118(gt(a,p.y0-1))+agua118(gt(a,p.y1+1))}for(let b=p.y0;b<=p.y1;b++){lr+=agua118(gt(p.x0-1,b))+agua118(gt(p.x1+1,b))}
    p.hz=typeof BREJO!=='undefined'&&M===BREJO?p.x1-p.x0>p.y1-p.y0:tb/(p.x1-p.x0+1)>=lr/(p.y1-p.y0+1);
    if(M===SERRA&&p.y0===11&&p.y1===11)p.tipo='laje';
    else if(C.length>14||!cheio||(M===VILA&&p.y0===30)||(p.hz?tb:lr)===0)p.tipo='deque';
    else p.tipo='ponte';
    p.estilo=M===VILA&&p.tipo==='ponte'?'pedra':(typeof BREJO!=='undefined'&&M===BREJO)?'velha':'madeira';
    if(p.hz&&p.tipo==='ponte'){p.qe=agua118(gt(p.x0-1,p.y0));p.qd=agua118(gt(p.x1+1,p.y0))}
    p.ag=new Set();for(const[a,b]of C)for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]])if(agua118(gt(a+dx,b+dy)))p.ag.add(a+','+b+','+dx+','+dy);
    p.tem=new Set(C.map(([a,b])=>a+','+b));L.push(p)}
  MAP=m0;C118.set(M,{t:now,soma,L});return L}
/* ---------- desenho ---------- */
const MAD118={madeira:{t:['#a87442','#b5814c','#9c6a3a','#ae7a46'],l:'#d0a068',f:'#5c3a1e',v:'#6e4524',vl:'#94633a',e:'#4a2e18'},
  velha:{t:['#8c7458','#98805f','#80694e','#937a5a'],l:'#b49c78',f:'#4a3a2a',v:'#5e4a34',vl:'#7c6448',e:'#3e3022'}};
const PED118={a:['#a29a8e','#b0a89a','#968e82','#aaa294'],l:'#cec6b6',f:'#6a6258',b:'#857d72',e:'#524a42'};
function tela118(w,h,ox,oy,fn){const c=document.createElement('canvas');c.width=Math.ceil(w*4);c.height=Math.ceil(h*4);const g=c.getContext('2d');g.scale(4,4);g.translate(ox,oy);
  fn(g,(x,y,w,h,cor)=>{g.fillStyle=cor;g.fillRect(x,y,w,h)});return{c,ox,oy}}
const h118=(a,b)=>(((a*73856093)^(b*19349663))>>>0);
function tabuas118(R,x,y,w,h,vert,T,sem){/* vert: tábuas em pé (ponte que se atravessa de lado) */
  const passo=4.5,n=Math.ceil((vert?w:h)/passo);for(let k=0;k<n;k++){const a=k*passo,l=Math.min(passo,(vert?w:h)-a),q=h118(k+sem,7),cor=T.t[q%4];
    if(vert){R(x+a,y,l,h,cor);R(x+a,y,.75,h,T.l);R(x+a+l-.75,y,.75,h,T.f);R(x+a+1.75,y+2,1,1,T.e);R(x+a+1.75,y+h-3,1,1,T.e);R(x+a+1.5+q%2,y+6+(q>>4)%Math.max(1,h-12),.5,3,T.f)}
    else{R(x,y+a,w,l,cor);R(x,y+a,w,.75,T.l);R(x,y+a+l-.75,w,.75,T.f);R(x+2,y+a+1.75,1,1,T.e);R(x+w-3,y+a+1.75,1,1,T.e);R(x+6+(q>>4)%Math.max(1,w-12),y+a+1.5+q%2,3,.5,T.f)}}}
function pedras118(R,x,y,w,h,sem){R(x,y,w,h,PED118.f);for(let r=0,yy=0;yy<h;r++,yy+=5){let xx=-(r%2)*4;let k=0;while(xx<w){const q=h118(r+sem,k++),lw=6+q%4,a=Math.max(0,xx),b=Math.min(w,xx+lw-.75),a2=Math.min(4.25,h-yy);
  if(b>a&&a2>0){R(x+a,y+yy,b-a,a2,PED118.a[(q>>3)%4]);R(x+a,y+yy,b-a,.75,PED118.l)}xx+=lw}}}
function faz118(p){const X0=p.x0*16,Y0=p.y0*16,w=(p.x1-p.x0+1)*16,h=(p.y1-p.y0+1)*16,sem=p.x0*31+p.y0;const S118={X0,Y0,w,h};
  const T=MAD118[p.estilo]||MAD118.madeira,pedra=p.estilo==='pedra';
  if(p.tipo==='laje'){S118.base=tela118(w+12,h+12,6,4,(g,R)=>{R(-3,h-1,w+6,5,'rgba(8,22,40,.45)');for(let k=0,x=-4;x<w+2;k++){const q=h118(k+sem,3),lw=10+q%5;g.fillStyle=PED118.e;g.beginPath();g.ellipse(x+lw/2,h/2+1+(q%3)-1,lw/2+.75,h/2-.5,0,0,7);g.fill();
      g.fillStyle=PED118.b;g.beginPath();g.ellipse(x+lw/2,h/2+(q%3)-1,lw/2,h/2-1.5,0,0,7);g.fill();g.fillStyle=PED118.a[q%4];g.beginPath();g.ellipse(x+lw/2,h/2+(q%3)-2.5,lw/2-1,h/2-3.5,0,0,7);g.fill();R(x+3,3+(q%2),3,.75,PED118.l);if(q%3===0)R(x+2,h-6,3,1.5,'#4e7a32');x+=lw-.5}});return S118}
  if(p.tipo==='deque'){S118.base=tela118(w+10,h+18,5,8,(g,R)=>{const tem=(a,b)=>p.tem.has(a+','+b),ag=(a,b,dx,dy)=>p.ag.has(a+','+b+','+dx+','+dy);
      for(const[a,b]of p.C){const x=a*16-X0,y=b*16-Y0;if(ag(a,b,0,1)){R(x-.5,y+16,17,4,'rgba(8,22,40,.45)');R(x+2,y+16,3,7,T.e);R(x+2,y+16,1,7,T.v)}}
      for(const[a,b]of p.C){const x=a*16-X0,y=b*16-Y0;g.save();g.beginPath();g.rect(x,y,16,16);g.clip();const vert=!p.hz;tabuas118(R,vert?x:x-((a*16)%4.5),vert?y-((b*16)%4.5):y,vert?16:22,vert?22:16,!vert,T,vert?b:a);g.restore()}
      for(const[a,b]of p.C){const x=a*16-X0,y=b*16-Y0;if(!tem(a,b-1)){R(x,y,16,2,T.v);R(x,y,16,.75,T.vl)}if(!tem(a,b+1)){R(x,y+14,16,3,T.v);R(x,y+14,16,.75,T.vl);R(x,y+16.25,16,.75,T.e)}
        if(!tem(a-1,b)){R(x,y,2,16,T.v);R(x,y,.75,16,T.vl)}if(!tem(a+1,b)){R(x+14,y,2,16,T.v);R(x+15.25,y,.75,16,T.e)}
        /* mourões e corda só onde do lado é água */
        const post=(px,py)=>{R(px,py-6,3,8,T.e);R(px,py-6,2,7.5,T.v);R(px,py-6,2,1,T.l)};
        if(ag(a,b,-1,0)){R(x+.5,y-2,1,16,'#d8c090');post(x-.5,y+13)}if(ag(a,b,1,0)){R(x+14.5,y-2,1,16,'#d8c090');post(x+13.5,y+13)}
        if(ag(a,b,0,-1)){R(x,y-3,16,1,'#d8c090');post(x+6.5,y+1)}}});return S118}
  if(p.hz){const e=p.qe?0:5,d=p.qd?0:5;
    S118.base=tela118(w+16,h+20,8,6,(g,R)=>{
      R(0,h,w,6,'rgba(8,22,40,.45)');for(let x=5;x<w-2;x+=16){R(x,h+1,4,7,pedra?PED118.e:T.e);R(x,h+1,1.5,7,pedra?PED118.b:T.v)}
      if(pedra){pedras118(R,-e,0,w+e+d,h,sem);R(-e,3,w+e+d,h-6,'rgba(70,52,34,.34)');R(-e,0,w+e+d,3,PED118.b);R(-e,h-3,w+e+d,3,PED118.b);/* arco visto de lado */
        R(-e,h,w+e+d,3.5,PED118.f);for(let x=4;x<w-6;x+=16){g.fillStyle='#14304a';g.beginPath();g.arc(x+6,h+4,4.5,Math.PI,0);g.fill()}}
      else{tabuas118(R,0,1,w,h-2,true,T,sem);R(-e,0,w+e+d,3,T.v);R(-e,0,w+e+d,.75,T.vl);R(-e,h-3,w+e+d,4,T.v);R(-e,h-3,w+e+d,.75,T.vl);R(-e,h+.5,w+e+d,.75,T.e)}
      for(const[qb,x,dir]of[[p.qe,0,-1],[p.qd,w,1]]){if(qb){/* ponta quebrada: tábuas lascadas e estaca solta */for(let k=0;k<h;k+=4){const q=h118(k,x+sem)%7;R(dir<0?x-q:x,k+1,q,3,T.t[q%4]);R(dir<0?x-q:x+q-1,k+1,1,3,T.f)}R(x+dir*8-1.5,h/2-2,3,9,T.e);R(x+dir*8-1.5,h/2-2,3,1,T.l)}
          else if(!pedra){const bx=dir<0?x-6:x;pedras118(R,bx,-1,6,h+3,sem+x);R(bx,-1,6,h+3,'rgba(40,25,10,.12)')}}});
    const trilho=(frente)=>tela118(w+16,16,8,13,(g,R)=>{const a=-e+1,b=w+d-1;
      if(pedra){const alt=frente?6:7;R(a,-alt+1,b-a,alt,PED118.f);pedras118(R,a,-alt+1,b-a,alt-1,sem+frente*9);R(a,-alt,b-a,1.75,PED118.l);
        for(const x of[a-1,b-5]){R(x,-alt-2,6,alt+3,PED118.e);R(x+.75,-alt-2,4.5,alt+2,PED118.a[1]);R(x-.5,-alt-3,7,2,PED118.l)}}
      else{R(a,-7,b-a,2,T.e);R(a,-7.5,b-a,1.25,T.vl);R(a,-3.5,b-a,1,T.v);const n=Math.max(1,Math.round((b-a)/14));
        for(let k=0;k<=n;k++){const x=a+(b-a-3)*k/n,fim=k===0||k===n,al=fim?11:9;R(x-.5,-al+1,4,al,T.e);R(x,-al+1,2.5,al-.75,T.v);R(x,-al+1,.75,al-.75,T.vl);R(x-.75,-al,4.5,1.5,fim?T.l:T.vl)}}});
    S118.tras=trilho(0);S118.frente=trilho(1)}
  else{S118.base=tela118(w+16,h+20,8,8,(g,R)=>{
      for(let y=3;y<h;y+=14){R(-3,y,3,7,T.e);R(w,y,3,7,T.e)}R(w,1,5,h,'rgba(8,22,40,.35)');
      if(pedra)pedras118(R,0,-4,w,h+8,sem);else tabuas118(R,1,0,w-2,h,false,T,sem);
      for(const x of[0,w-3.5]){R(x,-4,3.5,h+8,T.v);R(x,-4,1,h+8,T.vl)}
      if(!pedra){pedras118(R,-1,-6,w+2,5,sem+1);pedras118(R,-1,h+1,w+2,5,sem+2)}
      for(const x of[0,w-3.5]){R(x+1,-6,1.5,h+4,T.l);const n=Math.max(1,Math.round(h/14));for(let k=0;k<=n;k++){const y=-4+(h+6)*k/n,fim=k===0||k===n,al=fim?10:8;R(x-.5,y-al,4.5,al+1.5,T.e);R(x,y-al,3,al+1,T.v);R(x,y-al,1,al+1,T.vl);R(x-.75,y-al-1,5,1.75,fim?T.l:T.vl)}}})}
  return S118}
const poe118=(S,k)=>{const t=S[k];ctx.drawImage(t.c,S.X0-t.ox,(k==='base'?S.Y0:k==='tras'?S.Y0+4:S.Y0+S.h+1)-t.oy,t.c.width/4,t.c.height/4)};
function desenha118(list){if(!MAP||MAP.interior||MAP.mina)return;const vx0=camX-40,vx1=camX+VW+40,vy0=camY-40,vy1=camY+VH+40;
  for(const p of pontes118(MAP)){if((p.x1+1)*16<vx0||p.x0*16>vx1||(p.y1+1)*16<vy0||p.y0*16>vy1)continue;const S=p.s||(p.s=faz118(p));
    list.push({b:-1e5,d:()=>poe118(S,'base')});if(S.tras){list.push({b:S.Y0+7,d:()=>poe118(S,'tras')});list.push({b:S.Y0+S.h+.5,d:()=>poe118(S,'frente')})}}}
corrimao70=function(){};pontes5=function(){};
{const c=document.createElement('canvas');c.width=c.height=1;ART.deck_pe=c}
{const _dc=desenharColeta;desenharColeta=function(now,list){const r=_dc.apply(this,arguments);try{desenha118(list)}catch(e){console.error(e)}return r}}
{const _dw=drawWorld;drawWorld=function(){const r=_dw.apply(this,arguments);try{if(MAP&&!MAP.interior&&!MAP.mina){mctx.save();for(const p of pontes118(MAP))for(const[a,b]of p.C)mctx.clearRect(a*16-1,b*16-6,18,23);mctx.restore()}}catch(e){}return r}}
/* ---------- ninguém anda em cima do corrimão: na ponte o pé fica entre um guarda-corpo e o outro ---------- */
{const _co=colide;colide=function(x,y){const r=_co(x,y);if(r)return r;try{if(MAP&&!MAP.interior&&!MAP.mina)for(const p of pontes118(MAP)){if(p.tipo!=='ponte')continue;const X0=p.x0*16,X1=(p.x1+1)*16,Y0=p.y0*16,Y1=(p.y1+1)*16;
      if(x<=X0+1||x>=X1-1||y<=Y0||y>Y1+4)continue;if(p.hz){if(y<Y0+9||y>Y1-1)return true}else if(x<X0+8||x>X1-8)return true}}catch(e){}return r}
 /* chegando meio de lado na boca da ponte, o personagem é levado pro meio em vez de travar no mourão */
 const _u=update;let visto='';update=function(dt){_u.apply(this,arguments);try{const agora=S.mapa+(S.flags&&S.flags.tipo58||'');if(agora!==visto){visto=agora;conserta118()}if(!MAP||MAP.interior||MAP.mina||!P.moving||(paused&&paused())||busy>0)return;const d=S.dir;
   for(const p of pontes118(MAP)){if(p.tipo!=='ponte'||p.hz!==(d==='left'||d==='right'))continue;const X0=p.x0*16,X1=(p.x1+1)*16,Y0=p.y0*16,Y1=(p.y1+1)*16,a=p.hz?S.px:S.py,A0=p.hz?X0:Y0,A1=p.hz?X1:Y1,l=p.hz?S.py:S.px,L0=p.hz?Y0:X0,L1=p.hz?Y1:X1;
     const boca=(d==='right'||d==='down')?a>A0-14&&a<A0+6:a<A1+14&&a>A1-6;if(!boca||l<L0-8||l>L1+8)continue;const lo=L0+(p.hz?10:9),hi=L1-(p.hz?2:9),alvo=Math.max(lo,Math.min(hi,l));if(alvo===l)continue;
     const v=Math.max(-1.3,Math.min(1.3,alvo-l));if(p.hz){if(!_co(S.px,S.py+v))S.py+=v}else if(!_co(S.px+v,S.py))S.px+=v;break}}catch(e){}}}
conserta118();{const _av=aplicarVila;aplicarVila=function(){const r=_av.apply(this,arguments);try{conserta118()}catch(e){console.error(e)}return r}}
