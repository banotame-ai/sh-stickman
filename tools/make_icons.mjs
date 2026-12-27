// 졸라맨 무쌍 아이콘 생성기 — 외부 이미지·패키지 0 (Node zlib 으로 PNG 직접 쓰기)
// 사용: node tools/make_icons.mjs   → icon-192.png, icon-512.png, apple-touch-icon.png
import { deflateSync } from 'node:zlib';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const CRC = new Uint32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc32 = (buf) => { let c = 0xffffffff; for (const b of buf) c = CRC[(c ^ b) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}
function png(size, rgba) {
  const raw = Buffer.alloc((size * 4 + 1) * size);
  for (let y = 0; y < size; y++) { raw[y * (size * 4 + 1)] = 0; rgba.copy(raw, y * (size * 4 + 1) + 1, y * size * 4, (y + 1) * size * 4); }
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(size, 0); ihdr.writeUInt32BE(size, 4); ihdr[8] = 8; ihdr[9] = 6; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}
const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
function segDist(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1)));
  return Math.hypot(px - (ax + dx * t), py - (ay + dy * t));
}
// 단위 좌표(0~1) 도형 목록 — v2: 남색 밤하늘 · 붉은 달 · 먹선 원 · 셀 셰이딩 무협 영웅(두건·머리끈·검)
const INK = hex('#14161f'), NAVY = hex('#0E1236'), NAVY2 = hex('#232A66'), MOON = hex('#D8452F'), MOON2 = hex('#FF8A6A'),
  RIM = hex('#FFC94A'), BAND = hex('#E2412F'), STEEL = hex('#E6F0FF'), GOLD = hex('#FFB627'), WHITE = [255, 252, 244], HI = hex('#3C4666');
function shade(x, y) {
  const cx = 0.5, cy = 0.5, r = Math.hypot(x - cx, y - cy), ang = Math.atan2(y - cy, x - cx);
  // 밤하늘 그라디언트
  const k = Math.min(1, Math.max(0, y));
  let c = [NAVY[0] + (NAVY2[0] - NAVY[0]) * k, NAVY[1] + (NAVY2[1] - NAVY[1]) * k, NAVY[2] + (NAVY2[2] - NAVY[2]) * k];
  // 붉은 달
  const mr = Math.hypot(x - 0.66, y - 0.33);
  if (mr < 0.2) { const t = mr / 0.2; c = [MOON2[0] + (MOON[0] - MOON2[0]) * t, MOON2[1] + (MOON[1] - MOON2[1]) * t, MOON2[2] + (MOON[2] - MOON2[2]) * t]; }
  else if (mr < 0.26) { const a = (0.26 - mr) / 0.06 * 0.35; c = c.map((v, i) => v * (1 - a) + MOON[i] * a); }
  // 먹선 원 (붓 굵기 변화 + 열린 구간)
  const ringW = 0.03 + 0.022 * Math.sin(ang * 1.3 + 0.8);
  if (Math.abs(r - 0.41) < ringW && !(ang > -2.2 && ang < -1.75)) c = INK;
  if (Math.abs(r - 0.41 - ringW) < 0.006 && ang > -0.6 && ang < 1.2) c = RIM;
  // 검 (오른쪽 위로) — 림 → 날
  const hx = 0.58, hy = 0.50, tx = 0.86, ty = 0.14;
  if (segDist(x, y, hx, hy, tx, ty) < 0.034) c = INK;
  if (segDist(x, y, hx, hy, tx, ty) < 0.022) c = STEEL;
  if (segDist(x, y, hx + 0.01, hy - 0.016, tx - 0.004, ty + 0.01) < 0.006) c = RIM;
  if (segDist(x, y, 0.54, 0.455, 0.63, 0.545) < 0.02) c = GOLD;
  if (segDist(x, y, 0.53, 0.55, 0.575, 0.505) < 0.018) c = hex('#5a3a1e');
  // 영웅 (림라이트 → 먹 본체)
  const limbs = [[0.46, 0.50, 0.44, 0.66, 0], [0.44, 0.66, 0.34, 0.74, 0], [0.34, 0.74, 0.30, 0.86, 0], [0.44, 0.66, 0.52, 0.76, 0], [0.52, 0.76, 0.56, 0.87, 0], [0.46, 0.52, 0.53, 0.56, 0], [0.53, 0.56, 0.57, 0.51, 0], [0.46, 0.52, 0.37, 0.60, 0], [0.37, 0.60, 0.33, 0.66, 0]];
  for (const s of limbs) if (segDist(x, y, s[0], s[1], s[2], s[3]) < 0.034) c = RIM;
  for (const s of limbs) if (segDist(x, y, s[0], s[1], s[2], s[3]) < 0.024) c = INK;
  // 몸통 테이퍼
  if (segDist(x, y, 0.462, 0.50, 0.442, 0.66) < 0.036) c = INK;
  if (segDist(x, y, 0.452, 0.52, 0.44, 0.62) < 0.007) c = HI;
  // 도복 자락
  if (y > 0.64 && y < 0.74 && x > 0.36 && x < 0.47 && (x - 0.36) > (0.74 - y) * 0.6) c = hex('#0E1220');
  // 머리 + 림 + 하이라이트
  const hr = Math.hypot(x - 0.47, y - 0.40);
  if (hr < 0.085) c = RIM;
  if (hr < 0.072) c = INK;
  if (hr > 0.05 && hr < 0.062 && Math.atan2(y - 0.40, x - 0.47) < -1.4 && Math.atan2(y - 0.40, x - 0.47) > -2.7) c = HI;
  // 두건 + 휘날리는 두 갈래 머리끈
  if (Math.abs(y - 0.375 + (x - 0.47) * 0.05) < 0.014 && Math.abs(x - 0.47) < 0.074) c = BAND;
  for (let i = 0; i < 2; i++) { const ox = 0.40, oy = 0.375 + i * 0.012; for (let t = 0; t < 1; t += 0.05) { const px = ox - t * 0.2, py = oy + Math.sin(t * 6 + i * 1.7) * 0.025 * t + t * 0.03; if (Math.hypot(x - px, y - py) < 0.013 * (1 - t * 0.5)) c = BAND; } }
  // 눈 (먹 위 흰 눈매)
  if (segDist(x, y, 0.49, 0.405, 0.525, 0.398) < 0.008) c = WHITE;
  return c;
}
function render(size) {
  const buf = Buffer.alloc(size * size * 4), S = 3;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    let r = 0, g = 0, b = 0;
    for (let sy = 0; sy < S; sy++) for (let sx = 0; sx < S; sx++) { const c = shade((x + (sx + 0.5) / S) / size, (y + (sy + 0.5) / S) / size); r += c[0]; g += c[1]; b += c[2]; }
    const i = (y * size + x) * 4; buf[i] = r / (S * S); buf[i + 1] = g / (S * S); buf[i + 2] = b / (S * S); buf[i + 3] = 255;
  }
  return png(size, buf);
}
for (const [name, size] of [['icon-192.png', 192], ['icon-512.png', 512], ['apple-touch-icon.png', 180]]) {
  writeFileSync(path.join(root, name), render(size));
  console.log('wrote', name, size);
}
