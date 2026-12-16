import { defineConfig } from 'vitest/config';

const externalPackages = [
  '@menora-ui/tokens',
  '@emotion/react',
  '@emotion/styled',
  '@mui/material',
  'react',
  'react-dom',
  'react/jsx-runtime',
];

const external = (id: string) =>
  externalPackages.some((packageName) => id === packageName || id.startsWith(`${packageName}/`));

export default defineConfig({
  build: {
    lib: {
      entry: 'src/index.ts',
      formats: ['es', 'cjs'],
      fileName: (format) => (format === 'es' ? 'index.js' : 'index.cjs'),
    },
    rolldownOptions: {
      external,
      output: { banner: "'use client';" },
    },
    target: 'es2020',
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test-setup.ts'],
  },
});
