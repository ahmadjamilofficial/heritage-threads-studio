# Download and prepare Janjua hero background video (YouTube jMlhEAuP10Y).
# Requires: yt-dlp, ffmpeg (https://github.com/yt-dlp/yt-dlp)

$ErrorActionPreference = "Stop"
$VideoUrl = "https://www.youtube.com/watch?v=jMlhEAuP10Y"
$Root = Split-Path $PSScriptRoot -Parent
$OutDir = Join-Path $Root "public\videos"
$Source = Join-Path $OutDir "hero-source.mp4"
$Hero = Join-Path $OutDir "hero.mp4"

New-Item -ItemType Directory -Force -Path $OutDir | Out-Null

yt-dlp -f "bv*+ba/b" --merge-output-format mp4 -o (Join-Path $OutDir "hero-source.%(ext)s") $VideoUrl

$dur = [double](ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 $Source)
$trim = [math]::Max(1, $dur - 5)
Write-Host "Duration ${dur}s -> exporting ${trim}s (last 5s removed)"

ffmpeg -y -i $Source -t $trim `
  -vf "scale=1920:1080:force_original_aspect_ratio=decrease:flags=lanczos,pad=1920:1080:(ow-iw)/2:(oh-ih)/2:color=black" `
  -c:v libx264 -preset slow -profile:v high -pix_fmt yuv420p -crf 17 -maxrate 10M -bufsize 20M -an -movflags +faststart $Hero

Write-Host "Done: $Hero"
