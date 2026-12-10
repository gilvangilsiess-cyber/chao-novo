/* ================= AJUSTE 54: menos poluição, coleta só tocando, placas nas passagens, venda rápida na mochila ================= */
/* ---------- 1. menos árvores no miolo dos mapas mais cheios ---------- */
function rareia54(M,p,seed){if(!M||!M.o||M.rar54)return;M.rar54=1;const W=M.W||MW,H=M.H||MH;
  for(let y=3;y<H-3;y++)for(let x=3;x<W-3;x++){const i=idx(x,y);if(M.o[i]!=='T')continue;const h=Math.sin((x*374761+y*668265+seed)*.0001)*43758.5453;if(h-Math.floor(h)<p){M.o[i]='';if(M.hp)delete M.hp[i]}}}
try{rareia54(MATA,.62,11);rareia54(SERRA,.45,22);rareia54(LIT,.38,33);rareia54(VILA,.3,44);rareia54(S,.35,55)}catch(e){}
/* ---------- 2. menos coisa espalhada pra pegar ---------- */
const ALVO54={colet:3,coletVila:3,coletMata:7,coletLit:6,coletSerra:6};
function poda54(){for(const k in ALVO54){const reg=S[k];if(!reg)continue;const ks=Object.keys(reg);let n=ks.length-ALVO54[k];while(n-->0){const j=ks.splice(Math.random()*ks.length|0,1)[0];delete reg[j]}}}
poda54();{const _fd=fimDoDia;fimDoDia=function(){const r=_fd.apply(this,arguments);try{poda54()}catch(e){}return r}}
/* ---------- 3. só pega do chão tocando em cima ---------- */
pegarChao44=function(){};
function pegaChaoAqui54(tx,ty){let ok=false;try{const L=chao44();for(let i=L.length-1;i>=0;i--){const g=L[i];if(Math.floor(g.x/TS)===tx&&Math.floor((g.y-1)/TS)===ty||Math.hypot(g.x-(tx*TS+8),g.y-(ty*TS+8))<12){if(addItem(g.id,g.q)){L.splice(i,1);sfx('pop');label('+'+g.q+' '+ITEMS[g.id].nome);bar();ok=true}else{toast('Mochila cheia!');return true}}}}catch(e){}return ok}
{const _ua=usarAgora;usarAgora=function(tx,ty){try{if(busy<=0&&!MAP.interior){if(pegaChaoAqui54(tx,ty))return}}catch(e){}return _ua.apply(this,arguments)}}
/* ---------- 4. placas em cada passagem ---------- */
const DEST54=()=>[[S,{e:'Vila da Oliveira',s:'Mata',n:'Trilha Velha'}],[VILA,{w:'Sítio',s:'Praia',e:'Serra'}],[MATA,{n:'Sítio',s:'Brejo'}],[LIT,{n:'Vila da Oliveira',w:'Brejo'}],[SERRA,{w:'Vila da Oliveira'}],
  [typeof TRILHA!=='undefined'?TRILHA:null,{s:'Sítio',e:'Alto da Serra'}],[typeof ALTO!=='undefined'?ALTO:null,{w:'Trilha Velha'}],[typeof BREJO!=='undefined'?BREJO:null,{n:'Mata',e:'Praia'}]];
function placas54(M){if(M.plac54)return M.plac54;const out=[];try{const d=(DEST54().find(([m])=>m===M)||[])[1];if(!d)return M.plac54=out;const W=M.W||(M===VILA?VLW:M===S?S.W:MW),H=M.H||(M===VILA?VLH:M===S?S.H:MH);
  const M0=MAP;MAP=M;const livre=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&!solid(x,y);
  const lados={n:[(k)=>[k,0],W,[0,1]],s:[(k)=>[k,H-1],W,[0,-1]],w:[(k)=>[0,k],H,[1,0]],e:[(k)=>[W-1,k],H,[-1,0]]};
  const ja=new Set();try{for(const e of SAIDAS32())if(e.m===M)ja.add(e.dx===-1?'e':e.dx===1?'w':e.dy===-1?'s':'n')}catch(e){}
  for(const lado in d){if(ja.has(lado))continue;const[pos,N,ins]=lados[lado];let run=[];const flush=()=>{if(run.length>=1&&run.length<9){const m=run[run.length>>1],[x0,y0]=pos(m),ax=x0+ins[0]*2,ay=y0+ins[1]*2;
        const lat=lado==='n'||lado==='s'?[[run[0]-1,ay],[run[run.length-1]+1,ay]].map(([a,b])=>[a,b]):[[ax,run[0]-1],[ax,run[run.length-1]+1]];
        let pl=lat.find(([a,b])=>a>=0&&b>=0&&a<W&&b<H&&!(M.g&&(M.g[idx(a,b)]==='w'||M.g[idx(a,b)]==='q')))||[ax,ay];out.push({x:pl[0],y:pl[1],t:d[lado],lado})}run=[]};
    for(let k=1;k<N-1;k++){const[x,y]=pos(k);if(livre(x,y)&&livre(x+ins[0],y+ins[1]))run.push(k);else flush()}flush()}
  MAP=M0}catch(e){}return M.plac54=out}
const SETA54={n:'↑',s:'↓',w:'←',e:'→'};
{const _dc=desenharColeta;desenharColeta=function(now,list){const r=_dc.apply(this,arguments);try{if(MAP.interior||MAP.mina)return r;for(const p of placas54(MAP)){const X=p.x*TS+8,Y=p.y*TS+14;
  list.push({b:Y,d:()=>{const tx=p.t==='Sítio'&&S.nomeFazenda?S.nomeFazenda:(typeof T43==='function'?T43(p.t):p.t),txt=(p.lado==='w'||p.lado==='n'?SETA54[p.lado]+' ':'')+tx+(p.lado==='e'||p.lado==='s'?' '+SETA54[p.lado]:'');
    ctx.font='bold 5px system-ui,sans-serif';const w=Math.max(18,ctx.measureText(p.t).width+12);ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(X-1,Y-1,3,2);
    ctx.fillStyle='#5a3a20';ctx.fillRect(X-1,Y-14,2,14);const cx=p.lado==='e'?X+3-w/2:p.lado==='w'?X-3+w/2:X;ctx.fillStyle='#3a2414';ctx.fillRect(cx-w/2-1,Y-22,w+2,10);ctx.fillStyle='#a8784a';ctx.fillRect(cx-w/2,Y-21,w,8);ctx.fillStyle='#c8945e';ctx.fillRect(cx-w/2,Y-21,w,1.2);
    ctx.fillStyle='#2a1608';ctx.textAlign='center';ctx.textBaseline='middle';const wn=ctx.measureText(p.t).width,ar=SETA54[p.lado],ax=(p.lado==='w'||p.lado==='n')?cx-wn/2-3:cx+wn/2+3,nx=(p.lado==='w'||p.lado==='n')?cx+2.5:cx-2.5;ctx.fillText(p.t,nx,Y-16.8);ctx.fillText(ar,ax+((p.lado==='w'||p.lado==='n')?2.5:-2.5),Y-16.8);ctx.textAlign='start';ctx.textBaseline='alphabetic'}})}}catch(e){}return r}}
/* ---------- 5. mochila: venda rápida (na hora, mais barata); caixote e baú: preço cheio amanhã ---------- */
const RAPIDA54=.6;
function valor54(id,q){let v=0;for(let u=0;u<q;u++)v+=preco(id);return v}
{const _rb=renderBag;renderBag=function(){const r=_rb.apply(this,arguments);try{const a=$('bagActs'),b=a&&a.querySelector('[data-a=vend46]');const s=S.inv[BAGSEL];if(b&&s){const cheio=valor54(s.id,s.q),rap=Math.max(1,Math.floor(cheio*RAPIDA54));
    b.dataset.a='vend54';b.innerHTML=`⚡ Venda rápida: ${rap} 🪙<small style="display:block;font-size:10px;opacity:.85">No baú da fazenda vale ${cheio} 🪙</small>`;b.style.lineHeight='1.15'}}catch(e){}return r}}
$('dBody').addEventListener('click',e=>{const b=e.target.closest('#bagActs [data-a=vend54]');if(!b)return;e.stopImmediatePropagation();const s=S.inv[BAGSEL];if(!s)return;
  if(typeof vende31==='function'&&!vende31(s.id)){toast('Ninguém compra isso.');return}const cheio=valor54(s.id,s.q),rap=Math.max(1,Math.floor(cheio*RAPIDA54)),nm=ITEMS[s.id].nome,q=s.q;
  S.inv[BAGSEL]=null;S.dinheiro+=rap;sfx('moeda');vib(12);hud();bar();renderBag();toast(`⚡ Venda rápida: ${q}× ${nm} por ${rap} de ouro na hora. No baú da fazenda pagariam ${cheio}.`);salvar()},true);
{const _mv=modoVende46;modoVende46=function(on){const r=_mv.apply(this,arguments);try{const b=$('b21Vende');if(b)b.textContent=on?'✓ Vendendo pelo preço cheio (toque pra parar)':'💰 Vender pelo preço cheio';
  const d=document.querySelector('#mBau21 .b21d');if(d&&on)d.textContent='Preço cheio: toque num item pra mandar o monte inteiro pro caixote da cooperativa. O dinheiro chega amanhã cedo.'}catch(e){}return r}}
try{const b=$('b21Vende');if(b)b.textContent='💰 Vender pelo preço cheio'}catch(e){}
