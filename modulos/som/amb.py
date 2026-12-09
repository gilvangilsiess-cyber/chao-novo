import numpy as np
from scipy import signal
SR=44100
rng=np.random.default_rng(7)
def ruido(n):return rng.standard_normal(n).astype(np.float32)
def bp(x,lo,hi,o=2):b,a=signal.butter(o,[lo/(SR/2),hi/(SR/2)],'band');return signal.lfilter(b,a,x).astype(np.float32)
def lp(x,f,o=2):b,a=signal.butter(o,f/(SR/2));return signal.lfilter(b,a,x).astype(np.float32)
def hp(x,f,o=2):b,a=signal.butter(o,f/(SR/2),'high');return signal.lfilter(b,a,x).astype(np.float32)
def env(n,a,d,s=1.,r=None):
    e=np.ones(n,np.float32);ai=int(a*SR);e[:ai]=np.linspace(0,1,ai) if ai else 1
    if r:ri=int(r*SR);e[-ri:]*=np.linspace(1,0,ri)
    return e
def chuva(dur,dens=1.,abafa=False):
    n=int(dur*SR);x=np.zeros((n,2),np.float32)
    for c in range(2):
        b=bp(ruido(n),400,9000 if not abafa else 1800)*.25
        b*=1+.25*np.sin(np.linspace(0,dur*.7,n)+c)  # ondula
        x[:,c]+=b
        # gotas: pequenos cliques filtrados
        k=int(dur*120*dens)
        for t in rng.integers(0,n-400,k):
            g=np.exp(-np.arange(300)/30.)*rng.uniform(.2,1)*rng.choice([-1,1]);x[t:t+300,c]+=g*.35
        x[:,c]=bp(x[:,c],300,7000 if not abafa else 1500) if abafa else x[:,c]
    return x
def trovao(dur=4.):
    n=int(dur*SR);x=lp(ruido(n),180,3)*6;e=np.exp(-np.linspace(0,5,n))*(1-np.exp(-np.linspace(0,60,n)))
    rum=lp(ruido(n),60,2)*10*np.exp(-np.linspace(0,3,n))
    y=(x*e+rum*e).astype(np.float32);return np.stack([y,y*.9],1)
def motor(dur):
    n=int(dur*SR);t=np.arange(n)/SR;f=38+2*np.sin(t*.3)
    y=lp(np.sin(2*np.pi*np.cumsum(f)/SR)*.6+np.sin(4*np.pi*np.cumsum(f)/SR)*.3+ruido(n)*.15,220,2)*.7
    return np.stack([y,y],1).astype(np.float32)
def limpador(n0=.6):
    n=int(n0*SR);y=bp(ruido(n),500,2500)*np.sin(np.linspace(0,np.pi,n))**2*.5;y+=lp(ruido(n),300)*np.sin(np.linspace(0,np.pi,n))**4*.4
    return np.stack([y*.8,y],1).astype(np.float32)
def porta():
    n=int(.8*SR);t=np.arange(n)/SR;y=np.sin(2*np.pi*(70*np.exp(-t*3))*t)*np.exp(-t*9)*1.2+lp(ruido(n),900)*np.exp(-t*25)*1.4
    y+=bp(ruido(n),2000,5000)*np.exp(-t*60)*.4
    return np.stack([y,y*.8],1).astype(np.float32)
def papel(d=.5):
    n=int(d*SR);y=hp(ruido(n),1500)*(np.abs(np.sin(np.linspace(0,9,n)*rng.uniform(1,2)))**3)*np.sin(np.linspace(0,np.pi,n))*.35
    return np.stack([y,y*.7],1).astype(np.float32)
def passaro(tipo=0):
    # canto com glissandos e harmônicos, envelope natural
    notas=[(2600,3400,.07),(3400,2500,.09),(2800,3600,.12)] if tipo==0 else [(3200,3000,.05)]*4+[(2400,3800,.18)]
    out=[]
    for f1,f2,d in notas:
        n=int(d*SR);t=np.arange(n)/SR;f=np.linspace(f1,f2,n)*(1+.02*np.sin(2*np.pi*35*t));ph=2*np.pi*np.cumsum(f)/SR
        e=np.sin(np.linspace(0,np.pi,n))**1.5;y=(np.sin(ph)+.18*np.sin(2*ph))*e*.25;out.append(y);out.append(np.zeros(int(rng.uniform(.03,.08)*SR)))
    y=np.concatenate(out).astype(np.float32);return np.stack([y,y],1)
def vento(dur):
    n=int(dur*SR);y=bp(ruido(n),200,1200)*(.6+.4*np.sin(np.linspace(0,dur*.8,n)))*.3;return np.stack([y,np.roll(y,300)],1).astype(np.float32)
def coloca(dst,src,t,g=1.):
    i=int(t*SR);j=min(len(dst),i+len(src));
    if i<len(dst):dst[i:j]+=src[:j-i]*g
