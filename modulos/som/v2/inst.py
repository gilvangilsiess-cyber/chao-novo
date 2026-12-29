# Instrumentos por modelagem: cordas dedilhadas, piano, barras, sopros, arcos, sanfona, coro e percussão
from dsp import *
from functools import lru_cache
MF=lambda m:440*2**((m-69)/12)
def corda(m,d,vel,t60,brilho,palheta,nailon=1.):
    # Karplus-Strong afinado (atraso fracionário), com posição da palheta e perda por frequência
    f=MF(m);n=int(d*SR);P=SR/f-.5;N=int(P);fr=P-N
    ex=nz(N+2);b=brilho*(.55+.6*vel);ex=lp(np.concatenate([ex,np.zeros(64)]),min(16000,500+b*9000),1)[:N+2];ex-=ex.mean()
    k=max(1,int(N*palheta));ex=ex-np.roll(ex,k)*.92;x=np.zeros(n);x[:len(ex)]=ex[:n]
    g=10**(-3/(f*t60));s=.5*(1-.42*nailon*0)   # média de dois pontos: agudo morre antes
    a=np.zeros(N+4);a[0]=1;am=.5+.42*(1-min(1,nailon));c=[(1-fr)*am,(1-fr)*(1-am)+fr*am,fr*(1-am)]
    for i,v in enumerate(c):a[N+i]-=g*v
    y=signal.lfilter([1],a,x);y=hp(y,max(35,f*.6),1);return y/(np.abs(y[:SR//2]).max()+1e-9)
CORPO_V=None
def corpo(x,modos):
    y=x.copy()
    for f,q,db in modos:y=pico(y,f,q,db)
    return y
V_=lambda v:(v/127.)
@lru_cache(4000)
def nota(prog,m,d,v,var):
    vel=V_(v);f=MF(m)
    if prog in(24,25):   # violão
        aco=prog==25;D=min(d+.12,4.5);y=corda(m,D,vel,(3.8 if aco else 3.0)*(110/f)**.28*1.5,.55 if aco else .17,R.uniform(.17,.25),.75 if aco else 1.);y=lp(y,5200 if aco else 3000,1);y/=np.abs(y).max()
        y=corpo(y,[(108,1.3,6),(205,1.3,7),(400,1.8,2),(3200,.8,-3 if not aco else 0)])
        ded=bp(nz(int(.03*SR)),500,2200)*dec(tt(.03),.018)*.06*vel;bate(y,0,ded);return y*vel**1.3*rampa(len(y),.0008,.11)*.8
    if prog==46:         # harpa
        D=min(d+1.6,5.5);y=corda(m,D,vel,4.2*(220/f)**.35,.34,.38,1.)+modal(D,f,[(1,.22,2.6),(2,.05,1.3)]);y=corpo(y,[(180,1.5,3),(420,1.6,2)]);return y*vel**1.2*rampa(len(y),.0015,.5)*.85
    if prog in(32,33):   # contrabaixo
        D=min(d+.1,3.5);y=corda(m,D,vel,2.4,.2 if prog==32 else .3,.22,1.);y=lp(y,1500 if prog==32 else 2300,1);t=tt(len(y)/SR);y=y*.75+np.sin(2*np.pi*f*t[:len(y)])*dec(t[:len(y)],1.6)*.55
        y=corpo(y,[(78,1.4,3),(160,1.6,2)]);return y*vel**1.1*rampa(len(y),.003,.09)
    if prog==45:         # pizzicato (naipe)
        D=.9;y=sum(corda(m,D,vel,.75*(300/f)**.2,.45,R.uniform(.1,.2),1.)*np.roll(np.ones(1),0) for _ in range(2))*.5;y=corpo(y,[(280,1.6,4),(520,1.8,3),(1100,1.5,1.5)]);return y*vel**1.2*rampa(len(y),.002,.2)*.9
    if prog==0:          # piano de feltro
        D=min(d+.35,7);t=tt(D);y=np.zeros((len(t),2));B=.00022*2**((m-60)/14);T0=9.5*2**(-(m-48)/17);K=int(min(34,15000/f))
        for k in range(1,K+1):
            fk=f*k*np.sqrt(1+B*k*k)
            a=np.exp(-k/(2.0+5.2*vel*(1.15 if m<60 else .9)))*(abs(np.sin(np.pi*k*.121))+.08)
            T=T0/(1+.23*k+.012*k*k);e=.72*dec(t,T*.42)+.28*dec(t,T*1.5)
            for c,s in((0,-1),(1,1)):y[:,c]+=a*e*(np.sin(2*np.pi*fk*(1+s*.00013)*t+k*.7)+.8*np.sin(2*np.pi*fk*(1-s*.00021)*t+k*1.3+s*.25))
        th=lp(nz(int(.09*SR)),420,2)*dec(tt(.09),.05);y[:len(th)]+=(th/np.abs(th).max()*.10*(.4+vel))[:,None]
        y/=2.6;return y*vel**1.25*rampa(len(y),.0025,.3)[:,None]
    if prog in(8,9,10,11,12,14):  # barras e lâminas
        M={8:([(1,1,1.7),(2.0,.05,.8),(4.02,.17,.6),(9.6,.03,.14)],2.4,.03),9:([(1,1,2.1),(2.76,.17,.9),(5.4,.07,.35),(8.93,.02,.12)],2.6,.02),10:([(1,1,1.9),(2.0,.10,1.1),(6.27,.10,.35),(12.1,.02,.08)],2.6,.05),11:([(1,1,3.4),(3.98,.16,1.1),(10.2,.03,.2)],4.,.03),12:([(1,1,.62),(3.93,.20,.18),(9.24,.06,.06)],1.0,.10),14:([(.5,.35,5),(1,1,4.6),(1.19,.35,3.2),(1.5,.28,2.8),(2,.55,2.4),(2.74,.25,1.4),(3.76,.12,.8),(5.1,.05,.4)],5.,.04)}[prog]
        D=min(M[1],max(d+1.2,1.));k=(523/f)**.32;mo=[(r,a*(.55+.65*vel if i else 1),t6*k) for i,(r,a,t6) in enumerate(M[0])];y=modal(D,f,mo,desaf=.0012);cl=bp(nz(int(.02*SR)),1200,6500)*dec(tt(.02),.012);bate(y,0,cl/np.abs(cl).max(),M[2]*(.4+vel))
        if prog==11:t=tt(D)[:len(y)];y=np.stack([y*(1+.22*np.sin(2*np.pi*4.6*t)),y*(1-.22*np.sin(2*np.pi*4.6*t))],1);return y*vel**1.15*rampa(len(y),.0012,.4)[:,None]*.8
        return y*vel**1.15*rampa(len(y),.0009,.35)*.8
    n=int((d+.35)*SR);t=np.arange(n)/SR
    if prog in(73,75,69,71,60,57):   # sopros
        P=dict([(73,(.055,.13,5.1,13,.05)),(75,(.045,.15,4.6,8,.13)),(69,(.05,.12,5.2,12,.012)),(71,(.045,.10,4.8,4,.012)),(60,(.09,.16,4.6,5,.006)),(57,(.06,.12,4.8,5,.006))])[prog]
        at,re_,vf,vc,ar=P;vb=np.clip((t-.28)/.5,0,1)*(1 if d>.45 else .15);cents=vc*np.sin(2*np.pi*vf*t+R.uniform(0,6)+lento(n,1.2,.6))*vb+lento(n,3,3.)-22*np.exp(-t/.022);ff=f*2**(cents/1200)
        H={73:lambda k:[0,1,.42,.20,.07,.035,.014,.006][k] if k<8 else 0,75:lambda k:[0,1,.12,.20,.03,.03,.01][k] if k<7 else 0,69:lambda k:np.exp(-((np.log2(k*f/1050))**2)/1.0)+.12/k,71:lambda k:(1/k**1.05 if k%2 else .06+.02*k*(k<7))*np.exp(-k*f/6800),60:lambda k:np.exp(-k*f/760),57:lambda k:np.exp(-k*f/1500)}[prog]
        K=int(max(2,min(26,13000/f)));dur=int(d*SR);e=np.ones(n);A=int(at*(1.35-.5*vel)*SR);e[:A]=np.sin(np.linspace(0,np.pi/2,A))**1.3;rl=int(re_*SR);fim=min(n,dur+rl);
        if dur<n:e[dur:fim]*=np.cos(np.linspace(0,np.pi/2,fim-dur))**1.4;e[fim:]=0
        e*=1+.05*np.sin(2*np.pi*vf*t+1)*vb+lento(n,2.5,.035);base=le(onda(K,H),ff)
        if prog in(60,57,69):esc=le(onda(K,lambda k:H(k)*np.exp(-k*.42)),ff);br=np.clip(e*(.45+.75*vel)*(1+.5*np.exp(-t/.09)),0,1)**1.6;base=base*br+esc*(1-br)
        y=base*e
        ch=nz(n);so=bp(ch,max(250,f*.9),min(9000,f*3.4),1)*.55+bp(ch,2500,7000,1)*.22;y=y+so*(ar*(e**.7)+ar*2.6*np.exp(-t/.03))*(1.2-.4*vel);return lp(y,9000 if prog!=60 else 4200,1)*(.35+.65*vel)**1.2*.42
    if prog in(48,49,42,52):         # arcos e coro
        solo=prog==42;NV=1 if solo else 7;out=np.zeros((n,2));att=.075 if solo else(.10 if prog==48 else .26)*(1.25-.4*vel);rel=.2 if solo else .34;dur=int(d*SR);e=np.ones(n);A=max(2,min(int(att*SR),dur));e[:A]=np.sin(np.linspace(0,np.pi/2,A))**1.2;fim=min(n,dur+int(rel*SR));e[dur:fim]*=np.cos(np.linspace(0,np.pi/2,fim-dur))**1.5;e[fim:]=0
        F=[(270,.9,.7),(480,1.0,.8),(700,.8,1.),(1250,.6,1.4),(2500,.4,2.4)] if prog!=52 else [(430,1.,.35),(840,.75,.4),(2500,.16,.4),(3300,.08,.4)]
        def H(k):
            q=k*f;c=(1/k**(1.12 if prog!=52 else 1.0));g=(.22 if prog!=52 else .02)+sum(a*np.exp(-(np.log2(q/fo)/w)**2) for fo,a,w in F);return c*g*np.exp(-q/(5200 if solo else 3900 if prog!=52 else 3600))
        w=onda(int(max(2,min(40,11000/f))),H)
        for j in range(NV):
            vf=R.uniform(4.7,5.9);dep=(11 if solo else R.uniform(4,9))*np.clip((t-(.22 if solo else .05))/.4,0,1);ce=(0 if solo else R.uniform(-8,8))+dep*np.sin(2*np.pi*vf*t+R.uniform(0,6.28))+lento(n,2,2.5);y=le(w,f*2**(ce/1200));pn=.5 if solo else R.uniform(.12,.88);y=y*(1+lento(n,1.7,.10));out[:,0]+=y*np.cos(pn*np.pi/2);out[:,1]+=y*np.sin(pn*np.pi/2)
        out/=np.sqrt(NV)
        if prog!=52:bo=bp(nz(n),1500,6000,1)*(.018 if solo else .010);out+=bo[:,None]*(.6+np.exp(-t/.06))[:,None]
        else:out+=(bp(nz(n),600,3500,1)*.02)[:,None]
        out=lp(out,6200 if prog!=52 else 4200,1);return out*e[:,None]*(.3+.7*vel)**1.2*(.40 if solo else .34)
    if prog==21:         # sanfona: três palhetas, fole
        w=onda(int(max(3,min(32,12000/f))),lambda k:(1/k**.82)*np.exp(-k*f/4300)*(1.15 if k%2 else .85));dur=int(d*SR);e=np.ones(n);A=int(.028*SR);e[:A]=np.sin(np.linspace(0,np.pi/2,A))**1.2;fim=min(n,dur+int(.075*SR));e[dur:fim]*=np.cos(np.linspace(0,np.pi/2,fim-dur));e[fim:]=0
        a=le(w,f*(1+lento(n,1.5,.0004)));b=le(w,f*2**(8.5/1200)*(1+lento(n,1.5,.0004)));c=le(w,f*.5*2**(-2/1200));y=np.stack([a*.8+b*.45+c*.30,a*.62+b*.72+c*.30],1);y=pico(pico(y,900,1.2,2.5),3000,1.,-3);y=lp(y,5600,1)
        return y*e[:,None]*(1+lento(n,2.2,.07))[:,None]*(.35+.65*vel)**1.2*.27
    if prog==47:         # tímpano
        D=2.2;y=modal(D,f,[(1,1,1.6),(1.5,.6,1.1),(1.98,.4,.9),(2.44,.25,.6),(.5,.3,.4)]);x=lp(nz(int(.05*SR)),900)*dec(tt(.05),.03);bate(y,0,x/np.abs(x).max(),.4);return y*vel**1.3*rampa(len(y),.002,.5)*.8
    raise ValueError(prog)
@lru_cache(600)
def tambor(m,v,var):
    vel=V_(v);r=R.uniform
    def grao(d,a,b,n,esp,t6):
        y=np.zeros(int(d*SR))
        for _ in range(n):x=bp(nz(int(.012*SR)),a,b,1)*dec(tt(.012),t6);bate(y,abs(R.normal(esp*.8,esp)),x,r(.4,1))
        return y
    if m==36:t=tt(.42);f=48+62*np.exp(-t*34);y=np.sin(2*np.pi*np.cumsum(f)/SR)*dec(t,.34)+lp(nz(len(t)),1400)*dec(t,.02)*.25;g=.95
    elif m==38:t=tt(.26);y=bp(nz(len(t)),500,6500,1)*dec(t,.17)*.5+np.sin(2*np.pi*185*t)*dec(t,.09)*.5;g=.42
    elif m==49:t=tt(2.6);y=hp(nz(len(t)),3200,1)*dec(t,2.)*.6+modal(2.6,410,[(q,.09,r(.6,1.6)) for q in(7.1,8.3,9.9,11.2,13.6,16.1)]);g=.35
    elif m==54:y=grao(.2,4800,11500,9,.011,.03)+modal(.2,5200,[(q,.12,.12) for q in(1,1.17,1.43,1.71,1.93)]);g=.30
    elif m in(63,64):f=r(.99,1.01)*(262 if m==63 else 196);y=modal(.5,f,[(1,1,.26),(1.59,.35,.12),(2.14,.2,.07),(2.65,.1,.05)]);x=bp(nz(int(.02*SR)),700,3500)*dec(tt(.02),.012);bate(y,0,x/np.abs(x).max(),.35);g=.7
    elif m in(69,70):y=grao(.13,3800 if m==70 else 3000,10500 if m==70 else 8000,34,.017,.02);y*=rampa(len(y),.012,.05);g=.27
    elif m in(80,81):y=modal(.16 if m==80 else 1.5,2480,[(1,.6,.12 if m==80 else .9),(1.98,.7,.1 if m==80 else 1.1),(2.71,.6,.08 if m==80 else .9),(3.55,.35,.06 if m==80 else .6),(4.4,.2,.05 if m==80 else .4)]);g=.22
    else:y=np.zeros(100);g=0
    return y/(np.abs(y).max()+1e-9)*g*vel**1.2*rampa(len(y),.0008,.02)
# equilíbrio entre instrumentos (medido em volume percebido)
GI={0:.42,8:.30,9:.18,10:.34,11:.46,12:.28,14:.32,21:.38,24:.66,25:.54,32:.42,33:.58,42:.48,45:.95,46:.85,47:.34,48:.30,49:.27,52:.40,57:.23,60:.40,69:.30,71:.29,73:.26,75:.29}
GP={36:.55,38:1.9,49:.7,54:1.5,63:.75,64:1.,69:1.2,70:.85,80:.65,81:.55}
RT={}
def render(evs,dur,progs,room=.7,rlevel=.55,**k):
    n=int(dur*SR);seco=np.zeros((n,2));env=np.zeros((n,2));can={}
    evs=sorted(evs,key=lambda e:(e[0],0 if e[1]=='off' else 1));cc={};on={};notas=[];ped={}
    for e in evs:
        if e[1]=='cc':cc.setdefault((e[2],e[3]),[]).append((e[0],e[4]))
    def sobe(ch,t):  # fim do pedal depois de t
        L=cc.get((ch,64),[]);st=0
        for a,v in L:
            if a<=t:st=v
            elif st>=64 and v<64:return a
        return t
    for e in evs:
        if e[1]=='on':on.setdefault((e[2],e[3]),[]).append((e[0],e[4]))
        elif e[1]=='off' and on.get((e[2],e[3])):a,v=on[(e[2],e[3])].pop(0);notas.append((a,sobe(e[2],e[0]),e[2],int(e[3]),int(v)))
    for a,b,ch,m,v in notas:
        x=tambor(m,int(v/6)*6+3,R.integers(5)) if ch==9 else nota(progs.get(ch,0),m,round(max(.06,b-a)*8)/8 if b-a>.5 else round(max(.06,b-a),2),int(v/7)*7+4,int(R.integers(3)))
        x=x*(GP.get(m,1) if ch==9 else GI.get(progs.get(ch,0),.4))
        x=x if x.ndim>1 else np.stack([x,x],1);c=can.setdefault(ch,np.zeros((n,2)));i=int(a*SR);j=min(n,i+len(x))
        if i<n:c[i:j]+=x[:j-i]
    for ch,c in can.items():
        g=lambda q,d:cc.get((ch,q),[(0,d)])[0][1]/127
        vol=g(7,100)**1.7;p=g(10,64);r=g(91,50);L=cc.get((ch,11))
        if L:c=c*np.interp(np.arange(n)/SR,[a for a,_ in L],[(v/110.)**1.5 for _,v in L])[:,None]
        c=np.stack([c[:,0]*np.cos(p*np.pi/2),c[:,1]*np.sin(p*np.pi/2)],1)*1.414*vol;seco+=c;env+=c*r
    k=round(.9+room*1.5,1);h=RT.setdefault(k,ir(k,.02,6200,sem=int(k*10)));w=conv(hp(lp(env,6500,1),190,1),h);y=seco+w*rlevel*.95
    return y
def master(y,alvo=-18,fim=1.8,ini=.01):
    y=hp(y,32,2);y=pico(y,300,.9,-1.6);y=pico(y,2900,.8,-1.0);y=prat(y,7500,1.2)
    # compressão de barramento, lenta e leve
    from scipy.ndimage import uniform_filter1d
    e=np.sqrt(uniform_filter1d((y**2).mean(1),int(.12*SR))+1e-9);ref=np.percentile(e,80);y=y*(np.maximum(1,e/ref)**-.45)[:,None]
    for _ in range(2):
        l,_,_=lufs(y);y=y*10**((alvo-l)/20);y=np.tanh(y*.9)/.9 if np.abs(y).max()>.7 else y
    y=teto(y,.80);n=len(y);y*=rampa(n,ini,fim)[:,None];return y
