/* ====== COMEÇO 107: baú como primeiro objetivo, brilho no baú e energia cheia no dia 1 ====== */
setTimeout(()=>{try{
  OBJ56.unshift({id:'bau',t:'Abra o baú da casa',d:'Entre na sua casa pela porta e toque no baú velho. As sementes e as lembranças estão lá.',m:S,ok:()=>!!(S.flags&&S.flags.bauAberto)});
  /* objetivo cumprido não volta: colher esvazia o canteiro e o guia não pode retroceder */
  for(const o of OBJ56){const f=o.ok;o.ok=()=>{const F=S.flags||(S.flags={}),D=F.obj56||(F.obj56={});if(D[o.id])return true;
    if(['arar','plantar','regar'].includes(o.id)&&((S.stats||{}).colheitas||0)>0||f()){D[o.id]=1;return true}return false}}
  Object.assign(I18N.en,{'Abra o baú da casa':'Open the chest in your house','Entre na sua casa pela porta e toque no baú velho. As sementes e as lembranças estão lá.':'Go into your house through the door and tap the old chest. The seeds and keepsakes are inside.','Nada plantado aqui. Plante antes de regar.':'Nothing planted here. Plant before watering.','Terra arada · nada plantado':'Tilled soil · nothing planted'});prepara43();
}catch(e){console.warn('comeco107',e)}},0);
{const _d=desenharDano44;desenharDano44=function(now){_d.apply(this,arguments);try{
  if(!S||S.flags.bauAberto||!MAP||MAP.id!=='minha'||CENA)return;const m=MAP.mov.find(v=>v.id==='bau_velho');if(!m)return;
  const x=(MAP.ox+m.x)*TS+8,y=(MAP.oy+m.y)*TS+8,p=(Math.sin(now/260)+1)/2;ctx.save();
  const g=ctx.createRadialGradient(x,y-4,2,x,y-4,20);g.addColorStop(0,'rgba(255,214,90,'+(.28+.2*p)+')');g.addColorStop(1,'rgba(255,214,90,0)');ctx.fillStyle=g;ctx.fillRect(x-20,y-24,40,40);
  const ay=y-26-p*3;ctx.fillStyle='#2a1608';ctx.beginPath();ctx.moveTo(x-6,ay-5);ctx.lineTo(x+6,ay-5);ctx.lineTo(x,ay+3);ctx.closePath();ctx.fill();
  ctx.fillStyle='#ffd65a';ctx.beginPath();ctx.moveTo(x-4,ay-4);ctx.lineTo(x+4,ay-4);ctx.lineTo(x,ay+1);ctx.closePath();ctx.fill();ctx.restore()}catch(e){}}}
setInterval(()=>{try{if(S&&!S.flags.bauAberto&&!S.flags.eng107&&S.dia===1&&S.ano===1&&S.est===0){const M=energiaMax()+bonusConforto();if(S.energia>=139&&M>140){S.energia=M;S.flags.eng107=1;hud()}}}catch(e){}},600);
