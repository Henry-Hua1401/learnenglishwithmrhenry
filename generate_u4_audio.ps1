param(
    [string]$ApiKey = $env:GEMINI_API_KEY
)

[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

if ([string]::IsNullOrWhiteSpace($ApiKey)) {
    Write-Host "=================================================================" -ForegroundColor Cyan
    Write-Host "  TAO GIONG DOC AI ANH-ANH (UNIT 4 ROLE-PLAY) - GEMINI 3.8 TTS" -ForegroundColor Yellow
    Write-Host "=================================================================" -ForegroundColor Cyan
    Write-Host "Lay API Key mien phi tai: https://aistudio.google.com/apikey" -ForegroundColor Gray
    Write-Host ""
    $ApiKey = Read-Host "Dan Google AI Studio API Key cua ban vao day roi nhan Enter"
}

if ([string]::IsNullOrWhiteSpace($ApiKey)) {
    Write-Host "[LOI] Ban chua nhap API Key!" -ForegroundColor Red
    exit 1
}

$outDir = Join-Path $PSScriptRoot "audio\u4"
New-Item -ItemType Directory -Force -Path $outDir | Out-Null

$endpoint = "https://generativelanguage.googleapis.com/v1beta/interactions"
$headers = @{
    "x-goog-api-key" = $ApiKey.Trim()
    "Content-Type"   = "application/json"
}

# Style prompts tuned for Vietnamese A1 learners: British English, slow, very clear
$maleStyle1   = "Natural British English accent (en-GB), young friendly male classmate, slow and very clear pace for A1 beginner learners, crisp final consonants, warm conversational tone."
$femaleStyle  = "Natural British English accent (en-GB), warm friendly female friend, slow and very clear pace for A1 beginner learners, crisp final consonants, encouraging tone."
$maleStyle2   = "Natural British English accent (en-GB), calm friendly male student with slightly deeper voice, slow and very clear pace for A1 beginner learners, crisp final consonants."

$lines = @(
    # TH 1 - Minh (Male - Puck)
    @{ file = "s1_t1.wav"; voice = "Puck";   style = $maleStyle1;  text = "Hi! How many people are in your family?" },
    @{ file = "s1_t3.wav"; voice = "Puck";   style = $maleStyle1;  text = "Yes, I do. I have one brother. What is your father like?" },
    @{ file = "s1_t5.wav"; voice = "Puck";   style = $maleStyle1;  text = "My mother is very kind and patient. Is your mother kind, too?" },

    # TH 2 - Lan (Female - Kore)
    @{ file = "s2_t1.wav"; voice = "Kore";   style = $femaleStyle; text = "Hello! Do you have any sisters or brothers?" },
    @{ file = "s2_t3.wav"; voice = "Kore";   style = $femaleStyle; text = "That is nice! Is your brother shy or confident?" },
    @{ file = "s2_t5.wav"; voice = "Kore";   style = $femaleStyle; text = "My grandparents are very calm and quiet. How about you? Are you quiet or funny?" },

    # TH 3 - Nam (Male - Fenrir)
    @{ file = "s3_t1.wav"; voice = "Fenrir"; style = $maleStyle2;  text = "Hi! Do you have any cousins?" },
    @{ file = "s3_t3.wav"; voice = "Fenrir"; style = $maleStyle2;  text = "Great! What is your uncle like? Is he serious?" },
    @{ file = "s3_t5.wav"; voice = "Fenrir"; style = $maleStyle2;  text = "My aunt is smart and calm. She has one daughter. Her daughter is a bit shy." }
)

Write-Host "`nBat dau tao 9 file am thanh Anh-Anh tai: $outDir`n" -ForegroundColor Green

$successCount = 0
foreach ($item in $lines) {
    $outPath = Join-Path $outDir $item.file
    Write-Host "-> Dang tao $($item.file) [Giong: $($item.voice)]..." -NoNewline

    $bodyObj = @{
        model = "gemini-3.8-flash-tts"
        input = @(
            @{
                type    = "user_input"
                content = @(
                    @{
                        type        = "text"
                        text        = $item.text
                        annotations = @(
                            @{
                                type  = "speech_metadata"
                                style = $item.style
                            }
                        )
                    }
                )
            }
        )
        response_format = @{
            type = "audio"
        }
        generation_config = @{
            speech_config = @(
                @{ voice = $item.voice }
            )
        }
    }

    $jsonBody = $bodyObj | ConvertTo-Json -Depth 10 -Compress

    try {
        $resp = Invoke-RestMethod -Uri $endpoint -Method Post -Headers $headers -Body ([System.Text.Encoding]::UTF8.GetBytes($jsonBody))
        $audioB64 = $null
        foreach ($st in $resp.steps) {
            if ($st.type -eq "model_output") {
                foreach ($c in $st.content) {
                    if ($c.type -eq "audio" -and $c.data) {
                        $audioB64 = $c.data
                    }
                }
            }
        }

        if ($audioB64) {
            $bytes = [System.Convert]::FromBase64String($audioB64)
            [System.IO.File]::WriteAllBytes($outPath, $bytes)
            Write-Host " OK ($([math]::Round($bytes.Length / 1024, 1)) KB)" -ForegroundColor Green
            $successCount++
        } else {
            Write-Host " KHONG TIM THAY DU LIEU AUDIO!" -ForegroundColor Red
        }
    } catch {
        Write-Host " LOI: $($_.Exception.Message)" -ForegroundColor Red
    }

    Start-Sleep -Milliseconds 600
}

Write-Host "`n=================================================================" -ForegroundColor Cyan
Write-Host "  HOAN TAT: Da tao thanh cong $successCount / $($lines.Count) file am thanh!" -ForegroundColor Yellow
Write-Host "  Hay tai lai (F5) trang http://localhost:8080/ de nghe giong moi!" -ForegroundColor Green
Write-Host "=================================================================" -ForegroundColor Cyan
