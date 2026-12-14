@echo off
setlocal
cd /d "%~dp0"

if "%PORT%"=="" set PORT=4173

where node >nul 2>nul
if %errorlevel%==0 (
  if not exist "%~dp0dist\index.html" (
    if not exist "%~dp0node_modules" (
      echo Installing dependencies ^(first run after git clone^)...
      call npm install
      if errorlevel 1 (
        echo npm install failed. Please check your Node.js installation.
        pause
        exit /b 1
      )
    )
    echo Building Ring Foundry Studio bundle...
    call npm run build
    if errorlevel 1 (
      echo Build failed.
      pause
      exit /b 1
    )
  )
  echo Starting Ring Foundry Studio on http://127.0.0.1:%PORT% ...
  start "" http://127.0.0.1:%PORT%
  node "%~dp0server.mjs" %*
  goto :eof
)

if exist "%~dp0dist\index.html" (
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
)

echo.
echo Node.js ^(https://nodejs.org^) is required to build and run from a git clone.
echo Or open the live hosted app directly in your browser with zero download:
echo   https://heymanhew.github.io/ring-foundry/
echo.
pause
