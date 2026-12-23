@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 (
  echo Node.js n'est pas installe. Utilisez l'executable portable Windows disponible dans GitHub Actions.
  pause
  exit /b 1
)
node scripts\start.cjs
pause
