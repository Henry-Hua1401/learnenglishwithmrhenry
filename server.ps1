param([int]$port = 8080)

$folder = $PSScriptRoot
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")

try {
    $listener.Start()
} catch {
    # If 8080 is taken, try 8088
    $port = 8088
    $listener = New-Object System.Net.HttpListener
    $listener.Prefixes.Add("http://localhost:$port/")
    $listener.Start()
}

$url = "http://localhost:$port/"
Write-Host "===========================================================" -ForegroundColor Cyan
Write-Host "A1 COMMUNICATION LOCAL SERVER DANG CHAY TAI: $url" -ForegroundColor Green
Write-Host "Trinh duyet se ghi nho quyen Microphone vinh vien tai day!" -ForegroundColor Yellow
Write-Host "Nhan Ctrl+C de dung may chu." -ForegroundColor Gray
Write-Host "===========================================================" -ForegroundColor Cyan

Start-Process $url

while ($listener.IsListening) {
    $context = $listener.GetContext()
    $req = $context.Request
    $res = $context.Response

    $path = $req.Url.LocalPath.TrimStart('/')
    if ([string]::IsNullOrEmpty($path)) { $path = "index.html" }

    $filePath = Join-Path $folder $path

    if (Test-Path -LiteralPath $filePath -PathType Leaf) {
        $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
        switch ($ext) {
            ".html" { $res.ContentType = "text/html; charset=utf-8" }
            ".js"   { $res.ContentType = "application/javascript; charset=utf-8" }
            ".css"  { $res.ContentType = "text/css; charset=utf-8" }
            ".json" { $res.ContentType = "application/json; charset=utf-8" }
            ".png"  { $res.ContentType = "image/png" }
            ".jpg"  { $res.ContentType = "image/jpeg" }
            ".svg"  { $res.ContentType = "image/svg+xml" }
            ".wav"  { $res.ContentType = "audio/wav" }
            ".mp3"  { $res.ContentType = "audio/mpeg" }
            default { $res.ContentType = "application/octet-stream" }
        }

        $bytes = [System.IO.File]::ReadAllBytes($filePath)
        $res.ContentLength64 = $bytes.Length
        $res.OutputStream.Write($bytes, 0, $bytes.Length)
    } else {
        $res.StatusCode = 404
        $msg = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
        $res.OutputStream.Write($msg, 0, $msg.Length)
    }
    $res.OutputStream.Close()
}
