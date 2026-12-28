# ⚔️ 졸라맨 무쌍 (`sh-stickman`)

먹선(墨線) 무협 셀 셰이딩 영웅이 몰려오는 적을 별로 펑! 무찌르는 **아이용 2D 무협 액션 게임**.
중국 무협 15종 · 서양 전설 무구 5종 · 특수 무기 2종 — **무기 22종 · 기술 66가지 · 무쌍 22가지 · 보법 대시 22가지 · 복장 9종**.

- **배포(예정)**: https://banotame-ai.github.io/sh-stickman/ (GitHub Pages, 하위 경로 `/sh-stickman/`)
- **버전**: `v2-2` · 서비스워커 캐시 `sh-stickman-v2-2` (TASK 004 인게임 스프라이트 3종 · 검증 `node tests/verify-v2-2.js <스크린샷 폴더>` — 결과는 [`REPORT.md`](REPORT.md))
- **대상 기기**: 태블릿 1024×768 · 폰 390×844 세로 / 844×390 가로 · 60fps 목표
- **기술**: 단일 `index.html`(인라인 CSS+JS, Canvas 2D) · 외부 CDN/폰트/요청 0 · Web Audio 합성 효과음 · `localStorage` 전용 · 오프라인 PWA
- **설치**: 타이틀 `📲 앱 설치` 또는 크롬 `⋮ → 앱 설치` / 삼성 인터넷 `≡ → 현재 페이지 추가 → 홈 화면`

## 조작

| 손 | 내용 |
|---|---|
| 왼손 | **아날로그 조이스틱**(기본) — 기울인 만큼 빠르게. 설정·`#padTgl`로 십자 D-pad 전환 |
| 오른손 6버튼 | ⚔️ 연타(콤보 3타) · 기술 1·2·3(쿨타임 링) · 💨 대시(문파별 **보법**, 무적 0.16초) · 🌟 무쌍 난무 |
| 키보드(테스트) | `WASD`/방향키 · `J` 연타 · `K`/`U`/`I` 기술1/2/3 · `L` 대시 · `Space` 무쌍 · `Esc`/`P` 일시정지 |

## 내용

- **무기 22종**: 구대문파 검법(소림·무당·화산·아미·곤륜·청성·점창·공동·종남)·천마검·청룡도·소림권/각/장·여의봉 / 엑스칼리버·아론다이트·라이온하트·뒤랑달·에아 / 쌍절곤·묠니르 배틀액스. 무기마다 기술 3개(정확한 타수·쿨타임)·무쌍 컷인·보법 이름 글씨·먹선/빛 VFX·3층 효과음.
- **복장 9종**: 기본 도복·화산파·소림 승복·천마 흑포·손오공·아더왕·란슬롯·사자왕·길가메시 — 무기와 자유 조합, 복장별 오라. **천마 흑포·손오공·아더왕은 일러스트 스프라이트(대기·달리기·공격·무쌍 4포즈)**, 나머지 6복장은 먹선 막대기 그림.
- **스테이지 3 + 보스 3**: 달빛 매화 폭포(제공 배경 이미지) → 노을 황야 요새 → 흑야 하늘 성채. 난이도 수호 쉬움(기본, 피격 보조 슬로)·일반·도전.
- **수호용 안전**: 유혈·사망 0 — 맞은 적은 별과 먼지로 사라지고, 쓰러지면 "앗! 쓰러졌어요 — 다시 도전!".
- **저장**: `localStorage` `stickmanMusou_v1` (v2 스키마, v1 세이브 자동 이전).

발주서: [`TASK.md`](TASK.md) · 규칙: [`CLAUDE.md`](CLAUDE.md) · 결과: [`REPORT.md`](REPORT.md) · 제안: [`PROPOSALS.md`](PROPOSALS.md) · 이전 발주: [`TASK-v2-0-done.md`](TASK-v2-0-done.md) · [`TASK-v1-0-done.md`](TASK-v1-0-done.md)

## 파일

- `index.html` — 단일 파일 앱 (`window.__game` 테스트 핸들 포함)
- `sw.js` — 서비스워커 (`sh-stickman-v2-2`, 항목별 프리캐시·unredirect·HTML network-first 3초·오프라인 카드)
- `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `.nojekyll`
- `assets/bg-moonlight.png` — 스테이지 1 배경(제공 이미지, 프리캐시)
- `assets/sprite-cheonma.png`·`assets/sprite-wukong.png`·`assets/sprite-arthur.png` — **런타임 스프라이트**(1024×1024, 2×2 = 4포즈), PRECACHE 포함
- `assets/outfits-ref.png`(복장)·`assets/weapons-ref.png`(HANDOFF-008 무기 10종)·`assets/enemies-ref.png`(HANDOFF-009 적·보스 6종) — 디자인 참고용, 앱에서 불러오지 않음(프리캐시 ❌)
- `tools/make_icons.mjs` — 아이콘 생성 (`node tools/make_icons.mjs`)
- `tests/verify-v2-2.js` — Playwright 검증: `node tests/verify-v2-2.js ../_qa/shots/sh-stickman-v2-2` (기준 해시: R1·R2 는 v2-0 코드에서 `--baseline` → `<폴더>/baseline.json`, SP1·SP3·SP4 는 v2-1 코드에서 `--baseline-sprite` → `<폴더>/sprite-baseline.json`)

## 업데이트 방법

HTML을 바꾸면 `APP_VER`(`v2-2` → `v2-3`)와 `sw.js` `CACHE_NAME`(`sh-stickman-v2-2` → `sh-stickman-v2-3`)을 함께 올립니다.
