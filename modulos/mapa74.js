/* ================= REGIÃO: LUGARES VISITADOS E ESTADO (74) =================
   Na aba Região, cada lugar que você já pisou ganha um selo verde.
   O painel mostra o que falta conhecer e o estado de cada lugar (fundo da mina, lanterna, obras). */
(()=>{
  const feitos74=()=>S.vis74||(S.vis74={});
  const todos74=()=>Object.keys(REG32);
  // registra a visita a cada 500 ms, sem mexer no jogo
  setInterval(()=>{try{if(!MAP||!S)return;const k=regiaoAtual32();if(k&&REG32[k])feitos74()[k]=1}catch(e){}},500);
  // selo verde nos lugares visitados, por cima do desenho original
  const _pr=pintaRegiao32;
  pintaRegiao32=function(cv,g,W,H){_pr.apply(this,arguments);try{
    const R=Math.min(W,H)*.11,v=feitos74();g.font='700 13px Fira,sans-serif';
    for(const k of todos74()){if(!v[k])continue;const r=REG32[k],p=(typeof POS72!=='undefined'&&POS72[k])||[r.x,r.y],x=p[0]*W,y=p[1]*H,sub=!!r.sub;g.font=`700 ${sub?11:13}px Fira,sans-serif`;const ww=g.measureText(r.nome).width+(sub?46:54),h=sub?34:42,X=x-ww/2,Y=y-h/2;
      const cx=X+2,cy=Y+2,s=8;g.font='700 13px Fira,sans-serif';
      g.save();g.fillStyle='#3fae5a';g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.arc(cx,cy,s,0,7);g.fill();g.stroke();
      g.strokeStyle='#fff';g.lineWidth=2.5;g.lineCap='round';g.beginPath();g.moveTo(cx-s*.5,cy);g.lineTo(cx-s*.1,cy+s*.4);g.lineTo(cx+s*.55,cy-s*.4);g.stroke();g.restore()}
  }catch(e){}};
  // bloco de estado no painel, depois do texto original
  const _i=info32;
  info32=function(k){_i.apply(this,arguments);try{
    const box=$('mp32i');if(!box||!REG32[k])return;const v=feitos74(),ks=todos74(),vis=ks.filter(x=>v[x]).length,falta=ks.filter(x=>!v[x]).map(x=>REG32[x].nome);
    const linhas=[],en=localStorage.getItem('or_lang')==='en',L=(a,b)=>en?b:a,N=x=>en&&window.T43?T43(x):x;
    if(k==='mina')linhas.push(L(`Fundo mais fundo: andar ${S.minaFundo||0}. Atalho liberado até o andar ${S.minaMax||0}.`,`Deepest floor: ${S.minaFundo||0}. Shortcut open down to floor ${S.minaMax||0}.`));
    if(k==='caverna')linhas.push(typeof contar==='function'&&contar('lanterna')?L(`Com a lanterna você entra. Andar mais fundo: ${S.cavFundo||0}.`,`With the lantern you can go in. Deepest floor: ${S.cavFundo||0}.`):L('Precisa de lanterna para entrar.','You need a lantern to go in.'));
    if(k==='serra')linhas.push(typeof projOk==='function'&&projOk('ponte')?L('Ponte nova do Bento: pronta.',"Bento's new bridge: ready."):L('Ponte nova do Bento: ainda em obra.',"Bento's new bridge: still being built."));
    if(k==='praia')linhas.push(typeof projOk==='function'&&projOk('estrada')?L('Estrada nova do Tião: aberta.',"Tião's new road: open."):L('Estrada nova do Tião: ainda em obra.',"Tião's new road: still being built."));
    const st=v[k]?L('Você já esteve aqui.','You have been here.'):L('Você ainda não esteve aqui.','You have not been here yet.');
    const fal=falta.length?`<div style="margin-top:8px"><b>${L('Ainda falta conhecer','Still to discover')} (${falta.length}):</b> ${falta.map(N).join(', ')}</div>`:`<div style="margin-top:8px">${L('Você conheceu todos os lugares.','You have discovered every place.')}</div>`;
    const div=document.createElement('div');div.id='reg74';div.style.marginTop='10px';
    div.innerHTML=`<div><b>${vis} ${L('de','of')} ${ks.length}</b> ${L('lugares conhecidos','places discovered')}. ${st}</div>${linhas.map(l=>`<div style="margin-top:6px">${l}</div>`).join('')}${fal}`;
    const old=document.getElementById('reg74');if(old)old.remove();box.appendChild(div)
  }catch(e){}};
})();
