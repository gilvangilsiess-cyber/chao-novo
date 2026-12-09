/* ================= DANO 44: números de dano estilo Ragnarok + combate revisto ================= */
/* tipos: bate (você acerta), crit (crítico), combo, leva (você apanha), cura, erra (esquiva), xp */
const DN44=[];let CRIT44=0,COMBO44={n:0,t:0,mult:1},ESQ44=0;
const COR44={bate:['#ffffff','#d8e4ff'],crit:['#fffde0','#ffd23a'],combo:['#ffe2a0','#ff9a3a'],leva:['#ff8a8a','#e0283a'],cura:['#b8ff9a','#3ec85a'],erra:['#bfe6ff','#5aa8e8'],xp:['#e8c8ff','#a46ae8']};
function dano44(x,y,txt,tipo){const lado=(Math.random()<.5?-1:1)*(.6+Math.random()*.6);const n=DN44.filter(d=>performance.now()-d.t<260&&Math.abs(d.x-x)<14).length;
  DN44.push({x,y:y-n*6,txt:String(txt),tipo,t:performance.now(),lado});if(DN44.length>40)DN44.shift()}
function estrela44(c,r,n,cor1,cor2,rot){c.save();c.rotate(rot);c.beginPath();for(let i=0;i<n*2;i++){const a=i/(n*2)*Math.PI*2,rr=i%2?r*.45:r;c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}c.closePath();
  const g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,cor1);g.addColorStop(1,cor2);c.fillStyle=g;c.fill();c.restore()}
function desenharDano44(now){if(!MAP)return;const c=ctx;c.save();
  /* barras de vida dos bichos (aparecem por 3s depois de apanhar) */
  if(MAP.mobs)for(const m of MAP.mobs){if(!m.hp0||m.hp<=0||!(m.hit&&now-m.hit<3000))continue;const w=16,r=Math.max(0,m.hp/m.hp0),x=Math.round(m.x-w/2),y=Math.round(m.y+3);
    c.globalAlpha=now-m.hit>2600?(3000-(now-m.hit))/400:1;c.fillStyle='#1a0e08';c.fillRect(x-1,y-1,w+2,4);c.fillStyle='#4a1a1a';c.fillRect(x,y,w,2);
    if(m.hpV==null)m.hpV=r;m.hpV+=(r-m.hpV)*.08;c.fillStyle='#ffe6a0';c.fillRect(x,y,w*m.hpV,2);c.fillStyle=r>.5?'#5ad84a':r>.25?'#f0c030':'#ff4a3a';c.fillRect(x,y,w*r,2);c.globalAlpha=1}
  /* números */
  for(let i=DN44.length-1;i>=0;i--){const d=DN44[i],e=now-d.t,dur=d.tipo==='crit'?1150:d.tipo==='xp'?1300:950;if(e>dur){DN44.splice(i,1);continue}const a=e/dur;
    const pop=e<110?(d.tipo==='crit'?2.6:2)-((d.tipo==='crit'?1.6:1)*(e/110)):1+(d.tipo==='crit'?Math.sin(Math.min(1,(e-110)/180)*Math.PI)*.15:0);
    const sobe=d.tipo==='leva'?14:d.tipo==='xp'?16:22,yy=d.y-sobe*(1-Math.pow(1-Math.min(1,a*1.4),3))+(a>.7?(a-.7)*8:0),xx=d.x+d.lado*7*a;
    c.globalAlpha=a>.72?1-(a-.72)/.28:1;c.save();c.translate(Math.round(xx*AR)/AR,Math.round(yy*AR)/AR);c.scale(pop,pop);
    if(d.tipo==='crit'){estrela44(c,11,8,'rgba(255,250,200,.95)','rgba(255,70,30,.0)',e/260);estrela44(c,7.5,6,'rgba(255,230,120,.9)','rgba(255,120,40,.2)',-e/340)}
    const big=d.tipo==='crit'?9:d.tipo==='xp'||d.tipo==='erra'?5.5:d.tipo==='combo'?8:7.5;
    c.font=`900 ${big}px "Serra","Fira",sans-serif`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';
    c.lineWidth=d.tipo==='crit'?3:2.4;c.strokeStyle='#1a0a04';c.strokeText(d.txt,0,0);
    const [c1,c2]=COR44[d.tipo]||COR44.bate,g=c.createLinearGradient(0,-big/2,0,big/2);g.addColorStop(0,c1);g.addColorStop(1,c2);c.fillStyle=g;c.fillText(d.txt,0,0);
    if(d.tipo==='crit'){c.globalAlpha*=.55;c.fillStyle='#ffffff';c.fillText(d.txt,-.4,-.6)}
    c.restore();c.globalAlpha=1}
  c.restore()}

/* os números antigos viram números novos */
{const _af=addFx;addFx=function(tx,ty,txt,cor){try{const s=String(txt),x=tx*TS+8,y=ty*TS,now=performance.now();
    if(s==='Crítico!'){CRIT44=now;return}
    let m=/^-(\d+(?:\.\d+)?)$/.exec(s);
    if(m){const v=Math.max(1,Math.round(+m[1]));if(cor==='#ff6a5a'){dano44(S.px,S.py-26*DK,v,'leva');return}
      const crit=now-CRIT44<60;if(crit){HITSTOP=Math.max(HITSTOP,now+70);SHK={t:now+180,a:2.2};vib([15,20,30])}
      dano44(x,y-2,v,crit?'crit':COMBO44.mult>1?'combo':'bate');return}
    m=/^Contra-ataque! -(\d+(?:\.\d+)?)$/.exec(s);if(m){dano44(x,y-2,Math.max(1,Math.round(+m[1])),'crit');_af.call(this,tx,ty-.35,'Contra-ataque!','#ffe066');return}
  }catch(e){}return _af.apply(this,arguments)}}

/* variação de dano, combo do facão, mira automática, barra de vida do bicho, EXP */
{const _f=ferir;ferir=function(m,dn,ux,uy,kb,stun){const now=performance.now();if(m.hp0==null)m.hp0=Math.max(m.max||m.hp,1);
  let d=dn*(.88+Math.random()*.24)*(COMBO44.mult||1);if(COMBO44.mult>1){kb*=1.7}
  const vivo=m.hp>0,r=_f.call(this,m,d,ux,uy,kb,stun);
  try{if(vivo&&m.hp<=0){dano44(m.x,m.y-26,'+'+(6+(m.tipo||0)*3)+' EXP','xp');m.hp0=null}}catch(e){}return r}}
{const _ga=golpeArma;golpeArma=function(id){const now=performance.now();
  /* mira: vira pro bicho mais perto antes do golpe (no celular ajuda muito) */
  try{if(ARMAS[id]&&!ARMAS[id].tiro&&MAP.mobs){let best=null,bd=34;for(const m of MAP.mobs){if(m.hp<=0)continue;const dx=m.x-S.px,dy=(m.y-4)-(S.py-6),dd=Math.hypot(dx,dy);if(dd<bd){bd=dd;best=[dx,dy]}}
    if(best)S.dir=Math.abs(best[0])>Math.abs(best[1])?(best[0]>0?'right':'left'):(best[1]>0?'down':'up')}}catch(e){}
  /* combo: 3 golpes no ritmo, o terceiro é mais forte */
  if(id==='facao'){COMBO44.n=(now-COMBO44.t<700&&COMBO44.acertou)?COMBO44.n+1:1;if(COMBO44.n>3)COMBO44.n=1}else COMBO44.n=0;
  COMBO44.mult=COMBO44.n===3?1.6:1;
  const r=_ga.apply(this,arguments);COMBO44.t=now;COMBO44.acertou=r>0;
  if(COMBO44.n===3&&r>0){SHK={t:now+160,a:1.6};HITSTOP=Math.max(HITSTOP,now+60);dano44(S.px,S.py-34*DK,'COMBO ×3','combo')}
  if(id==='facao'&&r===0&&ARMAS[id])COMBO44.n=0;
  COMBO44.mult=1;return r}}

/* esquiva perfeita: um bicho chegou junto enquanto você rolava */
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);try{const now=performance.now();
  if(P.iframe>now&&MAP&&MAP.mobs&&now-ESQ44>600){for(const m of MAP.mobs){if(m.hp>0&&Math.hypot(S.px-m.x,S.py-m.y)<12){ESQ44=now;dano44(S.px,S.py-28*DK,'Esquivou!','erra');try{sfx('tap')}catch(e){}break}}}
  if(MAP&&MAP.tiros&&P.iframe>now&&now-ESQ44>600){for(const t of MAP.tiros){if(t.dono!=='p'&&Math.hypot(S.px-t.x,S.py-8-t.y)<9){ESQ44=now;dano44(S.px,S.py-28*DK,'Esquivou!','erra');break}}}
  }catch(e){}return r}}

window.desenharDano44=desenharDano44;
window.dano44=dano44;
