/* ====== VISUAL 108: salas maiores na tela (zoom ajustado ao tamanho do cômodo) ====== */
{let ult=null;setInterval(()=>{try{const k=MAP&&MAP.interior?MAP.id+':'+MAP.w:'';if(k!==ult){ult=k;resize();snapCam=true}}catch(e){}},60)}
PISOS.tabua={nome:'Assoalho escuro',conf:0,fn:(g,p)=>{for(let r=0;r<4;r++){const y=r*8,off=(r*13+19)%32;p(0,y,32,8,r%2?'#94643c':'#9a6a40');p(0,y,32,1,'#a4744a');p(0,y+7,32,1,'#784e2e');p(off,y+1,1,6,'#784e2e');for(let k=0;k<3;k++)p((off+4+k*9)%32,y+3+(k%2)*2,5,1,'#8a5c36')}}};delete SPRP.tabua;
{const st=document.createElement('style');st.textContent='#lanca29{bottom:calc(env(safe-area-inset-bottom) + 92px)!important}';document.head.appendChild(st)}
