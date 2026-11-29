"""按 R2 清单下载指定前缀到本地，保持原有目录结构。

用法：
  python _tools/r2_download.py "大三下唐都/" "大四上西京/" [目标根目录]
默认目标：G:\\学习资料
"""
import json
import os
import sys
import time
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed

API = 'https://fmmu.granulm.com'
TOKEN = ('expires=2284674547'
         '&nonce=72bdb159-9dfe-454e-9426-5dcdb538d2ef'
         '&sig=e30cb50dcddffcf07da32bce9e14357d5ace0d6303d8fda83cc262d20602a756')
HERE = os.path.dirname(os.path.abspath(__file__))
INV = os.path.join(HERE, 'r2_inventory.json')
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
WORKERS = int(os.environ.get('R2_WORKERS', '3'))
TIMEOUT = int(os.environ.get('R2_TIMEOUT', '45'))
TRIES = int(os.environ.get('R2_TRIES', '5'))
SKIP_EXT = ('.lnk',)
# 本地目录与 R2 不一致的映射（R2 多一层「笔记」）
PATH_MAP = [('大三下西京/笔记/笔记/', '大三下西京/笔记/')]


def map_key(key):
    for a, b in PATH_MAP:
        if key.startswith(a):
            return b + key[len(a):]
    return key


def dest_path(root, key):
    parts = [p for p in map_key(key).split('/') if p]
    return os.path.join(root, *parts)


def fetch(key, size, dest, log):
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    if os.path.exists(dest) and size and abs(os.path.getsize(dest) - size) <= 1024:
        return 'skip', 0
    url = API + '/download/' + urllib.parse.quote(key, safe='/') + '?' + TOKEN
    tmp = dest + '.part'
    for attempt in range(TRIES):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': UA})
            got = 0
            with urllib.request.urlopen(req, timeout=TIMEOUT) as r, open(tmp, 'wb') as fh:
                while True:
                    chunk = r.read(262144)
                    if not chunk:
                        break
                    fh.write(chunk)
                    got += len(chunk)
            if size and abs(got - size) > 4096:
                raise IOError('大小不符 %d/%d' % (got, size))
            os.replace(tmp, dest)
            return 'ok', got
        except Exception as e:
            if attempt == TRIES - 1:
                log.append('%s\t%s' % (key, e))
                try:
                    os.remove(tmp)
                except OSError:
                    pass
                return 'fail', 0
            time.sleep(2)


def main():
    prefixes = [a for a in sys.argv[1:] if a.endswith('/')]
    root = next((a for a in sys.argv[1:] if not a.endswith('/')), r'G:\学习资料')
    if not prefixes:
        prefixes = ['大三下唐都/', '大四上西京/']

    inv = json.load(open(INV, encoding='utf-8'))
    files = [f for f in inv['files'] if any(f['path'].startswith(p) for p in prefixes)]
    files = [f for f in files if not f['name'].lower().endswith(SKIP_EXT)]
    total = sum(f['size'] or 0 for f in files)
    print('目标：%s' % root)
    print('前缀：%s' % ', '.join(prefixes))
    print('文件 %d 个，合计 %.2f GB，并发 %d' % (len(files), total / 1073741824, WORKERS), flush=True)

    done = 0
    got = 0
    fails = []
    started = time.time()
    with ThreadPoolExecutor(max_workers=WORKERS) as pool:
        futs = {}
        for f in files:
            d = dest_path(root, f['path'])
            futs[pool.submit(fetch, f['path'], f['size'], d, fails)] = f
        for fut in as_completed(futs):
            f = futs[fut]
            state, n = fut.result()
            done += 1
            got += n
            if state == 'ok':
                print('[%d/%d] %s (%.1f MB)' % (done, len(files), f['path'], n / 1048576), flush=True)
            elif state == 'fail':
                print('[%d/%d] 失败 %s' % (done, len(files), f['path']), flush=True)

    dur = time.time() - started
    print('\n完成：%d 个，成功下载 %.2f GB，用时 %.0f 分钟，失败 %d' % (
        len(files), got / 1073741824, dur / 60, len(fails)), flush=True)
    if fails:
        log = os.path.join(root, '_下载失败.txt')
        with open(log, 'w', encoding='utf-8') as fh:
            fh.write('\n'.join(fails))
        print('失败清单：', log)


if __name__ == '__main__':
    main()
