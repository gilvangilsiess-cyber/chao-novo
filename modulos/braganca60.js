/* ================= BRAGANÇA 60: o vilão de verdade e o segredo da escritura =================
   Começa no ano 2 (ou três semanas depois que o Valente vai embora, o que vier depois).
   1. Um bilhete sem assinatura, com o mesmo lacre de araucária da escritura. Só o Seu Jacó reconhece: é o lacre da Marta.
   2. Augusto Bragança vem ao sítio. Nasceu nele. Quer de volta.
   3. A seca: a Águas Serranas fecha a nascente da Pedra do Sino. Sem chuva no sítio até alguém abrir a comporta.
   4. O Seu Jacó traz a carta da Marta: o sítio era dela, e quem escolheu você foi o Tomás, filho do Augusto.
   5. O Tomás vem ao sítio: ele era o passageiro daquela última corrida.
   6. O Bragança volta com tudo. Como você encara depende do que construiu com a vila. */
const B60=()=>S.brag60||(S.brag60={c:0,t:0});
/* ---------- os dois personagens ---------- */
DOLLPAL.braganca={skin:'#ecc4a0',skinS:'#cc9e7a',hair:'#eeeef2',hairD:'#b8b8c4',hairL:'#ffffff',shirt:'#e8dcc0',shirtS:'#c8b898',pants:'#e8dcc0',pantsD:'#c8b898',pantsL:'#f6eedc',boot:'#3a2414',bootD:'#22140a',btn:'#2a5a3a',eye:'#2a2a30'};
DOLLPAL.tomas={skin:'#f2cca6',skinS:'#d4a47e',hair:'#6a3e22',hairD:'#3e2212',hairL:'#8a5a34',shirt:'#3e6a4a',shirtS:'#2a4a32',pants:'#3a4a6a',pantsD:'#263248',pantsL:'#52668a',boot:'#5a3a22',bootD:'#3a2414',btn:'#e8d8a8',eye:'#2a1810'};
FALA_COR.braganca=['#f4eee0','#a89878'];FALA_COR.tomas=['#dcebdc','#6a8a6e'];NPC_PASSO.braganca=.75;NPC_PASSO.tomas=1;MASC14.add('braganca');MASC14.add('tomas');
NPCS.push({id:'braganca',nome:'Augusto Bragança',prof:'Dono da Águas Serranas S.A.',casa:{x:2,y:2},sched:[[0,'casa']],regiao:1,visitante:1,
  ama:[],gosta:['cafe'],odeia:['gosma','minhoca'],intro:['Augusto Bragança. Imagino que já tenham falado de mim.'],l0:['...'],l1:['...'],l2:['...'],chuva:'Chuva. Aqui ela sempre veio na hora errada.',inverno:'Esse frio eu conheço desde menino.',
  amou:'Hum.',gostou:'Café da serra. Faz tempo.',neutro:'Agradeço.',odiou:'Guarde.',repete:'Tenho pouco tempo. Mas muita paciência.',valeu:'Certo.'});
NPCS.push({id:'tomas',nome:'Tomás',prof:'Sobrinho da Marta',casa:{x:2,y:2},sched:[[0,'casa']],regiao:1,visitante:1,
  ama:['cha_mate','paodequeijo'],gosta:['cafe','bolo','pinhao_assado'],odeia:['gosma'],intro:['Oi. Sou o Tomás. A gente já se viu, uma vez.'],l0:['A serra tá igualzinha. Só eu que mudei.'],l1:['A tia Marta ia gostar do que você fez aqui.'],l2:['Obrigado por ficar.'],chuva:'Chuva na serra tem cheiro de infância.',inverno:'A tia fazia quentão nesse frio.',
  amou:'Isso aqui é a cara da tia Marta. Obrigado.',gostou:'Que bom. Valeu mesmo.',neutro:'Obrigado!',odiou:'Hã... vou guardar pra depois.',repete:'Já conversamos hoje. Vai lá, que a terra não espera.',valeu:'Valeu!'});
for(const id of ['braganca','tomas']){if(!S.amigos[id])S.amigos[id]={pts:0,conheceu:false,falou:false,presente:false,sabe:[]};if(!NST[id])NST[id]={x:2*TS,y:2*TS,dir:'down',inside:true,anim:0,moving:false,talking:false}}
/* Augusto: o desenho de terno, de branco, cabelo branco e gravata verde-escura */
function geraBrag60(){toda189('brag')}
function*fazBrag60(R){if(ART.n_braganca_down_parado0||!ART.n_otavio_down_parado0)return;
  for(const k of Object.keys(ART)){if(!k.startsWith('n_otavio_'))continue;const src=ART[k],W=src.width,H=src.height,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.drawImage(src,0,0);
    const im=g.getImageData(0,0,W,H),d=im.data,lum=i=>(d[i]*3+d[i+1]*5+d[i+2]*2)/10,sat=i=>Math.max(d[i],d[i+1],d[i+2])-Math.min(d[i],d[i+1],d[i+2]);
    const put=(i,h)=>{const n=parseInt(h.slice(1),16);d[i]=n>>16;d[i+1]=(n>>8)&255;d[i+2]=n&255};
    const HAIR=['#9a9aa6','#c4c4cc','#dcdce4','#eeeef4','#ffffff'],SUIT=['#8a7a5a','#a8987a','#c8b898','#e0d4b8','#f2eada'];
    let yRosto=58;{for(let y=20;y<80;y++){let s=0;for(let x=0;x<W;x++){const i=(y*W+x)*4;if(d[i+3]>20&&d[i]>200&&d[i+1]>150&&sat(i)>25)s++}if(s>10){yRosto=y+20;break}}}
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4;if(d[i+3]<20)continue;const L=lum(i),s=sat(i);
      if(s>=28){if(y>=yRosto&&d[i]>140&&d[i+1]<90&&d[i+2]<90)put(i,L>70?'#3a7a4a':'#1e4a2a');continue}
      if(y<yRosto){if(L>=55)put(i,HAIR[Math.min(4,Math.floor((L-55)/38))])}
      else if(L<190)put(i,SUIT[Math.min(4,Math.floor(L/40))])}
    g.putImageData(im,0,0);R[k.replace('n_otavio_','n_braganca_')]=c;yield}}
/* Tomás: feito com o mesmo molde do personagem, pra ser gente da serra de verdade */
function geraTomas60(){toda189('tomas')}
function*fazTomas60(R){if(ART.n_tomas_down_parado0||typeof quadro47!=='function'||!EU_BASE||!EU_BASE.menino||!Object.keys(EU_BASE.menino).length)return;
  const v=v47({estilo:'menino',cabelo:'castanho',pele:'clara',roupa:'verde',calca:'jeans',bota:'couro',chapeu:'palha',forma:'nenhum',penteado:'cabeludo',rosto:'barba',fita:'vermelha'});
  for(const k in EU_BASE.menino){try{const cv=quadro47(v,k,null);if(cv)R['n_tomas_'+k]=cv}catch(e){}yield}}
{const _dd=drawDoll;drawDoll=function(id){try{if(id==='braganca'&&!ART.n_braganca_down_parado0)geraBrag60();if(id==='tomas'&&!ART.n_tomas_down_parado0)geraTomas60()}catch(e){}return _dd.apply(this,arguments)}}
{const _bu=bustoEm;bustoEm=function(c,id,boca,pisca,hop){if(id!=='braganca'&&id!=='tomas')return _bu.apply(this,arguments);try{id==='braganca'?geraBrag60():geraTomas60()}catch(e){}
  const pre='n_'+id+'_down_',fr=pisca&&ART[pre+'pisca']?ART[pre+'pisca']:ART[pre+'parado0'];if(!fr)return _bu.apply(this,arguments);
  const g=c.getContext('2d'),W=c.width,H=c.height,k=W/72,cor=FALA_COR[id];g.imageSmoothingEnabled=false;g.clearRect(0,0,W,H);const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,cor[0]);gr.addColorStop(1,cor[1]);g.fillStyle=gr;g.fillRect(0,0,W,H);
  g.fillStyle='rgba(255,255,255,.18)';for(let q=0;q<5;q++)g.fillRect(0,H*.62+q*H*.08,W,H*.02);
  if(id==='braganca'){g.drawImage(fr,12,22-(hop||0)*2,72,72,0,0,W,H);if(boca){g.fillStyle='#5a1a14';g.fillRect(34*k,51*k,5*k,2*k)}}else{g.drawImage(fr,0,14-(hop||0)*2,96,96,0,0,W,H);if(boca){const q=W/96;g.fillStyle='#5a1a14';g.fillRect(46*q,(76-14)*q,5*q,2*q)}}}}
{const _mf=mostrarFala;mostrarFala=function(q){const r=_mf.apply(this,arguments);if(q==='braganca'){const h=$('tkH');if(h)h.innerHTML=''}return r}}

/* ---------- visitas ao sítio (o mesmo jeito do Tião e do Valente: chegam pela estrada, a pé) ---------- */
const VIS60={on:false};
function podeReceber60(){return MAP===S&&S.min>=600&&S.min<1050&&!CENA&&busy<=0&&!document.querySelector('.modal:not(.hide)')&&!(typeof T31!=='undefined'&&T31&&T31.modo)&&!(typeof V56!=='undefined'&&V56.on)&&!(typeof VV59!=='undefined'&&VV59.on)}
function visita60(ids,cena){VIS60.on=true;VIS60.ids=ids;VIS60.cena=cena;VIS60.x=(S.W-1.5)*TS;VIS60.y=8*TS+12;VIS60.st='vem';VIS60.fase=0;VIS60.dir='left';VIS60.fl=0;VIS60.feito=0}
function anda60(dt){const V=VIS60;if(!V.on)return;if(MAP!==S){V.on=false;return}const sp=(V.ids[0]==='braganca'?.035:.045)*dt;V.fase+=dt*.012;
  if(V.st==='vem'){const tx=S.px+(S.px>V.x?-22:22),ty=S.py,dx=tx-V.x,dy=ty-V.y,dd=Math.hypot(dx,dy);
    if(dd<4){V.st='fala';V.dir=S.px<V.x?'left':'right';S.dir=S.px<V.x?'right':'left';P.target=null;P.path=null;V.cena()}else{V.x+=dx/dd*Math.min(dd,sp);V.y+=dy/dd*Math.min(dd,sp);V.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'up':'down')}}
  else if(V.st==='vai'){const tx=(S.W+1)*TS,ty=8*TS+12,dx=tx-V.x,dy=ty-V.y,dd=Math.hypot(dx,dy);V.dir=dx>0?'right':'left';if(dd<6)V.on=false;else{V.x+=dx/dd*sp;V.y+=dy/dd*sp}}}
{const _up=update;update=function(dt){const r=_up.apply(this,arguments);try{anda60(dt)}catch(e){}return r}}
{const _dc=desenharColeta;desenharColeta=function(now,list){const r=_dc.apply(this,arguments);try{const V=VIS60;if(V.on&&MAP===S)V.ids.forEach((id,n)=>{const X=V.x+n*14*(V.dir==='left'?1:-1),Y=V.y-n*2;list.push({b:Y,d:()=>{ctx.fillStyle='rgba(20,30,20,.3)';ctx.beginPath();ctx.ellipse(X,Y-.5,5.5,1.8,0,0,7);ctx.fill();
  drawDoll(id,X,Y,{dir:V.dir,fase:V.fase+n*1.3,mov:V.st!=='fala',t:now+n*700,pisca:(now+n*900)%4100<140,olha:0})}})})}catch(e){}return r}}
setInterval(()=>{try{const V=VIS60;if(V.on&&V.st==='fala'&&!CENA){if(++V.fl>2){V.fl=0;V.st=V.feito?'vai':'vem'}}else V.fl=0}catch(e){}},1000);
function cena60(id,npc,titulo,cena,fim){VIS60.feito=0;CENA={ev:{id,npc,titulo,cena,fim:()=>{VIS60.feito=1;VIS60.st='vai';try{fim&&fim()}catch(e){console.error(e)}salvar()}},k:-1};abrir('mTalk');proximaCena()}
const fato60=t=>{try{novoFato(t,{})}catch(e){}};
const mexe60=(ids,v)=>{for(const id of ids){const A=S.amigos[id];if(A)A.pts=Math.max(0,Math.min(1000,A.pts+v))}};
const moradores60=()=>NPCS.filter(n=>!n.visitante&&!n.regiao&&S.amigos[n.id]&&S.amigos[n.id].conheceu).map(n=>n.id);
const fortes60=()=>moradores60().filter(id=>cor(S.amigos[id].pts)>=4);
const nomeEu60=()=>S.nome||'vizinho';

/* ---------- quando começa ---------- */
function podeComecar60(){const V=S.val59;if(!S.flags||!S.flags.braganca59||!V||!V.fim)return false;return diaAbs()>=Math.max((V.ult||0)+21,113)}
/* ---------- o andamento, checado a cada 2 segundos ---------- */
setInterval(()=>{try{if(!S||!S.nomeFazenda)return;const B=B60(),hoje=diaAbs(),livre=!CENA&&!S.flags.bilhete&&!document.querySelector('.modal:not(.hide)');
  /* 1: o bilhete com o lacre, de manhã cedo */
  if(B.c===0&&podeComecar60()&&S.min<600&&livre){B.c=1;B.t=hoje;S.flags.bilhete={de:'(sem assinatura)',tit:'Um bilhete com o lacre',t:'Ele vai vir. Não venda. Não assine nada. Procure quem conhece este lacre.\n\n(No fim do papel, em cera vermelha, uma araucária. O mesmo lacre da sua escritura.)'};anotar('Chegou um bilhete sem assinatura, com o mesmo lacre de araucária da escritura.');return}
  /* 1b: se ninguém achou o Jacó em 5 dias, ele mesmo vem */
  if(B.c===1&&hoje-B.t>=5&&!VIS60.on&&podeReceber60()){visita60(['jaco'],()=>cena1_60(true));return}
  /* 2: o Augusto vem ao sítio */
  if(B.c===2&&hoje-B.t>=3&&!VIS60.on&&podeReceber60()){visita60(['braganca'],cena2_60);return}
  /* 3: a seca começa na manhã seguinte */
  if(B.c===3&&!B.seca&&hoje>B.t&&livre){B.seca=hoje;S.flags.bilhete={de:'Íris',tit:'O riacho secou',t:'O riacho da mata amanheceu seco. Eu medi a nascente da Pedra do Sino: quase não sai água. Tem um cano novo e uma comporta de ferro lá em cima, com a marca da Águas Serranas. Alguém fechou a água da serra inteira. Precisa ir alguém lá. A pedra do sino fica na serra, perto da nascente.'};fato60('brag_seca');return}
  /* 3b: se a comporta ficar fechada 8 dias, a Íris e o Jacó abrem */
  if(B.c===3&&B.seca&&hoje-B.seca>=8&&livre){B.c=4;B.t=hoje;B.seca=0;B.comporta='iris';S.flags.bilhete={de:'Íris',tit:'A comporta',t:'O Seu Jacó e eu subimos de madrugada e abrimos a comporta na marra. A água voltou. Mas eu fiquei pensando por que ninguém mais foi.'};return}
  /* 4: o Jacó traz a carta da Marta */
  if(B.c===4&&hoje>B.t&&!VIS60.on&&podeReceber60()){visita60(['jaco'],cena4_60);return}
  /* 5: o Tomás */
  if(B.c===5&&hoje-B.t>=4&&!VIS60.on&&podeReceber60()){visita60(['tomas'],cena5_60);return}
  /* 6: o Bragança volta, com o filho atrás */
  if(B.c===6&&hoje-B.t>=7&&!VIS60.on&&podeReceber60()){visita60(['braganca','tomas'],cena6_60);return}
}catch(e){}},2000);
/* sem chuva no sítio durante a seca */
{const _dm=diaMundo;diaMundo=function(){const r=_dm.apply(this,arguments);try{const B=S.brag60;if(B&&B.seca){S.chuva=false;if(S.tempo)S.tempo='sol'}}catch(e){}return r}}

/* ---------- objetivo e seta ---------- */
{const _oa=objAtual56;objAtual56=function(){try{const B=S.brag60;if(B&&!B.fim){
  if(B.c===1)return{t:'Mostre o lacre ao Seu Jacó',d:'O bilhete tem o mesmo lacre da escritura. O Seu Jacó mora na cabana da serra.',m:SERRA};
  if(B.c===3&&B.seca)return{t:'Abra a comporta da nascente',d:'A Águas Serranas fechou a água da serra. A comporta fica na pedra do sino, perto da nascente, na serra. Leve a picareta.',m:SERRA}}}catch(e){}return _oa.apply(this,arguments)}}

/* ---------- 1. o lacre da Marta ---------- */
{const _f=falar;falar=function(n){try{const B=S.brag60;if(n&&n.id==='jaco'&&B&&B.c===1&&!CENA){cena1_60(false);return}}catch(e){}return _f.apply(this,arguments)}}
function cena1_60(visita){const B=B60();const C=[
  ...(visita?[{q:'jaco',f:'Ô de casa! Me disseram que você anda me procurando com um papel na mão. Subi a serra ao contrário, olha só.'}]:[{q:'jaco',f:'Que cara é essa? Parece que viu assombração.'}]),
  {q:'narr',f:'Você mostra o bilhete. O Seu Jacó olha o lacre e fica um tempo sem falar.'},
  {q:'jaco',f:'É o lacre da Marta. Minha mulher. Ela lacrava as cartas com cera e esse carimbo de araucária. Ninguém mais tem esse carimbo.'},
  {q:'jaco',f:'A Marta nasceu no seu sítio. Era Bragança de nascimento. O pai dela, o velho Joaquim, plantou aquele chão inteiro.'},
  {q:'jaco',f:'Tem uma pedra lá com "M., 1971" gravado? Foi ela, com dez anos, com um prego. Apanhou do pai e não se arrependeu.'},
  {q:'jaco',f:'O irmão dela é o Augusto. O tal da Águas Serranas. Ele foi pra capital moço e voltou rico. Sempre quis o sítio do pai.'},
  {q:'jaco',f:'Quando a Marta morreu, o sítio não ficou pra mim. Ela disse que ia ficar "com quem tivesse mão boa". Eu nunca soube com quem.'},
  {esc:[{t:'Então foi ela que me deu o sítio?',p:40,r:['jaco','Foi ela. Ou alguém fazendo o que ela mandou. A Marta pensava em tudo.']},
        {t:'O senhor está bem, Seu Jacó?',p:50,r:['jaco','Tô. Faz doze anos que não vejo esse lacre. Parece que ela tá me mandando um recado.']}]},
  {q:'jaco',f:'Se o bilhete diz que ele vai vir, ele vem. O Augusto não manda recado. Ele chega.'}];
  if(visita&&typeof NST!=='undefined'&&NST.jaco)NST.jaco.talking=true;
  const fim=()=>{B.c=2;B.t=diaAbs();anotar('O lacre é da Marta, mulher do Seu Jacó. Ela nasceu no meu sítio. O irmão dela é o Augusto Bragança.');fato60('brag_lacre')};
  if(visita)cena60('brag1','jaco','O lacre da Marta',C,fim);
  else{CENA={ev:{id:'brag1',npc:'jaco',titulo:'O lacre da Marta',cena:C,fim:()=>{fim();salvar()}},k:-1};abrir('mTalk');proximaCena()}}

/* ---------- 2. Augusto Bragança ---------- */
function cena2_60(){const B=B60();S.amigos.braganca.conheceu=true;cena60('brag2','braganca','Augusto Bragança',[
  {q:'narr',f:'Um senhor de terno claro sobe a estrada a pé, devagar, de bengala. Para na porteira e olha o sítio inteiro antes de olhar pra você.'},
  {q:'braganca',f:()=>'Augusto Bragança. Bom dia, '+nomeEu60()+'. Sei o seu nome, sei de onde você veio e sei o que você fazia antes de subir a serra.'},
  {q:'braganca',f:'Eu nasci aqui. Naquele quarto que hoje é a sua casa. Esse chão foi do meu pai antes de ser de qualquer pessoa.'},
  {q:'braganca',f:'Trezentos mil. É dez vezes o que vale. Não é uma oferta. É uma gentileza.'},
  {esc:[{t:'Não está à venda.',p:0,a:()=>{B.firme=(B.firme||0)+1},r:['braganca','Já ouvi isso de gente mais teimosa. Todos venderam.']},
        {t:'Por que esse sítio, se o senhor tem tudo?',p:0,a:()=>{B.perguntou=1},r:['braganca','Porque é o único pedaço da serra que ainda não é meu. E porque a nascente nasce debaixo dele.']},
        {t:'A Marta não queria que fosse seu.',p:0,a:()=>{B.marta=1},r:['braganca','Minha irmã queria muita coisa. Ela morreu. Eu não.']}]},
  {q:'braganca',f:'A água é paciente. Eu também sou. Vamos ver quem cansa primeiro: você ou a sua terra.'},
  {q:'narr',f:'Ele desce a estrada no mesmo passo. Não olha pra trás.'}],
  ()=>{B.c=3;B.t=diaAbs();anotar('Augusto Bragança veio ao sítio. Nasceu aqui. Ofereceu 300 mil e ameaçou com a água.');fato60('brag_veio')})}

/* ---------- 3. a comporta da nascente ---------- */
{const _p=placa16;placa16=function(){try{const B=S.brag60;if(B&&B.c===3&&B.seca&&!CENA){comporta60();return}}catch(e){}return _p.apply(this,arguments)}}
function comporta60(){const B=B60();CENA={ev:{id:'brag3',npc:'jaco',titulo:'A comporta',semMemoria:false,cena:[
  {q:'narr',f:'Atrás da pedra do sino, um cano novo de ferro entra na rocha. Uma comporta trancada com corrente. Na placa: "ÁGUAS SERRANAS S.A. · ACESSO RESTRITO".'},
  {q:'narr',f:'Do outro lado, o leito do riacho, que descia cantando pela mata, é só pedra seca.'},
  {esc:[{t:'Arrebentar a corrente com a picareta.',p:0,a:()=>{B.abriu=contar('pick')||S.inv.some(x=>x&&x.id==='pick')?'eu':'nao'},r:['narr','']},
        {t:'Voltar depois.',p:0,a:()=>{B.abriu='depois'},r:['narr','Você desce a serra. A comporta continua fechada, e o sítio continua sem chuva.']}]}],
  fim:()=>{if(B.abriu==='eu'){if(!gastar(15)){toast('Falta energia pra isso. Coma alguma coisa e volte.');B.abriu=null;return}
      B.c=4;B.t=diaAbs();B.seca=0;B.comporta='eu';sfx('nivel');vib&&vib([30,60,30]);mexe60(moradores60(),20);mexe60(['iris','jaco','jurema','nonato'],40);fato60('brag_agua');
      anotar('Arrebentei a corrente da comporta da Águas Serranas. A água voltou pra serra.');setTimeout(()=>toastLongo('A corrente estoura. A comporta range, abre, e a água desce com força pelo leito seco. Lá embaixo, na mata, alguém grita de alegria.'),400)}
    else if(B.abriu==='nao')toast('Sem a picareta não dá pra arrebentar a corrente.')}},k:-1};
  /* a resposta vazia do narrador não aparece */
  abrir('mTalk');proximaCena()}
{const _pc=proximaCena;proximaCena=function(){try{if(CENA&&CENA.ev&&CENA.ev.id==='brag3'){const s=CENA.ev.cena[CENA.k+1];if(s&&s.q==='narr'&&s.f===''){CENA.ev.cena.splice(CENA.k+1,1)}}}catch(e){}return _pc.apply(this,arguments)}}

/* ---------- 4. a carta da Marta ---------- */
function cena4_60(){const B=B60();cena60('brag4','jaco','A carta da Marta',[
  {q:'jaco',f:B.comporta==='eu'?'Fiquei sabendo da comporta. A serra inteira tá falando de você. A Marta ia rir alto.':'A água voltou. Mas eu não vim por isso.'},
  {q:'jaco',f:'A Marta deixou uma caixa comigo. Disse: "Quando o Augusto voltar pra serra, entrega pra quem estiver no sítio". Doze anos guardada debaixo da cama.'},
  {q:'narr',f:'Dentro da caixa, uma carta dobrada em quatro, com o lacre de araucária. A letra é redonda e firme.'},
  {q:'narr',f:'"Pra quem estiver no sítio do meu pai: se o Augusto voltou, é porque eu já fui. Não tenha medo dele. Ele grita, mas é por dentro que ele tem medo."'},
  {q:'narr',f:'"Esse chão não é do Augusto e nem foi meu. É de quem planta. Pedi ao meu sobrinho Tomás, o único Bragança com coração de serra, que escolhesse alguém de mão boa e entregasse a escritura."'},
  {q:'narr',f:'"Se ele escolheu você, é porque você fez alguma coisa boa sem ninguém olhando. Cuide do pé de araucária perto da cerca. Fui eu que plantei. Marta."'},
  {q:'jaco',f:'O Tomás... o menino do Augusto. Passava as férias no sítio com a Marta. Chorou no enterro mais que eu.'},
  {esc:[{t:'Eu quero conhecer o Tomás.',p:40,r:['jaco','Ele vai aparecer. Se a Marta confiou nele, ele aparece.']},
        {t:'Que bom que o senhor guardou isso doze anos.',p:60,r:['jaco','Guardar não foi difícil. Difícil foi não abrir.']}]}],
  ()=>{B.c=5;B.t=diaAbs();B.carta=1;anotar('A carta da Marta: o sítio era dela, e quem me escolheu foi o Tomás, sobrinho dela e filho do Augusto.');fato60('brag_carta')})}

/* ---------- 5. o passageiro ---------- */
function cena5_60(){const B=B60();S.amigos.tomas.conheceu=true;cena60('brag5','tomas','O passageiro',[
  {q:'narr',f:'Um homem de barba, mochila nas costas, sobe a estrada olhando cada árvore como quem reconhece amigos.'},
  {q:'tomas',f:'Oi. Você não deve lembrar de mim. Eu lembro de você.'},
  {q:'tomas',f:'Última corrida da noite. Eu entrei no seu carro sem dinheiro pra pagar. Você me levou mesmo assim. E ainda esperou eu me recompor na calçada, sem pressa nenhuma.'},
  {q:'tomas',f:'Eu tinha a escritura da tia Marta no bolso fazia meses. Ela me pediu: "Escolhe alguém de mão boa". Naquela noite eu escolhi. Deixei no banco de trás.'},
  {esc:[{t:'Por que eu? Eu nem te conhecia.',p:40,r:['tomas','Por isso mesmo. Você teve bondade com quem não podia te pagar. A tia Marta dizia que esse é o único teste que vale.']},
        {t:'Você podia ter me avisado.',p:30,r:['tomas','Se eu avisasse, meu pai descobria antes de você chegar. Desculpa. Era o jeito.']}]},
  {q:'tomas',f:'Meu pai não perde. Ele vai voltar com advogado, papel, prefeito, o que tiver. Vai dizer que a escritura não vale.'},
  {q:'tomas',f:'A escritura vale. Mas papel não segura terra. Quem segura terra é gente. Se a vila estiver do seu lado, ele não tem por onde entrar.'},
  {q:'tomas',f:'Ele vem daqui a uma semana. Eu venho junto. Dessa vez eu não fujo dele.'}],
  ()=>{B.c=6;B.t=diaAbs();anotar('O Tomás era o passageiro da última corrida. O Bragança volta em uma semana. Quem segura terra é gente: preciso da vila do meu lado.');fato60('brag_tomas')})}
/* aviso honesto do que pesa no final */
{const _oa=objAtual56;objAtual56=function(){try{const B=S.brag60;if(B&&!B.fim&&B.c===6){const f=fortes60().length;return{t:'A vila do seu lado',d:'O Bragança volta logo. Quanto mais moradores forem seus amigos de verdade (4 corações ou mais), mais força você tem.',m:VILA,p:()=>Math.min(6,f)+'/6'}}}catch(e){}return _oa.apply(this,arguments)}}

/* ---------- 6. o último encontro ---------- */
function cena6_60(){const B=B60(),forte=fortes60(),n=forte.length,carta=!!B.carta;
  const vila=n>=6,nomes=forte.slice(0,4).map(id=>(NPCS.find(x=>x.id===id)||{}).nome).filter(Boolean);
  const C=[
  {q:'narr',f:'O Bragança sobe a estrada de novo. Desta vez não vem sozinho: dois advogados de pasta preta atrás. E, mais atrás, o Tomás.'},
  {q:'braganca',f:'Vamos acabar com isso de um jeito civilizado. Essa escritura foi feita por uma mulher doente e entregue por um rapaz que nunca trabalhou na vida.'},
  {q:'braganca',f:'Meus advogados dizem que ela não vale. Eu digo que você assina a venda hoje, por um preço justo, e todo mundo vai pra casa contente.'},
  {q:'tomas',f:'Ela não estava doente quando escreveu, pai. Estava cansada de você.'},
  {esc:[
    {t:'Chamar a vila.',p:0,a:()=>{B.fim=vila?'vila':'sozinho';B.tentouVila=1},r:vila?['narr','Você toca o sino da porteira. Em poucos minutos, a estrada se enche de gente da vila: quem você ajudou e quem te ajudou. Ninguém fala nada. Só ficam.']:['narr',n>1?'Você toca o sino da porteira. Demora. Aparecem só '+n+' pessoas. O Bragança sorri.':n===1?'Você toca o sino da porteira. Demora. Aparece só uma pessoa. O Bragança sorri.':'Você toca o sino da porteira. Demora. Ninguém aparece. O Bragança sorri.']},
    ...(carta?[{t:'Mostrar a carta da Marta.',p:0,a:()=>{B.fim='carta'},r:['narr','Você entrega a carta. Ele reconhece a letra antes de ler. A mão que segura a bengala aperta mais.']}]:[]),
    {t:'Dizer que a terra não tem preço.',p:0,a:()=>{B.fim='sozinho'},r:['braganca','Tudo tem preço. Você só ainda não ouviu o seu.']}]}];
  const fimTxt={
    vila:[{q:'rosa',f:'O senhor nasceu aqui, seu Augusto. Mas faz muito tempo que foi embora. A serra esqueceu do senhor.'},
          {q:'jaco',f:'A Marta te esperou trinta anos, Augusto. Você voltou pela água. Ela ia ter vergonha.'},
          {q:'braganca',f:'...Advogado ganha de papel. Não ganha de vila inteira na porteira. Vamos embora.'},
          {q:'tomas',f:'Ele nunca perdeu na vida. Acho que nem sabe andar depois de perder. Vai ter que aprender.'}],
    carta:[{q:'narr',f:'Ele lê em silêncio. Lê duas vezes. Dobra a carta do jeito que ela vinha dobrada.'},
           {q:'braganca',f:'"Ele grita, mas é por dentro que ele tem medo." Até morta ela me conhece melhor que eu.'},
           {q:'braganca',f:'Fique com o sítio. E cuide da araucária. Eu vi a Marta plantar. Eu segurei a muda.'},
           {q:'tomas',f:'É a primeira vez que vejo meu pai sem resposta.'}],
    sozinho:[{q:'braganca',f:'Coragem é bonito. Mas coragem não paga advogado.'},
             {q:'tomas',f:'Não precisa pagar, pai. A escritura passou por mim. Se o senhor contestar, eu vou ao juiz e conto como o senhor fechou a água da serra.'},
             {q:'braganca',f:'...Você escolheu um lado, Tomás. Agora vive com ele.'},
             {q:'narr',f:'Ele vai embora, mas o jeito que olha pro sítio diz que não acabou pra sempre. Só por agora.'}]};
  C.push({a:()=>{const L=fimTxt[B.fim]||fimTxt.sozinho;CENA.ev.cena.splice(CENA.k+1,0,...L)}});
  C.push({q:'tomas',f:()=>B.fim==='vila'?'Você não fez isso sem ninguém. É exatamente o que a tia Marta queria.':B.fim==='carta'?'A tia Marta ganhou. Doze anos depois, mas ganhou.':'A gente ganhou hoje. Mas faz amizade com essa vila, que ele volta.'});
  S.amigos.braganca.conheceu=true;
  cena60('brag6','tomas','O último encontro',C,()=>{const f=B.fim||'sozinho';B.c=7;B.t=diaAbs();B.fimDia=diaAbs();
    if(f==='vila'){mexe60(moradores60(),60);mexe60(['jaco'],150);mexe60(['tomas'],200);ganho156('lacre_marta',1);bar()}
    else if(f==='carta'){mexe60(['jaco'],100);mexe60(['tomas'],150);mexe60(moradores60(),20);ganho156('lacre_marta',1);bar()}
    else{mexe60(['tomas'],80);mexe60(moradores60(),5)}
    fato60('brag_fim_'+f);anotar({vila:'O Bragança foi embora diante da vila inteira na porteira. O sítio é meu, e da serra.',carta:'O Bragança leu a carta da irmã e desistiu. Pediu pra eu cuidar da araucária.',sozinho:'O Bragança recuou, por enquanto. O Tomás ficou do meu lado. Preciso de mais amigos na vila.'}[f]);
    setTimeout(()=>toastLongo({vila:'Naquela noite, a vila acende fogueira na praça. O Tomás fica até o fim, contando histórias da tia Marta.',carta:'Uma semana depois, chega pelo correio do Toninho um envelope sem remetente: a Águas Serranas retirou o cano da Pedra do Sino.',sozinho:'O sítio continua seu. Mas a vila ficou olhando de longe. Da próxima vez, que estejam ao seu lado.'}[f]),1500)})}
/* o Tomás passa a aparecer na vila, aos domingos, depois de tudo */
{const _pd=passeioDe;passeioDe=function(n){if(n.id==='tomas'){const B=S.brag60;if(B&&B.c>=7&&dSem()===0&&S.min>=540&&S.min<1020&&!tempoRuim())return{mapa:()=>VILA,x:20.4,y:14.2,dir:'down',prop:null,fala:[['A serra tá igualzinha. Só eu que mudei.','Hoje eu subi até a araucária da tia. Tá enorme.','Meu pai mandou um cartão. Só a assinatura. Já é alguma coisa.','O Seu Jacó me ensinou a tomar o primeiro mate. Fiz careta.'][diaAbs()%4]]};return null}return _pd.apply(this,arguments)}}
/* recompensa: o carimbo de araucária, pra pôr na parede */
ITEMS.lacre_marta={nome:'Lacre da Marta',venda:0};DESC.lacre_marta='O carimbo de araucária da Marta, numa moldura feita pelo Tião. Quem tem esse lacre, tem a serra do lado.';
{const _a=aplicarArte2;aplicarArte2=function(){const r=_a.apply(this,arguments);try{ART.ic_lacre_marta=pxa(32,32,(g,p)=>{p(5,5,22,22,'#6a4426');p(7,7,18,18,'#e8dcc0');disc(p,16,16,7,'#8a1a18');disc(p,15.5,15.5,5.5,'#b02a24');p(15,10,2,11,'#5a0e0c');for(let k=0;k<4;k++){p(12-k,12+k*2,4+k*2,1,'#5a0e0c')}p(14,21,4,2,'#5a0e0c')})}catch(e){}return r}}
/* falas da vila durante a seca e depois */
{const _fv=falaViva;falaViva=function(n){try{const B=S.brag60;if(B&&B.seca&&Math.random()<.3){const L={rosa:'O poço da padaria baixou um palmo. Se a água não voltar, eu faço pão com o quê?',antonio:'A Águas Serranas fechou a nascente. Quem tem água sobrando vende caro. Eu não vendo.',jurema:'O riacho da mata nunca secou. Nem na seca de 1985. Isso é coisa de gente.',iris:'Medi de novo. A vazão da nascente caiu quase tudo. Não é natural.',nonato:'Peixe de riacho tá subindo pro rio grande. Bicho sabe quando a água vai embora.'}[n.id];if(L)return L}
  if(B&&B.c>=7&&Math.random()<.12){const f=B.fim;const L={vila:{rosa:'Eu nunca tinha ficado em porteira de ninguém. Fiquei na sua. Faria de novo.',antonio:'O velho Bragança saiu daqui de cabeça baixa. Trinta anos de balcão e eu nunca tinha visto isso.',jaco:'A Marta ia gostar de ver a vila inteira na sua porteira. Eu vi por ela.'},carta:{jaco:'O Augusto mandou um recado: perguntou se a araucária tá bem. Vinte anos que ele não pergunta nada.',rosa:'Dizem que o Bragança chorou no carro. Eu não acredito. Mas eu queria acreditar.'},sozinho:{jaco:'Ele recuou, mas não desistiu. Gente como o Augusto volta. Faz amigo, que amigo é cerca.'}}[f]||{};if(L[n.id])return L[n.id]}}catch(e){}return _fv.apply(this,arguments)}}
FATO.brag_lacre={quem:p=>['jaco'],c:p=>'o bilhete misterioso tinha o lacre da Marta',eu:p=>'Fazia doze anos que eu não via aquele lacre. Senti ela do meu lado.',re:['A Marta? A mulher do Seu Jacó?','Eu sabia que esse sítio tinha história.'],livro:p=>'O lacre da escritura era da Marta, mulher do Seu Jacó, nascida no sítio.'};
FATO.brag_veio={quem:p=>['toninho','gael'],c:p=>'o velho Augusto Bragança subiu a serra a pé até o seu sítio',eu:p=>'Um senhor de terno branco, de bengala. Nem me olhou. Eu sei quem é.',re:['O dono da Águas Serranas, em pessoa?','Esse aí não sobe a serra à toa.'],livro:p=>'Augusto Bragança, dono da Águas Serranas, foi ao sítio. Nasceu lá.'};
FATO.brag_seca={quem:p=>['iris','jurema','nonato'],c:p=>'a Águas Serranas fechou a nascente e o riacho da mata secou',eu:p=>'O riacho amanheceu seco. Tem comporta nova lá em cima.',re:['Fechar a água de uma vila inteira? Isso é crime.','Alguém precisa subir lá.'],livro:p=>'A Águas Serranas fechou a nascente da Pedra do Sino. O riacho da mata secou.'};
FATO.brag_agua={quem:p=>['iris','jaco'],c:p=>'você arrebentou a corrente da comporta e a água voltou',eu:p=>'A água desceu cantando de novo. Eu ouvi da base.',re:['Coragem, hein?','A serra agradece.'],livro:p=>'Você arrebentou a comporta da Águas Serranas. A água voltou para a serra.'};
FATO.brag_carta={quem:p=>['jaco'],c:p=>'a Marta deixou uma carta sobre o sítio',eu:p=>'Doze anos guardada. Entreguei. Agora é com quem tá no sítio.',re:['A Marta pensava em tudo.','Que mulher, a Marta.'],livro:p=>'A carta da Marta revelou: o sítio era dela, e o Tomás escolheu quem ia cuidar dele.'};
FATO.brag_tomas={quem:p=>['gael'],c:p=>'o Tomás, sobrinho da Marta, voltou pra serra',eu:p=>'Subiu na Esperança com uma mochila só. Desceu no ponto do sítio.',re:['O menino da Marta? Cresceu.','Esse tem cara de serra.'],livro:p=>'Tomás, sobrinho da Marta e filho do Bragança, voltou à serra.'};
FATO.brag_fim_vila={quem:p=>['rosa','antonio','jaco','toninho'],c:p=>'a vila inteira foi pra porteira do seu sítio e o Bragança foi embora',eu:p=>'Eu tava lá. Ninguém precisou falar alto.',re:['Vila unida é vila de pé.','Eu também fui! Cheguei atrasado, mas fui.'],livro:p=>'A vila inteira se pôs na porteira do sítio. Augusto Bragança desistiu.'};
FATO.brag_fim_carta={quem:p=>['jaco','toninho'],c:p=>'o Bragança leu a carta da irmã e desistiu do sítio',eu:p=>'Dizem que ele dobrou a carta do mesmo jeito que ela dobrava.',re:['A Marta ganhou no fim.','Irmão é irmão, mesmo os ruins.'],livro:p=>'Augusto Bragança leu a carta da irmã, Marta, e desistiu do sítio.'};
FATO.brag_fim_sozinho={quem:p=>['tomas','jaco'],c:p=>'o Bragança recuou depois que o Tomás ficou do seu lado',eu:p=>'O Tomás enfrentou o pai. Na frente de todo mundo.',re:['E a vila, onde tava?','Da próxima vez eu vou.'],livro:p=>'Augusto Bragança recuou quando o filho, Tomás, ficou do lado do sítio.'};
{const _t=titulos15;titulos15=function(){const L=_t.apply(this,arguments);try{const B=S.brag60;if(B&&B.c>=7)L.unshift([{vila:'Quem guarda a serra',carta:'A escolha da Marta',sozinho:'Quem não vendeu'}[B.fim]||'Quem não vendeu',{vila:'a vila inteira na sua porteira',carta:'o Bragança leu a carta da irmã',sozinho:'o Bragança recuou'}[B.fim]||''])}catch(e){}return L}}

/* seta dourada até a pedra do sino, dentro da serra */
{const _dd=desenharDano44;desenharDano44=function(now){try{const B=S.brag60;if(B&&B.c===3&&B.seca&&MAP===SERRA&&!CENA){const N=nascente16();if(N){const X=N.x*TS+8,Y=N.y*TS+8,d=Math.hypot(X-S.px,Y-S.py);if(d>40){const a=Math.atan2(Y-(S.py-8),X-S.px),r=22+Math.sin(now/220)*2,cx=S.px+Math.cos(a)*r,cy=S.py-8+Math.sin(a)*r;
  ctx.save();ctx.translate(cx,cy);ctx.rotate(a);ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.moveTo(6,1);ctx.lineTo(-3,-4);ctx.lineTo(-1,1);ctx.lineTo(-3,6);ctx.fill();ctx.fillStyle='#ffd23a';ctx.beginPath();ctx.moveTo(6,0);ctx.lineTo(-3,-5);ctx.lineTo(-1,0);ctx.lineTo(-3,5);ctx.fill();ctx.restore()}}}}catch(e){}return _dd.apply(this,arguments)}}
