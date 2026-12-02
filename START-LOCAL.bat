@echo off
setlocal
cd /d "%~dp0"
echo Starting Sherkat 7 local website...
echo Keep this window open while using the site.
echo Address: http://127.0.0.1:8000/pages/actions/
start "" "http://127.0.0.1:8000/pages/actions/"
where py >nul 2>nul
if %errorlevel%==0 (
  py -m http.server 8000 --bind 127.0.0.1
) else (
  where python >nul 2>nul
  if %errorlevel%==0 (
    python -m http.server 8000 --bind 127.0.0.1
  ) else (
    echo Python was not found. Install Python 3 and run this file again.
    pause
  )
)
endlocal
