/* ================= CENA 50: cenas com o mundo à vista + casamento encenado de verdade ================= */
document.head.insertAdjacentHTML('beforeend',`<style>
body.cine #mTalk{background:linear-gradient(to top,rgba(0,0,0,.55),rgba(0,0,0,0) 45%)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;align-items:flex-end!important;padding-bottom:calc(9vh + 6px)!important}
</style>`);
/* ---------- lugares: celebrante na porta, casal sob o arco, convidados dos dois lados e descendo a escada ---------- */
{const VAGAS=[[32.6,8.4,'right'],[37.4,8.4,'left'],[32.5,9.5,'right'],[37.5,9.5,'left'],[31.4,8.5,'right'],[38.6,8.5,'left'],[31.3,9.55,'right'],[38.7,9.55,'left'],
  [33.5,12.5,'up'],[36.5,12.5,'up'],[32.4,12.5,'up'],[37.6,12.5,'up'],[31.3,12.55,'up'],[38.7,12.55,'up'],[30.2,12.6,'up'],[39.8,12.6,'up'],
  [33.0,13.5,'up'],[37.0,13.5,'up'],[31.9,13.55,'up'],[38.1,13.55,'up'],[30.8,13.6,'up'],[39.2,13.6,'up'],[34.2,14.0,'up'],[35.8,14.0,'up']];
  EU_POS[0]=34.4;EU_POS[1]=9.2;PAR_POS[0]=35.6;PAR_POS[1]=9.2;
  const _lc=lugarCasamento;lugarCasamento=function(id){const R=ROM();if(id===R.par)return[PAR_POS[0],PAR_POS[1],'left'];
    if(id===(R.par==='antonio'?'rosa':'antonio'))return[35.0,8.3,'down'];
    const L=NPCS.map(n=>n.id).filter(x=>x!==R.par&&x!==(R.par==='antonio'?'rosa':'antonio'));const k=L.indexOf(id);if(k>=0&&k<VAGAS.length)return VAGAS[k];return _lc.apply(this,arguments)}}
/* ---------- arte: arco de flores, tapete, vasos ---------- */
function px50(W,H,fn){const B=new Array(W*H).fill(null),hx=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
  const set=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<W&&y<H)B[y*W+x]=typeof c==='string'?hx(c):c};
  const rnd=k=>{const v=Math.sin(k*91.7)*43758.5;return v-Math.floor(v)};fn(set,rnd);
  const out=B.slice();for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(B[y*W+x])continue;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<W&&Y<H&&B[Y*W+X]){const v=B[Y*W+X];out[y*W+x]=[v[0]*.3|0,v[1]*.28|0,v[2]*.28|0];break}}}
  return blit33(tela33(W,H),W,H,out)}
const FLOR50=[['#ff8aa8','#ffc8d6','#d8506e'],['#ffffff','#fff6e8','#d8d0c0'],['#ffd23a','#fff08a','#d8a018'],['#c8a0ff','#e8d8ff','#9a70d8']];
const ARCO50=px50(40,40,(set,rnd)=>{
  for(const x0 of[3,35]){for(let y=10;y<40;y++){set(x0,y,'#f4efe4');set(x0+1,y,'#ffffff');set(x0+2,y,'#d8d0c0')}set(x0-1,39,'#d8d0c0');set(x0+3,39,'#d8d0c0')}
  for(let a=0;a<=60;a++){const t=a/60*Math.PI,x=20-Math.cos(t)*16.5,y=12-Math.sin(t)*9;for(let d=-1;d<=1;d++)set(x,y+d,d<0?'#ffffff':d>0?'#c8c0b0':'#f0eadc')}
  for(let k=0;k<70;k++){const t=rnd(k)*Math.PI,r=16.5+(rnd(k+99)-.5)*4,x=20-Math.cos(t)*r,y=12-Math.sin(t)*(9+(rnd(k+7)-.5)*4);
    if(k%3===0){set(x,y,'#3c7a2e');set(x+1,y,'#5aa040');set(x,y+1,'#2a5a20')}else{const F=FLOR50[k%4];set(x,y,F[0]);set(x+1,y,F[0]);set(x,y+1,F[0]);set(x+1,y+1,F[2]);set(x,y,F[1])}}
  for(let k=0;k<26;k++){const s=k%2?35:3,y=14+rnd(k+3)*20,x=s+(rnd(k+5)-.5)*4+1;if(k%3===0){set(x,y,'#3c7a2e');set(x,y+1,'#5aa040')}else{const F=FLOR50[(k+1)%4];set(x,y,F[0]);set(x+1,y,F[2]);set(x,y-1,F[1])}}
  for(const x0 of[6,33])for(let y=13;y<24;y++){set(x0+Math.sin(y*.7)*.8,y,'#ffffff');set(x0+Math.sin(y*.7)*.8+1,y,'#e8e0f0')}
  set(19,1,'#ff8aa8');set(20,1,'#ffc8d6');set(21,1,'#ff8aa8');set(20,2,'#d8506e')});
const VASO50=px50(12,18,(set,rnd)=>{for(let y=11;y<18;y++){const w=y<13?5:4-(y-13)*.25;for(let x=-w;x<=w;x++)set(6+x,y,x<-w*.3?'#e0905a':x>w*.4?'#9a4a24':'#c06a3a')}for(let x=0;x<12;x++)set(x,11,'#e8a070');
  for(let k=0;k<16;k++){const x=2+rnd(k)*8,y=2+rnd(k+40)*8;if(k%4===0){set(x,y+2,'#3c7a2e');set(x,y+3,'#5aa040')}else{const F=FLOR50[k%4];set(x,y,F[0]);set(x+1,y,F[2]);set(x,y+1,F[2]);set(x+1,y+1,F[1])}}});
function tapete50(){const x0=34.45*TS,x1=35.55*TS,y0=9.55*TS,y1=13.1*TS;ctx.fillStyle='#7a1418';ctx.fillRect(x0,y0,x1-x0,y1-y0);ctx.fillStyle='#b8242a';ctx.fillRect(x0+1,y0,x1-x0-2,y1-y0);
  ctx.fillStyle='#e0b040';ctx.fillRect(x0+1.5,y0,.6,y1-y0);ctx.fillRect(x1-2.1,y0,.6,y1-y0);ctx.fillStyle='rgba(255,255,255,.08)';ctx.fillRect(x0+3,y0,4,y1-y0);
  for(let k=0;k<22;k++){const x=x0+2+((k*37)%14)*(x1-x0-4)/14,y=y0+((k*53)%57)*(y1-y0)/57;ctx.fillStyle=FLOR50[k%4][0];ctx.fillRect(x,y,1,.8)}}
{const _df=desenharFesta;desenharFesta=function(list,now){const r=_df.apply(this,arguments);try{
  if(MAP===VILA&&typeof FESTA_CASAMENTO!=='undefined'&&(CERIMONIA||FESTA_CASAMENTO)){
    list.push({b:-1e9,d:tapete50});
    list.push({b:9.4*TS,d:()=>D(ARCO50,35.0*TS-20,9.55*TS-40)});
    for(const[x,y]of[[33.7,10.0],[36.3,10.0],[33.7,12.6],[36.3,12.6]])list.push({b:y*TS,d:()=>D(VASO50,x*TS-6,y*TS-18)})}}catch(e){}return r}}
{const _bn=bolhaNPC;bolhaNPC=function(){if(typeof CERIMONIA!=='undefined'&&CERIMONIA)return;return _bn.apply(this,arguments)}}
setInterval(()=>{try{const on=typeof CERIMONIA!=='undefined'&&CERIMONIA;for(const id in NST){const st=NST[id];if(on&&!st.talking){st.talking=true;st.t50=1}else if(!on&&st.t50){st.talking=false;delete st.t50}}}catch(e){}},200);
/* ---------- festas: cada morador com seu lugar (roda em volta da fogueira; arco em volta da mesa de dia) ---------- */
const VAGA_FESTA50={};
function vagasFesta50(noite){const k=noite?'n':'d';if(VAGA_FESTA50[k])return VAGA_FESTA50[k];const M0=MAP;MAP=VILA;const L=[];
  try{const livre=(x,y)=>!solid(Math.floor(x),Math.floor(y))&&!solid(Math.floor(x+.3),Math.floor(y))&&!solid(Math.floor(x-.3),Math.floor(y));
    if(noite){const cx=FOGO[0]+.5,cy=FOGO[1]+.7;for(const r of[2.3,3.4,4.5]){const n=Math.round(r*4.2);for(let j=0;j<n;j++){const a=j/n*Math.PI*2+r,x=cx+Math.cos(a)*r*1.15,y=cy+Math.sin(a)*r*.8;if(livre(x,y))L.push([x,y])}}}
    else{const cx=16.5,cy=12.6;const C=[];for(let y=10.8;y<=16.2;y+=1.05)for(let x=10.6;x<=22.4;x+=1.1){const xx=x+((y*10|0)%2?.5:0);if(livre(xx,y)&&!MESA.concat(BANCA).some(([a,b])=>Math.abs(a+.5-xx)<1&&Math.abs(b+.5-y)<1))C.push([xx,y,Math.hypot(xx-cx,(y-cy)*1.3)])}C.sort((a,b)=>a[2]-b[2]);for(const c of C)L.push([c[0],c[1]])}}catch(e){}
  MAP=M0;return VAGA_FESTA50[k]=L}
{const _nt=npcTarget;npcTarget=function(n){try{const f=typeof festaAgora==='function'&&festaAgora();if(f&&!(typeof CERIMONIA!=='undefined'&&(CERIMONIA||FESTA_CASAMENTO))){const noite=f.id==='fogueira',base=SPOTS[noite?'noite':'dia'];
  if(!base[n.id]){const V=vagasFesta50(noite),ids=NPCS.map(x=>x.id).filter(x=>!base[x]),k=ids.indexOf(n.id);if(k>=0&&k<V.length)return V[k]}}}catch(e){}return _nt.apply(this,arguments)}}

/* não dá mais pra "entrar" andando atrás do telhado das casas da praia, serra e mata */
{const _sol=solid;solid=function(tx,ty){try{if(typeof CASAS_ESP!=='undefined')for(const id in CASAS_ESP){const C=CASAS_ESP[id];if(C.mapa()!==MAP)continue;const topo=Math.ceil(((C.y+C.h)*TS-C.alt)/TS)+1;if(ty>=topo&&ty<C.y&&tx>=C.x&&tx<C.x+C.w)return true}
  if(typeof LIT!=='undefined'&&MAP===LIT&&ty===29&&tx>=20&&tx<=23)return true}catch(e){}return _sol(tx,ty)}}
/* o mesmo vale pra todas as casas da vila e pra casa do sítio: atrás do telhado não se anda */
const TOPO50=new Map();
function linhasTopo50(b){if(TOPO50.has(b))return TOPO50.get(b);let n=0;try{const img=ART[b.spr+'0']||ART[b.spr];if(img&&img.height){const alt=img.height/AR;n=Math.max(0,Math.ceil((alt-b.h*TS)/TS-.35))}}catch(e){}if(n)TOPO50.set(b,n);return n}
{const _sol=solid;solid=function(tx,ty){try{if(MAP===VILA&&VILA.build){for(const b of VILA.build){if(!b.spr||b.spr==='_'||b.w<2)continue;if(tx<b.x||tx>=b.x+b.w||ty>=b.y)continue;const n=linhasTopo50(b);if(n&&ty>=b.y-n)return true}}
  else if(MAP===S&&ty===2&&tx>=5&&tx<=9)return true}catch(e){}return _sol(tx,ty)}}
