@echo off

:: Adana Ocakbasi - Reliable Image & Video Optimization Script

cd /d "%~dp0"

echo ========================================
echo    ADANA OCAKBASI - BATCH OPTIMIZATION
echo ========================================
echo.

:: Ensure directories exist
if not exist "assets\images\optimized" mkdir "assets\images\optimized"
if not exist "assets\videos\optimized" mkdir "assets\videos\optimized"

setlocal enabledelayedexpansion

:: === Image Optimization ===
echo [1/2] Optimizing Images...

set sizes=1920 1280 768 480

for %%F in ("assets\images\originals\*.jpg" "assets\images\originals\*.jpeg" "assets\images\originals\*.png") do (
    echo   Processing: %%~nxF
    for %%s in (%sizes%) do (
        set "filename=%%~nF"
        set "output_webp=assets\images\optimized\!filename!_%%sw.webp"
        set "output_jpg=assets\images\optimized\!filename!_%%sw.jpg"
        
        REM Generate WebP
        ffmpeg -y -i "%%~fF" -vf "scale=%%s:-2:flags=lanczos" -c:v libwebp -quality 85 -preset photo "!output_webp!" >nul 2>&1
        if exist "!output_webp!" (
            echo     [+] Created !filename!_%%sw.webp
        ) else (
            echo     [!] FAILED to create !filename!_%%sw.webp
        )

        REM Generate JPG
        ffmpeg -y -i "%%~fF" -vf "scale=%%s:-2:flags=lanczos" -q:v 2 "!output_jpg!" >nul 2>&1
        if exist "!output_jpg!" (
            echo     [+] Created !filename!_%%sw.jpg
        ) else (
            echo     [!] FAILED to create !filename!_%%sw.jpg
        )
    )
    echo.
)

:: === Video Optimization ===
echo [2/2] Optimizing Video...

if exist "Adana_Kebab_Grilling_Video_Generation.mp4" (
    echo   Processing hero video...
    ffmpeg -y -i "Adana_Kebab_Grilling_Video_Generation.mp4" -vf "scale=1920:-2:flags=lanczos" -c:v libx264 -preset medium -crf 23 -an -movflags +faststart "assets\videos\optimized\hero_video.mp4" >nul 2>&1
    if exist "assets\videos\optimized\hero_video.mp4" (
        echo   [+] Video optimized successfully.
    ) else (
        echo   [!] FAILED to optimize video.
    )
) else (
    echo   Video file not found.
)

echo.
echo ========================================
echo    SUCCESS: Optimization Complete!
echo ========================================
echo.
pause

