import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  test: {
    // Testes de unidade: Node puro, sem DOM. Evita problemas de compatibilidade
    // do jsdom com o undici no Node 24 do GitHub Actions.
    include: ['src/**/*.test.{ts,tsx}'],
    exclude: ['src/**/*.component.test.{ts,tsx}'],
    environment: 'node',
    coverage: {
      provider: 'v8',
      reporter: ['text'],
      // Escopo: lógica pura da UI. App.tsx/code.ts são a cola com o host e o
      // painel; a lógica extraível deles vive nestes módulos testados.
      include: ['src/ui/appConfig.ts', 'src/ui/bibleRefs.ts', 'src/ui/useGridColumns.ts'],
      thresholds: { lines: 75, statements: 75, branches: 75, functions: 85 },
    },
  },
});
