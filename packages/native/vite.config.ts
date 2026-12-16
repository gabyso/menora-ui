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
        '@menora-ui/behaviors',
        '@menora-ui/contracts',
        '@menora-ui/tokens',
        'react',
        'react/jsx-runtime',
        'react-native',
        'react-native-paper',
      ],
    },
    target: 'es2020',
  },
});
