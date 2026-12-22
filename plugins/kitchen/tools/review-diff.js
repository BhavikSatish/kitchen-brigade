// Shows a whole git change in one result: changed files, the diff, and new files, which plain `git diff` leaves out. Read-only.
// Usage: node review-diff.js [paths...]                 unsaved changes
//        node review-diff.js --commit <id> [paths...]   one saved change
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const { parseArgs } = require('util');

const MAX = 28000; // characters; longer results would be cut off by Claude Code

function run(args, cwd = process.cwd()) {
  const { values: { commit }, positionals } = parseArgs({ args, allowPositionals: true, options: { commit: { type: 'string' } } });
  if (commit?.startsWith('-')) throw new Error('--commit takes a commit ID.');
  const paths = ['--', ...(positionals.length ? positionals : [':/'])];
  const git = (...a) => execFileSync('git', ['-c', 'core.quotepath=off', ...a], { cwd, encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'pipe'] });
  const compare = commit ? ['show', '--format=', '--no-ext-diff', '--no-color', commit] : ['diff', '--no-ext-diff', '--no-color', 'HEAD'];

  const counts = git(...compare, '--numstat', ...paths).trim();
  const diff = git(...compare, ...paths);
  const created = commit ? [] : git('ls-files', '--others', '--exclude-standard', '-z', ...paths).split('\0').filter(Boolean).map((name) => {
    const data = fs.readFileSync(path.join(cwd, name));
    if (data.includes(0)) return { name, chars: 0, text: `(binary, ${data.length} bytes)` };
    const text = data.toString('utf8').replace(/\r?\n$/, '').split(/\r?\n/).map((line, i) => `${i + 1}\t${line}`).join('\n');
    return { name, chars: text.length, text };
  });
  if (!counts && !created.length) return 'No changes here.';

  const list = [
    counts && `Changed (added, removed, file):\n${counts}`,
    created.length && `New:\n${created.map((f) => `${f.name}  ${f.chars ? `${f.chars} chars` : f.text}`).join('\n')}`,
  ].filter(Boolean).join('\n');
  const full = [list, diff.trimEnd(), ...created.filter((f) => f.chars).map((f) => `=== new file: ${f.name}\n${f.text}`)].filter(Boolean).join('\n\n');
  if (full.length <= MAX) return full;
  const short = `TOO LONG TO SHOW AT ONCE (${full.length} chars): nothing below is the change itself. Run again with some of these paths; read a single file that is still too long with the Read tool.\n\n${list}`;
  return short.length <= MAX ? short : `${short.slice(0, MAX)}\n(the file list goes on: name a folder)`;
}

if (require.main === module) {
  try { console.log(run(process.argv.slice(2))); } catch (e) { console.error((e.stderr || e.message).toString().trim()); process.exitCode = 1; }
}
module.exports = { run };
