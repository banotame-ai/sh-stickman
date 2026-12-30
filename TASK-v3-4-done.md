# TASK.md — TASK 009. ⚔️ 졸라맨 무쌍 `v3-4` — 흑마 도인 4포즈(v2) · 기본 캐릭터 휘두르기 4프레임 · 신규 무기 12종(22→34무기·102기술, 보스 확정명) · 세로 폰 타이틀 보강

> **한 실장 발주 (2026-12-29 09:20 KST)** · **아홉 번째 발주** — `v3-3` 라이브(`main` `97a65e7`) 위에, 이시스 `#32`(HANDOFF-030 흑마 도인 v2 4포즈)·`#33`(HANDOFF-031 기본 캐릭터 휘두르기 4프레임) 납품을 **전처리해 넣고**, 보스가 09:03 KST 에 확정한 **신규 무기 12종 + 보스 확정 무기명** 으로 무기를 **22종 → 34종(102기술)** 으로 늘리고, `v3-3` 에서 남았던 **세로 폰 타이틀 빈 공간** 을 채운다.
> **대상 저장소**: `banotame-ai/sh-stickman` (Public · GitHub Pages `https://banotame-ai.github.io/sh-stickman/` · 하위 경로 `/sh-stickman/`)
> **앱 버전**: `APP_VER = 'v3-4'` ↔ `sw.js` `CACHE_NAME = 'sh-stickman-v3-4'` · **저장 키**: `stickmanMusou_v1` (**`v:3` 그대로 — 스키마 변경 없음**) · **테스트 핸들**: `window.__game` (기존 이름 유지 + `SPRITE_SWING`·`swingFrameFor` 추가)
> **이전 발주서**는 같은 저장소의 `TASK-v3-3-done.md` 에 **바이트 동일**(`8bd67bc0…`)로 보존돼 있다(참고용, 수정 금지). 이 문서에 없는 규칙·데이터·수치·기존 동작은 **`TASK-v3-3-done.md`·`TASK-v3-2-done.md`·`TASK-v3-1-done.md`·`TASK-v3-0-done.md`·`CLAUDE.md`** 를 그대로 따른다 — 특히 `CLAUDE.md` §2 Git(`main` push 금지)·§6 수호용 안전 톤.

---

## 준비된 자산 — 저장소 `assets/` 에 **이미 들어가 있음** (**수정·재저장·삭제 금지**)

이번 발주에서 **새로 추가된 파일 14개** — 한 실장이 전처리·실측·QA 미리보기까지 끝내고 커밋해 두었다. `downloads/` 원본(이시스 `#30 darkmage v2` · `#31 basic swing`)과 `v3-3` 예비 무기 아이콘 12종(`work/sh-stickman-v33/out_assets/weapons/`)에서 만들었다.

### A. 흑마 도인 v2 4포즈 스프라이트 1장 (1024×1024 RGBA · 2×2 = 512×512 4포즈: 좌상 `idle` · 우상 `run` · 좌하 `attack` · 우하 `musou`)

| 파일 | 내용 | 슬롯 (`SPRITE_ENEMIES`) | 바이트 | SHA-256 | `idleH` |
|---|---|---|---:|---|---:|
| `assets/sprite-boss-bamboo.png` | **흑마(黑魔) 도인 v2 4포즈** — 삿갓·보라 발광 눈·검은 도포·보라 검기 (재발주본: 사람형 확인, 말 머리 0) — 이시스 `#30` | **`bamboo`** (스테이지 1 보스 「대나무 도깨비 대장」) | 816,295 | `e3d08c0377843be24982f0bf00e17c9218149994cb9e075939b6234ba2614912` | **385** |

- **전처리 상태 (검증에 쓸 사실)** — `downloads/isis-HANDOFF-030-darkmage-v2.png`(이시스 초록 크로마 RGBA):
  - **despill(semi 규칙 · v3-3 반투명 시트와 동일)**: `alpha>0` 인 모든 픽셀에서 `g > max(r,b)+5 → g=max(r,b)` + 밝기 보정(`k=clamp(L0/L1,1,1.5)` 로 r·b 되살리고 g 는 `max(r2,b2)` 이하로 캡). **despilled = 34,510 px** (우상 `run` 칸 잔상 가장자리의 초록 크로마 기미가 대부분).
  - **결과**: **`greenExcess>10`(= g > max(r,b)+10, alpha>15) = 0 px** · `greenExcess>5` = 0 · **`alpha==0` 픽셀 RGB≠0 = 0개**(전부 `(0,0,0,0)`) · `alpha==0` 726,762 px · 반투명(0<alpha<255) 21,954 px · 4칸 모두 사분면 테두리 alpha = 0(`borderMaxAlpha` 0·0·0·0).
  - 시트 구조는 기존 4포즈 스프라이트와 같다: **프레임 (0,0)=사분면 왼쪽 위, (511,511)=오른쪽 아래**, 오른쪽(+X) 보기. 사분면 칸 `512×512`.
  - `idle` 칸 오른쪽 가장자리(x≈450~500, 몸통과 떨어진 속도선 조각)는 **그림 그대로 둔다**(지우지 않는다 — bbox `x1` 480).

### B. 실측 기준표 — 512×512 **프레임 로컬 좌표** (v3-1 §2-2 / v3-2 §준비된 자산 방식 그대로)

- **측정법**: `alpha>10` 연결 요소 중 12px 이하 부스러기 점을 뺀 주 실루엣 bbox. **`bottomY`** = 부츠(발바닥) 최하단 가로 ≥30px 연속 행(`solidBottom`). **`cx`** = 몸통·발 중심 — 사람이 각 칸을 눈으로 보고 정했다(삿갓·소매·검기 때문에 bbox 중심과 30~90px 다르다). 합성 미리보기(`preview-bamboo-4pose.png`)로 발밑 앵커를 확인했다.
- **`idleH`** = `idle` 칸의 `bottomY(491) − bbox y0(106)` = **385**. `k = SPRITE_H / idleH` (`SPRITE_H = 84`) → 월드 키 84px(보스는 기존 `o.scale = 1.8` → 151 world px).

| 슬롯 | `idle` (0,0) bottomY·cx | `run` (512,0) bottomY·cx | `attack` (0,512) bottomY·cx | `musou` (512,512) bottomY·cx | k = 84/idleH |
|---|---|---|---|---:|
| **`bamboo`** 흑마 도인 | **491 · 232** | **452 · 285** | **441 · 235** | **467 · 260** | 0.2182 |

- 참고 bbox (`x0–x1`, `y0–y1`): idle 73–480/106–493 · run 31–464/151–459 · attack 43–472/109–444 · musou 47–457/77–469.
- **`musou`(우하) `bottomY` 467** 은 **보라 불꽃 오라의 최하단**(발이 오라에 덮여 있어 `solidBottom` 467 그대로 — v3-3 `dragon musou` 452 와 같은 방식). `run`(우상)은 왼쪽으로 길게 끌리는 잔상이 `x=31` 까지 간다(테두리 닿음 0 — 그대로).
- 이 교체로 **`SPRITE_ENEMIES` 7키 중 6키(`soldier`·`spear`·`archer`·`iron`·`dragon`·`bamboo`)가 4포즈**, `shield`(방패병)만 단일 포즈다. `sprite-enemies-2.png` 는 이제 **아무도 쓰지 않는다**(파일은 지우지 말고 그대로 두되 `index.html` 참조 0 · `sw.js` PRECACHE 에서 뺀다 — §1).

### C. 기본 캐릭터 휘두르기 4프레임 1장 (1024×1024 RGBA · 2×2 → 4칸: 좌상 ①준비 → 우상 ②횡베기 → 좌하 ③종베기 → 우하 ④찌르기)

| 파일 | 내용 | 쓰는 곳 | 바이트 | SHA-256 | `idleH` |
|---|---|---|---:|---|---:|
| `assets/sprite-basic-swing.png` | **기본 무협 도복(`basic`) 휘두르기 4프레임** — 흰 여밈 도복 + 남색 트림 + 까만 원형 머리 + 은청 발광 눈 + 은백 직검 (정본 `sprite-basic.png` 과 같은 캐릭터) — 이시스 `#33` | **`basic` 복장의 연타 공격** (`SPRITE_SWING.basic` · §3) | 293,929 | `fb3a75403d16217bbc406f1427675bb83ba6e2de17af5a26d3783c6b0d6f2506` | **263** |

- **전처리**: `downloads/isis-HANDOFF-031-basic-swing.png` → `alpha==0` RGB `(0,0,0)` 초기화 + 미세 초록 despill(semi 규칙 `g > max(r,b)+5 → g=max(r,b)` + 밝기 보정). **despilled = 12,503 px** · **`greenExcess>10` = 0** · **`alpha==0` RGB≠0 = 0개** · `alpha==0` 922,271 px · 반투명 8,011 px · 4칸 테두리 alpha = 0.
- **4칸 구성** (모두 +X 오른쪽 보기, 512×512 칸): 좌상 **`windup`(① 준비/와인드업 — 뒤로 젖혀 칼을 위로 치켜듦)** · 우상 **`horiz`(② 횡베기 — 앞으로 내밀며 수평 참격)** · 좌하 **`vert`(③ 종베기 — 위→아래 내려치기)** · 우하 **`thrust`(④ 찌르기 — 앞다리 런지·직선 찌르기)**.

| 프레임 키 | 칸 (sx,sy) | `bottomY` | `cx` | 참고 bbox (x0–x1 / y0–y1) |
|---|---|---:|---:|---|
| **`windup`** ① 준비 | (0, 0) | **415** | **255** | 168–342 / 141–417 |
| **`horiz`** ② 횡베기 (1타) | (512, 0) | **406** | **190** | 73–450 / 195–409 |
| **`vert`** ③ 종베기 (2타) | (0, 512) | **406** | **240** | 109–389 / 121–448 |
| **`thrust`** ④ 찌르기 (3타) | (512, 512) | **402** | **195** | 63–448 / 194–403 |

- **`idleH` 263 의 근거 (반드시 지킬 것)**: 이 시트는 정본 `sprite-basic.png` 보다 **작게** 그려져 있다 — 머리 원 지름이 정본 `idle`/`attack` 칸 **169~171 px** vs 이 시트 **103~106 px** (≈0.615배). 그래서 `k = SPRITE_H / idleH` 에 **263** 을 쓰면 `k = 84/263 = 0.3194` → 머리 지름 104×0.3194 ≈ **33.2 world px** 로 정본 idle(`169×84/428 = 33.2`)과 정확히 같아진다(합성 미리보기 `preview-basic-swing.png` 로 확인). **`SPRITE_OUTFITS.basic.idleH`(428) 를 이 시트에 쓰면 캐릭터가 0.61배로 작아진다 — 반드시 `SPRITE_SWING.basic.idleH = 263` 을 쓴다.**
- `vert` 칸의 파란 검기 꼬리는 발바닥선(406) 아래 448 까지 내려온다(그림 그대로 — 자르거나 앵커를 바꾸지 않는다).
- `sprite-basic.png`(idle·run·attack·musou 4포즈 정본)는 **그대로 둔다** — 이 시트는 `basic` 복장의 **공격(attack) 프레임만** 대신한다(§3).

### D. 고화질 무기 아이콘 12장 (256×256 RGBA 투명 · 개별 PNG) — **신규 무기 12종 전용**

| 무기 id (확정 이름) | 파일 | 바이트 | SHA-256 |
|---|---|---:|---|
| `tagubong` (타구봉) | `assets/wpn-tagubong.png` | 45,438 | `d28ac343135d73048e480ae470a0d00f56017f301f9add6aa1ae80f57eb70077` |
| `ohodanmundo` (오호단문도) | `assets/wpn-ohodanmundo.png` | 25,655 | `ca4d0d6ce22b7abb4d2bee382cbc883a25236a309cb86b0b9a0d8769b3e1b0fa` |
| `bingsimssanghwan` (빙심 쌍환) | `assets/wpn-bingsimssanghwan.png` | 76,931 | `d1e51e5e528c291327fa34450c6997b4cb3cbaa64414fe30c75d0f89842383f4` |
| `baekubuchae` (백우부채) | `assets/wpn-baekubuchae.png` | 60,190 | `981e71ebd4de8563b917b32cd0cee73cc2c6e110736e21963b6da982f007e1a7` |
| `bangcheonhwageuk` (방천화극) | `assets/wpn-bangcheonhwageuk.png` | 38,700 | `4467a661e68dcbe2ef742aa897863d4681c55f85b82d5c8e8ba7cbb52f9c88a3` |
| `geomungo` (거문고) | `assets/wpn-geomungo.png` | 90,218 | `167c6c6606bbd245912aeb347380c781e5fcf9bf4adc61e6f51ccaf1ba9c7937` |
| `swaegeom` (쇄겸) | `assets/wpn-swaegeom.png` | 67,086 | `51fb2bfd5270038e4e0c92e04ae4122d5e0856862e20bb5c0187618911cf1ce6` |
| `pangwanpil` (판관필) | `assets/wpn-pangwanpil.png` | 78,207 | `fc84cd96f102e5e3bb3d27b9e5926dda50b0b1240da1cd122fa8f61363411f51` |
| `cheolchu` (철추) | `assets/wpn-cheolchu.png` | 71,340 | `255e9b199e9ea71694650a7f61dd5e9ecc472559e9c09620a150606cea7c85e3` |
| `singyeonggung` (신경궁) | `assets/wpn-singyeonggung.png` | 79,329 | `526b30be98a2c71fa5de0b15bfa0219710821ea7e7e313097afe067135cfdbc5` |
| `wollyun` (월륜) | `assets/wpn-wollyun.png` | 126,170 | `dc6788da012afcdfed5833770ae75cdc913c0b2c60456586407c52c550647f05` |
| `bido` (비도) | `assets/wpn-bido.png` | 72,806 | `2dfc85259ee14b6f3fe661f92ac92f5de46303e60f58fb5f8b1629eab0e8e74c` |

- 원본: `work/sh-stickman-v33/out_assets/weapons/` 의 v3-3 예비 아이콘 12종(`tagu·oho·bingsim·baekwoo·bangcheon·geomungo` ← `han-fixed-weapons-murim-batch2.png` / `saisin·meokbut·goldhammer·singung·chakram·mancheon` ← `isis-HANDOFF-026-weapons3.png`)을 **바이트 동일**로 이름만 확정 id 로 바꿔 넣었다. 모두 **256×256 RGBA · `alpha==0` RGB≠0 0 · alpha==0 픽셀 있음**.
- **`tagubong`(greenExcess>10 7,280px)의 초록 대나무 봉**과 **`bido`(10,181px)의 초록 비도 깃**은 **그림의 일부**(보스 확정 색: 사천당가 = 진한 초록)라 despill 하지 않았다. 나머지 10종은 0~125px(반짝임 끝)뿐.
- **기존 고화질 아이콘 12종**(`wpn-huashan` … `wpn-battleaxe`)과 합쳐 `WEAPON_ICON` 은 **24종** → 남은 10종(`slin`·`emei`·`kunlun`·`cheongseong`·`jeomchang`·`kongdong`·`jongnam`·`sonlimgwon`·`sonlimgak`·`sonlimjang`)은 기존 벡터 `drawWeaponIcon` 폴백 그대로.

### E. 자산 개수 정리 (검증 기대값)

- `assets/` 파일 **51개** = 사용 **47** + 미사용 **4**(참조용 `enemies-ref`·`outfits-ref`·`weapons-ref` 3 + 이제 안 쓰는 `sprite-enemies-2.png` 1).
- **사용 이미지 47장** = 기존 34 − `sprite-enemies-2.png` 1 + 신규 14(`sprite-boss-bamboo`·`sprite-basic-swing`·`wpn-*.png` 12).
  - 내역: 배경 3 · 영웅 9 · 적/보스 4포즈 6(`sprite-boss-iron`·`sprite-boss-dragon`·`sprite-boss-bamboo`·`sprite-enemy-soldier`·`sprite-enemy-archer`·`sprite-enemy-spear`) · `sprite-enemies-1`(shield) 1 · `sprite-basic-swing` 1 · VFX 2(`vfx-skills-musou`·`vfx-murim-musou`) · 무기 아이콘 24 · `title-keyart.jpg` 1 = **47**.
  - `index.html` 안의 파일 참조 **47종**(문자열로는 `./assets/title-keyart.jpg` 가 HTML `<img>` + 세로 타이틀 CSS `url()` 2곳 → **48회**).
  - `sw.js` `PRECACHE`: 자산 이미지 **47장**(png 46 + jpg 1) + 아이콘 3(`icon-192`·`icon-512`·`apple-touch-icon`) + 문서 3(`./`·`./index.html`·`./manifest.webmanifest`) = **53항목**.

---

## 0. 왜 — 보스 지시 (2026-12-29 08:5x~09:03 KST)

> **09:03 KST 카드 응답** — 「합격 마감 + v3-4 바로 발주 (확정 무기명 반영)」
> **무기 확정명 (절대 옛 이름 금지!)**: `사슬낫 → 쇄겸` · `먹붓 → 판관필` · `망치 → 철추` · `신궁 → 신경궁` · `차크람 → 월륜` · `만천화우 → 비도`
> **v3-3 에서 남긴 약속** — 「흑마 도인 v2(`#32`)·기본 캐릭터 휘두르기 4프레임(`#33`)은 `v3-4` 에서 연결」 · 「`batch2`·`weapons3` 예비 아이콘 12종은 `v3-4` 에서 새 무기로 투입」 · 「세로 폰 타이틀은 상단 키아트와 하단 버튼 사이 남색 빈 공간이 넓다 → `v3-4` 에서 보완」.

한 실장이 09:03 에 답한 4가지를 이번 `v3-4` 에서 끝낸다:

1. **흑마 도인 v2 4포즈 교체** — `SPRITE_ENEMIES.bamboo` 를 `assets/sprite-boss-bamboo.png` 4포즈 시트로(초록 크로마 despill 완료 · 앵커 실측표 §준비된 자산 A·B). 이로써 적·보스 7키 중 6키가 4포즈, `shield` 만 단일 포즈(§2).
2. **기본 캐릭터(`basic`) 휘두르기 4프레임** — `basic` 복장으로 공격할 때 **①준비(와인드업) → ②횡베기(1타) → ③종베기(2타) → ④찌르기(3타)** 4프레임 시트(`assets/sprite-basic-swing.png`)를 실제로 쓴다. 정본 흰 도복 + 남색 트림 + 까만 원형 머리 유지(§3).
3. **신규 무기 12종 + 보스 확정명 반영** — 무기 **22종 → 34종**(기술 66 → **102**, 무쌍 22 → **34**, 보법 22 → **34**). 확정명 6종(쇄겸·판관필·철추·신경궁·월륜·비도) + 나머지 6종(타구봉·오호단문도·빙심 쌍환·백우부채·방천화극·거문고). 고화질 아이콘 12종 추가(§4).
4. **세로 폰(390×844) 타이틀 레이아웃 보완** — 상단 키아트(16:9, ≈219px)와 하단 버튼(≈575px) 사이 **남색 빈 공간 ≈350px** 을 **키아트 블러 배경 채우기 + 붉은 달빛 후광 + 짧은 타이틀 카피** 로 자연스럽게 채운다(가로·태블릿 3뷰포트는 그대로)(§5).

**한 줄 목표**: `v3-3` 의 103개 검사(영웅 9·적 7키·VFX 9키·상점 두 구역·기본 복장+자동·타격 모션·발밑 이펙트·4포즈 적/보스 5종·타이틀 키아트)를 하나도 잃지 않고, ① 흑마 도인 4포즈 ② 기본 휘두르기 4프레임 ③ 신규 무기 12종(34무기·102기술·확정명) ④ 세로 타이틀 보강 을 60분 안에 구현·검증(FAIL 0)·보고까지 끝낸다.

### 반드시 지킬 여섯 줄

1. **`bamboo` → `sprite-boss-bamboo.png` 4포즈** — `idle (0,0) 491·232` · `run (512,0) 452·285` · `attack (0,512) 441·235` · `musou (512,512) 467·260` · `idleH 385`. `sprite-enemies-2.png` 참조 0(파일 유지·PRECACHE 제외).
2. **`basic` 공격 = `SPRITE_SWING.basic` 4프레임** — `idleH 263` · `windup (0,0) 415·255` · `horiz (512,0) 406·190` · `vert (0,512) 406·240` · `thrust (512,512) 402·195`. 프레임 선택: `atkBodyPose` **`phase==='windup'` → `windup`**, 그 뒤는 단계(`atkStep` 0/1/2) → `horiz`/`vert`/`thrust`. **다른 복장 8종은 기존 `attack` 프레임 그대로**(변경 0) · `basic` 의 idle·run·musou 도 `sprite-basic.png` 그대로.
3. **무기 34종** — `WEAPONS_RAW` 끝에 §4-2 의 12줄을 **그대로** 추가(확정명·id·수치·기술명·무쌍·보법·sfx·아이콘) · `SHOP_PRICE` 34키(340~600) · `WEAPON_ICON` 24키 · `VFX_THEME` 8키 · 탭 `21/5/8` · 카드 34 · 상점 `.sitem` 34 · **옛 이름(사슬낫·먹붓·망치·신궁·차크람·만천화우)은 게임 데이터 어디에도 0**.
4. **세로 폰 타이틀** — `@media (orientation:portrait)` 에서만 `#titleFill`(키아트 블러 배경)·`.tcopy`(짧은 카피)·키아트 아래 가장자리 페이드·하단 그라디언트. 가로 3뷰포트는 `display:none` 그대로 → v3-3 `T1` 회귀 0.
5. **회귀 0** — 기존 22무기 데이터(이름·수치·기술·가격) 불변 · 기존 자산 37장 불변 · `TASK-v3-3-done.md` 불변 · 적 `ENEMY`·`STAGES` 데이터 불변.
6. **`APP_VER='v3-4'` · `CACHE_NAME='sh-stickman-v3-4'` · PRECACHE 53항목(자산 이미지 47)** · `tests/verify-v3-3.js` → `verify-v3-4.js` 이동 · `baseline-v3-4.json` 새로 측정 → **FAIL 0** → 스크린샷 눈 확인 → `REPORT.md`·`PROPOSALS.md` → 브랜치 커밋(**`main` push 금지**).

---

## 1. 버전 범프 `v3-3` → `v3-4`

- `index.html`: `const APP_VER='v3-4'` · HTML 배지 **4곳** `#verBadge` · `.vb.vbw` · `.vb.vbs` · `#verBadgePlay` → `v3-4`.
- `sw.js`: `const CACHE_NAME = 'sh-stickman-v3-4';` · `PRECACHE` 에서 `'./assets/sprite-enemies-2.png'` **삭제** + 신규 14장 추가 → **자산 이미지 47장**(png 46 + jpg 1) + 아이콘 3 + 문서 3 = **53항목**. 전체 정본:
  ```js
  const PRECACHE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png',
    './assets/bg-moonlight.png', './assets/bg-stage2-autumn.png', './assets/bg-stage3-citadel.png', './assets/sprite-cheonma.png', './assets/sprite-wukong.png', './assets/sprite-arthur.png',
    './assets/sprite-basic.png', './assets/sprite-hwasan.png', './assets/sprite-shaolin.png',
    './assets/sprite-lancelot.png', './assets/sprite-lionheart.png', './assets/sprite-gilgamesh.png',
    './assets/sprite-basic-swing.png',
    './assets/sprite-enemies-1.png', './assets/vfx-skills-musou.png',
    './assets/sprite-boss-iron.png', './assets/sprite-boss-dragon.png', './assets/sprite-boss-bamboo.png', './assets/sprite-enemy-soldier.png', './assets/sprite-enemy-archer.png', './assets/sprite-enemy-spear.png',
    './assets/vfx-murim-musou.png', './assets/title-keyart.jpg',
    './assets/wpn-huashan.png', './assets/wpn-cheonma.png', './assets/wpn-cheongryongdo.png', './assets/wpn-yeouibong.png', './assets/wpn-nunchaku.png', './assets/wpn-wudang.png',
    './assets/wpn-knightsword.png', './assets/wpn-arondight.png', './assets/wpn-greatsword.png', './assets/wpn-rapier.png', './assets/wpn-ea.png', './assets/wpn-battleaxe.png',
    './assets/wpn-tagubong.png', './assets/wpn-ohodanmundo.png', './assets/wpn-bingsimssanghwan.png', './assets/wpn-baekubuchae.png', './assets/wpn-bangcheonhwageuk.png', './assets/wpn-geomungo.png',
    './assets/wpn-swaegeom.png', './assets/wpn-pangwanpil.png', './assets/wpn-cheolchu.png', './assets/wpn-singyeonggung.png', './assets/wpn-wollyun.png', './assets/wpn-bido.png'];
  ```
  서비스워커 5대 규칙·항목별 프리캐시·unredirect·network-first 3초·오프라인 카드 **불변**.
- `manifest.webmanifest`: 내용 그대로(수정 금지).
- **문구 갱신**: 타이틀 `.tleft` 부제 `<small>먹선 무협 · 22무기 66기술</small>` → **`먹선 무협 · 34무기 102기술`** · 주석 헤더 `WEAPONS 22 · 66기술` → `WEAPONS 34 · 102기술` · 무기 탭 숫자 `#tabCn small 15→21` · `#tabWest small 5` 그대로 · `#tabSpecial small 2→8` · `README.md` 전반(`22종→34종`, `66→102`, 아이콘 `12→24`, 탭 `21·5·8`, 가격 80~700, `sprite-enemies-2` 미사용, `bamboo` 4포즈, `basic` 휘두르기 4프레임, 세로 타이틀 보강).
- **하드코딩 22 정리**: `loadSave` 의 `weaponsUsed … .slice(0,22)` → `.slice(0,34)` · `selectWeapon`/`buyWeapon` 의 `SAVE.weaponsUsed.length<22` → `<34` (또는 `WEAPONS.length`). `SUMI_N=22`(먹선 굵기 상수)는 그대로.
- `UI.buildCards` 카드 태그 3항목에 추가: `w.group==='murim'?'무림 문파·세가 무기'` (기존 `sect`/`magyo`/`yeouibong`/`wuxia`/`west` 다음, 기본 `'특수 무기'` 앞).
- `README.md`: 버전 `v3-4` · 캐시 `sh-stickman-v3-4` · 검증 `tests/verify-v3-4.js` · **흑마 도인 4포즈** · **기본 휘두르기 4프레임** · **무기 34종 표(확정명 6 + 6)** · **세로 폰 타이틀 보강** · 파일 목록(신규 14 + PRECACHE 47 + 미사용 4) · "새 아트 투입 방법" 절 갱신.
- `tests/verify-v3-3.js` → `git mv tests/verify-v3-3.js tests/verify-v3-4.js` 후 `v3-3`→`v3-4`, `sh-stickman-v3-3`→`sh-stickman-v3-4`, 기본 스크린샷 폴더 `../_qa/shots/sh-stickman-v3-4/`, `VERSION === 'v3-3'` → `'v3-4'` 치환. 원본 `verify-v3-3.js` 는 남기지 않는다.
- **기준 해시**: `tests/baseline-v3-3.json`·`v3-2`·`v3-1`·`v3-0` 은 **지우지 말고 그대로 둔다**. v3-4 완성 시점 그림 기준을 **`tests/baseline-v3-4.json`** 으로 새로 측정해 커밋(테스트는 이 파일을 읽는다).

---

## 2. 흑마 도인 4포즈 교체 — `SPRITE_ENEMIES.bamboo`

### 2-1. 정본 스니펫 (v3-3 `bamboo` 한 줄 교체 — 다른 6줄 그대로)

```js
const SPRITE_ENEMIES = {
  /* soldier·spear·shield·iron·archer·dragon = v3-3 그대로 … */
  bamboo:{ src:'./assets/sprite-boss-bamboo.png', idleH:385, frames:{    // 스테이지 1 보스 '대나무 도깨비 대장' — 흑마(黑魔) 도인 v2 4포즈
    idle:{sx:0,sy:0,bottomY:491,cx:232}, run:{sx:512,sy:0,bottomY:452,cx:285},
    attack:{sx:0,sy:512,bottomY:441,cx:235}, musou:{sx:512,sy:512,bottomY:467,cx:260} } },
  /* dragon = v3-3 그대로 … */
};
```
- `drawEnemySprite` 의 `k = SPRITE_H/(S.idleH||sh)` · 프레임별 `F.cx`·`F.bottomY` → **코드 수정 없이 표만 바꾸면 4포즈가 돈다**. `whiteTint` 캐시 키(`img.src|sx|sy`)도 프레임별 자동 분리.
- `enemySpritePose(e, moving)`(v3-3 §6-2)는 모든 적·보스 공통이라 **`bamboo` 도 자동으로 4포즈 순환**(이동 `run` · 예고 `attack` · `lungeT>0`/보스 `musouT>0` → `musou` · 그 외 `idle`). `bossExec` 의 `e.musouT=0.45` 그대로.
- `UI.buildStages` 의 스테이지 카드 보스 그림도 자동으로 `idle` 사분면(0,0)을 쓴다.
- **`SPRITE_ENEMIES` 7키 유지** · `sprite-enemies-2.png` 는 `index.html`·`sw.js` 참조 0(파일은 `assets/` 에 그대로 둔다 — 지우지 말 것).
- `cx`·`bottomY` 는 §준비된 자산 B 표 그대로. 화면 검수에서 몸이 그림자 위에 어색하면 ±10px 조정 허용(조정 시 `REPORT.md` 기록).

---

## 3. 기본 캐릭터(`basic`) 휘두르기 4프레임 — `SPRITE_SWING`

### 3-1. 정본 스니펫

```js
/* v3-4 §3-1 기본 복장(basic) 휘두르기 4프레임 — 1024×1024 2×2: 좌상 windup(①준비) · 우상 horiz(②횡베기·1타) · 좌하 vert(③종베기·2타) · 우하 thrust(④찌르기·3타).
   idleH 263 = 정본 sprite-basic(idleH 428)과 머리 지름이 같아지는 값(k = 84/263 ≈ 0.3194 vs 84/428 ≈ 0.1963). 512×512 프레임 로컬 실측 앵커. */
const SPRITE_SWING = {
  basic: { src:'./assets/sprite-basic-swing.png', idleH:263, frames:{
    windup:{sx:0,  sy:0,  bottomY:415, cx:255},   // ① 준비(와인드업) — atkBodyPose phase 'windup'
    horiz: {sx:512,sy:0,  bottomY:406, cx:190},   // 1타 횡베기
    vert:  {sx:0,  sy:512,bottomY:406, cx:240},   // 2타 종베기
    thrust:{sx:512,sy:512,bottomY:402, cx:195}    // 3타 찌르기
  } }
};
/* 순수 함수: 복장·단계(0/1/2)·phase → 쓸 프레임 키. 시트 없는 복장은 null(기존 attack 프레임 유지). */
function swingFrameFor(outfitId, step, phase){
  const SW=SPRITE_SWING[outfitId]; if(!SW) return null;
  return phase==='windup' ? 'windup' : ['horiz','vert','thrust'][clamp(step|0,0,2)];
}
```
- **로드**: `loadSprites()` 안에서 `SPRITE_OUTFITS`/`SPRITE_ENEMIES`/`SPRITE_VFX` 와 함께 `SPRITE_SWING` 도 `loadSlot(S)` 한다(`for(const kind in SPRITE_SWING) …` 또는 `SPRITE_TABLES` 에 `swing:SPRITE_SWING` 추가 — `loadSlot` 이 `SLOT_IMG` 로 같은 src 1회만 요청). 로드 성공 시 `SW.ok===true`·`SW.img` 1024×1024.
- **`spriteSlots()`**: `{outfits:9, enemies:7, vfx:9, swing:['basic']}` — 기존 키(outfits·enemies·vfx) 개수 그대로 + `swing` 추가.
- **검증 편의**: `__game.SPRITE_SWING` · `__game.swingFrameFor` 노출.

### 3-2. `drawHeroSprite` 공격 분기 — 프레임만 바꾼다

v3-3 `drawHeroSprite(ctx, o)` 의 `pose==='attack'` 분기 안에서:
1. `const st=o.atkStep|0; const P=o.atk||atkBodyPose(st,(o.atkT||0)*0.3,0.3,false);` — 몸 변형(`fwd/rot/sx/sy` translate·rotate·scale, `pv=(rot>=0?1:-1)*22` 축)은 **v3-3 그대로** 적용.
2. **프레임 선택**:
   ```js
   const SWF=swingFrameFor(o.outfit.id, st, P.phase);
   const SW=SPRITE_SWING[o.outfit.id];
   if(SWF && SW && SW.ok && SW.img && SW.img.naturalWidth){ F=SW.frames[SWF]; k=SPRITE_H/SW.idleH; img=SW.img; }
   ```
   (`F`·`k`·`img` 를 `let` 로 바꿔 아래 `ctx.drawImage(img, F.sx, F.sy, 512, 512, -F.cx*kk+fwd, -F.bottomY*kk+bob, 512*kk, 512*kk)` 한 줄로 그린다. `kk=k*sc`(무쌍 확대와 같은 식).
3. `pose==='idle'|'run'|'musou'` 는 `SPRITE_OUTFITS[outfit.id]`(=`sprite-basic.png`) 그대로 — **바꾸지 않는다**.
4. **다른 복장(huashan·shaolin·cheonma·wukong·arthur·lancelot·lionheart·gilgamesh)** 은 `SPRITE_SWING` 키가 없으므로 `swingFrameFor` → `null` → v3-3 `attack` 프레임 그대로(변경 0).
5. **잔상 고스트**(`ghostSilhouette`·`spawnAtkGhost`)·판정(`doSwingHit`·`swingAngles`·`shape`·`reach`·`arc`·`kb`·`dmgMul`)·`ATK_MOTION`·`MOVE_FX`·`playerWeaponAng` 은 **그대로**. (고스트는 기존 `attack` 프레임 실루엣 재사용 — 바꾸지 않는다.)

| 구간 | `P.phase` | 쓰는 프레임 |
|---|---|---|
| 예비 `0~50ms` | `windup` | **`windup` (① 준비)** |
| 돌진 `50ms ~ hitT(dur×0.35)` | `strike` | `atkStep` 0 → **`horiz` (② 횡베기)** · 1 → **`vert` (③ 종베기)** · 2 → **`thrust` (④ 찌르기)** |
| 반동 `hitT ~ +80ms` / 복귀 | `recoil` / `recover` | 같은 단계 프레임 유지 |

- 예: 새 저장(`basic`)으로 1타 → 예비 `windup` → 돌진 `horiz` → 반동·복귀 `horiz`; 2타 `vert`; 3타 `thrust`. 22→34무기 어느 것을 들어도 `basic` 복장이면 이 4프레임이 쓰인다(무기와 무관 — 복장 기준).
- **기존 `basic` 공격 프레임(스틱맨 폴백·고스트 실루엣·타이틀 폴백)** 은 그대로 남는다(`sprite-basic.png` 수정 금지).

---

## 4. 신규 무기 12종 — 22 → **34무기 · 102기술 · 34무쌍 · 34보법**

### 4-1. 확정 표 (보스 확정명 · **옛 이름 금지**)

| # | id | 무기명 (`weaponName`) | 계열 이름 (`name`) | `sect` | `cat` / `group` | 가격 | 아이콘 | 고화질 VFX 테마 |
|---:|---|---|---|---|---|---:|---|---|
| 1 | tagubong | **타구봉** | 타구봉법 | 개방 | `cn` / `murim` | 340 | `wpn-tagubong.png` | `vfx-dragon` (황금 용 · 개방) |
| 2 | ohodanmundo | **오호단문도** | 오호도 | 하북팽가 | `cn` / `murim` | 360 | `wpn-ohodanmundo.png` | `vfx-tiger` (불꽃 호랑이 · 하북팽가) |
| 3 | bingsimssanghwan | **빙심 쌍환** | 빙심환무 | 설산 빙궁 | `cn` / `murim` | 380 | `wpn-bingsimssanghwan.png` | — |
| 4 | baekubuchae | **백우부채** | 백우선술 | 도사(道士) | `cn` / `murim` | 400 | `wpn-baekubuchae.png` | `vfx-taiji` (흑백 태극진 · 도사) |
| 5 | geomungo | **거문고** | 거문현음 | 음률(音律) | `cn` / `murim` | 420 | `wpn-geomungo.png` | — |
| 6 | swaegeom | **쇄겸** | 쇄겸술 | 암기(暗器) | `special` / `special` | 440 | `wpn-swaegeom.png` | — |
| 7 | bangcheonhwageuk | **방천화극** | 방천극 | 무신(武神) | `cn` / `murim` | 460 | `wpn-bangcheonhwageuk.png` | — |
| 8 | pangwanpil | **판관필** | 판관필법 | 필(筆) | `special` / `special` | 480 | `wpn-pangwanpil.png` | — |
| 9 | cheolchu | **철추** | 철추술 | 역사(力士) | `special` / `special` | 500 | `wpn-cheolchu.png` | — |
| 10 | singyeonggung | **신경궁** | 신경궁술 | 궁(弓) | `special` / `special` | 520 | `wpn-singyeonggung.png` | — |
| 11 | wollyun | **월륜** | 월륜술 | 월영(月影) | `special` / `special` | 560 | `wpn-wollyun.png` | — |
| 12 | bido | **비도** | 비도술 | 사천당가 | `special` / `special` | 600 | `wpn-bido.png` | `vfx-tang` (에메랄드 꽃비 폭풍 · 사천당가) |

- **확정명 6종**: `swaegeom`=**쇄겸** · `pangwanpil`=**판관필** · `cheolchu`=**철추** · `singyeonggung`=**신경궁** · `wollyun`=**월륜** · `bido`=**비도**.
- **옛 이름 금지**: `사슬낫` · `먹붓` · `망치` · `신궁` · `차크람` · `만천화우` 는 **무기명·계열 이름·기술명·무쌍명·보법명·desc 어디에도 쓰지 않는다**(`index.html` 안에 이 6개 문자열 0건).
- 탭: **중국 무협 21**(기존 15 + `murim` 6) · **서양 전설 무구 5** · **특수 무기 8**(기존 2 + 신규 6) = **34**. 카드 태그: `group==='murim'` → `무림 문파·세가 무기`, `special` → `특수 무기`.

### 4-2. `WEAPONS_RAW` 끝에 그대로 추가할 12줄 (정본 — 수치·이름·순서 변경 금지)

```js
/* v3-4 §4-2 신규 무기 12종 — 문파·세가 6(cn/murim) + 특수 6(special). 확정명: 쇄겸·판관필·철추·신경궁·월륜·비도 */
{id:'tagubong',cat:'cn',group:'murim',name:'타구봉법',weaponName:'타구봉',sect:'개방',c1:'#A8E04A',c2:'#6B4A1E',ink:'#E2FF9C',accent:'#B6F04A',
 desc:'대나무 마디가 우글우글한 개방의 보물 봉! 휙휙 돌리면 황금 용이 촤악 솟아올라요.',
 stats:{reach:130,comboTime:0.85,power:1.05,heavyCd:4.5,musouHits:24,musouTime:2.6,musouR:175},
 look:{type:'tagubong',len:84},spark:'leaf',idle:{ang:-1.9,pose:'staff'},
 combo:[C('앞찌르기','thrust','thrust','staffline',{arc:40}),C('크게 휘두르기','arc','sweep','arc',{arc:140}),C('땅 쿵 내려찍기','slam','slam','groundring',{arc:70,ring:80})],
 skills:[K('타구 한방','打狗一棒','타구한방','extend',1,2.1,4.5,{len:230,width:30},'bamboo-staff-extend','초록 대나무 봉이 쭉 늘어나 멀리 있는 적을 콕 찔러요.'),
  K('개방 연환봉','丐幫連環棒','연환봉','arc',5,0.9,6.0,{reach:140,arc:120},'beggar-ring-5','봉이 다섯 번 빙글빙글 돌며 초록 고리를 그려요.'),
  K('항룡 십팔봉','降龍十八棒','항룡봉','spin',10,0.8,10.0,{radius:175},'dragon-coil-10','봉을 휘두를 때마다 황금 용이 용솟음쳐요!')],
 musou:M('개방 용왕난무','丐幫龍王亂舞','dragon',[[0,0.86,'rush',1]],'beggar-dragon-storm'),
 dash:D('도화보','桃花步','leaf','대나무 잎사귀 발자국과 초록 바람을 남기며 사뿐히 움직여요.'),
 sfx:{swing:[520,1.0,0.3,0.45,0.6],hit:[480,0.3,'wood'],skill:[[300,0.7,'wood'],[520,0.5,'wind'],[240,0.9,'growl']],musou:[262,330,392,523,659],parry:null},
 pose:{idle:'봉 비스듬히'},aimArc:120},
{id:'ohodanmundo',cat:'cn',group:'murim',name:'오호도',weaponName:'오호단문도',sect:'하북팽가',c1:'#FF8A2A',c2:'#3A1A0A',ink:'#FFC04D',accent:'#FFA033',
 desc:'호랑이 줄무늬가 번쩍이는 넓은 도! 내려칠 때마다 불꽃 호랑이가 포효해요.',
 stats:{reach:118,comboTime:1.05,power:1.25,heavyCd:5.5,musouHits:16,musouTime:2.6,musouR:175},
 look:{type:'saber',len:72,w:15},spark:'ember',idle:{ang:-1.9,pose:'pole'},
 combo:[C('호랑이 사선 베기','arc','slash-down','steel',{arc:120}),C('역 사선 베기','arc','slash-up','steel',{arc:120}),C('호랑이 내려치기','slam','slam','crack',{arc:80,ground:true})],
 skills:[K('맹호일도','猛虎一刀','맹호일도','arcRing',2,2.1,5.5,{reach:155,arc:150,radius:115},'tiger-claw-arc','불꽃 호랑이 발톱 같은 주황 참격이 휙 휙!'),
  K('호랑이 돌진','虎跑斬','호랑돌격','dashLine',4,1.0,6.5,{dist:150,len:170,width:34,invT:0.2},'tiger-dash-4','불꽃 호랑이처럼 앞으로 달려가며 네 번 베어요.'),
  K('오호난무','五虎亂舞','오호난무','spin',9,0.8,10.0,{radius:175},'five-tiger-storm','다섯 마리 불꽃 호랑이가 빙글빙글 돌며 달려들어요!')],
 musou:M('하북 맹호폭풍','河北猛虎暴風','ringsFire',[[0,0.86,'rush',1]],'hebei-tiger-storm'),
 dash:D('호보','虎步','flame','불꽃 호랑이 발자국을 남기며 성큼 뛰어요.'),
 sfx:{swing:[180,0.9,0.4,0.5,0.7],hit:[90,0.35,'chop'],skill:[[70,1.0,'roar'],[110,0.6,'thud'],[65,1.1,'roar']],musou:[110,147,196,262,330],parry:null},
 pose:{idle:'도의 날을 앞세우기'},aimArc:120},
{id:'bingsimssanghwan',cat:'cn',group:'murim',name:'빙심환무',weaponName:'빙심 쌍환',sect:'설산 빙궁',c1:'#8FE3FF',c2:'#2F6BFF',ink:'#D6F6FF',accent:'#A9ECFF',
 desc:'서리 결정이 달린 하늘얼음 쌍환! 두 고리를 휙휙 돌리면 얼음가루가 눈처럼 흩날려요.',
 stats:{reach:95,comboTime:0.70,power:1.00,heavyCd:4.5,musouHits:26,musouTime:2.4,musouR:170},
 look:{type:'ringblade',len:30,blades:5,pair:true},spark:'ring',idle:{ang:0.4,pose:'nun'},
 combo:[C('고리 횡베기','arc','swing','ringsmall',{arc:120}),C('회전 2연','spin','spin','ringsmall',{arc:360,multi:2}),C('얼음 고리 찍기','slam','slam','ring',{arc:80,ring:70})],
 skills:[K('빙심 일환','冰心一環','빙심일환','proj',1,2.0,4.5,{dist:250,width:46,speed:640,look:'frostring'},'frost-ring-proj','하늘얼음 고리가 얼음가루를 끌며 멀리 날아가요.'),
  K('쌍환 회오리','雙環回輪','쌍환회전','spin',4,1.0,6.0,{radius:135},'frost-swirl-4','두 고리가 얼음 회오리를 만들며 네 번 돌아요.'),
  K('빙심 폭풍','冰心暴風','빙심폭풍','spin',10,0.75,10.0,{radius:175},'frost-petal-10','얼음꽃 열 송이가 터지며 눈보라가 몰아쳐요!')],
 musou:M('빙심 천지빙결','冰心天地氷結','windRings',[[0,0.86,'rings8',1]],'frost-heart-storm'),
 dash:D('빙설보','氷雪步','moon','얼음꽃 발자국과 반짝 눈가루를 남기며 미끄러져요.'),
 sfx:{swing:[2200,2.6,0.14,0.3,1.4],hit:[2600,0.25,'glass'],skill:[[1568,0.4,'chime'],[2093,0.35,'glass'],[1175,0.8,'glass']],musou:[523,659,784,1047,1319],parry:null},
 pose:{idle:'두 고리 어깨 옆에'},aimArc:120},
{id:'baekubuchae',cat:'cn',group:'murim',name:'백우선술',weaponName:'백우부채',sect:'도사(道士)',c1:'#F4F7FF',c2:'#3B5BDB',ink:'#FFFFFF',accent:'#BFD4FF',
 desc:'새하얀 학 깃으로 만든 부채! 부채를 펼치면 태극 바람과 칼바람이 휘몰아쳐요.',
 stats:{reach:105,comboTime:0.95,power:1.05,heavyCd:5.0,musouHits:20,musouTime:2.6,musouR:175},
 look:{type:'fan',len:46},spark:'star',idle:{ang:-0.6,pose:'guard'},
 combo:[C('부채 바람 베기','arc','sweep','cloud',{arc:120}),C('역 바람 베기','arc','sweep2','cloud',{arc:120}),C('부채 찌르기','thrust','thrust','line',{arc:40})],
 skills:[K('갈풍','葛風','갈풍','proj',2,1.6,4.5,{dist:230,width:70,speed:560,radius:110,look:'windblade'},'white-wind-orb','하얀 바람 칼날 두 개가 부채를 펼치며 날아가요.'),
  K('팔괘진','八卦陣','팔괘진','nova',3,1.1,6.5,{reach:150,radius:140},'bagua-3','땅에 팔괘 태극 무늬 세 개가 차례로 퍼져요.'),
  K('백우 태풍','白羽颱風','백우태풍','spin',10,0.75,10.0,{radius:175},'white-feather-storm','하얀 깃털 태풍이 휘몰아치며 열 번 베어요!')],
 musou:M('학익선풍진','鶴翼扇風陣','taiji',[[0,0.4,'circleL',1],[0.42,0.45,'circleR',1]],'crane-feather-array'),
 dash:D('풍려보','風履步','cloud2','구름 발자국과 하얀 깃털을 남기며 바람처럼 움직여요.'),
 sfx:{swing:[1100,2.0,0.22,0.35,1.2],hit:[880,0.3,'wind'],skill:[[660,0.7,'wind'],[880,0.5,'chime'],[520,0.9,'wind']],musou:[392,494,587,784,988],parry:null},
 pose:{idle:'부채 펼쳐 들기'},aimArc:110},
{id:'geomungo',cat:'cn',group:'murim',name:'거문현음',weaponName:'거문고',sect:'음률(音律)',c1:'#E8B066',c2:'#7A2E1A',ink:'#FFE9B8',accent:'#FFC76B',
 desc:'여섯 줄에서 먹빛 음파가 울려 퍼지는 신비한 거문고! 연주하면 별가루가 흩날려요.',
 stats:{reach:110,comboTime:1.00,power:1.10,heavyCd:5.5,musouHits:20,musouTime:3.0,musouR:190},
 look:{type:'zither',len:58},spark:'star',idle:{ang:-0.5,pose:'guard'},
 combo:[C('줄 튕기기','arc','sweep','soundwave',{arc:120}),C('역 튕기기','arc','sweep2','soundwave',{arc:120}),C('큰 음파 베기','arc','slam','soundring',{arc:90,ring:70})],
 skills:[K('초현일성','初絃一聲','초현일성','line',2,1.6,4.5,{len:240,width:46},'sound-wave-2','거문고 줄이 울리며 음파 두 줄기가 쭉 뻗어요.'),
  K('현월탄','絃月彈','현월탄','proj',2,1.5,5.5,{dist:240,width:56,speed:600,look:'soundmoon'},'crescent-sound-2','초승달 모양 음파 두 개가 날아가요.'),
  K('봉황 육현무','鳳凰六絃舞','육현무','spin',10,0.8,10.0,{radius:185},'phoenix-string-10','여섯 줄에서 봉황 음파가 쏟아지며 빙글빙글 돌아요!')],
 musou:M('천지현음곡','天地絃音曲','moon8',[[0,0.65,'eight',3],[0.68,0.18,'moon3',1]],'heavenly-zither'),
 dash:D('음률보','音律步','star','먹빛 음표 발자국과 별가루를 남기며 흐르듯 움직여요.'),
 sfx:{swing:[520,2,0.18,0.4,1.5],hit:[392,0.4,'bell'],skill:[[262,0.9,'bell'],[392,0.6,'chime'],[196,1.0,'bell']],musou:[196,262,330,392,523],parry:null},
 pose:{idle:'거문고 안고 서기'},aimArc:110},
{id:'swaegeom',cat:'special',group:'special',name:'쇄겸술',weaponName:'쇄겸',sect:'암기(暗器)',c1:'#B8C8E8',c2:'#6A4B2A',ink:'#E8F2FF',accent:'#C8DCFF',
 desc:'사슬 끝에 달린 날카로운 낫! 사슬을 휙 던지면 멀리 있는 적까지 낚아채요.',
 stats:{reach:135,comboTime:0.80,power:1.05,heavyCd:4.5,musouHits:24,musouTime:2.6,musouR:175},
 look:{type:'sickle',len:56},spark:'spark',idle:{ang:-0.8,pose:'guard'},
 combo:[C('사슬 낫 베기','arc','slash-down','chain',{arc:110}),C('사슬 휘감기','arc','sweep','chainring',{arc:130}),C('쇄겸 던지기','thrust','lunge','chainline',{arc:40,lunge:56})],
 skills:[K('쇄겸 투척','鎖鎌投擲','쇄겸투척','extend',1,2.1,4.5,{len:230,width:30},'chain-sickle-throw','사슬 낫이 쭉 뻗어나가 멀리 있는 적을 낚아채요.'),
  K('사슬 회오리','鎖風車','쇄겸회전','spin',4,1.0,6.0,{radius:140},'chain-whirl-4','사슬 낫이 빙글빙글 네 바퀴 돌며 휘몰아쳐요.'),
  K('쇄겸 난무','鎖鎌亂舞','쇄겸난무','spin',10,0.75,10.0,{radius:175},'chain-storm-10','사슬이 사방으로 쏘아져 나가며 열 번 낚아채요!')],
 musou:M('쇄겸 폭풍','鎖鎌暴風','leafStorm',[[0,0.86,'rush',1]],'chain-sickle-storm'),
 dash:D('쇄보','鎖步','crack','사슬 마디 발자국과 금속 불꽃을 남기며 미끄러져요.'),
 sfx:{swing:[1600,2.4,0.1,0.3,1.2],hit:[1200,0.18,'metal'],skill:[[2200,0.3,'metal'],[1400,0.4,'crackle'],[2600,0.7,'metal']],musou:[587,659,784,988,1175],parry:null},
 pose:{idle:'낫 사슬 늘어뜨리기'},aimArc:110},
{id:'bangcheonhwageuk',cat:'cn',group:'murim',name:'방천극',weaponName:'방천화극',sect:'무신(武神)',c1:'#A24BFF',c2:'#1A1030',ink:'#E6B8FF',accent:'#C98BFF',
 desc:'초승달 날이 양옆으로 달린 하늘의 창! 휘두르면 보랏빛 번개가 번쩍번쩍!',
 stats:{reach:150,comboTime:1.10,power:1.30,heavyCd:6.5,musouHits:18,musouTime:2.8,musouR:185},
 look:{type:'halberd',len:92},spark:'spark',idle:{ang:-1.9,pose:'pole'},
 combo:[C('큰 앞찌르기','thrust','thrust','line',{arc:36,lunge:60}),C('초승달 횡베기','arc','sweep','crescent',{arc:140}),C('번개 내려찍기','slam','slam','thunder',{arc:80,ground:true})],
 skills:[K('화극 일섬','畫戟一閃','화극일섬','dashLine',4,1.05,5.5,{dist:160,len:190,width:34,invT:0.2},'violet-halberd-4','보랏빛 창 끝으로 번개를 끌며 네 번 찔러요.'),
  K('방천 난무','方天亂舞','방천난무','arc',5,0.95,6.5,{reach:160,arc:140},'halberd-crescent-5','초승달 창날 다섯 개가 번개와 함께 이어져요.'),
  K('여포 천뢰격','呂布天雷擊','천뢰격','sky',5,1.45,10.5,{points:5,radius:125,reach:170},'thunder-halberd-5','하늘에서 보랏빛 번개 창 다섯 자루가 쾅쾅 떨어져요.')],
 musou:M('무쌍 뇌전화극','無雙雷電畫戟','thunder',[[0,0.86,'axeSpin',1]],'wushuang-thunder'),
 dash:D('쇄룡보','鎖龍步','bolt','보랏빛 번개 발자국을 남기며 쇄도해요.'),
 sfx:{swing:[420,1.1,0.3,0.45,0.8],hit:[150,0.3,'metal'],skill:[[180,0.7,'zap'],[90,0.9,'thunder'],[220,0.6,'metal']],musou:[110,147,165,220,294],parry:null},
 pose:{idle:'창 세워 들기'},aimArc:130},
{id:'pangwanpil',cat:'special',group:'special',name:'판관필법',weaponName:'판관필',sect:'필(筆)',c1:'#3A2A22',c2:'#C9A24A',ink:'#FFE2A0',accent:'#FFD25E',
 desc:'한 획에 큰 먹점이 펑 터지는 신비한 큰 붓! 먹선이 크게 휘둘러져요.',
 stats:{reach:118,comboTime:1.05,power:1.25,heavyCd:5.5,musouHits:16,musouTime:2.8,musouR:185},
 look:{type:'brush',len:70},spark:'glyph',idle:{ang:-0.9,pose:'guard'},
 combo:[C('먹줄 사선 그리기','arc','slash-down','sumi',{arc:120}),C('역 먹줄','arc','slash-up','sumi',{arc:120}),C('큰 먹점 찍기','slam','slam','inkdot',{arc:80,ring:90})],
 skills:[K('판관의 한 획','判官一劃','한획','slashX',1,2.2,5.5,{len:160,width:200},'giant-ink-stroke','붓이 크게 휙! 커다란 먹줄 한 획이 앞을 가릅니다.'),
  K('먹점 폭발','墨點爆發','먹점폭발','nova',3,1.1,6.5,{reach:150,radius:140},'ink-blot-3','땅에 떨어진 큰 먹점 세 개가 펑펑 터져요.'),
  K('파묵난무','破墨亂舞','파묵난무','spin',10,0.8,10.0,{radius:185},'ink-storm-10','먹물 방울이 사방으로 튀며 열 번 크게 그어요!')],
 musou:M('천지 파묵','天地破墨','brushMoon',[[0,0.86,'moons6',1]],'heaven-earth-ink'),
 dash:D('묵적보','墨跡步','glyph','먹 발자국과 금빛 별가루를 남기며 미끄러져요.'),
 sfx:{swing:[220,0.9,0.35,0.5,1.6],hit:[120,0.4,'thud'],skill:[[90,1.0,'thud'],[140,0.8,'water'],[60,1.2,'thud']],musou:[131,165,196,262,330],parry:null},
 pose:{idle:'붓 크게 쥐기'},aimArc:110},
{id:'cheolchu',cat:'special',group:'special',name:'철추술',weaponName:'철추',sect:'역사(力士)',c1:'#FFC83D',c2:'#2F5BFF',ink:'#FFE9A3',accent:'#FFD452',
 desc:'황금빛 머리와 파란 보석이 박힌 커다란 철추! 내려치면 땅이 쿵하고 울려요.',
 stats:{reach:128,comboTime:1.25,power:1.35,heavyCd:6.5,musouHits:14,musouTime:2.8,musouR:185},
 look:{type:'hammer',len:70},spark:'spark',idle:{ang:-2.3,pose:'shoulder'},
 combo:[C('큰 가로 휘두르기','arc','sweep','hammer',{arc:140}),C('역회전','arc','sweep2','hammer',{arc:140}),C('쿵 내려찍기','slam','slam','quakering',{arc:80,ring:90})],
 skills:[K('천근 철추','千斤鐵鎚','천근철추','dash',2,2.0,4.5,{dist:120,radius:130,dashDur:0.3},'hammer-jump-smash','철추를 높이 들고 뛰어올라 쿵! 땅을 내려찍어요.'),
  K('대지 강타','大地強打','대지강타','ring',2,1.7,6.5,{radius:160,cracks:3},'hammer-crack-3','철추로 내려찍어 땅이 세 갈래로 갈라져요.'),
  K('회오리 철추','回轉鐵鎚','철추회전','spin',4,1.1,5.5,{radius:150},'hammer-whirl-4','황금 철추가 네 번 빙글빙글 돌아요.')],
 musou:M('천근 폭풍','千斤暴風','cracks8',[[0,0.86,'chain',1]],'hammer-quake-storm'),
 dash:D('천근보','千斤步','bolt','쿵쿵 발자국과 별가루를 남기며 묵직하게 움직여요.'),
 sfx:{swing:[200,0.8,0.4,0.5,0.7],hit:[80,0.35,'chop'],skill:[[60,0.9,'thud'],[140,0.6,'chop'],[45,1.2,'thunder']],musou:[98,131,165,208,262],parry:null},
 pose:{idle:'철추 어깨에'},aimArc:140},
{id:'singyeonggung',cat:'special',group:'special',name:'신경궁술',weaponName:'신경궁',sect:'궁(弓)',c1:'#FFD24A',c2:'#4FA8FF',ink:'#FFF2B8',accent:'#8FD3FF',
 desc:'황금빛 날개 장식이 달린 신비한 활! 화살을 쏠 때마다 별빛이 반짝반짝!',
 stats:{reach:170,comboTime:0.85,power:1.05,heavyCd:4.5,musouHits:20,musouTime:2.6,musouR:180},
 look:{type:'bow',len:52},spark:'star',idle:{ang:0.0,pose:'point'},
 combo:[C('빠른 화살','thrust','thrust','arrow',{arc:30}),C('두 발 화살','thrust','thrust','arrow2',{arc:30,multi:2}),C('세 발 화살','thrust','lunge','arrow3',{arc:34,multi:3})],
 skills:[K('신경 연사','神弓連射','신경연사','multiProj',3,1.3,4.5,{n:3,dist:260,speed:760},'star-arrow-3','반짝이는 화살 세 발이 부채꼴로 날아가요.'),
  K('유성 화살','流星箭','유성화살','sky',3,1.5,5.5,{points:3,radius:70,reach:190},'falling-star-arrow-3','하늘에서 유성 화살 세 발이 별빛 꼬리를 끌며 떨어져요.'),
  K('만천화살비','萬千箭雨','화살비','multiProj',8,0.9,10.0,{n:8,dist:240,speed:800,radius:160,sky:true},'arrow-rain-8','하늘에서 황금 화살 여덟 발이 빗발치듯 쏟아져요!')],
 musou:M('천궁 별빛폭풍','天弓星光暴風','starfall',[[0,0.86,'rain',1]],'heaven-bow-storm'),
 dash:D('경풍보','勁風步','star','별빛 화살 발자국을 남기며 날쌔게 물러나요.'),
 sfx:{swing:[1000,2.0,0.1,0.3,1.4],hit:[800,0.2,'ping'],skill:[[1200,0.3,'ping'],[1600,0.25,'ping'],[1000,0.6,'star']],musou:[523,659,784,1047,1319],parry:null},
 pose:{idle:'활 앞으로 들기'},aimArc:90},
{id:'wollyun',cat:'special',group:'special',name:'월륜술',weaponName:'월륜',sect:'월영(月影)',c1:'#FFE066',c2:'#3B6FE0',ink:'#BFE4FF',accent:'#8FD0FF',
 desc:'보름달처럼 둥근 톱니 바퀴! 휙 던지면 부메랑처럼 돌아오며 별빛을 그려요.',
 stats:{reach:100,comboTime:0.65,power:0.95,heavyCd:4.0,musouHits:30,musouTime:2.4,musouR:175},
 look:{type:'ringblade',len:34,blades:8},spark:'star',idle:{ang:0.5,pose:'nun'},
 combo:[C('월륜 횡베기','arc','swing','ringsmall',{arc:120}),C('회전 2연','spin','spin','ringsmall',{arc:360,multi:2}),C('큰 달 원 휘두르기','spin','spin','ringbig',{arc:360,reach2:1.15})],
 skills:[K('월륜 투척','月輪投擲','월륜투척','proj',1,2.0,4.5,{dist:270,width:50,speed:700,look:'moonring'},'moon-ring-throw','달처럼 동그란 월륜이 휙 날아가 부메랑처럼 돌아와요.'),
  K('쌍륜 회전','雙輪回轉','쌍륜회전','spin',4,1.5,6.0,{radius:140},'double-ring-4','월륜 두 개가 앞뒤로 빙글빙글 네 번 돌아요.'),
  K('만월 회전','滿月回舞','만월회전','spin',10,0.75,10.0,{radius:180},'fullmoon-rings-10','보름달 고리 열 개가 겹겹이 퍼지며 휘몰아쳐요!')],
 musou:M('만월륜무','滿月輪舞','flash4',[[0,0.55,'lines4',2],[0.58,0.28,'rings',1]],'full-moon-ring-dance'),
 dash:D('월영보','月影步','moon','초승달 잔상과 별가루만 남기고 사라져요.'),
 sfx:{swing:[1800,2.6,0.08,0.28,1.4],hit:[2400,0.14,'metal'],skill:[[2200,0.3,'metal'],[2800,0.25,'ping'],[1800,0.6,'star']],musou:[587,784,988,1175,1568],parry:null},
 pose:{idle:'월륜 손 위에 올리기'},aimArc:110},
{id:'bido',cat:'special',group:'special',name:'비도술',weaponName:'비도',sect:'사천당가',c1:'#2EE68A',c2:'#0E5B3A',ink:'#B6FFD6',accent:'#4CFF9E',
 desc:'초록빛 깃털 같은 비도 여러 자루! 한꺼번에 휙휙 던지면 초록 꽃잎 폭풍이 쏟아져요.',
 stats:{reach:140,comboTime:0.75,power:1.05,heavyCd:4.5,musouHits:26,musouTime:2.6,musouR:180},
 look:{type:'darts',len:38},spark:'leaf',idle:{ang:0.1,pose:'extend'},
 combo:[C('비도 찌르기','thrust','thrust','line',{arc:32}),C('연속 비도','thrust','thrust','line2',{arc:32,multi:2}),C('비도 세 자루','thrust','lunge','line3',{arc:36,multi:3})],
 skills:[K('화우비도','花雨飛刀','화우비도','multiProj',5,1.1,4.5,{n:5,dist:240,speed:780},'emerald-dart-5','초록 비도 다섯 자루가 꽃잎처럼 흩날리며 날아가요.'),
  K('화우 폭풍','花雨暴風','화우폭풍','spin',5,1.0,6.5,{radius:150},'emerald-petal-5','초록 꽃잎 폭풍이 다섯 번 휘몰아쳐요.'),
  K('화우난무','花雨亂舞','화우난무','multiProj',8,0.85,10.0,{n:8,dist:250,speed:820,radius:160,sky:true},'emerald-rain-8','하늘에서 초록 비도 여덟 자루가 꽃비처럼 쏟아져요!')],
 musou:M('사천 화우폭풍','四川花雨暴風','petalStorm',[[0,0.86,'rush',1]],'sichuan-petal-storm'),
 dash:D('화우보','花雨步','petal','초록 꽃잎 발자국과 별가루를 남기며 스쳐 가요.'),
 sfx:{swing:[2000,2.4,0.09,0.28,1.3],hit:[1400,0.16,'ping'],skill:[[1800,0.3,'ping'],[1200,0.3,'ping'],[2200,0.6,'chime']],musou:[523,659,784,988,1319],parry:null},
 pose:{idle:'비도 부채꼴로 들기'},aimArc:100}
```

- **기존 22종 줄은 한 글자도 바꾸지 않는다**(그 위에 그대로 있고, 12줄은 맨 끝 `battleaxe` 줄 뒤에 쉼표를 붙여 이어 쓴다).
- `short` 는 모두 4자 이하 → 하단 기술 버튼 라벨 잘림 0. `spark` 는 기존 8종(`star`·`petal`·`leaf`·`ring`·`spark`·`ember`·`glyph`·`dust`) 중 하나만. `skill kind`·`musou kind`·`dash style` 은 **전부 기존 것 재사용**(새 kind 없음 — `skillTiming`·스킬 실행·`musouFx` switch 그대로 동작).

### 4-3. 가격표 `SHOP_PRICE` 확장 (34키 · 오름차순 정본)

```js
const SHOP_PRICE = { slin:0, huashan:0, cheongseong:80, sonlimgwon:90, emei:100, jeomchang:100, sonlimgak:110, wudang:120, sonlimjang:130,
  kunlun:200, jongnam:200, nunchaku:220, kongdong:240, cheongryongdo:260, cheonma:300, yeouibong:320,
  tagubong:340, ohodanmundo:360, bingsimssanghwan:380, baekubuchae:400, geomungo:420, swaegeom:440,
  knightsword:450, bangcheonhwageuk:460, rapier:480, pangwanpil:480, arondight:500, cheolchu:500, singyeonggung:520,
  wollyun:560, greatsword:600, bido:600, ea:650, battleaxe:700 };
```
- **상점 미구매 정렬 기대값(새 저장 = slin·huashan 보유, 나머지 32종)**: `cheongseong 80` · `sonlimgwon 90` · `emei 100` · `jeomchang 100` · `sonlimgak 110` · `wudang 120` · `sonlimjang 130` · `kunlun 200` · `jongnam 200` · `nunchaku 220` · `kongdong 240` · `cheongryongdo 260` · `cheonma 300` · `yeouibong 320` · `tagubong 340` · `ohodanmundo 360` · `bingsimssanghwan 380` · `baekubuchae 400` · `geomungo 420` · `swaegeom 440` · `knightsword 450` · `bangcheonhwageuk 460` · `rapier 480` · `pangwanpil 480` · `arondight 500` · `cheolchu 500` · `singyeonggung 520` · `wollyun 560` · `greatsword 600` · `bido 600` · `ea 650` · `battleaxe 700` — **가격 비내림차순**(동가격은 `WEAPONS_RAW` 원래 순서: rapier→pangwanpil · arondight→cheolchu · greatsword→bido).
- `grantAllWeapons(3)` 뒤: owned 34(장착 중 먼저 → 가격순), shop 0 + `#shopUnowned .sempty`.
- **Lv.1~3 기술 해금** — 기존 규칙 그대로 34무기 전부 적용(새 저장 Lv.1 = 기술1만, Lv.2 → 기술2, Lv.3 → 기술3; `#wSkills .slk` · `SK1` 34무기 34/34).

### 4-4. 아이콘 24종 · VFX 테마 8키 · 자동 복장

```js
const WEAPON_ICON = {
  huashan:'./assets/wpn-huashan.png', cheonma:'./assets/wpn-cheonma.png', cheongryongdo:'./assets/wpn-cheongryongdo.png',
  yeouibong:'./assets/wpn-yeouibong.png', nunchaku:'./assets/wpn-nunchaku.png', wudang:'./assets/wpn-wudang.png',
  knightsword:'./assets/wpn-knightsword.png', arondight:'./assets/wpn-arondight.png', greatsword:'./assets/wpn-greatsword.png',
  rapier:'./assets/wpn-rapier.png', ea:'./assets/wpn-ea.png', battleaxe:'./assets/wpn-battleaxe.png',
  tagubong:'./assets/wpn-tagubong.png', ohodanmundo:'./assets/wpn-ohodanmundo.png', bingsimssanghwan:'./assets/wpn-bingsimssanghwan.png',
  baekubuchae:'./assets/wpn-baekubuchae.png', bangcheonhwageuk:'./assets/wpn-bangcheonhwageuk.png', geomungo:'./assets/wpn-geomungo.png',
  swaegeom:'./assets/wpn-swaegeom.png', pangwanpil:'./assets/wpn-pangwanpil.png', cheolchu:'./assets/wpn-cheolchu.png',
  singyeonggung:'./assets/wpn-singyeonggung.png', wollyun:'./assets/wpn-wollyun.png', bido:'./assets/wpn-bido.png'
};
const VFX_THEME = { slin:'vfx-dragon', greatsword:'vfx-tiger', huashan:'vfx-tang', wudang:'vfx-taiji',
  tagubong:'vfx-dragon', ohodanmundo:'vfx-tiger', bido:'vfx-tang', baekubuchae:'vfx-taiji' };
```
- `drawWeaponVisual` 은 그대로(로드된 PNG 24종 → 이미지, 나머지 10종 `slin`·`emei`·`kunlun`·`cheongseong`·`jeomchang`·`kongdong`·`jongnam`·`sonlimgwon`·`sonlimgak`·`sonlimjang` → 벡터 폴백 `false`).
- **`VFX_THEME` 재사용 매칭**: 개방 `tagubong` → `vfx-dragon`(황금 용) · 하북팽가 `ohodanmundo` → `vfx-tiger`(불꽃 호랑이) · 사천당가 `bido` → `vfx-tang`(에메랄드 꽃비 폭풍) · 도사 `baekubuchae` → `vfx-taiji`(흑백 태극진). 기존 `slin`·`greatsword`·`huashan`·`wudang` 그대로. → 기술3·무쌍 시작에 자동 연동(§v3-3 §7 호출 그대로, 코드 수정 0).
- **자동 복장**: `WEAPON_OUTFIT` 표는 **바꾸지 않는다** → 새 12무기는 표에 없으므로 `outfitForWeapon(id) === 'basic'`. (매핑 11종 / basic 23종.)

### 4-5. 신규 `look.type` 11종 — `drawWeapon` 에 새 `case` 추가 (게임 안에서 든 무기 그림 · 아이콘 폴백용)

기존 `switch(k.type)` 에 다음 11개 `case` 를 추가한다(기존 12개 `case` 불변). `L = len || k.len`. 색은 `w.c1`·`w.c2`·`w.accent`·`w.ink` 를 쓴다. (`weaponTipLen` 은 `default: k.len` 그대로 → 수정 불필요. `computeJoints` 의 두 손 들기 목록에 `tagubong`·`halberd`·`hammer`·`saber` 를 넣는 것은 **선택**(시각만, 판정 무관).)

| `look.type` | 쓰는 무기 | 그림 지침 (간결하게, 기존 `staff`/`axe`/`dao` 수준의 셀 셰이딩) |
|---|---|---|
| `tagubong` | `tagubong` | 초록 대나무 봉(굵기 5, `L` 84): 마디 갈색 띠 4개(`c2`) · 끝에 초록 잎사귀 2장 · 손잡이 감개 |
| `saber` | `ohodanmundo` | 넓은 도(`w` 15 · `L` 72): 살짝 굽은 은회 날 + 주황/검정 호랑이 줄무늬 5줄 · 호랑이 얼굴 코등이(`c2`) · 붉은 술 |
| `ringblade` | `bingsimssanghwan`(`pair:true, blades:5`) · `wollyun`(`blades:8`) | 원형 톱니 고리: 반지름 `L` · 톱니 `blades` 개(`c1`) · 안쪽 보석/별(`c2`). `pair:true` 면 고리 하나 더(작게, 반대 각도) |
| `fan` | `baekubuchae` | 펼친 부채: 부채꼴 깃 7장(`c1` 흰색) · 파란 자루(`c2`) · 손잡이 술 |
| `halberd` | `bangcheonhwageuk` | 창대(`L` 92) + 긴 창날 + 양옆 초승달 날 2개(`c1` 보라) · 술(`c2`) |
| `zither` | `geomungo` | 거문고 몸통(`L` 58, `c2` 목재) + 줄 6개(`c1`) + 반짝 별가루 |
| `sickle` | `swaegeom` | 초승달 낫날(`c1` 강철) + 자루(`c2`) + 사슬 점선 5마디 |
| `brush` | `pangwanpil` | 긴 붓대(`L` 70, `c2` 금장) + 큰 붓털(먹 `c1`) + 먹방울 2개 |
| `hammer` | `cheolchu` | 자루(`L` 70) + 황금 철추 머리(`c1`) + 파란 보석(`c2`) |
| `bow` | `singyeonggung` | 활 몸체 반원(`c2` 하늘) + 시위 + 황금 날개 장식(`c1`) + 화살 한 자루 |
| `darts` | `bido` | 초록 비도 3자루 부채꼴(각 −0.25 / 0 / +0.25 rad · 길이 `L`) + 깃(`c2`) |

- 무기 드로잉은 `drawWeapon(ctx,id,hx,hy,ang,len)` 의 기존 `L=len||k.len` 그대로 → 새 타입도 같은 셀 셰이딩 톤(잉크 외곽선 `INKC` 1.5~1.7 · 하이라이트 · accent 오라)으로 그린다.

---

## 5. 세로 폰(390×844) 타이틀 레이아웃 보완

**현상** — `v3-3` 세로 폰 타이틀(`work/sh-stickman-verify-v33/v33-04-portrait-390x844.png`): 키아트가 상단 16:9(390×219)로 끝나고 하단 버튼(top ≈ 575px)까지 **≈350px 의 남색 단색(#070A22→#0E1236) 빈 공간** — 꽃잎 14개만 떠다녀 밋밋하다(보스 지시).

**정본** — `@media (orientation:portrait)` 에서만:

1. **키아트 블러 배경 채우기** — `#titleFill` (새 `div`, `#scTitle` 첫 자식): 화면 전체에 `title-keyart.jpg` 를 `cover` 로 깔고 `blur(26px) brightness(.42) saturate(1.15)` + `transform:scale(1.22)` → 빈 공간이 키아트의 흐린 빛·붉은 달·꽃빛으로 자연스럽게 이어진다.
2. **키아트 아래 가장자리 페이드** — `#titleKeyart` 에 `mask-image: linear-gradient(#000 78%, transparent 100%)` → 16:9 그림이 블러 배경으로 부드럽게 녹는다.
3. **붉은 달빛 후광 + 짧은 타이틀 카피** — 새 `div.tcopy` (`#scTitle` 의 `.tleft` 다음, `aria-hidden="true"`): `<b>먹선이 춤추는 무림</b>` + `<span>34무기 · 102기술</span>`. 뒤에 `::before` 원형 radial-gradient(`rgba(200,50,31,.42)` → 0) 후광.
4. **하단 그라디언트 스크림** — `#scTitle.art::after`: 아래 34% 를 `rgba(7,10,34,0)` → `rgba(7,10,34,.9)` → 버튼·버전 배지(`z-index:2`)가 배경 위에 또렷하게.
5. **가로·태블릿 3뷰포트(844×390 · 1024×768 · 1280×800)**: `#titleFill{display:none}`·`.tcopy{display:none}` → **v3-3 `T1` 그대로**(버튼 하단 1줄, 키아트 로고·3인방 안 가림).

### 5-1. 정본 스니펫

HTML (`#scTitle` 안):
```html
<section id="scTitle" class="screen on">
  <div id="titleFill" aria-hidden="true"></div>
  <img id="titleKeyart" src="./assets/title-keyart.jpg" alt="" aria-hidden="true" draggable="false">
  <canvas id="tcv"></canvas>
  <div class="tleft"> …그대로… </div>
  <div class="tcopy" aria-hidden="true"><b>먹선이 춤추는 무림</b><span>34무기 · 102기술</span></div>
  <div class="tbtns"> …버튼 5개 그대로… </div>
  <div class="vb" id="verBadge">v3-4</div>
</section>
```
CSS (v3-3 타이틀 블록 끝에 추가):
```css
#titleFill{display:none}
#scTitle.art .tcopy{display:none}
@media (orientation:portrait){
  #scTitle.art #titleFill{display:block;position:absolute;inset:0;z-index:0;pointer-events:none;
    background:url('./assets/title-keyart.jpg') center 36%/cover no-repeat;filter:blur(26px) brightness(.42) saturate(1.15);transform:scale(1.22)}
  #scTitle.art #titleKeyart{z-index:1;-webkit-mask-image:linear-gradient(#000 78%,transparent 100%);mask-image:linear-gradient(#000 78%,transparent 100%)}
  #scTitle.art #tcv{z-index:2}
  #scTitle.art .tcopy{display:flex;position:absolute;z-index:2;left:0;right:0;top:calc(56.25vw + var(--sat) + 34px);
    flex-direction:column;align-items:center;gap:6px;padding:0 16px;pointer-events:none;text-align:center}
  #scTitle.art .tcopy::before{content:'';position:absolute;left:50%;top:50%;width:min(74vw,340px);aspect-ratio:1;transform:translate(-50%,-50%);
    border-radius:50%;z-index:-1;background:radial-gradient(circle,rgba(200,50,31,.42),rgba(200,50,31,0) 68%)}
  #scTitle.art .tcopy b{font-size:24px;font-weight:900;letter-spacing:2px;color:#FFE9A8;text-shadow:0 2px 0 #07080a,0 0 14px rgba(255,180,90,.55)}
  #scTitle.art .tcopy span{font-size:15px;font-weight:800;letter-spacing:3px;color:#BFE0FF;text-shadow:0 1px 0 #07080a,0 2px 6px rgba(0,0,0,.8)}
  #scTitle.art::after{content:'';position:absolute;left:0;right:0;bottom:0;height:34%;z-index:1;pointer-events:none;
    background:linear-gradient(rgba(7,10,34,0),rgba(7,10,34,.9) 70%)}
  #scTitle.art .tbtns,#scTitle.art .vb{z-index:3}
}
```
- JS 변경 **0** (`renderTitle` 의 꽃잎 14개가 이미 화면 전체 — `v.cw×v.ch` — 에 떠서 `.tcopy`·블러 위로 지나간다). `#scTitle.art` 클래스·`TITLE_ART` 로직 그대로.
- `overflow:hidden`(`#scTitle`) 유지 → `transform:scale(1.22)` 블러 배경이 화면 밖으로 넘쳐도 스크롤 0.
- **금지**: 가로 3뷰포트에 `.tcopy`·`#titleFill` 보이기 · 키아트를 어둡게 덮는 스크림(키아트 위) · 카피를 키아트 로고/얼굴 위에 겹치기 · `title-keyart.jpg` 재저장.

---

## 6. 기존 기준 유지 (회귀 0) — v3-4 에서 기대값이 바뀌는 항목

- **데이터 불변**: **기존 22무기**의 id·name·weaponName·sect·c1·c2·ink·accent·desc·stats·look·combo 3타·skills 3·musou·dash·sfx·price **한 글자도 불변** · `OUTFITS` 9 · `STAGES` 3(보스 id·이름·hp·band·패턴) · `ENEMY` 4 · `DIFF` 3 · `GOLD_*` · `LEVEL_COST` · `SAVE_KEY` · `window.__game` 기존 이름.
- **v3-3 기능 그대로**: 상점 두 구역 정렬 · 기본 복장 `basic` + 자동 복장(매핑 11) · `ATK_MOTION`·`atkBodyPose`(예비→돌진→히트스톱·반동)·고스트 3 · `MOVE_FX` 발밑 이펙트 · 4포즈 적/보스 5종 · 고화질 VFX 4키(`vfx-dragon`·`vfx-tiger`·`vfx-tang`·`vfx-taiji`)·`SPRITE_VFX` 9키 · 타이틀 키아트 `T1`(가로) · 점프·3콤보·반투명 피격 플래시·적 모션·3스테이지 배경·세로 지면선 0.68·골드/상점/레벨/기술 해금·이펙트 위계·슬롯 구조·bench.
- **테스트 중 기대값이 바뀌는 것** (v3-4 테스트에서 갱신, 근거는 이 문서):
  - `V0`·`L5`·`P1`·`P2`·`S3`: 버전 `v3-4` · `CACHE_NAME 'sh-stickman-v3-4'` · **PRECACHE 53항목(자산 이미지 47: png 46 + jpg 1 · 아이콘 3 · 문서 3)** · `tests/baseline-v3-4.json` 존재(`baseline-v3-3/2/1/0` 보존) · `verify-v3-3.js` 제거 · README v3-4 절 · 배지 4곳 `v3-4`.
  - `SP0`·`SP0b`·`SP0c` → **`SP0c` 에셋 47장(+ 미사용 4)**: §준비된 자산 A·C·D 표의 **신규 14개**(바이트·SHA-256) + 기존 33장 = 47장 · `sprite-boss-bamboo.png` 1024×1024 RGBA·`alpha==0` RGB≠0 0·`greenExcess>10` 0·사분면 테두리 0·despilled 34,510 · `sprite-basic-swing.png` 1024×1024 RGBA·`alpha==0` RGB≠0 0·`greenExcess>10` 0·테두리 0·despilled 12,503 · `wpn-*.png` 24장 256×256 RGBA(신규 12장 SHA-256 표) · `index.html` 참조 **47종**(`title-keyart` 문자열 2회 — img+css) · `sw.js` PRECACHE 자산 47(목록 정확) · `sprite-enemies-2.png` 참조 0(파일 존재·SHA 불변) · ref 3장 참조 0.
  - `SP10`: `spriteSlots()` → `outfits` 9 · `enemies` 7 · `vfx` 9 · **`swing` `['basic']`**.
  - `EN1`: 적 7키 — **6키(`soldier`·`spear`·`archer`·`iron`·`dragon`·`bamboo`)는 4포즈 서로 다른 사분면**, `shield` 만 단일 · `bamboo.src==='./assets/sprite-boss-bamboo.png'` · `bamboo.idleH===385` · `bamboo.frames` = §2-1 값 · `drawEnemySprite` 7종 true · `white`/`color`/`clone` false · 발밑 앵커 ±4.
  - `EN2`: 스테이지 1 보스 `bamboo` = 새 4포즈 시트(흑마 도인) 렌더 · `sprite-enemies-2.png` 요청 0 · 나머지 그대로.
  - `EN3`: 4포즈 **6종**(`soldier`·`spear`·`archer`·`iron`·`dragon`·`bamboo`) — frames 4키 사분면·src 표 일치·4포즈 해시 다름·`enemySpritePose` 단위·실제 `G` 전환·보스 `musouT` 0.45·`bamboo` 도 `run`/`attack`/`musou`/`idle` 전환 · `shield` 단일 · enemies 7.
  - `SP2`·`SP6`·`SP1`·`SP4`·`SP5`(렌더 해시): `basic` 복장의 **attack 포즈 렌더가 바뀜**(휘두르기 4프레임) → `baseline-v3-4.json` 새로 측정(조건 "복장 9종 서로 다름·4포즈 해시 다름" 유지). 나머지 복장 8종 attack 해시는 baseline-v3-3 과 동일해야 한다(회귀 확인).
  - `W1`·`W2`·`W3`·`W4`·`W7`·`W8`·`I6`·`I7`·`W5`·`W7b`·`W6`·`N1`·`SH1`·`SH2`·`SH3`·`SH4`·`SK1`·`SK2`·`FX1`·`L6`·`S4`: **22 → 34무기 · 66 → 102기술 · 22 → 34무쌍 · 22 → 34보법** · `WEAPONS.length===34` · `ink` 중복 0(34종 서로 다름) · fx `type:tag` 집합 34개 서로 다름·크기 ≥5 · `N1` **34무기×3슬롯×4뷰포트 = 408 라벨** 교차·잘림 0 · `SH4` `.sitem` 34 · 정렬 §4-3 · 탭 `21/5/8` · 카드 34.
  - `DF2`: `outfitForWeapon` **34종 전수** — 매핑 11종 그대로 + 나머지 23종(`basic`) · 나머지 조건 그대로.
  - `VFX2`: `VFX_THEME` **8키** — 기존 4 + `tagubong→vfx-dragon`·`ohodanmundo→vfx-tiger`·`bido→vfx-tang`·`baekubuchae→vfx-taiji` · 새 4무기 기술3·무쌍 `vsprite:vfx-*` 로그 · 그 외(예: `cheonma`·`swaegeom`)는 `vsprite:skill3`·`vsprite:musou` 그대로.
  - `T1`(가로 3뷰포트): 그대로 PASS + `#titleFill`·`.tcopy` `display:none` 확인 추가. **`T2`**(세로) 신규(§7).
  - `OFF1`·`P1`·`P2`·`P3`·`P4`·`P5`: PRECACHE 53 · 오프라인에서 신규 14장 캐시 200 · `sprite-boss-bamboo`·`sprite-basic-swing`(1024)·`wpn-*` 24(256) · 오프라인 `bamboo` 4포즈·`basic` 휘두르기 4프레임 표시 · `console.error` 0.
  - `L1`·`L2`·`A1`: `console.error` 0 · `pageerror` 0 · 외부 요청 0 · `http(s)://` 0 · ref 3장 요청 0 · `imgs` 로드 = 사용 이미지 47(+icons 3·manifest).
  - `G7`(bench): `bench(600) updateMs ≤ 5` 유지(콤보·기술 34종 늘어난 뒤에도) · `G1~G8`·`I1~I7`·`SC1~SC6`·`EC1~3`·`GR0/1/2`·`UI1/2`·`BG1`·`J1`·`FL1`·`EM1`·`VFX1`·`B1/B2`·`C*`: v3-3 기대값 그대로(무기 수 관련만 위 갱신).

---

## 7. `tests/verify-v3-4.js` — 신규·갱신 검사 (권장 id, 같은 내용이면 이름은 달라도 됨)

- **`V0`** 버전·문서: `APP_VER='v3-4'`·배지 4곳 `v3-4`·`CACHE_NAME='sh-stickman-v3-4'`·PRECACHE 53항목(자산 47)·`manifest` 불변·`index.html`/`sw.js`/`manifest` `http(s)://` 0·`tests/baseline-v3-4.json` 존재(`v3-3/2/1/0` 보존)·README v3-4 절·`verify-v3-3.js` 제거·`TASK-v3-3-done.md` SHA-256 `8bd67bc0…` 불변·`TASK.md` 안 옛 이름 금지 문구 외 게임 데이터 0.
- **`SP0c`** 에셋(§6): 신규 14장 바이트·SHA-256(§준비된 자산 표) + 기존 33장 불변 · `sprite-boss-bamboo`/`sprite-basic-swing` 1024 RGBA·`alpha==0` RGB≠0 0·`greenExcess>10` 0·테두리 alpha 0 · `wpn-*.png` 24장 256×256 · `index.html` 참조 47종 · PRECACHE 자산 47 · `sprite-enemies-2` 참조 0 · ref 3 참조 0.
- **`SP10`** 슬롯: `spriteSlots()` → `outfits` 9 · `enemies` 7 · `vfx` 9 · `swing` `['basic']`.
- **`SW1`** 기본 캐릭터 휘두르기 4프레임(§3) — **신규**:
  - `SPRITE_SWING.basic` = `{src:'./assets/sprite-basic-swing.png', idleH:263, frames:{windup{0,0,415,255}, horiz{512,0,406,190}, vert{0,512,406,240}, thrust{512,512,402,195}}}` 정확 일치 · 로드 `ok===true`·이미지 1024×1024.
  - `swingFrameFor` 단위: `('basic', 0, 'windup')==='windup'` · `('basic', 0, 'strike')==='horiz'` · `(1,'strike')==='vert'` · `(2,'recoil')==='thrust'` · `('huashan',0,'windup')===null` · `('basic',5,'strike')==='thrust'`(클램프).
  - 실제 `G`: `basic` 복장 1타 → `p.sw.t<0.05` 무렵 프레임 `windup`(해시가 예비·돌진에서 서로 다름) · 명중 `strike` 구간 `horiz` · 2타 `vert` · 3타 `thrust` — 4개 해시 모두 다름 · 예비(0.025s)와 돌진(hitT−0.01) 캔버스 해시가 서로 다르고 v3-3 `basic attack` 단일 프레임 해시와 다름.
  - **다른 복장 불변**: `huashan` 복장 1타 strike 프레임 해시 === `baseline-v3-3.json` 의 해당 해시(v3-3 그대로) · `basic` 의 idle·run·musou 프레임 해시 === baseline-v3-3 그대로(`sprite-basic.png` 그대로 씀).
  - 크기 정합: `SPRITE_H/SPRITE_SWING.basic.idleH` = 0.3194±0.001 · 그려진 `basic` 4프레임의 머리 원 지름이 idle(`sprite-basic.png`, k=84/428)과 ±8% 이내(실측 또는 상수 검산) · 발바닥 높이 = 지면선 ±4 world px (4프레임 모두).
  - 스크린샷: `swing-windup.png`·`swing-horiz.png`·`swing-vert.png`·`swing-thrust.png`.
- **`WPN34`** 신규 무기 12종(§4) — **신규**:
  - `WEAPONS.length===34` · `ids` 순서 = 기존 22 + §4-1 12 · 각 12종의 `name·weaponName·sect·cat·group·c1·c2·ink·accent·weaponPrice·look.type·stats 7값·skills 3(name/short/kind/hits/dmgMul/cd)·musou.name·dash.name·spark·sfx` 가 §4-1·§4-2 표와 **정확 일치**.
  - `SHOP_PRICE` 34키 · 값 표 일치 · `weaponPrice` 34종.
  - 확정명: `weaponName` `swaegeom==='쇄겸'`·`pangwanpil==='판관필'`·`cheolchu==='철추'`·`singyeonggung==='신경궁'`·`wollyun==='월륜'`·`bido==='비도'` · **옛 이름 6개(`사슬낫`·`먹붓`·`망치`·`신궁`·`차크람`·`만천화우`) 이 `index.html`·데이터 어디에도 0건**(`WEAPONS` 직렬화 + HTML 문자열 검사).
  - 탭: `#tabCn small` 21 · `#tabWest small` 5 · `#tabSpecial small` 8 · `WEAPONS.filter(cat==='cn').length===21`·`west 5`·`special 8` · `group==='murim'` 6.
  - `WEAPON_ICON` 24키 · `WICON` 24 ok · `drawWeaponVisual` 24 true / 10 false · 새 12종 카드·상점 캔버스 해시가 벡터와 다름.
  - `VFX_THEME` 8키(§4-4) · `tagubong`/`ohodanmundo`/`bido`/`baekubuchae` 기술3·무쌍 `vsprite:vfx-*`.
  - `outfitForWeapon` 새 12종 모두 `'basic'` · 매핑 11 + basic 23.
  - 새 `look.type` 11종 `drawWeapon` 예외 0(12무기 데모·실제 `G` 드로잉 예외 0, `W1~W4` 34종에 포함).
  - 스크린샷: `weapons-tab-cn-21.png`·`weapons-tab-special-8.png`·`shop-34.png`·`weapon-card-<id>.png`(신규 12종 중 대표 4~6장).
- **`W1`~`W8`·`I6`·`I7`·`W5`·`W7b`·`N1`** 34무기·102기술 갱신(§6) — 34종 전수 콤보 3타·102기술 전부 `hits===skill.hits`·34무쌍·34보법·`ink` 34 고유·fx 집합 34 고유·408 라벨.
- **`SH4`** 상점(갱신): `.sitem` 34 · 새 저장 owned `[slin(장착), huashan]`·shop 32종 §4-3 순서 정확(가격 비내림차순) · 구매 후 상단 이동 · `grantAllWeapons(3)` → owned 34·shop 0 `.sempty`.
- **`DF2`** 기본 복장·자동 복장(갱신): `outfitForWeapon` 34종(매핑 11 · basic 23) · 나머지 조건 그대로.
- **`EN1`·`EN2`·`EN3`** 갱신(§2·§6): `bamboo` 4포즈 · 4포즈 6종 · `sprite-enemies-2` 미사용 · `bamboo` 실제 `G` 4포즈 전환 · 스크린샷 `boss-4pose-bamboo.png`.
- **`T1`** 타이틀 키아트 가로 3뷰포트(유지 + `#titleFill`·`.tcopy` `display:none`) · **`T2`** 세로 폰 타이틀 — **신규**:
  - 390×844 portrait: `#titleFill` computed `display:block`·`background-image` 에 `title-keyart.jpg` · `.tcopy` `display:flex`·텍스트 `먹선이 춤추는 무림`·`34무기 · 102기술` · `.tcopy` rect 뷰포트 안 · **top ≥ 키아트 아래변(≈219)−2** · **bottom ≤ 버튼 top−4** · 키아트·버튼·카피 겹침 0 · 버튼 5개 그대로 하단 세로(≥56px·hit·무스크롤) · `#scTitle.art::after` 그라디언트 존재.
  - **빈 공간이 더 이상 단색이 아니다**: 키아트 아래~버튼 위 구간(화면 y 25%~65%)을 스크린샷에서 표본(예: 40점) → RGB 표준편차 ≥ 8 (v3-3 은 #070A22/#0E1236 단색 → std ≈ 2~4) 이고 평균 밝기가 단색보다 밝다 · `#tcv` 꽃잎 픽셀 존재.
  - 768×1024 portrait(태블릿 세로)도 동일 기준(키아트 432px 아래~버튼 위) 겹침 0·무스크롤.
  - 가로 844×390·1024×768·1280×800: `#titleFill`·`.tcopy` `display:none` · 버튼 하단 1줄·로고·얼굴 안 가림(v3-3 `T1` 그대로 PASS).
  - 스크린샷 `title-390x844.png`·`title-768x1024.png`·`title-1024.png`·`title-844x390.png`·`title-1280x800.png` 를 사람이 직접 열어 빈 공간·카피·겹침 확인.
- **`REG`** v3-3 회귀: §6 목록 그대로(v3-3 103검사 전부 — 갱신 기대값 §6 대로 치환).

**스크린샷 추가**: 위 각 검사 스크린샷 + 기존(4뷰포트·3스테이지·콤보·피격·적 모션·오프라인·타이틀 4뷰포트).

---

## 8. 파일

- **수정**: `index.html` · `sw.js` · `README.md` · `REPORT.md`(새로 쓴다) · `PROPOSALS.md`(갱신)
- **신규**: `tests/verify-v3-4.js` · `tests/baseline-v3-4.json` · `TASK-v3-3-done.md`(이미 `TASK.md` 에서 이름만 변경, 바이트 동일)
- **삭제**: `tests/verify-v3-3.js` (→ v3-4 로 이동)
- **불변**: `TASK.md`(새 발주서 원문) · `TASK-v3-3-done.md` · `TASK-v3-2-done.md` · `TASK-v3-1-done.md` · `TASK-v3-0-done.md` · `TASK-v2-2-done.md` · `TASK-v2-1-done.md` · `TASK-v2-0-done.md` · `TASK-v1-0-done.md` · `tests/baseline-v3-0/1/2/3.json` · `CLAUDE.md` · `manifest.webmanifest` · **`assets/*.png`·`*.jpg` 전부(기존 37 + 신규 14 = 51장)** · 아이콘 3장 · `tools/make_icons.mjs`

---

## 9. 60분 마일스톤 (단계마다 `git add -A && git commit` — 타임아웃에도 진행이 남게)

| 경과 | 할 일 | 커밋 메시지 예 |
|---|---|---|
| 0:00~0:05 | `verify-v3-3`→`verify-v3-4` `git mv`·치환 · 버전 범프(APP_VER·배지 4·CACHE_NAME·PRECACHE 53·문구 34무기 102기술·탭 21/5/8) · README 골격 | `TASK 009: v3-4 버전·검증 스크립트·PRECACHE 47장` |
| 0:05~0:18 | **§4 신규 무기 12종**(WEAPONS_RAW 12줄·SHOP_PRICE·WEAPON_ICON 24·VFX_THEME 8·look.type 11 case·tab/카드 태그·weaponsUsed 34) | `TASK 009: 신규 무기 12종 — 34무기·102기술·확정명(쇄겸·판관필·철추·신경궁·월륜·비도)` |
| 0:18~0:28 | **§2 `bamboo` 4포즈 교체**(SPRITE_ENEMIES 1줄) · **§3 `SPRITE_SWING`·`swingFrameFor`·drawHeroSprite 프레임 선택** | `TASK 009: 흑마 도인 4포즈·기본 캐릭터 휘두르기 4프레임` |
| 0:28~0:38 | **§5 세로 폰 타이틀 보강**(#titleFill·.tcopy·마스크·그라디언트) | `TASK 009: 세로 폰 타이틀 블러 배경·카피 보강` |
| 0:38~0:52 | `verify-v3-4` 신규 검사(`SW1`·`WPN34`·`T2`) + 갱신(`V0`·`SP0c`·`SP10`·`EN1~3`·`W1~8`·`SH1~4`·`DF2`·`VFX2`·`I6/I7`·`N1`·`SK1/2`·`T1`·`OFF1`·`P1/P2`·`L5`·`REG`) 작성·실행·FAIL 0 수정 | `TASK 009: verify-v3-4 신규·갱신 검사 PASS` |
| 0:52~1:00 | 4뷰포트·신규 기능 스크린샷 눈 확인 → `baseline-v3-4.json` 측정·커밋 → `REPORT.md`·`PROPOSALS.md` → 최종 커밋 | `TASK 009: 검증 PASS·REPORT` |

- **순서 엄수**: 무기 12종(§4) → `bamboo`·휘두르기(§2·§3) → 타이틀(§5) → 검증. 55분이 넘으면 미세 조정을 멈추고 검증·REPORT부터 끝낸다.
- `REPORT.md` (`CLAUDE.md` §3 형식) 필수: §1~§5 대응표 / `verify-v3-4.js` 명령과 `PASS n / FAIL m` / **신규 무기 12종 표**(id·확정명·가격·stats·기술 3·무쌍·보법·VFX 테마 실측) / **상점 정렬 32종 실측 순서** / **`SPRITE_ENEMIES.bamboo` 최종 값** + 4포즈 해시 / **`SPRITE_SWING.basic` 최종 값** + 4프레임 해시·머리 지름 실측 / **타이틀 4+1뷰포트 배치 실측**(키아트 아래변·카피 top/bottom·버튼 top·빈 영역 std) / `bench`·fps / 스크린샷 경로와 눈 확인 내용 / 변경 파일·커밋 해시 / 이 브랜치(`claude/task-<7자리>`) / 미확인(실기기 60fps·소리·실제 설치·실기기 터치감·새 무기 12종 실기기 플레이 밸런스).
- `PROPOSALS.md` 3~7개 (범위 밖 아이디어: 새 무기 12종 전용 복장(개방·하북팽가·사천당가·빙궁 등) 신설, `look.type` 11종 전용 `weaponRef` 장식 강화, `basic` 외 나머지 복장 휘두르기 4프레임 의뢰, 흑마 도인 `idle` 칸 속도선 조각 정리, 세로 타이틀 꽃잎 20개 확대, 새 무기 전용 무쌍 VFX 4종 추가 의뢰).

---

## 10. Git · 보고

- 자동워커가 `origin/main` 의 이 `TASK.md` 커밋에서 **`claude/task-<커밋 앞 7자리>`** 브랜치를 만들어 시작한다. **`main` push·merge 금지**(`CLAUDE.md` §2). 커밋 메시지 `TASK 009: …`.
- push 는 자동워커가 이 브랜치만 한다. `TASK.md`·`TASK-*-done.md`·`CLAUDE.md`·`assets/*` 수정 금지, 스크린샷·임시 파일 커밋 금지.

---

## 11. 하지 말 것

- **기존 22무기 데이터 변경** · `OUTFITS`·`STAGES`(보스 id·이름·hp·band·패턴)·`ENEMY`·`DIFF`·`GOLD_*`·`LEVEL_COST` 데이터 값 변경 · 신규 무기 외의 새 무기·새 복장 추가(34·9 그대로) · **새 `skill kind`·새 `musou kind` 만들기**(기존 것만 재사용).
- **확정명 대신 옛 이름(사슬낫·먹붓·망치·신궁·차크람·만천화우) 쓰기** · 확정명을 다른 이름으로 바꾸기 · `weaponName` 이 아닌 `name` 에만 확정명 넣기.
- 신규 무기 12종 중 일부를 빼거나 순서·가격·수치를 바꾸기 · `SHOP_PRICE` 에서 빠뜨리기 · 새 12종 아이콘을 벡터 폴백으로 남기기.
- `assets/*.png`·`*.jpg` 51장 수정·재저장·삭제 · `sprite-enemies-2.png` 삭제 · ref 3장 로드·참조 · `sprite-basic.png` 를 고치거나 검은 도복으로 바꾸기.
- **`bamboo` 를 `sprite-enemies-2.png` 로 남기기** · `bamboo` 앵커·`idleH` 를 §2-1 과 다르게 · `bamboo` 를 단일 포즈로 두기 · `SPRITE_ENEMIES` 7키 밖으로 빼기.
- **`SPRITE_SWING.basic.idleH` 에 428(정본 값)을 쓰기**(→ 0.61배로 작아짐) · 다른 복장(huashan 등)의 `attack` 프레임을 바꾸기 · `basic` 의 idle·run·musou 를 이 시트로 바꾸기 · 예비(`windup`) 프레임을 1타에만 쓰거나 2·3타에 `horiz` 재사용 · 판정 시점(`dur*0.35`)·대미지·사거리·arc·kb 변경.
- **가로 3뷰포트 타이틀 변경**(버튼 하단 1줄·로고·얼굴 안 가림 그대로) · 세로 폰에 카피를 키아트 로고·얼굴 위에 겹치기 · 키아트 위 어두운 스크림 · `title-keyart.jpg` 재저장 · `#titleFill`·`.tcopy` 가 가로에서도 보이게.
- `PRECACHE` 에 `sprite-enemies-2.png` 남기기 · `PRECACHE` 53항목과 다른 목록 · 새 이미지 14장 중 빠뜨리기 · 자산 이미지 47장 외 추가.
- 외부 CDN·외부 이미지·웹폰트·`http(s)://`·`fetch`/XHR/WebSocket.
- 유혈·상처·사망·공포 묘사, 6세에게 무서운 문구 (`판관필`·`철추`·`쇄겸` 설명도 밝고 귀엽게 — 위 desc 그대로).
- 기존 기능 삭제(별·해금·난이도·무기 데모·복장·보스 패턴·쉬움 자동 보조·상점·레벨 해금·골드·컷인 토스트 지연·조이스틱 위 점프·3콤보·상점 두 구역·자동 복장·고스트·히트스톱).
- `TASK.md`·`TASK-*-done.md`·`CLAUDE.md` 수정, 스크린샷·임시 파일 커밋, `verify-v3-3.js` 를 남긴 채 새 테스트만 붙이기, `baseline-v3-0/1/2/3.json` 삭제.
- `main` push·force push·브랜치 삭제. 미완성(흑마 도인 단일 포즈·휘두르기 4프레임 없음·무기 34종 아님·세로 타이틀 빈 공간 그대로)인 채 "완료" 보고.

---

## 12. 마무리 확인 (커밋 전 스스로)

1. `node tests/verify-v3-4.js ../_qa/shots/sh-stickman-v3-4` → **FAIL 0**.
2. 4뷰포트(390×844 · 844×390 · 1024×768 · 1280×800) + 768×1024 + 신규 기능 스크린샷 직접 열어 눈 확인:
   - **신규 무기 12종**: 무기 고르기 탭 `중국 무협 21` / `특수 무기 8` 에 12종이 고화질 아이콘과 확정 이름(타구봉·오호단문도·빙심 쌍환·백우부채·방천화극·거문고 / 쇄겸·판관필·철추·신경궁·월륜·비도)으로 보인다. 상점은 싼 것→비싼 것 순(340 타구봉 … 600 비도 … 700 묠니르). 각 무기 데모·콤보 3타·기술 3·무쌍이 정상 동작, 든 무기 그림이 깨지지 않는다. 옛 이름 0.
   - **흑마 도인 4포즈**: 스테이지 1 보스가 가만히=삿갓 대기, 이동=앞으로 기운 달리기, 예고=검 치켜들기, 패턴 발동=보라 검기 폭발 — 초록 테두리 0. 방패병만 기존 단일.
   - **기본 캐릭터 휘두르기**: `basic` 복장으로 1타 → 칼을 뒤로 젖힌 ①준비 → 앞으로 내밀며 ②횡베기, 2타 ③종베기(위→아래), 3타 ④찌르기(런지). 캐릭터 크기·머리가 idle 과 같고 발이 지면선에 붙는다. 다른 복장은 그대로.
   - **세로 폰 타이틀(390×844)**: 키아트(상단 16:9) 아래가 붉은 달빛·꽃빛이 어린 블러 배경으로 이어지고, 가운데 「먹선이 춤추는 무림」「34무기 · 102기술」 카피가 달빛 후광 위에 떠 있다. 하단 버튼 5개 그대로, 빈 남색 공간 0. 가로·태블릿 타이틀은 v3-3 그대로.
   - 나머지 화면 v3-3 그대로 + 무스크롤·겹침 0·`console.error`/`pageerror` 0.
3. `git status` 깨끗 · 브랜치 `claude/task-<7자리>` · `REPORT.md`·`PROPOSALS.md`·`tests/baseline-v3-4.json` 커밋 완료 · `TASK.md`·`TASK-v3-3-done.md`·`CLAUDE.md`·`assets/*` 무변경.
