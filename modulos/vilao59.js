/* ================= VILÃO 59: Ricardo Valente, o homem que quer prédio e fábrica na serra =================
   Aparece no sítio em momentos certos (como o Tião), faz propostas curtas e sujas. Você pode ajudar (ganha dinheiro,
   a vila sofre e lembra) ou recusar. Ele vai embora de qualquer jeito, e antes de ir conta quem é o vilão de verdade:
   o velho Augusto Bragança, dono da Águas Serranas. E diz que vai torcer por ele.
   + DICAS: quem está empacado recebe um recado de um morador, com o lugar certo de cada coisa importante. */
DOLLPAL.val={skin:'#f0c8a0',skinS:'#d0a07a',hair:'#1a1a22',hairD:'#0c0c10',hairL:'#3a3a4a',shirt:'#1c1e26',shirtS:'#121318',pants:'#1c1e26',pantsD:'#121318',pantsL:'#2e3140',boot:'#0e0e10',bootD:'#050506',btn:'#c8a030',eye:'#0e0e12'};
FALA_COR.val=['#f0f0f4','#1c1e26'];NPC_PASSO.val=1.15;MASC14.add('val');
NPCS.push({id:'val',nome:'Ricardo Valente',prof:'Grupo Valente · Construções e Indústria',casa:{x:2,y:2},sched:[[0,'casa']],regiao:1,visitante:1,
  ama:[],gosta:['cafe'],odeia:['flor','gosma','minhoca'],intro:['Ricardo Valente. Não vim fazer amizade.'],l0:['...'],l1:['...'],l2:['...'],chuva:'Chuva. Atrasa obra.',inverno:'Frio. Ninguém vende casa no frio.',
  amou:'Hum. Presente não muda preço.',gostou:'Café. Pelo menos isso presta aqui.',neutro:'Pode deixar aí.',odiou:'Lixo. Igual essa vila.',repete:'Tempo é dinheiro. O meu vale mais que o seu.',valeu:'Certo.'});
if(!S.amigos.val)S.amigos.val={pts:0,conheceu:false,falou:false,presente:false,sabe:[]};
if(!NST.val)NST.val={x:2*TS,y:2*TS,dir:'down',inside:true,anim:0,moving:false,talking:false};
const V59=()=>S.val59||(S.val59={k:0,ult:0,ajudou:0,recusou:0,fim:0});

/* ---------- o visual: terno preto, gravata, óculos escuros, cabelo engomado (a partir do desenho de terno da arte) ---------- */
const OFI189={};function passo189(n){const F={val:fazVal59,brag:fazBrag60,tomas:fazTomas60}[n];let o=OFI189[n];if(!o){const R={};o=OFI189[n]={R,it:F(R)}}if(!o.it.next().done)return false;Object.assign(ART,o.R);OFI189[n]=null;return true}
const toda189=n=>{while(!passo189(n));};
{const L=['val','brag','tomas'],iv=setInterval(()=>{if(!ART.ready||performance.now()<9000)return;if(!L.length){clearInterval(iv);return}try{if(passo189(L[0]))L.shift()}catch(e){L.shift()}},40)}
function geraVal59(){toda189('val')}
function*fazVal59(R){if(ART.n_val_down_parado0||!ART.n_otavio_down_parado0)return;
  for(const k of Object.keys(ART)){if(!k.startsWith('n_otavio_'))continue;const src=ART[k],W=src.width,H=src.height,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.drawImage(src,0,0);
    const im=g.getImageData(0,0,W,H),d=im.data,lum=i=>(d[i]*3+d[i+1]*5+d[i+2]*2)/10,sat=i=>Math.max(d[i],d[i+1],d[i+2])-Math.min(d[i],d[i+1],d[i+2]);
    const put=(i,h)=>{const n=parseInt(h.slice(1),16);d[i]=n>>16;d[i+1]=(n>>8)&255;d[i+2]=n&255};
    const HAIR=['#0c0c12','#16161e','#22222e','#343446','#4e5068'],SUIT=['#08090c','#101218','#181b24','#232733','#30364a'];
    let yRosto=58;{for(let y=20;y<80;y++){let s=0;for(let x=0;x<W;x++){const i=(y*W+x)*4;if(d[i+3]>20&&d[i]>200&&d[i+1]>150&&sat(i)>25)s++}if(s>10){yRosto=y+20;break}}}
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4;if(d[i+3]<20)continue;const L=lum(i),s=sat(i);if(s>=28)continue;
      if(y<yRosto){if(L>=55)put(i,HAIR[Math.min(4,Math.floor((L-55)/38))])}
      else if(L<190)put(i,SUIT[Math.min(4,Math.floor(L/40))])}
    /* óculos: troca a lente clara por lente escura, com reflexo */
    for(let y=Math.max(0,yRosto-30);y<Math.min(H,yRosto+6);y++){const fr=[];for(let x=0;x<W;x++){const i=(y*W+x)*4;if(d[i+3]>20&&lum(i)<50)fr.push(x)}
      if(fr.length<2)continue;for(let a=0;a<fr.length-1;a++){const x0=fr[a],x1=fr[a+1];if(x1-x0<3||x1-x0>16)continue;
        let pele=0;for(let x=x0+1;x<x1;x++){const i=(y*W+x)*4;if(d[i]>180)pele++}if(pele<(x1-x0-1)*.5)continue;
        for(let x=x0+1;x<x1;x++){const i=(y*W+x)*4;put(i,(x-x0)<=2&&!(fr.includes(x))&&y%4<2?'#5a6a8a':'#14161e');d[i+3]=255}}}
    g.putImageData(im,0,0);R[k.replace('n_otavio_','n_val_')]=c;yield}}
{const _dd=drawDoll;drawDoll=function(id){if(id==='val'&&!ART.n_val_down_parado0)try{geraVal59()}catch(e){}return _dd.apply(this,arguments)}}
{const _bu=bustoEm;bustoEm=function(c,id,boca,pisca,hop){if(id!=='val')return _bu.apply(this,arguments);try{geraVal59()}catch(e){}const fr=pisca&&ART.n_val_down_pisca?ART.n_val_down_pisca:ART.n_val_down_parado0;if(!fr)return _bu.apply(this,arguments);
  const g=c.getContext('2d'),W=c.width,H=c.height,k=W/72;g.imageSmoothingEnabled=false;g.clearRect(0,0,W,H);const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#3a3e4a');gr.addColorStop(1,'#14161c');g.fillStyle=gr;g.fillRect(0,0,W,H);
  g.fillStyle='rgba(255,255,255,.06)';for(let q=0;q<5;q++)g.fillRect(0,H*.62+q*H*.08,W,H*.02);
  g.drawImage(fr,12,22-(hop||0)*2,72,72,0,0,W,H);if(boca){g.fillStyle='#5a1a14';g.fillRect(34*k,51*k,5*k,2*k)}}}
{const _mf=mostrarFala;mostrarFala=function(q){const r=_mf.apply(this,arguments);if(q==='val'){const h=$('tkH');if(h)h.innerHTML=''}return r}}

/* ---------- na vila, em alguns dias, rondando a praça ---------- */
const VAL_POS59=[24.4,13.2];
const valNaPraca59=()=>{const V=V59();return V.k>=1&&!V.fim&&diaAbs()%3===1&&S.min>=600&&S.min<960&&!tempoRuim()};
{const _pd=passeioDe;passeioDe=function(n){if(n.id==='val'){if(valNaPraca59())return{mapa:()=>VILA,x:VAL_POS59[0],y:VAL_POS59[1],dir:'down',prop:null,fala:[['Fala rápido. Meu tempo é caro.','Essa praça dava um ótimo estacionamento.','Fonte não dá lucro. Concreto dá.','Não me olha assim. Eu só compro o que vocês não sabem cuidar.','Capela velha. Derruba, faz shopping. Pronto.'][diaAbs()%5]]};return null}return _pd.apply(this,arguments)}}

/* ---------- as visitas ao sítio ---------- */
const DIAS59=[6,16,27,38];
const VV59={on:false};
function podeVisita59(){const V=V59();if(V.fim||V.k>=DIAS59.length)return false;
  return S.nomeFazenda&&diaAbs()>=DIAS59[V.k]&&diaAbs()-(V.ult||0)>=6&&S.min>=600&&S.min<1020&&MAP===S&&!CENA&&busy<=0&&!document.querySelector('.modal:not(.hide)')&&!(typeof T31!=='undefined'&&T31&&T31.modo)&&!(typeof V56!=='undefined'&&V56.on)}
function comeca59(){VV59.on=true;VV59.x=(S.W-1.5)*TS;VV59.y=8*TS+12;VV59.st='vem';VV59.fase=0;VV59.dir='left';VV59.fl=0;setTimeout(()=>{if(VV59.on)toast(V59().k?'O carro preto parou na porteira de novo...':'Um carro preto, de vidro escuro, parou na porteira...')},300)}
setInterval(()=>{try{if(!VV59.on&&podeVisita59())comeca59();
  if(VV59.on&&VV59.st==='fala'&&!CENA){if(++VV59.fl>2){VV59.fl=0;VV59.st=VV59.feito?'vai':'vem'}}else VV59.fl=0}catch(e){}},1000);
function anda59(dt){if(!VV59.on)return;if(MAP!==S){VV59.on=false;return}const sp=.05*dt;VV59.fase+=dt*.012;
  if(VV59.st==='vem'){const tx=S.px+(S.px>VV59.x?-20:20),ty=S.py,dx=tx-VV59.x,dy=ty-VV59.y,dd=Math.hypot(dx,dy);
    if(dd<4){VV59.st='fala';VV59.dir=S.px<VV59.x?'left':'right';S.dir=S.px<VV59.x?'right':'left';cena59()}else{VV59.x+=dx/dd*Math.min(dd,sp);VV59.y+=dy/dd*Math.min(dd,sp);VV59.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'up':'down')}}
  else if(VV59.st==='vai'){const tx=(S.W+1)*TS,ty=8*TS+12,dx=tx-VV59.x,dy=ty-VV59.y,dd=Math.hypot(dx,dy);VV59.dir=dx>0?'right':'left';if(dd<6)VV59.on=false;else{VV59.x+=dx/dd*sp;VV59.y+=dy/dd*sp}}}
{const _up=update;update=function(dt){const r=_up.apply(this,arguments);try{anda59(dt)}catch(e){}return r}}
{const _dc=desenharColeta;desenharColeta=function(now,list){const r=_dc.apply(this,arguments);try{if(VV59.on&&MAP===S)list.push({b:VV59.y,d:()=>{ctx.fillStyle='rgba(20,30,20,.3)';ctx.beginPath();ctx.ellipse(VV59.x,VV59.y-.5,5.5,1.8,0,0,7);ctx.fill();
  drawDoll('val',VV59.x,VV59.y,{dir:VV59.dir,fase:VV59.fase,mov:VV59.st!=='fala',t:now,pisca:now%4100<140,olha:0})}})}catch(e){}return r}}
const amigosConhecidos59=()=>NPCS.filter(n=>!n.visitante&&!n.regiao&&S.amigos[n.id]&&S.amigos[n.id].conheceu).map(n=>n.id);
const mexe59=(ids,v)=>{for(const id of ids){const A=S.amigos[id];if(A)A.pts=Math.max(0,Math.min(1000,A.pts+v))}};
const fato59=t=>{try{novoFato(t,{})}catch(e){}};
function cena59(){P.target=null;P.path=null;const V=V59(),k=V.k,fim=()=>{V.k=k+1;V.ult=diaAbs();VV59.feito=1;VV59.st='vai';S.amigos.val.conheceu=true;salvar()};VV59.feito=0;
  const ev=[
  {titulo:'O homem de terno',cena:[
    {q:'val',f:'Ricardo Valente. Grupo Valente. Não vim tomar café.'},
    {q:'val',f:'Essa serra inteira vai virar polo industrial. Prédio, fábrica, estacionamento. O seu sítio fica bem no meio do meu desenho.'},
    {q:'val',f:'Trinta mil. Em dinheiro. Hoje.'},
    {esc:[{t:'Não está à venda.',p:0,a:()=>{V.recusou++},r:['val','Todo mundo diz isso. Depois assina.']},
          {t:'Volte com uma proposta de verdade.',p:0,a:()=>{V.ganan=1},r:['val','Ambição. Assim a conversa anda.']}]},
    {q:'val',f:'Pensa. Eu volto. Eu sempre volto.'}],
   fim:()=>{anotar('Um tal de Ricardo Valente quer transformar a serra em polo industrial. Quis comprar o sítio.');fato59('val_chegou')}},
  {titulo:'O abaixo-assinado',cena:[
    {q:'val',f:'Abaixo-assinado. "Apoio ao Polo Industrial Valente". Só falta o seu nome.'},
    {q:'val',f:'Com a sua assinatura, a prefeitura libera a obra mais rápido. Pago dois mil pela caneta.'},
    {esc:[{t:'Assino.',p:0,a:()=>{V.ajudou++;S.dinheiro+=2000;mexe59(amigosConhecidos59(),-50);fato59('val_assinou');hud()},r:['val','Boa escolha. A vila vai te odiar uns dias. Passa.']},
          {t:'Não assino nada seu.',p:0,a:()=>{V.recusou++;mexe59(amigosConhecidos59(),15);fato59('val_recusou')},r:['val','Sentimental. Sentimento custa caro.']}]},
    {q:'val',f:'Até a próxima. Vai ter próxima.'}]},
  {titulo:'Um nome por três mil',cena:[
    {q:'val',f:'Eu compro casa. Pra comprar barato, preciso saber quem está sem dinheiro.'},
    {q:'val',f:'Quem deve no armazém? Quem está sozinho? Você conversa com todo mundo. Três mil por um nome.'},
    {esc:[{t:'Conto o que sei.',p:0,a:()=>{V.ajudou++;S.dinheiro+=3000;mexe59(['jaco','antonio','rosa'],-150);fato59('val_dedo');V.jaco=diaAbs()+2;hud()},r:['val','Seu Jacó. Viúvo, sozinho, casa grande. Perfeito.']},
          {t:'Não sou dedo-duro.',p:0,a:()=>{V.recusou++;mexe59(['jaco','antonio','rosa'],30)},r:['val','Lealdade. Que coisa mais antiga.']}]},
    {q:'val',f:'Cada um escolhe de que lado da cerca fica.'}]},
  {titulo:'O Valente vai embora',cena:[
    {q:'val',f:'Vou ser direto, que é o que eu sei ser. Desisti dessa vila.'},
    {q:'val',f:()=>V.ajudou?'Você até ajudou. Não adiantou nada. Esse povo é teimoso feito mula.':'Você e essa vila teimosa. Ninguém vende nada. Ninguém assina nada.'},
    {q:'val',f:'Mas não comemora, não. Eu sou só barulho. Quem compra de verdade é calado.'},
    {q:'val',f:'A Águas Serranas. Sabe de quem é? Do velho Augusto Bragança.'},
    {q:'val',f:'O Bragança faz assim: seca a água de uma vila, espera o povo ir embora e compra o resto pela metade do preço. Já fez isso em três cidades da serra.'},
    {q:'val',f:'E o seu sítio era o último pedaço dessa serra que ele não tinha. Alguém te deu essa escritura bem debaixo do nariz dele.'},
    {q:'val',f:'Quando o Bragança terminar aqui, eu volto pra construir em cima do que sobrar. Vou torcer por ele.'},
    {q:'narr',f:'Ele entra no carro preto e desce a serra. Desta vez, não diz que volta.'}],
   fim:()=>{V.fim=1;S.flags.braganca59=1;if(!V.ajudou)mexe59(amigosConhecidos59(),25);fato59('val_foi');
     anotar('O Valente foi embora. Antes, contou: a Águas Serranas é do velho Augusto Bragança, e o meu sítio era o último pedaço da serra que ele não tinha.');
     setTimeout(()=>toastLongo(V.ajudou?'O Valente foi embora. A vila respira, mas ainda lembra de que lado você ficou.':'O Valente foi embora. Hoje à noite a vila brinda na praça. Mas o nome Bragança não sai da sua cabeça.'),1200)}}][k];
  if(!ev){VV59.st='vai';return}
  CENA={ev:{id:'val'+k,npc:'val',titulo:ev.titulo,cena:ev.cena,fim:()=>{fim();if(ev.fim)ev.fim()}},k:-1};abrir('mTalk');proximaCena()}
/* o Seu Jacó descobre quem abriu a boca */
setInterval(()=>{try{const V=V59();if(V.jaco&&diaAbs()>=V.jaco&&!S.flags.bilhete){V.jaco=0;S.flags.bilhete={de:'Seu Jacó',tit:'Uma proposta humilhante',t:'Um homem de terno bateu na minha porta e ofereceu uma miséria pela casa onde eu vivi com a Marta. Disse que sabia que eu estava sozinho e sem dinheiro. Eu só falei disso com gente de confiança. Fiquei pensando em quem foi.'}}}catch(e){}},2000);
FATO.val_chegou={quem:p=>['toninho','gael'],c:p=>'chegou um tal de Ricardo Valente querendo encher a serra de prédio e fábrica',eu:p=>'Veio de carro preto, vidro escuro. Nem desceu pra cumprimentar ninguém.',re:['Fábrica aqui? Só por cima de mim.','Esse tem cara de quem passa por cima dos outros.'],livro:p=>'Ricardo Valente chegou querendo prédios e fábricas na serra.'};
FATO.val_assinou={quem:p=>['toninho','antonio','rosa'],c:p=>'você assinou o abaixo-assinado do Valente',eu:p=>'Vi o seu nome no papel dele. Não esperava isso de você.',re:['Assinou? Pelo dinheiro, aposto.','Que decepção.'],livro:p=>'Você assinou o abaixo-assinado do polo industrial do Valente.'};
FATO.val_recusou={quem:p=>['toninho','rosa'],c:p=>'você se recusou a assinar o papel do Valente',eu:p=>'O Valente saiu do seu sítio bufando. Bem feito.',re:['Isso é que é vizinho.','Gente nossa.'],livro:p=>'Você se recusou a assinar o abaixo-assinado do Valente.'};
FATO.val_dedo={quem:p=>['jaco','antonio'],c:p=>'alguém contou pro Valente quem estava sem dinheiro na vila',eu:p=>'O Valente sabia de dívida, de viuvez, de tudo. Alguém abriu a boca.',re:['Quem faria uma coisa dessas?','Isso não se faz com vizinho.'],livro:p=>'Alguém contou ao Valente quem estava em dificuldade na vila.'};
FATO.val_foi={quem:p=>['toninho','gael','rosa'],c:p=>'o Valente foi embora de vez',eu:p=>'O carro preto desceu a serra e não subiu mais. A vila respirou.',re:['Já vai tarde.','Que não volte nunca mais.'],livro:p=>'Ricardo Valente desistiu da vila e foi embora. Antes, falou de um tal Augusto Bragança.'};

/* ---------- dicas: só pra quem está empacado, uma por manhã, cada uma uma vez só ---------- */
const conhecidos59=()=>amigosConhecidos59().length;
const DICAS59=[
  {k:'semente',de:'Seu Antônio',tit:'Semente se compra no armazém',ok:()=>diaAbs()>=4&&!Object.keys(S.crops||{}).length&&!S.inv.some(it=>it&&ITEMS[it.id]&&ITEMS[it.id].seed),
   t:'Passei pela estrada e não vi nada plantado no seu sítio. Semente eu vendo no armazém, na vila: é só seguir a estrada pro leste. Ara, planta e rega todo dia, que a terra responde.'},
  {k:'venda',de:'Seu Antônio',tit:'O caixote da cooperativa',ok:()=>diaAbs()>=5&&!((S.stats&&S.stats.vendas)>0)&&!(S.caixa&&S.caixa.length),
   t:'O caixote da cooperativa, do lado da sua casa, continua vazio. Tudo o que você deixar no caixote até a noite, eu pago na manhã seguinte. Colheita, peixe, ovo, madeira: tudo vale alguma coisa.'},
  {k:'amigos',de:'Dona Rosa',tit:'A vila quer te conhecer',ok:()=>diaAbs()>=6&&conhecidos59()<3,
   t:'Quase ninguém na vila te conhece ainda! Passa na padaria, eu sou a Rosa. E na praça tem o quadro de pedidos: quem ajuda a vila ganha dinheiro e amigo.'},
  {k:'vara',de:'Lia',tit:'O material de pesca do meu pai',ok:()=>diaAbs()>=9&&!contar('rod')&&!(S.amigos.lia&&S.amigos.lia.vara),
   t:'Lá em casa está guardado o material de pesca do meu pai. Vai ficar com quem virar meu amigo de verdade. Me procura na biblioteca, na vila. A isca e o anzol, o Seu Nonato vende lá na praia.'},
  {k:'mina',de:'Íris',tit:'A Mina Velha',ok:()=>diaAbs()>=15&&!S.minaFundo,
   t:'Você ainda não entrou na Mina Velha? A boca fica na mata: saindo pelo sul do sítio, siga a trilha até o fundo, do lado direito. Lá embaixo tem o minério que o Bento usa pra melhorar as ferramentas.'},
  {k:'ferramenta',de:'Bento',tit:'Ferramenta velha cansa',ok:()=>diaAbs()>=22&&!Object.values(S.tools||{}).some(v=>v>0),
   t:'Ferramenta velha cansa o braço e gasta energia à toa. Traz minério e dinheiro na ferraria, aqui na vila, que eu deixo as suas ferramentas mais fortes.'},
  {k:'bichos',de:'Rafael',tit:'Um sítio quieto demais',ok:()=>diaAbs()>=30&&!coopB()&&!S.curral&&!(S.animais||[]).length&&!(S.galinhas||[]).length,
   t:'Sítio sem bicho fica quieto demais. Quem levanta galinheiro e curral é o Tião, na marcenaria. Os bichos eu encomendo no consultório, na vila.'}];
setInterval(()=>{try{if(!S.nomeFazenda||S.flags.bilhete||S.min>=600||CENA)return;try{const B=S.brag60||{};if((typeof podeComecar60==='function'&&podeComecar60()&&!B.c)||(B.c===3&&!B.seca))return}catch(e){}const F=S.flags.dica59||(S.flags.dica59={});if(F.dia===diaAbs())return;
  for(const D of DICAS59){if(F[D.k])continue;let ok=false;try{ok=D.ok()}catch(e){}if(!ok)continue;F[D.k]=1;F.dia=diaAbs();S.flags.bilhete={de:D.de,tit:D.tit,t:D.t};break}}catch(e){}},3000);
