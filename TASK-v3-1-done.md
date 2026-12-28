# TASK.md — TASK 006. ⚔️ 졸라맨 무쌍 `v3-1` — 전 영웅 9/9 스프라이트 · 적군 4종 · VFX 5종 · 정통 횡스크롤+점프 · 세로 폰 지면선/컷인 토스트

> **한 실장 발주 (2026-12-28 23:44 KST)** · **여섯 번째 발주** — `v3-0` 라이브(`main` `238d388`) 위에, 한 실장이 직접 그린 **신규 아트 8장**(영웅 6 · 적군 1 · VFX 1)을 **전부 한 번에** 넣고, 보스가 같은 날 확정한 **이동 방식 전환(벨트스크롤 → 정통 횡스크롤 + 점프)** 과 v3-0 리뷰 후속 UI 2건까지 함께 끝낸다. 이번 발주가 끝나면 **영웅 복장 9종 9/9 가 전부 일러스트 스프라이트**가 되고, **적군·보스 4종**과 **기술·무쌍 VFX 5종**이 실제 화면에 뜨며, 캐릭터는 **좌/우로 달리고 점프(공중 베기·공중 기술)** 한다.
> **대상 저장소**: `banotame-ai/sh-stickman` (Public · GitHub Pages `https://banotame-ai.github.io/sh-stickman/` · 하위 경로 `/sh-stickman/`)
> **앱 버전**: `APP_VER = 'v3-1'` ↔ `sw.js` `CACHE_NAME = 'sh-stickman-v3-1'` · **저장 키**: `stickmanMusou_v1` (**`v:3` 그대로 — 스키마 변경 없음**) · **테스트 핸들**: `window.__game` (기존 이름 유지 + `pressJump` 추가)
> **이전 발주서**는 같은 저장소의 `TASK-v3-0-done.md` 에 **바이트 동일**로 보존돼 있다(참고용, 수정 금지). 이 문서에 없는 규칙·데이터·수치·기존 동작은 **`TASK-v3-0-done.md`·`TASK-v2-2-done.md`·`TASK-v2-1-done.md`·`TASK-v2-0-done.md`·`CLAUDE.md`** 를 그대로 따른다 — 특히 `CLAUDE.md` §2 Git(`main` push 금지)·§6 수호용 안전 톤.

## 준비된 자산 — 저장소 `assets/` 에 **이미 들어가 있음** (**수정·재저장·삭제 금지**)

이번 발주에서 **새로 추가된 PNG 8장** — 전부 1024×1024 RGBA · 2×2 = 512×512 칸 4개 · 배경 alpha 0 · `alpha==0` 픽셀 RGB (0,0,0,0) 확인 완료.

| 파일 | 내용 | 바이트 | SHA-256 |
|---|---|---:|---|
| `assets/sprite-basic.png` | 기본 무협 도복 (HANDOFF-016 · 이시스) | 539,444 | `ab7e906caa04ec0d07c5195f400656752f3a13f321d48214d1a70a5aa5d22b31` |
| `assets/sprite-hwasan.png` | 화산파 도복 v2 (한 실장) | 888,327 | `3559f3a28fc558b075926e682a2bbb13dfb2c09f6d60fc517d0f0850331cefb4` |
| `assets/sprite-shaolin.png` | 소림 승복 (HANDOFF-018 · 이시스) | 777,569 | `90fe84fd4bb8790f3bf12a922cb692d8abfd2cafe7c6f032f90673b0f6a51d92` |
| `assets/sprite-lancelot.png` | 란슬롯 갑옷 (한 실장) | 878,920 | `459e09ea51eeb17ce9a5499531d5b0851b3511f88db7692582bfb5e71b451eb3` |
| `assets/sprite-lionheart.png` | 사자왕 갑옷 (한 실장) | 1,051,644 | `6400451de17c39c5014a5e3209bf108bc9e31b91fa7a00338c2d0a756c7510b5` |
| `assets/sprite-gilgamesh.png` | 길가메시 황금 갑옷 (한 실장) | 986,487 | `be27f604b7fe5a5039890a7e46f015662b353935314b29ee7842798b91a5a78f` |
| `assets/sprite-enemies-1.png` | 적군 1차 4종 시트 — **칸마다 다른 적 1종** (한 실장) | 719,980 | `7abc121f4f86a01fb7f7cc67c37a36735eaf3512a9a928833a60b3708e55acf7` |
| `assets/vfx-skills-musou.png` | 기술·무쌍 VFX 5종 시트 — 4칸(우하 칸만 좌·우 2종) (이시스 HANDOFF-019) | 883,970 | `8e79ceb01f7a2050c3bdbb1c842086df6ebec72f1dadf85d9847d25be975a0fa` |

기존 자산(불변): `assets/bg-moonlight.png`(1280×720 RGB) · `assets/sprite-cheonma.png` · `assets/sprite-wukong.png` · `assets/sprite-arthur.png` · ref 3장(`outfits-ref.png`·`weapons-ref.png`·`enemies-ref.png` — **여전히 참조 0 · PRECACHE ❌ · 요청 0**).

- **`sw.js` `PRECACHE` 는 이번에 이미지 12장**이 된다: bg 1 + 영웅 스프라이트 9 + 적 `sprite-enemies-1.png` 1 + `vfx-skills-musou.png` 1 = **12장**(§1).
- **PNG 이름과 표 키가 다른 곳이 하나 있다** — 파일은 `sprite-hwasan.png` 이지만 `OUTFITS` id 는 **`huashan`**(화산파 도복)이다. `SPRITE_OUTFITS` 키는 **반드시 `huashan`** 로 넣는다(§2).
- **이번 `v3-1` 범위 밖(다음 `v3-2` 예정, 건드리지 말 것)**: 한 실장이 마저 그린 스테이지 2·3 배경(`han-bg-stage2-autumn.png`·`han-bg-stage3-citadel.png`)과 적군 2차 시트(`han-enemies-batch2-sheet.png`)는 아직 저장소 `assets/` 에 없다 — **이번 발주에서 추가·참조·PRECACHE 금지**(`v3-2` 발주서에서 다룬다).
- **한 실장 전처리·QA 완료(참고)**: 8장 모두 `bg-moonlight.png` 위 합성 미리보기(8종 4×2 격자 + 자산별 1024 풀사이즈 + VFX 가산 합성)로 **머리·검은 옷 구멍 0 · 초록 테두리 0** 눈 확인 완료. 적군 검은 옷(자객·대장군)은 흰 유령·잔상(`o.white`·`o.color`·`o.clone`)에서는 스프라이트를 건너뛰고 기존 흰 실루엣으로 그린다(§3).

---

## 0. 왜 — 보스 지시 두 건 (2026-12-28 23:21 · 23:37 KST) + v3-0 리뷰 후속

> **① 23:21 —** **"화산파 v2 합격! 남은 란슬롯·사자왕·길가메시 3종이랑 적군 4종까지 한 실장이 직접 다 그려서 v3-1에 한 번에 넣어 주세요!"**
> **② 23:37 —** **"이동 방식을 벨트스크롤(±34px) → 정통 횡스크롤(좌/우 이동 + 점프)로 확정했습니다! `groundY`를 단일 바닥선으로 고정(앞/뒤 세로 이동 제거!) · 조이스틱 좌/우(±X) 달리기 + 조이스틱 위 / 점프 버튼(키보드 `W`/`↑`/`Space`)으로 점프(`vz`, 중력, 착지) + 점프 중 공중 베기/기술 발동 지원!"**

그리고 v3-0 독립 검수·실기기 리뷰에서 나온 두 가지:
1. **세로 폰(`390×844`)에서 지면선(0.845×844 = 713px)이 하단 버튼(#right·조이스틱, 대략 670px~) 뒤로 깔린다** — 캐릭터가 버튼에 가려진다.
2. **무쌍 컷인(0.65초, 화면 어둡게 + 대각선 컷인) 도중 `Lv.2! 기술 2가 열렸어요!` 같은 소형 배너(`#smallBanner`)가 컷인 위로 겹쳐 뜬다** — 상점에서 레벨업한 직후처럼 배너(1.2초)가 살아 있는 채로 무쌍을 쓰면 겹친다.

**한 줄 목표**: v3-0 의 77개 검사(지면 `GROUND_Y`·골드/상점/레벨/기술 해금·이펙트 위계·천마 기본·슬롯 구조)를 하나도 잃지 않고, ① **영웅 9복장 9/9 스프라이트** ② **적군 4종 스프라이트** ③ **기술·무쌍 VFX 5종** ④ **정통 횡스크롤(좌/우 달리기 + 점프 `z`·중력·착지 + 공중 베기/공격)** ⑤ **세로 폰 지면선 분리(`0.68`)** ⑥ **컷인 중 토스트 지연** 을 80분 안에 구현·검증(FAIL 0)·보고까지 끝낸다.

### 반드시 지킬 여덟 줄

1. **영웅 9/9 스프라이트** — `SPRITE_OUTFITS` 에 `basic`·`huashan`·`shaolin`·`lancelot`·`lionheart`·`gilgamesh` 6줄 추가(v2-2/3-0 의 3종 그대로). 복장 패널 9카드·타이틀·무기 데모·무쌍 컷인·플레이 전부에서 **막대기 복장 0개**. 6종의 4포즈(idle·run·attack·musou) 전환이 실제로 달라야 한다.
2. **적군 4종 스프라이트** — `SPRITE_ENEMIES` 에 `soldier`(산적 도적)·`spear`(흑의 자객)·`shield`(갑옷 보병)·`iron`(흑철 대장군 — 2스테이지 보스) 4줄. **시트 칸마다 다른 적 1종**이므로 각 항목의 `frames` 4포즈 키가 **모두 같은 칸**을 가리킨다(§3). `archer`·`bamboo`·`dragon` 은 기존 폴백 또는 가까운 스프라이트 색조 변조(허용, §3-3).
3. **기술·무쌍 VFX 5종** — `SPRITE_VFX` 에 `skill1`(먹선 검기)·`skill2`(매화 폭풍)·`skill3`(성광 기둥)·`musou`(천마 흑염)·`musou-finish`(화염 고리) 5줄. 기술 발동/착탄·무쌍 시작/피니시에서 **실제로 캔버스에 합성**되고, v3-0 의 이펙트 위계(연타 < 기술1 < 기술2 < 기술3 ≪ 무쌍) 지표를 **깎지 않는다**(§4). 먹선 검기는 검은 먹이라 가산(lighter)이면 안 보인다 → `blend:'source-over'`(§4-3).
4. **정통 횡스크롤 — 지면선은 하나** — `GROUND.half = 0`, `clampGroundY(W,y)` 는 항상 `W.ground.y`. **앞/뒤(세로) 이동 제거**: 조이스틱·D-pad·키보드의 y 는 이동에 쓰지 않는다. 플레이어·적·보스·분신·소환·투사체 발사점·기술 착탄·골드·보스 패턴 착탄점 전부 **`y === GROUND_Y`**(이탈 0). 조이스틱 `mx`(±X)로 **좌우 달리기**(속도 240 그대로), `p.dir` 은 **0(오른쪽) 또는 π(왼쪽)** 만.
5. **점프 — `p.z`·`p.vz`·중력·착지 + 공중 베기/기술** — 지면에서 조이스틱 위(`my ≤ −0.55`, 1회 래치) · `#btnJump`(신설 점프 버튼) · D-pad ↑ · 키보드 **`W`·`↑`·`Space`** 로 점프. `JUMP = { v0: 440, g: 1500 }` → 최고 높이 **64.5 world px** · 체공 **0.587초** · `p.y` 는 점프 중에도 불변 · **공중에서도 연타·기술·대시·무쌍이 지면과 똑같이 발동**(점프는 별도 state 를 만들지 않는다). 그림자는 지면에 남고 몸만 `z` 만큼 올라간다(§5).
6. **세로 폰 지면선 분리** — `GROUND.screenFracPortrait = 0.68`(정본) · 세로 화면(`ch >= cw×1.25`, 390×844·768×1024)에서만 사용. `groundScreenY(cw,ch)`·`moonBgGeom(cw,ch)`(배경 스케일·오프셋 연동!)·`gameCamY`·`floorTopY` 가 같은 함수를 쓰므로 자동 연동. **공중 부양 0**(4뷰포트, 가로 3뷰포트 값은 v3-0 그대로 `0.845×ch`).
7. **무쌍 컷인 중 토스트 겹침 0** — 컷인 활성 중에는 `#smallBanner`(그리고 `#toast`)가 절대 컷인 위에 뜨지 않는다. 컷인 중 들어온 소형 배너는 **컷인이 끝난 뒤에** 보여 준다(지연 큐잉, 최신 1건).
8. **v3-0 회귀 0 + 검증까지가 발주** — 지면 `GROUND_Y`·골드/상점/무기 레벨/기술 해금·이펙트 위계 22무기·천마 기본 복장·저장 `v:3`·보스 3·난이도 3·별/해금·오프라인 PWA·무스크롤·`console.error`/`pageerror` 0·외부 요청 0·`bench(600)` `updateMs ≤ 5`. **데이터(무기 22·복장 9·스테이지 3·적 4·보스 3·난이도) 값 불변.** `tests/verify-v3-1.js` FAIL 0 → 4뷰포트 스크린샷 눈 확인 → `REPORT.md`·`PROPOSALS.md` → 브랜치 커밋(**`main` push 금지**).

---

## 1. 버전 범프 `v3-0` → `v3-1`

- `index.html`: `const APP_VER='v3-1'` (현재 418행) · HTML 배지 **4곳** `#verBadge` · `.vb.vbw` · `.vb.vbs` · `#verBadgePlay` → `v3-1`.
- `sw.js`: `const CACHE_NAME = 'sh-stickman-v3-1';` · `PRECACHE` 에 신규 8장을 **한 줄씩**(사용 순서대로):
  ```js
  './assets/sprite-basic.png', './assets/sprite-hwasan.png', './assets/sprite-shaolin.png',
  './assets/sprite-lancelot.png', './assets/sprite-lionheart.png', './assets/sprite-gilgamesh.png',
  './assets/sprite-enemies-1.png', './assets/vfx-skills-musou.png'
  ```
  → 이미지 **12장**(bg 1 + 영웅 9 + 적 1 + VFX 1). 서비스워커 5대 규칙·항목별 프리캐시·unredirect·network-first 3초·오프라인 카드 **불변**.
- `manifest.webmanifest`: 내용 그대로(수정 금지).
- `README.md`: 버전 `v3-1` · 캐시 `sh-stickman-v3-1` · 검증 `tests/verify-v3-1.js` · **복장 9종 전부 스프라이트** · 적군 4종·VFX 5종 · **횡스크롤+점프 조작(키보드 `A/D`·`W`/`↑`/`Space` 점프·`J` 연타·`K/U/I` 기술·`L` 대시·`O` 무쌍)** · 세로 폰 지면선 `0.68` · "새 아트 투입 방법" 절은 **이제 채워졌다**는 설명으로 갱신(§2~§4 표 요약) · 파일 목록(신규 PNG 8장 + PRECACHE 12장).
- `tests/verify-v3-0.js` → `git mv tests/verify-v3-0.js tests/verify-v3-1.js` 후 `v3-0`→`v3-1`, `sh-stickman-v3-0`→`sh-stickman-v3-1`, 기본 스크린샷 폴더 `../_qa/shots/sh-stickman-v3-1/`, `VERSION === 'v3-0'` → `'v3-1'` 치환. 원본 `verify-v3-0.js` 는 남기지 않는다.
- **기준 해시**: v3-0 의 `tests/baseline-v3-0.json` 은 **지우지 말고 그대로 둔다**(v3-0 시점 증거). v3-1 완성 시점의 그림 기준(복장 9종 전부 스프라이트·적/보스 스프라이트·무기 10종 드로잉·타이틀)을 **`tests/baseline-v3-1.json`** 으로 새로 측정해 커밋하고, 테스트는 이 파일을 읽는다. `tests/baseline-v3-0.json` 은 참조하지 않아도 된다(남겨 두기만).

---

## 2. 전 영웅 9/9 스프라이트 (`SPRITE_OUTFITS` 9줄)

### 2-1. 매핑 (파일 ↔ `OUTFITS` id ↔ aura)

| 파일 | `OUTFITS` id (표 키) | 이름 | `palette.aura` |
|---|---|---|---|
| `./assets/sprite-basic.png` | **`basic`** | 기본 무협 도복 | `#8FB4FF` |
| `./assets/sprite-hwasan.png` | **`huashan`** ★ 파일명과 키가 다름 | 화산파 도복 | `#FF8FB8` |
| `./assets/sprite-shaolin.png` | **`shaolin`** | 소림 승복 | `#FFE066` |
| `./assets/sprite-lancelot.png` | **`lancelot`** | 란슬롯 갑옷 | `#8FD0FF` |
| `./assets/sprite-lionheart.png` | **`lionheart`** | 사자왕 갑옷 | `#FF5A1F` |
| `./assets/sprite-gilgamesh.png` | **`gilgamesh`** | 길가메시 황금 갑옷 | `#FFD24A` |
| (기존) `./assets/sprite-cheonma.png` | `cheonma` | 천마 흑포 | `#933CF4` |
| (기존) `./assets/sprite-wukong.png` | `wukong` | 손오공 의복 | `#F9C011` |
| (기존) `./assets/sprite-arthur.png` | `arthur` | 아더왕 갑옷 | `#3C96EA` |

- `OUTFITS` 9종 중 위 9개 id 가 **전부** — 남는 stickman 복장 **0개**.
- **`DEFAULT_OUTFIT`·`TITLE_SPRITE_OUTFIT` 은 v3-0 그대로 `cheonma`** (새 저장·구 저장 마이그레이션 동작 불변).
- 복장 패널 `#oGrid` 순서는 v3-0 그대로(`cheonma`·`wukong`·`arthur` 먼저 → `basic`·`huashan`·`shaolin`·`lancelot`·`lionheart`·`gilgamesh`) — 이제 9카드 **전부 스프라이트 미리보기**가 된다. `UI.drawOutfitCards` 는 `drawFigure` 가로채기라 자동으로 스프라이트가 그려진다(카드 캔버스 192×192, 9장 모두 비어 있지 않아야 함).

### 2-2. 실측 기준표 — 512×512 **프레임 로컬 좌표** (v2-2 §2-3 방식)

- **측정법**: `alpha>10` 연결 요소 중 **12px 이하 부스러기 점(반짝임·꽃잎·불티)을 뺀** 주 실루엣의 bbox. 프레임 로컬 (0,0)=사분면 왼쪽 위, (511,511)=오른쪽 아래(전체 = 로컬 + sx,sy).
- **`bottomY`** = **부츠(발바닥) 최하단 행**. 무기 끝·불꽃·소용돌이·꼬리 VFX 가 발보다 아래로 뻗은 프레임은 **부츠 기준으로 눈금 확대 실측**한 값이다(아래 표의 ★). 앵커는 반드시 이 `bottomY`.
- **`cx`** = bbox 가로 중심 `round((x0+x1)/2)` (v2-2 정본 방식). **`머리 중심 참고`** = 검은 머리 구체의 가로 중심 실측 — 무기·VFX 꼬리가 길어 bbox 중심이 몸통에서 크게 기운 프레임(예: `basic` run 222 vs 머리 302, `hwasan` run 227 vs 351)은 화면 검수에서 몸이 그림자 위에 확실히 서지 않으면 **이 값으로 cx 를 바꿔도 된다**(검수·스크린샷으로 판단, 표는 정본 기준으로 검사).
- **`idleH`** = Idle 프레임의 **순수 키** = 머리 꼭대기(idle bbox `y0`) ~ 부츠 바닥(`bottomY`). 뿔·왕관·무기·VFX 제외. `k = SPRITE_H / idleH` (`SPRITE_H = 84`) — 6종 모두 `drawHeroSprite` 가 이미 `SPRITE_H/S.idleH` 로 자동 정규화한다.

**① `basic` — `assets/sprite-basic.png` · idleH = 428** (= 485 − 57)

| 포즈 | `sx, sy` | bbox `x0–x1` (폭) | bbox `y0–y1` (높이) | **`bottomY`** | **`cx`** | 머리 중심 참고 |
|---|---|---|---|---|---|---|
| idle | 0, 0 | 157–331 (175) | 57–485 (429) | **485** | **244** | 237 |
| run | 512, 0 | 45–398 (354) | 67–454 (388) | **453** | **222** | 302 |
| attack | 0, 512 | 44–494 (451) | 59–455 (397) | **455** | **269** | 215 |
| musou | 512, 512 | 36–470 (435) | 53–460 (408) | **460** | **253** | 240 |

**② `huashan` ← 파일 `sprite-hwasan.png` · idleH = 403** (= 470 − 67)

| 포즈 | `sx, sy` | bbox `x0–x1` (폭) | bbox `y0–y1` (높이) | **`bottomY`** | **`cx`** | 머리 중심 참고 |
|---|---|---|---|---|---|---|
| idle | 0, 0 | 121–402 (282) | 67–470 (404) | **470** | **262** | 246 |
| run | 512, 0 | 18–436 (419) | 84–440 (357) | **440** | **227** | 351 |
| attack | 0, 512 | 31–498 (468) | 66–443 (378) | **443** | **265** | 212 |
| musou ★ | 512, 512 | 28–479 (452) | 57–456 (400) | **440** | **254** | 270 |

★ musou: 분홍 소용돌이가 bbox `y1=456` 까지 내려오지만 **부츠는 440**(440 아래는 소용돌이 VFX).

**③ `shaolin` — `assets/sprite-shaolin.png` · idleH = 419** (= 475 − 56)

| 포즈 | `sx, sy` | bbox `x0–x1` (폭) | bbox `y0–y1` (높이) | **`bottomY`** | **`cx`** | 머리 중심 참고 |
|---|---|---|---|---|---|---|
| idle | 0, 0 | 140–331 (192) | 56–475 (420) | **475** | **236** | 227 |
| run | 512, 0 | 18–415 (398) | 84–438 (355) | **438** | **217** | 312 |
| attack | 0, 512 | 39–489 (451) | 68–445 (378) | **445** | **264** | 193 |
| musou | 512, 512 | 18–482 (465) | 16–471 (456) | **471** | **250** | 222 |

**④ `lancelot` — `assets/sprite-lancelot.png` · idleH = 426** (= 485 − 59)

| 포즈 | `sx, sy` | bbox `x0–x1` (폭) | bbox `y0–y1` (높이) | **`bottomY`** | **`cx`** | 머리 중심 참고 |
|---|---|---|---|---|---|---|
| idle | 0, 0 | 95–391 (297) | 59–485 (427) | **485** | **243** | 236 |
| run | 512, 0 | 8–402 (395) | 69–455 (387) | **453** | **205** | 304 |
| attack | 0, 512 | 26–492 (467) | 61–456 (396) | **455** | **259** | 214 |
| musou ★ | 512, 512 | 27–493 (467) | 42–473 (432) | **456** | **260** | 238 |

★ musou: 푸른 물결이 `y1=473` 까지 → **부츠 456**.

**⑤ `lionheart` — `assets/sprite-lionheart.png` · idleH = 428** (= 487 − 59)

| 포즈 | `sx, sy` | bbox `x0–x1` (폭) | bbox `y0–y1` (높이) | **`bottomY`** | **`cx`** | 머리 중심 참고 |
|---|---|---|---|---|---|---|
| idle | 0, 0 | 87–443 (357) | 59–487 (429) | **487** | **265** | 236 |
| run | 512, 0 | 6–459 (454) | 69–472 (404) | **470** | **233** | 304 |
| attack ★ | 0, 512 | 25–508 (484) | 37–462 (426) | **461** | **267** | 230 |
| musou ★ | 512, 512 | 2–501 (500) | 0–511 (512) | **467** | **252** | 230 |

★ attack: 검불꽃이 칸 아래끝(로컬 y 511)까지 닿아 bbox 가 511 → **부츠 461**. musou: 불꽃 고리가 칸 네 귀퉁이(y 0~511)까지 → **부츠 467**(오른발 467·왼발 459). 이 두 프레임은 **불꽃이 사분면 경계에서 잘려 있다**(테두리 alpha>10 픽셀: attack 2 · musou 56 — 정상, QA 기준 §8 `SP0`).

**⑥ `gilgamesh` — `assets/sprite-gilgamesh.png` · idleH = 426** (= 485 − 59)

| 포즈 | `sx, sy` | bbox `x0–x1` (폭) | bbox `y0–y1` (높이) | **`bottomY`** | **`cx`** | 머리 중심 참고 |
|---|---|---|---|---|---|---|
| idle | 0, 0 | 71–369 (299) | 59–486 (428) | **485** | **220** | 236 |
| run | 512, 0 | 21–396 (376) | 69–457 (389) | **457** | **209** | 304 |
| attack | 0, 512 | 21–499 (479) | 61–456 (396) | **456** | **260** | 215 |
| musou ★ | 512, 512 | 0–497 (498) | 12–474 (463) | **456** | **249** | 244 |

★ musou: 검은 원반·황금 마법진이 `y1=474` 까지 → **부츠 456**.

### 2-3. `SPRITE_OUTFITS` 정본 스니펫 (그대로 붙여도 됨 — 기존 3종 줄은 손대지 않는다)

```js
const SPRITE_OUTFITS = {
  cheonma:{ …기존 그대로… },
  wukong:{ …기존 그대로… },
  arthur:{ …기존 그대로… },
  basic:{ src:'./assets/sprite-basic.png', idleH:428, aura:'#8FB4FF', frames:{
    idle:{sx:0,sy:0,bottomY:485,cx:244}, run:{sx:512,sy:0,bottomY:453,cx:222},
    attack:{sx:0,sy:512,bottomY:455,cx:269}, musou:{sx:512,sy:512,bottomY:460,cx:253} } },
  huashan:{ src:'./assets/sprite-hwasan.png', idleH:403, aura:'#FF8FB8', frames:{
    idle:{sx:0,sy:0,bottomY:470,cx:262}, run:{sx:512,sy:0,bottomY:440,cx:227},
    attack:{sx:0,sy:512,bottomY:443,cx:265}, musou:{sx:512,sy:512,bottomY:440,cx:254} } },
  shaolin:{ src:'./assets/sprite-shaolin.png', idleH:419, aura:'#FFE066', frames:{
    idle:{sx:0,sy:0,bottomY:475,cx:236}, run:{sx:512,sy:0,bottomY:438,cx:217},
    attack:{sx:0,sy:512,bottomY:445,cx:264}, musou:{sx:512,sy:512,bottomY:471,cx:250} } },
  lancelot:{ src:'./assets/sprite-lancelot.png', idleH:426, aura:'#8FD0FF', frames:{
    idle:{sx:0,sy:0,bottomY:485,cx:243}, run:{sx:512,sy:0,bottomY:453,cx:205},
    attack:{sx:0,sy:512,bottomY:455,cx:259}, musou:{sx:512,sy:512,bottomY:456,cx:260} } },
  lionheart:{ src:'./assets/sprite-lionheart.png', idleH:428, aura:'#FF5A1F', frames:{
    idle:{sx:0,sy:0,bottomY:487,cx:265}, run:{sx:512,sy:0,bottomY:470,cx:233},
    attack:{sx:0,sy:512,bottomY:461,cx:267}, musou:{sx:512,sy:512,bottomY:467,cx:252} } },
  gilgamesh:{ src:'./assets/sprite-gilgamesh.png', idleH:426, aura:'#FFD24A', frames:{
    idle:{sx:0,sy:0,bottomY:485,cx:220}, run:{sx:512,sy:0,bottomY:457,cx:209},
    attack:{sx:0,sy:512,bottomY:456,cx:260}, musou:{sx:512,sy:512,bottomY:456,cx:249} } }
};
```

### 2-4. 전처리 상태 (검증에 쓸 사실)

- **이시스 납품 3종**(`basic`·`shaolin`·`vfx-skills-musou`): 이미 alpha 있음 · 초록 크로마 잔여만 제거(v2-2 `process_sprites.py` 동일 로직: 외곽 2px 링 `g>max(r,b)+10` · 내부 `g>max(r,b)+25` → `g=max(r,b)`) + `alpha==0` RGB (0,0,0,0). 추가로 **VFX 시트만** additive 블렌딩에서 초록 기미가 더해지지 않게 전 픽셀 `g ≤ max(r,b)` 클램프(`g>max(r,b)` 0개). `g>max(r,b)+25` = 3장 모두 **0개** (기본·소림은 `+10` 초과 잔여 1,000 / 1,135개 — v2-2 때와 같은 수준, 알파 블렌딩이라 눈에 보이지 않음).
- **한 실장 생성 5종**(`hwasan`·`lancelot`·`lionheart`·`gilgamesh`·`enemies-1`): `#000000` 단색 배경 → **사분면(512×512)별 바깥 테두리 flood-fill**.
  - 임계값 **`max(R,G,B) ≤ 8`** 연결 영역만 투명화. **18 로 하면** 적군 자객·대장군의 검은 옷·어두운 갑옷 안쪽까지 외곽 잉크를 통해 새어 들어가 옷에 구멍이 난다(한 실장 실측 — 임계 8 에서는 구멍 0).
  - **닫힌 배경 주머니**(검기 궤적·불꽃 고리·소용돌이 안에 갇힌 순수 배경)는 바깥 테두리에 닿지 않아 회수되지 않으므로, **면적 ≥ 100px 이고 평균 밝기 ≤ 3.0**(배경과 똑같은 균일 순흑)인 컴포넌트만 추가 투명화. 회수: `hwasan` idle 1·run 2·attack 1·musou 2 / `lancelot` run 3·attack 1 (총 10개) — `lionheart`·`gilgamesh`·`enemies-1` 은 0개.
  - **검은 그림자 머리(값 34~40)·어두운 옷 안쪽(평균 4~6, 예: 흑철 대장군 투구 속 1,074px)·검은 외곽선은 100% 불투명 보존** — 머리 구체 안 alpha==0 구멍 **0**.
  - 사분면 경계에 불가피하게 잘린 VFX 픽셀(`alpha>10` 테두리 개수): `lionheart` attack 2·musou 56 / `gilgamesh` attack 2·musou 5 / `enemies-1` attack 3 / `vfx-skills-musou` cheonma_flame(좌하) 오른쪽 변 5·excalibur(우하) 왼쪽 변 5 / 나머지 전부 **0**. → QA 에서 "테두리 alpha 0"을 전면 요구하지 말고 **이 표를 그대로 검사**한다(§8 `SP0`).
- **`alpha==0` 픽셀 RGB≠0 = 8장 모두 0개**.

---

## 3. 적군 1차 4종 스프라이트 (`SPRITE_ENEMIES` 4줄)

### 3-1. 시트 구조 — **칸마다 다른 적 1종** (포즈 4컷이 아니다!)

`sprite-enemies-1.png` 는 영웅 시트와 달리 **사분면 4칸이 각각 다른 적의 대표 그림 1장**이다. 그래서 각 항목은 **`frames` 의 4포즈 키(idle·run·attack·musou)가 전부 같은 칸**을 가리키게 한다(`drawEnemySprite` 는 `fr[o.spritePose] → moving && fr.run → fr.idle` 순으로 고르므로, 한 키라도 비면 포즈가 안 맞거나 전체 시트가 그려진다 — **4키 모두 채울 것**). 움직임은 기존 `bob`(이동 시 미세 바운스)만으로 충분하다.

| 칸(로컬) | 그림 | `SPRITE_ENEMIES` 키 | 게임 안에서 | 파일·bbox (`alpha>10`, 부스러기 ≤12px 제외) | **`bottomY`** | **`cx`** | 머리 중심 참고 | `idleH` |
|---|---|---|---|---|---|---|---|---|
| 좌상 (0,0) | 산적 도적 — 갈색 두건·단검 | **`soldier`** (졸병) | 스테이지 1~3 졸병 | 109–459 (351) × 68–472 (405) | **472** | **284** | 268 | **404** (=472−68) |
| 우상 (512,0) | 흑의 자객 — 검은 복면·쌍단검 | **`spear`** (창병) | 스테이지 1~3 창병 | 42–454 (413) × 70–470 (401) | **469** | **248** | 250 | **399** (=469−70) |
| 좌하 (0,512) | 갑옷 보병 — 철모·창·방패 | **`shield`** (방패병) | 스테이지 2~3 방패병 | 47–489 (443) × 63–473 (411) | **472** | **268** | 246 | **409** (=472−63) |
| 우하 (512,512) | 흑철 대장군 — 뿔 투구·도끼·붉은 망토 | **`iron`** (2스테이지 보스 `철갑 대장군`) | 스테이지 2 보스 | 17–494 (478) × 41–477 (437) | **476** | **256** | 240 | **435** (=476−41) |

- `idleH` = 그 칸의 머리 꼭대기 ~ 부츠 바닥. `drawEnemySprite` 의 `k = SPRITE_H / (S.idleH || sh)` 로 4종 모두 월드 키 84px 기준 정규화된다.
- **`cx`** = bbox 가로 중심(정본). `bottomY` 는 부츠 실측(`soldier` 칸은 bbox `y1=473` 대신 부츠 472).

### 3-2. `SPRITE_ENEMIES` 정본 스니펫 (그대로 붙여도 됨)

```js
/* key = ENEMY 타입 id(soldier·spear·shield·archer) / 보스 id(bamboo·iron·dragon).
   시트 칸마다 다른 적 1종 → 같은 칸을 4포즈 키에 모두 쓴다. */
const SPRITE_ENEMIES = {
  soldier:{ src:'./assets/sprite-enemies-1.png', idleH:404, frames:{   // 산적 도적 (졸병)
    idle:{sx:0,sy:0,bottomY:472,cx:284}, run:{sx:0,sy:0,bottomY:472,cx:284},
    attack:{sx:0,sy:0,bottomY:472,cx:284}, musou:{sx:0,sy:0,bottomY:472,cx:284} } },
  spear:{ src:'./assets/sprite-enemies-1.png', idleH:399, frames:{     // 흑의 자객 (창병)
    idle:{sx:512,sy:0,bottomY:469,cx:248}, run:{sx:512,sy:0,bottomY:469,cx:248},
    attack:{sx:512,sy:0,bottomY:469,cx:248}, musou:{sx:512,sy:0,bottomY:469,cx:248} } },
  shield:{ src:'./assets/sprite-enemies-1.png', idleH:409, frames:{    // 갑옷 보병 (방패병)
    idle:{sx:0,sy:512,bottomY:472,cx:268}, run:{sx:0,sy:512,bottomY:472,cx:268},
    attack:{sx:0,sy:512,bottomY:472,cx:268}, musou:{sx:0,sy:512,bottomY:472,cx:268} } },
  iron:{ src:'./assets/sprite-enemies-1.png', idleH:435, frames:{      // 흑철 대장군 (스테이지 2 보스)
    idle:{sx:512,sy:512,bottomY:476,cx:256}, run:{sx:512,sy:512,bottomY:476,cx:256},
    attack:{sx:512,sy:512,bottomY:476,cx:256}, musou:{sx:512,sy:512,bottomY:476,cx:256} } }
};
```

### 3-3. 그리기 규칙 · 미등록 적 처리

- `drawEnemySprite(ctx,o)` 는 이미 `key = o.boss || o.etype` 로 표를 찾고, 없거나 미로드면 `false` → 기존 stickman 적 그림 fallback. `drawFigure` 안에서 `o.enemy && !o.white && !o.color` 일 때만 불리므로 **흰 유령·잔상(`o.white`·`o.color`·`o.clone`)은 자동으로 스프라이트를 건너뛴다**(그대로 유지).
- **`archer`(활병)**: 이번 시트에 없다 → **기존 폴백(stickman) 그대로** 허용. (선택) `spear`(흑의 자객) 슬롯을 색조 변조해 쓰고 싶으면 ②번 방식으로.
- **`bamboo`(대나무 도깨비 대장 · 스테이지 1 보스) · `dragon`(흑룡 대마왕 · 스테이지 3 보스)**: **기존 폴백 그대로** 허용. (선택) 가까운 `iron` 슬롯을 **색조 변조**(예: `drawEnemySprite` 에서 슬롯의 `tint` 가 있으면 캔버스 오프스크린에 그려 `source-atop` 합성, 또는 `ctx.filter='hue-rotate(...)'` — 외부 자산 아님)로 쓸 수 있다. **어느 쪽을 택해도 `soldier`·`spear`·`shield`·`iron` 4종은 반드시 스프라이트**로 보여야 한다.
- 보스(`iron`)도 같은 `SPRITE_H/idleH` 정규화를 쓰므로 84px 기준으로 서고, 기존 보스 확대(있다면 `o.s`·그림자)는 그대로. **보스 HP 바·tele(예고) 표시·피격 흰색 점멸은 기존 코드 그대로**(흰 점멸은 `o.white` 경로라 스프라이트를 잠깐 숨기고 흰 실루엣을 그린다 — 의도된 동작).
- `spriteSlots().enemies` 는 `['soldier','spear','shield','iron']` (+ 선택한 변조 키) — v3-0 의 빈 표 검사는 이 값으로 갱신.

---

## 4. 기술·무쌍 VFX 5종 (`SPRITE_VFX` 5줄)

### 4-1. `vfx-skills-musou.png` 셀 크롭 실측 (1024×1024 전체 좌표 = `sx, sy, sw, sh`)

| VFX | 시트 위치 | **`sx, sy, sw, sh`** | 내용 |
|---|---|---|---|
| **먹선 검기** `ink_slash` | 좌상 (0,0) | **34, 37, 450, 446** | 검은 먹 붓터치 초승달 검기 (검정·먹빛) |
| **매화 폭풍** `plum_storm` | 우상 (512,0) | **536, 49, 460, 422** | 분홍 매화 꽃잎 소용돌이 폭풍 |
| **천마 흑염** `cheonma_flame` | 좌하 (0,512) | **24, 520, 488, 463** | 검은 보랏빛 흑염 (오른쪽 변이 칸 경계에서 5px 잘림 — 정상) |
| **성광 기둥** `excalibur_pillar` | 우하 왼쪽 절반 | **512, 522, 191, 460** | 하늘로 솟는 황금빛 성광 기둥 |
| **화염 고리** `wukong_ring` | 우하 오른쪽 절반 | **703, 600, 302, 351** | 불타오르는 화염 고리·불꽃 소용돌이 |

- 우하 사분면(512~1023)은 **좌우 두 VFX 가 붙어 있다** — `excalibur_pillar` 는 로컬 x 0~190, `wukong_ring` 은 로컬 x 191~492. 위 크롭 사각형을 그대로 쓴다(경계 x=191 에서 잘림 없음 실측).
- `drawVfxSprite` 는 `F.sw×0.25` world px 로 그린다 → 화면 크기(scale 1 기준): 먹선 112×111 · 매화 115×105 · 성광 기둥 48×115 · 천마 흑염 122×116 · 화염 고리 75×88 world px. 영웅 키 84px 와 비교해 기술1/2 < 무쌍 크기감이 난다.

### 4-2. `SPRITE_VFX` 정본 스니펫 (그대로 붙여도 됨 — anchor·scale·life 는 눈 보고 조정 가능)

```js
/* key = 'combo'|'skill1'|'skill2'|'skill3'|'musou'|'musou-finish'
   frames: [{sx,sy,sw,sh}] — 1장 텍스처. drawVfxSprite 가 blend·anchor·scale·life 를 읽는다. */
const SPRITE_VFX = {
  skill1:{ src:'./assets/vfx-skills-musou.png', blend:'source-over', anchor:[0.45,0.52], scale:1.0, life:0.28,
           frames:[{sx:34, sy:37, sw:450, sh:446}] },     // 먹선 검기 — 검은 먹이라 가산 금지!
  skill2:{ src:'./assets/vfx-skills-musou.png', blend:'lighter', anchor:[0.5,0.5], scale:1.0, life:0.36,
           frames:[{sx:536, sy:49, sw:460, sh:422}] },    // 매화 폭풍
  skill3:{ src:'./assets/vfx-skills-musou.png', blend:'lighter', anchor:[0.5,0.68], scale:1.0, life:0.44,
           frames:[{sx:512, sy:522, sw:191, sh:460}] },   // 성광 기둥 (발밑 기준 — 아래가 뿌리)
  musou:{ src:'./assets/vfx-skills-musou.png', blend:'lighter', anchor:[0.5,0.5], scale:1.0, life:0.65,
          frames:[{sx:24, sy:520, sw:488, sh:463}] },     // 천마 흑염 — 무쌍 시작(컷인과 함께)
  'musou-finish':{ src:'./assets/vfx-skills-musou.png', blend:'lighter', anchor:[0.5,0.5], scale:1.0, life:0.50,
          frames:[{sx:703, sy:600, sw:302, sh:351}] }     // 화염 고리 — 무쌍 피니시 폭발 자리
};
```

### 4-3. 호출 지점 · 블렌딩 주의 (이미 v3-0 코드가 불러 놓은 자리 그대로)

| 키 | 이미 부르는 곳 (v3-0 `index.html`) | 기대 |
|---|---|---|
| `skill1/2/3` | `startSkill` 안 `vfxSlotFx(W,'skill'+(i+1), p.x+cos(p.dir)*50, p.y-30, p.dir)` (2064행) | 기술 1/2/3 각각 다른 텍스처가 실제로 캔버스에 뜬다 |
| `musou` | `startMusou` `fx(W,'vsprite',{…key:'musou',w:w.id})` (2286행, `life:SPRITE_VFX.musou.life`) | 무쌍 시작과 함께 천마 흑염이 컷인 뒤에 떠오른다 |
| `musou-finish` | 무쌍 피니시 `vfxSlotFx(W,'musou-finish', x, gy-40)` (2332행) | 피니시 폭발 자리에 화염 고리 |
| `combo` | `vfxSlotFx(W,'combo', …)` (2001행) | **비어 있다(표에 없음) → 지금의 절차 연타 VFX 유지** — 연타 < 기술1 위계 유지 |

- **★ `skill1`(먹선 검기)은 `blend:'source-over'`** — 먹은 검정이라 `lighter`(가산)로 그리면 아무것도 안 보인다. 검증에서 "skill1 은 `lighter`" 를 기대하지 말 것. `skill2`·`skill3`·`musou`·`musou-finish` 는 `lighter`(또는 `screen` 허용).
- `drawVfxSprite` 의 `rot` 은 `vfxSlotFx` 가 넘긴 `p.dir` — 좌우(0/π)로만 회전한다(§5). 화면이 어색하면 기술별 `abs rot 0` 허용(눈 검수).
- **모든 22무기 공통**: 기술 1 = 먹선 검기, 2 = 매화 폭풍, 3 = 성광 기둥, 무쌍 = 천마 흑염 + 피니시 화염 고리. 무기 색과 안 맞아 보이면 VFX **뒤에 무기 `accent` 색 오라 한 겹(가산)** 을 더해도 좋지만, 텍스처 자체는 바꾸지 않는다.
- VFX 를 새로 넣어도 **절차 VFX(링·파티클·섬광·기술명 팝·히트스톱·흔들림·줌)는 그대로 유지**한다(텍스처가 위에 얹히는 것). v3-0 `FX1` 수치(파티클 수·히트스톱·흔들림·줌·무쌍 지표)를 깎지 않는다.
- `drawVfxSprite` 는 `S.blend`·`S.anchor`·`S.scale`·`S.life`·`frames` 를 이미 읽는다 — 코드 수정이 거의 필요 없다. `addSpriteSlot('vfx', …)` 테스트(SP10)도 그대로 통과해야 한다.
- 공중에서 기술을 써도 VFX 는 지면 기준에 뜬다(허용 — 캐릭터만 위로; §5-5).

---

## 5. 이동 방식 전환 — 정통 횡스크롤(좌/우 달리기) + 점프(`z`·중력·착지) + 공중 베기·기술

> 보스 확정 (2026-12-28 23:37 KST): **벨트스크롤(±34px) → 정통 횡스크롤(좌/우 이동 + 점프)**. `groundY` 단일 바닥선 고정 · 앞/뒤 세로 이동 제거 · 조이스틱 좌/우(±X) 달리기 + 조이스틱 위 / 점프 버튼(키보드 `W`/`↑`/`Space`) 점프(`vz`, 중력, 착지) · **점프 중 공중 베기/기술 발동 지원**.

### 5-1. 지면 = 단일 바닥선 `GROUND_Y` (세로 이동 제거)

```js
/* v3-1 §5-1: 횡스크롤 — 걷는 밴드(±34) 없음. 모든 개체의 y = W.ground.y 하나. */
const GROUND = { half: 0, screenFrac: 0.845, screenFracPortrait: 0.68, portraitAspect: 1.25 };
function clampGroundY(W,y){ return (W && W.ground) ? W.ground.y : y; }   // 기존: 밴드로 clamp → 이제 항상 지면선
```
- **`GROUND_Y` = 스테이지 `st.h / 2`** (스테이지 1: 650 · 2·3: 700) 그대로. 데모 월드 `DEMO.ground = { y:380, half:0 }`.
- **플레이어**: `p.y` 는 상시 `GROUND_Y` — 세로 이동 0. 좌우 이동만 `p.x += mx*240*mul*dt` (`mx>0.05` 오른쪽 · `mx<-0.05` 왼쪽 · `moving = |mx|>0.05`). **`my`(위/아래)는 이동에 쓰지 않는다**(위는 점프 입력 §5-3, 아래는 무시).
- **모든 y 를 `clampGroundY` 한 곳으로**: 적 스폰(`spawnRingPos` 좌우 스폰 `p.x ± rand(360,520)` · `y=GROUND_Y`) · 보스 스폰 · `summon`/`clones`/`meteor` pts · `charge` 목표점 · 분신·더미 · 적 투사체 발사점 · 기술 착탄점(`skillTarget`) · 골드 드롭 · 넉백 `kvy`(0 또는 clamp) — 전부 `y === GROUND_Y` (`rand(-GROUND.half, GROUND.half)` 는 `±0` 이 되어 자동).
- **적 AI 그대로 동작**: `dy = 0` 이므로 기존 `atan2(dy,dx)`·거리 계산·적끼리 분리 push(y 성분 0)가 그대로 좌우 추격·좌우 넉백이 된다.
- **적 공격 판정도 지면 기준 그대로(x·사거리·각도는 dx)** — **점프로 적 공격을 피할 수 없다**(6세 난이도·v3-0 77검사 회귀 안전). `z` 는 피격·적중 판정에 쓰지 않는다.
- **`getGround()`**: `half: GROUND.half`(=0) → `bandTop === bandBottom === screenY`. 필드 이름은 그대로 둔다. (v3-0 `GR0/GR1/GR2` 의 "y ∈ 밴드" 기대는 `y === ground.y` 로 갱신 — §7.)

### 5-2. 좌/우 방향 (`p.dir` = 0 또는 π)

- `autoAim(W)` 를 좌우 전용으로 교체:
  ```js
  function autoAim(W){const p=W.p, e=nearestEnemy(W,260), inp=W.input;
    if(e) p.dir = e.x>=p.x ? 0 : Math.PI;
    else if(inp&&Math.abs(inp.mx||0)>0.3) p.dir = inp.mx>0 ? 0 : Math.PI;
    faceFromDir(p); return e;}
  ```
  → `Math.cos(p.dir) = ±1`, `Math.sin(p.dir) = 0` — 기존 360° 각도 기반 연타 섹터·기술 사거리·궤적·VFX 회전이 **그대로 좌우로 동작**한다(코드 수정 최소).
- `faceFromDir(p)`(fx=±1) 그대로 → 스프라이트·그림 좌우 반전 자동.
- **조이스틱**: `mx` = 달리기(아날로그 속도 유지, 기존 I1 공식 `240×0.3×mx`). **위로 밀기(`my ≤ −JUMP.upStick`)는 점프 입력**(§5-3). 아래로 미는 것은 무시.
- **D-pad**: ← → 달리기 · ↑ 점프(누를 때 1회) · ↓ 무시.
- **키보드**: `A/←` · `D/→` 달리기 · **`W` · `↑` · `Space` = 점프** · `S/↓` 무시. **`Space` 는 원래 무쌍 키였으므로 무쌍 키보드 키를 `O`(`KeyO`)로 옮긴다** — `J` 연타 · `K/U/I`(또는 `1/2/3`) 기술 · `L` 대시 · **`O` 무쌍** · **`W/↑/Space` 점프** · `P/Esc` 일시정지. `Space`·`Arrow*` 의 `preventDefault` 유지.
- **점프 버튼 `#btnJump` 신설**(플레이 화면 왼쪽, 조이스틱 위): 원형 60~68px · `⬆ 점프` 라벨 · 터치 영역 ≥56px · `pointerdown` → 점프 1회 · `rb('btnJump', ()=>pressJump(G))` 로 기존 버튼과 같은 방식. 위치는 `layoutPad()` 가 정하고 **4뷰포트에서 `#hudL`·`#stick`/`#dpad`·`#right`·화면 밖과 겹침 0 · 무스크롤**(예: `left: calc(14px + var(--sal)); bottom: calc(var(--stk) + 40px + var(--sab))`, D-pad 모드에서는 D-pad 위 빈 곳).
- **도움말(`#mdHelp`)·README 문구 갱신**: "왼쪽/오른쪽으로 달려요 · **⬆ 점프** 버튼(또는 조이스틱을 위로!)으로 점프! 공중에서도 베기·기술을 쓸 수 있어요 · 적이 하얗게 번쩍이면 점프로 피하는 게 아니라 대시(💨)로 비켜요!" (점프로 적 공격을 피할 수 없다는 안내 톤 유지).

### 5-3. 점프 정본 (`p.z`, `p.vz`, 중력, 착지)

```js
/* v3-1 §5-3 점프 정본 — peak = v0²/(2g) = 64.5 world px · 체공 = 2·v0/g = 0.587 s */
const JUMP = { v0: 440, g: 1500, upStick: 0.55, buf: 0.12 };
```
- **플레이어 상태 추가**(`makePlayer`): `z:0, vz:0, bufJump:0, stickUp:false`.
- **점프 발동 조건**: 지면(`p.z === 0`) 이고 `p.state === 'idle'` 일 때만. 공중·공격·기술·대시·무쌍 중 재점프 불가(공격·기술을 점프로 캔슬하지 않는다).
  - 입력 ① **조이스틱 위**: `inp.my <= -JUMP.upStick` 이 **처음 넘어간 순간 1회**(`p.stickUp` 래치 — 내렸다가 다시 올려야 다음 점프; 계속 누르고 있어도 반복 점프 안 함). ② `#btnJump` `pointerdown` ③ D-pad ↑ `pointerdown` ④ 키 `W`/`ArrowUp`/`Space` `keydown`(!repeat) → `pressJump(W)`.
  - `function pressJump(W){ W=W||G; W.p.bufJump=JUMP.buf; return true; }` — `__game.pressJump` 로 노출(테스트용). `input.ext.y` (=`__game.setDir(0,-1)`) 도 `my<=-0.55` 경로로 점프를 발동한다.
  - 발동: `if(p.bufJump>0 && p.z===0 && p.state==='idle'){ p.z=0.01; p.vz=JUMP.v0; p.bufJump=0; }`
- **물리(updatePlayer 매 틱, `state` 와 무관하게)**: `if(p.z>0||p.vz>0){ p.vz-=JUMP.g*dt; p.z+=p.vz*dt; if(p.z<=0){ p.z=0; p.vz=0; /* 착지: 먼지 소량 + sfx 선택 */ } }`
- **공중 이동**: 좌우 달리기(mx)는 공중에서도 지면과 같은 속도(240)로 가능(`mul` 기존 규칙 그대로: idle 1 · atk 0.35 · skill 0.25 · dash/musou 0). `p.moving` 도 동일. **점프는 state 를 바꾸지 않는다**(`idle`/`atk`/`skill`/`dash`/`musou` 그대로 유지).
- **공중 베기/기술**: `pressAtk`·`pressSkill`·`pressDash`·`pressMusou` 는 `p.z>0` 이어도 지면과 **똑같이 발동**한다(점프 중 `step` 만 해도 공중에서 연타·기술 가능 — 상태가 idle 이므로 자연히 된다). 적중 판정은 지면(x) 기준 그대로 — **공중 베기·공중 기술도 지면의 적을 맞힌다**. 물리는 공격·기술 중에도 계속 흘러 자연 착지한다.

### 5-4. 그리기 · 그림자 · 궤적

- **`drawFigure(ctx,o)` 에 `o.z`(지면 위 높이, 기본 0) 추가**:
  ```js
  ctx.save(); ctx.translate(o.x,o.y);
  const z=o.z||0, zk=clamp(z/65,0,1);
  if(!o.noShadow){ /* 그림자 타원: 지면 (0,0) 그대로, 반지름 ×(1−0.30·zk), alpha ×(1−0.45·zk) */
    ctx.fillStyle='rgba(5,6,16,'+(0.35*(1-0.45*zk))+')'; ctx.beginPath(); ctx.ellipse(0,0,15*s*(1-0.30*zk),5*s*(1-0.30*zk),0,0,TAU); ctx.fill(); …glow 동일 축소… }
  ctx.scale(f*s,s); if(z) ctx.translate(0,-z);   // 몸·무기·스프라이트는 z 만큼 위로
  ```
  → 타 호출(타이틀·컷인·무기 데모)은 `z` 없음 = 0 → v3-0 과 완전히 동일.
- **`drawPlayer(ctx,W)`**: `drawFigure` 호출에 `z: p.z` 전달(나머지 필드 `spritePose` 등 그대로). 공중 idle 이면 스프라이트는 `idle`, 공중 이동 중이면 `run`(기존 pose 선택 식 그대로).
- **플레이어 궤적(`p.trail`)**: 푸시·드로우 모두 `p.y - p.z - 44` 기준(y 오프셋에 `-p.z`).
- **플레이어에게 붙는 fx**: `follow:true` fx(있다면)와 `damagePlayer`·무쌍 오라 등 **몸에 붙는 것만** `-p.z` 오프셋. **기술 폭발·지면 링·섬광·VFX 텍스처·적중 판정은 지면 기준 그대로**(허용 — 6세 게임, 캐릭터만 뜨고 효과는 지면에).
- **점프 잔상/먼지**(선택): 착지 시 `burst(W,'dust',p.x,p.y,…)` 소량, 점프 순간 먼지 1~2개 — 이펙트 예산 침범 금지.

### 5-5. 검증 핸들 (필수)

- `__game.pressJump(W?)` → `bufJump` 설정(다음 틱 점프). `G.p.z`·`G.p.vz` 는 `__game.G.p` 로 읽는다.
- `getGround()`: `half: 0` · `bandTop === bandBottom === screenY` 그대로(기존 필드명 유지).
- 상세 검사 `SC1`~`SC6` 는 §8.

---

## 6. v3-0 리뷰 후속 UI 보완 2건

### 6-1. 세로 폰(`390×844`) 지면선·하단 버튼 겹침 해소 — `screenFracPortrait`

**현상**: `GROUND.screenFrac = 0.845` 하나뿐이라 세로 폰에서 지면선이 `844×0.845 = 713px`. 하단 `#right`(기술 3버튼+공격+무쌍+대시, 높이 ≈174px → 위끝 ≈ `844−174 = 670px`)·조이스틱(위끝 ≈ 694px)·새 `#btnJump` **뒤로 캐릭터가 깔린다**(v3-0 스크린샷 `indep-play-natural-390x844.png`).

**정본 변경** — `GROUND` 와 두 함수 (`index.html` 789~792행, 2860행):

```js
/* v3-1 §6-1: 세로 화면(ch >= cw×1.25)은 지면선을 0.68 로 올려 하단 버튼(위끝 ≈ 0.79ch) 위에 세운다.
   가로·태블릿 3뷰포트(844×390·1024×768·1280×800)는 v3-0 값 0.845 그대로. */
const GROUND = { half: 0, screenFrac: 0.845, screenFracPortrait: 0.68, portraitAspect: 1.25 };
function isPortraitScreen(cw,ch){ return ch >= cw * GROUND.portraitAspect; }
function groundScreenY(cw,ch){ return ch * (isPortraitScreen(cw,ch) ? GROUND.screenFracPortrait : GROUND.screenFrac); }
```

- **`moonBgGeom(cw,ch)` — 배경 스케일·오프셋 연동(필수!)**:
  ```js
  function moonBgGeom(cw,ch){
    const gy = groundScreenY(cw,ch);
    const sLand = Math.max(cw/BG_MOON.w, ch/BG_MOON.h) * 1.12;                       // v3-0 가로 공식
    const sPort = Math.max(cw/BG_MOON.w, ch/BG_MOON.h, (ch - gy + 8) / (BG_MOON.h - BG_MOON.pathMid)); // 0.68ch 까지 올리려면 cover 만으론 부족
    const s = isPortraitScreen(cw,ch) ? Math.max(sLand, sPort) : sLand;
    const iw = BG_MOON.w*s, ih = BG_MOON.h*s;
    const oy = clamp(gy - BG_MOON.pathMid*s, ch - ih, 0);   // 원본 606행 = 화면 gy (clamp 안에 들어옴)
    return { s, iw, ih, oy, groundY: oy + BG_MOON.pathMid*s };
  }
  ```
  - 검산(위 식): **390×844** → `gy=573.9`, `s=2.440`(iw 3123·ih 1757), `oy=−904.6`(범위 −913~0 ✓) → 606행 = 573.9px ✓. **768×1024**(세로 태블릿) → `gy=696.3`, `s=2.945` → 606행 = 696.3px ✓. **844×390·1024×768·1280×800** 은 `sLand`·`oy` v3-0 과 소수점까지 동일.
  - 왜 2.44배인가: 세로 폰에서 606행을 0.68ch 로 올리면서 배경 아래끝이 화면 아래끝(`ch`)까지 덮으려면 `(720−606)×s ≥ ch−gy` → `s ≥ (844−574)/114 = 2.37` 이상 필요. 가로로는 390/3123 = 12.5% 중앙 크롭(달빛 산·돌길이 크게 다가옴) — **공중 부양 없이** 지면이 배경 돌길과 정확히 일치한다.
- `gameCamY`·`updateCam`·`startStage`(cam.y 세팅)·`floorTopY`·`getGround`·`worldToScreen` 은 모두 `groundScreenY(cw,ch)` 를 쓰므로 **자동 연동**(바꿀 곳은 `groundScreenY` 한 곳 + `moonBgGeom`).
- `getGround()` 에 `portrait: isPortraitScreen(cw,ch)` 한 필드 추가(검증 편의). `screenFrac` 필드(적용값) 추가도 허용.
- **검증 기준** (4뷰포트):
  - 390×844: `screenY ≈ 844×0.68 = 573.9 ±2%` · `bgRow ∈ [594,618]` · `bgRowTop ≥ 556` · `bgRowBottom ≤ 688` · **`getGround().screenY + 4 < #right.getBoundingClientRect().top`** (버튼 위끝 670) · `#btnJump`·`#stick` 위끝도 `screenY` 아래 · 캐릭터 머리(`screenY − 84×z`, z=0.75 → ≈511) 가 HUD 아래·버튼 위. 발밑 그림자 중심 행 = `screenY ± 4px` (v3-0 `GR1` 픽셀 검사 그대로, 4뷰포트 전부).
  - 844×390 · 1024×768 · 1280×800: v3-0 수치 그대로 (`screenY = ch×0.845`, bgRow 606, oy −118/−75/−78).
  - 스테이지 2·3: `floorTop ≤ bandTop` · `bandBottom ≤ ch` (4뷰포트 × 3스테이지).
  - 스크린샷 `portrait-play-390x844.png` · `ground-390x844.png` — 눈으로 **캐릭터·발밑 그림자가 하단 버튼 위에 완전히 보임** 확인.

### 6-2. 무쌍 컷인 중 `Lv.X! 기술 N이 열렸어요!` 토스트 겹침 방지

**현상**: `UI.banner(txt,dur,small)` (3200행) 은 `#smallBanner`(플레이 화면, `top:42%`)를 1.2초 띄운다 — 레벨업(`levelUpWeapon`)이 부르는 `'Lv.2! 기술 2가 열렸어요!'` 등. 무쌍 컷인(`W.cutin.active`, 0.65초)은 캔버스에 화면을 어둡게 덮고 대각선 컷인을 그리는데, 그 위로 DOM `#smallBanner` 가 그대로 떠 **컷인 문구와 겹친다**.

**정본 동작**:
1. **컷인 시작(`startMusou` → `W.cutin.active = true`) 시점에 `#smallBanner` 가 떠 있으면 즉시 숨긴다**(`classList.remove('on')` + 타이머 해제). `#toast` 도 같다.
2. **컷인 활성 중(`G.cutin.active === true`) 들어온 `UI.banner(txt, dur, small=true)` 는 바로 띄우지 않고 지연 큐잉**(최신 1건만: `UI.pendingBanner = {txt, dur}`). 컷인이 끝난 프레임(`W.cutin.active` 가 false 가 된 뒤 update/render 루프 또는 `startMusou` 종료 처리에서) **큐를 꺼내 그때 `UI.banner(txt, dur, true)`** 로 표시한다.
3. 컷인 중이 아닐 때의 `UI.banner`·`#smallBanner`·`#toast`·`banner()` 큰 배너 동작은 v3-0 그대로(모달 밖이면 `#toast` 로도 뜨는 로직 불변).
4. **검증(`UI2`)**: 플레이 중 `levelUpWeapon` 호출 → `#smallBanner.on` 이고 텍스트 `Lv.2! 기술 2가 열렸어요!`; 이어서 무쌍 발동 → 컷인 활성 동안 `#smallBanner` 에 `on` 없음·`getComputedStyle(...).opacity === '0'`; 컷인 종료(0.7초 경과) 후 → `#smallBanner.on` 으로 그 텍스트가 나타남. 컷인 중 새 배너가 또 들어오면 **최신 문구 하나만** 표시. 스크린샷 `musou-cutin-1024.png` 에서 컷인 위에 `Lv.` 텍스트 0.

---

## 7. 기존 기준 유지 (회귀 0)

- **데이터 불변**: `WEAPONS` 22종(66기술·22무쌍·22보법·색·스탯) · `OUTFITS` 9종(id·이름·palette·desc) · `STAGES` 3 · `ENEMY` 4 · `DIFF` 3 · 보스 3 · `SAVE_KEY` · `window.__game` 기존 이름. `verify-v3-1.js` 의 S2·S5·O1·G4 정본 표 **그대로 PASS**.
- **화면 흐름·조작**: 타이틀→무기→스테이지→플레이→결과, 일시정지, 설정(난이도·조이스틱↔D-pad·소리), 설치 안내, 복장 패널, 무기 카드·상세·데모, 조이스틱/D-pad/키보드, 멀티터치, 쉬움 자동 보조, 별·해금·저장(`v:3`).
- **v3-0 기능 그대로**: 지면 `GROUND_Y`(이제 밴드 0·단일선) · 골드 드롭/자석/저장(`goldMul`·`GOLD_*`·`SHOP_PRICE`·`LEVEL_COST`) · 상점 3곳 진입 · 무기 구매·레벨·장착 · 기술 해금(Lv.1=기술1 / Lv.2=기술2 / Lv.3=기술3 / 무쌍 레벨 무관) · 이펙트 위계(연타<1<2<3≪무쌍) · 기본 복장 천마 · 슬롯 구조(`addSpriteSlot`·`removeSpriteSlot`·`spriteSlots`).
- **테스트 중 기대값이 바뀌는 것**(v3-1 테스트에서 갱신, 근거는 이 문서):
  - `V0`·`S3`·`L5` 등 버전 문자열 → `v3-1` · `CACHE_NAME 'sh-stickman-v3-1'` · PRECACHE 이미지 **12장**.
  - `SP0`(에셋): 영웅 3장만 보던 것 → **영웅 9장 + 적 1 + VFX 1 = 11장** 바이트·SHA-256(§준비된 자산 표) + 1024×1024 RGBA + `alpha==0` RGB≠0 0 + `g>max(r,b)+25` 0 + 테두리 alpha>10 **개수 표**(§2-4). `index.html` 참조: `./assets/sprite-` 9건 + `sprite-enemies-1.png` 1 + `vfx-skills-musou.png` 1, PRECACHE 12건. ref 3장 참조 0 유지.
  - `SP1`·`SP2`·`SP4`(복장별 렌더 분기): 3종 스프라이트/6종 stickman → **9종 전부 스프라이트**. 기준 해시는 `tests/baseline-v3-1.json`(새로 측정).
  - `DF1`: `basic` 선택 시 stickman → 이제 **스프라이트**(9카드 전부 스프라이트 미리보기, 9장 해시 서로 다름 · 비어 있지 않음). 기본 복장 `cheonma`·타이틀 천마 스프라이트·패널 순서(`cheonma`·`wukong`·`arthur` 먼저)는 그대로.
  - `SP10`(슬롯 구조): `spriteSlots()` → `outfits` 9개 · `enemies` 4개(`soldier`·`spear`·`shield`·`iron` + 선택 키) · `vfx` 5개(`skill1`·`skill2`·`skill3`·`musou`·`musou-finish`). `addSpriteSlot`/`removeSpriteSlot` 동작·추가 네트워크 요청 0 은 그대로(테스트가 임시 키를 넣고 지운 뒤 원래 개수로 돌아오는지 확인).
  - `GR0`·`GR1`·`GR2`: `half === 0` · `bandTop === screenY === bandBottom` · **플레이어·적·보스·골드 y === GROUND_Y** (밴드 ±34 기대 삭제) · 390×844 만 `screenY = 0.68×ch`, 나머지 3개는 `0.845×ch` 그대로 · `bgRow ∈ [594,618]` 유지. `GR2` 의 "위/아래 이동 clamp" 검사는 **`SC1`(세로 이동 0) + `SC3`(점프)** 로 대체.
  - `I2`(위로 → y 감소): **위 입력 = 점프**로 바뀐다(`p.z > 0`, `p.y` 불변) — `SC3` 로 대체.
  - `I4`(키보드): `Space` 무쌍 → **`Space` 점프 · `O` 무쌍** · `W/↑` 점프 · `S/↓` 무시 · `A/D/←/→` 좌우.
  - `I5`(D-pad): `dR` x 증가 유지 + `dU` 점프.
  - `L4`·`L7`·`L8b`(버튼 배치): 플레이 버튼 **7개**(`#btnJump` 포함) · 4뷰포트 겹침 0·크기 ≥56·뷰포트 안·무스크롤 그대로.
  - `I6`(대시 100px) · `I7` · `B1/B2` · `FX1`·`FX2` · `W1~W8` · `SH1~3` · `SK1~2` · `EC1~3` · `OFF1`: v3-0 기대값 그대로.
- **오프라인 PWA**: 5대 규칙 · `PRECACHE` 12장 · 오프라인 진입·플레이 시 `sprite-*.png`·`sprite-enemies-1.png`·`vfx-skills-musou.png` 전부 캐시 200 · `console.error` 0.
- **품질**: `console.error` 0 · `pageerror` 0 · 외부 요청 0 · `http(s)://` 0(주석 포함) · 4뷰포트 무스크롤 · `bench(600)` `updateMs ≤ 5` · `imgs` 로드 = bg + 9스프라이트 + 적1 + VFX1 = **11 PNG**(ref 3장 요청 0) · 유혈/사망/공포 문구 0.

---

## 8. `tests/verify-v3-1.js` — 신규·갱신 검사 (권장 id, 같은 내용이면 이름은 달라도 됨)

- **`V0`** 버전·문서: `APP_VER='v3-1'`·배지 4곳 `v3-1`·`CACHE_NAME='sh-stickman-v3-1'`·PRECACHE 이미지 12장(§준비된 자산 8 + 기존 4)·`manifest` 불변·`index.html`/`sw.js`/`manifest` 에 `http(s)://` 0·`tests/baseline-v3-1.json` 존재·README 새 절·`verify-v3-0.js` 제거·`#mdHelp` 에 '점프' 문구.
- **`SP0`** 에셋 11장: §준비된 자산 표의 바이트·SHA-256 11개 일치 · 1024×1024 RGBA · `alpha==0` RGB≠0 0 · `g>max(r,b)+25` 0 · **테두리 alpha>10 개수 표와 정확히 일치**(lionheart attack 2·musou 56 / gilgamesh attack 2·musou 5 / enemies-1 attack 3 / vfx attack(cheonma_flame) 5·musou(excalibur) 5 / 나머지 0) · `index.html`·`sw.js` 참조 11건·12건 · ref 3장 참조 0.
- **`SP5`** 영웅 9/9: `selectOutfit(id)` 9종 각각 → 플레이(또는 데모) 캔버스 픽셀 해시 **9개 모두 서로 다름**·비어 있지 않음 · 스프라이트 캔버스에 크로마 초록(`g>r+25 && g>b+25`) 0 · **머리 구멍 0**(각 복장 idle 프레임 머리 중심 부근 픽셀이 불투명) · `SPRITE_OUTFITS` 키 = `basic,huashan,shaolin,cheonma,wukong,arthur,lancelot,lionheart,gilgamesh` 9개 · `drawHeroSprite` 가 9종 모두 `true` · 복장 카드 9장 미니 캔버스 해시 9개 서로 다름(전부 스프라이트, 비어 있지 않음).
- **`SP6`** 신규 6종 4포즈: 6복장 각각 `idle`(정지)·`run`(이동)·`attack`(공격)·`musou`(무쌍) 상태 캔버스 해시가 **서로 다름** · 프레임 전환 후 발바닥 대역(지면 y ±3 world px)에 픽셀 있고 그 위가 비지 않음(붕 뜸 0) · 무쌍 확대·오라(aura 색) 존재.
- **`EN1`** 적군 4종: `SPRITE_ENEMIES` 키 `soldier·spear·shield·iron`, 각 `frames` 4키가 같은 `sx,sy` · `drawEnemySprite(ctx,{etype:'soldier'})` 등 4종 모두 `true` · 스테이지 1 웨이브 스폰 후 `soldier`·`spear`·`shield` 가 실제 캔버스에 그려짐(`drawEnemySprite` true·픽셀 변화) · 스테이지 2 보스(`iron`) 스프라이트 `true` · `o.white`(피격 점멸)·`o.color`·`o.clone` 에서 `drawEnemySprite` **false**(흰 실루엣 유지) · `archer`·`bamboo`·`dragon` 은 `false`(폴백) 또는 변조 키(허용) · 적 스프라이트가 지면 밴드 위(`e.y === GROUND_Y`, 스프라이트 픽셀 하단이 `screenY ± 4`).
- **`VFX1`** 기술·무쌍 VFX: `SPRITE_VFX` 키 5개 · `pressSkill(0/1/2)` 각각 성공 시 `fxLog` 에 `vsprite:skill1`·`vsprite:skill2`·`vsprite:skill3` 기록 · `startMusou`(게이지 100) → `vsprite:musou` · 피니시 → `vsprite:musou-finish` · 각각 **그리기 전/후 캔버스 픽셀 차이 > 0**(특히 `skill1` 먹선 검기가 source-over 로 보임 — `lighter` 였다면 0 에 가까움을 확인) · `skill1` 의 `blend !== 'lighter'` · 나머지 4개의 `blend ∈ {'lighter','screen'}` · `combo` 는 표에 없음(절차 유지) · 22무기 전수에서 `FX1` 파티클·히트스톱·흔들림·줌 수치 v3-0 이상.
- **`SC1`** 횡스크롤 단일 지면: 4뷰포트 × 3스테이지 — `getGround().half === 0` · `bandTop === screenY === bandBottom`; 스테이지 시작 후 `G.p.y === GROUND_Y`; 아래·대각 입력(`setDir(0.6,0.8)`·`G.input.ext.y=1`) 1초 스텝 → **p.y 변화 0**·x 만 변화; 웨이브 스폰 20마리 + 3초 추격 후 전 적 `e.y === GROUND_Y`; 보스 스폰 y === GROUND_Y; 골드 `y === GROUND_Y`; `p.dir ∈ {0, π}`.
- **`SC2`** 좌우 달리기: `setDir(1,0)` 0.3초 → x 증가 ≈ `240×0.3×mx`(기존 I1 공식·허용오차 20%) · `setDir(-1,0)` → x 감소 · 이동 중 `p.moving`·스프라이트 pose run · 정지 후 idle · 벽 clamp(`p.x ∈ [14, W.w−14]`).
- **`SC3`** 점프 물리: 지면에서 `pressJump()` → `p.vz ≈ 440`·다음 틱 `p.z>0`; 무입력 0.30초 시점 `p.z ≈ 64.5 ±8`(최고점); 총 체공 **0.587초 ±0.06** 뒤 `p.z === 0`·`p.vz === 0`(착지) · **점프 중 `p.y === GROUND_Y` 불변** · 체공 중 `pressJump()` → `vz` 변화 0(재점프 불가) · 착지 후 재점프 가능 · 조이스틱 위로(`G.input.ext.y=-1` 유지) → 첫 프레임 1회만 점프(계속 눌러도 반복 점프 0), 0 으로 내렸다가 다시 위로 → 다시 점프 · D-pad ↑ · 키 `W`·`↑`·`Space` 각각 점프 · `#btnJump` `pointerdown` → 점프 · `state==='atk'`·`'skill'` 중에는 점프 발동 0.
- **`SC4`** 공중 베기·기술: 점프 직후 `tapAttack()` → `p.state==='atk'` · `z>0` 유지(물리 계속) · 사거리 안 적 hp 감소(공중 베기 적중) · 공중에서 `pressSkill(0)` → `p.state==='skill'`·`z>0` 유지 · 기술 적중 정상 · 착지 후 `state` 정상 복귀·연타/기술 계속 가능.
- **`SC5`** 입력·버튼·도움말: `KeyA/D`·`ArrowLeft/Right` 좌우 이동 · `KeyW`·`ArrowUp`·`Space` 점프(이제 `Space` 무쌍 아님) · `KeyO` 무쌍 · `KeyS`/`ArrowDown` 아무 변화 0(y 불변) · `#btnJump` 존재·4뷰포트에서 뷰포트 안·터치 ≥56px·`#hudL`·`#stick`/`#dpad`·`#right` 와 교차 0 · `#mdHelp` 에 '점프' 문구 · `L4/L7/L8b` 버튼 검사 7버튼으로 갱신.
- **`SC6`** 점프 그리기·그림자: 점프 중(z≈64) 캔버스에서 캐릭터(밝은/스프라이트 픽셀)의 최상단 행이 지면선보다 `≈ 64×z` 만큼 위 · **지면선 행에 발밑 그림자(어두운 타원) 픽셀 존재** · 착지 후 캐릭터 픽셀 하단이 지면선 ±4px 로 복귀 · `drawFigure` 의 `o.z` 없는 호출(타이틀·컷인) 해시는 v3-0 과 동일.
- **`UI1`** 세로 폰 지면선: 4뷰포트 × `getGround()` — 390×844: `portrait===true`·`screenY ≈ 0.68×844 = 573.9 ±2%`·`bgRow ∈ [594,618]`·`bgRowTop≥556`·`bgRowBottom≤688`·`screenY + 4 < #right.top`·`screenY + 4 < #stick.top`·`screenY − 84×z > hudL.bottom`; 844×390·1024×768·1280×800: `portrait===false`·`screenY = ch×0.845` (±2%)·`bgRow` 606 급 · 스테이지 2·3 `floorTop ≤ bandTop`·`bandBottom ≤ ch` · 390×844 픽셀: 발밑 그림자 중심 = `screenY ± 4` · 스크린샷 `portrait-play-390x844.png`·`ground-390x844.png`.
- **`UI2`** 컷인 중 토스트: `levelUpWeapon` → `#smallBanner.on`·텍스트 `Lv.2! 기술 2가 열렸어요!` → 무쌍 발동 → 컷인 활성 중 `#smallBanner` `on` 없음·opacity 0 → 컷인 종료 후 `#smallBanner.on`·같은 텍스트 · 컷인 중 두 번 들어오면 최신 문구 1건만 · 컷인 밖에서는 v3-0 그대로 즉시 표시 · 스크린샷 `musou-cutin-1024.png` 에 컷인 위 `Lv.` 텍스트 0.
- **`REG`** v3-0 회귀: §7 목록 그대로(v3-0 77검사 전부 — 갱신 기대값 §7 대로 치환).

**스크린샷 추가**: `title-1024.png` · `outfits-panel.png`(9카드 전부 스프라이트) · `hero-<id>-idle/run/attack/musou.png`(신규 6종) · `enemies-soldier.png`·`enemies-spear.png`·`enemies-shield.png`·`boss-iron.png` · `skill1-ink.png`·`skill2-plum.png`·`skill3-pillar.png` · `musou-flame.png`·`musou-finish-ring.png` · `jump-air.png`(점프 중+그림자) · `portrait-play-390x844.png`·`ground-390x844.png` · `ground-1024x768.png`·`ground-844x390.png`·`ground-1280x800.png` — 눈으로 **9복장 스프라이트 · 적 4종 · VFX 5종 · 점프(캐릭터 위·그림자 지면) · 세로 폰 버튼 위 착지 · 컷인 위 토스트 0** 확인.

---

## 9. 파일

- **수정**: `index.html` · `sw.js` · `README.md` · `REPORT.md`(새로 쓴다) · `PROPOSALS.md`(갱신)
- **신규**: `tests/verify-v3-1.js` (v3-0 복사·갱신) · `tests/baseline-v3-1.json` (v3-1 기준 해시) · `TASK-v3-0-done.md` (이미 `TASK.md` 에서 이름만 변경, 바이트 동일)
- **삭제**: `tests/verify-v3-0.js` (→ v3-1 로 이동)
- **불변**: `TASK.md`(새 발주서 원문) · `TASK-v3-0-done.md` · `TASK-v2-2-done.md` · `TASK-v2-1-done.md` · `TASK-v2-0-done.md` · `TASK-v1-0-done.md` · `tests/baseline-v3-0.json` · `CLAUDE.md` · `manifest.webmanifest` · **`assets/*.png` 전부**(bg·기존 영웅 3·**신규 8장**·ref 3) · 아이콘 3장 · `tools/make_icons.mjs`

---

## 10. 80분 마일스톤 (단계마다 `git add -A && git commit` — 타임아웃에도 진행이 남게)

| 경과 | 할 일 | 커밋 메시지 예 |
|---|---|---|
| 0:00~0:05 | `verify-v3-0` → `verify-v3-1` `git mv`·치환 · `v3-1` 버전 범프(APP_VER·배지 4·CACHE_NAME·PRECACHE 12장) · README 골격 | `TASK 006: v3-1 버전·검증 스크립트·PRECACHE 12장` |
| 0:05~0:14 | **§2 영웅 9/9**: `SPRITE_OUTFITS` 6줄 추가(정본 스니펫) · `huashan` 키 확인 · 복장 카드 9장·타이틀·데모 확인 | `TASK 006: 영웅 9복장 스프라이트 투입` |
| 0:14~0:34 | **§5 횡스크롤+점프**: `GROUND.half=0`·`clampGroundY` · 좌우 이동·`autoAim` 좌우 · `JUMP`·`p.z/p.vz`·`pressJump` · `#btnJump`·키맵(`Space` 점프·`O` 무쌍)·도움말 · `drawFigure o.z` 그림자·트레일 · `getGround` 정리 | `TASK 006: 정통 횡스크롤·점프·공중 공격` |
| 0:34~0:42 | **§3 적군 4종**: `SPRITE_ENEMIES` 4줄 · 4포즈 키 같은 칸 · 폴백/변조 확인 · 흰 점멸 경로 확인 | `TASK 006: 적군 1차 4종 스프라이트` |
| 0:42~0:50 | **§4 VFX 5종**: `SPRITE_VFX` 5줄 · `skill1` source-over · 호출 지점 확인 · 크기·anchor 눈 조정 | `TASK 006: 기술·무쌍 VFX 5종 합성` |
| 0:50~0:60 | **§6 UI**: `screenFracPortrait 0.68`·`isPortraitScreen`·`groundScreenY`·`moonBgGeom` 연동 · 컷인 중 배너 숨김/지연 큐 · `getGround().portrait` | `TASK 006: 세로 폰 지면선 0.68·컷인 토스트 지연` |
| 1:00~1:20 | `verify-v3-1` 신규 검사(`SP5`·`SP6`·`EN1`·`VFX1`·`SC1`~`SC6`·`UI1`·`UI2`·`SP0`/`SP10`/`V0`/`DF1`/`GR0`·`I2`/`I4`/`I5`/`L4`/`L7`/`L8b` 갱신·`REG`) 작성·실행·FAIL 0 수정 → 4뷰포트·신규 자산·점프 스크린샷 눈 확인 → `baseline-v3-1.json` 측정·커밋 → `REPORT.md`·`PROPOSALS.md` → 최종 커밋 | `TASK 006: 검증 PASS·REPORT` |

- **순서 엄수**: 영웅(§2) → 횡스크롤·점프(§5) → 적군(§3) → VFX(§4) → UI(§6) → 검증. 60분이 넘으면 anchor·크기·연출 미세 조정을 멈추고 검증·REPORT부터 끝낸다(전부 실제로 도는 것이 먼저).
- `REPORT.md` (`CLAUDE.md` §3 형식) 필수: §1~§7 항목 대응표 / `verify-v3-1.js` 명령과 `PASS n / FAIL m` / **9복장 스프라이트 렌더 표**(캔버스 해시 차이·4포즈) / **적군 4종 렌더 확인** / **VFX 5종 fxLog·픽셀 차이** / **횡스크롤·점프 실측 표**(peak z·체공·착지·p.y 불변·적 y·그림자 행·공중 베기/기술) / **4뷰포트 지면 실측 표**(screenY·bgRow·bgRowTop/Bottom·portrait) / 컷인 토스트 동작 / `bench`·fps / 스크린샷 경로와 눈 확인 내용 / 변경 파일·커밋 해시 / 이 브랜치(`claude/task-<7자리>`) / 미확인(실기기 60fps·소리·실제 설치·실기기 터치감).
- `PROPOSALS.md` 3~7개 (범위 밖 아이디어: 아처 전용 스프라이트(2차 적군 시트), 대나무 도깨비·흑룡 보스 스프라이트, 스테이지 2·3 배경 정식 투입(v3-2), 기본 복장을 `basic` 으로 되돌릴지 보스 결정, VFX 프레임 애니(2~3컷) 확장, 2단 점프·공중 대시 등 점프 확장).

---

## 11. Git · 보고

- 자동워커가 `origin/main` 의 이 `TASK.md` 커밋에서 **`claude/task-<커밋 앞 7자리>`** 브랜치를 만들어 시작한다. **`main` push·merge 금지**(`CLAUDE.md` §2). 커밋 메시지 `TASK 006: …`.
- push 는 자동워커가 이 브랜치만 한다. `TASK.md`·`TASK-*-done.md`·`CLAUDE.md`·`assets/*.png` 수정 금지, 스크린샷·임시 파일 커밋 금지.

---

## 12. 하지 말 것

- `WEAPONS`·`OUTFITS`·`STAGES`·`ENEMY` 데이터 값 변경(이름·한자·short·kind·hits·dmgMul·cd·색 hex·스탯·무쌍명·보법·보스명·팔레트).
- `assets/*.png` 11장(+ref) 수정·재저장·삭제, ref 3장 로드·참조, **v3-2 예정 자산(스테이지 2·3 배경·적군 2차) 추가·참조**.
- `SPRITE_OUTFITS` 키를 파일명 그대로 `hwasan` 으로 넣기(→ `OUTFITS` id **`huashan`** 이어야 화산파 복장에 스프라이트가 붙는다).
- `SPRITE_ENEMIES` 에서 `frames` 일부 키를 비우기(포즈 불일치·전체 시트 오그리기), `SPRITE_VFX.skill1` 을 `lighter` 로 그려 먹선 검기가 안 보이게 하기.
- `DEFAULT_OUTFIT`·`TITLE_SPRITE_OUTFIT` 변경(천마 유지), 저장 스키마 변경.
- **세로(y) 이동을 남기기**(`my` 로 p.y·적 y 가 움직임 · 밴드 ±34 부활 · 적/보스 y 랜덤 오프셋) · **점프로 적 공격을 피하게 만들기**(판정은 지면 x 기준 그대로) · 공중 점프 캔슬(공격·기술 중 재점프) · `p.y` 를 점프에 쓰기(`p.y` 는 상시 GROUND_Y, 높이는 `p.z`).
- 세로 폰에서 `moonBgGeom` 스케일·오프셋을 그대로 두고 `groundScreenY` 만 0.68 로 바꾸기(배경과 지면선이 어긋나 공중 부양이 된다).
- 가로 3뷰포트(844×390·1024×768·1280×800) 지면 값 바꾸기.
- 컷인 중 `#smallBanner`/`#toast` 를 그냥 지우기만 하고 지연 큐를 없애기(레벨업 안내가 사라진다).
- 외부 CDN·외부 이미지·웹폰트·`http(s)://`·`fetch`/XHR/WebSocket.
- 유혈·상처·사망·공포 묘사, 6세에게 무서운 문구.
- 기존 기능 삭제(별·해금·난이도·무기 데모·복장·보스 패턴·쉬움 자동 보조·상점·레벨 해금·골드).
- `TASK.md`·`TASK-*-done.md`·`CLAUDE.md` 수정, 스크린샷·임시 파일 커밋, `verify-v3-0.js` 를 남긴 채 새 테스트만 붙이기, `baseline-v3-0.json` 삭제.
- `main` push·force push·브랜치 삭제. VFX 가 안 뜨거나 세로 폰 겹침·세로 이동이 남은 채 "완료" 보고.

---

## 13. 마무리 확인 (커밋 전 스스로)

1. `node tests/verify-v3-1.js ../_qa/shots/sh-stickman-v3-1` → **FAIL 0**.
2. 4뷰포트(390×844 · 844×390 · 1024×768 · 1280×800) + 신규 자산·점프 스크린샷 직접 열어 눈 확인:
   - **복장 9종 전부 스프라이트**(복장 카드 9장·타이틀 천마·무기 데모·무쌍 컷인), 막대기 복장 0, 머리 구멍 0, 4포즈가 서로 다름.
   - **적 4종 스프라이트**(산적·자객·갑옷 보병·흑철 대장군 보스)가 단일 지면선 위에 서 있음, 흰 유령/잔상 경로는 흰 실루엣 유지.
   - **VFX 5종**(먹선 검기·매화 폭풍·성광 기둥·천마 흑염·화염 고리)이 실제로 보임, 연타는 가볍게 유지.
   - **횡스크롤·점프**: 좌/우 달리기, 점프(캐릭터 위·그림자 지면), 공중 베기·공중 기술, 세로 이동 0.
   - **390×844** 에서 캐릭터·발밑 그림자가 하단 버튼(7버튼·점프 버튼·조이스틱) 위에 완전히 보이고 배경 돌길이 지면선과 일치.
   - **무쌍 컷인 중 `Lv.` 토스트 0**, 컷인 뒤 지연 표시.
   - 나머지 화면 v3-0 그대로 + 무스크롤·겹침 0.
3. `git status` 깨끗 · 브랜치 `claude/task-<7자리>` · `REPORT.md`·`PROPOSALS.md`·`tests/baseline-v3-1.json` 커밋 완료 · `TASK.md`·`TASK-v3-0-done.md`·`CLAUDE.md`·`assets/*.png` 무변경.
