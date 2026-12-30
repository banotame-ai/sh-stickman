# TASK.md — TASK 010. ⚔️ 졸라맨 무쌍 `v3-5` — 남은 무기 아이콘 10종 투입 → **34/34 전 무기 고화질 아이콘 100% 통일 (벡터 폴백 0)**

> **한 실장 발주 (2026-12-30 12:20 KST)** · **열 번째 발주** — `v3-4` 라이브(`main` `ba959f2`) 위에, 남아 있던 **무기 아이콘 10종**(`downloads/han-weapons-missing-a.png` 3×2 · `han-weapons-missing-b.png` 2×2)을 256×256 RGBA 투명 PNG 로 전처리해 넣고, `WEAPON_ICON` 을 **24 → 34키**로 늘려 **무기 34종 전부 고화질 아이콘**으로 통일한다. 이로써 벡터 `drawWeaponIcon` 폴백으로 남는 무기는 **0종**이다.
> **대상 저장소**: `banotame-ai/sh-stickman` (Public · GitHub Pages `https://banotame-ai.github.io/sh-stickman/` · 하위 경로 `/sh-stickman/`)
> **앱 버전**: `APP_VER = 'v3-5'` ↔ `sw.js` `CACHE_NAME = 'sh-stickman-v3-5'` · **저장 키**: `stickmanMusou_v1` (**`v:3` 그대로 — 스키마 변경 없음**) · **테스트 핸들**: `window.__game` (기존 이름 유지)
> **이전 발주서**는 같은 저장소의 `TASK-v3-4-done.md` 에 **바이트 동일**(`894050af…`)로 보존돼 있다(참고용, 수정 금지). 이 문서에 없는 규칙·데이터·수치·기존 동작은 **`TASK-v3-4-done.md`·`TASK-v3-3-done.md`·`TASK-v3-2-done.md`·`TASK-v3-1-done.md`·`TASK-v3-0-done.md`·`CLAUDE.md`** 를 그대로 따른다 — 특히 `CLAUDE.md` §2 Git(`main` push 금지)·§6 수호용 안전 톤.

---

## 준비된 자산 — 저장소 `assets/` 에 **이미 들어가 있음** (**수정·재저장·삭제 금지**)

이번 발주에서 **새로 추가된 파일 10개** — 한 실장이 전처리·실측·QA 미리보기까지 끝내고 커밋해 두었다. `downloads/han-weapons-missing-a.png`·`downloads/han-weapons-missing-b.png`(둘 다 1024×1024 RGB · 순수 `#000000` 검정 배경 · 글자·테두리 0건 · 두 시트 10/10 육안 검수 완료)에서 만들었다.

### A. 고화질 무기 아이콘 10장 (256×256 RGBA 투명 · 개별 PNG)

| 무기 id (이름) | 파일 | 바이트 | SHA-256 | alpha>0 bbox (x0,y0,x1,y1) | 불투명 / 반투명(글로우) / 완전투명 px |
|---|---|---:|---|---|---|
| `slin` (소림 검) | `assets/wpn-slin.png` | 55,558 | `a8620e400dfb08d0b07b83a5c3e58c00b403233740f257c30df607109260b092` | [41,24,212,230] | 9130 / 8997 / 47409 |
| `emei` (아미 금정검) | `assets/wpn-emei.png` | 50,624 | `10d48119280393b8afe6e7304c58a3a4bf13387f30f11085c577e4e92da84885` | [41,25,211,230] | 6593 / 9743 / 49200 |
| `kunlun` (곤륜 검) | `assets/wpn-kunlun.png` | 52,133 | `9758939b9a9f6e171110d1e7b28995a65e7ac3c6cd8be6f9ccad5b120f66a3e5` | [44,26,210,228] | 8140 / 9069 / 48327 |
| `cheongseong` (청성 청죽검) | `assets/wpn-cheongseong.png` | 50,592 | `d5e8103542ca7ebb59ae4ec4d481174d43e908b730b3a76d38644117b142bb54` | [43,26,211,229] | 4902 / 10629 / 50005 |
| `jeomchang` (점창 직검) | `assets/wpn-jeomchang.png` | 48,104 | `f3b6d5b2e75079c7669801dffc902db0decaa4217b3588df2ccda4ed91de5675` | [44,25,211,230] | 6332 / 8955 / 50249 |
| `kongdong` (공동 흑철검) | `assets/wpn-kongdong.png` | 48,022 | `0cb9b41c1d32dcd851a5f4ddce2596cbe16bafd221ae4aeed14f8355dcc8a35b` | [44,25,209,229] | 5513 / 8955 / 51068 |
| `jongnam` (종남 성운검) | `assets/wpn-jongnam.png` | 63,426 | `75a7c75992f93fc6c4eed68fa3d0abf5da42dfc3779fba95a7139b36f0f819b5` | [29,26,226,229] | 5984 / 15113 / 44439 |
| `sonlimgwon` (황금 권갑) | `assets/wpn-sonlimgwon.png` | 88,078 | `2b78e82fa24378bbeb1c81074eaf80a2e5a288c9a50491275ec2bf36a824ab8a` | [25,24,230,230] | 19408 / 8997 / 37131 |
| `sonlimgak` (황금 발목대) | `assets/wpn-sonlimgak.png` | 85,014 | `fadafac68495f13d7a1a7ced382b6820f3da9f4e0c4cc44594ec070a1fca8cbc` | [28,25,227,231] | 14863 / 12500 / 38173 |
| `sonlimjang` (금강 손갑) | `assets/wpn-sonlimjang.png` | 79,575 | `725af01acf9f0b6afd3454cff71501a767ae9c4607f1fa7476b27e9f330849cd` | [29,25,227,230] | 18339 / 8212 / 38985 |

- **원본 시트 → 아이콘 대응 (순서 고정)**:
  - `downloads/han-weapons-missing-a.png` — **3×2 그리드**, 셀 x 경계 `0 / 341 / 683 / 1024`, y 경계 `0 / 512 / 1024`
    - 좌상 → `wpn-slin.png` (`slin`, 소림 검) · 중상 → `wpn-emei.png` (`emei`, 아미 금정검) · 우상 → `wpn-kunlun.png` (`kunlun`, 곤륜 검)
    - 좌하 → `wpn-cheongseong.png` (`cheongseong`, 청성 청죽검) · 중하 → `wpn-jeomchang.png` (`jeomchang`, 점창 직검) · 우하 → `wpn-kongdong.png` (`kongdong`, 공동 흑철검)
  - `downloads/han-weapons-missing-b.png` — **2×2 그리드**, 셀 512×512
    - 좌상(0,0) → `wpn-jongnam.png` (`jongnam`, 종남 성운검) · 우상(512,0) → `wpn-sonlimgwon.png` (`sonlimgwon`, 황금 권갑)
    - 좌하(0,512) → `wpn-sonlimgak.png` (`sonlimgak`, 황금 발목대) · 우하(512,512) → `wpn-sonlimjang.png` (`sonlimjang`, 금강 손갑)

- **전처리 상태 (검증에 쓸 사실)** — `work/sh-stickman-v35/preprocess_v35.py`:
  - `L = max(r,g,b)` · **soft alpha** = `smoothstep((L − 12) / (112 − 12))` → `L ≤ 12` 는 **alpha 0 · RGB (0,0,0)** (시트의 순수 검정 배경 + 셀 가장자리 미세 잡광 L 7~11 까지 0).
  - **solid 보호**: `L ≥ 120` 밝은 코어 → `closing`(타원 커널 반지름 5px) → 구멍 채움 → 그 마스크는 **alpha 255 고정**(검·손갑·발목대의 어두운 가죽·테두리 안쪽이 반투명해지지 않는다).
  - **언프리멀티플라이**: 반투명 픽셀 RGB = `rgb / alpha`(0~255 클램프) → 밝은 배경 위에서도 **검은 번짐 0**, 글로우는 색 그대로 옅게 유지.
  - **배치**: bbox(alpha>0) 를 256×256 정사각 중앙에. 긴 변 최대 **208px** → 여백 **24px(9.4%, 8~12% 범위)** 이상. LANCZOS 리사이즈는 **프리멀티플라이(RGB×alpha) 상태**에서. 리사이즈 뒤 `alpha==0` 픽셀 RGB `(0,0,0)` 초기화.
  - 결과 10장 모두: **`alpha==0` 픽셀 RGB≠0 = 0** · **테두리 최대 alpha = 0** · **bbox 잘림 0** · 반투명(글로우) 픽셀 > 0 · 불투명 코어 > 0.

| 무기 id | 셀 bbox 크기(원본 px) | 아이콘 내용 크기 | 배율 | 여백 좌/우/상/하 | 원본 셀 [x0,y0,x1,y1] |
|---|---|---|---|---|---|
| `slin` | 294×349 | 175×208 | 0.59599 | 41/43/24/25 | [0, 0, 341, 512] |
| `emei` | 295×351 | 175×208 | 0.59259 | 41/44/25/25 | [341, 0, 683, 512] |
| `kunlun` | 294×357 | 171×208 | 0.58263 | 44/45/26/27 | [683, 0, 1024, 512] |
| `cheongseong` | 282×343 | 171×208 | 0.60641 | 43/44/26/26 | [0, 512, 341, 1024] |
| `jeomchang` | 290×346 | 174×208 | 0.60116 | 44/44/25/25 | [341, 512, 683, 1024] |
| `kongdong` | 277×339 | 170×208 | 0.61357 | 44/46/25/26 | [683, 512, 1024, 1024] |
| `jongnam` | 427×446 | 199×208 | 0.46637 | 29/29/26/26 | [0, 0, 512, 512] |
| `sonlimgwon` | 443×443 | 208×208 | 0.46953 | 25/25/24/25 | [512, 0, 1024, 512] |
| `sonlimgak` | 401×416 | 200×208 | 0.5 | 28/28/25/24 | [0, 512, 512, 1024] |
| `sonlimjang` | 415×432 | 200×208 | 0.48148 | 29/28/25/25 | [512, 512, 1024, 1024] |

- **합성 미리보기**: `work/sh-stickman-v35/preview-10-weapons.png` — 다크 배경(#121422) 10종 + 라이트 배경(#F6F7FA) 10종 비교(아이콘 이름 표기). **저장소에는 커밋하지 않는다**(검수용).
- **초록색은 그림의 일부**: `cheongseong`(청죽검 대나무 초록)은 기존 `tagubong`·`bido` 처럼 의도된 색이라 **despill 없음**. 기존 `wpn-huashan.png`·`wpn-cheonma.png`·`wpn-wollyun.png` 등 24장과 같은 256×256 RGBA · 중앙 정렬 · 알파 0 RGB 0 규격이다.
- **앵커·좌표 없음**: 아이콘은 `drawWeaponVisual` 이 256×256 정사각을 그대로 `min((w−8)/256,(h−8)/256)` 배율로 그린다 → 추가 코드·좌표 불필요.

### B. 자산 개수 정리 (검증 기대값)

- `assets/` 파일 **61개** = 사용 **57** + 미사용 **4**(참조용 `enemies-ref`·`outfits-ref`·`weapons-ref` 3 + 안 쓰는 `sprite-enemies-2.png` 1).
- **사용 이미지 57장** = v3-4 의 47 + 신규 무기 아이콘 10.
  - 내역: 배경 3 · 영웅 9 · 적/보스 4포즈 6(`sprite-boss-iron`·`sprite-boss-dragon`·`sprite-boss-bamboo`·`sprite-enemy-soldier`·`sprite-enemy-archer`·`sprite-enemy-spear`) · `sprite-enemies-1`(shield) 1 · `sprite-basic-swing` 1 · VFX 2(`vfx-skills-musou`·`vfx-murim-musou`) · 무기 아이콘 **34** · `title-keyart.jpg` 1 = **57**.
  - `index.html` 안의 파일 참조 **57종**(문자열로는 `./assets/title-keyart.jpg` 가 HTML `<img>` + 세로 타이틀 CSS `url()` 2곳 → **58회**).
  - `sw.js` `PRECACHE`: 자산 이미지 **57장**(png 56 + jpg 1) + 아이콘 3(`icon-192`·`icon-512`·`apple-touch-icon`) + 문서 3(`./`·`./index.html`·`./manifest.webmanifest`) = **63항목**.

---

## 0. 왜 — 한 실장 경위 (2026-12-30)

`v3-4` 라이브에서 무기 34종 중 고화질 아이콘은 24종, 남은 10종(`slin`·`emei`·`kunlun`·`cheongseong`·`jeomchang`·`kongdong`·`jongnam`·`sonlimgwon`·`sonlimgak`·`sonlimjang`)은 기존 벡터 `drawWeaponIcon` 폴백으로 남아 있었다. 보스가 보낸 두 시트(`han-weapons-missing-a.png` 3×2 · `han-weapons-missing-b.png` 2×2, 10/10 육안 검수 완료)를 전처리해 넣어 **34/34 전 무기 고화질 아이콘 100%** 로 통일한다.

**한 줄 목표**: `v3-4` 의 106개 검사(영웅 9·적 7키·VFX 9키·상점 두 구역·기본 복장+자동·4포즈 적/보스 6종·타이틀 4+1뷰포트·34무기·102기술)를 하나도 잃지 않고, ① 아이콘 10장 연결 ② `WEAPON_ICON` 34키 ③ `PRECACHE` 63항목 ④ 34/34 로드·렌더 검증 을 45분 안에 끝낸다.

### 반드시 지킬 다섯 줄

1. **`assets/wpn-*.png` 10장 그대로** — 바이트·SHA-256 §준비된 자산 A 표 · 수정·재저장·삭제 금지 · 기존 자산 51장 불변.
2. **`WEAPON_ICON` 34키** — 기존 24키 그대로 + §2-1 의 10키 추가. 키 집합 = `WEAPONS` 34 id 와 정확히 일치(누락 0·여분 0). 값은 모두 `'./assets/wpn-<id>.png'`.
3. **`sw.js` `PRECACHE` 63항목** — §1-1 정본 목록 그대로(신규 10장은 목록 끝에). 자산 이미지 57장 · 아이콘 3 · 문서 3.
4. **`tests/verify-v3-5.js`** — `verify-v3-4.js` 를 `git mv` 후: **34/34 `WEAPON_ICON` 존재·실제 이미지 로드 완료(`naturalWidth === 256`)·`drawWeaponVisual` 34종 true(폴백 0)** · **상점 상단(`👑 내 보유 무기` + 저렴한 순 미구매) 스크린샷** 확인 · **v3-4 기존 항목 회귀 0**(단 `T2` 평균 밝기 기준은 실측에 맞게 정리 — §4).
5. **`APP_VER='v3-5'` · `CACHE_NAME='sh-stickman-v3-5'` · 배지 4곳 `v3-5`** · `tests/verify-v3-4.js` 제거 · `baseline-v3-5.json` 새로 측정 → **FAIL 0** → 스크린샷 눈 확인 → `REPORT.md`·`PROPOSALS.md` → 브랜치 커밋(**`main` push 금지**).

---

## 1. 버전 범프 `v3-4` → `v3-5`

- `index.html`: `const APP_VER='v3-5'` · HTML 배지 **4곳** `#verBadge` · `.vb.vbw` · `.vb.vbs` · `#verBadgePlay` → `v3-5`.
- `sw.js`: `const CACHE_NAME = 'sh-stickman-v3-5';` · `PRECACHE` 에 신규 무기 아이콘 10장 추가 → **63항목**. 전체 정본은 §1-1.

### 1-1. `sw.js` PRECACHE 63항목 — 전체 정본

```js
const PRECACHE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png',
  './assets/bg-moonlight.png', './assets/bg-stage2-autumn.png', './assets/bg-stage3-citadel.png', './assets/sprite-cheonma.png', './assets/sprite-wukong.png', './assets/sprite-arthur.png',
  './assets/sprite-basic.png', './assets/sprite-hwasan.png', './assets/sprite-shaolin.png',
  './assets/sprite-lancelot.png', './assets/sprite-lionheart.png', './assets/sprite-gilgamesh.png',
  './assets/sprite-basic-swing.png',
  './assets/sprite-enemies-1.png', './assets/vfx-skills-musou.png',
  './assets/sprite-boss-iron.png', './assets/sprite-boss-dragon.png', './assets/sprite-boss-bamboo.png', './assets/sprite-enemy-soldier.png', './assets/sprite-enemy-archer.png', './assets/sprite-enemy-spear.png',
  './assets/vfx-murim-musou.png', './assets/title-keyart.jpg',
  './assets/wpn-huashan.png', './assets/wpn-cheonma.png', './assets/wpn-cheongryongdo.png', './assets/wpn-yeouibong.png', './assets/wpn-nunchaku.png', './assets/wpn-wudang.png',
  './assets/wpn-knightsword.png', './assets/wpn-arondight.png', './assets/wpn-greatsword.png', './assets/wpn-rapier.png', './assets/wpn-ea.png', './assets/wpn-battleaxe.png',
  './assets/wpn-tagubong.png', './assets/wpn-ohodanmundo.png', './assets/wpn-bingsimssanghwan.png', './assets/wpn-baekubuchae.png', './assets/wpn-bangcheonhwageuk.png', './assets/wpn-geomungo.png',
  './assets/wpn-swaegeom.png', './assets/wpn-pangwanpil.png', './assets/wpn-cheolchu.png', './assets/wpn-singyeonggung.png', './assets/wpn-wollyun.png', './assets/wpn-bido.png',
  './assets/wpn-slin.png', './assets/wpn-emei.png', './assets/wpn-kunlun.png', './assets/wpn-cheongseong.png', './assets/wpn-jeomchang.png', './assets/wpn-kongdong.png',
  './assets/wpn-jongnam.png', './assets/wpn-sonlimgwon.png', './assets/wpn-sonlimgak.png', './assets/wpn-sonlimjang.png'];
```

- v3-4 목록의 53항목 **순서·값 그대로** + 끝에 신규 10장(2줄). 서비스워커 5대 규칙·항목별 프리캐시·unredirect·network-first 3초·오프라인 카드 **불변**.
- `manifest.webmanifest`: 내용 그대로(수정 금지 — 설명 문구 `22가지 무기와 66가지 기술` 도 그대로 둔다).
- **문구·주석 갱신** (동작 무관, 리뷰용):
  - `index.html` `WEAPON_ICON` 위 주석 `/* v3-3 §2-3 + v3-4 §4-4 고화질 무기 아이콘 PNG 24종 — WEAPONS 34종 중 아이콘이 있는 24종. 나머지 10종은 기존 벡터 drawWeaponIcon 폴백 */` → `/* v3-5 §2 고화질 무기 아이콘 PNG 34종 — WEAPONS 34종 전부. 벡터 drawWeaponIcon 은 로드 전/실패 시 폴백 */`.
  - `index.html` 무기 카드 안 `drawWeaponVisual(g,w.id,0,0,168,120);   // v3-3 §2-3 고화질 아이콘(12종) · 나머지 벡터` 주석 → `// v3-5 §2 고화질 아이콘 34종`.
  - 타이틀 부제(`먹선 무협 · 34무기 102기술`)·탭 숫자(`21/5/8`)·`README.md` 의 무기 수는 **그대로**(34무기 102기술 불변).
  - `README.md`: 버전 `v3-5` · 캐시 `sh-stickman-v3-5` · 검증 `tests/verify-v3-5.js` · 기준 `tests/baseline-v3-5.json` · **v3-5 새 모습**(전 무기 아이콘 34/34 — 벡터 폴백 0) · 파일 목록(신규 10장 · 사용 이미지 57 · PRECACHE 63 · 미사용 4) · "새 아트 투입 방법" 표의 `WEAPON_ICON (34)` — `huashan…bido` + v3-5 `slin·emei·kunlun·cheongseong·jeomchang·kongdong·jongnam·sonlimgwon·sonlimgak·sonlimjang`.
- `tests/verify-v3-4.js` → `git mv tests/verify-v3-4.js tests/verify-v3-5.js` 후 `v3-4`→`v3-5`, `sh-stickman-v3-4`→`sh-stickman-v3-5`, 기본 스크린샷 폴더 `../_qa/shots/sh-stickman-v3-5/`, `VERSION === 'v3-4'` → `'v3-5'`, `baseline-v3-4.json` → `baseline-v3-5.json` 치환. 원본 `verify-v3-4.js` 는 남기지 않는다.
- **기준 해시**: `tests/baseline-v3-4.json`·`v3-3`·`v3-2`·`v3-1`·`v3-0` 은 **지우지 말고 그대로 둔다**. v3-5 완성 시점 그림 기준을 **`tests/baseline-v3-5.json`** 으로 새로 측정해 커밋(테스트는 이 파일을 읽는다). 아이콘만 바뀌었으므로 무기 카드·상점 그림 해시(34무기)가 달라진다 — 복장 스프라이트·적/보스 그림 해시는 v3-4 와 같아야 한다.

---

## 2. `WEAPON_ICON` 24 → 34키 — 전 무기 고화질 아이콘

### 2-1. 정본 스니펫 (`index.html` 의 `WEAPON_ICON` 전체 — 이대로 교체)

```js
/* v3-5 §2 고화질 무기 아이콘 PNG 34종 — WEAPONS 34종 전부. 벡터 drawWeaponIcon 은 로드 전/실패 시 폴백 */
const WEAPON_ICON = {
  huashan:'./assets/wpn-huashan.png', cheonma:'./assets/wpn-cheonma.png', cheongryongdo:'./assets/wpn-cheongryongdo.png',
  yeouibong:'./assets/wpn-yeouibong.png', nunchaku:'./assets/wpn-nunchaku.png', wudang:'./assets/wpn-wudang.png',
  knightsword:'./assets/wpn-knightsword.png', arondight:'./assets/wpn-arondight.png', greatsword:'./assets/wpn-greatsword.png',
  rapier:'./assets/wpn-rapier.png', ea:'./assets/wpn-ea.png', battleaxe:'./assets/wpn-battleaxe.png',
  tagubong:'./assets/wpn-tagubong.png', ohodanmundo:'./assets/wpn-ohodanmundo.png', bingsimssanghwan:'./assets/wpn-bingsimssanghwan.png',
  baekubuchae:'./assets/wpn-baekubuchae.png', bangcheonhwageuk:'./assets/wpn-bangcheonhwageuk.png', geomungo:'./assets/wpn-geomungo.png',
  swaegeom:'./assets/wpn-swaegeom.png', pangwanpil:'./assets/wpn-pangwanpil.png', cheolchu:'./assets/wpn-cheolchu.png',
  singyeonggung:'./assets/wpn-singyeonggung.png', wollyun:'./assets/wpn-wollyun.png', bido:'./assets/wpn-bido.png',
  slin:'./assets/wpn-slin.png', emei:'./assets/wpn-emei.png', kunlun:'./assets/wpn-kunlun.png',
  cheongseong:'./assets/wpn-cheongseong.png', jeomchang:'./assets/wpn-jeomchang.png', kongdong:'./assets/wpn-kongdong.png',
  jongnam:'./assets/wpn-jongnam.png', sonlimgwon:'./assets/wpn-sonlimgwon.png', sonlimgak:'./assets/wpn-sonlimgak.png',
  sonlimjang:'./assets/wpn-sonlimjang.png'
};
```

- 기존 24키의 **순서·값 불변**. 새 10키는 위 순서·줄바꿈 그대로(동작은 객체 키라 순서 무관하나 리뷰·검증 편의).
- `loadWeaponIcons`·`WICON`·`drawWeaponVisual` **코드 수정 0** — `WEAPON_ICON` 을 순회하므로 자동으로 34종 로드, 로드되면 PNG(`E.ok && E.img.naturalWidth`), 로드 전/실패만 벡터 폴백. 결과적으로 **`drawWeaponVisual` 이 34종 모두 `true`** 를 반환해야 한다.
- 무기 탭 카드(168×120)·상점 항목(112×80)·무기 데모 모두 같은 `drawWeaponVisual` 을 쓴다 → **코드 수정 0**. `WICON[id].img.naturalWidth === 256` · `naturalHeight === 256`.
- 무기 데이터(`WEAPONS_RAW` 34줄·`SHOP_PRICE`·`VFX_THEME`·`WEAPON_OUTFIT`·`look.type`·`drawWeapon`·`drawWeaponIcon` 벡터 폴백) **변경 0**. `drawWeaponIcon` 함수는 지우지 않는다(로드 전/실패 폴백).

---

## 3. `tests/verify-v3-5.js` — 신규·갱신 검사 (권장 id, 같은 내용이면 이름은 달라도 됨)

- **`V0`** 버전·문서: `APP_VER='v3-5'` · 배지 4곳 `v3-5` · `CACHE_NAME='sh-stickman-v3-5'` · PRECACHE **63항목**(자산 57) · `manifest` 불변 · `index.html`/`sw.js`/`manifest` `http(s)://` 0 · `tests/baseline-v3-5.json` 존재(`baseline-v3-4/3/2/1/0` 보존) · README v3-5 절 · `verify-v3-4.js` 제거 · **`TASK-v3-4-done.md` SHA-256 `894050afa51e95abf54f909a4f6856eb6e902090a4ecf68f6c54b8bec4a7e11a` 불변**.
- **`SP0c`** 에셋: §준비된 자산 A 표의 신규 10장 **바이트·SHA-256** + 기존 47장 불변 + 미사용 4장 불변 = `assets/` **61파일** · `wpn-*.png` **34장** 256×256 RGBA · 신규 10장 각 **`alpha==0` RGB≠0 = 0** · **반투명 px > 0** · **불투명 px > 0** · **테두리 alpha 0** · **alpha>0 bbox 여백 ≥ 24px**(좌·우·상·하) · `index.html` 참조 **57종**(`title-keyart` 문자열 2회) · `sw.js` PRECACHE 자산 **57**(목록 정확) · ref 3장·`sprite-enemies-2.png` 참조 0.
- **`WPN35`** 전 무기 아이콘 34/34 — **신규**:
  - `WEAPON_ICON` 키 **34개** 집합 = `WEAPONS` 34 id 집합(누락 0·여분 0) · 모든 값 `'./assets/wpn-' + id + '.png'` · 해당 파일 34개 존재.
  - `WICON` 34개 전부 **`ok === true` · `failed === false` · `img.complete` · `img.naturalWidth === 256` · `img.naturalHeight === 256`** (`waitForFunction` 으로 로드 완료 대기).
  - `drawWeaponVisual` **34종 모두 `true`**(벡터 폴백 0) · 34종 각각 PNG 렌더 해시 ≠ 벡터 `drawWeaponIcon` 렌더 해시(112×80 상점 크기, 168×120 카드 크기 둘 다).
  - 무기 카드 34장 캔버스와 상점 `.sitem` 34개 캔버스가 비어 있지 않고(alpha>0 픽셀 존재) 벡터 해시와 다름 — `weapon-cards-icons.png`·`shop-two-sections.png` 스크린샷.
  - **상점 상단 스크린샷**: 새 저장(owned `slin`·`huashan`)으로 상점 열기 → `#shopOwned` 에 `slin`·`huashan` 이 아이콘과 함께, `#shopUnowned` **첫 줄 = 저렴한 순 미구매** `cheongseong 80` → `sonlimgwon 90` → `emei 100` → `jeomchang 100` → `sonlimgak 110` → `wudang 120` → `sonlimjang 130` … 이 보이는 상단 화면을 **`shop-top-v3-5.png`** 로 저장하고 사람이 눈으로 확인(내 보유 2종 + 미구매 상위가 고화질 아이콘으로 보이고 깨짐·잘림 0).
  - `WPN34`(v3-4 회귀)의 `icons === 24` → **34**(메시지도 34), 나머지 12종 조건 유지.
- **`SH4`** 상점(갱신): `.sitem` 34 · 새 저장 owned `[slin(장착), huashan]` · shop 32종 §v3-4 §4-3 순서 그대로 · **`icons === 34` · `iconOk === 34` · `visTrue === 34` · `diff === 34`**("아이콘 34 로드 · drawWeaponVisual 34 true/0 false · PNG 34종 해시 ≠ 벡터") · 구매 후 상단 이동 · `grantAllWeapons(3)` → owned 34·shop 0 `.sempty`.
- **`T2`** 세로 타이틀(회귀 + 기준 정리): 레이아웃 조건(`#titleFill` block·blur·`.tcopy` flex·카피·겹침 0·마스크·`::after`·버튼 ≥56px·무스크롤·꽃잎) 전부 그대로 PASS. **평균 밝기 기준만 실측에 맞게 정리** — v3-4 실측은 390×844 **mean 31.8 / std 32.1**, 768×1024 **mean 28.0 / std 20.9**였고(검수 재실행에서도 768×1024 6회 모두 28.0), v3-4 테스트의 일괄 `mean > 29` 기준은 768×1024 에서 1건 FAIL 을 냈다(기능 이상 아님 — v3-3 단색 16.9 대비 +11). v3-5 에서는 **std ≥ 8 유지**, `mean` 기준을 뷰포트별로 분리해 **390×844 `mean > 29`**(실측 31.8) · **768×1024 `mean > 24`**(실측 28.0) 로 두고, 두 실측값을 `REPORT.md` 에 적는다. 메시지에 "기준은 실측 맞춤(390×844 31.8 / 768×1024 28.0)" 임을 남긴다.
- **`REG`** v3-4 회귀: `verify-v3-4.js` 의 나머지 검사 전부(106개) 그대로 PASS — 기대값이 바뀌는 항목만 §4 대로 갱신.

**스크린샷 추가**: `shop-top-v3-5.png` · 4뷰포트(390×844·844×390·1024×768·1280×800) · 기존 v3-4 스크린샷 전체 유지.

---

## 4. 기존 기준 유지 (회귀 0) — v3-5 에서 기대값이 바뀌는 항목

- **데이터 불변**: 무기 34종의 id·name·weaponName·sect·c1·c2·ink·accent·desc·stats·look·combo 3타·skills 3·musou·dash·sfx·price · `OUTFITS` 9 · `STAGES` 3(보스 id·이름·hp·band·패턴) · `ENEMY` 4 · `DIFF` 3 · `GOLD_*` · `LEVEL_COST` · `SAVE_KEY` · `SPRITE_OUTFITS`·`SPRITE_ENEMIES`·`SPRITE_SWING`·`SPRITE_VFX`·`VFX_THEME`·`WEAPON_OUTFIT` · `window.__game` 기존 이름.
- **v3-4 기능 그대로**: 상점 두 구역 정렬 · 기본 복장 `basic` + 자동 복장 · `ATK_MOTION`·`atkBodyPose` · 고스트 3 · `MOVE_FX` · 4포즈 적/보스 6종(`bamboo` 포함) · `SPRITE_SWING.basic` 휘두르기 4프레임 · 고화질 VFX 4키 · `SPRITE_VFX` 9키 · 타이틀 키아트 + 세로 폰 `#titleFill`·`.tcopy` · 점프·3콤보·반투명 피격 플래시·적 모션·3스테이지 배경·세로 지면선 0.68·골드/상점/레벨/기술 해금·이펙트 위계·슬롯 구조·bench.
- **테스트 중 기대값이 바뀌는 것** (v3-5 테스트에서 갱신, 근거는 이 문서):
  - `V0`·`L5`·`P1`·`P2`·`S3`: 버전 `v3-5` · `CACHE_NAME 'sh-stickman-v3-5'` · **PRECACHE 63항목(자산 이미지 57: png 56 + jpg 1 · 아이콘 3 · 문서 3)** · `tests/baseline-v3-5.json` 존재(`baseline-v3-4/3/2/1/0` 보존) · `verify-v3-4.js` 제거 · README v3-5 절 · 배지 4곳 `v3-5`.
  - `SP0c`: 에셋 **57장(+미사용 4)** · 신규 10장 바이트·SHA-256(§A 표) · `wpn-*.png` **34장** 256×256 RGBA · `index.html` 참조 **57종** · PRECACHE 자산 **57** · ref 3·`sprite-enemies-2` 참조 0.
  - `SH4`: `icons 24→34` · `iconOk 24→34` · `visTrue 24→34` · `diff 24→34` · 메시지 "아이콘 34 로드 · drawWeaponVisual 34 true/0 false · PNG 34종 해시 ≠ 벡터".
  - `WPN34`: `icons 24→34` · 메시지 갱신(34키).
  - `T2`: `std ≥ 8` 유지 · 평균 밝기 기준 390×844 `> 29` · 768×1024 `> 24` (실측 맞춤 — §3).
  - `SP1`·`SP4`·`SP5`·`SP6`(렌더 해시): 복장 스프라이트·적/보스 그림 해시는 v3-4 와 동일. 무기 카드·상점 캔버스 해시는 `baseline-v3-5.json` 새로 측정.
  - `OFF1`·`P1`·`P2`·`P3`·`P4`·`P5`: PRECACHE 63 · 오프라인에서 신규 10장 200 · `wpn-*` 34장(256) · `console.error` 0.
  - `A1`: `imgs` 로드 = 사용 이미지 **57**(+icons 3·manifest) · ref 3 요청 0 · 외부 요청 0.
  - `G7`(bench): `bench(600) updateMs ≤ 5` 유지 · 나머지 `G1~G8`·`I1~I7`·`SC1~SC6`·`EC1~3`·`GR0/1/2`·`UI1/2`·`BG1`·`J1`·`FL1`·`EM1`·`VFX1`·`B1/B2`·`C*`·`W1~W8`·`N1`·`SK1/2`·`FX1`·`DF2`·`EN1~3`·`SW1`·`T1`·`L1/L2`·`SP7~SP10` 등 v3-4 기대값 그대로.

---

## 5. 파일

- **수정**: `index.html` · `sw.js` · `README.md` · `REPORT.md`(새로 쓴다) · `PROPOSALS.md`(갱신)
- **신규**: `tests/verify-v3-5.js` · `tests/baseline-v3-5.json` · `TASK-v3-4-done.md`(이미 `TASK.md` 에서 이름만 변경, 바이트 동일)
- **삭제**: `tests/verify-v3-4.js` (→ v3-5 로 이동)
- **불변**: `TASK.md`(새 발주서 원문) · `TASK-v3-4-done.md` · `TASK-v3-3-done.md` · `TASK-v3-2-done.md` · `TASK-v3-1-done.md` · `TASK-v3-0-done.md` · `TASK-v2-2-done.md` · `TASK-v2-1-done.md` · `TASK-v2-0-done.md` · `TASK-v1-0-done.md` · `tests/baseline-v3-0/1/2/3/4.json` · `CLAUDE.md` · `manifest.webmanifest` · **`assets/*.png`·`*.jpg` 전부(기존 51 + 신규 10 = 61장)** · 아이콘 3장 · `tools/make_icons.mjs`

---

## 6. 45분 마일스톤 (단계마다 `git add -A && git commit` — 타임아웃에도 진행이 남게)

| 경과 | 할 일 | 커밋 메시지 예 |
|---|---|---|
| 0:00~0:05 | `verify-v3-4`→`verify-v3-5` `git mv`·치환 · 버전 범프(APP_VER·배지 4·CACHE_NAME·PRECACHE 63·주석) · README 골격 | `TASK 010: v3-5 버전·검증 스크립트·PRECACHE 63항목` |
| 0:05~0:12 | **§2 `WEAPON_ICON` 34키**(새 10키 추가) · 주석 | `TASK 010: WEAPON_ICON 34키 — 전 무기 고화질 아이콘(벡터 폴백 0)` |
| 0:12~0:30 | `verify-v3-5` 신규 검사(`WPN35`·`shop-top-v3-5`) + 갱신(`V0`·`SP0c`·`SH4`·`WPN34`·`T2`·`OFF1`·`P1/P2`·`A1`·`L5`·`REG`) 작성·실행·FAIL 0 수정 | `TASK 010: verify-v3-5 신규·갱신 검사 PASS` |
| 0:30~0:40 | 스크린샷 눈 확인(상점 상단·무기 카드 34·4뷰포트) → `baseline-v3-5.json` 측정·커밋 → `REPORT.md`·`PROPOSALS.md` → 최종 커밋 | `TASK 010: 검증 PASS·REPORT` |

- **순서 엄수**: `WEAPON_ICON`(§2) → 검증(§3) → 스크린샷·REPORT. 35분이 넘으면 미세 조정을 멈추고 검증·REPORT부터 끝낸다.
- `REPORT.md` (`CLAUDE.md` §3 형식) 필수: 대응표 / `verify-v3-5.js` 명령과 `PASS n / FAIL m` / **아이콘 34/34 표**(id·파일·naturalWidth·naturalHeight·`drawWeaponVisual` 반환·PNG vs 벡터 해시 차이) / **상점 상단 스크린샷 경로와 눈 확인 내용** / **`T2` 실측값**(390×844·768×1024 std·mean)과 바꾼 기준·이유 / bench·fps / 스크린샷 경로와 눈 확인 내용 / 변경 파일·커밋 해시 / 이 브랜치(`claude/task-<7자리>`) / 미확인(실기기 60fps·소리·실제 설치·실기기 터치감).
- `PROPOSALS.md` 3~7개 (범위 밖 아이디어: 예 — 무기 아이콘 34종 소형 128px 썸네일 파생, 상점 카테고리 필터 탭, 무기 탭 카드에 "고화질 아이콘 34/34" 표시, 무기별 아이콘 호버/선택 확대 미리보기, 다음 무기 신규 추가 시 아이콘 누락 자동 경고, 타이틀·상점에 신규 아이콘 활용 배너).

---

## 7. Git · 보고

- 자동워커가 `origin/main` 의 이 `TASK.md` 커밋에서 **`claude/task-<커밋 앞 7자리>`** 브랜치를 만들어 시작한다. **`main` push·merge 금지**(`CLAUDE.md` §2). 커밋 메시지 `TASK 010: …`.
- push 는 자동워커가 이 브랜치만 한다. `TASK.md`·`TASK-*-done.md`·`CLAUDE.md`·`assets/*` 수정 금지, 스크린샷·임시 파일 커밋 금지.

---

## 8. 하지 말 것

- `assets/wpn-*.png` 10장(신규) 또는 기존 51장 수정·재저장·삭제 · `sprite-enemies-2.png`·ref 3장 삭제·참조 · `title-keyart.jpg` 재저장.
- `WEAPON_ICON` 키를 늘리다 기존 24키의 값·경로를 바꾸기 · 10키 중 빠뜨리기 · `drawWeaponVisual`·`loadWeaponIcons` 동작 변경 · **벡터 `drawWeaponIcon` 폴백 함수 삭제** · 무기 데이터(`WEAPONS_RAW`·`SHOP_PRICE`·`VFX_THEME`·`WEAPON_OUTFIT`·`look.type`) 변경 · 새 무기·새 복장 추가(34·9 그대로).
- `PRECACHE` 63항목과 다른 목록 · 신규 10장 중 빠뜨리기 · 자산 이미지 57장 외 추가 · `manifest.webmanifest` 수정.
- `T2` 의 레이아웃 조건을 느슨하게 하기 · `std ≥ 8` 낮추기 · 평균 밝기 기준을 실측 없이 임의로 바꾸기(위 실측값과 함께 REPORT 에 근거를 남긴다).
- 외부 CDN·외부 이미지·웹폰트·`http(s)://`·`fetch`/XHR/WebSocket.
- 유혈·상처·사망·공포 묘사, 6세에게 무서운 문구.
- 기존 기능 삭제(별·해금·난이도·무기 데모·복장·보스 패턴·쉬움 자동 보조·상점·레벨 해금·골드·컷인 토스트 지연·조이스틱 위 점프·3콤보·상점 두 구역·자동 복장·고스트·히트스톱·타이틀 카피·세로 폰 배경).
- `TASK.md`·`TASK-*-done.md`·`CLAUDE.md` 수정, 스크린샷·임시 파일 커밋, `verify-v3-4.js` 를 남긴 채 새 테스트만 붙이기, `baseline-v3-0/1/2/3/4.json` 삭제.
- `main` push·force push·브랜치 삭제. 미완성(아이콘 34/34 아님·벡터 폴백 남음·상점 상단 아이콘 깨짐·FAIL > 0)인 채 "완료" 보고.

---

## 9. 마무리 확인 (커밋 전 스스로)

1. `node tests/verify-v3-5.js ../_qa/shots/sh-stickman-v3-5` → **FAIL 0**.
2. 스크린샷 직접 열어 눈 확인:
   - **상점 상단(`shop-top-v3-5.png`)**: 맨 위 「👑 내 보유 무기」 에 소림 검·화산 운검 고화질 아이콘, 그 아래 「🛒 무기 상점」 저렴한 순 첫 줄들이 고화질 아이콘(청성 청죽검 80 → 황금 권갑 90 → 아미 금정검 100 …)으로 보이고, 깨진 이미지·벡터 아이콘 섞임 0.
   - **무기 고르기 탭(중국 무협 21 · 서양 5 · 특수 8)**: 34종 카드 전부 고화질 아이콘. 특히 소림 검·아미 금정검·곤륜 검·청성 청죽검·점창 직검·공동 흑철검·종남 성운검·황금 권갑·황금 발목대·금강 손갑이 새 아이콘으로 보인다(밝은 배경에서도 검은 번짐 0, 글로우 유지).
   - 4뷰포트(390×844 · 844×390 · 1024×768 · 1280×800) + 세로 타이틀: v3-4 그대로 + 무스크롤·겹침 0·`console.error`/`pageerror` 0.
3. `git status` 깨끗 · 브랜치 `claude/task-<7자리>` · `REPORT.md`·`PROPOSALS.md`·`tests/baseline-v3-5.json` 커밋 완료 · `TASK.md`·`TASK-v3-4-done.md`·`CLAUDE.md`·`assets/*` 무변경.
