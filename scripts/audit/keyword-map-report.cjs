// Builds docs/keyword-mapping-report.html: every page, product and post with its keywords, intent, volume, KD and Golden Rule checks.
// Volume/KD/intent come ONLY from the Semrush CSV bank (fullbank.cjs). Anything not in the bank is shown as "not in bank".
const fs = require('fs');
const path = require('path');
const ts = require('typescript');
const R = path.resolve(__dirname, '../../');
const bankDir = path.resolve(R, '../new keywords e bikes');
const cwd = process.cwd();
process.chdir(bankDir);
const { bank } = require(path.join(bankDir, 'fullbank.cjs'));
process.chdir(cwd);

function loadTs(file) {
  const src = fs.readFileSync(file, 'utf8');
  const out = ts.transpileModule(src, { compilerOptions: { module: 'commonjs', target: 'es2020' } }).outputText;
  const m = { exports: {} };
  new Function('module', 'exports', 'require', out)(m, m.exports, require);
  return m.exports;
}
const { PAGE_SEO } = loadTs(path.join(R, 'src/config/seo.ts'));
const prod = JSON.parse(fs.readFileSync(path.join(R, 'src/config/product-keywords.json'), 'utf8'));
const posts = JSON.parse(fs.readFileSync(path.join(R, 'src/config/post-keywords.json'), 'utf8'));
const prodCsv = fs.readFileSync(path.join(R, 'docs/product-keyword-map-2026-11-07.csv'), 'utf8').split('\n').slice(1).filter(Boolean).map(l => l.match(/"([^"]*)"/g).map(s => s.slice(1, -1)));
const prodName = {}; prodCsv.forEach(r => (prodName[r[0]] = r[2]));

const norm = (k) => String(k || '').toLowerCase().replace(/\s+/g, ' ').trim();
const intentOf = (raw) => { const r = (raw || '').toLowerCase(); if (r.includes('transact')) return 'T'; if (r.includes('commerc')) return 'C'; if (r.includes('navig')) return 'N'; if (r.includes('inform')) return 'I'; return ''; };
function info(k) {
  const e = bank.get(norm(k));
  if (!e) return { kw: k, inBank: false };
  return { kw: k, inBank: true, vol: e.vol, kd: e.kd, intent: intentOf(e.raw) };
}

// ownership (one keyword = one URL)
const owners = new Map();
function own(k, url) { const n = norm(k).replace(/-/g, ' '); if (!owners.has(n)) owners.set(n, new Set()); owners.get(n).add(url); }
const rows = []; // {type,url,role,kw}
for (const [p, s] of Object.entries(PAGE_SEO)) {
  rows.push({ type: 'Page', url: p, role: 'Primary', kw: s.main });
  (s.primary || []).forEach(k => rows.push({ type: 'Page', url: p, role: 'Secondary', kw: k }));
}
for (const [slug, v] of Object.entries(prod)) {
  const u = '/shop/' + slug + '/';
  rows.push({ type: 'Product', url: u, role: 'Primary', kw: v.primary.keyword, src: v.primary.source });
  v.secondary.forEach(k => rows.push({ type: 'Product', url: u, role: 'Secondary', kw: k.keyword, src: k.source }));
  v.faq.forEach(k => rows.push({ type: 'Product', url: u, role: 'FAQ', kw: k.keyword, src: k.source }));
}
for (const [slug, v] of Object.entries(posts)) {
  const u = '/blog/' + slug + '/';
  rows.push({ type: 'Post', url: u, role: 'Primary', kw: v.primary || '(none assigned)', status: v.status });
  v.secondary.forEach(k => rows.push({ type: 'Post', url: u, role: 'Secondary', kw: k, status: v.status }));
}
rows.forEach(r => { if (r.kw !== '(none assigned)') own(r.kw, r.url); });
rows.forEach(r => {
  const i = info(r.kw); Object.assign(r, i);
  r.dup = r.kw !== '(none assigned)' && owners.get(norm(r.kw).replace(/-/g, ' ')).size > 1;
  // Tier A: T/C, volume >= floor, KD <= 28. Tier B (products only): T/C with a Semrush row but volume under the floor. Else C (fail).
  const floor = r.type === 'Product' ? 10 : 50;
  if (r.type === 'Product') {
    // Owner rule 2026-12-02: a product needs a truthful primary keyword with Semrush data. T/C first (A, or B below 10 searches);
    // otherwise a focus keyword (navigational, informational or volume-only, F). Secondaries are a plus; name phrases are tags, not mapping.
    r.tag = r.role !== 'Primary' && r.src === 'name';
    const tc_ = r.intent === 'T' || r.intent === 'C';
    if (r.tag) r.tier = 'tag';
    else if (!r.inBank || r.dup || r.kd > 28 || (!tc_ && r.vol < 10)) r.tier = 'C';
    else r.tier = tc_ ? (r.vol >= 10 ? 'A' : 'B') : 'F';
    return;
  }
  const tc = r.intent === 'T' || r.intent === 'C';
  if (!r.inBank || r.dup) r.tier = 'C';
  else if (r.kd > 28 || !tc) r.tier = r.role === 'Primary' || r.type !== 'Product' || r.kd > 28 ? 'C' : (tc ? 'B' : 'C');
  else if (r.vol >= floor) r.tier = 'A';
  else r.tier = r.type === 'Product' ? 'B' : 'C';
});
// A Tier B pick fails when an unused Tier A bank keyword fits the same product words.
const stop = new Set(['for','sale','price','buy','the','and','electric','bike','bikes','e']);
rows.filter(r => r.type === 'Product' && r.tier === 'B').forEach(r => {
  const toks = norm(r.kw).split(' ').filter(w => w.length > 2 && !stop.has(w));
  if (!toks.length) return;
  for (const [k, e] of bank) { if (e.vol >= 10 && e.kd <= 28 && ['T','C'].includes(intentOf(e.raw)) && !owners.has(k) && toks.every(w => k.includes(w))) { r.better = k; break; } }
});

let FAILS = 0;
const FAILKEYS = [];
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const group = {};
rows.forEach(r => { (group[r.type] ||= {}); (group[r.type][r.url] ||= []).push(r); });

// Golden Rule checks
const P = rows.filter((r) => r.type === 'Product' && r.role === 'Primary');
const count = (t) => P.filter((r) => r.tier === t).length;
const PS = { total: P.length, tc: count('A') + count('B'), focus: count('F'), none: count('C') };
PS.withSec = P.filter((p) => rows.some((r) => r.url === p.url && r.role === 'Secondary' && r.inBank && !r.tag)).length;
const stats = {};
for (const type of ['Page', 'Product', 'Post']) {
  const urls = Object.keys(group[type] || {});
  const st = { urls: urls.length, primaryTC: 0, primaryInBank: 0, primaryKD: 0, sec5: 0, dup: 0, secTC: 0, secTotal: 0, secInBank: 0 };
  for (const u of urls) {
    const rs = group[type][u]; const p = rs.find(r => r.role === 'Primary');
    const sec = rs.filter(r => r.role === 'Secondary');
    if (p.inBank) { st.primaryInBank++; if (p.intent === 'T' || p.intent === 'C') st.primaryTC++; if (p.kd <= 28) st.primaryKD++; }
    if (sec.length >= 5) st.sec5++;
    sec.forEach(s => { st.secTotal++; if (s.inBank) { st.secInBank++; if (s.intent === 'T' || s.intent === 'C') st.secTC++; } });
    rs.forEach(r => { if (r.dup) st.dup++; });
  }
  stats[type] = st;
}

const badge = (r) => !r.inBank ? '<span class="b nb">not in bank</span>' : `<span class="b i${r.intent || 'x'}">${r.intent || '?'}</span>`;
function table(type, title, note) {
  const urls = Object.keys(group[type] || {});
  let h = `<h2>${title}</h2><p class="note">${note}</p><table><thead><tr><th>URL</th><th>Role</th><th>Keyword</th><th>Intent</th><th>Volume</th><th>KD</th><th>Source</th><th>Tier</th><th>Golden Rule</th></tr></thead><tbody>`;
  for (const u of urls) {
    const rs = group[type][u]; const first = rs[0];
    const label = type === 'Product' ? (prodName[u.split('/')[2]] || u) : u;
    rs.forEach((r, i) => {
      const issues = [];
      if (r.dup) issues.push('keyword on >1 URL');
      if (type !== 'Product' && r.role === 'Primary' && r.inBank && r.intent !== 'T' && r.intent !== 'C') issues.push('primary not T/C');
      if (r.inBank && r.kd > 28) issues.push('KD>28');
      if (r.role !== 'FAQ' && !r.inBank && !r.tag) issues.push(r.type === 'Product' ? 'no primary keyword in Semrush' : 'no Semrush data');
      if (r.inBank && r.tier === 'C' && !issues.length) issues.push('volume below floor');
      if (r.better) issues.push('better Tier A available: ' + r.better);
      if (r.status === 'needs-semrush-keywords') issues.push('post needs keywords');
      r.issues = issues; if (issues.length && r.role !== 'FAQ') { FAILS++; FAILKEYS.push([r.type, r.url, r.role, r.kw, issues.join(';')].join('|')); }
      const ok = issues.length === 0;
      h += `<tr class="${r.role === 'Primary' ? 'pri' : ''}">${i === 0 ? `<td rowspan="${rs.length}" class="u"><b>${esc(label)}</b><br><small>${esc(u)}</small></td>` : ''}<td>${r.role}</td><td>${esc(r.kw)}</td><td>${badge(r)}</td><td>${r.inBank ? r.vol : '-'}</td><td>${r.inBank ? r.kd : '-'}</td><td>${r.src ? r.src : r.inBank ? 'bank' : '-'}</td><td>${r.tier === 'B' ? '<b style="color:#8a5a00">B exception</b>' : r.tier}</td><td class="${r.tag ? '' : ok ? 'ok' : 'bad'}">${r.tag ? 'name tag, not mapping' : ok ? (r.tier === 'F' ? 'pass (focus keyword)' : 'pass') : esc(issues.join('; '))}</td></tr>`;
    });
  }
  return h + '</tbody></table>';
}
const pct = (a, b) => (b ? Math.round((100 * a) / b) : 0) + '%';
const sRow = (n, t) => `<tr><td>${n}</td><td>${stats[t].urls}</td><td>${stats[t].primaryInBank} (${pct(stats[t].primaryInBank, stats[t].urls)})</td><td>${stats[t].primaryTC} (${pct(stats[t].primaryTC, stats[t].urls)})</td><td>${stats[t].primaryKD} (${pct(stats[t].primaryKD, stats[t].urls)})</td><td>${stats[t].sec5} (${pct(stats[t].sec5, stats[t].urls)})</td><td>${stats[t].secInBank}/${stats[t].secTotal}</td><td>${stats[t].dup}</td></tr>`;
const totalDup = rows.filter(r => r.dup).length;
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>EDBA Keyword Mapping Report</title><style>
body{font:14px/1.45 system-ui,Segoe UI,sans-serif;margin:0;padding:16px;background:#f6f7f9;color:#1b1f24}h1{font-size:22px}h2{margin-top:32px;font-size:18px}
.note{color:#555;max-width:900px}table{border-collapse:collapse;width:100%;background:#fff;margin:8px 0 24px;font-size:12.5px}th,td{border:1px solid #dde1e6;padding:4px 7px;text-align:left;vertical-align:top}th{background:#1b1f24;color:#fff;position:sticky;top:0}
td.u{background:#fafbfc;min-width:210px}tr.pri td{background:#eef6ff}td.u{background:#fafbfc!important}.ok{color:#0a7a2f;font-weight:600}.bad{color:#b42318;font-weight:600}
.b{display:inline-block;min-width:22px;text-align:center;border-radius:4px;padding:1px 5px;font-weight:700;color:#fff}.iT{background:#0a7a2f}.iC{background:#1a56db}.iN{background:#8a5a00}.iI{background:#6b7280}.ix{background:#9ca3af}.nb{background:#b42318;font-size:11px}
.sum td,.sum th{font-size:13px}small{color:#667}</style></head><body>
<h1>Keyword Mapping Report: Electric Dirt Bike Australia</h1>
<p class="note">Generated ${new Date().toISOString().slice(0, 10)}. Volume, KD and intent come only from your Semrush AU CSV bank (${bank.size.toLocaleString()} keywords). T = transactional, C = commercial, N = navigational, I = informational. "not in bank" means no Semrush figure exists for that phrase, so no figure is shown. Product secondaries and FAQ keywords built from the product name are "name" source: they are not Semrush-verified.</p>
<h2>Products: primary keyword coverage</h2><table class="sum"><thead><tr><th>Products</th><th>T/C primary</th><th>Focus primary</th><th>With a primary keyword</th><th>Also have Semrush secondaries</th><th>No Semrush keyword</th></tr></thead><tbody><tr><td>${PS.total}</td><td>${PS.tc}</td><td>${PS.focus}</td><td><b>${PS.tc + PS.focus}</b></td><td>${PS.withSec}</td><td>${PS.none}</td></tr></tbody></table><h2>Golden Rule scorecard</h2>
<table class="sum"><thead><tr><th>Level</th><th>URLs</th><th>Primary found in Semrush bank</th><th>Primary is T or C</th><th>Primary KD ≤ 28</th><th>≥5 secondary keywords</th><th>Secondaries with Semrush data</th><th>Keyword rows on >1 URL</th></tr></thead><tbody>${sRow('Category / brand / hub pages', 'Page')}${sRow('Products', 'Product')}${sRow('Blog posts', 'Post')}</tbody></table>
<p class="note"><b>Total keyword rows on more than one URL: ${totalDup}.</b> Rows are counted per mapped keyword, so a shared phrase shows once per URL that uses it.</p>
${table('Page', 'Categories, brands and hubs', 'Strict rule: one main transactional keyword plus commercial keywords per page.')}
${table('Product', 'Products (155)', 'Flexible rule. Only products whose primary comes from the bank show volume, KD and intent.')}
${table('Post', 'Blog posts (93)', 'Posts marked "post needs keywords" lack a free primary or 5 secondaries in the bank.')}
</body></html>`;
fs.writeFileSync(path.join(R, 'docs/keyword-mapping-report.html'), html);
const tc = {}; rows.forEach(r => { const k = r.type + ' ' + (r.tier || '?'); tc[k] = (tc[k] || 0) + 1; });
console.log('products', JSON.stringify(PS));
console.log('tier counts', JSON.stringify(tc), '| failing rows (excl FAQ):', FAILS);
const BASE = path.join(R, 'docs/keyword-gate-baseline.json');
if (process.argv.includes('--baseline')) { fs.writeFileSync(BASE, JSON.stringify(FAILKEYS.sort(), null, 0)); console.log('baseline written:', FAILKEYS.length, 'known failing rows'); }
if (process.argv.includes('--gate')) {
  // Regression gate: known failures (baseline = what is live) are tolerated and shrink as they are fixed; any NEW failing row blocks the push.
  const known = new Set(fs.existsSync(BASE) ? JSON.parse(fs.readFileSync(BASE, 'utf8')) : []);
  const fresh = FAILKEYS.filter((k) => !known.has(k));
  console.log('known failing rows:', known.size, '| now failing:', FAILKEYS.length, '| NEW failures:', fresh.length);
  if (fresh.length) { fresh.slice(0, 15).forEach((k) => console.error('NEW:', k)); console.error('KEYWORD GATE FAILED (new keyword regressions)'); process.exit(1); }
}
console.log(JSON.stringify(stats, null, 1), 'dupRows', totalDup);
