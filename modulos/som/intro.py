import sys;sys.path.insert(0,'/tmp/som')
from pecas import *;from fs import *;from amb import *
def p_intro():
    P=Peca(75,30);Pn,C,S,H,F,G,Ce,Hn=5,1,2,4,6,0,7,3
    for ch,v,p,r in[(Pn,100,58,75),(C,88,76,75),(S,80,64,90),(H,72,40,80),(F,92,74,75),(G,88,48,55),(Ce,74,82,90),(Hn,80,60,85)]:mix(P,ch,v,p,r)
    b=0  # 1 compasso = 4 tempos = 3,2 s; cada cena = 3 compassos
    # cena 1: cidade na chuva - piano sozinho, Lá menor
    for c,mm in [('Am','E5 2 C5 1 B4 1'),('F','A4 3 r 1'),('Dm','F4 1.5 E4 .5 D4 1 E4 1')]:piano_lh(P,Pn,b,c,vel=36);pedal(P,Pn,b,4);P.mel(Pn,b,mm,vel=50,leg=1.1);b+=4
    # cena 2: no carro - piano e violoncelo (o mistério)
    for c,mm,cm in [('Am','C5 2 B4 1 A4 1','A2 4'),('F','A4 2 G4 1 F4 1','F2 4'),('E','G#4 3 r 1','E2 4')]:
        piano_lh(P,Pn,b,c,vel=34);pedal(P,Pn,b,4);P.mel(Pn,b,mm,vel=46,leg=1.1);P.mel(C,b,cm,vel=60,leg=1.02);b+=4
    # cena 3: o envelope - caixinha/celesta, motivo que sobe
    for c,mm in [('Am','A5 .5 C6 .5 E6 1 D6 2'),('F','C6 .5 A5 .5 F5 1 E5 2'),('G','D5 .5 G5 .5 B5 1 C6 2')]:
        piano_lh(P,Pn,b,c,vel=30);pedal(P,Pn,b,4);P.mel(Ce,b,mm,vel=56);bloco(P,S,b,c,4,26,52,64);b+=4
    # cena 4: a carta - as cordas entram, calor, Fá -> Dó
    for c,mm in [('F','A4 2 C5 1 F5 1'),('C/E','E5 2 D5 1 C5 1'),('Dm7','D5 1.5 E5 .5 F5 1 A5 1')]:
        dedilhado(P,G,b,c,pad='arp',vel=42);bloco(P,S,b,c,4,40,52,70);P.mel(C,b,mm,vel=64,leg=1.02,oct=-1);b+=4
    P.swell(S,b-4,b,90,115,8)
    # cena 5: serra ao amanhecer - tudo abre em Sol maior
    for c,mm in [('C','E5 2 G5 1 C6 1'),('D','A5 2 F#5 1 D5 1'),('G','B5 3 r 1')]:
        dedilhado(P,G,b,c,pad='arp',vel=52);bloco(P,S,b,c,4,58,48,74);P.mel(Hn,b,mm,vel=72,oct=-1)
        for k,n in enumerate(tons(c,62,86)):P.nota(H,b+k*.33,n,2.5,44)
        P.nota(8,b,baixo(c,40),4,56);b+=4
    # cena 6: a porteira - flauta canta o tema da fazenda, resolve em Sol
    for c,mm in [('G','D5 .5 B4 .5 G4 1 A4 .5 B4 .5 D5 1'),('D/F#','C5 1 B4 .5 A4 .5 A4 2'),('Em','B4 .5 G4 .5 E4 1 G4 .5 A4 .5 B4 1'),('C','C5 1.5 B4 .5 A4 1 G4 1')]:
        dedilhado(P,G,b,c,vel=54);bloco(P,S,b,c,4,46,52,70);P.mel(F,b,mm,vel=76);b+=4
    P.nota(F,b,m('B4'),3,60);dedilhado(P,G,b,'G',pad='arp',vel=46);bloco(P,S,b,'G',4,40,52,70)
    for k,n in enumerate(tons('G',67,91)):P.nota(H,b+k*.15,n,3,42)
    mix(P,8,80,64,40);return P,{Pn:0,C:42,S:49,H:46,F:73,G:24,Ce:8,Hn:60,8:32}
P,progs=p_intro();DUR=62.5
mus=render(P.ev,DUR,progs,room=.8,rlevel=.62)
mus*=.11/ (np.sqrt((mus**2).mean())+1e-9)
n=len(mus);A=np.zeros((n,2),np.float32)
S=[0,9.6,19.2,28.8,38.4,48]
ch=chuva(40);fade=np.ones(len(ch),np.float32);a=int(S[1]*SR);fade[a:a+SR]=np.linspace(1,.55,SR);fade[a+SR:]=.55;fade[int(S[3]*SR):]*=np.linspace(1,0,len(ch)-int(S[3]*SR))
chb=chuva(40,abafa=True)
A[:len(ch)]+=ch*fade[:,None]*.3
coloca(A,trovao(4),1.5,.5);coloca(A,trovao(3),6.8,.25)
m_=motor(S[3]-S[1]);m_[:SR]*=np.linspace(0,1,SR)[:,None];m_[-SR:]*=np.linspace(1,0,SR)[:,None];coloca(A,m_,S[1],.45)
for k in range(6):coloca(A,limpador(),S[1]+k*1.6+.1,.35)
coloca(A,porta(),S[2]+.9,.7)
for k in range(5):coloca(A,papel(.4+k*.05),S[3]+.4+k*1.3,.6)
v=vento(S[5]+12-S[4]);v[:SR*2]*=np.linspace(0,1,SR*2)[:,None];coloca(A,v,S[4],.35)
for k in range(9):coloca(A,passaro(k%2),S[4]+1.5+k*2.1+rng.uniform(0,.6),.12+.05*(k%3))
x=mus+A*.7
salva(x,'/tmp/som/out/intro.mp3',kbps=96,norm=.9,fade_out=2)
print('ok',np.sqrt((mus**2).mean()),np.sqrt((A**2).mean()))
