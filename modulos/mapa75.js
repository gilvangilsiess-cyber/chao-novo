/* ================= ABA AQUI (75) =================
   Mapa do lugar em nitidez de celular, com nomes legíveis e sem sobreposição.
   Zoom com os botões + e − (canto inferior direito) e arrastar o dedo para mover. */
(()=>{
const _pa75=pintaAqui32;
const V75=window.__v75={z:1,px:0,py:0,chave:null,drag:null};
const ZMAX75=3;
const botoes75=(W,H)=>[{id:'mais',x:W-26,y:H-70,t:'+'},{id:'menos',x:W-26,y:H-30,t:'−'}];
const cv75=()=>document.getElementById('mp32');
const hit75=(e)=>{const cv=cv75(),r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,W=cv.clientWidth,H=cv.clientHeight;
  for(const b of botoes75(W,H))if(Math.hypot(x-b.x,y-b.y)<=16)return{tipo:'botao',id:b.id,x,y};
  return{tipo:'mapa',x,y}};
const aplicaZoom75=(f,x,y)=>{const z0=V75.z,z1=Math.max(1,Math.min(ZMAX75,z0*f));if(z1===z0)return;V75.z=z1;V75.px*=z1/z0;V75.py*=z1/z0};
let ativo75=false;
const pontos75=()=>{const cv=cv75();if(!cv||ativo75)return;ativo75=true;
  cv.addEventListener('pointerdown',e=>{if(MP32.aba!=='aqui')return;const h=hit75(e);
    if(h.tipo==='botao'){aplicaZoom75(h.id==='mais'?1.5:1/1.5);e.stopImmediatePropagation();return}
    V75.drag={x:e.clientX,y:e.clientY,px:V75.px,py:V75.py};try{cv.setPointerCapture(e.pointerId)}catch(_){}},true);
  cv.addEventListener('pointermove',e=>{if(!V75.drag||MP32.aba!=='aqui')return;V75.px=V75.drag.px+(e.clientX-V75.drag.x);V75.py=V75.drag.py+(e.clientY-V75.drag.y)});
  const solta=()=>{V75.drag=null};cv.addEventListener('pointerup',solta);cv.addEventListener('pointercancel',solta);
};
pintaAqui32=function(cv,g,W,H){const M=MAP.interior?null:MAP;
  if(!M||M.mina){pontos75();return _pa75.apply(this,arguments)}
  pontos75();
  if(V75.chave!==(M.nome||M.g.length+'-'+(M===S?'s':M===VILA?'v':'o'))){V75.chave=(M.nome||M.g.length+'-'+(M===S?'s':M===VILA?'v':'o'));V75.z=1;V75.px=0;V75.py=0}
  const MWx=M.W||(M===S?S.W:M===VILA?VLW:MW),MHx=M.H||(M===S?S.H:M===VILA?VLH:MH),k0=Math.min((W-24)/MWx,(H-24)/MHx),k=k0*V75.z,t=performance.now();
  const lx75=Math.max(0,(MWx*k-W)/2+12),ly75=Math.max(0,(MHx*k-H)/2+12),ox=(W-MWx*k)/2+Math.max(-lx75,Math.min(lx75,V75.px)),oy=(H-MHx*k)/2+Math.max(-ly75,Math.min(ly75,V75.py));
  g.fillStyle='#1d2a17';g.fillRect(0,0,W,H);
  for(let y=0;y<MHx;y++)for(let x=0;x<MWx;x++){const i=idx(x,y),c=M.g[i],o=M.o[i];let col=corTile32(c,o);if((x+y)%2&&(c==='g'||c==='h'))col=c==='g'?'#63923f':'#477636';
    g.fillStyle=col;g.fillRect(ox+x*k,oy+y*k,Math.ceil(k)+1,Math.ceil(k)+1);
    if((c==='w'||c==='q')&&k>=3){const s=Math.sin(t/600+x*.8+y*.5);g.fillStyle=cA('rgba(255,255,255,',.08+.06*s);g.fillRect(ox+x*k+k*.2,oy+y*k+k*.45,k*.6,Math.max(1,k*.12))}}
  const blds=(M===S?BUILD:M.build)||[];MP32.hit=[];
  const ok=blds.filter(b=>b.w&&!b.id.startsWith('placa'));
  for(const b of ok){const bx=ox+b.x*k,by=oy+b.y*k,bw=b.w*k,bh=b.h*k;
    g.fillStyle='rgba(0,0,0,.3)';g.fillRect(bx+1.5,by+2,bw,bh);
    g.fillStyle='#9a4f2c';g.fillRect(bx,by,bw,bh);g.fillStyle='#b8663a';g.fillRect(bx,by,bw,Math.max(1.5,bh*.35));g.strokeStyle='#3a1e0c';g.lineWidth=1;g.strokeRect(bx+.5,by+.5,bw-1,bh-1)}
  /* reserva: saídas, você, para os nomes não cobrirem */
  const fs=Math.max(11,Math.min(15,k*1.25));g.font=`700 ${fs}px Fira,sans-serif`;g.textAlign='left';g.textBaseline='alphabetic';
  const placed=[];const cruza=(r)=>placed.some(p=>r.x<p.x+p.w+6&&r.x+r.w+6>p.x&&r.y<p.y+p.h+3&&r.y+r.h+3>p.y);
  const dentro=(r)=>r.x>=2&&r.y>=2&&r.x+r.w<=W-2&&r.y+r.h<=H-2;
  const px=ox+S.px/TS*k,py=oy+(S.py-6)/TS*k;placed.push({x:px-12,y:py-12,w:24,h:24});
  const saidas=SAIDAS32().filter(e=>e.m===M);
  for(const e of saidas){const cx=ox+(e.x+.5)*k,cy=oy+(e.y+.5)*k;g.font='700 13px Fira,sans-serif';const tx=e.seta+' '+TC72(e.nome),tw=g.measureText(tx).width+16;let lx=cx+(e.dx>0?12:e.dx<0?-12-tw:-tw/2),ly=cy+(e.dy>0?22:e.dy<0?-14:6);lx=Math.max(4,Math.min(W-tw-4,lx));ly=Math.max(16,Math.min(H-4,ly));placed.push({x:lx,y:ly-15,w:tw,h:22})}
  g.font=`700 ${fs}px Fira,sans-serif`;
  /* nomes dos prédios: o maior primeiro; testa 5 lugares e pega o primeiro livre */
  const cand=ok.map(b=>({b,nm:TC72(NOME32[b.id]||b.nome||(/^casa[A-Z]$/.test(b.id)?'Casa':'')),a:b.w*b.h})).filter(o=>o.nm).sort((p,q)=>q.a-p.a);
  const tenta75=(o,fsz)=>{g.font=`700 ${fsz}px Fira,sans-serif`;const bx=ox+o.b.x*k,by=oy+o.b.y*k,bw=o.b.w*k,bh=o.b.h*k,tw=g.measureText(o.nm).width,th=fsz+3,mx=bx+bw/2,my=by+bh/2;
    const opts=[[mx-tw/2,by-6],[mx-tw/2,by+bh+fsz+2],[mx-tw/2,my+fsz*.35],[bx-tw-4,my+fsz*.35],[bx+bw+4,my+fsz*.35],[mx-tw/2,by-fsz-12],[mx-tw/2,by+bh+fsz+14],[bx-tw-10,by-fsz*.5],[bx+bw+10,by-fsz*.5]];
    for(const[x,y]of opts){const r={x:x-2,y:y-fsz-1,w:tw+4,h:th};if(dentro(r)&&!cruza(r))return{x,y,r,fsz}}
    return null};
  for(const o of cand){let pk=tenta75(o,fs);if(!pk)pk=tenta75(o,Math.max(9,fs-2));
    if(!pk){const bx=ox+o.b.x*k,by=oy+o.b.y*k,bw=o.b.w*k;g.font=`700 ${fs}px Fira,sans-serif`;const tw=g.measureText(o.nm).width;pk={x:Math.max(2,Math.min(W-tw-2,bx+bw/2-tw/2)),y:Math.max(fs+2,Math.min(H-3,by-6)),r:{x:0,y:0,w:tw,h:fs+3},fsz:fs}}
    g.font=`700 ${pk.fsz}px Fira,sans-serif`;placed.push(pk.r);g.lineWidth=3.5;g.strokeStyle='rgba(15,8,4,.92)';g.strokeText(o.nm,pk.x,pk.y);g.fillStyle='#fff6e0';g.fillText(o.nm,pk.x,pk.y)}
  /* saídas: pílula dourada com a seta e o destino */
  for(const e of saidas){const cx=ox+(e.x+.5)*k,cy=oy+(e.y+.5)*k;
    g.fillStyle='#f6c65a';g.beginPath();g.arc(cx,cy,Math.max(5,k*.7),0,7);g.fill();g.strokeStyle='#2a1a06';g.lineWidth=1.5;g.stroke();
    g.font='700 13px Fira,sans-serif';const tx=e.seta+' '+TC72(e.nome),tw=g.measureText(tx).width+16;let lx=cx+(e.dx>0?12:e.dx<0?-12-tw:-tw/2),ly=cy+(e.dy>0?22:e.dy<0?-14:6);lx=Math.max(4,Math.min(W-tw-4,lx));ly=Math.max(16,Math.min(H-4,ly));g.fillStyle='rgba(30,18,8,.9)';rr72(g,lx,ly-15,tw,22,7);g.fill();
    g.textAlign='left';g.fillStyle='#ffe08a';g.fillText(tx,lx+8,ly);}
  /* bússola */
  g.fillStyle='rgba(15,22,12,.78)';g.beginPath();g.arc(W-26,26,18,0,7);g.fill();g.fillStyle='#f6c65a';g.font='700 13px Fira,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('N',W-26,15);g.fillStyle='#fff6e0';g.fillText('↑',W-26,30);g.textBaseline='alphabetic';
  /* botões de zoom */
  for(const b of botoes75(W,H)){g.fillStyle='rgba(15,22,12,.78)';g.beginPath();g.arc(b.x,b.y,16,0,7);g.fill();g.strokeStyle='#f6c65a';g.lineWidth=1.5;g.stroke();g.fillStyle='#fff6e0';g.font='700 20px Fira,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(b.t,b.x,b.y+1)}
  g.textBaseline='alphabetic';
  /* legenda: coluna no canto inferior esquerdo, com letra maior */
  g.font='700 11px Fira,sans-serif';g.textAlign='left';const items=[['#2f6f9f','Água'],['#9a4f2c','Prédio'],['#c9a46a','Caminho'],['#f6c65a','Saída'],['#c83a2a','Você']];
  const lw=Math.max(...items.map(([,n])=>g.measureText(TC72(n)).width))+22,lh=items.length*17+10,lxx=6,lyy=H-lh-6;
  g.fillStyle='rgba(15,22,12,.78)';rr72(g,lxx,lyy,lw+10,lh,8);g.fill();
  items.forEach(([c,n],i)=>{const yy=lyy+15+i*17;g.fillStyle=c;g.beginPath();g.arc(lxx+8,yy-4,4,0,7);g.fill();g.fillStyle='#fff6e0';g.fillText(TC72(n),lxx+17,yy)});
  E.k=m185?kE:'';E.leg=[0,Math.max(0,lyy-8),lxx+lw+18,H];E.sai=saidas;vivo75(gT,W,H,ox,oy,k,t,M,dE);
};
/* por cima da parte parada: o que pisca e quem anda */
const EST75={c:document.createElement('canvas'),k:'',v:0,leg:null,sai:[]};
function vivo75(g,W,H,ox,oy,k,t,M,d){const E=EST75,cola=(x,y,x2,y2)=>{const a=Math.floor(x*d),b=Math.floor(y*d),w=Math.min(E.c.width,Math.ceil(x2*d))-a,h=Math.min(E.c.height,Math.ceil(y2*d))-b;if(w>0&&h>0)g.drawImage(E.c,a,b,w,h,a/d,b/d,w/d,h/d)};g.save();g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=false;g.globalAlpha=1;g.drawImage(E.c,0,0);g.restore();
  for(const e of E.sai){const pulse=1+.12*Math.sin(t/400);g.fillStyle='rgba(246,198,90,.25)';g.beginPath();g.arc(ox+(e.x+.5)*k,oy+(e.y+.5)*k,Math.max(8,k*1.2)*pulse,0,7);g.fill()}
  try{if(M===VILA)for(const n of NPCS){const st=NST[n.id];if(!st||st.inside||st.fora)continue;g.fillStyle='#fff';g.beginPath();g.arc(ox+st.x/TS*k,oy+st.y/TS*k,Math.max(2.5,k*.35),0,7);g.fill()}}catch(e){}
  const px=ox+S.px/TS*k,py=oy+(S.py-6)/TS*k,pu=4+2*Math.sin(t/220);
  g.fillStyle='rgba(200,58,42,.3)';g.beginPath();g.arc(px,py,pu*2.4,0,7);g.fill();g.fillStyle='#c83a2a';g.beginPath();g.arc(px,py,Math.max(5,k*.55),0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=2;g.stroke();
  /* bússola, zoom e legenda ficam por cima de quem passar ali */g.imageSmoothingEnabled=false;if(E.leg)cola(...E.leg);cola(W-48,2,W,48);cola(W-46,H-90,W,H);g.imageSmoothingEnabled=true}
})();
