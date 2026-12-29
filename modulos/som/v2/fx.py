# Efeitos do Olive Ridge: tudo modelado (madeira, terra, água, metal, bicho). Cada som tem variações para nunca repetir igual.
import sys
from inst import *
U=R.uniform
def pad(x,d):n=int(d*SR);return np.concatenate([x,np.zeros(max(0,n-len(x)))])[:max(n,len(x))]
def soma(d,*p):
    y=np.zeros(int(d*SR))
    for t0,x,g in p:bate(y,t0,np.asarray(x),g)
    return y
def nm(x):x=np.asarray(x,float);return x/(np.abs(x).max()+1e-9)
SALA=ir(.42,.008,5200,sem=9).mean(1);SALA/=np.sqrt((SALA**2).sum());AR_=ir(.9,.02,4200,sem=11).mean(1);AR_/=np.sqrt((AR_**2).sum());GRUTA=ir(2.2,.03,3200,sem=12).mean(1);GRUTA/=np.sqrt((GRUTA**2).sum())
def esp(y,q,h=SALA,cauda=.25):
    x=np.concatenate([y,np.zeros(int(cauda*SR))]);return x+signal.fftconvolve(hp(x,180,1),h)[:len(x)]*q
def imp(d,a,b,t6,o=2):n=int(d*SR);return bp(nz(n),a,b,o)*dec(tt(d)[:n],t6)
def graos(d,taxa,f,forma=None):
    # som granular: muitos eventinhos sorteados (folha, cascalho, água, areia)
    y=np.zeros(int((d+.1)*SR));t=0
    while t<d:
        p=forma(t/d) if forma else 1
        if U(0,1)<p:bate(y,t,f(),p*U(.35,1))
        t+=R.exponential(1/taxa)
    return y
folhinha=lambda a=1800,b=8500:(lambda:imp(U(.004,.016),U(a,a*1.6),U(b*.6,b),U(.004,.012),1))
def bolha(f0=None,d=None,up=None):
    f=f0 or U(420,1500);d=d or U(.02,.07);t=tt(d*1.6);ff=f*(1+(up or U(.6,2.2))*t/d*.5);return np.sin(2*np.pi*np.cumsum(ff)/SR)*dec(t,d)*np.minimum(1,t/.0012)
def corpo_mad(f,d=.3,seco=1.,modos=None):   # pancada em madeira: modos de barra + estalo de contato
    y=modal(d,f,modos or [(1,1,.11*seco),(2.57,.45,.06*seco),(4.95,.22,.035*seco),(7.3,.1,.02*seco)],desaf=.03);return y+pad(imp(.02,900,5200,.008,1),d)*.55
def terra(d=.3,p=1.):
    t=tt(d);f=62+60*np.exp(-t*40);y=np.sin(2*np.pi*np.cumsum(f)/SR)*dec(t,.13)*p;return y+pad(imp(d*.7,120,900,.07,1),d)*.9+pad(graos(d*.6,190,folhinha(900,4200),lambda u:(1-u)**2),d)[:len(y)]*.28
def pedrada(f=None,d=.4,t6=.05):
    f=f or U(900,1500);y=modal(d,f,[(1,1,t6*1.3),(1.63,.7,t6),(2.41,.5,t6*.8),(3.37,.3,t6*.6),(.52,.5,t6*1.4)],desaf=.05);return y+pad(imp(.03,1400,7000,.009,1),d)*.9
def cascalho(d=.5,n=14,a=700,b=2400):
    y=np.zeros(int(d*SR))
    for _ in range(n):bate(y,abs(R.normal(0,d*.33)),pedrada(U(a,b),.12,U(.012,.03)),U(.1,.55))
    return y
def metal(f,d=.9,t6=.5):return modal(d,f,[(1,.8,t6),(2.32,.6,t6*.7),(3.86,.45,t6*.5),(5.42,.25,t6*.32),(7.1,.12,t6*.2)],desaf=.012)
def sopro(d,a,b,forma,o=1):
    n=int(d*SR);u=np.arange(n)/n;x=nz(n);ys=0;K=6
    # filtro que passeia: soma de faixas com pesos que mudam no tempo
    c=np.geomspace(a[0],b[0],K);w=[np.exp(-((u*(K-1)-i)/1.1)**2) for i in range(K)]
    for i in range(K):ys=ys+bp(x,c[i]*.7,min(c[i]*a[1],15000),o)*w[i]
    return ys*forma(u)
def mb(n,v=.6,p=12,d=.3):x=nota(p,m(n),d,int(v*127),int(R.integers(3)));return x if x.ndim==1 else x.mean(1)
from comp import m
S={};VOL={}
def add(k,l,alvo=-20,sala=.0,h=SALA,cauda=.25,corte=None,r=.015):
    out=[]
    for y in l:
        y=np.asarray(y,float);y=y-y.mean() if len(y)>2000 else y
        if corte:y=lp(y,corte,2)
        if sala:y=esp(y,sala,h,cauda)
        a=np.abs(y);q=np.nonzero(a>a.max()*.0025)[0];y=y[max(0,q[0]-40):min(len(y),q[-1]+1)];out.append(y*rampa(len(y),.0006,r))
    S[k]=out;VOL[k]=alvo
# ================= INTERFACE: madeira e calimba, sempre no mesmo tom (Dó maior pentatônico) =================
def tap(n):return mb(n,.42,12,.05)[:int(.16*SR)]*np.exp(-tt(.16)*16)+pad(imp(.012,1500,5000,.005,1),.16)*.05
add('tap',[tap(q) for q in('G5','A5','E5','G5')],-29,.10,corte=6000)
add('voltar',[soma(.22,(0,tap('E5'),1),(.055,tap('C5'),.8)) for _ in(0,1)],-29,.10,corte=5000)
add('aba',[soma(.3,(0,sopro(.2,(900,2.4),(3600,2),lambda u:np.sin(np.pi*u)**1.6*(1+.4*np.sin(u*40+q))),1),(.12,imp(.05,700,3000,.02,1),.35)) for q in range(4)],-29,.08,corte=8000)
add('abrir',[soma(.6,(0,corpo_mad(260,.2,.8),.22),(.02,mb('C5',.5,12),.7),(.085,mb('G5',.5,12),.7),(.085,mb('E5',.35,8),.12)),soma(.6,(0,corpo_mad(250,.2,.8),.22),(.02,mb('E5',.5,12),.7),(.085,mb('A5',.5,12),.7))],-25,.16)
add('fechar',[soma(.5,(0,mb('G5',.42,12),.7),(.07,mb('C5',.42,12),.8),(.08,corpo_mad(210,.2,.8),.25)) for _ in(0,1)],-27,.14)
add('erro',[soma(.5,(0,mb('E4',.5,12),1),(.1,mb('C4',.5,12),1),(.0,corpo_mad(150,.2),.3),(.1,corpo_mad(130,.2),.3)) for _ in(0,1)],-24,.10,corte=3500)
# pegar item: escadinha pentatônica (o jogo sobe um degrau a cada item seguido)
def pega(n):return soma(.5,(0,bolha(420,.05,1.4),.35),(.018,mb(n,.62,12),1),(.018,mb(n,.4,8),.16))
for i,q in enumerate(('C5','D5','E5','G5','A5','C6','D6','E6')):add(f'pega{i}',[pega(q),pega(q)],-25,.16)
def moeda(a,b):
    c=lambda n,v:modal(.9,MF(m(n)),[(1,.8,.42),(2.41,.35,.25),(3.9,.22,.16),(5.8,.1,.09)],v,desaf=.002)
    return soma(1.0,(0,c(a,.6),1),(.062,c(b,.8),1),(0,imp(.012,3500,9500,.005,1),.16),(.062,imp(.012,3500,9500,.005,1),.16))
add('moeda',[moeda('E6','B6'),moeda('D6','A6'),moeda('E6','A6'),moeda('G6','B6')],-26,.14,corte=10500)
add('vende',[soma(1.5,(0,corpo_mad(170,.3),.35),*[(.05+.055*i+U(0,.02),moeda(a,b),U(.35,.6)*(1-.04*i)) for i,(a,b) in enumerate([('C6','E6'),('E6','G6'),('G6','C7'),('D6','A6'),('E6','B6'),('G6','C7')])],(.42,mb('C6',.6,8),.35),(.42,mb('G6',.5,8),.25)) for _ in(0,1)],-24,.18,corte=10500)
def arp(ns,dt,prog,v=.62,ult=1.6):return [(i*dt,mb(n,v+.05*i/len(ns),prog,ult if i==len(ns)-1 else .7),1) for i,n in enumerate(ns)]
def bloco_(ns,prog,d,v=.5):return sum(pad(mb(n,v,prog,d),d+.6)[:int((d+.6)*SR)] for n in ns)
add('nivel',[soma(2.6,*arp(['G4','C5','E5','G5','C6'],.085,12,.7),*[(t,x*.32,1) for t,x,_ in arp(['G5','C6','E6','G6','C7'],.085,8,.6)],(.34,bloco_(['C4','E4','G4','C5'],24,1.2,.5),.5),(.36,bloco_(['C5','E5','G5'],49,1.,.45),.5))],-21,.30,AR_,.6)
add('conquista',[soma(3.4,*arp(['C5','E5','G5'],.11,12,.7),(.36,mb('C6',.8,12,1.),1),(.36,mb('C6',.7,8,1.4),.4),(.62,mb('A5',.7,12),.8),(.78,mb('B5',.7,12),.8),(.94,mb('C6',.85,12,1.6),1),(.94,mb('E6',.6,8,1.6),.4),(.94,mb('G6',.5,8,1.6),.3),(0,bloco_(['F4','A4','C5'],24,.6,.5),.5),(.36,bloco_(['C4','E4','G4'],24,.6,.5),.5),(.62,bloco_(['G4','B4','D5'],24,.4,.5),.45),(.94,bloco_(['C4','G4','C5','E5'],24,1.6,.6),.6),(.94,bloco_(['C4','G4','E5'],49,1.6,.5),.6))],-20,.32,AR_,.7)
add('dia',[soma(3.2,*arp(['E5','G5','C6'],.16,46,.55),(.5,mb('D6',.5,46),.8),(.7,mb('E6',.55,46,1.6),1),(0,bloco_(['C4','G4'],24,2.,.45),.6),(.1,bloco_(['C5','E5'],49,1.8,.35),.45))],-23,.34,AR_,.7)
add('dorme',[soma(3.4,*arp(['G5','E5','C5','A4'],.24,10,.5),(.98,mb('G4',.5,10,1.6),1),(0,bloco_(['F4','A4'],49,1.,.3),.35),(.98,bloco_(['C4','G4','E5'],49,1.4,.3),.4))],-24,.34,AR_,.7)
add('tesouro',[soma(2.4,*arp(['A5','C6','E6','A6','C7'],.07,8,.55),*[(U(0,.8),mb(q,.3,9,.6),.18) for q in('E6','G6','A6','C7','D7')])],-24,.34,AR_,.6,corte=10000)
add('usar',[soma(1.4,*arp(['E5','G5','B5'],.075,10,.6),(.06,sopro(.6,(1800,2),(6500,1.6),lambda u:np.sin(np.pi*u)**2),.03))],-25,.28,AR_,.5)
# voz dos diálogos: calimba abafada, 6 desenhos curtos (o jogo afina para cada morador)
def voz(c):
    f=MF(m('C5'))*2**(c/12);t=tt(.11);g=f*(1+.035*np.exp(-t*60));y=np.sin(2*np.pi*np.cumsum(g)/SR)+.22*np.sin(4*np.pi*np.cumsum(g)/SR)*np.exp(-t*45)+.05*np.sin(6*np.pi*np.cumsum(g)/SR)*np.exp(-t*90);return y*dec(t,.10)*np.minimum(1,t/.0035)
add('voz',[voz(q) for q in(0,2,-1,3,-3,1)],-31,.05,corte=3200)
add('madeira',[soma(.32,(0,corpo_mad(U(205,245),.3),1),(.028+U(0,.01),corpo_mad(U(290,340),.2),.35)) for _ in range(4)],-26,.14,corte=5000)
# ================= PASSOS: calcanhar e ponta, 6 variações por chão =================
def passo(k):
    d=.24;g=U(.045,.07)
    if k=='grama':a=graos(.10,330,folhinha(1500,7000),lambda u:np.sin(np.pi*min(1,u*1.3))**.7);y=soma(d,(0,imp(.06,70,320,.035,1),.55),(.004,a,.55),(g,graos(.07,260,folhinha(1900,8000),lambda u:1-u),.32))
    elif k=='terra':y=soma(d,(0,imp(.07,60,420,.04,1),1.),(.002,graos(.06,260,folhinha(700,3600),lambda u:1-u),.45),(g,imp(.05,110,700,.025,1),.42),(g,graos(.05,220,folhinha(900,4000),lambda u:1-u),.25))
    elif k=='madeira':f=U(118,150);y=soma(d,(0,corpo_mad(f,.2,1.),.9),(g,corpo_mad(f*U(1.25,1.4),.16,.8),.4),(0,imp(.05,60,260,.03,1),.5))
    elif k=='pedra':y=soma(d,(0,imp(.03,300,2600,.012,1),.8),(0,modal(.08,U(620,820),[(1,.5,.025),(2.3,.3,.014)]),.5),(g,imp(.03,700,3800,.010,1),.42),(.01,graos(.05,120,folhinha(1800,6500),lambda u:1-u),.18))
    elif k=='areia':y=soma(d,(0,graos(.15,900,folhinha(1100,5200),lambda u:np.sin(np.pi*u)**.8),1),(0,imp(.07,60,240,.04,1),.35))
    elif k=='neve':y=soma(d,(0,graos(.13,420,lambda:imp(.010,U(900,1800),U(3200,5200),.007,1),lambda u:np.sin(np.pi*u)**.5),1),(0,imp(.08,70,380,.05,1),.5),(.03,modal(.1,U(330,420),[(1,.2,.05),(1.5,.15,.04)]),.25))
    else:y=soma(d,(0,imp(.08,90,700,.05,1),.8),(.01,graos(.12,70,lambda:bolha(U(350,900),U(.015,.04)),lambda u:1-u*.6),.4),(0,graos(.12,300,folhinha(1200,6000),lambda u:np.sin(np.pi*u)),.35))
    return y
for k,v in(('grama',-31),('terra',-30),('madeira',-29),('pedra',-31),('areia',-32),('neve',-29),('molhado',-29)):add('passo_'+k,[passo(k) for _ in range(6)],v,.04 if k!='madeira' else .10,corte=8500)
add('clop',[soma(.26,(0,corpo_mad(U(300,390),.2,.9),1),(0,imp(.05,90,500,.03,1),.5),(.05,graos(.06,120,folhinha(900,4000),lambda u:1-u),.15)) for _ in range(6)],-27,.07,corte=5500)
# ================= FERRAMENTAS =================
add('vass',[sopro(.30,(380,2.6),(1700,2.2),lambda u:np.sin(np.pi*u**.8)**2.4)+.4*sopro(.30,(900,2),(3600,2),lambda u:np.sin(np.pi*u)**4) for _ in range(4)],-29,.05,corte=7000)
add('enxada',[soma(.5,(0,terra(.34,1.1),1),(.0,metal(U(1500,1800),.2,.05),.05),(.05,graos(.24,150,folhinha(700,3800),lambda u:(1-u)**1.5),.42),(.12,cascalho(.25,5,500,1300),.12)) for _ in range(5)],-23,.05,corte=7500)
add('toc',[soma(.5,(0,corpo_mad(U(165,205),.34,1.5),1),(0,modal(.3,U(92,110),[(1,1,.13)]),.6),(.002,imp(.02,1500,6500,.007,1),.4),(.05,graos(.16,55,lambda:imp(.012,1100,5200,.007,1),lambda u:(1-u)**2),.22)) for _ in range(6)],-21,.12,AR_,.3,corte=7500)
add('tin',[soma(.8,(0,pedrada(U(760,980),.3,.05),.8),(0,metal(U(1650,1900),.7,.30),.20),(0,modal(.2,120,[(1,.8,.07)]),.55),(.03,cascalho(.3,6),.22)) for _ in range(6)],-22,.12,AR_,.35,corte=9500)
add('foice',[soma(.4,(0,sopro(.2,(700,2.4),(3400,2),lambda u:np.sin(np.pi*u)**2),.55),(.09,graos(.17,300,folhinha(1700,8000),lambda u:(1-u)**1.2),.75)) for _ in range(4)],-25,.05)
add('martela',[soma(.4,(0,corpo_mad(U(300,360),.28,1.),1),(0,metal(U(2300,2600),.2,.06),.08)) for _ in range(4)],-24,.12,AR_,.3,corte=7000)
def regar(d=.95):
    y=graos(d,230,lambda:bolha(U(700,2600),U(.006,.022)),lambda u:np.sin(np.pi*u)**.5)*.42+pad(bp(nz(int(d*SR)),1400,6200,1)*np.sin(np.pi*np.arange(int(d*SR))/(d*SR))**.6,d+.1)*.16;y+=pad(graos(d,75,lambda:imp(.012,300,1300,.01,1),lambda u:np.sin(np.pi*u)),d+.1)[:len(y)]*.3;return y
add('agua',[regar(U(.75,.95)) for _ in range(4)],-26,.05,corte=8500)
def splash(f):
    d=1.1;y=soma(d,(0,sopro(.5,(2600,2.4),(700,2.2),lambda u:np.minimum(1,u*30)*(1-u)**2.2),.8*f),(0,modal(.3,U(88,115),[(1,1,.14)]),.5*f),(.05,graos(.8,60,lambda:bolha(U(320,1250),U(.02,.06)),lambda u:(1-u)**1.5),.5));return y
add('agua_forte',[splash(1.) for _ in range(3)],-21,.10,AR_,.4,corte=9000)
add('plop',[soma(.5,(0,bolha(U(330,420),.09,1.8),1),(.05,bolha(U(560,700),.05,1.6),.5),(0,imp(.04,900,4500,.015,1),.18),(.1,graos(.25,30,lambda:bolha(U(600,1500),.025),lambda u:1-u),.25)) for _ in range(4)],-25,.09,AR_,.3)
add('enche',[(lambda t:soma(1.2,(0,np.sin(2*np.pi*np.cumsum(260+420*(t/1.1)**1.5+18*lento(len(t),9))/SR)*np.sin(np.pi*t/1.1)**.5*.30,1),(0,graos(1.05,95,lambda:bolha(U(420,1300),U(.015,.045)),lambda u:.6+.4*u),.6),(0,bp(nz(len(t)),700,3800,1)*np.sin(np.pi*t/1.1)**.5*.12,1)))(tt(1.1)) for _ in(0,1)],-25,.08)
# quebras
add('quebra_mato',[soma(.5,(0,graos(.26,420,folhinha(1500,8200),lambda u:(1-u)**.9),.9),(.0,imp(.06,160,900,.03,1),.4),(.03,graos(.2,45,lambda:imp(.010,900,3500,.006,1),lambda u:1-u),.3)) for _ in range(4)],-26,.05,corte=7000)
def estala(n,d=.3,a=500,b=1500):
    y=np.zeros(int(d*SR));t=0
    for i in range(n):bate(y,t,soma(.08,(0,modal(.07,U(a,b),[(1,.7,.022),(2.7,.4,.012)]),1),(0,imp(.012,1500,7000,.005,1),.9)),U(.35,1)*(1-i/n*.5));t+=U(.008,.045)
    return y
add('quebra_galho',[soma(.45,(0,estala(5,.25,600,1500),1),(.02,corpo_mad(U(280,360),.2,.7),.4)) for _ in range(4)],-24,.08,corte=8500)
add('quebra_toco',[soma(.8,(0,corpo_mad(120,.35,1.5),1),(0,modal(.35,70,[(1,1,.18)]),.8),(.02,estala(10,.45,350,1100),.8),(.12,graos(.4,60,lambda:imp(.014,300,2600,.010,1),lambda u:(1-u)**1.5),.4)) for _ in range(3)],-20,.12,AR_,.35,corte=8000)
add('quebra_pedra',[soma(.9,(0,modal(.35,U(72,92),[(1,1,.15)]),.9),(0,pedrada(U(520,700),.35,.06),1),(.01,imp(.12,300,3600,.05,1),.6),(.05,cascalho(.7,18,600,2100),.65)) for _ in range(4)],-20,.12,AR_,.4,corte=8500)
add('quebra_minerio',[soma(1.0,(0,modal(.3,88,[(1,1,.13)]),.8),(0,pedrada(U(760,950),.3,.05),.9),(.03,cascalho(.55,12,800,2600),.5),(.02,metal(U(1900,2300),.8,.4),.16)) for _ in range(3)],-21,.14,AR_,.4,corte=9500)
add('quebra_cristal',[soma(1.5,(0,pedrada(1100,.25,.04),.6),(0,modal(.3,95,[(1,1,.12)]),.5),*[(.01+U(0,.42)**1.3,modal(.9,U(1900,4600),[(1,.8,U(.2,.6)),(2.13,.3,.2)]),U(.08,.26)) for _ in range(16)]) for _ in range(3)],-22,.25,AR_,.5,corte=11000)
add('quebra_tombo',[soma(1.3,(0,modal(.7,46,[(1,1,.4),(1.7,.5,.22)]),1.1),(0,imp(.35,60,480,.16,1),1),(.02,estala(8,.4,300,900),.5),(.0,graos(.8,380,folhinha(1200,6500),lambda u:(1-u)**1.4),.55),(.1,corpo_mad(130,.3,1.4),.4)) for _ in range(3)],-17,.16,AR_,.5,corte=8000)
add('quebra_tombinho',[soma(.9,(0,modal(.45,64,[(1,1,.26),(1.7,.5,.14)]),.9),(0,imp(.2,90,620,.10,1),.8),(.02,estala(5,.3,420,1200),.45),(0,graos(.55,320,folhinha(1400,7000),lambda u:(1-u)**1.4),.5)) for _ in range(3)],-20,.13,AR_,.4,corte=8000)
add('quebra_outro',[soma(.5,(0,terra(.3),1),(.03,cascalho(.35,7,500,1500),.4)) for _ in range(3)],-23,.07,corte=7500)
def range_(d,f0):   # madeira rangendo antes de cair: atrito que prende e solta
    y=np.zeros(int((d+.1)*SR));t=0
    while t<d:
        u=t/d;bate(y,t,modal(.05,f0*U(.96,1.04)*(1+.25*u),[(1,.7,.03),(2.1,.45,.022),(3.4,.3,.015),(5.2,.15,.01)]),(.25+.75*u)*U(.5,1));t+=(.020-.010*u)*U(.75,1.3)
    return y
add('range',[soma(1.3,(0,range_(.95,U(330,400)),.8),(.35,estala(6,.5,380,900),.5),(.55,graos(.6,170,folhinha(1500,7000),lambda u:u),.35)) for _ in range(3)],-24,.14,AR_,.4,corte=6000)
add('cai_folhas',[graos(.9,260,folhinha(1300,6500),lambda u:np.sin(np.pi*u)**.8) for _ in(0,1)],-29,.08,corte=6000)
add('cai_item',[soma(.3,(0,corpo_mad(U(240,330),.18,.7),.8),(0,imp(.05,90,500,.03,1),.5)) for _ in range(5)],-30,.06,corte=4500)
add('cai_pedra',[soma(.3,(0,pedrada(U(700,1150),.15,.03),.8),(0,imp(.05,90,500,.03,1),.4)) for _ in range(5)],-30,.06,corte=6000)
# plantar e colher
add('plantar',[soma(.4,(0,terra(.2,.6),.6),(.05,graos(.16,130,folhinha(800,3600),lambda u:np.sin(np.pi*u)),.4),(.13,bolha(520,.05,1.3),.22)) for _ in range(4)],-26,.05,corte=6500)
add('adubo',[soma(.45,(0,graos(.36,380,lambda:imp(.008,900,4200,.006,1),lambda u:np.sin(np.pi*u)**.6),1),(.05,imp(.1,90,400,.05,1),.25)) for _ in range(3)],-27,.04,corte=7000)
add('colhe',[soma(.5,(0,graos(.12,340,folhinha(1500,7500),lambda u:np.sin(np.pi*u)),.6),(.07,bolha(300,.07,2.4),.5),(.075,estala(2,.1,900,1700),.35)) for _ in range(5)],-26,.06,corte=8000)
add('colhe_raiz',[soma(.55,(0,terra(.2,.5),.5),(.05,graos(.16,240,folhinha(700,3600),lambda u:u),.6),(.17,bolha(210,.10,2.6),.7),(.19,graos(.2,90,folhinha(700,3000),lambda u:1-u),.3)) for _ in range(4)],-25,.05,corte=6500)
# portas, baú, máquinas
add('porta_abre',[soma(.8,(0,metal(1250,.12,.05),.10),(.02,corpo_mad(240,.2),.35),(.08,range_(.34,U(250,300)),.28),(.42,corpo_mad(150,.2),.25)) for _ in range(2)],-26,.16,corte=5000)
add('porta_fecha',[soma(.6,(0,range_(.14,280),.18),(.15,corpo_mad(125,.32,1.5),1),(.15,modal(.25,68,[(1,1,.13)]),.6),(.21,metal(1350,.12,.05),.12)) for _ in range(2)],-24,.18,corte=4800)
add('maquina',[soma(1.0,(0,corpo_mad(190,.3),.7),*[(.12+.09*i,soma(.1,(0,metal(U(900,1100),.08,.03),.3),(0,corpo_mad(U(260,320),.08,.5),.5)),.6-.05*i) for i in range(6)]) for _ in range(2)],-25,.12,corte=6500)
add('fogo_acende',[soma(1.1,(0,sopro(.8,(260,2.4),(1500,2),lambda u:np.minimum(1,u*8)*(1-u)**1.3),1),(.05,graos(.9,30,lambda:imp(.008,1200,6000,.004,1),lambda u:1-u*.5),.5))],-24,.08,corte=6500)
# comer e beber
add('comer',[soma(.22,(0,graos(.085,430,lambda:imp(.006,900,4800,.004,1),lambda u:np.sin(np.pi*u)**.5),1),(0,imp(.07,220,900,.03,1),.55)) for _ in range(6)],-27,.03,corte=5500)
add('beber',[soma(.34,(0,bolha(U(230,280),.10,1.5),1),(.02,imp(.08,300,1400,.04,1),.25),(.13,bolha(U(320,380),.05,1.2),.35)) for _ in range(5)],-27,.03,corte=3800)
# pesca
add('lanca',[soma(.75,(0,S['vass'][0],.8),(.12,graos(.42,95,lambda:imp(.006,1500,5200,.003,1),lambda u:(1-u)),.5)) for _ in range(2)],-27,.05,corte=7500)
add('reel',[soma(.05,(0,modal(.045,U(1500,1750),[(1,.6,.012),(2.4,.4,.008)]),1),(0,imp(.008,1800,6000,.003,1),.8)) for _ in range(5)],-32,.04,corte=6500)
add('fisga',[soma(.7,(0,bolha(260,.10,2.5),.6),(.02,splash(.5)[:int(.5*SR)],.6),(.05,mb('A5',.6,12),.35),(.12,mb('E6',.6,12),.35)) for _ in range(2)],-23,.12,AR_,.3)
add('linha',[(lambda t:modal(.5,MF(m('A3')),[(1,.5,.3),(2,.4,.2),(3,.35,.15),(4.02,.2,.1)])+pad(imp(.02,1500,5000,.006,1),.5)*.2)(0) for _ in range(2)],-28,.08,corte=5000)
# ================= COMBATE E MINA =================
add('hit',[soma(.4,(0,modal(.3,U(86,108),[(1,1,.11),(1.8,.4,.06)]),1),(0,imp(.09,200,1900,.04,1),.8),(.004,imp(.02,1200,4800,.007,1),.35)) for _ in range(5)],-22,.08,corte=5500)
add('hit_mole',[soma(.45,(0,modal(.2,90,[(1,1,.09)]),.7),(.005,graos(.14,75,lambda:bolha(U(180,620),U(.02,.05),U(-.3,1.)),lambda u:1-u),.7),(0,imp(.07,250,1500,.035,1),.5)) for _ in range(5)],-23,.08,corte=4200)
add('gosma_morre',[soma(.7,(0,bolha(170,.16,1.6),.9),(.03,graos(.34,60,lambda:bolha(U(240,900),U(.02,.05)),lambda u:1-u),.6),(0,imp(.12,200,1400,.06,1),.5)) for _ in range(4)],-22,.12,AR_,.35,corte=5000)
add('dano',[soma(.55,(0,modal(.3,78,[(1,1,.16)]),1),(0,imp(.1,180,1300,.05,1),.6),(.0,mb('E3',.6,12),.35),(.06,mb('C3',.6,12),.35)) for _ in range(3)],-21,.08,corte=3600)
add('esquiva',[sopro(.24,(500,2.4),(2400,2),lambda u:np.sin(np.pi*u**.7)**2) for _ in range(3)],-27,.06,corte=6500)
add('arma',[soma(.45,(0,sopro(.22,(900,2),(3400,1.8),lambda u:u**1.5),.25),(.15,metal(1480,.3,.16),.35))],-28,.12,corte=6500)
def garg(d,f0,f1,form,rug=.0,sub=0.,ruido=.12,vib=(0,0),oq=.45,ab=.08,fe=.25,bri=1.):
    # voz de bicho: pregas vocais (pulsos com tremor natural) passando pela garganta (formantes que se movem)
    t=tt(d);n=len(t);u=t/d;f=np.interp(u,np.linspace(0,1,len(f0)),f0) if not np.isscalar(f0) else np.linspace(f0,f1,n)
    f=f*(1+.012*lento(n,14)+.006*lento(n,60));f=f*(1+vib[1]*np.sin(2*np.pi*vib[0]*t*(1+.05*lento(n,2))))
    ph=np.cumsum(f)/SR;p=ph%1.0;g=np.where(p<oq,np.sin(np.pi*p/oq)**2*(p/oq)**.4,0);g=np.diff(g,prepend=0);g/=np.sqrt((g**2).mean())+1e-9
    if sub:g*=1-sub*(np.floor(ph)%2)
    if rug:g*=1+rug*lento(n,38)
    e=np.minimum(1,u/ab)**.8*np.minimum(1,(1-u)/fe)**1.1;src=g+nz(n)*ruido*(.4+.6*(p<oq))
    y=np.zeros(n);B=512
    # filtra em blocos sobrepostos para os formantes andarem
    W=4096;H=1024;win=np.hanning(W);src=np.concatenate([src,np.zeros(W)]);out=np.zeros(n+W)
    fq=np.fft.rfftfreq(W,1/SR)
    for i in range(0,n,H):
        uu=min(1,i/n);G=np.zeros(len(fq))
        for tr,bw,a in form:fc=np.interp(uu,np.linspace(0,1,len(tr)),tr);G+=a/np.sqrt((1-(fq/fc)**2)**2+(fq*bw/fc**2)**2)*np.exp(-np.abs(np.log2((fq+1)/fc))*.8)
        G*=1/(1+(fq/(4200*bri))**2);X=np.fft.rfft(src[i:i+W]*win);out[i:i+W]+=np.fft.irfft(X*G)*win
    y=out[:n];return y/(np.abs(y).max()+1e-9)*e
add('guincho',[garg(U(.30,.40),[1500,2300,1700],0,[([2300,3100,2500],500,1),([4200,4800],800,.4)],.3,ruido=.25,ab=.1) for _ in range(3)],-28,.25,GRUTA,.5,corte=6500)
add('pisao',[soma(1.0,(0,modal(.7,44,[(1,1,.42),(1.6,.5,.2)]),1.1),(0,imp(.25,60,600,.11,1),.9),(.05,cascalho(.8,16,400,1300),.5)) for _ in range(3)],-17,.22,GRUTA,.6,corte=5500)
add('rugido',[garg(1.7,[62,96,84,58],0,[([420,760,620,380],180,1),([1050,1400,1000],300,.55),([2300,2600],600,.16)],.7,.5,.30,(9,.05),.55,.12,.4)+.35*pad(garg(1.6,[124,176,150,108],0,[([500,900,600],260,1),([1500,1700],400,.3)],.8,.3,.4,(11,.06)),1.7)[:int(1.7*SR)]],-17,.3,GRUTA,.8,corte=4500)
add('cuspe',[soma(.45,(0,sopro(.16,(1800,2),(500,2),lambda u:(1-u)),.6),(.02,bolha(200,.09,-.4),.7),(.03,graos(.15,50,lambda:bolha(U(260,700),.03),lambda u:1-u),.5)) for _ in range(3)],-25,.15,AR_,.3,corte=5000)
add('esp_aranha',[graos(.5,42,lambda:soma(.03,(0,modal(.025,U(1900,2900),[(1,.6,.008),(2.2,.3,.005)]),1),(0,imp(.006,2500,7500,.002,1),.7)),lambda u:np.sin(np.pi*u)**.5) for _ in range(3)],-31,.25,GRUTA,.4,corte=7500)
add('esp_morcego',[soma(.7,*[(.09*i+U(0,.012),imp(.05,180,1100,.03,1),.7) for i in range(6)],*[(U(0,.5),(lambda t:np.sin(2*np.pi*np.cumsum(np.linspace(U(5200,6400),U(3600,4300),len(t)))/SR)*np.sin(np.pi*t/t[-1])**2)(tt(.035)),.10) for _ in range(4)]) for _ in range(3)],-29,.25,GRUTA,.4,corte=7500)
add('esp_estoura',[soma(.9,(0,modal(.4,68,[(1,1,.2)]),1),(0,imp(.3,120,2300,.12,1),1),(.05,cascalho(.6,12,500,1700),.4)) for _ in range(2)],-19,.25,GRUTA,.6,corte=6500)
add('esp_grito',[garg(1.5,[560,690,640,430],0,[([800,1150,900],220,1),([1700,2100,1600],350,.45),([3100],600,.12)],.25,ruido=.35,vib=(6,.035),ab=.3,fe=.5)],-27,.6,GRUTA,1.2,corte=4200)
add('esp_luz',[soma(2.,*arp(['B5','E6','G#6','B6'],.09,8,.5))],-27,.45,GRUTA,.9,corte=9000)
add('esp_pedra',[soma(1.2,(0,range_(.5,120),.6),(.1,cascalho(.9,20,400,1400),.7),(0,imp(.5,50,300,.3,1),.6)) for _ in range(2)],-23,.25,GRUTA,.6,corte=5500)
add('esp_some',[sopro(1.0,(500,2),(3800,1.8),lambda u:u**1.6*(1-u)**.35*1.6)+.12*pad(mb('E6',.3,8,.8),1.0)[:int(1.0*SR)]],-28,.4,GRUTA,.7,corte=6500)
add('esp_sussurro',[sum(sopro(1.6,(U(900,1400),1.8),(U(1500,2300),1.7),(lambda q:lambda u:np.sin(np.pi*u)**1.2*(.35+.65*np.clip(np.sin(2*np.pi*(q+3.5*u)*1.4),0,1)))(U(0,1))) for _ in range(3)) for _ in range(2)],-31,.7,GRUTA,1.1,corte=5200)
add('esp_tremor',[lp(nz(int(2.8*SR)),85,2)*np.sin(np.pi*np.arange(int(2.8*SR))/(2.8*SR))**.8*(1+.5*lento(int(2.8*SR),6))+.05*pad(cascalho(2.2,40,300,900),2.8)[:int(2.8*SR)]],-20,.2,GRUTA,.5,corte=2500)
add('gota',[soma(.5,(0,bolha(U(780,1300),.05,1.1),1),(.0,imp(.006,2000,6000,.003,1),.12)) for _ in range(5)],-30,.6,GRUTA,1.2)
# ================= BICHOS =================
add('berro',[garg(U(.6,.8),[U(300,330),350,330,285],0,[([640,840,760],140,1),([1500,1750,1600],220,.6),([2700],400,.3)],.25,ruido=.10,vib=(U(9.5,11.5),.075),ab=.10,fe=.25) for _ in range(4)],-25,.08,AR_,.3,corte=5500)
add('bee',[garg(U(.65,.9),[U(205,225),248,238,205],0,[([480,640,600],130,1),([1250,1450,1350],220,.55),([2500],400,.22)],.2,ruido=.10,vib=(U(6.6,7.8),.085),ab=.10,fe=.3) for _ in range(4)],-25,.08,AR_,.3,corte=4800)
def ronco():
    p=[]
    t=0
    for i in range(int(R.integers(2,4))):d=U(.13,.20);p.append((t,garg(d,[U(95,115),U(135,165),U(90,105)],0,[([330,520,400],130,1),([900,1200,950],260,.5),([2100],500,.15)],.9,.6,.5,oq=.6,ab=.12,fe=.35),U(.7,1)));t+=d+U(.03,.09)
    return soma(t+.1,*p)
add('ronco',[ronco() for _ in range(4)],-25,.06,AR_,.25,corte=4000)
def late(f,n,g=.15):
    p=[];t=0
    for i in range(n):d=U(.11,.14);p.append((t,garg(d,[f*.8,f*1.25,f*.75],0,[([620,950,650],180,1),([1500,1850,1400],300,.6),([2900],600,.2)],.5,.2,.35,oq=.5,ab=.06,fe=.45),U(.8,1)));t+=d+g*U(.8,1.3)
    return soma(t+.05,*p)
add('latido',[late(U(300,350),q) for q in(2,1,2,3)],-24,.12,AR_,.3,corte=5000)
add('miau',[garg(U(.5,.75),[U(480,560),U(690,760),U(600,660),430],0,[([700,1150,950,650],180,1),([1700,2300,1900,1500],320,.55),([3400],600,.16)],.08,ruido=.07,vib=(5,.012),ab=.16,fe=.4) for _ in range(4)],-27,.08,AR_,.3,corte=5500)
add('ronrono',[(lambda t:lp(sum(np.interp((t*24+q)%1,[0,.06,.18,1],[0,1,.15,0]) for q in(0,))*(nz(len(t))*.6+np.sin(2*np.pi*52*t)),420)*(.65+.35*np.sin(2*np.pi*.62*t))*np.sin(np.pi*t/t[-1])**.35)(tt(2.4))],-31,.0)
def coc(ult):
    p=[];t=0
    for i in range(int(R.integers(2,5))):d=U(.05,.08);p.append((t,garg(d,[U(330,370),U(410,460),350],0,[([800,1000],220,1),([1900,2100],350,.55),([3300],600,.2)],.3,ruido=.2,oq=.4,ab=.15,fe=.5),U(.5,.8)));t+=d+U(.09,.17)
    if ult:p.append((t,garg(.26,[430,640,560,400],0,[([950,1300,1000],240,1),([2200,2500],400,.6),([3600],700,.2)],.35,ruido=.22,oq=.4,ab=.12,fe=.4),1))
    return soma(t+.32,*p)
add('cacarejo',[coc(q) for q in(1,0,1,0,1)],-26,.07,AR_,.25,corte=6000)
def corvo(n):
    p=[];t=0
    for i in range(n):d=U(.24,.32);p.append((t,garg(d,[U(420,470),500,440,360],0,[([1050,1300,1100],240,1),([1900,2200,1900],380,.7),([3300],700,.25)],.9,.55,.45,oq=.4,ab=.08,fe=.35),U(.8,1)));t+=d+U(.12,.2)
    return soma(t+.1,*p)
add('corvo',[corvo(q) for q in(2,1,3)],-26,.3,AR_,.6,corte=5000)
add('asas',[soma(.7,*[(.085*i+U(0,.01),sopro(.09,(350,2.2),(1300,2),lambda u:np.sin(np.pi*u)**1.5),1-.1*i) for i in range(6)]) for _ in range(3)],-28,.08,AR_,.25,corte=5000)
def sapo(f,n):return soma(.7,*[(i*.031,modal(.05,f*(1+.004*i),[(1,1,.024),(2.02,.5,.016),(3.05,.2,.01)]),np.sin(np.pi*(i+.7)/(n+.4))**.8) for i in range(n)])
add('coaxa',[sapo(f,n) for f,n in((430,9),(510,7),(380,11),(620,5),(465,8))],-29,.18,AR_,.4,corte=2800)
def pia(ns,vol=1.):
    # canto de pássaro: assobio com curva, tremor leve e segundo harmônico fraquinho
    y=[];
    for f,d,p,a in ns:
        n=int(d*SR);u=np.arange(n)/n;ff=np.interp(u,np.linspace(0,1,len(f)),f)*(1+.006*lento(n,40));ph=2*np.pi*np.cumsum(ff)/SR;e=np.sin(np.pi*u**.8)**1.1;y+=[(np.sin(ph)+.10*np.sin(2*ph))*e*a+nz(n)*.006*e,np.zeros(int(p*SR))]
    return np.concatenate(y)
add('bemtevi',[pia([([2500,3050,2900],.13,.05,.8),([2950,3150,2800],.12,.06,.9),([3000,3350,2450,2300],.34,0,1)]),pia([([2600,3100,2950],.12,.05,.8),([3050,3400,2500,2350],.32,0,1)])],-30,.5,AR_,.8,corte=7000)
def sabia():
    b=[2150,2420,2720,2880,3230,2570];return pia([([q,q*U(1.02,1.18),q*U(.9,1.05)],U(.11,.22),U(.04,.13),U(.7,1)) for q in R.choice(b,int(R.integers(5,9)))])
add('sabia',[sabia() for _ in range(5)],-31,.55,AR_,.9,corte=7000)
add('rolinha',[pia([([520,560,540],.20,.10,.7),([520,570,535],.24,.12,.9),([520,565,530],.30,0,1)]) for _ in range(2)],-31,.4,AR_,.7,corte=2600)
add('pio',[pia([([U(4000,4600),U(4800,5200),U(3900,4300)],.055,U(.05,.10),U(.6,1)) for _ in range(int(R.integers(2,6)))]) for _ in range(4)],-34,.5,AR_,.7,corte=8000)
add('maritaca',[soma(1.0,*[(i*U(.13,.17),garg(U(.08,.12),[U(1200,1500),U(1700,2000),1300],0,[([2100,2700,2200],500,1),([3900],900,.4)],.7,.4,.3,ab=.12,fe=.4),U(.6,1)) for i in range(5)]) for _ in range(3)],-33,.5,AR_,.7,corte=6500)
add('coruja',[pia([([370,395,385],.26,.18,.8),([375,400,390,365],.55,0,1)]),pia([([370,392,380],.18,.12,.6),([370,392,380],.18,.12,.7),([375,402,385,360],.6,0,1)])],-30,.6,AR_,1.,corte=1800)
def grilo(f):return soma(.75,*[(j*.23+i*.026,np.sin(2*np.pi*f*tt(.020))*np.sin(np.pi*np.arange(int(.020*SR))/(.020*SR))**1.3,.5+.5*np.sin(np.pi*(i+.5)/5)) for j in range(3) for i in range(5)])
add('grilo',[grilo(f) for f in(3950,4150,3780,4320)],-38,.35,AR_,.5,corte=7000)
add('cigarra',[(lambda t:(bp(nz(len(t)),3600,5200,2)*(.35+.65*np.clip(np.sin(2*np.pi*46*t),0,1))+.25*np.sin(2*np.pi*4300*t)*(.5+.5*np.sin(2*np.pi*92*t)))*np.sin(np.pi*t/t[-1])**.9*(1+.25*np.sin(2*np.pi*.8*t)))(tt(5.))],-37,.3,AR_,.6,corte=7000)
add('abelha',[(lambda t:lp(le(onda(24,lambda k:1/k**.9),225*(1+.05*lento(len(t),5))),2200,1)*np.sin(np.pi*t/t[-1])**1.2*(1+.3*lento(len(t),4)))(tt(1.6)) for _ in(0,1)],-35,.05)
# ================= SINOS, TEMPO, BALÃO, FESTA =================
def sino(f,d,mol=1.):return modal(d,f,[(.5,.55,d*.95),(1,.9,d*.8),(1.19,.45,d*.55),(1.5,.30,d*.45),(2.0,.75,d*.42),(2.51,.22,d*.25),(2.66,.22,d*.24),(3.01,.25,d*.2),(4.17,.14,d*.12),(5.43,.07,d*.08)],desaf=.0015)*np.minimum(1,tt(d)/.002)+pad(imp(.03,700,3800,.012,1),d)*.08*mol
add('badalada',[esp(sino(262,6.,1.),.35,AR_,.5)],-22,corte=5500,r=.6)
add('sino',[soma(7.2,(0,sino(392,4.4),1),(.75,sino(523,4.2),.8),(1.5,sino(392,4.4),.85),(2.25,sino(494,4.),.8))],-21,.3,AR_,.6,corte=6000,r=.6)
add('apito',[(lambda t:sum(np.sin(2*np.pi*f*(1+.004*np.sin(2*np.pi*5.5*t))*(1-.03*np.exp(-t*14))*t)*a for f,a in((587,.5),(740,.42),(880,.35),(1174,.12),(1480,.08)))*np.minimum(1,t*9)*np.minimum(1,(1.8-t)*4)+bp(nz(len(t)),900,4200,1)*.12*np.minimum(1,t*9)*np.minimum(1,(1.8-t)*4))(tt(1.8))],-24,.4,AR_,.7,corte=5000)
def metais(ns,d,v=.7):return sum(pad(mb(n,v,57,d),d+.4)[:int((d+.4)*SR)]*.6+pad(mb(n,v,60,d),d+.4)[:int((d+.4)*SR)]*.5 for n in ns)
add('buzina',[soma(2.2,(0,metais(['G4'],.16),1),(.2,metais(['C5','E4'],.16),1),(.4,metais(['E5','G4'],.2),1),(.68,metais(['G5','C5','E4'],.85),1))],-23,.35,AR_,.6,corte=5500)
add('macarico',[sopro(U(1.2,1.5),(240,2.6),(900,2.4),lambda u:np.minimum(1,u*14)*np.minimum(1,(1-u)*5)*(1+.15*np.sin(u*60))) for _ in range(2)],-25,.12,AR_,.4,corte=4500)
add('pouso',[soma(1.0,(0,modal(.4,60,[(1,1,.2)]),.8),(0,range_(.45,210),.35),(.02,imp(.3,120,1200,.14,1),.6),(.1,graos(.6,200,folhinha(1200,6000),lambda u:1-u),.35))],-23,.1,AR_,.35,corte=5500)
def trov(forte):
    d=5.5 if forte else 5.;t=tt(d);n=len(t);y=np.zeros(n)
    for i in range(int(R.integers(5,8))):
        a=0 if i==0 else abs(R.normal(.9,.7));L=int(U(.8,2.4)*SR);x=lp(nz(L),U(90,300) if not forte else U(130,460),2)*np.exp(-np.arange(L)/SR*U(1.6,3.2))*np.minimum(1,np.arange(L)/SR/U(.02,.16));bate(y,a,x/np.abs(x).max(),U(.4,1))
    if forte:c=imp(.35,300,5200,.10,1);bate(y,.0,c/np.abs(c).max(),.45);bate(y,.07,c[::1]/np.abs(c).max(),.3)
    return y*(1+.25*lento(n,5))*np.minimum(1,(d-t)/1.8)
add('trovao',[trov(0),trov(0)],-22,.4,AR_,.8,corte=1600,r=.6);add('trovao_forte',[trov(1),trov(1)],-17,.4,AR_,.8,corte=5000,r=.6)
add('rajada',[sopro(3.6,(260,2.),(620,1.9),lambda u:np.sin(np.pi*u)**1.6*(1+.3*np.sin(u*19)))+.35*graos(3.5,120,folhinha(1500,6500),lambda u:np.sin(np.pi*u)**2)[:int(3.6*SR)] for _ in range(2)],-29,.0,corte=5500)
add('fogos',[soma(3.0,(0,(lambda t:np.sin(2*np.pi*np.cumsum(900+900*(t/.8)+40*lento(len(t),12))/SR)*np.sin(np.pi*t/.8)**.7*.09+bp(nz(len(t)),1200,5000,1)*np.sin(np.pi*t/.8)*.05)(tt(.8)),1),(.85,modal(.6,58,[(1,1,.35)]),1),(.85,imp(.4,90,2200,.16,1),.9),(1.0,graos(1.5,75,lambda:imp(.012,1800,7500,.006,1),lambda u:np.sin(np.pi*u)**.6*(1-u*.5)),.35)) for _ in range(3)],-22,.4,AR_,.9,corte=7500)
add('cansado',[sopro(.85,(700,1.9),(480,1.9),lambda u:np.sin(np.pi*u**.6)**1.4)+.25*sopro(.85,(1900,1.6),(1400,1.6),lambda u:np.sin(np.pi*u**.6)**1.6) for _ in range(2)],-30,.05,corte=3800)
add('desmaia',[soma(1.8,*arp(['E5','C5','A4','F4'],.17,12,.5),(.72,modal(.4,72,[(1,1,.18)]),.6),(.72,imp(.12,100,700,.06,1),.4))],-24,.2,AR_,.5,corte=5000)
# tombo do "xô"
add('escorrega',[(lambda t:np.sin(2*np.pi*np.cumsum(520+620*(t/.42)**1.4)/SR)*np.sin(np.pi*t/.42)**.8*.6+.22*bp(nz(len(t)),800,3600,1)*np.sin(np.pi*t/.42))(tt(.42))],-27,.1,corte=5000)
add('tombo_eu',[soma(.9,(0,modal(.35,74,[(1,1,.17)]),1),(0,imp(.14,110,1000,.06,1),.8),(.02,graos(.3,260,folhinha(1000,5000),lambda u:1-u),.4),(.18,modal(.2,96,[(1,1,.09)]),.35))],-20,.08,corte=5500)
add('tonto',[soma(1.6,*[(i*.16,mb(q,.35,10,.5),.8-.08*i) for i,q in enumerate(('E6','C6','E6','C6','E6','C6','D6'))])],-31,.25,AR_,.5)
add('ideia',[soma(1.2,(0,mb('G5',.55,12),.8),(.09,mb('C6',.6,12),.9),(.09,mb('E6',.5,8,.9),.35),(.0,bolha(480,.07,1.8),.3))],-25,.22,AR_,.4)
add('xo',[soma(.4,(0,imp(.11,2200,7500,.09,1)*1,.7),(.10,garg(.18,[210,190,150],0,[([520,430],120,1),([900,800],180,.6),([2500],400,.1)],.05,ruido=.12,ab=.1,fe=.4),.9))],-27,.12,AR_,.3,corte=6500)
add('beijo_bicho',[soma(.8,(0,mb('E6',.45,12),.7),(.08,mb('G6',.45,12),.7),(.0,mb('C6',.4,8,.6),.2))],-29,.2,AR_,.35)
