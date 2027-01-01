/* ===== SOM 189: música em fluxo =====
   A música agora toca enquanto é aberta, de três em três segundos, num ajudante fora do jogo, como fazem os tocadores de música.
   Antes cada faixa era aberta inteira antes de tocar: 25 MB de uma vez (50 MB nas de inverno), com um tranco a cada troca de lugar ou de hora.
   Sem o recurso no aparelho (alguns iPhones), segue do jeito antigo. */
window.FLU189=(()=>{
const FL={ok:false,falhou:'',aoFalhar:null,info:()=>({vivos:TOC.size,caixas:CX.length})},TOC=new Map(),CX=[];let W=null,ID=0;
/* onde começa cada quadro do mp3, e quanto cortar no começo e no fim (o mp3 sempre sobra um pouco de silêncio) */
function indice(ab){const b=new Uint8Array(ab),n=b.length,P=[],BR=[0,32,40,48,56,64,80,96,112,128,160,192,224,256,320,0],SR=[44100,48000,32000,0];let i=0,sr=0,ch=2,pula=0,sobra=0,pri=true;
  if(b[0]===73&&b[1]===68&&b[2]===51)i=10+(b[6]<<21|b[7]<<14|b[8]<<7|b[9]);
  while(i+4<=n){if(b[i]!==255||(b[i+1]&0xfe)!==0xfa){i++;continue}const br=BR[b[i+2]>>4],s=SR[b[i+2]>>2&3];if(!br||!s||sr&&s!==sr){i++;continue}const t=Math.floor(144000*br/s)+(b[i+2]>>1&1);if(i+t>n)break;
    if(pri){pri=false;sr=s;ch=b[i+3]>>6===3?1:2;const x=i+4+(ch===1?17:32),q=b[x]<<24|b[x+1]<<16|b[x+2]<<8|b[x+3];if(q===0x58696e67||q===0x496e666f){const f=b[x+7],y=x+8+(f&1?4:0)+(f&2?4:0)+(f&4?100:0)+(f&8?4:0);if(b[y]>32&&b[y+1]>32){pula=(b[y+21]<<4|b[y+22]>>4)+529;sobra=Math.max(0,((b[y+22]&15)<<8|b[y+23])-529)}i+=t;continue}}
    P.push(i,t);i+=t}
  return{P,n:P.length/2,sr,ch,pula,total:Math.max(0,P.length/2*1152-pula-sobra)}}
/* roda no ajudante */
function ajudante(indice){const F=new Map(),LIV=[],TAP=32;
  const novo=n=>{for(let i=0;i<LIV.length;i++)if(LIV[i].length===n)return LIV.splice(i,1)[0];return new Float32Array(n)};
  const mdc=(a,b)=>b?mdc(b,a%b):a,bes=x=>{let s=1,t=1;for(let k=1;k<30;k++){t*=x/(2*k)*(x/(2*k));s+=t}return s},TAB=new Map();
  /* de 44100 para o passo do aparelho (48000), com filtro de verdade */
  const filtro=(sr,rt)=>{const k=sr+'>'+rt;let t=TAB.get(k);if(t)return t;const g=mdc(sr,rt),L=rt/g,M=sr/g,c=Math.min(1,rt/sr)*.985,H=new Float32Array(L*TAP),B=8,i0=bes(B);for(let f=0;f<L;f++){let s=0;for(let j=0;j<TAP;j++){const d=j-(TAP/2-1)-f/L,u=d/(TAP/2),w=Math.abs(u)<1?bes(B*Math.sqrt(1-u*u))/i0:0,v=d===0?c:Math.sin(Math.PI*c*d)/(Math.PI*d);H[f*TAP+j]=v*w;s+=v*w}for(let j=0;j<TAP;j++)H[f*TAP+j]/=s}t={L,M,H};TAB.set(k,t);return t};
  class Fluxo{constructor(m){const x=indice(m.ab);this.id=m.id;this.b=new Uint8Array(m.ab);this.x=x;this.N=m.N;this.ped=m.q;this.ent=0;this.seq=0;this.fim=false;this.morto=false;
      const ini=Math.min(x.total,Math.max(0,Math.round(m.desl*x.sr))),abs=ini+x.pula,q0=Math.max(0,Math.floor(abs/1152)-4);this.k=q0;this.corta=abs-q0*1152;this.resta=x.total-ini;
      this.f=x.sr===m.rate?null:filtro(x.sr,m.rate);this.cap=65536;this.iL=new Float32Array(this.cap);this.iR=new Float32Array(this.cap);this.n=this.f?TAP/2-1:0;this.p=0;this.fase=0;this.nova();
      this.d=new AudioDecoder({output:a=>this.chega(a),error:e=>{if(!this.morto){this.morto=true;postMessage({id:this.id,erro:String(e&&e.message||e)})}}});this.d.configure({codec:'mp3',sampleRate:x.sr,numberOfChannels:x.ch});this.alimenta()}
    nova(){this.L=novo(this.N);this.R=novo(this.N);this.o=0}
    alimenta(){if(this.morto||this.acabou)return;if(this.ent>=this.ped){return}const P=this.x.P;let q=0;while(this.k<this.x.n&&q<16&&this.d.decodeQueueSize<24){const a=P[this.k*2],t=P[this.k*2+1];this.d.decode(new EncodedAudioChunk({type:'key',timestamp:Math.round(this.k*1152e6/this.x.sr),data:this.b.subarray(a,a+t)}));this.k++;q++;this.voo=(this.voo|0)+1}
      if(this.k>=this.x.n&&!this.fl){this.fl=true;this.d.flush().then(()=>this.final(),()=>this.final())}}
    chega(a){this.voo--;if(this.morto){a.close();return}const n=a.numberOfFrames;if(this.n+n+TAP>this.cap)this.junta();const L=this.iL.subarray(this.n,this.n+n),R=this.iR.subarray(this.n,this.n+n);a.copyTo(L,{planeIndex:0,format:'f32-planar'});if(a.numberOfChannels>1)a.copyTo(R,{planeIndex:1,format:'f32-planar'});else R.set(L);a.close();
      let m=n;if(this.corta>0){const c=Math.min(this.corta,n);this.corta-=c;m-=c;if(m>0){this.iL.copyWithin(this.n,this.n+c,this.n+n);this.iR.copyWithin(this.n,this.n+c,this.n+n)}}m=Math.min(m,this.resta);this.resta-=m;this.n+=m;this.passa();if(this.voo<6)this.alimenta()}
    junta(){const p=this.p;if(!p)return;this.iL.copyWithin(0,p,this.n);this.iR.copyWithin(0,p,this.n);this.n-=p;this.p=0}
    passa(){for(;;){if(this.ent>=this.ped&&this.o===0&&this.ent>0)return;const N=this.N,L=this.L,R=this.R,iL=this.iL,iR=this.iR;
        if(!this.f){const q=Math.min(N-this.o,this.n-this.p);if(q>0){L.set(iL.subarray(this.p,this.p+q),this.o);R.set(iR.subarray(this.p,this.p+q),this.o);this.o+=q;this.p+=q}}
        else{const{L:LL,M,H}=this.f,lim=this.n-TAP;let p=this.p,f=this.fase,o=this.o;while(o<N&&p<=lim){let a=0,b=0;for(let j=0,h=f*TAP;j<TAP;j++,h++){const c=H[h];a+=c*iL[p+j];b+=c*iR[p+j]}L[o]=a;R[o]=b;o++;f+=M;while(f>=LL){f-=LL;p++}}this.p=p;this.fase=f;this.o=o}
        if(this.o<N)return;this.manda(false)}}
    manda(fim){const L=this.L,R=this.R,n=this.o;this.ent++;postMessage({id:this.id,seq:this.seq++,n,fim,L:L.buffer,R:R.buffer},[L.buffer,R.buffer]);if(!fim)this.nova()}
    final(){if(this.morto||this.acabou)return;if(this.f){this.iL.fill(0,this.n,Math.min(this.cap,this.n+TAP/2+1));this.iR.fill(0,this.n,Math.min(this.cap,this.n+TAP/2+1));this.n+=TAP/2+1}this.esgota=true;this.termina()}
    /* a sobra do fim só sai quando o jogo pede */
    termina(){if(!this.esgota||this.acabou)return;this.passa();if(this.ent<this.ped&&this.o<this.N){this.acabou=true;this.manda(true);this.fecha();F.delete(this.id)}}
    mais(){this.ped++;if(this.esgota)this.termina();else{this.passa();this.alimenta()}}
    fecha(){this.morto=true;try{if(this.d.state!=='closed')this.d.close()}catch(e){}}}
  onmessage=e=>{const m=e.data;try{if(m.k==='abre')F.set(m.id,new Fluxo(m));else if(m.k==='mais'){const f=F.get(m.id);if(f)f.mais()}else if(m.k==='fecha'){const f=F.get(m.id);if(f){f.fecha();F.delete(m.id)}}else if(m.k==='volta'){if(LIV.length<10)LIV.push(new Float32Array(m.L),new Float32Array(m.R))}}catch(er){postMessage({id:m.id,erro:String(er&&er.message||er)})}}}
const cai=m=>{if(FL.falhou)return;FL.ok=false;FL.falhou=m||'?';for(const T of TOC.values())T.stop();TOC.clear();try{W.terminate()}catch(e){}W=null;try{console.warn('música em fluxo: '+m);FL.aoFalhar&&FL.aoFalhar()}catch(e){}};
/* caixas de som que se revezam: nada é criado durante a música */
const caixa=(A,N)=>{for(let i=0;i<CX.length;i++)if(CX[i].length===N&&CX[i].sampleRate===A.sampleRate)return CX.splice(i,1)[0];return A.createBuffer(2,N,A.sampleRate)};
function chega(m){if(m.erro!==undefined){cai(m.erro);return}const T=TOC.get(m.id),volta=()=>{if(W)W.postMessage({k:'volta',L:m.L,R:m.R},[m.L,m.R])};if(!T||T.morto){volta();return}
  const A=T.A,r=A.sampleRate,N=T.N,c=caixa(A,N),L=new Float32Array(m.L),R=new Float32Array(m.R);if(m.n<N){L.fill(0,m.n);R.fill(0,m.n)}c.copyToChannel(L,0);c.copyToChannel(R,1);volta();
  let t=T.t0+m.seq*N/r;const ag=A.currentTime;if(t<ag+.005){/* atrasou (celular dormindo): empurra o resto junto */const d=Math.ceil((ag+.04-t)*r)/r;T.t0+=d;t+=d}
  const s=A.createBufferSource();s.buffer=c;s.connect(T.dest);T.fontes.add(s);s.onended=()=>{T.fontes.delete(s);try{s.disconnect();s.buffer=null}catch(e){}if(CX.length<6)CX.push(c);if(T.morto)return;if(!T.fim){if(W)W.postMessage({k:'mais',id:T.id})}else if(!T.fontes.size)TOC.delete(T.id)};s.start(t);if(m.fim){T.fim=true;s.stop(t+Math.max(1,m.n)/r)}}
/* abre um arquivo: devolve algo que se comporta como a faixa pronta */
FL.abre=ab=>{const x=indice(ab);if(x.n<10||!x.sr)throw new Error('arquivo de som desconhecido');return{fluxo:1,ab,duration:x.total/x.sr}};
FL.serve=n=>FL.ok&&!/^(fx_|amb_|sfx)/.test(n);
/* toca a faixa em dest, na hora marcada, a partir de um ponto dela. Devolve algo com stop(), como uma fonte comum */
FL.toca=(b,dest,quando,desl)=>{const A=dest.context,r=A.sampleRate,N=Math.round(r*3),id=++ID,T={id,A,dest,N,t0:Math.ceil(quando*r)/r,fontes:new Set(),morto:false,fim:false,stop(t){if(T.morto)return;T.morto=true;for(const s of T.fontes)try{s.stop(t||0)}catch(e){}TOC.delete(id);if(W)W.postMessage({k:'fecha',id})}};TOC.set(id,T);W.postMessage({k:'abre',id,ab:b.ab,N,rate:r,desl:desl||0,q:2});return T};
try{if(typeof AudioDecoder!=='undefined'&&typeof EncodedAudioChunk!=='undefined'&&typeof Worker!=='undefined'&&(()=>{try{return localStorage.getItem('fz_fluxo')!=='0'}catch(e){return true}})())AudioDecoder.isConfigSupported({codec:'mp3',sampleRate:44100,numberOfChannels:2}).then(r=>{if(!r.supported)return;W=new Worker(URL.createObjectURL(new Blob(['('+ajudante.toString()+')('+indice.toString()+')'],{type:'text/javascript'})));W.onerror=e=>cai('ajudante '+(e&&e.message||''));W.onmessage=e=>chega(e.data);FL.ok=true},()=>{})}catch(e){}
return FL})();
