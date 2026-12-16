# Efekt izi: sahne.js'teki olaylara elle eslenmis liste. python3 sfx_test.py cikti.wav
import sys,os,wave,numpy as np
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','stil_canli'))
os.environ['DUR']='29.4';import sfx
E=[(0.3,'softpop',-19),(0.9,'pop2',-20),(2.9,'softpop2',-19),(3.0,'ding',-22),(3.2,'coin',-21),(5.74,'whooshS',-27),(5.95,'softpop',-19),
 *[(6.1+i*.1,'tick',-30) for i in range(10)],(7.42,'whooshS',-27),(7.55,'softpop',-19),(7.8,'pop2',-20),(9.45,'crack',-21),(9.5,'pop2',-20),(10.55,'pop2',-20),
 (11.34,'whooshS',-27),(11.5,'softpop',-19),(12.4,'pin',-20),(12.6,'pop2',-20),(13.6,'softpop2',-19),(15.18,'whooshS',-27),(15.35,'softpop',-19),
 (16.6,'bubble',-20),(16.7,'pop',-19),(17.0,'pop2',-20),(17.4,'pop',-19),(18.3,'softpop2',-19),(19.4,'whooshS',-27),(19.6,'softpop',-19),(19.75,'pop2',-20),
 (20.9,'whooshS',-28),(21.2,'aww',-19),(21.25,'pop2',-21),(23.18,'whooshS',-27),(23.4,'softpop',-19),(23.5,'swell',-24),(24.1,'ding2',-23),(24.9,'softpop2',-19),
 (25.0,'softpop',-19),(28.1,'softpop2',-19),(28.2,'pop2',-20)]
SR=sfx.SR;out=np.zeros(int(SR*29.4)+SR)
for t,n,db in E:
  x=sfx.LIB[n]*10**(db/20);j=int(t*SR);out[j:j+len(x)]+=x[:len(out)-j]
out=np.clip(out[:int(SR*29.4)],-1,1);pcm=(np.stack([out,out],1)*32767).astype('<i2')
with wave.open(sys.argv[1],'wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes(pcm.tobytes())
