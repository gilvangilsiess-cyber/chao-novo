/* ================= NOME 57: o seu nome, o nome do sítio, nomes em cima das pessoas, chapéu opcional ================= */
/* ---------- 1. chapéus: modelos novos e "sem chapéu" ---------- */
const FORMAS57=['palha','bone','gorro','boina','bandana','nenhum'];
NOMES_OP.forma={palha:'Chapéu de palha',bone:'Boné',gorro:'Gorro',boina:'Boina',bandana:'Lenço',nenhum:'Sem chapéu'};
VIS46PAD.forma='palha';
const hx57=(d,i)=>'#'+[d[i],d[i+1],d[i+2]].map(n=>n.toString(16).padStart(2,'0')).join('');
const esc57=(h,f)=>{const n=parseInt(h.slice(1),16);return'#'+[n>>16,(n>>8)&255,n&255].map(c=>Math.max(0,Math.min(255,Math.round(c*f))).toString(16).padStart(2,'0')).join('')};
function pinta57(cv,k,v){const forma=v.forma||'palha';if(forma==='palha')return;
  const dir=k.split('_')[0],W=cv.width,Hh=cv.height,g=cv.getContext('2d'),img=g.getImageData(0,0,W,Hh),d=img.data,CW=W/4|0;
  const HC=(CHAPEU46[v.chapeu]||CHAPEU_BASE46),hat=new Set(HC.map(c=>c.toLowerCase()));
  const cel=(x,y)=>{const i=((y*4+2)*W+x*4+2)*4;return d[i+3]<20?null:hx57(d,i)};
  /* acha a aba do chapéu: última linha dominada pela cor do chapéu */
  let by=-1;for(let y=0;y<22;y++){let h=0,o=0;for(let x=0;x<CW;x++){const c=cel(x,y);if(!c)continue;if(hat.has(c))h++;else o++}if(h>=5&&h>o)by=y}
  if(by<3)return;
  let x0=99,x1=-1;for(const yy of [by+1,by+2])for(let x=0;x<CW;x++)if(cel(x,yy)){x0=Math.min(x0,x);x1=Math.max(x1,x)}
  if(x1-x0<6)return;
  /* apaga tudo da aba pra cima */
  for(let y=0;y<(by+1)*4;y++)for(let x=0;x<W;x++)d[(y*W+x)*4+3]=0;
  /* sombra da aba que ficou no cabelo: vira cabelo */
  {const cab0=VIS.cabelo[v.cabelo]||VIS.cabelo.castanho,HL=HC.map(c=>c.toLowerCase());for(let y=(by+1)*4;y<Math.min(Hh,(by+5)*4);y++)for(let x=0;x<W;x++){const i=(y*W+x)*4;if(d[i+3]<20)continue;const j=HL.indexOf(hx57(d,i));if(j<0)continue;const n=parseInt(cab0[j<=1?0:1].slice(1),16);d[i]=n>>16;d[i+1]=(n>>8)&255;d[i+2]=n&255}}
  /* sobras soltas da aba (pontinhos sem vizinho) */
  const al=(x,y)=>x>=0&&y>=0&&x<W&&y<Hh&&d[(y*W+x)*4+3]>20;
  for(let y=(by+1)*4;y<Math.min(Hh,(by+6)*4);y++)for(let x=0;x<W;x++){if(!al(x,y))continue;let n=0;for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++)if((dx||dy)&&al(x+dx,y+dy))n++;if(n<18)d[(y*W+x)*4+3]=0}
  g.putImageData(img,0,0);
  const C=(x,y,cor)=>{if(x<0||y<0||x>=CW)return;g.fillStyle=cor;g.fillRect(x*4,y*4,4,4)};
  const cx=Math.round((x0+x1)/2),fr=dir==='right'?1:dir==='left'?-1:0;
  const cab=VIS.cabelo[v.cabelo]||VIS.cabelo.castanho;
  /* formas: linhas [y, de, até] */
  const pintaForma=(rows,pal,o)=>{o=o||{};const m=new Map(rows.map(r=>[r[0],r]));const ys=rows.map(r=>r[0]),y0=Math.min(...ys),y1=Math.max(...ys);
    for(const[y,a,b]of rows)for(let x=a;x<=b;x++){const ac=m.get(y-1),ab=m.get(y+1);
      const borda=x===a||x===b||!ac||x<ac[1]||x>ac[2]||(o.fundo&&(!ab||x<ab[1]||x>ab[2]));
      const t=(y-y0)/Math.max(1,y1-y0);let cor=borda?pal[0]:(t<.3?pal[3]:t<.75?pal[2]:pal[1]);
      if(!borda&&o.brilho!==false&&t<.5&&x>a&&x<a+Math.max(2,(b-a)*.4)&&((x+y)%3===0))cor=pal[4]||pal[3];
      if(o.fios&&!borda&&t>.3&&(x%3===(y%2)))cor=pal[1];
      C(x,y,cor)}};
  /* cabelo por cima da cabeça (sempre: o chapéu senta sobre ele) */
  const Rr=(x1-x0)/2+.7,cxf=(x0+x1)/2,dome=[];for(let y=by-6;y<=by;y++){const q=(y-(by+1))/7.6,hw=Rr*Math.sqrt(Math.max(0,1-q*q));if(hw<1.2)continue;dome.push([y,Math.round(cxf-hw+.3),Math.round(cxf+hw-.3)])}
  const yT=dome[0][0];
  const pc=[cab[0],cab[1],cab[2],cab[3],cab[4]];
  /* cabeça redonda: massa de cabelo com sombra embaixo, brilho em arco no alto e mechas */
  {const m=new Map(dome.map(r=>[r[0],r]));for(const[y,a,b]of dome)for(let x=a;x<=b;x++){const ac=m.get(y-1);const borda=x===a||x===b||!ac||x<ac[1]||x>ac[2];
      const t=(y-yT)/Math.max(1,by-yT);let cor=borda?cab[0]:t<.35?cab[2]:t<.8?cab[2]:cab[1];
      if(!borda&&y<=by-1&&x>a&&x<b){const xr=(x-a)/Math.max(1,b-a);if(y===yT+1||y===yT+2){if(xr>.18&&xr<.55)cor=cab[3];if(xr>.26&&xr<.42&&y===yT+1)cor=cab[4]}}
      C(x,y,cor)}
    /* mechas: risquinhos escuros descendo do topo */
    if(dir!=='up'){for(const dx of fr===0?[-3,2]:[fr>0?-2:2]){C(cx+dx,by-2,cab[1]);C(cx+dx+(dx<0?-1:1),by-1,cab[1])}}
    else{C(cx,by-4,cab[1]);C(cx,by-3,cab[1]);C(cx-1,by-2,cab[1]);C(cx+1,by-2,cab[1])}}
  /* a franja da frente não tem contorno embaixo: continua no cabelo que já existe */
  for(let x=x0+1;x<x1;x++)C(x,by,(x%3===1)?cab[1]:cab[2]);
  const est=v.penteado,menina=v.estilo==='menina';
  if(forma==='nenhum'){
    if(est==='arrepiado')for(const dx of [-4,-1,2]){const x=cx+dx;C(x,yT,cab[2]);C(x+1,yT,cab[3]);C(x,yT-1,cab[0]);C(x+1,yT-1,cab[2]);C(x+2,yT-1,cab[0]);C(x+1,yT-2,cab[0])}
    if(est==='cacheado')for(let x=dome[0][1];x<=dome[0][2];x+=2){C(x,yT-1,cab[0]);C(x,yT,cab[3])}
    if(est==='coque'||est==='rabicho'&&fr===0&&dir==='up'){const bx=cx-(fr*3);pintaForma([[yT-3,bx-1,bx+1],[yT-2,bx-2,bx+2],[yT-1,bx-2,bx+2]],pc,{fundo:true})}
  }
  const H5=HC,ol=esc57(H5[0],.55),pal=[ol,H5[0],H5[1],H5[2],H5[3],H5[4]].slice(0,5);
  const palC=[ol,H5[1],H5[2],H5[3],H5[4]];
  const fita=menina?(FLOR47[v.fita]||FLOR_BASE47):(FITA46[v.fita]||FITA_BASE46.menino);
  const flor=(x,y)=>{const F=FLOR47[v.fita]||FLOR_BASE47;C(x-1,y,F[2]);C(x+1,y,F[2]);C(x,y-1,F[3]);C(x,y+1,F[1]);C(x,y,'#ffe27a')};
  if(forma==='bone'){
    pintaForma([[by-5,x0+4,x1-4],[by-4,x0+2,x1-2],[by-3,x0+1,x1-1],[by-2,x0,x1],[by-1,x0,x1]],palC);
    for(let x=x0+1;x<x1;x++)C(x,by-1,x%2?fita[1]:fita[Math.min(2,fita.length-1)]);C(x0,by-1,ol);C(x1,by-1,ol);
    if(fr===0)for(let y=by-4;y<=by-2;y++)C(cx,y,H5[1]);C(cx,by-6,H5[0]);
    if(dir==='down'){for(let x=x0+2;x<=x1-2;x++){C(x,by,x===x0+2||x===x1-2?ol:H5[1])}}
    if(fr){const b0=fr>0?x1:x0;for(let k=1;k<=3;k++){C(b0+fr*k,by-2,ol);C(b0+fr*k,by-1,k===3?ol:H5[3]);C(b0+fr*k,by,k===3?ol:H5[1]);C(b0+fr*k,by+1,ol)}C(b0+fr*4,by,ol);C(b0+fr*4,by-1,ol)}
    if(dir==='up'){C(cx-1,by-1,cab[1]);C(cx,by-1,cab[2]);C(cx+1,by-1,cab[1]);C(cx-1,by-2,H5[0]);C(cx,by-2,H5[0]);C(cx+1,by-2,H5[0])}
  }
  if(forma==='gorro'){
    pintaForma([[by-6,x0+4,x1-4],[by-5,x0+2,x1-2],[by-4,x0+1,x1-1],[by-3,x0,x1],[by-2,x0,x1]],palC,{brilho:false});
    for(let y=by-5;y<=by-2;y++)for(let x=x0+1;x<x1;x++)if(x%2===0&&!(y===by-5&&(x<=x0+2||x>=x1-2)))C(x,y,H5[1]);
    for(let x=x0;x<=x1;x++){C(x,by-1,x===x0||x===x1?ol:(x%2?H5[3]:H5[2]));C(x,by,x===x0||x===x1?ol:(x%2?H5[2]:H5[1]))}
    const pp=fita.length>=5?[fita[1],fita[2],fita[3],fita[4]]:[fita[0],fita[1],fita[2],fita[2]];
    C(cx-1,by-8,pp[1]);C(cx,by-8,pp[2]);C(cx+1,by-8,pp[1]);C(cx-1,by-7,pp[0]);C(cx,by-7,pp[1]);C(cx+1,by-7,pp[0]);C(cx,by-9,ol);C(cx-2,by-8,ol);C(cx+2,by-8,ol);C(cx-2,by-7,ol);C(cx+2,by-7,ol);
  }
  if(forma==='boina'){const t=fr===0?1:-fr;
    pintaForma([[by-6,x0+3+t,x1-3+t],[by-5,x0+t,x1+t],[by-4,x0-1+t,x1+1+t],[by-3,x0+t,x1+t]],palC,{fundo:true});
    for(let x=x0+1+t;x<x1+t;x++)C(x,by-3,H5[0]);C(cx+t,by-7,ol);C(cx+t,by-6,H5[1]);
    if(menina)flor(x1-2+t,by-4);
  }
  if(forma==='bandana'){
    pintaForma([[by-5,x0+4,x1-4],[by-4,x0+2,x1-2],[by-3,x0+1,x1-1],[by-2,x0,x1],[by-1,x0,x1]],palC,{brilho:false});
    for(let y=by-4;y<=by-2;y++)for(let x=x0+1;x<x1;x++)if((x+y*2)%4===0)C(x,y,H5[4]);
    for(let x=x0+1;x<x1;x++)C(x,by-1,H5[1]);
    if(fr){const bk=fr>0?x0:x1,s=-fr;C(bk+s,by-2,H5[1]);C(bk+s,by-1,ol);C(bk+s*2,by-1,H5[2]);C(bk+s*2,by,H5[1]);C(bk+s*2,by+1,ol);C(bk+s,by,H5[2]);C(bk+s,by+1,ol)}
    if(dir==='up'){C(cx-1,by-1,H5[0]);C(cx,by-1,H5[1]);C(cx+1,by-1,H5[0]);C(cx-1,by,H5[2]);C(cx+1,by+1,H5[2]);C(cx-1,by+1,ol);C(cx+1,by+2,ol)}
    if(menina&&dir!=='up')flor(fr<0?x0+2:x1-2,by-2);
  }
  if(forma==='nenhum'&&menina&&dir!=='up')flor(fr<0?x0+2:x1-2,by-2);
}
{const _q=quadro47;quadro47=function(v,k,id){const cv=_q.apply(this,arguments);try{if(cv&&v&&v.forma&&v.forma!=='palha')pinta57(cv,k,v)}catch(e){console.error(e)}return cv}}
thumb47=function(v,prop,val){const key=[v.estilo,v.cabelo,v.pele,v.chapeu,v.fita,v.roupa,v.forma,v.penteado,prop,val].join('|');if(THUMB47[key])return THUMB47[key];
  const vv=Object.assign({},v,{[prop]:val}),k=['rabo','coque','rabicho','comprido'].includes(val)&&prop==='penteado'?(val==='comprido'?'down_parado0':'right_parado0'):'down_parado0';
  const cv=quadro47(vv,k,null);if(!cv)return'';const o=document.createElement('canvas');o.width=o.height=64;const g=o.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(cv,8,prop==='forma'?4:16,80,80,0,0,64,64);return THUMB47[key]=o.toDataURL()};

/* ---------- 2. tela de criação: nome + modelo do chapéu ---------- */
let NOME57=null;
{const _mv=montarVisual;montarVisual=function(){const r=_mv.apply(this,arguments);try{
  const pn=document.querySelector('#visOps .pn47');if(!pn)return r;const v=VIS_TMP;
  if(ABA47==='corpo'){if(NOME57==null)NOME57=S.nome||'';
    pn.insertAdjacentHTML('afterbegin',`<div class="vrow nm57"><b>Seu nome</b><input id="nomeEu57" maxlength="16" placeholder="Como te chamam na vila?" autocomplete="off"></div>`);
    const i=$('nomeEu57');i.value=NOME57;i.oninput=()=>{NOME57=i.value}}
  if(ABA47==='chapeu'){const f=v.forma||'palha',ela=v.estilo==='menina';const rows=pn.querySelectorAll('.vrow');
    pn.insertAdjacentHTML('afterbegin',`<div class="vrow"><b>Modelo</b>${fotos47('forma',FORMAS57,Object.assign({},v,{forma:f}))}</div>`);
    if(rows[0]){if(f==='nenhum')rows[0].remove();else{const b=rows[0].querySelector('b');if(b)b.textContent=f==='bandana'?'Cor do lenço':f==='palha'?'Chapéu':'Cor';}}
    if(rows[1]){const t={palha:ela?'Flor do chapéu':'Fita do chapéu',bone:'Faixa do boné',gorro:'Pompom',boina:ela?'Flor':'',bandana:ela?'Flor':'',nenhum:ela?'Flor no cabelo':''}[f];
      if(!t)rows[1].remove();else{const b=rows[1].querySelector('b');if(b)b.textContent=t}}}
  }catch(e){console.error(e)}return r}}
{const _av=abrirVisual;abrirVisual=function(){NOME57=S.nome||'';return _av.apply(this,arguments)}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#visOk');if(!b)return;
  const n=(NOME57||'').trim().slice(0,16);
  if(!n&&!S.nome){e.stopImmediatePropagation();e.preventDefault();if(ABA47!=='corpo'){ABA47='corpo';montarVisual()}setTimeout(()=>{const i=$('nomeEu57');if(i){i.focus();i.classList.add('pede57');setTimeout(()=>i.classList.remove('pede57'),900)}},50);toast('Escreva o seu nome primeiro.');return}
  if(n)S.nome=n},true);

const nomes163=()=>{try{return(S.fam&&S.fam.filhos||[]).map(f=>f.nome)}catch(e){return[]}};
/* quem já tinha jogo salvo sem nome: pergunta uma vez, com calma */
document.body.insertAdjacentHTML('beforeend',`<div class="modal hide" id="mNome57"><div class="card panel"><h2>Como você se chama?</h2><p>A vila quer saber quem é o novo morador de <b class="nf57"></b>.</p><input id="nome57In" maxlength="16" placeholder="Seu nome" autocomplete="off"><button class="btn go" id="nome57Ok">Pronto</button></div></div>`);
$('nome57Ok').onclick=()=>{const n=($('nome57In').value||'').trim().slice(0,16);if(!n){toast('Escreva o seu nome primeiro.');$('nome57In').focus();return}S.nome=n;fechar('mNome57');salvar();toast('Que bom te conhecer, '+n+'!')};
setInterval(()=>{try{
  /* nomes próprios passam direto pela tradução */
  try{if(typeof DIC43!=='undefined'&&DIC43){let mudou=0;for(const n of [S.nome,S.nomeFazenda,S.pet&&S.pet.nome,S.cavalo&&S.cavalo.nome,...(S.animais||[]).map(a=>a.nome),...(S.galinhas||[]).map(a=>a.nome),...nomes163()])if(n&&!DIC43.has(n)){DIC43.set(n,n);mudou=1}if(mudou&&typeof CACHE43!=='undefined')CACHE43.clear()}}catch(e){}
  if(typeof REG32!=='undefined'&&REG32.sitio&&S.nomeFazenda)REG32.sitio.nome=S.nomeFazenda;
  if(!S.nome&&S.nomeFazenda&&S.dia&&!paused()&&!document.body.classList.contains('cine')&&(S.ano>1||S.dia>1||S.min>420)){const e=document.querySelector('#mNome57 .nf57');if(e)e.textContent=S.nomeFazenda;abrir('mNome57');setTimeout(()=>$('nome57In').focus(),300)}
}catch(e){}},2500);

/* ---------- 3. nomes em cima das pessoas (jogador sempre; morador só depois da primeira conversa) ---------- */
document.body.insertAdjacentHTML('beforeend','<div id="tags57"></div>');
document.head.insertAdjacentHTML('beforeend',`<style>
#tags57{position:fixed;inset:0;pointer-events:none;z-index:4;overflow:hidden}
#tags57 .nt57{position:absolute;left:0;top:0;transform:translate(-50%,-100%);white-space:nowrap;font:800 11px/1 system-ui,sans-serif;color:#fff;padding:3px 7px 3px;border-radius:9px;background:rgba(16,22,14,.55);
  text-shadow:0 1px 0 rgba(0,0,0,.7);letter-spacing:.2px;will-change:transform}
#tags57 .nt57.eu{color:#ffe27a;background:rgba(40,26,6,.6);box-shadow:0 0 0 1px rgba(255,214,90,.35)}
#tags57.off{display:none}
.nm57 input{width:100%;margin-top:4px}
.pede57{animation:pede57 .3s 3;border-color:#ff6a4a!important}
@keyframes pede57{50%{transform:translateX(-5px)}}
</style>`);
const TAGS57={el:$('tags57'),pool:{},vis:{},ctx0:ctx,on:true};
try{const s=localStorage.getItem('or_tags57');if(s==='0')TAGS57.on=false}catch(e){}
let TAGF57=new Map();const FALANDO163=new Set();/* quem está com balão de fala neste quadro */
{const _dd=drawDoll;drawDoll=function(id,X,Y,st){const r=_dd.apply(this,arguments);try{if(ctx===TAGS57.ctx0&&id!=='eu'){const m=ctx.getTransform();TAGF57.set(id,[m.a*X+m.c*(Y-19*DK)+m.e,m.b*X+m.d*(Y-19*DK)+m.f])}}catch(e){}return r}}
const nomeNpc57=id=>{const n=NPCS.find(x=>x.id===id);if(!n)return null;const A=S.amigos&&S.amigos[id];if(!A||!A.conheceu)return null;return typeof T43==='function'?T43(n.nome):n.nome};
function tagsDesenha57(){const T=TAGS57,el=T.el;if(!el)return;
  const esconde=!T.on||paused()||document.body.classList.contains('cine')||!S.nomeFazenda;el.classList.toggle('off',esconde);if(esconde){TAGF57.clear();return}
  const k=PIX/RS/dpr,fx=(camX*AR-Math.floor(camX*AR)+2)*PIX/dpr,fy=(camY*AR-Math.floor(camY*AR)+2)*PIX/dpr,W=LARG186||innerWidth,H=ALT186||innerHeight,usados=new Set();
  const pos=(id,x,y,txt,eu)=>{if(x<-60||y<-20||x>W+60||y>H+40)return;let t=T.pool[id];if(!t){t=document.createElement('div');t.className='nt57'+(eu?' eu':'');el.appendChild(t);T.pool[id]=t;t._t='';t._x=-1}
    if(t._t!==txt){t.textContent=txt;t._t=txt}const xr=Math.round(x),yr=Math.round(y);if(t._x!==xr||t._y!==yr){t.style.transform=`translate(${xr}px,${yr}px) translate(-50%,-100%)`;t._x=xr;t._y=yr}
    if(t.style.display==='none')t.style.display='';usados.add(id)};
  for(const[id,[sx,sy]]of TAGF57){const nm=FALANDO163.has(id)?null:nomeNpc57(id);if(nm)pos(id,sx*k-fx,sy*k-fy,nm)}
  for(const id in T.pool)if(!usados.has(id)&&T.pool[id].style.display!=='none')T.pool[id].style.display='none';
  TAGF57.clear()}
{const _dw=drawWorld;drawWorld=function(){TAGF57.clear();FALANDO163.clear();const r=_dw.apply(this,arguments);try{tagsDesenha57()}catch(e){}return r}}
