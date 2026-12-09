import sys;sys.path.insert(0,'/tmp/som')
from pecas import *;from fs import *
def guizo(P,K,b,beats=4,v=40):
    for o in range(int(beats*2)):P.nota(K,b+o*.5,54,.2,v+(8 if o%2==0 else 0),hum=.006)
def p_sino():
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
def p_noite():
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
def p_festa():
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
def p_faz():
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
for nome,f,r in[('natal_sino',p_sino,.11),('natal_noite',p_noite,.085),('natal_festa',p_festa,.115),('natal_fazenda',p_faz,.1)]:
    P,progs,dur,rv=f();x=render(P.ev,dur,progs,**rv);salva(x,f'/tmp/som/out/{nome}.mp3',kbps=80,rms=r);print(nome,round(dur,1))
