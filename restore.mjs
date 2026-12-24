#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { inflateRawSync } from 'node:zlib';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// Integrity manifest for the actual source files (UTF-8, LF).
// Envelope text and final newline outside the file sections are not hashed.
const expectedFiles = {
  'part-01.txt': {
    'docs/component-architecture.md':
      '0fa985eddadf67f461409a87fa6f3bdae5b6bfd82f938b58242d0389045aee62',
    'docs/skills-copy/change-verification/SKILL.md':
      'b402bdf7b6add1e746bd922e903c367ac5c67d0aa63eb79505bb9766395e91a7',
    'legacy/components/src/accordion/index.ts':
      '531897dc6ac7b8fbe2ae1c6d359c1f765ce4089790fffab8daff177ebc25355e',
    'legacy/components/src/disclosure/index.ts':
      '778e7179960b0a89e2dc7fe9838aa4ab84322cee13e7a531f25bfc9f92979746',
    'legacy/components/src/index.ts':
      '130b3700386477cc2144998f08e9158052aebbb6453137427a602c44d21ead95',
    'scripts/public-api-policy.json':
      'af329f1129ef352c5a136dc9378f7274d34bc0200a526c4cf2c5541f71ac0fba',
  },
  'part-02.txt': {
    '.changeset/modern-cache-cjs.md':
      'a8984309fbf6d534eaa7fdf71af0c33d88f8f885a7ff35f720e989f5a6018170',
    'docs/design-handoff/README.md':
      '6ce01dfeff7736a86ea371d053069c86b36d9e70f5dd18e1476aefda56cfc07a',
    'legacy/components/src/accordion/accordion.tsx':
      '191019b3aea7244c8028da21022277504ac8c930ce73355ba87584047c4092e2',
    'legacy/components/src/provider/index.ts':
      '58ddf973eb457095dff83c335f3a6c6b84b0aac384a0ac0003508ffcb06e67e6',
    'legacy/components/src/provider/provider.tsx':
      '88a875216c44978fffdf81eff647e73a635bb1a09920be425ee7a68a35565723',
    'packages/components/src/provider/provider.tsx':
      '65587abb10d36011b64c7684b91d09dde3610ce46f7c5e5645660801a4ebaaa3',
  },
  'part-03.txt': {
    '.changeset/legacy-disclosure.md':
      'fa013e1af2fece4f1489e52304ad394188fb35d609086140119cd9a2fa9e1e6d',
    'AGENTS.md': '1b45ea3a92db8354010b6268fdb37abeb14b880c5108bf24b263ec5c21f54fc1',
    'docs/compatibility.md': '6a0303d573a6c9fa6e915654c93ba2ebeef439ab440ec71306c20b1568fc1525',
    'legacy/components/src/accordion/accordion.test.tsx':
      '1fa39904b3138a833d0ae88c5bc50ee8bebe4964a9b7552a4e02ea2af30cd905',
    'legacy/components/src/disclosure/disclosure.tsx':
      '87e54cb3d3d94ceb077c0593dd345fa7e4480461d4cbe6066fa06051911e440c',
  },
  'part-04.txt': {
    '.github/copilot-instructions.md':
      '65296cad763d219f99fb3ed0f422e2f9b4235c06add298eb2ae868d101708b10',
    'docs/skills-copy/compatibility-review/SKILL.md':
      'db4e487a41ae800c6772e089dcc45527ae9a98afb751b2e7ee6f7d25f8061055',
    'docs/skills-copy/component-workflow/SKILL.md':
      '3707702e92fe7e3a74bb2f9b7eb3ca68464ab8fa53952256ba6e273eda0b6569',
    'legacy/components/src/disclosure/disclosure.test.tsx':
      'ddf6e28a9dd23614d3889ee22c8a81da61673f32d0131e24b518d3da116de2f5',
    'scripts/check-public-api.mjs':
      'ce26c3684fef31cb9688e0f3eaad795e41de0c1ae2cdfd0d9ad1587a63648d72',
  },
};

// Original whitespace layout for each transfer part.
const originalLayouts = {
  'part-01.txt':
    'dU5BDsAwCCLEw/7/YbZgNdNsUExpqghBgExDzWkusxwjgj4WStozeNAzX1HDaSavB63f6WrJLJnTkXnBJ3Q64hfkdtbTdgM=',
  'part-02.txt':
    'bU4JCgAhCBSJkIgQ6f9fbTWtbY8pxvIYBwYMUIy46yyc/1ft2/zAe273zSc6PKaUlDKVABXKCWE7A2+LgJ7FrT11dJxKrTauTOQams5T+BBcuw8sX+oEouVPuRrX4LmjWKmxCLP03oWb1Ro75L6aNwsDTzcX',
  'part-03.txt':
    'bU0JCsAwCJMiIlL6/986z7Ybi8UjxhQUFAxaL8ciD/GHs+mj2+J9rTs+4x1bO0YkRza1CqL/8wGRiJkwdH3ioshqglijtYhZiCXBMg1rCpuHuIkZPw==',
  'part-04.txt':
    'bY4LCsAwCENFRErvf19rov3AVkabZzJVQkKE1z2NNB5uFX/G18tHzU3rgBLHKWTp6QoSLdVm61tSM3M33MMh6CXS2QDMQQg4njEnt+CwbpOexgnv3hlj//rVEMHXOWJFoXoNDqsduf4C',
};
const originalPartHashes = {
  'part-01.txt': '57427e542e42630d9ce3ce2d6202c0f57eb32ab1433a4c00ae692ce7913540a8',
  'part-02.txt': 'ea99696b59ff3b8448cfab4f0907a972748f7edbb76e36cb75dc19e80859149d',
  'part-03.txt': 'f544d51345fdd117cdb958d66dc8268f0918fee9f539ff0fd386b53191844743',
  'part-04.txt': '0ff810fa460088d03f4d743f5176354c9d63fca13b5640d02857162083a4a148',
};

const filesToDelete = [];

const inputDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.argv[2] ? resolve(process.argv[2]) : join(inputDir, 'restored-r3-to-r4');

function validatePath(path) {
  const segments = path.split('/');
  if (
    segments.some(
      (segment) =>
        !segment || segment === '.' || segment === '..' || !/^[a-zA-Z0-9._-]+$/.test(segment),
    )
  ) {
    throw new Error(`Unsafe relative path: ${path}`);
  }
}

function decodeText(bytes) {
  if (bytes[0] === 0xff && bytes[1] === 0xfe) {
    return new TextDecoder('utf-16le', { fatal: true }).decode(bytes);
  }
  if (bytes[0] === 0xfe && bytes[1] === 0xff) {
    return new TextDecoder('utf-16be', { fatal: true }).decode(bytes);
  }
  return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
}

function restoreLayout(name, text) {
  const hash = (value) => createHash('sha256').update(value, 'utf8').digest('hex');
  if (hash(text) === originalPartHashes[name]) {
    return text;
  }

  const layout = inflateRawSync(Buffer.from(originalLayouts[name], 'base64'));
  const lines = text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
  const required = layout.filter((indent) => indent !== 255).length;
  if (lines.length !== required) {
    return text;
  }

  let cursor = 0;
  const restored =
    Array.from(layout, (indent) =>
      indent === 255 ? '' : ' '.repeat(indent) + lines[cursor++],
    ).join('\n') + '\n';

  // Accept the restoration only when the original complete part matches exactly.
  return hash(restored) === originalPartHashes[name] ? restored : text;
}

async function readPart(name, expected) {
  const normalized = decodeText(await readFile(join(inputDir, name)))
    .replace(/^\uFEFF/, '')
    .replace(/\r\n/g, '\n');
  const text = restoreLayout(name, normalized);

  // Accept CRLF, BOM, surrounding envelope differences, and EOF after END FILE.
  // The content between markers must still match the original, byte for byte
  // after line-ending normalization.
  const pattern =
    /^===== BEGIN FILE: ([^\n]+?) =====[ \t]*\n([\s\S]*?)^===== END FILE: \1 =====[ \t]*(?:\n|$)/gm;
  const entries = Array.from(text.matchAll(pattern), ([, path, content]) => ({ path, content }));
  const expectedPaths = Object.keys(expected);
  if (entries.length !== expectedPaths.length) {
    throw new Error(
      `${name}: expected ${expectedPaths.length} complete file sections, found ${entries.length}. Check the BEGIN FILE and END FILE markers.`,
    );
  }

  const seen = new Set();
  for (const { path, content } of entries) {
    validatePath(path);
    if (!Object.hasOwn(expected, path) || seen.has(path)) {
      throw new Error(`${name}: unexpected or duplicate file: ${path}`);
    }

    const hash = createHash('sha256').update(content, 'utf8').digest('hex');
    if (hash !== expected[path]) {
      throw new Error(
        `${name}: integrity check failed for ${path}. Its source content differs from the original. Copy the original raw text again.`,
      );
    }
    seen.add(path);
  }

  return entries;
}

async function main() {
  if (process.argv.length > 3) {
    throw new Error('Usage: node restore.mjs [new-output-directory]');
  }

  // Validate all four parts and all paths before writing anything.
  const files = new Map();
  for (const [name, expected] of Object.entries(expectedFiles)) {
    for (const { path, content } of await readPart(name, expected)) {
      validatePath(path);
      if (files.has(path)) {
        throw new Error(`Duplicate path: ${path}`);
      }
      files.set(path, content);
    }
  }
  if (files.size !== 22) {
    throw new Error(`Expected 22 distinct files, found ${files.size}.`);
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
  console.error(
    error.code === 'EEXIST'
      ? `Output directory already exists: ${outputDir}. Choose a new output directory.`
      : error.message,
  );
  process.exitCode = 1;
});
