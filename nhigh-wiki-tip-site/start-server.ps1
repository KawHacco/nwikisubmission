# N-High Group Wiki Tip Site - Local Launcher
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host " N高グループWiki 目撃情報送信サイト 起動スクリプト" -ForegroundColor Yellow
Write-Host "=============================================" -ForegroundColor Cyan

$CurrentDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
$HtmlPath = Join-Path $CurrentDir "index.html"

if (Test-Path $HtmlPath) {
    Write-Host "[OK] index.html を見つけました。" -ForegroundColor Green
    Write-Host "[*] デフォルトブラウザで開いています..." -ForegroundColor Cyan
    Start-Process $HtmlPath
    Write-Host "[完了] ブラウザが起動しました。サイトをご利用いただけます！" -ForegroundColor Green
} else {
    Write-Host "[Error] index.html が見つかりませんでした: $HtmlPath" -ForegroundColor Red
}
