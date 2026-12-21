/**
 * @file vitest.config.ts
 * @description Configuração oficial do Vitest com cobertura abrangente V8 (QA-NEW-02: coverage.include explícito cobrindo src/ e cloudflare-worker/).
 * @exports default
 */
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    coverage: {
      provider: 'v8',
      reporter: ['text-summary', 'json-summary'],
      reportsDirectory: 'reports/coverage',
      include: ['src/**/*.{ts,tsx}', 'cloudflare-worker/**/*.js'],
      exclude: [
        'src/data/curriculum/**',
        'src/data/exams/**',
        'src/data/grammar/**',
        'src/data/placement/**',
        'src/data/specializedTracks/**',
        'src/data/tutorScenarios*/**',
        'src/data/gradedReaders/**',
        'src/types/**',
        'src/**/*.test.*',
        'src/**/__tests__/**',
      ],
    },
  },
});
