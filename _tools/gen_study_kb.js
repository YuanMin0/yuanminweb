/* 生成学习站 AI 知识库：api/kb_study.js
   来源：data/<科目>.js 的 484 个知识点（标题/摘要/正文）+ 3561 道题的解析与答案要点
   用法（在 medilearn/ 目录下）：node _tools/gen_study_kb.js
   说明：之前蒸馏的健身原理（api/kb.js，157 条）不重复写入，Worker 检索时会一并合并。 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DIR = path.join(ROOT, 'data');
const OUT = path.join(ROOT, 'api', 'kb_study.js');

const SKIP = /^(ksearch|changelog|cdn-config|i18n|materials|docs|readers|quiz-meta|extra-subjects|audit|desktop|lectures|_meta|fitness|exam-)/;

const subs = [];
global.window = {};
global.WB = { register: (s) => subs.push(s), registerExam: () => {} };
for (const f of fs.readdirSync(DIR)) {
  if (!f.endsWith('.js') || SKIP.test(f)) continue;
  try { eval(fs.readFileSync(path.join(DIR, f), 'utf8')); } catch (e) { console.log('skip', f, e.message); }
}

function plain(s) {
  return String(s == null ? '' : s)
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\*\*|__|`/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
function cut(s, n) {
  s = plain(s);
  return s.length > n ? s.slice(0, n - 1) + '…' : s;
}
function blockText(b) {
  if (!b || typeof b !== 'object') return '';
  const t = b.type;
  if (t === 'h') return plain(b.text || '') + '。';
  if (t === 'p' || t === 'note' || t === 'tip' || t === 'quote' || t === 'code') {
    const title = b.title ? plain(b.title) + '：' : '';
    return title + plain(b.text || '');
  }
  if (t === 'list' || t === 'ul') return (b.items || []).map((x) => plain(x)).filter(Boolean).join('；');
  if (t === 'img' || t === 'figure') return b.caption ? '【配图】' + plain(b.caption) : '';
  if (t === 'kv') return (b.items || []).map((x) => plain(x.k) + '：' + plain(x.v)).filter(Boolean).join('；');
  if (t === 'terms') return (b.items || []).map((x) => plain(x.cn || x.en) + '：' + plain(x.note || '')).filter(Boolean).join('；');
  if (t === 'table') {
    const head = (b.head || []).map((x) => plain(x));
    const rows = (b.rows || []).map((r) => (r || []).map((c) => plain(c)).join('｜'));
    return (head.length ? head.join('｜') + '：' : '') + rows.join('；');
  }
  return '';
}

const rows = [];
const subjSeen = new Map();
let kCount = 0, qCount = 0;

for (const s of subs) {
  if (!s || !s.id || !Array.isArray(s.chapters)) continue;
  if (!subjSeen.has(s.id)) subjSeen.set(s.id, s.name || s.id);
  const sn = s.name || s.id;
  for (const ch of s.chapters) {
    for (const k of (ch.knowledge || [])) {
      const kt = plain(k.title || '');
      if (!kt) continue;
      const summary = plain(k.summary || '');
      let body = (k.content || []).map(blockText).filter(Boolean).join(' ');
      /* 正文太长时截断；摘要与正文去重拼接 */
      body = cut(body, 480);
      const p = body && body !== summary ? body : '';
      rows.push({
        id: 'k:' + s.id + ':' + (k.id || kt),
        sub: s.id, sn, t: cut(kt, 48), s: cut(summary, 150), p,
        tg: (k.tags || []).map((x) => plain(x)).join(' ').slice(0, 30),
        src: (sn + ' · ' + plain(ch.title || '') + ' · ' + kt).slice(0, 80),
        k: 1
      });
      kCount++;
      for (const q of (k.quiz || [])) {
        const stem = plain(q.stem || '');
        if (!stem) continue;
        let ans = '', exp = plain(q.explain || '');
        if (q.type === 'term') {
          ans = plain(q.explainBrief || q.explain || '');
          exp = '';
        } else if (Array.isArray(q.answerPoints) && q.answerPoints.length) {
          ans = (q.answerPoints || []).map((x) => plain(x)).join('；');
        } else if (q.type === 'single' && typeof q.answer === 'number') {
          ans = 'ABCDEFGH'[q.answer] + '. ' + plain((q.options || [])[q.answer] || '');
        } else if (q.type === 'multiple' && Array.isArray(q.answer)) {
          ans = q.answer.map((i) => 'ABCDEFGH'[i] + '. ' + plain((q.options || [])[i] || '')).join('；');
        } else if (q.type === 'judge') {
          ans = q.answer ? '正确' : '错误';
        } else if (q.type === 'fill') {
          ans = (q.answer || []).map((x) => plain(x)).join(' / ');
        }
        if (!ans && exp) { ans = exp; exp = ''; }
        if (!ans && !exp) continue;
        if (ans && exp && ans === exp) exp = '';
        const t = cut(stem, 72);
        rows.push({
          id: 'q:' + s.id + ':' + rows.length,
          sub: s.id, sn, t,
          s: cut(ans, 150), p: cut(exp, 180),
          tg: ({ single: '单选', multiple: '多选', judge: '判断', fill: '填空', term: '名词解释', short: '简答', essay: '论述' }[q.type] || q.type),
          src: cut((q.source || (sn + ' · ' + plain(ch.title || ''))), 70),
          q: 1
        });
        qCount++;
      }
    }
  }
}

const subjects = [...subjSeen.entries()].map(([id, name]) => ({ id, name }));

const body = rows.map((r) => JSON.stringify(r)).join(',\n');
const out =
  '/* 自动生成：由 _tools/gen_study_kb.js 从 data/*.js 的知识点与题库解析生成，请勿手改。\n' +
  '   字段：id 标识 / sub 科目id / sn 科目名 / t 标题(题干) / s 摘要(答案) / p 正文(解析) / tg 标签·题型 / src 出处 / k 知识点 / q 题目\n' +
  '   共 ' + rows.length + ' 条（知识点 ' + kCount + ' + 题目 ' + qCount + '）；健身原理 157 条在 api/kb.js，由 Worker 合并检索。 */\n' +
  'export const STUDY_KB = [\n' + body + '\n];\n\n' +
  'export const STUDY_KB_SUBJECTS = ' + JSON.stringify(subjects) + ';\n';

fs.writeFileSync(OUT, out, 'utf8');
console.log('kb_study.js written:', (out.length / 1024).toFixed(1) + ' KB,', rows.length, 'items (knowledge', kCount + ', quiz', qCount + '),', subjects.length, 'subjects');
