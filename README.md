# 🎮 Hybrid Hero (잡캐 키우기 프로젝트 포트폴리오ver)
## 작업 기간 : 2020.03 ~ 2022.01
> ⚠️ **참고사항**: 이 저장소는 포트폴리오 목적으로 **코드만** 포함되어 있습니다.
> 게임 플레이 영상은 [여기서 확인하세요](https://www.youtube.com/watch?v=8SUBMH-tEuU)

## 🎮 프로젝트 개요

- **프로젝트 타입**: 하이브리드 모바일/웹 게임
- **기술 스택**: JavaScript (ES6+), Node.js, Express, Socket.IO, MySQL
- **목적**: 잡캐키우기 개발용
- **주요 특징**: 보안 강화, 모듈화 설계, 환경 변수 관리

## 👨‍💻 개발 참여 내용

### 이 프로젝트에서 담당한 주요 업무 영역:
- 🔧 시스템 설계
- 🎨 UI/UX 구현
- 💻 클라이언트 개발
- 🌐 MORPG 서버 개발
- 🚀 플랫폼 개발
- ⚙️ 운영툴 개발
- 📋 게임 전체 기획

## 🏗️ 프로젝트 구조

```
hybrid-hero-portfolio/
├── Client/                    # 클라이언트 (게임 클라이언트)
│   ├── src/                   # 소스 코드
│   │   ├── main.js           # 새로운 진입점
│   │   ├── core/             # 핵심 시스템
│   │   │   ├── GameStore.js  # 상태 관리
│   │   │   ├── EventBus.js   # 이벤트 시스템
│   │   │   └── ErrorHandler.js # 에러 처리
│   │   ├── utils/            # 유틸리티
│   │   │   └── Logger.js     # 로깅 시스템
│   │   ├── managers/         # 게임 매니저들
│   │   ├── entities/         # 게임 엔티티
│   │   ├── scenes/           # 게임 씬
│   │   ├── ui/               # UI 컴포넌트
│   │   ├── types/            # 타입 정의
│   │   └── constants/        # 상수 정의
│   ├── config/               # 설정 파일
│   ├── assets/               # 게임 에셋
│   ├── tests/                # 테스트
│   └── webpack.*.js          # 빌드 설정
│
└── Server/                    # 서버 (게임 서버)
    ├── src/                   # 소스 코드
    │   ├── server.js         # 새로운 진입점
    │   ├── app.js            # Express 앱 설정
    │   ├── config/           # 설정 관리
    │   │   └── config.js     # 환경별 설정
    │   ├── controllers/      # API 컨트롤러
    │   ├── services/         # 비즈니스 로직
    │   ├── models/           # 데이터 모델
    │   │   └── database.js   # DB 연결 관리
    │   ├── middleware/       # Express 미들웨어
    │   │   └── errorHandler.js # 에러 처리
    │   ├── routes/           # API 라우트
    │   │   ├── index.js      # API v1 라우터
    │   │   └── legacy.js     # 레거시 호환성
    │   └── utils/            # 유틸리티
    │       ├── logger.js     # Winston 로깅
    │       └── encryption.js # 암호화 유틸
    ├── tests/                # 테스트
    ├── logs/                 # 로그 파일
    └── .env.example          # 환경변수 템플릿
```

## 📊 기술 스택

### 클라이언트
- **Core**: JavaScript (ES6+), Webpack
- **Game Engine**: Webgame.js (자체 개발)
- **Network**: Socket.IO Client
- **Build**: Babel, Webpack, Terser
- **Quality**: ESLint, Prettier, Jest

### 서버
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Database**: MySQL2 + Connection Pool
- **Authentication**: JWT + bcrypt
- **Real-time**: Socket.IO
- **Logging**: Winston
- **Security**: Helmet, CORS, Rate Limiting
- **Deployment**: PM2, Docker Ready



---

*이 저장소는 포트폴리오 목적으로 **코드만** 포함되어 있습니다.*
