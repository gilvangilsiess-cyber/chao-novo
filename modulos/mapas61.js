/* ================= MAPAS 61: cada lugar com cara própria =================
   Antes, todo mapa era grama verde cercada pelo mesmo pinheiral. Agora cada um tem a sua vegetação, o seu chão e a sua borda:
   · Sítio e Vila: o pinheiral de araucária de sempre (é a casa).
   · Mata: mata fechada de folha larga, escura e alta.
   · Serra, Alto e Trilha dos Tropeiros: paredões de pedra com musgo, araucárias soltas no campo de altitude.
   · Rio e Praia: restinga, coqueiros e arbustos baixos.
   · Brejo: taboa alta, árvores secas e chão encharcado.
   E menos árvore "de enchimento" no meio dos mapas: o que fica é bosque pensado, não poeira verde. */
const hz61=(x,y)=>((x*73856093)^(y*19349663))>>>0;
/* ---------- desenhos novos ---------- */
const ROCHA61={},TABOA61={},SECA61={};
function rocha61(v,e){const k=v+'_'+e;if(ROCHA61[k])return ROCHA61[k];
  const R=['#4e4a44','#5e5850','#726a60','#878074','#a09888','#b8b0a2'],MU=e===3?['#dfe6ec','#f2f6fa','#ffffff']:e===2?['#6a6a2a','#7e7a32','#948c3e']:['#3e6224','#4e742c','#628a36'];
  return ROCHA61[k]=px50(18,28,(set,rnd)=>{const topo=x=>7+Math.round(Math.sin(x*.7+v*2.1)*2+Math.sin(x*1.9+v)*1.2+(x<3||x>14?3:0));
    for(let x=1;x<17;x++){const t0=topo(x);for(let y=t0;y<28;y++){const lx=(x-1)/15,ly=(y-t0)/(28-t0);let c=lx<.25?3:lx<.6?2:lx<.85?1:0;if(y-t0<2)c=Math.min(5,c+2);if(ly>.8)c=Math.max(0,c-1);
      if(rnd(x*31+y*7+v*13)<.07)c=Math.max(0,c-2);set(x,y,R[c])}
      /* rachaduras */if((x+v)%5===0)for(let y=t0+4;y<26;y++)if(rnd(x+y*3+v)<.75)set(x+(y%3===0?1:0),y,R[0]);
      /* musgo ou neve por cima */const m=e===3?3:2;for(let y=t0;y<t0+m;y++)set(x,y,MU[Math.min(2,(y-t0)+(rnd(x*5+v)<.4?1:0))]);if(e!==3&&rnd(x*9+v*3)<.35)set(x,t0+m,MU[0])}
    /* camada: uma linha horizontal de estrato */const ye=17+(v%3);for(let x=2;x<16;x++)if(rnd(x*11+v)<.8)set(x,ye,R[1])})}
function taboa61(v,e){const k=v+'_'+e;if(TABOA61[k])return TABOA61[k];
  const G=e===3?['#8a7a54','#a8946a','#c4ae84']:e===2?['#7a7a32','#949040','#aca852']:['#2e5a1e','#3e7428','#56902e'],CAB=['#4a2c18','#6a3e22','#8a5430'];
  return TABOA61[k]=px50(18,32,(set,rnd)=>{const n=8+(v%3);for(let b=0;b<n;b++){const x0=2+Math.round(rnd(b*7+v)*13),h=14+Math.round(rnd(b*3+v*5)*15),cv=(rnd(b+v*11)-.5)*.35;
      for(let t=0;t<h;t++){const y=31-t,x=x0+cv*t*t/h;set(x,y,G[t<h*.3?0:t<h*.75?1:2]);if(t<h*.5&&b%2)set(x+1,y,G[0])}
      if(b%3===0&&h>18){const y=31-h+2,x=x0+cv*h;for(let q=0;q<5;q++){set(x,y+q,CAB[q<1?2:q<4?1:0]);set(x+1,y+q,CAB[q<1?1:0])}set(x,y-1,G[1]);set(x,y-2,G[1])}}})}
function seca61(v){if(SECA61[v])return SECA61[v];const C=['#3a3430','#4e4640','#665c54','#807468','#9a8e80'],LQ=['#7a8a6a','#94a482'];
  return SECA61[v]=px50(32,46,(set,rnd)=>{const cx=16,base=45,tH=30+v*3;
    for(let y=base;y>base-tH;y--){const k=(base-y)/tH,w=2.6*(1-k*.55)+(y>base-3?2:0),lean=Math.sin(k*2.4+v)*2;for(let x=Math.floor(cx-w+lean);x<=Math.ceil(cx+w+lean);x++){const u=(x-(cx+lean-w))/(2*w+.01);set(x,y,C[u<.25?0:u<.5?1:u<.8?2:3])}}
    const gal=[[base-tH*.55,-1,9],[base-tH*.7,1,8],[base-tH*.85,-1,6],[base-tH*.45,1,7]].slice(0,2+(v%3));
    for(const[y0,sd,len]of gal){let x=cx+Math.sin(((base-y0)/tH)*2.4+v)*2,y=y0;for(let t=0;t<len;t++){x+=sd*.9;y-=.55+(t>len*.5?.3:0);set(x,y,C[t<len*.5?1:2]);if(t===len-3){set(x+sd,y-1,C[2]);set(x+sd*2,y-2,C[3])}}
      if(v%2===0){set(x-sd,y+1,LQ[0]);set(x-sd,y+2,LQ[1]);set(x-sd,y+3,LQ[0])}}
    /* topo quebrado */const ty=base-tH;set(cx-1,ty,C[3]);set(cx+1,ty-1,C[2]);set(cx,ty-2,C[3])})}

/* ---------- qual vegetação em qual mapa ---------- */
const ESTILO61=()=>MAP===MATA?'mata':(MAP===SERRA||MAP===ALTO||MAP===TRILHA)?'serra':MAP===LIT?'restinga':MAP===BREJO?'brejo':null;
function arauc61(x,y,X,Y,sh,now,esc){const AS=SPR_ARAUC[S.est===3?1:0];ctx.save();ctx.translate(X+8,Y+16);const k=esc||1.3;ctx.scale(k,k);sway(AS,-14+sh/k,-48,0,.01,x*.7+y*.2,now);ctx.restore()}
function larga61(x,y,X,Y,sh,now,grande,peq){const sp=arv33(hz61(x,y)%6,S.est,grande,peq),w=sp.width/AR,h=sp.height/AR;sway(sp,X+8-w/2+sh,Y+16-h+3,Y+16,grande?.012:.018,x*.7+y*.2,now)}
function arvMapa61(o,x,y,X,Y,sh,now){if(MAP===S&&o==='T'&&S.flags&&S.flags.arauc61===idx(x,y)){const perto=Math.abs(S.px-(X+8))<18&&S.py<Y+14&&S.py>Y-30;ctx.globalAlpha=perto?.55:1;arauc61(x,y,X,Y,sh,now,2.3);ctx.globalAlpha=1;return true}if((MAP===S||MAP===VILA)&&o==='F'&&!arauc(x,y,o)){larga61(x,y,X,Y,sh,now,hz61(x,y)%3!==0,false);return true}const est=ESTILO61();if(!est)return false;const h=hz61(x,y),perto=o!=='F'&&Math.abs(S.px-(X+8))<14&&S.py<Y+14&&S.py>Y-14;ctx.globalAlpha=perto?.5:1;
  try{
  if(est==='mata'){/* mata fechada de folha larga: copas grandes no paredão, árvores médias dentro */if(o==='F')larga61(x,y,X,Y,sh,now,h%3!==0,false);else larga61(x,y,X,Y,sh,now,h%4===0,h%4===3);return true}
  if(est==='serra'){if(o==='F'){(r=>D(r,X+8-r.width/AR/2,Y+20-r.height/AR))(rocha61(h%4,S.est));if(h%7===0)arauc61(x,y,X,Y-6,sh,now,1.15)}else arauc61(x,y,X,Y,sh,now,h%3===0?1.45:1.25);return true}
  if(est==='restinga'){if(o==='F'||h%5>=2){if(h%3===0){if(window.nat177&&nat177('C',x,y,X,Y,sh,now)){ctx.globalAlpha=1;return true}const img=ART['coqueiro'+(h%2)];if(img){sway(img,X-4+sh,Y-24,Y+16,.03,x*.8+y,now,X+8);return true}}larga61(x,y,X,Y,sh,now,false,true)}else if(window.nat177&&nat177('C',x,y,X,Y,sh,now)){}else{const img=ART['coqueiro'+(h%2)];if(img)sway(img,X-4+sh,Y-24,Y+16,.03,x*.8+y,now,X+8);else larga61(x,y,X,Y,sh,now,false,true)}return true}
  if(est==='brejo'){if(o==='F'){if(h%6===0)(r=>sway(r,X+8-r.width/AR/2+sh,Y+19-r.height/AR,Y+16,.006,x+y,now))(seca61(h%4));else{const r=taboa61(h%4,S.est);sway(r,X+8-r.width/AR/2+sh,Y+17-r.height/AR,Y+16,.05,x*.9+y*.4,now,X+8)}}
    else{if(h%5<2)(r=>sway(r,X+8-r.width/AR/2+sh,Y+19-r.height/AR,Y+16,.006,x+y,now))(seca61(h%4));else larga61(x,y,X,Y,sh,now,false,true)}return true}
  }finally{ctx.globalAlpha=1}return false}

/* ---------- chão de cada lugar ---------- */
const PG61=(L)=>L.map(p=>p.map(hx3));
SERRA.pg61=PG61([['#3e6a40','#4a7a48','#5a8c52','#6e9e60','#8cb478'],['#3a6a3a','#467a42','#568c4c','#6a9e5a','#86b26e'],['#5e6a3a','#6e7a42','#808a4c','#949c5a','#acb06e'],['#66726a','#748078','#848e86','#969e96','#b4bab2']]);
TRILHA.pg61=PG61([['#5e6a2e','#6e7a34','#80883c','#949848','#acac5a'],['#5a682c','#6a7832','#7c883a','#909846','#a8aa58'],['#7a6a2e','#8c7a34','#9e8a3e','#b29a4a','#c8ae5e'],['#6a6e5c','#787c68','#868a74','#969a84','#b0b29e']]);
BREJO.pg61=PG61([['#2e4a26','#38562c','#446232','#52723a','#668646'],['#2a4824','#34542a','#406030','#4e7038','#628444'],['#4a4e24','#56582a','#646430','#747238','#888444'],['#4a5446','#56604e','#626c58','#727a66','#8c927e']]);
LIT.pg61=PG61([['#5a8a32','#6a9a3a','#7caa44','#90ba52','#aacc68'],['#568a30','#649a38','#76aa42','#8aba50','#a4cc66'],['#7a8432','#8c943a','#9ea444','#b0b252','#c8c468'],['#6a7a64','#76866e','#849478','#94a286','#b0bca2']]);

/* ---------- menos árvore de enchimento ---------- */
function rareia61(M,p,seed,poupa){if(!M||!M.o||M.rar61)return;M.rar61=1;const W=M.W||MW,H=M.H||MH;
  for(let y=3;y<H-3;y++)for(let x=3;x<W-3;x++){const i=idx(x,y);if(M.o[i]!=='T')continue;if(poupa&&poupa(x,y))continue;
    /* árvore colada em outra fica (bosque); árvore solta no meio do campo é a que sai */let viz=0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){const o=M.o[idx(x+dx,y+dy)];if(o==='T'||o==='F')viz++}
    const h=Math.sin((x*374761+y*668265+seed)*.0001)*43758.5453,r=h-Math.floor(h);if(r<(viz>=3?p*.35:p)){M.o[i]='';if(M.hp)delete M.hp[i]}}}
try{rareia61(SERRA,.68,61);rareia61(LIT,.55,62);rareia61(TRILHA,.5,63);rareia61(BREJO,.45,64);rareia61(ALTO,.45,65);rareia61(VILA,.35,66);rareia61(MATA,.25,67)}catch(e){console.error(e)}

/* pedra solta demais vira paisagem repetida: menos nos lugares que não são de pedra */
function menosPedra61(M,p,seed){if(!M||!M.o||M.pd61)return;M.pd61=1;const W=M.W||MW,H=M.H||MH;for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++){const i=idx(x,y);if(M.o[i]!=='R')continue;const h=Math.sin((x*91733+y*12011+seed)*.0001)*43758.5;if(h-Math.floor(h)<p){M.o[i]='';if(M.hp)delete M.hp[i]}}}
try{menosPedra61(BREJO,.55,71);menosPedra61(LIT,.4,72);menosPedra61(VILA,.3,73);menosPedra61(TRILHA,.3,74)}catch(e){}
/* restinga: a areia da praia sobe pelo capim em manchas */
try{(function(){const M=LIT,W=M.W,H=M.H;for(let x=1;x<W-1;x++){let top=-1;for(let y=0;y<H;y++)if(M.g[idx(x,y)]==='a'){top=y;break}if(top<0)continue;
  for(let d=1;d<=4;d++){const y=top-d;if(y<2)break;const i=idx(x,y);if(M.g[i]!=='g'||M.o[i]==='F')continue;const h=hz61(x*3,y*7)%100;if(h<[0,85,60,35,15][d])M.g[i]='a'}}})()}catch(e){}
/* ---------- detalhes do chão que dão o clima (sem bloquear passagem) ---------- */
const TUFO61={},FLOR61={};
function tufo61(v,e){const k=v+'_'+e;if(TUFO61[k])return TUFO61[k];const G=e===3?['#8a7a54','#a8946a','#c4ae84']:e===2?['#7a7a32','#949040','#aca852']:['#2e5a1e','#3e7428','#56902e'];
  return TUFO61[k]=px50(12,16,(set,rnd)=>{for(let b=0;b<5+v%2;b++){const x0=2+Math.round(rnd(b*5+v)*8),h=6+Math.round(rnd(b*3+v)*8),cv=(rnd(b+v)-.5)*.5;for(let t=0;t<h;t++)set(x0+cv*t*t/h,15-t,G[t<h*.4?0:t<h*.8?1:2])}if(v%2===0&&e!==3){set(6,4,'#6a3e22');set(6,5,'#4a2c18');set(6,6,'#4a2c18')}})}
function flor61(v,e){const k=v+'_'+e;if(FLOR61[k])return FLOR61[k];const C=e===3?['#e8eef2','#ffffff']:v%2?['#f0c030','#ffe070']:['#d8d8f0','#ffffff'];
  return FLOR61[k]=px50(10,8,(set,rnd)=>{for(let q=0;q<3;q++){const x=1+q*3+(q===1?0:rnd(q+v)*1|0),y=4+(q%2)*2;set(x,y,C[1]);set(x+1,y,C[0]);set(x,y+1,C[0]);set(x,y-1,'#3e6a2a')}set(4,7,'#4a3a2a')})}
function pedrinha61(v){return FLOR61['p'+v]||(FLOR61['p'+v]=px50(10,7,(set,rnd)=>{const R=['#5e5850','#7a7268','#958c80','#aaa294'];for(let y=2;y<7;y++)for(let x=1;x<9;x++){const dx=(x-4.5)/4,dy=(y-4.5)/2.5;if(dx*dx+dy*dy<1)set(x,y,R[y<4?(x<5?3:2):x<4?1:0])}}))}
{const _dc=desenharColeta;desenharColeta=function(now,list){const r=_dc.apply(this,arguments);try{const est=ESTILO61();if(est&&est!=='mata'&&!MAP.interior){
  const x0=Math.max(0,Math.floor(camX/TS)-1),y0=Math.max(0,Math.floor(camY/TS)-1),x1=Math.min((MAP.W||MW)-1,Math.ceil((camX+SW/AR)/TS)+1),y1=Math.min((MAP.H||MH)-1,Math.ceil((camY+SHh/AR)/TS)+2);
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=idx(x,y);if(MAP.o[i]||MAP.g[i]!=='g')continue;if(MAP.colet&&MAP.colet[i])continue;const h=hz61(x,y),X=x*TS,Y=y*TS;
    if(est==='brejo'){let agua=0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]])if(MAP.g[idx(x+dx,y+dy)]==='w')agua=1;if(agua?h%3!==0:h%11===0){const im=tufo61(h%4,S.est);list.push({b:Y+12+(h%4),d:()=>sway(im,X+2+(h%5),Y+(h%4)-2,Y+12,.05,x+y,now,X+8)})}}
    else if(est==='serra'){if(h%13===0){const im=flor61(h%4,S.est);list.push({b:Y+4,d:()=>D(im,X+3+(h%6),Y+4+(h%5))})}else if(h%17===0){const im=pedrinha61(h%3);list.push({b:Y+6,d:()=>D(im,X+3+(h%5),Y+6+(h%4))})}}
    else if(est==='restinga'){if(h%14===0){const im=tufo61(1+((h>>3)%2)*2,S.est);list.push({b:Y+12,d:()=>sway(im,X+2+(h%5),Y,Y+12,.06,x+y,now,X+8)})}}}}}catch(e){}return r}}

const POCA145={};function poca145(k,f){if(POCA145[k])return POCA145[k];const c=document.createElement('canvas'),g=c.getContext('2d');c.width=44*AR;c.height=24*AR;g.setTransform(AR,0,0,AR,0,0);f(g,22,12);return POCA145[k]=c}
/* poças e lama no brejo (enfeite: dá pra pisar) */
{const _dc=desenharColeta;desenharColeta=function(now,list){const r=_dc.apply(this,arguments);try{if(MAP===BREJO){
  const x0=Math.max(0,Math.floor(camX/TS)-1),y0=Math.max(0,Math.floor(camY/TS)-1),x1=Math.min(BREJO.W-1,Math.ceil((camX+SW/AR)/TS)+1),y1=Math.min(BREJO.H-1,Math.ceil((camY+SHh/AR)/TS)+1);
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=idx(x,y);if(BREJO.o[i]||BREJO.g[i]!=='g')continue;const h=hz61(x*5,y*3);const X=x*TS,Y=y*TS;
    if(h%19===0){const w=10+h%9,hh=4+h%3,cx=X+8,cy=Y+9;list.push({b:Y-6,d:()=>{if(foraTela145(cx-22,cy-12,44,24))return;ctx.drawImage(poca145('a'+w+','+hh+','+h%2+','+S.est,(ctx,cx,cy)=>{ctx.fillStyle='rgba(40,30,16,.55)';ctx.beginPath();ctx.ellipse(cx,cy,w+1.5,hh+1.2,0,0,7);ctx.fill();ctx.fillStyle=S.est===3?'#b8d0dc':'#2e5a6a';ctx.beginPath();ctx.ellipse(cx,cy,w,hh,0,0,7);ctx.fill();
      ctx.fillStyle='rgba(255,255,255,.18)';ctx.fillRect(cx-w*.5,cy-hh*.4,w*.5,.8);if(S.est!==3&&h%2){ctx.fillStyle='#4a8a3a';ctx.beginPath();ctx.ellipse(cx+w*.35,cy+.5,2.2,1.3,0,0,7);ctx.fill();if(S.est<2){ctx.fillStyle='#f4c8d8';ctx.fillRect(cx+w*.35-.5,cy,1,1)}}}),cx-22,cy-12,44,24)}})}
    else if(h%23===0){const w=9+h%7,cx=X+8,cy=Y+10;list.push({b:Y-6,d:()=>{if(foraTela145(cx-22,cy-12,44,24))return;ctx.drawImage(poca145('b'+w,(ctx,cx,cy)=>{ctx.fillStyle='rgba(74,52,30,.5)';ctx.beginPath();ctx.ellipse(cx,cy,w,3.5,0,0,7);ctx.fill();ctx.fillStyle='rgba(50,34,18,.35)';ctx.beginPath();ctx.ellipse(cx-2,cy+.5,w*.5,1.6,0,0,7);ctx.fill()}),cx-22,cy-12,44,24)}})}}}}catch(e){}return r}}
/* a araucária da Marta, perto da cerca do sítio: a maior da serra */
function plantaArauc61(){if(!S||!S.g||!S.flags||S.flags.arauc61!=null)return;for(const[x,y]of[[3,11],[2,11],[3,10],[4,11],[2,12],[3,12],[4,12]]){const i=idx(x,y);if(S.g[i]==='g'&&!S.o[i]&&!(S.crops&&S.crops[i])){S.o[i]='T';S.hp=S.hp||{};S.hp[i]=999;S.flags.arauc61=i;return}}S.flags.arauc61=-1}
setInterval(()=>{try{if(S.nomeFazenda)plantaArauc61()}catch(e){}},3000);
{const _u=usar;usar=function(tx,ty){try{if(MAP===S&&S.flags&&S.flags.arauc61>=0&&idx(tx,ty)===S.flags.arauc61&&((S.inv[S.sel]||{}).id==='axe')){toast('Essa é a araucária que a Marta plantou. Essa ninguém corta.');return}}catch(e){}return _u.apply(this,arguments)}}
