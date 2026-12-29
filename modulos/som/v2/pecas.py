
from comp import *
def mix(P,ch,vol,pan=64,rev=60,cho=0):
    P.cc(ch,0,7,vol);P.cc(ch,0,10,pan);P.cc(ch,0,91,rev);P.cc(ch,0,93,cho);P.cc(ch,0,11,110)
def tons(ch_s,lo=55,hi=72):
    r,ivs,b=acorde(ch_s);out=sorted(set(perto((r+i)%12,(lo+hi)//2+((i*5)%7)-3) for i in ivs));return [x for x in out]
def baixo(ch_s,ref=40):
    r,ivs,b=acorde(ch_s);return perto(b,ref)
def dedilhado(P,ch,b,c,beats=4,vel=58,ref=43,pad='trav'):
    t=tons(c,55,70);bs=baixo(c,ref);r,ivs,_=acorde(c);quinta=perto((r+7)%12,bs+7)
    if pad=='trav':
        seq=[(0,bs,8),(.5,t[-1],0),(1,t[1%len(t)],-4),(1.5,t[-1],-2),(2,quinta,4),(2.5,t[0],-4),(3,t[1%len(t)],-2),(3.5,t[-1],-6)]
    elif pad=='valsa':
        seq=[(0,bs,8),(1,t[0],-4),(1,t[1],-4),(1,t[-1],-4),(2,t[0],-6),(2,t[1],-6),(2,t[-1],-6)]
    elif pad=='arp':
        seq=[(0,bs,6),(.5,t[0],-2),(1,t[1%len(t)],0),(1.5,t[-1],0),(2,t[1%len(t)],-2),(2.5,t[0],-4),(3,quinta,0),(3.5,t[-1],-4)]
    elif pad=='bossa':
        seq=[(0,bs,6),(.5,t[0],-4),(.5,t[1],-4),(.5,t[-1],-4),(1.5,t[0],-4),(1.5,t[1],-4),(1.5,t[-1],-4),(2,quinta,2),(2.5,t[0],-6),(2.5,t[1],-6),(2.5,t[-1],-6),(3.5,t[0],-6),(3.5,t[1],-6),(3.5,t[-1],-6)]
    elif pad=='baiao':
        seq=[(0,bs,8),(1.5,bs,4),(.5,t[0],-6),(.5,t[1],-6),(.5,t[-1],-6),(1,t[0],-8),(1,t[1],-8),(2,quinta,4),(2.5,t[0],-6),(2.5,t[1],-6),(2.5,t[-1],-6),(3,t[0],-8),(3,t[1],-8),(3.5,t[0],-8),(3.5,t[-1],-8)]
    for o,n,dv in seq:
        if o<beats:P.nota(ch,b+o+(0.012*(n%3)),n,max(.5,beats-o) if o==0 else 1.4,vel+dv,hum=.008,leg=1)
def bloco(P,ch,b,c,beats=4,vel=50,lo=52,hi=70):
    for n in tons(c,lo,hi):P.nota(ch,b,n,beats,vel,hum=.02,leg=1.02)
def linhabaixo(P,ch,b,c,beats=4,vel=70,estilo='1-3',ref=38):
    bs=baixo(c,ref);r,ivs,_=acorde(c);q=perto((r+7)%12,bs+5)
    if estilo=='1-3':P.nota(ch,b,bs,2,vel);P.nota(ch,b+2,q,2,vel-8)
    elif estilo=='1':P.nota(ch,b,bs,beats,vel)
    elif estilo=='baiao':P.nota(ch,b,bs,1.5,vel);P.nota(ch,b+1.5,bs,.5,vel-6);P.nota(ch,b+2,q,2,vel-4)
    elif estilo=='bossa':P.nota(ch,b,bs,1.5,vel);P.nota(ch,b+1.5,q,.5,vel-8);P.nota(ch,b+2,q,1.5,vel-6);P.nota(ch,b+3.5,bs,.5,vel-8)
def piano_lh(P,ch,b,c,beats=4,vel=48,ref=40,figura='8'):
    bs=baixo(c,ref);r,ivs,_=acorde(c);t=sorted(set(perto((r+i)%12,bs+12+i%12) for i in ivs));f=[bs]+[x for x in t if x>bs+5][:3]
    if figura=='8':
        seq=[f[0],f[1],f[2],f[min(3,len(f)-1)],f[2],f[1],f[2],f[1]]
        for k in range(int(beats*2)):P.nota(ch,b+k*.5,seq[k%8],1.2 if k==0 else .9,vel-(0 if k==0 else 10),hum=.01,leg=1)
    elif figura=='valsa':
        P.nota(ch,b,f[0],3,vel);P.nota(ch,b+1,f[1],1,vel-12);P.nota(ch,b+1,f[2],1,vel-12);P.nota(ch,b+2,f[1],1,vel-14);P.nota(ch,b+2,f[2],1,vel-14)
def pedal(P,ch,b,beats):P.cc(ch,b+.02,64,127);P.cc(ch,b+beats-.05,64,0)
def toca(prog_txt,beats=4):
    return [c for c in prog_txt.split()]

# ---------------- peças ----------------
def p_fazenda():
    P=Peca(88,11);G,F,S,B,H,K=0,1,2,3,4,9
    for ch,v,p,r in[(G,100,50,55),(F,92,74,70),(S,62,64,80),(B,78,64,30),(H,60,90,70)]:mix(P,ch,v,p,r)
    A='G D/F# Em C G D C D'.split();Bp='Em C G D Em C Am7 D'.split()
    mA=['D5 .5 B4 .5 G4 1 A4 .5 B4 .5 D5 1','C5 1 B4 .5 A4 .5 A4 2','B4 .5 G4 .5 E4 1 G4 .5 A4 .5 B4 1','C5 1.5 B4 .5 A4 1 G4 1','D5 .5 B4 .5 G4 1 A4 .5 B4 .5 D5 1','E5 1 D5 .5 C5 .5 A4 2','G4 .5 A4 .5 B4 1 C5 .5 B4 .5 A4 1','A4 3 r 1']
    mB=['E5 1.5 D5 .5 B4 2','C5 1 E5 1 D5 1 C5 1','B4 1.5 A4 .5 G4 1 B4 1','A4 3 r 1','E5 1.5 F#5 .5 G5 2','E5 1 C5 1 E5 1 G5 1','F#5 1 E5 .5 D5 .5 C5 1 A4 1','D5 3 r 1']
    b=0
    for c in ['G','G']:dedilhado(P,G,b,c);b+=4
    secs=[(A,mA,0),(Bp,mB,1),(A,mA[:7]+['G4 4'],2)]
    for prog,mel,k in secs:
        for i,c in enumerate(prog):
            if k==2 and i==7:c='G'
            dedilhado(P,G,b,c,vel=56);linhabaixo(P,B,b,c,vel=62)
            if k>=1:bloco(P,S,b,c,vel=40)
            P.mel(F,b,mel[i],vel=78);b+=4
    bloco(P,S,b,'G',4,40);dedilhado(P,G,b,'G',pad='arp',vel=50);P.nota(H,b,m('G5'),4,50);P.nota(H,b+.25,m('B5'),4,44);P.nota(H,b+.5,m('D6'),4,40)
    P.swell(S,0,b+4,40,100,20)
    return P,{G:24,F:73,S:49,B:32,H:46},P.b2s(b+6),dict(room=.72,rlevel=.6)
def p_vila():
    P=Peca(100,12);G,C,S,B,K=0,1,2,3,9
    for ch,v,p,r in[(G,96,44,45),(C,95,80,60),(S,70,64,50),(B,80,64,25),(K,60,64,40)]:mix(P,ch,v,p,r)
    A='F Dm Gm7 C7 F Am Bb C7'.split();Bp='Bb C Am Dm Gm7 C7 F C7'.split()
    mA=['C5 .5 A4 .5 F4 .5 A4 .5 C5 1 F5 1','E5 .5 D5 .5 A4 1 F4 1 A4 1','Bb4 .5 A4 .5 G4 .5 A4 .5 Bb4 1 D5 1','C5 2 r 1 C5 .5 D5 .5','F5 .5 E5 .5 C5 .5 A4 .5 C5 1 F5 1','E5 1 C5 .5 A4 .5 E5 2','D5 .5 C5 .5 Bb4 .5 D5 .5 F5 1 D5 1','C5 3 r 1']
    mB=['D5 1.5 C5 .5 Bb4 1 F4 1','E5 1.5 D5 .5 C5 1 G4 1','C5 .5 B4 .5 C5 .5 E5 .5 A5 1 G5 1','F5 2 E5 1 D5 1','D5 .5 C5 .5 Bb4 .5 A4 .5 G4 1 Bb4 1','E5 1 G5 1 Bb5 1 G5 1','A5 1.5 G5 .5 F5 1 C5 1','E5 .5 F5 .5 G5 1 C5 2']
    b=0
    for c in ['F','C7']:dedilhado(P,G,b,c,pad='baiao',vel=52);linhabaixo(P,B,b,c,estilo='baiao');b+=4
    for prog,mel in [(A,mA),(Bp,mB),(A,mA[:7]+['F5 4'])]:
        for i,c in enumerate(prog):
            if mel is not mB and i==7 and mel[-1]=='F5 4':c='F'
            dedilhado(P,G,b,c,pad='baiao',vel=50);linhabaixo(P,B,b,c,estilo='baiao',vel=66)
            for o in(1,3):[P.nota(S,b+o,n,.4,46,leg=1) for n in tons(c,60,74)]
            for o in range(8):P.nota(K,b+o*.5,70 if o%2 else 69,.2,34 if o%2 else 26)
            P.nota(K,b,54,.3,24);P.mel(C,b,mel[i],vel=80);b+=4
    return P,{G:24,C:71,S:45,B:32},P.b2s(b+3),dict(room=.55,rlevel=.45)
def p_noite():
    P=Peca(62,13);Pn,S=5,2
    mix(P,Pn,105,60,75);mix(P,S,58,70,90)
    A='Ebmaj7 Cm7 Abmaj7 Bb7sus4 Ebmaj7 Cm7 Abmaj7 Bb7'.split();Bp='Abmaj7 Gm7 Fm7 Bb7 Ebmaj7 Cm7 Fm7 Eb'.split()
    mA=['G5 1.5 F5 .5 Eb5 2','G5 1 Bb5 1 G5 2','C6 1.5 Bb5 .5 Ab5 1 G5 1','F5 4','G5 1.5 F5 .5 Eb5 1 Bb4 1','Eb5 1 G5 1 C6 2','Bb5 1 Ab5 .5 G5 .5 F5 1 Eb5 1','D5 2 F5 2']
    mB=['C6 2 Bb5 1 Ab5 1','Bb5 2 G5 2','Ab5 1.5 G5 .5 F5 1 Eb5 1','D5 4','G5 1.5 F5 .5 Eb5 1 G5 1','Bb5 2 Eb6 2','D6 1 C6 1 Bb5 1 Ab5 1','G5 4']
    b=0;piano_lh(P,Pn,b,'Ebmaj7',vel=40);pedal(P,Pn,b,4);b+=4
    for prog,mel in[(A,mA),(Bp,mB)]:
        for i,c in enumerate(prog):
            piano_lh(P,Pn,b,c,vel=42);pedal(P,Pn,b,4);bloco(P,S,b,c,4,30,55,67);P.mel(Pn,b,mel[i],vel=58,leg=1.1);b+=4
    P.nota(Pn,b,m('Eb3'),4,40);P.nota(Pn,b+.1,m('Bb3'),4,34);P.nota(Pn,b+.2,m('G4'),4,32);P.nota(Pn,b+.4,m('Eb5'),4,36);pedal(P,Pn,b,5)
    return P,{Pn:0,S:49},P.b2s(b+6),dict(room=.85,rlevel=.7)
def p_chuva():
    P=Peca(66,14);Pn,C,H,S=5,1,4,2
    mix(P,Pn,92,50,70);mix(P,C,96,78,70);mix(P,H,62,40,80);mix(P,S,55,64,90)
    A='Am F C G Am F Dm E'.split();Bp='F G Em Am Dm G Cmaj7 E'.split()
    mA=['E4 2 C4 1 A3 1','A3 1.5 C4 .5 F4 2','E4 1.5 D4 .5 C4 1 E4 1','D4 4','E4 2 A4 1 G4 1','F4 1.5 E4 .5 C4 2','D4 1 F4 1 A4 1 G4 1','G#4 3 r 1']
    mB=['A4 2 C5 1 A4 1','B4 2 D5 1 B4 1','G4 1.5 E4 .5 B4 2','A4 2 C5 2','F5 1.5 E5 .5 D5 1 A4 1','B4 1.5 C5 .5 D5 2','E5 1 D5 1 C5 1 B4 1','G#4 2 B4 2']
    b=0
    for c in['Am','Am']:piano_lh(P,Pn,b,c,vel=40);pedal(P,Pn,b,4);b+=4
    for prog,mel,oc in[(A,mA,0),(Bp,mB,-1)]:
        for i,c in enumerate(prog):
            piano_lh(P,Pn,b,c,vel=42);pedal(P,Pn,b,4);bloco(P,S,b,c,4,30,52,64);P.mel(C,b,mel[i],vel=74,leg=1.05,oct=oc)
            if i%2==1:
                for k,n in enumerate(tons(c,67,84)):P.nota(H,b+2+k*.25,n,2,40)
            b+=4
    piano_lh(P,Pn,b,'Am',vel=36);pedal(P,Pn,b,6);P.nota(C,b,m('A3'),4,60)
    return P,{Pn:0,C:42,H:46,S:49},P.b2s(b+6),dict(room=.8,rlevel=.65)
def p_casa():
    P=Peca(76,15);M,G,S=1,0,2
    mix(P,M,90,70,70);mix(P,G,92,50,55);mix(P,S,50,64,85)
    pr='C Am F G C Am Dm G F G Em Am Dm G C C'.split()
    mel=['E5 1 G5 1 E5 1','C5 1.5 B4 .5 A4 1','A4 1 C5 1 F5 1','D5 3','E5 1 G5 1 C6 1','B5 1 A5 1 E5 1','F5 1.5 E5 .5 D5 1','G5 3','A5 1 G5 1 F5 1','D5 1 E5 1 F5 1','G5 1.5 F5 .5 E5 1','C5 3','D5 1 F5 1 A5 1','G5 1.5 F5 .5 D5 1','E5 3','C5 3']
    b=0
    for c in['C','C']:dedilhado(P,G,b,c,3,pad='valsa',vel=48);b+=3
    for vez in(0,1):
        for i,c in enumerate(pr):
            dedilhado(P,G,b,c,3,pad='valsa',vel=46)
            if vez:bloco(P,S,b,c,3,30,55,67)
            P.mel(M,b,mel[i],vel=70 if vez==0 else 62,oct=0 if vez==0 else -1);b+=3
    return P,{M:10,G:24,S:49},P.b2s(b+4),dict(room=.6,rlevel=.55)
def p_festa():
    P=Peca(120,16);Ac,G,B,K=1,0,3,9
    mix(P,Ac,104,64,40);mix(P,G,84,40,30);mix(P,B,90,64,20);mix(P,K,92,70,30)
    A='C C G7 G7 G7 G7 C C'.split();Bp='F F C C G7 G7 C C'.split()
    mA=['G4 .5 C5 .5 E5 .5 G5 .5 E5 .5 C5 .5 E5 1','D5 .5 E5 .5 F5 .5 E5 .5 D5 .5 C5 .5 G4 1','F5 .5 D5 .5 B4 .5 D5 .5 G5 1 F5 1','E5 .5 F5 .5 G5 .5 F5 .5 D5 2','B4 .5 D5 .5 G5 .5 F5 .5 E5 .5 D5 .5 F5 1','E5 .5 D5 .5 C5 .5 B4 .5 D5 2','C5 .5 E5 .5 G5 .5 C6 .5 B5 .5 G5 .5 E5 1','C5 2 r 1 G4 1']
    mB=['A4 .5 C5 .5 F5 .5 A5 .5 G5 .5 F5 .5 C5 1','D5 .5 F5 .5 A5 .5 F5 .5 C5 2','E5 .5 G5 .5 C6 .5 G5 .5 E5 .5 G5 .5 E5 1','C5 .5 E5 .5 G5 .5 E5 .5 D5 2','B4 .5 D5 .5 F5 .5 G5 .5 A5 .5 G5 .5 F5 1','D5 .5 F5 .5 B5 .5 A5 .5 G5 2','E5 .5 G5 .5 C6 .5 G5 .5 E5 .5 D5 .5 C5 1','C5 3 r 1']
    b=0
    def ritmo(b,c):
        linhabaixo(P,B,b,c,estilo='baiao',vel=78);dedilhado(P,G,b,c,pad='baiao',vel=54)
        for o in range(16):P.nota(K,b+o*.25,81 if o%4==0 else 80,.2,52 if o%4==0 else 34 if o%2 else 40,hum=.004)
        P.nota(K,b,36,.4,82);P.nota(K,b+1.5,36,.3,66);P.nota(K,b+2,36,.4,76);P.nota(K,b+1,38,.2,30);P.nota(K,b+3,38,.2,36)
    for c in['C','G7']:ritmo(b,c);b+=4
    for prog,mel in[(A,mA),(Bp,mB),(A,mA),(Bp,mB)]:
        for i,c in enumerate(prog):ritmo(b,c);P.mel(Ac,b,mel[i],vel=86,leg=.9);b+=4
    P.nota(B,b,m('C2'),2,80);[P.nota(Ac,b,m(n),2,80) for n in('C5','E5','G5')];P.nota(K,b,36,.4,80);P.nota(K,b,81,1,60)
    return P,{Ac:21,G:25,B:32},P.b2s(b+3),dict(room=.5,rlevel=.4)
def p_mina():
    P=Peca(64,17);C,H,O,S,Mk=1,4,6,2,7
    mix(P,C,90,50,80);mix(P,H,70,30,90);mix(P,O,84,80,85);mix(P,S,64,64,100);mix(P,Mk,56,100,100)
    pr='Dm Dm Bb C Dm Gm Bb A Dm Dm Bb C Gm Bb A Dm'.split()
    mel=['A4 3 F4 1','E4 2 D4 2','F4 2 G4 1 A4 1','G4 4','A4 3 C5 1','Bb4 2 A4 1 G4 1','F4 2 D4 2','E4 4','D5 3 A4 1','C5 2 A4 2','Bb4 2 A4 1 G4 1','E4 4','G4 2 Bb4 2','A4 1.5 G4 .5 F4 2','E4 2 C#4 2','D4 4']
    b=0
    for i,c in enumerate(pr):
        bs=baixo(c,38);P.nota(C,b,bs,4,58,leg=1.02);P.nota(C,b,bs-12,4,50,leg=1.02);bloco(P,S,b,c,4,28,57,69)
        if i>=2:P.mel(O,b,mel[i-2] if i-2<len(mel) else 'r 4',vel=62,leg=1.05)
        t=tons(c,62,76)
        for k in range(3):
            if P.R.random()<.7:P.nota(H,b+P.R.choice([0,.5,1,1.5,2,2.5,3])+k*.1,P.R.choice(t)+12,2,36)
        if P.R.random()<.5:P.nota(Mk,b+P.R.choice([1,2.5,3]),P.R.choice(t)+24,1,30)
        b+=4
    for k in range(2):P.mel(O,b-8+k*4,mel[14+k],vel=56)
    P.nota(C,b,m('D2'),6,50)
    return P,{C:42,H:46,O:69,S:52,Mk:8},P.b2s(b+6),dict(room=.95,rlevel=.8)
def p_mata():
    P=Peca(84,18);Pf,G,Mb,K,B=1,0,4,9,3
    mix(P,Pf,92,76,75);mix(P,G,92,48,55);mix(P,Mb,66,30,60);mix(P,K,56,64,40);mix(P,B,66,64,30)
    pr='Em A/E Em A/E C D Bm Em'.split()
    mel=['B4 .5 D5 .5 E5 1 D5 .5 B4 .5 A4 1','C#5 1.5 B4 .5 A4 2','B4 .5 D5 .5 E5 1 F#5 .5 G5 .5 F#5 1','E5 3 r 1','G5 1.5 F#5 .5 E5 1 C5 1','D5 1.5 E5 .5 F#5 2','F#5 1 E5 .5 D5 .5 B4 2','E5 4']
    b=0
    for c in['Em','A/E']:dedilhado(P,G,b,c,pad='arp',vel=50);b+=4
    for vez in range(3):
        for i,c in enumerate(pr):
            dedilhado(P,G,b,c,pad='arp',vel=48);linhabaixo(P,B,b,c,estilo='1',vel=56)
            if vez>0:
                for o in(0,1.5,2,3,3.5):P.nota(K,b+o,63 if o in(0,2) else 64,.2,40 if o in(0,2) else 30)
            if vez==1:
                for k,n in enumerate(tons(c,72,84)):P.nota(Mb,b+k*.5+1,n,.8,38)
            if vez<2 or i<7:P.mel(Pf,b,mel[i],vel=74,oct=1 if vez==2 else 0)
            b+=4
    return P,{Pf:75,G:24,Mb:12,B:32},P.b2s(b+4),dict(room=.7,rlevel=.6)
def p_serra():
    P=Peca(72,19);Hn,S,H,B,Ti=1,2,4,3,6
    mix(P,Hn,92,60,80);mix(P,S,82,64,85);mix(P,H,70,40,75);mix(P,B,70,64,50);mix(P,Ti,60,64,90)
    A='Bb F/A Gm Eb Bb/F F Eb F'.split();Bp='Gm Dm Eb Bb Cm F Eb Bb'.split()
    mA=['D4 2 F4 1 Bb4 1','A4 2 G4 1 F4 1','G4 1.5 A4 .5 Bb4 1 D5 1','C5 4','D5 2 C5 1 Bb4 1','A4 1.5 Bb4 .5 C5 2','Bb4 1 G4 1 Eb4 1 G4 1','F4 4']
    mB=['Bb4 2 D5 1 G5 1','F5 2 D5 2','Eb5 1.5 F5 .5 G5 1 Bb4 1','D5 4','Eb5 1.5 D5 .5 C5 1 G4 1','A4 2 C5 2','Bb4 1 C5 1 D5 1 C5 1','Bb4 4']
    b=0
    for c in['Bb','Bb']:
        for k,n in enumerate(tons(c,58,82)):P.nota(H,b+k*.5,n,3,44)
        bloco(P,S,b,c,4,36,46,70);b+=4
    for prog,mel in[(A,mA),(Bp,mB)]:
        for i,c in enumerate(prog):
            bloco(P,S,b,c,4,46,46,70);P.nota(B,b,baixo(c,34),4,60)
            for k,n in enumerate(tons(c,62,86)):P.nota(H,b+k*.33,n,2.5,40)
            P.mel(Hn,b,mel[i],vel=78,leg=1.02)
            if i in(0,4):P.nota(Ti,b,baixo(c,40),1,50)
            b+=4
    P.swell(S,b-16,b,90,120,12);bloco(P,S,b,'Bb',6,50,46,74);P.nota(B,b,m('Bb1'),6,62);P.nota(Ti,b,m('Bb2'),2,60)
    return P,{Hn:60,S:48,H:46,B:32,Ti:47},P.b2s(b+7),dict(room=.9,rlevel=.7)
def p_praia():
    P=Peca(112,20);G,V,B,K=0,1,3,9
    mix(P,G,98,44,50);mix(P,V,86,82,70,40);mix(P,B,74,64,30);mix(P,K,54,64,40)
    A='Amaj7 Amaj7 Bm7 E7 Amaj7 F#m7 Bm7 E7'.split();Bp='Dmaj7 C#m7 Bm7 E7 C#m7 F#7 Bm7 Amaj7'.split()
    mA=['C#5 1.5 E5 .5 G#5 2','F#5 .5 E5 .5 C#5 1 B4 2','D5 1.5 F#5 .5 A5 2','G#5 1 F#5 1 E5 2','C#5 1.5 E5 .5 G#5 1 A5 1','F#5 2 C#5 2','B4 .5 C#5 .5 D5 1 F#5 1 E5 1','D5 2 B4 2']
    mB=['F#5 1.5 E5 .5 C#5 2','E5 1.5 B4 .5 G#4 2','D5 1 F#5 1 A5 1 F#5 1','G#5 2 D5 2','E5 1.5 G#5 .5 B5 2','A#5 2 F#5 1 E5 1','D5 1 C#5 1 B4 1 G#4 1','A4 4']
    b=0
    for c in['Amaj7','Amaj7']:dedilhado(P,G,b,c,pad='bossa',vel=48);linhabaixo(P,B,b,c,estilo='bossa',vel=60);b+=4
    for vez in(0,1):
        for prog,mel in[(A,mA),(Bp,mB)]:
            for i,c in enumerate(prog):
                dedilhado(P,G,b,c,pad='bossa',vel=48);linhabaixo(P,B,b,c,estilo='bossa',vel=60)
                for o in range(8):P.nota(K,b+o*.5,70,.2,26 if o%2 else 34)
                P.mel(V,b,mel[i],vel=70,oct=0 if vez==0 else 0);b+=4
    return P,{G:24,V:11 ,B:32},P.b2s(b+3),dict(room=.65,rlevel=.55)
def p_inverno():
    P=Peca(68,21);Pn,Ce,S=5,1,2
    mix(P,Pn,94,54,75);mix(P,Ce,72,78,90);mix(P,S,62,64,95)
    A='Em Cmaj7 G D Em Am B7 Em'.split();Bp='C G Am Em C D B7 Em'.split()
    mA=['B5 2 G5 1 E5 1','E5 1 G5 1 B5 1 C6 1','D6 2 B5 1 G5 1','A5 4','B5 1.5 A5 .5 G5 1 E5 1','C6 2 A5 1 E5 1','D#5 1 F#5 1 A5 1 B5 1','E5 4']
    mB=['G5 2 E5 1 C5 1','D5 2 G5 2','C6 1.5 B5 .5 A5 1 E5 1','G5 4','E5 1 G5 1 C6 1 E6 1','D6 2 A5 2','B5 1 A5 1 F#5 1 D#5 1','E5 4']
    b=0;piano_lh(P,Pn,b,'Em',vel=36);pedal(P,Pn,b,4);b+=4
    for prog,mel in[(A,mA),(Bp,mB)]:
        for i,c in enumerate(prog):
            piano_lh(P,Pn,b,c,vel=40);pedal(P,Pn,b,4);bloco(P,S,b,c,4,28,52,64);P.mel(Ce,b,mel[i],vel=66);P.mel(Pn,b,mel[i],vel=46,oct=-1);b+=4
    P.nota(Pn,b,m('E2'),5,40);P.nota(Ce,b,m('E6'),4,50);P.nota(Ce,b+.5,m('B5'),4,44);pedal(P,Pn,b,6)
    return P,{Pn:0,Ce:8,S:49},P.b2s(b+6),dict(room=.9,rlevel=.7)
def p_outono():
    P=Peca(76,22);Pn,C,G=5,1,0
    mix(P,Pn,86,54,70);mix(P,C,98,76,70);mix(P,G,84,40,55)
    A='D A/C# Bm G D/F# Em A A7'.split();Bp='G A F#m Bm Em A G D'.split()
    mA=['F#4 2 E4 1 D4 1','E4 1.5 F#4 .5 A4 2','B4 2 A4 1 F#4 1','G4 4','A4 1.5 G4 .5 F#4 1 D4 1','E4 2 G4 2','A4 1 C#5 1 E5 1 C#5 1','A4 3 r 1']
    mB=['B4 2 D5 1 B4 1','C#5 2 E5 1 C#5 1','A4 1.5 C#5 .5 F#5 2','D5 4','G4 1.5 B4 .5 E5 2','C#5 2 A4 2','B4 1 D5 1 C#5 1 E5 1','D5 4']
    b=0
    for c in['D','A/C#']:dedilhado(P,G,b,c,pad='arp',vel=46);b+=4
    for prog,mel in[(A,mA),(Bp,mB)]:
        for i,c in enumerate(prog):
            dedilhado(P,G,b,c,pad='arp',vel=44);piano_lh(P,Pn,b,c,vel=30,ref=38);pedal(P,Pn,b,4);P.mel(C,b,mel[i],vel=72,leg=1.05,oct=-1);b+=4
    dedilhado(P,G,b,'D',pad='arp',vel=40);P.nota(C,b,m('D3'),4,60)
    return P,{Pn:0,C:42,G:24},P.b2s(b+5),dict(room=.75,rlevel=.6)
PECAS={'fazenda':p_fazenda,'vila':p_vila,'noite':p_noite,'chuva':p_chuva,'casa':p_casa,'festa':p_festa,'mina':p_mina,'mata':p_mata,'serra':p_serra,'praia':p_praia,'inverno':p_inverno,'outono':p_outono}
def p_chefe():
    P=Peca(132,23);S,Br,Ti,B,Ch,K=2,1,6,3,4,9
    mix(P,S,100,64,50);mix(P,Br,96,60,60);mix(P,Ti,96,64,60);mix(P,B,90,64,30);mix(P,Ch,70,64,90);mix(P,K,90,64,40)
    pr='Dm Dm Bb Bb Gm Gm A A'.split()
    mel=['D4 1.5 E4 .5 F4 1 A4 1','G4 1.5 F4 .5 E4 2','F4 1.5 G4 .5 Bb4 1 D5 1','C5 4','Bb4 1.5 A4 .5 G4 1 Bb4 1','A4 1.5 G4 .5 F4 2','E4 1 F4 1 G4 1 A4 1','C#5 4']
    b=0
    for vez in range(3):
        for i,c in enumerate(pr):
            bs=baixo(c,38)
            for o in range(8):P.nota(S,b+o*.5,bs+12+(7 if o%4==2 else 0),.45,70 if o%2==0 else 56,leg=.8)
            P.nota(B,b,bs,2,84);P.nota(B,b+2,bs,1.5,76);P.nota(B,b+3.5,bs+12,.5,70)
            P.nota(Ti,b,baixo(c,40),.5,96);P.nota(Ti,b+2.5,baixo(c,40),.5,80);P.nota(Ti,b+3,baixo(c,40),.5,86)
            P.nota(K,b,36,.3,90);P.nota(K,b+1,38,.2,60);P.nota(K,b+2,36,.3,84);P.nota(K,b+2.5,36,.3,70);P.nota(K,b+3,38,.2,66)
            if vez>0:bloco(P,Ch,b,c,4,52,57,72)
            if vez!=0 or i>=4:P.mel(Br,b,mel[i],vel=92,oct=0 if vez<2 else 1)
            b+=4
    P.nota(Ti,b,m('D2'),2,110);P.nota(B,b,m('D2'),2,90);bloco(P,S,b,'Dm',2,80,50,74);P.nota(K,b,49,2,90)
    return P,{S:48,Br:57,Ti:47,B:33,Ch:52},P.b2s(b+4),dict(room=.6,rlevel=.45)
def p_titulo():
    P=Peca(80,24);Pn,S,H,F=5,2,4,1
    mix(P,Pn,96,56,75);mix(P,S,70,64,90);mix(P,H,66,40,80);mix(P,F,88,76,75)
    A='G D/F# Em C G D C D'.split();Bp='Em C G D Em C Am7 D'.split()
    mA=['D5 .5 B4 .5 G4 1 A4 .5 B4 .5 D5 1','C5 1 B4 .5 A4 .5 A4 2','B4 .5 G4 .5 E4 1 G4 .5 A4 .5 B4 1','C5 1.5 B4 .5 A4 1 G4 1','D5 .5 B4 .5 G4 1 A4 .5 B4 .5 D5 1','E5 1 D5 .5 C5 .5 A4 2','G4 .5 A4 .5 B4 1 C5 .5 B4 .5 A4 1','A4 3 r 1']
    b=0
    for c in['G','C']:piano_lh(P,Pn,b,c,vel=40);pedal(P,Pn,b,4);b+=4
    for vez in(0,1):
        for i,c in enumerate(A):
            if vez==1 and i==7:c='G'
            piano_lh(P,Pn,b,c,vel=40);pedal(P,Pn,b,4);bloco(P,S,b,c,4,34 if vez==0 else 46,52,70)
            if vez==0:P.mel(Pn,b,mA[i],vel=56,leg=1.08,oct=1)
            else:
                P.mel(F,b,mA[i] if i<7 else 'G4 4',vel=74)
                if i%2==0:
                    for k,n in enumerate(tons(c,67,86)):P.nota(H,b+k*.25,n,2,38)
            b+=4
    P.nota(Pn,b,m('G2'),5,40);P.nota(Pn,b+.2,m('D4'),5,34);P.nota(Pn,b+.4,m('B4'),5,34);pedal(P,Pn,b,6)
    return P,{Pn:0,S:49,H:46,F:73},P.b2s(b+6),dict(room=.85,rlevel=.65)
PECAS['chefe']=p_chefe;PECAS['titulo']=p_titulo

# ---------------- Natal ----------------
def guizo(P,K,b,beats=4,v=40):
    for o in range(int(beats*2)):P.nota(K,b+o*.5,54,.2,v+(8 if o%2==0 else 0),hum=.006)
def p_nsino():
    P=Peca(116,41);Gl,S,Pz,B,K,Ch,Ce=1,2,4,3,9,6,7
    for ch,v,p,r in[(Gl,96,66,60),(S,70,64,80),(Pz,80,40,50),(B,80,64,30),(K,70,64,40),(Ch,60,64,90),(Ce,80,86,70)]:mix(P,ch,v,p,r)
    ref='E5 1 E5 1 E5 2|E5 1 E5 1 E5 2|E5 1 G5 1 C5 1.5 D5 .5|E5 4|F5 1 F5 1 F5 1.5 F5 .5|F5 1 E5 1 E5 1 E5 .5 E5 .5|E5 1 D5 1 D5 1 E5 1|D5 2 G5 2|E5 1 E5 1 E5 2|E5 1 E5 1 E5 2|E5 1 G5 1 C5 1.5 D5 .5|E5 4|F5 1 F5 1 F5 1.5 F5 .5|F5 1 E5 1 E5 1 E5 .5 E5 .5|G5 1 G5 1 F5 1 D5 1|C5 4'.split('|')
    cs='C C C C F C D7 G C C C C F C G7 C'.split()
    ver='G4 1 E5 1 D5 1 C5 1|G4 3 G4 .5 G4 .5|G4 1 E5 1 D5 1 C5 1|A4 4|A4 1 F5 1 E5 1 D5 1|B4 4|G5 1 G5 1 F5 1 D5 1|E5 4|G4 1 E5 1 D5 1 C5 1|G4 4|G4 1 E5 1 D5 1 C5 1|A4 3 A4 1|A4 1 F5 1 E5 1 D5 1|G5 1 G5 1 G5 1 G5 1|A5 1 G5 1 F5 1 D5 1|C5 2 G5 2'.split('|')
    vc='C C C F F G G C C C C F F G G7 C'.split()
    b=0
    for c in['C','G7']:guizo(P,K,b);linhabaixo(P,B,b,c,vel=64);b+=4
    for sec,(mel,cc,ins) in enumerate([(ver,vc,Ce),(ref,cs,Gl),(ver,vc,Gl),(ref,cs,Gl)]):
        for i,c in enumerate(cc):
            guizo(P,K,b,v=36 if sec==0 else 44);linhabaixo(P,B,b,c,vel=62)
            for o in(0,1,2,3):[P.nota(Pz,b+o,n,.4,44 if o%2==0 else 36,leg=1) for n in tons(c,55,67)] if sec>0 else None
            bloco(P,S,b,c,4,34,55,70)
            if sec==3:bloco(P,Ch,b,c,4,40,60,72)
            P.mel(ins,b,mel[i],vel=82 if ins==Gl else 76,oct=0 if ins==Gl else 0);b+=4
    P.nota(Gl,b,m('C6'),3,80);bloco(P,S,b,'C',4,50,55,76);P.nota(K,b,81,2,70);P.nota(B,b,m('C2'),3,70)
    return P,{Gl:9,S:48,Pz:45,B:32,Ch:52,Ce:8},P.b2s(b+5),dict(room=.7,rlevel=.6)
def p_nnoite():
    P=Peca(64,42);Ce,S,H,Ch,Pn=1,2,4,6,5
    for ch,v,p,r in[(Ce,88,70,80),(S,66,64,95),(H,72,40,85),(Ch,62,64,100),(Pn,70,54,80)]:mix(P,ch,v,p,r)
    mel='G4 1.5 A4 .5 G4 1 E4 3|G4 1.5 A4 .5 G4 1 E4 3|D5 2 D5 1 B4 3|C5 2 C5 1 G4 3|A4 2 A4 1 C5 1.5 B4 .5 A4 1|G4 1.5 A4 .5 G4 1 E4 3|A4 2 A4 1 C5 1.5 B4 .5 A4 1|G4 1.5 A4 .5 G4 1 E4 3|D5 2 D5 1 F5 1.5 D5 .5 B4 1|C5 3 E5 3|C5 1.5 G4 .5 E4 1 G4 1.5 F4 .5 D4 1|C4 6'.split('|')
    cs=[('C','C'),('C','C'),('G','G'),('C','C'),('F','F'),('C','C'),('F','F'),('C','C'),('G','G7'),('C','C'),('C','G7'),('C','C')]
    b=0
    for c in['C','C']:
        for k,n in enumerate(tons(c,55,79)):P.nota(H,b+k*.5,n,2.5,40)
        b+=3
    for vez in(0,1):
        for i,(c1,c2) in enumerate(cs):
            for j,c in enumerate((c1,c2)):
                bb=b+j*3;bloco(P,S,bb,c,3,30 if vez==0 else 40,52,67)
                for k,n in enumerate(tons(c,55,72)):P.nota(H,bb+k*.5,n,2,34)
                if vez==1:bloco(P,Ch,bb,c,3,36,60,72)
                P.nota(Pn,bb,baixo(c,40),3,36)
            P.mel(Ce if vez==0 else Ce,b,mel[i],vel=66 if vez==0 else 72,oct=1 if vez==0 else 0,leg=1.05);b+=6
    return P,{Ce:8,S:49,H:46,Ch:52,Pn:0},P.b2s(b+5),dict(room=.9,rlevel=.7)
def p_nfesta():
    P=Peca(112,43);Ac,S,B,K,Gl,G=1,2,3,9,4,0
    for ch,v,p,r in[(Ac,98,64,45),(S,74,64,70),(B,84,64,25),(K,74,64,40),(Gl,80,80,60),(G,80,40,40)]:mix(P,ch,v,p,r)
    A=['C5 1.5 Bb4 .5 A4 1 G4 1','F4 1 G4 1 A4 1 F4 1','G4 .5 A4 .5 Bb4 .5 G4 .5 A4 1.5 G4 .5','F4 1 E4 1 F4 2']
    Bm=['G4 1.5 A4 .5 Bb4 1 G4 1','A4 1.5 Bb4 .5 C5 1 G4 1','A4 .5 B4 .5 C5 1 D5 .5 E5 .5 F5 1','E5 1 D5 1 C5 2']
    cA='F F C7 F'.split();cB='C F C G7'.split()
    secs=[(A,cA),(A,cA),(Bm,cB),(A,cA)]
    b=0
    for c in['F','C7']:guizo(P,K,b);linhabaixo(P,B,b,c,vel=66);b+=4
    for vez in(0,1):
        for mel,cc in secs:
            for i,c in enumerate(cc):
                guizo(P,K,b,v=40);linhabaixo(P,B,b,c,vel=66);dedilhado(P,G,b,c,pad='baiao',vel=44);bloco(P,S,b,c,4,36,55,70)
                P.nota(K,b,36,.3,60);P.nota(K,b+2,36,.3,54)
                P.mel(Ac,b,mel[i],vel=84,oct=0)
                if vez==1:P.mel(Gl,b,mel[i],vel=60,oct=1)
                b+=4
    [P.nota(Ac,b,m(n),2,80) for n in('F4','A4','C5')];P.nota(B,b,m('F2'),2,70);P.nota(Gl,b,m('F6'),2,70)
    return P,{Ac:21,S:48,B:32,Gl:9,G:24},P.b2s(b+4),dict(room=.6,rlevel=.5)
def p_nfaz():
    P=Peca(100,44);F,Pz,S,B,K,Gl,H=1,4,2,3,9,6,5
    for ch,v,p,r in[(F,92,74,70),(Pz,84,40,50),(S,64,64,85),(B,74,64,30),(K,60,64,40),(Gl,70,84,70),(H,64,30,80)]:mix(P,ch,v,p,r)
    mel=['F4 1 F4 .5 G4 .5 F4 .5 E4 .5','D4 1 D4 1 D4 1','G4 1 G4 .5 A4 .5 G4 .5 F4 .5','E4 1 C4 1 C4 1','A4 1 A4 .5 Bb4 .5 A4 .5 G4 .5','F4 1 D4 1 C4 .5 C4 .5','D4 1 G4 1 E4 1','F4 2 C4 1']
    cs='F Bb C7 F Dm Bb Gm7 F'.split()
    b=0;P.mel(F,b+2,'C4 1',vel=70,oct=1)
    for c in['F']:
        for o in range(3):P.nota(K,b+o,54,.2,40)
        b+=3
    for vez in range(3):
        for i,c in enumerate(cs):
            P.nota(B,b,baixo(c,40),1,62);[P.nota(Pz,b+o,n,.4,42,leg=1) for o in(1,2) for n in tons(c,55,67)]
            for o in range(3):P.nota(K,b+o,54,.2,36 if o else 44)
            if vez>0:bloco(P,S,b,c,3,32,55,70)
            if vez==1:
                for k,n in enumerate(tons(c,67,84)):P.nota(H,b+k*.33,n,1.5,34)
            ins=F if vez!=1 else Gl;P.mel(ins,b,mel[i],vel=76 if ins==F else 70,oct=1);b+=3
    P.nota(F,b,m('F5'),3,70);bloco(P,S,b,'F',3,40,55,72);P.nota(B,b,m('F2'),3,60)
    return P,{F:73,Pz:45,S:49,B:32,Gl:9,H:46},P.b2s(b+5),dict(room=.75,rlevel=.6)

PECAS.update(natal_sino=p_nsino,natal_noite=p_nnoite,natal_festa=p_nfesta,natal_fazenda=p_nfaz)
# ---------------- abertura ----------------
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
