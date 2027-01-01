from flask import Flask, request, jsonify, send_from_directory
from pathlib import Path
import json
from datetime import datetime, timezone

BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = BASE_DIR / "data"
DATA_FILE = DATA_DIR / "messages.json"

app = Flask(__name__, static_folder=str(BASE_DIR), static_url_path="")


def _load_messages():
    if not DATA_FILE.exists():
        return []
    try:
        return json.loads(DATA_FILE.read_text(encoding="utf-8"))
    except Exception:
        return []


def _save_message(entry):
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    messages = _load_messages()
    messages.append(entry)
    DATA_FILE.write_text(json.dumps(messages, indent=2, ensure_ascii=False), encoding="utf-8")


@app.get("/api/health")
def health():
    return jsonify({"status": "ok", "service": "betcesi-backend"})


@app.post("/api/contact")
def contact():
    payload = request.get_json(silent=True) or {}
    name = (payload.get("name") or "").strip()
    message = (payload.get("message") or "").strip()
    email = (payload.get("email") or "").strip()
    phone = (payload.get("phone") or "").strip()

    if not name or not message:
        return jsonify({"ok": False, "error": "Name and message are required."}), 400

    entry = {
        "type": "contact",
        "name": name,
        "message": message,
        "email": email,
        "phone": phone,
        "created_at": datetime.now(timezone.utc).isoformat(),
        "ip": request.headers.get("X-Forwarded-For", request.remote_addr),
    }
    _save_message(entry)
    return jsonify({"ok": True, "message": "Thank you for contacting Beyond Tomorrow Child Education Support Initiative (BETCESI). We have received your message and we shall contact you soon."})


@app.post("/api/donate-interest")
def donate_interest():
    payload = request.get_json(silent=True) or {}
    name = (payload.get("name") or "").strip()
    contact_info = (payload.get("contact") or "").strip()
    pledge = (payload.get("pledge") or "").strip()
    if not name or not contact_info:
        return jsonify({"ok": False, "error": "Name and contact are required."}), 400
    entry = {
        "type": "donation_interest",
        "name": name,
        "contact": contact_info,
        "pledge": pledge,
        "created_at": datetime.now(timezone.utc).isoformat(),
        "ip": request.headers.get("X-Forwarded-For", request.remote_addr),
    }
    _save_message(entry)
    return jsonify({"ok": True, "message": "Thank you for contacting Beyond Tomorrow Child Education Support Initiative (BETCESI). We have received your pledge and we shall contact you soon."})


@app.get("/")
def index():
    return send_from_directory(app.static_folder, "index.html")


@app.get("/<path:path>")
def static_files(path):
    # Prevent serving backend source or stored data
    blocked_prefixes = ("backend/", "data/", ".git/", ".venv/")
    blocked_exact = {"requirements.txt", ".gitignore", "README.md"}
    normalized = path.replace("\\", "/")
    if normalized.startswith(blocked_prefixes) or normalized in blocked_exact or ".." in normalized:
        return jsonify({"error": "Not found"}), 404
    return send_from_directory(app.static_folder, path)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
