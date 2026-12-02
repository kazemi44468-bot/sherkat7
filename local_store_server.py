#!/usr/bin/env python3
"""Local JSON-file storage and static server for Sherkat 7."""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from urllib.parse import urlparse, parse_qs
import json, threading, os

ROOT = Path(__file__).resolve().parent
DATA_DIR = ROOT / "local-data"
DATA_FILE = DATA_DIR / "registry.json"
LOCK = threading.RLock()

def load_db():
    if not DATA_FILE.exists():
        return {}
    try:
        return json.loads(DATA_FILE.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError):
        return {}

def save_db(data):
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    temp = DATA_FILE.with_suffix(".tmp")
    temp.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    os.replace(temp, DATA_FILE)

class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def send_json(self, status, payload):
        raw = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(raw)

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == "/__localdb":
            key = parse_qs(parsed.query).get("key", [""])[0]
            with LOCK:
                value = load_db().get(key)
            self.send_json(200, {"value": value})
            return
        if parsed.path == "/__health":
            self.send_json(200, {"ok": True, "storage": "local-data/registry.json"})
            return
        super().do_GET()

    def do_POST(self):
        if urlparse(self.path).path != "/__localdb":
            self.send_error(404)
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
            payload = json.loads(self.rfile.read(length).decode("utf-8"))
            key = payload.get("key")
            if not isinstance(key, str) or not key:
                self.send_json(400, {"error": "invalid key"})
                return
            with LOCK:
                db = load_db()
                if payload.get("remove"):
                    db.pop(key, None)
                else:
                    value = payload.get("value")
                    if not isinstance(value, str):
                        self.send_json(400, {"error": "value must be a string"})
                        return
                    db[key] = value
                save_db(db)
            self.send_json(200, {"ok": True})
        except (ValueError, OSError, json.JSONDecodeError) as exc:
            self.send_json(500, {"error": str(exc)})

    def log_message(self, fmt, *args):
        if self.path.startswith("/__localdb"):
            return
        super().log_message(fmt, *args)

if __name__ == "__main__":
    os.chdir(ROOT)
    DATA_DIR.mkdir(exist_ok=True)
    server = ThreadingHTTPServer(("127.0.0.1", 8765), Handler)
    print("Sherkat 7 local server: http://127.0.0.1:8765/pages/actions/")
    print("Data file: " + str(DATA_FILE))
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()
