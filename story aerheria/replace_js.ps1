$content = Get-Content -Path "script.js"
$prefix = $content[0..543]
$suffix = $content[769..($content.Length - 1)]
$newJs = Get-Content -Path "temp_new_js.txt" -Raw

$finalContent = ($prefix -join "`n") + "`n" + $newJs + "`n" + ($suffix -join "`n")
Set-Content -Path "script.js" -Value $finalContent -Encoding UTF8
Write-Host "JS Replaced Successfully"
