"""遍历 R2 镜像（fmmu.granulm.com）的全部目录，生成文件清单。

用法：
  python _tools/r2_inventory.py            # 只盘点，不下载
输出：_tools/r2_inventory.json + 控制台汇总
"""
import json
import os
import sys
import time
import urllib.parse
import urllib.request

API = 'https://fmmu.granulm.com'
TOKEN = ('expires=2284674547'
         '&nonce=72bdb159-9dfe-454e-9426-5dcdb538d2ef'
         '&sig=e30cb50dcddffcf07da32bce9e14357d5ace0d6303d8fda83cc262d20602a756')
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'r2_inventory.json')
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'


def list_dir(prefix, tries=3):
    url = API + '/api/list?' + TOKEN + '&prefix=' + urllib.parse.quote(prefix, safe='/')
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': UA})
            with urllib.request.urlopen(req, timeout=30) as r:
                return json.loads(r.read().decode('utf-8'))
        except Exception:
            if i == tries - 1:
                return {'directories': [], 'files': [], 'error': True}
            time.sleep(1 + i)


def walk(prefix, files, dirs, depth=0):
    data = list_dir(prefix)
    if data.get('error'):
        print('  !! 列目录失败:', prefix, flush=True)
    for f in data.get('files', []):
        files.append(f)
    for d in data.get('directories', []):
        dirs.append(d['path'])
        walk(d['path'], files, dirs, depth + 1)


def main():
    files, dirs = [], []
    print('开始遍历…', flush=True)
    walk('', files, dirs)
    total = sum(f.get('size') or 0 for f in files)
    print('目录 %d 个，文件 %d 个，合计 %.2f GB' % (len(dirs), len(files), total / 1073741824))

    # 按顶层目录汇总
    agg = {}
    for f in files:
        top = f['path'].split('/')[0] if '/' in f['path'] else '(根目录)'
        a = agg.setdefault(top, [0, 0])
        a[0] += 1
        a[1] += f.get('size') or 0
    print('\n%-24s %8s %12s' % ('顶层目录', '文件数', '大小'))
    for k in sorted(agg, key=lambda x: -agg[x][1]):
        n, s = agg[k]
        print('%-24s %8d %9.2f GB' % (k, n, s / 1073741824))

    with open(OUT, 'w', encoding='utf-8') as fh:
        json.dump({'files': files, 'dirs': dirs}, fh, ensure_ascii=False)
    print('\n清单已写入', OUT)


if __name__ == '__main__':
    main()
