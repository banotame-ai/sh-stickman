# REPORT — TASK 004 · 졸라맨 무쌍 `v2-2` 인게임 스프라이트 3종(천마 · 손오공 · 아더왕)

브랜치: `claude/task-281c16e` (기준 `281c16e`, push는 자동워커가 함)

## 1. 요약
- 천마 흑포 · 손오공 의복 · 아더왕 갑옷 3복장을 막대기 그림 대신 **일러스트 스프라이트(4포즈)**로 그리게 했습니다. 적용 화면은 플레이 · 타이틀 · 무쌍 컷인 · 무기 데모 · 스테이지 카드 · 복장 카드 · 분신 FX입니다. 나머지 6복장은 v2-1 막대기 그림 그대로입니다(픽셀 해시가 v2-1과 같음).
- 엔진은 `drawFigure` 안에서 가로채는 `drawHeroSprite(ctx,o)` 하나입니다. 발주서 §2-3 좌표 표를 **글자 그대로** 옮겼고, 앵커는 `bottomY`, 크기는 `k = 84/idleH`로 맞췄습니다.
- 버전은 `v2-2`(`APP_VER`·배지 4곳·`CACHE_NAME`)이고 `PRECACHE`에 스프라이트 3장을 넣었습니다. 기능·데이터·저장·`__game`은 바꾸지 않았습니다.
- `node tests/verify-v2-2.js ../_qa/shots/sh-stickman-v2-2` → **PASS 61 / FAIL 0**(기존 v2-1 검사 55개 + 신규 SP0~SP4·OFF1 6개), 61초, 스크린샷 123장.

## 2. 요청 대응표

| TASK.md 항목 | 결과 | 상태 |
|---|---|---|
| 준비 자산: sprite 3장 수정 금지 · PRECACHE 포함 · ref 3장 참조 0 | 3장 무변경(SHA-256 일치, SP0). `PRECACHE` 3건, `index.html` 참조 3건. ref 3장은 참조 0 · 요청 0(A1·L2) | 완료 |
| §0 다섯 줄(기능 불변·버전만·외부 요청 0·유혈 0·금지 파일) | S2·S5·O1·W1~W8·G1~G8 전부 PASS. `http(s)://` 0건. 로드하는 이미지는 bg + sprite 3 = 4장뿐(L2 `imgs`). TASK·CLAUDE·assets 무변경 | 완료 |
| §1 버전 범프 | `APP_VER='v2-2'`, 배지 4곳, `CACHE_NAME='sh-stickman-v2-2'`, PRECACHE는 발주서 문구 그대로, README 갱신, `verify-v2-1.js`를 `git mv`로 옮겨 `verify-v2-2.js` 생성(원본 남지 않음) | 완료 |
| §2-1 시트 구조 · 4포즈 | idle·run·attack·musou 슬롯 = `(0,0)·(512,0)·(0,512)·(512,512)` | 완료 |
| §2-2 id ↔ 에셋 매핑 | `SPRITE_OUTFITS.cheonma/wukong/arthur` 경로·오라 색은 발주서 값 그대로 | 완료 |
| §2-3 실측 기준표 | 데이터 표 초안을 그대로 사용(`idleH`·`bottomY`·`cx`) | 완료 |
| §2-4 그리기 규칙 1~8 | 아래 §3 엔진 설명 참고. 가로채기 · 막대기/무기 숨김 · 앵커 · 반전 · `spritePose` · 무쌍 ×1.14+오라 · 프리로드+fallback · smoothing | 완료 |
| §2-5 타이틀 · 카드 · 미리보기 | 타이틀은 기본 저장일 때 천마 표시(`TITLE_SPRITE_OUTFIT`), `SAVE`·localStorage 불변(SP3). 복장 카드 3장은 스프라이트, 6장은 v2-1 그대로(SP4). 데모·스테이지 카드·컷인은 `curOutfit()` 경로로 자동 적용 | 완료 |
| §3 회귀 방지 · verify-v2-2 | SP0·SP1·SP2·SP3·SP4·OFF1 신규 + 기존 55개 전부 PASS. 스크린샷 추가 완료 | 완료 |
| §4 파일 | 수정: index.html·sw.js·README·REPORT·PROPOSALS. 신규: tests/verify-v2-2.js. 삭제: verify-v2-1.js | 완료 |
| §5 마일스톤 커밋 | 3번 커밋(아래 §6) | 완료 |
| §6 Git · 보고 | main push 없음. 이 REPORT | 완료 |
| §7 하지 말 것 | 위반 없음 | 완료 |
| §8 마무리 확인 | FAIL 0 · 4뷰포트 스크린샷 눈으로 확인 · git status 깨끗 | 완료 |

## 3. 스프라이트 엔진 (`index.html`, `drawFigure` 바로 위)
- **데이터**: `SPRITE_OUTFITS`는 발주서 §2-4 초안을 그대로 썼습니다. 상수는 `TITLE_SPRITE_OUTFIT='cheonma'`, `SPRITE_H=84`입니다.
- **`k` 값**: 천마 84/385 = 0.2182, 손오공 84/315 = 0.2667, 아더왕 84/461 = 0.1822. 한 복장의 4포즈가 같은 `k`를 씁니다.
- **앵커**: `ctx.drawImage(img, F.sx, F.sy, 512, 512, -F.cx*kk + fwd, -F.bottomY*kk + bob, 512*kk, 512*kk)` (`kk = k*sc`). 로컬 `(0,0)`이 발밑입니다. 좌우 반전은 `drawFigure`의 `scale(f*s,s)`가 그대로 처리합니다.
- **포즈 연출**:
  - run: `bob = -|sin(walk)|*1.8`
  - idle: 호흡 `sin(breath*2.4)*0.5`
  - attack: `fwd = 1.5`
  - musou: `sc = 1.14`에 몸 뒤 `createRadialGradient` 오라를 더함(`palette.aura`, 0.40→0, 반경 56, 중심 (0,-26))
- **가로채기**: `drawFigure`에서 `ctx.scale(f*s,s)`와 alpha 적용 바로 다음 줄입니다.
  `if(of && SPRITE_OUTFITS[of.id] && !o.noSprite && !o.enemy && !o.white && !o.color && !o.ew && !o.clone && drawHeroSprite(ctx,o)){ctx.restore(); return;}`
  그림자 타원과 `o.glow` 타원은 그 위에서 이미 그려졌으므로 유지됩니다. 막대기 몸·머리끈·`outfitLayer`·`drawWeapon`은 그리지 않습니다(중복 0).
- **포즈 선택**: `drawPlayer`에서 발주서 §2-4-5 식 그대로 `spritePose`를 넣습니다. 대시는 run, 컷인 중에는 idle입니다. 분신 FX(`clone`)는 `spritePose:'attack'`, 타이틀은 베기(`sl`) 동안 attack이고 나머지는 idle입니다.
- **로드와 fallback**: 부트에서 `loadSprites()`가 `new Image()` 3장을 읽고, `decode()` 뒤 `ok=true`가 되면 복장 카드와 스테이지 카드를 다시 그립니다. 로드 전이거나 실패하면 `false`를 돌려주고 막대기를 그립니다.
  - 실측: 스프라이트 요청을 차단한 상태에서 `drawHeroSprite`는 false, 막대기 픽셀은 2919개, 오류 0건, 플레이 진입 정상.
- **재량 결정**:
  - 쓰이지 않는 `drawOutfit()`에는 `noSprite:true`를 넣었습니다. 발주서 "drawOutfit 아무것도 바뀌지 않아야" 문구를 지키기 위해서입니다.
  - 타이틀은 스프라이트 로드 전에는 저장된 복장의 막대기를 보여 줍니다. 천마 막대기를 잠깐 보여 주지 않으려는 것입니다.

## 4. 해시 표 (결정적 렌더, 1024×768 · DPR 1 · `Math.random` 고정)
기준은 v2-1 코드(`a0cf665` 이전 index.html)에서 `--baseline-sprite`로 측정한 `../_qa/shots/sh-stickman-v2-2/sprite-baseline.json`입니다. 두 번 측정해 같은 값임을 확인했습니다.

| 복장 | 플레이 `drawPlayer` v2-1 → v2-2 | 영웅 `drawFigure` v2-1 → v2-2 | 복장 카드 v2-1 → v2-2 | 크로마키 초록 px |
|---|---|---|---|---|
| basic | 316605769 → 316605769 (동일) | 731247857 → 731247857 | 979183397 → 979183397 (동일) | 0 |
| huashan | 484114747 → 484114747 (동일) | 737367528 → 737367528 | 449562693 → 449562693 (동일) | 0 |
| shaolin | 608081515 → 608081515 (동일) | 238209428 → 238209428 | 515797572 → 515797572 (동일) | 0 |
| **cheonma** | 147064505 → 431157795 (변경) | 225642675 → 777757795 | 904893462 → 391077725 (변경) | 0 |
| **wukong** | 790612525 → 116330303 (변경) | 114682732 → 815460476 | 902139908 → 682763816 (변경) | 0 |
| **arthur** | 453706161 → 473650625 (변경) | 957287838 → 280264032 | 323699378 → 147741816 (변경) | 0 |
| lancelot | 944291414 → 944291414 (동일) | 673344826 → 673344826 | 215038934 → 215038934 (동일) | 0 |
| lionheart | 138070829 → 138070829 (동일) | 874323170 → 874323170 | 268160393 → 268160393 (동일) | 0 |
| gilgamesh | 456180866 → 456180866 (동일) | 654356580 → 654356580 | 625202311 → 625202311 (동일) | 0 |

**타이틀** (1024×768, `titleT=1.0`):

| 상태 | 해시 |
|---|---|
| v2-1 basic | 683772216 |
| v2-2 basic(천마 대표) | 823558356 |
| v2-2 wukong 저장 | 372406622 |
| v2-2 arthur 저장 | 626979992 |
| v2-2 cheonma · lancelot 저장 | 823558356 (= 기본) |

- 새 저장에서 `SAVE.outfit` 값은 `'basic'` 그대로이고, localStorage 문자열은 렌더 전후가 같았습니다.
- **발주서와 다른 점 1**: §3 SP3의 "cheonma 저장 시 타이틀 해시가 기본 타이틀과 다르다"는 §2-5 규칙과 맞지 않습니다. §2-5대로면 기본 저장 타이틀이 이미 천마 대표를 보여 주므로 두 해시가 **같아야 정상**입니다. 그래서 검사를 "cheonma 저장 = 기본, wukong·arthur 저장 ≠ 기본"으로 바꿨습니다. lancelot 같은 비스프라이트 복장도 §2-5대로 천마 대표가 나오므로 기본과 같습니다.
- **발주서와 다른 점 2 (초록 판정 방법)**: 처음 측정 때 아더왕 영웅 캔버스에서 초록빛 픽셀 8개가 나왔습니다.
  - 원인은 아더왕 칼끝의 **청록 빛 VFX(반투명 경계)가 발밑의 노란 무기 glow 타원(`o.glow`) 위에 합성**된 것입니다. 크로마키 halo가 아닙니다. 원본 시트의 초록 픽셀은 0개입니다(SP0 Node 디코드).
  - 그래서 SP1 초록 판정은 스프라이트만 그린 캔버스(`noShadow`)를 투명 배경과 어두운 배경 `#0E1236` 두 번으로 재고, 둘 다 0개입니다.

## 5. 검증 표

| 항목 | 결과 |
|---|---|
| 실행 명령 | `node tests/verify-v2-2.js ../_qa/shots/sh-stickman-v2-2` → **PASS 61 / FAIL 0** (61초) |
| 기준 측정 | `--baseline-sprite`(v2-1 코드) → `sprite-baseline.json`. R1·R2용 `baseline.json`(v2-0 기준)은 `../_qa/shots/sh-stickman-v2-1/`에서 복사 |
| SP0 | 3장: 바이트·SHA-256·1024×1024 RGBA(color type 6) 일치. 사분면 테두리 alpha>10 0개, alpha0 RGB≠0 0개, 초록 0개, 반투명 0개(Node PNG 디코더). index 참조 3, PRECACHE 3 + bg |
| SP1 | 3복장은 v2-1과 다르고 서로도 다름. 6복장은 플레이·영웅 해시 모두 v2-1과 동일. 초록 0 |
| SP2 | 3복장 × 4포즈. 전부 `idle,run,attack,musou`이고 대시=run, 컷인 중=idle. 포즈별 해시 4개가 다르고 Run 바운스 있음 |
| SP2 무쌍 확대 | 머리끝 행 실측/예상(×1.14): 천마 55/55, 손오공 62/62, 아더왕 일치. ×1.0이었다면 82·89 |
| SP2 오라·발 위치 | 오라 픽셀 있음(idle 0). 발바닥 ±3 world px 대역에 픽셀 있음, 아래로 삐짐 ≤4 world px(최저 행 278~283, 지면 280) |
| SP3 | 위 §4 |
| SP4 | 9카드 다 채워짐. 3카드 변경, 6카드 동일 |
| OFF1 | 오프라인에서 3복장 각각 플레이 진입 + `step(0.5)`. 스프라이트 캐시 로드 1024px, 요청 실패 0, console.error 0 |
| 회귀(기존 55) | S1·S2·S3·S4·S5·O1~O4·G1~G8·W1~W8·I1~I7·L1~L8b·P1~P5·R1·R2·B1·B2·N1·N2·A1 전부 PASS |
| 뷰포트 | 390×844 · 844×390 · 1024×768 · 1280×800: console.error·pageerror 0, 외부 요청 0, 무스크롤(L3·L4·L7·L8) |
| 성능 | `bench(600)` updateMs 0.024ms(≤5), 헤드리스 rAF 60fps |
| 앱이 로드한 이미지 | `bg-moonlight.png` + `sprite-cheonma/wukong/arthur.png` 4장뿐 |

참고: 발주서는 "기존 PASS 87 항목"이라고 적었습니다. 하지만 저장소의 `verify-v2-1.js`에 있는 검사는 55개였습니다(TASK 003 REPORT도 PASS 55). 87은 독립 검수 스크립트의 수치로 보입니다. 이번에는 55개 전부를 이름·기준 그대로 유지했습니다.

## 6. 변경 파일 · 커밋
- 수정: `index.html`(엔진 +36줄, 호출부 5곳, 버전), `sw.js`(CACHE_NAME·PRECACHE), `README.md`, `REPORT.md`, `PROPOSALS.md`
- 신규·이동: `tests/verify-v2-1.js` → `tests/verify-v2-2.js`(git mv 후 갱신)
- 커밋:
  - `a0cf665` TASK 004: v2-2 검증 스크립트·기준 해시
  - `09cd515` TASK 004: 인게임 스프라이트 엔진 drawHeroSprite·타이틀/복장 카드 스프라이트 미리보기·v2-2·PRECACHE·SP0~SP4·OFF1 검사
  - `2bf084b` TASK 004: README·REPORT·PROPOSALS (PASS 61 / FAIL 0)

## 7. 스크린샷 (저장소 밖 `D:\pickle-junior\_qa\shots\sh-stickman-v2-2\`, 123장)
- `sprite-title.png`: 기본 저장 타이틀에 천마 스프라이트(보라 화염 검)가 절벽 위에 서 있습니다. 막대기 없음, 초록 테두리 없음.
- `sprite-<cheonma|wukong|arthur>-<idle|run|attack|musou>.png`: 1024×768 플레이 화면. 스프라이트 크기는 졸병과 비슷하고, 발이 그림자 타원 위에 붙어 있습니다.
- `sprite-*-zoom.png` 12장과 이를 모은 `sprite-poses-grid.png`: 4포즈 모두 같은 지면선에 서고, 무쌍은 크게 + 오라. 손오공 Run은 지팡이 끝만 지면 아래로 살짝 나옵니다(발주서 표의 bbox 424 그대로).
- `outfits-panel.png`: 9카드 중 천마·손오공·아더왕은 스프라이트, 나머지 6장은 v2-1 막대기 그림.
- 기존 v2-1 스크린샷 전부(타이틀 4뷰포트·무기 탭·데모 22·기술3 22·대시 22·보스 3·결과·오프라인 카드 등)

## 8. 미확인 · 한계
- 실기기 60fps, 소리, 실제 홈 화면 설치, **실기기(iOS Safari·삼성 인터넷)에서의 스프라이트 렌더링**은 미확인입니다(헤드리스 Chromium만).
- 스프라이트 3장(합계 약 2.6MB)의 첫 방문 다운로드 시간과 저사양 기기 디코드 메모리(1024² × 4B × 3 ≈ 12MB)는 미측정입니다.
- 무쌍 컷인·무기 데모·스테이지 카드의 스프라이트는 별도 확인 스크립트로 눈 확인만 했습니다(`sprite-arthur-cutin.png`·`outfit-wukong.png`·`sprite-wukong-stages.png`). 픽셀 해시 검사는 플레이·영웅·카드·타이틀만 했습니다.
- 스테이지 카드는 부트 때와 이미지 로드 때만 다시 그려집니다. 그래서 복장을 바꾼 직후에는 이전 복장이 보이고 새로고침하면 바뀝니다. v2-1부터 있던 동작이라 이번 범위(화면 흐름 불변)에서는 고치지 않았습니다 → PROPOSALS #2.

## 9. 남은 결정 사항 (한 실장)
- 이 브랜치 검수 후 `main` 병합과 GitHub Pages 배포(저는 push하지 않습니다).
- §4 "발주서와 다른 점" 두 가지(SP3 cheonma 해시 기대값, 초록 판정 범위)를 확인해 주세요.

## 10. 한 실장 검수 보정 (2026-12-28, v2.2 배포)
- **손오공 v3(`HANDOFF-015`) 교체**: `assets/sprite-wukong.png` → 847,510 B · SHA-256 `1f22a32a48f66e88fdce3c15e83e470093c9f007348de22a1b0d4a8d6c2618ce`. 전처리는 `process_sprites.py`와 동일(despill 14,110 px · alpha0 RGB 초기화 673,696 px · 불투명 `g>max(r,b)+25` 0개 · 투명 RGB≠0 0개 · 사분면 경계 alpha 0).
- **손오공 v3 4포즈 실측**(프레임 로컬 0–511, alpha>10, bbox / 부츠 bottomY / cx): idle x64–395 y51–485 (332×435) · bottomY 485 · cx 230 / run x20–419 y83–469 (400×387) · 439 · 220 / attack x40–473 y34–467 (434×434) · 467 · 257 / musou x15–483 y43–461 (469×419) · 450 · 249.
- **3종 순수 키(뿔·왕관·무기 제외) 통일**: `SPRITE_OUTFITS.idleH` 천마 385→**340** · 손오공 315→**427**(v3) · 아더왕 461→**419**. `k = 84/idleH` → 천마 0.2471 · 손오공 0.1967 · 아더왕 0.2005. 천마·아더왕 프레임 앵커는 기존 값 유지, 손오공만 새 실측치로 교체.
- **`tests/verify-v2-2.js` 갱신**: SP0 손오공 바이트·SHA-256, SP2 `expTop` 무쌍 bbox y0 `[12, 43, 14]`, SP2 오라 프로브 오프셋 -95 → -106(스케일 보정으로 천마 idle 이 덮던 지점을 오라 원 안 빈 곳으로 이동).
- **독립 검수**: `node tests/verify-v2-2.js` → **PASS 61 / FAIL 0**(기준 `sprite-baseline.json`은 v2-1 코드 `8afce18`, `baseline.json`은 v2-0 코드 `b84c71d`로 재측정). 별도 Python Playwright 검수: 4뷰포트 무스크롤, console.error·pageerror·외부 요청 0, ref 요청 0, 스프라이트 단독 4포즈 초록 0, 발바닥 지면 정렬, 오프라인 로드 정상, 3종 모두 월드 순수 키 ≈84px(렌더 bbox 높이 천마 94.0 · 손오공 85.0 · 아더왕 91.5 world px, 뿔·왕관·지팡이 포함 값).
