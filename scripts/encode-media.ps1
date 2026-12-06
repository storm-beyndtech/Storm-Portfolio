# Rebuilds every video rendition in public/media/clips.
#
#   powershell -File scripts/encode-media.ps1 `
#     -SeametrySource "C:\path\to\seametry.mp4" `
#     -RugburnSource "C:\path\to\rugburn-dashboard.mp4" `
#     -KylieSource   "C:\path\to\kylie-workstation.mp4" `
#     -KylieExitSource "C:\path\to\kylie-exit-hub.mp4"
#
# Sources are used at native resolution. Screen recordings are cropped to remove
# the browser chrome before encoding. A 1080p source also produces a 720p-class
# mobile rendition; 720p-native captures are never upscaled.

param(
  [string]$FFmpeg = "ffmpeg",
  [string]$Repo = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path,
  [string]$SeametrySource,
  [string]$RugburnSource,
  [string]$KylieSource,
  [string]$KylieExitSource
)

$ErrorActionPreference = "Stop"
$out = Join-Path $Repo "public\media\clips"
New-Item -ItemType Directory -Force -Path $out | Out-Null

# id, source, start, duration, whether the source is >= 1080p, and the optional
# crop that removes the browser chrome (w:h:x:y).
$clips = @(
  @{ id = "rugburn-film";        src = Join-Path $Repo "public\work\rugburn-film-loop.mp4"; start = $null; dur = $null; hd = $false },
  @{ id = "rugburn-containers";  src = $RugburnSource; start = 33.5; dur = 10.5; hd = $true; crop = "1920:950:0:130" },
  @{ id = "rugburn-operators";   src = $RugburnSource; start = 18;   dur = 10.5; hd = $true; crop = "1920:950:0:130" },
  @{ id = "kylie-trace";         src = $KylieSource;   start = 5.5;  dur = 9;    hd = $true; crop = "1920:950:0:130" },
  @{ id = "kylie-corrections";   src = $KylieSource;   start = 42;   dur = 10;   hd = $true; crop = "1920:950:0:130" },
  @{ id = "kylie-exit";          src = $KylieExitSource; start = 25;  dur = 5.9;  hd = $true },
  @{ id = "launchdesk-money";    src = Join-Path $Repo "public\media\launchdesk-money.mp4"; start = $null; dur = $null; hd = $false },
  @{ id = "launchdesk-ahead";    src = Join-Path $Repo "public\media\launchdesk-ahead.mp4"; start = $null; dur = $null; hd = $false },
  @{ id = "launchdesk-slot";     src = Join-Path $Repo "public\media\launchdesk-slot.mp4";  start = $null; dur = $null; hd = $false },
  @{ id = "rasman-ambient";      src = Join-Path $Repo "public\case-studies\rasman\rasman-ambient-1.mp4"; start = 6; dur = 20; hd = $true },
  @{ id = "seametry-hall";       src = $SeametrySource; start = 1;     dur = 12; hd = $false; crop = "1280:630:0:90" },
  @{ id = "seametry-light";      src = $SeametrySource; start = 51;    dur = 8;  hd = $false; crop = "1280:630:0:90" },
  @{ id = "seametry-register";   src = $SeametrySource; start = 162;   dur = 10; hd = $false; crop = "1280:630:0:90" },
  @{ id = "seametry-melt";       src = $SeametrySource; start = 177.5; dur = 9;  hd = $false; crop = "1280:630:0:90" },
  @{ id = "seametry-allocation"; src = $SeametrySource; start = 112;   dur = 12; hd = $false; crop = "1280:630:0:90" },
  @{ id = "seametry-issuer";     src = $SeametrySource; start = 188.5; dur = 9;  hd = $false; crop = "1280:630:0:90" }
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

  $filters = @()
  if ($clip.crop) { $filters += "crop=$($clip.crop)" }
  $vf = if ($filters.Count) { $filters -join "," } else { $null }
  $mobileVf = if ($vf) { "$vf,scale=1280:-2:flags=lanczos" } else { "scale=1280:720:flags=lanczos" }

  Write-Host "encoding $id"

  $desktop = @("-map", "0:v:0", "-an")
  if ($vf) { $desktop += @("-vf", $vf) }
  $desktop += @(
    "-c:v", "libx264", "-preset", "slow", "-crf", "18",
    "-profile:v", "high", "-pix_fmt", "yuv420p",
    "-movflags", "+faststart",
    (Join-Path $out "$id-desktop.mp4")
  )
  Invoke-FFmpeg ($input + $desktop)

  $webm = @("-map", "0:v:0", "-an")
  if ($vf) { $webm += @("-vf", $vf) }
  $webm += @(
    "-c:v", "libvpx-vp9", "-crf", "28", "-b:v", "0",
    "-row-mt", "1", "-deadline", "good", "-cpu-used", "2",
    (Join-Path $out "$id-desktop.webm")
  )
  Invoke-FFmpeg ($input + $webm)

  # Mobile rendition only where a 1080p (or wider) source can come down to 720p.
  if ($clip.hd) {
    Invoke-FFmpeg ($input + @(
      "-map", "0:v:0", "-an", "-vf", $mobileVf,
      "-c:v", "libx264", "-preset", "slow", "-crf", "18",
      "-profile:v", "high", "-pix_fmt", "yuv420p",
      "-movflags", "+faststart",
      (Join-Path $out "$id-mobile.mp4")
    ))
    Invoke-FFmpeg ($input + @(
      "-map", "0:v:0", "-an", "-vf", $mobileVf,
      "-c:v", "libvpx-vp9", "-crf", "28", "-b:v", "0",
      "-row-mt", "1", "-deadline", "good", "-cpu-used", "2",
      (Join-Path $out "$id-mobile.webm")
    ))
  }

  # Poster from the same source, native resolution, WebP.
  $posterAt = if ($null -ne $clip.start) { [double]$clip.start + 0.6 } else { 0.6 }
  $poster = @("-ss", "$posterAt", "-i", $clip.src, "-frames:v", "1")
  if ($vf) { $poster += @("-vf", $vf) }
  $poster += @(
    "-c:v", "libwebp", "-quality", "90", "-compression_level", "6",
    (Join-Path $out "$id-poster.webp")
  )
  Invoke-FFmpeg $poster
}

Write-Host "done"
