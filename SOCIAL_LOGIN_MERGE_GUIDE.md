# FE123 소셜 로그인(구글/카카오) 코드 병합 가이드

이 프로젝트는 현재 **이메일/비밀번호 로그인 + sessionStorage(`sessionId`) 기반 라우트 가드** 구조입니다.
소셜 로그인 코드를 합칠 때는 아래 순서로 진행하면 충돌을 줄일 수 있습니다.

## 1) 현재 인증 흐름 확인(기준점)

- 로그인 API: `POST /api/auth/login`
- 로그인 성공 저장값: `sessionStorage.sessionId`, `sessionStorage.userId`
- 보호 라우트 체크: `router.beforeEach` 에서 `sessionId` 존재 여부 확인

즉, 소셜 로그인도 최종적으로는 **동일한 저장 포맷(sessionId/userId)** 으로 맞추면 기존 화면들이 그대로 동작합니다.

## 2) 병합 전략 (권장)

### A. 백엔드가 세션 ID를 내려주는 경우(가장 단순)

소셜 로그인 완료 후 백엔드가 아래처럼 응답하도록 맞춥니다.

```json
{
  "data": {
    "sessionId": "...",
    "userId": "..."
  }
}
```

프론트는 기존 로그인과 동일하게 저장:

```js
sessionStorage.setItem('sessionId', response.sessionId)
sessionStorage.setItem('userId', response.userId)
router.push('/dashboard')
```

### B. OAuth 콜백에서 code만 오는 경우

1. 프론트 콜백 라우트(`/auth/callback/google`, `/auth/callback/kakao`) 추가
2. 콜백에서 `code`를 백엔드 교환 API로 전달
3. 백엔드가 `sessionId/userId` 반환
4. 기존과 동일하게 sessionStorage 저장 후 대시보드 이동

## 3) FE123에 실제로 추가할 최소 변경점

### 3-1) `src/api/auth.api.js`에 소셜 관련 API 함수 추가

예시:

- `getGoogleLoginUrl()` 또는 `startGoogleLogin()`
- `getKakaoLoginUrl()` 또는 `startKakaoLogin()`
- `exchangeSocialCode(provider, code, state)`

핵심은 최종 응답을 `login()`과 동일한 형태로 맞추는 것입니다.

### 3-2) `src/views/LoginView.vue`에 소셜 로그인 버튼 추가

- "Google로 로그인"
- "Kakao로 로그인"

버튼 클릭 시:

- 백엔드가 URL을 주는 구조면 `window.location.href = loginUrl`
- 프론트에서 직접 URL 생성 구조면 provider별 authorize URL로 이동

### 3-3) `src/router/index.js`에 콜백 라우트 추가

예시 경로:

- `/auth/callback/google`
- `/auth/callback/kakao`

콜백 컴포넌트에서 `code/state`를 읽고 API 교환 후 `sessionId` 저장.

## 4) 머지 충돌 줄이는 팁

- **원본 로그인(`handleLogin`)은 유지**하고 소셜만 추가 (회귀 위험 감소)
- 인증 저장 키는 반드시 기존 키(`sessionId`, `userId`) 재사용
- 소셜 실패 시도 기존 `error` UI 영역 재사용
- 라우터 가드 로직은 가능하면 변경하지 않기

## 5) 확인 체크리스트

- [ ] 일반 로그인 동작 유지
- [ ] Google 로그인 후 `/dashboard` 이동
- [ ] Kakao 로그인 후 `/dashboard` 이동
- [ ] 새로고침 시 보호 라우트 접근 유지
- [ ] 로그아웃 후 보호 라우트 접근 차단

## 6) 빠른 적용 순서 (실무형)

1. 소셜 콜백 라우트/뷰 먼저 추가
2. `auth.api.js`에 code 교환 함수 추가
3. `LoginView.vue`에 버튼 추가
4. `sessionId` 저장 방식 통일
5. 회귀 테스트(일반 로그인 + 소셜 로그인 + 로그아웃)

---

필요하면 다음 단계로, 위 가이드를 기준으로 바로 적용 가능한 패치(파일별 diff 형태)까지 만들어서 진행하면 됩니다.
