import re
def clean(t): return t.replace('\\','')
def parse(path):
    t=clean(open(path,encoding='utf-8').read())
    lines=[l.rstrip() for l in t.split('\n')]
    while lines and not lines[0].strip(): lines.pop(0)
    title=lines[0].lstrip('# ').strip()
    sec={'_intro':[]};cur='_intro'
    for l in lines[1:]:
        m=re.match(r'^##\s+(.+)',l)
        if m: cur=m.group(1).strip(); sec[cur]=[]; continue
        sec[cur].append(l)
    def get(*names):
        for n in names:
            for k in sec:
                if k.startswith(n): return sec[k]
        return []
    intro=[p.strip() for p in '\n'.join(get('景點簡介')+sec['_intro']).split('\n\n') if p.strip()]
    facts=[]
    for l in get('冷知識'):
        m=re.match(r'^\d+\.\s*(.+)',l.strip())
        if not m: continue
        body=m.group(1); src=''
        mm=re.search(r'出處[:：]\s*(\S+)\s*$',body)
        if mm: src=mm.group(1); body=body[:mm.start()].strip()
        h=''; mh=re.match(r'\*\*(.+?)\*\*[:：]?\s*(.*)',body)
        if mh: h,body=mh.group(1).rstrip('：:。'),mh.group(2)
        facts.append((h,body,src))
    hero=None
    hl=get('主圖')
    if hl:
        d={}
        for l in hl:
            m=re.match(r'^[-*]\s*(檔名|作者|授權)[:：]\s*(.+)',l.strip())
            if m: d[m.group(1)]=m.group(2).strip()
        if d.get('檔名') and d['檔名'] not in('無','—'): hero=(d['檔名'].replace('File:','').strip(),d.get('作者',''),d.get('授權',''))
    simTitle='世界上類似的地方'; sim=[]
    for l in get('世界上類似的地方','世界上其他'):
        s=l.strip()
        m=re.match(r'^小標題[:：]\s*(.+)',s)
        if m: simTitle=m.group(1).strip(); continue
        m=re.match(r'^\d+\.\s*(.+)',s)
        if m:
            p=[x.strip() for x in m.group(1).split('｜')]
            if len(p)>=6: sim.append({'name':p[0],'img':p[1],'artist':p[2],'lic':p[3],'desc':p[4],'url':p[5]})
            elif len(p)>=3: sim.append({'name':p[0],'img':'','artist':'','lic':'','desc':p[-2] if len(p)>3 else p[1],'url':p[-1]})
    stops=[]
    for l in get('這集去了哪裡'):
        m=re.match(r'^\d+\.\s*(.+)',l.strip())
        if m:
            p=[x.strip() for x in m.group(1).split('｜')]
            p+=['']*(6-len(p))
            stops.append({'name':p[0],'kind':p[1],'desc':p[2],'img':'' if p[3] in('無','') else p[3],'artist':p[4],'lic':p[5]})
    coord=' '.join(x.strip() for x in get('座標') if x.strip())
    yt=' '.join(x.strip() for x in get('YouTube') if x.strip())
    return dict(title=title,intro=intro,facts=facts,hero=hero,simTitle=simTitle,sim=sim,stops=stops,coord=coord,yt=yt)
