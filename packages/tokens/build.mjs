import StyleDictionary from 'style-dictionary';

const dictionary = new StyleDictionary({
  source: ['src/**/*.tokens.json'],
  platforms: {
    css: {
      transformGroup: 'css',
      buildPath: 'dist/css/',
      files: [{ destination: 'variables.css', format: 'css/variables' }],
    },
    javascript: {
      transformGroup: 'js',
      buildPath: 'dist/js/',
      files: [
        { destination: 'index.js', format: 'javascript/es6' },
        { destination: 'index.cjs', format: 'javascript/module-flat' },
        { destination: 'index.d.ts', format: 'typescript/es6-declarations' },
      ],
    },
    json: {
      transformGroup: 'js',
      buildPath: 'dist/json/',
      files: [{ destination: 'tokens.json', format: 'json/nested' }],
    },
  },
});

await dictionary.buildAllPlatforms();
