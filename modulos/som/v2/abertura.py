# Trilha da abertura no tempo novo das cenas: 0 · 6 · 12,5 · 19,5 · 26,5 · 32 · 42 s
from pecas import *;from inst import *;import fx,ambiente
from fx import S,U,sopro,soma,imp,modal,graos,folhinha,corpo_mad
CENA=[0,6,12.5,19.5,26.5,32,42]
P=Peca(60,30);Pn,C,St,H,F,G,Ce,Hn,B=5,1,2,4,6,0,7,3,8      # 60 bpm: 1 tempo = 1 s; cada cena usa a sua régua
for ch,v,p,r in[(Pn,104,58,75),(C,90,76,75),(St,80,64,90),(H,76,40,80),(F,94,74,75),(G,92,48,55),(Ce,80,82,90),(Hn,80,60,85),(B,80,64,40)]:mix(P,ch,v,p,r)
class Regua:   # escreve em tempos de 4 por compasso e encaixa na cena
    def __init__(s,P,a,b,comp):s.P=P;s.a=a;s.k=(b-a)/(comp*4)
    def t(s,x):return s.a+x*s.k
    def nota(s,ch,b,n,d,v,hum=.012,leg=.95):s.P.nota(ch,s.t(b),n,d*s.k,v,hum=hum,leg=leg)
    def cc(s,ch,b,c,v):s.P.cc(ch,s.t(b),c,v)
    def mel(s,ch,b,txt,vel=80,leg=.96,oct=0):
        q=txt.split()
        for i in range(0,len(q),2):
            d=float(q[i+1]);
            if q[i]!='r':s.nota(ch,b,m(q[i])+12*oct,d,vel+(5 if b%4<.01 else 0),leg=leg)
            b+=d
def cena(i,comp,f):
    r=Regua(P,CENA[i],CENA[i+1],comp);f(r)
def c1(r):
    for b,c,mm in((0,'Am','E5 2 C5 1 B4 1'),(4,'F','A4 1.5 G4 .5 A4 2')):piano_lh(r,Pn,b,c,vel=34);pedal(r,Pn,b,4);r.mel(Pn,b,mm,50,1.1)
def c2(r):
    for b,c,mm,cm in((0,'Dm','F4 1.5 E4 .5 D4 1 F4 1','D3 4'),(4,'E','G#4 3 r 1','E3 4')):piano_lh(r,Pn,b,c,vel=34);pedal(r,Pn,b,4);r.mel(Pn,b,mm,47,1.1);r.mel(C,b,cm,58,1.02)
def c3(r):
    for b,c,mm in((0,'Am','A5 .5 C6 .5 E6 1 D6 2'),(4,'F','C6 .5 A5 .5 F5 1 G5 2')):piano_lh(r,Pn,b,c,vel=30);pedal(r,Pn,b,4);r.mel(Ce,b,mm,60);bloco(r,St,b,c,4,26,52,64)
def c4(r):
    for b,c,mm in((0,'F','A4 2 C5 1 F5 1'),(4,'C/E','E5 1.5 D5 .5 C5 1 D5 1')):dedilhado(r,G,b,c,pad='arp',vel=44);bloco(r,St,b,c,4,42,52,70);r.mel(C,b,mm,66,1.02,-1);pedal(r,Pn,b,4)
def c5(r):
    for b,c,mm in((0,'C','E5 1.5 G5 .5 C6 2'),(4,'D','A5 2 F#5 1 A5 1')):
        dedilhado(r,G,b,c,pad='arp',vel=54);bloco(r,St,b,c,4,60,48,74);r.mel(Hn,b,mm,74,oct=-1);r.nota(B,b,baixo(c,40),4,58)
        for k,n in enumerate(tons(c,62,86)):r.nota(H,b+k*.33,n,2.5,46)
def c6(r):
    for b,c,mm in((0,'G','D5 .5 B4 .5 G4 1 A4 .5 B4 .5 D5 1'),(4,'D/F#','C5 1 B4 .5 A4 .5 A4 2'),(8,'Em','B4 .5 G4 .5 E4 1 G4 .5 A4 .5 B4 1'),(12,'C','C5 1.5 B4 .5 A4 1 G4 1')):
        dedilhado(r,G,b,c,vel=54);bloco(r,St,b,c,4,46,52,70);r.mel(F,b,mm,78);r.nota(B,b,baixo(c,40),4,52)
for i,(n,f) in enumerate(((2,c1),(2,c2),(2,c3),(2,c4),(2,c5),(4,c6))):cena(i,n,f)
z=Regua(P,42,46,1);z.nota(F,0,m('B4'),3,58);dedilhado(z,G,0,'G',pad='arp',vel=46);bloco(z,St,0,'G',4,40,52,70)
for k,n in enumerate(tons('G',67,91)):z.nota(H,k*.3,n,3,42)
DUR=49.;x=render(P.ev,DUR,{Pn:0,C:42,St:49,H:46,F:73,G:24,Ce:8,Hn:60,B:32},room=.8,rlevel=.62)
x=master(x,-19,fim=3.);n=len(x);A=np.zeros((n,2));t=np.arange(n)/SR
def laco(k,g):   # g: volume ao longo do tempo
    y=ambiente.A[k][0];y=y*10**((-24-lufs(y)[0])/20);y=np.tile(y,(int(n/len(y))+2,1))[:n];A[:]+=y*g[:,None]
I=lambda *p:np.interp(t,[a for a,_ in p],[b for _,b in p])
laco('chuva',I((0,0),(1,.55),(6,.5),(6.6,.0),(60,0)))
abaf=ambiente.A['chuva'][0];abaf=lp(abaf,1500,2);abaf=abaf*10**((-24-lufs(abaf)[0])/20);A+=np.tile(abaf,(4,1))[:n]*I((0,0),(5.6,0),(6.5,.55),(18.5,.45),(20,.15),(24,0),(60,0))[:,None]
def poe(y,q,g,pan=.5):
    y=np.asarray(y);i=int(q*SR);j=min(n,i+len(y));A[i:j,0]+=y[:j-i]*g*np.cos(pan*np.pi/2)*1.4;A[i:j,1]+=y[:j-i]*g*np.sin(pan*np.pi/2)*1.4
nm=fx.nm
poe(nm(S['trovao'][0]),1.1,.30);poe(nm(S['trovao'][1]),4.9,.13,.7)
q=tt(7.2);f=41+2.5*np.sin(q*.6)+1.2*fx.lento(len(q),2);mo=lp(le(onda(14,lambda k:1/k**1.1),f)*(1+.3*np.sin(2*np.pi*np.cumsum(f)/SR*.5)),260,2)+.25*lp(nz(len(q)),420,2);poe(nm(mo)*np.interp(q,[0,.8,6.2,7.2],[0,1,1,0]),5.7,.12)
for k in range(4):y=sopro(.62,(420,2.2),(900,2),lambda u:np.sin(np.pi*u)**1.4)+.5*imp(.62,120,420,.2,1);poe(nm(y)*np.sin(np.pi*np.arange(len(y))/len(y))**.5,6.4+k*1.55,.045,.4+.2*(k%2))
poe(nm(S['porta_fecha'][0]),12.5+.55,.20,.6)
for k,(a,d) in enumerate(((19.9,.5),(21.0,.35),(22.6,.5),(24.6,.4))):poe(nm(graos(d,170,folhinha(1500,6500),lambda u:np.sin(np.pi*u)**.6*(.4+.6*abs(np.sin(u*9))))),a,.045,.35+.1*k)
laco('vento',I((0,0),(26,0),(27.5,.30),(33,.22),(40,.12),(49,0)));laco('dia',I((0,0),(30,0),(33,.35),(44,.3),(49,0)))
for a,k,g,p in((28.6,'sabia',.035,.75),(33.2,'bemtevi',.055,.25),(36.0,'sabia',.05,.7),(39.4,'pio',.03,.4),(41.8,'bemtevi',.04,.65),(44.2,'sabia',.03,.3)):poe(nm(S[k][int(R.integers(len(S[k])))]),a,g,p)
poe(nm(fx.range_(.8,230)),33.3,.05,.45)
y=x+A;y=teto(y,.82);y*=rampa(n,.02,3.)[:,None];grava(y,'/home/claude/som/out/intro.mp3',112);print('abertura',DUR,lufs(y),'só efeitos',lufs(A))
