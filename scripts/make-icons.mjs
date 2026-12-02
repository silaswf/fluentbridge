/**
 * @file scripts/make-icons.mjs
 * @description Sincroniza e valida os ícones oficiais multiplataforma do FluentBridge (build/icon.png, build/icon.ico e assets/branding/) preservando a arte estilizada oficial.
 * @exports
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const buildDir = path.join(rootDir, 'build');
fs.mkdirSync(buildDir, { recursive: true });

const pairs = [
  [path.join(rootDir, 'public', 'icons', 'icon-512.png'), path.join(buildDir, 'icon.png')],
];

for (const [src, dest] of pairs) {
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
  }
}

const required = [
  path.join(rootDir, 'assets', 'branding', 'google-oauth-icon-120.png'),
  path.join(rootDir, 'public', 'apple-touch-icon.png'),
  path.join(rootDir, 'public', 'favicon.ico'),
  path.join(buildDir, 'icon.png'),
  path.join(buildDir, 'icon.ico'),
];

for (const file of required) {
  if (!fs.existsSync(file)) {
    console.warn(`[make-icons] Aviso: ícone ausente em ${path.relative(rootDir, file)}`);
  }
}

console.log('Official FluentBridge multiplatform icons verified in build/, public/ and assets/branding/.');
