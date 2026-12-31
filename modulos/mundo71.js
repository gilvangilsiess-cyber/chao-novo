/* ================= MUNDO 71: nenhum canto fechado por engano =================
   O mato e as pedras nascem soltos pelo mapa e às vezes fecham um pedaço de chão (um bolsão)
   sem nenhuma passagem: uma praia, um canto atrás de uma casa. Isso abre uma passagem tirando
   a planta ou pedra que fecha o bolsão. Bolsões feitos de propósito (atrás do tronco caído da trilha,
   na passarela quebrada do brejo) ficam como estão: lá o que fecha é água ou tronco, não mato.
   Também some com pedra "invisível" dentro do mar e do rio. */
const TIRA71=new Set(['T','C','B','R','W','P','O','b','5','4','3','2','A','Y','V']);
const ENTRADAS71={BREJO:[[25,2],[57,22]],TRILHA:[],LIT:[[3,20]],MATA:[[25,36]],VILA:[[2,8]],SERRA:[],ALTO:[]};
function abreBolsoes71(nome,SL0){const M=eval(nome);if(!M||!M.g||!M.o)return 0;const M0=MAP;MAP=M;let abertos=0;
  try{const W=M.W||MW,H=M.H||MH;
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=idx(x,y),g=M.g[i];if((g==='w'||g==='q')&&M.o[i]&&M.o[i]!=='F'&&M.o[i]!=='L')M.o[i]=''}
    const SL=SL0&&SL0.length===W*H?SL0:new Uint8Array(W*H);for(let volta=0;volta<12;volta++){const seen=new Uint8Array(W*H),q=[],sol=(x,y)=>{const k=y*W+x;return(SL[k]||(SL[k]=solid(x,y)?2:1))===2};
      const semente=(x,y)=>{if(x<0||y<0||x>=W||y>=H||sol(x,y))return;const k=y*W+x;if(!seen[k]){seen[k]=1;q.push([x,y])}};
      for(let y=0;y<H;y++)for(let x=0;x<W;x++)if((x<2||y<2||x>=W-2||y>=H-2)&&'pcsa'.includes(M.g[idx(x,y)]))semente(x,y);
      for(const[x,y]of ENTRADAS71[nome]||[])semente(Math.min(W-1,x),y);
      while(q.length){const[a,b]=q.pop();for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]])semente(a+dx,b+dy)}
      /* procura um bolsão e a planta/pedra que separa ele do resto */
      let feito=false;const vis=new Uint8Array(W*H);
      for(let y=0;y<H&&!feito;y++)for(let x=0;x<W&&!feito;x++){const k=y*W+x;if(seen[k]||vis[k]||sol(x,y))continue;
        const C=[],qq=[[x,y]];vis[k]=1;while(qq.length){const[a,b]=qq.pop();C.push([a,b]);for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const xx=a+dx,yy=b+dy;if(xx<0||yy<0||xx>=W||yy>=H)continue;const kk=yy*W+xx;if(seen[kk]||vis[kk]||sol(xx,yy))continue;vis[kk]=1;qq.push([xx,yy])}}
        if(C.length<2)continue;let melhor=null;
        for(const[a,b]of C)for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const xx=a+dx,yy=b+dy;if(xx<1||yy<1||xx>=W-1||yy>=H-1)continue;const i=idx(xx,yy);if(!TIRA71.has(M.o[i])||'wqz'.includes(M.g[i]))continue;
          for(const[ex,ey]of[[1,0],[-1,0],[0,1],[0,-1]]){const k2=(yy+ey)*W+xx+ex;if(seen[k2]){melhor=i;break}}if(melhor!=null)break}
        if(melhor!=null){M.o[melhor]='';if(M.hp)delete M.hp[melhor];abertos++;feito=true;/* só a vizinhança do que saiu muda */const mx=melhor%MW,my=melhor/MW|0;for(let j=-2;j<=2;j++)for(let i=-3;i<=3;i++){const X=mx+i,Y=my+j;if(X>=0&&Y>=0&&X<W&&Y<H)SL[Y*W+X]=0}}}
      if(!feito)break}}catch(e){console.error(e)}MAP=M0;return abertos}
function abreTudo71(){let n=0;for(const k of ['VILA','MATA','SERRA','LIT','ALTO','TRILHA','BREJO'])n+=abreBolsoes71(k);return n}
abreTudo71();
/* o mato renasce de manhã: confere de novo a cada dia novo */
{let dia71=-1;const _u=update;update=function(dt){_u.apply(this,arguments);try{if(S.dia!==dia71){dia71=S.dia;window.manha186?manha186():setTimeout(abreTudo71,1500)}}catch(e){}}}
/* o quintal do lado da casa azul ficava fechado pela cerquinha: abre um vão nela */
try{VILA.build=VILA.build.filter(b=>b.id!=='d3_cerca_102')}catch(e){}
