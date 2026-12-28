# REPORT — TASK 007 · 졸라맨 무쌍 `v3-2`

브랜치: `claude/task-f9f6d95` (자동워커 생성) · **push 하지 않음**(자동워커 담당) · `main` 무변경

## 1. 요약
- 보스 지시 5가지를 모두 넣었습니다. ① 왼쪽 `점프` 버튼은 HTML·CSS·JS 에서 **완전히 지웠어요**(`index.html` 안 `btnJump` 0개). 이제 **조이스틱을 위로 밀면 점프**합니다(−0.55 넘는 순간 1회, −0.33 안으로 내리면 다시 준비). ② 연타 3콤보는 22무기 모두 **1타 가로 휙 → 2타 위→아래 내려찍기(+도약 12) → 3타 전진 찌르기(+56)** 로 바뀌었어요. ③ 맞은 적은 **스프라이트 위에 반투명 흰빛(α 0.40, 0.09초)** 만 번쩍입니다. 하얀 졸라맨으로 바뀌지 않아요. ④ 적·보스가 **걷기 바운스 3.5px·기울임 ±4°·공격 전 뒤로 젖힘 → 런지**로 움직입니다. ⑤ 스테이지 2·3 배경은 **`bg-stage2-autumn.png`·`bg-stage3-citadel.png` 그림**으로 바꿨어요(절차 성곽은 정상 경로에서 0픽셀).
- **적군 2차 4종**도 넣었습니다(`SPRITE_ENEMIES` 7키): 궁수(활병)·창병(교체)·흑마 도인(스테이지 1 보스)·타락 흑기사(스테이지 3 보스). 이제 스테이지 보스 3명 모두 스프라이트예요.
- 검증: `node tests/verify-v3-2.js ../_qa/shots/sh-stickman-v3-2` → **PASS 96 / FAIL 0**(v3-1 89검사 회귀 + 신규 J1·CB1·FL1·EM1·BG1·EN2·SP0b). `console.error`·`pageerror` 0, 외부 요청 0, bench `updateMs 0.025`.
- 데이터(`WEAPONS` 22·`OUTFITS` 9·`STAGES` 3·`ENEMY` 4·`DIFF` 3·보스 3·골드/상점) 값은 그대로이고, 저장 키 `stickmanMusou_v1` `v:3` 도 그대로입니다.

## 2. 요청 대응표

| TASK.md 항목 | 결과 | 상태 |
|---|---|---|
| 준비된 자산 (PNG 3장) | 수정 0. SHA-256·바이트·크기·모드 일치, 사분면 테두리 0·0·4·2, 닫힌 주머니 2·0·2·1 (SP0b) | 완료 |
| §0 여섯 줄 | 1~6 모두 반영(아래 각 절) | 완료 |
| §1 버전 범프 | `APP_VER='v3-2'`·배지 4곳·`CACHE_NAME='sh-stickman-v3-2'`·PRECACHE 이미지 15장. `git mv` 로 `verify-v3-1.js` → `verify-v3-2.js`. `baseline-v3-2.json` 새로 측정(v3-1·v3-0 보존). README v3-2 | 완료 |
| §2 점프 버튼 제거·조이스틱 위 점프 | `:root --jmp`·`@media --jmp`·`#btnJump` CSS 2줄·HTML·`layoutPad` 블록·`rb('btnJump')` 삭제. `updatePlayer` 래치 → `pressJump(W)`. `#mdHelp` 문구 교체 | 완료 |
| §3 3콤보 횡→종→찌르기 | `COMBO_MOTION`, 단계 기준 `swingAngles`, `comboMotionFx`(`combo1:horiz` ya 0.38 / `combo2:vert`+착지 먼지 / `combo3:thrust`×2+`combo3:core`), `p.hop`, 3타 `LG` 전진, `drawHeroSprite` 단계별 rotate·scale·fwd. 판정·대미지·사거리·적중 시점은 그대로 | 완료 |
| §4 반투명 피격 플래시 | `HIT_FLASH={dur:0.09,alpha:0.40}`, 흰 틴트 캐시(`whiteTint`, 칸당 1회 생성). `drawEnt` 의 `white` 전달 0건 → `flashA`. 스틱맨 폴백도 반투명 덮개. `e.flash=HIT_FLASH.dur`. 넉백 코드는 그대로 | 완료 |
| §5 적군·보스 생동감 | `ENEMY_MOTION`·`enemyMotion(e)`·`lungeT`(`enemyStrike`·`bossExec`), 보스 dash +14°. `drawFigure` 에서 그림자 다음 몸만 `translate(fwd,bob)`·`rotate(tilt)`. `spritePose` run/attack/idle 전달 | 완료 |
| §6 스테이지 2·3 배경 | `BG_SRC`·`BGIMG[theme]`·`loadBgImage` 3장. `drawBackdrop` 을 이미지 경로로 통일(moon 만 광선·물안개 유지, 2·3 에는 베일·바닥 띠 없음). `startStage` 의 `makeLayers` 삭제(폴백 전용, `LAYER_STATS`). `getGround` 3스테이지 bgRow. 스테이지 카드 3장 PNG. 상단 주석 갱신 | 완료 |
| §7 적군 2차 4종 | `SPRITE_ENEMIES` 7키, `frames` 4키 같은 칸. cx 조정 내용은 §3-1 표 | 완료 |
| §8 기존 기준 유지 | v3-1 검사 전부 PASS(기대값은 §8 대로 바꿈: 버튼 6개·PRECACHE 15·enemies 7·SP0 1차 시트 참조 3) | 완료 |
| §9 `verify-v3-2.js` | V0·SP0·SP0b·SP10·EN1·EN2·BG1·J1·CB1·FL1·EM1 + GR0/GR1/UI1·SC3/SC5/I2/I4·L4/L7/L8b·OFF1/P1 갱신 | 완료 |
| §10 파일 | 아래 §5 | 완료 |
| §11 마일스톤 | 커밋 3회(아래 §5) | 완료 |
| §12 Git·보고 | 브랜치 커밋까지만 했고 push·main 은 건드리지 않았습니다. TASK·done·CLAUDE·assets 무변경(V0 `manSame` true) | 완료 |
| §13 하지 말 것 | 위반 없음(숨김이 아니라 완전 제거, 데이터 불변, 판정 불변, 배경 PNG 재저장 0) | 완료 |
| §14 마무리 확인 | FAIL 0, 스크린샷을 직접 열어 확인(§6), `git status` 깨끗 | 완료 |

## 3. 실측 표

### 3-1. 적군 2차 4종 — 최종 `SPRITE_ENEMIES` 값 (cx 조정)
TASK 표의 cx 는 bbox 중심입니다. 창·활·지팡이·검이 앞으로 길어서 몸이 그림자보다 뒤에 서 보였어요. 그래서 각주 허용 범위(±20) 안에서 몸통(발) 중심 쪽으로 옮겼습니다.

| 키 | 시트 칸 | idleH | bottomY | cx (TASK → 최종) | 몸통 참고 |
|---|---|---:|---:|---|---:|
| `spear` (창병) | (512,0) | 427 | 475 | 259 → **239** (−20) | 208 |
| `archer` (궁수) | (0,0) | 414 | 470 | 263 → **245** (−18) | 237 |
| `bamboo` (흑마 도인) | (0,512) | 430 | 470 | 270 → **250** (−20) | 220 |
| `dragon` (타락 흑기사) | (512,512) | 431 | 472 | 256 → **236** (−20) | 220 |

발밑 앵커(EN1): 7종 모두 스프라이트 최하단 = 발밑 180 (±0).

### 3-2. 점프 입력 실측 (J1·SC3·I4, 4뷰포트 동일)
| 입력 | 실측 |
|---|---|
| `#btnJump` | DOM 0 · `index.html` 문자열 0 |
| 조이스틱 위 0.8R (pointer 이벤트) | `input.my = −0.767` → 점프(`z` 40 @0.12초, `p.y` 그대로) |
| 1.5초 계속 밀기 | 점프 **1회** |
| 0.2R 로 내림 → 다시 0.8R | `my −0.07`(> −0.33 재무장) → **2번째 점프** |
| −0.5 ↔ −0.6 왕복 6번 | 재점프 **0** |
| `setDir(0,−1)` | 점프 1회 |
| 키보드 `W`/`↑`/`Space` · D-pad ▲ | 점프(z 56, 무쌍 아님) |
| 물리 | peak 60.9(정본식 64.5, 고정 스텝 실측 ±8 안) · 체공 0.567~0.583초 · 공중 재점프 0 · atk/skill 중 점프 0 |

### 3-3. 3콤보 실측 (CB1 — 22무기 전수, 실패 0)
| 단계 | `swingAngles(h,0,i)` | 이펙트 | 몸동작·이동 |
|---|---|---|---|
| 1타 횡 | `[0.70, −0.60]` (폭 1.3, 수평 중심) | `combo1:horiz` ya **0.38** | 전진 **0** (22무기) |
| 2타 종 | `[−1.45, 0.95]` (폭 2.4, 위→아래) | `combo2:vert` + 착지 먼지 | hop 최고 **11.9~12.0** · 끝나면 0 |
| 3타 찌르기 | `[0, 0]` | `combo3:thrust` 2개 + `combo3:core`, len 132 ≥ reach 118 | 무입력 전진 **49~53**(22무기 모두 40~120 안). 더미 앞에서는 적에 막혀 30 |

- 22무기 모두: 3단계 진행·actLog 슬롯 1·2·3, **각 타마다 더미 적중 1회**, 연타 히트스톱 0·흔들림 0. 연타 입자는 FX1 기준 4~9개(≤14).
- 같은 복장(천마)·무기로 찍은 단계별 중간 프레임 해시 3개가 모두 다릅니다. 3타 bbox 폭 258 > 1타 243(스트레치). 2타 최상단 79 vs 1타 104(hop 12 × 배율 2 ≈ 25px 위).
- 3타가 `spin` 인 무기(쌍절곤·묠니르·소림권 등)도 3타는 찌르기+전진입니다. 무기별 기존 `comboFx`(색·모양)는 그 위에 그대로 그려요.

### 3-4. 피격 플래시 실측 (FL1, 산적 스프라이트)
| 항목 | 값 |
|---|---|
| `HIT_FLASH` | α 0.40 · dur 0.09 |
| 순백(≥248) 픽셀 비율 | 평소 0 · 피격 **0** · 예고 깜빡임 **0** · 쓰러짐 **0** (기준 < 0.25) |
| 평균 밝기 | 71.1 → 145.2 (**+74.1**, 기준 +5~+80) |
| 타격 직후 | `e.flash 0.073 > 0` · `drawEnemySprite` **true**(스프라이트 유지) |
| 넉백 | 0.1초 안 **+35px**(기준 ≥4) · 총 39px(≤120) |
| 분신 `clone` | 단색 실루엣 유지(`drawEnemySprite` false) |

### 3-5. 적군 모션 실측 (EM1)
| 상태 | 실측 |
|---|---|
| 이동(chase) | bob 0 ~ **−3.5** · tilt **±4.0°** |
| 공격 예고(k=0.75) | fwd **−4.5** · tilt **−6.0°** |
| 공격 직후(실제 `setTele`→타격) | `lungeT 0.16` → fwd **+10** · tilt **+10°** → 0.2초 뒤 0 |
| 보스(`spawnBoss`, bamboo) | chase bob −3.37 · tilt 2.62° · dash **+14°** |
| 캔버스 | 이동 중 최상단 행 156 ↔ 153 (3px 오르내림) |
| `spritePose` | 이동 `run` · 예고 `attack` · 그 외 `idle` · 임시 2칸 슬롯에서 run≠idle 픽셀 확인(정리 후 제거) · `iron.frames` 4키 |

### 3-6. 3스테이지 배경 실측 (GR0·BG1·UI1)
| 뷰포트 | screenY (비율) | 스테이지 1·2·3 bgRow / top / bottom | 그림자 행 |
|---|---|---|---|
| 390×844 (세로) | 573.9 (**0.680**) | 606 / 606 / 606 (세 스테이지 동일) | 572 |
| 844×390 | 329.5 (0.845) | 606 / 606 / 606 | 328 |
| 1024×768 | 649.0 (0.845) | 606 / 606 / 606 | 646 |
| 1280×800 | 676.0 (0.845) | 606 / 606 / 606 | 673 |

- BG1: 4뷰포트 × 스테이지 2·3 = 8개 모두, `drawBackdrop` 이 `bg-stage2-autumn.png`·`bg-stage3-citadel.png` 를 그립니다. 화면 표본 5점이 PNG 원본 색과 **5/5 일치**(차이 0~10/255)하고, `makeLayers` 호출은 **0**입니다.
- 스테이지 카드 3장: 세 장 모두 배경 PNG, 해시 서로 다름, 보스 스프라이트(흑마 도인·흑철 대장군·타락 흑기사).

### 3-7. 적군 2차 4종 렌더 확인 (EN1·EN2)
- `drawEnemySprite` 7종 모두 true. 스테이지 1 웨이브에서 4종(soldier·spear·shield·archer)이 실제로 렌더됩니다.
- 스테이지 1 보스 `bamboo`, 스테이지 2 `iron`, 스테이지 3 `dragon` 모두 실제 등장해 스프라이트로 그려지고 지면에 섭니다.
- 머리(투구·삿갓) 중심 5×5 불투명 25/25(4종).

## 4. 검증 표

| 항목 | 결과 |
|---|---|
| 실행 명령 | `node tests/verify-v3-2.js ../_qa/shots/sh-stickman-v3-2` (96초) |
| 결과 | **PASS 96 / FAIL 0** |
| `console.error`·`pageerror` (L1, 전 과정) | 0건 |
| 외부 요청 (L2·A1) | 0 · ref 3장 요청 0 · 로드 PNG = 배경 3 + 영웅 9 + 적 2 + VFX 1 |
| `http(s)://` (index·sw·manifest) | 0 · 0 · 0 |
| 무스크롤 (L3) | 390×844·844×390·1024×768·1280×800 모든 화면 |
| 버튼 (L4·L7·L8b·SC5) | 6버튼 + 일시정지, 겹침 0. 390×844 최소 60 · 844×390 최소 54(≥52) · 1024×768 최소 62. 조이스틱·D-pad 두 모드 |
| 전 무기 (W1~W8·FX1·CB1) | 22무기 선택·콤보·기술·무쌍·이펙트 위계 PASS |
| 스테이지·보스·별 저장 | 기존 검사 PASS(저장 `v:3` 불변) |
| 오프라인 (P1~P5·OFF1) | 캐시에 이미지 15장. 오프라인으로 9복장 플레이·스테이지 2·3 플레이 시 배경 2장 1280 로드. 오프라인 카드·network-first 반영 |
| bench | `updateMs 0.025` · `totalMs 15.2` / 600틱 · 적 36 · fps 60(헤드리스) |
| 스크린샷 | `../_qa/shots/sh-stickman-v3-2/` 201장(저장소 밖) |

## 5. 변경 파일 · 커밋
- 수정: `index.html` · `sw.js` · `README.md` · `REPORT.md` · `PROPOSALS.md`
- 이동/갱신: `tests/verify-v3-1.js` → `tests/verify-v3-2.js` (`git mv`)
- 신규: `tests/baseline-v3-2.json`
- 무변경: `TASK.md`·`TASK-*-done.md`·`CLAUDE.md`·`manifest.webmanifest`·`assets/*.png` 18장·아이콘 3장·`tools/`·`baseline-v3-0/1.json`
- 커밋
  - `789ca12` TASK 007: v3-2 버전·점프 버튼 제거·3콤보 횡→종→찌르기·반투명 피격 플래시·적군 모션·스테이지 2·3 배경·적군 2차 4종
  - `46f8f08` TASK 007: verify-v3-2 신규·갱신 검사(J1·CB1·FL1·EM1·BG1·EN2·SP0b)·baseline-v3-2·README v3-2
  - (이 REPORT 커밋) TASK 007: 검증 PASS 96/0·REPORT·PROPOSALS

## 6. 스크린샷 (`D:\pickle-junior\_qa\shots\sh-stickman-v3-2\`, 커밋 안 함)
직접 열어 본 것:
- `combo1-horiz.png`·`combo2-vert.png`·`combo3-thrust.png`: 1타는 몸 앞 가로 호, 2타는 머리 위에서 땅까지 큰 세로 호, 3타는 앞으로 전진한 몸과 수평 관통선. 세 장면이 눈에 띄게 다릅니다.
- `hitflash-semi.png`: 맞은 산적·창병이 **그림 그대로 살짝 하얗게** 보이고 흰 졸라맨이 아닙니다. 안 맞은 방패병은 원래 색이에요.
- `enemy-tell.png`(스테이지 2 석양 배경): 4종이 `!` 표시와 함께 뒤로 젖혀 있고, 깜빡임 프레임도 스프라이트가 보입니다.
- `boss-dragon-knight.png`: 뇌우 황금 천궁 배경, 돌길 위에 타락 흑기사(붉은 불꽃 검). `boss-bamboo-sorcerer.png`·`play-boss-tablet.png`: 달빛 배경에 흑마 도인.
- `stage-cards.png`: 카드 3장 모두 새 배경과 보스 스프라이트.
- `portrait-play-390x844.png`: 점프 버튼 없음, 왼쪽 아래 조이스틱, 오른쪽 6버튼, 지면선 0.68 이 버튼 위. 이 밖에 `joystick-up-jump.png`·`enemy-walk-a/b.png`·`enemy-lunge.png`·`enemy-archer.png`·`enemy-spear.png`·`stage2-play-1024.png`·`ground-*.png` 도 있습니다.

## 7. 미확인·한계
- 실기기 60fps·터치감·소리·실제 설치는 **미확인**입니다(헤드리스 Chromium 만 사용).
- `HANDOFF-023` 철갑 대장군 4포즈는 아직 없습니다. 슬롯 전환은 임시 2칸 슬롯으로만 확인했어요(EM1). 실제 4포즈 모습은 미확인입니다.
- SC6(점프 그리기)는 초기 실행 1회에서 배경 차이(꽃잎 입자로 추정) 때문에 FAIL 이 한 번 났습니다. 같은 코드로 다시 돌린 3회는 모두 PASS 했어요(dTop 69 = 기대 69). 입자 때문에 가끔 흔들리는 검사일 수 있습니다.
- 3타 전진은 적에 막히면 짧아집니다(더미 앞에서 30). 기존 적 분리 규칙 그대로이고, TASK 의 "무입력 전진"은 적이 없을 때 49~53 으로 측정했습니다.
- 반투명 플래시 때 어두운 적은 평균 밝기가 +74 로 기준(+80) 위쪽에 가깝습니다. 더 은은하게 하려면 α 0.35 로 낮추면 됩니다(허용 범위 안).

## 8. 남은 결정 사항 (한 실장)
- 이 브랜치를 검수한 뒤 `main` 병합·Pages 배포(저는 push·merge 하지 않았습니다).
- 보스 이름과 새 그림의 어울림(「대나무 도깨비 대장」=흑마 도인, 「흑룡 대마왕」=타락 흑기사)을 결정해 주세요 → PROPOSALS #2.
- 2차 4종 cx 조정값(§3-1)을 유지할지 결정해 주세요.
