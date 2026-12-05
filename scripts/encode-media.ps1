# Rebuilds every video rendition in public/media/clips.
#
#   powershell -File scripts/encode-media.ps1 -SeametrySource "C:\path\to\seametry.mp4"
#
# Sources are used at native resolution. A 1080p source also produces a 720p
# mobile rendition; 720p-native captures are never upscaled.

param(
  [string]$FFmpeg = "ffmpeg",
  [string]$Repo = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path,
  [string]$SeametrySource
)

$ErrorActionPreference = "Stop"
$out = Join-Path $Repo "public\media\clips"
New-Item -ItemType Directory -Force -Path $out | Out-Null

# id, source, start, duration, and whether the source is >= 1080p.
$clips = @(
  @{ id = "rugburn-film";          src = Join-Path $Repo "public\work\rugburn-film-loop.mp4";        start = $null;  dur = $null; hd = $false },
  @{ id = "rugburn-smart-money";   src = Join-Path $Repo "public\work\rugburn-smart-money.mp4";      start = $null;  dur = $null; hd = $false },
  @{ id = "launchdesk-money";      src = Join-Path $Repo "public\media\launchdesk-money.mp4";        start = $null;  dur = $null; hd = $false },
  @{ id = "launchdesk-ahead";      src = Join-Path $Repo "public\media\launchdesk-ahead.mp4";        start = $null;  dur = $null; hd = $false },
  @{ id = "launchdesk-slot";       src = Join-Path $Repo "public\media\launchdesk-slot.mp4";         start = $null;  dur = $null; hd = $false },
  @{ id = "rasman-ambient";        src = Join-Path $Repo "public\case-studies\rasman\rasman-ambient-1.mp4"; start = 6; dur = 20; hd = $true },
  @{ id = "seametry-hall";         src = $SeametrySource; start = 1;   dur = 12; hd = $false },
  @{ id = "seametry-light";        src = $SeametrySource; start = 51;  dur = 8;  hd = $false },
  @{ id = "seametry-register";     src = $SeametrySource; start = 162; dur = 10; hd = $false },
  @{ id = "seametry-melt";         src = $SeametrySource; start = 177.5; dur = 9; hd = $false },
  @{ id = "seametry-allocation";   src = $SeametrySource; start = 112; dur = 12; hd = $false },
  @{ id = "seametry-issuer";       src = $SeametrySource; start = 188.5; dur = 9; hd = $false }
)

function Invoke-FFmpeg([string[]]$FArgs) {
  & $FFmpeg -hide_banner -loglevel error -y @FArgs
  if ($LASTEXITCODE -ne 0) { throw "ffmpeg failed: $($FArgs -join ' ')" }
}

foreach ($clip in $clips) {
  $id = $clip.id
  $input = @()
  if ($null -ne $clip.start) { $input += @("-ss", "$($clip.start)") }
  $input += @("-i", $clip.src)
  if ($null -ne $clip.dur) { $input += @("-t", "$($clip.dur)") }

  Write-Host "encoding $id"

  # Desktop rendition: native resolution.
  Invoke-FFmpeg ($input + @(
    "-map", "0:v:0", "-an",
    "-c:v", "libx264", "-preset", "slow", "-crf", "19",
    "-profile:v", "high", "-pix_fmt", "yuv420p",
    "-movflags", "+faststart",
    (Join-Path $out "$id-desktop.mp4")
  ))
  Invoke-FFmpeg ($input + @(
    "-map", "0:v:0", "-an",
    "-c:v", "libvpx-vp9", "-crf", "30", "-b:v", "0",
    "-row-mt", "1", "-deadline", "good", "-cpu-used", "2",
    (Join-Path $out "$id-desktop.webm")
  ))

  # Mobile rendition only where a 1080p (or wider) source can come down to 720p.
  if ($clip.hd) {
    $scale = "scale=1280:720:flags=lanczos"
    Invoke-FFmpeg ($input + @(
      "-map", "0:v:0", "-an", "-vf", $scale,
      "-c:v", "libx264", "-preset", "slow", "-crf", "19",
      "-profile:v", "high", "-pix_fmt", "yuv420p",
      "-movflags", "+faststart",
      (Join-Path $out "$id-mobile.mp4")
    ))
    Invoke-FFmpeg ($input + @(
      "-map", "0:v:0", "-an", "-vf", $scale,
      "-c:v", "libvpx-vp9", "-crf", "30", "-b:v", "0",
      "-row-mt", "1", "-deadline", "good", "-cpu-used", "2",
      (Join-Path $out "$id-mobile.webm")
    ))
  }

  # Poster from the same source, native resolution, WebP.
  Invoke-FFmpeg (@(
    "-ss", "$([double]$clip.start + 0.6)", "-i", $clip.src, "-frames:v", "1",
    "-c:v", "libwebp", "-quality", "85", "-compression_level", "6",
    (Join-Path $out "$id-poster.webp")
  ))
}

Write-Host "done"
