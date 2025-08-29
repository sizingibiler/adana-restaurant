@echo off
echo ========================================
echo    Adana Ocakbasi - Image Optimization
echo ========================================
echo.

cd /d "%~dp0"

echo [1] Creating optimized versions...
echo.

REM Create a few key images manually to test
echo Processing key images...

REM Hero image
ffmpeg -y -i "assets\images\originals\Ana Sayfa Hero Görseli.jpeg" -vf "scale=1920:-2:flags=lanczos" -q:v 2 "assets\images\optimized\hero_1920w.jpg" >nul 2>&1
ffmpeg -y -i "assets\images\originals\Ana Sayfa Hero Görseli.jpeg" -vf "scale=1280:-2:flags=lanczos" -q:v 2 "assets\images\optimized\hero_1280w.jpg" >nul 2>&1
ffmpeg -y -i "assets\images\originals\Ana Sayfa Hero Görseli.jpeg" -vf "scale=768:-2:flags=lanczos" -q:v 2 "assets\images\optimized\hero_768w.jpg" >nul 2>&1

REM About image
ffmpeg -y -i "assets\images\originals\Hakkımızda Sayfası İçin Mekan Atmosferi Görseli.jpeg" -vf "scale=1280:-2:flags=lanczos" -q:v 2 "assets\images\optimized\about_1280w.jpg" >nul 2>&1
ffmpeg -y -i "assets\images\originals\Hakkımızda Sayfası İçin Mekan Atmosferi Görseli.jpeg" -vf "scale=768:-2:flags=lanczos" -q:v 2 "assets\images\optimized\about_768w.jpg" >nul 2>&1

REM Menu background
ffmpeg -y -i "assets\images\originals\Menü Arka Planı İçin Soyut Doku Görseli.jpeg" -vf "scale=1920:-2:flags=lanczos" -q:v 2 "assets\images\optimized\menu_bg_1920w.jpg" >nul 2>&1

REM Food images - first 20
for /l %%i in (1,1,20) do (
    if exist "assets\images\originals\%%i.jpg" (
        echo   Processing %%i.jpg
        ffmpeg -y -i "assets\images\originals\%%i.jpg" -vf "scale=768:-2:flags=lanczos" -q:v 2 "assets\images\optimized\%%i_768w.jpg" >nul 2>&1
        ffmpeg -y -i "assets\images\originals\%%i.jpg" -vf "scale=480:-2:flags=lanczos" -q:v 2 "assets\images\optimized\%%i_480w.jpg" >nul 2>&1
    )
)

echo.
echo [2] Processing video...
if exist "Adana_Kebab_Grilling_Video_Generation.mp4" (
    echo   Processing hero video...
    ffmpeg -y -i "Adana_Kebab_Grilling_Video_Generation.mp4" -vf "scale=1920:-2:flags=lanczos" -c:v libx264 -preset medium -crf 23 -an -movflags +faststart "assets\videos\optimized\hero_video.mp4" >nul 2>&1
    echo   ✓ Video optimized
)

echo.
echo ========================================
echo   ✅ Optimization Complete!
echo ========================================

dir "assets\images\optimized" /b | find /c /v "" > temp_count.txt
set /p filecount=<temp_count.txt
del temp_count.txt

echo Created files: %filecount%
echo.
pause
