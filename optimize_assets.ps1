<#
  Adana Ocakbaşı - Varlık Optimizasyon Scripti (PowerShell)
  Gereksinim: ffmpeg kurulu olmalı ve PATH'te bulunmalı.
  Kullanım:
    pwsh ./optimize_assets.ps1
#>

param(
  [string]$ImageInput = "assets/images/originals",
  [string]$ImageOutput = "assets/images/optimized",
  [string]$VideoInput = "assets/videos/originals",
  [string]$VideoOutput = "assets/videos/optimized"
)

$ErrorActionPreference = 'Stop'

# Klasörleri oluştur
New-Item -ItemType Directory -Force -Path $ImageInput | Out-Null
New-Item -ItemType Directory -Force -Path $ImageOutput | Out-Null
New-Item -ItemType Directory -Force -Path $VideoOutput | Out-Null

# Görsel boyutları
$sizes = @(1920, 1280, 768, 480)

# Görselleri işle
Get-ChildItem -Path $ImageInput -Recurse -Include *.jpg,*.jpeg,*.png | ForEach-Object {
  $img = $_.FullName
  $name = [System.IO.Path]::GetFileNameWithoutExtension($_.Name)
  foreach ($size in $sizes) {
    $out = Join-Path $ImageOutput ("{0}_{1}w.webp" -f $name, $size)
    Write-Host "[IMG] $($_.Name) -> $out"
    ffmpeg -y -i "$img" -vf "scale=${size}:-2,unsharp=5:5:1.0:5:5:0.0,eq=contrast=1.05:saturation=1.1" -quality 80 "$out"
  }
}

# Videoyu işle (hero için)
$video = Get-ChildItem -Path $VideoInput -Filter *.mp4 -ErrorAction SilentlyContinue | Select-Object -First 1
if (-not $video) {
  # Kök dizinde örnek video adı varsa kullan
  if (Test-Path 'Adana_Kebab_Grilling_Video_Generation.mp4') {
    $video = Get-Item 'Adana_Kebab_Grilling_Video_Generation.mp4'
  }
}
if ($video) {
  $outVid = Join-Path $VideoOutput 'hero_video.mp4'
  Write-Host "[VID] $($video.Name) -> $outVid"
  ffmpeg -y -i "$($video.FullName)" -vf "scale=1280:-2" -c:v libx264 -preset medium -crf 28 -c:a aac -b:a 128k -movflags +faststart -an "$outVid"
} else {
  Write-Warning "Video bulunamadı. 'assets/videos/originals' içine .mp4 koyun veya kökteki varsayılan dosyayı kullanın."
}

Write-Host "Tamamlandı."

