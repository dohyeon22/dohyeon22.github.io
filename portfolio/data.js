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
      "email": "dohyeon2233@naver.com"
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
      "title": "24시간 서버 + 에이전트 · MCP · 하네스 구축",
      "description": "AI가 내 노션·블로그·깃허브를 직접 다루고(MCP), 24시간 대신 일하되(에이전트), 헛돈 쓰거나 오류를 내지 않게 안전장치(하네스)까지 묶어 오라클 클라우드 서버에 구축합니다.",
      "price": "기능별 협의",
      "tags": [
        "AI 에이전트",
        "MCP 연결",
        "AI 하네스",
        "24시간 서버"
      ]
    }
  ],
  "architecture": {
    "title": "두뇌(AI)부터 손발(MCP)·안전장치(하네스)까지 한 번에 연결합니다",
    "subtitle": "어려운 개발 용어 대신, 실제로 내 작업이 어떻게 멈추지 않고 안전하게 돌아가는지 4단계 구조로 보여드립니다.",
    "flow": [
      {
        "badge": "01 · Multi-LLM",
        "metaphor": "막히지 않는 두뇌",
        "title": "다중 AI 모델 자동 전환",
        "desc": "Gemini·GPT 등 상황에 맞는 AI를 고르고, 한도(토큰/429)에 걸려도 다른 키·모델로 끊김 없이 이어갑니다."
      },
      {
        "badge": "02 · MCP 서버",
        "metaphor": "앱과 이어주는 손발",
        "title": "외부 도구 표준 연결",
        "desc": "AI가 글만 쓰지 않고 GitHub·노션·블로그·외부 DB까지 USB 꽂듯 표준 규격(MCP)으로 직접 조작합니다."
      },
      {
        "badge": "03 · AI 에이전트",
        "metaphor": "알아서 일하는 직원",
        "title": "자율 작업 & 장기 기억",
        "desc": "매번 복사·붙여넣기 하지 않아도 자료 검색(RAG)부터 작성·검수·예약 발행까지 순서대로 혼자 처리합니다."
      },
      {
        "badge": "04 · AI 하네스",
        "metaphor": "폭주를 막는 안전벨트",
        "title": "비용·오류 제어 & 백업",
        "desc": "야생마를 제어하는 마구(Harness)처럼 AI의 중복 실행·비용 폭주·잘못된 발행을 중간에서 막고 매일 백업합니다."
      }
    ],
    "pillars": [
      {
        "icon": "☁️",
        "role": "무인 작업실 · 24h",
        "title": "오라클 클라우드 24시간 무인 서버",
        "plain": "내 PC를 꺼도 365일 멈추지 않고 돌아가는 전용 클라우드 작업실과 보안 웹 환경을 직접 구축합니다.",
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
        "role": "자율 직원 · 에이전트",
        "title": "원격 AI 에이전트 관제 (Hermes)",
        "plain": "디스코드로 한 줄만 시키면 일하는 AI 직원이 과거 작업 기억을 찾아보고 68개 스킬 중 알맞은 작업으로 끝냅니다.",
        "specs": [
          "Hermes Gateway (Discord 상시 연결)",
          "18개 분야 68개 모듈형 AI 스킬",
          "장기 기억 저장 + FTS5 문맥 검색(RAG)",
          "무한루프·중복응답 방지 가드레일",
          "원격 크론 스케줄 & 상태 알림"
        ]
      },
      {
        "icon": "🔌",
        "role": "손발 역할 · MCP",
        "title": "외부 서비스 표준 연결 (MCP 4종)",
        "plain": "AI에게 일할 수 있는 손발을 달아줍니다. GitHub 배포, 노션 정리, 워드프레스 발행, 상품 연동까지 직접 처리합니다.",
        "specs": [
          "GitHub MCP (코드 커밋 · Pages 배포)",
          "Notion MCP (문서 · DB 자동화)",
          "WordPress MCP (블로그 발행 연동)",
          "Gumroad MCP (디지털 상품 연동)"
        ]
      },
      {
        "icon": "🛡️",
        "role": "안전장치 · 하네스",
        "title": "AI 하네스 제어 & 무중단 백업",
        "plain": "AI가 비용을 과다 사용하거나 엉뚱한 글을 올리지 못하게 중간에서 검수·차단하고 매일 새벽 자동으로 백업합니다.",
        "specs": [
          "다중 AI 라우팅 + 비용 잠금(Cost Guard)",
          "429 한도 초과 시 자동 쿨다운 전환",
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
    ],
    "glossary": [
      {
        "term": "LLM (거대 언어 모델)",
        "analogy": "AI의 두뇌",
        "desc": "방대한 텍스트를 학습해 글을 쓰고 코드를 짜는 핵심 AI 엔진입니다. (예: Gemini, GPT, Claude)"
      },
      {
        "term": "멀티 LLM 라우팅",
        "analogy": "여러 개의 두뇌",
        "desc": "한 AI만 쓰지 않고 작업에 맞는 모델을 골라 쓰거나, 한도 초과(429) 시 다른 키·모델로 자동 전환합니다."
      },
      {
        "term": "MCP (도구 연결 표준)",
        "analogy": "AI에 달아주는 손발",
        "desc": "AI가 말만 하지 않고 GitHub·노션·워드프레스·DB 같은 외부 앱에 직접 접속해 조작하도록 이어주는 표준 어댑터입니다."
      },
      {
        "term": "AI 에이전트 (Agent)",
        "analogy": "스스로 일하는 직원",
        "desc": "질문만 받는 챗봇과 달리 목표를 주면 검색·도구 호출(MCP)·검수·업로드까지 순서대로 혼자 처리합니다."
      },
      {
        "term": "AI 하네스 (Harness)",
        "analogy": "폭주를 막는 안전장치",
        "desc": "야생마를 다루는 마구처럼 AI가 비용을 낭비하거나 무한 루프·오류 발행을 하지 못하게 제어·검수·백업합니다."
      },
      {
        "term": "RAG & 지식 베이스",
        "analogy": "내 자료 창고 검색",
        "desc": "AI 기억에만 의존하지 않고 내 DB·문서(FTS5 등)를 먼저 찾아본 뒤 근거 있는 답을 만들게 합니다."
      },
      {
        "term": "토큰 & 컨텍스트 윈도우",
        "analogy": "글자 용량 · 책상 크기",
        "desc": "AI가 한 번에 읽고 기억하는 작업 한계량입니다. 넘치면 기억이 끊기므로 요약과 DB 저장이 필요합니다."
      },
      {
        "term": "할루시네이션 (환각)",
        "analogy": "AI의 거짓말 방지",
        "desc": "모르는 내용을 그럴듯하게 지어내는 현상입니다. 자료 검색(RAG)과 중간 검수(하네스)로 차단합니다."
      },
      {
        "term": "프롬프트 엔지니어링",
        "analogy": "업무 지시서 설계",
        "desc": "원하는 형식과 품질이 일정하게 나오도록 AI에게 역할·규칙·출력 규격을 구조화해 전달하는 기술입니다."
      },
      {
        "term": "추론 모델 (Reasoning)",
        "analogy": "단계별 사고 두뇌",
        "desc": "답을 바로 내뱉지 않고 논리적 단계를 먼저 고민한 뒤 복잡한 설계·디버깅을 풀어내는 모델입니다."
      },
      {
        "term": "파인튜닝 · RLHF",
        "analogy": "신입 재교육 · 예절 교육",
        "desc": "모델 자체를 추가 학습시키는 기법입니다. 실무 자동화에서는 RAG+MCP+하네스 조합이 더 유연하고 경제적입니다."
      },
      {
        "term": "워크플로우 자동화",
        "analogy": "24시간 컨베이어 벨트",
        "desc": "수집 → 가공 → 품질 검수 → 예약 발행 → 알림까지 정해진 파이프라인으로 무인 반복 실행합니다."
      }
    ]
  },
  "projects": [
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
      "description": "여러 AI(ChatGPT·Claude·Gemini·Hermes)를 한 작업실에 묶어 외부 앱을 직접 조작하고(MCP 4종), 비용 폭주나 오류 없이 안전하게 협업하도록(하네스) 자동 통제하는 중앙 관제 시스템.",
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
        "디스코드 한 줄 명령 → AI 에이전트가 68개 스킬 중 선택 실행",
        "GitHub·Notion·WordPress·Gumroad 앱 표준 연결(MCP)",
        "한도 초과(429) 자동 전환 · 비용 폭주 차단 · SEO/영상 품질 검수",
        "매일 DB 자동 백업 & 다른 AI 작업 인수인계서(HANDOFF) 생성"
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
  "credentials": {
    "profile": {
      "eyebrow": "🎂 20세 현역 AI 빌더 · 20s-build (김도현)",
      "title": "빠른 실행력에 에이전트·보안 기본기를 더한 20세 빌더",
      "bio": "20대의 속도로 최신 AI 에이전트·MCP·하네스 기술을 직접 실서비스에 적용합니다. 단순 시연이 아니라 24시간 클라우드 서버 가동과 공식 AI·보안 교육 이수를 통해 안정성까지 검증한 시스템을 만듭니다.",
      "chips": [
        "20세 (20s-build)",
        "AI 에이전트 초급·중급 이수",
        "CTF 보안 5대 분야 이수",
        "24시간 클라우드 실운영"
      ]
    },
    "items": [
      {
        "kind": "cert",
        "date": "2026.11.20",
        "title": "에이전틱 기초 중급",
        "issuer": "DACON Education (데이콘)",
        "desc": "멀티 스텝 AI 에이전트 설계 및 자율 실행 워크플로우 기초·중급 과정 이수",
        "tags": [
          "Agentic AI",
          "에이전트 워크플로우",
          "도구 연결"
        ]
      },
      {
        "kind": "cert",
        "date": "2026.11.20",
        "title": "에이전틱 기초 초급",
        "issuer": "DACON Education (데이콘)",
        "desc": "AI 에이전트의 구조와 프롬프트·추론·외부 도구 호출 원리 공식 교육 이수",
        "tags": [
          "LLM Agent",
          "Tool Calling",
          "기초 아키텍처"
        ]
      },
      {
        "kind": "cert",
        "date": "2026.11.20",
        "title": "CTF 해커톤 사전 교육",
        "issuer": "DACON Education (데이콘)",
        "desc": "웹해킹·시스템 해킹·포렌식·리버싱·암호학 등 5대 보안 핵심 분야 사전 교육 이수",
        "tags": [
          "웹해킹",
          "시스템해킹",
          "포렌식",
          "리버싱",
          "암호학"
        ]
      }
    ]
  },
  "last_updated": "2026-12-02",
  "_ai_instructions": "AI 에이전트 등록 규격: projects 배열에 {id(int), title, description, tech(array), status('완성'|'운영중'|'개발중'), category('블로그자동화'|'유튜브자동화'|'AI시스템'|'웹서비스'), highlights(array), demo_url, repo_url, metric, created_by, date('YYYY-MM')} 형식으로 추가하고 data.js 와 projects.json 을 함께 갱신하세요 (또는 portfolio_cli.py add 사용)."
};
