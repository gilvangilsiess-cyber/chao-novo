/* ===== v157 · ACABAMENTO 183: bonecos, bichos, plantas e móveis no mesmo traço fino do cenário =====
   Curva no lugar do quadradão, fio no cabelo, dobra no pano, veio na madeira, luz na quina de cima e contorno escuro. */
{const PRONTO=new WeakMap();
const ig=(a,b)=>a[0]===b[0]&&a[1]===b[1]&&a[2]===b[2]&&a[3]===b[3],lim=v=>v<0?0:v>255?255:v|0;
window.refina183=function(src,modo){let c=PRONTO.get(src);if(c)return c;const w=src.width>>1,h=src.height>>1;if(w<4||h<4||w>400)return src;let sd;try{const q=document.createElement('canvas');q.width=src.width;q.height=src.height;const g=q.getContext('2d',{willReadFrequently:true});g.drawImage(src,0,0);sd=g.getImageData(0,0,src.width,src.height).data}catch(e){return src}
  const W=src.width,at=(x,y)=>{const o=(y*2*W+x*2)*4;return[sd[o],sd[o+1],sd[o+2],sd[o+3]]},vaz=[0,0,0,0];let P=new Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++)P[y*w+x]=at(x,y);
  const p=(x,y)=>x<0||y<0||x>=w||y>=h?vaz:P[y*w+x];
  /* 1. quadradão vira curva */
  {const Q=P.slice(),bw=w>>1,bh=h>>1,un=(X,Y)=>{if(X<0||Y<0||X>=bw||Y>=bh)return vaz;const a=P[Y*2*w+X*2];return ig(a,P[Y*2*w+X*2+1])&&ig(a,P[(Y*2+1)*w+X*2])&&ig(a,P[(Y*2+1)*w+X*2+1])?a:null};for(let Y=0;Y<bh;Y++)for(let X=0;X<bw;X++){const e=un(X,Y);if(!e)continue;const A=un(X,Y-1),B=un(X+1,Y),C=un(X-1,Y),D=un(X,Y+1);if(!A||!B||!C||!D)continue;const i=Y*2*w+X*2;if(ig(C,A)&&!ig(C,D)&&!ig(A,B)&&!ig(A,e))Q[i]=A;if(ig(A,B)&&!ig(A,C)&&!ig(B,D)&&!ig(B,e))Q[i+1]=B;if(ig(D,C)&&!ig(D,B)&&!ig(C,A)&&!ig(C,e))Q[i+w]=C;if(ig(B,D)&&!ig(B,A)&&!ig(D,C)&&!ig(D,e))Q[i+w+1]=D}P=Q}
  const op=(x,y)=>p(x,y)[3]>200,pele=c=>c[3]>200&&c[0]>90&&c[0]>c[1]*1.16&&c[1]>c[2]*1.02&&c[1]>c[0]*.48&&c[2]>c[0]*.28&&c[0]-c[2]<130,R=new Array(w*h);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const c=p(x,y);if(c[3]<=200){R[y*w+x]=c;continue}let k=1;const lu=c[0]*.3+c[1]*.59+c[2]*.11,n1=(hh33(x*3+7,y)%100)/100;
    if(modo==='gente'){const alto=y<h*.60;if(pele(c)&&alto){if(!pele(p(x,y-1))&&op(x,y-1)&&op(x,y-2))k*=.86}
      else if(alto){if(lu>26&&lu<235){const s=Math.sin(x*1.9+Math.sin(y*.35+x*.2)*1.6);k*=1+s*.11+(n1-.5)*.05}}
      else if(lu>24){k*=1+(((x+y)&1)?.025:-.025);if(pele(p(x,y-1))&&!pele(c))k*=.80;const b=p(x,y+1);if(b[3]>200&&!pele(b)&&!pele(c)&&Math.abs(b[0]-c[0])+Math.abs(b[1]-c[1])+Math.abs(b[2]-c[2])>120)k*=.84;if((x*5+y*3)%23===0)k*=.9}}
    else if(modo==='movel'){const mad=c[0]>c[1]*1.18&&c[1]>c[2]*1.12&&c[0]-c[2]>34&&c[0]<215,li=Math.abs(p(x-1,y)[0]-c[0])<9&&Math.abs(p(x+1,y)[0]-c[0])<9,co=Math.abs(p(x,y-1)[0]-c[0])<9&&Math.abs(p(x,y+1)[0]-c[0])<9;
      if(mad&&(li||co)){const dir=li&&!co?0:co&&!li?1:0,a=dir?y:x,b=dir?x:y,s=Math.sin(a*.21+(hh33(b,3)%60)/8+Math.sin(a*.07+b)*1.5);k*=1+s*.09+((hh33(b*7,1)%10)-4.5)*.012}else if(lu>30&&li&&co)k*=1+(((x*2+y)&3)===0?-.045:.012)}
    else if(modo==='bicho'){if(lu>30&&lu<240)k*=1+Math.sin(x*1.4+y*1.1+Math.sin(y*.6)*2)*.055+(n1-.5)*.07}
    else if(modo==='planta'){if(c[1]>c[0]&&lu>30)k*=1+Math.sin(x*1.7-y*.9)*.07+(n1-.5)*.1}
    if(!op(x-1,y)||!op(x,y-1))k*=1.15;else if(!op(x+1,y)||!op(x,y+1))k*=.80;R[y*w+x]=[lim(c[0]*k),lim(c[1]*k),lim(c[2]*k),c[3]]}
  /* 2. contorno escuro, puxado para a cor de quem está do lado */
  c=document.createElement('canvas');c.width=w*2;c.height=h*2;const g=c.getContext('2d');for(let y=0;y<h;y++)for(let x=0;x<w;x++){let q=R[y*w+x];if(q[3]<=200){const v=[p(x,y+1),p(x+1,y),p(x-1,y),p(x,y-1)].filter(t=>t[3]>200);if(v.length&&modo!=='sem'){const e=v.reduce((a,b)=>a[0]+a[1]+a[2]<b[0]+b[1]+b[2]?a:b),L=e[0]+e[1]+e[2];q=L<110&&modo!=='gente'?q:[lim(e[0]*.26+10),lim(e[1]*.22+6),lim(e[2]*.24+12),255]}}if(!q[3])continue;g.fillStyle=`rgba(${q[0]},${q[1]},${q[2]},${q[3]/255})`;g.fillRect(x*2,y*2,2,2)}
  for(const k of['fx','fy','pe162','novo180'])if(src[k]!=null)c[k]=src[k];PRONTO.set(src,c);PRONTO.set(c,c);return c}}
