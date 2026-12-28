# TASK.md — TASK 007. ⚔️ 졸라맨 무쌍 `v3-2` — 조이스틱 위=점프(점프 버튼 제거) · 연타 3콤보 `횡→종→찌르기` · 반투명 피격 플래시 · 적군 생동감 모션 · 스테이지 2·3 정식 배경 · 적군 2차 4종

> **한 실장 발주 (2026-12-29 01:00 KST)** · **일곱 번째 발주** — `v3-1` 라이브(`main` `e8bc01a`) 위에, 보스가 2026-12-29 00:39 KST 에 직접 짚은 **5가지**(점프 버튼 제거·조이스틱 위 점프 / 연타 3콤보 `횡→종→찌르기` / 적군 하얀 졸라맨 피격 플래시 / 적군·보스 둥실둥실 → 생동감 모션 / 스테이지 2·3 배경 교체)와, 한 실장이 이미 그려 둔 **스테이지 2·3 배경 2장 + 적군 2차 4종 시트 1장**을 **한 번에** 넣는다.
> **대상 저장소**: `banotame-ai/sh-stickman` (Public · GitHub Pages `https://banotame-ai.github.io/sh-stickman/` · 하위 경로 `/sh-stickman/`)
> **앱 버전**: `APP_VER = 'v3-2'` ↔ `sw.js` `CACHE_NAME = 'sh-stickman-v3-2'` · **저장 키**: `stickmanMusou_v1` (**`v:3` 그대로 — 스키마 변경 없음**) · **테스트 핸들**: `window.__game` (기존 이름 유지 + `HIT_FLASH`·`ENEMY_MOTION`·`COMBO_MOTION`·`enemyMotion`·`swingAngles` 추가)
> **이전 발주서**는 같은 저장소의 `TASK-v3-1-done.md` 에 **바이트 동일**로 보존돼 있다(참고용, 수정 금지). 이 문서에 없는 규칙·데이터·수치·기존 동작은 **`TASK-v3-1-done.md`·`TASK-v3-0-done.md`·`TASK-v2-2-done.md`·`TASK-v2-1-done.md`·`TASK-v2-0-done.md`·`CLAUDE.md`** 를 그대로 따른다 — 특히 `CLAUDE.md` §2 Git(`main` push 금지)·§6 수호용 안전 톤.

## 준비된 자산 — 저장소 `assets/` 에 **이미 들어가 있음** (**수정·재저장·삭제 금지**)

이번 발주에서 **새로 추가된 PNG 3장** — 한 실장이 전처리·실측·QA 미리보기까지 끝내고 커밋해 두었다.

| 파일 | 내용 | 크기·모드 | 바이트 | SHA-256 |
|---|---|---|---:|---:|
| `assets/bg-stage2-autumn.png` | 스테이지 2 정식 배경 — 석양 대나무·단풍 산성 (한 실장) | 1280×720 RGB | 1,569,140 | `8cace30947f77eafe14c9a44f82d86206d7c0dbfb9b5bab36ac76bbeaabf218a` |
| `assets/bg-stage3-citadel.png` | 스테이지 3 정식 배경 — 뇌우 황금 천궁·흑철 성채 (한 실장) | 1280×720 RGB | 1,347,173 | `68ffaecdde20198118e13d418eb99b978b9c9a5ef9218fc45224b26a7ac826c6` |
| `assets/sprite-enemies-2.png` | 적군·보스 2차 4종 시트 — **칸마다 다른 적 1종** (한 실장) | 1024×1024 RGBA | 863,743 | `613874151355465183f1646ff5f0d708169192d0d76e0e0313e8b5a1387728db` |

기존 자산(불변): `bg-moonlight.png`(1280×720 RGB) · 영웅 스프라이트 9장 · `sprite-enemies-1.png` · `vfx-skills-musou.png` · ref 3장(`outfits-ref.png`·`weapons-ref.png`·`enemies-ref.png` — **여전히 참조 0 · PRECACHE ❌ · 요청 0**).

- **`sw.js` `PRECACHE` 는 이번에 이미지 15장**이 된다: 배경 3(`bg-moonlight`·`bg-stage2-autumn`·`bg-stage3-citadel`) + 영웅 9 + 적 2(`sprite-enemies-1`·`sprite-enemies-2`) + VFX 1(`vfx-skills-musou`) = **15장**(§1).
- **배경 2장은 `downloads/` 원본과 바이트 동일** — 1280×720 RGB · **돌길 상단 556행 / 중앙 606행 / 하단 688행**이 `bg-moonlight.png` 와 일치(한 실장이 3장 모두 556·606·688 안내선을 그어 육안 확인). 그래서 `BG_MOON = { w:1280, h:720, pathTop:556, pathMid:606, pathBottom:688 }` 지오메트리(`moonBgGeom`)를 **세 스테이지가 그대로 공용**한다(§6).

### 적군 2차 시트 (`sprite-enemies-2.png`) 전처리 상태 (검증에 쓸 사실)

- 한 실장 생성 `#000000` 단색 배경 RGB → **사분면(512×512)별 바깥 테두리 flood-fill**, 임계값 **`max(R,G,B) ≤ 8`** 연결 영역만 투명화(`preprocess_v31.py` 와 동일 로직). **18 로 하면 검은 투구·검은 옷·삿갓 그늘 안쪽까지 새어 들어가 구멍이 난다 → 반드시 8.**
- **닫힌 순수 배경 주머니**(바깥 테두리에 안 닿는 ≤8 컴포넌트 중 **면적 ≥ 100px 이고 평균 밝기 ≤ 3.0**)만 추가 투명화.
- **`alpha==0` 픽셀 RGB≠0 = 0개** · `alpha==0` 총 697,263 px · `alpha==0` 는 전부 (0,0,0,0).

| 시트 칸 (로컬) | 배경 제거 px | 회수한 닫힌 주머니 (area@cx,cy) | **테두리 alpha>10 개수** |
|---|---:|---|---:|
| 좌상 (0,0) `archer` | 187,370 | 2개 — 7,871@(351,168) 활과 시위 사이 · 6,581@(346,310) 시위·팔·몸통 사이 | **0** |
| 우상 (512,0) `spear_heavy` | 198,365 | 0개 | **0** |
| 좌하 (0,512) `boss_sorcerer` | 145,049 | 2개 — 686@(405,300) 지팡이·보랏빛 마법 사이 · 278@(361,373) 소매 자락·지팡이·마법 사이 | **4** — 좌하 모서리 3px `(0,510)`·`(0,511)`·`(1,511)` + 오른쪽 변 `(511,166)` 1px (마법 연기 극미량) |
| 우하 (512,512) `boss_knight` | 166,479 | 1개 — 149@(198,174) 어깨 견갑과 투구 사이 틈 | **2** — 왼쪽 변 `(0,133)`·`(0,153)` 2px (이웃 칸 마법 연기 극미량) |

- **검은 투구·검은 갑옷·삿갓 그늘 얼굴 구멍 0** — 초록 배경 합성(`work/sh-stickman-v32-qa/diag-green-*.png`)·`bg-moonlight`/`bg-stage2-autumn` 합성(`enemies2-preview.png`)·주머니 확대(`zoom-pocket-*.png`)·발밑 확대(`zoom-bottom-*.png`)를 한 실장이 직접 열어 눈 확인 완료. (`boss_sorcerer` 의 검은 얼굴은 불투명 보존 — 보랏빛 눈만 빛난다.)
- 사분면 경계에 걸친 픽셀은 위 표의 극미량(총 6px — 먼지·연기 끝)뿐, 몸·무기 잘림 0. → QA `SP0` 는 "테두리 alpha 0" 전면 요구가 아니라 **이 표의 개수를 그대로 검사**한다(§9).

### 실측 기준표 — 512×512 **프레임 로컬 좌표** (v3-1 §2-2 / §3-1 방식)

- **측정법**: `alpha>10` 연결 요소 중 **12px 이하 부스러기 점(불티·연기 알갱이)을 뺀** 주 실루엣의 bbox. 프레임 로컬 (0,0)=사분면 왼쪽 위, (511,511)=오른쪽 아래.
- **`bottomY`** = **부츠(발바닥) 최하단 행** — 가로 ≥30px 연속 행이 있는 최하단(`solidBottom`). bbox `y1` 은 발끝 꼬리·창 끝 등이 조금 더 내려간 값(아래 표의 †).
- **`cx`** = bbox 가로 중심 `round((x0+x1)/2)` (v3-1 정본 방식). **몸통(발) 중심 참고** = 두 발 구간의 가로 중점 — 2차 4종은 **활·창·지팡이·불꽃 검**이 오른쪽으로 길어 bbox 중심이 몸통보다 26~51px 앞이다. 화면 검수에서 몸이 그림자 위에 확실히 서지 않으면 **이 참고값 쪽으로 cx 를 ±20px 안에서 조정해도 된다**(최종 값은 `REPORT.md` 에 기록, 테스트는 실제 `SPRITE_ENEMIES` 값·하단 앵커만 검사).
- **`idleH`** = 머리 꼭대기(bbox `y0`) ~ 부츠 바닥(`bottomY`) — v3-1 표와 같이 **뺄셈** `bottomY − y0`. `k = SPRITE_H / idleH` (`SPRITE_H = 84`) 로 4종 모두 월드 키 84px 기준 정규화(보스는 기존 `o.scale = 1.8` → 151 world px).

| 시트 칸 (로컬) | 그림 | `SPRITE_ENEMIES` 슬롯 키 (게임 안에서) | bbox `x0–x1` (폭) | bbox `y0–y1` (높이) | **`bottomY`** | **`cx`** | 몸통(발) 중심 참고 | **`idleH`** | k = 84/idleH |
|---|---|---|---|---|---|---|---:|---:|---:|
| 좌상 (0,0) **`archer`** | **궁수** — 초록 두건·얼굴 가리개·활 | **`archer`** (활병 `ENEMY.archer`) | 54–472 (419) | 56–475† (420) | **470** | **263** | 237 | **414** | 0.2029 |
| 우상 (512,0) **`spear_heavy`** | **창병** — 뿔 투구·판금 갑옷·긴 창 | **`spear`** (창병 `ENEMY.spear`) | 26–492 (467) | 48–478† (431) | **475** | **259** | 208 | **427** | 0.1967 |
| 좌하 (0,512) **`boss_sorcerer`** | **흑마 도인** — 삿갓·보랏빛 지팡이·부적 | **`bamboo`** (스테이지 1 보스 「대나무 도깨비 대장」) | 31–509 (479) | 40–472 (433) | **470** | **270** | 220 | **430** | 0.1953 |
| 우하 (512,512) **`boss_knight`** | **타락 흑기사** — 뿔 투구·붉은 불꽃 검·붉은 망토 | **`dragon`** (스테이지 3 보스 「흑룡 대마왕」) | 17–495 (479) | 41–476 (436) | **472** | **256** | 220 | **431** | 0.1949 |

† `archer` y1 475 = 오른발 발끝 끝단(부츠 470) · `spear_heavy` y1 478 = 오른발 앞코(부츠 475) · `boss_knight` y1 476 = 왼발 앞코(부츠 472). `boss_sorcerer` 는 bbox y1 = 472 = 왼 부츠 끝단(오른 부츠는 460 부근, 지팡이 끝은 455 부근 — 부스러기 ≤12px 제외 후 bbox).

- **보스 이름·id·hp·band·패턴·`GOLD_BOSS`·`STAGES`·`ENEMY` 데이터는 전부 그대로** — 바뀌는 것은 스프라이트 슬롯 연결뿐이다(§7). 보스 그림이 이름과 안 어울려 보이면 데이터를 바꾸지 말고 `PROPOSALS.md` 에만 적는다.
- **`spriteSlots().enemies` 는 이번에 7개**가 된다: `soldier`·`spear`·`shield`·`iron`·`archer`·`bamboo`·`dragon` (§7·§9 `SP10`·`EN1`).
- **1차 시트의 `spear`(흑의 자객) 슬롯은 2차 `spear`(창병)로 교체**된다 — 1차 시트 파일·PRECACHE 는 그대로 두고 자객 칸은 이제 미사용(코드가 `soldier`·`shield`·`iron` 3칸만 참조해도 무방).

---

## 0. 왜 — 보스 지시 (2026-12-29 00:39 KST)

> **"점프 버튼이 왼쪽에 따로 있는 건 말도 안 되지. 점프 버튼이 아니라 조이스틱에서 위로 하면 점프처럼 되는, 이동하는 게 아니야? 그리고 캐릭터의 칼도 이건 다 버튼 눌렀을 때 동일한, 그냥 위아래로 움직이는 게 아니라 휙, 종, 찌르기 형태로 이건 다가 진행되게 바꿔 주고. 지금 너가 보여 준, 너가 보내 준 이미지에서 적군이 그냥 하얀색 졸라맨처럼 보이는데 이거 바꿀 수 있는 거지? 그리고 갑자기 철갑대장, 이건 디자인도 뭐 괜찮은데 그냥 이 이미지만 그냥 둥실둥실 떠다니는 건지, 아니면 실제로 다리가 움직이는 것처럼 팔이 움직이는 것처럼 하는 건지 모르겠다. 그리고 보스 등장 철갑대장군의 뒷배경이 엄청 구린데 이거는 클로드가 만들더라고 같은데. 이시스 통해서 다시 한번 만들어라."**

한 실장이 00:39 에 답한 5가지 약속(전부 이번 `v3-2` 에서 끝낸다):

1. **왼쪽 `점프` 버튼 제거 → 조이스틱 위로 올리면 점프!** (§2 — 버튼은 DOM 에서 완전히 빼고, 조이스틱 위 입력은 v3-1 에서 만든 `my ≤ −0.55` 래치를 그대로 쓴다)
2. **연타 3콤보 차별화 — `1타 횡(가로 휙) → 2타 종(위→아래 내려찍기) → 3타 찌르기(앞으로 돌진)`** (§3 — 궤적·이펙트·영웅 스프라이트 자세를 단계마다 다르게)
3. **하얀 졸라맨처럼 보인 적군** — 맞는 순간 **완전 불투명 흰 실루엣**으로 덮던 것을 **반투명 흰 플래시(α 0.35~0.45) + 짧은 넉백**으로 바꿔 스프라이트가 한 순간도 졸라맨처럼 안 보이게 (§4)
4. **철갑 대장군(그리고 모든 적·보스) 둥실둥실 문제** — 정지 그림이 미끄러지지 않도록 **걷기 바운스(2~5px)·좌우 기울임(±4°)·공격 예비 뒤로 젖힘 → 앞으로 런지** (§5 — 이시스 `HANDOFF-023` 철갑 대장군 4포즈가 도착하면 코드 한 줄 교체로 바로 전환되게 슬롯 유지)
5. **스테이지 2·3 보스 뒷배경** — 클로드가 만든 보라색 임시 성곽(`makeLayers` 절차 레이어)을 **완전히 버리고** 한 실장이 그려 둔 `bg-stage2-autumn.png`·`bg-stage3-citadel.png` 를 **정식 투입** (§6)

여기에 한 실장이 이미 그려 둔 **적군 2차 4종**(궁수·창병·흑마 도인·타락 흑기사)을 §7 에서 넣는다 — 지금까지 먹선 막대기로 남아 있던 **활병(`archer`)과 스테이지 1·3 보스(`bamboo`·`dragon`)** 가 스프라이트로 바뀌고, 창병(`spear`)도 임시 자객에서 진짜 창병 그림으로 교체된다.

**한 줄 목표**: v3-1 의 89개 검사(영웅 9/9·적 4종·VFX 5종·기술 3·6·9·정통 횡스크롤+점프·세로 폰 지면선 0.68·컷인 토스트 지연·골드/상점/레벨·이펙트 위계)를 하나도 잃지 않고, ① **점프 버튼 제거 + 조이스틱 위 점프** ② **3콤보 `횡→종→찌르기`** ③ **반투명 피격 플래시 + 짧은 넉백** ④ **적군·보스 생동감 모션** ⑤ **스테이지 2·3 배경 이미지 정식 투입** ⑥ **적군 2차 4종(활병·창병·보스 2종)** 을 60분 안에 구현·검증(FAIL 0)·보고까지 끝낸다.

### 반드시 지킬 여섯 줄

1. **점프 버튼은 없다** — `#btnJump` 를 HTML·CSS·JS 에서 **완전히 제거**(숨김 아님, `index.html` 에 `btnJump` 문자열 0). 점프는 **조이스틱 위로(`my ≤ −0.55` → 1회 래치, `−0.33` 안으로 내리면 재무장)** · D-pad ▲ · 키보드 `W`/`↑`/`Space` — v3-1 점프 물리(`JUMP = {v0:440,g:1500}` · peak 64.5 · 체공 0.587초 · 공중 베기·기술)는 그대로. **점프로 적 공격은 여전히 못 피한다.**
2. **연타 3콤보 = `횡 → 종 → 찌르기`** — 모든 22무기 공통, 콤보 단계(`sw.i` 0·1·2)가 무기 종류와 무관하게 **1타 가로로 납작한 넓은 수평 슬래시 · 2타 위→아래 수직 내려찍기 + 도약/착지 바운스 · 3타 각 고정 찌르기 + 전진 이동 보정(56 world px 급) + 수평 관통 라인**으로 눈에 확실히 다르게. 영웅 스프라이트도 단계별 기울기·squash/stretch·전진 오프셋을 다르게. **적중 판정·대미지·사거리·arc 는 불변**, 연타는 지금처럼 가볍게(히트스톱 0·흔들림 0·입자 4~14).
3. **적 피격은 반투명 흰 플래시(α 0.35~0.45) + 짧은 넉백** — 완전 불투명 흰 실루엣으로 덮지 않는다. 맞는 순간·공격 예고·쓰러지는 순간에도 **적 스프라이트는 그대로 보이고** 그 위에 흰빛이 0.35~0.45 로 번쩍인다(분신 `clone` 의 단색 실루엣만 예외).
4. **적군·보스가 살아 움직인다** — 이동 시 **걷기 바운스 2~5px 사인파 · 좌우 기울임 ±4°**, 공격 예고 때 **뒤로 젖힘 → 앞으로 런지**. `SPRITE_ENEMIES` 의 `frames{idle,run,attack,musou}` 4키 구조와 `drawEnemySprite` 의 `o.spritePose` 전환을 유지해 **`HANDOFF-023` 철갑 대장군 4포즈가 오면 슬롯 값만 바꾸면 4포즈로 바로 돈다.**
5. **스테이지 2·3 배경 = 실제 PNG** — `bg-stage2-autumn.png`(stage 2 `sunset`)·`bg-stage3-citadel.png`(stage 3 `night`). **절차 레이어(`makeLayers`) 임시 성곽 완전 제거**(폴백 제외). 3개 스테이지 모두 **같은 `moonBgGeom` 지오메트리**로 `bgRow 556~688` 돌길 높이 일치 + 세로 폰 `screenFracPortrait 0.68` 유지.
6. **적군 2차 4종 투입 + v3-1 회귀 0** — `SPRITE_ENEMIES` 에 `archer`(궁수)·`spear`(창병 교체)·`bamboo`(스테이지 1 보스 = 흑마 도인)·`dragon`(스테이지 3 보스 = 타락 흑기사) — **7키**. 데이터(`WEAPONS` 22·`OUTFITS` 9·`STAGES` 3·`ENEMY` 4·`DIFF` 3·보스 3) 값 불변. `tests/verify-v3-2.js` FAIL 0 → 4뷰포트 스크린샷 눈 확인 → `REPORT.md`·`PROPOSALS.md` → 브랜치 커밋(**`main` push 금지**).

---

## 1. 버전 범프 `v3-1` → `v3-2`

- `index.html`: `const APP_VER='v3-2'` (현재 423행) · HTML 배지 **4곳** `#verBadge` · `.vb.vbw` · `.vb.vbs` · `#verBadgePlay` → `v3-2`.
- `sw.js`: `const CACHE_NAME = 'sh-stickman-v3-2';` · `PRECACHE` 에 신규 3장을 **한 줄씩** 추가(사용 순서대로 배경 2 → 적 시트 1):
  ```js
  './assets/bg-stage2-autumn.png', './assets/bg-stage3-citadel.png', './assets/sprite-enemies-2.png'
  ```
  → 이미지 **15장**(배경 3 + 영웅 9 + 적 2 + VFX 1). 서비스워커 5대 규칙·항목별 프리캐시·unredirect·network-first 3초·오프라인 카드 **불변**.
- `manifest.webmanifest`: 내용 그대로(수정 금지).
- `README.md`: 버전 `v3-2` · 캐시 `sh-stickman-v3-2` · 검증 `tests/verify-v3-2.js` · 조작 표에서 **⬆ 점프 버튼 행 삭제**(조이스틱 위 = 점프 · D-pad ▲ · `W/↑/Space`) · **3콤보 횡→종→찌르기** · **반투명 피격 플래시** · **적군·보스 생동감 모션** · **스테이지 2·3 배경 이미지** · **적군 스프라이트 7종**(산적·창병·갑옷 보병·흑철 대장군·궁수·흑마 도인(1스테이지 보스)·타락 흑기사(3스테이지 보스)) · 파일 목록(신규 PNG 3장 + PRECACHE 15장) · "새 아트 투입 방법" 절 갱신(2차 시트·배경 투입 완료, `HANDOFF-023` 4포즈 슬롯 안내).
- `tests/verify-v3-1.js` → `git mv tests/verify-v3-1.js tests/verify-v3-2.js` 후 `v3-1`→`v3-2`, `sh-stickman-v3-1`→`sh-stickman-v3-2`, 기본 스크린샷 폴더 `../_qa/shots/sh-stickman-v3-2/`, `VERSION === 'v3-1'` → `'v3-2'` 치환. 원본 `verify-v3-1.js` 는 남기지 않는다.
- **기준 해시**: `tests/baseline-v3-1.json`·`tests/baseline-v3-0.json` 은 **지우지 말고 그대로 둔다**(이전 시점 증거, 참조 안 해도 됨). v3-2 완성 시점의 그림 기준(복장 9·무기 10종 드로잉·적 7·보스 3 스프라이트·타이틀·배경 반영)을 **`tests/baseline-v3-2.json`** 으로 새로 측정해 커밋하고, 테스트는 이 파일을 읽는다.

---

## 2. 조작 — 왼쪽 `점프` 버튼 제거 · 조이스틱 위로 = 점프

### 2-1. 제거 목록 (`index.html` — 현재 `e8bc01a` 기준, 남는 참조 0)

| 위치 | 지금 | v3-2 |
|---|---|---|
| `:root` (17행)·`@media (max-height:480px)` (219행) | `--jmp:64px` · `--jmp:60px` | **삭제** |
| CSS (187~189행) | `#btnJump{…}` · `#btnJump em` · `#btnJump span` | **삭제** |
| HTML (348행) | `<button class="rb" id="btnJump" aria-label="점프"><em>⬆</em><span>점프</span></button>` | **삭제** |
| `layoutPad()` (3463~3464행) | `const jb=$('btnJump'); …` 배치 블록 | **삭제** |
| `bindInput()` (3490행) | `rb('btnJump',()=>pressJump(G));` | **삭제** |

- `index.html` 안에 `btnJump` 문자열이 **0** 이어야 한다(CSS·HTML·JS·주석 전부).
- `#right`(오른손 6버튼) 그리드·`#stick`/`#dpad`/`#pad` 배치·`layoutPad()` 나머지는 그대로 — 버튼이 하나 줄어 4뷰포트 모두 여유가 생긴다(겹침 0 유지).

### 2-2. 점프 입력 정본 (v3-1 물리·래치 그대로, 호출만 `pressJump(W)` 로)

| 입력 | 동작 |
|---|---|
| **가상 조이스틱 위로** — `input.my ≤ −JUMP.upStick (−0.55)` | **점프 1회** — 넘어간 순간 `p.stickUp` 래치 → `pressJump(W)` (계속 밀고 있어도 반복 점프 0) |
| 히스테리시스 재무장 — `input.my > −JUMP.upStick×0.6 (−0.33)` | `p.stickUp=false` → 다시 위로 밀면 또 점프. **−0.55 와 −0.33 사이 왕복으로는 재점프 0** |
| D-pad ▲ (`#dU` `pointerdown`) | `pressJump(G)` 1회 (v3-1 그대로) |
| 키보드 `W` · `↑` · `Space` (`keydown`, `!repeat`) | `pressJump(G)` 1회 (v3-1 그대로 — `JUMP_KEYS` 불변) |
| `__game.pressJump()` · `__game.setDir(0,−1)` (`input.ext.y=−1`) | `my ≤ −0.55` 경로 → 점프 (v3-1 테스트 핸들 그대로) |
| **`#btnJump`** | **없음** (DOM 0) |

- `updatePlayer` 의 조이스틱 위 블록을 이렇게(호출 통일):
  ```js
  /* v3-2 §2-2: 조이스틱 위로 = 점프 — 넘어간 순간 1회 래치 + −0.33 안으로 내리면 재무장(히스테리시스) */
  if(my <= -JUMP.upStick){ if(!p.stickUp){ p.stickUp = true; pressJump(W); } }
  else if(my > -JUMP.upStick * 0.6) p.stickUp = false;
  ```
- `JUMP = { v0:440, g:1500, upStick:0.55, buf:0.12 }` **그대로** · 실제 점프 조건(`p.bufJump>0 && p.z===0 && p.vz===0 && p.state==='idle'`) 그대로 — 공중·공격·기술 중 재점프 0, 점프는 state 를 바꾸지 않는다.
- 터치 흐름: `#pad` `pointerdown`(스틱 중심) → 위로 `pointermove` → `stickSet` 이 `input.stick.y = uy*mag` (위 = 음수) → `recomputeInput` → `input.my ≤ −0.55` → 점프. 손을 떼면 `input.stick.y=0` → 재무장. 조이스틱 노브는 위로 따라 올라간다(기존 그대로).
- **도움말(`#mdHelp`)·README 문구 갱신**: 두 번째 줄을 **"조이스틱을 위로 밀면 점프! (십자 D-pad ▲ · 키보드 `W`/`↑`/`Space`) 공중에서도 베기·기술을 쓸 수 있어요."** 로 바꾼다 — '⬆ 점프 버튼' 문구 삭제. (`점프` 단어 유지 — `SC5` 의 `#mdHelp` 점프 문구 검사.)

---

## 3. 연타 3콤보 모션 차별화 — `횡 → 종 → 찌르기`

보스 지시: **"캐릭터의 칼도 … 그냥 위아래로 움직이는 게 아니라 휙, 종, 찌르기 형태로 이건 다가 진행되게 바꿔 주고."** 지금은 `startSwing(W,idx)` 가 `swingAngles(h,ang,idx)` 로 무기 각을 위↔아래로만 돌리고 있어 3타가 다 비슷해 보인다. v3-2 는 **콤보 단계 `sw.i`(0·1·2)가 모든 22무기에서 각각 다른 모션**을 갖게 한다.

### 3-1. 단계별 정본 (모든 22무기 공통 — 무기별 차이는 색·무기 그림·이름·기존 `comboFx` 모양으로 남긴다)

```js
/* v3-2 §3-1 연타 3콤보 모션 정본 — 단계(sw.i)가 모션을 정한다. 무기 데이터 h.kind·h.reach·h.arc·h.kb·h.dmgMul·h.name·h.vfx.shape 는 불변.
   idx 0 횡(휙) : 수평을 가로지르는 짧은 무기 스윕 + 가로로 납작한 넓은 타원 호(세로 비 ya ≈ 0.38)
   idx 1 종     : 머리 위 → 앞 땅 수직 내려찍기(약 137°) + 도약/착지 바운스(hop) + 착지 먼지
   idx 2 찌르기 : 무기 각 고정 + 전진 이동 보정(lunge) + 수평 관통 라인 2겹 + 흰 심 1겹 */
const COMBO_MOTION = {
  hop: 12,           // 2타 도약/착지 바운스 최고 높이 (world px, 6~16 허용)
  lunge: 56,         // 3타 전진 이동 보정 (world px, 48~90 허용 — h.lunge 가 있으면 그 값, 하한 48)
  horiz: { a0: 0.70, a1: -0.60, ya: 0.38, r: 0.82, span: 2.0, wd: 16 },   // 1타: swingAngles = [ang+a0, ang+a1], fxArc r = reach*r, a0 = ang−span, a1 = ang+span, 세로 스쿼시 ya
  vert:  { a0: -1.45, a1: 0.95, r: 0.80, wd: 18 },                       // 2타: swingAngles = [ang+a0, ang+a1], fxArc r = reach*r, a0 = ang+a0, a1 = ang+a1
  thrust:{ len1: 1.12, len2: 1.02, len3: 0.95, wd1: 6, wd2: 3, wd3: 2 }  // 3타: fxLine 3겹(길이 reach×len, 앞으로 곧게)
};
```

| 단계 (`sw.i`) | 무기 궤적 `swingAngles(h, ang, idx)` | 슬래시 이펙트 (모두 `h.vfx.color`/무기 색, `openBudget(W,'combo')` 안) | 영웅 스프라이트(또는 그림) 몸동작 |
|---|---|---|---|
| **1타 `idx 0` 횡베기(휙)** | **`[ang + 0.70, ang − 0.60]`** — 앞쪽 수평선을 아래→위로 가로지르는 짧은 스윕(각 폭 1.3 rad 이하) | **가로로 납작하고 넓은 타원 호** — `fxArc(W,w,{x:cx,y:cy,r:reach×0.82, a0:ang−2.0, a1:ang+2.0, wd:16, life:0.26, ya:0.38, tag:'combo1:horiz'})` — 몸 앞뒤로 **가로로 크게 휙** (기존 `fxArc` 에 세로 스쿼시 옵션 `ya` 를 추가: `drawFx` 의 `'arc'`/`'sumi-arc'` 그리기에서 `ctx.translate(f.x,f.y); ctx.scale(1,f.ya||1); drawBrushArc(ctx,0,0,…)` 후 복원 — `f.ya` 없으면 기존과 동일) | `rotate` −0.10→+0.12 rad(몸을 비틀며) · `scaleX 1.05` · 전진 `fwd 2→5px` |
| **2타 `idx 1` 종베기** | **`[ang − 1.45, ang + 0.95]`** — 머리 위(뒤)에서 앞 땅까지 **수직 137° 내려찍기** | **세로로 긴 수직 호** — `fxArc(W,w,{x:cx,y:cy,r:reach×0.80, a0:ang−1.45, a1:ang+0.95, wd:18, life:0.28, tag:'combo2:vert'})` + **착지 먼지 2~4개**(`burst(W,'dust',…)`, 연타 파티클 예산 4~14 안) + (선택) 지면 균열 1줄 | **도약/착지 바운스** `p.hop` 0→12→0 (진행 0~0.35 상승·0.35~0.55 착지) · 위로 젖혔다가 `rotate −0.14→+0.20 rad` · 착지 순간 squash `scaleY 0.95·scaleX 1.06` |
| **3타 `idx 2` 찌르기** | **`[ang, ang]`** — 각 고정(곧게 뻗는 찌르기) | **수평 관통 라인 3겹** — `fxLine(W,w,{x:cx,y:cy,ang,len:reach×1.12,wd:6,life:0.22,tag:'combo3:thrust'})` · `fxLine(…, len:reach×1.02, wd:3, life:0.20, tag:'combo3:thrust'})` · 흰 심 `fxLine(…, '#FFFFFF', len:reach×0.95, wd:2, life:0.18, tag:'combo3:core'})` — 앞으로 빠르게 꿰뚫는 창/검격 | **전진 이동 보정**: `lunge` 56 world px(swing 진행 0~50% 구간에 전진, 기존 `h.lunge` 가 있으면 그 값·하한 48, 벽 `clamp(p.x,14,W.w-14)`·적 분리 push 그대로) · 스프라이트 전방 스트레치 `scaleX 1.14·scaleY 0.94` · 앞으로 기울임 `rotate +0.18 rad` · `fwd 6→10px` |

- **`swingAngles(h, ang, idx)` 는 단계가 모션을 정하도록 교체** — `h.kind`(spin/thrust/palm/kick/slam)에 따른 기존 분기는 쓰지 않는다(3타가 `spin` 인 쌍절곤·묠니르·소림권 등도 3타는 **찌르기 모션 + 전진 보정**; 이름·수치는 데이터 그대로). 모든 22무기 예외 0.
- **`comboFx` 의 기존 무기별 이펙트·태그(`arc:…`·`thrust:…` 등)는 그대로 그리고**, 그 위에 단계별 공통 모션 이펙트(`combo1:horiz`·`combo2:vert`·`combo3:thrust`·`combo3:core`)를 **더한다**(덮어쓰기 아님 — 무기 색·모양 정체성 유지). `fxLog` 태그가 남도록 `fxArc`/`fxLine` 로 만든다.
- **영웅 스프라이트 단계별 변형** — `drawPlayer` → `drawFigure` 에 `atkStep: (p.state==='atk'&&p.sw)?p.sw.i:-1`, `atkT: (p.state==='atk'&&p.sw)?p.sw.t/p.sw.dur:0` 를 넘기고, `drawHeroSprite` 의 `pose==='attack'` 분기에서 `o.atkStep` 별로 `rotate / scaleX / scaleY(stretch·squash) / fwd` 를 적용(위 표). `drawFigure` 는 `ctx.scale(f*s,s)` 뒤 `translate(fwd,bob)`·`rotate(tilt)`·`scale(sx,sy)` 순서로 스프라이트에만 적용(그림자·판정 영향 0). **스틱맨 폴백(적·더미 등)은 이 변형을 쓰지 않는다.**
- **2타 도약 `p.hop`** — `makePlayer` 에 `hop:0` 추가, `updatePlayer` 의 `atk` 분기에서 `sw.i===1` 일 때 `sw.t/sw.dur` 로 0→12→0(`hop = COMBO_MOTION.hop * sin(π*clamp(t/0.55,0,1))` 권장), 그 외 0. `drawPlayer` 는 `drawFigure` 의 `z` 에 **`(p.z||0) + (p.hop||0)`** 을 넘긴다 — 그림자 축소·발밑은 지면 기준(점프 `p.z` 물리와 별개, 피격·적중 판정에 안 씀).
- **3타 전진 이동** — `updatePlayer` `atk` 분기: `sw.i===2` 이면 기존 `if(h.lunge&&sw.t<sw.dur*0.5)…` 를 **`const LG = sw.i===2 ? Math.max(48, h.lunge||COMBO_MOTION.lunge) : 0; if(LG&&sw.t<sw.dur*0.5){ p.x+=Math.cos(sw.ang)*LG*dt/(sw.dur*0.5); p.y+=Math.sin(sw.ang)*LG*dt/(sw.dur*0.5); }`** 로 일반화. **적중 판정·대미지·사거리(`sh=shape('sector',p.x,p.y,{ang:sw.ang,r:h.reach,arc:h.arc})`)·적중 시점(`sw.dur*0.35`)·`h.kb`·`h.dmgMul` 불변** — 바뀌는 건 보이는 궤적·이펙트·몸동작·전진뿐.
- **연타 위계 유지**: 연타 히트스톱 0·흔들림 0·파티클 4~14(`FX1` 그대로). 스킬·무쌍·대시 모션·VFX 불변.
- 검증 편의: `__game.COMBO_MOTION`·`__game.swingAngles` 노출. `actLog(W,'combo',h.name, idx+1)` 로 콤보 단계(`slot` 1·2·3)를 남겨도 좋다.

---

## 4. 적군·보스 흰색 피격 플래시 개선 — 반투명(α 0.35~0.45) + 짧은 넉백

**현상**(보스: *"적군이 그냥 하얀색 졸라맨처럼 보이는데"*): 지금 `drawEnt` 는 `white = e.flash>0 || ko || tellBlink` 를 `drawFigure` 에 넘겨, 맞는 순간(0.07초)·쓰러지는 순간(0.12초)·공격 예고 깜빡임 동안 **적 스프라이트를 통째로 숨기고 완전 불투명 흰 졸라맨 실루엣**을 그린다(`drawEnemySprite` 도 `o.white` 면 false). 그래서 피격 순간마다 적이 하얀 졸라맨으로 바뀐다.

**정본 동작**:

```js
/* v3-2 §4 피격 플래시 정본 — 완전 불투명 흰 실루엣 덮어쓰기 금지. 스프라이트는 그대로 그리고 그 위에 흰빛만 α 0.35~0.45 로. */
const HIT_FLASH = { dur: 0.09, alpha: 0.40 };   // alpha 0.35~0.45 · dur 0.07~0.10 허용
```

1. **적 스프라이트를 숨기지 않는다** — `drawEnt` 는 피격·쓰러짐·공격 예고 때도 `white` 를 넘기지 않는다. `drawFigure` 의 `o.enemy && !o.white && !o.color` 경로가 그대로 `drawEnemySprite` 로 스프라이트를 그린다. (분신 `o.color:'#2A2340'`·`o.clone` 만 기존 단색 실루엣 유지.)
2. **반투명 흰 플래시 오버레이** — 적 스프라이트를 정상 색으로 그린 **뒤**, 같은 프레임의 **흰색 틴트 사본**을 `globalAlpha = flashA` 로 위에 겹친다.
   - 틴트 사본: 오프스크린 캔버스 캐시(키 = `src+sx+sy`, 512×512). 시트의 그 칸을 그린 뒤 `globalCompositeOperation='source-atop'` + `fillStyle='#fff'` + `fillRect` → 스프라이트 불투명 픽셀만 흰색. **프레임당 1번만 만들어 캐시**(매 프레임 생성 금지).
   - `flashA`: `e.flash>0` → `HIT_FLASH.alpha * clamp(e.flash/HIT_FLASH.dur,0,1)` (선형 감쇠) / `tellBlink`(`e.tele && ((e.tele.t*14)|0)%2===0`) → `HIT_FLASH.alpha` (깜빡임 신호 유지) / `ko` → `HIT_FLASH.alpha` / 그 외 0.
   - 스틱맨 폴백 적·더미(`drawDummy`)도 같은 원칙: 정상 색 그림 위에 흰 실루엣을 `globalAlpha≈0.40` 으로 덮는다(불투명 흰 덮개 금지 — 더미는 선택).
3. **짧은 넉백** — 기존 `hitEnemy` 의 `e.kvx/e.kvy` 넉백(연타 `kb` 70 → 감쇠 exp(−9t) 로 약 50 world px, 무거운 공격 200)을 **그대로 유지**하고, 피격 순간 0.1초 안에 공격자 반대 방향으로 **4px 이상 밀림**을 확인한다. (없애거나 키우지 말 것 — `kb===0`·더미·보스 60 은 예외 규칙 그대로.)
4. `hitEnemy`·`markExplode` 의 `e.flash = 0.07` → **`e.flash = HIT_FLASH.dur`**(0.09). `e.flash>0` 이면 `e.flash -= dt` 감쇠는 기존 그대로.
5. `drawEnemySprite` 의 `if(o.white||o.color||o.clone) return false;` 가드는 그대로 둔다(유령·잔상·분신용) — **`drawEnt` 가 적을 `white:true` 로 그리는 호출은 0건**이 되게 한다. `drawFigure` 의 `white` 파라미터·기존 스틱맨 흰 실루엣 렌더 자체는 다른 용도로 남겨도 된다.
6. 검증 편의: `__game.HIT_FLASH` 노출. 성능: 틴트 캐시로 추가 드로잉은 1회 `drawImage` — `bench(600)` `updateMs ≤ 5` 유지.

---

## 5. 적군·보스 생동감 모션 — 걷기 바운스 · 기울임 · 예비→런지 (4포즈 슬롯 유지)

**현상**(보스: *"그냥 이 이미지만 그냥 둥실둥실 떠다니는 건지, 아니면 실제로 다리가 움직이는 것처럼 팔이 움직이는 것처럼 하는 건지 모르겠다"*): 지금 단일 포즈 적 스프라이트는 `drawEnemySprite` 의 `bob = moving ? -|sin(walk)|*1.5 : 0`(최대 1.5px)뿐 — 거의 정지 그림이 미끄러진다. 이시스 `ai-bridge` `HANDOFF-023` 으로 **철갑 대장군 4포즈(대기·걷기·도끼 내려찍기·포효)** 가 별도 발주돼 진행 중이다(도착하면 한 실장이 슬롯을 교체).

**정본 동작**:

```js
/* v3-2 §5 적군·보스 생동감 모션 정본 — 단일 포즈 스프라이트도 살아 움직이게.
   bob·fwd = world px, tilt·windup·lungeDeg = rad. 순수 함수 enemyMotion(e) → {bob, tilt, fwd}. */
const ENEMY_MOTION = { bobAmp: 3.5, tiltDeg: 4, windupDeg: 8, windupBack: 6, lungeFwd: 10, lungeDeg: 10, lungeT: 0.16 };
```

| 상태 | 세로 바운스 `bob` | 기울임 `tilt` | 앞뒤 `fwd` (보는 방향 +) |
|---|---|---|---|
| **이동 중** (`ai==='chase'`·`'rest'`·보스 `chase`/`dash` 에서 실제 전진할 때) | `−abs(sin(e.walk)) × 3.5` → **0~−3.5px (왕복 2~5px ✓)** | `sin(e.walk×0.55) × 4°` → **±4°** | 0 |
| **공격 예고** (`e.ai==='tell'`, `e.tele` 있음) — k = `e.tele.t/e.tele.max` | 0 | **뒤로 젖힘** `−8°×k` | **뒤로** `−6px×k` |
| **공격 실행 직후** (`e.lungeT>0`, `enemyStrike`·`bossExec` 에서 `e.lungeT = 0.16` 설정 → `updateEnts` 에서 감쇠) | 0 | **앞으로** `+10°×(e.lungeT/0.16)` (보스 돌진 dash 는 `+14°`) | **앞으로** `+10px×(e.lungeT/0.16)` |
| 대기(그 외) | `sin(e.breath/…)` 미세 호흡 ±0.6px (선택) | 0 | 0 |

- **`enemyMotion(e)` 순수 함수**를 만들어 `drawEnt` 가 `drawFigure(…, motion:enemyMotion(e), spritePose:…)` 로 넘긴다. `drawFigure` 는 **그림자(지면) 를 그린 뒤** `ctx.scale(f*s,s)` 다음에 `ctx.translate(m.fwd, m.bob)` → `ctx.rotate(m.tilt)` (또는 skew) → 스프라이트/그림 그리기. 그림자는 지면에 그대로(바운스는 몸만 올라감). 보스 `scale 1.8` 도 월드 기준 px 그대로 적용.
- **`spritePose` 전달(4포즈 슬롯 대비)** — `drawEnt` → `drawFigure` 에 `spritePose: (e.ai==='tell'&&e.tele)?'attack' : (moving?'run':'idle')` 를 넘긴다. `drawEnemySprite` 는 이미 `o.spritePose && fr[o.spritePose] ? o.spritePose : …` 로 읽는다 — 단일 포즈 시트는 4키가 같은 칸이라 화면 변화 0, **`HANDOFF-023` 4포즈 시트가 오면 `iron` 슬롯의 `frames` 4키만 바꾸면 바로 걷기·공격 포즈가 돈다(코드 추가 0).**
- `updateEnts` 의 `if(e.flash>0) e.flash-=dt;` 옆에 `if(e.lungeT>0) e.lungeT=Math.max(0,e.lungeT-dt);` 추가. `enemyStrike(W,e)` 끝과 `bossExec` 의 공격 발동(charge·slam·spin·breath·spears·meteor·summon·guard)에서 `e.lungeT = ENEMY_MOTION.lungeT` 설정(보스 dash 는 `dash.t` 동안 tilt +14° 고정). `newEnt` 에 `lungeT:0`.
- **모델링·동작 데이터 불변**: `ENEMY`·`STAGES` hp·spd·range·패턴·피해량·텔레그래프 시간(`setTele`)·판정 shape **그대로** — 모션은 보이는 변형만(판정·AI 무관).
- 성능: `enemyMotion(e)` 는 sin 몇 번 — `bench(600)` `updateMs ≤ 5` 유지.
- 검증 편의: `__game.ENEMY_MOTION`·`__game.enemyMotion` 노출.

---

## 6. 스테이지 2·3 배경 정식 투입 — `bg-stage2-autumn.png` · `bg-stage3-citadel.png`

**현상**(보스: *"보스 등장 철갑대장군의 뒷배경이 엄청 구린데"*): 지금 스테이지 1(`theme:'moon'`)만 `bg-moonlight.png` 이미지이고, **스테이지 2(`sunset`)·3(`night`)은 `makeLayers(theme)` 로 매번 그리는 절차 패럴랙스 4레이어(보라색 임시 성곽)** 다. v3-2 는 이 절차 배경을 **완전히 버리고** 한 실장이 그린 정식 배경 이미지로 바꾼다.

### 6-1. 테마 ↔ 배경 이미지 (3장 모두 1280×720 · 돌길 556/606/688 동일)

| 스테이지 (`theme`) | 배경 파일 | 비고 |
|---|---|---|
| 1 달빛 매화 폭포 (`moon`) | `./assets/bg-moonlight.png` (기존 그대로) | v3-1 그대로 |
| 2 노을 황야 요새 (`sunset`) | **`./assets/bg-stage2-autumn.png`** | **절차 성곽 완전 교체** |
| 3 흑야 하늘 성채 (`night`) | **`./assets/bg-stage3-citadel.png`** | **절차 성곽 완전 교체** |

### 6-2. 정본 변경 (`index.html` — 현재 `e8bc01a` 기준)

- **`BGIMG` 단일 → 테마별 이미지**:
  ```js
  /* v3-2 §6: 스테이지별 배경 PNG 3장 — 셋 다 1280×720 · 돌길 556/606/688 동일 → moonBgGeom 공용 */
  const BG_SRC = { moon:'./assets/bg-moonlight.png', sunset:'./assets/bg-stage2-autumn.png', night:'./assets/bg-stage3-citadel.png' };
  const BGIMG = { moon:{img:null,ok:false,failed:false}, sunset:{img:null,ok:false,failed:false}, night:{img:null,ok:false,failed:false} };
  function loadBgImage(){ for(const th in BG_SRC){ const E=BGIMG[th]; try{ const im=new Image(); E.img=im;
    im.onload=()=>{ E.ok=true; try{UI.buildStages(); UI.renderStages();}catch(e){} }; im.onerror=()=>{ E.failed=true; };
    im.src=BG_SRC[th]; }catch(e){ E.failed=true; } } }
  ```
  (`BGIMG.ok`·`BGIMG.img` 를 참조하던 곳은 `BGIMG[theme].ok`·`BGIMG[theme].img` 로 바꾼다 — 호환 getter 필요 없음.)
- **`moonBgGeom(cw,ch)` 그대로 공용**(이름 유지 — `BG_MOON` 1280×720/556/606/688 · `groundScreenY` · `screenFracPortrait 0.68` 불변). 3장 모두 같은 돌길 행이라 좌표계가 그대로다.
- **`drawBackdrop(ctx,W,cw,ch,cx,z)`** — theme 와 무관하게 배경 이미지 경로로 통일:
  - `const B=BGIMG[th]; if(B&&B.ok){ const im=B.img, M=moonBgGeom(cw,ch); let ox=-(M.iw-cw)/2-(cx-W.w/2)*0.3*z; ox=clamp(ox,cw-M.iw,0); ctx.drawImage(im,ox,M.oy,M.iw,M.ih); }` — **세 테마 모두 이 이미지 드로잉**. (v3-1 의 moon 블록의 달빛 광선·아래 물안개 띠는 moon 만 그대로 두거나 세 테마 공통의 아주 옅은 분위기 레이어로 대체해도 좋다. **단, 이미지 위에 기존 `makeLayers` 절차 레이어·`ctx.fillStyle='rgba(40,16,40,0.14)'` 베일·아래 22% 바닥 띠 그라디언트를 stage 2·3 에 덮지 않는다** — 이미지가 배경·돌길을 다 포함한다. 덮으면 색이 탁해지고 돌길과 지면선이 안 맞아 보인다.)
  - **절차 레이어 제거**: `drawBackdrop` 의 `const L=makeLayers(th); …` 블록·`startStage` 의 `if(st.theme!=='moon') makeLayers(st.theme)` 삭제. `makeLayers` 함수·`LAYER_CACHE` 는 이미지 로드 실패 시 폴백으로만 남겨도 되고(에셋 실패 시 방어), **실제 정상 경로에서 stage 2·3 은 절차 레이어를 한 픽셀도 그리지 않는다.**
  - 기존 `updateAmbient`/`drawAmbient` 의 테마별 입자(단풍·불티·반딧불)는 그대로 둔다(이미지 위에 떠다니는 분위기 — 좋다).
- **`getGround()`** — 지금 `const moon=G.stageDef.theme==='moon'` 일 때만 `bgRow`·`bgRowTop`·`bgRowBottom` 을 계산하고 아니면 `floorTop` → **모든 테마에서 `bgRow/bgRowTop/bgRowBottom` 계산**(같은 `moonBgGeom(cw,ch)` 사용). `floorTop` 필드는 기존대로 유지(호환). `theme`·`portrait`·`screenFrac` 그대로.
- **스테이지 선택 카드 `UI.buildStages()`** — 지금 `st.theme==='moon'` 만 `BGIMG.img` 로 360×203 을 그리고 2·3 은 절차 레이어 → **세 카드 모두 `BGIMG[st.theme].img` 로 그린다**(로드 전/실패 시에만 기존 폴백 그림). 카드 위 영웅·보스 `drawFigure` 는 그대로(보스는 §7 로 스프라이트가 된다).
- **파일 상단 주석의 "2·3 = 절차 패럴랙스 4레이어" 문구 갱신.**
- **유지(검증 기준)**: 4뷰포트 × 3스테이지 — `screenY = 0.845×ch`(390×844 세로만 `0.68×ch`) · `bgRow ∈ [594,618]` · `bgRowTop ≥ 556` · `bgRowBottom ≤ 688` · `floorTop ≤ bandTop` · `bandBottom ≤ ch` · 발밑 그림자 행 = `screenY ± 4px`. 세 스테이지 모두 **같은 돌길 556~688** 위에 캐릭터가 선다.

---

## 7. 적군 2차 4종 스프라이트 투입 (`SPRITE_ENEMIES` 7키)

### 7-1. 매핑 — 시트 칸 ↔ `SPRITE_ENEMIES` 슬롯 ↔ 게임 안에서

| 시트 칸 (로컬) | 그림 | `SPRITE_ENEMIES` 키 | 게임 안에서 |
|---|---|---|---|
| 좌상 (0,0) `archer` | **궁수** — 초록 두건·활 | **`archer`** (신규) | **활병** `ENEMY.archer` — 스틱맨 폴백 교체 (스테이지 2·3 웨이브) |
| 우상 (512,0) `spear_heavy` | **창병** — 뿔 투구·판금·긴 창 | **`spear`** (교체) | **창병** `ENEMY.spear` — 1차 시트 `spear`(흑의 자객 임시 대체)를 **진짜 창병** 그림으로 교체 (스테이지 1~3) |
| 좌하 (0,512) `boss_sorcerer` | **흑마 도인** — 삿갓·보랏빛 지팡이 | **`bamboo`** (신규 슬롯) | **스테이지 1 보스** `boss.id='bamboo'` 「대나무 도깨비 대장」 — 스틱맨 폴백 교체 |
| 우하 (512,512) `boss_knight` | **타락 흑기사** — 뿔 투구·붉은 불꽃 검·붉은 망토 | **`dragon`** (신규 슬롯) | **스테이지 3 보스** `boss.id='dragon'` 「흑룡 대마왕」 — 스틱맨 폴백 교체 |

- `iron`(스테이지 2 보스 「철갑 대장군」·`sprite-enemies-1.png` 흑철 대장군) · `soldier` · `shield` 는 **그대로**. → **스테이지 보스 3/3 전부 스프라이트**(1=흑마 도인·2=흑철 대장군·3=타락 흑기사)로 다양화.
- **보스 이름·id·hp·band·패턴·`GOLD_BOSS`·`STAGES`·`ENEMY` 데이터 불변** — 바뀌는 것은 슬롯 연결뿐. 스테이지 카드의 보스 그림도 자동으로 스프라이트가 된다(`UI.buildStages` 의 `drawFigure(… boss:st.boss.id …)`).
- 1차 시트의 흑의 자객 칸은 이제 참조되지 않는다(파일·PRECACHE 불변) — `sprite-enemies-1.png` 는 `soldier`·`shield`·`iron` 이 쓴다.
- `spriteSlots().enemies` = **`['soldier','spear','shield','iron','archer','bamboo','dragon']` 7개**. `drawEnemySprite` 는 `key = o.boss||o.etype` 로 자동으로 찾는다 — **추가 코드 없이 표만 채우면 된다**(`loadSprites()` 가 자동 로드, 같은 시트 4키는 `SLOT_IMG` 로 1요청).

### 7-2. `SPRITE_ENEMIES` 정본 스니펫 (기존 `soldier`·`shield`·`iron` 줄은 그대로, `spear` 줄 교체 + `archer`·`bamboo`·`dragon` 추가)

```js
const SPRITE_ENEMIES = {
  soldier:{ src:'./assets/sprite-enemies-1.png', idleH:404, frames:{ …v3-1 그대로… } },   // 산적 도적 (졸병)
  spear:{ src:'./assets/sprite-enemies-2.png', idleH:427, frames:{          // 창병 (뿔 투구·판금·창) — 우상 (512,0) ※1차 흑의 자객 슬롯 교체
    idle:{sx:512,sy:0,bottomY:475,cx:259}, run:{sx:512,sy:0,bottomY:475,cx:259},
    attack:{sx:512,sy:0,bottomY:475,cx:259}, musou:{sx:512,sy:0,bottomY:475,cx:259} } },
  shield:{ src:'./assets/sprite-enemies-1.png', idleH:409, frames:{ …v3-1 그대로… } },   // 갑옷 보병 (방패병)
  iron:{ src:'./assets/sprite-enemies-1.png', idleH:435, frames:{ …v3-1 그대로… } },     // 흑철 대장군 (2스테이지 보스 — HANDOFF-023 4포즈 도착 시 한 실장이 교체)
  archer:{ src:'./assets/sprite-enemies-2.png', idleH:414, frames:{         // 궁수 (초록 두건·활) — 좌상 (0,0)
    idle:{sx:0,sy:0,bottomY:470,cx:263}, run:{sx:0,sy:0,bottomY:470,cx:263},
    attack:{sx:0,sy:0,bottomY:470,cx:263}, musou:{sx:0,sy:0,bottomY:470,cx:263} } },
  bamboo:{ src:'./assets/sprite-enemies-2.png', idleH:430, frames:{         // 스테이지 1 보스 '대나무 도깨비 대장' — 흑마 도인 · 좌하 (0,512)
    idle:{sx:0,sy:512,bottomY:470,cx:270}, run:{sx:0,sy:512,bottomY:470,cx:270},
    attack:{sx:0,sy:512,bottomY:470,cx:270}, musou:{sx:0,sy:512,bottomY:470,cx:270} } },
  dragon:{ src:'./assets/sprite-enemies-2.png', idleH:431, frames:{         // 스테이지 3 보스 '흑룡 대마왕' — 타락 흑기사 · 우하 (512,512)
    idle:{sx:512,sy:512,bottomY:472,cx:256}, run:{sx:512,sy:512,bottomY:472,cx:256},
    attack:{sx:512,sy:512,bottomY:472,cx:256}, musou:{sx:512,sy:512,bottomY:472,cx:256} } }
};
```

- `frames` 4키(`idle`·`run`·`attack`·`musou`)는 **모두 같은 칸**(시트 칸당 적 1종) — 비우지 말 것. `drawEnemySprite` 의 `k = SPRITE_H/(S.idleH||sh)` — 보스 `o.scale 1.8` 그대로(84×1.8 = 151 world px).
- `cx` 는 위 표 값(bbox 중심). 화면 검수에서 몸통이 그림자 위에 어색하면 **몸통(발) 중심 참고값 쪽으로 ±20px 조정 허용**(§준비된 자산 실측표 각주) — 조정 시 `REPORT.md` 에 최종 표를 남긴다.
- 보스 HP 바·tele 예고·피해량·흰색 점멸(→§4 반투명 플래시) 등 나머지 보스 동작은 v3-1 그대로.
- §5 의 `enemyMotion`·`spritePose` 는 이 4종(과 기존 3종·clone)에도 자동 적용된다.

---

## 8. 기존 기준 유지 (회귀 0)

- **데이터 불변**: `WEAPONS` 22종(66기술·22무쌍·22보법·색·스탯·콤보 이름/kind/reach/arc/kb/dmgMul) · `OUTFITS` 9종 · `STAGES` 3(보스 id·이름·hp·band·패턴 포함) · `ENEMY` 4 · `DIFF` 3 · `GOLD_*`·`SHOP_PRICE`·`LEVEL_COST` · `SAVE_KEY` · `window.__game` 기존 이름. `verify-v3-2.js` 의 S2·S5·O1·G4 정본 표 **그대로 PASS**.
- **화면 흐름·조작**: 타이틀→무기→스테이지→플레이→결과, 일시정지, 설정(난이도·조이스틱↔D-pad·소리), 설치 안내, 복장 패널, 무기 카드·상세·데모, 조이스틱/D-pad/키보드, 멀티터치, 쉬움 자동 보조, 별·해금·저장(`v:3`).
- **v3-1 기능 그대로**: 영웅 9/9 스프라이트·적 1차 4종·VFX 5종(먹선 검기 source-over 등)·정통 횡스크롤 단일 지면(`GROUND.half=0`·`y===GROUND_Y`)·점프 물리(`JUMP`·peak 64.5·체공 0.587초·공중 베기/기술·그림자 지면)·세로 폰 지면선 `0.68`·무쌍 컷인 중 `#smallBanner` 지연·골드/상점/레벨/기술 해금·이펙트 위계·천마 기본·슬롯 구조(`addSpriteSlot`·`removeSpriteSlot`·`spriteSlots`)·bench.
- **테스트 중 기대값이 바뀌는 것**(v3-2 테스트에서 갱신, 근거는 이 문서):
  - `V0`·`S3`·`L5` 등 버전 문자열 → `v3-2` · `CACHE_NAME 'sh-stickman-v3-2'` · PRECACHE 이미지 **15장** · `index.html` 에 `btnJump` 0 · `tests/baseline-v3-2.json` 존재(`baseline-v3-1.json`·`v3-0.json` 보존).
  - `SP0`(에셋): v3-1 11장 + **신규 3장 = 14장** 바이트·SHA-256(§준비된 자산 표) + `bg-stage2/3` 1280×720 RGB + `sprite-enemies-2` 1024×1024 RGBA · `alpha==0` RGB≠0 0 · **테두리 alpha>10 개수 표**(archer 0·spear_heavy 0·boss_sorcerer 4·boss_knight 2) · 닫힌 주머니 2·0·2·1. `index.html` 참조: 배경 3 + 영웅 9 + `sprite-enemies-1.png`·`sprite-enemies-2.png` + VFX 1, PRECACHE 15건. ref 3장 참조 0 유지.
  - `SP10`(슬롯): `outfits` 9 · **`enemies` 7**(`soldier`·`spear`·`shield`·`iron`·`archer`·`bamboo`·`dragon`) · `vfx` 5. `addSpriteSlot`/`removeSpriteSlot` 동작·추가 요청 0 그대로.
  - `EN1`(적군): **7키** 전부 `frames` 4키 같은 칸 · `drawEnemySprite` 7종 `true` · `white`/`color`/`clone` `false` · **`archer`·`bamboo`·`dragon` 이 폴백 false → 이제 스프라이트 true** · 발밑 앵커 ±4px.
  - `GR0`·`GR1`·`UI1`(지면·배경): `getGround()` 가 **3스테이지 전부** `bgRow ∈ [594,618]`·`bgRowTop ≥ 556`·`bgRowBottom ≤ 688` · 390×844 만 `0.68×ch`, 가로 3뷰포트 `0.845×ch` · 발밑 그림자 행 = `screenY ± 4px`(4뷰포트 × 3스테이지) · `UI1` 에서 `#btnJump` 비교 삭제(`#right`·`#stick`/`#dpad` 위끝만).
  - `SC3`·`SC5`·`I4`·`I5`(입력): **`#btnJump` pointerdown 점프 검사 삭제 → 실제 조이스틱 위로 드래그(pointer 이벤트) 점프 + 히스테리시스 검사로 대체**. 키보드 `W`/`↑`/`Space`·`O` 무쌍·`S`/`↓` 무시·D-pad ↑ 점프·`#mdHelp` 점프 문구는 그대로.
  - `L4`·`L7`·`L8b`(버튼): 플레이 버튼 **7개 → 6개**(`#btnAtk`·`#btnSkill1~3`·`#btnDash`·`#btnMusou`) + `#btnPause` — `#btnJump` 제거, 4뷰포트 겹침 0·크기 ≥56(가로 ≥52)·뷰포트 안·무스크롤.
  - `SP5`·`SP6`·`DF1`(복장 렌더 해시): 3콤보 모션 변경으로 **공격 포즈 해시가 달라짐** → `tests/baseline-v3-2.json` 새로 측정(9종 서로 다름·4포즈 서로 다름·비어 있지 않음 등 조건은 그대로).
  - `FX1`(이펙트 위계): 연타 파티클 4~14·히트스톱 0·흔들림 0 유지(§3 의 새 모션 이펙트 추가 후에도) · 기술·무쌍 수치 v3-0 이상 그대로.
  - `SC6`(점프 그리기): `p.hop` 은 `atk` 중에만 — idle 점프(SC6) 에서 `drawFigure z = p.z` 그대로이므로 v3-1 수치 그대로 PASS 해야 한다.
  - `EC1~3`·`W1~W8`·`SH1~3`·`SK1~2`·`UI2`·`VFX1`·`OFF1`: v3-1 기대값 그대로(단 `OFF1` 은 PRECACHE 15장 + offline stage 2·3 배경·`sprite-enemies-2.png` 캐시 200).
- **오프라인 PWA**: 5대 규칙 · `PRECACHE` 15장 · 오프라인 진입·**스테이지 2·3 플레이** 시 `bg-stage2-autumn.png`·`bg-stage3-citadel.png`·`sprite-enemies-2.png`·`sprite-enemies-1.png`·영웅 9·VFX 전부 캐시 200 · `console.error` 0.
- **품질**: `console.error` 0 · `pageerror` 0 · 외부 요청 0 · `http(s)://` 0(주석 포함) · 4뷰포트 무스크롤 · `bench(600)` `updateMs ≤ 5` · `imgs` 로드 = 배경 3 + 영웅 9 + 적 2 + VFX 1 = **15 PNG**(ref 3장 요청 0) · 유혈/사망/공포 문구 0.

---

## 9. `tests/verify-v3-2.js` — 신규·갱신 검사 (권장 id, 같은 내용이면 이름은 달라도 됨)

- **`V0`** 버전·문서: `APP_VER='v3-2'`·배지 4곳 `v3-2`·`CACHE_NAME='sh-stickman-v3-2'`·PRECACHE 이미지 **15장**·`manifest` 불변·`index.html`/`sw.js`/`manifest` 에 `http(s)://` 0·`tests/baseline-v3-2.json` 존재(`baseline-v3-1.json`·`v3-0` 보존)·README v3-2 절·`verify-v3-1.js` 제거·**`index.html` 에 `btnJump` 0**·`#mdHelp` 에 '점프' 문구.
- **`SP0`** 에셋 14장: §준비된 자산 표의 바이트·SHA-256 14개 일치 · 신규 3장 크기·모드(1280×720 RGB ×2, 1024×1024 RGBA) · `sprite-enemies-2`: `alpha==0` RGB≠0 0 · **테두리 alpha>10 개수 표와 정확히 일치**(archer 0·spear_heavy 0·boss_sorcerer 4·boss_knight 2) · 닫힌 주머니 수(2·0·2·1) · `index.html` 참조 15건(배경 3 + 영웅 9 + 적 2 + VFX 1)·`sw.js` PRECACHE 15건 · ref 3장 참조 0.
- **`SP10`** 슬롯 구조: `spriteSlots()` → `outfits` 9 · `enemies` 7(`soldier`·`spear`·`shield`·`iron`·`archer`·`bamboo`·`dragon`) · `vfx` 5 · `addSpriteSlot`/`removeSpriteSlot` 동작·추가 네트워크 요청 0.
- **`EN1`** 적군 7종: `SPRITE_ENEMIES` 키 7개 · 각 `frames` 4키가 같은 `sx,sy` · `drawEnemySprite` 7종 모두 `true` · `white`/`color`/`clone` `false`(가드 유지) · 스테이지 2 웨이브에서 `archer` 스폰 → 스프라이트 그려짐(캔버스 픽셀 변화) · 스테이지 1 보스 `bamboo` · 2 `iron` · 3 `dragon` 모두 `drawEnemySprite` `true` · 발밑 앵커: 스프라이트 하단이 `screenY ± 4px`.
- **`EN2`** 적군 2차 4종 화면 투입: ① 스테이지 1 보스 등장(`spawnBoss`/`G.boss.bossId==='bamboo'`) → 보스 프레임 캔버스에 흑마 도인 스프라이트(해시가 스틱맨 폴백과 다름·비어 있지 않음) ② 스테이지 3 보스 `dragon` → 타락 흑기사 ③ `archer` → 궁수 ④ `spear` → 창병(2차) ⑤ 스테이지 카드 3장 캔버스 해시 서로 다름·보스 스프라이트 포함 ⑥ 4종 머리(검은 투구·삿갓 그늘) 구멍 0 — 합성 캔버스에서 머리 중심 부근 불투명. 스크린샷 `boss-bamboo-sorcerer.png`·`boss-dragon-knight.png`·`enemy-archer.png`·`enemy-spear.png`.
- **`BG1`** 스테이지 2·3 배경: 4뷰포트 × 3스테이지 — `getGround().bgRow ∈ [594,618]`·`bgRowTop ≥ 556`·`bgRowBottom ≤ 688`·`screenY = 0.845×ch`(390×844 만 `0.68×ch`) ±2% · **스테이지 2 픽셀 표본이 `bg-stage2-autumn.png` 색과 일치**(예: 하늘·노을·돌길 표본 3점 이상, 오차 ≤ 40/255)·**스테이지 3 은 `bg-stage3-citadel.png`** · 절차 레이어 미사용(2·3 플레이 중 `makeLayers` 호출 0 또는 LAYER_CACHE 미사용) · 390×844 에서도 지면선이 돌길·하단 버튼 위 · 스테이지 카드 3장 모두 이미지 배경 · 스크린샷 `stage2-play-1024.png`·`stage3-play-1024.png`·`stage2-390x844.png`·`stage-cards.png`.
- **`J1`** 점프 버튼 제거·조이스틱 위 점프: `#btnJump` DOM 0 · `btnJump` 문자열 0 · 4뷰포트 플레이 버튼 6개+`#btnPause` 겹침 0·≥56·hit·무스크롤 · **조이스틱 pointer 이벤트**: `#pad` pointerdown(스틱 중심) → `pointermove` 위로 0.8×R → `G.p.z > 0` & `p.y === GROUND_Y` 불변 · 유지 1.5초 → 점프 1회뿐 · 0.2×R 로 내렸다가 다시 0.8×R → 2번째 점프 · **−0.5↔−0.6 왕복(임계 근처)으로 재점프 0**(재무장은 `my > −0.33`) · `setDir(0,−1)` 경로도 점프 · 키보드 `W`/`↑`/`Space`·D-pad ▲ 점프 유지 · `SC3` 물리 수치(peak 64.5±8·체공 0.587±0.06·공중 재점프 0) 그대로. 스크린샷 `joystick-up-jump.png`.
- **`CB1`** 연타 3콤보 모션: `COMBO_MOTION`·`swingAngles` 존재 · `tapAttack`×3 → `p.sw.i` 0→1→2·`actLog` 콤보 슬롯 1·2·3 · **1타** `swingAngles(h,0,0)` 가 수평 스윕(각 폭 ≤ 1.6 rad, 수평 중심) + `fxLog` 에 `combo1:horiz` 호·세로 스쿼시 `ya∈[0.3,0.45]` + 전진 ≤ 8px · **2타** `swingAngles(h,0,1)` 이 위(−)→아래(+) 수직(폭 ≥ 2.0 rad · 시작 sin<0 · 끝 sin>0) + `p.hop` 최고 ∈ [6,16] world px(종료 후 0) + `combo2:vert` 호 + 착지 먼지 · **3타** `swingAngles(h,0,2)` == [ang,ang] + **무입력 전진 ≥ 40 world px**(벽 clamp·≤ 120) + `fxLog` `combo3:thrust` 라인 ≥ 2 + `combo3:core` + 길이 ≥ reach · 같은 복장·무기로 3타 중간 프레임 캔버스 해시 **서로 다름** · 스프라이트 변형: 3타 중 영웅 픽셀 bbox 폭이 1타보다 넓음(전진 스트레치)·2타 중 영웅 최상단 행이 지면보다 hop 만큼 위 · **22무기 전수**: 3콤보 모두 step0/1/2 동작·각 타격이 더미 적중(hits 증가)·연타 히트스톱 0·흔들림 0. 스크린샷 `combo1-horiz.png`·`combo2-vert.png`·`combo3-thrust.png`.
- **`FL1`** 반투명 피격 플래시 + 짧은 넉백: `HIT_FLASH.alpha ∈ [0.35,0.45]`·`dur ∈ [0.07,0.10]` · 스프라이트 적(`soldier`) 타격 직후 `e.flash > 0` & `drawEnemySprite(ctx,e)` 가 **`true`**(스프라이트 유지) · 캔버스 픽셀: 적 bbox 안 **순백(≥248,248,248) 픽셀 비율 < 0.25**(완전 불투명 흰 실루엣이면 훨씬 큼) · 같은 적의 비피격 프레임 대비 평균 밝기 **+5 이상**(플래시 보임)·+80 이하(흰 덮개 아님) · 흰 틴트 오버레이 α ≈ 0.35~0.45 · **넉백**: 타격 후 0.1초 안 적 x 가 공격자 반대 방향으로 ≥ 4px 이동(총 ≤ 120px) · 공격 예고 깜빡임(`tell`)·쓰러짐(`ko`) 프레임도 순백 픽셀 비율 < 0.25(흰 졸라맨 0) · 분신 `clone` 은 단색 실루엣 유지 · 스크린샷 `hitflash-semi.png`.
- **`EM1`** 적군·보스 생동감: `ENEMY_MOTION`·`enemyMotion` 존재 · 이동 중(`ai='chase'`) 적: `walk` 한 주기 샘플 → `bob` 최소 ≤ −2 & ≥ −5(왕복 2~5px) · `tilt` 최대 절대값 ∈ [3.5°,4.5°]·양수·음수 모두 · 공격 예고(`ai='tell'`, `tele.t/max` 0.5~1): `fwd < 0`(뒤로 젖힘 ≤ −3)·`tilt < 0` · 타격 직후 `e.lungeT > 0`: `fwd > 0`(≥ 4)·`tilt > 0`·0.16초 뒤 0 복귀 · 보스(`spawnBoss`)도 chase 이동에서 `bob`·`tilt`, 돌진 dash 에서 앞 기울기 · 캔버스: 이동 중 스프라이트 최상단 행이 `walk` 위상에 따라 ≥ 1.5px 오르내림(정지 그림 아님) · **4포즈 슬롯**: `SPRITE_ENEMIES.iron.frames` 4키 존재 · `drawEnemySprite` 가 `spritePose` 를 읽음(임시 2칸 슬롯으로 `spritePose:'run'` 이 `idle` 과 다른 픽셀 — `addSpriteSlot`/`removeSpriteSlot` 로 시험 후 원복) · `drawEnt` 가 이동 시 `'run'`·예고 시 `'attack'` 을 넘김. 스크린샷 `enemy-walk-a.png`/`enemy-walk-b.png`·`enemy-tell.png`·`enemy-lunge.png`.
- **`REG`** v3-1 회귀: §8 목록 그대로(v3-1 89검사 전부 — 갱신 기대값 §8 대로 치환).

**스크린샷 추가**: `title-1024.png` · `portrait-play-390x844.png`·`ground-390x844.png`·`ground-1024x768.png`·`ground-844x390.png`·`ground-1280x800.png` · `stage2-play-1024.png`·`stage3-play-1024.png`·`stage2-390x844.png`·`stage-cards.png` · `combo1-horiz.png`·`combo2-vert.png`·`combo3-thrust.png` · `hitflash-semi.png` · `enemy-walk-a.png`/`enemy-walk-b.png`·`enemy-tell.png`·`enemy-lunge.png` · `enemy-archer.png`·`enemy-spear.png`·`boss-bamboo-sorcerer.png`·`boss-dragon-knight.png` · `joystick-up-jump.png` — 눈으로 **점프 버튼 0 · 3콤보가 서로 다름 · 적이 하얀 졸라맨이 아님 · 적이 걷고 젖혔다 런지함 · 스테이지 2·3 새 배경 위 돌길에 발이 맞음 · 활병·창병·보스 2종 스프라이트** 확인.

---

## 10. 파일

- **수정**: `index.html` · `sw.js` · `README.md` · `REPORT.md`(새로 쓴다) · `PROPOSALS.md`(갱신)
- **신규**: `tests/verify-v3-2.js` (v3-1 복사·갱신) · `tests/baseline-v3-2.json` (v3-2 기준 해시) · `TASK-v3-1-done.md` (이미 `TASK.md` 에서 이름만 변경, 바이트 동일)
- **삭제**: `tests/verify-v3-1.js` (→ v3-2 로 이동)
- **불변**: `TASK.md`(새 발주서 원문) · `TASK-v3-1-done.md` · `TASK-v3-0-done.md` · `TASK-v2-2-done.md` · `TASK-v2-1-done.md` · `TASK-v2-0-done.md` · `TASK-v1-0-done.md` · `tests/baseline-v3-0.json` · `tests/baseline-v3-1.json` · `CLAUDE.md` · `manifest.webmanifest` · **`assets/*.png` 전부**(배경 3·영웅 9·적 2·VFX 1·ref 3 = 18장) · 아이콘 3장 · `tools/make_icons.mjs`

---

## 11. 60분 마일스톤 (단계마다 `git add -A && git commit` — 타임아웃에도 진행이 남게)

| 경과 | 할 일 | 커밋 메시지 예 |
|---|---|---|
| 0:00~0:05 | `verify-v3-1` → `verify-v3-2` `git mv`·치환 · `v3-2` 버전 범프(APP_VER·배지 4·CACHE_NAME·PRECACHE 15장) · README 골격 | `TASK 007: v3-2 버전·검증 스크립트·PRECACHE 15장` |
| 0:05~0:16 | **§2 점프 버튼 제거 + 조이스틱 위 점프** · **§3 3콤보 모션**(`COMBO_MOTION`·`swingAngles`·`comboFx`·`p.hop`·`lunge`·`drawHeroSprite` 단계 변형) | `TASK 007: 점프 버튼 제거·조이스틱 위 점프·3콤보 횡→종→찌르기` |
| 0:16~0:26 | **§4 반투명 피격 플래시 + 짧은 넉백**(`HIT_FLASH`·틴트 캐시·`drawEnt` white 제거) · **§5 적군 생동감 모션**(`ENEMY_MOTION`·`enemyMotion`·`lungeT`·`spritePose`) | `TASK 007: 반투명 피격 플래시·적군 생동감 모션` |
| 0:26~0:36 | **§6 스테이지 2·3 배경**(`BG_SRC`·`BGIMG[theme]`·`drawBackdrop` 통일·절차 레이어 제거·`getGround` bgRow 3스테이지·스테이지 카드) · **§7 적군 2차 4종**(`SPRITE_ENEMIES` 7키) | `TASK 007: 스테이지 2·3 배경 투입·적군 2차 4종` |
| 0:36~0:52 | `verify-v3-2` 신규 검사(`J1`·`CB1`·`FL1`·`EM1`·`BG1`·`EN2`) + 갱신(`V0`·`SP0`·`SP10`·`EN1`·`GR0/GR1/UI1`·`SC3/SC5/I4/I5`·`L4/L7/L8b`·`OFF1`·`REG`) 작성·실행·FAIL 0 수정 | `TASK 007: verify-v3-2 신규·갱신 검사 PASS` |
| 0:52~1:00 | 4뷰포트·신규 기능 스크린샷 눈 확인 → `baseline-v3-2.json` 측정·커밋 → `REPORT.md`·`PROPOSALS.md` → 최종 커밋 | `TASK 007: 검증 PASS·REPORT` |

- **순서 엄수**: 조작·콤보(§2·§3) → 플래시·모션(§4·§5) → 배경·적군 2차(§6·§7) → 검증. 55분이 넘으면 미세 조정을 멈추고 검증·REPORT부터 끝낸다(전부 실제로 도는 것이 먼저).
- `REPORT.md` (`CLAUDE.md` §3 형식) 필수: §1~§7 항목 대응표 / `verify-v3-2.js` 명령과 `PASS n / FAIL m` / **점프 입력 실측 표**(조이스틱 위 임계·히스테리시스 −0.33·1회 래치·D-pad·키보드·`#btnJump` 0) / **3콤보 실측 표**(22무기 전수 step0/1/2 `swingAngles`·전진량·hop·태그·해시 차이) / **피격 플래시 실측**(α·순백 픽셀 비율·평균 밝기 증가·넉백 이동) / **적군 모션 실측**(bob 최소·tilt 최대·windup fwd/tilt·lunge fwd/tilt) / **3스테이지 배경 실측 표**(screenY·bgRow·bgRowTop/Bottom·portrait·표본 색) / **적군 2차 4종 렌더 확인** / `bench`·fps / 스크린샷 경로와 눈 확인 내용 / 변경 파일·커밋 해시 / 이 브랜치(`claude/task-<7자리>`) / 미확인(실기기 60fps·소리·실제 설치·실기기 터치감·HANDOFF-023 4포즈 도착 후 모습).
- `PROPOSALS.md` 3~7개 (범위 밖 아이디어: HANDOFF-023 철갑 대장군 4포즈 교체 후 적별 4포즈 시트 확장, 보스 이름과 새 스프라이트 톤 맞추기(흑마 도인·타락 흑기사), 2타 착지 공중 내려찍기(⬇+연타) 같은 점프 확장, 스테이지별 전용 보스 BGM·효과음, 스프라이트 WebP 경량화, 적 공격 예고 화살표 강화).

---

## 12. Git · 보고

- 자동워커가 `origin/main` 의 이 `TASK.md` 커밋에서 **`claude/task-<커밋 앞 7자리>`** 브랜치를 만들어 시작한다. **`main` push·merge 금지**(`CLAUDE.md` §2). 커밋 메시지 `TASK 007: …`.
- push 는 자동워커가 이 브랜치만 한다. `TASK.md`·`TASK-*-done.md`·`CLAUDE.md`·`assets/*.png` 수정 금지, 스크린샷·임시 파일 커밋 금지.

---

## 13. 하지 말 것

- `WEAPONS`·`OUTFITS`·`STAGES`(보스 id·이름·hp·band·패턴)·`ENEMY`·`DIFF`·`GOLD_*` 데이터 값 변경(콤보 이름·kind·reach·arc·kb·dmgMul 포함).
- `assets/*.png` 18장 수정·재저장·삭제, ref 3장 로드·참조.
- **`#btnJump` 를 `display:none`·`visibility` 로 숨기기만 하고 DOM 에 남기기** — 완전 제거.
- 점프 입력을 다른 버튼·더블탭 등으로 옮기기 · 점프로 적 공격을 피하게 만들기 · 공중 재점프 허용 · `p.y` 를 점프에 쓰기.
- 3콤보에서 **적중 판정·대미지·사거리·arc·적중 시점 변경**, 22무기 중 예외(어떤 무기는 3타 찌르기 아님) 만들기, 연타에 히트스톱·흔들림 추가, 연타 파티클 14 초과.
- 적 피격·예고·쓰러짐을 **완전 불투명 흰 실루엣**으로 덮기(스프라이트 숨기기) · `drawEnt` 가 적에게 `white:true` 를 넘기기 · 분신(`clone`) 외의 적에게 단색 실루엣 적용.
- 적 모션을 위해 `ENEMY`·보스 패턴·텔레그래프 시간·판정·hp·spd 변경. `lungeT`·`hop` 같은 시각 필드를 피격·적중 판정에 사용.
- 배경: 스테이지 2·3 에 절차 레이어(`makeLayers`) 임시 성곽을 남기기 · 새 배경 위에 기존 보라 베일·바닥 띠 그라디언트 덮기 · 세로 폰 `0.68`·가로 `0.845`·`moonBgGeom` 정렬 변경 · 배경 PNG 재저장.
- 스테이지 보스 이름·id 바꾸기(그림이 어색하면 `PROPOSALS.md` 에만).
- 외부 CDN·외부 이미지·웹폰트·`http(s)://`·`fetch`/XHR/WebSocket.
- 유혈·상처·사망·공포 묘사, 6세에게 무서운 문구.
- 기존 기능 삭제(별·해금·난이도·무기 데모·복장·보스 패턴·쉬움 자동 보조·상점·레벨 해금·골드·컷인 토스트 지연).
- `TASK.md`·`TASK-*-done.md`·`CLAUDE.md` 수정, 스크린샷·임시 파일 커밋, `verify-v3-1.js` 를 남긴 채 새 테스트만 붙이기, `baseline-v3-0.json`·`baseline-v3-1.json` 삭제.
- `main` push·force push·브랜치 삭제. 미완성(점프 버튼 남음·피격 흰 졸라맨·스테이지 2·3 절차 배경·적 스틱맨 폴백)인 채 "완료" 보고.

---

## 14. 마무리 확인 (커밋 전 스스로)

1. `node tests/verify-v3-2.js ../_qa/shots/sh-stickman-v3-2` → **FAIL 0**.
2. 4뷰포트(390×844 · 844×390 · 1024×768 · 1280×800) + 신규 기능 스크린샷 직접 열어 눈 확인:
   - **점프 버튼 0** — 왼쪽 아래에 조이스틱(또는 D-pad)만, 오른쪽 6버튼. 조이스틱 위로 → 점프(그림자 지면·몸 위) · 공중 베기·기술.
   - **3콤보** — 1타 가로로 납작한 넓은 휙 · 2타 위→아래 수직 내려찍기+도약 · 3타 전진하며 수평 관통 — 세 장면이 눈으로 확실히 다름. 22무기 표본(화산파·천마·소림권·쌍절곤 등)에서도.
   - **피격 플래시** — 맞은 적이 하얀 졸라맨이 아니라 **스프라이트 위에 흰빛만 살짝** 번쩍이고 살짝 밀려남. 예고 깜빡임·쓰러짐도 마찬가지.
   - **적군 생동감** — 걷는 적이 통통 튀며 살짝 기울고, 공격 전 뒤로 젖혔다가 앞으로 런지. 보스(흑마 도인·흑철 대장군·타락 흑기사)도.
   - **스테이지 2·3 배경** — 보라색 임시 성곽 0, 석양 단풍 산성·뇌우 황금 천궁 위 돌길 556~688 에 캐릭터 발이 정확히 서고 세로 폰 0.68 유지. 스테이지 카드 3장도 새 배경.
   - **적군 2차 4종** — 활병=궁수 · 창병=판금 창병 · 스테이지 1 보스=흑마 도인 · 스테이지 3 보스=타락 흑기사. 머리·투구 구멍 0.
   - 나머지 화면 v3-1 그대로 + 무스크롤·겹침 0·`console.error`/`pageerror` 0.
3. `git status` 깨끗 · 브랜치 `claude/task-<7자리>` · `REPORT.md`·`PROPOSALS.md`·`tests/baseline-v3-2.json` 커밋 완료 · `TASK.md`·`TASK-v3-1-done.md`·`CLAUDE.md`·`assets/*.png` 무변경.
