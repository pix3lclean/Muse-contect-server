#!/usr/bin/env node
// Auditor de contexto para Muse — solo lectura, cero red, sin dependencias.
// Estima tokens (~4 caracteres/token) de las skills en ~/workspace/custom-skills.
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { homedir } from 'node:os';

const root = process.argv[2] || join(homedir(), 'workspace', 'custom-skills');
if (!existsSync(root)) { console.error(`No existe: ${root}`); process.exit(1); }

let totalChars = 0, totalFiles = 0;
const rows = [];
for (const entry of readdirSync(root, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const dir = join(root, entry.name);
  let chars = 0, files = 0;
  const walk = (d) => {
    for (const e of readdirSync(d, { withFileTypes: true })) {
      const p = join(d, e.name);
      if (e.isDirectory()) walk(p);
      else if (/\.(md|yaml|yml|txt|mjs|js|py)$/.test(e.name)) {
        try { chars += readFileSync(p, 'utf8').length; files++; } catch {}
      }
    }
  };
  walk(dir);
  rows.push({ name: entry.name, files, chars, tokens: Math.round(chars / 4) });
  totalChars += chars; totalFiles += files;
}
rows.sort((a, b) => b.tokens - a.tokens);
for (const r of rows) console.log(`${r.name.padEnd(40)} ${String(r.tokens).padStart(8)} tokens  (${r.files} archivos)`);
console.log(`\nTOTAL: ${rows.length} skills, ${totalFiles} archivos, ~${Math.round(totalChars / 4)} tokens estimados`);
console.log('Consejo: skills pesadas o duplicadas -> include_in_prompt: false o fuera.');
