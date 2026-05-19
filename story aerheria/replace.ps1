$content = Get-Content -Path "style.css"
$prefix = $content[0..548]
$suffix = $content[974..($content.Length - 1)]
$newCss = Get-Content -Path "temp_new_css.txt" -Raw

$finalContent = ($prefix -join "`n") + "`n" + $newCss + "`n" + ($suffix -join "`n")
Set-Content -Path "style.css" -Value $finalContent -Encoding UTF8
Write-Host "CSS Replaced Successfully"
