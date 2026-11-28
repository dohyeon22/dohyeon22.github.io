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
      "FastAPI",
      "SQLite",
      "Oracle Cloud (ARM64)",
      "Nginx · HTTPS",
      "Linux Cron · Systemd",
      "Hermes Agent (68 Skills)",
      "Discord Bot Gateway",
      "MCP (GitHub · Notion · WP · Gumroad)",
      "Multi-LLM Routing",
      "AI Agent Harness",
      "Gemini · OpenAI API",
      "Blogger · YouTube API",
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
      "tags": [
        "티스토리",
        "블로그스팟",
        "애드센스",
        "SEO"
      ]
    },
    {
      "id": "yt-shorts",
      "title": "유튜브 쇼츠 자동화 파이프라인",
      "description": "AI 대본·이미지·TTS·자막·물리 시뮬레이션 영상 렌더링부터 다채널 예약 업로드까지 자동화.",
      "price": "기능별 협의",
      "tags": [
        "유튜브쇼츠",
        "FFmpeg",
        "AI영상",
        "자동예약"
      ]
    },
    {
      "id": "server-harness",
      "title": "24시간 서버 + AI 하네스 구축",
      "description": "오라클 클라우드(ARM64) 등 상시 서버에 디스코드 원격 관제, MCP 연동, 비용 가드, 헬스체크, 자동 백업 하네스 구축.",
      "price": "기능별 협의",
      "tags": [
        "Oracle Cloud",
        "Discord Bot",
        "MCP",
        "AI Harness"
      ]
    }
  ],
  "architecture": {
    "title": "기반 기술 & 24시간 운영 구조",
    "subtitle": "겉으로 보이는 화면 뒤에서 실제로 시스템을 멈추지 않게 받쳐주는 핵심 기술 스택을 알기 쉽게 정리했습니다.",
    "pillars": [
      {
        "icon": "☁️",
        "title": "오라클 클라우드 24시간 무인 서버",
        "plain": "PC를 꺼도 365일 멈추지 않고 돌아가는 전용 리눅스 클라우드 서버와 보안 웹 환경을 직접 구축합니다.",
        "specs": [
          "Oracle Cloud ARM64 (Ubuntu)",
          "Nginx 리버스 프록시",
          "Let's Encrypt SSL (HTTPS)",
          "FastAPI + Uvicorn (/hub/)",
          "systemd · Watchdog 자동 복구"
        ]
      },
      {
        "icon": "💬",
        "title": "디스코드 원격 에이전트 관제 (Hermes)",
        "plain": "외부에서도 디스코드 채팅방에서 명령하면 서버 AI가 68개 모듈형 스킬을 선택해 실행하고 결과를 보고합니다.",
        "specs": [
          "Hermes Gateway (Discord 상시 연결)",
          "18개 분야 68개 모듈형 AI 스킬",
          "Holographic 장기 기억 + FTS5 검색",
          "무한루프·중복응답 방지 가드레일",
          "원격 크론 스케줄 & 상태 알림"
        ]
      },
      {
        "icon": "🔌",
        "title": "외부 서비스 표준 연결 (MCP 4종)",
        "plain": "AI가 코드만 짜는 데 그치지 않고 GitHub 배포, 노션 문서, 워드프레스, 디지털 상품 플랫폼까지 직접 연결합니다.",
        "specs": [
          "GitHub MCP (코드 커밋 · Pages 배포)",
          "Notion MCP (문서 · DB 자동화)",
          "WordPress MCP (블로그 발행 연동)",
          "Gumroad MCP (디지털 상품 연동)"
        ]
      },
      {
        "icon": "🛡️",
        "title": "AI 하네스 안전장치 & 무중단 백업",
        "plain": "AI가 비용을 과다 사용하거나 잘못된 글을 올리지 못하게 중간에서 검수·차단하고 매일 새벽 자동으로 백업합니다.",
        "specs": [
          "다중 AI 라우팅 + 비용 잠금(Cost Guard)",
          "429 장애 쿨다운 · 중복 실행 차단",
          "블로그 SEO·보안 / FFprobe 영상 검증",
          "매일 04:00 SQLite 무결성 핫 스냅샷",
          "다른 AI용 인수인계서(HANDOFF) 자동 생성"
        ]
      }
    ],
    "skill_groups": [
      {
        "name": "수익화 · 콘텐츠 · SNS",
        "items": [
          "aihub-autopilot",
          "aihub-monetize",
          "blog-seo-magnet",
          "social-media",
          "media",
          "creative"
        ]
      },
      {
        "name": "AI 에이전트 · 하네스",
        "items": [
          "autonomous-ai-agents",
          "harness-operations",
          "aihub-master",
          "research",
          "note-taking"
        ]
      },
      {
        "name": "서버 · 개발 · 보안",
        "items": [
          "devops",
          "software-development",
          "security",
          "web",
          "productivity",
          "email",
          "apple"
        ]
      }
    ]
  },
  "projects": [
    {
      "id": 5,
      "title": "AIHUB 24시간 쇼츠 제작 제어판",
      "description": "오라클 서버 독립 제작 대기열과 Windows 제어판. 하루 최대 10편 목표, 20개 원본 시각 실험과 권리 확인된 스토리 소재 처리. 프레임 100개와 로컬 자동 테스트 검증; 서버 무인 실운영 및 공개 업로드는 확인 중.",
      "tech": [
        "Python",
        "FFmpeg",
        "Pillow",
        "SQLite",
        "Linux Cron",
        "Tkinter"
      ],
      "status": "개발중",
      "category": "유튜브자동화",
      "highlights": [
        "20개 독립 시각 실험 설계",
        "하루 최대 10편 슬롯·중복 방지",
        "영상 해시 및 디코딩 검증",
        "기존 블로그·하네스와 분리된 제작 경로"
      ],
      "demo_url": "",
      "repo_url": "https://github.com/dohyeon22",
      "metric": "",
      "created_by": "본인 + ChatGPT",
      "date": "2026-11"
    },
    {
      "id": 1,
      "title": "티스토리 AI 무인 블로그 자동화 & GUI",
      "description": "Gemini 스트리밍 API + Pillow 썸네일 생성 + Playwright 카카오 세션 유지로 하루 2편 피크타임 자동 예약 발행. 원클릭 Tkinter 대시보드 포함.",
      "tech": [
        "Python",
        "Playwright",
        "Gemini API",
        "Pillow",
        "SQLite",
        "Tkinter"
      ],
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
      "date": "2026-11",
      "screenshots": [
        {
          "label": "GUI 대시보드 — 대기열 & 메가버튼",
          "url": "https://i.imgur.com/placeholder1.png",
          "emoji": "🖥️",
          "desc": "티스토리 대시보드: 주제 대기열, 자동완성 버튼, 로그 콘솔"
        },
        {
          "label": "티스토리 블로그 발행 결과",
          "url": "https://20s-build.tistory.com",
          "emoji": "📝",
          "desc": "AI가 자동 생성·발행한 SEO 최적화 블로그 포스트"
        },
        {
          "label": "썸네일 자동 생성 예시",
          "url": "https://i.imgur.com/placeholder2.png",
          "emoji": "🖼️",
          "desc": "Pillow로 1200×630 안전영역 자동 렌더링"
        }
      ]
    },
    {
      "id": 2,
      "title": "블로그스팟 24시간 서버 자동화",
      "description": "오라클 클라우드 A1 서버에서 Cron으로 하루 2회 자동 실행되는 헤드리스 Blogger API v3 발행 엔진 및 OAuth2 토큰 자동 갱신.",
      "tech": [
        "Python",
        "Google Blogger API v3",
        "OAuth2",
        "Oracle Cloud",
        "Cron"
      ],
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
      "date": "2026-11",
      "screenshots": [
        {
          "label": "오라클 서버 Cron 실행 로그",
          "url": "",
          "emoji": "☁️",
          "desc": "PC 없이 24시간 서버에서 자동 발행되는 Cron 출력 로그"
        },
        {
          "label": "Blogger API v3 발행 결과",
          "url": "",
          "emoji": "📰",
          "desc": "OAuth2 자동 갱신 + AI 콘텐츠 → Blogger 발행 완료"
        }
      ]
    },
    {
      "id": 3,
      "title": "AI-HUB 멀티 모델 하네스 & 서버 관제탑",
      "description": "여러 AI 모델(ChatGPT·Claude·Gemini·Hermes)이 협업해도 깨지지 않도록 디스코드 게이트웨이, MCP 4종, 비용 가드, SEO/영상 품질 게이트, DB 스냅샷, 인계 브리프를 자동 관리하는 중앙 하네스.",
      "tech": [
        "Python",
        "FastAPI",
        "SQLite",
        "Hermes Agent",
        "Discord Bot",
        "GitHub MCP",
        "Nginx HTTPS"
      ],
      "status": "완성",
      "category": "AI시스템",
      "highlights": [
        "디스코드 봇 원격 관제 + 68개 모듈형 스킬 실행",
        "GitHub·Notion·WordPress·Gumroad MCP 표준 연동",
        "프로바이더 쿨다운 · 비용 폭주 차단 · SEO/FFprobe 검증",
        "안전 SQLite 스냅샷 백업 & 포트폴리오 자동 동기화"
      ],
      "demo_url": "https://dohyeon-calc.duckdns.org",
      "repo_url": "https://github.com/dohyeon22",
      "metric": "통합 하네스 v2 가동",
      "created_by": "본인 + AI 협업",
      "date": "2026-11",
      "screenshots": [
        {
          "label": "디스코드 Hermes 봇 원격 관제",
          "url": "",
          "emoji": "💬",
          "desc": "디스코드에서 명령 → 68개 스킬 중 선택 실행 → 결과 보고"
        },
        {
          "label": "오라클 서버 대학생 계산기 웹",
          "url": "https://dohyeon-calc.duckdns.org",
          "emoji": "🌐",
          "desc": "24시간 Nginx HTTPS 서버에서 서비스 중인 무료 계산기"
        },
        {
          "label": "MCP 4종 연동 구조",
          "url": "",
          "emoji": "🔌",
          "desc": "GitHub·Notion·WordPress·Gumroad MCP 표준 연결 아키텍처"
        }
      ]
    },
    {
      "id": 4,
      "title": "유튜브 쇼츠 AI 스튜디오 V4 파이프라인",
      "description": "썰·정보형·물리 시뮬레이션(공 반사) 등 다중 포맷 쇼츠 대본·이미지·TTS·영상을 자동 렌더링하고 유튜브 예약 게시를 지원하는 파이프라인.",
      "tech": [
        "Python",
        "YouTube API",
        "FFmpeg",
        "Pillow",
        "SQLite"
      ],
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
      "date": "2026-11",
      "screenshots": [
        {
          "label": "물리 바운스 시뮬레이션 쇼츠",
          "url": "",
          "emoji": "🎬",
          "desc": "공이 실시간으로 튀는 물리 엔진 쇼츠 — Python만으로 렌더링"
        },
        {
          "label": "TOP5 랭킹형 쇼츠 프레임",
          "url": "",
          "emoji": "🏆",
          "desc": "AI 대본 → Pillow 이미지 → FFmpeg 1080×1920 자동 편집"
        },
        {
          "label": "유튜브 예약 게시 파이프라인",
          "url": "",
          "emoji": "📅",
          "desc": "YouTube Data API v3로 자동 예약 업로드 & 상태 추적"
        }
      ]
    }
  ],
  "last_updated": "2026-11-28"
};
