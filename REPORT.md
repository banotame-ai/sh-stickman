# REPORT — TASK 008 · 졸라맨 무쌍 `v3-3`

브랜치 `claude/task-0cc3bd0` (`origin/main` `0cc3bd0` 에서 시작) · **push 하지 않았음**(자동워커 몫)

## 1. 요약

- v3-2 위에 **상점 두 구역(보유 위·싼 순 아래)+고화질 무기 아이콘 12종**, **기본 복장 `basic`+무기 연동 자동 복장**, **예비→돌진·잔상→히트스톱·반동 타격 모션**, **발밑 이펙트**, **4포즈 적·보스 5종**, **고화질 VFX 4종**, **타이틀 키아트**를 모두 넣었습니다.
- `tests/verify-v3-3.js`(v3-2 스크립트를 `git mv`) 실행 결과 **PASS 103 / FAIL 0** · `console.error`·`pageerror` 0 · 외부 요청 0 · 4뷰포트 무스크롤.
- 작업 중 실제 버그 2건을 찾아 고쳤습니다: ① 복장 패널을 **열기만 해도** `selectOutfit(SAVE.outfit)` 이 불려 자동 복장이 꺼지던 문제 → 강조만 동기화 ② `{}` 세이브가 자동 복장(`shaolin`)으로 시작하던 문제 → 새 저장처럼 `basic`.
- TASK §1~§8 전부 완료, 정본 데이터(무기 22·복장 9·스테이지·적·가격) 변경 0, `assets/*` 무변경.

## 2. 요청 대응표

| TASK.md 항목 | 결과 | 상태 |
|---|---|---|
| §1 버전 범프 | `APP_VER='v3-3'`·배지 4곳·`CACHE_NAME='sh-stickman-v3-3'`·PRECACHE 이미지 **34장**(신규 19줄)·README v3-3·`git mv verify-v3-2→v3-3`·`baseline-v3-3.json` 신규(v3-2/1/0 보존) | 완료 |
| §2 상점 두 구역·아이콘 | `getShopSections`·`#shopOwned`/`#shopUnowned`·`.ssecT` 제목·개수·`.sempty`·appendChild 재배치·`getShopCatalog().sec`·`WEAPON_ICON`/`WICON`/`drawWeaponVisual`(상점 112×80·카드 168×120) | 완료 |
| §3 기본 basic·자동 복장 | `DEFAULT_OUTFIT='basic'`·`WEAPON_OUTFIT`·`outfitForWeapon`·`applyAutoOutfit`·`setOutfitAuto`·`selectWeapon`/`buyWeapon` 자동·`selectOutfit` 수동·`loadSave` 이전표·`#oAuto` 카드·basic 먼저·안내 문구 | 완료 |
| §4 타격 모션 | `ATK_MOTION`·`atkBodyPose`·`doSwingHit` 명중 수 반환→명중 시 `addHitstop(50)`·`sw.recoil`·`sw.ghosts` 3장(`atk:ghost`)·`drawFx case 'ghost'`(accent 실루엣·lighter)·`playerWeaponAng` 예비 a[0] 정지 | 완료 |
| §5 발밑 이펙트 | `MOVE_FX`·run 먼지/스파크/고스트·dash 먼지/스파크·점프 이륙/착지 충격파 링(`jump:takeoff`/`jump:land`)·`jump:debris`·바운스 2.6·기울임 ±0.05·walk 16 | 완료 |
| §6 4포즈 적 5종 | `SPRITE_ENEMIES` 5줄 교체(표 값 그대로, ±조정 없음)·`enemySpritePose`·`musouT`(보스 패턴 0.45초)·shield/bamboo 유지 | 완료 |
| §7 고화질 VFX 4종 | `SPRITE_VFX` +4키·`VFX_THEME`(slin·greatsword·huashan·wudang)·기술3/무쌍 시작 키 교체 | 완료 |
| §8 타이틀 키아트 | `#titleKeyart`·`.art` 클래스·로고/절차 배경/타이틀 영웅 미표시(꽃잎만)·가로 하단 1줄/세로 하단 세로 배치·로드 실패 시 기존 폴백 | 완료 |
| §9 회귀 0 | v3-2 검사 전부 유지(기대값만 §9 대로 갱신) | 완료 |
| §10 verify-v3-3 | 신규 `SP0c`·`SH4`·`DF2`·`CB2`·`MOVE1`·`EN3`·`VFX2`·`T1` + 갱신 `V0`·`S3`·`SP0`·`SP0b`·`SP3`·`SP10`·`EN1`·`EN2`·`CB1`·`FX1`·`G6`·`EC3`·`DF1`·`O4`·`L5`·`P1`·`P2`·`VFX1` | 완료 |
| §11 파일 | 아래 5절 | 완료 |
| §12 마일스톤 커밋 | 5회 커밋(아래) | 완료 |
| §13 Git | `main` push·merge 0, `TASK*.md`·`CLAUDE.md`·`assets/*` 무변경 | 완료 |
| §14 금지 사항 | 데이터 변경 0·새 무기/복장 0·`sprite-basic.png` 무변경·외부 URL 0 | 완료 |
| §15 마무리 확인 | FAIL 0 · 스크린샷 눈 확인(6절) · `git status` 깨끗 | 완료 |

## 3. 핵심 실측

### 3-1. 상점 두 구역 (새 저장 · `SH4`)
- `owned`: `slin`(장착 중) → `huashan` · 제목 `👑 내 보유 무기 (2)`
- `shop`(가격 오름차순, 동가는 원래 순서): cheongseong 80 · sonlimgwon 90 · emei 100 · jeomchang 100 · sonlimgak 110 · wudang 120 · sonlimjang 130 · kunlun 200 · jongnam 200 · nunchaku 220 · kongdong 240 · cheongryongdo 260 · cheonma 300 · yeouibong 320 · knightsword 450 · rapier 480 · arondight 500 · greatsword 600 · ea 650 · battleaxe 700 — §2-2 와 **정확히 같음**(데이터·DOM 둘 다)
- 송풍검법 구매 → 상단 맨 위 이동 · 매화검법 장착 → 맨 위 · `grantAllWeapons(3)` → 22/0 + `.sempty` · `.sitem` 합계 22 유지

### 3-2. 고화질 아이콘 12종
- `WICON` 12/12 로드(256×256) · `drawWeaponVisual` **true 12 / false 10**(slin·emei·kunlun·cheongseong·jeomchang·kongdong·jongnam·sonlimgwon·sonlimgak·sonlimjang = 벡터 폴백) · PNG 12종 캔버스 해시 ≠ 벡터 12/12
- 결정: 아이콘이 늦게 로드되면 `onload` 마다 다시 그리지 않고 30ms 디바운스로 카드·상점을 한 번 재생성(`UI.shopBuilt=false`).

### 3-3. 복장 자동 매핑·이전 (`DF2`)
- 장착/구매 연쇄 실측: `huashan=huashan slin=shaolin knightsword=arthur arondight=lancelot greatsword=lionheart ea=gilgamesh cheonma=cheonma yeouibong=wukong sonlimgwon=shaolin wudang=basic` → 수동 `cheonma`(자동 꺼짐) → 새로고침 후 `cheonma,false` 유지 → `setOutfitAuto(true)` → `basic`(현재 wudang) → 엑스칼리버 장착 → `arthur`, 자동 카드 `켜짐 — 현재: 아더왕 갑옷`
- `outfitForWeapon` 22종: 매핑 11 · basic 11
- 이전표: 저장 없음 `basic,false` · v3 cheonma(무기 huashan) `huashan,true` · v3 basic(slin) `shaolin,true` · v3 gilgamesh `gilgamesh,false` · v2 basic(cheonma) `cheonma,true` · v2 arthur `arthur,false` · 깨진 JSON `basic,false` · `{}` `basic,false` · v1(huashan, outfit 없음) `huashan,true`
- 패널 순서: `__auto(🔁 무기 연동 자동)`, `basic`, huashan, shaolin, cheonma, wukong, arthur, lancelot, lionheart, gilgamesh
- `sprite-basic.png` SHA-256 정본 그대로(흰 도복·남색 트림)

### 3-4. 타격 모션 (`CB2`·`CB1`·`FX1`)
| 단계 | windup(t=25ms) fwd/rot/sx/sy | strike(hitT−5ms) fwd/rot/sx/sy | recoil(hitT+40ms) fwd/rot |
|---|---|---|---|
| 1타 횡 | −3.5 / −0.10 / 1.02 / 0.965 | 9.99 / 0.26 / 1.10 / 0.94 | −3.12 / −0.055 |
| 2타 종 | −4.0 / −0.12 / 1.015 / 0.95 | 7.99 / 0.30 / 1.12 / 0.92 | −3.37 / −0.067 |
| 3타 찌르기 | −4.5 / −0.08 / 1.01 / 0.975 | 15.98 / 0.22 / 1.16 / 0.92 | (recoil 음수) |
- 실제 G(매화검법): 첫 프레임 t=0.017 · 예비 중 무기각 = a[0] · 명중 순간 a[1] · **히트스톱 50ms → step(0.07) 뒤 0** · `recoil=true` · 허공 스윙 히트스톱 0·`recoil=false` · 고스트 스윙당 **3장**(`atk:ghost`) · 대기/예비/돌진/반동 캔버스 해시 4개 서로 다름
- 22무기 전수(CB1): 3단계 모두 더미 적중·actLog 1·2·3·**명중 hs 50 / 허공 0**·흔들림 0·3타 전진 49~52(무입력)
- FX1: 연타 입자 4~9 · fx 4~5(고스트 제외) · hs 50 · shake 0 — 기술1(hs 45)·기술2(80)·기술3(150)·무쌍(160) 위계 그대로
- 판정 시점 `sw.dur*0.35`·shape·대미지·사거리·arc·kb·dmgMul 무변경

### 3-5. 발밑 이펙트 (`MOVE1`)
- 달리기 1초: `run:dust` 10 · `run:spark` 7 · `run:ghost` 5 · walk 증가 16.0/s · 런 중 최대 입자 13(≤40)
- 대시: `dash:dust` 5 · `dash:spark` 5 · `afterimage` 5
- 점프: `jump:takeoff` 링 1 · 이륙 입자 5 · 착지 `jump:land` 링 1(링 y=650 = 지면 p.y) · 착지 입자 11(먼지 8 + 파편 3)
- run 바운스: 스프라이트 최상단 행 4.5 world px 오르내림(바운스 2.6 + 기울임)
- 결정: 충격파 링은 땅에 퍼지게 `flat:0.32` 타원으로 그림(`fx ring` 에 선택 필드 추가, 다른 링은 그대로). 공중(`p.z>0`)에서는 달리기 먼지 생략.

### 3-6. 4포즈 적·보스 (`EN3`·`EN1`)
- `SPRITE_ENEMIES` 최종 값 = TASK §6-1 스니펫 그대로(±조정 없음). 5종 모두 idle(0,0)·run(512,0)·attack(0,512)·musou(512,512), 4포즈 해시 4개 다름, 발밑 앵커 ±4 유지
- `enemySpritePose` 단위: tell→attack · lungeT→musou · 이동→run · 그 외→idle · 보스 musouT→musou · 일반 적 musouT 무시
- 실제 플레이 관찰 포즈: soldier/spear/archer `attack,idle,musou,run` · iron `attack,musou,run` · dragon `attack,idle,musou,run` · `bossExec` 직후 `musouT=0.45`·포즈 musou → 0.5초 뒤 0
- shield·bamboo 단일 칸 유지 · `spriteSlots().enemies` 7

### 3-7. 고화질 VFX 4종 (`VFX2`)
- fxLog: slin `vsprite:vfx-dragon`(기술3·무쌍) · greatsword `vfx-tiger` · huashan `vfx-tang` · wudang `vfx-taiji` · cheonma 는 `vsprite:skill3`·`vsprite:musou` 그대로
- 4키 모두 로드, taiji 만 `source-over`, 회색 바탕 픽셀 변화 46,922px

### 3-8. 타이틀 키아트 4뷰포트 (`T1`)
| 뷰포트 | 버튼 배치 | 버튼 윗변 | 기준 |
|---|---|---|---|
| 1024×768 | 하단 1줄 5개(56px 높이) | 696 | > 614(0.80) |
| 844×390 | 하단 1줄 5개(48px, 13px 글씨) | ≥ 327 | > 312 |
| 1280×800 | 하단 1줄 5개 | 728 | > 640 |
| 390×844 | 키아트(상단 390×219) 아래 세로 배치 | 568 | > 523(0.62) · ≥ 219 |
- 모든 뷰포트: `naturalWidth 1280`·`object-fit:cover`·`.art`·`.tleft` 숨김·타이틀 영웅/절차 배경 그리기 0회·겹침 0·hit·무스크롤·≥44px

## 4. 검증 표

| 항목 | 결과 |
|---|---|
| 실행 명령 | `node tests/verify-v3-3.js ../_qa/shots/sh-stickman-v3-3` |
| 결과 | **PASS 103 / FAIL 0** (114초) |
| console.error · pageerror | 0 (L1, 전 과정) |
| 외부 요청 · `http(s)://` | 0 · index/sw/manifest 0건 (L2·A1·S1) |
| 4뷰포트 무스크롤·버튼 크기·겹침 | 390×844·844×390·1024×768·1280×800 PASS (L3·L4·L8·SH1·T1) |
| 22무기 3콤보·기술·무쌍 | PASS (CB1·W*·FX1) |
| 스테이지·보스·별 저장 | PASS (G*·EC*) |
| 오프라인 | SW 캐시 이미지 34 · 오프라인 새로고침 타이틀 · 신규 19장 오프라인 로드 · 키아트 표시 · 9복장 플레이 (P1·P2·OFF1·P3·P4) |
| 벤치 | `bench(600)` updateMs 0.033ms · 헤드리스 fps 60 (G7) |
| 기준 해시 | `node tests/verify-v3-3.js <폴더> --baseline-v3` → `tests/baseline-v3-3.json` |

## 5. 변경 파일 · 커밋

- 수정: `index.html` · `sw.js` · `README.md` · `REPORT.md` · `PROPOSALS.md`
- 이동: `tests/verify-v3-2.js` → `tests/verify-v3-3.js`(수정 포함) · 신규: `tests/baseline-v3-3.json`
- 불변: `TASK.md`·`TASK-*-done.md`·`CLAUDE.md`·`manifest.webmanifest`·`assets/*`(37장)·아이콘 3·`tools/`·`tests/baseline-v3-0/1/2.json`

| 커밋 | 내용 |
|---|---|
| `2e838b5` | 상점·아이콘·기본 basic+자동 복장·타격 모션·발밑·4포즈·VFX·타이틀 (앱 본체) |
| `eb19695` | verify-v3-3 신규·갱신 검사·baseline-v3-3·`{}` 세이브 basic |
| `56bf92f` | README v3-3·기대값 정리 |
| `a2aa1d1` | 복장 패널 열기 시 자동 꺼짐 버그 수정·DF2 회귀 |
| (마지막) | 검사 이름 v3-3 기준 정리·REPORT·PROPOSALS (재실행 PASS 103 / FAIL 0) |

## 6. 스크린샷 (저장소 밖 `../_qa/shots/sh-stickman-v3-3/`, 231장)

직접 열어 본 것:
- `title-1024.png`·`title-844x390.png`·`title-390x844.png` — 키아트 전체(골든 로고·붉은 달·3인방), 버튼은 가로에선 아래 띠 한 줄, 세로 폰에선 키아트 아래. 얼굴·로고 가림 0, 절차 달/세로 무늬 없음.
- `shop-two-sections.png` — 위 「👑 내 보유 무기 (2)」 달마검법(장착 중)·매화검법, 아래 「🛒 무기 상점 (20)」 80→90→100… 순.
- `outfit-panel-auto.png` — 맨 앞 `🔁 무기 연동 자동 · 켜짐 — 현재: 아더왕 갑옷`, 이어 기본 무협 도복부터 9장, 하단 회색 안내 한 줄.
- `atk-strike-3.png` — 3타 찌르기 순간 몸이 앞으로 기울고 매화 참격, `jump-land-ring.png` — 발밑 흰 타원 충격파.
- `enemy-4pose-soldier.png`·`boss-4pose-dragon.png` — idle·run·attack·musou 4포즈 모두 다른 그림, 초록 테두리 없음.
- `vfx-taiji.png` — 태극검법 기술3에 흑백 태극진.
- 그 밖에 `shop-owned-1024.png`·`weapon-cards-icons.png`·`start-basic-1024.png`·`auto-outfit-arthur.png`·`atk-windup/strike/recoil-1~3.png`·`run-dust.png`·`dash-trail.png`·`vfx-dragon/tiger/tang.png`·`boss-4pose-iron.png`·`enemy-4pose-archer/spear.png` 생성(일부만 눈 확인).

## 7. 미확인·한계

- **실기기 60fps·터치감·소리·실제 PWA 설치**: 헤드리스 Chromium 에서만 확인(벤치·fps 수치는 헤드리스 값).
- 세로 폰 타이틀은 TASK 정본대로 키아트(219px) 아래가 단색 배경이라 가운데가 비어 보입니다 — PROPOSALS 에 제안.
- 테스트 기준 조정(근거 TASK §9): ① SP2/SP6 발바닥 대역을 run 바운스 2.6(캔버스 5.2px)·공격 기울임만큼 넓힘(발밑 −12px, 아래 삐짐 ≤10px=5 world px) ② EN2 머리 구멍 검사는 새 4포즈 시트에서 머리 무게중심이 뿔 사이로 잡혀 ±3px 안 5×5 최대 불투명으로 판정 ③ SP0c 의 이미지 참조 수는 `index.html` 주석 예시(`vfx-skill1.png`, v3-1 부터 있던 주석)를 제외하고 셈.
- 진짜 4프레임 걷기/휘두르기(이시스 #33)·흑마 도인 4포즈(#32)는 미도착 — 참조하지 않았습니다.

## 8. 남은 결정 사항 (한 실장)

- 브랜치 `claude/task-0cc3bd0` 검수 → `main` 머지·Pages 배포(저는 push·merge 하지 않음).
- 실기기(아이폰·안드로이드 태블릿)에서 타격 히트스톱 체감·발밑 이펙트 강도 확인.
