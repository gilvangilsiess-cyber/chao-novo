from PIL import Image
import math,random
N=64;R=random.Random(4)
px=[[None]*N for _ in range(N)]
def hx(h):return tuple(int(h[i:i+2],16) for i in(1,3,5))
def s(x,y,c):
    x=int(round(x));y=int(round(y))
    if 0<=x<N and 0<=y<N:px[y][x]=hx(c) if isinstance(c,str) else c
# céu em faixas (degradê com pontilhado)
ceu=['#13284a','#1b3560','#26436f','#3a4f7c','#5a5884','#82607f','#a86a75','#cf7b66','#ec9358','#f7ac58','#fbc46a']
for y in range(N):
    f=y/44*(len(ceu)-1)
    for x in range(N):
        i=min(len(ceu)-1,int(f));fr=f-int(f)
        j=min(len(ceu)-1,i+1)
        c=ceu[j] if (fr>.5 and (x+y)%2==0) or fr>.75 else ceu[i]
        s(x,y,c)
# estrelinhas no alto
for x,y in[(8,5),(15,10),(52,6),(57,13),(44,3),(4,14),(27,4)]:s(x,y,'#cfd9ff')
# sol com halo
cx,cy=32,37
for y in range(N):
    for x in range(N):
        d=math.hypot(x-cx,(y-cy)*1.0)
        if d<21 and px[y][x] and d>=14:
            if d<15.5:s(x,y,'#ffc777')
            elif d<18 and (x+y)%2==0:s(x,y,'#fdb866')
        if d<14:s(x,y,'#ffd877' if d>11 else '#ffe9a6' if d>6 else '#fff6d2')
# serras roxas e araucárias
def morro(base,amp,fr,ph,cor,cor2):
    for x in range(N):
        h=base-amp*(.6*math.sin(x*fr+ph)+.4*math.sin(x*fr*2.3+ph*2))
        for y in range(int(h),N):s(x,y,cor if y>h+1 else cor2)
morro(44,3,.11,1.,'#5b4a7a','#7a6290')
morro(47,2.5,.15,3.,'#3d3560','#544a78')
def arauc(x,y,h):
    c='#221d3a'
    for k in range(h):s(x,y-k,c)
    top=y-h
    for dy,w in[(0,3),(1,5),(2,6),(4,4),(5,6)]:
        for dx in range(-w,w+1):
            if dy in(0,1,2) or abs(dx)>1 or dy==5:s(x+dx,top+dy+(1 if abs(dx)==w and dy in(2,5) else 0),c)
    s(x-6,top+1,c);s(x+6,top+1,c);s(x-6,top+4,c);s(x+6,top+4,c)
for x,y,h in[(9,46,11),(17,48,8),(48,48,9),(56,46,12)]:arauc(x,y,h)
# terra: monte arredondado com sulcos
for y in range(48,N):
    for x in range(N):
        bump=49+((x-32)/22)**2*5
        if y>=bump:
            c='#5a3520'
            if y<bump+2:c='#9a5e34'
            elif y<bump+4:c='#7a4828'
            if (y-int(bump))%5==3 and 6<x<58:c='#4a2a18'
            s(x,y,c)
for x,y in[(14,57),(45,55),(25,60),(52,61),(38,59)]:s(x,y,'#b07a4c');s(x+1,y,'#6a3e22')
# broto
def folha(cx0,cy0,ang,L,W):
    ca,sa=math.cos(ang),math.sin(ang)
    for y in range(N):
        for x in range(N):
            dx,dy=x-cx0,y-cy0;u=dx*ca+dy*sa;v=-dx*sa+dy*ca
            if u<0 or u>L:continue
            w=W*math.sin(math.pi*(u/L)**.8)
            if abs(v)>w:continue
            k=v/(w+1e-6)
            c='#3a8f31' if k>.45 else '#55b23e' if k>-.1 else '#79cf50' if k>-.6 else '#a9e872'
            if abs(v)<.6 and .12*L<u<.85*L:c='#2f7a2c'
            if k<-.82 and u>L*.25:c='#d2f79a'
            s(x,y,c)
# caule grosso e levemente curvo
for k in range(0,23):
    y=52-k;x=32+math.sin(k/23*math.pi)*1.0
    s(x-1,y,'#2c6a26');s(x,y,'#3c8a30');s(x+1,y,'#5eae3f');s(x+2,y,'#3c8a30')
folha(32,30,-2.45,19,6.8)
folha(33,29,-.68,21,7.6)
for k in range(4):s(33,28-k,'#6cc84a');s(34,28-k,'#9ae062')
s(46,19,'#e8fbff');s(47,19,'#bfe9ff');s(46,20,'#9fd4f0')
verdes={hx(c) for c in['#3a8f31','#55b23e','#79cf50','#a9e872','#2f7a2c','#d2f79a','#3c8a30','#5eae3f','#2c6a26','#6cc84a','#9ae062']}
# contorno escuro só no broto (verde)
out=[r[:] for r in px]
for y in range(N):
    for x in range(N):
        if px[y][x] in verdes:continue
        for dx,dy in[(1,0),(-1,0),(0,1),(0,-1)]:
            X,Y=x+dx,y+dy
            if 0<=X<N and 0<=Y<N and px[Y][X] in verdes:out[y][x]=hx('#10301a');break
# brilho de borda do sol nas folhas (lado do sol)
img=Image.new('RGB',(N,N))
for y in range(N):
    for x in range(N):img.putpixel((x,y),out[y][x])
img.save('/tmp/ico/ico64.png')
big=img.resize((1024,1024),Image.NEAREST);big.save('/tmp/ico/ico1024.png')
for n in(512,192,180):img.resize((n,n),Image.NEAREST if n%64==0 else Image.LANCZOS).save(f'/tmp/ico/icone-{n}.png')
prev=Image.new('RGB',(900,300),(240,240,240))
prev.paste(big.resize((256,256),Image.LANCZOS),(20,20));prev.paste(big.resize((120,120),Image.LANCZOS),(320,80));prev.paste(big.resize((60,60),Image.LANCZOS),(480,110));prev.paste(big.resize((40,40),Image.LANCZOS),(570,120))
prev.save('/tmp/ico/prev.png')
