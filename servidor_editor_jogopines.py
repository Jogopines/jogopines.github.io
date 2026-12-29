# Servidor local ligero para abrir Editor Jogopines SIN pedir "Autorizar edición".
# Solo escucha en 127.0.0.1 (tu propia computadora).
import json
import mimetypes
import os
import threading
import urllib.parse
import webbrowser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent
PORT = 8765


def safe_path(rel: str) -> Path:
    rel = (rel or "").replace("\\", "/").lstrip("/")
    target = (ROOT / rel).resolve()
    if ROOT != target and ROOT not in target.parents:
        raise ValueError("Ruta fuera de la carpeta del proyecto")
    return target


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def _permitido(self):
        """Rechaza peticiones que vengan de otra página o de otro dominio."""
        hosts = (f"127.0.0.1:{PORT}", f"localhost:{PORT}")
        origen = self.headers.get("Origin")
        sitio = self.headers.get("Sec-Fetch-Site")
        return (
            self.headers.get("Host") in hosts
            and (origen is None or origen in [f"http://{h}" for h in hosts])
            and sitio in (None, "same-origin", "none")
        )

    def _send_json(self, data, status=200):
        body = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path.startswith("/local-api/") and not self._permitido():
            return self._send_json({"error": "Origen no permitido"}, 403)
        if parsed.path == "/local-api/status":
            return self._send_json({"ok": True, "folder": ROOT.name})
        if parsed.path == "/local-api/list":
            qs = urllib.parse.parse_qs(parsed.query)
            try:
                target = safe_path(qs.get("path", [""])[0])
                if not target.is_dir():
                    return self.send_error(404)
                items = [
                    {"name": p.name, "kind": "directory" if p.is_dir() else "file"}
                    for p in sorted(target.iterdir(), key=lambda x: x.name.lower())
                ]
                return self._send_json(items)
            except Exception as exc:
                return self._send_json({"error": str(exc)}, 400)
        if parsed.path == "/local-api/file":
            qs = urllib.parse.parse_qs(parsed.query)
            try:
                target = safe_path(qs.get("path", [""])[0])
                if not target.is_file():
                    return self.send_error(404)
                data = target.read_bytes()
                ctype = mimetypes.guess_type(target.name)[0] or "application/octet-stream"
                self.send_response(200)
                self.send_header("Content-Type", ctype)
                self.send_header("Cache-Control", "no-store")
                self.send_header("Content-Length", str(len(data)))
                self.end_headers()
                self.wfile.write(data)
                return
            except Exception as exc:
                return self._send_json({"error": str(exc)}, 400)
        return super().do_GET()

    def do_POST(self):
        if not self._permitido():
            return self._send_json({"error": "Origen no permitido"}, 403)
        parsed = urllib.parse.urlparse(self.path)
        qs = urllib.parse.parse_qs(parsed.query)
        rel = qs.get("path", [""])[0]
        if parsed.path == "/local-api/mkdir":
            try:
                target = safe_path(rel)
                target.mkdir(parents=True, exist_ok=True)
                return self._send_json({"ok": True})
            except Exception as exc:
                return self._send_json({"error": str(exc)}, 400)
        if parsed.path == "/local-api/file":
            try:
                length = int(self.headers.get("Content-Length", "0"))
                body = self.rfile.read(length)
                target = safe_path(rel)
                target.parent.mkdir(parents=True, exist_ok=True)
                target.write_bytes(body)
                return self._send_json({"ok": True, "bytes": len(body)})
            except Exception as exc:
                return self._send_json({"error": str(exc)}, 400)
        return self.send_error(404)

    def log_message(self, format, *args):
        pass


if __name__ == "__main__":
    os.chdir(ROOT)
    server = ThreadingHTTPServer(("127.0.0.1", PORT), Handler)
    url = f"http://127.0.0.1:{PORT}/editor.html"
    print(f"Editor Jogopines listo en {url}")
    print("Cierra esta ventana cuando termines de editar.")
    threading.Timer(0.6, lambda: webbrowser.open(url)).start()
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
