#!/usr/bin/env python3
"""球探部「追蹤照」產生器：畫一張場景＋人影，再弄糊、加雜訊和相機時間戳。

用法：python3 team/tools/sightings.py            （全部重做）
      python3 team/tools/sightings.py sasquatch   （只做一張）
輸出：team/img/scout/<id>.jpg（800x600）

梗的設定：照片都是 Kazi 邊跑邊拍的，所以永遠是糊的。
要加新的追蹤對象，就在最下面的 SCENES 加一個函式。這些圖是程式畫的，不是真的照片。
"""
import os
import sys

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

W, H = 960, 720
OUT = os.path.join(os.path.dirname(__file__), '..', 'img', 'scout')
MONO = '/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf'
if not os.path.exists(MONO):
    MONO = '/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf'


def rng(seed):
    return np.random.default_rng(seed)


def vgrad(top, bottom, h=H, w=W):
    t = np.linspace(0, 1, h, dtype=np.float32)[:, None, None]
    a = np.array(top, np.float32)[None, None, :]
    b = np.array(bottom, np.float32)[None, None, :]
    return np.repeat(a * (1 - t) + b * t, w, axis=1)


def cloud(r, cells=8, amp=1.0, h=H, w=W):
    small = r.random((max(2, cells * h // w), cells)).astype(np.float32)
    big = cv2.resize(small, (w, h), interpolation=cv2.INTER_CUBIC)
    return (big - 0.5) * 2 * amp


def bgr(c):
    """(r,g,b) -> cv2 的 (b,g,r)。全程用 RGB 陣列，畫圖時才轉。"""
    return (float(c[0]), float(c[1]), float(c[2]))


def figure(img, cx, base, height, color, lean=0.0, stride=0.25, arm=0.3, bulk=1.0, backpack=None, pole=False):
    """畫一個站著的人影。cx/base 是腳底中心，height 是全高（像素）。"""
    c = bgr(color)
    hd = height * 0.13            # 頭高
    sh = base - height * 0.80     # 肩膀高度
    hip = base - height * 0.46
    sw = height * 0.20 * bulk     # 半肩寬
    hw = height * 0.13 * bulk     # 半臀寬
    lx = lean * height
    # 腿
    th = int(height * 0.105 * bulk)
    for s in (-1, 1):
        knee = (int(cx + s * stride * height * 0.55 + lx * 0.3), int(base - height * 0.23))
        foot = (int(cx + s * stride * height + (10 if s > 0 else -4)), int(base))
        cv2.line(img, (int(cx + s * hw * 0.5 + lx * 0.5), int(hip)), knee, c, th, cv2.LINE_AA)
        cv2.line(img, knee, foot, c, int(th * 0.85), cv2.LINE_AA)
        cv2.ellipse(img, (foot[0] + 8, foot[1]), (int(th * 0.9), int(th * 0.4)), 0, 0, 360, c, -1, cv2.LINE_AA)
    # 軀幹
    pts = np.array([[cx - sw + lx, sh], [cx + sw + lx, sh], [cx + hw + lx * 0.5, hip + 8], [cx - hw + lx * 0.5, hip + 8]], np.int32)
    cv2.fillConvexPoly(img, pts, c, cv2.LINE_AA)
    cv2.ellipse(img, (int(cx + lx), int(sh + 4)), (int(sw), int(height * 0.07)), 0, 0, 360, c, -1, cv2.LINE_AA)
    # 手臂
    at = int(height * 0.085 * bulk)
    for s in (-1, 1):
        elbow = (int(cx + lx + s * (sw + height * 0.03) - s * arm * height * 0.1), int(sh + height * 0.22))
        hand = (int(cx + lx + s * (sw * 0.9) + s * arm * height * 0.35), int(sh + height * 0.44))
        cv2.line(img, (int(cx + lx + s * sw * 0.9), int(sh + 6)), elbow, c, at, cv2.LINE_AA)
        cv2.line(img, elbow, hand, c, int(at * 0.85), cv2.LINE_AA)
    # 頭（沒有脖子，比較像傳說生物）
    cv2.ellipse(img, (int(cx + lx * 1.25), int(sh - hd * 0.55)), (int(hd * 0.62), int(hd * 0.72)), 0, 0, 360, c, -1, cv2.LINE_AA)
    if backpack:
        bc = bgr(backpack)
        cv2.rectangle(img, (int(cx - sw - height * 0.09), int(sh + 4)), (int(cx - sw * 0.2), int(hip - 6)), bc, -1, cv2.LINE_AA)
    if pole:
        cv2.line(img, (int(cx + sw + height * 0.2), int(sh + height * 0.36)), (int(cx + sw + height * 0.28), int(base)), bgr((40, 40, 40)), 3, cv2.LINE_AA)


def motion(img, k, angle=0.0):
    k = max(3, int(k) | 1)
    ker = np.zeros((k, k), np.float32)
    ker[k // 2, :] = 1.0
    m = cv2.getRotationMatrix2D((k / 2 - 0.5, k / 2 - 0.5), angle, 1.0)
    ker = cv2.warpAffine(ker, m, (k, k))
    ker /= max(ker.sum(), 1e-6)
    return cv2.filter2D(img, -1, ker, borderType=cv2.BORDER_REFLECT)


def shake(img, dx, dy, a=0.5):
    m = np.float32([[1, 0, dx], [0, 1, dy]])
    ghost = cv2.warpAffine(img, m, (img.shape[1], img.shape[0]), borderMode=cv2.BORDER_REFLECT)
    return cv2.addWeighted(img, 1 - a, ghost, a, 0)


def finish(img, r, sat=0.6, tint=(1, 1, 1), grain=9.0, vig=0.55, crunch=38):
    img = np.clip(img, 0, 255)
    gray = img.mean(axis=2, keepdims=True)
    img = gray + (img - gray) * sat
    img = img * np.array(tint, np.float32)[None, None, :]
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    d = np.sqrt(((xx - W / 2) / (W / 2)) ** 2 + ((yy - H / 2) / (H / 2)) ** 2)
    img = img * (1 - vig * np.clip(d - 0.35, 0, 1) ** 1.6)[:, :, None]
    img = img + r.normal(0, grain, (H, W, 1)).astype(np.float32)
    img = np.clip(img, 0, 255).astype(np.uint8)
    ok, enc = cv2.imencode('.jpg', cv2.cvtColor(img, cv2.COLOR_RGB2BGR), [cv2.IMWRITE_JPEG_QUALITY, crunch])
    return cv2.cvtColor(cv2.imdecode(enc, cv2.IMREAD_COLOR), cv2.COLOR_BGR2RGB)


def annotate(img, stamp, circle=None, arrow=None, tag='BEBENO GO SCOUTING / CAM-K'):
    """糊完之後才畫上清楚的東西：時間戳、紅圈、箭頭。"""
    pil = Image.fromarray(img)
    d = ImageDraw.Draw(pil)
    f1 = ImageFont.truetype(MONO, 22)
    f2 = ImageFont.truetype(MONO, 17)
    d.rectangle([0, H - 44, W, H], fill=(0, 0, 0))
    d.text((18, H - 36), stamp, font=f1, fill=(245, 240, 228))
    tw = d.textlength(tag, font=f2)
    d.text((W - tw - 18, H - 33), tag, font=f2, fill=(240, 120, 36))
    d.ellipse([18, 18, 34, 34], fill=(225, 40, 40))
    d.text((44, 14), 'REC', font=f1, fill=(245, 240, 228))
    out = np.array(pil)
    red = (232, 44, 44)
    if circle:
        (cx, cy), (rx, ry) = circle
        cv2.ellipse(out, (cx, cy), (rx, ry), -8, 12, 352, red, 5, cv2.LINE_AA)
        cv2.ellipse(out, (cx + 3, cy - 2), (rx + 5, ry + 3), -6, 200, 330, red, 3, cv2.LINE_AA)
    if arrow:
        cv2.arrowedLine(out, arrow[0], arrow[1], red, 6, cv2.LINE_AA, tipLength=0.22)
    return out


def trunks(img, r, n, color, wmin=18, wmax=70, alpha=1.0, top=0, bottom=H):
    layer = img.copy()
    for _ in range(n):
        x = int(r.integers(0, W))
        w = int(r.integers(wmin, wmax))
        shade = r.uniform(0.75, 1.15)
        c = tuple(float(v * shade) for v in color)
        cv2.rectangle(layer, (x, top), (x + w, bottom), c, -1)
    return cv2.addWeighted(layer, alpha, img, 1 - alpha, 0)


# ---------- 六個場景 ----------

def sasquatch():
    r = rng(11)
    img = vgrad((168, 182, 160), (92, 104, 84))
    img += cloud(r, 6, 18)[:, :, None]
    img = trunks(img, r, 9, (120, 132, 116), 14, 40, 0.55)            # 遠處的樹
    cv2.rectangle(img, (0, 560), (W, H), bgr((66, 74, 56)), -1)
    figure(img, 520, 610, 430, (38, 30, 24), lean=-0.05, stride=0.20, arm=0.25, bulk=1.25)
    img = trunks(img, r, 4, (52, 48, 40), 60, 120, 1.0)               # 近處的樹，擋住一半
    cv2.rectangle(img, (430, 0), (505, H), bgr((48, 44, 36)), -1)
    img = cv2.GaussianBlur(img, (0, 0), 4.5)
    img = motion(img, 43, 6)
    img = shake(img, 12, 4, 0.36)
    img = finish(img, r, sat=0.55, tint=(1.0, 1.02, 0.94))
    return annotate(img, '2026-09-14  06:41:07', circle=((560, 330), (150, 250)), arrow=((860, 150), (720, 240)))


def skunkape():
    r = rng(23)
    img = vgrad((150, 168, 140), (60, 84, 72))
    img += cloud(r, 5, 14)[:, :, None]
    img = trunks(img, r, 7, (40, 52, 46), 26, 80, 0.8, 0, 430)        # 柏樹
    cv2.rectangle(img, (0, 430), (W, H), bgr((34, 58, 54)), -1)       # 水面
    for i in range(26):                                               # 水波反光
        y = int(r.integers(440, H))
        x = int(r.integers(0, W - 200))
        cv2.line(img, (x, y), (x + int(r.integers(60, 260)), y), bgr((88, 122, 110)), 2, cv2.LINE_AA)
    figure(img, 470, 560, 330, (20, 26, 22), lean=0.04, stride=0.12, arm=0.15, bulk=1.3)
    cv2.rectangle(img, (0, 500), (W, H), bgr((32, 54, 50)), -1)       # 下半身在水裡
    cv2.ellipse(img, (470, 505), (170, 16), 0, 0, 360, bgr((70, 100, 92)), 3, cv2.LINE_AA)
    for i in range(70):                                               # 前景的草
        x = int(r.integers(0, W))
        cv2.line(img, (x, H), (x + int(r.integers(-30, 30)), int(r.integers(470, 640))), bgr((22, 34, 26)), int(r.integers(3, 8)), cv2.LINE_AA)
    haze = np.zeros((H, W), np.float32)                               # 一團味道
    cv2.ellipse(haze, (690, 250), (190, 90), -10, 0, 360, 1.0, -1)
    haze = cv2.GaussianBlur(haze, (0, 0), 50)[:, :, None]
    img = img * (1 - haze * 0.3) + np.array((176, 190, 70), np.float32) * haze * 0.3
    img = cv2.GaussianBlur(img, (0, 0), 4.5)
    img = motion(img, 37, -12)
    img = shake(img, -9, 10, 0.36)
    img = finish(img, r, sat=0.7, tint=(0.96, 1.04, 0.9), grain=11)
    return annotate(img, '2026-10-03  18:02:55', circle=((470, 370), (150, 140)), arrow=((130, 170), (300, 290)))


def orangpendek():
    r = rng(37)
    img = vgrad((176, 196, 150), (96, 124, 70))
    img += cloud(r, 7, 14)[:, :, None]
    cv2.ellipse(img, (500, 372), (34, 30), 0, 0, 360, bgr((54, 38, 26)), -1, cv2.LINE_AA)   # 只露出頭頂
    for i in range(520):                                              # 很高的草
        x = int(r.integers(-20, W + 20))
        top = int(r.integers(330, 520))
        g = r.uniform(0.6, 1.1)
        cv2.line(img, (x, H), (x + int(r.integers(-40, 40)), top), bgr((70 * g, 104 * g, 48 * g)), int(r.integers(3, 9)), cv2.LINE_AA)
    img = cv2.GaussianBlur(img, (0, 0), 5)
    img = motion(img, 39, 3)
    img = shake(img, 9, -6, 0.45)
    img = finish(img, r, sat=0.75, tint=(1.02, 1.0, 0.9))
    return annotate(img, '2026-10-21  11:27:30', circle=((500, 360), (70, 56)), arrow=((760, 180), (585, 320)))


def mapinguari():
    r = rng(41)
    img = vgrad((30, 44, 30), (8, 14, 8))
    img += cloud(r, 6, 10)[:, :, None]
    img = trunks(img, r, 8, (14, 24, 14), 30, 110, 0.9)
    figure(img, 500, 640, 470, (4, 10, 4), lean=0.0, stride=0.16, arm=0.3, bulk=1.35)
    cv2.circle(img, (500, 236), 13, bgr((235, 255, 215)), -1, cv2.LINE_AA)                 # 一隻眼睛
    cv2.ellipse(img, (500, 420), (58, 15), 0, 0, 360, bgr((120, 170, 110)), -1, cv2.LINE_AA)  # 肚子上那張嘴
    glow = cv2.GaussianBlur(img, (0, 0), 26)
    img = cv2.addWeighted(img, 0.7, glow, 0.6, 0)
    img = cv2.GaussianBlur(img, (0, 0), 5)
    img = motion(img, 33, 80)
    img = shake(img, 6, 14, 0.4)
    img = finish(img, r, sat=0.0, tint=(0.55, 1.25, 0.6), grain=14, vig=0.7)
    return annotate(img, '2026-11-02  23:58:12', circle=((500, 330), (170, 240)), arrow=((150, 560), (310, 470)), tag='BEBENO GO SCOUTING / NIGHT')


def hibagon():
    r = rng(53)
    img = vgrad((214, 222, 226), (236, 238, 236))
    img += cloud(r, 5, 9)[:, :, None]
    cv2.fillConvexPoly(img, np.array([[0, 330], [330, 150], [700, 300], [W, 210], [W, 470], [0, 470]], np.int32), bgr((170, 182, 180)), cv2.LINE_AA)
    cv2.fillConvexPoly(img, np.array([[330, H], [520, 430], [600, 430], [W, H]], np.int32), bgr((206, 204, 196)), cv2.LINE_AA)  # 步道
    img = trunks(img, r, 5, (96, 104, 96), 10, 24, 0.7, 250, 470)
    figure(img, 560, 610, 250, (40, 44, 52), lean=0.03, stride=0.14, arm=0.2, bulk=0.9, backpack=(238, 120, 40), pole=True)
    cv2.rectangle(img, (527, 420), (593, 500), bgr((230, 96, 34)), -1, cv2.LINE_AA)        # 橘色外套
    img = cv2.GaussianBlur(img, (0, 0), 5)
    img = motion(img, 41, -4)
    img = shake(img, 12, 3, 0.4)
    img = finish(img, r, sat=0.8, tint=(0.98, 1.0, 1.04), grain=8, vig=0.45)
    return annotate(img, '2026-11-15  09:15:44', circle=((560, 490), (110, 160)), arrow=((250, 250), (430, 400)))


def greyman():
    r = rng(67)
    img = vgrad((190, 193, 196), (158, 162, 166))
    img += cloud(r, 4, 16)[:, :, None]
    smudge = np.zeros((H, W), np.float32)
    cv2.ellipse(smudge, (470, 380), (70, 210), 4, 0, 360, 1.0, -1)
    smudge = cv2.GaussianBlur(smudge, (0, 0), 55)[:, :, None]
    img = img - smudge * 16
    img = cv2.GaussianBlur(img, (0, 0), 9)
    img = finish(img, r, sat=0.2, tint=(1.0, 1.0, 1.02), grain=7, vig=0.35)
    return annotate(img, '2026-11-29  15:03:19', circle=((470, 370), (130, 250)), arrow=((800, 520), (630, 440)))


SCENES = {'sasquatch': sasquatch, 'skunkape': skunkape, 'orangpendek': orangpendek,
          'mapinguari': mapinguari, 'hibagon': hibagon, 'greyman': greyman}

if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    for name in (sys.argv[1:] or SCENES):
        im = Image.fromarray(SCENES[name]()).resize((800, 600), Image.LANCZOS)
        im.save(os.path.join(OUT, name + '.jpg'), quality=74)
        print('wrote', name)
