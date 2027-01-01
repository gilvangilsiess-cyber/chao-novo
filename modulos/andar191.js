/* ===== ANDAR 191: ele acha o caminho, não agarra em quina e entra onde se toca =====
   Antes: arrastando o dedo ele só ia em linha reta; no toque longe a rota passava raspando nas quinas; e tocar no meio de uma casa ou de uma
   caverna (onde não há chão livre encostado) fazia ele desistir da rota e andar reto até bater. */
{/* ---------- rota: A* com fila de prioridade, que prefere passar longe das quinas e sempre devolve o ponto mais perto possível ---------- */
const N=MW*MH,G=new Float32Array(N),DE=new Int32Array(N),FE=new Uint8Array(N),SO=new Uint8Array(N),HE=new Int32Array(N*9),HF=new Float32Array(N*9);let hn=0;
const entra=(i,f)=>{let k=hn++;while(k>0){const p=(k-1)>>1;if(HF[p]<=f)break;HE[k]=HE[p];HF[k]=HF[p];k=p}HE[k]=i;HF[k]=f},
 tira=()=>{const r=HE[0],i=HE[--hn],f=HF[hn];let k=0;for(;;){let c=k*2+1;if(c>=hn)break;if(c+1<hn&&HF[c+1]<HF[c])c++;if(HF[c]>=f)break;HE[k]=HE[c];HF[k]=HF[c];k=c}HE[k]=i;HF[k]=f;return r},
 sol=(x,y)=>{if(x<0||y<0||x>=MW||y>=MH)return true;const i=y*MW+x;let v=SO[i];if(!v)SO[i]=v=solid(x,y)?2:1;return v===2};
/* corpo com folga: a rota escolhida não encosta na quina */
const justo=(x,y)=>{const a=Math.floor((x-7)/TS),b=Math.floor((x+7)/TS),c=Math.floor((y-7)/TS),d=Math.floor((y+1)/TS);return sol(a,c)||sol(b,c)||sol(a,d)||sol(b,d)};
/* pontes: o corrimão barra no meio do quadrado, então ali cada passo é conferido ponto a ponto */
const PT=new Uint8Array(N);function marca(){PT.fill(0);if(!MAP||MAP.interior||MAP.mina)return false;let tem=false;try{for(const p of pontes118(MAP))for(let y=p.y0-1;y<=p.y1+1;y++)for(let x=p.x0-1;x<=p.x1+1;x++)if(x>=0&&y>=0&&x<MW&&y<MH){PT[y*MW+x]=1;tem=true}}catch(e){}return tem}
const passa=(a,b,c,d)=>{const p=PE(a,b),q=PE(c,d);for(let k=1;k<=6;k++)if(colide(p[0]+(q[0]-p[0])*k/6,p[1]+(q[1]-p[1])*k/6))return false;return true};
/* o resultado de cada passo perto de ponte fica guardado: ponte não muda de lugar no meio do passeio */
const CP={M:null,t:0,m:new Map()},liga=(a,b,x,y,dx,dy)=>{const k=(b*MW+a)*9+(dy+1)*3+dx+1;let v=CP.m.get(k);if(v===undefined)CP.m.set(k,v=passa(a,b,x,y));return v};
function reta(ax,ay,bx,by,solto){const d=Math.hypot(bx-ax,by-ay),n=Math.max(1,Math.ceil(d/3));for(let k=1;k<=n;k++){const t=k/n,x=ax+(bx-ax)*t,y=ay+(by-ay)*t;const i=Math.floor((y-3)/TS)*MW+Math.floor(x/TS);if(solto&&d*t<9||PT[i]?colide(x,y):justo(x,y))return false}return true}
acharCaminho=function(sx,sy,gx,gy,adj){PARCIAL=false;if(sx<0||sy<0||sx>=MW||sy>=MH)return null;SO.fill(0);FE.fill(0);G.fill(1e9);hn=0;const alvos=[];if(CP.M!==MAP||performance.now()-CP.t>20000){CP.M=MAP;CP.t=performance.now();CP.m.clear();CP.pon=marca()}const pon=CP.pon;
  if(adj){for(const[dx,dy]of[[0,1],[-1,0],[1,0],[0,-1]])if(!sol(gx+dx,gy+dy))alvos.push((gy+dy)*MW+gx+dx)}else if(!sol(gx,gy))alvos.push(gy*MW+gx);
  let solta=null;if(sol(sx,sy)){/* ficou dentro de alguma coisa: a rota começa no chão livre mais perto */let bd=1e9;for(let y=sy-3;y<=sy+3;y++)for(let x=sx-3;x<=sx+3;x++)if(!sol(x,y)){const p=PE(x,y),d=Math.hypot(p[0]-S.px,p[1]-S.py);if(d<bd){bd=d;solta=[x,y]}}if(!solta)return null;[sx,sy]=solta}
  const st=sy*MW+sx;if(alvos.includes(st))return solta?[PE(sx,sy)]:[];
  const h=i=>{const dx=Math.abs(i%MW-gx),dy=Math.abs((i/MW|0)-gy);return Math.max(dx,dy)+.414*Math.min(dx,dy)-(adj?1:0)};
  G[st]=0;DE[st]=-1;entra(st,h(st));let fim=-1,mp=st,mh=h(st);
  while(hn){const c=tira();if(FE[c])continue;FE[c]=1;if(alvos.includes(c)){fim=c;break}const hc=h(c);if(hc<mh-.01||Math.abs(hc-mh)<.01&&G[c]<G[mp]){mh=hc;mp=c}const cx=c%MW,cy=c/MW|0;
    for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const x=cx+dx,y=cy+dy;if(sol(x,y)||dx&&dy&&(sol(x,cy)||sol(cx,y)))continue;const j=y*MW+x;if(FE[j]||pon&&(PT[j]||PT[c])&&!liga(cx,cy,x,y,dx,dy))continue;
      const perto=(sol(x-1,y)?1:0)+(sol(x+1,y)?1:0)+(sol(x,y-1)?1:0)+(sol(x,y+1)?1:0),g=G[c]+(dx&&dy?1.414:1)+perto*.16;if(g<G[j]-1e-4){G[j]=g;DE[j]=c;entra(j,g+h(j))}}}
  if(fim<0){if(mp===st||mh>h(st)-.6)return null;fim=mp;PARCIAL=true}const pts=[];for(let c=fim;c!==st&&c>=0;c=DE[c])pts.push(PE(c%MW,c/MW|0));pts.reverse();
  const out=[];let cx=S.px,cy=S.py,i=0;if(solta){const p=PE(sx,sy);out.push(p);[cx,cy]=p}/* encostado numa quina: primeiro se ajeita no meio do próprio quadrado */if(!solta&&!reta(cx,cy,pts[0][0],pts[0][1],true)){const p=PE(sx,sy);if(!colide(p[0],p[1])){out.push(p);[cx,cy]=p}}
  while(i<pts.length){let j=i;for(let k=Math.min(pts.length-1,i+40);k>i;k--)if(reta(cx,cy,pts[k][0],pts[k][1],!out.length)){j=k;break}out.push(pts[j]);[cx,cy]=pts[j];i=j+1}return out};

/* ---------- quina: quem empurra de leve contra uma beirada escorrega para o vão em vez de parar ---------- */
window.quina191=(vx,vy,sp)=>{const h=Math.abs(vx)>=Math.abs(vy),s=h?Math.sign(vx):Math.sign(vy);if(!s)return;for(let k=1;k<=8;k++)for(const l of[1,-1]){const o=k*l;if(h?colide(S.px+s*2.5,S.py+o):colide(S.px+o,S.py+s*2.5))continue;const p=l*Math.min(sp*.85,k);if(h){if(!colide(S.px,S.py+p)){S.py+=p;return}}else if(!colide(S.px+p,S.py)){S.px+=p;return}}};

/* ---------- arrastar: reto quando dá, pela rota quando tem coisa no meio ---------- */
const R={t:0,k:'',p:null,M:null};
window.rumo191=(ux,uy,m)=>{const re={x:ux*m,y:uy*m};if(typeof isoOn==='function'&&isoOn()||P.montado&&0)return re;const[wx,wy0]=telaMundo({clientX:GUIA.x,clientY:GUIA.y}),wy=wy0+9,d=Math.hypot(wx-S.px,wy-S.py);if(d<20||livreSeg(S.px,S.py,wx,wy)){R.p=null;R.k='';return re}
  const tx=Math.max(0,Math.min(MW-1,Math.floor(wx/TS))),ty=Math.max(0,Math.min(MH-1,Math.floor((wy-3)/TS))),n=performance.now(),k=tx+','+ty;
  if(R.M!==MAP||k!==R.k&&n-R.t>90||n-R.t>420){R.M=MAP;R.k=k;R.t=n;const[px,py]=ptile(),s=solid(tx,ty),c=acharCaminho(px,py,tx,ty,s);R.p=null;if(c&&c.length){let l=0,x=S.px,y=S.py;for(const q of c){l+=Math.hypot(q[0]-x,q[1]-y);[x,y]=q}/* volta grande demais não é o que o dedo pediu */if(l<d*3.5+260)R.p=c}}
  const p=R.p;if(!p||!p.length)return re;while(p.length&&Math.hypot(p[0][0]-S.px,p[0][1]-S.py)<2.2)p.shift();if(!p.length)return PARCIAL?{x:0,y:0}:re;const dx=p[0][0]-S.px,dy=p[0][1]-S.py,l=Math.hypot(dx,dy);return{x:dx/l*m,y:dy/l*m}};

/* ---------- portas: o desenho inteiro vale, não só um quadradinho ---------- */
const PORTAS=[{M:()=>MATA,f:[38,33],c:[616,538],r:[66,136,10],v:()=>abrirGruta()},{M:()=>SERRA,f:[18,13],c:[304,216],r:[74,104,10],v:()=>abrirCaverna()}];
PORTAS.forEach(d=>{d.p=PE(d.f[0],d.f[1]);if(d.f[0]===18)d.p=[304,d.p[1]]});let IND=null,TR=0,EMP=0;
const portaDe=()=>{if(!MAP||MAP.interior||MAP.mina)return null;for(const d of PORTAS)if(d.M()===MAP)return d;return null},
 naBoca=(d,wx,wy)=>Math.abs(wx-d.c[0])<d.r[0]&&wy>d.c[1]-d.r[1]&&wy<d.c[1]+d.r[2],junto=(d,r)=>Math.abs(S.px-d.p[0])<r+4&&Math.abs(S.py-d.p[1])<r,
 abre=d=>{TR=performance.now()+1400;IND=null;P.target=null;P.path=null;P.act=null;jv={x:0,y:0};if(GUIA.id!=null)guiaFim();S.dir='up';sfx('tap');d.v()};
function vaiPorta(d){FILA125.length=0;P.tarefa=null;P.act=null;CVHOLD=null;if(P.montado)desmontar();if(junto(d,11)){abre(d);return}const[px,py]=ptile(),c=acharCaminho(px,py,d.f[0],d.f[1],false);if(!c&&!junto(d,20)){toast(t148(T1));return}P.path=(c||[]).concat([d.p]);P.trava=0;P.target={x:d.p[0],y:d.p[1],e49:1};P.tapT=performance.now();IND={d,M:MAP}}
const T1=tx148('Não achei caminho até lá.','I couldn\'t find a way there.');
/* construção: tocar em qualquer parte dela (telhado também) leva à porta */
const livreAo=(x,y)=>!solid(x,y+1)||!solid(x-1,y)||!solid(x+1,y)||!solid(x,y-1);
function portaCasa(tx,ty){for(const y of[ty,ty+1]){const b=buildingAt(tx,y);if(!b||b.w<3||b.h<2||y!==ty&&intencao(tx,ty))continue;const py=b.y+b.h-1,m=b.x+(b.w>>1);for(const x of[m,m-1,m+1,b.x,b.x+b.w-1])if(x>=b.x&&x<b.x+b.w&&!solid(x,py+1))return[x,py];return null}return null}
/* móvel ou pedra grande: se o pedaço tocado não tem chão do lado, vale o pedaço mais perto que tem */
function beirada(tx,ty){if(!solid(tx,ty)||livreAo(tx,ty))return null;const m=MAP.interior?movAt(tx,ty):null,o=MAP.interior?null:MAP.o[idx(tx,ty)],b=MAP.interior?null:buildingAt(tx,ty);if(!m&&!b&&!o)return null;let q=null,qd=1e9;for(let y=ty-4;y<=ty+4;y++)for(let x=tx-4;x<=tx+4;x++){if(x<0||y<0||x>=MW||y>=MH)continue;if(m?movAt(x,y)!==m:b?buildingAt(x,y)!==b:MAP.o[idx(x,y)]!==o)continue;if(!livreAo(x,y))continue;const d=Math.hypot(x-tx,y-ty)-(y>ty?.3:0);if(d<qd){qd=d;q=[x,y]}}return q}
{const _ia=irAte;irAte=function(wx,wy,tx,ty){IND=null;if(!P.montado){const c=!MAP.interior&&!MAP.mina&&!npcAt(tx,ty)&&portaCasa(tx,ty),q=c||beirada(tx,ty);if(q&&(q[0]!==tx||q[1]!==ty))return _ia.call(this,q[0]*TS+8,q[1]*TS+12,q[0],q[1])}return _ia.apply(this,arguments)}}
{const _cd=cvDown;cvDown=function(e){if(paused()||P.place||P.decor||P.fish||P.colo||P.carrega||P.desmaio||CENA)return _cd.apply(this,arguments);IND=null;const[wx,wy]=telaMundo(e),d=portaDe();
  if(d&&naBoca(d,wx,wy)&&!(Math.abs(wx-S.px)<9&&wy<S.py+3&&wy>S.py-26&&!junto(d,18))){vaiPorta(d);return}
  if(window.pescaToque191&&pescaToque191(wx,wy))return;
  if(!MAP.interior&&!MAP.mina&&!P.montado){const tx=Math.floor(wx/TS),ty=Math.floor(wy/TS);if(tx>=0&&ty>=0&&tx<MW&&ty<MH&&!npcAt(tx,ty)){const q=portaCasa(tx,ty);if(q&&(q[0]!==tx||q[1]!==ty))return _cd.call(this,{mundo:[q[0]*TS+8,q[1]*TS+10]})}}return _cd.apply(this,arguments)}}
/* o botão, quando ele está na frente da boca */
{const _ac=acao;acao=function(){const d=!paused()&&!P.fish&&!P.montado&&portaDe();if(d&&junto(d,18)){abre(d);return}return _ac.apply(this,arguments)};const _al=alvo;alvo=function(){const d=!P.montado&&portaDe();return d&&junto(d,18)?[d.f[0],d.f[1]-1]:_al.apply(this,arguments)}}
{const _i=intencao;intencao=function(tx,ty){const d=portaDe();if(d&&tx===d.f[0]&&ty===d.f[1]-1)return{v:'Entrar',p:13};return _i.apply(this,arguments)}}
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);if(IND){if(IND.M!==MAP||paused()||jv.x||jv.y)IND=null;else if(junto(IND.d,9))abre(IND.d);else if(!P.target&&junto(IND.d,20))abre(IND.d);else if(!P.target)IND=null}
  /* empurrar para dentro da boca também entra */
  const d=!IND&&!paused()&&!P.fish&&!CENA&&busy<=0&&(jv.y<-.3||keys.arrowup||keys.w)?portaDe():null;if(d&&junto(d,10)){EMP+=dt;if(EMP>170){EMP=0;if(performance.now()>=TR){abre(d);TR=performance.now()+3200}}}else EMP=0;return r}}
window.__a191={PORTAS,portaCasa,beirada,vaiPorta,naBoca,portaDe};
}
