import sys;sys.path.insert(0,'/tmp/som')
from fs import *;from amb import *;from comp import m
import json,subprocess
R=np.random.default_rng(3)
def mono(y):y=np.asarray(y,np.float32);return np.stack([y,y],1)
def nz(n):return R.standard_normal(n).astype(np.float32)
def tt(d):return np.arange(int(d*SR))/SR
def norm(x,p=.9):x=np.asarray(x,np.float32);return x*(p/(np.abs(x).max()+1e-9))
def fsnd(notas,dur,prog,room=.4,rl=.3,drum=False):
    ev=[]
    for (t,n,d,v) in notas:ev+=[(t,'on',9 if drum else 0,n,v),(t+d,'off',9 if drum else 0,n,0)]
    ev=[(0,'cc',9 if drum else 0,91,int(rl*127)),(0,'cc',9 if drum else 0,7,120)]+ev
    return render(ev,dur,{(9 if drum else 0):prog},room=room,rlevel=rl)
def form(src,fs_,bws,gains):
    y=np.zeros_like(src)
    for f,bw,g in zip(fs_,bws,gains):y+=bp(src,max(30,f-bw/2),min(SR/2-100,f+bw/2),2)*g
    return y
def pulsos(f0,d,jit=.02,open_q=.4):
    t=tt(d);f=f0(t) if callable(f0) else np.full(len(t),f0);f=f*(1+jit*nz(len(t)).cumsum()/np.sqrt(len(t))*.0+jit*np.sin(2*np.pi*7*t))
    ph=np.cumsum(f)/SR%1.0;y=np.where(ph<open_q,np.sin(np.pi*ph/open_q)**2,0)-open_q/2;return y.astype(np.float32)
S={}
# ---------- interface ----------
S['tap']=[fsnd([(0,m('E6'),.08,46)],.35,12,rl=.15),fsnd([(0,m('D6'),.08,44)],.35,12,rl=.15)]
S['pop']=[fsnd([(0,m('G5'),.15,64)],.5,108,rl=.25),fsnd([(0,m('A5'),.15,62)],.5,108,rl=.25),fsnd([(0,m('E5'),.15,62)],.5,108,rl=.25)]
S['moeda']=[fsnd([(0,m('B5'),.2,70),(.07,m('E6'),.5,76)],1.0,8,rl=.3),fsnd([(0,m('A5'),.2,70),(.07,m('D6'),.5,76)],1.0,8,rl=.3)]
S['nivel']=[fsnd([(0,m('C5'),.8,72),(.09,m('E5'),.8,72),(.18,m('G5'),.8,74),(.27,m('C6'),1.2,80),(.27,m('E6'),1.2,60)],2.0,46,rl=.45)]
S['abrir']=[fsnd([(0,m('C5'),.2,52),(.06,m('G5'),.3,56)],.7,108,rl=.3)]
S['erro']=[fsnd([(0,m('E4'),.15,60),(.12,m('C4'),.3,60)],.7,12,rl=.2)]
def hit():
    t=tt(.35);y=np.sin(2*np.pi*(110*np.exp(-t*6))*t)*np.exp(-t*14)+lp(nz(len(t)),1500)*np.exp(-t*40)*.8;return mono(norm(y,.8))
S['hit']=[hit(),hit()]
# voz dos diálogos: um toque macio de madeira (afinado pelo jogo)
S['voz']=[fsnd([(0,m('C5'),.06,58)],.25,12,rl=.05)]
# ---------- passos ----------
def passo(tipo):
    d=.16;t=tt(d);e=np.exp(-t*(30 if tipo!='madeira' else 22))
    if tipo=='grama':y=hp(nz(len(t)),1800)*np.exp(-t*25)*(1+.6*np.sin(2*np.pi*90*t*R.uniform(.8,1.2)))*.6+lp(nz(len(t)),300)*e*.5
    elif tipo=='terra':y=lp(nz(len(t)),700)*e*1.1+bp(nz(len(t)),1500,4000)*np.exp(-t*60)*.25
    elif tipo=='madeira':y=np.sin(2*np.pi*R.uniform(160,200)*t)*np.exp(-t*35)*.9+bp(nz(len(t)),800,2500)*np.exp(-t*80)*.6
    else:y=bp(nz(len(t)),1500,6000)*np.exp(-t*70)*.9+lp(nz(len(t)),400)*e*.4
    return mono(norm(y,.6))
for tp in['grama','terra','madeira','pedra']:S['passo_'+tp]=[passo(tp) for _ in range(3)]
# ---------- trabalho ----------
def toc():
    t=tt(.5);y=np.sin(2*np.pi*(140*np.exp(-t*4))*t)*np.exp(-t*16)+bp(nz(len(t)),900,3000)*np.exp(-t*45)*1.2+bp(nz(len(t)),2500,6000)*np.exp(-t*120)*.6;return mono(norm(y,.85))
def tin():
    t=tt(.9);y=sum(a*np.sin(2*np.pi*f*R.uniform(.98,1.02)*t)*np.exp(-t*dk) for f,a,dk in[(1870,.6,7),(2930,.4,9),(4410,.3,12),(6200,.15,18)])+hp(nz(len(t)),3000)*np.exp(-t*90)*.6;return mono(norm(y,.7))
def vass():
    t=tt(.45);y=bp(nz(len(t)),1200,6000)*np.sin(np.pi*t/.45)**2*.8;return mono(norm(y,.5))
S['toc']=[toc() for _ in range(3)];S['tin']=[tin() for _ in range(3)];S['vass']=[vass() for _ in range(2)]
def madeira():
    t=tt(.35);y=np.sin(2*np.pi*230*t)*np.exp(-t*20)+np.sin(2*np.pi*690*t)*np.exp(-t*30)*.4+bp(nz(len(t)),600,2400)*np.exp(-t*50)*.7;return mono(norm(y,.75))
S['madeira']=[madeira(),madeira()]
def quebra(tp):
    t=tt(.6)
    if tp=='mato':y=hp(nz(len(t)),2200)*np.exp(-t*12)*(1+np.sign(np.sin(2*np.pi*40*t)))*.4+bp(nz(len(t)),500,1500)*np.exp(-t*20)*.3
    elif tp=='pedra':y=bp(nz(len(t)),800,5000)*np.exp(-t*14)*1.1+np.sin(2*np.pi*90*t)*np.exp(-t*12)*.7;y+=sum(bp(nz(len(t)),1000,4000)*np.exp(-np.maximum(0,t-dd)*60)*(t>dd)*.5 for dd in[.08,.15,.22])
    elif tp=='tombo':y=np.sin(2*np.pi*(70*np.exp(-t*2))*t)*np.exp(-t*7)*1.2+lp(nz(len(t)),500)*np.exp(-t*10)*.8
    else:y=lp(nz(len(t)),1200)*np.exp(-t*14)+bp(nz(len(t)),1500,4000)*np.exp(-t*30)*.4
    return mono(norm(y,.8))
for tp in['mato','pedra','tombo','outro']:S['quebra_'+tp]=[quebra(tp),quebra(tp)]
def agua(forte):
    d=1.1 if forte else .7;t=tt(d);y=bp(nz(len(t)),700,5000)*(np.sin(np.pi*t/d)**.5)*.5
    for k in range(18 if forte else 10):
        t0=R.uniform(0,d*.85);n0=int(t0*SR);L=int(.05*SR);f=R.uniform(500,1400);tb=np.arange(L)/SR;y[n0:n0+L]+=np.sin(2*np.pi*f*(1+6*tb)*tb)*np.exp(-tb*60)*.35
    return mono(norm(y,.7))
S['agua']=[agua(False),agua(False)];S['agua_forte']=[agua(True)]
# ---------- comer, beber, usar ----------
def mord():
    t=tt(.12);y=bp(nz(len(t)),900,4500)*np.exp(-t*35)*(np.abs(np.sin(2*np.pi*55*t))+.2);return mono(norm(y,.6))
S['comer']=[mord() for _ in range(4)]
def gole():
    t=tt(.25);f=300*(1+2.5*t);y=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*14)*.8+lp(nz(len(t)),600)*np.exp(-t*20)*.3;return mono(norm(y,.6))
S['beber']=[gole() for _ in range(3)]
S['usar']=[fsnd([(0,m('E6'),.3,50),(.08,m('G#6'),.3,46),(.16,m('B6'),.5,44)],1.0,8,rl=.5)]
# ---------- bichos ----------
def bicho_wav(nome,rate=1.,dur=None):
    r=subprocess.run(['ffmpeg','-loglevel','error','-i',f'/usr/lib/libreoffice/share/gallery/sounds/{nome}.wav','-af',f'asetrate={int(11025*rate)},aresample={SR},highpass=f=80,lowpass=f=5000','-f','f32le','-ac','1','-'],capture_output=True).stdout
    y=np.frombuffer(r,np.float32).copy();y-=y.mean();return mono(norm(y,.8))
S['mugido']=[bicho_wav('cow',1.),bicho_wav('cow',.9),bicho_wav('cow',1.08)]
S['relincho']=[bicho_wav('horse',1.),bicho_wav('horse',.94)]
def cocorico(k):
    out=[]
    for i in range(R.integers(3,5)):
        d=R.uniform(.06,.09);src=pulsos(lambda t:R.uniform(380,520)*(1-1.2*t),d,open_q=.3);y=form(src,[1100,2600,3600],[300,500,700],[1,.6,.3])*np.sin(np.pi*tt(d)/d)**.6;out+=[y,np.zeros(int(R.uniform(.08,.16)*SR))]
    d=.28;src=pulsos(lambda t:520+300*np.sin(np.pi*t/d),d,open_q=.35);y=form(src,[1200,2800],[400,600],[1,.6])*np.sin(np.pi*tt(d)/d);out.append(y)
    return mono(norm(np.concatenate(out)+hp(nz(sum(len(a) for a in out)),3000)*.02,.7))
S['cacarejo']=[cocorico(k) for k in range(3)]
def latido():
    out=[]
    for i in range(2):
        d=.14;src=pulsos(lambda t:520*np.exp(-t*4),d,open_q=.5)+nz(int(d*SR))*.25;y=form(src,[700,1400,2600],[300,500,800],[1,.8,.4])*np.exp(-tt(d)*8)*(1-np.exp(-tt(d)*200));out+=[y,np.zeros(int(.12*SR))]
    return mono(norm(np.concatenate(out),.75))
S['latido']=[latido(),latido()]
def ronco():
    out=[]
    for i in range(2):
        d=.22;t=tt(d);src=pulsos(lambda t:110+20*np.sin(2*np.pi*3*t),d,open_q=.6)*(1+.8*np.sign(np.sin(2*np.pi*28*t)))+nz(len(t))*.2;y=form(src,[350,900,2000],[150,250,500],[1,.5,.2])*np.sin(np.pi*t/d)**.7;out+=[y,np.zeros(int(.08*SR))]
    return mono(norm(np.concatenate(out),.75))
S['ronco']=[ronco(),ronco()]
def berro():
    d=.75;t=tt(d);src=pulsos(lambda t:330*(1+.06*np.sin(2*np.pi*7*t))*(1-.15*t),d,open_q=.4);y=form(src,[750,1250,2600],[200,300,600],[1,.7,.35])*(1+.5*np.sin(2*np.pi*7*t))*np.sin(np.pi*t/d)**.5+hp(nz(len(t)),2500)*.03
    return mono(norm(y,.7))
S['berro']=[berro()]
def zumbido():
    d=1.2;t=tt(d);f=210*(1+.04*np.sin(2*np.pi*3*t));ph=2*np.pi*np.cumsum(f)/SR;y=sum(np.sin(k*ph)/k for k in range(1,14))*(1+.4*np.sin(2*np.pi*.9*t));y=lp(y,2200)*np.sin(np.pi*t/d)**.8;return mono(norm(y,.5))
S['bee']=[zumbido()]
def ronrono():
    d=1.6;t=tt(d);y=lp(nz(len(t)),280)*(.5+.5*np.sin(2*np.pi*26*t))**2*(1+.5*np.sin(2*np.pi*.6*t));return mono(norm(y,.5))
S['ronrono']=[ronrono()]
def coaxa():
    d=.45;t=tt(d);y=np.zeros(len(t))
    for k in range(9):
        t0=k*.045;n0=int(t0*SR);L=int(.03*SR);tb=np.arange(L)/SR;y[n0:n0+L]+=np.sin(2*np.pi*420*tb)*np.exp(-tb*90)+np.sin(2*np.pi*840*tb)*np.exp(-tb*120)*.4
    return mono(norm(bp(y,200,2000),.6))
S['coaxa']=[coaxa(),coaxa()]
def grilo():
    out=[]
    for c in range(3):
        d=.18;t=tt(d);y=np.sin(2*np.pi*4600*t)*(np.sin(2*np.pi*33*t)>0)*np.sin(np.pi*t/d);out+=[y,np.zeros(int(.12*SR))]
    return mono(norm(np.concatenate(out),.35))
S['grilo']=[grilo()]
S['bemtevi']=[mono(norm(passaro(0)[:,0],.5))];S['sabia']=[mono(norm(passaro(1)[:,0],.5))]
def clop():
    t=tt(.18);y=np.sin(2*np.pi*R.uniform(380,450)*t)*np.exp(-t*45)+bp(nz(len(t)),1200,4000)*np.exp(-t*90)*.5;return mono(norm(y,.6))
S['clop']=[clop() for _ in range(3)]
# ---------- sinos, apito, rolo de pesca, cansado, trovão ----------
S['sino']=[fsnd([(0,m('G4'),3,90),(.6,m('D5'),3,80),(1.2,m('G4'),3,85),(1.8,m('B4'),3,80)],5.0,14,room=.8,rl=.5)]
S['badalada']=[fsnd([(0,m('G3'),4,100)],5.0,14,room=.9,rl=.6)]
def apito():
    d=1.8;t=tt(d);e=np.minimum(1,t*8)*np.minimum(1,(d-t)*3);y=sum(np.sin(2*np.pi*f*t)*a for f,a in[(587,.5),(740,.4),(880,.35),(1174,.15)])*e*(1+.03*np.sin(2*np.pi*5*t))+bp(nz(len(t)),500,3000)*e*.25;return mono(norm(y,.6))
S['apito']=[apito()]
def reel():
    d=1.0;t=tt(d);y=np.zeros(len(t));tk=0
    while tk<d-.02:n0=int(tk*SR);L=int(.01*SR);tb=np.arange(L)/SR;y[n0:n0+L]+=bp(nz(L),2000,7000)*np.exp(-tb*600);tk+=.045*(1-.5*tk)
    return mono(norm(y,.5))
S['reel']=[reel()]
def suspiro():
    d=1.0;t=tt(d);src=nz(len(t));y=form(src,[700,1200,2500],[250,350,700],[1,.6,.3])*np.sin(np.pi*t/d)**1.5*(1-t*.5);return mono(norm(y,.4))
S['cansado']=[suspiro()]
S['trovao']=[trovao(3.5)*.0+norm(trovao(3.5),.8)];S['trovao_forte']=[norm(trovao(4.5)+porta()[:int(4.5*SR)].sum()*0,.9)]
# ---------- caverna ----------
def esp(tp):
    if tp=='aranha':
        d=.6;y=np.zeros(int(d*SR))
        for k in range(14):n0=int(R.uniform(0,d-.02)*SR);L=int(.006*SR);y[n0:n0+L]+=hp(nz(L),3000)
        return mono(norm(y,.4))
    if tp=='estoura':t=tt(.5);return mono(norm(lp(nz(len(t)),2500)*np.exp(-t*12)+np.sin(2*np.pi*80*t)*np.exp(-t*8),.8))
    if tp=='grito':d=1.5;t=tt(d);src=pulsos(lambda t:700+300*np.sin(np.pi*t/d),d,open_q=.5);y=form(src,[900,1400,2800],[200,300,600],[1,.6,.3])*np.sin(np.pi*t/d)**2;return mono(norm(y,.35))
    if tp=='luz':return fsnd([(0,m('E6'),.6,50),(.12,m('B6'),.6,44),(.24,m('E7'),.8,40)],1.6,8,rl=.7)
    if tp=='morcego':
        d=.7;t=tt(d);y=bp(nz(len(t)),300,1500)*(np.sin(2*np.pi*14*t)>0)*.4
        for k in range(4):n0=int(R.uniform(0,d-.05)*SR);L=int(.03*SR);tb=np.arange(L)/SR;y[n0:n0+L]+=np.sin(2*np.pi*(6000-40000*tb)*tb)*np.exp(-tb*80)*.3
        return mono(norm(y,.5))
    if tp=='pedra':return quebra('pedra')
    if tp=='some':d=.8;t=tt(d);y=bp(nz(len(t)),500,4000)*(t/d)**2;return mono(norm(y,.5))
    if tp=='sussurro':d=1.4;t=tt(d);y=form(hp(nz(len(t)),800),[1800,2600,3400],[400,500,600],[1,.7,.5])*np.sin(np.pi*t/d)*(1+.5*np.sin(2*np.pi*4*t));return mono(norm(y,.3))
    if tp=='tremor':d=2.5;t=tt(d);y=lp(nz(len(t)),90,3)*np.sin(np.pi*t/d);return mono(norm(y,.9))
for tp in['aranha','estoura','grito','luz','morcego','pedra','some','sussurro','tremor']:S['esp_'+tp]=[esp(tp)]

def enxada():
    t=tt(.4);y=lp(nz(len(t)),500)*np.exp(-t*18)*1.2+bp(nz(len(t)),1500,5000)*np.exp(-t*30)*.5*(1+np.sign(np.sin(2*np.pi*60*t)))+np.sin(2*np.pi*95*t)*np.exp(-t*20)*.6;return mono(norm(y,.8))
S['enxada']=[enxada() for _ in range(3)]
def lanca():
    d=.7;t=tt(d);y=bp(nz(len(t)),400,3000)*np.sin(np.pi*np.minimum(1,t/.35))**2*(t<.35)*.7
    z=hp(nz(len(t)),3000)*(t>.15)*np.exp(-np.maximum(0,t-.15)*6)*.25;y=y+z
    n0=int(.55*SR);L=len(t)-n0;tb=np.arange(L)/SR;y[n0:]+=np.sin(2*np.pi*(700+3000*tb)*tb)*np.exp(-tb*25)*.5+lp(nz(L),1200)*np.exp(-tb*20)*.3
    return mono(norm(y,.7))
S['lanca']=[lanca()]
def cigarra():
    d=4.;t=tt(d);car=bp(nz(len(t)),3800,5600,3);am=(.5+.5*np.sin(2*np.pi*48*t))**3;env=np.sin(np.pi*t/d)**.6*(1+.3*np.sin(2*np.pi*.7*t));return mono(norm(car*am*env,.5))
S['cigarra']=[cigarra()]
# ---------- montar o "sprite" ----------
pad=int(.15*SR);parts=[np.zeros((pad,2),np.float32)];idx={};pos=pad
for k,lst in S.items():
    idx[k]=[]
    for y in lst:
        y=np.asarray(y,np.float32)
        if y.ndim==1:y=mono(y)
        # corta silêncio do fim
        a=np.abs(y).max(1);nzr=np.nonzero(a>1e-3)[0];y=y[:nzr[-1]+int(.02*SR)] if len(nzr) else y
        y=y*(.92/(np.abs(y).max()+1e-9)) if k not in('grilo','sussurro','grito','bee','ronrono','tap','voz','cigarra') else y*(.6/(np.abs(y).max()+1e-9))
        idx[k].append([round(pos/SR,4),round(len(y)/SR,4)]);parts+= [y,np.zeros((pad,2),np.float32)];pos+=len(y)+pad
X=np.concatenate(parts)
raw='/tmp/som/out/sfx.raw';(np.clip(X,-1,1)*32767).astype('<i2').tofile(raw)
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','s16le','-ar',str(SR),'-ac','2','-i',raw,'-ac','1','-codec:a','libmp3lame','-b:a','96k','/tmp/som/out/sfx.mp3'],check=True)
json.dump(idx,open('/tmp/som/out/sfx.json','w'))
print(len(idx),round(len(X)/SR,1),'s')
