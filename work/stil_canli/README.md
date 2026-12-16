# Onaylı stil: "canlı gerçek mekanlar" (16.12.2026)

Bundan sonraki tüm videolar bu mantıkla yapılır. Her videoda ortam, karakter ve renk tonu değişir; motor, kamera, maskotlar ve efekt kodu buradan yeniden kullanılır.

## Dosyalar
- `lib.js` – zaman motoru: sahne listesi (SC), çapraz geçiş, kamera ölçeği, altyazı (CUES), `render(t)`. Bir tarz `STYLES.X = {scenes, SC, dur, cues, cap, overlay}` ile tanımlanır.
- `sE.js` – ortak yardımcılar ve karakter: `kemal(t, {age:'young'|'mid'|'old', hairStyle, hair, top, jacket, collar, pattern, scarf, skin, glasses, sit, walk, arm, expr, hat, breath, shiver, bag})`, kedi `cat()`, kağıt not `note()`, izometrik çizici `Iso()`. `window.E_PARTS` ile dışa açılır.
- `sH.js` – Tarz H (onaylanan ilk test, video 2 sesi): mahalle sokağı, oturma odası, park, kasa; kamera `cam()` (kenar sınırlı pan/zoom), vurgu `focus()`.
- `sI.js` – Tarz I (video 1 sesi, yeni mekanlar): ofis, balkon, gece mutfak, plaza, kafe; Halil ve Murat yeni tasarım.
- `mascot.js` – Boğa (iyi/doğru durum) ve dişi ayı (yanlış karar/üzücü durum). `MASCOT.mascot(t, {who, ex, hL, hR, fx, t0, t1, x, y, s, from})`. Varsayılan: konuşma balonu yok, 30 sn'de en fazla 1-2 kez.
- `sfx.py` – efekt sesleri kodla sentezlenir (pop, tık, para, kadran, çatlama, vuuş, vuruş, ding, boğa marimba, ayı "aww"). Hışırtı/kalem sesi kullanılmaz. `python3 sfx.py I` → `audio/efekt_I.wav`; sonra anlatımla `amix` ile `audio/mix_I.m4a`.
- `render.js` – kullanıcının PC'sinde render: config.json'daki her tarzı 150 karelik parçalar halinde 5 işçiyle çizer, birleştirir, `audio/mix_<id>.m4a` ile sesli `out/kisa_<file>.mp4` üretir.
- `page.html`, `fonts.css` – sayfa ve SVG filtre/desen tanımları. Fontlar (fontsource woff2) depoda yok, paketle birlikte gelir.
- `sA–sD, sF, sG, sT2` – önceki denemeler (kağıt kolaj, izometrik, sinematik, maket, sade, karakter yaş testi). Referans için duruyor.
- `shot.py`, `grid.py` – bulutta tek kare önizleme ve ızgara.
- `config_video2_canli.json`, `config_video1_yeni.json` – iki onaylı testin ayarları (pakette `config.json` olarak kullanılır).

## Kurallar
- Mekanlar gerçek yer gibi dolu, renkler sıcak ve canlı, karakterler yakışıklı (genç: sakalsız, orta yaş: hafif sakal, yaşlı: sakal).
- Yeni öğeler aynı anda patlamaz; kamera izleyicinin gözünü sırayla götürür.
- Her tam videonun sonuna `Desktop\cloud\outro\outro_baloncuk_sessiz_tam.mp4` eklenir (30 sn testlerine eklenmez).
- Paketi göndermeden önce `shot.py` ile kareleri kontrol et.
