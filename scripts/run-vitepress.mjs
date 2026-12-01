import { spawn } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

function readEnvFile(filePath) {
  if (!existsSync(filePath)) return {};
  const content = readFileSync(filePath, 'utf-8');
  const env = {};

  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIndex = line.indexOf('=');
    if (eqIndex === -1) continue;
    const key = line.slice(0, eqIndex).trim();
    const value = line
      .slice(eqIndex + 1)
      .trim()
      .replace(/^["']|["']$/g, '');
    env[key] = value;
  }

  return env;
}

const mode = process.argv[2] === 'preview' ? 'preview' : 'dev';
const extraArgs = process.argv.slice(3);
const fileEnv = readEnvFile(resolve(process.cwd(), '.env'));
const port = process.env.PORT || fileEnv.PORT || '5000';

const vitepressBin = resolve(process.cwd(), 'node_modules/vitepress/bin/vitepress.js');
const child = spawn(
  process.execPath,
  [vitepressBin, mode, 'docs', '--port', String(port), '--host', ...extraArgs],
  {
    stdio: 'inherit',
    env: {
      ...fileEnv,
      ...process.env,
      PORT: String(port),
    },
  },
);

child.on('exit', (code) => {
  process.exit(code ?? 0);
});
