"""按资料库索引（data/materials.js）批量下载全部资料。

用法：
  python _tools/download_materials.py [目标目录]
默认保存到 D:\\MediLearn-资料，按「科目/文件名」组织。
已存在且大小一致的文件会跳过，可反复运行续传。
"""
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = 'https://pdf.yuanminstudy.uk/'
DEST = sys.argv[1] if len(sys.argv) > 1 else r'D:\MediLearn-资料'
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) MediLearn/1.0'

BAD = re.compile(r'[\\/:*?"<>|]')


def safe(name: str) -> str:
    return BAD.sub('_', name).strip().rstrip('.')


def load_index():
    src = open(os.path.join(ROOT, 'data', 'materials.js'), encoding='utf-8').read()
    data = json.loads(src[src.find('['):src.rfind(']') + 1])
    out = []
    for sub in data:
        for f in sub.get('files', []):
            rel = f.get('rel') or ('materials/' + f.get('key', ''))
            out.append((sub.get('name', '未分类'), f.get('n', os.path.basename(rel)), rel, int(f.get('s') or 0)))
    return out


def download(url, path, expect, tries=3):
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': UA})
            with urllib.request.urlopen(req, timeout=90) as r, open(path + '.part', 'wb') as fh:
                while True:
                    chunk = r.read(262144)
                    if not chunk:
                        break
                    fh.write(chunk)
            size = os.path.getsize(path + '.part')
            if expect and abs(size - expect) > 1024:
                raise IOError('大小不符 %d != %d' % (size, expect))
            os.replace(path + '.part', path)
            return True, size
        except Exception as e:
            if i == tries - 1:
                return False, str(e)
            time.sleep(2 + i * 3)


def main():
    files = load_index()
    total = sum(f[3] for f in files)
    print('待下载 %d 个文件，共 %.0f MB → %s' % (len(files), total / 1048576, DEST), flush=True)

    ok = skip = fail = 0
    got = 0
    started = time.time()
    fails = []

    for i, (sub, name, rel, size) in enumerate(files, 1):
        path = os.path.join(DEST, safe(sub), safe(name))
        os.makedirs(os.path.dirname(path), exist_ok=True)
        if os.path.exists(path) and (not size or abs(os.path.getsize(path) - size) <= 1024):
            skip += 1
            got += size
            continue
        url = BASE + urllib.parse.quote(rel)
        good, info = download(url, path, size)
        if good:
            ok += 1
            got += info
        else:
            fail += 1
            fails.append('%s | %s | %s' % (sub, name, info))
        if i % 10 == 0 or i == len(files):
            pct = got / total * 100 if total else 0
            print('[%d/%d] %.0f%%  %.0f/%.0f MB  用时 %.0fs' % (
                i, len(files), pct, got / 1048576, total / 1048576, time.time() - started), flush=True)

    print('\n完成：新下载 %d，跳过 %d，失败 %d，用时 %.0f 秒' % (ok, skip, fail, time.time() - started))
    if fails:
        print('失败清单：')
        for f in fails[:30]:
            print('  ' + f)
        with open(os.path.join(DEST, '_失败清单.txt'), 'w', encoding='utf-8') as fh:
            fh.write('\n'.join(fails))


if __name__ == '__main__':
    main()
