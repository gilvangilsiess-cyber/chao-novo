import ctypes,numpy as np,subprocess,os
L=ctypes.CDLL('libfluidsynth.so.3')
for n,r in [('new_fluid_settings',ctypes.c_void_p),('new_fluid_synth',ctypes.c_void_p)]:getattr(L,n).restype=r
L.new_fluid_synth.argtypes=[ctypes.c_void_p]
L.fluid_settings_setnum.argtypes=[ctypes.c_void_p,ctypes.c_char_p,ctypes.c_double]
L.fluid_settings_setint.argtypes=[ctypes.c_void_p,ctypes.c_char_p,ctypes.c_int]
L.fluid_settings_setstr.argtypes=[ctypes.c_void_p,ctypes.c_char_p,ctypes.c_char_p]
for f in ['fluid_synth_sfload']:getattr(L,f).argtypes=[ctypes.c_void_p,ctypes.c_char_p,ctypes.c_int]
for f in ['fluid_synth_noteon','fluid_synth_cc']:getattr(L,f).argtypes=[ctypes.c_void_p,ctypes.c_int,ctypes.c_int,ctypes.c_int]
L.fluid_synth_noteoff.argtypes=[ctypes.c_void_p,ctypes.c_int,ctypes.c_int]
L.fluid_synth_program_select.argtypes=[ctypes.c_void_p,ctypes.c_int,ctypes.c_int,ctypes.c_int,ctypes.c_int]
L.fluid_synth_pitch_bend.argtypes=[ctypes.c_void_p,ctypes.c_int,ctypes.c_int]
L.fluid_synth_write_float.argtypes=[ctypes.c_void_p,ctypes.c_int,ctypes.c_void_p,ctypes.c_int,ctypes.c_int,ctypes.c_void_p,ctypes.c_int,ctypes.c_int]
SR=44100
SF='/usr/share/sounds/sf2/TimGM6mb.sf2'
def render(evs,dur,progs,room=.7,rlevel=.55,width=1.,chorus=.0,sf=SF,gain=.5,bank={}):
    st=L.new_fluid_settings()
    L.fluid_settings_setnum(st,b"synth.sample-rate",float(SR));L.fluid_settings_setnum(st,b"synth.gain",gain)
    L.fluid_settings_setint(st,b"synth.reverb.active",1);L.fluid_settings_setint(st,b"synth.chorus.active",1 if chorus else 0)
    L.fluid_settings_setnum(st,b"synth.reverb.room-size",room);L.fluid_settings_setnum(st,b"synth.reverb.damp",.35);L.fluid_settings_setnum(st,b"synth.reverb.width",width*100 if width>1 else width*10);L.fluid_settings_setnum(st,b"synth.reverb.level",rlevel)
    L.fluid_settings_setint(st,b"synth.polyphony",256)
    sy=L.new_fluid_synth(st);sid=L.fluid_synth_sfload(sy,sf.encode(),1)
    for ch,p in progs.items():L.fluid_synth_program_select(sy,ch,sid,128 if ch==9 else bank.get(ch,0),p)
    # evs: (t, kind, ch, a, b)  kind: on/off/cc/bend
    evs=sorted(evs,key=lambda e:(e[0],0 if e[1]=='off' else 1))
    n=int(dur*SR);out=np.zeros((n,2),np.float32);pos=0
    lb=np.zeros(n,np.float32);rb=np.zeros(n,np.float32)
    def adv(to):
        nonlocal pos
        to=min(n,to)
        while pos<to:
            k=min(4096,to-pos);L.fluid_synth_write_float(sy,k,lb.ctypes.data+pos*4,0,1,rb.ctypes.data+pos*4,0,1);pos+=k
    for e in evs:
        adv(int(e[0]*SR))
        if e[1]=='on':L.fluid_synth_noteon(sy,e[2],int(e[3]),max(1,min(127,int(e[4]))))
        elif e[1]=='off':L.fluid_synth_noteoff(sy,e[2],int(e[3]))
        elif e[1]=='cc':L.fluid_synth_cc(sy,e[2],int(e[3]),int(e[4]))
        elif e[1]=='bend':L.fluid_synth_pitch_bend(sy,e[2],int(e[3]))
    adv(n)
    out[:,0]=lb;out[:,1]=rb
    return out
def salva(x,path,kbps=80,norm=.89,fade_in=.02,fade_out=1.5,rms=None):
    x=x.copy()
    if rms:
        x*=rms/(np.sqrt((x**2).mean())+1e-9);a=np.abs(x);k=a>.8;x[k]=np.sign(x[k])*(.8+.2*np.tanh((a[k]-.8)/.2))
    else:
        m=np.max(np.abs(x))+1e-9;x*=norm/m
    fi=int(fade_in*SR);fo=int(fade_out*SR)
    if fi:x[:fi]*=np.linspace(0,1,fi)[:,None]
    if fo:x[-fo:]*=np.linspace(1,0,fo)[:,None]
    raw=path+'.raw';(np.clip(x,-1,1)*32767).astype('<i2').tofile(raw)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','s16le','-ar',str(SR),'-ac','2','-i',raw,'-codec:a','libmp3lame','-b:a',f'{kbps}k',path],check=True);os.remove(raw)
