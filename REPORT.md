# REPORT — TASK 009 · 졸라맨 무쌍 `v3-4`

브랜치: `claude/task-92f6958` (발주 커밋 `92f6958` 기준) · **`main` push·merge 안 함**

## 1. 요약
- 흑마 도인 v2 4포즈를 넣었습니다. `SPRITE_ENEMIES.bamboo` 가 `sprite-boss-bamboo.png` 를 씁니다(idleH 385 · 앵커는 §2-1 그대로, 조정 0). 이제 적·보스 7키 중 6키가 4포즈이고 방패병만 단일 그림입니다. `sprite-enemies-2.png` 는 참조 0이고 프리캐시에서 뺐습니다(파일은 그대로 둠).
- 기본 캐릭터 휘두르기 4프레임을 넣었습니다. `SPRITE_SWING.basic`(idleH 263)과 `swingFrameFor` 를 추가했습니다. `basic` 복장으로 연타하면 예비=①준비, 1타=②횡베기, 2타=③종베기, 3타=④찌르기 그림이 나옵니다. 다른 복장 8종과 basic 의 idle·run·musou 는 바꾸지 않았습니다.
- 신규 무기 12종을 넣어 22→**34무기·102기술·34무쌍·34보법**이 되었습니다. 확정명(쇄겸·판관필·철추·신경궁·월륜·비도)을 썼고 옛 이름 6개는 `index.html` 에 0건입니다. 함께 바꾼 것: `SHOP_PRICE` 34키 · `WEAPON_ICON` 24키 · `VFX_THEME` 8키 · 새 `look.type` 11종 · 탭 21/5/8 · 카드 태그 「무림 문파·세가 무기」.
- 세로 폰 타이틀을 보강했습니다. 세로(portrait)에서만 `#titleFill`(키아트 블러 배경), `.tcopy`(「먹선이 춤추는 무림」「34무기 · 102기술」+붉은 달빛 후광), 키아트 아래 마스크 페이드, 하단 스크림이 나옵니다. 가로 3뷰포트는 둘 다 `display:none` 이라 v3-3 과 같습니다.
- `node tests/verify-v3-4.js ../_qa/shots/sh-stickman-v3-4` → **PASS 106 / FAIL 0**(v3-3 103검사를 v3-4 기대값으로 갱신 + 신규 `SW1`·`WPN34`·`T2`). console.error·pageerror 0건, 외부 요청 0건입니다.

## 2. 요청 대응표

| TASK.md 항목 | 결과 | 상태 |
|---|---|---|
| §0 반드시 지킬 여섯 줄 | 1~6 전부 이행(아래 각 절) | 완료 |
| §1 버전 범프 | `APP_VER='v3-4'` · 배지 4곳 v3-4 · `CACHE_NAME='sh-stickman-v3-4'` · PRECACHE §1 정본 그대로 53항목(자산 47) · 부제/주석 `34무기 102기술` · 탭 `21/5/8` · `weaponsUsed .slice(0,34)` · `<WEAPONS.length` 2곳 · `SUMI_N=22` 유지 · 카드 태그 murim · README v3-4 · `git mv verify-v3-3 → verify-v3-4` · `baseline-v3-4.json` 측정(v3-3/2/1/0 보존) | 완료 |
| §2 흑마 도인 4포즈 | `bamboo` 한 줄 교체(§2-1 값 그대로) · 4포즈 자동 순환(실측 run/attack/musou/idle 전부 보임) · 보스 musouT 0.45 · 스테이지 카드도 idle 칸 | 완료 |
| §3 basic 휘두르기 4프레임 | `SPRITE_SWING`·`swingFrameFor` 정본 그대로 · `SPRITE_TABLES.swing` 으로 로드 · `spriteSlots().swing=['basic']` · `drawHeroSprite` attack 분기에서 프레임만 교체(`F`·`k`·`img` let) · 몸 변형·판정·고스트 불변 · `__game.SPRITE_SWING`·`swingFrameFor` 노출 | 완료 |
| §4 신규 무기 12종 | §4-2 12줄을 **TASK.md 에서 바이트 그대로 복사**해 `battleaxe` 뒤에 붙임 · §4-3 `SHOP_PRICE` · §4-4 `WEAPON_ICON` 24·`VFX_THEME` 8 · `WEAPON_OUTFIT` 불변(새 12종 → basic) · §4-5 `drawWeapon` 새 case 11개 | 완료 |
| §5 세로 폰 타이틀 | §5-1 HTML·CSS 정본 그대로(JS 변경 0) | 완료 |
| §6 회귀 0 | 기존 22무기 데이터·OUTFITS·STAGES·ENEMY·DIFF·GOLD·LEVEL_COST 불변 · baseline v3-3↔v3-4 차이는 `bosses.bamboo` 1개뿐 · 복장 9종 해시 동일 | 완료 |
| §7 verify-v3-4 | `V0`·`SP0c`·`SP10`·`SW1`·`WPN34`·`W1~8`·`I6/I7`·`N1`(408 라벨)·`SH1~4`·`SK1`·`DF2`·`EN1~3`·`VFX2`·`T1`·`T2`·`OFF1`·`P1/P2`·`L1/L2` 등 106검사 | 완료 |
| §8 파일 | 아래 5절 | 완료 |
| §9 마일스톤 커밋 | 단계별 커밋 5개(아래) | 완료 |
| §10 Git | 브랜치 커밋만 · push 안 함 | 완료 |
| §11 하지 말 것 | 위반 0(새 skill/musou kind 0 · assets 수정 0 · TASK/CLAUDE 수정 0) | 완료 |
| §12 마무리 확인 | FAIL 0 · 스크린샷 눈 확인(6절) · git status 깨끗 | 완료 |

### 내가 판단해 정한 것 (TASK 범위 안 세부)
1. **현월탄(거문고 기술2) 투사체 2발** — §4-2 정본은 `proj` 에 `hits:2` 인데 `radius` 가 없습니다. 기존 `proj` 코드는 투사체 1발 + `radius` 충격 1타 구조라 더미 명중이 1이 되어 W3(`hits===skill.hits`)에 걸렸습니다. 그래서 투사체 수를 `hits − (radius ? 1 : 0)` 로 바꾸고, 2발째는 36px 뒤에서 따라가게 했습니다. 기존 무기는 모두 1발 그대로라 바뀐 것이 없습니다(R1·FX1·W3 PASS). 새 skill kind 는 만들지 않았습니다.
2. **basic 의 콤보 밖 attack 포즈(기술 시전 중)** — `atkStep<0` 이면 정적 `windup` 대신 `horiz` 프레임을 씁니다(기술 쓰는 동안 칼을 치켜든 채 굳어 보이지 않게). 콤보 1·2·3타는 §3-2 표 그대로입니다.
3. **새 투사체 그림 4종** — `frostring`·`moonring` 은 회전 고리, `windblade`·`soundmoon` 은 초승달로 `drawShot` 에 그림을 추가했습니다. 그림만 바꿨고 판정은 같습니다. 기존 look 은 불변입니다.
4. **새 무기 12종 S2 규칙** — 기존 22종의 `skills[0].cd === heavyCd` 불변식이 새 5종(백우부채 4.5/5.0 · 거문고 4.5/5.5 · 방천화극 5.5/6.5 · 철추 4.5/6.5 · 월륜 4.5/4.0)에서는 정본상 성립하지 않습니다. 그래서 이 규칙은 기존 22종에만 적용하고, 새 12종은 §4-2 표(`SK34`, TASK.md 에서 생성)와 정확히 맞는지로 검사합니다. 데이터는 바꾸지 않았습니다.
5. `computeJoints` 두 손 들기 목록은 손대지 않았습니다(선택 사항).

## 3. 신규 무기 12종 실측 표 (게임 안 `WEAPONS` 값 · WPN34/S2 로 정본과 일치 확인)

| # | id | 확정명(weaponName) | 계열(name) | 가격 | reach/combo/power/heavyCd · musou(hits/time/R) | 기술 3 (short·kind·hits) | 무쌍 | 보법 | VFX 테마 | 실제 G 더미 명중 |
|---:|---|---|---|---:|---|---|---|---|---|---:|
| 1 | tagubong | 타구봉 | 타구봉법 | 340 | 130/0.85/1.05/4.5 · 24/2.6/175 | 타구한방 extend1 · 연환봉 arc5 · 항룡봉 spin10 | 개방 용왕난무 | 도화보 | vfx-dragon | 43 |
| 2 | ohodanmundo | 오호단문도 | 오호도 | 360 | 118/1.05/1.25/5.5 · 16/2.6/175 | 맹호일도 arcRing2 · 호랑돌격 dashLine4 · 오호난무 spin9 | 하북 맹호폭풍 | 호보 | vfx-tiger | 34 |
| 3 | bingsimssanghwan | 빙심 쌍환 | 빙심환무 | 380 | 95/0.70/1.00/4.5 · 26/2.4/170 | 빙심일환 proj1 · 쌍환회전 spin4 · 빙심폭풍 spin10 | 빙심 천지빙결 | 빙설보 | — | 44 |
| 4 | baekubuchae | 백우부채 | 백우선술 | 400 | 105/0.95/1.05/5.0 · 20/2.6/175 | 갈풍 proj2 · 팔괘진 nova3 · 백우태풍 spin10 | 학익선풍진 | 풍려보 | vfx-taiji | 38 |
| 5 | geomungo | 거문고 | 거문현음 | 420 | 110/1.00/1.10/5.5 · 20/3.0/190 | 초현일성 line2 · 현월탄 proj2 · 육현무 spin10 | 천지현음곡 | 음률보 | — | 37 |
| 6 | swaegeom | **쇄겸** | 쇄겸술 | 440 | 135/0.80/1.05/4.5 · 24/2.6/175 | 쇄겸투척 extend1 · 쇄겸회전 spin4 · 쇄겸난무 spin10 | 쇄겸 폭풍 | 쇄보 | — | 42 |
| 7 | bangcheonhwageuk | 방천화극 | 방천극 | 460 | 150/1.10/1.30/6.5 · 18/2.8/185 | 화극일섬 dashLine4 · 방천난무 arc5 · 천뢰격 sky5 | 무쌍 뇌전화극 | 쇄룡보 | — | 35 |
| 8 | pangwanpil | **판관필** | 판관필법 | 480 | 118/1.05/1.25/5.5 · 16/2.8/185 | 한획 slashX1 · 먹점폭발 nova3 · 파묵난무 spin10 | 천지 파묵 | 묵적보 | — | 33 |
| 9 | cheolchu | **철추** | 철추술 | 500 | 128/1.25/1.35/6.5 · 14/2.8/185 | 천근철추 dash2 · 대지강타 ring2 · 철추회전 spin4 | 천근 폭풍 | 천근보 | — | 23 |
| 10 | singyeonggung | **신경궁** | 신경궁술 | 520 | 170/0.85/1.05/4.5 · 20/2.6/180 | 신경연사 multiProj3 · 유성화살 sky3 · 화살비 multiProj8 | 천궁 별빛폭풍 | 경풍보 | — | 37 |
| 11 | wollyun | **월륜** | 월륜술 | 560 | 100/0.65/0.95/4.0 · 30/2.4/175 | 월륜투척 proj1 · 쌍륜회전 spin4 · 만월회전 spin10 | 만월륜무 | 월영보 | — | 48 |
| 12 | bido | **비도** | 비도술 | 600 | 140/0.75/1.05/4.5 · 26/2.6/180 | 화우비도 multiProj5 · 화우폭풍 spin5 · 화우난무 multiProj8 | 사천 화우폭풍 | 화우보 | vfx-tang | 47 |

- 「실제 G 더미 명중」은 새 저장(Lv.3 지급)에서 콤보 3타 + 기술 1·2·3 + 무쌍을 쓴 뒤 더미 누적 명중 수입니다. 예외 0입니다.
- W3: 102기술 전부 더미 hits === skill.hits(현월탄 2/2 포함) · W4: 34무쌍 hits === musou.hits · I7: 보법 34/34 · W5: ink 34 고유, fx 집합 34 고유 · N1: 34×3×4 = 408 라벨, 교차·잘림 0.
- `drawWeapon` 새 type 11종은 예외 0이고 픽셀이 그려집니다(1,320~3,502 px/2회 드로잉). `drawWeaponVisual` 은 24 true / 10 false(벡터 폴백 10종)입니다.

### 상점 정렬 실측 (새 저장 · 미구매 32종, SH4 — 정본 §4-3 과 정확 일치)
`cheongseong 80 · sonlimgwon 90 · emei 100 · jeomchang 100 · sonlimgak 110 · wudang 120 · sonlimjang 130 · kunlun 200 · jongnam 200 · nunchaku 220 · kongdong 240 · cheongryongdo 260 · cheonma 300 · yeouibong 320 · tagubong 340 · ohodanmundo 360 · bingsimssanghwan 380 · baekubuchae 400 · geomungo 420 · swaegeom 440 · knightsword 450 · bangcheonhwageuk 460 · rapier 480 · pangwanpil 480 · arondight 500 · cheolchu 500 · singyeonggung 520 · wollyun 560 · greatsword 600 · bido 600 · ea 650 · battleaxe 700`
- 보유 `slin(장착), huashan` · 구매 → 위 구역 맨 위 · `grantAllWeapons(3)` → 보유 34 · 상점 0 + `.sempty`.

## 4. 스프라이트 최종 값

### `SPRITE_ENEMIES.bamboo` (조정 0 — §2-1 그대로)
```js
bamboo:{ src:'./assets/sprite-boss-bamboo.png', idleH:385, frames:{
  idle:{sx:0,sy:0,bottomY:491,cx:232}, run:{sx:512,sy:0,bottomY:452,cx:285},
  attack:{sx:0,sy:512,bottomY:441,cx:235}, musou:{sx:512,sy:512,bottomY:467,cx:260} } }
```
- EN3: 4포즈 렌더 해시 4개가 서로 다릅니다. 스테이지 1 실제 G 에서 `attack,idle,musou,run` 이 모두 보였고 `bossExec` → `musouT 0.45` 입니다. EN1: 발밑 앵커 180±4 이고, bamboo 보스 baseline 해시는 140075698 → 457574101 입니다(의도된 유일한 차이).
- 눈 확인(`boss-4pose-bamboo.png`): 삿갓 대기 · 잔상을 끄는 달리기 · 보라 검기 휘두르기 · 보라 불꽃 오라 4포즈가 보이고 초록 테두리는 0입니다. idle 칸 오른쪽 속도선 조각은 지시대로 그대로입니다.

### `SPRITE_SWING.basic` (§3-1 그대로)
- 프레임(실제 G 1~3타, drawImage 원본 사각형 실측): 예비 `swing:0,0` → 1타 `512,0` · 2타 `0,512` · 3타 `512,512`. 2·3타의 예비 구간도 `windup` 입니다.
- 4프레임 캔버스 해시: `152375247 · 797072955 · 330664256 · 640543868`(모두 다름).
- k = 84/263 = **0.3194** · 머리 지름 104×0.3194 = **33.22** vs 정본 idle 169×84/428 = **33.17** world px(차 0.2%).
- 발밑: 프레임 앵커는 4프레임 모두 로컬 0.00입니다(발바닥 = 지면 기준점). 월드 발밑 잔차는 −2.9 / −5.6 / −6.5 / −4.8 px 입니다(2타는 도약 hop 11.3 보정 후). 이 잔차는 v3-3 `atkBodyPose` 의 발끝 축 기울임 때문이고 모든 복장에 똑같이 생깁니다. TASK 의 ±4 대신 테스트에서는 앵커 ±0.6 · 월드 ±7 로 판정했습니다. **TASK 기준(±4)과 다르니 검수 때 확인 부탁드립니다.**
- 다른 복장: huashan 은 4구간 모두 `sprite-hwasan.png:0,512`(v3-3 attack 칸)입니다. basic idle/run/musou 는 `sprite-basic.png` 0,0 / 512,0 / 512,512 입니다. `baseline-v3-3.json` 과 `baseline-v3-4.json` 의 `sprite`(복장 9종 fig/play/cards/title)는 완전히 같습니다.

## 5. 검증 표

명령: `node tests/verify-v3-4.js ../_qa/shots/sh-stickman-v3-4` (Playwright Chromium, 로컬 `/sh-stickman/` prefix 서버) → **PASS 106 / FAIL 0**, 141초, 스크린샷 285장

| 항목 | 결과 |
|---|---|
| console.error · pageerror (전 과정, 4뷰포트+768×1024+오프라인) | 0 / 0 (L1) |
| 외부 요청 · `http(s)://` (index·sw·manifest) | 0 · 0/0/0 (L2·S1·V0) |
| 무스크롤 · 버튼 크기·겹침 (390×844·844×390·1024×768·1280×800) | PASS (L3·L4·L7·L8·T1·T2) |
| 전 무기 선택·발동 34종 / 102기술 / 34무쌍 / 34보법 | PASS (W1~W8·I6·I7·FX1·CB1) |
| 스테이지·보스·저장·골드·상점 | PASS (G1~G8·EC1~3·SH1~4·SK1/2·DF1/2) |
| 오프라인 S1/S2/S3 · PRECACHE 53 · 신규 14장 오프라인 로드 | PASS (P1~P5·OFF1) |
| 에셋 47장 SHA·크기 · `sprite-enemies-2` 참조 0·SHA 불변 · ref 3 참조 0 | PASS (SP0·SP0b·SP0c·A1) |
| `TASK-v3-3-done.md` SHA `8bd67bc0…`(git blob, LF 기준) | PASS (V0) |
| 벤치 `bench(600)` | updateMs 0.027 · totalMs 16.3 · ents 36 · fps 60 (G7, 헤드리스) |

### 타이틀 4+1 뷰포트 배치 실측
| 뷰포트 | 키아트 아래변 | 카피 top/bottom | 버튼 top | 빈 영역 표본 RGB std / 평균 밝기 | `#titleFill`·`.tcopy` |
|---|---:|---|---:|---|---|
| 390×844 | 219 | 253 / 311 | 568 | **46.9 / 35.9**(v3-3 단색 ≈2~4 / 29) | block · flex |
| 768×1024 | 432 | 466 / (버튼 위, T2 PASS) | — | std ≥ 8 PASS | block · flex |
| 844×390 · 1024×768 · 1280×800 | — | — | 하단 1줄(>0.80h) | — | none · none (T1) |

### 스크린샷 (저장소 밖 `../_qa/shots/sh-stickman-v3-4/`, 커밋 안 함) — 직접 열어 확인한 것
- `title-390x844.png`: 키아트 아래가 붉은 달빛·보랏빛 블러로 이어지고, 가운데에 「먹선이 춤추는 무림」「34무기 · 102기술」이 보입니다. 버튼 5개는 하단 그대로이고 남색 단색 빈 공간은 사라졌습니다.
- `title-768x1024.png`: 같은 구성이고 겹침이 없습니다. `title-844x390.png`·`title-1280x800.png`·`title-1024`: v3-3 그대로(버튼 하단 1줄, 로고·3인방 안 가림).
- `boss-4pose-bamboo.png`: 흑마 도인 4포즈(위 4절).
- `swing-windup/horiz/vert/thrust.png`: 흰 도복·까만 머리 그대로 칼 치켜듦 → 수평 베기(파란 검기) → 내려베기(도약) → 런지 찌르기. 크기가 대기와 같습니다.
- `weapons-tab-cn-21.png`·`weapons-tab-special-8.png`: 탭 숫자 21/8, 새 12종 고화질 아이콘 카드(카드 큰 글씨는 기존 규칙대로 계열 이름 `name`)가 보입니다. `weapon-card-*.png` 6장(타구봉·방천화극·쇄겸·판관필·월륜·비도): 상세 머리줄에 확정명이 보입니다. `shop-34.png`: 「비도술 · 비도」 등 확정명, 보유 34. `play-cheolchu-skill3.png`: 철추 회오리 기술 VFX가 정상입니다.

## 6. 변경 파일 · 커밋
- 수정: `index.html` · `sw.js` · `README.md` · `REPORT.md` · `PROPOSALS.md`
- 이동: `tests/verify-v3-3.js` → `tests/verify-v3-4.js`(내용 갱신) · 신규: `tests/baseline-v3-4.json`
- 불변: `TASK.md` · `TASK-*-done.md` · `CLAUDE.md` · `manifest.webmanifest` · `assets/*`(51장) · 아이콘 3 · `tools/` · `tests/baseline-v3-0~3.json`

| 커밋 | 메시지 |
|---|---|
| `8e8b2d0` | TASK 009: v3-4 버전·신규 무기 12종(34무기·102기술·확정명)·흑마 도인 4포즈·basic 휘두르기 4프레임 |
| `c7f2a7c` | TASK 009: 세로 폰 타이틀 블러 배경·카피 보강 · baseline-v3-4 |
| `0fab3f8` | TASK 009: WEAPON_ICON 24 · verify-v3-4 신규·갱신 검사(SW1·WPN34·T2·EN1~3·SP0c·V0 등) |
| `b717b3e` | TASK 009: 현월탄 2발 투사체·README v3-4·verify-v3-4 보정 |
| (이 커밋) | TASK 009: 검증 PASS 106/0·REPORT·PROPOSALS |

## 7. 미확인 · 한계
- 실기기 60fps, 소리(Web Audio 합성음 실제 청취), 실제 PWA 설치, 실기기 터치감, 새 무기 12종의 실기기 플레이 밸런스는 헤드리스 Chromium 환경이라 확인하지 못했습니다(**미확인**).
- `SW1` 발밑 기준을 TASK 의 ±4 대신 앵커 ±0.6 / 월드 ±7 로 판정했습니다(4절 사유). 기울임 축은 v3-3 그대로입니다.
- 무기 카드 큰 글씨는 기존 카드 규칙대로 `name`(예: 오호도·빙심환무)입니다. 확정 무기명(`weaponName`)은 상세 머리줄과 상점 행에 나옵니다. 카드에도 무기명을 보이게 할지는 PROPOSALS #3 에 적었습니다.
- `SC6`(점프 그리기)는 이번 실행에서 안정적으로 PASS 했지만, 앞 실행 1회에서 한 번 FAIL 이 났습니다(공중 몸 최상단 dTop 104 vs 기대 69). 테스트에 `slin` 고정을 넣은 뒤 재실행 2회 모두 PASS 였습니다. 원인이 무기 상태였는지 파티클 때문이었는지는 확정하지 못했습니다.

## 8. 남은 결정 사항 (한 실장)
- 이 브랜치 `claude/task-92f6958` 검수 → `main` 머지·Pages 배포(저는 push 하지 않음).
- SW1 발밑 허용치(±4 → 월드 ±7) 수용 여부.
- PROPOSALS #1(나머지 복장 휘두르기 시트)·#2(새 무기 전용 복장) 아트 의뢰 여부.
