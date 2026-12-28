# ⚔️ 졸라맨 무쌍 (`sh-stickman`)

먹선(墨線) 무협 셀 셰이딩 영웅이 몰려오는 적을 별로 펑! 무찌르는 **아이용 2D 무협 액션 게임**.
중국 무협 15종 · 서양 전설 무구 5종 · 특수 무기 2종 — **무기 22종 · 기술 66가지 · 무쌍 22가지 · 보법 대시 22가지 · 복장 9종**.

- **배포(예정)**: https://banotame-ai.github.io/sh-stickman/ (GitHub Pages, 하위 경로 `/sh-stickman/`)
- **버전**: `v3-1` · 서비스워커 캐시 `sh-stickman-v3-1` (TASK 006 — 영웅 9/9 스프라이트·적군 4종·VFX 5종·정통 횡스크롤+점프 · 검증 `node tests/verify-v3-1.js <스크린샷 폴더>` — 결과는 [`REPORT.md`](REPORT.md))
- **대상 기기**: 태블릿 1024×768 · 폰 390×844 세로 / 844×390 가로 · 1280×800 · 60fps 목표
- **기술**: 단일 `index.html`(인라인 CSS+JS, Canvas 2D) · 외부 CDN/폰트/요청 0 · Web Audio 합성 효과음 · `localStorage` 전용 · 오프라인 PWA
- **설치**: 타이틀 `📲 앱 설치` 또는 크롬 `⋮ → 앱 설치` / 삼성 인터넷 `≡ → 현재 페이지 추가 → 홈 화면`

## 조작

| 손 | 내용 |
|---|---|
| 왼손 | **아날로그 조이스틱**(기본) — 왼쪽/오른쪽으로 기울인 만큼 빠르게 달려요. **위로 밀면 점프**(한 번 밀 때 1회). 설정·`#padTgl`로 십자 D-pad 전환(◀ ▶ 달리기 · ▲ 점프) |
| 왼손 점프 버튼 | **⬆ 점프**(`#btnJump`, 조이스틱 옆/위) — 최고 높이 64.5 · 체공 0.59초. 공중에서도 연타·기술·대시·무쌍을 똑같이 써요(점프로 적 공격을 피할 수는 없어요 — 피할 땐 💨 대시) |
| 오른손 6버튼 | ⚔️ 연타(콤보 3타) · 기술 1·2·3(쿨타임 링, 무기 Lv.2·Lv.3 에서 2·3 해금) · 💨 대시(문파별 **보법**, 무적 0.16초) · 🌟 무쌍 난무 |
| 키보드(테스트) | `A`/`D`·`←`/`→` 달리기 · **`W`/`↑`/`Space` 점프** · `J` 연타 · `K`/`U`/`I`(또는 `1/2/3`) 기술1/2/3 · `L` 대시 · **`O` 무쌍** · `Esc`/`P` 일시정지 (`S`/`↓` 는 쓰지 않아요) |

## 내용

- **무기 22종**: 구대문파 검법(소림·무당·화산·아미·곤륜·청성·점창·공동·종남)·천마검·청룡도·소림권/각/장·여의봉 / 엑스칼리버·아론다이트·라이온하트·뒤랑달·에아 / 쌍절곤·묠니르 배틀액스. 무기마다 기술 3개(정확한 타수·쿨타임)·무쌍 컷인·보법 이름 글씨·먹선/빛 VFX·3층 효과음.
- **v3-1 정통 횡스크롤 + 점프**: 앞/뒤(세로) 이동이 없어졌어요. 모든 개체(영웅·적·보스·분신·동전·기술 착탄점)가 **하나의 지면선 `GROUND_Y = 스테이지 h/2`**(밴드 0) 위에 있고, 영웅은 좌/우로 달리고 점프(`p.z`·`p.vz`·중력 1500·초속 440)합니다. 그림자는 지면에 남고 몸만 떠올라요. 지면선은 가로·태블릿 화면 높이의 84.5%, **세로 폰(높이 ≥ 폭×1.25)은 68%(`screenFracPortrait 0.68`)**(하단 버튼 위로) — 스테이지 1 은 배경 돌길(원본 행 606)이 그 선에 오도록 배경 배율·위치를 함께 맞춥니다.
- **v3-0 골드·상점·무기 레벨**: 적을 무찌르면 🪙 동전이 바닥에 떨어지고 가까이 가면 쏙 빨려 들어와요(웨이브 +20 · 보스 · 클리어 +50, 난이도 배율). 시작 무기는 달마검법·매화검법 2종(무료). `🛒 무기 상점`(타이틀·무기 고르기·일시정지)에서 새 무기를 사고(80~700) 레벨업(120/240/420/650, 최대 Lv.5)합니다. **Lv.1 = 기술 1, Lv.2 = 기술 2, Lv.3 = 기술 3 해금**, 무쌍은 Lv 무관.
- **v3-0 이펙트 위계**: 연타(가볍게) < 기술 1 < 기술 2 < 기술 3 ≪ 무쌍(화면 어둡게 + 컷인 + 충격파 링 다중 + 대폭발).
- **복장 9종 — 9/9 전부 일러스트 스프라이트(4포즈 대기·달리기·공격·무쌍)**: 천마 흑포(**기본**)·손오공·아더왕·기본 무협 도복·화산파 도복·소림 승복·란슬롯·사자왕·길가메시. 무기와 자유 조합.
- **적군 스프라이트 4종**: 산적 도적(졸병)·흑의 자객(창병)·갑옷 보병(방패병)·흑철 대장군(스테이지 2 보스 「철갑 대장군」). 활병·대나무 도깨비·흑룡은 아직 먹선 그림(2차 시트 예정). 맞아서 하얗게 번쩍일 때·분신은 흰/단색 실루엣.
- **기술·무쌍 VFX 5종(텍스처)**: 기술 1 먹선 검기 · 기술 2 매화 폭풍 · 기술 3 성광 기둥 · 무쌍 시작 천마 흑염 · 무쌍 피니시 화염 고리 — 절차 VFX(링·파티클·섬광) 위에 얹혀요. 무쌍 컷인 중에는 작은 안내 문구가 컷인을 가리지 않고 컷인이 끝난 뒤 나타나요.
- **스테이지 3 + 보스 3**: 달빛 매화 폭포(제공 배경 이미지) → 노을 황야 요새 → 흑야 하늘 성채. 난이도 수호 쉬움(기본, 피격 보조 슬로)·일반·도전.
- **수호용 안전**: 유혈·사망 0 — 맞은 적은 별과 먼지로 사라지고, 쓰러지면 "앗! 쓰러졌어요 — 다시 도전!".
- **저장**: `localStorage` `stickmanMusou_v1` (v3 스키마: `gold`·`owned{무기:레벨}` 추가, v1·v2 세이브 자동 이전 — 옛 기본 복장 `basic` → `cheonma`, 쓰던 무기는 Lv.1 로 보존). 저장이 막혀도(사생활 모드 등) 메모리로 계속 놀 수 있어요.

발주서: [`TASK.md`](TASK.md) · 규칙: [`CLAUDE.md`](CLAUDE.md) · 결과: [`REPORT.md`](REPORT.md) · 제안: [`PROPOSALS.md`](PROPOSALS.md) · 이전 발주: [`TASK-v2-2-done.md`](TASK-v2-2-done.md) · [`TASK-v2-1-done.md`](TASK-v2-1-done.md) · [`TASK-v2-0-done.md`](TASK-v2-0-done.md) · [`TASK-v1-0-done.md`](TASK-v1-0-done.md)

## 파일

- `index.html` — 단일 파일 앱 (`window.__game` 테스트 핸들 포함)
- `sw.js` — 서비스워커 (`sh-stickman-v3-0`, 항목별 프리캐시·unredirect·HTML network-first 3초·오프라인 카드)
- `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `.nojekyll`
- `assets/bg-moonlight.png` — 스테이지 1 배경(제공 이미지, 프리캐시)
- `assets/sprite-cheonma.png`·`sprite-wukong.png`·`sprite-arthur.png`·**`sprite-basic.png`·`sprite-hwasan.png`(→ `huashan`)·`sprite-shaolin.png`·`sprite-lancelot.png`·`sprite-lionheart.png`·`sprite-gilgamesh.png`** — 영웅 런타임 스프라이트 9장(1024×1024, 2×2 = 4포즈)
- **`assets/sprite-enemies-1.png`** — 적군 1차 4종(칸마다 다른 적 1종) · **`assets/vfx-skills-musou.png`** — 기술·무쌍 VFX 5종(우하 칸은 좌·우 2종)
- `sw.js` `PRECACHE` 이미지 **12장** = 배경 1 + 영웅 9 + 적 1 + VFX 1
- `assets/outfits-ref.png`(복장)·`assets/weapons-ref.png`(HANDOFF-008 무기 10종)·`assets/enemies-ref.png`(HANDOFF-009 적·보스 6종) — 디자인 참고용, 앱에서 불러오지 않음(프리캐시 ❌)
- `tools/make_icons.mjs` — 아이콘 생성 (`node tools/make_icons.mjs`)
- `tests/verify-v3-1.js` — Playwright 검증: `node tests/verify-v3-1.js ../_qa/shots/sh-stickman-v3-1`
- `tests/baseline-v3-1.json` — v3-1 기준 해시(복장 9종 스프라이트·무기 그림·적/보스 그림·타이틀). 그림을 일부러 바꾸면 `node tests/verify-v3-1.js <폴더> --baseline-v3` 로 다시 측정해 커밋합니다. `tests/baseline-v3-0.json` 은 v3-0 시점 증거로 남겨 둡니다.

## 새 아트(HANDOFF-016~020) 투입 방법 — v3-1 에서 채워졌어요

`index.html` 의 스프라이트 슬롯 표 3개가 **v3-1 에서 모두 채워졌습니다**(정본 수치: [`TASK.md`](TASK.md) §2~§4).

| 표 | 키 | 파일 | 비고 |
|---|---|---|---|
| `SPRITE_OUTFITS` (9/9) | `cheonma`·`wukong`·`arthur`·`basic`·`huashan`·`shaolin`·`lancelot`·`lionheart`·`gilgamesh` | `sprite-<id>.png` (화산파만 `sprite-hwasan.png`) | 4포즈 `idle`·`run`·`attack`·`musou` · `idleH`/`bottomY`/`cx` 실측 → 월드 키 84px |
| `SPRITE_ENEMIES` (4) | `soldier`·`spear`·`shield`·`iron` | `sprite-enemies-1.png` | 칸마다 다른 적 → 4포즈 키가 **같은 칸** · `archer`·`bamboo`·`dragon` 은 먹선 그림 폴백 |
| `SPRITE_VFX` (5) | `skill1`·`skill2`·`skill3`·`musou`·`musou-finish` | `vfx-skills-musou.png` | `skill1`(먹선)만 `source-over`, 나머지 `lighter` · `combo` 는 비워 둠(절차 연타 VFX) |

새 시트를 더 넣을 때(예: 2차 적군·스테이지 2·3 배경 — v3-2 예정):
1. PNG 를 `assets/` 에 넣고(1024×1024 2×2, 배경 alpha 0), 위 표에 한 줄 추가합니다 — `idleH`(뿔·무기 제외 머리 위~부츠 바닥)·`bottomY`(칸 안 발바닥 행)·`cx`(칸 안 몸 중심 x)는 alpha 픽셀 실측값.
2. `sw.js` `PRECACHE` 에 한 줄 추가하고 `APP_VER`·`CACHE_NAME` 을 함께 올립니다. 같은 시트를 여러 키가 써도 이미지는 1번만 받습니다.
3. 없는/실패한 슬롯은 자동으로 기존 절차 그림으로 그려집니다. 런타임 점검: `__game.addSpriteSlot(kind,key,def)`·`__game.removeSpriteSlot`·`__game.spriteSlots()`.
4. (보스 결정 대기) 기본 복장은 계속 `cheonma` — `basic` 으로 되돌릴지는 PROPOSALS 참고.

## 업데이트 방법

HTML을 바꾸면 `APP_VER`(`v3-1` → `v3-2`)와 `sw.js` `CACHE_NAME`(`sh-stickman-v3-1` → `sh-stickman-v3-2`)을 함께 올립니다.
