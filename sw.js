/* 졸라맨 무쌍 — 서비스워커 (오프라인 5대 규칙) */
const CACHE_NAME = 'sh-stickman-v3-5';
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

// 규칙 2: 리다이렉트 응답은 새 Response 로 감싼다
async function unredirect(res) {
  if (!res || !res.redirected) return res;
  const body = await res.blob();
  return new Response(body, { status: res.status, statusText: res.statusText, headers: res.headers });
}

// 규칙 1: cache.addAll 금지 — 항목별 fetch + put, 하나라도 담기면 계속
self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    let okCount = 0;
    for (const url of PRECACHE) {
      try {
        const res = await fetch(new Request(url, { cache: 'reload' }));
        if (res && res.ok) { await cache.put(url, await unredirect(res)); okCount++; }
      } catch (e) { /* 다음 항목 계속 */ }
    }
    if (okCount === 0) throw new Error('precache failed');
    await self.skipWaiting();
  })());
});

// 규칙 5: 옛 캐시 삭제 + clients.claim
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

function offlineCard() {
  const html = '<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">' +
    '<title>오프라인 상태예요 · 졸라맨 무쌍</title><style>html,body{margin:0;height:100%;background:#FFF1D6;font-family:system-ui,-apple-system,"Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif;color:#14161f}' +
    'body{display:flex;align-items:center;justify-content:center;height:100dvh}.c{background:#fff;border:4px solid #14161f;border-radius:24px;padding:24px 28px;text-align:center;max-width:86vw;box-shadow:0 6px 0 #14161f}' +
    'h1{font-size:24px;margin:0 0 8px}p{font-size:17px;margin:0 0 16px}button{font-size:20px;font-weight:800;border:3px solid #14161f;border-radius:16px;background:#FFD447;padding:12px 22px;min-height:56px}</style></head>' +
    '<body><div class="c"><div style="font-size:52px">⚔️</div><h1>오프라인 상태예요 · 졸라맨 무쌍</h1><p>인터넷이 연결되면 다시 눌러 주세요.</p>' +
    '<button onclick="location.reload()">🔄 다시 시도</button></div></body></html>';
  return new Response(html, { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
}

// 규칙 3: ignoreSearch
async function fromCache(req) {
  return caches.match(req, { ignoreSearch: true });
}

// 규칙 4: HTML network-first + 3초 타임아웃
async function handleDoc(request) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 3000);
  try {
    // navigate 요청에는 init 을 붙일 수 없으므로 URL 로 새 요청을 만든다
    const res = await fetch(new Request(request.url, { signal: ctrl.signal, cache: 'no-store', credentials: 'same-origin' }));
    clearTimeout(timer);
    if (res && res.ok) {
      const clean = await unredirect(res);
      const cache = await caches.open(CACHE_NAME);
      cache.put('./index.html', clean.clone()).catch(() => {});
      return clean;
    }
    throw new Error('bad status');
  } catch (e) {
    clearTimeout(timer);
    const hit = (await fromCache(request)) || (await fromCache('./index.html')) || (await fromCache('./'));
    return hit || offlineCard();
  }
}

// 자산: stale-while-revalidate
async function handleAsset(event) {
  const request = event.request;
  const cached = await fromCache(request);
  const net = fetch(request).then(async (res) => {
    if (res && res.ok) {
      const clean = await unredirect(res);
      const cache = await caches.open(CACHE_NAME);
      await cache.put(request, clean.clone());
      return clean;
    }
    return res;
  }).catch(() => null);
  if (cached) { event.waitUntil(net); return cached; }
  const res = await net;
  return res || new Response('', { status: 504, statusText: 'offline' });
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  const isDoc = req.mode === 'navigate' || req.destination === 'document' || (req.headers.get('accept') || '').includes('text/html');
  if (isDoc) event.respondWith(handleDoc(req));
  else event.respondWith(handleAsset(event));
});
