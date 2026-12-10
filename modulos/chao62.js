/* ================= CHÃO 62: cor quente e câmera mais perto =================
   O sítio deixa de ser um tapete verde: terra dourada de chão batido, com ilhas de capim de borda mais escura (no inverno, neve).
   A grama dos outros lugares fica mais viva e o outono fica dourado de verdade. */
PI33.grama[0]=['#4e8222','#5e9428','#70a630','#86b83a','#a6cc4e'].map(hx3);
PI33.grama[1]=['#447a22','#528c28','#629e30','#78b03a','#96c44c'].map(hx3);
PI33.grama[2]=['#7a7420','#8e8626','#a2982e','#b6aa3a','#d0c04e'].map(hx3);
const TERRA62=[['#a26c2a','#b27c34','#c28e40','#d2a04c','#e2b460'],['#a86e2a','#b88034','#c89240','#d8a44e','#e8b862'],['#a8642a','#ba7632','#ca883e','#da9a4a','#eaae5c'],['#c8d0d8','#d6dce4','#e2e8ee','#eef2f6','#fafcfe']].map(p=>p.map(hx3));
const BORDA62=[['#3a6a1c'],['#346418'],['#6a5c18'],['#a8b4be']].map(p=>p.map(hx3));
const sm62=(x,y)=>{const x0=Math.floor(x),y0=Math.floor(y),fx=x-x0,fy=y-y0,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy),a=nz(x0,y0),b=nz(x0+1,y0),c=nz(x0,y0+1),d=nz(x0+1,y0+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};
function chaoSitio62(wx,wy,k,h,PG){const e=S.est,m=sm62(wx/44+3.1,wy/44+7.3)*.62+sm62(wx/15+11,wy/15+5)*.28+sm62(wx/5+40,wy/5+9)*.1;
  if(m>.515){/* ilha de capim */return PG[Math.min(4,k)]}
  if(m>.497){/* beirada do capim, mais escura e recortada */return (h&3)?BORDA62[e][0]:PG[0]}
  const T=TERRA62[e],f=sm62(wx/7+70,wy/7+30);let q=f<.36?1:f>.64?3:2;if(m>.47)q=Math.min(4,q+1);/* terra mais clara perto do capim */
  if(h%61===0)return T[0];if(h%67===0)return T[4];/* pedrinha e brilho */
  return T[q]}
{const _cp=chao2Prep;chao2Prep=function(M){if(M===S)M.sitio62=1;return _cp.apply(this,arguments)}}

const TRILHA62=[['#bc9050','#c89c5c','#d4aa68','#deb676','#e8c486'],['#bc9050','#c89c5c','#d4aa68','#deb676','#e8c486'],['#a8724a','#b88256','#c49262','#d0a06e','#dcb07e'],['#9a948c','#aaa49c','#bab4ac','#c8c4bc','#d8d4ce']].map(p=>p.map(hx3));
