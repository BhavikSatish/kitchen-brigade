// Shows where Claude Code spent tokens in one project, to decide which tools the plugin needs. Not shipped to users.
// Usage: node scripts/agent-report.js <project folder> [days]
// Prints counts and file names only, never conversation text. The transcript format is undocumented and may change.
const fs = require('fs');
const os = require('os');
const path = require('path');

const [project, days = '30'] = process.argv.slice(2);
if (!project) { console.error('Usage: node scripts/agent-report.js <project folder> [days]'); process.exit(1); }
const root = path.join(process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), '.claude'), 'projects', path.resolve(project).replace(/[^a-zA-Z0-9]/g, '-'));
if (!fs.existsSync(root)) { console.error(`No transcripts found in ${root}`); process.exit(1); }

const since = Date.now() - Number(days) * 86400000;
const files = fs.readdirSync(root, { recursive: true }).map((f) => path.join(root, f)).filter((f) => f.endsWith('.jsonl') && fs.statSync(f).mtimeMs > since);
const median = (list) => [...list].sort((a, b) => a - b)[list.length >> 1] || 0;
const k = (n) => `${Math.round(n / 1000)}k`;
const groups = {}, reads = {}, work = {};
const add = (o, key, n = 1) => { o[key] = (o[key] || 0) + n; };

function kindOf({ name, input = {} }) {
  if (!/^(Bash|PowerShell)$/.test(name)) return name.startsWith('mcp__') ? name.split('__').slice(1).join(' ') : name;
  const c = input.command || '';
  if (/read-doc|review-diff/.test(c)) return 'kitchen tool: ' + /read-doc|review-diff/.exec(c)[0];
  if (/run-tests/.test(c)) return 'shell: tests';
  if (/\bgit\b/.test(c)) return 'shell: git';
  if (/pdftotext|\bcurl\b/.test(c)) return 'shell: download or PDF';
  if (/\b(cat|head|sed|grep|rg|Get-Content|Select-String)\b/.test(c)) return 'shell: read or search';
  return 'shell: other';
}

for (const file of files) {
  let who = 'Head Chef (main)';
  if (path.basename(file).startsWith('agent-')) {
    try { who = JSON.parse(fs.readFileSync(file.replace(/\.jsonl$/, '.meta.json'), 'utf8')).agentType || 'agent'; } catch { who = 'agent'; }
  } else if (path.dirname(file) !== root) continue;
  const turns = new Map(), calls = {};
  for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
    let e;
    try { e = JSON.parse(line); } catch { continue; }
    if (who.startsWith('Head') && e.isSidechain) continue;
    const content = Array.isArray(e.message?.content) ? e.message.content : [];
    if (e.type === 'assistant' && e.message?.usage) {
      const u = e.message.usage;
      const turn = turns.get(e.message.id) || { calls: 0 };
      turn.size = (u.input_tokens || 0) + (u.cache_creation_input_tokens || 0) + (u.cache_read_input_tokens || 0);
      for (const b of content) if (b.type === 'tool_use') { turn.calls++; calls[b.id] = b; add(work, `${who} | ${kindOf(b)}`); }
      turns.set(e.message.id, turn);
    }
    if (e.type === 'user') for (const b of content) {
      const call = b.type === 'tool_result' && calls[b.tool_use_id];
      if (call?.name === 'Read' && !JSON.stringify(b.content).includes('"type":"image"')) add(reads, path.basename(call.input.file_path || ''), JSON.stringify(b.content).length);
    }
  }
  if (!turns.size) continue;
  const g = groups[who] ||= { runs: 0, start: [], peak: [], turns: 0, input: 0, long: 0, single: 0 };
  const sizes = [...turns.values()].map((t) => t.size);
  g.runs++;
  g.start.push(sizes[0]);
  g.peak.push(Math.max(...sizes));
  g.turns += turns.size;
  g.input += sizes.reduce((a, b) => a + b, 0);
  g.long += sizes.filter((s) => s > 150000).length;
  g.single += [...turns.values()].filter((t) => t.calls === 1).length;
}

console.log(`Last ${days} days\n`);
console.table(Object.fromEntries(Object.entries(groups).map(([who, g]) => [who, {
  runs: g.runs, 'start (median)': k(median(g.start)), 'peak (median)': k(median(g.peak)), turns: g.turns,
  'input total': `${(g.input / 1e6).toFixed(1)}M`, 'turns over 150k': `${Math.round((100 * g.long) / g.turns)}%`, 'one-call turns': `${Math.round((100 * g.single) / g.turns)}%`,
}])));
const top = (o, n) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, n);
console.log('\nMost repeated work (calls):');
for (const [name, n] of top(work, 20)) console.log(`${String(n).padStart(6)}  ${name}`);
console.log('\nText files that cost most to read (characters, all reads):');
for (const [name, n] of top(reads, 12)) console.log(`${k(n).padStart(6)}  ${name}`);
