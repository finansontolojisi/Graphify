@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo === Kurulum kontrolu ===
where ffmpeg >nul 2>nul || (echo ffmpeg kuruluyor... & winget install -e --id Gyan.FFmpeg --accept-source-agreements --accept-package-agreements)
where python >nul 2>nul || (echo Python kuruluyor... & winget install -e --id Python.Python.3.12 --accept-source-agreements --accept-package-agreements)
where ffmpeg >nul 2>nul || (echo. & echo ffmpeg yeni kuruldu. Bu pencereyi kapatip dosyayi tekrar calistir. & pause & exit /b)
where python >nul 2>nul || (echo. & echo Python yeni kuruldu. Bu pencereyi kapatip dosyayi tekrar calistir. & pause & exit /b)
echo.
ffmpeg -hide_banner -encoders 2>nul | findstr /i "h264_nvenc" >nul && echo [OK] h264_nvenc mevcut || echo [UYARI] h264_nvenc bulunamadi
echo.
python "%~dp0test_video.py"
echo.
pause
