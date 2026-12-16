@echo off
chcp 65001 >nul
title Finans Ontolojisi render
cd /d "%~dp0"
set "Z="
for /f "delims=" %%f in ('dir /b /o-d *_pkg.zip 2^>nul') do if not defined Z set "Z=%%f"
if not defined Z (
  echo Klasorde *_pkg.zip bulunamadi.
  pause
  exit /b
)
set "NAME=%Z:_pkg.zip=%"
set "LOG=%~dp0render_%NAME%_log.txt"
echo === Baslangic %date% %time% === > "%LOG%"
echo Video: %NAME%  ^(%Z%^)
if not exist work mkdir work
if exist "work\%NAME%" rmdir /s /q "work\%NAME%"
mkdir "work\%NAME%"
tar -xf "%Z%" -C "work\%NAME%" >> "%LOG%" 2>&1
rem Ortak motor: pakette art.js/engine.js yoksa work\_shared icinden al
for %%f in (art.js engine.js) do if not exist "work\%NAME%\%%f" if exist "work\_shared\%%f" copy /y "work\_shared\%%f" "work\%NAME%\" >nul
if exist "work\node\node.exe" set "PATH=%~dp0work\node;%PATH%"
where node >nul 2>&1
if errorlevel 1 (
  echo Node.js indiriliyor ^(bir kez^)...
  curl.exe -L -o work\node.zip https://nodejs.org/dist/v22.11.0/node-v22.11.0-win-x64.zip >> "%LOG%" 2>&1
  tar -xf work\node.zip -C work >> "%LOG%" 2>&1
  ren work\node-v22.11.0-win-x64 node
  set "PATH=%~dp0work\node;%PATH%"
)
where ffmpeg >nul 2>&1
if errorlevel 1 (
  echo HATA: ffmpeg bulunamadi. >> "%LOG%"
  echo ffmpeg kurulu degil.
  pause
  exit /b
)
if not exist "work\_shared\node_modules\playwright-core" (
  echo Playwright-core kuruluyor ^(bir kez^)...
  if not exist "work\_shared" mkdir "work\_shared"
  copy /y "work\%NAME%\package.json" "work\_shared\package.json" >nul
  pushd "work\_shared"
  call npm install --no-audit --no-fund >> "%LOG%" 2>&1
  popd
)
set "NODE_PATH=%~dp0work\_shared\node_modules"
set "FFMPEG=ffmpeg"
if "%WORKERS%"=="" set WORKERS=5
cd "work\%NAME%"
echo Render basliyor, pencereyi kapatma...
node render.js 2>&1 | powershell -NoProfile -Command "$input | Tee-Object -FilePath '%LOG%' -Append"
if not exist "%~dp0%NAME%_cikti" mkdir "%~dp0%NAME%_cikti"
copy /y out\parca_*.mp4 "%~dp0%NAME%_cikti\" >nul 2>&1
copy /y out\%NAME%_sessiz_tam.mp4 "%~dp0%NAME%_cikti\" >nul 2>&1
copy /y out\*.jpg "%~dp0%NAME%_cikti\" >nul 2>&1
copy /y out\*.png "%~dp0%NAME%_cikti\" >nul 2>&1
copy /y out\kisa_*.mp4 "%~dp0%NAME%_cikti\" >nul 2>&1
echo === Bitis %date% %time% === >> "%LOG%"
echo.
echo Bitti. Cikti klasoru: %~dp0%NAME%_cikti
pause
