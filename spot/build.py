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
BEACON='<!-- Cloudflare Web Analytics --><script defer src=\'https://static.cloudflareinsights.com/beacon.min.js\' data-cf-beacon=\'{"token": "ddc186816940495cb1798a5f5b9c0a5a"}\'></script><!-- End Cloudflare Web Analytics -->'
CSS=open(os.path.join(D,'style_css.txt'),encoding='utf-8').read()+"""
.wide{max-width:1040px;margin:0 auto 1.4rem}.wide .ratio{position:relative;padding-top:56.25%;border-radius:14px;overflow:hidden;background:#000}.wide iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.comic{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1rem}.comic img{width:100%;border-radius:12px;box-shadow:0 4px 16px rgba(59,29,11,.15);background:#fff}
.stops{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:1rem}.stop{background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 4px 16px rgba(59,29,11,.1);display:flex;flex-direction:column}
.stop img{width:100%;height:150px;object-fit:cover}.stop .noimg{height:72px;display:flex;align-items:center;justify-content:center;font-size:2rem;background:linear-gradient(135deg,#f3e7cf,#fbf1dc)}.stop div.t{padding:.7rem .9rem 1rem}
.tag{display:inline-block;font-size:.72rem;font-weight:800;border-radius:999px;padding:.05rem .55rem;margin-bottom:.3rem;color:#fff;background:#2f7d4b}.tag.food{background:#e8782a}
.card .noimg{height:110px;display:flex;align-items:center;justify-content:center;font-size:2rem;background:linear-gradient(135deg,#efe4ff,#fbf1dc)}
.sec-h{margin:2.2rem 0 1rem}
.next .card{position:relative}.next .card img{height:170px;object-fit:cover}.next .why{position:absolute;top:.55rem;left:.55rem;font-size:.72rem;font-weight:800;border-radius:999px;padding:.12rem .6rem;color:#fff;background:rgba(59,29,11,.82)}
.subs{display:flex;flex-wrap:wrap;align-items:center;gap:.8rem;margin:1rem 0 0;padding:.9rem 1.1rem;border-radius:14px;background:#fff;box-shadow:0 4px 16px rgba(59,29,11,.08)}.subs span{flex:1 1 220px;font-size:.92rem}.subs a{display:inline-block;font-weight:800;text-decoration:none;color:#fff;background:#d92d20;border-radius:999px;padding:.5rem 1.1rem}
header.top h1{font-size:1rem;margin:0;line-height:inherit}
@media(max-width:820px){.hero{flex-direction:column;justify-content:flex-end;align-items:stretch}.hero .in{padding-bottom:.55rem}.credit{position:relative;right:auto;bottom:auto;padding:0 1.2rem .75rem;line-height:1.5}}"""
# 2026-12-23：手機上主圖的「照片：作者／授權」原本是絕對定位，地點＋座標標籤換成兩行時會疊在一起；窄螢幕改成排在標籤下面。
# 影片上架時間（給搜尋引擎的 VideoObject 用）：spot/published.json 是 {YouTube 影片 ID: ISO 時間}；沒登記的集數只是不輸出影片那一段，不會出錯。
try: PUBD=json.load(open(os.path.join(D,'published.json'),encoding='utf-8'))
except (OSError,ValueError): PUBD={}
SITE='https://bebenogo.com/'
def ld(*nodes):
    return '<script type="application/ld+json">'+json.dumps({'@context':'https://schema.org','@graph':[n for n in nodes if n]},ensure_ascii=False,separators=(',',':')).replace('</','<\\/')+'</script>'
def share(url,title,desc,image,lang,typ='article'):
    en=lang=='en'
    return ''.join([f'<meta property="og:type" content="{typ}"><meta property="og:site_name" content="BEBENO go"><meta property="og:locale" content="{"en_US" if en else "zh_TW"}">',
      f'<meta property="og:url" content="{esc(url)}"><meta property="og:title" content="{esc(title)}"><meta property="og:description" content="{esc(desc)}">',
      f'<meta property="og:image" content="{esc(image)}">',
      f'<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{esc(title)}"><meta name="twitter:description" content="{esc(desc)}"><meta name="twitter:image" content="{esc(image)}">'])
def cut(s,n):
    s=(s or '').strip(); return s if len(s)<=n else s[:n].rstrip()+'…'
def fp(n,w=1200): return 'https://commons.wikimedia.org/wiki/Special:FilePath/'+urllib.parse.quote(n.strip().replace(' ','_'))+'?width='+str(w)
def fpage(n): return 'https://commons.wikimedia.org/wiki/File:'+urllib.parse.quote(n.strip().replace(' ','_'))
def esc(s): return html.escape(str(s),quote=True)
def inline(s): return re.sub(r'\*\*(.+?)\*\*',r'<strong>\1</strong>',esc(s))
def norm_lic(l):
    l=(l or '').strip()
    m=re.search(r'CC (BY(?:-SA)?) ([\d.]+)(?: (de))?\b',l)
    if m: return 'CC '+m.group(1)+' '+m.group(2)+(' de' if m.group(3) else '')
    if 'CC0' in l: return 'CC0'
    if l.lower().startswith('public domain'): return 'Public domain'
    return l
def lic_url(l):
    l=norm_lic(l); m=re.match(r'CC (BY(?:-SA)?) ([\d.]+)(?: (\w+))?$',l)
    if m: return 'https://creativecommons.org/licenses/'+m.group(1).lower()+'/'+m.group(2)+'/'+(m.group(3).lower()+'/' if m.group(3) else '')
    if l=='CC0': return 'https://creativecommons.org/publicdomain/zero/1.0/'
    return ''
def credit(n,a,l,L=None):
    L=L or T['zh']; lu=lic_url(l); l=norm_lic(l); lic=f'<a href="{lu}" target="_blank" rel="noopener license">{esc(l)}</a>' if lu else esc(l or L['licna'])
    sep='：' if L is T['zh'] else ': '; sl='／' if L is T['zh'] else ' / '
    return f'<a href="{esc(fpage(n))}" target="_blank" rel="noopener">{L["photo"]}</a>{sep}{esc(a) if a else L["authorna"]}{sl}{lic}{sl}Wikimedia Commons'
OUT={'SPOT':'spot','PIN':'pin','EP':'ep'}
T={'zh':dict(SPOT='SPOT 景點',PIN='PIN 小鎮',EP='正片《這是哪裡啦？！》',back='🗺️ 回互動地圖',all='全部介紹頁',shorts='▶ 本集 Shorts',soon='🎬 影片即將上架',epcap='🎬 《這是哪裡啦？！》{c} 正片',eproute='在互動地圖看四位員工各自的路線 →',comic='四格漫畫',facts='冷知識',src='出處 ↗',stops='這集去了哪裡',food='餐廳',spot='景點',stopnote='餐廳沒有自由授權照片的就不放圖；不使用店家、地圖平台或他人影片的畫面。',sim='世界上類似的地方',simnote='類似地點不一定是我們拍過的地方，點卡片看維基百科介紹。',cred='圖片來源（皆為 Wikimedia Commons 自由授權照片，依授權標示作者，未經修改）',photo='照片',authorna='作者見原檔',licna='授權見原檔',onmap='🗺️ 在互動地圖上看',gm='📷 Google 地圖看真實照片 ↗',foot='BEBENO go｜《這是哪裡啦？！》｜影片畫面為 AI 生成示意，介紹內容依公開資料整理',sw='English',page_p='第 {p} 頁',next='下一站',nx_next='下一集',nx_first='從頭看起',nx_near='離這裡最近',nx_far='再走遠一點',subt='每晚 7 點固定上架新影片，帶你去這輩子很難去一次的地方。',subb='▶ 訂閱 BEBENO go'),
'en':dict(SPOT='SPOT',PIN='PIN Towns',EP='Main episodes · Where on Earth?!',back='🗺️ Back to the map',all='All guides',shorts='▶ Watch the Short',soon='🎬 Video coming soon',epcap='🎬 Where on Earth?! {c} full episode',eproute='See each reporter\'s route on the interactive map →',comic='Comic',facts='Fun facts',src='Source ↗',stops='Where we went in this episode',food='Food',spot='Sight',stopnote='Restaurants without a freely licensed photo are shown as text only; we never use shop, map-service or other creators\' images.',sim='Similar places around the world',simnote='Similar places are not necessarily ones we have filmed. Tap a card to read more on Wikipedia.',cred='Image credits (all freely licensed photos from Wikimedia Commons, credited as their licenses require, unmodified)',photo='Photo',authorna='author on file page',licna='license on file page',onmap='🗺️ View on the map',gm='📷 Real photos on Google Maps ↗',foot='BEBENO go · Where on Earth?! · Video footage is AI-generated illustration; text is based on public sources',sw='中文',page_p='page {p}',next='Next stop',nx_next='Next episode',nx_first='Start from the first',nx_near='Closest to here',nx_far='A bit further',subt='A new video every night at 7 pm (Taipei), to places you may never get to visit.',subb='▶ Subscribe to BEBENO go')}
LABEL=T['zh']
def build(code,path,lang='zh'):
    d=parse(path); m=META.get(code); L=T[lang]; en=lang=='en'
    if not m: print('no meta',code); return None
    kind=m['kind']; no=code.split('.')[1]; ex=EX.get(code)
    hero=d['hero']; sim=d['sim']; simT=d['simTitle'] if (d['sim'] or en) else ''
    if not hero and ex and not en:
        a,l=CR.get(ex['hero'].replace('_',' '),['',''])
        hero=(ex['hero'],a,l); simT=ex['similarTitle']
        sim=[{'name':n,'img':i,'artist':CR.get(i.replace('_',' '),['',''])[0] if i else '','lic':CR.get(i.replace('_',' '),['',''])[1] if i else '','desc':ds,'url':u} for n,i,ds,u in ex['similar']]
    if en and simT in ('','世界上類似的地方'): simT=L['sim']
    if not en and not simT: simT=L['sim']
    t1=d['title'].split(' ',1)[1] if ' ' in d['title'] else d['title']
    t1=re.sub(r'^(SPOT|PIN|EP)\.\d+\s*','',t1)
    yt=m['yt'] if re.match(r'^[\w-]{11}$',m.get('yt') or '') else ''
    pub=bool(yt) or kind!='PIN'
    fn=no+('_en' if en else '')+'.html'; other=no+('' if en else '_en')+'.html'
    has_other=os.path.exists(os.path.join(D,'src',code+('.md' if en else '_en.md')))
    up='../'; maph=f"{up}map/#{m['id']}"; idx='../spot/'+('index_en.html' if en else '')
    loc=m['loc'] if not (en and kind=='EP') else ''
    url=f'{SITE}{OUT[kind]}/{fn}'; desc=cut((d['intro'] or [''])[0],150 if en else 110); full=f'{code} {t1}'
    image=fp(hero[0]) if hero else SITE+'logo.jpg'
    # 給搜尋引擎看的結構化資料：麵包屑、這一頁、地點座標，影片有登記上架時間才加影片（訪客看不到）
    place={'@type':'Place','@id':url+'#place','name':t1,'geo':{'@type':'GeoCoordinates','latitude':m['lat'],'longitude':m['lng']},'hasMap':f'https://www.google.com/maps?q={m["lat"]},{m["lng"]}'} if m.get('lat') is not None else None
    video={'@type':'VideoObject','name':full,'description':desc,'thumbnailUrl':[f'https://i.ytimg.com/vi/{yt}/hqdefault.jpg'],'uploadDate':PUBD[yt],'embedUrl':f'https://www.youtube.com/embed/{yt}','contentUrl':f'https://www.youtube.com/watch?v={yt}'} if yt and PUBD.get(yt) else None
    crumbs={'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':'BEBENO go','item':SITE},{'@type':'ListItem','position':2,'name':'Places & towns guide' if en else '景點與小鎮介紹','item':SITE+'spot/'+('index_en.html' if en else '')},{'@type':'ListItem','position':3,'name':full}]}
    page={'@type':'WebPage','@id':url,'url':url,'name':full,'description':desc,'inLanguage':'en' if en else 'zh-Hant','isPartOf':{'@type':'WebSite','name':'BEBENO go','url':SITE},'primaryImageOfPage':{'@type':'ImageObject','url':image}}
    if place: page['about']={'@id':url+'#place'}
    o=[f'<!doctype html><html lang="{"en" if en else "zh-Hant"}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
      f'<title>{esc(code)} {esc(t1)}｜{L[kind]}｜BEBENO go</title>',
      f'<meta name="description" content="{esc(desc)}">',
      ('' if pub else '<meta name="robots" content="noindex">'),
      f'<link rel="canonical" href="{url}"><link rel="icon" href="../icon-64.png">',
      (f'<link rel="alternate" hreflang="{"en" if en else "zh-Hant"}" href="{url}"><link rel="alternate" hreflang="{"zh-Hant" if en else "en"}" href="{SITE}{OUT[kind]}/{other}">' if has_other else ''),
      share(url,full+'｜BEBENO go',desc,image,lang),ld(crumbs,page,place,video),f'<style>{CSS}</style></head><body>',
      f'<header class="top"><b>📍 {L[kind]}</b><nav><a href="{maph}">{L["back"]}</a> <a href="{idx}">{L["all"]}</a>'+(f' <a href="{other}" lang="{"zh-Hant" if en else "en"}">🌐 {L["sw"]}</a>' if has_other else '')+'</nav></header>']
    bg=f"background-image:url('{esc(fp(hero[0],1600))}')" if hero else 'background:linear-gradient(135deg,#3b1d0b,#7c3aed)'
    o.append(f'<section class="hero" style="{bg}"><div class="in"><span class="ep">{esc(code)}</span><h1>{esc(t1)}</h1><div class="chips">'+(f'<span>📍 {esc(loc)}</span>' if loc else '')+f'<span>🧭 {m["lat"]}, {m["lng"]}</span></div></div>'+(f'<div class="credit">{credit(*hero,L)}</div>' if hero else '')+'</section><main>')
    if kind=='EP' and yt: o.append(f'<div class="wide"><div class="ratio"><iframe src="https://www.youtube-nocookie.com/embed/{yt}?rel=0" title="{esc(code)}" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe></div></div>')
    o.append('<div class="grid"><div class="intro">'+''.join(f'<p>{inline(p)}</p>' for p in d['intro'])+'</div><aside class="video">')
    if kind!='EP' and yt: o.append(f'<div class="ratio"><iframe src="https://www.youtube-nocookie.com/embed/{yt}?rel=0" title="{esc(code)}" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe></div><p class="cap">{L["shorts"]}</p>')
    elif kind!='EP': o.append(f'<p class="cap">{L["soon"]}</p>')
    else: o.append(f'<p class="cap">{L["epcap"].format(c=esc(code))}</p><p class="cap"><a href="{maph}">{L["eproute"]}</a></p>')
    o.append('</aside></div>')
    if kind=='PIN' and m.get('dir') and m.get('pages') and pub:
        o.append(f'<h2>{L["comic"]}</h2><div class="comic">'+''.join(f'<img src="{esc(m["dir"])}/{p:02d}.jpg" alt="{esc(code)} {L["page_p"].format(p=p)}" loading="lazy">' for p in range(1,int(m['pages'])+1))+'</div>')
    o.append(f'<h2>{L["facts"]}</h2><div class="facts">')
    for i,(h,b,src) in enumerate(d['facts'],1):
        o.append(f'<div class="fact"><span class="n">{i}</span>'+(f'<h3>{inline(h)}</h3>' if h else '')+f'<p>{inline(b)}</p>'+(f'<a class="src" href="{esc(src)}" target="_blank" rel="noopener">{L["src"]}</a>' if src.startswith('http') else '')+'</div>')
    o.append('</div>'); credits=[]
    if d['stops']:
        o.append(f'<h2>{L["stops"]}</h2><div class="stops">')
        for s in d['stops']:
            k=s['kind'].lower(); food=('餐' in k) or ('咖啡' in k) or any(w in k for w in ('restaurant','food','cafe','café','bar'))
            img=f'<img src="{esc(fp(s["img"],600))}" alt="{esc(s["name"])}" loading="lazy">' if s['img'] else f'<div class="noimg">{"🍽️" if food else "📍"}</div>'
            if s['img']: credits.append((s['name'],s['img'],s['artist'],s['lic']))
            o.append(f'<div class="stop">{img}<div class="t"><span class="tag{" food" if food else ""}">{L["food"] if food else L["spot"]}</span><b style="display:block">{esc(s["name"])}</b><span style="font-size:.88rem">{esc(s["desc"])}</span></div></div>')
        o.append(f'</div><p class="note">{L["stopnote"]}</p>')
    if sim:
        o.append(f'<h2>{esc(simT)}</h2><div class="sim">')
        for s in sim:
            img=f'<img src="{esc(fp(s["img"],600))}" alt="{esc(s["name"])}" loading="lazy">' if s['img'] else '<div class="noimg">🌍</div>'
            if s['img']: credits.append((s['name'],s['img'],s['artist'],s['lic']))
            o.append(f'<a class="card" href="{esc(s["url"])}" target="_blank" rel="noopener">{img}<div><b>{esc(s["name"])}</b><span>{esc(s["desc"])}</span></div></a>')
        o.append(f'</div><p class="note">{L["simnote"]}</p>')
    if credits:
        o.append(f'<div class="credits"><b>{L["cred"]}</b><ul>'+''.join(f'<li>{esc(n)}{"：" if not en else ": "}{credit(i,a,l,L)}</li>' for n,i,a,l in credits)+'</ul></div>')
    o.append('<!--NEXT-->')
    gm=f'https://www.google.com/maps?q={m["lat"]},{m["lng"]}'
    o.append(f'<div class="cta"><a href="{maph}">{L["onmap"]}</a><a class="alt" href="{gm}" target="_blank" rel="noopener">{L["gm"]}</a><a class="alt" href="{idx}">📍 {L["all"]}</a></div></main>')
    o.append(f'<footer>{L["foot"]}</footer>{BEACON}</body></html>')
    return dict(code=code,kind=kind,no=no,t1=t1,hero=hero,intro=(d['intro'] or [''])[0],id=m['id'],lang=lang,fn=fn,pub=pub,yt=yt,lat=m.get('lat'),lng=m.get('lng'),html='\n'.join(x for x in o if x))
items=[]
for p in sorted(glob.glob(os.path.join(D,'src','*.md'))):
    b=os.path.basename(p)[:-3]; lang='en' if b.endswith('_en') else 'zh'
    r=build(b[:-3] if lang=='en' else b,p,lang)
    if r: items.append(r)
# ── 「下一站」：每頁最後放最多三張自家介紹頁的卡片＋訂閱按鈕（2026-12-22）──
import math
def dist(a,b):
    try: la1,lo1,la2,lo2=map(math.radians,(float(a['lat']),float(a['lng']),float(b['lat']),float(b['lng'])))
    except (TypeError,ValueError): return None
    h=math.sin((la2-la1)/2)**2+math.cos(la1)*math.cos(la2)*math.sin((lo2-lo1)/2)**2
    return 6371*2*math.asin(math.sqrt(h))
def next_stops(it):
    L=T[it['lang']]; pool=[x for x in items if x['lang']==it['lang'] and x['pub'] and x is not it]
    picks=[]; same=sorted([x for x in pool if x['kind']==it['kind']],key=lambda x:int(x['no']))
    if same:
        later=[x for x in same if int(x['no'])>int(it['no'])]
        picks.append((L['nx_next'],later[0]) if later else (L['nx_first'],same[0]))
    near=sorted([(dist(it,x),x) for x in pool if dist(it,x) is not None and all(x is not p[1] for p in picks)],key=lambda t:t[0])
    for i,(km,x) in enumerate(near[:3-len(picks)]): picks.append((L['nx_near'] if i==0 else L['nx_far'],x))
    for x in pool:
        if len(picks)>=3: break
        if all(x is not p[1] for p in picks): picks.append((L['nx_far'],x))
    return picks
def next_html(it):
    L=T[it['lang']]; picks=next_stops(it)
    if not picks: return ''
    cs=[]
    for why,x in picks:
        cr=''
        if x['yt']: img=f'<img src="https://i.ytimg.com/vi/{x["yt"]}/hqdefault.jpg" alt="{esc(x["code"])} {esc(x["t1"])}" loading="lazy">'
        elif x.get('hero'):
            # 影片還沒上架、沒有 YouTube 縮圖時，改用那一頁的主圖（Commons 自由授權圖，所以卡片上要標作者與授權）（2026-12-23）
            h=x['hero']; img=f'<img src="{esc(fp(h[0],700))}" alt="{esc(x["code"])} {esc(x["t1"])}" loading="lazy">'
            cr=f'<small class="cr">{L["photo"]}{"：" if it["lang"]=="zh" else ": "}{esc(h[1] or L["authorna"])} / {esc(norm_lic(h[2]))} / Wikimedia Commons</small>'
        else: img='<div class="noimg">📍</div>'
        cs.append(f'<a class="card" href="../{OUT[x["kind"]]}/{x["fn"]}">{img}<span class="why">{why}</span><div><b>{esc(x["code"])}　{esc(x["t1"])}</b><span>{esc(x["intro"][:48 if it["lang"]=="zh" else 100])}…</span>{cr}</div></a>')
    return f'<h2>{L["next"]}</h2><div class="sim next">'+''.join(cs)+f'</div><div class="subs"><span>{L["subt"]}</span><a href="https://www.youtube.com/@bebeno_go?sub_confirmation=1" target="_blank" rel="noopener">{L["subb"]}</a></div>'
for it in items:
    os.makedirs(os.path.join(R,OUT[it['kind']]),exist_ok=True)
    open(os.path.join(R,OUT[it['kind']],it['fn']),'w',encoding='utf-8').write(it.pop('html').replace('<!--NEXT-->',next_html(it)))
def card(it,lang):
    L=T[lang]; h=it['hero']; img=f'<img src="{esc(fp(h[0],700))}" alt="{esc(it["t1"])}" loading="lazy">' if h else '<div class="noimg">📍</div>'
    cr=f'<small class="cr">{L["photo"]}{"：" if lang=="zh" else ": "}{esc(h[1] or L["authorna"])} / {esc(norm_lic(h[2]))} / Wikimedia Commons</small>' if h else ''
    return f'<a class="card" href="../{OUT[it["kind"]]}/{it["fn"]}">{img}<div><b>{esc(it["code"])}　{esc(it["t1"])}</b><span>{esc(it["intro"][:56 if lang=="zh" else 110])}…</span>{cr}</div></a>'
def index(lang):
    L=T[lang]; en=lang=='en'; its=[i for i in items if i['lang']==lang and i['pub']]
    secs=''.join(f'<h2 class="sec-h">{L[k]}</h2><div class="list">'+''.join(card(i,lang) for i in its if i['kind']==k)+'</div>' for k in ['EP','SPOT','PIN'] if any(i['kind']==k for i in its))
    title='Places & towns guide｜BEBENO go' if en else '景點與小鎮介紹｜BEBENO go'
    desc='Guides to every place in Where on Earth?!: main episodes, SPOT sights and PIN towns — fun facts, where we went and similar places around the world.' if en else '《這是哪裡啦？！》正片、SPOT 景點與 PIN 小鎮的介紹頁：冷知識、這集去了哪裡、世界上類似的地方。'
    lead='Every place we visit in Where on Earth?! has its own guide page: fun facts, where we went, and similar places around the world.' if en else '《這是哪裡啦？！》每一集去過的地方都有一頁介紹：冷知識、這集去了哪裡，還有世界上類似的地方。'
    sw='<a href="./" lang="zh-Hant">🌐 中文</a>' if en else '<a href="index_en.html" lang="en">🌐 English</a>'
    fn='index_en.html' if en else 'index.html'
    open(os.path.join(D,fn),'w',encoding='utf-8').write(f"""<!doctype html><html lang="{'en' if en else 'zh-Hant'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{title}</title>
<meta name="description" content="{desc}"><link rel="canonical" href="https://bebenogo.com/spot/{'' if not en else fn}"><link rel="icon" href="../icon-64.png">
<link rel="alternate" hreflang="zh-Hant" href="https://bebenogo.com/spot/"><link rel="alternate" hreflang="en" href="https://bebenogo.com/spot/index_en.html">
{share(SITE+'spot/'+('' if not en else fn),title,desc,SITE+'logo.jpg',lang,'website')}<style>{CSS}</style></head><body>
<header class="top"><h1>📍 {'Places & towns' if en else '景點與小鎮介紹'}</h1><nav><a href="../map/">🗺️ {'Map' if en else '互動地圖'}</a> <a href="../">BEBENO go</a> {sw}</nav></header>
<main><p>{lead}</p>{secs}</main><footer>BEBENO go</footer>{BEACON}</body></html>""")
index('zh'); index('en')
json.dump([{'kind':i['kind'],'no':i['no'],'id':i['id'],'lang':i['lang'],'pub':i['pub'],'fn':i['fn']} for i in items],open(os.path.join(D,'built.json'),'w'),ensure_ascii=False)
# ── sitemap.xml 自動對齊（2026-12-23）：已公開的介紹頁一定在清單裡、還沒公開（noindex）的不放；其他網址原樣保留 ──
def sync_sitemap():
    import datetime
    p=os.path.join(R,'sitemap.xml'); s=open(p,encoding='utf-8',newline='').read(); nl='\r\n' if '\r\n' in s else '\n'
    guide=re.compile(r'https://bebenogo\.com/(?:spot|pin|ep)/\d+(?:_en)?\.html')
    want=[SITE+OUT[i['kind']]+'/'+i['fn'] for i in items if i['pub']]; wantset=set(want)
    today=datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=8))).date().isoformat()
    before=set(re.findall(r'<loc>([^<]+)</loc>',s)); out=[]; have=set(); removed=[]
    for l in s.split(nl):
        m=re.search(r'<loc>([^<]+)</loc>',l)
        if m and guide.fullmatch(m.group(1)):
            if m.group(1) not in wantset: removed.append(m.group(1)); continue
            have.add(m.group(1))
        if l.strip()=='</urlset>':
            for u in want:
                if u not in have: out.append(f'  <url><loc>{u}</loc><lastmod>{today}</lastmod></url>'); have.add(u)
        out.append(l)
    new=nl.join(out)
    if new!=s: open(p,'w',encoding='utf-8',newline='').write(new)
    return [u for u in want if u not in before],removed
sm_added,sm_removed=sync_sitemap()
from collections import Counter
print('built',len(items),Counter((i['kind'],i['lang'],i['pub']) for i in items))
print('sitemap +',[u.replace(SITE,'') for u in sm_added],'-',[u.replace(SITE,'') for u in sm_removed])
