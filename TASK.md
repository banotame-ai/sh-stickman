# TASK.md — TASK 008. ⚔️ 졸라맨 무쌍 `v3-3` — 무기 상점 정렬(보유 상단·싼 순 하단) + 고화질 무기 아이콘 · 기본 복장(`basic`) + 무기 장착 연동 자동 변신 · 칼 휘두르기 타격 모션(예비→돌진·기울임·잔상→히트스톱·반동) · 발밑 이펙트 강화 · 4포즈 보스·적군 5종 · 고화질 VFX 4종 · 타이틀 키아트

> **한 실장 발주 (2026-12-29 02:35 KST)** · **여덟 번째 발주** — `v3-2` 라이브(`main` `3c5eed9`) 위에, 보스가 2026-12-29 02:11~02:29 KST 에 직접 짚은 **무기 상점 정렬·고화질 아이콘 / 기본 복장·무기 자동 연동 / 칼 휘두르기 타격 모션 / 발밑 이펙트 강화** 와, 한 실장이 전처리해 둔 **4포즈 보스·적군 5종 + 고화질 무기 아이콘 12종 + 고화질 VFX 시트 + 타이틀 키아트** 를 **한 번에** 넣는다.
> **대상 저장소**: `banotame-ai/sh-stickman` (Public · GitHub Pages `https://banotame-ai.github.io/sh-stickman/` · 하위 경로 `/sh-stickman/`)
> **앱 버전**: `APP_VER = 'v3-3'` ↔ `sw.js` `CACHE_NAME = 'sh-stickman-v3-3'` · **저장 키**: `stickmanMusou_v1` (**`v:3` 그대로 — 스키마 변경 없음**, 선택 필드 `outfitAuto:boolean` 만 추가) · **테스트 핸들**: `window.__game` (기존 이름 유지 + `ATK_MOTION`·`atkBodyPose`·`MOVE_FX`·`WEAPON_OUTFIT`·`outfitForWeapon`·`WEAPON_ICON`·`getShopSections`·`setOutfitAuto` 추가)
> **이전 발주서**는 같은 저장소의 `TASK-v3-2-done.md` 에 **바이트 동일**로 보존돼 있다(참고용, 수정 금지). 이 문서에 없는 규칙·데이터·수치·기존 동작은 **`TASK-v3-2-done.md`·`TASK-v3-1-done.md`·`TASK-v3-0-done.md`·`TASK-v2-2-done.md`·`CLAUDE.md`** 를 그대로 따른다 — 특히 `CLAUDE.md` §2 Git(`main` push 금지)·§6 수호용 안전 톤.

---

## 준비된 자산 — 저장소 `assets/` 에 **이미 들어가 있음** (**수정·재저장·삭제 금지**)

이번 발주에서 **새로 추가된 파일 19개** — 한 실장이 전처리·실측·QA 미리보기까지 끝내고 커밋해 두었다. 모두 `downloads/` 원본(이시스 `#25·#27·#28·#29·#30·#31` 납품 · 한 실장 색보정본 · 타이틀 키아트)에서 만들었다.

### A. 4포즈 보스·적군 스프라이트 5장 (1024×1024 RGBA · 2×2 = 512×512 4포즈: 좌상 `idle` · 우상 `run` · 좌하 `attack` · 우하 `musou`)

| 파일 | 내용 | 슬롯 (`SPRITE_ENEMIES`) | 바이트 | SHA-256 | `idleH` |
|---|---|---|---|---:|---:|
| `assets/sprite-boss-iron.png` | **철갑 대장군 4포즈** (초승달 언월도 · 붉은 망토) — 이시스 `#25` | **`iron`** (스테이지 2 보스) | 848,429 | `8a423365c67d988333a80ceea9db5b44aa504db939c5566572b106e8182c4973` | **433** |
| `assets/sprite-boss-dragon.png` | **타락 흑기사 4포즈** (보라 룬 대검 · 결정 폭발) — 이시스 `#27` | **`dragon`** (스테이지 3 보스) | 1,025,207 | `397ab717a4d2662708c25b9649b8512c90f3d9a00d0166a1ff10887741733532` | **425** |
| `assets/sprite-enemy-soldier.png` | **산적 도적 4포즈** (머리띠 · 단검 · 화염 일격) — 이시스 `#29` | **`soldier`** (졸병) | 311,089 | `3ef90584cef55c592dbc223f5b88261877535b2e39cebd7895143bad1a30488b` | **209** |
| `assets/sprite-enemy-archer.png` | **궁수 4포즈** (두건 · 활 · 황금 연사) — 이시스 `#30` | **`archer`** (활병) | 339,204 | `a66283ee4d5f84f9f4f4a9263dcc78e6ce5a4d08b787f07d9a5b42c5a7a664b3` | **252** |
| `assets/sprite-enemy-spear.png` | **창병 4포즈** (뿔 투구 · 판금 · 장창) — 이시스 `#31` | **`spear`** (창병) | 287,622 | `143c12da2f2a1f124f90446c736c59649d851561c381e17399fedb30899e7a02` | **251** |

- **전처리 상태 (검증에 쓸 사실)** — 이시스 초록 크로마 납품 RGBA:
  - **despill**: 반투명 시트(`soldier`·`archer`·`spear`)는 `alpha>0` 전 픽셀에서 `g > max(r,b)+5 → g=max(r,b)` + 밝기 보정(`k=clamp(L0/L1,1,1.5)` 로 r·b 를 되살리고 g 는 `max(r2,b2)` 이하로 캡), 불투명 시트(`iron`·`dragon`)는 투명 여백 2px 링 `g>max(r,b)+10` · 내부 `g>max(r,b)+25 → g=max(r,b)` + 같은 밝기 보정.
  - **결과**: 5장 모두 **`greenExcess>10`(= g > max(r,b)+10, alpha>15) = 0 px** · `alpha==0` 픽셀 **RGB≠0 = 0개**(전부 `(0,0,0,0)`) · `despilled` 수: iron 21,073 · dragon 19,267 · soldier 13,866 · archer 23,364 · spear 15,714.
  - `dragon` 의 `run` 칸(우상)은 왼쪽 변 `x=0` 에 **잔상 속도선 40px**가 경계에 닿는다(몸 잘림 0 — 그대로 둔다). 나머지 19칸의 사분면 테두리 alpha>10 = 0. `dragon` `musou`(우하)의 `bottomY` 는 부츠 대신 **검끝 충격 지점 452**로 잡았다(폭발이 460까지 내려가므로 — 실측 `solidBottom` 460, 최종 `bottomY` 452).
  - 시트 구조는 기존 영웅 스프라이트와 같다: **프레임 (0,0)=사분면 왼쪽 위, (511,511)=오른쪽 아래**, 오른쪽(+X) 보기.

### B. 실측 기준표 — 512×512 **프레임 로컬 좌표** (v3-1 §2-2 / v3-2 §준비된 자산 방식)

- **측정법**: `alpha>10` 연결 요소 중 12px 이하 부스러기 점을 뺀 주 실루엣 bbox. **`bottomY`** = 부츠(발바닥) 최하단 가로 ≥30px 연속 행(`solidBottom`) — 예외: `dragon musou` 452(위 설명). **`cx`** = 몸통(발) 중심 — 사람이 각 칸을 눈으로 보고 정했다(무기·망토·화염이 길어 bbox 중심이 몸통에서 20~100px 벗어나는 칸이 많다).
- **`idleH`** = `idle` 칸의 `bottomY(474/483/408/432/401) − bbox y0(41/58/199/180/150)`. `k = SPRITE_H / idleH` (`SPRITE_H = 84`) → 다섯 종 모두 월드 키 84px(보스는 기존 `o.scale = 1.8` → 151 world px).

| 슬롯 | `idle` (0,0) bottomY·cx | `run` (512,0) bottomY·cx | `attack` (0,512) bottomY·cx | `musou` (512,512) bottomY·cx | k = 84/idleH |
|---|---|---|---|---:|
| **`iron`** 철갑 대장군 | **474 · 228** | **440 · 300** | **434 · 250** | **431 · 240** | 0.1940 |
| **`dragon`** 타락 흑기사 | **483 · 235** | **433 · 340** | **440 · 230** | **452 · 260** | 0.1976 |
| **`soldier`** 산적 도적 | **408 · 248** | **408 · 290** | **396 · 250** | **402 · 245** | 0.4019 |
| **`archer`** 궁수 | **432 · 250** | **409 · 285** | **409 · 240** | **411 · 205** | 0.3333 |
| **`spear`** 창병 | **401 · 235** | **401 · 270** | **386 · 235** | **395 · 255** | 0.3347 |

- 참고 bbox (`x0–x1`, `y0–y1`): iron idle 62–434/41–476 · run 2–465/149–441 · attack 18–487/59–444 · musou 10–487/73–433 / dragon idle 63–356/58–494 · run 0–453/108–436 · attack 6–498/63–443 · musou 20–492/24–467 / soldier idle 171–326/199–415 · run 97–363/206–408 · attack 127–415/202–400 · musou 92–418/160–402 / archer idle 151–341/180–435 · run 78–364/196–423 · attack 136–366/158–411 · musou 41–480/154–414 / spear idle 175–311/150–405 · run 87–399/204–402 · attack 106–460/202–389 · musou 99–408/148–396.
- **`shield`(방패병)·`bamboo`(스테이지 1 보스 흑마 도인)는 그대로** — `shield` 는 `sprite-enemies-1.png`, `bamboo` 는 `sprite-enemies-2.png` 단일 포즈 유지(흑마 도인 4포즈 `#32` 는 `v3-4` 예정). → `SPRITE_ENEMIES` 7키 중 **5키가 별도 4포즈 파일**, 2키는 기존 시트 그대로.

### C. 고화질 무기 아이콘 12장 (256×256 RGBA 투명 · 개별 PNG) — **게임의 22무기 중 12종**

| 무기 id (이름) | 파일 | 바이트 | SHA-256 |
|---|---|---:|---:|
| `huashan` (매화검법 · 화산 운검) | `assets/wpn-huashan.png` | 50,028 | `1d894325b45abaf27d9804477e9887bfab003b292731ffe695e77e41ddee0ac1` |
| `cheonma` (천마검법 · 천마검) | `assets/wpn-cheonma.png` | 51,353 | `5526ae1d8ca5ddbb2047694ec5809c26ce6566115d416fdb1c752e51a358935f` |
| `cheongryongdo` (청룡도) | `assets/wpn-cheongryongdo.png` | 43,699 | `16c76ba8b3b6a3efcbed1f43e8ead35ed01b9c0a1ac87890eccc17a73b2cf902` |
| `yeouibong` (여의봉) | `assets/wpn-yeouibong.png` | 44,418 | `128be9f4f6ff1591c8b4f18957636f3cd4b203280ccafb3f28c58ecab8ca9458` |
| `nunchaku` (쌍절곤) | `assets/wpn-nunchaku.png` | 63,283 | `c307ba4f187397bc895fb492d35801883a6e4db1a38e69be0db8bf17c590966e` |
| `wudang` (태극검법 · 무당 검) | `assets/wpn-wudang.png` | 53,063 | `c991e72f784b28b6d33ace0e121f0512ea76c99fe4c893d21a84936b49cd141b` |
| `knightsword` (엑스칼리버) | `assets/wpn-knightsword.png` | 44,523 | `95b29495d4009ac5dc3a734f934e1ce1637757b412a008b77857b2c0b80189ec` |
| `arondight` (아론다이트) | `assets/wpn-arondight.png` | 42,865 | `ede4f0bc494ea2390d110afee9795915878e2e1b2075d73c62c5cc55ebee8cc0` |
| `greatsword` (라이온하트) | `assets/wpn-greatsword.png` | 43,985 | `c45dee1509f96a04e547cdd6467a2338768899cbbbc9a08e865ac3d79003d93a` |
| `rapier` (뒤랑달) | `assets/wpn-rapier.png` | 37,988 | `971700f1b3c00ee78e11dfd29fb2cac5d40a94e1f96af681ee40b07e2924776d` |
| `ea` (에아) | `assets/wpn-ea.png` | 43,925 | `ff70f4aaf0268941bc0d0a85fccd790fe9d39187b2df25b9b8807999f0ca017a` |
| `battleaxe` (묠니르 배틀액스) | `assets/wpn-battleaxe.png` | 57,654 | `12874f499200f48a6fa6a44e7965e366130616b7cc2e751b8cbb89733eeeda2c` |

- 원본: **동양 전설 6종** `han-weapons-east-sheet.png` (→ huashan·cheonma·cheongryongdo·yeouibong·nunchaku·wudang) · **서양 전설 6종** `han-weapons-west-sheet.png` (→ knightsword·arondight·greatsword·rapier·ea·battleaxe). 두 시트 모두 1024×1024 **RGB 흑색 배경** → 사분면별 바깥 flood-fill **`max(R,G,B) ≤ 8`** + 닫힌 순수 배경 주머니(area ≥ 100 & mean ≤ 3.0) 없음(0개) → RGBA → 각 칸의 주 실루엣 bbox 를 **256×256 캔버스 중앙**에 12px 여백으로 맞춰 스케일(0.55~0.68) → `alpha==0` 픽셀 RGB 0.
- **청룡도(`cheongryongdo`)의 옥빛 초록 검기**는 그림의 일부다(초록 오브젝트 — despill 안 함). 나머지 11장의 `g > max(r,b)+10` 잔존은 0~14px(반짝임 끝)뿐.
- **게임 무기 데이터 22종 중 나머지 10종** (`slin` 소림 검 · `emei` 아미 금정검 · `kunlun` 곤륜 검 · `cheongseong` 청성 청죽검 · `jeomchang` 점창 직검 · `kongdong` 공동 흑철검 · `jongnam` 종남 성운검 · `sonlimgwon` 황금 권갑 · `sonlimgak` 황금 발목대 · `sonlimjang` 금강 손갑)은 **고화질 아이콘이 없다 → 기존 벡터 `drawWeaponIcon` 그대로** (v3-3 §2-3 폴백). 나머지 12종 아이콘(`batch2` 타구봉·오호단문도·만천화우·빙심 쌍환·백우부채·방천화극 / `weapons3` 사슬낫·거대 먹붓·황금 망치·신궁·차크람·거문고)은 **신규 무기 계열용 예비 자산이라 이번에 저장소에 넣지 않는다**(v3-4 이후 새 무기 발주 때).

### D. 고화질 VFX 시트 1장

| 파일 | 내용 | 크기·모드 | 바이트 | SHA-256 |
|---|---|---|---:|---:|
| `assets/vfx-murim-musou.png` | 문파 전용 무쌍 VFX 4종 — 2×2: 좌상 **황금 용**(개방) · 우상 **불꽃 호랑이**(하북팽가) · 좌하 **진한 초록 만천화우 폭풍**(사천당가) · 우하 **흑백 태극진**(무당파). 이시스 `#24` 색보정본 그대로(`downloads/han-fixed-vfx-murim-musou.png` 와 **바이트 동일**) | 1024×1024 RGBA | 1,254,735 | `2314ae695318ceac8a443ba2adfc423d309f00ef80e4b3e586bd5f1e0f81b6f0` |

- `alpha==0` RGB≠0 = 0 · 4칸 모두 사분면 테두리 alpha = 0 · `alpha==0` 565,773px. **초록 만천화우(좌하)는 의도된 진한 에메랄드 초록**이라 despill 하지 않았다 — `vfx-tang` 만 `greenExcess` 가 크고(118,999) 나머지 3칸은 황금·주황·흑백 계열(그린 스필 없음).
- 칸 bbox: 황금 용 38–471/46–461 · 불꽃 호랑이 39–474/63–449 · 만천화우 43–481/50–448 · 태극진 30–477/48–451.

### E. 타이틀 키아트 1장

| 파일 | 내용 | 크기·모드 | 바이트 | SHA-256 |
|---|---|---|---:|---:|
| `assets/title-keyart.jpg` | 보스 승인 정본 타이틀 키아트(`downloads/title-keyart-clean.png`, 가짜 UI·텍스트 제거본) — 골든 붓글씨 「졸라맨 무쌍 무림」 + 붉은 달 + **까만 원형 머리·발광 눈빛 3인방**(연분홍 화산파 · 검은 천마 · 흰 기본 도복). **JPEG q86 optimize progressive** 로 원본 PNG 1,736,630B → **274,416B** (PSNR 36.98dB) | 1280×720 RGB | 274,416 | `9d2e9d2d5208a01eccda7d2854d7d68f7a7ffd670889fe614ff966ad6dbec422` |

- 기존 자산(불변): `bg-moonlight.png` · `bg-stage2-autumn.png` · `bg-stage3-citadel.png` · 영웅 9장 · `sprite-enemies-1.png`(이제 `shield` 만 씀) · `sprite-enemies-2.png`(이제 `bamboo` 만 씀) · `vfx-skills-musou.png` · ref 3장(`outfits-ref`·`weapons-ref`·`enemies-ref` — **여전히 참조 0 · PRECACHE ❌ · 요청 0**).
- **`sw.js` `PRECACHE` 는 이번에 이미지 34장**이 된다: 기존 15 + 신규 19(4포즈 스프라이트 5 + `vfx-murim-musou.png` 1 + `wpn-*.png` 12 + `title-keyart.jpg` 1) = **34장** (§1).

---

## 0. 왜 — 보스 지시 (2026-12-29 02:11 · 02:29 KST)

> **02:11 KST** — *"상점은 저렴한 무기가. 저렴한 무기부터 비싼 무기 순으로 갈 수 있게 하고, 내가 구매한 것들은 상단에 보이도록 해 줘야지. 레벨 업이 편할 것 같고. 화면에 보면 그냥 기본 조련의 세팅이 마치 천마처럼 되어 있는데, 기본 조련의 세팅은 검은색으로 해야지. 어떤 칼을 획득하느냐에 따라서 그 칼에 대한 옷을 입는 걸로 가야 되지 않을까 싶어. 그리고 조련맨이 때리게 되면 그냥 이미지는 가만히 있고 그냥 검 참격 모양만 계속 생기는데, 그게 아니라 칼을 직접 휘두르고 참격 모양이 되지, 참격 모양이 나와야 되지 않을까. 이게 근데 네가 이런 움직임이 되도록 가능, 표현이 가능해?"*
> **02:29 KST** — *"캐릭터가 정지 이미지로 미끄러지듯 움직이면 안 돼. 팔다리 움직이는 프레임 애니메이션으로 바꾸고, 발밑 이펙트도 화려하게 넣어 줘."*
> **타이틀** — 하단 가짜 UI/텍스트를 제거한 정본 키아트(`title-keyart-clean.png`)를 타이틀 화면 배경으로 반영.

한 실장이 02:11 에 답한 4가지 + 02:29 추가분을 이번 `v3-3` 에서 끝낸다:

1. **무기 상점 정리** — 상단 **`내 보유 무기`**(구매·보유·장착한 무기만 → 레벨업·장착 바로) / 하단 **`무기 상점`**(미구매 무기, **값싼 순 → 비싼 순 오름차순**). 상점·카드의 도형 무기 아이콘을 **고화질 무기 아이콘 PNG 12종**으로 교체(§2).
2. **기본 시작 = `basic` + 무기 장착 연동 자동 변신** — 새 저장은 `천마` 가 아니라 **`basic`(`sprite-basic.png`)**, 무기를 장착/구매하면 그 무기에 맞는 복장으로 자동 전환(매화검→`huashan`, 소림검·권갑→`shaolin`, 천마검→`cheonma`, 여의봉→`wukong`, 엑스칼리버→`arthur`, 아론다이트→`lancelot`, 라이온하트→`lionheart`, 에아→`gilgamesh`, 그 외→`basic`). 수동 선택은 그대로 가능(§3).
   - **보스 확정 기준**: **모든 캐릭터 얼굴 = 까만 원형 머리 + 캐릭터별 다른 색 발광 눈빛.** `sprite-basic.png` 는 **흰 도복 + 남색 트림**(까만 원형 머리·은청 발광 눈빛) 정본 그대로며 **임의로 검게 바꾸지 않는다.** 보스가 말한 "기본은 검은색"은 **까만 원형 머리(얼굴) 기준**이다 — 이미지 재생성·색 변경 금지.
3. **실제 칼을 휘두르는 타격 모션** — 가만히 선 채 참격 선만 뜨는 현상 제거. 1타 횡·2타 종·3타 찌르기마다 **예비동작(40~60ms) → 앞으로 돌진 + 몸 기울임 + 스쿼시/스트레치 + 잔상 고스트 2~3장 → 타격 순간 45~55ms 히트스톱 + 반동** (판정·대미지·사거리·arc·kb 는 불변) + 기술·무쌍에는 고화질 VFX 스프라이트(§4·§7).
4. **발밑 이펙트 강화** — 달리기·대시 시 연속 먼지 구름 · 빛가루/스파크 궤적 · 잔상 고스트, 점프 이륙·착지 시 **충격파 링 + 돌먼지 파편**, 달리기 스트라이드 바운스·프레임 전환 강화(진짜 4프레임 걷기/휘두르기 애니메이션은 이시스 `#32`·`#33` 납품 후 `v3-4` 에서 연결)(§5).
5. **4포즈 보스·적군 5종** — `iron`(철갑 대장군)·`dragon`(타락 흑기사)·`soldier`(산적 도적)·`archer`(궁수)·`spear`(창병)에 실제 4포즈(대기·이동·공격·특수) 연결(§6).
6. **타이틀 키아트** — 절차 배경(달·산·폭포·성곽·세로 무늬·캔버스 로고·타이틀 영웅)을 숨기고 `title-keyart.jpg` 를 배경으로. 버튼 5개만 하단 가로 1줄(가로 화면)/하단(세로 폰)로 깔끔하게 — 3인방 얼굴·로고를 가리지 않게(§8).
7. **(참고)** 스테이지 1·2·3 배경은 `v3-2`(`3c5eed9`)에서 3/3 모두 실제 배경 PNG 적용 완료 — 이번 변경 없음.

**한 줄 목표**: v3-2 의 96개 검사(영웅 9·적 7키·VFX 5종·3콤보 횡→종→찌르기·반투명 피격 플래시·적군 모션·스테이지 3배경·상점·레벨·골드)를 하나도 잃지 않고, ① 상점 두 구역 + 고화질 무기 아이콘 ② 기본 `basic` + 무기 자동 복장 ③ 예비→돌진·잔상→히트스톱·반동 모션 ④ 발밑 이펙트 ⑤ 4포즈 적·보스 5종 ⑥ 고화질 VFX 4종 ⑦ 타이틀 키아트 를 60분 안에 구현·검증(FAIL 0)·보고까지 끝낸다.

### 반드시 지킬 여섯 줄

1. **상점 = 두 구역** — 상단 **`내 보유 무기`** `#shopOwned`(보유 무기만, 장착 중 먼저 → 가격 오름차순), 하단 **`무기 상점`** `#shopUnowned`(미구매 무기만, **가격 오름차순**). 두 구역 합쳐 `.sitem` 22개 그대로. 상점·무기 카드는 고화질 아이콘 PNG 12종(`WEAPON_ICON`) → 나머지 10종은 기존 벡터 폴백.
2. **새 저장 복장 = `basic` · 무기 장착 → 자동 변신** — `DEFAULT_OUTFIT='basic'` · 새 저장 `outfit:'basic', outfitAuto:false`. `selectWeapon`/`buyWeapon`(장착) → `outfitAuto=true` · `SAVE.outfit=outfitForWeapon(id)`. `selectOutfit`(수동) → `outfitAuto=false`. 구 세이브의 `cheonma`/`basic` 은 auto 로 이전, 명시적으로 다른 복장을 고른 세이브는 그대로 둔다(§3 표). `sprite-basic.png` 는 흰 도복+남색 트림 정본 — **파일·색 변경 금지**.
3. **타격 모션 = 예비(50ms) → 돌진·기울임·스쿼시/스트레치·고스트 2~3 → 명중 순간 히트스톱 45~55ms + 반동** — 모든 22무기·3타 공통. **판정 시점(`sw.dur*0.35`)·shape·대미지·사거리·arc·kb·dmgMul 불변**. 연타 히트스톱은 v3-2 의 0 → **명중 시 50ms** 로 바뀐다(빗나가면 0). 흔들림은 0 유지, 연타 파티클 4~14 유지.
4. **발밑 이펙트** — 달리기: 먼지 2개/0.085s + 스파크 1~2/0.14s + 잔상 고스트 1/0.22s · 대시: 기존 잔상 5장 + 발밑 먼지·스파크 추가 · 점프 이륙·착지: 충격파 링(`jump:takeoff`·`jump:land`) + 돌먼지 파편 8개 · run 바운스 1.8→2.6 world px · `p.walk` 주기 12→16.
5. **4포즈 스프라이트 5종 + `spritePose` 4포즈 순환** — `soldier`·`archer`·`spear`·`iron`·`dragon` 이 각자 4포즈 시트(`frames{idle,run,attack,musou}` 서로 다른 사분면). 이동=`run` · 예고(`tell`)=`attack` · 공격 발동 직후(`lungeT>0`)/보스 특수 패턴=`musou` · 그 외=`idle`. `shield`·`bamboo` 는 기존 시트 그대로.
6. **타이틀 키아트 + 회귀 0** — `title-keyart.jpg` 로딩 성공 시 절차 배경·캔버스 로고·타이틀 영웅 미표시, 버튼 5개(`#btnStart`·`#btnShopTitle`·`#btnHelp`·`#btnSettings`·`#btnInstall`)만 얼굴·로고를 안 가리게. `tests/verify-v3-3.js` FAIL 0 → 4뷰포트 스크린샷 눈 확인 → `REPORT.md`·`PROPOSALS.md` → 브랜치 커밋(**`main` push 금지**).

---

## 1. 버전 범프 `v3-2` → `v3-3`

- `index.html`: `const APP_VER='v3-3'` · HTML 배지 **4곳** `#verBadge` · `.vb.vbw` · `.vb.vbs` · `#verBadgePlay` → `v3-3`.
- `sw.js`: `const CACHE_NAME = 'sh-stickman-v3-3';` · `PRECACHE` 에 신규 19장을 **한 줄씩** 추가 → 이미지 **34장**:
  ```js
  './assets/sprite-boss-iron.png', './assets/sprite-boss-dragon.png', './assets/sprite-enemy-soldier.png', './assets/sprite-enemy-archer.png', './assets/sprite-enemy-spear.png',
  './assets/vfx-murim-musou.png', './assets/title-keyart.jpg',
  './assets/wpn-huashan.png', './assets/wpn-cheonma.png', './assets/wpn-cheongryongdo.png', './assets/wpn-yeouibong.png', './assets/wpn-nunchaku.png', './assets/wpn-wudang.png',
  './assets/wpn-knightsword.png', './assets/wpn-arondight.png', './assets/wpn-greatsword.png', './assets/wpn-rapier.png', './assets/wpn-ea.png', './assets/wpn-battleaxe.png'
  ```
  기존 15장(배경 3 + 영웅 9 + 적 시트 2 + `vfx-skills-musou.png`)은 그대로. 서비스워커 5대 규칙·항목별 프리캐시·unredirect·network-first 3초·오프라인 카드 **불변**.
- `manifest.webmanifest`: 내용 그대로(수정 금지).
- `README.md`: 버전 `v3-3` · 캐시 `sh-stickman-v3-3` · 검증 `tests/verify-v3-3.js` · **상점 두 구역·정렬** · **기본 복장 basic + 무기 연동 자동 복장(표)** · **타격 모션(예비→돌진→히트스톱→반동·잔상)** · **발밑 이펙트** · **4포즈 적·보스 5종** · **고화질 무기 아이콘 12종·VFX 4종·타이틀 키아트** · 파일 목록(신규 19 + PRECACHE 34) · "새 아트 투입 방법" 절 갱신.
- `tests/verify-v3-2.js` → `git mv tests/verify-v3-2.js tests/verify-v3-3.js` 후 `v3-2`→`v3-3`, `sh-stickman-v3-2`→`sh-stickman-v3-3`, 기본 스크린샷 폴더 `../_qa/shots/sh-stickman-v3-3/`, `VERSION === 'v3-2'` → `'v3-3'` 치환. 원본 `verify-v3-2.js` 는 남기지 않는다.
- **기준 해시**: `tests/baseline-v3-2.json`·`v3-1`·`v3-0` 은 **지우지 말고 그대로 둔다**. v3-3 완성 시점 그림 기준을 **`tests/baseline-v3-3.json`** 으로 새로 측정해 커밋(테스트는 이 파일을 읽는다).

---

## 2. 무기 상점 정리 — `내 보유 무기` 상단 / `무기 상점` 하단(싼 순) · 고화질 무기 아이콘

### 2-1. 두 구역 정렬 정본 (`index.html` — 현재 `3c5eed9` 기준)

지금은 `SHOP_ORDER`(분류 cn→west→special → 가격순) 하나로 22종을 한 줄로 나열한다. v3-3 은 **구역을 둘로 나눈다**.

```js
/* v3-3 §2-1 상점 두 구역 — 상단 '내 보유 무기'(장착 중 먼저 → 가격 오름차순) / 하단 '무기 상점'(미구매 · 가격 오름차순 → 원래 순서) */
function getShopSections(){
  const all=WEAPONS.map((w,i)=>({w,i}));
  const byPrice=(a,b)=>(weaponPrice(a.w.id)-weaponPrice(b.w.id))||(a.i-b.i);
  const owned=all.filter(o=>isOwned(o.w.id)).sort((a,b)=>{const ea=SAVE.weapon===a.w.id?0:1, eb=SAVE.weapon===b.w.id?0:1; return (ea-eb)||byPrice(a,b);}).map(o=>o.w);
  const shop=all.filter(o=>!isOwned(o.w.id)).sort(byPrice).map(o=>o.w);
  return {owned, shop};
}
```
- `getShopCatalog()` 는 남겨 둔다(호환) — 각 항목에 `sec:'owned'|'shop'` 을 추가하고, 순서는 `getShopSections()` 와 같은 순서(owned 먼저 → shop)로 돌려준다. 기존 필드(`id·name·price·owned·lv·maxLv·levelCost·canBuy·canLevel·equipped`)는 그대로.
- **DOM (`#shopList` 안)**:
  ```html
  <div id="shopList">
    <div class="ssec" data-sec="owned"><div class="ssecT">👑 내 보유 무기 <em id="shopOwnN"></em></div><div class="sitems" id="shopOwned"></div></div>
    <div class="ssec" data-sec="shop"><div class="ssecT">🛒 무기 상점 <em id="shopBuyN"></em></div><div class="sitems" id="shopUnowned"></div></div>
  </div>
  ```
  - `UI.renderShop()` 은 `shopBuilt` 때 두 `sitems` 에 `.sitem` 을 만든다(처음부터 22개 전부 만들어 두고, 매 렌더마다 각 항목을 `getShopSections()` 순서대로 **appendChild 로 재배치** — 상태별 `.own/.eq/.sinfo/.sbtns` 갱신은 v3-0 그대로).
  - `#shopOwnN` = `'('+owned.length+')'` · `#shopBuyN` = `'('+shop.length+')'`. 한쪽이 비면 각 `sitems` 안에 `<div class="sempty">…</div>` (보유 0: "아직 가진 무기가 없어요" / 미구매 0: "모든 무기를 가지고 있어요!") — `.sitem` 이 아니다.
  - `openShop(id)` 의 포커스 스크롤(`#shopList .sitem[data-id=…]`)은 그대로 동작해야 한다(두 구역 어디에 있든).
  - CSS: `.ssec{display:flex;flex-direction:column;gap:6px}` · `.ssecT{font-size:15px;font-weight:900;color:#FFE9A8;background:#10142c;border-radius:10px;padding:4px 8px;position:sticky;top:0;z-index:1}` · `.sitems{display:flex;flex-direction:column;gap:6px}` · `.sempty{font-size:13px;font-weight:800;color:#9aa6c8;padding:8px}`.
  - **보유 무기 항목 버튼**: 레벨업(또는 MAX)·장착 그대로. **미구매 항목**: `🪙 가격 구매` 버튼 그대로. 구매 직후 그 무기는 상단 `내 보유 무기` 맨 위(장착 중)로 이동한다(`afterOwnChange → renderShop`).
- 검증 편의: `__game.getShopSections` 노출. `UI.renderShop()` 은 `UI.shopSections` 에 마지막 결과를 저장해도 좋다.

### 2-2. 정렬 검증 예 (새 저장 slin·huashan 보유 · weapon slin)

- owned: `[slin(0·장착 중), huashan(0)]` (둘 다 무료 — 장착 중 먼저, 그 다음 가격순)
- shop: `cheongseong 80`, `sonlimgwon 90`, `emei 100`, `jeomchang 100`, `sonlimgak 110`, `wudang 120`, `sonlimjang 130`, `kunlun 200`, `jongnam 200`, `nunchaku 220`, `kongdong 240`, `cheongryongdo 260`, `cheonma 300`, `yeouibong 320`, `knightsword 450`, `rapier 480`, `arondight 500`, `greatsword 600`, `ea 650`, `battleaxe 700` — **가격 비내림차순**(동가격은 원래 WEAPONS_RAW 순서).
- `grantAllWeapons(3)` 뒤: owned 22(장착 중 먼저 → 가격순), shop 0 + `#shopUnowned .sempty`.

### 2-3. 고화질 무기 아이콘 PNG 12종 (`WEAPON_ICON`) — 상점·카드 아이콘 교체

```js
/* v3-3 §2-3 고화질 무기 아이콘 PNG 12종 — WEAPONS 22종 중 아이콘이 있는 12종. 나머지 10종은 기존 벡터 drawWeaponIcon 폴백 */
const WEAPON_ICON = {
  huashan:'./assets/wpn-huashan.png', cheonma:'./assets/wpn-cheonma.png', cheongryongdo:'./assets/wpn-cheongryongdo.png',
  yeouibong:'./assets/wpn-yeouibong.png', nunchaku:'./assets/wpn-nunchaku.png', wudang:'./assets/wpn-wudang.png',
  knightsword:'./assets/wpn-knightsword.png', arondight:'./assets/wpn-arondight.png', greatsword:'./assets/wpn-greatsword.png',
  rapier:'./assets/wpn-rapier.png', ea:'./assets/wpn-ea.png', battleaxe:'./assets/wpn-battleaxe.png'
};
const WICON = {};   // id → { img, ok, failed }
function loadWeaponIcons(){
  for(const id in WEAPON_ICON){ const E=WICON[id]={img:null,ok:false,failed:false}; try{ const im=new Image(); E.img=im;
    im.onload=()=>{ E.ok=true; try{ UI.buildCards(); UI.renderShop(); }catch(e){} };
    im.onerror=()=>{ E.failed=true; }; im.src=WEAPON_ICON[id]; }catch(e){ E.failed=true; } }
}
/* 상점 항목(112×80)·무기 카드(168×120) 공용 — PNG 아이콘이 로드됐으면 그것을, 아니면 기존 벡터 */
function drawWeaponVisual(g,id,x,y,w,h){
  const E=WICON[id]; if(E&&E.ok&&E.img&&E.img.naturalWidth){ const s=Math.min((w-8)/256,(h-8)/256), dw=256*s, dh=256*s;
    g.imageSmoothingEnabled=true; g.drawImage(E.img, x+(w-dw)/2, y+(h-dh)/2, dw, dh); return true; }
  g.save(); g.translate(x,y); g.scale(w/90,h/64); drawWeaponIcon(g,id,90,64); g.restore(); return false;
}
```
- **호출 지점 교체**:
  1. `UI.renderShop` 의 `.sitem` 캔버스(112×80): 기존 `g.fillStyle=mixDark(w.accent,0.6); g.fillRect(0,0,112,80); g.save(); g.scale(112/90,80/64); drawWeaponIcon(...); g.restore();` → 배경(같은 색) 채운 뒤 `drawWeaponVisual(g,w.id,0,0,112,80)`.
  2. `UI.buildCards` 의 카드 캔버스(168×120): 기존 배경 그라디언트·`arc` 장식은 그대로 두고 `drawWeaponIcon` 부분만 `drawWeaponVisual(g,w.id,0,0,168,120)` 로.
  - `drawWeaponIcon` 함수 자체와 플레이 화면의 무기 드로잉(스틱맨 폴백·데모)은 **그대로 둔다**.
- **로드**: 초기화에서 `loadSprites(); loadBgImage();` 옆에 `loadWeaponIcons();` 호출(1회). 같은 id 는 Image 1장(요청 12회뿐).
- 검증 편의: `__game.WEAPON_ICON`·`__game.WICON`·`__game.drawWeaponVisual` 노출.
- **아이콘 12종 = 문서 위 C 절 표** · 나머지 10종(slin·emei·kunlun·cheongseong·jeomchang·kongdong·jongnam·sonlimgwon·sonlimgak·sonlimjang)은 폴백(false 반환).

---

## 3. 기본 복장 `basic` + 무기 장착 연동 자동 변신

**현상**: `v3-0` 부터 `DEFAULT_OUTFIT='cheonma'` 라 새로 시작해도 천마 흑포가 입혀진다(보스: *"기본 조련의 세팅이 마치 천마처럼 되어 있는데"*). 그리고 무기와 복장이 따로 놀아 "이 칼을 얻으면 이 옷" 같은 성장감이 없다.

### 3-1. 정본 스니펫

```js
/* v3-3 §3-1 기본 복장 = basic (sprite-basic.png = 흰 여밈 도복·남색 바지·두 갈래 허리띠 · 까만 원형 머리 · 은청 발광 눈빛 정본 그대로) */
const DEFAULT_OUTFIT='basic', STARTER_WEAPONS=['slin','huashan'], MAX_WLV=5;
/* v3-3 §3-1 무기 → 자동 복장 매칭. 표에 없으면 basic */
const WEAPON_OUTFIT = {
  slin:'shaolin', sonlimgwon:'shaolin', sonlimgak:'shaolin', sonlimjang:'shaolin',   // 소림 계열
  huashan:'huashan',                                                                  // 매화검 → 화산파
  cheonma:'cheonma',                                                                  // 천마검 → 천마
  yeouibong:'wukong',                                                                 // 여의봉 → 손오공
  knightsword:'arthur', arondight:'lancelot', greatsword:'lionheart', ea:'gilgamesh'  // 서양 4검
};
function outfitForWeapon(id){ const o=WEAPON_OUTFIT[id]; return (o&&OUTFIT_BY_ID[o])?o:'basic'; }
function applyAutoOutfit(){ if(SAVE.outfitAuto){ SAVE.outfit=outfitForWeapon(SAVE.weapon); G.outfit=SAVE.outfit; } return SAVE.outfit; }
function setOutfitAuto(on){ SAVE.outfitAuto=!!on; if(SAVE.outfitAuto) applyAutoOutfit(); writeSave(); UI.syncOutfitCards&&UI.syncOutfitCards(); return SAVE.outfitAuto; }
```
- `saveDefault()` 에 **`outfit:DEFAULT_OUTFIT, outfitAuto:false`** — 새 저장은 `basic` · 자동 꺼짐(= 아직 아무 무기도 새로 장착하지 않은 상태). `v:3` 그대로.

### 3-2. 이벤트 규칙 (정확히)

| 동작 | 구현 | `outfitAuto` | `SAVE.outfit` |
|---|---|---|---|
| 새 저장 | `saveDefault()` | `false` | `basic` |
| **무기 장착** `selectWeapon(id)` (보유 무기 탭) | 성공 시 `SAVE.outfitAuto=true; SAVE.outfit=outfitForWeapon(id); G.outfit=SAVE.outfit;` → `writeSave()` | **true** | `outfitForWeapon(id)` |
| **무기 구매** `buyWeapon(id)` (구매=자동 장착) | 위와 동일 | **true** | `outfitForWeapon(id)` |
| **수동 복장 선택** `selectOutfit(id)` | `SAVE.outfit=id; SAVE.outfitAuto=false;` | **false** | `id` |
| **자동으로 되돌리기** `setOutfitAuto(true)` (복장 패널의 `무기 연동 자동` 버튼) | `applyAutoOutfit()` | **true** | `outfitForWeapon(SAVE.weapon)` |

- `selectWeapon` 은 `writeSave()` 전에 자동 복장을 적용하고, 화면(복장 패널이 열려 있으면 `UI.syncOutfitCards()`), `demoWeapon`, `afterOwnChange` 까지 기존 흐름 그대로 갱신한다. 플레이 중 장착(일시정지 상점)도 `G.outfit` 이 바뀌어야 한다(`selectWeapon` 이 `G.outfit` 도 세트).
- **자동 매칭표 (22종 전수)** — 나머지 11종은 `basic`: `wudang`·`emei`·`kunlun`·`cheongseong`·`jeomchang`·`kongdong`·`jongnam`·`cheongryongdo`·`rapier`·`nunchaku`·`battleaxe`.
- 예: 새 저장(`basic`, slin) → `huashan` 장착 → **`huashan`** 복장 → `slin` 장착 → **`shaolin`** → `knightsword` 구매 → **`arthur`** → `yeouibong` 장착 → **`wukong`** → `wudang` 장착 → **`basic`** → 복장 패널에서 `cheonma` 수동 → **`cheonma`**(auto false) → 새로고침 후에도 `cheonma` 유지 → 자동 버튼 → `outfitForWeapon(현재 무기)`.

### 3-3. 구 저장 데이터 이전 규칙 (`loadSave`)

| 저장 데이터 | `outfitAuto` | 결과 `d.outfit` |
|---|---|---|
| 새 저장 (저장 없음·깨진 JSON) | `false` | `basic` |
| v3 세이브 · `outfit === 'cheonma'` (v3-0~v3-2 의 옛 기본값) | `true` | `outfitForWeapon(d.weapon)` |
| v3 세이브 · `outfit === 'basic'` | `true` | `outfitForWeapon(d.weapon)` |
| v3 세이브 · 그 외 (`huashan`·`shaolin`·`wukong`·`arthur`·`lancelot`·`lionheart`·`gilgamesh`) — 명시적 수동 선택 | `false` | 저장된 그대로 |
| v2 이하 · `outfit` 없음 또는 `'basic'` | `true` | `outfitForWeapon(d.weapon)` |
| v2 이하 · `outfit` 그 외 유효값 | `false` | 그대로 |

- 구현: `d.outfitAuto` 를 먼저 정하고(저장에 `typeof o.outfitAuto==='boolean'` 이 있으면 그 값) `d.weapon` 확정 뒤 `if(d.outfitAuto) d.outfit=outfitForWeapon(d.weapon);`. 기존 `if(!v3&&(o.outfit==null||o.outfit==='basic')) d.outfit=DEFAULT_OUTFIT;` · v2 의 `if(typeof o.outfit==='string'&&OUTFIT_BY_ID[o.outfit]) d.outfit=o.outfit;` 분기는 위 표에 맞게 정리한다. `d.outfit` 이 유효하지 않으면 `DEFAULT_OUTFIT`.
- 초기화의 `G.outfit=SAVE.outfit;` 그대로(이미 반영된 값).

### 3-4. 복장 패널 (`#outfitPanel` · `UI.buildOutfits` · `selectOutfit`)

- 카드 순서를 **`basic` 먼저** → 나머지(`huashan`·`shaolin`·`cheonma`·`wukong`·`arthur`·`lancelot`·`lionheart`·`gilgamesh`) 순으로(기존 `['cheonma','wukong','arthur']` 강조 순서 삭제). 9장 그대로.
- `#oGrid` 맨 앞에 **자동 토글 카드** 1개: `<button class="ocard auto" id="oAuto" data-outfit="__auto">` — 내용 `🔁 무기 연동 자동` + 상태 줄(`켜짐 — 현재: <복장 이름>` / `꺼짐 — 수동 선택`), `outfitAuto` 가 켜져 있으면 `.sel`(기존 선택 강조) 표시. 클릭 → `setOutfitAuto(true)`(자동 켜고 현재 무기 복장으로). `.ocard` 클래스는 유지하되 `#oGrid .ocard` 카운트 테스트는 `[data-outfit]` 로 구분하도록 §9 에 적는다.
- `selectOutfit(id)`(수동 카드 클릭): `outfitAuto=false` + 위 3-2. 클릭하면 선택 강조(`.sel`)가 그 복장 카드로 이동하고 자동 카드 강조는 꺼진다. `UI.syncOutfitCards()` = `#oGrid .ocard` 의 `.sel` 을 `SAVE.outfitAuto ? #oAuto : [data-outfit=SAVE.outfit]` 로 동기화.
- **안내 문구**: 복장 패널 하단에 작은 회색 안내 `무기를 바꾸면 그 무기에 맞는 복장으로 자동으로 갈아입어요. 직접 고르면 그 복장으로 유지돼요.` (한 줄).
- **`sprite-basic.png` 는 손대지 않는다** — 흰 여밈 도복 + 남색 바지 정본 그대로. 보스 기준: **모든 캐릭터 얼굴 = 까만 원형 머리 + 캐릭터별 다른 색 발광 눈빛**.

---

## 4. 실제 칼을 휘두르는 타격 모션 — 예비동작 → 돌진·기울임·잔상 → 히트스톱·반동

**현상**: v3-2 에서 `drawHeroSprite` 의 `attack` 분기는 `atkStep` 별 `rot/sx/sy/fwd` 를 **공격 진행 내내 한 방향으로만** 움직이고(`t` 0→1), 공격 시작 직후 이미 앞으로 기울어 있다. 또 타격 순간의 "멈칫+반동" 이 없다.

**정본 동작** (모든 22무기 공통 · 1타 횡 / 2타 종 / 3타 찌르기):

```js
/* v3-3 §4-1 연타 타격 모션 정본 — 예비(windup) → 돌진·기울임·스트레치(strike) → 명중 순간 히트스톱·반동(recoil) → 복귀(recover).
   판정 시점 hitT = str.dur*0.35 · shape · 대미지 · 사거리 · arc · kb · dmgMul 은 v3-2 그대로(불변). */
const ATK_MOTION = {
  windup: 0.050,        // 40~60ms 예비동작(뒤로 젖힘·웅크림)
  hitstop: 50,          // 45~55ms — 명중 순간 짧은 히트스톱
  recoil: 0.080,        // 타격 후 반동(뒤로 젖혔다 복귀) 시간
  ghostN: 3,            // 잔상 고스트 2~3장(한 번의 스윙당)
  ghostLife: 0.14,      // 잔상 수명(초)
  step: {
    0: { windRot:-0.20, windFwd:-7, windSx:1.04, windSy:0.93, hitRot: 0.26, hitFwd:10, hitSx:1.10, hitSy:0.94, recRot:-0.10, recFwd:-5 }, // 1타 횡
    1: { windRot:-0.24, windFwd:-8, windSx:1.03, windSy:0.90, hitRot: 0.30, hitFwd:8,  hitSx:1.12, hitSy:0.92, recRot:-0.12, recFwd:-5 }, // 2타 종
    2: { windRot:-0.16, windFwd:-9, windSx:1.02, windSy:0.95, hitRot: 0.22, hitFwd:16, hitSx:1.16, hitSy:0.92, recRot:-0.06, recFwd:-6 }  // 3타 찌르기
  }
};
/* 순수 함수: 스윙 경과 t(초)·dur·hit(명중 여부) → { phase, fwd, rot, sx, sy }. drawHeroSprite 와 테스트가 같이 쓴다. */
function atkBodyPose(step, t, dur, hit){
  const M=ATK_MOTION, P=M.step[step]||M.step[0], hitT=dur*0.35, wu=M.windup, rec=M.recoil;
  if(t<wu){ const k=t/wu; return {phase:'windup', fwd:P.windFwd*k, rot:P.windRot*k, sx:lerp(1,P.windSx,k), sy:lerp(1,P.windSy,k)}; }
  if(t<hitT){ const e=ease(clamp((t-wu)/(hitT-wu),0,1)); return {phase:'strike', fwd:lerp(P.windFwd,P.hitFwd,e), rot:lerp(P.windRot,P.hitRot,e), sx:lerp(P.windSx,P.hitSx,e), sy:lerp(P.windSy,P.hitSy,e)}; }
  if(hit && t<hitT+rec){ const e=ease(clamp((t-hitT)/rec,0,1)); return {phase:'recoil', fwd:lerp(P.hitFwd,P.recFwd,e), rot:lerp(P.hitRot,P.recRot,e), sx:lerp(P.hitSx,0.99,e), sy:lerp(P.hitSy,1.01,e)}; }
  const t0=hitT+(hit?rec:0), e=ease(clamp((t-t0)/Math.max(0.001,dur-t0),0,1));
  return {phase:'recover', fwd:lerp(hit?P.recFwd:P.hitFwd,0,e), rot:lerp(hit?P.recRot:P.hitRot,0,e), sx:lerp(0.99,1,e), sy:lerp(1.01,1,e)};
}
```

| 구간 | 시각 | 몸동작 (`atkBodyPose`) | 무기 각 (`playerWeaponAng` atk) | 이펙트·기타 |
|---|---|---|---|---|
| **예비 `windup`** | `0 ~ 50ms` | 뒤로 젖힘 `fwd<0`·`rot<0` · 웅크림 `sy<1`(0.90~0.95) | **`a[0]` 에서 멈춤**(무기를 뒤로 당긴다 — `k=0`) | 히트스톱·고스트 없음 |
| **돌진 `strike`** | `50ms ~ hitT(sw.dur×0.35)` | `fwd` → `+8~16`(3타 +16) · `rot` → `+0.22~0.30` · `sx` → 1.10~1.16(스트레치) · `sy` → 0.92~0.94 | `a[0]→a[1]` 로 **한 번에 휙** (`k=ease((t−windup)/(hitT−windup))`, `t≥hitT` 면 `a[1]`) | 잔상 고스트 **3장** (진행률 25%·50%·75% 마다 1장) · `p.hop`(2타)·3타 전진 `lunge`·`comboMotionFx` 는 v3-2 그대로 |
| **타격 순간** | `t = hitT` (명중 `n>0` 일 때만) | — | — | **`addHitstop(W, ATK_MOTION.hitstop)` = 50ms** · `sw.recoil=true` · (연타 흔들림 0 유지) |
| **반동 `recoil`** | `hitT ~ hitT+80ms` | `fwd` → `−5~−6` · `rot` → `−0.06~−0.12`(뒤로 젖힘) · `sx→0.99·sy→1.01` | `a[1]` 고정 | — |
| **복귀 `recover`** | 나머지 `~ sw.dur` | 0 으로 ease 복귀 | `a[1]` 고정 | — |

### 4-2. 구현 지침

1. **`doSwingHit(W)` 가 명중 수 `n` 을 return** 하게 바꾸고, `updatePlayer` `case 'atk'` 의 `if(!sw.hit&&sw.t>=sw.dur*0.35){ sw.hit=true; const n=doSwingHit(W); if(n>0){ addHitstop(W, ATK_MOTION.hitstop); sw.recoil=true; } }`.
   - `startSwing` 의 `p.sw={i:idx,t:0,dur:h.dur,hit:false,ang:p.dir,h,set:W.ser++,ghosts:0,recoil:false}` (`ghosts:0` 추가).
2. **잔상 고스트**: `updatePlayer` atk 분기에서 `const wu=ATK_MOTION.windup, hitT=sw.dur*0.35; if(sw.t>=wu && sw.t<hitT){ const gp=(sw.t-wu)/Math.max(0.001,hitT-wu); while(sw.ghosts<ATK_MOTION.ghostN && gp>=(sw.ghosts+1)/(ATK_MOTION.ghostN+1)){ spawnAtkGhost(W,p,sw); sw.ghosts++; } }`
   - `spawnAtkGhost(W,p,sw)` — `W.bctx`·`W.fxCtx` 를 잠시 비워 예산 밖에서 `fx(W,'ghost',{x:p.x,y:p.y,face:p.fx,w:w.id,step:sw.i,atkT:sw.t/sw.dur,outfit:curOutfit().id,life:ATK_MOTION.ghostLife,alpha:0.34,c:w.accent,tag:'atk:ghost'})` (vfxSlotFx 와 같은 예산 우회 패턴 — `logFx(w.id,'ghost',w.accent,'atk:ghost')` 가 `fx()` 안에서 자동 기록된다).
   - `drawFx` 에 **`case 'ghost'`**: 영웅 스프라이트의 `attack` 프레임을 **무기 accent 색 단색 실루엣**으로(오프스크린 캐시 키 = `outfit+step`, `source-atop`+accent 채움 — `whiteTint` 와 같은 요령) `globalAlpha = f.alpha * (1−f.t/f.life)` · `globalCompositeOperation='lighter'` · 살짝 뒤로 밀며(`x − Math.cos(ang)*8*(1−a)`) 그린다. 잔상은 그림자 없음. 스프라이트 미로드 폴백은 `drawFigure(…,{white:true,alpha:…})` 로.
3. **`drawPlayer` → `drawFigure`**: `atk: (p.state==='atk'&&p.sw)?atkBodyPose(p.sw.i,p.sw.t,p.sw.dur,!!p.sw.recoil):null` 를 넘기고, `drawHeroSprite` 의 `pose==='attack'` 분기는 v3-2 의 `atkStep` 계산을 **`o.atk || atkBodyPose(...)`** 의 `rot/sx/sy/fwd` 로 대체한다. 적용 순서는 v3-2 와 같다: `const pv=(rot>=0?1:-1)*22; ctx.translate(fwd+pv,0); ctx.rotate(rot); ctx.translate(-pv,0); ctx.scale(sx,sy);` (발밑 기준, 그림자·판정 영향 0). 스틱맨 폴백·적은 이 변형을 쓰지 않는다. `atkStep`·`atkT` 인자는 그대로 넘겨도 된다(호환).
4. **`playerWeaponAng` atk 분기**: `{const sw=p.sw,h=sw.h,a=swingAngles(h,sw.ang,sw.i), wu=ATK_MOTION.windup, hitT=sw.dur*0.35, k=sw.t<wu?0:ease(clamp((sw.t-wu)/Math.max(0.001,hitT-wu),0,1)); return a[0]+(a[1]-a[0])*k;}`.
5. **유지**: `swingAngles`(횡/종/찌르기 3단계)·`COMBO_MOTION`(hop 12·lunge 56)·`comboMotionFx` 태그(`combo1:horiz`·`combo2:vert`·`combo3:thrust`·`combo3:core`)·3타 전진 `LG=Math.max(48,h.lunge||COMBO_MOTION.lunge)`·2타 `p.hop`·`h.back`·`comboFx` 무기별 이펙트 전부 그대로.
6. **히트스톱 대상**: v3-2 는 연타에 `hs:0` 을 넘겼다. v3-3 은 **명중한 연타에만** `addHitstop(W, 50)` — `strike()` 인자 `hs:0` 은 남겨도 되지만 그 직후 `addHitstop` 이 걸린다. **빗나간 스윙·허공 스윙은 0ms.** 연타 `shake` 0 유지(카메라 흔들림 없음). 기술·무쌍·대시 히트스톱은 v3-0 그대로.
7. 검증 편의: `__game.ATK_MOTION`·`__game.atkBodyPose` 노출.

### 4-3. 검증 기대값 (CB2 신규 · CB1 갱신)

- `ATK_MOTION.windup ∈ [0.04,0.06]` · `hitstop ∈ [45,55]` · `ghostN ∈ [2,3]`.
- 1타·2타·3타 각각: `atkBodyPose(step, 0.025, dur, false)` → `phase==='windup' && fwd<0 && rot<0 && sy<1` / `atkBodyPose(step, hitT−0.005, dur, false)` → `phase==='strike' && fwd>0 && rot>0 && sx>=1.08` / 명중 후 `phase==='recoil'` → `fwd<0 && rot<0` / 끝(`t=dur`) → `|fwd|<0.5 && |rot|<0.01`.
- 실제 `G` 에서: 더미 앞 `tapAttack` → `step(0.02)` 무렵 `p.sw.t<0.05` · 고스트는 진행률 25%/50%/75% 에서 `fxLog` `type==='ghost'`·`tag` 가 `atk:ghost` 로 **스윙당 3개**(2~3) · 명중 순간 `W.hitstop` 이 45~55 에 들어왔다가 `step(0.07)` 뒤 0 · 허공 스윙은 `W.hitstop===0` · `sw.recoil===true`.
- **캔버스 해시**: 같은 무기·복장으로 (a) 대기 (b) 예비 중간(t≈25ms) (c) 돌진 중간(t≈hitT−10ms) (d) 명중 직후 — 4개 중 예비·돌진이 서로 다르고 대기와도 다르다. 22무기 전수: 3콤보 적중(hits 증가)·예외 0·`actLog` slot 1·2·3·`swingAngles` v3-2 정본 유지.
- **FX1 갱신**: 연타 항목 `hs 0` → **명중 시 45~55**(허공 0) · `shake 0` 유지 · 연타 파티클 4~14 유지 · `ghost` 는 파티클 수에 안 셈. 기술·무쌍 수치·순서 불변.

---

## 5. 발밑 이펙트 강화 — 달리기·대시 먼지/스파크/잔상 · 점프 충격파 (02:29 보스 지시)

**보스**: *"캐릭터가 정지 이미지로 미끄러지듯 움직이면 안 돼. 팔다리 움직이는 프레임 애니메이션으로 바꾸고, 발밑 이펙트도 화려하게 넣어 줘."* → 이번 `v3-3` 은 **코드로 가능한 만큼**: 달리기·대시 발밑 파티클 + 점프 충격파 + 스트라이드 바운스 강화. **진짜 4프레임 걷기·휘두르기 프레임 애니메이션은 이시스 `#32`(흑마 도인 4포즈)·`#33`(기본 캐릭터 휘두르기 4프레임)이 도착한 뒤 `v3-4` 에서 연결한다**(이번에 없는 파일을 참조하지 말 것).

```js
/* v3-3 §5 발밑 이펙트 정본 — world px · 초. 모두 기존 파티클 타입(dust·star·ember)과 fx(ring·ghost)만 쓴다 */
const MOVE_FX = {
  runDustEvery: 0.085,  // 달리는 동안 0.085초마다 발밑 먼지 2개  (tag 'run:dust')
  runSparkEvery: 0.14,  // 0.14초마다 빛가루/스파크 1~2개       (tag 'run:spark', 무기 accent 색)
  runGhostEvery: 0.22,  // 0.22초마다 달리기 잔상 고스트 1장     (tag 'run:ghost', α 0.18)
  dashDustEvery: 0.03,  // 대시 중 0.03초마다 먼지 2개 + 스파크 1개 (tag 'dash:dust' · 'dash:spark')
  landDust: 8,          // 착지 돌먼지 파편 개수 (기존 jumpDust land 3 → 8)
  takeoffDust: 5,       // 이륙 먼지 (기존 2 → 5)
  runBob: 2.6,          // run 스프라이트 바운스 world px (기존 1.8 → 2.6)
  runTilt: 0.05,        // run 스프라이트 좌우 기울임 rad (±0.05, sin(walk))
  walkRate: 16          // p.walk 증가율(기존 12 → 16 — 스트라이드 1.33배 빠르게)
};
```
- **달리기(`p.state==='idle' && p.moving`)**: `p.dustT`·`p.sparkT`·`p.ghostT` 타이머(각각 `runDustEvery`·`runSparkEvery`·`runGhostEvery` 로 리셋, 0 이하일 때만 발동). 진행 방향 반대쪽 발밑 `p.x − Math.sign(mx)*10`, `p.y` 에서:
  - `burst(W,'dust',x,p.y,2,'#e8e4da',55,{size:7,life:0.45,tag:'run:dust'})`
  - `burst(W,'star',x,p.y-1,1~2,w.accent,80,{size:3,life:0.3,tag:'run:spark'})` (무기 `accent` 색 빛가루)
  - `spawnGhost(W,'run',...)` — `fx(W,'ghost',{…,pose:'run',alpha:0.18,tag:'run:ghost',life:0.16})` (스프라이트 `run` 프레임 실루엣 — §4 고스트 드로잉 재사용, step 대신 `pose:'run'`).
- **대시(`p.state==='dash'`)**: 기존 `dashAfter`(0.04초마다 잔상 5장 `fx afterimage`)는 그대로 + `dashDustEvery` 마다 `burst(W,'dust',p.x,p.y,2,'#dff',60,{tag:'dash:dust'})` + `burst(W,'star',p.x,p.y-2,1,w.accent,90,{tag:'dash:spark'})`.
- **점프 이륙** (`p.bufJump>0` 로 막 뛴 순간 — `p.z=0.01; p.vz=JUMP.v0; jumpDust(W,false)` 옆):
  - `fx(W,'ring',{x:p.x,y:p.y,r:6,r2:34,wd:5,life:0.22,c:'#FFFFFF',c2:w.accent,w:w.id,tag:'jump:takeoff'})` — **발밑 충격파 링**
  - `jumpDust(W,false)` → `takeoffDust` 5개 먼지(기존 태그 `jump-up` 유지).
- **점프 착지** (`p.z<=0 → p.z=0; p.vz=0; jumpDust(W,true)`):
  - `fx(W,'ring',{x:p.x,y:p.y,r:8,r2:52,wd:6,life:0.26,c:'#FFFFFF',c2:w.accent,w:w.id,tag:'jump:land'})` — **착지 충격파 링**
  - `jumpDust(W,true)` → `landDust` 8개 + `burst(W,'dust',p.x,p.y,3,'#b9b4a6',110,{size:5,life:0.4,tag:'jump:debris'})`(돌먼지 파편).
  - **`jumpDust` 는 예산 밖**(기존처럼 `W.bctx=null; W.fxCtx=null` 로 감싼다) — `fx(ring)` 도 같은 예산 우회로.
- **스트라이드 바운스·프레임 전환 강화**: `drawHeroSprite` run 분기 `bob=-Math.abs(Math.sin(o.walk||0))*MOVE_FX.runBob` + 약한 기울임 `rot=Math.sin(o.walk||0)*MOVE_FX.runTilt`(발밑 기준, `ctx.rotate` — 그림자 영향 0). `updatePlayer` 의 `p.walk+=dt*12*mag` → **`dt*MOVE_FX.walkRate*mag`**. `p.moving` 은 idle 인 동안만 켜지고(기존) — 달리는 중 `spritePose` 는 항상 `'run'`(그림자·판정 불변).
- `makePlayer()` 에 `dustT:0, sparkT:0, ghostT:0, dashDustT:0` 추가.
- 검증 편의: `__game.MOVE_FX` 노출.
- **검증 (MOVE1)**:
  - 달리기 `setDir(1,0)` 1.0초: `fxLog` 에 `run:dust` ≥ 8(2개/0.085s≈23개)·`run:spark` ≥ 4·`run:ghost` ≥ 3 · 캔버스에서 발밑(지면선 ±14px) 픽셀 변화/파티클 존재 · `p.walk` 증가율이 v3-2(12/s) 보다 크다(`≈16×mag/s`).
  - 대시: `dash:dust`·`dash:spark` ≥ 1 이상 · 기존 `afterimage` 잔상 ≥3 유지.
  - 점프: `pressJump` → `jump:takeoff` ring 1개 + `jump-up` 먼지 ≥ `takeoffDust` · 착지(`step` ~0.6초) → `jump:land` ring 1개 + `jump-land` 파티클 ≥ 8 + `jump:debris` ≥ 1 · 착지 충격파가 지면(`p.y`) 기준.
  - run 바운스 실측: `run` 중 스프라이트 최상단 행이 walk 위상에 따라 **≥2px(월드) 오르내림**(v3-2 1.8→2.6).
  - 파티클 상한: `bench(600)` `updateMs ≤ 5` 유지 · `W.parts` 상한(PART_MAX) 안에서 돌아가고 달리기 중 파티클 수가 크게 늘어 렌더가 끊기지 않아야 한다(런 루프 파티클 수 상한 권장 ≤ 40).

---

## 6. 4포즈 보스·적군 5종 투입 (`SPRITE_ENEMIES` 7키 — 5키가 4포즈)

### 6-1. `SPRITE_ENEMIES` 정본 스니펫 (v3-2 `soldier`·`spear`·`archer`·`iron`·`dragon` 5줄 교체 + `shield`·`bamboo` 2줄은 그대로)

```js
const SPRITE_ENEMIES = {
  soldier:{ src:'./assets/sprite-enemy-soldier.png', idleH:209, frames:{          // 산적 도적 (졸병) — 4포즈
    idle:{sx:0,sy:0,bottomY:408,cx:248}, run:{sx:512,sy:0,bottomY:408,cx:290},
    attack:{sx:0,sy:512,bottomY:396,cx:250}, musou:{sx:512,sy:512,bottomY:402,cx:245} } },
  spear:{ src:'./assets/sprite-enemy-spear.png', idleH:251, frames:{              // 창병 — 4포즈
    idle:{sx:0,sy:0,bottomY:401,cx:235}, run:{sx:512,sy:0,bottomY:401,cx:270},
    attack:{sx:0,sy:512,bottomY:386,cx:235}, musou:{sx:512,sy:512,bottomY:395,cx:255} } },
  shield:{ src:'./assets/sprite-enemies-1.png', idleH:409, frames:{ …v3-2 그대로… } },   // 갑옷 보병 (방패병) — 단일 포즈 유지
  iron:{ src:'./assets/sprite-boss-iron.png', idleH:433, frames:{                 // 철갑 대장군 (스테이지 2 보스) — 4포즈
    idle:{sx:0,sy:0,bottomY:474,cx:228}, run:{sx:512,sy:0,bottomY:440,cx:300},
    attack:{sx:0,sy:512,bottomY:434,cx:250}, musou:{sx:512,sy:512,bottomY:431,cx:240} } },
  archer:{ src:'./assets/sprite-enemy-archer.png', idleH:252, frames:{            // 궁수 (활병) — 4포즈
    idle:{sx:0,sy:0,bottomY:432,cx:250}, run:{sx:512,sy:0,bottomY:409,cx:285},
    attack:{sx:0,sy:512,bottomY:409,cx:240}, musou:{sx:512,sy:512,bottomY:411,cx:205} } },
  bamboo:{ src:'./assets/sprite-enemies-2.png', idleH:430, frames:{ …v3-2 그대로… } },   // 스테이지 1 보스 흑마 도인 — 단일 포즈 유지 (4포즈는 v3-4)
  dragon:{ src:'./assets/sprite-boss-dragon.png', idleH:425, frames:{             // 타락 흑기사 (스테이지 3 보스) — 4포즈
    idle:{sx:0,sy:0,bottomY:483,cx:235}, run:{sx:512,sy:0,bottomY:433,cx:340},
    attack:{sx:0,sy:512,bottomY:440,cx:230}, musou:{sx:512,sy:512,bottomY:452,cx:260} } }
};
```
- `drawEnemySprite` 의 `k = SPRITE_H/(S.idleH||sh)` · `F.cx`·`F.bottomY` 프레임별 사용 그대로 → **코드 수정 없이 표만 바꾸면 4포즈가 돈다**. `whiteTint` 캐시 키(`img.src|sx|sy`)도 프레임별로 자동 분리.
- `cx`·`bottomY` 는 §준비된 자산 B 절 표 = 위 스니펫 값 그대로(화면 검수에서 몸이 그림자 위에 어색하면 ±10px 조정 허용, 조정 시 `REPORT.md` 기록).

### 6-2. `spritePose` 4포즈 순환 (모든 적·보스 공통)

v3-2 `drawEnt` 는 `spritePose: (e.ai==='tell'&&e.tele)?'attack':(moving?'run':'idle')` 만 넘긴다. v3-3 은 **4포즈를 다 쓴다**:

```js
/* v3-3 §6-2 적·보스 4포즈 선택 — 이동 run · 예고 attack · 공격 발동 직후/보스 특수 musou · 그 외 idle */
function enemySpritePose(e, moving){
  if(e.ai==='tell'&&e.tele) return 'attack';
  if(e.lungeT>0) return 'musou';                       // 공격 발동 직후 0.16초 — 특수 일격 포즈
  if(e.isBoss && e.musouT>0) return 'musou';           // 보스 특수 패턴(slam·spin·spears·summon·clones·guard·meteor·breath·charge 발동 직후)
  return moving?'run':'idle';
}
```
- `drawEnt` → `drawFigure(…, spritePose: enemySpritePose(e, moving), …)`.
- `newEnt`: `musouT:0` 추가 · `updateEnts` 의 `if(e.lungeT>0)…` 옆에 `if(e.musouT>0) e.musouT=Math.max(0,e.musouT-dt);` · `bossExec(W,e,k)` 첫머리(`e.lungeT=…` 옆)에 **`e.musouT=0.45;`** (모든 보스 패턴 발동 순간 특수 포즈로 0.45초).
- 4포즈 모습: **idle** 서 있는 자세 · **run** 앞으로 기울어 달리는 자세(속도선 포함) · **attack** 무기를 치켜든/내려치는 예고 자세 · **musou** 일격·폭발 포즈.
- `enemyMotion(e)`(v3-2 `ENEMY_MOTION` bob·tilt·windup·lunge)·`HIT_FLASH` 반투명 플래시·`lungeT` 는 **그대로**. `drawEnemySprite` 의 `if(o.white||o.color||o.clone) return false;` 가드 유지.
- 데이터 불변: `ENEMY`·`STAGES`(보스 id·이름·hp·band·패턴)·`GOLD_BOSS` 그대로. 스테이지 카드의 보스 그림(`UI.buildStages`)도 자동으로 4포즈 idle 프레임을 쓴다.
- 검증 (EN3): `soldier`·`spear`·`archer`·`iron`·`dragon` 의 `frames` 4키가 **서로 다른 (sx,sy)**: idle (0,0) · run (512,0) · attack (0,512) · musou (512,512) · 각 src 가 문서 C/A 표와 일치 · `drawEnemySprite` 로 4포즈 각각 그려 픽셀 해시 서로 다름 · `enemySpritePose` 단위 검사(tell→attack·lungeT>0→musou·moving→run·그외 idle·보스 musouT>0→musou) · 실제 `G` 에서 적 이동 중 `run` 사분면이 캔버스에 그려짐(±) · 예고 `attack` · 발동 직후 `musou` · 보스 `slam`/`charge` 발동 뒤 `musouT>0`·`musou` 포즈 · `shield`·`bamboo` 는 단일 포즈 그대로 · `spriteSlots().enemies` 7키 유지.

---

## 7. 고화질 VFX 4종 연동 — `assets/vfx-murim-musou.png`

`SPRITE_VFX` 에 4키를 추가하고, 게임의 22무기 중 **테마가 맞는 4무기**의 기술3·무쌍 시작에 그 고화질 VFX 를 띄운다(나머지 무기는 v3-1 그대로 `skill3`·`musou`).

```js
/* v3-3 §7 고화질 VFX 4키 — 1024×1024 2×2 시트의 각 512×512 칸 */
const SPRITE_VFX = {
  skill1:{ …v3-2 그대로… }, skill2:{ … }, skill3:{ … }, musou:{ … }, 'musou-finish':{ … },
  'vfx-dragon':{ src:'./assets/vfx-murim-musou.png', blend:'lighter', anchor:[0.5,0.52], scale:1.55, life:0.55,
                 frames:[{sx:0, sy:0, sw:512, sh:512}] },       // 황금 용 — 돈독한 금빛 폭발
  'vfx-tiger':{  src:'./assets/vfx-murim-musou.png', blend:'lighter', anchor:[0.5,0.52], scale:1.55, life:0.55,
                 frames:[{sx:512, sy:0, sw:512, sh:512}] },     // 불꽃 호랑이
  'vfx-tang':{   src:'./assets/vfx-murim-musou.png', blend:'lighter', anchor:[0.5,0.52], scale:1.55, life:0.55,
                 frames:[{sx:0, sy:512, sw:512, sh:512}] },     // 진한 에메랄드 만천화우 폭풍
  'vfx-taiji':{  src:'./assets/vfx-murim-musou.png', blend:'source-over', anchor:[0.5,0.52], scale:1.55, life:0.55,
                 frames:[{sx:512, sy:512, sw:512, sh:512}] }    // 흑백 태극 음양진 — 검은 먹 + 흰 획이라 source-over
};
/* v3-3 §7 무기 → 고화질 VFX 테마 (없으면 일반 skill3·musou 슬롯) */
const VFX_THEME = { slin:'vfx-dragon', greatsword:'vfx-tiger', huashan:'vfx-tang', wudang:'vfx-taiji' };
```
| 무기 (`id`) | 테마 | 근거 |
|---|---|---|
| `slin` 달마검법 | `vfx-dragon` 황금 용 | 소림 검의 금빛 달마 |
| `greatsword` 라이온하트 | `vfx-tiger` 불꽃 호랑이 | 불꽃 오라 |
| `huashan` 매화검법 | `vfx-tang` 만천화우 폭풍 | 꽃잎·암영 폭풍 |
| `wudang` 태극검법 | `vfx-taiji` 흑백 태극진 | 태극음양 |

- **적용 지점** (v3-2 호출 위치 그대로, 키만 바꿈):
  - 기술3 (`startSkill` 의 `vfxSlotFx(W,'skill'+(i+1),…)`, 현재 `index.html` `skillGradeFx(W,w,sk,i); vfxSlotFx(W,'skill'+(i+1),p.x+Math.cos(p.dir)*50,p.y-30,p.dir);`) → `const vk=(i===2&&VFX_THEME[w.id])?VFX_THEME[w.id]:'skill'+(i+1); vfxSlotFx(W,vk,…)`.
  - 무쌍 시작 (`startMusou` 의 `vfxSlotFx(W,'musou',p.x,p.y-40,0,{w:w.id})`) → `vfxSlotFx(W, VFX_THEME[w.id]||'musou', p.x, p.y-40, 0, {w:w.id})`.
  - `musou-finish`·`combo` 는 그대로(v3-2).
- `drawVfxSprite` 의 `w=F.sw*s*0.25` → 512×512·scale 1.55 → 약 198px 크기. `blend`·`anchor`·`life` 는 위 값 그대로. **새 키들은 `scale`·`life` 필드를 슬롯에 직접 보관**하므로 `drawVfxSprite` 코드는 수정 불필요.
- **v3-4 예고**: `batch2`·`weapons3` 아이콘 12종·새 문파(개방·하북팽가·사천당가 등)는 이번에 안 들어간다 — 4개 테마 키는 그때 그대로 재사용한다.
- 검증 (VFX2): `SPRITE_VFX` 키 9개(`skill1·skill2·skill3·musou·musou-finish·vfx-dragon·vfx-tiger·vfx-tang·vfx-taiji`) · 4키 src=`./assets/vfx-murim-musou.png`·frames 각 사분면(0,0)(512,0)(0,512)(512,512)·sw=sh=512 · `blend` tiger/dragon/tang=`lighter`, taiji=`source-over` · `spriteSlots().vfx.length===9` · `slin` 기술3 → `fxLog` 에 `vsprite:vfx-dragon`, `musou` → `vsprite:vfx-dragon` · `wudang` → `vsprite:vfx-taiji` · `huashan` → `vsprite:vfx-tang` · `greatsword` → `vsprite:vfx-tiger` · 그 외 무기 예: `cheonma` 는 그대로 `vsprite:skill3`·`vsprite:musou` · `drawVfxSprite(ctx,W,'vfx-taiji',…)` 가 픽셀을 바꾼다(회색 바탕 차이 >0) · v3-1 `VFX1` 5종 검사는 그대로 PASS(키 5종 존재·blend 조건 유지).

---

## 8. 타이틀 키아트 — `assets/title-keyart.jpg` 로 타이틀 화면 교체

**보스 지시**: 하단 가짜 UI/텍스트를 제거한 정본 키아트(골든 붓글씨 「졸라맨 무쌍 무림」 + 붉은 달 + 까만 원형 머리·발광 눈빛 3인방)를 타이틀 배경으로. 기존 코드로 그리던 캔버스 로고/달/세로 무늬 배경은 숨기고(우측 버튼 뒤 세로 줄무늬도 이걸로 완전 해소), 실제 버튼 5개만 **하단 가로 1줄 또는 우하단**에 깔끔하게 — **3인방 얼굴·로고를 가리지 않게**.

### 8-1. 정본 배치

- HTML `#scTitle` 첫 자식으로 `<img id="titleKeyart" src="./assets/title-keyart.jpg" alt="" aria-hidden="true" draggable="false">` 추가. (기존 `#tcv`·`.tleft/.logo`·`.tbtns`·`.vb#verBadge` 는 그대로 둔다.)
- CSS:
  ```css
  #scTitle{background:#070A22;overflow:hidden}
  #titleKeyart{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 34%;z-index:0;pointer-events:none;user-select:none}
  #scTitle.art #tcv{z-index:0}
  #scTitle.art .tleft{display:none}                /* 키아트에 금빛 로고가 있으므로 HTML 로고·부제·인장 숨김 */
  #scTitle.art .tbtns{position:absolute;z-index:2;left:50%;bottom:calc(10px + var(--sab));transform:translateX(-50%);
    width:auto;max-width:calc(100vw - 24px);flex-direction:row;align-items:stretch;gap:8px;padding:6px 8px;
    background:rgba(7,10,28,.62);border-radius:16px;backdrop-filter:blur(2px)}
  #scTitle.art .tbtns .row{display:flex;gap:8px;flex:0 0 auto}
  #scTitle.art #btnStart{min-height:56px;font-size:22px;padding:0 18px;white-space:nowrap}
  #scTitle.art .tbtns .btn{min-height:50px;white-space:nowrap;font-size:15px;padding:0 12px}
  ```
  - **가로·태블릿 화면(844×390 · 1024×768 · 1280×800)**: 버튼 5개**가 하단 가로 1줄**(`▶ 출격` · `🛒 무기 상점` · `📖 놀이 방법` · `⚙ 설정` · `📲 앱 설치`) — 화면 아래 띠(바위·꽃잎 영역, 원본 y≈640~720)만 살짝 덮고 **로고(y≈20~260)와 3인방 얼굴(y≈290~400)은 가리지 않는다.** 844×390 에서는 버튼 높이 ≥44px·가로 넘침 0(`overflow-x` 0, 줄바꿈 금지 — 폭이 모자라면 `font-size:13px`·`padding:0 8px`·`gap:6px`).
  - **세로 폰(390×844)**: 키아트를 **상단에 가로 꽉 차게**(`#titleKeyart{inset:calc(0px + var(--sat)) 0 auto 0;height:auto;aspect-ratio:16/9;object-fit:cover;object-position:center}` → 390×219, 3인방 얼굴·로고 전체 보임) + 아래는 기존 배경색(#070A22→#0E1236 그라디언트). 버튼은 **하단**에 v3-2 처럼 세로 배치 — 아래 미디어 쿼리로 덮는다:
    ```css
    @media (orientation:portrait){
      #scTitle.art #titleKeyart{inset:calc(0px + var(--sat)) 0 auto 0;width:100%;height:auto;aspect-ratio:16/9;object-position:center}
      #scTitle.art .tbtns{left:12px;right:12px;bottom:calc(14px + var(--sab));transform:none;width:auto;max-width:none;
        flex-direction:column;background:transparent;backdrop-filter:none;padding:0;gap:10px}
    }
    ```
    얼굴·로고와 겹침 0.
  - `#scTitle .vb`(버전 배지)는 기존 자리 그대로.
- JS:
  - `let TITLE_ART={img:null,ok:false,failed:false};` 초기화에서 `new Image()` 로 `./assets/title-keyart.jpg` 로드; `onload → TITLE_ART.ok=true; $('scTitle').classList.add('art');` `onerror → failed`.
  - `renderTitle()`: **`TITLE_ART.ok` 이면 절차 배경(`UI.tbg`/`buildTitleBg`)·타이틀 영웅 `drawFigure` 를 그리지 않는다.** `#tcv` 에는 **흩날리는 꽃잎(기존 14개)** 만 그린다(캔버스 로고·달·산·폭포·절벽·매화가지·세로 무늬·타이틀 영웅 전부 제거). `TITLE_ART.ok===false`(로드 실패)일 때만 기존 `buildTitleBg`+영웅 폴백 그대로.
  - `resizeAll()` 의 타이틀 처리(`if(screen==='title'){UI.tview=fitCanvas(tcv,900); UI.tbgKey='';}`) 그대로.
  - 이제 `TITLE_SPRITE_OUTFIT` 은 타이틀에 안 그려진다(폴백 전용) — 변수는 남겨도 된다.
- **금지**: `title-keyart.jpg` 변형·재저장·다른 파일로 바꾸기 · 키아트 위에 HTML 로고/부제(`.logo`) 다시 보이기 · 키아트를 흐리게/어둡게 덮는 그라디언트(가독성용 버튼 뒤 스크림만 허용).
- **검증 (T1 · 타이틀)**: 4뷰포트 — `#titleKeyart` 로드 OK(`naturalWidth===1280`) · CSS `object-fit` cover · `#scTitle.art` 클래스 · `.tleft` `display:none`(로고 숨김) · `#tcv` 에 절차 달/영웅 없음(캔버스 픽셀: 달 색(#C8321F) 큰 원 0 — 또는 `renderTitle` 내 `buildTitleBg` 호출 0) · 버튼 5개(`#btnStart`·`#btnShopTitle`·`#btnHelp`·`#btnSettings`·`#btnInstall`) 모두 보이고 뷰포트 안 · **버튼 bbox ∩ (키아트 로고·얼굴 영역) = ∅** — 가로 3뷰포트: 버튼 윗변 > 화면 높이×0.80(하단 1줄); 세로 390×844: 버튼 윗변>0.62×ch 이고 키아트 상단 219px 아래 · 버튼 겹침 0 · 크기 ≥44(가로 ≥44) · hit · 무스크롤 · 스크린샷 `title-1024.png`·`title-844x390.png`·`title-390x844.png`·`title-1280x800.png` 를 사람이 직접 열어 **로고·3인방 얼굴 안 가림** 확인.

---

## 9. 기존 기준 유지 (회귀 0) — v3-3 에서 기대값이 바뀌는 항목

- **데이터 불변**: `WEAPONS` 22종(66기술·22무쌍·22보법·색·스탯·콤보 이름/kind/reach/arc/kb/dmgMul) · `OUTFITS` 9종 · `STAGES` 3(보스 id·이름·hp·band·패턴) · `ENEMY` 4 · `DIFF` 3 · `GOLD_*`·`SHOP_PRICE`·`LEVEL_COST` · `SAVE_KEY` · `window.__game` 기존 이름. `S2`·`S5`·`O1`·`G4` 정본 표 그대로 PASS.
- **v3-2 기능 그대로**: 점프(조이스틱 위·히스테리시스·물리 64.5/0.587) · 3콤보 `횡→종→찌르기` 궤적/태그 · 반투명 피격 플래시(`HIT_FLASH`) · 적군 모션(`ENEMY_MOTION`·`enemyMotion`·`lungeT`) · 3스테이지 배경 PNG(`BGIMG[theme]`·`moonBgGeom`·`screenFracPortrait 0.68`) · 적 7키 · VFX 5종 · 세로 폰 지면선 0.68 · 무쌍 컷인 토스트 지연 · 골드/상점/레벨/기술 해금 · 이펙트 위계 · 슬롯 구조 · bench.
- **테스트 중 기대값이 바뀌는 것** (v3-3 테스트에서 갱신, 근거는 이 문서):
  - `V0`·`L5`·`P1`·`P2`·`S3`: 버전 `v3-3` · `CACHE_NAME 'sh-stickman-v3-3'` · **PRECACHE 이미지 34장** · `tests/baseline-v3-3.json` 존재(`baseline-v3-2/1/0` 보존) · `verify-v3-2.js` 제거 · README v3-3 절.
  - `SP0`·`SP0b` → **`SP0` 에셋 33장(+ref 3)**: 준비된 자산 A·C·D·E 표의 **19개 파이트·SHA-256** + 기존 14장 = 33장(사용 이미지) 검증 · 4포즈 5장 1024×1024 RGBA·`alpha==0` RGB≠0 0·`greenExcess>10` 0·`dragon run` 테두리 40px(나머지 테두리 0) · `wpn-*.png` 12장 256×256 RGBA · `vfx-murim-musou.png` 1024×1024 RGBA · `title-keyart.jpg` 1280×720 RGB · `index.html` 참조 34 = 배경 3 + 영웅 9 + 적 시트 5(`sprite-boss-iron`·`sprite-boss-dragon`·`sprite-enemy-soldier`·`sprite-enemy-archer`·`sprite-enemy-spear`) + `sprite-enemies-1`·`sprite-enemies-2` + `vfx-skills-musou`·`vfx-murim-musou` + `wpn-*.png` 12 + `title-keyart.jpg` 1 · `sw.js` PRECACHE 34 · ref 3장 참조 0.
  - `SP10`: `spriteSlots()` → `outfits` 9 · `enemies` 7(그대로) · **`vfx` 9**(+4).
  - `EN1`: 적 7키 — 이제 **5키(`soldier`·`spear`·`archer`·`iron`·`dragon`)는 4포즈 서로 다른 사분면**, `shield`·`bamboo` 는 단일 포즈(4키 같은 칸) · `drawEnemySprite` 7종 true · `white`/`color`/`clone` false · 발밑 앵커 ±4px(각 포즈 `bottomY` 기준).
  - `EN2`: 2차 4종 화면 검사 — `archer`·`spear`·`dragon` 이 새 4포즈 시트(`sprite-enemy-archer`·`sprite-enemy-spear`·`sprite-boss-dragon`)로, `bamboo` 는 `sprite-enemies-2.png` 그대로 · `iron`(철갑 대장군)도 4포즈 새 시트 · 머리(투구·삿갓) 구멍 0 유지 · `EN3`(§6) 신규.
  - `SP3` → **타이틀 키아트**: 기존 "타이틀 새 저장 → 천마 스프라이트 해시" 검사는 v3-3 에서 **폐기**(타이틀 영웅을 안 그린다) → `T1`(§8) 로 대체. `DF1` 은 아래처럼 갱신.
  - `DF1`·`O2`·`O3`·`O4`·`SP4`·`L8a`·`G6`·`EC3`(복장 기본·이전): 새 저장 `basic` · 패널 순서 **basic 먼저 + `#oAuto` 자동 카드** · `#oGrid .ocard` 10개(9복장 + 자동) → 복장 카드 셀렉터는 `#oGrid .ocard[data-outfit]:not(#oAuto)` 또는 `:not(.auto)` 로 · `selectOutfit` 은 `outfitAuto=false` · v1 세이브 이전 기대 `outfit === outfitForWeapon(weapon)` (v1 무기 `huashan` → `huashan`·자동 true) · `{}/깨진 JSON` → `basic` · v2 `basic` → 자동→매핑 · `cheonma` 세이브 → 자동 이전 · 명시 복장(예 `gilgamesh`) 유지 · `SP4` 9카드 해시는 `baseline-v3-3.json` 새로.
  - `SH1`: 상점 두 구역(`#shopOwned`·`#shopUnowned`, 구역 제목 「👑 내 보유 무기」「🛒 무기 상점」) · `.sitem` 22개 총합 유지 · 정렬(§2-2 예) · 4뷰포트 뷰포트 안·무스크롤·버튼 ≥44 · `SH2` 카탈로그 `sec` 필드 추가·순서 · `SH3` 유지 + **`SH4` 신규**(두 구역 정렬·구매 후 상단 이동·장착 중 먼저·모두 보유 시 `.sempty`·고화질 아이콘 12 로드·`drawWeaponVisual` 12 true/10 false·카드/상점 캔버스 해시 baseline-v3-3).
  - `R1`·`R2`·`SP1`·`SP2`·`SP5`·`SP6`·`L6`·`SP4`(렌더 해시): 무기 카드·상점 아이콘 12종이 PNG 로 바뀌고, 적 5종 포즈·3콤보 자세가 바뀌며, 복장 기본값이 basic → **`tests/baseline-v3-3.json` 새로 측정**(조건 "9종 서로 다름·서로 다른 해시" 등은 그대로).
  - `CB1`: v3-2 검사 중 **바뀌는 것** — "연타 히트스톱 0" → **명중 시 45~55ms(빗나가면 0)** · "1타 전진 ≤8" → `atkBodyPose` windup `fwd<0`·strike `fwd>0` 별도 확인 · "3타 무입력 전진 40~120" 유지 · 3콤보 `swingAngles`·`combo*` 태그·hop 6~16·3타 폭>1타 유지. + **`CB2`**(§4-3) 신규.
  - `FX1`(§4-3): 연타 `hs` 45~55(명중)·`shake 0`·파티클 4~14 · `ghost` 는 파티클 수 제외 · 기술·무쌍 수치 그대로.
  - `EM1`: `enemyMotion` 수치 그대로 + **`enemySpritePose`·`musouT`·4포즈 순환**은 `EN3` 에서 · `EM1` 의 "drawEnt 가 이동 시 `run`·예고 시 `attack`" 유지 · 공격 직후 `'musou'` 추가.
  - `VFX1`: 5키 그대로 PASS · 새 4키는 `VFX2`(§7).
  - `OFF1`·`P1`·`P2`·`B1`·`B2`: PRECACHE 34장 · 오프라인에서 신규 19장 캐시 200 · 스테이지 배경 3장·영웅 9·적 시트 5+2·VFX 2·wpn 12·title-keyart 캐시 · 오프라인 타이틀 키아트 표시(캐시된 jpg) · `console.error` 0.
  - `L8b`·`L8`·`L3`·`N2`·`L4`: 타이틀 레이아웃 변경(§8 T1) — `N2`(타이틀 부제 화면 안)는 **폐기**(부제 숨김) → `T1` 로 대체 · 타이틀 무스크롤·버튼 hit 등은 유지 · 가로 844×390 타이틀 버튼 5개 ≥44px.
  - `L1`·`L2`·`A1`: `console.error` 0 · `pageerror` 0 · 외부 요청 0 · `http(s)://` 0(주석 포함) · ref 3장 요청 0 · `imgs` 로드 = 기존 15 + 신규 19 = **34장**(+icons 3·manifest).
  - `G7`(bench): `bench(600) updateMs ≤ 5` · `G8`·`W1~W8`·`I1~I7`·`SC1~SC6`·`SK1~2`·`EC1~3`·`UI2`·`GR0/1/2`·`BG1`·`J1`·`FL1`·`C*`: v3-2 기대값 그대로(복장·아이콘·타이틀 관련만 위 갱신).

---

## 10. `tests/verify-v3-3.js` — 신규·갱신 검사 (권장 id, 같은 내용이면 이름은 달라도 됨)

- **`V0`** 버전·문서: `APP_VER='v3-3'`·배지 4곳 `v3-3`·`CACHE_NAME='sh-stickman-v3-3'`·PRECACHE 이미지 34장·`manifest` 불변·`index.html`/`sw.js`/`manifest` `http(s)://` 0·`tests/baseline-v3-3.json` 존재(`v3-2/1/0` 보존)·README v3-3 절·`verify-v3-2.js` 제거.
- **`SP0`** 에셋 33장(+ref 3): 준비된 자산 표 19개(바이트·SHA-256) + 기존 14장 · `sprite-boss-iron/dragon`·`sprite-enemy-soldier/archer/spear` 1024×1024 RGBA · `alpha==0` RGB≠0 0 · `greenExcess>10` 0 · `dragon run` 테두리 40px · `wpn-*.png` 12장 256×256 · `vfx-murim-musou.png` · `title-keyart.jpg` 1280×720 RGB · `index.html` 참조 34 · PRECACHE 34 · ref 참조 0.
- **`SP10`** 슬롯: `spriteSlots()` → `outfits` 9 · `enemies` 7 · `vfx` 9.
- **`EN3`** 4포즈 5종(§6): `frames` 4키 서로 다른 사분면 · `src` 표 대응 · 4포즈 캔버스 해시 서로 다름 · `enemySpritePose` 단위 검사 · 실제 `G` 에서 run/attack/musou/idle 전환 · 보스 `musouT` · `shield`·`bamboo` 단일 유지 · 스크린샷 `enemy-4pose-soldier.png`·`boss-4pose-iron.png`·`boss-4pose-dragon.png`·`enemy-4pose-archer.png`·`enemy-4pose-spear.png`.
- **`SH4`** 상점 정렬·아이콘(§2): 두 구역 `#shopOwned`·`#shopUnowned` · owned(장착 중 먼저 → 가격 asc)·shop(가격 비내림차순) · `getShopSections()` · 구매 후 상단 이동 · `grantAllWeapons` → shop 빈 안내 · `WEAPON_ICON` 12·`WICON` 12 ok·`drawWeaponVisual` 12 true / 10 false · 상점·카드 캔버스 12종 해시가 벡터와 다름 · 스크린샷 `shop-two-sections.png`·`shop-owned-1024.png`·`weapon-cards-icons.png`.
- **`DF2`** 기본 복장·자동 복장(§3): 새 저장 `outfit==='basic'`·`outfitAuto===false` · `outfitForWeapon` 22종 전수(매핑 11/기본 11) · `huashan` 장착 → `huashan` · `slin` → `shaolin` · `knightsword` 구매 → `arthur` · `arondight`→`lancelot`·`greatsword`→`lionheart`·`ea`→`gilgamesh`·`cheonma`→`cheonma`·`yeouibong`→`wukong`·`sonlimgwon`→`shaolin`·`wudang`→`basic` · 수동 `selectOutfit('cheonma')` → `outfitAuto===false`·새로고침 유지 · `setOutfitAuto(true)` → 현재 무기 복장 · 구 세이브 이전 표(§3-3) 6줄 전부 · `#oAuto` 카드·9 복장 카드 순서 basic 먼저 · `sprite-basic.png` SHA-256 불변(흰 도복 정본) · 스크린샷 `outfit-panel-auto.png`·`start-basic-1024.png`·`auto-outfit-arthur.png`.
- **`CB2`** 타격 모션(§4-3): `ATK_MOTION`·`atkBodyPose` · windup/strike/recoil/recover 수치 · 명중 히트스톱 45~55·허공 0 · 고스트 3장(2~3)·`fxLog` `ghost`/`atk:ghost` · 캔버스 4프레임 해시 다름 · 22무기 전수 step 0/1/2 적중·예외 0 · 무기 각 `playerWeaponAng`: 예비 구간 `a[0]` 고정·명중 시 `a[1]` 도달 · 스크린샷 `atk-windup.png`·`atk-strike.png`·`atk-recoil.png` (1타·2타·3타 각각).
- **`MOVE1`** 발밑 이펙트(§5): 달리기 `run:dust`·`run:spark`·`run:ghost` 수·`p.walk` 속도·run 바운스 ≥2px · 대시 `dash:dust`·`dash:spark`·`afterimage` ≥3 · 점프 `jump:takeoff`·`jump:land` ring·`jump-up`·`jump-land` ≥8·`jump:debris` · `bench(600)` updateMs ≤5 · 스크린샷 `run-dust.png`·`dash-trail.png`·`jump-land-ring.png`.
- **`VFX2`** 고화질 VFX 4종(§7): 키 9·src·frames·blend·scale·life · 4무기 skill3/musou `vsprite:vfx-*` · 그 외 무기 일반 슬롯 · 픽셀 변화 · 스크린샷 `vfx-dragon.png`·`vfx-tiger.png`·`vfx-tang.png`·`vfx-taiji.png`.
- **`T1`** 타이틀 키아트(§8): 4뷰포트 — `#titleKeyart` 로드 1280·`#scTitle.art`·`.tleft` 숨김·`buildTitleBg` 미호출·버튼 5개·버튼 ∩ (로고·얼굴) = ∅·무스크롤·hit·≥44 · 스크린샷 `title-1024.png`·`title-844x390.png`·`title-390x844.png`·`title-1280x800.png`.
- **`REG`** v3-2 회귀: §9 목록 그대로(v3-2 96검사 전부 — 갱신 기대값 §9 대로 치환).

**스크린샷 추가**: 위 각 검사 스크린샷 + 기존(4뷰포트·3스테이지·콤보·피격·적 모션·오프라인).

---

## 11. 파일

- **수정**: `index.html` · `sw.js` · `README.md` · `REPORT.md`(새로 쓴다) · `PROPOSALS.md`(갱신)
- **신규**: `tests/verify-v3-3.js` · `tests/baseline-v3-3.json` · `TASK-v3-2-done.md`(이미 `TASK.md` 에서 이름만 변경, 바이트 동일)
- **삭제**: `tests/verify-v3-2.js` (→ v3-3 로 이동)
- **불변**: `TASK.md`(새 발주서 원문) · `TASK-v3-2-done.md` · `TASK-v3-1-done.md` · `TASK-v3-0-done.md` · `TASK-v2-2-done.md` · `TASK-v2-1-done.md` · `TASK-v2-0-done.md` · `TASK-v1-0-done.md` · `tests/baseline-v3-0/1/2.json` · `CLAUDE.md` · `manifest.webmanifest` · **`assets/*.png`·`*.jpg` 전부(기존 18 + 신규 19 = 37장)** · 아이콘 3장 · `tools/make_icons.mjs`

---

## 12. 60분 마일스톤 (단계마다 `git add -A && git commit` — 타임아웃에도 진행이 남게)

| 경과 | 할 일 | 커밋 메시지 예 |
|---|---|---|
| 0:00~0:05 | `verify-v3-2`→`verify-v3-3` `git mv`·치환 · 버전 범프(APP_VER·배지 4·CACHE_NAME·PRECACHE 34장) · README 골격 | `TASK 008: v3-3 버전·검증 스크립트·PRECACHE 34장` |
| 0:05~0:15 | **§2 상점 두 구역·정렬 + 고화질 아이콘 12종**(`getShopSections`·`#shopOwned/#shopUnowned`·`WEAPON_ICON`·`drawWeaponVisual`) · **§3 기본 basic + 무기 자동 복장**(`WEAPON_OUTFIT`·`outfitForWeapon`·이전 규칙·`#oAuto`) | `TASK 008: 상점 두 구역·고화질 무기 아이콘·기본 복장+자동 변신` |
| 0:15~0:28 | **§4 타격 모션**(`ATK_MOTION`·`atkBodyPose`·히트스톱·반동·고스트) · **§5 발밑 이펙트**(`MOVE_FX`·run/dash/jump) | `TASK 008: 예비→돌진→히트스톱·반동 타격 모션·발밑 이펙트` |
| 0:28~0:38 | **§6 4포즈 5종**(`SPRITE_ENEMIES` 5줄 교체·`enemySpritePose`·`musouT`) · **§7 고화질 VFX 4종**(`SPRITE_VFX`+4·`VFX_THEME`) · **§8 타이틀 키아트** | `TASK 008: 4포즈 보스·적군 5종·고화질 VFX·타이틀 키아트` |
| 0:38~0:52 | `verify-v3-3` 신규 검사(`SP0`·`SH4`·`DF2`·`CB2`·`MOVE1`·`EN3`·`VFX2`·`T1`) + 갱신(`V0`·`SP10`·`EN1`·`EN2`·`CB1`·`FX1`·`EM1`·`DF1`·`O2/O3/O4`·`SP1~6`·`R1/R2`·`SH1~3`·`G6`·`EC3`·`OFF1`·`P1/P2`·`N2`·`L5`·`REG`) 작성·실행·FAIL 0 수정 | `TASK 008: verify-v3-3 신규·갱신 검사 PASS` |
| 0:52~1:00 | 4뷰포트·신규 기능 스크린샷 눈 확인 → `baseline-v3-3.json` 측정·커밋 → `REPORT.md`·`PROPOSALS.md` → 최종 커밋 | `TASK 008: 검증 PASS·REPORT` |

- **순서 엄수**: 상점·복장(§2·§3) → 타격 모션·발밑(§4·§5) → 4포즈·VFX·타이틀(§6·§7·§8) → 검증. 55분이 넘으면 미세 조정을 멈추고 검증·REPORT부터 끝낸다.
- `REPORT.md` (`CLAUDE.md` §3 형식) 필수: §1~§8 대응표 / `verify-v3-3.js` 명령과 `PASS n / FAIL m` / **상점 두 구역 실측 표**(owned·shop 순서) / **아이콘 12 로드 표** / **복장 자동 매핑 표 + 이전 규칙 실측** / **타격 모션 실측**(windup·strike·recoil `fwd/rot/sx/sy` 22무기 표본·히트스톱 ms·고스트 수·해시) / **발밑 이펙트 실측**(태그별 개수·바운스 px) / **4포즈 실측 표**(`SPRITE_ENEMIES` 최종 값) / **VFX 4종 매핑·`fxLog`** / **타이틀 4뷰포트 배치 실측** / `bench`·fps / 스크린샷 경로와 눈 확인 내용 / 변경 파일·커밋 해시 / 이 브랜치(`claude/task-<7자리>`) / 미확인(실기기 60fps·소리·실제 설치·실기기 터치감·`#32`·`#33` 4프레임 애니메이션 도착 후 모습).
- `PROPOSALS.md` 3~7개 (범위 밖 아이디어: 이시스 `#33` 기본 캐릭터 휘두르기 4프레임을 `attack` 프레임 애니메이션으로 연결, `#32` 흑마 도인 4포즈 `bamboo` 교체, 나머지 10무기 고화질 아이콘 의뢰, 신규 무기 계열 12종 아이콘(사슬낫·거문고 등)으로 WEAPONS 확장, 발밑 이펙트 강도 설정 옵션, 나머지 12무기 자동 복장 신설).

---

## 13. Git · 보고

- 자동워커가 `origin/main` 의 이 `TASK.md` 커밋에서 **`claude/task-<커밋 앞 7자리>`** 브랜치를 만들어 시작한다. **`main` push·merge 금지**(`CLAUDE.md` §2). 커밋 메시지 `TASK 008: …`.
- push 는 자동워커가 이 브랜치만 한다. `TASK.md`·`TASK-*-done.md`·`CLAUDE.md`·`assets/*` 수정 금지, 스크린샷·임시 파일 커밋 금지.

---

## 14. 하지 말 것

- `WEAPONS`·`OUTFITS`·`STAGES`(보스 id·이름·hp·band·패턴)·`ENEMY`·`DIFF`·`GOLD_*`·`SHOP_PRICE`·`LEVEL_COST` 데이터 값 변경. **새 무기·새 복장 추가 금지**(22·9 그대로).
- `assets/*.png`·`*.jpg` 37장 수정·재저장·삭제, ref 3장 로드·참조, **`batch2`·`weapons3` 아이콘 12종을 저장소에 넣기**(예비 자산 — 이번 범위 아님).
- **`sprite-basic.png` 를 검은 도복으로 바꾸기**(정본 유지 — "까만 원형 머리 + 발광 눈빛" 기준을 지킨다) · 적·보스 얼굴에 눈 외의 얼굴 그리기 · 이미지 재생성.
- 상점을 한 목록·분류순으로 남기기 · 미구매 정렬을 가격순이 아니게 · 보유 무기를 하단에 두기 · 22종이 아닌 일부만 표시.
- 무기 아이콘 10종(폴백 대상)을 억지로 다른 그림으로 바꾸기.
- 새 저장을 `cheonma`/`shaolin` 으로 시작 · 무기 장착 시 자동 복장 안 바뀌게 · 수동 선택 불가로 만들기 · `selectOutfit` 후 새로고침에 자동으로 덮어쓰기.
- **타격 모션에서 판정 시점(`sw.dur*0.35`)·shape·대미지·사거리·arc·kb·dmgMul 변경**, 22무기 중 예외, 빗나간 스윙에 히트스톱, 연타에 흔들림 추가, 연타 파티클 14 초과, 고스트를 파티클 예산 밖에서 무한 생성(스윙당 2~3장 고정).
- **적·보스 4포즈를 위해 `ENEMY`·보스 패턴·텔레그래프 시간·판정·hp·spd 변경**, `lungeT`·`musouT`·`hop` 같은 시각 필드로 판정하기 · `shield`·`bamboo` 를 없는 4포즈 파일로 참조(404 → console.error).
- 발밑 이펙트를 예산 무시 없는 무한 파티클로(런 루프 상한 유지) · 점프 이륙/착지 `jump-up`·`jump-land` 기존 태그 지우기.
- 타이틀: 절차 달·산·폭포·로고를 키아트 위에 그대로 남기기 · 키아트 위에 HTML 로고·부제 다시 보이기 · 키아트를 어둡게 덮는 그라디언트 · 버튼이 얼굴·로고 가리기 · `title-keyart.jpg` 재저장.
- 외부 CDN·외부 이미지·웹폰트·`http(s)://`·`fetch`/XHR/WebSocket.
- 유혈·상처·사망·공포 묘사, 6세에게 무서운 문구.
- 기존 기능 삭제(별·해금·난이도·무기 데모·복장·보스 패턴·쉬움 자동 보조·상점·레벨 해금·골드·컷인 토스트 지연·조이스틱 위 점프·3콤보).
- `TASK.md`·`TASK-*-done.md`·`CLAUDE.md` 수정, 스크린샷·임시 파일 커밋, `verify-v3-2.js` 를 남긴 채 새 테스트만 붙이기, `baseline-v3-0/1/2.json` 삭제.
- `main` push·force push·브랜치 삭제. 미완성(기본 천마·자동 복장 없음·히트스톱 없음·4포즈 없다·타이틀 절차 배경 남음)인 채 "완료" 보고.

---

## 15. 마무리 확인 (커밋 전 스스로)

1. `node tests/verify-v3-3.js ../_qa/shots/sh-stickman-v3-3` → **FAIL 0**.
2. 4뷰포트(390×844 · 844×390 · 1024×768 · 1280×800) + 신규 기능 스크린샷 직접 열어 눈 확인:
   - **상점**: 맨 위 「👑 내 보유 무기」에 내가 가진 것만(장착 중 맨 위), 그 아래 「🛒 무기 상점」에 싼 것→비싼 것 순. 12종은 고화질 아이콘 PNG, 나머지 10종은 기존 도형(깨짐 0).
   - **기본 복장**: 새 저장은 `basic`(흰 도복·남색 트림·까만 원형 머리·은청 눈빛). 매화검 장착 → 화산파, 소림검 → 소림 승복, 엑스칼리버 → 아더왕… 자동 변신. 복장 패널 맨 앞 `🔁 무기 연동 자동`.
   - **타격 모션**: 칼을 뒤로 확 젖혔다가(예비) 앞으로 몸을 실으며(돌진·기울임·늘어남·고스트 잔상 2~3장) 내려치고, 맞는 순간 0.05초 멈칫 + 뒤로 반동. 1타 횡·2타 종·3타 찌르기 확연히 다름.
   - **발밑 이펙트**: 달리면 발밑에 먼지 구름·빛가루가 이어지고 잔상이 남고, 점프 이륙·착지에 충격파 링 + 돌먼지가 퍼진다. 미끄러지는 정지 그림 느낌 0.
   - **4포즈**: 철갑 대장군·타락 흑기사·산적 도적·궁수·창병이 이동=달리는 포즈, 예고=무기 드는 포즈, 발동=일격 포즈, 가만히=대기 포즈. 초록 테두리 0. `shield`·`bamboo` 그대로.
   - **고화질 VFX**: 달마검법 기술3·무쌍 → 황금 용 · 라이온하트 → 불꽃 호랑이 · 매화검법 → 만천화우 폭풍 · 태극검법 → 흑백 태극진.
   - **타이틀**: 화면 가득 키아트(골든 로고 + 붉은 달 + 3인방), 버튼 5개가 아래 가로 1줄(가로·태블릿)/하단(세로 폰) — 얼굴·로고 안 가림. 절차 달·세로 무늬 0.
   - 나머지 화면 v3-2 그대로 + 무스크롤·겹침 0·`console.error`/`pageerror` 0.
3. `git status` 깨끗 · 브랜치 `claude/task-<7자리>` · `REPORT.md`·`PROPOSALS.md`·`tests/baseline-v3-3.json` 커밋 완료 · `TASK.md`·`TASK-v3-2-done.md`·`CLAUDE.md`·`assets/*` 무변경.
