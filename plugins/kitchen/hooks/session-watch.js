// When a conversation in a kitchen project gets long, tells Claude to offer a close-out and a fresh session.
// Runs on every user message. Usage: node session-watch.js <data folder>, with the hook's JSON on stdin.
const fs = require('fs');
const path = require('path');

const LIMIT = 150000; // tokens
const STEP = 50000; // speak again after each further step
const TAIL = 8 * 1024 * 1024; // conversation files reach tens of MB; the newest entries are at the end

// The conversation file's format is undocumented: anything unexpected gives 0, and the hook stays silent.
function conversationSize(file) {
  const fd = fs.openSync(file, 'r');
  try {
    const size = fs.fstatSync(fd).size;
    const buffer = Buffer.alloc(Math.min(size, TAIL));
    fs.readSync(fd, buffer, 0, buffer.length, size - buffer.length);
    for (const line of buffer.toString('utf8').split('\n').reverse()) {
      if (!line.includes('"usage"') && !line.includes('compact_boundary')) continue;
      let entry;
      try { entry = JSON.parse(line); } catch { continue; }
      if (entry.isSidechain) continue;
      if (entry.subtype === 'compact_boundary') return entry.compactMetadata?.postTokens || 0;
      const usage = entry.type === 'assistant' && entry.message?.usage;
      if (usage) return (usage.input_tokens || 0) + (usage.cache_creation_input_tokens || 0) + (usage.cache_read_input_tokens || 0);
    }
    return 0;
  } finally {
    fs.closeSync(fd);
  }
}

function watch(input, dataDir) {
  const project = process.env.CLAUDE_PROJECT_DIR || input.cwd;
  if (!fs.existsSync(path.join(project, 'docs', 'CURRENT_STATE.md'))) return ''; // no docs to carry the state over
  const tokens = conversationSize(input.transcript_path);
  const level = tokens < LIMIT ? 0 : 1 + Math.floor((tokens - LIMIT) / STEP);

  const stateFile = path.join(dataDir, 'session-watch.json'); // [[session id, last level], ...], newest last
  let sessions = [];
  try { sessions = JSON.parse(fs.readFileSync(stateFile, 'utf8')); } catch { /* first run */ }
  const before = sessions.find(([id]) => id === input.session_id)?.[1] || 0;
  if (level !== before) {
    fs.mkdirSync(dataDir, { recursive: true });
    fs.writeFileSync(stateFile, JSON.stringify([...sessions.filter(([id]) => id !== input.session_id), [input.session_id, level]].slice(-20)));
  }
  if (level <= before) return '';
  return `This conversation holds about ${Math.round(tokens / 1000)}k tokens, and every turn re-reads all of it. Do what the user asked; when that step is finished, offer once, in one line, to close out (kitchen:close-out) and continue in a fresh session. The close-out must first save everything that is only in this chat (ideas, choices, preferences, how things should look, feel or behave), because the next session knows only the docs. Accept a no.`;
}

if (require.main === module) {
  try {
    const additionalContext = watch(JSON.parse(fs.readFileSync(0, 'utf8')), process.argv[2]);
    if (additionalContext) console.log(JSON.stringify({ hookSpecificOutput: { hookEventName: 'UserPromptSubmit', additionalContext } }));
  } catch { /* a hint must never get in the way of the user's message */ }
}
module.exports = { conversationSize, watch };
