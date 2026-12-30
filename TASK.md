# TASK.md — TASK 011. ⚔️ 졸라맨 무쌍 `v3-6` — 무기 아이콘 34종 재전처리(**검은 테두리 제거 + 타이트 크롭**) · **상점·카드 아이콘 대형화**

> **한 실장 발주 (2026-12-30 18:25 KST)** · **열한 번째 발주** — `v3-5` 라이브(`main` `d669b5d`) 위에, 보스가 직접 지적한 두 가지를 바로잡는다.
> ① **`"무당검 안바뀐듯"`** — `v3-3` 에서 뽑은 동양/서양 12종에 **두꺼운 검은 배경 테두리(outer black halo)** 가 남아 상점 작은 칸에서 굵은 검은 테두리 구판(vector)처럼 보였다. 원본 시트에서 soft alpha 로 **재추출**해 halo 를 없앤다.
> ② **`"무기 이미지 키우자 잘 안보인다"`** — 상점 아이콘 `.sitem canvas` `56×40px`, 무기 카드 `.card canvas` `84×60px` 가 너무 작고 PNG 안 여백도 컸다. 전 34종을 **타이트 크롭**(여백 8px)하고 **상점 84×84 정사각 · 카드 106×92** 로 키운다.
> **대상 저장소**: `banotame-ai/sh-stickman` (Public · GitHub Pages `https://banotame-ai.github.io/sh-stickman/` · 하위 경로 `/sh-stickman/`)
> **앱 버전**: `APP_VER = 'v3-6'` ↔ `sw.js` `CACHE_NAME = 'sh-stickman-v3-6'` · **저장 키**: `stickmanMusou_v1` (**`v:3` 그대로 — 스키마 변경 없음**) · **테스트 핸들**: `window.__game` (기존 이름 유지)
> **이전 발주서**는 같은 저장소의 `TASK-v3-5-done.md` 에 **바이트 동일**(SHA-256 `95e8bb583dad6d98212fd6061cf6d089a25f79d60235d1a9ec08af5e7987117d`)로 보존돼 있다(참고용, 수정 금지). 이 문서에 없는 규칙·데이터·수치·기존 동작은 **`TASK-v3-5-done.md`·`TASK-v3-4-done.md`·…·`TASK-v3-0-done.md`·`CLAUDE.md`** 를 그대로 따른다 — 특히 `CLAUDE.md` §2 Git(`main` push 금지)·§6 수호용 안전 톤.

---

## 준비된 자산 — 저장소 `assets/wpn-*.png` **34장 전부 교체 완료** (**수정·재저장·삭제 금지**)

한 실장이 `work/sh-stickman-v36/preprocess_v36.py` 로 34종을 전부 다시 만들어 `assets/` 에 덮어써 두었다. 파일명·개수 불변(34장) · 모두 **256×256 RGBA** · `alpha==0` 픽셀 RGB `(0,0,0)` · 테두리 최대 alpha 0 · 내용 긴 변 **236~240px**(긴 변 여백 **8~10px**).

### A. 무기 아이콘 34장 — 새 바이트·SHA-256 (전 34장 교체)

| 무기 id (이름) | 파일 | 바이트 | SHA-256 | 처리 | alpha>0 bbox (x0,y0,x1,y1) | 내용 크기 | 여백 좌/상/우/하 | 불투명 / 반투명 / 완전투명 px | 원본 |
|---|---|---:|---|---|---|---|---|---|---|
| `huashan` (화산검) | `assets/wpn-huashan.png` | 55,992 | `3e57e0f9542ee7f627d58b7ceec04ddf18173b375d871b5df4a3e537c72f6d96` | A | [28, 9, 227, 247] | 200×239 | 28/9/28/8 | 7288 / 10843 / 47405 | han-weapons-east-sheet.png |
| `cheonma` (천마검) | `assets/wpn-cheonma.png` | 58,909 | `d68ad6cca894f1c76775afd4c7af413ca7d66c6fc76f36ecbbc216f3f537c2bc` | A | [34, 10, 222, 246] | 189×237 | 34/10/33/9 | 4427 / 14422 / 46687 | han-weapons-east-sheet.png |
| `cheongryongdo` (청룡도) | `assets/wpn-cheongryongdo.png` | 46,072 | `067c1adc5a22a3f45c5f6cd9e1eee4f615d7178004865f900b15e3635b31edc2` | A | [27, 9, 228, 247] | 202×239 | 27/9/27/8 | 5611 / 9050 / 50875 | han-weapons-east-sheet.png |
| `yeouibong` (여의봉) | `assets/wpn-yeouibong.png` | 46,941 | `0cc35511bcf0d136acc21c080509884c90ea464d8c9ede4e4c7d950a18c83500` | A | [27, 9, 227, 244] | 201×236 | 27/9/28/11 | 6049 / 9787 / 49700 | han-weapons-east-sheet.png |
| `nunchaku` (쌍절곤) | `assets/wpn-nunchaku.png` | 67,178 | `db7638d2c6d2a75c05f4332280c16eec633b23af0ebf55be5e20b0fc46c5934d` | A* | [30, 9, 224, 246] | 195×238 | 30/9/31/9 | 9414 / 11761 / 44361 | han-weapons-east-sheet.png |
| `wudang` (무당검) | `assets/wpn-wudang.png` | 58,371 | `80f8571e8349d92ecefe823bed6327ae9a9465277b8e608f9ec83c24be9d37b1` | A | [31, 8, 222, 245] | 192×238 | 31/8/33/10 | 8002 / 10867 / 46667 | han-weapons-east-sheet.png |
| `knightsword` (기사검) | `assets/wpn-knightsword.png` | 46,366 | `b6489ae08f7cb68fd403c36c435b87a68bf626f676048388ed1e238ebb2e6894` | A | [40, 10, 213, 246] | 174×237 | 40/10/42/9 | 7059 / 7465 / 51012 | han-weapons-west-sheet.png |
| `arondight` (아론다이트) | `assets/wpn-arondight.png` | 44,555 | `f477a0327c857a35ceb7843ef83fcea76a2b3f252ed87999ad4de0ed668f2dd6` | A | [40, 9, 215, 246] | 176×238 | 40/9/40/9 | 7102 / 7166 / 51268 | han-weapons-west-sheet.png |
| `greatsword` (대검) | `assets/wpn-greatsword.png` | 46,908 | `fe704a7d5d984f770bb4dcb1ba1b5869591ae516322b34df779b13817dfb6ed9` | A | [42, 9, 213, 246] | 172×238 | 42/9/42/9 | 8038 / 6970 / 50528 | han-weapons-west-sheet.png |
| `rapier` (레이피어) | `assets/wpn-rapier.png` | 41,141 | `9ef10f73f734d777339ccab70f27b96033f2b321e0e5291db46ccfea27bab40c` | A | [40, 9, 214, 246] | 175×238 | 40/9/41/9 | 5298 / 7622 / 52616 | han-weapons-west-sheet.png |
| `ea` (에아) | `assets/wpn-ea.png` | 46,230 | `1dcef393aef0fadafad8c4fecc02555167617dd95a8ce01564f13d20f2409510` | A | [39, 9, 215, 246] | 177×238 | 39/9/40/9 | 7506 / 7497 / 50533 | han-weapons-west-sheet.png |
| `battleaxe` (전투도끼) | `assets/wpn-battleaxe.png` | 61,277 | `84f1d08ee5376b96dc73034281c8992132924aab811a431ad683fa62fae31c1a` | A | [35, 9, 220, 245] | 186×237 | 35/9/35/10 | 9493 / 9780 / 46263 | han-weapons-west-sheet.png |
| `tagubong` (타구봉) | `assets/wpn-tagubong.png` | 51,225 | `8f0e3b93a47185f0ce433a4aca0754ec12b2e43c3c30baf0d1b1c385c0f233ac` | C | [25, 8, 230, 247] | 206×240 | 25/8/25/8 | 11042 / 4145 / 50349 | 기존 wpn-tagubong.png |
| `ohodanmundo` (오호단문도) | `assets/wpn-ohodanmundo.png` | 29,484 | `7832d777e2fbee84b500bc4db22f0fcefcf536d27a176173f2b6e56ddb6cfb7c` | C | [36, 8, 218, 247] | 183×240 | 36/8/37/8 | 5717 / 2375 / 57444 | 기존 wpn-ohodanmundo.png |
| `bingsimssanghwan` (빙심 쌍환) | `assets/wpn-bingsimssanghwan.png` | 87,081 | `558080c5fa372edc4ed1767bd83ecd01c9080f845c7c3d7c65f2aa48a7d57aac` | C | [20, 8, 234, 247] | 215×240 | 20/8/21/8 | 17160 / 7798 / 40578 | 기존 wpn-bingsimssanghwan.png |
| `baekubuchae` (백우부채) | `assets/wpn-baekubuchae.png` | 65,816 | `9a3c706f60e4dac0e3eaa7e08d84473721d01109ffd196fd2bed6701f0259d6d` | C | [31, 8, 223, 247] | 193×240 | 31/8/32/8 | 17732 / 4034 / 43770 | 기존 wpn-baekubuchae.png |
| `bangcheonhwageuk` (방천화극) | `assets/wpn-bangcheonhwageuk.png` | 44,083 | `41801b14da0c6ded2128848111b64cfe12aa547fbcc172e46b07c5a6b0b87da7` | C | [43, 8, 212, 247] | 170×240 | 43/8/43/8 | 7564 / 4814 / 53158 | 기존 wpn-bangcheonhwageuk.png |
| `geomungo` (거문고) | `assets/wpn-geomungo.png` | 103,067 | `a2949b403f1355b29e8b5669553b2ff3a3600ef04c7aae1228c4d90b82009568` | C | [18, 8, 237, 247] | 220×240 | 18/8/18/8 | 20056 / 8561 / 36919 | 기존 wpn-geomungo.png |
| `swaegeom` (쇄겸) | `assets/wpn-swaegeom.png` | 78,171 | `5a99170fd0c275f020a5d71c2276537a1bd298cd386eeefa2680259cb12d8c73` | C | [35, 8, 220, 247] | 186×240 | 35/8/35/8 | 12192 / 8798 / 44546 | 기존 wpn-swaegeom.png |
| `pangwanpil` (판관필) | `assets/wpn-pangwanpil.png` | 89,508 | `2b588b7fbcb767356dd465306442c5213b7a5c58b46f16414caed4e178451bef` | C | [20, 8, 235, 247] | 216×240 | 20/8/20/8 | 19525 / 8030 / 37981 | 기존 wpn-pangwanpil.png |
| `cheolchu` (철추) | `assets/wpn-cheolchu.png` | 79,964 | `1db3cd2b0c518fc26c71b4bd7185706afafb6b059173ad7e406bec74dc01973d` | C | [26, 8, 229, 247] | 204×240 | 26/8/26/8 | 18668 / 5055 / 41813 | 기존 wpn-cheolchu.png |
| `singyeonggung` (신경궁) | `assets/wpn-singyeonggung.png` | 92,036 | `e40eb4cb346aaa7a15a1c7ad5d788994bcc140290f52128c7835669c131c93fb` | C | [21, 8, 233, 247] | 213×240 | 21/8/22/8 | 13331 / 10165 / 42040 | 기존 wpn-singyeonggung.png |
| `wollyun` (월륜) | `assets/wpn-wollyun.png` | 139,334 | `692d0492144b04fc3243db6416476fa47e5fb149570e6f3f8f54c3e06bde7777` | C | [12, 8, 242, 247] | 231×240 | 12/8/13/8 | 35276 / 7866 / 22394 | 기존 wpn-wollyun.png |
| `bido` (비도) | `assets/wpn-bido.png` | 81,519 | `61232c983a61278813cb7dd8f1850720cf389fde60e5771c02c4489e819daecb` | C | [12, 8, 242, 247] | 231×240 | 12/8/13/8 | 17341 / 6110 / 42085 | 기존 wpn-bido.png |
| `slin` (소림 검) | `assets/wpn-slin.png` | 71,659 | `d6e012390dd43894cbfdc8d1893fb42d2da6487a4fee5ff8586f14aefb3bfe0e` | B | [28, 8, 226, 246] | 199×239 | 28/8/29/9 | 12301 / 11807 / 41428 | han-weapons-missing-a.png |
| `emei` (아미 금정검) | `assets/wpn-emei.png` | 65,049 | `94133bcd6c3c6877f22f32fb932a37ca1ddc33d7b05b5ee8256818a2c2d0cc42` | B | [28, 9, 225, 246] | 198×238 | 28/9/30/9 | 8969 / 12757 / 43810 | han-weapons-missing-a.png |
| `kunlun` (곤륜 검) | `assets/wpn-kunlun.png` | 67,269 | `e57b1431c12a6ced44e36fbfc9ccd2e062fda94090cdf73eef3a0798a94b6b74` | B | [31, 9, 224, 245] | 194×237 | 31/9/31/10 | 11037 / 11915 / 42584 | han-weapons-missing-a.png |
| `cheongseong` (청성 청죽검) | `assets/wpn-cheongseong.png` | 64,679 | `76792baaf982e26ee5ca183607c35c3accf17b4e411889aef761fe784194ee07` | B | [30, 9, 223, 245] | 194×237 | 30/9/32/10 | 6686 / 13947 / 44903 | han-weapons-missing-a.png |
| `jeomchang` (점창 직검) | `assets/wpn-jeomchang.png` | 61,680 | `935f0640cd089260a452b70b63c10dd909113ba6fd31e376497749a5c2c957f0` | B | [30, 9, 223, 246] | 194×238 | 30/9/32/9 | 8619 / 11746 / 45171 | han-weapons-missing-a.png |
| `kongdong` (공동 흑철검) | `assets/wpn-kongdong.png` | 61,477 | `7a80dca158e05016ac9689cc076f5d2325431de4ec0a315fd34b6f5d3c727241` | B | [31, 9, 221, 245] | 191×237 | 31/9/34/10 | 7453 / 11753 / 46330 | han-weapons-missing-a.png |
| `jongnam` (종남 성운검) | `assets/wpn-jongnam.png` | 81,905 | `dbcaae6fbd93a4d91272359ca2714d9c19cd7a24ae0fe6744ea68d74a3ad6419` | B | [15, 10, 241, 245] | 227×236 | 15/10/14/10 | 8101 / 20009 / 37426 | han-weapons-missing-b.png |
| `sonlimgwon` (황금 권갑) | `assets/wpn-sonlimgwon.png` | 114,799 | `d0cf5c308ab1a4f2c64c00ca74d123fbebe89a00b226825380931b028391f6a9` | B | [9, 8, 246, 246] | 238×239 | 9/8/9/9 | 25979 / 11806 / 27751 | han-weapons-missing-b.png |
| `sonlimgak` (황금 발목대) | `assets/wpn-sonlimgak.png` | 110,273 | `4cd5caa1b808c13b122373289e619143b2540b394eb0e8261525b7b678af21fb` | B | [12, 9, 242, 247] | 231×239 | 12/9/13/8 | 20065 / 16392 / 29079 | han-weapons-missing-b.png |
| `sonlimjang` (금강 손갑) | `assets/wpn-sonlimjang.png` | 103,725 | `59df82af93c5d4daebba9f576b2c81da85af30664dfec7694d61f9f893b3655d` | B | [13, 9, 242, 246] | 230×238 | 13/9/13/9 | 24651 / 10727 / 30158 | han-weapons-missing-b.png |

- **처리 그룹** (`work/sh-stickman-v36/preprocess_v36.py` · 실측 `work/sh-stickman-v36/v36_measurements.json` · **저장소 미커밋**):
  - **A (12종 · 동양/서양 시트 재추출 — 검은 테두리 제거)**: `downloads/han-weapons-east-sheet.png`(3×2, `0/341/683/1024 × 0/512/1024` → `cheongryongdo·yeouibong·huashan / cheonma·nunchaku·wudang`) · `downloads/han-weapons-west-sheet.png`(3×2 → `knightsword·arondight·greatsword / rapier·ea·battleaxe`). `v3-3` 의 이진 flood-fill(T=8, alpha 0/255)이 검은 글로우를 불투명하게 남긴 것이 halo 원인이었다 → **v3-5 방식 soft alpha** 로 재추출.
    - `L = max(r,g,b)` · `alpha = smoothstep((L − 12)/(112 − 12))` · `L ≤ 12` → alpha 0 · RGB 0
    - **solid 코어 보호(v3-5 동일)**: `L ≥ 120` → closing(타원 r=5) → 구멍 채움 → alpha 255 (내부 검은 금속·먹·그림자 보호)
    - **A* `nunchaku` 만 추가 보호**: 검은 자루(L 20~70)가 soft 램프에서 반투명이 되므로 `L ≥ 30` → closing(r=5) → 구멍 채움 → **opening(r=11) & 측지 재구성** 으로 굵은 덩어리만 남기고, 그중 **무채색(chroma=(max−min)/max ≤ 0.5)** 픽셀만 alpha 255 고정(노란 글로우는 채도가 높아 제외 → 테두리 재발 0, 자루는 불투명). `preprocess_v36.py` `NUN_T=30, NUN_CLOSE=5, NUN_OPEN=11, NUN_CHROMA=0.5`.
  - **B (10종 · v3-5 재렌더)**: `downloads/han-weapons-missing-a.png`(3×2)·`-b.png`(2×2) → v3-5 파이프라인 그대로(soft alpha + solid T=120) **여백만 24px → 8px** 로 다시 렌더.
  - **C (12종 · 기존 아이콘 확대)**: 구 `v3-3` batch2·weapons3 유래 12종(`tagubong…bido`). 기존 256×256 PNG(내용 232px·여백 12px)를 **프리멀티플라이 LANCZOS** 로 내용 240px(1.034×)로 확대·중앙 정렬. 알파 구조·디테일 그대로.
  - 공통 배치: `bbox(alpha>0)` → 정사각 `256×256` 중앙, 긴 변 `(256 − 2×8) = 240px` 목표. 리사이즈는 프리멀티플라이(RGB×alpha) LANCZOS, 반투명 rgb 는 `rgb/alpha` 언프리멀티플라이(검은 번짐 0), `alpha==0` RGB `(0,0,0)`.
  - **비교·검증**: 원본 시트 재추출(soft alpha)은 라이트 배경에서도 검은 테두리·번짐 0 으로 기존 256 기준 "외곽 밴드 벗기기"보다 깨끗했다(무당검 태극 문양·푸른 검기·흰 술 100% 보존). `nunchaku` 는 순수 soft alpha 시 자루가 반투명해져 위 A* 보호를 적용 — 기존 256 밴드 벗기기(k=10~14) 결과와 비교해 동등 이상(자루 완전 불투명)이라 선택.
- **미리보기(검수용 · 저장소 미커밋)**:
  - `work/sh-stickman-v36/before-after-wudang.png` — 기존(v3-3) vs 개선(v3-6) 무당검, 다크 `#121422` · 라이트 `#dcebf5` 양쪽.
  - `work/sh-stickman-v36/all-34-clean-grid.png` — 34종 전체 콘택트 시트(다크 `#121422`, 점 색: 빨강 A · 파랑 B · 초록 C). 라이트 판 `all-34-clean-grid-light.png` 도 있음.
- **자산 개수 정리**: `assets/` 파일 **61개** 그대로 = 사용 **57**(무기 아이콘 34 포함) + 미사용 **4**(`enemies-ref`·`outfits-ref`·`weapons-ref`·`sprite-enemies-2.png`). **비-wpn 27파일은 v3-5 와 바이트 동일**(`bg-moonlight`·`bg-stage2-autumn`·`bg-stage3-citadel`·`sprite-cheonma`·`sprite-wukong`·`sprite-arthur`·`sprite-basic`·`sprite-hwasan`·`sprite-shaolin`·`sprite-lancelot`·`sprite-lionheart`·`sprite-gilgamesh`·`sprite-basic-swing`·`sprite-enemies-1`·`vfx-skills-musou`·`sprite-boss-iron`·`sprite-boss-dragon`·`sprite-boss-bamboo`·`sprite-enemy-soldier`·`sprite-enemy-archer`·`sprite-enemy-spear`·`vfx-murim-musou`·`title-keyart.jpg` + 미사용 4). `index.html` 참조 **57종** · `sw.js` `PRECACHE` **63항목** 그대로(파일명 변경 0 · 새 PNG 바이트 반영은 캐시 버전업으로).

---

## 0. 왜 — 한 실장 경위 (2026-12-30 18:10)

보스가 v3-5 라이브를 직접 써 보고 두 가지를 짚었다: **"무당검 안바뀐듯"**(실제로는 `v3-3` 12종에 검은 halo 가 남아 작은 칸에서 구판처럼 보임), **"무기 이미지 키우자 잘 안보인다"**(상점 56×40 · 카드 84×60, PNG 내부 여백 24px·12px 탓에 실표시 크기가 ~36px·~56px).

**한 줄 목표**: v3-5 의 107개 검사를 하나도 잃지 않고, ① **34장 새 아이콘**(검은 테두리 0 · 타이트 크롭) ② **상점 아이콘 84×84 정사각(백킹 168×168) · 카드 106×92(백킹 212×184)** ③ **모바일 72×72** ④ `v3-6` 버전·캐시 ⑤ `verify-v3-6.js`(T1 플래키 해소 포함) 를 45분 안에 끝낸다.

### 반드시 지킬 다섯 줄

1. **`assets/wpn-*.png` 34장 그대로** — 바이트·SHA-256 §A 표 · 수정·재저장·삭제 금지 · 비-wpn 27파일 불변.
2. **상점 `.sitem canvas` = 84×84 CSS 정사각(백킹 168×168) · 카드 `.card canvas` = 106×92(백킹 212×184)** — `drawWeaponVisual(g, id, 0, 0, w, h)` 를 새 w·h 로 호출만 바꾼다(함수 코드 수정 0).
3. **`sw.js` `PRECACHE` 63항목 그대로** — §1-1 정본(파일명 변경 없음) · `CACHE_NAME='sh-stickman-v3-6'`.
4. **`tests/verify-v3-6.js`** — `verify-v3-5.js` `git mv` 후 갱신: 새 아이콘 34장 SHA · 캔버스 백킹/표시 크기(상점 ≥72×72 · 카드 ≥96×80) · `WICON` 34/34 로드·벡터 폴백 0 · **T1 은 `TITLE_ART.ok` 대기 후 delta 검사**.
5. **`APP_VER='v3-6'` · 배지 4곳 `v3-6` · `CACHE_NAME='sh-stickman-v3-6'` · `manifest` 설명 문구 갱신** · `baseline-v3-6.json` 새로 측정 → **FAIL 0** → 스크린샷 눈 확인 → `REPORT.md`·`PROPOSALS.md` → 브랜치 커밋(**`main` push 금지**).

---

## 1. 버전 범프 `v3-5` → `v3-6`

- `index.html`: `const APP_VER='v3-6'` · HTML 배지 **4곳** `#verBadge` · `.vb.vbw` · `.vb.vbs` · `#verBadgePlay` → `v3-6`.
- `sw.js`: `const CACHE_NAME = 'sh-stickman-v3-6';` · `PRECACHE` **63항목 그대로**(§1-1 — 추가·삭제·순서 변경 0).
- **`manifest.webmanifest` 설명 문구 갱신**(이번엔 수정한다):
  - 전: `"description": "먹선 무협 영웅이 22가지 무기와 66가지 기술로 몰려오는 적을 별로 펑! 무찌르는 아이용 2D 무협 액션 게임",`
  - 후: `"description": "먹선 무협 영웅이 34가지 무기와 102가지 기술로 몰려오는 적을 별로 펑! 무찌르는 아이용 2D 무협 액션 게임",`
  - 그 밖의 manifest 필드(name·short_name·id·start_url·scope·display·orientation·lang·colors·icons) **불변**.

### 1-1. `sw.js` PRECACHE 63항목 — 전체 정본 (v3-5 와 바이트 동일)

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
  './assets/wpn-swaegeom.png', './assets/wpn-pangwanpil.png', './assets/wpn-cheolchu.png', './assets/wpn-singyeonggung.png', './assets/wpn-wollyun.png', './assets/wpn-bido.png',
  './assets/wpn-slin.png', './assets/wpn-emei.png', './assets/wpn-kunlun.png', './assets/wpn-cheongseong.png', './assets/wpn-jeomchang.png', './assets/wpn-kongdong.png',
  './assets/wpn-jongnam.png', './assets/wpn-sonlimgwon.png', './assets/wpn-sonlimgak.png', './assets/wpn-sonlimjang.png'];
```

- 서비스워커 5대 규칙·항목별 프리캐시·unredirect·network-first 3초·오프라인 카드 **불변**, `PRECACHE` 는 34장의 새 바이트를 캐시 이름 `v3-6` 으로 새로 받는다.
- **문구·주석 갱신**(동작 무관, 리뷰용):
  - `index.html` `WEAPON_ICON` 위 주석 `/* v3-5 §2 고화질 무기 아이콘 PNG 34종 — WEAPONS 34종 전부. 벡터 drawWeaponIcon 은 로드 전/실패 시 폴백 */` → `/* v3-6 §2 고화질 무기 아이콘 PNG 34종(검은 테두리 제거·타이트 크롭) — WEAPONS 34종 전부. 벡터 drawWeaponIcon 은 로드 전/실패 시 폴백 */`.
  - `index.html` 무기 카드 안 `drawWeaponVisual(g,w.id,0,0,168,120);   // v3-5 §2 고화질 아이콘 34종` → 새 호출(§2-2) + `// v3-6 §2 카드 아이콘 212×184(106×92 표시)`.
  - 상점 `drawWeaponVisual(g,w.id,0,0,112,80)` → 새 호출(§2-1) 주석 `// v3-6 §2 상점 아이콘 168×168(84×84 표시)`.
  - 타이틀 부제(`먹선 무협 · 34무기 102기술`)·탭 숫자(`21/5/8`)·`drawWeaponVisual` 함수 본문·`WEAPON_ICON`·`WEAPONS_RAW` 데이터 **그대로**.
  - `README.md`: 버전 `v3-6` · 캐시 `sh-stickman-v3-6` · 검증 `tests/verify-v3-6.js` · 기준 `tests/baseline-v3-6.json` · **v3-6 새 모습**(아이콘 34장 재전처리 — 검은 테두리 0 · 여백 8px · 상점 84×84 · 카드 106×92 · 모바일 72×72) · manifest 설명 34가지 무기.
- `tests/verify-v3-5.js` → `git mv tests/verify-v3-5.js tests/verify-v3-6.js` 후 `v3-5`→`v3-6`, `sh-stickman-v3-5`→`sh-stickman-v3-6`, 기본 스크린샷 폴더 `../_qa/shots/sh-stickman-v3-6/`, `VERSION === 'v3-5'`→`'v3-6'`, `baseline-v3-5.json`→`baseline-v3-6.json` 치환. 원본 `verify-v3-5.js` 는 남기지 않는다.
- **기준 해시**: `tests/baseline-v3-5.json`·`v3-4`…`v3-0` 은 **그대로 둔다**. v3-6 완성 시점 기준을 **`tests/baseline-v3-6.json`** 으로 새로 측정해 커밋. 아이콘 34장이 바뀌었으므로 **무기 카드·상점 캔버스·아이콘 해시가 달라진다** — 복장 스프라이트·적/보스 그림 해시는 v3-5 와 같아야 한다.

---

## 2. 아이콘 대형화 — CSS + 캔버스 백킹스토어 (핵심)

`drawWeaponVisual(g,id,x,y,w,h)` 는 `const s=Math.min((w-8)/256,(h-8)/256), dw=256*s, dh=256*s;` 로 정사각 그림을 `(w-dw)/2, (h-dh)/2` 중앙에 그린다 → **함수 코드 수정 0**, 호출 캔버스 크기만 바꾸면 비율 그대로 커진다. 새 PNG 는 내용이 240px/256(여백 8px) → 상점 168 백킹에서 160px(0.625×) · 카드 212×184 백킹에서 176×176(0.6875×) 그려진다.

### 2-1. 상점 `.sitem canvas` — `56×40` → **`84×84` 정사각**(백킹 `112×80` → **`168×168`**)

1) CSS (`index.html` 305행):
```css
/* 전 */ .sitem canvas{width:56px;height:40px;border-radius:8px;flex:none;background:#10142c}
/* 후 */ .sitem canvas{width:84px;height:84px;border-radius:8px;flex:none;background:#10142c}
```
2) 모바일 `@media (max-width:520px)` (326행 블록 끝에 추가):
```css
/* 추가 */ @media (max-width:520px){ …기존 규칙 그대로… .sitem canvas{width:72px;height:72px} }
```
→ 390×844·430 이하 폭에서 **72×72 정사각**. `.sitem{flex-wrap:wrap}` 유지 → `canvas + .sbody` 첫 줄, `.sbtns` 다음 줄(기존과 같은 줄바꿈, 가로 스크롤 0).
3) 낮은 가로 폰 `@media (max-height:480px)` (327행):
```css
/* 전 */ @media (max-height:480px){.sitem canvas{display:none}.sitem .sname{font-size:15px}#shopGold{font-size:17px}#hudGold{font-size:13px;line-height:18px}}
/* 후 */ @media (max-height:480px){.sitem canvas{display:block;width:52px;height:52px}.sitem .sname{font-size:15px}#shopGold{font-size:17px}#hudGold{font-size:13px;line-height:18px}}
```
→ 844×390 같은 낮은 가로 화면에서 **52×52 유지**. 단 `SH1`·레이아웃 검사에서 모달 넘침·가로 스크롤·버튼 겹침이 생기면 **그 매체쿼리만 `display:none` 으로 되돌려도 된다**(기존 동작 허용 — `REPORT.md` 에 어느 쪽을 택했는지 적는다).
4) JS (3918행, 상점 항목 생성):
```js
/* 전 */ const cv=document.createElement('canvas'); cv.width=112; cv.height=80; const g=cv.getContext('2d'); g.fillStyle=mixDark(w.accent,0.6); g.fillRect(0,0,112,80); drawWeaponVisual(g,w.id,0,0,112,80); it.appendChild(cv);
/* 후 */ const cv=document.createElement('canvas'); cv.width=168; cv.height=168; const g=cv.getContext('2d'); g.fillStyle=mixDark(w.accent,0.6); g.fillRect(0,0,168,168); drawWeaponVisual(g,w.id,0,0,168,168); it.appendChild(cv);   // v3-6 §2 상점 아이콘 168×168(84×84 표시)
```
- `.sitem` 패딩·폰트·버튼(`min-height:48px`·`min-width:48px`)·`.sname`·`.sinfo`·`.sbtns`·`.hint`·`.ssecT`·`.shopcard{width:min(94vw,560px);height:100%;max-height:100%;overflow:hidden}`·`#shopList{overflow-y:auto}` **그대로**(행 패딩·폰트 가독성 조정 최소화). `.sitem` 높이는 canvas 84 + 위아래 패딩 8 ≈ 92px — 목록은 세로 스크롤.

### 2-2. 무기 카드 `.card` — `96×112` → **`120×138`**, `.card canvas` `84×60` → **`106×92`**(백킹 `168×120` → **`212×184`**)

1) CSS (`index.html` 110~111행):
```css
/* 전 */ .card{flex:0 0 96px;height:112px;border:3px solid #555;border-radius:14px;background:#1b2140;color:#F3EEE2;position:relative;padding:2px;display:flex;flex-direction:column;align-items:center;scroll-snap-align:start}
/* 전 */ .card canvas{width:84px;height:60px;border-radius:9px}
/* 후 */ .card{flex:0 0 120px;height:138px;border:3px solid #555;border-radius:14px;background:#1b2140;color:#F3EEE2;position:relative;padding:2px;display:flex;flex-direction:column;align-items:center;scroll-snap-align:start}
/* 후 */ .card canvas{width:106px;height:92px;border-radius:9px}
```
- `.card .cn`(14px)·`.tg`(10.5px)·`.pick`·`.lv`·`.sel`·`.locked` **그대로**. `120폭 안: 106 canvas + 좌우 패딩 4 + 테두리 6 = 116 ≤ 120` ✓ · `138높이: 92 canvas + .cn(15.4) + .tg(12) + 패딩 4 + 테두리 6 ≈ 130` ✓.
- `.card .lock{…top:30px…}` → **`top:44px`** (캔버스가 92px 로 커져 가운데 정렬 유지; 위치만, 문구·모양 불변).
2) 가로 `@media (orientation:landscape)` (146~147행) — 비례 확대:
```css
/* 전 */ .card{flex:0 0 92px;height:106px}   .card canvas{width:80px;height:54px}
/* 후 */ .card{flex:0 0 112px;height:130px}   .card canvas{width:98px;height:86px}
```
3) 낮은 화면 `@media (max-height:480px)` (154행) — 비례 확대:
```css
/* 전 */ .card{flex:0 0 84px;height:92px}.card canvas{width:72px;height:44px}.card .cn{font-size:13px}
/* 후 */ .card{flex:0 0 98px;height:108px}.card canvas{width:86px;height:74px}.card .cn{font-size:13px}
```
(위 비례 수치는 제안값 — 4뷰포트 레이아웃 검사에서 겹침 0·무스크롤을 지키는 범위에서 ±조정 가능. 단 1024×768·768×1024·390×844 에서는 §2-2 기본값 `120×138` · `106×92` 그대로.)
4) JS (`index.html` 3946~3950행, 카드 캔버스):
```js
/* 전 */ const cv=document.createElement('canvas'); cv.width=168; cv.height=120; const g=cv.getContext('2d');
/* 전 */ const bgr=g.createLinearGradient(0,0,0,120); bgr.addColorStop(0,mixDark(w.accent,0.6)); bgr.addColorStop(1,'#10142c'); g.fillStyle=bgr; g.fillRect(0,0,168,120);
/* 전 */ g.strokeStyle=hexA(w.accent,0.35); g.lineWidth=10; g.beginPath(); g.arc(84,60,40,-2.4,1.2); g.stroke();
/* 전 */ drawWeaponVisual(g,w.id,0,0,168,120);   // v3-5 §2 고화질 아이콘 34종
/* 후 */ const cv=document.createElement('canvas'); cv.width=212; cv.height=184; const g=cv.getContext('2d');
/* 후 */ const bgr=g.createLinearGradient(0,0,0,184); bgr.addColorStop(0,mixDark(w.accent,0.6)); bgr.addColorStop(1,'#10142c'); g.fillStyle=bgr; g.fillRect(0,0,212,184);
/* 후 */ g.strokeStyle=hexA(w.accent,0.35); g.lineWidth=10; g.beginPath(); g.arc(106,92,52,-2.4,1.2); g.stroke();
/* 후 */ drawWeaponVisual(g,w.id,0,0,212,184);   // v3-6 §2 카드 아이콘 212×184(106×92 표시)
```
(배경 그라디언트·장식 호 `arc` 도 같은 비율로: 중심 `(106,92)` · 반지름 `52`.)
- 그 밖에 `drawWeaponVisual` 호출처는 이 두 곳뿐(무기 데모 `wDemo`·복장 `.ocard canvas` 96×96 은 원래 다른 그림이라 그대로). `loadWeaponIcons`·`WICON`·`WEAPON_ICON` 34키 **수정 0**.

### 2-3. 실표시 크기 기대값 (검증·REPORT 용)

| 화면 | 상점 `.sitem canvas` 표시 / 백킹 | 카드 `.card canvas` 표시 / 백킹 |
|---|---|---|
| 1024×768 (가로) | **84×84** / 168×168 | **98×86** / 212×184 (landscape 매체쿼리) |
| 768×1024 (세로 태블릿) | **84×84** / 168×168 | **106×92** / 212×184 |
| 390×844 (세로 폰) | **72×72** / 168×168 | **106×92** / 212×184 |
| 844×390 (가로 폰) | 52×52(또는 숨김 허용) / 168×168 | 86×74 / 212×184 |

- 아이콘 실표시: 상점 84×(160/168) ≈ **80px** (기존 56×40 안 36px → **약 2.2×**) · 카드 106×(176/212) ≈ **88px** (기존 84×60 안 56px → **약 1.57×**). PNG 내용도 208/232 → 240px 로 커져 디테일이 산다.

---

## 3. `tests/verify-v3-6.js` — 신규·갱신 검사 (권장 id, 같은 내용이면 이름은 달라도 됨)

- **`V0`** 버전·문서: `APP_VER='v3-6'` · 배지 4곳 `v3-6` · `CACHE_NAME='sh-stickman-v3-6'` · PRECACHE **63항목**(v3-5 목록과 정확히 같은 목록·순서) · **`manifest.webmanifest` 설명 = `34가지 무기와 102가지 기술`**(`22가지 무기와 66가지 기술` 0건, 나머지 필드 불변) · `index.html`/`sw.js`/`manifest` `http(s)://` 0 · `tests/baseline-v3-6.json` 존재(`baseline-v3-5/4/3/2/1/0` 보존) · README v3-6 절 · `verify-v3-5.js` 제거 · **`TASK-v3-5-done.md` SHA-256 `95e8bb583dad6d98212fd6061cf6d089a25f79d60235d1a9ec08af5e7987117d` 불변**.
- **`SP0c`** 에셋: §A 표의 **wpn 34장 전부의 바이트·SHA-256**(위 표 그대로) · 비-wpn 27파일 불변 · `assets/` **61파일** · `wpn-*.png` **34장** 256×256 RGBA(ct 6) · 34장 각 **`alpha==0` RGB≠0 = 0** · **테두리 alpha = 0** · **alpha>0 bbox 긴 변 ≥ 236px & 긴 변 여백 8~11px**(표의 bbox·여백과 일치) · **반투명 px > 0 · 불투명 px > 0** · `index.html` 참조 **57종**(`title-keyart` 문자열 2회) · `sw.js` PRECACHE 자산 **57**(목록 정확) · ref 3장·`sprite-enemies-2.png` 참조 0.
- **`SH4`** 상점(갱신): 상점 아이콘 캔버스 백킹 **168×168** 기준으로 재현 해시 — `ref.width=168; ref.height=168; fillRect(0,0,168,168); drawWeaponVisual(rg,w.id,0,0,168,168)` · `r.vis` 도 168×168 로 `drawWeaponVisual` 34 true / 벡터 `drawWeaponIcon`(168×168 로 스케일) 해시와 34종 모두 다름 · 나머지(두 구역·정렬 `SH_EXP`·구매·장착·`grantAllWeapons(3)`·`icons 34`·`iconOk 34`) 그대로.
- **`WPN36`**(v3-5 의 `WPN35` 갱신 — id 이름은 자유): `WEAPON_ICON` 34키 = `WEAPONS` 34 id · 값 `./assets/wpn-<id>.png` · 파일 34 · `WICON` 34 **`ok && !failed && complete && naturalWidth===256 && naturalHeight===256`** · `drawWeaponVisual` **34종 true(폴백 0)** · PNG 렌더 해시 ≠ 벡터 해시 — **상점 168×168 · 카드 212×184** (기존 112×80·168×120 에서 교체) · PNG 재현 해시 == 실제 DOM 캔버스 해시: 무기 카드 34장(**백킹 212×184, 그라디언트 0→184·`arc(106,92,52)`**) · 상점 `.sitem` 34개(**백킹 168×168**) · **`shop-top-v3-6.png`** 상점 상단 스크린샷(보유 `slin`·`huashan` + 미구매 첫 줄 `cheongseong→sonlimgwon→emei→jeomchang→sonlimgak→wudang→sonlimjang`) · 아이콘 34종 렌더 해시 = `baseline-v3-6.json` icons.
- **`SIZE`**(신규 — 대형화 실측): `getBoundingClientRect()` 로
  - **1024×768**: `.sitem canvas` 34개 전부 **84×84(±0.5)** · `#wGrid .card canvas` 보이는 카드 전부 **98×86(±0.5, landscape)** · 카드 `.card` 폭 112.
  - **768×1024**: `.sitem canvas` **84×84** · `.card canvas` **106×92** · `.card` 120×138.
  - **390×844**: `.sitem canvas` **72×72** · `.card canvas` **106×92** · `.card` 120×138.
  - **844×390**: `.sitem canvas` **52×52(또는 display:none)** · `.card canvas` **86×74** · 겹침 0 · 무스크롤.
  - 공통: 표시 크기 **상점 ≥ 72×72**(390×844·768×1024·1024×768) · **카드 ≥ 96×80**(390×844·768×1024·1024×768) · 캔버스 `width===height` (상점, 정사각) · 백킹 `canvas.width===168/212, canvas.height===168/184` · 4뷰포트 무기 탭·상점 모달 **무스크롤·겹침 0·가로 스크롤 0**(`LAYOUT_FN`·`SH1`·`T1` 조건 그대로).
- **`T1`** 타이틀 키아트(플래키 해소 — v3-5 검수 보고서 §2.2 근거): 4뷰포트 각각 `N2_FN` **전에** `await page.waitForFunction(() => window.__game.TITLE_ART.ok === true, null, { timeout: 15000 })`(실패·타임아웃이면 그 뷰포트 ok=false, 메시지에 `TITLE_ART.ok` 표시) → `h0 = TITLE_STATS.heroDraws` 기록 → `await sleep(600)` → `h1` → **`h1 − h0 === 0` (delta 검사)**. `N2_FN` 의 나머지 조건(nat 1280·cover·art·.tleft 숨김·버튼 5개 뷰포트 안·겹침 0·≥44px·hit·하단 배치·무스크롤)과 `heroDraws` 절대값 0 대신 delta 0 으로 판정. 메시지에 "T1: TITLE_ART.ok 대기 후 heroDraws delta 0" 명시.
- **`REG`** v3-5 회귀: `verify-v3-5.js` 의 나머지 검사(107개) 전부 PASS — 기대값이 바뀌는 항목만 §4 대로 갱신.

**스크린샷 추가/유지**: `shop-top-v3-6.png` · `weapon-cards-icons.png`(새 카드 크기) · 4뷰포트(390×844·844×390·1024×768·1280×800) · 기존 v3-5 스크린샷 전체 유지. **새로 `shop-390x844.png`·`weapon-cards-390x844.png` 에서 72×72·106×92 아이콘을 눈으로 확인**.

---

## 4. 기존 기준 유지 (회귀 0) — v3-6 에서 기대값이 바뀌는 항목

- **데이터 불변**: 무기 34종의 id·name·weaponName·sect·c1·c2·ink·accent·desc·stats·look·combo 3타·skills 3·musou·dash·sfx·price · `OUTFITS` 9 · `STAGES` 3 · `ENEMY` 4 · `DIFF` 3 · `GOLD_*` · `LEVEL_COST` · `SAVE_KEY` · `SPRITE_*`·`VFX_THEME`·`WEAPON_OUTFIT` · `WEAPON_ICON` 34키 · `window.__game`.
- **v3-5 기능 그대로**: 상점 두 구역 정렬 · 기본 복장 `basic`+자동 복장 · `ATK_MOTION`·`atkBodyPose` · 고스트 3 · `MOVE_FX` · 4포즈 적/보스 6종 · `SPRITE_SWING.basic` 4프레임 · VFX 9키 · 타이틀 키아트 + 세로 폰 `#titleFill`·`.tcopy` · 점프·3콤보·피격 플래시·3스테이지 배경·세로 지면선 0.68·골드/상점/레벨/기술 해금·벤치·fps.
- **테스트 중 기대값이 바뀌는 것**:
  - `V0`·`L5`·`P1`·`P2`·`S3`: 버전 `v3-6` · `CACHE_NAME 'sh-stickman-v3-6'` · PRECACHE 63(목록 동일) · `manifest` 설명 34/102 · `baseline-v3-6.json` · `verify-v3-5.js` 제거 · `TASK-v3-5-done.md` SHA 불변 · README v3-6 절.
  - `SP0c`: **wpn 34장 새 바이트·SHA-256**(§A 표) · 비-wpn 27장 불변 · 34장 256×256 RGBA · `alpha==0` RGB≠0 0 · 테두리 alpha 0 · 여백(긴 변 8~11px) · 참조 57 · PRECACHE 57.
  - `SH4`·`WPN36`(구 `WPN35`): 캔버스 크기·해시 기준을 새 백킹(168×168 · 212×184)으로 교체. 아이콘 렌더 해시(`baseline-v3-6.json icons`, `ICONH_FN` 도 `[[168,168],[212,184]]`)가 새로 측정된다.
  - `SIZE` 신규(§3).
  - `T1`: `TITLE_ART.ok` 대기 + heroDraws **delta 0**(§3) — v3-5 검수 보고서의 `heroDraws 1` 첫 프레임 경합(1회/2회차 차이) 해소. 다른 T1 조건은 그대로.
  - `T2`: v3-5 값 그대로(390×844 mean>29 · std≥8, 실측 31.8/32.1 · 768×1024 mean>24, 실측 28.0/20.9) — 타이틀은 이번에 안 바꾼다.
  - `SP1`·`SP4`·`SP5`·`SP6`(렌더 해시): 복장 스프라이트·적/보스 그림 해시는 v3-5 와 동일. **무기 카드·상점 캔버스 해시는 달라짐**(카드 212×184·상점 168×168 기준 새 baseline).
  - `OFF1`·`P1`·`P2`·`P3`·`P4`·`P5`: PRECACHE 63 · 오프라인에서 wpn-* 34장 256 · `console.error` 0 (새 PNG 로드).
  - `A1`: `imgs` 로드 = 사용 이미지 **57** · ref 3 요청 0 · 외부 요청 0.
  - `SH1`: `.sitem` 34 · 버튼 ≥44px · 모달 뷰포트 안·무스크롤 유지(84×84·52×52 로 커져도 그대로 통과해야 한다 — 844×390 에서 52×52 가 넘침을 내면 §2-1 3) `display:none` 허용).
  - `G7`(bench) · `G1~G8`·`I1~I7`·`SC1~SC6`·`EC1~3`·`GR0/1/2`·`UI1/2`·`BG1`·`J1`·`FL1`·`EM1`·`VFX1`·`B1/B2`·`C*`·`W1~W8`·`N1`·`SK1/2`·`FX1`·`DF2`·`EN1~3`·`SW1`·`L1/L2`·`SP7~SP10` 등 v3-5 기대값 그대로.

---

## 5. 파일

- **수정**: `index.html` · `sw.js` · `manifest.webmanifest` · `README.md` · `REPORT.md`(새로 쓴다) · `PROPOSALS.md`(갱신) · **`assets/wpn-*.png` 34장(한 실장이 이미 커밋 — 바이트 그대로 두면 됨)**
- **신규**: `tests/verify-v3-6.js` · `tests/baseline-v3-6.json` · `TASK-v3-5-done.md`(이미 `TASK.md` 원본에서 이름만 변경, 바이트 동일)
- **삭제**: `tests/verify-v3-5.js` (→ v3-6 로 이동)
- **불변**: `TASK.md`(새 발주서 원문) · `TASK-v3-5-done.md` · … · `TASK-v1-0-done.md` · `tests/baseline-v3-0/1/2/3/4/5.json` · `CLAUDE.md` · 비-wpn `assets/*` 27파일 · 아이콘 3장(`icon-192`·`icon-512`·`apple-touch-icon`) · `tools/make_icons.mjs`

---

## 6. 45분 마일스톤 (단계마다 `git add -A && git commit` — 타임아웃에도 진행이 남게)

| 경과 | 할 일 | 커밋 메시지 예 |
|---|---|---|
| 0:00~0:05 | `verify-v3-5`→`verify-v3-6` `git mv`·치환 · 버전 범프(APP_VER·배지 4·CACHE_NAME·PRECACHE 63 두고)·manifest 설명·주석 · README 골격 | `TASK 011: v3-6 버전·검증 스크립트·manifest 34무기 102기술` |
| 0:05~0:15 | **§2 CSS·대형화**(상점 84×84·모바일 72×72·낮은화면 52×52 · 카드 120×138·106×92·landscape 112×130/98×86·max-height 98×108/86×74 · JS 캔버스 168×168·212×184·그라디언트·arc·lock top:44) | `TASK 011: 상점 아이콘 84×84·카드 106×92 대형화(백킹 168·212×184)` |
| 0:15~0:32 | `verify-v3-6` 갱신·신규(`V0`·`SP0c` 34장 SHA·`SH4`·`WPN36`·`SIZE`·`T1` delta·`REG`) 작성·실행·FAIL 0 수정 | `TASK 011: verify-v3-6 신규(SIZE·T1 delta)·갱신 PASS` |
| 0:32~0:42 | 스크린샷 눈 확인(상점 상단·무기 카드 34·390×844 상점/카드·4뷰포트) → `baseline-v3-6.json` 측정·커밋 → `REPORT.md`·`PROPOSALS.md` → 최종 커밋 | `TASK 011: 검증 PASS·REPORT·PROPOSALS` |

- **순서 엄수**: §2 대형화 → 검증(§3) → 스크린샷·REPORT. 35분이 넘으면 미세 조정을 멈추고 검증·REPORT부터 끝낸다.
- `REPORT.md` (`CLAUDE.md` §3 형식) 필수: 대응표 / `verify-v3-6.js` 명령과 `PASS n / FAIL m` / **아이콘 34장 표**(id·바이트·SHA-256·bbox 여백 · `naturalWidth/Height` 256 · `drawWeaponVisual` 반환 · PNG vs 벡터 해시) / **크기 실측 표**(4뷰포트 `.sitem canvas`·`.card canvas`·`.card` 표시 px · 백킹 px · 844×390 상점 아이콘 52×52 인지 숨김인지) / **스크린샷 경로와 눈 확인 내용**(`shop-top-v3-6.png`·`weapon-cards-icons.png`·390×844 상점·카드 — 무당검·쌍절곤·화산검 검은 테두리 0) / **T1 delta 결과** / `T2` 실측값·기준 / bench·fps / 변경 파일·커밋 해시 / 브랜치(`claude/task-<7자리>`) / 미확인(실기기 60fps·소리·실제 설치·실기기 터치감).
- `PROPOSALS.md` 3~7개 (범위 밖 아이디어: 예 — 상점 아이콘 탭 시 256px 원본 크게 보기, 무기 카드 선택 시 아이콘 살짝 확대 애니메이션, 무기 도감/컬렉션 화면, 아이콘 소형 128px 파생 세트, 상점 상단 "이번에 바뀐 아이콘" 배지, 카드 잠금 표시 위치 실측 자동 검사).

---

## 7. Git · 보고

- 자동워커가 `origin/main` 의 이 `TASK.md` 커밋에서 **`claude/task-<커밋 앞 7자리>`** 브랜치를 만들어 시작한다. **`main` push·merge 금지**(`CLAUDE.md` §2). 커밋 메시지 `TASK 011: …`.
- push 는 자동워커가 이 브랜치만 한다. `TASK.md`·`TASK-*-done.md`·`CLAUDE.md`·`assets/*`(34장 새 PNG 포함) 수정 금지, 스크린샷·임시 파일 커밋 금지.

---

## 8. 하지 말 것

- `assets/wpn-*.png` 34장 또는 비-wpn 27파일 수정·재저장·삭제 · `title-keyart.jpg` 재저장 · ref 3장·`sprite-enemies-2.png` 삭제·참조.
- `drawWeaponVisual`·`loadWeaponIcons` 동작 변경 · 벡터 `drawWeaponIcon` 폴백 삭제 · `WEAPON_ICON` 34키 값 변경 · 무기 데이터 변경 · 새 무기·새 복장 추가(34·9 그대로).
- 상점 `.sitem` 패딩·폰트·버튼을 크게 손대기(최소화) · `.shopcard` 고정폭을 넘겨 모달이 뷰포트를 넘치게 하기 · 가로 스크롤 발생.
- 아이콘을 키우면서 `drawWeaponVisual` 안의 `(w-8)/256` 비율을 찌그러뜨리기(정사각 캔버스 168×168 · 212×184 의 정사각 그림 유지).
- `PRECACHE` 63항목과 다른 목록 · `manifest` 의 설명 외 다른 필드 변경 · `T2` 기준 낮추기 · `T1` 을 그냥 `heroDraws === 0` 절대값으로 두기(반드시 `TITLE_ART.ok` 대기 + delta).
- 외부 CDN·외부 이미지·웹폰트·`http(s)://`·`fetch`/XHR/WebSocket.
- 유혈·상처·사망·공포 묘사, 6세에게 무서운 문구.
- 기존 기능 삭제(별·해금·난이도·무기 데모·복장·보스 패턴·쉬움 자동 보조·상점·레벨 해금·골드·컷인 토스트 지연·조이스틱 위 점프·3콤보·상점 두 구역·자동 복장·고스트·히트스톱·타이틀 카피·세로 폰 배경).
- `TASK.md`·`TASK-*-done.md`·`CLAUDE.md` 수정, 스크린샷·임시 파일 커밋, `verify-v3-5.js` 를 남긴 채 새 테스트만 붙이기, `baseline-v3-0…5.json` 삭제.
- `main` push·force push·브랜치 삭제. 미완성(아이콘 34장 SHA 불일치·상점 72×72 미만·카드 96×80 미만·FAIL > 0)인 채 "완료" 보고.

---

## 9. 마무리 확인 (커밋 전 스스로)

1. `node tests/verify-v3-6.js ../_qa/shots/sh-stickman-v3-6` → **FAIL 0** (연속 2회 실행 모두 FAIL 0 — T1 delta 방식 확인).
2. 스크린샷 직접 열어 눈 확인:
   - **상점 상단(`shop-top-v3-6.png`)**: 「👑 내 보유 무기」 소림 검·화산검, 「🛒 무기 상점」 첫 줄 청성 청죽검 80 → 황금 권갑 90 → 아미 금정검 100 … 아이콘이 **칸을 꽉 채운 84×84** 이고 **검은 테두리 없음**(특히 무당검·쌍절곤·화산검·천마검·여의봉·청룡도).
   - **무기 카드(중국 무협 21 · 서양 5 · 특수 8)**: 34장 전부 106×92 카드 캔버스에 새 아이콘 · 잘림·찌그러짐 0 · 잠금 배지(`🔒 🪙…`)가 캔버스 가운데에 얹힘.
   - **390×844 상점**: 아이콘 72×72 정사각 · 줄바꿈 정상 · 가로 스크롤 0 · 버튼 잘림 0.
   - 4뷰포트(390×844 · 844×390 · 1024×768 · 1280×800) + 세로 타이틀: 무스크롤·겹침 0·`console.error`/`pageerror` 0.
3. `git status` 깨끗 · 브랜치 `claude/task-<7자리>` · `REPORT.md`·`PROPOSALS.md`·`tests/baseline-v3-6.json` 커밋 완료 · `TASK.md`·`TASK-v3-5-done.md`·`CLAUDE.md`·`assets/*` 무변경.
