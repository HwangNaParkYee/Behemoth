# cli quest. (Behemoth)

리눅스 명령어를 브라우저 터미널에서 직접 입력하며 연습하는 온라인 저지, [leviathan](https://github.com/HwangNaParkYee/leviathan)의 프론트엔드입니다.

## 실행

```bash
npm ci
npm run dev
```

API 주소는 `.env`의 `VITE_API_BASE_URL`(끝이 `/api`)에서 읽습니다. 잠깐 다른 서버를 보고 싶다면 실행할 때 덮어쓰면 됩니다.

```bash
VITE_API_BASE_URL=http://localhost:8080/api npm run dev
```

## 구조

| 경로 | 내용 |
|---|---|
| `src/api` | 백엔드 호출. 응답 봉투(`{code, message, data}`) 해제, Bearer 토큰, 토큰 재발급(탭 간 직렬화), 필드 이름 정리 |
| `src/auth` | 로그인 상태(`useAuth`)와 로그인 필요 화면 보호(`RequireAuth`) |
| `src/components/ui` | 버튼, 입력창, 탭, 대화상자, 터미널 같은 공용 UI |
| `src/components/layout` | 헤더, 푸터, 페이지 폭 |
| `src/features` | 화면별 조각(문제, 풀이 화면, 제출, 게시판, 마이페이지, 문제 만들기) |
| `src/pages` | 라우트 단위 화면 |
| `src/lib` | 날짜·숫자 포맷, 난이도, 글자 수 제한 같은 작은 도구 |

화면 규칙(색, 글꼴, 문장 쓰는 법)은 [docs/design-system.md](docs/design-system.md)에 있습니다.

## 백엔드와 맞춰 둔 것

- 인증은 `Authorization: Bearer` 헤더로 보내고, 리프레시 토큰은 HttpOnly 쿠키라서 `/api/reissue`로만 갱신합니다. 서버가 계정마다 리프레시 토큰을 하나만 보관하기 때문에 재발급은 탭끼리 순서를 맞춰 한 번씩만 보냅니다.
- 터미널은 명령어마다 새 셸에서 실행되므로 작업 디렉터리를 클라이언트가 기억했다가 명령 앞에 붙입니다(`src/api/terminal.js`).
- 문자열 컬럼이 255자일 가능성이 높아 입력창에 글자 수를 보여 줍니다. 운영 DB가 다르면 `src/lib/limits.js`만 고치면 됩니다.

## 브랜치

leviathan과 같은 전략을 씁니다. `develop`에서 `feat/LEVI-N`, `fix/…`, `refac/…`, `chore/…` 브랜치를 따서 `develop`으로 PR을 보내고, `develop`이 `main`으로 릴리스됩니다.
