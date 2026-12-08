/* ================= caminhos42: o mundo ganha voltas — duas regiões grandes que fecham o mapa em anel =================
   TRILHA DOS TROPEIROS (60x40): sai pelo norte do sítio e sobe em três patamares até o Alto da Serra. Ponte caída pra refazer,
   araucária tombada na escada de pedra, o pouso onde os tropeiros dormiam, o mirante e o cemitério deles — com uma cova vazia.
   BREJO DO SABIÁ (60x44): o rio que sai da Mata vira várzea e deságua na praia. Passarela quebrada, juncais que escondem
   uma trilha, a palafita abandonada da benzedeira Dona Sabiá, garças, capivaras e vaga-lumes.
   Antes: sítio→vila era o centro de tudo, um mapa em árvore. Agora dá pra dar a volta: sítio→trilha→alto→serra→vila e mata→brejo→praia. */
const TRW=60,TRH=40,BRW=60,BRH=44;
function linha42(g,pts,lg,ch){for(let k=0;k<pts.length-1;k++){const[a,b]=pts[k],[c,d]=pts[k+1],n=Math.max(Math.abs(c-a),Math.abs(d-b))*2;
  for(let t=0;t<=n;t++){const x=Math.round(a+(c-a)*t/n),y=Math.round(b+(d-b)*t/n);for(let i=0;i<lg;i++)for(let j=0;j<lg;j++){const q=idx(x+i,y+j);if(g[q]!=='z'&&g[q]!=='s'&&g[q]!=='w')g[q]=ch||'p'}}}}
function mato42(M,W,H,r,livre,dens){const{g,o,hp}=M;for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const i=idx(x,y);if(x>=W||y>=H){o[i]='F';continue}
  if(x<2||x>=W-2||y<2||y>=H-2){if(!livre(x,y))o[i]='F';continue}if(g[i]!=='g')continue;
  let perto=false;for(let dy=-1;dy<=1&&!perto;dy++)for(let dx=-1;dx<=1;dx++){const c=g[idx(x+dx,y+dy)];if(c==='p'||c==='w'||c==='n'||c==='s'||c==='z'){perto=true;break}}if(perto||livre(x,y,true))continue;
  const borda=Math.min(x,y,W-1-x,H-1-y),bosque=nz(x*2.7+11,y*2.7+(W===BRW?40:0))>.64,d=(borda<4?.36:bosque?.24:.02)*dens,v=r();
  if(v<d){o[i]='T';hp[i]=6}else if(v<d+.05){o[i]='R';hp[i]=2}else if(v<d+.065&&W===TRW){o[i]='O';hp[i]=10}else if(v<d+.17)o[i]='W';else if(v<d+.19)o[i]=r()<.5?'B':'P'}}
/* ---------- a Trilha ---------- */
const TR42={ponte:[[28,21],[29,21],[30,21]],tronco:[12,14],pouso:[22,33],mirante:[53,18],cruzes:[[23,5],[26,5],[29,5],[23,8],[26,8],[29,8],[32,6]]};
function gerarTrilha(){const W=TRW,H=TRH,g=Array(MW*MH).fill('g'),o=Array(MW*MH).fill(''),hp={},r=rng(42042);
  for(const[base,sx]of[[27,44],[14,12]]){let ant=null;for(let x=0;x<W;x++){const y=Math.abs(x-sx)<3?base:base+Math.round(Math.sin(x*.17+base)*1.2);g[idx(x,y)]='z';if(ant!==null&&ant!==y)for(let yy=Math.min(ant,y);yy<=Math.max(ant,y);yy++)g[idx(x,yy)]='z';ant=y}}g[idx(44,27)]='s';g[idx(12,14)]='s';
  for(let y=15;y<27;y++){const xx=y<19||y>23?28+Math.round(Math.sin(y*.7)*.6):28;for(let k=0;k<3;k++)g[idx(xx+k,y)]='w'}
  linha42(g,[[6,H-1],[7,34],[14,31],[30,31],[44,29],[44,28]],2);linha42(g,[[44,26],[40,22],[31,21]],2);linha42(g,[[27,21],[20,20],[13,17],[12,15]],2);
  linha42(g,[[12,13],[12,10],[20,9],[34,10],[46,9],[54,6],[W-1,6]],2);linha42(g,[[44,24],[50,20],[53,18]],1);linha42(g,[[20,9],[22,7]],1);
  for(const[x,y]of TR42.ponte)g[idx(x,y)]='w';
  const M={g,o,hp,crops:{},wet:{},W,H,serra:true,trilha:true,build:[],lamps:[],bichos:null,quedas:[]};
  const livre=(x,y,int)=>{if(int){if(x>=20&&x<=34&&y>=3&&y<=10)return true;if(Math.abs(x-TR42.pouso[0])<3&&Math.abs(y-TR42.pouso[1])<3)return true;if(Math.abs(x-53)<3&&Math.abs(y-18)<2)return true;return false}
    return(y>=H-2&&(x===6||x===7))||(x>=W-2&&(y===6||y===7))};
  mato42(M,W,H,r,livre,1);o[idx(12,14)]='Ɣ';o[idx(11,15)]='Ɣ';o[idx(13,15)]='Ɣ';return M}
const TRILHA=gerarTrilha();
/* ---------- o Brejo ---------- */
const BR42={gaps:[[[36,22],[37,22]],[[42,22],[43,22]],[[49,22],[50,22]]],palafita:[47,33],bau:[49,35],junco:[[38,28],[39,28],[39,29],[40,29],[40,30],[41,30],[41,31],[42,31],[43,31],[43,32]]};
function gerarBrejo(){const W=BRW,H=BRH,g=Array(MW*MH).fill('g'),o=Array(MW*MH).fill(''),hp={},r=rng(42777);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const v=nz(x*1.6+3,y*1.6+9)+((x-38)/22)**2*-.35+((y-25)/12)**2*-.3;if(v>.5&&x>8&&x<W-3&&y>8&&y<H-3)g[idx(x,y)]='w'}
  linha42(g,[[20,0],[21,8],[26,14],[34,18],[46,26],[54,30],[W-1,33]],3,'w');
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=idx(x,y);if(g[i]==='w'&&((x-47)**2/16+(y-34)**2/9)<1)g[i]='g'}
  linha42(g,[[25,0],[26,6],[30,12]],2);linha42(g,[[30,12],[31,17],[31,21]],2);
  for(let x=31;x<W;x++){g[idx(x,22)]='n';g[idx(x,23)]='n'}linha42(g,[[W-3,22],[W-1,22]],2);
  for(const gp of BR42.gaps)for(const[x,y]of gp){g[idx(x,y)]='w';g[idx(x,y+1)]='w'}
  for(const[x,y]of BR42.junco){g[idx(x,y)]='g'}g[idx(37,27)]='g';g[idx(38,27)]='g';g[idx(37,26)]='g';g[idx(37,25)]='g';g[idx(37,24)]='g';
  const M={g,o,hp,crops:{},wet:{},W,H,brejo:true,build:[],lamps:[],bichos:null,quedas:[]};
  const livre=(x,y,int)=>{if(int){if(Math.abs(x-47)<5&&Math.abs(y-34)<3)return true;return BR42.junco.some(([a,b])=>a===x&&b===y)||(x===37&&y>=24&&y<=27)||(x===38&&y===27)}
    return(y<2&&(x===25||x===26))||(x>=W-2&&(y===22||y===23))};
  mato42(M,W,H,r,livre,.8);for(const[x,y]of BR42.junco)o[idx(x,y)]='W';for(const[x,y]of[[37,24],[37,25],[37,26],[37,27],[38,27]])o[idx(x,y)]='W';
  for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++){const i=idx(x,y);if(g[i]==='g'&&!o[i]&&r()<.08){let w=0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]])if(g[idx(x+dx,y+dy)]==='w')w++;if(w)o[i]='W'}}
  o[idx(47,33)]='Ɣ';o[idx(48,33)]='Ɣ';o[idx(46,33)]='Ɣ';return M}
const BREJO=gerarBrejo();
function E42(){S.e42=S.e42||{ponte:0,tronco:0,th:12,gaps:[0,0,0],cruz:{},pouso:-1,mir:0,bau:-1,diario:0,col:{},trV:0,brV:0};return S.e42}
/* aplica no mapa o que já foi conquistado (ponte refeita, tronco cortado, passarela) */
function sincroniza42(){const E=E42();
  if(E.ponte)for(const[x,y]of TR42.ponte)TRILHA.g[idx(x,y)]='n';
  if(E.tronco)for(const[x,y]of[[12,14],[11,15],[13,15]])TRILHA.o[idx(x,y)]='';
  BR42.gaps.forEach((gp,k)=>{if(E.gaps[k])for(const[x,y]of gp){BREJO.g[idx(x,y)]='n';BREJO.g[idx(x,y+1)]='n'}});
  /* as portas nos mapas antigos */
  const abre=(M,pts,ch)=>{for(const[x,y]of pts){const i=idx(x,y);if(M.o[i]&&M.o[i]!=='')M.o[i]='';if(M.g[i]!=='p'&&ch)M.g[i]='p'}};
  try{abre(S,[[33,0],[34,0],[33,1],[34,1],[33,2],[34,2]],1)}catch(e){}
  try{const P=[];for(let y=34;y<40;y++)for(let x=24;x<=26;x++)P.push([x,y]);abre(MATA,P,1)}catch(e){}
  try{const P=[];for(let y=19;y<=22;y++)for(let x=0;x<=3;x++)P.push([x,y]);abre(LIT,P,1)}catch(e){}
  try{const P=[];for(let y=10;y<=12;y++)for(let x=0;x<=4;x++)P.push([x,y]);abre(ALTO,P,1)}catch(e){}}
/* ---------- viagem ---------- */
let VIA42=0;
function vai42(M,mapa,tx,ty,dir,txt){const f=$('fade');f.classList.add('show');VIA42=performance.now()+1800;
  setTimeout(()=>{MAP=M;S.mapa=mapa;S.px=tx*TS+8;S.py=ty*TS+12;S.dir=dir;P.target=null;snapCam=true;sincroniza42();hud();
    const E=E42();if(M===TRILHA&&!E.trV){E.trV=1;anotar('Achei a Trilha dos Tropeiros, que sobe do sítio pro Alto.');setTimeout(()=>recado('A Trilha dos Tropeiros. Pedra polida por cem anos de casco de mula, subindo a serra em patamares. Lá no alto, um caminho que ninguém usa mais.',1),700)}
    else if(M===BREJO&&!E.brV){E.brV=1;anotar('Achei o Brejo do Sabiá, onde o rio da Mata vira várzea antes da praia.');setTimeout(()=>recado('O Brejo do Sabiá. O rio se espalha, devagar, entre taboas e aguapés. Uma passarela de tábua atravessa a várzea, e lá no fundo, sobre estacas, uma casinha torta.',1),700)}
    else if(txt)setTimeout(()=>recado(txt),500);
    salvar();setTimeout(()=>f.classList.remove('show'),120)},280)}
let ROT42=0;
{const _u=update;update=function(dt){_u.apply(this,arguments);try{const now=performance.now();
  if(!ROT42){ROT42=1;sincroniza42();if(S.mapa==='trilha'&&MAP!==TRILHA){MAP=TRILHA;snapCam=true}if(S.mapa==='brejo'&&MAP!==BREJO){MAP=BREJO;snapCam=true}}
  if(now<VIA42||busy>0)return;const tx=Math.floor(S.px/TS),ty=Math.floor(S.py/TS);
  if(MAP===S&&S.py<1.4*TS&&tx>=32&&tx<=35)vai42(TRILHA,'trilha',6,TRH-3,'up');
  else if(MAP===TRILHA&&S.py>(TRH-1.3)*TS)vai42(S,'fazenda',33,3,'down','De volta ao sítio, pelo portão do norte.');
  else if(MAP===TRILHA&&S.px>(TRW-1.3)*TS)vai42(ALTO,'alto',3,11,'right','Alto da Serra, pela trilha velha.');
  else if(MAP===ALTO&&S.px<1.4*TS&&ty>=9&&ty<=13)vai42(TRILHA,'trilha',TRW-3,6,'left');
  else if(MAP===MATA&&S.py>38.6*TS&&tx>=24&&tx<=26)vai42(BREJO,'brejo',25,2,'down');
  else if(MAP===BREJO&&S.py<1.3*TS)vai42(MATA,'mata',25,36,'up','A Mata.');
  else if(MAP===BREJO&&S.px>(BRW-1.3)*TS)vai42(LIT,'litoral',3,20,'right','Rio e Praia.');
  else if(MAP===LIT&&S.px<1.4*TS&&ty>=18&&ty<=23)vai42(BREJO,'brejo',BRW-3,22,'left')}catch(e){avisoFalha&&avisoFalha('caminhos: '+e.message)}}}
/* ---------- colheitas do dia ---------- */
const TRCOL=[['macela','erva_mate','cambuci','pinhao'],['amora','erva_mate','araca','macela'],['pinhao','cogumelo','erva_mate','pinhao'],['pinhao','erva_mate','macela','cogumelo']];
const BRCOL=[['caramujo','cogumelo','amora','macela'],['caramujo','araca','amora','cogumelo'],['cogumelo','caramujo','araca','cogumelo'],['caramujo','cogumelo','macela','caramujo']];
let COL42={};
function col42(M){const k=M===TRILHA?'t':'b',d=diaAbs();if(COL42[k]&&COL42[k].d===d)return COL42[k].l;const E=E42(),r=rng(d*577+(k==='t'?3:9)),L=[],W=M.W,H=M.H,tab=(k==='t'?TRCOL:BRCOL)[S.est];let t=0;
  while(L.length<11&&t++<600){const x=3+(r()*(W-6)|0),y=3+(r()*(H-6)|0),i=idx(x,y);if(M.g[i]!=='g'||M.o[i])continue;const id=tab[(r()*4)|0];if(!ITEMS[id])continue;L.push({x,y,id,k:L.length})}
  const fe=(E.col[k+d]||[]);for(const c of L)c.ok=fe.includes(c.k);COL42[k]={d,l:L};return L}
/* ---------- textos ---------- */
const CRUZ42=['Zé Bento, tropeiro. Caiu da ribanceira com a mula e a carga de sal. 1851.','Anastácio. Morreu de febre no pouso. Ninguém sabia o sobrenome dele. 1856.',
  'Mula Estrela. Carregou mais que muito homem. 1859.','Sem nome. Achado na neblina, de botas novas e bolso vazio. 1860.','Maria das Tropas, cozinheira do comboio. O melhor feijão tropeiro da serra. 1862.',
  'Padre Gaudêncio, que rezava pelos que subiam. 1864.','(Uma cova aberta, sem ninguém. Na cruz, entalhado: "Reservada pra Joaquim Bastos". Do lado, flores do campo. Frescas.)'];
/* ---------- intenção e ação ---------- */
const perto42=(tx,ty,[x,y],r)=>Math.abs(tx-x)<=(r||0)&&Math.abs(ty-y)<=(r||0);
{const _in=intencao;intencao=function(tx,ty){try{if(MAP===TRILHA||MAP===BREJO){const E=E42();
    if(col42(MAP).some(c=>!c.ok&&c.x===tx&&c.y===ty))return{v:'Pegar',p:11};
    if(MAP===TRILHA){if(!E.ponte&&ty===21&&tx>=27&&tx<=31)return{v:'Ponte',p:11};
      if(!E.tronco&&[[12,14],[11,15],[13,15]].some(([x,y])=>x===tx&&y===ty))return{v:'Cortar',t:'axe',p:11};
      if(perto42(tx,ty,TR42.pouso,1))return{v:'Descansar',p:10};if(perto42(tx,ty,TR42.mirante,1))return{v:'Olhar',p:10};
      if(TR42.cruzes.some(c=>c[0]===tx&&c[1]===ty))return{v:'Ler',p:10}}
    else{const gk=BR42.gaps.findIndex(gp=>!E.gaps[BR42.gaps.indexOf(gp)]&&gp.some(([x,y])=>x===tx&&(y===ty||y+1===ty)));if(gk>=0)return{v:'Consertar',p:11};
      if([[46,33],[47,33],[48,33]].some(([x,y])=>x===tx&&y===ty))return{v:'Entrar',p:11};if(tx===BR42.bau[0]&&ty===BR42.bau[1])return{v:'Abrir',p:11}}}}catch(e){}return _in.apply(this,arguments)}}
{const _ua=usarAgora;usarAgora=function(tx,ty){try{if(busy<=0&&(MAP===TRILHA||MAP===BREJO)&&acao42(tx,ty))return}catch(e){avisoFalha&&avisoFalha('caminhos: '+e.message)}return _ua.apply(this,arguments)}}
function acao42(tx,ty){const E=E42(),it=intencao(tx,ty);
  const c=col42(MAP).find(c=>!c.ok&&c.x===tx&&c.y===ty);
  if(c){if(!addItem(c.id,1)){toast('Mochila cheia!');return true}const k=(MAP===TRILHA?'t':'b')+diaAbs();(E.col[k]=E.col[k]||[]).push(c.k);for(const q in E.col)if(+q.slice(1)<diaAbs()-2)delete E.col[q];c.ok=true;bar();sfx('pop');xp('coleta',3);
    burst(tx*TS+8,ty*TS+8,8,['#f0e0a0','#a8d070'],{sp:.08,up:.06});label('+1 '+ITEMS[c.id].nome);salvar();return true}
  if(!it)return false;
  if(MAP===TRILHA){
    if(it.v==='Ponte'){const pr=[['madeira',20],['fibra',10]],falta=pr.filter(([k,q])=>contar(k)<q);
      if(falta.length){toast('A Ponte dos Tropeiros caiu. Pra refazer: '+pr.map(([k,q])=>`${q} ${ITEMS[k].nome.toLowerCase()} (${Math.min(contar(k),q)})`).join(' e ')+'.');return true}
      if(!confirm('Refazer a Ponte dos Tropeiros? Gasta 20 madeiras e 10 fibras.'))return true;for(const[k,q]of pr)tirar(k,q);E.ponte=1;sincroniza42();bar();sfx('nivel');vib([30,30,60]);
      burst(29*TS+8,21*TS+8,24,['#c8925a','#fff6b0'],{sp:.12,up:.08,life:800});xp('coleta',40);anotar('Refiz a Ponte dos Tropeiros na trilha.');recado('Ponte de pé. Do outro lado, a trilha some no mato e sobe pra uma escada de pedra. Tem alguma coisa grande atravessada nela.',1);salvar();return true}
    if(it.v==='Cortar'&&!E.tronco){const s=S.inv[S.sel];if(!s||s.id!=='axe'){toast('Uma araucária centenária caiu atravessada na escada de pedra. Só com o machado.');return true}
      if(!gastar(4))return true;anim('axe');shakes[idx(tx,ty)]=performance.now();sfx('hit');const dano=1+(S.tools.axe||0);E.th-=dano;burst(tx*TS+8,ty*TS+6,8,['#8a5a2a','#c8925a'],{sp:.12});
      if(E.th<=0){E.tronco=1;sincroniza42();addItem('madeira',15);bar();sfx('nivel');xp('coleta',40);anotar('Cortei a araucária que fechava a escada da trilha.');recado('O tronco cede e rola ribanceira abaixo. A escada de pedra está livre. Lá em cima, cruzes de madeira no meio do capim.',1)}
      else if(E.th<=6&&(S.tools.axe||0)<1&&E.th>5)toast('Esse machado mal arranha. Um machado melhor rende mais.');hud();salvar();return true}
    if(it.v==='Descansar'){const d=diaAbs();if(E.pouso===d){toast('As brasas do pouso ainda estão mornas. Amanhã dá pra descansar de novo.');return true}
      E.pouso=d;S.energia=Math.min(energiaMax(),S.energia+35);hud();sfx('pop');const noite=S.min>=1080||S.min<360;
      recado(noite?'Você senta na pedra do pouso e acende o fogo onde os tropeiros acendiam. As estrelas descem até quase encostar na serra. A energia volta.':'Você senta na pedra do pouso, tira as botas, molha o rosto na bica. Os tropeiros paravam aqui antes da última subida. A energia volta.',1);salvar();return true}
    if(it.v==='Olhar'){recado('Do mirante do caminho dá pra ver tudo: o seu sítio pequenininho, a fumaça da chaminé da vila, o rio brilhando até o mar. Daqui o mundo parece caber na mão.',1);if(!E.mir){E.mir=1;album('mirante42');xp('coleta',20)}salvar();return true}
    if(it.v==='Ler'){const k=TR42.cruzes.findIndex(c=>c[0]===tx&&c[1]===ty);recado(CRUZ42[k],1);E.cruz[k]=1;if(Object.keys(E.cruz).length===CRUZ42.length&&!E.cruzOk){E.cruzOk=1;album('cemiterio42');anotar('Li todas as cruzes do cemitério dos tropeiros. A cova do Bastos está vazia, com flores frescas.');
        setTimeout(()=>recado('Quem deixa flores frescas numa cova vazia, no alto de uma trilha que ninguém usa? Lá embaixo, no fundo da caverna, alguém ainda espera pra voltar pra casa.',1),4500)}salvar();return true}}
  else{
    if(it.v==='Consertar'){const k=BR42.gaps.findIndex(gp=>gp.some(([x,y])=>x===tx&&(y===ty||y+1===ty)));if(k<0||E.gaps[k])return false;
      if(contar('madeira')<6){toast(`Passarela quebrada. Pra consertar esse trecho: 6 madeiras (${contar('madeira')}).`);return true}
      tirar('madeira',6);E.gaps[k]=1;sincroniza42();bar();sfx('hit');burst(tx*TS+8,ty*TS+8,12,['#c8925a','#8a6a3a'],{sp:.1});xp('coleta',15);const n=E.gaps.filter(Boolean).length;
      toast(n<3?`Trecho da passarela consertado (${n} de 3).`:'Passarela inteira! Agora dá pra atravessar a várzea até a praia.');if(n===3){anotar('Consertei a passarela do Brejo do Sabiá.');album('passarela42')}salvar();return true}
    if(it.v==='Entrar'){if(!E.diario){E.diario=1;album('sabia42');anotar('Achei o diário da Dona Sabiá na palafita do brejo.');
        nota('O diário da Dona Sabiá',`<p>A palafita range com o vento. Lá dentro, potes de erva seca, uma rede apodrecida e, numa lata de biscoito, um caderno de capa mole.</p><p style="font-style:italic;margin-top:8px">"Hoje veio o Bastos de novo, com a Estrela carregada de sal. Disse que a serra é do povo e que ninguém vai cercar a água enquanto ele tiver fôlego. Benzi a mula, que ele gosta mais dela que de gente. Ele riu."</p><p style="font-style:italic;margin-top:8px">"A Estrela morreu na ribanceira. O Bastos subiu sozinho, de cara fechada. Disse que quando chegar a hora quer ser enterrado do lado dela, lá no alto da trilha. Rezei."</p><p style="font-style:italic;margin-top:8px">"Faz três invernos que ele não volta. Dizem que entrou na caverna atrás da cachoeira e não saiu. Eu sigo deixando flor na cruz dele, pra ele achar o caminho."</p>`,'Dona Sabiá, benzedeira');xp('coleta',30)}
      else recado('A palafita da Dona Sabiá. Cheiro de alecrim seco e madeira molhada. Na parede, riscos a carvão contando os dias de um inverno longo.',1);salvar();return true}
    if(it.v==='Abrir'){const sem=Math.floor(diaAbs()/7);if(!E.diario){toast('Um baú de vime debaixo da palafita. Trancado com um nó de benzedeira. Talvez lá dentro da casa tenha uma pista.');return true}
      if(E.bau===sem){toast('O baú de vime está vazio. Toda semana alguém deixa coisas aqui. Quem?');return true}
      const pr=[['macela',3],['mel',1],['cogumelo',2]].filter(([k])=>ITEMS[k]);for(const[k,q]of pr)if(!addItem(k,q)){toast('Mochila cheia!');return true}E.bau=sem;bar();sfx('moeda');
      toast('No baú de vime: ervas secas, um pote de mel e cogumelos. Alguém ainda cuida das coisas da Dona Sabiá.');salvar();return true}}
  return false}
/* ---------- desenho: pouso, mirante, cruzes, ponte, tronco, palafita, passarela quebrada, bichos e vaga-lumes ---------- */
{const _dc=desenharColeta;desenharColeta=function(now,list){const r=_dc.apply(this,arguments);try{if(MAP===TRILHA)des42t(now,list);else if(MAP===BREJO)des42b(now,list)}catch(e){avisoFalha&&avisoFalha('caminhos desenho: '+e.message)}return r}}
const R42=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
function colheita42(list,now){for(const c of col42(MAP)){if(c.ok)continue;const X=c.x*TS,Y=c.y*TS;list.push({b:Y+12,d:()=>{const ic=typeof iconURL==='function'?null:null;const im=ART['ic_'+c.id]||(typeof ICON!=='undefined'&&ICON[c.id]);
  if(im&&im.width)ctx.drawImage(im,X+3,Y+2,10,10);else{R42(X+5,Y+5,6,6,'#c8a050')}const a=.4+.3*Math.sin(now/300+c.k);ectx.fillStyle=`rgba(255,250,200,${a*.3})`;ectx.fillRect(X+4,Y+3,8,8)}})}}
function des42t(now,list){const E=E42(),noite=S.min>=1080||S.min<360;colheita42(list,now);
  {const[x,y]=TR42.pouso,X=x*TS+8,Y=y*TS+10;list.push({b:Y+2,d:()=>{for(let k=0;k<8;k++){const a=k/8*6.283;R42(X+Math.cos(a)*7-1.5,Y+Math.sin(a)*4-1,3,2.5,'#7a7470')}R42(X-4,Y-1,8,2,'#4a3020');R42(X-3,Y-2,6,1.5,'#5a3a24');
    const f=E.pouso===diaAbs()||noite;if(f){const t=now/90;for(let k=0;k<3;k++){const h=3+Math.abs(Math.sin(t+k*2))*3;ctx.fillStyle=['#ff7a20','#ffb030','#ffe080'][k];ctx.beginPath();ctx.moveTo(X-2+k*2,Y-1);ctx.lineTo(X-1+k*2,Y-1-h);ctx.lineTo(X+k*2,Y-1);ctx.fill()}ectx.fillStyle='rgba(255,170,80,.35)';ectx.beginPath();ectx.arc(X,Y-3,14,0,7);ectx.fill()}
    else{R42(X-1,Y-2,2,1,'#2a2a2a')}R42(X-14,Y-5,7,4,'#8a8478');R42(X-14,Y-5,7,1,'#aaa498');R42(X+8,Y-4,6,3,'#8a8478')}})}
  {const[x,y]=TR42.mirante,X=x*TS,Y=y*TS;list.push({b:Y+14,d:()=>{R42(X-4,Y+6,24,2,'#6a4a2a');for(const xx of[X-4,X+4,X+12,X+19])R42(xx,Y-2,1.5,10,'#7a5a34');R42(X-4,Y-2,24,1.5,'#8a6a40');R42(X+7,Y-12,1.5,10,'#5a3a20');R42(X+2,Y-14,12,4,'#a88a5a');ctx.fillStyle='#3a2a1a';ctx.font='3px sans-serif';ctx.fillText('MIRANTE',X+3,Y-11)}})}
  TR42.cruzes.forEach(([x,y],k)=>{const X=x*TS+8,Y=y*TS+12,vazia=k===6;list.push({b:Y,d:()=>{R42(X-4,Y-1,8,2,vazia?'#3a2a1a':'#6a5a3a');R42(X-.8,Y-13,1.6,13,'#5a4028');R42(X-4,Y-10,8,1.6,'#5a4028');R42(X-.8,Y-13,1.6,.6,'#7a5a3a');
    if(vazia){R42(X-5,Y-2,10,4,'#2a1a10');for(const[dx,c]of[[-3,'#ffe060'],[-1,'#ffffff'],[2,'#d880c0']]){R42(X+dx,Y-3,1.4,1.4,c)}}else if(E.cruz[k])R42(X-.5,Y-9,1,1,'#fff')}})});
  if(!E.ponte){for(const[x,y]of TR42.ponte){const X=x*TS,Y=y*TS;list.push({b:Y,d:()=>{R42(X+1,Y+5,3,2,'#6a4a2a');R42(X+10,Y+9,4,1.5,'#6a4a2a')}})}
    list.push({b:21*TS,d:()=>{for(const xx of[27*TS+12,31*TS+2]){R42(xx,21*TS+2,2,12,'#5a3a20')}R42(27*TS+10,21*TS+3,5,2,'#7a5a34');R42(31*TS,21*TS+3,5,2,'#7a5a34')}})}
  if(!E.tronco){const X=11*TS-8,Y=14*TS+14;list.push({b:Y+2,d:()=>{ctx.save();ctx.translate(X+24,Y-6);ctx.rotate(-.08);R42(-28,-5,56,10,'#5a3a22');R42(-28,-5,56,2,'#7a5434');R42(-28,3,56,2,'#3a2414');for(let k=-24;k<26;k+=7)R42(k,-4,1,8,'#4a2e1a');
    ctx.fillStyle='#8a6a46';ctx.beginPath();ctx.ellipse(28,0,3,5,0,0,7);ctx.fill();ctx.strokeStyle='#5a3a22';ctx.lineWidth=.5;ctx.beginPath();ctx.ellipse(28,0,1.6,3,0,0,7);ctx.stroke();
    for(const[k,c]of[[-30,'#2e5a2a'],[-34,'#3a6a32'],[-31,'#26502a']]){ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(k,-2,6,4,0,0,7);ctx.fill()}ctx.restore()}})}
  if(noite)vagalumes42(now,12,TRW,TRH)}
function des42b(now,list){const E=E42(),noite=S.min>=1080||S.min<360;colheita42(list,now);
  BR42.gaps.forEach((gp,k)=>{if(E.gaps[k])return;const[x,y]=gp[0],X=x*TS,Y=y*TS;list.push({b:Y,d:()=>{R42(X-2,Y+3,4,2,'#7a5a34');R42(X+30,Y+20,4,2,'#7a5a34');R42(X+6,Y+10,8,1.5,'#6a4a2a');R42(X+18,Y+22,6,1.5,'#6a4a2a');for(const xx of[X+2,X+28])R42(xx,Y+4,2,26,'#4a3018')}})});
  {const[x,y]=BR42.palafita,X=x*TS-16,Y=y*TS+16;list.push({b:Y,d:()=>{for(const xx of[X+2,X+14,X+28,X+40])R42(xx,Y-12,2.5,14,'#4a3018');R42(X-2,Y-14,48,3,'#6a4a2a');
    R42(X+2,Y-32,40,18,'#7a5a3a');for(let k=0;k<6;k++)R42(X+2+k*7,Y-32,1,18,'#5a3e26');R42(X+18,Y-26,8,12,'#2a1a10');R42(X+6,Y-28,7,6,'#3a3a44');R42(X+31,Y-28,7,6,'#3a3a44');
    ctx.fillStyle='#8a7a4a';ctx.beginPath();ctx.moveTo(X-4,Y-31);ctx.lineTo(X+22,Y-46);ctx.lineTo(X+48,Y-31);ctx.fill();for(let k=0;k<12;k++)R42(X+k*4,Y-33+Math.abs(k-6)*-1.6+10-((k%2)*.6),3,1,'#6a5a34');
    R42(X+34,Y-50,3,10,'#5a4a3a');if(E.diario){const a=.5+.5*Math.sin(now/400);ectx.fillStyle=`rgba(255,220,140,${.25*a})`;ectx.fillRect(X+6,Y-28,7,6)}}})}
  {const[x,y]=BR42.bau,X=x*TS+2,Y=y*TS+4;list.push({b:Y+10,d:()=>{R42(X,Y,12,9,'#b8955a');for(let k=0;k<4;k++)R42(X,Y+1+k*2,12,.6,'#8a6a3a');R42(X,Y-1,12,2,'#9a7a44');R42(X+5,Y+3,2,2,'#c03a2a')}})}
  /* garças paradas na água e capivaras passeando */
  for(const[gx,gy,s]of[[16,16,1],[40,12,2],[52,38,3],[22,30,4]]){const X=gx*TS+8,Y=gy*TS+10,b=Math.sin(now/900+s)>.92?-2:0;list.push({b:Y,d:()=>{R42(X-.5,Y-6,1,6,'#d8a040');R42(X+1,Y-6,1,6,'#d8a040');ctx.fillStyle='#f4f4f0';ctx.beginPath();ctx.ellipse(X,Y-9,4,2.6,.2,0,7);ctx.fill();R42(X+2.5,Y-15+b,1.2,6,'#f4f4f0');R42(X+3,Y-16+b,3,1.5,'#f4f4f0');R42(X+5.5,Y-15.6+b,3,.8,'#e8b040');ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(X-3,Y,6,1)}})}
  for(let k=0;k<3;k++){const t=now/1000+k*40,px=(10+k*14+((t*.6)%30))*TS,py=(6+k*5)*TS+Math.sin(t*.3)*6,i=idx(Math.floor(px/TS),Math.floor(py/TS));if(BREJO.g[i]!=='g')continue;
    list.push({b:py,d:()=>{const X=px,Y=py;ctx.fillStyle='#8a5a32';ctx.beginPath();ctx.ellipse(X,Y-4,7,4.5,0,0,7);ctx.fill();ctx.fillStyle='#a06a3e';ctx.beginPath();ctx.ellipse(X+6,Y-6,3.5,3,0,0,7);ctx.fill();R42(X+8,Y-7,1,1,'#1a0e08');R42(X+5,Y-9,1.5,1.5,'#6a4224');R42(X-4,Y-1,2,2,'#5a3a20');R42(X+2,Y-1,2,2,'#5a3a20')}})}
  if(noite)vagalumes42(now,26,BRW,BRH)}
function vagalumes42(now,n,W,H){for(let k=0;k<n;k++){const t=now/1000,x=(hh33(k,7)%(W*16))+Math.sin(t*.4+k)*20,y=(hh33(7,k)%(H*16))+Math.cos(t*.33+k*1.7)*14,a=.5+.5*Math.sin(t*3+k*2.3);if(a<.2)continue;
  ectx.fillStyle=`rgba(210,255,120,${a*.8})`;ectx.fillRect(x,y,1.4,1.4);ectx.fillStyle=`rgba(210,255,120,${a*.18})`;ectx.beginPath();ectx.arc(x+.7,y+.7,4,0,7);ectx.fill()}}
/* ---------- mapa do mundo, álbum ---------- */
try{Object.assign(ALB,{mirante42:['O mirante do caminho','Lá de cima, o mundo inteiro cabe na mão.'],cemiterio42:['As cruzes dos tropeiros','Uma cova vazia, com flores frescas.'],passarela42:['A passarela inteira','Tábua por tábua, de um lado ao outro da várzea.'],sabia42:['O diário da benzedeira','A Dona Sabiá conhecia o Bastos e a mula Estrela.']});
  Object.assign(IALB,{mirante42:_ic36([[2,20,28,10,'#4a7a3a'],[4,8,3,14,'#7a5a34'],[25,8,3,14,'#7a5a34'],[3,8,26,3,'#8a6a40'],[10,14,12,4,'#a8d0f0']]),
    cemiterio42:_ic36([[14,6,4,22,'#5a4028'],[8,11,16,4,'#5a4028'],[4,26,24,4,'#3a2a1a'],[10,24,3,3,'#ffe060'],[19,24,3,3,'#d880c0']]),
    passarela42:_ic36([[0,14,32,6,'#8a6a3a'],[4,20,3,10,'#4a3018'],[24,20,3,10,'#4a3018'],[0,24,32,8,'#4a7ab0']]),
    sabia42:_ic36([[6,6,20,22,'#e8dcc0'],[8,10,14,1,'#5a4028'],[8,14,14,1,'#5a4028'],[8,18,10,1,'#5a4028'],[20,20,4,6,'#5a9a4a']])});}catch(e){}
try{REG32.trilha={nome:'Trilha dos Tropeiros',x:.45,y:.12,cor:'#8a7a4a',d:()=>{const E=E42();return 'Sobe do portão norte do sítio até o Alto da Serra, em três patamares.'+(E.ponte?'':' A ponte do meio caiu.')+(E.tronco?' A escada de pedra está livre.':' Uma araucária tombada fecha a escada de cima.')+' Tem um pouso pra descansar e um cemitério de tropeiros lá no alto.'}};
  REG32.brejo={nome:'Brejo do Sabiá',x:.38,y:.96,cor:'#4a7a6a',d:()=>{const E=E42(),n=E.gaps.filter(Boolean).length;return 'O rio da Mata vira várzea antes da praia. Garças, capivaras e vaga-lumes.'+(n<3?` A passarela tem ${3-n} trecho(s) quebrado(s).`:' A passarela está inteira, ligando a Mata à praia.')+(E.diario?' Na palafita, o diário da Dona Sabiá.':' Lá no fundo, uma casinha sobre estacas.')}};
  LIG32.push(['sitio','trilha'],['trilha','alto'],['mata','brejo'],['brejo','praia']);
  const _ra=regiaoAtual32;regiaoAtual32=function(){if(MAP===TRILHA)return'trilha';if(MAP===BREJO)return'brejo';return _ra.apply(this,arguments)}}catch(e){console.error(e)}
