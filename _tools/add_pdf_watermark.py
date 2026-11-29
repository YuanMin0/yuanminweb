"""给 pdf/ 下的导出文件加水印与来源页脚（PyMuPDF 后处理，速度远快于浏览器打印）。

用法：python _tools/add_pdf_watermark.py [--only=organ3,pathology] [--dry]
"""
import json
import os
import sys
import re

import fitz

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PDF = os.path.join(ROOT, 'pdf')
WM = 'MediLearn · yuanminstudy'
DATE = '2026-11-29'


def subject_names():
    src = open(os.path.join(ROOT, 'data', '_meta.js'), encoding='utf-8').read()
    data = json.loads(src[src.index('['):src.rindex(']') + 1])
    return {m['id']: m['name'] for m in data}


def watermark(page, text):
    r = page.rect
    # 3 列 × 4 行，错位铺满，倾斜 28°
    for row in range(4):
        for col in range(3):
            x = r.width * (0.18 + col * 0.32) + (row % 2) * r.width * 0.12
            y = r.height * (0.16 + row * 0.24)
            morph = (fitz.Point(x, y), fitz.Matrix(1, 1).prerotate(28))
            page.insert_text((x, y), text, fontsize=11, fontname='helv',
                             color=(0.15, 0.15, 0.15), fill_opacity=0.07, morph=morph)


def footer(page, line1, line2):
    r = page.rect
    y = r.height - 26
    page.insert_textbox(fitz.Rect(40, y, r.width - 40, y + 13), line1,
                        fontsize=7.6, fontname='china-s', color=(0.55, 0.53, 0.48),
                        align=fitz.TEXT_ALIGN_CENTER)
    page.insert_textbox(fitz.Rect(40, y + 11, r.width - 40, y + 24), line2,
                        fontsize=7.6, fontname='china-s', color=(0.55, 0.53, 0.48),
                        align=fitz.TEXT_ALIGN_CENTER)


def main():
    only = None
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
        if doc.page_count and 'yuanminstudy' in doc[0].get_text():
            print('  跳过（已有水印）', f)
            continue
        sub = names.get(sid, sid)
        l1 = '来源：MediLearn 医学学习站 · %s · 2026 秋课件' % sub
        l2 = '整理：元泯　导出日期：%s' % DATE
        for page in doc:
            watermark(page, WM)
            footer(page, l1, l2)
        tmp = path + '.tmp'
        doc.save(tmp, garbage=4, deflate=True)
        doc.close()
        os.replace(tmp, path)
        done += 1
        print('  %-24s %d 页' % (f, fitz.open(path).page_count))
    print('完成', done, '个文件')


if __name__ == '__main__':
    main()
