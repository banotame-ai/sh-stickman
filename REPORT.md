# REPORT — TASK 010 · 졸라맨 무쌍 `v3-5`

브랜치: `claude/task-b0270f5` (발주 커밋 `b0270f5` 기준) · **`main` push·merge 안 함** (push 는 자동워커 몫)

## 1. 요약
- 남은 무기 아이콘 10장(`slin`·`emei`·`kunlun`·`cheongseong`·`jeomchang`·`kongdong`·`jongnam`·`sonlimgwon`·`sonlimgak`·`sonlimjang`)을 연결했습니다. `WEAPON_ICON` 은 24키에서 **34키**가 되었고(§2-1 스니펫 그대로), 이제 **무기 34종 전부 고화질 PNG 아이콘이고 벡터 폴백은 0종**입니다.
- `APP_VER='v3-5'`, 배지 4곳 `v3-5`, `CACHE_NAME='sh-stickman-v3-5'` 로 올렸습니다. `PRECACHE` 는 §1-1 정본 그대로 **63항목**(자산 57)입니다. 주석 2곳은 §1 문구대로 고쳤습니다.
- `loadWeaponIcons`·`WICON`·`drawWeaponVisual`·`drawWeaponIcon`·무기 데이터는 **수정 0**입니다. `assets/*`·`manifest`·`TASK*.md`·`CLAUDE.md` 도 수정하지 않았습니다.
- `node tests/verify-v3-5.js ../_qa/shots/sh-stickman-v3-5` → **PASS 107 / FAIL 0** (v3-4 106검사를 v3-5 기대값으로 갱신 + 신규 `WPN35`). console.error·pageerror 0건, 외부 요청 0건입니다.

## 2. 요청 대응표

| TASK.md 항목 | 결과 | 상태 |
|---|---|---|
| 준비된 자산 A·B | 10장 바이트·SHA-256이 표와 일치합니다(SP0c). 픽셀 실측(불투명/반투명/bbox)도 표와 같습니다. `assets/` 61파일 = 사용 57 + 미사용 4 | 완료 |
| §0 반드시 지킬 다섯 줄 | 1~5 전부 지켰습니다(아래 각 절) | 완료 |
| §1 버전 범프 | APP_VER·배지 4·CACHE_NAME v3-5 · PRECACHE 63(신규 10장은 끝 2줄) · 주석 2곳 · manifest 불변 · README v3-5 · `git mv verify-v3-4 → verify-v3-5` + 치환 · `baseline-v3-5.json` 신규(v3-0~v3-4 보존) | 완료 |
| §2 WEAPON_ICON 34키 | §2-1 스니펫으로 통째로 교체 · 키 집합 = WEAPONS 34 id(누락 0·여분 0) · 34/34 `naturalWidth/Height 256` · `drawWeaponVisual` 34 true | 완료 |
| §3 verify-v3-5 | `V0`·`SP0c`·`WPN35`(신규)·`SH4`·`T2`·`REG`(나머지 전부) · `shop-top-v3-5.png` 스크린샷 | 완료 |
| §4 회귀 0 | 데이터 불변. baseline v3-4 ↔ v3-5 의 `sprite`/`hashes`(복장·무기 그림·적/보스) 차이 **0개**(ver·note 만 다름) | 완료 |
| §5 파일 | 아래 5절 | 완료 |
| §6 마일스톤 커밋 | 커밋 3개(아래) | 완료 |
| §7 Git·보고 | 브랜치 커밋만 했고 push 하지 않았습니다 | 완료 |
| §8 하지 말 것 | 위반 0 | 완료 |
| §9 마무리 확인 | FAIL 0 · 스크린샷 눈 확인(6절) · git status 깨끗 | 완료 |

### 내가 판단해 정한 것
1. **`baseline-v3-5.json` 에 `icons` 필드를 추가했습니다** — 기존 baseline 의 `hashes` 는 벡터 무기 그림만 담고, `sprite.cards` 는 복장 카드입니다. 그래서 아이콘을 바꿔도 v3-4와 값이 같았습니다. TASK §1·§4가 말한 "무기 카드·상점 캔버스 해시 새로 측정"을 남기려고 34종 × (112×80, 168×120) PNG 렌더 해시를 `icons` 로 저장했고, `WPN35` 가 이 값과 비교합니다(`--baseline-v3` 로 측정).
2. **`title-keyart.jpg` 문자열 개수** — TASK §B는 "HTML `<img>` + CSS `url()` 2곳"이라고 적었지만, 실제 `index.html` 에는 v3-4 때부터 JS 폴백 `im.src='./assets/title-keyart.jpg'` 가 하나 더 있어 **총 3회**입니다(v3-5 에서 바꾸지 않았습니다). SP0c 는 HTML img + CSS url = 2회를 검사하고, 전체 3회는 상세에 기록합니다. 고유 참조 57종 조건에는 영향이 없습니다.
3. **`TASK-v3-4-done.md` SHA-256** — 작업 폴더는 `core.autocrlf=true` 라 CRLF 로 체크아웃됩니다. 그래서 `task33` 과 똑같이 LF 로 정규화한 뒤 비교합니다. git blob(`git show HEAD:TASK-v3-4-done.md | sha256sum`)이 `894050af…` 와 일치함을 직접 확인했습니다.
4. **SP0 의 `pngSw`** — PRECACHE png 개수 기대값 46 → **56**(v3-1 검사에 박혀 있던 수치를 함께 갱신).

## 3. 아이콘 34/34 표 (실측 · `wpn35-icons.json`)

해시 = 헤드리스 렌더 해시(상점 112×80 · 카드 168×120), `PNG ≠ 벡터 drawWeaponIcon`. 🆕 = v3-5 신규.

| # | 무기 id | 파일 | naturalWidth | naturalHeight | drawWeaponVisual (112×80 / 168×120) | 상점 112×80 PNG ≠ 벡터 | 카드 168×120 PNG ≠ 벡터 |
|---:|---|---|---:|---:|---|---|---|
| 1 | `slin` 🆕 | `assets/wpn-slin.png` | 256 | 256 | true / true | 912820514 ≠ 565607902 | 951679473 ≠ 657960 |
| 2 | `wudang` | `assets/wpn-wudang.png` | 256 | 256 | true / true | 863950876 ≠ 255821858 | 787600846 ≠ 243325774 |
| 3 | `huashan` | `assets/wpn-huashan.png` | 256 | 256 | true / true | 558384154 ≠ 678993336 | 103698928 ≠ 176665909 |
| 4 | `emei` 🆕 | `assets/wpn-emei.png` | 256 | 256 | true / true | 349781879 ≠ 657862286 | 396306558 ≠ 267072622 |
| 5 | `kunlun` 🆕 | `assets/wpn-kunlun.png` | 256 | 256 | true / true | 870021742 ≠ 911639319 | 328004602 ≠ 829858332 |
| 6 | `cheongseong` 🆕 | `assets/wpn-cheongseong.png` | 256 | 256 | true / true | 715873898 ≠ 423572544 | 168949879 ≠ 579679120 |
| 7 | `jeomchang` 🆕 | `assets/wpn-jeomchang.png` | 256 | 256 | true / true | 968241769 ≠ 505185241 | 519759246 ≠ 81458782 |
| 8 | `kongdong` 🆕 | `assets/wpn-kongdong.png` | 256 | 256 | true / true | 250561716 ≠ 940691420 | 857557365 ≠ 58372627 |
| 9 | `jongnam` 🆕 | `assets/wpn-jongnam.png` | 256 | 256 | true / true | 13275515 ≠ 690490007 | 470797846 ≠ 406052891 |
| 10 | `cheonma` | `assets/wpn-cheonma.png` | 256 | 256 | true / true | 941983261 ≠ 208680699 | 690238373 ≠ 399994852 |
| 11 | `cheongryongdo` | `assets/wpn-cheongryongdo.png` | 256 | 256 | true / true | 576038745 ≠ 635130998 | 810497838 ≠ 28282867 |
| 12 | `sonlimgwon` 🆕 | `assets/wpn-sonlimgwon.png` | 256 | 256 | true / true | 631964114 ≠ 199508367 | 60993023 ≠ 446498938 |
| 13 | `sonlimgak` 🆕 | `assets/wpn-sonlimgak.png` | 256 | 256 | true / true | 280262908 ≠ 122790840 | 452073359 ≠ 557059424 |
| 14 | `sonlimjang` 🆕 | `assets/wpn-sonlimjang.png` | 256 | 256 | true / true | 468845825 ≠ 138969160 | 239006958 ≠ 406504896 |
| 15 | `yeouibong` | `assets/wpn-yeouibong.png` | 256 | 256 | true / true | 342703149 ≠ 558640321 | 984297108 ≠ 782306126 |
| 16 | `knightsword` | `assets/wpn-knightsword.png` | 256 | 256 | true / true | 507458999 ≠ 981939252 | 441626081 ≠ 78058779 |
| 17 | `arondight` | `assets/wpn-arondight.png` | 256 | 256 | true / true | 257770619 ≠ 827817445 | 466247669 ≠ 721630193 |
| 18 | `greatsword` | `assets/wpn-greatsword.png` | 256 | 256 | true / true | 853437844 ≠ 271594243 | 68090214 ≠ 745823608 |
| 19 | `rapier` | `assets/wpn-rapier.png` | 256 | 256 | true / true | 712057691 ≠ 3480710 | 9493547 ≠ 335107473 |
| 20 | `ea` | `assets/wpn-ea.png` | 256 | 256 | true / true | 226857976 ≠ 937757540 | 369049279 ≠ 555627324 |
| 21 | `nunchaku` | `assets/wpn-nunchaku.png` | 256 | 256 | true / true | 946083797 ≠ 267101355 | 543118830 ≠ 672151481 |
| 22 | `battleaxe` | `assets/wpn-battleaxe.png` | 256 | 256 | true / true | 723018766 ≠ 646256034 | 354003247 ≠ 829395104 |
| 23 | `tagubong` | `assets/wpn-tagubong.png` | 256 | 256 | true / true | 475872777 ≠ 481464627 | 692550260 ≠ 230647045 |
| 24 | `ohodanmundo` | `assets/wpn-ohodanmundo.png` | 256 | 256 | true / true | 55459226 ≠ 41704309 | 196052508 ≠ 943767976 |
| 25 | `bingsimssanghwan` | `assets/wpn-bingsimssanghwan.png` | 256 | 256 | true / true | 91217915 ≠ 287856034 | 248311612 ≠ 236459482 |
| 26 | `baekubuchae` | `assets/wpn-baekubuchae.png` | 256 | 256 | true / true | 242671544 ≠ 361445080 | 617673531 ≠ 543582845 |
| 27 | `geomungo` | `assets/wpn-geomungo.png` | 256 | 256 | true / true | 530326517 ≠ 941635766 | 52523167 ≠ 59540806 |
| 28 | `swaegeom` | `assets/wpn-swaegeom.png` | 256 | 256 | true / true | 618891946 ≠ 340325260 | 969597343 ≠ 8703051 |
| 29 | `bangcheonhwageuk` | `assets/wpn-bangcheonhwageuk.png` | 256 | 256 | true / true | 627852537 ≠ 817229324 | 68117582 ≠ 129617486 |
| 30 | `pangwanpil` | `assets/wpn-pangwanpil.png` | 256 | 256 | true / true | 936713653 ≠ 332581604 | 360341990 ≠ 134650133 |
| 31 | `cheolchu` | `assets/wpn-cheolchu.png` | 256 | 256 | true / true | 587557218 ≠ 645126591 | 353300809 ≠ 596867464 |
| 32 | `singyeonggung` | `assets/wpn-singyeonggung.png` | 256 | 256 | true / true | 609093281 ≠ 245249023 | 660238702 ≠ 662890928 |
| 33 | `wollyun` | `assets/wpn-wollyun.png` | 256 | 256 | true / true | 359005686 ≠ 690346127 | 792385363 ≠ 125973080 |
| 34 | `bido` | `assets/wpn-bido.png` | 256 | 256 | true / true | 973302515 ≠ 118600722 | 25286852 ≠ 309490153 |

- 34/34 `WICON` `ok=true`·`failed=false`·`complete`·256×256. 벡터와 같은 해시 0건(두 크기 모두).
- DOM 검사: 무기 카드 `#wGrid .card` 34개, 상점 `.sitem` 34개 캔버스 모두 alpha>0 이고, "배경 + 벡터" 재현 해시와 **다르고**, "배경 + PNG" 재현 해시와 **같습니다**(실제 화면에 PNG 가 그려졌다는 뜻).
- 신규 10장 픽셀 실측(SP0c): alpha0 RGB≠0 = 0 · 테두리 최대 alpha 0 · bbox 여백 최소 24~26px · 불투명/반투명 수가 TASK §A 표와 같습니다(예 slin 9130/8997, sonlimgwon 19408/8997).

## 4. 검증 표

명령: `node tests/verify-v3-5.js ../_qa/shots/sh-stickman-v3-5` (기준 측정: `… --baseline-v3`) → **PASS 107 / FAIL 0**, 소요 145초

| 항목 | 결과 |
|---|---|
| V0 | APP_VER·배지 4·CACHE v3-5 · PRECACHE 63(자산 57, §1-1 순서 정확) · http(s) 0/0/0 · baseline v3-5(+v3-4~0) · README v3-5 절 · `verify-v3-4.js` 없음 · TASK-v3-4-done `894050af…` · manifest/assets/TASK/CLAUDE 무변경 → PASS |
| SP0c | 43장(v3-3 19 + v3-4 14 + v3-5 10) 바이트·SHA · `wpn-*.png` 34장 256×256 RGBA · 신규 10장 픽셀 조건 · assets 61 · index 참조 57 · PRECACHE 57 · enemies-2/ref 참조 0 → PASS |
| WPN35 (신규) | 34키 = 34 id · 값/파일 34 · WICON 34 로드 256 · visual 34 true · PNG≠벡터 34×2 · 카드 34·상점 34 DOM · shop-top 순서 · icons 해시 = baseline → PASS |
| SH4 | 상점 두 구역 · `icons 34 · iconOk 34 · visTrue 34 · diff 34` → PASS |
| WPN34 | v3-4 12종 조건 유지 + `icons === 34` → PASS |
| T2 | 레이아웃 조건 전부 그대로 + std ≥ 8 · mean 390×844 > 29 · 768×1024 > 24 → PASS (실측 아래) |
| OFF1·P1~P5 | SW 캐시 63(자산 57) · 오프라인 S1 43장 로드(신규 wpn 10장 모두 256) · S2 오프라인 카드 · S3 network-first · 설치 안내 → PASS |
| A1·L1·L2 | 자산 이미지 요청 = 사용 57종(신규 10 포함, 그 밖 0) · ref 요청 0 · 외부 요청 0 · console.error/pageerror 0 → PASS |
| 4뷰포트 | 390×844·844×390·1024×768·1280×800 무스크롤·겹침 0·버튼 크기(GR·SH1·L8·T1) → PASS |
| G7 bench | `bench(600)` updateMs **0.02ms**(≤5) · totalMs 11.9 · ents 36 · 헤드리스 fps 60 → PASS |

### T2 실측값과 기준
| 뷰포트 | std | mean | 기준 |
|---|---:|---:|---|
| 390×844 | 46.9 | 35.9 | std ≥ 8 · mean > 29 |
| 768×1024 | 35.9 | 32.7 | std ≥ 8 · mean > 24 |

- TASK §3대로 mean 기준을 뷰포트별로 나눴습니다(390×844 > 29, 768×1024 > 24). 레이아웃 조건과 std ≥ 8 은 그대로입니다. 메시지에 "기준은 실측 맞춤(390×844 31.8 / 768×1024 28.0)"을 남겼습니다.
- 이번 환경에서 잰 값(35.9 / 32.7)은 TASK 에 적힌 v3-4 실측(31.8 / 28.0)보다 높았고, 두 기준을 모두 넉넉히 넘었습니다. 차이가 생긴 원인은 확인하지 못했습니다(미확인 — 꽃잎 애니메이션 시점이나 렌더러 차이로 짐작합니다). 타이틀 HTML/CSS 는 이번에 바꾸지 않았습니다.

## 5. 변경 파일 · 커밋

- **수정**: `index.html`(APP_VER·배지 4·WEAPON_ICON 34키·주석 2) · `sw.js`(CACHE_NAME·PRECACHE 63) · `README.md` · `REPORT.md` · `PROPOSALS.md`
- **이동**: `tests/verify-v3-4.js` → `tests/verify-v3-5.js`(git mv 후 갱신)
- **신규**: `tests/baseline-v3-5.json`
- 커밋:
  - `7351372` TASK 010: v3-5 버전·WEAPON_ICON 34키·PRECACHE 63항목·verify-v3-5 이동
  - `2bbe106` TASK 010: verify-v3-5 신규·갱신 검사(WPN35·shop-top·SP0c·V0·SH4·T2·A1) PASS 107/0 · baseline-v3-5 · README v3-5
  - (이 REPORT·PROPOSALS 커밋) TASK 010: 검증 PASS·REPORT

## 6. 스크린샷 (저장소 밖 `../_qa/shots/sh-stickman-v3-5/`, 288개 파일 · 커밋 안 함)

- **`shop-top-v3-5.png`** (1024×768, 새 저장): 맨 위 「👑 내 보유 무기 (2)」에 달마검법·소림 검(장착 중), 매화검법·화산 운검이 고화질 아이콘으로 보입니다. 그 아래 「🛒 무기 상점 (32)」 첫 줄이 송풍검법·청성 청죽검 80 → 소림권·황금 권갑 90 → 금정검법·아미 금정검 100 → 회풍낙안검·점창 직검 100 → 소림각·황금 발목대 110 순서입니다. 모두 PNG 아이콘이고, 깨진 이미지·벡터 섞임·잘림은 없었습니다(눈으로 확인).
- **`weapon-cards-icons.png`** (중국 무협 21 탭): 달마검법·금정검법·운룡검법·송풍검법·회풍낙안검·복마검법·천강검법·소림권·소림각·소림장을 포함해 보이는 카드 전부 고화질 아이콘입니다(눈으로 확인). 밝은 카드 배경에서도 검은 번짐 없이 글로우가 남아 있습니다.
- `shop-390x844.png`: 세로 폰 상점에서 신규 아이콘(청성·황금 권갑·아미·점창)이 잘림 없이 보입니다(눈으로 확인).
- 그 밖에 v3-4 스크린샷 전체(4뷰포트 타이틀·플레이·상점, 무기 34종 demo/skill3/dash, 적/보스 4포즈, 오프라인 카드 등)를 다시 찍었고, 빈 화면은 0장입니다(분산 검사).

## 7. 미확인·한계
- 실기기 60fps, 실제 터치감, 소리(Web Audio)는 헤드리스라 확인하지 못했습니다.
- 실제 홈 화면 설치, 기존 v3-4 설치본이 v3-5 캐시로 갱신되는 과정(실기기)도 확인하지 못했습니다. SW 캐시 63항목과 오프라인 로드는 Playwright 로 확인했습니다.
- T2 mean 이 TASK 기록값과 다른 원인(4절)은 미확인입니다.

## 8. 남은 결정 사항 (한 실장)
- 브랜치 `claude/task-b0270f5` 검수 → `main` 머지 → GitHub Pages 배포.
- `manifest.webmanifest` 설명 문구 `22가지 무기와 66가지 기술` 은 TASK 지시대로 그대로 두었습니다. 34/102 로 바꿀지 결정이 필요합니다(PROPOSALS 참고).
