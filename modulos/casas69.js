/* ================= CASAS 69: todas as portas abrem =================
   Antes, pousada, capela, ateliê, clínica, escola, estação, casa azul e as casas da mata, serra e praia
   só davam um aviso. Agora cada uma tem interior próprio, com móveis feitos pra ela, regras de horário
   e o dono dentro quando está em casa. */
const W69={l:'#e8c08a',m:'#c4935a',d:'#94643a',k:'#5e3a1e'},MET69={l:'#e4e8ee',m:'#b8c0cc',d:'#7c8696',k:'#4a5260'};
const box69=(p,x,y,w,h,P)=>{p(x,y,w,h,P.d);p(x+1,y+1,w-2,h-2,P.m);p(x+1,y+1,w-2,1,P.l)};
/* ---------- pousada ---------- */
movel('recepcao',{nome:'Balcão da recepção',w:3,h:1,sh:46,conf:0,acao:'c69_cafe',d:'Livro de hóspedes aberto, campainha dourada e um bule de café sempre quente.',spr:(g,p)=>{p(0,12,96,34,WD.d);p(0,10,96,5,WD.l);p(0,15,96,2,WD.k);for(let x=4;x<92;x+=15){p(x,20,12,22,WD.m);p(x,20,12,1,WD.l);p(x+11,20,1,22,WD.k)}
  p(14,4,20,7,'#f4efe4');p(14,4,20,1,'#ffffff');p(23,4,2,7,'#b8452f');for(let k=0;k<3;k++){p(16,6+k*2,6,1,'#9a8a78');p(26,6+k*2,6,1,'#9a8a78')}
  ell(p,58,7,6,4,'#5a3a26');p(56,1,4,3,'#5a3a26');p(63,5,3,2,'#5a3a26');p(54,5,2,1,'#8a6a50');ell(p,76,8,4,3,'#d8a83a');p(75,4,2,2,'#f2cf3a');p(73,7,2,1,'#fff2a0');
  p(86,4,6,7,'#b05a3a');p(86,4,6,1,'#d07a5a');p(87,0,1,4,'#4e8f2e');p(90,1,1,3,'#4e8f2e');ell(p,87,0,2,1,'#f2b8c6');ell(p,90,1,2,1,'#f2cf3a')}});
movel('quadro_chaves',{nome:'Quadro de chaves',tipo:'parede',w:2,h:1,sh:30,conf:0,acao:'txt',d:'Seis ganchos, quatro chaves. Dois quartos ocupados esta semana.',spr:(g,p)=>{box69(p,4,4,56,22,WE);for(let k=0;k<6;k++){const x=10+k*8;p(x,9,2,2,'#d8b84a');if(k!==1&&k!==4){p(x,11,1,6,'#c8a040');ell(p,x,19,2,2,'#e0c050');p(x-2,22,5,4,['#b8452f','#2f6f8a','#4e8f2e','#e8b04a'][k%4])}}}});
movel('escada_p',{nome:'Escada dos quartos',w:2,h:2,sh:96,conf:0,acao:'txt',d:'Sobe pros quartos de hóspedes. Range no terceiro degrau, como toda escada que se preze.',spr:(g,p)=>{p(0,0,64,96,'#4a3020');for(let k=0;k<8;k++){const y=4+k*11,x=0;p(x,y,64-k*2,11,k%2?WD.m:WD.d);p(x,y,64-k*2,2,WD.l);p(x,y+10,64-k*2,1,WD.k)}
  p(58,0,4,96,WE.d);for(let y=6;y<92;y+=10)p(59,y,2,6,WE.m);p(56,0,8,3,WE.l);p(0,0,64,2,'#2a1a10')}});
movel('viola_davi',{nome:'Viola do Davi',w:1,h:1,sh:48,conf:0,acao:'txt',d:'Viola caipira de dez cordas, encostada na parede. Afinada, claro.',spr:(g,p)=>{p(14,0,4,22,'#5a3420');p(13,0,6,4,'#3a2010');for(let k=0;k<4;k++){p(12,1+k,2,1,'#d8d0c0');p(18,1+k,2,1,'#d8d0c0')}
  ell(p,16,33,9,8,'#c08040');ell(p,16,40,11,8,'#c08040');ell(p,16,33,8,7,'#d8a058');ell(p,16,40,10,7,'#d8a058');disc(p,16,34,3,'#3a2010');p(11,43,10,2,'#5a3420');for(let k=0;k<5;k++)p(14+k*.6|0,4,1,40,'#f0e8d8')}});
/* ---------- capela ---------- */
movel('altar',{nome:'Altar',w:3,h:1,sh:44,conf:0,acao:'txt',d:'Toalha de renda feita pela Dona Luzia, flores do canteiro da Dona Rosa e uma Bíblia aberta.',spr:(g,p)=>{p(2,14,92,30,WD.d);p(0,10,96,6,'#f8f4ea');p(0,10,96,1,'#ffffff');for(let x=2;x<96;x+=6){p(x,16,4,6,'#f8f4ea');p(x+1,22,2,2,'#f8f4ea')}p(0,24,96,2,'#d8b84a');
  p(36,4,24,7,'#f4efe4');p(47,4,2,7,'#b8452f');for(let k=0;k<3;k++){p(38,6+k*2,8,1,'#9a8a78');p(50,6+k*2,8,1,'#9a8a78')}
  for(const x of [10,80]){p(x,2,8,9,'#c8d0d8');p(x+1,0,6,2,'#4e8f2e');ell(p,x+2,0,3,2,'#f2b8c6');ell(p,x+6,1,3,2,'#ffffff')}}});
movel('cruz_parede',{nome:'Cruz de madeira',tipo:'parede',w:1,h:1,sh:36,conf:0,acao:'txt',d:'Talhada pelo Tião em madeira de lei. Simples e bem feita.',spr:(g,p)=>{p(13,2,6,32,WD.d);p(14,2,4,32,WD.m);p(4,10,24,6,WD.d);p(5,11,22,4,WD.m);p(14,2,1,32,WD.l);p(5,11,22,1,WD.l)}});
movel('castical',{nome:'Castiçal',w:1,h:1,sh:48,conf:0,acao:'c69_vela',luz:[46,1,[1.3,.85,.4]],emit:[8,0,16,10],d:'Velas acesas pelos pedidos da vila.',spr:(g,p)=>{p(14,16,4,28,'#c8a040');p(15,16,1,28,'#f2d870');ell(p,16,45,8,3,'#a88030');p(6,16,20,3,'#c8a040');
  for(const x of [7,15,23]){p(x,7,3,9,'#f8f4ea');p(x,7,1,9,'#ffffff');ell(p,x+1,4,2,3,'#ffb030');p(x+1,3,1,2,'#fff2a0')}}});
movel('banco_igreja',{nome:'Banco da capela',w:3,h:1,sh:40,conf:0,acao:'txt',d:'Banco comprido de madeira. Domingo de manhã não sobra lugar.',spr:(g,p)=>{p(0,0,96,18,WD.d);p(2,2,92,14,WD.m);p(2,2,92,2,WD.l);for(let x=10;x<90;x+=24)p(x,5,2,9,WD.d);p(0,20,96,8,WD.d);p(0,20,96,3,WD.l);p(2,28,5,12,WD.k);p(89,28,5,12,WD.k);p(46,28,4,12,WD.k)}});
/* ---------- ateliê ---------- */
movel('maquina_costura',{nome:'Máquina de costura',w:2,h:1,sh:48,conf:0,acao:'txt',d:'Máquina de pedal, preta com letras douradas. Era da mãe da Dona Luzia.',spr:(g,p)=>{p(2,22,60,6,WD.d);p(2,22,60,2,WD.l);p(6,28,3,20,'#3a3a40');p(55,28,3,20,'#3a3a40');for(let k=0;k<6;k++)p(9+k*8,40,4,4,'#3a3a40');p(8,44,48,2,'#3a3a40');
  p(14,6,34,6,'#1e1e24');p(40,6,8,16,'#1e1e24');p(14,12,6,10,'#1e1e24');p(15,6,32,1,'#4a4a56');p(20,8,14,1,'#d8b84a');ell(p,49,11,4,4,'#3a3a40');p(16,22,2,4,'#a8acb4');p(30,1,3,5,'#e8e0cc');p(30,0,3,1,'#b8452f')}});
movel('manequim',{nome:'Manequim com vestido',w:1,h:1,sh:60,conf:0,acao:'txt',d:'Vestido de festa pela metade, cheio de alfinetes. A barra ainda está alinhavada.',spr:(g,p)=>{p(15,0,2,4,'#7a5a3a');ell(p,16,5,4,2,'#e6dcc6');p(9,6,14,18,'#e88ab0');p(10,6,12,1,'#f4b0c8');ell(p,16,24,9,3,'#e88ab0');
  for(let y=24;y<44;y++){const w=8+(y-24)*.45;p(16-w|0,y,w*2|0,1,y%5?'#e88ab0':'#d070a0')}p(8,44,16,1,'#ffffff');p(15,44,2,10,'#5a3a26');p(9,54,14,3,'#5a3a26');for(const[x,y]of[[11,10],[20,13],[13,30],[19,36]])p(x,y,1,1,'#ffffff')}});
movel('rolos_tecido',{nome:'Prateleira de tecidos',w:2,h:1,sh:58,conf:0,acao:'txt',d:'Chita, algodão cru, linho e um veludo azul guardado pra ocasião especial.',spr:(g,p)=>{p(2,0,60,58,WE.d);p(5,3,54,52,WE.k);const C=['#d8584a','#f2cf3a','#5a9ad0','#6aa84f','#e88ab0','#f4efe4','#2f4f9a','#c8a070'];
  for(const[r,y]of[[0,4],[1,22],[2,40]]){p(5,y+14,54,3,WE.m);for(let k=0;k<4;k++){const c=C[(k*3+r*2)%8];p(7+k*13,y+2,12,12,c);p(7+k*13,y+2,12,2,'#ffffff55');ell(p,13+k*13,y+8,2,2,'#00000033')}}}});
movel('mesa_corte',{nome:'Mesa de corte',w:2,h:1,sh:36,conf:0,acao:'txt',d:'Tesoura grande, fita métrica, giz de alfaiate e um molde de papel de seda.',spr:(g,p)=>{p(0,10,64,6,WD.d);p(0,10,64,2,WD.l);p(3,16,4,20,WD.k);p(57,16,4,20,WD.k);
  p(6,4,36,8,'#5a9ad0');p(6,4,36,1,'#8ac0f0');for(let x=8;x<40;x+=6)p(x,7,3,1,'#f4efe4');p(44,6,14,1,'#f2cf3a');for(let x=44;x<58;x+=2)p(x,6,1,2,'#3a3a40');p(46,1,1,5,'#8a8a94');p(50,1,1,5,'#8a8a94');ell(p,45,1,2,1,'#3a3a40');ell(p,51,1,2,1,'#3a3a40')}});
/* ---------- clínica ---------- */
movel('maca',{nome:'Mesa de exame',w:2,h:1,sh:36,conf:0,acao:'txt',d:'Inox gelado, coberto com um pano azul. O Rafael sempre esquenta antes com a mão.',spr:(g,p)=>{p(0,10,64,8,MET69.d);p(1,10,62,2,MET69.l);p(4,6,56,6,'#5a9ad0');p(4,6,56,1,'#8ac0f0');p(6,18,3,18,MET69.k);p(55,18,3,18,MET69.k);p(9,30,46,2,MET69.d);ell(p,8,35,3,1,'#2a2a30');ell(p,56,35,3,1,'#2a2a30')}});
movel('armario_rem',{nome:'Armário de remédios',w:2,h:1,sh:62,conf:0,acao:'txt',d:'Vermífugo, vacina na geladeirinha ao lado, pomada de calêndula e muito curativo.',spr:(g,p)=>{p(2,0,60,62,'#e6e8ec');p(2,0,60,2,'#ffffff');p(4,3,27,40,'#b8d8e8');p(33,3,27,40,'#b8d8e8');p(31,3,2,40,'#c8ccd4');
  for(const y of [16,30]){p(4,y,56,2,'#c8ccd4')}for(let k=0;k<12;k++){const x=6+(k%6)*9+(k%6>2?3:0),y=k<6?6:20;p(x,y,5,9,['#b8452f','#f4efe4','#5a9ad0','#e8b04a','#6aa84f','#8a5a3a'][k%6]);p(x+1,y-1,3,1,'#ffffff')}
  p(4,46,56,14,'#d8dce2');p(30,48,4,3,MET69.d);ell(p,32,8,1,1,'#ffffff');p(6,33,8,8,'#ffffff');p(9,34,2,6,'#d8584a');p(7,36,6,2,'#d8584a')}});
movel('balanca_vet',{nome:'Balança de bicho',w:1,h:1,sh:34,conf:0,acao:'txt',d:'Pesa de filhote a bezerro. O ponteiro tem um amassado de um cabrito impaciente.',spr:(g,p)=>{p(1,24,30,8,MET69.d);p(1,24,30,2,MET69.l);p(13,6,6,18,MET69.k);disc(p,16,7,7,'#f4efe4');p(16,3,1,4,'#b8452f');for(let k=0;k<8;k++){const a=k*.8;p(16+Math.cos(a)*5|0,7+Math.sin(a)*5|0,1,1,'#3a3a40')}}});
movel('cartaz_vacina',{nome:'Cartaz de vacinação',tipo:'parede',w:1,h:1,sh:30,conf:0,acao:'txt',d:'"Vacina em dia, bicho feliz." Com o desenho de um cachorro sorrindo.',spr:(g,p)=>{p(3,2,26,26,'#f8f4ea');p(3,2,26,4,'#4e8f2e');ell(p,13,17,6,5,'#c8945a');ell(p,9,13,2,3,'#9a6a3a');ell(p,17,13,2,3,'#9a6a3a');p(11,16,1,1,'#2a1a10');p(15,16,1,1,'#2a1a10');p(13,19,2,1,'#2a1a10');p(22,10,4,10,'#d8584a');p(20,13,8,4,'#d8584a')}});
movel('caixa_transporte',{nome:'Caixa de transporte',w:1,h:1,sh:30,conf:0,acao:'txt',d:'Um filhote de vira-lata dorme lá dentro, esperando o dono buscar depois da vacina.',spr:(g,p)=>{p(2,6,28,22,'#5a9ad0');p(2,6,28,3,'#8ac0f0');p(2,26,28,2,'#2f5f8a');p(8,10,16,14,'#1e2a36');for(let x=10;x<24;x+=3)p(x,10,1,14,MET69.m);ell(p,16,20,5,3,'#d8a868');ell(p,13,18,2,2,'#b07a44');p(15,19,1,1,'#2a1a10');p(13,2,6,4,'#2f5f8a')}});
movel('banco_espera',{nome:'Banco de espera',w:2,h:1,sh:34,conf:0,acao:'txt',d:'Quem espera aqui sempre puxa assunto sobre o próprio bicho.',spr:(g,p)=>{p(0,4,64,12,WD.d);p(2,6,60,8,WD.m);p(2,6,60,1,WD.l);p(0,18,64,6,WD.d);p(0,18,64,2,WD.l);p(3,24,4,10,WD.k);p(57,24,4,10,WD.k)}});
/* ---------- escola ---------- */
movel('lousa_grande',{nome:'Quadro-negro',tipo:'parede',w:3,h:1,sh:36,conf:0,acao:'c69_lousa',d:'Lição do dia escrita com giz.',spr:(g,p)=>{p(2,2,92,30,WD.d);p(5,5,86,24,'#2e4a3a');p(5,5,86,2,'#3e5e4a');for(const[x,y,w]of[[10,9,20],[34,9,12],[10,14,30],[10,19,24],[38,19,16],[60,9,26],[60,15,18],[60,21,22]])p(x,y,w,1,'#e8ece0');
  p(2,30,92,3,WD.m);p(20,29,6,2,'#ffffff');p(30,29,3,2,'#f2cf3a');p(70,29,8,2,'#d8c8b0')}});
movel('mesa_prof',{nome:'Mesa da professora',w:2,h:1,sh:38,conf:0,acao:'txt',d:'Diário de classe, um pote de lápis e uma maçã que alguém deixou de presente.',spr:(g,p)=>{p(0,12,64,26,WD.d);p(0,10,64,4,WD.l);p(4,16,26,18,WD.m);p(4,16,26,1,WD.l);p(15,24,4,2,'#d8b84a');p(34,14,26,24,WD.k);
  p(8,4,16,7,'#2f6f8a');p(8,4,16,1,'#5a9ad0');p(28,3,6,8,'#c8a070');for(let k=0;k<4;k++)p(29+k,0,1,4,['#d8584a','#f2cf3a','#5a9ad0','#6aa84f'][k]);ell(p,46,7,4,4,'#d8382a');p(46,2,1,2,'#5a3420');p(47,2,2,1,'#4e8f2e')}});
movel('carteira',{nome:'Carteira escolar',w:1,h:1,sh:36,conf:0,acao:'c69_carteira',d:'Carteira de madeira com tampo riscado.',spr:(g,p)=>{p(2,8,28,6,WD.m);p(2,8,28,1,WD.l);p(2,14,28,2,WD.d);p(4,16,2,12,WD.k);p(26,16,2,12,WD.k);p(8,20,16,4,WD.d);p(8,20,16,1,WD.l);p(9,24,2,12,WD.k);p(21,24,2,12,WD.k);p(8,4,10,5,'#f4efe4');p(20,6,6,1,'#f2cf3a')}});
movel('globo',{nome:'Globo terrestre',w:1,h:1,sh:42,conf:0,acao:'txt',d:'O Brasil está gasto de tanto dedo apontando onde fica a serra.',spr:(g,p)=>{p(14,26,4,10,WD.d);ell(p,16,37,8,3,WD.d);disc(p,16,15,11,'#3a7ac0');ell(p,12,11,5,4,'#6aa84f');ell(p,20,19,4,6,'#6aa84f');ell(p,9,19,2,2,'#6aa84f');ell(p,13,9,2,1,'#8ac0f0');for(let a=-1.4;a<1.5;a+=.12)p(16+Math.cos(a)*13|0,15+Math.sin(a)*13|0,1,1,'#c8a040')}});
/* ---------- estação ---------- */
movel('guiche',{nome:'Guichê de bilhetes',w:3,h:1,sh:58,conf:0,acao:'txt',d:'Fechado desde que o trem de passageiro parou. A tabela de horários ainda está pregada no vidro.',spr:(g,p)=>{p(0,0,96,58,WE.d);p(3,3,90,24,'#b8d0d8');p(3,3,90,2,'#e0eef4');p(47,3,2,24,WE.d);p(10,8,28,14,'#f4efe4');for(let k=0;k<5;k++)p(12,10+k*2.5|0,24,1,'#8a8a8a');p(3,27,90,4,WE.l);p(3,31,90,24,WE.m);for(let x=8;x<90;x+=22){p(x,34,18,18,WE.d);p(x+1,35,16,16,WE.m)}
  p(56,14,30,10,'#1e1e24');p(58,17,26,1,'#d8b84a');p(58,20,18,1,'#d8b84a')}});
movel('malas',{nome:'Malas esquecidas',w:1,h:1,sh:38,conf:0,acao:'txt',d:'Duas malas de couro com etiqueta de 1979. Ninguém nunca veio buscar.',spr:(g,p)=>{box69(p,2,18,28,18,{l:'#c8784a',m:'#9a5430',d:'#6a3418'});p(13,15,6,3,'#4a2a10');p(2,26,28,1,'#6a3418');box69(p,5,4,22,14,{l:'#5a8a6a',m:'#3e6a4e',d:'#2a4a36'});p(14,1,4,3,'#2a4a36');p(20,8,5,4,'#f4efe4')}});
/* ---------- casa azul (à venda) ---------- */
movel('lencol_movel',{nome:'Móvel coberto',w:2,h:1,sh:46,conf:0,acao:'txt',d:'Um lençol branco cobre o que parece ser um sofá. Poeira grossa por cima.',spr:(g,p)=>{ell(p,32,26,30,18,'#e6e2d8');p(2,26,60,20,'#e6e2d8');ell(p,16,14,12,8,'#f0ece2');ell(p,46,14,12,8,'#f0ece2');for(let x=4;x<60;x+=7)p(x,32+(x%3),1,14,'#cfcabe');p(2,44,60,2,'#bdb8ac');for(let k=0;k<20;k++)p((k*37)%60+2,(k*13)%20+10,1,1,'#bdb8ac')}});
movel('caixas',{nome:'Caixas de mudança',w:1,h:1,sh:40,conf:0,acao:'txt',d:'Caixas lacradas com fita. Numa delas, escrito à mão: "louça — cuidado".',spr:(g,p)=>{const C={l:'#d8b478',m:'#c09a5a',d:'#8a6a3a'};box69(p,1,18,30,20,C);p(15,18,2,20,'#e8d8b0');box69(p,5,2,22,16,C);p(15,2,2,16,'#e8d8b0');p(7,8,8,1,'#3a2a1a')}});
movel('placa_vende',{nome:'Placa de vende-se',tipo:'parede',w:1,h:1,sh:28,conf:0,acao:'txt',d:'A mesma placa da janela, tirada e encostada aqui dentro. Alguém desistiu de vender?',spr:(g,p)=>{p(2,4,28,20,'#f8f4ea');p(2,4,28,20,'#f8f4ea');p(3,5,26,8,'#d8382a');for(const x of [6,11,16,21])p(x,7,3,4,'#ffffff');p(6,16,20,1,'#3a3a3a');p(6,19,14,1,'#3a3a3a')}});
movel('carta_antiga',{nome:'Envelope no chão',tipo:'chao',w:1,h:1,sh:18,conf:0,acao:'txt',d:'Envelope vazio com o carimbo de uma imobiliária da capital. A data é de três anos atrás.',spr:(g,p)=>{p(6,4,20,12,'#efe6d0');p(6,4,20,1,'#ffffff');for(let k=0;k<10;k++){p(6+k,4+k*.6|0,1,1,'#c8bca0');p(25-k,4+k*.6|0,1,1,'#c8bca0')}p(20,6,4,4,'#d8584a')}});
/* ---------- estação de pesquisa da Ana ---------- */
movel('bancada_lab',{nome:'Bancada com microscópio',w:2,h:1,sh:46,conf:0,acao:'txt',d:'Lâminas com asa de borboleta, pena de tucano e um fungo que brilha no escuro.',spr:(g,p)=>{p(0,18,64,6,'#e6e8ec');p(0,18,64,2,'#ffffff');p(2,24,4,22,MET69.k);p(58,24,4,22,MET69.k);
  p(12,14,14,4,'#3a3a40');p(17,2,4,13,'#3a3a40');p(15,0,8,4,'#5a5a66');p(13,8,12,3,'#5a5a66');p(16,11,6,2,'#a8d8f0');for(let k=0;k<3;k++){const x=36+k*8;p(x,8,5,10,'#cfe8f0');p(x,8,5,1,'#ffffff');p(x+1,12,3,6,['#6aa84f','#e8b04a','#b06ad0'][k])}}});
movel('cartaz_aves',{nome:'Cartaz das aves da serra',tipo:'parede',w:2,h:1,sh:30,conf:0,acao:'txt',d:'Sabiá, tucano, gralha-azul e saíra-sete-cores. Ao lado de cada um, a data em que a Ana viu.',spr:(g,p)=>{p(3,2,58,26,'#f8f4ea');p(3,2,58,1,'#ffffff');
  ell(p,12,13,4,3,'#a8784a');p(15,13,3,1,'#e8b04a');ell(p,26,13,4,3,'#1e1e24');p(29,12,5,3,'#f2a030');ell(p,40,13,4,3,'#2f5fb0');p(37,11,2,2,'#1e1e24');ell(p,53,13,4,3,'#3ac0a0');p(50,12,2,2,'#f2cf3a');p(54,15,2,1,'#d8382a');for(const x of[8,22,36,49])p(x,21,9,1,'#8a8a8a')}});
movel('herbario',{nome:'Herbário',tipo:'parede',w:2,h:1,sh:30,conf:0,acao:'txt',d:'Folhas prensadas em moldura: samambaia, ipê, araucária e uma orquídea rara.',spr:(g,p)=>{for(const x of [4,34]){box69(p,x,3,26,24,WE);p(x+2,5,22,20,'#f4efe4')}
  for(let k=0;k<6;k++){p(16,8+k*2,1,1,'#4e8f2e');p(12+k,8+k*2,4,1,'#6aa84f')}p(16,7,1,15,'#3e7a26');ell(p,46,13,4,6,'#c8a040');p(46,8,1,12,'#8a6a2a');ell(p,52,10,2,2,'#b06ad0');ell(p,40,18,2,2,'#e88ab0')}});
movel('mesa_campo',{nome:'Mesa de campo',w:2,h:1,sh:36,conf:0,acao:'txt',d:'Binóculo, caderno de campo cheio de desenhos e um mapa da mata com alfinetes coloridos.',spr:(g,p)=>{p(0,12,64,5,WD.d);p(0,12,64,2,WD.l);p(3,17,3,19,WD.k);p(58,17,3,19,WD.k);
  p(4,4,26,9,'#e8dcb0');for(const[x,y,c]of[[8,6,'#d8382a'],[16,9,'#2f6fd0'],[24,6,'#f2cf3a'],[12,10,'#6aa84f']]){p(x,y,2,2,c)}p(6,8,20,1,'#b0a070');ell(p,38,8,3,3,'#2a2a30');ell(p,45,8,3,3,'#2a2a30');p(38,7,7,2,'#2a2a30');p(50,6,10,7,'#8a5a3a');p(50,6,10,1,'#b07a44')}});
/* ---------- apiário da Júlia ---------- */
movel('centrifuga',{nome:'Centrífuga de mel',w:1,h:1,sh:46,conf:0,acao:'txt',d:'Gira os quadros e o mel escorre pela torneirinha. O cheiro toma a casa inteira.',spr:(g,p)=>{p(4,10,24,30,MET69.m);p(4,10,4,30,MET69.l);p(24,10,4,30,MET69.d);ell(p,16,10,12,3,MET69.d);ell(p,16,10,10,2,'#3a3a40');p(15,0,2,10,MET69.k);p(15,0,10,2,MET69.k);p(23,0,2,5,'#5a3420');
  p(4,40,3,6,MET69.k);p(25,40,3,6,MET69.k);p(13,32,6,3,MET69.k);p(15,35,2,4,'#e8a020');ell(p,16,42,4,2,'#e8a020')}});
movel('colmeia',{nome:'Caixa de colmeia',w:1,h:1,sh:42,conf:0,acao:'txt',d:'Colmeia vazia, recém-pintada, esperando um enxame novo na primavera.',spr:(g,p)=>{const C={l:'#ffffff',m:'#e8e6de',d:'#a8a498'};box69(p,3,26,26,14,C);box69(p,3,13,26,13,C);p(1,8,30,5,'#c8a070');p(1,8,30,1,'#e8c890');p(12,36,8,2,'#3a3a40');p(4,40,3,2,'#5a3a26');p(25,40,3,2,'#5a3a26')}});
movel('fumigador',{nome:'Fumigador',w:1,h:1,sh:32,conf:0,acao:'txt',d:'Um pouco de fumaça acalma as abelhas. A Júlia jura que elas reconhecem o cheiro dela.',spr:(g,p)=>{p(8,12,12,18,MET69.m);p(8,12,3,18,MET69.l);p(9,6,10,6,MET69.d);p(12,2,4,4,MET69.d);box69(p,20,14,9,14,{l:'#c08a5a',m:'#8a5a3a',d:'#5a3420'});ell(p,14,0,3,2,'#c8c8c844')}});
/* ---------- cabana do Jacó, base da Íris, casa da Jurema, casa do Nonato ---------- */
movel('cordas',{nome:'Rolo de corda',tipo:'parede',w:1,h:1,sh:30,conf:0,acao:'txt',d:'Corda de escalada enrolada no prego. Cada nó tem uma história de resgate.',spr:(g,p)=>{p(15,2,2,3,'#8a8a94');for(let r=10;r>3;r-=2)for(let a=0;a<6.3;a+=.15)p(16+Math.cos(a)*r|0,17+Math.sin(a)*r*.9|0,1,1,r%4?'#d8a03a':'#b8452f');p(14,26,2,4,'#d8a03a');p(17,25,2,5,'#d8a03a')}});
movel('mochila_jaco',{nome:'Mochila de trilha',w:1,h:1,sh:38,conf:0,acao:'txt',d:'Sempre pronta: lanterna, cantil, canivete, mapa e um pedaço de rapadura.',spr:(g,p)=>{ell(p,16,22,11,14,'#4e6a3a');ell(p,16,18,10,10,'#5e7a46');p(6,6,20,6,'#3e5a2a');p(9,24,14,10,'#3e5a2a');p(9,24,14,1,'#6e8a56');p(15,27,2,2,'#c8a040');p(22,4,6,3,'#b8452f');p(4,30,4,6,'#8a8a94')}});
movel('mesa_mapas',{nome:'Mesa de topografia',w:2,h:1,sh:40,conf:0,acao:'txt',d:'Mapa das galerias desenhado a lápis. Uma área inteira está marcada só com um ponto de interrogação.',spr:(g,p)=>{p(0,14,64,5,WD.d);p(0,14,64,2,WD.l);p(3,19,3,21,WD.k);p(58,19,3,21,WD.k);
  p(4,6,40,9,'#e8e0c8');for(let k=0;k<14;k++)p(8+k*2.4|0,9+Math.sin(k*.9)*2|0,2,1,'#5a5a66');p(30,7,3,3,'#d8382a');p(33,7,1,1,'#d8382a');p(48,4,8,10,'#3a3a40');p(49,1,6,3,'#f2cf3a');p(50,0,4,1,'#fff2a0')}});
movel('capacete',{nome:'Capacete com lanterna',tipo:'parede',w:1,h:1,sh:26,conf:0,acao:'txt',d:'Arranhado de rocha. A lanterna tem pilha reserva colada com fita.',spr:(g,p)=>{ell(p,16,16,11,9,'#e8b030');p(5,16,22,6,'#e8b030');p(3,21,26,3,'#c89020');ell(p,16,13,4,4,'#5a5a66');disc(p,16,13,2,'#fff8c0');p(8,12,2,2,'#fff0a0')}});
movel('caldeirao',{nome:'Caldeirão de garrafada',w:1,h:1,sh:40,conf:0,acao:'txt',luz:[40,.9,[1.3,.7,.3]],emit:[8,32,16,6],d:'Erva-cidreira, guaco e mel. A Dona Jurema jura que cura até saudade.',spr:(g,p)=>{p(4,2,2,30,'#4a3020');p(26,2,2,30,'#4a3020');p(4,2,24,2,'#4a3020');ell(p,16,20,11,9,'#2a2a30');ell(p,16,13,10,3,'#3a3a40');ell(p,16,13,8,2,'#6aa84f');ell(p,13,12,2,1,'#9ad870');
  ell(p,16,35,8,3,'#ff7a2a');ell(p,16,36,5,2,'#ffd27a');for(const x of [9,15,21])p(x,37,4,2,'#5a3420');ell(p,20,6,2,2,'#c8c8c844');ell(p,14,3,2,2,'#c8c8c833')}});
movel('potes_ervas',{nome:'Prateleira de ervas',w:2,h:1,sh:58,conf:0,acao:'txt',d:'Potes de vidro com etiqueta escrita à mão: alecrim, boldo, arruda, espinheira-santa.',spr:(g,p)=>{p(2,0,60,58,WE.d);p(5,3,54,52,WE.k);for(const y of [4,22,40]){p(5,y+14,54,3,WE.m);for(let k=0;k<5;k++){const x=7+k*10;p(x,y+3,8,11,'#cfe0d8');p(x,y+3,8,1,'#ffffff');p(x+1,y+6,6,8,['#6aa84f','#a8b84a','#4e7a3a','#8aa86a','#c8a040'][(k+y)%5]);p(x+1,y+1,6,2,'#8a5a3a');p(x+2,y+9,4,2,'#f4efe4')}}}});
movel('boia',{nome:'Boia salva-vidas',tipo:'parede',w:1,h:1,sh:30,conf:0,acao:'txt',d:'Salvou dois turistas e um cachorro. O Seu Nonato conta essa história toda semana.',spr:(g,p)=>{for(let a=0;a<6.3;a+=.05){for(let r=7;r<=11;r++)p(16+Math.cos(a)*r|0,15+Math.sin(a)*r|0,1,1,((a/1.57)|0)%2?'#f4efe4':'#e85a2a')}p(15,1,2,3,'#c8a070')}});
movel('caixa_peixe',{nome:'Caixa de peixe',w:1,h:1,sh:30,conf:0,acao:'txt',d:'Gelo e três tainhas do dia. Vão virar caldo à noite.',spr:(g,p)=>{box69(p,1,12,30,16,{l:'#c8a070',m:'#9a7448',d:'#6a4a28'});p(3,10,26,4,'#e8f4f8');for(const[x,y]of[[5,7],[13,6],[20,8]]){ell(p,x+4,y+3,5,2,'#9ab0c0');ell(p,x+4,y+2,4,1,'#c8d8e4');p(x,y+2,2,3,'#7a90a0');p(x+7,y+2,1,1,'#1e1e24')}}});
for(const k of ['recepcao','quadro_chaves','escada_p','viola_davi','altar','cruz_parede','castical','banco_igreja','maquina_costura','manequim','rolos_tecido','mesa_corte','maca','armario_rem','balanca_vet','cartaz_vacina','caixa_transporte','banco_espera','lousa_grande','mesa_prof','carteira','globo','guiche','malas','lencol_movel','caixas','placa_vende','carta_antiga','bancada_lab','cartaz_aves','herbario','mesa_campo','centrifuga','colmeia','fumigador','cordas','mochila_jaco','mesa_mapas','capacete','caldeirao','potes_ervas','boia','caixa_peixe']){ITEMS[k]=ITEMS[k]||{nome:MOV[k].nome,movel:1};DESC[k]=DESC[k]||MOV[k].d;try{iconeMovel(k)}catch(e){}}

/* ---------- os cômodos ---------- */
const SAIDA69={vila:()=>VILA,mata:()=>MATA,serra:()=>SERRA,litoral:()=>LIT};
const ROOMS69={
  pousada:{nome:'Pousada da Serra',dono:'marina',saida:'vila',w:11,h:7,piso:'taco',parede:'creme',porta:5,jan:[3,8],cort:['#d8584a','#b8402f'],spot:[5.5,1.7],abre:[360,1320],
    moveis:[['escada_p',0,0],['quadro_chaves',4,-1],['relogio',7,-1],['quadro_serra',2,-1],['recepcao',4,2],['lareira',9,0],['poltrona',8,1],['viola_davi',10,2],['mesa_toalha',1,4],['cadeira',0,4],['cadeira',3,4],['sofa',8,5],['tapete_retalho',4,4],['vaso_samambaia',10,6],['vaso_hortensia',0,6]],
    ola:'Cheiro de café e lenha. No balcão, uma plaquinha: "Café da tarde para quem chega cansado da estrada."'},
  capela:{nome:'Capela de Santo Antônio',dono:'inacio',saida:'vila',w:9,h:8,piso:'ladrilho',parede:'caiada',porta:4,jan:[2,6],cort:null,spot:[4.5,1.75],abre:[360,1200],
    moveis:[['altar',3,0],['cruz_parede',4,-1],['vitral',1,-1],['vitral',7,-1],['castical',1,0],['castical',7,0],['banco_igreja',0,3],['banco_igreja',5,3],['banco_igreja',0,5],['banco_igreja',5,5],['vaso_hortensia',0,7],['vaso_hortensia',8,7]],
    ola:'Silêncio e luz colorida dos vitrais no chão. Tem um caderno de pedidos ao lado da porta.'},
  atelie:{nome:'Ateliê de Costura da Luzia',dono:'luzia',saida:'vila',w:9,h:7,piso:'madeira',parede:'floral',porta:4,jan:[2,6],cort:['#e88ab0','#d070a0'],spot:[5.5,1.7],abre:[480,1080],
    moveis:[['maquina_costura',0,0],['manequim',3,0],['manequim',4,0],['rolos_tecido',7,0],['colcha_vila',0,-1],['bastidor_luzia',5,-1],['mesa_corte',2,3],['cadeira',1,3],['cesta',8,4],['poltrona',8,3],['tapete_retalho',3,5],['vaso_violeta',0,6]],
    ola:'Retalhos de todas as cores pelo chão e o barulho ritmado da máquina de pedal.'},
  clinica:{nome:'Clínica Veterinária',dono:'rafael',saida:'vila',w:9,h:7,piso:'ladrilho',parede:'verde',porta:4,jan:[2,6],cort:['#f4efe4','#d8d4c8'],spot:[2.5,1.75],abre:[420,1080],
    moveis:[['maca',1,0],['balanca_vet',4,0],['armario_rem',7,0],['cartaz_vacina',3,-1],['relogio',5,-1],['caixa_transporte',0,3],['caixa_transporte',0,4],['banco_espera',6,4],['vaso_samambaia',8,6],['balde_zinco',3,4]],
    ola:'Cheiro de sabão de coco e um latido baixinho vindo da caixa de transporte.'},
  escola:{nome:'Escolinha Rural Oliveira',dono:null,saida:'vila',w:10,h:7,piso:'tabua',parede:'verde',porta:5,jan:[1,8],cort:['#f2cf3a','#d8b030'],abre:[420,1020],semana:1,
    moveis:[['lousa_grande',3,-1],['desenho_tete',0,-1],['desenho_bia',9,-1],['mesa_prof',4,1],['globo',0,0],['estante',8,0],['carteira',1,3],['carteira',3,3],['carteira',6,3],['carteira',8,3],['carteira',1,5],['carteira',3,5],['carteira',6,5],['carteira',8,5]],
    ola:'Carteiras enfileiradas, cheiro de giz e de merenda. Na lousa, a lição de hoje.'},
  estacao:{nome:'Estação da Oliveira',dono:null,saida:'vila',w:11,h:7,piso:'pedra',parede:'lambri',porta:5,jan:[3,9],cort:null,abre:[360,1260],
    moveis:[['guiche',4,0],['relogio',2,-1],['foto_estacao',0,-1],['mapa_rotas',7,-1],['trem_modelo',0,1],['malas',10,1],['banco_espera',1,4],['banco_espera',8,4],['lampiao_bento',0,6],['vaso_samambaia',10,6]],
    ola:'O relógio da estação ainda funciona. O Seu Zeca dá corda nele toda manhã.'},
  casaV:{nome:'Casa azul',dono:null,saida:'vila',w:9,h:7,piso:'tabua',parede:'caiada',porta:4,jan:[2,6],cort:null,
    moveis:[['lencol_movel',0,0],['lencol_movel',6,0],['placa_vende',4,-1],['caixas',8,3],['caixas',8,4],['caixas',0,4],['carta_antiga',3,3],['balde_zinco',2,5]],
    ola:'A porta não estava trancada. Lá dentro, móveis cobertos e o cheiro de casa fechada.'},
  casa_ana:{nome:'Estação de pesquisa da Ana',dono:null,saida:'mata',w:8,h:6,piso:'tabua',parede:'verde',porta:4,jan:[1,5],cort:['#6aa84f','#4e8f2e'],abre:[420,1140],
    moveis:[['bancada_lab',0,0],['cartaz_aves',3,-1],['herbario',6,-1],['cama_simples',6,0],['mesa_campo',3,3],['cadeira',2,3],['cesto_mata',0,4],['vaso_samambaia',7,5]],
    ola:'Microscópio, cadernos e penas por toda parte. Um bilhete na porta: "Volto já. Não alimente o quati."'},
  casa_julia:{nome:'Apiário da Júlia',dono:null,saida:'serra',w:8,h:6,piso:'madeira',parede:'creme',porta:4,jan:[2,5],cort:['#f2cf3a','#d8b030'],abre:[420,1080],
    moveis:[['centrifuga',0,0],['colmeia',2,0],['colmeia',3,0],['colmeia_quadro',1,-1],['potes_mel',5,0],['potes_mel',6,0],['fumigador',7,0],['mesa',3,3],['banquinho',2,3],['cesta',7,4]],
    ola:'Tudo aqui gruda um pouquinho. O zumbido das colmeias lá fora entra pela janela.'},
  casa_jaco:{nome:'Cabana do Seu Jacó',dono:'jaco',saida:'serra',esp:1,w:9,h:7,piso:'tabua',parede:'lambri',porta:4,jan:[2,8],cort:['#b8452f','#8a3020'],spot:[4.5,1.7],
    moveis:[['lareira',0,0],['cama_simples',7,0],['mapa_serra',3,-1],['cordas',5,-1],['cajado_jaco',6,-1],['mesa',3,3],['cadeira',2,3],['cadeira',5,3],['mochila_jaco',8,4],['toras',0,4],['tapete_listrado',3,5]],
    ola:'Cheiro de lenha e de café de coador. Na parede, o mapa da serra cheio de trilhas a lápis.'},
  casa_iris:{nome:'Base de pesquisa da Íris',dono:'iris',saida:'serra',esp:1,w:8,h:6,piso:'pedra',parede:'caiada',porta:4,jan:[1,6],cort:null,spot:[3.5,1.7],
    moveis:[['mesa_mapas',0,0],['capacete',3,-1],['quadro_mapa',4,-1],['drusa_ametista',3,0],['geodo',4,0],['cama_simples',6,0],['estante',0,3],['cadeira',3,3],['lampiao_bento',7,4]],
    ola:'Pedras em todo canto, cada uma com uma etiqueta. Uma drusa de ametista brilha na prateleira.'},
  casa_jurema:{nome:'Casa da Dona Jurema',dono:'jurema',saida:'mata',esp:1,w:9,h:7,piso:'terra',parede:'caiada',porta:4,jan:[2,8],cort:['#6aa84f','#4e8f2e'],spot:[4.5,1.7],
    moveis:[['fogao',0,0],['caldeirao',3,0],['potes_ervas',5,0],['cama_simples',7,0],['ervas_secando',0,-1],['filtro_ervas',4,-1],['mesa',3,3],['banquinho',2,3],['cesto_mata',8,4],['cesto_mata',0,4],['vaso_violeta',8,6]],
    ola:'Ramos de erva secando no teto e um caldeirão borbulhando baixinho.'},
  casa_nonato:{nome:'Casa do Seu Nonato',dono:'nonato',saida:'litoral',esp:1,w:9,h:7,piso:'tabua',parede:'azul',porta:4,jan:[3,6],cort:['#5a9ad0','#2f6f8a'],spot:[5,1.7],
    moveis:[['fogao',0,0],['caixa_peixe',3,0],['aquario',4,0],['cama_simples',7,0],['rede_parede',1,-1],['remo_nonato',4,-1],['boia',8,-1],['mesa',3,3],['cadeira',2,3],['cadeira',5,3],['barco_garrafa',8,4],['cesta',0,4]],
    ola:'Rede de pesca na parede, cheiro de maresia e uma boia que já salvou gente.'}};
for(const id in ROOMS69)ROOMS[id]=Object.assign({b:id,spot:[0,0]},ROOMS69[id]);
/* ---------- regras da porta ---------- */
const dono69=id=>NPCS.find(n=>n.id===id);
function podeEntrar69(id){const R=ROOMS69[id];
  if(R.esp){const n=dono69(R.dono),A=S.amigos[R.dono]||{pts:0};
    if(!espEmCasa(R.dono)){toast('A porta está fechada. Não tem ninguém em casa agora.');return false}
    if((S.min<420||S.min>=1200)&&cor(A.pts)<5){toast('Já é tarde pra bater na porta. Só amigos de verdade entram a essa hora (5 ♥).');return false}
    return true}
  if(R.semana&&dSem()>=5){toast('Fim de semana, portão fechado. Tem desenho de giz no chão do pátio.');return false}
  if(R.abre){const A=R.dono?(S.amigos[R.dono]||{pts:0}):{pts:0},amigo=R.dono&&NST[R.dono]&&NST[R.dono].inside&&cor(A.pts)>=5;
    if((S.min<R.abre[0]||S.min>=R.abre[1])&&!amigo){toast(R.fechado||'Fechado agora. Volte no horário de funcionamento.');return false}}
  return true}
{const _pe=podeEntrar;podeEntrar=function(id){if(ROOMS69[id])return podeEntrar69(id);return _pe.apply(this,arguments)}}
{const _iv=interagirVila;interagirVila=function(b,tx,ty){if(ROOMS69[b.id]&&ROOMS69[b.id].saida==='vila'){entrar(b.id);return}return _iv.apply(this,arguments)}}
{const _tc=tocarCasaEsp;tocarCasaEsp=function(b){if(ROOMS69[b.id]){entrar(b.id);return}return _tc.apply(this,arguments)}}
/* primeira visita: uma frase sobre o lugar */
{const _en=entrar;entrar=function(id){const r=_en.apply(this,arguments);try{const R=ROOMS69[id];if(R&&!S.flags['v69_'+id])setTimeout(()=>{if(MAP.interior&&MAP.id===id){S.flags['v69_'+id]=1;toast(R.ola)}},700)}catch(e){}return r}}
/* sair: volta pra porta certa, no mapa certo */
{const _sa=sair;sair=function(){if(!MAP||!MAP.interior||!ROOMS69[MAP.id])return _sa.apply(this,arguments);if(ENTRANDO)return;ENTRANDO=true;const R=ROOMS69[MAP.id],id=MAP.id,f=$('fade');f.classList.add('show');sfx('abrir');
  setTimeout(()=>{const M=SAIDA69[R.saida](),L=M===VILA?VILA.build:(M.build||[]),b=L.find(b=>b.id===id);MAP=M;S.mapa=R.saida;
    if(b){S.px=(b.x+(b.w>>1))*TS+8;S.py=(b.y+b.h)*TS+12}else{S.px=(M.W||MW)/2*TS;S.py=(M.H||MH)/2*TS}
    S.dir='down';P.target=null;P.decor=false;P.ghost=null;snapCam=true;hud();setTimeout(()=>{f.classList.remove('show');ENTRANDO=false},140)},300)}}
/* ações novas dos móveis */
{const _am=acaoMovel;acaoMovel=function(m){const d=MOV[m.id];if(!d||!d.acao||!d.acao.startsWith('c69_'))return _am.apply(this,arguments);
  if(d.acao==='c69_cafe'){if(S.flags.cafe69===S.dia){toast('Você já tomou o café da tarde hoje. Volte amanhã.');return}
    if(S.dinheiro<25){toast('Café com bolo de fubá: 25 de ouro. Falta dinheiro.');return}
    S.dinheiro-=25;S.flags.cafe69=S.dia;S.energia=Math.min(energiaMax()+bonusConforto(),S.energia+35);toast('Café passado na hora e bolo de fubá quentinho. +35 de energia.');sfx('pop');hud();return}
  if(d.acao==='c69_vela'){if(S.flags.vela69===S.dia){toast('A sua vela de hoje já está acesa.');return}S.flags.vela69=S.dia;toast('Você acendeu uma vela e ficou um tempo em silêncio. O dia pareceu mais leve.');sfx('pop');return}
  if(d.acao==='c69_lousa'){const L=['Lição de hoje: as quatro estações e o que se planta em cada uma.','Lição de hoje: contas de dividir. Exemplo na lousa: 12 morangos para 4 amigos.','Lição de hoje: os rios da serra e para onde vai a água da chuva.','Lição de hoje: ditado. A primeira palavra é "araucária".'];toast(L[S.dia%L.length]);return}
  if(d.acao==='c69_carteira'){const L=['Alguém riscou um coração com iniciais no tampo.','Tem um chiclete velho grudado embaixo. Melhor não mexer.','Na gaveta, um desenho de cavalo e um bilhete: "Teté, me empresta a borracha?"'];toast(L[(m.x+m.y)%L.length]);return}}}
/* quem mora fora da vila aparece em casa sempre que está em casa */
{const _sp=spotNPC;spotNPC=function(){const M=MAP;if(M&&M.interior&&ROOMS69[M.id]&&ROOMS69[M.id].esp){const R=ROOMS69[M.id];return espEmCasa(R.dono)?[(M.ox+R.spot[0])*TS,(M.oy+R.spot[1])*TS]:null}return _sp.apply(this,arguments)}}
/* conserto: as casas do Jacó, da Íris, da Jurema e do Nonato nunca entravam na lista de construções
   (o apiário da Júlia chegava antes e enganava a checagem), então não dava pra bater na porta delas */
{const falta69=()=>ESPS.some(id=>{const C=CASAS_ESP[id],M=C&&C.mapa();return M&&M.build&&!M.build.some(b=>b.id==='casa_'+id)});
  try{if(falta69())montarCasasEsp()}catch(e){}
  const _u=update;update=function(dt){_u.apply(this,arguments);try{if(!S._c69||S._c69<performance.now()){S._c69=performance.now()+2000;if(falta69())montarCasasEsp()}}catch(e){}}}
