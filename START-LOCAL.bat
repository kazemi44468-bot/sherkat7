@echo off
setlocal
cd /d "%~dp0"
set "PORT=8765"

echo Checking Sherkat 7 local database...
powershell -NoProfile -ExecutionPolicy Bypass -Command "$u='http://127.0.0.1:%PORT%/__health'; try{$r=Invoke-WebRequest -UseBasicParsing -Uri $u -TimeoutSec 2; if($r.StatusCode -eq 200){exit 0}}catch{}; exit 1"
if not errorlevel 1 goto ready

where py >nul 2>nul
if not errorlevel 1 (
  start "Sherkat 7 Local Database" /min py -u "%~dp0local_store_server.py"
) else (
  where python >nul 2>nul
  if errorlevel 1 (
    echo Python 3 was not found. Install Python 3 and run this file again.
    pause
    exit /b 1
  )
  start "Sherkat 7 Local Database" /min python -u "%~dp0local_store_server.py"
)

echo Waiting for local database...
powershell -NoProfile -ExecutionPolicy Bypass -Command "$u='http://127.0.0.1:%PORT%/__health'; $ok=$false; for($i=0;$i -lt 40;$i++){try{$r=Invoke-WebRequest -UseBasicParsing -Uri $u -TimeoutSec 2; if($r.StatusCode -eq 200){$ok=$true;break}}catch{}; Start-Sleep -Milliseconds 500}; if(-not $ok){exit 1}"
if errorlevel 1 (
  echo Local database server did not start. Check Python 3 and port %PORT%.
  pause
  exit /b 1
)

:ready
echo Local database is ready.
echo Open: http://127.0.0.1:%PORT%/pages/actions/
start "" "http://127.0.0.1:%PORT%/pages/actions/"
echo Keep the minimized local database window open while using the site.
endlocal
