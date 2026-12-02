@echo off
setlocal
cd /d "%~dp0"
set "PORT=8765"
echo Starting Sherkat 7 with local file database...
where py >nul 2>nul
if %errorlevel%==0 (
  start "Sherkat 7 Local Database Server" /min cmd /k "cd /d ""%~dp0"" && py local_store_server.py"
) else (
  where python >nul 2>nul
  if %errorlevel%==0 (
    start "Sherkat 7 Local Database Server" /min cmd /k "cd /d ""%~dp0"" && python local_store_server.py"
  ) else (
    echo Python 3 was not found. Install Python 3 and run this file again.
    pause
    exit /b 1
  )
)
powershell -NoProfile -ExecutionPolicy Bypass -Command "$u='http://127.0.0.1:%PORT%/__health'; $ok=$false; for($i=0;$i -lt 40;$i++){try{$r=Invoke-WebRequest -UseBasicParsing -Uri $u -TimeoutSec 2; if($r.StatusCode -eq 200){$ok=$true;break}}catch{}; Start-Sleep -Milliseconds 500}; if(-not $ok){exit 1}"
if errorlevel 1 (
  echo Local database server did not respond. Check whether port %PORT% is already in use.
  pause
  exit /b 1
)
echo Local database is ready.
echo Open: http://127.0.0.1:%PORT%/pages/actions/
start "" "http://127.0.0.1:%PORT%/pages/actions/"
echo Keep the server window open while using the site.
endlocal
