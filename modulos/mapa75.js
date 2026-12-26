/* ================= ROTULOS E LEGENDA NA ABA AQUI (75) =================
   Todo prédio ganha nome. Cada nome procura um lugar livre ao redor do prédio,
   sem cobrir outro nome. A legenda fica na própria tela: água, prédio, caminho, saída e você. */
(()=>{
const _pa75=pintaAqui32;
pintaAqui32=function(cv,g,W,H){
  const M=MAP.interior?null:MAP;
  if(!M||M.mina)return _pa75.apply(this,arguments);
  const MWx=M.W||(M===S?S.W:M===VILA?VLW:MW),MHx=M.H||(M===S?S.H:M===VILA?VLH:MH),k=Math.min((W-16)/MWx,(H-16)/MHx),ox=(W-MWx*k)/2,oy=(H-MHx*k)/2,t=performance.now();
  g.fillStyle='#1d2a17';g.fillRect(0,0,W,H);
  for(let y=0;y<MHx;y++)for(let x=0;x<MWx;x++){const i=idx(x,y),c=M.g[i],o=M.o[i];let col=corTile32(c,o);if((x+y)%2&&(c==='g'||c==='h'))col=c==='g'?'#63923f':'#477636';
    g.fillStyle=col;g.fillRect(ox+x*k,oy+y*k,Math.ceil(k),Math.ceil(k));
    if((c==='w'||c==='q')&&k>=3){const s=Math.sin(t/600+x*.8+y*.5);g.fillStyle=`rgba(255,255,255,${.08+.06*s})`;g.fillRect(ox+x*k+k*.2,oy+y*k+k*.45,k*.6,Math.max(1,k*.12))}}
  const blds=(M===S?BUILD:M.build)||[];MP32.hit=[];
  const ok=blds.filter(b=>b.w&&!b.id.startsWith('placa'));
  for(const b of ok){const bx=ox+b.x*k,by=oy+b.y*k,bw=b.w*k,bh=b.h*k;
    g.fillStyle='rgba(0,0,0,.3)';g.fillRect(bx+1.5,by+2,bw,bh);
    g.fillStyle='#9a4f2c';g.fillRect(bx,by,bw,bh);g.fillStyle='#b8663a';g.fillRect(bx,by,bw,Math.max(1.5,bh*.35));g.strokeStyle='#3a1e0c';g.lineWidth=1;g.strokeRect(bx+.5,by+.5,bw-1,bh-1)}
  /* nomes: os maiores primeiro; cada nome testa 5 lugares e pega o primeiro livre */
  const placed=[],fs=Math.max(9,Math.min(12,k*1.1));g.font=`700 ${fs}px Fira,sans-serif`;g.textAlign='left';g.textBaseline='alphabetic';
  const cand=ok.map(b=>({b,nm:NOME32[b.id]||b.nome||(/^casa[A-Z]$/.test(b.id)?'Casa':''),a:b.w*b.h})).filter(o=>o.nm).sort((p,q)=>q.a-p.a);
  for(const e of SAIDAS32()){if(e.m!==M)continue;const cx=ox+(e.x+.5)*k,cy=oy+(e.y+.5)*k;g.font='700 12px Fira,sans-serif';const tx=e.seta+' '+e.nome,tw=g.measureText(tx).width+14;let lx=cx+(e.dx>0?12:e.dx<0?-12-tw:-tw/2),ly=cy+(e.dy>0?22:e.dy<0?-14:6);lx=Math.max(4,Math.min(W-tw-4,lx));ly=Math.max(16,Math.min(H-4,ly));placed.push({x:lx,y:ly-13,w:tw,h:18})}
  g.font=`700 ${fs}px Fira,sans-serif`;
  const cruza=(r)=>placed.some(p=>r.x<p.x+p.w+2&&r.x+r.w+2>p.x&&r.y<p.y+p.h+1&&r.y+r.h+1>p.y);
  const dentro=(r)=>r.x>=2&&r.y>=2&&r.x+r.w<=W-2&&r.y+r.h<=H-2;
  for(const o of cand){const bx=ox+o.b.x*k,by=oy+o.b.y*k,bw=o.b.w*k,bh=o.b.h*k,tw=g.measureText(o.nm).width,th=fs+2,mx=bx+bw/2,my=by+bh/2;
    const opts=[[mx-tw/2,by-5],[mx-tw/2,by+bh+fs+1],[mx-tw/2,my+fs*.35],[bx-tw-3,my+fs*.35],[bx+bw+3,my+fs*.35]];
    let pick=null;for(const[x,y]of opts){const r={x,y:y-fs,w:tw,h:th};if(dentro(r)&&!cruza(r)){pick=[x,y,r];break}}
    if(!pick){const[x,y]=opts[0];pick=[Math.max(2,Math.min(W-tw-2,x)),Math.max(fs+2,Math.min(H-3,y)),{x:0,y:0,w:tw,h:th}]}
    placed.push(pick[2]);g.lineWidth=3;g.strokeStyle='rgba(15,8,4,.9)';g.strokeText(o.nm,pick[0],pick[1]);g.fillStyle='#fff6e0';g.fillText(o.nm,pick[0],pick[1])}
  /* saídas: pílula dourada com a seta e o destino */
  for(const e of SAIDAS32()){if(e.m!==M)continue;const cx=ox+(e.x+.5)*k,cy=oy+(e.y+.5)*k,pulse=1+.12*Math.sin(t/400);
    g.fillStyle='rgba(246,198,90,.25)';g.beginPath();g.arc(cx,cy,Math.max(7,k*1.2)*pulse,0,7);g.fill();
    g.fillStyle='#f6c65a';g.beginPath();g.arc(cx,cy,Math.max(4.5,k*.7),0,7);g.fill();g.strokeStyle='#2a1a06';g.lineWidth=1.5;g.stroke();
    g.font='700 12px Fira,sans-serif';const tx=e.seta+' '+e.nome,tw=g.measureText(tx).width+14;let lx=cx+(e.dx>0?12:e.dx<0?-12-tw:-tw/2),ly=cy+(e.dy>0?22:e.dy<0?-14:6);
    lx=Math.max(4,Math.min(W-tw-4,lx));ly=Math.max(16,Math.min(H-4,ly));g.fillStyle='rgba(30,18,8,.88)';rr72(g,lx,ly-13,tw,18,6);g.fill();
    g.textAlign='left';g.fillStyle='#ffe08a';g.fillText(tx,lx+7,ly);}
  try{if(M===VILA)for(const n of NPCS){const st=NST[n.id];if(!st||st.inside||st.fora)continue;g.fillStyle='#fff';g.beginPath();g.arc(ox+st.x/TS*k,oy+st.y/TS*k,Math.max(2,k*.35),0,7);g.fill()}}catch(e){}
  const px=ox+S.px/TS*k,py=oy+(S.py-6)/TS*k,pu=4+2*Math.sin(t/220);
  g.fillStyle='rgba(200,58,42,.3)';g.beginPath();g.arc(px,py,pu*2.4,0,7);g.fill();g.fillStyle='#c83a2a';g.beginPath();g.arc(px,py,Math.max(4,k*.55),0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=2;g.stroke();
  /* bússola */
  g.fillStyle='rgba(15,22,12,.72)';g.beginPath();g.arc(W-24,24,16,0,7);g.fill();g.fillStyle='#f6c65a';g.font='700 12px Fira,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('N',W-24,12);g.fillStyle='#fff6e0';g.fillText('↑',W-24,26);g.textBaseline='alphabetic';
  /* legenda na tela: coluna no canto inferior esquerdo */
  g.font='600 11px Fira,sans-serif';g.textAlign='left';g.textBaseline='alphabetic';const items=[['#2f6f9f','Água'],['#9a4f2c','Prédio'],['#c9a46a','Caminho'],['#f6c65a','Saída'],['#c83a2a','Você']];
  const lw=Math.max(...items.map(([,n])=>g.measureText(n).width))+26,lh=items.length*16+10,lxx=6,lyy=H-lh-6;
  g.fillStyle='rgba(15,22,12,.72)';rr72(g,lxx,lyy,lw+8,lh,6);g.fill();
  items.forEach(([c,n],i)=>{const yy=lyy+14+i*16;g.fillStyle=c;g.beginPath();g.arc(lxx+8,yy-4,4,0,7);g.fill();g.fillStyle='#fff6e0';g.fillText(n,lxx+18,yy)});
};
})();
