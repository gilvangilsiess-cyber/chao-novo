/* ================= BAÚ NOVO (72) =================
   O mesmo baú (mesma função: guarda 18 e 36 coisas), com aparência de baú de verdade:
   tampa abaulada, tábuas, faixas de metal, rebites e fecho. O baú reforçado tem mais ferragem. */
(()=>{const desenha72=(ferro)=>(g,p)=>{
  /* sombra no chão */
  p(2,31,28,2,'#2a1a0c');
  /* corpo: tábuas com uma linha escura entre elas */
  const corpo=ferro?'#8c4a2c':'#9a6434',tab=ferro?'#5e2a18':'#6a4220';
  p(3,16,26,15,corpo);
  p(3,20,26,1,tab);p(3,24,26,1,tab);p(3,28,26,1,tab);
  /* faixas de metal: duas no corpo, mais uma no reforçado */
  const metal=ferro?'#6c6c78':'#4e4e5a';
  p(3,16,26,2,metal);p(3,29,26,2,metal);
  if(ferro)p(14,16,4,15,metal);
  /* rebites nos cantos */
  for(const[x,y]of[[4,18],[27,18],[4,27],[27,27]])p(x,y,1,1,'#c8c8d4');
  /* tampa abaulada, com luz em cima e linha de encaixe */
  const tampa=ferro?'#a8512e':'#b57c44';
  p(2,6,28,10,tampa);p(4,4,24,2,tampa);
  p(4,5,24,1,ferro?'#d8805a':'#e0a46a');
  p(2,15,28,1,'#3a2210');
  /* fecho: placa de metal com fechadura */
  p(12,11,8,7,'#c9a24a');p(14,13,4,3,'#2a1a0a');p(15,15,2,2,'#2a1a0a');
  /* ferragem de canto da tampa */
  if(ferro){p(2,6,3,3,'#c9a24a');p(27,6,3,3,'#c9a24a')}
};
for(const[id,ferro]of[['bau_madeira',0],['bau_ferro',1]]){const M=(typeof MOV!=='undefined')&&MOV[id];if(!M)continue;M.spr=desenha72(ferro);
  try{delete SPRM[id]}catch(e){}try{delete ART['ic_'+id]}catch(e){}try{iconeMovel(id)}catch(e){}}})();
/* caixa de correio e baú não ficam colados: nem a caixa na frente do baú, nem o baú na frente da caixa */
(()=>{const perto72=(tx,ty,ehA)=>{for(const[dx,dy]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]]){try{const m=movAt(tx+dx,ty+dy);if(m&&ehA(m.id))return true}catch(e){}}return false};
  const ehBau=id=>!!BAUS21[id],ehCaixa=id=>id==='caixa_correio';
  const _dt=decorTap;decorTap=function(tx,ty){const it=S.inv[S.sel];
    if(it&&ehCaixa(it.id)&&perto72(tx,ty,ehBau)){toast('A caixa de correio não fica colada no baú. Deixe um espaço entre os dois.');sfx('tap');return}
    if(it&&ehBau(it.id)&&perto72(tx,ty,ehCaixa)){toast('O baú não fica colado na caixa de correio. Deixe um espaço entre os dois.');sfx('tap');return}
    return _dt.apply(this,arguments)}})();
