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
      "AI Agent Orchestration",
      "MCP (표준 도구 연결)",
      "Agent Skills (68종)",
      "Harness Engineering",
      "Multi-LLM · Multimodal",
      "Context & RAG (FTS5)",
      "Python",
      "Playwright",
      "FastAPI",
      "SQLite",
      "Oracle Cloud (ARM64)",
      "Nginx · HTTPS",
      "Linux Cron · Systemd",
      "Hermes Agent",
      "Discord Bot Gateway",
      "Gemini · OpenAI API",
      "Blogger · YouTube API",
      "OAuth2 · Tkinter GUI"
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
    "title": "두뇌(멀티 AI) · 표준 연결(MCP) · 스킬 · 안전장치(하네스) 통합 구조",
    "subtitle": "어려운 개발 용어 대신, AI가 어떻게 내 앱과 연결되어 실수·한도 걱정 없이 끝까지 일하는지 핵심 구조로 보여드립니다.",
    "flow": [
      {
        "badge": "01 · 두뇌 & 감각",
        "metaphor": "멀티 LLM · 멀티모달",
        "title": "지휘 · 자동 전환 (오케스트레이션)",
        "desc": "글·이미지·영상을 함께 보고(멀티모달), 여러 AI 두뇌를 역할별로 지휘하며 한도 초과 시 즉시 다른 키·모델로 이어갑니다."
      },
      {
        "badge": "02 · MCP 연결 규격",
        "metaphor": "USB-C 표준 커넥터",
        "title": "외부 도구·앱 직접 연결",
        "desc": "AI가 채팅창에만 갇히지 않고 GitHub·노션·워드프레스·DB 같은 외부 도구를 표준 규격(MCP)으로 안전하게 꽂아 조작합니다."
      },
      {
        "badge": "03 · 에이전트 & 스킬",
        "metaphor": "일하는 직원 + 업무 매뉴얼",
        "title": "자율 루프 · 장기 기억(Context)",
        "desc": "에이전트가 내 자료 기억(RAG/컨텍스트)과 68개 모듈형 업무 매뉴얼(Agent Skills)을 꺼내 써서 작업부터 발행까지 끝냅니다."
      },
      {
        "badge": "04 · 하네스 엔지니어링",
        "metaphor": "야생마 제어용 안전벨트",
        "title": "폭주 차단 · 오류 복구 · 백업",
        "desc": "모델 바깥에서 비용 폭주·중복 실행·저품질 결과를 중간 검수해 막고, 장시간 작업 중단 시 복구·매일 DB 백업까지 수행합니다."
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
        "role": "에이전트 · Skills 68",
        "title": "원격 AI 에이전트 관제 (Hermes)",
        "plain": "디스코드로 한 줄만 시키면 일하는 AI 직원이 과거 문맥(Context/RAG)을 찾아보고 68개 업무 스킬 중 알맞은 매뉴얼로 실행합니다.",
        "specs": [
          "Hermes Gateway (Discord 상시 연결)",
          "18개 분야 68개 Agent Skills",
          "장기 기억 저장 + FTS5 문맥 검색(RAG)",
          "무한루프·중복응답 방지 가드레일",
          "원격 크론 스케줄 & 상태 알림"
        ]
      },
      {
        "icon": "🔌",
        "role": "표준 커넥터 · MCP",
        "title": "외부 서비스 표준 연결 (MCP 4종)",
        "plain": "USB-C처럼 어떤 AI 모델에도 외부 앱(GitHub·노션·워드프레스·상품 플랫폼)을 표준 규격(MCP)으로 바로 꽂아 자동화합니다.",
        "specs": [
          "GitHub MCP (코드 커밋 · Pages 배포)",
          "Notion MCP (문서 · DB 자동화)",
          "WordPress MCP (블로그 발행 연동)",
          "Gumroad MCP (디지털 상품 연동)"
        ]
      },
      {
        "icon": "🛡️",
        "role": "안전 제어 · 하네스",
        "title": "AI 하네스 엔지니어링 & 자동 복구",
        "plain": "AI가 비용을 과다 사용하거나 엉뚱한 결과를 올리지 못하게 바깥에서 제어·검수·복구하고 매일 새벽 자동으로 백업합니다.",
        "specs": [
          "Multi-LLM 오케스트레이션 + 비용 잠금",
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
        "term": "멀티모달 (Multimodal)",
        "analogy": "AI의 눈과 귀",
        "desc": "글자만 읽는 것이 아니라 이미지·화면 스크린샷·영상·음성까지 동시에 보고 이해하는 능력입니다."
      },
      {
        "term": "오케스트레이션 · Multi-LLM",
        "analogy": "두뇌 지휘 & 자동 교체",
        "desc": "작업 성격에 맞춰 여러 AI 모델을 역할별로 지휘하고, 한도 초과(429) 시 0.1초 만에 다른 키·모델로 전환합니다."
      },
      {
        "term": "MCP (Model Context Protocol)",
        "analogy": "외부 도구 연결 USB-C",
        "desc": "AI가 GitHub·노션·워드프레스·DB 같은 외부 앱과 데이터에 직접 연결해 조작하도록 통일한 표준 연결 규격입니다."
      },
      {
        "term": "Agent Skills (에이전트 스킬)",
        "analogy": "재사용 업무 매뉴얼",
        "desc": "특정 업무를 어떤 순서·규칙으로 처리할지 정리해 둔 모듈형 매뉴얼 패키지입니다. (현재 68개 스킬 운용)"
      },
      {
        "term": "AI 에이전트 (Agent Loop)",
        "analogy": "스스로 일하는 직원",
        "desc": "한 번 답하고 끝나는 챗봇과 달리, 목표가 달성될 때까지 생각 → 도구 호출(MCP) → 결과 확인 루프를 스스로 돕니다."
      },
      {
        "term": "AI 하네스 (Harness Engineering)",
        "analogy": "폭주를 막는 마구 · 안전장치",
        "desc": "AI 모델 바깥에서 비용 제한·중복 차단·품질 검수(SEO/FFprobe)·장애 복구·DB 백업을 강제하는 실행 통제 프레임워크입니다."
      },
      {
        "term": "컨텍스트 엔지니어링",
        "analogy": "정확한 업무 배경 세팅",
        "desc": "AI가 헛다리 짚지 않도록 프롬프트 외에 규칙·프로젝트 상태·과거 기록 등 꼭 필요한 문맥만 골라 넣어주는 설계입니다."
      },
      {
        "term": "RAG & 지식 베이스",
        "analogy": "내 자료 창고 검색",
        "desc": "AI 기억에만 의존하지 않고 내 DB·문서(FTS5 검색 등)를 먼저 조회해 근거 있는 답과 글을 만들게 합니다."
      },
      {
        "term": "프롬프트 엔지니어링",
        "analogy": "일 잘 시키는 지시서",
        "desc": "원하는 형식과 품질이 일정하게 나오도록 AI에게 역할·제약·출력 포맷을 구조화해 지시하는 기술입니다."
      },
      {
        "term": "토큰 & 컨텍스트 윈도우",
        "analogy": "글자 용량 · 작업 책상",
        "desc": "AI가 한 번에 처리할 수 있는 글자량과 과금 단위입니다. 책상이 꽉 차기 전에 요약·DB 저장으로 기억을 유지합니다."
      },
      {
        "term": "할루시네이션 & 추론 모델",
        "analogy": "거짓말 방지 · 깊은 사고",
        "desc": "AI가 없는 사실을 지어내는 현상(환각)을 RAG와 검증 게이트로 막고, 복잡한 설계는 단계별 추론 모델로 풀어냅니다."
      },
      {
        "term": "파인튜닝 · RLHF",
        "analogy": "신입 재교육 · 예절 교육",
        "desc": "모델 자체 가중치를 추가 학습시키는 기법입니다. 실무 자동화에서는 RAG+MCP+Skills+하네스 조합이 더 유연하고 경제적입니다."
      },
      {
        "term": "워크플로우 자동화",
        "analogy": "24시간 컨베이어 벨트",
        "desc": "정해진 순서(수집 → 가공 → 검수 → 예약 발행 → 알림)대로 매일 자동 실행되는 무인 파이프라인입니다."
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
