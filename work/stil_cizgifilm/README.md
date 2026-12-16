> İPTAL (16.12.2026): kullanıcı bu tarzı istemedi; arşiv olarak duruyor.

# Çizgi film stili (maskot tarzı) — 16.12.2026

Kullanıcı kararı: videolar boğa/ayı maskotlarının 3B peluş çizgi film tarzına uygun yapılır.
- `cf.js` motor: Three.js yumuşak 3B mekanlar (RoundedBox, ACES, gölge, oda ortam ışığı), maskot pozları 3B sahnede düzlem olarak (`aktor`), sahne geçişi, HTML çıkartma kartları/altyazı (`OVL`), bölünmüş ekran (`bol`).
- `esyalar.js` 3B eşya kiti: oda, pencere (gunduz/kar/gece, kar yağışı), masa, kitaplık, bitki, lamba, çerçeve, halı, kanepe, para, külçe, para kulesi, kasa, araba (eski), ev cephesi, ağaç, sokak lambası, kombi (canlı derece), radyatör, tabela, poster, nefes buharı.
- Maskot pozları: `../_shared/maskot/*.webp` (+index.json), referans sayfalarından kesildi. Pakete `maskot/` olarak kopyalanır.
- Maskot alt kenarı (tişört kesiği) her zaman bir eşyanın (masa, tezgâh, araba, battaniye, kürsü) arkasında kalır.
- `sahne.js` = video 2 ilk 30 sn testi. `sfx_test.py` efekt izi (stil_canli/sfx.py kütüphanesi).
- Paket: page.html cf.js esyalar.js sahne.js cues.js lib/ fonts/ maskot/ + render.js (_altyapi/render_tam.js, mime'a webp/json eklenmiş) + config.json + audio/mix.m4a.
