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
    ".github/copilot-instructions.md": "638aa4490caef0a800a00edfe448a3c796f9ed60e1d9ec1e95d99ca745adf9bb",
    "AGENTS.md": "0eb756c3495b0f1363d9eb9378ac93b511c495ca15754eeed8ca049594d4aeab",
    "apps/storybook/.storybook/direction-docs-container.tsx": "52b8d07657f939264db388d920daf2117f205eb0ec16546dcf5970da39dd9ce8",
    "apps/storybook/.storybook/main.ts": "534cfcf0c98dc669780bc662077744cffea874c4caf71253e4a85bfe3dbdd6cf",
    "apps/storybook/.storybook/preview.tsx": "9ab44c6966330180e65f5ac3f6ecd6bcf462485f321de71060af3c907cba3f53",
    "apps/storybook/.storybook/storybook.css": "f9b65e3f82ef224045612561b317c9e7ff18a1a1fd31eaad8eda0c251bbc46b0"
  },
  "part-02.txt": {
    "apps/storybook/src/accordion/accordion-docs.tsx": "f7b310f3de0cb77f67684e53e113b38ad25d10532b8a424c1591dc08f79111f8",
    "apps/storybook/src/autocomplete/autocomplete-docs.tsx": "66c9f7a6e28b35d108ef8a602d17f2fd90f15ef58abc887629f82030d3059e64",
    "apps/storybook/src/avatar/avatar-docs.tsx": "acb3d269ed11a07beca456d76de0724f7c3bf7071d78f996d9db6eb2e08a13f1",
    "apps/storybook/src/badge/badge-docs.tsx": "e27297d3b9174ce61a91725ccca33e8485d335b4f15b826c5e9d16e266170809",
    "apps/storybook/src/button/button-docs.tsx": "3745f6aaf8230c0b5b0c26e94655905a0b701255de40cda6d8f9c0cc6586df99",
    "apps/storybook/src/button/button.mdx": "34779ffc6a43a5b9ae39e5f6133563fb90234097e16ed1afcbda320749717cf7"
  },
  "part-03.txt": {
    "apps/storybook/src/button/button.stories.tsx": "4a4e12a884df0bbf74433586e713aeb7cddff420a955766d0ae03a84ce3fbe59",
    "apps/storybook/src/card/card-docs.tsx": "c9e661a570a0133e8a11ac7424afe8323044a7de812a0eae3d6d0326e1e126d5",
    "apps/storybook/src/checkbox/checkbox-docs.tsx": "5363ab631954da0af5f80825c594eed689fd220e19ed5729eac8c1ce721e1c69",
    "apps/storybook/src/data-table/data-table-docs.tsx": "9a9043aaac4575d986d5dc3f5959cb513cf134c0b595b92768d1bd11338a5031",
    "apps/storybook/src/data-table/data-table.stories.tsx": "7843de3081cf4a312c1e04ed67d3b23daa210bbfd84673960225cf90539abefc",
    "apps/storybook/src/dialog/dialog-docs.tsx": "e9af15492967a75e3c77d42d7313e3b44bafa8a9df320e9a107262cc82e291ec"
  },
  "part-04.txt": {
    "apps/storybook/src/dialog/dialog.stories.tsx": "272a21737bd40862147154f2693f954dce2c91d78aca76461abdfe110ef08ad1",
    "apps/storybook/src/disclosure/disclosure-docs.tsx": "befec56f68207a9a75752bccbac68d03135fe6eaf75eebc07d1ffeab10f620f7",
    "apps/storybook/src/drawer/drawer-docs.tsx": "1679390a00f0f3db8f7753b1087b26343e84d0b82d4dd85696ff527605e25d09",
    "apps/storybook/src/drawer/drawer.stories.tsx": "6ee4957567670b8fff65886f66101ab91562d4cdbdff0a9ead7b56ee7658b917",
    "apps/storybook/src/getting-started/getting-started.mdx": "c474bb843feb1b3c3632abf8dfb25e9c2accddb0c0b00d8a845d22438f70c290",
    "apps/storybook/src/header/header-docs.tsx": "e729ac4256d28f50350d88b36350d02348aa8fb10220fee3f40d8139ec302fd5"
  },
  "part-05.txt": {
    "apps/storybook/src/header/header.stories.tsx": "4232de5ec3ad93e224c15a29161b4659976c7ab4c63b100a484fd398401f3b31",
    "apps/storybook/src/icon-button/icon-button-docs.tsx": "264b51ad723b1555c3bacdc8996f6b67f27e091042df7adecd32300c6adaf8bc",
    "apps/storybook/src/illustration/illustration-docs.tsx": "4570784e7a9e5926b8f2afc6b80166878453d91f2b32687b14cf09a274aaff41",
    "apps/storybook/src/illustration/illustration.stories.tsx": "5c0da28eecfda5bb937c73d7fd3465018117af26eeab904117150d808082fb52",
    "apps/storybook/src/input/input-docs.tsx": "507811d5472b9fb9423c87346701a44695bd04e77d6eb4edd99926c0aba12f0c",
    "apps/storybook/src/list-item/list-item-docs.tsx": "bebdf28af875e3ce7aab0fa2f19c4d6c0c5386ef774d1c4747b49ab74418b145"
  },
  "part-06.txt": {
    "apps/storybook/src/list/list-docs.tsx": "f162c13c062887aea93a717846f3745fdcb8517c2b651b86ebed0cb8b71fa4e7",
    "apps/storybook/src/loader/loader-docs.tsx": "3a9bb42f061c27d73167cf1977aaabfa629de523e1f46670e3a9f8ca0b8391dc",
    "apps/storybook/src/logo/logo-docs.tsx": "658027a341c0e74aa03b446e235ba29d78ce40783d8b760cc2d52a9115b28609",
    "apps/storybook/src/logo/logo.stories.tsx": "e91b3a8f482da7002f7f5c28cb58afe73204d15c79223da9e3f26e568e0cea64",
    "apps/storybook/src/menu/menu-docs.tsx": "6a2cbb7958d52bb4aa34eed97ecfe85a5262530b779cccc0ecee0c7e74bb9e08",
    "apps/storybook/src/nav-item/nav-item-docs.tsx": "045e8ba6dac4f652cb0bc9c04232a9ed9ef4dddf622958203b91082381416c0c"
  },
  "part-07.txt": {
    "apps/storybook/src/nested-list/nested-list-docs.tsx": "5bd6bea98374ad8ffd61eb8eb7692d096f0361689fea75d0bbe858aa4cc9b08d",
    "apps/storybook/src/pagination/pagination.mdx": "0256184a1f6c3896b4923dc0bf69775155d7b020c2297a137981b441cabef901",
    "apps/storybook/src/pagination/pagination.stories.tsx": "605069aec7eaeb8accdc7b5e96e4b474d9aeeb807b8fe14369202aa76aa31f9c",
    "apps/storybook/src/radio-group/radio-group-docs.tsx": "4a0b53f4ed343deeb9e8df6b799b8142433231231eadc85657fa4fb3a70cbd52",
    "apps/storybook/src/radio/radio-docs.tsx": "c16ea24f4da8cd39591b31960df72a616744eb0d11636a17ea61180f4b089bab",
    "apps/storybook/src/search-field/search-field-docs.tsx": "5a673193460168ba5218a9c18771ea9246f483b5c73ef6842f7782061fd5d627"
  },
  "part-08.txt": {
    "apps/storybook/src/select/select-docs.tsx": "089767c2acdb0c2dbbb5564bcd0c1ad8e211f2033223c70eb811a17929bffaf9",
    "apps/storybook/src/shared/component-docs.tsx": "8d8b121a067132c697d33a597e90674f628ea573c6bc739b782bfe0cd40c6478",
    "apps/storybook/src/sidebar/sidebar-docs.tsx": "63222e0e40934198254ded33650ad494ef59553f3046406d9e0cd504deaeed79",
    "apps/storybook/src/skeleton/skeleton-docs.tsx": "562dc57d5d72af8db1c11105c34afcc8cb402bf5b57de29de2aeef0edd89fe27",
    "apps/storybook/src/switch/switch-docs.tsx": "6ccd98ed7e5c7caf35d29322d832f114f877dd06932e858796de1a6eb371e1ec",
    "apps/storybook/src/tab/tab-docs.tsx": "ca473c605e8409fb506b05e47794c647166c17853924e86e3dae98cd7639202b"
  },
  "part-09.txt": {
    "apps/storybook/src/table-cell-content/table-cell-content-docs.tsx": "ad2d24aa2706324e046403e62d8a8fee79a14698c733e3bc62c126450c6a2738",
    "apps/storybook/src/table-toolbar/table-toolbar.mdx": "2332472865ab3dc4b5c24bf6d4327f8f5c94d34d59443695799a14096dac026e",
    "apps/storybook/src/table-toolbar/table-toolbar.stories.tsx": "ca73facd6d6756b756aa47c04614e96fdd19740907644fd354fb7443e897539a",
    "apps/storybook/src/tabs/tabs-docs.tsx": "df3057fc0082f1188be607164819f0fb262f328c3e7e09eb727eebd0ac592865",
    "apps/storybook/src/testing/documentation-policy.test.ts": "5cfbb18d5201d73c01ef6c915f206f4e4ff9f030d612c0e0fc2ff18eacbe9cb9",
    "apps/storybook/src/text-field/text-field-docs.tsx": "bc665c77b70fd8571fa18a8a91cab37b1ae83ba03114f709efce7ab064d2fd24"
  },
  "part-10.txt": {
    "apps/storybook/src/tooltip/tooltip-docs.tsx": "47305404005bef41ef35d8078f958c282367dd9da42db39402dd83c2b4ba7198",
    "apps/storybook/src/typography/typography.stories.tsx": "43be7511a72685b230cd5de7848b4e06ab78573d92ab91c1053bfae2e8fa58f7",
    "docs/component-architecture.md": "db9ebc4b28741db2ed778fcfe56c278e2ec96e44898fb0bc1b8df5695a03404d",
    "docs/input.md": "a6893338643b36cf1dd94dfa7bd149ac4ee6b07d6f77757a10f736ad9b3105c0",
    "docs/skills-copy/change-verification/SKILL.md": "72cf2af7b13d2329e468c40e7abc2f85d653bbfd2c35b8d5f1523623f91094d2",
    "docs/skills-copy/component-workflow/SKILL.md": "44a7e029d4e377edf2e62d74602cd7177f161964c3a731e65662d0bbfd25da73"
  }
};

// Original whitespace layout for each transfer part.
const originalLayouts = {
  "part-01.txt": "fVKLDsMgCCQXYhb//38ZBbQgbqRWwONxKAkJqcjzmRaS/WYIJYgcaOqRtGNWJiGsBfAYoRFErc+cg4VV3ByMiIWhPy7qBtUu7HTaiSbVyNAUPd0NzToeYatjYgW8N9TOsPdXMdWRFPs6DxLbQTjz3FAoRWudpByAUgUpaSzqrkKi5cqAjPvdUW2OLiTPqoV+xrYhIZFr23XG///VQCPpJnPKXozKsoyz3M7litt8rZI+bfgDt7V8/P5ibZi/70Ce9e/U6Qs=",
  "part-02.txt": "hVCLCsAgCBSJkAiJ/v9fnWdbq20wSfN1l0lGRi5GnHLOrlKqtqZaizunJ0jDJqboB4o5DA+daKC0aY2ru6x+fxTACYyTy4v/ohTMVMaRPZ6z/YPlg+njT9t3LLaBXjvBS3DnsKJZCW+ZTO4nbC4u+HNC/gA=",
  "part-03.txt": "lVIJDsQgCCSEGGOa/v+3LgyHukfSpcEOjiCHNGkSmU5iF0MiwiytNYEAuGUrG2cn3Alr+OtuIQuC0IRTUPir9jG6RaLt+uCUuu77Ci3ghnl18EC9wd6DzRXKCGWmfgVPABSOnHL2A5S3gf/9o7gwNJ1WzGF83QzrSIxRXHZXK/BR1JzWmJ4vb2PM6X+ktRKp5nh1e3K1WnSdTtdRqYwr5rO7pdrhvMAGJ5w1qXdWuId1kfM+WV3rLXE+xY3+ST14qS8=",
  "part-04.txt": "fVABCoAwCBQRGSP6/29Nb2pRNDFjnbe7i4yMooy4i3qK+KM6Vs3jPLzn0KHCtBYEO4KzAGBAQJybEOMiL0kqeLxOVg7Qgi11uemKXqE5l7B/jdmk9NmkN/7MRZtUn0yZ6i9XZappkLLyMsJpNP5ARr/fG/Pl/gI=",
  "part-05.txt": "bY+NCsAgCIRFJCQiIvb+r+r0+lkbk7Ltjq5PMjKKMmLm2ZklpaTqTZhCYhy+Jalr859FZH26I1tcxYR0Qy5WBEuyCNdcasmfpv8e5JwDaYW+E+E+pg0kEGxmOWkw66aJV2pt/Yrq/eqtFijjeHE1r40ULiCdDQSgHDtqqHE364NuB/accYTOYY9pbg==",
  "part-06.txt": "bU4BCgAhCJMQERH//1tvWlTcnbTIbc4oKYmAwSICqJniMah5yikpSHDLpl3lPlyN9rRHhPdVQfrK+1+DDBRz9bUNAtpLm1iz3z+eVLd99DY+",
  "part-07.txt": "dVABCsQgDJNSRIYU8f9/9ZrUut24K66rtYkxZZVVPFYR4dJaq3/t6mZjzjmsX6jPpuEQWQWwWIAHWEX0hJCu6u6z9n8A81rGo0JB7IPosIJMQdgYLoRiQOn8jQw+XXBPUPEedOse+xIYSvIBP12wdIDV+/mBPfMY7Ns62JVb5ujeLnYbHv9ZX1ooot8pSRLuXgTBBw==",
  "part-08.txt": "bVCBCkMhCBQJEZGI/f+/Ni9drbdFHlfWnUqTJhEBmblwRRORCDXz3rsDxivWKH5fmcp6ayCNoZhifClP6KqqTDyqk2z+YdzaTpuHeGAfY7mGQenTT7Go4PhXW6Ehex/XKhb9weDKZueQc8utqaxPi3KoMflX5Ex0XZv+Ke1M2Ds8EsaDXz/f",
  "part-09.txt": "fVABCsQwCBMpIqWUsv//1TOx2902OGld2sWkKiEhIsiqXM3McnvvY845kNaxCtxPBN3JxacphGpBrsSaasvQEt4XxaQxiPWfYW4XJjB3qKMkJVwZApKytgRsM1gKH5Zvl/jpKh++8Gx290DVyreTczCU4oAynReRmsybGzebEj0yrmH9x2U+XgP9AA==",
  "part-10.txt": "XVALCgUhCBSJkJCI6P5X7Y2Wsb52Z/1Noy5t2kQAMx+UWisgUgXf1uDUwkaxulHswnX40M1Iq6W8pATB6oIDTag4FVXoqpoVb9G0jznnmMNN1yYnrdrPUaegvNYyXqagqlBsEpNuOntRuDf8BOJPRJiqsL8OCuyncbf3reKnvSYp2rnnX+JO9xTzzSTxlL9j5H5I/AA="
};
const originalPartHashes = {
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

  // Validate all ten parts and all paths before writing anything.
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
