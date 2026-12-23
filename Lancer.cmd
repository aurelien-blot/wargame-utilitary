@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 (
  echo Node.js n'est pas installe. Utilisez l'executable portable Windows disponible dans GitHub Actions.
  pause
  exit /b 1
)
start "" "http://127.0.0.1:38471"
node server.cjs
pause
