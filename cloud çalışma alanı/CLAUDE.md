# Video üretim çalışma alanı

Bu klasör video üretimi için. Kullanıcıyla Türkçe konuş.

## Bilgisayar
- Windows, AMD Ryzen 5 3600 (6 çekirdek / 12 iş parçacığı), NVIDIA RTX 3070
- ffmpeg ve Python winget ile kuruldu (Gyan.FFmpeg, Python 3.12)

## Kurallar
- Video kodlamada her zaman ekran kartını kullan: `-c:v h264_nvenc -preset p5 -cq 20`
  (HEVC gerekirse `hevc_nvenc`). h264_nvenc çalışmazsa nedenini söyle, sonra `libx264` ile devam et.
- Kare üretimi ağırsa işi çekirdeklere böl (multiprocessing, 10-12 işçi).
- Klasör düzeni: `projeler/<video-adi>/` içinde `kaynak/`, `kareler/`, `cikti/`.
- Ara dosyaları (kareler vb.) iş bitince sor, sonra sil.
- Bitmiş videoyu `cikti/` içine kaydet ve süresini, çözünürlüğünü, boyutunu raporla.

## İlk adım
`kurulum_test.bat` dosyası ortamı kontrol eder ve test videosu üretir.
