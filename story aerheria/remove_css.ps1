$content = Get-Content -Path "style.css"
$prefix = $content[0..669]
$suffix = $content[782..($content.Length - 1)]

$finalContent = ($prefix -join "`n") + "`n" + ($suffix -join "`n")
Set-Content -Path "style.css" -Value $finalContent -Encoding UTF8
Write-Host "CSS Replaced Successfully"
