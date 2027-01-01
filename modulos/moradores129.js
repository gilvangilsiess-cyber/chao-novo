
/* ===== v129 · MORADORES COM VIDA ==============================================
   Cada morador da vila passa a ter um dia com sentido: vai até um lugar, fica ali
   fazendo uma coisa que dá pra ver (rega, varre, serra, pinta, toca, borda, vende,
   joga dominó...), conversa com quem está do lado e repara em você quando passa.
   Festa, chuva, casamento e visitas continuam mandando como antes. */
const H=(h,m)=>h*60+(m||0),DIA129=()=>typeof diaAbs==='function'?diaAbs():S.dia;
/* bancos (coordenada do banco no mapa; "l" = lado em que senta) */
const bco=(x,y,l)=>[x+(l?.74:.26),y+.62];
/* [começo, fim, x, y, olhando, atividade, extra] */
VAR_POS[0]=15.4;VAR_POS[1]=11.8;
const RECREIO129={bia:[27.2,43],pedro:[36.6,43],tete:[25.6,42.6]};
const PLANO129={
 rosa:[[H(9),H(12),12.5,15.7,'down','banca',{v:'flor'}],[H(17),H(20),7.6,17.4,'left','regar']],
 antonio:[[H(18),H(20),22.4,24.7,'right','domino'],[H(20),H(22),...bco(20,13,0),'down','senta']],
 zeca:[[H(7,30),H(12),55.6,14.6,'down','jornal'],[H(14),H(17),55.6,14.6,'down','jornal'],[H(17),H(20),24.4,24.7,'left','domino']],
 lia:[[H(7),H(11),17.3,18.8,'left','pintar'],[H(11),H(14),...bco(13,19,0),'down','ler'],[H(18),H(21),29.5,12.8,'up','pintar']],
 bento:[[H(7),H(9),10.5,24.6,'right','bigorna'],[H(17),H(19),7.2,33.6,'right','bigorna2'],[H(19),H(20,20),16.3,21.8,'down','ronda'],[H(20,20),H(21,40),28.5,18.2,'down','ronda'],[H(21,40),H(23),20.3,19.4,'down','ronda']],
 tiao:[[H(17,30),H(20,30),23.3,14.4,'right','serrar']],
 marina:[[H(10),H(13),38.4,20.7,'right','regar'],[H(16),H(19),41.3,23.7,'down','cha']],
 rafael:[[H(8),H(12),6.6,8.8,'right','cuidar'],[H(12),H(13,30),...bco(15,13,0),'down','comer'],[H(18),H(21),22.7,17.8,'left','cuidar']],
 davi:[[H(11),H(14),40.3,26.8,'down','viola'],[H(14),H(16),56.4,15.4,'down','viola'],[H(18),H(21,30),16.4,16.9,'down','viola']],
 cida:[[H(10),H(13),16.6,11.7,'down','banca',{v:'doce'}],[H(15),H(18),13.8,14.6,'down','banca',{v:'doce'}]],
 inacio:[[H(8),H(11,30),35.5,9.4,'left','varrer'],[H(16),H(18,30),...bco(20,13,1),'down','ler']],
 julia:[[H(7),H(11),6.4,26.4,'left','abelha'],[H(11),H(14),12.7,18.8,'down','banca',{v:'mel'}],[H(16),H(19,30),31.2,12.8,'up','anotar']],
 beto:[[H(8),H(13),17.7,21.6,'down','banca',{v:'pastel'}],[H(16),H(20),17.7,21.6,'down','banca',{v:'pastel'}]],
 gael:[[H(7),H(11,30),50.4,13.8,'right','consertar'],[H(11,30),H(13,30),57.4,14.7,'left','espera'],[H(13,30),H(18,30),50.4,13.8,'right','consertar'],[H(18,30),H(21),...bco(52,19,0),'down','senta']],
 toninho:[[H(8,30),H(9,30),14.6,11.7,'up','carta'],[H(9,30),H(10,30),32.3,25.6,'up','carta'],[H(10,30),H(11,30),58.6,16.4,'up','carta'],[H(11,30),H(12,30),27.8,41.6,'up','carta'],[H(12,30),H(13,30),9.3,20.8,'up','carta'],[H(13,30),H(15),29.6,36.7,'up','carta'],[H(17),H(20),...bco(39,8,0),'down','jornal']],
 helena:[[H(8),H(12),36,41.6,'down','ler'],[H(15),H(18),...bco(15,13,0),'down','ler']],
 luzia:[[H(8),H(12,30),29.3,18.8,'down','bordar'],[H(14,30),H(17,30),29.3,18.8,'down','bordar'],[H(17,30),H(19,30),...bco(25,20,1),'down','bordar']],
 ana:[[H(6),H(10),42.3,8.8,'right','anotar'],[H(10),H(13),40.3,28,'right','anotar'],[H(15),H(18,30),29.3,7.8,'up','anotar'],[H(18,30),H(20,30),...bco(25,20,1),'down','anotar']],
 /* crianças: em dia de aula, escola de manhã (com recreio) */
 bia:[[H(9),H(12),16.4,17.8,'right','pular'],[H(14),H(15),41.3,25.8,'right','olhar'],[H(15),H(17),34.5,31.6,'right','bola',{k:0}],[H(17),H(19),14.3,19.8,'right','pular']],
 pedro:[[H(9),H(12),21.3,17.8,'left','piao'],[H(14),H(15),45.3,26.8,'left','olhar'],[H(15),H(17),37.5,32.4,'left','bola',{k:1}],[H(17),H(19),21.8,20.8,'left','piao']],
 tete:[[H(9),H(12),21,19.5,'down','bolha'],[H(14),H(15),16.4,18.8,'down','bolha'],[H(15),H(17),36,30.6,'right','bola',{k:2}],[H(17),H(19),16.4,18.8,'down','bolha']]};
/* v163: o pedaço da praça que fica atrás da árvore de Natal */
const atrasArvore163=(x,y)=>{try{return natal53()&&x>21.2&&x<26.3&&y>11.4&&y<17}catch(e){return false}};
const RONDA_DOM=[[31.6,9.5],[32.8,9.7],[34,9.4],[37,9.5],[38.2,9.7],[39.4,9.4],[33.4,8.9],[38,8.9]];
const SEM_SNAP={senta:1,domino:1};
const VAGA129={};let VG129=-1;
function vaga129(x,y){if(VG129!==GV3){VG129=GV3;for(const k in VAGA129)delete VAGA129[k]}const k=x+','+y;if(VAGA129[k])return VAGA129[k];
  const ok=(a,b)=>livre5(a,b)&&!!caminho3(17,18,Math.floor(a),Math.floor(b-.25));
  if(ok(x,y))return VAGA129[k]=[x,y];
  for(let r=1;r<6;r++){let best=null,bd=1e9;for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;const a=Math.floor(x)+dx+.5,b=Math.floor(y)+dy+.75,d=(a-x)**2+(b-y)**2;if(d<bd&&ok(a,b)){bd=d;best=[a,b]}}
    if(best)return VAGA129[k]=best}
  return VAGA129[k]=[x,y]}
function atividade129(n){const P=PLANO129[n.id];if(!P)return null;const d=DIA129(),sem=dSem(),m=S.min;
  if(sem===6&&ADULTOS6.includes(n.id)&&n.id!=='inacio'){const i=ADULTOS6.indexOf(n.id),k=(i+d)%ADULTOS6.length;if(k<8&&m>=515+k*5&&m<640){const q=RONDA_DOM[k];return{x:q[0],y:q[1],dir:'up',tipo:'missa'}}}
  if(n.crianca&&sem<5&&m<H(12)){if(m>=600&&m<690){const q=RECREIO129[n.id];if(q)return{x:q[0],y:q[1],dir:'down',tipo:n.id==='bia'?'pular':n.id==='pedro'?'piao':'bolha'}}return null}
  if(n.id==='bento'&&m<H(9)&&!bentoNaBigorna())return null;
  if(n.id==='antonio'&&antonioVarrendo())return{x:VAR_POS[0],y:VAR_POS[1],dir:'left',tipo:'varrer',fixo:1};
  /* cada um tem seu relógio: sai um pouco antes ou um pouco depois */
  const off=(H5(NID5(n.id),d,1)%17)-8;
  for(const a of P){if(m>=a[0]+off&&m<a[1]+off){const o=Object.assign({x:a[2],y:a[3],dir:a[4],tipo:a[5]},a[6]||{});
      if(o.tipo==='bola'&&(S.chuva||sem>=5&&m<H(15))){o.tipo='olhar'}
      if(o.tipo==='bigorna'){o.x=BIG_POS[0];o.y=BIG_POS[1];o.fixo=1}if(o.tipo==='bigorna2')o.tipo='consertar'
      return o}}
  return null}
const manda129=(n,r)=>{try{
  if(!PLANO129[n.id]||n.regiao||evento5()||tempoFeio()||emCasa(n.id)||passeioDe(n))return false;
  if(n.id==='rafael'&&!rafaelChegou())return false;
  if(n.id==='gael'&&r==='casa'&&provaHoje23())return false;
  if(BRAS_SP[n.id]&&braseiro()&&S.min>=BRAS_SP[n.id][3]&&S.min<1260)return false;
  return true}catch(e){return false}};
{const _nt=npcTarget;npcTarget=function(n){const r=_nt.apply(this,arguments);const st=n&&NST[n.id];if(!st||!n.sched)return r;
  if(!manda129(n,r)){st.a129=null;return r}
  try{let a=atividade129(n);if(a&&S.chuva&&!['banca','carta','ronda','missa'].includes(a.tipo))a=null;st.a129=a;st.at6=null;if(!a)return'casa';
    if(!a.fixo&&!SEM_SNAP[a.tipo]){if(atrasArvore163(a.x,a.y)){a.x=19.4;a.y=19}const q=vaga129(a.x,a.y);a.x=q[0];a.y=q[1]}
    if(a.tipo==='senta'||a.tipo==='pesca'||a.tipo==='missa'||a.tipo==='bola')st.at6=a;
    if(a.tipo==='ler'||a.tipo==='jornal'||a.tipo==='cha'||a.tipo==='comer'||a.tipo==='bordar'||a.tipo==='domino'||(a.tipo==='anotar'&&n.id==='ana'&&S.min>=1110))st.at6={x:a.x,y:a.y,tipo:'senta',dir:a.dir};
    if(a.tipo==='bola'){const t=performance.now()/1000,dx=Math.sin(t*.55+a.k*2.1)*1.6,dy=Math.cos(t*.4+a.k)*.7;const q=[a.x+dx,a.y+dy];return livre5(q[0],q[1])?q:[a.x,a.y]}
    return[a.x,a.y]}catch(e){return r}}}
/* chegou no lugar da atividade? */
const chegou129=(st,a)=>!st.moving&&!st.inside&&Math.abs(st.x-a.x*TS)<3&&Math.abs(st.y-a.y*TS)<3;

/* ---------- desenho das atividades ---------- */
const R129=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
const B129=(x,y,r,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()};
const sombra129=(x,y,w,h)=>{ctx.fillStyle='rgba(20,30,20,.28)';ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,7);ctx.fill()};
const boneco129=(id,X,Y,now,dir,extra)=>drawDoll(id,X,Y,Object.assign({dir,fase:0,mov:0,t:now+id.length*977,pisca:(now+id.length*1300)%4100<140,olha:0},extra||{}));
const COR_BANCA={flor:['#c84a7a','#f6e0ea'],doce:['#8a4ab4','#efe0f6'],mel:['#d8a020','#fff0c0'],pastel:['#c8453a','#f4efe4']};
function banca129(X,Y,v,now){const[c,c2]=COR_BANCA[v]||COR_BANCA.pastel;
  R129(X-13,Y-33,1.5,37,'#6a4426');R129(X+11.5,Y-33,1.5,37,'#6a4426');
  for(let i=0;i<7;i++){R129(X-14+i*4,Y-37,4,4,i%2?c2:c);B129(X-12+i*4,Y-33,2,i%2?c2:c)}
  R129(X-12,Y-5,24,3,'#b08050');R129(X-12,Y-2,24,7,'#8a5a32');R129(X-12,Y-2,24,1,'#5a3a22');R129(X-10,Y+1,20,1,'#6a4426');
  if(v==='flor')for(let i=0;i<6;i++){R129(X-10+i*4,Y-8,3,3,'#9a6a3a');B129(X-8.5+i*4,Y-9.5,1.6,['#f06a8a','#ffd24a','#b48ae8','#fff0f0'][i%4])}
  if(v==='doce')for(let i=0;i<5;i++){R129(X-10+i*4.4,Y-9,3.4,4,['#e88ab0','#c8702a','#f0d060','#8ac86a','#d84a3a'][i]);R129(X-10+i*4.4,Y-9.8,3.4,1,'#f4efe4')}
  if(v==='mel')for(let i=0;i<5;i++){R129(X-10+i*4.4,Y-9,3.2,4,'#e8a818');R129(X-10+i*4.4,Y-10,3.2,1.2,'#8a5a32');R129(X-9.4+i*4.4,Y-8,1,2,'#ffe080')}
  if(v==='pastel'){R129(X-10,Y-8,8,3,'#3a3a44');R129(X-9,Y-9,6,1.2,'#f0c060');for(let i=0;i<4;i++){const t=(now/600+i*.27)%1;B129(X-6+Math.sin(i*2+now/300)*2,Y-10-t*10,1+t*1.6,cA('rgba(255,255,255,',.4*(1-t)))}
    for(let i=0;i<3;i++)R129(X+1+i*3.4,Y-7.5,3,2,'#e0a040')}}
/* desenha a pessoa fazendo a atividade; devolve false quando é só o desenho normal */
function faz129(n,st,a,now){const X=st.x,Y=st.y,id=n.id,ph=now+id.length*431,vira=a.dir,B=st.at6&&noBanco163(X,Y)?2.4:0;
  switch(a.tipo){
   case'regar':{const k=(ph%2200)/2200;ferrNPC(id,X,Y,vira,k,'can',now);if(k>.45&&k<.85){const d=vira==='left'?-1:1,dv=vira==='up'?-1:1;for(let i=0;i<4;i++){const t=(now/220+i/4)%1,gx=vira==='up'||vira==='down'?X+(i-1.5)*1.4:X+d*(9+t*5+i),gy=vira==='up'?Y-9+dv*t*6:Y-9+t*8;R129(gx,gy,.8,1.4,'rgba(150,210,255,.9)')}}return true}
   case'varrer':{const d=vira==='left'?-1:1,v=Math.sin(now/230),bx=X+d*(9+v*4.5);boneco129(id,X,Y,now,vira);ctx.strokeStyle='#8a6a3a';ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(X+d*1.5,Y-12);ctx.lineTo(bx,Y-3);ctx.stroke();
      R129(bx-2.6,Y-3.5,5.2,1.3,'#8a3a2a');R129(bx-3,Y-2.2,6,3,'#d8b050');for(let i=0;i<4;i++)R129(bx-2.4+i*1.5,Y-1.4,.4,2.2,'#a07c28');
      if(Math.abs(v)>.5)for(let i=0;i<3;i++){const t=(now/300+i/3)%1;B129(bx+d*(3+t*6),Y-t*3,.9*(1-t)+.3,cA('rgba(200,180,140,',.8*(1-t)))}return true}
   case'serrar':{R129(X+6,Y-7,16,3,'#c89860');R129(X+6,Y-7,16,.8,'#e8c088');R129(X+8,Y-4,1.5,4,'#6a4426');R129(X+19,Y-4,1.5,4,'#6a4426');boneco129(id,X,Y,now,'right');
      const s=Math.sin(now/160)*3;R129(X+9+s,Y-11,7,3,'#b4b8c0');R129(X+6+s,Y-12,3.5,3,'#8a5a32');for(let i=0;i<3;i++){const t=(now/400+i/3)%1;R129(X+12+i*2+t*3,Y-6+t*6,.9,.9,'#e8c088')}return true}
   case'consertar':{R129(X+8,Y-6,9,6,'#8a5a32');R129(X+8,Y-6,9,1.2,'#b08050');const k=(ph%900)/900;ferrNPC(id,X,Y,'right',k,'martelo',now);return true}
   case'banca':{boneco129(id,X,Y-5,now,'down');banca129(X,Y+3,a.v,now);return true}
   case'pintar':{boneco129(id,X,Y,now,'left');const E=X-14;R129(E-5,Y-9,1,10,'#6a4426');R129(E+4,Y-9,1,10,'#6a4426');R129(E-6,Y-20,12,11,'#6a4426');R129(E-5,Y-19,10,9,'#f8f4e8');
      const p=(S.min%120)/120;R129(E-5,Y-14,10,4*Math.min(1,p*2),'#6ab04a');R129(E-5,Y-19,10*Math.min(1,p*3),5,'#8ac8f0');if(p>.4)B129(E+2,Y-17,1.6,'#ffd24a');if(p>.6)for(let i=0;i<4;i++)R129(E-4+i*2.4,Y-12.5,1,1,['#f06a8a','#fff','#c84a3a','#b48ae8'][i]);
      const br=Math.sin(now/230)*1.8;ctx.strokeStyle='#8a6a3a';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(X-5,Y-11);ctx.lineTo(E+4,Y-15+br);ctx.stroke();B129(E+4,Y-15+br,.8,'#c8453a');return true}
   case'viola':{boneco129(id,X,Y,now,'down');const m=Math.sin(now/120)*.6;B129(X-2.5,Y-9,3.6,'#b87a3a');B129(X+.6,Y-10.4,2.8,'#b87a3a');B129(X-2,Y-9.2,1.2,'#3a2212');R129(X+2,Y-12.4,7,1.3,'#6a4426');R129(X+8.5,Y-13,2,2.4,'#3a2212');B129(X-1+m,Y-9+m,1,'#f0c8a0');
      ctx.fillStyle='#fff4dc';ctx.font='700 5px sans-serif';ctx.textAlign='center';for(let i=0;i<3;i++){const t=(now/1700+i/3)%1;ctx.globalAlpha=1-t;ctx.fillText(i%2?'♪':'♫',X+(i-1)*8+Math.sin(t*6+i)*3,Y-22-t*14)}ctx.globalAlpha=1;return true}
   case'ler':case'jornal':case'anotar':{const j=a.tipo==='jornal';if(st.at6)boneco129(id,X,Y,now,'down');else boneco129(id,X,Y,now,a.dir);const by=Y-(st.at6?9:11),d=st.at6?'down':a.dir;if(d==='up')return true;const bx=d==='left'?X-5:d==='right'?X+5:X,w=j?11:7,h=j?7:5,vir=(ph%6000)<300;if(B){ctx.save();ctx.translate(0,B)}
      R129(bx-w/2-.5,by-.5,w+1,h+1,'#2a2a30');R129(bx-w/2,by,w,h,j?'#e8e4d8':'#f8f2e0');R129(bx-.3,by,.6,h,'#a89870');for(let i=1;i<h-1;i+=1.4){R129(bx-w/2+1,by+i,w/2-1.8,.5,'#8a8478');R129(bx+1,by+i,w/2-1.8,.5,'#8a8478')}if(vir)R129(bx,by-1.5,w/2-.5,h,'#fffaf0');if(B)ctx.restore();return true}
   case'bordar':{boneco129(id,X,Y,now,'down');if(B){ctx.save();ctx.translate(0,B)}const s=Math.sin(now/260);B129(X,Y-7,4,'#8a5a32');B129(X,Y-7,3,'#f8f2e0');R129(X-1.5,Y-8,1,1,'#f06a8a');R129(X+.5,Y-6.5,1,1,'#6ab04a');R129(X-.3,Y-7.4,1,1,'#ffd24a');
      ctx.strokeStyle='#c84a7a';ctx.lineWidth=.35;ctx.beginPath();ctx.moveTo(X,Y-7);ctx.quadraticCurveTo(X+6,Y-12-s*3,X+4+s,Y-9-s*2);ctx.stroke();B129(X+7,Y-2,2,'#c84a7a');if(B)ctx.restore();return true}
   case'cha':case'comer':{boneco129(id,X,Y,now,'down');const gole=(ph%5200)<1100,cy=(gole?Y-14:Y-8)+B;if(a.tipo==='cha'){R129(X+1.5,cy,3.6,3,'#f4efe4');R129(X+5,cy+.6,1,1.6,'#f4efe4');if(!gole)for(let i=0;i<2;i++){const t=(now/900+i/2)%1;B129(X+3.3+Math.sin(t*7)*.8,cy-t*5,.7,cA('rgba(255,255,255,',.7*(1-t)))}}else{R129(X+1,cy,5,2.5,'#e0a860');R129(X+1,cy+1,5,.8,'#6ab04a')}return true}
   case'domino':{boneco129(id,X,Y,now,vira);if(id==='antonio'||!domino129){const M=X+(vira==='right'?15.5:-15.5);R129(M-8,Y-9,16,3,'#a87848');R129(M-8,Y-9,16,.8,'#c89860');R129(M-6,Y-6,1.5,6,'#6a4426');R129(M+4.5,Y-6,1.5,6,'#6a4426');for(let i=0;i<5;i++){R129(M-6+i*2.7,Y-10-(i%2)*.6,2.2,1.6,'#f8f4e8');R129(M-5.2+i*2.7,Y-9.6-(i%2)*.6,.6,.6,'#1e1e26')}}return true}
   case'cuidar':{const d=vira==='left'?-1:1,D=X+d*13,w=Math.sin(now/110)*2.5;sombra129(D,Y,6,1.8);boneco129(id,X,Y,now,vira);
      R129(D-4.5,Y-7,9,5,'#b87a3a');B129(D-d*4.5,Y-8,3.2,'#b87a3a');R129(D-d*7,Y-11,2,3.5,'#7a4a22');R129(D-d*6,Y-8.6,1,1,'#1e1e26');R129(D-d*8,Y-7.4,1.4,1,'#3a2212');for(const q of[-3.5,-1,1,3])R129(D+q,Y-2.5,1.3,2.5,'#8a5a32');
      ctx.strokeStyle='#b87a3a';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(D+d*4.5,Y-6);ctx.lineTo(D+d*7+w*.4,Y-10-Math.abs(w)*.4);ctx.stroke();
      if((ph%4800)<900){ctx.fillStyle='#e0405a';ctx.font='700 5px sans-serif';ctx.textAlign='center';ctx.fillText('♥',D,Y-14-(ph%4800)/220)}return true}
   case'abelha':{const C=X-15;for(const q of[0,-9]){R129(C+q-4,Y-10,8,7,'#d8a850');R129(C+q-4.5,Y-11.5,9,1.8,'#8a5a32');R129(C+q-4,Y-7,8,.6,'#a07830');R129(C+q-1.5,Y-4.6,3,1,'#3a2212');R129(C+q-3,Y-3,1,3,'#6a4426');R129(C+q+2,Y-3,1,3,'#6a4426')}
      boneco129(id,X,Y,now,'left');for(let i=0;i<7;i++){const t=now/420+i*1.9,bx=C-4+Math.sin(t*1.3+i)*11,by=Y-11+Math.cos(t*1.9+i*2)*6;R129(bx,by,1.3,1,'#ffd24a');R129(bx+.45,by,.4,1,'#2a2a30');R129(bx+.2,by-.6,.9,.6,'rgba(255,255,255,.8)')}return true}
   case'carta':{boneco129(id,X,Y,now,a.dir);R129(X+4,Y-9,5,5,'#c8a050');R129(X+4,Y-9,5,1.4,'#8a6a30');const k=ph%5000;if(k<2600){const h=Math.sin(Math.min(1,k/600)*Math.PI/2);R129(X-4,Y-13-h*4,6,4,'#f8f4e8');R129(X-4,Y-13-h*4,6,.5,'#c84a3a');R129(X-1.5,Y-12-h*4,1,1,'#c84a3a')}return true}
   case'ronda':{boneco129(id,X,Y,now,a.dir);const b=Math.sin(now/500)*.6;R129(X+7,Y-13+b,.6,4,'#3a3a44');R129(X+5.4,Y-9+b,3.8,4.6,'#2a2a30');R129(X+6,Y-8.4+b,2.6,3.2,S.min>=1110?'#ffe070':'#c8b890');return true}
   case'espera':{const k=ph%9000;boneco129(id,X,Y,now,k<3000?'left':k<6000?'down':'right');return true}
   case'olhar':{boneco129(id,X,Y,now,a.dir);return true}
   case'pular':{const k=(now%700)/700,h=Math.sin(k*Math.PI)*6;sombra129(X,Y,5-h*.3,1.6);ctx.strokeStyle='rgba(255,255,255,.75)';ctx.lineWidth=.5;for(let i=0;i<4;i++)ctx.strokeRect(X-4+(i%2)*2,Y+1+i*3.4,6,3.4);
      boneco129(id,X,Y-h,now,'down');return true}
   case'piao':{boneco129(id,X,Y,now,a.dir);const d=a.dir==='left'?-1:1,px=X+d*11+Math.sin(now/300)*3,py=Y+1+Math.cos(now/300)*1.2;sombra129(px,py+1,2.6,.9);
      ctx.fillStyle='#c8453a';ctx.beginPath();ctx.moveTo(px-2.6,py-3);ctx.lineTo(px+2.6,py-3);ctx.lineTo(px,py+1);ctx.fill();R129(px-2,py-4,4,1,'#ffd24a');R129(px-.4,py-5.4,.8,1.6,'#6a4426');R129(px-2.6+((now/40)%5),py-3,.7,1.4,'#f8f4e8');return true}
   case'bolha':{boneco129(id,X,Y,now,'down');R129(X+3,Y-12,1,4,'#6a9ac0');for(let i=0;i<5;i++){const t=(now/2600+i/5)%1,bx=X+4+t*(10+i*3)+Math.sin(t*8+i)*2,by=Y-12-t*(16+i*2);ctx.strokeStyle=cA('rgba(225,245,255,',1-t);ctx.lineWidth=.45;ctx.beginPath();ctx.arc(bx,by,1+t*2+(i%2),0,7);ctx.stroke()}return true}
  }
  return false}
let domino129=false;
{const _t=npcTrabalho;npcTrabalho=function(n,st,now){try{const a=st.a129;
    if(a&&MAP===VILA&&!st.talking&&chegou129(st,a)&&a.tipo!=='senta'&&a.tipo!=='missa'&&a.tipo!=='bola'&&a.tipo!=='bigorna'){
      if(a.tipo==='domino')domino129=!!(NST.antonio&&NST.antonio.a129&&NST.antonio.a129.tipo==='domino'&&chegou129(NST.antonio,NST.antonio.a129));
      if(faz129(n,st,a,now))return true}}catch(e){}
  return _t.apply(this,arguments)}}

/* ---------- conversa entre eles e cumprimento pra você ---------- */
const PAPO129=[
 ['Viu o céu hoje cedo?','Vi. Tá com cara de dia bom.'],
 ['O pão da Rosa saiu cheiroso.','Passei lá e não resisti.'],
 ['A água do ribeirão tá clarinha.','É sinal de que a gente tá cuidando.'],
 ['Aquele sítio lá de cima tá mudado.','Quem diria! Gente trabalhadeira.'],
 ['Vai na praça mais tarde?','Vou. Davi prometeu tocar.'],
 ['Minhas costas reclamam do frio.','Chá de gengibre e descanso, ouviu?'],
 ['Tem carta nova pra alguém?','Tem sempre. A vila não sossega.']];
const PAPO_PAR={
 'antonio+zeca':[['Bati!','Bateu nada. Conta de novo.'],['Essa peça tava na manga.','Você me conhece há quarenta anos!'],['Sua vez, ferroviário.','Calma. Trem bom não se apressa.']],
 'helena+luzia':[['Que ponto bonito, Luzia.','Aprendi com a minha mãe.'],['Esse livro faz chorar.','Então me empresta.']],
 'ana+davi':[['Ouve os sapos? Fazem segunda voz.','Então vou afinar por eles.']],
 'bia+pedro':[['Aposto que chego primeiro!','Só se eu deixar!']]};
const OI129={rosa:['Bom te ver, meu bem!','Come alguma coisa hoje, hein?'],antonio:['Opa! Passa no armazém.','Precisando, é só falar.'],lia:['Oi! Olha como tá ficando.','Ei, você apareceu!'],bento:['Hm. Bom dia.','Ferramenta afiada?'],tiao:['Ô, vizinho!','Essa casa tá em pé ainda?'],
  davi:['Essa é pra você!','Senta, escuta essa moda.'],beto:['Pastel quentinho!','Vai um de queijo?'],cida:['Prova um docinho!','Fiz de abóbora hoje.'],julia:['Cuidado com as abelhas!','Mel fresquinho!'],toninho:['Nada pra você hoje!','Correio passando!'],
  bia:['Oi! Quer brincar?','Olha o que eu sei fazer!'],pedro:['Ei! Olha meu pião!','Aposta corrida?'],tete:['Bolhaaa!','Oi, oi, oi!']};
const OI_GERAL=['Bom dia!','Oi! Tudo bem?','Que bom te ver.'],OI_TARDE=['Boa tarde!','E a roça, como vai?','Que bom te ver.'],OI_NOITE=['Boa noite!','Ainda na rua a essa hora?','Vai com cuidado.'];
const BAL129={},OI_DIA={};let PAPO_T={};
/* há alguma janela aberta? a resposta vale por 60 ms */
let JAN189=null,JT189=-1e9;function janela189(){const n=performance.now();if(n-JT189>60){JT189=n;JAN189=document.querySelector('.modal:not(.hide)')}return JAN189}
function balao129(X,Y,txt){ctx.font='700 5px "Serra",sans-serif';const tr=(LANG==='en'&&window.I18N&&I18N.en[txt])||txt,w=ctx.measureText(tr).width+7,x=X-w/2,y=Y-34;
  ctx.fillStyle='#2a1a1f';rr(x-.6,y-.6,w+1.2,9.2,'#2a1a1f');rr(x,y,w,8,'#fff8e8');ctx.fillStyle='#fff8e8';ctx.beginPath();ctx.moveTo(X-2,y+7.8);ctx.lineTo(X+2,y+7.8);ctx.lineTo(X,y+11);ctx.fill();
  ctx.fillStyle='#3a2a1a';ctx.textAlign='center';ctx.fillText(txt,X,y+5.8)}
const olhar129=(st,tx,ty)=>{const dx=tx-st.x,dy=ty-st.y;st.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up')};
const VIRA129={senta:0,missa:0,olhar:1,espera:0,anotar:0,ronda:1};
const GUARDA=['#c8453a','#3a6ab4','#d8a020','#4e8a3a','#8a4ab4','#2a8a8a'];
function chuvaNPC129(list){for(const n of NPCS){const st=NST[n.id];if(!st||n.regiao||st.inside||st.fora)continue;if(st.a129&&st.a129.tipo==='banca'&&!st.moving)continue;const X=st.x,Y=st.y,c=GUARDA[NID5(n.id)%GUARDA.length];
  list.push({b:Y+.5,d:()=>{R129(X+4.5,Y-27,.8,17,'#3a2a1a');ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(X+1,Y-27,11,7,0,Math.PI,0);ctx.fill();for(let i=-2;i<=2;i++)B129(X+1+i*4.4,Y-27,2.2,c);R129(X+.6,Y-35.5,.9,2,'#3a2a1a');
    ctx.fillStyle='rgba(255,255,255,.22)';ctx.beginPath();ctx.ellipse(X-3,Y-30,3.5,1.8,-.5,0,7);ctx.fill()}})}}
function vida129(list){if(MAP!==VILA)return;const now=performance.now(),L=[];if(S.chuva)chuvaNPC129(list);
  for(const n of NPCS){const st=NST[n.id];if(st&&st.a129&&!st.inside&&!st.fora&&!st.moving&&!st.talking)L.push([n,st])}
  const usado={};
  /* cumprimento */
  for(const[n,st]of L){const d=Math.hypot(S.px-st.x,S.py-st.y);if(d>34)continue;const k=n.id;
    if(OI_DIA[k]!==DIA129()){OI_DIA[k]=DIA129();const pool=OI129[k]||(S.min<720?OI_GERAL:S.min<1080?OI_TARDE:OI_NOITE);BAL129[k]={txt:pool[H5(NID5(k),DIA129(),9)%pool.length],ate:now+3200}}
    if(VIRA129[st.a129.tipo]!==0&&(st.a129.tipo==='olhar'||BAL129[k]&&BAL129[k].ate>now))olhar129(st,S.px,S.py)}
  /* dupla que está perto conversa, um de cada vez; no máximo dois balões longe um do outro */
  const ditos=[],cabe=(x,y)=>ditos.length<2&&!ditos.some(q=>Math.abs(q[0]-x)<90&&Math.abs(q[1]-y)<30);
  for(const[n,st]of L){const B=BAL129[n.id];if(B&&B.ate>now&&cabe(st.x,st.y)){ditos.push([st.x,st.y]);FALANDO163.add(n.id);list.push({b:1e7+1,d:()=>balao129(st.x,st.y,B.txt)})}}
  for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const[A,a]=L[i],[B,b]=L[j];if(usado[A.id]||usado[B.id]||Math.hypot(a.x-b.x,a.y-b.y)>44)continue;usado[A.id]=usado[B.id]=1;
    const par=[A.id,B.id].sort(),k=par.join('+'),Ls=PAPO_PAR[k]||PAPO129;let T=PAPO_T[k];if(!T)T=PAPO_T[k]={i:H5(NID5(k),DIA129(),3)%Ls.length,t:now};
    let e=now-T.t;if(e>11000){T.t=now;T.i=(T.i+1)%Ls.length;e=0}
    const fala=Ls[T.i%Ls.length],um=(PAPO_PAR[k]?[NPCS.find(x=>x.id===par[0]),NPCS.find(x=>x.id===par[1])]:[A,B]);
    const quem=e<3000?0:e>=3400&&e<6400?1:-1;if(quem>=0&&!(BAL129[um[quem].id]&&BAL129[um[quem].id].ate>now)){const s=NST[um[quem].id];if(cabe(s.x,s.y)){ditos.push([s.x,s.y]);FALANDO163.add(um[quem].id);list.push({b:1e7,d:()=>balao129(s.x,s.y,fala[quem])})}}
    for(const[s,o]of[[a,b],[b,a]])if((s.a129.tipo==='olhar'||s.a129.tipo==='espera'))olhar129(s,o.x,o.y)}
}
{const _dc=desenharColeta;desenharColeta=function(now,list){const r=_dc.apply(this,arguments);try{vida129(list)}catch(e){}return r}}
window._m129=()=>({irPara,PLANO129,NST,S,VILA,BAL129,atividade129,npcs:NPCS});
try{npcInit()}catch(e){}
if(window.I18N&&I18N.en)Object.assign(I18N.en,{
 'Viu o céu hoje cedo?':'Did you see the sky this morning?','Vi. Tá com cara de dia bom.':'I did. Looks like a good day.','O pão da Rosa saiu cheiroso.':"Rosa's bread smells great.",'Passei lá e não resisti.':"I walked by and couldn't resist.",
 'A água do ribeirão tá clarinha.':'The creek water is so clear.','É sinal de que a gente tá cuidando.':"Means we're taking care of it.",'Aquele sítio lá de cima tá mudado.':'That farm up the hill has changed.','Quem diria! Gente trabalhadeira.':'Who knew! A hard worker.',
 'Vai na praça mais tarde?':'Going to the square later?','Vou. Davi prometeu tocar.':'Yes. Davi promised to play.','Minhas costas reclamam do frio.':'My back hates the cold.','Chá de gengibre e descanso, ouviu?':'Ginger tea and rest, hear me?','Tem carta nova pra alguém?':'Any new letters?','Tem sempre. A vila não sossega.':'Always. This village never rests.',
 'Bati!':'Domino!','Bateu nada. Conta de novo.':'No way. Count again.','Essa peça tava na manga.':'That tile was up your sleeve.','Você me conhece há quarenta anos!':"You've known me forty years!",'Sua vez, ferroviário.':'Your turn, railman.','Calma. Trem bom não se apressa.':"Easy. Good trains don't rush.",
 'Que ponto bonito, Luzia.':'Lovely stitch, Luzia.','Aprendi com a minha mãe.':'My mother taught me.','Esse livro faz chorar.':'This book makes me cry.','Então me empresta.':'Then lend it to me.','Ouve os sapos? Fazem segunda voz.':'Hear the frogs? Singing harmony.','Então vou afinar por eles.':"Then I'll tune to them.",'Aposto que chego primeiro!':"Bet I'll get there first!",'Só se eu deixar!':'Only if I let you!',
 'Bom te ver, meu bem!':'Good to see you, dear!','Come alguma coisa hoje, hein?':'Eat something today, okay?','Opa! Passa no armazém.':'Hey! Drop by the store.','Precisando, é só falar.':'Need anything, just ask.','Oi! Olha como tá ficando.':"Hi! Look how it's turning out.",'Ei, você apareceu!':'Hey, you showed up!','Hm. Bom dia.':'Hm. Morning.','Ferramenta afiada?':'Tools sharp?','Ô, vizinho!':'Howdy, neighbor!','Essa casa tá em pé ainda?':'That house still standing?',
 'Essa é pra você!':'This one is for you!','Senta, escuta essa moda.':'Sit, hear this tune.','Pastel quentinho!':'Hot pastries!','Vai um de queijo?':'A cheese one?','Prova um docinho!':'Try a sweet!','Fiz de abóbora hoje.':'Pumpkin today.','Cuidado com as abelhas!':'Mind the bees!','Mel fresquinho!':'Fresh honey!','Nada pra você hoje!':'Nothing for you today!','Correio passando!':'Mail coming through!',
 'Oi! Quer brincar?':'Hi! Wanna play?','Olha o que eu sei fazer!':'Watch what I can do!','Ei! Olha meu pião!':'Hey! Look at my spinning top!','Aposta corrida?':'Race you?','Bolhaaa!':'Bubbles!','Oi, oi, oi!':'Hi, hi, hi!',
 'Bom dia!':'Good morning!','Oi! Tudo bem?':'Hi! All good?','Que bom te ver.':'Nice to see you.','Boa tarde!':'Good afternoon!','E a roça, como vai?':"How's the farm?",'Boa noite!':'Good evening!','Ainda na rua a essa hora?':'Out this late?','Vai com cuidado.':'Take care.'});
