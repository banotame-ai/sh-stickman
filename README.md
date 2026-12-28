# ⚔️ 졸라맨 무쌍 (`sh-stickman`)

먹선(墨線) 무협 셀 셰이딩 영웅이 몰려오는 적을 별로 펑! 무찌르는 **아이용 2D 무협 액션 게임**.
중국 무협 15종 · 서양 전설 무구 5종 · 특수 무기 2종 — **무기 22종 · 기술 66가지 · 무쌍 22가지 · 보법 대시 22가지 · 복장 9종**.

- **배포(예정)**: https://banotame-ai.github.io/sh-stickman/ (GitHub Pages, 하위 경로 `/sh-stickman/`)
- **버전**: `v3-0` · 서비스워커 캐시 `sh-stickman-v3-0` (TASK 005 시스템 대개편 1단계 · 검증 `node tests/verify-v3-0.js <스크린샷 폴더>` — 결과는 [`REPORT.md`](REPORT.md))
- **대상 기기**: 태블릿 1024×768 · 폰 390×844 세로 / 844×390 가로 · 1280×800 · 60fps 목표
- **기술**: 단일 `index.html`(인라인 CSS+JS, Canvas 2D) · 외부 CDN/폰트/요청 0 · Web Audio 합성 효과음 · `localStorage` 전용 · 오프라인 PWA
- **설치**: 타이틀 `📲 앱 설치` 또는 크롬 `⋮ → 앱 설치` / 삼성 인터넷 `≡ → 현재 페이지 추가 → 홈 화면`

## 조작

| 손 | 내용 |
|---|---|
| 왼손 | **아날로그 조이스틱**(기본) — 기울인 만큼 빠르게. 설정·`#padTgl`로 십자 D-pad 전환 |
| 오른손 6버튼 | ⚔️ 연타(콤보 3타) · 기술 1·2·3(쿨타임 링, 무기 Lv.2·Lv.3 에서 2·3 해금) · 💨 대시(문파별 **보법**, 무적 0.16초) · 🌟 무쌍 난무 |
| 키보드(테스트) | `WASD`/방향키 · `J` 연타 · `K`/`U`/`I` 기술1/2/3 · `L` 대시 · `Space` 무쌍 · `Esc`/`P` 일시정지 |

## 내용

- **무기 22종**: 구대문파 검법(소림·무당·화산·아미·곤륜·청성·점창·공동·종남)·천마검·청룡도·소림권/각/장·여의봉 / 엑스칼리버·아론다이트·라이온하트·뒤랑달·에아 / 쌍절곤·묠니르 배틀액스. 무기마다 기술 3개(정확한 타수·쿨타임)·무쌍 컷인·보법 이름 글씨·먹선/빛 VFX·3층 효과음.
- **v3-0 지면 착지**: 모든 개체(영웅·적·보스·동전)가 같은 지면 `GROUND_Y = 스테이지 h/2`(±34 밴드)를 밟습니다. 지면선은 화면 높이의 84.5% — 스테이지 1 은 배경 돌길(원본 행 606)에 정확히 맞춰 그립니다.
- **v3-0 골드·상점·무기 레벨**: 적을 무찌르면 🪙 동전이 바닥에 떨어지고 가까이 가면 쏙 빨려 들어와요(웨이브 +20 · 보스 · 클리어 +50, 난이도 배율). 시작 무기는 달마검법·매화검법 2종(무료). `🛒 무기 상점`(타이틀·무기 고르기·일시정지)에서 새 무기를 사고(80~700) 레벨업(120/240/420/650, 최대 Lv.5)합니다. **Lv.1 = 기술 1, Lv.2 = 기술 2, Lv.3 = 기술 3 해금**, 무쌍은 Lv 무관.
- **v3-0 이펙트 위계**: 연타(가볍게) < 기술 1 < 기술 2 < 기술 3 ≪ 무쌍(화면 어둡게 + 컷인 + 충격파 링 다중 + 대폭발).
- **복장 9종**: 천마 흑포(**v3-0 기본**)·손오공·아더왕(일러스트 스프라이트 4포즈) · 기본 도복·화산파·소림 승복·란슬롯·사자왕·길가메시(먹선 막대기 그림). 무기와 자유 조합.
- **스테이지 3 + 보스 3**: 달빛 매화 폭포(제공 배경 이미지) → 노을 황야 요새 → 흑야 하늘 성채. 난이도 수호 쉬움(기본, 피격 보조 슬로)·일반·도전.
- **수호용 안전**: 유혈·사망 0 — 맞은 적은 별과 먼지로 사라지고, 쓰러지면 "앗! 쓰러졌어요 — 다시 도전!".
- **저장**: `localStorage` `stickmanMusou_v1` (v3 스키마: `gold`·`owned{무기:레벨}` 추가, v1·v2 세이브 자동 이전 — 옛 기본 복장 `basic` → `cheonma`, 쓰던 무기는 Lv.1 로 보존). 저장이 막혀도(사생활 모드 등) 메모리로 계속 놀 수 있어요.

발주서: [`TASK.md`](TASK.md) · 규칙: [`CLAUDE.md`](CLAUDE.md) · 결과: [`REPORT.md`](REPORT.md) · 제안: [`PROPOSALS.md`](PROPOSALS.md) · 이전 발주: [`TASK-v2-2-done.md`](TASK-v2-2-done.md) · [`TASK-v2-1-done.md`](TASK-v2-1-done.md) · [`TASK-v2-0-done.md`](TASK-v2-0-done.md) · [`TASK-v1-0-done.md`](TASK-v1-0-done.md)

## 파일

- `index.html` — 단일 파일 앱 (`window.__game` 테스트 핸들 포함)
- `sw.js` — 서비스워커 (`sh-stickman-v3-0`, 항목별 프리캐시·unredirect·HTML network-first 3초·오프라인 카드)
- `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `.nojekyll`
- `assets/bg-moonlight.png` — 스테이지 1 배경(제공 이미지, 프리캐시)
- `assets/sprite-cheonma.png`·`assets/sprite-wukong.png`·`assets/sprite-arthur.png` — **런타임 스프라이트**(1024×1024, 2×2 = 4포즈), PRECACHE 포함
- `assets/outfits-ref.png`(복장)·`assets/weapons-ref.png`(HANDOFF-008 무기 10종)·`assets/enemies-ref.png`(HANDOFF-009 적·보스 6종) — 디자인 참고용, 앱에서 불러오지 않음(프리캐시 ❌)
- `tools/make_icons.mjs` — 아이콘 생성 (`node tools/make_icons.mjs`)
- `tests/verify-v3-0.js` — Playwright 검증: `node tests/verify-v3-0.js ../_qa/shots/sh-stickman-v3-0`
- `tests/baseline-v3-0.json` — v3-0 기준 해시(복장 9종·무기 그림·적/보스 그림·타이틀). 그림을 일부러 바꾸면 `node tests/verify-v3-0.js --baseline-v3` 로 다시 측정해 커밋합니다.

## 새 아트(HANDOFF-016~020) 투입 방법

`index.html` 에는 스프라이트 슬롯 표 3개가 있습니다. 지금은 `SPRITE_OUTFITS`(천마·손오공·아더왕 3종)만 차 있고 `SPRITE_ENEMIES`·`SPRITE_VFX` 는 **빈 표**입니다(없는 파일을 넣으면 404 → 콘솔 오류가 나므로, PNG 가 실제로 도착했을 때만 줄을 추가합니다).

1. **PNG 를 `assets/` 에 넣습니다** — `sprite-basic.png`·`sprite-huashan.png`·`sprite-shaolin.png`(HANDOFF-016~018 복장) · `sprite-enemy-<id>.png`(HANDOFF-020 적·보스) · `vfx-<key>.png`(HANDOFF-019 기술·무쌍 VFX). 1024×1024 2×2 시트(512×512 칸 4개 = 대기·달리기·공격·무쌍), 배경 alpha 0.
2. **표에 한 줄 추가합니다**
   - 복장: `SPRITE_OUTFITS.basic = { src:'./assets/sprite-basic.png', idleH:<순수 키 px>, aura:'#8FB4FF', frames:{ idle:{sx:0,sy:0,bottomY:<발바닥 행>,cx:<몸 중심 x>}, run:{sx:512,sy:0,…}, attack:{sx:0,sy:512,…}, musou:{sx:512,sy:512,…} } }`
   - 적·보스: `SPRITE_ENEMIES.soldier = { src:'./assets/sprite-enemy-soldier.png', idleH:…, frames:{ idle:{…}, run:{…}, attack:{…}, musou:{…} } }` — key = 적 타입(`soldier`·`spear`·`shield`·`archer`) 또는 보스 id(`bamboo`·`iron`·`dragon`)
   - VFX: `SPRITE_VFX.skill1 = { src:'./assets/vfx-skill1.png', anchor:[0.5,0.62], scale:1.0, life:0.28, blend:'lighter', frames:[{sx:0,sy:0,sw:512,sh:512}, …] }` — key = `combo`·`skill1`·`skill2`·`skill3`·`musou`·`musou-finish`
   - `idleH`(뿔·무기 제외 머리 위~부츠 바닥 높이)·`bottomY`(칸 안 발바닥 행)·`cx`(칸 안 몸 중심 x)는 v2-2 TASK §2-3 방식대로 alpha 픽셀을 실측해 넣습니다. 그러면 모든 스프라이트가 월드 키 84px 로 같은 지면에 섭니다.
3. **`sw.js` `PRECACHE` 에 그 PNG 를 한 줄 추가**하고 `APP_VER`·`CACHE_NAME` 버전을 함께 올립니다(예: `v3-0` → `v3-1`).
4. 로드에 실패하거나 아직 없는 슬롯은 자동으로 기존 절차 그림(막대기 적·절차 VFX)으로 그려집니다. 런타임 점검은 `__game.addSpriteSlot(kind,key,def)`(Promise<boolean>)·`__game.spriteSlots()` 로 할 수 있습니다.
5. (선택) 기본 복장은 지금 `cheonma`(`DEFAULT_OUTFIT`) — 기본 도복 스프라이트가 도착하면 `basic` 으로 바꿀지 그때 결정합니다(PROPOSALS 참고).

## 업데이트 방법

HTML을 바꾸면 `APP_VER`(`v3-0` → `v3-1`)와 `sw.js` `CACHE_NAME`(`sh-stickman-v3-0` → `sh-stickman-v3-1`)을 함께 올립니다.
