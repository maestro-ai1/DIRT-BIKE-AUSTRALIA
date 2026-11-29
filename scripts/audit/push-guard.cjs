// PreToolUse hook: blocks `git push` and deploy commands unless the keyword gate passes.
// Reads the hook JSON from stdin. Exit 2 = block (stderr is shown to Claude).
const { spawnSync } = require('child_process');
const path = require('path');
let input = '';
process.stdin.on('data', (d) => (input += d));
process.stdin.on('end', () => {
  let cmd = '';
  try { cmd = (JSON.parse(input).tool_input || {}).command || ''; } catch (e) { process.exit(0); }
  if (!/\bgit\s+push\b|\bvercel\s+(deploy|--prod)\b/.test(cmd)) process.exit(0);
  const r = spawnSync(process.execPath, [path.join(__dirname, 'keyword-map-report.cjs'), '--gate'], { encoding: 'utf8' });
  if (r.status === 0) process.exit(0);
  process.stderr.write('PUSH BLOCKED by the Golden Keyword gate. Fix the failing rows in docs/keyword-mapping-report.html (run: node scripts/audit/keyword-map-report.cjs --gate), show the owner the report, then push.\n' + (r.stdout || '').split('\n').filter((l) => /tier counts/.test(l)).join('\n') + '\n');
  process.exit(2);
});
