# 💬 하루톡톡 (HaruTalkTalk)

> AI와 나누는 대화로 하루를 정리하고 감정을 시각화해 주는 감정 일기 웹 서비스<br/>
> React 19 및 Context API 기반의 프론트엔드 애플리케이션 (캡스톤 프로젝트)<br/>
> JWT 인증 및 Bearer 토큰 기반의 비동기 데이터 통신 구현<br/>
> Recharts와 html2canvas를 활용한 감정 데이터 시각화 및 이미지 저장 기능 제공

<div align="center">

![React.js](https://img.shields.io/badge/-ReactJs-61DAFB?logo=react&logoColor=white&style=for-the-badge)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)
![Axios](https://img.shields.io/badge/axios.js-854195?style=for-the-badge&logo=axios&logoColor=5A29E4)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

</div>

> ※ 현재 백엔드 서버가 연동되지 않은 상태라, 일부 화면의 이미지는 임시 로고/목업 이미지로 표시되어 있습니다.

## 📷 프로젝트 소개

### 🗂️ 메인 페이지

<img width="600" alt="메인" src="https://github.com/user-attachments/assets/cc604730-93b2-415f-ba35-dacdc32bd1b8" />
<img width="600" alt="메인 다크" src="https://github.com/user-attachments/assets/d1246d14-c842-4166-900f-ab52f534e43b" />

- **React Router 7** 기반 공통 레이아웃(`Header` / `Outlet` / `Footer`) 구조로 화면 관심사 분리
- 일기 목록 조회 API로 오늘 날짜 기록 유무를 검증해 **하루 1회 기록 제한 안내 모달** 노출
- CSS 변수와 `light-dark()` 속성을 활용한 **라이트/다크 모드** 및 반응형 레이아웃 지원

---

### 🪧 로그인 / 회원가입

<img width="600" alt="로그인" src="https://github.com/user-attachments/assets/46036410-c5db-4d4b-a466-a0feb802ec10" />
<img width="600" alt="회원가입" src="https://github.com/user-attachments/assets/be7ceb9f-6a60-42f5-823e-321e44f2f23b" />

- React Context API (`AuthContext`)와 `localStorage`를 동기화해 새로고침 후에도 로그인 상태 유지
- 회원가입 입력값 유효성 검증 및 로그인 시 발급받은 JWT를 이후 API 요청의 Bearer 헤더에 적용

---

### 🤖 AI 대화형 일기 작성

<img width="600" alt="AI 대화" src="https://github.com/user-attachments/assets/8a2ef2e8-bcf6-4555-96e3-a23d3ccb45fd" />

- 일기 작성 부담을 줄이기 위해 챗봇과 대화하며 하루를 기록하는 인터랙티브 채팅 UI 구현
- 일정 횟수 이상 대화가 오가면 **"대화 완료" 버튼**이 활성화되며, 서버에서 대화 내용을 요약·감정 분석해 일기로 자동 저장

---

### 📅 감정 캘린더

<img width="600" alt="감정 캘린더" src="https://github.com/user-attachments/assets/3deeec3b-39ab-4ab4-aad7-fd982d38247a" />
<img width="600" alt="날짜별 일기" src="https://github.com/user-attachments/assets/6f93af84-8c63-496a-ab12-4af70e80c09c" />

- `react-calendar`를 커스터마이징해 날짜별 가장 비중이 높은 대표 감정을 캘린더 위에 직관적으로 표시
- 날짜 선택 시 해당 일의 일기 요약, 세부 감정 비율, AI 생성 이미지, 전체 대화 내역 조회 가능
- **html2canvas**를 활용해 일기 카드를 고해상도 이미지 파일로 다운로드하는 기능 제공

---

### 📊 감정 분석

<img width="600" alt="월별 감정분석" src="https://github.com/user-attachments/assets/bfc842b5-7ac8-4148-b177-1e79ef373013" />

- **Recharts**를 활용해 월별 6가지 감정(분노·기쁨·불안·당황·슬픔·상처)의 누적 비율을 막대 및 원형 차트로 시각화
- 서버에서 전달받은 6차원 감정 배열 데이터를 가공해 해당 월의 대표 감정 요약 리포트 제공

---

## 🛠️ 기술 스택

| 구분        | 사용 기술                                              |
| ----------- | ------------------------------------------------------ |
| 프레임워크  | React 19, React Router 7, Create React App             |
| 상태 관리   | React Context API (전역 인증 및 토큰 상태 관리)        |
| 데이터 통신 | Axios, Fetch API (REST API, Bearer 토큰 인증)          |
| 시각화 / UI | Recharts, react-calendar, Framer Motion, Font Awesome  |
| 스타일      | CSS3 (페이지·컴포넌트별 분리, CSS 변수 기반 다크모드)  |
| 기타 도구   | html2canvas (일기 이미지 저장), ESLint, Prettier, Yarn |

- **React Context API**: 전역 인증 상태(`AuthContext`)를 관리해 헤더 UI와 보호된 라우트 접근을 일관되게 제어
- **Recharts & react-calendar**: 감정 분석 데이터를 직관적인 차트와 월간 캘린더 UI로 시각화
- **html2canvas**: DOM 요소를 캡처해 사용자가 자신의 감정 일기를 이미지로 소장할 수 있도록 구현

---

## 🔧 트러블슈팅

### 1. Bearer 토큰 인증이 필요한 AI 생성 이미지 렌더링 문제

- **문제**: 서버의 AI 생성 이미지 엔드포인트가 `Authorization: Bearer` 헤더를 요구해 일반 `<img src="URL">` 태그로는 이미지가 로드되지 않았습니다.
- **해결**: Axios로 인증 헤더를 포함해 이미지를 `blob` 형태로 받아온 뒤, `URL.createObjectURL()`로 임시 객체 URL을 생성해 `<img>`에 바인딩하여 해결했습니다.

### 2. 화면 레이아웃에 따라 일기 이미지 저장 결과물이 깨지는 문제

- **문제**: 현재 보고 있는 화면 영역을 `html2canvas`로 바로 캡처할 경우, 브라우저 창 크기나 스크롤 위치에 따라 저장된 이미지 비율이 달라졌습니다.
- **해결**: 실제 화면과 분리된 고정 규격의 이미지 저장 전용 렌더링 영역을 별도로 구성해, 어떤 기기에서 저장해도 일관된 디자인의 일기 이미지를 얻을 수 있도록 개선했습니다.

### 3. 새로고침 시 전역 로그인 상태 초기화 문제

- **문제**: 페이지 새로고침 시 메모리 상의 React Context 상태가 초기화되어 로그인 화면으로 튕기는 현상이 발생했습니다.
- **해결**: `AuthContext` 초기화 시 `localStorage`의 토큰 유무를 즉시 동기화하여 새로고침 시에도 인증 상태가 끊기지 않고 유지되도록 처리했습니다.

---

## 🚀 설치 및 실행 방법

```bash
# 1. 저장소 클론 및 의존성 설치
git clone https://github.com/pepper-sister/haru-talktalk.git
cd haru-talktalk
yarn install

# 2. 개발 서버 실행 → http://localhost:3000
yarn start
```

| 명령어       | 설명                     |
| ------------ | ------------------------ |
| `yarn start` | 개발 서버 실행           |
| `yarn build` | 프로덕션 빌드 (`build/`) |

- Node.js 18 이상 환경을 권장합니다.
- 로그인, AI 대화 요약, 일기 조회 기능은 별도의 백엔드 REST API 서버 연동이 필요합니다.

---

### 💡 배운점

- **인증 아키텍처 이해**: JWT와 Bearer 토큰 기반의 클라이언트 인증 흐름 및 전역 상태 관리(`Context API`) 설계 경험
- **비정형 데이터 시각화**: 6차원 감정 수치 배열을 캘린더와 차트 컴포넌트에 맞게 정제해 직관적인 UX로 풀어내는 역량 강화
- **사용자 중심 UI 디테일**: 다크 모드 지원, 일기 이미지 저장 전용 레이아웃 분리 등 사용자 경험을 높이는 프론트엔드 디테일 구현
