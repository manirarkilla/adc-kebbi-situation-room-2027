$template = [System.IO.File]::ReadAllText("$PSScriptRoot\index-template.html", [System.Text.Encoding]::UTF8)
$css = [System.IO.File]::ReadAllText("$PSScriptRoot\style.css", [System.Text.Encoding]::UTF8)
$js = [System.IO.File]::ReadAllText("$PSScriptRoot\app.js", [System.Text.Encoding]::UTF8)

$styleBlock = "<style>`n" + $css + "`n</style>"
$scriptBlock = "<script>`n" + $js + "`n</script>"

$bundled = $template.Replace("<!-- INLINE_CSS_PLACEHOLDER -->", $styleBlock)
$bundled = $bundled.Replace("<!-- INLINE_JS_PLACEHOLDER -->", $scriptBlock)

[System.IO.File]::WriteAllText("$PSScriptRoot\index.html", $bundled, [System.Text.Encoding]::UTF8)
[System.IO.File]::WriteAllText("$PSScriptRoot\standalone.html", $bundled, [System.Text.Encoding]::UTF8)

Write-Host "ADC Kebbi Live Build complete: Generated index.html and standalone.html ($($bundled.Length) bytes)."
