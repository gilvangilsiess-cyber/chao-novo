# Estúdio do Olive Ridge: ferramentas de som (tudo sintetizado aqui, sem banco de terceiros)
import numpy as np, subprocess, os, json, re
from scipy import signal
SR=44100
R=np.random.default_rng(152)
def nz(n):return R.standard_normal(int(n))
def tt(d):return np.arange(int(d*SR))/SR
def _sos(tipo,f,o):return signal.butter(o,np.clip(np.asarray(f)/(SR/2),1e-4,.98),tipo,output='sos')
def lp(x,f,o=2):return signal.sosfilt(_sos('low',f,o),x,axis=0)
def hp(x,f,o=2):return signal.sosfilt(_sos('high',f,o),x,axis=0)
def bp(x,a,b,o=2):
    if b<a*1.12:b=a*1.12
    return signal.sosfilt(_sos('band',[a,b],o),x,axis=0)
def pico(x,f,q,db):
    A=10**(db/40);w=2*np.pi*f/SR;al=np.sin(w)/(2*q);b=[1+al*A,-2*np.cos(w),1-al*A];a=[1+al/A,-2*np.cos(w),1-al/A];return signal.lfilter(np.array(b)/a[0],np.array(a)/a[0],x,axis=0)
def prat(x,f,db,alto=True):
    # prateleira de graves/agudos
    y=hp(x,f,1) if alto else lp(x,f,1);return x+y*(10**(db/20)-1)
def rampa(n,a=.003,r=.01):
    e=np.ones(n);i=min(n,max(1,int(a*SR)));e[:i]*=.5-.5*np.cos(np.pi*np.arange(i)/i);j=min(n,max(1,int(r*SR)));e[-j:]*=.5+.5*np.cos(np.pi*np.arange(j)/j);return e
def dec(t,t60):return np.exp(-6.91*t/t60)
def lento(n,hz,amp=1.):
    # passeio aleatório suave (respiração, mão humana)
    k=max(4,int(n/SR*hz)+4);p=R.uniform(-1,1,k);x=np.linspace(0,k-3,n);i=x.astype(int);f=x-i;f=f*f*(3-2*f);return amp*(p[i]*(1-f)+p[i+1]*f)
def modal(d,f0,modos,amp=1.,desaf=.004):
    t=tt(d);y=np.zeros(len(t))
    for r,a,t6 in modos:
        f=f0*r*(1+R.uniform(-desaf,desaf))
        if f<SR*.45:y+=a*np.sin(2*np.pi*f*t+R.uniform(0,.6))*dec(t,t6)
    return y*amp
def bate(y,t0,x,g=1.):
    i=int(t0*SR);j=min(len(y),i+len(x))
    if 0<=i<len(y):y[i:j]+=x[:j-i]*g
def onda(nh,fk):
    # ciclo de onda com harmônicos fk(k)
    N=2048;p=np.arange(N)/N;w=np.zeros(N)
    for k in range(1,nh+1):
        a=fk(k)
        if a:w+=a*np.sin(2*np.pi*k*p+(k*k*.37)%6.28)
    return w/(np.sqrt((w**2).mean())+1e-9)
def le(w,f):
    ph=(np.cumsum(f)/SR+R.uniform())%1.0*len(w);i=ph.astype(int);fr=ph-i;return w[i%len(w)]*(1-fr)+w[(i+1)%len(w)]*fr
def ir(rt=1.6,pre=.016,brilho=6500,dens=1.,sem=1):
    # sala: reflexões iniciais + cauda em que o agudo some antes do grave
    g=np.random.default_rng(sem);n=int((rt*1.15+pre)*SR);out=np.zeros((n,2));t=np.arange(n)/SR
    for c in range(2):
        x=g.standard_normal(n);y=np.zeros(n)
        for a,b,k in((120,400,1.05),(400,1200,1.),(1200,3200,.78),(3200,brilho,.5)):y+=bp(x,a,b,1)*np.exp(-6.91*t/(rt*k))
        y*=np.minimum(1,t/.022);e=np.zeros(n)
        for _ in range(int(14*dens)):i=int(g.uniform(.004,.062)*SR);e[i]+=g.choice([-1,1])*g.uniform(.3,1)*np.exp(-i/SR*22)
        y=y/np.sqrt((y**2).sum())+lp(e,5200,1)*.22;p=int(pre*SR);out[p:,c]=y[:n-p]
    return out/np.sqrt((out**2).sum(0).mean())
def conv(x,h):return np.stack([signal.fftconvolve(x[:,c],h[:,c])[:len(x)] for c in(0,1)],1)
def teto(x,alvo=.84):
    # limitador com antecipação: segura o pico sem estalar nem distorcer
    a=np.abs(x).max(1) if x.ndim>1 else np.abs(x);w=int(.004*SR)*2+1
    from scipy.ndimage import maximum_filter1d,uniform_filter1d
    m=maximum_filter1d(a,w);g=np.minimum(1,alvo/(m+1e-9));g=-maximum_filter1d(-g,1) if False else g
    rel=int(.08*SR);g=np.minimum(g,uniform_filter1d(g,rel));g=uniform_filter1d(np.minimum(g,1),w)
    y=x*(g[:,None] if x.ndim>1 else g);return np.clip(y,-.985,.985)
def grava(x,path,k=128,mono=False):
    x=np.asarray(x);x=np.stack([x,x],1) if x.ndim==1 else x
    p=subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-']+(['-ac','1'] if mono else [])+['-codec:a','libmp3lame','-compression_level','0','-b:a',f'{k}k',path],input=x.astype('<f4').tobytes(),check=True)
def lufs(x):
    x=np.asarray(x);x=np.stack([x,x],1) if x.ndim==1 else x
    r=subprocess.run(['ffmpeg','-hide_banner','-nostats','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af','ebur128=peak=true','-f','null','-'],input=x.astype('<f4').tobytes(),capture_output=True).stderr.decode()
    i=float(re.findall(r'I:\s+(-?[\d.]+|-inf) LUFS',r)[-1].replace('-inf','-99'));p=re.findall(r'Peak:\s+(-?[\d.]+|-inf)',r);l=re.findall(r'LRA:\s+(-?[\d.]+)',r);return i,float(p[-1]) if p else 0,float(l[-1])
