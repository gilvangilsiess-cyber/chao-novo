# Ambientes em laço perfeito: tudo é feito em círculo (o fim emenda no começo por construção)
from fx import *
D=18;N=D*SR;FQ=np.fft.rfftfreq(N,1/SR)
def rc(curva):   # ruído periódico com a cor que eu desenhar
    X=np.exp(2j*np.pi*R.uniform(0,1,len(FQ)))*curva(np.maximum(FQ,1));x=np.fft.irfft(X,N);return x/np.sqrt((x**2).mean())
def lc(voltas,fase=0):return .5+.5*np.sin(2*np.pi*(voltas*np.arange(N)/N+fase))
def vagar(ks,seed):   # modulação lenta, também periódica
    g=np.random.default_rng(seed);y=sum(np.sin(2*np.pi*(k*np.arange(N)/N+g.uniform()))/np.sqrt(k) for k in ks);y-=y.min();return y/y.max()
def cb(y,t,x,g,pan=.5):
    i=int(t*SR)%N;idx=(i+np.arange(len(x)))%N;y[idx,0]+=x*g*np.cos(pan*np.pi/2);y[idx,1]+=x*g*np.sin(pan*np.pi/2)
def revc(y,h,q):
    H=np.zeros((N,2));k=min(N,len(h));H[:k]=h[:k];return y+q*np.stack([np.fft.irfft(np.fft.rfft(y[:,c])*np.fft.rfft(H[:,c]),N) for c in(0,1)],1)
faixa=lambda a,b,s=1.:(lambda f:np.exp(-np.maximum(0,np.log2(a/f))**2*s)*np.exp(-np.maximum(0,np.log2(f/b))**2*s)/np.sqrt(f)*30)
st=lambda f:np.stack([f(),f()],1)
def chuva(dens,grave):
    y=st(lambda:rc(faixa(900,4200,.55)))*.30*(.82+.18*vagar((1,2,3),3))[:,None]+st(lambda:rc(faixa(110,420,.7)))*grave
    for _ in range(int(D*150*dens)):cb(y,U(0,D),imp(U(.004,.012),U(1400,3200),U(4200,8800),U(.003,.009),1),U(.15,1)**2*1.6,U(0,1))
    for _ in range(int(D*16*dens)):cb(y,U(0,D),bolha(U(700,2400),U(.008,.024)),U(.1,.55)**1.4*.8,U(0,1))
    return y
A={}
A['chuva']=(chuva(1.,.10),-31);
v=vagar((1,2,3,5),8);A['temporal']=(chuva(1.7,.34)*(.7+.45*v)[:,None]+st(lambda:rc(faixa(180,520,.9)))*(.12+.5*v**2)[:,None],-28)
v=vagar((1,2,3,4,7),5);w=vagar((2,3,5,6),6);A['vento']=(st(lambda:rc(faixa(140,360,.8)))*(.25+.75*v)[:,None]+st(lambda:rc(faixa(480,760,1.6)))*(.5*w*v)[:,None]+st(lambda:rc(faixa(1600,4200,.8)))*(.13*v**2)[:,None],-32)
y=np.zeros((N,2));t=np.arange(N)/SR
for i,(c,g,p) in enumerate(((3.4,1.,.42),(9.7,.8,.6),(14.9,.92,.5))):
    q=(t-c+D/2)%D-D/2;sobe=np.exp(-(np.minimum(0,q)/1.5)**2)*np.exp(-np.maximum(0,q)/1.7);esp_=np.exp(-((q-1.3)/1.7)**2)*(q>-1.2)
    y+=st(lambda:rc(faixa(170,700,.7)))*(sobe*g)[:,None]*np.array([1-p*.4,.6+p*.4])+st(lambda:rc(faixa(900,3000,.7)))*(sobe**1.6*g*.55)[:,None]+st(lambda:rc(faixa(2600,6800,.8)))*(esp_*g*.26)[:,None]
A['mar']=(y+st(lambda:rc(faixa(90,320,.8)))*.16,-30)
y=st(lambda:rc(faixa(500,1900,.8)))*.10*(.8+.2*vagar((2,3,5),2))[:,None]
for _ in range(D*62):cb(y,U(0,D),bolha(U(330,1500),U(.018,.06),U(.3,1.6)),U(.1,1)**1.7*.5,U(.1,.9))
A['rio']=(revc(y,ir(.5,.01,4500,sem=21),.25),-32)
v=vagar((1,2,4),12);y=st(lambda:rc(faixa(1700,5200,.8)))*(.05+.30*v**2)[:,None]+st(lambda:rc(faixa(160,420,.8)))*(.10+.18*v)[:,None]
for _ in range(D*22):
    q=U(0,D);cb(y,q,imp(U(.01,.03),U(1800,3000),U(4500,7500),U(.008,.02),1),U(.05,.4)*v[int(q*SR)%N],U(0,1))
A['dia']=(y,-38)
y=st(lambda:rc(faixa(180,420,.8)))*.05
for i in range(9):   # coro de grilos: cada um no seu ritmo, longe e espalhado
    f=U(3500,4700);per=D/int(R.integers(22,40));pan=U(.03,.97);g=U(.25,1)*.22;tr=np.sin(2*np.pi*f*tt(.017))*np.sin(np.pi*np.arange(int(.017*SR))/(.017*SR))**1.3;n=int(R.integers(3,6));t0=U(0,per)
    for j in range(int(round(D/per))):
        for q in range(n):cb(y,t0+j*per+q*.024,tr,g*(.6+.4*np.sin(np.pi*(q+.5)/n)),pan)
for _ in range(10):
    x=S['coaxa'][int(R.integers(5))];cb(y,U(0,D),lp(x,1100,2),U(.10,.24),U(0,1))
A['noite']=(revc(y,ir(1.1,.03,4500,sem=22),.8),-37)
y=st(lambda:rc(faixa(48,130,1.)))*.6*(.7+.3*vagar((1,2),4))[:,None]+st(lambda:rc(faixa(260,520,2.2)))*(.05+.07*vagar((1,3),7))[:,None]
for _ in range(11):cb(y,U(0,D),S['gota'][int(R.integers(5))][:int(.12*SR)],U(.3,1.)*1.1,U(.05,.95))
A['mina']=(revc(y,ir(3.2,.04,3000,sem=23),.9),-34)
y=st(lambda:rc(faixa(80,260,.8)))*.22*(.7+.3*vagar((3,5,8),9))[:,None]+st(lambda:rc(faixa(500,1600,.8)))*.05
for _ in range(D*9):cb(y,U(0,D),imp(U(.004,.02),U(700,1700),U(3000,7000),U(.002,.010),1),U(.1,1)**2.4*1.9,U(.3,.7))
A['fogo']=(y,-33)
if __name__=='__main__':
    O='/home/claude/som/out/'
    for k,(y,al) in A.items():
        y=np.stack([np.fft.irfft(np.fft.rfft(y[:,c])*np.where(FQ<40,0,1)*np.exp(-np.maximum(0,np.log2(np.maximum(FQ,1)/8500))**2*2),N) for c in(0,1)],1)
        y*=10**((-24-lufs(np.concatenate([y,y]))[0])/20);j=np.abs(y).max()
        if j>.8:y=np.tanh(y/.8)*.8 if j<2 else np.tanh(y/.8)*.8
        # laço de 18 s com folga antes e depois (o mp3 desloca alguns milésimos; como é periódico, não faz diferença)
        x=np.concatenate([y[-SR:],y,y[:SR]]);grava(x,O+'amb_'+k+'.mp3',96);salto=np.abs(y[0]-y[-1]).max();print(k,'nivel alvo',al,'emenda',round(float(salto/np.sqrt((y**2).mean())),2),'pico',round(float(np.abs(y).max()),2))
