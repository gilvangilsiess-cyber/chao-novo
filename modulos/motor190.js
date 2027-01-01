/* ===== MOTOR 190: o jogo desenha direto na placa de vídeo =====
   (É o motor da 161 refeito no ponto que embaralhava as figuras no S23 Ultra: lá as folhas do álbum eram uma pilha única, que crescia no meio
   do jogo; aqui cada folha é uma textura comum, separada, do jeito que qualquer jogo de celular usa. E ele se confere sozinho: de tempos em
   tempos lê da placa algumas figuras já desenhadas e, se alguma não bater com o original, sai de cena e o jogo volta para o caminho antigo.)
   Até a 160 o mundo era pintado em três telas comuns (cena, luz e máscara) e as três eram copiadas para a placa de vídeo a cada quadro:
   o celular pintava tudo duas vezes e ainda esperava a cópia. Agora cada figura mora uma vez só na placa (num álbum) e o quadro inteiro
   vira uma lista de recortes, mandada de uma vez. O resto do jogo não percebe: a "caneta" daqui responde aos mesmos comandos de antes.
   O que a placa não sabe fazer sozinha (letra, recorte redondo, filtro) é riscado num rascunho pequeno e entra como figura.
   Aparelho sem WebGL 2, ou motor que falhar, volta sozinho para o caminho antigo. */
window.M189=(()=>{
'use strict';
const CP=window.CanvasRenderingContext2D&&CanvasRenderingContext2D.prototype,HC=window.HTMLCanvasElement&&HTMLCanvasElement.prototype,gc0=HC&&HC.getContext;
if(!CP||!gc0)return{on:false};
/* ---------- 1. figura mexida ganha número novo ----------
   É assim que o álbum sabe que precisa trocar uma figura. E tela pequena que não aparece na página fica na memória comum:
   ler os pontos dela não faz mais a placa de vídeo parar. */
const SOFT={willReadFrequently:true},TETO=720*720;
HC.getContext=function(t,o){if(t!=='2d')return gc0.apply(this,arguments);const j=this.k189;if(j)return j;
  if(!o&&!this.isConnected&&this.width*this.height<=TETO)o=SOFT;const k=gc0.call(this,t,o);if(k){this.k189=k;k.v189=1}return k};
for(const p of['width','height']){const d=Object.getOwnPropertyDescriptor(HC,p);Object.defineProperty(HC,p,{configurable:true,enumerable:d.enumerable,get:d.get,set(v){d.set.call(this,v);const k=this.k189;if(k)k.v189=(k.v189|0)+1}})}
for(const n of['fill','stroke','fillRect','strokeRect','clearRect','drawImage','putImageData','fillText','strokeText','reset']){const f=CP[n];if(f)CP[n]=n==='drawImage'?function(im){this.v189=(this.v189|0)+1;if(im&&im.fig189)arguments[0]=im.real;return f.apply(this,arguments)}:function(){this.v189=(this.v189|0)+1;return f.apply(this,arguments)}}

const FT0=CP.fillText,RT0=CP.strokeText,MT0=CP.measureText;
/* ---------- 2. números de cor ---------- */
const NUM=[0,0,0,1],CA=new Map();
/* cor de transparência variável: o texto pronto, um para cada um dos 255 passos que a tela consegue mostrar */
window.cA=function(p,v){let t=CA.get(p);if(t===undefined){if(CA.size>3000)CA.clear();CA.set(p,t=[])}const k=v>=1?255:v>0?Math.round(v*255):v===v?0:256,s=t[k];return s===undefined?t[k]=k===256?p+'NaN)':p+(k===255?'1':k?(k/255).toFixed(4):'0')+')':s};
const CORES=new Map(),NOME=(()=>{const c=document.createElement('canvas');c.width=c.height=1;return gc0.call(c,'2d',SOFT)})(),PRETO={c:0,a:1,s:'#000000'};
const rz=(a,b)=>Math.sqrt(a*a+b*b);
const hx=c=>c<58?c-48:(c|32)-87;
function cor(s){let q=CORES.get(s);if(q!==undefined)return q;q=null;const n=s.length;
  if(s.charCodeAt(0)===35){if(n===7){const v=parseInt(s.slice(1),16);if(v===v)q={c:(v>>16&255)|(v&0xff00)|(v&255)<<16,a:1,s}}else if(n===4){const r=hx(s.charCodeAt(1))*17,g=hx(s.charCodeAt(2))*17,b=hx(s.charCodeAt(3))*17;if(r>=0&&g>=0&&b>=0)q={c:r|g<<8|b<<16,a:1,s}}}
  else if(s.charCodeAt(0)===114&&s.charCodeAt(1)===103&&s.charCodeAt(2)===98){/* rgb(…) e rgba(…): lê número por número, sem montar pedaços de texto */let i=s.charCodeAt(3)===97?4:3,k=0,v=0,f=0,t=0,ok=s.charCodeAt(i)===40;const N=NUM;N[3]=1;for(i++;ok&&i<n;i++){const c=s.charCodeAt(i);if(c>=48&&c<=57){if(f){v+=(c-48)*f;f*=.1}else v=v*10+c-48;t=1}else if(c===46&&!f)f=.1;else if(c===44||c===41){if(!t||k>3){ok=false;break}N[k++]=v;v=0;f=0;t=0;if(c===41){ok=i===n-1;break}}else if(c!==32)ok=false}
    if(ok&&k>=3){const l=v=>v>255?255:Math.round(v);q={c:l(N[0])|l(N[1])<<8|l(N[2])<<16,a:N[3]>1?1:N[3],s};if(n>25)return q}
    else{const m=/^rgba?\(\s*([-+\d.e]+)\s*,\s*([-+\d.e]+)\s*,\s*([-+\d.e]+)\s*(?:,\s*([-+\d.e]+)\s*)?\)$/.exec(s);if(m){const l=v=>v<0?0:v>255?255:Math.round(v);let a=m[4]===undefined?1:+m[4];if(a===a)q={c:l(+m[1])|l(+m[2])<<8|l(+m[3])<<16,a:a<0?0:a>1?1:a,s}}}}
  if(!q){NOME.fillStyle='#010203';NOME.fillStyle=s;const a=NOME.fillStyle;NOME.fillStyle='#030201';NOME.fillStyle=s;const b=NOME.fillStyle;if(a===b&&a!==s){const z=cor(a);if(z)q={c:z.c,a:z.a,s:a}}}
  if(CORES.size>6000)CORES.clear();CORES.set(s,q);return q}

/* ---------- 2b. figura: só os pontos, sem uma tela inteira por trás ----------
   Cada pose de cada morador e de cada bicho era uma tela do navegador, e com o dobro do tamanho do desenho. Mil telas dessas enchem a
   memória e obrigam o celular a parar para fazer faxina. A figura guarda só os pontos do desenho; vira tela apenas se um menu pedir. */
class Figura{constructor(d,w,h,k){this.d=d;this.w2=w;this.h2=h;this.k=k||1;this.width=w*this.k;this.height=h*this.k;this.nit=this.k===2;this.cv=null;this.ex=false;this.co=undefined;this.e189=undefined}
  get real(){if(this.cv)return this.cv;const c=document.createElement('canvas');c.width=this.w2;c.height=this.h2;c.getContext('2d',SOFT).putImageData(new ImageData(this.d instanceof Uint8ClampedArray?this.d:new Uint8ClampedArray(this.d),this.w2,this.h2),0,0);if(this.k===1)return this.cv=c;
    const q=document.createElement('canvas');q.width=this.width;q.height=this.height;const g=q.getContext('2d',SOFT);g.imageSmoothingEnabled=false;g.drawImage(c,0,0,this.width,this.height);return this.cv=q}
  /* alguém vai riscar por cima: daqui em diante vale a tela */
  getContext(t,o){const c=this.real;this.ex=true;return c.getContext(t,o)}toDataURL(...a){return this.real.toDataURL(...a)}
  /* parte pintada, com folga: [x, y, largura, altura] no tamanho aparente, ou nada se não valer a pena */
  corte(){if(this.co!==undefined)return this.co;const w=this.w2,h=this.h2,d=this.d,k=this.k,W=this.width,H=this.height;let q=null;if(W*H>=600&&W<=512&&H<=512){let a=w,b=h,x1=-1,y1=-1;for(let y=0,i=3;y<h;y++)for(let x=0;x<w;x++,i+=4)if(d[i]){if(x<a)a=x;if(x>x1)x1=x;if(y<b)b=y;y1=y}
    if(x1>=0){a=Math.max(0,a*k-2);b=Math.max(0,b*k-2);const c=Math.min(W,(x1+1)*k+2),e=Math.min(H,(y1+1)*k+2);if((c-a)*(e-b)<W*H*.9)q=[a,b,c-a,e-b]}}return this.co=q}}
Figura.prototype.fig189=true;

/* ---------- 3. fita: a lista de recortes de uma tela ----------
   Cada recorte tem 4 cantos de 10 números: lugar (2), ponto da figura (2), limites (4), tinta e jeito. */
class Fita{constructor(c){this.cap=c;this.f=new Float32Array(c*40);this.u=new Uint32Array(this.f.buffer);this.n=0;this.l=[];this.nl=0}
  zera(){this.n=0;this.nl=0}
  cresce(){const f=new Float32Array(this.cap*80);f.set(this.f);this.cap*=2;this.f=f;this.u=new Uint32Array(f.buffer)}}
const JR=256,JE=512,JA=768,JF=1024,JP=1280,JC=1536 /* jeitos: retângulo, elipse, anel, risco, beirada, risco de ponta redonda */,RAS=4096 /* mora no rascunho */,AVU=8192 /* textura própria */,PTO=16384,BOR=32768,FUR=65536,NIT=131072;
function lote(F,b,t,s,g){const a=F.nl?F.l[F.nl-1]:null;if(a&&a.b===b&&a.s===s&&a.g===g&&b!==3&&(t===null||a.t===null||a.t===t)){if(t!==null)a.t=t;return}
  let q=F.l[F.nl];if(!q)q=F.l[F.nl]={i:0,b:0,t:null,s:null,g:null};F.nl++;q.i=F.n;q.b=b;q.t=t;q.s=s;q.g=g}
/* os números vão por uma caixa fixa (Z): passados de mão em mão, cada um deles viraria lixo de memória a cada desenho */
const Z=new Float64Array(20);
function poe(F,cor,j){if(F.n===F.cap)F.cresce();const f=F.f,u=F.u,l0=Z[16],l1=Z[17],l2=Z[18],l3=Z[19];let o=F.n*40;F.n++;
  f[o]=Z[0];f[o+1]=Z[1];f[o+2]=Z[2];f[o+3]=Z[3];f[o+4]=l0;f[o+5]=l1;f[o+6]=l2;f[o+7]=l3;u[o+8]=cor;u[o+9]=j;o+=10;
  f[o]=Z[4];f[o+1]=Z[5];f[o+2]=Z[6];f[o+3]=Z[7];f[o+4]=l0;f[o+5]=l1;f[o+6]=l2;f[o+7]=l3;u[o+8]=cor;u[o+9]=j;o+=10;
  f[o]=Z[8];f[o+1]=Z[9];f[o+2]=Z[10];f[o+3]=Z[11];f[o+4]=l0;f[o+5]=l1;f[o+6]=l2;f[o+7]=l3;u[o+8]=cor;u[o+9]=j;o+=10;
  f[o]=Z[12];f[o+1]=Z[13];f[o+2]=Z[14];f[o+3]=Z[15];f[o+4]=l0;f[o+5]=l1;f[o+6]=l2;f[o+7]=l3;u[o+8]=cor;u[o+9]=j}

/* ---------- 4. álbum: onde as figuras moram na placa ---------- */
const LA=2048,LRT=520,UR=8,UV=9,UG=10,UK=11,US=12 /* lugares das texturas na placa: 0 a 7 são as folhas; US é só para carregar */,ST={sinc:0,vazio:0,q:0,l:0,up:0,upx:0,ra:0,tx:0,av:0,rt:0,cop:0,pag:0,porque:{}};
let gl=null,GER=0,FR=1,NLA=0,MAXL=8,PAG=[],AVS=[],CHU=[];
const poeEm=(u,t)=>{gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,t)};
/* textura comum, do jeito mais antigo e mais usado que existe. Folha do álbum nasce preenchida com transparente */
function folha(w,h,filtro,cheia){const t=gl.createTexture();poeEm(US,t);filtros(filtro);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,cheia?new Uint8Array(w*h*4):null);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);return t}
const novaPag=n=>({n,t:folha(LA,LA,gl.LINEAR,true),y:0,sh:[],u:0,es:[],px:0,ger:0});
function cabe(p,w,h){let b=null;for(const s of p.sh)if(s.h>=h&&s.x+w<=LA&&(!b||s.h<b.h))b=s;const A=Math.min(LA-p.y,(h+7)&~7);
  if((!b||b.h>h*1.3+8)&&A>=h){b={y:p.y,h:A,x:0};p.y+=A;p.sh.push(b)}if(!b)return null;const x=b.x;b.x+=w;p.px+=w*h;return{p,x,y:b.y,u:0,g:p.ger}}
/* a folha aberta recebe as novas; sempre sobra uma folha vazia de reserva, preparada no fim do quadro */
let ABERTA=0;
function aloca(w,h){let s=cabe(PAG[ABERTA],w,h);if(s)return s;for(let i=0;i<PAG.length;i++)if(!PAG[i].es.length&&(s=cabe(PAG[i],w,h))){ABERTA=i;return s}
  for(let i=0;i<PAG.length;i++)if(s=cabe(PAG[i],w,h))return s;return null}
function esvazia(p){for(const e of p.es)if(e.p===p)e.g=-1;p.ger++;p.y=0;p.sh.length=0;p.es.length=0;p.px=0;p.u=0;ST.pag++;RON.t=Math.min(RON.t,FR+3)}
function reserva(){for(const p of PAG)if(!p.es.length)return;
  /* menos gente em uso nos últimos 2 segundos: é a mais barata de esvaziar. Se todas têm gente em uso, nasce mais uma folha; só no limite uma folha em uso é esvaziada, e quem estava nela sobe de novo no mesmo quadro em que for desenhado */
  let v=null,vm=1e9;for(let i=0;i<PAG.length;i++){const p=PAG[i];if(i===ABERTA)continue;let m=0;for(const e of p.es)if(e.p===p&&FR-e.u<130)m+=e.w*e.h*e.q*e.q;if(m<vm){vm=m;v=p}}
  if(NLA<MAXL&&(!v||vm>0)){maisFolhas();return}if(v)esvazia(v)}
function filtros(f){const a=gl.TEXTURE_2D;gl.texParameteri(a,gl.TEXTURE_MIN_FILTER,f);gl.texParameteri(a,gl.TEXTURE_MAG_FILTER,f);gl.texParameteri(a,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(a,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)}
/* mais uma folha: só cria, não mexe nas que já existem */
function maisFolhas(){PAG.push(novaPag(NLA));NLA++;RON.t=Math.min(RON.t,FR+3)}
/* entrada em lugar novo: com a tela ainda escura, cada quadro prepara só um tanto e o resto fica para o próximo */
const FRIO={on:false,ate:0,falta:0},passou=()=>performance.now()>FRIO.ate;
function abreFoto(im){if(im.ab189)return;im.ab189=1;const u=im.currentSrc||im.src,fim=b=>{im.ab189=0;const e=im.e189;if(b!==im&&e!==undefined&&e.g===GER){if(b.close)b.close();return}im.bm189=b};if(!window.createImageBitmap||!window.fetch){fim(im);return}
  fetch(u).then(r=>r.blob()).then(b=>createImageBitmap(b,{premultiplyAlpha:'premultiply',colorSpaceConversion:'none'})).then(fim).catch(()=>fim(im))}
/* a figura que vai ser desenhada: já está no álbum? continua igual? */
function ent(im){const e=im.e189;if(e!==undefined&&e.g===GER){const k=e.k;if(k===null||k.v189===e.v){if(e.u!==FR){e.u=FR;if(e.p)e.p.u=FR;if(e.s)e.s.u=FR}return e}}return entra(im,e)}
function entra(im,e){if(im instanceof Tela)return im.rt?im.fonte():null;if(im&&im.fig189){if(im.ex)return ent(im.cv);return entraF(im,e)}if(!im||im.complete===false)return null;const w=im.naturalWidth||im.width,h=im.naturalHeight||im.height;if(!(w>0&&h>0))return null;
  let k=null,fonte=im;if(im.getContext){k=im.k189||im.getContext('2d');if(!k)return null}else if(im.src!==undefined&&w*h>4096){fonte=im.bm189;if(!fonte){if(FRIO.on){abreFoto(im);FRIO.falta++;return null}fonte=im;ST.sinc++}}
  if(FRIO.on&&w*h>1500&&passou()){FRIO.falta++;return null}
  if(!e||e.g!==GER||e.w!==w||e.h!==h){if(e&&e.g===GER)solta(e);e=im.e189={g:GER,k,v:-1,w,h,u:0,p:null,s:null,x:0,y:0,n:0,t:null,sl:null,q:1,nit:false};
    if(k===null&&im.addEventListener&&!im.o189){im.o189=1;im.addEventListener('load',()=>{im.e189=undefined})}}
  if(e.t===null&&(w>1000||h>1000||w*h>560000)){e.t=avulsa(w,h);e.t.d=e}
  if(e.t!==null){if(e.v!==-1&&e.u===FR){e.t.livre=true;e=im.e189=Object.assign({},e,{t:avulsa(w,h)});e.t.d=e}e.t.u=FR;poeEm(US,e.t.t);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,fonte);ST.av++}
  else{/* mudou no meio do quadro, depois de já ter sido desenhada: a de antes fica onde está até o quadro sair */
    if(e.s===null||e.s.u===FR){let s=null;if(e.sl)for(const q of e.sl)if(q.u<FR&&q.g===q.p.ger){s=q;break}if(!s){s=aloca(w,h);if(!s){e.t=avulsa(w,h);e.t.d=e;e.v=-1;return entra(im,e)}if(e.s){(e.sl=(e.sl||[e.s]).filter(q=>q.g===q.p.ger)).push(s)}s.p.es.push(e)}e.s=s;e.p=s.p;e.x=s.x;e.y=s.y;e.n=s.p.n}
    e.s.u=FR;e.p.u=FR;poeEm(US,e.p.t);gl.texSubImage2D(gl.TEXTURE_2D,0,e.x,e.y,w,h,gl.RGBA,gl.UNSIGNED_BYTE,fonte);lembra(e,im)}
  if(fonte!==im){im.bm189=undefined;if(fonte.close)fonte.close()}
  e.v=k===null?0:k.v189;e.u=FR;ST.up++;ST.upx+=w*h;return e}
/* cor já multiplicada pela transparência, que é como a placa mistura */
let PES=new Uint32Array(16384),PEB=new Uint8Array(PES.buffer);
function peso(d,n){if(PES.length<n){PES=new Uint32Array(n);PEB=new Uint8Array(PES.buffer)}const s=new Uint32Array(d.buffer,d.byteOffset,n),o=PES;for(let i=0;i<n;i++){const v=s[i],a=v>>>24;if(a===255)o[i]=v;else if(a===0)o[i]=0;else{const r=((v&255)*a+127)/255|0,g=((v>>8&255)*a+127)/255|0,b=((v>>16&255)*a+127)/255|0;o[i]=(r|g<<8|b<<16|a<<24)>>>0}}return PEB}
function entraF(im,e){if(e&&e.g===GER)return e;const w=im.w2,h=im.h2;if(FRIO.on&&w*h>1500&&passou()){FRIO.falta++;return null}const s=aloca(w,h);if(!s)return ent(im.real);e=im.e189={g:GER,k:null,v:0,w:im.width,h:im.height,u:FR,p:s.p,s,x:s.x,y:s.y,n:s.p.n,t:null,sl:null,q:1/im.k,nit:im.nit};s.u=FR;s.p.u=FR;s.p.es.push(e);poeEm(US,s.p.t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texSubImage2D(gl.TEXTURE_2D,0,s.x,s.y,w,h,gl.RGBA,gl.UNSIGNED_BYTE,peso(im.d,w*h));gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);lembra(e,im);ST.up++;ST.upx+=w*h;return e}
function avulsa(w,h){for(const a of AVS)if(a.w===w&&a.h===h&&a.livre&&FR-a.u>3){a.livre=false;return a}const t=folha(w,h,gl.LINEAR,false),a={t,w,h,u:FR,livre:false,d:null};AVS.push(a);return a}
function solta(e){if(e.t){e.t.livre=true;e.t=null}e.g=-1}
/* folha avulsa que ninguém usa há 20 segundos vai embora */
function faxina(){for(let i=AVS.length-1;i>=0;i--){const a=AVS[i];if(FR-a.u>1200){gl.deleteTexture(a.t);if(a.d&&a.d.t===a)a.d.g=-1;AVS.splice(i,1)}}}

/* ---------- 5. telas do motor: para o jogo, um canvas comum ---------- */
const TODAS=[];
class Tela{constructor(nome,w,h,rt){this.nome=nome;this._w=w;this._h=h;this.rt=!!rt;this.F=new Fita(rt?192:nome==='cena'?1024:512);this.fb=null;this.tx=null;this.tw=0;this.th=0;this.fundo=[0,0,0,0];this.fura=nome==='mascara';this.limpa=true;this.sujo=true;this.ch=null;this.e=null;this.na=false;this.real=null;this.pena=new Pena(this);TODAS.push(this);if(rt)this.lugar()}
  get width(){return this._w}set width(v){this._w=v|0;this.nova()}get height(){return this._h}set height(v){this._h=v|0;this.nova()}
  getContext(){return this.pena}
  nova(){this.F.zera();this.limpa=true;this.sujo=true;this.fundo=[0,0,0,0];this.pena.zera();if(this.real){this.real.width=this._w;this.real.height=this._h}}
  /* pedaço de chão: uma textura só dele (as que ficaram sem dono são reaproveitadas) */
  lugar(){if(!gl)return;let c=null;for(const q of CHU)if(q.dono===null){c=q;break}if(!c){const t=folha(LRT,LRT,gl.LINEAR,false),f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);gl.bindFramebuffer(gl.FRAMEBUFFER,null);CHU.push(c={t,f,w:LRT,h:LRT,u:0,dono:null,livre:false,d:null})}c.dono=this;this.ch=c;this.fb=c.f}
  fonte(){if(!this.ch)this.lugar();if(!this.e)this.e={g:0,k:null,v:0,w:this._w,h:this._h,x:0,y:0,n:0,t:null,p:null,s:null,q:1,nit:false};const e=this.e;e.t=this.ch;if(!this.na&&(this.F.n||this.limpa)){this.na=true;FILA.push(this)}return e}
  alvo(){/* tela inteira (cena, luz, máscara) */if(this.tx&&this.tw===this._w&&this.th===this._h)return;if(this.tx){gl.deleteTexture(this.tx);gl.deleteFramebuffer(this.fb)}this.tw=this._w;this.th=this._h;this.tx=folha(this.tw,this.th,this.nome==='luz'?gl.LINEAR:gl.NEAREST,false);
    this.fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,this.fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,this.tx,0);this.sujo=true}}
const FILA=[];

/* ---------- 6. degradê ---------- */
const NG=128;let tGr=null,GRK=new Map(),GRV=0;const GRL=new Array(NG).fill(null),GRU=new Int32Array(NG).fill(-9),BUFG=new Uint8Array(1024);
class Grad{constructor(t,p){this.t=t;this.p=p;this.s=[];this.k='';this.l=-1;this.r=null}
  addColorStop(o,c){this.s.push([+o,String(c)]);this.k+=o+c+'|';this.r=null}
  /* o mesmo degradê num desenho comum, para o rascunho */
  comum(g){if(this.r)return this.r;const p=this.p,q=this.r=this.t===1?g.createLinearGradient(p[0],p[1],p[2],p[3]):g.createRadialGradient(p[0],p[1],p[2],p[3],p[4],p[5]);for(const s of this.s)try{q.addColorStop(s[0],s[1])}catch(e){}return q}
  linha(){let i=GRK.get(this.k);if(i!==undefined){GRU[i]=FR;return i}let n=0;do{i=GRV;GRV=(GRV+1)%NG;n++}while(GRU[i]===FR&&n<NG);if(GRL[i]!==null)GRK.delete(GRL[i]);GRL[i]=this.k;GRK.set(this.k,i);GRU[i]=FR;
    const S=this.s.map((s,j)=>({o:Math.max(0,Math.min(1,s[0])),c:cor(s[1])||PRETO,j})).sort((a,b)=>a.o-b.o||a.j-b.j),B=BUFG;let j=0;
    if(!S.length)B.fill(0);else for(let x=0;x<256;x++){const t=x/255;while(j<S.length&&S[j].o<=t)j++;const a=S[Math.max(0,j-1)],b=S[Math.min(S.length-1,j)],k=b.o>a.o?Math.max(0,Math.min(1,(t-a.o)/(b.o-a.o))):0,al=a.c.a+(b.c.a-a.c.a)*k,o=x*4;for(let c=0;c<3;c++){const p=a.c.c>>c*8&255,q=b.c.c>>c*8&255;B[o+c]=(p+(q-p)*k)*al+.5}B[o+3]=al*255+.5}
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);poeEm(US,tGr);gl.texSubImage2D(gl.TEXTURE_2D,0,0,i,256,1,gl.RGBA,gl.UNSIGNED_BYTE,B);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);return i}}

/* ---------- 7. rascunho e letras ---------- */
const RW=1024;let RC=null,RG=null,RY=0,RL=[],RTS=[],RTI=0;/* três texturas em rodízio: a que a placa ainda está lendo nunca é mexida */
function rascunho(){if(RC)return;RC=document.createElement('canvas');RC.width=RC.height=RW;RG=gc0.call(RC,'2d',SOFT);RG.v189=0;RC.k189=RG}
function regiao(w,h){rascunho();for(const s of RL)if(s.h>=h&&s.h<=h*1.6+8&&s.x+w<=RW){const x=s.x;s.x+=w;return[x,s.y]}if(RY+h>RW||w>RW)return null;const s={y:RY,h,x:w};RY+=h;RL.push(s);return[0,s.y]}
const LET=new Map(),LARG=new Map();let LETN=0;const MED=(()=>{const c=document.createElement('canvas');c.width=c.height=8;return gc0.call(c,'2d',SOFT)})();
/* letra que cresce e encolhe (um GOOOL! pulsando): em vez de riscar a frase de novo a cada quadro, risca uma vez um pouco maior e a placa ajusta */
const FAM=new Map();
function letra(o,s,esc,risca,mw,fixa){const k=(risca?o._lw+'|'+o._lj+'|':'')+o._fo+'|'+o._ta+'|'+o._tb+'|'+(esc*512|0)+(mw===undefined?'':'|m'+mw)+'|'+s;let q=LET.get(k);if(q){q.u=FR;return q}
  if(!fixa){const fk=o._fo+'|'+s+(risca?'|r':'');let f=FAM.get(fk);if(!f||FR-f.u>90){if(FAM.size>300)FAM.clear();FAM.set(fk,f={n:0,u:FR})}f.u=FR;if(++f.n>2){const g=letra(o,s,Math.pow(2,Math.ceil(Math.log2(esc)*3)/3),risca,mw,true);if(g){q={c:g.c,x:g.x,y:g.y,w:g.w,h:g.h,es:g.es,u:FR};if(LET.size>500)limpaLet();LET.set(k,q);return q}}}
  MED.font=o._fo;MED.textAlign=o._ta;MED.textBaseline=o._tb;const m=MT0.call(MED,s),e=risca?o._lw/2+1:.5,L=(m.actualBoundingBoxLeft||0)+e,R=(m.actualBoundingBoxRight||m.width)+e,A=(m.actualBoundingBoxAscent||10)+e,D=(m.actualBoundingBoxDescent||3)+e,w=Math.ceil((L+R)*esc)+4,h=Math.ceil((A+D)*esc)+4;
  if(!(w>4&&h>4)||w>1000||h>700)return null;const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d',SOFT);g.setTransform(esc,0,0,esc,Math.ceil(L*esc)+2,Math.ceil(A*esc)+2);g.font=o._fo;g.textAlign=o._ta;g.textBaseline=o._tb;g.fillStyle=g.strokeStyle='#fff';
  if(risca){g.lineWidth=o._lw;g.lineJoin=o._lj;g.lineCap=o._lc;g.miterLimit=o._ml;mw===undefined?RT0.call(g,s,0,0):RT0.call(g,s,0,0,mw)}else mw===undefined?FT0.call(g,s,0,0):FT0.call(g,s,0,0,mw);
  q={c,x:Math.ceil(L*esc)+2,y:Math.ceil(A*esc)+2,w,h,es:esc,u:FR};if(LET.size>500)limpaLet();LET.set(k,q);ST.tx++;return q}
function limpaLet(){for(const[a,b]of LET)if(FR-b.u>600)LET.delete(a);if(LET.size>500)LET.clear()}
if(document.fonts&&document.fonts.addEventListener)document.fonts.addEventListener('loadingdone',()=>{LET.clear();LARG.clear()});
/* figura com filtro de cor (dourado, cinza…): fica pronta uma vez e é reaproveitada. Filtro que espalha (desfoque, sombra) segue pelo rascunho */
const FILT=new WeakMap();
function filtrada(im,f){let m=FILT.get(im);if(!m)FILT.set(im,m=new Map());const v=im.k189?im.k189.v189|0:0;let e=m.get(f);if(e===undefined||e.v!==v){if(e===undefined&&m.size>=6||/blur|drop|url/.test(f)||!(im.width>0&&im.height>0)||im instanceof Tela)return null;const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=gc0.call(c,'2d',SOFT);g.filter=f;CP.drawImage.call(g,im.real||im,0,0);e={c,v};m.set(f,e)}return e.c}

/* ---------- 8. a caneta ---------- */
const OP={'source-over':0,lighter:1,'destination-out':2,multiply:3,screen:4,overlay:5,copy:6,'source-atop':7,'destination-over':8,'source-in':9,'destination-in':9,'soft-light':9,'hard-light':9,'color-dodge':9,darken:9,lighten:9,xor:9};
const MIST=[0,0,0,1,2,3,0,0,0,0] /* que mistura da placa atende cada modo */,PAD='10px sans-serif';
const passo=(r)=>Math.max(8,Math.min(64,Math.ceil(Math.sqrt(Math.max(1,r))*5.2)));
let PT=[],NX=new Float64Array(512),NY=new Float64Array(512),DX=new Float64Array(128),DY=new Float64Array(128),DL=new Float64Array(128),JX=new Float64Array(128),JY=new Float64Array(128),JT=new Uint8Array(128);const IX=new Float64Array(512),IY=new Float64Array(512);
class Pena{constructor(t){this.canvas=t;this._T=t;this._F=t.F;this._pl=[];this._p=[];this._s=[];this._r=null;this.v189=0;this.zera()}
  zera(){this._a=1;this._b=0;this._c=0;this._d=1;this._e=0;this._f=0;this._ga=1;this._op='source-over';this._o=0;this._fs='#000000';this._fc=PRETO;this._ss='#000000';this._sc=PRETO;this._lw=1;this._lc='butt';this._lj='miter';this._ml=10;this._ld=null;this._do=0;this._fo=PAD;this._ta='start';this._tb='alphabetic';this._is=true;this._iq='low';this._fi='none';this._cl=null;this._np=0;this._ti=0;this._ts=true;this._D=null;this._p.length=0;this._s.length=0;this._ab=false;if(this._F)this._F=this._T.F}
  /* ----- estado ----- */
  get globalAlpha(){return this._ga}set globalAlpha(v){v=+v;if(v>=0&&v<=1&&v!==this._ga){this._ga=v;this._ts=true}if(this._r)this._r.globalAlpha=v}
  get globalCompositeOperation(){return this._op}set globalCompositeOperation(v){if(v===this._op)return;const o=OP[v];if(o===undefined)return;this._op=v;this._o=o;this._ts=true;if(this._r)this._r.globalCompositeOperation=v}
  get fillStyle(){return this._fs}set fillStyle(v){if(v===this._fs)return;if(typeof v==='string'){const c=cor(v);if(c){this._fs=c.s;this._fc=c;this._ts=true}}else if(v&&typeof v==='object'){this._fs=v;this._fc=null}if(this._r)this._r.fillStyle=v instanceof Grad?v.comum(this._r):v}
  get strokeStyle(){return this._ss}set strokeStyle(v){if(v===this._ss)return;if(typeof v==='string'){const c=cor(v);if(c){this._ss=c.s;this._sc=c}}else if(v&&typeof v==='object'){this._ss=v;this._sc=null}if(this._r)this._r.strokeStyle=v instanceof Grad?v.comum(this._r):v}
  get lineWidth(){return this._lw}set lineWidth(v){v=+v;if(v>0&&v<1e9)this._lw=v;if(this._r)this._r.lineWidth=v}
  get lineCap(){return this._lc}set lineCap(v){if(v==='butt'||v==='round'||v==='square')this._lc=v;if(this._r)this._r.lineCap=v}
  get lineJoin(){return this._lj}set lineJoin(v){if(v==='miter'||v==='round'||v==='bevel')this._lj=v;if(this._r)this._r.lineJoin=v}
  get miterLimit(){return this._ml}set miterLimit(v){v=+v;if(v>0)this._ml=v;if(this._r)this._r.miterLimit=v}
  get lineDashOffset(){return this._do}set lineDashOffset(v){v=+v;if(v===v)this._do=v;if(this._r)this._r.lineDashOffset=v}
  setLineDash(a){a=Array.from(a,Number);if(a.length&1)a=a.concat(a);this._ld=a.length&&a.some(v=>v>0)?a:null;if(this._r)this._r.setLineDash(a)}getLineDash(){return this._ld?this._ld.slice():[]}
  get font(){return this._fo}set font(v){if(typeof v==='string')this._fo=v;if(this._r)this._r.font=v}
  get textAlign(){return this._ta}set textAlign(v){this._ta=v;if(this._r)this._r.textAlign=v}
  get textBaseline(){return this._tb}set textBaseline(v){this._tb=v;if(this._r)this._r.textBaseline=v}
  get imageSmoothingEnabled(){return this._is}set imageSmoothingEnabled(v){this._is=!!v;if(this._r)this._r.imageSmoothingEnabled=v}
  get imageSmoothingQuality(){return this._iq}set imageSmoothingQuality(v){this._iq=v;if(this._r)this._r.imageSmoothingQuality=v}
  get filter(){return this._fi}set filter(v){this._fi=v||'none';if(this._r)this._r.filter=v}
  save(){if(this._r)this._r.save();if(this._D)this._D.g.save();let s=this._pl[this._np];if(!s)s=this._pl[this._np]={};this._np++;s.a=this._a;s.b=this._b;s.c=this._c;s.d=this._d;s.e=this._e;s.f=this._f;s.ga=this._ga;s.op=this._op;s.o=this._o;s.fs=this._fs;s.fc=this._fc;s.ss=this._ss;s.sc=this._sc;s.lw=this._lw;s.lc=this._lc;s.lj=this._lj;s.ml=this._ml;s.ld=this._ld;s.dof=this._do;s.fo=this._fo;s.ta=this._ta;s.tb=this._tb;s.is=this._is;s.iq=this._iq;s.fi=this._fi;s.cl=this._cl}
  restore(){if(this._r)this._r.restore();if(!this._np)return;if(this._D){this._D.g.restore();if(this._np<=this._D.np)this._fimD()}const s=this._pl[--this._np];this._a=s.a;this._b=s.b;this._c=s.c;this._d=s.d;this._e=s.e;this._f=s.f;this._ga=s.ga;this._op=s.op;this._o=s.o;this._fs=s.fs;this._fc=s.fc;this._ss=s.ss;this._sc=s.sc;this._lw=s.lw;this._lc=s.lc;this._lj=s.lj;this._ml=s.ml;this._ld=s.ld;this._do=s.dof;this._fo=s.fo;this._ta=s.ta;this._tb=s.tb;this._is=s.is;this._iq=s.iq;this._fi=s.fi;this._cl=s.cl;this._ts=true}
  reset(){this._T.nova()}
  /* ----- lugar ----- */
  setTransform(a,b,c,d,e,f){if(a===undefined){a=d=1;b=c=e=f=0}else if(typeof a==='object'){const m=a;a=m.a;b=m.b;c=m.c;d=m.d;e=m.e;f=m.f}this._a=a;this._b=b;this._c=c;this._d=d;this._e=e;this._f=f;if(this._r)this._r.setTransform(a,b,c,d,e,f)}
  resetTransform(){this.setTransform(1,0,0,1,0,0)}
  getTransform(){return{a:this._a,b:this._b,c:this._c,d:this._d,e:this._e,f:this._f,is2D:true}}
  transform(a,b,c,d,e,f){const A=this._a,B=this._b,C=this._c,D=this._d;this._a=A*a+C*b;this._b=B*a+D*b;this._c=A*c+C*d;this._d=B*c+D*d;this._e=A*e+C*f+this._e;this._f=B*e+D*f+this._f;if(this._r)this._r.transform(a,b,c,d,e,f)}
  translate(x,y){this._e+=this._a*x+this._c*y;this._f+=this._b*x+this._d*y;if(this._r)this._r.translate(x,y)}
  scale(x,y){this._a*=x;this._b*=x;this._c*=y;this._d*=y;if(this._r)this._r.scale(x,y)}
  rotate(r){const s=Math.sin(r),k=Math.cos(r),A=this._a,B=this._b,C=this._c,D=this._d;this._a=A*k+C*s;this._b=B*k+D*s;this._c=C*k-A*s;this._d=D*k-B*s;if(this._r)this._r.rotate(r)}
  /* ----- tinta ----- */
  _tinta(c){const al=c.a*this._ga;let a=al*255+.5|0,r=(c.c&255)*al+.5|0,g=(c.c>>8&255)*al+.5|0,b=(c.c>>16&255)*al+.5|0;if(this._o===1)a=0;else if(this._o===2)r=g=b=0;return(r|g<<8|b<<16|a<<24)>>>0}
  _tf(){if(this._ts){this._ts=false;this._ti=this._tinta(this._fc)}return this._ti}
  _tb189(){const v=this._ga*255+.5|0,o=this._o;return o===1?v|v<<8|v<<16:o===2?v<<24>>>0:(v|v<<8|v<<16|v<<24)>>>0}
  /* ----- figura ----- */
  drawImage(im,a,b,c,d,e,f,g,h){if(this._r){im=im.real||im;const n=arguments.length;if(im instanceof Tela)return;return n===3?this._r.drawImage(im,a,b):n===5?this._r.drawImage(im,a,b,c,d):this._r.drawImage(im,a,b,c,d,e,f,g,h)}
    const n=arguments.length;if(this._cl===VAZIO||this._ga===0||this._o===8)return;if(this._fi!=='none'&&!this._D&&this._o!==9){const q=filtrada(im,this._fi);if(q!==null){const s=this._fi;this._fi='none';n===3?this.drawImage(q,a,b):n===5?this.drawImage(q,a,b,c,d):this.drawImage(q,a,b,c,d,e,f,g,h);this._fi=s;return}}if(this._D||this._fi!=='none'||this._o===9)return this._figR(im,n,a,b,c,d,e,f,g,h);
    const E=ent(im);if(E===null){if(!FRIO.on){ST.vazio++;M.nada=im}return}let sx=0,sy=0,sw=E.w,sh=E.h,dx=a,dy=b,dw,dh;if(n===3){dw=sw;dh=sh}else if(n===5){dw=c;dh=d}else{sx=a;sy=b;sw=c;sh=d;dx=e;dy=f;dw=g;dh=h;
      if(sw<0){sx+=sw;sw=-sw}if(sh<0){sy+=sh;sh=-sh}if(!(sw>0&&sh>0))return;
      if(sx<0||sy<0||sx+sw>E.w||sy+sh>E.h){const kx=dw/sw,ky=dh/sh;if(sx<0){dx-=sx*kx;dw+=sx*kx;sw+=sx;sx=0}if(sy<0){dy-=sy*ky;dh+=sy*ky;sh+=sy;sy=0}if(sx+sw>E.w){dw-=(sx+sw-E.w)*kx;sw=E.w-sx}if(sy+sh>E.h){dh-=(sy+sh-E.h)*ky;sh=E.h-sy}if(!(sw>0&&sh>0))return}}
    if(dw<0){dx+=dw;dw=-dw}if(dh<0){dy+=dh;dh=-dh}if(!(dw>0&&dh>0))return;
    const A=this._a,B=this._b,C=this._c,D=this._d,T=this._T,x0=A*dx+C*dy+this._e,y0=B*dx+D*dy+this._f,ux=A*dw,uy=B*dw,vx=C*dh,vy=D*dh;
    {const x1=x0+ux,x2=x0+vx,x3=x1+vx,y1=y0+uy,y2=y0+vy,y3=y1+vy;if(x0<=0&&x1<=0&&x2<=0&&x3<=0||y0<=0&&y1<=0&&y2<=0&&y3<=0||x0>=T._w&&x1>=T._w&&x2>=T._w&&x3>=T._w||y0>=T._h&&y1>=T._h&&y2>=T._h&&y3>=T._h||x0!==x0||y0!==y0)return;
    const F=this._F,q=E.q;if(q!==1){sx*=q;sy*=q;sw*=q;sh*=q}const u0=E.x+sx,v0=E.y+sy,u1=u0+sw,v1=v0+sh;let j=E.n,av=null;if(E.t!==null){j=AVU;av=E.t;av.u=FR}if(!this._is)j|=PTO;else if(E.nit)j|=NIT;if(this._o===2&&T.fura)j|=FUR;lote(F,MIST[this._o],av,this._cl,null);const L0=Math.floor(u0+.01)+.5,L1=Math.floor(v0+.01)+.5,L2=Math.ceil(u1-.01)-.5,L3=Math.ceil(v1-.01)-.5;
    if(uy!==0||vx!==0){const ar=Math.abs(ux*vy-uy*vx),a=.6*rz(vx,vy)/(ar||1),b=.6*rz(ux,uy)/(ar||1);if(!(ar>.01))return;const ax=ux*a,ay=uy*a,bx=vx*b,by=vy*b,su=sw*a,sv=sh*b;
      Z[0]=x0-ax-bx;Z[1]=y0-ay-by;Z[2]=u0-su;Z[3]=v0-sv;Z[4]=x1+ax-bx;Z[5]=y1+ay-by;Z[6]=u1+su;Z[7]=v0-sv;Z[8]=x2-ax+bx;Z[9]=y2-ay+by;Z[10]=u0-su;Z[11]=v1+sv;Z[12]=x3+ax+bx;Z[13]=y3+ay+by;Z[14]=u1+su;Z[15]=v1+sv;Z[16]=L0;Z[17]=L1;Z[18]=L2;Z[19]=L3;poe(F,this._tb189(),j|BOR);return}
    Z[0]=x0;Z[1]=y0;Z[2]=u0;Z[3]=v0;Z[4]=x1;Z[5]=y1;Z[6]=u1;Z[7]=v0;Z[8]=x2;Z[9]=y2;Z[10]=u0;Z[11]=v1;Z[12]=x3;Z[13]=y3;Z[14]=u1;Z[15]=v1;Z[16]=L0;Z[17]=L1;Z[18]=L2;Z[19]=L3;poe(F,this._tb189(),j)}}
  /* ----- retângulo ----- */
  fillRect(x,y,w,h){if(this._r)return this._r.fillRect(x,y,w,h);if(this._cl===VAZIO||this._ga===0||!(w*h!==0)||this._o===8)return;if(w<0){x+=w;w=-w}if(h<0){y+=h;h=-h}const c=this._fc;if(c!==null&&c.a===0&&this._o!==6)return;
    if(this._D||this._o===9||this._fi!=='none'||c===null&&!(this._fs instanceof Grad))return this._cxR(x,y,x+w,y+h,0,g=>g.fillRect(x,y,w,h));
    const A=this._a,B=this._b,C=this._c,D=this._d;
    if(B===0&&C===0){let x0=A*x+this._e,x1=x0+A*w,y0=D*y+this._f,y1=y0+D*h;if(x0>x1){const t=x0;x0=x1;x1=t}if(y0>y1){const t=y0;y0=y1;y1=t}this._ret(x0,y0,x1,y1,c)}
    else this._par(A*x+C*y+this._e,B*x+D*y+this._f,A*w,B*w,C*h,D*h,c,this._fs)}
  /* retângulo reto: a beirada que cai no meio de um ponto sai pela metade, como no desenho comum */
  _ret(x0,y0,x1,y1,c,g){const T=this._T,F=this._F;if(!(x1>0&&y1>0&&x0<T._w&&y0<T._h))return;
    if(c!==null&&this._cl===null&&x0<=0&&y0<=0&&x1>=T._w&&y1>=T._h&&(this._o===6||this._o===0&&c.a*this._ga>=.999)){/* cobre tudo: vira a cor de fundo e o que veio antes não precisa ser desenhado */F.zera();T.limpa=true;const f=T.fundo;const al=c.a*this._ga;f[0]=(c.c&255)/255*al;f[1]=(c.c>>8&255)/255*al;f[2]=(c.c>>16&255)/255*al;f[3]=al;return}
    lote(F,MIST[this._o],null,this._cl,c===null?this._grad(g||this._fs):null);const X0=Math.floor(x0),Y0=Math.floor(y0),X1=Math.ceil(x1),Y1=Math.ceil(y1),cx=(x0+x1)/2,cy=(y0+y1)/2;
    Z[0]=X0;Z[1]=Y0;Z[2]=X0-cx;Z[3]=Y0-cy;Z[4]=X1;Z[5]=Y0;Z[6]=X1-cx;Z[7]=Y0-cy;Z[8]=X0;Z[9]=Y1;Z[10]=X0-cx;Z[11]=Y1-cy;Z[12]=X1;Z[13]=Y1;Z[14]=X1-cx;Z[15]=Y1-cy;Z[16]=(x1-x0)/2;Z[17]=(y1-y0)/2;Z[18]=0;Z[19]=0;poe(F,c===null?this._tb189():c===this._fc?this._tf():this._tinta(c),this._o===2&&T.fura?JR|FUR:JR)}
  /* retângulo torto */
  _par(x,y,ux,uy,vx,vy,c,g){const lu=rz(ux,uy),lv=rz(vx,vy),ar=Math.abs(ux*vy-uy*vx);if(!(lu>0&&lv>0)||ar<1e-4)return;const Du=ar/lv,Dv=ar/lu,ku=.5+.75/Du,kv=.5+.75/Dv,cx=x+(ux+vx)/2,cy=y+(uy+vy)/2,T=this._T,rx=Math.abs(ux)*ku+Math.abs(vx)*kv,ry=Math.abs(uy)*ku+Math.abs(vy)*kv;if(cx+rx<0||cy+ry<0||cx-rx>T._w||cy-ry>T._h)return;
    const F=this._F,a=ku*Du,b=kv*Dv;lote(F,MIST[this._o],null,this._cl,c===null?this._grad(g):null);
    Z[0]=cx-ux*ku-vx*kv;Z[1]=cy-uy*ku-vy*kv;Z[2]=-a;Z[3]=-b;Z[4]=cx+ux*ku-vx*kv;Z[5]=cy+uy*ku-vy*kv;Z[6]=a;Z[7]=-b;Z[8]=cx-ux*ku+vx*kv;Z[9]=cy-uy*ku+vy*kv;Z[10]=-a;Z[11]=b;Z[12]=cx+ux*ku+vx*kv;Z[13]=cy+uy*ku+vy*kv;Z[14]=a;Z[15]=b;Z[16]=Du/2;Z[17]=Dv/2;Z[18]=0;Z[19]=0;poe(F,c===null?this._tb189():this._tinta(c),this._o===2&&T.fura?JR|FUR:JR)}
  clearRect(x,y,w,h){if(this._r)return this._r.clearRect(x,y,w,h);const T=this._T,x0=this._a*x+this._e,y0=this._d*y+this._f,x1=x0+this._a*w,y1=y0+this._d*h;if(this._D)return this._D.g.clearRect(x,y,w,h);
    if(this._b===0&&this._c===0&&this._cl===null&&Math.min(x0,x1)<=0.01&&Math.min(y0,y1)<=0.01&&Math.max(x0,x1)>=T._w-.01&&Math.max(y0,y1)>=T._h-.01){this._F.zera();T.limpa=true;T.fundo[0]=T.fundo[1]=T.fundo[2]=T.fundo[3]=0;return}
    const o=this._op,O=this._o,ga=this._ga,fs=this._fs,fc=this._fc;this._o=2;this._ga=1;this._fc=PRETO;this._ts=true;const X=Math.min(x0,x1),Y=Math.min(y0,y1);this._ret(X,Y,Math.max(x0,x1),Math.max(y0,y1),PRETO);this._op=o;this._o=O;this._ga=ga;this._fs=fs;this._fc=fc;this._ts=true}
  strokeRect(x,y,w,h){if(this._r)return this._r.strokeRect(x,y,w,h);const p=this._p,s=this._s,ab=this._ab;this._p=[];this._s=[];this._ab=false;PP.rect.call(this,x,y,w,h);PP.stroke.call(this);this._p=p;this._s=s;this._ab=ab}
  /* ----- caminho: guardado já na posição da tela. Pedaços: 0 linha quebrada, 1 elipse inteira (centro e dois eixos) ----- */
  beginPath(){if(this._r)this._r.beginPath();this._p.length=0;this._s.length=0;this._ab=false}
  _novo(X,Y){this._s.push(0,this._p.length,1,0);this._p.push(X,Y);this._ab=true}
  _mais(X,Y){this._p.push(X,Y);this._s[this._s.length-2]++}
  _abre(X,Y){if(this._ab){this._mais(X,Y);return}const s=this._s,n=s.length;if(n&&s[n-1]===2){/* depois de fechar, a linha nova sai de onde a outra começou */const i=s[n-3];this._novo(this._p[i],this._p[i+1]);this._mais(X,Y)}else if(n&&s[n-4]===1){this._elPt();this._mais(X,Y)}else this._novo(X,Y)}
  _elPt(){/* elipse inteira que ganhou continuação vira linha quebrada */const s=this._s,n=s.length,i=s[n-3],p=this._p,cx=p[i],cy=p[i+1],ax=p[i+2],ay=p[i+3],bx=p[i+4],by=p[i+5];p.length=i;const N=passo(Math.max(rz(ax,ay),rz(bx,by)));s[n-4]=0;s[n-2]=0;s[n-1]=0;for(let k=0;k<=N;k++){const t=k/N*6.283185307;this._mais(cx+ax*Math.cos(t)+bx*Math.sin(t),cy+ay*Math.cos(t)+by*Math.sin(t))}this._ab=true}
  moveTo(x,y){if(this._r)this._r.moveTo(x,y);const X=this._a*x+this._c*y+this._e,Y=this._b*x+this._d*y+this._f;if(X!==X||Y!==Y)return;const s=this._s,n=s.length;if(this._ab&&s[n-2]===1&&s[n-4]===0){const i=s[n-3];this._p[i]=X;this._p[i+1]=Y;return}this._novo(X,Y)}
  lineTo(x,y){if(this._r)this._r.lineTo(x,y);const X=this._a*x+this._c*y+this._e,Y=this._b*x+this._d*y+this._f;if(X!==X||Y!==Y)return;this._abre(X,Y)}
  closePath(){if(this._r)this._r.closePath();if(this._ab){this._s[this._s.length-1]=2;this._ab=false}}
  rect(x,y,w,h){if(this._r)this._r.rect(x,y,w,h);const a=this._a,b=this._b,c=this._c,d=this._d,X=a*x+c*y+this._e,Y=b*x+d*y+this._f;if(X!==X||Y!==Y||w!==w||h!==h)return;this._novo(X,Y);this._mais(X+a*w,Y+b*w);this._mais(X+a*w+c*h,Y+b*w+d*h);this._mais(X+c*h,Y+d*h);this._s[this._s.length-1]=2;this._ab=false}
  arc(x,y,r,a0,a1,ah){if(this._r)this._r.arc(x,y,r,a0,a1,ah);this._elipse(x,y,r,r,0,a0,a1,ah)}
  ellipse(x,y,rx,ry,ro,a0,a1,ah){if(this._r)this._r.ellipse(x,y,rx,ry,ro,a0,a1,ah);this._elipse(x,y,rx,ry,ro,a0,a1,ah)}
  _elipse(x,y,rx,ry,ro,a0,a1,ah){const A=this._a,B=this._b,C=this._c,D=this._d,cx=A*x+C*y+this._e,cy=B*x+D*y+this._f;if(!(rx>=0&&ry>=0)||cx!==cx||cy!==cy||a0!==a0||a1!==a1)return;let c=1,s=0;if(ro){c=Math.cos(ro);s=Math.sin(ro)}const ax=(A*c+C*s)*rx,ay=(B*c+D*s)*rx,bx=(C*c-A*s)*ry,by=(D*c-B*s)*ry,T2=6.283185307;let da=a1-a0;
    const cheia=ah?da<=-T2+1e-6:da>=T2-1e-6;if(cheia){const n=this._s.length,so=this._ab&&this._s[n-4]===0&&this._s[n-2]===1;if(!this._ab||so&&rz(this._p[this._s[n-3]]-cx-ax*Math.cos(a0)-bx*Math.sin(a0),this._p[this._s[n-3]+1]-cy-ay*Math.cos(a0)-by*Math.sin(a0))<.6){if(so){this._p.length=this._s[n-3];this._s.length=n-4}this._s.push(1,this._p.length,ah?-6:6,2);this._p.push(cx,cy,ax,ay,bx,by);this._ab=false;return}da=ah?-T2:T2}
    else if(ah){da=da%T2;if(da>0)da-=T2}else{da=da%T2;if(da<0)da+=T2}
    const N=Math.max(1,Math.ceil(passo(Math.max(rz(ax,ay),rz(bx,by)))*Math.abs(da)/T2));for(let k=0;k<=N;k++){const t=a0+da*k/N,u=Math.cos(t),v=Math.sin(t),X=cx+ax*u+bx*v,Y=cy+ay*u+by*v;if(k===0&&!this._ab){const n=this._s.length;if(n&&this._s[n-1]===2&&this._s[n-4]===0)this._abre(X,Y);else this._novo(X,Y)}else this._abre(X,Y)}}
  quadraticCurveTo(x1,y1,x,y){if(this._r)this._r.quadraticCurveTo(x1,y1,x,y);const a=this._a,b=this._b,c=this._c,d=this._d,e=this._e,f=this._f,X1=a*x1+c*y1+e,Y1=b*x1+d*y1+f,X=a*x+c*y+e,Y=b*x+d*y+f;if(!this._ab)this._abre(X1,Y1);const p=this._p,n=p.length,X0=p[n-2],Y0=p[n-1],D=rz(X0-2*X1+X,Y0-2*Y1+Y),N=Math.max(2,Math.min(28,Math.ceil(Math.sqrt(D*1.4))));
    for(let k=1;k<=N;k++){const t=k/N,u=1-t;this._mais(u*u*X0+2*u*t*X1+t*t*X,u*u*Y0+2*u*t*Y1+t*t*Y)}}
  bezierCurveTo(x1,y1,x2,y2,x,y){if(this._r)this._r.bezierCurveTo(x1,y1,x2,y2,x,y);const a=this._a,b=this._b,c=this._c,d=this._d,e=this._e,f=this._f,X1=a*x1+c*y1+e,Y1=b*x1+d*y1+f,X2=a*x2+c*y2+e,Y2=b*x2+d*y2+f,X=a*x+c*y+e,Y=b*x+d*y+f;if(!this._ab)this._abre(X1,Y1);const p=this._p,n=p.length,X0=p[n-2],Y0=p[n-1],L=rz(X1-X0,Y1-Y0)+rz(X2-X1,Y2-Y1)+rz(X-X2,Y-Y2),N=Math.max(4,Math.min(40,Math.ceil(Math.sqrt(L)*1.6)));
    for(let k=1;k<=N;k++){const t=k/N,u=1-t,A=u*u*u,B=3*u*u*t,C=3*u*t*t,D=t*t*t;this._mais(A*X0+B*X1+C*X2+D*X,A*Y0+B*Y1+C*Y2+D*Y)}}
  arcTo(x1,y1,x2,y2,r){if(this._r)this._r.arcTo(x1,y1,x2,y2,r);const D=this._a*this._d-this._b*this._c;if(!this._ab||!D){this._nr(()=>PP.lineTo.call(this,x1,y1));return}const p=this._p,n=p.length,dx=p[n-2]-this._e,dy=p[n-1]-this._f,x0=(this._d*dx-this._c*dy)/D,y0=(this._a*dy-this._b*dx)/D;let ax=x0-x1,ay=y0-y1,bx=x2-x1,by=y2-y1;const la=rz(ax,ay),lb=rz(bx,by);
    if(!la||!lb||!r){this._nr(()=>PP.lineTo.call(this,x1,y1));return}ax/=la;ay/=la;bx/=lb;by/=lb;const cr=ax*by-ay*bx,co=ax*bx+ay*by;if(Math.abs(cr)<1e-6){this._nr(()=>PP.lineTo.call(this,x1,y1));return}const t=r*(1+co)/Math.abs(cr),k=r/Math.abs(cr),cx=x1+(ax+bx)*k,cy=y1+(ay+by)*k,a0=Math.atan2(y1+ay*t-cy,x1+ax*t-cx),a1=Math.atan2(y1+by*t-cy,x1+bx*t-cx);this._elipse(cx,cy,r,r,0,a0,a1,cr>0)}
  _nr(f){const r=this._r;this._r=null;try{f()}finally{this._r=r}}
  roundRect(x,y,w,h,r){if(this._r)this._r.roundRect(x,y,w,h,r);const q=v=>v==null?0:typeof v==='object'?+v.x||0:+v||0,R=r==null?[0]:typeof r==='number'?[r]:Array.isArray(r)?r.map(q):typeof r==='object'&&'x'in r?[q(r)]:Array.from(r,q),n=R.length;let a=R[0]||0,b=n>1?R[1]:a,c=n>2?R[2]:a,d=n>3?R[3]:b;if(w<0){x+=w;w=-w;[a,b,c,d]=[b,a,d,c]}if(h<0){y+=h;h=-h;[a,b,c,d]=[d,c,b,a]}
    const k=Math.min(1,w/Math.max(1e-9,a+b),w/Math.max(1e-9,c+d),h/Math.max(1e-9,a+d),h/Math.max(1e-9,b+c));a*=k;b*=k;c*=k;d*=k;const H=Math.PI/2,_r=this._r;this._r=null;this._ab=false;
    const canto=(X,Y,q,t)=>{if(q>0)this._elipse(X,Y,q,q,0,t,t+H,false);else this._abre(this._a*X+this._c*Y+this._e,this._b*X+this._d*Y+this._f)};this._novo(this._a*(x+a)+this._c*y+this._e,this._b*(x+a)+this._d*y+this._f);canto(x+w-b,y+b,b,-H);canto(x+w-c,y+h-c,c,0);canto(x+d,y+h-d,d,H);canto(x+a,y+a,a,Math.PI);this._s[this._s.length-1]=2;this._ab=false;this._r=_r}
  /* ----- preencher ----- */
  fill(rg){if(this._r)return this._r.fill(rg||'nonzero');if(this._cl===VAZIO||this._ga===0)return;const s=this._s,n=s.length;if(!n)return;const c=this._fc;if(c!==null&&c.a===0)return;
    if(this._o===8)return;if(this._D||this._fi!=='none'||this._o===9||c===null&&!(this._fs instanceof Grad)||n>4&&this._cruza(rg))return this._camR(0,g=>g.fill(rg||'nonzero'));
    const g=this._fs;for(let i=0;i<n;i+=4){if(s[i]===1)this._elF(s[i+1],c,g);else if(s[i+2]>2&&!this._poF(s[i+1],s[i+2],c,g)){this._camR(0,q=>q.fill(rg||'nonzero'),i)}}}
  /* pedaços um por cima do outro (furo, rosca): só o rascunho resolve certo. Se for tudo opaco e sem furo, tanto faz */
  _cruza(rg){const s=this._s,p=this._p,n=s.length;if(n>400)return true;const X=[],op=rg!=='evenodd'&&this._fc!==null&&this._fc.a*this._ga>.995&&this._o===0;let sen=0,misto=false,cruza=false;for(let i=0;i<n;i+=4){if(s[i]===0&&s[i+2]<3)continue;let a=1e9,b=1e9,c=-1e9,d=-1e9,ar=0;const o=s[i+1];if(s[i]===1){ar=(p[o+2]*p[o+5]-p[o+3]*p[o+4])*(s[i+2]<0?-1:1);const rx=rz(p[o+2],p[o+4]),ry=rz(p[o+3],p[o+5]);a=p[o]-rx;c=p[o]+rx;b=p[o+1]-ry;d=p[o+1]+ry}else for(let k=0;k<s[i+2];k++){const x=p[o+k*2],y=p[o+k*2+1];if(x<a)a=x;if(x>c)c=x;if(y<b)b=y;if(y>d)d=y;const z=(k+1)%s[i+2];ar+=x*p[o+z*2+1]-p[o+z*2]*y}const g=ar>0?1:-1;if(sen&&g!==sen)misto=true;sen=g;for(const q of X)if(a<q[2]-.5&&c>q[0]+.5&&b<q[3]-.5&&d>q[1]+.5){if(!op)return true;cruza=true}if(cruza&&misto)return true;X.push([a,b,c,d])}return false}
  _elF(o,c,g){const p=this._p,cx=p[o],cy=p[o+1];let ax=p[o+2],ay=p[o+3],bx=p[o+4],by=p[o+5];const ar=Math.abs(ax*by-ay*bx),la=rz(ax,ay),lb=rz(bx,by);if(ar<1e-3||!(la>0&&lb>0))return;const Da=ar/lb,Db=ar/la;
    if(Da<.9||Db<.9){/* fininha demais para a conta da beirada: um retângulo da mesma área */const k=.8862;this._par(cx-(ax+bx)*k,cy-(ay+by)*k,ax*2*k,ay*2*k,bx*2*k,by*2*k,c,g);return}
    const T=this._T,ea=1+1/Da,eb=1+1/Db,rx=Math.abs(ax)*ea+Math.abs(bx)*eb,ry=Math.abs(ay)*ea+Math.abs(by)*eb;if(cx+rx<0||cy+ry<0||cx-rx>T._w||cy-ry>T._h)return;ax*=ea;ay*=ea;bx*=eb;by*=eb;const F=this._F;lote(F,MIST[this._o],null,this._cl,c===null?this._grad(g):null);
    Z[0]=cx-ax-bx;Z[1]=cy-ay-by;Z[2]=-ea;Z[3]=-eb;Z[4]=cx+ax-bx;Z[5]=cy+ay-by;Z[6]=ea;Z[7]=-eb;Z[8]=cx-ax+bx;Z[9]=cy-ay+by;Z[10]=-ea;Z[11]=eb;Z[12]=cx+ax+bx;Z[13]=cy+ay+by;Z[14]=ea;Z[15]=eb;Z[16]=0;Z[17]=0;Z[18]=0;Z[19]=0;poe(F,c===null?this._tb189():this._tinta(c),this._o===2&&T.fura?JE|FUR:JE)}
  /* polígono: miolo em leque (ou por orelhas, se for côncavo) e uma beirada macia de um ponto em volta */
  _poF(o,n,c,g){const p=this._p,Q=PT;Q.length=0;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let k=0;k<n;k++){const x=p[o+k*2],y=p[o+k*2+1],m=Q.length;if(m&&Math.abs(Q[m-2]-x)<.02&&Math.abs(Q[m-1]-y)<.02)continue;Q.push(x,y);if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
    while(Q.length>4&&Math.abs(Q[0]-Q[Q.length-2])<.02&&Math.abs(Q[1]-Q[Q.length-1])<.02)Q.length-=2;n=Q.length>>1;const T=this._T;if(n<3||x1<0||y1<0||x0>T._w||y0>T._h)return true;if(n>250)return false;
    let ar=0,per=0;for(let k=0,j=n-1;k<n;j=k++){ar+=Q[j*2]*Q[k*2+1]-Q[k*2]*Q[j*2+1];per+=rz(Q[k*2]-Q[j*2],Q[k*2+1]-Q[j*2+1])}ar/=2;if(Math.abs(ar)<.02)return true;const S=ar>0?1:-1,fino=2*Math.abs(ar)/per;
    if(n===4&&Math.abs(Q[0]+Q[4]-Q[2]-Q[6])<.01&&Math.abs(Q[1]+Q[5]-Q[3]-Q[7])<.01){if(Math.abs(Q[1]-Q[3])<1e-3&&Math.abs(Q[0]-Q[6])<1e-3||Math.abs(Q[0]-Q[2])<1e-3&&Math.abs(Q[1]-Q[7])<1e-3)this._ret(x0,y0,x1,y1,c,g);else this._par(Q[0],Q[1],Q[2]-Q[0],Q[3]-Q[1],Q[6]-Q[0],Q[7]-Q[1],c,g);return true}
    if(fino<.8)return false;let conv=true;for(let k=0;k<n&&conv;k++){const a=(k+1)%n,b=(k+2)%n;if(((Q[a*2]-Q[k*2])*(Q[b*2+1]-Q[a*2+1])-(Q[a*2+1]-Q[k*2+1])*(Q[b*2]-Q[a*2]))*S<-1e-3)conv=false}
    /* para onde cada canto anda ao engordar meio ponto */
    for(let k=0;k<n;k++){const a=(k+n-1)%n,b=(k+1)%n;let ex=Q[k*2]-Q[a*2],ey=Q[k*2+1]-Q[a*2+1],fx=Q[b*2]-Q[k*2],fy=Q[b*2+1]-Q[k*2+1];const le=rz(ex,ey)||1,lf=rz(fx,fy)||1,nx=ey/le*S,ny=-ex/le*S,mx=fy/lf*S,my=-fx/lf*S;let q=.5/Math.max(.25,1+nx*mx+ny*my);NX[k]=(nx+mx)*q;NY[k]=(ny+my)*q}
    let TR=null;if(!conv){TR=orelhas(Q,n,S);if(!TR)return false}
    const F=this._F,tn=c===null?this._tb189():this._tinta(c),K=Math.min(1,fino*.9),JP=1280|(this._o===2&&T.fura?FUR:0);lote(F,MIST[this._o],null,this._cl,c===null?this._grad(g):null);const ci=.5+.5*K;for(let i=0;i<n;i++){IX[i]=Q[i*2]-NX[i]*K;IY[i]=Q[i*2+1]-NY[i]*K}Z[16]=Z[17]=Z[18]=Z[19]=0;Z[3]=Z[7]=Z[11]=Z[15]=0;
    if(TR)for(let i=0;i<TR.length;i+=3){const a=TR[i],b=TR[i+1],d=TR[i+2];Z[0]=IX[a];Z[1]=IY[a];Z[4]=IX[b];Z[5]=IY[b];Z[8]=Z[12]=IX[d];Z[9]=Z[13]=IY[d];Z[2]=Z[6]=Z[10]=Z[14]=ci;poe(F,tn,JP)}
    else{Z[2]=Z[6]=Z[10]=Z[14]=ci;Z[4]=IX[0];Z[5]=IY[0];for(let i=1;i<n-1;i+=2){const b=i+2<n?i+2:n-1;Z[0]=IX[i];Z[1]=IY[i];Z[8]=IX[i+1];Z[9]=IY[i+1];Z[12]=IX[b];Z[13]=IY[b];poe(F,tn,JP)}}
    Z[2]=Z[10]=ci;Z[6]=Z[14]=0;for(let i=0;i<n;i++){const b=i+1===n?0:i+1;Z[0]=IX[i];Z[1]=IY[i];Z[4]=Q[i*2]+NX[i];Z[5]=Q[i*2+1]+NY[i];Z[8]=IX[b];Z[9]=IY[b];Z[12]=Q[b*2]+NX[b];Z[13]=Q[b*2+1]+NY[b];poe(F,tn,JP)}return true}
  /* ----- riscar ----- */
  stroke(){if(this._r)return this._r.stroke();if(this._cl===VAZIO||this._ga===0)return;const s=this._s,n=s.length;if(!n)return;const c=this._sc;if(c!==null&&c.a===0)return;const es=Math.sqrt(Math.abs(this._a*this._d-this._b*this._c)),hw=this._lw*es/2,sx=Math.sqrt(this._a*this._a+this._b*this._b),sy=Math.sqrt(this._c*this._c+this._d*this._d);if(!(hw>0))return;
    if(this._D||this._fi!=='none'||this._o===9||c===null&&!(this._ss instanceof Grad)||Math.abs(sx-sy)>.25*Math.max(sx,sy)&&hw>1.2)return this._camR(hw*Math.max(1,sx/es,sy/es)+2,g=>g.stroke());
    const g=this._ss;for(let i=0;i<n;i+=4){if(s[i]===1){if(this._ld)this._tra(this._elL(s[i+1]),true,hw,c,g,es);else this._anel(s[i+1],hw,c,g)}else{const o=s[i+1],m=s[i+2];if(this._ld)this._tra(this._p.slice(o,o+m*2),s[i+3]===2,hw,c,g,es);else if(!this._fio(this._p,o,m,s[i+3]===2,hw,c,g))this._camR(hw*(this._lj==='miter'?Math.min(4,this._ml):1)+2,q=>q.stroke(),i)}}}
  _elL(o){const p=this._p,R=[],N=passo(Math.max(rz(p[o+2],p[o+3]),rz(p[o+4],p[o+5])));for(let k=0;k<N;k++){const t=k/N*6.283185307,u=Math.cos(t),v=Math.sin(t);R.push(p[o]+p[o+2]*u+p[o+4]*v,p[o+1]+p[o+3]*u+p[o+5]*v)}return R}
  _anel(o,hw,c,g){const p=this._p,cx=p[o],cy=p[o+1];let ax=p[o+2],ay=p[o+3],bx=p[o+4],by=p[o+5];const ar=Math.abs(ax*by-ay*bx),la=rz(ax,ay),lb=rz(bx,by);if(!(la>0&&lb>0)||ar<1e-3)return;const Da=ar/lb,Db=ar/la,m=hw+1,ea=1+m/Da,eb=1+m/Db,T=this._T,rx=Math.abs(ax)*ea+Math.abs(bx)*eb,ry=Math.abs(ay)*ea+Math.abs(by)*eb;if(cx+rx<0||cy+ry<0||cx-rx>T._w||cy-ry>T._h)return;
    ax*=ea;ay*=ea;bx*=eb;by*=eb;const F=this._F;lote(F,MIST[this._o],null,this._cl,c===null?this._grad(g):null);Z[0]=cx-ax-bx;Z[1]=cy-ay-by;Z[2]=-ea;Z[3]=-eb;Z[4]=cx+ax-bx;Z[5]=cy+ay-by;Z[6]=ea;Z[7]=-eb;Z[8]=cx-ax+bx;Z[9]=cy-ay+by;Z[10]=-ea;Z[11]=eb;Z[12]=cx+ax+bx;Z[13]=cy+ay+by;Z[14]=ea;Z[15]=eb;Z[16]=hw;Z[17]=0;Z[18]=0;Z[19]=0;poe(F,c===null?this._tb189():this._tinta(c),this._o===2&&T.fura?JA|FUR:JA)}
  /* tracejado: corta a linha em pedaços */
  _tra(q,fe,hw,c,g,es){if(fe)q.push(q[0],q[1]);const L=this._ld,tot=L.reduce((a,b)=>a+b,0);if(!(tot>0))return;let i=0,r=((this._do%tot)+tot)%tot;while(r>=L[i%L.length]){r-=L[i%L.length];i++}let falta=(L[i%L.length]-r)*es,on=i%2===0,at=on?[q[0],q[1]]:null,seg=0;
    for(let k=2;k<q.length;k+=2){let x0=q[k-2],y0=q[k-1];const x1=q[k],y1=q[k+1];let l=rz(x1-x0,y1-y0);const dx=l?(x1-x0)/l:0,dy=l?(y1-y0)/l:0;while(l>falta){x0+=dx*falta;y0+=dy*falta;l-=falta;if(on){at.push(x0,y0);this._fio(at,0,at.length>>1,false,hw,c,g);at=null}else at=[x0,y0];on=!on;i++;falta=Math.max(.05,L[i%L.length]*es);if(++seg>900)return}falta-=l;if(on)at.push(x1,y1)}if(on&&at&&at.length>2)this._fio(at,0,at.length>>1,false,hw,c,g)}
  /* linha quebrada: uma faixa contínua, com canto em ponta. A espessura e a beirada macia saem da conta na placa */
  _fio(q,o,m,fe,hw,c,g){const Q=PT;Q.length=0;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let k=0;k<m;k++){const x=q[o+k*2],y=q[o+k*2+1],z=Q.length;if(z&&Math.abs(Q[z-2]-x)<.02&&Math.abs(Q[z-1]-y)<.02)continue;Q.push(x,y);if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}if(fe)while(Q.length>4&&Math.abs(Q[0]-Q[Q.length-2])<.02&&Math.abs(Q[1]-Q[Q.length-1])<.02)Q.length-=2;const n=Q.length>>1,T=this._T,F=this._F,fo=hw+2;if(x1<-fo||y1<-fo||x0>T._w+fo||y0>T._h+fo)return true;
    const tn=c===null?this._tb189():this._tinta(c),red=this._lc==='round'&&hw>.6;if(n<2){if(m>1&&this._lc!=='butt'){const p=this._p,k=p.length;p.push(Q[0],Q[1],hw,0,0,hw);this._elF(k,c,g);p.length=k}return true}if(n<3)fe=false;const N=fe?n:n-1,ha=hw+.75;if(n>DX.length){DX=new Float64Array(n*2);DY=new Float64Array(n*2);DL=new Float64Array(n*2);JX=new Float64Array(n*2);JY=new Float64Array(n*2);JT=new Uint8Array(n*2)}
    let tot=0;for(let i=0;i<N;i++){const b=i+1===n?0:i+1,dx=Q[b*2]-Q[i*2],dy=Q[b*2+1]-Q[i*2+1],l=Math.sqrt(dx*dx+dy*dy)||1;DX[i]=dx/l;DY[i]=dy/l;DL[i]=l;tot+=l}
    /* cada ponta de cada trecho: ou o canto em ponta dividido com o vizinho, ou um corte reto */
    const lim=Math.min(this._ml,8),jr=this._lj==='round'&&hw>2.4;JT[0]=0;JT[n-1]=0;let quebra=0,curva=false;
    for(let i=fe?0:1;i<(fe?n:n-1);i++){const a=i===0?N-1:i-1,co=DX[a]*DX[i]+DY[a]*DY[i];JT[i]=0;if(co<.86)curva=true;if(co>-.999){const k=1/Math.sqrt((1+co)/2);if(k<=lim){const mx=-(DY[a]+DY[i]),my=DX[a]+DX[i],l=Math.sqrt(mx*mx+my*my);/* trecho curto demais para o canto: aí a ponta passaria do outro lado */const t=Math.sqrt(Math.max(0,k*k-1))*ha;if(l>0&&t<=DL[a]+.5&&t<=DL[i]+.5){JT[i]=1;JX[i]=mx/l*k;JY[i]=my/l*k}}}if(!JT[i]&&co<.94)quebra++}
    /* canto fechado demais numa linha grossa ou transparente: melhor o rascunho */if(quebra&&(hw>1.6||(c===null?1:c.a)*this._ga<.98)||jr&&curva)return false;
    lote(F,MIST[this._o],null,this._cl,c===null?this._grad(g):null);const J=(red?JC:JF)|(this._o===2&&T.fura?FUR:0),sq=this._lc==='square'?hw:0,L=fe?1e6:tot+sq*2;let s=fe?1e5:sq;Z[16]=hw;Z[17]=L;Z[18]=0;Z[19]=0;
    for(let i=0;i<N;i++){const b=i+1===n?0:i+1,dx=DX[i],dy=DY[i];let ax=Q[i*2],ay=Q[i*2+1],bx=Q[b*2],by=Q[b*2+1],sa=s,sb=s+DL[i];
      if(!fe&&i===0){const e=red?hw+.75:sq+.75;ax-=dx*e;ay-=dy*e;sa-=e}if(!fe&&i===N-1){const e=red?hw+.75:sq+.75;bx+=dx*e;by+=dy*e;sb+=e}
      let px=-dy,py=dx,qx=-dy,qy=dx,ka=0,kb=0;if(JT[i]){px=JX[i];py=JY[i];ka=(px*dx+py*dy)*ha}if(JT[b]){qx=JX[b];qy=JY[b];kb=(qx*dx+qy*dy)*ha}
      Z[0]=ax-px*ha;Z[1]=ay-py*ha;Z[2]=-ha;Z[3]=sa-ka;Z[4]=ax+px*ha;Z[5]=ay+py*ha;Z[6]=ha;Z[7]=sa+ka;Z[8]=bx-qx*ha;Z[9]=by-qy*ha;Z[10]=-ha;Z[11]=sb-kb;Z[12]=bx+qx*ha;Z[13]=by+qy*ha;Z[14]=ha;Z[15]=sb+kb;poe(F,tn,J);s+=DL[i]}return true}
  /* ----- degradê ----- */
  createLinearGradient(a,b,c,d){return new Grad(1,[a,b,c,d])}createRadialGradient(a,b,c,d,e,f){return new Grad(2,[a,b,c,d,e,f])}createPattern(i,r){return RGr().createPattern(i.real||i,r)}createConicGradient(a,x,y){return RGr().createConicGradient(a,x,y)}
  createImageData(a,b){return NOME.createImageData(a,b)}getImageData(x,y,w,h){if(this._r)return this._r.getImageData(x,y,w,h);nota('getImageData');return NOME.createImageData(Math.max(1,w),Math.max(1,h))}putImageData(d,x,y){if(this._r)return this._r.putImageData(d,x,y);nota('putImageData')}
  /* manda para a placa: como sair do ponto da tela para o ponto do degradê */
  _grad(g){const a=this._a,b=this._b,c=this._c,d=this._d,e=this._e,f=this._f,D=a*d-b*c||1e-9,q={l:g.linha(),t:g.t,x0:d/D,x1:-c/D,x2:(c*f-d*e)/D,y0:-b/D,y1:a/D,y2:(b*e-a*f)/D,c:null},p=g.p;
    if(g.t===1){const vx=p[2]-p[0],vy=p[3]-p[1],l=vx*vx+vy*vy||1e-9,X=q.x0,Y=q.x1,Z=q.x2;q.x0=(X*vx+q.y0*vy)/l;q.x1=(Y*vx+q.y1*vy)/l;q.x2=((Z-p[0])*vx+(q.y2-p[1])*vy)/l}else{q.x2-=p[0];q.y2-=p[1];q.c=[p[3]-p[0],p[4]-p[1],p[2],p[5]-p[2]]}return q}
  /* ----- letra ----- */
  /* a mesma frase na mesma letra tem sempre a mesma largura: mede uma vez só */
  measureText(s){s=String(s);const k=this._ta==='start'&&this._tb==='alphabetic'?this._fo:this._ta+this._tb+this._fo;let m=LARG.get(k);if(m===undefined){if(LARG.size>80)LARG.clear();LARG.set(k,m=new Map())}let t=m.get(s);if(t===undefined){MED.font=this._fo;MED.textAlign=this._ta;MED.textBaseline=this._tb;t=MT0.call(MED,s);if(m.size>400)m.clear();m.set(s,t)}return t}
  fillText(s,x,y,m){if(this._r)return m===undefined?this._r.fillText(s,x,y):this._r.fillText(s,x,y,m);this._texto(String(s),x,y,m,false)}
  strokeText(s,x,y,m){if(this._r)return m===undefined?this._r.strokeText(s,x,y):this._r.strokeText(s,x,y,m);this._texto(String(s),x,y,m,true)}
  _texto(s,x,y,m,risca){if(this._cl===VAZIO||this._ga===0||!s||x!==x||y!==y)return;const c=risca?this._sc:this._fc;if(c!==null&&c.a===0)return;const es=rz(this._a,this._b),e2=rz(this._c,this._d),q=c!==null&&!this._D&&this._fi==='none'&&this._o<8&&es>0&&letra(this,s,es,risca,m);
    if(!q){MED.font=this._fo;MED.textAlign=this._ta;MED.textBaseline=this._tb;const t=MT0.call(MED,s),k=risca?this._lw:1;return this._cxR(x-t.actualBoundingBoxLeft-k,y-t.actualBoundingBoxAscent-k,x+t.actualBoundingBoxRight+k,y+t.actualBoundingBoxDescent+k,1,g=>risca?m===undefined?RT0.call(g,s,x,y):RT0.call(g,s,x,y,m):m===undefined?FT0.call(g,s,x,y):FT0.call(g,s,x,y,m))}
    const E=ent(q.c);if(E===null)return;const ez=q.es,A=this._a/ez,B=this._b/ez,C=this._c/ez,D=this._d/ez,X=this._a*x+this._c*y+this._e-A*q.x-C*q.y,Y=this._b*x+this._d*y+this._f-B*q.x-D*q.y,w=q.w,h=q.h,T=this._T,F=this._F;
    const x1=X+A*w,y1=Y+B*w,x2=X+C*h,y2=Y+D*h,x3=x1+C*h,y3=y1+D*h;if(Math.max(X,x1,x2,x3)<0||Math.max(Y,y1,y2,y3)<0||Math.min(X,x1,x2,x3)>T._w||Math.min(Y,y1,y2,y3)>T._h)return;let j=E.n,av=null;if(E.t!==null){j=AVU;av=E.t;av.u=FR}lote(F,MIST[this._o],av,this._cl,null);
    Z[0]=X;Z[1]=Y;Z[2]=E.x;Z[3]=E.y;Z[4]=x1;Z[5]=y1;Z[6]=E.x+w;Z[7]=E.y;Z[8]=x2;Z[9]=y2;Z[10]=E.x;Z[11]=E.y+h;Z[12]=x3;Z[13]=y3;Z[14]=E.x+w;Z[15]=E.y+h;Z[16]=E.x+.5;Z[17]=E.y+.5;Z[18]=E.x+w-.5;Z[19]=E.y+h-.5;poe(F,this._tinta(c),j)}
  /* pedaço de figura em forma de trapézio: a figura inteira ficaria em (dx,dy,dw,dh); aparece só o que está entre ya e yb, da beira esquerda (la em cima, lb embaixo) à direita (ra, rb) */
  trapo(im,ya,yb,la,lb,ra,rb,dx,dy,dw,dh){const E=ent(im);if(E===null||this._cl===VAZIO||this._ga===0||this._D)return;const A=this._a,D=this._d,e=this._e,f=this._f,T=this._T,F=this._F,q=E.q,kx=E.w*q/dw,ky=E.h*q/dh;if(Math.max(ya,yb)*D+f<0||Math.min(ya,yb)*D+f>T._h||Math.max(ra,rb)*A+e<0||Math.min(la,lb)*A+e>T._w)return;let j=E.n,av=null;if(E.t!==null){j=AVU;av=E.t;av.u=FR}lote(F,MIST[this._o],av,this._cl,null);
    const v0=E.y+(ya-dy)*ky,v1=E.y+(yb-dy)*ky;Z[0]=la*A+e;Z[1]=ya*D+f;Z[2]=E.x+(la-dx)*kx;Z[3]=v0;Z[4]=ra*A+e;Z[5]=Z[1];Z[6]=E.x+(ra-dx)*kx;Z[7]=v0;Z[8]=lb*A+e;Z[9]=yb*D+f;Z[10]=E.x+(lb-dx)*kx;Z[11]=v1;Z[12]=rb*A+e;Z[13]=Z[9];Z[14]=E.x+(rb-dx)*kx;Z[15]=v1;Z[16]=E.x+.5;Z[17]=E.y+.5;Z[18]=E.x+E.w*q-.5;Z[19]=E.y+E.h*q-.5;poe(F,this._tb189(),j)}
  /* ----- recorte ----- */
  clip(rg){if(this._r)return this._r.clip(rg||'nonzero');const s=this._s,p=this._p,n=s.length;if(this._cl===VAZIO)return;
    if(this._D){const g=this._D.g;this._caminho(g,this._D.x,this._D.y,-1);g.clip(rg||'nonzero');return}
    if(!n){this._cl=VAZIO;return}
    if(n===4&&s[0]===0&&s[2]===4){const o=s[1],x0=p[o],y0=p[o+1],x1=p[o+2],y1=p[o+3],x2=p[o+4],y2=p[o+5],x3=p[o+6],y3=p[o+7];if(Math.abs(y0-y1)<.01&&Math.abs(x1-x2)<.01&&Math.abs(y2-y3)<.01&&Math.abs(x3-x0)<.01||Math.abs(x0-x1)<.01&&Math.abs(y1-y2)<.01&&Math.abs(x2-x3)<.01&&Math.abs(y3-y0)<.01){this._corta(Math.min(x0,x2),Math.min(y0,y2),Math.max(x0,x2),Math.max(y0,y2));return}}
    /* recorte redondo ou torto: daqui até o restore, tudo vai para o rascunho e entra na tela como uma figura só */
    const b=this._caixa(0,-1);if(!b){this._cl=VAZIO;return}const w=b[2]-b[0],h=b[3]-b[1],q=regiao(w,h);if(!q){nota('recorte grande');this._corta(b[0],b[1],b[2],b[3]);return}
    ST.ra++;const g=RG;g.save();g.setTransform(1,0,0,1,0,0);this._caminho(g,q[0]-b[0],q[1]-b[1],-1);g.clip(rg||'nonzero');this._D={g,x:q[0]-b[0],y:q[1]-b[1],b,q,np:this._np}}
  _corta(x0,y0,x1,y1){x0=Math.max(0,Math.round(x0));y0=Math.max(0,Math.round(y0));x1=Math.min(this._T._w,Math.round(x1));y1=Math.min(this._T._h,Math.round(y1));const c=this._cl;if(c){x0=Math.max(x0,c[0]);y0=Math.max(y0,c[1]);x1=Math.min(x1,c[2]);y1=Math.min(y1,c[3])}if(!(x1>x0&&y1>y0)){this._cl=VAZIO;return}if(c&&c[0]===x0&&c[1]===y0&&c[2]===x1&&c[3]===y1)return;this._cl=[x0,y0,x1,y1]}
  _fimD(){const d=this._D;this._D=null;d.g.restore();this._colaR(d.b,d.q,0xffffffff,0)}
  /* ----- rascunho ----- */
  /* caixa do caminho na tela, com folga, cortada no tamanho da tela */
  _caixa(m,so){const s=this._s,p=this._p;let a=1e9,b=1e9,c=-1e9,d=-1e9;for(let i=so<0?0:so;i<(so<0?s.length:so+4);i+=4){const o=s[i+1];if(s[i]===1){const rx=rz(p[o+2],p[o+4]),ry=rz(p[o+3],p[o+5]);a=Math.min(a,p[o]-rx);c=Math.max(c,p[o]+rx);b=Math.min(b,p[o+1]-ry);d=Math.max(d,p[o+1]+ry)}else for(let k=0;k<s[i+2];k++){const x=p[o+k*2],y=p[o+k*2+1];if(x<a)a=x;if(x>c)c=x;if(y<b)b=y;if(y>d)d=y}}return this._dentro(a-m-1,b-m-1,c+m+1,d+m+1)}
  _dentro(a,b,c,d){const l=this._cl;a=Math.max(l?l[0]:0,Math.floor(a));b=Math.max(l?l[1]:0,Math.floor(b));c=Math.min(l?l[2]:this._T._w,Math.ceil(c));d=Math.min(l?l[3]:this._T._h,Math.ceil(d));return c>a&&d>b?[a,b,c,d]:null}
  _caminho(g,ox,oy,so){const s=this._s,p=this._p;g.setTransform(1,0,0,1,ox,oy);g.beginPath();for(let i=so<0?0:so;i<(so<0?s.length:so+4);i+=4){const o=s[i+1];if(s[i]===1){g.setTransform(p[o+2],p[o+3],p[o+4],p[o+5],p[o]+ox,p[o+1]+oy);g.moveTo(1,0);g.arc(0,0,1,0,6.283185307);g.closePath();g.setTransform(1,0,0,1,ox,oy)}else{g.moveTo(p[o],p[o+1]);for(let k=1;k<s[i+2];k++)g.lineTo(p[o+k*2],p[o+k*2+1]);if(s[i+3]===2)g.closePath()}}}
  _estado(g,cheio){g.globalAlpha=cheio?this._ga:1;g.globalCompositeOperation=cheio?this._op:'source-over';g.fillStyle=this._fs instanceof Grad?this._fs.comum(g):this._fs;g.strokeStyle=this._ss instanceof Grad?this._ss.comum(g):this._ss;g.lineWidth=this._lw;g.lineCap=this._lc;g.lineJoin=this._lj;g.miterLimit=this._ml;g.setLineDash(this._ld||[]);g.lineDashOffset=this._do;g.font=this._fo;g.textAlign=this._ta;g.textBaseline=this._tb;g.imageSmoothingEnabled=this._is;g.filter=this._fi}
  _colaR(b,q,t,m){const F=this._F,w=b[2]-b[0],h=b[3]-b[1],x=q[0],y=q[1];lote(F,m,null,this._cl,null);Z[0]=b[0];Z[1]=b[1];Z[2]=x;Z[3]=y;Z[4]=b[2];Z[5]=b[1];Z[6]=x+w;Z[7]=y;Z[8]=b[0];Z[9]=b[3];Z[10]=x;Z[11]=y+h;Z[12]=b[2];Z[13]=b[3];Z[14]=x+w;Z[15]=y+h;Z[16]=x+.5;Z[17]=y+.5;Z[18]=x+w-.5;Z[19]=y+h-.5;poe(F,t,RAS|PTO)}
  /* desenha no rascunho com a caneta comum e cola na tela. b é a caixa; f recebe a caneta já arrumada */
  _rasc(b,f){if(!b)return;const w=b[2]-b[0],h=b[3]-b[1],q=regiao(w,h);if(!q){this._grande(b,f);return}ST.ra++;const g=RG;g.save();g.setTransform(1,0,0,1,0,0);g.beginPath();g.rect(q[0],q[1],w,h);g.clip();this._estado(g,false);f(g,q[0]-b[0],q[1]-b[1]);g.restore();this._colaR(b,q,this._tb189(),MIST[this._o])}
  /* grande demais para o rascunho: uma tela própria, só desta vez */
  _grande(b,f){ST.ra++;nota('rascunho grande');const w=b[2]-b[0],h=b[3]-b[1],c=GRD[GRN++%4]||(GRD[(GRN-1)%4]=document.createElement('canvas'));if(c.width!==w||c.height!==h){c.width=w;c.height=h}const g=c.getContext('2d',SOFT);g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,h);g.save();this._estado(g,false);f(g,-b[0],-b[1]);g.restore();const s=this._fi,a=this._a,B=this._b,C=this._c,D=this._d,e=this._e,F=this._f;this._fi='none';this._a=this._d=1;this._b=this._c=this._e=this._f=0;PP.drawImage.call(this,c,b[0],b[1]);this._fi=s;this._a=a;this._b=B;this._c=C;this._d=D;this._e=e;this._f=F}
  /* caminho */
  _camR(m,f,so){if(so===undefined)so=-1;const es=Math.sqrt(Math.abs(this._a*this._d-this._b*this._c)),lw=this._lw;const F=(g,ox,oy)=>{this._caminho(g,ox,oy,so);/* o caminho está na posição da tela; a tinta e a espessura, na escala do desenho */g.setTransform(this._a,this._b,this._c,this._d,this._e+ox,this._f+oy);f(g)};
    if(this._D){const d=this._D;this._estado(d.g,true);F(d.g,d.x,d.y);return}nota('caminho '+(this._s.length>4?'com '+this._s.length/4+' pedaços':'')+(this._fc===null?' degradê':''));this._rasc(this._caixa(m||0,so),F)}
  /* caixa em medidas do desenho */
  _cxR(x0,y0,x1,y1,m,f){const A=this._a,B=this._b,C=this._c,D=this._d,E=this._e,G=this._f;const F=(g,ox,oy)=>{g.setTransform(A,B,C,D,E+ox,G+oy);f(g)};if(this._D){const d=this._D;this._estado(d.g,true);F(d.g,d.x,d.y);return}
    const X=[A*x0+C*y0+E,A*x1+C*y0+E,A*x0+C*y1+E,A*x1+C*y1+E],Y=[B*x0+D*y0+G,B*x1+D*y0+G,B*x0+D*y1+G,B*x1+D*y1+G];nota('retângulo ou letra');this._rasc(this._dentro(Math.min(...X)-m-1,Math.min(...Y)-m-1,Math.max(...X)+m+1,Math.max(...Y)+m+1),F)}
  _figR(im,n,a,b,c,d,e,f,g,h){const dx=n===9?e:a,dy=n===9?f:b,dw=n===9?g:n===5?c:im.width,dh=n===9?h:n===5?d:im.height,R=im.real||im;if(R instanceof Tela)return;this._cxR(dx,dy,dx+dw,dy+dh,this._fi==='none'?1:8,q=>{n===3?q.drawImage(R,a,b):n===5?q.drawImage(R,a,b,c,d):q.drawImage(R,a,b,c,d,e,f,g,h)})}
  isPointInPath(){return false}isPointInStroke(){return false}getContextAttributes(){return{alpha:true}}drawFocusIfNeeded(){}}
const PP=Pena.prototype,VAZIO=[0,0,0,0],GRD=[];let GRN=0;const RGr=()=>{rascunho();return RG};
const nota=k=>{ST.porque[k]=(ST.porque[k]||0)+1};
/* polígono côncavo em triângulos (corta uma orelha por vez) */
function orelhas(Q,n,S){if(n>90)return null;const I=[];for(let i=0;i<n;i++)I.push(i);const T=[];let ar=0;const cr=(a,b,c)=>((Q[b*2]-Q[a*2])*(Q[c*2+1]-Q[a*2+1])-(Q[b*2+1]-Q[a*2+1])*(Q[c*2]-Q[a*2]))*S;let volta=0;
  while(I.length>3){let ok=false;for(let k=0;k<I.length;k++){const a=I[(k+I.length-1)%I.length],b=I[k],c=I[(k+1)%I.length],v=cr(a,b,c);if(v<=1e-4){if(v>-1e-4){I.splice(k,1);ok=true;break}continue}let livre=true;for(const p of I){if(p===a||p===b||p===c)continue;if(cr(a,b,p)>=-1e-6&&cr(b,c,p)>=-1e-6&&cr(c,a,p)>=-1e-6){livre=false;break}}if(livre){T.push(a,b,c);ar+=v;I.splice(k,1);ok=true;break}}if(!ok||++volta>400)return null}
  const v=cr(I[0],I[1],I[2]);if(v>0){T.push(I[0],I[1],I[2]);ar+=v}let tot=0;for(let k=0,j=n-1;k<n;j=k++)tot+=Q[j*2]*Q[k*2+1]-Q[k*2]*Q[j*2+1];return Math.abs(Math.abs(tot)-ar)<Math.abs(tot)*.02+.5?T:null}

/* ---------- 9. a placa ---------- */
const VS=`#version 300 es
precision highp float;precision highp int;in vec4 aP;in vec4 aL;in vec4 aC;in vec4 aI;uniform vec2 uT;out vec2 u;out vec4 l;out vec4 c;out vec4 j;
void main(){u=aP.zw;l=aL;c=aC;int a=int(aI.y+.5),b=int(aI.z+.5);/* de onde vem a figura (0 a 7 folha, 8 rascunho, 9 textura própria), jeito, leitura (1 no ponto, 2 dobrada), beirada (1) e furo (2) */
 j=vec4((a&16)!=0?8.:(a&32)!=0?9.:aI.x,float(a&15),(a&64)!=0?1.:(b&2)!=0?2.:0.,((a&128)!=0?1.:0.)+((b&1)!=0?2.:0.));gl_Position=vec4(aP.xy*uT-1.,0.,1.);}`;
const FS=n=>{let sa='',le='';for(let i=0;i<n;i++){sa+=(i?',':'')+'uA'+i;le+=`if(n<${i}.5)return textureLod(uA${i},p*${(1/LA).toFixed(12)},0.);`}return`#version 300 es
precision highp float;precision highp int;in vec2 u;in vec4 l;in vec4 c;in vec4 j;uniform sampler2D ${sa},uR,uV,uG,uK;uniform vec2 uVd;uniform float uGr,uOv;uniform vec3 uGx,uGy;uniform vec4 uGc;uniform float uGl;out vec4 o;
vec4 le(float n,vec2 p){if(n>8.5)return textureLod(uV,p*uVd,0.);if(n>7.5)return textureLod(uR,p*${(1/1024).toFixed(12)},0.);${le}return vec4(0.);}
vec2 faixa(vec2 p,vec2 h){return clamp(min(p+.5,h)-max(p-.5,-h),0.,1.);}
void main(){vec2 gx=dFdx(u),gy=dFdy(u);float m=j.y;vec4 k;
 if(m<.5){vec2 p=u;if(j.z>1.5){/* desenho guardado em meio tamanho: a passagem de um ponto para o outro continua curta, como se ele estivesse dobrado */vec2 t=u-.5,f=fract(t);p=floor(t)+clamp(f*2.-.5,0.,1.)+.5;}else if(j.z>.5)p=floor(u)+.5;k=le(j.x,clamp(p,l.xy,l.zw));
  if(mod(j.w+.5,2.)>1.){vec2 d=min(u-l.xy+.5,l.zw+.5-u)/max(vec2(length(vec2(gx.x,gy.x)),length(vec2(gx.y,gy.y))),vec2(1e-6));k*=clamp(min(d.x,d.y)+.5,0.,1.);}}
 else{float a;if(m<1.5){vec2 q=faixa(u,l.xy);a=q.x*q.y;}
  else if(m<3.5){float r=length(u),d=(r-1.)/max(length(vec2(dot(u,gx),dot(u,gy)))/max(r,1e-4),1e-5);a=m<2.5?clamp(.5-d,0.,1.):clamp(clamp(d+.5,-l.x,l.x)-clamp(d-.5,-l.x,l.x),0.,1.);}
  else if(m<4.5){float d=u.x;a=clamp(d+.5,-l.x,l.x)-clamp(d-.5,-l.x,l.x);a*=clamp(min(u.y+.5,l.y)-max(u.y-.5,0.),0.,1.);}
  else if(m<5.5)a=u.x;
  else{float d=length(vec2(u.x,u.y-clamp(u.y,0.,l.y)));a=clamp(l.x+.5-d,0.,1.);}
  k=vec4(a);}
 if(uGr>.5){vec3 p=vec3(gl_FragCoord.xy,1.);vec2 q=vec2(dot(uGx,p),dot(uGy,p));float t=q.x,z=1.;
  if(uGr>1.5){float A=dot(uGc.xy,uGc.xy)-uGc.w*uGc.w,B=dot(q,uGc.xy)+uGc.z*uGc.w,C=dot(q,q)-uGc.z*uGc.z;if(abs(A)<1e-9)t=.5*C/B;else{float D=B*B-A*C;if(D<0.)z=0.;D=sqrt(max(D,0.));float a=(B+D)/A,b=(B-D)/A;t=max(a,b);if(uGc.z+t*uGc.w<0.)t=min(a,b);if(uGc.z+t*uGc.w<0.)z=0.;}}
  k*=textureLod(uG,vec2((clamp(t,0.,1.)*255.+.5)/256.,uGl),0.)*z;}
 o=k*c;if(j.w>1.5)o=vec4(0.,0.,0.,step(.99,o.a));
 if(uOv>.5){vec3 s=o.a>0.?o.rgb/o.a:vec3(0.),b=texelFetch(uK,ivec2(gl_FragCoord.xy),0).rgb;o=vec4(mix(2.*s*b,1.-2.*(1.-s)*(1.-b),step(.5,b))*o.a,o.a);}}`};
/* a máscara guarda números, não cores: tira o peso da transparência antes de a luz ler */
const FM=`#version 300 es
precision highp float;uniform sampler2D uT;out vec4 o;void main(){vec4 m=texelFetch(uT,ivec2(gl_FragCoord.xy),0);o=m.a>0.?vec4(m.rgb/m.a,m.a):vec4(0.);}`;
const VM=`#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;
let tNada=null,P1=null,PM=null,U1=null,VAS=[],VBS=[],VCP=[],VI=0,TUDO=new Float32Array(40*2048),EBO=null,NEI=0,tK=null,tKw=0,tKh=0,masc=null,VAQ=null,VBQ=null,CENA=null,LUZ=null,MASC=null;
function programa(v,f,at){const S=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},p=gl.createProgram(),a=S(gl.VERTEX_SHADER,v),b=S(gl.FRAGMENT_SHADER,f);gl.attachShader(p,a);gl.attachShader(p,b);if(at)at.forEach((n,i)=>gl.bindAttribLocation(p,i,n));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS)&&!gl.isContextLost())throw new Error('motor190: '+(gl.getShaderInfoLog(a)||gl.getShaderInfoLog(b)||gl.getProgramInfoLog(p)));return p}
function indices(n){const I=new Uint32Array(n*6);for(let i=0,o=0,v=0;i<n;i++,v+=4){I[o++]=v;I[o++]=v+1;I[o++]=v+2;I[o++]=v+2;I[o++]=v+1;I[o++]=v+3}gl.bindVertexArray(VAS[0]);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,EBO);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,I,gl.STATIC_DRAW);NEI=n}
/* (re)faz tudo o que mora na placa: na abertura e quando o celular derruba o vídeo e devolve */
function inicia(g){gl=g;GER++;PAG=[];AVS=[];CHU=[];FILA.length=0;LET.clear();GRK=new Map();GRL.fill(null);GRU.fill(-9);tK=null;tKw=0;masc=null;ABERTA=0;ronda0();
  const mem=navigator.deviceMemory||4;MAXL=mem>=6?8:mem>=4?6:4;gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);NLA=mem>=8?6:mem>=4?4:3;/* as folhas já nascem na abertura: criar uma no meio do passeio custa um quadro */for(let i=0;i<NLA;i++)PAG.push(novaPag(i));
  RTS=[0,1,2].map(()=>folha(RW,RW,gl.LINEAR,true));RTI=0;
  tNada=folha(1,1,gl.LINEAR,true);
  tGr=folha(256,NG,gl.LINEAR,true);
  P1=programa(VS,FS(MAXL),['aP','aL','aC','aI']);U1={};for(const n of['uT','uR','uV','uG','uK','uVd','uGr','uOv','uGx','uGy','uGc','uGl'])U1[n]=gl.getUniformLocation(P1,n);gl.useProgram(P1);for(let i=0;i<MAXL;i++)gl.uniform1i(gl.getUniformLocation(P1,'uA'+i),i);gl.uniform1i(U1.uR,UR);gl.uniform1i(U1.uV,UV);gl.uniform1i(U1.uG,UG);gl.uniform1i(U1.uK,UK);gl.uniform2f(U1.uVd,1,1);gl.uniform1f(U1.uGr,0);gl.uniform1f(U1.uOv,0);
  PM=programa(VM,FM,['a']);gl.useProgram(PM);gl.uniform1i(gl.getUniformLocation(PM,'uT'),0);
  /* três cópias da lista de recortes em rodízio: a placa pode estar lendo a do quadro passado enquanto a deste é escrita */EBO=gl.createBuffer();VAS=[];VBS=[];VCP=[0,0,0];VI=0;for(let i=0;i<3;i++){const v=gl.createVertexArray(),b=gl.createBuffer();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,EBO);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,4,gl.FLOAT,false,40,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,4,gl.FLOAT,false,40,16);gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,4,gl.UNSIGNED_BYTE,true,40,32);gl.enableVertexAttribArray(3);gl.vertexAttribPointer(3,4,gl.UNSIGNED_BYTE,false,40,36);VAS.push(v);VBS.push(b)}indices(8192);
  VAQ=gl.createVertexArray();VBQ=gl.createBuffer();gl.bindVertexArray(VAQ);gl.bindBuffer(gl.ARRAY_BUFFER,VBQ);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindVertexArray(null);gl.bindBuffer(gl.ARRAY_BUFFER,null);
  for(const t of TODAS){t.tx=null;t.fb=null;t.ch=null;t.na=false;t.sujo=true;t.F.zera();t.limpa=true;t.pena._D=null}rascunho()}
/* desenha a fita de uma tela (os números dela já estão na placa, a partir de F.base) */
function pinta(T){const F=T.F;gl.bindFramebuffer(gl.FRAMEBUFFER,T.fb);gl.viewport(0,0,T._w,T._h);gl.uniform2f(U1.uT,2/T._w,2/T._h);if(T.limpa){gl.clearColor(T.fundo[0],T.fundo[1],T.fundo[2],T.fundo[3]);gl.clear(gl.COLOR_BUFFER_BIT)}
  if(F.n){const BASE=F.base;let mis=0,cx=null,gr=null,av=null,ov=false;gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);ST.q+=F.n;ST.l+=F.nl;
    for(let k=0;k<F.nl;k++){const q=F.l[k],n=(k+1<F.nl?F.l[k+1].i:F.n)-q.i;if(n<=0)continue;
      if(q.b!==mis){mis=q.b;if(mis===1)gl.blendFunc(gl.DST_COLOR,gl.ONE_MINUS_SRC_ALPHA);else if(mis===2)gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_COLOR);else gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)}
      if(q.b===3){copia(T);if(!ov){ov=true;gl.uniform1f(U1.uOv,1)}}else if(ov){ov=false;gl.uniform1f(U1.uOv,0)}
      if(q.s!==cx){const s=q.s;if(s){if(!cx)gl.enable(gl.SCISSOR_TEST);gl.scissor(s[0],s[1],s[2]-s[0],s[3]-s[1])}else gl.disable(gl.SCISSOR_TEST);cx=s}
      if(q.t!==null&&q.t!==av){av=q.t;poeEm(UV,av.t);gl.uniform2f(U1.uVd,1/av.w,1/av.h)}
      if(q.g!==gr){const g=q.g;if(g){gl.uniform1f(U1.uGr,g.t);gl.uniform3f(U1.uGx,g.x0,g.x1,g.x2);gl.uniform3f(U1.uGy,g.y0,g.y1,g.y2);if(g.c)gl.uniform4f(U1.uGc,g.c[0],g.c[1],g.c[2],g.c[3]);gl.uniform1f(U1.uGl,(g.l+.5)/NG)}else gl.uniform1f(U1.uGr,0);gr=g}
      gl.drawElements(gl.TRIANGLES,n*6,gl.UNSIGNED_INT,(BASE+q.i)*24)}
    if(cx)gl.disable(gl.SCISSOR_TEST);if(gr)gl.uniform1f(U1.uGr,0);if(ov)gl.uniform1f(U1.uOv,0)}F.zera();T.limpa=false}
function copia(T){if(tKw!==T._w||tKh!==T._h){if(tK)gl.deleteTexture(tK);tKw=T._w;tKh=T._h;tK=folha(tKw,tKh,gl.NEAREST,false)}poeEm(UK,tK);gl.copyTexSubImage2D(gl.TEXTURE_2D,0,0,0,0,0,tKw,tKh);ST.cop++}
/* fim do quadro: manda tudo o que foi anotado */
function despeja(){if(RON.pede)try{ronda()}catch(e){console.warn('motor190: ronda',e)}
  for(const t of TODAS){if(t.pena._D)t.pena._fimD();if(t.rt&&!t.na&&t.F.n){t.na=true;FILA.push(t)}}
  if(FALHA)throw new Error(FALHA);
  if(RY>0){RTI=(RTI+1)%3;poeEm(US,RTS[RTI]);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,RW,Math.min(RW,RY),gl.RGBA,gl.UNSIGNED_BYTE,RC);RG.clearRect(0,0,RW,RY);RY=0;RL.length=0}
  CENA.alvo();LUZ.alvo();MASC.alvo();
  /* a lista inteira do quadro vai para a placa de uma vez, antes do primeiro desenho */
  let tot=0;const junta=T=>{const F=T.F,n=F.n;F.base=tot;if(!n)return;if((tot+n)*40>TUDO.length){const m=new Float32Array(Math.max((tot+n)*40,TUDO.length*2));m.set(TUDO);TUDO=m}TUDO.set(F.f.subarray(0,n*40),tot*40);tot+=n};
  for(const t of FILA)junta(t);junta(MASC);junta(LUZ);junta(CENA);const RT=rondaPrepara();if(RT)junta(RT);if(tot>NEI)indices(Math.max(tot,NEI*2));
  VI=(VI+1)%3;gl.useProgram(P1);gl.bindVertexArray(VAS[VI]);gl.bindBuffer(gl.ARRAY_BUFFER,VBS[VI]);if(tot>VCP[VI])gl.bufferData(gl.ARRAY_BUFFER,(VCP[VI]=Math.max(1024,Math.ceil(tot*1.4)))*160,gl.DYNAMIC_DRAW);if(tot)gl.bufferSubData(gl.ARRAY_BUFFER,0,TUDO,0,tot*40);
  for(let i=0;i<MAXL;i++)poeEm(i,i<NLA?PAG[i].t:tNada);poeEm(UR,RTS[RTI]);poeEm(UG,tGr);poeEm(UV,tNada);/* ninguém pode ler de um pedaço de chão enquanto ele é pintado */gl.enable(gl.BLEND);
  for(let i=0;i<FILA.length;i++){const t=FILA[i];t.na=false;if(t.F.n||t.limpa){ST.rt++;pinta(t)}}FILA.length=0;
  for(const T of[MASC,LUZ]){const tem=T.F.n>0;if(tem||T.sujo){pinta(T);T.sujo=tem}else T.limpa=false}
  pinta(CENA);if(RT){pinta(RT);rondaVe(RT)}gl.disable(gl.BLEND);
  if(MASC.sujo||!masc||masc.w!==MASC._w||masc.h!==MASC._h||!masc.v){if(!masc||masc.w!==MASC._w||masc.h!==MASC._h){if(masc){gl.deleteTexture(masc.t);gl.deleteFramebuffer(masc.f)}const t=folha(MASC._w,MASC._h,gl.LINEAR,false),f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);masc={t,f,w:MASC._w,h:MASC._h}}
    gl.bindFramebuffer(gl.FRAMEBUFFER,masc.f);gl.viewport(0,0,masc.w,masc.h);gl.useProgram(PM);poeEm(0,MASC.tx);gl.bindVertexArray(VAQ);gl.drawArrays(gl.TRIANGLES,0,3);masc.v=!MASC.sujo}
  gl.bindVertexArray(null);gl.bindBuffer(gl.ARRAY_BUFFER,null);gl.activeTexture(gl.TEXTURE0);FR++;if(FR%90===0)faxina();if(!EMPROVA)reserva()}
/* ---------- 9b. o motor se confere ----------
   lembra: guarda uma amostra das figuras que subiram para a placa. A ronda, de tempos em tempos, desenha oito quadradinhos delas num canto fora
   da tela, pelo mesmo caminho de tudo o mais, e a própria placa compara com o original e responde só "igual" ou "diferente", sem o jogo esperar
   (ler os pontos de volta fazia o quadro parar). Só se ela disser "diferente" é que os pontos são lidos e conferidos aqui. Errou duas vezes
   seguidas: o motor sai de cena (FALHA), o jogo segue pelo caminho antigo e este aparelho não tenta de novo até o motor mudar. */
const VMOTOR='190b';let FALHA='';const RB=16,RQ=8,RL8=RB*RQ,RON={off:false,l:[],t:0,n:0,ok:0,err:0,seg:0,ult:'',T:null,ped:null,conf:null,pede:0,q:null,te:null,cx:null,cf:null,pc:null,E:new Uint8Array(RL8*RB*4),V:new Uint8Array(RL8*RB*4)};
function ronda0(){RON.l.length=0;RON.ped=RON.conf=RON.q=null;RON.pede=0;RON.t=FR+40;RON.seg=0;FALHA=''}
function lembra(e,im){if(e.k===null&&!im.fig189||e.w*e.h>TETO)return;const l=RON.l,a={e,im};if(l.length<220)l.push(a);else l[Math.random()*220|0]=a}
const vale=a=>{const e=a.e;return e.g===GER&&e.p!==null&&e.t===null&&(e.k===null?!a.im.ex:e.k.v189===e.v)&&a.im.e189===e};
function rondaPrepara(){const R=RON;if(R.off||R.pede||FR<R.t||FRIO.on||!R.l.length)return null;let P=[];if(R.conf)P=R.conf.filter(vale);else for(let k=0;k<40&&P.length<RQ;k++){const a=R.l[Math.random()*R.l.length|0];if(vale(a)&&!P.includes(a))P.push(a)}
  R.t=FR+(R.n<60?50:260);if(P.length<(R.conf?1:3)){R.conf=null;return null}if(!R.T)R.T=new Tela('ronda',RL8,RB);const T=R.T,g=T.pena,E=R.E;T.alvo();T.F.zera();T.limpa=true;g.zera();g._is=false;E.fill(0);
  for(let i=0;i<P.length;i++){const{e,im}=P[i],W=Math.round(e.w*e.q),H=Math.round(e.h*e.q),w=Math.min(RB,W),h=Math.min(RB,H),x=Math.random()*(W-w+1)|0,y=Math.random()*(H-h+1)|0,k=1/e.q;let d,L,x0=0,y0=0;if(im.fig189){d=im.d;L=W;x0=x;y0=y}else{d=e.k.getImageData(x,y,w,h).data;L=w}
    for(let b=0;b<h;b++)for(let a=0,o=(b*RL8+i*RB)*4,q=((y0+b)*L+x0)*4;a<w;a++,o+=4,q+=4){const t=d[q+3];E[o]=d[q]*t/255+.5;E[o+1]=d[q+1]*t/255+.5;E[o+2]=d[q+2]*t/255+.5;E[o+3]=t}
    g.drawImage(im,x*k,y*k,w*k,h*k,i*RB,0,w,h)}
  R.ped=P;return T}
const FC=`#version 300 es
precision highp float;uniform sampler2D uT,uE;out vec4 o;void main(){ivec2 p=ivec2(gl_FragCoord.xy);vec4 d=abs(texelFetch(uT,p,0)-texelFetch(uE,p,0));if(max(max(d.r,d.g),max(d.b,d.a))<.05)discard;o=vec4(1.);}`;
/* logo depois de pintar os quadradinhos: a comparação (ou, na confirmação, a leitura) */
function rondaVe(T){const R=RON;R.n++;if(R.conf){gl.bindFramebuffer(gl.FRAMEBUFFER,T.fb);gl.readPixels(0,0,RL8,RB,gl.RGBA,gl.UNSIGNED_BYTE,R.V);R.conf=null;confere();return}
  if(!R.q){R.q=gl.createQuery();R.te=folha(RL8,RB,gl.NEAREST,false);R.cx=folha(RL8,RB,gl.NEAREST,false);R.cf=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,R.cf);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,R.cx,0);R.pc=programa(VM,FC,['a']);gl.useProgram(R.pc);gl.uniform1i(gl.getUniformLocation(R.pc,'uT'),0);gl.uniform1i(gl.getUniformLocation(R.pc,'uE'),1)}
  poeEm(1,R.te);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,RL8,RB,gl.RGBA,gl.UNSIGNED_BYTE,R.E);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
  gl.bindFramebuffer(gl.FRAMEBUFFER,R.cf);gl.viewport(0,0,RL8,RB);gl.disable(gl.BLEND);gl.useProgram(R.pc);poeEm(0,T.tx);gl.bindVertexArray(VAQ);gl.beginQuery(gl.ANY_SAMPLES_PASSED,R.q);gl.drawArrays(gl.TRIANGLES,0,3);gl.endQuery(gl.ANY_SAMPLES_PASSED);R.pede=FR}
/* começo de quadro: a resposta já chegou? (perguntar não faz esperar) */
function ronda(){const R=RON;if(!R.pede||(FR&3)!==0||!gl.getQueryParameter(R.q,gl.QUERY_RESULT_AVAILABLE))return;const dif=gl.getQueryParameter(R.q,gl.QUERY_RESULT);R.pede=0;if(!dif){R.ok++;R.seg=0;R.ped=null;return}R.conf=R.ped;R.t=FR}
function confere(){const R=RON,V=R.V,E=R.E;let ruim=null,nr=0;for(let i=0;i<R.ped.length;i++){let m=0;for(let b=0;b<RB;b++)for(let a=0,o=(b*RL8+i*RB)*4;a<RB;a++,o+=4)if(Math.abs(V[o]-E[o])>12||Math.abs(V[o+1]-E[o+1])>12||Math.abs(V[o+2]-E[o+2])>12||Math.abs(V[o+3]-E[o+3])>12)m++;if(m>8){nr++;if(!ruim)ruim=R.ped[i]}}
  const P=R.ped;R.ped=null;if(!ruim){R.ok++;R.seg=0;R.alarme=(R.alarme||0)+1;return}R.err++;R.seg++;R.conf=P;R.t=FR+2;const e=ruim.e;R.ult='folha '+e.n+' de '+NLA+', lugar '+e.x+','+e.y+', figura '+e.w+'x'+e.h+', '+nr+' trocadas de '+P.length;if(R.seg>=2){FALHA='figura trocada: '+R.ult;try{localStorage.setItem('fz_mfalha',VMOTOR+' '+R.ult)}catch(e){}}}
/* prova na hora de ligar: desenha uma figura de cada folha, uma do rascunho, um pedaço de chão, um degradê, e lê os pontos de volta. Se a cor não
   bater, este aparelho fica no caminho antigo */
let EMPROVA=false;
function prova(){EMPROVA=true;try{const tela8=(a,b)=>{const c=document.createElement('canvas');c.width=c.height=8;const k=c.getContext('2d',SOFT);k.fillStyle=a;k.fillRect(0,0,8,4);k.fillStyle=b;k.fillRect(0,4,8,4);return c},hex=v=>'#'+v.map(x=>x.toString(16).padStart(2,'0')).join('');
  const w=CENA._w,h=CENA._h,g=CENA.pena,V=[],quer=(x,y,c)=>V.push([x,y,c]);CENA.width=128;CENA.height=48;g.fillStyle='#00ff00';g.fillRect(0,0,128,48);quer(2,46,[0,255,0]);
  for(let i=0;i<NLA;i++){ABERTA=i;const c=[255-i*24,i*30,(i*90)%256];g.drawImage(tela8(hex(c),'rgba(0,0,255,.5)'),i*12+2,2);quer(i*12+6,3,c);quer(i*12+6,8,[0,127,128])}ABERTA=0;
  {const q=new Uint8ClampedArray(64);for(let i=0;i<64;i+=4){q[i+2]=255;q[i+3]=255}g.drawImage(new Figura(q,4,4,2),4,16);quer(8,20,[0,0,255]);quer(14,20,[0,255,0])}
  g.fillStyle='#ffffff';g.beginPath();g.arc(28,24,8,0,7);g.fill();quer(28,24,[255,255,255]);quer(21,17,[0,255,0]);
  g.fillStyle='#ff00ff';g.beginPath();g.arc(52,24,9,0,7);g.arc(52,24,4,0,7,true);g.fill('evenodd');quer(52,24,[0,255,0]);quer(59,24,[255,0,255]);
  const T=new Tela('chao',LRT,LRT,true),p=T.pena;p.fillStyle='#8040c0';p.fillRect(0,0,LRT,LRT);p.fillStyle='#ffff00';p.fillRect(4,4,8,8);g.drawImage(T,0,0,20,20,70,16,20,20);quer(71,17,[128,64,192]);quer(78,24,[255,255,0]);
  {const d=g.createLinearGradient(96,0,120,0);d.addColorStop(0,'#000000');d.addColorStop(1,'#ffffff');g.fillStyle=d;g.fillRect(96,16,24,12);quer(97,20,[16,16,16]);quer(108,20,[133,133,133])}
  despeja();gl.bindFramebuffer(gl.FRAMEBUFFER,CENA.fb);const B=new Uint8Array(4),mal=[];for(const[x,y,c]of V){gl.readPixels(x,y,1,1,gl.RGBA,gl.UNSIGNED_BYTE,B);if(c.some((v,i)=>Math.abs(v-B[i])>14))mal.push([x,y,c.join(),[B[0],B[1],B[2]].join()].join(' '))}gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  TODAS.splice(TODAS.indexOf(T),1);if(T.ch)T.ch.dono=null;for(const q of PAG)esvazia(q);ABERTA=0;/* as figurinhas da prova não ocupam lugar */CENA.width=w;CENA.height=h;const er=gl.getError();if(mal.length||er)console.warn('motor190: prova não bateu',er,mal.join(' | '));M.falha=mal.length||er?'prova: '+er+' '+mal.slice(0,3).join(' | '):'';return!mal.length&&!er}catch(e){console.warn('motor190: prova falhou',e);M.falha='prova: '+(e&&e.message||e);return false}finally{EMPROVA=false}}
/* gravador: guarda uma sequência de figuras (as sombras de um pedaço de chão) e repete quando precisar */
class Grava{constructor(){this.ops=[];this.n=0;this.globalAlpha=1;this.imageSmoothingEnabled=false;this.m=[1,0,0,1,0,0]}
  setTransform(a,b,c,d,e,f){this.m=[a,b,c,d,e,f]}clearRect(){this.n=0}
  drawImage(im,x,y,w,h){let o=this.ops[this.n];if(!o)o=this.ops[this.n]={};this.n++;o.im=im;o.m=this.m;o.a=this.globalAlpha;o.x=x;o.y=y;o.w=w;o.h=h}
  toca(c){for(let i=0;i<this.n;i++){const o=this.ops[i],m=o.m;c.globalAlpha=o.a;c.setTransform(m[0],m[1],m[2],m[3],m[4],m[5]);c.drawImage(o.im,o.x,o.y,o.w,o.h)}c.globalAlpha=1}}
const figura=(d,w,h,k)=>new Figura(d,w,h,k);
/* silhueta macia de uma figura (a sombra que ela joga no chão): densa no pé, some na ponta. Mesma conta que se fazia com cinco desenhos numa tela */
let SB=null;function sombra(im){const k=Math.min(1,56/im.width),tw=Math.max(4,Math.round(im.width*k)),th=Math.max(4,Math.round(im.height*k)),w=tw+4,h=th+4,W=im.w2,H=im.h2,d=im.d,nB=(w+2)*(h+2),L=w+2,o=new Uint8ClampedArray(w*h*4);if(!SB||SB.length<nB)SB=new Float32Array(Math.max(nB,8192));else SB.fill(0,0,nB);const B=SB;
  for(let y=0;y<th;y++){const v=(y+.5)/th*H-.5,y0=Math.floor(v),fy=v-y0,ya=y0<0?0:y0,yb=y0+1>=H?H-1:y0+1;for(let x=0;x<tw;x++){const u=(x+.5)/tw*W-.5,x0=Math.floor(u),fx=u-x0,xa=x0<0?0:x0,xb=x0+1>=W?W-1:x0+1;B[(y+3)*L+x+3]=((d[(ya*W+xa)*4+3]*(1-fx)+d[(ya*W+xb)*4+3]*fx)*(1-fy)+(d[(yb*W+xa)*4+3]*(1-fx)+d[(yb*W+xb)*4+3]*fx)*fy)/510}}
  for(let y=0;y<h;y++){const t=1-(y+.5)/h,g=t<.35?1-t/.35*.2:.8-(t-.35)/.65*.66;for(let x=0;x<w;x++){const i=(y+1)*L+x+1,a=1-(1-B[i])*(1-B[i-1])*(1-B[i+1])*(1-B[i-L])*(1-B[i+L]);if(a<=0)continue;const q=(y*w+x)*4;o[q]=10;o[q+1]=12;o[q+2]=26;o[q+3]=a*g*255+.5}}return new Figura(o,w,h,1)}
const M={on:false,ST,Tela,Pena,Grad,Grava,Figura,figura,sombra,TODAS,FRIO,passou,quer(){try{if(localStorage.getItem('fz_motor')==='0')return false;const f=localStorage.getItem('fz_mfalha');if(f&&f.startsWith(VMOTOR+' ')){M.falha='neste aparelho já falhou: '+f;return false}}catch(e){}return true},
  /* uma tela do jogo: do motor, se ele estiver ligado; senão, um canvas de verdade, sem as economias de tela pequena */
  tela(nome){if(M.on){const t=new Tela(nome,300,150);if(nome==='cena')CENA=t;else if(nome==='luz')LUZ=t;else MASC=t;return t}const c=document.createElement('canvas'),k=gc0.call(c,'2d');c.k189=k;k.v189=1;return c},
  chao(){return new Tela('chao',LRT,LRT,true)},
  /* decide na abertura, antes de o jogo criar a primeira caneta */
  tenta(cv){if(!M.quer())return false;try{const g=gc0.call(cv,'webgl2',{antialias:false,alpha:false,depth:false,stencil:false,powerPreference:'high-performance'});if(!g||g.getParameter(g.MAX_TEXTURE_SIZE)<LA||g.getParameter(g.MAX_TEXTURE_IMAGE_UNITS)<13||g.getParameter(g.MAX_COMBINED_TEXTURE_IMAGE_UNITS)<16)return false;M.on=true;M.gl2=g;return true}catch(e){return false}},
  inicia,prova,despeja,descarta(){for(const t of TODAS)if(!t.rt){t.F.zera();t.limpa=true}FILA.length=0;for(const t of TODAS)t.na=false;if(RG&&RY){RG.clearRect(0,0,RW,RY);RY=0;RL.length=0}},
  get cena(){return CENA.tx},get luz(){return LUZ.tx},get masc(){return masc.t},get mascVazia(){return!MASC.sujo},
  /* o motor falhou: as mesmas canetas passam a riscar em telas comuns e o jogo segue pelo caminho antigo */
  desliga(){if(!M.on)return;M.on=false;FALHA='';for(const t of TODAS){const c=document.createElement('canvas');c.width=t._w;c.height=t._h;const k=gc0.call(c,'2d');c.k189=k;k.v189=1;t.real=c;t.pena._D=null;t.pena._np=0;t.pena._r=k}},
  /* a placa voltou depois de o motor ter sido desligado: as canetas largam as telas comuns e começam limpas */
  religa(){for(const t of TODAS){t.real=null;t.pena._r=null;t.pena.zera();t.F.zera();t.limpa=t.sujo=true}FILA.length=0},
  /* os pedaços de chão antigos não valem mais */
  esquece(){for(let i=TODAS.length-1;i>=0;i--)if(TODAS[i].rt)TODAS.splice(i,1);for(const c of CHU)c.dono=null;FILA.length=0},
  ronda:()=>({ok:RON.ok,err:RON.err,n:RON.n,ult:RON.ult,alarme:RON.alarme||0}),rondaJa(){RON.t=0},rondaPara(){RON.off=true},folhas:()=>PAG,estraga(n){/* só para teste: troca de propósito o conteúdo de uma folha */const p=PAG[n||0];poeEm(US,p.t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);const q=new Uint8Array(LA*256*4);for(let i=0;i<q.length;i++)q[i]=i*37&255;for(let y=0;y<LA;y+=256)gl.texSubImage2D(gl.TEXTURE_2D,0,0,y,LA,256,gl.RGBA,gl.UNSIGNED_BYTE,q);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true)},
  real:c=>c&&c.real||c,paginas:()=>PAG.map(p=>[p.n,p.y,p.sh.length,p.es.length,Math.round(p.px/LA/LA*100)]),info:()=>({GER,FR,NLA,av:AVS.length,chu:CHU.length,let:LET.size,ab:ABERTA})};
return M})();
/* ---------- 10. a hora de cada coisa ----------
   O jogo tem mais de cem tarefinhas de relógio (nome do lugar, música, avisos, arte em segundo plano...). Cada uma acordava quando queria,
   e bastava uma cair em cima da hora de um quadro para ele atrasar. Agora elas esperam o quadro sair e usam só a folga que sobra. */
(()=>{const M=window.M189,L=new Map(),F=[],U=[] /* pressa: o chão que está para aparecer */,cI=clearInterval.bind(window),cT=clearTimeout.bind(window),sT=setTimeout.bind(window),ric=window.requestIdleCallback?window.requestIdleCallback.bind(window):null;let ID=1e9,ped=false,ult=0,UT=0;
const agora=()=>performance.now();
M.cada=(f,ms,...a)=>{const k=ID++;ms=Math.max(4,+ms||0);L.set(k,{f,ms,t:agora()+ms,a,c:.2,n:0});return k};
M.para=k=>{if(!L.delete(k)){cI(k);cT(k)}};
/* trabalho que chega do ajudante: um por vez, na folga */
M.fila=(f,ja)=>{if(ja){U.push(f);if(!UT)UT=agora()}else F.push(f);if(F.length+U.length>60&&agora()-ult>300)roda(null)};
M.pendentes=()=>F.length+U.length;
const faz=f=>{try{f()}catch(e){console.error(e)}};
/* celular apertado, sem folga nenhuma: passado o prazo, as tarefas ganham 6 ms de cada vez, para nada ficar esperando para sempre */
function roda(d){ped=false;const t0=agora(),cheio=!d,venc=!!d&&d.didTimeout,resta=()=>cheio?50-(agora()-t0):venc?Math.max(d.timeRemaining(),6-(agora()-t0)):d.timeRemaining();
  while(U.length&&(cheio||resta()>1.5))faz(U.shift());UT=U.length?agora():0;
  while(F.length&&(cheio||resta()>2.2))faz(F.shift());
  let V=null;for(const o of L.values())if(o.t<=t0)(V||(V=[])).push(o);if(!V)return;V.sort((a,b)=>a.t-b.t);
  for(const o of V){const atraso=t0-o.t;if(!cheio&&atraso<Math.max(180,o.ms*.5)&&resta()<o.c+1)continue;if(!L.size)break;const t=agora();o.t+=o.ms;if(o.t<t)o.t=t+o.ms;try{o.f.apply(null,o.a)}catch(e){console.error(e)}o.n++;o.c+=((agora()-t)-o.c)*(o.n<4?.5:.12)}}
/* chamado no fim de cada quadro */
M.ocioso=()=>{ult=agora();if(U.length&&ult-UT>45){while(U.length&&agora()-ult<3)faz(U.shift());UT=U.length?ult:0}if(ped)return;let tem=F.length+U.length>0;if(!tem)for(const o of L.values())if(o.t<=ult){tem=true;break}if(!tem)return;ped=true;if(ric)ric(roda,{timeout:90});else sT(()=>{const t=agora();roda({didTimeout:false,timeRemaining:()=>Math.max(0,5-(agora()-t))})},0)};
/* sem quadros (abertura carregando, aba escondida): o relógio comum toca as tarefas */
setInterval(()=>{if(agora()-ult>400&&(L.size||F.length||U.length)){ped=false;roda(null)}},100);
M.relogio=()=>[...L.values()].map(o=>[o.ms,+o.c.toFixed(2),o.n,String(o.f).slice(0,60)]);
})();
