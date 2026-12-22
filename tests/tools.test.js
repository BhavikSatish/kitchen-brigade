// Run: node tests/tools.test.js
const assert = require('assert');
const { execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const readDoc = require('../plugins/kitchen/tools/read-doc.js').run;
const reviewDiff = require('../plugins/kitchen/tools/review-diff.js').run;
const { watch, conversationSize } = require('../plugins/kitchen/hooks/session-watch.js');

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'kitchen tools ')); // the space is on purpose
const write = (name, text) => { const p = path.join(dir, name); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, text); return p; };

try {
  // read-doc
  const doc = write('doc.md', ['# Loco', 'intro', '## Pantograph', '| Item | Value |', '|---|---|', '| Raise | 6 s |', '| Lower | 8 s |', '### Sub', 'deep', '```', '# not a heading', '```', '## Breaker', 'Raise twice', '**D-001 · old style**', 'why', '**D-002 · next**', 'other'].join('\r\n'));
  assert.match(readDoc([doc]), /Pantograph {2}\(lines 3-12/);
  assert.doesNotMatch(readDoc([doc]), /not a heading/);
  const part = readDoc([doc, '--section', 'pantograph']);
  assert(part.includes('deep') && !part.includes('Breaker'));
  const old = readDoc([doc, '--section', 'D-001']);
  assert(old.includes('why') && !old.includes('other'));
  const hits = readDoc([doc, '--find', 'raise']);
  assert.match(hits, /## Loco > Pantograph\n\(columns\) \| Item \| Value \|\n6: \| Raise \| 6 s \|/);
  assert.match(hits, /## Loco > Breaker\n14: Raise twice/);
  assert.match(readDoc([doc, '--section', 'D-00']), /2 headings match/);
  assert.throws(() => readDoc([doc, '--section', 'nothing']), /No heading contains[^]*Breaker/);
  const long = write('long.md', `# Big\n## One\n${'word '.repeat(6000)}\n## Two\nshort`);
  assert.match(readDoc([long, '--section', 'One']), /too long to show/);
  assert.match(readDoc([write('many.txt', 'hit and some more text\n'.repeat(3000)), '--find', 'hit']), /Showing \d+ of 3000 matches/);
  assert.throws(() => readDoc([write('error.pdf', '<html>403</html>')]), /not a PDF/);

  // review-diff
  const repo = path.join(dir, 'repo');
  fs.mkdirSync(repo);
  const git = (...a) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@example.com', '-c', 'commit.gpgsign=false', ...a], { cwd: repo, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  git('init', '-q');
  write('repo/edited.txt', 'before\n');
  git('add', '.');
  git('commit', '-qm', 'first');
  assert.strictEqual(reviewDiff([], repo), 'No changes here.');
  write('repo/edited.txt', 'after\n');
  write('repo/new folder/new file é.txt', 'brand new\n');
  write('repo/picture.bin', Buffer.from([1, 0, 2]));
  const change = reviewDiff([], repo);
  assert(change.includes('-before\n+after') && change.includes('=== new file: new folder/new file é.txt\n1\tbrand new') && change.includes('picture.bin  (binary, 3 bytes)'));
  assert(!reviewDiff(['new folder'], repo).includes('after'));
  assert(reviewDiff([], path.join(repo, 'new folder')).includes('+after'), 'a subfolder must not hide changes');
  assert.match(reviewDiff(['--commit', 'HEAD'], repo), /\+before/);
  assert.throws(() => reviewDiff(['--commit', '--output=x'], repo));
  write('repo/huge.txt', 'x'.repeat(40000));
  const tooLong = reviewDiff([], repo);
  assert(/^TOO LONG/.test(tooLong) && tooLong.includes('huge.txt  40002 chars') && !tooLong.includes('+after'));

  // session-watch
  const usage = (n, extra) => JSON.stringify({ type: 'assistant', message: { usage: { input_tokens: 0, cache_read_input_tokens: n } }, ...extra });
  const talk = (...lines) => write('talk.jsonl', lines.join('\n'));
  const input = { session_id: 's1', transcript_path: path.join(dir, 'talk.jsonl'), cwd: path.join(dir, 'project') };
  const say = () => watch(input, path.join(dir, 'data'));
  delete process.env.CLAUDE_PROJECT_DIR;
  talk(usage(160000));
  assert.strictEqual(say(), '', 'not a kitchen project');
  write('project/docs/CURRENT_STATE.md', '');
  talk(usage(149000));
  assert.strictEqual(say(), '');
  talk(usage(149000), usage(160000), usage(900000, { isSidechain: true }), '{"usage" damaged');
  assert.match(say(), /about 160k tokens/);
  assert.strictEqual(say(), '', 'only once');
  assert.match(watch({ ...input, session_id: 's2' }, path.join(dir, 'data')), /160k/);
  assert.strictEqual(say(), '', 'another session must not reset this one');
  talk(usage(205000));
  assert.match(say(), /205k/);
  talk(usage(205000), JSON.stringify({ type: 'system', subtype: 'compact_boundary', compactMetadata: { postTokens: 40000 } }));
  assert.strictEqual(say(), '');
  talk(usage(155000));
  assert.match(say(), /155k/, 'speaks again after the conversation was compacted');
  talk('garbage');
  assert.strictEqual(conversationSize(input.transcript_path), 0);

  console.log('tools: all passed');
} finally {
  fs.rmSync(dir, { recursive: true });
}
