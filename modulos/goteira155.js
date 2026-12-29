/* ===== v146 · A goteira: a cena pede chuva, mas na chuva o Padre ficava em casa. Enquanto ela não aconteceu, ele espera na porta da capela. ===== */
{const goteira155=()=>!S.eventos.inacio6&&S.chuva&&S.min>=480&&S.min<690&&!tempoFeio()&&!festaAgora()&&S.amigos.inacio&&cor(S.amigos.inacio.pts)>=6;
const _nt=npcTarget;npcTarget=function(n){if(n&&n.id==='inacio'&&goteira155())return[35.5,9.4];return _nt.apply(this,arguments)}}
