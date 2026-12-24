# Публикация «Поры» на GitHub Pages: собирает игру, кладёт сборку в эту папку и отправляет в репозиторий Pages.
# Запускать только с разрешения владельца. Репозиторий в этой папке создаёт владелец (git init, remote origin,
# включить Pages из ветки main, корень). Первый запуск публикует игру впервые, дальше этот скрипт обновляет её.
$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$game = Join-Path $here '..\pore'
if (-not (Test-Path (Join-Path $here '.git'))) { throw 'В папке pore-pages нет git-репозитория: сначала git init и git remote add origin <адрес>.' }
(Get-Process -Id $PID).ProcessorAffinity = 0xFFFF
Set-Location $game
npx vite build --outDir (Join-Path $here 'site') --emptyOutDir
if ($LASTEXITCODE -ne 0) { throw 'сборка не удалась' }
Set-Location $here
# Pages отдаёт из корня: переносим сборку из site\ в корень, служебный .nojekyll оставляем
Get-ChildItem $here -Force | Where-Object { $_.Name -notin @('.git', 'site', 'publish.ps1') } | Remove-Item -Recurse -Force
Get-ChildItem (Join-Path $here 'site') -Force | Move-Item -Destination $here
Remove-Item (Join-Path $here 'site') -Recurse -Force
New-Item -ItemType File -Path (Join-Path $here '.nojekyll') -Force | Out-Null
git add -A
git -c user.name=daggerhash22 -c user.email=daggerhash22@users.noreply.github.com commit -m ("Update " + (Get-Date -Format 'yyyy-MM-dd HH:mm'))
git push -u origin main
