/* ================= ÁRVORE DA AURORA (140): a semente única, a senhora do lume, quatro fases, quatro estações e o cochilo ================= */
const AR140={v:null,nap:null,cache:{},lado:0};
ITEMS.semente_viajante={nome:'Semente do Viajante',unico:1};
if(typeof DESC!=='undefined')DESC.semente_viajante='A única que existe. Não se vende nem se joga fora. Plante no canteiro de pedras ao lado da casa.';
/* ---------- pincel ---------- */
function tela140(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.imageSmoothingEnabled=false;fn(g,(x,y,a,b,k)=>{g.fillStyle=k;g.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(a)),Math.max(1,Math.round(b)))});return c}
function disco140(R,cx,cy,rx,ry,k){for(let y=-Math.ceil(ry);y<=ry;y++){const w=rx*Math.sqrt(Math.max(0,1-(y*y)/(ry*ry)));if(w>=.5)R(cx-w,cy+y,w*2,1,k)}}
ART.ic_semente_viajante=tela140(32,32,(g,R)=>{disco140(R,16,18,9,11,'#2a1640');disco140(R,16,18,7.5,9.5,'#6a3a9a');disco140(R,13,15,4,6,'#a06ad8');disco140(R,12,13,1.5,3,'#e8ccff');
  for(let k=0;k<16;k++)R(10+k*.75,24-k*.7+Math.sin(k*.8)*2,2,2,k%3?'#ffd86a':'#fff4c0');R(15,3,2,6,'#3c8a72');disco140(R,11,4,4,2,'#6ad0b0');disco140(R,21,5,4,2,'#9af0d0');
  for(const[x,y]of[[4,10],[27,13],[6,26],[25,27]]){R(x,y-1,1,3,'#fff0b0');R(x-1,y,3,1,'#fff0b0')}});
/* ---------- a árvore: desenhada por código, uma vez por fase e estação ---------- */
const PAL140=[ /* primavera, verão, outono, inverno */
  {f:['#7a2a68','#b84a8c','#e87ab0','#ffaed0','#ffe4f0'],v:['#1c5a58','#2e8a78','#62c4a0'],fr:'#fff4c0',fr2:'#ffb0d0',luz:'255,170,220'},
  {f:['#0e3c48','#17685e','#24987a','#54cc92','#c0f8c0'],v:['#14505a','#1e7a70','#3cae8c'],fr:'#ffd050',fr2:'#fff2a8',luz:'255,210,90'},
  {f:['#4a1650','#8a2448','#cc4630','#f08a30','#ffd468'],v:['#5a1a40','#9a3040','#d86030'],fr:'#ffe070',fr2:'#ff9a50',luz:'255,150,60'},
  {f:['#283a78','#4666a8','#74a0d8','#acd4f4','#f4fcff'],v:['#24406a','#3c6898','#70a8cc'],fr:'#bff4ff',fr2:'#ffffff',luz:'140,210,255'}];
const DIM140=[null,{w:64,h:56},{w:104,h:120},{w:168,h:176},{w:232,h:236}]; /* em meio-pixel do jogo */
function galho140(R,pts,w0,w1,veia){for(let s=0;s<pts.length-1;s++){const[a,b]=pts[s],[c,d]=pts[s+1],n=Math.ceil(Math.hypot(c-a,d-b))+1;
    for(let i=0;i<=n;i++){const k=(s+i/n)/(pts.length-1),x=a+(c-a)*i/n,y=b+(d-b)*i/n,w=w0+(w1-w0)*k;
      R(x-w/2-1,y,w+2,2,'#2c1c38');R(x-w/2,y,w,2,'#7a6488');R(x-w/2,y,Math.max(1,w*.3),2,'#c8b4d4');R(x+w/2-Math.max(1,w*.28),y,Math.max(1,w*.28),2,'#4c3a60')}}
  if(veia){for(let s=0;s<pts.length-1;s++){const[a,b]=pts[s],[c,d]=pts[s+1],n=Math.ceil(Math.hypot(c-a,d-b));for(let i=0;i<=n;i++){const x=a+(c-a)*i/n+Math.sin((b+(d-b)*i/n)*.21)*w0*.16,y=b+(d-b)*i/n;if(((i+s*7)%13)<9)R(x,y,1,1,(i%13)<3?'#fff2b0':'#f0c050')}}}}
function copa140(R,r,cx,cy,rx,ry,P){disco140(R,cx,cy,rx+1,ry+1,P.f[0]);disco140(R,cx,cy,rx,ry,P.f[1]);
  const n=Math.round(rx*ry/4.2);for(let i=0;i<n;i++){const a=r()*6.283,d=Math.sqrt(r()),x=cx+Math.cos(a)*rx*d*1.04,y=cy+Math.sin(a)*ry*d*1.04;
    const luz=(-(x-cx)/rx*.5-(y-cy)/ry*.85)+r()*.7-.35,t=luz>.72?4:luz>.34?3:luz>-.06?2:luz>-.5?1:0;
    R(x-2,y,5,2,P.f[t]);R(x-1,y-1,3,1,P.f[t]);R(x-1,y+2,3,1,P.f[Math.max(0,t-1)]);if(t>=3&&r()<.35)R(x-1,y,2,1,P.f[4])}
  for(let i=0;i<n/7;i++){const x=cx+(r()-.5)*rx*1.6,y=cy+(r()-.2)*ry;R(x,y,3,2,P.v[1]);R(x,y,2,1,P.v[2])}}
/* cordões de folhas que pendem, como nenhum outro pé da serra */
function fios140(R,r,cx,cy,rx,ry,P,n,max){const pontas=[];for(let i=0;i<n;i++){const u=(i+.5)/n*2-1,x=cx+u*rx*.96+(r()-.5)*4,y0=cy+Math.sqrt(Math.max(0,1-u*u))*ry*.6,len=max*(.45+r()*.55);
    for(let k=0;k<len;k+=3){const xx=x+Math.sin(k*.16+i)*1.6;R(xx,y0+k,1,3,P.v[0]);R(xx-2,y0+k,2,2,P.f[(k/3+i)%2?2:3]);R(xx+1,y0+k+1,2,2,P.f[(k/3+i)%3?1:2])}pontas.push([x+Math.sin(len*.16+i)*1.6,y0+len])}return pontas}
function arvore140(fase,est){const chave=fase+'_'+est;if(AR140.cache[chave])return AR140.cache[chave];const D=DIM140[fase],P=PAL140[est],W=D.w,H=D.h,cx=W/2,base=H-10,luzes=[];
  const c=tela140(W,H,(g,R)=>{let sem=fase*97+31;const r=()=>(sem=(sem*16807)%2147483647)/2147483647;
    const raiz=(alc,w)=>{for(const[s,k]of[[-1,1],[1,1],[-1,.55],[1,.6]])galho140(R,[[cx+s*w*.3,base-6],[cx+s*alc*k*.6,base-1],[cx+s*alc*k,base+4+(k<1?3:0)]],w*.55*k,2)};
    if(fase===1){galho140(R,[[cx,base],[cx-3,base-10],[cx+3,base-18],[cx,base-26]],4,2,true);
      for(const[dx,dy,rx,ry,s]of[[-11,-22,10,5,0],[11,-27,10,5,1],[-6,-33,7,4,2]]){disco140(R,cx+dx,base+dy,rx+1,ry+1,P.f[0]);disco140(R,cx+dx,base+dy,rx,ry,P.f[2]);disco140(R,cx+dx-2,base+dy-1,rx*.55,ry*.5,P.f[3]);R(cx+dx-rx*.6,base+dy,rx*1.2,1,P.f[4])}
      disco140(R,cx+1,base-33,4,5,P.fr2);disco140(R,cx,base-34,2,3,P.fr);luzes.push([cx+1,base-33,9])}
    else if(fase===2){raiz(18,10);galho140(R,[[cx-4,base],[cx+3,base-18],[cx-3,base-36],[cx,base-54]],9,5,true);galho140(R,[[cx+4,base],[cx-3,base-18],[cx+3,base-36],[cx,base-52]],7,3);
      galho140(R,[[cx,base-44],[cx-20,base-60],[cx-30,base-66]],4,2);galho140(R,[[cx,base-46],[cx+20,base-62],[cx+28,base-68]],4,2);
      fios140(R,r,cx,base-66,40,20,P,10,24);for(const[x,y,a,b]of[[-24,-66,19,13],[24,-68,19,13],[-8,-80,22,15],[10,-86,21,15],[0,-68,22,12]])copa140(R,r,cx+x,base+y,a,b,P);
      for(const[x,y]of[[-22,-50],[20,-54],[2,-58]]){R(cx+x,base+y-8,1,8,'#c8b4d4');disco140(R,cx+x,base+y+2,2.5,3.5,P.fr);luzes.push([cx+x,base+y+2,8])}}
    else{const G=fase===4,A=G?1:.72;raiz(G?62:42,G?30:20);
      /* tronco trançado em três, com veias de luz e um oco que brilha */
      const T=(dx,l)=>galho140(R,[[cx+dx*34*A,base],[cx-dx*16*A,base-34*A],[cx+dx*18*A,base-70*A],[cx-dx*4*A,base-110*A]],l*A,l*A*.55,true);
      T(-1,22);T(1,22);T(.12,16);
      disco140(R,cx,base-26*A,7*A+1,11*A+1,'#2c1c38');disco140(R,cx,base-26*A,7*A,11*A,'#ffb84a');disco140(R,cx,base-24*A,4*A,7*A,'#fff0a8');luzes.push([cx,base-26*A,20*A]);
      for(const s of[-1,1]){galho140(R,[[cx,base-74*A],[cx+s*34*A,base-100*A],[cx+s*66*A,base-102*A],[cx+s*86*A,base-92*A]],13*A,3,G);galho140(R,[[cx,base-90*A],[cx+s*24*A,base-128*A],[cx+s*46*A,base-142*A]],9*A,3)}
      galho140(R,[[cx,base-90*A],[cx+3,base-140*A],[cx-2,base-176*A]],11*A,3,G);
      const po=[...fios140(R,r,cx-66*A,base-112*A,42*A,34*A,P,G?11:7,G?62:40),...fios140(R,r,cx+66*A,base-112*A,42*A,34*A,P,G?11:7,G?62:40)];
      for(const[x,y,a,b]of[[-80,-112,32,22],[80,-112,32,22],[-52,-130,34,24],[52,-132,34,24],[-20,-126,30,20],[22,-128,30,20],[-34,-158,34,25],[36,-162,33,24],[0,-148,36,27],[-12,-184,28,21],[14,-188,27,20],[0,-205,18,14]]){disco140(R,cx+x*A,base+(y+7)*A,a*A,b*A,'rgba(20,10,40,.55)');copa140(R,r,cx+x*A,base+y*A,a*A,b*A,P)}
      /* lanternas-fruto penduradas */
      const L=G?[[-82,-66],[-58,-74],[-34,-78],[36,-76],[60,-72],[84,-64],[-20,-98],[22,-96],[-66,-118],[68,-122],[0,-112],[-36,-150],[40,-154],[2,-190]]:[[-60,-70],[-30,-80],[32,-78],[62,-68],[0,-110]];
      for(const[x,y]of L){const X=cx+x*A,Y=base+y*A;R(X,Y-10,1,9,'#e8d8a0');disco140(R,X,Y+3,6,8,'#4a2408');disco140(R,X,Y+3,5,7,'#c89040');disco140(R,X,Y+3,3.6,5.5,P.fr);R(X-2,Y,2,4,'#ffffff');R(X-3,Y-5,7,3,'#f0c850');R(X-2,Y+11,5,2,'#f0c850');R(X,Y+13,1,5,P.fr2);luzes.push([X,Y+2,G?11:8])}
      if(G){/* a coroa: uma estrela de cristal no alto */const X=cx-2*A,Y=base-212;for(let k=0;k<12;k++){const w=k<6?k:11-k;R(X-w/2,Y+k*1.6,w+1,2,k<6?'#fff8d0':'#f0c850')}R(X-9,Y+9,19,1,'#fff0a8');R(X,Y-5,1,8,'#fff8d0');luzes.push([X,Y+9,18])}}
    if(est===3){for(let i=0;i<(fase*26);i++){const x=cx+(r()-.5)*W*.8,y=H*.12+r()*H*.45,d=g.getImageData(x|0,y|0,1,3).data;if(d[3]<10&&d[11]>10){R(x-3,y+1,7,2,'#ffffff');R(x-2,y+3,5,1,'#c4d8f4')}}}
    /* canteiro antigo de pedras e flores ao pé */const rp=fase===4?52:fase===3?38:22;for(let i=0;i<18;i++){const a=i/18*6.283,x=cx+Math.cos(a)*rp,y=base+2+Math.sin(a)*6;if(Math.sin(a)<-.3&&fase>1)continue;disco140(R,x,y,4,3,'#3a3440');disco140(R,x,y-1,3,2,'#a8a0b0');R(x-2,y-2,3,1,'#e0d8e8')}
    for(let i=0;i<fase*7;i++){const x=cx+(r()-.5)*rp*1.7,y=base+2+r()*5;R(x,y,1,3,P.v[1]);R(x-1,y-1,3,2,i%2?P.f[3]:P.fr)}});
  nitido(c);return AR140.cache[chave]={c,luzes,cx,base,W,H}}
/* ---------- onde ela fica: um canto junto da casa, fora da área de plantio ---------- */
const LUGARES140=[[16,6],[15,6],[14,7]],MATO140='TRWOvu';
const ocupado140=(x,y)=>[coopB(),S.barraca&&{x:S.barraca.x,y:S.barraca.y,w:3,h:2},S.obraBarraca&&{x:S.obraBarraca.x,y:S.obraBarraca.y,w:3,h:2},S.obraCoop&&{x:S.obraCoop.x,y:S.obraCoop.y,w:4,h:3}].some(b=>b&&b.x!=null&&b.x<x+3&&b.x+b.w>x-1&&b.y<y+2&&b.y+b.h>y-2)||[-2,-1,0,1].some(dy=>[-1,0,1,2].some(dx=>{const o=S.o[idx(x+dx,y+dy)];return !!o&&!MATO140.includes(o)&&!'FSXG'.includes(o)}));
function lugar140(){const A=S.arv||(S.arv={});if(!A.pos)A.pos=(LUGARES140.find(([x,y])=>!ocupado140(x,y))||LUGARES140[0]).slice();return A.pos}
function limpa140(){if(!S.arv||!S.arv.pos)return;const[bx,by]=S.arv.pos;for(let y=by-2;y<=by+1;y++)for(let x=bx-1;x<=bx+2;x++){const i=idx(x,y),o=S.o[i];if(o&&MATO140.includes(o)){S.o[i]='';delete S.hp[i]}if(S.crops[i]&&y<10)delete S.crops[i]}}
const fase140=()=>S.arv&&S.arv.plantou?Math.min(4,1+Math.floor(Math.max(0,diaAbs()-S.arv.plantou)/28)):0;
const NOMES140=['Canteiro antigo','Broto da Aurora','Muda da Aurora','Árvore da Aurora','Árvore da Aurora em esplendor'];
{const _p=placeOk;placeOk=function(x,y,w,h){const A=S.arv&&S.arv.pos;if(A&&x<A[0]+4&&x+w>A[0]-2&&y<A[1]+2&&y+h>A[1]-3)return false;return _p.apply(this,arguments)}}
{const _pe=placeOkEst;placeOkEst=function(x,y){const A=S.arv&&S.arv.pos;if(A&&x<A[0]+4&&x+EST_W>A[0]-2&&y<A[1]+2&&y+EST_H>A[1]-3)return false;return _pe.apply(this,arguments)}}
{const _s=solid;solid=function(tx,ty){if(MAP===S&&S.arv&&S.arv.plantou&&ty===S.arv.pos[1]&&(tx===S.arv.pos[0]||tx===S.arv.pos[0]+1)&&fase140()>1)return true;return _s.apply(this,arguments)}}
const noCanteiro140=(tx,ty)=>{if(MAP!==S||!S.arv||!S.arv.pos||!S.arv.dada)return false;const[bx,by]=S.arv.pos,f=fase140(),alto=f>=3?3:f===2?2:1,lad=f>=3?1:0;return tx>=bx-lad&&tx<=bx+1+lad&&ty<=by&&ty>=by-alto};
{const _i=intencao;intencao=function(tx,ty){if(noCanteiro140(tx,ty))return{v:S.arv.plantou?'Cochilar':'Plantar',p:11};return _i.apply(this,arguments)}}
{const _u=usarAgora;usarAgora=function(tx,ty){if(busy<=0&&!P.fish&&noCanteiro140(tx,ty)){painel140();return}return _u.apply(this,arguments)}}
{const _m=materiais25;materiais25=function(){return _m.apply(this,arguments).filter(([id])=>id!=='semente_viajante')}}
/* ---------- tela da árvore ---------- */
document.head.insertAdjacentHTML('beforeend',`<style id="css140">
#mArv .card{width:min(640px,94vw)!important;max-height:94vh;display:grid;grid-template-columns:40% 1fr;gap:12px;padding:14px!important;background:linear-gradient(170deg,#241838,#132a30)!important;border:2px solid #d8b060!important;border-radius:16px!important;color:#f6ecd8;text-align:left}
#mArv canvas{width:100%;height:100%;max-height:72vh;object-fit:contain;image-rendering:pixelated;background:radial-gradient(circle at 50% 45%,rgba(255,220,150,.22),transparent 68%)}
#mArv h2{margin:0 0 6px!important;font:700 20px "Serra","Fira",sans-serif;color:#ffe3a0!important;border:0!important;padding:0!important}
#mArv p{margin:5px 0;font:13px/1.45 "Fira",sans-serif}#mArv .bar{height:8px;border-radius:4px;background:rgba(255,255,255,.12);overflow:hidden}#mArv .bar u{display:block;height:100%;background:linear-gradient(90deg,#62c4a0,#ffd86a)}
#mArv .acts{display:flex;gap:8px;margin-top:10px}
#nap140{position:fixed;inset:0;z-index:45;display:none;align-items:flex-end;justify-content:center;background:transparent;touch-action:none}
#nap140.on{display:flex}#nap140 div{margin-bottom:calc(env(safe-area-inset-bottom) + 16px);display:flex;gap:14px;align-items:center;background:rgba(24,16,44,.92);border:2px solid #d8b060;border-radius:16px;padding:10px 14px;color:#f6ecd8;font:700 14px "Fira",sans-serif}
#nap140 span{white-space:nowrap}#nap140 div>span{flex:0 0 auto}#nap140 .btn{white-space:nowrap;flex:0 0 auto;width:auto!important;margin:0!important;min-width:0!important}#nap140 div{width:max-content}#nap140 small{display:block;font:500 12px "Fira",sans-serif;opacity:.8}
</style>`);
document.body.insertAdjacentHTML('beforeend','<div class="modal hide" id="mArv"><div class="card panel"><canvas id="arvC"></canvas><div id="arvD"></div></div></div><div id="nap140"><div><span><span id="napT">Cochilando…</span><small id="napS"></small></span><button class="btn go" id="napSai">Acordar</button></div></div>');
const emax140=()=>energiaMax()+(typeof bonusConforto==='function'?bonusConforto():0);
/* descanso: por hora e teto do dia, em % da energia máxima, conforme a fase */
const HORA140=[0,14,15,17,20],DIA140=[0,35,40,45,55];
function resta140(){const A=S.arv;if(A.dia!==diaAbs()){A.dia=diaAbs();A.usado=0}return Math.max(0,Math.round(emax140()*DIA140[fase140()]/100)-A.usado)}
function porque140(){if(typeof V56!=='undefined'&&V56.on)return'Tem alguém vindo falar com você.';if(S.min>=1320)return'Já é tarde: vá dormir na sua cama.';if(['tempestade','nevasca'].includes(tempo()))return'Com esse tempo não dá pra cochilar aqui fora.';if(S.energia>=emax140()-.5)return'Você está descansado.';if(resta140()<=0)return'Por hoje a árvore já deu o que podia. Amanhã tem mais.';return''}
function painel140(){P.target=null;P.path=null;const f=fase140(),D=$('arvD'),cv=$('arvC');
  if(!f){const tem=contar('semente_viajante')>0;cv.width=32;cv.height=32;cv.getContext('2d').drawImage(ART.ic_semente_viajante,0,0);
    D.innerHTML=`<h2>Canteiro antigo</h2><p>As pedras estão mornas, como se esperassem. Aqui a roça não chega e a casa não encosta.</p><p>${tem?'A semente pulsa na sua mochila.':'Traga a <b>Semente do Viajante</b> na mochila pra plantar.'}</p><div class="acts"><button class="btn go" id="arvP" ${tem?'':'disabled'}>Plantar a semente</button></div>`}
  else{const A=arvore140(f,S.est),d=diaAbs()-S.arv.plantou,falta=f<4?28*f-d:0,pq=porque140();cv.width=A.W;cv.height=A.H;cv.getContext('2d').clearRect(0,0,A.W,A.H);cv.getContext('2d').drawImage(A.c,0,0);
    D.innerHTML=`<h2>${NOMES140[f]}</h2><p><b>Fase ${f} de 4.</b> ${f<4?`Cresce de novo em ${falta} dia(s).`:'Chegou ao esplendor. Não existe outra igual.'}</p><div class="bar"><u style="width:${Math.min(100,d/84*100)}%"></u></div>
      <p><b>Cochilo:</b> +${HORA140[f]}% de energia por hora, até ${DIA140[f]}% por dia.<br>Hoje ainda pode recuperar: <b>${Math.floor(resta140())}</b> de energia.</p><p>${pq||'O tempo passa enquanto você descansa. Toque na tela quando quiser acordar.'}</p>
      <div class="acts"><button class="btn go" id="arvN" ${pq?'disabled':''}>Cochilar</button></div>`}
  abrir('mArv')}
$('mArv').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;
  if(b.id==='arvN'){fechar('mArv');deitar140()}
  else if(b.id==='arvP'){if(contar('semente_viajante')<1)return;tirar('semente_viajante',1);S.arv.plantou=diaAbs();limpa140();fechar('mArv');bar();sfx('nivel');vib([30,60,30]);const[bx,by]=S.arv.pos;
    for(let k=0;k<3;k++)setTimeout(()=>burst((bx+1)*TS,(by+.6)*TS-k*8,22,['#ffd86a','#fff4c0','#9af0d0','#e87ab0'],{sp:.08,up:.1,life:1100}),k*350);
    anotar('Plantei a Semente do Viajante no canteiro ao lado da casa.');salvar();setTimeout(()=>toastLongo('A terra se fecha sozinha e um broto de luz aparece. Toque nele quando quiser cochilar.'),900)}});
/* ---------- o cochilo ---------- */
function deitar140(){if(porque140())return;if(!AR140.alvo){const _a=alvo;AR140.alvo=_a;alvo=function(){return AR140.nap?[-9,-9]:_a.apply(this,arguments)}}const[bx,by]=S.arv.pos,de=[S.px,S.py],t=performance.now();S.px=(bx+1)*TS+13;S.py=(by+1)*TS+7;S.dir='down';P.target=null;P.path=null;
  AR140.nap={min:S.min,ganho:0,conta:0,parou:'',f:'indo',fase0:t,t0:t,de,q:quadros140()};$('nap140').classList.add('on');texto140();sfx('tap')}
function texto140(){const N=AR140.nap;if(!N)return;const acordando=N.f==='acordando';$('napT').textContent=acordando?'Acordando…':N.f!=='dormindo'?'Se ajeitando…':N.parou?'Cochilo tranquilo':'Cochilando…';
  $('napS').textContent=N.parou&&!acordando?N.parou:`+${Math.round(N.ganho)} de energia · ${S.energia|0}/${emax140()}`;$('napSai').style.visibility=acordando?'hidden':'visible'}
/* acordar só por comando: primeiro toca a animação, depois libera o boneco */
function levantar140(){const N=AR140.nap;if(!N||N.f==='acordando')return;const agora=performance.now();if(agora-N.t0<600)return;N.f=N.f==='indo'?'indo':'acordando';if(N.f==='indo'){fim140();return}N.fase0=agora;sfx('abrir');texto140()}
function fim140(msg){const N=AR140.nap;if(!N)return;AR140.nap=null;$('nap140').classList.remove('on');S.dir='down';hud();salvar();toast(msg||(N.ganho>=.5?`Você levanta renovado: +${Math.round(N.ganho)} de energia.`:'Você se levanta.'))}
$('nap140').addEventListener('click',e=>{e.stopPropagation();levantar140()});
{const _up=update;update=function(dt){const N=AR140.nap;if(N){P.target=null;P.path=null;if(N.f==='dormindo'&&!N.parou)tAcc+=dt*11}const r=_up.apply(this,arguments);
  if(AR140.nap===N&&N){const agora=performance.now(),t=agora-N.fase0;
    if(CENA)fim140('Alguém chamou: você se levanta.');else if(MAP!==S||S.min<N.min)fim140('Você se levanta.');
    else if(N.f==='indo'&&t>=DUR140.indo){N.f='deitando';N.fase0=agora;N.min=S.min;texto140()}
    else if(N.f==='deitando'&&t>=DUR140.deitando){N.f='dormindo';N.fase0=agora;N.min=S.min;texto140()}
    else if(N.f==='acordando'&&t>=DUR140.acordando)fim140();
    else if(N.f==='dormindo'){const passou=S.min-N.min;if(passou>0){N.min=S.min;if(!N.parou){const g=Math.max(0,Math.min(emax140()*HORA140[fase140()]/100*passou/60,resta140(),emax140()-S.energia));S.energia+=g;S.arv.usado+=g;N.ganho+=g;
        const int=Math.floor(N.ganho)-N.conta;if(int>0){N.conta+=int;N.mais={v:int,t:agora}}hud()}}
      const pq=porque140();if(pq!==N.parou){N.parou=pq;texto140()}else if(!pq)texto140()}}
  try{anda140(dt)}catch(e){avisoFalha('arvore140: '+e.message)}return r}}
{const _dd=drawDoll;drawDoll=function(id,X,Y,st){if(AR140.nap&&id==='eu'&&!st.g&&MAP===S)return;return _dd.apply(this,arguments)};AR140.doll=_dd}
/* ---------- a senhora do lume: aparece uma única vez ---------- */
/* ---------- animação do cochilo (usa os quadros do próprio personagem) ---------- */
const DUR140={indo:700,deitando:2600,acordando:2800};
function quadro140(st){const c=document.createElement('canvas');c.width=96;c.height=128;const g=c.getContext('2d');g.imageSmoothingEnabled=false;
  AR140.doll('eu',48,122,Object.assign({g,u:2/3,dir:'down',fase:0,mov:0,t:0,olha:0},st));return c}
function quadros140(){const Q={aberto:quadro140({}),fechado:quadro140({pisca:true}),anda:[0,1,2,3].map(k=>quadro140({mov:1,fase:k*Math.PI/2+.1}))};
  const d=Q.fechado.getContext('2d').getImageData(0,0,96,128).data,cor=(x,y,alt)=>{const i=((y*2)*96+x*2)*4;return d[i+3]>200?`rgb(${d[i]},${d[i+1]},${d[i+2]})`:alt};
  /* versão sem os braços: apaga o que está nas laterais do tronco, menos o que for cabelo */
  const tinta=document.createElement('canvas').getContext('2d'),fios=[].concat(VIS.cabelo[(S.visual||{}).cabelo]||[]).filter(c=>typeof c==='string').map(c=>{tinta.fillStyle=c;const h=tinta.fillStyle;return[1,3,5].map(i=>parseInt(h.slice(i,i+2),16))});
  const semBraco=img=>{const c=document.createElement('canvas');c.width=96;c.height=128;const g=c.getContext('2d');g.drawImage(img,0,0);const D=g.getImageData(0,0,96,128),p=D.data;
    for(let y=88;y<114;y++)for(let x=0;x<96;x++){if(x>=36&&x<64)continue;const i=(y*96+x)*4;if(p[i+3]&&!fios.some(f=>Math.abs(f[0]-p[i])+Math.abs(f[1]-p[i+1])+Math.abs(f[2]-p[i+2])<14))p[i+3]=0}g.putImageData(D,0,0);return c};
  Q.sbAberto=semBraco(Q.aberto);Q.sbFechado=semBraco(Q.fechado);
  Q.cor={camisa:cor(23,48,'#b83a34'),manga:cor(17,47,'#d04a40'),calca:cor(19,56,'#2a3a70'),bota:cor(19,60,'#5a3416'),pele:cor(20,37,'#f0b088')};return Q}
const liso140=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
/* desenha o boneco numa grade de 48x64 (1 unidade = meio pixel do jogo); pés em (24,61)
   o: sen 0..1 (em pé..sentado), olhos (aberto?), braco 0..1 (espreguiçar), boca 0..1 (bocejo), cab (cabeça caída), resp (respiração) */
function corpo140(Q,o){const g=ctx,R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},K=Q.cor,escuro='rgba(30,10,20,.75)',
  el=(x,y,a,b,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()};
  const im=o.olhos?Q.aberto:Q.fechado,s=o.sen,desce=Math.round(s*5*2)/2,braco=o.braco||0,resp=o.resp||0;
  /* pernas: em pé são as do quadro; sentando, esticam pra frente e mostram a sola da bota */
  if(s<.15)g.drawImage(im,0,110,96,18,0,55,48,9);
  else for(const l of[-1,1]){const hx=24+l*4,fx=24+l*(4+6*s),fy=58+4*s;g.lineCap='round';
    g.strokeStyle=escuro;g.lineWidth=7;g.beginPath();g.moveTo(hx,56);g.lineTo(fx,fy);g.stroke();
    g.strokeStyle=K.calca;g.lineWidth=5.4;g.beginPath();g.moveTo(hx,56);g.lineTo(fx,fy);g.stroke();
    el(fx+l,fy+.5,4.4,4.8,escuro);el(fx+l,fy+.5,3.5,3.9,K.bota);el(fx+l,fy+1.6,2.2,2,'rgba(0,0,0,.3)');R(fx+l-1.5,fy-2,2,1,'rgba(255,255,255,.3)')}
  /* corpo inteiro da cintura pra cima numa peça só (cabelo comprido nunca é cortado); com os braços
     erguidos ou cruzados usa a versão sem os braços do quadro. A cabeçada inclina a partir do quadril. */
  const solto=braco<.05&&s<.6,cab=o.cab||0,ty=43+desce,up=solto?im:(o.olhos?Q.sbAberto:Q.sbFechado);
  g.save();g.translate(24,56+desce);g.rotate(cab*.075);g.translate(-24,-56-desce);
  g.drawImage(up,0,0,96,111,0,desce+cab*1.5-resp,48,55.5+resp);
  if(o.boca>.05){const by=ty-3.2+cab*1.5-resp;el(24,by,1.2+1.4*o.boca,.6+2.4*o.boca,'#4a1418');el(24,by+1,.8+o.boca*.7,.3+o.boca,'#c85860')}
  if(!solto&&braco<.05){/* mãos descansando sobre a barriga */for(const l of[-1,1]){const ox=24+l*7,oy=ty+3;g.lineCap='round';
      g.strokeStyle=escuro;g.lineWidth=5.6;g.beginPath();g.moveTo(ox,oy);g.quadraticCurveTo(24+l*10,ty+10,24+l*3,ty+9-resp);g.stroke();
      g.strokeStyle=K.manga;g.lineWidth=4;g.beginPath();g.moveTo(ox,oy);g.quadraticCurveTo(24+l*10,ty+10,24+l*3,ty+9-resp);g.stroke();
      el(24+l*2,ty+9-resp,2.8,2.4,escuro);el(24+l*2,ty+9-resp,2,1.7,K.pele)}}
  g.restore();
  /* espreguiçada: braços pro alto, abrindo */
  if(braco>=.05)for(const l of[-1,1]){const ox=24+l*7,oy=ty+3,a=-1.25+braco*2.55,hx=ox+l*Math.cos(a)*15,hy=oy-Math.sin(a)*17,mx=(ox+hx)/2+l*3,my=(oy+hy)/2+1;g.lineCap='round';
    g.strokeStyle=escuro;g.lineWidth=5.8;g.beginPath();g.moveTo(ox,oy);g.quadraticCurveTo(mx,my,hx,hy);g.stroke();
    g.strokeStyle=K.manga;g.lineWidth=4.1;g.beginPath();g.moveTo(ox,oy);g.quadraticCurveTo(mx,my,hx,hy);g.stroke();el(hx,hy,3.1,3.1,escuro);el(hx,hy,2.3,2.3,K.pele)}}
/* z do sono em pixel */
function ze140(x,y,s,a){ctx.globalAlpha=a;for(const[dx,dy,c]of[[.45,.45,'#2a1a50'],[0,0,'#fff6d8']]){ctx.fillStyle=c;ctx.fillRect(x+dx,y+dy,s,s*.24);ctx.fillRect(x+dx,y+dy+s*.86,s,s*.24);for(let k=0;k<6;k++)ctx.fillRect(x+dx+s*(.76-k*.15),y+dy+s*(.2+k*.13),s*.28,s*.18)}ctx.globalAlpha=1}
function desenharSoneca140(now){const N=AR140.nap,Q=N.q,t=now-N.fase0,x=S.px,y=S.py;let o={sen:1,olhos:false,braco:0,boca:0,cab:1,resp:0},X=x,Y=y,anda=null;
  if(N.f==='indo'){const k=liso140(t/DUR140.indo);X=N.de[0]+(x-N.de[0])*k;Y=N.de[1]+(y-N.de[1])*k;anda=Q.anda[(t/130|0)%4]}
  else if(N.f==='deitando'){o={olhos:true,sen:0,braco:0,boca:0,cab:0,resp:0};
    if(t<900){const k=Math.sin(Math.min(1,t/900)*Math.PI);o.braco=k;o.boca=k;o.olhos=k<.45}                              /* boceja e se estica */
    else{o.sen=liso140((t-900)/800);const u=t-1700;o.olhos=u<0||(u<550&&(u/180|0)%2===0);o.cab=liso140((t-2000)/600)}}   /* senta, pisca pesado, deixa a cabeça cair */
  else if(N.f==='dormindo'){o.resp=Math.sin(now/650)>.25?1:0;const c=(now/6200)%1;o.cab=c>.86?1-Math.sin((c-.86)/.14*Math.PI)*.75:1}   /* respira e dá umas pescadas */
  else{o={olhos:false,sen:1,braco:0,boca:0,cab:1,resp:0};
    if(t<700){o.cab=1-liso140(t/700);o.olhos=t>250&&(t/150|0)%2===0}                                                       /* abre os olhos devagar */
    else if(t<1700){const k=Math.sin((t-700)/1000*Math.PI);o.cab=-.35*k;o.braco=k;o.boca=k;o.olhos=k<.35}                   /* espreguiça com bocejo */
    else{o.cab=0;o.olhos=true;o.sen=1-liso140((t-1700)/600);if(t>2300){X+=Math.sin(t/38)*.7*(1-(t-2300)/500)}}}            /* levanta e se sacode */
  /* sombra e manta de folhas onde ele senta */
  ctx.save();ctx.fillStyle='rgba(20,15,40,.28)';ctx.beginPath();ctx.ellipse(X,Y,6+4*(anda?0:o.sen),2.2+o.sen,0,0,7);ctx.fill();
  if(anda)ctx.drawImage(anda,X-12,Y-30.5,24,32);
  else{ctx.translate(X-12,Y-30.5);ctx.scale(.5,.5);corpo140(Q,o)}
  ctx.restore();
  const P2=PAL140[S.est];
  if(N.f==='dormindo'){
    /* bolinha do ronco */const b=(now/3400)%1;if(b<.8){const r=.7+b*2.6;ctx.fillStyle='rgba(190,230,255,.6)';ctx.beginPath();ctx.arc(x+3.5+r*.8,y-7,r,0,7);ctx.fill();ctx.fillStyle='#ffffff';ctx.fillRect(x+3.5+r*.5,y-7.5-r*.4,1,1)}
    else if(b<.86){ctx.fillStyle='#e8f6ff';for(let k=0;k<6;k++){const a=k/6*6.283;ctx.fillRect(x+6+Math.cos(a)*5,y-7+Math.sin(a)*5,1,1)}}
    for(let k=0;k<3;k++){const q=(now/2600+k/3)%1;ze140(x+7+q*11+Math.sin(q*7)*1.5,y-22-q*17,2.2+q*3.2,Math.sin(q*Math.PI))}
    /* uma folha cai e pousa nele */const f=(now/9000)%1,fx=x-9+Math.sin(f*11)*5*(1-Math.min(1,f*1.6)),fy=y-52+Math.min(1,f*1.6)*30;ctx.globalAlpha=f>.92?(1-f)/.08:1;ctx.fillStyle=P2.f[3];ctx.fillRect(fx,fy,2.6,1.4);ctx.fillRect(fx+.8,fy-.6,1.2,2.6);ctx.globalAlpha=1;
    /* a árvore devolve a energia em vagalumes */if(!N.parou)for(let k=0;k<6;k++){const q=(now/1900+k/6)%1,sx=x-9+Math.sin(k*2.6)*16,sy=y-42-Math.cos(k)*7,px=sx+(x-sx)*q+Math.sin(q*6+k)*4,py=sy+(y-10-sy)*q;ctx.globalAlpha=Math.sin(q*Math.PI);ctx.fillStyle=k%2?'#fff4a0':'#9af0d0';ctx.fillRect(px-.7,py-.7,1.6,1.6);ectx.fillStyle='rgba(255,230,140,.5)';ectx.fillRect(px-2,py-2,4,4)}ctx.globalAlpha=1;
    if(N.mais&&now-N.mais.t<1500){const k=(now-N.mais.t)/1500;ctx.save();ctx.globalAlpha=1-k*k;ctx.font='700 7px "Fira",sans-serif';ctx.textAlign='center';ctx.lineWidth=2;ctx.strokeStyle='#1a3020';ctx.strokeText('+'+N.mais.v,x-13,y-18-k*11);ctx.fillStyle='#b8ff9a';ctx.fillText('+'+N.mais.v,x-13,y-18-k*11);ctx.restore()}}
  if(N.f==='acordando'&&t>2000){const k=(t-2000)/800;ctx.globalAlpha=Math.max(0,1-k);ctx.fillStyle='#fff6c0';for(let i=0;i<8;i++){const a=i/8*6.283,r=6+k*13,px=x+Math.cos(a)*r,py=y-13+Math.sin(a)*r;ctx.fillRect(px-.5,py-2,1,4);ctx.fillRect(px-2,py-.5,4,1)}ctx.globalAlpha=1}}
function velha140(dir,passo){const k='v'+dir+passo;if(AR140.cache[k])return AR140.cache[k];const c=tela140(48,68,(g,R)=>{const lado=dir==='right',costas=dir==='up',p=passo?1:0;
  if(!lado){/* cajado torcido com o lume */}
  const cajado=x=>{for(let y=12;y<64;y++)R(x+Math.sin(y*.19)*1.3,y,3,1,y%7<4?'#7a4a28':'#5a3218');R(x-4,9,9,3,'#8a5a30');R(x-5,11,3,5,'#8a5a30');disco140(R,x+1,18,5,6,'#3a2408');disco140(R,x+1,18,4,5,'#ffcf5a');disco140(R,x+1,17,2,3,'#fff6c8');R(x-2,12,7,2,'#c89838');R(x-2,23,7,2,'#c89838')};
  /* saia longa */for(let y=38;y<62;y++){const w=(lado?9:11)+(y-38)*.3;R(23-w,y,w*2,1,'#3a2a64');R(23-w,y,4,1,'#5a4690');R(23+w-5,y,5,1,'#261a48');if((y%9)>6)R(23-w*.3,y,2,1,'#261a48')}
  for(let x=10;x<37;x+=4){R(x,58,2,2,'#f0c858');R(x+2,60,2,1,'#62c4a0')}R(9,61,29,2,'#c89838');
  R(16-p,63,7,3,'#3a2014');R(25+p,63,7,3,'#3a2014');
  /* xale bordado, caído em ponta */for(let y=29;y<48;y++){const w=y<34?9+(y-29):Math.max(2,14-(y-34)*.95);R(23-w,y,w*2,1,'#8a2a5a');R(23-w,y,2,1,'#f0c858');R(23+w-2,y,2,1,'#c89838');R(23-w+2,y,3,1,'#b84a80')}
  for(const[x,y]of[[17,33],[29,33],[20,38],[26,38],[23,43]]){R(x,y-1,1,3,'#ffe090');R(x-1,y,3,1,'#ffe090')}
  if(!costas){disco140(R,23,31,3,3,'#c89838');disco140(R,23,31,1.6,1.6,'#62f0d0')}
  /* cabeça */disco140(R,23+(lado?1:0),20,11,11,'#4a3a58');
  if(costas){disco140(R,23,20,10,10,'#e8e4f0');for(let y=13;y<28;y+=3)R(16,y,14,1,'#bcb4d0')}
  else{const o=lado?2:0;disco140(R,23+o,22,8,8,'#d8a074');disco140(R,22+o,21,7,7,'#efc39a');
    /* cabelo de prata */disco140(R,23,14,11,6,'#e8e4f0');R(12,15,4,13,'#e8e4f0');if(!lado)R(30,15,4,13,'#e8e4f0');R(14,14,3,2,'#ffffff');R(18,11,8,2,'#ffffff');R(20,16,1,3,'#bcb4d0');
    if(lado){R(27,21,3,1,'#3a2430');R(31,23,2,3,'#d8a074');R(27,27,4,1,'#9a4a50');R(26,19,5,1,'#f4f0fa')}
    else{R(17,21,4,1,'#3a2430');R(26,21,4,1,'#3a2430');R(17,19,5,1,'#f4f0fa');R(25,19,5,1,'#f4f0fa');R(22,23,2,2,'#c88a64');R(20,26,7,1,'#9a4a50');R(19,25,1,1,'#9a4a50');R(27,25,1,1,'#9a4a50');R(16,24,3,2,'#eaa088');R(28,24,3,2,'#eaa088');R(16,23,1,1,'#b07a58');R(30,23,1,1,'#b07a58')}}
  /* coque com grampo de madeira e flor */disco140(R,lado?18:23,8,6,5,'#4a3a58');disco140(R,lado?18:23,8,5,4,'#e8e4f0');R(lado?16:21,6,4,1,'#ffffff');R(lado?9:13,7,21,1,'#8a5a30');disco140(R,lado?24:30,8,3,3,'#e87ab0');R(lado?24:30,8,1,1,'#fff0a0');
  cajado(lado?36:38);R(lado?33:34,36,6,5,'#efc39a');R(lado?31:32,35,3,6,'#8a2a5a')});nitido(c);
  if(dir==='left'){const e=velha140('right',passo);AR140.cache[k]=flipC(e);return AR140.cache[k]}return AR140.cache[k]=c}
function aura140(x,y,now,a){ctx.save();ctx.globalAlpha=a;for(let k=0;k<9;k++){const t=now/900+k*.7,px=x+Math.cos(t+k)*(11+k%3*4),py=y-14+Math.sin(t*1.3+k*2)*13;ctx.fillStyle=k%3?'#ffe9a0':'#9af0d0';ctx.fillRect(px,py,1,1);ectx.fillStyle='rgba(255,220,130,.5)';ectx.fillRect(px-1,py-1,3,3)}ctx.restore()}
/* v154: no jogo novo ela vem logo que você sai de casa pela primeira vez, com o baú já aberto */
function cedo140(){const F=S.flags||{};if(!F.novo149)return false;if(MAP!==S){AR140.fora=0;return true}const n=performance.now();if(!AR140.fora)AR140.fora=n;return n-AR140.fora<4200}
function pode140(){return S&&!cedo140()&&!(S.arv&&S.arv.dada)&&S.flags&&S.flags.bauAberto&&MAP===S&&!CENA&&busy<=0&&S.min>=360&&S.min<1200&&!AR140.nap&&!(typeof V56!=='undefined'&&V56.on)&&!document.querySelector('.modal:not(.hide)')&&!(typeof T31!=='undefined'&&T31&&T31.modo)}
function chegar140(){AR140.v={x:Math.min((S.W-3)*TS,S.px+9*TS),y:8*TS+12,st:'vem',t:0,dir:'left',a:0};toast('Uma névoa fina sobe da estrada...');sfx('abrir')}
setInterval(()=>{try{if(!AR140.v&&pode140())chegar140();if(S.arv&&S.arv.pendente&&addItem('semente_viajante',1)){S.arv.pendente=0;bar()}}catch(e){}},900);
if(typeof podeVisita56==='function'){const _pv=podeVisita56;podeVisita56=function(){return!(AR140.v||AR140.nap||pode140())&&_pv.apply(this,arguments)}}
function ir140(V,tx,ty,dt,sp){const dx=tx-V.x,dy=ty-V.y,d=Math.hypot(dx,dy);if(d<3)return true;const s=Math.min(d,sp*dt);V.x+=dx/d*s;V.y+=dy/d*s;V.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'up':'down');V.fase=(V.fase||0)+dt*.006;return false}
function anda140(dt){const V=AR140.v;if(!V)return;if(MAP!==S){AR140.v=null;return}V.t+=dt;
  if(V.st==='vem'){V.a=Math.min(1,V.a+dt/1200);P.target=null;P.path=null;if(ir140(V,S.px+(V.x>S.px?22:-22),S.py,dt,.04)&&!CENA){V.st='fala';V.dir=S.px<V.x?'left':'right';S.dir=S.px<V.x?'right':'left';conversa140()}}
  else if(V.st==='fala'){if(!CENA&&!(S.arv&&S.arv.dada))V.st='vem'}
  else if(V.st==='vai'){const[bx,by]=S.arv.pos;if(ir140(V,(bx+1)*TS,(by+1)*TS+10,dt,.045)){V.st='rito';V.t=0;V.dir='up';sfx('nivel')}}
  else if(V.st==='rito'){const[bx,by]=S.arv.pos;if(V.t>400&&!V.fez){V.fez=1;limpa140();S.arv.aberto=1;burst((bx+1)*TS,(by+.7)*TS,30,['#ffd86a','#fff4c0','#9af0d0'],{sp:.09,up:.08,life:1200});salvar()}
    if(V.t>2200){V.st='some';V.t=0;toast('"Cuide bem dela."')}}
  else if(V.st==='some'){V.a=Math.max(0,1-V.t/1800);if(Math.random()<.35)burst(V.x,V.y-14,3,['#e87ab0','#ffd86a','#ffffff'],{sp:.05,up:.07,life:900});if(!V.a)AR140.v=null}}
function conversa140(){P.target=null;P.path=null;CENA={ev:{id:'semente_viajante',npc:'tiao',semMemoria:true,titulo:'A semente do viajante',cena:[
  {q:'narr',f:'Uma senhora muito velha para na sua frente. Na ponta do cajado, um lume que não faz fumaça.'},
  {q:'velha',f:'Até que enfim. Andei muito pra achar esta porteira. Não pergunte meu nome: hoje eu sou só quem entrega.'},
  {q:'velha',f:'Quem me mandou foi o senhor do banco de trás. Aquele que te deixou a escritura. Ele disse que à terra ainda faltava um coração.'},
  {a:()=>{const A=S.arv||(S.arv={});A.dada=1;lugar140();if(!addItem('semente_viajante',1)){A.pendente=1;toast('Mochila cheia: a semente entra assim que abrir um espaço.')}else toast('Você recebeu: Semente do Viajante');bar();sfx('nivel');salvar()}},
  {q:'velha',f:'É a única que existe neste mundo. Não se vende, não se troca, não se joga fora.'},
  {q:'velha',f:'Vou acordar um canteiro de pedras aqui ao lado da casa. Plante lá. A roça não alcança, e a casa pode crescer à vontade que não encosta.'},
  {q:'velha',f:'Ela não pede rega. Cresce em quatro luas: broto, muda, árvore e, na quarta, o esplendor. E veste cada estação do seu jeito.'},
  {q:'velha',f:'Quando o cansaço pesar, toque nela e cochile. O corpo se refaz devagar, e a hora passa. Quanto maior a árvore, melhor o descanso.'},
  {q:'velha',f:'Só não abuse: cada dia ela dá o que pode, e sua cama continua sendo sua cama. Minha parte acabou. Não me espere de volta.'}],
  fim:()=>{if(AR140.v)AR140.v.st='vai'}},k:-1};document.body.classList.add('cine');abrir('mTalk');proximaCena()}
{const _mf=mostrarFala;mostrarFala=function(q){if(q!=='velha')return _mf.apply(this,arguments);const r=_mf.call(this,'narr',arguments[1]);document.querySelectorAll('.narr').forEach(e=>e.classList.remove('narr'));
  const c=$('tkP'),g=c.getContext('2d');g.imageSmoothingEnabled=false;g.clearRect(0,0,c.width,c.height);const s=c.width/36;g.drawImage(velha140('down',0),6,0,36,40,0,0,36*s,40*s*c.height/c.width);$('tkN').textContent='Senhora do lume';TKID='velha';return r}}
{const _b=bustoEm;bustoEm=function(c,id){if(id!=='velha')return _b.apply(this,arguments);const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.clearRect(0,0,c.width,c.height);g.drawImage(velha140('down',0),6,0,36,40,0,0,c.width,c.width*40/36)}}
/* ---------- no mundo ---------- */
{const _dc=desenharColeta;desenharColeta=function(now,list){const r=_dc.apply(this,arguments);try{if(MAP===S){
  const V=AR140.v;if(V)list.push({b:V.y,d:()=>{const mov=V.st==='vem'||V.st==='vai',im=velha140(V.dir,mov&&Math.sin(V.fase*6)>0?1:0),bob=mov?Math.abs(Math.sin(V.fase*6))*.8:Math.sin(now/600)*.4;ctx.save();ctx.globalAlpha=V.a;ctx.fillStyle='rgba(20,20,40,.3)';ctx.beginPath();ctx.ellipse(V.x,V.y-.5,9,2.5,0,0,7);ctx.fill();
    ctx.drawImage(im,V.x-12,V.y-33-bob,24,34);ctx.restore();ectx.fillStyle=cA('rgba(255,200,90,',.6*V.a);ectx.beginPath();ectx.arc(V.x+(V.dir==='left'?-6:7),V.y-24-bob,5,0,7);ectx.fill();aura140(V.x,V.y,now,V.a)}});
  const A=S.arv;if(A&&A.pos&&(A.aberto||A.plantou||(A.dada&&!V))){const[bx,by]=A.pos,X=(bx+1)*TS,Y=(by+1)*TS-2,f=fase140();
    list.push({b:f>1?Y-1:Y-TS,d:()=>{if(!f){for(let i=0;i<14;i++){const a=i/14*6.283,x=X+Math.cos(a)*13,y=Y-6+Math.sin(a)*6;ctx.fillStyle='#3a3440';ctx.fillRect(x-2.5,y-1.5,5,4);ctx.fillStyle='#a8a0b0';ctx.fillRect(x-2,y-2,4,2.5)}
        ctx.fillStyle='rgba(60,40,30,.75)';ctx.beginPath();ctx.ellipse(X,Y-6,10,4.5,0,0,7);ctx.fill();const k=.5+.5*Math.sin(now/500);ectx.fillStyle=cA('rgba(255,210,110,',.18+.3*k);ectx.beginPath();ectx.ellipse(X,Y-6,11,5,0,0,7);ectx.fill();aura140(X,Y+4,now,.8);return}
      const T=arvore140(f,S.est),w=T.W/2,h=T.H/2,x0=X-w/2,y0=Y-T.base/2;
      const atras=S.py<Y-3&&Math.abs(S.px-X)<w*.46&&S.py>y0+8;ctx.save();
      ctx.fillStyle='rgba(15,20,30,.28)';ctx.beginPath();ctx.ellipse(X,Y,w*.34,Math.max(4,w*.07),0,0,7);ctx.fill();ctx.globalAlpha=atras?.5:1;
      const vento=Math.sin(now/1700)*(f>1?.7:.35),meio=Math.round(T.H*.62);ctx.drawImage(T.c,0,0,T.W,meio,x0+vento,y0,w,meio/2);ctx.drawImage(T.c,0,meio,T.W,T.H-meio,x0,y0+meio/2,w,(T.H-meio)/2);ctx.restore();
      const noite=S.min>=1080||S.min<390,P2=PAL140[S.est];T.luzes.forEach(([lx,ly,lr],k)=>{const p=.75+.25*Math.sin(now/520+k*1.7);ectx.fillStyle=cA('rgba('+P2.luz+',',(noite?.55:.16)*p);ectx.beginPath();ectx.arc(x0+lx/2+(ly<meio?vento:0),y0+ly/2,lr/2*p+1.5,0,7);ectx.fill()});
      /* pétalas, folhas, neve e vagalumes da estação */
      const n=[0,3,7,12,22][f];for(let k=0;k<n;k++){const q=((now/(4200+k*130))+k*.137)%1,px=X+Math.sin(k*2.4)*w*.46+Math.sin(now/700+k)*5,py=y0+h*.25+q*(h*.75);
        ctx.globalAlpha=Math.sin(q*Math.PI);ctx.fillStyle=[P2.f[3],P2.fr,P2.f[3],'#ffffff'][S.est];ctx.fillRect(px,py,S.est===3?1:2,S.est===1?1:1.5);if(S.est===1||noite){ectx.fillStyle=cA('rgba('+P2.luz+',',.5*Math.sin(q*Math.PI));ectx.fillRect(px-1,py-1,3,3)}}ctx.globalAlpha=1;
      if(f===4){for(let k=0;k<14;k++){const a=now/2600+k/14*6.283,px=X+Math.cos(a)*w*.3,py=Y-h*.2+Math.sin(a)*7,frente=Math.sin(a)>0;ctx.globalAlpha=frente?1:.35;ctx.fillStyle=k%2?'#fff4c0':'#9af0d0';ctx.fillRect(px,py-2,1,4);ctx.fillRect(px-1,py-1,3,1);ectx.fillStyle='rgba(255,224,140,.45)';ectx.fillRect(px-2,py-3,4,5)}ctx.globalAlpha=1}
      if(f>=3)aura140(X,Y-h*.3,now,.9)}})}
  if(AR140.nap)list.push({b:S.py+1,d:()=>desenharSoneca140(performance.now())})
}}catch(e){avisoFalha('arvore140: '+e.message)}return r}}
{const _d=diaMundo;diaMundo=function(){const r=_d.apply(this,arguments);try{const antes=S.arv&&S.arv.plantou&&Math.floor((diaAbs()-S.arv.plantou)%28);limpa140();if(antes===0&&diaAbs()>S.arv.plantou&&fase140()>1)setTimeout(()=>toastLongo(`A ${NOMES140[fase140()]} cresceu durante a noite. Vá ver.`),2600)}catch(e){}return r}}
if(Array.isArray(TESTE))TESTE.splice(1,0,['Árvore da Aurora',[['Chamar a senhora do lume',()=>{S.arv=null;tirar('semente_viajante',1);S.flags.bauAberto=1;S.min=480;fechar('mTeste');tIr('fazenda')}],
  ['Avançar uma fase da árvore',()=>{if(!(S.arv&&S.arv.plantou)){toast('Plante a semente primeiro.');return}S.arv.plantou-=28;fechar('mTeste');toast('Fase '+fase140()+' de 4.')}]]]);
