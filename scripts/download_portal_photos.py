import pathlib
import re
import time
import urllib.request

page = pathlib.Path("pages/information-portal.html")
html = page.read_text(encoding="utf-8")
ids = list(dict.fromkeys(re.findall(r'https://images\.unsplash\.com/(photo-[A-Za-z0-9-]+)', html)))
if not ids:
    raise SystemExit("No Unsplash photo IDs found in information portal.")

out = pathlib.Path("assets/media/information-portal/photos")
out.mkdir(parents=True, exist_ok=True)
headers = {"User-Agent": "Mozilla/5.0 (compatible; Sherkat7PortalMedia/1.0)"}

for photo_id in ids:
    target = out / (photo_id + ".jpg")
    if not target.exists() or target.stat().st_size < 10000:
        url = f"https://images.unsplash.com/{photo_id}?auto=format&fit=crop&w=1600&q=82&fm=jpg"
        request = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(request, timeout=45) as response:
            data = response.read()
        if len(data) < 10000 or not data.startswith(bytes((255, 216, 255))):
            raise RuntimeError(f"Invalid JPEG download for {photo_id}: {len(data)} bytes")
        target.write_bytes(data)
        print(f"Downloaded {photo_id}: {len(data)} bytes")
        time.sleep(0.25)
    else:
        print(f"Already present: {photo_id}")

    pattern = rf'https://images\.unsplash\.com/{re.escape(photo_id)}[^" )>]*'
    html = re.sub(pattern, f"../assets/media/information-portal/photos/{photo_id}.jpg", html)

page.write_text(html, encoding="utf-8")
print(f"Localized {len(ids)} photos in {page}")
