/* ====== MINA 109: Esquiva não cobre as barras; todo item tem ícone ====== */
{const st=document.createElement('style');st.textContent='html body #dashBtn{right:calc(max(14px,env(safe-area-inset-right)) + 66px)!important;bottom:calc(max(10px,env(safe-area-inset-bottom)) + 80px)!important;width:56px!important;height:56px!important}';document.head.appendChild(st)}
{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),b=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x*4,y*4,w*4,h*4)};
  b(5,5,6,1,'#2e6a2a');b(3,6,10,2,'#2e6a2a');b(2,8,12,5,'#2e6a2a');b(3,13,10,1,'#2e6a2a');b(5,6,6,1,'#7ad060');b(4,7,8,1,'#6ac052');b(3,8,10,4,'#56a844');b(4,12,8,1,'#3e8a34');b(4,8,2,2,'#c8f4b0');b(7,3,2,2,'#56a844');b(12,13,2,1,'#3e8a34');ART.ic_gosma=c;delete ICON.gosma}
/* itens que ainda não tinham desenho */
{const mk=(id,f)=>{if(ART['ic_'+id])return;const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.scale(4,4);f((x,y,w,h,k)=>{g.fillStyle=k;g.fillRect(x,y,w,h)});ART['ic_'+id]=c;delete ICON[id]};
  mk('muda',p=>{p(5,11,6,4,'#8a5a2e');p(4,10,8,2,'#a8703a');p(7,5,2,5,'#3e7a2a');p(4,4,3,2,'#6ac052');p(3,5,3,2,'#56a844');p(9,3,3,2,'#6ac052');p(10,4,3,2,'#56a844')});
  mk('bala53',p=>{p(5,6,6,5,'#d8452e');p(6,5,4,7,'#d8452e');p(6,6,2,2,'#f28a78');p(2,6,3,5,'#f0d060');p(11,6,3,5,'#f0d060');p(1,5,2,2,'#f0d060');p(1,10,2,2,'#f0d060');p(13,5,2,2,'#f0d060');p(13,10,2,2,'#f0d060')});
  mk('rabanada',p=>{p(3,5,10,8,'#c8822e');p(4,6,8,6,'#e8b04a');p(5,7,3,2,'#f6d27a');p(10,8,1,1,'#7a4a1e');p(6,10,1,1,'#7a4a1e');p(9,6,1,1,'#fff4dc');p(2,13,12,1,'#e6dcc6')});
  mk('panetone',p=>{p(4,8,8,6,'#f4efe4');p(5,9,1,5,'#d8452e');p(8,9,1,5,'#d8452e');p(3,5,10,4,'#c8822e');p(4,3,8,3,'#d89a3a');p(6,4,1,1,'#5a2e18');p(9,5,1,1,'#5a2e18');p(11,6,1,1,'#d8452e')});
  mk('chocolate_quente',p=>{p(3,6,8,8,'#d8452e');p(11,8,3,4,'#d8452e');p(11,9,1,2,'#3a2414');p(3,6,8,2,'#6a3a1a');p(2,14,10,1,'#e6dcc6');p(5,2,1,3,'#ffffffaa');p(8,3,1,2,'#ffffffaa')});
  mk('biscoito_natal',p=>{p(6,2,4,4,'#c8822e');p(3,6,10,3,'#c8822e');p(5,9,6,3,'#c8822e');p(4,11,3,3,'#c8822e');p(9,11,3,3,'#c8822e');p(6,3,1,1,'#3a2414');p(9,3,1,1,'#3a2414');p(7,7,2,1,'#fff4dc');p(7,9,2,1,'#fff4dc')});
  mk('ceia_natal',p=>{p(1,12,14,2,'#e6dcc6');p(3,6,8,6,'#b8632a');p(4,5,6,2,'#d8843a');p(5,7,3,2,'#f0b060');p(11,8,3,2,'#f4efe4');p(12,7,1,4,'#e6dcc6');p(2,11,3,1,'#56a844');p(11,11,3,1,'#56a844');p(7,11,2,1,'#d8452e')})}
