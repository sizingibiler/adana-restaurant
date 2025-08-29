# Adana Ocakbaşı - Tüm Görselleri Optimize Et

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   Adana Ocakbaşı - Batch Optimizasyon" -ForegroundColor Yellow
Write-Host "========================================" -ForegroundColor Cyan

$origImages = Get-ChildItem -Path "assets\images\originals" -Include *.jpg,*.jpeg,*.png
$sizes = @(1920, 1280, 768, 480)

Write-Host "Toplam $($origImages.Count) görsel işlenecek..." -ForegroundColor Green
Write-Host ""

foreach ($img in $origImages) {
    $name = [System.IO.Path]::GetFileNameWithoutExtension($img.Name)
    Write-Host "İşleniyor: $($img.Name)" -ForegroundColor Yellow
    
    foreach ($size in $sizes) {
        # WebP versiyonu
        $outWebp = "assets\images\optimized\${name}_${size}w.webp"
        $webpCmd = "ffmpeg -y -i `"$($img.FullName)`" -vf `"scale=${size}:-2:flags=lanczos`" -c:v libwebp -quality 85 -preset photo `"$outWebp`" 2>nul"
        Invoke-Expression $webpCmd
        
        if (Test-Path $outWebp) {
            Write-Host "  ✓ ${size}w.webp" -ForegroundColor Green
        } else {
            Write-Host "  ❌ ${size}w.webp failed" -ForegroundColor Red
        }
        
        # JPG versiyonu
        $outJpg = "assets\images\optimized\${name}_${size}w.jpg"
        $jpgCmd = "ffmpeg -y -i `"$($img.FullName)`" -vf `"scale=${size}:-2:flags=lanczos`" -q:v 2 `"$outJpg`" 2>nul"
        Invoke-Expression $jpgCmd
        
        if (Test-Path $outJpg) {
            Write-Host "  ✓ ${size}w.jpg" -ForegroundColor DarkGreen
        } else {
            Write-Host "  ❌ ${size}w.jpg failed" -ForegroundColor Red
        }
    }
    Write-Host ""
}

# Video optimize et
Write-Host "Video optimize ediliyor..." -ForegroundColor Green
$video = Get-Item -Path "Adana_Kebab_Grilling_Video_Generation.mp4" -ErrorAction SilentlyContinue

if ($video) {
    Write-Host "  İşleniyor: $($video.Name)" -ForegroundColor Yellow
    $outVid = "assets\videos\optimized\hero_video.mp4"
    $vidCmd = "ffmpeg -y -i `"$($video.FullName)`" -vf `"scale=1920:-2:flags=lanczos`" -c:v libx264 -preset medium -crf 23 -an -movflags +faststart `"$outVid`" 2>nul"
    Invoke-Expression $vidCmd
    
    if (Test-Path $outVid) {
        Write-Host "  ✓ Video optimize edildi" -ForegroundColor Green
    }
} else {
    Write-Host "  Video bulunamadı" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  ✅ Batch Optimizasyon Tamamlandı!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan

# Sonuçları göster
$optimizedCount = (Get-ChildItem "assets\images\optimized" -ErrorAction SilentlyContinue).Count
Write-Host "Oluşturulan dosya sayısı: $optimizedCount" -ForegroundColor Yellow
