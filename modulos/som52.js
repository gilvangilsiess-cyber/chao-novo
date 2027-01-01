/* ================= SOM 52: música e sons gravados com instrumentos de verdade =================
   Antes tudo era oscilador (onda pura), por isso soava robótico. Agora:
   - cada estilo tem uma música composta e gravada com piano, violão, flauta, cordas, harpa, sanfona... (audio/*.mp3);
   - a abertura tem trilha própria com chuva, trovão, motor, limpador, porta, papel e passarinhos;
   - efeitos, passos, ferramentas e bichos vêm de um banco de sons (audio/sfx.mp3), com variações. */
const SFXIDX52={"tap": [[0.15, 0.35], [0.65, 0.35]], "pop": [[1.15, 0.5], [1.8, 0.5], [2.45, 0.5]], "moeda": [[3.1, 1.0], [4.25, 1.0]], "nivel": [[5.4, 2.0]], "abrir": [[7.55, 0.7]], "erro": [[8.3999, 0.7]], "hit": [[9.2499, 0.35], [9.7499, 0.35]], "voz": [[10.2499, 0.25]], "passo_grama": [[10.6499, 0.16], [10.9599, 0.16], [11.2699, 0.16]], "passo_terra": [[11.5799, 0.16], [11.8899, 0.16], [12.1999, 0.16]], "passo_madeira": [[12.5099, 0.16], [12.8199, 0.16], [13.1299, 0.16]], "passo_pedra": [[13.4399, 0.16], [13.7499, 0.16], [14.0599, 0.16]], "toc": [[14.3699, 0.3978], [14.9177, 0.3981], [15.4657, 0.3967]], "tin": [[16.0124, 0.7988], [16.9613, 0.8154], [17.9266, 0.7888]], "vass": [[18.8655, 0.45], [19.4655, 0.45]], "madeira": [[20.0655, 0.3321], [20.5476, 0.3343]], "quebra_mato": [[21.0318, 0.5727], [21.7545, 0.5786]], "quebra_pedra": [[22.4831, 0.5344], [23.1675, 0.5345]], "quebra_tombo": [[23.852, 0.6], [24.602, 0.6]], "quebra_outro": [[25.352, 0.4953], [25.9972, 0.4794]], "agua": [[26.6266, 0.7], [27.4766, 0.7]], "agua_forte": [[28.3266, 1.1]], "comer": [[29.5766, 0.12], [29.8466, 0.12], [30.1166, 0.12], [30.3866, 0.12]], "beber": [[30.6566, 0.25], [31.0566, 0.25], [31.4566, 0.25]], "usar": [[31.8566, 1.0]], "mugido": [[33.0066, 1.7008], [34.8574, 1.8898], [36.8972, 1.5748]], "relincho": [[38.622, 1.9009], [40.6729, 2.0223]], "cacarejo": [[42.8452, 1.0846], [44.0798, 0.888], [45.1178, 1.0735]], "latido": [[46.3414, 0.42], [46.9113, 0.42]], "ronco": [[47.4813, 0.5398], [48.1711, 0.5398]], "berro": [[48.861, 0.75]], "bee": [[49.761, 1.2]], "ronrono": [[51.111, 1.6]], "coaxa": [[52.861, 0.4132], [53.4241, 0.4132]], "grilo": [[53.9873, 0.7867]], "bemtevi": [[54.924, 0.4354]], "sabia": [[55.5094, 0.5891]], "clop": [[56.2485, 0.1572], [56.5557, 0.1574], [56.8631, 0.1571]], "sino": [[57.1701, 5.0]], "badalada": [[62.3201, 5.0]], "apito": [[67.4701, 1.8]], "reel": [[69.4201, 0.9959]], "cansado": [[70.5661, 1.0]], "trovao": [[71.7161, 3.5]], "trovao_forte": [[75.3661, 4.5]], "esp_aranha": [[80.0161, 0.597]], "esp_estoura": [[80.7631, 0.5]], "esp_grito": [[81.4131, 1.4903]], "esp_luz": [[83.0534, 1.5681]], "esp_morcego": [[84.7716, 0.6985]], "esp_pedra": [[85.6201, 0.5125]], "esp_some": [[86.2826, 0.8]], "esp_sussurro": [[87.2326, 1.4]], "esp_tremor": [[88.7826, 2.5]], "enxada": [[91.4326, 0.348], [91.9306, 0.3544], [92.435, 0.3546]], "lanca": [[92.9396, 0.7]], "cigarra": [[93.7896, 4.0]]};
const FAIXA52={toada:'fazenda',folha:'outono',geada:'inverno',praca:'vila',serenata:'noite',garoa:'chuva',fundo:'mina',mata:'mata',mare:'praia',mirante:'serra',arrasta:'festa',lar:'casa',treme:'chefe',abertura:'titulo'};
const BUF52={},CARR52={};
const NATAL52={geada:'natal_fazenda',praca:'natal_sino',serenata:'natal_noite',lar:'natal_noite',arrasta:'natal_festa',mirante:'natal_sino'};
const faixa52=id=>(id&&S&&S.est===3&&NATAL52[id])||FAIXA52[id];
function ac52(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}return AC}
function carrega52(nome){if(BUF52[nome])return Promise.resolve(BUF52[nome]);if(location.protocol==='file:')return Promise.reject('file');if(CARR52[nome])return CARR52[nome];const A=ac52();if(!A)return Promise.reject('sem audio');
  return CARR52[nome]=fetch('audio/'+nome+'.mp3').then(r=>{if(!r.ok)throw new Error(r.status);return r.arrayBuffer()}).then(ab=>{if(FLU189.serve(nome))try{return FLU189.abre(ab)}catch(e){}return new Promise((ok,ruim)=>{const p=A.decodeAudioData(ab,ok,ruim);if(p&&p.then)p.then(ok,ruim)})}).then(b=>BUF52[nome]=b).catch(e=>{delete CARR52[nome];throw e})}
/* banco de efeitos: carrega no primeiro toque */
let SFXOK52=false;function prepara52(){if(SFXOK52)return;SFXOK52=true;carrega52('sfx').catch(()=>{SFXOK52=false})}
['pointerdown','touchstart','keydown'].forEach(ev=>document.addEventListener(ev,prepara52,{once:false,passive:true,capture:true}));
function clip52(nome,o={}){const A=AC;if(!A||!SOM)return null;const b=BUF52.sfx,L=SFXIDX52[nome];if(!b||!L)return null;const[ini,dur]=L[Math.random()*L.length|0];
  try{const s=A.createBufferSource();s.buffer=b;s.playbackRate.value=(o.rate||1)*(o.var===0?1:1+(Math.random()-.5)*(o.var||.06));const g=A.createGain();g.gain.value=(o.vol==null?1:o.vol);let no=g;
    if(o.pan&&A.createStereoPanner){const p=A.createStereoPanner();p.pan.value=Math.max(-1,Math.min(1,o.pan));g.connect(p);no=p}
    no.connect(o.dest||(typeof BUS!=='undefined'&&BUS.ok&&o.bus==='amb'?BUS.amb:A.destination));s.connect(g);const t=o.t||A.currentTime;s.start(t,ini,dur+.03);return s}catch(e){return null}}
const VOL52=()=>{try{const v=localStorage.getItem('fz_sfx');return v==null?1:+v}catch(e){return 1}};
/* ---------- interface ---------- */
sfx=function(k){if(!SOM)return;ac52();prepara52();clip52(k,{vol:({tap:.5,pop:.6,moeda:.55,nivel:.6,abrir:.5,hit:.7,erro:.55})[k]||.5,var:.04})};
if(typeof sfxNovo==='function')sfxNovo=function(k){sfx(k)};
/* voz dos diálogos: um toque macio afinado pela voz de cada um */
blip=function(id){if(!SOM)return;ac52();const v=(typeof VOZ!=='undefined'&&VOZ[id])||[300];const r=Math.max(.55,Math.min(1.9,v[0]/330));clip52('voz',{vol:.22,rate:r,var:.08})};
/* ---------- passos, ferramentas, mundo ---------- */
somPasso=function(tipo){if(!SOM||!AC)return;const k=tipo==='grama'?'grama':tipo==='madeira'?'madeira':(tipo==='pedra'||tipo==='neve')?'pedra':'terra';clip52('passo_'+k,{vol:tipo==='neve'||tipo==='areia'?.16:tipo==='pedra'?.17:.2,var:.12,bus:'amb'})};
somTrab=function(tipo,X,Y){if(!SOM||!AC)return;const d=Math.hypot(S.px-X,S.py-Y)/TS,vol=Math.max(0,1-d/11);if(vol<=.02)return;clip52(tipo,{vol:.45*vol,pan:(X-S.px)/(TS*10),var:.1})};
somMadeira=function(){clip52('madeira',{vol:.45,var:.1})};
somQuebra=function(t){if(!SOM)return;ac52();clip52('quebra_'+(['mato','pedra','tombo'].includes(t)?t:'outro'),{vol:t==='tombo'?.7:.5,var:.1})};
somAgua=function(forte){if(!SOM||!AC)return;clip52(forte?'agua_forte':'agua',{vol:forte?.5:.4,var:.08})};
somCons44=function(tipo,k){if(!SOM)return;ac52();clip52(tipo==='beber'?'beber':tipo==='usar'?'usar':'comer',{vol:.5,var:.1})};
/* ---------- bichos ---------- */
const bicho52=(k,v)=>{if(!SOM)return;ac52();prepara52();clip52(k,{vol:v,var:.08})};
mugido=function(){bicho52('mugido',.55)};relincho=function(){bicho52('relincho',.5)};cacarejo=function(){bicho52('cacarejo',.4)};
latido=function(){bicho52('latido',.45)};ronco=function(){bicho52('ronco',.45)};berro=function(){bicho52('berro',.45)};bee=function(){bicho52('bee',.25)};
ronrono=function(){bicho52('ronrono',.35)};clop=function(v){if(!SOM)return;ac52();clip52('clop',{vol:(v==null?.5:v)*.6,var:.12})};
coaxa=function(t,pan,v){clip52('coaxa',{t,pan,vol:.35+(v||0)*2,bus:'amb',var:.1})};
/* passarinho e grilo: baixinho, de vez em quando, só lá fora e nunca durante a abertura */
const PROX52={ave:0,grilo:0};
canto=function(t,tipo,pan,v){try{if(typeof T31!=='undefined'&&T31&&T31.modo)return 1;if(!MAP||MAP.interior||MAP.mina)return 1;const agora=performance.now(),k=tipo==='grilo'?'grilo':tipo==='sabia'?'sabia':'bemtevi',g=k==='grilo'?'grilo':'ave';
  if(agora<PROX52[g])return 1;PROX52[g]=agora+(g==='ave'?(S.min<600?14000:24000)+Math.random()*30000:6000+Math.random()*12000);
  clip52(k,{t,pan,vol:Math.min(.16,(v||.03)*(g==='ave'?3.2:8)),bus:'amb',var:.12})}catch(e){}return 1.2};
/* ---------- sinos, apito, pesca, cansaço, trovão, caverna ---------- */
somSino=function(){if(!SOM)return;ac52();clip52('sino',{vol:.5,var:0})};
badalada=function(t,v){clip52('badalada',{t,vol:Math.min(1,(v||.5)*1.4),var:0})};
somApito22=function(){if(!SOM)return;ac52();clip52('apito',{vol:.45,var:0})};
somReel29=function(t){if(!SOM)return;ac52();clip52('reel',{vol:.4})};
somCansado=function(){if(!SOM)return;ac52();clip52('cansado',{vol:.5})};
trovao=function(forte){if(!SOM)return;ac52();clip52(forte?'trovao_forte':'trovao',{vol:forte?.8:.55,var:.1})};
somEsp=function(tipo,m){if(!SOM)return;ac52();const vol=m?Math.max(.15,1-Math.hypot(S.px-m.x,S.py-m.y)/(12*TS)):1;clip52('esp_'+tipo,{vol:.5*vol,var:.08})};
/* ---------- música: cada estilo toca a sua faixa gravada ---------- */
const MUS52={src:null,peca:null,nome:null};
FLU189.aoFalhar=()=>{for(const k of Object.keys(BUF52))if(BUF52[k]&&BUF52[k].fluxo){delete BUF52[k];delete CARR52[k]}MUS52.src=null;MUS52.peca=null;MUS52.ph=1;try{MUSE.peca=null}catch(e){}};
function paraFaixa52(){const s=MUS52.src;MUS52.src=null;MUS52.peca=null;if(s)try{s.stop(AC.currentTime+.05)}catch(e){}}
{const _cp=comporPeca;comporPeca=function(nome){try{let id=null;if(String(nome).startsWith('radio:'))id=nome.slice(6);else id=ESTILO_SONG30[nome];const faixa=id&&faixa52(id);
  if(faixa){try{ouviu30(id)}catch(e){}const b=BUF52[faixa];
    if(!b){carrega52(faixa).catch(()=>{});MUS52.ph=1;return{ev:[],dur:1.5,vol:0}}
    paraFaixa52();let s;if(b.fluxo)s=FLU189.toca(b,BUS.mus,AC.currentTime+.3,0);else{s=AC.createBufferSource();s.buffer=b;s.connect(BUS.mus);s.start(AC.currentTime+.3)}const P0={ev:[],dur:b.duration-.2,vol:faixa==='chefe'?.95:.85};MUS52.src=s;MUS52.peca=P0;MUS52.nome=faixa;return P0}}catch(e){console.warn('som52',e)}
  return _cp.apply(this,arguments)}}
{const _mt=musicaTick;musicaTick=function(){const r=_mt.apply(this,arguments);try{if(MUS52.src&&MUSE.peca!==MUS52.peca)paraFaixa52();if(!MUSE.peca&&MUS52.ph){MUS52.ph=0;MUSE.pausaAte=Math.min(MUSE.pausaAte,AC.currentTime+.4)}}catch(e){}return r}}
/* já deixa a música do lugar carregando antes de precisar */
setInterval(()=>{try{if(!AC||!SOM)return;const id=ESTILO_SONG30[estiloAgora()],f=id&&faixa52(id);if(f&&!BUF52[f])carrega52(f).catch(()=>{})}catch(e){}},3000);
/* ---------- abertura: trilha gravada (música + chuva, trovão, motor, porta, papel, passarinhos) ---------- */
trilha38=function(){if(!SOM)return;ac52();const go=b=>{try{parar38(true)}catch(e){}const A=AC,M=A.createGain(),vol=Math.max(.05,(typeof MUS_NIV==='number'?MUS_NIV:.8));M.gain.value=1.1*vol;M.connect(A.destination);const s=A.createBufferSource();s.buffer=b;s.connect(M);
  const atraso=Math.max(0,(performance.now()-T31.t0)/1000);s.start(A.currentTime+.02,Math.min(atraso,b.duration-1));TR38.master=M;TR38.ns=[s]};
  if(BUF52.intro)go(BUF52.intro);else carrega52('intro').then(b=>{if(T31&&T31.modo==='cine')go(b)}).catch(()=>{})};
/* pré-carrega a abertura e o banco de efeitos assim que der */
setTimeout(()=>{try{if(AC){carrega52('intro').catch(()=>{});prepara52()}}catch(e){}},500);
document.addEventListener('pointerdown',()=>{try{ac52();carrega52('intro').catch(()=>{})}catch(e){}},{once:true,capture:true});
/* ferramentas que ainda eram osciladores */
somFerr=function(tipo){if(!SOM||!AC)return;const k=tipo==='terra'?'enxada':tipo==='agua'?'agua':tipo==='corte'?'toc':tipo==='lanca'?'lanca':'quebra_outro';clip52(k,{vol:.5,var:.1})};
/* a cigarra de oscilador sai; no verão, de dia, uma cigarra de verdade canta de vez em quando */
{const _at=ambienteTempo;ambienteTempo=function(t){const r=_at.apply(this,arguments);try{if(AMB&&AMB.cg)AMB.cg.gain.value=0}catch(e){}return r}}
let CIG52=0;setInterval(()=>{try{if(!SOM||!AC||!BUS.ok||!S||MAP.interior||MAP.mina)return;const now=performance.now();if(S.est===1&&S.min>600&&S.min<1050&&!S.chuva&&now>CIG52){CIG52=now+14000+Math.random()*22000;clip52('cigarra',{vol:.12,pan:(Math.random()-.5)*1.4,bus:'amb',var:.05})}}catch(e){}},1000);
