import pathlib
import re
import time
import urllib.request

page = pathlib.Path("pages/information-portal.html")
html = page.read_text(encoding="utf-8")
curated_ids = [
    "photo-1441974231531-c6227db76b6e",
    "photo-1464822759023-fed622ff2c3b",
    "photo-1501785888041-af3ef285b470",
    "photo-1470770841072-f978cf4d019e",
    "photo-1500530855697-b586d89ba3ee",
    "photo-1472396961693-142e6e269027",
    "photo-1511497584788-876760111969",
    "photo-1500534623283-312aade485b7",
    "photo-1518837695005-2083093ee35b",
    "photo-1470252649378-9c29740c9fa8",
    "photo-1470071459604-3b5ec3a7fe05",
    "photo-1500534314209-a25ddb2bd429",
    "photo-1519681393784-d120267933ba",
    "photo-1469474968028-56623f02e42e",
    "photo-1497250681960-ef046c08a56e",
    "photo-1448375240586-882707db888b",
    "photo-1507525428034-b723cf961d3e",
    "photo-1473116763249-2faaef81ccda",
    "photo-1433086966358-54859d0ed716",
    "photo-1466611653911-95081537e5b7",
    "photo-1469474968028-56623f02e42e",
    "photo-1470252649378-9c29740c9fa8"
]
referenced_ids = re.findall(r'photos/(photo-[A-Za-z0-9-]+)\.jpg', html)
remote_ids = re.findall(r'https://images\.unsplash\.com/(photo-[A-Za-z0-9-]+)', html)
photo_ids = list(dict.fromkeys(curated_ids + referenced_ids + remote_ids))

out = pathlib.Path("assets/media/information-portal/photos")
out.mkdir(parents=True, exist_ok=True)
headers = {"User-Agent": "Mozilla/5.0 (compatible; Sherkat7PortalMedia/1.0)"}

for photo_id in photo_ids:
    target = out / (photo_id + ".jpg")
    if target.exists() and target.stat().st_size > 10000:
        continue
    url = f"https://images.unsplash.com/{photo_id}?auto=format&fit=crop&w=1600&q=82&fm=jpg"
    request = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(request, timeout=45) as response:
        data = response.read()
    if len(data) < 10000 or not data.startswith(bytes((255, 216, 255))):
        raise RuntimeError(f"Invalid JPEG download for {photo_id}: {len(data)} bytes")
    target.write_bytes(data)
    print(f"Downloaded {photo_id}: {len(data)} bytes")
    time.sleep(0.2)

for photo_id in remote_ids:
    html = re.sub(
        rf'https://images\.unsplash\.com/{re.escape(photo_id)}[^" )>]*',
        f"../assets/media/information-portal/photos/{photo_id}.jpg",
        html
    )
page.write_text(html, encoding="utf-8")
print(f"Verified {len(photo_ids)} local photo assets.")
