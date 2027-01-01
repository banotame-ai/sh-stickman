# ⚔️ 졸라맨 무쌍 (`sh-stickman`)

먹선(墨線) 무협 셀 셰이딩 영웅이 몰려오는 적을 별로 펑! 무찌르는 **아이용 2D 무협 액션 게임**.
중국 무협 21종 · 서양 전설 무구 5종 · 특수 무기 8종 — **무기 34종 · 기술 102가지 · 무쌍 34가지 · 보법 대시 34가지 · 복장 9종**.

- **배포(예정)**: https://banotame-ai.github.io/sh-stickman/ (GitHub Pages, 하위 경로 `/sh-stickman/`)
- **버전**: `v3-6` · 서비스워커 캐시 `sh-stickman-v3-6` (TASK 011 — 무기 아이콘 34종 재전처리(검은 테두리 0·여백 8px) · 상점 84×84 · 카드 106×92 대형화) · 이전 `v3-5`(TASK 010 — 남은 무기 아이콘 10종 투입, 전 무기 고화질 아이콘 34/34 · 벡터 폴백 0) · 그 전 `v3-4`(TASK 009 — 흑마 도인 v2 4포즈·기본 캐릭터 휘두르기 4프레임·신규 무기 12종(34무기·102기술, 확정명 쇄겸·판관필·철추·신경궁·월륜·비도)·세로 폰 타이틀 보강) · 그 전 `v3-3`(TASK 008 — 상점 두 구역·고화질 아이콘 12종·기본 복장 basic+자동 복장·타격 모션·발밑 이펙트·4포즈 적·VFX 4종·타이틀 키아트)
- **대상 기기**: 태블릿 1024×768 · 폰 390×844 세로 / 844×390 가로 · 1280×800 · 60fps 목표
- **기술**: 단일 `index.html`(인라인 CSS+JS, Canvas 2D) · 외부 CDN/폰트/요청 0 · Web Audio 합성 효과음 · `localStorage` 전용 · 오프라인 PWA
- **설치**: 타이틀 `📲 앱 설치` 또는 크롬 `⋮ → 앱 설치` / 삼성 인터넷 `≡ → 현재 페이지 추가 → 홈 화면`

## 조작

| 손 | 내용 |
|---|---|
| 왼손 | **아날로그 조이스틱**(기본) — 왼쪽/오른쪽으로 기울인 만큼 빠르게 달려요. **조이스틱을 위로 밀면 점프!**(한 번 밀 때 1회 — 아래로 조금 내렸다가 다시 밀면 또 점프) · 최고 높이 64.5 · 체공 0.59초. 공중에서도 연타·기술·대시·무쌍을 똑같이 써요(점프로 적 공격을 피할 수는 없어요 — 피할 땐 💨 대시). 설정·`#padTgl`로 십자 D-pad 전환(◀ ▶ 달리기 · ▲ 점프). **따로 있는 점프 버튼은 없어요(v3-2 에서 제거).** |
| 오른손 6버튼 | ⚔️ 연타(콤보 3타 **횡베기 휙 → 종베기 내려찍기(도약) → 찌르기(전진)**) · 기술 1·2·3(쿨타임 링, 무기 Lv.2·Lv.3 에서 2·3 해금) · 💨 대시(문파별 **보법**, 무적 0.16초) · 🌟 무쌍 난무 |
| 키보드(테스트) | `A`/`D`·`←`/`→` 달리기 · **`W`/`↑`/`Space` 점프** · `J` 연타 · `K`/`U`/`I`(또는 `1/2/3`) 기술1/2/3 · `L` 대시 · **`O` 무쌍** · `Esc`/`P` 일시정지 (`S`/`↓` 는 쓰지 않아요) |

## 내용

- **무기 34종**: 구대문파 검법(소림·무당·화산·아미·곤륜·청성·점창·공동·종남)·천마검·청룡도·소림권/각/장·여의봉 / 엑스칼리버·아론다이트·라이온하트·뒤랑달·에아 / 쌍절곤·묠니르 배틀액스. 무기마다 기술 3개(정확한 타수·쿨타임)·무쌍 컷인·보법 이름 글씨·먹선/빛 VFX·3층 효과음.
- **v3-6 새 모습**: 무기 아이콘 34장 전부 재전처리 — 동양/서양 12종은 원본 시트에서 soft alpha 로 다시 뽑아 **검은 테두리(halo) 0**, 전 34종 **타이트 크롭(여백 8px, 내용 236~240px)**. 상점 아이콘 `56×40` → **84×84 정사각**(백킹 168×168, 세로 폰 ≤520px **72×72**, 낮은 가로 화면 52×52) · 무기 카드 `96×112` → **120×138**, 카드 그림 `84×60` → **106×92**(백킹 212×184, 가로 98×86 · 낮은 화면 86×74). `manifest` 설명 **34가지 무기와 102가지 기술**.
- **v3-5 새 모습**:
  - **전 무기 아이콘 34/34 — 벡터 폴백 0** — 남아 있던 10종(소림 검·아미 금정검·곤륜 검·청성 청죽검·점창 직검·공동 흑철검·종남 성운검·황금 권갑·황금 발목대·금강 손갑)도 고화질 아이콘 그림이 되어, 무기 고르기 카드·상점 34종이 모두 같은 그림체예요. 벡터 그림(`drawWeaponIcon`)은 아이콘을 불러오기 전/실패했을 때만 쓰여요.
- **v3-4 새 모습**:
  - **신규 무기 12종(보스 확정명)** — 중국 무협 탭 「무림 문파·세가 무기」 6종: 타구봉(개방·340)·오호단문도(하북팽가·360)·빙심 쌍환(설산 빙궁·380)·백우부채(도사·400)·거문고(음률·420)·방천화극(무신·460) / 특수 무기 탭 6종: **쇄겸**(440)·**판관필**(480)·**철추**(500)·**신경궁**(520)·**월륜**(560)·**비도**(사천당가·600). 탭 **21·5·8**, 고화질 아이콘 **24종**, 새 무기 그림(`look.type`) 11종. 타구봉→황금 용 · 오호단문도→불꽃 호랑이 · 비도→에메랄드 꽃비 폭풍 · 백우부채→흑백 태극진 고화질 VFX.
  - **흑마 도인 4포즈** — 스테이지 1 보스 「대나무 도깨비 대장」이 삿갓 대기 · 앞으로 기운 달리기 · 검 치켜들기(예고) · 보라 검기 폭발(패턴) 4포즈로 바뀌어요. 이제 방패병만 단일 그림.
  - **기본 캐릭터 휘두르기 4프레임** — 기본 도복(`basic`)으로 연타하면 ①칼을 뒤로 젖힌 준비 → ②횡베기(1타) · ③종베기(2타) · ④찌르기(3타) 그림이 실제로 바뀌어요. 크기·머리는 대기 그림과 같고, 다른 복장 8종은 그대로.
  - **세로 폰 타이틀 보강** — 세로 화면에서 키아트 아래 남색 빈 공간을 키아트 블러 배경 + 붉은 달빛 후광 + 「먹선이 춤추는 무림 · 34무기 · 102기술」 카피로 채웠어요(가로·태블릿 타이틀은 그대로).
- **v3-3 새 모습**:
  - **상점 두 구역** — 맨 위 「👑 내 보유 무기」(장착 중인 무기가 맨 위 → 값싼 순, 레벨업·장착 바로) / 아래 「🛒 무기 상점」(아직 없는 무기만, **값싼 것 → 비싼 것**). 무기를 사면 바로 위 구역 맨 위로 올라가요. 12종(화산 운검·천마검·청룡도·여의봉·쌍절곤·무당 검·엑스칼리버·아론다이트·라이온하트·뒤랑달·에아·묠니르)은 **고화질 아이콘 그림**, 나머지 10종은 기존 그림.
  - **기본 복장 `basic` + 무기 연동 자동** — 새로 시작하면 흰 도복(까만 원형 머리·은청 눈빛). 무기를 장착/구매하면 그 무기 옷으로 자동으로 갈아입어요: 소림 검·소림권·소림각·소림장 → 소림 승복 · 매화검법 → 화산파 · 천마검법 → 천마 흑포 · 여의봉 → 손오공 · 엑스칼리버 → 아더왕 · 아론다이트 → 란슬롯 · 라이온하트 → 사자왕 · 에아 → 길가메시 · 그 외 11종 → 기본 도복. 복장 패널에서 직접 고르면 그 옷이 유지되고(자동 꺼짐), 맨 앞 `🔁 무기 연동 자동` 카드로 다시 켤 수 있어요(`outfitAuto`).
  - **칼을 실제로 휘둘러요** — 연타 1·2·3타마다 뒤로 젖히는 예비동작(0.05초) → 몸을 실어 앞으로 돌진·기울임·늘어남 + 무기색 잔상 3장 → 맞는 순간 0.05초 **히트스톱**(빗나가면 없음) + 뒤로 반동. 판정·대미지·사거리는 그대로.
  - **발밑 이펙트** — 달리면 발밑 먼지 구름·무기색 빛가루·잔상, 대시엔 먼지·스파크, 점프 이륙·착지엔 땅에 퍼지는 충격파 링과 돌먼지. 달리기 바운스 1.8 → 2.6, 걸음 12 → 16.
  - **4포즈 적·보스 5종** — 산적 도적·창병·궁수·철갑 대장군·타락 흑기사가 이동=달리기 · 예고=무기 치켜들기 · 공격 직후/보스 패턴=일격 · 가만히=대기 포즈로 바뀌어요(방패병·흑마 도인은 기존 그림).
  - **고화질 VFX 4종** — 달마검법(황금 용)·라이온하트(불꽃 호랑이)·매화검법(에메랄드 꽃비 폭풍)·태극검법(흑백 태극진)의 기술3·무쌍 시작.
  - **타이틀 키아트** — `assets/title-keyart.jpg` 가 타이틀 배경(골든 로고 + 붉은 달 + 3인방). 버튼 5개는 가로·태블릿에선 아래 한 줄, 세로 폰에선 키아트 아래.
- **v3-2 새 모습**: ① 연타 3콤보가 **1타 가로 휙(납작한 넓은 호) → 2타 위→아래 내려찍기(살짝 도약·착지 먼지) → 3타 앞으로 쭉 찌르기(전진 + 관통 선)** 로 22무기 모두 다르게 보여요(판정·대미지·사거리는 그대로). ② 맞은 적은 **하얀 졸라맨으로 바뀌지 않고** 그림 위에 흰빛만 살짝(α 0.40, 0.09초) 번쩍이며 조금 밀려나요. ③ 적·보스가 **통통 걷고(2~5px) 좌우로 기울며(±4°), 공격 전에 뒤로 젖혔다가 앞으로 런지**해요. ④ 스테이지 2·3 배경이 그림(석양 단풍 산성 · 뇌우 황금 천궁)으로 바뀌었고, 세 스테이지 모두 같은 돌길(원본 556~688행) 위에 서요.
- **v3-1 정통 횡스크롤 + 점프**: 앞/뒤(세로) 이동이 없어졌어요. 모든 개체(영웅·적·보스·분신·동전·기술 착탄점)가 **하나의 지면선 `GROUND_Y = 스테이지 h/2`**(밴드 0) 위에 있고, 영웅은 좌/우로 달리고 점프(`p.z`·`p.vz`·중력 1500·초속 440)합니다. 그림자는 지면에 남고 몸만 떠올라요. 지면선은 가로·태블릿 화면 높이의 84.5%, **세로 폰(높이 ≥ 폭×1.25)은 68%(`screenFracPortrait 0.68`)**(하단 버튼 위로) — 세 스테이지 모두 배경 돌길(원본 행 606)이 그 선에 오도록 배경 배율·위치를 함께 맞춥니다.
- **v3-0 골드·상점·무기 레벨**: 적을 무찌르면 🪙 동전이 바닥에 떨어지고 가까이 가면 쏙 빨려 들어와요(웨이브 +20 · 보스 · 클리어 +50, 난이도 배율). 시작 무기는 달마검법·매화검법 2종(무료). `🛒 무기 상점`(타이틀·무기 고르기·일시정지)에서 새 무기를 사고(80~700) 레벨업(120/240/420/650, 최대 Lv.5)합니다. **Lv.1 = 기술 1, Lv.2 = 기술 2, Lv.3 = 기술 3 해금**, 무쌍은 Lv 무관.
- **v3-0 이펙트 위계**: 연타(가볍게) < 기술 1 < 기술 2 < 기술 3 ≪ 무쌍(화면 어둡게 + 컷인 + 충격파 링 다중 + 대폭발).
- **복장 9종 — 9/9 전부 일러스트 스프라이트(4포즈 대기·달리기·공격·무쌍)**: 천마 흑포(**기본**)·손오공·아더왕·기본 무협 도복·화산파 도복·소림 승복·란슬롯·사자왕·길가메시. 무기와 자유 조합.
- **적군 스프라이트 7종**: 산적 도적(졸병)·창병(뿔 투구·판금·긴 창)·갑옷 보병(방패병)·흑철 대장군(스테이지 2 보스 「철갑 대장군」)·궁수(활병)·흑마 도인(스테이지 1 보스 「대나무 도깨비 대장」)·타락 흑기사(스테이지 3 보스 「흑룡 대마왕」). 분신만 단색 실루엣.
- **기술·무쌍 VFX 5종(텍스처)**: 기술 1 먹선 검기 · 기술 2 매화 폭풍 · 기술 3 성광 기둥 · 무쌍 시작 천마 흑염 · 무쌍 피니시 화염 고리 — 절차 VFX(링·파티클·섬광) 위에 얹혀요. 무쌍 컷인 중에는 작은 안내 문구가 컷인을 가리지 않고 컷인이 끝난 뒤 나타나요.
- **스테이지 3 + 보스 3**: 달빛 매화 폭포 → 노을 황야 요새 → 흑야 하늘 성채 — 세 스테이지 모두 제공 배경 이미지. 난이도 수호 쉬움(기본, 피격 보조 슬로)·일반·도전.
- **수호용 안전**: 유혈·사망 0 — 맞은 적은 별과 먼지로 사라지고, 쓰러지면 "앗! 쓰러졌어요 — 다시 도전!".
- **저장**: `localStorage` `stickmanMusou_v1` (v3 스키마: `gold`·`owned{무기:레벨}` 추가, v1·v2 세이브 자동 이전 — 옛 기본 복장 `basic` → `cheonma`, 쓰던 무기는 Lv.1 로 보존). 저장이 막혀도(사생활 모드 등) 메모리로 계속 놀 수 있어요.

발주서: [`TASK.md`](TASK.md) · 규칙: [`CLAUDE.md`](CLAUDE.md) · 결과: [`REPORT.md`](REPORT.md) · 제안: [`PROPOSALS.md`](PROPOSALS.md) · 이전 발주: [`TASK-v3-1-done.md`](TASK-v3-1-done.md) · [`TASK-v3-0-done.md`](TASK-v3-0-done.md) · [`TASK-v2-2-done.md`](TASK-v2-2-done.md) · [`TASK-v2-1-done.md`](TASK-v2-1-done.md) · [`TASK-v2-0-done.md`](TASK-v2-0-done.md) · [`TASK-v1-0-done.md`](TASK-v1-0-done.md)

## 파일

- `index.html` — 단일 파일 앱 (`window.__game` 테스트 핸들 포함)
- `sw.js` — 서비스워커 (`sh-stickman-v3-6`, 항목별 프리캐시·unredirect·HTML network-first 3초·오프라인 카드)
- `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `.nojekyll`
- `assets/bg-moonlight.png`·**`assets/bg-stage2-autumn.png`**·**`assets/bg-stage3-citadel.png`** — 스테이지 1·2·3 배경(제공 이미지 1280×720, 돌길 556/606/688 공통, 프리캐시)
- `assets/sprite-cheonma.png`·`sprite-wukong.png`·`sprite-arthur.png`·**`sprite-basic.png`·`sprite-hwasan.png`(→ `huashan`)·`sprite-shaolin.png`·`sprite-lancelot.png`·`sprite-lionheart.png`·`sprite-gilgamesh.png`** — 영웅 런타임 스프라이트 9장(1024×1024, 2×2 = 4포즈)
- **v3-3 4포즈 적·보스 5장**: `assets/sprite-enemy-soldier.png`(산적 도적)·`sprite-enemy-spear.png`(창병)·`sprite-enemy-archer.png`(궁수)·`sprite-boss-iron.png`(철갑 대장군)·`sprite-boss-dragon.png`(타락 흑기사) — 1024×1024 2×2(idle·run·attack·musou)
- `assets/sprite-enemies-1.png` — 이제 `shield`(갑옷 보병)만 · `assets/sprite-enemies-2.png` — **v3-4 부터 미사용**(파일만 보존, 참조·프리캐시 0) · `assets/vfx-skills-musou.png` — 기술·무쌍 VFX 5종
- **v3-3 고화질 무기 아이콘 12장** `assets/wpn-<무기 id>.png`(256×256) · **`assets/vfx-murim-musou.png`**(고화질 VFX 4종 2×2) · **`assets/title-keyart.jpg`**(타이틀 키아트 1280×720)
- **v3-4 신규 14장**: `assets/sprite-boss-bamboo.png`(흑마 도인 v2 4포즈) · `assets/sprite-basic-swing.png`(기본 도복 휘두르기 4프레임) · 무기 아이콘 12장 `wpn-tagubong`·`wpn-ohodanmundo`·`wpn-bingsimssanghwan`·`wpn-baekubuchae`·`wpn-bangcheonhwageuk`·`wpn-geomungo`·`wpn-swaegeom`·`wpn-pangwanpil`·`wpn-cheolchu`·`wpn-singyeonggung`·`wpn-wollyun`·`wpn-bido`
- **v3-5 신규 10장**: 무기 아이콘 `wpn-slin`·`wpn-emei`·`wpn-kunlun`·`wpn-cheongseong`·`wpn-jeomchang`·`wpn-kongdong`·`wpn-jongnam`·`wpn-sonlimgwon`·`wpn-sonlimgak`·`wpn-sonlimjang`(256×256 RGBA 투명) → 무기 아이콘 **34장**
- **v3-6 교체 34장**: `wpn-*.png` 34장 전부 새 바이트(파일명·개수 불변, 256×256 RGBA · `alpha==0` RGB 0 · 테두리 alpha 0 · 긴 변 여백 8~11px)
- `assets/` **61파일** = 사용 이미지 **57** + 미사용 4
- `sw.js` **PRECACHE 63**항목 = 문서 3 + 아이콘 3 + 자산 이미지 **57장**(배경 3 + 영웅 9 + 4포즈 적/보스 6 + 방패병 시트 1 + 휘두르기 1 + VFX 2 + 무기 아이콘 34 + 타이틀 키아트 1) · 미사용 4장(ref 3 + `sprite-enemies-2`)
- `assets/outfits-ref.png`(복장)·`assets/weapons-ref.png`(HANDOFF-008 무기 10종)·`assets/enemies-ref.png`(HANDOFF-009 적·보스 6종) — 디자인 참고용, 앱에서 불러오지 않음(프리캐시 ❌)
- `tools/make_icons.mjs` — 아이콘 생성 (`node tools/make_icons.mjs`)
- `tests/verify-v3-6.js` — Playwright 검증: `node tests/verify-v3-6.js ../_qa/shots/sh-stickman-v3-6`
- `tests/baseline-v3-6.json` — v3-6 기준 해시(복장 9종 스프라이트·무기 그림·적/보스 그림 + **무기 아이콘 34종 렌더 해시 `icons`**). 그림을 일부러 바꾸면 `node tests/verify-v3-6.js <폴더> --baseline-v3` 로 다시 측정해 커밋합니다. `tests/baseline-v3-5.json`·`tests/baseline-v3-4.json`·`tests/baseline-v3-3.json`·`tests/baseline-v3-2.json`·`v3-1`·`v3-0` 은 이전 시점 증거로 남겨 둡니다.

## 새 아트 투입 방법 — v3-1 에서 채워지고 v3-2 2차 시트·배경, v3-3 4포즈 적 5종·무기 아이콘·VFX 4종·타이틀 키아트, v3-4 흑마 도인 4포즈·basic 휘두르기 4프레임·무기 아이콘 24종, v3-5 무기 아이콘 34종(전 무기), v3-6 아이콘 34종 재전처리·대형화까지 투입

`index.html` 의 스프라이트 슬롯 표 4개(`SPRITE_OUTFITS`·`SPRITE_ENEMIES`·`SPRITE_VFX`·`SPRITE_SWING`)가 채워져 있습니다(정본 수치: [`TASK.md`](TASK.md) §7, 이전 [`TASK-v3-1-done.md`](TASK-v3-1-done.md) §2~§4). 배경은 `BG_SRC`(테마 → PNG) 표 하나로 바꿉니다.

| 표 | 키 | 파일 | 비고 |
|---|---|---|---|
| `SPRITE_OUTFITS` (9/9) | `cheonma`·`wukong`·`arthur`·`basic`·`huashan`·`shaolin`·`lancelot`·`lionheart`·`gilgamesh` | `sprite-<id>.png` (화산파만 `sprite-hwasan.png`) | 4포즈 `idle`·`run`·`attack`·`musou` · `idleH`/`bottomY`/`cx` 실측 → 월드 키 84px |
| `SPRITE_ENEMIES` (7) | `soldier`·`spear`·`archer`·`iron`·`dragon`·`bamboo` (4포즈 6종) / `shield` | `sprite-enemy-*.png`·`sprite-boss-*.png` / `sprite-enemies-1.png` | 4포즈 5종은 칸마다 다른 포즈 — `enemySpritePose`: 이동 run · 예고 attack · 공격 직후(`lungeT`)·보스 패턴 직후(`musouT` 0.45초) musou · 그 외 idle. shield·bamboo 는 단일 칸 |
| `SPRITE_VFX` (9) | `skill1`·`skill2`·`skill3`·`musou`·`musou-finish` · `vfx-dragon`·`vfx-tiger`·`vfx-tang`·`vfx-taiji` | `vfx-skills-musou.png` · `vfx-murim-musou.png` | `VFX_THEME` 으로 slin·greatsword·huashan·wudang 의 기술3·무쌍 시작에 고화질 4종 · taiji 만 `source-over` |
| `SPRITE_SWING` (1) | `basic` — `windup`·`horiz`·`vert`·`thrust` | `sprite-basic-swing.png` | v3-4: basic 복장 연타 공격 프레임만 대신(예비 → 1타 횡·2타 종·3타 찌르기) · `idleH 263`(머리 지름을 정본 idle 과 맞춘 값 — 428 을 쓰면 0.61배로 작아짐) · `swingFrameFor(outfit, step, phase)` |
| `WEAPON_ICON (34)` | huashan·cheonma·cheongryongdo·yeouibong·nunchaku·wudang·knightsword·arondight·greatsword·rapier·ea·battleaxe + v3-4 tagubong·ohodanmundo·bingsimssanghwan·baekubuchae·bangcheonhwageuk·geomungo·swaegeom·pangwanpil·cheolchu·singyeonggung·wollyun·bido + v3-5 slin·emei·kunlun·cheongseong·jeomchang·kongdong·jongnam·sonlimgwon·sonlimgak·sonlimjang | `wpn-<id>.png` | 상점·무기 카드·무기 데모 `drawWeaponVisual` — 34/34 전 무기 PNG, 벡터 `drawWeaponIcon` 은 로드 전/실패 시 폴백 |

**흑마 도인 4포즈(#32)가 오면**: `SPRITE_ENEMIES.bamboo` 의 `src`·`idleH`·`frames` 4칸만 새 시트 실측값으로 바꾸고 `sw.js` `PRECACHE` 에 한 줄 추가하면 됩니다 — `enemySpritePose` 가 이미 4포즈를 넘겨요(코드 추가 0). **무기 아이콘을 더 넣을 때**: `assets/wpn-<id>.png`(256×256 투명) + `WEAPON_ICON` 한 줄 + `PRECACHE` 한 줄.

새 시트를 더 넣을 때:
1. PNG 를 `assets/` 에 넣고(1024×1024 2×2, 배경 alpha 0), 위 표에 한 줄 추가합니다 — `idleH`(뿔·무기 제외 머리 위~부츠 바닥)·`bottomY`(칸 안 발바닥 행)·`cx`(칸 안 몸 중심 x)는 alpha 픽셀 실측값.
2. `sw.js` `PRECACHE` 에 한 줄 추가하고 `APP_VER`·`CACHE_NAME` 을 함께 올립니다. 같은 시트를 여러 키가 써도 이미지는 1번만 받습니다.
3. 없는/실패한 슬롯은 자동으로 기존 절차 그림으로 그려집니다. 런타임 점검: `__game.addSpriteSlot(kind,key,def)`·`__game.removeSpriteSlot`·`__game.spriteSlots()`.
4. 기본 복장은 `basic`(v3-3 보스 확정) — 무기 → 복장 자동 매칭표는 `WEAPON_OUTFIT`(없으면 basic).

## 업데이트 방법

HTML을 바꾸면 `APP_VER`(`v3-6` → `v3-7`)와 `sw.js` `CACHE_NAME`(`sh-stickman-v3-6` → `sh-stickman-v3-7`)을 함께 올립니다.
