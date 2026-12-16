# Finans Ontolojisi – video üretim kodları

Finans Ontolojisi YouTube kanalının animasyon ve render kodları.

- `work/_shared/` – Ortak motor, tek kopya: `art.js` (çizimler, boğa) ve `engine.js` (animasyon motoru). Yeni video bunları buradan alır.
- `work/<video>/` – Sadece o videoya özel dosyalar: sahneler, `render.js`, `config.json`, `page.html`/`overlay.html`. `render.bat`, pakette `art.js`/`engine.js` yoksa onları `work/_shared/` içinden kopyalar.
- `work/video2_tam/` – 2. videonun tam sürümü (sahneler `scenes_a..d.js` dosyalarında).
- `work/kisalar_*` – Dikey Shorts üretimi.
- `blender_v2/`, `render.bat` – Render başlatma betikleri.
- `cloud çalışma alanı/` – Ortam kurulum testi.

Videolar, sesler, görseller ve fontlar bu depoya dahil değil.
