@echo off
setlocal
title TrompetTrainer
cd /d "%~dp0.."
set "PORT=8765"
set "URL=http://127.0.0.1:%PORT%/meespeelapp/index.html"

set "PY="
where python >nul 2>nul
if %errorlevel%==0 set "PY=python"
if not defined PY (
  where py >nul 2>nul
  if not errorlevel 1 set "PY=py"
)
if not defined PY (
  echo.
  echo Python is niet gevonden. Installeer Python van https://www.python.org/ en probeer het opnieuw.
  echo Of open de app via je eigen lokale webserver.
  echo.
  pause
  exit /b 1
)

echo TrompetTrainer wordt gestart op %URL%
echo.
echo Er opent zo een geminimaliseerd venster "TrompetTrainer server".
echo Laat dat venster openstaan zolang je de app gebruikt; sluit het om de server te stoppen.
echo.
start "TrompetTrainer server" /min cmd /c "%PY% -m http.server %PORT% --bind 127.0.0.1"
timeout /t 2 /nobreak >nul
start "" "%URL%"
endlocal
