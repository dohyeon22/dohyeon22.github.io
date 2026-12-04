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
      "id": "monitor-bot",
      "title": "실시간 매물·키워드 감시 & 멀티 알림 봇",
      "description": "중고 매물·가격·공고·재고를 24시간 웹 모니터링하고, 0원 룰 필터와 AI 채점을 거쳐 텔레그램·이메일·디스코드로 즉시 알림을 발송합니다.",
      "price": "기능별 협의",
      "tags": [
        "웹 모니터링",
        "텔레그램·디스코드",
        "AI 채점",
        "중복 차단"
      ]
    },
    {
      "id": "yt-shorts",
      "title": "AI 쇼츠·콘텐츠 자동 생성 파이프라인",
      "description": "주제 입력부터 AI 대본, TTS 음성 합성, FFmpeg 영상 편집·자막 렌더링, 규격 검증 및 예약 발행까지 원스톱 자동화 파이프라인을 구축합니다.",
      "price": "기능별 협의",
      "tags": [
        "AI 대본·TTS",
        "FFmpeg 렌더링",
        "자동 QA",
        "예약 발행"
      ]
    },
    {
      "id": "server-harness",
      "title": "24시간 클라우드 AI 관제 & 보안 하네스 구축",
      "description": "Linux 클라우드 서버 위에 Discord 원격 관제, Multi-LLM 한도 자동 전환, Secret Guard 시크릿 차단 및 자동 백업 체계를 통합 구축합니다.",
      "price": "기능별 협의",
      "tags": [
        "Linux 클라우드",
        "Discord 관제",
        "Secret Guard",
        "AI 하네스"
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
      "title": "실시간 매물·키워드 감시 & 멀티 알림 봇",
      "description": "공개 웹 매물·키워드를 24시간 추적해 노이즈(고장·업자·액세서리)를 1차 컷하고, AI 2단 가치 채점 후 텔레그램·이메일·디스코드로 실시간 알림을 발송하는 외주 특화 모니터링 시스템.",
      "tech": [
        "Python",
        "SQLite",
        "Multi-Alert (Telegram/Email/Discord)",
        "AI 2-Stage Scoring",
        "Responsive Web Demo"
      ],
      "status": "완성",
      "category": "모니터링·알림봇",
      "highlights": [
        "웹 모니터링 + 텔레그램·이메일·디스코드 멀티 채널 실시간 알림 구조",
        "1차 0원 규칙 필터(고장·업자·예산초과 즉시 컷) + 2차 AI 가성비 S/A/B/C 채점",
        "SQLite 원장으로 동일 매물 중복 알림 0% 차단 및 가격 인하 시에만 재알림",
        "비식별 인터랙티브 웹 대시보드 라이브 데모 탑재 (등급 필터·가격/점수 산점도)"
      ],
      "demo_url": "./demos/radar/",
      "repo_url": "https://github.com/dohyeon22",
      "metric": "라이브 웹 데모 · 중복 알림 0%",
      "created_by": "본인 설계·구현",
      "date": "2026-12",
      "screenshots": [
        {
          "label": "라이브 웹 데모 — S/A/B/C 등급 필터 & 산점도",
          "url": "./demos/radar/",
          "emoji": "📊",
          "desc": "브라우저에서 직접 필터링·정렬을 체험할 수 있는 비식별 라이브 대시보드"
        }
      ]
    },
    {
      "id": 2,
      "title": "AI 쇼츠·콘텐츠 자동 생성 파이프라인",
      "description": "주제 입력 → AI 대본 생성 → TTS 음성 합성 → FFmpeg 영상 편집·자막 렌더링 → 규격 QA 및 예약 발행까지 5단계 무인 콘텐츠 생산 아키텍처.",
      "tech": [
        "Python",
        "LLM Script Engine",
        "TTS Synthesis",
        "FFmpeg · FFprobe",
        "Pillow",
        "SQLite"
      ],
      "status": "운영중",
      "category": "콘텐츠자동화",
      "highlights": [
        "5단계 자동화 흐름: 주제 입력 → 대본 생성 → TTS 음성 합성 → 영상 편집/렌더링 → 예약 발행",
        "스토리형·랭킹형·시뮬레이션형 멀티 포맷 템플릿 자동 렌더링",
        "FFprobe 기반 H.264/AAC 1080×1920 규격 자동 QA 및 실패 시 자동 복구",
        "일일 발행 상한 및 대기열 제어로 안전한 다채널 확장 지원"
      ],
      "demo_url": "",
      "repo_url": "https://github.com/dohyeon22",
      "metric": "5단계 무인 렌더링 파이프라인",
      "created_by": "본인 설계·구현",
      "date": "2026-11",
      "screenshots": []
    },
    {
      "id": 3,
      "title": "24시간 클라우드 AI 관제실 & 에이전트 자동화",
      "description": "Linux 클라우드(ARM64) 서버와 Discord 원격 관제를 결합하고, Secret Guard 시크릿 차단·자동 검증·무료 한도 가드레일을 통합한 보안 중심 AI 에이전트 관제 플랫폼.",
      "tech": [
        "Linux (Ubuntu ARM64)",
        "Python",
        "FastAPI",
        "Discord Gateway",
        "SQLite FTS5 RAG",
        "systemd · Nginx HTTPS",
        "Secret Guard"
      ],
      "status": "운영중",
      "category": "클라우드·보안",
      "highlights": [
        "Linux 클라우드 24시간 상시 가동 + Discord 원격 명령·알림 다이어트 관제",
        "배포·동기화 전 Secret Guard 자동 스캔으로 API 키·토큰·민감 경로 유출 0건 차단",
        "Multi-LLM 한도 자동 전환(Failover) + 2진아웃 승격 + 3계층 메모리(Pinned & FTS5 Cold RAG)",
        "클라우드 무료 티어(OCPU·RAM·디스크·트래픽) 자동 감시 및 일일 스냅샷 백업"
      ],
      "demo_url": "https://dohyeon-calc.duckdns.org",
      "repo_url": "https://github.com/dohyeon22",
      "metric": "24h 클라우드 · Secret Guard 보안",
      "created_by": "본인 설계·구현",
      "date": "2026-12",
      "screenshots": []
    },
    {
      "id": 4,
      "title": "카페 브랜드 반응형 웹사이트 샘플 (cafe-brand)",
      "description": "실사 히어로 이미지(hero.png)와 시그니처 메뉴 4종, 매장 철학, 위치·영업시간, 네이버 예약·SNS 버튼을 담은 소상공인용 원클릭 커스텀 정적 웹사이트.",
      "tech": [
        "HTML5",
        "Responsive CSS",
        "Vanilla JS",
        "Static Web",
        "Hero Photography"
      ],
      "status": "완성",
      "category": "웹·외주샘플",
      "highlights": [
        "실사 hero.png 적용 + 외부 CDN·유료 리소스 없는 초고속 정적 웹",
        "시그니처 메뉴 4종·매장 소개·위치·영업시간·예약/인스타 버튼 구성",
        "하단 설정 블록에서 상호·색상·메뉴·링크만 바꾸면 즉시 납품 가능",
        "모바일 1열 자동 재배치 반응형 레이아웃 지원"
      ],
      "demo_url": "./demos/cafe-brand/",
      "repo_url": "https://github.com/dohyeon22",
      "metric": "라이브 웹 데모 · 실사 적용",
      "created_by": "본인 설계·구현",
      "date": "2026-12",
      "screenshots": [
        {
          "label": "카페 브랜드 메인 히어로 실사",
          "url": "./demos/cafe-brand/hero.png",
          "emoji": "☕",
          "desc": "실사 hero.png가 반영된 베이커리·카페 브랜드 소개 페이지"
        }
      ]
    },
    {
      "id": 5,
      "title": "다크 톤 비스트로·다이닝 메뉴판 웹 (bistro-menu)",
      "description": "고급 다크 톤 디자인에 실사 hero.png, 시즌 메뉴판, 공간 안내, 예약 문의 섹션을 결합한 다이닝·바 전용 반응형 브랜드 웹사이트 샘플.",
      "tech": [
        "HTML5",
        "Dark Theme CSS",
        "Vanilla JS",
        "Static Web",
        "Hero Photography"
      ],
      "status": "완성",
      "category": "웹·외주샘플",
      "highlights": [
        "실사 hero.png 기반 다크 톤 비스트로·다이닝 브랜드 무드 구현",
        "시즌 메뉴판·공간 안내·예약 문의 원페이지 반응형 구조",
        "빌드 과정 없이 브라우저 즉시 실행 및 정적 호스팅 원클릭 배포",
        "하단 설정 블록으로 매장 정보·메뉴·예약 링크 간편 교체"
      ],
      "demo_url": "./demos/bistro-menu/",
      "repo_url": "https://github.com/dohyeon22",
      "metric": "라이브 웹 데모 · 다크 다이닝",
      "created_by": "본인 설계·구현",
      "date": "2026-12",
      "screenshots": [
        {
          "label": "비스트로 다이닝 메인 히어로 실사",
          "url": "./demos/bistro-menu/hero.png",
          "emoji": "🍷",
          "desc": "실사 hero.png가 반영된 다크 톤 다이닝·시즌 메뉴판 페이지"
        }
      ]
    },
    {
      "id": 6,
      "title": "폴더 엑셀·CSV 원클릭 취합기 (FolderMerge.exe)",
      "description": "폴더 안 여러 .xlsx/.csv 파일을 한 번에 통합하고 빈 행 및 기준 컬럼 중복을 자동 제거해 통합 데이터·취합 요약 시트로 저장하는 설치 불필요 Windows 단일 EXE 프로그램.",
      "tech": [
        "Python",
        "PyInstaller (.exe)",
        "Tkinter GUI",
        "openpyxl",
        "CSV UTF-8/BOM"
      ],
      "status": "완성",
      "category": "업무자동화",
      "highlights": [
        "Python 설치 없이 바로 실행되는 단일 Windows 실행파일(FolderMerge.exe) 빌드 완료",
        "폴더 내 .xlsx 및 UTF-8/BOM .csv 파일 일괄 병합 + 빈 행·중복 컬럼 자동 정리",
        "결과 파일에 '통합 데이터'와 '취합 요약' 2개 시트 자동 생성",
        "CLI --dry-run 미리보기 모드 및 비개발자용 사용 설명서 포함"
      ],
      "demo_url": "",
      "repo_url": "https://github.com/dohyeon22",
      "metric": "단일 EXE 빌드 완료 (FolderMerge.exe)",
      "created_by": "본인 설계·구현",
      "date": "2026-12",
      "screenshots": []
    }
  ],
  "archived_projects": [
    {
      "id": 101,
      "title": "티스토리 AI 무인 블로그 자동화 & GUI (보관)",
      "category": "블로그자동화",
      "date": "2026-11"
    },
    {
      "id": 102,
      "title": "블로그스팟 24시간 서버 자동화 (보관)",
      "category": "블로그자동화",
      "date": "2026-11"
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
  "last_updated": "2026-12-04",
  "_ai_instructions": "AI 에이전트 등록 규격: projects 배열에 {id(int), title, description, tech(array), status('완성'|'운영중'|'개발중'), category('블로그자동화'|'유튜브자동화'|'AI시스템'|'웹서비스'), highlights(array), demo_url, repo_url, metric, created_by, date('YYYY-MM')} 형식으로 추가하고 data.js 와 projects.json 을 함께 갱신하세요 (또는 portfolio_cli.py add 사용)."
};
