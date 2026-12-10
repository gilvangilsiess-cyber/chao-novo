/* ================= PONTE 67: pontes retas e inteiras =================
   As pontes da vila e da mata eram "riscadas" pelo traço da rua, ficavam tortas, com buraco de água no meio
   e com a água desenhada por cima dos pés da ponte. Agora cada ponte é um retângulo que atravessa o rio de margem a margem,
   da largura do caminho que chega nela. */
function endireitaPontes67(M){if(!M||!M.g||M.ponte67)return;M.ponte67=1;const W=M.W||MW,H=M.H||MH,G=M.g,I=(x,y)=>idx(x,y),visto=new Set();
  const anda=c=>c==='p'||c==='c'||c==='s'||c==='g'||c==='a'||c==='h'||c==='n';
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=I(x,y);if(G[i]!=='n'||visto.has(i))continue;
    const comp=[],q=[[x,y]];visto.add(i);while(q.length){const[a,b]=q.pop();comp.push([a,b]);for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const j=I(a+dx,b+dy);if(!visto.has(j)&&G[j]==='n'){visto.add(j);q.push([a+dx,b+dy])}}}
    let x0=1e9,x1=-1,y0=1e9,y1=-1;for(const[a,b]of comp){x0=Math.min(x0,a);x1=Math.max(x1,a);y0=Math.min(y0,b);y1=Math.max(y1,b)}
    /* o rio corre na vertical (água acima/abaixo da ponte) ou na horizontal? */let aguaV=0,aguaH=0;for(let a=x0;a<=x1;a++){if(G[I(a,y0-1)]==='w')aguaV++;if(G[I(a,y1+1)]==='w')aguaV++}for(let b=y0;b<=y1;b++){if(G[I(x0-1,b)]==='w')aguaH++;if(G[I(x1+1,b)]==='w')aguaH++}
    if(aguaV>=aguaH){/* atravessa na horizontal: de margem a margem em cada linha */for(let b=y0;b<=y1;b++){const lin=comp.filter(p=>p[1]===b).map(p=>p[0]);if(!lin.length)continue;let a=Math.min(...lin);while(a>1&&G[I(a-1,b)]==='w')a--;let c=Math.max(...lin);while(c<W-2&&G[I(c+1,b)]==='w')c++;for(let k=a;k<=c;k++){const j=I(k,b);if(G[j]==='w'||G[j]==='n'){G[j]='n';if(M.o)M.o[j]=''}}}}
    else{for(let a=x0;a<=x1;a++){const col=comp.filter(p=>p[0]===a).map(p=>p[1]);if(!col.length)continue;let b=Math.min(...col);while(b>1&&G[I(a,b-1)]==='w')b--;let c=Math.max(...col);while(c<H-2&&G[I(a,c+1)]==='w')c++;for(let k=b;k<=c;k++){const j=I(a,k);if(G[j]==='w'||G[j]==='n'){G[j]='n';if(M.o)M.o[j]=''}}}}}}
try{endireitaPontes67(VILA);endireitaPontes67(MATA)}catch(e){console.error(e)}
