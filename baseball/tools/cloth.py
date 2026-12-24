"""把 flat.js 的分層設計圖做成布：皺褶、光影、網眼布紋、貼布字車縫、刺繡臂章。
用法：python3 cloth.py <layers> <輸出> <球衣id...>"""
import cv2, numpy as np, sys, os
L,OUT,IDS=sys.argv[1],sys.argv[2],sys.argv[3:]
os.makedirs(OUT,exist_ok=True); S=1.5; f32=np.float32
def rd(n):
    a=cv2.imread(f'{L}/{n}.png',-1); 
    if a is None: return None
    a=a.astype(f32)/255; a[...,:3]=np.where(a[...,3:]>.003,a[...,:3],0); return a
H,W=rd('mask.front').shape[:2]
G=lambda a,s:cv2.GaussianBlur(a,(0,0),s)
yy,xx=np.mgrid[0:H,0:W].astype(f32)
q=4; hy,hx=np.mgrid[0:H//q+1,0:W//q+1].astype(f32); hy*=q/S; hx*=q/S
def up(a): return cv2.resize(a,(a.shape[1]*q,a.shape[0]*q),interpolation=cv2.INTER_CUBIC)[:H,:W]
def fbm(seed,sx,sy):
    r=np.random.default_rng(seed);o=np.zeros(hx.shape,f32);amp=1
    for k in range(3):
        n=r.standard_normal((max(3,int(1240/sy*2**k)+3),max(3,int(1200/sx*2**k)+3))).astype(f32)
        o+=amp*cv2.resize(n,(hx.shape[1],hx.shape[0]),interpolation=cv2.INTER_CUBIC);amp*=.42
    return o
def fold(p0,p1,p2,w,a,sharp=.6):
    """一條皺褶：二次曲線，中間最高、兩端收掉；一側陡一側緩"""
    t=np.linspace(0,1,46)[:,None];p=(1-t)**2*np.array(p0)+2*t*(1-t)*np.array(p1)+t*t*np.array(p2)
    o=np.zeros(hx.shape,f32);d=np.gradient(p,axis=0);d/=np.linalg.norm(d,axis=1,keepdims=True)+1e-6
    for i,(x,y) in enumerate(p):
        u=i/45;A=np.sin(np.pi*min(1,u*1.05+.06))**.8;dx,dy=hx-x,hy-y
        s=dx*-d[i,1]+dy*d[i,0];l=dx*d[i,0]+dy*d[i,1];ww=np.where(s>0,w,w*sharp)*(.6+.6*u)
        o=np.maximum(o,A*np.exp(-(s/ww)**2-(l/(w*.9))**2))
    return a*o
M=lambda p:(1200-p[0],p[1])
def folds(back):
    r=np.random.default_rng(9 if back else 4);o=np.zeros(hx.shape,f32)
    base=[((292,452),(372,500),(430,628),15,8),((296,470),(350,560),(372,742),17,8.5),((292,520),(330,640),(326,830),16,6),((300,440),(410,452),(500,520),13,5),
          ((300,800),(350,900),(330,1100),24,8),((392,820),(420,960),(396,1130),26,7),((500,780),(512,940),(488,1140),24,5.5),((352,206),(400,262),(420,372),20,5),((300,700),(380,752),(470,748),14,4)]
    for b in base:
        for side in (0,1):
            j=lambda p:(p[0]+r.normal(0,11),p[1]+r.normal(0,15));P=[j(x) for x in b[:3]]
            if side:P=[M(x) for x in P]
            o+=fold(*P,b[3]*r.uniform(.85,1.2),b[4]*r.uniform(.75,1.15))
    if back:
        o+=fold((420,236),(600,300),(780,236),22,4)+fold((480,770),(600,800),(724,764),16,3.5)
    else:o+=fold((486,190),(520,300),(562,360),15,4)+fold(M((486,190)),M((520,300)),M((562,360)),15,4)
    return o
def sfolds():
    o=fold((300,430),(230,424),(160,392),13,8)+fold((290,470),(214,486),(134,452),14,7)+fold((272,520),(200,560),(120,520),13,5)+fold((318,220),(262,262),(214,336),19,6)+fold((312,320),(262,350),(214,400),14,6)
    return o
DR={}
def drape(kind):
    if kind in DR:return DR[kind]
    m=rd({'front':'mask.front','back':'mask.back'}.get(kind,'mask.'+kind))[...,3]
    if kind in('front','back'):
        h=folds(kind=='back')+1.7*fbm(3 if kind=='back' else 1,150,330)+.55*fbm(8,60,80);R=46
    else:
        h=sfolds()+1.5*fbm(5,120,120)+.5*fbm(6,50,50);R=30
        if kind=='slvR':h=h[:,::-1]
    h=up(h.astype(f32)).astype(f32);dt=cv2.distanceTransform((m>.5).astype(np.uint8),cv2.DIST_L2,5)/S
    t=np.clip(dt/R,0,1);h=h+R*.42*np.sqrt(np.clip(1-(1-t)**2,0,1)); h=G(h.astype(f32),2.2)*f32(S)
    DR[kind]=(m,h,dt);return DR[kind]
Lt=np.array([-.46,-.62,.64]);Lt/=np.linalg.norm(Lt)
def light(h,k=1.0):
    gx=cv2.Sobel(h,cv2.CV_32F,1,0,ksize=3)/8*k;gy=cv2.Sobel(h,cv2.CV_32F,0,1,ksize=3)/8*k
    n=1/np.sqrt(gx*gx+gy*gy+1);d=(-gx*Lt[0]-gy*Lt[1]+Lt[2])*n
    hv=np.array([Lt[0],Lt[1],Lt[2]+1]);hv/=np.linalg.norm(hv);sp=np.clip((-gx*hv[0]-gy*hv[1]+hv[2])*n,0,1)**14
    return np.clip(d,0,None)/Lt[2],sp,gx,gy
def over(dst,col,a):
    a=a[...,None];o=a+dst[...,3:]*(1-a);dst[...,:3]=(col*a+dst[...,:3]*dst[...,3:]*(1-a))/np.maximum(o,1e-5);dst[...,3:]=o
# 網眼布紋（交錯小孔）與斜紋貼布
P=7.4;row=np.floor(yy/(P*.5));ux=(xx+np.where(row%2==0,0,P/2))%P-P/2;uy=yy%(P*.5)-P*.25
MESH=1-.17*np.exp(-(ux**2/2.6+uy**2/1.3));MESH/=MESH.mean()
TW=1+.035*np.sin((xx+yy*.9)*2*np.pi/5.2)
GR=1+.018*np.random.default_rng(2).standard_normal((H,W)).astype(f32)
def shade(rgb,h,tex,hl=.10,k=1.0):
    d,sp,_,_=light(h,k);d=np.clip(.36+.64*d,.2,1.35)[...,None]
    lin=rgb**2.2;lin=lin*(d**1.75)*tex[...,None]**1.5+(hl*.32*np.clip(sp-.42,0,1))[...,None]
    return np.clip(lin,0,1)**(1/2.2)
def warp(a,h,k=2.6):
    _,_,gx,gy=light(h);return cv2.remap(a,(xx+gx*k).astype(f32),(yy+gy*k).astype(f32),cv2.INTER_LINEAR,borderValue=0)
def arc(mask):
    """每個像素到最近邊緣的距離，和沿著邊緣走了多長（車縫線用）"""
    cs,_=cv2.findContours(mask,cv2.RETR_LIST,cv2.CHAIN_APPROX_NONE);seed=np.full(mask.shape,255,np.uint8);val=np.zeros(mask.shape,f32)
    for c in cs:
        c=c[:,0,:]
        if len(c)<12:continue
        dl=np.hypot(*(np.diff(c,axis=0,append=c[:1]).T));s=np.cumsum(dl);val[c[:,1],c[:,0]]=s;seed[c[:,1],c[:,0]]=0
    d,lab=cv2.distanceTransformWithLabels(seed,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL)
    lut=np.zeros(lab.max()+1,f32);lut[lab[seed==0]]=val[seed==0];return d,lut[lab]
def applique(cv,lay,h,band=6.5,rise=3.2,tex=TW,sh=.42,embro=False,stitch=.16):
    """一層貼布：底下的影子、鼓起的邊、緞面車縫"""
    a0=lay[...,3];ys,xs=np.where(a0>.02)
    if len(ys)==0:return
    p=26;y0,y1,x0,x1=max(ys.min()-p,0),min(ys.max()+p,H),max(xs.min()-p,0),min(xs.max()+p,W);sl=(slice(y0,y1),slice(x0,x1))
    l=lay[sl];hh=h[sl];X,Y=xx[sl]-x0,yy[sl]-y0;gx=cv2.Sobel(hh,cv2.CV_32F,1,0,ksize=3)/8;gy=cv2.Sobel(hh,cv2.CV_32F,0,1,ksize=3)/8
    l=cv2.remap(l,(X+gx*2.6).astype(f32),(Y+gy*2.6).astype(f32),cv2.INTER_LINEAR);a=l[...,3];d,s=arc((a>.5).astype(np.uint8)*255);d=np.where(a>.5,d,0)
    e=np.clip(d/band,0,1);b=np.sin(np.pi*np.clip(d/band,0,1));bump=rise*np.sqrt(np.clip(1-(1-np.clip(d/(band*.55),0,1))**2,0,1))+.7*b
    st=np.where(d<band,1+stitch*np.sin(s*2*np.pi/4.6+d*.5)*np.clip((band-d)/1.5,0,1),1)
    # 不同顏色的字母交界也壓一圈暗邊
    t=tex[sl]*st
    if embro:
        lum=G(l[...,:3].mean(2),1.0);ang=np.where(lum>.5,1,-1);t=t*(1+.10*np.sin((X+ang*Y*.7)*2*np.pi/4.3));bump=bump+2.2*G((lum),1.2)
    sub=cv[sl];M2=np.float32([[1,0,3.6],[0,1,5]]);sa=G(cv2.warpAffine(a,M2,(a.shape[1],a.shape[0])),3.4)
    sub[...,:3]*=(1-sh*np.clip(sa,0,1)*(1-a*.999))[...,None]
    sa=cv2.warpAffine(a,np.float32([[1,0,1],[0,1,1.4]]),(a.shape[1],a.shape[0]));sub[...,:3]*=(1-.35*sa*(1-a))[...,None]
    dd,sp,_,_=light(hh+G(bump,.8),1.0);dd=np.clip(.36+.64*dd,.25,1.4)[...,None]
    c=np.clip((l[...,:3]**2.2)*(dd**1.6)*(t[...,None]**1.6)*GR[sl][...,None]+(.05*np.clip(sp-.4,0,1))[...,None],0,1)**(1/2.2)
    over(sub,c,a)
def panel(cv,name,kind,extra=None):
    m,h,dt=drape(kind);a=warp(rd(name),h);tex=MESH*GR;c=shade(a[...,:3],h,tex)
    c*=(1-.20*np.exp(-dt/5))[...,None]
    over(cv,c,a[...,3]*m);return m,h
def dropsh(cv,m,dx,dy,bl,k):
    s=G(cv2.warpAffine(m,np.float32([[1,0,dx],[0,1,dy]]),(W,H)),bl);cv[...,:3]*=(1-k*s)[...,None]
def finish(cv,name):
    ys,xs=np.where(cv[...,3]>.02);y0,y1,x0,x1=44,H-6-1,70,W-70
    c=cv[y0:y1,x0:x1];pm=c.copy();pm[...,:3]*=pm[...,3:]
    def out(w,n,ql):
        hh=round(w*c.shape[0]/c.shape[1]);r=cv2.resize(pm,(w,hh),interpolation=cv2.INTER_AREA)
        rgb=r[...,:3]/np.maximum(r[...,3:],1e-4);rgb=rgb+.45*(rgb-G(rgb,1.0)) if w>600 else rgb+.25*(rgb-G(rgb,.8))
        o=np.dstack([np.clip(rgb,0,1),np.clip(r[...,3],0,1)]);cv2.imwrite(f'{OUT}/{n}.webp',(o*255+.5).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,ql])
    return out
WHO=['rudy','teju','idhu','kazi','migo','ladu']
for i in IDS:
    sl=np.zeros((H,W,4),f32);patches={}
    for k in('slvL','slvR'):panel(sl,f'{i}.{k}',k)
    for v in('front','back'):
        cv=sl.copy();pt=rd(f'{i}.{v}.patch');m,h,dt=drape(v)
        if pt is not None:
            hs=np.where(xx<W/2,drape('slvL')[1],drape('slvR')[1]);applique(cv,pt,hs.astype(f32),band=5,rise=3,embro=True,tex=np.ones_like(TW),stitch=.2)
        if v=='front':
            im=rd('mask.inner')[...,3];ia=rd(f'{i}.inner');c=ia[...,:3]*MESH[...,None]*(.60+.18*np.clip((yy-150)/260,0,1))[...,None]
            c*=(1-.35*G((im<.5).astype(f32),9))[...,None];over(cv,c,ia[...,3])
        dropsh(cv,m,0,5,9,.34);dropsh(cv,m,0,1,2.5,.25)
        panel(cv,f'{i}.{v}',v)
        # 袖籠接縫：一條暗溝加亮邊
        applique(cv,rd(f'{i}.{v}.pipe'),h,band=7,rise=4.5,tex=np.ones_like(TW),sh=.3,stitch=.10)
        if v=='front':
            for w in WHO[1:]:
                if os.environ.get('QUICK'):break
                c2=cv.copy()
                for t in('t0','t1','t2'):applique(c2,rd(f'{i}.front-{w}.{t}'),h,band=6 if t!='t1' else 4,rise=3 if t!='t1' else 1.4)
                b=rd(f'{i}.btn');over(c2,b[...,:3],b[...,3]);finish(c2,i)(800,f'{i}-front-{w}',78)
            for t in('t0','t1','t2'):applique(cv,rd(f'{i}.front.{t}'),h,band=6 if t!='t1' else 4,rise=3 if t!='t1' else 1.4)
            b=rd(f'{i}.btn');over(cv,b[...,:3],b[...,3]);o=finish(cv,i);o(1000,f'{i}-front',84);o(440,f'{i}-front-s',80)
            cv2.imwrite(f'{OUT}/_{i}-front.png',(np.clip(cv,0,1)*255).astype(np.uint8))
        else:
            applique(cv,rd(f'{i}.crest'),h,band=3,rise=1.6,sh=.3)
            for w in WHO:
                c2=cv.copy()
                for t in('t0','t1','t2'):applique(c2,rd(f'{i}.back-{w}.{t}'),h,band=6.5 if t!='t1' else 4,rise=3 if t!='t1' else 1.4)
                o=finish(c2,i);o(1000 if w=='rudy' else 800,f'{i}-back-{w}',82 if w=='rudy' else 78)
                if w=='rudy':o(440,f'{i}-back-s',80);cv2.imwrite(f'{OUT}/_{i}-back.png',(np.clip(c2,0,1)*255).astype(np.uint8))
                if os.environ.get('QUICK'):break
    print(i,flush=True)
