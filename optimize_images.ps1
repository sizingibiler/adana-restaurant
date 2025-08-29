<#
  Adana Ocakbaşı - Görsel Optimizasyon Scripti (PowerShell)
  Tüm görselleri web için optimize eder
#>

param(
  [string]$InputDir = ".",
  [string]$OutputImgDir = "assets\images\optimized",
  [string]$OutputVidDir = "assets\videos\optimized"
)

$ErrorActionPreference = 'SilentlyContinue'

# Klasörleri oluştur
New-Item -ItemType Directory -Force -Path $OutputImgDir | Out-Null
New-Item -ItemType Directory -Force -Path $OutputVidDir | Out-Null
New-Item -ItemType Directory -Force -Path "assets\images\originals" | Out-Null

# Görsel boyutları
$sizes = @(1920, 1280, 768, 480)

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   Adana Ocakbaşı - Görsel Optimizasyon" -ForegroundColor Yellow
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Mevcut görselleri originals klasörüne taşı
Write-Host "[1/3] Görseller hazırlanıyor..." -ForegroundColor Green
$imageFiles = Get-ChildItem -Path $InputDir -File -Include *.jpg,*.jpeg,*.png -Recurse | Where-Object { 
  $_.DirectoryName -notlike "*optimized*" -and $_.DirectoryName -notlike "*originals*" 
}

foreach ($img in $imageFiles) {
  $destPath = Join-Path "assets\images\originals" $img.Name
  if (-not (Test-Path $destPath)) {
    Copy-Item $img.FullName -Destination $destPath -Force
    Write-Host "  ✓ $($img.Name) kopyalandı" -ForegroundColor DarkGray
  }
}

# Görselleri işle
Write-Host ""
Write-Host "[2/3] Görseller optimize ediliyor..." -ForegroundColor Green
$origImages = Get-ChildItem -Path "assets\images\originals" -Include *.jpg,*.jpeg,*.png

foreach ($img in $origImages) {
  $name = [System.IO.Path]::GetFileNameWithoutExtension($img.Name)
  Write-Host "  İşleniyor: $($img.Name)" -ForegroundColor Yellow
  
  foreach ($size in $sizes) {
    $outWebp = Join-Path $OutputImgDir ("${name}_${size}w.webp")
    
    # ffmpeg ile optimize et
    $ffmpegArgs = @(
      "-y",
      "-i", $img.FullName,
      "-vf", "scale=${size}:-2:flags=lanczos,unsharp=5:5:1.0:5:5:0.0,eq=contrast=1.05:saturation=1.1",
      "-c:v", "libwebp",
      "-quality", "85",
      "-preset", "photo",
      "-metadata", "all=",
      $outWebp
    )
    
    try {
      $process = Start-Process -FilePath "ffmpeg" -ArgumentList $ffmpegArgs -NoNewWindow -Wait -PassThru -RedirectStandardError "$env:TEMP\ffmpeg_error.log" 2>$null
    } catch {
      Write-Host "    ❌ WebP conversion failed" -ForegroundColor Red
    }
    
    if ($process.ExitCode -eq 0) {
      Write-Host "    ✓ ${size}w.webp oluşturuldu" -ForegroundColor Green
    }
    
    # Fallback JPG versiyonu da oluştur
    $outJpg = Join-Path $OutputImgDir ("${name}_${size}w.jpg")
    $ffmpegArgsJpg = @(
      "-y",
      "-i", $img.FullName,
      "-vf", "scale=${size}:-2:flags=lanczos,unsharp=5:5:1.0:5:5:0.0,eq=contrast=1.05:saturation=1.1",
      "-q:v", "2",
      "-metadata", "all=",
      $outJpg
    )
    
    try {
      Start-Process -FilePath "ffmpeg" -ArgumentList $ffmpegArgsJpg -NoNewWindow -Wait -PassThru -RedirectStandardError "$env:TEMP\ffmpeg_error.log" 2>$null | Out-Null
    } catch {
      Write-Host "    ❌ JPG conversion failed" -ForegroundColor Red
    }
  }
}

# Video işle
Write-Host ""
Write-Host "[3/3] Video optimize ediliyor..." -ForegroundColor Green
$video = Get-ChildItem -Path . -Filter "Adana_Kebab_Grilling_Video_Generation.mp4" -ErrorAction SilentlyContinue | Select-Object -First 1

if ($video) {
  $outVid = Join-Path $OutputVidDir 'hero_video.mp4'
  Write-Host "  İşleniyor: $($video.Name)" -ForegroundColor Yellow
  
  $ffmpegArgs = @(
    "-y",
    "-i", $video.FullName,
    "-vf", "scale=1920:-2:flags=lanczos",
    "-c:v", "libx264",
    "-preset", "medium",
    "-crf", "23",
    "-an",
    "-movflags", "+faststart",
    "-metadata", "title=Adana Ocakbasi Hero Video",
    $outVid
  )
  
  try {
    $process = Start-Process -FilePath "ffmpeg" -ArgumentList $ffmpegArgs -NoNewWindow -Wait -PassThru
    if ($process.ExitCode -eq 0) {
      Write-Host "  ✓ Video optimize edildi" -ForegroundColor Green
    }
  } catch {
    Write-Host "  ❌ Video optimization failed" -ForegroundColor Red
  }
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  ✅ Optimizasyon Tamamlandı!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Optimize edilen dosyalar:" -ForegroundColor Yellow
Write-Host "  • Görseller: $OutputImgDir" -ForegroundColor White
Write-Host "  • Video: $OutputVidDir" -ForegroundColor White
