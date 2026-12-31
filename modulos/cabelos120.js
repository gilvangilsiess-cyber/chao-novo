/* ================= CABELOS 120: cabeça na proporção certa, muitos penteados, cores e mechas =================
   Cada quadro: corpo + cabeça redesenhada (pele) + rosto original + cabelo + chapéu. Só roda ao mudar o visual. */
const NOVAS_CORES120={escuro:['#1c0e08','#2e180c','#462614','#5e3620','#7c4c30'],claro:['#5a3418','#86522a','#b07a42','#cc9a5e','#e8c08a'],mel:['#6a3e10','#9a6018','#c88a28','#e4ae48','#f8d47c'],
  platinado:['#94845e','#c0b286','#e2d8b0','#f4eed0','#fffdf0'],acaju:['#2e0a10','#4e121a','#741e26','#9a3434','#c25a4c'],vermelho:['#4a0808','#861010','#c01c1c','#e8433a','#ff8a72'],
  laranja:['#6a2400','#a83c00','#e46410','#fc9030','#ffbc68'],pink:['#70063e','#b01064','#ea2a8c','#ff66b0','#ffaad6'],lavanda:['#564a80','#7e70ac','#aa9cd8','#ccc0f0','#ece6ff'],
  marinho:['#080c24','#101a40','#1c2c64','#30468c','#506cb4'],ciano:['#044a60','#087694','#14aac8','#50d2e6','#a6f0f8'],verde:['#0c3a10','#14601c','#269030','#50bc4c','#96e480'],
  prata:['#484c5a','#6c7282','#9298a8','#bac0ce','#e2e6ee']};
Object.assign(VIS.cabelo,NOVAS_CORES120);
Object.assign(NOMES_OP.cabelo,{escuro:'Castanho escuro',claro:'Castanho claro',mel:'Mel',platinado:'Platinado',acaju:'Acaju',vermelho:'Vermelho',laranja:'Laranja',pink:'Pink',lavanda:'Lavanda',marinho:'Azul-marinho',ciano:'Ciano',verde:'Verde',prata:'Prata'});
NOMES_OP.cor2=NOMES_OP.cabelo;NOMES_OP.mecha={nenhuma:'Sem mechas',pontas:'Pontas coloridas',mechas:'Mechas'};

/* ---------- formas: [linha inicial, linhas...]; 10 letras = metade espelhada, mais que isso = desenho inteiro (colunas 2 a 21)
   # cabelo · d fio escuro · h fio claro ---------- */
const T120=(y,...r)=>[y,r];
/* de frente (por cima do rosto) */
const F120={
 cap:T120(9,'......####','....######','...#######','...#######','...###.#d#','...##.....','...#......'),
 capL:T120(9,'......####','....######','...#######','...#######','...####d##','...##..#..','...##.....','...##.....','...#......'),
 tigela:T120(9,'......####','....######','...#######','..########','..########','..##d#d#d#','..##......','..##......','..##......','...#......'),
 meio:T120(9,'......####','....#####d','...######d','..#######d','..######..','..####....','..###.....','..##......','..##......','..##......','...#......'),
 raspado:T120(10,'.....#####','....######','....######','....##....','....#.....'),
};
/* de costas */
const U120={
 curto:T120(9,'......####','....######','...#######','...#######','...#######','...#######','...#######','...###d###','....######','.....##.##'),
 medio:T120(9,'......####','....######','...#######','..########','..########','..########','..########','..########','..########','..########','..########','...#######','...###d###','....##..##'),
};
/* de lado (olhando pra direita) */
const R120={
 cap:T120(9,'......########','....###########','...#############','...#############','...######.##d#','...#####','...####.','...###','...###','....##','.....#'),
 medio:T120(9,'......########','....###########','...#############','..##############','..########.##d#','..#######','..######','..######','..######','..#####','..#####','...####','...###.'),
};
const E0={down:[],up:[],right:[],db:[],rb:[]};
/* cada estilo: down/up/right = por cima; db/rb = por trás do corpo */
const EST120={};const est120=(k,nome,o)=>{EST120[k]=Object.assign({},E0,o);NOMES_OP.penteado[k]=nome};
const longo120=(y0,n,larg)=>{const r=[];for(let i=0;i<n;i++){const w=i<n-2?larg:larg-1-(i-(n-2));r.push('.'.repeat(10-w)+'#'.repeat(w))}return T120(y0,...r)};
/* costas compridas: topo redondo, fios descendo e pontas arredondadas */
const costas120=n=>{const r=['......####','....######','...##h####','..##h#####','..#h##d###'];for(let i=0;i<n-1;i++)r.push(['..#h##d###','..##h##d##','..##h##d##','..#h##d###'][i%4]);
  r.push('...#h##d##','...##d###d','....##d###','.....##.##');return T120(9,...r)};
const lado120=(x,y,...r)=>T120(y,...r.map(s=>('.'.repeat(x)+s).padEnd(11,'.')));
/* ---- curtos ---- */
est120('curto','Curto moderno',{down:[F120.cap],up:[U120.curto],right:[R120.cap]});
est120('degrade','Degradê',{down:[T120(9,'......####','.....#####','....###h##','....######','....#..##d'),T120(14,'....d.....','....d.....')],up:[T120(9,'......####','.....#####','....######','....######','....######','....dddddd','....dddddd','.....ddddd')],right:[T120(9,'.....#########','....###########','....############','....########.##','....dddd','....dddd','....ddd','.....dd')]});
est120('topete','Topete',{down:[F120.raspado,T120(7,'..........####......','.......##hh#####....','......###h#######...','.....##########d#...','....##########d##...','....######ddd####...','....##.........##...','....#...........#...')],up:[U120.curto,T120(7,'........####','......########')],right:[R120.cap,T120(7,'...........####.','.........##hh###','........########','.......#########')]});
est120('arrepiado','Arrepiado',{down:[F120.cap,T120(7,'....#.....#...#.....','....##...###.###....','...#####.#########..')],up:[U120.curto,T120(7,'....#.....#...#..#..','....##...###.##.##..','...#####.########...')],right:[R120.cap,T120(7,'.....#...#...#....','....###.###.###...','...############...')]});
est120('lateral','Franja lateral',{down:[T120(9,'......########......','....############....','...##############...','..################..','..############dd##..','..#########dd...##..','..#####dd.......##..','..###...........#...','..##................','...#................')],up:[U120.curto],right:[R120.cap,T120(12,'...........######','...........#####.','............##...')]});
est120('tigela','Franja reta',{down:[F120.tigela],up:[U120.medio],right:[R120.medio,T120(12,'........########','........##d#d##')]});
est120('cacheado','Cacheado',{down:[T120(8,'.....#.##.','....######','...###h###','..#h######','..####h###','...##..##.','..##......','..#h......','...#......')],up:[T120(8,'.....#.##.','....######','...##h###h','..########','..#h###h##','..########','..##h###h#','..########','...##h####','....######','.....#..#.')],right:[T120(8,'......##.##.#','....##########','...##h###h####','..#############','..#h###h###h###','..########.#.#','..##h###','..######','..#h##','...####','....##')],crespo:1});
est120('moicano','Moicano',{down:[F120.raspado,T120(6,'.......#.#','.......###','.......#h#','.......###','.......#h#','.......###','.......#.#')],up:[T120(10,'....dddd##','...ddddd##','...ddddd##','...ddddd##','...ddddd##','...ddddd##','....dddd##','.....ddd.#'),T120(7,'.........#','........##','........##')],right:[T120(11,'....dddddddddd','...ddddddddddd','...dddddd','...ddddd','...dddd','...ddd','....dd'),T120(7,'......#..#..#..','.....##.##.###..','....############','...###########..','....###.........')]});
est120('raspado','Raspado',{down:[F120.raspado],up:[T120(10,'.....#####','....######','....######','....######','....######','....######','....######','.....#####')],right:[T120(10,'.....##########','....###########','....########','....#####','....####','....###','....###','.....#')],fino:1});
est120('black','Black power',{down:[T120(6,'.......###','.....#####','...#######','..########','.#########','.#########','.####.....','.###......','.##.......','.##.......','.##.......','..#.......')],up:[T120(6,'.......###','.....#####','...#######','..########','.#########','.#########','.#########','.#########','.#########','.#########','..########','...#######','....######','......####')],right:[T120(6,'.........####','......##########','....##############','..###############','.###############','.##############','.############..','.#########','.########','.########','..######','...#####','....###')],crespo:1});
est120('samurai','Coque samurai',{down:[F120.raspado,F120.cap,T120(6,'.........#','........##','........##','.........d')],up:[U120.curto,T120(6,'........##','.......#h#','.......###','........dd')],right:[R120.cap,lado120(3,7,'.##','#h##','####','.dd')]});
est120('surfista','Surfista',{down:[F120.meio],db:[longo120(17,6,8)],up:[U120.medio,T120(23,'....###.##')],right:[R120.medio]});
est120('cabeludo','Cabeludo',{down:[F120.meio],db:[longo120(16,9,8)],up:[costas120(11)],right:[R120.medio],rb:[lado120(1,16,'#######','#######','#######','#######','#######','######','#####','.###')]});
est120('rabicho','Rabicho',{down:[F120.cap],up:[U120.curto,T120(18,'........ee','.......#h#','.......#h#','........##','.........#')],right:[R120.cap,lado120(2,15,'.##e','###e','##','##','#')]});
est120('dreads','Dreads',{down:[T120(8,'.....#.#.#','....######','...#d#d#d#','..#d#d#d#d','..#d#d..d.','..#d#.....','..#d#.....','..#d#.....','..#.#.....','..#.#.....','..#.......')],up:[T120(8,'.....#.#.#','....######','...#d#d#d#','..#d#d#d#d','..#d#d#d#d','..#d#d#d#d','..#d#d#d#d','..#d#d#d#d','..#d#d#d#d','..#d#d#d#d','..#d#d#d#d','..#.#d#d#d','..#.#.#.#d','....#.#.#.')],right:[T120(8,'......#.#.#.#','....##########','...#d#d#d#d#d#','..#d#d#d#d#d#d#','..#d#d#d#.d.d.','..#d#d#d#','..#d#d#d','..#d#d#d','..#d#d#d','..#d#d#d','..#.#d#','..#.#.#','....#')]});
/* ---- compridos e presos ---- */
est120('solto','Solto liso',{down:[F120.meio],db:[longo120(17,9,8)],up:[costas120(10)],right:[R120.medio],rb:[lado120(1,17,'#######','#######','#######','#######','#######','######','.####')]});
est120('comprido','Longo ondulado',{down:[F120.capL],db:[T120(15,'..########','..########','..########','.########.','.########.','..########','..########','.#########','.########.','..#######.','...######.','....###...')],up:[costas120(9),T120(19,'.##','.##','..#','.##','##','.##')],right:[R120.medio],rb:[lado120(0,17,'.########','.########','########','########','.########','.########','########','######','.####')]});
est120('franjao','Longo com franja',{down:[F120.tigela],db:[longo120(16,11,8)],up:[costas120(12)],right:[R120.medio,T120(12,'........########','........##d#d##')],rb:[lado120(1,17,'#######','#######','#######','#######','#######','#######','######','######','.####')]});
est120('chanel','Chanel',{down:[F120.tigela,T120(16,'..###','..###','..###','..####','...###')],up:[U120.medio,T120(22,'...#######')],right:[R120.medio,T120(20,'..######','..######','...####')]});
est120('bob','Bob ondulado',{down:[F120.meio,T120(17,'.###','.###','.####','.####','..###','..##.')],up:[U120.medio,T120(20,'.#########','.#########','..##d###d#','...#######')],right:[R120.medio,T120(19,'.#######','.#######','..######','...####')]});
est120('pixie','Pixie',{down:[T120(9,'......########......','....############....','...##############...','..################..','..##########dd####..','..#######dd.....##..','..###dd.........##..','..##.............#..','..##................')],up:[U120.curto,T120(18,'....##..##')],right:[R120.cap,T120(13,'......#######.#','.....####..##..','.....##','......#')]});
const rabo120=lado120(0,11,'...##','..####','.#####','.####','####','###','####','####','.###','.###','..##','..#');
est120('rabo','Rabo de cavalo',{down:[F120.capL],db:[lado120(14,10,'..###.','.####.','.#####','..#hh#','..#h##','..#h##','..##d#','..##d#','..###.','...##.')],up:[U120.curto,T120(13,'........ee'),T120(14,'.......#h#','......#hh#','......#h##','......#h##','......##d#','......##d#','.......###','.......##d','........##','.........#')],right:[R120.cap,lado120(5,12,'ee','ee')],rb:[lado120(0,11,'...###','.#####','.#hh##','#hh###','#h####','#h###','##d##','##d##','.####','.###','..##')]});
est120('lateralrabo','Rabo de lado',{down:[F120.meio,lado120(14,16,'ee','ee'),lado120(13,18,'.####','.#hh##','#hh###','#h####','##d###','.##d##','.####.','..##..')],up:[U120.curto,lado120(4,16,'ee','ee'),lado120(2,18,'.####','##hh#.','###hh#','####h#','###d##','##d##.','.####.','..##..')],right:[R120.cap,lado120(8,17,'ee','ee'),lado120(6,19,'.###','#hh#','#h##','#h##','##d#','.##.')]});
const tr120=(x,y)=>lado120(x,y,'o32o','o23o','.11.','o32o','o23o','.11.','o32o','o23o','.ee.','o22o','.oo.');
est120('trancas','Duas tranças',{down:[F120.meio,T120(17,'..##','..#h','..##','..##','..#h','..##','..##','..#h','..dd','...#')],up:[U120.curto,tr120(3,17),tr120(13,17)],right:[R120.cap,tr120(4,18)]});
est120('trancalado','Trança lateral',{down:[F120.capL,tr120(14,17)],up:[U120.curto,tr120(9,18)],right:[R120.cap],rb:[tr120(2,16)]});
est120('boxbraids','Box braids',{down:[T120(8,'.....#####','....#d#d#d','...#d#d#d#','..#d#d#d#d','..#d#d..#.','..#d#.....','..#d......','..#d......','..#d......')],db:[T120(17,'..#d#d#d##','..#d#d#d##','..#d#d#d##','..#d#d#d##','..#d#d#d##','..#d#d#d##','..#d#d#d##','..#d#d#d##','..#.#.#.##','..#.#.#...')],up:[T120(8,'.....#####','....#d#d#d','...#d#d#d#','..#d#d#d#d','..#d#d#d#d','..#d#d#d#d','..#d#d#d#d','..#d#d#d#d','..#d#d#d#d','..#d#d#d#d','..#d#d#d#d','..#d#d#d#d','..#d#d#d#d','..#d#d#d#d','..#d#d#d#d','..#d#d#d#d','..#d#d#d#d','..#.#.#.#.')],right:[T120(8,'......#######','....##d#d#d#d#','...#d#d#d#d#d#','..#d#d#d#d#d#d#','..#d#d#d#..#.#','..#d#d#d#','..#d#d#d','..#d#d#d','..#d#d#d')],rb:[T120(17,'..#d#d#d','..#d#d#d','..#d#d#d','..#d#d#d','..#d#d#d','..#d#d#','..#d#d#','..#d#d#','..#.#.#')]});
/* maria-chiquinha: duas mechas cheias, com volume e elástico na cor do enfeite (e = elástico) */
const chq120=['..###.....','.####.....','#####.....','#hh##.....','#h###.....','#h##......','##d#......','##d##.....','.####.....','..##......'];
const lac120=['...ee.....','...ee.....'];
const chqL120=lado120(1,13,'...###','.#####','######','#hh###','#h###','#h###','##d##','##d###','.####','..##');
est120('chiquinha','Maria-chiquinha',{down:[F120.capL,T120(13,...lac120)],db:[T120(13,...chq120)],up:[U120.curto,T120(13,...chq120),T120(13,...lac120)],right:[R120.cap,lado120(5,13,'ee','ee')],rb:[chqL120]});
est120('doiscoques','Dois coques',{down:[F120.meio,T120(7,'...###....','..#h###...','..#####...','...#dd....')],up:[U120.curto,T120(7,'...###....','..#h###...','..#####...','...#dd....')],right:[R120.cap,lado120(3,7,'.###','#h###','#####','.ddd')]});
est120('coque','Coque alto',{down:[F120.capL,T120(6,'........##','.......#h#','.......###','........##','........dd')],up:[U120.curto,T120(6,'........##','.......#h#','.......###','.......###','.......ddd')],right:[R120.cap,lado120(3,7,'.###','#h###','#####','.###')]});
est120('meiopreso','Meio preso',{down:[F120.meio,T120(8,'........##','.......###','........dd')],db:[longo120(17,8,8)],up:[costas120(10),T120(8,'........##','.......###','.......###','.......ddd')],right:[R120.medio,lado120(2,8,'.##','###','.dd')],rb:[lado120(1,17,'#######','#######','#######','#######','######','######','.####')]});
est120('cacheadao','Cachos longos',{down:[T120(8,'.....#.##.','....######','...##h####','..####h##.','.###h#....','.####.....','.#h##.....','.###......','..##......')],db:[T120(16,'.##h######','.#####h###','##h#######','.###h##h##','.#########','##h###h###','.####h####','.#h#######','..###.##h#','...#...#..')],up:[T120(8,'.....#.##.','....######','...##h###h','..########','.##h###h##','.#########','.###h###h#','##########','.#h###h###','.#########','##h###h###','.#########','.###h###h#','##########','.##h###h##','.#########','..###h###.','...##..#..')],right:[T120(8,'......##.##.#','....##########','...##h###h####','..#############','.##h###h###h###','.########.#.#','.###h###','.#######','.#h####','.#####')],rb:[T120(17,'.###h##','###h###','.######','.#h###h','#######','.##h##','.#####','..#.#')],crespo:1});
est120('afrocoque','Puff alto',{down:[F120.raspado,F120.cap,T120(5,'.......###','.....##h##','.....#####','.....##h##','......####')],up:[U120.curto,T120(5,'.......###','.....##h##','.....#####','.....##h##','......dddd')],right:[R120.cap,lado120(2,6,'..####','.#h####','###h###','.#####','..ddd')],crespo:1});
const PENT120={menino:['curto','degrade','topete','lateral','arrepiado','tigela','cacheado','black','moicano','raspado','surfista','cabeludo','samurai','rabicho','dreads'],
  menina:['solto','comprido','franjao','bob','chanel','pixie','rabo','lateralrabo','trancas','trancalado','boxbraids','chiquinha','doiscoques','coque','meiopreso','cacheadao','cacheado','black','afrocoque','dreads']};
PENT47.menino=PENT120.menino;PENT47.menina=PENT120.menina;

/* ---------- pintura ---------- */
let ENF120=null,CORTE120=0;
/* cabeça sem cabelo: linhas [y, de, até] em colunas do boneco */
const CRANIO={down:[[11,8,15],[12,7,16],[13,6,17],[14,6,17],[15,6,17],[16,6,17],[17,6,17],[18,6,17],[19,7,16],[20,8,15]],
  right:[[11,8,14],[12,7,15],[13,6,16],[14,6,17],[15,6,17],[16,6,17],[17,6,18],[18,6,18],[19,7,16],[20,9,15]]};
CRANIO.up=CRANIO.down;
function celulas(camadas,espelha){const m=new Map();for(const[y0,rows]of camadas)rows.forEach((s,j)=>{const meia=espelha&&s.length<=10;for(let i=0;i<s.length;i++){const c=s[i];if(c==='.')continue;const y=y0+j;m.set(y*32+i+2,c);if(meia)m.set(y*32+21-i,c)}});return m}
function pinta120(cv,k,v,base){const dir=k.split('_')[0],view=dir==='left'?'right':dir,esp=dir==='left',g=cv.getContext('2d'),W=cv.width,Hh=cv.height;
  const a=ancora46(base),dy=a.dy,hex=(d,i)=>'#'+[d[i],d[i+1],d[i+2]].map(n=>n.toString(16).padStart(2,'0')).join('');
  const H=VIS.cabelo[v.cabelo]||VIS.cabelo.castanho,H2=VIS.cabelo[v.cor2]||H,P=VIS.pele[v.pele]||VIS.pele.clara,forma=v.forma||'palha',menina=v.estilo==='menina';
  const orig=base.getContext('2d').getImageData(0,0,W,Hh).data;
  const cabSet=new Set(H.map(hexInt));
  /* 1. apaga a cabeça antiga */
  g.clearRect(0,0,W,(21+dy)*4);
  const C=(x,y,cor,al)=>{const X=esp?23-x:x;if(X<0||X>=W/4)return;g.globalAlpha=al==null?1:al;g.fillStyle=cor;g.fillRect(X*4,(y+dy)*4,4,4);g.globalAlpha=1};
  const Cm=(x,y,cor)=>C(x,y,cor);
  /* 2. cabeça lisa, com contorno e luz */
  const cr=CRANIO[view],mapa=new Map(cr.map(r=>[r[0],r]));
  for(const[y,x0,x1]of cr)for(let x=x0;x<=x1;x++){const ac=mapa.get(y-1),ab=mapa.get(y+1);const borda=x===x0||x===x1||!ac||x<ac[1]||x>ac[2]||!ab||x<ab[1]||x>ab[2];
    C(x,y,borda?P[1]:(view==='down'?(x<=10&&y<=17?P[3]:P[2]):view==='right'?(x>=13&&y<=17?P[3]:P[2]):P[2]))}
  if(view!=='right'){for(const x of[5,18]){C(x,16,P[2]);C(x,17,P[2]);C(x,18,P[1])}}
  else{C(10,16,P[1]);C(11,16,P[1],.6);C(10,17,P[1]);C(11,18,P[1],.6)}
  /* 3. rosto original (olhos, boca, bochecha, piscar) */
  if(view!=='up'){const[fx0,fx1]=view==='down'?[7,16]:[13,18];
    {const Y0=(15+dy)*4,im=g.getImageData(0,Y0,W,24),q=im.data;for(let y=Y0;y<Y0+24;y++)for(let X=fx0*4;X<(fx1+1)*4;X++){const x=esp?W-1-X:X,i=(y*W+x)*4;if(!(orig[i+3]>=200)||cabSet.has(orig[i]<<16|orig[i+1]<<8|orig[i+2]))continue;const j=((y-Y0)*W+x)*4;q[j]=orig[i];q[j+1]=orig[i+1];q[j+2]=orig[i+2];q[j+3]=255}g.putImageData(im,0,Y0)}
    /* sobrancelhas */
    for(const x of view==='down'?[8,9,14,15]:[14,15,16])C(x,14,H[1],.85)}
  /* rosto extra */
  const ro=v.rosto,f=(x,y,cor,w,h,al)=>{g.globalAlpha=al==null?1:al;g.fillStyle=cor;const XX=esp?(96-(x+(w||2))):x;g.fillRect(XX+a.dx*4,y+dy*4,w||2,h||2);g.globalAlpha=1};
  if(view!=='up'){const fr=view==='down';
    if(ro==='bochechas'){if(fr){f(28,74,'#ff7a8e',8,4,.5);f(60,74,'#ff7a8e',8,4,.5)}else f(68,74,'#ff7a8e',8,4,.5)}
    if(ro==='sardas')for(const[x,y]of fr?[[30,72],[34,74],[31,76],[62,72],[58,74],[63,76]]:[[68,72],[72,74],[69,76]])f(x,y,'#a8583a',2,2,.9);
    if(ro==='pinta')f(fr?62:72,80,'#3a1a10',2,2);
    if(ro==='barba')for(const[x,y]of fr?[[28,76],[30,78],[32,80],[36,82],[40,82],[44,83],[48,83],[52,82],[56,82],[60,80],[62,78],[64,76]]:[[52,76],[56,79],[60,81],[64,82],[68,81],[72,79]])f(x,y,H[1],4,3,.6);
    if(ro==='bigode'){if(fr){f(40,76,H[1],16,2);f(38,78,H[0],4,2);f(54,78,H[0],4,2)}else{f(68,76,H[1],10,2);f(76,78,H[0],3,2)}}
    if(ro==='cicatriz')for(const[x,y]of fr?[[58,62],[60,64],[62,66],[64,68],[66,70]]:[[62,62],[64,64],[66,66],[68,68]])f(x,y,'#8a2a2a',2,2)}
  if(view==='right'){const y0=(21+dy)*4,im=g.getImageData(0,y0,W,8),d=im.data;for(let i=0;i<d.length;i+=4){const px=(i/4)%W,col=(esp?W-1-px:px)>>2;if(col<=10&&d[i+3]&&d[i]<100&&d[i]>=d[i+1]&&d[i+1]>=d[i+2])d[i+3]=0}g.putImageData(im,0,y0)}
  /* 4. cabelo */
  const S0=EST120[v.penteado]||EST120.curto,coberto=forma!=='nenhum',corte=Math.max(coberto?(forma==='palha'?12:11):0,CORTE120);
  const pinta=(camadas,atras)=>{if(!camadas.length)return;const m=celulas(camadas,view!=='right');let y0=99,y1=0;for(const key of m.keys()){const y=key>>5;if(y<y0)y0=y;if(y>y1)y1=y}
    if(atras){g.save();g.globalCompositeOperation='destination-over'}
    const alt=Math.max(1,y1-y0);
    for(const[key,ch]of m){const y=key>>5,x=key&31;if(y<corte)continue;
      const t=(y-y0)/alt;let pal=H;if(v.mecha==='pontas'&&(alt>9?t>.62:t<.34))pal=H2;else if(v.mecha==='mechas'&&((x+(y>>2))%4===0))pal=H2;
      const fora=(xx,yy)=>!m.has(yy*32+xx);
      const fixo='o123'.indexOf(ch);const borda=fora(x-1,y)||fora(x+1,y)||fora(x,y+1)||fora(x,y-1);
      let cor;if(fixo>=0)cor=pal[fixo];else if(S0.fino)cor=borda?pal[1]:(x*7+y*5)%9===0?pal[1]:(t<.3?pal[3]:pal[2]);
      else if(borda)cor=pal[0];
      else if(S0.crespo){const q=(x*5+y*7+((x*y)%3))%9;cor=q<2?pal[1]:q===2&&t<.6?pal[3]:t<.3?pal[3]:t<.75?pal[2]:pal[1]}else if(ch==='d')cor=pal[1];else if(ch==='h')cor=pal[4];
      else{cor=t<.28?pal[3]:t<.72?pal[2]:pal[1];
        const rx=(x*7+y*3)%11;if(rx===0&&t<.75)cor=pal[1];
        const arco=y0+3+(Math.abs(x-11.5)>4?1:0);if(y===arco&&x>=7&&x<=13)cor=pal[x>=8&&x<=10?4:3]}
      if(ch==='e')cor=(FLOR47[v.fita]||FLOR_BASE47)[fora(x,y+1)?1:fora(x,y-1)?3:2];
      C(x,y,cor,S0.fino?.88:1)}
    if(atras)g.restore()};
  pinta(S0[view==='down'?'down':view==='up'?'up':'right'],false);
  if(view==='down')pinta(S0.db,true);else if(view==='right')pinta(S0.rb,true);
  /* 5. chapéu */
  chapeu120(cv,k,v,base,dy,C)}
function chapeu120(cv,k,v,base,dy,C){const forma=v.forma||'palha',dir=k.split('_')[0],view=dir==='left'?'right':dir,menina=v.estilo==='menina',g=cv.getContext('2d'),W=cv.width;
  const flor=(x,y)=>{const F=FLOR47[v.fita]||FLOR_BASE47;C(x-1,y,F[2]);C(x+1,y,F[2]);C(x,y-1,F[3]);C(x,y+1,F[1]);C(x,y,'#ffe27a')};
  if(forma==='nenhum'){if(menina&&view!=='up'&&!ENF120)flor(view==='right'?9:16,12);return}
  if(forma==='palha'){ /* o chapéu do desenho original, só o que é chapéu (sem cabelo nem pele) */
    const d=base.getContext('2d').getImageData(0,0,W,(14+dy)*4).data,fora=new Set([...(VIS.cabelo[v.cabelo]||VIS.cabelo.castanho),...(VIS.pele[v.pele]||VIS.pele.clara)].map(hexInt)),im=g.getImageData(0,0,W,(14+dy)*4),q=im.data;
    for(let i=0;i<d.length;i+=4){if(d[i+3]<20||fora.has(d[i]<<16|d[i+1]<<8|d[i+2]))continue;q[i]=d[i];q[i+1]=d[i+1];q[i+2]=d[i+2];q[i+3]=255}
    g.putImageData(im,0,0);return}
  const HC=CHAPEU46[v.chapeu]||CHAPEU_BASE46,ol=esc57(HC[0],.55),P=[ol,HC[1],HC[2],HC[3],HC[4]||HC[3]],fita=menina?(FLOR47[v.fita]||FLOR_BASE47):(FITA46[v.fita]||FITA_BASE46.menino);
  const x0=5,x1=18,by=13,cx=11,fr=view==='right'?1:0;
  const forma_=(rows,o)=>{const m=new Map(rows.map(r=>[r[0],r])),y0=rows[0][0],y1=rows[rows.length-1][0];for(const[y,a,b]of rows)for(let x=a;x<=b;x++){const ac=m.get(y-1);
    const borda=x===a||x===b||!ac||x<ac[1]||x>ac[2];const t=(y-y0)/Math.max(1,y1-y0);C(x,y,borda?P[0]:t<.35?P[3]:t<.8?P[2]:P[1])}};
  const dome=[[by-5,9,14],[by-4,7,16],[by-3,6,17],[by-2,5,18],[by-1,5,18]];
  if(forma==='bone'){forma_(dome);for(let x=x0+1;x<x1;x++)C(x,by-1,fita[1]);
    if(view==='down')for(let x=x0+2;x<=x1-2;x++){C(x,by,x===x0+2||x===x1-2?ol:HC[1])}
    if(fr)for(let j=1;j<=3;j++){C(x1+j,by-2,ol);C(x1+j,by-1,HC[3]);C(x1+j,by,ol)}
    if(view==='up')for(let x=cx-1;x<=cx+2;x++)C(x,by-1,ol)}
  if(forma==='gorro'){forma_(dome);for(let x=x0;x<=x1;x++){C(x,by-1,x===x0||x===x1?ol:(x%2?HC[3]:HC[2]));C(x,by,x===x0||x===x1?ol:(x%2?HC[2]:HC[1]))}
    for(const[x,y]of[[11,7],[12,7],[10,7],[11,6],[12,6]])C(x,y,fita[Math.min(2,fita.length-1)]);C(11,5,ol);C(12,5,ol);C(9,7,ol);C(13,7,ol)}
  if(forma==='boina'){const t=view==='right'?-1:1;forma_([[by-5,8+t,15+t],[by-4,5+t,18+t],[by-3,4+t,19+t],[by-2,5+t,18+t]]);for(let x=x0+1;x<x1;x++)C(x,by-1,HC[1]);C(cx+t,by-6,ol);if(menina)flor(15+t,by-4)}
  if(forma==='bandana'){forma_(dome.slice(1));for(let y=by-3;y<=by-2;y++)for(let x=x0+2;x<x1-1;x++)if((x+y*2)%4===0)C(x,y,HC[4]||HC[3]);
    if(fr){C(4,by-1,HC[2]);C(3,by,HC[1]);C(3,by+1,ol);C(4,by,HC[2])}if(view==='up'){C(10,by,HC[2]);C(13,by,HC[2]);C(10,by+1,ol);C(13,by+1,ol)}if(menina&&view!=='up')flor(view==='right'?7:16,by-2)}}

quadro47=function(v,k,id){const e=v.estilo==='menina'?'menina':'menino',eu=EU_BASE.menino&&EU_BASE.menino[k]?EU_BASE.menino:EU_BASE[e];if(!eu||!eu[k])return null;
  const mapa=mapaDe(pares47(v,id));let fonte=eu[k];const ela=e==='menina'&&EU_BASE.menina[k]?EU_BASE.menina[k]:null;
  if(ela){const W=fonte.width,Hh=fonte.height,c=document.createElement('canvas');c.width=W;c.height=Hh;const cg=c.getContext('2d',{willReadFrequently:true});cg.drawImage(fonte,0,0);const i0=cg.getImageData(0,0,W,Hh),s=ela.getContext('2d').getImageData(0,0,W,Hh).data,y0=(23+ancora46(fonte).dy)*4;
    for(let i=y0*W*4;i<s.length;i+=4)if(s[i+3]>200&&s[i+2]>s[i]+18){i0.data[i]=s[i];i0.data[i+1]=s[i+1];i0.data[i+2]=s[i+2];i0.data[i+3]=255}cg.putImageData(i0,0,0);fonte=c}
  const base=trocaPaleta(fonte,mapa),dela=ela?trocaPaleta(ela,mapa):null;
  const cv=document.createElement('canvas');cv.width=base.width;cv.height=base.height;const g=cv.getContext('2d',{willReadFrequently:true});g.imageSmoothingEnabled=false;g.drawImage(base,0,0);
  try{if(v.forma==='palha'||!v.forma){const b2=document.createElement('canvas');b2.width=base.width;b2.height=base.height;b2.getContext('2d',{willReadFrequently:true}).drawImage(dela||base,0,0);pinta120(cv,k,v,b2)}else pinta120(cv,k,v,base)}catch(x){console.error(x)}return cv};
/* miniaturas: cabelo sem chapéu, pra ver o corte */
thumb47=function(v,prop,val){const key=[v.estilo,v.cabelo,v.cor2,v.mecha,v.pele,v.chapeu,v.fita,v.roupa,v.forma,v.penteado,v.rosto,prop,val].join('|');if(THUMB47[key])return THUMB47[key];
  const vv=Object.assign({},v,{[prop]:val});if(prop!=='forma')vv.forma='nenhum';
  const k=prop==='penteado'&&['rabo','rabicho','lateralrabo'].includes(val)?'right_parado0':'down_parado0';
  const cv=quadro47(vv,k,null);if(!cv)return'';const o=document.createElement('canvas');o.width=o.height=80;const g=o.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(cv,8,prop==='forma'?4:16,80,80,0,0,80,80);return THUMB47[key]=o.toDataURL()};
{const _v=v47;v47=function(v){const r=_v(v);if(!r.mecha)r.mecha='nenhuma';if(!r.cor2||!VIS.cabelo[r.cor2])r.cor2='pink';return r}}
/* aba Cabelo: mechas e a prévia sem chapéu */
{const _mv=montarVisual;montarVisual=function(){const semChapeu=ABA47==='cabelo',f=VIS_TMP.forma;if(semChapeu)VIS_TMP.forma='nenhum';let r;try{r=_mv.apply(this,arguments)}finally{if(semChapeu)VIS_TMP.forma=f||'palha'}
  try{const pn=document.querySelector('#visOps .pn47'),v=VIS_TMP;if(pn&&semChapeu)pn.insertAdjacentHTML('beforeend',`<div class="vrow"><b>Mechas</b><div>${['nenhuma','pontas','mechas'].map(k=>vchipH('mecha',k,v.mecha===k)).join('')}</div></div>`+
    (v.mecha!=='nenhuma'?`<div class="vrow"><b>Cor das mechas</b>${cores47('cor2',Object.keys(VIS.cabelo),k=>VIS.cabelo[k][2],v.cor2)}</div>`:''))}catch(x){console.error(x)}return r}}
/* fechou sem confirmar: volta o boneco salvo (a prévia não fica grudada) */
{const _f=fechar;fechar=function(id){const r=_f.apply(this,arguments);if(id==='mVisual')try{aplicarVisual()}catch(e){}return r}}
$('visOps').addEventListener('click',e=>{const b=e.target.closest('.vchip');if(!b)return;const g=b.dataset.g;if(g!=='mecha'&&g!=='cor2')return;e.stopImmediatePropagation();sfx('tap');VIS_TMP[g]=b.dataset.v;montarVisual()},true);
try{for(const[k,t]of Object.entries({"Curto moderno": "Modern short", "Degradê": "Fade", "Topete": "Quiff", "Arrepiado": "Spiky", "Franja lateral": "Side fringe", "Franja reta": "Straight fringe", "Cacheado": "Curly", "Moicano": "Mohawk", "Raspado": "Buzz cut", "Black power": "Afro", "Coque samurai": "Top knot", "Surfista": "Surfer", "Cabeludo": "Long mane", "Rabicho": "Tail", "Dreads": "Dreads", "Solto liso": "Loose straight", "Longo ondulado": "Long wavy", "Longo com franja": "Long with bangs", "Chanel": "Short bob", "Bob ondulado": "Wavy bob", "Pixie": "Pixie", "Rabo de cavalo": "Ponytail", "Rabo de lado": "Side ponytail", "Duas tranças": "Two braids", "Trança lateral": "Side braid", "Box braids": "Box braids", "Maria-chiquinha": "Pigtails", "Dois coques": "Space buns", "Coque alto": "High bun", "Meio preso": "Half up", "Cachos longos": "Long curls", "Puff alto": "High puff", "Castanho escuro": "Dark brown", "Castanho claro": "Light brown", "Mel": "Honey", "Platinado": "Platinum", "Acaju": "Mahogany", "Vermelho": "Red", "Laranja": "Orange", "Pink": "Hot pink", "Lavanda": "Lavender", "Azul-marinho": "Navy", "Ciano": "Cyan", "Verde": "Green", "Prata": "Silver", "Mechas": "Streaks", "Sem mechas": "No streaks", "Pontas coloridas": "Coloured tips", "Cor das mechas": "Streak colour"}))if(!(k in window.I18N.en))window.I18N.en[k]=t}catch(e){}
/* lista grande de cortes: cartões quadrados em grade e abas fixas com fundo, sem sobrepor */
document.head.insertAdjacentHTML('beforeend','<style>#visOps .ab47{background:#1f3527;z-index:6;padding:4px 0 8px}#visOps .vrow .ft47{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(68px,1fr));width:100%}#visOps .vchip.ft{border-radius:12px!important;justify-content:flex-start;min-width:0;width:100%}#visOps .vchip.ft img{width:58px;height:58px}#visOps .vchip.ft span{font-size:10.5px}</style>');
/* ---------- harmonia com os enfeites de cabeça (Status > Enfeites) ---------- */
/* os que ficavam flutuando descem até encostar no cabelo (unidades do desenho) */
const DESCE120={orelhas:1.4,chifres:1.3,tiara:2.1,espinhos:2.1,boi:.5};
{const _d=desenhaEq40;desenhaEq40=function(C,id,X,Y,dir,t,camada){return _d.call(this,C,id,X,Y+(DESCE120[id]||(COM_CHAPEU120.has(id)&&S.visual&&S.visual.forma==='nenhum'?1.7:0)),dir,t,camada)}}
const COM_CHAPEU120=new Set(['laco','flor','coroa']);/* cabem junto do chapéu */
const TAMPA120=new Set(['morango','lobo','capacete','gorro']);/* cobrem o alto da cabeça: o cabelo não vaza por cima */
{const _a=aplicaRoupa41;aplicaRoupa41=function(forca){const tela=$('mVisual'),criando=tela&&!tela.classList.contains('hide'),r=S.r40;
  const c=!criando&&r&&r.eq&&r.eq.cabeca&&r.tem&&r.tem[r.eq.cabeca]?r.eq.cabeca:null;if(c!==ENF120){ENF120=c;forca=true}
  CORTE120=c&&TAMPA120.has(c)?12:0;const sv=S.visual;if(c&&!COM_CHAPEU120.has(c))S.visual=Object.assign({},sv||visualPadrao(),{forma:'nenhum'});
  try{return _a.call(this,forca)}finally{S.visual=sv;CORTE120=0}}}
/* quem já jogava: refaz o boneco com a cabeça nova */
setTimeout(()=>{try{if(ART.ready!==false&&EU_BASE.menino.down_parado0)aplicaRoupa41(true)}catch(e){}},1500);
