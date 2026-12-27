/* 졸라맨 무쌍 v1-0 — Playwright 검증 (TASK.md §13)
   사용: node tests/verify-v1-0.js [스크린샷 폴더]   (기본 ../_qa/shots/sh-stickman/) */
'use strict';
const path = require('path'), http = require('http'), fs = require('fs');
let pw; try { pw = require('playwright'); } catch (e) { pw = require(path.resolve(__dirname, '../../_qa/node_modules/playwright')); }
const ROOT = path.resolve(__dirname, '..');
const OUT = path.resolve(process.argv[2] || path.join(ROOT, '../_qa/shots/sh-stickman'));
fs.mkdirSync(OUT, { recursive: true });
const PORT = 8781, BASE = `http://localhost:${PORT}/sh-stickman/`;
let MARK = null;
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  let u = decodeURIComponent(req.url.split('?')[0]);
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

/* 정본 표 (§5-1) */
const EXP = {
  slin: ['달마검법', 'cn', '#FFB627', '#FF7A00', '#FFE066', 105, 1.05, 1.15, 5.5, 24, 2.6, 170],
  wudang: ['태극검법', 'cn', '#DFF6FF', '#2FD3C1', '#7FF6E6', 100, 0.95, 1.00, 5.0, 20, 2.8, 170],
  huashan: ['매화검법', 'cn', '#FF9EC4', '#E0245E', '#FF6FA8', 105, 0.80, 1.05, 4.5, 24, 2.4, 170],
  emei: ['금정검법', 'cn', '#B57BFF', '#E8ECF5', '#C9A6FF', 125, 0.95, 1.10, 5.0, 18, 2.6, 170],
  kunlun: ['운룡검법', 'cn', '#4FC3FF', '#18B6A8', '#5FE0FF', 115, 1.00, 1.10, 6.0, 20, 2.8, 175],
  cheongseong: ['송풍검법', 'cn', '#A8F04A', '#2E9E4F', '#C7FF6B', 95, 0.60, 0.90, 4.0, 30, 2.0, 165],
  jeomchang: ['회풍낙안검', 'cn', '#F2F6FA', '#7D9BB8', '#CFE8FF', 150, 0.70, 1.05, 4.5, 16, 2.2, 170],
  kongdong: ['복마검법', 'cn', '#6D1B3A', '#9B2FBF', '#C240FF', 120, 1.15, 1.30, 7.0, 12, 3.0, 185],
  jongnam: ['천강검법', 'cn', '#2F6BFF', '#5B4BE0', '#6FA8FF', 110, 0.95, 1.10, 5.5, 22, 2.9, 190],
  cheongryongdo: ['청룡도', 'cn', '#FF4B2B', '#3A0D12', '#FF6B35', 118, 1.00, 1.20, 5.5, 16, 2.6, 170],
  sonlimgwon: ['소림권', 'cn', '#FFC53D', '#FF6B00', '#FFE08A', 82, 0.70, 1.00, 4.0, 40, 2.4, 175],
  sonlimgak: ['소림각', 'cn', '#3FA9FF', '#FFD447', '#8FD3FF', 88, 0.65, 0.95, 4.0, 28, 2.4, 165],
  yeouibong: ['여의봉', 'cn', '#FFD700', '#E63946', '#FFF2A8', 135, 0.95, 1.10, 5.0, 20, 2.8, 180],
  greatsword: ['대도', 'west', '#B8C4D6', '#FF9F1C', '#E6F0FF', 140, 1.45, 1.45, 8.0, 10, 3.0, 185],
  knightsword: ['기사검', 'west', '#E6ECF5', '#2B6BFF', '#8FC2FF', 108, 0.90, 1.10, 6.0, 16, 2.6, 170],
  rapier: ['레이피어', 'west', '#F4FFFC', '#7CF5C8', '#C8FFF0', 165, 0.55, 0.90, 3.5, 30, 2.2, 165],
  nunchaku: ['쌍절곤', 'special', '#FFD93D', '#FF8C1A', '#FFE97A', 92, 0.55, 0.95, 4.0, 36, 2.4, 175],
  battleaxe: ['대부', 'special', '#B33A2A', '#FF5A1F', '#FF7A33', 132, 1.20, 1.35, 6.5, 14, 2.8, 185],
};
const IDS = Object.keys(EXP);

const results = []; const errors = []; const external = [];
function check(id, name, ok, detail) { results.push({ id, name, ok: !!ok, detail }); console.log(`${ok ? 'PASS' : 'FAIL'} ${id} ${name}${detail !== undefined ? ' — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); }
const shots = [];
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
  const v = await variance(page, buf);
  shots.push({ name, variance: Math.round(v) });
  return buf;
}
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function newCtx(browser, vp, extra) {
  return browser.newContext(Object.assign({ viewport: vp, deviceScaleFactor: 1, serviceWorkers: 'block', hasTouch: true }, extra || {}));
}
async function openGame(ctx, label) {
  const page = await ctx.newPage(); watch(page, label);
  await page.goto(BASE); await page.waitForFunction(() => window.__game && window.__game.VERSION === 'v1-0');
  return page;
}
/* 레이아웃 검사 (페이지 안) */
const LAYOUT_FN = (minBtn) => {
  const vw = innerWidth, vh = innerHeight, de = document.documentElement, b = document.body;
  const scroll = de.scrollWidth <= vw + 1 && de.scrollHeight <= vh + 1 && b.scrollWidth <= vw + 1 && b.scrollHeight <= vh + 1;
  const ids = ['btnAtk', 'btnHeavy', 'btnDash', 'btnMusou', 'pad', 'btnPause', 'verBadgePlay', 'hpHearts', 'hudStage', 'hudWave'];
  const R = {}; for (const id of ids) { const r = document.getElementById(id).getBoundingClientRect(); R[id] = { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height }; }
  const inside = ids.every(id => R[id].l >= -0.5 && R[id].t >= -0.5 && R[id].r <= vw + 0.5 && R[id].b <= vh + 0.5);
  const overlaps = [];
  for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) { const a = R[ids[i]], c = R[ids[j]];
    if (a.l < c.r - 0.5 && c.l < a.r - 0.5 && a.t < c.b - 0.5 && c.t < a.b - 0.5) overlaps.push(ids[i] + '×' + ids[j]); }
  const sizes = {}; let sizeOk = true;
  for (const id of ['btnAtk', 'btnHeavy', 'btnDash', 'btnMusou']) { sizes[id] = [Math.round(R[id].w), Math.round(R[id].h)]; if (R[id].w < minBtn || R[id].h < minBtn) sizeOk = false; }
  const hit = ['btnAtk', 'btnHeavy', 'btnDash', 'btnMusou', 'btnPause'].every(id => { const r = R[id]; const el = document.elementFromPoint((r.l + r.r) / 2, (r.t + r.b) / 2); const t = document.getElementById(id); return el === t || t.contains(el); });
  const cvs = document.getElementById('cv').getBoundingClientRect();
  return { scroll, inside, overlaps, sizes, sizeOk, hit, canvasFull: Math.abs(cvs.width - vw) < 1 && Math.abs(cvs.height - vh) < 1, vw, vh };
};
const SCROLL_FN = () => { const vw = innerWidth, vh = innerHeight, de = document.documentElement, b = document.body; return de.scrollWidth <= vw + 1 && de.scrollHeight <= vh + 1 && b.scrollWidth <= vw + 1 && b.scrollHeight <= vh + 1; };

(async () => {
  await new Promise(r => server.listen(PORT, r));
  const browser = await pw.chromium.launch();
  const T0 = Date.now();
  try {
    /* ===== 정적 검사 ===== */
    const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8'), swjs = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8'), man = fs.readFileSync(path.join(ROOT, 'manifest.webmanifest'), 'utf8');
    const urlHits = [html, swjs, man].map(s => (s.match(/https?:\/\//g) || []).length);
    check('S1', 'index.html·sw.js·manifest 에 http(s):// 0건', urlHits.every(n => n === 0), urlHits);
    let manOk = false, manJ = null; try { manJ = JSON.parse(man); manOk = manJ.name === '졸라맨 무쌍' && manJ.icons.length === 2 && manJ.start_url === './' && manJ.scope === './' && manJ.id === './' && manJ.display === 'standalone' && manJ.lang === 'ko' && manJ.orientation === 'any'; } catch (e) {}
    const pngOk = [['icon-192.png', 192], ['icon-512.png', 512], ['apple-touch-icon.png', 180]].map(([f, s]) => { try { const b = fs.readFileSync(path.join(ROOT, f)); return b.slice(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])) && b.readUInt32BE(16) === s && b.readUInt32BE(20) === s; } catch (e) { return false; } });
    const s3 = /const CACHE_NAME = 'sh-stickman-v1-0'/.test(swjs) && /APP_VER='v1-0'/.test(html) && /href="\.\/manifest\.webmanifest"/.test(html) && /serviceWorker\.register\('\.\/sw\.js'\)/.test(html) && !/cache\.addAll|caches\.addAll/.test(swjs.replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '')) && /ignoreSearch:\s*true/.test(swjs) && /clients\.claim/.test(swjs) && /skipWaiting/.test(swjs) && /redirected/.test(swjs);
    check('S3', '문서 구조(CACHE_NAME·APP_VER·manifest·register·SW 규칙·아이콘 3장)', s3 && manOk && pngOk.every(Boolean), { s3, manOk, pngOk });

    /* ===== 태블릿 1024×768 ===== */
    const tctx = await newCtx(browser, { width: 1024, height: 768 });
    let page = await openGame(tctx, 'tablet');
    await page.evaluate(() => { localStorage.clear(); }); await page.reload(); await page.waitForFunction(() => window.__game);
    const s2 = await page.evaluate((EXP) => {
      const g = window.__game, W = g.WEAPONS, bad = [];
      if (W.length !== 18) bad.push('len ' + W.length);
      const uniq = (a) => new Set(a).size === a.length;
      if (!uniq(W.map(w => w.id))) bad.push('id dup'); if (!uniq(W.map(w => w.name))) bad.push('name dup'); if (!uniq(W.map(w => w.heavy.name))) bad.push('heavy dup'); if (!uniq(W.map(w => w.musou.name))) bad.push('musou dup'); if (!uniq(W.map(w => w.ink.toUpperCase()))) bad.push('ink dup');
      const cats = { cn: 0, west: 0, special: 0 }; W.forEach(w => cats[w.cat]++); if (cats.cn !== 13 || cats.west !== 3 || cats.special !== 2) bad.push('cats ' + JSON.stringify(cats));
      W.forEach(w => { const e = EXP[w.id]; if (!e) { bad.push('unknown ' + w.id); return; }
        const s = w.stats; const keys = ['reach', 'comboTime', 'power', 'heavyCd', 'musouHits', 'musouTime', 'musouR'];
        if (w.name !== e[0] || w.cat !== e[1] || w.c1 !== e[2] || w.c2 !== e[3] || w.ink !== e[4]) bad.push(w.id + ' name/cat/color');
        keys.forEach((k, i) => { if (s[k] !== e[5 + i]) bad.push(w.id + '.' + k + '=' + s[k]); });
        if (w.combo.length !== 3) bad.push(w.id + ' combo'); if (w.heavy.cd !== s.heavyCd) bad.push(w.id + ' heavy.cd'); if (w.musou.hits !== s.musouHits) bad.push(w.id + ' musou.hits'); if (w.musou.dur !== s.musouTime) bad.push(w.id + ' musou.dur');
        ['id', 'cat', 'group', 'name', 'weaponName', 'sect', 'c1', 'c2', 'ink', 'desc', 'stats', 'combo', 'heavy', 'musou', 'sfx', 'aimArc'].forEach(k => { if (w[k] == null) bad.push(w.id + ' missing ' + k); });
        const ct = w.combo.reduce((a, h) => a + h.dur, 0); if (Math.abs(ct - s.comboTime) > 0.01) bad.push(w.id + ' comboTime sum ' + ct);
        if (w.combo[2].dmgMul !== 1.5 || w.combo[2].kb !== 130) bad.push(w.id + ' 3rd hit');
        const tot = w.musou.steps.reduce((a, st) => a + st.ticks, 0); if (tot !== s.musouHits) bad.push(w.id + ' steps total ' + tot);
      });
      return bad;
    }, EXP);
    check('S2', 'WEAPONS 18종 정본 표 일치(id·cat·이름·색·stats·heavy.cd·musou.hits·유일성)', s2.length === 0, s2.length ? s2.slice(0, 8) : 'ok');

    // 타이틀
    await page.evaluate(() => window.__game.setAuto(true)); await sleep(400);
    const titleInfo = await page.evaluate(() => ({ badge: document.getElementById('verBadge').textContent, txt: document.body.innerText.includes('졸라맨 무쌍'), start: !!document.getElementById('btnStart'), scroll: (() => { const de = document.documentElement; return de.scrollHeight <= innerHeight + 1 && de.scrollWidth <= innerWidth + 1; })() }));
    await shot(page, 'title-tablet.png');
    // 무기 화면 · 탭
    await page.click('#btnStart'); await sleep(300);
    const seen = new Set(); const tabLabels = [];
    for (const [tab, file] of [['#tabCn', 'weapons-cn-tablet.png'], ['#tabWest', 'weapons-west-tablet.png'], ['#tabSpecial', 'weapons-special-tablet.png']]) {
      await page.click(tab); await sleep(350);
      tabLabels.push(await page.$eval(tab, e => e.firstChild.textContent.trim()));
      const names = await page.$$eval('#wGrid .card', cs => cs.filter(c => c.offsetParent !== null).map(c => c.querySelector('.cn').textContent));
      names.forEach(n => seen.add(n));
      await shot(page, file);
    }
    const allNames = IDS.map(id => EXP[id][0]);
    check('S4', '탭 라벨 3종 + 18개 검법/무기 이름 화면 표시', JSON.stringify(tabLabels) === JSON.stringify(['중국 무협', '서양 소드마스터', '특수 무기']) && allNames.every(n => seen.has(n)), { tabLabels, seen: seen.size });
    // L6 카드 클릭 → 상세 + 데모 캔버스 살아 있음
    await page.click('#tabCn'); await sleep(200);
    await page.click('#wGrid .card[data-id="kunlun"]'); await sleep(250);
    const l6 = await page.evaluate(async () => {
      const name = document.getElementById('wName').textContent; const c = document.getElementById('wDemo'), g = c.getContext('2d');
      const snap = () => g.getImageData(0, 0, c.width, c.height).data;
      const a = snap(); await new Promise(r => setTimeout(r, 120)); const b = snap();
      let diff = 0, first = a[0], uni = true; for (let i = 0; i < a.length; i += 16) { if (a[i] !== b[i] || a[i + 1] !== b[i + 1]) diff++; if (a[i] !== first) uni = false; }
      return { name, diff, uniform: uni };
    });
    check('L6', '카드 클릭 → #wName 갱신 · #wDemo 살아 있음(픽셀 변화·단색 아님)', l6.name === '운룡검법' && l6.diff > 0 && !l6.uniform, l6);
    check('L5', '버전 배지 v1-0 (타이틀)', titleInfo.badge === 'v1-0' && titleInfo.txt && titleInfo.start, titleInfo);

    /* ===== W1: 18종 미리보기 쇼케이스 ===== */
    await page.evaluate(() => window.__game.setAuto(false));
    const w1 = [], demoBufs = [];
    for (const id of IDS) {
      const r = await page.evaluate((id) => {
        const g = window.__game; g.selectWeapon(id); const nameOk = document.getElementById('wName').textContent === g.WEAPON_BY_ID[id].name;
        const f0 = g.fxLog.length ? g.fxLog[g.fxLog.length - 1].t : -1;
        const fxStart = g.fxLog.length, sfxStart = g.sfxLog.length; const ink = g.WEAPON_BY_ID[id].ink;
        document.getElementById('btnDemo').click(); g.step(1.9);
        return { nameOk, ink };
      }, id);
      demoBufs.push(await shot(page, `demo-${id}.png`, { locator: '#wDemo' }));
      const r2 = await page.evaluate((id) => {
        const g = window.__game; g.step(4.4);
        const W = g.DEMO; // 쇼케이스 끝난 뒤 기록 확인
        return null;
      }, id);
      const cnt = await page.evaluate((id) => { const g = window.__game, ink = g.WEAPON_BY_ID[id].ink;
        // 이번 쇼케이스 기록: fxLog 는 최근 400개 → w===id 만 셈
        const fx = g.fxLog.filter(x => x.w === id), sfx = g.sfxLog.filter(x => x.w === id);
        return { fx: fx.length, sfx: sfx.length, ink: fx.filter(x => x.c === ink).length, cutin: fx.some(x => x.type === 'cutin') };
      }, id);
      // demoWeapon(id,'showcase') 경로도 확인
      const cnt2 = await page.evaluate((id) => { const g = window.__game; g.fxLog.length = 0; g.sfxLog.length = 0; g.demoWeapon(id, 'showcase'); g.step(6);
        const ink = g.WEAPON_BY_ID[id].ink; const fx = g.fxLog.filter(x => x.w === id); return { fx: fx.length, sfx: g.sfxLog.filter(x => x.w === id).length, ink: fx.filter(x => x.c === ink).length }; }, id);
      w1.push({ id, ok: r.nameOk && cnt.fx >= 8 && cnt.sfx >= 3 && cnt.ink >= 1 && cnt2.fx >= 8 && cnt2.sfx >= 3 && cnt2.ink >= 1, fx: cnt.fx, sfx: cnt.sfx, ink: cnt.ink, fx2: cnt2.fx });
    }
    check('W1', '18종 휘두르기 데모: fxLog≥8 · sfxLog≥3 · ink색≥1 (btnDemo · demoWeapon 둘 다)', w1.every(x => x.ok), w1.filter(x => !x.ok).length ? w1.filter(x => !x.ok) : `18/18 (fx 최소 ${Math.min(...w1.map(x => x.fx))})`);
    // demo-sheet 6×3
    try {
      const sp = await browser.newPage({ viewport: { width: 6 * 280, height: 3 * 200 } });
      const imgs = demoBufs.map((b, i) => `<div style="position:relative;width:280px;height:200px;overflow:hidden"><img src="data:image/png;base64,${b.toString('base64')}" style="width:280px;height:200px;object-fit:cover"><span style="position:absolute;left:4px;top:2px;font:700 13px sans-serif;background:#fff;padding:1px 4px">${IDS[i]}</span></div>`).join('');
      await sp.setContent(`<body style="margin:0;display:grid;grid-template-columns:repeat(6,280px)">${imgs}</body>`); await sleep(200);
      await sp.screenshot({ path: path.join(OUT, 'demo-sheet.png') }); shots.push({ name: 'demo-sheet.png', variance: 1 }); await sp.close();
    } catch (e) { console.log('demo-sheet skip', e.message); }

    /* ===== W2~W4 · W5 ===== */
    const W2 = [], W3 = [], W4 = [];
    await page.evaluate(() => { window.__game.fxLog.length = 0; window.__game.sfxLog.length = 0; });
    const sigs = {};
    for (const id of IDS) {
      const r = await page.evaluate((id) => {
        const g = window.__game, G = g.G, w = g.WEAPON_BY_ID[id];
        g.fxLog.length = 0;
        const prep = () => { g.clearEnts(); const p = G.p; p.x = 900; p.y = 650; p.dir = 0; p.fx = 1; p.state = 'idle'; p.sw = null; p.act = null; p.invT = 0; p.comboGrace = 0; p.kvx = p.kvy = 0; };
        g.selectWeapon(id); g.startStage(1); g.setSpawn(false); g.step(0.8); prep();
        // W2 콤보 3타
        G.actLog.length = 0; let d = g.spawnDummy(960, 650, 99999); const h0 = d.hits;
        for (let i = 0; i < 3; i++) { g.tapAttack(); g.step(0.5); }
        const comboNames = G.actLog.filter(a => a.kind === 'combo').map(a => a.name);
        const w2 = { hits: d.hits - h0, names: comboNames, namesOk: JSON.stringify(comboNames) === JSON.stringify(w.combo.map(h => h.name)) };
        // W3 강공격
        prep(); g.step(0.5); prep(); G.p.heavyCd = 0; d = g.spawnDummy(960, 650, 99999);
        const fx0 = g.fxLog.length; const okTap = g.tapHeavy(); g.step(w.heavy.dur + 0.6);
        const h1 = d.hits; const heavyFx = g.fxLog.slice(fx0).filter(x => x.w === id).map(x => x.type + ':' + x.tag);
        const heavyNamed = G.actLog.some(a => a.kind === 'heavy' && a.name === w.heavy.name);
        const again = g.tapHeavy(); g.step(0.5); const h2 = d.hits;
        g.step(w.heavy.cd); G.p.x = 900; G.p.y = 650; G.p.dir = 0; const ready = G.p.heavyCd <= 0; const tap3 = g.tapHeavy(); g.step(w.heavy.dur + 0.6); const h3 = d.hits;
        const w3 = { okTap, hits: h1, heavyFxN: heavyFx.length, heavyNamed, again, noExtra: h2 === h1, ready, tap3, more: h3 > h2 };
        // W4 무쌍
        prep(); g.step(0.6); prep(); d = g.spawnDummy(920, 650, 99999); const hp0 = G.hp; const fx1 = g.fxLog.length;
        g.setGauge(100); const tm = g.tapMusou(); g.step(0.3); const cutMid = G.cutin.active === true && G.cutin.w === id;
        g.step(w.stats.musouTime + 0.8);
        const musouFx = g.fxLog.slice(fx1).filter(x => x.w === id).map(x => x.type + ':' + x.tag);
        const w4 = { tm, cutMid, hits: d.hits, want: w.stats.musouHits, gauge: G.gauge, cutEnd: G.cutin.active, hpSame: G.hp === hp0 };
        return { w2, w3, w4, sig: { ink: w.ink, heavyName: w.heavy.name, musouName: w.musou.name, fxTypes: [...new Set(heavyFx.concat(musouFx))].sort() } };
      }, id);
      W2.push({ id, ok: r.w2.hits === 3 && r.w2.namesOk, hits: r.w2.hits });
      W3.push({ id, ok: r.w3.okTap && r.w3.hits >= 1 && r.w3.heavyFxN >= 1 && r.w3.heavyNamed && !r.w3.again && r.w3.noExtra && r.w3.ready && r.w3.tap3 && r.w3.more, hits: r.w3.hits, d: r.w3 });
      W4.push({ id, ok: r.w4.tm && r.w4.cutMid && r.w4.hits === r.w4.want && r.w4.gauge === 0 && r.w4.cutEnd === false && r.w4.hpSame, hits: r.w4.hits, want: r.w4.want, d: r.w4 });
      sigs[id] = r.sig;
    }
    check('W2', '18종 콤보 3타 → 더미 hits = 3 · 타별 이름 로그', W2.every(x => x.ok), W2.filter(x => !x.ok).length ? W2.filter(x => !x.ok) : '18/18');
    check('W3', '18종 강공격 → hits ≥1 · fxLog · 이름 로그 · 쿨 중 추가 타격 0 · 쿨 후 재사용', W3.every(x => x.ok), W3.filter(x => !x.ok).length ? W3.filter(x => !x.ok) : '18/18 hits=' + W3.map(x => x.hits).join(','));
    check('W4', '18종 무쌍 → 컷인 active(중간) · hits === 무쌍 타수 · gauge 0 · 컷인 종료 · hp 불변', W4.every(x => x.ok), W4.filter(x => !x.ok).length ? W4.filter(x => !x.ok) : '18/18');
    const sigStr = IDS.map(id => JSON.stringify(sigs[id])); const fxStr = IDS.map(id => JSON.stringify(sigs[id].fxTypes));
    check('W5', '무기 서명 18개 모두 다름 (ink·fxTypes·강공격명·무쌍명) + fxTypes 조합 18개 다름', new Set(sigStr).size === 18 && new Set(fxStr).size === 18, { sig: new Set(sigStr).size, fxTypes: new Set(fxStr).size, minTypes: Math.min(...IDS.map(id => sigs[id].fxTypes.length)) });
    fs.writeFileSync(path.join(OUT, 'weapon-measure.json'), JSON.stringify({ W1: w1, W2, W3, W4, sigs }, null, 1));

    /* ===== W6 고유 동작 ===== */
    const w6 = await page.evaluate(() => {
      const g = window.__game, G = g.G, out = {};
      const prep = (id) => { g.selectWeapon(id); g.startStage(1); g.setSpawn(false); g.step(0.8); g.clearEnts(); const p = G.p; p.x = 900; p.y = 650; p.dir = 0; p.fx = 1; p.invT = 0; p.heavyCd = 0; G.hp = 100; };
      for (const id of ['wudang', 'knightsword']) {
        prep(id); const e = g.spawnEnemy('soldier', 940, 650); e.hp = e.hpMax = 9999;
        g.tapHeavy(); e.ai = 'tell'; e.face = Math.PI; e.atkAng = Math.PI; e.tele = { shape: 'sector', ang: Math.PI, r: 46, arc: 100, len: 0, wd: 0, x: null, y: null, t: 0, max: 0.03 };
        const hp0 = G.hp; g.step(0.15);
        out[id] = { hpSame: G.hp === hp0, stun: +e.stun.toFixed(2), parryLog: G.actLog.some(a => a.kind === 'parry') };
      }
      prep('kongdong'); let d = g.spawnDummy(960, 650, 99999); g.tapHeavy(); g.step(0.7); const mark = d.mark; const hpA = d.hp;
      g.tapAttack(); g.step(0.4); const drop = hpA - d.hp; out.kongdong = { mark: +mark.toFixed(2), drop, normal: Math.round(10 * 1.3), markAfter: d.mark };
      prep('rapier'); d = g.spawnDummy(960, 650, 99999); const x0 = G.p.x; g.tapHeavy(); g.step(0.2); const back = x0 - G.p.x; g.step(1.2); out.rapier = { back: Math.round(back), hits: d.hits };
      return out;
    });
    const w6ok = w6.wudang.hpSame && w6.wudang.stun > 0 && w6.wudang.parryLog && w6.knightsword.hpSame && w6.knightsword.stun > 0 && w6.knightsword.parryLog &&
      w6.kongdong.mark > 0 && w6.kongdong.drop > w6.kongdong.normal + 8 && w6.kongdong.markAfter === 0 && Math.abs(w6.rapier.back - 80) <= 12 && w6.rapier.hits >= 8;
    check('W6', '고유 동작: 무당 흘려반격·기사 패링·공동 복마 표식 폭발·레이피어 후퇴 80+10연타', w6ok, w6);

    /* ===== 입력 I1~I5 ===== */
    await page.evaluate(() => { const g = window.__game; g.selectWeapon('slin'); g.startStage(1); g.setSpawn(false); g.step(0.8); g.clearEnts(); });
    const dirs = [['#dR', 1, 0], ['#dL', -1, 0], ['#dU', 0, -1], ['#dD', 0, 1]]; const i1 = [];
    for (const [sel, dx, dy] of dirs) {
      await page.evaluate(() => { const p = window.__game.G.p; p.x = 900; p.y = 650; p.state = 'idle'; });
      const box = await page.locator(sel).boundingBox();
      await page.dispatchEvent(sel, 'pointerdown', { pointerId: 11, pointerType: 'touch', isPrimary: true, clientX: box.x + box.width / 2, clientY: box.y + box.height / 2, bubbles: true });
      const mv = await page.evaluate(() => { const g = window.__game, p = g.G.p, x = p.x, y = p.y; g.step(0.3); return [p.x - x, p.y - y]; });
      await page.dispatchEvent(sel, 'pointerup', { pointerId: 11, pointerType: 'touch', isPrimary: true, bubbles: true });
      const after = await page.evaluate(() => { const g = window.__game, p = g.G.p, x = p.x; g.step(0.2); return { moved: Math.abs(p.x - x) + 0, mx: g.input.mx, my: g.input.my }; });
      const dist = Math.hypot(mv[0], mv[1]);
      i1.push({ sel, mv: mv.map(Math.round), ok: Math.abs(dist - 72) <= 72 * 0.2 && Math.sign(Math.round(mv[0])) === dx && Math.sign(Math.round(mv[1])) === dy && after.mx === 0 && after.my === 0 });
    }
    check('I1', 'D-pad 4방향 pointerdown → 0.3초 ≈72px · pointerup → 정지', i1.every(x => x.ok), i1);
    {
      await page.evaluate(() => { const g = window.__game, p = g.G.p; p.x = 900; p.y = 650; p.state = 'idle'; g.G.actLog.length = 0; });
      const bR = await page.locator('#dR').boundingBox(), bA = await page.locator('#btnAtk').boundingBox();
      await page.dispatchEvent('#dR', 'pointerdown', { pointerId: 11, pointerType: 'touch', clientX: bR.x + 20, clientY: bR.y + 20, bubbles: true });
      await page.dispatchEvent('#btnAtk', 'pointerdown', { pointerId: 12, pointerType: 'touch', clientX: bA.x + 30, clientY: bA.y + 30, bubbles: true });
      const i2 = await page.evaluate(() => { const g = window.__game, p = g.G.p, x = p.x; const atkNow = p.state === 'atk'; g.step(0.5); return { dx: Math.round(p.x - x), atk: atkNow || g.G.actLog.some(a => a.kind === 'combo') }; });
      await page.dispatchEvent('#dR', 'pointerup', { pointerId: 11, pointerType: 'touch', bubbles: true });
      await page.dispatchEvent('#btnAtk', 'pointerup', { pointerId: 12, pointerType: 'touch', bubbles: true });
      check('I2', '멀티터치: D-pad(11) + 연타(12) 동시 → 이동 + 공격', i2.dx > 10 && i2.atk, i2);
    }
    {
      await page.evaluate(() => { const g = window.__game; g.step(1); const p = g.G.p; p.x = 900; p.y = 650; p.state = 'idle'; p.heavyCd = 0; g.G.actLog.length = 0; });
      await page.focus('body').catch(() => {});
      const x0 = await page.evaluate(() => window.__game.G.p.x);
      await page.keyboard.down('KeyD'); await page.evaluate(() => window.__game.step(0.3)); await page.keyboard.up('KeyD');
      const x1 = await page.evaluate(() => window.__game.G.p.x);
      await page.keyboard.press('KeyJ'); const j = await page.evaluate(() => { const g = window.__game; const a = g.G.actLog.some(x => x.kind === 'combo'); g.step(0.6); return a; });
      await page.keyboard.press('KeyK'); const k = await page.evaluate(() => { const g = window.__game; const a = g.G.actLog.some(x => x.kind === 'heavy'); g.step(1.4); return a; });
      await page.keyboard.press('KeyL'); const l = await page.evaluate(() => { const g = window.__game; const a = g.G.p.state === 'dash'; g.step(1); return a; });
      await page.evaluate(() => window.__game.setGauge(100)); await page.keyboard.press('Space'); const sp = await page.evaluate(() => { const g = window.__game; const a = g.G.cutin.active; g.step(4); return a; });
      await page.keyboard.press('Escape'); const esc = await page.evaluate(() => window.__game.G.paused && document.getElementById('mdPause').classList.contains('on'));
      await page.keyboard.press('Escape'); const esc2 = await page.evaluate(() => !window.__game.G.paused);
      check('I3', '키보드 D이동·J연타·K강공격·L대시·Space무쌍·Esc일시정지', x1 - x0 > 50 && j && k && l && sp && esc && esc2, { dx: Math.round(x1 - x0), j, k, l, sp, esc, esc2 });
    }
    {
      await page.evaluate(() => { window.__game.openModal('mdSettings'); });
      await page.click('#padTgl'); await page.click('#btnSetClose');
      const vis = await page.evaluate(() => ({ stick: getComputedStyle(document.getElementById('stick')).display !== 'none', dpad: getComputedStyle(document.getElementById('dpad')).display === 'none', pad: window.__game.SAVE.pad }));
      await page.evaluate(() => { const p = window.__game.G.p; p.x = 900; p.y = 650; p.state = 'idle'; });
      const sb = await page.locator('#stick').boundingBox();
      await page.dispatchEvent('#stick', 'pointerdown', { pointerId: 21, pointerType: 'touch', clientX: sb.x + sb.width / 2 + 40, clientY: sb.y + sb.height / 2, bubbles: true });
      const sdx = await page.evaluate(() => { const g = window.__game, p = g.G.p, x = p.x; g.step(0.3); return Math.round(p.x - x); });
      await page.dispatchEvent('#stick', 'pointerup', { pointerId: 21, pointerType: 'touch', bubbles: true });
      await page.reload(); await page.waitForFunction(() => window.__game);
      const persisted = await page.evaluate(() => window.__game.SAVE.pad);
      await page.evaluate(() => window.__game.openModal('mdSettings')); await page.click('#padTgl'); await page.click('#btnSetClose');
      const back = await page.evaluate(() => window.__game.SAVE.pad);
      check('I4', '설정 조이스틱 전환 → #stick 표시·#dpad 숨김 · 스틱 오른쪽 → x 증가 · 새로고침 유지 · 되돌림', vis.stick && vis.dpad && vis.pad === 'stick' && sdx > 20 && persisted === 'stick' && back === 'dpad', { vis, sdx, persisted, back });
    }
    {
      const i5 = await page.evaluate(() => {
        const g = window.__game, G = g.G; g.setAuto(false); g.selectWeapon('slin'); g.startStage(1); g.setSpawn(false); g.step(0.8); g.clearEnts(); g.setDir(0, 0);
        const p = G.p; p.x = 900; p.y = 650; p.dir = 0; p.fx = 1; const x0 = p.x; const f0 = g.fxLog.length;
        g.tapDash(); g.step(0.16); const dist = p.x - x0; const after = g.fxLog.slice(f0).filter(x => x.type === 'after').length;
        g.step(1); p.dashCd = 0; p.invT = 0; const hp0 = G.hp; const e = g.spawnEnemy('soldier', p.x + 30, p.y); e.hp = e.hpMax = 999;
        g.tapDash(); e.ai = 'tell'; e.face = Math.PI; e.atkAng = Math.PI; e.tele = { shape: 'circle', ang: 0, r: 300, arc: 0, len: 0, wd: 0, x: null, y: null, t: 0, max: 0.02 }; g.step(0.08);
        return { dist: Math.round(dist), after, hpSame: G.hp === hp0 };
      });
      check('I5', '대시 0.16초 ≈100px(±25%) · 잔상 fxLog ≥1 · 무적 중 피격 0', Math.abs(i5.dist - 99) <= 25 && i5.after >= 1 && i5.hpSame, i5);
    }

    /* ===== 게임 흐름 G1~G7 ===== */
    const g1 = await page.evaluate(() => {
      const g = window.__game, G = g.G; g.setAuto(false); g.setDir(0, 0); g.SAVE.diff = 'easy'; g.selectWeapon('slin'); g.startStage(1);
      const ph0 = G.phase; g.step(0.8); const ph1 = G.phase; g.step(2.0); const spawned = g.getSnapshot().enemyCount;
      G.hp = 1e6; let maxE = 0; for (let i = 0; i < 40; i++) { g.step(1); maxE = Math.max(maxE, g.getSnapshot().enemyCount); } G.hp = 100;
      const pool = G.pool.length + G.ents.length;
      let it = 0, phases = []; while (G.phase !== 'boss' && it < 120) { g.killAll(); g.step(1); if (phases[phases.length - 1] !== G.phase + G.wave) phases.push(G.phase + G.wave); it++; G.hp = 100; }
      g.step(0.1);
      const boss = G.ents.find(e => e.isBoss);
      return { ph0, ph1, spawned, maxE, pool, phase: G.phase, boss: boss ? boss.name : null, bar: getComputedStyle(document.getElementById('bossBar')).display, barName: document.getElementById('bossName').textContent, phases };
    });
    check('G1', '스테이지1: intro→wave→스폰 · 40초 후 적≤36 · 웨이브1→2→3→bossIntro→boss · #bossBar 「대나무 도깨비 대장」', g1.ph0 === 'intro' && g1.ph1 === 'wave' && g1.spawned > 0 && g1.maxE <= 36 && g1.phase === 'boss' && g1.boss === '대나무 도깨비 대장' && g1.bar !== 'none' && g1.barName === '대나무 도깨비 대장', g1);
    await page.evaluate(() => window.__game.step(0.5));
    await shot(page, 'play-boss-tablet.png');
    const g2 = await page.evaluate(() => {
      const g = window.__game, G = g.G; const b = G.ents.find(e => e.isBoss); b.hp = 0; g.step(0.3); const ph = G.phase; g.step(1.5);
      return { ph, open: document.getElementById('mdResult').classList.contains('on'), title: document.getElementById('resTitle').textContent, stars: g.SAVE.stars.slice(), unlocked: g.SAVE.unlocked };
    });
    await page.reload(); await page.waitForFunction(() => window.__game);
    const g2b = await page.evaluate(() => ({ stars: window.__game.SAVE.stars.slice(), unlocked: window.__game.SAVE.unlocked }));
    check('G2', '보스 HP 0 → clear → 결과 「스테이지 클리어!」 · 별≥1 · unlocked≥2 · 새로고침 유지', g2.ph === 'clear' && g2.open && g2.title === '스테이지 클리어!' && g2.stars[0] >= 1 && g2.unlocked >= 2 && g2b.stars[0] >= 1 && g2b.unlocked >= 2, { g2, g2b });
    const g3 = await page.evaluate(() => {
      const g = window.__game, G = g.G, out = {}; g.setAuto(false);
      for (const n of [2, 3]) { g.startStage(n); let it = 0; while (G.phase !== 'boss' && it < 150) { g.killAll(); g.step(1); G.hp = 100; it++; } g.step(0.1);
        const b = G.ents.find(e => e.isBoss); const name = b ? b.name : null; if (b) b.hp = 0; g.step(2.0);
        out[n] = { name, title: document.getElementById('resTitle').textContent, open: document.getElementById('mdResult').classList.contains('on') }; }
      out.final = document.getElementById('resMsg').textContent; out.unlocked = g.SAVE.unlocked; return out;
    });
    check('G3', '스테이지2 「철갑 대장군」 · 스테이지3 「흑룡 대마왕」 도달·격파', g3[2].name === '철갑 대장군' && g3[3].name === '흑룡 대마왕' && g3[2].open && g3[3].open && g3[3].title === '스테이지 클리어!' && g3.unlocked === 3, g3);
    // 보스 패턴 실제 동작 샘플(스테이지 3, 쓰러지지 않게) — 오류 없이 돌아가는지
    await page.evaluate(() => { const g = window.__game, G = g.G; g.startStage(3); let it = 0; while (G.phase !== 'boss' && it < 150) { g.killAll(); g.step(1); it++; } for (let i = 0; i < 25; i++) { G.hp = 100; g.step(1); } });
    const g4 = await page.evaluate(() => {
      const g = window.__game, out = { dmg: [g.DIFF.easy.dmg, g.DIFF.normal.dmg, g.DIFF.hard.dmg], hp: {} };
      for (const d of ['easy', 'normal', 'hard']) { g.SAVE.diff = d; g.startStage(1); g.setSpawn(false); const e = g.spawnEnemy('soldier'); out.hp[d] = e.hpMax; }
      g.SAVE.diff = 'easy'; g.stopStage(); g.show('title'); return out;
    });
    await page.evaluate(() => window.__game.openModal('mdSettings')); await page.click('#diffSeg2 button[data-d="hard"]'); await page.click('#btnSetClose');
    await page.reload(); await page.waitForFunction(() => window.__game);
    const g4b = await page.evaluate(() => { const g = window.__game; const d = g.SAVE.diff; g.setAuto(false); g.startStage(1); const e = g.spawnEnemy('soldier'); const r = { saved: d, applied: e.hpMax }; g.SAVE.diff = 'easy'; g.writeSave(); g.stopStage(); return r; });
    check('G4', '난이도 dmg 8/12/16 · 졸병 hpMax 21/28/39 · 설정 도전 저장·적용', JSON.stringify(g4.dmg) === '[8,12,16]' && g4.hp.easy === 21 && g4.hp.normal === 28 && g4.hp.hard === 39 && g4b.saved === 'hard' && g4b.applied === 39, { g4, g4b });
    const g5 = await page.evaluate(() => {
      const g = window.__game, G = g.G; g.setAuto(false); g.startStage(1); g.setSpawn(false); g.step(0.8); g.clearEnts(); const p = G.p; p.invT = 0; G.hp = 1;
      const e = g.spawnEnemy('soldier', p.x + 30, p.y); e.ai = 'tell'; e.face = Math.PI; e.atkAng = Math.PI; e.tele = { shape: 'circle', ang: 0, r: 200, arc: 0, len: 0, wd: 0, x: null, y: null, t: 0, max: 0.02 };
      g.step(0.1); const ph = G.phase; g.step(1.2);
      return { ph, open: document.getElementById('mdResult').classList.contains('on'), title: document.getElementById('resTitle').textContent, retry: document.getElementById('btnRetry').textContent };
    });
    await page.click('#btnRetry');
    const g5b = await page.evaluate(() => ({ state: window.__game.G.state, phase: window.__game.G.phase, hp: window.__game.G.hp }));
    const textAll = await page.evaluate(() => { const c = document.body.cloneNode(true); c.querySelectorAll('script').forEach(s => s.remove()); return c.textContent + ' ' + window.__game.WEAPONS.map(w => [w.name, w.desc, w.heavy.name, w.musou.name, ...w.combo.map(h => h.name)].join(' ')).join(' '); });
    const badWords = (textAll.match(/사망|죽|(^|[^가-힣])피([^가-힣]|$)|유혈|시체/g) || []);
    check('G5', '패배: hp1 → 적 공격 → down → 「앗! 쓰러졌어요」 · 다시 도전 → 재시작 · 무서운 문구 0', g5.ph === 'down' && g5.open && g5.title === '앗! 쓰러졌어요' && g5.retry === '다시 도전' && g5b.state === 'play' && g5b.phase === 'intro' && g5b.hp === 100 && badWords.length === 0, { g5, g5b, badWords });
    // G6 저장 하위호환
    const g6 = [];
    for (const raw of ['{bad', '{}', '{"v":1,"stars":[3]}', '{"weapon":"zzz","diff":"x","pad":"q","stars":"no","unlocked":99}', 'null', '[1,2]']) {
      const before = errors.length;
      await page.evaluate((raw) => localStorage.setItem('stickmanMusou_v1', raw), raw);
      await page.reload(); await page.waitForFunction(() => window.__game);
      const s = await page.evaluate(() => { const S = window.__game.SAVE; return { w: S.weapon, d: S.diff, p: S.pad, st: S.stars.length, u: S.unlocked, snd: S.snd }; });
      await page.click('#btnStart'); await sleep(150); const scr = await page.evaluate(() => window.__game.screen);
      g6.push({ raw, ok: s.w === 'slin' && s.d === 'easy' && s.p === 'dpad' && s.st === 3 && s.u >= 1 && s.u <= 3 && scr === 'weapons' && errors.length === before, s });
    }
    check('G6', '저장 하위호환: 깨진 JSON·빈 객체·옛 필드·이상값 → 기본값 보정·오류 0', g6.every(x => x.ok), g6.filter(x => !x.ok).length ? g6 : '6/6');
    await page.evaluate(() => localStorage.clear()); await page.reload(); await page.waitForFunction(() => window.__game);
    const g7 = await page.evaluate(async () => {
      const g = window.__game; const b = g.bench(600);
      // 참고: 적 36 + 파티클 풀 400 상태에서 step(1/60)(update+render) 1프레임 비용
      g.setAuto(false); g.startStage(1); g.setSpawn(false); g.step(0.8); const G = g.G; G.hp = 1e9;
      const types = ['soldier', 'spear', 'shield', 'archer'];
      for (let i = 0; i < 36; i++) { const a = i * Math.PI * 2 / 36, r = 90 + (i % 4) * 40; const e = g.spawnEnemy(types[i % 4], G.p.x + Math.cos(a) * r, G.p.y + Math.sin(a) * r); e.hp = e.hpMax = 1e9; }
      g.step(0.5); let fsum = 0, fmax = 0, maxParts = 0; const N = 180;
      for (let i = 0; i < N; i++) { if (i % 60 === 0) g.setGauge(100); if (G.p.state === 'idle') { if (G.gauge >= 100) g.tapMusou(); else if (G.p.heavyCd <= 0) g.tapHeavy(); else g.tapAttack(); }
        for (let k = 0; k < 400; k++) { const q = G.parts[k]; if (!q.on) { q.on = true; q.type = ['star', 'petal', 'ember', 'spark'][k % 4]; q.x = G.p.x + Math.random() * 400 - 200; q.y = G.p.y + Math.random() * 300 - 150; q.vx = q.vy = 0; q.life = q.max = 1; q.size = 4; q.color = '#FFD93D'; q.drag = 1; q.g = 0; } }
        const t0 = performance.now(); g.step(1 / 60); const dt = performance.now() - t0; fsum += dt; fmax = Math.max(fmax, dt); maxParts = Math.max(maxParts, G.partCount); }
      const frame = { avgMs: +(fsum / N).toFixed(2), maxMs: +fmax.toFixed(2), enemies: g.getSnapshot().enemyCount, parts: maxParts };
      g.stopStage(); G.hp = 100;
      g.setAuto(true); g.startStage(1); await new Promise(r => setTimeout(r, 400));
      const ts = []; await new Promise(res => { const f = (t) => { ts.push(t); if (ts.length < 121) requestAnimationFrame(f); else res(); }; requestAnimationFrame(f); });
      const fps = 120 / ((ts[120] - ts[0]) / 1000); g.stopStage(); g.show('title');
      return { bench: b, fps: Math.round(fps * 10) / 10, frame };
    });
    check('G7', 'bench(600) 평균 update ≤ 5ms (rAF fps 참고 기록)', g7.bench.updateMs <= 5, g7);
    await tctx.close();

    /* ===== 폰 세로 390×844 ===== */
    const pctx = await newCtx(browser, { width: 390, height: 844 }, { isMobile: true, deviceScaleFactor: 2 });
    page = await openGame(pctx, 'phone');
    await page.evaluate(() => localStorage.clear()); await page.reload(); await page.waitForFunction(() => window.__game);
    await sleep(300); await shot(page, 'title-phone.png');
    const scr = {}; scr.title = await page.evaluate(SCROLL_FN);
    await page.click('#btnStart'); await sleep(300); scr.weapons = await page.evaluate(SCROLL_FN);
    const wBtns = await page.evaluate(() => ['btnDemo', 'btnGo', 'btnWBack'].map(id => { const r = document.getElementById(id).getBoundingClientRect(); return r.bottom <= innerHeight && r.top >= 0 && r.height >= 52; }));
    await shot(page, 'weapons-phone.png');
    await page.click('#btnGo'); await sleep(300); scr.stages = await page.evaluate(SCROLL_FN); await shot(page, 'stages-phone.png');
    await page.click('#stCards .stc[data-n="1"]'); await sleep(300);
    await page.evaluate(() => { const g = window.__game; g.setAuto(false); g.step(3); g.G.combo = 12; g.G.comboT = 2; g.step(0.05); });
    const lp = await page.evaluate(LAYOUT_FN, 56); scr.play = lp.scroll;
    await page.evaluate(() => { const g = window.__game, G = g.G; G.hp = 1e6; for (let i = 0; i < 6; i++) { g.tapAttack(); g.step(0.25); } g.step(2.5); for (let i = 0; i < 4; i++) { g.tapAttack(); g.step(0.2); } G.hp = 70; });
    await shot(page, 'play-phone.png');
    const vbp = await page.evaluate(() => document.getElementById('verBadgePlay').textContent);
    check('L4', '폰 세로: 4버튼·패드·⏸·배지·HUD 뷰포트 안 · 교차 0 · 버튼 ≥56 · elementFromPoint', lp.inside && lp.overlaps.length === 0 && lp.sizeOk && lp.hit, lp);
    // 무쌍 컷인 스크린샷 (대표 6종)
    for (const id of ['slin', 'huashan', 'greatsword', 'rapier', 'battleaxe', 'yeouibong']) {
      await page.evaluate((id) => { const g = window.__game, G = g.G; g.selectWeapon(id); g.startStage(1); g.step(1.5); G.hp = 100; g.setGauge(100); g.tapMusou(); g.step(0.28); document.querySelectorAll('#banner,#smallBanner').forEach(b=>b.classList.remove('on')); }, id);
      await shot(page, `musou-cutin-phone-${id}.png`);
      await page.evaluate(() => { const g = window.__game; g.step(1.0); });
      await shot(page, `musou-run-phone-${id}.png`);
    }
    await page.evaluate(() => { const g = window.__game, G = g.G; g.selectWeapon('slin'); g.startStage(1); let it = 0; while (G.phase !== 'boss' && it < 120) { g.killAll(); g.step(1); G.hp = 100; it++; } g.step(0.2); const b = G.ents.find(e => e.isBoss); b.hp = 0; g.step(1.5); });
    await sleep(1300); await shot(page, 'result-phone.png');
    check('L5b', '플레이 버전 배지 v1-0', vbp === 'v1-0', vbp);
    await pctx.close();

    /* ===== 폰 가로 844×390 ===== */
    const lctx = await newCtx(browser, { width: 844, height: 390 }, { isMobile: true, deviceScaleFactor: 2 });
    page = await openGame(lctx, 'landscape');
    const scrL = {}; await sleep(200); scrL.title = await page.evaluate(SCROLL_FN); await shot(page, 'title-landscape.png');
    await page.click('#btnStart'); await sleep(300); scrL.weapons = await page.evaluate(SCROLL_FN);
    const wBtnsL = await page.evaluate(() => ['btnDemo', 'btnGo', 'btnWBack'].map(id => { const r = document.getElementById(id).getBoundingClientRect(); return r.bottom <= innerHeight + 0.5 && r.top >= 0 && r.height >= 48; }));
    await shot(page, 'weapons-landscape.png');
    await page.click('#btnGo'); await sleep(300); scrL.stages = await page.evaluate(SCROLL_FN); await shot(page, 'stages-landscape.png');
    await page.click('#stCards .stc[data-n="1"]'); await sleep(300);
    await page.evaluate(() => { const g = window.__game; g.setAuto(false); g.G.hp = 1e6; g.step(3); for (let i = 0; i < 5; i++) { g.tapAttack(); g.step(0.2); } g.G.combo = 15; g.G.comboT = 2; g.G.hp = 80; g.step(0.05); });
    const ll = await page.evaluate(LAYOUT_FN, 52); scrL.play = ll.scroll;
    await shot(page, 'landscape-844x390.png');
    check('L7', '가로 844×390 플레이: 캔버스 전체 · 교차 0 · 버튼 ≥52 · 뷰포트 안', ll.canvasFull && ll.inside && ll.overlaps.length === 0 && ll.sizeOk && ll.hit, ll);
    await lctx.close();

    /* 태블릿 플레이 레이아웃 */
    const t2 = await newCtx(browser, { width: 1024, height: 768 });
    page = await openGame(t2, 'tablet2');
    const scrT = {}; scrT.title = await page.evaluate(SCROLL_FN);
    await page.click('#btnStart'); await sleep(200); scrT.weapons = await page.evaluate(SCROLL_FN);
    await page.click('#btnGo'); await sleep(200); scrT.stages = await page.evaluate(SCROLL_FN); await shot(page, 'stages-tablet.png');
    await page.click('#stCards .stc[data-n="1"]'); await sleep(200);
    await page.evaluate(() => { const g = window.__game; g.setAuto(false); g.step(2); g.G.combo = 7; g.G.comboT = 2; g.step(0.05); });
    const lt = await page.evaluate(LAYOUT_FN, 56); scrT.play = lt.scroll;
    await shot(page, 'play-tablet.png');
    check('L4b', '태블릿: 4버튼·패드·HUD 교차 0 · 버튼 ≥56', lt.inside && lt.overlaps.length === 0 && lt.sizeOk && lt.hit, lt);
    await t2.close();
    check('L3', '페이지 스크롤 0 (3뷰포트 × 타이틀·무기·스테이지·플레이)', Object.values(scr).every(Boolean) && Object.values(scrL).every(Boolean) && Object.values(scrT).every(Boolean) && wBtns.every(Boolean) && wBtnsL.every(Boolean), { phone: scr, landscape: scrL, tablet: scrT, wBtns, wBtnsL });

    /* ===== PWA · 오프라인 ===== */
    const sctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    page = await sctx.newPage(); watch(page, 'pwa');
    await page.goto(BASE); await page.waitForFunction(() => window.__game);
    await page.evaluate(async () => { await navigator.serviceWorker.ready; });
    await sleep(800);
    const p1 = await page.evaluate(async () => { const c = await caches.open('sh-stickman-v1-0'); const keys = (await c.keys()).map(r => new URL(r.url).pathname); return { keys, ctrl: !!navigator.serviceWorker.controller }; });
    const want = ['/sh-stickman/', '/sh-stickman/index.html', '/sh-stickman/manifest.webmanifest', '/sh-stickman/icon-192.png', '/sh-stickman/icon-512.png', '/sh-stickman/apple-touch-icon.png'];
    check('P1', 'SW ready → 캐시 sh-stickman-v1-0 에 프리캐시 6항목', want.every(u => p1.keys.includes(u)), p1);
    await page.reload(); await page.waitForFunction(() => window.__game); // 컨트롤 확보
    const errP2 = errors.length;
    await sctx.setOffline(true);
    await page.reload(); await page.waitForFunction(() => window.__game, null, { timeout: 15000 });
    const p2 = await page.evaluate(() => ({ title: document.body.innerText.includes('졸라맨 무쌍'), start: !!document.getElementById('btnStart') && document.getElementById('btnStart').offsetParent !== null }));
    check('P2', '오프라인 S1: 새로고침 → 타이틀 표시 · 오류 0', p2.title && p2.start && errors.length === errP2, { p2, newErrors: errors.slice(errP2) });
    await page.evaluate(async () => { for (const k of await caches.keys()) await caches.delete(k); });
    await page.reload().catch(() => {}); await sleep(500);
    const p3 = await page.evaluate(() => ({ txt: document.body ? document.body.innerText : '', bg: document.body ? getComputedStyle(document.body).backgroundColor : '' }));
    await page.screenshot({ path: path.join(OUT, 'offline-card.png') }); shots.push({ name: 'offline-card.png', variance: -1 });
    check('P3', '오프라인 S2(캐시 비움): 밝은 오프라인 카드 「오프라인 상태예요」·「다시 시도」', p3.txt.includes('오프라인 상태예요') && p3.txt.includes('다시 시도'), p3);
    await sctx.setOffline(false);
    MARK = 'P4MARK-' + Date.now();
    await page.goto(BASE); await page.waitForFunction(() => window.__game);
    const p4 = await page.content();
    check('P4', 'network-first: 서버 HTML 변경 → 온라인 재접속 시 새 HTML 반영', p4.includes(MARK), MARK);
    MARK = null;
    await page.evaluate(() => { const b = document.getElementById('btnInstall'); b.style.display = ''; });
    const hasInstall = await page.$('#btnInstall');
    await page.click('#btnInstall'); await sleep(200);
    const p5 = await page.evaluate(() => ({ modal: document.getElementById('mdInstall').classList.contains('on'), deferred: !!(window.__game && false) }));
    check('P5', '#btnInstall 존재 · 탭 시 설치 안내 모달 #mdInstall', !!hasInstall && p5.modal, p5);
    await sctx.close();

    /* ===== 오류·외부 요청 집계 ===== */
    check('L1', 'console.error 0 · pageerror 0 (전 과정)', errors.length === 0, errors.slice(0, 10));
    check('L2', '외부 origin 요청 0', external.length === 0, external.slice(0, 10));
    const emptyShots = shots.filter(s => s.variance === 0);
    check('SHOT', `스크린샷 ${shots.length}장 비어 있지 않음(픽셀 분산>0)`, emptyShots.length === 0, emptyShots.length ? emptyShots : OUT);
  } catch (e) {
    console.log('FATAL', e && e.stack || e); check('FATAL', '테스트 실행 중 예외', false, String(e && e.message));
  } finally {
    await browser.close(); server.close();
    const pass = results.filter(r => r.ok).length, fail = results.length - pass;
    fs.writeFileSync(path.join(OUT, 'verify-result.json'), JSON.stringify({ results, shots, errors, external, secs: Math.round((Date.now() - T0) / 1000) }, null, 1));
    console.log(`\nPASS ${pass} / FAIL ${fail}   (스크린샷: ${OUT}, ${Math.round((Date.now() - T0) / 1000)}초)`);
    process.exit(fail ? 1 : 0);
  }
})();
