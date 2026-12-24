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
    '.changeset/data-table-loading-guard.md':
      '60c8b1fc5520599883e2f0bf49fc60e3a04a4c62e14d90bd79fc4e30b3f2c991',
    '.changeset/legacy-tabs.md': '70f136b0115b5848b56d305b41d8d7265a81e73c1bde1e91e824d6978ceb4d83',
    '.github/copilot-instructions.md':
      '467a6a00a6336ec1a0ef3e7df7f1d95fdf1439df7cf9f2cf832ddc8e989ff224',
    'AGENTS.md': '5024846d5bdb9f8bc2ebd50179f75d32f36d792a34730c03f1c8184a71cf475d',
    'apps/compat-mui5/check-ssr.mjs':
      '31f33856ff6e09e5224b5048a8e2f51e27f45e62abef7366800c97185848c5ef',
    'docs/compatibility.md': '6c8f45c0426cd02091f13868ec24bfa10207db9b4119fe32578f8fc6f1f7a291',
    'docs/component-architecture.md':
      '34c168a4b2b70cd576dfcc0bf93133c5e718b21f0333af0b48eef53860137c56',
    'docs/design-handoff/README.md':
      '6ce2c98fa6c1300f209e6b54504dbcd56df6c3052492df335e7a86fcf2a12c3d',
    'docs/design-handoff/delta-v2.md':
      'bc872227c68bad6fd42d116b050b81871877ac8199e72c500d1960c82978e766',
    'docs/skills-copy/change-verification/SKILL.md':
      'a240aa6501477ff66997f258d6f35f2d4fa9323341b9aca77a0d20791d52b484',
    'docs/skills-copy/compatibility-review/SKILL.md':
      'f7637c9b7be66a1d8d6eeeff2dda73b9fa980dc6da56cb498142aa39334293e0',
    'docs/skills-copy/component-workflow/SKILL.md':
      '2995144dbd1cec37920876cc6f5cb4510a5ff3676d580a8898a805fcd4577eea',
    'eslint.config.mjs': '43e0e9f447bfc35bf88e4f32ac2fcec1728b18f69db86583fa28bce00b2cacce',
    'legacy/components/src/autocomplete/autocomplete.tsx':
      '796d7cc12e6062ca12d10df83508fdfb91025861c4d58814eab766e76e15ca3d',
    'legacy/components/src/autocomplete/index.ts':
      'a091d40e636496130d48f8d6ea644a53ba4b8af4866c9691dc50fc0b13005b99',
    'legacy/components/src/card/card.tsx':
      '0db16f112bc362801726a7aa0bac3385f2c08ad7fe8861e21ed5292da1bb6ea5',
    'legacy/components/src/card/index.ts':
      '474b4e4fe233beb43bd07ef508a10ac2a1f23dc6fd37eb0b540e5298db9c05fc',
    'legacy/components/src/choice-field/choice-field.tsx':
      '82270e96b1df5652a6285878a298a27f351188ffdbbb86100c2811ab96fc9f4f',
    'legacy/components/src/choice-field/index.ts':
      '356ee5c0bf214ce766439cacc97ad0fb36361e8d9492e08f884e16a08b9a0130',
    'legacy/components/src/client-id/client-id.ts':
      '02f842d50379236b3db3fd6de76964bdb2a69694a67bde8cd1cb3a12d2175dfb',
    'legacy/components/src/client-id/index.ts':
      '36838be868cbe193dcee86c59b9932e29a3cfe7d99c79b931f090cdf01eccb99',
    'legacy/components/src/data-table/data-table.tsx':
      '0ad1daaba9efebb8a5be00b44b2b8ac0e57e2af8c618d9c72e000cf4e826c6e1',
    'legacy/components/src/data-table/index.ts':
      '4e347cc5f761120113da6f4d400d1be62d7f8a1e88e7ef8ace494d7e61a49d31',
    'legacy/components/src/dialog/dialog.tsx':
      'db67571658ec229574ae21b00c68a874c51532c465f6b910dad22d6d3c8958ba',
    'legacy/components/src/dialog/index.ts':
      'df2243227932e433576e18655b019aebe6fd80992b36fd20b6c140381f174f29',
    'legacy/components/src/disclosure/disclosure.tsx':
      '7016a68bd8f934a5b1bd6e68ff862a204202434f3bffc9274553be1264023b2e',
    'legacy/components/src/disclosure/index.ts':
      'ecd804bfaa469dfcd70d8bb0c7c560acb7e62b199c230bf21f3666d49f5324d0',
    'legacy/components/src/drawer/drawer.tsx':
      'b2fef8ff1be167d96f5bb4aec6c2874364537e2d3a77fd4ac2ee0668f3c00ef6',
    'legacy/components/src/drawer/index.ts':
      '9ee9cf182a94540efc99cc6935b10c258fad9661a81db9a5feeae99561080aee',
    'legacy/components/src/header/header.tsx':
      '9e79fa11b32db3d07be6ebbc2b5a3d987cfa2c038280f33014e33b2aaf3c6b3b',
    'legacy/components/src/header/index.ts':
      '295ee152bf9cb420f138bbbd8a44a0fc3b7f0868ecba20c6143c561fa6121bb5',
    'legacy/components/src/index.ts':
      'f1a62e1eb27675778c81354958959618776a5b469a546f6e79a0a96510bb7128',
    'legacy/components/src/menu/index.ts':
      '548a718aa8eac5c50b66e97660e65d25e39aff55e37eb9ac931127a159ed8bd6',
    'legacy/components/src/menu/menu.tsx':
      '5ac1f8df8436bd4b0ad57ae073c6de52f4d79fa158e413e884e6dbe1dc90c84a',
    'legacy/components/src/modal-surface/index.ts':
      '7994dd67c40439088e4679a940ecf85aeeb89cff0a6b0a6801c44966fad3b4b0',
    'legacy/components/src/modal-surface/modal-surface.tsx':
      '1e36d2ef2ff40edc87bd0ff88b19f5b146a3bf50fb616f97eccf52cc0d6977dd',
    'legacy/components/src/nested-list/index.ts':
      '4f4ba54f38eab9250277c79f3b23c799d2286b3b754ee88cc0fff57e03552640',
    'legacy/components/src/nested-list/nested-list.tsx':
      '49c9638fa9bf9aa0bee01c1937a2b2ebe112682c8cf98ca6594ade86e649fe3f',
    'legacy/components/src/pagination/index.ts':
      '8818f383e361caf2cd004cf9678c080cbf072f2211c14ff22ae7d967dbb55b84',
    'legacy/components/src/pagination/pagination.tsx':
      '9bb54cdbb71c2df931b6690dba95f1a91404b177ba33a83a0ff3a3a81755307f',
    'legacy/components/src/select/index.ts':
      '1db6c6030fa1b6a880cf2544f582a603a825eaa7e16576a9f9f885fb724ae5d4',
    'legacy/components/src/select/select.tsx':
      '682757e00044bbdb17b0d76f89e3437685bc38a9f660629bde5928433401d68f',
    'legacy/components/src/sidebar/index.ts':
      '8bbb4f9093426be96c22a3d8a8cccdd384266427aab78479218c6129fb8ce9a9',
    'legacy/components/src/sidebar/sidebar.tsx':
      '6cd7b9e87599d34d460a53e8d1cedfe601ed763e187775dbbdb300d8259a960a',
    'legacy/components/src/tabs/index.ts':
      '2c50036f6780915e107e33af714ab0c572803c3fd34724ec29ecb49efd4f3343',
    'legacy/components/src/tabs/tabs.test.tsx':
      '56bcbdc8555dc6401adb379fda7b1706ba0d2c8aecc3f81243013d7a4d55bb84',
    'legacy/components/src/tabs/tabs.tsx':
      'aa08d0c6f324e7a466944c227c8dc4c548eec641f554e8184971602c5d179d28',
    'package.json': 'd9d79cab08013100a96e25abd6776a7474e4bd377c8a6cb78594f809050025d3',
    'packages/components/src/data-table/data-table.test.tsx':
      '485cfb2329bcbefc7577a7268c3c9bdf3b0824a2016ae6dc940a25114a7a05aa',
    'packages/components/src/data-table/data-table.tsx':
      '4feb829dc57c64a3c19d55f3a7f2e3b26118a4a2ee8001093665fbcea871940d',
    'packages/components/src/sidebar/sidebar.tsx':
      'af572dc66a87ca06ecf94a0ffd7061e1ba0f29d06e6653ee2fa46ba33fe7adad',
    'packages/styles/src/index.ts':
      '0c9da52ccb4354c4291b1f9a4602d955f47e70c94894b5fdf8c7e2713b64396e',
    'packages/styles/src/sidebar/index.ts':
      '0a4a53ff35fb8ab7b7360f1063040ca33c1e32c6e518bf30be12da21d8819379',
    'packages/styles/src/sidebar/sidebar.styles.ts':
      'dcaba9fd01bc470d74348067279841e286cee434e8da6529119f2dbc31286597',
    'scripts/check-legacy-runtime.mjs':
      '3101a840ee91631ef3314e3551605bf5b953fb9fe640faaa7ffcf9cce0eac6fd',
    'scripts/check-public-api.mjs':
      '53039ba40417f60fc842a29423064a418fbf080dbd340022c3e6262c21454610',
    'scripts/public-api-policy.json':
      'afce08967f29c9a5d09fc9e3d3b2381131b6d5b265aebba351042fe146cb902d',
  },
};

// Original whitespace layout for each transfer part.
const originalLayouts = {
  'part-01.txt':
    '3VfriishDBYRERmGUspyKKUs+/7v6MndRKeH/X2y2xlvibl8iU4aaSSgkfxbBo3GOjmSWzS29RuntXQfEZcyUSlFXgvBWJVmbUC991ZnvxMdSPiyucCxMbTZYO7zPI+uY9VtnnKwOBo77G/p+r+FPfC4TqM/7ZE/6J9+SX/rvkP9B5r6qMxgXGl7oe/UcmceW3u3/SrqzsTVhx+cMCKvYmQOb3uvU160lwEoIirZiPBQ8VcQYpXelQZwmYCPH5n4iaMf/UCkHIIsmio6xQPcOc9bHCAefIZFJyL3vAkREHF+2qZG5UhLf5CugxUNPbK7osq9caoQ4c6oI+wJvzs+T51DjTAhJL84K0Qlh57EuAsqsVkHmXXFJesDG7XTlSwIB5oxMudyNQNOUhYtOMiJJ1qAroMltKvKxKA6JRgqrGYt5meXSDkl63gEhURbKxUqmxU0mYsZa60VilU7tMxg6G/3xxfSn+fr9Xr++XrcIQ53GYTRJ/x/PbDxhBXv9xsWwTJaiJYjP3egRU9mfrDE1/v75+fnG7lE2uv5estGs951ga2PE5noBswXVnLQrY2BGnxnL0VelSp8xLDwkrKFXIBcvPPIdabhkhEpAszNhZThJgGK8InqSP4BVNkbgn1y7AOcCPRlvgouUnAYTAJYlkp40Y9OVUt0JJesTuayYychEdadxq9eow81aWxZ4wXJpIsXBKGMVjsmqcHEiG0X2JhZrHkgSUaKpJAoq//d3sLC9co2xh1Pzm7CZdvirgpMGGWHFNGac+1U5WVNEBWzmy2pTu2kZUqjnTUioqcr/3UB8gxFcS5tiydFg3GJV+8zTYpPdX0S34II0fyDqqhN6d/1QbDu/y7yM+c/BtbHtnAoJKmme2iwd9HC6vRBPShdmGOSgv0i0TcsYbSkuYHywnt6kvss0qpEx7EcWPC7g78mdava1hPlTPSHO2vsTy3ZGH2oHL6guLsJmcegrHrnzXEJiXLwqnIGBVnSKFKnp4iPJ15OXlOn3nbe/QeHXTgufg/odgXl20TxKv8TrRePEFi9xlVHpVy1ueXmims3UAi6lt+2RqLq75kSe4GfJo6eEpmOpV1dV0oFJZUwr0BnGQJ3u4nz/slAg5WLPsX8g77QakSepqP7UAM36fFeJNmp2Cv6+QrP9wrmYXcVufhjIWjVJksZ2BpyReSB+dYTedhaKqHy7WkR0Cm9wPCHBV1kStjU09CpODdmk2UPun3Fj1VcpeVAxquaETcaRRxVt9qUEt+nZnC367opUVvVU99K7KwVWUFMmANdtQjxFiLKvlVKcfJL1RBVBtPA+iJlNVOXl2JLVGGMshFS3sqvyAACTH8B',
};
const originalPartHashes = {
  'part-01.txt': '2f690326295ad305dbd1caf10420c368a9749ca35c9336d29b71e54b76d32669',
};

const filesToDelete = [];

const inputDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.argv[2] ? resolve(process.argv[2]) : join(inputDir, 'restored-r4-to-r6');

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
    if (!Object.prototype.hasOwnProperty.call(expected, path) || seen.has(path)) {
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

  // Validate the single part and all paths before writing anything.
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
  if (files.size !== 57) {
    throw new Error(`Expected 57 distinct files, found ${files.size}.`);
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
