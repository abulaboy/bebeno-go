import cv2,numpy as np,os
BG={'':((160,67,90),(49,18,25)),'lt':((255,255,255),(174,207,220)),'or':((96,178,255),(6,78,169)),'tl':((180,192,44),(68,72,8))}
STG=dict(home='',away='lt',alt='',xmas='lt',cny='lt',holi='',kids='',map='lt',diwali='or',retro='tl')
os.makedirs('det',exist_ok=True)
# 位置（1800×1860 原圖座標）：胸前字、袖口臂章、專屬細節
A=(380,440,1060,795);B=(60,440,740,965);C=dict(home=(420,1160,1140,1700),away=(840,380,1560,920),alt=(640,120,1360,660),xmas=(420,1220,1140,1760),cny=(420,1160,1140,1700),holi=(420,900,1140,1440),kids=(840,820,1560,1360),map=(420,1130,1140,1670),diwali=(420,1240,1140,1780),retro=(840,820,1560,1360))
B=(64,452,572,833);A=(420,470,1140,1010)
for i,g in STG.items():
    p=cv2.imread(f'out/_{i}-front.png',-1).astype(np.float32)/255
    for n,(x0,y0,x1,y1) in zip('abc',(A,B,C[i])):
        c=p[y0:y1,x0:x1];h,w=c.shape[:2];yy,xx=np.mgrid[0:h,0:w];r=np.clip(np.hypot((xx-w/2)/w,(yy-h/2)/h)*1.5,0,1)[...,None]
        a,b=[np.array(k,np.float32)/255 for k in BG[g]];bg=a*(1-r)+b*r
        sh=cv2.GaussianBlur(np.roll(c[...,3],16,0),(0,0),16)[...,None];bg=bg*(1-.35*sh)
        o=c[...,:3]*c[...,3:]+bg*(1-c[...,3:]);o=cv2.resize(o,(720,540),interpolation=cv2.INTER_AREA if w>720 else cv2.INTER_CUBIC)
        cv2.imwrite(f'det/{i}-{n}.webp',(np.clip(o,0,1)*255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,80])
cv2.imwrite('sheet.jpg',cv2.vconcat([cv2.hconcat([cv2.resize(cv2.imread(f'det/{i}-{n}.webp'),(480,360)) for n in 'abc']) for i in('home','holi','diwali','xmas')]))
