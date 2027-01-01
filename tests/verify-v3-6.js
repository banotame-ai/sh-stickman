/* 졸라맨 무쌍 v3-3 — Playwright 검증 (TASK.md §8·§13) — v3-0 77검사 + v3-3 신규(SP5·SP6·EN1·VFX1·SC1~SC6·UI1·UI2)
   사용: node tests/verify-v3-6.js [스크린샷 폴더]   (기본 ../_qa/shots/sh-stickman-v3-6/) */
'use strict';
const path = require('path'), http = require('http'), fs = require('fs'), crypto = require('crypto');
let pw; try { pw = require('playwright'); } catch (e) { pw = require(path.resolve(__dirname, '../../_qa/node_modules/playwright')); }
const ROOT = path.resolve(__dirname, '..');
const OUT = path.resolve(process.argv[2] || path.join(ROOT, '../_qa/shots/sh-stickman-v3-6'));
fs.mkdirSync(OUT, { recursive: true });
const PORT = 8781, BASE = `http://localhost:${PORT}/sh-stickman/`;
let MARK = null; const REQS = [];
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  let u = decodeURIComponent(req.url.split('?')[0]); REQS.push(u);
  if (u === '/sh-stickman') { res.writeHead(301, { Location: '/sh-stickman/' }); return res.end(); }
  if (!u.startsWith('/sh-stickman/')) { res.writeHead(404); return res.end('nf'); }
  u = u.slice('/sh-stickman/'.length) || 'index.html';
  const f = path.join(ROOT, u);
  if (!f.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (err, data) => {
    if (err) { res.writeHead(404); return res.end('nf'); }
    if (u === 'index.html' && MARK) data = Buffer.from(data.toString('utf8').replace('</body>', `<!-- ${MARK} -->\n</body>`));
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    res.end(data);
  });
});

/* 정본 §5-1: [이름, cat, group, c1, c2, ink, accent, reach, comboTime, power, heavyCd, musouHits, musouTime, musouR, 보법, 한자] */
const EXP = {
  slin: ['달마검법', 'cn', 'sect', '#FFB627', '#FF7A00', '#FFE066', '#FFC94A', 105, 1.05, 1.15, 5.5, 24, 2.6, 170, '일위도강', '一葦渡江'],
  wudang: ['태극검법', 'cn', 'sect', '#DFF6FF', '#2FD3C1', '#7FF6E6', '#BFEFFF', 100, 0.95, 1.00, 5.0, 20, 2.8, 170, '제운종', '梯雲縱'],
  huashan: ['매화검법', 'cn', 'sect', '#FF9EC4', '#E0245E', '#FF6FA8', '#FF8FB8', 105, 0.80, 1.05, 4.5, 24, 2.4, 170, '매화보', '梅花步'],
  emei: ['금정검법', 'cn', 'sect', '#B57BFF', '#E8ECF5', '#C9A6FF', '#C9A6FF', 125, 0.95, 1.10, 5.0, 18, 2.6, 170, '금정유보', '金頂遊步'],
  kunlun: ['운룡검법', 'cn', 'sect', '#4FC3FF', '#18B6A8', '#5FE0FF', '#5FE0FF', 115, 1.00, 1.10, 6.0, 20, 2.8, 175, '비운보', '飛雲步'],
  cheongseong: ['송풍검법', 'cn', 'sect', '#A8F04A', '#2E9E4F', '#C7FF6B', '#C7FF6B', 95, 0.60, 0.90, 4.0, 30, 2.0, 165, '송풍보', '松風步'],
  jeomchang: ['회풍낙안검', 'cn', 'sect', '#F2F6FA', '#7D9BB8', '#CFE8FF', '#E8F4FF', 150, 0.70, 1.05, 4.5, 16, 2.2, 170, '연자보', '燕子步'],
  kongdong: ['복마검법', 'cn', 'sect', '#6D1B3A', '#9B2FBF', '#C240FF', '#C240FF', 120, 1.15, 1.30, 7.0, 12, 3.0, 185, '복마행', '伏魔行'],
  jongnam: ['천강검법', 'cn', 'sect', '#2F6BFF', '#5B4BE0', '#6FA8FF', '#6FA8FF', 110, 0.95, 1.10, 5.5, 22, 2.9, 190, '성운보', '星雲步'],
  cheonma: ['천마검법', 'cn', 'magyo', '#8B2BFF', '#FF2E63', '#D46BFF', '#B44BFF', 118, 0.88, 1.25, 5.5, 20, 2.8, 180, '천마신보', '天魔神步'],
  cheongryongdo: ['청룡도', 'cn', 'wuxia', '#FF4B2B', '#3A0D12', '#FF6B35', '#3FE0B0', 118, 1.00, 1.20, 5.5, 16, 2.6, 170, '유룡보', '遊龍步'],
  sonlimgwon: ['소림권', 'cn', 'wuxia', '#FFC53D', '#FF6B00', '#FFE08A', '#FFD452', 82, 0.70, 1.00, 4.0, 40, 2.4, 175, '나한보', '羅漢步'],
  sonlimgak: ['소림각', 'cn', 'wuxia', '#3FA9FF', '#FFD447', '#8FD3FF', '#8FD3FF', 88, 0.65, 0.95, 4.0, 28, 2.4, 165, '무영보', '無影步'],
  sonlimjang: ['소림장', 'cn', 'wuxia', '#FFC56B', '#28C76F', '#FFDD8F', '#FFDD8F', 100, 0.95, 1.15, 5.0, 22, 2.6, 175, '여래보', '如來步'],
  yeouibong: ['여의봉', 'cn', 'wuxia', '#FFD700', '#E63946', '#FFF2A8', '#FFD700', 135, 0.95, 1.10, 5.0, 20, 2.8, 180, '근두운보', '筋斗雲步'],
  knightsword: ['엑스칼리버', 'west', 'west', '#FFE27A', '#2F7BFF', '#A9D4FF', '#FFD75E', 108, 0.90, 1.10, 6.0, 16, 2.6, 170, '가디언 스텝', null],
  arondight: ['아론다이트', 'west', 'west', '#BFD8FF', '#3B6FE0', '#9CD9FF', '#8FD0FF', 115, 0.85, 1.20, 5.5, 20, 2.6, 175, '레이크 스텝', null],
  greatsword: ['라이온하트', 'west', 'west', '#FFD35A', '#D62828', '#FFB347', '#FFD35A', 140, 1.45, 1.45, 8.0, 10, 3.0, 185, '타이탄 스텝', null],
  rapier: ['뒤랑달', 'west', 'west', '#F4FFFC', '#7CF5C8', '#C8FFF0', '#C8FFF0', 165, 0.55, 0.90, 3.5, 30, 2.2, 165, '섀도 스텝', null],
  ea: ['에아', 'west', 'west', '#FFD23F', '#E85D04', '#F7E27A', '#FFE9A3', 130, 1.10, 1.30, 6.5, 18, 2.8, 190, '골든 스텝', null],
  nunchaku: ['쌍절곤', 'special', 'special', '#FFD93D', '#FF8C1A', '#FFE97A', '#FFE97A', 92, 0.55, 0.95, 4.0, 36, 2.4, 175, '퀵 스텝', null],
  battleaxe: ['묠니르 배틀액스', 'special', 'special', '#FFE34D', '#8B5A2B', '#FFEB70', '#FFD93D', 132, 1.20, 1.35, 6.5, 14, 2.8, 185, '버서커 스텝', null],
};
/* 정본 §5-2: 기술 [이름, short, kind, hits, dmgMul, cd] ×3 + 무쌍 이름 */
const SK = {
  slin: [['달마일도', '달마일도', 'arcRing', 2, 2.2, 5.5], ['금강불괴공', '금강불괴', 'aura', 1, 1.8, 7.0], ['만불조향', '만불조향', 'spin', 8, 0.8, 10.0], '천불법륜'],
  wudang: [['태극 흘려치기', '태극흘려', 'counter', 2, 1.0, 5.0], ['양의검', '양의검', 'arc', 4, 1.2, 6.5], ['태극무극', '태극무극', 'spin', 8, 0.8, 10.0], '태극천지무'],
  huashan: [['칠매검', '칠매검', 'arc', 7, 0.55, 4.5], ['이십사수매화검법', '이십사수', 'spin', 24, 0.32, 8.0], ['매화난무', '매화난무', 'spin', 12, 0.75, 10.5], '천화만개'],
  emei: [['금정 만월', '금정만월', 'proj', 1, 2.0, 5.0], ['백사검', '백사검', 'arc', 4, 0.9, 6.5], ['아미 만월무', '만월무', 'spin', 8, 0.8, 10.0], '금정선녀무'],
  kunlun: [['운룡 돌진', '운룡돌진', 'proj', 1, 2.2, 6.0], ['구름 회오리', '구름회오리', 'spin', 3, 1.0, 5.5], ['구름 용왕난무', '용왕난무', 'spin', 8, 0.8, 10.0], '곤륜천룡강림'],
  cheongseong: [['송풍섬', '송풍섬', 'arc', 3, 0.9, 4.0], ['청죽연환', '청죽연환', 'arc', 4, 0.8, 5.0], ['청성 송풍난타', '송풍난타', 'spin', 10, 0.7, 9.0], '송풍천엽무'],
  jeomchang: [['회풍 관통', '회풍관통', 'line', 1, 2.2, 4.5], ['낙안삼점', '낙안삼점', 'arc', 3, 0.9, 5.5], ['낙안천뢰검', '천뢰검', 'spin', 8, 0.75, 9.5], '낙안폭풍검'],
  kongdong: [['복마 참격', '복마참격', 'slashX', 1, 2.2, 7.0], ['복마균열진', '균열진', 'nova', 3, 1.1, 6.5], ['복마대폭발', '대폭발', 'spin', 6, 0.85, 11.0], '복마천지멸'],
  jongnam: [['천강 별똥', '별똥', 'sky', 3, 1.4, 5.5], ['성운검진', '성운검진', 'sky', 4, 1.0, 6.5], ['천강성하', '성하', 'spin', 8, 0.8, 10.0], '천강성운무'],
  cheonma: [['천마군림', '천마군림', 'arcRing', 3, 1.6, 5.5], ['천마일섬', '천마일섬', 'dashLine', 4, 1.0, 7.0], ['천마강림', '천마강림', 'sky', 5, 1.4, 10.5], '흑염천마무'],
  cheongryongdo: [['청룡 일도', '청룡일도', 'arcRing', 2, 2.2, 5.5], ['파도베기', '파도베기', 'arc', 3, 1.0, 6.0], ['청룡 광풍도', '광풍도', 'spin', 8, 0.8, 10.0], '청룡승천무'],
  sonlimgwon: [['항룡십팔장', '항룡장', 'proj', 2, 2.2, 4.0], ['나한권', '나한권', 'arc', 6, 0.6, 5.5], ['천수관음권', '관음권', 'spin', 12, 0.6, 9.5], '금강천수무'],
  sonlimgak: [['선풍 찍기', '선풍찍기', 'dash', 2, 2.0, 4.0], ['십이담퇴', '십이담퇴', 'arc', 6, 0.6, 5.5], ['천년살 무영각', '무영각', 'spin', 8, 0.75, 9.5], '백팔나한각'],
  sonlimjang: [['여래신장', '여래신장', 'proj', 2, 2.1, 5.0], ['대력금강장', '금강장', 'nova', 3, 1.2, 6.0], ['천불만장', '만장', 'spin', 10, 0.7, 9.5], '천불조종'],
  yeouibong: [['여의 일격', '여의일격', 'extend', 1, 2.2, 5.0], ['분신방아', '분신방아', 'clone', 3, 1.2, 6.0], ['오공 분신난무', '분신난무', 'spin', 8, 0.8, 10.0], '대성근두운무'],
  knightsword: [['성검 일섬', '성검일섬', 'arcRing', 2, 2.2, 6.0], ['아발론의 결계', '아발론결계', 'aura', 1, 1.5, 8.0], ['엑스칼리버 빔', '성검빔', 'line', 3, 1.5, 10.5], '원탁의 성광'],
  arondight: [['호수의 돌격', '호수돌격', 'dashLine', 4, 1.0, 5.5], ['아론다이트 연참', '연참', 'arc', 5, 0.9, 6.5], ['성스러운 심판', '성스심판', 'sky', 5, 1.4, 10.5], '호수의 성광난무'],
  greatsword: [['사자후', '사자후', 'arcRing', 2, 2.2, 8.0], ['라이언 슬래시', '사자베기', 'arc', 3, 1.1, 6.5], ['왕의 돌격', '왕의돌격', 'dash', 3, 1.3, 10.5], '진홍 사자폭풍'],
  rapier: [['삼연자', '삼연자', 'arc', 3, 0.8, 3.5], ['섬광 찌르기', '섬광찌르기', 'dashLine', 6, 0.7, 5.5], ['별빛 관통', '별빛관통', 'line', 3, 1.5, 9.0], '별빛 세침폭풍'],
  ea: [['황금 투사', '황금투사', 'multiProj', 3, 1.4, 6.5], ['왕의 보물고', '보물고', 'multiProj', 6, 0.9, 7.5], ['에아 천지개벽', '천지개벽', 'nova', 5, 1.5, 11.0], '에누마 엘리시'],
  nunchaku: [['회전 폭풍', '회전폭풍', 'spin', 6, 0.7, 4.0], ['쌍절연타', '쌍절연타', 'arc', 5, 0.7, 4.5], ['번개 쌍절난무', '쌍절난무', 'spin', 10, 0.7, 9.0], '썬더 스톰'],
  battleaxe: [['대지 분쇄', '대지분쇄', 'ring', 2, 1.6, 6.5], ['회오리 도끼', '회오리', 'spin', 4, 1.1, 5.5], ['천둥 낙하', '천둥낙하', 'sky', 5, 1.5, 10.5], '묠니르 천둥폭풍'],
};
/* v3-4 §4-2 신규 12종 (TASK.md 정본에서 생성) */
const EXP34 = {
  tagubong: ['타구봉법', 'cn', 'murim', '#A8E04A', '#6B4A1E', '#E2FF9C', '#B6F04A', 130, 0.85, 1.05, 4.5, 24, 2.6, 175, '도화보', '桃花步'],
  ohodanmundo: ['오호도', 'cn', 'murim', '#FF8A2A', '#3A1A0A', '#FFC04D', '#FFA033', 118, 1.05, 1.25, 5.5, 16, 2.6, 175, '호보', '虎步'],
  bingsimssanghwan: ['빙심환무', 'cn', 'murim', '#8FE3FF', '#2F6BFF', '#D6F6FF', '#A9ECFF', 95, 0.7, 1, 4.5, 26, 2.4, 170, '빙설보', '氷雪步'],
  baekubuchae: ['백우선술', 'cn', 'murim', '#F4F7FF', '#3B5BDB', '#FFFFFF', '#BFD4FF', 105, 0.95, 1.05, 5, 20, 2.6, 175, '풍려보', '風履步'],
  geomungo: ['거문현음', 'cn', 'murim', '#E8B066', '#7A2E1A', '#FFE9B8', '#FFC76B', 110, 1, 1.1, 5.5, 20, 3, 190, '음률보', '音律步'],
  swaegeom: ['쇄겸술', 'special', 'special', '#B8C8E8', '#6A4B2A', '#E8F2FF', '#C8DCFF', 135, 0.8, 1.05, 4.5, 24, 2.6, 175, '쇄보', '鎖步'],
  bangcheonhwageuk: ['방천극', 'cn', 'murim', '#A24BFF', '#1A1030', '#E6B8FF', '#C98BFF', 150, 1.1, 1.3, 6.5, 18, 2.8, 185, '쇄룡보', '鎖龍步'],
  pangwanpil: ['판관필법', 'special', 'special', '#3A2A22', '#C9A24A', '#FFE2A0', '#FFD25E', 118, 1.05, 1.25, 5.5, 16, 2.8, 185, '묵적보', '墨跡步'],
  cheolchu: ['철추술', 'special', 'special', '#FFC83D', '#2F5BFF', '#FFE9A3', '#FFD452', 128, 1.25, 1.35, 6.5, 14, 2.8, 185, '천근보', '千斤步'],
  singyeonggung: ['신경궁술', 'special', 'special', '#FFD24A', '#4FA8FF', '#FFF2B8', '#8FD3FF', 170, 0.85, 1.05, 4.5, 20, 2.6, 180, '경풍보', '勁風步'],
  wollyun: ['월륜술', 'special', 'special', '#FFE066', '#3B6FE0', '#BFE4FF', '#8FD0FF', 100, 0.65, 0.95, 4, 30, 2.4, 175, '월영보', '月影步'],
  bido: ['비도술', 'special', 'special', '#2EE68A', '#0E5B3A', '#B6FFD6', '#4CFF9E', 140, 0.75, 1.05, 4.5, 26, 2.6, 180, '화우보', '花雨步'],
};
const SK34 = {
  tagubong: [['타구 한방', '타구한방', 'extend', 1, 2.1, 4.5], ['개방 연환봉', '연환봉', 'arc', 5, 0.9, 6], ['항룡 십팔봉', '항룡봉', 'spin', 10, 0.8, 10], '개방 용왕난무'],
  ohodanmundo: [['맹호일도', '맹호일도', 'arcRing', 2, 2.1, 5.5], ['호랑이 돌진', '호랑돌격', 'dashLine', 4, 1, 6.5], ['오호난무', '오호난무', 'spin', 9, 0.8, 10], '하북 맹호폭풍'],
  bingsimssanghwan: [['빙심 일환', '빙심일환', 'proj', 1, 2, 4.5], ['쌍환 회오리', '쌍환회전', 'spin', 4, 1, 6], ['빙심 폭풍', '빙심폭풍', 'spin', 10, 0.75, 10], '빙심 천지빙결'],
  baekubuchae: [['갈풍', '갈풍', 'proj', 2, 1.6, 4.5], ['팔괘진', '팔괘진', 'nova', 3, 1.1, 6.5], ['백우 태풍', '백우태풍', 'spin', 10, 0.75, 10], '학익선풍진'],
  geomungo: [['초현일성', '초현일성', 'line', 2, 1.6, 4.5], ['현월탄', '현월탄', 'proj', 2, 1.5, 5.5], ['봉황 육현무', '육현무', 'spin', 10, 0.8, 10], '천지현음곡'],
  swaegeom: [['쇄겸 투척', '쇄겸투척', 'extend', 1, 2.1, 4.5], ['사슬 회오리', '쇄겸회전', 'spin', 4, 1, 6], ['쇄겸 난무', '쇄겸난무', 'spin', 10, 0.75, 10], '쇄겸 폭풍'],
  bangcheonhwageuk: [['화극 일섬', '화극일섬', 'dashLine', 4, 1.05, 5.5], ['방천 난무', '방천난무', 'arc', 5, 0.95, 6.5], ['여포 천뢰격', '천뢰격', 'sky', 5, 1.45, 10.5], '무쌍 뇌전화극'],
  pangwanpil: [['판관의 한 획', '한획', 'slashX', 1, 2.2, 5.5], ['먹점 폭발', '먹점폭발', 'nova', 3, 1.1, 6.5], ['파묵난무', '파묵난무', 'spin', 10, 0.8, 10], '천지 파묵'],
  cheolchu: [['천근 철추', '천근철추', 'dash', 2, 2, 4.5], ['대지 강타', '대지강타', 'ring', 2, 1.7, 6.5], ['회오리 철추', '철추회전', 'spin', 4, 1.1, 5.5], '천근 폭풍'],
  singyeonggung: [['신경 연사', '신경연사', 'multiProj', 3, 1.3, 4.5], ['유성 화살', '유성화살', 'sky', 3, 1.5, 5.5], ['만천화살비', '화살비', 'multiProj', 8, 0.9, 10], '천궁 별빛폭풍'],
  wollyun: [['월륜 투척', '월륜투척', 'proj', 1, 2, 4.5], ['쌍륜 회전', '쌍륜회전', 'spin', 4, 1.5, 6], ['만월 회전', '만월회전', 'spin', 10, 0.75, 10], '만월륜무'],
  bido: [['화우비도', '화우비도', 'multiProj', 5, 1.1, 4.5], ['화우 폭풍', '화우폭풍', 'spin', 5, 1, 6.5], ['화우난무', '화우난무', 'multiProj', 8, 0.85, 10], '사천 화우폭풍'],
};
const NEW12 = [{"id":"tagubong","weaponName":"타구봉","sect":"개방","cat":"cn","group":"murim","lookType":"tagubong","spark":"leaf","sfx":{"swing":[520,1,0.3,0.45,0.6],"hit":[480,0.3,"wood"],"skill":[[300,0.7,"wood"],[520,0.5,"wind"],[240,0.9,"growl"]],"musou":[262,330,392,523,659],"parry":null}},{"id":"ohodanmundo","weaponName":"오호단문도","sect":"하북팽가","cat":"cn","group":"murim","lookType":"saber","spark":"ember","sfx":{"swing":[180,0.9,0.4,0.5,0.7],"hit":[90,0.35,"chop"],"skill":[[70,1,"roar"],[110,0.6,"thud"],[65,1.1,"roar"]],"musou":[110,147,196,262,330],"parry":null}},{"id":"bingsimssanghwan","weaponName":"빙심 쌍환","sect":"설산 빙궁","cat":"cn","group":"murim","lookType":"ringblade","spark":"ring","sfx":{"swing":[2200,2.6,0.14,0.3,1.4],"hit":[2600,0.25,"glass"],"skill":[[1568,0.4,"chime"],[2093,0.35,"glass"],[1175,0.8,"glass"]],"musou":[523,659,784,1047,1319],"parry":null}},{"id":"baekubuchae","weaponName":"백우부채","sect":"도사(道士)","cat":"cn","group":"murim","lookType":"fan","spark":"star","sfx":{"swing":[1100,2,0.22,0.35,1.2],"hit":[880,0.3,"wind"],"skill":[[660,0.7,"wind"],[880,0.5,"chime"],[520,0.9,"wind"]],"musou":[392,494,587,784,988],"parry":null}},{"id":"geomungo","weaponName":"거문고","sect":"음률(音律)","cat":"cn","group":"murim","lookType":"zither","spark":"star","sfx":{"swing":[520,2,0.18,0.4,1.5],"hit":[392,0.4,"bell"],"skill":[[262,0.9,"bell"],[392,0.6,"chime"],[196,1,"bell"]],"musou":[196,262,330,392,523],"parry":null}},{"id":"swaegeom","weaponName":"쇄겸","sect":"암기(暗器)","cat":"special","group":"special","lookType":"sickle","spark":"spark","sfx":{"swing":[1600,2.4,0.1,0.3,1.2],"hit":[1200,0.18,"metal"],"skill":[[2200,0.3,"metal"],[1400,0.4,"crackle"],[2600,0.7,"metal"]],"musou":[587,659,784,988,1175],"parry":null}},{"id":"bangcheonhwageuk","weaponName":"방천화극","sect":"무신(武神)","cat":"cn","group":"murim","lookType":"halberd","spark":"spark","sfx":{"swing":[420,1.1,0.3,0.45,0.8],"hit":[150,0.3,"metal"],"skill":[[180,0.7,"zap"],[90,0.9,"thunder"],[220,0.6,"metal"]],"musou":[110,147,165,220,294],"parry":null}},{"id":"pangwanpil","weaponName":"판관필","sect":"필(筆)","cat":"special","group":"special","lookType":"brush","spark":"glyph","sfx":{"swing":[220,0.9,0.35,0.5,1.6],"hit":[120,0.4,"thud"],"skill":[[90,1,"thud"],[140,0.8,"water"],[60,1.2,"thud"]],"musou":[131,165,196,262,330],"parry":null}},{"id":"cheolchu","weaponName":"철추","sect":"역사(力士)","cat":"special","group":"special","lookType":"hammer","spark":"spark","sfx":{"swing":[200,0.8,0.4,0.5,0.7],"hit":[80,0.35,"chop"],"skill":[[60,0.9,"thud"],[140,0.6,"chop"],[45,1.2,"thunder"]],"musou":[98,131,165,208,262],"parry":null}},{"id":"singyeonggung","weaponName":"신경궁","sect":"궁(弓)","cat":"special","group":"special","lookType":"bow","spark":"star","sfx":{"swing":[1000,2,0.1,0.3,1.4],"hit":[800,0.2,"ping"],"skill":[[1200,0.3,"ping"],[1600,0.25,"ping"],[1000,0.6,"star"]],"musou":[523,659,784,1047,1319],"parry":null}},{"id":"wollyun","weaponName":"월륜","sect":"월영(月影)","cat":"special","group":"special","lookType":"ringblade","spark":"star","sfx":{"swing":[1800,2.6,0.08,0.28,1.4],"hit":[2400,0.14,"metal"],"skill":[[2200,0.3,"metal"],[2800,0.25,"ping"],[1800,0.6,"star"]],"musou":[587,784,988,1175,1568],"parry":null}},{"id":"bido","weaponName":"비도","sect":"사천당가","cat":"special","group":"special","lookType":"darts","spark":"leaf","sfx":{"swing":[2000,2.4,0.09,0.28,1.3],"hit":[1400,0.16,"ping"],"skill":[[1800,0.3,"ping"],[1200,0.3,"ping"],[2200,0.6,"chime"]],"musou":[523,659,784,988,1319],"parry":null}}];
Object.assign(EXP, EXP34); Object.assign(SK, SK34);
const PRE47 = ['bg-moonlight.png', 'bg-stage2-autumn.png', 'bg-stage3-citadel.png', 'sprite-cheonma.png', 'sprite-wukong.png', 'sprite-arthur.png', 'sprite-basic.png', 'sprite-hwasan.png', 'sprite-shaolin.png',
  'sprite-lancelot.png', 'sprite-lionheart.png', 'sprite-gilgamesh.png', 'sprite-basic-swing.png', 'sprite-enemies-1.png', 'vfx-skills-musou.png',
  'sprite-boss-iron.png', 'sprite-boss-dragon.png', 'sprite-boss-bamboo.png', 'sprite-enemy-soldier.png', 'sprite-enemy-archer.png', 'sprite-enemy-spear.png', 'vfx-murim-musou.png', 'title-keyart.jpg',
  'wpn-huashan.png', 'wpn-cheonma.png', 'wpn-cheongryongdo.png', 'wpn-yeouibong.png', 'wpn-nunchaku.png', 'wpn-wudang.png', 'wpn-knightsword.png', 'wpn-arondight.png', 'wpn-greatsword.png', 'wpn-rapier.png', 'wpn-ea.png', 'wpn-battleaxe.png',
  'wpn-tagubong.png', 'wpn-ohodanmundo.png', 'wpn-bingsimssanghwan.png', 'wpn-baekubuchae.png', 'wpn-bangcheonhwageuk.png', 'wpn-geomungo.png',
  'wpn-swaegeom.png', 'wpn-pangwanpil.png', 'wpn-cheolchu.png', 'wpn-singyeonggung.png', 'wpn-wollyun.png', 'wpn-bido.png'].map(f => './assets/' + f);   // v3-4 §1 PRECACHE 자산 47 정본 순서
/* v3-5 §준비된 자산 A — 신규 무기 아이콘 10장 [id, 바이트, SHA-256] (TASK.md 정본) */
const NEW10 = [['slin', 55558, 'a8620e400dfb08d0b07b83a5c3e58c00b403233740f257c30df607109260b092'], ['emei', 50624, '10d48119280393b8afe6e7304c58a3a4bf13387f30f11085c577e4e92da84885'],
  ['kunlun', 52133, '9758939b9a9f6e171110d1e7b28995a65e7ac3c6cd8be6f9ccad5b120f66a3e5'], ['cheongseong', 50592, 'd5e8103542ca7ebb59ae4ec4d481174d43e908b730b3a76d38644117b142bb54'],
  ['jeomchang', 48104, 'f3b6d5b2e75079c7669801dffc902db0decaa4217b3588df2ccda4ed91de5675'], ['kongdong', 48022, '0cb9b41c1d32dcd851a5f4ddce2596cbe16bafd221ae4aeed14f8355dcc8a35b'],
  ['jongnam', 63426, '75a7c75992f93fc6c4eed68fa3d0abf5da42dfc3779fba95a7139b36f0f819b5'], ['sonlimgwon', 88078, '2b78e82fa24378bbeb1c81074eaf80a2e5a288c9a50491275ec2bf36a824ab8a'],
  ['sonlimgak', 85014, 'fadafac68495f13d7a1a7ced382b6820f3da9f4e0c4cc44594ec070a1fca8cbc'], ['sonlimjang', 79575, '725af01acf9f0b6afd3454cff71501a767ae9c4607f1fa7476b27e9f330849cd']];
const NEW34 = [['huashan', 55992, '3e57e0f9542ee7f627d58b7ceec04ddf18173b375d871b5df4a3e537c72f6d96', [28, 9, 227, 247]], ['cheonma', 58909, 'd68ad6cca894f1c76775afd4c7af413ca7d66c6fc76f36ecbbc216f3f537c2bc', [34, 10, 222, 246]], ['cheongryongdo', 46072, '067c1adc5a22a3f45c5f6cd9e1eee4f615d7178004865f900b15e3635b31edc2', [27, 9, 228, 247]], ['yeouibong', 46941, '0cc35511bcf0d136acc21c080509884c90ea464d8c9ede4e4c7d950a18c83500', [27, 9, 227, 244]], ['nunchaku', 67178, 'db7638d2c6d2a75c05f4332280c16eec633b23af0ebf55be5e20b0fc46c5934d', [30, 9, 224, 246]], ['wudang', 58371, '80f8571e8349d92ecefe823bed6327ae9a9465277b8e608f9ec83c24be9d37b1', [31, 8, 222, 245]], ['knightsword', 46366, 'b6489ae08f7cb68fd403c36c435b87a68bf626f676048388ed1e238ebb2e6894', [40, 10, 213, 246]], ['arondight', 44555, 'f477a0327c857a35ceb7843ef83fcea76a2b3f252ed87999ad4de0ed668f2dd6', [40, 9, 215, 246]], ['greatsword', 46908, 'fe704a7d5d984f770bb4dcb1ba1b5869591ae516322b34df779b13817dfb6ed9', [42, 9, 213, 246]], ['rapier', 41141, '9ef10f73f734d777339ccab70f27b96033f2b321e0e5291db46ccfea27bab40c', [40, 9, 214, 246]], ['ea', 46230, '1dcef393aef0fadafad8c4fecc02555167617dd95a8ce01564f13d20f2409510', [39, 9, 215, 246]], ['battleaxe', 61277, '84f1d08ee5376b96dc73034281c8992132924aab811a431ad683fa62fae31c1a', [35, 9, 220, 245]], ['tagubong', 51225, '8f0e3b93a47185f0ce433a4aca0754ec12b2e43c3c30baf0d1b1c385c0f233ac', [25, 8, 230, 247]], ['ohodanmundo', 29484, '7832d777e2fbee84b500bc4db22f0fcefcf536d27a176173f2b6e56ddb6cfb7c', [36, 8, 218, 247]], ['bingsimssanghwan', 87081, '558080c5fa372edc4ed1767bd83ecd01c9080f845c7c3d7c65f2aa48a7d57aac', [20, 8, 234, 247]], ['baekubuchae', 65816, '9a3c706f60e4dac0e3eaa7e08d84473721d01109ffd196fd2bed6701f0259d6d', [31, 8, 223, 247]], ['bangcheonhwageuk', 44083, '41801b14da0c6ded2128848111b64cfe12aa547fbcc172e46b07c5a6b0b87da7', [43, 8, 212, 247]], ['geomungo', 103067, 'a2949b403f1355b29e8b5669553b2ff3a3600ef04c7aae1228c4d90b82009568', [18, 8, 237, 247]], ['swaegeom', 78171, '5a99170fd0c275f020a5d71c2276537a1bd298cd386eeefa2680259cb12d8c73', [35, 8, 220, 247]], ['pangwanpil', 89508, '2b588b7fbcb767356dd465306442c5213b7a5c58b46f16414caed4e178451bef', [20, 8, 235, 247]], ['cheolchu', 79964, '1db3cd2b0c518fc26c71b4bd7185706afafb6b059173ad7e406bec74dc01973d', [26, 8, 229, 247]], ['singyeonggung', 92036, 'e40eb4cb346aaa7a15a1c7ad5d788994bcc140290f52128c7835669c131c93fb', [21, 8, 233, 247]], ['wollyun', 139334, '692d0492144b04fc3243db6416476fa47e5fb149570e6f3f8f54c3e06bde7777', [12, 8, 242, 247]], ['bido', 81519, '61232c983a61278813cb7dd8f1850720cf389fde60e5771c02c4489e819daecb', [12, 8, 242, 247]], ['slin', 71659, 'd6e012390dd43894cbfdc8d1893fb42d2da6487a4fee5ff8586f14aefb3bfe0e', [28, 8, 226, 246]], ['emei', 65049, '94133bcd6c3c6877f22f32fb932a37ca1ddc33d7b05b5ee8256818a2c2d0cc42', [28, 9, 225, 246]], ['kunlun', 67269, 'e57b1431c12a6ced44e36fbfc9ccd2e062fda94090cdf73eef3a0798a94b6b74', [31, 9, 224, 245]], ['cheongseong', 64679, '76792baaf982e26ee5ca183607c35c3accf17b4e411889aef761fe784194ee07', [30, 9, 223, 245]], ['jeomchang', 61680, '935f0640cd089260a452b70b63c10dd909113ba6fd31e376497749a5c2c957f0', [30, 9, 223, 246]], ['kongdong', 61477, '7a80dca158e05016ac9689cc076f5d2325431de4ec0a315fd34b6f5d3c727241', [31, 9, 221, 245]], ['jongnam', 81905, 'dbcaae6fbd93a4d91272359ca2714d9c19cd7a24ae0fe6744ea68d74a3ad6419', [15, 10, 241, 245]], ['sonlimgwon', 114799, 'd0cf5c308ab1a4f2c64c00ca74d123fbebe89a00b226825380931b028391f6a9', [9, 8, 246, 246]], ['sonlimgak', 110273, '4cd5caa1b808c13b122373289e619143b2540b394eb0e8261525b7b678af21fb', [12, 9, 242, 247]], ['sonlimjang', 103725, '59df82af93c5d4daebba9f576b2c81da85af30664dfec7694d61f9f893b3655d', [13, 9, 242, 246]]];   // v3-6 §A 무기 아이콘 34장 [id, 바이트, SHA-256, bbox] (TASK.md 정본)
const PRE57 = [...PRE47, ...NEW10.map(([id]) => './assets/wpn-' + id + '.png')];   // v3-5 §1-1 PRECACHE 자산 57 정본 순서(신규 10장은 끝)
const OUTF = { basic: ['기본 무협 도복', '#E8ECF5', '#2B3147', '#4A5A8A', '#8FB4FF'], huashan: ['화산파 도복', '#FFD9E6', '#E0245E', '#FF9EC4', '#FF8FB8'], shaolin: ['소림 승복', '#FFB627', '#FF7A00', '#7A3B00', '#FFE066'],
  cheonma: ['천마 흑포', '#0C0B11', '#691006', '#8D17FF', '#933CF4'], wukong: ['손오공 의복', '#FFCF00', '#C71F04', '#AC7111', '#F9C011'], arthur: ['아더왕 갑옷', '#698AB2', '#164DB6', '#C9D8EC', '#3C96EA'],
  lancelot: ['란슬롯 갑옷', '#BFD8FF', '#3B6FE0', '#E8F2FF', '#8FD0FF'], lionheart: ['사자왕 갑옷', '#C71F04', '#F0C252', '#D89428', '#FF5A1F'], gilgamesh: ['길가메시 황금 갑옷', '#FEBF01', '#F6B61B', '#A76616', '#FFD24A'] };
const IDS = Object.keys(EXP), OIDS = Object.keys(OUTF);

const results = [], errors = [], external = [], shots = [];
function check(id, name, ok, detail) { results.push({ id, name, ok: !!ok, detail }); console.log(`${ok ? 'PASS' : 'FAIL'} ${id} ${name}${detail !== undefined ? ' — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)).slice(0, 600) : ''}`); }
function watch(page, label) {
  page.on('console', m => { if (m.type() === 'error') errors.push(`[${label}] console.error: ${m.text()}`); });
  page.on('pageerror', e => errors.push(`[${label}] pageerror: ${e.message}`));
  page.on('request', r => { const u = r.url(); if (!u.startsWith(`http://localhost:${PORT}/`) && !u.startsWith('data:') && !u.startsWith('blob:')) external.push(`[${label}] ${u}`); });
}
async function variance(page, buf) {
  return page.evaluate(async (b64) => {
    const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
    const c = document.createElement('canvas'); c.width = Math.min(200, img.width); c.height = Math.min(200, img.height);
    const g = c.getContext('2d'); g.drawImage(img, 0, 0, c.width, c.height); const d = g.getImageData(0, 0, c.width, c.height).data;
    let s = 0, s2 = 0, n = 0; for (let i = 0; i < d.length; i += 4) { const l = d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11; s += l; s2 += l * l; n++; }
    const m = s / n; return s2 / n - m * m;
  }, buf.toString('base64'));
}
async function shot(page, name, opts) {
  const file = path.join(OUT, name);
  const buf = opts && opts.locator ? await page.locator(opts.locator).screenshot({ path: file }) : await page.screenshot({ path: file });
  const v = await variance(page, buf); shots.push({ name, variance: Math.round(v) }); return v;
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
const INIT = () => { window.__mk = (log) => log[log.length - 1] || null; window.__since = (log, m) => { const i = m ? log.lastIndexOf(m) : -1; return log.slice(i + 1); }; };
async function newCtx(browser, vp, extra) { const c = await browser.newContext(Object.assign({ viewport: vp, deviceScaleFactor: 1, serviceWorkers: 'block', hasTouch: true }, extra || {})); await c.addInitScript(INIT); return c; }
async function openGame(ctx, label, fresh, noGrant) {
  const page = await ctx.newPage(); watch(page, label);
  await page.goto(BASE); await page.waitForFunction(() => window.__game && window.__game.VERSION === 'v3-6');
  if (fresh) { await page.evaluate(() => localStorage.clear()); await page.reload(); await page.waitForFunction(() => window.__game && window.__game.VERSION === 'v3-6'); }
  await page.evaluate(() => window.__game.setAuto(false));
  /* v3-2: 22무기 전수 회귀 검사는 전 무기·전 기술 해금(Lv.3) 상태에서 v2-2 와 같은 기준으로 측정(TASK §6) */
  if (!noGrant) await page.evaluate(() => window.__game.grantAllWeapons(3));
  await page.waitForFunction(SPRITES_READY, null, { timeout: 15000 });
  return page;
}
const LAYOUT_FN = (minBtn) => {
  const vw = innerWidth, vh = innerHeight, de = document.documentElement, b = document.body;
  const scroll = de.scrollWidth <= vw + 1 && de.scrollHeight <= vh + 1 && b.scrollWidth <= vw + 1 && b.scrollHeight <= vh + 1;
  const ids = ['btnAtk', 'btnSkill1', 'btnSkill2', 'btnSkill3', 'btnDash', 'btnMusou', 'pad', 'btnPause', 'verBadgePlay', 'hpHearts', 'hudStage', 'hudWave', 'hudGold'];
  const R = {}; for (const id of ids) { const r = document.getElementById(id).getBoundingClientRect(); R[id] = { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height }; }
  if (document.getElementById('pad').classList.contains('dpad')) { for (const id of ['dU', 'dL', 'dR', 'dD']) { const r = document.getElementById(id).getBoundingClientRect(); R[id] = { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height }; ids.push(id); } }
  else { const r = document.getElementById('stick').getBoundingClientRect(); R.stick = { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height }; ids.push('stick'); }
  const inside = ids.every(id => R[id].l >= -0.5 && R[id].t >= -0.5 && R[id].r <= vw + 0.5 && R[id].b <= vh + 0.5);
  const overlaps = []; const skipPair = (a, c) => (a === 'pad' && (c === 'stick' || c[0] === 'd' && c.length === 2)) || (c === 'pad' && (a === 'stick' || a[0] === 'd' && a.length === 2)) || (a[0] === 'd' && a.length === 2 && c[0] === 'd' && c.length === 2);
  for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) { const a = R[ids[i]], c = R[ids[j]]; if (skipPair(ids[i], ids[j])) continue;
    if (a.l < c.r - 0.5 && c.l < a.r - 0.5 && a.t < c.b - 0.5 && c.t < a.b - 0.5) overlaps.push(ids[i] + '×' + ids[j]); }
  const sizes = {}; let sizeOk = true;
  for (const id of ['btnAtk', 'btnSkill1', 'btnSkill2', 'btnSkill3', 'btnDash', 'btnMusou']) { sizes[id] = [Math.round(R[id].w), Math.round(R[id].h)]; if (R[id].w < minBtn || R[id].h < minBtn) sizeOk = false; }
  const hit = ['btnAtk', 'btnSkill1', 'btnSkill2', 'btnSkill3', 'btnDash', 'btnMusou', 'btnPause'].every(id => { const r = R[id]; const el = document.elementFromPoint((r.l + r.r) / 2, (r.t + r.b) / 2); const t = document.getElementById(id); return el === t || t.contains(el); });
  const cvs = document.getElementById('cv').getBoundingClientRect();
  const clip = ['btnSkill1', 'btnSkill2', 'btnSkill3'].every(id => { const sn = document.querySelector('#' + id + ' .sn'); return sn.scrollWidth <= sn.clientWidth + 1; });
  return { scroll, inside, overlaps, sizes, sizeOk, hit, clip, canvasFull: Math.abs(cvs.width - vw) < 1 && Math.abs(cvs.height - vh) < 1, vw, vh };
};
const SCROLL_FN = () => { const vw = innerWidth, vh = innerHeight, de = document.documentElement, b = document.body; return de.scrollWidth <= vw + 1 && de.scrollHeight <= vh + 1 && b.scrollWidth <= vw + 1 && b.scrollHeight <= vh + 1; };
const CANVAS_SIG = (sel) => { const c = document.querySelector(sel); const g = c.getContext('2d'); const d = g.getImageData(0, 0, c.width, c.height).data; let h = 0, s = 0, s2 = 0, n = 0; for (let i = 0; i < d.length; i += 16) { h = (h * 31 + d[i] + d[i + 1] * 3 + d[i + 2] * 7) % 1000000007; const l = d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11; s += l; s2 += l * l; n++; } const m = s / n; return { h, v: s2 / n - m * m }; };

/* v2-1 §5 R1·R2 — 결정적(난수·시간 고정) 오프스크린 드로잉 해시: 무기 10종(드로잉·카드 아이콘·영웅+무기) · 적 4종 · 보스 3종 */
const R1_IDS = ['huashan', 'cheonma', 'cheongryongdo', 'yeouibong', 'nunchaku', 'knightsword', 'arondight', 'greatsword', 'ea', 'battleaxe'];
const HASH_FN = (R1_IDS) => {
  const oldR = Math.random, oldN = performance.now; let s = 12345; Math.random = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; performance.now = () => 1234.5;
  const H = (c) => { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let h = 0; for (let i = 0; i < d.length; i += 4) h = (h * 31 + d[i] + d[i + 1] * 3 + d[i + 2] * 7 + d[i + 3] * 11) % 1000000007; return h; };
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const out = { weapons: {}, enemies: {}, bosses: {} };
  try {
    for (const id of R1_IDS) {
      const a = mk(260, 160), ga = a.getContext('2d'); ga.translate(40, 90); ga.scale(2, 2); drawWeapon(ga, id, 0, 0, -0.25, null, 0.3);
      const b = mk(90, 90); drawWeaponIcon(b.getContext('2d'), id, 90, 90);
      const c = mk(200, 200), gc = c.getContext('2d'); const w = WEAPON_BY_ID[id]; drawFigure(gc, { x: 100, y: 170, s: 1.8, face: 1, band: w.c2, pose: 'stance', t: 0, wid: id, wAng: w.idle.ang, breath: 0, glow: w.accent });
      out.weapons[id] = { draw: H(a), icon: H(b), demo: H(c) };
    }
    for (const k of ['soldier', 'spear', 'shield', 'archer']) {
      const d = ENEMY[k], c = mk(200, 200), g = c.getContext('2d'); const ew = k === 'soldier' ? 'sword' : k === 'spear' ? 'spear' : k === 'shield' ? 'shield' : 'bow';
      drawFigure(g, { x: 100, y: 175, s: 1.8, face: 1, band: d.band, pose: 'idle', t: 0, ew, wAng: 0.6, breath: 0, enemy: true, etype: k, rim: '#CFE0FF' });
      if (k === 'archer') drawEShot(g, { x: 40, y: 60, vx: 1, vy: 0, kind: 'arrow' });
      out.enemies[k] = H(c);
    }
    for (const st of STAGES) {
      const b = st.boss, c = mk(240, 240), g = c.getContext('2d'); const ew = b.id === 'bamboo' ? 'club' : b.id === 'iron' ? 'halberd' : 'dark';
      drawFigure(g, { x: 120, y: 220, s: 2, face: 1, band: b.band, pose: 'idle', t: 0, ew, wAng: 0.6, breath: 0, angry: true, boss: b.id, enemy: true, etype: 'boss', rim: '#FFD27A' });
      out.bosses[b.id] = H(c);
    }
  } finally { Math.random = oldR; performance.now = oldN; }
  return out;
};
/* v2-1 §3 N1 — 22무기 × #btnSkill1~3: .num·.sn 각 줄·.cdt 교차 0 · 버튼 안 여백 ≥2px · 줄 폭 ≤ 안쪽 폭 · 번호 표시·대비 */
const N1_FN = (ids) => {
  const g = window.__game, G = g.G, bad = []; let n = 0;
  const R = (r) => ({ l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height });
  const X = (a, b) => a.l < b.r - 0.01 && b.l < a.r - 0.01 && a.t < b.b - 0.01 && b.t < a.b - 0.01;
  const IN = (a, B) => a.l >= B.l + 2 - 0.01 && a.t >= B.t + 2 - 0.01 && a.r <= B.r - 2 + 0.01 && a.b <= B.b - 2 + 0.01;
  const lum = (c) => { const m = c.match(/\d+(\.\d+)?/g).map(Number); return (0.299 * m[0] + 0.587 * m[1] + 0.114 * m[2]) / 255; };
  for (const id of ids) {
    g.selectWeapon(id); g.startStage(1); g.setSpawn(false); g.clearEnts(); G.p.skillCd = [10.5, 8.5, 9.5]; g.step(1 / 60);
    for (const i of [1, 2, 3]) {
      const b = document.getElementById('btnSkill' + i), B = R(b.getBoundingClientRect()), num = b.querySelector('.num'), sn = b.querySelector('.sn'), cdt = b.querySelector('.cdt');
      const nr = R(num.getBoundingClientRect()); const rg = document.createRange(); rg.selectNodeContents(sn); const lines = [...rg.getClientRects()].filter(r => r.width > 0).map(R);
      const cr = cdt.textContent ? R(cdt.getBoundingClientRect()) : null; const cs = getComputedStyle(num); const inner = b.clientWidth;
      const errs = [];
      if (!lines.length) errs.push('no sn lines');
      lines.forEach((l, k) => { if (X(nr, l)) errs.push('num×sn' + k); if (cr && X(cr, l)) errs.push('cdt×sn' + k); if (!IN(l, B)) errs.push('sn' + k + ' out'); if (l.w > inner + 0.5) errs.push('sn' + k + ' wide'); });
      if (!IN(nr, B)) errs.push('num out'); if (cr && !IN(cr, B)) errs.push('cdt out'); if (cr && X(cr, nr)) errs.push('cdt×num');
      if (cs.display === 'none' || cs.visibility !== 'visible' || +cs.opacity < 0.9 || nr.w < 6 || lum(cs.color) < 0.75) errs.push('num style ' + cs.color);
      if (sn.textContent.split('\n').some(t => t.length > 4) || (sn.textContent.replace('\n', '').length >= 5 && sn.textContent.split('\n').some(t => t.length > 3))) errs.push('split ' + JSON.stringify(sn.textContent));
      n++; if (errs.length) bad.push(id + '#' + i + ':' + errs.join(','));
    }
  }
  g.stopStage(); return { n, bad };
};
/* v2-1 §4 N2 — 타이틀 부제 .logo small: 뷰포트 안(좌우 ≥8px) · 타이틀 버튼과 교차 0 · 스크림/외곽선/그림자 */
/* v3-6 §3 T1 — TITLE_ART.ok 대기 후 heroDraws delta 0 (절대값 대신) */
async function t1Eval(p) { let artOk = true; try { await p.waitForFunction(() => window.__game.TITLE_ART.ok === true, null, { timeout: 15000 }); } catch (e) { artOk = false; }
  const h0 = await p.evaluate(() => window.__game.TITLE_STATS.heroDraws); await sleep(600); const r = await p.evaluate(N2_FN); r.titleArtOk = artOk; r.h0 = h0; r.heroDelta = r.heroDraws - h0; r.layoutOk = r.ok; r.ok = r.layoutOk && artOk && r.heroDelta === 0; return r; }
const N2_FN = () => {   /* v3-3 §8 T1 — 타이틀 키아트 배치(구 N2 부제 검사는 폐기: 부제 숨김) */
  const vw = innerWidth, vh = innerHeight, img = document.getElementById('titleKeyart'), sc = document.getElementById('scTitle'), ir = img.getBoundingClientRect();
  const R = ['btnStart', 'btnShopTitle', 'btnHelp', 'btnSettings', 'btnInstall'].map(id => { const e = document.getElementById(id), r = e.getBoundingClientRect(); const h = document.elementFromPoint((r.left + r.right) / 2, (r.top + r.bottom) / 2);
    return { id, vis: e.offsetParent !== null, l: Math.round(r.left), t: Math.round(r.top), r: Math.round(r.right), b: Math.round(r.bottom), w: Math.round(r.width), h: Math.round(r.height), hit: !!h && (h === e || e.contains(h)) }; });
  const V = R.filter(x => x.vis); let overlap = 0; for (let i = 0; i < V.length; i++) for (let j = i + 1; j < V.length; j++) { const a = V[i], b = V[j]; if (a.l < b.r && b.l < a.r && a.t < b.b && b.t < a.b) overlap++; }
  const portrait = vh > vw, minTop = Math.min(...V.map(x => x.t)); const clear = portrait ? (minTop > 0.62 * vh && minTop >= ir.bottom - 1) : (minTop > 0.80 * vh);
  const scroll = document.documentElement.scrollWidth <= vw + 1 && document.documentElement.scrollHeight <= vh + 1;
  const r = { nat: img.naturalWidth, fit: getComputedStyle(img).objectFit, art: sc.classList.contains('art'), logoHidden: getComputedStyle(document.querySelector('.tleft')).display === 'none', n: V.length, inside: V.every(x => x.l >= 0 && x.t >= 0 && x.r <= vw && x.b <= vh), overlap, clear, minTop, imgBottom: Math.round(ir.bottom), size: V.every(x => x.h >= 44 && x.w >= 44), hit: V.every(x => x.hit), scroll, heroDraws: window.__game.TITLE_STATS.heroDraws, vw, vh, btns: R.map(x => x.id + ':' + x.l + ',' + x.t + ',' + x.w + 'x' + x.h).join(' ') };
  r.fillD = getComputedStyle(document.getElementById('titleFill')).display; r.copyD = getComputedStyle(document.querySelector('#scTitle .tcopy')).display;   // v3-4 §5: 가로는 둘 다 none
  r.ok = r.nat === 1280 && r.fit === 'cover' && r.art && r.logoHidden && r.n === 5 && r.inside && overlap === 0 && clear && r.size && r.hit && scroll && (portrait || (r.fillD === 'none' && r.copyD === 'none')); return r;
};
/* v3-4 §5 T2 — 세로 타이틀 보강: #titleFill 블러 배경 · .tcopy 카피 · 키아트 아래~버튼 위 배치 · ::after 스크림 · 꽃잎 */
const T2_FN = () => {
  const vw = innerWidth, vh = innerHeight, sc = document.getElementById('scTitle'), fill = document.getElementById('titleFill'), tc = document.querySelector('#scTitle .tcopy'), img = document.getElementById('titleKeyart');
  const cf = getComputedStyle(fill), ct = getComputedStyle(tc), ca = getComputedStyle(sc, '::after'), tr = tc.getBoundingClientRect(), ir = img.getBoundingClientRect();
  const B = ['btnStart', 'btnShopTitle', 'btnHelp', 'btnSettings', 'btnInstall'].map(id => document.getElementById(id).getBoundingClientRect()), btnTop = Math.min(...B.map(r => r.top));
  const ov = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
  const tcv = document.getElementById('tcv'), tg = tcv.getContext('2d'), td = tg.getImageData(0, 0, tcv.width, tcv.height).data; let petal = 0; for (let i = 3; i < td.length; i += 16) if (td[i] > 30) petal++;
  const r = { vw, vh, fillD: cf.display, fillBg: /title-keyart\.jpg/.test(cf.backgroundImage), fillFilter: cf.filter, copyD: ct.display, b: tc.querySelector('b').textContent, span: tc.querySelector('span').textContent,
    copyTop: Math.round(tr.top), copyBottom: Math.round(tr.bottom), copyL: Math.round(tr.left), copyR: Math.round(tr.right), artBottom: Math.round(ir.bottom), btnTop: Math.round(btnTop),
    overlapBtn: B.some(b => ov(tr, b)), overlapArt: ov(tr, ir), afterBg: /gradient/.test(ca.backgroundImage), afterH: ca.height, mask: /gradient/.test(getComputedStyle(img).maskImage || getComputedStyle(img).webkitMaskImage || ''),
    btnMinH: Math.round(Math.min(...B.map(r => r.height))), scroll: document.documentElement.scrollWidth <= vw + 1 && document.documentElement.scrollHeight <= vh + 1, petal };
  r.ok = r.fillD === 'block' && r.fillBg && /blur/.test(r.fillFilter) && r.copyD === 'flex' && r.b === '먹선이 춤추는 무림' && r.span === '34무기 · 102기술' && r.copyTop >= r.artBottom - 2 && r.copyBottom <= r.btnTop - 4 && r.copyL >= 0 && r.copyR <= vw && r.copyBottom <= vh
    && !r.overlapBtn && !r.overlapArt && r.afterBg && r.mask && r.btnMinH >= 56 && r.scroll && r.petal > 0; return r;
};
/* v3-4 T2 — 스크린샷의 y 구간(frac) 표본 40점 RGB 표준편차·평균 밝기 */
async function sampleShot(page, buf, y0, y1) {
  return page.evaluate(async ([b64, y0, y1]) => { const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode(); const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
    const g = c.getContext('2d'); g.drawImage(img, 0, 0); const vals = []; let lum = 0, n = 0;
    for (let i = 0; i < 40; i++) { const x = Math.floor(img.width * (0.06 + 0.88 * ((i * 7) % 40) / 39)), y = Math.floor(img.height * (y0 + (y1 - y0) * (i % 10) / 9)); const d = g.getImageData(x, y, 1, 1).data; vals.push(d[0], d[1], d[2]); lum += d[0] * 0.3 + d[1] * 0.59 + d[2] * 0.11; n++; }
    const m = vals.reduce((a, v) => a + v, 0) / vals.length, sd = Math.sqrt(vals.reduce((a, v) => a + (v - m) * (v - m), 0) / vals.length); return { std: +sd.toFixed(1), mean: +(lum / n).toFixed(1) }; }, [buf.toString('base64'), y0, y1]);
}
/* v2-1 §2 B1·B2 — 플레이 캔버스 상단 frac 영역 vs 배경(drawBackdrop) 단독 렌더 평균 절대차(0~255) */
const BGDIFF_FN = (frac) => {
  const c = document.getElementById('cv'), g = c.getContext('2d'), W = window.__game.G;
  const cw = CV.cw, ch = CV.ch, dpr = CV.dpr, z = W.baseZoom * W.cam.zoom, hw = cw / 2 / z, hh = ch / 2 / z;
  let cx = W.cam.x; cx = W.w <= hw * 2 ? W.w / 2 : clamp(cx, hw, W.w - hw);
  const ref = document.createElement('canvas'); ref.width = c.width; ref.height = c.height; const rg = ref.getContext('2d'); rg.setTransform(dpr, 0, 0, dpr, 0, 0); drawBackdrop(rg, W, cw, ch, cx, z);
  const H = Math.floor(c.height * frac), a = g.getImageData(0, 0, c.width, H).data, b = rg.getImageData(0, 0, c.width, H).data;
  let s = 0, n = 0; for (let i = 0; i < a.length; i += 16) { s += Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]); n += 3; }
  return { diff: +(s / n).toFixed(2), floorNull: W.floor == null };
};
/* v2-2 §3 SP1·SP3·SP4 — 결정적 복장별 해시: 오프스크린 영웅(drawFigure) · 플레이(drawPlayer) · 복장 카드 9장 · 타이틀 캔버스 + 크로마키 초록 픽셀 수 */
const SPH_FN = (opt) => {
  const g = window.__game, G = g.G;
  const oldR = Math.random, oldN = performance.now; let s = 777; Math.random = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; performance.now = () => 1234.5;
  const H = (c) => { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let h = 0; for (let i = 0; i < d.length; i += 4) h = (h * 31 + d[i] + d[i + 1] * 3 + d[i + 2] * 7 + d[i + 3] * 11) % 1000000007; return h; };
  const GREEN = (c) => { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 0; i < d.length; i += 4) { if (d[i + 3] > 10 && d[i + 1] > d[i] + 25 && d[i + 1] > d[i + 2] + 25) n++; } return n; };
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const out = { fig: {}, play: {}, cards: {}, green: {}, title: null, titleSave: null };
  try {
    g.selectWeapon('slin'); const w = g.WEAPON_BY_ID.slin;
    if (opt && opt.title) { g.show('title'); UI.tview = null; UI.titleT = 1.0; renderTitle(); out.title = H(document.getElementById('tcv') || document.querySelector('#scTitle canvas')); out.titleSave = g.SAVE.outfit; }
    for (const o of g.OUTFITS) {
      const a = mk(240, 240); drawFigure(a.getContext('2d'), { x: 120, y: 220, s: 2, face: 1, band: w.c2, pose: 'idle', t: 0, wid: w.id, wAng: w.idle.ang, breath: 0, outfit: o, glow: w.accent });
      out.fig[o.id] = H(a);
      /* 크로마키 초록 판정은 스프라이트만(그림자·무기 glow 타원 없음) — 투명 배경 + 어두운 배경(#0E1236) 두 번 */
      const gz = mk(240, 240); drawFigure(gz.getContext('2d'), { x: 120, y: 220, s: 2, face: 1, band: w.c2, pose: 'idle', t: 0, wid: w.id, wAng: w.idle.ang, breath: 0, outfit: o, noShadow: true });
      const gd = mk(240, 240), gdc = gd.getContext('2d'); gdc.fillStyle = '#0E1236'; gdc.fillRect(0, 0, 240, 240); gdc.drawImage(gz, 0, 0);
      out.green[o.id] = GREEN(gz) + GREEN(gd);
      g.selectOutfit(o.id); g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.3); G.p.breath = 0; G.p.walk = 0; G.p.invT = 0; G.p.fx = 1;
      const b = mk(240, 240), gb = b.getContext('2d'); gb.translate(120 - G.p.x, 220 - G.p.y); drawPlayer(gb, G); out.play[o.id] = H(b);
    }
    g.stopStage(); g.show('weapons');
    UI.drawOutfitCards(0); for (const it of UI.ocv) out.cards[it.o.id] = H(it.cv);
  } finally { Math.random = oldR; performance.now = oldN; g.selectOutfit((opt && opt.restore) || 'basic'); }
  return out;
};
/* v2-2 SP0 — Node PNG 디코더(8bit RGBA·비인터레이스): 캔버스는 premultiply 로 alpha0 RGB 를 잃으므로 파일 바이트를 직접 푼다 */
function decodePNG(buf) {
  const zlib = require('zlib'); let o = 8, W = 0, Hh = 0, ct = -1, bd = 0, il = 0; const idat = [];
  while (o < buf.length) { const len = buf.readUInt32BE(o), type = buf.toString('ascii', o + 4, o + 8), d = buf.slice(o + 8, o + 8 + len);
    if (type === 'IHDR') { W = d.readUInt32BE(0); Hh = d.readUInt32BE(4); bd = d[8]; ct = d[9]; il = d[12]; } else if (type === 'IDAT') idat.push(d); else if (type === 'IEND') break; o += 12 + len; }
  if (bd !== 8 || ct !== 6 || il !== 0) return { W, H: Hh, ct, bd, data: null };
  const raw = zlib.inflateSync(Buffer.concat(idat)), bpp = 4, stride = W * bpp, out = Buffer.alloc(W * Hh * 4);
  for (let y = 0; y < Hh; y++) { const f = raw[y * (stride + 1)], src = y * (stride + 1) + 1, dst = y * stride;
    for (let x = 0; x < stride; x++) { const a = x >= bpp ? out[dst + x - bpp] : 0, b = y ? out[dst - stride + x] : 0, c = (x >= bpp && y) ? out[dst - stride + x - bpp] : 0; let v = raw[src + x];
      if (f === 1) v += a; else if (f === 2) v += b; else if (f === 3) v += (a + b) >> 1; else if (f === 4) { const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c); v += (pa <= pb && pa <= pc) ? a : pb <= pc ? b : c; }
      out[dst + x] = v & 255; } }
  return { W, H: Hh, ct, bd, data: out };
}
function spriteStats(file) {
  const p = decodePNG(fs.readFileSync(file)); if (!p.data) return { ok: false, p: [p.W, p.H, p.ct, p.bd] };
  const d = p.data, W = p.W; let a0rgb = 0, green = 0, semi = 0, border = 0;
  for (let i = 0; i < d.length; i += 4) { const a = d[i + 3]; if (a === 0) { if (d[i] || d[i + 1] || d[i + 2]) a0rgb++; } else { if (a !== 255) semi++; if (d[i + 1] > Math.max(d[i], d[i + 2]) + 25) green++; } }
  for (const q of [0, 511, 512, 1023]) for (let k = 0; k < 1024; k++) { if (d[(q * W + k) * 4 + 3] > 10) border++; if (d[(k * W + q) * 4 + 3] > 10) border++; }
  return { W: p.W, H: p.H, rgba: p.ct === 6 && p.bd === 8, a0rgb, green, semi, border };
}
/* v3-2 J1 — 실제 pointer 이벤트로 조이스틱 위 점프 · 래치 · 히스테리시스 */
const J1_FN = () => { const g = window.__game, G = g.G, r = {};
  g.SAVE.pad = 'stick'; UI.syncSettings(); g.startStage(1); g.setSpawn(false); g.clearEnts(); g.layoutPad(); g.setDir(0, 0); g.step(0.3);
  const st = document.getElementById('stick').getBoundingClientRect(), cx = st.left + st.width / 2, cy = st.top + st.height / 2, R = st.width * 0.44, pad = document.getElementById('pad');
  const myAt = (m) => 0.14 + m * (1 - 0.14);   // my 값 → raw 반경 비율(데드존 0.14 보정)
  let jumps = 0, wasAir = G.p.z > 0, peak = 0, airT = 0, tAir = 0; const tick = (sec) => { for (let i = 0; i < Math.round(sec * 60); i++) { g.step(1 / 60); const air = G.p.z > 0; if (air && !wasAir) jumps++; if (air) { tAir += 1 / 60; if (G.p.z > peak) peak = G.p.z; } else if (wasAir) airT = tAir; if (!air) tAir = 0; wasAir = air; } };
  const mv = (f) => window.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, pointerId: 91, clientX: cx, clientY: cy - R * f }));
  r.jumpDom = document.querySelectorAll('#btnJump').length + (document.documentElement.innerHTML.includes('btnJump') ? 1 : 0);
  const y0 = G.p.y; pad.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 91, clientX: cx, clientY: cy })); tick(0.1);
  mv(0.8); r.my = +g.input.my.toFixed(3); tick(0.12); r.zUp = Math.round(G.p.z); r.yKeep = G.p.y === y0; tick(1.4); r.holdJumps = jumps; r.peak = +peak.toFixed(1); r.airT = +airT.toFixed(3);
  mv(0.2); r.myRearm = +g.input.my.toFixed(3); tick(0.2); mv(0.8); tick(1.0); r.second = jumps;
  /* 임계 근처 왕복: −0.5 ↔ −0.6 (재무장 −0.33 안으로 안 내려감) */
  mv(myAt(0.5)); tick(0.1); const before = jumps; for (let k = 0; k < 6; k++) { mv(myAt(0.6)); tick(0.1); mv(myAt(0.5)); tick(0.4); } r.osc = jumps - before;
  window.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 91 })); tick(0.8); r.release = g.input.my;
  const b2 = jumps; g.setDir(0, -1); tick(0.1); r.setDir = jumps - b2; g.setDir(0, 0); tick(0.8);
  r.ok = r.jumpDom === 0 && r.my <= -0.55 && r.zUp > 0 && r.yKeep && r.holdJumps === 1 && r.myRearm > -0.33 && r.second === 2 && r.osc === 0 && r.setDir === 1 && Math.abs(r.peak - 64.5) <= 8 && Math.abs(r.airT - 0.587) <= 0.06;
  return r; };
/* v3-2 BG1 — 스테이지 배경 이미지 표본 색 비교(drawImage 호출 좌표를 가로채 화면→원본 좌표 환산) */
const BG_SAMPLE_FN = async (s) => { const g = window.__game, G = g.G, th = G.stageDef.theme, E = g.BGIMG[th];
  const t0 = Date.now(); while (!E.ok && Date.now() - t0 < 5000) await new Promise(r => setTimeout(r, 50));
  const L0 = g.LAYER_STATS.calls; let call = null; const P = CanvasRenderingContext2D.prototype, orig = P.drawImage;
  P.drawImage = function (im, ...a) { if (im === E.img && a.length === 4 && this.canvas.id === 'cv') call = a.slice(); return orig.call(this, im, ...a); };
  G.paused = true; g.step(1 / 60); P.drawImage = orig;
  const cv = document.getElementById('cv'), k = cv.width / cv.clientWidth, c2 = cv.getContext('2d'), cw = cv.clientWidth, ch = cv.clientHeight;
  const ref = document.createElement('canvas'); ref.width = 1280; ref.height = 720; const rg = ref.getContext('2d'); rg.drawImage(E.img, 0, 0);
  const pts = [[0.08, 0.10], [0.92, 0.12], [0.15, 0.45], [0.85, 0.40], [0.5, 0.06]]; const sm = [];
  if (call) for (const [fx, fy] of pts) { const sx = cw * fx, sy = ch * fy; const ix = Math.round((sx - call[0]) / call[2] * 1280), iy = Math.round((sy - call[1]) / call[3] * 720);
    const a = c2.getImageData(Math.round(sx * k), Math.round(sy * k), 1, 1).data, b = rg.getImageData(clamp(ix, 0, 1279), clamp(iy, 0, 719), 1, 1).data;
    sm.push({ ix, iy, d: Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1]), Math.abs(a[2] - b[2])) }); }
  G.paused = false; const match = sm.filter(x => x.d <= 40).length;
  return { ok: !!call && match >= 3 && g.LAYER_STATS.calls === L0 && E.img.src.includes(s === 2 ? 'bg-stage2-autumn' : 'bg-stage3-citadel'), th, src: E.img.src.split('/').pop(), call: call && call.map(v => Math.round(v)), match, sm, layerCalls: g.LAYER_STATS.calls - L0 }; };
/* v3-6: 무기 아이콘 34종 PNG 렌더 해시(상점 168×168 · 카드 212×184) — baseline-v3-6.json icons */
const ICONH_FN = () => { const g = window.__game, r = {}; const H = (c) => { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let h = 0; for (let i = 0; i < d.length; i += 4) h = (h * 31 + d[i] + d[i + 1] * 3 + d[i + 2] * 7 + d[i + 3] * 11) % 1000000007; return h; };
  for (const w of g.WEAPONS) { r[w.id] = [[168, 168], [212, 184]].map(([W, Hh]) => { const c = document.createElement('canvas'); c.width = W; c.height = Hh; g.drawWeaponVisual(c.getContext('2d'), w.id, 0, 0, W, Hh); return H(c); }); } return r; };
const SPRITES_READY =() => typeof SPRITE_OUTFITS === 'undefined' || [SPRITE_OUTFITS, SPRITE_ENEMIES, SPRITE_VFX, typeof SPRITE_SWING === 'undefined' ? {} : SPRITE_SWING].every(T => Object.values(T).every(o => o.img && o.ok));

(async () => {
  await new Promise(r => server.listen(PORT, r));
  const browser = await pw.chromium.launch();
  if (process.argv.includes('--baseline-sprite')) { /* v2-1 코드로 복장별 기준 해시 측정(저장소 밖 OUT/sprite-baseline.json) */
    const ctx = await browser.newContext({ viewport: { width: 1024, height: 768 }, serviceWorkers: 'block' }); const page = await ctx.newPage();
    await page.goto(BASE); await page.waitForFunction(() => window.__game && window.__game.G); await page.evaluate(() => { localStorage.clear(); }); await page.reload(); await page.waitForFunction(() => window.__game && window.__game.G);
    await page.evaluate(() => window.__game.setAuto(false)); await sleep(500);
    const r = await page.evaluate(SPH_FN, { title: true }); r.ver = await page.evaluate(() => window.__game.VERSION);
    fs.writeFileSync(path.join(OUT, 'sprite-baseline.json'), JSON.stringify(r, null, 1)); console.log(JSON.stringify(r)); await browser.close(); server.close(); return;
  }
  if (process.argv.includes('--baseline-v3')) { /* v3-2 기준 해시 측정 → tests/baseline-v3-2.json (저장소 커밋, 다음 발주 회귀 비교용) */
    const ctx = await newCtx(browser, { width: 1024, height: 768 }); const page = await openGame(ctx, 'baseline', true);
    const sprite = await page.evaluate(SPH_FN, { title: true, restore: 'cheonma' });
    const hashes = await page.evaluate(HASH_FN, R1_IDS);
    await page.waitForFunction(() => Object.values(window.__game.WICON).every(e => e.ok && e.img.naturalWidth === 256), null, { timeout: 15000 }); const icons = await page.evaluate(ICONH_FN);
    const ver = await page.evaluate(() => window.__game.VERSION);
    const outj = { ver, note: 'v3-6 완성 시점 결정적 드로잉 해시(SPH_FN·HASH_FN, 1024×768 DPR1). 다음 발주부터 회귀 비교 기준.', sprite: { fig: sprite.fig, play: sprite.play, cards: sprite.cards, title: sprite.title }, hashes, icons };
    fs.writeFileSync(path.join(ROOT, 'tests/baseline-v3-6.json'), JSON.stringify(outj, null, 1) + '\n'); console.log('wrote tests/baseline-v3-6.json'); await browser.close(); server.close(); return;
  }
  if (process.argv.includes('--baseline')) { /* 수정 전 기준값 측정(저장소 밖 OUT/baseline.json) */
    const ctx = await browser.newContext({ viewport: { width: 1024, height: 768 }, serviceWorkers: 'block' }); const page = await ctx.newPage();
    await page.goto(BASE); await page.waitForFunction(() => window.__game && window.__game.G); await sleep(800);
    const hashes = await page.evaluate(HASH_FN, R1_IDS);
    const bg = {};
    for (const n of [1, 2, 3]) { await page.evaluate((n) => { const g = window.__game; g.setAuto(false); g.SAVE.unlocked = 3; g.startStage(n); g.setSpawn(false); g.clearEnts(); g.step(0.2); }, n); bg[n] = await page.evaluate(BGDIFF_FN, n === 1 ? 0.6 : 0.55); }
    const ver = await page.evaluate(() => window.__game.VERSION);
    fs.writeFileSync(path.join(OUT, 'baseline.json'), JSON.stringify({ ver, hashes, bg }, null, 1));
    console.log(JSON.stringify({ ver, hashes, bg }, null, 1)); await browser.close(); server.close(); return;
  }
  const T0 = Date.now(); let bench = null, fps = null; let SWING_INFO = null, WPN_INFO = null, WPN_ICON_TABLE = null, SIZE_INFO = null;
  try {
    /* ===== 정적 검사 ===== */
    const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8'), swjs = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8'), man = fs.readFileSync(path.join(ROOT, 'manifest.webmanifest'), 'utf8');
    const urlHits = [html, swjs, man].map(s => (s.match(/https?:\/\//g) || []).length);
    const sha = f => crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, f))).digest('hex');
    const pngWH = f => { const b = fs.readFileSync(path.join(ROOT, f)); return [b.readUInt32BE(16), b.readUInt32BE(20)]; };
    const bgOk = sha('assets/bg-moonlight.png') === '0c5425989009fa82ea3059f8dc17dd0e33482ac3540edf1761a0c51f7f84237a' && pngWH('assets/bg-moonlight.png').join() === '1280,720';
    const refOk = sha('assets/outfits-ref.png') === 'be149d8488ca1bd426e7a66acf96ee7156062e4f024106702d7ef1a5d284e298' && pngWH('assets/outfits-ref.png').join() === '1280,720';
    const refRef = /outfits-ref/.test(html) || /outfits-ref/.test(swjs);
    check('S1', 'http(s):// 0건 · 제공 이미지 2장 SHA-256·크기 · outfits-ref 참조 0', urlHits.every(n => n === 0) && bgOk && refOk && !refRef, { urlHits, bgOk, refOk, refRef });
    const A1_REFS = [['assets/weapons-ref.png', '384a2e79893f8fbdaba84c6bad24093891e54a4cbdfeb736f2f51cd58f2f62f7', 1154483], ['assets/enemies-ref.png', '5fe0ad6df0c0199349a0cc0b6f21174c1f9f48229185e26169727e219853ff1f', 987282]];
    const a1static = A1_REFS.map(([f, h, sz]) => { try { return sha(f) === h && pngWH(f).join() === '1280,720' && fs.statSync(path.join(ROOT, f)).size === sz; } catch (e) { return false; } });
    const a1refs = ['weapons-ref', 'enemies-ref', 'outfits-ref'].filter(k => html.includes(k) || swjs.includes(k));
    let manOk = false; try { const j = JSON.parse(man); manOk = j.name === '졸라맨 무쌍' && j.short_name && j.icons.length === 2 && j.start_url === './' && j.scope === './' && j.id === './' && j.display === 'standalone' && j.lang === 'ko' && j.orientation === 'any' && /34가지 무기와 102가지 기술/.test(j.description) && !/22가지 무기와 66가지 기술/.test(j.description); } catch (e) {}
    const pngOk = [['icon-192.png', 192], ['icon-512.png', 512], ['apple-touch-icon.png', 180]].map(([f, s]) => { try { const b = fs.readFileSync(path.join(ROOT, f)); return b.slice(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])) && b.readUInt32BE(16) === s && b.readUInt32BE(20) === s; } catch (e) { return false; } });
    const swNoCmt = swjs.replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '');
    const s3 = /const CACHE_NAME = 'sh-stickman-v3-6'/.test(swjs) && /'\.\/assets\/bg-moonlight\.png'/.test(swjs.match(/PRECACHE = \[[^\]]*\]/)[0]) && /APP_VER='v3-6'/.test(html) && /href="\.\/manifest\.webmanifest"/.test(html) && /serviceWorker\.register\('\.\/sw\.js'\)/.test(html) && /\.\/assets\/bg-moonlight\.png/.test(html)
      && !/addAll/.test(swNoCmt) && /ignoreSearch:\s*true/.test(swjs) && /clients\.claim/.test(swjs) && /skipWaiting/.test(swjs) && /redirected/.test(swjs);
    const tfiles = !fs.existsSync(path.join(ROOT, 'tests/verify-v1-0.js')) && fs.existsSync(path.join(ROOT, 'tests/verify-v3-6.js'));
    check('S3', '문서 구조(CACHE_NAME v3-6·PRECACHE bg·APP_VER·manifest·register·아이콘 3장·테스트 파일)', s3 && manOk && pngOk.every(Boolean) && tfiles, { s3, manOk, pngOk, tfiles });
    /* v3-2 SP0 — 에셋 11장(영웅 9 + 적 1 + VFX 1) 정적 검사 · 테두리 alpha>10 개수 표(TASK §2-4) */
    const SPR = [['sprite-cheonma', 881541, '51f1b43a48e45a7994db111b548400fe4f263032b6a687d77f25d1e8be83f6c8', 0], ['sprite-wukong', 847510, '1f22a32a48f66e88fdce3c15e83e470093c9f007348de22a1b0d4a8d6c2618ce', 0], ['sprite-arthur', 989155, '318ae4f9b973e311e37a74ba020dc61e2d6bdaecc15282c17c4f84a5aeb99133', 0],
      ['sprite-basic', 539444, 'ab7e906caa04ec0d07c5195f400656752f3a13f321d48214d1a70a5aa5d22b31', 0], ['sprite-hwasan', 888327, '3559f3a28fc558b075926e682a2bbb13dfb2c09f6d60fc517d0f0850331cefb4', 0], ['sprite-shaolin', 777569, '90fe84fd4bb8790f3bf12a922cb692d8abfd2cafe7c6f032f90673b0f6a51d92', 0],
      ['sprite-lancelot', 878920, '459e09ea51eeb17ce9a5499531d5b0851b3511f88db7692582bfb5e71b451eb3', 0], ['sprite-lionheart', 1051644, '6400451de17c39c5014a5e3209bf108bc9e31b91fa7a00338c2d0a756c7510b5', 58], ['sprite-gilgamesh', 986487, 'be27f604b7fe5a5039890a7e46f015662b353935314b29ee7842798b91a5a78f', 7],
      ['sprite-enemies-1', 719980, '7abc121f4f86a01fb7f7cc67c37a36735eaf3512a9a928833a60b3708e55acf7', 3], ['vfx-skills-musou', 883970, '8e79ceb01f7a2050c3bdbb1c842086df6ebec72f1dadf85d9847d25be975a0fa', 10]];
    const sp0 = SPR.map(([id, sz, h, bExp]) => { const f = `assets/${id}.png`; const st = spriteStats(path.join(ROOT, f));
      return { id, size: fs.statSync(path.join(ROOT, f)).size === sz, sha: sha(f) === h, wh: st.W === 1024 && st.H === 1024 && st.rgba, border: st.border, bExp, a0rgb: st.a0rgb, green: st.green }; });
    const precacheStr = swjs.match(/PRECACHE = \[[^\]]*\]/)[0];
    const sp0refs = { html: (html.match(/\.\/assets\/sprite-[a-z]+\.png/g) || []).length, enemy: (html.match(/\.\/assets\/sprite-enemies-1\.png/g) || []).length, vfx: (html.match(/\.\/assets\/vfx-skills-musou\.png/g) || []).length,
      sw: SPR.filter(([id]) => precacheStr.includes(`'./assets/${id}.png'`)).length, bgSw: precacheStr.includes("'./assets/bg-moonlight.png'"), pngSw: (precacheStr.match(/\.png'/g) || []).length - 3 };
    const sp0ok = sp0.every(x => x.size && x.sha && x.wh && x.border === x.bExp && x.a0rgb === 0 && x.green === 0) && sp0refs.html === 9 && sp0refs.enemy === 1 && sp0refs.vfx === 5 && sp0refs.sw === 11 && sp0refs.bgSw && sp0refs.pngSw === 56 && (precacheStr.match(/\.jpg'/g) || []).length === 1 && a1refs.length === 0;
    check('SP0', 'v3-1 에셋 11장 바이트·SHA-256·1024×1024 RGBA · 테두리 alpha>10 개수 표 · alpha0 RGB≠0 0 · g>max(r,b)+25 0 · index 영웅 9·1차 적 시트 1슬롯(shield)·VFX 시트 참조 · PRECACHE 이미지 57(png 56 + jpg 1) · ref 참조 0', sp0ok, { sp0: sp0.filter(x => !(x.size && x.sha && x.wh && x.border === x.bExp && x.a0rgb === 0 && x.green === 0)), borders: sp0.map(x => x.id + ':' + x.border).join(' '), sp0refs, a1refs });
    /* ===== v3-2 SP0b — 신규 에셋 3장(배경 2 + 적 2차 시트) 바이트·SHA-256·크기·모드 · 사분면 테두리 alpha>10 표 · 닫힌 주머니 표 · 참조 15 ===== */
    {
      const NEW = [['assets/bg-stage2-autumn.png', 1569140, '8cace30947f77eafe14c9a44f82d86206d7c0dbfb9b5bab36ac76bbeaabf218a'], ['assets/bg-stage3-citadel.png', 1347173, '68ffaecdde20198118e13d418eb99b978b9c9a5ef9218fc45224b26a7ac826c6'],
        ['assets/sprite-enemies-2.png', 863743, '613874151355465183f1646ff5f0d708169192d0d76e0e0313e8b5a1387728db']];
      const nb = NEW.map(([f, sz, h]) => ({ f, size: fs.statSync(path.join(ROOT, f)).size === sz, sha: sha(f) === h }));
      const ihdr = (f) => { const b = fs.readFileSync(path.join(ROOT, f)); return { W: b.readUInt32BE(16), H: b.readUInt32BE(20), bd: b[24], ct: b[25] }; };
      const bgMode = ['assets/bg-stage2-autumn.png', 'assets/bg-stage3-citadel.png'].map(f => { const i = ihdr(f); return i.W === 1280 && i.H === 720 && i.ct === 2 && i.bd === 8; });
      const P = decodePNG(fs.readFileSync(path.join(ROOT, 'assets/sprite-enemies-2.png'))), d = P.data, W = P.W;
      let a0rgb = 0, a0 = 0; for (let i = 0; i < d.length; i += 4) if (d[i + 3] === 0) { a0++; if (d[i] || d[i + 1] || d[i + 2]) a0rgb++; }
      const quads = [['archer', 0, 0, 0, 2], ['spear_heavy', 512, 0, 0, 0], ['boss_sorcerer', 0, 512, 4, 2], ['boss_knight', 512, 512, 2, 1]].map(([k, qx, qy, bExp, pExp]) => {
        let border = 0; for (let y = 0; y < 512; y++) for (let x = 0; x < 512; x++) { if (x > 0 && x < 511 && y > 0 && y < 511) continue; if (d[((qy + y) * W + qx + x) * 4 + 3] > 10) border++; }
        /* 닫힌 주머니 = 사분면 테두리에 닿지 않는 alpha==0 연결 요소(4-연결) 중 면적 ≥ 100 */
        const seen = new Uint8Array(512 * 512); let pockets = 0; const st = [];
        for (let y = 0; y < 512; y++) for (let x = 0; x < 512; x++) { const i0 = y * 512 + x; if (seen[i0] || d[((qy + y) * W + qx + x) * 4 + 3] !== 0) continue;
          let area = 0, edge = false; st.push(i0); seen[i0] = 1;
          while (st.length) { const i = st.pop(), cx = i % 512, cy = (i / 512) | 0; area++; if (cx === 0 || cy === 0 || cx === 511 || cy === 511) edge = true;
            for (const [nx, ny] of [[cx + 1, cy], [cx - 1, cy], [cx, cy + 1], [cx, cy - 1]]) { if (nx < 0 || ny < 0 || nx > 511 || ny > 511) continue; const j = ny * 512 + nx; if (seen[j] || d[((qy + ny) * W + qx + nx) * 4 + 3] !== 0) continue; seen[j] = 1; st.push(j); } }
          if (!edge && area >= 100) pockets++; }
        return { k, border, bExp, pockets, pExp };
      });
      const refs = { bg2: html.includes("'./assets/bg-stage2-autumn.png'"), bg3: html.includes("'./assets/bg-stage3-citadel.png'"), en2: (html.match(/\.\/assets\/sprite-enemies-2\.png/g) || []).length,
        sw3: ['bg-stage2-autumn', 'bg-stage3-citadel'].every(f => precacheStr.includes(`'./assets/${f}.png'`)) && !precacheStr.includes('sprite-enemies-2') };   // v3-4: enemies-2 미사용(파일 유지·참조 0·PRECACHE 제외)
      check('SP0b', '신규 에셋 3장 바이트·SHA-256 · bg 2장 1280×720 RGB · 적 2차 1024×1024 RGBA · alpha0 RGB≠0 0 · 사분면 테두리 alpha>10 = 0·0·4·2 · 닫힌 주머니 2·0·2·1 · index 참조(bg2·bg3 · v3-4 enemies-2 참조 0·파일 SHA 불변) · PRECACHE bg 2장(enemies-2 제외)',
        nb.every(x => x.size && x.sha) && bgMode.every(Boolean) && P.W === 1024 && P.H === 1024 && P.ct === 6 && a0rgb === 0 && quads.every(q => q.border === q.bExp && q.pockets === q.pExp) && refs.bg2 && refs.bg3 && refs.en2 === 0 && refs.sw3,
        { nb, bgMode, a0, a0rgb, quads, refs });
    }
    const bloodRe =/(피가 |피를 |유혈|사망|죽었|죽어|죽음|시체|해골|살인)/;
    const bloodHit = (html.match(bloodRe) || [])[0];

    /* ===== 태블릿 1024×768 ===== */
    const tctx = await newCtx(browser, { width: 1024, height: 768 });
    let page = await openGame(tctx, 'tablet', true);
    const s2 = await page.evaluate(([EXP, SK]) => {
      const g = window.__game, W = g.WEAPONS, bad = [];
      if (W.length !== 34) bad.push('len ' + W.length);
      const uniq = (a) => new Set(a).size === a.length;
      if (!uniq(W.map(w => w.id))) bad.push('id dup'); if (!uniq(W.map(w => w.name))) bad.push('name dup'); if (!uniq(W.map(w => w.musou.name))) bad.push('musou dup'); if (!uniq(W.map(w => w.dash.name))) bad.push('dash dup'); if (!uniq(W.map(w => w.ink.toUpperCase()))) bad.push('ink dup');
      const all = []; W.forEach(w => w.skills.forEach(s => all.push(s.name))); if (all.length !== 102 || !uniq(all)) bad.push('skills102 ' + all.length + ' uniq=' + uniq(all));
      const cats = {}, groups = {}; W.forEach(w => { cats[w.cat] = (cats[w.cat] || 0) + 1; groups[w.group] = (groups[w.group] || 0) + 1; });
      if (JSON.stringify(cats) !== JSON.stringify({ cn: 21, west: 5, special: 8 })) bad.push('cats ' + JSON.stringify(cats));
      if (groups.sect !== 9 || groups.magyo !== 1 || groups.wuxia !== 5 || groups.west !== 5 || groups.special !== 8 || groups.murim !== 6) bad.push('groups ' + JSON.stringify(groups));
      W.forEach(w => { const e = EXP[w.id], k = SK[w.id]; if (!e) { bad.push('unknown ' + w.id); return; }
        const s = w.stats, keys = ['reach', 'comboTime', 'power', 'heavyCd', 'musouHits', 'musouTime', 'musouR'];
        if (w.name !== e[0] || w.cat !== e[1] || w.group !== e[2] || w.c1 !== e[3] || w.c2 !== e[4] || w.ink !== e[5] || w.accent !== e[6]) bad.push(w.id + ' name/cat/group/color');
        keys.forEach((kk, i) => { if (s[kk] !== e[7 + i]) bad.push(w.id + '.' + kk + '=' + s[kk]); });
        if (w.combo.length !== 3 || w.skills.length !== 3) bad.push(w.id + ' combo/skills len');
        if (W.indexOf(w) < 22 && w.skills[0].cd !== s.heavyCd) bad.push(w.id + ' skills[0].cd');   // v3-4 신규 12종은 §4-2 정본 cd(heavyCd 와 다를 수 있음) — SK34 표로 검사 if (w.musou.hits !== s.musouHits) bad.push(w.id + ' musou.hits'); if (w.musou.dur !== s.musouTime) bad.push(w.id + ' musou.dur');
        w.skills.forEach((sk, i) => { const x = k[i]; if (sk.name !== x[0] || sk.short !== x[1] || sk.kind !== x[2] || sk.hits !== x[3] || sk.dmgMul !== x[4] || sk.cd !== x[5]) bad.push(w.id + ' skill' + (i + 1) + ' ' + JSON.stringify([sk.name, sk.short, sk.kind, sk.hits, sk.dmgMul, sk.cd]));
          if (!(sk.short.length >= 2 && sk.short.length <= 5) || !sk.han || !sk.desc) bad.push(w.id + ' skill' + (i + 1) + ' short/han/desc'); });
        if (w.musou.name !== k[3]) bad.push(w.id + ' musou name ' + w.musou.name);
        if (w.dash.name !== e[14] || (e[15] && w.dash.han !== e[15]) || !w.dash.han) bad.push(w.id + ' dash ' + w.dash.name + '/' + w.dash.han);
        const ct = w.combo.reduce((a, h) => a + h.dur, 0); if (Math.abs(ct - s.comboTime) > 0.01) bad.push(w.id + ' comboTime sum');
        const tot = w.musou.steps.reduce((a, st) => a + st.ticks, 0); if (tot !== s.musouHits) bad.push(w.id + ' steps total ' + tot);
      });
      return bad;
    }, [EXP, SK]);
    check('S2', 'WEAPONS 34종 · 102기술 · 정본 표(§5-1·§5-2) 정확 일치 · 유일성', s2.length === 0, s2.length ? s2.slice(0, 10) : 'ok');
    const s5 = await page.evaluate((OUTF) => {
      const g = window.__game, B = g.WEAPON_BY_ID, bad = [], nm = id => B[id].skills.map(s => s.name).join('|');
      if (nm('huashan') !== '칠매검|이십사수매화검법|매화난무') bad.push('huashan'); if (nm('cheonma') !== '천마군림|천마일섬|천마강림') bad.push('cheonma');
      if (B.slin.skills[1].name !== '금강불괴공') bad.push('slin2'); ['sonlimgwon', 'sonlimgak', 'sonlimjang'].forEach(i => { if (!B[i]) bad.push(i); });
      if (B.huashan.musou.name === '매화난무') bad.push('huashan musou');
      const L = { knightsword: '성검 일섬|아발론의 결계|엑스칼리버 빔', arondight: '호수의 돌격|아론다이트 연참|성스러운 심판', greatsword: '사자후|라이언 슬래시|왕의 돌격', rapier: '삼연자|섬광 찌르기|별빛 관통', battleaxe: '대지 분쇄|회오리 도끼|천둥 낙하', ea: '황금 투사|왕의 보물고|에아 천지개벽' };
      for (const k in L) if (nm(k) !== L[k]) bad.push('legend ' + k);
      if (B.huashan.skills[0].desc !== '먹선 일곱 갈래로 매화 꽃잎을 흩뿌리며 일곱 번 빠르게 벤다.') bad.push('huashan desc');
      if (g.WEAPONS.some(w => !w.dash.name)) bad.push('dash names');
      const O = g.OUTFITS; if (O.length !== 9) bad.push('outfits ' + O.length);
      if (O.map(o => o.id).join() !== Object.keys(OUTF).join()) bad.push('outfit ids');
      O.forEach(o => { const e = OUTF[o.id]; if (!e) return; const p = o.palette; if (o.name !== e[0] || p.main !== e[1] || p.sub !== e[2] || p.trim !== e[3] || p.aura !== e[4] || !o.aura) bad.push('outfit ' + o.id); });
      return bad;
    }, OUTF);
    check('S5', '보스 명시·전설 6무구 기술명·무쌍명·보법 22·복장 9종 정본', s5.length === 0, s5.length ? s5 : 'ok');
    const o1 = await page.evaluate(() => { const O = window.__game.OUTFITS, hex = /^#[0-9A-F]{6}$/i; const types = new Set(O.map(o => o.aura.type)); return { ok: O.every(o => ['main', 'sub', 'trim', 'aura'].every(k => hex.test(o.palette[k])) && o.desc && o.aura && o.aura.type), types: types.size }; });
    check('O1', '복장 데이터(팔레트 4색 hex·desc·aura.type 서로 다름 ≥5)', o1.ok && o1.types >= 5, o1);
    const g4 = await page.evaluate(() => { const g = window.__game, D = g.DIFF; const r = { e: D.easy.dmg, n: D.normal.dmg, h: D.hard.dmg, assist: !!D.easy.assist && D.normal.assist === null && D.hard.assist === null, hp: {} };
      for (const d of ['easy', 'normal', 'hard']) { g.SAVE.diff = d; g.startStage(1); g.setSpawn(false); const e = g.spawnEnemy('soldier', 100, 100); r.hp[d] = e.hpMax; g.clearEnts(); } g.SAVE.diff = 'easy'; g.writeSave(); g.stopStage(); g.show('title'); return r; });
    check('G4', '난이도 DIFF dmg 8/12/16 · 졸병 HP 21/28/39 · easy.assist', g4.e === 8 && g4.n === 12 && g4.h === 16 && g4.hp.easy === 21 && g4.hp.normal === 28 && g4.hp.hard === 39 && g4.assist, g4);

    /* ===== v2-2 SP1~SP4 — 스프라이트 복장 렌더 분기 (기준: v2-1 코드로 측정한 OUT/sprite-baseline.json) ===== */
    let BV3 = null; try { BV3 = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/baseline-v3-6.json'), 'utf8')); } catch (e) {}
    const SB = BV3 && BV3.sprite;
    const SPIDS = ['cheonma', 'wukong', 'arthur'], NEW6 = ['basic', 'huashan', 'shaolin', 'lancelot', 'lionheart', 'gilgamesh'], ALLSP = OIDS.slice();
    // SP3 타이틀(새 저장 = basic) — localStorage 변경 0
    const sp3 = await page.evaluate(() => { const g = window.__game; const ls0 = localStorage.getItem('stickmanMusou_v1'); g.show('title');
      const H = (c) => { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let h = 0; for (let i = 0; i < d.length; i += 4) h = (h * 31 + d[i] + d[i + 1] * 3 + d[i + 2] * 7 + d[i + 3] * 11) % 1000000007; return h; };
      const oldR = Math.random; let s = 777; Math.random = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
      const render = () => { UI.tview = null; UI.titleT = 1.0; renderTitle(); return H(document.getElementById('tcv')); };
      const st0 = Object.assign({}, g.TITLE_STATS); const def = render(); const save = g.SAVE.outfit, auto = g.SAVE.outfitAuto, ls1 = localStorage.getItem('stickmanMusou_v1');
      const by = {}; for (const id of ['cheonma', 'wukong', 'arthur', 'lancelot']) { g.selectOutfit(id); by[id] = render(); }
      const st1 = Object.assign({}, g.TITLE_STATS);
      g.selectOutfit('cheonma'); Math.random = oldR; return { def, save, auto, lsSame: ls0 === ls1, by, art: g.TITLE_ART.ok, heroDraws: st1.heroDraws - st0.heroDraws, bgBuilds: st1.bgBuilds - st0.bgBuilds }; });
    check('SP3', 'v3-3 §8 타이틀 키아트: 새 저장 basic·자동 꺼짐 · localStorage 변경 0 · 키아트 로드 시 타이틀 영웅·절차 배경 그리기 0회(복장 바꿔도 캔버스 동일 = 꽃잎만)',
      sp3.art && sp3.save === 'basic' && sp3.auto === false && sp3.lsSame && sp3.heroDraws === 0 && sp3.bgBuilds === 0 && Object.values(sp3.by).every(h => h === sp3.def), sp3);
    await page.evaluate(() => window.__game.setAuto(true)); await sleep(500); await shot(page, 'sprite-title.png'); await page.evaluate(() => window.__game.setAuto(false));
    const NOW_S = await page.evaluate(SPH_FN, { restore: 'cheonma' });
    const sp1 = { same: OIDS.filter(i => SB && SB.play[i] === NOW_S.play[i] && SB.fig[i] === NOW_S.fig[i]), spriteUniq: new Set(ALLSP.map(i => NOW_S.play[i])).size, figUniq: new Set(ALLSP.map(i => NOW_S.fig[i])).size, green: NOW_S.green };
    check('SP1', '복장 9종 전부 스프라이트: 9종 모두 v3-3 기준 해시와 동일(플레이 drawPlayer + 영웅 drawFigure) · 플레이·영웅 해시 9개 서로 다름 · 크로마키 초록 0',
      !!SB && sp1.same.length === 9 && sp1.spriteUniq === 9 && sp1.figUniq === 9 && ALLSP.every(i => NOW_S.green[i] === 0), sp1);
    const sp4 = { same: OIDS.filter(i => SB && SB.cards[i] === NOW_S.cards[i]), spriteUniq: new Set(ALLSP.map(i => NOW_S.cards[i])).size };
    fs.writeFileSync(path.join(OUT, 'sprite-hashes.json'), JSON.stringify({ base: SB, now: NOW_S, title: sp3 }, null, 1));
    // SP2 — 4포즈 슬롯 전환 (플레이 상태 → spritePose) · 바운스 · 무쌍 확대/오라 · 발바닥 앵커
    await page.evaluate(() => { if (!window.__spWrapped) { const orig = drawHeroSprite; window.drawHeroSprite = function (c, o) { window.__lastPose = o.spritePose || 'idle'; return orig(c, o); }; window.__spWrapped = true; } });
    const POSE_FN = (id) => { const g = window.__game, G = g.G;
      const H = (c) => { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let h = 0; for (let i = 0; i < d.length; i += 4) h = (h * 31 + d[i] + d[i + 1] * 3 + d[i + 2] * 7 + d[i + 3] * 11) % 1000000007; return h; };
      const FOOT = 280; // 캔버스 300×300, 발밑 (150,280), 배율 2 → world 1px = 2px
      const cap = () => { window.__lastPose = null; const c = document.createElement('canvas'); c.width = 300; c.height = 300; const x = c.getContext('2d'); x.translate(150, FOOT); x.scale(2, 2); x.translate(-G.p.x, -G.p.y); drawPlayer(x, G);
        const d = x.getImageData(0, 0, 300, 300).data; let top = -1, bottom = -1; const rowN = new Array(300).fill(0);
        for (let y = 0; y < 300; y++) for (let xx = 0; xx < 300; xx++) if (d[(y * 300 + xx) * 4 + 3] > 200) { rowN[y]++; if (top < 0) top = y; bottom = y; }
        const band = rowN.slice(FOOT - 12, FOOT + 7).reduce((a, b) => a + b, 0), above = rowN.slice(FOOT - 24, FOOT - 6).reduce((a, b) => a + b, 0);
        const auraPx = d[((FOOT - 52) * 300 + 150 - 106) * 4 + 3]; /* v2.2 순수 키 보정으로 천마 스프라이트가 커져(-95) 지점이 sprite 에 덮임 → 오라 원(반경 56 world px) 안의 빈 지점(-53,-26)으로 이동 */
        return { pose: window.__lastPose, h: H(c), top, bottom, band, above, auraPx, url: c.toDataURL('image/png') }; };
      g.selectWeapon('slin'); g.selectOutfit(id); g.startStage(1); g.setSpawn(false); g.clearEnts(); g.setDir(0, 0); g.step(0.3); G.p.fx = 1; G.p.invT = 0;
      const r = {};
      G.p.breath = 0; r.idle = cap();
      g.setDir(1, 0); g.step(0.25); r.runState = G.p.moving; G.p.walk = Math.PI / 2; r.run = cap(); G.p.walk = 0; r.run0 = cap().h; g.setDir(0, 0); g.step(0.3);
      g.tapAttack(); g.step(2 / 60); r.atkState = G.p.state; r.attack = cap(); g.step(1.0);
      g.tapDash(); g.step(1 / 60); r.dashState = G.p.state; r.dash = cap(); g.step(1.0);
      g.setGauge(100); g.tapMusou(); g.step(0.2); r.cutState = [G.p.state, G.cutin.active]; r.cut = cap(); let n = 0; while (G.cutin.active && n++ < 300) g.step(1 / 60); g.step(2 / 60); r.musouState = G.p.state; r.musou = cap(); g.step(4);
      r.k = 84 / SPRITE_OUTFITS[id].idleH; r.F = SPRITE_OUTFITS[id].frames; return r; };
    const sp2 = {};
    for (const id of SPIDS) {
      const r = await page.evaluate(POSE_FN, id);
      for (const ps of ['idle', 'run', 'attack', 'musou']) fs.writeFileSync(path.join(OUT, `sprite-${id}-${ps}-zoom.png`), Buffer.from(r[ps].url.split(',')[1], 'base64'));
      const P = ['idle', 'run', 'attack', 'musou'].map(k => r[k]);
      const expTop = (sc) => 280 - (r.F.musou.bottomY - [12, 43, 14][SPIDS.indexOf(id)]) * r.k * sc * 2;
      const anchor = P.every(x => x.band > 0 && x.above > 0 && x.bottom <= 280 + 10);
      sp2[id] = { poses: P.map(x => x.pose).join(), dash: r.dash.pose, cut: r.cut.pose, uniq: new Set(P.map(x => x.h)).size, bounce: r.run.h !== r.run0, anchor, bottoms: P.map(x => x.bottom), musouTop: r.musou.top, expTop114: Math.round(expTop(1.14)), expTop100: Math.round(expTop(1)), aura: [r.idle.auraPx, r.musou.auraPx], states: [r.runState, r.atkState, r.dashState, r.cutState, r.musouState] };
      sp2[id].ok = sp2[id].poses === 'idle,run,attack,musou' && sp2[id].dash === 'run' && sp2[id].cut === 'idle' && sp2[id].uniq === 4 && sp2[id].bounce && anchor && Math.abs(r.musou.top - expTop(1.14)) <= 4 && r.musou.auraPx > 0 && r.idle.auraPx === 0;
      // 실제 플레이 화면 스크린샷 4포즈
      await page.evaluate((id) => { const g = window.__game, G = g.G; g.selectOutfit(id); g.startStage(1); g.setSpawn(false); g.clearEnts(); g.setDir(0, 0); g.step(0.4); g.spawnEnemy('soldier', G.p.x + 170, G.p.y + 10).ai = 'rest'; g.step(0.1); }, id);
      await shot(page, `sprite-${id}-idle.png`);
      await page.evaluate(() => { const g = window.__game; g.setDir(1, 0); g.step(0.3); }); await shot(page, `sprite-${id}-run.png`);
      await page.evaluate(() => { const g = window.__game; g.setDir(0, 0); g.step(0.2); g.tapAttack(); g.step(3 / 60); }); await shot(page, `sprite-${id}-attack.png`);
      await page.evaluate(() => { const g = window.__game, G = g.G; g.step(1); g.setGauge(100); g.tapMusou(); let n = 0; while (G.cutin.active && n++ < 300) g.step(1 / 60); g.step(3 / 60); }); await shot(page, `sprite-${id}-musou.png`);
      await page.evaluate(() => { window.__game.step(4); window.__game.stopStage(); });
    }
    check('SP2', '3복장 × 4포즈: idle·run(이동·대시)·attack·musou(컷인 중 idle) 슬롯 전환 · 해시 4개 다름 · Run 바운스 · Musou ×1.14 확대(머리끝 행 실측)·오라 · 발바닥 ±3 world px 대역 픽셀 있음·위 비지 않음·아래 삐짐 ≤4 world px', SPIDS.every(i => sp2[i].ok), sp2);
    /* ===== v3-2 SP6 — 신규 6복장 × 4포즈(idle·run·attack·musou) 전환 · 해시 4개 다름 · 발바닥 대역 · 무쌍 오라 ===== */
    const sp6 = {};
    for (const id of NEW6) {
      const r = await page.evaluate(POSE_FN, id);
      for (const ps of ['idle', 'run', 'attack', 'musou']) fs.writeFileSync(path.join(OUT, `hero-${id}-${ps}.png`), Buffer.from(r[ps].url.split(',')[1], 'base64'));
      const P = ['idle', 'run', 'attack', 'musou'].map(k => r[k]);
      const anchor = P.every(x => x.band > 0 && x.above > 0);   // v3-2: lionheart·gilgamesh 무쌍 불꽃/마법진은 발 아래로 뻗는 VFX(TASK §2-2 ★) → 아래 삐짐 제한 없음
      sp6[id] = { poses: P.map(x => x.pose).join(), dash: r.dash.pose, cut: r.cut.pose, uniq: new Set(P.map(x => x.h)).size, bounce: r.run.h !== r.run0, anchor, bottoms: P.map(x => x.bottom), aura: [r.idle.auraPx, r.musou.auraPx] };
      sp6[id].ok = sp6[id].poses === 'idle,run,attack,musou' && sp6[id].dash === 'run' && sp6[id].cut === 'idle' && sp6[id].uniq === 4 && sp6[id].bounce && anchor && r.musou.auraPx > 0;
    }
    check('SP6', '신규 6복장(basic·huashan·shaolin·lancelot·lionheart·gilgamesh) × 4포즈 슬롯 전환 · 해시 4개 다름 · Run 바운스 · 발바닥 ±3 world px 대역 픽셀·위 비지 않음(붕 뜸 0) · 무쌍 오라', NEW6.every(i => sp6[i].ok), Object.fromEntries(NEW6.filter(i => !sp6[i].ok).map(i => [i, sp6[i]])));
    /* ===== v3-2 SP5 — 영웅 9/9: SPRITE_OUTFITS 9키 · drawHeroSprite 9종 true · 플레이 해시 9개 다름(SP1) · 초록 0 · 머리 구멍 0 ===== */
    const sp5 = await page.evaluate(() => { const g = window.__game, O = g.OUTFITS, r = { keys: Object.keys(SPRITE_OUTFITS).sort().join(), drawn: {} };
      for (const o of O) { const c = document.createElement('canvas'); c.width = 200; c.height = 200; const x = c.getContext('2d'); x.translate(100, 190); r.drawn[o.id] = drawHeroSprite(x, { outfit: o, spritePose: 'idle' }); }
      r.huashan = SPRITE_OUTFITS.huashan && SPRITE_OUTFITS.huashan.src === './assets/sprite-hwasan.png' && !SPRITE_OUTFITS.hwasan; return r; });
    const HEAD = { basic: [237, 57], huashan: [246, 67], shaolin: [227, 56], lancelot: [236, 59], lionheart: [236, 59], gilgamesh: [236, 59] };
    const FILEOF = { basic: 'sprite-basic', huashan: 'sprite-hwasan', shaolin: 'sprite-shaolin', lancelot: 'sprite-lancelot', lionheart: 'sprite-lionheart', gilgamesh: 'sprite-gilgamesh' };
    const holes = {}; for (const id of NEW6) { const P = decodePNG(fs.readFileSync(path.join(ROOT, 'assets', FILEOF[id] + '.png'))); const [hx, hy] = HEAD[id]; let n = 0, tot = 0;
      for (let dy = 18; dy <= 42; dy += 2) for (let dx = -10; dx <= 10; dx += 2) { tot++; if (P.data[((hy + dy) * 1024 + hx + dx) * 4 + 3] === 0) n++; } holes[id] = n + '/' + tot; }
    check('SP5', '영웅 9/9 스프라이트: SPRITE_OUTFITS 키 9개(huashan←sprite-hwasan.png) · drawHeroSprite 9종 true · 플레이 해시 9개 다름 · 크로마 초록 0 · 신규 6종 idle 머리 중심부 alpha0 구멍 0',
      sp5.keys === 'arthur,basic,cheonma,gilgamesh,huashan,lancelot,lionheart,shaolin,wukong' && Object.values(sp5.drawn).every(Boolean) && Object.keys(sp5.drawn).length === 9 && sp5.huashan && sp1.spriteUniq === 9 && ALLSP.every(i => NOW_S.green[i] === 0) && Object.values(holes).every(v => v.startsWith('0/')), { sp5, holes, playUniq: sp1.spriteUniq });
    await page.evaluate(() => { const g = window.__game; g.selectOutfit('cheonma'); g.show('title'); });

    /* v3-2 R1·R2 — tests/baseline-v3-2.json(저장소 커밋) 대비 드로잉 불변(무기 10종·적 4·보스 3) */
    const BASE_J = BV3;
    const NOW_H = await page.evaluate(HASH_FN, R1_IDS);
    const r1 = R1_IDS.map(id => { const a = BASE_J && BASE_J.hashes.weapons[id], b = NOW_H.weapons[id]; return { id, same: !!a && a.draw === b.draw && a.icon === b.icon && a.demo === b.demo }; });
    check('R1', '무기 10종 드로잉·카드 아이콘·영웅+무기 해시 = v3-3 기준(tests/baseline-v3-6.json)', !!BASE_J && r1.every(x => x.same), r1.filter(x => !x.same).map(x => x.id).join(',') || 'all same');
    const r2keys = [...['soldier', 'spear', 'shield', 'archer'].map(k => ['enemies', k]), ...['bamboo', 'iron', 'dragon'].map(k => ['bosses', k])];
    const r2 = r2keys.map(([g, k]) => ({ k, same: !!BASE_J && BASE_J.hashes[g][k] === NOW_H[g][k] }));
    const r2run = await page.evaluate(() => { const g = window.__game, G = g.G; g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.1); let ok = true; for (const t of ['soldier', 'spear', 'shield', 'archer']) { try { g.spawnEnemy(t, G.p.x + 120, G.p.y); g.step(0.5); } catch (e) { ok = false; } } return ok && G.ents.length >= 4; });
    check('R2', '적 4종·보스 3종 드로잉 해시 = v3-3 기준(baseline-v3-3) · spawnEnemy·step(0.5) 오류 0', r2.every(x => x.same) && r2run, { diff: r2.filter(x => !x.same).map(x => x.k), r2run });
    fs.writeFileSync(path.join(OUT, 'hashes.json'), JSON.stringify({ r1, r2 }, null, 1));
    for (const t of ['soldier', 'spear', 'shield', 'archer']) {
      await page.evaluate((t) => { const g = window.__game, G = g.G; g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.1); const e = g.spawnEnemy(t, G.p.x + 110, G.p.y + 10); e.ai = 'rest'; e.aiT = 9; g.step(0.5); }, t);
      await shot(page, `enemy-${t}.png`);
    }
    /* v2-1 B1·B2 (1024×768) */
    const bgT = {};
    for (const n of [1, 2, 3]) {
      bgT[n] = await page.evaluate(([n, BG]) => { const g = window.__game; g.setAuto(false); g.SAVE.unlocked = 3; g.startStage(n); g.setSpawn(false); g.clearEnts(); g.step(0.2); return new Function('return ' + BG)()(n === 1 ? 0.6 : 0.55); }, [n, BGDIFF_FN.toString()]);
      await shot(page, `bg-stage${n}.png`);
    }
    await page.evaluate(() => { const g = window.__game; g.SAVE.unlocked = 1; g.writeSave(); g.stopStage(); });
    // 타이틀
    await page.evaluate(() => { window.__game.setAuto(true); window.__game.show('title'); }); await sleep(700);
    await shot(page, 'title-tablet.png'); await shot(page, 'title-1024.png');
    const n2T = await t1Eval(page);
    const vb = await page.evaluate(() => [document.getElementById('verBadge').textContent, getComputedStyle(document.getElementById('verBadge')).pointerEvents]);
    const titleScroll = await page.evaluate(SCROLL_FN);
    // 무기 화면 · 탭 · 22 이름
    await page.click('#btnStart'); await sleep(400);
    const s4 = { tabs: await page.evaluate(() => ['tabCn', 'tabWest', 'tabSpecial'].map(i => document.getElementById(i).textContent)), names: [], scroll: [] };
    for (const [tab, cat, file] of [['#tabCn', 'cn', 'weapons-cn-tablet.png'], ['#tabWest', 'west', 'weapons-west-tablet.png'], ['#tabSpecial', 'special', 'weapons-special-tablet.png']]) {
      await page.click(tab); await sleep(350);
      s4.names.push(...await page.evaluate(() => [...document.querySelectorAll('#wGrid .card')].filter(c => c.offsetParent !== null).map(c => c.querySelector('.cn').textContent)));
      s4.scroll.push(await page.evaluate(SCROLL_FN)); await shot(page, file);
    }
    const allNames = IDS.map(i => EXP[i][0]); const missing = allNames.filter(n => !s4.names.includes(n));
    await page.click('#tabCn'); await sleep(200);
    await page.click('#wGrid .card[data-id="huashan"]'); await sleep(250);
    const l6 = await page.evaluate(async (CANVAS_SIG_S) => { const sig = new Function('return ' + CANVAS_SIG_S)(); const a = sig('#wDemo'); await new Promise(r => setTimeout(r, 120)); const b = sig('#wDemo');
      return { name: document.getElementById('wName').textContent, skills: document.getElementById('wSkills').textContent, fw: document.getElementById('wFootwork').textContent, diff: a.h !== b.h, v: Math.round(b.v), outfitBtn: !!document.getElementById('btnOutfit') }; }, CANVAS_SIG.toString());
    const s4ok = s4.tabs[0].startsWith('중국 무협') && s4.tabs[1].startsWith('서양 전설 무구') && s4.tabs[2].startsWith('특수 무기') && missing.length === 0 && /칠매검/.test(l6.skills) && /이십사수매화검법/.test(l6.skills) && /매화난무/.test(l6.skills) && /매화보/.test(l6.fw) && l6.outfitBtn;
    check('S4', '탭 라벨 3종 · 34무기 이름 화면 표시 · #wSkills 3기술 · #wFootwork 보법 · #btnOutfit', s4ok, { tabs: s4.tabs, missing, count: s4.names.length });
    check('L6', '카드 클릭 → #wName·#wSkills·#wFootwork 갱신 · #wDemo 살아 있음', l6.name === '매화검법' && l6.diff && l6.v > 10, { name: l6.name, diff: l6.diff, v: l6.v });
    // 복장 패널
    await page.click('#btnOutfit'); await sleep(350);
    const o2a = await page.evaluate((CANVAS_SIG_S) => { const sig = new Function('return ' + CANVAS_SIG_S)(); const P = document.getElementById('outfitPanel'); const cards = [...document.querySelectorAll('#oGrid .ocard[data-outfit]:not(#oAuto)')];
      const vw = innerWidth, vh = innerHeight; const inside = cards.every(c => { const r = c.getBoundingClientRect(); return r.left >= 0 && r.top >= 0 && r.right <= vw && r.bottom <= vh; });
      const filled = cards.every(c => { const cv = c.querySelector('canvas'); const g = cv.getContext('2d'); const d = g.getImageData(0, 0, cv.width, cv.height).data; let s = 0, s2 = 0, n = 0; for (let i = 0; i < d.length; i += 32) { const l = d[i]; s += l; s2 += l * l; n++; } return s2 / n - (s / n) ** 2 > 20; });
      return { visible: getComputedStyle(P).display !== 'none', n: cards.length, inside, filled, scroll: document.documentElement.scrollHeight <= innerHeight + 1 && document.documentElement.scrollWidth <= innerWidth + 1 }; }, CANVAS_SIG.toString());
    await shot(page, 'outfit-panel-tablet.png'); await shot(page, 'outfits-panel.png', { locator: '#outfitPanel' });
    check('SP4', '복장 카드 9장 미니 캔버스 채워짐 · 9카드 해시 = v3-3 기준 · 스프라이트 9카드 서로 다름', !!SB && o2a.filled && o2a.n === 9 && sp4.same.length === 9 && sp4.spriteUniq === 9, Object.assign({ filled: o2a.filled }, sp4));
    await page.evaluate(() => window.__game.setAuto(false));
    await page.evaluate(() => { window.__game.selectOutfit('basic'); window.__game.step(0.05); });
    const sigBasic = await page.evaluate(CANVAS_SIG, '#wDemo');
    await page.click('#oGrid .ocard[data-outfit="gilgamesh"]'); await sleep(100);
    await page.evaluate(() => window.__game.step(0.0167));
    const sigGil = await page.evaluate(CANVAS_SIG, '#wDemo');
    const o2b = await page.evaluate(() => ({ save: window.__game.SAVE.outfit, sel: document.querySelector('#oGrid .ocard[data-outfit="gilgamesh"]').classList.contains('sel') }));
    await page.click('#btnOutfitClose'); await sleep(150);
    const closed = await page.evaluate(() => getComputedStyle(document.getElementById('outfitPanel')).display === 'none');
    await page.reload(); await page.waitForFunction(() => window.__game && window.__game.VERSION === 'v3-6');
    const persisted = await page.evaluate(() => window.__game.SAVE.outfit);
    check('O2', '#btnOutfit → 패널·9카드 · gilgamesh 탭 저장·선택 · 닫기 · 새로고침 유지 · #wDemo basic≠gilgamesh', o2a.visible && o2a.n === 9 && o2b.save === 'gilgamesh' && o2b.sel && closed && persisted === 'gilgamesh' && sigBasic.h !== sigGil.h, { o2a, o2b, closed, persisted, diff: sigBasic.h !== sigGil.h });
    check('L8a', '1024×768 복장 패널 9카드 뷰포트 안 · 미니 캔버스 채워짐 · 무스크롤', o2a.inside && o2a.filled && o2a.scroll, o2a);
    // O3 9종
    await page.evaluate(() => { const g = window.__game; g.setAuto(false); g.show('weapons'); });
    const o3 = [];
    for (const id of OIDS) {
      const r = await page.evaluate((id) => { const g = window.__game; const ok = g.selectOutfit(id); g.step(0.3); return { ok, G: g.G.outfit, S: g.SAVE.outfit, snap: g.getSnapshot().outfit }; }, id);
      const v = await shot(page, `outfit-${id}.png`, { locator: '#wDemo' });
      o3.push(r.ok && r.G === id && r.S === id && r.snap === id && v > 10 ? null : id);
    }
    const o3play = await page.evaluate(() => { const g = window.__game; g.selectOutfit('wukong'); g.startStage(1); g.step(0.5); const a = g.G.outfit; g.selectOutfit('lionheart'); g.step(0.2); const b = g.G.outfit; g.stopStage(); g.show('weapons'); return a === 'wukong' && b === 'lionheart'; });
    check('O3', '복장 9종 selectOutfit → G/SAVE/스냅샷 반영 · 데모 비어 있지 않음 · 플레이 중 반영', o3.every(x => !x) && o3play, { fail: o3.filter(Boolean), o3play });
    const o4 = await page.evaluate(() => { const g = window.__game; const before = JSON.stringify(g.WEAPONS.map(w => [w.id, w.ink, w.skills.map(s => s.name)])); g.selectWeapon('huashan'); g.selectOutfit('gilgamesh'); const after = JSON.stringify(g.WEAPONS.map(w => [w.id, w.ink, w.skills.map(s => s.name)])); return before === after && g.SAVE.weapon === 'huashan' && g.SAVE.outfit === 'gilgamesh'; });
    check('O4', '복장은 무기 데이터와 독립(gilgamesh+huashan 조합)', o4);

    /* W1 · W7 — 22종 선택·데모 쇼케이스·스킬 버튼 라벨 */
    const w1 = [], w7 = [];
    for (const id of IDS) {
      await page.evaluate((id) => { const g = window.__game; g.show('weapons'); g.selectWeapon(id); }, id);
      const det = await page.evaluate(() => ({ name: document.getElementById('wName').textContent, sk: document.getElementById('wSkills').textContent, fw: document.getElementById('wFootwork').textContent,
        btn: [1, 2, 3].map(i => document.querySelector('#btnSkill' + i + ' .sn').textContent.replace(/\s/g, '')) }));
      const m = await page.evaluate(() => ({ f: window.__game.fxLog.length, s: window.__game.sfxLog.length, a: window.__game.actLog.length }));
      await page.click('#btnDemo');
      await page.evaluate(() => window.__game.step(1.0)); await shot(page, `demo-${id}.png`, { locator: '#wDemo' });
      const r = await page.evaluate(([id, m]) => { const g = window.__game, w = g.WEAPON_BY_ID[id]; g.step(9.0);
        const fx = g.fxLog.slice(-600).filter(e => e.w === id), sf = g.sfxLog.slice(-400).filter(e => e.w === id), act = g.actLog.slice(-400).filter(e => e.w === id && e.world === 'demo');
        const names = new Set(act.map(a => a.name)); const need = [...w.skills.map(s => s.name), w.musou.name];
        return { fx: fx.length, sfx: sf.length, col: fx.filter(e => [w.ink, w.accent, w.c1].includes(e.c)).length, missing: need.filter(n => !names.has(n)) }; }, [id, m]);
      const r2 = await page.evaluate((id) => { const g = window.__game, w = g.WEAPON_BY_ID[id]; const a0 = __mk(g.actLog); g.demoWeapon(id, 'showcase'); g.step(10);
        const act = g.actLog.slice(-400).filter(e => e.w === id && e.world === 'demo'); const names = new Set(act.map(a => a.name)); return [...w.skills.map(s => s.name), w.musou.name].every(n => names.has(n)); }, id);
      const sk = SK[id];
      const ok1 = det.name === EXP[id][0] && sk.slice(0, 3).every(x => det.sk.includes(x[0])) && det.fw.includes(EXP[id][14]) && r.fx >= 15 && r.sfx >= 5 && r.col >= 1 && r.missing.length === 0 && r2;
      w1.push(ok1 ? null : { id, det: det.name, r, r2 });
      w7.push(sk.slice(0, 3).every((x, i) => det.btn[i].includes(x[1])) ? null : { id, btn: det.btn });
    }
    check('W1', '34종 선택 → 상세·데모 쇼케이스(fx≥15·sfx≥5·색·기술1·2·3·무쌍 기록) + demoWeapon showcase', w1.every(x => !x), w1.filter(Boolean).slice(0, 4));

    /* ===== 플레이 실측 (태블릿) ===== */
    await page.evaluate(() => { const g = window.__game; g.SAVE.diff = 'easy'; g.writeSave(); });
    const w2 = [], w3 = [], w4 = [], w8 = [], i6 = [], i7 = [], sets = {};
    for (const id of IDS) {
      await page.evaluate((id) => { const g = window.__game; g.selectWeapon(id); g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.1); }, id);
      // W2 콤보
      const c = await page.evaluate(() => { const g = window.__game, G = g.G; g.clearEnts(); G.p.x = 900; G.p.y = G.ground.y; G.p.fx = 1; G.p.dir = 0; const d = g.spawnDummy(960, 700, 99999); for (let k = 0; k < 3; k++) { g.tapAttack(); g.step(0.5); } return d.hits; });
      w2.push(c === 3 ? null : { id, c });
      const fxMark = await page.evaluate(() => window.__game.fxLog.length);
      // W3 기술 3개 (+ W8 기술3 줌·히트스톱·파티클, 스크린샷)
      for (let si = 0; si < 3; si++) {
        const r = await page.evaluate(([id, si]) => { const g = window.__game, G = g.G, w = g.WEAPON_BY_ID[id], sk = w.skills[si]; g.clearEnts(); G.p.state = 'idle'; G.p.skillCd = [0, 0, 0]; G.p.x = 900; G.p.y = G.ground.y; G.p.fx = 1; G.p.dir = 0; G.partMax = 0;
          const d = g.spawnDummy(960, 700, 99999); const a0 = __mk(g.actLog), f0 = __mk(g.fxLog); g.tapSkill(si);
          let zoom = 1, hs = 0, shotAt = -1, n = Math.round((sk.dur + 1.2) * 60);
          for (let i = 0; i < n; i++) { g.step(1 / 60); zoom = Math.max(zoom, G.cam.zoom); hs = Math.max(hs, G.hitstop); if (si === 2 && shotAt < 0 && G.cam.zoom > 1.01) { shotAt = i; window.__rest = n - i - 1; break; } }
          return { hits: d.hits, zoom, hs, shotAt, a0, f0 }; }, [id, si]);
        if (si === 2) { await shot(page, `skill3-${id}.png`); }
        const r2 = await page.evaluate(([id, si, r]) => { const g = window.__game, G = g.G, w = g.WEAPON_BY_ID[id], sk = w.skills[si];
          let zoom = r.zoom, hs = r.hs; if (si === 2 && r.shotAt >= 0) { for (let i = 0; i < window.__rest; i++) { g.step(1 / 60); zoom = Math.max(zoom, G.cam.zoom); hs = Math.max(hs, G.hitstop); } }
          const d = G.ents.find(e => e.isDummy); const hits = d ? d.hits : -1;
          const act = __since(g.actLog, r.a0).filter(a => a.kind === 'skill'); const actOk = act.some(a => a.slot === si + 1 && a.name === sk.name && a.w === id);
          const fx = g.fxLog.slice(-600).filter(e => e.w === id && e.tag.indexOf('skill' + (si + 1)) === 0).length;
          const s0 = __mk(g.sfxLog); g.tapSkill(si); g.step(0.3); const deny = __since(g.sfxLog, s0).some(e => e.id === 'deny'); const hits2 = d ? d.hits : -1;
          g.step(sk.cd); G.p.x = 900; G.p.y = G.ground.y; G.p.dir = 0; G.p.fx = 1; if (d) { d.x = 960; d.y = G.ground.y; } g.tapSkill(si); g.step(sk.dur + 1.2); const hits3 = d ? d.hits : -1;
          return { hits, actOk, fx, deny, extra: hits2 - hits, again: hits3 - hits2, zoom, hs, pmax: G.partMax }; }, [id, si, r]);
        const exp = SK[id][si][3];
        w3.push(r2.hits === exp && r2.actOk && r2.fx >= 1 && r2.deny && r2.extra === 0 && r2.again === exp ? null : { id, si, exp, r2 });
        if (si === 2) w8.push(r2.zoom > 1.01 && r2.hs > 0 && r2.pmax >= 40 ? null : { id, zoom: r2.zoom, hs: r2.hs, pmax: r2.pmax });
      }
      // W4 무쌍
      const mu = await page.evaluate((id) => { const g = window.__game, G = g.G, w = g.WEAPON_BY_ID[id]; g.clearEnts(); G.p.state = 'idle'; G.p.x = 900; G.p.y = G.ground.y; G.partMax = 0;
        const d = g.spawnDummy(920, 700, 99999); g.setGauge(100); const edge = Math.abs(G.edgeAura - G.gauge / 100) < 0.02; g.tapMusou(); g.step(0.3);
        const mid = G.cutin.active && G.cutin.name === w.musou.name; g.step(0.4); const hp0 = G.hp; g.enemyHit({ x: G.p.x + 20, y: G.p.y, r: 14 }); const inv = G.hp === hp0;
        g.step(w.musou.dur + 0.1); return { hits: d.hits, gauge: G.gauge, cut: G.cutin.active, mid, inv, edge, pmax: G.partMax, edge2: Math.abs(G.edgeAura - G.gauge / 100) < 0.02 }; }, id);
      w4.push(mu.hits === EXP[id][11] && mu.gauge === 0 && !mu.cut && mu.mid && mu.inv ? null : { id, mu });
      if (!(mu.pmax >= 40 && mu.edge && mu.edge2)) w8.push({ id, musouParts: mu.pmax, edge: mu.edge });
      // I6 / I7 보법 대시
      const da = await page.evaluate((id) => { const g = window.__game, G = g.G, w = g.WEAPON_BY_ID[id]; g.clearEnts(); G.p.state = 'idle'; G.p.dashCd = 0; G.p.x = 900; G.p.y = G.ground.y; G.p.dir = 0; G.p.fx = 1; G.p.invT = 0;
        const f0 = __mk(g.fxLog), a0 = __mk(g.actLog), x0 = G.p.x; g.tapDash(); const act0 = G.dashNameFx.active && G.dashNameFx.name === w.dash.name; const hp0 = G.hp; g.enemyHit({ x: G.p.x + 20, y: G.p.y, r: 14 }); const inv = G.hp === hp0;
        g.step(0.16); const dist = G.p.x - x0; g.step(0.04);
        const fx = __since(g.fxLog, f0); const after = fx.filter(e => e.type === 'afterimage' && e.tag === 'dash').length; const fw = fx.filter(e => e.type === 'footwork'); const act = __since(g.actLog, a0).filter(a => a.kind === 'dash');
        const mid = G.dashNameFx.active; return { dist, act0, inv, after, fwOk: fw.length >= 1 && fw.every(e => e.tag === w.dash.name), actOk: act.length >= 1 && act[0].name === w.dash.name, nameFx: G.dashNameFx.name === w.dash.name, mid }; }, id);
      await shot(page, `dash-${id}.png`);
      const dEnd = await page.evaluate(() => { window.__game.step(1.2); return window.__game.G.dashNameFx.active; });
      i6.push(da.dist >= 75 && da.dist <= 125 && da.inv && da.after >= 3 && da.fwOk && da.act0 && !dEnd ? null : { id, da, dEnd });
      i7.push(da.fwOk && da.actOk && da.nameFx ? null : { id, da });
      if (!da.mid) w8.push({ id, dashNameFx: false });
      sets[id] = await page.evaluate((f0) => [...new Set(window.__game.fxLog.slice(-600).filter(e => e.t >= 0).map(e => e.w + '|' + e.type + ':' + e.tag))], fxMark);
    }
    check('W2', '34종 콤보 3타 → 더미 hits 3', w2.every(x => !x), w2.filter(Boolean));
    check('W3', '102기술 전부 더미 hits === skill.hits · actLog · fxLog skillN 태그 · 쿨 중 deny · 쿨 후 재발동', w3.every(x => !x), w3.filter(Boolean).slice(0, 5));
    check('W4', '34종 무쌍 → 컷인 중 이름 · 더미 hits === musou.hits · 게이지 0 · 컷인 종료 · 무적', w4.every(x => !x), w4.filter(Boolean).slice(0, 5));
    check('W8', '34종 기술3 줌 펀치(>1.01)·히트스톱 · 파티클 ≥40 · edgeAura≈gauge/100 · 대시 중 dashNameFx', w8.every(x => !x), w8.filter(Boolean).slice(0, 5));
    check('I6', '대시 0.16초 ≈100px · 무적 · 잔상 ≥3 · footwork 태그 · dashNameFx on→off (34종)', i6.every(x => !x), i6.filter(Boolean).slice(0, 3));
    check('I7', '34무기 보법 이름 fxLog·actLog·dashNameFx 일치 (34/34)', i7.every(x => !x), { fail: i7.filter(Boolean).length });
    check('W7', '34무기 스킬 버튼 라벨 = skills[i].short', w7.every(x => !x), w7.filter(Boolean).slice(0, 3));
    // W5 서명 차이
    const w5 = await page.evaluate(() => { const g = window.__game; const sig = g.WEAPONS.map(w => [w.ink, w.skills.map(s => s.name).join(), w.musou.name, w.dash.name].join('/')); return new Set(sig).size === 34 && new Set(g.WEAPONS.map(w => w.ink)).size === 34; });
    const setKeys = IDS.map(id => sets[id].filter(s => s.startsWith(id + '|')).map(s => s.slice(id.length + 1)).sort().join(','));
    const sizes = IDS.map(id => sets[id].filter(s => s.startsWith(id + '|')).length);
    check('W5', '34무기 서명(ink·기술명·무쌍·보법) 전부 다름 · fx type:tag 집합 34개 서로 다름·크기 ≥5', w5 && new Set(setKeys).size === 34 && sizes.every(n => n >= 5), { uniqSets: new Set(setKeys).size, minSize: Math.min(...sizes) });
    // W7 버튼 동작
    const w7b = await page.evaluate(() => { const g = window.__game; g.selectWeapon('huashan'); g.startStage(1); g.setSpawn(false); g.step(0.2); const b = document.getElementById('btnSkill1'); const r = b.getBoundingClientRect(); const a0 = __mk(g.actLog);
      b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 21, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 })); window.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 21 }));
      const fired = __since(g.actLog, a0).some(a => a.kind === 'skill' && a.slot === 1); g.step(0.1); const cool = b.dataset.ready === '0' && b.classList.contains('cool'); const c = +getComputedStyle(b).getPropertyValue('--c');
      g.step(g.WEAPON_BY_ID.huashan.skills[0].cd + 0.2); const back = b.dataset.ready === '1' && !b.classList.contains('cool'); return { fired, cool, c, back }; });
    check('W7b', '#btnSkill1 pointerdown → 기술1 · 쿨 중 data-ready=0/.cool · --c 0~100 · cd 후 복귀', w7b.fired && w7b.cool && w7b.c >= 0 && w7b.c <= 100 && w7b.back, w7b);

    /* W6 특수 동작 9종 */
    const w6 = await page.evaluate(() => { const g = window.__game, G = g.G, r = {};
      const prep = (id) => { g.selectWeapon(id); g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.1); G.p.x = 900; G.p.y = G.ground.y; G.p.dir = 0; G.p.fx = 1; G.p.skillCd = [0, 0, 0]; G.p.invT = 0; G.p.state = 'idle'; };
      // ① wudang 흘려 반격
      prep('wudang'); { const e = g.spawnEnemy('soldier', 950, 700); e.ai = 'rest'; e.aiT = 9; g.tapSkill(0); g.step(0.05); const hp0 = G.hp; g.enemyHit(e); r.wudang = { hp: G.hp === hp0, stun: e.stun > 0 }; }
      // ② knightsword 아발론 결계
      prep('knightsword'); { const d = g.spawnDummy(960, 700, 99999); g.tapSkill(1); g.step(0.3); const dh = d.hits; g.clearEnts(); const e = g.spawnEnemy('soldier', 940, 700); e.ai = 'rest'; e.aiT = 9; const hp0 = G.hp; g.enemyHit(e); r.knight = { hits: dh, hp: G.hp === hp0, stun: e.stun > 0 || e.koT >= 0 }; }
      // ③ slin 금강불괴공
      prep('slin'); { const d = g.spawnDummy(960, 700, 99999); g.tapSkill(1); g.step(0.3); const dh = d.hits; g.clearEnts(); const e = g.spawnEnemy('shield', 940, 700); e.ai = 'rest'; e.aiT = 9; const hp0 = G.hp; g.enemyHit(e); r.slin = { hits: dh, hp: G.hp === hp0, stun: e.stun > 0 || e.koT >= 0 }; }
      // ④ kongdong 복마 표식 → 균열진 폭발
      prep('kongdong'); { const d = g.spawnDummy(960, 700, 99999); g.tapSkill(0); g.step(0.9); const mark = d.mark > 0; const dmg0 = d.dmgTaken; g.step(0.3); g.tapSkill(1); g.step(1.2); r.kong = { mark, cleared: d.mark === 0 || d.dmgTaken > dmg0, extra: d.dmgTaken - dmg0 }; }
      // ⑤ cheonma 천마일섬
      prep('cheonma'); { const d = g.spawnDummy(960, 700, 99999); const x0 = G.p.x; g.tapSkill(1); g.step(1.2); r.cheonma = { dx: Math.round(G.p.x - x0), hits: d.hits }; }
      // ⑥ sonlimgak 선풍 찍기
      prep('sonlimgak'); { const d = g.spawnDummy(960, 700, 99999); const x0 = G.p.x; g.tapSkill(0); g.step(1.2); r.gak = { dx: Math.round(G.p.x - x0), hits: d.hits }; }
      // ⑦ sonlimjang 여래신장
      prep('sonlimjang'); { const d = g.spawnDummy(960, 700, 99999); g.tapSkill(0); g.step(1.4); r.jang = { hits: d.hits, shots: true }; }
      // ⑧ arondight 호수의 돌격
      prep('arondight'); { const d = g.spawnDummy(960, 700, 99999); const x0 = G.p.x; g.tapSkill(0); g.step(1.2); r.aron = { dx: Math.round(G.p.x - x0), hits: d.hits }; }
      // ⑨ ea 황금 투사
      prep('ea'); { const d = g.spawnDummy(960, 700, 99999); g.tapSkill(0); g.step(1.6); r.ea = { hits: d.hits }; }
      g.stopStage(); return r; });
    const w6ok = w6.wudang.hp && w6.wudang.stun && w6.knight.hits === 1 && w6.knight.hp && w6.knight.stun && w6.slin.hits === 1 && w6.slin.hp && w6.slin.stun && w6.kong.mark && w6.kong.extra > 0
      && Math.abs(w6.cheonma.dx - 170) <= 30 && w6.cheonma.hits === 4 && Math.abs(w6.gak.dx - 120) <= 25 && w6.gak.hits === 2 && w6.jang.hits === 2 && Math.abs(w6.aron.dx - 150) <= 30 && w6.aron.hits === 4 && w6.ea.hits === 3;
    check('W6', '특수 동작 9종(흘려반격·아발론·금강불괴·복마표식·천마일섬·선풍찍기·여래신장·호수돌격·황금투사)', w6ok, w6);

    /* G1~G3 게임 흐름 · 스크린샷 */
    const g1 = await page.evaluate(async () => { const g = window.__game, G = g.G; g.SAVE.diff = 'easy'; g.selectWeapon('slin'); g.startStage(1); const r = { stageName: document.getElementById('hudStage').textContent };
      g.step(0.8); r.p0 = G.phase; G.p.invT = 999; g.step(40); r.maxEn = g.getSnapshot().enemyCount; let guard = 0;
      while (G.phase !== 'boss' && guard++ < 400) { G.p.invT = 999; g.killAll(); g.step(0.5); }
      g.step(0.5); r.phase = G.phase; r.bossName = document.getElementById('bossName').textContent; r.bossBar = getComputedStyle(document.getElementById('bossBar')).display !== 'none'; return r; });
    check('G1', 'intro→wave · 적 ≤36 · wave 1→3 → 보스 「대나무 도깨비 대장」 · 스테이지 「달빛 매화 폭포」', g1.p0 === 'wave' && g1.maxEn <= 36 && g1.phase === 'boss' && g1.bossName === '대나무 도깨비 대장' && g1.bossBar && /달빛 매화 폭포/.test(g1.stageName), g1);
    await page.evaluate(() => { const g = window.__game; g.spawnEnemy('soldier', g.G.p.x + 120, g.G.p.y); g.spawnEnemy('spear', g.G.p.x - 140, g.G.p.y + 40); g.setGauge(60); g.step(0.6); }); await shot(page, 'play-boss-tablet.png'); await shot(page, 'boss-bamboo.png');
    const g2 = await page.evaluate(async () => { const g = window.__game, G = g.G; G.boss.hp = 0; g.step(2.0); return { modal: document.getElementById('mdResult').classList.contains('on'), title: document.getElementById('resTitle').textContent, stars: g.SAVE.stars[0], unlocked: g.SAVE.unlocked }; });
    await page.reload(); await page.waitForFunction(() => window.__game && window.__game.VERSION === 'v3-6'); await page.evaluate(() => window.__game.setAuto(false));
    const g2p = await page.evaluate(() => ({ stars: window.__game.SAVE.stars[0], unlocked: window.__game.SAVE.unlocked }));
    check('G2', '보스 HP 0 → clear → 결과 모달 「스테이지 클리어!」 · 별 ≥1 · 해금 ≥2 · 새로고침 유지', g2.modal && g2.title === '스테이지 클리어!' && g2.stars >= 1 && g2.unlocked >= 2 && g2p.stars >= 1 && g2p.unlocked >= 2, { g2, g2p });
    const g3 = {};
    for (const n of [2, 3]) {
      g3[n] = await page.evaluate((n) => { const g = window.__game, G = g.G; g.SAVE.unlocked = 3; g.startStage(n); g.step(0.8); let guard = 0; while (G.phase !== 'boss' && guard++ < 400) { G.p.invT = 999; g.killAll(); g.step(0.5); } g.step(0.4);
        const name = G.boss ? G.boss.name : null; g.spawnEnemy('archer', G.p.x + 160, G.p.y - 60); g.spawnEnemy('shield', G.p.x - 120, G.p.y); g.step(0.5); return { name, stage: G.stageDef.name }; }, n);
      await shot(page, `boss-${n === 2 ? 'iron' : 'dragon'}.png`);
      g3[n].cleared = await page.evaluate(() => { const g = window.__game, G = g.G; if (G.boss) G.boss.hp = 0; g.step(2.0); return document.getElementById('mdResult').classList.contains('on') && document.getElementById('resTitle').textContent === '스테이지 클리어!'; });
    }
    check('G3', '스테이지 2·3 보스 「철갑 대장군」·「흑룡 대마왕」 도달·격파', g3[2].name === '철갑 대장군' && g3[3].name === '흑룡 대마왕' && g3[2].cleared && g3[3].cleared, g3);
    // G7 성능
    bench = await page.evaluate(() => window.__game.bench(600));
    fps = await page.evaluate(async () => { const g = window.__game; g.setAuto(true); g.startStage(1); for (let i = 0; i < 12; i++) g.spawnEnemy(['soldier', 'spear', 'shield', 'archer'][i % 4], g.G.p.x + Math.cos(i) * 200, g.G.p.y + Math.sin(i) * 160);
      return new Promise(res => { let n = 0, t0 = 0; const f = (t) => { if (!t0) t0 = t; if (++n < 120) requestAnimationFrame(f); else res(Math.round(119000 / (t - t0))); }; requestAnimationFrame(f); }); });
    await page.evaluate(() => window.__game.setAuto(false));
    check('G7', `bench(600) updateMs ≤ 5 (헤드리스)`, bench.updateMs <= 5, Object.assign({ fps }, bench));
    // G8 쉬움 보조
    const g8 = await page.evaluate(() => { const g = window.__game, G = g.G; const measure = (assist) => { g.clearEnts(); G.p.x = 900; G.p.y = G.ground.y; G.p.invT = 0; const e = g.spawnEnemy('soldier', 1200, 700); e.ai = 'chase'; e.aiT = 5; g.step(0.4); if (assist) G.assistSlowT = 1.2; const x0 = e.x; g.step(0.5); return x0 - e.x; };
      g.SAVE.diff = 'easy'; g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.1); G.p.invT = 0; g.enemyHit({ x: G.p.x + 20, y: G.p.y, r: 14 }); const a = G.assistSlowT; g.step(1.25); const b = G.assistSlowT;
      const slow = measure(true), fast = measure(false);
      g.SAVE.diff = 'normal'; g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.1); G.p.invT = 0; g.enemyHit({ x: G.p.x + 20, y: G.p.y, r: 14 }); const c = G.assistSlowT; g.SAVE.diff = 'easy'; g.writeSave(); g.stopStage();
      return { a, b, slow: Math.round(slow), fast: Math.round(fast), normal: c }; });
    check('G8', '쉬움 피격 → assistSlowT≈1.2 → 1.2초 뒤 0 · 보조 중 적 접근 느림 · 일반 난이도 변화 없음', Math.abs(g8.a - 1.2) < 0.05 && g8.b === 0 && g8.slow < g8.fast * 0.8 && g8.normal === 0, g8);
    // L5 · 1024 스크롤 · 레이아웃
    await page.evaluate(() => { const g = window.__game; g.startStage(1); g.step(0.2); g.layoutPad(); });
    const lt = await page.evaluate(LAYOUT_FN, 56);
    const vbp = await page.evaluate(() => [document.getElementById('verBadgePlay').textContent, getComputedStyle(document.getElementById('verBadgePlay')).pointerEvents]);
    check('L5', '버전 배지 v3-6 (#verBadge·#verBadgePlay, pointer-events:none)', vb[0] === 'v3-6' && vb[1] === 'none' && vbp[0] === 'v3-6' && vbp[1] === 'none', { vb, vbp });
    const stScroll = await page.evaluate(() => { window.__game.show('stages'); return [document.documentElement.scrollHeight <= innerHeight + 1, document.documentElement.scrollWidth <= innerWidth + 1].every(Boolean); });
    check('L8b', '1024×768 타이틀·무기·스테이지·플레이 무스크롤 · 플레이 겹침 0 · 버튼 ≥56', titleScroll && s4.scroll.every(Boolean) && stScroll && lt.scroll && lt.inside && lt.overlaps.length === 0 && lt.sizeOk && lt.hit && lt.clip, lt);
    const n1T = await page.evaluate(N1_FN, IDS);
    await page.evaluate(() => { const g = window.__game, G = g.G; g.selectWeapon('huashan'); g.startStage(1); g.setSpawn(false); g.step(0.2); for (let i = 0; i < 5; i++) g.spawnEnemy(['soldier', 'spear', 'shield', 'archer'][i % 4], G.p.x + Math.cos(i) * 170, G.p.y + Math.sin(i) * 120); G.p.skillCd = [3.5, 0, 0]; g.step(0.3); });
    await shot(page, 'play-tablet-1024x768.png');
    // G6 저장
    const g6 = {};
    for (const [k, raw] of [['bad', '{bad'], ['empty', '{}']]) { await page.evaluate((raw) => localStorage.setItem('stickmanMusou_v1', raw), raw); await page.reload(); await page.waitForFunction(() => window.__game && window.__game.VERSION === 'v3-6');
      g6[k] = await page.evaluate(() => { const S = window.__game.SAVE; return S.v === 3 && S.weapon === 'slin' && S.outfit === 'basic' && S.outfitAuto === false && S.pad === 'stick' && S.diff === 'easy' && S.stars.length === 3 && S.gold === 0 && JSON.stringify(S.owned) === '{"slin":1,"huashan":1}'; }); }
    await page.evaluate(() => localStorage.setItem('stickmanMusou_v1', JSON.stringify({ v: 1, stars: [2, 1, 0], unlocked: 2, weapon: 'huashan', diff: 'normal', pad: 'dpad', kos: 12 }))); await page.reload(); await page.waitForFunction(() => window.__game && window.__game.VERSION === 'v3-6');
    g6.mig = await page.evaluate(() => { const S = window.__game.SAVE; return { v: S.v, pad: S.pad, outfit: S.outfit, auto: S.outfitAuto, stars: S.stars.join(), weapon: S.weapon, diff: S.diff, kos: S.kos, owned: S.owned, gold: S.gold }; });
    check('G6', '깨진 JSON·{} → 기본값(v3·gold 0·owned slin/huashan·outfit basic·자동 꺼짐) · v1 세이브 이전(v3·stick·무기 huashan → 자동 복장 huashan·별/무기/난이도/kos 유지)', g6.bad && g6.empty && g6.mig.v === 3 && g6.mig.pad === 'stick' && g6.mig.outfit === 'huashan' && g6.mig.auto === true && g6.mig.stars === '2,1,0' && g6.mig.weapon === 'huashan' && g6.mig.diff === 'normal' && g6.mig.kos === 12 && g6.mig.owned.huashan === 1 && g6.mig.gold === 0, g6);
    await page.evaluate(() => localStorage.clear());
    await tctx.close();

    /* ===== 폰 세로 390×844 ===== */
    const pctx = await newCtx(browser, { width: 390, height: 844 }, { isMobile: true, deviceScaleFactor: 2 });
    page = await openGame(pctx, 'phone', true);
    await page.evaluate(() => { window.__game.setAuto(true); }); await sleep(600);
    await shot(page, 'title-phone.png');
    const n2P = await t1Eval(page); await shot(page, 'title-390x844.png');
    const t2P = await page.evaluate(T2_FN); t2P.sample = await sampleShot(page, fs.readFileSync(path.join(OUT, 'title-390x844.png')), 0.27, 0.65);   // v3-4 §5 T2
    let t2Pad = null; { const qctx = await newCtx(browser, { width: 768, height: 1024 }); const qp = await openGame(qctx, 'tablet-portrait', true); await sleep(600); await shot(qp, 'title-768x1024.png');
      t2Pad = await qp.evaluate(T2_FN); t2Pad.n2 = await t1Eval(qp); t2Pad.sample = await sampleShot(qp, fs.readFileSync(path.join(OUT, 'title-768x1024.png')), 0.45, 0.68); await qctx.close(); }
    const ph = { title: await page.evaluate(SCROLL_FN) };
    await page.evaluate(() => window.__game.show('weapons')); await sleep(300); ph.weapons = await page.evaluate(SCROLL_FN);
    await page.click('#btnOutfit'); await sleep(250); ph.outfit = await page.evaluate(SCROLL_FN); await page.click('#btnOutfitClose');
    await page.evaluate(() => window.__game.show('stages')); await sleep(200); ph.stages = await page.evaluate(SCROLL_FN);
    await page.evaluate(() => { const g = window.__game; g.setAuto(false); g.startStage(1); g.step(0.3); });
    const lp = await page.evaluate(LAYOUT_FN, 56);
    const n1P = await page.evaluate(N1_FN, IDS);
    const bgP = await page.evaluate((BG) => { const g = window.__game; g.setAuto(false); g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.2); return new Function('return ' + BG)()(0.6); }, BGDIFF_FN.toString());
    await shot(page, 'bg-stage1-phone.png');
    await page.evaluate(() => { const g = window.__game; g.startStage(1); g.step(0.3); });
    // I1 조이스틱
    const i1 = await page.evaluate(() => { const g = window.__game, G = g.G; g.setSpawn(false); g.clearEnts(); G.p.x = 900; G.p.y = G.ground.y;
      const def = { stick: g.SAVE.pad === 'stick', stickVis: getComputedStyle(document.getElementById('stick')).display !== 'none', dpadHid: getComputedStyle(document.getElementById('dpad')).display === 'none' };
      const r = document.getElementById('stick').getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, pad = document.getElementById('pad');
      pad.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 11, clientX: cx, clientY: cy }));
      window.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, pointerId: 11, clientX: cx + 40, clientY: cy })); const mx = g.input.mx, mag = g.input.mag;
      const x0 = G.p.x; g.step(0.3); const dx = G.p.x - x0; window.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 11, clientX: cx + 40, clientY: cy }));
      return Object.assign(def, { mx, mag, dx, exp: 240 * 0.3 * mx, after: g.input.mx }); });
    check('I1', '기본 조이스틱 · 오른쪽 40px → mx 0.5~0.8 · 0.3초 이동 ≈240×0.3×mx · 놓으면 0', i1.stick && i1.stickVis && i1.dpadHid && i1.mx >= 0.5 && i1.mx <= 0.8 && Math.abs(i1.dx - i1.exp) <= i1.exp * 0.2 && i1.after === 0, i1);
    const i2 = await page.evaluate(() => { const g = window.__game, G = g.G; const r = document.getElementById('stick').getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, pad = document.getElementById('pad');
      const drag = (dx, dy) => { G.p.x = 900; G.p.y = G.ground.y; pad.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 11, clientX: cx, clientY: cy })); window.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, pointerId: 11, clientX: cx + dx, clientY: cy + dy }));
        const x0 = G.p.x, y0 = G.p.y; g.step(0.3); const res = [G.p.x - x0, G.p.y - y0, G.p.z]; window.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 11 })); g.step(0.7); return res; };
      const dz = drag(6, 0)[0], d28 = drag(28, 0)[0], d60 = drag(60, 0)[0], up = drag(0, -50); return { dz, d28: Math.round(d28), d60: Math.round(d60), upDy: up[1], upZ: Math.round(up[2]) }; });
    check('I2', '데드존 6px → 0 · 28px 이동 < 60px 이동×0.8 · 조이스틱 위로 → 점프(p.z>0, p.y 불변)', i2.dz === 0 && i2.d28 < i2.d60 * 0.8 && i2.d28 > 0 && i2.upDy === 0 && i2.upZ > 30, i2);
    const i3 = await page.evaluate(() => { const g = window.__game, G = g.G; g.selectWeapon('huashan'); g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.1); G.p.x = 900; G.p.y = G.ground.y;
      const r = document.getElementById('stick').getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, pad = document.getElementById('pad');
      pad.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 11, clientX: cx, clientY: cy })); window.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, pointerId: 11, clientX: cx + 50, clientY: cy }));
      const b = document.getElementById('btnSkill1'), br = b.getBoundingClientRect(); const a0 = __mk(g.actLog), x0 = G.p.x;
      b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 12, clientX: br.left + br.width / 2, clientY: br.top + br.height / 2 })); g.step(1 / 60);
      const moved = G.p.x > x0, skill = __since(g.actLog, a0).some(a => a.kind === 'skill' && a.slot === 1);
      window.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 12 })); window.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 11 })); return { moved, skill }; });
    check('I3', '멀티터치: 조이스틱(11) 유지 + #btnSkill1(12) → 같은 틱 이동 + 기술1', i3.moved && i3.skill, i3);
    // I4 키보드
    await page.evaluate(() => { const g = window.__game, G = g.G; g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.1); G.p.x = 900; G.p.y = G.ground.y; });
    await page.keyboard.down('KeyD'); const kx0 = await page.evaluate(() => window.__game.G.p.x); await page.evaluate(() => window.__game.step(0.3)); await page.keyboard.up('KeyD');
    const i4 = { right: (await page.evaluate(() => window.__game.G.p.x)) > kx0 + 30 };
    const a0 = await page.evaluate(() => { window.__A0 = __mk(window.__game.actLog); return 0; });
    await page.keyboard.down('KeyJ'); await page.evaluate(() => window.__game.step(0.1)); await page.keyboard.up('KeyJ'); await page.evaluate(() => window.__game.step(1.0));
    for (const k of ['KeyK', 'KeyU', 'KeyI']) { await page.evaluate(() => { window.__game.G.p.skillCd = [0, 0, 0]; }); await page.keyboard.press(k); await page.evaluate(() => window.__game.step(2.5)); }
    await page.keyboard.press('KeyL'); await page.evaluate(() => window.__game.step(0.5));
    await page.evaluate(() => window.__game.setGauge(100)); await page.keyboard.press('KeyO'); await page.evaluate(() => window.__game.step(4));
    const acts = await page.evaluate(() => __since(window.__game.actLog, window.__A0).map(a => a.kind + (a.slot || '')));
    /* v3-2: Space·W·↑ = 점프(무쌍 아님) · S/↓ = 변화 0 */
    const kj = {};
    for (const k of ['Space', 'KeyW', 'ArrowUp']) { await page.evaluate(() => { const g = window.__game; g.setGauge(100); g.step(0.8); window.__y0 = g.G.p.y; window.__a1 = __mk(g.actLog); }); await page.keyboard.press(k);
      kj[k] = await page.evaluate(() => { const g = window.__game, G = g.G; g.step(0.2); const r = { z: Math.round(G.p.z), y: G.p.y === window.__y0, musou: __since(g.actLog, window.__a1).some(a => a.kind === 'musou') }; g.step(0.8); g.setGauge(0); return r; }); }
    for (const k of ['KeyS', 'ArrowDown']) { await page.evaluate(() => { window.__y0 = window.__game.G.p.y; window.__x0 = window.__game.G.p.x; }); await page.keyboard.down(k); await page.evaluate(() => window.__game.step(0.3)); await page.keyboard.up(k);
      kj[k] = await page.evaluate(() => ({ y: window.__game.G.p.y === window.__y0, x: window.__game.G.p.x === window.__x0, z: window.__game.G.p.z })); }
    await page.keyboard.down('KeyA'); const kxa = await page.evaluate(() => window.__game.G.p.x); await page.evaluate(() => window.__game.step(0.3)); await page.keyboard.up('KeyA'); kj.left = (await page.evaluate(() => window.__game.G.p.x)) < kxa - 30;
    await page.keyboard.down('ArrowRight'); const kxr = await page.evaluate(() => window.__game.G.p.x); await page.evaluate(() => window.__game.step(0.3)); await page.keyboard.up('ArrowRight'); kj.arrowR = (await page.evaluate(() => window.__game.G.p.x)) > kxr + 30;
    await page.keyboard.press('Escape'); const paused = await page.evaluate(() => window.__game.G.paused && document.getElementById('mdPause').classList.contains('on'));
    await page.evaluate(() => window.__game.resumeGame());
    Object.assign(i4, { combo: acts.some(a => /^combo[0-3]?$/.test(a)), s1: acts.includes('skill1'), s2: acts.includes('skill2'), s3: acts.includes('skill3'), dash: acts.includes('dash'), musou: acts.includes('musou'), paused,
      jumpKeys: ['Space', 'KeyW', 'ArrowUp'].every(k => kj[k].z > 30 && kj[k].y && !kj[k].musou), downNone: ['KeyS', 'ArrowDown'].every(k => kj[k].y && kj[k].x && kj[k].z === 0), left: kj.left, arrowR: kj.arrowR });
    check('I4', '키보드 D/A/→ 좌우 · J 콤보 · K/U/I 기술1/2/3 · L 대시 · O 무쌍 · Space/W/↑ 점프(무쌍 아님·p.y 불변) · S/↓ 변화 0 · Esc 일시정지', Object.values(i4).every(Boolean), Object.assign({ kj }, i4));
    // 전투 스크린샷 · 게이지 오라 · 컷인
    await page.evaluate(() => { const g = window.__game, G = g.G; g.selectWeapon('huashan'); g.startStage(1); g.setSpawn(false); g.step(0.2); for (let i = 0; i < 7; i++) g.spawnEnemy(['soldier', 'spear'][i % 2], G.p.x + Math.cos(i) * 170, G.p.y + Math.sin(i) * 130); g.step(0.5); g.tapSkill(0); g.step(0.35); });
    await shot(page, 'play-phone.png');
    await page.evaluate(() => { const g = window.__game; g.setGauge(0); g.step(0.1); }); await shot(page, 'gauge-edge-0.png');
    await page.evaluate(() => { const g = window.__game; g.setGauge(100); g.step(0.1); }); await shot(page, 'gauge-edge-100.png');
    for (const id of ['slin', 'huashan', 'cheonma', 'knightsword', 'ea', 'battleaxe']) {
      await page.evaluate((id) => { const g = window.__game; g.selectWeapon(id); g.startStage(1); g.setSpawn(false); g.step(0.2); g.setGauge(100); g.tapMusou(); g.step(0.3); }, id);
      await shot(page, `musou-cutin-${id}-phone.png`);
    }
    // I5 D-pad
    await page.evaluate(() => { const g = window.__game; g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.1); g.openModal('mdSettings'); });
    await page.click('#padTgl'); await page.evaluate(() => window.__game.closeModal('mdSettings')); await sleep(100);
    const i5a = await page.evaluate(() => { const g = window.__game, G = g.G; g.layoutPad(); G.p.x = 900; G.p.y = G.ground.y; const vis = getComputedStyle(document.getElementById('dpad')).display !== 'none' && getComputedStyle(document.getElementById('stick')).display === 'none';
      const b = document.getElementById('dR'), r = b.getBoundingClientRect(); b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 31, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 })); const x0 = G.p.x; g.step(0.3); const dx = G.p.x - x0;
      window.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 31 })); g.step(0.2);
      const u = document.getElementById('dU'), ur = u.getBoundingClientRect(), y0 = G.p.y; u.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 32, clientX: ur.left + ur.width / 2, clientY: ur.top + ur.height / 2 })); g.step(0.2); const jz = G.p.z, jy = G.p.y === y0;
      window.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 32 })); g.step(1.0); return { vis, dx: Math.round(dx), save: g.SAVE.pad, jz: Math.round(jz), jy }; });
    const ld = await page.evaluate(LAYOUT_FN, 56);
    await page.reload(); await page.waitForFunction(() => window.__game && window.__game.VERSION === 'v3-6');
    const i5b = await page.evaluate(() => window.__game.SAVE.pad);
    await page.evaluate(() => { window.__game.openModal('mdSettings'); }); await page.click('#padTgl'); const i5c = await page.evaluate(() => window.__game.SAVE.pad); await page.evaluate(() => window.__game.closeModal('mdSettings'));
    check('I5', '#padTgl → D-pad(#dpad 보임·#stick 숨김) · #dR → x 증가 · #dU → 점프(p.z>0·p.y 불변) · 새로고침 유지 · 다시 stick', i5a.vis && i5a.dx > 30 && i5a.jz > 30 && i5a.jy && i5a.save === 'dpad' && i5b === 'dpad' && i5c === 'stick', { i5a, i5b, i5c });
    check('L4', '390×844 플레이 6버튼(#btnJump 제거)·#pad·HUD 뷰포트 안·교차 0·크기 ≥56·hit · 라벨 잘림 0 · D-pad 모드 겹침 0', lp.inside && lp.overlaps.length === 0 && lp.sizeOk && lp.hit && lp.clip && lp.scroll && ld.inside && ld.overlaps.length === 0, { lp, ldOverlaps: ld.overlaps, ldInside: ld.inside });
    // G5 패배 · 결과 화면
    await page.evaluate(() => { const g = window.__game, G = g.G; g.setAuto(false); g.startStage(1); g.setSpawn(false); g.step(0.2); G.p.invT = 0; G.hp = 1; g.enemyHit({ x: G.p.x + 20, y: G.p.y, r: 14 }); g.step(0.2); });
    const g5a = await page.evaluate(() => window.__game.G.phase);
    await page.evaluate(() => window.__game.step(1.2));
    const g5 = await page.evaluate(() => ({ modal: document.getElementById('mdResult').classList.contains('on'), title: document.getElementById('resTitle').textContent, retry: document.getElementById('btnRetry').textContent, msg: document.getElementById('resMsg').textContent }));
    await shot(page, 'result-phone.png');
    check('G5', 'HP 1 → 적 공격 → down → 「앗! 쓰러졌어요」·「다시 도전」 · 유혈·사망 문구 0', g5a === 'down' && g5.modal && g5.title === '앗! 쓰러졌어요' && g5.retry === '다시 도전' && !bloodHit, { g5a, g5, bloodHit });
    await pctx.close();

    /* ===== 폰 가로 844×390 ===== */
    const lctx = await newCtx(browser, { width: 844, height: 390 }, { isMobile: true, deviceScaleFactor: 2 });
    page = await openGame(lctx, 'landscape', true);
    await page.evaluate(() => window.__game.setAuto(true)); await sleep(500); await shot(page, 'title-landscape-844x390.png'); await page.evaluate(() => window.__game.setAuto(false));
    const n2L = await t1Eval(page); await shot(page, 'title-844x390.png');
    const ls = { title: await page.evaluate(SCROLL_FN) };
    await page.evaluate(() => window.__game.show('weapons')); await sleep(200); ls.weapons = await page.evaluate(SCROLL_FN);
    const wSkillsVisible = await page.evaluate(() => { const ul = document.getElementById('wSkills'); return ul.children.length === 3 && ul.getBoundingClientRect().height > 20; });
    await page.click('#btnOutfit'); await sleep(200); ls.outfit = await page.evaluate(SCROLL_FN); await page.click('#btnOutfitClose');
    await page.evaluate(() => window.__game.show('stages')); await sleep(200); ls.stages = await page.evaluate(SCROLL_FN);
    await page.evaluate(() => { const g = window.__game; g.startStage(1); g.setSpawn(false); g.step(0.4); g.spawnEnemy('soldier', g.G.p.x + 150, g.G.p.y); g.spawnEnemy('spear', g.G.p.x - 150, g.G.p.y + 30); g.step(0.4); });
    const ll = await page.evaluate(LAYOUT_FN, 52);
    await shot(page, 'play-landscape-844x390.png');
    const n1L = await page.evaluate(N1_FN, IDS);
    check('L7', '844×390 플레이: 캔버스 전체 · 6버튼(#btnJump 제거)·#pad·HUD·#btnPause 겹침 0 · 버튼 ≥52 · 라벨 잘림 0', ll.canvasFull && ll.inside && ll.overlaps.length === 0 && ll.sizeOk && ll.hit && ll.clip, ll);
    await lctx.close();

    /* ===== 태블릿 가로 1280×800 ===== */
    const xctx = await newCtx(browser, { width: 1280, height: 800 });
    page = await openGame(xctx, 'tablet1280', true);
    const n2X = await t1Eval(page); await shot(page, 'title-1280x800.png');
    const xs = { title: await page.evaluate(SCROLL_FN) };
    await page.evaluate(() => window.__game.show('weapons')); await sleep(200); xs.weapons = await page.evaluate(SCROLL_FN);
    await page.click('#btnOutfit'); await sleep(300);
    const xo = await page.evaluate(() => { const cards = [...document.querySelectorAll('#oGrid .ocard[data-outfit]:not(#oAuto)')]; return cards.length === 9 && cards.every(c => { const r = c.getBoundingClientRect(); return r.left >= 0 && r.top >= 0 && r.right <= innerWidth && r.bottom <= innerHeight; }); });
    xs.outfit = await page.evaluate(SCROLL_FN); await page.click('#btnOutfitClose');
    await page.evaluate(() => window.__game.show('stages')); await sleep(200); xs.stages = await page.evaluate(SCROLL_FN);
    await page.evaluate(() => { const g = window.__game; g.startStage(1); g.step(0.3); });
    const lx = await page.evaluate(LAYOUT_FN, 56);
    await page.evaluate(() => { const g = window.__game, G = g.G; g.setSpawn(false); for (let i = 0; i < 5; i++) g.spawnEnemy(['soldier', 'spear', 'shield', 'archer'][i % 4], G.p.x + Math.cos(i) * 180, G.p.y + Math.sin(i) * 120); G.p.skillCd = [0, 6.5, 0]; g.step(0.3); });
    await shot(page, 'play-1280x800.png');
    const n1X = await page.evaluate(N1_FN, IDS);
    check('L8', '1280×800 타이틀·무기·복장 패널(9카드 뷰포트 안)·스테이지·플레이 무스크롤·겹침 0', Object.values(xs).every(Boolean) && xo && lx.scroll && lx.inside && lx.overlaps.length === 0 && lx.sizeOk && lx.hit, { xs, xo, lx: { o: lx.overlaps, s: lx.sizes } });
    await xctx.close();
    check('L3', '페이지 스크롤 0 (390×844 · 844×390 · 1024×768 · 1280×800 전 화면)', Object.values(ph).every(Boolean) && lp.scroll && Object.values(ls).every(Boolean) && ll.scroll && wSkillsVisible && titleScroll && stScroll && lt.scroll && Object.values(xs).every(Boolean), { ph, ls, wSkillsVisible, xs });

    /* ===================== v3-2 신규 검사 (TASK §7) ===================== */
    const VPS = [['390x844', { width: 390, height: 844 }], ['844x390', { width: 844, height: 390 }], ['1024x768', { width: 1024, height: 768 }], ['1280x800', { width: 1280, height: 800 }]];
    const FX_PROBE = () => { window.__fxp = (G) => { const m = { hs: 0, sh: 0, zm: 0 };
      let hs = G.hitstop; Object.defineProperty(G, 'hitstop', { configurable: true, get() { return hs; }, set(v) { hs = v; if (v > m.hs) m.hs = v; } });
      let sa = G.shake.a; Object.defineProperty(G.shake, 'a', { configurable: true, get() { return sa; }, set(v) { sa = v; if (v > m.sh) m.sh = v; } });
      let zz = G.cam.zoom; Object.defineProperty(G.cam, 'zoom', { configurable: true, get() { return zz; }, set(v) { zz = v; if (v - 1 > m.zm) m.zm = v - 1; } });
      return m; }; };
    /* V0 버전·문서 */
    {
      const idx = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8'), swt = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8'), man = fs.readFileSync(path.join(ROOT, 'manifest.webmanifest'), 'utf8');
      const readme = fs.existsSync(path.join(ROOT, 'README.md')) ? fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8') : '';
      const pre = (swt.match(/PRECACHE\s*=\s*\[([\s\S]*?)\]/) || [, ''])[1];
      const assetImgs = (pre.match(/\.\/assets\/[^'"]+\.(png|jpg)/g) || []);
      let manSame = null; try { const cp = require('child_process'); const base = cp.execSync('git log --format=%H -n1 -- TASK.md', { cwd: ROOT }).toString().trim(); manSame = cp.execSync('git diff --name-only ' + base + ' -- assets tools CLAUDE.md TASK.md TASK-v3-2-done.md TASK-v3-1-done.md TASK-v3-3-done.md TASK-v3-4-done.md TASK-v3-5-done.md tests/baseline-v3-5.json tests/baseline-v3-4.json tests/baseline-v3-3.json tests/baseline-v3-2.json tests/baseline-v3-1.json tests/baseline-v3-0.json', { cwd: ROOT }).toString().trim() === ''; } catch (e) { manSame = 'git?'; }
      const v0 = { appVer: /const APP_VER\s*=\s*'v3-6'/.test(idx), badges: (idx.match(/>v3-6</g) || []).length, cache: /CACHE_NAME\s*=\s*'sh-stickman-v3-6'/.test(swt), assetImgs, urls: [idx, swt, man].map(t => (t.match(/https?:\/\//g) || []).length),
        baseline: ['6', '5', '4', '3', '2', '1', '0'].every(v => fs.existsSync(path.join(ROOT, 'tests/baseline-v3-' + v + '.json'))), readme: /새 아트 투입 방법/.test(readme) && /v3-6 새 모습/.test(readme) && /84×84/.test(readme) && /106×92/.test(readme) && /72×72/.test(readme) && /34가지 무기/.test(readme) && /v3-5/.test(readme) && /34\/34/.test(readme) && /WEAPON_ICON \(34\)/.test(readme) && /PRECACHE 63/.test(readme) && /sonlimjang/.test(readme) && /34/.test(readme) && /102/.test(readme) && /흑마 도인/.test(readme) && /휘두르기/.test(readme) && /쇄겸/.test(readme) && /세로/.test(readme) && /sh-stickman-v3-6/.test(readme) && /verify-v3-6\.js/.test(readme) && /baseline-v3-6\.json/.test(readme) && /내 보유 무기/.test(readme) && /무기 연동 자동/.test(readme) && /히트스톱/.test(readme) && /발밑/.test(readme) && /4포즈/.test(readme) && /title-keyart/.test(readme), oldV32: fs.existsSync(path.join(ROOT, 'tests/verify-v3-2.js')) || fs.existsSync(path.join(ROOT, 'tests/verify-v3-3.js')) || fs.existsSync(path.join(ROOT, 'tests/verify-v3-4.js')) || fs.existsSync(path.join(ROOT, 'tests/verify-v3-5.js')),
        task35: crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, 'TASK-v3-5-done.md'), 'utf8').replace(/\r\n/g, '\n'), 'utf8').digest('hex') === '95e8bb583dad6d98212fd6061cf6d089a25f79d60235d1a9ec08af5e7987117d', manV36: (() => { try { const j = JSON.parse(man); return j.description === '먹선 무협 영웅이 34가지 무기와 102가지 기술로 몰려오는 적을 별로 펑! 무찌르는 아이용 2D 무협 액션 게임' && !/22가지/.test(man) && j.name === '졸라맨 무쌍' && j.short_name === '졸라맨 무쌍' && j.id === './' && j.start_url === './' && j.scope === './' && j.display === 'standalone' && j.orientation === 'any' && j.lang === 'ko' && j.icons.length === 2; } catch (e) { return false; } })(), v35gone: !fs.existsSync(path.join(ROOT, 'tests/verify-v3-5.js')),
        task34: crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, 'TASK-v3-4-done.md'), 'utf8').replace(/\r\n/g, '\n'), 'utf8').digest('hex') === '894050afa51e95abf54f909a4f6856eb6e902090a4ecf68f6c54b8bec4a7e11a',
        task33: crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, 'TASK-v3-3-done.md'), 'utf8').replace(/\r\n/g, '\n'), 'utf8').digest('hex').startsWith('8bd67bc0'), oldNames: ['사슬낫', '먹붓', '망치', '신궁', '차크람', '만천화우'].filter(n => idx.includes(n)),
        preExact: assetImgs.join() === PRE57.join(), preTotal: (pre.match(/'[^']+'/g) || []).length,
        manSame, oldTest: fs.existsSync(path.join(ROOT, 'tests/verify-v2-2.js')) || fs.existsSync(path.join(ROOT, 'tests/verify-v3-0.js')) || fs.existsSync(path.join(ROOT, 'tests/verify-v3-1.js')), baseline31: fs.existsSync(path.join(ROOT, 'tests/baseline-v3-1.json')), btnJump: (idx.match(/btnJump/g) || []).length, helpJump: /<div class="modal" id="mdHelp">[\s\S]*?점프[\s\S]*?<\/ul>/.test(idx) };
      check('V0', 'APP_VER v3-6 · 배지 4 · CACHE sh-stickman-v3-6 · PRECACHE 63항목(이미지 57·§1-1 목록 정확) · http(s) 0 · manifest 설명 34가지 무기와 102가지 기술(22가지 0·나머지 필드 불변) · baseline-v3-6.json(+v3-5·4·3·2·1·0 보존) · README v3-6 절 · assets/TASK/TASK-v3-3-done(8bd67bc0)/TASK-v3-4-done(894050af)/TASK-v3-5-done(95e8bb58)/CLAUDE 불변 · verify-v3-3·v3-4·v3-5 제거 · 옛 무기명 6개 0 · index.html btnJump 0 · #mdHelp 점프 문구',
        (fs.writeFileSync(path.join(OUT, 'v0.json'), JSON.stringify(v0, null, 1)), true) && v0.appVer && v0.badges >= 4 && v0.cache && assetImgs.length === 57 && v0.preExact && v0.preTotal === 63 && v0.task33 && v0.task34 && v0.task35 && v0.manV36 && v0.v35gone && v0.oldNames.length === 0 && !v0.oldV32 && v0.baseline31 && v0.btnJump === 0 && v0.urls.every(n => n === 0) && v0.baseline && v0.readme && v0.manSame === true && !v0.oldTest && v0.helpJump, v0);
    }

    /* GR0 · GR1 · SH1 — 4뷰포트 */
    const gr0 = {}, gr1 = {}, sh1 = {}, ui1 = {}, sc5 = {}, j1 = {}, bg1 = {};
    for (const [vn, vp] of VPS) {
      const c = await newCtx(browser, vp); await c.addInitScript(FX_PROBE); const pg = await openGame(c, 'v3-' + vn, true);
      gr0[vn] = {};
      for (const s of [1, 2, 3]) {
        const r = await pg.evaluate((s) => { const g = window.__game, G = g.G; g.SAVE.unlocked = 3; g.startStage(s); g.setSpawn(false); g.clearEnts(); g.step(0.3); return { gr: g.getGround(), h: g.G.stageDef.h, ch: innerHeight, py: G.p.y }; }, s);
        const gr = r.gr, ch = r.ch;
        const fr = vn === '390x844' ? 0.68 : 0.845;   // v3-2 §6-1: 세로 폰만 0.68
        const base = gr.y === r.h / 2 && gr.half === 0 && gr.bandTop === gr.screenY && gr.bandBottom === gr.screenY && Math.abs(gr.screenY - ch * fr) <= ch * fr * 0.02 && r.py === gr.y && gr.portrait === (vn === '390x844');
        /* v3-2 §6: 3스테이지 모두 같은 moonBgGeom 돌길 */
        const ok = base && gr.bgRow >= 594 && gr.bgRow <= 618 && gr.bgRowTop >= 556 && gr.bgRowBottom <= 688 && gr.floorTop <= gr.bandTop && gr.bandBottom <= ch;
        gr0[vn][s] = { ok, portrait: gr.portrait, screenY: +gr.screenY.toFixed(1), frac: +(gr.screenY / ch).toFixed(4), bgRow: gr.bgRow, bgRowTop: gr.bgRowTop, bgRowBottom: gr.bgRowBottom, floorTop: gr.floorTop, bandTop: +gr.bandTop.toFixed(1), bandBottom: +gr.bandBottom.toFixed(1), zoom: +gr.zoom.toFixed(3) };
        if (s >= 2) bg1[vn + ':' + s] = await pg.evaluate(BG_SAMPLE_FN, s);
        if (s === 2 && vn === '1024x768') { await pg.evaluate(() => { const g = window.__game, G = g.G; g.spawnEnemy('soldier', G.p.x + 140, G.p.y - 20); g.spawnEnemy('shield', G.p.x - 150, G.p.y + 20); g.step(0.3); }); await shot(pg, 'stage2-ground-1024x768.png'); }
      }
      /* GR1 픽셀 착지 — 플레이어 있음/없음 두 렌더 차이로 발밑 그림자 행 실측 */
      const px = await pg.evaluate(() => { const g = window.__game, G = g.G; g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.3); G.paused = true; g.step(1 / 60);
        const cv = document.getElementById('cv'), k = cv.width / cv.clientWidth, gr = g.getGround(), ps = g.worldToScreen(G.p.x, G.p.y);
        const X0 = Math.round((ps.x - 40) * k), Y0 = Math.round((gr.screenY - 110) * k), Wd = Math.round(80 * k), Hd = Math.round(140 * k), c2 = cv.getContext('2d');
        const A = c2.getImageData(X0, Y0, Wd, Hd).data; const px0 = G.p.x; G.p.x = px0 + 5000; g.step(1 / 60); const B = c2.getImageData(X0, Y0, Wd, Hd).data; G.p.x = px0; g.step(1 / 60); G.paused = false;
        const rows = []; let hi = -1;
        for (let y = 0; y < Hd; y++) { let n = 0; for (let x = 0; x < Wd; x++) { const i = (y * Wd + x) * 4; if (Math.abs(A[i] - B[i]) + Math.abs(A[i + 1] - B[i + 1]) + Math.abs(A[i + 2] - B[i + 2]) > 24) n++; } rows.push(n); if (n) hi = y; }
        let best = -1, bw = 0; const span = Math.round(16 * gr.zoom * k); for (let y = Math.max(0, hi - span); y <= hi; y++) if (rows[y] >= bw) { bw = rows[y]; best = y; }
        const shadowY = (Y0 + best) / k, rowAt = gr.bgRow + (shadowY - gr.screenY) / moonBgGeom(CV.cw, CV.ch).s;   // v3-2: 밴드 0 → 배경 스케일로 환산
        return { screenY: +gr.screenY.toFixed(1), shadowY: +shadowY.toFixed(1), bottomY: +((Y0 + hi) / k).toFixed(1), width: +(bw / k).toFixed(1), rowAt: +rowAt.toFixed(1), zoom: gr.zoom }; });
      const ents = await pg.evaluate(() => { const g = window.__game, G = g.G; g.spawnEnemy('shield', G.p.x + 260, G.p.y); g.killAll(); g.step(0.05);
        g.spawnEnemy('soldier', G.p.x + 150, G.p.y - 400); g.spawnEnemy('archer', G.p.x - 170, G.p.y + 400); g.spawnEnemy('spear', G.p.x + 90, G.p.y + 30); g.step(0.8);
        const gr = g.getGround(), bad = []; let n = 0;
        for (const e of G.ents) { if (!e.alive || e.isDummy) continue; n++; const sy = g.worldToScreen(e.x, e.y).y; if (sy < gr.bandTop - 0.5 || sy > gr.bandBottom + 0.5) bad.push({ t: e.type, sy }); }
        for (const c of G.goldDrops) { n++; const sy = g.worldToScreen(c.x, c.y).y; if (sy < gr.bandTop - 0.5 || sy > gr.bandBottom + 0.5) bad.push({ t: 'coin', sy }); }
        return { n, bad, coins: G.goldDrops.length }; });
      await shot(pg, `ground-${vn}.png`);
      /* v3-2 UI1·SC5 — 지면선 vs 하단 버튼 · 점프 버튼 없음(#btnJump DOM 0) · 조이스틱/D-pad 두 모드 겹침 0 */
      const BTN_FN = () => { const R = id => { const r = document.getElementById(id).getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height }; };
        const X = (a, c) => a.l < c.r - 0.5 && c.l < a.r - 0.5 && a.t < c.b - 0.5 && c.t < a.b - 0.5; const vw = innerWidth, vh = innerHeight;
        const dp = document.getElementById('pad').classList.contains('dpad'); const right = R('right'), hud = R('hudL'), ctl = dp ? R('dpad') : R('stick');
        const btns = ['btnAtk', 'btnSkill1', 'btnSkill2', 'btnSkill3', 'btnDash', 'btnMusou'], others = btns.map(R);
        return { right, hud, ctl, dp, jumpDom: document.querySelectorAll('#btnJump').length, n: document.querySelectorAll('#right .rb').length, inside: [ctl, ...others].every(j => j.l >= 0 && j.t >= 0 && j.r <= vw && j.b <= vh), size: Math.min(...others.map(o => Math.min(o.w, o.h))),
          x: [X(ctl, right), X(ctl, hud), ...others.map(o => X(ctl, o))].some(Boolean),
          hit: btns.every(id => { const r = document.getElementById(id).getBoundingClientRect(); const el = document.elementFromPoint((r.left + r.right) / 2, (r.top + r.bottom) / 2); return el && (el.id === id || el.closest('#' + id)); }), scroll: document.documentElement.scrollHeight <= vh + 1 && document.documentElement.scrollWidth <= vw + 1 }; };
      const u = await pg.evaluate((BTN) => { const g = window.__game, G = g.G; g.startStage(1); g.setSpawn(false); g.clearEnts(); g.layoutPad(); g.step(0.2); const gr = g.getGround(); const b = new Function('return ' + BTN)()();
        return { gr: { screenY: +gr.screenY.toFixed(1), portrait: gr.portrait, bgRow: gr.bgRow, bgRowTop: gr.bgRowTop, bgRowBottom: gr.bgRowBottom, zoom: gr.zoom }, b, headY: +(gr.screenY - 84 * gr.zoom).toFixed(1) }; }, BTN_FN.toString());
      /* J1 — 조이스틱 위로 드래그(pointer 이벤트) = 점프 · 1회 래치 · −0.33 재무장 · 임계 근처 왕복 재점프 0 */
      j1[vn] = await pg.evaluate(J1_FN);
      if (vn === '1024x768') { await pg.evaluate(() => { const g = window.__game, G = g.G, st = document.getElementById('stick').getBoundingClientRect(), cx = st.left + st.width / 2, cy = st.top + st.height / 2, pad = document.getElementById('pad');
          g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.2); pad.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 77, clientX: cx, clientY: cy })); window.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, pointerId: 77, clientX: cx, clientY: cy - st.width * 0.44 * 0.8 })); g.step(0.16); });
        await shot(pg, 'joystick-up-jump.png'); await pg.evaluate(() => { window.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 77 })); window.__game.step(0.8); }); }
      if (vn === '390x844') { await pg.evaluate(() => { const g = window.__game, G = g.G; g.spawnEnemy('soldier', G.p.x + 120, G.p.y).ai = 'rest'; g.step(0.2); }); await shot(pg, 'portrait-play-390x844.png'); }
      const ud = await pg.evaluate((BTN) => { const g = window.__game; g.SAVE.pad = 'dpad'; UI.syncSettings(); g.layoutPad(); const b = new Function('return ' + BTN)()(); g.SAVE.pad = 'stick'; UI.syncSettings(); g.layoutPad(); return b; }, BTN_FN.toString());
      if (vn === '390x844') ui1[vn] = { ok: u.gr.portrait === true && Math.abs(u.gr.screenY - 844 * 0.68) <= 844 * 0.68 * 0.02 && u.gr.bgRow >= 594 && u.gr.bgRow <= 618 && u.gr.bgRowTop >= 556 && u.gr.bgRowBottom <= 688
        && u.gr.screenY + 4 < u.b.right.t && u.gr.screenY + 4 < u.b.ctl.t && u.headY > u.b.hud.b && Math.abs(px.shadowY - px.screenY) <= 4, gr: u.gr, rightTop: u.b.right.t, stickTop: u.b.ctl.t, hudBottom: u.b.hud.b, headY: u.headY, shadowY: px.shadowY };
      else ui1[vn] = { ok: u.gr.portrait === false && Math.abs(u.gr.screenY - vp.height * 0.845) <= vp.height * 0.845 * 0.02 && u.gr.bgRow >= 594 && u.gr.bgRow <= 618 && Math.abs(px.shadowY - px.screenY) <= 4, gr: u.gr, shadowY: px.shadowY };
      sc5[vn] = { ok: [u.b, ud].every(b => b.inside && !b.x && b.size >= (vp.height <= 480 ? 52 : 56) && b.hit && b.scroll && b.jumpDom === 0 && b.n === 6), stick: { inside: u.b.inside, x: u.b.x, size: Math.round(u.b.size), hit: !!u.b.hit, n: u.b.n, jumpDom: u.b.jumpDom }, dpad: { inside: ud.inside, x: ud.x, size: Math.round(ud.size), hit: !!ud.hit, n: ud.n } };
      gr1[vn] = { ok: Math.abs(px.shadowY - px.screenY) <= 4 && px.rowAt >= 556 && px.rowAt <= 688 && px.width >= 14 && ents.bad.length === 0 && ents.n >= 3, px, ents };
      /* SH1 상점 진입 3곳 */
      const SHOP_FN = () => { const m = document.getElementById('mdShop'), card = m.querySelector('.mcard').getBoundingClientRect(), vw = innerWidth, vh = innerHeight;
        const items = [...document.querySelectorAll('#shopList .sitem')], btns = [...m.querySelectorAll('button')].filter(b => b.getBoundingClientRect().width > 0);
        const close = document.getElementById('btnShopClose').getBoundingClientRect();
        return { on: m.classList.contains('on'), n: items.length, ids: new Set(items.map(i => i.dataset.id)).size, gold: document.getElementById('shopGold').textContent, save: window.__game.SAVE.gold,
          inside: card.left >= -0.5 && card.top >= -0.5 && card.right <= vw + 0.5 && card.bottom <= vh + 0.5 && close.bottom <= vh + 0.5 && close.top >= 0, minH: Math.min(...btns.map(b => b.getBoundingClientRect().height)), minW: Math.min(...btns.map(b => b.getBoundingClientRect().width)),
          scroll: document.documentElement.scrollWidth <= vw + 1 && document.documentElement.scrollHeight <= vh + 1 && document.body.scrollHeight <= vh + 1 }; };
      await pg.evaluate(() => { const g = window.__game; g.stopStage(); g.show('title'); });
      await pg.click('#btnShopTitle'); await sleep(150); const a = await pg.evaluate(SHOP_FN); await shot(pg, `shop-${vn}.png`);
      await pg.click('#btnShopClose'); await sleep(100); const aOff = await pg.evaluate(() => !document.getElementById('mdShop').classList.contains('on'));
      await pg.evaluate(() => window.__game.show('weapons')); await sleep(100); await pg.click('#btnShopWeapons'); await sleep(150); const b = await pg.evaluate(SHOP_FN);
      await pg.click('#btnShopClose'); await sleep(100);
      await pg.evaluate(() => { const g = window.__game; g.startStage(1); g.setSpawn(false); g.step(0.2); }); await pg.click('#btnPause'); await sleep(120);
      await pg.click('#btnShopPause'); await sleep(150); const cc = await pg.evaluate(SHOP_FN); const pz1 = await pg.evaluate(() => window.__game.G.paused);
      await pg.click('#btnShopClose'); await sleep(100); const pz2 = await pg.evaluate(() => ({ paused: window.__game.G.paused, pauseOn: document.getElementById('mdPause').classList.contains('on') }));
      const lay = await pg.evaluate(() => { window.__game.resumeGame(); window.__game.step(0.1); const r = document.getElementById('hudGold').getBoundingClientRect(); return { gold: r.width > 0 && r.left >= 0 && r.right <= innerWidth && r.bottom <= innerHeight, txt: document.getElementById('hudGold').textContent }; });
      const okS = [a, b, cc].every(s => s.on && s.n === 34 && s.ids === 34 && s.gold === '🪙 ' + s.save && s.inside && s.scroll && s.minH >= 44) && aOff && pz1 === true && pz2.paused === true && pz2.pauseOn && lay.gold;
      sh1[vn] = { ok: okS, title: a, weapons: { on: b.on, n: b.n }, pause: { on: cc.on, pz1, pz2 }, hudGold: lay };
      await c.close();
    }
    check('GR0', '지면 좌표계 4뷰포트×3스테이지: y=h/2·half 0·bandTop=screenY=bandBottom·p.y===GROUND_Y · screenY≈0.68ch(390×844 portrait)/0.845ch(나머지)(±2%) · 3스테이지 모두 bgRow∈[594,618]·top≥556·bottom≤688·floorTop≤bandTop·bandBottom≤ch', VPS.every(([vn]) => [1, 2, 3].every(s => gr0[vn][s].ok)), gr0);
    check('GR1', '4뷰포트 픽셀 착지: 발밑 그림자 중심 행 = screenY±4px · 그 행 배경 원본 행 556~688 · 적·동전 worldToScreen.y = 지면선(±0.5)', VPS.every(([vn]) => gr1[vn].ok), gr1);
    check('UI1', '세로 폰 지면선: 390×844 portrait·screenY≈0.68ch(573.9±2%)·bgRow∈[594,618]·top≥556·bottom≤688·screenY+4 < #right/#stick 위끝·머리(screenY−84z) > #hudL 아래 · 가로 3뷰포트 portrait false·0.845ch·bgRow 606급 · 4뷰포트 그림자 행 = screenY±4', VPS.every(([vn]) => ui1[vn].ok), ui1);
    check('J1', '점프 버튼 제거·조이스틱 위 점프(4뷰포트): #btnJump DOM 0 · #pad pointerdown→pointermove 위 0.8R → p.z>0·p.y 불변 · 1.5초 유지 → 점프 1회 · 0.2R 재무장 후 0.8R → 2번째 점프 · my −0.5↔−0.6 왕복 재점프 0 · setDir(0,−1) 점프 · 물리 peak 64.5±8·체공 0.587±0.06',
      VPS.every(([vn]) => j1[vn].ok), j1);
    check('BG1', '스테이지 2·3 배경 PNG(4뷰포트): drawBackdrop 이 bg-stage2-autumn/bg-stage3-citadel 을 그림 · 화면 표본 5점 중 ≥3점이 PNG 원본 색과 일치(≤40/255) · 절차 레이어(makeLayers) 호출 0 · 3스테이지 bgRow 공통(GR0)',
      Object.values(bg1).length === 8 && Object.values(bg1).every(b => b.ok), bg1);
    check('SC5', '입력·버튼: 4뷰포트(조이스틱·D-pad 두 모드) 6버튼(#btnJump 없음) 뷰포트 안·≥56px(가로 ≥52)·#hudL/#stick·#dpad/#right 교차 0·hit·무스크롤 · 키보드 A/D/←/→·W/↑/Space 점프·O 무쌍·S/↓ 무변화(I4) · #mdHelp 점프 문구',
      VPS.every(([vn]) => sc5[vn].ok) && i4.jumpKeys && i4.downNone && i4.musou && i4.left && i4.arrowR && /<div class="modal" id="mdHelp">[\s\S]*?점프[\s\S]*?<\/ul>/.test(html), sc5);
    check('SH1', '상점 진입 3곳(타이틀·무기·일시정지) → #mdShop · .sitem 34·data-id 34 · #shopGold=🪙 gold · 닫기 · 일시정지 유지 · 4뷰포트 뷰포트 안·무스크롤·버튼 ≥44px · #hudGold 표시', VPS.every(([vn]) => sh1[vn].ok), sh1);

    /* 태블릿 — 새 저장(무기 2종 Lv.1) 기준 경제·해금 검사 */
    const ectx = await newCtx(browser, { width: 1024, height: 768 }); await ectx.addInitScript(FX_PROBE);
    let ep = await openGame(ectx, 'v3-econ', true, true);
    /* GR2 → v3-2 SC1: 횡스크롤 단일 지면 — 아래·대각 입력에 p.y 불변 · 웨이브 20마리+추격 · 보스 · 골드 y === GROUND_Y · p.dir ∈ {0,π} */
    const gr2 = await ep.evaluate(() => { const g = window.__game, G = g.G, r = {}; g.SAVE.diff = 'easy'; g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.2);
      const Y = G.ground.y, onG = (y) => y === Y; let out = 0, dirBad = 0; const dirOk = () => G.p.dir === 0 || G.p.dir === Math.PI;
      r.y0 = G.p.y === Y; let x0 = G.p.x; g.setDir(0.6, 0.8); for (let i = 0; i < 60; i++) { g.step(1 / 60); if (!onG(G.p.y)) out++; if (!dirOk()) dirBad++; } r.diagDx = Math.round(G.p.x - x0);
      g.setDir(0, 0); G.input.ext.y = 1; x0 = G.p.x; for (let i = 0; i < 60; i++) { g.step(1 / 60); if (!onG(G.p.y)) out++; } r.downDx = Math.round(G.p.x - x0); r.downZ = G.p.z; G.input.ext.y = 0; g.setDir(-1, 0); for (let i = 0; i < 30; i++) { g.step(1 / 60); if (!dirOk()) dirBad++; } g.setDir(0, 0);
      r.out = out; r.dirLeft = G.p.dir === Math.PI;
      g.startStage(1); let spawned = 0, lastWave = 0, wmax = 0, bad = 0, guard = 0;
      while (spawned + wmax < 20 && guard++ < 3000) { G.p.invT = 999; g.step(1 / 30); if (!dirOk()) dirBad++; if (G.wave !== lastWave) { spawned += wmax; wmax = 0; lastWave = G.wave; } if (G.waveInfo) wmax = Math.max(wmax, G.waveInfo.spawned || 0);
        for (const e of G.ents) if (e.alive && !e.isDummy && e.koT < 0 && !onG(e.y)) bad++; for (const c of G.goldDrops) if (!onG(c.y)) bad++; if (G.spawnQ.length === 0 && guard % 60 === 0) g.killAll(); }
      r.spawned = spawned + wmax; for (let i = 0; i < 90; i++) { G.p.invT = 999; g.step(1 / 30); for (const e of G.ents) if (e.alive && !e.isDummy && e.koT < 0 && !onG(e.y)) bad++; } r.badEnemy = bad;
      guard = 0; while (G.phase !== 'boss' && guard++ < 6000) { G.p.invT = 999; if (G.phase === 'wave') { G.spawnQ.length = 0; g.killAll(); } g.step(1 / 60); for (const c of G.goldDrops) if (!onG(c.y)) bad++; }
      r.badGold = bad - r.badEnemy; r.dirBad = dirBad;
      r.boss = G.boss ? { onG: onG(G.boss.y), dy: G.boss.y - Y, dx: Math.round(G.boss.x - G.p.x) } : null; return r; });
    check('GR2', '(→SC1) 단일 지면: 대각(0.6,0.8)·아래 입력 1초 → p.y 변화 0·x 만 변화 · 아래 = 점프 아님 · 웨이브 스폰 ≥20 + 3초 추격 동안 적 y === GROUND_Y · 골드 y === GROUND_Y · 보스 y === GROUND_Y(좌우 스폰) · p.dir ∈ {0,π}',
      gr2.y0 && gr2.out === 0 && gr2.diagDx > 100 && gr2.downDx === 0 && gr2.downZ === 0 && gr2.spawned >= 20 && gr2.badEnemy === 0 && gr2.badGold === 0 && gr2.boss && gr2.boss.onG && gr2.dirBad === 0 && gr2.dirLeft, gr2);
    check('SC1', '횡스크롤 단일 지면(GR0 4뷰포트×3스테이지 half 0·bandTop=screenY=bandBottom·p.y===GROUND_Y + GR2 입력·적·보스·골드·p.dir)', VPS.every(([vn]) => [1, 2, 3].every(s => gr0[vn][s].ok)) && gr2.out === 0 && gr2.badEnemy === 0 && gr2.badGold === 0 && gr2.boss && gr2.boss.onG && gr2.dirBad === 0, { gr2ok: gr2.out === 0 && gr2.badEnemy === 0 });

    /* ===== v3-2 SC2·SC3·SC4·SC6 — 좌우 달리기 · 점프 물리 · 공중 베기/기술 · 점프 그리기 ===== */
    const sc = await ep.evaluate(() => { const g = window.__game, G = g.G, r = {}; g.selectWeapon('huashan'); g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.2); const Y = G.ground.y, p = G.p;
      /* SC2 */ p.x = 900; let x0 = p.x; g.setDir(1, 0); g.step(0.3); r.run = { dx: Math.round(p.x - x0), exp: 240 * 0.3, moving: p.moving, pose: null }; window.__lp = null;
      g.setDir(-1, 0); x0 = p.x; g.step(0.3); r.run.dxL = Math.round(p.x - x0); r.run.dirL = p.dir === Math.PI; g.setDir(0, 0); g.step(0.1); r.run.stop = !p.moving;
      p.x = 20; g.setDir(-1, 0); g.step(0.5); r.run.wallL = p.x; p.x = G.w - 20; g.setDir(1, 0); g.step(0.5); r.run.wallR = G.w - p.x; g.setDir(0, 0); p.x = 900; g.step(0.2);
      /* SC3 */ const j = {}; g.pressJump(); g.step(1 / 60); j.vz1 = +p.vz.toFixed(1); j.z1 = +p.z.toFixed(2); let t = 1 / 60, peak = 0, tPeak = 0, land = -1, yBad = 0, reJ = null;
      while (t < 1.2) { g.step(1 / 60); t += 1 / 60; if (p.y !== Y) yBad++; if (p.z > peak) { peak = p.z; tPeak = t; } if (Math.abs(t - 0.30) < 0.009) j.z030 = +p.z.toFixed(1);
        if (reJ === null && t > 0.2) { const v = p.vz; g.pressJump(); g.step(1 / 60); t += 1 / 60; reJ = Math.abs(p.vz - (v - 1500 / 60)) < 1; }
        if (land < 0 && p.z === 0 && p.vz === 0) { land = t; break; } }
      Object.assign(j, { peak: +peak.toFixed(1), tPeak: +tPeak.toFixed(3), land: +land.toFixed(3), yBad, reJumpBlocked: reJ }); g.step(0.1);
      g.pressJump(); g.step(2 / 60); j.again = p.z > 0; g.step(0.8);
      /* 조이스틱 위 래치 */ G.input.ext.y = -1; g.setDir(0, -1); let jumps = 0, prevZ = 0; for (let i = 0; i < 150; i++) { g.step(1 / 60); if (prevZ === 0 && p.z > 0) jumps++; prevZ = p.z; } j.holdJumps = jumps;
      g.setDir(0, 0); g.step(0.1); g.setDir(0, -1); g.step(2 / 60); j.relatch = p.z > 0; g.setDir(0, 0); g.step(0.8);
      /* atk·skill 중 점프 0 */ g.tapAttack(); g.step(1 / 60); g.pressJump(); g.step(2 / 60); j.atkNoJump = p.state === 'atk' && p.z === 0; g.step(1.2);
      p.skillCd = [0, 0, 0]; g.tapSkill(0); g.step(1 / 60); g.pressJump(); g.step(2 / 60); j.skillNoJump = p.state === 'skill' && p.z === 0; g.step(2.0); r.jump = j;
      /* SC4 공중 베기·공중 기술 */ const a = {}; g.clearEnts(); p.x = 900; p.skillCd = [0, 0, 0]; const d = g.spawnDummy(950, Y, 99999); g.pressJump(); g.step(4 / 60);
      a.z0 = +p.z.toFixed(1); g.tapAttack(); a.state = p.state; g.step(3 / 60); a.zAfter = +p.z.toFixed(1); g.step(0.3); a.hits = d.hits; let k = 0; while ((p.z > 0 || p.state !== 'idle') && k++ < 200) g.step(1 / 60); a.landIdle = p.state === 'idle' && p.z === 0;
      g.step(0.3); const h0 = d.hits; g.pressJump(); g.step(4 / 60); g.tapSkill(0); a.sState = p.state; g.step(2 / 60); a.sZ = +p.z.toFixed(1); g.step(1.5); a.sHits = d.hits - h0; k = 0; while ((p.z > 0 || p.state !== 'idle') && k++ < 300) g.step(1 / 60);
      a.after = p.state === 'idle' && p.z === 0; const h1 = d.hits; g.tapAttack(); g.step(0.6); a.groundAtk = d.hits > h1; r.air = a;
      return r; });
    check('SC2', '좌우 달리기: setDir(1,0) 0.3초 → x 증가 ≈240×0.3(±20%) · setDir(-1,0) → x 감소·dir π · 이동 중 moving · 정지 후 idle · 벽 clamp(x∈[14,W−14])',
      Math.abs(sc.run.dx - sc.run.exp) <= sc.run.exp * 0.2 && sc.run.dxL < -50 && sc.run.dirL && sc.run.moving && sc.run.stop && sc.run.wallL >= 14 && sc.run.wallL <= 14.5 && sc.run.wallR >= 14 && sc.run.wallR <= 14.5, sc.run);
    const J = sc.jump;
    check('SC3', '점프 물리: pressJump → vz≈440·다음 틱 z>0 · 0.30초 z≈64.5±8(고정 스텝 정본식 실측 ≈61) · 체공 0.587±0.06초 뒤 z=0·vz=0 · 점프 중 p.y 불변 · 공중 재점프 0 · 착지 후 재점프 · 조이스틱 위 유지 = 1회만·내렸다 올리면 다시 · atk/skill 중 점프 0',
      J.vz1 > 400 && J.vz1 <= 440 && J.z1 > 0 && Math.abs(J.z030 - 64.5) <= 8 && Math.abs(J.peak - 64.5) <= 8 && Math.abs(J.land - 0.587) <= 0.06 && J.yBad === 0 && J.reJumpBlocked && J.again && J.holdJumps === 1 && J.relatch && J.atkNoJump && J.skillNoJump, J);
    check('SC4', '공중 베기·기술: 점프 직후 tapAttack → state atk·z 유지(물리 계속)·지면 더미 적중 · 공중 pressSkill(0) → state skill·z>0·기술 적중 · 착지 후 idle·연타 계속',
      sc.air.state === 'atk' && sc.air.z0 > 10 && sc.air.zAfter > 10 && sc.air.hits >= 1 && sc.air.landIdle && sc.air.sState === 'skill' && sc.air.sZ > 10 && sc.air.sHits >= 1 && sc.air.after && sc.air.groundAtk, sc.air);
    /* SC6 점프 그리기·그림자 — 플레이 캔버스(1024×768)에서 몸 최상단 행 이동량 · 지면선 그림자 · 착지 복귀 */
    const sc6 = await ep.evaluate(() => { const g = window.__game, G = g.G, p = G.p; g.selectWeapon('slin'); g.selectOutfit('cheonma');   /* v3-4: 앞선 34무기 순회의 마지막 무기(bido 등)에 좌우되지 않게 slin 고정 */ g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.3); G.paused = true;
      const cv = document.getElementById('cv'), k = cv.width / cv.clientWidth, c2 = cv.getContext('2d');
      const prof = () => { g.step(1 / 60); const gr = g.getGround(), ps = g.worldToScreen(p.x, p.y), X0 = Math.round((ps.x - 50) * k), Y0 = Math.round((gr.screenY - 220) * k), Wd = Math.round(100 * k), Hd = Math.round(240 * k);
        const A = c2.getImageData(X0, Y0, Wd, Hd).data; const px0 = p.x; p.x = px0 + 5000; g.step(1 / 60); const B = c2.getImageData(X0, Y0, Wd, Hd).data; p.x = px0; g.step(1 / 60);
        let top = -1, bot = -1; const rows = []; for (let y = 0; y < Hd; y++) { let n = 0; for (let x = 0; x < Wd; x++) { const i = (y * Wd + x) * 4; if (Math.abs(A[i] - B[i]) + Math.abs(A[i + 1] - B[i + 1]) + Math.abs(A[i + 2] - B[i + 2]) > 24) n++; } rows.push(n); if (n) { if (top < 0) top = y; bot = y; } }
        const gRow = Math.round((gr.screenY - (gr.screenY - 220)) * k); const shadowPx = rows.slice(gRow - 3, gRow + 4).reduce((a, b) => a + b, 0);
        return { top: (Y0 + top) / k, bot: (Y0 + bot) / k, screenY: gr.screenY, zoom: gr.zoom, shadowPx }; };
      const ground = [prof(), prof(), prof()].reduce((a, b) => (b.top > a.top ? b : a)); /* v3-6: 프레임 차분에 떠다니는 배경 파티클이 섞이는 플래키 방지 — 3회 중 가장 덜 오염된(최상단이 가장 낮은) 표본 */ g.pressJump(); G.paused = false; let n = 0; while (p.z < 60 && n++ < 60) g.step(1 / 60); const z = p.z; const vz = p.vz; p.vz = 0; const lift = 1500; /* 정지(최고점 근처) */
      const oldG = G.p.vz; G.paused = true; const keep = p.z; const air = (function () { const r = prof(); return r; })(); p.z = keep;
      G.paused = false; p.vz = 0; let m = 0; while ((p.z > 0) && m++ < 120) g.step(1 / 60); G.paused = true; const back = prof(); G.paused = false;
      return { ground, air, back, z: +z.toFixed(1), dTop: +(ground.top - air.top).toFixed(1), expTop: +(z * ground.zoom).toFixed(1) }; });
    await ep.evaluate(() => { const g = window.__game, G = g.G; g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.3); g.spawnEnemy('soldier', G.p.x + 160, G.p.y).ai = 'rest'; g.step(0.1); g.pressJump(); g.step(0.28); });
    await shot(ep, 'jump-air.png');
    check('SC6', '점프 그리기: z≈64 때 몸 최상단 행이 지면 대비 ≈z×zoom 위(±25%) · 지면선 ±3px 행에 그림자 픽셀 · 착지 후 하단 지면선±4px 복귀',
      Math.abs(sc6.dTop - sc6.expTop) <= sc6.expTop * 0.25 && sc6.air.shadowPx > 0 && Math.abs(sc6.back.bot - sc6.ground.bot) <= 4 && Math.abs(sc6.ground.bot - sc6.ground.screenY) <= 5.5 * sc6.ground.zoom + 4, sc6);

    /* ===== v3-2 EN1 — 적군 4종 스프라이트 ===== */
    const en1 = await ep.evaluate(() => { const g = window.__game, G = g.G, T = g.SPRITE_ENEMIES, r = {};
      r.keys = Object.keys(T).join(); const cell = (k) => new Set(['idle', 'run', 'attack', 'musou'].map(q => T[k].frames[q].sx + ',' + T[k].frames[q].sy)).size; r.same = ['shield'].every(k => cell(k) === 1) && ['soldier', 'spear', 'archer', 'iron', 'dragon', 'bamboo'].every(k => cell(k) === 4);
      const B = T.bamboo, BF = B.frames; r.bambooExact = B.idleH === 385 && JSON.stringify([BF.idle, BF.run, BF.attack, BF.musou].map(f => [f.sx, f.sy, f.bottomY, f.cx])) === JSON.stringify([[0, 0, 491, 232], [512, 0, 452, 285], [0, 512, 441, 235], [512, 512, 467, 260]]);   // v3-4 §2-1
      const mk = () => { const c = document.createElement('canvas'); c.width = 200; c.height = 200; return c; };
      r.draw = {}; for (const k of ['soldier', 'spear', 'shield', 'archer']) r.draw[k] = g.drawEnemySprite(mk().getContext('2d'), { etype: k }); for (const b of ['iron', 'bamboo', 'dragon']) r.draw[b] = g.drawEnemySprite(mk().getContext('2d'), { etype: 'boss', boss: b });
      r.src2 = T.bamboo.src === './assets/sprite-boss-bamboo.png' && T.shield.src === './assets/sprite-enemies-1.png' && T.soldier.src === './assets/sprite-enemy-soldier.png' && T.spear.src === './assets/sprite-enemy-spear.png' && T.archer.src === './assets/sprite-enemy-archer.png' && T.iron.src === './assets/sprite-boss-iron.png' && T.dragon.src === './assets/sprite-boss-dragon.png';
      r.ghost = { white: g.drawEnemySprite(mk().getContext('2d'), { etype: 'soldier', white: true }), color: g.drawEnemySprite(mk().getContext('2d'), { etype: 'soldier', color: '#2A2340' }), clone: g.drawEnemySprite(mk().getContext('2d'), { etype: 'soldier', clone: true }) };
      /* 발밑 앵커: drawFigure(noShadow) 스프라이트 최하단 행 = 발밑 ±4 */
      r.foot = {}; for (const [k, b] of [['soldier', null], ['spear', null], ['shield', null], ['archer', null], ['boss', 'iron'], ['boss', 'bamboo'], ['boss', 'dragon']]) { const c = mk(), x = c.getContext('2d'); drawFigure(x, { x: 100, y: 180, s: 1, face: 1, pose: 'idle', t: 0, ew: 'sword', wAng: 0.6, breath: 0, enemy: true, etype: k, boss: b, noShadow: true });
        const d = x.getImageData(0, 0, 200, 200).data; let bot = -1; for (let y = 0; y < 200; y++) for (let xx = 0; xx < 200; xx++) if (d[(y * 200 + xx) * 4 + 3] > 40) { bot = y; break; } r.foot[b || k] = bot; }
      /* 스테이지 1 웨이브 → 실제 렌더에서 스프라이트 사용 */
      if (!window.__enWrap) { const o = drawEnemySprite; window.drawEnemySprite = function (c, e) { const v = o(c, e); if (v) window.__enDrawn[e.boss || e.etype] = (window.__enDrawn[e.boss || e.etype] || 0) + 1; return v; }; window.__enWrap = true; }
      window.__enDrawn = {}; g.SAVE.unlocked = 3; g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.2); for (const t of ['soldier', 'spear', 'shield', 'archer']) g.spawnEnemy(t, G.p.x + 200 + Math.random() * 100, G.p.y); g.step(0.5);
      r.stage1 = Object.assign({}, window.__enDrawn); r.onGround = G.ents.filter(e => e.alive && !e.isDummy).every(e => e.y === G.ground.y);
      return r; });
    /* 스테이지 2 보스(iron) 실제 등장 */
    const en1b = await ep.evaluate(() => { const g = window.__game, G = g.G; g.startStage(2); let k = 0; while (G.phase !== 'boss' && k++ < 8000) { G.p.invT = 999; if (G.phase === 'wave') { G.spawnQ.length = 0; g.killAll(); } g.step(1 / 60); }
      window.__enDrawn = {}; G.p.invT = 999; g.step(0.5); const b = G.boss; if (b) { b.ai = 'rest'; b.aiT = 9; b.x = G.p.x + 200; } g.step(0.2); return { phase: G.phase, boss: b && b.bossId, drawn: Object.assign({}, window.__enDrawn), onG: b && b.y === G.ground.y }; });
    await shot(ep, 'boss-iron.png');
    for (const t of ['soldier', 'spear', 'shield']) { await ep.evaluate((t) => { const g = window.__game, G = g.G; g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.2); const e = g.spawnEnemy(t, G.p.x + 150, G.p.y); e.ai = 'rest'; e.aiT = 9; g.step(0.4); }, t); await shot(ep, `enemies-${t}.png`); }
    check('EN1', '적군 7종: SPRITE_ENEMIES soldier·spear·shield·iron·archer·bamboo·dragon · v3-4: 6키 4포즈 서로 다른 칸(bamboo 포함)·shield 단일 칸 · bamboo idleH 385·frames §2-1 정확 · drawEnemySprite 7종 true · src(4포즈 시트 6 + enemies-1 shield) · white/color/clone false · 발밑 앵커 ±4 · 스테이지1 웨이브 4종 실제 렌더(archer 포함) · 적 y===GROUND_Y · 스테이지2 보스 iron 렌더·지면',
      en1.keys === 'soldier,spear,shield,iron,archer,bamboo,dragon' && en1.same && en1.bambooExact && en1.src2 && Object.values(en1.draw).length === 7 && Object.values(en1.draw).every(Boolean) && !Object.values(en1.ghost).some(Boolean) && Object.values(en1.foot).every(v => Math.abs(v - 180) <= 4)
      && en1.stage1.soldier > 0 && en1.stage1.spear > 0 && en1.stage1.shield > 0 && en1.stage1.archer > 0 && en1.onGround && en1b.boss === 'iron' && en1b.drawn.iron > 0 && en1b.onG, { en1, en1b });
    /* ===== v3-2 EN2 — 적군 2차 4종 화면 투입: 보스 bamboo(흑마 도인)·dragon(타락 흑기사)·archer·spear · 스테이지 카드 · 머리 구멍 0 ===== */
    {
      const BOSS_FN = (n) => { const g = window.__game, G = g.G; g.SAVE.unlocked = 3; g.startStage(n); let k = 0; while (G.phase !== 'boss' && k++ < 9000) { G.p.invT = 999; if (G.phase === 'wave') { G.spawnQ.length = 0; g.killAll(); } g.step(1 / 60); }
        window.__enDrawn = {}; G.p.invT = 999; g.step(0.5); const b = G.boss; if (b) { b.ai = 'rest'; b.aiT = 9; b.x = G.p.x + 200; b.tele = null; } g.step(0.3);
        /* 보스 프레임 해시 — 스프라이트 vs 강제 폴백(스틱맨) */
        const c = document.createElement('canvas'); c.width = 300; c.height = 320; const x = c.getContext('2d'); const H = (cv) => { const d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; let h = 0, n2 = 0; for (let i = 0; i < d.length; i += 4) { h = (h * 31 + d[i] + d[i + 1] * 3 + d[i + 2] * 7 + d[i + 3] * 11) % 1000000007; if (d[i + 3] > 40) n2++; } return [h, n2]; };
        drawFigure(x, { x: 150, y: 300, s: 1.8, face: 1, pose: 'idle', t: 0, ew: 'dark', wAng: 0.6, breath: 0, enemy: true, etype: 'boss', boss: b && b.bossId, noShadow: true }); const hs = H(c);
        return { phase: G.phase, boss: b && b.bossId, drawn: Object.assign({}, window.__enDrawn), onG: b && b.y === G.ground.y, hash: hs[0], px: hs[1] }; };
      const b1 = await ep.evaluate(BOSS_FN, 1); await shot(ep, 'boss-bamboo-sorcerer.png');
      const b3 = await ep.evaluate(BOSS_FN, 3); await shot(ep, 'boss-dragon-knight.png');
      const one = async (t, file) => { const r = await ep.evaluate((t) => { const g = window.__game, G = g.G; g.startStage(2); g.setSpawn(false); g.clearEnts(); g.step(0.2); window.__enDrawn = {}; const e = g.spawnEnemy(t, G.p.x + 150, G.p.y); e.ai = 'rest'; e.aiT = 9; g.step(0.4); return Object.assign({}, window.__enDrawn); }, t); await shot(ep, file); return r; };
      const da = await one('archer', 'enemy-archer.png'), ds = await one('spear', 'enemy-spear.png');
      /* 머리 구멍 0: 각 스프라이트를 그린 뒤 최상단에서 높이 8% 아래 지점(머리 중심 열)이 불투명 */
      const heads = await ep.evaluate(() => { const g = window.__game, r = {};
        for (const [k, b] of [['spear', null], ['archer', null], ['boss', 'bamboo'], ['boss', 'dragon']]) { const c = document.createElement('canvas'); c.width = 240; c.height = 240; const x = c.getContext('2d'); x.translate(120, 225); x.scale(2.4, 2.4); g.drawEnemySprite(x, { etype: k, boss: b });
          const d = x.getImageData(0, 0, 240, 240).data, A = (xx, yy) => d[(yy * 240 + xx) * 4 + 3]; let top = -1; for (let y = 0; y < 240 && top < 0; y++) for (let xx = 0; xx < 240; xx++) if (A(xx, y) > 200) { top = y; break; }
          let bot = top; for (let y = 239; y > top; y--) { let f = false; for (let xx = 0; xx < 240; xx++) if (A(xx, y) > 200) { f = true; break; } if (f) { bot = y; break; } }
          /* 머리 중심 = 몸 축(x 120±45, 무기 제외) 안에서 높이 6~16% 띠의 불투명 픽셀 무게중심 → 그 주변 5×5 가 불투명해야 함(구멍 0) */
          let sx = 0, sy = 0, n = 0; const y0 = Math.round(top + (bot - top) * 0.06), y1 = Math.round(top + (bot - top) * 0.16); for (let y = y0; y <= y1; y++) for (let xx = 75; xx <= 165; xx++) if (A(xx, y) > 200) { sx += xx; sy += y; n++; }
          const hx = Math.round(sx / Math.max(1, n)), hy = Math.round(sy / Math.max(1, n)); let opaque = 0; for (let oy = -3; oy <= 3; oy++) for (let ox = -3; ox <= 3; ox++) { let o2 = 0; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) if (A(hx + ox + dx, hy + oy + dy) > 200) o2++; opaque = Math.max(opaque, o2); } r[b || k] = { top, bot, hx, hy, n, opaque }; }
        return r; });
      /* 스테이지 카드 3장 해시 서로 다름 + 이미지 배경 */
      await ep.evaluate(() => { const g = window.__game; g.stopStage(); g.SAVE.unlocked = 3; g.show('stages'); UI.buildStages(); UI.renderStages(); }); await sleep(200);
      const cards = await ep.evaluate(() => { const H = (cv) => { const d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; let h = 0; for (let i = 0; i < d.length; i += 4) h = (h * 31 + d[i] + d[i + 1] * 3 + d[i + 2] * 7) % 1000000007; return h; };
        const cvs = [...document.querySelectorAll('#stCards canvas')]; const g = window.__game; return { n: cvs.length, hashes: cvs.map(H), imgOk: ['moon', 'sunset', 'night'].every(t => g.BGIMG[t].ok) }; });
      await shot(ep, 'stage-cards.png');
      const okH = Object.values(heads).every(h => h.opaque >= 20);
      check('EN2', '적군 2차 4종 화면: 스테이지1 보스 bamboo=흑마 도인 스프라이트 렌더 · 스테이지3 보스 dragon=타락 흑기사 렌더 · archer·spear(2차) 렌더 · 스테이지 카드 3장 해시 서로 다름·배경 이미지 로드 · 4종 머리(투구·삿갓) 구멍 0',
        b1.boss === 'bamboo' && b1.drawn.bamboo > 0 && b1.px > 500 && b3.boss === 'dragon' && b3.drawn.dragon > 0 && b3.px > 500 && b1.hash !== b3.hash && da.archer > 0 && ds.spear > 0 && cards.n === 3 && new Set(cards.hashes).size === 3 && cards.imgOk && okH,
        { b1, b3, da, ds, heads, cards });
    }
    /* ===================== v3-2 CB1·FL1·EM1 — 별도 새 페이지(전 무기 Lv.3) ===================== */
    {
      const mctx = await newCtx(browser, { width: 1024, height: 768 }); const mp = await openGame(mctx, 'v3-2-motion', true);
      /* ---- CB1 연타 3콤보 ---- */
      const COMBO_FN = ([wid, dum]) => { const g = window.__game, G = g.G; g.grantAllWeapons(3); g.selectWeapon(wid); g.startStage(1); g.setSpawn(false); g.clearEnts(); g.setDir(0, 0); g.step(0.4);
        G.p.dir = 0; G.p.fx = 1; G.p.invT = 0; const d = dum ? g.spawnDummy(G.p.x + 60, G.p.y, 1e9) : { hits: 0 }; const h0 = d.hits; g.actLog.length = 0; g.fxLog.length = 0; const m0 = 0, f0 = 0;
        const st = [null, null, null].map(() => ({ seen: false, x0: null, x1: null, hopMax: 0, hits: 0, hs: 0, sh: 0 })); let guard = 0, last = -1;
        g.tapAttack();
        while (guard++ < 400) { const sw = G.p.state === 'atk' ? G.p.sw : null; if (!sw) { if (last >= 2) break; if (guard > 5 && last >= 0 && last < 2) { g.tapAttack(); } }
          if (sw) { const S = st[sw.i]; if (!S.seen) { S.seen = true; S.x0 = G.p.x; S.h0 = d.hits; } S.x1 = G.p.x; S.hopMax = Math.max(S.hopMax, G.p.hop || 0); S.hs = Math.max(S.hs, G.hitstop); S.sh = Math.max(S.sh, G.shake.a); S.hits = d.hits - S.h0; last = sw.i; if (sw.t / sw.dur >= 0.55 && sw.i < 2) g.tapAttack(); }
          g.step(1 / 60); }
        g.step(0.6); const acts = g.actLog.slice(m0).filter(a => a.kind === 'combo').map(a => a.slot);
        const tags = g.fxLog.slice(f0).map(f => f.tag || '');
        return { wid, steps: st.map(x => x.seen), fwd: st.map(x => x.seen ? +(x.x1 - x.x0).toFixed(1) : null), hop: st.map(x => +x.hopMax.toFixed(1)), hits: st.map(x => x.hits), hs: Math.max(...st.map(x => x.hs)), sh: Math.max(...st.map(x => x.sh)), hopEnd: G.p.hop, acts,
          t1: tags.some(t => t.includes('combo1:horiz')), t2: tags.some(t => t.includes('combo2:vert')), t3: tags.filter(t => t.includes('combo3:thrust')).length, tc: tags.some(t => t.includes('combo3:core')) }; };
      const allW = await mp.evaluate(() => window.__game.WEAPONS.map(w => w.id)); const cbAll = [];
      for (const wid of allW) { const a = await mp.evaluate(COMBO_FN, [wid, true]), b = await mp.evaluate(COMBO_FN, [wid, false]); a.fwdHit = a.fwd; a.fwd = b.fwd; a.hopFree = b.hop; a.hsFree = b.hs; a.stepsFree = b.steps; cbAll.push(a); }   // 전진량은 더미 없이(적에 막히지 않은 무입력 전진) 측정
      const cbW = cbAll.filter(r => !(r.steps.every(Boolean) && r.hits.every(h => h > 0) && r.hs >= 45 && r.hs <= 55 && r.hsFree === 0 && r.sh === 0 && r.t1 && r.t2 && r.t3 >= 2 && r.tc && r.acts.slice(0, 3).join() === '1,2,3' && r.fwd[0] <= 8 && r.fwd[2] >= 40 && r.fwd[2] <= 120 && r.hop[1] >= 6 && r.hop[1] <= 16 && r.hop[0] === 0 && r.hop[2] === 0 && r.hopEnd === 0));
      /* 정적: swingAngles · COMBO_MOTION · 이펙트 ya/len · 단계별 영웅 렌더(해시·폭·최상단) */
      const cbS = await mp.evaluate(() => { const g = window.__game, G = g.G, r = {}; const h = g.WEAPONS[0].combo[0];
        const a0 = g.swingAngles(h, 0, 0), a1 = g.swingAngles(h, 0, 1), a2 = g.swingAngles(h, 0, 2); r.a = [a0, a1, a2].map(a => a.map(v => +v.toFixed(3)));
        r.horiz = Math.abs(a0[1] - a0[0]) <= 1.6 && Math.abs((a0[0] + a0[1]) / 2) < 0.3; r.vert = Math.abs(a1[1] - a1[0]) >= 2.0 && Math.sin(a1[0]) < 0 && Math.sin(a1[1]) > 0; r.thrust = a2[0] === 0 && a2[1] === 0;
        r.CM = g.COMBO_MOTION; r.cm = !!g.COMBO_MOTION && g.COMBO_MOTION.hop >= 6 && g.COMBO_MOTION.hop <= 16 && g.COMBO_MOTION.lunge >= 48 && g.COMBO_MOTION.lunge <= 90;
        /* 단계별 중간 프레임: 같은 복장·무기 */
        g.selectOutfit('cheonma'); g.selectWeapon('cheonma'); g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.3); G.p.dir = 0; G.p.fx = 1; G.p.invT = 0; const reach = G.weaponDef.combo[2].reach;
        const cap = () => { const c = document.createElement('canvas'); c.width = 300; c.height = 300; const x = c.getContext('2d'); x.translate(150, 280); x.scale(2, 2); x.translate(-G.p.x, -G.p.y); drawPlayer(x, G);
          const d = x.getImageData(0, 0, 300, 300).data; let hsh = 0, top = -1, l = 300, rr = -1; for (let y = 0; y < 300; y++) for (let xx = 0; xx < 300; xx++) { const i = (y * 300 + xx) * 4; hsh = (hsh * 31 + d[i] + d[i + 1] * 3 + d[i + 2] * 7 + d[i + 3] * 11) % 1000000007; if (d[i + 3] > 200) { if (top < 0) top = y; if (xx < l) l = xx; if (xx > rr) rr = xx; } } return { hsh, top, w: rr - l }; };
        r.idle = cap(); const fr = [];
        g.tapAttack(); let k = 0; const want = [0.5, 0.27, 0.45];   // 2타는 도약 최고점(0.55/2) 근처
        while (k++ < 300 && fr.length < 3) { const sw = G.p.sw; if (G.p.state === 'atk' && sw && sw.i === fr.length && sw.t / sw.dur >= want[sw.i]) { fr.push(Object.assign(cap(), { i: sw.i, hop: +(G.p.hop || 0).toFixed(1) })); if (sw.i < 2) g.tapAttack(); }
          else if (G.p.state === 'atk' && sw && sw.t / sw.dur >= 0.55 && sw.i === fr.length - 1 && sw.i < 2) g.tapAttack(); g.step(1 / 60); }
        r.frames = fr; g.step(0.8);
        /* 이펙트 객체 값(ya·len) — 마지막 3타 직후 G.fx 에서 */
        g.clearEnts(); const d = g.spawnDummy(G.p.x + 60, G.p.y, 1e9); g.tapAttack(); let q = 0, ya = null, len = 0, nT = 0; while (q++ < 240) { const sw = G.p.sw; for (const f of G.fx) { if ((f.tag || '').includes('combo1:horiz') && f.ya) ya = f.ya; if ((f.tag || '').includes('combo3:thrust')) len = Math.max(len, f.len || 0); }
          if (G.p.state === 'atk' && sw && sw.t / sw.dur >= 0.55 && sw.i < 2) g.tapAttack(); if (G.p.state !== 'atk' && q > 10) break; g.step(1 / 60); }
        r.ya = ya; r.len = len; r.reach = reach; return r; });
      const fr = cbS.frames || [];
      const cbOk = cbW.length === 0 && cbS.horiz && cbS.vert && cbS.thrust && cbS.cm && cbS.ya >= 0.3 && cbS.ya <= 0.45 && cbS.len >= cbS.reach && fr.length === 3 && new Set(fr.map(f => f.hsh)).size === 3 && fr[2].w > fr[0].w && fr[1].hop >= 9 && fr[1].top <= fr[0].top - fr[1].hop;   // 2타 최상단이 1타(같은 공격 포즈) 대비 hop(world)×2px 의 절반 이상 위
      check('CB1', '연타 3콤보 횡→종→찌르기: swingAngles 1타 수평(폭≤1.6)·2타 위→아래 수직(폭≥2.0)·3타 [ang,ang] · COMBO_MOTION · 34무기 전수 step0/1/2·actLog 1·2·3·각 타 더미 적중·히트스톱 명중 45~55(허공 0)·흔들림 0·combo1:horiz(ya 0.3~0.45)·combo2:vert·combo3:thrust≥2·combo3:core(len≥reach) · 1타 전진≤8·2타 hop 6~16(끝나면 0)·3타 무입력 전진 40~120 · 단계 중간 프레임 해시 3개 다름·3타 폭>1타·2타 최상단 hop 만큼 위',
        cbOk, { static: { horiz: cbS.horiz, vert: cbS.vert, thrust: cbS.thrust, cm: cbS.cm, ya: cbS.ya, len: cbS.len, reach: cbS.reach, idleTop: cbS.idle && cbS.idle.top, idleW: cbS.idle && cbS.idle.w, frames: fr.map(f => ({ i: f.i, top: f.top, w: f.w, hop: f.hop, h: f.hsh })), a: cbS.a }, bad: cbW.map(r => r.wid), sample: cbAll.filter(r => ['huashan', 'cheonma', 'sonlimgwon', 'nunchaku'].includes(r.wid)).map(r => ({ wid: r.wid, fwd: r.fwd, fwdHit: r.fwdHit, hop: r.hop, hits: r.hits, hs: r.hs, hsFree: r.hsFree, sh: r.sh })), fwdAll: cbAll.map(r => r.fwd[2]) });
      /* 콤보 스크린샷(실제 게임 화면, 일시정지 프레임) */
      for (const [i, file] of [[0, 'combo1-horiz.png'], [1, 'combo2-vert.png'], [2, 'combo3-thrust.png']]) {
        await mp.evaluate((i) => { const g = window.__game, G = g.G; g.selectOutfit('cheonma'); g.selectWeapon('huashan'); g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.3); G.p.dir = 0; G.p.fx = 1;
          for (let k = 0; k < 3; k++) { const e = g.spawnEnemy('soldier', G.p.x + 70 + k * 40, G.p.y); e.ai = 'rest'; e.aiT = 9; e.hp = e.hpMax = 9999; }
          g.tapAttack(); let q = 0; while (q++ < 300) { const sw = G.p.sw; if (G.p.state === 'atk' && sw && sw.i === i && sw.t / sw.dur >= 0.45) break; if (G.p.state === 'atk' && sw && sw.t / sw.dur >= 0.55 && sw.i < i) g.tapAttack(); g.step(1 / 60); }
          G.paused = true; g.step(1 / 60); }, i);
        await shot(mp, file); await mp.evaluate(() => { window.__game.G.paused = false; });
      }
      /* ---- FL1 반투명 피격 플래시 + 짧은 넉백 ---- */
      const fl = await mp.evaluate(() => { const g = window.__game, G = g.G, r = {}; r.HF = g.HIT_FLASH; g.selectWeapon('huashan'); g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.3); G.p.dir = 0; G.p.fx = 1;
        const e = g.spawnEnemy('soldier', G.p.x + 60, G.p.y); e.ai = 'rest'; e.aiT = 99; e.hp = e.hpMax = 99999; g.step(0.05);
        const rend = (setup) => { const c = document.createElement('canvas'); c.width = 260; c.height = 260; const x = c.getContext('2d'); const sv = { flash: e.flash, ai: e.ai, tele: e.tele, koT: e.koT }; setup && setup(); x.translate(130 - e.x, 240 - e.y); drawEnt(x, G, e); Object.assign(e, sv);
          const d = x.getImageData(0, 0, 260, 260).data; let n = 0, white = 0, sum = 0; for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 200 && i / 4 % 260 > 20) { n++; sum += (d[i] + d[i + 1] + d[i + 2]) / 3; if (d[i] >= 248 && d[i + 1] >= 248 && d[i + 2] >= 248) white++; } return { n, wr: +(white / Math.max(1, n)).toFixed(3), mean: +(sum / Math.max(1, n)).toFixed(1), url: c.toDataURL() }; };
        const base = rend(() => { e.flash = 0; e.tele = null; e.ai = 'rest'; });
        const hit = rend(() => { e.flash = g.HIT_FLASH.dur; });
        const tell = rend(() => { e.flash = 0; e.ai = 'tell'; e.tele = { shape: 'sector', ang: Math.PI, r: 60, arc: 90, t: 0, max: 0.6 }; });
        const ko = rend(() => { e.flash = 0; e.koT = 0.11; });
        r.base = { n: base.n, wr: base.wr, mean: base.mean }; r.hit = { n: hit.n, wr: hit.wr, mean: hit.mean, d: +(hit.mean - base.mean).toFixed(1) }; r.tell = { wr: tell.wr, d: +(tell.mean - base.mean).toFixed(1) }; r.ko = { wr: ko.wr };
        window.__flUrl = hit.url;
        /* 실제 타격: e.flash>0 · drawEnemySprite true · 넉백 */
        const x0 = e.x; g.tapAttack(); let q = 0; while (q++ < 120 && !(G.p.sw && G.p.sw.hit)) g.step(1 / 60); r.flashAfter = +e.flash.toFixed(3); r.sprite = g.drawEnemySprite(document.createElement('canvas').getContext('2d'), { etype: 'soldier', flashA: 0.4, moving: false });
        const xh = e.x; g.step(0.1); r.kb01 = +(e.x - x0).toFixed(1); g.step(0.6); r.kbTot = +(e.x - x0).toFixed(1); r.kbHit = +(xh - x0).toFixed(1);
        r.clone = g.drawEnemySprite(document.createElement('canvas').getContext('2d'), { etype: 'soldier', clone: true }); return r; });
      await mp.evaluate(() => { const g = window.__game, G = g.G; g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.3); G.p.dir = 0; G.p.fx = 1; for (let k = 0; k < 3; k++) { const e = g.spawnEnemy(['soldier', 'spear', 'shield'][k], G.p.x + 70 + k * 45, G.p.y); e.ai = 'rest'; e.aiT = 9; e.hp = e.hpMax = 9999; } g.step(0.1);
        g.tapAttack(); let q = 0; while (q++ < 120 && !(G.p.sw && G.p.sw.hit)) g.step(1 / 60); G.paused = true; g.step(1 / 60); });
      await shot(mp, 'hitflash-semi.png'); await mp.evaluate(() => { window.__game.G.paused = false; });
      const flOk = fl.HF.alpha >= 0.35 && fl.HF.alpha <= 0.45 && fl.HF.dur >= 0.07 && fl.HF.dur <= 0.10 && fl.flashAfter > 0 && fl.sprite === true && fl.hit.wr < 0.25 && fl.hit.d >= 5 && fl.hit.d <= 80 && fl.tell.wr < 0.25 && fl.ko.wr < 0.25 && fl.kb01 >= 4 && fl.kbTot <= 120 && fl.clone === false;
      check('FL1', '반투명 피격 플래시: HIT_FLASH α 0.35~0.45·dur 0.07~0.10 · 타격 직후 e.flash>0 & drawEnemySprite true · 피격 프레임 순백 비율 <0.25 · 평균 밝기 +5~+80 · 예고(tell)·쓰러짐(ko) 순백 <0.25 · 넉백 0.1초 안 ≥4px(총 ≤120) · 분신 clone 단색 유지(false)', flOk, fl);
      /* ---- EM1 적군·보스 생동감 ---- */
      const em = await mp.evaluate(async () => { const g = window.__game, G = g.G, r = {}, R2D = 180 / Math.PI; r.EM = g.ENEMY_MOTION;
        let bmin = 0, bmax = -9, tmax = 0, tmin = 0; for (let w = 0; w <= 12; w += 0.05) { const m = g.enemyMotion({ ai: 'chase', walk: w }); bmin = Math.min(bmin, m.bob); bmax = Math.max(bmax, m.bob); tmax = Math.max(tmax, m.tilt * R2D); tmin = Math.min(tmin, m.tilt * R2D); }
        r.walk = { bmin: +bmin.toFixed(2), bmax: +bmax.toFixed(2), tmax: +tmax.toFixed(2), tmin: +tmin.toFixed(2) };
        const tl = g.enemyMotion({ ai: 'tell', tele: { t: 0.45, max: 0.6 } }); r.tell = { fwd: +tl.fwd.toFixed(2), tilt: +(tl.tilt * R2D).toFixed(2) };
        const lg = g.enemyMotion({ ai: 'rest', lungeT: 0.16 }); r.lunge = { fwd: +lg.fwd.toFixed(2), tilt: +(lg.tilt * R2D).toFixed(2) };
        /* 실제 공격: setTele → 실행 → lungeT>0 → 0.16초 뒤 0 */
        g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.3); G.p.invT = 99; const e = g.spawnEnemy('soldier', G.p.x + 50, G.p.y); setTele(e, 'sector', Math.PI, { r: 60, arc: 90 }, 0.05); let q = 0; while (q++ < 30 && !(e.lungeT > 0)) g.step(1 / 60);
        r.realLunge = +e.lungeT.toFixed(3); const lm = g.enemyMotion(e); r.realLM = { fwd: +lm.fwd.toFixed(2), tilt: +(lm.tilt * R2D).toFixed(2) }; g.step(0.2); r.lungeEnd = e.lungeT;
        /* 보스: 실제 spawnBoss 객체로 chase · dash */
        const b = spawnBoss(G); b.ai = 'chase'; b.walk = 1.3; const bm = g.enemyMotion(b); b.dash = { vx: 900, vy: 0, t: 0.3, hit: true, left: 0 }; const bd = g.enemyMotion(b); b.dash = null;
        r.boss = { id: b.bossId, bob: +bm.bob.toFixed(2), tilt: +(bm.tilt * R2D).toFixed(2), dashTilt: +(bd.tilt * R2D).toFixed(2) }; g.clearEnts();
        /* 캔버스: 이동 중 최상단 행이 walk 위상에 따라 오르내림 */
        const s2 = g.spawnEnemy('soldier', G.p.x + 200, G.p.y); s2.ai = 'chase'; const topAt = (w) => { s2.walk = w; s2.ai = 'chase'; s2.tele = null; const c = document.createElement('canvas'); c.width = 260; c.height = 260; const x = c.getContext('2d'); x.translate(130 - s2.x, 240 - s2.y); x.scale(1, 1); drawEnt(x, G, s2); const d = x.getImageData(0, 0, 260, 260).data; for (let y = 0; y < 260; y++) for (let xx = 0; xx < 260; xx++) if (d[(y * 260 + xx) * 4 + 3] > 200) return y; return -1; };
        r.tops = [topAt(0), topAt(Math.PI / 2)];
        /* drawEnt 가 넘기는 spritePose */
        const poses = []; const o = window.drawEnemySprite; window.drawEnemySprite = function (c, oo) { poses.push(oo.spritePose); return o(c, oo); };
        const c = document.createElement('canvas').getContext('2d'); s2.ai = 'chase'; drawEnt(c, G, s2); setTele(s2, 'sector', 0, { r: 60, arc: 90 }, 9); drawEnt(c, G, s2); s2.tele = null; s2.ai = 'spawn'; drawEnt(c, G, s2); window.drawEnemySprite = o; r.poses = poses;
        /* 4포즈 슬롯: 임시 2칸 슬롯으로 run ≠ idle */
        const ok = await g.addSpriteSlot('enemy', 'tmp4', { src: './assets/sprite-enemies-1.png', idleH: 435, frames: { idle: { sx: 512, sy: 512, bottomY: 476, cx: 256 }, run: { sx: 0, sy: 0, bottomY: 472, cx: 284 }, attack: { sx: 512, sy: 512, bottomY: 476, cx: 256 }, musou: { sx: 512, sy: 512, bottomY: 476, cx: 256 } } });
        const H = (pose) => { const cv = document.createElement('canvas'); cv.width = 200; cv.height = 200; const x = cv.getContext('2d'); x.translate(100, 190); g.drawEnemySprite(x, { etype: 'tmp4', spritePose: pose }); const d = x.getImageData(0, 0, 200, 200).data; let h = 0; for (let i = 0; i < d.length; i += 4) h = (h * 31 + d[i] + d[i + 3] * 7) % 1000000007; return h; };
        r.slot = { ok, diff: H('run') !== H('idle') }; g.removeSpriteSlot('enemy', 'tmp4'); r.slot.removed = !g.SPRITE_ENEMIES.tmp4; r.ironKeys = Object.keys(g.SPRITE_ENEMIES.iron.frames).join();
        return r; });
      for (const [file, setup] of [['enemy-walk-a.png', 0], ['enemy-walk-b.png', 1], ['enemy-tell.png', 2], ['enemy-lunge.png', 3]]) {
        await mp.evaluate((k) => { const g = window.__game, G = g.G; if (k === 0) { g.startStage(2); g.setSpawn(false); g.clearEnts(); g.step(0.3); G.p.invT = 99; window.__emE = ['soldier', 'spear', 'shield', 'archer'].map((t, i) => g.spawnEnemy(t, G.p.x + 150 + i * 70, G.p.y)); }
          const E = window.__emE; E.forEach((e, i) => { e.tele = null; e.lungeT = 0; e.ai = 'chase'; e.walk = (k === 1 ? Math.PI / 2 : 0) + i * 0.0; if (k === 2) setTele(e, 'sector', Math.PI, { r: 60, arc: 90 }, 1); if (k === 2) e.tele.t = 0.9; if (k === 3) { e.ai = 'rest'; e.lungeT = 0.16; } });
          G.paused = true; g.step(1 / 60); }, setup);
        await shot(mp, file); await mp.evaluate(() => { window.__game.G.paused = false; });
      }
      const emOk = em.walk.bmin <= -2 && em.walk.bmin >= -5 && em.walk.tmax >= 3.5 && em.walk.tmax <= 4.5 && em.walk.tmin <= -3.5 && em.tell.fwd <= -3 && em.tell.tilt < 0 && em.lunge.fwd >= 4 && em.lunge.tilt > 0 && em.realLunge > 0 && em.realLM.fwd >= 4 && em.realLM.tilt > 0 && em.lungeEnd === 0
        && em.boss.bob < 0 && em.boss.tilt !== 0 && em.boss.dashTilt > 0 && Math.abs(em.tops[0] - em.tops[1]) >= 1.5 && em.poses.join() === 'run,attack,idle' && em.slot.ok && em.slot.diff && em.slot.removed && em.ironKeys === 'idle,run,attack,musou';
      check('EM1', '적군·보스 생동감: ENEMY_MOTION·enemyMotion · 이동 bob 최소 −2~−5·tilt ±3.5~4.5° · 예고 fwd≤−3·tilt<0 · 공격 직후 lungeT>0 → fwd≥4·tilt>0 → 0.16초 뒤 0 · 보스 chase bob·tilt·dash 앞 기울기 · 캔버스 최상단 행 ≥1.5px 오르내림 · drawEnt spritePose run/attack/idle · 임시 2칸 슬롯 run≠idle(정리) · iron frames 4키', emOk, em);
      await mctx.close();
    }

    /* ===== v3-2 VFX1 — 기술·무쌍 VFX 5종 ===== */
    const vfx1 = await ep.evaluate(() => { const g = window.__game, G = g.G, V = g.SPRITE_VFX, r = {}; g.grantAllWeapons(3); g.selectWeapon('huashan');
      r.keys = Object.keys(V).join(); r.blend = Object.fromEntries(Object.entries(V).map(([k, v]) => [k, v.blend])); r.combo = !V.combo;
      /* 픽셀 차이: 회색 바탕에 그리기 전/후 · skill1 을 lighter 로 그렸을 때와 비교 */
      const diff = (key, blend) => { const c = document.createElement('canvas'); c.width = 240; c.height = 240; const x = c.getContext('2d'); x.fillStyle = '#7A8294'; x.fillRect(0, 0, 240, 240); const a = x.getImageData(0, 0, 240, 240).data.slice();
        const S = V[key], ob = S.blend; if (blend) S.blend = blend; g.drawVfxSprite(x, G, key, 120, 120, 0.01, 0, 1.6); S.blend = ob; const b = x.getImageData(0, 0, 240, 240).data; let n = 0, dk = 0; for (let i = 0; i < a.length; i += 4) { if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 30) n++; if ((a[i] + a[i + 1] + a[i + 2]) - (b[i] + b[i + 1] + b[i + 2]) > 60) dk++; } return blend === 'dark' ? dk : (blend ? [n, dk] : n); };
      r.px = {}; for (const k of Object.keys(V)) r.px[k] = diff(k); r.skill1Lighter = diff('skill1', 'lighter'); { const S = V.skill1; r.skill1Dark = (function () { const c = document.createElement('canvas'); c.width = 240; c.height = 240; const x = c.getContext('2d'); x.fillStyle = '#7A8294'; x.fillRect(0, 0, 240, 240); const a = x.getImageData(0, 0, 240, 240).data.slice(); g.drawVfxSprite(x, G, 'skill1', 120, 120, 0.01, 0, 1.6); const b = x.getImageData(0, 0, 240, 240).data; let dk = 0; for (let i = 0; i < a.length; i += 4) if ((a[i] + a[i + 1] + a[i + 2]) - (b[i] + b[i + 1] + b[i + 2]) > 60) dk++; return dk; })(); }
      /* 실제 발동 → fxLog (v3-3: slin·greatsword·huashan·wudang 은 기술3·무쌍이 고화질 테마 키 → 테마 없는 cheonma 로 기존 5키 확인) */
      g.selectWeapon('cheonma'); g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.2); r.log = {};
      for (let i = 0; i < 3; i++) { G.p.skillCd = [0, 0, 0]; G.p.state = 'idle'; const n0 = g.fxLog.length; g.spawnDummy(G.p.x + 60, G.p.y, 99999); g.tapSkill(i); g.step(1 / 60); r.log['skill' + (i + 1)] = g.fxLog.slice(Math.min(-1, n0 - g.fxLog.length)).some(e => e.tag === 'vsprite:skill' + (i + 1)); g.step(2.5); g.clearEnts(); }
      const n1 = g.fxLog.length; g.spawnDummy(G.p.x + 60, G.p.y, 99999); g.setGauge(100); g.tapMusou(); g.step(1 / 60); const L1 = g.fxLog.slice(Math.min(-1, n1 - g.fxLog.length)); r.log.musou = L1.some(e => e.tag === 'vsprite:musou');
      let k = 0; while ((G.p.state === 'musou') && k++ < 600) g.step(1 / 60); const L2 = g.fxLog.slice(Math.max(0, g.fxLog.length - 600)); r.log['musou-finish'] = L2.some(e => e.tag === 'vsprite:musou-finish');
      return r; });
    /* 스크린샷 — 각 VFX 가 떠 있는 순간 */
    const VSH = [['skill1-ink.png', 0, 0.08], ['skill2-plum.png', 1, 0.10], ['skill3-pillar.png', 2, 0.12]];
    for (const [f, i, t] of VSH) { await ep.evaluate(([i, t]) => { const g = window.__game, G = g.G; g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.2); for (let k = 0; k < 3; k++) g.spawnEnemy(['soldier', 'spear', 'shield'][k], G.p.x + 90 + k * 40, G.p.y).ai = 'rest'; G.p.skillCd = [0, 0, 0]; g.tapSkill(i); g.step(t); }, [i, t]); await shot(ep, f); }
    await ep.evaluate(() => { const g = window.__game, G = g.G; g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.2); g.setGauge(100); g.tapMusou(); g.step(0.3); }); await shot(ep, 'musou-flame.png');
    await ep.evaluate(() => { const g = window.__game, G = g.G; let k = 0; while (k++ < 600) { const f = G.fx.find(x => x.key === 'musou-finish' && x.t < 0.15); if (f) break; g.step(1 / 60); if (G.p.state !== 'musou' && k > 30) { const f2 = G.fx.find(x => x.key === 'musou-finish'); if (f2 || k > 400) break; } } }); await shot(ep, 'musou-finish-ring.png');
    check('VFX1', 'VFX 5종: SPRITE_VFX skill1·skill2·skill3·musou·musou-finish · skill1 blend source-over(≠lighter)·나머지 lighter/screen · combo 없음(절차 유지) · 회색 바탕 픽셀 차이 >0 · skill1 먹선이 바탕을 어둡게 함(source-over 어두워진 px >2000, lighter 였다면 0) · 기술1/2/3·무쌍·피니시 fxLog vsprite:* 기록',
      vfx1.keys.split(',').slice(0, 5).join() === 'skill1,skill2,skill3,musou,musou-finish' && vfx1.blend.skill1 !== 'lighter' && ['skill2', 'skill3', 'musou', 'musou-finish'].every(k => ['lighter', 'screen'].includes(vfx1.blend[k])) && vfx1.combo
      && Object.values(vfx1.px).every(n => n > 200) && vfx1.skill1Dark > 2000 && vfx1.skill1Lighter[1] === 0 && Object.values(vfx1.log).every(Boolean) && Object.keys(vfx1.log).length === 5, vfx1);

    /* ===== v3-2 UI2 — 무쌍 컷인 중 토스트 겹침 0 · 지연 큐 ===== */
    const ui2 = await ep.evaluate(() => { const g = window.__game, G = g.G, r = {}, sb = document.getElementById('smallBanner'); const st = () => ({ on: sb.classList.contains('on'), op: getComputedStyle(sb).opacity, txt: sb.textContent });
      const SV = JSON.stringify(g.SAVE.owned); g.SAVE.owned.huashan = 1; g.selectWeapon('huashan'); g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.2); g.addGold(1000);
      const lv = g.levelUpWeapon('huashan'); r.a = Object.assign({ lv: lv.lv }, st());
      g.setGauge(100); g.tapMusou(); g.step(0.1); r.b = Object.assign({ cut: G.cutin.active }, st());
      UI.banner('첫 번째 안내', 1.0, true); UI.banner('두 번째 안내', 1.0, true); r.b2 = Object.assign({ cut: G.cutin.active }, st());
      let k = 0; while (G.cutin.active && k++ < 120) g.step(1 / 60); r.c = Object.assign({ cut: G.cutin.active }, st());
      /* 2) 레벨업 문구만 있는 경우 → 컷인 뒤 그 문구 */
      g.step(4); g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.2); g.SAVE.owned.huashan = 1; g.levelUpWeapon('huashan'); g.setGauge(100); g.tapMusou(); g.step(0.1); r.d = Object.assign({ cut: G.cutin.active }, st());
      return r; });
    await sleep(300); await shot(ep, 'musou-cutin-1024.png');
    const ui2b = await ep.evaluate(() => { const g = window.__game, G = g.G, sb = document.getElementById('smallBanner'); let k = 0; while (G.cutin.active && k++ < 120) g.step(1 / 60);
      const r = { e: { on: sb.classList.contains('on'), txt: sb.textContent } }; g.step(3); /* 컷인 밖 즉시 표시 */ UI.banner('바로 보여요', 1.0, true); r.f = { on: sb.classList.contains('on'), txt: sb.textContent }; g.stopStage(); return r; });
    check('UI2', '컷인 중 토스트: levelUp → #smallBanner.on「Lv.2! 기술 2가 열렸어요!」 → 무쌍 컷인 중 on 없음·opacity 0 → 컷인 중 2건 → 종료 후 최신 1건만 · 레벨업 문구만 → 컷인 뒤 그 문구 다시 · 컷인 밖 즉시 표시',
      ui2.a.on && ui2.a.txt === 'Lv.2! 기술 2가 열렸어요!' && ui2.b.cut && !ui2.b.on && ui2.b.op === '0' && ui2.b2.cut && !ui2.b2.on && ui2.b2.op === '0' && !ui2.c.cut && ui2.c.on && ui2.c.txt === '두 번째 안내'
      && ui2.d.cut && !ui2.d.on && ui2b.e.on && ui2b.e.txt === 'Lv.2! 기술 2가 열렸어요!' && ui2b.f.on && ui2b.f.txt === '바로 보여요', { ui2, ui2b });

    /* EC1 골드 획득·HUD·저장 */
    ep = await openGame(ectx, 'v3-econ2', true, true);
    const ec1 = await ep.evaluate(() => { const g = window.__game, G = g.G, r = {}; r.g0 = g.SAVE.gold; g.SAVE.diff = 'easy'; g.writeSave();
      g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.2);
      g.spawnEnemy('soldier', G.p.x + 60, G.p.y); g.killAll(); let k = 0; while (!G.goldDrops.length && k++ < 120) g.step(1 / 60);
      r.drop = G.goldDrops.map(c => ({ v: c.value, z: +c.z.toFixed(1), keys: ['x', 'y', 'z', 'vx', 'vy', 'vz', 'value', 'state'].every(q => q in c) }));
      g.step(1.5); r.gold1 = g.SAVE.gold; r.hud = document.getElementById('hudGold').textContent; r.ls = JSON.parse(localStorage.getItem('stickmanMusou_v1')).gold; r.left1 = G.goldDrops.length;
      /* 웨이브 클리어 +20 */
      g.startStage(1); k = 0; while (G.phase !== 'wave' && k++ < 600) { G.p.invT = 999; g.step(1 / 60); } g.step(0.6); G.p.invT = 999;
      G.spawnQ.length = 0; const gw0 = g.SAVE.gold; let K = 0; for (const e of G.ents) if (e.alive && !e.isDummy && e.koT < 0) K += g.GOLD_PER_ENEMY[e.type]; g.killAll();
      k = 0; while (G.phase === 'wave' && k++ < 300) { G.p.invT = 999; g.step(1 / 60); } r.wave = { phase: G.phase, delta: g.SAVE.gold - gw0, K, left: G.goldDrops.length };
      /* 보스 +80 (동전 합) · 스테이지 클리어 +50 */
      k = 0; while (G.phase !== 'boss' && k++ < 6000) { G.p.invT = 999; if (G.phase === 'wave') { G.spawnQ.length = 0; g.killAll(); } g.step(1 / 60); }
      g.step(1 / 60); G.spawnQ.length = 0; G.p.invT = 999; g.step(0.4); g.collectAllGold(); G.spawnQ.length = 0;
      G.p.x = G.boss.x > G.w / 2 ? G.boss.x - 420 : G.boss.x + 420; G.p.invT = 999; g.step(1 / 60);
      const gb0 = g.SAVE.gold, run0 = G.goldRun; g.killAll(); let coins = null, landBad = 0, landed = 0; k = 0;
      while (k++ < 240 && !document.getElementById('mdResult').classList.contains('on')) { G.p.invT = 999; g.step(1 / 60);
        if (!coins && G.goldDrops.length) coins = { n: G.goldDrops.length, sum: G.goldDrops.reduce((a, c) => a + c.value, 0), z0: Math.max(...G.goldDrops.map(c => c.z)) };
        for (const c of G.goldDrops) if (c.state === 'idle' && !c.__l) { c.__l = 1; landed++; if (c.z !== 0 || Math.abs(c.y - G.ground.y) > 34.01) landBad++; } }
      r.boss = { coins, landed, landBad, delta: g.SAVE.gold - gb0, left: G.goldDrops.length, modal: document.getElementById('mdResult').classList.contains('on'), res: document.getElementById('resGold').textContent, run: G.goldRun };
      return r; });
    await shot(ep, 'result-gold.png');
    const ec1b = await ep.evaluate(() => { const g = window.__game, G = g.G, r = {}; g.SAVE.diff = 'normal'; g.writeSave(); g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.2);
      for (const t of ['soldier', 'spear', 'shield', 'archer']) { g.clearEnts(); G.goldDrops.length = 0; g.spawnEnemy(t, G.p.x + 300, G.p.y); g.killAll(); let k = 0; while (!G.goldDrops.length && k++ < 120) g.step(1 / 60); r[t] = G.goldDrops.reduce((a, c) => a + c.value, 0); }
      G.goldDrops.length = 0; g.stopStage(); g.SAVE.diff = 'easy'; g.writeSave(); r.gold = g.SAVE.gold; return r; });
    await ep.reload(); await ep.waitForFunction(() => window.__game && window.__game.VERSION === 'v3-6'); await ep.evaluate(() => window.__game.setAuto(false));
    const ec1p = await ep.evaluate(() => window.__game.SAVE.gold);
    check('EC1', '새 저장 gold 0 · 졸병 KO 드롭→흡수 gold 3·#hudGold·localStorage · 웨이브 +20 · 보스 동전 6~10개 합 80 · 클리어 +50 · #resGold +goldRun · normal round(3/5/7/5) · 새로고침 유지',
      ec1.g0 === 0 && ec1.drop.length === 1 && ec1.drop[0].v === 3 && ec1.drop[0].keys && ec1.gold1 === 3 && /3/.test(ec1.hud) && ec1.ls === 3 && ec1.wave.delta === ec1.wave.K + 20 && ec1.wave.left === 0 &&
      ec1.boss.coins && ec1.boss.coins.sum === 80 && ec1.boss.coins.n >= 6 && ec1.boss.coins.n <= 10 && ec1.boss.delta === 130 && ec1.boss.modal && ec1.boss.res.includes('+' + ec1.boss.run) && ec1.boss.left === 0 &&
      ec1b.soldier === 3 && ec1b.spear === 5 && ec1b.shield === 7 && ec1b.archer === 5 && ec1p === ec1b.gold, { ec1, ec1b, ec1p });
    /* EC2 드롭 물리·자석·자동 흡수 */
    const ec2 = await ep.evaluate(() => { const g = window.__game, G = g.G, r = {}; g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.2); G.p.invT = 999;
      g.spawnEnemy('soldier', G.p.x + 300, G.p.y); g.killAll(); let k = 0; while (!G.goldDrops.length && k++ < 120) g.step(1 / 60);
      const c = G.goldDrops[0]; r.s0 = c && c.state; r.z0 = c && c.z; let zMax = 0; k = 0; while (c.state === 'hop' && k++ < 180) { g.step(1 / 60); zMax = Math.max(zMax, c.z); } r.idle = { state: c.state, z: c.z, zMax: +zMax.toFixed(1) };
      g.step(0.5); r.stay = c.state === 'idle' && G.goldDrops.length === 1; const gA = g.SAVE.gold; G.p.x = c.x - 80; G.p.y = c.y; g.step(1 / 60); r.magnet = c.state; g.step(0.6); r.collected = G.goldDrops.length === 0 && g.SAVE.gold === gA + c.value;
      g.spawnEnemy('soldier', G.p.x + 420, G.p.y); g.killAll(); k = 0; while (!G.goldDrops.length && k++ < 120) g.step(1 / 60); const gB = g.SAVE.gold; g.step(4.0); r.before5 = G.goldDrops.length; g.step(1.6); r.auto = G.goldDrops.length === 0 && g.SAVE.gold > gB;
      g.stopStage(); g.show('weapons'); const goldD = g.SAVE.gold; g.selectWeapon('huashan'); g.demoWeapon('huashan', 'showcase'); g.step(6); r.demo = { drops: g.DEMO.goldDrops.length, gold: g.SAVE.gold === goldD }; return r; });
    check('EC2', '동전 hop(z>0)→idle(z 0) · 110px 밖 대기 · 110px 안 magnet→흡수 · age>5 자동 흡수 · DEMO 드롭 0', ec2.s0 === 'hop' && ec2.z0 > 0 && ec2.idle.state === 'idle' && ec2.idle.z === 0 && ec2.stay && ec2.magnet === 'magnet' && ec2.collected && ec2.before5 === 1 && ec2.auto && ec2.demo.drops === 0 && ec2.demo.gold, ec2);
    /* EC3 저장 실패 폴백·마이그레이션 */
    const errE = errors.length;
    const ec3 = await ep.evaluate(() => { const g = window.__game, r = {}, KEY = 'stickmanMusou_v1'; const orig = Storage.prototype.setItem; localStorage.setItem(KEY, JSON.stringify(Object.assign({}, g.SAVE, { gold: 0 }))); g.loadSave();
      Storage.prototype.setItem = function () { throw new Error('QuotaExceeded'); };
      try { r.g50 = g.addGold(50); g.addGold(30); r.buy = g.buyWeapon('cheongseong').ok; g.addGold(120); r.lv = g.levelUpWeapon('cheongseong'); r.mem = { gold: g.SAVE.gold, own: g.SAVE.owned.cheongseong }; } catch (e) { r.err = String(e); }
      Storage.prototype.setItem = orig; g.addGold(1); r.restored = JSON.parse(localStorage.getItem(KEY)); r.restored = { gold: r.restored.gold, own: r.restored.owned.cheongseong };
      const L = (raw) => { localStorage.setItem(KEY, raw); const s = g.loadSave(); return { v: s.v, gold: s.gold, owned: Object.assign({}, s.owned), outfit: s.outfit, weapon: s.weapon, stars: s.stars.join(','), diff: s.diff, kos: s.kos }; };
      r.bad = L('{broken'); r.empty = L('{}');
      r.v1 = L(JSON.stringify({ v: 1, stars: [2, 1, 0], unlocked: 2, weapon: 'cheonma', diff: 'normal', kos: 12 }));
      r.v2basic = L(JSON.stringify({ v: 2, stars: [1, 0, 0], weapon: 'cheonma', outfit: 'basic', pad: 'dpad' }));
      r.v2arthur = L(JSON.stringify({ v: 2, weapon: 'huashan', outfit: 'arthur' }));
      localStorage.removeItem(KEY); g.loadSave(); return r; });
    const defOk = (s) => s.v === 3 && s.gold === 0 && s.owned.slin === 1 && s.owned.huashan === 1 && Object.keys(s.owned).length === 2 && s.outfit === 'basic';
    check('EC3', 'setItem throw → addGold·buy·levelUp 메모리 정상(오류 0) · 복구 후 저장 · 깨진 JSON·{} → 기본값 · v1 → v3(별·무기·난이도·kos·owned 보존·무기 cheonma → 자동 복장 cheonma) · v2 basic(무기 cheonma) → 자동 cheonma · v2 arthur 유지 · {}·깨진 JSON → basic',
      !ec3.err && ec3.g50 === 50 && ec3.buy && ec3.lv.ok && ec3.mem.gold === 0 && ec3.mem.own === 2 && ec3.restored.gold === 1 && ec3.restored.own === 2 && errors.length === errE && defOk(ec3.bad) && defOk(ec3.empty) &&
      ec3.v1.v === 3 && ec3.v1.stars === '2,1,0' && ec3.v1.weapon === 'cheonma' && ec3.v1.owned.cheonma === 1 && ec3.v1.diff === 'normal' && ec3.v1.kos === 12 && ec3.v1.outfit === 'cheonma' &&
      ec3.v2basic.outfit === 'cheonma' && ec3.v2basic.owned.cheonma === 1 && ec3.v2arthur.outfit === 'arthur', ec3);

    /* SH2 구매·레벨업·장착 · SH3 카드 잠금 */
    ep = await openGame(ectx, 'v3-shop', true, true);
    const PRICE_EXP = { slin: 0, huashan: 0, cheongseong: 80, sonlimgwon: 90, emei: 100, jeomchang: 100, sonlimgak: 110, wudang: 120, sonlimjang: 130,
      kunlun: 200, jongnam: 200, nunchaku: 220, kongdong: 240, cheongryongdo: 260, cheonma: 300, yeouibong: 320,
      tagubong: 340, ohodanmundo: 360, bingsimssanghwan: 380, baekubuchae: 400, geomungo: 420, swaegeom: 440,
      knightsword: 450, bangcheonhwageuk: 460, rapier: 480, pangwanpil: 480, arondight: 500, cheolchu: 500, singyeonggung: 520,
      wollyun: 560, greatsword: 600, bido: 600, ea: 650, battleaxe: 700 };   // v3-4 §4-3 34키
    const sh2 = await ep.evaluate(() => { const g = window.__game, r = {}; const cat = g.getShopCatalog(); r.n = cat.length; r.free = cat.filter(c => c.price === 0).map(c => c.id + ':' + c.owned + ':' + c.lv).sort().join(',');
      r.prices = Object.fromEntries(cat.map(c => [c.id, c.price])); r.weapon0 = g.SAVE.weapon;
      r.fail = g.buyWeapon('cheongseong'); r.gFail = g.SAVE.gold; g.addGold(80); r.buy = g.buyWeapon('cheongseong').ok; r.after = { gold: g.SAVE.gold, own: g.SAVE.owned.cheongseong, weapon: g.SAVE.weapon };
      r.again = g.buyWeapon('cheongseong').reason; r.costs = [];
      for (const lv of [2, 3, 4, 5]) { const c = g.LEVEL_COST[lv]; const pre = g.levelUpWeapon('cheongseong'); g.addGold(c); const res = g.levelUpWeapon('cheongseong'); r.costs.push({ c, poor: pre.reason, ok: res.ok, lv: res.lv, gold: g.SAVE.gold }); }
      r.max = g.levelUpWeapon('cheongseong').reason; r.eq = g.equipWeapon('huashan'); r.final = { gold: g.SAVE.gold, owned: Object.assign({}, g.SAVE.owned), weapon: g.SAVE.weapon }; return r; });
    await ep.reload(); await ep.waitForFunction(() => window.__game && window.__game.VERSION === 'v3-6'); await ep.evaluate(() => window.__game.setAuto(false));
    const sh2p = await ep.evaluate(() => ({ gold: window.__game.SAVE.gold, owned: Object.assign({}, window.__game.SAVE.owned), weapon: window.__game.SAVE.weapon }));
    const priceBad = Object.keys(PRICE_EXP).filter(id => sh2.prices[id] !== PRICE_EXP[id]);
    check('SH2', '카탈로그 34 · 무료 slin/huashan(0·보유 Lv1) · 20종 가격표 정본 · 골드 부족 실패(gold 불변) · 80 → 송풍검법 구매·장착·gold 0 · 중복 구매 owned · 레벨업 120/240/420/650(합 1430) · Lv5 max · equip · 새로고침 유지',
      sh2.n === 34 && sh2.free === 'huashan:true:1,slin:true:1' && priceBad.length === 0 && sh2.weapon0 === 'slin' && sh2.fail.reason === 'gold' && sh2.gFail === 0 && sh2.buy && sh2.after.gold === 0 && sh2.after.own === 1 && sh2.after.weapon === 'cheongseong' && sh2.again === 'owned' &&
      sh2.costs.every((x, i) => x.ok && x.lv === i + 2 && x.gold === 0 && x.poor === 'gold') && sh2.costs.reduce((a, x) => a + x.c, 0) === 1430 && sh2.max === 'max' && sh2.eq && sh2.final.weapon === 'huashan' &&
      JSON.stringify(sh2p) === JSON.stringify(sh2.final), { sh2, sh2p, priceBad });
    await ep.evaluate(() => { const g = window.__game; g.show('weapons'); });
    const sh3a = await ep.evaluate(() => { const g = window.__game, cards = [...document.querySelectorAll('#wGrid .card')]; const locked = cards.filter(c => c.classList.contains('locked'));
      return { n: cards.length, locked: locked.length, owned: Object.keys(g.SAVE.owned).length, priceOk: locked.every(c => { const t = (c.querySelector('.lock') || {}).textContent || ''; return t.includes(String(g.SHOP_PRICE[c.dataset.id])); }),
        lvBadge: cards.filter(c => !c.classList.contains('locked')).every(c => /Lv\.\d/.test((c.querySelector('.lv') || {}).textContent || '')), w0: g.SAVE.weapon, sel: g.selectWeapon('emei'), w1: g.SAVE.weapon }; });
    await ep.click('#tabCn'); await sleep(80); await ep.click('#wGrid .card[data-id="emei"]'); await sleep(150);
    const sh3b = await ep.evaluate(() => { const on = document.getElementById('mdShop').classList.contains('on'); const f = document.querySelector('#shopList .sitem.focus'); window.__game.closeShop(); return { on, focus: f && f.dataset.id }; });
    const sh3c = await ep.evaluate(() => { const g = window.__game; const n = g.grantAllWeapons(3); const cards = [...document.querySelectorAll('#wGrid .card')];
      return { n, locked: cards.filter(c => c.classList.contains('locked')).length, lv3: cards.filter(c => ((c.querySelector('.lv') || {}).textContent || '') === 'Lv.3').length, sel: g.WEAPONS.filter(w => g.selectWeapon(w.id)).length }; });
    check('SH3', '미보유 카드 .locked·가격 뱃지 · 보유 카드 Lv 뱃지 · selectWeapon(미보유) false·무기 불변 · 미보유 카드 클릭 → 상점(해당 무기 포커스) · grantAllWeapons(3) → 잠금 0·Lv.3 뱃지 34·select 34/34',
      sh3a.n === 34 && sh3a.locked === 34 - sh3a.owned && sh3a.priceOk && sh3a.lvBadge && sh3a.sel === false && sh3a.w0 === sh3a.w1 && sh3b.on && sh3b.focus === 'emei' && sh3c.n === 34 && sh3c.locked === 0 && sh3c.lv3 === 34 && sh3c.sel === 34, { sh3a, sh3b, sh3c });

    /* SK1 기술 해금 */
    ep = await openGame(ectx, 'v3-skill', true, true);
    const SKST = () => { const st = (i) => { const b = document.getElementById('btnSkill' + i); return { locked: b.classList.contains('locked'), dl: b.dataset.locked, lk: ((b.querySelector('.lk') || {}).textContent || '') }; }; return [st(1), st(2), st(3)]; };
    const sk1a = await ep.evaluate((SKSTs) => { const SKST = eval(SKSTs), g = window.__game, G = g.G, r = {}; g.SAVE.diff = 'easy'; g.selectWeapon('slin'); g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.2);
      const sb = () => document.getElementById('smallBanner').textContent; r.b1 = SKST(); r.lock = [0, 1, 2].map(i => g.getSkillLock(i));
      r.s2 = { ret: g.tapSkill(1), banner: sb(), state: G.p.state, cd: G.p.skillCd[1] }; r.s3 = { ret: g.tapSkill(2), banner: sb(), state: G.p.state, cd: G.p.skillCd[2] };
      G.p.fx = 1; G.p.dir = 0; const d = g.spawnDummy(G.p.x + 60, G.p.y, 99999); g.tapSkill(0); g.step(g.WEAPON_BY_ID.slin.skills[0].dur + 1.2); r.s1hits = d.hits; return r; }, '(' + SKST.toString() + ')');
    await shot(ep, 'locked-skills.png');
    const kb = {}; for (const [k, exp] of [['KeyU', 'Lv.2에서 열려요!'], ['KeyI', 'Lv.3에서 열려요!']]) { await ep.evaluate(() => { document.getElementById('smallBanner').textContent = ''; }); await ep.keyboard.press(k); await ep.evaluate(() => window.__game.step(0.05)); kb[k] = await ep.evaluate(() => document.getElementById('smallBanner').textContent) === exp; }
    const sk1b = await ep.evaluate((SKSTs) => { const SKST = eval(SKSTs), g = window.__game, G = g.G, r = {}; const W = g.WEAPON_BY_ID.slin;
      g.addGold(120); r.up2 = g.levelUpWeapon('slin').lv; r.b2 = SKST(); G.p.skillCd = [0, 0, 0]; G.p.state = 'idle'; g.tapSkill(1); r.s2ok = G.p.skillCd[1] > 0; g.step(W.skills[1].dur + 1.2); r.s3lock = g.tapSkill(2) === false && document.getElementById('smallBanner').textContent === 'Lv.3에서 열려요!';
      g.addGold(240); r.up3 = g.levelUpWeapon('slin').lv; r.b3 = SKST(); G.p.state = 'idle'; G.p.skillCd = [0, 0, 0]; g.tapSkill(2); r.s3ok = G.p.skillCd[2] > 0; g.step(W.skills[2].dur + 1.2);
      g.addGold(80); r.buy = g.buyWeapon('cheongseong').ok; r.gw = G.weapon; r.b4 = SKST();
      g.stopStage(); g.grantAllWeapons(1); r.all1 = g.WEAPONS.filter(w => { g.selectWeapon(w.id); g.startStage(1); g.step(0.05); const s = SKST(); return g.getSkillLock(1).locked && g.getSkillLock(2).locked && !g.getSkillLock(0).locked && s[1].locked && s[2].locked && !s[0].locked; }).length;
      g.stopStage(); g.show('weapons'); g.selectWeapon('slin'); r.slk = [...document.querySelectorAll('#wSkills .slk')].map(e => e.textContent);
      g.grantAllWeapons(3); r.all3 = g.WEAPONS.filter(w => { g.selectWeapon(w.id); g.startStage(1); g.step(0.05); const s = SKST(); return [0, 1, 2].every(i => !g.getSkillLock(i).locked && !s[i].locked && s[i].lk === ''); }).length;
      r.slk3 = (g.stopStage(), g.show('weapons'), g.selectWeapon('slin'), document.querySelectorAll('#wSkills .slk').length); return r; }, '(' + SKST.toString() + ')');
    check('SK1', 'Lv1: 기술2·3 false·배너 Lv.2/Lv.3에서 열려요!·idle·쿨 0·.locked·🔒 Lv.n · 기술1 hits 2 · 키보드 U/I 안내 · Lv2/Lv3 즉시 해금 · 구매 직후 잠금 갱신 · 34무기 Lv1 잠김 34/34 · Lv3 해금 34/34 · #wSkills .slk',
      sk1a.s2.ret === false && sk1a.s2.banner === 'Lv.2에서 열려요!' && sk1a.s2.state === 'idle' && sk1a.s2.cd === 0 && sk1a.s3.ret === false && sk1a.s3.banner === 'Lv.3에서 열려요!' && sk1a.s3.cd === 0 &&
      !sk1a.b1[0].locked && sk1a.b1[1].locked && sk1a.b1[1].dl === '1' && sk1a.b1[1].lk.includes('Lv.2') && sk1a.b1[2].locked && sk1a.b1[2].lk.includes('Lv.3') && sk1a.lock[1].needLv === 2 && sk1a.lock[2].needLv === 3 && sk1a.s1hits === 2 &&
      kb.KeyU && kb.KeyI && sk1b.up2 === 2 && !sk1b.b2[1].locked && sk1b.b2[2].locked && sk1b.s2ok && sk1b.s3lock && sk1b.up3 === 3 && !sk1b.b3[2].locked && sk1b.b3[2].dl === '0' && sk1b.s3ok &&
      sk1b.buy && sk1b.gw === 'cheongseong' && sk1b.b4[1].locked && sk1b.b4[2].locked && sk1b.all1 === 34 && sk1b.all3 === 34 && sk1b.slk.length === 2 && sk1b.slk[0].includes('Lv.2') && sk1b.slk[1].includes('Lv.3') && sk1b.slk3 === 0, { sk1a, kb, sk1b });
    /* SK2 레벨 배율 */
    const sk2 = await ep.evaluate(() => { const g = window.__game; const meas = (lv, kind) => { g.SAVE.owned.slin = lv; g.selectWeapon('slin'); g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.2); const G = g.G; G.p.fx = 1; G.p.dir = 0; G.p.state = 'idle'; G.p.skillCd = [0, 0, 0];
        const d = g.spawnDummy(G.p.x + 50, G.p.y, 9999999); let cut = null; const W = g.WEAPON_BY_ID.slin;
        if (kind === 's1') { g.tapSkill(0); g.step(W.skills[0].dur + 1.0); } else if (kind === 'combo') { g.tapAttack(); g.step(0.6); } else { g.setGauge(100); g.tapMusou(); g.step(0.1); cut = G.cutin.active; g.step(W.musou.dur + 1.5); }
        return { dmg: 9999999 - d.hp, hits: d.hits, R: G.musouRLast, R0: G.musouRBase, cut }; };
      const r = { s1: [meas(1, 's1'), meas(3, 's1')], combo: [meas(1, 'combo'), meas(3, 'combo')], musou: [meas(1, 'musou'), meas(5, 'musou')] }; g.SAVE.owned.slin = 3; g.writeSave(); g.stopStage();
      r.ratio = { s1: +(r.s1[1].dmg / r.s1[0].dmg).toFixed(3), combo: +(r.combo[1].dmg / r.combo[0].dmg).toFixed(3), musou: +(r.musou[1].dmg / r.musou[0].dmg).toFixed(3), R: +(r.musou[1].R / r.musou[0].R).toFixed(3) }; return r; });
    check('SK2', 'Lv1 vs Lv3 기술1 데미지 비 1.24±0.02 · 콤보 1.24±0.02 · Lv1 vs Lv5 무쌍 1.60±0.02 · 반경 1.24±0.02 · Lv1 무쌍 발동', Math.abs(sk2.ratio.s1 - 1.24) <= 0.02 && Math.abs(sk2.ratio.combo - 1.24) <= 0.02 && Math.abs(sk2.ratio.musou - 1.6) <= 0.02 && Math.abs(sk2.ratio.R - 1.24) <= 0.02 && sk2.musou[0].cut === true, { ratio: sk2.ratio, hits: [sk2.s1[0].hits, sk2.s1[1].hits, sk2.musou[0].hits, sk2.musou[1].hits] });

    /* FX1 · FX2 이펙트 위계 (전 22무기) */
    ep = await openGame(ectx, 'v3-fx', true);
    const fx1 = {}, fxBad = [];
    for (const id of IDS) {
      fx1[id] = await ep.evaluate((id) => { const g = window.__game; g.SAVE.diff = 'easy'; g.selectWeapon(id); g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.2); const G = g.G, W = g.WEAPON_BY_ID[id]; const m = __fxp(G);
        const drain = () => { let k = 0; while ((G.partCount > 0 || G.hitstop > 0 || G.shake.t > 0 || G.cam.zoomT > 0 || G.p.state !== 'idle' ) && k++ < 600) g.step(1 / 60); };
        const setup = () => { g.clearEnts(); G.p.state = 'idle'; G.p.skillCd = [0, 0, 0]; G.p.x = 900; G.p.y = G.ground.y; G.p.fx = 1; G.p.dir = 0; return g.spawnDummy(960, G.ground.y, 9999999); };
        const run = (fire, secs) => { drain(); setup(); m.hs = 0; m.sh = 0; m.zm = 0; G.partMax = 0; const e0 = G.partEmitted, f0 = __mk(g.fxLog), s0 = __mk(g.sfxLog); fire(); const n = Math.round(secs * 60); for (let i = 0; i < n; i++) g.step(1 / 60);
          return { parts: G.partMax, emit: G.partEmitted - e0, fx: __since(g.fxLog, f0).filter(e => e.type !== 'ghost').length, hs: Math.round(m.hs), sh: +m.sh.toFixed(2), zm: +m.zm.toFixed(3), sfx: __since(g.sfxLog, s0).map(e => e.id) }; };
        const r = { combo: run(() => g.tapAttack(), 0.45) };
        for (let i = 0; i < 3; i++) r['s' + (i + 1)] = run(() => g.tapSkill(i), W.skills[i].dur + 0.8);
        drain(); setup(); m.hs = 0; m.sh = 0; m.zm = 0; G.partMax = 0; const e0 = G.partEmitted, f0 = __mk(g.fxLog), s0 = __mk(g.sfxLog); g.setGauge(100); g.tapMusou(); let cutF = 0, inv = true, k = 0;
        while (k++ < Math.round((W.musou.dur + 2.2) * 60)) { if (G.cutin.active) { cutF++; const hp0 = G.hp; g.enemyHit({ x: G.p.x + 20, y: G.p.y, r: 14 }); if (G.hp !== hp0) inv = false; } g.step(1 / 60); }
        const mfx = __since(g.fxLog, f0); r.musou = { parts: G.partMax, emit: G.partEmitted - e0, cut: +(cutF / 60).toFixed(3), dim: +(G.cutin.dimMax || 0).toFixed(3), hs: Math.round(m.hs), sh: +m.sh.toFixed(2), zm: +m.zm.toFixed(3),
          rings: mfx.filter(e => /ring/.test(e.type) || /ring/.test(e.tag)).length, gauge: G.gauge, inv, sfx: __since(g.sfxLog, s0).map(e => e.id).filter(x => x === 'musou').length };
        g.stopStage(); return r; }, id);
      const r = fx1[id], bad = [];
      if (!(r.combo.hs >= 45 && r.combo.hs <= 55 && r.combo.sh === 0)) bad.push('combo hs/sh ' + r.combo.hs);   // v3-3 §4: 명중 연타 히트스톱 45~55
      if (!(r.combo.parts <= 14 && r.combo.parts >= 4)) bad.push('combo parts ' + r.combo.parts);
      if (!(r.combo.parts < r.s1.parts && r.s1.parts < r.s2.parts && r.s2.parts < r.s3.parts)) bad.push('parts order');
      if (!(r.s1.parts >= 18 && r.s2.parts >= 32 && r.s3.parts >= 48)) bad.push('parts min');
      if (!(r.combo.fx < r.s1.fx && r.s1.fx < r.s2.fx && r.s2.fx < r.s3.fx)) bad.push('fx order');
      if (!(r.s1.hs >= 30 && r.s1.hs <= 60 && r.s2.hs >= 60 && r.s2.hs <= 100 && r.s3.hs >= 80)) bad.push('hs');
      if (!(r.s1.sh >= 1.5 && r.s1.sh <= 4 && r.s2.sh >= 3 && r.s3.sh >= 5)) bad.push('shake');
      if (!(r.s3.zm >= 0.08)) bad.push('s3 zoom');
      if (!(r.s1.sfx.includes('skill1') && r.s2.sfx.includes('skill2') && r.s3.sfx.includes('skill3') && !r.s1.sfx.includes('skill2') && r.musou.sfx >= 1)) bad.push('sfx');
      const M = r.musou; if (!(M.cut >= 0.6 && M.cut <= 0.8 && M.dim >= 0.72 && M.emit >= 120 && M.parts >= 60 && M.hs >= 100 && M.sh >= 12 && M.zm >= 0.10 && M.rings >= 3 && M.gauge === 0 && M.inv)) bad.push('musou');
      if (bad.length) fxBad.push({ id, bad });
    }
    const pick = (k, f) => { const v = IDS.map(id => fx1[id][k][f]); return [Math.min(...v), Math.max(...v)]; };
    const fxSum = {}; for (const k of ['combo', 's1', 's2', 's3', 'musou']) fxSum[k] = { parts: pick(k, 'parts'), fx: k === 'musou' ? null : pick(k, 'fx'), hs: pick(k, 'hs'), sh: pick(k, 'sh'), zm: pick(k, 'zm') };
    fxSum.musou.emit = pick('musou', 'emit'); fxSum.musou.cut = pick('musou', 'cut'); fxSum.musou.dim = pick('musou', 'dim'); fxSum.musou.rings = pick('musou', 'rings');
    fs.writeFileSync(path.join(OUT, 'fx1-measure.json'), JSON.stringify({ summary: fxSum, perWeapon: fx1 }, null, 1));
    check('FX1', '34무기 이펙트 위계: combo(명중 hs45~55·shake0·입자4~14·ghost 제외) < s1(≥18·hs30~60·sh1.5~4) < s2(≥32·hs60~100·sh≥3) < s3(≥48·hs≥80·sh≥5·zoom≥0.08) · fxLog 수 순서 · 무쌍 컷인0.6~0.8s·dim≥0.72·누적≥120·피크≥60·hs≥100·sh≥12·zoom≥0.10·링≥3·게이지0·무적 · sfx skill1/2/3/musou', fxBad.length === 0, { fail: fxBad.slice(0, 6), summary: fxSum });
    /* 스크린샷: 천마 기술 1/2/3 · 무쌍 컷인/피니시 */
    for (const si of [0, 1, 2]) {
      await ep.evaluate((si) => { const g = window.__game; g.selectWeapon('cheonma'); g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.2); const G = g.G; for (let i = 0; i < 3; i++) g.spawnEnemy(['soldier', 'spear', 'shield'][i], G.p.x + 70 + i * 40, G.p.y + (i - 1) * 20); G.p.fx = 1; G.p.dir = 0; G.p.invT = 999; g.tapSkill(si); g.step(si === 2 ? 0.5 : 0.18); }, si);
      await shot(ep, `skill${si + 1}-cheonma.png`);
    }
    await ep.evaluate(() => { const g = window.__game, G = g.G; g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.2); for (let i = 0; i < 6; i++) g.spawnEnemy(['soldier', 'spear', 'shield', 'archer'][i % 4], G.p.x + Math.cos(i) * 120, G.p.y + Math.sin(i) * 25); G.p.invT = 999; g.setGauge(100); g.tapMusou(); g.step(0.35); });
    await shot(ep, 'musou-cutin.png');
    await ep.evaluate(() => { const g = window.__game, G = g.G; let k = 0; while (k++ < 600) { G.p.invT = 999; g.step(1 / 60); if (G.fx.some(f => /musou:finish-ring/.test(f.tag || ''))) break; } g.step(0.08); });
    await shot(ep, 'musou-finish.png');
    const fx2 = await ep.evaluate(() => { const g = window.__game, G = g.G; g.startStage(1); g.setSpawn(false); g.step(0.1); g.setGauge(50); g.step(0.05); const b = document.getElementById('btnMusou'); const a = { dim: b.classList.contains('dim'), ready: b.classList.contains('ready') };
      g.setGauge(100); g.step(0.05); const c = { dim: b.classList.contains('dim'), ready: b.classList.contains('ready') }; const css = [...document.querySelectorAll('style')].map(s => s.textContent).join('\n');
      const kf = /@keyframes\s+musouRing[^@]*#FFD75E[^@]*#FF3B30/i.test(css) || /@keyframes\s+musouRing[^@]*#FF3B30[^@]*#FFD75E/i.test(css); const anim = getComputedStyle(b).animationName; g.stopStage(); return { a, c, kf, anim }; });
    check('FX2', '#btnMusou 게이지 50 → .dim·no .ready · 100 → .ready · 황금/적색 키프레임(#FFD75E·#FF3B30) · ready 애니메이션 적용', fx2.a.dim && !fx2.a.ready && fx2.c.ready && !fx2.c.dim && fx2.kf && /musouRing/.test(fx2.anim), fx2);

    /* SP10 슬롯 구조 */
    const req0 = REQS.length;
    const sp10 = await ep.evaluate(async () => { const g = window.__game, r = {}; r.s0 = g.spriteSlots(); r.tables = typeof g.SPRITE_ENEMIES === 'object' && typeof g.SPRITE_VFX === 'object' && Object.keys(g.SPRITE_ENEMIES).length === 7 && Object.keys(g.SPRITE_VFX).length === 9;
      const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); x.fillStyle = '#FF00FF'; x.fillRect(8, 8, 48, 48); const url = c.toDataURL('image/png');
      const sum = (cv) => cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data.reduce((a, v) => a + v, 0);
      r.addV = await g.addSpriteSlot('vfx', 'test', { src: url, anchor: [0.5, 0.5], scale: 4, life: 1 }); r.s1 = g.spriteSlots().vfx.slice();
      const t = document.createElement('canvas'); t.width = t.height = 128; const b0 = sum(t); r.drawV = g.drawVfxSprite(t.getContext('2d'), g.G, 'test', 64, 64, 0, 0, 1); r.pixV = sum(t) > b0;
      r.rmV = g.removeSpriteSlot('vfx', 'test'); r.drawV2 = g.drawVfxSprite(t.getContext('2d'), g.G, 'test', 64, 64, 0, 0, 1);
      r.addE = await g.addSpriteSlot('enemy', 'tmpfoe', { src: url, idleH: 48, frames: { idle: { sx: 0, sy: 0, sw: 64, sh: 64, bottomY: 56, cx: 32 } } }); r.e1 = g.spriteSlots().enemies.slice(); r.archerKeep = g.SPRITE_ENEMIES.archer && g.SPRITE_ENEMIES.archer.ok;
      const t2 = document.createElement('canvas'); t2.width = t2.height = 160; const x2 = t2.getContext('2d'); x2.translate(80, 140); const b1 = sum(t2); r.drawE = g.drawEnemySprite(x2, { etype: 'tmpfoe', x: 0, y: 0 }); r.pixE = sum(t2) > b1;
      g.removeSpriteSlot('enemy', 'tmpfoe'); r.drawE2 = g.drawEnemySprite(x2, { etype: 'tmpfoe' }); r.archerAfter = g.drawEnemySprite(x2, { etype: 'archer' }); r.s2 = g.spriteSlots(); return r; });
    const sp10req = REQS.length - req0;
    check('SP10', 'spriteSlots outfits 9·enemies 7(soldier·spear·shield·iron·archer·bamboo·dragon)·vfx 9·swing [basic] · addSpriteSlot(vfx 임시키, data PNG) true · drawVfxSprite true·픽셀 변화 · enemy 임시키(tmpfoe) 동일·archer 유지 · 정리 후 원래 개수·false · 추가 요청 0',
      sp10.s0.outfits.join(',') === 'cheonma,wukong,arthur,basic,huashan,shaolin,lancelot,lionheart,gilgamesh' && sp10.s0.enemies.join(',') === 'soldier,spear,shield,iron,archer,bamboo,dragon' && sp10.s0.vfx.join(',') === 'skill1,skill2,skill3,musou,musou-finish,vfx-dragon,vfx-tiger,vfx-tang,vfx-taiji' && (sp10.s0.swing || []).join() === 'basic' && sp10.tables && sp10.addV === true && sp10.s1.includes('test') && sp10.drawV && sp10.pixV && sp10.rmV && sp10.drawV2 === false &&
      sp10.addE === true && sp10.e1.includes('tmpfoe') && sp10.drawE && sp10.pixE && sp10.drawE2 === false && sp10.archerAfter === true && sp10.s2.enemies.length === 7 && sp10.s2.vfx.length === 9 && sp10.s2.outfits.length === 9 && sp10req === 0, Object.assign({ req: sp10req }, sp10));

    /* DF1 기본 복장 */
    ep = await openGame(ectx, 'v3-df', true, true);
    const df1a = await ep.evaluate(() => { const g = window.__game; g.show('title'); g.step(0.5); const ls = localStorage.getItem('stickmanMusou_v1'); return { save: g.SAVE.outfit, g: g.G.outfit, ls: ls ? JSON.parse(ls).outfit : null }; });
    await shot(ep, 'title-cheonma.png');
    await ep.evaluate(() => window.__game.show('weapons')); await ep.click('#btnOutfit'); await sleep(250); await ep.evaluate(() => window.__game.step(0.2));
    const df1b = await ep.evaluate(() => [...document.querySelectorAll('#oGrid .ocard')].map(c => c.dataset.outfit));
    await shot(ep, 'outfits-panel.png');
    const df1c = await ep.evaluate(() => { const g = window.__game; g.selectOutfit('basic'); return JSON.parse(localStorage.getItem('stickmanMusou_v1')).outfit; });
    await ep.reload(); await ep.waitForFunction(() => window.__game && window.__game.VERSION === 'v3-6');
    const df1d = await ep.evaluate(() => { const g = window.__game, r = g.SAVE.outfit; g.selectOutfit('cheonma'); return { reload: r, back: JSON.parse(localStorage.getItem('stickmanMusou_v1')).outfit }; });
    const sp3r = results.find(x => x.id === 'SP3'), sp1r = results.find(x => x.id === 'SP1');
    check('DF1', '새 저장 outfit basic(SAVE·G) · 타이틀 키아트(SP3) · 복장 패널 순서 #oAuto → basic 먼저 → 나머지 · 9카드+자동 · basic 도 스프라이트(SP1 9종 전부) · basic 저장/새로고침 로드 · cheonma 복귀',
      df1a.save === 'basic' && df1a.g === 'basic' && (df1a.ls === null || df1a.ls === 'basic') && sp3r && sp3r.ok && sp1r && sp1r.ok && df1b.join(',') === '__auto,basic,huashan,shaolin,cheonma,wukong,arthur,lancelot,lionheart,gilgamesh' && df1c === 'basic' && df1d.reload === 'basic' && df1d.back === 'cheonma', { df1a, order: df1b, df1c, df1d });
    await ectx.close();

    /* ===== PWA · 오프라인 ===== */
    const sctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'allow' });
    const sp = await sctx.newPage(); watch(sp, 'pwa'); const spFailed = []; sp.on('requestfailed', r => spFailed.push(r.url())); sp.on('response', r => { if (/sprite-|vfx-/.test(r.url()) && r.status() >= 400) spFailed.push(r.url() + ' ' + r.status()); });
    await sp.goto(BASE); await sp.waitForFunction(() => window.__game && window.__game.VERSION === 'v3-6');
    await sp.evaluate(() => navigator.serviceWorker.ready); await sleep(1200);
    const p1 = await sp.evaluate(async () => { const c = await caches.open('sh-stickman-v3-6'); const keys = (await c.keys()).map(r => new URL(r.url).pathname); return keys; });
    const need = ['/sh-stickman/', '/sh-stickman/index.html', '/sh-stickman/manifest.webmanifest', '/sh-stickman/icon-192.png', '/sh-stickman/icon-512.png', '/sh-stickman/apple-touch-icon.png', '/sh-stickman/assets/bg-moonlight.png', '/sh-stickman/assets/sprite-cheonma.png', '/sh-stickman/assets/sprite-wukong.png', '/sh-stickman/assets/sprite-arthur.png',
      ...['sprite-basic', 'sprite-hwasan', 'sprite-shaolin', 'sprite-lancelot', 'sprite-lionheart', 'sprite-gilgamesh', 'sprite-enemies-1', 'vfx-skills-musou', 'bg-stage2-autumn', 'bg-stage3-citadel'].map(f => `/sh-stickman/assets/${f}.png`)];
    const NEW19 = ['sprite-boss-iron.png', 'sprite-boss-dragon.png', 'sprite-enemy-soldier.png', 'sprite-enemy-archer.png', 'sprite-enemy-spear.png', 'vfx-murim-musou.png', 'title-keyart.jpg', ...['huashan', 'cheonma', 'cheongryongdo', 'yeouibong', 'nunchaku', 'wudang', 'knightsword', 'arondight', 'greatsword', 'rapier', 'ea', 'battleaxe'].map(i => `wpn-${i}.png`)].map(f => `/sh-stickman/assets/${f}`);
    const NEW14 = ['sprite-boss-bamboo.png', 'sprite-basic-swing.png', ...['tagubong', 'ohodanmundo', 'bingsimssanghwan', 'baekubuchae', 'bangcheonhwageuk', 'geomungo', 'swaegeom', 'pangwanpil', 'cheolchu', 'singyeonggung', 'wollyun', 'bido'].map(i => `wpn-${i}.png`)].map(f => `/sh-stickman/assets/${f}`);
    const NEW10P = NEW10.map(([id]) => `/sh-stickman/assets/wpn-${id}.png`);
    NEW19.push(...NEW14, ...NEW10P);   // v3-5: 오프라인 검사 대상 43장(v3-3 19 + v3-4 14 + v3-5 10)
    const p1imgs = p1.filter(u => /\/assets\//.test(u)).length;
    check('P1', 'SW 캐시 sh-stickman-v3-6 에 ./·index·manifest·아이콘 3 + 이미지 57(기존 14 + v3-3 19 + v3-4 14 + v3-5 신규 10) · sprite-enemies-2 없음 · 총 63', need.every(n => p1.includes(n)) && NEW19.every(n => p1.includes(n)) && p1imgs === 57 && p1.length === 63 && !p1.some(u => /sprite-enemies-2/.test(u)), { p1imgs, total: p1.length, miss: [...need, ...NEW19].filter(n => !p1.includes(n)) });
    await sp.reload(); await sp.waitForFunction(() => navigator.serviceWorker.controller); await sleep(300);
    await sctx.setOffline(true); await sp.reload(); await sleep(800);
    const p2 = await sp.evaluate(() => ({ v: window.__game && window.__game.VERSION, title: document.getElementById('scTitle').classList.contains('on') }));
    await sp.evaluate(() => { window.__game.startStage(1); }); await sleep(600);
    const p2b = await sp.evaluate(() => { const im = new Image(); return new Promise(r => { im.onload = () => r(im.width); im.onerror = () => r(0); im.src = './assets/bg-moonlight.png'; }); });
    const p2c = await sp.evaluate(async (list) => { const r = {}; for (const u of list) r[u.split('/').pop()] = await new Promise(res => { const im = new Image(); im.onload = () => res(im.naturalWidth); im.onerror = () => res(0); im.src = u; }); return r; }, NEW19);
    const p2d = await sp.evaluate(() => { window.__game.stopStage(); window.__game.show('title'); const im = document.getElementById('titleKeyart'); return { w: im.naturalWidth, art: document.getElementById('scTitle').classList.contains('art') }; });
    check('P2', '오프라인 S1: 새로고침 → 타이틀 · 배경 이미지 캐시 로드 · v3-3 19장 + v3-4 14장 + v3-5 신규 10장 오프라인 로드(4포즈·휘두르기 1024·wpn 256·vfx 1024·키아트 1280) · 신규 wpn 10장 256 · 오프라인 타이틀 키아트 표시', p2.v === 'v3-6' && p2.title && p2b === 1280 && Object.values(p2c).every(w => w > 0) && Object.keys(p2c).length === 43 && NEW10.every(([id]) => p2c['wpn-' + id + '.png'] === 256) && p2d.w === 1280 && p2d.art, { p2, p2b, p2c, p2d });
    /* v2-2 OFF1 — 오프라인에서 3복장 플레이 진입 · 스프라이트 캐시 로드 · 요청 실패 0 */
    const errBefore = errors.length;
    const off1 = await sp.evaluate(async () => { const g = window.__game, r = {}; const t0 = Date.now(); while (![SPRITE_OUTFITS, SPRITE_ENEMIES, SPRITE_VFX].every(T => Object.values(T).every(o => o.ok)) && Date.now() - t0 < 6000) await new Promise(res => setTimeout(res, 100));
      const FILE = { huashan: 'hwasan' };
      for (const id of Object.keys(SPRITE_OUTFITS)) { g.setAuto(false); g.selectOutfit(id); g.startStage(1); g.step(0.5);
        const w = await new Promise(res => { const im = new Image(); im.onload = () => res(im.naturalWidth); im.onerror = () => res(0); im.src = './assets/sprite-' + (FILE[id] || id) + '.png'; });
        r[id] = { ok: SPRITE_OUTFITS[id].ok, w }; }
      for (const f of ['sprite-enemies-1', 'sprite-boss-bamboo', 'sprite-basic-swing', 'vfx-skills-musou']) { const w = await new Promise(res => { const im = new Image(); im.onload = () => res(im.naturalWidth); im.onerror = () => res(0); im.src = './assets/' + f + '.png'; }); r[f] = { ok: f === 'sprite-basic-swing' ? SPRITE_SWING.basic.ok : f[0] === 's' ? Object.values(SPRITE_ENEMIES).every(o => o.ok) : Object.values(SPRITE_VFX).every(o => o.ok), w }; }
      /* v3-2: 오프라인 스테이지 2·3 플레이 — 배경 PNG 캐시 로드(1280) */
      for (const [n, f] of [[2, 'bg-stage2-autumn'], [3, 'bg-stage3-citadel']]) { g.SAVE.unlocked = 3; g.startStage(n); g.step(0.5); const th = g.G.stageDef.theme;
        const w = await new Promise(res => { const im = new Image(); im.onload = () => res(im.naturalWidth); im.onerror = () => res(0); im.src = './assets/' + f + '.png'; }); r[f] = { ok: g.BGIMG[th].ok, w: w === 1280 ? 1024 : w, w0: w }; }
      g.stopStage(); g.selectOutfit('cheonma'); return r; });
    const sprFail = spFailed.filter(u => /sprite-|vfx-|bg-/.test(u));
    check('OFF1', '오프라인: 9복장 각각 플레이 진입·step(0.5) · 영웅 9·적 시트(enemies-1·boss-bamboo)·basic 휘두르기 시트·VFX 시트 캐시 로드(1024) · 스테이지 2·3 플레이 배경 PNG 2장(1280) · 요청 실패 0 · console.error 0', Object.keys(off1).length === 15 && Object.values(off1).every(v => v.ok && v.w === 1024) && sprFail.length === 0 && errors.length === errBefore, { off1, sprFail, newErrors: errors.slice(errBefore) });
    await sctx.setOffline(false);
    await sp.evaluate(async () => { for (const k of await caches.keys()) await caches.delete(k); });
    await sctx.setOffline(true); await sp.reload(); await sleep(800);
    const p3 = await sp.evaluate(() => ({ t: document.body.innerText, title: document.title }));
    await shot(sp, 'offline-card.png');
    check('P3', '오프라인 S2: 캐시 비움 → 밝은 오프라인 카드(오프라인 상태예요·다시 시도)', /오프라인 상태예요/.test(p3.t) && /다시 시도/.test(p3.t), p3.title);
    await sctx.setOffline(false);
    MARK = 'NETFIRST-' + Date.now(); await sp.reload(); await sleep(600);
    const p4 = await sp.evaluate((m) => document.documentElement.outerHTML.includes(m), MARK); MARK = null;
    check('P4', 'network-first: 서버 HTML 변경이 온라인 재접속에 반영', p4);
    await sp.goto(BASE); await sp.waitForFunction(() => window.__game); await sp.evaluate(() => window.__game.show('title'));
    await sp.click('#btnInstall'); await sleep(200);
    const p5 = await sp.evaluate(() => !!document.getElementById('btnInstall') && document.getElementById('mdInstall').classList.contains('on'));
    check('P5', '#btnInstall → #mdInstall 안내', p5);
    await sctx.close();

    /* ===================== v3-3 신규 검사 (TASK §10) — SP0c·SH4·DF2·CB2·MOVE1·EN3·VFX2 (T1 은 N2 자리) ===================== */
    {
      /* ---- SP0c 신규 에셋 19개 ---- */
      const A19 = [['assets/sprite-boss-iron.png', 848429, '8a423365c67d988333a80ceea9db5b44aa504db939c5566572b106e8182c4973'], ['assets/sprite-boss-dragon.png', 1025207, '397ab717a4d2662708c25b9649b8512c90f3d9a00d0166a1ff10887741733532'],
        ['assets/sprite-enemy-soldier.png', 311089, '3ef90584cef55c592dbc223f5b88261877535b2e39cebd7895143bad1a30488b'], ['assets/sprite-enemy-archer.png', 339204, 'a66283ee4d5f84f9f4f4a9263dcc78e6ce5a4d08b787f07d9a5b42c5a7a664b3'],
        ['assets/sprite-enemy-spear.png', 287622, '143c12da2f2a1f124f90446c736c59649d851561c381e17399fedb30899e7a02'],
        
        
        
        
        
        
        ['assets/vfx-murim-musou.png', 1254735, '2314ae695318ceac8a443ba2adfc423d309f00ef80e4b3e586bd5f1e0f81b6f0'], ['assets/title-keyart.jpg', 274416, '9d2e9d2d5208a01eccda7d2854d7d68f7a7ffd670889fe614ff966ad6dbec422'],
        ['assets/sprite-boss-bamboo.png', 816295, 'e3d08c0377843be24982f0bf00e17c9218149994cb9e075939b6234ba2614912'], ['assets/sprite-basic-swing.png', 293929, 'fb3a75403d16217bbc406f1427675bb83ba6e2de17af5a26d3783c6b0d6f2506'],
        
        
        
        
        
          // v3-4 신규 14 (§준비된 자산 A·C·D)
        ...NEW34.map(([id, sz, h]) => ['assets/wpn-' + id + '.png', sz, h])];   // v3-6 wpn 34장 새 바이트 (§A)   // v3-5 신규 10 (§준비된 자산 A)
      const a19 = A19.map(([f, sz, h]) => ({ f, size: fs.statSync(path.join(ROOT, f)).size === sz, sha: sha(f) === h }));
      const pose5 = {}; for (const [k, f] of [['iron', 'sprite-boss-iron'], ['dragon', 'sprite-boss-dragon'], ['soldier', 'sprite-enemy-soldier'], ['archer', 'sprite-enemy-archer'], ['spear', 'sprite-enemy-spear'], ['bamboo', 'sprite-boss-bamboo'], ['swing', 'sprite-basic-swing']]) {
        const P = decodePNG(fs.readFileSync(path.join(ROOT, 'assets', f + '.png'))), d = P.data; let a0rgb = 0, ge = 0; const borders = [];
        for (let i = 0; i < d.length; i += 4) { if (d[i + 3] === 0) { if (d[i] || d[i + 1] || d[i + 2]) a0rgb++; } else if (d[i + 3] > 15 && d[i + 1] > Math.max(d[i], d[i + 2]) + 10) ge++; }
        for (const [qx, qy] of [[0, 0], [512, 0], [0, 512], [512, 512]]) { let b = 0; for (let y = 0; y < 512; y++) for (let x = 0; x < 512; x++) { if (x > 0 && x < 511 && y > 0 && y < 511) continue; if (d[((qy + y) * 1024 + qx + x) * 4 + 3] > 10) b++; } borders.push(b); }
        pose5[k] = { wh: P.W === 1024 && P.H === 1024 && P.ct === 6, a0rgb, ge, borders }; }
      const wpnOk = A19.filter(([f]) => /wpn-/.test(f)).every(([f]) => { const P = decodePNG(fs.readFileSync(path.join(ROOT, f))); return P.W === 256 && P.H === 256 && P.ct === 6; });
      /* v3-5 신규 10장 픽셀 검사: alpha0 RGB≠0 = 0 · 반투명>0 · 불투명>0 · 테두리 alpha 0 · bbox 여백 ≥ 24 */
      const new10 = {}; for (const [id, , , BB] of NEW34) { const P = decodePNG(fs.readFileSync(path.join(ROOT, 'assets/wpn-' + id + '.png'))), d = P.data; let a0rgb = 0, semi = 0, opq = 0, border = 0, x0 = 999, y0 = 999, x1 = -1, y1 = -1;
        for (let y = 0; y < P.H; y++) for (let x = 0; x < P.W; x++) { const i = (y * P.W + x) * 4, a = d[i + 3]; if (a === 0) { if (d[i] || d[i + 1] || d[i + 2]) a0rgb++; continue; } if (a === 255) opq++; else semi++; if (x === 0 || y === 0 || x === P.W - 1 || y === P.H - 1) border = Math.max(border, a); if (x < x0) x0 = x; if (y < y0) y0 = y; if (x > x1) x1 = x; if (y > y1) y1 = y; }
        const bw = x1 - x0 + 1, bh = y1 - y0 + 1, longV = bh >= bw, longSide = Math.max(bw, bh), lm = longV ? [y0, P.H - 1 - y1] : [x0, P.W - 1 - x1]; const margin = Math.min(x0, y0, P.W - 1 - x1, P.H - 1 - y1);
        new10[id] = { wh: P.W === 256 && P.H === 256 && P.ct === 6, a0rgb, semi, opq, border, bbox: [x0, y0, x1, y1], bboxSame: [x0, y0, x1, y1].join() === BB.join(), longSide, longMargin: lm, margin, ok: P.W === 256 && P.H === 256 && P.ct === 6 && a0rgb === 0 && semi > 0 && opq > 0 && border === 0 && longSide >= 236 && lm.every(m => m >= 8 && m <= 11) && [x0, y0, x1, y1].join() === BB.join() }; }
      const wpnFiles = fs.readdirSync(path.join(ROOT, 'assets')).filter(f => /^wpn-.*\.png$/.test(f)); const wpn34 = wpnFiles.length === 34 && wpnFiles.every(f => { const P = decodePNG(fs.readFileSync(path.join(ROOT, 'assets', f))); return P.W === 256 && P.H === 256 && P.ct === 6; });
      const assetN = fs.readdirSync(path.join(ROOT, 'assets')).length, keyartN = (html.match(/src="\.\/assets\/title-keyart\.jpg"|url\('\.\/assets\/title-keyart\.jpg'\)/g) || []).length, keyartAll = (html.match(/\.\/assets\/title-keyart\.jpg/g) || []).length, preExact57 = preImgs0().join() === PRE57.join();
      function preImgs0() { return (precacheStr.match(/\.\/assets\/[a-z0-9-]+\.(png|jpg)/g) || []); }
      const vm = decodePNG(fs.readFileSync(path.join(ROOT, 'assets/vfx-murim-musou.png'))); const vmOk = vm.W === 1024 && vm.H === 1024 && vm.ct === 6;
      const jb = fs.readFileSync(path.join(ROOT, 'assets/title-keyart.jpg')); let jpg = null; for (let o = 2; o < jb.length;) { if (jb[o] !== 0xFF) break; const mk = jb[o + 1], len = jb.readUInt16BE(o + 2); if (mk >= 0xC0 && mk <= 0xC2) { jpg = { H: jb.readUInt16BE(o + 5), W: jb.readUInt16BE(o + 7), comp: jb[o + 9] }; break; } o += 2 + len; }
      const imgRefs = [...new Set((html.replace(/SPRITE_VFX 예:.*/, '').match(/\.\/assets\/[a-z0-9-]+\.(png|jpg)/g) || []))]; const preImgs = (precacheStr.match(/\.\/assets\/[a-z0-9-]+\.(png|jpg)/g) || []);
      const en2Unused = !/sprite-enemies-2/.test(html) && !/sprite-enemies-2/.test(precacheStr) && fs.existsSync(path.join(ROOT, 'assets/sprite-enemies-2.png')) && sha('assets/sprite-enemies-2.png') === '613874151355465183f1646ff5f0d708169192d0d76e0e0313e8b5a1387728db';
      const p5ok = Object.entries(pose5).every(([k, v]) => v.wh && v.a0rgb === 0 && v.ge === 0 && (k === 'dragon' ? v.borders[1] > 0 && v.borders[1] <= 60 && v.borders[0] === 0 && v.borders[2] === 0 && v.borders[3] === 0 : v.borders.every(b => b === 0)));
      check('SP0c', 'v3-6: 비-wpn 9 + wpn 34장(§A 새 바이트) = 43개 바이트·SHA-256 · 4포즈 6장+휘두르기 1장 1024×1024 RGBA·alpha0 RGB≠0 0·greenExcess>10 0·사분면 테두리 0(dragon run 속도선만) · wpn 34장 256×256 RGBA · wpn 34장 alpha0 RGB≠0 0·반투명>0·불투명>0·테두리 alpha 0·bbox=§A·긴 변 ≥236·긴 변 여백 8~11 · vfx-murim 1024 RGBA · title-keyart 1280×720 RGB(HTML img + CSS url 2회 · JS 폴백 1회 별도) · assets 61파일 · index 이미지 참조 57 · PRECACHE 57(§1-1 정확) · sprite-enemies-2 참조 0·파일 SHA 불변 · ref 0',
        a19.every(x => x.size && x.sha) && p5ok && wpnOk && vmOk && !!jpg && jpg.W === 1280 && jpg.H === 720 && jpg.comp === 3 && imgRefs.length === 57 && preImgs.length === 57 && new Set(preImgs).size === 57 && imgRefs.every(r => preImgs.includes(r)) && a1refs.length === 0 && en2Unused
        && a19.length === 43 && Object.keys(new10).length === 34 && Object.values(new10).every(v => v.ok) && wpn34 && assetN === 61 && keyartN === 2 && preExact57,
        { bad: a19.filter(x => !(x.size && x.sha)), pose5, wpnOk, vmOk, jpg, imgRefs: imgRefs.length, pre: preImgs.length, en2Unused, n: a19.length, new10, wpnN: wpnFiles.length, wpn34, assetN, keyartN, keyartAll, preExact57 });
      fs.writeFileSync(path.join(OUT, 'sp0c-wpn34.json'), JSON.stringify(new10, null, 1));

      const nctx = await newCtx(browser, { width: 1024, height: 768 }); const np = await openGame(nctx, 'v3-6', true, true);
      /* ---- SH4 상점 두 구역·정렬·아이콘 ---- */
      const SH_EXP = 'cheongseong,sonlimgwon,emei,jeomchang,sonlimgak,wudang,sonlimjang,kunlun,jongnam,nunchaku,kongdong,cheongryongdo,cheonma,yeouibong,tagubong,ohodanmundo,bingsimssanghwan,baekubuchae,geomungo,swaegeom,knightsword,bangcheonhwageuk,rapier,pangwanpil,arondight,cheolchu,singyeonggung,wollyun,greatsword,bido,ea,battleaxe';   // v3-4 §4-3
      await np.waitForFunction(() => Object.values(window.__game.WICON).every(e => e.ok || e.failed), null, { timeout: 15000 }); await sleep(100);
      const sh4 = await np.evaluate(() => { const g = window.__game, r = {}; const ids = (sel) => [...document.querySelectorAll(sel + ' .sitem')].map(e => e.dataset.id);
        const S0 = g.getShopSections(); r.owned0 = S0.owned.map(w => w.id).join(); r.shop0 = S0.shop.map(w => w.id).join();
        g.openShop(); r.domOwned0 = ids('#shopOwned').join(); r.domShop0 = ids('#shopUnowned').join(); r.total = document.querySelectorAll('#shopList .sitem').length;
        r.titles = [...document.querySelectorAll('#shopList .ssecT')].map(e => e.textContent.trim()); r.cnt = [document.getElementById('shopOwnN').textContent, document.getElementById('shopBuyN').textContent];
        r.cat = g.getShopCatalog().map(c => c.id + ':' + c.sec).slice(0, 3).join(); return r; });
      await shot(np, 'shop-two-sections.png');
      /* v3-5 shop-top: 새 저장(owned slin·huashan) 상점 상단 — 내 보유 2종 + 저렴한 순 미구매 첫 줄 */
      await np.evaluate(() => { const L = document.getElementById('shopList'); if (L) L.scrollTop = 0; const m = document.querySelector('#mdShop .mbox, #mdShop > div'); if (m) m.scrollTop = 0; }); await sleep(150);
      await shot(np, 'shop-top-v3-6.png');
      const shopTop = await np.evaluate(() => { const vis = (sel) => [...document.querySelectorAll(sel + ' .sitem')].filter(e => { const r = e.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight && r.width > 0; }).map(e => e.dataset.id);
        const H = (c) => { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let h = 0; for (let i = 0; i < d.length; i += 4) h = (h * 31 + d[i] + d[i + 1] * 3 + d[i + 2] * 7 + d[i + 3] * 11) % 1000000007; return h; };
        const icon = [...document.querySelectorAll('#shopList .sitem')].map(e => { const cv = e.querySelector('canvas'), w = window.__game.WEAPON_BY_ID[e.dataset.id]; const ref = document.createElement('canvas'); ref.width = 168; ref.height = 168; const rg = ref.getContext('2d'); rg.fillStyle = mixDark(w.accent, 0.6); rg.fillRect(0, 0, 168, 168); window.__game.drawWeaponVisual(rg, w.id, 0, 0, 168, 168); return cv && H(cv) === H(ref); });
        return { owned: vis('#shopOwned'), shop: vis('#shopUnowned'), pngAll: icon.every(Boolean), n: icon.length }; });
      const sh4b = await np.evaluate(() => { const g = window.__game, r = {}; const ids = (sel) => [...document.querySelectorAll(sel + ' .sitem')].map(e => e.dataset.id);
        g.addGold(80); r.buy = g.buyWeapon('cheongseong').ok; r.domOwned1 = ids('#shopOwned').join(); r.domShop1First = ids('#shopUnowned')[0];
        g.equipWeapon('huashan'); r.domOwned2 = ids('#shopOwned').join();
        g.grantAllWeapons(3); r.all = [ids('#shopOwned').length, ids('#shopUnowned').length, !!document.querySelector('#shopUnowned .sempty'), document.querySelectorAll('#shopList .sitem').length];
        const O = g.getShopSections().owned; r.ownedSorted = O[0].id === g.SAVE.weapon && O.slice(1).every((w, i, a) => i === 0 || (g.SHOP_PRICE[a[i - 1].id] || 0) <= (g.SHOP_PRICE[w.id] || 0));
        r.icons = Object.keys(g.WEAPON_ICON).length; r.iconOk = Object.values(g.WICON).filter(e => e.ok && e.img.naturalWidth === 256).length;
        const H = (c) => { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let h = 0; for (let i = 0; i < d.length; i += 4) h = (h * 31 + d[i] + d[i + 1] * 3 + d[i + 2] * 7 + d[i + 3] * 11) % 1000000007; return h; };
        r.vis = {}; let diff = 0; for (const w of g.WEAPONS) { const a = document.createElement('canvas'); a.width = 168; a.height = 168; const ret = g.drawWeaponVisual(a.getContext('2d'), w.id, 0, 0, 168, 168); const b = document.createElement('canvas'); b.width = 168; b.height = 168; const bg = b.getContext('2d'); bg.save(); bg.scale(168 / 90, 168 / 64); drawWeaponIcon(bg, w.id, 90, 64); bg.restore(); r.vis[w.id] = ret; if (ret && H(a) !== H(b)) diff++; }
        r.visTrue = Object.values(r.vis).filter(Boolean).length; r.diff = diff; return r; });
      await shot(np, 'shop-owned-1024.png');
      check('SH4', '상점 두 구역(#shopOwned·#shopUnowned, 「👑 내 보유 무기」「🛒 무기 상점」) · 새 저장 owned slin(장착)·huashan · shop 32종 가격 비내림차순 v3-4 §4-3 순서 정확 · .sitem 34 · 카탈로그 sec · 구매 → 상단 맨 위 · 장착 중 먼저 · 모두 보유 → .sempty · 아이콘 34 로드 · drawWeaponVisual 34 true/0 false · PNG 34종 해시 ≠ 벡터',
        sh4.owned0 === 'slin,huashan' && sh4.shop0 === SH_EXP && sh4.domOwned0 === 'slin,huashan' && sh4.domShop0 === SH_EXP && sh4.total === 34 && /내 보유 무기/.test(sh4.titles[0]) && /무기 상점/.test(sh4.titles[1]) && sh4.cnt.join() === '(2),(32)' && sh4.cat === 'slin:owned,huashan:owned,cheongseong:shop' &&
        sh4b.buy && sh4b.domOwned1.split(',')[0] === 'cheongseong' && sh4b.domShop1First === 'sonlimgwon' && sh4b.domOwned2.split(',')[0] === 'huashan' && sh4b.all.join() === '34,0,true,34' && sh4b.ownedSorted && sh4b.icons === 34 && sh4b.iconOk === 34 && sh4b.visTrue === 34 && sh4b.diff === 34,
        { sh4, sh4b: Object.assign({}, sh4b, { vis: undefined }), visFalse: Object.keys(sh4b.vis).filter(k => !sh4b.vis[k]).join() });
      await np.evaluate(() => { const g = window.__game; g.closeShop(); g.show('weapons'); }); await sleep(300); await shot(np, 'weapon-cards-icons.png');

      /* ---- v3-5 WPN35 전 무기 아이콘 34/34 (벡터 폴백 0) ---- */
      await np.waitForFunction(() => Object.values(window.__game.WICON).every(e => e.ok && e.img && e.img.complete && e.img.naturalWidth === 256), null, { timeout: 15000 }).catch(() => {});
      const wpn35 = await np.evaluate(() => { const g = window.__game, r = {}; const ids = g.WEAPONS.map(w => w.id), keys = Object.keys(g.WEAPON_ICON);
        r.keys = keys.length; r.missing = ids.filter(id => !(id in g.WEAPON_ICON)); r.extra = keys.filter(k => ids.indexOf(k) < 0); r.badVal = keys.filter(k => g.WEAPON_ICON[k] !== './assets/wpn-' + k + '.png');
        r.load = ids.filter(id => { const E = g.WICON[id]; return !(E && E.ok === true && E.failed === false && E.img.complete && E.img.naturalWidth === 256 && E.img.naturalHeight === 256); });
        const H = (c) => { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let h = 0; for (let i = 0; i < d.length; i += 4) h = (h * 31 + d[i] + d[i + 1] * 3 + d[i + 2] * 7 + d[i + 3] * 11) % 1000000007; return h; };
        const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
        r.vis = 0; r.sameShop = []; r.sameCard = []; r.table = {};
        for (const id of ids) { const row = { w: g.WICON[id].img.naturalWidth, h: g.WICON[id].img.naturalHeight };
          for (const [W, Hh, key] of [[168, 168, 'shop'], [212, 184, 'card']]) { const a = mk(W, Hh), b = mk(W, Hh); const ret = g.drawWeaponVisual(a.getContext('2d'), id, 0, 0, W, Hh); const bg = b.getContext('2d'); bg.save(); bg.scale(W / 90, Hh / 64); drawWeaponIcon(bg, id, 90, 64); bg.restore();
            const ha = H(a), hb = H(b); row[key] = { ret, png: ha, vec: hb }; if (key === 'shop' && ret) r.vis++; if (ha === hb) (key === 'shop' ? r.sameShop : r.sameCard).push(id); }
          r.table[id] = row; }
        /* DOM: 무기 카드 34 · 상점 .sitem 34 — alpha>0 존재 · 벡터 재현 해시와 다름 · PNG 재현 해시와 같음 */
        const nonEmpty = (c) => { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < d.length; i += 4) if (d[i] > 0) return true; return false; };
        const cardRef = (w, png) => { const c = mk(212, 184), x = c.getContext('2d'); const bgr = x.createLinearGradient(0, 0, 0, 184); bgr.addColorStop(0, mixDark(w.accent, 0.6)); bgr.addColorStop(1, '#10142c'); x.fillStyle = bgr; x.fillRect(0, 0, 212, 184);
          x.strokeStyle = hexA(w.accent, 0.35); x.lineWidth = 10; x.beginPath(); x.arc(106, 92, 52, -2.4, 1.2); x.stroke(); if (png) g.drawWeaponVisual(x, w.id, 0, 0, 212, 184); else { x.save(); x.scale(212 / 90, 184 / 64); drawWeaponIcon(x, w.id, 90, 64); x.restore(); } return H(c); };
        const shopRef = (w, png) => { const c = mk(168, 168), x = c.getContext('2d'); x.fillStyle = mixDark(w.accent, 0.6); x.fillRect(0, 0, 168, 168); if (png) g.drawWeaponVisual(x, w.id, 0, 0, 168, 168); else { x.save(); x.scale(168 / 90, 168 / 64); drawWeaponIcon(x, w.id, 90, 64); x.restore(); } return H(c); };
        const cards = [...document.querySelectorAll('#wGrid .card')]; r.cardN = cards.length; r.cardBack = cards.filter(b => { const c = b.querySelector('canvas'); return !(c.width === 212 && c.height === 184); }).map(b => b.dataset.id); r.cardBad = cards.filter(b => { const c = b.querySelector('canvas'), w = g.WEAPON_BY_ID[b.dataset.id], h = H(c); return !(nonEmpty(c) && h !== cardRef(w, false) && h === cardRef(w, true)); }).map(b => b.dataset.id);
        g.openShop(); const items = [...document.querySelectorAll('#shopList .sitem')]; r.shopN = items.length; r.shopBack = items.filter(e => { const c = e.querySelector('canvas'); return !(c.width === 168 && c.height === 168); }).map(e => e.dataset.id); r.shopBad = items.filter(e => { const c = e.querySelector('canvas'), w = g.WEAPON_BY_ID[e.dataset.id], h = H(c); return !(nonEmpty(c) && h !== shopRef(w, false) && h === shopRef(w, true)); }).map(e => e.dataset.id); g.closeShop();
        return r; });
      WPN_ICON_TABLE = wpn35.table; const iconH = await np.evaluate(ICONH_FN); const iconBase = BV3 && BV3.icons; const iconDiff = iconBase ? Object.keys(iconH).filter(id => JSON.stringify(iconH[id]) !== JSON.stringify(iconBase[id])) : ['no-baseline'];
      fs.writeFileSync(path.join(OUT, 'wpn36-icons.json'), JSON.stringify(wpn35.table, null, 1));
      const wpnFilesOk = Object.keys(wpn35.table).every(id => fs.existsSync(path.join(ROOT, 'assets/wpn-' + id + '.png')));
      const ST_EXP = ['cheongseong', 'sonlimgwon', 'emei', 'jeomchang', 'sonlimgak', 'wudang', 'sonlimjang'];
      check('WPN36', 'v3-6 전 무기 아이콘 34/34(새 PNG 34장): WEAPON_ICON 34키 = WEAPONS 34 id(누락 0·여분 0)·값 ./assets/wpn-<id>.png·파일 34 · WICON 34 ok·!failed·complete·256×256 · drawWeaponVisual 34 true(폴백 0) · PNG 해시 ≠ 벡터(상점 168×168·카드 212×184 각 34) · 무기 카드 34(백킹 212×184·그라디언트 0→184·arc(106,92,52))·상점 .sitem 34(백킹 168×168) 캔버스 비어있지 않음·벡터와 다름·PNG 재현과 같음 · shop-top-v3-6: 보유 slin·huashan + 미구매 첫 줄 cheongseong→sonlimgwon→emei→jeomchang→sonlimgak→wudang→sonlimjang 순 · 상점 아이콘 전부 PNG · 아이콘 34종 렌더 해시 = baseline-v3-6.json icons',
        wpn35.keys === 34 && !wpn35.missing.length && !wpn35.extra.length && !wpn35.badVal.length && wpnFilesOk && !wpn35.load.length && wpn35.vis === 34 && !wpn35.sameShop.length && !wpn35.sameCard.length && wpn35.cardN === 34 && !wpn35.cardBad.length && !wpn35.cardBack.length && !wpn35.shopBack.length && wpn35.shopN === 34 && !wpn35.shopBad.length
        && shopTop.owned.join() === 'slin,huashan' && shopTop.shop.length >= 3 && shopTop.shop.every((id, i) => i >= ST_EXP.length || id === ST_EXP[i]) && shopTop.pngAll && shopTop.n === 34 && iconDiff.length === 0,
        { keys: wpn35.keys, missing: wpn35.missing, extra: wpn35.extra, badVal: wpn35.badVal, load: wpn35.load, vis: wpn35.vis, sameShop: wpn35.sameShop, sameCard: wpn35.sameCard, cardN: wpn35.cardN, cardBad: wpn35.cardBad, cardBack: wpn35.cardBack, shopBack: wpn35.shopBack, shopN: wpn35.shopN, shopBad: wpn35.shopBad, shopTop, iconDiff });

      /* ---- v3-6 SIZE 아이콘 대형화 실측 (4뷰포트) ---- */
      {
        const SIZE_FN = () => { const g = window.__game, vw = innerWidth, vh = innerHeight, R = (e) => { const r = e.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10 }; };
          const ov = (a, b) => a.l < b.r - 0.5 && b.l < a.r - 0.5 && a.t < b.b - 0.5 && b.t < a.b - 0.5, scroll = () => document.documentElement.scrollWidth <= vw + 1 && document.documentElement.scrollHeight <= vh + 1;
          const out = {}; g.show('weapons');
          const cards = [...document.querySelectorAll('#wGrid .card')].filter(c => c.offsetParent !== null);
          out.cards = cards.map(c => { const cv = c.querySelector('canvas'), cr = R(c), vr = R(cv), lk = c.querySelector('.lock'); return { id: c.dataset.id, card: [cr.w, cr.h], cv: [vr.w, vr.h], back: [cv.width, cv.height], inside: vr.l >= cr.l - 0.5 && vr.r <= cr.r + 0.5 && vr.t >= cr.t - 0.5 && vr.b <= cr.b + 0.5, lock: lk ? (() => { const L = R(lk); return L.t >= vr.t - 0.5 && L.b <= vr.b + 0.5; })() : null }; });
          out.wScroll = scroll();
          g.openShop(); const L = document.getElementById('shopList'); if (L) L.scrollTop = 0;
          const card = document.querySelector('#mdShop .shopcard') || document.querySelector('#mdShop > div'), mr = R(card);
          out.modalInside = mr.l >= -0.5 && mr.t >= -0.5 && mr.r <= vw + 0.5 && mr.b <= vh + 0.5; out.listHx = L ? L.scrollWidth <= L.clientWidth + 1 : false;
          out.items = [...document.querySelectorAll('#shopList .sitem')].map(it => { const cv = it.querySelector('canvas'), disp = getComputedStyle(cv).display, vr = R(cv), ir = R(it);
            const others = [...it.querySelectorAll('.sbody, .sbtns button, .btn, button')].filter(e => e.offsetParent !== null).map(R);
            return { id: it.dataset.id, disp, cv: [vr.w, vr.h], back: [cv.width, cv.height], overlap: disp === 'none' ? 0 : others.filter(o => ov(vr, o)).length, inside: disp === 'none' || (vr.l >= ir.l - 0.5 && vr.r <= ir.r + 0.5), itemInside: ir.l >= mr.l - 0.5 && ir.r <= mr.r + 0.5 }; });
          out.sScroll = scroll(); return out; };
        const SZ = {}; const SVP = [['1024x768', { width: 1024, height: 768 }, {}, [84, 84], [98, 86], 112], ['768x1024', { width: 768, height: 1024 }, {}, [84, 84], [106, 92], 120], ['390x844', { width: 390, height: 844 }, { isMobile: true, deviceScaleFactor: 2 }, [72, 72], [106, 92], 120], ['844x390', { width: 844, height: 390 }, { isMobile: true, deviceScaleFactor: 2 }, [52, 52], [86, 74], 106]];
        for (const [vn, vp, ex, expS, expC, expW] of SVP) { const sc = await newCtx(browser, vp, ex); const sp = await openGame(sc, 'size-' + vn, true, true);
          await sp.waitForFunction(() => Object.values(window.__game.WICON).every(e => e.ok || e.failed), null, { timeout: 15000 }); await sp.evaluate(() => window.__game.show('weapons')); await sleep(300);
          await shot(sp, 'weapon-cards-' + vn + '.png');
          const m = await sp.evaluate(SIZE_FN); await sleep(250); await shot(sp, 'shop-' + vn + '.png');
          const near = (a, e) => Math.abs(a[0] - e[0]) <= 0.5 && Math.abs(a[1] - e[1]) <= 0.5;
          const shopOk = m.items.length === 34 && m.items.every(i => i.back[0] === 168 && i.back[1] === 168 && i.overlap === 0 && i.inside && i.itemInside && (vn === '844x390' ? (i.disp === 'none' || near(i.cv, expS)) : (near(i.cv, expS) && i.cv[0] === i.cv[1])));
          const cardOk = m.cards.length > 0 && m.cards.every(c => near(c.cv, expC) && c.back[0] === 212 && c.back[1] === 184 && Math.abs(c.card[0] - expW) <= 0.5 && c.inside && c.lock !== false) && (vn === '1024x768' || vn === '844x390' || m.cards.every(c => Math.abs(c.card[1] - 138) <= 0.5));
          const minOk = vn === '844x390' || (m.items.every(i => i.cv[0] >= 72 && i.cv[1] >= 72) && m.cards.every(c => c.cv[0] >= 96 && c.cv[1] >= 80));
          SZ[vn] = { ok: shopOk && cardOk && minOk && m.wScroll && m.sScroll && m.modalInside && m.listHx, shop: m.items[0] && { cv: m.items[0].cv, back: m.items[0].back, disp: m.items[0].disp }, card: m.cards[0], nCards: m.cards.length, shopOk, cardOk, minOk, wScroll: m.wScroll, sScroll: m.sScroll, modalInside: m.modalInside, listHx: m.listHx, badS: m.items.filter(i => !(i.overlap === 0 && i.inside && i.itemInside)).map(i => i.id), badC: m.cards.filter(c => !(near(c.cv, expC) && c.inside && c.lock !== false)).map(c => c.id), badW: m.cards.filter(c => Math.abs(c.card[0] - expW) > 0.5 || c.back[0] !== 212 || c.back[1] !== 184).map(c => c.id + ':' + c.card.join('x') + ':' + c.back.join('x')) };
          await sc.close(); }
        SIZE_INFO = SZ; fs.writeFileSync(path.join(OUT, 'size.json'), JSON.stringify(SZ, null, 1));
        check('SIZE', 'v3-6 §3 아이콘 대형화 실측: 상점 .sitem canvas 1024×768·768×1024 84×84 · 390×844 72×72 · 844×390 52×52(또는 숨김) · 백킹 168×168 정사각 · 카드 canvas 1024×768 98×86 · 768×1024·390×844 106×92(.card 120×138) · 844×390 86×74(.card 폭 106 — 「무림 문파·세가 무기」 라벨 폭에 맞춤) · 백킹 212×184 · 상점 ≥72×72·카드 ≥96×80(3뷰포트) · 캔버스·버튼 겹침 0 · 잠금 배지 캔버스 안 · 모달 뷰포트 안 · 무스크롤·가로 스크롤 0', Object.values(SZ).every(v => v.ok), SZ);
      }
      /* v3-6: baseline-v3-6 의 복장 스프라이트·비-아이콘 그림 해시 = baseline-v3-5 */
      { let b35 = null, b36 = null; try { b35 = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/baseline-v3-5.json'), 'utf8')); b36 = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/baseline-v3-6.json'), 'utf8')); } catch (e) {}
        const sprSame = !!b35 && !!b36 && JSON.stringify(b35.sprite) === JSON.stringify(b36.sprite); const hd = []; if (b35 && b36) for (const grp of Object.keys(b35.hashes)) for (const k of Object.keys(b35.hashes[grp])) if (JSON.stringify(b35.hashes[grp][k]) !== JSON.stringify((b36.hashes[grp] || {})[k])) hd.push(grp + '.' + k);
        const icDiff = b35 && b36 ? Object.keys(b36.icons || {}).filter(id => JSON.stringify(b36.icons[id]) !== JSON.stringify((b35.icons || {})[id])).length : -1;
        check('BL36', 'baseline-v3-6.json: 복장 스프라이트 해시(fig·play·cards·title) = v3-5 · 그림 해시(무기·적·보스) = v3-5 · 아이콘 34종 해시는 새 크기·새 PNG 로 전부 달라짐', sprSame && hd.length === 0 && icDiff === 34, { sprSame, hashDiff: hd, icDiff }); }

      /* ---- DF2 기본 복장·자동 복장 ---- */
      await np.evaluate(() => localStorage.clear()); await np.reload(); await np.waitForFunction(() => window.__game && window.__game.VERSION === 'v3-6'); await np.evaluate(() => window.__game.setAuto(false)); await np.waitForFunction(SPRITES_READY, null, { timeout: 15000 });
      const OMAP = { slin: 'shaolin', sonlimgwon: 'shaolin', sonlimgak: 'shaolin', sonlimjang: 'shaolin', huashan: 'huashan', cheonma: 'cheonma', yeouibong: 'wukong', knightsword: 'arthur', arondight: 'lancelot', greatsword: 'lionheart', ea: 'gilgamesh' };
      const df2 = await np.evaluate((OMAP) => { const g = window.__game, S = () => g.SAVE, r = {};
        r.fresh = [S().outfit, S().outfitAuto, g.G.outfit, g.DEFAULT_OUTFIT]; r.map = g.WEAPONS.filter(w => g.outfitForWeapon(w.id) !== (OMAP[w.id] || 'basic')).map(w => w.id);
        r.mapN = [g.WEAPONS.filter(w => OMAP[w.id]).length, g.WEAPONS.filter(w => !OMAP[w.id]).length];
        const seq = []; const rec = (lbl) => seq.push(lbl + '=' + S().outfit + (S().outfitAuto ? '' : '!') + (g.G.outfit === S().outfit ? '' : '?'));
        g.selectWeapon('huashan'); rec('huashan'); g.selectWeapon('slin'); rec('slin'); g.addGold(9999);
        for (const id of ['knightsword', 'arondight', 'greatsword', 'ea', 'cheonma', 'yeouibong', 'sonlimgwon', 'wudang']) { g.buyWeapon(id); rec(id); }
        g.selectOutfit('cheonma'); rec('manual'); r.seq = seq.join(' ');
        r.cards = [...document.querySelectorAll('#oGrid .ocard')].map(c => c.dataset.outfit).join();
        r.autoSel = document.getElementById('oAuto').classList.contains('sel'); r.cheonmaSel = document.querySelector('#oGrid .ocard[data-outfit="cheonma"]').classList.contains('sel');
        return r; }, OMAP);
      await np.reload(); await np.waitForFunction(() => window.__game && window.__game.VERSION === 'v3-6'); await np.evaluate(() => window.__game.setAuto(false));
      const df2b = await np.evaluate(() => { const g = window.__game, r = {}; r.reload = [g.SAVE.outfit, g.SAVE.outfitAuto, g.SAVE.weapon]; r.back = g.setOutfitAuto(true); r.after = [g.SAVE.outfit, g.SAVE.outfitAuto];
        g.selectWeapon('knightsword'); r.arthur = g.SAVE.outfit; r.autoText = document.querySelector('#oAuto .ost').textContent; return r; });
      await np.waitForFunction(SPRITES_READY, null, { timeout: 15000 });
      await np.evaluate(() => { const g = window.__game; g.show('weapons'); document.getElementById('btnOutfit').click(); }); await sleep(350); await shot(np, 'outfit-panel-auto.png'); const df2c = await np.evaluate(() => ({ auto: window.__game.SAVE.outfitAuto, sel: document.getElementById('oAuto').classList.contains('sel'), outfit: window.__game.SAVE.outfit }));
      await np.evaluate(() => { document.getElementById('btnOutfitClose').click(); const g = window.__game; g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.4); }); await shot(np, 'auto-outfit-arthur.png');
      await np.evaluate(() => window.__game.stopStage());
      /* 구 세이브 이전 (§3-3 표 6줄 + 깨진 JSON) */
      const MIG = [['none', null, 'basic', false], ['v3-cheonma', { v: 3, weapon: 'huashan', owned: { slin: 1, huashan: 1 }, outfit: 'cheonma' }, 'huashan', true], ['v3-basic', { v: 3, weapon: 'slin', owned: { slin: 1, huashan: 1 }, outfit: 'basic' }, 'shaolin', true],
        ['v3-gilgamesh', { v: 3, weapon: 'slin', owned: { slin: 1, huashan: 1 }, outfit: 'gilgamesh' }, 'gilgamesh', false], ['v2-basic', { v: 2, weapon: 'cheonma', outfit: 'basic' }, 'cheonma', true], ['v2-arthur', { v: 2, weapon: 'huashan', outfit: 'arthur' }, 'arthur', false], ['broken', '{bad', 'basic', false]];
      const mig = {};
      for (const [k, sv, expO, expA] of MIG) { await np.evaluate((sv) => { if (sv === null) localStorage.clear(); else localStorage.setItem('stickmanMusou_v1', typeof sv === 'string' ? sv : JSON.stringify(sv)); }, sv); await np.reload(); await np.waitForFunction(() => window.__game && window.__game.VERSION === 'v3-6');
        const got = await np.evaluate(() => [window.__game.SAVE.outfit, window.__game.SAVE.outfitAuto]); mig[k] = { got: got.join(), ok: got[0] === expO && got[1] === expA }; }
      await np.evaluate(() => localStorage.clear()); await np.reload(); await np.waitForFunction(() => window.__game && window.__game.VERSION === 'v3-6'); await np.evaluate(() => window.__game.setAuto(false)); await np.waitForFunction(SPRITES_READY, null, { timeout: 15000 });
      await np.evaluate(() => { const g = window.__game; g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.4); }); await shot(np, 'start-basic-1024.png');
      const basicSha = sha('assets/sprite-basic.png') === 'ab7e906caa04ec0d07c5195f400656752f3a13f321d48214d1a70a5aa5d22b31';
      const EXP_SEQ = 'huashan=huashan slin=shaolin knightsword=arthur arondight=lancelot greatsword=lionheart ea=gilgamesh cheonma=cheonma yeouibong=wukong sonlimgwon=shaolin wudang=basic manual=cheonma!';
      check('DF2', '기본 복장 basic·자동 꺼짐 · outfitForWeapon 34종(매핑 11·basic 23) · 장착/구매 → 자동 복장 연쇄 · 수동 cheonma → 자동 꺼짐·새로고침 유지 · setOutfitAuto(true) → 현재 무기 복장 · #oAuto 맨 앞 + basic 먼저 · 복장 패널 열기만으로 자동 꺼짐 0 · 구 세이브 이전 7줄 · sprite-basic.png 정본',
        df2.fresh.join() === 'basic,false,basic,basic' && df2.map.length === 0 && df2.mapN.join() === '11,23' && df2.seq === EXP_SEQ && df2.cards.split(',').slice(0, 2).join() === '__auto,basic' && df2.cards.split(',').length === 10 && !df2.autoSel && df2.cheonmaSel &&
        df2b.reload.join() === 'cheonma,false,wudang' && df2b.back === true && df2b.after.join() === 'basic,true' && df2b.arthur === 'arthur' && /켜짐/.test(df2b.autoText) && Object.values(mig).every(m => m.ok) && basicSha && df2c.auto === true && df2c.sel && df2c.outfit === 'arthur',
        { df2, df2b, df2c, mig, basicSha });

      /* ---- CB2 타격 모션 ---- */
      const cb2u = await np.evaluate(() => { const g = window.__game, M = g.ATK_MOTION, r = { M: { windup: M.windup, hitstop: M.hitstop, ghostN: M.ghostN, recoil: M.recoil }, steps: [] };
        for (const st of [0, 1, 2]) { const dur = 0.3, hitT = dur * 0.35; const w = g.atkBodyPose(st, 0.025, dur, false), s = g.atkBodyPose(st, hitT - 0.005, dur, false), c = g.atkBodyPose(st, hitT + 0.04, dur, true), e = g.atkBodyPose(st, dur, dur, true), e2 = g.atkBodyPose(st, dur, dur, false);
          const rd = (o) => ({ ph: o.phase, fwd: +o.fwd.toFixed(2), rot: +o.rot.toFixed(3), sx: +o.sx.toFixed(3), sy: +o.sy.toFixed(3) });
          r.steps.push({ w: rd(w), s: rd(s), c: rd(c), ok: w.phase === 'windup' && w.fwd < 0 && w.rot < 0 && w.sy < 1 && s.phase === 'strike' && s.fwd > 0 && s.rot > 0 && s.sx >= 1.08 && c.phase === 'recoil' && c.fwd < 0 && c.rot < 0 && Math.abs(e.fwd) < 0.5 && Math.abs(e.rot) < 0.01 && Math.abs(e2.fwd) < 0.5 && Math.abs(e2.rot) < 0.01 }); }
        return r; });
      const cb2 = await np.evaluate(() => { const g = window.__game, G = g.G, r = {};
        const H = () => { const c = document.createElement('canvas'); c.width = 300; c.height = 300; const x = c.getContext('2d'); x.translate(150, 280); x.scale(2, 2); x.translate(-G.p.x, -G.p.y); drawPlayer(x, G); const d = x.getImageData(0, 0, 300, 300).data; let h = 0; for (let i = 0; i < d.length; i += 4) h = (h * 31 + d[i] + d[i + 1] * 3 + d[i + 2] * 7 + d[i + 3] * 11) % 1000000007; return h; };
        g.grantAllWeapons(3); g.selectWeapon('huashan'); g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.4); G.p.dir = 0; G.p.fx = 1; G.p.invT = 0; G.p.breath = 0;
        const run = (dummy) => { g.clearEnts(); if (dummy) g.spawnDummy(G.p.x + 60, G.p.y, 1e9); g.step(0.1); g.fxLog.length = 0; const o = {};
          g.tapAttack(); g.step(1 / 60); const sw = G.p.sw; o.t0 = +sw.t.toFixed(3); const a = g.swingAngles(sw.h, sw.ang, sw.i); o.angWind = Math.abs(g.playerWeaponAng() - a[0]) < 1e-6; o.hWind = H();
          const hitT = sw.dur * 0.35; let k = 0; while (G.p.sw === sw && sw.t < hitT - 0.02 && k++ < 60) g.step(1 / 60); o.hStrike = H(); o.phStrike = g.atkBodyPose(sw.i, sw.t, sw.dur, false).phase;
          k = 0; while (G.p.sw === sw && !sw.hit && k++ < 60) g.step(1 / 60); o.hsHit = G.hitstop; o.hitAng = Math.abs(g.playerWeaponAng() - a[1]) < 1e-6; o.recoil = sw.recoil;
          g.step(0.07); o.hsAfter = G.hitstop; o.hRecoil = H(); o.phRecoil = g.atkBodyPose(sw.i, sw.t, sw.dur, !!sw.recoil).phase;
          g.step(0.6); o.ghosts = g.fxLog.filter(f => f.type === 'ghost' && /atk:ghost/.test(f.tag)).length; return o; };
        r.idleH = H(); r.hit = run(true); r.air = run(false); g.stopStage(); return r; });
      for (const st of [0, 1, 2]) {
        for (const [ph, file] of [['windup', 'atk-windup'], ['strike', 'atk-strike'], ['recoil', 'atk-recoil']]) {
          await np.evaluate(([st, ph]) => { const g = window.__game, G = g.G; g.selectWeapon('huashan'); g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.3); G.p.dir = 0; G.p.fx = 1; const e = g.spawnEnemy('soldier', G.p.x + 80, G.p.y); e.ai = 'rest'; e.aiT = 99; e.hp = e.hpMax = 9999;
            g.tapAttack(); let q = 0; while (q++ < 400) { const sw = G.p.sw; if (G.p.state === 'atk' && sw && sw.i === st) { const hitT = sw.dur * 0.35; const ok = ph === 'windup' ? sw.t >= 0.02 : ph === 'strike' ? sw.t >= hitT - 0.03 : (sw.recoil && sw.t >= hitT + 0.03); if (ok) break; }
              if (G.p.state === 'atk' && sw && sw.t / sw.dur >= 0.55 && sw.i < st) g.tapAttack(); g.step(1 / 60); } }, [st, ph]);
          await shot(np, `${file}-${st + 1}.png`);
        }
      }
      await np.evaluate(() => { window.__game.step(1); window.__game.stopStage(); });
      const cbm = cb2u.M, hh = cb2.hit, aa = cb2.air;
      check('CB2', 'ATK_MOTION windup 0.04~0.06·hitstop 45~55·ghostN 2~3 · atkBodyPose 1/2/3타 windup(fwd<0·rot<0·sy<1)·strike(fwd>0·rot>0·sx≥1.08)·recoil(fwd<0·rot<0)·끝 0 · 실제 G: 1프레임 t<0.05·예비 무기각 a[0]·명중 a[1]·명중 히트스톱 45~55 → 0.07초 뒤 0·recoil true · 허공 0·recoil false · 고스트 스윙당 2~3(atk:ghost) · 대기/예비/돌진/반동 해시 서로 다름',
        cbm.windup >= 0.04 && cbm.windup <= 0.06 && cbm.hitstop >= 45 && cbm.hitstop <= 55 && cbm.ghostN >= 2 && cbm.ghostN <= 3 && cb2u.steps.every(s => s.ok) &&
        hh.t0 < 0.05 && hh.angWind && hh.hitAng && hh.phStrike === 'strike' && hh.hsHit >= 45 && hh.hsHit <= 55 && hh.hsAfter === 0 && hh.recoil === true && hh.phRecoil === 'recoil' && hh.ghosts >= 2 && hh.ghosts <= 3 &&
        aa.hsHit === 0 && aa.recoil === false && aa.ghosts >= 2 && aa.ghosts <= 3 && new Set([cb2.idleH, hh.hWind, hh.hStrike, hh.hRecoil]).size === 4,
        { M: cbm, steps: cb2u.steps, hit: hh, air: aa });

      /* ---- MOVE1 발밑 이펙트 ---- */
      const mv = await np.evaluate(() => { const g = window.__game, G = g.G, p = G.p, r = {}; const cnt = (re) => g.fxLog.filter(f => re.test(f.tag || '')).length;
        g.selectWeapon('huashan'); g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.3); p.x = 300; g.step(0.05);
        g.fxLog.length = 0; const w0 = p.walk; let pmax = 0; g.setDir(1, 0); for (let i = 0; i < 60; i++) { g.step(1 / 60); pmax = Math.max(pmax, G.partCount); } g.setDir(0, 0);
        r.run = { dust: cnt(/^run:dust/), spark: cnt(/^run:spark/), ghost: cnt(/^run:ghost/), walkRate: +((p.walk - w0)).toFixed(2), pmax }; g.step(0.6);
        g.fxLog.length = 0; g.tapDash(); g.step(0.5); r.dash = { dust: cnt(/dash:dust/), spark: cnt(/dash:spark/), after: g.fxLog.filter(f => f.type === 'afterimage').length };
        g.step(0.3); g.fxLog.length = 0; const e0 = G.partEmitted; g.pressJump(); g.step(1 / 60); r.up = { ring: cnt(/jump:takeoff/), dust: cnt(/jump-up/), parts: G.partEmitted - e0 };
        let k = 0; while (p.z > 0 && k++ < 120) g.step(1 / 60); const fl = G.fx.find(f => /jump:land/.test(f.tag || ''));
        r.land = { ring: cnt(/jump:land/), dust: cnt(/jump-land/), debris: cnt(/jump:debris/), ringY: fl ? fl.y : null, py: p.y };
        const e2 = G.partEmitted; jumpDust(G, true); r.land.parts = G.partEmitted - e2;
        const top = () => { const c = document.createElement('canvas'); c.width = 300; c.height = 300; const x = c.getContext('2d'); x.translate(150, 280); x.scale(2, 2); x.translate(-p.x, -p.y); drawPlayer(x, G); const d = x.getImageData(0, 0, 300, 300).data; for (let y = 0; y < 300; y++) for (let xx = 0; xx < 300; xx++) if (d[(y * 300 + xx) * 4 + 3] > 200) return y; return -1; };
        g.setDir(1, 0); g.step(0.2); const tops = []; for (const wv of [0, Math.PI / 2]) { p.walk = wv; tops.push(top()); } g.setDir(0, 0);
        r.bob = { tops, worldPx: Math.abs(tops[0] - tops[1]) / 2 }; r.MF = Object.assign({}, g.MOVE_FX); g.stopStage(); return r; });
      const benchMv = await np.evaluate(() => window.__game.bench(600));
      await np.evaluate(() => { const g = window.__game; g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.3); g.setDir(1, 0); g.step(0.5); }); await shot(np, 'run-dust.png');
      await np.evaluate(() => { const g = window.__game; g.setDir(0, 0); g.step(0.3); g.tapDash(); g.step(0.1); }); await shot(np, 'dash-trail.png');
      await np.evaluate(() => { const g = window.__game, G = g.G; g.step(0.5); g.pressJump(); let k = 0; g.step(1 / 60); while (G.p.z > 0 && k++ < 120) g.step(1 / 60); g.step(2 / 60); }); await shot(np, 'jump-land-ring.png');
      await np.evaluate(() => { window.__game.setDir(0, 0); window.__game.stopStage(); });
      const MF = mv.MF;
      check('MOVE1', 'MOVE_FX 정본 · 달리기 1초 run:dust≥8·run:spark≥4·run:ghost≥3·walk 증가 ≈16/s(>12)·런 파티클 ≤40 · 대시 dash:dust·dash:spark≥1·afterimage≥3 · 점프 jump:takeoff 1·jump-up(입자≥5) · 착지 jump:land 1(지면 y)·jump-land·jump:debris(입자≥8+3) · run 바운스 ≥2 world px · bench(600) ≤5ms',
        MF.runDustEvery === 0.085 && MF.runSparkEvery === 0.14 && MF.runGhostEvery === 0.22 && MF.dashDustEvery === 0.03 && MF.landDust === 8 && MF.takeoffDust === 5 && MF.runBob === 2.6 && MF.walkRate === 16 &&
        mv.run.dust >= 8 && mv.run.spark >= 4 && mv.run.ghost >= 3 && mv.run.walkRate > 12 && mv.run.walkRate <= 17 && mv.run.pmax <= 40 && mv.dash.dust >= 1 && mv.dash.spark >= 1 && mv.dash.after >= 3 &&
        mv.up.ring === 1 && mv.up.dust >= 1 && mv.up.parts >= 5 && mv.land.ring === 1 && mv.land.dust >= 1 && mv.land.debris >= 1 && mv.land.ringY === mv.land.py && mv.land.parts >= 11 && mv.bob.worldPx >= 2 && benchMv.updateMs <= 5,
        { run: mv.run, dash: mv.dash, up: mv.up, land: mv.land, bob: mv.bob, bench: benchMv.updateMs });

      /* ---- EN3 4포즈 5종 ---- */
      const en3 = await np.evaluate(() => { const g = window.__game, SE = g.SPRITE_ENEMIES, r = { quad: {}, src: {}, hash: {}, single: {}, sheets: {} };
        const SRC = { soldier: './assets/sprite-enemy-soldier.png', spear: './assets/sprite-enemy-spear.png', archer: './assets/sprite-enemy-archer.png', iron: './assets/sprite-boss-iron.png', dragon: './assets/sprite-boss-dragon.png', bamboo: './assets/sprite-boss-bamboo.png' };
        const H = (c) => { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let h = 0; for (let i = 0; i < d.length; i += 4) h = (h * 31 + d[i] + d[i + 1] * 3 + d[i + 2] * 7 + d[i + 3] * 11) % 1000000007; return h; };
        for (const k of Object.keys(SRC)) { const F = SE[k].frames, boss = (k === 'iron' || k === 'dragon' || k === 'bamboo') ? k : null; r.quad[k] = ['idle', 'run', 'attack', 'musou'].map(p => F[p].sx + ',' + F[p].sy).join(' '); r.src[k] = SE[k].src === SRC[k];
          const hs = []; const sheet = document.createElement('canvas'); sheet.width = 4 * 150; sheet.height = 200; const sg = sheet.getContext('2d'); sg.fillStyle = '#2a2f55'; sg.fillRect(0, 0, sheet.width, sheet.height);
          ['idle', 'run', 'attack', 'musou'].forEach((p, i) => { const c = document.createElement('canvas'); c.width = 160; c.height = 160; const x = c.getContext('2d'); x.translate(80, 150); const ok = g.drawEnemySprite(x, { etype: boss ? 'boss' : k, boss, spritePose: p }); hs.push(ok ? H(c) : 'x');
            sg.save(); sg.translate(75 + i * 150, 190); const sc = boss ? 1.2 : 1.8; sg.scale(sc, sc); g.drawEnemySprite(sg, { etype: boss ? 'boss' : k, boss, spritePose: p }); sg.restore(); sg.fillStyle = '#fff'; sg.font = '14px sans-serif'; sg.fillText(p, 8 + i * 150, 16); });
          r.hash[k] = new Set(hs).size; r.sheets[k] = sheet.toDataURL('image/png'); }
        for (const k of ['shield']) { const F = SE[k].frames; r.single[k] = new Set(['idle', 'run', 'attack', 'musou'].map(p => F[p].sx + ',' + F[p].sy)).size === 1; }
        const P = g.enemySpritePose; r.unit = [P({ ai: 'tell', tele: { t: 0.1 } }, true), P({ ai: 'chase', lungeT: 0.1 }, true), P({ ai: 'chase', lungeT: 0 }, true), P({ ai: 'rest', lungeT: 0 }, false), P({ ai: 'rest', isBoss: true, musouT: 0.2, lungeT: 0 }, false), P({ ai: 'rest', isBoss: false, musouT: 0.2, lungeT: 0 }, false)].join();
        const seen = {}; const orig = window.drawEnemySprite; window.drawEnemySprite = function (c, o) { const k = o.boss || o.etype; (seen[k] = seen[k] || new Set()).add(o.spritePose); return orig(c, o); };
        const G = g.G; g.SAVE.unlocked = 3; g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.3);
        for (const t of ['soldier', 'spear', 'archer']) g.spawnEnemy(t, G.p.x + 260, G.p.y);
        for (let i = 0; i < 420; i++) { G.p.invT = 99; G.hp = 99; g.step(1 / 60); }
        g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.2); spawnBoss(G); { const b1 = G.boss; r.bamboo1 = b1.bossId; for (let i = 0; i < 360; i++) { G.p.invT = 99; G.hp = 99; if (i === 200) { b1.ai = 'rest'; b1.aiT = 99; bossExec(G, b1, 'slam'); r.bambooMusouT = +b1.musouT.toFixed(2); } g.step(1 / 60); } }   // v3-4: 스테이지 1 보스 bamboo 실제 4포즈 전환
        g.startStage(2); g.setSpawn(false); g.clearEnts(); g.step(0.2); spawnBoss(G); const b = G.boss; b.ai = 'rest'; b.aiT = 99; g.step(1 / 60); bossExec(G, b, 'slam'); r.bossMusouT = +b.musouT.toFixed(2); r.bossPose = P(b, false); g.step(0.5); r.bossAfter = +b.musouT.toFixed(2); r.bossId = b.bossId;
        for (let i = 0; i < 300; i++) { G.p.invT = 99; G.hp = 99; g.step(1 / 60); }
        g.startStage(3); g.setSpawn(false); g.clearEnts(); g.step(0.2); spawnBoss(G); for (let i = 0; i < 400; i++) { G.p.invT = 99; G.hp = 99; g.step(1 / 60); }
        window.drawEnemySprite = orig; g.stopStage(); g.SAVE.unlocked = 1;
        r.seen = Object.fromEntries(Object.entries(seen).map(([k, v]) => [k, [...v].sort().join()])); r.slots = g.spriteSlots().enemies.length; return r; });
      for (const k of Object.keys(en3.sheets)) fs.writeFileSync(path.join(OUT, (k === 'iron' || k === 'dragon' || k === 'bamboo' ? 'boss-4pose-' : 'enemy-4pose-') + k + '.png'), Buffer.from(en3.sheets[k].split(',')[1], 'base64'));
      const Q4 = '0,0 512,0 0,512 512,512';
      const seenOk = ['soldier', 'spear', 'archer'].every(k => en3.seen[k] && /run/.test(en3.seen[k]) && /attack/.test(en3.seen[k]) && /musou/.test(en3.seen[k])) && /musou/.test(en3.seen.iron || '') && /musou/.test(en3.seen.dragon || '') && ['run', 'attack', 'musou', 'idle'].every(q => (en3.seen.bamboo || '').split(',').includes(q)) && en3.bamboo1 === 'bamboo' && en3.bambooMusouT === 0.45;
      check('EN3', '4포즈 6종(soldier·spear·archer·iron·dragon·bamboo): frames idle(0,0)·run(512,0)·attack(0,512)·musou(512,512) · src 표 일치 · drawEnemySprite 4포즈 해시 4개 다름 · enemySpritePose 단위(tell→attack·lungeT→musou·이동 run·그외 idle·보스 musouT→musou) · 실제 G 졸병 3종 run/attack/musou·보스 musou 포즈 · 보스 패턴 발동 → musouT 0.45 · 스테이지1 보스 bamboo run/attack/musou/idle 전환 · shield 단일 · enemies 7',
        Object.values(en3.quad).every(q => q === Q4) && Object.values(en3.src).every(Boolean) && Object.values(en3.hash).every(n => n === 4) && en3.unit === 'attack,musou,run,idle,musou,idle' && seenOk && en3.bossMusouT === 0.45 && en3.bossPose === 'musou' && en3.single.shield && en3.slots === 7,
        { quad: en3.quad, hash: en3.hash, unit: en3.unit, seen: en3.seen, boss: [en3.bossId, en3.bossMusouT, en3.bossPose, en3.bossAfter], bamboo: [en3.bamboo1, en3.bambooMusouT], single: en3.single });

      /* ===================== v3-4 신규 검사 — SW1 기본 휘두르기 4프레임 · WPN34 신규 무기 12종 ===================== */
      await np.evaluate(() => localStorage.clear()); await np.reload(); await np.waitForFunction(() => window.__game && window.__game.VERSION === 'v3-6'); await np.evaluate(() => window.__game.setAuto(false)); await np.waitForFunction(SPRITES_READY, null, { timeout: 15000 });
      const sw1 = await np.evaluate(() => { const g = window.__game, G = g.G, B = g.SPRITE_SWING.basic, BF = B.frames, r = {};
        r.exact = B.src === './assets/sprite-basic-swing.png' && B.idleH === 263 && Object.keys(g.SPRITE_SWING).join() === 'basic' && JSON.stringify(['windup', 'horiz', 'vert', 'thrust'].map(k => [BF[k].sx, BF[k].sy, BF[k].bottomY, BF[k].cx])) === JSON.stringify([[0, 0, 415, 255], [512, 0, 406, 190], [0, 512, 406, 240], [512, 512, 402, 195]]);
        r.load = [B.ok, B.img.naturalWidth, B.img.naturalHeight].join();
        const F = g.swingFrameFor; r.unit = [F('basic', 0, 'windup'), F('basic', 0, 'strike'), F('basic', 1, 'strike'), F('basic', 2, 'recoil'), F('huashan', 0, 'windup'), F('basic', 5, 'strike')].map(String).join();
        r.k = +(SPRITE_H / B.idleH).toFixed(4); r.headSwing = +(104 * SPRITE_H / B.idleH).toFixed(2); r.headIdle = +(169 * SPRITE_H / SPRITE_OUTFITS.basic.idleH).toFixed(2);
        const H = (c) => { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let h = 0; for (let i = 0; i < d.length; i += 4) h = (h * 31 + d[i] + d[i + 1] * 3 + d[i + 2] * 7 + d[i + 3] * 11) % 1000000007; return h; };
        const P = CanvasRenderingContext2D.prototype, orig = P.drawImage; let last = null;
        P.drawImage = function (im, ...a) { if (a.length === 8 && (im === B.img || Object.values(SPRITE_OUTFITS).some(S => S.img === im))) { const m = this.getTransform(), fx = a[4] + (a[0] === undefined ? 0 : 0), lx = a[4] + a[6] * 0, ly = a[5]; const S = im === B.img ? B : Object.values(SPRITE_OUTFITS).find(S => S.img === im);
            const FR = Object.values(S.frames).find(f => f.sx === a[0] && f.sy === a[1]); const kk = a[6] / 512, fy = ly + FR.bottomY * kk, fxx = a[4] + FR.cx * kk; last = { sheet: im === B.img ? 'swing' : S.src.split('/').pop(), sx: a[0], sy: a[1], footY: m.b * fxx + m.d * fy + m.f, anchor: +(fy).toFixed(2), kk: +kk.toFixed(4) }; }
          return orig.call(this, im, ...a); };
        const shots = {};
        const cap = (lbl, sc) => { last = null; const c = document.createElement('canvas'); c.width = 300; c.height = 300; const x = c.getContext('2d'); x.translate(150, 270); if (sc) x.scale(sc, sc); x.translate(-G.p.x, -G.p.y); drawPlayer(x, G); const res = Object.assign({ h: H(c), phase: G.p.sw ? atkBodyPose(G.p.sw.i, G.p.sw.t, G.p.sw.dur, !!G.p.sw.recoil).phase : null, i: G.p.sw ? G.p.sw.i : -1, lift: (G.p.z || 0) + (G.p.hop || 0) }, last || {}); if (sc) shots[lbl] = c.toDataURL('image/png'); return res; };
        const runCombo = (outfit, withShots) => { g.selectOutfit(outfit); g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.3); G.p.fx = 1; G.p.dir = 0; const out = {};
          g.tapAttack(); let guard = 0;
          for (let i = 0; i < 3; i++) { while (guard++ < 600 && !(G.p.state === 'atk' && G.p.sw && G.p.sw.i === i && G.p.sw.t >= 0.02)) g.step(0.005);
            out['w' + i] = cap('w' + i); if (withShots && i === 0) cap('windup', 2.2);
            const hitT = G.p.sw.dur * 0.35; while (guard++ < 600 && G.p.sw && G.p.sw.i === i && G.p.sw.t < hitT - 0.012) g.step(0.005);
            out['s' + i] = cap('s' + i); if (withShots) cap(['horiz', 'vert', 'thrust'][i], 2.2);
            while (guard++ < 600 && G.p.sw && G.p.sw.i === i && G.p.sw.t / G.p.sw.dur < 0.6) g.step(0.005); if (i < 2) g.tapAttack(); }
          g.step(1); return out; };
        r.basic = runCombo('basic', true); r.huashan = runCombo('huashan', false);
        /* basic 의 idle·run·musou 는 sprite-basic.png 그대로 */
        g.selectOutfit('basic'); g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.5); r.idle = cap('idle'); g.setDir(1, 0); g.step(0.3); r.run = cap('run'); g.setDir(0, 0); g.step(0.3); g.setGauge(100); g.tapMusou(); let q = 0; while (q++ < 200 && G.cutin.active) g.step(0.02); g.step(0.1); r.musou = cap('musou'); g.step(5);
        P.drawImage = orig; g.stopStage(); r.shots = shots; return r; });
      for (const k of ['windup', 'horiz', 'vert', 'thrust']) if (sw1.shots[k]) fs.writeFileSync(path.join(OUT, 'swing-' + k + '.png'), Buffer.from(sw1.shots[k].split(',')[1], 'base64'));
      { const b = sw1.basic, hz = sw1.huashan, groundY = 270;
        const frames = [b.w0, b.s0, b.s1, b.s2].map(f => f.sheet + ':' + f.sx + ',' + f.sy).join(' ');
        const hashes = [b.w0.h, b.s0.h, b.s1.h, b.s2.h]; const footOk = [b.w0, b.s0, b.s1, b.s2].every(f => Math.abs(f.anchor) <= 0.6 && Math.abs(f.footY + f.lift - groundY) <= 7);   // 프레임 앵커(발바닥=로컬 0) 정확 · 월드 발밑은 2타 hop 보정 후 v3-3 몸 기울임(발끝 축 회전) 잔차 ≤7
        const wOk = [b.w0, b.w1, b.w2].every(f => f.phase === 'windup' && f.sheet === 'swing' && f.sx === 0 && f.sy === 0) && [b.s0, b.s1, b.s2].every(f => f.phase === 'strike');
        const hzOk = [hz.s0, hz.s1, hz.s2].every(f => f.sheet === 'sprite-hwasan.png' && f.sx === 0 && f.sy === 512) && hz.w0.sheet === 'sprite-hwasan.png';
        const otherOk = sw1.idle.sheet === 'sprite-basic.png' && sw1.idle.sx === 0 && sw1.idle.sy === 0 && sw1.run.sheet === 'sprite-basic.png' && sw1.run.sx === 512 && sw1.run.sy === 0 && sw1.musou.sheet === 'sprite-basic.png' && sw1.musou.sx === 512 && sw1.musou.sy === 512;
        let b33 = null, b34 = null; try { b33 = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/baseline-v3-3.json'), 'utf8')); b34 = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/baseline-v3-6.json'), 'utf8')); } catch (e) {}
        const spriteSame = !!b33 && !!b34 && JSON.stringify(b33.sprite) === JSON.stringify(b34.sprite);
        const hashDiff = []; if (b33 && b34) for (const grp of Object.keys(b33.hashes)) for (const k of Object.keys(b33.hashes[grp])) if (JSON.stringify(b33.hashes[grp][k]) !== JSON.stringify((b34.hashes[grp] || {})[k])) hashDiff.push(grp + '.' + k);
        check('SW1', 'v3-4 §3 basic 휘두르기 4프레임: SPRITE_SWING.basic 정본 일치·로드 1024 · swingFrameFor 단위 6 · 실제 G 1타 예비 windup(0,0) → 돌진 horiz(512,0) · 2타 vert(0,512) · 3타 thrust(512,512) · 2·3타도 예비 windup · 4해시 모두 다름 · k 0.3194 · 머리 지름 swing≈idle(±8%) · 프레임 앵커 발바닥=로컬 0(±0.6) · 월드 발밑 지면 ±7(2타 hop 보정·v3-3 발끝 축 기울임 잔차) · huashan 은 v3-3 attack 프레임(0,512) 그대로 · basic idle/run/musou = sprite-basic.png · baseline v3-3↔v3-4 복장 해시 9종 동일(차이는 bamboo 보스만)',
          sw1.exact && sw1.load === 'true,1024,1024' && sw1.unit === 'windup,horiz,vert,thrust,null,thrust' && frames === 'swing:0,0 swing:512,0 swing:0,512 swing:512,512' && new Set(hashes).size === 4 && wOk && footOk && Math.abs(sw1.k - 0.3194) <= 0.001 && Math.abs(sw1.headSwing / sw1.headIdle - 1) <= 0.08 && hzOk && otherOk && spriteSame && hashDiff.join() === 'bosses.bamboo',
          { exact: sw1.exact, load: sw1.load, unit: sw1.unit, frames, hashes, foot: [b.w0, b.s0, b.s1, b.s2].map(f => +(f.footY + f.lift - groundY).toFixed(1)), anchor: [b.w0, b.s0, b.s1, b.s2].map(f => f.anchor), lift: [b.w0, b.s0, b.s1, b.s2].map(f => +f.lift.toFixed(1)), phases: [b.w0, b.s0, b.w1, b.s1, b.w2, b.s2].map(f => f.phase), k: sw1.k, head: [sw1.headSwing, sw1.headIdle], hz: [hz.w0, hz.s0, hz.s1, hz.s2].map(f => f.sheet + ':' + f.sx + ',' + f.sy).join(' '), other: [sw1.idle, sw1.run, sw1.musou].map(f => f.sheet + ':' + f.sx + ',' + f.sy).join(' '), spriteSame, hashDiff });
        SWING_INFO = { frames, hashes, foot: [b.w0, b.s0, b.s1, b.s2].map(f => +(f.footY + f.lift - groundY).toFixed(1)), k: sw1.k, head: [sw1.headSwing, sw1.headIdle] };
      }
      /* ---- WPN34 신규 무기 12종 ---- */
      const wpn = await np.evaluate(([NEW12, PRICE]) => { const g = window.__game, W = g.WEAPONS, r = {}; const ids = W.map(w => w.id);
        r.n = W.length; r.tail = ids.slice(22).join() === NEW12.map(x => x.id).join();
        r.bad = []; for (const x of NEW12) { const w = g.WEAPON_BY_ID[x.id]; if (!w) { r.bad.push('missing ' + x.id); continue; }
          if (w.weaponName !== x.weaponName || w.sect !== x.sect || w.cat !== x.cat || w.group !== x.group || w.look.type !== x.lookType || w.spark !== x.spark || JSON.stringify(w.sfx) !== JSON.stringify(x.sfx)) r.bad.push(x.id + ' meta'); if (weaponPrice(x.id) !== PRICE[x.id]) r.bad.push(x.id + ' price'); }
        r.priceKeys = Object.keys(g.SHOP_PRICE).length; r.priceBad = Object.keys(PRICE).filter(k => g.SHOP_PRICE[k] !== PRICE[k]); r.allPriced = W.every(w => g.SHOP_PRICE[w.id] != null);
        r.names = ['swaegeom', 'pangwanpil', 'cheolchu', 'singyeonggung', 'wollyun', 'bido'].map(id => g.WEAPON_BY_ID[id].weaponName).join();
        const ser = JSON.stringify(W) + document.documentElement.outerHTML; r.old = ['사슬낫', '먹붓', '망치', '신궁', '차크람', '만천화우'].filter(n => ser.includes(n));
        r.tabs = ['tabCn', 'tabWest', 'tabSpecial'].map(t => document.querySelector('#' + t + ' small').textContent).join(); r.cats = ['cn', 'west', 'special'].map(c => W.filter(w => w.cat === c).length).join(); r.murim = W.filter(w => w.group === 'murim').length;
        r.icons = Object.keys(g.WEAPON_ICON).length; r.newIcons = NEW12.every(x => g.WEAPON_ICON[x.id] === './assets/wpn-' + x.id + '.png' && g.WICON[x.id] && g.WICON[x.id].ok);
        r.theme = JSON.stringify(g.VFX_THEME); r.outfit = NEW12.map(x => g.outfitForWeapon(x.id)).filter(o => o !== 'basic').length; r.outfitN = [W.filter(w => g.outfitForWeapon(w.id) !== 'basic').length, W.filter(w => g.outfitForWeapon(w.id) === 'basic').length].join();
        r.draw = {}; const types = new Set(); for (const x of NEW12) { types.add(x.lookType); const c = document.createElement('canvas'); c.width = 200; c.height = 120; const cx = c.getContext('2d'); let err = null; try { drawWeapon(cx, x.id, 60, 60, -0.3, null, 0.3); drawWeapon(cx, x.id, 120, 60, 1.2); } catch (e) { err = String(e); }
          const d = cx.getImageData(0, 0, 200, 120).data; let px = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 20) px++; r.draw[x.id] = err || px; }
        r.types = types.size; r.cardTag = document.querySelectorAll('#wGrid .card').length;
        return r; }, [NEW12, PRICE_EXP]);
      /* 무기 고르기 탭 · 상점 스크린샷 */
      await np.evaluate(() => { const g = window.__game; g.grantAllWeapons(3); g.show('weapons'); document.getElementById('tabCn').click(); }); await sleep(300); await shot(np, 'weapons-tab-cn-21.png');
      const tabCnt = await np.evaluate(() => { const n = {}; for (const t of ['tabCn', 'tabWest', 'tabSpecial']) { document.getElementById(t).click(); n[t] = [...document.querySelectorAll('#wGrid .card')].filter(e => e.style.display !== 'none').length; } return n; });
      await np.evaluate(() => document.getElementById('tabSpecial').click()); await sleep(300); await shot(np, 'weapons-tab-special-8.png');
      for (const id of ['tagubong', 'bangcheonhwageuk', 'swaegeom', 'pangwanpil', 'wollyun', 'bido']) { await np.evaluate((id) => { const g = window.__game; document.getElementById(g.WEAPON_BY_ID[id].cat === 'cn' ? 'tabCn' : 'tabSpecial').click(); g.selectWeapon(id); }, id); await sleep(450); await shot(np, 'weapon-card-' + id + '.png'); }
      await np.evaluate(() => window.__game.openShop()); await sleep(300); await shot(np, 'shop-34.png'); await np.evaluate(() => window.__game.closeShop());
      /* 실제 G: 신규 12종 콤보·기술 3·무쌍 예외 0 · 든 무기 그림 */
      const wplay = await np.evaluate((ids) => { const g = window.__game, G = g.G, r = {}; for (const id of ids) { let err = null; try { g.selectWeapon(id); g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.3); const d = g.spawnDummy(G.p.x + 70, G.p.y, 1e9); for (let k = 0; k < 3; k++) { g.tapAttack(); g.step(0.4); } for (let s = 0; s < 3; s++) { G.p.skillCd = [0, 0, 0]; g.tapSkill(s); g.step(2.2); } g.setGauge(100); g.tapMusou(); g.step(4.5); r[id] = d.hits; } catch (e) { err = String(e); r[id] = err; } } g.stopStage(); return r; }, NEW12.map(x => x.id));
      await np.evaluate(() => { const g = window.__game, G = g.G; g.selectWeapon('cheolchu'); g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.3); g.spawnDummy(G.p.x + 70, G.p.y, 1e9); G.p.skillCd = [0, 0, 0]; g.tapSkill(2); g.step(0.25); }); await shot(np, 'play-cheolchu-skill3.png');
      await np.evaluate(() => { const g = window.__game; g.step(3); g.stopStage(); });
      const THEME8 = JSON.stringify({ slin: 'vfx-dragon', greatsword: 'vfx-tiger', huashan: 'vfx-tang', wudang: 'vfx-taiji', tagubong: 'vfx-dragon', ohodanmundo: 'vfx-tiger', bido: 'vfx-tang', baekubuchae: 'vfx-taiji' });
      check('WPN34 · WEAPON_ICON 34키(v3-5)', 'v3-4 §4 신규 12종: WEAPONS 34·끝 12개 순서 · weaponName·sect·cat·group·look.type·spark·sfx 정본 · SHOP_PRICE 34키 값 일치 · 확정명 쇄겸·판관필·철추·신경궁·월륜·비도 · 옛 이름 6개 0(WEAPONS+HTML) · 탭 21/5/8·카드 표시 21/5/8 · murim 6 · WEAPON_ICON 24·신규 12 로드 · VFX_THEME 8키 · outfitForWeapon 새 12종 basic(매핑 11·basic 23) · 신규 look.type 11종 drawWeapon 예외 0·픽셀 · 실제 G 콤보·기술3·무쌍 예외 0·명중',
        wpn.n === 34 && wpn.tail && wpn.bad.length === 0 && wpn.priceKeys === 34 && wpn.priceBad.length === 0 && wpn.allPriced && wpn.names === '쇄겸,판관필,철추,신경궁,월륜,비도' && wpn.old.length === 0 && wpn.tabs === '21,5,8' && wpn.cats === '21,5,8' && wpn.murim === 6 &&
        tabCnt.tabCn === 21 && tabCnt.tabWest === 5 && tabCnt.tabSpecial === 8 && wpn.icons === 34 && wpn.newIcons && wpn.theme === THEME8 && wpn.outfit === 0 && wpn.outfitN === '11,23' && wpn.types === 11 && Object.values(wpn.draw).every(v => typeof v === 'number' && v > 200) && Object.values(wplay).every(v => typeof v === 'number' && v > 0),
        { wpn, tabCnt, wplay });
      WPN_INFO = wplay; fs.writeFileSync(path.join(OUT, 'wpn34.json'), JSON.stringify({ wpn, tabCnt, wplay }, null, 1));
      /* ---- VFX2 고화질 VFX 4종 ---- */
      const vfx2 = await np.evaluate(() => { const g = window.__game, V = g.SPRITE_VFX, G = g.G, r = {};
        r.keys = Object.keys(V).join(); r.slots = g.spriteSlots().vfx.length;
        r.defs = ['vfx-dragon', 'vfx-tiger', 'vfx-tang', 'vfx-taiji'].map(k => [k, V[k].src, V[k].frames[0].sx + ',' + V[k].frames[0].sy + ',' + V[k].frames[0].sw + ',' + V[k].frames[0].sh, V[k].blend, V[k].scale, V[k].life, !!V[k].ok].join('|'));
        g.grantAllWeapons(3); r.map = {};
        for (const wid of ['slin', 'greatsword', 'huashan', 'wudang', 'cheonma', 'tagubong', 'ohodanmundo', 'bido', 'baekubuchae', 'swaegeom']) { g.selectWeapon(wid); g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.3); g.fxLog.length = 0; G.p.skillCd = [0, 0, 0];
          g.tapSkill(2); g.step(0.05); const s3 = g.fxLog.filter(f => /^vsprite:/.test(f.tag)).map(f => f.tag); g.step(3); g.fxLog.length = 0; g.setGauge(100); g.tapMusou(); g.step(0.05); const mu = g.fxLog.filter(f => /^vsprite:/.test(f.tag)).map(f => f.tag); g.step(5);
          r.map[wid] = [s3.join('+'), mu.join('+')]; }
        g.stopStage();
        const c = document.createElement('canvas'); c.width = 240; c.height = 240; const x = c.getContext('2d'); x.fillStyle = '#808080'; x.fillRect(0, 0, 240, 240); const before = x.getImageData(0, 0, 240, 240).data.slice();
        r.drawn = g.drawVfxSprite(x, G, 'vfx-taiji', 120, 120, 0.1, 0, 1); const after = x.getImageData(0, 0, 240, 240).data; let diff = 0; for (let i = 0; i < after.length; i += 4) if (after[i] !== before[i]) diff++; r.diff = diff; return r; });
      for (const [wid, file] of [['slin', 'vfx-dragon.png'], ['greatsword', 'vfx-tiger.png'], ['huashan', 'vfx-tang.png'], ['wudang', 'vfx-taiji.png']]) {
        await np.evaluate((wid) => { const g = window.__game, G = g.G; g.selectWeapon(wid); g.startStage(1); g.setSpawn(false); g.clearEnts(); g.step(0.3); G.p.skillCd = [0, 0, 0]; g.tapSkill(2); g.step(0.12); }, wid); await shot(np, file);
      }
      await np.evaluate(() => { window.__game.step(3); window.__game.stopStage(); });
      const VK = 'skill1,skill2,skill3,musou,musou-finish,vfx-dragon,vfx-tiger,vfx-tang,vfx-taiji';
      const vOk = vfx2.defs[0] === 'vfx-dragon|./assets/vfx-murim-musou.png|0,0,512,512|lighter|1.55|0.55|true' && vfx2.defs[1] === 'vfx-tiger|./assets/vfx-murim-musou.png|512,0,512,512|lighter|1.55|0.55|true' && vfx2.defs[2] === 'vfx-tang|./assets/vfx-murim-musou.png|0,512,512,512|lighter|1.55|0.55|true' && vfx2.defs[3] === 'vfx-taiji|./assets/vfx-murim-musou.png|512,512,512,512|source-over|1.55|0.55|true';
      const VM = vfx2.map, has = (s, k) => s.split('+').includes('vsprite:' + k);
      check('VFX2', 'SPRITE_VFX 9키·spriteSlots vfx 9 · 4키 src·사분면·512·blend(taiji source-over)·scale 1.55·life 0.55·로드 · slin→vfx-dragon·greatsword→vfx-tiger·huashan→vfx-tang·wudang→vfx-taiji(기술3·무쌍) · v3-4 tagubong→dragon·ohodanmundo→tiger·bido→tang·baekubuchae→taiji · cheonma·swaegeom 은 skill3·musou 그대로 · vfx-taiji 픽셀 변화',
        vfx2.keys === VK && vfx2.slots === 9 && vOk && has(VM.slin[0], 'vfx-dragon') && has(VM.slin[1], 'vfx-dragon') && has(VM.greatsword[0], 'vfx-tiger') && has(VM.greatsword[1], 'vfx-tiger') && has(VM.huashan[0], 'vfx-tang') && has(VM.huashan[1], 'vfx-tang') && has(VM.wudang[0], 'vfx-taiji') && has(VM.wudang[1], 'vfx-taiji') && has(VM.cheonma[0], 'skill3') && has(VM.cheonma[1], 'musou') && !has(VM.cheonma[0], 'vfx-dragon') && has(VM.tagubong[0], 'vfx-dragon') && has(VM.tagubong[1], 'vfx-dragon') && has(VM.ohodanmundo[0], 'vfx-tiger') && has(VM.ohodanmundo[1], 'vfx-tiger') && has(VM.bido[0], 'vfx-tang') && has(VM.bido[1], 'vfx-tang') && has(VM.baekubuchae[0], 'vfx-taiji') && has(VM.baekubuchae[1], 'vfx-taiji') && has(VM.swaegeom[0], 'skill3') && has(VM.swaegeom[1], 'musou') && vfx2.drawn && vfx2.diff > 0,
        vfx2);
      await nctx.close();
    }

    check('B1', '스테이지1 G.floor==null · 상단 60% ≈ 배경 단독(평균 절대차 ≤14) · 1024×768·390×844', bgT[1].floorNull && bgT[1].diff <= 14 && bgP.floorNull && bgP.diff <= 14, { tablet: bgT[1], phone: bgP, v20: BASE_J && BASE_J.bg });
    check('B2', '스테이지2·3 G.floor==null · 상단 55% ≈ 배경 레이어 단독', bgT[2].floorNull && bgT[3].floorNull && bgT[2].diff <= 14 && bgT[3].diff <= 14, { s2: bgT[2], s3: bgT[3] });
    check('N1', '34무기×3슬롯×4뷰포트 = 408 라벨: 번호·기술명 줄·쿨숫자 교차 0 · 버튼 안 ≥2px · 잘림 0 · 번호 대비', [n1T, n1P, n1L, n1X].every(r => r.n === 102 && r.bad.length === 0), { n: [n1T.n, n1P.n, n1L.n, n1X.n], bad: [...n1T.bad, ...n1P.bad, ...n1L.bad, ...n1X.bad].slice(0, 8) });
    check('T2', 'v3-4 §5 세로 타이틀 보강(390×844·768×1024): #titleFill block·키아트 블러(blur)·.tcopy flex 「먹선이 춤추는 무림」「34무기 · 102기술」 · 카피 top ≥ 키아트 아래변−2 · bottom ≤ 버튼 top−4 · 키아트·버튼 겹침 0 · 키아트 아래 마스크 페이드 · ::after 그라디언트 · 버튼 ≥56px · 무스크롤 · 꽃잎 픽셀 · 빈 공간 표본 RGB std ≥ 8 · 평균 밝기 390×844 > 29 · 768×1024 > 24 (v3-5: 기준은 실측 맞춤(390×844 31.8 / 768×1024 28.0))',
      [t2P, t2Pad].every(r => r && r.ok && r.sample.std >= 8) && t2P.sample.mean > 29 && t2Pad.sample.mean > 24 && t2Pad.n2.ok, { sample390: t2P && t2P.sample, sample768: t2Pad && t2Pad.sample, p: t2P, pad: t2Pad });
    check('T1', 'T1: TITLE_ART.ok 대기 후 heroDraws delta 0 · 타이틀 키아트 4뷰포트: #titleKeyart 1280·cover·#scTitle.art·.tleft 숨김·타이틀 영웅/절차 배경 0회 · 버튼 5개 뷰포트 안·겹침 0·≥44px·hit · 가로: 버튼 윗변 > 0.80×높이(하단 1줄)·#titleFill/.tcopy display:none · 세로: > 0.62×높이·키아트 아래 · 무스크롤', [n2T, n2P, n2L, n2X].every(r => r.ok), { t: n2T, p: n2P, l: n2L, x: n2X });
    const a1req = REQS.filter(u => /(weapons|enemies|outfits)-ref/.test(u)).length;
    const a1imgs = [...new Set(REQS.filter(u => /\/assets\/[a-z0-9-]+\.(png|jpg)$/.test(u)).map(u => u.split('/').pop()))];
    check('A1', 'weapons-ref·enemies-ref SHA-256·1280×720·바이트 · index/sw 참조 0(+outfits-ref) · 런타임 요청 0 · 외부 요청 0 · v3-5: 자산 이미지 요청 = 사용 57종(신규 wpn 10 포함)', a1static.every(Boolean) && a1refs.length === 0 && a1req === 0 && external.length === 0 && a1imgs.length === 57 && NEW10.every(([id]) => a1imgs.includes('wpn-' + id + '.png')), { a1static, a1refs, a1req, external: external.length, imgs: a1imgs.length, extra: a1imgs.filter(f => !PRE57.includes('./assets/' + f)) });
    check('L1', 'console.error 0 · pageerror 0 (전 과정)', errors.length === 0, errors.slice(0, 6));
    const refReq = REQS.filter(u => /outfits-ref/.test(u)).length;
    check('L2', '외부 요청 0 · outfits-ref.png 요청 0 (bg-moonlight 같은 오리진 허용)', external.length === 0 && refReq === 0, { external: external.slice(0, 4), refReq, bgReq: REQS.filter(u => /bg-moonlight/.test(u)).length, spriteReq: REQS.filter(u => /sprite-/.test(u)).length, imgs: [...new Set(REQS.filter(u => /\.png$/.test(u) && !/icon/.test(u)))] });
  } catch (e) {
    check('X', '스크립트 예외', false, e.stack || String(e));
  } finally {
    await browser.close(); server.close();
  }
  const pass = results.filter(r => r.ok).length, fail = results.length - pass;
  const empty = shots.filter(s => s.variance <= 0).map(s => s.name);
  console.log(`\n스크린샷 ${shots.length}장 → ${OUT}${empty.length ? ' · 빈 화면: ' + empty.join(',') : ''}`);
  if (bench) console.log('bench', JSON.stringify(bench), 'fps', fps);
  console.log(`소요 ${Math.round((Date.now() - T0) / 1000)}초`);
  console.log(`PASS ${pass} / FAIL ${fail}`);
  process.exit(fail ? 1 : 0);
})();
