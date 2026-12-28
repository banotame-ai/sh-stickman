# REPORT — TASK 006 · 졸라맨 무쌍 `v3-1`

브랜치 `claude/task-e07036f` (기준 `e07036f` TASK 006 발주) · **`main` push 안 함**(push는 자동워커 몫)

## 1. 요약
- 신규 PNG 8장을 표 3개에 모두 넣었습니다. **영웅 복장 9/9가 전부 일러스트 스프라이트**이고(`huashan` ← `sprite-hwasan.png`), **적군 4종**(산적·흑의 자객·갑옷 보병·흑철 대장군 보스)과 **기술·무쌍 VFX 5종**이 실제 화면에 합성됩니다.
- 이동 방식을 **정통 횡스크롤 + 점프**로 바꿨습니다. `GROUND.half=0`이라 모든 개체의 y가 `GROUND_Y` 하나입니다. 좌우 달리기(240), 점프(`JUMP {v0:440,g:1500}`), 공중 연타·기술·대시·무쌍이 됩니다. 점프는 `#btnJump`·조이스틱 위(1회 래치)·D-pad ▲·`W/↑/Space`로 하고, 무쌍 키는 `O`로 옮겼습니다.
- 세로 폰(`ch ≥ cw×1.25`)은 지면선을 **0.68**로 올리고, 배경 배율·위치(`moonBgGeom`)도 같이 맞췄습니다(390×844 지면 573.9px, 버튼 위끝 670px). 무쌍 컷인 중에는 `#smallBanner`·`#toast`를 숨기고 **컷인이 끝난 뒤 최신 1건**을 보여 줍니다.
- `node tests/verify-v3-1.js ../_qa/shots/sh-stickman-v3-1` → **PASS 89 / FAIL 0**(v3-0 77검사 갱신 + v3-1 신규 12검사). `console.error`·`pageerror` 0, 외부 요청 0, `bench(600)` `updateMs` 0.017ms.

## 2. 요청 대응표

| TASK.md 항목 | 결과 | 상태 |
|---|---|---|
| §0 여덟 줄 ①~⑧ | 아래 §1~§7로 모두 반영, 검증 FAIL 0 | 완료 |
| §1 버전 범프 | `APP_VER='v3-1'` · 배지 4곳 · `CACHE_NAME='sh-stickman-v3-1'` · PRECACHE 신규 8장 한 줄씩 → 이미지 12장 · manifest 무변경 · README 갱신 · `git mv verify-v3-0.js → verify-v3-1.js` · `baseline-v3-1.json` 신규(`baseline-v3-0.json` 보존) | 완료 |
| §2 영웅 9/9 | `SPRITE_OUTFITS` 6줄 정본 스니펫 그대로(기존 3줄 무변경) · `DEFAULT_OUTFIT`/`TITLE_SPRITE_OUTFIT` = `cheonma` 유지 · 패널 순서 유지 · 9카드 전부 스프라이트 | 완료 |
| §3 적군 4종 | `SPRITE_ENEMIES` 4줄(4포즈 키 모두 같은 칸) · `archer`·`bamboo`·`dragon`은 기존 폴백(색조 변조 안 함) · 흰 점멸·단색·분신은 `drawEnemySprite` 자체에서 false(흰 실루엣) | 완료 |
| §4 VFX 5종 | `SPRITE_VFX` 5줄(`skill1`만 `source-over`) · `combo` 비움 · 호출 지점 그대로(무쌍 시작도 `vfxSlotFx`로 통일, 태그 `vsprite:musou`) · 텍스처 fx는 등급 예산 밖에서 생성해 절차 VFX 수치(FX1) 유지 · 왼쪽(π)은 거꾸로 회전하지 않고 좌우 반전 | 완료 |
| §5 횡스크롤+점프 | §5-1 `clampGroundY`=지면선 · `my` 이동 제거 · 대시 `dvy=0` · 스킬·연타·무쌍 시작 때 `p.y=GROUND_Y` 고정 / §5-2 `autoAim` 좌우 전용, `p.dir`∈{0,π} · `#btnJump` · 키맵 · 도움말 문구 / §5-3 `JUMP`·`p.z/vz/bufJump/stickUp` · `pressJump` · 공중 재점프·공격 캔슬 없음 / §5-4 `drawFigure o.z`(그림자 지면·몸만 위) · 트레일·`follow` fx·오라·패리 호에 `-p.z` · 착지/도약 먼지(예산 밖 소량) / §5-5 `__game.pressJump`·`JUMP` | 완료 |
| §6-1 세로 폰 지면선 | `GROUND.screenFracPortrait 0.68` · `isPortraitScreen` · `groundScreenY` · `moonBgGeom` 정본식 · `getGround().portrait`/`screenFrac` | 완료 |
| §6-2 컷인 중 토스트 | 컷인 시작 시 떠 있던 소형 배너는 숨긴 뒤 지연 큐에 넣고, 컷인 중 들어온 소형 배너는 최신 1건만 남김 → 컷인 종료 프레임에 표시 · `#toast` 숨김 · (추가) 큰 `#banner`도 컷인 중에는 숨기고 종료 뒤 표시 | 완료 |
| §7 회귀 0 | 데이터 불변(S2·S5·O1·G4 PASS) · v3-0 검사 전부 PASS(기대값은 §7대로 갱신) | 완료 |
| §8 verify-v3-1 | V0·SP0·SP5·SP6·EN1·VFX1·SC1~SC6·UI1·UI2·REG 전부 구현 · FAIL 0 · 스크린샷 목록 생성 | 완료 |
| §9 파일 | 아래 §5 | 완료 |
| §10 마일스톤 | 단계별 커밋 4개(아래 §5) | 완료 |
| §11~§13 Git·금지·마무리 | `TASK.md`·`TASK-*-done.md`·`CLAUDE.md`·`assets/*.png`·manifest 무변경(V0 `git diff` 확인) · v3-2 자산 미참조 · `git status` 깨끗 | 완료 |

## 3. 렌더·동작 실측

**9복장 스프라이트 (SP1·SP5·SP6)**
| 항목 | 결과 |
|---|---|
| `SPRITE_OUTFITS` 키 | `arthur,basic,cheonma,gilgamesh,huashan,lancelot,lionheart,shaolin,wukong` (`hwasan` 키 없음) |
| `drawHeroSprite` | 9/9 true |
| 플레이 `drawPlayer` 해시 · 영웅 `drawFigure` 해시 · 복장 카드 해시 | 각 9개 모두 서로 다름 · `baseline-v3-1.json`과 동일 |
| 크로마 초록(g>r+25 && g>b+25) | 9종 모두 0 |
| 머리 구멍(신규 6종 idle 머리 중심부 143점 alpha0) | 0/143 × 6 |
| 신규 6종 4포즈 | 6종 모두 `idle,run,attack,musou` 전환 · 해시 4개 다름 · 달리기 바운스 · 발바닥 대역 픽셀 있음(붕 뜸 0) · 무쌍 오라 있음. lionheart 무쌍은 불꽃 고리가 발 아래로 약 10 world px 뻗음(TASK §2-2 ★ 정상, `hero-lionheart-musou.png`에서 발은 지면) |

**적군 4종 (EN1)**: 4키 frames 같은 칸 · `drawEnemySprite` soldier/spear/shield/iron true · archer/bamboo/dragon false(폴백) · white/color/clone false · 발밑 앵커 행 180/180/180/180(기대 180) · 스테이지 1 웨이브에서 soldier·spear·shield 실제 렌더 · 적 y===GROUND_Y · 스테이지 2 보스 `iron` 렌더·지면.

**VFX 5종 (VFX1)**
| 키 | blend | 회색 바탕 변화 픽셀 | fxLog |
|---|---|---:|---|
| skill1 먹선 검기 | source-over | 11,398 (어두워진 픽셀 10,702 · lighter였다면 0) | `vsprite:skill1` ✓ |
| skill2 매화 폭풍 | lighter | 14,669 | ✓ |
| skill3 성광 기둥 | lighter | 7,604 | ✓ |
| musou 천마 흑염 | lighter | 17,176 | ✓ |
| musou-finish 화염 고리 | lighter | 9,179 | ✓ |
FX1(22무기 이펙트 위계: 연타 < 기술1 < 2 < 3 ≪ 무쌍, 파티클·히트스톱·흔들림·줌) PASS — v3-0 기준 그대로.

**횡스크롤·점프 (SC1~SC6, GR2)**
| 항목 | 실측 |
|---|---|
| 좌우 달리기 0.3초 | +72 / −72 px (기대 72) · 벽 clamp 14 / W−14 |
| 대각(0.6,0.8)·아래 입력 1초 | p.y 변화 0 · x만 이동 · 아래 입력은 점프 아님 |
| 점프 vz(첫 틱 후) | 415 (440 − 1500/60) |
| 0.30초 z · 최고점 | 60.8 · 60.9 (해석값 64.5. 정본 코드 `vz-=g·dt; z+=vz·dt` 고정 스텝 오차 ≈ v0·dt/2 = 3.7) |
| 체공 | 0.583초 (기대 0.587±0.06) · 착지 z=0·vz=0 |
| 점프 중 p.y | GROUND_Y 불변(이탈 0틱) |
| 재점프 | 공중 불가 · 착지 후 가능 · 조이스틱 위 유지 2.5초 = 점프 1회 · 내렸다 올리면 다시 · atk/skill 중 불가 |
| 공중 베기 / 공중 기술 | state atk, z 25→40 유지, 지면 더미 1타 / state skill, z 35, 7타(칠매검) · 착지 후 idle |
| 웨이브 20마리+3초 추격 · 골드 · 보스 | y===GROUND_Y 이탈 0 · 보스 좌우 435px 스폰 |
| 그리기(1024×768, zoom 1.15) | z 60에서 몸 최상단 69px 위(기대 69) · 지면선 ±3px 그림자 249px(지면일 때 473 → 축소·옅어짐) · 착지 후 하단 657 복귀 |

**4뷰포트 지면 (GR0·GR1·UI1)**
| 뷰포트 | portrait | screenY | 비율 | bgRow(top/bottom) | 그림자 행 | 비고 |
|---|---|---:|---:|---|---:|---|
| 390×844 | true | 573.9 | 0.68 | 606 (606/606) | 572 | `#right` 위끝 670 · `#stick` 694 · `#btnJump` 618 · 머리 510.9 > `#hudL` 아래 111 |
| 844×390 | false | 329.5 | 0.845 | 606 | 328 | v3-0과 같음 |
| 1024×768 | false | 649 | 0.845 | 606 | 646 | v3-0과 같음 |
| 1280×800 | false | 676 | 0.845 | 606 | 673 | v3-0과 같음 |
스테이지 2·3: `floorTop ≤ bandTop`, `bandBottom ≤ ch`(4뷰포트×2) PASS.

**`#btnJump` 배치 (SC5)**: 조이스틱 모드에서 390×844는 조이스틱 위(6,618), 844×390·1024×768·1280×800은 조이스틱 오른쪽. D-pad 모드도 4뷰포트 모두 뷰포트 안. 크기 60~64px, 7버튼·`#hudL`·`#stick`/`#dpad`·`#right` 교차 0, hit OK, 무스크롤, 누르면 z 56(0.2초).

**컷인 토스트 (UI2)**: 레벨업 → `#smallBanner.on`「Lv.2! 기술 2가 열렸어요!」 → 무쌍 컷인 중 `on` 없음·opacity 0 → 컷인 중 2건 → 종료 뒤「두 번째 안내」1건만 → 레벨업 문구만 있던 경우 종료 뒤 그 문구 다시 표시 → 컷인 밖에서는 즉시 표시.

## 4. 검증 표

실행 명령:
```
node tests/verify-v3-1.js ../_qa/shots/sh-stickman-v3-1 --baseline-v3   # baseline-v3-1.json 측정(1회)
node tests/verify-v3-1.js ../_qa/shots/sh-stickman-v3-1                 # PASS 89 / FAIL 0 (92초)
```

| 항목 | 결과 |
|---|---|
| 390×844 · 844×390 · 1024×768 · 1280×800 `console.error`·`pageerror` | 0건 (L1) |
| 외부 요청 · `http(s)://` in index/sw/manifest | 0 · 0/0/0 (L2·S1·V0) |
| 무스크롤 · 버튼 크기/겹침 | 4뷰포트 PASS (L3·L4·L7·L8·L8b·SC5) — 플레이 버튼 7개 |
| 22무기 콤보·66기술·22무쌍·보법·특수동작 | W1~W8·I6·I7 PASS |
| 스테이지·보스 3·별/해금·골드·상점·레벨·기술 해금 | G1~G8·EC1~3·SH1~3·SK1~2 PASS |
| 저장 `v:3` · 마이그레이션 | G6·EC3·DF1 PASS |
| 오프라인 S1/S2 · SW 캐시 | P1(이미지 12장 캐시) · P2 · OFF1(9복장+적·VFX 시트 캐시 1024, 실패 0) · P3 오프라인 카드 · P4 network-first PASS |
| PNG 로드 | 고유 12장 = bg 1 + 영웅 9 + 적 1 + VFX 1 (같은 시트는 Image 1개로 공유). ref 3장 요청 0. TASK §7의 "11 PNG"는 bg를 빼고 센 수로 보이며, 실측은 bg 포함 12 |
| 에셋 무결성(SP0) | 11장 바이트·SHA-256 일치 · 1024² RGBA · alpha0 RGB≠0 0 · g>max(r,b)+25 0 · 테두리 alpha>10 개수 lionheart 58(2+56) · gilgamesh 7(2+5) · enemies 3 · vfx 10(5+5) · 나머지 0 — 사분면 4변 합산(모서리 중복 포함)이 TASK §2-4 표와 정확히 일치 |
| bench(600) | `updateMs` 0.017 · 적 36 · 파티클 최대 800 · fps 60(헤드리스) |

## 5. 변경 파일 · 커밋
- 수정: `index.html` · `sw.js` · `README.md` · `REPORT.md` · `PROPOSALS.md`
- 이동/갱신: `tests/verify-v3-0.js` → `tests/verify-v3-1.js`
- 신규: `tests/baseline-v3-1.json`
- 무변경: `TASK.md` · `TASK-*-done.md` · `CLAUDE.md` · `manifest.webmanifest` · `assets/*.png` · 아이콘 · `tools/` · `tests/baseline-v3-0.json`

| 커밋 | 메시지 |
|---|---|
| `6f84d31` | TASK 006: v3-1 버전·PRECACHE 12장·영웅 9복장·적 4종·VFX 5종 슬롯·횡스크롤+점프·세로 지면선·컷인 배너 지연 |
| `c6f6f43` | TASK 006: 검증 스크립트 v3-1 갱신(SP5·SP6·EN1·VFX1·SC1~6·UI1·UI2)·baseline-v3-1·적 흰실루엣 가드·배너 재큐 |
| `ceeebf6` | TASK 006: 컷인 중 큰 배너도 지연·README v3-1·검증 PASS 89/0 |
| (이 커밋) | TASK 006: 검증 PASS·REPORT·PROPOSALS |

**결정과 이유**
- 같은 시트를 쓰는 적 4키·VFX 5키가 Image를 하나만 쓰도록 `loadSlot`에 src 캐시(`SLOT_IMG`)를 두었습니다. 요청·디코드 중복을 없애기 위해서입니다.
- VFX 텍스처는 등급 연출 예산(`FX_BUDGET`) 밖에서 생성합니다. 텍스처 1개가 기술1·2의 절차 fx 슬롯을 먹어 위계 수치가 줄지 않게 하려는 것입니다.
- 공격·기술·무쌍 시작 때 `p.y=GROUND_Y`로 맞춥니다. 발사점·착탄점이 같은 틱 안에서 지면 밖에 생기지 않게 하는 방어 코드입니다.
- 큰 배너도 컷인 중에 미뤘습니다. TASK는 소형 배너·토스트만 요구했지만, "웨이브 클리어!" 같은 큰 배너도 컷인을 가려서 같은 큐 방식으로 처리했습니다(컷인 밖 동작은 v3-0과 같음).
- 테스트 갱신: v3-0의 W3·W6는 `p.y=700`(스테이지 1 지면 650)을 직접 넣었습니다. 단일 지면에서는 이 값이 항상 지면선으로 바뀌므로 `G.ground.y`로 고쳤습니다. SP10은 진짜 `soldier` 슬롯을 덮어쓰지 않도록 임시 키를 `archer`로 바꿨습니다.

## 6. 스크린샷 (저장소 밖 `../_qa/shots/sh-stickman-v3-1/`, 커밋 안 함)
직접 열어 확인한 것:
- `portrait-play-390x844.png`: 천마 영웅·산적이 지면(573px) 위에 서 있고, 점프 버튼·조이스틱·7버튼 위로 몸과 그림자가 모두 보입니다. 배경 돌길이 지면과 맞습니다.
- `jump-air.png`: 영웅이 공중에 있고 그림자는 지면에 옅게 남아 있습니다.
- `skill1-ink.png`: 검은 먹선 초승달 검기가 영웅 앞에 보입니다(가산이었다면 안 보였을 장면).
- `musou-cutin-1024.png`: 컷인과 천마 흑염이 보이고 `Lv.` 문구는 없습니다.
- `outfits-panel.png`: 9카드 전부 스프라이트입니다.
- `boss-iron.png`: 흑철 대장군 스프라이트가 지면 위에 있고 보스 HP 바가 보입니다.
- `hero-lionheart-musou.png`: 발은 지면에 있고 불꽃은 발 아래까지 퍼집니다.

그 밖에 생성된 것: `title-tablet.png`·`sprite-title.png`·`hero-<6종>-<4포즈>.png`·`enemies-soldier/spear/shield.png`·`skill2-plum.png`·`skill3-pillar.png`·`musou-flame.png`·`musou-finish-ring.png`·`ground-<4뷰포트>.png`·`stage2-ground-1024x768.png` 등.

## 7. 미확인·한계
- 실기기 60fps·터치감·소리·실제 홈 화면 설치는 미확인입니다(헤드리스 Chromium만 사용).
- 세로 폰 **D-pad 모드**: D-pad가 `#right`와 겹치지 않게 위로 올라가는 v3-0 동작 때문에 D-pad와 점프 버튼이 지면선(573px)보다 위에 있습니다. 기본 조이스틱 모드는 문제없습니다(PROPOSALS 1).
- `skill1-ink.png`·`jump-air.png`에 보이는 "칠매검"·"스테이지 1" 배너는 테스트가 실시간 1초 안에 연속 실행되어 남은 것입니다. 실제 플레이에서는 1초 뒤 사라집니다.
- 저장소 루트의 빈 폴더 `--baseline-v3/`는 이번 작업 전(12-28 22:14)부터 있던 미추적 빈 디렉터리입니다. 삭제 지시가 없어 그대로 두었습니다(git에는 잡히지 않음).

## 8. 남은 결정 사항 (한 실장)
- 이 브랜치 검수 → `main` 병합·Pages 배포(저는 push하지 않았습니다).
- 기본 복장을 `basic`으로 되돌릴지 보스 결정(지금은 `cheonma` 유지).
- v3-2: 스테이지 2·3 배경·적군 2차 시트 투입 시 `archer`·`bamboo`·`dragon` 스프라이트 연결.
