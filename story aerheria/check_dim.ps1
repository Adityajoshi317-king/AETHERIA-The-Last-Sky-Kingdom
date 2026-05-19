Add-Type -AssemblyName System.Drawing
$img1 = [System.Drawing.Image]::FromFile("story pages/story_image_1.png")
Write-Host "story_image_1.png: $($img1.Width)x$($img1.Height)"
$img2 = [System.Drawing.Image]::FromFile("story_page1.png")
Write-Host "story_page1.png: $($img2.Width)x$($img2.Height)"
