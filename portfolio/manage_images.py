#!/usr/bin/env python3
"""
manage_images.py — 포트폴리오 전용 로컬 스크린샷 관리자 (127.0.0.1:8790, 표준 라이브러리 전용)

기능:
  - 프로젝트 선택 → 스크린샷 드래그&드롭 또는 Ctrl+V 붙여넣기
  - portfolio/screenshots/<project_id>/ 폴더에 자동 저장
  - 기존 스크린샷 삭제 (screenshots/ 내부 파일만 안전 삭제, demos/ 원본 보존)
  - 변경 즉시 projects.json 갱신 + sync_data.py 자동 실행으로 data.js 동기화
"""
from __future__ import annotations

import base64
import hashlib
import json
import mimetypes
import re
import subprocess
import sys
from datetime import datetime
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any, Dict, List
from urllib.parse import unquote, urlparse

BASE_DIR = Path(__file__).resolve().parent
PROJECTS_JSON = BASE_DIR / "projects.json"
SYNC_SCRIPT = BASE_DIR / "sync_data.py"
SCREENSHOTS_DIR = BASE_DIR / "screenshots"
HOST = "127.0.0.1"
PORT = 8790
MAX_BYTES = 10 * 1024 * 1024
ALLOWED_EXTS = {".png", ".jpg", ".jpeg", ".webp", ".gif"}


def load_projects_doc() -> Dict[str, Any]:
    return json.loads(PROJECTS_JSON.read_text(encoding="utf-8"))


def save_and_sync(doc: Dict[str, Any]) -> None:
    PROJECTS_JSON.write_text(json.dumps(doc, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    res = subprocess.run(
        [sys.executable, str(SYNC_SCRIPT)],
        cwd=str(BASE_DIR),
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
    )
    if res.returncode != 0:
        raise RuntimeError(f"sync_data.py 실패: {res.stderr.strip() or res.stdout.strip()}")


def ext_from_mime(mime: str, filename: str = "") -> str:
    ext = Path(filename).suffix.lower() if filename else ""
    if ext in ALLOWED_EXTS:
        return ext
    return {
        "image/png": ".png",
        "image/jpeg": ".jpg",
        "image/jpg": ".jpg",
        "image/webp": ".webp",
        "image/gif": ".gif",
    }.get((mime or "").lower().split(";")[0].strip(), ".png")


HTML_PAGE = """<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>포트폴리오 로컬 사진 관리기 (127.0.0.1:8790)</title>
  <style>
    :root {
      --bg: #ffffff; --surface: #f7f7f8; --border: #e5e7eb;
      --text: #111111; --muted: #6b7280; --accent: #111111; --danger: #dc2626; --ok: #059669;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: "Pretendard", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      background: var(--bg); color: var(--text); line-height: 1.5;
    }
    .wrap { max-width: 1040px; margin: 0 auto; padding: 26px 20px 64px; }
    header {
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
      gap: 12px; padding-bottom: 16px; border-bottom: 1px solid var(--border); margin-bottom: 22px;
    }
    header h1 { font-size: 20px; font-weight: 800; }
    .badge {
      font-size: 12px; font-weight: 700; color: var(--ok);
      background: #ecfdf5; border: 1px solid #a7f3d0; padding: 4px 10px; border-radius: 999px;
    }
    .layout { display: grid; grid-template-columns: 300px 1fr; gap: 22px; align-items: start; }
    @media (max-width: 780px) { .layout { grid-template-columns: 1fr; } }

    .proj-list { display: flex; flex-direction: column; gap: 8px; }
    .proj-btn {
      text-align: left; border: 1px solid var(--border); background: #fff; color: var(--text);
      padding: 12px 14px; border-radius: 10px; cursor: pointer; transition: all .14s;
    }
    .proj-btn:hover { border-color: #111; background: var(--surface); }
    .proj-btn.active { border-color: #111; background: #111; color: #fff; }
    .proj-btn .ptitle { font-size: 13.5px; font-weight: 700; display: block; margin-bottom: 3px; }
    .proj-btn .pmeta { font-size: 11.5px; opacity: 0.72; }

    .panel {
      border: 1px solid var(--border); border-radius: 12px; padding: 18px; background: #fff;
      display: flex; flex-direction: column; gap: 16px;
    }
    .drop-zone {
      border: 2px dashed #cbd5e1; border-radius: 12px; padding: 28px 18px; text-align: center;
      background: var(--surface); cursor: pointer; transition: all .15s;
    }
    .drop-zone:hover, .drop-zone.drag { border-color: #111; background: #eff0f3; }
    .drop-zone strong { display: block; font-size: 15px; margin-bottom: 4px; }
    .drop-zone span { font-size: 12.5px; color: var(--muted); }
    .meta-inputs { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    input {
      width: 100%; padding: 9px 11px; border: 1px solid var(--border); border-radius: 8px;
      font-size: 13px; font-family: inherit; outline: none;
    }
    input:focus { border-color: #111; }

    .shot-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 14px; }
    .shot-card {
      border: 1px solid var(--border); border-radius: 10px; overflow: hidden; background: #fff;
      display: flex; flex-direction: column;
    }
    .shot-card img {
      width: 100%; height: 170px; object-fit: cover; background: var(--surface); display: block;
    }
    .shot-card-body { padding: 10px 12px; display: flex; flex-direction: column; gap: 6px; }
    .shot-card-title { font-size: 13px; font-weight: 700; }
    .shot-card-url { font-size: 11px; color: var(--muted); word-break: break-all; }
    .btn-del {
      margin-top: 4px; border: 1px solid #fecaca; background: #fff; color: var(--danger);
      padding: 6px 10px; border-radius: 7px; font-size: 12px; font-weight: 700; cursor: pointer;
    }
    .btn-del:hover { background: #fef2f2; }
    .toast {
      position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%);
      background: #111; color: #fff; padding: 10px 18px; border-radius: 999px;
      font-size: 13px; font-weight: 600; opacity: 0; pointer-events: none; transition: opacity .2s;
    }
    .toast.show { opacity: 1; }
  </style>
</head>
<body>
  <div class="wrap">
    <header>
      <div>
        <h1>📸 포트폴리오 로컬 사진 관리기</h1>
        <div style="font-size:12.5px;color:var(--muted);margin-top:3px;">
          프로젝트 선택 → 스크린샷 드래그&amp;드롭 또는 <strong>Ctrl+V</strong> → <code>projects.json</code> · <code>data.js</code> 자동 동기화
        </div>
      </div>
      <span class="badge">🔒 127.0.0.1 로컬 전용</span>
    </header>

    <div class="layout">
      <aside class="proj-list" id="projList"></aside>
      <section class="panel">
        <div>
          <h2 id="curProjTitle" style="font-size:16px;font-weight:800;">프로젝트를 선택하세요</h2>
          <div id="curProjMeta" style="font-size:12px;color:var(--muted);margin-top:2px;"></div>
        </div>

        <div class="meta-inputs">
          <input id="inpLabel" type="text" placeholder="사진 제목 (선택, 비우면 파일명 사용)" />
          <input id="inpDesc" type="text" placeholder="사진 설명 (선택)" />
        </div>

        <label class="drop-zone" id="dropZone">
          <input type="file" id="fileInput" accept="image/*" multiple style="display:none;" />
          <strong>스크린샷을 여기로 드래그하거나, 화면 어디서나 Ctrl+V 붙여넣기</strong>
          <span>PNG · JPG · WEBP 지원 · portfolio/screenshots/&lt;project_id&gt;/ 자동 저장</span>
        </label>

        <div>
          <div style="font-size:13px;font-weight:700;margin-bottom:10px;">등록된 실제 스크린샷 (<span id="shotCount">0</span>장)</div>
          <div class="shot-grid" id="shotGrid"></div>
        </div>
      </section>
    </div>
  </div>
  <div class="toast" id="toast"></div>

  <script>
    const state = { projects: [], selectedId: null };
    const $ = (id) => document.getElementById(id);
    const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));

    function toast(msg) {
      const el = $("toast");
      el.textContent = msg;
      el.classList.add("show");
      setTimeout(() => el.classList.remove("show"), 2600);
    }

    async function loadProjects() {
      const res = await fetch("/api/projects");
      const data = await res.json();
      state.projects = data.projects || [];
      if (state.selectedId === null && state.projects.length) {
        state.selectedId = state.projects[0].id;
      }
      render();
    }

    function render() {
      $("projList").innerHTML = state.projects.map((p) => `
        <button type="button" class="proj-btn ${p.id === state.selectedId ? "active" : ""}" onclick="selectProj(${p.id})">
          <span class="ptitle">[#${p.id}] ${esc(p.title)}</span>
          <span class="pmeta">${esc(p.category)} · 사진 ${(p.screenshots || []).length}장</span>
        </button>
      `).join("");

      const cur = state.projects.find((p) => p.id === state.selectedId);
      if (!cur) return;
      $("curProjTitle").textContent = `[#${cur.id}] ${cur.title}`;
      $("curProjMeta").textContent = `저장 폴더: portfolio/screenshots/${cur.id}/`;
      const shots = cur.screenshots || [];
      $("shotCount").textContent = shots.length;

      if (!shots.length) {
        $("shotGrid").innerHTML = `<div style="grid-column:1/-1;color:var(--muted);font-size:13px;padding:24px 0;text-align:center;">등록된 스크린샷이 없습니다. 위 영역에 이미지를 드래그하거나 Ctrl+V로 붙여넣어 보세요.</div>`;
        return;
      }
      $("shotGrid").innerHTML = shots.map((s, idx) => `
        <div class="shot-card">
          <img src="/asset/${encodeURIComponent(s.url.startsWith('./') ? s.url.slice(2) : s.url)}" alt="${esc(s.label)}" />
          <div class="shot-card-body">
            <div class="shot-card-title">${esc(s.label || "스크린샷")}</div>
            <div class="shot-card-url">${esc(s.url)}</div>
            <button type="button" class="btn-del" onclick="deleteShot(${cur.id}, ${idx})">삭제</button>
          </div>
        </div>
      `).join("");
    }

    function selectProj(id) {
      state.selectedId = id;
      render();
    }

    async function uploadFile(file) {
      if (!state.selectedId) return;
      if (!file || !file.type.startsWith("image/")) {
        toast("이미지 파일(PNG/JPG/WEBP)만 업로드할 수 있습니다.");
        return;
      }
      const reader = new FileReader();
      reader.onload = async () => {
        const res = await fetch("/api/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            project_id: state.selectedId,
            filename: file.name || "clipboard.png",
            label: $("inpLabel").value.trim(),
            desc: $("inpDesc").value.trim(),
            data_url: String(reader.result || ""),
          }),
        });
        const data = await res.json();
        if (!res.ok) { toast(data.error || "업로드 실패"); return; }
        $("inpLabel").value = "";
        $("inpDesc").value = "";
        toast("저장 & data.js 자동 동기화 완료!");
        await loadProjects();
      };
      reader.readAsDataURL(file);
    }

    async function deleteShot(projectId, index) {
      if (!confirm("이 스크린샷을 프로젝트에서 삭제할까요?")) return;
      const res = await fetch("/api/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ project_id: projectId, index }),
      });
      const data = await res.json();
      if (!res.ok) { toast(data.error || "삭제 실패"); return; }
      toast("삭제 & data.js 자동 동기화 완료!");
      await loadProjects();
    }

    const dz = $("dropZone");
    $("fileInput").addEventListener("change", (e) => {
      Array.from(e.target.files || []).forEach(uploadFile);
      e.target.value = "";
    });
    dz.addEventListener("dragover", (e) => { e.preventDefault(); dz.classList.add("drag"); });
    dz.addEventListener("dragleave", () => dz.classList.remove("drag"));
    dz.addEventListener("drop", (e) => {
      e.preventDefault();
      dz.classList.remove("drag");
      Array.from(e.dataTransfer.files || []).forEach(uploadFile);
    });
    document.addEventListener("paste", (e) => {
      const items = (e.clipboardData && e.clipboardData.items) || [];
      for (const it of items) {
        if (it.type && it.type.startsWith("image/")) {
          e.preventDefault();
          uploadFile(it.getAsFile());
          return;
        }
      }
    });

    loadProjects();
  </script>
</body>
</html>
"""


class Handler(BaseHTTPRequestHandler):
    def log_message(self, fmt: str, *args: Any) -> None:
        return

    def _send_json(self, code: int, payload: Dict[str, Any]) -> None:
        raw = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def _read_json(self) -> Dict[str, Any]:
        length = int(self.headers.get("Content-Length") or 0)
        if length <= 0 or length > MAX_BYTES * 2:
            raise ValueError("Invalid request body size")
        return json.loads(self.rfile.read(length).decode("utf-8"))

    def do_GET(self) -> None:
        path = urlparse(self.path).path
        if path == "/":
            raw = HTML_PAGE.encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(raw)))
            self.end_headers()
            self.wfile.write(raw)
            return

        if path == "/api/health":
            self._send_json(200, {"status": "ok", "service": "portfolio-image-manager", "port": PORT})
            return

        if path == "/api/projects":
            doc = load_projects_doc()
            self._send_json(200, {"projects": doc.get("projects", [])})
            return

        if path.startswith("/asset/"):
            rel = unquote(path[len("/asset/"):]).lstrip("/\\")
            target = (BASE_DIR / rel).resolve()
            try:
                target.relative_to(BASE_DIR.resolve())
            except ValueError:
                self._send_json(403, {"error": "Forbidden"})
                return
            if not target.is_file():
                self._send_json(404, {"error": "Not found"})
                return
            mime, _ = mimetypes.guess_type(str(target))
            data = target.read_bytes()
            self.send_response(200)
            self.send_header("Content-Type", mime or "application/octet-stream")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)
            return

        self._send_json(404, {"error": "Not found"})

    def do_POST(self) -> None:
        path = urlparse(self.path).path
        try:
            body = self._read_json()
        except Exception as exc:
            self._send_json(400, {"error": str(exc)})
            return

        if path == "/api/upload":
            pid = body.get("project_id")
            data_url = str(body.get("data_url") or "").strip()
            filename = str(body.get("filename") or "screenshot.png").strip()
            label = str(body.get("label") or "").strip()
            desc = str(body.get("desc") or "").strip()

            m = re.match(r"^data:(image/[a-zA-Z0-9.+-]+);base64,(.+)$", data_url, re.DOTALL)
            if not m:
                self._send_json(400, {"error": "유효한 base64 이미지 데이터가 아닙니다."})
                return
            mime, b64 = m.group(1), m.group(2)
            try:
                raw = base64.b64decode(b64, validate=True)
            except Exception:
                self._send_json(400, {"error": "이미지 디코딩 실패"})
                return
            if not raw or len(raw) > MAX_BYTES:
                self._send_json(400, {"error": "이미지 크기는 10MB 이하여야 합니다."})
                return

            doc = load_projects_doc()
            proj = next((p for p in doc.get("projects", []) if str(p.get("id")) == str(pid)), None)
            if not proj:
                self._send_json(404, {"error": "프로젝트를 찾을 수 없습니다."})
                return

            ext = ext_from_mime(mime, filename)
            stamp = datetime.now().strftime("%Y%m%d_%H%M%S")
            short_hash = hashlib.sha256(raw).hexdigest()[:8]
            out_dir = SCREENSHOTS_DIR / str(proj["id"])
            out_dir.mkdir(parents=True, exist_ok=True)
            out_name = f"shot_{stamp}_{short_hash}{ext}"
            (out_dir / out_name).write_bytes(raw)

            rel_url = f"./screenshots/{proj['id']}/{out_name}"
            proj.setdefault("screenshots", []).append(
                {
                    "label": label or Path(filename).stem or "작업 스크린샷",
                    "url": rel_url,
                    "desc": desc,
                }
            )
            save_and_sync(doc)
            self._send_json(200, {"ok": True, "url": rel_url})
            return

        if path == "/api/delete":
            pid = body.get("project_id")
            idx = body.get("index")
            doc = load_projects_doc()
            proj = next((p for p in doc.get("projects", []) if str(p.get("id")) == str(pid)), None)
            if not proj:
                self._send_json(404, {"error": "프로젝트를 찾을 수 없습니다."})
                return
            shots: List[Dict[str, Any]] = proj.get("screenshots", [])
            if not isinstance(idx, int) or idx < 0 or idx >= len(shots):
                self._send_json(400, {"error": "유효하지 않은 인덱스입니다."})
                return

            removed = shots.pop(idx)
            url_str = str(removed.get("url") or "").lstrip("./")
            if url_str.startswith("screenshots/"):
                target = (BASE_DIR / url_str).resolve()
                try:
                    target.relative_to(SCREENSHOTS_DIR.resolve())
                    if target.is_file():
                        target.unlink()
                except Exception:
                    pass

            save_and_sync(doc)
            self._send_json(200, {"ok": True})
            return

        self._send_json(404, {"error": "Not found"})


def main() -> int:
    server = ThreadingHTTPServer((HOST, PORT), Handler)
    print(f"[portfolio-image-manager] Listening on http://{HOST}:{PORT} (Ctrl+C to stop)")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
