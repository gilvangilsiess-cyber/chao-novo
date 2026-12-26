/* ================= COMIDA (72) =================
   Peixes, frutos do mar e queijos de cabra não davam pra comer. Agora dão, com energia pelo preço.
   Fica de fora: iscas, massa de isca, minhoca e o baiacu (a própria descrição diz que não se come). */
(()=>{const LISTA72=['piaba','jundia','piapara','curimbata','mucum','lambari_rv','cachorra','pintado','piranha','cavala','badejo','camarao','lagostim','caranguejo','siri','ostra','queijo_cabra_p','queijo_cabra_o'];
  for(const k of LISTA72){const I=ITEMS[k];if(!I||I.comida)continue;
    I.comida=Math.max(12,Math.min(60,Math.round((I.venda||30)*.25)));
    if(typeof DESC!=='undefined'&&DESC[k]&&!/energia/.test(DESC[k]))DESC[k]+=` Recupera ${I.comida} de energia.`}})();
