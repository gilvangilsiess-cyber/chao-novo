/* ===== v147 · PASSIVAS REFEITAS: efeitos ligados ao jogo de hoje, ícones próprios e tela nova ===== */
const tx147=(pt,en)=>{try{window.I18N.en[pt]=en}catch(e){}try{if(DIC43&&!DIC43.has(pt)){DIC43.set(pt,en);CACHE43.clear();VAL43=null}}catch(e){}return pt};
const P147=(nv,ic,nome,en,desc,den,ef)=>[nv,tx147(nome,en),tx147(desc,den),ef,ic];
const NOVAS147={
 f:[P147(2,'coracao','Mão de terra','Earth hand','+10 de energia máxima','+10 max energy',{enMax:10}),
    P147(10,'folego','Fôlego de roça','Field stamina','10% de chance de a ferramenta não gastar energia','10% chance a tool uses no energy',{poupa:.1}),
    P147(20,'cesta','Colheita farta','Rich harvest','8% de chance de colher em dobro','8% chance to harvest double',{dupla:.08}),
    P147(30,'moeda','Mão de feirante','Market hand','Tudo que você produz vende 6% mais caro','Everything you produce sells for 6% more',{venda:.06}),
    P147(40,'ovo','Amigo dos bichos','Friend of animals','20% de chance de o animal dar um produto a mais','20% chance an animal gives one extra product',{bicho:.2}),
    P147(50,'broto','Dedo verde','Green thumb','12% de chance de a colheita subir de qualidade','12% chance a crop gains one quality grade',{qualid:.12}),
    P147(60,'coracao2','Raiz funda','Deep root','+20 de energia máxima','+20 max energy',{enMax:20}),
    P147(70,'anzol','Paciência de pescador','Angler patience','Na pesca, a linha aguenta melhor o puxão','When fishing, the line holds a pull better',{linha:.2}),
    P147(80,'livro','Olho de lavrador','Farmer eye','+25% de experiência de Fazendeiro','+25% Farmer experience',{xpF:.25}),
    P147(90,'engrenagem','Oficina ligeira','Quick workshop','Tacho, barril, secador e outras máquinas ficam 20% mais rápidos','Vats, barrels, dryers and other machines run 20% faster',{maq:.2}),
    P147(100,'trofeu','Lenda da Serra (lavoura)','Legend of the hills (fields)','+8% de colheita em dobro e +30 de energia máxima','+8% double harvest and +30 max energy',{dupla:.08,enMax:30})],
 g:[P147(2,'espada','Braço firme','Steady arm','+10% de dano','+10% damage',{dano:.1}),
    P147(10,'escudo','Couro grosso','Thick hide','-8% de dano recebido','-8% damage taken',{defesa:.08}),
    P147(20,'marreta','Golpe pesado','Heavy blow','+8% de dano e o golpe empurra 30% mais longe','+8% damage and blows push 30% farther',{dano:.08,peso:.3}),
    P147(30,'mira','Olho de caçador','Hunter eye','10% de chance de golpe crítico (dano em dobro)','10% chance of a critical hit (double damage)',{crit:.1}),
    P147(40,'escudo2','Pele de pedra','Stone skin','-8% de dano recebido','-8% damage taken',{defesa:.08}),
    P147(50,'chama','Fúria da mina','Mine fury','Com menos da metade da vida, +25% de dano','Below half health, +25% damage',{furia:.25}),
    P147(60,'mira2','Ponto fraco','Weak spot','+8% de chance de crítico','+8% critical chance',{crit:.08}),
    P147(70,'casco','Casca de cascudo','Beetle shell','-9% de dano recebido','-9% damage taken',{defesa:.09}),
    P147(80,'gota','Sangue quente','Hot blood','Cada bicho derrotado devolve 3 de energia e 2 de vida','Each creature beaten restores 3 energy and 2 health',{vamp:3,vida:2}),
    P147(90,'punho','Mão de ferro','Iron hand','+12% de dano','+12% damage',{dano:.12}),
    P147(100,'trofeu2','Lenda da Serra (armas)','Legend of the hills (arms)','+7% de crítico e -8% de dano recebido','+7% critical and -8% damage taken',{crit:.07,defesa:.08})]};
for(const k of['f','g']){PAS40[k].length=0;PAS40[k].push(...NOVAS147[k])}
/* ---------- ícones em meio-pixel ---------- */
const IC147={};
function icone147(n){if(IC147[n])return IC147[n];const D2=(R,x,y,a,b,c)=>disco140(R,x,y,a,b,c),O='#2a1a10';
  const c=tela140(32,32,(g,R)=>{const tri=(x,y,h,cor,d)=>{for(let k=0;k<h;k++)R(x-k*d,y+k,k*d*2+2,1,cor)};
    const coracao=(x,y,s,cor)=>{D2(R,x-4*s,y,5*s,5*s,cor);D2(R,x+4*s,y,5*s,5*s,cor);for(let k=0;k<10*s;k++)R(x-9*s+k*.9,y+k,18*s-k*1.8,1,cor)};
    const escudo=(cor,luz)=>{R(6,4,20,14,O);for(let k=0;k<12;k++)R(6+k,18+k*.9,20-k*2,1,O);R(8,6,16,12,cor);for(let k=0;k<9;k++)R(8+k,18+k,16-k*2,1,cor);R(8,6,6,11,luz)};
    const mira=(cor)=>{D2(R,16,16,12,12,O);D2(R,16,16,10,10,'#f4ece0');D2(R,16,16,7,7,cor);D2(R,16,16,4,4,'#f4ece0');D2(R,16,16,2,2,cor);R(15,1,2,7,O);R(15,24,2,7,O);R(1,15,7,2,O);R(24,15,7,2,O)};
    const trofeu=(cor,luz)=>{R(8,4,16,4,O);D2(R,16,11,9,8,O);D2(R,16,11,7,6,cor);R(9,5,14,6,cor);R(3,6,5,3,O);R(3,8,3,6,O);R(5,13,5,3,O);R(24,6,5,3,O);R(26,8,3,6,O);R(22,13,5,3,O);R(14,18,4,6,O);R(9,23,14,6,O);R(11,24,10,3,'#8a5a30');R(11,6,3,8,luz)};
    if(n==='coracao'||n==='coracao2'){coracao(16,11,1.1,O);coracao(16,12,.9,n==='coracao'?'#e8483c':'#62b858');R(10,9,3,3,'#fff0e8');if(n==='coracao2'){R(15,20,2,9,'#6a421e');R(11,27,10,2,'#6a421e')}}
    else if(n==='folego'){const P=[[19,1,8],[16,5,8],[13,9,8],[10,13,8],[8,16,17],[16,20,7],[13,24,7],[11,28,4]];for(const[x,y,w]of P)R(x-2,y-2,w+4,8,O);for(const[x,y,w]of P){R(x,y,w,4,'#f8c020');R(x,y,3,4,'#fff0a0')}}
    else if(n==='cesta'){R(5,15,22,13,O);R(7,17,18,9,'#b4844a');for(let x=8;x<25;x+=4)R(x,17,1,9,'#6a421e');R(4,14,24,3,'#8a5a30');D2(R,11,12,5,5,'#e8483c');D2(R,20,11,5,5,'#f2c838');D2(R,16,8,4,4,'#62b858')}
    else if(n==='moeda'){D2(R,16,16,13,13,O);D2(R,16,16,11,11,'#d89a20');D2(R,16,16,8,8,'#f8cc48');R(14,9,4,14,'#9a6a10');R(12,11,8,3,'#9a6a10');R(12,18,8,3,'#9a6a10');R(9,8,4,3,'#fff4b0')}
    else if(n==='ovo'){D2(R,16,18,10,12,O);D2(R,16,15,8,8,O);D2(R,16,18,8,10,'#f8e8c8');D2(R,16,15,6,7,'#f8e8c8');D2(R,13,13,2,3,'#ffffff')}
    else if(n==='broto'){R(15,13,3,15,'#3a7a2a');D2(R,9,11,7,5,O);D2(R,9,11,5,3,'#8ad04a');D2(R,23,8,8,5,O);D2(R,23,8,6,3,'#62b858');R(6,27,20,4,O);R(8,27,16,2,'#8a5a30')}
    else if(n==='anzol'){for(const[t,cor]of[[8,O],[4,'#d8dce4']]){const m=t/2;R(21-m,6-m,t,15+t,cor);for(let a=0;a<=180;a+=4){const r=a*Math.PI/180;R(14+Math.cos(r)*7-m,21+Math.sin(r)*7-m,t,t,cor)}R(7-m,15-m,t,6+t,cor)}D2(R,21,5,5,5,O);D2(R,21,5,3,3,'#e8483c');R(8,15,5,3,'#d8dce4')}
    else if(n==='livro'){R(4,6,24,21,O);R(6,8,10,17,'#f4ece0');R(17,8,9,17,'#e8dcc0');for(let y=11;y<23;y+=3){R(8,y,6,1,'#8a7a5a');R(19,y,5,1,'#8a7a5a')}R(15,6,3,21,'#8a2a2a')}
    else if(n==='engrenagem'){for(let k=0;k<8;k++){const a=k*Math.PI/4;D2(R,16+Math.cos(a)*11,16+Math.sin(a)*11,3.5,3.5,O)}D2(R,16,16,11,11,O);D2(R,16,16,9,9,'#c89838');D2(R,13,13,3,3,'#ffe080');D2(R,16,16,4,4,O)}
    else if(n==='trofeu')trofeu('#f2c838','#fff4b0');else if(n==='trofeu2')trofeu('#c8ccd4','#ffffff');
    else if(n==='espada'){for(let k=0;k<18;k++){R(9+k,20-k,5,5,O)}for(let k=0;k<18;k++)R(11+k,21-k,2,2,'#e8ecf4');for(let k=0;k<10;k++)R(5+k,17+k,4,3,'#c89838');R(5,24,6,5,O);R(6,25,4,3,'#7a4a24')}
    else if(n==='escudo')escudo('#a06a3a','#c8925a');else if(n==='escudo2')escudo('#8a8a92','#b8b8c0');
    else if(n==='marreta'){for(let k=0;k<17;k++)R(5+k,25-k,4,4,'#6a421e');R(14,3,15,13,O);R(16,5,11,9,'#8a8a94');R(16,5,11,3,'#c8c8d0')}
    else if(n==='mira')mira('#e8483c');else if(n==='mira2')mira('#8a4ac8');
    else if(n==='chama'){tri(16,2,14,'#d8401c',.75);D2(R,16,20,11,10,'#d8401c');tri(16,10,12,'#f8a020',.6);D2(R,16,22,7,7,'#f8a020');D2(R,16,24,4,5,'#ffe070')}
    else if(n==='casco'){D2(R,16,17,13,11,O);D2(R,16,17,11,9,'#7e766c');R(15,8,2,18,O);for(const[x,y]of[[9,13],[22,13],[8,20],[23,20],[11,8],[20,8]]){D2(R,x,y,2.5,2.5,O);D2(R,x,y,1,1,'#c8bcac')}}
    else if(n==='gota'){tri(16,3,13,O,.8);D2(R,16,20,10,10,O);tri(16,7,9,'#c82838',.8);D2(R,16,20,8,8,'#c82838');D2(R,13,18,2,3,'#ff8a96')}
    else if(n==='punho'){R(7,9,20,15,O);R(9,11,16,11,'#c8c8d0');for(let x=13;x<25;x+=4)R(x,11,1,6,'#6a6a72');R(9,17,10,4,'#9a9aa4');R(10,23,14,7,O);R(12,23,10,5,'#8a2a2a')}
    else if(n==='cultivo'){R(15,12,3,17,'#3a7a2a');D2(R,16,9,5,7,'#f2c838');R(13,6,6,2,'#fff0a0');D2(R,9,18,6,4,'#62b858');D2(R,23,18,6,4,'#62b858')}
    else if(n==='pesca'){D2(R,14,16,11,7,O);D2(R,14,16,9,5,'#4aa0d8');tri(27,9,7,'#4aa0d8',0);R(24,9,6,14,O);R(25,11,4,10,'#4aa0d8');D2(R,9,14,2,2,O);R(10,18,9,2,'#bfe8ff')}
    else if(n==='coleta'){R(5,19,22,9,O);R(7,21,18,5,'#9a6a34');D2(R,25,23,3,3,'#d8b07a');for(let k=0;k<14;k++)R(7+k,17-k,4,4,'#6a421e');R(17,2,10,10,O);R(19,4,7,6,'#b8bcc4')}
    else if(n==='mina'){for(let k=0;k<18;k++)R(6+k,24-k,4,4,'#6a421e');for(let a=200;a<=340;a+=4){const r=a*Math.PI/180;R(17+Math.cos(r)*13,18+Math.sin(r)*13,4,4,'#8a8a94')}D2(R,7,27,5,3,'#4aa0d8')}});
  const out=document.createElement('canvas');out.width=out.height=64;const g=out.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(c,0,0,64,64);return IC147[n]=out.toDataURL()}
/* ---------- o que as passivas novas fazem ---------- */
ef40=function(){const r=R40(),e={enMax:0,poupa:0,dupla:0,xpF:0,xpG:0,dano:0,defesa:0,crit:0,vamp:0,vida:0,venda:0,bicho:0,qualid:0,linha:0,maq:0,peso:0,furia:0},add=o=>{for(const k in o)e[k]=(e[k]||0)+o[k]};
  const lf=nv40(r.fx).L,lg=nv40(r.gx).L;for(const p of PAS40.f)if(lf>=p[0])add(p[3]);for(const p of PAS40.g)if(lg>=p[0])add(p[3]);
  for(const s in r.eq){const id=r.eq[s];if(id&&EQ40[id]&&r.tem[id])add(EQ40[id].b)}
  e.poupa=Math.min(.45,e.poupa);e.dupla=Math.min(.35,e.dupla);e.defesa=Math.min(.6,e.defesa);e.crit=Math.min(.5,e.crit);return e};
EF40=null;
const produzido147=b=>!!(CROPS[b]||FISHD[b]||(ITEMS[b]&&ITEMS[b].artes)||/^(ovo|leite|la)(_|$)/.test(b)||(typeof PRATOS!=='undefined'&&PRATOS[b]));
{const _p=preco;preco=function(id){let p=_p.apply(this,arguments);try{const v=ef40c().venda;if(v&&produzido147((ITEMS[id]&&ITEMS[id].base)||id))p=Math.round(p*(1+v))}catch(e){}return p}}
{const _pa=prodAnimal;prodAnimal=function(a){const r=_pa.apply(this,arguments);try{if(r&&Math.random()<ef40c().bicho)r.n=(r.n||1)+1}catch(e){}return r}}
{const _rq=rolarQualidade;rolarQualidade=function(i){let r=_rq.apply(this,arguments);try{if(r<2&&Math.random()<ef40c().qualid)r++}catch(e){}return r}}
{const _ip=iniciar29;iniciar29=function(){try{if(ef40c().linha)FBAR=Math.min(92,FBAR+Math.round(68*ef40c().linha))}catch(e){}return _ip.apply(this,arguments)}}
{const _um=usarMaquina;usarMaquina=function(i,tx,ty){const antes=S.maq&&S.maq[i]&&S.maq[i].out;const r=_um.apply(this,arguments);
  try{const v=ef40c().maq,m=S.maq&&S.maq[i];if(v&&m&&m.out&&!antes&&m.pronto>tAbs()){m.pronto=tAbs()+Math.round((m.pronto-tAbs())*(1-v));salvar()}}catch(e){}return r}}
{const _f=ferir;ferir=function(m,dn,ux,uy,kb,stun){let d=dn,k=kb;try{const e=ef40c();if(e.furia&&hpOk44()<hpMax44()/2)d*=1+e.furia;if(e.peso&&typeof k==='number')k*=1+e.peso}catch(x){}
  const vivo=m.hp>0,r=_f.call(this,m,d,ux,uy,k,stun);try{const v=ef40c().vida;if(v&&vivo&&m.hp<=0){S.hp44=Math.min(hpMax44(),hpOk44()+v);hud()}}catch(x){}return r}}
/* ---------- a tela ---------- */
for(const [a,b] of [['Status','Status'],['Enfeites','Trinkets'],['Mochila','Backpack'],['Fazendeiro','Farmer'],['Guerreiro','Warrior'],['Ofícios','Crafts'],['Nível','Level'],['Nível máximo.','Max level.'],['Voltar','Back'],['Próxima','Next'],['Toque num ícone para ver o que ele faz.','Tap an icon to see what it does.'],['Tudo somado agora','Everything added up'],['Energia máxima','Max energy'],['Dano','Damage'],['Crítico','Critical'],['Dano recebido','Damage taken'],['Colheita em dobro','Double harvest'],['Não gastar energia','No energy spent'],['Venda','Selling'],['Qualidade','Quality'],['Liberada','Unlocked'],['No nível','At level']])tx147(a,b);
const OFI147=[['cultivo','Cultivo','Farming',l=>'+'+l*3+'% '+tr146(tx147('no preço das colheitas','on crop prices'))],['pesca','Pesca','Fishing',()=>tr146(tx147('Fica mais fácil segurar o peixe','Fish are easier to hold'))],['coleta','Coleta','Foraging',()=>tr146(tx147('Mais madeira por árvore','More wood per tree'))],['mina','Mineração','Mining',()=>tr146(tx147('Mais minério por pedra','More ore per rock'))]];
for(const o of OFI147)tx147(o[1],o[2]);
const CSS147=`#mSt40 .ch147{background:rgba(255,255,255,.5);border-radius:12px;padding:8px 10px;margin-bottom:8px}#mSt40 .ch147 h3{margin:0;display:flex;justify-content:space-between;font-size:15px}
#mSt40 .gr147{display:grid;grid-template-columns:repeat(auto-fill,minmax(46px,1fr));gap:5px;margin-top:4px}#mSt40 .ic147{border:2px solid #b89a6a;border-radius:10px;background:#fff6e0;padding:2px;text-align:center;font-size:10px;font-weight:700;color:#5a3e22}
#mSt40 .ic147 img{width:32px;height:32px;display:block;margin:0 auto;image-rendering:pixelated}#mSt40 .ic147.no{background:#d8ccb0;border-color:#b0a488}#mSt40 .ic147.no img{filter:grayscale(1);opacity:.45}#mSt40 .ic147.sel{border-color:#c8541a;box-shadow:0 0 0 2px #f8b850}
#mSt40 .de147{display:flex;gap:10px;align-items:center;background:#fff6e0;border-radius:10px;padding:8px;margin-top:7px;font-size:13px;min-height:40px;color:#4a321a}#mSt40 .de147 img{width:40px;height:40px;image-rendering:pixelated}#mSt40 .de147 b{display:block}
#mSt40 .so147{display:flex;flex-wrap:wrap;gap:5px}#mSt40 .so147 span{background:#fff6e0;border-radius:8px;padding:3px 8px;font-size:12px;color:#4a321a}`;
let SEL147={f:null,g:null};
const T147=s=>`<span>${s}</span>`;
function caminho147(k,nome,cor){const r=R40(),n=nv40(k==='f'?r.fx:r.gx),L=PAS40[k],prox=L.find(p=>n.L<p[0]),sel=L.find(p=>p[0]===SEL147[k])||prox||L[L.length-1];
  return `<div class="ch147"><h3>${T147(nome)}<span><span>Nível</span> ${n.L}</span></h3><div class="bar40"><i style="width:${n.prox?Math.round(n.x/n.prox*100):100}%;background:${cor}"></i></div>
   <div style="font-size:11px;opacity:.7">${n.prox?`${Math.floor(n.x)} / ${n.prox}`:T147('Nível máximo.')}</div>
   <div class="gr147">${L.map(p=>`<div class="ic147${n.L>=p[0]?'':' no'}${p===sel?' sel':''}" data-p147="${k}${p[0]}"><img src="${icone147(p[4])}" alt="">${p[0]}</div>`).join('')}</div>
   <div class="de147"><img src="${icone147(sel[4])}" alt=""><div><b>${sel[1]}</b><span>${sel[2]}</span><br><small>${n.L>=sel[0]?T147('Liberada'):T147('No nível')+' '+sel[0]}</small></div></div></div>`}
{const _h=html40;html40=function(){if(TAB40!=='status')return _h.apply(this,arguments);const e=ef40(),pc=v=>Math.round(v*100)+'%';
  const soma=[['Energia máxima',energiaMax()],['Colheita em dobro',pc(e.dupla)],['Não gastar energia',pc(e.poupa)],['Venda','+'+pc(e.venda)],['Qualidade','+'+pc(e.qualid)],['Dano','+'+pc(e.dano)],['Crítico',pc(e.crit)],['Dano recebido','-'+pc(e.defesa)]];
  const tabs=`<div class="tb40">${[['status','Status'],['enfeites','Enfeites'],['mochila','Mochila']].map(([k,l])=>`<button data-t40="${k}" class="${TAB40===k?'on':''}">${l}</button>`).join('')}</div>`;
  const ofi=OFI147.map(([k,nm,,d])=>{const l=nivel(k),x=(S.skill&&S.skill[k])||0,a=LV[l],b=LV[l+1];return `<div class="de147"><img src="${icone147(k)}" alt=""><div style="flex:1"><b><span>${nm}</span> · <span>Nível</span> ${l}</b><span>${l?d(l):''}</span><div class="bar40"><i style="width:${b?Math.round((x-a)/(b-a)*100):100}%;background:#c89838"></i></div></div></div>`}).join('');
  return `<h2>Status</h2>${tabs}<div style="font-size:12px;opacity:.75;margin-bottom:6px">${T147('Toque num ícone para ver o que ele faz.')}</div>${caminho147('f','Fazendeiro','#6aa83a')}${caminho147('g','Guerreiro','#c8543a')}
   <div class="ch147"><h3>${T147('Ofícios')}</h3>${ofi}</div><div class="ch147"><h3>${T147('Tudo somado agora')}</h3><div class="so147">${soma.map(([a,b])=>`<span><span>${a}</span> <b>${b}</b></span>`).join('')}</div></div>
   <button class="btn no" id="st40Fecha" style="margin-top:10px">Voltar</button>`}}
document.addEventListener('click',ev=>{const t=ev.target.closest&&ev.target.closest('[data-p147]');if(!t)return;ev.stopPropagation();const k=t.dataset.p147[0];SEL147[k]=+t.dataset.p147.slice(1);sfx('tap');const c=$('mSt40').querySelector('.card'),y=c.scrollTop;render40();c.scrollTop=y},true);
document.head.insertAdjacentHTML('beforeend','<style>'+CSS147+'</style>');
