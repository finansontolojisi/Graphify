#!/usr/bin/env python3
"""Sahne verisindeki olaylardan efekt izini otomatik uretir (sesler stil_canli/sfx.py ile kodla sentezlenir).
Kullanim: python3 sfx_from_scene.py --klasor build/<ad> --cikti efekt.wav [--liste]
Eslesme: pop->softpop2, etiket/kart/ok/bolum->softpop, vurgu->softpop2, sayac->softpop + tikirti + para, cubuk->softpop + yukselen ton,
 carpi->thump, cizgi->thump(kisik), soru->pop, fikir->ding2, bildirim->pin+softpop, baslik->impact (+alt yazi softpop2, soru ding),
 sahne gecisi->kisik vuus, boga->chime, ayi->aww. Hisirti/kalem/kagit sesi YOK.
Olay secenegi {ses:null} sesi kapatir, {ses:'crack'} degistirir, {db:-20} seviyeyi degistirir; sahnenin ses:[[t,'ad',dB]] listesi eklenir.
Ust uste binme: 0,09 sn icindeki iki sesten kisik olan atilir; 0,5 sn pencerede en fazla 3 ses (tikirtilar haric). Seviyeler kisik (-15..-28 dB).
Sonra build_pkg.py anlatimla amix yapar (normalize=0).
"""
import argparse, json, os, subprocess, sys, wave
import numpy as np
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,os.path.join(H,'..','stil_canli'))
_arg=sys.argv; sys.argv=[sys.argv[0]]
import sfx as S   # LIB + SR
sys.argv=_arg
LIB=S.LIB; SR=S.SR
TEMEL={'pop':('softpop2',-19),'etiket':('softpop',-17),'kart':('softpop',-17),'ok':('softpop',-17),'bolum':('softpop',-17),'vurgu':('softpop2',-19),
 'carpi':('thump',-17),'cizgi':('thump',-20),'soru':('pop',-17),'fikir':('ding2',-24),'yazi':('softpop2',-19)}
ONCELIK={'impact':9,'coin':8,'chime':7,'aww':7,'ding':7,'thump':6,'crack':6,'pop':5,'softpop':5,'pin':4,'softpop2':4,'ding2':4,'rise1':3,'rise2':3,'whoosh':2,'whooshS':2,'click':1,'tick':0}
def olaylar(Z):
    E=[]  # (t, ses, dB, tikirti_mi)
    for s in Z['sahneler']:
        if s['t0']>0.05: E.append((s['t0'],'whoosh',-26,False))
    for e in Z['olaylar']:
        t=e['t'];tur=e['tur']
        if 'ses' in e and e['ses'] is None: continue
        ov=e.get('ses'); db=e.get('db')
        def ek(tt,ad,d,tk=False): E.append((tt,ov if (ov and not tk) else ad,db if (db is not None and not tk) else d,tk))
        if tur in TEMEL: ek(t,*TEMEL[tur])
        elif tur=='sayac':
            g=e.get('gecik',.1) if e.get('gecik') is not None else .1; su=e.get('sure') or 1.25; ek(t,'softpop',-17)
            for i,tt in enumerate(np.arange(t+g,t+g+su,.07)): E.append((float(tt),'tick',-24-6*i/max(1,su/.07),True))
            E.append((t+g+su,'coin',-17,False))
        elif tur=='cubuk':
            ek(t,'softpop',-17); gl=e.get('gecikmeler') or [i*.45 for i in range(e.get('n') or 2)]
            for i,d in enumerate(gl): E.append((t+.2+d,'rise2' if i else 'rise1',-22 if i else -23,False))
        elif tur=='bildirim': ek(t,'pin',-22); E.append((t+.12,'softpop',-17,False))
        elif tur=='baslik':
            ek(t-.1,'impact',-15)
            if e.get('altT') is not None or (e.get('metin','').count('|')>=1): E.append((e.get('altT') or t+1.5,'softpop2',-21,False))
            if e.get('metin','').count('|')>=2: E.append((e.get('soruT') or t+4.5,'ding',-20,False))
    for m in Z['maskotlar']: E.append((m['t0'],'chime' if m['who']=='bull' else 'aww',-18,False))
    for x in Z['ses']: E.append((x[0],x[1],x[2] if len(x)>2 else -19,x[1] in ('tick','click')))
    return sorted(E)
def temizle(E):
    out=[];atilan=[]
    for e in E:
        if e[3]: out.append(e); continue
        cak=[o for o in out if not o[3] and abs(o[0]-e[0])<.09]
        if cak:
            o=cak[0]
            if ONCELIK.get(e[1],3)>ONCELIK.get(o[1],3) or (ONCELIK.get(e[1],3)==ONCELIK.get(o[1],3) and e[2]>o[2]): out.remove(o);out.append(e);atilan.append(o)
            else: atilan.append(e)
            continue
        pen=[o for o in out if not o[3] and 0<=e[0]-o[0]<.5]
        if len(pen)>=3: atilan.append(e); continue
        out.append(e)
    return sorted(out),atilan
def yaz(E,dur,f):
    out=np.zeros(int(SR*dur)+SR)
    for t,ad,db,_ in E:
        if ad not in LIB: print('UYARI: ses yok',ad); continue
        x=LIB[ad]*10**(db/20); j=int(t*SR)
        if j>=len(out): continue
        out[j:j+len(x)]+=x[:len(out)-j]
    out=np.clip(out[:int(SR*dur)],-1,1); pcm=(np.stack([out,out],1)*32767).astype('<i2')
    with wave.open(f,'wb') as w: w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes(pcm.tobytes())
    return float(np.abs(out).max())
def main():
    ap=argparse.ArgumentParser(); ap.add_argument('--klasor',required=True); ap.add_argument('--cikti',default='efekt.wav'); ap.add_argument('--liste',action='store_true')
    a=ap.parse_args()
    r=subprocess.run(['node',os.path.join(a.klasor,'dump_timeline.js'),a.klasor],capture_output=True,text=True)
    if r.returncode: sys.exit(r.stderr[-1500:])
    Z=json.loads(r.stdout); E,at=temizle(olaylar(Z)); pk=yaz(E,Z['dur'],a.cikti)
    n=sum(1 for e in E if not e[3])
    print(f'efekt: {a.cikti}  {n} ses + {len(E)-n} tikirti, {len(at)} cakisma atildi, tepe {pk:.2f}')
    if a.liste:
        for e in E:
            if not e[3]: print(f'  {e[0]:7.2f}  {e[1]:9s} {e[2]:.0f} dB')
        for e in at: print(f'  (atildi) {e[0]:7.2f} {e[1]}')
if __name__=='__main__': main()
