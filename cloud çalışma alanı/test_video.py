"""10 saniyelik 1080p60 test videosu üretir; önce GPU (NVENC), sonra CPU ile karşılaştırır."""
import shutil, subprocess, sys, time, os

klasor = os.path.dirname(os.path.abspath(__file__))
ffmpeg = shutil.which("ffmpeg")
if not ffmpeg:
    print("HATA: ffmpeg bulunamadı. Bilgisayarı yeniden başlatıp tekrar dene.")
    sys.exit(1)

kaynak = ["-f", "lavfi", "-i", "testsrc2=size=1920x1080:rate=60:duration=10",
          "-f", "lavfi", "-i", "sine=frequency=440:duration=10"]

def dene(ad, kodlayici, dosya):
    cikti = os.path.join(klasor, dosya)
    komut = [ffmpeg, "-y", "-hide_banner", "-loglevel", "error", *kaynak,
             *kodlayici, "-pix_fmt", "yuv420p", "-c:a", "aac", "-shortest", cikti]
    t = time.time()
    r = subprocess.run(komut, capture_output=True, text=True)
    sure = time.time() - t
    if r.returncode == 0:
        print(f"[OK] {ad}: {sure:.1f} sn -> {dosya}")
        return sure
    print(f"[HATA] {ad}: {r.stderr.strip()[:300]}")
    return None

print("Test videosu üretiliyor (10 sn, 1920x1080, 60fps)...\n")
gpu = dene("Ekran karti (h264_nvenc)", ["-c:v", "h264_nvenc", "-preset", "p5", "-cq", "20"], "test_gpu.mp4")
cpu = dene("Islemci (libx264)", ["-c:v", "libx264", "-preset", "medium", "-crf", "20"], "test_cpu.mp4")
print()
if gpu and cpu:
    print(f"Ekran kartı işlemciden {cpu/gpu:.1f} kat hızlı.")
elif cpu and not gpu:
    print("Ekran kartı kodlaması çalışmadı. NVIDIA sürücüsünü güncelleyip tekrar dene.")
