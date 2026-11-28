@echo off
chcp 65001 >nul
cd /d "%~dp0"
set "MSG=%~1"
if "%MSG%"=="" set "MSG=Update site"

git add -A
git diff --cached --quiet
if errorlevel 1 (
  git commit -m "%MSG%"
) else (
  echo No local changes to commit.
)

git pull --rebase origin main
git push origin main
echo Done.
pause
