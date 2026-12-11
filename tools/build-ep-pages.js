#!/usr/bin/env node
/* 產生《這是哪裡啦？！》每集獨立頁面：ep/<id>/index.html
 * 資料來源：map/episodes.json（加新一集時，在那裡加一筆並填 published 上架日，再跑這支）
 * 用法：在 repo 根目錄執行  node tools/build-ep-pages.js
 * 會一併更新 sitemap.xml 裡的集數頁網址（<!-- ep-pages --> 區塊）。
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://abulaboy.github.io/bebeno-go/';
const SUB = 'https://www.youtube.com/@bebeno_go?sub_confirmation=1';

const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'map/episodes.json'), 'utf8'));
// episodes.json 是新的在前；頁面的上一集／下一集照播出順序排
const eps = data.episodes.slice().reverse();

const esc = s => String(s == null ? '' : s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const mmss = t => { t = Math.max(0, Math.round(t || 0)); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); };
const thumb = (id, q) => `https://i.ytimg.com/vi/${id}/${q || 'hqdefault'}.jpg`;

function page(e, i) {
  const prev = eps[i - 1], next = eps[i + 1];
  const full = `這是哪裡啦？！${e.ep} ${e.title}`;
  const url = `${SITE}ep/${e.id}/`;
  const watch = `https://www.youtube.com/watch?v=${e.youtubeId}`;
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: full,
    description: e.summary,
    thumbnailUrl: [thumb(e.youtubeId, 'maxresdefault'), thumb(e.youtubeId, 'hqdefault')],
    uploadDate: e.published,
    contentUrl: watch,
    embedUrl: `https://www.youtube.com/embed/${e.youtubeId}`,
    inLanguage: 'zh-Hant',
    publisher: { '@type': 'Organization', name: 'BEBENO go', logo: { '@type': 'ImageObject', url: SITE + 'logo.jpg' } }
  };
  const points = (e.points || []).map(p => {
    const t = typeof p.t === 'number'
      ? `<a class="t" href="${watch}&amp;t=${Math.round(p.t)}s" target="_blank" rel="noopener">▶ ${mmss(p.t)}</a>` : '';
    const m = p.map ? `<a class="m" href="${esc(p.map)}" target="_blank" rel="noopener">地圖</a>` : '';
    return `<li><span class="r">${esc(p.route)}</span><span class="n">${esc(p.name)}</span>${t}${m}</li>`;
  }).join('\n      ');
  return `<!doctype html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(full)}｜BEBENO go</title>
<meta name="description" content="${esc(e.summary)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="video.episode">
<meta property="og:site_name" content="BEBENO go">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(e.summary)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${thumb(e.youtubeId)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" sizes="64x64" href="../../icon-64.png">
<link rel="apple-touch-icon" href="../../icon-180.png">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>
:root{--brown:#3b1d0b;--cream:#fbf1dc;--paper:#fff8e8;--gold:#d9a02b;--saffron:#e8782a;--teal:#1f7a7a;--ink:#2b1607;--muted:#7a5a3f}
*{box-sizing:border-box}
body{margin:0;background:var(--cream);color:var(--ink);font-family:"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif;line-height:1.7}
header{background:var(--brown);color:var(--cream)}
header .bar{max-width:880px;margin:0 auto;padding:10px 16px;display:flex;align-items:center;gap:10px}
header a{color:var(--cream);text-decoration:none;display:flex;align-items:center;gap:8px;font-weight:700}
header img{width:36px;height:36px;object-fit:contain}
main{max-width:880px;margin:0 auto;padding:20px 16px 40px}
.crumb{font-size:14px;color:var(--muted)}
.crumb a{color:var(--teal)}
h1{font-size:clamp(22px,5vw,32px);line-height:1.35;margin:8px 0 14px}
h1 small{display:block;font-size:15px;color:var(--saffron);letter-spacing:.05em}
.video{position:relative;aspect-ratio:16/9;background:#000;border-radius:10px;overflow:hidden}
.video button{all:unset;cursor:pointer;position:absolute;inset:0;display:block}
.video img{width:100%;height:100%;object-fit:cover;display:block}
.video .play{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:76px;height:54px;border-radius:14px;background:#e62117;display:grid;place-items:center}
.video .play::after{content:"";border-left:22px solid #fff;border-top:13px solid transparent;border-bottom:13px solid transparent;margin-left:5px}
.video button:focus-visible{outline:3px solid var(--gold);outline-offset:-3px}
.video iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.summary{font-size:17px;margin:16px 0}
.actions{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 24px}
.btn{display:inline-block;padding:10px 18px;border-radius:999px;background:var(--saffron);color:#fff;text-decoration:none;font-weight:700}
.btn.ghost{background:transparent;color:var(--brown);border:2px solid var(--brown)}
h2{font-size:20px;margin:28px 0 8px}
ul.pts{list-style:none;padding:0;margin:0;display:grid;gap:8px}
ul.pts li{background:var(--paper);border-radius:8px;padding:10px 12px;display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 10px}
.r{font-size:13px;color:#fff;background:var(--teal);border-radius:4px;padding:0 6px}
.n{flex:1 1 240px}
.t,.m{font-size:14px;color:var(--teal);white-space:nowrap}
nav.pn{display:flex;justify-content:space-between;gap:10px;margin-top:32px;flex-wrap:wrap}
nav.pn a{color:var(--teal)}
footer{text-align:center;font-size:13px;color:var(--muted);padding:20px 16px}
footer a{color:var(--teal)}
</style>
</head>
<body>
<header><div class="bar"><a href="../../"><img src="../../logo.png" alt="">BEBENO go</a></div></header>
<main>
  <div class="crumb"><a href="../../">首頁</a> › <a href="../../map/">這是哪裡啦？！地圖</a> › ${esc(e.ep)}</div>
  <h1><small>這是哪裡啦？！${esc(e.ep)}</small>${esc(e.title)}</h1>
  <div class="video" id="v">
    <button type="button" aria-label="播放影片：${esc(full)}"><img src="${thumb(e.youtubeId)}" alt="${esc(full)} 影片縮圖" width="480" height="360"><span class="play"></span></button>
  </div>
  <p class="summary">${esc(e.summary)}</p>
  <div class="actions">
    <a class="btn" href="${SUB}" target="_blank" rel="noopener">訂閱 BEBENO go</a>
    <a class="btn ghost" href="../../map/#${esc(e.id)}">在地圖上看這集</a>
    <a class="btn ghost" href="${watch}" target="_blank" rel="noopener">到 YouTube 看</a>
  </div>
  <h2>這集去了哪裡</h2>
  <p class="crumb">點時間直接跳到影片那一段；點「地圖」開 Google 地圖。</p>
  <ul class="pts">
      ${points}
  </ul>
  <nav class="pn">
    <span>${prev ? `<a href="../${prev.id}/">← ${esc(prev.ep)} ${esc(prev.title)}</a>` : ''}</span>
    <span>${next ? `<a href="../${next.id}/">${esc(next.ep)} ${esc(next.title)} →</a>` : ''}</span>
  </nav>
</main>
<footer>© BEBENO go・<a href="../../">回首頁</a>・<a href="${SUB}" target="_blank" rel="noopener">YouTube 頻道</a></footer>
<script>
document.querySelector('#v button').addEventListener('click',function(){
  var f=document.createElement('iframe');
  f.src='https://www.youtube-nocookie.com/embed/${e.youtubeId}?autoplay=1&rel=0';
  f.title=${JSON.stringify(full)};
  f.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
  f.allowFullscreen=true;
  var v=document.getElementById('v');v.innerHTML='';v.appendChild(f);
});
</script>
</body>
</html>
`;
}

eps.forEach((e, i) => {
  if (!e.youtubeId || !e.published) { console.log('跳過（沒有 youtubeId 或 published）：' + e.id); return; }
  const dir = path.join(ROOT, 'ep', e.id);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), page(e, i));
  console.log('寫入 ep/' + e.id + '/index.html');
});

// 更新 sitemap.xml 的集數頁區塊
const smPath = path.join(ROOT, 'sitemap.xml');
let sm = fs.readFileSync(smPath, 'utf8');
const block = '  <!-- ep-pages -->\n' + eps.filter(e => e.youtubeId && e.published)
  .map(e => `  <url><loc>${SITE}ep/${e.id}/</loc><lastmod>${e.published}</lastmod></url>`).join('\n') + '\n  <!-- /ep-pages -->\n';
if (/  <!-- ep-pages -->[\s\S]*?<!-- \/ep-pages -->\n/.test(sm)) sm = sm.replace(/  <!-- ep-pages -->[\s\S]*?<!-- \/ep-pages -->\n/, block);
else sm = sm.replace('</urlset>', block + '</urlset>');
fs.writeFileSync(smPath, sm);
console.log('已更新 sitemap.xml');
