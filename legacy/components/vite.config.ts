import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    lib: {
      entry: 'src/index.tsx',
      formats: ['es', 'cjs'],
      fileName: (format) => (format === 'es' ? 'index.js' : 'index.cjs'),
    },
    rolldownOptions: {
      external: [
        '@menora-ui/tokens',
        '@material-ui/core',
        '@material-ui/core/styles',
        'jss',
        'jss-rtl',
        'react',
      ],
      output: { banner: "'use client';" },
    },
    target: 'es2017',
  },
});
