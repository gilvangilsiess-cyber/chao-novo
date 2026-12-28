/* ================= ECONOMIA 138: todo ouro do jogo numa conta só =================
   Um dia de jogo = 14 min reais. Ano = 112 dias. Poupança esperada por dia, por fase:
   começo (1–14) ~300 · firmando (15–56) ~600 · meio do ano 1 ~1.700 · ano 2 em diante ~4.000.
   Cada preço abaixo é "quantos dias de trabalho isso custa" na fase em que se compra. */
/* 1) plantação: todas rendem por canteiro/dia conforme o preço da semente */
function plantas138(){for(const k in CROPS){const C=CROPS[k];if(!C.preco||!C.dias)continue;
  let ppd=C.preco<=25?6:C.preco<=50?7:C.preco<=80?8:C.preco<=120?9.5:11;if(C.trava)ppd+=.5;
  let v;if(C.regrow){const L=28*C.est.length,n=Math.floor((L-C.dias)/C.regrow)+1;v=Math.round((ppd*L+C.preco)/n)}else v=Math.round(C.preco+ppd*C.dias);
  C.venda=v;C._e49=1;valor138(k,v)}}
/* valor de um item e das estrelas dele */
function valor138(id,v){const poe=(i,x)=>{if(ITEMS[i]){ITEMS[i].venda=Math.round(x);ITEMS[i]._e49=1}};poe(id,v);poe(id+'_p',v*1.25);poe(id+'_o',v*1.5)}
/* 2) bichos: o produto paga o bicho em poucas semanas */
const PROD138={ovo:45,leite:90,leite_cabra:115,queijo:260,queijo_cabra:320,la:130,la_preta:190,trufa:300,maionese:240,manteiga:200,iogurte:210,mel:80,mel_hort:140,
  tecido_cru:190,tecido_vermelho:270,tecido_amarelo:260,tecido_roxo:290,tecido_verde:260,tecido_marrom:250,tecido_preto:330};
/* 3) comida de panela: vale um quarto a mais que os ingredientes (cozinhar nunca dá prejuízo) */
function pratos138(){const barato=t=>{if(t[0]!=='#')return (ITEMS[t]&&ITEMS[t].venda)||5;let m=1e9;const f=TAG[t];if(f)for(const id in ITEMS){const v=ITEMS[id].venda;if(v&&v<m){try{if(f(id))m=v}catch(e){}}}return m<1e9?m:10};
  for(let volta=0;volta<2;volta++)for(const k in PRATOS){const P0=PRATOS[k];if(!ITEMS[k])continue;const soma=P0.r.reduce((a,t)=>a+barato(t),0);ITEMS[k].venda=Math.max(ITEMS[k].venda||0,Math.round(soma*1.25));ITEMS[k]._e49=1}
  /* o que a Rosa vende pronto nunca pode ser revendido com lucro; o pão de queijo é comida de sorte, não de venda */
  if(ITEMS.paodequeijo){ITEMS.paodequeijo.venda=100;COMIDAS.paodequeijo.preco=150}
  if(ITEMS.bolo)COMIDAS.bolo.preco=Math.ceil(ITEMS.bolo.venda*1.4/10)*10}
function vendas138(){plantas138();for(const k in PROD138)valor138(k,PROD138[k]);pratos138()}
/* 4) obras, ferramentas, móveis e projetos da vila */
[400,400,1500,3500].forEach((p,i)=>{if(REFORMAS[i])REFORMAS[i].p=p});
[2500,9000,25000].forEach((p,i)=>{if(UPMAT[i])UPMAT[i][2]=p});
{const C={cadeira:300,mesa:800,mesa_toalha:1200,estante:1800,armario:2400,poltrona:1500,sofa:3800,cama_casal:6000,relogio:2800};for(const k in C)if(CATALOGO[k])CATALOGO[k][0]=C[k]}
{const D={ponte:8000,estrada:5000,jardim:2000,calcada:5000,luz:6000,feira:10000,coreto:20000};for(const P0 of PROJ)if(D[P0.id])P0.din=D[P0.id]}
/* 5) o resto das lojas, pelo nome do que se vende */
const PRECO138={'Galinheiro':4000,'Estábulo (e quem vai morar nele)':12000,'Curral caiado':15000,'Estufa de vidro':50000,'Barraca do Sítio':500,'Estilingue':800,
  'Piso de taco':1400,'Lambri de madeira':1200,'Papel florido':900,'Papel verde-musgo':850,'Parede azul':800,'Ladrilho hidráulico':2000,'Tapete listrado':800,'Rádio de válvula':2500,
  'Marreta':4000,'Afiar o facão (aço)':3000,'Lampião de ferro':800,'Ferradura da sorte':600,'Fogão a lenha':4500,'Lareira de pedra':15000,'Aliança de ouro com ametista':15000,
  'Lanterna de carbureto':2500,'Chumbada':1500,'Anzol de aço':5000,'Covo (1)':1200,'Violeta':350,'Samambaia':450,'Vaso de hortênsia':600,'Tapete de retalhos':1600,
  'Quadro "Serra ao entardecer"':3000,'Quadro "Neblina"':6500,'Quadro "O Dourado"':1200,
  'Vaca malhada (encomenda)':5000,'Cabra caramelo (encomenda)':4000,'Ovelha (encomenda)':4500,'Porco (encomenda)':6500,'Balde de ordenha':700,'Tesoura de tosquia':900};
let FEIRA138=false;
{const _lv=linhasVenda;linhasVenda=function(rows){for(const r of rows){if(!r||r._e138||!r.p)continue;r._e138=1;const n=r.nome||(ITEMS[r.id]||{}).nome;
      if(FEIRA138){if(MOV[r.id])r.p=Math.round(r.p*1.7/50)*50}else if(PRECO138[n])r.p=PRECO138[n]}return _lv.apply(this,arguments)}}
{const _lf=lojaFeira;lojaFeira=function(){FEIRA138=true;try{return _lf.apply(this,arguments)}finally{FEIRA138=false}}}
vendas138();setTimeout(vendas138,1700);setTimeout(vendas138,6300);
