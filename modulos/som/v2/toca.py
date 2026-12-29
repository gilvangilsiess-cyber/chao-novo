import sys,time,os
from pecas import *;from inst import *
O='/home/claude/som/out/'
ALVO=dict(chefe=-16.5,festa=-17,natal_festa=-17,natal_sino=-17.5,noite=-19.5,natal_noite=-19.5,mina=-20,chuva=-19,casa=-19)
if __name__=='__main__':
    for q in sys.argv[1:] or list(PECAS):
        t0=time.time();P,pg,dur,rv=PECAS[q]();x=render(P.ev,dur,pg,**rv);x=master(x,ALVO.get(q,-18));grava(x,O+q+'.mp3',96);print(q,round(dur,1),'s',lufs(x),'em',round(time.time()-t0),'s',flush=True)
