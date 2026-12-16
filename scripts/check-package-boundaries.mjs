import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const allowedInternalDependencies = new Map([
  ['@menora-ui/contracts', new Set()],
  ['@menora-ui/tokens', new Set()],
  ['@menora-ui/behaviors', new Set(['@menora-ui/contracts'])],
  [
    '@menora-ui/components',
    new Set(['@menora-ui/behaviors', '@menora-ui/contracts', '@menora-ui/tokens']),
  ],
  [
    '@menora-ui/components-legacy',
    new Set(['@menora-ui/behaviors', '@menora-ui/contracts', '@menora-ui/tokens']),
  ],
  [
    '@menora-ui/native',
    new Set(['@menora-ui/behaviors', '@menora-ui/contracts', '@menora-ui/tokens']),
  ],
]);

const packageRoots = [
  fileURLToPath(new URL('../packages/', import.meta.url)),
  fileURLToPath(new URL('../legacy/', import.meta.url)),
];
const publicPackages = new Set([
  '@menora-ui/components',
  '@menora-ui/components-legacy',
  '@menora-ui/tokens',
]);
const violations = [];

for (const packagesRoot of packageRoots) {
  const packageDirectories = await readdir(packagesRoot, { withFileTypes: true });

  for (const directory of packageDirectories) {
    if (!directory.isDirectory()) continue;

    const manifestPath = join(packagesRoot, directory.name, 'package.json');
    const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
    const allowed = allowedInternalDependencies.get(manifest.name);

    if (!allowed) {
      violations.push(`${manifest.name}: package is missing from the boundary policy`);
      continue;
    }

    if (manifest.private !== true && !publicPackages.has(manifest.name)) {
      violations.push(`${manifest.name}: package must be private or an approved public package`);
    }

    const declared = {
      ...manifest.dependencies,
      ...manifest.devDependencies,
      ...manifest.optionalDependencies,
      ...manifest.peerDependencies,
    };

    for (const dependency of Object.keys(declared)) {
      if (dependency.startsWith('@menora-ui/') && !allowed.has(dependency)) {
        violations.push(`${manifest.name}: may not depend on ${dependency}`);
      }
    }
  }
}

if (violations.length > 0) {
  console.error(violations.join('\n'));
  process.exitCode = 1;
} else {
  console.log('Package boundaries are valid.');
}
