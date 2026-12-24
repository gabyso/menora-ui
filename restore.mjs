#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { inflateRawSync } from 'node:zlib';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// Integrity manifest for the actual source files (UTF-8, LF).
// Envelope text and final newline outside the file sections are not hashed.
const expectedFiles = {
  "part-01.txt": {
    "apps/storybook/src/accordion/accordion.stories.tsx": "df97aae3839c32c1a4c6a060cf79bb6ed7fa408ae960be4b98db898b4d75b4dc",
    "apps/storybook/src/autocomplete/autocomplete.mdx": "dcce215e9ec7c8f42da8539ca7a6cc9b7c911d27762af770a99af520c7b41fa6",
    "apps/storybook/src/autocomplete/autocomplete.stories.tsx": "9262497adf049e3d6da8939dbe3d0cf6f0820eb9dbf632a88daa264ee0146dd5",
    "apps/storybook/src/card/card.mdx": "978a85b4c33cca07a7a1c26d78ac1be2227f916bbe6ccd2d67aec3917467b888",
    "apps/storybook/src/card/card.stories.tsx": "171a0b82cb04501215cfb55d906550bdf005cd5769d4efd53dc73717d7dc54f5",
    "apps/storybook/src/data-table/data-table.mdx": "8a62105954059df17716a7acf9107ab98762c2b87f85f8e5b374fb752aebf5a1",
    "apps/storybook/src/dialog/dialog.mdx": "c12772a77d0975b76cb6839d7081838608268d8fc6e785eac1a6dce0ef3f31f4"
  },
  "part-02.txt": {
    "apps/storybook/src/disclosure/disclosure.stories.tsx": "dbd3c6c3f00405f457c7e978c65a8873e4060e94aaae15b3384ddb739a14108d",
    "apps/storybook/src/drawer/drawer.mdx": "5eadebbc967fbaeb347f55d81101b0da9da2f82922c8bf257510a991fc38f39d",
    "apps/storybook/src/header/header.mdx": "4a7559f976d87d2f8b8d07d9986197decab52dc88ef1a7233ab0ef154bcec170",
    "apps/storybook/src/input/input.stories.tsx": "e9daee4acefd03a65a2bc2e1bc61983ef10ddc5631534276e4a3f55a9ddd15c0",
    "apps/storybook/src/list-item/list-item.stories.tsx": "17a2611363d334ada5e6bea72163478114d96e857fc96010086a066ed3dd40f5",
    "apps/storybook/src/loader/loader.stories.tsx": "e142c8bc27ce20d80a5b886b96c5d12c95c151d4f09960bfccd341a646907743",
    "apps/storybook/src/menu/menu.mdx": "757074899db898ea343370d16b1ba43f496fb048224f51f38cf686318c5220f9"
  },
  "part-03.txt": {
    "apps/storybook/src/menu/menu.stories.tsx": "8423b420569b65f0525d5f615fa4748bea563a32183dbdc6a9d585a8792ef62e",
    "apps/storybook/src/nav-item/nav-item.stories.tsx": "db6fc295de2dde4239492572a7bd2e48de62f2b41136503504988542f4b4177b",
    "apps/storybook/src/select/select.mdx": "256c9ba908c3f119224f0834134a918e58599f385a19589de4ee0ddd74c53d48",
    "apps/storybook/src/select/select.stories.tsx": "d75fba692dd7be1f3dc46b7931d9eebc7b1152eb2955d87883eb232ce48a93c3",
    "apps/storybook/src/shared/isolated-story.tsx": "20446d6643727a8d1435df44a2479c1486bc51a2ce0b61b072229de225882f65",
    "apps/storybook/src/sidebar/sidebar.mdx": "edc6fb8c7054ad612504a881e14686a2fe773825a067898e92bc82094bb3e4e4",
    "apps/storybook/src/sidebar/sidebar.stories.tsx": "fc775c30b6ba1317c09e9144b0d4c7da94341cd89a198765c5309f0823e9175e"
  },
  "part-04.txt": {
    "apps/storybook/src/skeleton/skeleton.stories.tsx": "e8fcf0d0d482f4147d64ba756de26847a8d45b74229ffac4b2077866adbd7151",
    "apps/storybook/src/tab/tab.stories.tsx": "39cbe6e380455af7075812d71f9770a7aa69db6bb5a1a84b63c1bad1a803098f",
    "apps/storybook/src/table-cell-content/table-cell-content.stories.tsx": "d27628d83b10dcf0efc1b5dcf5246f035923109a0ecd93a35e93cb84ce28ecad",
    "apps/storybook/src/tabs/tabs.stories.tsx": "be826e7a6d7600952d1453cf47b679cf7114ec1f235f7439d91e0fbc45ed2ceb",
    "apps/storybook/src/tokens/tokens.stories.tsx": "774b88a9e808c8985366ffad146c6dccc59ee90baa17131f59ba7787d7595376",
    "apps/storybook/src/tooltip/tooltip.mdx": "ae9aec242b6094369d480c10c94e6e4be199b084d3adb97711734acf0da486a2",
    "apps/storybook/src/tooltip/tooltip.stories.tsx": "9e09ab6f846aba124aa8f696217d49ebbe6fb1031a9f644e45a4ade0cc4cb903"
  }
};

// Original whitespace layout for each transfer part.
const originalLayouts = {
  "part-01.txt": "XVAJCgAhCBQRkYiI/f9fW8cO2x2Iag7NaNAgxyBmFlFVERwEG4HckkDyxTBHaIRErvFNZOKUwmmaoUxOJZH8qrRK4T0Lcjf6d4j81Rw5K9VRanP0/vRWi6lsV+RhMpv0JKw4ts2vgW/qOz5qwMD5dXvm4HJbL8/JzkQv",
  "part-02.txt": "bU9bCgBBCBKJ7n/jNqthHmwfY6ikg0AgJ0DSNAO1QeyhJYf2I4o296T4x/sjRQN75Jq09Jn8HVCLD7eeBrVYdXSLPLo2zavlpgSqA+42I/MK7eQdUvp5/PnofPAD",
  "part-03.txt": "RVABDsQwCPIaYu7/H3YCtpJspiBUGxUVcYyIPnQF8k8kRPInvoX+qCUBayAOresXNRWTARqs21v2lMg4L8TE3ul8NS2TN/xxO8K1/4gZ6BSvna2mc1pxt3kj7HuQk6hKeVe2rth5i90zPg==",
  "part-04.txt": "dVKBCsQgCA0RCRkjRsT9/4926vNa4+6kVeh7T6eVWWYp+ZEbiwhjYyZ4M8YM3w2HIwMcbI/TwizVLzWWqsd5aBVe4SB9lCVruPWZQpu23JyYJDuf0gJV5iMn2/KrJTeTKnYK6kpcfJZoBsYrjNVsQ61QNCUgIKJaHXyo3ijKhN7RWv2HKa8TTXaa4Z3hiczQj+lFhQeClr1d/WoenH/8NdZObpdbO+3S++hmQC7Mz0OD6Vjbx2sMsCKDRht0/SCmlR3GuCg685yjzWjNeH8h+8ui8v/g/e2sp8Br7G8="
};
const originalPartHashes = {
  "part-01.txt": "ecc9c7d2aeda38663043288e8d7a936dd9c74d60955a4c22d03a8b902ad8fc68",
  "part-02.txt": "05d7e8871f0f9d213d906924464ac1d85266647ccfdeb33c551d9d740f2bd4e9",
  "part-03.txt": "8e574d38f4dd3d7b9fb346996e0974ee36b58f4627f3907b27158c956a0cd055",
  "part-04.txt": "01096df9d78845743d260811752a45f3283469a8acdbfd50ef882ba565c6ec7c"
};

const filesToDelete = [];

const inputDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.argv[2]
  ? resolve(process.argv[2])
  : join(inputDir, 'restored-r1-missing-to-r3');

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
  const lines = text.split('\n').map((line) => line.trim()).filter(Boolean);
  const required = layout.filter((indent) => indent !== 255).length;
  if (lines.length !== required) {
    return text;
  }

  let cursor = 0;
  const restored = Array.from(layout, (indent) =>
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
  const pattern = /^===== BEGIN FILE: ([^\n]+?) =====[ \t]*\n([\s\S]*?)^===== END FILE: \1 =====[ \t]*(?:\n|$)/gm;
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
  if (files.size !== 28) {
    throw new Error(`Expected 28 distinct files, found ${files.size}.`);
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
