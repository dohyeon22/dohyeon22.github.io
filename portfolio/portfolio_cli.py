#!/usr/bin/env python3
"""
20s-build (dohyeon22) 포트폴리오 관리 + 원클릭 배포 CLI
사용법:
  python portfolio_cli.py list
  python portfolio_cli.py add --title "제목" --category "블로그자동화" --desc "설명" --tech "Python,Playwright" --highlights "성과1,성과2" --sync
  python portfolio_cli.py remove --id 4
  python portfolio_cli.py sync          # 로컬 파일을 GitHub Pages + 오라클 서버에 동시 배포
  python portfolio_cli.py serve         # 로컬 미리보기 서버 실행
"""
import argparse
import base64
import hashlib
import json
import os
import subprocess
import sys
import time
import urllib.error
import urllib.request
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent
JSON_PATH = ROOT / "projects.json"
DATA_JS_PATH = ROOT / "data.js"
GH_OWNER = "dohyeon22"
GH_REPO = "dohyeon22.github.io"
GH_SUBDIR = "portfolio"
SERVER_WEBROOT = "/var/www/dohyeon-calc/portfolio"


def load_data() -> dict:
    return json.loads(JSON_PATH.read_text(encoding="utf-8"))


def save_data(data: dict) -> None:
    data["last_updated"] = datetime.now().strftime("%Y-%m-%d")
    JSON_PATH.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    seed = {k: v for k, v in data.items() if k != "_ai_instructions"}
    DATA_JS_PATH.write_text(
        "window.PORTFOLIO_SEED = " + json.dumps(seed, ensure_ascii=False, indent=2) + ";\n",
        encoding="utf-8",
    )


def get_github_token() -> str:
    tok = os.environ.get("GITHUB_PERSONAL_ACCESS_TOKEN") or os.environ.get("GITHUB_TOKEN") or ""
    if tok:
        return tok.strip()
    # 서버 ~/.hermes/.env 에 저장된 토큰 활용 (필요 시 ssh로 조회)
    try:
        res = subprocess.run(
            ["ssh", "aihub-a1", "grep '^GITHUB_PERSONAL_ACCESS_TOKEN=' ~/.hermes/.env | cut -d= -f2-"],
            capture_output=True, text=True, timeout=15
        )
        if res.returncode == 0 and res.stdout.strip():
            return res.stdout.strip().strip('"').strip("'")
    except Exception:
        pass
    return ""


def gh_put_file(token: str, remote_path: str, local_path: Path, message: str) -> str:
    api_url = f"https://api.github.com/repos/{GH_OWNER}/{GH_REPO}/contents/{remote_path}"
    headers = {
        "Authorization": f"token {token}",
        "User-Agent": "20s-build-portfolio-cli",
        "Accept": "application/vnd.github.v3+json",
    }
    raw = local_path.read_bytes()
    local_sha = hashlib.sha1(f"blob {len(raw)}\0".encode("ascii") + raw).hexdigest()
    sha = None
    try:
        with urllib.request.urlopen(urllib.request.Request(api_url, headers=headers), timeout=15) as r:
            sha = json.loads(r.read().decode()).get("sha")
    except urllib.error.HTTPError as e:
        if e.code != 404:
            raise

    if sha == local_sha:
        return f"unchanged ({remote_path})"

    b64 = base64.b64encode(raw).decode("ascii")
    payload = {"message": message, "content": b64}
    if sha:
        payload["sha"] = sha

    for attempt in range(3):
        req = urllib.request.Request(
            api_url,
            data=json.dumps(payload).encode("utf-8"),
            headers={**headers, "Content-Type": "application/json"},
            method="PUT",
        )
        try:
            with urllib.request.urlopen(req, timeout=20) as r:
                res = json.loads(r.read().decode())
                return res.get("content", {}).get("html_url", remote_path)
        except urllib.error.HTTPError as e:
            if e.code in (500, 502, 503, 504) and attempt < 2:
                time.sleep(1.5 * (attempt + 1))
                continue
            raise


def sync_all() -> None:
    # 1) GitHub Pages (dohyeon22.github.io/portfolio/) 배포
    token = get_github_token()
    if token:
        print("[1/2] GitHub Pages 배포 중...")
        for fname in ["index.html", "style.css", "script.js", "data.js", "projects.json", "README.md", "PORTFOLIO_AI_GUIDE.md"]:
            fp = ROOT / fname
            if fp.exists():
                url = gh_put_file(token, f"{GH_SUBDIR}/{fname}", fp, f"chore(portfolio): sync {fname}")
                print(f"  OK {fname} -> {url}")
        # tools 폴더 업로드
        tools_dir = ROOT / "tools"
        if tools_dir.is_dir():
            tool_files = sorted(tools_dir.glob("*.html"))
            if tool_files:
                print(f"  [tools] {len(tool_files)}개 파일 업로드 중...")
                for tf in tool_files:
                    url = gh_put_file(token, f"{GH_SUBDIR}/tools/{tf.name}", tf, f"chore(tools): sync {tf.name}")
                    print(f"  OK tools/{tf.name} -> {url}")
        print(f"  GitHub Pages URL: https://{GH_OWNER}.github.io/{GH_SUBDIR}/")
    else:
        print("[1/2] GitHub 토큰 없음 - GitHub 동기화 건너뜀")

    # 2) 오라클 서버 Nginx 웹루트(/var/www/dohyeon-calc/portfolio/) 배포
    print("[2/2] 오라클 서버 웹루트 동기화 중...")
    files = [str(ROOT / f) for f in ["index.html", "style.css", "script.js", "data.js", "projects.json"] if (ROOT / f).exists()]
    subprocess.run(["ssh", "aihub-a1", f"sudo mkdir -p {SERVER_WEBROOT} && sudo chown -R ubuntu:ubuntu {SERVER_WEBROOT}"], check=True, timeout=20)
    subprocess.run(["scp", *files, f"aihub-a1:{SERVER_WEBROOT}/"], check=True, timeout=30)
    print(f"  오라클 HTTPS URL: https://dohyeon-calc.duckdns.org/portfolio/")


def cmd_list(_args) -> None:
    data = load_data()
    print(f"최근 업데이트: {data.get('last_updated')} | 총 {len(data.get('projects', []))}개")
    for p in data.get("projects", []):
        print(f"  #{p['id']} [{p['status']}] ({p['category']}) {p['title']} — {', '.join(p.get('tech', []))}")


def cmd_add(args) -> None:
    data = load_data()
    projects = data.setdefault("projects", [])
    next_id = max((int(p.get("id", 0)) for p in projects), default=0) + 1
    item = {
        "id": next_id,
        "title": args.title.strip(),
        "description": args.desc.strip(),
        "tech": [t.strip() for t in args.tech.split(",") if t.strip()] or ["Python", "AI"],
        "status": args.status,
        "category": args.category,
        "highlights": [h.strip() for h in args.highlights.split(",") if h.strip()] or ["구축 완료"],
        "demo_url": args.demo.strip(),
        "repo_url": args.repo.strip() or f"https://github.com/{GH_OWNER}",
        "metric": args.metric.strip(),
        "created_by": args.creator.strip() or "본인 + AI",
        "date": datetime.now().strftime("%Y-%m"),
    }
    projects.insert(0, item)
    save_data(data)
    print(f"포트폴리오 #{next_id} 추가 완료: {item['title']}")
    if args.sync:
        sync_all()


def cmd_remove(args) -> None:
    data = load_data()
    before = len(data.get("projects", []))
    data["projects"] = [p for p in data.get("projects", []) if int(p.get("id", -1)) != args.id]
    if len(data["projects"]) == before:
        print(f"ID #{args.id} 를 찾을 수 없습니다.")
        sys.exit(1)
    save_data(data)
    print(f"ID #{args.id} 삭제 완료")
    if args.sync:
        sync_all()


def cmd_serve(args) -> None:
    import http.server
    import socketserver
    import webbrowser
    os.chdir(ROOT)
    port = args.port
    handler = http.server.SimpleHTTPRequestHandler
    with socketserver.TCPServer(("127.0.0.1", port), handler) as httpd:
        url = f"http://127.0.0.1:{port}/"
        print(f"포트폴리오 로컬 미리보기: {url} (종료: Ctrl+C)")
        webbrowser.open(url)
        httpd.serve_forever()


def main():
    p = argparse.ArgumentParser(description="20s-build 포트폴리오 CLI")
    sub = p.add_subparsers(dest="cmd", required=True)
    sub.add_parser("list")

    ad = sub.add_parser("add")
    ad.add_argument("--title", required=True)
    ad.add_argument("--desc", required=True)
    ad.add_argument("--category", default="블로그자동화")
    ad.add_argument("--status", default="완성", choices=["완성", "운영중", "개발중"])
    ad.add_argument("--tech", default="Python,AI")
    ad.add_argument("--highlights", default="자동화 구현 완료")
    ad.add_argument("--demo", default="")
    ad.add_argument("--repo", default="")
    ad.add_argument("--metric", default="")
    ad.add_argument("--creator", default="본인 + AI")
    ad.add_argument("--sync", action="store_true")

    rm = sub.add_parser("remove")
    rm.add_argument("--id", type=int, required=True)
    rm.add_argument("--sync", action="store_true")

    sy = sub.add_parser("sync")
    sv = sub.add_parser("serve")
    sv.add_argument("--port", type=int, default=8090)

    args = p.parse_args()
    if args.cmd == "list":
        cmd_list(args)
    elif args.cmd == "add":
        cmd_add(args)
    elif args.cmd == "remove":
        cmd_remove(args)
    elif args.cmd == "sync":
        sync_all()
    elif args.cmd == "serve":
        cmd_serve(args)


if __name__ == "__main__":
    main()
