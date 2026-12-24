#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// Integrity manifest for the ten R2 -> R3 transfer files (UTF-8, LF).
const expectedHashes = {
  "part-01.txt": "33c3f16cd37cb8c7b4d77aa2f4b12de82be55dbdd4db4f83a274fae6b3bff913",
  "part-02.txt": "a3b9b16b6b5a5e64475dd5255f57e06fd4c297d304c052f7e943cfa853581a4f",
  "part-03.txt": "f7a078321a055c413f6336f04d32460ea4c26b6cd9b581e0e72e715dd7a78d4e",
  "part-04.txt": "641a25a1a2838e5b454e1ed69b60bf13fe5562275fa48847b2ee9c63e3b65965",
  "part-05.txt": "74afa70a956896503da0df557028261721cd28b0bf1093fec8c4864c1a2f4275",
  "part-06.txt": "4a9e4837da89d6743c4761a72f92ae91595a5fd194aad1bf23a1662bb1b5aa54",
  "part-07.txt": "d5ddd47c006415244673026b31b269aa86b2aa504bb4a47afb82668b0d8434ba",
  "part-08.txt": "62b32751c48f2844f09ef1c70ebf360d177efd79144e74e11e476e21952f0c71",
  "part-09.txt": "231f313a8fe6b9c153a29a4c1fe0ed8d8f3a5190d1980b51f002ad562b645756",
  "part-10.txt": "4908a2535029658fbe71e20a37f24f14f5ba29cfe2cbf18d3993b8880f15fbbe"
};

const filesToDelete = [
  'apps/storybook/src/shared/visual-state-rules.test.ts',
  'apps/storybook/src/shared/visual-state-rules.ts',
  'apps/storybook/src/shared/visual-state.tsx',
];

const inputDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.argv[2]
  ? resolve(process.argv[2])
  : join(inputDir, 'restored-r2-to-r3');

function validatePath(path) {
  const segments = path.split('/');
  if (
    segments.some(
      (segment) =>
        !segment ||
        segment === '.' ||
        segment === '..' ||
        !/^[a-zA-Z0-9._-]+$/.test(segment),
    )
  ) {
    throw new Error(`Unsafe relative path: ${path}`);
  }
}

async function readPart(name, expectedHash, index) {
  const text = (await readFile(join(inputDir, name), 'utf8'))
    .replace(/^\uFEFF/, '')
    .replace(/\r\n/g, '\n');

  const hash = createHash('sha256').update(text, 'utf8').digest('hex');
  if (hash !== expectedHash) {
    throw new Error(`${name}: integrity check failed. Download/copy the original complete file again.`);
  }

  const header = `MENORA UI | R2 TO R3 | PART ${String(index).padStart(2, '0')}/10\n`;
  if (!text.startsWith(header)) {
    throw new Error(`${name}: unexpected header.`);
  }

  const pattern = /^===== BEGIN FILE: ([^\n]+) =====\n([\s\S]*?)^===== END FILE: \1 =====\n/gm;
  const entries = Array.from(text.matchAll(pattern), ([, path, content]) => ({ path, content }));
  if (entries.length !== 6) {
    throw new Error(`${name}: expected six complete file sections, found ${entries.length}.`);
  }

  if (index === 1 && !filesToDelete.every((path) => text.includes(`\n${path}\n`))) {
    throw new Error('Deletion list is missing or incomplete.');
  }

  return entries;
}

async function main() {
  if (process.argv.length > 3) {
    throw new Error('Usage: node restore.mjs [new-output-directory]');
  }

  // Validate all ten parts and all paths before writing anything.
  const files = new Map();
  for (const [index, [name, hash]] of Object.entries(expectedHashes).entries()) {
    for (const { path, content } of await readPart(name, hash, index + 1)) {
      validatePath(path);
      if (files.has(path)) {
        throw new Error(`Duplicate path: ${path}`);
      }
      files.set(path, content);
    }
  }
  if (files.size !== 60) {
    throw new Error(`Expected 60 distinct files, found ${files.size}.`);
  }

  // Never write into an existing directory or delete project files.
  await mkdir(outputDir);
  const changesDir = join(outputDir, 'changed-files');
  for (const [path, content] of files) {
    const destination = join(changesDir, ...path.split('/'));
    await mkdir(dirname(destination), { recursive: true });
    await writeFile(destination, content, { encoding: 'utf8', flag: 'wx' });
  }

  await writeFile(join(outputDir, 'DELETE.txt'), `${filesToDelete.join('\n')}\n`, {
    encoding: 'utf8',
    flag: 'wx',
  });

  console.log(`Restored ${files.size} verified files to:\n${changesDir}`);
  console.log(`Deletion list: ${join(outputDir, 'DELETE.txt')}`);
  console.log('No existing project files were modified or deleted.');
}

main().catch((error) => {
  console.error(error.code === 'EEXIST'
    ? `Output directory already exists: ${outputDir}. Choose a new output directory.`
    : error.message);
  process.exitCode = 1;
});
