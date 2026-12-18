#!/usr/bin/env python3
"""render_log.txt'yi baştan sona okumak yerine sadece sorunlu satırları çıkarır.
Kullanim: python3 log_ozet.py <render_..._log.txt> [--baglam 1]
Çıktı: HATA/UYARI/ERROR/WARN/Traceback içeren satırlar + (varsa) son 3 satır (bitti mi kontrolü).
"""
import argparse, re, sys

DESEN = re.compile(r'hata|uyar|error|warn|traceback|exception|fail|basarisiz|başarısız', re.I)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('log')
    ap.add_argument('--baglam', type=int, default=0, help='eslesen satirin oncesinde/sonrasinda kac satir da gosterilsin')
    a = ap.parse_args()
    try:
        satirlar = open(a.log, encoding='utf-8', errors='replace').read().splitlines()
    except FileNotFoundError:
        print(f"log bulunamadi: {a.log}"); sys.exit(1)
    goster = set()
    for i, s in enumerate(satirlar):
        if DESEN.search(s):
            for j in range(max(0, i - a.baglam), min(len(satirlar), i + a.baglam + 1)):
                goster.add(j)
    if not goster:
        print(f"[{len(satirlar)} satır tarandı] Sorunlu satır bulunamadı.")
    else:
        print(f"[{len(satirlar)} satır tarandı, {len(goster)} şüpheli satır]")
        for i in sorted(goster):
            print(f"  {i+1}: {satirlar[i]}")
    print("--- son 3 satır (bitti mi) ---")
    for s in satirlar[-3:]:
        print(" ", s)

if __name__ == '__main__':
    main()
