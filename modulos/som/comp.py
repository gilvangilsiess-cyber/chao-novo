import random,re
NN={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def m(n):
    mm=re.match(r'^([A-G])(#|b)?(-?\d)$',n);return 12*(int(mm.group(3))+1)+NN[mm.group(1)]+(1 if mm.group(2)=='#' else -1 if mm.group(2)=='b' else 0)
Q={'':[0,4,7],'m':[0,3,7],'7':[0,4,7,10],'maj7':[0,4,7,11],'m7':[0,3,7,10],'sus4':[0,5,7],'7sus4':[0,5,7,10],'add9':[0,4,7,14],'madd9':[0,3,7,14],'6':[0,4,7,9],'m6':[0,3,7,9],'dim':[0,3,6],'m7b5':[0,3,6,10],'9':[0,4,7,10,14],'maj9':[0,4,7,11,14],'m9':[0,3,7,10,14]}
def acorde(s):
    s,_,b=s.partition('/');mm=re.match(r'^([A-G])(#|b)?(.*)$',s);r=NN[mm.group(1)]+(1 if mm.group(2)=='#' else -1 if mm.group(2)=='b' else 0)
    iv=Q[mm.group(3)];bass=r
    if b:mb=re.match(r'^([A-G])(#|b)?$',b);bass=NN[mb.group(1)]+(1 if mb.group(2)=='#' else -1 if mb.group(2)=='b' else 0)
    return r%12,[(r+i) for i in iv],bass%12
def perto(pc,ref):
    # nota da classe pc mais próxima de ref
    c=ref-((ref-pc)%12);return c if ref-c<=6 else c+12
class Peca:
    def __init__(s,bpm,seed=1):s.bpm=bpm;s.ev=[];s.R=random.Random(seed);s.fim=0;s.prog={}
    def b2s(s,b):return b*60/s.bpm
    def nota(s,ch,beat,midi,dur,vel,hum=.012,leg=.95):
        R=s.R;t=s.b2s(beat)+R.uniform(-hum,hum);t=max(0,t);d=max(.05,s.b2s(dur)*leg);v=max(1,min(127,vel+R.randint(-6,6)))
        s.ev.append((t,'on',ch,midi,v));s.ev.append((t+d,'off',ch,midi,0));s.fim=max(s.fim,t+d)
    def cc(s,ch,beat,c,v):s.ev.append((max(0,s.b2s(beat)),'cc',ch,c,v))
    def mel(s,ch,beat,txt,vel=80,leg=.96,oct=0,acc=True):
        b=beat;toks=txt.split()
        for i in range(0,len(toks),2):
            n,d=toks[i],float(toks[i+1])
            if n!='r':
                v=vel+(6 if acc and (b%1)<.01 and (b%4)<.01 else 0)-(4 if (b%1)>.01 else 0)
                s.nota(ch,b,m(n)+12*oct,d,v,leg=leg)
            b+=d
        return b
    def swell(s,ch,b0,b1,v0,v1,n=12,c=11):
        for k in range(n+1):s.cc(ch,b0+(b1-b0)*k/n,c,int(v0+(v1-v0)*k/n))
def voz(raiz_ref,ivs,base):
    return [base+((i)) for i in ivs]
