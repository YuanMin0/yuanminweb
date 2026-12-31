/* 生成 version.json：桌面版增量更新清单（路径 → 大小 + SHA1）
   用法：node _tools/gen_version.js [版本号]
   收录范围：站点实际对外提供的静态资源；排除 _bak/_tools/.git/files 之外的非站点文件。
*/
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

/* 先重建知识点检索索引：必须在下面计算文件 SHA1 之前执行 */
try {
  require('child_process').execSync('node "' + path.join(__dirname, 'gen_ksearch.js') + '"', { stdio: 'inherit' });
} catch (e) {
  console.log('!! 检索索引重建失败：' + e.message);
}

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'version.json');
const VER = process.argv[2] || '1.4.4';

const ROOT_FILES = ['404.html', 'about.html', 'ai.html', 'bank.html', 'download.html', 'index.html',
  'knowledge.html', 'login.html', 'materials.html', 'offline.html', 'quiz.html', 'subject.html',
  'subjects.html', 'wrongbook.html', 'drill.html', 'huanjingweisheng.html', 'huanjingweisheng-quiz.html',
  'laoweisheng.html', 'mind.html', 'guide.html', 'start.html', 'search.html', 'privacy.html', 'favorites.html', 'contact.html', 'manifest.webmanifest', 'robots.txt', 'sw.js',
  /* 39 个「考前大题速背」页 */
  'bigdata-dati.html', 'cardiology-dati.html', 'dermatology-dati.html', 'diagnostics-dati.html', 'digestive-dati.html',
  'endocrinology-dati.html', 'ent-dati.html', 'ertong-dati.html', 'ethics-dati.html', 'fenzi-dati.html',
  'hangwei-dati.html', 'hangxin-dati.html', 'health-stats-dati.html', 'hematology-dati.html', 'infectious-dati.html',
  'internal-nursing-dati.html', 'jishengchong-dati.html', 'laoweisheng-dati.html', 'linxin-dati.html', 'mianyi-dati.html',
  'neurology-dati.html', 'ophthalmology-dati.html', 'organ3-dati.html', 'pathology-dati.html', 'pathophys-dati.html',
  'pediatrics-dati.html', 'pharmacology-dati.html', 'respiratory-dati.html', 'shenghua-dati.html', 'shenjie-dati.html',
  'shensheng-dati.html', 'shizhen-dati.html', 'statistics-dati.html', 'surgery-dati.html', 'surgery-nursing-dati.html',
  'weishengwu-dati.html', 'wenxian-dati.html', 'xssx-dati.html', 'yichuan-dati.html'];
const DIRS = ['css', 'js', 'data', 'doc', 'reader', 'mn', 'icons', 'img', 'files', 'exam5', 'vendor'];
const EXT = /\.(html|css|js|json|webmanifest|png|jpg|jpeg|webp|svg|ico|woff2?|txt|pdf)$/i;
const SKIP_FILE = /(^|\/)(_tmp_|audit_|probe)/;

function walk(dir, out) {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) walk(p, out);
    else {
      const rel = path.relative(ROOT, p).replace(/\\/g, '/');
      if (EXT.test(rel) && !SKIP_FILE.test(rel)) out.push(rel);
    }
  }
}

const files = [];
ROOT_FILES.forEach(f => { if (fs.existsSync(path.join(ROOT, f))) files.push(f); });
DIRS.forEach(d => { if (fs.existsSync(path.join(ROOT, d))) walk(path.join(ROOT, d), files); });

const map = {};
let bytes = 0;
files.sort().forEach(rel => {
  const buf = fs.readFileSync(path.join(ROOT, rel));
  map[rel] = { size: buf.length, sha1: crypto.createHash('sha1').update(buf).digest('hex') };
  bytes += buf.length;
});

const now = new Date();
const pad = n => (n < 10 ? '0' : '') + n;
const tz = -now.getTimezoneOffset() / 60;
const build = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate()) + 'T' +
  pad(now.getHours()) + ':' + pad(now.getMinutes()) + ':00' + (tz >= 0 ? '+' : '-') + pad(Math.abs(tz)) + '00';

const json = { v: VER, build, count: files.length, bytes, files: map };
fs.writeFileSync(OUT, JSON.stringify(json), 'utf8');
console.log('写入 version.json：' + files.length + ' 个文件，' + (bytes / 1048576).toFixed(2) + ' MB，版本 ' + VER);
