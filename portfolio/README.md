# 20s-build (dohyeon22) AI 자동화 포트폴리오

외주·수익화 증명을 위한 포트폴리오 사이트입니다.
로컬 PC 더블클릭(`포트폴리오_열기.bat`), GitHub Pages, 오라클 서버 Nginx 어느 환경에서나 동일하게 동작합니다.

## 배포 URL
- GitHub Pages: https://dohyeon22.github.io/portfolio/
- 오라클 서버 HTTPS: https://dohyeon-calc.duckdns.org/portfolio/

## 내가 직접 추가 / 수정하기
1. `포트폴리오_열기.bat` (또는 라이브 사이트) 실행 → **`⚙ 포폴 관리 / 등록`** 클릭
2. 프로젝트 추가/삭제 후 GitHub 토큰으로 바로 배포하거나 `portfolio_cli.py sync` 실행

## 다른 AI에게 자동 등록 시키기
`PORTFOLIO_AI_GUIDE.md` 를 참고하세요.
```bash
python C:\Users\dohye\Projects\portfolio\portfolio_cli.py add --title "제목" --category "블로그자동화" --desc "설명" --tech "Python,API" --highlights "성과1,성과2" --sync
```
