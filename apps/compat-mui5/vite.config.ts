import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';

const fixtureDependency = (name: string) =>
  fileURLToPath(new URL(`./node_modules/${name}`, import.meta.url));

export default defineConfig({
  build: {
    target: 'es2017',
  },
  resolve: {
    alias: {
      '@emotion/react': fixtureDependency('@emotion/react'),
      '@emotion/styled': fixtureDependency('@emotion/styled'),
      '@mui/material': fixtureDependency('@mui/material'),
      react: fixtureDependency('react'),
      'react-dom': fixtureDependency('react-dom'),
    },
    dedupe: ['@emotion/react', '@emotion/styled', '@mui/material', 'react', 'react-dom'],
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test-setup.ts'],
  },
});
