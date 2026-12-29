/* =============== 151: quebrar e colher de verdade: cada coisa se desfaz do seu jeito =============== */
{const PCS=[],DROPS=[],PEND=[],FILA=[];let CAPT=0,QT=1,ANT=performance.now();
const rnd=(a,b)=>a+Math.random()*(b-a);
const peca=(w,h,fn)=>tela140(w,h,fn);
/* ---------- peças desenhadas ---------- */
const TORA=peca(30,16,(g,R)=>{R(2,2,26,12,'#2e1a0c');R(3,3,24,10,'#7a4e2a');R(3,3,24,3,'#a06c3c');R(3,10,24,3,'#5a3820');for(const x of[7,12,18,22])R(x,4,2,8,'#62401f');R(1,3,7,10,'#2e1a0c');R(2,4,5,8,'#e0b47a');R(3,5,3,6,'#b07a44');R(4,7,1,2,'#e8c690')});
const GALHO=peca(24,10,(g,R)=>{R(1,5,20,3,'#3a2412');R(2,5,18,2,'#8a5a32');R(8,2,2,4,'#8a5a32');R(15,7,2,3,'#7a4e2a');R(6,0,5,3,'#4e8a34');R(19,3,5,4,'#5e9a3e')});
const LASCA=[0,1,2].map(v=>peca(12,10,(g,R)=>{const c=[['#2e1a0c','#d8a866','#f0cc8a'],['#2e1a0c','#b07a44','#d8a866'],['#2e1a0c','#8a5a32','#b07a44']][v];R(1,3,10,5,c[0]);R(2,4,8,3,c[1]);R(3,4,5,1,c[2]);R(9,2,2,2,c[1])}));
const TOCOM=[0,1].map(v=>peca(22,24,(g,R)=>{R(2,5,18,17,'#2e1a0c');R(3,6,16,15,'#6a4426');for(const x of[6,11,15])R(x,8,2,12,'#553418');R(3,2,16,6,'#2e1a0c');R(4,3,14,4,'#c8925a');R(7,4,8,2,'#a8703c');R(v?3:14,8,5,14,'#e8c690');R(v?4:15,9,2,12,'#c8925a')}));
const RAIZ=peca(18,10,(g,R)=>{R(1,3,12,4,'#2e1a0c');R(2,4,10,2,'#6a4426');R(12,5,5,2,'#553418');R(6,7,2,3,'#553418')});
const caco=(c,l,s)=>peca(14,12,(g,R)=>{R(2,2,9,9,'#201c24');R(1,5,12,5,'#201c24');R(3,3,7,7,c);R(2,6,10,3,c);R(3,3,5,2,l);R(3,5,2,2,l);R(8,8,4,2,s);R(10,6,2,2,s)});
const PEDRA=[caco('#8d8d94','#c4c4cc','#5e5e66'),caco('#7a7a82','#a8a8b0','#54545c'),caco('#9a9aa2','#d0d0d8','#6a6a72')];
const gema=(c,l,s)=>peca(12,14,(g,R)=>{R(4,0,4,2,s);R(2,2,8,9,s);R(4,11,4,3,s);R(4,2,4,10,c);R(3,4,6,5,c);R(4,3,2,5,l);R(7,8,2,3,s);R(4,3,1,2,'#ffffff')});
const GEMA={'1':gema('#d8783a','#ffc08a','#7a3c18'),'2':gema('#a8b4c8','#eef4ff','#5a6680'),'3':gema('#f0c020','#fff08a','#8a6408'),'4':gema('#5ac8f0','#d8f8ff','#2a5a9a')};
const TORRAO=peca(10,9,(g,R)=>{R(1,2,8,6,'#2e1a0c');R(2,3,6,4,'#7c4f2b');R(2,3,3,2,'#a0703e')});
const PALHA=peca(6,26,(g,R)=>{R(2,0,2,26,'#8a6a18');R(2,0,1,24,'#e8c050');R(0,2,6,3,'#f0d068');R(1,6,5,2,'#d8ac38');R(3,14,3,2,'#c8a030')});
const GOTA=peca(8,10,(g,R)=>{R(2,1,4,2,'#d8e4f0');R(1,3,6,6,'#ffffff');R(2,8,4,2,'#d8e4f0');R(2,4,2,2,'#f8fcff')});
const CASCA=peca(10,8,(g,R)=>{R(1,3,8,4,'#8a6a4a');R(2,3,6,3,'#f8ecd4');R(1,1,2,3,'#f8ecd4');R(5,0,2,4,'#f8ecd4');R(8,2,2,2,'#f8ecd4')});
const LA=peca(14,12,(g,R)=>{R(2,3,10,7,'#cfc8bc');R(1,5,12,4,'#cfc8bc');R(3,2,8,8,'#f8f4ea');R(2,5,10,3,'#f8f4ea');R(4,3,4,3,'#ffffff')});
const folha=c=>peca(10,7,(g,R)=>{R(1,2,8,3,c);R(3,1,4,5,c);R(2,3,7,1,'rgba(20,50,10,.45)')});
const moita=c=>peca(22,18,(g,R)=>{R(5,1,12,16,c);R(1,5,20,8,c);R(3,3,16,12,c);for(const[x,y]of[[6,4],[12,3],[4,9],[10,8],[15,7]])R(x,y,4,3,'rgba(255,255,210,.22)');for(const[x,y]of[[8,12],[14,11],[5,13]])R(x,y,5,3,'rgba(10,40,10,.3)')});
const laminas={},folhas={};const lam=c=>laminas[c]||(laminas[c]=peca(5,18,(g,R)=>{R(1,3,3,15,c);R(2,0,1,4,c);R(2,4,1,12,'rgba(255,255,200,.35)')}));
const fol=c=>folhas[c]||(folhas[c]=folha(c)),moitas={},moi=c=>moitas[c]||(moitas[c]=moita(c));
/* ---------- física ---------- */
function joga(img,x,y,o={}){if(PCS.length>220)PCS.shift();PCS.push(Object.assign({map:MAP,img,x:x+rnd(-(o.w||4),o.w||4),y:y+rnd(-2,2),z:o.z===undefined?rnd(3,10):o.z,vx:rnd(-1,1)*(o.sp||.045),vy:rnd(-1,1)*(o.sp||.045)*.5,vz:rnd(.6,1.25)*(o.up||.13),rot:rnd(0,6.3),vr:rnd(-.014,.014),g:.00042,quica:.42,t:performance.now(),vida:(o.vida||rnd(1100,1800))*1.25,s:o.s||1,leve:o.leve||0},o.extra||{}))}
const varios=(n,img,x,y,o)=>{for(let i=0;i<n;i++)joga(Array.isArray(img)?img[i%img.length]:img,x,y,o)};
const poeira=(x,y,n,w,cor)=>{for(let i=0;i<n;i++)CACOS.push({k:'poeira',x:x+rnd(-w,w),y:y+rnd(-3,3),z:1,vx:rnd(-.015,.015),vy:0,vz:.012,r:rnd(2,4.5),t:performance.now(),vida:rnd(600,1100)})};
function fisica(dt){for(let i=PCS.length-1;i>=0;i--){const p=PCS[i];if(performance.now()-p.t>p.vida){PCS.splice(i,1);continue}
    if(p.leve){p.vz-=.00009*dt;if(p.z>0&&p.vz<-.022)p.vz=-.022;if(p.z>0)p.x+=Math.sin((performance.now()-p.t)/190+p.rot)*.02*dt}else p.vz-=p.g*dt;
    p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.rot+=p.vr*dt;if(p.z<=0){p.z=0;if(p.vz<-.045&&p.quica){p.vz=-p.vz*p.quica;p.vx*=.6;p.vy*=.6;p.vr*=.5}else{p.vz=0;p.vx*=.82;p.vy*=.82;p.vr*=.7}}}
  for(let i=DROPS.length-1;i>=0;i--){const d=DROPS[i];if(d.map!==MAP){DROPS.splice(i,1);continue}const e=performance.now()-d.t;if(e<0)continue;
    if(!d.voa){d.vz-=.00042*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.z+=d.vz*dt;if(d.z<=0){d.z=0;if(d.vz<-.05){if(!d.som){d.som=1;la152(/^(pedra|cobre|ferro|ouro|cristal|ametista|carvao)/.test(d.id)?'cai_pedra':'cai_item',{x:d.x,y:d.y})}d.vz=-d.vz*.45;d.vx*=.6;d.vy*=.6}else{d.vz=0;d.vx=0;d.vy=0}}
      const perto=Math.hypot(S.px-d.x,S.py-d.y)<30;if(e>650&&perto||e>3600+d.k*90)d.voa=1}
    else{const dx=S.px-d.x,dy=S.py-4-d.y,h=Math.hypot(dx,dy),v=Math.min(h,(.07+(d.voa+=dt)*.0005)*dt);if(h<7){DROPS.splice(i,1);sfx('pop');solta(d.id,S.px,S.py-12);burst(S.px,S.py-10,3,['#fff6c0','#ffffff'],{sp:.04,up:.03,life:260})}else{d.x+=dx/h*v;d.y+=dy/h*v;d.z*=.9}}}}
function desenha(list){for(const p of PCS)if(p.map===MAP)list.push({b:p.y+.5,d:()=>{const k=(performance.now()-p.t)/p.vida,w=p.img.width*p.s*.5,h=p.img.height*p.s*.5;ctx.globalAlpha=k>.75?Math.max(0,(1-k)*4):1;
    ctx.fillStyle='rgba(15,20,10,.2)';ctx.beginPath();ctx.ellipse(p.x,p.y,w*.35,w*.13,0,0,7);ctx.fill();ctx.save();ctx.translate(p.x,p.y-p.z-h*.3);ctx.rotate(p.rot);ctx.drawImage(p.img,-w/2,-h/2,w,h);ctx.restore();ctx.globalAlpha=1}});
  for(const d of DROPS)if(d.map===MAP&&performance.now()>=d.t)list.push({b:d.y+1,d:()=>{const im=icone44(d.id);if(!im)return;const now=performance.now(),b=d.z===0&&!d.voa?Math.sin(now/260+d.k)*.7:0;
    ctx.fillStyle='rgba(0,0,0,.24)';ctx.beginPath();ctx.ellipse(d.x,d.y,4,1.5,0,0,7);ctx.fill();ctx.drawImage(im,d.x-5,d.y-10-d.z+b,10,10);if(((now/420+d.k*1.7)|0)%5===0){ctx.fillStyle='#fffbe0';ctx.fillRect(d.x+2.5,d.y-10-d.z,1,3);ctx.fillRect(d.x+1.5,d.y-9-d.z,3,1)}}})}
/* ---------- o que vai pro chão antes de ir pra mochila ---------- */
const solta=(()=>{const _v=voarParaMochila;voarParaMochila=function(id,wx,wy){
    if(CAPT){FILA.push({id,q:QT,x:wx,y:wy,t:performance.now()});return}
    const bicho=/^(ovo|leite(_cabra)?|la(_preta)?|trufa|mel)(_[op])?$/.test(id)&&MAP===S;if(bicho){produto(id,wx,wy);chao(id,QT,wx,wy+4,250);return}
    if(MAP&&MAP.mina){chao(id,QT,wx,wy+6,120);return}
    return _v.apply(this,arguments)};return(id,x,y)=>_v(id,x,y)})();
{const _a=addItem;addItem=function(id,q){QT=q||1;return _a.apply(this,arguments)}}
function chao(id,q,x,y,espera){const n=Math.max(1,Math.min(6,q));for(let k=0;k<n;k++){let tx=x+rnd(-6,6),ty=y+rnd(-2,4);DROPS.push({map:MAP,id,k,x:tx,y:ty,z:rnd(6,12),vx:rnd(-.05,.05),vy:rnd(-.015,.03),vz:rnd(.09,.16),t:performance.now()+(espera||0)+k*45,voa:0})}}
function libera(filtro){for(let i=FILA.length-1;i>=0;i--){const f=FILA[i];if(filtro&&!filtro(f))continue;FILA.splice(i,1);chao(f.id,f.q,f.x,f.y+4)}}
function produto(id,x,y){if(id==='ovo'){varios(4,CASCA,x,y,{up:.1,s:.9});varios(3,PALHA,x,y,{up:.08,s:.5})}
  else if(id.startsWith('leite'))varios(12,GOTA,x,y,{up:.12,sp:.05,s:.8,vida:700});
  else if(id.startsWith('la'))varios(9,LA,x,y,{up:.09,leve:1,s:.85,vida:1700});
  else if(id==='trufa'){varios(10,TORRAO,x,y,{up:.12});poeira(x,y,5,8)}
  else varios(9,GEMA['3'],x,y,{up:.1,s:.5,vida:800})}
/* ---------- cada objeto, a sua quebra ---------- */
const SOME={W:1,v:1,u:1,O:1,R:1,'1':1,'2':1,'3':1,'4':1,T:1};
function quebra(o,x,y){const cx=x*TS+8,cy=y*TS+12;
  if(o==='W'){const c=WC[S.est];varios(11,lam(c[0]),cx,cy,{up:.12,s:.95});varios(8,lam(c[1]||c[0]),cx,cy,{up:.15,s:.75});varios(5,fol(c[0]),cx,cy,{up:.1,leve:1});return}
  if(o==='v'){varios(3,GALHO,cx,cy,{up:.11,s:1.05});varios(6,LASCA,cx,cy,{up:.14,s:.8});poeira(cx,cy,3,7);return}
  if(o==='u'){varios(2,TOCOM,cx,cy,{up:.11,sp:.04,s:1.15,vida:2100});varios(12,LASCA,cx,cy,{up:.17,sp:.07});varios(4,RAIZ,cx,cy,{up:.09});varios(6,TORRAO,cx,cy,{up:.12});poeira(cx,cy,10,14);SHK={t:performance.now()+220,a:1.6};la152('quebra_toco',{x:cx,y:cy});return}
  if(o==='O'){varios(5,PEDRA,cx,cy,{up:.14,sp:.06,s:1.7,vida:2200});varios(14,PEDRA,cx,cy,{up:.19,sp:.09,s:.75});poeira(cx,cy,16,18);SHK={t:performance.now()+340,a:2.8};vib([40,30,50]);la152('quebra_pedra',{x:cx,y:cy,rate:.78});return}
  if(o==='R'){varios(4,PEDRA,cx,cy,{up:.13,s:1.25});varios(8,PEDRA,cx,cy,{up:.17,sp:.07,s:.65});poeira(cx,cy,7,10);SHK={t:performance.now()+160,a:1.2};return}
  if(GEMA[o]){la152(o==='4'?'quebra_cristal':'quebra_minerio',{x:cx,y:cy});varios(7,PEDRA,cx,cy,{up:.15,sp:.06,s:.9});varios(o==='4'?9:6,GEMA[o],cx,cy,{up:.18,sp:.055,s:o==='4'?1.1:.9,vida:1900});poeira(cx,cy,6,10);SHK={t:performance.now()+200,a:1.5};
    burst(cx,cy-6,o==='3'||o==='4'?18:9,o==='4'?['#ffffff','#9ae8ff','#d8a8ff']:o==='3'?['#fff6a0','#ffffff','#ffd020']:['#ffffff','#e8d8c8'],{sp:.1,up:.08,g:.00005,life:800});return}}
/* lasca a cada pancada que não derruba */
function lasca(o,x,y){const cx=x*TS+8,cy=y*TS+10;if(o==='T'||o==='u'){varios(4,LASCA,cx,cy,{up:.11,s:.7,vida:700});if(o==='T')varios(3,fol(LEAFC()[0]),cx,cy-22,{z:14,up:.04,leve:1,w:10})}else if(o==='O'||o==='R'||GEMA[o]){varios(4,PEDRA,cx,cy,{up:.1,s:.45,vida:650});if(GEMA[o])varios(1,GEMA[o],cx,cy,{up:.12,s:.55,vida:700})}}
/* a árvore bate no chão e se parte: grande, pequena e araucária não são a mesma coisa */
function parteArvore(q){const g=q.g,H=g.h,grande=H>66,arau=SPR_ARAUC.includes(g.img),L=LEAFC(),ang=q.dir*1.52,px=d=>q.x+q.dir*d,y=q.y-3;
  const n=grande?5:3;for(let i=0;i<n;i++)joga(TORA,px(6+i*H*(grande?.11:.13)),y,{z:3,w:1,up:rnd(.05,.11),sp:.022,s:grande?1.35:.9,vida:2300,extra:{rot:rnd(-.25,.25),vr:rnd(-.004,.004)}});
  for(let i=0;i<(grande?9:5);i++)joga(GALHO,px(H*rnd(.35,.8)),y,{up:.13,sp:.06,s:grande?1.2:.85,w:8});
  const verde=arau?['#2e5a28','#3e6a30','#4a7a38']:L;for(let i=0;i<(grande?14:8);i++)joga(moi(verde[i%verde.length]),px(H*rnd(.55,.95)),y,{z:rnd(4,14),up:.11,sp:.065,w:10,s:grande?rnd(1,1.45):rnd(.7,1),vida:rnd(1300,1900),extra:{vr:rnd(-.005,.005)}});
  for(let i=0;i<(grande?34:18);i++)joga(fol(verde[i%verde.length]),px(H*rnd(.4,1)),y,{z:rnd(6,20),up:.12,sp:.07,leve:1,w:12,vida:rnd(1600,2600)});
  varios(grande?14:8,LASCA,px(3),y,{up:.16,sp:.07});if(arau&&icone44('pinhao'))varios(5,icone44('pinhao'),px(H*.75),y,{up:.15,sp:.07,s:.45});
  poeira(px(H*.45),y,grande?18:9,H*.45);if(grande){SHK={t:performance.now()+420,a:3.4};vib([60,30,90])}
  la152(grande?'quebra_tombo':'quebra_tombinho',{x:px(H*.4),y});setTimeout(()=>toca152('cai_folhas',{x:px(H*.6),y,vol:grande?1:.6}),160);
  libera(f=>Math.abs(f.x-q.x)<24);for(const d of DROPS.slice(-12))if(d.map===MAP&&Math.abs(d.y-y)<14){d.x=px(rnd(6,H*.6))}}
/* ---------- ganchos ---------- */
{const _u=usarAgora;usarAgora=function(tx,ty){const M=MAP,ok=tx>=0&&ty>=0&&tx<MW&&ty<MH&&M.o,i=ok?idx(tx,ty):-1,o=ok?M.o[i]:'',hp=ok&&M.hp?M.hp[i]:0,sw=P.swing;
  if(SOME[o])CAPT++;let r;try{r=_u.apply(this,arguments)}finally{if(SOME[o])CAPT--}
  if(SOME[o]&&MAP===M){const agiu=P.swing!==sw,quebrou=M.o[i]!==o;
    if(quebrou&&o!=='T'&&!(o in{W:0}&&M.o[i]))PEND.push({map:M,o,x:tx,y:ty,t:performance.now(),q:1});
    else if(!quebrou&&agiu)PEND.push({map:M,o,x:tx,y:ty,t:performance.now(),q:0});
    else if(!quebrou)libera()}
  return r}}
{const _g=golpeArma;golpeArma=function(){const M=MAP,antes=[],[px,py]=ptile();for(let y=py-2;y<=py+2;y++)for(let x=px-2;x<=px+2;x++)if(x>=0&&y>=0&&x<MW&&y<MH&&M.o[idx(x,y)]==='W')antes.push([x,y]);
  CAPT++;let r;try{r=_g.apply(this,arguments)}finally{CAPT--}for(const[x,y]of antes)if(M.o[idx(x,y)]!=='W')PEND.push({map:M,o:'W',x,y,t:performance.now(),q:1});libera();return r}}
{const _c=colher;colher=function(i,tx,ty){const cr=MAP.crops[i],tipo=cr&&cr.tipo,idade=cr&&cr.idade;const r=_c.apply(this,arguments);try{const c2=MAP.crops[i];if(tipo&&(!c2||c2.idade!==idade)){const x=tx*TS+8,y=ty*TS+12;
  if(/^(milho|trigo|arroz|cana)/.test(tipo)){varios(9,PALHA,x,y,{up:.12,s:1});varios(5,fol('#8ab03a'),x,y,{up:.1,leve:1})}
  else if(/^(cenoura|batata|mandioca|alho|cebola|beterraba|rabanete|inhame|amendoim|gengibre)/.test(tipo)){varios(10,TORRAO,x,y,{up:.13,sp:.05});varios(7,fol('#5aa83a'),x,y,{up:.14});poeira(x,y,4,6)}
  else if(c2){varios(8,fol('#4e9a3a'),x,y-6,{z:12,up:.07,leve:1,w:7})}
  else{varios(9,fol('#4e9a3a'),x,y,{up:.13});varios(5,fol('#7ac050'),x,y,{up:.1,leve:1});varios(4,TORRAO,x,y,{up:.1})}}}catch(e){}return r}}
const VIVOS=new Map();
function bichos(){if(!MAP.mobs){VIVOS.clear();return}for(const m of MAP.mobs){if(m.hp>0)VIVOS.set(m,MAP);else if(VIVOS.get(m)===MAP){VIVOS.delete(m);let c;try{c=(typeof COR_ESP!=='undefined'&&COR_ESP[m.tipo])||GOSMA_COR[m.tipo]}catch(e){}c=c||['#7ac85a','#c8f0a0'];
    const chave=c[0]+c[1],im=GOMA[chave]||(GOMA[chave]=caco(c[0],c[1]||c[0],c[2]||c[0]));varios(m.boss?26:9,im,m.x,m.y,{up:.17,sp:.08,s:m.boss?1.6:.95,vida:1500});poeira(m.x,m.y,m.boss?14:4,m.boss?24:8);if(m.boss){SHK={t:performance.now()+600,a:4}}}}}
const GOMA={};
{const _u=update;update=function(dt){_u.apply(this,arguments);try{const now=performance.now(),d=Math.min(60,now-ANT);ANT=now;
  for(let i=PEND.length-1;i>=0;i--){const p=PEND[i];if(P.imp&&now-p.t<900)continue;PEND.splice(i,1);if(p.map!==MAP)continue;if(p.q){quebra(p.o,p.x,p.y);libera(f=>Math.hypot(f.x-p.x*TS-8,f.y-p.y*TS-8)<20)}else lasca(p.o,p.x,p.y)}
  for(let i=TOMBOS.length-1;i>=0;i--){const q=TOMBOS[i];if(q.bateu&&q.map===MAP){parteArvore(q);TOMBOS.splice(i,1)}}
  if(FILA.length&&now-FILA[0].t>2600)libera();bichos();fisica(d)}catch(e){avisoFalha('quebra151: '+e.message)}}}
{const _dc=desenharColeta;desenharColeta=function(now,list){const r=_dc.apply(this,arguments);try{desenha(list)}catch(e){avisoFalha('quebra151d: '+e.message)}return r}}
window.__t151={quebra,parteArvore,PCS,DROPS,FILA};}
