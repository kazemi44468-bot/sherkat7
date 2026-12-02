@echo off
setlocal
cd /d "%~dp0"
set "PORT=8765"
echo Starting Sherkat 7 local website...
echo Waiting for the local server to become ready...
where py >nul 2>nul
if %errorlevel%==0 (
  start "Sherkat 7 Local Server" /min cmd /c "py -m http.server %PORT% --bind 127.0.0.1"
) else (
  where python >nul 2>nul
  if %errorlevel%==0 (
    start "Sherkat 7 Local Server" /min cmd /c "python -m http.server %PORT% --bind 127.0.0.1"
  ) else (
    echo Python 3 was not found. Install Python 3 and run this file again.
    pause
    exit /b 1
  )
)
powershell -NoProfile -ExecutionPolicy Bypass -Command "$u='http://127.0.0.1:%PORT%/pages/actions/'; $ok=$false; for($i=0;$i -lt 30;$i++){try{$r=Invoke-WebRequest -UseBasicParsing -Uri $u -TimeoutSec 2; if($r.StatusCode -eq 200){$ok=$true;break}}catch{}; Start-Sleep -Milliseconds 500}; if(-not $ok){exit 1}"
if errorlevel 1 (
  echo Local server did not respond. Check whether port %PORT% is already in use.
  pause
  exit /b 1
)
echo Local site is ready: http://127.0.0.1:%PORT%/pages/actions/
start "" "http://127.0.0.1:%PORT%/pages/actions/"
echo Keep the server window open while using the site.
endlocal
