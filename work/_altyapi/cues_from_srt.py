#!/usr/bin/env python3
"""transcribe.so SRT'sinden altyazi CUES dizisi uretir.
Kullanim:
  python3 cues_from_srt.py kayit.srt -o cues.js [--duzelt duzeltme.json] [--ad CUES_V] [--kaydir 0] [--max 78] [--sahne build/<ad>]
- SRT blogunu cumlelere boler (zaman karakter oraniyla), noktasiz biten bloklari sonrakiyle birlestirir,
  cok uzun cumleleri virgul/baglacta ikiye boler (altyazi tek satir, kesilmesin diye), rakam-birim ayrilmaz.
- Bozuk zaman damgalarini (saniyede 22+ karakter) yakalar ve komsu normal cumleler arasina yeniden yayar; raporda yazar.
- duzeltme.json: {"yanlis": "dogru", ...} sadece acikca yanlis duyulmus kelimeler (Claude doldurur). Anlam/soylenis degismez.
- --sahne verilirse: ekrandaki rakamlar (olay metinleri) ile o sahnenin anlatimindaki rakamlari karsilastirir, farklari listeler.
Cikti: cues.js (window.<ad>=[[bas,son,"metin"],..]) + ayni adla .json + ekrana rapor.
"""
import argparse, json, re, subprocess, sys, os
SON=re.compile(r'(?<=[.!?…])\s+(?=\S)')
def ts(s):
    h,m,r=s.strip().split(':'); sec,ms=r.replace('.',',').split(','); return int(h)*3600+int(m)*60+int(sec)+int(ms)/1000
def oku(f):
    bl=re.split(r'\n\s*\n',open(f,encoding='utf-8-sig').read().strip()); out=[]
    for b in bl:
        L=[x for x in b.strip().split('\n') if x.strip()]
        i=next((k for k,x in enumerate(L) if '-->' in x),None)
        if i is None: continue
        a,b2=L[i].split('-->'); txt=' '.join(x.strip() for x in L[i+1:]).strip()
        if txt: out.append([ts(a),ts(b2),re.sub(r'\s+',' ',txt)])
    return out
def duzelt(txt,tab):
    for y,d in tab.items():
        txt=re.sub(r'(?<!\w)'+re.escape(y)+r'(?!\w)',d,txt)
    return txt
def paylas(a,b,parcalar):
    n=sum(len(p) for p in parcalar) or 1; t=a; out=[]
    for p in parcalar:
        e=t+(b-a)*len(p)/n; out.append([round(t,3),round(e,3),p]); t=e
    return out
BIRIM=r'(bin|milyon|milyar|lira|TL|₺|yüz|yıl|ay|gün|sn|saniye|dakika|%)'
def bol_uzun(c,mx):
    a,b,t=c
    if len(t)<=mx: return [c]
    orta=len(t)/2; aday=[]
    for m in re.finditer(r'[,;:]\s+|\s+(ama|fakat|ve|veya|yani|çünkü|ki|ise|hani)\s+',t):
        k=m.start() if m.group(0).strip()[0] not in ',;:' else m.end()
        sol,sag=t[:k].strip(),t[k:].strip()
        if len(sol)<15 or len(sag)<15: continue
        if re.search(r'\d$',sol) and re.match(BIRIM,sag): continue
        aday.append((abs(k-orta)+(0 if m.group(0).strip()[:1] in ',;:' else 6),k))
    if not aday:  # bosluktan bol
        for m in re.finditer(r'\s+',t):
            k=m.start(); sol,sag=t[:k],t[k+1:]
            if re.search(r'\d$',sol) and re.match(BIRIM,sag): continue
            aday.append((abs(k-orta),k))
    if not aday: return [c]
    k=min(aday)[1]; sol,sag=t[:k].strip(),t[k:].strip()
    out=[]
    for p in paylas(a,b,[sol,sag]): out+=bol_uzun(p,mx)
    return out
def isle(raw,tab,mx,kay):
    # 1) duzelt + cumlelere bol
    cs=[]
    for a,b,t in raw:
        t=duzelt(t,tab); ps=[p.strip() for p in SON.split(t) if p.strip()]
        cs+=paylas(a,b,ps)
    # 2) noktasiz bitenleri birlestir
    m=[]
    for c in cs:
        if m and not re.search(r'[.!?…:]["”)]?$',m[-1][2]) and c[0]-m[-1][1]<.8 and len(m[-1][2])+len(c[2])<mx*2.2:
            m[-1]=[m[-1][0],c[1],m[-1][2]+' '+c[2]]
        else: m.append(c)
    # 3) bozuk zamanlari yay
    rap=[]; i=0
    while i<len(m):
        cps=lambda c:len(c[2])/max(.05,c[1]-c[0])
        bozuk=lambda c:cps(c)>30 or (c[1]-c[0]<.35 and len(c[2])>8)
        if bozuk(m[i]):
            j=i
            while j<len(m) and bozuk(m[j]): j+=1
            gerek=sum(len(c[2]) for c in m[i:j])/15
            son=m[j][0] if j<len(m) else m[j-1][1]+gerek; son=max(son,m[j-1][1])
            bas=max(m[i-1][1] if i>0 else 0,min(m[i][0],son-gerek))
            yeni=paylas(bas,son,[c[2] for c in m[i:j]])
            if (m[i][0]-bas)>.3 or (son-m[j-1][1])>.3 or (son-bas)<gerek*.6: rap.append(f'zaman damgasi bozuk ({m[i][0]:.2f}-{m[j-1][1]:.2f} sn, {j-i} cumle) -> {bas:.2f}-{son:.2f} arasina yayildi; sesle kontrol et')
            m[i:j]=yeni; i=j
        else: i+=1
    # 4) uzunlari bol
    out=[]
    for c in m: out+=bol_uzun(c,mx)
    out=[[round(a+kay,2),round(b+kay,2),t] for a,b,t in out]
    for k in range(len(out)-1):  # cakisma yok, kisa bosluklar kapanir
        if out[k][1]>out[k+1][0]: out[k][1]=out[k+1][0]
        elif out[k+1][0]-out[k][1]<.45: out[k][1]=round(out[k+1][0]-.04,2)  # kisa boslukta altyazi titremesin
    return out,rap
# ---- rakam karsilastirma ----
SAY={'sıfır':0,'bir':1,'iki':2,'üç':3,'dört':4,'beş':5,'altı':6,'yedi':7,'sekiz':8,'dokuz':9,'on':10,'yirmi':20,'otuz':30,'kırk':40,'elli':50,'altmış':60,'yetmiş':70,'seksen':80,'doksan':90}
CARP={'yüz':100,'bin':1000,'milyon':10**6,'milyar':10**9}
def sayilar(txt):
    t=txt.lower().replace('’',"'"); bul=set(); tok=re.findall(r"\d[\d.,]*\d|\d|[a-zçğıöşü]+",t)
    def dig(x):
        x2=x.replace('.','').replace(',','.') if re.search(r'\d\.\d{3}',x) else x.replace(',','.')
        try: return float(x2)
        except: return None
    i=0
    while i<len(tok):
        x=tok[i]; isnum=lambda y:(y[0].isdigit() and dig(y) is not None) or y in SAY
        if isnum(x) or (x in ('yüz','bin') ):
            tot=0;cur=0;j=i;n=0
            while j<len(tok) and (isnum(tok[j]) or tok[j] in CARP):
                y=tok[j]
                if y[0].isdigit(): cur+=dig(y)
                elif y in SAY: cur+=SAY[y]
                elif y=='yüz': cur=(cur or 1)*100
                else: tot+=(cur or 1)*CARP[y]; cur=0
                j+=1;n+=1
            if not (n==1 and x=='bir'): bul.add(round(tot+cur,2))
            i=j
        else: i+=1
    return bul
def karsilastir(klasor,cues):
    r=subprocess.run(['node',os.path.join(klasor,'dump_timeline.js'),klasor],capture_output=True,text=True)
    if r.returncode: return ['(sahne okunamadi: '+r.stderr[-300:]+')']
    Z=json.loads(r.stdout); fark=[]; bilgi=[]
    for e in Z['olaylar']:
        ekran=sayilar(e['metin'])
        if not ekran: continue
        S=Z['sahneler'][e['sahne']]
        ses=set().union(*[sayilar(c[2]) for c in cues if c[1]>=S['t0']-1 and c[0]<=S['t1']+1] or [set()])
        yok=[v for v in ekran if v not in ses and v>9]
        if not yok: continue
        yakin=sorted({s for v in yok for s in ses if s>9 and .3<v/s<3.3})
        if yakin: fark.append(f"{e['t']:.2f} sn {e['tur']}: ekranda {sorted(yok)}, anlatimda {yakin} -> '{e['metin'][:60]}'")
        else: bilgi.append(f"{e['t']:.2f} sn: {sorted(yok)}")
    return fark,bilgi
def main():
    ap=argparse.ArgumentParser(); ap.add_argument('srt'); ap.add_argument('-o','--cikti',default='cues.js')
    ap.add_argument('--duzelt'); ap.add_argument('--ad',default='CUES_V'); ap.add_argument('--kaydir',type=float,default=0)
    ap.add_argument('--max',type=int,default=78); ap.add_argument('--sahne')
    a=ap.parse_args(); tab=json.load(open(a.duzelt,encoding='utf-8')) if a.duzelt else {}
    cues,rap=isle(oku(a.srt),tab,a.max,a.kaydir)
    open(a.cikti,'w',encoding='utf-8').write(f'// {os.path.basename(a.srt)} -> cues_from_srt.py\nwindow.{a.ad}='+json.dumps(cues,ensure_ascii=False).replace('],[','],\n[')+';\n')
    json.dump(cues,open(os.path.splitext(a.cikti)[0]+'.json','w',encoding='utf-8'),ensure_ascii=False)
    print(f'{len(cues)} altyazi -> {a.cikti}  (en uzun {max(len(c[2]) for c in cues)} karakter, sure {cues[-1][1]:.2f} sn)')
    if rap: print(f'UYARI: {len(rap)} yerde zaman damgasi sikisik/bozuk (metin suresine sigmiyor), komsu cumleler arasina yayildi; sesle kontrol et:')
    for r in rap[:8]: print('  ',r)
    if len(rap)>8: print(f'   ... +{len(rap)-8} yer daha')
    if a.sahne:
        f,b=karsilastir(a.sahne,cues); print('SES-GORUNTU RAKAM FARKI (kullaniciya bildir):' if f else 'Ses-goruntu rakam farki yok.'); [print('  ',x) for x in f]
        if b: print('Bilgi - sadece ekranda olan rakamlar (anlatimda benzer rakam yok, fark sayilmaz):',' ; '.join(b))
if __name__=='__main__': main()
