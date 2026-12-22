// Reads only the needed part of a long document (Markdown, text or PDF). Read-only.
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const { parseArgs } = require('util');

const USAGE = `Usage: node read-doc.js <file>                 outline: headings with line ranges and sizes (PDF: pages)
       node read-doc.js <file> --section "text"  one section, by its heading
       node read-doc.js <file> --find "text"     matching lines with their heading or page
       node read-doc.js <file.pdf> --pages 3-5   those pages as text`;
const MAX = 25000; // characters; longer results would be cut off by Claude Code

class UserError extends Error {}

function headings(lines) {
  const found = [];
  let fenced = false;
  lines.forEach((line, i) => {
    if (/^\s*(```|~~~)/.test(line)) fenced = !fenced;
    if (fenced) return;
    const h = /^(#{1,6})\s+(.+)/.exec(line);
    const decision = /^\*\*(D-\d+.*?)\*\*/.exec(line); // decision logs made before 0.6.0 have no headings
    if (h) found.push({ level: h[1].length, title: h[2].trim(), start: i });
    else if (decision) found.push({ level: 7, title: decision[1], start: i });
  });
  found.forEach((h, k) => {
    const next = found.slice(k + 1).find((n) => n.level <= h.level);
    h.end = next ? next.start : lines.length;
    h.chars = lines.slice(h.start, h.end).join('\n').length;
  });
  return found;
}

const outline = (list) => list.map((h) => `${'  '.repeat(Math.min(h.level, 4) - 1)}${h.title}  (lines ${h.start + 1}-${h.end}, ${h.chars} chars)`).join('\n');

function section(lines, wanted) {
  const all = headings(lines);
  const text = wanted.toLowerCase();
  const exact = all.filter((h) => h.title.toLowerCase() === text);
  const hits = exact.length ? exact : all.filter((h) => h.title.toLowerCase().includes(text));
  if (!hits.length) throw new UserError(`No heading contains "${wanted}". Headings:\n${outline(all)}`);
  if (hits.length > 1) return `${hits.length} headings match; use a longer text:\n${outline(hits)}`;
  const [h] = hits;
  if (h.chars > MAX) return `This section is too long to show at once (${h.chars} chars, lines ${h.start + 1}-${h.end}). Pick a part, or use --find:\n${outline(all.filter((x) => x.start >= h.start && x.start < h.end))}`;
  return `[lines ${h.start + 1}-${h.end}]\n${lines.slice(h.start, h.end).join('\n')}`;
}

function find(lines, wanted, place) {
  const text = wanted.toLowerCase();
  const isRow = (line) => /^\s*\|/.test(line || '');
  const out = [];
  let size = 0, shown = 0, total = 0, lastPlace, lastTable;
  lines.forEach((line, i) => {
    if (!line.toLowerCase().includes(text)) return;
    total++;
    if (size > MAX) return;
    const block = [];
    const where = place(i);
    if (where !== lastPlace) block.push(`## ${where}`);
    if (isRow(line)) {
      let top = i;
      while (isRow(lines[top - 1])) top--;
      if (top !== lastTable && top !== i) block.push(`(columns) ${lines[top].trim()}`);
      lastTable = top;
    }
    block.push(`${i + 1}: ${line.trim()}`);
    size += block.join('\n').length;
    if (size > MAX) return;
    lastPlace = where;
    shown++;
    out.push(...block);
  });
  if (!total) return `No line contains "${wanted}".`;
  if (shown < total) out.push(`Showing ${shown} of ${total} matches: use a more specific text for the rest.`);
  return out.join('\n');
}

function pdfPages(file) {
  if (!fs.readFileSync(file).subarray(0, 1024).includes('%PDF-')) throw new UserError('This is not a PDF, whatever its name says (often an error page that was saved as one).');
  const candidates = ['pdftotext'];
  if (process.platform === 'win32') {
    // Git for Windows includes pdftotext, but usually doesn't put it on PATH.
    try { candidates.push(path.join(execFileSync('git', ['--exec-path'], { encoding: 'utf8' }).trim(), '../../bin/pdftotext.exe')); } catch { /* no git */ }
  }
  for (const program of candidates) {
    try {
      const text = execFileSync(program, ['-layout', '-enc', 'UTF-8', file, '-'], { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] });
      const pages = text.split('\f');
      if (pages[pages.length - 1].trim() === '') pages.pop();
      if (!pages.some((p) => p.trim())) throw new UserError('This PDF has no text, only pictures (a scan). Open its pages with the Read tool instead.');
      return pages;
    } catch (e) {
      if (e instanceof UserError) throw e;
      if (e.code !== 'ENOENT') throw new UserError('pdftotext could not read this PDF; it may be damaged or locked.');
    }
  }
  throw new UserError('Reading PDFs needs pdftotext. It comes with Git for Windows; on macOS or Linux install poppler.');
}

function readPdf(file, opts) {
  const pages = pdfPages(file);
  if (opts.section) throw new UserError('PDFs have no headings to pick from: use --find or --pages.');
  if (opts.find) {
    const pageOf = [];
    const lines = pages.flatMap((p, n) => p.split('\n').map((line) => { pageOf.push(n + 1); return line; }));
    return find(lines, opts.find, (i) => `page ${pageOf[i]}`);
  }
  if (!opts.pages) return `${pages.length} pages. First line of each:\n${pages.map((p, n) => `${n + 1}: ${(p.trim().split('\n')[0] || '(no text)').trim().slice(0, 90)}`).join('\n')}`.slice(0, MAX);
  const range = /^(\d+)(?:-(\d+))?$/.exec(opts.pages);
  const from = range && Number(range[1]);
  const to = range && Number(range[2] || range[1]);
  if (!range || from < 1 || to < from || to > pages.length) throw new UserError(`--pages takes 3 or 3-5; this PDF has ${pages.length} pages.`);
  const text = pages.slice(from - 1, to).map((p, k) => `## page ${from + k}\n${p.trimEnd()}`).join('\n');
  if (text.length > MAX) throw new UserError(`Those pages are too long to show at once (${text.length} chars): ask for fewer, or use --find.`);
  return text;
}

function run(args) {
  const { values: opts, positionals: [file] } = parseArgs({ args, allowPositionals: true, options: { section: { type: 'string' }, find: { type: 'string' }, pages: { type: 'string' } } });
  if (!file) throw new UserError(USAGE);
  if (!fs.existsSync(file)) throw new UserError(`File not found: ${file}`);
  if (/\.pdf$/i.test(file)) return readPdf(file, opts);
  if (opts.pages) throw new UserError('--pages is for PDFs: use --section or --find.');
  const text = fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '');
  const lines = text.split(/\r?\n/);
  const all = headings(lines);
  if (opts.section) return section(lines, opts.section);
  if (opts.find) return find(lines, opts.find, (i) => all.filter((h) => h.start <= i && i < h.end).map((h) => h.title).join(' > ') || '(before the first heading)');
  const result = `${lines.length} lines, ${text.length} chars.\n${all.length ? outline(all) : 'No headings: use --find.'}`;
  return result.length > MAX ? `${lines.length} lines, ${text.length} chars, ${all.length} headings: too many to list. Use --find or --section.` : result;
}

if (require.main === module) {
  try { console.log(run(process.argv.slice(2))); } catch (e) { console.error(e.message); process.exitCode = 1; }
}
module.exports = { run };
