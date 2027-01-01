/* ===== v155 · GRUTAS 171: as duas entradas refeitas, grandes, com cristais, água, luz e vapor =====
   Mina Velha (na mata) e Caverna da Cachoeira (na serra). Pintura pronta em icones/gruta; aqui mora tudo que se mexe. */
{const T=(pt,en)=>tx148(pt,en),tr=s=>t148(s),IM={};let CARGA=0;
function carrega(){if(CARGA)return;CARGA=1;for(const k of['mina_fundo','mina_frente','cach_fundo','cach_frente','lencol']){const i=new Image();i.onload=()=>{(i.decode?i.decode():Promise.resolve()).then(()=>IM[k]=i,()=>IM[k]=i)};i.onerror=()=>{CARGA=0};i.src='icones/gruta/'+k+'.webp'}}
const MN={ox:526,oy:391,w:180,h:150,b:531},CA={ox:184,oy:97,w:240,h:120,b:209};
/* ---------- o terreno abre espaço: some mato do lugar, a pedra vira parede e o caminho chega até a boca ---------- */
SOLIDS.add('¤');const livre=(M,x,y,g)=>{const i=y*64+x;M.o[i]='';if(M.hp)delete M.hp[i];if(g)M.g[i]=g},pedra=(M,x,y)=>{const i=y*64+x;M.o[i]='¤';if(M.hp)delete M.hp[i]};
{const b=[[24,37,39],[25,35,41],[26,34,42],[27,33,43],[28,32,43],[29,32,43],[30,33,43],[31,33,43],[32,34,43]];for(const[y,a,z]of b)for(let x=a;x<=z;x++)pedra(MATA,x,y);for(let y=33;y<=36;y++)for(let x=33;x<=41;x++)livre(MATA,x,y,y<=34&&x>=35&&x<=41?'p':null);for(let x=30;x<=36;x++)livre(MATA,x,33,'p');for(const x of[30,31,32])livre(MATA,x,32);
 for(let y=32;y<=37;y++)for(const x of[42,43])pedra(MATA,x,y);for(let y=33;y<=36;y++)livre(MATA,41,y);
 for(let y=22;y<=26;y++)for(let x=33;x<=43;x++)if('TGMN'.includes(MATA.o[y*64+x]||'-'))livre(MATA,x,y)}
{const b=[[7,13,23],[8,12,25],[9,11,26],[10,11,26],[11,11,26],[12,11,26]];for(const[y,a,z]of b)for(let x=a;x<=z;x++){const i=y*64+x;if(SERRA.g[i]==='s')continue;pedra(SERRA,x,y);/* a água que o desenho cobre deixa de ondular por cima da pedra */if(y<=12&&(SERRA.g[i]==='w'||SERRA.g[i]==='n'))SERRA.g[i]=y===12&&(x===18||x===19)?'n':'g'}
 for(let y=13;y<=14;y++)for(let x=17;x<=20;x++)if(x===18||x===19||y===14&&x===20)livre(SERRA,x,y,'n');livre(SERRA,20,15);livre(SERRA,19,15,'n');livre(SERRA,20,15,'p');livre(SERRA,20,16);
 for(let x=11;x<=27;x++)for(const y of[6,13,14])if('TGROMNbW'.includes(SERRA.o[y*64+x]||'-')&&SERRA.g[y*64+x]!=='w')livre(SERRA,x,y)}
const naMina=(x,y)=>MAP===MATA&&x>=36&&x<=40&&y>=28&&y<=32,naCach=(x,y)=>MAP===SERRA&&x>=16&&x<=21&&y>=8&&y<=12;
{const _i=intencao;intencao=function(tx,ty){if(naMina(tx,ty)||naCach(tx,ty)){const s=segura();if(!(s==='rod'&&naCach(tx,ty)))return{v:'Entrar',p:13}}return _i.apply(this,arguments)}}
{const _u=usarAgora;usarAgora=function(tx,ty){if(busy<=0&&!P.fish){if(naMina(tx,ty)){abrirGruta();return}if(naCach(tx,ty)&&segura()!=='rod'){abrirCaverna();return}}return _u.apply(this,arguments)}}
/* coisas escondidas e frutos que caíram embaixo da pedra mudam pra perto */
const tapa=(M,p,w)=>{if(!p)return false;for(let a=-w;a<=w;a++)if(M.o[p[1]*64+p[0]+a]==='¤')return true;return false};
function muda(){if(!S||!S.flags)return;for(const[r,M]of[[S.coletMata,MATA],[S.coletSerra,SERRA]])for(const k in r||{})if(M.o[k]==='¤')delete r[k];const g=posicoes26();if(!g||S.flags.pos172)return;S.flags.pos172=1;const zona=q=>q[0]>=32&&q[0]<=43&&q[1]>=23,pos=(k)=>{for(let t=0;t<200;t++){const q=lugar26(MATA,90+t,{perto:[30,26],d:8});if(!zona(q)&&!tapa(MATA,q,2)&&![1,2,3,4].some(d=>'F'===MATA.o[(q[1]+d)*64+q[0]]))return q}return null};{const p0=g.paredao;if(p0&&(zona(p0)||tapa(MATA,p0,2))){const q=pos();if(q)g.paredao=q}}for(const k of['oco','lua'])if(tapa(MATA,g[k],0))for(let t=0;t<60;t++){const q=lugar26(MATA,90+t,{perto:[33,28],d:9});if(!tapa(MATA,q,2)){g[k]=q;break}}for(const k of['marco','sol'])if(tapa(SERRA,g[k],0))for(let t=0;t<60;t++){const q=lugar26(SERRA,90+t,{trilha:4});if(!tapa(SERRA,q,1)){g[k]=q;break}}}
setInterval(()=>{try{muda()}catch(e){}},2500);
/* ---------- pincéis de luz ---------- */
const GL={};function brilho(c){if(GL[c])return GL[c];const k=document.createElement('canvas');k.width=k.height=64;const g=k.getContext('2d'),G=g.createRadialGradient(32,32,0,32,32,32);G.addColorStop(0,`rgba(${c},.95)`);G.addColorStop(.35,`rgba(${c},.42)`);G.addColorStop(1,`rgba(${c},0)`);g.fillStyle=G;g.fillRect(0,0,64,64);return GL[c]=k}
const luz=(c,x,y,r,a,ry)=>{if(a<=.01)return;ctx.globalAlpha=Math.min(1,a);ctx.drawImage(brilho(c),x-r,y-(ry||r),r*2,(ry||r)*2)};
const OURO='255,190,96',CIANO='110,236,255',ROXO='206,140,255',BRANCO='255,255,255',NEV='226,240,246';
const noite=()=>{const m=S.min;return m<330?1:m<420?1-(m-330)/90:m<1060?0:Math.min(1,(m-1060)/100)};
const faisca=(x,y,f,c)=>{const a=Math.sin(f*Math.PI);if(a<=.05)return;const s=.6+a*2.1;ctx.globalAlpha=a;ctx.fillStyle=c;ctx.fillRect(x-s,y-.25,s*2,.5);ctx.fillRect(x-.25,y-s,.5,s*2);ctx.fillStyle='#fff';ctx.fillRect(x-.5,y-.5,1,1)};
const soma=f=>{ctx.save();ctx.globalCompositeOperation='lighter';try{f()}finally{ctx.restore()}};
/* ---------- Mina Velha ---------- */
const NOME=T('MINA VELHA','OLD MINE');
function mina(n){const B=MN,nt=noite(),ox=B.ox,oy=B.oy,bx=ox+90,f=.86+.09*Math.sin(n/230)+.05*Math.sin(n/97);ctx.drawImage(IM.mina_fundo,ox,oy,B.w,B.h);
  soma(()=>{luz('255,160,70',bx,oy+98,22*f,.22+.22*nt);for(let k=0;k<8;k++){const q=(n/(6200+k*310)+k*.173)%1;ctx.globalAlpha=Math.sin(q*Math.PI)*.5;ctx.fillStyle='#e8c890';ctx.fillRect(bx+Math.sin(k*9.7+q*4)*(10+q*14),oy+122-q*44,.7,.7)}});ctx.globalAlpha=1;
  ctx.drawImage(IM.mina_frente,ox,oy,B.w,B.h);
  soma(()=>{for(const[x,y,p]of[[47,93,1],[132.5,95,4]]){const g=.8+.13*Math.sin(n/93+p)+.07*Math.sin(n/41+p*2);luz('255,150,70',ox+x,oy+y,(9+13*nt)*g,(.30+.36*nt)*g)}});ctx.globalAlpha=1;
  {const q=(n%7300)/1500;if(q<1)for(let k=0;k<9;k++){ctx.globalAlpha=(1-q)*.7;ctx.fillStyle='#8a7a62';ctx.fillRect(bx-22+k*5.3+Math.sin(k*7)*2,oy+82+q*q*(26+k%4*5),.7,.9)}ctx.globalAlpha=1}
  const s=tr(NOME);ctx.save();ctx.translate(ox+91,oy+54.7);ctx.rotate(.115);ctx.font='700 9px "Serra","Fira",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='rgba(240,210,160,.6)';ctx.fillText(s,.4,.9);ctx.fillStyle='#24120a';ctx.fillText(s,0,.2);ctx.restore()}
function minaAr(n){const B=MN,nt=noite(),bx=B.ox+90,by=B.oy+138;for(let k=0;k<6;k++){const q=(n/14000+k/6)%1,a=Math.sin(q*Math.PI)*(.05+.10*nt+(S.chuva?.05:0)),r=16+q*18;ctx.globalAlpha=a;ctx.drawImage(brilho('186,200,190'),bx+Math.sin(k*2.7)*56-r,by-r*.36,r*2,r*.72)}ctx.globalAlpha=1}
/* ---------- Caverna da Cachoeira ---------- */
const QB=new Map();
function queda(n,x0,x1,y0,y1,v,a,esc,des){const im=IM.lencol,h=256/4*esc,w=192/4*esc;
  if(ctx.trapo){const k=x0*4096+x1*64+y0+y1/4096;let B=QB.get(k);if(!B){if(QB.size>12)QB.clear();B=[];for(let i=0;i<=14;i++){const t=i/14,r=1-t;B.push(r*r*8+2*t*r,r*r*y0+2*t*r*(y0+10)+t*t*y1)}QB.set(k,B)}
    const ga=ctx.globalAlpha,d=(n*v+des)%h,xc=x0-(des%w);ctx.globalAlpha=a;
    for(let i=2;i<B.length;i+=2){const oa=B[i-2],ob=B[i],Ya=B[i-1],Yb=B[i+1];if(!(Yb>Ya))continue;for(let y=y0-h+d;y<Yb;y+=h){const ya=Math.max(y,Ya),yb=Math.min(y+h,Yb);if(!(yb>ya))continue;const p=oa+(ob-oa)*(ya-Ya)/(Yb-Ya),q=oa+(ob-oa)*(yb-Ya)/(Yb-Ya),la=x0+p,lb=x0+q,ra=x1-p,rb=x1-q;for(let x=xc;x<x1;x+=w){const a0=Math.max(x,la),a1=Math.min(x+w,ra),b0=Math.max(x,lb),b1=Math.min(x+w,rb);if(a1>a0||b1>b0)ctx.trapo(im,ya,yb,a0,b0,Math.max(a0,a1),Math.max(b0,b1),x,y,w,h)}}}
    ctx.globalAlpha=ga;return}
  ctx.save();ctx.beginPath();ctx.moveTo(x0+8,y0);ctx.quadraticCurveTo(x0+1,y0+10,x0,y1);ctx.lineTo(x1,y1);ctx.quadraticCurveTo(x1-1,y0+10,x1-8,y0);ctx.closePath();ctx.clip();ctx.globalAlpha=a;const d=(n*v+des)%h;for(let y=y0-h+d;y<y1;y+=h)for(let x=x0-(des%w);x<x1;x+=w)ctx.drawImage(im,x,y,w,h);ctx.restore()}
/* olhos que se abrem no escuro: [x,y,tamanho,cor,fase] */
const OLHO=[[164,176,.8,'255,80,50',.1],[318,170,.7,'255,80,50',.55],[210,150,.6,'255,190,70',.8],[276,138,.55,'255,190,70',.33]];
function olhos(n,ox,oy){soma(()=>{for(const[x,y,t,c,f]of OLHO){const q=(n/10400+f)%1,a=q<.05?q/.05:q<.36?1:q<.42?1-(q-.36)/.06:0;if(a<=0||(q*50%5)<.3)continue;const X=ox+x/2+Math.sin(q*22)*1.1,Y=oy+y/2+Math.sin(q*9)*.6;for(const s of[-1,1]){luz(c,X+s*2.5*t,Y,4.6*t,.5*a);ctx.globalAlpha=a;ctx.fillStyle=`rgb(${c})`;ctx.beginPath();ctx.ellipse(X+s*2.5*t,Y,1.25*t,.72*t,s*.35,0,7);ctx.fill()}}});ctx.globalAlpha=1}
function cach(n){const B=CA,nt=noite(),ox=B.ox,oy=B.oy,cx=ox+120,base=oy+107;ctx.drawImage(IM.cach_fundo,ox,oy,B.w,B.h);
  /* de tempos em tempos a rocha acorda: uma fresta de luz nos dois olhos */{const q=(n%17000)/17000,a=q<.10?q/.10:q<.34?1:q<.42?1-(q-.34)/.08:0,pis=q>.2&&q<.215?.08:1;if(a>0)soma(()=>{for(const s of[-1,1]){const X=cx+s*32.6+Math.sin(n/1900)*.7,Y=oy+37.4;luz('190,60,255',X,Y,15*a,.34*a*pis+.1*nt);ctx.save();ctx.translate(X,Y);ctx.rotate(s*.34);ctx.globalAlpha=a;ctx.fillStyle='#c98aff';ctx.beginPath();ctx.ellipse(0,0,5.4,2.1*a*pis,0,0,7);ctx.fill();ctx.fillStyle='#fbeaff';ctx.beginPath();ctx.ellipse(0,0,2.6,1.2*a*pis,0,0,7);ctx.fill();ctx.fillStyle='#1a0626';ctx.globalCompositeOperation='source-over';ctx.fillRect(-.5,-1.7*a*pis,1,3.4*a*pis);ctx.restore()}});ctx.globalAlpha=1}
  /* a ametista e o ouro chamam lá do escuro */soma(()=>{const p=.5+.5*Math.sin(n/1300);for(const[x,y,r]of[[98,95,17],[143,94,18],[111,94,9]])luz('170,90,255',ox+x,oy+y,r*(.85+.3*p),(.20+.16*p)*(1+nt*.6));luz('255,200,90',cx,oy+104,13,.16+.10*p)});ctx.globalAlpha=1;for(let k=0;k<5;k++){const t=n/1700+k*.31,s=Math.floor(t);faisca(ox+(k<2?98:k<4?143:120)+Math.sin(s*12.9+k)*9,oy+(k===4?103:94)+Math.cos(s*7.3+k)*7,(t%1)*2>1?0:(t%1)*2,k===4?'#ffe48a':'#ead0ff')}ctx.globalAlpha=1;
  olhos(n,ox,oy);
  queda(n,cx-23,cx+23,oy+15,base,.030,.34,1.25,0);queda(n,cx-15,cx+15,oy+14,base,.046,.55,1,21);queda(n,cx-7,cx+7,oy+14,base,.060,.5,.8,40);
  ctx.globalAlpha=1;ctx.drawImage(IM.cach_frente,ox,oy,B.w,B.h);
  /* espuma fria */for(let k=0;k<20;k++){const q=(n/700+k*.241)%1,x=cx-18+k*1.9+Math.sin(k*5.3)*2,y=base-1-Math.sin(q*Math.PI)*(2.4+(k*7%4));ctx.globalAlpha=.7*(1-q*.8);ctx.fillStyle=k%3?'#cfe0e2':'#8fb2ba';ctx.beginPath();ctx.arc(x,y,1+q*1.4,0,7);ctx.fill()}
  /* gotas nas presas */for(const[k,x,y]of[[0,84,66],[1,95,69],[2,145,69],[3,156,66]]){const q=((n+k*910)%3800)/900;if(q<1){ctx.globalAlpha=1;ctx.fillStyle='#cfe8ee';ctx.fillRect(ox+x,oy+y+q*q*34,.7,2)}}
  /* aranha descendo no fio */{const q=(Math.sin(n/2600)+1)/2,x=ox+166,y=oy+61+q*17;ctx.globalAlpha=.75;ctx.strokeStyle='#b8b8c4';ctx.lineWidth=.3;ctx.beginPath();ctx.moveTo(x,oy+60);ctx.lineTo(x,y);ctx.stroke();ctx.globalAlpha=1;ctx.strokeStyle='#0c0a10';ctx.lineWidth=.5;for(let k=0;k<4;k++)for(const s of[-1,1]){const a=.5+k*.42+Math.sin(n/160+k)*.08;ctx.beginPath();ctx.moveTo(x,y+1.4);ctx.lineTo(x+s*2.6*Math.sin(a),y+.4+k*.8);ctx.lineTo(x+s*3.6*Math.sin(a),y+2+k*.9);ctx.stroke()}ctx.fillStyle='#17121c';ctx.beginPath();ctx.ellipse(x,y+2,1.7,2,0,0,7);ctx.fill();ctx.fillStyle='#d8302a';ctx.fillRect(x-.4,y+1.8,.8,.8)}ctx.globalAlpha=1}
function cachAr(n){const B=CA,nt=noite(),cx=B.ox+120,base=B.oy+107;for(const[a,l]of[[cx-70,54],[cx+16,54]]){ctx.save();ctx.beginPath();ctx.rect(a,base-6,l,40);ctx.clip();for(let k=0;k<5;k++){const q=(n/2600+k/5)%1;ctx.globalAlpha=.34*(1-q);ctx.strokeStyle='#cfe4e8';ctx.lineWidth=.7;ctx.beginPath();ctx.ellipse(cx+Math.sin(k*3)*7,base+4+q*9,12+q*30,2.2+q*6,0,0,7);ctx.stroke()}ctx.restore()}
  /* neblina gelada escorrendo da boca e pelas pedras */for(let k=0;k<16;k++){const q=(n/(9500+k*330)+k*.151)%1,a=Math.sin(q*Math.PI)*(.13+.13*nt+(S.chuva?.05:0)),r=14+q*24,l=k%2?1:-1;ctx.globalAlpha=a;ctx.drawImage(brilho(k%4?'186,204,210':'176,160,206'),cx+Math.sin(k*5.7)*30+l*q*(26+k*3)-r,base+3-Math.sin(k*2.1)*7+q*10-r*.42,r*2,r*.84)}
  /* morcegos saindo dos olhos e da boca */const m=Math.max(nt,.0);if(m>.05)for(let k=0;k<9;k++){const q=(n/5600+k*.137)%1,o=k%3,x0=o===0?-32:o===1?32:0,y0=o===2?86:38,x=cx+x0+Math.sin(q*7+k*2)*(8+q*84),y=B.oy+y0-q*96+Math.sin(n/300+k)*4,w=Math.abs(Math.sin(n/70+k))*3+1.4;ctx.globalAlpha=Math.min(1,q*8,(1-q)*5)*m;ctx.fillStyle='#120c1c';ctx.beginPath();ctx.moveTo(x,y+1);ctx.quadraticCurveTo(x-w*.6,y-w*.7,x-w*1.5,y-.3);ctx.lineTo(x-w*.7,y+.6);ctx.lineTo(x,y+2);ctx.lineTo(x+w*.7,y+.6);ctx.lineTo(x+w*1.5,y-.3);ctx.quadraticCurveTo(x+w*.6,y-w*.7,x,y+1);ctx.fill()}
  /* luz-errante vagando de noite */if(nt>.2)soma(()=>{for(let k=0;k<2;k++){const t=n/4200+k*3.1,x=cx+Math.sin(t)*62+Math.sin(t*2.3)*12,y=base-14+Math.cos(t*1.4)*12;luz('120,220,255',x,y,11,.5*nt*(.8+.2*Math.sin(n/170+k)));luz('230,250,255',x,y,3,.9*nt)}});ctx.globalAlpha=1}
/* ---------- convite ---------- */
const C1=T('Entrar na mina','Enter the mine'),C2=T('Entrar na caverna','Enter the cave');
function convite(x,y,s,n,a){const b=Math.sin(n/330)*1.6;ctx.save();ctx.globalAlpha=a;ctx.font='800 7.4px "Fira",sans-serif';const w=ctx.measureText(s).width+18;y+=b;ctx.fillStyle='#3a1c06';ctx.beginPath();ctx.roundRect(x-w/2-1.4,y-9.4,w+2.8,19,9);ctx.fill();const G=ctx.createLinearGradient(0,y-8,0,y+8);G.addColorStop(0,'#ffe894');G.addColorStop(1,'#f0a830');ctx.fillStyle=G;ctx.beginPath();ctx.roundRect(x-w/2,y-8,w,16,8);ctx.fill();ctx.fillStyle='#4a2408';ctx.textAlign='center';ctx.fillText(s,x,y+2.6);ctx.fillStyle='#f0a830';ctx.beginPath();ctx.moveTo(x-4,y+9);ctx.lineTo(x+4,y+9);ctx.lineTo(x,y+14);ctx.fill();ctx.restore()}
const perto=(x,y,r)=>Math.max(0,Math.min(1,(r-Math.hypot(S.px-x,S.py-y))/26));
const _mv=desenharMinaVelha;desenharMinaVelha=function(){if(IM.mina_fundo&&IM.mina_frente)return;return _mv.apply(this,arguments)};
{const _cb=cavernaBoca39;cavernaBoca39=function(){if(IM.cach_fundo&&IM.cach_frente&&IM.lencol)return;return _cb.apply(this,arguments)}}
{const _dc=desenharColeta;desenharColeta=function(now,list){const r=_dc.apply(this,arguments);if(MAP!==MATA&&MAP!==SERRA)return r;carrega();const n=performance.now(),ve=(B,m)=>camX<B.ox+B.w+m&&camX+VW>B.ox-m&&camY<B.oy+B.h+m&&camY+VH>B.oy-m;
  const seg=(b,f)=>list.push({b,d:()=>{ctx.save();try{f(n)}catch(e){avisoFalha('gruta171: '+e.message)}finally{ctx.restore();ctx.globalAlpha=1}}});
  if(MAP===MATA&&IM.mina_fundo&&IM.mina_frente&&ve(MN,40)){seg(MN.b,mina);seg(1e6+1,minaAr);const a=perto(616,540,66);if(a>0&&!CENA)seg(1e6+4,()=>convite(616,MN.oy+32,tr(C1),n,a))}
  if(MAP===SERRA&&IM.cach_fundo&&IM.cach_frente&&IM.lencol&&ve(CA,40)){seg(CA.b,cach);seg(CA.b+.5,cachAr);const a=perto(304,214,70);if(a>0&&!CENA)seg(1e6+4,()=>convite(304,CA.oy+68,tr(C2),n,a))}return r}}
/* a luz delas alcança o chão e quem chega perto */
{const _l=lightsList;lightsList=function(){const M=_l.apply(this,arguments),nt=noite();if(nt<=0)return M;const q=(x,y,r,i,c)=>M.push([x*AR,y*AR,r*AR,i*nt,c]);if(MAP===MATA&&Math.abs(S.px-616)<330&&Math.abs(S.py-500)<260){const f=.92+.05*Math.sin(performance.now()/190);q(MN.ox+47,MN.oy+97,56*f,.8,[1.25,.74,.38]);q(MN.ox+132,MN.oy+98,56*f,.8,[1.25,.74,.38]);q(616,MN.oy+112,48,.6,[1.2,.72,.36])}
  if(MAP===SERRA&&Math.abs(S.px-304)<340&&Math.abs(S.py-190)<260){q(304,CA.oy+96,74,.62,[.72,.62,1.2]);q(271,CA.oy+38,30,.4,[.8,.4,1.2]);q(337,CA.oy+38,30,.4,[.8,.4,1.2])}return M}}
window.__g171={IM,MN,CA};
}
