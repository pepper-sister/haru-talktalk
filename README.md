# 하루톡톡 (HaruTalkTalk)

## 1. 프로젝트 개요

> **AI와 나누는 대화로 하루를 정리하고, 감정을 시각화해 주는 감정 일기 웹 서비스**

일기를 "써야 한다"는 부담 때문에 기록이 오래 이어지지 못하는 문제에서 출발했습니다.
챗봇과 가볍게 대화하면 대화 내용이 자동으로 요약·감정 분석되어 일기가 완성되고,
쌓인 기록을 캘린더와 차트로 돌아볼 수 있도록 기획했습니다.

- 캡스톤 프로젝트 (프론트엔드 담당)
- 배포 API: 별도 백엔드 서버 (REST API, JWT 인증)

---

## 2. 주요 기능 및 화면 미리보기

> ※ 현재 백엔드 서버가 연동되지 않은 상태라, 일부 화면의 이미지는 임시 로고/목업 이미지로 표시되어 있습니다.

### 2-1. 메인 페이지
서비스 소개와 "하루 기록하기 / 일기 보기" 진입점을 제공합니다. 하루 1회 대화 제한을 두어, 오늘 이미 기록했다면 안내 모달을 띄웁니다. 라이트/다크 모드를 지원합니다.

<img width="600" alt="메인" src="https://github.com/user-attachments/assets/cc604730-93b2-415f-ba35-dacdc32bd1b8" />
<img width="600" alt="메인 다크" src="https://github.com/user-attachments/assets/d1246d14-c842-4166-900f-ab52f534e43b" />


### 2-2. 회원가입 / 로그인
JWT 기반 인증입니다. 입력값 검증 후 가입하며, 로그인 시 토큰을 저장해 이후 API 요청에 사용합니다.

<img width="600" alt="로그인" src="https://github.com/user-attachments/assets/46036410-c5db-4d4b-a466-a0feb802ec10" />
<img width="600" alt="회원가입" src="https://github.com/user-attachments/assets/be7ceb9f-6a60-42f5-823e-321e44f2f23b" />


### 2-3. AI 대화형 일기 작성
챗봇과 대화하며 하루를 기록합니다. 일정 횟수 이상 대화하면 "대화 완료" 버튼이 활성화되고, 서버에서 대화를 요약해 일기로 저장합니다.

<img width="600" alt="AI 대화" src="https://github.com/user-attachments/assets/8a2ef2e8-bcf6-4555-96e3-a23d3ccb45fd" />


### 2-4. 감정 캘린더
날짜별로 가장 강한 감정을 캘린더에 표시하고, 날짜를 선택하면 해당 일의 요약·감정 비율·AI 생성 이미지·대화 내용을 볼 수 있습니다. 일기를 이미지로 저장할 수 있습니다.

<img width="600" alt="감정 캘린더" src="https://github.com/user-attachments/assets/3deeec3b-39ab-4ab4-aad7-fd982d38247a" />
<img width="600" alt="날짜별 일기" src="https://github.com/user-attachments/assets/6f93af84-8c63-496a-ab12-4af70e80c09c" />


### 2-5. 감정 분석
월별로 6가지 감정(분노·기쁨·불안·당황·슬픔·상처)의 비율을 막대/원형 차트로 보여주고, 해당 월의 대표 감정을 요약합니다.

<img width="600" alt="월별 감정분석" src="https://github.com/user-attachments/assets/bfc842b5-7ac8-4148-b177-1e79ef373013" />


---

## 3. 기술 스택

| 카테고리 | 기술 |
| --- | --- |
| Frontend | React 19, React Router 7, CSS (페이지별 분리) |
| 상태 관리 | React Context API (인증 상태) |
| 시각화 / UI | Recharts, react-calendar, Framer Motion, Font Awesome |
| 통신 | Fetch API, Axios (REST, Bearer 토큰 인증) |
| 기타 | html2canvas (일기 이미지 저장) |
| 개발 도구 | Create React App, ESLint, Prettier, Yarn |

---

## 4. 폴더 구조

```
src/
├── index.js              # 라우터 설정, AuthProvider 적용
├── App.js                # 공통 레이아웃 (Header / Outlet / Footer)
├── components/
│   ├── header.js         # 로고, 다크모드 토글, 로그인/로그아웃
│   └── footer.js
├── contexts/
│   └── AuthContext.js    # 로그인 상태 및 토큰 관리
├── pages/
│   ├── home.js           # 메인
│   ├── signin.js / signup.js
│   ├── chat.js           # AI 대화 및 일기 저장
│   ├── emotion.js        # 캘린더/분석 탭 컨테이너
│   ├── calendar.js       # 감정 캘린더
│   └── analyze.js        # 월별 감정 분석 차트
├── assets/               # 이미지, 아이콘
└── styles/               # 페이지·컴포넌트별 CSS
```

---

## 5. 핵심 구현 포인트 및 트러블슈팅

- **Context API 기반 인증 관리**
  `AuthContext`에서 토큰을 `localStorage`와 동기화해 새로고침 후에도 로그인이 유지됩니다. 헤더 버튼, 페이지 접근 제어가 하나의 상태를 공유합니다.
- **하루 1회 기록 제한**
  일기 목록 API로 오늘 날짜의 기록 유무를 비교해 대화 진입 전에 안내 모달을 노출합니다.
- **감정 데이터 시각화**
  서버가 주는 6차원 감정 배열을 라벨/비율로 변환해 캘린더(대표 감정)와 Recharts 차트(월간 합산 비율)에 재사용했습니다.
- **인증이 필요한 이미지 처리**
  이미지 API가 Bearer 토큰을 요구해 `<img src>`로 직접 불러올 수 없었습니다. `blob`으로 받아 `URL.createObjectURL`로 변환해 해결했습니다.
- **일기 이미지 저장**
  html2canvas로 화면 일부를 캡처해 이미지로 저장합니다. 저장용 영역을 별도로 렌더링해 화면 레이아웃과 무관하게 결과물이 일정하도록 했습니다.
- **반응형 / 다크 모드**
  CSS 변수와 `light-dark()`로 테마 색상을 관리하고, 반응형 폰트 크기를 적용했습니다.

---

## 6. 설치 및 실행 방법

```bash
# 1. 저장소 클론
git clone https://github.com/<계정>/haru-talktalk.git
cd haru-talktalk

# 2. 의존성 설치
yarn install

# 3. 개발 서버 실행 (http://localhost:3000)
yarn start

# 4. 프로덕션 빌드
yarn build
```

- Node.js 18 이상을 권장합니다.
- 로그인·대화·일기 조회는 백엔드 API 서버가 필요합니다.
