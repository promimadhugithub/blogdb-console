const readline = require('readline/promises');
const { sequelize } = require('../config/db');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

// If the input stream ends (Ctrl+D / Ctrl+C), shut down cleanly.
rl.on('close', async () => {
  console.log('\nGoodbye!');
  try { await sequelize.close(); } catch (_) { /* ignore */ }
  process.exit(0);
});

async function ask(question) {
  return (await rl.question(question)).trim();
}

// Keeps asking until a non-empty answer is given.
async function askRequired(question) {
  while (true) {
    const answer = await ask(question);
    if (answer) return answer;
    console.log('This field cannot be empty.');
  }
}

// Asks for a positive whole number. Returns null if the input is not one.
async function askId(question) {
  const answer = await ask(question);
  return /^\d+$/.test(answer) && Number(answer) > 0 ? Number(answer) : null;
}

async function confirm(question) {
  const answer = (await ask(`${question} (y/n): `)).toLowerCase();
  return answer === 'y' || answer === 'yes';
}

function close() {
  rl.removeAllListeners('close');
  rl.close();
}

module.exports = { ask, askRequired, askId, confirm, close };
