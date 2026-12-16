param([string]$Root = (Get-Location).Path)
$ErrorActionPreference = "Stop"
$Root = [System.IO.Path]::GetFullPath($Root)
$Port = 8787
$Prefix = "http://127.0.0.1:$Port/"

function Get-SafePath([string]$Rel) {
  $clean = ($Rel -replace '\\','/').TrimStart('/')
  if ($clean -match '(^|/)\.\.(/|$)') { throw "Ruta invalida" }
  $full = [System.IO.Path]::GetFullPath((Join-Path $Root ($clean -replace '/','\')))
  if (-not $full.StartsWith($Root, [System.StringComparison]::OrdinalIgnoreCase)) { throw "Fuera de carpeta" }
  return $full
}

function Get-Mime([string]$Path) {
  switch ([System.IO.Path]::GetExtension($Path).ToLowerInvariant()) {
    ".html" { "text/html; charset=utf-8" }
    ".js"   { "application/javascript; charset=utf-8" }
    ".css"  { "text/css; charset=utf-8" }
    ".json" { "application/json; charset=utf-8" }
    ".avif" { "image/avif" }
    ".jpg"  { "image/jpeg" }
    ".jpeg" { "image/jpeg" }
    ".png"  { "image/png" }
    ".webp" { "image/webp" }
    ".svg"  { "image/svg+xml" }
    ".ico"  { "image/x-icon" }
    default { "application/octet-stream" }
  }
}

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($Prefix)
$listener.Start()
Write-Host "Editor Jogopines activo en $Prefix (Carpeta: $Root)"
Write-Host "No cierres esta ventana mientras uses el editor."

try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $req = $ctx.Request
    $res = $ctx.Response
    $res.Headers.Add("Cache-Control", "no-store")
    try {
      $pathUrl = $req.Url.AbsolutePath
      if ($pathUrl -eq "/local-api/status") {
        $json = @{ ok = $true; folder = (Split-Path $Root -Leaf) } | ConvertTo-Json -Compress
        $bytes = [System.Text.Encoding]::UTF8.GetBytes($json)
        $res.ContentType = "application/json; charset=utf-8"
        $res.OutputStream.Write($bytes, 0, $bytes.Length)
      }
      elseif ($pathUrl -eq "/local-api/file") {
        $rel = $req.QueryString["path"]
        $full = Get-SafePath $rel
        if ($req.HttpMethod -eq "GET") {
          if (-not (Test-Path -LiteralPath $full -PathType Leaf)) {
            $res.StatusCode = 404
          } else {
            $bytes = [System.IO.File]::ReadAllBytes($full)
            $res.ContentType = Get-Mime $full
            $res.OutputStream.Write($bytes, 0, $bytes.Length)
          }
        }
        elseif ($req.HttpMethod -eq "POST") {
          $dir = Split-Path $full -Parent
          if ($dir -and -not (Test-Path -LiteralPath $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }
          $ms = New-Object System.IO.MemoryStream
          $req.InputStream.CopyTo($ms)
          [System.IO.File]::WriteAllBytes($full, $ms.ToArray())
          $res.StatusCode = 200
        }
      }
      elseif ($pathUrl -eq "/local-api/mkdir") {
        $rel = $req.QueryString["path"]
        $full = Get-SafePath $rel
        if (-not (Test-Path -LiteralPath $full)) { New-Item -ItemType Directory -Path $full -Force | Out-Null }
        $res.StatusCode = 200
      }
      elseif ($pathUrl -eq "/local-api/list") {
        $rel = $req.QueryString["path"]
        if (-not $rel) { $rel = "" }
        $full = Get-SafePath $rel
        if (-not (Test-Path -LiteralPath $full -PathType Container)) {
          $res.StatusCode = 404
        } else {
          $items = @(Get-ChildItem -LiteralPath $full | ForEach-Object {
            @{ name = $_.Name; kind = $(if ($_.PSIsContainer) { "directory" } else { "file" }) }
          })
          $json = ConvertTo-Json -InputObject $items -Compress
          $bytes = [System.Text.Encoding]::UTF8.GetBytes($json)
          $res.ContentType = "application/json; charset=utf-8"
          $res.OutputStream.Write($bytes, 0, $bytes.Length)
        }
      }
      else {
        $rel = [System.Uri]::UnescapeDataString($pathUrl.TrimStart('/'))
        if (-not $rel) { $rel = "editor.html" }
        $full = Get-SafePath $rel
        if (-not (Test-Path -LiteralPath $full -PathType Leaf)) {
          $res.StatusCode = 404
        } else {
          $bytes = [System.IO.File]::ReadAllBytes($full)
          $res.ContentType = Get-Mime $full
          $res.OutputStream.Write($bytes, 0, $bytes.Length)
        }
      }
    }
    catch {
      $res.StatusCode = 500
    }
    finally {
      $res.Close()
    }
  }
}
finally {
  $listener.Stop()
}
