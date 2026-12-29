from fx import *
from dsp import _sos
import ambiente
def kw(x):   # ponderação K (como o ouvido pesa graves e agudos)
    x=prat(x,1650,4.0);return hp(x,38,2)
def alto(x):
    e=kw(np.concatenate([x,np.zeros(int(.4*SR))]))**2;c=np.concatenate([[0],np.cumsum(e)]);w=int(.4*SR);return -.691+10*np.log10(max((c[w:]-c[:-w]).max()/w,1e-12))
def fone(y):return lp(hp(y,330,2),9500,1)      # alto-falante pequeno de celular: quase nada abaixo de 300 Hz
def corpo_cel(y):
    # o grave que o celular não toca ganha harmônicos médios: o ouvido completa o grave sozinho
    y=y/np.abs(y).max();lf=alto(y);g=lp(y,230,2);p=np.abs(g).max()+1e-9;q=g/p;h=np.tanh(q*6)+.7*np.abs(np.tanh(q*3));h=bp(h-np.mean(h),300,1500,1);h=h/(np.abs(h).max()+1e-9)*p
    for a in(0,.2,.4,.7,1.,1.4,1.9,2.5):
        z=y+h*a
        if alto(fone(z))>=lf-6.5:return z
    return prat(z,210,-6,False)
BIC='mugido relincho berro bee ronco latido miau ronrono cacarejo corvo asas coaxa bemtevi sabia rolinha pio maritaca coruja grilo cigarra abelha beijo_bicho clop'.split()
MIN='guincho pisao rugido cuspe gota gosma_morre hit_mole arma quebra_minerio quebra_cristal tin'.split()+[k for k in S if k.startswith('esp_')]
MUN='conquista dia dorme tesouro badalada sino apito buzina macarico pouso trovao trovao_forte rajada fogos cansado desmaia escorrega tombo_eu tonto ideia xo passo_neve passo_areia passo_molhado'.split()
# vaca e cavalo: gravações reais (as mesmas do jogo), limpas e encorpadas
import subprocess,os
Z=np.load('vaca_cavalo.npz')
def tira(k,ra=1.,cor=3400):
    y=Z[k].astype(float);y=hp(lp(y,cor,3),75,2)
    if ra!=1:y=signal.resample(y,int(len(y)/ra))
    # expansor suave: some com o chiado da gravação antiga nas partes quietas
    e=np.sqrt(signal.sosfiltfilt(_sos('low',18,1),y**2).clip(1e-9));return y*np.clip(e/(e.max()*.06),0,1)**.8
add('mugido',[tira('m0'),tira('m1'),tira('m2'),tira('m0',.95)],-23,.14,AR_,.5)
add('relincho',[tira('r0',1.,4600),tira('r1',1.,4600)],-24,.14,AR_,.5)
IDX={};B={'base':[],'bicho':[],'mina':[],'mundo':[]};pos={b:.15 for b in B};rel=[]
for k,L in S.items():
    b='bicho' if k in BIC else 'mina' if k in MIN else 'mundo' if k in MUN else 'base';IDX[k]=dict(b=b,v=[]);SILVO=.10
    for y in L:
        y=corpo_cel(y);y=y*(.82/np.abs(y).max());l=.5*(alto(y)+alto(fone(y))+3.);q=10**((VOL[k]-l)/20)
        if q>1.15:y=teto(np.concatenate([y,np.zeros(200)])*q/1.1,.84);l=.5*(alto(y)+alto(fone(y))+3.)
        g=min(1.25,10**((VOL[k]-l)/20));IDX[k]['v'].append([round(pos[b],4),round(len(y)/SR,4),round(g,3)]);B[b].append((pos[b],y));pos[b]+=len(y)/SR+SILVO
        F=np.abs(np.fft.rfft(y*1.0))**2;fq=np.fft.rfftfreq(len(y),1/SR);cen=(F*fq).sum()/F.sum();rel.append((k,round(len(y)/SR,2),round(l,1),round(g,2),int(cen),round(float(abs(y[0])),3),round(float(F[fq>8000].sum()/F.sum()),3),round(alto(y)-alto(fone(y)),1)))
O='/home/claude/som/out/'
for b,L in B.items():
    x=np.zeros(int((pos[b]+.2)*SR))
    for t,y in L:i=int(round(t*SR));x[i:i+len(y)]=y
    grava(x,O+'fx_'+b+'.mp3',112,mono=True);print(b,round(pos[b],1),'s',os.path.getsize(O+'fx_'+b+'.mp3')//1024,'KB')
AMB={k:round(10**((al+24)/20),3) for k,(y,al) in ambiente.A.items()}
json.dump(dict(fx=IDX,amb=AMB),open(O+'indice.json','w'),separators=(',',':'))
print('sons',len(IDX),'variações',sum(len(v['v']) for v in IDX.values()))
D={}
for r_ in rel:D.setdefault(r_[0],[]).append(r_)
print('nome | dur | ganho | centro Hz | início | >8k');print(' · '.join(f"{k} {np.mean([x[1] for x in v]):.2f}s g{np.mean([x[3] for x in v]):.2f} {int(np.mean([x[4] for x in v]))}Hz{' !ini' if max(x[5] for x in v)>.02 else ''}{' !agudo' if max(x[6] for x in v)>.12 else ''}{' !max' if max(x[3] for x in v)>=1.25 else ''}{' cel-%.0f'%np.mean([x[7] for x in v]) if np.mean([x[7] for x in v])>7 else ''}" for k,v in D.items()))
