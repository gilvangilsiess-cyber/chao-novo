/* ===== v144 · O SENHOR DO BANCO DE TRÁS: histórias cruzadas, seis pistas e um nome =====
   O nome dele só existe na cena final (quem chamou a vila contra o Bragança). Nada é explicado:
   cada pista contradiz as outras, de propósito. */
const tx144=(pt,en)=>{try{window.I18N.en[pt]=en}catch(e){}try{if(DIC43&&!DIC43.has(pt)){DIC43.set(pt,en);CACHE43.clear();VAL43=null}}catch(e){}return pt};
tx144('Uma madrugada eu entrei no seu carro sem dinheiro pra pagar. Você me levou mesmo assim. E ainda esperou eu me recompor na calçada, sem pressa nenhuma.','One early morning I got into your car with no money to pay. You drove me anyway, and waited on the pavement while I pulled myself together.');
tx144('Eu tinha a escritura da tia Marta no bolso fazia meses. Ela me pediu: "Escolhe alguém de mão boa". Naquela noite eu escolhi. Aí um senhor de chapéu apareceu, disse que entregava em mãos, e eu acreditei.','I had carried Aunt Marta\'s deed for months. She asked me to choose someone with good hands. That night I chose. Then a man in a hat showed up, said he would deliver it by hand, and I believed him.');
tx144('O Tomás me escolheu, numa carona que eu dei sem cobrar.','Tomás chose me, after a ride I gave for free.');
const R144=()=>S.r144||(S.r144={pistas:{},dia:{},op:{}});
const npc144=id=>NPCS.find(n=>n.id===id);
const mais144=(id,d)=>{const A=S.amigos[id];if(A)A.pts=Math.max(0,Math.min(1000,A.pts+d))};
const F144=(q,pt,en)=>({q,f:tx144(pt,en)});
const O144=(t,en,p,q,r,ren,a)=>({t:tx144(t,en),p,r:[q,tx144(r,ren)],a});
const quantas144=()=>Object.keys(R144().pistas).length;
/* ---------- as seis pistas: cada morador lembra dele de um jeito ---------- */
function pista144(id,titulo,tituloEn,nota,notaEn,cena){tx144(nota,notaEn);
  EVENTOS.push({id:'pista_'+id,npc:id,h:4,titulo:tx144(titulo,tituloEn),when:()=>!!S.flags.bauAberto&&S.min>=480&&S.min<1200,cena,
    fim:()=>{R144().pistas[id]=1;anotar((window.T43?T43(nota):nota)+' ('+quantas144()+'/6)');salvar()}})}
pista144('rosa','O pão pago adiantado','Bread paid in advance',
 'Rosa: há trinta anos um senhor de chapéu pagou um pão por semana, adiantado. Ela diz que ele já era velho.','Rosa: thirty years ago a man in a hat paid for one loaf a week, in advance. She says he was already old.',[
 F144('rosa','Senta um minuto. Tem uma coisa que eu nunca contei pra ninguém.','Sit for a minute. There is something I never told anyone.'),
 F144('rosa','Há trinta anos, um senhor de chapéu entrou na padaria e pagou um pão por semana, adiantado. Pra sempre, ele disse.','Thirty years ago, a man in a hat walked into the bakery and paid for one loaf a week, in advance. Forever, he said.'),
 F144('rosa','Era pra quem cuidasse do sítio lá de cima. Só que o sítio ficou vazio. Eu guardei o dinheiro numa lata.','It was for whoever looked after the farm up there. But the farm stayed empty. I kept the money in a tin.'),
 F144('rosa','E o esquisito não é isso. O esquisito é que ele já era velho naquele dia. Bem velhinho.','And that is not the strange part. The strange part is that he was already old that day. Very old.'),
 {esc:[O144('Ele disse o nome?','Did he give a name?',35,'rosa','Disse que nome era coisa de quem vai ficar. E ele estava só de passagem.','He said names are for people who stay. And he was only passing through.'),
       O144('A senhora guardou a lata esse tempo todo?','You kept the tin all this time?',45,'rosa','Guardei. Promessa a gente não gasta, meu bem.','I did. You do not spend a promise, dear.')]}]);
pista144('antonio','A moeda no fundo da gaveta','The coin at the back of the drawer',
 'Antônio: um senhor pagou um saco de sementes com moeda antiga. O mesmo senhor aparece numa foto do armazém, de 1958.','Antônio: a man paid for a sack of seeds with an old coin. The same man is in a store photo from 1958.',[
 F144('antonio','Vou te mostrar uma coisa. Se rir, eu nego que mostrei.','I am going to show you something. If you laugh, I will deny it.'),
 F144('antonio','Mês passado um senhor comprou um saco de semente e pagou com isto. Moeda que não vale desde antes de eu nascer.','Last month a man bought a sack of seeds and paid with this. A coin that has not been worth anything since before I was born.'),
 F144('antonio','Fui guardar na gaveta e achei a foto da inauguração do armazém, do meu pai. Mil novecentos e cinquenta e oito.','I went to put it away and found the photo of the store opening, my father\'s. Nineteen fifty-eight.'),
 F144('antonio','Olha ali no canto. Chapéu, bengala. É ele. Do mesmo jeitinho.','Look there in the corner. Hat, cane. It is him. Exactly the same.'),
 {esc:[O144('Deve ser o pai dele.','It must be his father.',30,'antonio','Deve. O pai, com a mesma verruga. Vou acreditar, que eu durmo melhor.','Must be. His father, with the same wart. I will believe that, I sleep better.'),
       O144('Pra quem eram as sementes?','Who were the seeds for?',45,'antonio','Disse que eram pra terra que estava pra acordar. Depois você chegou. Coincidência, né? Né?','He said they were for land that was about to wake up. Then you arrived. Coincidence, right? Right?')]}]);
pista144('zeca','O balão sem chama','The balloon with no flame',
 'Zeca: viu o senhor descer perto da estação, de um balão sem chama nenhuma.','Zeca: he saw the man step down near the station, from a balloon with no flame at all.',[
 F144('zeca','Você acredita em tudo o que um homem de estação conta? Não devia. Mas essa é verdade.','Do you believe everything a station man tells you? You should not. But this one is true.'),
 F144('zeca','Na véspera de você chegar, passou um balão no meio da névoa. Sem chama. E balão sem chama não voa.','The day before you arrived, a balloon came through the mist. No flame. And a balloon with no flame does not fly.'),
 F144('zeca','Voou. Desceu um senhor de chapéu, me deu boa noite pelo nome e perguntou se a chave ainda abria a porteira.','It flew. A man in a hat stepped down, wished me good night by name and asked whether the key still opened the gate.'),
 {esc:[O144('Que chave?','What key?',40,'zeca','Uma chave grande, de ferro. Balançou no dedo e foi subindo a estrada sem lanterna.','A big iron key. He swung it on his finger and went up the road with no lantern.'),
       O144('O senhor não perguntou quem ele era?','Did you not ask who he was?',35,'zeca','Perguntei. Ele respondeu: "um passageiro". E passageiro a gente não segura.','I did. He said: "a passenger". And you do not hold a passenger back.')]}]);
pista144('luzia','O lenço com uma letra só','The handkerchief with one letter',
 'Luzia: bordou um lenço para ele. Só uma letra: R. A encomenda era da mãe dela.','Luzia: she finished a handkerchief for him. A single letter: R. The order had been taken by her mother.',[
 F144('luzia','Segura este lenço. Com a mão limpa, por favor.','Hold this handkerchief. With clean hands, please.'),
 F144('luzia','Minha mãe recebeu a encomenda quando eu era menina. Um R, em linha azul. Ela morreu antes de terminar.','My mother took the order when I was a girl. An R, in blue thread. She died before finishing it.'),
 F144('luzia','Terminei no inverno. No outro dia, o pagamento estava na minha janela. Com um bilhete: "Ficou como ela faria".','I finished it last winter. The next day the payment was on my windowsill, with a note: "Just as she would have done it".'),
 {esc:[O144('E o lenço, por que ficou?','Then why is it still here?',40,'luzia','Ele não levou. O bilhete dizia pra eu entregar quando alguém perguntasse por ele. Você é o primeiro.','He did not take it. The note said to hand it over when someone asked about him. You are the first.'),
       O144('R de quê?','R for what?',35,'luzia','Se eu soubesse, filho, já tinha contado pra vila inteira.','If I knew, child, the whole village would have heard by now.')]}]);
pista144('toninho','Carta sem selo','A letter with no stamp',
 'Toninho: entrega todo ano uma carta sem selo na porteira do sítio. Ela sempre some antes de ele virar as costas.','Toninho: every year he delivers an unstamped letter to the farm gate. It is gone before he turns around.',[
 F144('toninho','Carteiro não conta o que entrega. Então eu não estou contando, tá?','A postman never tells what he delivers. So I am not telling you this, all right?'),
 F144('toninho','Todo ano aparece na minha bolsa uma carta sem selo, pra "porteira do sítio de cima". Eu deixo lá.','Every year an unstamped letter shows up in my bag, addressed to "the gate of the upper farm". I leave it there.'),
 F144('toninho','Este ano eu fiquei olhando. Pisquei uma vez. Sumiu. Não tinha ninguém na estrada.','This year I stayed to watch. I blinked once. Gone. There was nobody on the road.'),
 {esc:[O144('Não era o vento?','Was it not the wind?',30,'toninho','Vento não deixa moeda de gorjeta.','The wind does not leave a tip.'),
       O144('Na próxima, me chama.','Next time, call me.',45,'toninho','Chamo. Mas se ele não quiser ser visto, a gente vai ficar os dois com cara de bobo.','I will. But if he does not want to be seen, we will both just look silly.')]}]);
pista144('inacio','A assinatura no livro','The signature in the book',
 'Padre Inácio: a mesma assinatura, "R.", aparece como padrinho em batizados separados por noventa anos.','Father Inácio: the same signature, "R.", appears as godfather at baptisms ninety years apart.',[
 F144('inacio','Os livros da capela não mentem. É o que torna isto tão incômodo.','The chapel books do not lie. That is what makes this so uncomfortable.'),
 F144('inacio','Um padrinho assina "R.", com um traço comprido. Há um batizado assim em mil oitocentos e noventa.','A godfather signs "R.", with a long stroke. There is a baptism like that in eighteen ninety.'),
 F144('inacio','Há outro igual noventa anos depois. A mesma letra, a mesma tinta azul. O da menina Marta.','There is another just like it ninety years later. Same hand, same blue ink. The girl Marta\'s.'),
 {esc:[O144('O que o senhor acha?','What do you think?',45,'inacio','Acho que há perguntas que são mais felizes sem resposta. Mas continue perguntando.','I think some questions are happier without an answer. But keep asking.'),
       O144('Posso ver o livro?','May I see the book?',35,'inacio','Pode. Só não estranhe: a folha cheira a capim molhado. Sempre.','You may. Just do not be surprised: the page smells of wet grass. Always.')]}]);
/* ---------- histórias cruzadas: o que você faz por um muda o outro ---------- */
function cruzada144(a,b){tx144(a.titulo[0],a.titulo[1]);tx144(b.titulo[0],b.titulo[1]);
  EVENTOS.push({id:a.id,npc:a.npc,h:3,titulo:a.titulo[0],when:()=>!!S.flags.bauAberto&&S.min>=480&&S.min<1200,cena:a.cena,fim:()=>{R144().dia[a.id]=diaAbs();salvar()}});
  EVENTOS.push({id:b.id,npc:b.npc,h:2,titulo:b.titulo[0],when:()=>R144().dia[a.id]!=null&&diaAbs()>=R144().dia[a.id]+2&&!!R144().op[a.id]&&S.min>=480&&S.min<1200&&!!S.amigos[b.npc].conheceu,cena:b.cena})}
const esc144=(k,v,o)=>Object.assign(o,{a:()=>{R144().op[k]=v;if(o.mexe)mais144(o.mexe[0],o.mexe[1])}});
const se144=(q,k,casos)=>{for(const c of Object.values(casos))tx144(c[0],c[1]);return{q,f:()=>(casos[R144().op[k]]||Object.values(casos)[0])[0]}};
cruzada144({id:'x_farinha',npc:'rosa',titulo:['A conta da farinha','The flour bill'],cena:[
 F144('rosa','O Antônio aumentou a farinha de novo. Se eu repasso, tem gente na vila que fica sem pão.','Antônio raised the price of flour again. If I pass it on, some people here will go without bread.'),
 {esc:[esc144('x_farinha','conversa',O144('Eu converso com ele, sem briga.','I will talk to him, no fighting.',45,'rosa','Sem briga com o Antônio? Essa eu quero ver.','No fighting with Antônio? That I want to see.')),
       esc144('x_farinha','horta',O144('Que tal comprar o milho direto do sítio?','What if you buy corn straight from my farm?',35,'rosa','Fubá da serra... Posso fazer broa. O Antônio vai sentir.','Cornmeal from the hills... I could bake corn bread. Antônio will notice.'))]}]},
 {id:'x_farinha2',npc:'antonio',titulo:['A gaveta do fiado','The tab drawer'],cena:[
 se144('antonio','x_farinha',{conversa:['Você veio falar da farinha com jeito. Então com jeito eu conto: o moinho fechou, eu tô pagando o dobro.','You asked about the flour kindly. So kindly I will tell you: the mill closed, I am paying double.'],
   horta:['A Rosa parou de comprar farinha. Disseram que a ideia foi sua. Fiquei sem a freguesa e sem a prosa da manhã.','Rosa stopped buying flour. I hear it was your idea. I lost a customer and my morning chat.']}),
 F144('antonio','Ela acha que eu quero lucrar. Nunca cobrei o fiado dela. Tá tudo aqui na gaveta, há seis anos.','She thinks I am after profit. I never collected her tab. It is all here in the drawer, six years of it.'),
 {esc:[O144('Conte isso a ela.','Tell her that.',55,'antonio','Tá. Vou levar a gaveta. Se ela chorar, a culpa é sua.','Fine. I will take the drawer. If she cries, it is your fault.',()=>mais144('rosa',60)),
       O144('Guardo segredo.','I will keep it secret.',40,'antonio','Obrigado. Homem que dá piada não pode ser visto dando fiado.','Thank you. A man who tells jokes cannot be seen giving credit.')]}]});
cruzada144({id:'x_musica',npc:'davi',titulo:['A música sem dona','The song with no owner'],cena:[
 F144('davi','Fiz uma moda pra um quadro da Lia. Ela não sabe. Eu toco, desafino de nervoso e paro.','I wrote a song about one of Lia\'s paintings. She does not know. I play it, get nervous and stop.'),
 {esc:[esc144('x_musica','juntos',O144('Toquem e exponham juntos na praça.','Play and show your work together in the square.',45,'davi','Na praça? Com gente? ...Se ela topar, eu vou.','In the square? With people? ...If she agrees, I will.')),
       esc144('x_musica','segredo',O144('Termine primeiro, no seu tempo.','Finish it first, in your own time.',40,'davi','No meu tempo. Isso eu sei fazer.','In my own time. That I can do.'))]}]},
 {id:'x_musica2',npc:'lia',titulo:['O quadro que canta','The painting that sings'],cena:[
 se144('lia','x_musica',{juntos:['O Davi me chamou pra expor junto na praça. Ele tremia tanto que derrubou a viola.','Davi asked me to show my work with him in the square. He was shaking so much he dropped his guitar.'],
   segredo:['Ouvi o Davi cantando atrás da biblioteca. Era o meu quadro, verso por verso. Ele não sabe que eu ouvi.','I heard Davi singing behind the library. It was my painting, verse by verse. He does not know I heard.']}),
 F144('lia','Ninguém nunca olhou tanto tempo pra uma coisa minha.','No one has ever looked at something of mine for that long.'),
 {esc:[O144('Pinte a resposta.','Paint your answer.',50,'lia','Uma resposta em azul. Ele vai demorar um mês pra entender.','An answer in blue. It will take him a month to understand.',()=>mais144('davi',60)),
       O144('E o que você sentiu?','And how did you feel?',45,'lia','Vontade de ficar na vila. Não conta pra ninguém ainda.','Like staying in the village. Do not tell anyone yet.',()=>mais144('davi',30))]}]});
cruzada144({id:'x_trem',npc:'zeca',titulo:['Frete pelo céu','Freight by air'],cena:[
 F144('zeca','Se a jardineira do Gael esperasse o balão na terça, o povo mandava queijo pra cidade sem pagar frete caro.','If Gael\'s bus waited for the balloon on Tuesdays, people could send cheese to town without paying high freight.'),
 F144('zeca','Mas eu e ele não nos falamos desde o dia em que ele disse que transporte que voa é enfeite de festa.','But he and I have not spoken since the day he said anything that flies is just party decoration.'),
 {esc:[esc144('x_trem','recado',O144('Eu levo o recado.','I will carry the message.',45,'zeca','Leva. Mas não diz que eu pedi por favor.','Take it. But do not say I said please.')),
       esc144('x_trem','ele',O144('O senhor devia ir pessoalmente.','You should go yourself.',30,'zeca','Eu? Atravessar a vila de chapéu na mão? ...Vou pensar.','Me? Cross the village with my hat in my hand? ...I will think about it.'))]}]},
 {id:'x_trem2',npc:'gael',titulo:['Terça no campo','Tuesday at the field'],cena:[
 se144('gael','x_trem',{recado:['O Zeca mandou você? Aposto que mandou dizer que não pediu por favor.','Zeca sent you? I bet he told you not to say he said please.'],
   ele:['O Zeca veio aqui. De chapéu na mão. Achei que alguém tinha morrido.','Zeca came by. Hat in hand. I thought someone had died.']}),
 F144('gael','Meu pai aprendeu a dirigir porque o trem parou de vir. Agora querem que eu espere um balão. Essa serra não sossega.','My father learned to drive because the train stopped coming. Now they want me to wait for a balloon. These hills never rest.'),
 {esc:[O144('Cabem, se um esperar o outro.','They can, if one waits for the other.',55,'gael','Terça, então. A Esperança espera. Cinco minutos, nem um a mais... dez, vai.','Tuesday, then. The bus will wait. Five minutes, not one more... ten, all right.',()=>mais144('zeca',70))]}]});
/* ---------- o final: só para quem chamou a vila e juntou as pistas ---------- */
function velho144(dir,passo){const k='r'+dir+passo;if(AR140.cache[k])return AR140.cache[k];if(dir==='left')return AR140.cache[k]=flipC(velho144('right',passo));
  const c=tela140(48,68,(g,R)=>{const lado=dir==='right',costas=dir==='up',p=passo?1:0,bx=lado?37:39;
  /* bengala */for(let y=36;y<64;y++)R(bx,y,2,1,y%6<3?'#8a5a30':'#5a3218');R(bx-3,34,6,2,'#c89838');
  /* pernas e sapatos */R(16-p,56,6,8,'#2a2630');R(26+p,56,6,8,'#2a2630');R(14-p,63,9,3,'#1a1210');R(25+p,63,9,3,'#1a1210');
  /* sobretudo */for(let y=30;y<58;y++){const w=(lado?8:11)+(y-30)*.16;R(23-w,y,w*2,1,'#3c3a46');R(23-w,y,3,1,'#5a5868');R(23+w-4,y,4,1,'#282632')}
  if(!costas){R(22+(lado?5:0),32,2,26,'#22202a');for(let y=36;y<54;y+=6)R(25+(lado?5:0),y,2,2,'#c89838');R(17,30,4,8,'#e8e4dc');R(26,30,4,8,'#e8e4dc')}
  R(32+(lado?-3:0),36,6,5,'#d8a074');
  /* cabeça */disco140(R,23+(lado?1:0),21,9,9,costas?'#d8d4dc':'#d8a074');
  if(!costas){const o=lado?2:0;disco140(R,22+o,20,7,7,'#efc39a');for(let y=25;y<35;y++){const w=Math.max(2,9-(y-25));R(23+o-w,y,w*2,1,y%3?'#f4f0f4':'#cfcad8')}
    R(17+o,24,5,2,'#ffffff');R(24+o,24,5,2,'#ffffff');if(lado)R(30,21,3,3,'#d8a074');/* a sombra da aba esconde os olhos */R(14+o,17,18,4,'rgba(30,20,30,.55)');R(19+o,20,1,1,'#fff6c0');if(!lado)R(26,20,1,1,'#fff6c0')}
  /* chapéu */R(9,14,29,3,'#4a3424');R(11,13,25,1,'#6a4c34');for(let y=3;y<14;y++){const w=y<6?6+(y-3):9;R(23-w,y,w*2,1,'#5a402c')}R(14,11,18,3,'#8a2a2a')});nitido(c);return AR140.cache[k]=c}
const V144={v:null};
const podeFinal144=()=>{const B=S.brag60;return!!(S&&B&&B.fim==='vila'&&B.c===7&&!R144().visto&&quantas144()>=5&&diaAbs()>=(B.fimDia||0)+2&&MAP===S&&!CENA&&busy<=0&&!AR140.nap&&!AR140.v&&!document.querySelector('.modal:not(.hide)')&&(S.min>=1110||S.min<60))};
function chegar144(){V144.v={x:Math.min((S.W-3)*TS,S.px+8*TS),y:S.py,st:'vem',a:0,dir:'left',t:0,fase:0};toast(tx144('Alguém sobe a estrada, sem lanterna.','Someone is walking up the road, with no lantern.'));sfx('abrir')}
function conversa144(){P.target=null;P.path=null;CENA={ev:{id:'r144_final',npc:'tiao',semMemoria:true,titulo:'O senhor do banco de trás',cena:[
 F144('narr','Ele para a dois passos de você. Chapéu baixo, bengala, sobretudo seco apesar do sereno.','He stops two steps away. Hat pulled low, a cane, his overcoat dry despite the night dew.'),
 F144('velho','Boa noite. A corrida foi boa. Faz tempo que eu queria dizer isso.','Good evening. It was a good ride. I have been wanting to tell you that for some time.'),
 F144('velho','Você chamou a vila em vez de brigar sozinho. Era a única coisa que faltava eu ver.','You called the village instead of fighting alone. That was the one thing I still had to see.'),
 {esc:[O144('Quem é o senhor?','Who are you, sir?',0,'velho','Alguém que ficou devendo um favor a esta terra. Ou a quem ela ficou devendo. Já não me lembro da ordem.','Someone who owed this land a favour. Or someone it owed one. I no longer remember which way round.'),
       O144('Por que me escolheu?','Why did you choose me?',0,'velho','O rapaz escolheu. Eu só conferi. Entrei no seu carro, e você não perguntou quanto eu podia pagar.','The boy chose. I only checked. I got into your car, and you did not ask how much I could pay.')]},
 F144('velho','Raimundo. Senhor Raimundo, se fizer questão.','Raimundo. Mister Raimundo, if you insist.'),
 F144('velho','Não procure nos papéis. Vai achar mais de um, e nenhum serve.','Do not look for it in the records. You will find more than one, and none will do.'),
 F144('narr','Ele toca a aba do chapéu e segue pela estrada. No meio do caminho, as pegadas param.','He touches the brim of his hat and walks off down the road. Halfway along, the footprints stop.')],
 fim:()=>{if(V144.v){V144.v.st='vai';V144.v.t=0}R144().visto=diaAbs();anotar(window.T43?T43(tx144('O nome dele é Raimundo. É tudo o que eu sei.','His name is Raimundo. That is all I know.')):'O nome dele é Raimundo. É tudo o que eu sei.');salvar()}},k:-1};document.body.classList.add('cine');abrir('mTalk');proximaCena()}
{const _b=bustoEm;bustoEm=function(c,id){if(id!=='velho')return _b.apply(this,arguments);const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.clearRect(0,0,c.width,c.height);g.drawImage(velho144('down',0),6,0,36,40,0,0,c.width,c.width*40/36)}}
{const _mf=mostrarFala;mostrarFala=function(q,f){if(q!=='velho')return _mf.apply(this,arguments);const r=_mf.call(this,'narr',f);document.querySelectorAll('.narr').forEach(e=>e.classList.remove('narr'));
  const c=$('tkP'),g=c.getContext('2d');g.imageSmoothingEnabled=false;g.clearRect(0,0,c.width,c.height);const s=c.width/36;g.drawImage(velho144('down',0),6,0,36,40,0,0,36*s,40*s*c.height/c.width);
  $('tkN').textContent=R144().visto||/Raimundo/.test(f)?'Sr. Raimundo':(window.T43?T43(tx144('O senhor','The gentleman')):'O senhor');TKID='velho';return r}}
function anda144(dt){const V=V144.v;if(!V)return;if(MAP!==S){V144.v=null;return}V.t+=dt;
  if(V.st==='vem'){V.a=Math.min(1,V.a+dt/1500);P.target=null;P.path=null;if(ir140(V,S.px+(V.x>S.px?22:-22),S.py,dt,.03)&&!CENA){V.st='fala';V.dir=S.px<V.x?'left':'right';S.dir=S.px<V.x?'right':'left';conversa144()}}
  else if(V.st==='fala'){if(!CENA&&!R144().visto)V.st='vem'}
  else{ir140(V,(S.W-2)*TS,V.y,dt,.03);V.a=Math.max(0,1-V.t/3200);if(!V.a){V144.v=null;S.flags.bilhete={de:'Dona Rosa',tit:tx144('Um pão já pago','A loaf already paid for'),t:tx144('Hoje cedo um senhor de chapéu buscou o pão da semana. Disse que o resto da lata agora é seu. Não quis esperar você.','Early today a man in a hat came for the weekly loaf. He said the rest of the tin is yours now. He would not wait for you.')};S.dinheiro+=3000;hud();salvar()}}}
{const _u=update;update=function(dt){_u.apply(this,arguments);try{anda144(dt)}catch(e){avisoFalha('raimundo144: '+e.message)}}}
setInterval(()=>{try{if(!V144.v&&podeFinal144())chegar144()}catch(e){}},1500);
{const _dc=desenharColeta;desenharColeta=function(now,list){const r=_dc.apply(this,arguments);const V=V144.v;if(V&&MAP===S)list.push({b:V.y,d:()=>{const mov=V.st==='vem'||V.st==='vai',im=velho144(V.dir,mov&&Math.sin(V.fase*6)>0?1:0),bob=mov?Math.abs(Math.sin(V.fase*6))*.8:0;
  ctx.save();ctx.globalAlpha=V.a;ctx.fillStyle='rgba(20,20,40,.3)';ctx.beginPath();ctx.ellipse(V.x,V.y-.5,9,2.5,0,0,7);ctx.fill();ctx.drawImage(im,V.x-12,V.y-33-bob,24,34);ctx.restore()}});return r}}
if(Array.isArray(TESTE))TESTE.splice(2,0,['Sr. Raimundo',[['Juntar as 6 pistas',()=>{for(const id of['rosa','antonio','zeca','luzia','toninho','inacio'])R144().pistas[id]=1;salvar();toast('Pistas: 6 de 6.')}],
  ['Ver a cena final (no sítio, à noite)',()=>{const R=R144();R.visto=0;for(const id of['rosa','antonio','zeca','luzia','toninho'])R.pistas[id]=1;const B=B60();B.fim='vila';B.c=7;B.fimDia=diaAbs()-3;S.min=1140;fechar('mTeste');tIr('fazenda')}]]]);
