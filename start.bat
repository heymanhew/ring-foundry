@echo off
setlocal
cd /d "%~dp0"

if "%PORT%"=="" set PORT=4173

where node >nul 2>nul
if %errorlevel%==0 (
  echo Starting Ring Foundry Studio on http://127.0.0.1:%PORT% ...
  start "" http://127.0.0.1:%PORT%
  node "%~dp0server.mjs" %*
  goto :eof
)

where py >nul 2>nul
if %errorlevel%==0 (
  echo Node.js not found — starting static mode with Python on http://127.0.0.1:%PORT% ...
  echo ^(Drag and drop .stl files directly into the browser window.^)
  start "" http://127.0.0.1:%PORT%
  py -m http.server %PORT% --bind 127.0.0.1 --directory "%~dp0dist"
  goto :eof
)

where python >nul 2>nul
if %errorlevel%==0 (
  echo Node.js not found — starting static mode with Python on http://127.0.0.1:%PORT% ...
  start "" http://127.0.0.1:%PORT%
  python -m http.server %PORT% --bind 127.0.0.1 --directory "%~dp0dist"
  goto :eof
)

echo.
echo Neither Node.js nor Python was found on PATH.
echo Please install Node.js ^(https://nodejs.org^) and run start.bat again.
pause
