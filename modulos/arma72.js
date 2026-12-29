/* ================= AS OUTRAS ARMAS SE CONQUISTAM (72) =================
   Marreta: o Tião ensina a fabricar quando você desce ao 5º andar da mina (ferro da mina + cabo de madeira).
   Estilingue: o Seu Nonato entrega na primeira vez que você chega à serra, depois do facão.
   Nada disso é comprado nem aparece de graça. */
(()=>{RECEITAS_EXTRA12.push({id:'marreta',q:1,mat:{ferro:8,madeira:20,pedra:10},req:['coleta',3],flag:'marreta72',
  d:'Lenta e pesada, derruba pedra grande. Ferro da mina na cabeça, cabo de madeira. O Tião ensinou.'});
  const FALAS_T=['Você já viu o que essa mina faz com quem bate de leve? Não bate de leve. Precisa de peso.',
    'Trouxe ferro daí de baixo? Com ele eu te ensino a fazer uma marreta. Lenta, mas derruba pedra que o facão não abre.',
    'Já tá no caderno de receitas. Junta o material e fabrica.'];
  const FALAS_N=['Estilingue é coisa de quem sabe mirar, não de quem tem força.',
    'Quem chega na serra precisa de uma arma que alcance lá em cima. Pega esse, era o meu de menino.',
    'Pedra você acha no caminho. Ele mira no mais perto e faz o resto.'];
  let cb=null;
  const _ea=entrarAndar;
  entrarAndar=function(n){
    if(!S.flags.marreta72&&(S.minaMax||0)>=5&&S.flags.espada72){const args=arguments,self=this;
      cb=()=>{S.flags.marreta72=1;toast('O Tião ensinou a marreta. Ela aparece nas receitas quando você tiver ferro, madeira e pedra.');_ea.apply(self,args)};
      narrar('tiao',FALAS_T);return}
    return _ea.apply(this,arguments)};
  let estava=false;
  const _fe=fechar;
  fechar=function(id){const r=_fe.apply(this,arguments);if(id==='mTalk'&&cb){const c=cb;cb=null;setTimeout(c,150)}return r};
  /* chegada à serra: o Nonato entrega o estilingue */
  setInterval(()=>{const na=!!(MAP&&MAP.g===SERRA.g);
    if(na&&!estava&&!S.flags.estilingue72&&S.flags.espada72&&$('mTalk').classList.contains('hide')){
      estava=true;cb=()=>{if(ganho156('estilingue',1)){S.flags.estilingue72=1;bar();toast('O Seu Nonato deu o estilingue. Pedra vira munição.')}};
      narrar('nonato',FALAS_N)}
    if(!na)estava=false},500)})();
