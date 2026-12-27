/* ====== 110: sem placas grandes; símbolo na fachada, nome perto da porta, guia pelo Mapa; quitanda ====== */
signs76=function(list){if(MAP.interior||MAP.mina)return;
  for(const b of (MAP===S?BUILD:(MAP.build||[]))){const ic=EMB110[b.id];if(!ic||!b.w)continue;
    const X=(b.x+b.w)*TS-15,Y=(b.y+b.h)*TS-30;list.push({b:(b.y+b.h)*TS+.5,d:()=>D(emb110(ic),X,Y)})}};
var EMB110={loja:'saco',casaR:'pao',ferraria:'martelo',marcenaria:'serra',clinica:'cruz',casaL:'livro',escola:'lapis',pousada:'cama',atelie:'linha'};
var EMBC110={};function emb110(k){if(EMBC110[k])return EMBC110[k];const c=document.createElement('canvas');c.width=c.height=52;const g=c.getContext('2d');g.scale(4,4);
  const p=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x,y,w,h)};p(1,0,11,13,'#3a2210');p(0,1,13,11,'#3a2210');p(1,1,11,11,'#e8c87a');p(2,2,9,9,'#f6e2a8');
  if(k==='saco'){p(5,3,3,2,'#8a5a2e');p(4,5,5,5,'#b8844a');p(3,7,7,3,'#b8844a');p(5,7,3,1,'#6a4424')}
  if(k==='pao'){p(3,5,7,4,'#c8822e');p(4,4,5,1,'#e8b04a');p(4,6,1,2,'#f6d27a');p(6,6,1,2,'#f6d27a');p(8,6,1,2,'#f6d27a')}
  if(k==='martelo'){p(3,3,7,3,'#5a6070');p(3,3,7,1,'#9aa2b0');p(6,6,1,4,'#8a5a2e')}
  if(k==='serra'){p(3,4,7,2,'#7a828e');for(let x=3;x<10;x+=2)p(x,6,1,1,'#7a828e');p(8,6,3,3,'#8a5a2e')}
  if(k==='cruz'){p(5,3,3,7,'#3e8a44');p(3,5,7,3,'#3e8a44')}
  if(k==='livro'){p(3,3,7,7,'#3a62a8');p(5,3,1,7,'#24406e');p(6,5,3,1,'#f6e2a8')}
  if(k==='lapis'){p(8,3,2,2,'#d8604e');p(6,5,3,2,'#e8b020');p(4,7,3,2,'#e8b020');p(3,9,2,1,'#3a2210')}
  if(k==='cama'){p(3,5,1,5,'#6a4424');p(4,7,6,2,'#d8452e');p(4,6,2,1,'#fff');p(9,7,1,3,'#6a4424')}
  if(k==='linha'){p(4,3,5,1,'#6a4424');p(4,9,5,1,'#6a4424');p(5,4,3,5,'#c84a8a')}
  return EMBC110[k]=c}
/* banca de venda: toldo listrado, cestos cheios e a moeda */
{const c=document.createElement('canvas');c.width=160;c.height=168;const g=c.getContext('2d');g.scale(4,4);const p=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x,y,w,h)};
  p(4,16,2,25,'#5a3418');p(34,16,2,25,'#5a3418');p(6,18,28,11,'#7a5030');
  p(2,29,36,3,'#c8965a');p(2,29,36,1,'#e8bc7a');p(4,32,32,9,'#8a5a30');for(let x=4;x<36;x+=8){p(x,32,1,9,'#5a3418')}p(4,36,32,1,'#6a4424');
  const cesto=(x,f,l)=>{p(x,25,9,4,'#b88a48');p(x,27,9,1,'#8a6430');for(let i=0;i<3;i++){p(x+i*3,23,3,3,f);p(x+i*3+1,23,1,1,l)}p(x+2,21,3,3,f);p(x+3,21,1,1,l)};
  cesto(4,'#e87820','#ffc070');cesto(15,'#c83a2a','#ff8a70');cesto(27,'#4a9a3a','#a8e080');
  p(1,9,38,3,'#5a2416');for(let i=0;i<6;i++){const x=2+i*6,f=i%2?'#f6ecd8':'#d8452e';p(x,10,6,6,f);p(x+1,16,4,2,f);p(x+2,18,2,1,f)}p(1,9,38,1,'#8a3a26');
  p(13,0,14,10,'#3a2210');p(14,1,12,8,'#f6e2a8');p(17,2,6,6,'#b8801c');p(18,2,4,6,'#f6c430');p(17,3,6,4,'#f6c430');p(19,3,2,4,'#b8801c');p(18,3,1,2,'#fff2b0');
  ART.quitanda=c}
/* nome do lugar perto da porta + guia até um destino escolhido no Mapa */
{const st=document.createElement('style');st.textContent=`#nome110,#guia110{position:fixed;left:50%;transform:translateX(-50%);z-index:14;display:none;white-space:nowrap;border-radius:14px;background:rgba(20,14,8,.82);border:1px solid #e0b05099;color:#fff3d6;font:700 13px Fira,sans-serif}
#nome110{bottom:calc(env(safe-area-inset-bottom) + 78px);padding:3px 14px;pointer-events:none}
#guia110{top:calc(env(safe-area-inset-top) + 62px);padding:3px 4px 3px 12px;align-items:center;gap:8px}#guia110 i{display:inline-block;font-style:normal;font-size:19px;color:#ffd24a;line-height:1}
#guia110 button{border:0;background:#0000;color:#fff3d6;font-size:15px;padding:4px 9px}
#ir110{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}#ir110 b{flex:none;align-self:center;font-size:13px}#ir110 button{flex:none;padding:6px 11px;border-radius:16px;border:1px solid #8a5a2e;background:#f6e2a8;color:#2b1c0e;font:700 12px Fira,sans-serif}
body:has(.modal:not(.hide)) #nome110,body:has(.modal:not(.hide)) #guia110{display:none!important}`;document.head.appendChild(st)}
document.body.insertAdjacentHTML('beforeend','<div id="nome110"></div><div id="guia110"><i>➜</i><span></span><button type="button" aria-label="Fechar">✕</button></div>');
var G110=null;const EN110=()=>LANG==='en';
$('guia110').querySelector('button').addEventListener('click',()=>{G110=null});
const lugares110=()=>{const L=[];for(const[M,arr]of[[S,BUILD],[VILA,VILA.build]])for(const b of arr){const n=NOME32[b.id]||b.nome;if(!n||!b.w||/^(placa|d\d|casa[A-Z]$|trilha|banca$)/.test(b.id)&&!/^casa[RL]$/.test(b.id))continue;L.push({n,m:M,x:b.x+(b.w-1)/2,y:b.y+b.h})}
  for(const[n,i]of[['Mata',1],['Serra',3],['Rio e Praia',4]]){const e=SAIDAS32()[i];L.push({n,m:i===1?MATA:i===3?SERRA:LIT,x:null})}return L};
/* saídas (índices de SAIDAS32) que levam de um mapa a outro */
const passo110=(de,para)=>{const lig=[[S,VILA,0],[S,MATA,1],[VILA,S,2],[VILA,SERRA,3],[VILA,LIT,4],[MATA,S,5],[SERRA,VILA,6],[LIT,VILA,7]],fila=[[de,null]],visto=[de];
  while(fila.length){const[m,pri]=fila.shift();for(const[a,b,i]of lig)if(a===m&&!visto.includes(b)){const q=pri===null?i:pri;if(b===para)return SAIDAS32()[q];visto.push(b);fila.push([b,q])}}return null};
{const _a=abrirMapa32;abrirMapa32=function(){const r=_a.apply(this,arguments);$('ir110')?.remove();$('mp32i').insertAdjacentHTML('afterbegin','<div id="ir110"></div>');const el=$('ir110');
    el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;G110=lugares110()[+b.dataset.i];fechar('mMapa32')});
    el.innerHTML='<b>'+(EN110()?'Take me to:':'Me leve até:')+'</b>'+lugares110().map((l,i)=>`<button type="button" data-i="${i}">${T(l.n)}</button>`).join('');return r}}
setInterval(()=>{const nome=$('nome110'),guia=$('guia110');let tn='',g=null;
  if(S&&MAP&&!MAP.interior&&!MAP.mina){
    for(const b of (MAP===S?BUILD:(MAP.build||[]))){const n=NOME32[b.id]||b.nome||(/^casa[A-Z]$/.test(b.id)?'Casa':'');if(!n||!b.w||b.id.startsWith('placa')||b.id.startsWith('d'))continue;
      const dx=Math.abs(S.px-(b.x+b.w/2)*TS),dy=S.py-(b.y+b.h)*TS;if(dx<b.w*TS/2+10&&dy>-10&&dy<38){tn=T(n);break}}
    if(G110){const l=G110;let x=l.x,y=l.y,chegou=false;
      if(MAP!==l.m){const e=passo110(MAP,l.m);if(e){x=e.x;y=e.y}else x=null}else if(x===null)chegou=true;
      const tx=S.px/TS-.5,ty=(S.py-6)/TS,d=x===null?0:Math.hypot(x-tx,y-ty);if(MAP===l.m&&x!==null&&d<2.5)chegou=true;
      if(chegou){toast((EN110()?'You arrived: ':'Você chegou: ')+T(l.n));G110=null}else if(x!==null)g={a:Math.atan2(y-ty,x-tx),t:T(l.n)+' · '+Math.round(d)+(EN110()?' steps':' passos')}}}
  if(nome.textContent!==tn)nome.textContent=tn;nome.style.display=tn?'block':'none';
  guia.style.display=g&&!paused()?'flex':'none';if(g){guia.querySelector('i').style.transform='rotate('+g.a+'rad)';guia.querySelector('span').textContent=g.t}},200);
