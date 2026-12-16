# Efekt seslerini kodla uretir ve her tarz icin ses + efekt miksini yazar
import numpy as np, subprocess, json, sys
SR=44100; DUR=29.4
import os
if os.environ.get('DUR'): DUR=float(os.environ['DUR'])
rng=np.random.default_rng(1)
def t_(d): return np.arange(int(SR*d))/SR
def env(n,a=.003,r=.1):
    t=np.arange(n)/SR; e=np.minimum(1,t/max(a,1e-4))*np.exp(-t/r); return e
def lp(x,a):  # tek kutuplu alcak geciren (a: 0..1, kucuk=daha koyu)
    y=np.zeros_like(x); s=0.
    for i in range(len(x)): s+=a*(x[i]-s); y[i]=s
    return y
def lpv(x,av):
    y=np.zeros_like(x); s=0.
    for i in range(len(x)): s+=av[i]*(x[i]-s); y[i]=s
    return y
def hp(x,a): return x-lp(x,a)
def norm(x,p=1.): m=np.abs(x).max() or 1; return x/m*p
def pop(f0=900,f1=280,d=.09):
    t=t_(d); f=f1+(f0-f1)*np.exp(-t*45); ph=2*np.pi*np.cumsum(f)/SR
    x=np.sin(ph)*env(len(t),.002,.035); x[:60]+=rng.normal(0,.3,60)*np.linspace(1,0,60); return norm(x,.9)
def bubble():
    t=t_(.12); f=380+900*(1-np.exp(-t*30)); x=np.sin(2*np.pi*np.cumsum(f)/SR)*env(len(t),.004,.04); return norm(x,.8)
def tick():
    n=int(.006*SR); x=hp(rng.normal(0,1,n),.3)*np.linspace(1,0,n)**2; return norm(x,.5)
def click():
    t=t_(.03); x=np.sin(2*np.pi*1650*t)*env(len(t),.0005,.006)+hp(rng.normal(0,1,len(t)),.4)*env(len(t),.0003,.003)*.6; return norm(x,.7)
def coin():
    out=np.zeros(int(.9*SR))
    for off,fs in [(0,[1568,2093]),(.085,[2093,2637])]:
        t=t_(.8); x=sum(np.sin(2*np.pi*f*t)*(1/(k+1)) for k,f in enumerate(fs))+.25*np.sin(2*np.pi*fs[0]*2.76*t)*np.exp(-t*30)
        x*=env(len(t),.001,.22); i=int(off*SR); out[i:i+len(x)]+=x[:len(out)-i]
    return norm(out,.8)
def whoosh(d=.55,bright=.25):
    n=int(d*SR); x=rng.normal(0,1,n); tt=np.linspace(0,1,n); av=.02+bright*np.sin(np.pi*tt)**2
    y=lpv(x,av); y=hp(y,.02); e=np.sin(np.pi*tt)**2.2; return norm(y*e,.8)
def paper(d=.16):
    n=int(d*SR); x=rng.normal(0,1,n)*(rng.random(n)<.35); x=hp(lp(x,.5),.08)
    e=env(n,.004,d/3)*(1+.8*np.sin(2*np.pi*35*np.arange(n)/SR)); return norm(x*e,.7)
def scribble(d=.45):
    n=int(d*SR); tt=np.arange(n)/SR; x=hp(lp(rng.normal(0,1,n),.35),.1)
    m=.5+.5*np.sin(2*np.pi*11*tt)**2; e=np.minimum(1,tt/.03)*np.minimum(1,(d-tt)/.05); return norm(x*m*e,.5)
def thump():
    t=t_(.25); f=130*np.exp(-t*8)+55; x=np.sin(2*np.pi*np.cumsum(f)/SR)*env(len(t),.002,.07)+lp(rng.normal(0,1,len(t)),.15)*env(len(t),.001,.02); return norm(x,.9)
def crack():
    out=np.zeros(int(.35*SR))
    for k in range(7):
        i=int(rng.uniform(0,.25)*SR); n=int(.012*SR); x=hp(rng.normal(0,1,n),.6)*np.linspace(1,0,n)**3*rng.uniform(.4,1); out[i:i+n]+=x
    t=t_(.35); out+=np.sin(2*np.pi*3200*t)*env(len(t),.001,.03)*.25; return norm(out,.6)
def ding(f=1046.5):
    t=t_(1.4); x=sum(a*np.sin(2*np.pi*f*m*t)*np.exp(-t*dk) for m,a,dk in [(1,1,2.5),(2.0,.4,4),(2.76,.25,6),(5.4,.1,9)]); x*=np.minimum(1,t/.002); return norm(x,.7)
def impact():
    t=t_(1.4); f=48+60*np.exp(-t*6); x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*2.2)*np.minimum(1,t/.004)
    nz=lp(rng.normal(0,1,len(t)),.05)*np.exp(-t*3)*.5
    sh=sum(np.sin(2*np.pi*fr*t+rng.uniform(0,6)) for fr in [1318,1760,2349,2637])*np.exp(-t*1.6)*np.minimum(1,t/.25)*.08
    return norm(x+nz+sh,.95)
def swell(d=.7):
    n=int(d*SR); tt=np.linspace(0,1,n); y=lpv(rng.normal(0,1,n),.01+.12*tt**2); y=hp(y,.01); e=tt**2*np.minimum(1,(1-tt)/.08); return norm(y*e,.6)
def rise(f=520):
    t=t_(.35); fr=f*(1+.5*t/.35); x=np.sin(2*np.pi*np.cumsum(fr)/SR)*env(len(t),.01,.09); return norm(x,.5)

def softpop(f0=620,f1=260,d=.14):
    t=t_(d); f=f1+(f0-f1)*np.exp(-t*30); x=np.sin(2*np.pi*np.cumsum(f)/SR)*env(len(t),.004,.05); x+=.3*np.sin(2*np.pi*np.cumsum(f*2)/SR)*env(len(t),.002,.02); return norm(x,.8)
def pin():
    t=t_(.06); x=np.sin(2*np.pi*2400*t)*env(len(t),.0005,.012)+np.sin(2*np.pi*900*t)*env(len(t),.001,.02)*.6; return norm(x,.6)
def mar(fr,d=.35):
    t=t_(d); return (np.sin(2*np.pi*fr*t)+.35*np.sin(2*np.pi*fr*4*t)*np.exp(-t*30))*np.exp(-t*9)*np.minimum(1,t/.002)
def chime():
    out=np.zeros(int(.6*SR))
    for i,fr in enumerate([784,988,1319]):
        x=mar(fr); j=int(i*.07*SR); out[j:j+len(x)]+=x[:len(out)-j]
    return norm(out,.7)
def aww():
    out=np.zeros(int(.8*SR))
    for i,(fr,d) in enumerate([(523,.3),(440,.45)]):
        t=t_(d); vib=1+.012*np.sin(2*np.pi*6*t); x=np.sin(2*np.pi*np.cumsum(fr*vib)/SR)*np.minimum(1,t/.03)*np.exp(-t*4)
        x+=.3*np.sin(2*np.pi*np.cumsum(2*fr*vib)/SR)*np.minimum(1,t/.03)*np.exp(-t*6); j=int(i*.22*SR); out[j:j+len(x)]+=x[:len(out)-j]
    return norm(lp(out,.25),.6)
LIB={'chime':None,'aww':None,'softpop':softpop(),'softpop2':softpop(760,340,.12),'pin':pin(),'pop':pop(),'pop2':pop(1100,420,.08),'bubble':bubble(),'tick':tick(),'click':click(),'coin':coin(),'whoosh':whoosh(),'whooshS':whoosh(.4,.15),
 'paper':paper(),'paper2':paper(.24),'scribble':scribble(),'scribbleL':scribble(1.0),'thump':thump(),'crack':crack(),'ding':ding(),'ding2':ding(1318.5),
 'impact':impact(),'swell':swell(),'rise1':rise(520),'rise2':rise(660)}
# sahne -> olay listeleri (her biri: zaman, ses, seviye dB)
def scene_events(scn,kind):
    E=[]
    if scn==1:
        if kind=='A': E+=[(.55,'scribbleL',-20),(.75,'paper2',-16),(2.65,'paper',-18),(4.3,'scribble',-20)]
        if kind=='B': E+=[(.15,'swell',-22),(.75,'bubble',-17),(2.65,'pop2',-19),(4.3,'bubble',-17)]
        if kind=='C': E+=[(.45,'swell',-21),(4.3,'whooshS',-24)]
        E+=[(2.9,'rise1',-23),(3.35,'rise2',-21)]
    if scn==2:
        E+=[(5.7,'whoosh',-20)]
        E+=[(5.85,{'A':'paper2','B':'bubble','C':'swell'}[kind],-17)]
        for i,tt in enumerate(np.arange(5.95,7.2,.07)): E.append((tt,'tick',-24-6*i/18))
        E+=[(7.2,'coin',-17)]
        if kind=='A': E+=[(7.25,'thump',-15)]
        for tt in (7.7,8.75,9.85): E.append((tt,{'A':'paper','B':'bubble','C':'pop2'}[kind],-18))
        E+=[(9.0 if kind=='A' else 8.75,'crack',-18)] if kind!='B' else []
        E+=[(10.5,'scribble' if kind!='C' else 'whooshS',-19)]
    if scn==3:
        E+=[(11.4,'whoosh',-20),(11.55,{'A':'paper2','B':'bubble','C':'swell'}[kind],-17)]
        for tt in np.linspace(12.2,14.2,6)[1:]: E.append((tt,'click',-17))
        E+=[(12.8,'scribbleL' if kind=='A' else 'pop2',-21 if kind=='A' else -20)]
    if scn==4:
        E+=[(15.25,'whoosh',-20),(16.65,'pop',-16),(16.95,{'A':'paper2','B':'bubble','C':'whooshS'}[kind],-17),(18.15,{'A':'paper2','B':'bubble','C':'whooshS'}[kind],-17)]
        if kind=='A': E+=[(15.4,'scribbleL',-21),(17.35,'scribble',-22),(18.55,'scribble',-22)]
    if scn==5:
        E+=[(19.6,'whoosh',-20),(19.75,{'A':'paper2','B':'bubble','C':'swell'}[kind],-18),(21.15,{'A':'paper2','B':'bubble','C':'whooshS'}[kind],-18)]
        if kind=='A': E+=[(20.35,'scribble',-20),(22.2,'scribble',-21)]
        if kind=='B': E+=[(21.35,'pop2',-21),(21.55,'pop2',-21),(21.75,'pop2',-21)]
        if kind=='C': E+=[(20.3,'rise1',-24),(21.6,'rise2',-24)]
    if scn==6:
        E+=[(23.2,'whoosh',-21),(23.3,'impact',-14),(25.0,'scribbleL' if kind=='A' else 'whooshS',-22),(28.15,'ding',-19)]
    return E
def e_events():
    E=[(.75,'softpop',-17),(1.3,'softpop2',-19),(2.65,'softpop',-19),(2.9,'rise1',-23),(3.35,'rise2',-21),(4.3,'softpop2',-18),
       (5.7,'whoosh',-25),(5.85,'softpop',-17)]
    for i,tt in enumerate(np.arange(5.95,7.2,.07)): E.append((tt,'tick',-24-6*i/18))
    E+=[(7.2,'coin',-17),(7.25,'thump',-16)]
    for tt in (7.7,8.75,9.85): E+=[(tt,'pin',-20),(tt+.1,'softpop2',-19)]
    E+=[(8.85,'crack',-19)]
    E+=[(11.4,'whoosh',-25),(11.55,'softpop',-17),(11.8,'softpop2',-20),(12.6,'softpop2',-20)]
    for tt in np.linspace(12.2,14.2,6)[1:]: E.append((tt,'click',-17))
    E+=[(15.25,'whoosh',-25),(16.55,'thump',-19),(16.65,'pop',-17),(16.95,'softpop',-17),(18.15,'softpop',-17)]
    E+=[(19.6,'whoosh',-25),(19.75,'softpop',-17),(20.0,'ding2',-27),(20.35,'softpop2',-19),(20.7,'softpop2',-19),(21.15,'softpop',-17),(22.2,'softpop2',-19)]
    E+=[(23.2,'whoosh',-25)]+[(23.4+i*.15,'pin',-19) for i in range(4)]+[(23.55,'impact',-14),(23.4,'softpop2',-19),(25.0,'softpop',-19),(28.15,'ding',-19)]
    return E
def f_events():
    E=[(.75,'softpop',-17),(1.3,'softpop2',-19),(2.65,'softpop',-19),(2.9,'rise1',-23),(3.35,'rise2',-21),(3.45,'chime',-17),(3.8,'softpop2',-20),
       (5.7,'whoosh',-25),(5.85,'softpop',-17)]
    for i,tt in enumerate(np.arange(5.95,7.2,.07)): E.append((tt,'tick',-24-6*i/18))
    E+=[(7.2,'coin',-17),(7.25,'thump',-16)]
    for tt in (7.7,8.75,9.85): E+=[(tt,'pin',-20),(tt+.1,'softpop2',-19)]
    E+=[(8.85,'crack',-19),(10.0,'aww',-17)]
    E+=[(11.4,'whoosh',-25),(11.55,'softpop',-17),(11.8,'softpop2',-20),(13.1,'aww',-18),(13.45,'softpop2',-21)]
    for tt in np.linspace(12.2,14.2,6)[1:]: E.append((tt,'click',-17))
    E+=[(15.25,'whoosh',-25),(16.55,'thump',-19),(16.95,'chime',-17),(17.3,'softpop2',-20),(18.15,'aww',-18),(18.5,'softpop2',-20)]
    E+=[(19.6,'whoosh',-25),(19.75,'softpop',-17),(19.95,'chime',-17),(20.35,'softpop2',-19),(21.15,'softpop',-17),(21.45,'aww',-18)]
    E+=[(23.2,'whoosh',-25),(23.4,'softpop2',-19),(23.55,'impact',-14),(25.0,'softpop',-19),(28.1,'softpop',-18),(28.3,'softpop2',-18),(28.45,'ding',-20)]
    return E
def g_events():
    E=[(.15,'softpop',-21),(.75,'softpop',-17),(2.65,'softpop',-19),(2.9,'rise1',-23),(3.35,'rise2',-21),(4.15,'chime',-18),
       (5.7,'whoosh',-26),(5.85,'softpop',-17)]
    for i,tt in enumerate(np.arange(5.95,7.2,.07)): E.append((tt,'tick',-24-6*i/18))
    E+=[(7.2,'coin',-17),(7.7,'softpop2',-19),(8.75,'softpop2',-19),(8.9,'crack',-22),(9.85,'softpop2',-19)]
    E+=[(11.4,'whoosh',-26),(11.55,'softpop',-17),(13.55,'aww',-18)]
    for tt in np.linspace(12.2,14.2,6)[1:]: E.append((tt,'click',-17))
    E+=[(15.25,'whoosh',-26),(16.35,'softpop',-17),(16.95,'softpop2',-20),(18.15,'softpop2',-20)]
    tt=16.6+np.pi/2/4.2
    while tt<19.6: E.append((tt,'tick',-27)); tt+=np.pi/4.2
    E+=[(19.6,'whoosh',-26),(19.75,'softpop',-17),(21.15,'softpop',-17)]
    E+=[(23.2,'whoosh',-26),(23.35,'impact',-15),(25.0,'softpop2',-21),(28.15,'ding',-20)]
    return E
def h_events():
    E=[(.4,'softpop2',-22),(2.3,'softpop2',-21),(2.65,'softpop',-17),(3.35,'rise2',-21),(4.2,'chime',-18),
       (5.7,'whoosh',-26),(5.85,'softpop',-17)]
    for i,tt in enumerate(np.arange(5.95,7.2,.07)): E.append((tt,'tick',-24-6*i/18))
    E+=[(7.2,'coin',-17),(7.7,'softpop2',-19),(8.75,'softpop2',-19),(8.85,'crack',-21),(9.85,'softpop2',-19)]
    E+=[(11.4,'whoosh',-26),(11.9,'whooshS',-26),(13.4,'aww',-18)]
    for tt in np.linspace(12.2,14.2,6)[1:]: E.append((tt,'click',-17))
    E+=[(15.25,'whoosh',-26),(16.95,'softpop',-17),(18.15,'softpop',-17)]
    E+=[(19.6,'whoosh',-26),(19.75,'softpop',-17),(20.0,'ding2',-28),(21.15,'softpop',-17)]
    E+=[(23.2,'whoosh',-26),(23.35,'impact',-15),(25.0,'softpop2',-21),(28.15,'ding',-20)]
    return E
def i_events():
    E=[(1.55,'softpop2',-19),(2.2,'softpop2',-19),(3.6,'softpop',-18),(3.8,'softpop',-18),(4.05,'pin',-20),(5.25,'softpop',-18),(5.4,'softpop',-18),
       (6.55,'whoosh',-26),(7.0,'softpop2',-20),(7.9,'chime',-18),(9.75,'whoosh',-26),(9.95,'softpop2',-20),(10.45,'pin',-19),(10.5,'softpop',-18),(10.9,'aww',-18),
       (12.5,'whoosh',-26),(12.75,'softpop2',-19),(13.5,'softpop2',-19),(14.2,'softpop2',-19),(15.15,'pop',-17),
       (16.65,'whoosh',-26),(17.2,'softpop',-18),(17.9,'thump',-17),(19.6,'softpop',-18),(20.4,'rise1',-25),(24.4,'softpop2',-19),(25.0,'ding2',-24),(25.75,'impact',-17)]
    return E
PLAN={'A':['A']*6,'B':['B']*6,'C':['C']*6,'D':['C','A','B','A','C','C']}
def build(style):
    out=np.zeros(int(SR*DUR)+SR)
    if style in 'EFGHI':
        for tt,name,db in {'E':e_events,'F':f_events,'G':g_events,'H':h_events,'I':i_events}[style]():
            x=LIB[name]*10**(db/20); j=int(tt*SR); out[j:j+len(x)]+=x[:len(out)-j]
        out=out[:int(SR*DUR)]; return np.clip(np.stack([out,out],1),-1,1)
    for i,k in enumerate(PLAN[style]):
        for tt,name,db in scene_events(i+1,k):
            x=LIB[name]*10**(db/20); j=int(tt*SR); out[j:j+len(x)]+=x[:len(out)-j]
    out=out[:int(SR*DUR)]
    st=np.stack([out,out],1)
    return np.clip(st,-1,1)
LIB['chime']=chime();LIB['aww']=aww()
if __name__=='__main__':
    import wave
    for s in (sys.argv[1] if len(sys.argv)>1 else 'ABCDE'):
        a=build(s); pcm=(a*32767).astype('<i2')
        with wave.open(f'audio/efekt_{s}.wav','wb') as w: w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes(pcm.tobytes())
        print(s,'peak',np.abs(a).max().round(3))
