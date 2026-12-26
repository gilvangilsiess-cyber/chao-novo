/* ================= O FACÃO DA PORTA DA MINA (72) =================
   Antes, o facão aparecia sozinho ao entrar na mina, sem história. Agora é um evento na porta:
   o Tião fala, a conversa termina, e só então o facão é entregue e a entrada acontece.
   Enquanto a primeira conversa não termina, a mina não abre. Sem arma, ninguém desce. */
(()=>{const FALAS72=[
  'Não entra aí sem nada na mão. A mina é escura e tem bicho que não espera.',
  'Essa lâmina era do meu pai. Ficou atrás do balcão a vida toda, esperando alguém que precisasse.',
  'Pega. Não é presente, é pra você voltar inteiro. As outras armas você vai conquistar, e aí eu conto a história de cada uma.'];
  const _ea=entrarAndar;
  entrarAndar=function(n){
    if(S.flags.espada72)return _ea.apply(this,arguments);
    const args=arguments;
    window.__cb72=()=>{
      if(!addItem('facao',1)){toast('Sua mochila está cheia. Esvazie um espaço e volte à porta da mina.');return}
      S.flags.espada72=1;S.flags.facao=1;bar();
      toast('O Tião deixou o facão nas suas mãos. Use Esquiva pra escapar do bote das gosmas!');
      _ea.apply(this,args)};
    S.flags.facao=1;
    narrar('tiao',FALAS72)};
  const _fe=fechar;
  fechar=function(id){const r=_fe.apply(this,arguments);if(id==='mTalk'&&window.__cb72){const c=window.__cb72;window.__cb72=null;setTimeout(c,150)}return r};
})();
