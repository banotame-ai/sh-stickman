# TASK.md — TASK 005. ⚔️ 졸라맨 무쌍 `v3-0` — 시스템 대개편 1단계 (지면 착지 · 골드 상점·무기 레벨·기술 해금 · 이펙트 위계 · 시작 복장 천마)

> **한 실장 발주 (2026-12-28 21:55 KST)** · **다섯 번째 발주** — `v2-2` 라이브(`main` `43bc3d6`) 위에, 보스가 v2-2를 직접 해 보고 지시한 **시스템 대개편**을 시작한다.
> 이시스의 새 아트(HANDOFF-016~020: 기본 도복·화산·소림·VFX·적/보스)는 **아직 도착 전**이다. 그래서 이번 1단계 `v3-0` 은 **게임 구조·경제·바닥 착지·이펙트 차별화**를 코드로 끝내고, 새 아트가 오면 **표 한 줄 + PRECACHE 한 줄**로 바로 얹을 수 있는 슬롯 구조(`SPRITE_OUTFITS` / `SPRITE_ENEMIES` / `SPRITE_VFX`)까지 깔아 둔다.
> **대상 저장소**: `banotame-ai/sh-stickman` (Public · GitHub Pages `https://banotame-ai.github.io/sh-stickman/` · 하위 경로 `/sh-stickman/`)
> **앱 버전**: `APP_VER = 'v3-0'` ↔ `sw.js` `CACHE_NAME = 'sh-stickman-v3-0'` · **저장 키**: `stickmanMusou_v1` (**`v:3`**, §3-1) · **테스트 핸들**: `window.__game` (기존 이름 유지 + §3-9 추가)
> **이전 발주서**는 같은 저장소의 `TASK-v2-2-done.md` 에 **바이트 동일**로 보존돼 있다(참고용, 수정 금지). 이 문서에 없는 규칙·데이터·수치·기존 동작은 **`TASK-v2-2-done.md`·`TASK-v2-1-done.md`·`TASK-v2-0-done.md`·`CLAUDE.md`** 를 그대로 따른다 — 특히 `CLAUDE.md` §2 Git(`main` push 금지)·§6 수호용 안전 톤.

## 준비된 자산 — 저장소 `assets/` 에 이미 있음 (**수정·삭제 금지**, 이번엔 새 이미지 자산 없음)

| 파일 | 크기 | 바이트 | SHA-256 | 비고 |
|---|---|---|---|---|
| `assets/bg-moonlight.png` | 1280×720 RGB | 1,173,087 | `0c5425989009fa82ea3059f8dc17dd0e33482ac3540edf1761a0c51f7f84237a` | 스테이지 1 배경 · **돌길 경로 실측값은 §2** |
| `assets/sprite-cheonma.png` | 1024×1024 RGBA | 881,541 | `51f1b43a48e45a7994db111b548400fe4f263032b6a687d77f25d1e8be83f6c8` | 천마 흑포 4포즈 |
| `assets/sprite-wukong.png` | 1024×1024 RGBA | 847,510 | `1f22a32a48f66e88fdce3c15e83e470093c9f007348de22a1b0d4a8d6c2618ce` | 손오공 의복 v3 4포즈 |
| `assets/sprite-arthur.png` | 1024×1024 RGBA | 989,155 | `318ae4f9b973e311e37a74ba020dc61e2d6bdaecc15282c17c4f84a5aeb99133` | 아더왕 갑옷 4포즈 |

- `sw.js` `PRECACHE` 는 **지금 4장 그대로**(bg + 스프라이트 3장). 이번 발주에서는 **새 이미지 파일을 만들지 않는다**(모든 이펙트·동전·상점 UI 는 Canvas/CSS 절차).
- ref 3장(`outfits-ref.png`·`weapons-ref.png`·`enemies-ref.png`)은 **여전히 참조 0 · PRECACHE ❌ · 요청 0**.
- **없는 파일을 `src` 로 넣지 말 것**(404 → `console.error`) — `SPRITE_ENEMIES`·`SPRITE_VFX` 는 **빈 표로만** 두고, 새 아트가 실제로 들어올 때 채운다.

---

## 0. 왜 — 보스 지시 (2026-12-28 21:49 KST, 원문 그대로 — 전부 빠짐없이 반영)

> "졸라맨 게임에서 지금 졸라맨의 디자인 자체가 변경이 안 된 것 같아. 그리고 무기 디자인도 진짜 구려. 이제 무기 디자인도, 그리고 졸라맨 자체 디자인도 전부 다 이시스한테 맡기도록 해. 그리고 배경 화면이, 뭐 공중을 날아다니는 것도 아니고 좀 어색해. 바닥을 돌아다니는 형태로 배경 화면을 바꿔주고, 그리고 기술별 이펙트가 좀 많이 부족한 것 같다. 일단 게임을 해가면서 돈을 얻고 상점에서 무기를 구입하는 형태로 하고, 무기를 구입하고 나면 구입된 무기에 따라서 레벨별로 그 기술도, 어, 해금될 수 있도록 해주고. 그 기술별 이펙트나 내용들, 그리고 무쌍에서의 이펙트는 진짜 화려하게 진행을 해야 돼. 이게 그냥 기술 3개랑 일반 기술 3개랑 무쌍과는 차이점이 확실히 해야 된다는 거야. 지금 이펙트도 막 디자인도 전부 다 클로드가 해서 그런지 진짜 좀 병신 같거든. 이거 좀 다시 제대로 하도록 하자."

**한 실장 진단 (v2-2 코드 실측)**
1. **공중 부양**: `drawBackdrop` 은 배경을 화면 하단 정렬(`ch-ih`)로 그려 돌길 상단(원본 556행)이 화면 **0.69~0.75 높이**에 오는데, 플레이어 발바닥은 카메라 `cam.y = p.y-44` 때문에 화면 **0.54~0.58 높이**에 찍힌다 → 화면 높이의 **약 18~20% 공중**.

   | 뷰포트 | 현재 발바닥 화면 y(≈) | 돌길 상단(원본 556행) 화면 y | 차이 |
   |---|---|---|---|
   | 1024×768 | 435 px (0.57) | 572 px | **−137 px** |
   | 1280×800 | 451 px (0.56) | 596 px | **−145 px** |
   | 844×390 | 228 px (0.58) | 269 px | **−41 px** |
   | 390×844 | 455 px (0.54) | 629 px | **−174 px** |

   원인: ① `GROUND_Y` 같은 지면 기준이 코드에 아예 없다 ② 카메라가 `p.y-44` 를 화면 중앙에 두고, 플레이 세계 y 가 `[14, W.h-14]`(1300px) 전체라 캐릭터가 세로로 500px 넘게 더 떠다닐 수 있다 ③ 적 스폰(`spawnRingPos`)도 반경 480~640 원형이라 하늘에서 나타난다.
2. **이펙트 위계 없음**: 일반 연타·기술 1·2·3·무쌍이 모두 비슷한 크기의 절차 도형 → 보스 눈에 "기술 3개랑 일반 기술 3개랑 무쌍" 차이가 안 보인다.
3. **시작 캐릭터가 구판 졸라맨**: `saveDefault().outfit='basic'` → 첫 화면이 막대기 복장.
4. **경제 없음**: 골드·상점·무기 레벨·기술 해금이 없다.

**한 줄 목표**: v2-2 의 22무기·66기술·22무쌍·복장 9종·스테이지 3·보스 3·별·저장·오프라인을 하나도 잃지 않고, ① **지면 단일 기준 `GROUND_Y`** 로 4뷰포트 모두 발바닥이 돌길 위에 정확히 착지, ② **골드 → 🛒 상점 → 무기 구매 → 레벨업 → 기술 1/2/3 해금**, ③ **연타 < 기술1 < 기술2 < 기술3 ≪ 무쌍** 이펙트 위계, ④ **기본 복장 천마 흑포**, ⑤ **새 아트 슬롯 구조**를 60분 안에 구현·검증(FAIL 0)·보고까지 끝낸다.

### 반드시 지킬 여섯 줄
1. **지면 단일 기준 `GROUND_Y`** — 플레이어·적·보스·분신·더미·골드 드롭·기술 착탄점 전부 같은 지면 밴드(§2)를 쓰고, **4뷰포트 전부에서 발바닥 그림자가 `bg-moonlight.png` 돌길 상단~중앙에 정확히** 온다. 공중 부양이 조금이라도 남으면 FAIL.
2. **골드 → 상점 → 레벨 → 기술 해금** — 적 처치·웨이브 클리어·보스 처치·스테이지 클리어로 골드 획득(바닥 드롭·자석 흡수·HUD·`localStorage` 자동 저장 + 실패 시 메모리 폴백), `🛒 무기 상점` 에서 무기 구매·레벨업, **Lv.1=연타+기술1 / Lv.2=기술2 / Lv.3=기술3 / 무쌍=레벨 무관 100% 발동**. 6세가 몇 판 만에 다음 무기를 살 수 있는 경쾌한 수치(§3 정본 표 그대로).
3. **이펙트 위계** — 연타(가볍게) < 기술1(중) < 기술2(대) < 기술3(특대) ≪ **무쌍(체급이 다름: 0.65~0.75초 화면 어둡게 α≥0.72 + 대각선 컷인 + 충격파 링 다중 폭발 + 대형 파티클 폭풍 + 강한 흔들림 + 발동 중 무적 + 100% 황금·적색 맥동 테두리)**. §4 정본 수치를 전 22무기·66기술에 일괄 적용.
4. **기본 시작 복장 = 천마 흑포(`cheonma`)** — 새 저장·구 저장 모두 게임을 켜자마자 고화질 스프라이트가 보인다(§5). `basic` 등은 복장 패널에 그대로 남는다.
5. **v2-2 회귀 0** — 무기 22종·기술 66·무쌍 22·보법 22·복장 9·스테이지 3·보스 3·난이도 3·조이스틱/D-pad·6버튼·별·오프라인·무스크롤·`console.error`/`pageerror` 0·외부 요청 0·`bench(600)` `updateMs ≤ 5`. **기존 데이터 값(이름·한자·short·kind·hits·dmgMul·cd·색 hex·스탯·보법·무쌍명)은 불변**. 바뀌는 것은 새 기능·연출·기본값뿐.
6. **검증까지가 발주** — `tests/verify-v3-0.js`(v2-2 복사 후 갱신+신규) FAIL 0 → 4뷰포트 스크린샷 눈 확인 → `REPORT.md`·`PROPOSALS.md` → 브랜치 커밋. `main` push 금지.

---

## 1. 버전 범프 `v2-2` → `v3-0`

- `index.html`: `const APP_VER='v3-0'` (현재 372행) · HTML 배지 **4곳** `#verBadge` · `.vb.vbw` · `.vb.vbs` · `#verBadgePlay` → `v3-0`.
- `sw.js`: `const CACHE_NAME = 'sh-stickman-v3-0';` · `PRECACHE` 는 **현재 4장 그대로**(bg-moonlight + sprite 3장). 서비스워커 5대 규칙 불변.
- `manifest.webmanifest`: 내용 그대로(수정 금지).
- `README.md`: 버전 `v3-0` · 캐시 `sh-stickman-v3-0` · 검증 `tests/verify-v3-0.js` · 새 기능(지면 `GROUND_Y`·골드/상점/레벨/기술 해금·이펙트 위계·기본 복장 천마)·**"새 아트(HANDOFF-016~020) 투입 방법" 절 추가**(§5-3) · 파일 목록 갱신.
- `tests/verify-v2-2.js` → `git mv tests/verify-v2-2.js tests/verify-v3-0.js` 후 `v2-2`→`v3-0`, `sh-stickman-v2-2`→`sh-stickman-v3-0`, 기본 스크린샷 폴더 `../_qa/shots/sh-stickman-v3-0/`, `VERSION === 'v2-2'` → `'v3-0'` 치환. 원본 `verify-v2-2.js` 는 남기지 않는다.
- **옛 코드 해시 기준(SP1·SP3·SP4·R1·R2 의 BASELINE/SPRITE_BASELINE 파일 의존)은 이번 개편으로 그림이 바뀌므로, v3-0 완성 시점의 기준 해시를 `tests/baseline-v3-0.json` 으로 저장소에 커밋**하고 테스트가 그 파일을 읽게 바꾼다(다음 발주부터 회귀 비교용, PROPOSALS #6 해결). 그림이 바뀌지 않은 항목(무기 22 드로잉·적 4·보스 3·비스프라이트 복장 6종 stickman)은 그 해시를 v3-0 기준으로 측정해 넣는다.

---

## 2. 지면 단일 기준 `GROUND_Y` — 공중 부양 0 (4뷰포트)

### 2-1. 배경 실측 (정본 — `bg-moonlight.png` 1280×720, 세로 0.772·0.842·0.956)

| 구간 | 원본 이미지 행 (0~719) | 비율 | 뜻 |
|---|---|---|---|
| **돌길 상단 경계** `BG_MOON.pathTop` | **556** | 0.772 | 호수·안개 ↔ 돌길 바닥이 만나는 첫 행(수직 그래디언트 급증) |
| **돌길 상단~중앙 기준선** `BG_MOON.pathMid` | **606** | 0.842 | 발바닥 기준선이 놓여야 하는 행(상단~중앙 영역 556~622의 안쪽) |
| **돌길 앞 가장자리** `BG_MOON.pathBottom` | **688** | 0.956 | 돌길 윗면이 끝나고 앞 절벽이 시작되는 행 |

### 2-2. 좌표계 (새로 만드는 정본 상수)

```js
const GROUND = { half: 34, screenFrac: 0.845 };  // world px 반폭 · 화면 높이 대비 지면선 비율
const BG_MOON = { w:1280, h:720, pathTop:556, pathMid:606, pathBottom:688 };
```
- **`GROUND_Y` = 스테이지의 `st.h / 2`** (스테이지 1: `650`, 2: `700`, 3: `700`). 각 월드 `G.ground = { y: GROUND_Y, half: GROUND.half }`. 데모 월드 `DEMO.ground = { y: 380, half: GROUND.half }`(home.y 기준).
- **걸어 다니는 밴드** = `[GROUND_Y - 34, GROUND_Y + 34]` (세로 68 world px 깊이의 바닥 띠). 플레이어·적·보스·분신·더미·골드 드롭·기술·보스 패턴 착탄점의 **모든 y 는 이 밴드 안**이어야 한다(헬퍼 `clampGroundY(W,y)` 하나로 통일).
- **지면선 화면 y = `ch * 0.845`** (모든 뷰포트·모든 스테이지 공통). 즉 월드 `y = GROUND_Y` 는 화면 `0.845 × ch` 에 찍힌다: 1024×768→**649 px**, 1280×800→**676 px**, 844×390→**329.6 px**, 390×844→**713.2 px**.
- **화풍 유지**: `baseZoom = clamp(min(cw,ch)/520, 0.75, 1.15)`(v2-2 그대로). 밴드 화면 높이 = `34 × z × 2` → 최대 78 px(1024×768·1280×800), 최소 51 px(390×844·844×390).

### 2-3. 배경 정렬 (스테이지 1 = `bg-moonlight.png`)

- **현재 코드**(`drawBackdrop`, moon): `s = max(cw/1280, ch/720)*1.12; iw=1280*s; ih=720*s; ox = clamp(-(iw-cw)/2 - (cx-W.w/2)*0.3*z, cw-iw, 0); drawImage(im, ox, ch-ih, iw, ih);`
- **바꿀 것**: 세로 오프셋 `oy` 를 **원본 606행이 화면 `ch*0.845` 에 오도록** 정한다:
  ```js
  const s = Math.max(cw/BG_MOON.w, ch/BG_MOON.h) * 1.12;   // cover(×1.12) — 현행 그대로 써도 된다
  const iw = BG_MOON.w*s, ih = BG_MOON.h*s;
  const oy = clamp(ch*GROUND.screenFrac - BG_MOON.pathMid*s, ch - ih, 0);  // cover 조건 안에서 clamp
  const groundScreenY = oy + BG_MOON.pathMid*s;            // 실제 지면선 화면 y (보통 ch*0.845)
  ctx.drawImage(im, ox, oy, iw, ih);
  ```
  - 가로 `ox`·패럴랙스 식은 그대로(cover 유지: `iw ≥ cw`, `ox ∈ [cw-iw, 0]`).
  - 검산(위 식, ×1.12): 1024×768 `oy≈−75`(범위 −92~0 ✓) · 1280×800 `oy≈−78`(범위 −96~0 ✓) · 844×390 `oy≈−118`(범위 −142~0 ✓) · 390×844 `oy≈−83`(범위 −101~0 ✓) — 4뷰포트 모두 clamp 없이 `ch*0.845` 에 606행이 온다.
  - **검증 기준**: 4뷰포트에서 `getGround().bgRow`(지면선이 가리키는 원본 행) ∈ **[594, 618]** (606 ± 12) 그리고 밴드 위끝 행 ≥ 556 · 밴드 아래끝 행 ≤ 688. 즉 **밴드 전체가 돌길 윗면(556~688) 안**.
- **스테이지 2·3 (절차 배경)**: 지면선 화면 y 를 **스테이지 1과 같은 `ch*0.845`** 로 하고(공용 `groundScreenY(cw,ch)`), 바닥 흙/돌 그라디언트 띠의 시작 `y0` 을 `ch*0.845 - (GROUND.half * z + 22)` 로 올려 **밴드 전체가 바닥 띠 안**에 오게 한다(현재 `y0=ch*0.78` 고정 → 식으로 교체). 자갈·균열 점도 새 `y0` 기준으로 깔린다.

### 2-4. 카메라

- **가로만** 플레이어를 따라간다: `c.x += (p.x - c.x) * 0.12;` (그대로).
- **세로는 지면 고정**: `c.y = G.ground.y - (groundScreenY(cw,ch) - ch/2) / z0` (`z0 = baseZoom`). 즉 지면선이 항상 화면 `0.845×ch` 에 고정된다. `renderWorld` 의 세로 클램프(`cy = clamp(cy, hh, W.h-hh)`)는 **쓰지 않는다**(세로를 클램프하면 390×844 같은 세로 긴 화면에서 지면선이 다시 밀려 올라간다). 가로 클램프(`cx ∈ [hw, W.w-hw]`)는 유지. `startStage` 에서 `G.cam.y` 도 위 식으로 바로 세팅.
- `cam.zoom`(기술3·무쌍 펀치) 은 짧은 순간만 `z` 가 커지므로 그대로 허용(지면선이 순간적으로 살짝 흔들리는 것은 연출).
- `updateCam(W,dt)` 는 `W.isGame` 이 아니면(데모 월드) 기존 `p.y-44` 식을 그대로 쓴다.

### 2-5. 모든 개체가 같은 지면을 밟는다

- **플레이어**: `startStage` 의 `G.p.y = GROUND_Y` (현재 `st.h/2+60` 제거). `updatePlayer` 의 y 클램프 `clamp(p.y,14,W.h-14)` → `clamp(p.y, GROUND_Y-34, GROUND_Y+34)`. 넉백 `kvy`·대시 `dvy`·기술 돌진(`dash`·`dashLine`)도 같은 클램프(업데이트 끝의 공통 클램프 한 줄로 충분).
- **적**: `spawnEnemy(W,type,x,y)` — y 가 없거나 밴드 밖이면 `clampGroundY`. `spawnRingPos` → **좌우에서 등장**: `side = Math.random()<0.5?-1:1; x = clamp(p.x + side*rand(360,520), 40, W.w-40); y = GROUND_Y + rand(-34,34);` (x 가 clamp 로 막히면 반대쪽). `updateEnts` 의 `a.y = clamp(a.y, a.r, W.h-a.r)` → `clampGroundY(W, a.y)`. `updateEnemy`·`updateBoss` 의 이동·대시·돌진 끝에도 같은 클램프.
- **보스**: `spawnBoss` → `x = clamp(p.x + side*rand(380,480), 80, W.w-80); y = GROUND_Y + rand(-34,34);` (현재 원형 ±300 y 제거). `summon`·`clones`·`meteor` pts·`charge` 목표점 등 **y 를 만드는 모든 곳**(2230·2239행 등) → `GROUND_Y + rand(-34,34)` 또는 `clampGroundY`.
- **분신(`clone`)·더미**: `y` 를 밴드 안으로.
- **적 투사체(`eshots`)**: 발사 y 는 밴드 안, 비행도 밴드 밖으로 나가지 않게(플레이어가 밴드 안에 있으므로 자연히 유지 — 발사점만 확인).
- **골드 드롭**(§3-3): 떨어질 때 `x,y` 는 밴드 안, 높이는 `z`(지면 위 높이) 로만 표현 → `z=0` 이 착지.
- **공중 연출의 착지 규칙**: 골드 낙하·KO 별·`sky` 기술 착탄·보스 `meteor` — 공중에 뜨는 연출은 모두 **밴드 안의 지면 y** 로 내려와 착지한다. (플레이어·적에게 새 '점프' 조작을 추가하지는 않는다 — 넉백·대시·드롭 낙하가 모두 지면으로 돌아오면 된다.)
- **그림자**: `drawFigure` 의 발밑 타원(`ellipse(0,0,15*s,5*s)`)은 로컬 `(0,0)` = 발바닥이므로 그대로 둔다(이제 자동으로 돌길 위에 온다). `o.noShadow` 로 끄지 말 것. 골드에도 발밑 작은 그림자.

### 2-6. 검증 핸들 (필수)

- `__game.getGround()` → 현재 스테이지 기준:
  ```js
  { y: GROUND_Y, half: 34, screenY,          // 월드 (p.x, GROUND_Y) → 화면 CSS px y (지금 카메라 기준)
    bandTop: screenY - half*z, bandBottom: screenY + half*z,
    theme, zoom: z, viewport: { w, h },
    bgRow,        // 스테이지 1: screenY 가 가리키는 bg-moonlight.png 원본 행(소수 1자리). 2·3: null
    bgRowTop, bgRowBottom,  // 밴드 위끝·아래끝이 가리키는 원본 행. 2·3: null
    floorTop }    // 스테이지 2·3: 바닥 그라디언트 시작 화면 y. 1: null
  ```
- `__game.worldToScreen(x, y)` → `{ x: cssX, y: cssY }` (현재 `G` 카메라·줌·뷰포트 기준 CSS px).
- 테스트는 이 핸들 + **캔버스 픽셀 실측**으로 확인한다: 플레이어가 `step(0.3)` 정지한 뒤 캔버스에서 발밑 그림자(어두운 타원)의 중심 행이 `screenY ± 4px`, 그 행의 배경 픽셀이 돌길(원본 행 556~688)이고, 적·보스·골드의 `worldToScreen(e.x,e.y).y` 가 `[bandTop, bandBottom]` 안. 4뷰포트 × (스테이지 1·2·3 지면 불변식) 전부.

---

## 3. 골드 경제 · 상점 · 무기 레벨 · 기술 해금

### 3-1. 저장 스키마 `v:3` · 마이그레이션 · 메모리 폴백 (정본)

```js
const DEFAULT_OUTFIT='cheonma', STARTER_WEAPONS=['slin','huashan'], MAX_WLV=5;
function saveDefault(){ return {
  v:3, stars:[0,0,0], unlocked:1, weapon:'slin',
  owned:{slin:1, huashan:1},   // 무기 id → 레벨(1..5). 키가 있으면 보유.
  gold:0,
  weaponsUsed:['slin'], outfit:DEFAULT_OUTFIT, diff:'easy', pad:'stick', snd:true,
  bestCombo:0, kos:0, plays:0, clears:0, seenHelp:false
}; }
```
- `SAVE_KEY = 'stickmanMusou_v1'` 그대로. `loadSave()` 는 **v1·v2·v3 모두** 읽는다.
- `gold`: `Number.isFinite(+o.gold) && +o.gold >= 0` → `Math.floor`, 아니면 `0`.
- `owned`: 객체(배열 아님)만. 키는 `WEAPON_BY_ID` 에 있는 것만, 레벨은 `clamp(round(lv),1,5)`. 결과가 비면 `{slin:1, huashan:1}`.
  - **v1·v2 에 `owned` 가 없으면** 기본 `{slin:1, huashan:1}` 에 더해, 그 저장의 `weapon` 이 유효하면 `owned[weapon]=Math.max(owned[weapon]||0,1)` (기존에 쓰던 무기는 잃지 않는다).
- `weapon`: `owned` 에 없으면 `'slin'`(없으면 보유 중 첫 무기)으로.
- `outfit`: **v3** 저장은 유효한 값 그대로. **v1·v2 마이그레이션**은 `outfit` 이 없거나 `'basic'` 이면 **`'cheonma'`** 로 바꾼다(구 기본값 → 새 기본값; 다른 유효 복장 `arthur`·`wukong`·`huashan` 등은 유지). 잘못된 값이면 `cheonma`.
- 나머지(stars·unlocked·weaponsUsed·diff·pad·snd·bestCombo·kos·plays·clears·seenHelp)는 v2-2 규칙 그대로.
- **자동 저장**: 골드가 바뀌는 모든 순간(픽업 `addGold`, 웨이브 클리어 보너스, 보스 처치, 스테이지 클리어 보너스, 상점 구매·레벨업·장착)과 `selectOutfit`·`selectWeapon`·`finishStage` 에서 `writeSave()`.
- **메모리 폴백**: `writeSave()` 는 지금처럼 `try/catch` 후 `true/false` 반환. **저장이 실패해도 `SAVE`(메모리) 는 그대로 진실** — 모든 UI·로직·상점은 `SAVE` 를 읽으므로 게임·구매·레벨업이 정상 동작하고 오류 0. `loadSave()` 의 `localStorage.getItem` 도 try/catch 유지(실패 시 기본값).

### 3-2. 골드 획득 (정본)

```js
const GOLD_PER_ENEMY = { soldier:3, spear:4, shield:6, archer:4 }; // × goldMul, 반올림, 최소 1
const GOLD_WAVE_CLEAR = 20;      // 웨이브 1·2·3 클리어마다
const GOLD_BOSS = { bamboo:80, iron:120, dragon:180 };
const GOLD_STAGE_CLEAR = 50;     // 스테이지 클리어(win) 보너스
// DIFF 에 goldMul 추가: easy 1.0 · normal 1.15 · hard 1.3  (기존 필드·수치 불변)
```
- **적 처치**: `startKO`(또는 `koBurst`) 에서 일반 적·보스 추가 소환병·소환된 적까지 드롭. **분신(`clone`)·더미(`isDummy`) 는 0** (파밍 방지). `__game.killAll()` 도 같은 경로라 골드를 드롭한다.
- **보스 처치**: `GOLD_BOSS[bossId] × goldMul` — 동전 6~10개로 쪼개서 떨어뜨리되 **값의 합 = 정확히 그 값**(나머지는 마지막 동전에).
- **웨이브 클리어**: `updatePhase` 의 `waveClear` 진입 시 1회 `addGold(W, Math.round(GOLD_WAVE_CLEAR*goldMul))`.
- **스테이지 클리어**: `finishStage(true)` 에서 결과 모달 전에 `addGold(G, Math.round(GOLD_STAGE_CLEAR*goldMul))`. 패배해도 **그 판에 주운 골드는 이미 `SAVE.gold` 에 저장돼 유지**(잃지 않는다).
- `addGold(W,n)`: `n=Math.round(n)`; `SAVE.gold += n; W.goldRun = (W.goldRun||0)+n; writeSave();` → HUD 골드 갱신·팝. `startStage` 에서 `G.goldRun = 0`. `finishStage` 에서 결과에 `G.goldRun` 표시.

### 3-3. 골드 드롭 연출 · 자석 흡수 · HUD · 결과

- **동전 개체**: 월드에 `W.goldDrops = []` 배열 신설(clearWorld 때 비움). 각 동전 `{x, y, z, vx, vy, vz, value, age, state:'hop'|'idle'|'magnet'}`:
  - 적 KO 지점에서 `y = clampGroundY(e.y)`, `z = 16`, `vz = rand(140,220)`, `vx = rand(-70,70)`, `vy = rand(-30,30)`(밴드 안으로 clamp) → 포물선 `z` 상승·하강(`g = 520`), `z ≤ 0` 이면 `z=0`; 남은 낙하 속도가 크면 `vz = -vz*0.35` 로 한 번 튀고, 작으면 `state='idle'` (착지 완료).
  - **자석**: `age > 0.25` 이고 플레이어와의 거리 `< 110 world px` 이면 `state='magnet'` → 520 world px/s(또는 0.25초)로 플레이어에게 빨려와 16 px 이내에 `addGold(W, value)` 후 제거. **`age > 5` 초** 또는 **웨이브 클리어** 또는 **`finishStage` 직전**에는 남은 동전 전부 자동 흡수(6세 아이가 놓쳐도 다 받는다).
  - 그림: 금화(외곽 `#B8862A`·면 `#FFD75E`·하이라이트 `#FFF6C8`, 반지름 ≈ 7 world px) + 반짝임 별 1~2개(수명 0.3초). `y - z` 위치에 그리고 발밑에 `z` 가 클수록 작아지는 타원 그림자. 픽업 시 `sfx('coin')`(새 합성음: 짧은 고음 2연타) + HUD 팝.
  - `DEMO` 월드(`isGame=false`)는 드롭·픽업 없음.
- **상단 HUD 골드**: `#hudL` 안(예: `#hudStage` 아래·`#verBadgePlay` 위/옆)에 `<div id="hudGold">🪙 0</div>`. 표시는 `🪙 ` + `SAVE.gold`(천 단위 쉼표 없이 숫자만). 색 `#FFE066`·어두운 배경 캡슐·`font-weight:900`. `UI.updateHud()` 에서 값이 바뀌면 갱신 + 0.25초 `.pop`(살짝 커졌다 돌아옴). 4뷰포트에서 `#hudGold` 가 뷰포트 안이고 `#pad`·`#hudWave`·`#verBadgePlay` 와 겹치지 않아야 한다.
- **결과 모달**: `#resGold` 한 줄 추가 — `🪙 이번 판 +{G.goldRun} (가진 동전 {SAVE.gold})`. 승리·패배 모두 표시.
- **도움말(`#mdHelp`) 문구 갱신**: "적을 쓰러뜨리면 반짝이는 🪙 동전이 떨어져요. 🛒 상점에서 새 무기를 사고, 무기를 레벨업하면 기술 2·3이 차례로 열려요!" · 기존 "1·2·3 버튼" 문장은 "처음엔 1번 기술만 열려 있고, 무기를 레벨업하면 2·3번 기술이 열려요" 로.

### 3-4. 무기 가격표 (정본 22종 — `SHOP_PRICE`)

| 가격 | 무기 id (이름) |
|---|---|
| **0 (무료 시작)** | `slin` 달마검법 · `huashan` 매화검법 — 처음부터 보유 Lv.1, `slin` 기본 장착 |
| 80 | `cheongseong` 송풍검법 |
| 90 | `sonlimgwon` 소림권 |
| 100 | `emei` 금정검법 · `jeomchang` 회풍낙안검 |
| 110 | `sonlimgak` 소림각 |
| 120 | `wudang` 태극검법 |
| 130 | `sonlimjang` 소림장 |
| 200 | `kunlun` 운룡검법 · `jongnam` 천강검법 |
| 220 | `nunchaku` 쌍절곤 |
| 240 | `kongdong` 복마검법 |
| 260 | `cheongryongdo` 청룡도 |
| 300 | `cheonma` 천마검법 |
| 320 | `yeouibong` 여의봉 |
| 450 | `knightsword` 엑스칼리버 |
| 480 | `rapier` 뒤랑달 |
| 500 | `arondight` 아론다이트 |
| 600 | `greatsword` 라이온하트 |
| 650 | `ea` 에아 |
| 700 | `battleaxe` 묠니르 배틀액스 |

- 밸런스 기준(검산): 스테이지 1 한 판 클리어 ≈ 적 48마리(≈170) + 웨이브 보너스 60 + 보스 80 + 클리어 50 ≈ **360 골드**(쉬움). → 첫 판에 80~120 무기 2~3개 또는 첫 레벨업, 둘째 판에 200~300대, 3~4판이면 500~700 최상급. 6세가 몇 판 만에 다음 무기를 사는 경쾌한 속도.
- 가격표에 없는 id 가 생기면 `PRICE_DEFAULT = 300` 폴백. 표 값은 이 문서 정본 그대로.

### 3-5. 무기 레벨 1~5 · 비용 · 효과 (정본)

```js
const LEVEL_COST = { 2:120, 3:240, 4:420, 5:650 };  // LEVEL_COST[lv+1] = lv→lv+1 비용
const LEVEL_DMG = 0.12, LEVEL_MUSOU_DMG = 0.15, LEVEL_MUSOU_RANGE = 0.06;
// lv = SAVE.owned[id] (1..5)
// 공격력(연타·기술):  × (1 + 0.12*(lv-1))     Lv1 1.00 … Lv5 1.48
// 무쌍 위력:          × (1 + 0.15*(lv-1))     Lv5 1.60
// 무쌍 범위:          × (1 + 0.06*(lv-1))     Lv5 1.24
```
- 비용 누적: Lv1→5 총 **1,430 골드**(120+240+420+650). Lv.4·5 는 새 기술 없이 스탯 성장(맥스 Lv.5 = `MAX_WLV`).
- **무기 데이터(`WEAPONS`) 자체는 건드리지 않는다** — 레벨 배율은 전투 데미지 계산에서 `lv`(게임: `SAVE.owned[G.weapon]`, 데모: 3)를 곱하는 헬퍼(예: `weaponPowMul(lv)`, `weaponMusouMul(lv)`, `weaponMusouRmul(lv)`)로 적용. `skillDmg`·콤보 데미지·무쌍 스텝 데미지·무쌍 반경에 적용.
- **무쌍은 레벨과 무관하게 게이지 100% 면 발동**(Lv.1 무기라도 무쌍 가능).
- 레벨업 시: `SAVE.owned[id]++`, `writeSave()`, 상점 UI·무기 카드·HUD 잠금 즉시 갱신. 배너: Lv.2 → `Lv.2! 기술 2가 열렸어요!` · Lv.3 → `Lv.3! 기술 3이 열렸어요!` · Lv.4 → `Lv.4! 무기가 더 강해졌어요!` · Lv.5 → `Lv.5! 최고 레벨이에요!`. 새 사운드 `sfx('levelup')`(상승 아르페지오)·`sfx('buy')`(코인·종소리).

### 3-6. 기술 해금 규칙 (정본)

| 무기 레벨 | 버튼 `#btnSkill1` | `#btnSkill2` | `#btnSkill3` | `#btnMusou` |
|---|---|---|---|---|
| **Lv.1** | ✅ 해금(연타+기술 1) | 🔒 잠금 — 자물쇠 + `Lv.2` 배지 | 🔒 잠금 — 자물쇠 + `Lv.3` 배지 | ✅ 게이지 100%면 발동(위력·범위는 Lv 비례) |
| **Lv.2** | ✅ | ✅ 해금(기술 2) | 🔒 잠금 — `Lv.3` 배지 | ✅ |
| **Lv.3 이상** | ✅ | ✅ | ✅ 해금(기술 3) | ✅ |

- 판정: `skillLockLevel(i) = i+1` (i=0→1, 1→2, 2→3). `isSkillLocked(W,i)` = `lv(W) < i+1`. **데모 월드 `DEMO` 는 항상 Lv.3**(미리보기 쇼케이스에서 잠긴 기술도 "구경"으로 다 보여 준다 — `#btnDemo` 쇼케이스가 3기술+무쌍을 그대로 재생).
- `pressSkill(W,i)` 가 잠긴 기술이면: **기술 발동 안 함(false 반환)·쿨타임 소모 없음·`p.state` 그대로**, 게임 월드면 **`UI.banner('Lv.2에서 열려요!', 0.9, true)`** (i=1) / **`'Lv.3에서 열려요!'`** (i=2) + `sfx('tok',null)`. 키보드 `K/U/I`·버튼 탭 모두 같은 함수를 타므로 동일.
- **버튼 표시**(`UI.updateSkillLocks(W)`; `startStage`·`selectWeapon`·`buyWeapon`·`levelUpWeapon`·`resumeGame` 뒤 호출):
  - 잠김: `#btnSkill{2|3}` 에 `.locked` 클래스 + `.lk` 배지(`🔒 Lv.2` / `🔒 Lv.3`, 버튼 안 상단·작은 글씨, `data-locked="1"`), `.sn` 은 기술명 유지, `.num`·`.cdt` 기존 배치 그대로(**N1 레이아웃 검사가 계속 통과해야 한다 — `.num`/`.sn`/`.cdt` 영역을 가리지 말 것**). 진한 회색 톤(`filter:grayscale(.7) brightness(.75)` 등)으로 잠김 표시.
  - 해금: `.locked`·`.lk` 제거, `data-locked="0"`.
  - `setSkillLabels` 와 충돌 없게 한 곳에서 관리(기술명·번호·쿨 표시는 기존 그대로 + 잠금 표시만 얹는다).
- **무기 선택 상세 `#wSkills`**: 잠긴 슬롯(`li` 2·3번째)에 `🔒 Lv.2` / `🔒 Lv.3` 배지(`.slk`)를 붙인다(기술 이름·쿨·설명은 그대로 보여 준다 — 미리보기·쇼케이스와 같은 "구경" 정신).

### 3-7. 상점 UI (`🛒 무기 상점`) — 진입 3곳 + 흐름

- **모달 `#mdShop`** (기존 `.modal` 패턴, `#mdPause` 뒤 DOM → 어떤 화면/모달 위에도 뜬다):
  ```html
  <div class="modal" id="mdShop"><div class="mcard shopcard">
    <h3>🛒 무기 상점</h3>
    <div id="shopGold">🪙 0</div>
    <div id="shopList"> <!-- .sitem[data-id] × 22 --> </div>
    <button class="btn main" id="btnShopClose">닫기</button>
  </div></div>
  ```
  - `.sitem[data-id="<무기 id>"]`: 무기 이름(`.sname`) · 상태(`.sinfo`: 미보유 `🪙 가격` / 보유 `Lv.n` / Lv.5 `Lv.5 MAX`) · 버튼:
    - 미보유: **`.buy`** `🪙 {price} 구매` (골드가 모자라면 `.poor` — 탭하면 배너 `골드가 부족해요!` + `sfx('tok')`, 구매 안 됨)
    - 보유 & Lv<5: **`.lvup`** `레벨업 🪙 {LEVEL_COST[lv+1]}` (다음 레벨에 기술이 열리면 `→ 기술2 열림!`/`→ 기술3 열림!` 힌트, 부족 시 `.poor`) · **`.equip`** `장착`(현재 장착 무기면 `장착 중` `.on` 비활성)
    - 보유 & Lv.5: `.lvup` 대신 `MAX`
  - `#shopGold` 는 `🪙 {SAVE.gold}` — 구매·레벨업 뒤 즉시 갱신.
  - 목록은 카테고리 순(중국 무협 15 → 서양 5 → 특수 2, 가격 오름차순 정렬 권장). `#shopList` 는 모달 안에서 세로 스크롤(`overflow-y:auto; min-height:0`), 페이지 스크롤 금지.
  - 4뷰포트(특히 **844×390**)에서 모달이 화면 안에 들어오고 닫기 버튼·행 버튼이 잘리지 않으며 터치 크기 ≥ 44px(권장 48px).
- **진입 버튼 3곳**(모두 열면 `openShop()`):
  - 타이틀 `#scTitle .tbtns`: **`#btnShopTitle`** `🛒 무기 상점` (`.btn.sm` 한 줄 — 844×390 에서도 4뷰포트 무스크롤·겹침 0)
  - 무기 선택 헤더 `.whead`: **`#btnShopWeapons`** `🛒 상점` (`#btnOutfit` 와 나란히 — 390×844 에서 헤더 넘침 없음)
  - 일시정지 모달 `#mdPause`: **`#btnShopPause`** `🛒 무기 상점` (일시정지 상태 유지 — 상점을 열고 닫아도 게임은 계속 정지)
- **동작 함수**: `openShop(id?)` → `UI.renderShop()` 후 `openModal('mdShop')`; `closeShop()`; `buyWeapon(id)` → `{ok, reason}` (`'owned'|'gold'|'bad'` 실패, 성공 시 `gold-=price`, `owned[id]=1`, **`SAVE.weapon=id` 자동 장착**, `writeSave`, 상점 갱신, 무기 카드 갱신, 플레이 중이면 `setWeapon(G,id)`+`UI.setSkillLabels`+`UI.updateSkillLocks`, 배너 `새 무기 획득! {이름}`, `sfx('buy')`); `levelUpWeapon(id)` → `{ok, reason, lv}` (`'unowned'|'max'|'gold'` 실패, 성공 시 비용 차감·레벨+1·저장·갱신·배너·`sfx('levelup')`); `selectWeapon(id)` 은 **보유한 무기만** 성공(§3-8).
- 저장 실패(용량·사설 모드)에도 `SAVE` 메모리로 구매·레벨업이 정상 동작해야 한다(§3-1).

### 3-8. 무기 선택 화면 연동

- `UI.buildCards()`: 카드에 보유 상태 반영 — 미보유 카드는 `.locked` + 가격 뱃지 `.lock`(`🔒 🪙{price}`), 보유 카드는 `Lv.{n}` 뱃지 `.lv`(작게). `SAVE.weapon` 강조(`.sel`/`.picked`) 그대로.
- **미보유 카드 탭** → `SAVE.weapon` 변경 없이 **상점 열기**(`openShop(w.id)`) + `UI.banner('상점에서 살 수 있어요!', 0.9, true)`. **보유 카드 탭** → 기존처럼 `selectWeapon(id)` (상세·데모 갱신).
- `selectWeapon(id)`: `WEAPON_BY_ID[id]` 없거나 **미보유면 `false`** (SAVE 불변, 배너 안내). 보유면 기존 동작 + `UI.updateSkillLocks(G)`.
- `#btnGo`("이 무기로 출격!"): `SAVE.weapon` 은 항상 보유 무기이므로 그대로 stages 로. `#btnDemo` 쇼케이스는 `DEMO` Lv.3(§3-6) 으로 3기술+무쌍 전부 재생.
- `buildCards`/`renderWeaponTab`/`updateDetail` 는 `buyWeapon`·`levelUpWeapon`·`grantAllWeapons` 뒤 갱신(카드 재생성 시 클릭 핸들러 재바인딩).

### 3-9. `window.__game` 추가 핸들 (이름 고정 — 테스트가 쓴다)

```js
getGround(), worldToScreen(x,y),                        // §2-6
getShopCatalog(),   // [{id,name,price,owned,lv,maxLv,levelCost,canBuy,canLevel,equipped}] × 22
openShop(), closeShop(),
buyWeapon(id), levelUpWeapon(id), equipWeapon(id),      // equipWeapon = selectWeapon(보유만)
addGold(n),         // 내부 addGold(G,n) 호출 — SAVE.gold += n, writeSave, HUD 갱신 — 새 총합 반환
grantAllWeapons(lv),// 22종 전부 owned[id]=clamp(lv||3,1,5) (테스트용; writeSave·UI 갱신)
getSkillLock(i),    // {locked, needLv}
spriteSlots(),      // {outfits:[...], enemies:[...], vfx:[...]} (§5)
addSpriteSlot(kind, key, def), // Promise<boolean> — 런타임 슬롯 등록(테스트용, §5-2)
```
- `getSnapshot()` 에 `gold: SAVE.gold`, `weaponLv`, `runGold: G.goldRun`, `ownedCount: Object.keys(SAVE.owned).length`, `locks: [false, locked2, locked3]` 추가(기존 필드 유지).
- 기존 `__game` 이름·동작(`selectWeapon` 의 미보유 false 만 예외)은 그대로.

---

## 4. 이펙트 위계 — 연타 < 기술1 < 기술2 < 기술3 ≪ 무쌍

**목표**: 6세가 한눈에 "이건 그냥 베기, 이건 기술 1, 2, 3, 이건 무쌍!" 을 구분하게. 슬롯 등급 프로필을 **전 22무기·66기술에 일괄 적용**(무기별 기존 `vfx.shape`·색은 그대로 살린다).

### 4-1. 등급표 (정본 — 최소 기준, 넘는 것은 환영)

| 등급 | 궤적·모양 | 입자(1회 발동 신규 최대치, `G.partCount` 피크) | 히트스톱 | 화면 흔들림 `G.shake.a` | 줌 펀치 | 화면 연출 | 소리(`sfxLog`) |
|---|---|---|---|---|---|---|---|
| **일반 연타 1~3타** | 작은 근접 호(`arc` 반경 ≤ 무기 사거리의 1.15배, 굵기 ≤ 10) + 잔상 1겹 + **작은 스파크** | **4~14** (단일 대상 기준) | **0 ms** | **0** | 0 | 없음(기술명 팝 ❌, 링 ❌) | `swing`·`hit` |
| **기술 1** (Lv.1) | **전방 쾌속 단일** — 가는 호·직선·찌르기, 반경·길이 ≥ 콤보×1.4 | **≥ 18** | **30~60 ms** | **1.5~4** | 0~0.03 | 2~3레이어 궤적(흰 심→accent→ink) + **기술명 붓글씨 팝(작게)** | `skill1` (슬롯1 전용) |
| **기술 2** (Lv.2) | **광역·돌진·연속** — 넓은 호·다단 참격·돌진 궤적, 범위 ≥ 기술1×1.3 | **≥ 32** | **60~100 ms** | **≥ 3** | 0.03~0.05 | 3~4레이어 + 잔상 2~3겹 + **기술명 팝(중간)** | `skill2` |
| **기술 3** (Lv.3) | **대범위·특수** — 오라·충격파 링·낙하 기둥, 범위 ≥ 기술2×1.2 | **≥ 48** | **≥ 80 ms** (기본 150 유지) | **≥ 5** (기본 12 유지) | **≥ 0.08** | 기술명 팝(크게, 한자 포함) + **충격파 링 2겹** + 바닥 균열/기둥 | `skill3` (저음 임팩트) |
| **무쌍** (Lv 무관) | **`0.65~0.75초` 화면 어둡게(검정 α ≥ 0.72) + 대각선 컷인 배너(무기명·무쌍 이름·"무쌍 난무!")** → 필살 난무 | **발동 전체 누적 ≥ 120** (동시 피크 ≥ 60) | **피니시 ≥ 100 ms** | **피니시 ≥ 12**, 난무 중 ≥ 6 | **≥ 0.10** (피니시) | **충격파 링 다중 ≥ 3** + 수묵/번개/불꽃/성광 **대형 파티클 폭풍** + 섬광 + 큰 오라 | `musou` + 피니시 저음 |

### 4-2. 일반 연타 (가볍게 다이어트)

- 지금의 콤보 이펙트(호·스파크)를 **가볍고 경쾌하게** 유지·정리: 호 두께 ↓, 잔상 1겹, 스파크 4~10개, `addHitstop`/`addShake` 0, 링·기술명 팝 없음.
- 콤보 데미지·타수·`comboTime`·판정(shape)은 그대로(레벨 배율만 §3-5).

### 4-3. 기술 1 / 2 / 3 (슬롯 등급 프로필)

- **공통**: 모든 기술 발동 시 ① 3층 궤적(흰 심 → `w.accent` → `w.ink` 외곽) ② 지면 충격 링(타원 `scaleY ≈ 0.35` 로 **지면에 눌린** 링 — 공중에 뜬 원 ❌) ③ 발밑 먼지·먹물/불꽃 스플래시 ④ **기술 이름 붓글씨 팝**(기존 `drawFootworkName` 스타일 재사용, 0.45~0.6초, 슬롯 1<2<3 크기) ⑤ 슬롯별 `sfx('skill'+n)` + 히트스톱·흔들림·줌 차등.
- **기술 1 = 단일/전방 쾌속**: 짧고 날카롭게. 잔상 1~2겹. `hitstop 30~60ms`, `shake 1.5~4`.
- **기술 2 = 광역/돌진/연속**: 넓게·길게·여러 번. 잔상 2~3겹, `hitstop 60~100ms`, `shake ≥ 3`, 소형 충격 링 1겹 추가.
- **기술 3 = 대범위/특수**: 가장 크고 화려. 충격파 링 **2겹 이상**, 바닥 균열/기둥/오라 기둥 중 해당 kind 에 맞는 것, `hitstop ≥ 80ms`(현 150 유지), `shake ≥ 5`(현 12 유지), `camPunch ≥ 0.08`(현 0.08 유지), 대형 파티클 ≥ 48.
- **`skillTiming` 의 기본 히트스톱·흔들림을 슬롯별로 분리**: 현재 `n>=6?90:120` 공통 → 슬롯 0: `hs 40~50, shake 2~3` / 슬롯 1: `hs 70~90, shake 4~5` / 슬롯 2: `hs 150, shake 12` 로 덮어쓰기(데이터의 명시 `hitstop`/`shake` 가 있으면 그 값 존중). 쿨·타수·배수·kind 는 불변.
- **파티클 보강**: `burst`·`part` 로 슬롯별 최소 입자(≥18/32/48)를 채운다 — 특히 buff 형(`aura`·`counter`)·단타(`slashX`·`extend`)·투사체(`proj`·`multiProj`)도 발동 순간 주변에 슬롯 등급에 맞는 링·파티클·궤적을 추가. `PART_MAX` 는 필요하면 최대 800까지 늘려도 된다(성능 `bench` ≤ 5ms 유지).
- 기존 무기별 `vfx.shape`·`fxLog` 태그(`skill1:…` 등)·`W5` 검사(무기 22종 fx 집합 서로 다름)는 유지.

### 4-4. 무쌍(MUSOU) — 체급이 완전히 다른 필살 연출

- **컷인**: `0.65~0.75초`(현 0.65 유지) · **전체 화면 어둡게 α ≥ 0.72**(현 0.55 → 상향) · 대각선(-18°) 붓터치 배너(무기명 · 무쌍 이름 · "무쌍 난무!") 유지 + **방사형 속도선/먹물 튀김** 몇 줄 추가. `W.cutin.active` 동안 플레이어는 `idle` 포즈, 상대 시간 0.35배.
- **발동 중**: **무적**(`damagePlayer` 가 `p.state==='musou'||cutin.active` 를 거부 — 유지). 무쌍 오라·확대(스프라이트 ×1.14)·잔상 유지.
- **난무**: 매 타격 틱마다 기존 무기별 `musou.segs` 연출 유지 + **주기적 충격파 링**(2~3틱마다 지면에 눌린 큰 링) + 파티클 밀도 상향(전체 누적 ≥ 120).
- **피니시(`final` step)**: ① **충격파 링 3겹 이상**(반경 `musouR`의 1.0×·1.25×·1.55×, 굵게, 빠르게 확장) ② 대형 파티클 폭발 ≥ 40(무기 색 `accent/c1/c2` + 흰 심) ③ `addShake ≥ 12` · `camPunch ≥ 0.10` · `addHitstop ≥ 100ms` ④ 섬광(`addFlash` accent, 0.3초) ⑤ **큰 수묵/번개/불꽃/성광 폭풍**(무기 성질: `sumi` → 먹물 붓줄기·먹물 방울 / 서양·번개 → 성광·번개 기둥 / 불꽃 계열 → 불기둥).
- **무쌍 버튼 100% 표시**: `#btnMusou.ready` 는 기존 `pulse`(스케일·밝기) + **황금/적색 맥동 테두리**(`box-shadow` 키프레임, 색 `#FFD75E` ↔ `#FF3B30`). 게이지 < 100 이면 `.dim` 그대로.
- **무쌍 위력·범위**는 무기 Lv 배율(§3-5) 적용 — Lv.1 무기라도 게이지 100%면 발동.

### 4-5. 검증 지표 (`verify-v3-0.js` — 전 22무기)

- 같은 더미 1~3마리(등급 모두 **같은 조건**으로 통일) 배치(`setSpawn(false)`·`clearEnts()`·`spawnDummy`) 후 각각 발동해 `step` 샘플링으로 측정: `partCount` 피크(`G.partCount`), `fxLog` 신규 수, `G.hitstop` 최대, `G.shake.a` 최대, `G.cam.zoom` 최대.
- 전 22무기에서: `combo.hs===0 && combo.shake===0` · `combo.parts < s1.parts < s2.parts < s3.parts` (권장 비 `combo ≤ 14 < 18 ≤ s1 < 32 ≤ s2 < 48 ≤ s3`) · `s1.hs ∈ [30,60]` · `s2.hs ∈ [60,100]` · `s3.hs ≥ 80` · `s1.shake ∈ [1.5,4]` · `s2.shake ≥ 3` · `s3.shake ≥ 5` · `s3.zoom ≥ 0.08` · `fxLog` 수 `combo < s1 < s2 < s3`.
- 무쌍: 컷인 지속 `0.60~0.80초`, 컷인 중 화면 어둡게 α ≥ 0.72, 누적 파티클 ≥ 120, 피니시 `hitstop ≥ 100`·`shake ≥ 12`·`zoom ≥ 0.10`, `fxLog` 링 항목 ≥ 3, `gauge` 0 으로 초기화, `damagePlayer` 무적. `#btnMusou` 가 100%에서 `.ready` + 황금/적색 키프레임(`#FFD75E`·`#FF3B30`) CSS 존재.
- `sfxLog`: 발동마다 `skill1`/`skill2`/`skill3`/`musou` id 가 서로 다르게 기록.

---

## 5. 시작 복장 천마 흑포 + 스프라이트 슬롯 구조 (`SPRITE_OUTFITS` / `SPRITE_ENEMIES` / `SPRITE_VFX`)

### 5-1. 기본 복장

- `saveDefault().outfit = 'cheonma'` (`DEFAULT_OUTFIT`). v1·v2 마이그레이션에서 `outfit` 이 없거나 `'basic'` 이면 `'cheonma'` (§3-1).
- 결과: 새 저장·기존 저장 모두 **타이틀·스테이지 카드·플레이·무기 데모·무쌍 컷인에서 천마 스프라이트**가 보인다(`TITLE_SPRITE_OUTFIT='cheonma'` 로직 그대로). `SAVE.outfit` 저장·복장 패널 선택·복장 9종 데이터는 그대로(`basic`·`huashan`·`shaolin`·`lancelot`·`lionheart`·`gilgamesh` 6종은 아직 stickman — HANDOFF-016~018 오면 스프라이트로 교체).
- **복장 패널 표시 순서**: 스프라이트 3종 먼저 — `cheonma` · `wukong` · `arthur` → `basic` · `huashan` · `shaolin` · `lancelot` · `lionheart` · `gilgamesh` (앞에 있는 것이 기본에 가깝게; `OUTFITS` 배열 데이터 자체는 불변, `#oGrid` 렌더 순서만).
- `drawOutfitCards` 는 스프라이트 3장에 스프라이트, 6복장에 stickman — 그대로.

### 5-2. 슬롯 구조 (새 아트 투입 대비 — **빈 표로 시작, 없는 파일 로드 금지**)

```js
/* ① 복장 스프라이트 — 지금 3종 그대로. HANDOFF-016~018(기본·화산·소림) 도착 시
   basic:{ src:'./assets/sprite-basic.png', idleH:<실측>, aura:'#8FB4FF', frames:{ idle:{sx,sy,bottomY,cx}, run:{…}, attack:{…}, musou:{…} } } 한 줄 추가 */
const SPRITE_OUTFITS = { cheonma:{…}, wukong:{…}, arthur:{…} };   // 기존 표 유지

/* ② 적·보스 스프라이트 — HANDOFF-020 도착 시 한 줄 추가. key = ENEMY 타입 id(soldier·spear·shield·archer) / 보스 id(bamboo·iron·dragon) */
const SPRITE_ENEMIES = {};   // 예: soldier:{ src:'./assets/sprite-enemy-soldier.png', idleH:<실측>, frames:{ idle:{sx:0,sy:0,bottomY:?,cx:?}, run:{…}, attack:{…}, musou:{…} } }

/* ③ 기술·무쌍 VFX 스프라이트 — HANDOFF-019 도착 시 한 줄 추가. key = 'combo'|'skill1'|'skill2'|'skill3'|'musou'|'musou-finish' */
const SPRITE_VFX = {};       // 예: skill1:{ src:'./assets/vfx-skill1.png', sx:0, sy:0, sw:512, sh:512, anchor:[0.5,0.62], scale:1.0, life:0.28,
                             //        tint:null, frames:[{sx:0,sy:0,sw:512,sh:512}] }  (2×2 시트면 frames 4칸)
```
- **`SPRITE_OUTFITS` 그리기**(v2-2 `drawHeroSprite`)는 그대로. **`SPRITE_ENEMIES`**: `drawFigure` 에서 적/보스(`o.enemy`)이고 `SPRITE_ENEMIES[key]`(`key = o.boss || o.etype`)가 로드돼 있으면 `drawEnemySprite(ctx,o)` 를 먼저 시도(성공 시 `ctx.restore(); return;`, 실패/미로드 시 기존 stickman 적 그림 fallback). **`SPRITE_VFX`**: `drawVfxSprite(ctx, W, key, x, y, t, rot, sc)` 헬퍼 — 기술 발동/착탄·무쌍 컷인/피니시 지점에서 `key` 슬롯이 로드돼 있으면 시트 프레임을 `globalCompositeOperation`(lighter/sparkle, `blend` 필드)로 그리고 `true`, 없으면 `false`(지금의 절차 VFX 계속).
- **로더**: `loadSprites()` 가 `SPRITE_OUTFITS` + `SPRITE_ENEMIES` + `SPRITE_VFX` 를 모두 순회(빈 표 → Image 요청 0). 각 항목은 `{src, ok, img, failed}` — 로드 성공 시 `ok=true`, 실패 시 `failed=true` + fallback.
- **`__game.addSpriteSlot(kind, key, def)`**: 런타임에 슬롯 표에 등록하고 `new Image()` 로 로드해 `Promise<boolean>` 반환 (`kind` ∈ `'outfit' | 'enemy' | 'vfx'`). 테스트가 작은 `data:` PNG 로 등록 → `drawVfxSprite`/`drawEnemySprite` 가 `true` 를 돌려주고 캔버스 픽셀이 바뀌는지 확인 후, 표에서 지운다.
- **`__game.spriteSlots()`** → `{ outfits:[...ids], enemies:[...ids], vfx:[...ids] }` (지금은 outfits 3·enemies 0·vfx 0).
- **`sw.js` PRECACHE 는 지금 4장 그대로** — 새 표가 비어 있으니 추가 없음. (없는 파일을 PRECACHE·`src` 에 넣으면 404 error.)

### 5-3. HANDOFF-016~020 도착 시 교체 절차 (README 에 적는다)

1. PNG 를 `assets/` 에 넣는다(`sprite-basic.png`·`sprite-huashan.png`·`sprite-shaolin.png`·`sprite-enemy-*.png`·`vfx-*.png` — 1024×1024 2×2 시트, 4포즈).
2. 표에 **한 줄** 추가(`SPRITE_OUTFITS.basic = {…}` / `SPRITE_ENEMIES.soldier = {…}` / `SPRITE_VFX.skill1 = {…}`) — `idleH`·`bottomY`·`cx` 실측값은 v2-2 TASK §2-3 방식으로 측정.
3. `sw.js` `PRECACHE` 에 그 PNG **한 줄** 추가 + `CACHE_NAME`/`APP_VER` 버전 범프.
4. (선택) `DEFAULT_OUTFIT` 은 `cheonma` 유지 — 기본 도복이 도착하면 `basic` 으로 바꿀지 그때 결정(PROPOSALS 에 적어 둔다).

### 5-4. 검증

- 새 저장: `SAVE.outfit === 'cheonma'` · 타이틀 캔버스 = 천마 스프라이트 · `localStorage` 값 `outfit:'cheonma'` · v2 세이브(`outfit:'basic'`, `weapon:'cheonma'` 등) → `outfit:'cheonma'`, 기존 무기 `owned` 에 1 로 보존 · v2 세이브(`outfit:'arthur'`) → `'arthur'` 유지 · 복장 패널 9카드(스프라이트 3·stickman 6) 순서.
- 슬롯: `spriteSlots()` = outfits 3 / enemies [] / vfx []; `SPRITE_ENEMIES`·`SPRITE_VFX` 객체 존재; `addSpriteSlot('vfx','test', dataURL)` → true & 그릴 때 픽셀 변화; 등록 전후 추가 네트워크 요청 0(정적 자산 4장 외).

---

## 6. 기존 기준 유지 (회귀 0)

- **데이터 불변**: `WEAPONS` 22종(66기술 이름·한자·short·kind·hits·dmgMul·cd·색 hex·스탯·무쌍명·무쌍 연출·보법 22) · `OUTFITS` 9종(id·이름·팔레트·desc) · `STAGES` 3 · `ENEMY` 4 · `DIFF` 3(dmg 8/12/16 · hpMul · assist — `goldMul` 만 추가) · 보스 3 · `SAVE_KEY` · `window.__game` 기존 이름. `verify-v3-0.js` 의 S2·S5·O1·G4 정본 표는 **그대로 PASS**.
- **화면 흐름·조작**: 타이틀→무기→스테이지→플레이→결과, 일시정지, 설정(난이도·조이스틱↔D-pad·소리), 설치 안내, 복장 패널, 무기 카드·상세·데모(쇼케이스), 조이스틱/D-pad/키보드(WASD·J·K/U/I·L·Space·Esc/P), 멀티터치, 쉬움 자동 보조, 별·해금·저장(`plays`·`kos`·`bestCombo`·`clears`).
- **기존 테스트 중 기대값이 바뀌는 것**(v3-0 테스트에서 갱신, 근거는 이 문서):
  - `SP3`·`O1`(기본 복장 basic → **cheonma**), `G6`(저장 v3·outfit cheonma·owned·gold, 깨진 JSON 기본값).
  - 22무기 전수 검사(W1~W8·I6·I7 등): 시작 시 `__game.grantAllWeapons(3)` 로 전 무기·전 기술 해금 후 같은 기준으로 측정(데이터·동작은 v2-2 그대로).
  - `I2`(위로 이동): 플레이 y 는 이제 밴드 `[GROUND_Y−34, GROUND_Y+34]` 안에서만 움직인다 — 위로 밀면 `p.y` 가 줄다가 `GROUND_Y−34` 에서 멈춘다(하늘로 계속 올라가지 않음).
  - `B1`/`B2`(배경 단독 픽셀 비교): 새 배경 정렬(oy·0.845)에 맞춰 기준 영역을 다시 잡는다(상단 배경 단독 비교는 유지).
  - 레이아웃 `L3`·`L4`·`L7`·`L8`·`L8a`·`L8b`·`N1`·`N2`: 새 HUD `#hudGold`·상점 버튼 3곳·잠금 기술 배지·상점 모달을 검사 목록에 넣어 4뷰포트 무스크롤·겹침 0·터치 크기·라벨 잘림 0 유지.
  - `W8`(기술3 히트스톱·줌·파티클 ≥40), `W4`(무쌍), `G2`/`G3`(보스 격파→결과)는 새 이펙트·골드와 함께 그대로 통과 + 골드 기대값 추가.
- **오프라인 PWA**: 서비스워커 5규칙·캐시 `sh-stickman-v3-0`·`PRECACHE` 4장·오프라인 S1/S2·`P4` network-first·`OFF1`(3복장 오프라인 플레이, `sprite-*.png` 캐시 200) 그대로.
- **품질**: `console.error` 0 · `pageerror` 0 · 외부 요청 0 · `http(s)://` 0(주석 포함) · 4뷰포트 무스크롤 · `bench(600)` `updateMs ≤ 5` · `imgs` 로드 = bg + sprite 3장 = 4장뿐(ref 3장 요청 0) · 유혈/사망/공포 문구 0.

---

## 7. `tests/verify-v3-0.js` — 신규·갱신 검사 (권장 id, 같은 내용이면 이름은 달라도 됨)

- **`V0`** 버전·문서: `APP_VER='v3-0'`·배지 4곳 `v3-0`·`CACHE_NAME='sh-stickman-v3-0'`·PRECACHE 4장(bg+3 sprite)·`manifest` 불변·`index.html`/`sw.js`/`manifest` 에 `http(s)://` 0·`tests/baseline-v3-0.json` 존재·README 새 절.
- **`GR0`** 지면 좌표계·4뷰포트 매핑: `getGround()` 필드·`y===st.h/2`·`half===34`; 스테이지 1: `bgRow ∈ [594,618]`·`bgRowTop ≥ 556`·`bgRowBottom ≤ 688`; 스테이지 2·3: `floorTop ≤ bandTop`·`bandBottom ≤ ch`; `screenY ≈ ch*0.845 ±2%` — 4뷰포트 × 3스테이지.
- **`GR1`** 4뷰포트 픽셀 착지: 플레이 정지 후 캔버스에서 발밑 그림자 중심 행 = `getGround().screenY ± 4px`, 그 행 배경 = 돌길 행(556~688), 천마 스프라이트 발바닥이 지면선 ±3 world px; 스폰된 적·보스·`G.goldDrops` 의 `worldToScreen(e.x,e.y).y ∈ [bandTop, bandBottom]`; 스크린샷 `ground-<뷰포트>.png`.
- **`GR2`** 이동·스폰· 착지: 위/아래 이동이 밴드 안에서만(clamp, `p.y` 가 `GROUND_Y±34` 벗어남 0, 0.5초 이상 유지); 일반 웨이브 스폰 20마리 `e.y ∈ band`(하늘 스폰 0); 3초 추격 이동 뒤 전 적 `e.y ∈ band`; 보스 스폰 y ∈ band; 적 KO → 골드 `z` 하강 후 `z===0` 착지 & `y ∈ band`.
- **`EC1`** 골드 획득·HUD·저장: 새 저장 gold 0; 졸병 KO → 드롭 → 흡수 후 `SAVE.gold===3`(easy)·`#hudGold` 에 `3`·`localStorage` gold 3; 웨이브 클리어 +20; 보스 KO +80(스테이지1)·보스 동전 합 = 80; 스테이지 클리어 +50·`#resGold` 에 `+{goldRun}`; `normal` 배율 1.15(졸병 3→3, 창병 4→5 등 round 검산 — 예: 4×1.15=4.6→5); 새로고침 유지; `killAll()` 도 드롭.
- **`EC2`** 드롭 물리·자석·자동 흡수: 동전 필드(`x,y,z,vx,vy,vz,value,state`), `hop→idle`(z 0), 110 px 이내 magnet, `age>5`·웨이브 클리어·`finishStage` 직전 잔여 동전 전부 흡수(못 받는 동전 0), `DEMO` 월드는 드롭 0.
- **`EC3`** 저장 실패 폴백·마이그레이션: `Storage.prototype.setItem` 을 throw 로 바꿔도 `addGold(50)`·`buyWeapon`·`levelUpWeapon` 이 메모리 `SAVE` 로 정상(오류 0), 되돌리면 저장 복구; 깨진 JSON·`{}` → 기본값(v3·gold 0·owned slin/huashan 1·outfit cheonma); v1 세이브 → v3 마이그레이션(별·무기·난이도·kos 유지, outfit cheonma, `owned` 에 기존 weapon 보존); v2 세이브 `outfit:'arthur'` 유지.
- **`SH1`** 상점 UI·진입 3곳·4뷰포트: `#btnShopTitle`·`#btnShopWeapons`·`#btnShopPause` 각각 → `#mdShop.on`; `.sitem` 22개·data-id 22개 전부; `#shopGold` = `🪙 {SAVE.gold}`; 닫기 동작; 일시정지에서 열고 닫아도 `G.paused===true`; 4뷰포트에서 모달·버튼이 뷰포트 안·페이지 무스크롤·터치 ≥44px; 스크린샷 `shop-<뷰포트>.png`.
- **`SH2`** 구매·레벨업·장착 정본: `getShopCatalog()` 무료 2종(slin·huashan, price 0, owned lv1)·나머지 20종 가격표(§3-4 값 그대로); 골드 부족 구매 실패(`reason:'gold'`, gold 불변); `addGold(80)` → `buyWeapon('cheongseong')` ok → gold 0·`owned.cheongseong===1`·`SAVE.weapon==='cheongseong'`; 이미 보유 구매 실패; 레벨업 비용 120/240/420/650 차례 검산·합 1430; Lv.5 후 `'max'`; 다른 보유 무기 `equipWeapon`; 새로고침 후 gold·owned·weapon 유지.
- **`SH3`** 카드 잠금·`selectWeapon`: 미보유 카드 `.locked`·가격 뱃지; `selectWeapon(unowned)` false & `SAVE.weapon` 불변; 미보유 카드 클릭 → 상점 열림; `grantAllWeapons(3)` → 22카드 `.locked` 0·`selectWeapon` 22/22 ok; 보유 카드 Lv 뱃지.
- **`SK1`** 기술 해금: Lv.1 — `pressSkill(1)` false·`#smallBanner` `'Lv.2에서 열려요!'`·`p.state==='idle'`·`skillCd[1]===0`·`#btnSkill2.locked`·`.lk` 에 `Lv.2`; `pressSkill(2)` → `'Lv.3에서 열려요!'`·`#btnSkill3.locked`·`Lv.3`; `pressSkill(0)` 성공(더미 hits === skill1.hits). Lv.2 — skill2 성공·skill3 잠김. Lv.3 — 3기술 전부 성공. 레벨업 직후·구매 직후 HUD 잠금 즉시 갱신(새로고침 없이). 22무기 전수: Lv.1 잠김 2/3 · `grantAllWeapons(3)` 해금 22/22 · `#wSkills` 잠금 배지. 키보드 U/I 도 잠금 시 안내.
- **`SK2`** 레벨 배율: 같은 더미에 Lv.1 vs Lv.3 기술1 데미지 비 ≈ 1.24(±0.02), 콤보 데미지 비 ≈ 1.24, Lv.1 vs Lv.5 무쌍 데미지 비 ≈ 1.60·반경 비 ≈ 1.24; Lv.1 무기에서 게이지 100 → 무쌍 발동 가능.
- **`FX1`** 이펙트 위계(전 22무기, §4-5 지표): `combo < s1 < s2 < s3` 파티클·`fxLog` 수, 히트스톱·흔들림·줌 구간, `combo.hs===0·shake===0`, 무쌍 누적 파티클 ≥120·피니시 `hs≥100·shake≥12·zoom≥0.10`·링 ≥3·컷인 0.60~0.80초·어둡게 α≥0.72·무적·게이지 0·`.ready` 황금/적색 키프레임; `sfxLog` 에 `skill1/2/3`·`musou` 구분.
- **`FX2`** 무쌍 버튼: 게이지 <100 `.dim`·무 `.ready`; 100 에서 `.ready`; `skill3` 캐스팅 중 `cam.zoom > 1.01`·`hitstop≥80`·파티클 ≥48(기존 W8 확장).
- **`SP10`** 슬롯 구조: `spriteSlots()` outfits 3/enemies 0/vfx 0; `addSpriteSlot('vfx','test', dataURL)` → true·`drawVfxSprite` true·캔버스 픽셀 변화·`spriteSlots().vfx` 에 `test`; 정리 후 빈 배열; `addSpriteSlot('enemy', …)` 유사; 추가 네트워크 요청 0.
- **`DF1`** 기본 복장: 새 저장 `outfit cheonma`·타이틀 천마 스프라이트·복장 패널 순서(cheonma·wukong·arthur 먼저)·9카드 존재·`basic` 선택 시 stickman·`SAVE.outfit` 저장/로드.
- **`REG`** v2-2 회귀: §6 목록 그대로(데이터 정본 표·22무기 66기술 22무쌍 22보법·보스 3·난이도·조이스틱/D-pad·멀티터치·자동 보조·별/해금/저장·도움말 문구·오프라인·`bench`·무스크롤·외부 요청 0·오류 0).

**스크린샷 추가**: `title-cheonma.png` · `ground-1024x768.png` · `ground-1280x800.png` · `ground-844x390.png` · `ground-390x844.png` · `stage2-ground-1024x768.png` · `shop-1024x768.png` · `shop-844x390.png` · `locked-skills.png` · `skill1-<id>.png` · `skill2-<id>.png` · `skill3-<id>.png` · `musou-cutin.png` · `musou-finish.png` · `result-gold.png` · `outfits-panel.png` — 눈으로 **발이 돌길 위 · 공중 부양 0 · 잠금 배지 · 무쌍 컷인/폭발 체급** 확인.

---

## 8. 파일

- **수정**: `index.html` · `sw.js` · `README.md` · `REPORT.md`(새로 쓴다) · `PROPOSALS.md`(갱신)
- **신규**: `tests/verify-v3-0.js` (v2-2 복사·갱신) · `tests/baseline-v3-0.json` (v3-0 기준 해시) · `TASK-v2-2-done.md` (이미 `TASK.md` 에서 이름만 변경, 바이트 동일)
- **삭제**: `tests/verify-v2-2.js` (→ v3-0 로 이동)
- **불변**: `TASK.md`(새 발주서 원문) · `TASK-v2-2-done.md` · `TASK-v2-1-done.md` · `TASK-v2-0-done.md` · `TASK-v1-0-done.md` · `CLAUDE.md` · `manifest.webmanifest` · `assets/*.png` 전부(bg·sprite 3·ref 3) · 아이콘 3장 · `tools/make_icons.mjs`

---

## 9. 60분 마일스톤 (단계마다 `git add -A && git commit` — 타임아웃에도 진행이 남게)

| 경과 | 할 일 | 커밋 메시지 예 |
|---|---|---|
| 0:00~0:05 | `verify-v2-2` → `verify-v3-0` `git mv`·치환 · `v3-0` 버전 범프(APP_VER·배지 4·CACHE_NAME) · README 골격 | `TASK 005: v3-0 버전·검증 스크립트` |
| 0:05~0:18 | **§2 지면**: `GROUND`·`BG_MOON`·`groundScreenY`·`drawBackdrop` oy·카메라 cy 고정·`clampGroundY` 전 개체·스폰 좌우·`getGround`/`worldToScreen` | `TASK 005: 지면 GROUND_Y 착지·배경 정렬` |
| 0:18~0:34 | **§3 경제**: 저장 v3·마이그레이션·`addGold`·`goldDrops` 물리/자석·`#hudGold`·결과 `#resGold`·`#mdShop` 상점 UI·진입 3곳·`buyWeapon`/`levelUpWeapon`/`selectWeapon`·기술 잠금·`updateSkillLocks`·카드 잠금 | `TASK 005: 골드 상점·무기 레벨·기술 해금` |
| 0:34~0:45 | **§4 이펙트**: 슬롯별 히트스톱·흔들림·줌 분리 · 기술 1/2/3 보강(링·레이어·기술명 팝·파티클) · 연타 다이어트 · 무쌍 컷인 α0.72·피니시 링3·파티클 폭풍·버튼 펄스 | `TASK 005: 이펙트 위계·무쌍 필살 연출` |
| 0:45~0:52 | **§5**: 기본 복장 천마·복장 순서·`SPRITE_ENEMIES`/`SPRITE_VFX` 슬롯·훅·`addSpriteSlot`·`spriteSlots`·README 투입 절차 | `TASK 005: 천마 기본·스프라이트 슬롯` |
| 0:52~1:00 | `verify-v3-0` 신규 검사(`GR0`~`DF1`·`REG` 갱신) 작성·실행·FAIL 0 수정 → 4뷰포트 스크린샷 눈 확인 → `baseline-v3-0.json` 측정·커밋 → `REPORT.md`·`PROPOSALS.md` → 최종 커밋 | `TASK 005: 검증 PASS·REPORT` |

- **순서 엄수**: 지면(§2) → 경제·상점(§3) → 이펙트(§4) → 슬롯(§5) → 검증. 45분이 넘으면 이펙트 다듬기를 멈추고 검증·REPORT부터 끝낸다(기능이 다 도는 것이 먼저).
- `REPORT.md` (`CLAUDE.md` §3 형식) 필수: §1~§7 항목 대응표 / `verify-v3-0.js` 명령과 `PASS n / FAIL m` / **4뷰포트 지면 실측 표**(screenY·bgRow·bgRowTop/Bottom·floorTop) / 골드·가격·레벨 비용 실측표 / 상점·기술 해금 동작 / **22무기 등급별 이펙트 실측 요약**(파티클·히트스톱·흔들림·줌·무쌍 지표) / 저장 v3 마이그레이션 결과 / `bench`·fps / 스크린샷 경로와 눈 확인 내용 / 변경 파일·커밋 해시 / 이 브랜치(`claude/task-<7자리>`) / 미확인(실기기 60fps·소리·실제 설치·실기기 터치감).
- `PROPOSALS.md` 3~7개 (범위 밖 아이디어: 무기 경험치 병행, 무기별 가격 세분화, 상점 카테고리 탭, HANDOFF-016~020 투입 후 기본 복장 교체, 스프라이트 아틀라스 경량화 등).

---

## 10. Git · 보고

- 자동워커가 `origin/main` 의 이 `TASK.md` 커밋에서 **`claude/task-<커밋 앞 7자리>`** 브랜치를 만들어 시작한다. **`main` push·merge 금지**(`CLAUDE.md` §2). 커밋 메시지 `TASK 005: …`.
- push 는 자동워커가 이 브랜치만 한다. `TASK.md`·`TASK-*-done.md`·`CLAUDE.md`·`assets/*.png` 수정 금지, 스크린샷·임시 파일 커밋 금지.

---

## 11. 하지 말 것

- `WEAPONS`·`OUTFITS`·`STAGES`·`ENEMY` 데이터 값 변경(이름·한자·short·kind·hits·dmgMul·cd·색 hex·스탯·무쌍명·보법·보스명) — 새 경제 상수(가격·레벨 비용·골드·`goldMul`)만 이 문서 정본대로 추가.
- 외부 CDN·외부 이미지·웹폰트·`http(s)://`·`fetch`/XHR/WebSocket.
- 존재하지 않는 새 아트 파일(`sprite-basic.png`·`sprite-enemy-*.png`·`vfx-*.png` 등)을 `src`·PRECACHE·`loadSprites()` 에 넣기(404 → 오류). 슬롯 표는 **빈 표**로만.
- `assets/*.png` 수정·재저장, ref 3장 로드·참조.
- 스프라이트 복장에서 stickman·무기 중복 표시, 6복장 stickman fallback 제거.
- 유혈·상처·사망·공포 묘사, 6세에게 무서운 문구.
- 기존 기능 삭제(별·해금·난이도·무기 데모·복장·보스 패턴·쉬움 자동 보조).
- `TASK.md`·`TASK-*-done.md`·`CLAUDE.md` 수정, 스크린샷·임시 파일 커밋, `verify-v2-2.js` 를 남긴 채 새 테스트만 붙이기.
- `main` push·force push·브랜치 삭제. 공중 부양을 남긴 채 "완료" 보고.

---

## 12. 마무리 확인 (커밋 전 스스로)

1. `node tests/verify-v3-0.js ../_qa/shots/sh-stickman-v3-0` → **FAIL 0**.
2. 4뷰포트(390×844 · 844×390 · 1024×768 · 1280×800) 스크린샷 직접 열어 눈 확인:
   - 스테이지 1 돌길 위에 천마 발바닥·그림자가 정확히(공중 부양 0), 스테이지 2·3 도 바닥 띠 위; 적·보스·동전도 같은 지면.
   - 타이틀 기본 = 천마 스프라이트, 상점 3곳 진입·구매·레벨업·장착, `#hudGold` 표시, Lv.1 잠금 기술 버튼(🔒 Lv.2/Lv.3)·안내 배너, Lv.2·3 해금.
   - 연타 vs 기술 1/2/3 vs 무쌍의 체급 차이(무쌍 컷인 어둡게 + 폭발 + 링 다중).
   - 나머지 화면 v2-2 그대로 + 새 UI 무스크롤·겹침 0.
3. `git status` 깨끗 · 브랜치 `claude/task-<7자리>` · `REPORT.md`·`PROPOSALS.md`·`tests/baseline-v3-0.json` 커밋 완료 · `TASK.md`·`TASK-v2-2-done.md`·`CLAUDE.md`·`assets/*.png` 무변경.
