# REPORT — TASK 001 · 졸라맨 무쌍 `v1-0`

## 1. 요약
- 단일 `index.html`(인라인 CSS·JS, Canvas 2D, WebAudio 합성) 위에 **무기 18종 전부**가 고르기 → 콤보 3타 → 강공격 → 무쌍 난무(컷인 포함)까지 각자의 색·실루엣·궤적·VFX·SFX로 돌아가는 2D 액션 PWA를 만들었습니다.
- 3스테이지 × 웨이브 3 + 보스 3종(대나무 도깨비 대장·철갑 대장군·흑룡 대마왕), 적 4종, 난이도 3단(기본 **수호 쉬움**), 별·해금 저장(`stickmanMusou_v1`), 오프라인 PWA(`sw.js` 5대 규칙, 아이콘 3장)를 갖췄습니다.
- `tests/verify-v1-0.js`(Playwright 실브라우저)로 TASK §13 항목을 실측했고 결과는 **PASS 37 / FAIL 0**입니다. 폰 세로·폰 가로·태블릿 3뷰포트에서 `console.error`·`pageerror` 0건, 외부 요청 0건이었습니다.
- TASK §1~§16은 모두 구현했습니다. 실기기(갤럭시 탭·폰)의 60fps는 이 환경에서 확인하지 못했습니다(§7).

## 2. 요청 대응표
| TASK.md 항목 | 결과 | 상태 |
|---|---|---|
| §0 다섯 줄(18종·60분 수직 슬라이스·안전 톤·단일 오리진·검증) | 18종 전부 작동, 마일스톤 커밋, 별·먼지 KO, http(s) 0, 검증 PASS 37/0 | 완료 |
| §1 화면 흐름·상태 머신 | `title`→`weapons`→`stages`→`play`, 모달 `#mdResult/#mdPause/#mdHelp/#mdSettings/#mdInstall`, `show()`/`openModal()`/`closeModal()`, `G.phase` intro→wave→waveClear→bossIntro→boss→clear/down, 일시정지 중에도 rAF는 계속 | 완료 |
| §1 `#wDemo` 미니 엔진 | 게임과 **같은 엔진의 두 번째 월드**(`DEMO`)에서 허수아비 3개를 실제로 때림. 2.4초마다 자동 콤보, `휘두르기`는 콤보 3타→강공격→무쌍(컷인) 약 5초 쇼케이스. fxLog·sfxLog에 `w=무기id`로 기록 | 완료 |
| §2 조작 | D-pad(기본)·조이스틱 토글(`#padTgl`, 저장), 포인터 ID별 추적(멀티터치), 오른손 4버튼 `pointerdown` 즉시 반응, 예비 입력 버퍼(공격 0.2초·대시 0.12초), 자동 조준 260px, 키보드 WASD/방향키·J/K/L/Space/Esc·P. 키와 터치 모두 `pressAtk/pressHeavy/pressDash/pressMusou` 호출 | 완료 |
| §3 전투 규칙 | 이동 240px/s, HP 100(하트 5칸), 피격 8/12/16 + 무적 1.2초 + 히트스톱 60ms + 60px 밀침. 콤보 판정 35%, 연결 50%, comboGrace 0.45초, 데미지 `round(10×power)`(3타 ×1.5), 강공격 `round(22×power×배율)`, 대시 0.16초·620px/s, 무쌍 게이지 0.8/1.5/2 × gaugeGain, 컷인 0.65초(적 0.35배 슬로), 무쌍 중 무적, 마지막 타 ×2.5·반경 1.25배·히트스톱 160ms·흔들림 14 | 완료 |
| §3-6 적 4종·KO | 졸병·창병·방패병(정면 ×0.25, 강공격에 가드 파괴 1.5초)·활병(220~300 거리 유지, 별 화살 340px/s). 예고 부채/직사각형/원 + 흰 깜빡임 + 「!」, 쉬움은 예고 ×1.3. KO는 흰 번쩍 → 노란 별 5~8개 + 반짝이 + 회색 먼지 3~4개. 생존 상한 36, 엔티티 풀 48 | 완료 |
| §4 데이터 스키마 | `WEAPONS` 18항목에 정본 키 전부, `combo` 3타, `heavy.kind` 12종 프리미티브, `musou.steps`(중심 더미 총 히트 = musouHits), `drawWeapon(ctx,id,hx,hy,angle,len,swingT)`·`drawStickman(ctx,pose,t,colors,weaponId)`·`drawWeaponIcon(ctx,id,size)` | 완료 |
| §5 무기 18종 명세 | 아래 §3 실측 표. 색 hex·이름·수치는 정본 그대로이며 S2가 대조했습니다 | 완료 |
| §6 스테이지·보스·난이도·별 | 3스테이지(월드 크기·웨이브 구성·par 정본), 보스 패턴(돌진/충격파/소환 · 방패 가드/회전 2바퀴/창 3개 · 숨결/운석 5개/분신 2체/돌진 3연), 66%·33% 페이즈, 난이도 표 그대로, 별 = 클리어 + 피격 ≤3 + par 이내, 해금 | 완료 |
| §7 저장 | `stickmanMusou_v1`, 정본 스키마, `loadSave()` 병합·보정(깨진 JSON, `{}`, `null`, 배열, 이상값), `writeSave()` try/catch | 완료 |
| §8 UI·HUD·배지 | 하트 5칸(부분 채움), 스테이지명, `#hudWave`, `#bossBar`(66/33 눈금), `#hudCombo`(10 이상 주황), `#btnPause` 52px, `#verBadge`/`#verBadgePlay` v1-0, 무쌍 링(conic-gradient `--g`), 강공격 쿨 링, 설치 버튼과 삼성 인터넷 안내 | 완료 |
| §9 연출·렌더·성능 | DPR ≤2, 긴 변 ≤1400, 고정 스텝 1/60(dt 상한 33ms), 파티클 풀 400(링 버퍼), 엔티티 풀, 배경은 스테이지마다 오프스크린 1장(캐시), y 정렬, 3겹 붓질 호(끝이 가늘어짐), 컷인 렌더러(딤 0.55, 밴드 −18°, 높이 34%), `G.timeScale` | 완료 |
| §10 PWA·배포 | 상대 경로만 사용, manifest 정본 필드, `sw.js` 5대 규칙(항목별 fetch+put, unredirect, ignoreSearch, HTML network-first 3초 + 오프라인 카드, activate 정리+claim), `CACHE_NAME='sh-stickman-v1-0'` | 완료 |
| §11 파일 구조 | 권장 구조 그대로(`js/` 분리 없음) | 완료 |
| §12 `window.__game` | 정본 이름 전부 노출 + 보조 `setSpawn`, `clearEnts`, `actLog`, `DEMO`, `releaseAll` | 완료 |
| §13 검증 체크리스트 | `tests/verify-v1-0.js` S1~S4, L1~L7, W1~W6, I1~I5, G1~G7, P1~P5 + 스크린샷 → PASS 37 / FAIL 0 | 완료 |
| §14 REPORT·PROPOSALS | 이 문서와 `PROPOSALS.md` | 완료 |
| §15 하지 말 것 | main push 없음, 외부 요청 없음, 정본 값 그대로, TASK.md 수정 없음, 스크린샷은 저장소 밖에 저장 | 완료 |
| §16 마무리 확인 | FAIL 0, 스크린샷 직접 확인, `git status` 깨끗, 브랜치 `claude/task-76e7f21` | 완료 |

## 3. 무기 18종 실측 표
측정 조건: 태블릿 1024×768, 스테이지 1, 쉬움, `setAuto(false)` + `step()`.
- 콤보: 더미를 앞 60px에 두고 `tapAttack`+`step(0.5)`를 3번 반복했을 때 증가한 hits입니다.
- 강공격: 첫 발동에서 더미가 맞은 횟수입니다. 다단 기술은 틱마다 1히트로 셉니다.
- 무쌍: 더미를 옆 20px에 둔 히트 수 / 정본 타수입니다.
- 데모 fx/sfx: 휘두르기 쇼케이스 한 번 동안 쌓인 `w===id` 기록 수입니다.
- SFX id는 무기마다 `swing`·`hit`·`heavy`·`musou`·`musouHit`·`musouEnd`이고, 무당·기사검은 `parry`가 더 있습니다. 같은 id라도 무기별 `sfx` 데이터(주파수·Q·피치 벤드·타격 음색)로 소리가 달라집니다.

| 무기 id | 선택 | 콤보 3타 | 강공격 hits | 무쌍 난무 | 잉크 hex | VFX 특징 (fxLog type:tag 종류 수) | 타격 음색 / 데모 fx·sfx |
|---|---|---|---|---|---|---|---|
| slin | ✅ | 3 | 2 (부채꼴+연꽃 링) | 24/24 | `#FFE066` | 금빛 붓 호, 연꽃 법륜, 꽃잎 링 8장 (13) | bell · 135/36 |
| wudang | ✅ | 3 | 2 (흘려 반격 뒤 S자 2단) | 20/20 | `#7FF6E6` | 음양 이중 원호, 회전 태극 (12) | bell(유리) + 피치 벤드 · 116/30 |
| huashan | ✅ | 3 | 4 (꽃잎 회오리 4틱) | 24/24 | `#FF6FA8` | 꽃잎 파티클, 매화 5장 개화 (11) | 고음 bell · 152/36 |
| emei | ✅ | 3 | 1 (초승달 투사체 관통) | 18/18 | `#C9A6FF` | 초승달 2겹, 8자 궤적, 만월 (12) | metal '챙' · 108/27 |
| kunlun | ✅ | 3 | 1 (용 검기 돌진) | 20/20 | `#5FE0FF` | 구름 소용돌이, 용 나선, 용머리 (12) | thud + 용울음 글라이드 · 110/31 |
| cheongseong | ✅ | 3 | 3 (잎 회오리 3틱) | 30/30 | `#C7FF6B` | 잎사귀 잔상, 바람 기둥 (11) | wood '톡톡' · 166/41 |
| jeomchang | ✅ | 3 | 1 (직선 섬광 280) | 16/16 | `#CFE8FF` | 직선 섬광, 4방 섬광, 제비 6마리 (11) | metal + zap · 106/25 |
| kongdong | ✅ | 3 | 1 + 복마 균열 표식 | 12/12 | `#C240FF` | X 십자 참격, 방사 균열 8갈래 (15) | growl '쾅' · 117/21 |
| jongnam | ✅ | 3 | 2 (별똥 3지점 낙하) | 22/22 | `#6FA8FF` | 별 낙하, 북두칠성, 별 폭발 (14) | bell + 우주 웅웅 · 135/33 |
| cheongryongdo | ✅ | 3 | 2 (반월 160°+붓 링) | 16/16 | `#FF6B35` | 굵은 붓질 호, 먹물·불티, 용머리 참격 (14) | thud '쿵' · 120/26 |
| sonlimgwon | ✅ | 3 | 2 (땅 울림 링+장풍) | 40/40 | `#FFE08A` | 충격파 링 3중, 기공 구체, 주먹 잔상 (13) | punch '퍽' · 198/52 |
| sonlimgak | ✅ | 3 | 2 (돌진 날아차기+착지 링) | 28/28 | `#8FD3FF` | 발꿈치 초승달, 바람 고리 8겹 (15) | punch '팟' + wind · 189/40 |
| yeouibong | ✅ | 3 | 1 (봉 240px 연장) | 20/20 | `#FFF2A8` | 봉 잔상, 근두운 분신 4명 (14) | boing '뿅' · 121/29 |
| greatsword | ✅ | 3 | 1 (충격파 170 + 균열 3방향) | 10/10 | `#E6F0FF` | 흙먼지, 강철 잔상, 방사 균열 (15) | 저음 thud · 110/19 |
| knightsword | ✅ | 3 | 1 (방패 패링 뒤 돌진) | 16/16 | `#8FC2FF` | 성광 십자 4연, 방패 링, 기사의 검 (13) | metal + choir 코드 · 104/27 |
| rapier | ✅ | 3 | 10 (후퇴 80px 후 10연타) | 30/30 | `#C8FFF0` | 바늘 섬광 다발, 잔상 10개, 십자 반짝 (13) | ping '핑' · 138/48 |
| nunchaku | ✅ | 3 | 6 (머리 위 회전 5틱+내려치기) | 36/36 | `#FFE97A` | 원형 잔상 고리, 점선 사슬, 불꽃 (14) | wood '딱' + crackle · 223/50 |
| battleaxe | ✅ | 3 | 3 (360° 2바퀴+충격파) | 14/14 | `#FF7A33` | 금속·불 회전 궤적, 용암 균열 (14) | chop '썩' + fire · 139/25 |

- W5: 서명 18개(ink·강공격/무쌍 fxTypes·강공격명·무쌍명)가 모두 다르고, fxTypes 조합 18개도 모두 다릅니다(무기당 최소 11종).
- W6 고유 동작 실측:
  - 무당 흘려 반격: hp 그대로, 적 stun 0.87, 「흘려냈다!」
  - 기사 패링: hp 그대로, stun 0.87
  - 공동 복마 표식: mark 3초가 붙고, 다음 1타 하락량이 34.25(평소 13 → ×1.25 + 폭발 18)이며 이후 mark는 0
  - 레이피어: 뒤로 정확히 80px, 10연타
- 원자료: `../_qa/shots/sh-stickman/weapon-measure.json`

## 4. 검증 표
실행 명령:
```
node tools/make_icons.mjs
node tests/verify-v1-0.js ../_qa/shots/sh-stickman      # → PASS 37 / FAIL 0 (약 25초)
```

| 항목 | 결과 |
|---|---|
| S1 http(s):// | index.html 0 · sw.js 0 · manifest 0 |
| S2 WEAPONS 정본 | 18종, id·이름·heavy.name·musou.name·ink 모두 유일, cat {cn:13, west:3, special:2}, stats 7키가 §5-1과 정확히 일치, heavy.cd·musou.hits·musou.dur 일치, 3타 시간 합 = comboTime |
| S3 문서 구조 | CACHE_NAME·APP_VER·manifest 링크·`register('./sw.js')`·SW 규칙 문자열·아이콘 PNG 매직넘버와 크기 192/512/180 |
| S4 화면 텍스트 | 탭 「중국 무협」「서양 소드마스터」「특수 무기」, 18개 이름 모두 표시 |
| L1 console.error / pageerror | 0 / 0 (3뷰포트 + PWA 컨텍스트 전 과정) |
| L2 외부 요청 | 0 |
| L3 무스크롤 | 폰 세로·폰 가로·태블릿 × 타이틀·무기·스테이지·플레이 모두 scroll 0 |
| L4 버튼·겹침 (폰 390×844) | 연타 96 · 강공격 78 · 대시 68 · 무쌍 86, 교차 0, 뷰포트 안, elementFromPoint 정상 |
| L4b 태블릿 1024×768 | 112 · 90 · 78 · 100, 교차 0 |
| L7 폰 가로 844×390 | 84 · 68 · 60 · 74, 캔버스 전체, 교차 0 |
| L5 버전 배지 | `#verBadge`·`#verBadgePlay` = v1-0 |
| L6 미리보기 | 카드 클릭 → `#wName` 「운룡검법」, 120ms 사이 픽셀 변화 206, 단색 아님 |
| W1~W6 | 18/18 전부 PASS (§3) |
| I1 D-pad | 4방향 각각 0.3초에 정확히 72px, pointerup 뒤 정지 |
| I2 멀티터치 | D-pad(id 11) + 연타(id 12) → 이동 42px + 공격 동시 |
| I3 키보드 | D 72px · J · K · L · Space · Esc 일시정지·재개 |
| I4 조이스틱 | 전환·표시, 오른쪽 40px → 50px 이동, 새로고침 후에도 유지, D-pad로 되돌림 |
| I5 대시 | 0.16초에 103px, 잔상 3, 무적 중 피격 0 |
| G1 흐름 | intro → wave → 40초 동안 적 ≤ 36 → 웨이브 1·2·3 → bossIntro → boss, 「대나무 도깨비 대장」 바 표시 |
| G2 클리어·저장 | 결과 「스테이지 클리어!」, 별 2, unlocked 2, 새로고침 후에도 유지 |
| G3 스테이지 2·3 | 「철갑 대장군」「흑룡 대마왕」 도달·격파, 「모든 스테이지 클리어! 🎉 대무쌍 달성!」 |
| G4 난이도 | dmg 8/12/16, 졸병 hpMax 21/28/39, 설정에서 도전 저장·적용 |
| G5 패배 | down → 「앗! 쓰러졌어요」 → 다시 도전 → 재시작. 화면·무기 문구에서 「사망·죽·피(단독)·유혈·시체」 0건 |
| G6 저장 호환 | `{bad`·`{}`·옛 필드·이상값·`null`·배열 6/6 기본값 보정, 오류 0 |
| G7 성능 | `bench(600)` 평균 update **0.011ms** (기준 ≤ 5ms). 참고: 적 36 + 파티클 400 + 공격·무쌍 중 `step(1/60)`(update + render) 평균 **9.0ms**, 최대 244ms(첫 프레임 1회 튐). 헤드리스 rAF 120프레임 **60fps** |
| P1 프리캐시 | `./`·index.html·manifest·아이콘 3장 = 6항목 |
| P2 오프라인 S1 | 오프라인 새로고침 → 타이틀 정상, 새 오류 0 |
| P3 오프라인 S2 | 캐시를 비우고 오프라인 → 밝은 크림색 카드 「오프라인 상태예요 · 졸라맨 무쌍」 + 「🔄 다시 시도」 |
| P4 network-first | 서버 HTML에 표시 문자열을 넣은 뒤 온라인 재접속 → 새 HTML 반영 |
| P5 설치 | `#btnInstall` 탭 → `#mdInstall` 안내 |

## 5. 변경 파일 · 커밋
- 생성: `index.html`, `sw.js`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `tools/make_icons.mjs`, `tests/verify-v1-0.js`, `REPORT.md`, `PROPOSALS.md`
- 수정: `README.md`(상태 줄만)
- 커밋:
  - `0167283` TASK 001: 코어 루프·무기 18종 콤보·강공격·무쌍·스테이지 3·보스 3·화면·PWA v1-0
  - `a17a86a` TASK 001: 검증 스크립트·HUD/컷인/가로 레이아웃 다듬기·SW 내비게이션 fetch 수정
  - (이 REPORT를 담은 마지막 커밋) TASK 001: 검증·REPORT·PROPOSALS

## 6. 스크린샷 (저장소 밖: `D:\pickle-junior\_qa\shots\sh-stickman\`)
모두 픽셀 분산 > 0이고, 직접 열어 확인했습니다.
- `title-phone.png` / `title-tablet.png` / `title-landscape.png`: 붓글씨풍 로고, 숨 쉬며 가끔 베는 졸라맨, 큰 버튼 4개, 오른쪽 아래 v1-0
- `weapons-cn-tablet.png` · `weapons-west-tablet.png` · `weapons-special-tablet.png` · `weapons-phone.png` · `weapons-landscape.png`: 탭 3개, Canvas로 그린 무기 카드(색 테두리, 태그 「구대문파 검 / 무협 체술·병장기 / 보너스」, 「고른 무기」 표시), 상세·스탯 막대·미리보기·버튼. 글자 잘림 없음
- `demo-<id>.png` ×18과 `demo-sheet.png`(6×3): 강공격 순간. 연꽃·태극·꽃잎·초승달·청록 용·잎 회오리·섬광·X 참격·별똥·붓 반월·기공 구체·날아차기·봉 연장·충격파·방패 돌진·바늘 다발·머리 위 회전·용암 회전이 각자 다른 모양과 색으로 보입니다
- `play-phone.png` · `play-tablet.png` · `play-boss-tablet.png` · `landscape-844x390.png`: 전투 중 HUD(하트·웨이브·연타)와 버튼이 겹치지 않음, 보스 체력 바(66/33 눈금), 밝은 대나무 숲 배경
- `musou-cutin-phone-{slin,huashan,greatsword,rapier,battleaxe,yeouibong}.png`: 딤 + 무기 색 대각선 밴드 + 「무기명 · 검법」 / 큰 무쌍 이름 / 「무쌍 난무!」 + 무기 실루엣과 졸라맨. `musou-run-phone-*.png`는 난무 중 장면
- `result-phone.png`: 「스테이지 클리어!」, 별 3개, 「새 스테이지 열림!」, 다음·다시·무기 바꾸기
- `stages-phone.png` / `stages-landscape.png` / `stages-tablet.png`: 썸네일(주인공 vs 보스), 잠금 🔒, 별 ☆, 난이도 세그먼트
- `offline-card.png`: 밝은 오프라인 카드
- 유혈·붉은 피 표현은 없습니다. 적은 흰 번쩍 → 노란 별·먼지로 사라집니다

## 7. 미확인 · 한계
- **실기기 60fps 미확인**: 헤드리스 Chromium(소프트웨어 렌더)에서 update 0.011ms, 프레임(update + render) 평균 9ms, rAF 60fps까지만 쟀습니다. 갤럭시 탭 S8·폰 실측은 이 환경에서 할 수 없었습니다.
- **소리 미확인**: WebAudio 합성은 코드와 `sfxLog` 기록(무기별 ≥19건)으로만 확인했습니다. 실제 음색은 사람 귀로 들어 봐야 합니다(헤드리스는 무음).
- **설치 프롬프트 미확인**: `beforeinstallprompt`는 헤드리스에서 발생하지 않아, 이벤트가 없을 때의 안내 모달 경로만 검증했습니다.
- **밸런스 미확인**: 수호 쉬움 난이도에서 실제 6세가 끝까지 깰 수 있는지는 실기기 놀이 관찰이 필요합니다. 웨이브·보스 진행 검증은 `killAll()`을 써서 빠르게 돌렸습니다.

설계 결정(이유):
- `#wDemo`는 별도 렌더러가 아니라 **게임 월드 객체를 하나 더 만든 것**(`DEMO`)입니다. "실제 게임 엔진의 미니 버전" 요구를 그대로 만족하고, 같은 VFX·SFX·로그 경로를 탑니다.
- 무쌍 타수를 정확히 맞추려고 `musou.segs`(가중치)에서 `steps`·`tickList`를 빌드 때 계산합니다. 마지막 1타는 항상 폭발(×2.5, 반경 1.25배)입니다. 무쌍 틱에는 히트스톱을 걸지 않아(마지막만 160ms) 시간이 밀리지 않습니다.
- 공동 복마 표식 폭발은 피해만 주고 `hits`는 세지 않습니다. 무쌍·콤보 타수 검사가 표식 때문에 흔들리지 않게 하려는 것입니다.
- 무당·기사검의 강공격은 "자세(패링 창 0.35/0.30초) → 베기/돌진" 순서로 만들었습니다. 넉백으로 공격자가 밀려나 패링이 빗나가는 일을 막기 위해서입니다.
- 플레이어 무적 깜빡임은 숨기지 않고 반투명(35%)으로 그립니다. 처음에는 프레임을 건너뛰었더니 스크린샷과 실제 화면에서 졸라맨이 사라져 보여서 고쳤습니다.
- 폰 세로(≤600px)에서는 웨이브·보스 바를 오른쪽 일시정지 버튼 아래로 옮겨 하트와 겹치지 않게 했습니다.

## 8. 남은 결정 사항 (한 실장)
- 브랜치 `claude/task-76e7f21`를 검수한 뒤 `main`에 병합하고 GitHub Pages에 배포해 주세요. 저는 push하지 않았습니다(자동워커가 이 브랜치만 push합니다).
- 실기기(탭 S8·폰)에서 60fps·소리·조작감·쉬움 난이도 체감을 확인해 주세요.
- 최종 카툰 아이콘으로 교체할지 정해 주세요. 지금 아이콘은 `tools/make_icons.mjs`로 만든 벡터풍입니다.
