import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const declarations = [
  fileURLToPath(new URL('../packages/components/dist/index.d.ts', import.meta.url)),
  fileURLToPath(new URL('../packages/components/dist/button.d.ts', import.meta.url)),
  fileURLToPath(new URL('../packages/components/dist/provider.d.ts', import.meta.url)),
  fileURLToPath(new URL('../legacy/components/dist/index.d.ts', import.meta.url)),
];

const forbiddenReferences = [
  '@emotion/',
  '@material-ui/',
  '@menora-ui/behaviors',
  '@menora-ui/contracts',
  '@mui/',
];
const violations = [];

for (const declaration of declarations) {
  const contents = await readFile(declaration, 'utf8');

  for (const reference of forbiddenReferences) {
    if (contents.includes(reference)) {
      violations.push(`${declaration}: public declaration leaks ${reference}`);
    }
  }
}

if (violations.length > 0) {
  console.error(violations.join('\n'));
  process.exitCode = 1;
} else {
  console.log('Public declarations do not leak renderer internals.');
}
