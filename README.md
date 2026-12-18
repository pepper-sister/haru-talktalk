# 하루톡톡

AI 챗봇과 대화하며 하루를 정리하고, 대화 내용을 요약·감정 분석해 캘린더와 차트로 보여주는 감정 일기 웹 서비스입니다.

- **기간**: 2025.03 ~ 2025.06 (캡스톤 프로젝트)
- **역할**: 프론트엔드 (이 저장소는 프론트엔드만 포함. 요약·감정 분석·이미지 생성은 별도 백엔드 서버가 담당)
- **스택**: React 19, React Router v7, Context API, Recharts, react-calendar, html2canvas

> 현재 백엔드 서버가 연결되어 있지 않아 로그인, 대화, 일기 조회는 동작하지 않습니다. 아래 화면은 서버가 동작하던 시기의 캡처입니다.

<br>

## 주요 기능

- **대화로 일기 쓰기**: 챗봇과 대화하고, 3번 이상 주고받으면 활성화되는 "대화 완료" 버튼으로 요약·감정 분석·이미지를 서버에서 생성해 저장. 하루 1회만 작성 가능
- **감정 캘린더**: 날짜마다 가장 비중이 큰 감정을 색으로 표시, 날짜를 누르면 요약·감정 비율·AI 생성 이미지·전체 대화 조회, 일기 카드를 이미지로 저장
- **감정 분석**: 월별 6가지 감정(분노·기쁨·불안·당황·슬픔·상처) 누적 비율을 막대·원형 차트로 표시
- **그 밖에**: 회원가입·로그인(JWT), 라이트/다크 모드, 반응형 레이아웃

<table>
  <tr>
    <td><img alt="메인" src="https://github.com/user-attachments/assets/cc604730-93b2-415f-ba35-dacdc32bd1b8" /></td>
    <td><img alt="AI 대화" src="https://github.com/user-attachments/assets/8a2ef2e8-bcf6-4555-96e3-a23d3ccb45fd" /></td>
  </tr>
  <tr>
    <td><img alt="감정 캘린더" src="https://github.com/user-attachments/assets/3deeec3b-39ab-4ab4-aad7-fd982d38247a" /></td>
    <td><img alt="월별 감정분석" src="https://github.com/user-attachments/assets/bfc842b5-7ac8-4148-b177-1e79ef373013" /></td>
  </tr>
</table>

<details>
<summary>화면 더 보기</summary>

<table>
  <tr>
    <td><img alt="메인 다크" src="https://github.com/user-attachments/assets/d1246d14-c842-4166-900f-ab52f534e43b" /></td>
    <td><img alt="날짜별 일기" src="https://github.com/user-attachments/assets/6f93af84-8c63-496a-ab12-4af70e80c09c" /></td>
  </tr>
  <tr>
    <td><img alt="로그인" src="https://github.com/user-attachments/assets/46036410-c5db-4d4b-a466-a0feb802ec10" /></td>
    <td><img alt="회원가입" src="https://github.com/user-attachments/assets/be7ceb9f-6a60-42f5-823e-321e44f2f23b" /></td>
  </tr>
</table>

</details>

<br>

## 기술 스택

| 기술                 | 어디에 썼는지                                                                     |
| -------------------- | --------------------------------------------------------------------------------- |
| React 19             | 화면 구성. 로그인 여부에 따라 헤더·홈 버튼 동작이 함께 바뀜                       |
| React Router v7      | 5개 페이지가 Header/Footer를 같이 쓰도록 공통 레이아웃을 `App.js`의 `Outlet`에 둠 |
| Context API          | 로그인 여부와 토큰 저장/삭제(`AuthContext`) 하나만 전역으로 관리                  |
| Recharts             | 월별 감정 비율 막대·원형 차트                                                     |
| react-calendar       | 월간 캘린더. 날짜 칸에 대표 감정 색 클래스를 붙여 표시                            |
| html2canvas          | 일기 카드를 PNG로 저장                                                            |
| Framer Motion        | 홈 화면 배경 버블 애니메이션                                                      |

<br>

## 폴더 구조

```
src
├─ pages        # 홈, 대화, 감정(캘린더·분석 탭), 로그인, 회원가입
├─ components   # 모든 페이지가 같이 쓰는 것 (Header, Footer)
├─ contexts     # AuthContext
└─ styles       # 페이지·컴포넌트별 CSS (다크모드는 body 클래스 + CSS 변수)
```

<br>

## 고민하고 해결한 문제

### 1. 인증 헤더가 필요한 이미지가 `<img>`로 안 뜨는 문제

**문제**
캘린더에서 날짜를 눌러도 AI가 만든 이미지가 표시되지 않았습니다.

**원인**
이미지 엔드포인트가 `Authorization: Bearer` 헤더를 요구하는데, `<img src>`는 요청에 헤더를 붙일 수 없어 인증 실패 응답을 받았습니다.

**해결**
`fetch`로 토큰을 담아 이미지를 `blob`으로 받고, `URL.createObjectURL()`로 만든 임시 URL을 `<img>`에 넣었습니다. 받는 동안에는 로딩 표시를 보여줍니다. ([`8478e80`](https://github.com/pepper-sister/haru-talktalk/commit/8478e80))

**아쉬운 점**
`createObjectURL`로 만든 URL을 `revokeObjectURL`로 해제하지 않아, 날짜를 바꿀 때마다 blob이 메모리에 남습니다. 날짜 변경·언마운트 시 해제하도록 고칠 예정입니다.

### 2. 화면 크기에 따라 저장된 일기 이미지가 달라지는 문제

**문제**
보이는 일기 카드를 그대로 `html2canvas`로 캡처했더니 창 크기에 따라 저장된 이미지의 비율과 레이아웃이 달라졌습니다.

**원인**
캡처 대상이 반응형 레이아웃이라 캡처 시점의 화면 너비에 결과가 그대로 따라갔습니다.

**해결**
화면에는 보이지 않는 너비 300px 고정의 저장 전용 영역(`display: none`)을 따로 만들고, 저장 버튼을 누르는 순간에만 보이게 해 캡처한 뒤 다시 숨깁니다. 어떤 기기에서 저장해도 같은 결과가 나옵니다. ([`f4aeff0`](https://github.com/pepper-sister/haru-talktalk/commit/f4aeff0))

### 3. 새로고침하면 로그아웃되는 문제

**문제**
새로고침하면 로그인 상태가 풀려 로그인 화면으로 돌아갔습니다.

**원인**
로그인 여부를 React 상태로만 들고 있어서, 새로고침으로 메모리가 초기화되면 같이 사라졌습니다.

**해결**
토큰을 `localStorage`에도 저장하고, `AuthContext`의 초기값을 `!!localStorage.getItem('token')`으로 정해 첫 렌더부터 로그인 상태가 유지되게 했습니다. 로그인·로그아웃 시에는 상태와 `localStorage`를 같이 갱신합니다.

**아쉬운 점**
`localStorage`의 토큰은 XSS가 생기면 탈취될 수 있습니다. 서버가 `httpOnly` 쿠키를 지원하면 옮기는 쪽이 안전합니다. 또한 토큰 만료는 확인하지 않아, 만료된 토큰이 남아 있어도 로그인 상태로 보입니다.

### 4. 메시지가 두 번씩 전송되는 문제

**문제**
채팅에서 한 번 보낸 메시지가 화면에 두 번 나타났습니다.

**원인**
사용자 메시지를 `setMessages(newMessages)`와 `setMessages(prev => [...prev, userMessage])` 두 번 추가하고 있었습니다.

**해결**
함수형 업데이트 한 번만 남기고 중복 추가를 제거했습니다. ([`0366f8d`](https://github.com/pepper-sister/haru-talktalk/commit/0366f8d))

<details>
<summary>그 밖에 고친 것</summary>

- **감정바 라벨 겹침**: 비중이 9% 미만인 감정은 "기타"로 합치고, 라벨을 위·아래로 번갈아 배치
- **하루 1회 작성 제한**: 홈에서 대화 시작 시 일기 목록 API로 오늘 작성 여부를 확인해 모달 표시 ([`67fbe69`](https://github.com/pepper-sister/haru-talktalk/commit/67fbe69))
- **이벤트 리스너 정리**: `resize` 리스너를 언마운트 시 해제 (감정 캘린더·분석)

</details>

<br>

## 아쉬운 점과 개선 계획

- **API 호출 중복**: `fetch`와 헤더 구성이 페이지마다 흩어져 있고 일기 목록 API를 홈·캘린더·분석에서 각각 호출합니다. `api` 모듈과 커스텀 훅으로 합치고, 데이터를 공유할 계획입니다.
- **라우트 보호 없음**: `/chat`, `/emotion`은 비로그인 상태로 URL에 직접 접근할 수 있습니다. 로그인 확인 후 리다이렉트하는 보호 라우트가 필요합니다.
- **에러·로딩 처리**: 일기 조회·요약 요청이 실패하면 콘솔에만 남고 사용자에게 알리지 않습니다. 요약 실패 시 입력창이 잠긴 채로 남는 문제도 있습니다.
- **큰 컴포넌트**: `calendar.js`(571줄)에 감정바 컴포넌트가 렌더링 함수 안에 정의되어 있어 매 렌더마다 새로 만들어집니다. 분리와 `useMemo` 적용이 필요합니다.

<br>

## 실행 방법

```bash
yarn install
yarn start   # http://localhost:3000
```

로그인, 대화 요약, 일기 조회는 별도의 백엔드 REST API 서버가 필요합니다. 현재는 서버가 종료되어 화면 구성만 확인할 수 있습니다.
