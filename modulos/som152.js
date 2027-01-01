/* =============== 152: som refeito por inteiro ===============
   Todos os sons são gravações próprias (audio/v2), com variações sorteadas sem repetir a anterior, volume igualado pelo ouvido,
   lugar no espaço (esquerda/direita, longe/perto), eco na mina e uma mesa que segura os picos. Nada mais é "bip" feito na hora. */
const IND152=/*INDICE152*/{};
const BUF152={},TOC152={n:0,ult:{},ultV:{}},MESA152={ok:false};let ESCADA152=0,ESCT152=0,DIN152=null,UI152=0;
/* ---------- a mesa ---------- */
function mesa152(){if(MESA152.ok||!AC)return MESA152.ok;try{const A=AC,M=MESA152;window.__COMP30=1;/* só uma mesa */M.saida=A.createGain();M.saida.gain.value=.74;M.saida.__bus=true;M.saida.connect(A.destination);
    M.comp=A.createDynamicsCompressor();M.comp.threshold.value=-12;M.comp.knee.value=12;M.comp.ratio.value=3;M.comp.attack.value=.004;M.comp.release.value=.2;M.comp.connect(M.saida);
    if(!window.__EFX){window.__EFX=A.createGain();window.__EFX.gain.value=EFX_NIV}else try{window.__EFX.disconnect()}catch(e){}window.__EFX.connect(M.comp);
    M.fx=A.createGain();M.fx.connect(window.__EFX);M.amb=A.createGain();M.ambF=A.createBiquadFilter();M.ambF.type='lowpass';M.ambF.frequency.value=16000;M.ambF.Q.value=.3;M.amb.connect(M.ambF);M.ambF.connect(window.__EFX);
    M.duck=A.createGain();M.duck.connect(M.comp);
    /* eco de caverna: dois atrasos que se realimentam, bem mais leve que uma reverberação de verdade */
    M.eco=A.createGain();M.eco.gain.value=0;const f=A.createBiquadFilter();f.type='lowpass';f.frequency.value=2100;const d1=A.createDelay(.5),d2=A.createDelay(.5),g1=A.createGain(),g2=A.createGain();d1.delayTime.value=.113;d2.delayTime.value=.187;g1.gain.value=.42;g2.gain.value=.36;
    M.eco.connect(f);f.connect(d1);f.connect(d2);d1.connect(g1);g1.connect(d2);d2.connect(g2);g2.connect(d1);d1.connect(window.__EFX);d2.connect(window.__EFX);M.ok=true}catch(e){console.warn('mesa152',e)}return MESA152.ok}
{const _b=busInit;busInit=function(){const ja=BUS.ok;_b.apply(this,arguments);if(BUS.ok&&mesa152()&&!BUS.r152){BUS.r152=true;try{/* a música já vem com a sala gravada: a reverberação ao vivo só gastava o celular */BUS.seco.disconnect();BUS.filtro.disconnect(BUS.revG);BUS.rev.disconnect();BUS.seco.connect(MESA152.duck);BUS.amb.disconnect();BUS.amb.connect(MESA152.amb);BUS.filtro.frequency.value=18000}catch(e){}}}}
/* abaixa a música um instante para o som importante aparecer */
function abaixa152(q,s){if(!MESA152.ok)return;const g=MESA152.duck.gain,T=AC.currentTime;g.cancelScheduledValues(T);g.setTargetAtTime(q,T,.06);g.setTargetAtTime(1,T+s,.5)}
/* ---------- bancos ---------- */
const PEDI152={};function banco152(b){if(BUF152[b]||PEDI152[b])return;PEDI152[b]=1;carrega52('fx_'+b).then(x=>{BUF152[b]=x;delete BUF52['fx_'+b]}).catch(()=>{setTimeout(()=>{delete PEDI152[b]},4000)})}
prepara52=function(){if(!SOM)return;ac52();mesa152();banco152('base')};
setInterval(()=>{try{if(!AC||!SOM)return;if(!BUF152.base){banco152('base');return}if(!BUF152.mundo)banco152('mundo');else if(!BUF152.bicho)banco152('bicho');if(MAP&&MAP.mina)banco152('mina')}catch(e){}},1500);
/* ---------- tocar ---------- */
const PAUSA152={tap:40,voltar:40,abrir:70,fechar:70,aba:70,voz:34,hit_mole:50,cai_item:55,cai_pedra:55,moeda:55,corvo:900,latido:300,quebra_tombo:250,quebra_pedra:60,madeira:60,pena:90,agua_forte:160};
function toca152(nome,o){o=o||{};if(!SOM||!AC)return null;const E=IND152.fx[nome];if(!E||!mesa152())return null;const b=BUF152[E.b];if(!b){banco152(E.b);return null}
  const ag=performance.now(),gap=PAUSA152[nome]||28;if(!o.t&&ag-(TOC152.ult[nome]||-1e9)<gap)return null;let vol=(o.vol==null?1:o.vol),pan=o.pan||0,longe=0;
  if(o.x!=null){const dx=o.x-S.px,dy=o.y-S.py,d=Math.hypot(dx,dy)/TS,al=o.alc||13;if(d>al)return null;const k=1-d/al;vol*=k*k*.65+k*.35;pan=Math.max(-.8,Math.min(.8,dx/(TS*11)));longe=d/al}
  if(vol<.02||TOC152.n>20&&vol<.5)return null;TOC152.ult[nome]=ag;let i=Math.random()*E.v.length|0;if(E.v.length>1&&i===TOC152.ultV[nome])i=(i+1+(Math.random()*(E.v.length-1)|0))%E.v.length;TOC152.ultV[nome]=i;
  const[ini,dur,gan]=E.v[i],pula=o.pula||0;try{const A=AC,s=A.createBufferSource(),g=A.createGain();s.buffer=b;const va=o.var==null?.05:o.var;s.playbackRate.value=(o.rate||1)*(1+(Math.random()-.5)*va);g.gain.value=gan*vol*(1+(Math.random()-.5)*(va?.14:0));let no=s;
    if(longe>.25){const f=A.createBiquadFilter();f.type='lowpass';f.frequency.value=11000*Math.pow(1-longe*.8,2)+700;no.connect(f);no=f}no.connect(g);no=g;if(pan&&A.createStereoPanner){const p=A.createStereoPanner();p.pan.value=pan;g.connect(p);no=p}
    no.connect(o.amb?MESA152.amb:MESA152.fx);if(MAP&&MAP.mina&&!o.seco){MESA152.eco.gain.value=.30;no.connect(MESA152.eco)}
    TOC152.n++;s.onended=()=>{TOC152.n--;try{no.disconnect();g.disconnect()}catch(e){}};s.start(o.t||A.currentTime,ini+pula,Math.max(.03,dur-pula)+.01);return s}catch(e){return null}}
const la152=(nome,o)=>{if(SOM){ac52();prepara52()}return toca152(nome,o)};
/* quem ainda chama pelo nome antigo cai aqui */
const NOME152={quebra_madeira:'quebra_galho',voz:'voz'};clip52=function(nome,o){o=o||{};return toca152(NOME152[nome]||nome,{t:o.t,pan:o.pan,rate:o.rate,vol:1,amb:o.bus==='amb'})};
/* ---------- interface ---------- */
let CLIQ152={t:0,volta:false};document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button,.btn,[data-t]');CLIQ152.t=performance.now();CLIQ152.volta=!!b&&(/^\s*(✕|×|x|fechar|voltar|cancelar|agora não|não|sair|close|back|cancel|not now|no)\s*$/i.test(b.textContent||'')||b.classList.contains('no')||b.classList.contains('fecha'))},true);
const UI_=(n,v)=>{const ag=performance.now();if(ag-UI152<45&&n!=='abrir')return;UI152=ag;la152(n,{vol:v,var:.02,seco:1})};
sfx=function(k){if(!SOM)return;const ag=performance.now(),din=S?S.dinheiro:0;
  if(k==='tap'){UI_(ag-CLIQ152.t<60&&CLIQ152.volta?'voltar':'tap');return}
  if(k==='pop'){/* cada coisa seguida sobe um degrau da escala */ESCADA152=ag-ESCT152<1100?Math.min(7,ESCADA152+1):0;ESCT152=ag;la152('pega'+ESCADA152,{var:0});return}
  if(k==='moeda'){const d=DIN152==null?0:din-DIN152;DIN152=din;if(d>=150){la152('vende',{var:.02});return}if(d!==0){la152('moeda',{var:.02});return}ESCT152=ag;la152('pega4',{var:0});la152('tesouro',{vol:.45,var:0});return}
  if(k==='nivel'){la152('nivel',{var:0,seco:1});abaixa152(.4,1.9);return}
  if(k==='nivelx'){la152('conquista',{var:0,seco:1});abaixa152(.3,2.9);return}
  if(k==='abrir'){UI_('abrir');return}
  if(k==='hit'){la152(MAP&&MAP.mina?'hit_mole':'toc');return}la152(k)};
sfxNovo=function(k){sfx(k)};setInterval(()=>{if(S&&performance.now()-ESCT152>400)DIN152=S.dinheiro},400);
{const MUDA=new Set(['mTalk','mDiario','mSleep','mPesca29','mFish','mDay','mNome','mLanca29']);const _a=abrir;abrir=function(id){const e=$(id),f=e&&e.classList.contains('hide');const r=_a.apply(this,arguments);if(f&&!MUDA.has(id)&&S&&S.nomeFazenda)UI_('abrir',.8);return r};
  const _f=fechar;fechar=function(id){const e=$(id),a=e&&!e.classList.contains('hide');const r=_f.apply(this,arguments);if(a&&!MUDA.has(id)&&S&&S.nomeFazenda&&performance.now()-CLIQ152.t<400)setTimeout(()=>UI_('fechar',.7),20);return r}}
somMadeira=()=>{la152('madeira')};somPagina=()=>{UI_('aba')};
{const _al=album;album=function(k){const n=S&&S.album&&ALB[k]&&!S.album[k];const r=_al.apply(this,arguments);if(n)setTimeout(()=>la152('tesouro',{var:0}),350);return r}}
/* voz de cada morador: a mesma calimba macia, afinada pela idade e pelo jeito */
Object.assign(VOZ,{jaco:[205],iris:[430],jurema:[360],nonato:[215],marina:[410],rafael:[255],davi:[270],bia:[590],pedro:[540],cida:[380],inacio:[190],julia:[455],beto:[160],gael:[300],toninho:[235],helena:[400],zeca:[285],tete:[620],luzia:[370],ana:[475],rosa:[440],antonio:[190],lia:[470],bento:[150],tiao:[225],eu:[320]});
blip=function(id){const v=(VOZ[id]||[320])[0];la152('voz',{rate:Math.max(.62,Math.min(1.62,Math.pow(v/330,.75))),var:.03,seco:1})};
/* ---------- passos, ferramentas, terra ---------- */
let PE152=0;somPasso=function(tipo){PE152^=1;const k=S&&S.chuva&&!MAP.interior&&!MAP.mina&&(tipo==='terra'||tipo==='grama')&&PE152?'molhado':({grama:'grama',terra:'terra',pedra:'pedra',madeira:'madeira',areia:'areia',neve:'neve'})[tipo]||'terra';if(P.montado){toca152('clop',{vol:tipo==='grama'?.55:.8});return}toca152('passo_'+k,{vol:PE152?1:.82,rate:PE152?1:.96,var:.1})};
clop=function(v){toca152('clop',{vol:Math.min(1,(v==null?.5:v)*1.6)})};
somTrab=function(tipo,X,Y){toca152(tipo==='tin'?'martela':tipo,{x:X,y:Y,alc:11,vol:.8})};
somFerr=function(tipo){const it=S&&S.inv[S.sel],arma=P.swingItem&&ARMAS[P.swingItem];la152(tipo==='terra'?'enxada':tipo==='agua'?'agua':tipo==='madeira'?'toc':tipo==='pedra'?'tin':tipo==='lanca'?'lanca':arma?'vass':'foice',{vol:tipo==='corte'&&arma?1:.9,var:.08})};
somQuebra=function(t){/* a árvore tem som próprio, ligado ao tamanho */if(t==='tombo')return;la152(t==='mato'?'quebra_mato':t==='madeira'?'quebra_galho':t==='pedra'?'quebra_pedra':'quebra_outro')};
somAgua=function(forte){la152(forte?'agua_forte':'plop')};
{let gt=0;const _an=anim;anim=function(id){const r=_an.apply(this,arguments);if(id&&id!=='can'&&id!=='scythe'&&!ARMAS[id]&&performance.now()-gt>120){gt=performance.now();toca152('vass',{vol:.7,rate:id==='pick'||id==='axe'?.86:.95})}return r}}
somCons44=function(tipo){la152(tipo==='beber'?'beber':tipo==='usar'?'usar':'comer')};somReel29=function(t){la152('reel',{rate:.85+Math.min(100,t||0)/220,var:.03})};somCansado=function(){la152('cansado')};
{const _p=puxar;puxar=function(){const f=P.fish,b=f&&f.st==='bite';const r=_p.apply(this,arguments);if(b)la152('fisga');return r}}
{let n0=0;setInterval(()=>{const f=P.fish;if(f&&f.nib&&f.nib!==n0&&f.st==='wait'){n0=f.nib;toca152('plop',{vol:.45,rate:1.3})}if(f&&f.st==='bite'&&!f.s152){f.s152=1;toca152('plop',{vol:1});toca152('ideia',{vol:.7})}},60)}
/* ---------- colher, plantar, derrubar ---------- */
const RAIZ152=/^(cenoura|batata|mandioca|alho|cebola|beterraba|rabanete|inhame|amendoim|gengibre)/;let RAIZ_=false;
{const _c=colher;colher=function(i){const cr=MAP.crops[i];RAIZ_=!!(cr&&RAIZ152.test(cr.tipo));return _c.apply(this,arguments)}}
som131=function(tipo,vol){const m={arranca:RAIZ_?'colhe_raiz':'colhe',plantar:'plantar',adubo:'adubo',range:'range',vento:'rajada'}[tipo];if(tipo==='porta'){la152('porta_abre');setTimeout(()=>toca152('porta_fecha',{vol:.7}),520);return}if(m)la152(m,{vol:vol||1})};
som132=function(tipo){la152(tipo==='arma'?'arma':tipo)};
/* ---------- bichos ---------- */
const perto152=(l,k)=>{try{const o=l();if(o)return{x:o.x,y:o.y,alc:k||16}}catch(e){}return{}};
mugido=()=>{la152('mugido')};relincho=()=>{la152('relincho',CAV&&MAP===S?perto152(()=>CAV):{})};cacarejo=()=>{la152('cacarejo')};ronco=()=>{la152('ronco')};berro=()=>{la152('berro')};bee=()=>{la152('bee')};ronrono=()=>{la152('ronrono')};
latido=()=>{la152('latido',MAP===VILA?perto152(()=>BICHOS[0]):{})};
voz130=function(tipo){const k={vaca:'mugido',cabra:'berro',ovelha:'bee',porco:'ronco',cao:'latido',gato:'miau',galinha:'cacarejo'}[tipo];if(k)la152(k,{vol:.9});setTimeout(()=>toca152('beijo_bicho',{var:0}),160)};
coaxa=function(t,pan,v){toca152('coaxa',{t,pan,vol:.8,amb:1})};canto=function(){return 1};
/* ---------- sinos, tempo, balão ---------- */
somSino=()=>{la152('sino',{var:0});abaixa152(.55,3.5)};badalada=function(t,v){toca152('badalada',{t,vol:MAP===VILA?1:.35,var:0,amb:1})};somApito22=()=>{la152('apito',{var:0})};
trovao=function(forte){la152(forte?'trovao_forte':'trovao',{vol:MAP.interior?.55:1,amb:1,var:.1})};
buzina148=()=>{la152('buzina',{var:0});abaixa152(.5,1.8)};ruido148=function(d,f){la152(f<300?'pouso':'macarico',{vol:f<300?1:.8})};
ventoSom=function(){};festaSom=function(){};
somEsp=function(tipo,m){la152('esp_'+tipo,m?{x:m.x,y:m.y,alc:13}:{vol:1,var:.08})};
/* ---------- combate e corpo ---------- */
{const _m=machucar;machucar=function(){const h=S.hp44,e=S.energia;const r=_m.apply(this,arguments);if(S.hp44!==h||S.energia!==e)la152('dano');return r}}
{const _f=ferir;ferir=function(m){const h=m&&m.hp;const r=_f.apply(this,arguments);if(m&&m.hp<h){if(m.hp<=0)la152(m.tipo===8?'quebra_pedra':m.tipo===6||m.tipo===7?'esp_some':'gosma_morre',{x:m.x,y:m.y,alc:15});else la152(m.tipo===8?'tin':'hit_mole',{x:m.x,y:m.y,alc:15})}return r}}
{let d0=null;setInterval(()=>{if(P.dash&&P.dash!==d0)toca152('esquiva');d0=P.dash},40)}
desmaiar=(_d=>function(){const j=P.desmaio;const r=_d.apply(this,arguments);if(!j&&P.desmaio){la152('desmaia',{var:0});abaixa152(.25,2.5)}return r})(desmaiar);
{const _fd=fimDoDia;fimDoDia=function(d){const a=diaAbs();if(!d){la152('dorme',{var:0});abaixa152(.15,4)}const r=_fd.apply(this,arguments);return r}}
{let dd=null;setInterval(()=>{try{if(!S||!S.nomeFazenda)return;const a=diaAbs();if(dd!==null&&a!==dd&&document.querySelector('.modal:not(.hide)'))return;if(dd!==null&&a!==dd){la152('dia',{var:0});abaixa152(.3,3)}dd=a}catch(e){}},500)}
/* ---------- corvos: chegam grasnando e fogem batendo asa ---------- */
setInterval(()=>{try{if(MAP!==S)return;for(const c of CORVOS49){if(c.e!==c.s152){if(c.e==='voa')toca152('corvo',{x:c.x,y:c.y,alc:26});else if(c.e==='foge'){toca152('asas',{x:c.x,y:c.y,alc:18});toca152('corvo',{x:c.x,y:c.y,alc:22,rate:1.08,vol:.8})}c.s152=c.e}else if(c.e==='come'&&Math.random()<.02)toca152('corvo',{x:c.x,y:c.y,alc:16,vol:.6})}}catch(e){}},220);
/* máquina que recebe material e regador que enche no lago */
{const _u=usarMaquina;usarMaquina=function(i){const a=maq(i),p=a&&a.pronto;const r=_u.apply(this,arguments);const b=maq(i);if(b&&b.pronto!==p&&b.out)la152('maquina');return r}}
{let ag=null;setInterval(()=>{if(!S)return;if(ag!==null&&S.agua>ag+2&&!MAP.interior)la152('enche');ag=S.agua},120)}
/* ---------- fogos ---------- */
{let n0=-1;const _dc=desenharColeta;desenharColeta=function(now,list){const r=_dc.apply(this,arguments);try{if(MAP===VILA&&(now<FOGOS145||(S.flags.festa145&&sabado145()))){const n=Math.floor(now/1700);if(n!==n0){n0=n;toca152('fogos',{pan:Math.sin(n*7)*.6,vol:.6+Math.random()*.35,pula:.34,amb:1,var:.16})}}}catch(e){}return r}}
/* ---------- ambiente contínuo: cada lugar respira ---------- */
const LAC152={};let AMBT152=0;function laco152(k,alvo){let L=LAC152[k];const T=AC.currentTime;if(!L){if(alvo<=0)return;L=LAC152[k]={g:null,v:0,zero:0}}
  if(alvo>0&&!L.g){const b=BUF52['amb_'+k];if(!b){if(!L.ped){L.ped=1;carrega52('amb_'+k).then(()=>{L.ped=0}).catch(()=>{setTimeout(()=>{L.ped=0},5000)})}return}
    L.g=AC.createGain();L.g.gain.value=0;L.s=AC.createBufferSource();L.s.buffer=b;L.s.loop=true;L.s.loopStart=1;L.s.loopEnd=19;L.s.connect(L.g);L.g.connect(MESA152.amb);L.s.start(T,1+Math.random()*17)}
  if(!L.g)return;if(Math.abs(alvo-L.v)>.004||alvo===0&&L.v){L.v=alvo;L.g.gain.setTargetAtTime(alvo*IND152.amb[k],T,alvo>0?1.1:.7)}
  if(alvo<=0){if(!L.zero)L.zero=T;else if(T-L.zero>9){try{L.s.stop();L.s.disconnect();L.g.disconnect()}catch(e){}delete LAC152[k];AMB189.push(k);while(AMB189.length>3){const q=AMB189.shift();if(!LAC152[q]&&!AMB189.includes(q))delete BUF52['amb_'+q]}}}else L.zero=0}
const AMB189=[];
const PRX152={ave:0,grilo:0,sapo:0,coruja:0,cig:0,abelha:0,gota:0,asa:0};
ambienteTempo=function(){};
ambienteTick=function(){if(!BUS.ok||!mesa152()||!S||!MAP)return;const T=AC.currentTime,on=SOM&&!document.hidden,cine=typeof T31!=='undefined'&&T31&&T31.modo;BUS.amb.gain.setTargetAtTime(on?1:0,T,.3);
  const fora=!MAP.interior&&!MAP.mina,t=typeof tempo==='function'?tempo():'',chove=S.chuva||t==='chuva'||t==='tempestade',noite=S.min>=1140||S.min<330,manha=S.min>=330&&S.min<600,inv=S.est===3,a={};
  MESA152.ambF.frequency.setTargetAtTime(MAP.interior?750:16000,T,.25);MESA152.eco.gain.setTargetAtTime(MAP.mina?.30:0,T,.3);
  const da=fora&&!cine?pertoDeAgua():99,mata=MAP===MATA,serra=MAP===SERRA||MAP===ALTO||MAP===TRILHA,brejo=MAP===BREJO;
  if(on&&!cine){if(!MAP.mina){if(t==='tempestade')a.temporal=1;else if(chove)a.chuva=1;if(t==='vendaval'||t==='nevasca')a.vento=1;else if(serra)a.vento=.45;else if(inv&&fora)a.vento=.28}
    if(MAP.mina)a.mina=1;
    if(fora){if(da<11){const k=Math.pow(1-da/11,1.3);if(MAP===LIT)a.mar=.35+.65*k;else a.rio=k}else if(MAP===LIT)a.mar=.35;
      if(!chove){if(noite&&!inv)a.noite=mata||brejo?1.25:1;else if(!noite)a.dia=mata?1.5:inv?.5:1}}
    if(MAP.interior&&MAP.id==='minha'&&S.casa&&S.casa.fogo===S.dia)a.fogo=1;
    try{const f=fora&&MAP===VILA&&festaAgora();if(f&&f.id==='fogueira'){const d=Math.hypot(S.px/TS-FOGO[0],S.py/TS-FOGO[1]);if(d<10)a.fogo=1.2*(1-d/10)}}catch(e){}}
  for(const k of Object.keys(IND152.amb))laco152(k,a[k]||0);
  if(!on||cine||!fora||paused()&&!CENA)return;const sort=l=>l[Math.random()*l.length|0],pan=()=>(Math.random()-.5)*1.5,perto=()=>.35+Math.random()*.65;
  if(!chove&&!noite&&S.min<1080&&!inv&&T>PRX152.ave){toca152(sort(MAP===LIT?['pio','bemtevi']:serra?['maritaca','sabia','pio','bemtevi']:mata?['sabia','sabia','rolinha','pio','bemtevi']:manha?['bemtevi','sabia','sabia','rolinha','pio']:['bemtevi','rolinha','pio']),{pan:pan(),vol:perto()*(manha?1:.75),amb:1,var:.07});PRX152.ave=T+(manha?3+Math.random()*6:8+Math.random()*15)/(mata?1.7:1)}
  if(noite&&!chove&&!inv){if(T>PRX152.grilo){toca152('grilo',{pan:pan(),vol:perto(),amb:1,var:.03});PRX152.grilo=T+3+Math.random()*8}
    if(!(MAP===VILA)&&T>PRX152.coruja){if(PRX152.coruja)toca152('coruja',{pan:pan(),vol:perto(),amb:1,var:.05});PRX152.coruja=T+25+Math.random()*45}}
  if((noite||S.min>=1080||brejo)&&!inv&&da<10&&T>PRX152.sapo){toca152('coaxa',{pan:pan(),vol:(1-da/12)*perto(),amb:1,var:.16});PRX152.sapo=T+(brejo?1.2:2.4)+Math.random()*4.5}
  if(S.est===1&&!chove&&S.min>600&&S.min<1050&&T>PRX152.cig){if(PRX152.cig)toca152('cigarra',{pan:pan(),vol:perto(),amb:1});PRX152.cig=T+12+Math.random()*22}
  if(MAP===S&&!noite&&!chove&&!inv&&T>PRX152.abelha){PRX152.abelha=T+3+Math.random()*5;const[px,py]=ptile();for(let y=py-4;y<=py+4;y++)for(let x=px-5;x<=px+5;x++)if(x>=0&&y>=0&&x<MW&&y<MH&&MAP.o[idx(x,y)]==='Y'){toca152('abelha',{x:x*TS+8,y:y*TS+8,alc:7});y=1e9;break}}
  const h=Math.floor(S.min/60),bate=(h===6||h===12||h===18)&&S.min%60<6;if(bate&&SINO_ULT!==diaAbs()*100+h&&(MAP===VILA||MAP===S)){SINO_ULT=diaAbs()*100+h;for(let k=0;k<3;k++)toca152('badalada',{t:T+.1+k*2.3,vol:MAP===VILA?1:.32,var:0,amb:1})}};
/* ---------- música: arquivos novos, memória sob controle e abertura sempre no tempo da cena ---------- */
{const USO=[];const _cp=comporPeca;comporPeca=function(){const r=_cp.apply(this,arguments);const n=MUS52.nome;if(n){const i=USO.indexOf(n);if(i>=0)USO.splice(i,1);USO.push(n);/* cada música aberta ocupa ~25 MB: guarda só as 2 últimas */for(const k of Object.keys(BUF52))if(k!=='intro'&&!k.startsWith('amb_')&&!k.startsWith('fx_')&&!USO.slice(-2).includes(k)&&USO.includes(k)){delete BUF52[k];delete CARR52[k]}}return r}}
{const _c=carrega52;carrega52=function(n){return _c.apply(this,arguments).then(b=>{delete CARR52[n];return b})}}
{const _mt=musicaTick;musicaTick=function(){const r=_mt.apply(this,arguments);try{if(BUS.ok&&MAP)BUS.filtro.frequency.setTargetAtTime(MAP.interior&&MUSE.est&&MUSE.est!=='casa'&&!String(MUSE.est).startsWith('radio')?1400:18000,AC.currentTime,.4);if(BUF52.intro&&T31.modo!=='cine'&&S&&S.nomeFazenda){delete BUF52.intro;delete CARR52.intro}}catch(e){}return r}}
trilha38=function(){if(!SOM)return;ac52();mesa152();const go=()=>{const b=BUF52.intro;if(!b)return;const A=AC,T=A.currentTime,M=A.createGain(),vol=Math.max(.05,(typeof MUS_NIV==='number'?MUS_NIV:.8));if(TR38.master){const v=TR38.master,ns=TR38.ns;v.gain.setTargetAtTime(0,T,.12);setTimeout(()=>{for(const o of ns)try{o.stop()}catch(e){}},900)}
    M.gain.value=0;M.gain.setTargetAtTime(1.05*vol,T,.10);M.connect(MESA152.ok?MESA152.comp:A.destination);const at=Math.max(0,(performance.now()-T31.t0)/1000);let s;if(b.fluxo)s=FLU189.toca(b,M,T+.06,Math.min(at+.06,b.duration-1));else{s=A.createBufferSource();s.buffer=b;s.connect(M);s.start(T,Math.min(at,b.duration-1))}TR38.master=M;TR38.ns=[s];TR38.t152=T31.t0;TR38.ate=T+b.duration-at};
  if(BUF52.intro)go();else carrega52('intro').then(()=>{if(T31&&T31.modo==='cine')go()}).catch(()=>{});
  /* quem toca para avançar a cena leva a trilha junto */if(!TR38.iv152)TR38.iv152=setInterval(()=>{try{if(T31.modo!=='cine'){clearInterval(TR38.iv152);TR38.iv152=0;return}if(TR38.master&&Math.abs(T31.t0-TR38.t152)>300)go()}catch(e){}},90)};
/* celular guardado no bolso: som e bateria descansam */
document.addEventListener('visibilitychange',()=>{try{if(!AC)return;if(document.hidden)AC.suspend();else AC.resume()}catch(e){}});
window.__s152={toca:toca152,MESA:MESA152,LAC:LAC152,BUF:BUF152,IND:IND152};
