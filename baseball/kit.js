/* BEBENO 棒球隊：球衣、字樣、號碼、隊徽、商品圖，全部用程式畫成 SVG。
   BBKit.jersey(規格, 'front'|'back', {name,num})  → 一件球衣
   BBKit.word('BEBENO', {...})                     → 圓胖彩虹字（不靠字型，筆畫自己畫）
   BBKit.num(89, {...})                            → 方塊號碼（外框＋內線）
   BBKit.logo()                                    → 隊徽（左紫右橘＋定位針棒球）
   球衣規格寫在 data.js 的 BB_UNIFORMS[].spec。 */
(function (W) {
'use strict';
var seq = 0;
function uid() { return 'bk' + (++seq); }
var PURPLE = '#3d2b6b', ORANGE = '#f08020', CREAM = '#f5ecd6', TEAL = '#12a79d', CORAL = '#ef6a5b', YELLOW = '#f6c343', GREEN = '#5bb65b', VIOLET = '#8a5cc9';
var RAINBOW = [CORAL, TEAL, YELLOW, ORANGE, GREEN, VIOLET];
var LINE = '#231a3a';

/* 字母：中心線，畫的時候用圓頭粗筆畫。[寬, 路徑]，高 70 */
var GLY = {
 A: [44, 'M0,70 L22,0 L44,70 M9,46 L35,46'],
 B: [43, 'M0,0 L0,70 M0,0 L24,0 A17,17 0 0 1 24,34 L0,34 M24,34 A18,18 0 0 1 24,70 L0,70'],
 C: [42, 'M42,12 Q32,0 22,0 Q0,0 0,35 Q0,70 22,70 Q32,70 42,58'],
 D: [46, 'M0,0 L0,70 L16,70 Q46,70 46,35 Q46,0 16,0 Z'],
 E: [36, 'M36,0 L0,0 L0,70 L36,70 M0,35 L28,35'],
 F: [36, 'M36,0 L0,0 L0,70 M0,35 L28,35'],
 G: [44, 'M42,12 Q32,0 22,0 Q0,0 0,35 Q0,70 22,70 Q44,70 44,40 L26,40'],
 H: [42, 'M0,0 L0,70 M42,0 L42,70 M0,35 L42,35'],
 I: [0, 'M0,0 L0,70'],
 J: [30, 'M30,0 L30,50 Q30,70 14,70 Q2,70 0,58'],
 K: [40, 'M0,0 L0,70 M38,0 L0,40 M14,28 L40,70'],
 L: [32, 'M0,0 L0,70 L32,70'],
 M: [54, 'M0,70 L0,0 L27,44 L54,0 L54,70'],
 N: [42, 'M0,70 L0,0 L42,70 L42,0'],
 O: [48, 'M24,0 Q48,0 48,35 Q48,70 24,70 Q0,70 0,35 Q0,0 24,0 Z'],
 P: [42, 'M0,70 L0,0 L23,0 A19,19 0 0 1 23,38 L0,38'],
 Q: [48, 'M24,0 Q48,0 48,35 Q48,70 24,70 Q0,70 0,35 Q0,0 24,0 Z M30,52 L46,72'],
 R: [42, 'M0,70 L0,0 L24,0 A18,18 0 0 1 24,36 L0,36 M22,36 L42,70'],
 S: [40, 'M40,12 Q32,0 20,0 Q2,0 2,17 Q2,32 20,35 Q40,38 40,53 Q40,70 20,70 Q6,70 0,58'],
 T: [44, 'M0,0 L44,0 M22,0 L22,70'],
 U: [44, 'M0,0 L0,46 Q0,70 22,70 Q44,70 44,46 L44,0'],
 V: [44, 'M0,0 L22,70 L44,0'],
 W: [60, 'M0,0 L14,70 L30,20 L46,70 L60,0'],
 X: [44, 'M0,0 L44,70 M44,0 L0,70'],
 Y: [44, 'M0,0 L22,36 L44,0 M22,36 L22,70'],
 Z: [42, 'M0,0 L42,0 L0,70 L42,70']
};
/* 數字：中心線，方頭粗筆畫，轉角切 45 度。寬 60（1 是 44）、高 100 */
var DIG = {
 0: [60, 'M14,0 L46,0 L60,14 L60,86 L46,100 L14,100 L0,86 L0,14 Z'],
 1: [44, 'M6,22 L26,2 L26,100 M6,100 L44,100'],
 2: [60, 'M0,20 L0,14 L14,0 L46,0 L60,14 L60,40 L0,82 L0,100 L52,100'],
 3: [60, 'M4,10 L14,0 L46,0 L60,14 L60,38 L48,50 L60,62 L60,86 L46,100 L14,100 L4,90 M48,50 L28,50'],
 4: [60, 'M46,92 L46,0 L40,0 L0,64 L0,72 L52,72'],
 5: [60, 'M52,0 L0,0 L0,44 L46,44 L60,58 L60,86 L46,100 L14,100 L4,90'],
 6: [60, 'M56,10 L46,0 L14,0 L0,14 L0,86 L14,100 L46,100 L60,86 L60,58 L46,44 L8,44'],
 7: [60, 'M0,8 L0,0 L60,0 L60,14 L28,94'],
 8: [60, 'M14,0 L46,0 L60,14 L60,36 L46,50 L60,64 L60,86 L46,100 L14,100 L0,86 L0,64 L14,50 L0,36 L0,14 Z M14,50 L46,50'],
 9: [60, 'M4,90 L14,100 L46,100 L60,86 L60,14 L46,0 L14,0 L0,14 L0,42 L14,56 L52,56']
};

function word(str, o) {
 o = o || {}; str = String(str).toUpperCase();
 var sw = o.sw || 17, gap = o.gap == null ? 7 : o.gap, cols = o.colors || RAINBOW, ol = o.outline || PURPLE, ow = o.ow == null ? 8 : o.ow;
 var xs = [], x = 0, i, g;
 for (i = 0; i < str.length; i++) { if (str[i] === ' ') { x += 24; xs.push(null); continue; } g = GLY[str[i]] || GLY.O; xs.push(x + sw / 2); x += g[0] + sw + gap; }
 var tw = x - gap, a = '', b = '', ci = 0;
 for (i = 0; i < str.length; i++) {
  if (xs[i] == null) continue; g = GLY[str[i]] || GLY.O;
  var cx = xs[i] + g[0] / 2, u = (cx - tw / 2) / (tw / 2), dy = (o.arch || 0) * u * u, rot = (o.tilt || 0) * u;
  var tr = ' transform="translate(' + xs[i].toFixed(1) + ',' + dy.toFixed(1) + ') rotate(' + rot.toFixed(1) + ' ' + g[0] / 2 + ' 35)" d="' + g[1] + '"';
  a += '<path' + tr + '/>'; b += '<path' + tr + ' stroke="' + cols[ci % cols.length] + '"/>'; ci++;
 }
 return { w: tw, sw: sw, ow: ow, svg: '<g fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="' + ol + '" stroke-width="' + (sw + 2 * ow) + '">' + a + '</g><g stroke-width="' + sw + '">' + b + '</g>' + (o.shine === false ? '' : '<g stroke="#fff" stroke-opacity=".28" stroke-width="2.4">' + a + '</g>') + '</g>' };
}
function num(n, o) {
 o = o || {}; var s = String(n), sw = o.sw || 22, x = 0, a = '', i, d;
 for (i = 0; i < s.length; i++) { d = DIG[s[i]] || DIG[0]; a += '<path transform="translate(' + x + ',0)" d="' + d[1] + '"/>'; x += d[0] + sw + 21; }
 var tw = x - sw - 21;
 return { w: tw, sw: sw, svg: '<g fill="none" stroke-linecap="square" stroke-linejoin="miter" stroke-miterlimit="3"><g stroke="' + (o.outline || PURPLE) + '" stroke-width="' + (sw + 14) + '">' + a + '</g><g stroke="' + (o.inline || '#fff') + '" stroke-width="' + (sw + 4.5) + '">' + a + '</g><g stroke="' + (o.fill || ORANGE) + '" stroke-width="' + sw + '">' + a + '</g></g>' };
}
/* 把字樣或號碼放進指定的框（中心點、最大寬高） */
function fit(m, cx, cy, maxW, maxH, baseH, pad) {
 var s = Math.min(maxW / (m.w + pad), maxH / (baseH + pad));
 return '<g transform="translate(' + (cx - m.w * s / 2).toFixed(1) + ',' + (cy - baseH * s / 2).toFixed(1) + ') scale(' + s.toFixed(3) + ')">' + m.svg + '</g>';
}
function wordSVG(str, o) {
 o = o || {}; var m = word(str, o), p = m.sw / 2 + m.ow + 2, ar = Math.abs(o.arch || 0);
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + (-p) + ' ' + (-p) + ' ' + (m.w + 2 * p) + ' ' + (70 + 2 * p + ar) + '" role="img" aria-label="' + str + '"' + (o.cls ? ' class="' + o.cls + '"' : '') + '>' + m.svg + '</svg>';
}

function logoInner() {
 return '<rect x="3" y="3" width="114" height="74" rx="13" fill="' + CREAM + '" stroke="' + ORANGE + '" stroke-width="3"/>' +
  '<path d="M60,9 H22 A11,11 0 0 0 11,20 V60 A11,11 0 0 0 22,71 H60 Z" fill="' + PURPLE + '"/>' +
  '<path d="M60,9 H98 A11,11 0 0 1 109,20 V60 A11,11 0 0 1 98,71 H60 Z" fill="' + ORANGE + '"/>' +
  '<path d="M22,54 C10,47 30,40 46,50 M76,42 C84,38 90,34 95,30" fill="none" stroke="' + CREAM + '" stroke-width="1.6" stroke-dasharray="3 2.6" stroke-linecap="round"/>' +
  '<path d="M60,66 C49,51 43,43 43,33 a17,17 0 1 1 34,0 C77,43 71,51 60,66 Z" fill="' + CREAM + '"/>' +
  '<circle cx="60" cy="33" r="11" fill="#fff" stroke="' + PURPLE + '" stroke-width="1.4"/>' +
  '<path d="M53,25 Q58,33 53,41 M67,25 Q62,33 67,41" fill="none" stroke="' + CORAL + '" stroke-width="1.3" stroke-linecap="round"/>' +
  '<path d="M92,31 l9,-7 3,1 -6,8 1,6 -2,1 -3,-5 -5,-3 1,-2 z" fill="' + CREAM + '"/>';
}
function logo(cls) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80" role="img" aria-label="BEBENO Baseball"' + (cls ? ' class="' + cls + '"' : '') + '>' + logoInner() + '</svg>'; }

/* 底紋 */
function patternDef(id, p) {
 var c = p.c, k, s = '';
 if (p.t === 'mandala') {
  var pet = '';
  for (k = 0; k < 8; k++) pet += '<ellipse cx="45" cy="26" rx="5.5" ry="14" transform="rotate(' + k * 45 + ' 45 45)"/>';
  var cor = '';
  [[0, 0], [90, 0], [0, 90], [90, 90]].forEach(function (q) { cor += '<g transform="translate(' + q[0] + ',' + q[1] + ')"><circle r="7"/><circle r="15" stroke-dasharray="2 3"/>'; for (k = 0; k < 8; k++) cor += '<ellipse cy="-11" rx="3" ry="6" transform="rotate(' + k * 45 + ')"/>'; cor += '</g>'; });
  s = '<pattern id="' + id + '" width="90" height="90" patternUnits="userSpaceOnUse" patternTransform="scale(.62)"><g fill="none" stroke="' + c + '" stroke-width="1.5">' + pet + '<circle cx="45" cy="45" r="6"/><circle cx="45" cy="45" r="31"/><circle cx="45" cy="45" r="37" stroke-dasharray="1.5 4"/>' + cor + '</g></pattern>';
 } else if (p.t === 'pin') {
  s = '<pattern id="' + id + '" width="19" height="19" patternUnits="userSpaceOnUse"><path d="M9.5,0V19" stroke="' + c + '" stroke-width="1.5"/></pattern>';
 } else if (p.t === 'grid') {
  s = '<pattern id="' + id + '" width="46" height="46" patternUnits="userSpaceOnUse"><path d="M0,23H46M23,0V46" stroke="' + c + '" stroke-width=".9" fill="none"/><path d="M0,0H46M0,0V46" stroke="' + c + '" stroke-width=".9" stroke-dasharray="2 4" fill="none"/></pattern>';
 } else if (p.t === 'dots') {
  var cs = p.cs || [c], pts = [[8, 10, 3], [40, 22, 2.2], [60, 6, 3.4], [22, 44, 2.6], [52, 52, 3], [10, 62, 2], [34, 66, 3.2], [66, 36, 2.2]];
  pts.forEach(function (q, i) { s += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + q[2] + '" fill="' + cs[i % cs.length] + '"/>'; });
  s = '<pattern id="' + id + '" width="72" height="72" patternUnits="userSpaceOnUse">' + s + '</pattern>';
 }
 return s;
}
function cuffArt(cf) {
 var a = cf.a || TEAL, b = cf.b || YELLOW, c = cf.c || '#ef6f8f', d = cf.d || PURPLE, s = '<rect width="102" height="28" fill="' + b + '"/>';
 if (cf.t === 'stripe') {
  s += '<rect width="102" height="7" y="3" fill="' + a + '"/><rect width="102" height="7" y="16" fill="' + (cf.c || a) + '"/>';
 } else if (cf.t === 'solid') {
  s = '<rect width="102" height="28" fill="' + a + '"/><rect width="102" height="3" y="21" fill="' + b + '"/>';
 } else {
  s += '<rect width="102" height="5.5" fill="' + a + '"/><rect width="102" height="5.5" y="22.5" fill="' + a + '"/>';
  [25.5, 76.5].forEach(function (x) {
   s += '<ellipse cx="' + (x - 11) + '" cy="14" rx="5" ry="2.2" fill="' + (cf.e || '#2f9e6e') + '"/><ellipse cx="' + (x + 11) + '" cy="14" rx="5" ry="2.2" fill="' + (cf.e || '#2f9e6e') + '"/>';
   for (var k = 0; k < 5; k++) s += '<circle cx="' + (x + 4.4 * Math.cos(k * 1.2566)).toFixed(1) + '" cy="' + (14 + 4.4 * Math.sin(k * 1.2566)).toFixed(1) + '" r="3.1" fill="' + c + '"/>';
   s += '<circle cx="' + x + '" cy="14" r="2" fill="' + b + '"/>';
  });
  [0, 51, 102].forEach(function (x) { s += '<path d="M' + (x - 5.5) + ',14 l5.5,-5.5 5.5,5.5 -5.5,5.5z" fill="' + d + '"/><path d="M' + (x - 2.5) + ',14 l2.5,-2.5 2.5,2.5 -2.5,2.5z" fill="' + a + '"/>'; });
 }
 return s;
}
function rng(seed) { var s = seed; return function () { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; }; }

var SLV = 'M164,88 L60,150 L22,262 L118,296 L150,215 C148,180 150,130 164,88 Z';
var CUFF = 'M22,262 L118,296 L128.3,270 L31.4,235.6 Z';
var REST = ' L436,88 C450,130 452,180 450,215 L450,556 C450,584 410,598 300,606 C190,598 150,584 150,556 L150,215 C148,180 150,130 164,88 Z';
var BODY_F = 'M236,60 C250,84 276,122 300,134 C324,122 350,84 364,60' + REST;
var BODY_B = 'M236,60 Q300,82 364,60' + REST;

function jersey(u, view, o) {
 o = o || {}; var id = uid(), back = view === 'back', body = u.body || CREAM, sl = u.sleeve || body, pipe = u.pipe || ORANGE, ln = u.line || LINE;
 var pat = u.pat, BODY = back ? BODY_B : BODY_F, name = o.name || u.name || 'RUDY', number = o.num == null ? (u.num == null ? 89 : u.num) : o.num;
 var wc = u.wc || RAINBOW, wo = u.wo || PURPLE, nm = u.numc || {}, r, k, s;
 var defs = '<clipPath id="' + id + 'b"><path d="' + BODY + '"/></clipPath><clipPath id="' + id + 's"><path d="' + SLV + '"/></clipPath><clipPath id="' + id + 'c"><path d="' + CUFF + '"/></clipPath>' +
  '<filter id="' + id + 'f" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5"/></filter><filter id="' + id + 'f2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2"/></filter>' +
  '<linearGradient id="' + id + 'g" gradientUnits="userSpaceOnUse" x1="150" x2="450" y1="0" y2="0"><stop offset="0" stop-opacity=".22"/><stop offset=".15" stop-opacity="0"/><stop offset=".85" stop-opacity="0"/><stop offset="1" stop-opacity=".22"/></linearGradient>' +
  '<linearGradient id="' + id + 'v" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="60" y2="606"><stop offset="0" stop-color="#fff" stop-opacity=".07"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".1"/></linearGradient>' +
  '<linearGradient id="' + id + 'h" gradientUnits="userSpaceOnUse" x1="55" x2="150" y1="150" y2="262"><stop offset="0" stop-opacity="0"/><stop offset=".55" stop-opacity=".03"/><stop offset="1" stop-opacity=".24"/></linearGradient>';
 if (pat) {
  defs += patternDef(id + 'p', pat);
  if (pat.fade) defs += '<linearGradient id="' + id + 'mg" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="' + (pat.from || 250) + '" y2="' + (pat.to || 480) + '"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="' + id + 'm" maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="640"><rect width="600" height="640" fill="url(#' + id + 'mg)"/></mask>';
 }
 /* 袖子 */
 var sx = '';
 if (u.extra === 'holi') { r = rng(u.seed || 7); var hc = ['#ff4f9a', '#f6c343', '#12a79d', '#8a5cc9', '#f08020', '#7ed957', '#3aa0ff'];
  for (k = 0; k < 9; k++) sx += '<circle cx="' + (30 + r() * 120).toFixed(0) + '" cy="' + (100 + r() * 170).toFixed(0) + '" r="' + (8 + r() * 20).toFixed(0) + '" fill="' + hc[Math.floor(r() * 6.99)] + '" opacity=".8"/>'; sx = '<g clip-path="url(#' + id + 's)" filter="url(#' + id + 'f2)">' + sx + '</g>'; }
 var cf = u.cuff || { t: 'floral' };
 var sleeve = '<path d="' + SLV + '" fill="' + sl + '"/>' +
  (pat && pat.sleeve !== false ? '<path d="' + SLV + '" fill="url(#' + id + 'p)" opacity="' + (pat.o || .6) + '"/>' : '') + sx +
  (cf.t === 'none' ? '' : '<g clip-path="url(#' + id + 'c)"><g transform="matrix(.943,.334,.334,-.943,22,262)">' + cuffArt(cf) + '</g></g><path d="M128.3,270 L31.4,235.6" stroke="' + ln + '" stroke-width="1.4" fill="none"/>') +
  '<path d="' + SLV + '" fill="url(#' + id + 'h)"/>' +
  '<path d="M134,268 L37,233" stroke="' + ln + '" stroke-opacity=".28" stroke-width="1" stroke-dasharray="3.5 3" fill="none"/>' +
  '<path d="' + SLV + '" fill="none" stroke="' + ln + '" stroke-width="2.4" stroke-linejoin="round"/>';
 var out = '<g>' + sleeve + '</g><g transform="translate(600,0) scale(-1,1)">' + sleeve + '</g>';
 /* 前面看得到的後領內側 */
 if (!back) out += '<path d="M236,60 Q300,80 364,60 C350,84 324,122 300,134 C276,122 250,84 236,60 Z" fill="' + (u.inner || body) + '"/><path d="M236,60 Q300,80 364,60 C350,84 324,122 300,134 C276,122 250,84 236,60 Z" fill="#000" opacity=".2"/><path d="M238,63 Q300,84 362,63" fill="none" stroke="' + pipe + '" stroke-width="6"/><path d="M236,60 Q300,80 364,60" fill="none" stroke="' + ln + '" stroke-width="2.2"/>';
 /* 身體 */
 out += '<path d="' + BODY + '" fill="' + body + '"/>';
 var inb = '';
 if (pat) inb += '<rect x="140" y="50" width="320" height="570" fill="url(#' + id + 'p)" opacity="' + (pat.o || .6) + '"' + (pat.fade ? ' mask="url(#' + id + 'm)"' : '') + '/>';
 if (u.extra === 'holi') { r = rng((u.seed || 7) + (back ? 5 : 0)); s = '';
  for (k = 0; k < 30; k++) { var hr = 10 + r() * 30, hx = 150 + r() * 300, hy = 90 + r() * 510, hcol = hc[Math.floor(r() * 6.99)]; s += '<circle cx="' + hx.toFixed(0) + '" cy="' + hy.toFixed(0) + '" r="' + hr.toFixed(0) + '" fill="' + hcol + '" opacity=".8"/><circle cx="' + (hx + hr * .9).toFixed(0) + '" cy="' + (hy - hr * .7).toFixed(0) + '" r="' + (hr * .42).toFixed(0) + '" fill="' + hcol + '" opacity=".8"/><circle cx="' + (hx - hr * .8).toFixed(0) + '" cy="' + (hy + hr * .9).toFixed(0) + '" r="' + (hr * .3).toFixed(0) + '" fill="' + hcol + '" opacity=".8"/>'; }
  inb += '<g filter="url(#' + id + 'f2)">' + s + '</g>'; s = '';
  for (k = 0; k < 46; k++) s += '<circle cx="' + (150 + r() * 300).toFixed(0) + '" cy="' + (80 + r() * 520).toFixed(0) + '" r="' + (1.5 + r() * 5).toFixed(1) + '" fill="' + hc[Math.floor(r() * 6.99)] + '"/>';
  inb += s; }
 if (u.extra === 'map') {
  inb += '<g fill="none" stroke="' + (u.xc || CREAM) + '" stroke-linecap="round"><path d="M170,' + (back ? 500 : 470) + ' C230,390 330,540 432,440" stroke-width="2.2" stroke-dasharray="2 7"/><path d="M185,560 C260,520 350,590 420,540" stroke-width="1.6" stroke-dasharray="2 7" opacity=".7"/></g>';
  [[170, back ? 500 : 470, ORANGE], [432, 440, YELLOW], [420, 540, CORAL]].forEach(function (q) { inb += '<path transform="translate(' + q[0] + ',' + q[1] + ')" d="M0,0 C-7,-9 -10,-13 -10,-19 a10,10 0 1 1 20,0 C10,-13 7,-9 0,0Z" fill="' + q[2] + '" stroke="' + ln + '" stroke-width="1"/><circle cx="' + q[0] + '" cy="' + (q[1] - 19) + '" r="3.6" fill="#fff"/>'; });
 }
 if (u.extra === 'diya') { s = '';
  for (k = 0; k < 9; k++) { var dx = 176 + k * 31, dy2 = 562 + Math.round(13 * Math.sin(k / 8 * Math.PI)); s += '<g transform="translate(' + dx + ',' + dy2 + ') scale(1.45)"><path d="M0,-4 C-6,-11 -2,-17 0,-22 C2,-17 6,-11 0,-4Z" fill="#ffd45c"/><path d="M0,-6 C-2.5,-10 -1,-13 0,-16 C1,-13 2.5,-10 0,-6Z" fill="#fff6c8"/><path d="M-10,-3 Q0,9 10,-3 Z" fill="' + (u.xc || ORANGE) + '"/><circle cy="-12" r="13" fill="#ffd45c" opacity=".13"/></g>'; }
  inb += s; }
 if (u.extra === 'knit') { s = 'M150,470'; for (k = 0; k <= 20; k++) s += ' L' + (150 + k * 15) + ',' + (k % 2 ? 452 : 470);
  inb += '<rect x="150" y="440" width="300" height="42" fill="' + (u.xb || '#fff') + '" opacity=".14"/><path d="' + s + '" fill="none" stroke="' + (u.xc || '#fff') + '" stroke-width="3.2" stroke-linejoin="round"/><path d="M150,440H450M150,482H450" stroke="' + (u.xc || '#fff') + '" stroke-width="2.4"/><path d="M157,492H450" stroke="' + (u.xd || YELLOW) + '" stroke-width="3" stroke-dasharray="3 12" stroke-linecap="round"/>'; }
 /* 布料明暗 */
 inb += '<rect x="140" y="50" width="320" height="570" fill="url(#' + id + 'g)"/><rect x="140" y="50" width="320" height="570" fill="url(#' + id + 'v)"/>' +
  '<g filter="url(#' + id + 'f)" fill="none" stroke-linecap="round"><g stroke="#000" stroke-opacity=".1" stroke-width="9"><path d="M156,232 Q200,268 214,332"/><path d="M444,232 Q400,268 386,332"/><path d="M176,468 Q192,520 180,596"/><path d="M424,468 Q408,520 420,596"/><path d="M246,520 Q252,560 244,604"/><path d="M354,520 Q348,560 356,604"/>' + (back ? '<path d="M240,74 Q300,100 360,74"/>' : '<path d="M228,70 C244,98 272,134 300,150 C328,134 356,98 372,70"/>') + '</g><g stroke="#fff" stroke-opacity=".13" stroke-width="10"><path d="M202,150 Q216,250 206,380"/><path d="M398,150 Q384,250 394,380"/></g></g>';
 /* 下襬車線 */
 inb += '<path d="M150,546 C150,574 190,588 300,596 C410,588 450,574 450,546" fill="none" stroke="' + ln + '" stroke-opacity=".3" stroke-width="1.1" stroke-dasharray="3.5 3"/>';
 /* 滾邊 */
 var p2 = u.pipe2 ? function (d) { return '<path d="' + d + '" fill="none" stroke="' + u.pipe2 + '" stroke-width="1.8"/>'; } : function () { return ''; };
 function piping(d) { return '<path d="' + d + '" fill="none" stroke="' + ln + '" stroke-opacity=".75" stroke-width="9.6"/><path d="' + d + '" fill="none" stroke="' + pipe + '" stroke-width="7"/>' + p2(d); }
 if (back) inb += piping('M228,62 Q300,90 372,62');
 else {
  inb += '<rect x="296" y="134" width="8" height="480" fill="#000" opacity=".05"/>' + piping('M231,62 C246,88 272,124 291,138 L291,612') + piping('M369,62 C354,88 328,124 309,138 L309,612');
  [160, 306, 380, 454, 528].forEach(function (y) { inb += '<circle cx="300" cy="' + (y + 1.2) + '" r="5.6" fill="#000" opacity=".22"/><circle cx="300" cy="' + y + '" r="5.6" fill="' + (u.btn || body) + '" stroke="' + ln + '" stroke-width="1"/><circle cx="298.2" cy="' + y + '" r=".9" fill="' + ln + '"/><circle cx="301.8" cy="' + y + '" r=".9" fill="' + ln + '"/>'; });
 }
 out += '<g clip-path="url(#' + id + 'b)">' + inb + '</g><path d="' + BODY + '" fill="none" stroke="' + ln + '" stroke-width="2.4" stroke-linejoin="round"/>';
 /* 字與號碼 */
 var no = { fill: nm.f || ORANGE, outline: nm.o || wo, inline: nm.i || '#fff' };
 if (back) {
  out += '<g transform="translate(281,97) scale(.32)">' + logoInner() + '</g>';
  out += fit(word(name, { colors: u.nc || wc, outline: wo, arch: 9, tilt: 5 }), 300, 180, 236, 62, 70, 36);
  out += fit(num(number, no), 300, 322, 250, 176, 100, 40);
 } else {
  var wd = u.word || 'BEBENO';
  out += fit(word(wd, { colors: wc, outline: wo, arch: wd.length > 7 ? 7 : 10, tilt: 4 }), 300, 236, 296, 82, 70, 36);
  out += fit(num(number, no), 384, 336, 112, 68, 100, 40);
 }
 /* 臂章 */
 if (u.patch !== false) {
  var champs = '<g transform="rotate(-8)"><path d="M-25,-14 H-10 V-19 H12 L26,-13 L23,-4 L26,5 H-25 L-22,-4 Z" fill="' + PURPLE + '" stroke="' + ORANGE + '" stroke-width="2" stroke-linejoin="round"/><path d="M-21,7 H19 V14 H-21 L-18,10.5 Z" fill="' + CREAM + '" stroke="' + ORANGE + '" stroke-width="1.4"/><text x="1" y="1.5" font-size="7" font-weight="800" font-family="Georgia,serif" text-anchor="middle" fill="' + CREAM + '" letter-spacing=".3">CHAMPIONS</text><path d="M-5,-17 h5 v2.5 a2.5,2.5 0 0 1 -5,0z" fill="' + YELLOW + '"/><circle cx="22" cy="10.5" r="4" fill="#fff" stroke="' + ORANGE + '" stroke-width="1"/></g>';
  var gopill = '<rect x="-27" y="-9.5" width="54" height="19" rx="9.5" fill="' + ORANGE + '" stroke="' + PURPLE + '" stroke-width="1.8"/><circle cx="-17" cy="0" r="7.6" fill="' + CREAM + '" stroke="' + PURPLE + '" stroke-width="1.2"/><circle cx="-17" cy="0" r="3.6" fill="#fff" stroke="' + CORAL + '" stroke-width=".9"/><text x="7" y="-.4" font-size="5.6" font-weight="800" font-family="Arial,sans-serif" text-anchor="middle" fill="#fff">BEBENO GO</text><text x="7" y="5.2" font-size="2.9" font-weight="700" font-family="Arial,sans-serif" text-anchor="middle" fill="#fff" letter-spacing=".3">WHERE ON EARTH</text>';
  out += '<g transform="translate(94,186) rotate(18)">' + (back ? gopill : champs) + '</g><g transform="translate(506,186) rotate(-18)">' + (back ? champs : gopill) + '</g>';
 }
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="8 44 584 576" role="img" aria-label="' + (o.alt || '') + '"' + (o.cls ? ' class="' + o.cls + '"' : '') + '><defs>' + defs + '</defs>' + out + '</svg>';
}

/* 商品圖 */
function frame(inner, bg) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-hidden="true"><rect width="400" height="400" fill="' + (bg || 'none') + '"/>' + inner + '</svg>'; }
var ITEMS = {
 cap: function (c) { c = c || {}; var a = c.a || PURPLE, b = c.b || ORANGE;
  return frame('<ellipse cx="205" cy="318" rx="150" ry="16" fill="#000" opacity=".18"/><path d="M40,262 C18,270 14,298 30,306 C100,284 190,276 262,276 L352,250 Z" fill="' + b + '" stroke="' + LINE + '" stroke-width="3" stroke-linejoin="round"/><path d="M62,290 C120,276 190,268 250,268" fill="none" stroke="' + LINE + '" stroke-opacity=".35" stroke-width="1.4" stroke-dasharray="4 3"/><path d="M72,258 C70,140 150,84 222,84 C296,84 352,146 352,250 C270,236 150,240 72,258 Z" fill="' + a + '" stroke="' + LINE + '" stroke-width="3" stroke-linejoin="round"/><path d="M222,84 C190,130 176,190 176,244 M222,84 C262,120 286,180 290,240" fill="none" stroke="#000" stroke-opacity=".28" stroke-width="2"/><path d="M72,258 C150,240 270,236 352,250" fill="none" stroke="' + b + '" stroke-width="5"/><circle cx="222" cy="84" r="9" fill="' + b + '" stroke="' + LINE + '" stroke-width="2"/><g transform="translate(96,128) scale(.72)">' + logoInner() + '</g>'); },
 pennant: function () { var m = word('BEBENO', { sw: 17 });
  return frame('<rect x="52" y="60" width="9" height="290" rx="4" fill="#c9a26a" stroke="' + LINE + '" stroke-width="2"/><path d="M61,96 L372,190 L61,284 Z" fill="' + PURPLE + '" stroke="' + LINE + '" stroke-width="3" stroke-linejoin="round"/><path d="M61,96 L92,105.4 V274.6 L61,284 Z" fill="' + ORANGE + '"/><path d="M92,112 L340,190 L92,268" fill="none" stroke="' + YELLOW + '" stroke-width="2" stroke-dasharray="2 6" stroke-linecap="round"/><g transform="translate(108,170) scale(.44)">' + m.svg + '</g><g transform="translate(108,214) scale(.3)">' + logoInner() + '</g>'); },
 ball: function () {
  return frame('<ellipse cx="200" cy="330" rx="110" ry="14" fill="#000" opacity=".2"/><circle cx="200" cy="200" r="120" fill="#fbf7ec" stroke="' + LINE + '" stroke-width="3"/><path d="M120,112 Q190,200 120,288 M280,112 Q210,200 280,288" fill="none" stroke="' + CORAL + '" stroke-width="4"/><g stroke="' + CORAL + '" stroke-width="3" stroke-linecap="round">' + [0, 1, 2, 3, 4, 5, 6].map(function (i) { var y = 128 + i * 24, d = 34 - Math.abs(i - 3) * 9; return '<path d="M' + (114 + d) + ',' + y + ' l14,-5 M' + (286 - d) + ',' + y + ' l-14,-5"/>'; }).join('') + '</g><circle cx="165" cy="150" r="60" fill="#fff" opacity=".5"/><text x="200" y="212" text-anchor="middle" font-size="19" font-family="Georgia,serif" font-style="italic" fill="' + PURPLE + '" opacity=".4">(   )</text>'); },
 cup: function () { var st = '';
  ['P', 'C', '1B', '2B', 'SS', 'CF'].forEach(function (p, i) { var x = 138 + i * 25, t = (i - 2.5) * 5; st += '<g transform="rotate(' + t + ' ' + x + ' 260)"><rect x="' + (x - 9) + '" y="' + (58 + (i % 2) * 16) + '" width="18" height="190" rx="4" fill="#f1dcb1" stroke="' + LINE + '" stroke-width="2"/><text x="' + x + '" y="' + (84 + (i % 2) * 16) + '" text-anchor="middle" font-size="11" font-weight="800" font-family="Arial,sans-serif" fill="' + PURPLE + '">' + p + '</text></g>'; });
  return frame('<ellipse cx="200" cy="352" rx="96" ry="12" fill="#000" opacity=".2"/>' + st + '<path d="M112,196 H288 L270,344 Q200,356 130,344 Z" fill="' + ORANGE + '" stroke="' + LINE + '" stroke-width="3" stroke-linejoin="round"/><path d="M117,236 H283 L279,268 H121 Z" fill="' + TEAL + '"/><path d="M119,252 H281" stroke="' + YELLOW + '" stroke-width="5" stroke-dasharray="2 10" stroke-linecap="round"/><ellipse cx="200" cy="196" rx="88" ry="12" fill="#c98a4a" stroke="' + LINE + '" stroke-width="3"/><g transform="translate(164,284) scale(.6)">' + logoInner() + '</g>'); },
 finger: function () {
  return frame('<ellipse cx="200" cy="356" rx="90" ry="12" fill="#000" opacity=".2"/><path d="M178,40 a22,22 0 0 1 44,0 V170 h60 a26,26 0 0 1 26,26 V300 a44,44 0 0 1 -44,44 H150 a44,44 0 0 1 -44,-44 V210 a26,26 0 0 1 26,-26 h46 Z" fill="' + ORANGE + '" stroke="' + LINE + '" stroke-width="3" stroke-linejoin="round"/><path d="M222,184 V232 M262,184 V226" stroke="' + LINE + '" stroke-opacity=".35" stroke-width="3" stroke-linecap="round"/><g transform="translate(150,246) scale(.62)">' + num(0, { sw: 20 }).svg + '</g><text x="246" y="306" font-size="52" font-weight="800" font-family="Arial,sans-serif" fill="' + CREAM + '" stroke="' + PURPLE + '" stroke-width="5" paint-order="stroke" text-anchor="middle">W</text>'); }
};
function item(k, c) { return ITEMS[k] ? ITEMS[k](c) : ''; }

/* 球場平面圖 */
function park(lab) {
 lab = lab || {}; var id = uid(), s = '';
 var FENCE = 'M148,330 C190,170 310,143 400,143 C490,143 610,170 652,330';
 s += '<defs><clipPath id="' + id + 'f"><path d="' + FENCE + ' L400,592 Z"/></clipPath><pattern id="' + id + 'm" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="13" height="26" fill="#fff" opacity=".05"/></pattern><pattern id="' + id + 'w" width="34" height="18" patternUnits="userSpaceOnUse"><rect width="34" height="18" fill="' + YELLOW + '"/><rect width="34" height="3.5" fill="' + TEAL + '"/><rect y="14.5" width="34" height="3.5" fill="' + TEAL + '"/><circle cx="9" cy="9" r="3.3" fill="#ef6f8f"/><path d="M21,9 l4,-4 4,4 -4,4z" fill="' + PURPLE + '"/></pattern></defs>';
 /* 看台 */
 s += '<path d="M86,356 C120,120 300,70 400,70 C500,70 680,120 714,356 L707,395 L400,702 L93,395 Z" fill="#241a44" stroke="#4b3a80" stroke-width="2" stroke-linejoin="round"/>';
 s += '<path d="M112,350 C150,150 310,100 400,100 C490,100 650,150 688,350" fill="none" stroke="' + PURPLE + '" stroke-width="34"/><path d="M112,350 C150,150 310,100 400,100 C490,100 650,150 688,350" fill="none" stroke="#6a52b0" stroke-width="34" stroke-dasharray="3 22" opacity=".5"/>';
 s += '<path d="M127,361 L400,634 L673,361 L652,330 L400,592 L148,330 Z" fill="#35873f"/>';
 s += '<path d="M113,375 L400,663 L687,375" fill="none" stroke="' + ORANGE + '" stroke-width="40" stroke-linejoin="round"/><path d="M113,375 L400,663 L687,375" fill="none" stroke="#c9650f" stroke-width="40" stroke-dasharray="2 20" opacity=".55"/><path d="M318,581 L400,663 L482,581" fill="none" stroke="' + TEAL + '" stroke-width="40" stroke-linejoin="round"/><path d="M318,581 L400,663 L482,581" fill="none" stroke="#0b7d75" stroke-width="40" stroke-dasharray="2 20" opacity=".6"/>';
 /* 草皮＋世界地圖紋 */
 s += '<path d="' + FENCE + ' L400,592 Z" fill="#3f9a4e"/><g clip-path="url(#' + id + 'f)"><rect x="100" y="100" width="600" height="520" fill="url(#' + id + 'm)"/><g fill="#57b862" opacity=".85"><path d="M215,250 q22,-26 56,-18 q20,6 14,28 q-6,20 -26,22 q-10,22 -24,6 q-30,-8 -20,-38z"/><path d="M276,318 q18,-6 24,12 q6,26 -10,50 q-14,6 -14,-18 q-10,-24 0,-44z"/><path d="M372,214 q20,-14 40,-4 q12,8 0,18 q-24,10 -40,-2z"/><path d="M378,250 q26,-10 44,8 q10,28 -8,58 q-16,14 -22,-12 q-22,-26 -14,-54z"/><path d="M436,206 q46,-22 96,2 q26,16 8,36 q-30,18 -60,6 q-34,2 -44,-18z"/><path d="M536,300 q22,-8 34,8 q4,16 -16,20 q-22,0 -18,-28z"/></g></g>';
 /* 內野 */
 s += '<path d="M400,592 L282,474 Q400,372 518,474 Z" fill="#c98a4a"/><path d="M400,566 L332,498 L400,430 L468,498 Z" fill="#3f9a4e"/><path d="M400,592 L148,340 M400,592 L652,340" stroke="#fff" stroke-width="2.4"/><circle cx="400" cy="508" r="9" fill="#c98a4a"/><g fill="#fff"><rect x="394" y="424" width="12" height="12" transform="rotate(45 400 430)"/><rect x="462" y="492" width="12" height="12" transform="rotate(45 468 498)"/><rect x="326" y="492" width="12" height="12" transform="rotate(45 332 498)"/><path d="M394,582 h12 v6 l-6,6 -6,-6z"/></g>';
 /* 全壘打牆（花邊） */
 s += '<path d="' + FENCE + '" fill="none" stroke="' + LINE + '" stroke-width="15"/><path d="' + FENCE + '" fill="none" stroke="url(#' + id + 'w)" stroke-width="11"/>';
 /* 記分板、定位針、茶水間、嘟嘟車 */
 s += '<rect x="250" y="76" width="92" height="40" rx="4" fill="#12101e" stroke="' + YELLOW + '" stroke-width="2"/><g fill="' + YELLOW + '">' + [0, 1, 2, 3, 4, 5].map(function (i) { return '<rect x="' + (257 + i * 14) + '" y="83" width="10" height="11" rx="1.5" opacity="' + (.5 + (i % 3) * .2) + '"/>'; }).join('') + '</g><rect x="257" y="99" width="78" height="11" rx="1.5" fill="' + TEAL + '"/>';
 s += '<path d="M400,138 C376,104 364,88 364,66 a36,36 0 1 1 72,0 C436,88 424,104 400,138 Z" fill="' + ORANGE + '" stroke="#fff" stroke-width="3"/><circle cx="400" cy="66" r="19" fill="#fff"/><path d="M389,54 Q397,66 389,78 M411,54 Q403,66 411,78" fill="none" stroke="' + CORAL + '" stroke-width="2"/>';
 s += '<g transform="translate(560,196)"><rect x="-22" y="-12" width="44" height="26" rx="3" fill="' + CREAM + '" stroke="' + LINE + '" stroke-width="2"/><path d="M-27,-12 h54 l-6,-13 h-42z" fill="' + CORAL + '" stroke="' + LINE + '" stroke-width="2" stroke-linejoin="round"/><path d="M-7,-2 h14 l-2,12 h-10z" fill="' + ORANGE + '" stroke="' + LINE + '" stroke-width="1.4"/></g>';
 s += '<g transform="translate(240,198)"><path d="M-22,8 v-14 q2,-14 18,-14 h14 q10,0 12,12 l2,16 z" fill="' + YELLOW + '" stroke="' + LINE + '" stroke-width="2" stroke-linejoin="round"/><path d="M-12,-14 h18 v9 h-20 z" fill="#bfe6f0" stroke="' + LINE + '" stroke-width="1.4"/><circle cx="-12" cy="10" r="5.5" fill="' + LINE + '"/><circle cx="14" cy="10" r="5.5" fill="' + LINE + '"/><rect x="-22" y="-2" width="46" height="4" fill="' + TEAL + '"/></g>';
 /* 標示 */
 function tag(x, y, t, a) { return t ? '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '" font-size="23" font-weight="800" font-family="Anek Latin,Noto Sans TC,sans-serif" fill="#fff" stroke="#12101e" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + t + '</text>' : ''; }
 s += tag(178, 368, lab.lf) + tag(400, 180, lab.cf) + tag(622, 368, lab.rf) + tag(400, 28, lab.pin) + tag(560, 242, lab.chai) + tag(240, 242, lab.tuk) + tag(240, 66, lab.board);
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="20 0 760 716" role="img" aria-label="' + (lab.alt || '') + '">' + s + '</svg>';
}

W.BBKit = { jersey: jersey, word: word, wordSVG: wordSVG, num: num, logo: logo, logoInner: logoInner, item: item, park: park, C: { purple: PURPLE, orange: ORANGE, cream: CREAM, teal: TEAL, coral: CORAL, yellow: YELLOW, green: GREEN, violet: VIOLET }, RAINBOW: RAINBOW };
})(window);
