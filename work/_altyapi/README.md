# Betik altyapısı (token tasarrufu, kalite aynı)

## ⭐ EN GÜNCEL: "SİNEMATİK REFERANS" TARZI (kullanıcı onayı 17.12.2026, video1_test30_v5: "güzel olmuş, kullanabiliriz")
Bu bölüm aşağıdaki renk/altyazı kurallarının önüne geçer. Örnek kod: `work/video1_test30_v5/sahne.js`.
- **Mekânlar koyu ve sinematik**, tek bir sıcak ışık kaynağıyla: yağmurlu gece durağı (ıslak zemin yansıması, yağmur çizgileri, su halkaları), yeşil banker lambalı çalışma masası, soğuk telefon ışıklı oda, spot ışıklı boş sahne, gün batımında sisli katmanlı tepeler. Karakterler geniş planda, mekân içinde daha küçük. Her videoda mekânlar yine konuya göre yenilenir.
- **Araya koyu arayüz maketleri** girer (gerçek marka adı yok): telefon bildirimleri, video ayrıntıları ekranı (başlığın üstü çizilir), banka uygulaması kartı. Renkler: arka plan #14181F/#1E242E, yazı krem #F3EBDD, vurgu sarı #F5C542, artı yeşil, eksi mercan.
- **Numaralı koyu kartlar**: sarı numara, sarı çizgi ikon, krem etiket; üstte ince sarı çizgi; sonra büyüteç + "?" kartı.
- **El yazısı not** (Caveat, krem, hafif gölge) harf harf yazılır.
- **Altyazı kutusuz düz beyaz** (Space Grotesk 38, koyu gölge): sahne verisinde `cap` fonksiyonu.
- Sıcaklık korunur: her koyu sahnede sıcak lamba/gün batımı ışığı; soluk gri sahne yok. Palet yine her videoda farklı (v5'te `safran`). Işık ve 3D kuralları aynen geçerli.

## ⚠️ GÜNCEL STİL KURALLARI (kullanıcı kararı 16.12.2026 — her yeni videoda uygula, önce bunu oku)
- **Her yeni video bir öncekinden farklı renk tonu (palet), farklı eşyalar, farklı mekânlar ve farklı karakter tasarımı** kullanır. Kullanılanlar: video2 canlı=kayisi, video2 v4=zeytin, video2 v5=kor, video1 v3=lavanta, video1 v4=kahve, abonelik testi=tarcin, video1 v5 (sinematik)=safran. Tekrar etme; yeni palet ekle ya da `PAL.yeni` ile türet.
- Ortam, eşyalar ve videonun genel rengi **sıcak ve renkli** olur, izleyiciye samimi gelir. **Soluk/gri/donuk renk yok.** Sahneler arasında duvar/zemin rengi de çeşitlenir (her şey aynı kahverengiye kaymasın).
- **Işıklandırma ve gölgelendirme her sahnede**, sadece akşam/gece değil: sabah/gündüz sahnesinde güneş ışığı ve pencere huzmesi; düz bir görüntüde tek bir kutu bile olsa yere yumuşak gölgesi düşer. Kod: `VIDEO({hacim:true})` + sahne başına `isik:{ortam, renk, lambalar:[{x,y,r,renk,guc}], isin:[[x1,y1,x2,y2,w,renk,op]]}`.
- **Işıklar baskın olmaz:** gece ortam ~0.25–0.42, lamba guc ~0.12–0.26; gündüz ortam ~0.06, güneş guc ~0.2. (video2 v5'teki 0.5–0.6 fazla bulundu.)
- **Arada bir 3D** (30 sn'de 2–3 kısa an): `VIDEO({uc:[{t:[t0,t1], tur, x, y, s}]})`, türler `tek_para, para_kulesi, kulce, kart, kumbara` (uc.js; gerekirse yeni tür ekle). 3D nesne yüzü ve kartları kapatmaz; aynı nesnenin 2D'si aynı anda çizilmez.
- **Referans:** `C:\Users\Harika\Desktop\cloud\arşiv referans\` içindeki videolar ("ana referans.mp4" = onaylı v5, "ana referans 1.mp4" = canlı mekân H). Her yeni videoda birkaç kare al, mantığını koru, birebir kopyalama.
- Video 1'in saf anlatım kaydı PC'de yok (yalnızca efektli mix.m4a'lar); tam video 1 için kullanıcıdan MP3 iste.
- Kendi seslendirmemiz gerekirse (test): Piper TTS `tr_TR-dfki-medium` (HuggingFace'ten indirilebilir), cümle cümle sentezle → cues zamanları kesin çıkar. Gerçek videolarda ses kullanıcının kaydıdır.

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
| `kullanilanlar.json` + `kullanilanlar.py` | Çeşitlilik kuralı kaydı: hangi videoda hangi palet/karakter/mekan kullanıldı. Yeni video öncesi eski sahne.js dosyalarını taramak yerine `python3 kullanilanlar.py` çalıştır (özet verir); video bitince `--ekle --ad <ad> --palet <palet> --karakter <ad1,ad2> --mekan <m1,m2>` ile kaydet. |
| `log_ozet.py` | render_log.txt'yi baştan sona okumak yerine yalnız HATA/UYARI/Traceback satırlarını ve son 3 satırı (bitti mi) çıkarır: `python3 log_ozet.py <ad>_cikti/render_<ad>_log.txt`. |

## Eşyalar (`props.js`) — 81 eşya, 119 biçim
Görsel katalog: `katalog.html` (build klasöründe açılır, `?p=<palet>` ile palet değişir).
- Arka plan: `duvar` (cizgi/nokta/cizgi_nokta/karo/tugla/dalga/duz), `zemin` (parke/tahta/karo/beton/cim/kum), `gokyuzu` (gunduz/gunbatimi/gece), `siluet`, `kaldirim`, `tepe`, `isik_zinciri`, `deniz`.
- Ev: `kanepe` (klasik/modern/kose, eski), `yatak`, `gardirop`, `tv`, `masa` (sehpa/yemek/yuvarlak/calisma), `sandalye` (ahsap/bistro/ofis/koltuk/tabure), `pencere` (gunduz/gece/kar/gunbatimi × sehir/gokdelen/deniz/agac), `bitki` (buyuk/kucuk/cicekli/asili/kaktus), `raf` (kitaplik/duvar), `kitap_yigini`, `lamba` (ayakli/sarkit/masa/abajur), `saat`, `tablo` (dag/aile/soyut/deniz), `ayna`, `takvim`, `kombi`, `radyator`, `hali`, `tezgah`, `buzdolabi`, `ocak`, `camasir_makinesi`, `caydanlik`, `menu`, `fincan` (cay/kahve/kupa), `dergi`, `kumanda`, `terlik`.
- Teknoloji/ofis: `telefon` (yatay/dik, catlak), `laptop`, `monitor`, `ofis_bolmesi`, `kahve_makinesi`, `su_sebili`.
- Para/finans: `kredi_karti`, `cuzdan`, `kumbara`, `hesap_makinesi`, `fatura`, `para`, `altin`, `kasa_kapagi`, `borsa_ekrani` (cik/dus), `atm`, `banka`, `kuyumcu`, `doviz_tabelasi`, `ev_maketi`, `anahtar`.
- Alışveriş: `market_rafi`, `kasa`, `alisveris_sepeti`, `poset`, `indirim_tabelasi`, `dukkan` (meyve/firin/kahve/kitap).
- Şehir: `apartman`, `camasir`, `durak`, `reklam_panosu`, `trafik_lambasi`, `fener`, `cop_kutusu`, `bank`, `cesme`, `cit`, `cicek_tarhi`, `seyyar`, `tabela`.
- Taşıt: `araba` (eski/yeni), `taksi`, `otobus`, `motosiklet` (kurye), `bisiklet`, `bebek_arabasi`.
- Doğa/sahil: `agac` (sonbahar/yaz/kis/palmiye/cam/zeytin), `iskele`, `tekne`, `marti`, `kus`, `bulut`, `yaprak`, `kar`.
- Canlı: `kedi`, `guvercin`, `insan` (telefon/canta/balon/sulama/tepsi/top).
Konum: aksi yazmadıkça (x,y) eşyanın yere bastığı alt-orta nokta. Üst-sol: pencere, tablo, takvim, kombi, radyator, dukkan, duvar, zemin, deniz, menu. Merkez: saat, hali, telefon, ayna, kredi_karti, cuzdan, anahtar. `tezgah` alt-sol.
Çeşitlilik kuralı: her yeni video konusuna özel en az 5-10 yeni eşya ya da biçim ekler; katalog güncellenir.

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
