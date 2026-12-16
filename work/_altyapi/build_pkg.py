#!/usr/bin/env python3
"""Render paketi kurar: <ad>_pkg.zip (dosyalar kokte).
Kullanim:
  python3 build_pkg.py --ad video3 --sahne sahne_video3.js --cues cues_video3.js --B 0,74.5,151.2,...,612.4 \
      --ses anlatim.mp3 [--only 3,4] [--test] [--efekt-yok] [--fonts /yol/fonts] [--cikti /home/claude/paketler]
  python3 build_pkg.py --ad deneme --sahne ornekler/video2_canli.js --klasor   # sadece build/<ad>/ klasoru (qa/onizleme icin)
Yapar: cekirdek dosyalari (stil_canli: lib.js sE.js mascot.js fonts.css; _altyapi: page.html palettes.js props.js scene_runtime.js render_tam.js)
toplar, sahne.js + cues.js + config.json yazar, fontlari ve grain.png'yi koyar; --ses verilirse sfx_from_scene.py ile efekt izini uretip
anlatimla amix yapar (audio/mix.m4a). B en fazla 8 parca. Tam videoda render_tam.js outroyu (..\\..\\outro\\outro_baloncuk_sessiz_tam.mp4) otomatik ekler.
Teslim: zip'i device_commit_files ile C:\\Users\\Harika\\Desktop\\cloud\\ icine koy; kullaniciya "render.bat'a cift tikla" de.
"""
import argparse, json, os, shutil, subprocess, sys, zipfile
H=os.path.dirname(os.path.abspath(__file__)); STIL=os.path.join(H,'..','stil_canli')
CEKIRDEK_STIL=['lib.js','sE.js','mascot.js','fonts.css']
CEKIRDEK_ALT=['page.html','katalog.html','palettes.js','props.js','scene_runtime.js','dump_timeline.js','uc.js','maskot_gorsel.js']
FONT_ADAY=[os.environ.get('FO_FONTS',''),os.path.join(STIL,'fonts'),'/home/claude/fonts','/mnt/user-data/uploads/fonts']

def grain(yol):
    try:
        import numpy as np; from PIL import Image
        r=np.random.default_rng(3); a=(128+r.normal(0,40,(540,960))).clip(0,255).astype('uint8'); Image.fromarray(a).save(yol)
    except Exception as e: print('UYARI grain.png uretilemedi:',e)

def zaman(klasor):
    out=subprocess.run(['node',os.path.join(klasor,'dump_timeline.js'),klasor],capture_output=True,text=True)
    if out.returncode: sys.exit('Sahne verisi okunamadi:\n'+out.stderr[-2000:])
    return json.loads(out.stdout)

def ses_suresi(f):
    r=subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True)
    try: return float(r.stdout.strip())
    except: return None

def klasor_kur(a):
    k=os.path.join(a.build,a.ad); shutil.rmtree(k,ignore_errors=True); os.makedirs(k)
    for f in CEKIRDEK_STIL: shutil.copy(os.path.join(STIL,f),k)
    for f in CEKIRDEK_ALT: shutil.copy(os.path.join(H,f),k)
    shutil.copy(os.path.join(H,'render_tam.js'),os.path.join(k,'render.js'))
    shutil.copy(a.sahne,os.path.join(k,'sahne.js'))
    shutil.copytree(os.path.join(H,'..','_shared','maskot'),os.path.join(k,'maskot'))  # maskot pozlari (referans gorsellerden)
    if 'uc:' in open(a.sahne).read(): shutil.copytree(os.path.join(H,'lib'),os.path.join(k,'lib'))  # 3D ekler (Three.js)
    if a.cues: shutil.copy(a.cues,os.path.join(k,'cues.js'))
    else: open(os.path.join(k,'cues.js'),'w').write('// altyazi yok\n')
    json.dump({"name":"fo-render","version":"1.0.0","dependencies":{"playwright-core":"^1.49.0"}},open(os.path.join(k,'package.json'),'w'))
    fd=next((d for d in FONT_ADAY if d and os.path.isdir(d)),None)
    if fd:
        import re
        os.makedirs(os.path.join(k,'fonts'))
        for ff in sorted(set(re.findall(r'fonts/([^)\s]+\.woff2)',open(os.path.join(k,'fonts.css')).read()))):
            if os.path.exists(os.path.join(fd,ff)): shutil.copy(os.path.join(fd,ff),os.path.join(k,'fonts'))
            else: print('UYARI font yok:',ff)
    else: print('UYARI: fonts/ bulunamadi (FO_FONTS ile ver). Pakette font yoksa yazilar yedek fontla cizilir!')
    src=os.path.join(STIL,'grain.png')
    if os.path.exists(src): shutil.copy(src,k)
    else: grain(os.path.join(k,'grain.png'))
    return k

def main():
    ap=argparse.ArgumentParser()
    ap.add_argument('--ad',required=True); ap.add_argument('--sahne',required=True); ap.add_argument('--cues')
    ap.add_argument('--B',help='parca sinirlari, virgulle (en fazla 9 sayi = 8 parca). Bos: 0,dur')
    ap.add_argument('--ses',help='anlatim kaydi (mp3/m4a/wav)'); ap.add_argument('--efekt',help='hazir efekt izi (wav)')
    ap.add_argument('--efekt-yok',action='store_true'); ap.add_argument('--only',default='')
    ap.add_argument('--test',action='store_true',help='30 sn stil testi: outro eklenmez')
    ap.add_argument('--klasor',action='store_true',help='zip yapma, sadece build klasoru')
    ap.add_argument('--build',default=os.path.join(H,'build')); ap.add_argument('--cikti',default=os.path.join(H,'paketler'))
    a=ap.parse_args()
    k=klasor_kur(a); Z=zaman(k); dur=Z['dur']
    B=[float(x) for x in a.B.split(',')] if a.B else [0,dur]
    if len(B)-1>8: sys.exit('HATA: en fazla 8 parca (B en fazla 9 sayi).')
    if any(B[i]>=B[i+1] for i in range(len(B)-1)): sys.exit('HATA: B artan olmali.')
    if abs(B[-1]-dur)>.05: print(f'UYARI: B sonu {B[-1]} ama sahne dur {dur}.')
    stil=Z['id']; only=[int(x) for x in a.only.split(',') if x]
    json.dump({"name":a.ad,"stil":stil,"B":B,"only":only,"test":a.test,"outro":not a.test},open(os.path.join(k,'config.json'),'w'),ensure_ascii=False)
    print(f'klasor: {k}  stil={stil}  dur={dur}  parca={len(B)-1}  sahne={len(Z["sahneler"])}  olay={len(Z["olaylar"])}')
    if a.klasor: return
    if a.ses:
        sd=ses_suresi(a.ses)
        if sd and abs(sd-B[-1])>.5: print(f'UYARI: ses {sd:.2f} sn, video {B[-1]:.2f} sn. Goruntu sesin suresine uymali.')
        os.makedirs(os.path.join(k,'audio'),exist_ok=True)
        ef=a.efekt
        if not ef and not a.efekt_yok:
            ef=os.path.join(k,'audio','efekt.wav')
            subprocess.run([sys.executable,os.path.join(H,'sfx_from_scene.py'),'--klasor',k,'--cikti',ef],check=True)
        mix=os.path.join(k,'audio','mix.m4a')
        if ef:
            subprocess.run(['ffmpeg','-y','-loglevel','error','-i',a.ses,'-i',ef,'-filter_complex',
              '[0:a]aresample=44100,aformat=channel_layouts=stereo[a];[1:a]aresample=44100,aformat=channel_layouts=stereo[b];[a][b]amix=inputs=2:duration=first:normalize=0[m]',
              '-map','[m]','-c:a','aac','-b:a','192k',mix],check=True)
        else:
            subprocess.run(['ffmpeg','-y','-loglevel','error','-i',a.ses,'-ar','44100','-ac','2','-c:a','aac','-b:a','192k',mix],check=True)
        if ef and os.path.dirname(os.path.abspath(ef))==os.path.join(k,'audio'): os.remove(ef)
    else: print('Not: --ses yok, paket sessiz render edilir.')
    os.makedirs(a.cikti,exist_ok=True); z=os.path.join(a.cikti,a.ad+'_pkg.zip')
    with zipfile.ZipFile(z,'w',zipfile.ZIP_DEFLATED) as zf:
        for r,_,fs in os.walk(k):
            for f in fs:
                p=os.path.join(r,f); zf.write(p,os.path.relpath(p,k))
    print(f'PAKET: {z}  ({os.path.getsize(z)/1e6:.1f} MB)')
    print('Sonraki adim: device_commit_files ile C:\\Users\\Harika\\Desktop\\cloud\\'+a.ad+'_pkg.zip olarak koy -> "render.bat\'a cift tikla".')

if __name__=='__main__': main()
