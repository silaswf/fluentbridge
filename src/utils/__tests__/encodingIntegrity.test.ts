/**
 * @file src/utils/__tests__/encodingIntegrity.test.ts
 * @description Garante integridade UTF-8 em todo o diretório `src/`, bloqueando regressões de mojibake (double-encoding) ou caracteres de substituição (`U+FFFD`).
 * @exports encodingIntegrityTests
 */
import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const MOJIBAKE_RE =
  /\u00C3[\u0080-\u00BF]|\u00C2[\u0080-\u00BF]|\u00E2\u20AC|\u00E2\u2020|\u00E2\u2030|\u00E2\u2022|\u00F0\u0178|\uFFFD/;

function collectSourceFiles(dir: string, out: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectSourceFiles(full, out);
    } else if (/\.(ts|tsx|css|md|js|mjs)$/.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

describe('UTF-8 encoding integrity across src/, docs/, e2e/, cloudflare-worker/', () => {
  it('contains zero mojibake sequences or U+FFFD replacement characters', () => {
    const roots = ['src', 'docs', 'e2e', 'cloudflare-worker']
      .map((d) => path.resolve(process.cwd(), d))
      .filter((d) => fs.existsSync(d));
    const files = roots.flatMap((r) => collectSourceFiles(r));
    expect(files.length).toBeGreaterThan(50);

    const hits: string[] = [];
    for (const file of files) {
      // Skip self so regex/comments never trigger
      if (file.endsWith('encodingIntegrity.test.ts')) continue;
      const content = fs.readFileSync(file, 'utf8');
      const lines = content.split(/\r?\n/);
      for (let i = 0; i < lines.length; i++) {
        if (MOJIBAKE_RE.test(lines[i])) {
          hits.push(`${path.relative(process.cwd(), file)}:${i + 1}`);
        }
      }
    }

    expect(hits, `Mojibake or U+FFFD detected in:\n${hits.join('\n')}`).toEqual([]);
  });
});
