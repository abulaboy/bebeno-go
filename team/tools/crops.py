#!/usr/bin/env python3
"""商品部與吉祥物用圖：從已經定稿的圖裁出來（不另外生圖）。

用法：python3 team/tools/crops.py
輸出：team/img/shop/*.jpg（720x720）、team/img/ladu/*.jpg（360 寬）

之後有正式的商品照，直接用同樣檔名蓋掉 team/img/shop/ 裡的圖就好。
"""
import os

from PIL import Image, ImageFilter

ROOT = os.path.join(os.path.dirname(__file__), '..', '..')
SHOP = os.path.join(ROOT, 'team', 'img', 'shop')
LADU = os.path.join(ROOT, 'team', 'img', 'ladu')


def src(p):
    return Image.open(os.path.join(ROOT, p)).convert('RGB')


def save(im, box, path, size, q=82):
    c = im.crop(box)
    w = size
    h = round(size * c.height / c.width)
    c = c.resize((w, h), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=1.4, percent=60, threshold=2))
    c.save(path, quality=q)
    print('wrote', os.path.relpath(path, ROOT), c.size)


if __name__ == '__main__':
    os.makedirs(SHOP, exist_ok=True)
    os.makedirs(LADU, exist_ok=True)
    jersey = src('works/brand/jersey.jpg')          # 1600x900，左主場右客場
    migo = src('team/img/team-migo.jpg')
    cave = src('team/img/news/migo-cave.jpg')
    ladu = src('works/brand/ladu-hologram.jpg')     # 1600x1200，4x3 表情表

    save(jersey, (270, 18, 770, 518), os.path.join(SHOP, 'jersey-home.jpg'), 720)
    save(jersey, (830, 18, 1330, 518), os.path.join(SHOP, 'jersey-away.jpg'), 720)
    save(jersey, (305, 462, 735, 892), os.path.join(SHOP, 'shorts-home.jpg'), 720)
    save(jersey, (865, 462, 1295, 892), os.path.join(SHOP, 'shorts-away.jpg'), 720)
    save(migo, (600, 60, 1000, 460), os.path.join(SHOP, 'jersey-migo.jpg'), 720)
    save(cave, (330, 330, 690, 690), os.path.join(SHOP, 'migo-ball.jpg'), 720)
    save(ladu, (70, 165, 790, 835), os.path.join(SHOP, 'ladu-stickers.jpg'), 720)

    faces = {'moved': (455, 850, 785, 1125), 'shock': (1190, 170, 1520, 445), 'smug': (455, 170, 785, 445),
             'eyeroll': (85, 510, 415, 785), 'wink': (455, 510, 785, 785), 'cool': (85, 170, 415, 445)}
    for name, box in faces.items():
        save(ladu, box, os.path.join(LADU, name + '.jpg'), 360, 84)
