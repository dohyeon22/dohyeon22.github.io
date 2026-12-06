window.PORTFOLIO_SEED = {
  "owner": {
    "name": "도플로우 (DoFlow)",
    "tagline": "반복 업무의 흐름을 원클릭으로 바꾸는 실무 자동화 · 모니터링 봇 스튜디오",
    "description": "매일 1시간 걸리는 매물 검색·엑셀 정산을 원클릭 프로그램(.exe)과 24시간 클라우드 봇으로 10초 만에 끝내드립니다.",
    "contact": {
      "kakao_openchat": "https://open.kakao.com/o/sscR9h0i",
      "kmong": "https://kmong.com/@AIHUB자동화",
      "email": "dohyeon2233@naver.com",
      "demo": "./demos/radar/"
    },
    "skills": [
      "Python",
      "Playwright",
      "FastAPI",
      "SQLite · FTS5",
      "PyInstaller (.exe)",
      "openpyxl",
      "FFmpeg · FFprobe",
      "Oracle Cloud (ARM64)",
      "Nginx · systemd",
      "MCP",
      "Secret Guard",
      "Telegram · Discord Bot"
    ]
  },
  "showcase": [
    {
      "id": "radar-bot",
      "title": "실시간 매물 감시 알림 봇",
      "gif_path": "./assets/demos/radar-bot.gif",
      "demo_url": "./demos/radar/",
      "summary": "업자·고장품·액세서리를 1차로 걸러내고 시세보다 저렴한 매물만 10초 안에 텔레그램·디스코드·이메일로 알립니다."
    },
    {
      "id": "excel-merge",
      "title": "엑셀 원클릭 통합 정산기",
      "gif_path": "./assets/demos/excel-merge.gif",
      "demo_url": "./tools/csv-merge-preview/",
      "summary": "폴더 안 여러 .xlsx/.csv 파일을 버튼 한 번으로 병합하고 중복 행 정리·취합 요약 시트까지 생성하는 단일 Windows EXE 프로그램입니다."
    }
  ],
  "projects": [
    {
      "id": 1,
      "title": "실시간 매물·키워드 감시 & 멀티 알림 봇",
      "description": "공개 웹 매물·키워드를 24시간 추적해 노이즈(고장·업자·액세서리)를 1차로 제외하고, 시세 대비 가성비가 높은 매물만 텔레그램·이메일·디스코드로 알리는 모니터링 시스템입니다.",
      "tech": [
        "Python",
        "SQLite",
        "Telegram · Discord · Email",
        "AI 2-Stage Scoring"
      ],
      "status": "완성",
      "category": "모니터링·알림봇",
      "highlights": [
        "1차 0원 규칙 필터로 고장품·업자·예산 초과 매물 즉시 제외",
        "SQLite 원장으로 동일 매물 중복 알림 0건 차단 및 가격 인하 시에만 재알림",
        "등급 필터·가격/점수 산점도를 지원하는 전용 웹 대시보드 데모 제공"
      ],
      "demo_url": "./demos/radar/",
      "metric": "라이브 웹 데모 · 중복 알림 0%",
      "date": "2026-12"
    },
    {
      "id": 2,
      "title": "엑셀·CSV 원클릭 통합 정산기 (FolderMerge.exe)",
      "description": "폴더 안 여러 .xlsx/.csv 파일을 한 번에 합치고 빈 행 및 기준 컬럼 중복을 자동 제거해 통합 데이터·취합 요약 시트로 저장하는 설치 불필요 Windows 단일 EXE 프로그램입니다.",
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
        "파이썬 설치 없이 더블클릭으로 실행되는 Windows 단일 EXE 빌드 완료",
        ".xlsx 및 UTF-8/BOM .csv 일괄 병합 + 빈 행·중복 데이터 자동 정리",
        "통합 데이터와 취합 요약 2개 시트 자동 생성 및 비개발자용 가이드 포함"
      ],
      "demo_url": "./tools/csv-merge-preview/",
      "metric": "단일 Windows EXE 납품",
      "date": "2026-12"
    },
    {
      "id": 3,
      "title": "AI 쇼츠·콘텐츠 5단계 자동 생성 파이프라인",
      "description": "주제 입력부터 AI 대본, TTS 음성 합성, FFmpeg 영상·자막 렌더링, FFprobe 규격 자동 검증 및 예약 발행 대기열 관리까지 연결한 무인 콘텐츠 생산 파이프라인입니다.",
      "tech": [
        "Python",
        "LLM Script Engine",
        "TTS Synthesis",
        "FFmpeg · FFprobe",
        "SQLite"
      ],
      "status": "운영중",
      "category": "콘텐츠자동화",
      "highlights": [
        "주제 입력부터 렌더링·검증까지 5단계 무인 처리",
        "FFprobe 기반 H.264/AAC 1080×1920 규격 자동 검증 및 실패 복구",
        "일일 발행 상한 및 대기열 제어 지원"
      ],
      "demo_url": "",
      "metric": "5단계 무인 렌더링",
      "date": "2026-11"
    },
    {
      "id": 4,
      "title": "24시간 클라우드 원격 관제 시스템",
      "description": "Linux 클라우드(ARM64) 서버에서 자동화 봇을 24시간 가동하고, Discord 원격 관제·Secret Guard 시크릿 차단·일일 DB 백업을 통합 운영하는 관제 환경입니다.",
      "tech": [
        "Linux (Ubuntu ARM64)",
        "Python",
        "FastAPI",
        "Discord Gateway",
        "SQLite FTS5",
        "Nginx HTTPS",
        "Secret Guard"
      ],
      "status": "운영중",
      "category": "클라우드·보안",
      "highlights": [
        "Oracle Cloud ARM64 24시간 무인 가동 및 systemd 자동 복구",
        "배포 전 Secret Guard 자동 스캔으로 API 키·토큰 유출 차단",
        "Multi-LLM 한도 자동 전환 및 매일 04:00 SQLite 스냅샷 백업"
      ],
      "demo_url": "",
      "metric": "24시간 무인 가동 · Secret Guard",
      "date": "2026-12"
    }
  ],
  "credentials": {
    "main_award": {
      "title": "정보보안 해커톤 Top 6 입상",
      "summary": "고객 계정·매출 데이터·API 키를 다루는 자동화 프로그램에 보안 기준과 오류 복구 체계를 적용합니다."
    },
    "education": [
      {
        "date": "2026.11",
        "title": "에이전틱 AI 기초·중급 과정 이수",
        "issuer": "DACON Education"
      },
      {
        "date": "2026.11",
        "title": "CTF 해커톤 사전 교육 (5개 보안 분야)",
        "issuer": "DACON Education"
      }
    ]
  },
  "last_updated": "2026-12-06"
};
