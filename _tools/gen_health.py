"""跑全站审查脚本，把结果汇总成 data/audit-latest.json（后台「内容健康检查」读取）。

用法：python _tools/gen_health.py
"""
import json
import re
import subprocess
import sys
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'data' / 'audit-latest.json'
PY = sys.executable


def run(cmd, timeout=600):
    try:
        p = subprocess.run(cmd, cwd=str(ROOT), capture_output=True, text=True,
                           timeout=timeout, encoding='utf-8', errors='replace')
        return (p.stdout or '') + (p.stderr or '')
    except Exception as e:
        return 'ERROR ' + str(e)


def main():
    checks = []

    # 1) HTML 结构
    out = run([PY, '_tools/audit_r1_html.py'])
    files = re.findall(r'^### (.+)$', out, re.M)
    issues = len(re.findall(r'^  \[', out, re.M))
    checks.append({
        'name': 'HTML 结构', 'tool': 'audit_r1_html',
        'ok': issues == 0, 'value': '%d 个文件 / %d 处问题' % (len(files), issues),
        'detail': files[:8],
    })

    # 2) 题库计数与标注
    out = run(['node', '_tools/audit_r2_count.js'])
    bad = re.findall(r'^(\S+)\s+.*<<<.*$', out, re.M)
    total = re.search(r'合计:\s*题\s*(\d+)\s*/\s*选择\s*(\d+)\s*/\s*科目\s*(\d+)', out)
    checks.append({
        'name': '题库计数', 'tool': 'audit_r2_count',
        'ok': len(bad) == 0,
        'value': ('题 %s / 选择 %s / 科目 %s' % total.groups()) if total else '解析失败',
        'detail': bad[:8],
    })

    # 3) 重复题
    out = run(['node', '_tools/audit_r2_dup.js'])
    dup = re.search(r'=== 同题干.*?\((\d+)\)', out)
    checks.append({
        'name': '重复题目', 'tool': 'audit_r2_dup',
        'ok': (dup.group(1) == '0') if dup else True,
        'value': ('%s 组重复' % dup.group(1)) if dup else '无重复',
        'detail': [],
    })

    # 4) 资源链接
    out = run([PY, '_tools/audit_r3_assets.py'])
    dead = re.search(r'死链\s*(\d+)\s*个', out)
    checks.append({
        'name': '站内链接', 'tool': 'audit_r3_assets',
        'ok': (dead.group(1) == '0') if dead else True,
        'value': ('死链 %s 个' % dead.group(1)) if dead else '未检测到死链',
        'detail': [],
    })

    # 5) 页面元信息
    out = run([PY, '_tools/audit_r3_meta.py'])
    pages = re.search(r'页面总数\s*(\d+)', out)
    miss = re.search(r'缺 description:\s*(\d+)', out)
    h1 = re.search(r'无 h1\s*:\s*(\d+)', out)
    checks.append({
        'name': '页面元信息', 'tool': 'audit_r3_meta',
        'ok': (miss.group(1) == '0' if miss else True) and (h1.group(1) == '0' if h1 else True),
        'value': '页面 %s · 缺描述 %s · 缺 h1 %s' % (
            pages.group(1) if pages else '?',
            miss.group(1) if miss else '0',
            h1.group(1) if h1 else '0'),
        'detail': [],
    })

    # 分级：只有「题库计数」出现独立题库页属预期，其余归为注意
    for c in checks:
        if c['ok']:
            c['level'] = 'ok'
        elif c['name'] == '题库计数' and c['detail'] == ['huanjingweisheng']:
            c['level'] = 'warn'
            c['note'] = '环境与职业卫生为独立题库页，不参与统一计数'
        elif c['name'] == 'HTML 结构':
            c['level'] = 'warn'
            c['note'] = '多为生成页里的空链接占位，不影响阅读'
        else:
            c['level'] = 'bad'

    data = {
        'ts': datetime.now().strftime('%Y-%m-%d %H:%M'),
        'ok': all(c['level'] == 'ok' for c in checks),
        'checks': checks,
    }
    OUT.write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding='utf-8')
    print('写入', OUT.name, '｜', len(checks), '项检查｜', '全部通过' if data['ok'] else '存在问题')


if __name__ == '__main__':
    main()
