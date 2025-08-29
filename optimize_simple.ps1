# Adana Ocakbaşı - Basit Görsel Optimizasyon

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   Adana Ocakbaşı - Görsel Optimizasyon" -ForegroundColor Yellow
Write-Host "========================================" -ForegroundColor Cyan

# Klasörleri oluştur
New-Item -ItemType Directory -Force -Path "assets\images\optimized" | Out-Null
New-Item -ItemType Directory -Force -Path "assets\videos\optimized" | Out-Null
New-Item -ItemType Directory -Force -Path "assets\images\originals" | Out-Null

# Mevcut görselleri originals'a taşı
Write-Host ""
Write-Host "[1/3] Görseller hazırlanıyor..." -ForegroundColor Green

$images = Get-ChildItem -Path . -Include *.jpg,*.jpeg,*.png | Where-Object { 
    $_.DirectoryName -eq (Get-Location).Path 
}

foreach ($img in $images) {
    $dest = "assets\images\originals\$($img.Name)"
    if (-not (Test-Path $dest)) {
        Copy-Item $img.FullName -Destination $dest -Force
        Write-Host "  ✓ $($img.Name) kopyalandı" -ForegroundColor DarkGray
    }
}

# Görselleri optimize et
Write-Host ""
Write-Host "[2/3] Görseller optimize ediliyor..." -ForegroundColor Green

$origImages = Get-ChildItem -Path "assets\images\originals" -Include *.jpg,*.jpeg,*.png
$sizes = @(1920, 1280, 768, 480)

foreach ($img in $origImages) {
    $name = [System.IO.Path]::GetFileNameWithoutExtension($img.Name)
    Write-Host "  İşleniyor: $($img.Name)" -ForegroundColor Yellow
    
    foreach ($size in $sizes) {
        # WebP versiyonu
        $outWebp = "assets\images\optimized\${name}_${size}w.webp"
        & ffmpeg -y -i $img.FullName -vf "scale=${size}:-2:flags=lanczos" -c:v libwebp -quality 85 -preset photo $outWebp 2>$null
        
        if (Test-Path $outWebp) {
            Write-Host "    ✓ ${size}w.webp oluşturuldu" -ForegroundColor Green
        }
        
        # JPG versiyonu
        $outJpg = "assets\images\optimized\${name}_${size}w.jpg"
        & ffmpeg -y -i $img.FullName -vf "scale=${size}:-2:flags=lanczos" -q:v 2 $outJpg 2>$null
        
        if (Test-Path $outJpg) {
            Write-Host "    ✓ ${size}w.jpg oluşturuldu" -ForegroundColor Green
        }
    }
}

# Video optimize et
Write-Host ""
Write-Host "[3/3] Video optimize ediliyor..." -ForegroundColor Green

$video = Get-Item -Path "Adana_Kebab_Grilling_Video_Generation.mp4" -ErrorAction SilentlyContinue

if ($video) {
    Write-Host "  İşleniyor: $($video.Name)" -ForegroundColor Yellow
    $outVid = "assets\videos\optimized\hero_video.mp4"
    & ffmpeg -y -i $video.FullName -vf "scale=1920:-2:flags=lanczos" -c:v libx264 -preset medium -crf 23 -an -movflags +faststart $outVid 2>$null
    
    if (Test-Path $outVid) {
        Write-Host "  ✓ Video optimize edildi" -ForegroundColor Green
    }
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  ✅ Optimizasyon Tamamlandı!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
