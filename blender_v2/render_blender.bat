@echo off
chcp 65001 >nul
cd /d "C:\Users\Harika\Desktop\cloud\blender_v2"
echo Blender render basliyor %time% > render_log.txt
"C:\Program Files\Blender Foundation\Blender 5.3\blender.exe" -b video2_blender.blend -a >> render_log.txt 2>&1
echo Blender bitti, ses ekleniyor %time% >> render_log.txt
ffmpeg -y -framerate 30 -i frames\f_%%04d.jpg -i ses.m4a -map 0:v -map 1:a -c:v libx264 -crf 17 -preset veryfast -pix_fmt yuv420p -c:a aac -b:a 192k -shortest video2_test30_BLENDER_sesli.mp4 >> render_log.txt 2>&1
echo BITTI %time% >> render_log.txt
