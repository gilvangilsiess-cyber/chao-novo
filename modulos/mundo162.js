/* ===== v149 · GRÁFICOS 162: o resto do mundo =====
   Árvores, araucárias, coqueiros, arbustos, pedras, tocos e minérios esculpidos do zero; construções, móveis e objetos
   com acabamento novo. Cada desenho leva junto a direção de cada ponto, e o sol, o poste e o fogo batem no lado certo.
   Tudo nasce no ajudante em segundo plano e fica guardado no aparelho: da segunda vez em diante já abre pronto. */
const NOR162=new WeakMap(),FEITO162=new WeakSet(),FOLHA162=new Map(),VER162='olive162-7';let DB162=null,LIDO162=false;const COFRE162=new Map(),FILA162=[];let VOO162=0;
/* cores das folhas por estação */
const FOL162={pri:{cor:'#3f9a34',alto:'#56b53e',baixo:'#2a7030',luz:'#9ae05a',som:'#1f5a2a'},ver:{cor:'#2f8a34',alto:'#40a03a',baixo:'#1f6430',luz:'#7ccc4c',som:'#174a26'},
 out:[{cor:'#d9822a',alto:'#efa536',baixo:'#a8521f',luz:'#ffd05a',som:'#7e3618'},{cor:'#c23f2c',alto:'#dc6236',baixo:'#8a2422',luz:'#f59a52',som:'#64181e'},{cor:'#d8a824',alto:'#efc944',baixo:'#9c7018',luz:'#fbe88a',som:'#745010'}],
 inv:{cor:'#dfe8f2',alto:'#f6faff',baixo:'#9fb4cc',luz:'#ffffff',som:'#7e98b6'},ipe:{cor:'#f0b51e',alto:'#ffd23c',baixo:'#c07c12',luz:'#fff08a',som:'#945a10'},arauc:{cor:'#2f7a3a',alto:'#3f9146',baixo:'#1f5a30',luz:'#6cb858',som:'#174526'},fig:{cor:'#2f8038',alto:'#43994a',baixo:'#1f5a30',luz:'#7cc65a',som:'#174626'}};

/* ---------- cofre: guarda os desenhos prontos no aparelho ---------- */
(()=>{const fim=()=>{LIDO162=true;corre162()};try{const r=indexedDB.open('olive-arte',1);r.onupgradeneeded=()=>{r.result.createObjectStore('arte')};r.onerror=fim;r.onblocked=fim;
  r.onsuccess=()=>{DB162=r.result;try{const t=DB162.transaction('arte','readwrite'),L=t.objectStore('arte'),v=L.get('versao');v.onsuccess=()=>{if(v.result!==VER162){L.clear();L.put(VER162,'versao');return}const k=L.getAllKeys(),a=L.getAll();a.onsuccess=()=>{try{k.result.forEach((q,i)=>{if(q!=='versao')COFRE162.set(q,a.result[i])})}catch(e){}}};t.oncomplete=fim;t.onerror=fim;t.onabort=fim}catch(e){fim()}};setTimeout(()=>{if(!LIDO162)fim()},2500)}catch(e){fim()}})();
function guarda162(id,v){if(!DB162)return;try{DB162.transaction('arte','readwrite').objectStore('arte').put(v,id)}catch(e){}}
/* fila tranquila: só anda quando os bichos não estão pedindo nada. faz() monta o pedido na hora */
function pede162(id,faz,pronto,frente){const J={id,faz,pronto};frente?FILA162.unshift(J):FILA162.push(J);corre162()}
function corre162(){if(!LIDO162)return;const t0=performance.now();while(FILA162.length){const c=COFRE162.get(FILA162[0].id);if(c?performance.now()-t0>9:!(VOO162<2&&FILA161.length<4))break;const J=FILA162.shift();if(c){COFRE162.delete(J.id);try{J.pronto(c.b,c.n,c.w,c.h)}catch(e){avisoFalha('mundo162 '+J.id+': '+e.message)}continue}
    let m=null;try{m=J.faz()}catch(e){avisoFalha('mundo162 '+J.id+': '+e.message)}if(!m)continue;VOO162++;const w=m.op.w||m.w,h=m.op.h||m.h;FILA161.push({msg:m,pronto:(b,nn)=>{VOO162--;if(b){try{J.pronto(b,nn,w,h);guarda162(J.id,{b,n:nn,w,h})}catch(e){avisoFalha('mundo162 '+J.id+': '+e.message)}}setTimeout(corre162,W161?6:140)}});anda161()}}
setInterval(()=>{if(FILA162.length)corre162()},30);
/* desenho de 2 pontos por unidade vira imagem de 4, como o resto da arte do jogo */
function dobra162(b,w,h,alvo){if(M189.on&&!alvo){const c=M189.figura(b,w,h,2);guarda186(c,b,w,h);return c}const p=tela161(b,w,h),c=alvo||document.createElement('canvas');if(!alvo){c.width=w*2;c.height=h*2}const g=c.getContext('2d');g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,c.width,c.height);g.imageSmoothingEnabled=false;g.drawImage(p,0,0,c.width,c.height);g.restore();return c}
function assume162(im,n,w,h){if(n)NOR162.set(im,tela161(n,w,h));try{REL160.delete(im)}catch(e){}try{SIL158.delete(im)}catch(e){}}

/* ---------- árvores ---------- */
const TAM162=[[88,124],[116,164],[132,192]],flor162=(c,f)=>Object.assign({flor:f},c);
function cor162(v,e){return e===0?(v%2===0?flor162(FOL162.pri,v%4===0?'#ffe4f0':'#fffdf0'):FOL162.pri):e===1?FOL162.ver:FOL162.out[v%3]}
function arvore162(v,e,t,frente){v=v%6;const id='arv'+v+'_'+e+'_'+t,r=FOLHA162.get(id);if(r!==undefined)return r;FOLHA162.set(id,null);const[w,h]=TAM162[t];
  pede162(id,()=>({mod:'arv',q:e===3?{s:v+1,t,nua:1,neve:1}:{s:v+1,t,C:cor162(v,e),musgo:v%3===1},op:{w,h,ox:w>>1,oy:h-8,yaw:0,pit:.26,norm:1}}),(b,n)=>{const c=dobra162(b,w,h);assume162(c,n,w,h);FOLHA162.set(id,c)},frente);return null}
{const _a=arv33;arv33=function(v,e,grande,peq){return arvore162(v,e,peq?0:grande?2:1,true)||_a.apply(this,arguments)}}
/* araucária na medida certa de cada lugar, sem esticar a imagem */
function arauca162(k,neve){const e=k>2?2.3:k>1.38?1.45:k>1.2?1.3:1.15,id='arauc'+e+(neve?'n':''),r=FOLHA162.get(id);if(r!==undefined)return r;FOLHA162.set(id,null);const w=Math.ceil(33*e)*2,h=Math.ceil(51*e)*2;
  pede162(id,()=>({mod:'arauc',q:{e,s:2,C:FOL162.arauc,neve:neve?1:0},op:{w,h,ox:w>>1,oy:h-Math.round(5*e),yaw:0,pit:.34,norm:1}}),(b,n)=>{const c=dobra162(b,w,h);assume162(c,n,w,h);c.pe162=Math.round(5*e)/2;FOLHA162.set(id,c)},true);return null}
{const _a=arauc61;arauc61=function(x,y,X,Y,sh,now,esc){const c=arauca162(esc||1.3,S.est===3);if(!c)return _a.apply(this,arguments);const w=c.width/AR,h=c.height/AR;sway(c,X+8-w/2+sh,Y+16-h+c.pe162,Y+16,.01,x*.7+y*.2,now)}}
{const _f=figuraArvore;figuraArvore=function(x,y,p){const r=_f.apply(this,arguments);if(r&&r.img&&SPR_ARAUC.includes(r.img)){const c=arauca162(r.h/48,S.est===3);if(c){const w=c.width/AR,h=c.height/AR;return{img:c,ox:-w/2,oy:-h+c.pe162,w,h}}}return r}}

/* ---------- toco e pedregulho: o especial é maior que o comum, sem exagero ---------- */
function solta162(id,mod,q,w,h,oy,put,pit){pede162(id,()=>({mod,q,op:{w,h,ox:w>>1,oy,yaw:0,pit:pit||.5,k:q.k||1,norm:1}}),(b,n)=>{const c=dobra162(b,w,h);assume162(c,n,w,h);put(c)})}
function terreno162(){for(let v=0;v<2;v++){
  solta162('tocoG'+v,'toco',{s:v+2,g:1.35,h:8.6,k:1.56,cog:v===0?1:0,musgo:1,broto:v?1:0},60,56,44,c=>{TOCO68.g[v]=c});solta162('tocoP'+v,'toco',{s:v+5,g:.92,k:1.5,musgo:v},42,36,28,c=>{TOCO68.p[v]=c});
  solta162('pedraG'+v,'pedra',{s:v+4,g:1.55,k:1.62,musgo:1},66,58,48,c=>{PEDREG68.g[v]=c});solta162('pedraP'+v,'pedra',{s:v+1,g:1,k:1.4,musgo:1-v},42,38,30,c=>{PEDREG68.p[v]=c})}}
/* os desenhos têm um respiro embaixo pra raiz da frente: desce esse tanto */
{const _d=desenhaObj68;desenhaObj68=function(spr,o,X,Y,x,y){if(o==='R'){pedraD162(spr,X,Y,x,y);return}if(o!=='u'&&o!=='O')return _d.apply(this,arguments);const T=o==='u'?TOCO68:PEDREG68,d=duplo68(x,y),im=T[d?'g':'p'][HS(x,y)%2];if(!NOR162.has(im))return _d.apply(this,arguments);const w=im.width/AR,h=im.height/AR;D(im,X+(d?16:8)-w/2,Y+16-h+(d?3:2))}}
sombra68=function(x,y,X,Y){return duplo68(x,y)?[X+16,Y+14,12]:[X+8,Y+14,8]};

/* ---------- arte refeita por cima da antiga: quem já usa a imagem passa a usar a nova ---------- */
function troca162(k,mod,q,oy,pit){const im=ART[k];if(!im||!im.getContext||FEITO162.has(im))return;FEITO162.add(im);const w=im.width>>1,h=im.height>>1;pede162('n_'+k,()=>({mod,q,op:{w,h,ox:w>>1,oy:h-oy,yaw:0,pit:pit||.5,k:q.k||1,norm:1}}),(b,n)=>{if(ART[k]!==im){FEITO162.delete(im);return}dobra162(b,w,h,im);assume162(im,n,w,h)})}
const VEIO162={ore_cobre:[[84,30,20],[150,64,34],[214,112,56],[246,168,96],[255,224,170]],ore_ouro:[[110,64,16],[178,118,24],[236,184,48],[255,222,104],[255,250,206]],ore_ferro:[[34,56,98],[70,110,164],[126,172,220],[188,220,248],[244,252,255]]},
 CRIS162={ore_cristal:[[24,92,140],[48,150,200],[104,212,240],[182,244,252],[244,255,255]],ore_ametista:[[64,30,110],[108,58,170],[160,100,224],[206,164,250],[246,232,255]],ore_topazio29:[[130,20,84],[196,48,128],[244,110,176],[255,176,214],[255,236,246]],ore_aguamar29:[[16,92,96],[34,146,146],[86,206,196],[168,240,226],[238,255,250]],ore_diamante29:[[96,120,160],[150,178,214],[206,226,246],[236,246,255],[255,255,255]]};
/* três formatos de cada pedra e de cada minério, um pouco maiores que o quadrado antigo: a mina deixa de ser carimbo */
const PED162=new WeakMap();
function pedraD162(spr,X,Y,x,y){const L=PED162.get(spr),im=L&&L[(x*7+y*13)%3];if(!im){D(spr,X,Y);return}D(im,X+8-im.width/AR/2,Y+16-im.height/AR+3)}
function varia162(k,mod,q,kk,pit){const im=ART[k];if(!im||PED162.has(im))return;const L=[];PED162.set(im,L);for(let v=0;v<3;v++)solta162('ped_'+k+v,mod,Object.assign({},q,{s:q.s+v,k:kk}),44,44,36,c=>{L[v]=c},pit)}
function natureza162(){varia162('rock','pedra',{s:1,g:1,musgo:0},1.46);varia162('mrock','pedra',{s:6,g:.98,C:{cor:'#6f6872',racha:'#38333f'}},1.52);{let j=0;for(const k in VEIO162)varia162(k,'minerio',{s:++j*3,veio:VEIO162[k]},1.42);for(const k in CRIS162)varia162(k,'minerio',{s:++j*3,veio:CRIS162[k],cristal:1},1.34,.42)}
  troca162('rock','pedra',{s:2,g:1,k:1.24},5);troca162('mrock','pedra',{s:7,g:.98,k:1.28,C:{cor:'#6f6872',racha:'#38333f'}},5);let j=0;for(const k in VEIO162)troca162(k,'minerio',{s:++j,k:1.22,veio:VEIO162[k]},5);for(const k in CRIS162)troca162(k,'minerio',{s:++j,k:1.06,veio:CRIS162[k],cristal:1},5,.42);
  const e0=S&&S.est||0;for(let i=0;i<4;i++){const e=(e0+i)%4,B=e===0?FOL162.pri:e===1?FOL162.ver:e===2?FOL162.out[0]:FOL162.inv;troca162('bushB'+e,'arbusto',{s:e+1,k:1.42,C:B},4);troca162('bushP'+e,'arbusto',{s:e+6,k:1.42,C:e===0?flor162(B,'#ffd0e6'):e===2?FOL162.out[1]:B,fruta:[0,'#d8323a','#7a3ab0',0][e]},4)}
  troca162('coqueiro0','coco',{s:0},5,.26);troca162('coqueiro1','coco',{s:1},5,.26);
  troca162('v3_laranja0','arv',{s:3,t:0,k:.60,C:flor162(FOL162.ver,'#ffffff')},5,.26);troca162('v3_laranja1','arv',{s:3,t:0,k:.60,C:FOL162.ver,fruta:'#f08a24'},5,.26);troca162('v3_ipe0','arv',{s:5,t:1,k:.74,C:FOL162.ver},6,.26);troca162('v3_ipe1','arv',{s:5,t:1,k:.74,C:FOL162.ipe},6,.26);
  troca162('figueira','figueira',{C:flor162(FOL162.fig,'#c65a94')},14,.26)}

/* ---------- construções, móveis e objetos: acabamento ---------- */
const PCASA162=document.createElement('canvas'),GC162=PCASA162.getContext('2d',{willReadFrequently:true});
const CASA162=/^(house|ferraria|marcenaria|casa_|capela|cabana_|v4(est|esc|ate|cli)|base_|coop2)/,OBJ162=/^(quitanda|stall|fountain|board|sign|bench|crate|planter|quiosque|canoa|lamp|mo_|v3_(mesa|poco|espant|balanco|placa|barris|forno|correio|colmeia|lenha|bebed|canoa))/;
/* só entra quem é desenhado em pontos de 2: os outros ficariam borrados */
function le162(im,k){const W=im.width,H=im.height,w=W>>1,h=H>>1;PCASA162.width=W;PCASA162.height=H;GC162.clearRect(0,0,W,H);GC162.drawImage(im,0,0);const D_=GC162.getImageData(0,0,W,H).data,d=new Uint8ClampedArray(w*h*4);let dif=0,tr=0,op=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const a=(y*2*W+x*2)*4,b=(y*w+x)*4;d[b]=D_[a];d[b+1]=D_[a+1];d[b+2]=D_[a+2];d[b+3]=D_[a+3];const al=D_[a+3];if(al>8&&al<200)tr++;if(al>=200)op++;if(Math.abs(D_[a]-D_[a+4])+Math.abs(D_[a+1]-D_[a+W*4+1])+Math.abs(al-D_[a+W*4+3])>9)dif++}/* a rede do Seu Nonato fica na parede, não num buraco */if(/^casa_nonato/.test(k))for(let y=h>>1;y<h;y++){let a=-1,z=-1;for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>120){if(a<0)a=x;z=x}for(let x=a;a>=0&&x<z;x++){const i=(y*w+x)*4;if(d[i+3]<120){d[i]=188;d[i+1]=198;d[i+2]=206;d[i+3]=255}}}return dif>w*h*.012||tr>op*.04||op<40?null:d}
function acabamento162(){const L=Object.keys(ART).filter(k=>CASA162.test(k)||OBJ162.test(k)).sort((a,b)=>(CASA162.test(b)?1:0)-(CASA162.test(a)?1:0));for(const k of L){const im=ART[k];if(!im||!im.getContext||FEITO162.has(im)||im.width%2||im.height%2||im.width<24||im.width>420)continue;FEITO162.add(im);const w=im.width>>1,h=im.height>>1,casa=CASA162.test(k);
  pede162('a_'+k,()=>{if(ART[k]!==im)return null;const d=le162(im,k);if(!d)return null;return{a:1,d,w,h,op:{casa,musgo:casa&&!/^(v4ate|capela|casa_jurema)/.test(k),norm:1}}},(b,n)=>{if(ART[k]!==im||b.length!==w*h*4)return;const g=im.getContext('2d'),p=tela161(b,w,h);g.save();g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=false;g.globalCompositeOperation=/^casa_nonato/.test(k)?'source-over':'source-atop';g.drawImage(p,0,0,im.width,im.height);g.restore();assume162(im,n,w,h)})}}
function mundo162(){try{terreno162.ja||(terreno162.ja=1,terreno162());const e=S&&S.est||0;for(let v=0;v<6;v++)for(let t=0;t<3;t++)arvore162(v,e,t);arauca162(1.3,e===3);natureza162();/* aparelho sem ajudante: só a natureza, pra não travar */if(W161)acabamento162()}catch(x){avisoFalha('mundo162: '+x.message)}}
{const _a=aplicarArte2;aplicarArte2=function(){const r=_a.apply(this,arguments);clearTimeout(mundo162.t);mundo162.t=setTimeout(mundo162,60);return r}}
/* a estação que vem já fica pronta na última semana, e a que passou sai da memória */
{const _b=buildSeason;buildSeason=function(){const r=_b.apply(this,arguments);try{if(ART.ready&&S){const e=S.est;for(const k of[...FOLHA162.keys()]){const m=/^arv\d+_(\d)_/.exec(k);if(m&&+m[1]!==e&&+m[1]!==(e+1)%4&&FOLHA162.get(k))FOLHA162.delete(k)}for(let v=0;v<6;v++)for(let t=0;t<3;t++)arvore162(v,e,t)}}catch(x){}return r}}
setInterval(()=>{try{if(S&&S.dia>=24&&LIDO162&&!FILA162.length)for(let v=0;v<6;v++)for(let t=0;t<3;t++)arvore162(v,(S.est+1)%4,t)}catch(e){}},9000);
if(ART.ready)mundo162();

