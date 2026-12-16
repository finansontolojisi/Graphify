#!/usr/bin/env python3
"""Tam videonun transkriptinden (cues) ve sahne verisinden 10 dikey Shorts adayi cikarir; Claude sadece secer/duzeltir.
Kullanim:
  python3 shorts_from_config.py --cues cues.json --ad video3 [--klasor build/video3] [--atla 120-135,402-410] [--sayi 10] [--aday 20] -o kisalar_config.json
Kurallar (finans-ontolojisi-shorts-akisi): her klip 10-25 sn (baslangica 0,1 sn, sona 0,25 sn pay dahil), kendi basina anlasilan
kanca cumlesiyle baslar, videonun basindan sonuna yayilir; --atla ile ses-goruntu rakam farki olan / sorunlu yerler atlanir.
Cikti: kisalar config.json taslagi {name, src, shorts:[{n,ss,to,slug,hook,sub}]} + ekranda puanli aday listesi.
Puan: kanca (soru, guclu kelime, rakam, kisa-net cumle; 'Yani/Cunku/Bu/Hani...' ile baslama cezasi) + pencerenin cumle sonunda bitmesi
+ penceredeki gorsel olay/maskot sayisi.
"""
import argparse, json, os, re, subprocess, unicodedata
GUCLU=['neden','peki','aslında','sorun','gerçek','bakın','hiç','kimse','asıl','tek','bedel','korku','psikoloji','zengin','fakir','para','risk','zaman','sessiz','güvenlik','yeter','karar','kayıp','kaybet','fark','sır','hata','maaş','borç','birikim']
ZAYIF_BAS=['yani','ve','çünkü','bu ','o ','şu ','hani','dediğim','zaten','ayrıca','işte','evet','tamam','mesela','onlar','bunu','bunun','ama ']
DOLGU=['falan','vesaire','filan','şey ']
def yukle_cues(f):
    s=open(f,encoding='utf-8').read()
    if f.endswith('.js'): s=s[s.index('['):s.rindex(']')+1]
    return json.loads(s)
def cumleler(C):
    out=[]
    for a,b,t in C:
        if out and not re.search(r'[.!?…:]["”)]?$',out[-1][2]): out[-1]=[out[-1][0],b,out[-1][2]+' '+t]
        else: out.append([a,b,t])
    return out
def kanca(t):
    l=t.lower(); p=0.
    if t.rstrip().endswith('?'): p+=2
    p+=1.2*sum(1 for w in GUCLU if w in l)
    if re.search(r'\d|milyon|bin lira|yüzde',l): p+=1
    if 22<=len(t)<=75: p+=1
    elif len(t)>110: p-=1.5
    if any(l.startswith(w) for w in ZAYIF_BAS): p-=2.5
    if any(w in l for w in DOLGU): p-=1
    return p
def slug(t):
    t=unicodedata.normalize('NFKD',t.lower().replace('ı','i')).encode('ascii','ignore').decode()
    return '-'.join(re.findall(r'[a-z0-9]+',t)[:4])
def main():
    ap=argparse.ArgumentParser(); ap.add_argument('--cues',required=True); ap.add_argument('--ad',required=True); ap.add_argument('--klasor')
    ap.add_argument('--atla',default=''); ap.add_argument('--sayi',type=int,default=10); ap.add_argument('--aday',type=int,default=20)
    ap.add_argument('--min',type=float,default=10); ap.add_argument('--max',type=float,default=25); ap.add_argument('--src'); ap.add_argument('-o','--cikti',default='kisalar_config.json')
    a=ap.parse_args()
    S=cumleler(yukle_cues(a.cues)); dur=S[-1][1]
    atla=[tuple(map(float,x.split('-'))) for x in a.atla.split(',') if x]
    olay=[]
    if a.klasor:
        r=subprocess.run(['node',os.path.join(a.klasor,'dump_timeline.js'),a.klasor],capture_output=True,text=True)
        if not r.returncode:
            Z=json.loads(r.stdout); olay=[e['t'] for e in Z['olaylar']]+[m['t0'] for m in Z['maskotlar']]
    aday=[]
    for i,(s0,e0,t0) in enumerate(S):
        k=kanca(t0)
        if k<0.5: continue
        best=None
        for j in range(i,len(S)):
            ss,to=S[i][0]-.1,S[j][1]+.25
            if to-ss>a.max: break
            if j>i and S[j][0]-S[j-1][1]>2.5: break      # buyuk bosluk: kesik konu
            if to-ss<a.min: continue
            son=S[j][2].rstrip()
            p=k+(1 if son.endswith(('.','?','!')) else -1)+(0.6 if son.endswith('?') and j>i else 0)
            p+=min(2,.3*sum(1 for x in olay if ss<=x<=to)); p-=.6*sum(1 for x in S[i:j+1] if any(w in x[2].lower() for w in DOLGU))
            p+=.04*(to-ss)  # biraz daha dolu klip
            if best is None or p>best[0]: best=(p,ss,to,j)
        if not best: continue
        p,ss,to,j=best
        if any(not(to<x0 or ss>x1) for x0,x1 in atla): continue
        aday.append({'puan':round(p,2),'ss':round(max(0,ss),2),'to':round(to,2),'hook':t0,'sub':' '.join(x[2] for x in S[i:j+1])})
    aday.sort(key=lambda x:-x['puan'])
    # secim: once her onda-birlik dilimde en iyisi, sonra puan sirasi; cakisma yok (2 sn ara)
    sec=[]; ok=lambda c:all(c['to']+2<=x['ss'] or c['ss']>=x['to']+2 for x in sec)
    esik=sorted([c['puan'] for c in aday],reverse=True)[min(len(aday)-1,a.sayi*2)] if aday else 0
    for b in range(a.sayi):
        lo,hi=dur*b/a.sayi,dur*(b+1)/a.sayi
        c=next((c for c in aday if lo<=c['ss']<hi and ok(c) and c['puan']>=esik),None)
        if c: sec.append(c)
    for c in aday:
        if len(sec)>=a.sayi: break
        if ok(c) and c not in sec: sec.append(c)
    sec.sort(key=lambda x:x['ss'])
    cfg={'name':'kisalar_'+a.ad,'src':a.src or f'../../{a.ad}_cikti/{a.ad}_tam.mp4','shorts':[{'n':i+1,'ss':c['ss'],'to':c['to'],'slug':slug(c['hook']),'hook':c['hook'],'sub':c['sub']} for i,c in enumerate(sec)]}
    json.dump(cfg,open(a.cikti,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
    print(f'{len(sec)} Shorts secildi -> {a.cikti}')
    for s in cfg['shorts']: print(f"  {s['n']:2d}. {s['ss']:7.2f}-{s['to']:7.2f} ({s['to']-s['ss']:4.1f} sn)  {s['hook'][:70]}")
    print(f'Diger adaylar (puan sirasi, ilk {a.aday}):')
    for c in aday[:a.aday]:
        if c not in sec: print(f"     {c['puan']:5.2f}  {c['ss']:7.2f}-{c['to']:7.2f}  {c['hook'][:70]}")
if __name__=='__main__': main()
