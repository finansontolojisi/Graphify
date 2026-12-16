# Betik altyapısı (token tasarrufu, kalite aynı)

Tekrar eden mekanik işler betiklerde; yaratıcı iş (mekân/karakter tasarımı, kamera, ne zaman ne gösterileceği) Claude'da.
Çizim motoru ve onaylı stil `../stil_canli/` içinde durur (lib.js, sE.js, mascot.js, sfx.py, fonts.css) — buradaki dosyalar onları **değiştirmeden** kullanır.

## Dosyalar
| Dosya | Ne yapar |
|---|---|
| `palettes.js` | Sıcak paletler (`kayisi`, `nane` = eski videolar; `nar`, `safran`, `gul`, `zeytin`, `tarcin`, `lavanta` = yeni). `PAL.al(ad, ek)`, `PAL.yeni(taban, kayma)`. |
| `props.js` | Eşya kütüphanesi, `PR.ciz(ad, t, {x,y,s,p,durum,flip,rot,gir,cik,...})`. Değerler fonksiyon olabilir (`{sic:t=>...}`). Liste: `PR.adlar()`. |
| `scene_runtime.js` | Sahne verisi motoru: `VIDEO({...})` sahneleri `STYLES[id]` olarak lib.js'e bağlar; `ZAMAN()` zaman çizelgesini verir. |
| `page.html` | Sayfa (lib, sE, mascot, palettes, props, scene_runtime, cues.js, sahne.js). |
| `dump_timeline.js` | Tarayıcısız zaman çizelgesi (JSON) → python betikleri bunu okur. |
| `cues_from_srt.py` | transcribe.so SRT → `cues.js` (cümle böl/birleştir, uzunu ikiye böl, bozuk zaman damgası yay, düzeltme tablosu, ses-görüntü rakam farkı). |
| `sfx_from_scene.py` | Olaylardan efekt izi (`efekt.wav`), çakışma önleme, kısık seviyeler; hışırtı/kalem yok. |
| `qa_frames.js` | Render öncesi kare kontrolü (0,5 sn'de bir ölçüm): taşan/küçük yazı, altyazı çakışması, öğe çakışması, kesik maskot, boş alan. Sadece şüpheli karelerin ızgarası. |
| `build_pkg.py` | Paket: klasörü toplar, B (≤8 parça), efekt + anlatım amix → `audio/mix.m4a`, `<ad>_pkg.zip`. |
| `render_tam.js` | Paketteki `render.js`: parçalar → sessiz tam → ses → outro (tam videoda) → `<ad>_tam.mp4`, çıktıları `Desktop\cloud\<ad>_cikti\` içine kopyalar. |
| `shorts_from_config.py` | Transkript + sahneden 10 Shorts adayı → `kisalar_*` config taslağı (`{n,ss,to,slug,hook,sub}`). |
| `ornekler/` | `video2_canli.js` (Tarz H'nin veriyle yeniden kurulumu, elle yapılanla piksel farkı %1–4), `video1_yeni.js` (aynı parçalarla yeni palet/dizilim), test SRT/TSV ve düzeltme tablosu. |

## Eşyalar (`props.js`)
Arka plan: `duvar` (cizgi/nokta/cizgi_nokta/karo/tugla/dalga/duz), `zemin` (parke/tahta/karo/beton/cim/kum), `gokyuzu` (gunduz/gunbatimi/gece), `siluet`, `kaldirim`, `tepe`, `isik_zinciri`.
Mobilya: `kanepe` (eski), `masa` (sehpa/yemek/yuvarlak/calisma), `sandalye` (ahsap/bistro/ofis/koltuk), `pencere` (gunduz/gece/kar/gunbatimi × sehir/gokdelen/deniz/agac, perde), `bitki` (buyuk/kucuk/cicekli/asili/kaktus), `raf` (kitaplik/duvar), `lamba` (ayakli/sarkit/masa), `saat`, `tablo` (dag/aile/soyut/deniz), `takvim` (cizik), `kombi` (sic), `radyator`, `hali`, `tezgah`, `buzdolabi`, `menu`.
Küçük: `fincan` (cay/kahve/kupa, buğu), `telefon` (normal/catlak, yatay/dik), `laptop` (grafik cik/dus), `dergi`, `kumanda`, `terlik`, `para`, `altin`, `kasa_kapagi`.
Dış: `araba` (eski/yeni), `dukkan` (meyve/firin/kahve/kitap), `apartman` (isik, cicek, perde), `camasir`, `agac` (sonbahar/yaz/kis), `bank`, `fener`, `seyyar`, `tabela`, `kedi`, `guvercin`, `insan` (telefon/canta/balon/sulama/tepsi/top), `bulut`, `kus`, `yaprak`, `kar`.
Konum: aksi yazmadıkça (x,y) eşyanın yere bastığı alt-orta nokta. Üst-sol: pencere, tablo, takvim, kombi, radyator, dukkan, duvar, zemin, menu. Merkez: saat, hali, telefon. `tezgah` alt-sol.

## Sahne verisi (kısaca)
```js
VIDEO({id:'V3', palet:'nar', dur:612.4, cues:CUES_V,
 kisiler:{ece:{age:'young', top:'#..', jacket:'#..', hairStyle:'curly'}},
 sahneler:[{ad:'mutfak', t:[0,7.2],
   mekan:[['duvar',{desen:'karo'}], ['pencere',{x:1100,y:120,manzara:'kar'}], ...],   // kişilerin arkası
   kisiler:[{k:'ece', x:900, y:760, s:1.1, o:{sit:1, expr:[[0,'calm'],[3,'smile']], arm:'tea'}}],
   on:[['masa',{x:900,y:1000,tur:'yemek'}], ['fincan',{x:980,y:794}]],               // kişilerin önü
   olay:[[1.2,'etiket',[900,300],'Ece'], [2.4,'sayac',[560,300],['BİRİKİM · ÖRNEK',85000],{t1:5}], [4,'vurgu',[1340,540,110],'2011 model']],
   kamera:[[0,960,540,1.1],[2,800,560,1.3]], maskot:[{who:'bull',ex:'happy',t0:4,t1:5.3,x:1720,y:880,s:.6,from:'r'}],
   soguk:t=>..., ses:[[3.1,'crack',-21]], ozel:(t)=>'<svg parçası>' }]})
```
Olay türleri: `pop` (id'li eşyayı yaylı getirir), `etiket`, `vurgu`, `kart`, `sayac`, `cubuk`, `bildirim`, `carpi`, `cizgi`, `soru`, `fikir`, `yazi`, `ok`, `baslik` (`'Ana *vurgu*'`, alt, soru). `{t1}` ile çıkar, `{ekran:true/false}` kameraya bağlılığı değiştirir. Bölünmüş ekran: `bol:{parcalar:[{x0,w,t0,tr,baslik,sahne:{...}}]}`.

## Yeni video akışı
1. `python3 cues_from_srt.py kayit.srt -o cues.js --ad CUES_V --duzelt duzeltme.json` (Claude yalnızca açıkça yanlış duyulmuş kelimeleri tabloya yazar).
2. `sahne_<video>.js`: yeni palet + yeni mekân dizilimi + yeni karakter (çeşitlilik kuralı; `ornekler/` aynen kopyalanmaz).
3. `python3 build_pkg.py --ad <video> --sahne sahne_<video>.js --cues cues.js --klasor` → `node qa_frames.js build/<video>` → yalnız `qa/izgara.jpg` ve raporu incele; birkaç tek kare önizlemeyi kullanıcıya göster.
4. `python3 cues_from_srt.py ... --sahne build/<video>` ile ses-görüntü rakam farkını kontrol et; fark varsa kullanıcıya söyle (ekrana doğrusu yazılır).
5. `python3 build_pkg.py --ad <video> --sahne ... --cues ... --B 0,..,dur --ses anlatim.mp3` → zip'i `device_commit_files` ile `C:\Users\Harika\Desktop\cloud\` içine koy → "render.bat'a çift tıkla". Beğenilmeyen parça: `--only 3`.
6. Shorts: `python3 shorts_from_config.py --cues cues.json --ad <video> --klasor build/<video> --atla <sorunlu aralıklar>` → Claude 10 klibi seçer/düzeltir.

Bulut testleri için: `NODE_PATH=<playwright-core olan node_modules>`; Chromium yolu `EXEC` ile verilebilir. Fontlar depoda yok: `FO_FONTS=/yol/fonts` (fontsource woff2) ya da paket zip'indeki `fonts/`.
