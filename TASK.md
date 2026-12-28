# TASK.md — TASK 004. ⚔️ 졸라맨 무쌍 `v2-2` — 인게임 스프라이트 3종(천마 · 손오공 · 아더왕) 실제 투입

> **한 실장 발주 (2026-12-28 13:00 KST)** · **네 번째 발주** — `v2-1` 라이브(`main` `8afce18`) 위에, 벡터(막대기) 캐릭터 대신 **실제 일러스트 스프라이트**로 그리는 복장 3종을 처음 넣는다.
> **대상 저장소**: `banotame-ai/sh-stickman` (Public · GitHub Pages `https://banotame-ai.github.io/sh-stickman/` · 하위 경로 `/sh-stickman/`)
> **앱 버전**: `APP_VER = 'v2-2'` ↔ `sw.js` `CACHE_NAME = 'sh-stickman-v2-2'` · **저장 키**: `stickmanMusou_v1` (`v:2`, 그대로) · **테스트 핸들**: `window.__game` (그대로)
> **이전 발주서**는 같은 저장소의 `TASK-v2-1-done.md` 에 **바이트 동일**로 보존돼 있다(참고용, 수정 금지). 이 문서에 없는 규칙·데이터·수치·검증 항목은 **`TASK-v2-1-done.md`·`TASK-v2-0-done.md`·`CLAUDE.md`** 를 그대로 따른다 — 특히 `CLAUDE.md` §2 Git(`main` push 금지)·§6 수호용 안전 톤.

## 준비된 자산 — 이미 저장소 `assets/` 에 추가됨 (**이번엔 실제 런타임 에셋!** 수정·삭제 금지)

| 파일 | 크기 | 바이트 | SHA-256 | 원본 |
|---|---|---|---|---|
| `assets/sprite-cheonma.png` | 1024×1024 RGBA | 881,541 | `51f1b43a48e45a7994db111b548400fe4f263032b6a687d77f25d1e8be83f6c8` | HANDOFF-011 |
| `assets/sprite-wukong.png` | 1024×1024 RGBA | 740,424 | `d0d646164bda30dfeb415adf1fda16c5e5bfac1a2ca251b039d97252cde98c87` | HANDOFF-013 (v2) |
| `assets/sprite-arthur.png` | 1024×1024 RGBA | 989,155 | `318ae4f9b973e311e37a74ba020dc61e2d6bdaecc15282c17c4f84a5aeb99133` | HANDOFF-014 (v2) |

- 세 장 모두 **발주 전처리 완료**(한 실장이 PIL 로 처리). 다시 가공하지 말고 **그대로 사용**한다.
  - `alpha` 는 **0 또는 255 이중값**(반투명 픽셀 0개). `alpha == 0` 픽셀의 RGB 는 **전부 `(0,0,0)`** 으로 초기화(원본의 투명 픽셀 초록 RGB 제거 → `drawImage` 축소 보간 시 초록 halo 원인 제거).
  - 외곽 2px 경계의 크로마키 초록빛 **despill 완료**: 불투명 픽셀 중 `g > max(r,b)+25` 인 픽셀 **0개**(cheonma 16,443 · wukong 12,434 · arthur 15,536 픽셀 정화). 캐릭터 색(황금·붉은색·보라색·파란색·검정)은 그대로.
  - 전처리 후 각 사분면 테두리(`alpha>10`)는 0 — 4포즈가 서로 침범하지 않는다.
- **`bg-moonlight.png` 와 달리 이 3장은 `sw.js` `PRECACHE` 에 반드시 넣는다**(런타임 에셋).
- 기존 ref 3장(`outfits-ref.png`·`weapons-ref.png`·`enemies-ref.png`)은 **여전히 참조 0 · PRECACHE ❌ · 요청 0** (디자인 참조 전용, 손대지 않는다).

---

## 0. 왜 — 보스 지시 (v2-1 라이브 확인 후, 2026-12-28)

보스가 확정한 스프라이트 3종(**천마 흑포 · 손오공 의복 · 아더왕 갑옷**)을 **실제 인게임 런타임 에셋으로 투입**한다. 지금까지 이 3복장은 다른 6복장처럼 막대기(stickman stroke) 도형으로 그려졌는데, 이제 이 3복장만은 **일러스트 스프라이트(4포즈)** 로 그린다. 나머지 6복장은 기존 Canvas 렌더링 fallback 그대로.

**한 줄 목표**: v2-1 기능을 하나도 건드리지 않고(회귀 0) 스프라이트 3종을 인게임·타이틀·미리보기에 꽂아 `v2-2` 로 올린다. **60분 안에** 수정 → `tests/verify-v2-2.js` FAIL 0 → `REPORT.md` → 커밋까지.
**가볍게 간다**: `tests/verify-v2-2.js` 는 `tests/verify-v2-1.js` 를 **복사해서** 버전 문자열만 바꾸고 신규 검사만 더한다(처음부터 다시 쓰지 말 것). 범위 밖 확장 금지.

### 반드시 지킬 다섯 줄
1. **기능·데이터 불변**: `WEAPONS` 22종(66기술·22무쌍·22보법·hex·스탯), `OUTFITS` 9종(id·이름·팔레트·desc), `STAGES` 3, `ENEMY` 4, `DIFF`, 저장 스키마, `window.__game` 이름, 화면 흐름·전투 로직 — **v2-1 그대로**. 바꾸는 것은 캐릭터 드로잉·버전 문자열뿐이다.
2. **버전만 `v2-2`**: `APP_VER`, HTML 배지 4곳, `sw.js` `CACHE_NAME`·`PRECACHE`(sprite 3장 추가), 테스트 이름·스크린샷 폴더.
3. **외부 요청 0**: `index.html`·`sw.js`·`manifest.webmanifest` 안 `http://`·`https://` 0 유지. 앱이 로드하는 로컬 이미지는 `assets/bg-moonlight.png` + `assets/sprite-*.png` 3장 = **총 4장뿐**. ref 3장 참조 0·요청 0 유지.
4. **유혈 0** (`CLAUDE.md` §6): 새 스프라이트에 피·상처·공포 얼굴 없음(원래 그렇다). KO 연출·문구 그대로.
5. **`TASK.md`·`TASK-*-done.md`·`CLAUDE.md`·`assets/*.png`(bg·ref 3장·**sprite 3장**) 수정 금지.** 스크린샷·임시 파일은 저장소 밖(`../_qa/shots/sh-stickman-v2-2/`).

---

## 1. 버전 범프 `v2-1` → `v2-2`

- `index.html`:
  - `const APP_VER='v2-2'` (현재 372행).
  - HTML 에 박힌 `v2-1` 배지 **4곳**을 `v2-2` 로: `#verBadge`(256행) · `.vb.vbw`(290행) · `.vb.vbs`(298행) · `#verBadgePlay`(302행). 부트의 `.vb` 일괄 갱신 코드는 그대로.
- `sw.js`:
  - `const CACHE_NAME = 'sh-stickman-v2-2';`
  - `PRECACHE` 에 sprite 3장 **추가**(bg 는 유지):
    ```js
    const PRECACHE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png',
      './assets/bg-moonlight.png', './assets/sprite-cheonma.png', './assets/sprite-wukong.png', './assets/sprite-arthur.png'];
    ```
  - 서비스워커 5대 규칙(항목별 fetch+put, unredirect, ignoreSearch, HTML network-first+3초 타임아웃, activate 정리+clients.claim) 그대로.
- `manifest.webmanifest`: 내용 그대로(버전 필드 없음).
- `README.md`: 버전 `v2-2` · 캐시 `sh-stickman-v2-2` · 검증 `tests/verify-v2-2.js` · 파일 목록 갱신(`sprite-*.png` 3장 = "런타임 스프라이트, PRECACHE 포함", ref 3장 = "참고용, 앱에서 불러오지 않음").
- `tests/verify-v2-1.js` → `tests/verify-v2-2.js`: **복사 후** `v2-1`→`v2-2`, `sh-stickman-v2-1`→`sh-stickman-v2-2`, `verify-v2-1`→`verify-v2-2`, 기본 스크린샷 폴더 `../_qa/shots/sh-stickman-v2-2/` 로 치환하고 §3 신규 검사를 더한다. `verify-v2-1.js` 는 삭제.

---

## 2. 인게임 스프라이트 엔진 — `drawHeroSprite(ctx, o)`

### 2-1. 시트 구조 (정본)

1024×1024 RGBA · **2×2 = 4포즈 × 512×512**. 오른쪽을 보고 서 있는 그림이다(왼쪽은 반전).

| 슬롯 | 프레임 사각형 `sx, sy, 512, 512` | 게임 상태 | 연출 |
|---|---|---|---|
| **좌상** Idle / 대기 | `0, 0` | 서 있음 (idle · stance · 컷인 중) | 아주 미세한 호흡 ±0.5 world px (선택) |
| **우상** Run / 달리기 | `512, 0` | 이동·대시 (`p.moving`, `state==='dash'`) | **미세 상하 바운스** `-|sin(walk)| * 1.6~2.0` world px |
| **좌하** Attack / 공격 | `0, 512` | 공격·기술 (`state==='atk'` · `state==='skill'`) | (선택) 아주 살짝 앞으로 0~2 world px |
| **우하** Musou / 무쌍 | `512, 512` | 무쌍 필살 (`state==='musou'`, 컷인 중 제외) | **확대 ×1.10~1.18** + 발밑/몸 뒤 **오라 글로우** |

### 2-2. 복장 id ↔ 에셋 매핑 (실제 `OUTFITS` id — `index.html` 697행 `OUTFITS` 에서 확인 완료, 변경 금지)

| `OUTFITS[].id` | 이름 | 에셋 | 오라 색 (`palette.aura`) |
|---|---|---|---|
| `cheonma` | 천마 흑포 | `./assets/sprite-cheonma.png` | `#933CF4` |
| `wukong` | 손오공 의복 | `./assets/sprite-wukong.png` | `#F9C011` |
| `arthur` | 아더왕 갑옷 | `./assets/sprite-arthur.png` | `#3C96EA` |

- 나머지 6복장(`basic` · `huashan` · `shaolin` · `lancelot` · `lionheart` · `gilgamesh`)은 **기존 stickman 렌더링 그대로**.

### 2-3. 실측 기준표 — 512×512 **프레임 로컬 좌표** (`alpha>10` bounding box 기준)

프레임 로컬 좌표는 각 512 사분면의 왼쪽 위가 `(0,0)`, 오른쪽 아래가 `(511,511)` 이다(전체 1024 좌표 = 로컬 + `(sx, sy)`).

**① 천마 `sprite-cheonma.png`** — Idle bbox 높이 `idleBodyH = 385`

| 포즈 | `sx, sy` | bbox `x0–x1` (폭) | bbox `y0–y1` (높이) | **`bottomY` 발바닥** | **`cx` 가로 중심** |
|---|---|---|---|---|---|
| idle (좌상) | 0, 0 | 52–460 (409) | 62–446 (385) | **444** | **256** |
| run (우상) | 512, 0 | 18–485 (468) | 87–432 (346) | **427** | **252** |
| attack (좌하) | 0, 512 | 28–494 (467) | 78–435 (358) | **433** | **261** |
| musou (우하) | 512, 512 | 38–450 (413) | 12–466 (455) | **465** | **244** |

**② 손오공 `sprite-wukong.png`** — Idle bbox 높이 `idleBodyH = 315`

| 포즈 | `sx, sy` | bbox `x0–x1` (폭) | bbox `y0–y1` (높이) | **`bottomY` 발바닥** | **`cx` 가로 중심** |
|---|---|---|---|---|---|
| idle (좌상) | 0, 0 | 102–384 (283) | 113–427 (315) | **426** | **243** |
| run (우상) | 512, 0 | 26–439 (414) | 114–424 (311) | **411** | **233** |
| attack (좌하) | 0, 512 | 42–471 (430) | 60–422 (363) | **420** | **257** |
| musou (우하) | 512, 512 | 23–478 (456) | 66–427 (362) | **425** | **251** |

**③ 아더왕 `sprite-arthur.png`** — Idle bbox 높이 `idleBodyH = 461`

| 포즈 | `sx, sy` | bbox `x0–x1` (폭) | bbox `y0–y1` (높이) | **`bottomY` 발바닥** | **`cx` 가로 중심** |
|---|---|---|---|---|---|
| idle (좌상) | 0, 0 | 80–395 (316) | 26–486 (461) | **485** | **238** |
| run (우상) | 512, 0 | 18–406 (389) | 66–466 (401) | **465** | **212** |
| attack (좌하) | 0, 512 | 8–491 (484) | 87–459 (373) | **457** | **250** |
| musou (우하) | 512, 512 | 28–472 (445) | 14–477 (464) | **476** | **250** |

**읽는 법**
- **`bottomY`** = 부츠 바닥 실측값(무기·화염·궤적 VFX 제외). bbox `y1` 이 `bottomY` 보다 큰 프레임(예: 천마 idle 446 vs 444, 손오공 run bbox 424 는 **지팡이 끝**이라 부츠는 411, 아더왕 run 466 은 앞 발끝)은 VFX·무기가 아래로 삐져나온 것 — **앵커는 반드시 `bottomY`** 를 쓴다.
- **`cx`** = 가로 중심 = `round((x0+x1)/2)`. 각 프레임의 몸이 이 x 에 선다.
- **`idleBodyH`** = Idle 프레임 bbox 높이(머리끝~발바닥). **스프라이트 3종을 같은 월드 키로 정규화**하는 기준: `k = 84 / idleBodyH` (world px per sprite px; 스틱맨 키 ≈ 79 world px 보다 살짝 큼). 세 포즈 모두 **같은 `k`** 를 쓴다(프레임별 bbox 높이는 화염·뿔 때문에 다르니 쓰지 않는다).
  - 천마 `k = 84/385 ≈ 0.2182` · 손오공 `k = 84/315 ≈ 0.2667` · 아더왕 `k = 84/461 ≈ 0.1822`.

### 2-4. 그리기 규칙

1. **진입점 — `drawFigure(ctx, o)` 안에서 가로챈다.** `drawFigure` 는 `ctx.translate(o.x,o.y)` → 그림자 → `ctx.scale(f*s, s)` 를 이미 적용한 상태다. 그 뒤 본체(stickman)를 그리기 전에:
   ```js
   if(o.outfit && SPRITE_OUTFITS[o.outfit.id] && !o.enemy && !o.white && !o.color && !o.ew && !o.clone && drawHeroSprite(ctx, o)) return;
   ```
   이렇게 하면 **플레이어 · 타이틀 · 무쌍 컷인 · 무기 데모(`#wDemo`) · 스테이지 카드 · 복장 카드 · `slam/spin` FX** 가 한 번에 적용된다. (`o.color`·`o.ew`·`o.enemy` 는 적·잔상·소환물이므로 제외 — 스프라이트를 그리지 않는다. 구현 방식은 재량.)
2. **기존 선형 도형(stickman stroke) 완전 숨김**: 스프라이트가 적용된 복장에서는 막대기 몸통·팔다리·머리·머리끈·복장 레이어(`outfitLayer`)·**무기 스트로크(`drawWeapon`)** 를 하나도 그리지 않는다(스프라이트에 무기가 이미 그려져 있다). 그림자 타원(`ellipse(0,0,15*s,5*s)`)과 `o.glow` 발밑 오라 타원은 기존대로 유지한다. → **중복 표시 0.**
3. **기준선 정렬(앵커)**: 로컬 좌표에서 `(0,0)` 이 곧 플레이어의 발밑 `(p.x, p.y)` 다.
   ```js
   ctx.drawImage(img, F.sx, F.sy, 512, 512, -F.cx * k * sc, -F.bottomY * k * sc + bob, 512 * k * sc, 512 * k * sc);
   ```
   `F` 는 위 §2-3 표의 `{sx,sy,bottomY,cx}`, `k = 84/idleBodyH`, `sc` 는 Musou 확대(1.0 또는 1.10~1.18), `bob` 은 Run/Idle 미세 바운스. → 발바닥이 항상 지면 `y` 에 닿고, 프레임이 바뀌어도 붕 뜨거나 가라앉지 않는다.
4. **좌우 반전**: `drawFigure` 안의 `ctx.scale(f*s, s)` 가 이미 `f = -1` 반전을 해 주므로 로컬 좌표에 그리면 **자동 미러**된다. (`drawFigure` 밖에서 따로 그릴 때만 `if(face<0){ctx.translate(x,y); ctx.scale(-1,1);}` → `ctx.scale(-1,1)`.)
5. **포즈 선택 필드**: `o.spritePose` (`'idle' | 'run' | 'attack' | 'musou'`, 없으면 `'idle'`). `drawPlayer` 에서 상태로 정해 넣는다:
   ```js
   const sp = p.state==='musou' ? (W.cutin.active?'idle':'musou')
            : (p.state==='atk'||p.state==='skill') ? 'attack'
            : (p.state==='dash'||p.moving) ? 'run' : 'idle';
   ```
   `drawFigure` 호출 객체에 `spritePose: sp` 추가.
6. **Musou 연출**: `pose==='musou'` 이면 `sc = 1.14` 정도로 확대하고, 몸 뒤 발밑에 `createRadialGradient` 오라 1겹(복장 `palette.aura` 색, alpha 0.40 → 0, 반경 ≈ 50~60 world px)을 그린다. 기존 `drawPlayer` 의 musou 오라 타원은 그대로 둬도 좋다.
7. **이미지 로드**: 부트에서 `new Image()` 3장 프리로드(`onload`/`onerror` try/catch). 로드 전·실패 시 `drawHeroSprite` 가 `false` 를 돌려주고 기존 stickman 이 그려지게 **fallback**(앱이 죽지 않는다). `img.decode()` 가능하면 활용. 경로는 상대경로 `./assets/sprite-*.png`.
8. `ctx.imageSmoothingEnabled = true` 유지(축소 시 부드럽게). 매 프레임 `drawImage` 1회뿐이라 비용 미미.

**데이터 표 초안(그대로 써도 됨)** — `drawHeroSprite` 위에 둘 것:
```js
const SPRITE_OUTFITS = {
  cheonma:{ src:'./assets/sprite-cheonma.png', idleH:385, aura:'#933CF4', frames:{
    idle:{sx:0,sy:0,bottomY:444,cx:256}, run:{sx:512,sy:0,bottomY:427,cx:252},
    attack:{sx:0,sy:512,bottomY:433,cx:261}, musou:{sx:512,sy:512,bottomY:465,cx:244} } },
  wukong:{ src:'./assets/sprite-wukong.png', idleH:315, aura:'#F9C011', frames:{
    idle:{sx:0,sy:0,bottomY:426,cx:243}, run:{sx:512,sy:0,bottomY:411,cx:233},
    attack:{sx:0,sy:512,bottomY:420,cx:257}, musou:{sx:512,sy:512,bottomY:425,cx:251} } },
  arthur:{ src:'./assets/sprite-arthur.png', idleH:461, aura:'#3C96EA', frames:{
    idle:{sx:0,sy:0,bottomY:485,cx:238}, run:{sx:512,sy:0,bottomY:465,cx:212},
    attack:{sx:0,sy:512,bottomY:457,cx:250}, musou:{sx:512,sy:512,bottomY:476,cx:250} } }
};
```

### 2-5. 타이틀 화면 · 복장/무기 선택 미리보기

- **타이틀(`renderTitle`)**: `SAVE.outfit` 이 3복장 중 하나면 그 복장 스프라이트를, 아니면(기본값 `basic` 등) **타이틀 대표 기본값 `cheonma`(천마)** 스프라이트를 **표시만** 한다(`TITLE_SPRITE_OUTFIT = 'cheonma'`). **`SAVE.outfit`·localStorage 값은 절대 바꾸지 않는다.** 타이틀의 베기 연출(`sl`) 동안은 `attack` 슬롯(또는 `idle`) — 자연스러운 쪽. 타이틀 영웅의 `hp.s` 스케일·위치(`titleHeroPos`)는 그대로.
- **복장 선택 카드 9장(`UI.drawOutfitCards`)**: `cheonma` · `wukong` · `arthur` 카드는 각각 그 스프라이트 `idle` 슬롯으로 미리보기(다른 6장은 기존 stickman). 카드 캔버스는 192×192 · `g.setTransform(1.9,0,0,1.9,92,176)` → 스프라이트가 카드 안에 머리부터 발까지 꽉 차게(`drawFigure` 가로채기만으로 자동 처리됨을 확인). `SAVE.outfit` 강조(`.sel`)·클릭 동작 그대로.
- **스테이지 카드 · 무기 데모(`#wDemo`) · 무쌍 컷인**은 `curOutfit()` 경로라 3복장이 선택돼 있으면 자동으로 스프라이트가 된다(추가 작업 최소; 단, **무기 선택 데모의 기존 무기 그림·휘두름 연출은 그대로 두고 캐릭터만 스프라이트**).
- **플레이 중 복장 변경**(`selectOutfit` → `curOutfit()` 가 매 프레임 읽음) — 즉시 반영 유지.
- **복장 카드 9장 중 나머지 6장·적·보스·`drawOutfit`(컷인 아이콘 등)** 은 아무것도 바뀌지 않아야 한다.

---

## 3. 회귀 방지 · `tests/verify-v2-2.js` (필수)

- `tests/verify-v2-1.js` 를 복사해 `verify-v2-2.js` 로 만든다(§1 치환). **기존 PASS 87 항목은 이름·기준 그대로 전부 PASS** 여야 한다 — 버전 문자열만 `v2-2` 로 바뀐다(`L5` 배지, `S3` `CACHE_NAME==='sh-stickman-v2-2'`, `P1` 캐시 이름).
- `S1` 확장 → **`SP0`**: `assets/sprite-cheonma.png`(881,541 B · `51f1b43a…`)·`sprite-wukong.png`(740,424 B · `d0d64616…`)·`sprite-arthur.png`(989,155 B · `318ae4f9…`) 3장 존재·크기·SHA-256 일치, 1024×1024 RGBA, 4사분면 테두리 alpha 0, **`alpha==0` 픽셀의 RGB≠0 이 0개**, 불투명 픽셀 중 `g > max(r,b)+25` **0개**(전처리 상태 검증). `index.html` 에 `./assets/sprite-` 참조 3건, `sw.js` `PRECACHE` 에 3건 포함. ref 3장(`outfits-ref`·`weapons-ref`·`enemies-ref`)은 `index.html`·`sw.js` 참조 0 · 실행 중 `REQS` 요청 0 · 외부(다른 origin) 요청 0.
- **신규 검사(권장 id)** — 이름은 달라도 같은 내용을 반드시 포함:
  - **`SP1` 복장별 렌더 분기**: `selectOutfit` 9종 각각에 대해 플레이/데모 캔버스 픽셀 해시 측정 → ① `cheonma`·`wukong`·`arthur` 3종은 v2-1 시점(스틱맨)과 **다르고**(스프라이트로 바뀜) 서로도 다르다. ② 나머지 6종(`basic` 등)은 **v2-1 때와 동일**(stickman fallback 유지 — 기준 해시는 작업 시작 직후 v2-1 코드로 먼저 측정해 저장소 밖에 보관). ③ 스프라이트 복장 캔버스에 **크로마키 초록(`g>r+25 && g>b+25`) 픽셀 0**.
  - **`SP2` 4포즈 슬롯 전환**: 3복장 각각 `idle`(정지) · `run`(이동/대시) · `attack`(공격 또는 기술) · `musou`(무쌍, 컷인 종료 후) 상태별 캔버스 해시가 **서로 다르다**(4포즈가 실제로 그려짐). 무쌍 중 확대·오라, Run 중 바운스 존재. 프레임 전환 후에도 캐릭터 발바닥 대역(지면 y 근처 ±3 world px)에 스프라이트 픽셀이 있고 그 위가 비어 있지 않다(붕 뜸/가라앉음 0 — 캔버스 픽셀 행 범위로 확인).
  - **`SP3` 타이틀 대표 스프라이트**: 새 저장(기본 `basic`) 상태에서 타이틀 캔버스 픽셀 해시가 v2-1 타이틀과 **다르고**(천마 스프라이트 표시) `SAVE.outfit === 'basic'` 그대로 · `localStorage` 변경 0. `cheonma` 저장 시 타이틀 해시가 기본 타이틀과 다르다.
  - **`SP4` 복장 카드 미리보기**: 복장 패널 9카드의 미니 캔버스가 전부 비어 있지 않고, `cheonma`·`wukong`·`arthur` 3카드 해시가 v2-1 과 다르며(스프라이트) 나머지 6카드 해시는 v2-1 과 같다.
  - **`OFF1` 오프라인**: 기존 오프라인 절차(`P1`~`P5`) 그대로 통과 + 오프라인 상태에서 3복장 각각 플레이 진입·`step(0.5)` 시 `sprite-*.png` 요청 실패 0(캐시에서 200)·`console.error` 0.
  - **`REG` v2-1 회귀 0**: `B1`·`B2`(배경 벽돌 0) · `N1`(기술 버튼 번호) · `N2`(타이틀 부제 스크림) · `R1`·`R2`(HANDOFF-008/009 반영) · 22무기·66기술·22무쌍·22보법 전수 · 복장 9종 · 조이스틱/D-pad · 쉬움 자동 보조 · 저장(v1 이전 포함) · 스테이지 3·보스 3·난이도 · `bench(600)` `updateMs ≤ 5` · **4뷰포트 × 주요 화면 무스크롤** · `console.error` 0 · `pageerror` 0 · 외부 요청 0.
- **스크린샷 추가**: `sprite-title.png`(타이틀 천마) · `sprite-<id>-idle.png` · `sprite-<id>-run.png` · `sprite-<id>-attack.png` · `sprite-<id>-musou.png` (3복장) · `outfits-panel.png`(9카드) — 눈으로 **초록 테두리 0 · 막대기 중복 0 · 발이 지면에 붙음** 확인.

---

## 4. 파일

- **수정**: `index.html` · `sw.js` · `README.md` · `REPORT.md`(새로 쓴다) · `PROPOSALS.md`(갱신)
- **신규**: `tests/verify-v2-2.js` (복사·갱신) · `tests/verify-v2-1.js` 는 삭제
- **불변**: `TASK.md` · `TASK-v2-1-done.md` · `TASK-v2-0-done.md` · `TASK-v1-0-done.md` · `CLAUDE.md` · `manifest.webmanifest` · `assets/bg-moonlight.png` · **`assets/sprite-cheonma.png` · `assets/sprite-wukong.png` · `assets/sprite-arthur.png`** · `assets/outfits-ref.png` · `assets/weapons-ref.png` · `assets/enemies-ref.png` · 아이콘 3장 · `tools/make_icons.mjs`

---

## 5. 60분 마일스톤 (권장 — 단계마다 `git add -A && git commit`)

| 경과 | 할 일 | 커밋 메시지 예 |
|---|---|---|
| 0:00~0:08 | `verify-v2-1.js` 복사 → `verify-v2-2.js` 치환 + **v2-1 기준 픽셀 해시 측정(저장소 밖)** | `TASK 004: v2-2 검증 스크립트·기준 해시` |
| 0:08~0:22 | `drawHeroSprite`·`SPRITE_OUTFITS` 표·이미지 프리로드·`drawFigure` 가로채기·`drawPlayer` `spritePose` | `TASK 004: 인게임 스프라이트 엔진 drawHeroSprite` |
| 0:22~0:34 | 타이틀 대표 천마 · 복장 카드 3장 미리보기 · Run 바운스 · Musou 확대/오라 · fallback 확인 | `TASK 004: 타이틀·복장 카드 스프라이트 미리보기·연출` |
| 0:34~0:44 | `v2-2` 버전 범프 · `sw.js` PRECACHE 3장 · README · `SP0`~`SP4`·`OFF1` 신규 검사 추가·실행·수정(FAIL 0) | `TASK 004: v2-2 버전·PRECACHE·검증 PASS` |
| 0:44~1:00 | 4뷰포트·3복장 스크린샷 눈 확인 + `REPORT.md`·`PROPOSALS.md` + 최종 커밋 | `TASK 004: REPORT·PROPOSALS` |

- **순서 엄수**: 엔진 → 플레이 → 타이틀/카드 → 버전·검증 → REPORT. 45분이 넘으면 연출 다듬기(바운스·오라·기울임)를 멈추고 검증·REPORT부터 끝낸다.

---

## 6. Git · 보고

- 자동워커가 `origin/main` 의 이 `TASK.md` 커밋에서 **`claude/task-<커밋 앞 7자리>`** 브랜치를 만들어 시작한다. **`main` push·merge 금지**(`CLAUDE.md` §2). 커밋 메시지 `TASK 004: …`. push 는 자동워커가 이 브랜치만 한다.
- `REPORT.md` (`CLAUDE.md` §3 형식)에 필수: §1~§3 항목 대응표 / `verify-v2-2.js` 실행 명령과 `PASS n / FAIL m` / 스프라이트 엔진 설명(함수명·좌표 표 그대로 썼는지 · `k` 값 · 앵커 계산 · 가로채기 위치) / 9복장 전/후 픽셀 해시 표 / 타이틀·카드 해시 / `bench`·fps / 스크린샷 경로와 눈 확인 내용 / 변경 파일·커밋 해시 / 이 브랜치(`claude/task-<7자리>`) / 미확인(실기기 60fps·소리·실제 설치·스프라이트 실제 기기 렌더링).
- `PROPOSALS.md` 는 3~7개 갱신 — 범위 밖 아이디어(나머지 6복장 스프라이트화, 추가 포즈(피격·점프·대시 전용), 스프라이트 아틀라스 최적화 등)는 구현하지 말고 여기에만.

---

## 7. 하지 말 것

- 기능·데이터 변경(무기·기술·스탯·보스·웨이브·저장·조작·전투 로직), 새 기능·스테이지·무기·복장 추가.
- `assets/sprite-*.png` 3장 수정·재가공·재저장(크기·SHA-256 그대로), `bg-moonlight.png`·ref 3장 수정.
- ref 이미지(`outfits-ref`·`weapons-ref`·`enemies-ref`)를 앱에서 로드·PRECACHE·`index.html` 참조.
- 스프라이트 복장에서 stickman·무기를 **함께** 그리기(중복 0), 6복장의 stickman fallback 제거.
- 외부 CDN·외부 이미지·웹폰트·`http(s)://`·`fetch`/XHR/WebSocket.
- 유혈·상처·사망·공포 묘사, 6세에게 무서운 문구.
- `TASK.md`·`TASK-*-done.md`·`CLAUDE.md`·`assets/*.png` 수정, 스크린샷·임시 파일 커밋, `verify-v2-1.js` 를 남긴 채 새 테스트만 붙이기.
- `main` push·force push·브랜치 삭제, `SAVE.outfit` 저장값을 타이틀 표시 때문에 바꾸기.

---

## 8. 마무리 확인 (커밋 전 스스로)

1. `node tests/verify-v2-2.js ../_qa/shots/sh-stickman-v2-2` → **FAIL 0**.
2. 4뷰포트(390×844 · 844×390 · 1024×768 · 1280×800) 스크린샷 직접 열어 눈 확인: 천마·손오공·아더왕 복장에서 **스프라이트**가 막대기·무기 없이 또렷 · **초록 테두리 0** · 발이 지면에 붙음 · Run 바운스 · Musou 확대/오라 · 타이틀(기본 저장) 천마 스프라이트 · 복장 카드 3장 스프라이트/6장 stickman · 나머지 화면 v2-1 그대로.
3. `git status` 깨끗 · 브랜치 `claude/task-<7자리>` · `REPORT.md`·`PROPOSALS.md` 커밋 완료 · `TASK.md`·`TASK-v2-1-done.md`·`assets/*.png` 무변경.
