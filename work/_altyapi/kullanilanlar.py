#!/usr/bin/env python3
"""Çeşitlilik kuralı için küçük kayıt dosyası (kullanilanlar.json).
Amaç: yeni video öncesi "hangi palet/karakter/mekan daha önce kullanıldı" sorusunu
eski sahne.js dosyalarını taramadan, tek küçük JSON'u okuyarak cevaplamak.

Kullanim:
  python3 kullanilanlar.py                      # özet: kullanılmış paletler, son 5 video
  python3 kullanilanlar.py --ekle --ad video3 --palet nar --karakter Aylin --mekan kafe,park
"""
import argparse, json, os

F = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'kullanilanlar.json')

def yukle():
    with open(F, encoding='utf-8') as f:
        return json.load(f)

def kaydet(d):
    with open(F, 'w', encoding='utf-8') as f:
        json.dump(d, f, ensure_ascii=False, indent=2)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--ekle', action='store_true')
    ap.add_argument('--ad')
    ap.add_argument('--palet')
    ap.add_argument('--karakter', default='')
    ap.add_argument('--mekan', default='')
    a = ap.parse_args()
    d = yukle()
    if a.ekle:
        if not (a.ad and a.palet):
            raise SystemExit('--ekle icin --ad ve --palet gerekli')
        d['videolar'].append({
            'ad': a.ad, 'palet': a.palet,
            'karakter': [k for k in a.karakter.split(',') if k],
            'mekan': [m for m in a.mekan.split(',') if m],
        })
        kaydet(d)
        print(f"eklendi: {a.ad} (palet={a.palet})")
        return
    vs = d['videolar']
    paletler = [v['palet'] for v in vs]
    print(f"{len(vs)} video kayıtlı. Kullanılmış paletler: {', '.join(paletler)}")
    print("Son 5 video:")
    for v in vs[-5:]:
        print(f"  {v['ad']:22s} palet={v['palet']:10s} karakter={v.get('karakter') or '-'} mekan={v.get('mekan') or '-'}")

if __name__ == '__main__':
    main()
