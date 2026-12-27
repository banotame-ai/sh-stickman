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
// 단위 좌표(0~1) 도형 목록 — 뒤에 있을수록 위에 칠함
const INK = hex('#14161f'), CREAM = hex('#FFF1D6'), RED = hex('#E2412F'), GOLD = hex('#FFB627'), GOLD2 = hex('#FF7A00'), WHITE = [255, 252, 244];
function shade(x, y) {
  // 반환: [r,g,b] (안티앨리어싱은 바깥에서 슈퍼샘플)
  let c = CREAM;
  const cx = 0.5, cy = 0.5, r = Math.hypot(x - cx, y - cy);
  // 연한 원 배경
  if (r < 0.40) c = [255, 226, 168];
  // 붓글씨 원 (한쪽이 열린 링)
  const ang = Math.atan2(y - cy, x - cx);
  const ringW = 0.035 + 0.02 * Math.sin(ang * 1.5 + 1);
  if (Math.abs(r - 0.40) < ringW && !(ang > -1.3 && ang < -0.75)) c = INK;
  // 검 (오른쪽 위로)
  const hx = 0.60, hy = 0.47, tx = 0.82, ty = 0.16;
  if (segDist(x, y, hx, hy, tx, ty) < 0.028) c = GOLD;
  if (segDist(x, y, hx + 0.005, hy - 0.01, tx - 0.01, ty + 0.012) < 0.008) c = WHITE;
  if (segDist(x, y, 0.565, 0.43, 0.64, 0.51) < 0.016) c = GOLD2; // 가드
  if (segDist(x, y, 0.56, 0.51, 0.60, 0.47) < 0.016) c = hex('#5a3a1e');
  // 졸라맨 (먹빛 선)
  const L = 0.03;
  const lines = [[0.47, 0.47, 0.47, 0.64], [0.47, 0.64, 0.38, 0.80], [0.47, 0.64, 0.57, 0.80], [0.47, 0.50, 0.58, 0.50], [0.47, 0.50, 0.37, 0.58]];
  for (const s of lines) if (segDist(x, y, ...s) < L) c = INK;
  // 머리
  const hr = Math.hypot(x - 0.47, y - 0.385);
  if (hr < 0.075) c = hr > 0.052 ? INK : WHITE;
  // 붉은 두건 + 꼬리
  if (Math.abs(y - 0.365) < 0.016 && Math.abs(x - 0.47) < 0.075) c = RED;
  if (segDist(x, y, 0.40, 0.365, 0.30, 0.34) < 0.014 || segDist(x, y, 0.40, 0.37, 0.31, 0.41) < 0.013) c = RED;
  // 눈
  if (Math.hypot(x - 0.50, y - 0.395) < 0.011) c = INK;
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
