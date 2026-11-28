window.PORTFOLIO_SEED = {
  "owner": {
    "name": "20s-build (dohyeon22)",
    "tagline": "AI 자동화로 돈 버는 시스템을 만들고 팝니다",
    "description": "블로그·유튜브·서버 파이프라인과 AI 에이전트 하네스를 직접 설계하고 자동화합니다. 광고 수익화 시스템 구축 및 외주 개발 전문.",
    "contact": {
      "blog": "https://20s-build.tistory.com",
      "github": "https://github.com/dohyeon22",
      "demo": "https://dohyeon-calc.duckdns.org",
      "portfolio_url": "https://dohyeon22.github.io/portfolio/",
      "email": "gimul9999@nate.com"
    },
    "skills": [
      "Python",
      "Playwright",
      "Gemini API",
      "Blogger API v3",
      "YouTube Data API",
      "FastAPI",
      "SQLite",
      "Oracle Cloud (ARM64)",
      "Linux Cron & Nginx",
      "AI Agent Harness",
      "OAuth2",
      "Tkinter GUI"
    ]
  },
  "services": [
    {
      "id": "blog-auto",
      "title": "블로그 완전 자동화 구축",
      "description": "티스토리·블로그스팟 등 키워드 발굴부터 SEO 본문, 썸네일, 예약 발행까지 무인 파이프라인 구축. 애드센스 최적화 구조 포함.",
      "price": "기능별 협의",
      "tags": ["티스토리", "블로그스팟", "애드센스", "SEO"]
    },
    {
      "id": "yt-shorts",
      "title": "유튜브 쇼츠 자동화 파이프라인",
      "description": "AI 대본·이미지·TTS·자막·물리 시뮬레이션 영상 렌더링부터 다채널 예약 업로드까지 자동화.",
      "price": "기능별 협의",
      "tags": ["유튜브쇼츠", "FFmpeg", "AI영상", "자동예약"]
    },
    {
      "id": "server-harness",
      "title": "24시간 서버 + AI 하네스 구축",
      "description": "오라클 클라우드(ARM64) 등 상시 서버에 다중 AI 라우팅, 비용 가드, 헬스체크, 자동 백업 하네스 구축.",
      "price": "기능별 협의",
      "tags": ["Oracle Cloud", "AI Harness", "FastAPI", "Cron"]
    }
  ],
  "projects": [
    {
      "id": 1,
      "title": "티스토리 AI 무인 블로그 자동화 & GUI",
      "description": "Gemini 스트리밍 API + Pillow 썸네일 생성 + Playwright 카카오 세션 유지로 하루 2편 피크타임 자동 예약 발행. 원클릭 Tkinter 대시보드 포함.",
      "tech": ["Python", "Playwright", "Gemini API", "Pillow", "SQLite", "Tkinter"],
      "status": "완성",
      "category": "블로그자동화",
      "highlights": [
        "11:00 / 19:00 KST 피크타임 자동 예약 발행",
        "CTR 최적화 제목·표·FAQ HTML 자동 변주(저품질 회피)",
        "1200x630 썸네일 안전영역 자동 생성",
        "원클릭 GUI 제어판 & 주제 대기열 관리"
      ],
      "demo_url": "https://20s-build.tistory.com",
      "repo_url": "https://github.com/dohyeon22",
      "metric": "무인 예약발행 가동중",
      "created_by": "본인 + Antigravity",
      "date": "2026-11"
    },
    {
      "id": 2,
      "title": "블로그스팟 24시간 서버 자동화",
      "description": "오라클 클라우드 A1 서버에서 Cron으로 하루 2회 자동 실행되는 헤드리스 Blogger API v3 발행 엔진 및 OAuth2 토큰 자동 갱신.",
      "tech": ["Python", "Google Blogger API v3", "OAuth2", "Oracle Cloud", "Cron"],
      "status": "운영중",
      "category": "블로그자동화",
      "highlights": [
        "PC를 꺼도 24시간 서버에서 자동 동작",
        "OAuth2 Refresh Token 자동 갱신",
        "SQLite 대기열 + 발행 로그 추적",
        "유료/무료·대학 크레딧 API 멀티 라우팅 대비"
      ],
      "demo_url": "",
      "repo_url": "https://github.com/dohyeon22",
      "metric": "서버 Cron 연동 완료",
      "created_by": "본인 + Antigravity",
      "date": "2026-11"
    },
    {
      "id": 3,
      "title": "AI-HUB 멀티 모델 하네스 & 서버 관제탑",
      "description": "여러 AI 모델(ChatGPT·Claude·Gemini·Hermes)이 협업해도 깨지지 않도록 프로바이더 쿨다운, 비용 가드, SEO/영상 품질 게이트, DB 스냅샷, 인계 브리프를 자동 관리하는 중앙 하네스.",
      "tech": ["Python", "FastAPI", "SQLite", "Hermes Agent", "Nginx HTTPS", "GitHub MCP"],
      "status": "완성",
      "category": "AI시스템",
      "highlights": [
        "프로바이더 장애 감지·쿨다운 & 비용 폭주 차단",
        "블로그 SEO·HTML 보안 태그 & 쇼츠 FFprobe 검증 게이트",
        "원클릭 시스템 헬스체크(doctor) & AI 인계서 자동 생성",
        "안전 SQLite 스냅샷 백업 & 포트폴리오 자동 동기화"
      ],
      "demo_url": "https://dohyeon-calc.duckdns.org",
      "repo_url": "https://github.com/dohyeon22",
      "metric": "통합 하네스 v2 가동",
      "created_by": "본인 + AI 협업",
      "date": "2026-11"
    },
    {
      "id": 4,
      "title": "유튜브 쇼츠 AI 스튜디오 V4 파이프라인",
      "description": "썰·정보형·물리 시뮬레이션(공 반사) 등 다중 포맷 쇼츠 대본·이미지·TTS·영상을 자동 렌더링하고 유튜브 예약 게시를 지원하는 파이프라인.",
      "tech": ["Python", "YouTube API", "FFmpeg", "Pillow", "SQLite"],
      "status": "운영중",
      "category": "유튜브자동화",
      "highlights": [
        "스토리형·랭킹형·물리 바운스 시뮬레이션 3종 엔진",
        "FFprobe 기반 H.264/AAC 1080x1920 규격 자동 QA",
        "일일 업로드 상한 및 다채널 확장 구조"
      ],
      "demo_url": "",
      "repo_url": "https://github.com/dohyeon22",
      "metric": "V4 렌더링 파이프라인 완성",
      "created_by": "본인 + ChatGPT",
      "date": "2026-11"
    }
  ],
  "last_updated": "2026-11-28"
};
