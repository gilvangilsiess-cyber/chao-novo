/* ================= DECO 64: objetos postos à mão no sítio e nas casas de cada lugar =================
   A vila já tinha os seus (bancos, canteiros, horta, barris). Agora o sítio e as casas da serra, da mata e da praia também:
   caixa de correio, vasos de flor, lenha empilhada, barril de chuva, caixotes, cesto, ervas, covos de pesca.
   Cada coisa ocupa um ladrilho (não dá pra atravessar), nunca na frente de porta nem em cima de caminho. */
const DECO64=[];
const DD64={};
function spr64(t,e){const k=t+'_'+e;if(DD64[k])return DD64[k];let c=null;
  const CASCA=['#3a2414','#5a3820','#7a5030','#9a6a40','#b88a58'],FERRO=['#2a2a30','#4a4a54'];
  if(t==='vaso'||t==='ervas'){const FL=t==='ervas'?null:e===0?['#ff8ab0','#ffd0e0']:e===1?['#ffd23a','#fff4a0']:e===2?['#ff7a3a','#ffc08a']:null,V=['#7a3a1e','#a4502a','#c46a3a','#dc8a52'];
    c=px50(14,18,(set,rnd)=>{for(let y=10;y<18;y++){const w=y<11?6:5-(y-11)*.25;for(let x=Math.round(7-w);x<=Math.round(6+w);x++)set(x,y,V[y===10?3:x<5?2:x>9?0:1])}
      const G=e===3?['#2e5a3e','#3e7050','#507e5e']:['#2e6a24','#3e8a2c','#5aa63a'];
      for(let k=0;k<(t==='ervas'?9:7);k++){const x0=3+Math.round(rnd(k+3)*8),h=3+Math.round(rnd(k+9)*(t==='ervas'?7:5));for(let s=0;s<h;s++)set(x0+(s>h/2?(k%2?1:-1):0),9-s,G[s<2?0:s<h-1?1:2])}
      if(FL)for(let k=0;k<4;k++){const x=3+Math.round(rnd(k+20)*8),y=2+Math.round(rnd(k+30)*4);set(x,y,FL[0]);set(x+1,y,FL[0]);set(x,y-1,FL[1]);set(x,y+1,FL[0])}
      if(t==='ervas'){set(5,3,'#e8e0ff');set(9,4,'#e8e0ff')}})}
  else if(t==='barril'){c=px50(14,18,(set)=>{for(let y=3;y<18;y++){const b=1.2*Math.sin((y-3)/14*Math.PI);for(let x=Math.round(2-b);x<=Math.round(11+b);x++){const u=(x-2+b)/(9+2*b);set(x,y,CASCA[u<.2?2:u<.6?3:u<.85?2:1])}
      if(y===5||y===15||y===10)for(let x=Math.round(2-b);x<=Math.round(11+b);x++)set(x,y,FERRO[x<7?1:0])}
    for(let x=3;x<11;x++){set(x,2,CASCA[1]);set(x,3,'#2e5a7a')}set(5,3,'#6aa0c8');set(8,3,'#4a7aa0')})}
  else if(t==='caixotes'){c=px50(16,18,(set)=>{const cx=(x0,y0,w,h)=>{for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++){const bd=x===x0||x===x0+w-1||y===y0||y===y0+h-1;set(x,y,bd?CASCA[1]:((y-y0)%3===0?CASCA[2]:CASCA[3]))}for(let k=1;k<w-1;k++)set(x0+k,y0+Math.round(k*(h-1)/(w-1)),CASCA[1])};
    cx(1,9,9,8);cx(7,10,8,7);cx(3,2,8,8)})}
  else if(t==='lenha'){c=px50(16,14,(set)=>{const tora=(x,y)=>{for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){if(dx*dx+dy*dy>5)continue;const r=dx*dx+dy*dy;set(x+dx,y+dy,r>3?CASCA[1]:r>1?'#c8a070':'#e0c090')}set(x,y,'#a07a50')};
    for(let k=0;k<4;k++)tora(2+k*4,11);for(let k=0;k<3;k++)tora(4+k*4,7);for(let k=0;k<2;k++)tora(6+k*4,3);if(e===3)for(let x=3;x<14;x++)set(x,1+(x%3===0?0:1),'#f4f8fc')})}
  else if(t==='correio'){c=px50(12,22,(set)=>{for(let y=9;y<22;y++){set(5,y,CASCA[2]);set(6,y,CASCA[3])}for(let y=3;y<10;y++)for(let x=1;x<11;x++){const bd=x===1||x===10||y===9;set(x,y,bd?'#6a1a14':y<5?'#d84a3a':'#b83226')}
    for(let x=2;x<10;x++)set(x,3,'#e86a5a');set(1,6,'#2a2a30');for(let y=1;y<6;y++)set(10,y,'#3a3a40');set(9,1,'#ffd23a');set(9,2,'#ffd23a');set(8,1,'#ffd23a')})}
  else if(t==='cesto'){c=px50(14,12,(set)=>{for(let y=5;y<12;y++)for(let x=1;x<13;x++){if(y===11&&(x<2||x>11))continue;set(x,y,((x+y)%2)?'#b88a48':'#946a34')}for(let x=1;x<13;x++)set(x,5,'#7a5428');
    const F=e===2?['#e4922a','#c84a28']:e===3?['#c8b090','#a89070']:['#d8283a','#f0c030'];for(let k=0;k<5;k++){const x=3+k*2,y=4-(k%2);set(x,y,F[k%2]);set(x+1,y,F[k%2]);set(x,y-1,F[k%2])}})}
  else if(t==='covo'){c=px50(16,16,(set)=>{for(let y=4;y<15;y++)for(let x=2;x<14;x++){const dx=(x-8)/6,dy=(y-9.5)/5.5;if(dx*dx+dy*dy>1)continue;set(x,y,((x+y)%3===0)?'#6a4a2a':(x%2?'#c8a878':'#a88858'))}
    for(let y=5;y<14;y++){set(2,y,'#4a3a2a')}for(let x=0;x<4;x++)set(13+x%2,3+x,'#e8e0c8');set(12,2,'#d83a2a');set(13,2,'#ffffff')})}
  return DD64[k]=c}
/* lugares: o sítio, a cabana do Jacó, a base da Íris, a casa da Jurema, a casa do Nonato */
function poeDeco64(){DECO64.length=0;
  const livre=(M,x,y)=>{if(!M||!M.g)return false;const i=idx(x,y),g=M.g[i];if(!(g==='g'||g==='h'||g==='c'||g==='a'))return false;if(M.o[i])return false;if(M===S&&S.crops&&S.crops[i])return false;
    if(M===S&&BUILD.some(b=>x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h))return false;return true};
  const poe=(M,x,y,t)=>{if(livre(M,x,y))DECO64.push({M,x,y,t})};
  /* sítio: em volta da casa */try{const c=BUILD.find(b=>b.id==='casa');if(c){const pt=c.x+(c.w>>1),fy=c.y+c.h;
    const alt=(L,t)=>{for(const[x,y]of L)if(livre(S,x,y)&&!DECO64.some(d=>d.M===S&&Math.abs(d.x-x)+Math.abs(d.y-y)<1)){DECO64.push({M:S,x,y,t});return}};
    poe(S,pt-2,fy,'vaso');poe(S,pt+2,fy,'vaso');alt([[c.x-1,fy-1],[c.x-1,fy-2],[c.x-2,fy-1],[c.x-1,fy],[c.x-2,fy]],'lenha');alt([[c.x+c.w,fy-1],[c.x+c.w,fy-2],[c.x+c.w,fy-3]],'barril');
    alt([[c.x+c.w+1,fy],[c.x+c.w+2,fy],[c.x+c.w,fy]],'correio');alt([[c.x-2,fy-2],[c.x-3,fy-1],[c.x-2,fy-3],[c.x-3,fy]],'caixotes');alt([[c.x+c.w+1,fy-2],[c.x+c.w+2,fy-1],[c.x+c.w+1,fy-3]],'cesto')}}catch(e){}
  try{for(const id in CASAS_ESP){const C=CASAS_ESP[id],M=C.mapa();if(!M)continue;const pt=C.x+(C.w>>1),fy=C.y+C.h;
    const kit={jaco:['lenha','barril','vaso'],iris:['caixotes','barril','caixotes'],jurema:['ervas','cesto','ervas'],nonato:['covo','barril','cesto']}[id]||['vaso','barril','vaso'];
    poe(M,C.x-1,fy-1,kit[0]);poe(M,C.x+C.w,fy-1,kit[1]);poe(M,pt-2,fy,kit[2]);if(id==='jurema'||id==='jaco')poe(M,pt+2,fy,kit[2])}}catch(e){}}
let DECOK64='';
setInterval(()=>{try{const k=(S.est||0)+'|'+(S.nomeFazenda||'')+'|'+((BUILD||[]).length);if(k!==DECOK64){DECOK64=k;poeDeco64()}}catch(e){}},2500);
try{poeDeco64()}catch(e){}
{const _sol=solid;solid=function(tx,ty){for(const d of DECO64)if(d.M===MAP&&d.x===tx&&d.y===ty)return true;return _sol.apply(this,arguments)}}
{const _dc=desenharColeta;desenharColeta=function(now,list){const r=_dc.apply(this,arguments);try{for(const d of DECO64){if(d.M!==MAP)continue;const im=spr64(d.t,S.est);if(!im)continue;const w=im.width/AR,h=im.height/AR,X=d.x*TS+8-w/2,Y=d.y*TS+15-h;
  list.push({b:d.y*TS+15,d:()=>{ctx.fillStyle='rgba(30,20,10,.28)';ctx.beginPath();ctx.ellipse(d.x*TS+8,d.y*TS+14.5,w*.42,2,0,0,7);ctx.fill();if(d.t==='vaso'||d.t==='ervas')sway(im,X,Y,Y+h,.015,d.x+d.y,now);else D(im,X,Y)}})}}catch(e){}return r}}
/* se a pessoa plantar, arar ou construir no lugar, o objeto some (o jogador manda no sítio) */
{const _u=usar;usar=function(tx,ty){try{if(MAP===S){const k=DECO64.findIndex(d=>d.M===S&&d.x===tx&&d.y===ty);if(k>=0&&((S.inv[S.sel]||{}).id==='pick')){const d=DECO64[k];DECO64.splice(k,1);S.flags.deco64x=(S.flags.deco64x||[]).concat([d.x+','+d.y]);toast('Você tirou isso do lugar.');return}}}catch(e){}return _u.apply(this,arguments)}}
{const _p=poeDeco64;poeDeco64=function(){_p();try{const X=new Set((S.flags&&S.flags.deco64x)||[]);for(let i=DECO64.length-1;i>=0;i--){const d=DECO64[i];if(d.M===S&&X.has(d.x+','+d.y))DECO64.splice(i,1)}}catch(e){}}}
