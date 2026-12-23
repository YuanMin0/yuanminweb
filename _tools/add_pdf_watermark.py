"""给 pdf/ 下的导出文件加水印与来源页脚（PyMuPDF 后处理，速度远快于浏览器打印）。

用法：python _tools/add_pdf_watermark.py [--only=organ3,pathology] [--dry]
"""
import json
import os
import sys
import re

import fitz
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PDF = os.path.join(ROOT, 'pdf')
WM = 'MediLearn · yuanminstudy'
DATE = '2026-11-29'


ALIAS = {'organ3-dati': '器官系统基础IV'}


def subject_names():
    src = open(os.path.join(ROOT, 'data', '_meta.js'), encoding='utf-8').read()
    data = json.loads(src[src.index('['):src.rindex(']') + 1])
    return {m['id']: m['name'] for m in data}


def watermark(page, text):
    r = page.rect
    # 2 列 × 3 行，字号放大，倾斜 28°
    for row in range(3):
        for col in range(2):
            x = r.width * (0.26 + col * 0.46) + (row % 2) * r.width * 0.16
            y = r.height * (0.20 + row * 0.30)
            morph = (fitz.Point(x, y), fitz.Matrix(1, 1).prerotate(28))
            page.insert_text((x, y), text, fontsize=17, fontname='helv',
                             color=(0.15, 0.15, 0.15), fill_opacity=0.055, morph=morph)


def footer(page, line1, line2):
    r = page.rect
    y = r.height - 26
    page.insert_textbox(fitz.Rect(40, y, r.width - 40, y + 13), line1,
                        fontsize=7.6, fontname='china-s', color=(0.55, 0.53, 0.48),
                        align=fitz.TEXT_ALIGN_CENTER)
    page.insert_textbox(fitz.Rect(40, y + 11, r.width - 40, y + 24), line2,
                        fontsize=7.6, fontname='china-s', color=(0.55, 0.53, 0.48),
                        align=fitz.TEXT_ALIGN_CENTER)


def cover_page(doc, sub, kind='考前速记'):
    """在文件最前面插入一页封面：Logo + 来源说明，避免与正文抢位置。"""
    src = doc[0]
    w, h = src.rect.width, src.rect.height
    page = doc.new_page(pno=0, width=w, height=h)

    # 底色
    page.draw_rect(fitz.Rect(0, 0, w, h), color=None, fill=(1, 0.995, 0.98))

    # Logo（居中偏上）
    icon = os.path.join(ROOT, 'icons', 'icon-512.png')
    if os.path.exists(icon):
        size = min(w, h) * 0.26
        x0 = (w - size) / 2
        y0 = h * 0.30
        page.insert_image(fitz.Rect(x0, y0, x0 + size, y0 + size), filename=icon)

    # 标题
    page.insert_textbox(fitz.Rect(60, h * 0.58, w - 60, h * 0.58 + 40),
                        sub, fontsize=22, fontname='china-s', color=(0.18, 0.17, 0.14),
                        align=fitz.TEXT_ALIGN_CENTER)
    page.insert_textbox(fitz.Rect(60, h * 0.58 + 42, w - 60, h * 0.58 + 66),
                        kind + ' · 2026 秋', fontsize=11, fontname='china-s',
                        color=(0.45, 0.42, 0.36), align=fitz.TEXT_ALIGN_CENTER)

    # 分隔线
    page.draw_line(fitz.Point(w * 0.3, h * 0.70), fitz.Point(w * 0.7, h * 0.70),
                   color=(0.80, 0.74, 0.60), width=0.8)

    # 来源说明
    text = ('来源：MediLearn 医学学习站 · %s · 2026 秋课件\n'
            '整理：MediLearn　导出日期：%s\n'
            '本资料由 MediLearn 整理 · 仅供个人学习' % (sub, DATE))
    page.insert_textbox(fitz.Rect(60, h * 0.72, w - 60, h * 0.82), text,
                        fontsize=9, fontname='china-s', color=(0.42, 0.40, 0.36),
                        align=fitz.TEXT_ALIGN_CENTER, lineheight=1.7)


def main():
    only = None
    force = '--force' in sys.argv
    for a in sys.argv[1:]:
        if a.startswith('--only='):
            only = set(a[7:].split(','))
    names = subject_names()
    files = sorted(f for f in os.listdir(PDF) if f.endswith('.pdf') and not f.startswith('_'))
    done = 0
    for f in files:
        sid = f[:-4]
        if only and sid not in only:
            continue
        path = os.path.join(PDF, f)
        doc = fitz.open(path)
        if not force and doc.page_count and '本资料由 MediLearn 整理' in doc[0].get_text():
            print('  跳过（已处理）', f)
            continue
        sub = ALIAS.get(sid) or names.get(sid, sid)
        l1 = '来源：MediLearn 医学学习站 · %s · 2026 秋课件' % sub
        l2 = '整理：MediLearn　导出日期：%s' % DATE
        has_wm = doc.page_count and 'yuanminstudy' in doc[0].get_text()
        for page in doc:
            if not has_wm:
                watermark(page, WM)
                footer(page, l1, l2)
        kind = '考前大题速背' if sid == 'organ3-dati' else '考前速记'
        cover_page(doc, sub, kind)
        tmp = path + '.tmp'
        doc.save(tmp, garbage=4, deflate=True)
        doc.close()
        os.replace(tmp, path)
        done += 1
        print('  %-24s %d 页' % (f, fitz.open(path).page_count))
    print('完成', done, '个文件')


if __name__ == '__main__':
    main()
