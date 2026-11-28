# 다른 AI가 포트폴리오를 자동 등록·배포하는 방법

ChatGPT, Claude, Gemini, Hermes, Codex 어떤 AI에게 작업이 끝난 뒤 아래 내용만 전달하면 됩니다.

## 1) 로컬 Windows PC에서 등록 + 배포 (한 줄)
```bash
python C:\Users\dohye\Projects\portfolio\portfolio_cli.py add \
  --title "프로젝트 제목" \
  --category "블로그자동화" \
  --status "완성" \
  --desc "무엇을 자동화하고 어떤 수익/효율 효과가 있는지 설명" \
  --tech "Python,Playwright,Gemini API" \
  --highlights "핵심기능1,핵심기능2,핵심기능3" \
  --metric "운영성과 배지(예: 하루 2편 자동발행)" \
  --creator "작업한 AI 이름" \
  --sync
```

## 2) 오라클 서버(Hermes / Codex)에서 등록 + 배포 (한 줄)
```bash
/home/ubuntu/aihub/venv/bin/python3 /home/ubuntu/aihub/core/harness_ctl.py portfolio-add \
  --title "프로젝트 제목" \
  --category "AI시스템" \
  --status "완성" \
  --desc "설명" \
  --tech "Python,FastAPI" \
  --highlights "기능1,기능2" \
  --creator "Hermes" \
  --sync
```

## 3) 가능한 카테고리 / 상태 값
- **category**: `블로그자동화`, `유튜브자동화`, `AI시스템`, `웹서비스`
- **status**: `완성`, `운영중`, `개발중`

## 4) 웹에서 직접 편집하기
- `index.html` 또는 라이브 URL(`https://dohyeon22.github.io/portfolio/` 또는 `https://dohyeon-calc.duckdns.org/portfolio/`) 접속
- 우측 상단 **`⚙ 포폴 관리 / 등록`** 클릭 → 폼 입력 → **`+ 포트폴리오에 즉시 추가`**
- GitHub 토큰을 넣으면 브라우저에서도 바로 GitHub Pages 배포 가능
