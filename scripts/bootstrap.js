// scripts/bootstrap.js
const { spawn } = require('child_process');
const path = require('path');

const services = ['services', 'web'];

function run(cmd, args, cwd) {
  return new Promise((res) => {
    const p = spawn(cmd, args, { cwd, shell: true, stdio: 'inherit' });
    p.on('close', (code) => res(code));
  });
}

(async () => {
  let allOk = true;
  for (const s of services) {
    console.log(`\n==> Installing ${s}...`);
    const cwd = path.join(__dirname, '..', s);
    const code = await run('npm', ['ci'], cwd);
    if (code !== 0) {
      console.error(`npm ci failed for ${s} (exit ${code})`);
      allOk = false;
    } else {
      console.log(`✅ ${s} installed`);
    }
  }
  process.exit(allOk ? 0 : 1);
})();
