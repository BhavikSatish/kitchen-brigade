// Tells Claude when a newer kitchen version exists, and saves the user's answer. It never updates anything itself.
// Usage: node update-check.js check <data folder> | never <data folder> | later <data folder> <hours>
const fs = require('fs');
const path = require('path');

const MANIFEST_URL = 'https://raw.githubusercontent.com/BhavikSatish/kitchen-brigade/main/plugins/kitchen/.claude-plugin/plugin.json';
const choiceFile = (dataDir) => path.join(dataDir, 'update-choice.txt'); // "never", or the time (ms) to ask again

function isNewer(remote, installed) {
  // The remote text ends up in Claude's context, so accept nothing but a plain version number.
  if (!/^\d+\.\d+\.\d+$/.test(remote)) return false;
  const a = remote.split('.').map(Number);
  const b = installed.split('.').map(Number);
  const i = a.findIndex((n, k) => n !== b[k]);
  return i !== -1 && a[i] > b[i];
}

function isSilenced(dataDir) {
  let choice;
  try { choice = fs.readFileSync(choiceFile(dataDir), 'utf8').trim(); } catch { return false; }
  return choice === 'never' || Date.now() < Number(choice);
}

function save(dataDir, choice) {
  fs.mkdirSync(dataDir, { recursive: true });
  fs.writeFileSync(choiceFile(dataDir), String(choice));
}

async function check(dataDir) {
  if (isSilenced(dataDir)) return '';
  try {
    const installed = JSON.parse(fs.readFileSync(path.join(__dirname, '../.claude-plugin/plugin.json'), 'utf8')).version;
    const response = await fetch(MANIFEST_URL, { signal: AbortSignal.timeout(3000) });
    const remote = (await response.json()).version;
    if (!isNewer(remote, installed)) return '';
    return `kitchen plugin ${remote} is available (installed: ${installed}). In your first reply, use the kitchen:update skill to ask the user whether to update, then continue with their request. Never update without their yes. If you cannot ask questions in this session, ignore this.`;
  } catch {
    return ''; // offline or a bad reply: try again next session
  }
}

async function main([command, dataDir, hours]) {
  if (!dataDir) throw new Error('Missing the data folder.');
  if (command === 'check') {
    const additionalContext = await check(dataDir);
    if (additionalContext) console.log(JSON.stringify({ hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext } }));
  } else if (command === 'never') {
    save(dataDir, 'never');
    console.log('Saved: never ask again.');
  } else if (command === 'later' && /^\d+(\.\d+)?$/.test(hours)) {
    const due = Date.now() + Number(hours) * 3600000;
    save(dataDir, due);
    console.log(`Saved: ask again after ${new Date(due).toLocaleString()}.`);
  } else {
    throw new Error('Use: check <data folder> | never <data folder> | later <data folder> <hours>');
  }
}

if (require.main === module) main(process.argv.slice(2)).catch((e) => { console.error(e.message); process.exitCode = 1; });
module.exports = { isNewer, check, main };
