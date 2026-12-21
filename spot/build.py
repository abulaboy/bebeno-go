#!/usr/bin/env python3
"""SPOT 景點頁產生器：讀 src/SPOT.xx.md（Muse 文稿）＋ extra.json（主圖、類似地點），輸出 NN.html 與 index.html。
用法：python3 spot/build.py   （在 repo 根目錄或 spot/ 都可以）"""
import json, re, html, os, glob, urllib.parse
D=os.path.dirname(os.path.abspath(__file__))
EX=json.load(open(os.path.join(D,'extra.json'),encoding='utf-8'))
SP=json.load(open(os.path.join(D,'..','map','spots.json'),encoding='utf-8'))
SP=SP if isinstance(SP,list) else SP['spots']; SPM={s['id']:s for s in SP}
CR=json.load(open(os.path.join(D,'credits.json'),encoding='utf-8'))
def lic_url(l):
    m=re.match(r'CC (BY(?:-SA)?) ([\d.]+)(?: (\w+))?$',l)
    if not m: return ''
    return 'https://creativecommons.org/licenses/'+m.group(1).lower()+'/'+m.group(2)+'/'+(m.group(3).lower()+'/' if m.group(3) else '')
def credit(name):
    a,l=CR.get(name.replace('_',' '),['',''])
    who=esc(a) if a else '作者見原檔'
    lu=lic_url(l); lic=(f'<a href="{lu}" target="_blank" rel="noopener license">{esc(l)}</a>' if lu else esc(l or '授權見原檔'))
    return f'<a href="{esc(fpage(name))}" target="_blank" rel="noopener">照片</a>：{who}／{lic}／Wikimedia Commons'
def fp(name,w=1200): return 'https://commons.wikimedia.org/wiki/Special:FilePath/'+urllib.parse.quote(name.replace(' ','_'))+'?width='+str(w)
def fpage(name): return 'https://commons.wikimedia.org/wiki/File:'+urllib.parse.quote(name.replace(' ','_'))
def esc(s): return html.escape(s,quote=True)
def inline(s):
    s=esc(s); s=re.sub(r'\*\*(.+?)\*\*',r'<strong>\1</strong>',s); return s
def clean(t): return t.replace('\\','')
def parse(path):
    t=clean(open(path,encoding='utf-8').read())
    lines=[l.rstrip() for l in t.split('\n')]
    title=lines[0].lstrip('# ').strip()
    sec={'_intro':[]};cur='_intro'
    for l in lines[1:]:
        m=re.match(r'^##\s+(.+)',l)
        if m: cur=m.group(1).strip(); sec[cur]=[]; continue
        sec[cur].append(l)
    intro=[p.strip() for p in '\n'.join(sec.get('景點簡介',[])+sec['_intro']).split('\n\n') if p.strip()]
    facts=[]
    for l in sec.get('冷知識',[]):
        m=re.match(r'^\d+\.\s*(.+)',l.strip())
        if not m: continue
        body=m.group(1); src=''
        mm=re.search(r'出處[:：]\s*(\S+)\s*$',body)
        if mm: src=mm.group(1); body=body[:mm.start()].strip()
        h=''; mh=re.match(r'\*\*(.+?)\*\*[:：]?\s*(.*)',body)
        if mh: h,body=mh.group(1).rstrip('：:。'),mh.group(2)
        facts.append((h,body,src))
    coord=' '.join(x.strip() for x in sec.get('座標',[]) if x.strip())
    return title,intro,facts,coord
CSS="""*{box-sizing:border-box}body{margin:0;font-family:"Noto Sans TC","PingFang TC","Microsoft JhengHei",system-ui,sans-serif;background:#fbf1dc;color:#3b1d0b;line-height:1.75}
a{color:#6d28d9}header.top{display:flex;justify-content:space-between;align-items:center;gap:.6rem;padding:.6rem 1rem;background:#3b1d0b;color:#fbf1dc;flex-wrap:wrap}
header.top a{color:#fbf1dc;text-decoration:none;font-size:.88rem;border:1px solid #d9a02b;border-radius:999px;padding:.22rem .75rem}header.top b{font-size:1rem}
.hero{position:relative;min-height:56vh;display:flex;align-items:flex-end;background:#2a1406 center/cover no-repeat;color:#fff}
.hero::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,8,2,.05) 30%,rgba(20,8,2,.85))}
.hero .in{position:relative;z-index:1;max-width:1040px;width:100%;margin:0 auto;padding:2rem 1.2rem 1.6rem}
.ep{display:inline-block;background:#7c3aed;color:#fff;font-weight:800;border-radius:999px;padding:.15rem .8rem;font-size:.85rem;letter-spacing:.04em}
.hero h1{margin:.5rem 0 .3rem;font-size:clamp(1.7rem,4.6vw,2.9rem);line-height:1.25;text-shadow:0 2px 12px rgba(0,0,0,.5)}
.chips{display:flex;gap:.45rem;flex-wrap:wrap;font-size:.85rem}.chips span{background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.35);border-radius:999px;padding:.12rem .7rem;backdrop-filter:blur(4px)}
.credit{position:absolute;right:.6rem;bottom:.35rem;z-index:1;font-size:.68rem;opacity:.75}.credit a{color:#fff}
main{max-width:1040px;margin:0 auto;padding:1.6rem 1.2rem 3rem}
.grid{display:grid;grid-template-columns:1fr 300px;gap:2rem;align-items:start}
@media(max-width:820px){.grid{grid-template-columns:1fr}}
.intro p{margin:0 0 1rem;font-size:1.04rem}.intro p:first-child::first-letter{font-size:2.6em;float:left;line-height:1;margin:.08em .12em 0 0;color:#7c3aed;font-weight:800}
.video{position:sticky;top:1rem;background:#fff8e8;border:1px solid #e2c997;border-radius:18px;padding:.8rem;box-shadow:0 6px 24px rgba(59,29,11,.12)}
.video .ratio{position:relative;padding-top:177.7%;border-radius:12px;overflow:hidden;background:#000}.video iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.video .cap{font-size:.82rem;margin:.55rem .2rem 0;color:#7a5a36}
h2{font-size:1.35rem;margin:2.4rem 0 1rem;display:flex;align-items:center;gap:.5rem}h2::before{content:"";width:6px;height:1.3em;border-radius:3px;background:#7c3aed}
.facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1rem}
.fact{background:#fff8e8;border:1px solid #e2c997;border-radius:16px;padding:1rem 1.1rem;position:relative}
.fact .n{position:absolute;top:-.8rem;left:1rem;background:#d9a02b;color:#3b1d0b;font-weight:900;border-radius:999px;width:1.9rem;height:1.9rem;display:flex;align-items:center;justify-content:center}
.fact h3{margin:.5rem 0 .3rem;font-size:1.02rem}.fact p{margin:0;font-size:.93rem}.fact .src{display:inline-block;margin-top:.5rem;font-size:.78rem}
.sim{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:1rem}
.card{background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 4px 16px rgba(59,29,11,.1);text-decoration:none;color:inherit;display:flex;flex-direction:column;transition:transform .15s}
.card:hover{transform:translateY(-3px)}.card img{width:100%;height:150px;object-fit:cover;background:#e9dcc0}.card div{padding:.75rem .9rem 1rem}.card b{display:block;font-size:.98rem;margin-bottom:.25rem}.card span{font-size:.86rem;color:#5a2f12}
.cr{display:block;margin-top:.4rem;font-size:.7rem;color:#9a7a55}.credits{font-size:.75rem;color:#7a5a36;margin-top:.8rem}.credits ul{margin:.3rem 0 0;padding-left:1.2rem}.credits a{color:#6d28d9}.note{font-size:.8rem;color:#7a5a36;margin-top:.7rem}
.cta{display:flex;gap:.6rem;flex-wrap:wrap;margin-top:2.2rem}.cta a{background:#7c3aed;color:#fff;text-decoration:none;border-radius:999px;padding:.5rem 1.1rem;font-weight:700}.cta a.alt{background:#3b1d0b}
footer{text-align:center;font-size:.78rem;color:#7a5a36;padding:1.4rem;border-top:1px solid #e2c997}
.list{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1.1rem}.list .card img{height:180px}"""
def page(code,title,intro,facts,coord,ex):
    s=SPM.get(ex['id'],{}); yt=s.get('shortYoutubeId',''); no=code.split('.')[1]
    lat,lng=s.get('lat'),s.get('lng')
    t1=title.split(' ',1)[1] if ' ' in title else title
    out=[f'<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    f'<title>{esc(code)} {esc(t1)}｜SPOT 景點｜BEBENO go</title>',
    f'<meta name="description" content="{esc(intro[0][:110])}">',
    f'<link rel="canonical" href="https://bebenogo.com/spot/{no}.html"><link rel="icon" href="../icon-64.png">',
    f'<meta property="og:title" content="{esc(code)} {esc(t1)}｜BEBENO go"><meta property="og:image" content="{esc(fp(ex["hero"],1200))}">',
    f'<style>{CSS}</style></head><body>',
    '<header class="top"><b>📍 SPOT 景點</b><nav><a href="../map/#'+ex['id']+'">🗺️ 回互動地圖</a> <a href="./">全部景點</a></nav></header>',
    f'<section class="hero" style="background-image:url(\'{esc(fp(ex["hero"],1600))}\')"><div class="in"><span class="ep">{esc(code)}</span><h1>{esc(t1)}</h1>',
    f'<div class="chips"><span>📍 {esc(s.get("location",""))}</span><span>🧭 {lat}, {lng}</span></div></div>',
    f'<div class="credit">{credit(ex["hero"])}</div></section>',
    '<main><div class="grid"><div class="intro">']
    out+=[f'<p>{inline(p)}</p>' for p in intro]
    out.append('</div><aside class="video">')
    if yt: out.append(f'<div class="ratio"><iframe src="https://www.youtube-nocookie.com/embed/{esc(yt)}?rel=0" title="{esc(code)}" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe></div><p class="cap">▶ 本集 Shorts（約 1 分鐘）</p>')
    out.append('</aside></div><h2>冷知識</h2><div class="facts">')
    for i,(h,b,src) in enumerate(facts,1):
        out.append(f'<div class="fact"><span class="n">{i}</span>'+(f'<h3>{inline(h)}</h3>' if h else '')+f'<p>{inline(b)}</p>'+(f'<a class="src" href="{esc(src)}" target="_blank" rel="noopener">出處 ↗</a>' if src else '')+'</div>')
    out.append(f'</div><h2>{esc(ex["similarTitle"])}</h2><div class="sim">')
    for name,img,desc,url in ex['similar']:
        out.append(f'<a class="card" href="{esc(url)}" target="_blank" rel="noopener"><img src="{esc(fp(img,600))}" alt="{esc(name)}" loading="lazy"><div><b>{esc(name)}</b><span>{esc(desc)}</span><small class="cr">{esc(CR.get(img.replace("_"," "),["",""])[0] or "作者見原檔")}／{esc(CR.get(img.replace("_"," "),["",""])[1] or "授權見原檔")}</small></div></a>')
    out.append('</div><p class="note">類似地點不一定是 SPOT 系列的集數，點卡片看維基百科介紹；照片皆來自 Wikimedia Commons，依各圖授權（CC BY／CC BY-SA 或公有領域）標示作者，未經修改；點卡片照片可看維基介紹。</p><div class="credits"><b>圖片來源</b><ul>'+''.join(f'<li>{esc(n)}：{credit(i)}</li>' for n,i,_,_ in ex['similar'])+'</ul></div>')
    gm=f'https://www.google.com/maps?q={lat},{lng}'
    out.append(f'<div class="cta"><a href="../map/#{ex["id"]}">🗺️ 在互動地圖上看</a><a class="alt" href="{gm}" target="_blank" rel="noopener">📷 Google 地圖看真實照片 ↗</a><a class="alt" href="./">📍 全部 SPOT 景點</a></div>')
    out.append('</main><footer>BEBENO go｜《這是哪裡啦？！》SPOT 系列｜影片畫面為 AI 生成示意，介紹內容依公開資料整理</footer></body></html>')
    return '\n'.join(out),t1
items=[]
for path in sorted(glob.glob(os.path.join(D,'src','SPOT.*.md'))):
    code=os.path.basename(path)[:-3]
    if code not in EX: print('skip (no extra):',code); continue
    title,intro,facts,coord=parse(path); ex=EX[code]
    h,t1=page(code,title,intro,facts,coord,ex)
    no=code.split('.')[1]; open(os.path.join(D,no+'.html'),'w',encoding='utf-8').write(h)
    items.append((code,no,t1,ex,intro[0])); print('built',no+'.html',len(facts),'facts')
cards='\n'.join(f'<a class="card" href="{no}.html"><img src="{esc(fp(ex["hero"],700))}" alt="{esc(t1)}" loading="lazy"><div><b>{esc(code)}　{esc(t1)}</b><span>{esc(intro[:60])}…</span><small class="cr">照片：{esc(CR.get(ex["hero"].replace("_"," "),["",""])[0] or "作者見原檔")}／{esc(CR.get(ex["hero"].replace("_"," "),["",""])[1])}／Wikimedia Commons</small></div></a>' for code,no,t1,ex,intro in items)
idx=f'''<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>SPOT 景點介紹｜BEBENO go</title>
<meta name="description" content="《這是哪裡啦？！》SPOT 系列：一支 Shorts 講透一個世界奇景，這裡是每一集的景點介紹、冷知識與世界上類似的地方。"><link rel="canonical" href="https://bebenogo.com/spot/"><link rel="icon" href="../icon-64.png"><style>{CSS}</style></head><body>
<header class="top"><b>📍 SPOT 景點介紹</b><nav><a href="../map/">🗺️ 互動地圖</a> <a href="../">BEBENO go</a></nav></header>
<main><p>一支 Shorts 講透一個世界奇景。每一頁有景點介紹、冷知識，還有世界上類似的地方。</p><div class="list">
{cards}
</div></main><footer>BEBENO go｜SPOT 系列</footer></body></html>'''
open(os.path.join(D,'index.html'),'w',encoding='utf-8').write(idx); print('index ok',len(items))
