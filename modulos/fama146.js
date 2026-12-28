/* ===== v146 · FAMA DO SÍTIO, SEGREDOS DA SERRA E VISITA POR CÓDIGO ===== */
const R146=()=>S.r146||(S.r146={fama:{},seg:{},ganhos:{},dia:0,hoje:0});
const esc146=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tr146=s=>window.T43?T43(s):s;
/* ---------- fama: nasce do que o jogador faz ---------- */
const FAMAS146=[
 {id:'roca',k:'colheitas',m:[150,600,2000],n:['Roceiro','Farmer'],v:b=>!!CROPS[b],d:['Colheitas vendem mais caro.','Crops sell for more.']},
 {id:'pesca',k:'peixes',m:[30,120,400],n:['Pescador','Angler'],v:b=>!!FISHD[b],d:['Peixes vendem mais caro.','Fish sell for more.']},
 {id:'artes',k:'artes',m:[20,80,250],n:['Mestre de ofício','Master artisan'],v:b=>!!(ITEMS[b]&&ITEMS[b].artes),d:['Queijos, doces e conservas vendem mais caro.','Cheese, sweets and preserves sell for more.']},
 {id:'bicho',k:'bichos',m:[40,160,500],n:['Criador','Rancher'],v:b=>/^(ovo|leite|la)(_|$)/.test(b),d:['Ovos, leite e lã vendem mais caro.','Eggs, milk and wool sell for more.']},
 {id:'coz',k:'cozinhou',m:[25,100,300],n:['Cozinheiro','Cook'],v:b=>typeof PRATOS!=='undefined'&&!!PRATOS[b],d:['Pratos vendem mais caro.','Dishes sell for more.']},
 {id:'gruta',k:'gosmas',m:[50,200,600],n:['Valente da gruta','Cave hero'],v:b=>/^(pedra|cobre|ferro|ouro|cristal|gema)/.test(b),d:['Minérios vendem mais caro.','Ores sell for more.']}];
const GRAU146=[['','',''],['de respeito','respected'],['afamado','renowned'],['lenda da serra','legend of the hills']];
for(const f of FAMAS146){tx144(...f.n);tx144(...f.d)}for(let i=1;i<4;i++)tx144(...GRAU146[i]);
const grau146=f=>{const v=(S.stats&&S.stats[f.k])||0;return v>=f.m[2]?3:v>=f.m[1]?2:v>=f.m[0]?1:0};
const titulo146=()=>{let m=null,s=0;for(const f of FAMAS146){const g=grau146(f),p=g*10+Math.min(9,((S.stats&&S.stats[f.k])||0)/f.m[2]);if(g&&p>s){s=p;m=f}}return m?tr146(m.n[0])+' '+tr146(GRAU146[grau146(m)][0]):''};
{const _p=preco;preco=function(id){let p=_p.apply(this,arguments);try{const b=(ITEMS[id]&&ITEMS[id].base)||id;let g=0;for(const f of FAMAS146)if(f.v(b))g=Math.max(g,grau146(f));if(g)p=Math.round(p*(1+.05*g))}catch(e){}return p}}
setInterval(()=>{try{if(!S||!S.nomeFazenda||CENA)return;const R=R146();for(const f of FAMAS146){const g=grau146(f);if(g>(R.fama[f.id]||0)){R.fama[f.id]=g;sfx('nivel');toast(tr146(tx144('Nova fama do sítio:','New farm renown:'))+' '+tr146(f.n[0])+' '+tr146(GRAU146[g][0]));anotar(tr146(f.n[0])+' '+tr146(GRAU146[g][0]));salvar();break}}}catch(e){}},3000);
{const _f=falar;falar=function(n){const A=S.amigos[n.id],nova=A&&A.conheceu&&!A.falou;const r=_f.apply(this,arguments);try{const t=titulo146();if(nova&&t&&typeof TK!=='undefined'&&TK&&TK.n===n&&A.falou&&Math.random()<.3){
  TK.falas.push(tr146(tx144('Na vila já te chamam de','In the village they already call you'))+' '+t+'. '+tr146(tx144('Eu concordo.','I agree.')))}}catch(e){}return r}}
/* ---------- segredos da serra ---------- */
const noite146=()=>S.min>=1200||S.min<60;
const SEG146=[
 {id:'borboletas',map:()=>VILA,x:11,y:22,n:['A roda das borboletas','The butterfly ring'],dica:['Na primavera, cedo, a praça guarda uma dança.','In spring, early, the square keeps a dance.'],ok:()=>S.est===0&&S.min>=360&&S.min<480&&!S.chuva,cor:['#ffd23a','#ff8ac0','#8ad0ff'],tipo:'asa'},
 {id:'vagalumes',map:()=>S,x:30,y:30,n:['A clareira dos vagalumes','The firefly glade'],dica:['Noite de verão, no seu próprio chão.','A summer night, on your own land.'],ok:()=>S.est===1&&noite146()&&!S.chuva,cor:['#d8ff6a','#fff4a0'],tipo:'luz'},
 {id:'folhas',map:()=>VILA,x:42,y:25,n:['A folha que sobe o rio','The leaf that swims upstream'],dica:['No outono, à tardinha, olhe a beira do rio.','In autumn, late afternoon, watch the riverbank.'],ok:()=>S.est===2&&S.min>=960&&S.min<1110,cor:['#f08a30','#ffd468','#cc4630'],tipo:'folha'},
 {id:'geada',map:()=>S,x:10,y:30,n:['A ferradura na geada','The horseshoe in the frost'],dica:['No inverno, antes do sol, alguém passou.','In winter, before the sun, someone walked by.'],ok:()=>S.est===3&&S.min>=360&&S.min<420,cor:['#e8f8ff','#aed8ff'],tipo:'gelo'},
 {id:'poca',map:()=>VILA,x:31,y:11,n:['A poça que mostra o sino','The puddle that shows the bell'],dica:['Com chuva, a capela conta uma coisa.','When it rains, the chapel tells something.'],ok:()=>!!S.chuva&&S.est!==3,cor:['#8ac8ff','#e8f6ff'],tipo:'agua'},
 {id:'sonho',map:()=>S,arv:1,n:['O sonho da Árvore','The dream of the Tree'],dica:['Quando a Aurora estiver inteira, fique perto dela à noite.','When the Aurora is whole, stay near it at night.'],ok:()=>noite146()&&typeof fase140==='function'&&S.arv&&S.arv.plantou&&fase140()===4,cor:['#ffaed0','#9af0d0','#fff4c0'],tipo:'luz'}];
for(const q of SEG146){tx144(...q.n);tx144(...q.dica)}
const POS146={};
function onde146(q){if(MAP!==q.map()||MAP.interior)return null;const c=q.id+(S.arv&&S.arv.pos||'');if(POS146[c])return POS146[c];let[bx,by]=q.arv?[S.arv.pos[0]+1,S.arv.pos[1]+2]:[q.x,q.y];
  for(let r=0;r<10;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;if(!solid(bx+dx,by+dy))return POS146[c]=[(bx+dx)*TS+8,(by+dy)*TS+10]}return null}
function achar146(q){R146().seg[q.id]=diaAbs();const n=Object.keys(R146().seg).length,premio=1500*n;S.dinheiro+=premio;S.energia=energiaMax();sfx('nivel');vib([30,60,30]);hud();anotar(tr146(q.n[0])+' ('+n+'/6)');salvar();
  nota(tr146(tx144('Segredo da serra','Secret of the hills')),`<p><b>${tr146(q.n[0])}</b></p><p style="margin-top:8px">${tr146(tx144('Você parou na hora certa, no lugar certo. O cansaço foi embora.','You stopped at the right time, in the right place. Your weariness is gone.'))}</p><p style="margin-top:8px">+${premio.toLocaleString('pt-BR')} · ${n}/6</p>`)}
setInterval(()=>{try{if(!S||!S.nomeFazenda||CENA||document.querySelector('.modal:not(.hide)'))return;for(const q of SEG146){if(R146().seg[q.id]||!q.ok())continue;const p=onde146(q);if(p&&Math.hypot(S.px-p[0],S.py-p[1])<15){achar146(q);break}}}catch(e){}},500);
{const _dc=desenharColeta;desenharColeta=function(now,list){const r=_dc.apply(this,arguments);try{for(const q of SEG146){if(R146().seg[q.id]||!q.ok())continue;const p=onde146(q);if(!p)continue;const[x,y]=p;
  list.push({b:y+4,d:()=>{for(let k=0;k<9;k++){const a=now/(q.tipo==='asa'?700:1800)+k*.7,cor=q.cor[k%q.cor.length];let px=x+Math.cos(a)*(10+k%3*3),py=y-6+Math.sin(a*(q.tipo==='luz'?1.7:1))*6;
    if(q.tipo==='folha'){const u=(now/3200+k/9)%1;px=x+14-u*28;py=y-2+Math.sin(u*9+k)*3}if(q.tipo==='gelo'){const g=Math.PI*(.15+k/8*1.7);px=x+Math.cos(g)*9;py=y-4-Math.sin(g)*8}
    if(q.tipo==='agua'){if(k<3){const u=(now/1600+k/3)%1;ctx.globalAlpha=1-u;ctx.strokeStyle=cor;ctx.lineWidth=.8;ctx.beginPath();ctx.ellipse(x,y-3,3+u*12,1.5+u*5,0,0,7);ctx.stroke();ctx.globalAlpha=1}continue}
    ctx.fillStyle=cor;if(q.tipo==='asa'){const b=Math.abs(Math.sin(now/90+k))*2.4+.6;ctx.fillRect(px-b,py-1,b,2);ctx.fillRect(px+.6,py-1,b,2);ctx.fillStyle='#2a1a1a';ctx.fillRect(px,py-1,.8,2.4)}else{ctx.globalAlpha=.6+.4*Math.sin(now/300+k);ctx.fillRect(px-.8,py-.8,1.8,1.8);ctx.globalAlpha=1}
    if(q.tipo==='luz'){ectx.fillStyle='rgba(220,255,130,.45)';ectx.fillRect(px-2.5,py-2.5,5,5)}}}})}}catch(e){}return r}}
/* ---------- visita entre sítios: um código de texto, sem servidor e sem nome do jogador ---------- */
const FW146=48,FH146=40,CH146='0123456789';
const rle146=a=>{const o=[];for(let i=0;i<a.length;){let n=1;while(i+n<a.length&&a[i+n]===a[i])n++;o.push([a[i],n]);i+=n}return o};
const unrle146=r=>{const a=[];if(!Array.isArray(r))return a;for(const p of r){const n=Math.min(Math.max(0,p[1]|0),FW146*FH146-a.length);for(let i=0;i<n;i++)a.push(typeof p[0]==='string'?p[0].slice(0,1):'')}return a};
function gerar146(presente){const g=[],o=[],c=[];for(let y=0;y<FH146;y++)for(let x=0;x<FW146;x++){const i=idx(x,y);g.push(S.g[i]||'g');o.push(S.o[i]||'');const cr=S.crops[i];if(cr)c.push([y*FW146+x,cr.tipo,stage(cr)])}
  const d={v:1,id:Math.random().toString(36).slice(2,10),n:String(S.nomeFazenda||'').slice(0,30),t:titulo146(),e:S.est,g:rle146(g),o:rle146(o),c,p:presente||null};
  return 'OR1.'+btoa(unescape(encodeURIComponent(JSON.stringify(d))))}
function ler146(txt){try{const s=String(txt).replace(/\s+/g,'');if(!s.startsWith('OR1.')||s.length>120000)return null;const d=JSON.parse(decodeURIComponent(escape(atob(s.slice(4)))));if(d.v!==1||!Array.isArray(d.c))return null;
  d.g=unrle146(d.g);d.o=unrle146(d.o);if(d.g.length!==FW146*FH146)return null;d.n=String(d.n||'').slice(0,30);d.t=String(d.t||'').slice(0,60);d.id=String(d.id||'').slice(0,12);d.e=Math.max(0,Math.min(3,d.e|0));
  d.c=d.c.slice(0,FW146*FH146).filter(a=>Array.isArray(a)&&Object.prototype.hasOwnProperty.call(CROPS,a[1])&&a[0]>=0&&a[0]<FW146*FH146);
  const p=d.p;d.p=Array.isArray(p)&&podeDar146(p[0])&&(p[1]|0)>0?[p[0],Math.min(5,p[1]|0)]:null;return d}catch(e){return null}}
const podeDar146=id=>typeof id==='string'&&Object.prototype.hasOwnProperty.call(ITEMS,id)&&!ITEMS[id].tool&&!ITEMS[id].unico&&ITEMS[id].venda>0&&ITEMS[id].venda<=600;
function pintar146(d){const c=document.createElement('canvas'),T=16;c.width=FW146*T;c.height=FH146*T;const g=c.getContext('2d');g.imageSmoothingEnabled=false;
  const base=['#6aa83e','#5a9a34','#b08a3a','#dfe8f0'][d.e],escuro=['#579232','#4a842a','#96742e','#c4d2e0'][d.e];
  const at=(a,x,y)=>x>=0&&y>=0&&x<FW146&&y<FH146?a[y*FW146+x]:'';
  for(let y=0;y<FH146;y++)for(let x=0;x<FW146;x++){const t=at(d.g,x,y),X=x*T,Y=y*T;g.fillStyle=t==='w'||t==='q'?'#3a7ab8':t==='p'||t==='n'?'#c8a46a':base;g.fillRect(X,Y,T,T);
    let h=(x*73+y*151)%97;for(let k=0;k<5;k++){h=(h*41+13)%251;g.fillStyle=t==='w'||t==='q'?'#8ac0e8':t==='p'?'#a8854e':escuro;g.fillRect(X+h%15,Y+(h*7)%15,t==='w'?4:1,t==='w'?1:2)}
    if(t==='t'){const m=(at(d.g,x,y-1)==='t'?1:0)|(at(d.g,x+1,y)==='t'?2:0)|(at(d.g,x,y+1)==='t'?4:0)|(at(d.g,x-1,y)==='t'?8:0);g.drawImage(solo142(m,(x*7+y*3)%3,0),X,Y,T,T)}}
  const planta={};for(const a of d.c)planta[a[0]]=a;
  for(let y=0;y<FH146;y++)for(let x=0;x<FW146;x++){const i=y*FW146+x,o=d.o[i],X=x*T,Y=y*T,a=planta[i];
    if(a){const im=ART['crop_'+a[1]+'_'+Math.max(0,Math.min(4,a[2]|0))];if(im)g.drawImage(im,X+8-im.width/AR/2,Y+15-im.height/AR,im.width/AR,im.height/AR)}
    if(!o)continue;
    if(o==='T'||o==='F'||o==='G'){const im=ART[(o==='F'?'forest':'tree')+d.e];if(im)g.drawImage(im,X-4,Y-15,im.width/AR,im.height/AR)}
    else if(o==='f'){g.fillStyle='#3a1f0e';g.fillRect(X+5,Y,6,15);g.fillStyle='#b8773c';g.fillRect(X+6,Y+1,4,13);if(at(d.o,x+1,y)==='f'){g.fillStyle='#94592c';g.fillRect(X+8,Y+4,16,3);g.fillRect(X+8,Y+9,16,3)}}
    else if(SPR_MAQ[o]){const im=SPR_MAQ[o];g.drawImage(im,X+8-im.width/AR/2,Y+15-im.height/AR,im.width/AR,im.height/AR)}
    else{g.fillStyle='rgba(20,20,20,.3)';g.beginPath();g.ellipse(X+8,Y+12,5,2,0,0,7);g.fill();g.fillStyle='#8a8a82';g.beginPath();g.ellipse(X+8,Y+10,4,3,0,0,7);g.fill();g.fillStyle='#c4c4ba';g.fillRect(X+6,Y+8,3,1)}}
  const casa=ART.house0;if(casa)g.drawImage(casa,5*T,7*T-80,casa.width/AR,casa.height/AR);return c}
document.body.insertAdjacentHTML('beforeend',`<div class="modal hide" id="mVisita"><div class="card panel"><span class="ribbon" id="vsTit"></span><div id="vsBody" class="page" style="max-height:66vh;overflow:auto"></div><button class="btn no" id="vsFechar"></button></div></div>`);
$('vsFechar').addEventListener('click',()=>fechar('mVisita'));
function abrirSitio146(){const R=R146();$('vsTit').textContent=tr146(tx144('Meu sítio','My farm'));$('vsFechar').textContent=tr146('Fechar');
  const famas=FAMAS146.map(f=>{const g=grau146(f),v=(S.stats&&S.stats[f.k])||0;return `<p><b>${tr146(f.n[0])}</b> ${g?'· '+tr146(GRAU146[g][0])+' (+'+g*5+'%)':''}<br><small>${tr146(f.d[0])} ${g<3?v+'/'+f.m[g]:'✓'}</small></p>`}).join('');
  const segs=SEG146.map(q=>`<p>${R.seg[q.id]?'✓ <b>'+tr146(q.n[0])+'</b>':'? <i>'+tr146(q.dica[0])+'</i>'}</p>`).join('');
  const opts=S.inv.map((s,i)=>s&&podeDar146(s.id)?`<option value="${i}">${esc146(ITEMS[s.id].nome)} ×${Math.min(5,s.q)}</option>`:'').join('');
  $('vsBody').innerHTML=`<h3>${tr146(tx144('Visitar um sítio','Visit a farm'))}</h3><textarea id="vsCod" rows="3" style="width:100%" placeholder="${tr146(tx144('Cole aqui o código de um amigo','Paste a friend\'s code here'))}"></textarea><button class="btn" id="vsVer">${tr146(tx144('Visitar','Visit'))}</button><div id="vsVista"></div>
   <h3 style="margin-top:12px">${tr146(tx144('Compartilhar o meu','Share mine'))}</h3><select id="vsDar" style="width:100%"><option value="">${tr146(tx144('Sem presente','No gift'))}</option>${opts}</select><button class="btn go" id="vsGerar">${tr146(tx144('Criar código','Create code'))}</button><textarea id="vsMeu" rows="3" style="width:100%" readonly></textarea>
   <h3 style="margin-top:12px">${tr146(tx144('Fama do sítio','Farm renown'))}</h3>${famas}<h3 style="margin-top:12px">${tr146(tx144('Segredos da serra','Secrets of the hills'))}</h3>${segs}`;
  $('vsGerar').onclick=()=>{let p=null;const i=$('vsDar').value;if(i!==''){const s=S.inv[+i];if(s&&podeDar146(s.id)){const q=Math.min(5,s.q);p=[s.id,q];s.q-=q;if(s.q<=0)S.inv[+i]=null;bar();salvar();$('vsDar').options[$('vsDar').selectedIndex].remove()}}
    const t=$('vsMeu');t.value=gerar146(p);t.select();try{navigator.clipboard.writeText(t.value).then(()=>toast(tx144('Código copiado. Mande para quem quiser.','Code copied. Send it to whoever you like.'))).catch(()=>{})}catch(e){}};
  $('vsVer').onclick=()=>{const d=ler146($('vsCod').value),v=$('vsVista');if(!d){v.textContent=tr146(tx144('Código inválido.','Invalid code.'));return}
    v.innerHTML=`<p><b>${esc146(d.n)}</b>${d.t?' · '+esc146(d.t):''}</p>`;const c=pintar146(d);c.style.cssText='width:100%;image-rendering:pixelated;border-radius:8px';v.appendChild(c);
    const R=R146();if(R.dia!==diaAbs()){R.dia=diaAbs();R.hoje=0}
    if(d.p&&!R.ganhos[d.id]&&R.hoje<3&&addItem(d.p[0],d.p[1])){R.ganhos[d.id]=1;R.hoje++;bar();salvar();toast(tr146(tx144('Presente recebido:','Gift received:'))+' '+d.p[1]+'× '+ITEMS[d.p[0]].nome)}};
  abrir('mVisita')}
{const box=document.querySelector('#mAjustes .card');if(box){const b=document.createElement('button');b.className='btn go';b.id='btnSitio146';b.textContent=tx144('Meu sítio: fama, segredos e visitas','My farm: renown, secrets and visits');box.insertBefore(b,$('ajClose'));b.addEventListener('click',()=>{fechar('mAjustes');abrirSitio146()})}}
window.__t146={gerar146,ler146,pintar146,abrirSitio146,SEG146,onde146,titulo146};
