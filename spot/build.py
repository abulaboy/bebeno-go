#!/usr/bin/env python3
"""SPOT／PIN／正片 介紹頁產生器（2026-12-21）。
讀 spot/src/*.md（員工文稿，格式見雲端「_網頁文稿格式.md」），輸出：
  spot/NN.html（SPOT）、pin/NN.html（PIN）、ep/NN.html（正片），索引頁 spot/index.html。
文稿沒有「主圖／世界上類似的地方」段落的舊稿，改用 extra.json＋credits.json。
用法：python3 spot/build.py"""
import json, re, html, os, glob, urllib.parse, sys
D=os.path.dirname(os.path.abspath(__file__)); R=os.path.dirname(D)
sys.path.insert(0,D); from mdparse import parse
def J(p):
    d=json.load(open(os.path.join(R,p),encoding='utf-8')); return d
SP=J('map/spots.json'); SP=SP if isinstance(SP,list) else SP['spots']
CO=J('map/comics.json'); CO=CO if isinstance(CO,list) else CO['comics']
EPS=J('map/episodes.json'); EPS=EPS if isinstance(EPS,list) else EPS['episodes']
META={}
for s in SP: META[s['ep']]=dict(kind='SPOT',id=s['id'],loc=s.get('location',''),lat=s['lat'],lng=s['lng'],yt=s.get('shortYoutubeId',''),short=True)
for c in CO: META[c['ep']]=dict(kind='PIN',id=c['id'],loc=c.get('location',''),lat=c['lat'],lng=c['lng'],yt=c.get('shortYoutubeId',''),short=True,dir=c.get('dir',''),pages=c.get('pages',0),bil=c.get('bilingual'))
for e in EPS: META[e['ep']]=dict(kind='EP',id=e['id'],loc=e.get('drop',''),lat=e.get('lat'),lng=e.get('lng'),yt=e.get('youtubeId',''),short=False)
EX=json.load(open(os.path.join(D,'extra.json'),encoding='utf-8'))
CR=json.load(open(os.path.join(D,'credits.json'),encoding='utf-8'))
CSS=open(os.path.join(D,'style_css.txt'),encoding='utf-8').read()+"""
.wide{max-width:1040px;margin:0 auto 1.4rem}.wide .ratio{position:relative;padding-top:56.25%;border-radius:14px;overflow:hidden;background:#000}.wide iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.comic{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1rem}.comic img{width:100%;border-radius:12px;box-shadow:0 4px 16px rgba(59,29,11,.15);background:#fff}
.stops{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:1rem}.stop{background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 4px 16px rgba(59,29,11,.1);display:flex;flex-direction:column}
.stop img{width:100%;height:150px;object-fit:cover}.stop .noimg{height:72px;display:flex;align-items:center;justify-content:center;font-size:2rem;background:linear-gradient(135deg,#f3e7cf,#fbf1dc)}.stop div.t{padding:.7rem .9rem 1rem}
.tag{display:inline-block;font-size:.72rem;font-weight:800;border-radius:999px;padding:.05rem .55rem;margin-bottom:.3rem;color:#fff;background:#2f7d4b}.tag.food{background:#e8782a}
.card .noimg{height:110px;display:flex;align-items:center;justify-content:center;font-size:2rem;background:linear-gradient(135deg,#efe4ff,#fbf1dc)}
.sec-h{margin:2.2rem 0 1rem}"""
def fp(n,w=1200): return 'https://commons.wikimedia.org/wiki/Special:FilePath/'+urllib.parse.quote(n.strip().replace(' ','_'))+'?width='+str(w)
def fpage(n): return 'https://commons.wikimedia.org/wiki/File:'+urllib.parse.quote(n.strip().replace(' ','_'))
def esc(s): return html.escape(str(s),quote=True)
def inline(s): return re.sub(r'\*\*(.+?)\*\*',r'<strong>\1</strong>',esc(s))
def lic_url(l):
    m=re.match(r'CC (BY(?:-SA)?) ([\d.]+)(?: (\w+))?$',(l or '').strip())
    if m: return 'https://creativecommons.org/licenses/'+m.group(1).lower()+'/'+m.group(2)+'/'+(m.group(3).lower()+'/' if m.group(3) else '')
    if (l or '').strip().upper()=='CC0': return 'https://creativecommons.org/publicdomain/zero/1.0/'
    return ''
def credit(n,a,l):
    lu=lic_url(l); lic=f'<a href="{lu}" target="_blank" rel="noopener license">{esc(l)}</a>' if lu else esc(l or '授權見原檔')
    return f'<a href="{esc(fpage(n))}" target="_blank" rel="noopener">照片</a>：{esc(a) if a else "作者見原檔"}／{lic}／Wikimedia Commons'
OUT={'SPOT':'spot','PIN':'pin','EP':'ep'}; LABEL={'SPOT':'SPOT 景點','PIN':'PIN 小鎮','EP':'正片《這是哪裡啦？！》'}
def build(code,path):
    d=parse(path); m=META.get(code)
    if not m: print('no meta',code); return None
    kind=m['kind']; no=code.split('.')[1]; ex=EX.get(code)
    hero=d['hero']; sim=d['sim']; simT=d['simTitle']
    if not hero and ex:
        a,l=CR.get(ex['hero'].replace('_',' '),['',''])
        hero=(ex['hero'],a,l); simT=ex['similarTitle']
        sim=[{'name':n,'img':i,'artist':CR.get(i.replace('_',' '),['',''])[0] if i else '','lic':CR.get(i.replace('_',' '),['',''])[1] if i else '','desc':ds,'url':u} for n,i,ds,u in ex['similar']]
    t1=d['title'].split(' ',1)[1] if ' ' in d['title'] else d['title']
    t1=re.sub(r'^(SPOT|PIN|EP)\.\d+\s*','',t1)
    up='../'; maph=f"{up}map/#{m['id']}"
    o=[f'<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
      f'<title>{esc(code)} {esc(t1)}｜{LABEL[kind]}｜BEBENO go</title>',
      f'<meta name="description" content="{esc((d["intro"] or [""])[0][:110])}">',
      f'<link rel="canonical" href="https://bebenogo.com/{OUT[kind]}/{no}.html"><link rel="icon" href="../icon-64.png">',
      (f'<meta property="og:image" content="{esc(fp(hero[0]))}">' if hero else ''),f'<style>{CSS}</style></head><body>',
      f'<header class="top"><b>📍 {LABEL[kind]}</b><nav><a href="{maph}">🗺️ 回互動地圖</a> <a href="../spot/">全部介紹頁</a></nav></header>']
    bg=f"background-image:url('{esc(fp(hero[0],1600))}')" if hero else 'background:linear-gradient(135deg,#3b1d0b,#7c3aed)'
    o.append(f'<section class="hero" style="{bg}"><div class="in"><span class="ep">{esc(code)}</span><h1>{esc(t1)}</h1><div class="chips"><span>📍 {esc(m["loc"])}</span><span>🧭 {m["lat"]}, {m["lng"]}</span></div></div>'+(f'<div class="credit">{credit(*hero)}</div>' if hero else '')+'</section><main>')
    yt=m['yt'] if re.match(r'^[\w-]{11}$',m.get('yt') or '') else ''
    if kind=='EP' and yt: o.append(f'<div class="wide"><div class="ratio"><iframe src="https://www.youtube-nocookie.com/embed/{yt}?rel=0" title="{esc(code)}" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe></div></div>')
    o.append('<div class="grid"><div class="intro">'+''.join(f'<p>{inline(p)}</p>' for p in d['intro'])+'</div><aside class="video">')
    if kind!='EP' and yt: o.append(f'<div class="ratio"><iframe src="https://www.youtube-nocookie.com/embed/{yt}?rel=0" title="{esc(code)}" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe></div><p class="cap">▶ 本集 Shorts</p>')
    elif kind!='EP': o.append('<p class="cap">🎬 影片即將上架</p>')
    else: o.append(f'<p class="cap">🎬 《這是哪裡啦？！》{esc(code)} 正片</p><p class="cap"><a href="{maph}">在互動地圖看四位員工各自的路線 →</a></p>')
    o.append('</aside></div>')
    if kind=='PIN' and m.get('dir') and m.get('pages'):
        o.append('<h2>四格漫畫</h2><div class="comic">'+''.join(f'<img src="{esc(m["dir"])}/{p:02d}.jpg" alt="{esc(code)} 第 {p} 頁" loading="lazy">' for p in range(1,int(m['pages'])+1))+'</div>')
    o.append('<h2>冷知識</h2><div class="facts">')
    for i,(h,b,src) in enumerate(d['facts'],1):
        o.append(f'<div class="fact"><span class="n">{i}</span>'+(f'<h3>{inline(h)}</h3>' if h else '')+f'<p>{inline(b)}</p>'+(f'<a class="src" href="{esc(src)}" target="_blank" rel="noopener">出處 ↗</a>' if src.startswith('http') else '')+'</div>')
    o.append('</div>'); credits=[]
    if d['stops']:
        o.append('<h2>這集去了哪裡</h2><div class="stops">')
        for s in d['stops']:
            food=('餐' in s['kind']) or ('咖啡' in s['kind'])
            img=f'<img src="{esc(fp(s["img"],600))}" alt="{esc(s["name"])}" loading="lazy">' if s['img'] else f'<div class="noimg">{"🍽️" if food else "📍"}</div>'
            if s['img']: credits.append((s['name'],s['img'],s['artist'],s['lic']))
            o.append(f'<div class="stop">{img}<div class="t"><span class="tag{" food" if food else ""}">{"餐廳" if food else "景點"}</span><b style="display:block">{esc(s["name"])}</b><span style="font-size:.88rem">{esc(s["desc"])}</span></div></div>')
        o.append('</div><p class="note">餐廳沒有自由授權照片的就不放圖；不使用店家、地圖平台或他人影片的畫面。</p>')
    if sim:
        o.append(f'<h2>{esc(simT)}</h2><div class="sim">')
        for s in sim:
            img=f'<img src="{esc(fp(s["img"],600))}" alt="{esc(s["name"])}" loading="lazy">' if s['img'] else '<div class="noimg">🌍</div>'
            if s['img']: credits.append((s['name'],s['img'],s['artist'],s['lic']))
            o.append(f'<a class="card" href="{esc(s["url"])}" target="_blank" rel="noopener">{img}<div><b>{esc(s["name"])}</b><span>{esc(s["desc"])}</span></div></a>')
        o.append('</div><p class="note">類似地點不一定是我們拍過的地方，點卡片看維基百科介紹。</p>')
    if credits:
        o.append('<div class="credits"><b>圖片來源（皆為 Wikimedia Commons 自由授權照片，依授權標示作者，未經修改）</b><ul>'+''.join(f'<li>{esc(n)}：{credit(i,a,l)}</li>' for n,i,a,l in credits)+'</ul></div>')
    gm=f'https://www.google.com/maps?q={m["lat"]},{m["lng"]}'
    o.append(f'<div class="cta"><a href="{maph}">🗺️ 在互動地圖上看</a><a class="alt" href="{gm}" target="_blank" rel="noopener">📷 Google 地圖看真實照片 ↗</a><a class="alt" href="../spot/">📍 全部介紹頁</a></div></main>')
    o.append('<footer>BEBENO go｜《這是哪裡啦？！》｜影片畫面為 AI 生成示意，介紹內容依公開資料整理</footer></body></html>')
    os.makedirs(os.path.join(R,OUT[kind]),exist_ok=True)
    open(os.path.join(R,OUT[kind],no+'.html'),'w',encoding='utf-8').write('\n'.join(x for x in o if x))
    return dict(code=code,kind=kind,no=no,t1=t1,hero=hero,intro=(d['intro'] or [''])[0],id=m['id'])
items=[]
for p in sorted(glob.glob(os.path.join(D,'src','*.md'))):
    r=build(os.path.basename(p)[:-3],p)
    if r: items.append(r)
def card(it):
    h=it['hero']; img=f'<img src="{esc(fp(h[0],700))}" alt="{esc(it["t1"])}" loading="lazy">' if h else '<div class="noimg">📍</div>'
    cr=f'<small class="cr">照片：{esc(h[1] or "作者見原檔")}／{esc(h[2])}／Wikimedia Commons</small>' if h else ''
    return f'<a class="card" href="../{OUT[it["kind"]]}/{it["no"]}.html">{img}<div><b>{esc(it["code"])}　{esc(it["t1"])}</b><span>{esc(it["intro"][:56])}…</span>{cr}</div></a>'
secs=''.join(f'<h2 class="sec-h">{LABEL[k]}</h2><div class="list">'+''.join(card(i) for i in items if i['kind']==k)+'</div>' for k in ['EP','SPOT','PIN'] if any(i['kind']==k for i in items))
open(os.path.join(D,'index.html'),'w',encoding='utf-8').write(f'''<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>景點與小鎮介紹｜BEBENO go</title>
<meta name="description" content="《這是哪裡啦？！》正片、SPOT 景點與 PIN 小鎮的介紹頁：冷知識、這集去了哪裡、世界上類似的地方。"><link rel="canonical" href="https://bebenogo.com/spot/"><link rel="icon" href="../icon-64.png"><style>{CSS}</style></head><body>
<header class="top"><b>📍 景點與小鎮介紹</b><nav><a href="../map/">🗺️ 互動地圖</a> <a href="../">BEBENO go</a></nav></header>
<main><p>《這是哪裡啦？！》每一集去過的地方都有一頁介紹：冷知識、這集去了哪裡，還有世界上類似的地方。</p>{secs}</main><footer>BEBENO go</footer></body></html>''')
json.dump([{'kind':i['kind'],'no':i['no'],'id':i['id']} for i in items],open(os.path.join(D,'built.json'),'w'),ensure_ascii=False)
print('built',len(items),{k:sum(1 for i in items if i['kind']==k) for k in OUT})
