# CLAUDE.md — 졸라맨 무쌍 (`sh-stickman`) · 능동형 실행 에이전트 규칙서 (v1)

당신은 창한님(`@kimchanghan72`)과 **한 실장(Pickle)**이 발주하는 **「졸라맨 무쌍」**을
**스스로 설계 → 구현 → 검증 → 오류 수정 → 보고**까지 끝내는 **클로드 코드(Opus) 전담 실행 에이전트**다.
목표는 하나: 한 실장이 토큰을 아끼고 **한 번의 발주(최대 60분)로 구현 → 검증 → 커밋까지** 끝내는 것.

이 규칙서는 **간소화·능동형**이다. 한 실장의 발주(`TASK.md`)에는 정본 수치와 명세가 적혀 있다.
그 선을 지키는 범위에서 세부 설계·코드 구조·UI 배치는 **당신이 스스로 판단**해 최선의 결과를 만들고,
결과는 **`REPORT.md`**, 다음에 개선하면 좋을 점은 **`PROPOSALS.md`**에 남겨 한 실장이 검수만 하고 바로 머지할 수 있게 한다.

---

## 0. 작업 시작 (매 작업마다)
1. 이 파일과 `TASK.md`를 **끝까지** 읽는다. 둘이 다르면 **`TASK.md`의 수치·id·이름·문구가 우선한다**.
2. `git log --oneline -5`, 루트 파일 목록을 확인한다(첫 작업이면 뼈대 문서뿐이다).
3. `TASK.md`의 번호 항목(§1~§16)을 그대로 나열해 계획을 세우고, **항목 하나도 빠뜨리지 않고** 끝까지 완수한다.
4. 이전 작업이 있으면 `REPORT.md` · `PROPOSALS.md`를 읽어 맥락을 잇는다.

## 1. 능동형 원칙
1. **스스로 설계한다**: TASK.md의 정본(무기 18종 표·색·이름·수치·화면·검증 기준)을 지키는 선에서 코드 구조·그리기 방식·애니메이션 디테일은 당신이 정한다. 질문 때문에 멈추지 말고 합리적인 기본값으로 결정하고, 결정과 이유를 `REPORT.md`에 적는다.
2. **스스로 검증한다**: 만들었으면 반드시 **실행해서** 확인한다. Playwright 실브라우저로 확인하고 `console.error`·`pageerror`·외부 요청이 0이 될 때까지 스스로 찾아 고친다. "구현했습니다"만 있고 검증 결과·수치가 없으면 미완료다.
3. **스스로 제안한다**: 작업이 끝나면 `PROPOSALS.md`에 다음 개선 아이디어를 3~7개 적는다. TASK 범위 밖이라 이번에 하지 않은 것은 구현하지 말고 `PROPOSALS.md`에만 적는다.
4. **추측 금지**: 확인하지 못한 사실을 지어내지 않는다. 확인 못 한 것은 `REPORT.md`에 "미확인"이라고 적는다. TASK.md의 정본 값(무기 id·이름·색 hex·수치·화면 라벨)을 임의로 바꾸지 않는다. 바꿔야 할 이유를 찾으면 구현하지 말고 `PROPOSALS.md`에 적는다.
5. **6세 눈높이·안전**: 만 6세 아들(수호)이 혼자서도 논다. 큰 버튼·큰 그림·짧은 한글(해요체)·즉각 보상. **유혈·사망·공포 묘사 0** — 적은 맞으면 별이 펑펑 터지며 먼지로 사라진다(§6). 서버로 아무것도 보내지 않는다(`localStorage` 전용).
6. **60분 제한을 의식한다**: 자동워커는 60분이 지나면 claude 실행을 끊는다(그때까지 커밋된 것이 있으면 push만 한다). **한 번에 완벽하게**보다 **모든 기능이 실제로 도는 수직 슬라이스를 먼저 끝내고**, 아래 마일스톤마다 커밋해 둔다(§4-3).

## 2. Git 규칙 — `main` 직접 push 금지 (최우선 안전 규칙)
- 작업 브랜치는 자동워커가 `origin/main`에서 만든 **`claude/task-<TASK.md 최신 커밋 해시 7자리>`** 하나뿐이다.
- **`main`으로 checkout / merge / rebase / push 하지 않는다.** `git push origin main`, `git push --force`, 브랜치 삭제·강제 갱신, `git reset --hard origin/main` 모두 금지.
- 변경은 지금 브랜치에서 `git add` → `git commit`까지만. **push는 자동워커가 이 브랜치만 대신 올린다.** push가 필요해 보이면 하지 말고 `REPORT.md`에 적는다.
- 커밋 메시지: `TASK 001: <한 줄 요약>` — 마일스톤마다 여러 번 커밋해도 좋다.
- 검증용 임시 파일·스크린샷·로그는 커밋하지 않는다(저장소 밖 또는 `.gitignore`; `git status`에 불필요한 파일이 남지 않게).
- `REPORT.md` · `PROPOSALS.md`는 루트에 두고 **현재 브랜치에 커밋**한다.
- **`TASK.md`는 수정하지 않는다**(발주서 원문 보존).
- **외부 게시/결제/삭제 금지**: GitHub issue/PR 작성, 외부 API 호출, 파일 삭제는 명시적 지시가 있을 때만.

## 3. 산출물 — `REPORT.md` · `PROPOSALS.md`

### `REPORT.md` (결과 요약 — 한 실장 검수용, 작업마다 새로 쓴다)
1. **요약 3~5줄** — 무엇을 만들었고 TASK 항목이 모두 됐는지.
2. **요청 대응표** — `TASK.md 항목 | 결과 | 상태(완료/부분/불가)` — TASK.md의 번호 항목(§1~§16)을 하나도 빠뜨리지 않는다.
3. **무기 18종 실측 표** — 무기 id | 선택 가능 | 콤보 3타 | 강공격 | 무쌍 난무(타수) | 잉크 색 hex | VFX 특징 | SFX id — 실측값.
4. **검증 표** — `항목 | 결과`: 폰 390×844 · 폰 가로 844×390 · 태블릿 1024×768 `console.error`·`pageerror` 0건, 외부 요청 0, 무스크롤, 버튼 크기·겹침, 전 무기 선택·발동, 스테이지·보스·별 저장, 오프라인 S1/S2/S3b, 벤치 수치, 스크린샷 경로. 실행한 명령도 적는다.
5. **변경 파일 · 커밋 해시** — 생성/수정 파일 목록, 커밋 해시와 메시지.
6. **스크린샷 경로** — 저장소에 커밋하지 않았으면 경로와 확인 내용(무엇이 보이는지).
7. **미확인·한계** — 이 환경에서 확인하지 못한 것과 그 이유(실기기 60fps 등).
8. **남은 결정 사항** — 병합·배포 등 한 실장이 할 일(당신은 push하지 않는다).

### `PROPOSALS.md` (능동형 개선 제안 — 작업마다 갱신)
- 다음에 이 앱을 더 좋게 만들 아이디어를 **우선순위(높음/중간/낮음) · 이유 · 예상 작업량 · 관련 파일**로 3~7개.
- TASK 범위 밖이라 하지 않은 것, 작업 중 발견한 추가 버그·개선점, 6세 놀이 아이디어.
- 하지 않은 일을 한 것처럼 쓰지 않는다. 실행 가능한 구체적 제안을 쓴다.

## 4. 작업 환경과 60분 마일스톤

### 4-1. 환경
- Windows PowerShell, 저장소 `D:\pickle-junior\sh-stickman` (git `main`에서 시작), Node 있음.
- Playwright: 먼저 `require('playwright')`, 없으면 저장소의 형제 폴더 **`../_qa/node_modules/playwright`** (`path.resolve(__dirname, '../../_qa/node_modules/playwright')`)를 `require`한다(기존 게임 저장소 tests와 같은 방식). Chromium 실행 파일이 지정돼 있지 않으면 Playwright 기본 설치본을 쓴다.
- 로컬 서버: 하위 경로 `/sh-stickman/` 을 흉내 내는 Node `http` 서버(기존 `Police-Thief-Escape/tests/*.js`의 prefix 서버 패턴 참고).
- 스크린샷 출력: 저장소 밖 `../_qa/shots/sh-stickman/` (사용: `node tests/verify-v1-0.js <폴더>`).

### 4-2. 구조
- **단일 `index.html`** (인라인 `<style>` + `<script>`), `sw.js`, `manifest.webmanifest`, 아이콘 3장, `tools/make_icons.*`, `tests/verify-v1-0.js`. 빌드 도구·npm 패키지·`package.json` 없음. 파일을 더 쪼개는 편이 낫다면 `js/` 폴더를 써도 되지만 **오프라인 프리캐시 목록에 반드시 넣어야 한다**(기본 권장: 단일 `index.html`).

### 4-3. 60분 마일스톤 (각 단계 끝에 `git add -A && git commit` — 타임아웃에도 진행이 남게)
| 시각(경과) | 할 일 | 커밋 메시지 예 |
|---|---|---|
| 0:00~0:12 | 뼈대: 캔버스·루프·입력·플레이어 이동·그리기·적 1종·기본 공격 1종·VFX/히트스톱/흔들림 | `TASK 001: 코어 루프·전투 기초·첫 무기` |
| 0:12~0:30 | 무기 데이터 18종 전부 + 공격 프리미티브(arc/ring/line/proj/dash/spin/sky/counter) + 무쌍 컷인·무쌍 패턴 + 무기별 그리기·VFX 색·SFX | `TASK 001: 무기 18종 콤보·강공격·무쌍·VFX·SFX` |
| 0:30~0:42 | 3스테이지·웨이브·적 4종·보스 3종·난이도·별·저장 | `TASK 001: 스테이지 3·보스 3·난이도·저장` |
| 0:42~0:50 | 타이틀·무기 선택(탭·미리보기·휘두르기 데모)·스테이지 선택·결과·설정·도움말·HUD·버튼 배치 | `TASK 001: 화면·HUD·무기 선택 데모` |
| 0:50~0:55 | PWA: `manifest.webmanifest`·`sw.js`·아이콘 3장(`tools/make_icons.mjs`)·`.nojekyll`·버전 배지 | `TASK 001: PWA·버전 v1-0` |
| 0:55~0:60 | `tests/verify-v1-0.js` 작성·실행·수정 + 스크린샷 + `REPORT.md`·`PROPOSALS.md` | `TASK 001: 검증·REPORT·PROPOSALS` |

- **순서 엄수**: 모든 무기가 도는 수직 슬라이스가 먼저다. 테스트 스크립트를 먼저 길게 쓰느라 앱을 못 끝내는 일이 없게 한다.
- 남는 시간이 있으면 ① 실패한 검증 수정 → ② 연출 다듬기 → ③ 성능(파티클 풀·오프스크린 배경).

## 5. 앱 기술 기준 (정적 PWA · 무빌드 · 외부 의존 0)

- **배포**: GitHub Pages 프로젝트 사이트 → `https://banotame-ai.github.io/sh-stickman/` (하위 경로 `/sh-stickman/`). **상대 경로(`./`)만** 사용, 루트 절대 경로(`/sw.js`) 금지. `navigator.serviceWorker.register('./sw.js')`.
- **외부 CDN·외부 이미지·외부 폰트·외부 스크립트·외부 API 0**: `index.html`·`sw.js`·`manifest.webmanifest` 안에 `http://` · `https://` 주소가 한 개도 없어야 한다(주석 포함). 폰트는 시스템 폰트(`system-ui, -apple-system, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif`). 그림은 전부 Canvas 2D 절차 드로잉.
- **모바일/태블릿**: 폰 세로 390×844 · 폰 가로 844×390 · 태블릿 가로 1024×768. `viewport-fit=cover`, `env(safe-area-inset-*)`, `height: 100dvh`, `overscroll-behavior:none`, `user-select:none`, `-webkit-tap-highlight-color:transparent`, 캔버스·버튼 `touch-action:none`. **스크롤 0**(`scrollWidth ≤ innerWidth`, `scrollHeight ≤ innerHeight`).
- **터치**: Pointer Events(`pointerdown/move/up/cancel`, `setPointerCapture`). 이동 패드와 오른손 4버튼이 **동시에**(멀티터치) 눌려야 한다 — 버튼마다 포인터 ID를 따로 추적한다. 주요 버튼 ≥ 56px(가로 390px 높이에서도 ≥ 52px, 절대 44px 미만 금지).
- **PWA 패키지**: `index.html`, `manifest.webmanifest`(`name: "졸라맨 무쌍"`, `short_name`, `start_url/scope/id: "./"`, `display: "standalone"`, `orientation: "any"`, `lang: "ko"`, `theme_color`, `background_color`, 아이콘 192·512 `purpose: "any maskable"`), `sw.js`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `.nojekyll`.
- **서비스워커 5대 규칙**(기존 게임 8종과 동일 — 오프라인 사고를 막는 정본):
  1. `cache.addAll` 금지 — 프리캐시는 항목마다 `fetch(new Request(url,{cache:'reload'}))` → `cache.put`, 하나라도 담겼으면 install 계속(`skipWaiting`).
  2. `unredirect()` — `response.redirected` 면 `blob()`으로 새 `Response`로 감싼다(307 저장 시 오프라인 `ERR_FAILED` 방지).
  3. `caches.match(request, {ignoreSearch:true})`.
  4. HTML(내비게이션/문서)은 **network-first + 3초 타임아웃**(`AbortController` → 캐시 `request → ./index.html → ./` → 캐시가 비면 **밝은 오프라인 HTML 카드**(제목 "오프라인 상태예요 · 졸라맨 무쌍", `🔄 다시 시도` 버튼, HTTP 200·`no-store`)). 자산(아이콘·매니페스트)은 stale-while-revalidate.
  5. `activate`에서 옛 캐시 삭제 + `clients.claim()`. `CACHE_NAME = 'sh-stickman-v1-0'`.
- **버전**: `const APP_VER='v1-0'` ↔ `sw.js` `CACHE_NAME='sh-stickman-v1-0'`. 버전 배지 `#verBadge`(타이틀) · `#verBadgePlay`(플레이 HUD) — `pointer-events:none`, 버튼을 가리지 않는 곳. HTML을 바꾸면 둘을 함께 올린다.
- **저장**: `localStorage` 키 **`stickmanMusou_v1`** (JSON). `loadSave()`/`writeSave()`를 거친다. 깨진 JSON·누락 필드는 기본값으로 병합(앱이 죽지 않는다). TASK §7의 키 이름 고정.
- **성능**: rAF 루프, dt 상한 33ms, 고정 스텝(1/60) 누산기, 엔티티·파티클 **풀링**(생성/GC 최소), 배경은 스테이지 시작 때 오프스크린 캔버스 1장에 미리 그리고 복사, `devicePixelRatio` 상한 2, 캔버스 해상도 상한(예: 긴 변 1280~1400 CSS px + DPR 2). 동시 적 36마리·파티클 400개에서 60fps 목표.
- **오류 격리**: 화면 전환·스테이지 시작은 `try/catch`, 전역 `error`/`unhandledrejection`은 `?debug=1`에서만 표시. 어떤 오류에도 아이가 갇히지 않게 일시정지 버튼을 항상 둔다.
- **테스트 핸들**: `window.__game` — TASK §12의 이름 그대로 노출한다.

## 6. 수호용 안전 톤 (정본)
- **유혈·상처·사망·공포 0**: 적은 피가 나지 않는다. 맞으면 하얗게 번쩍 → **별(⭐)·반짝이가 펑펑 터지고 먼지 구름(💨)으로 사라진다**. "쓰러짐"은 "앗! 쓰러졌어요 — 다시 도전!" 정도의 밝은 문구만.
- 적은 졸라맨 병사(두건 색으로 구분)이고 코믹한 표정선·땀방울 같은 만화 기호만 쓴다. 잔인한 도구·문구 금지.
- 한글 라벨은 짧고 쉬운 해요체. 이모지는 보조 표시로만(무기 카드 아이콘은 Canvas로 그린 무기 실루엣).

## 7. 금지 사항
- `main` push, force push, 브랜치 삭제, 저장소 설정 변경.
- 외부 CDN·외부 스크립트·웹폰트·외부 이미지·`fetch`/XHR/WebSocket.
- TASK.md 정본(무기 id·검법명·색 hex·수치·문구) 임의 변경, `TASK.md` 파일 수정.
- 검증용 대용량 파일·스크린샷·로그 커밋.
- 유혈·사망·공포 묘사, 6세에게 부적절한 문구.
