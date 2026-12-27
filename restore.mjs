#!/usr/bin/env node
// Menora UI: transfer only the opt-in fullWidth Tabs change.
// Run from the workspace root: node restore.mjs --check; node restore.mjs
// No dependencies, network, staging, commits, deletes or package installation.
import { existsSync, lstatSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { dirname, relative, resolve } from 'node:path';

const changes = [
  {
    "path": "packages/contracts/src/tabs/tabs.contract.ts",
    "hunks": [
      {
        "before": "  activationMode?: TabsActivationMode;\n  dir?: 'ltr' | 'rtl';\n  keepMounted?: boolean;\n}\n",
        "after": "  activationMode?: TabsActivationMode;\n  dir?: 'ltr' | 'rtl';\n  keepMounted?: boolean;\n  /** Distribute horizontal tabs equally, wrapping labels before scrolling. */\n  fullWidth?: boolean;\n}\n"
      }
    ]
  },
  {
    "path": "packages/behaviors/src/tabs/tabs.behavior.ts",
    "hunks": [
      {
        "before": "  orientation: tabDefaults.orientation,\n  activationMode: 'automatic',\n  keepMounted: false,\n} as const satisfies Required<\n  Pick<TabsProps, 'variant' | 'size' | 'orientation' | 'activationMode' | 'keepMounted'>\n>;\nexport function selectedTabValue(items: readonly TabsItem[], value: string | undefined) {\n  return (\n",
        "after": "  orientation: tabDefaults.orientation,\n  activationMode: 'automatic',\n  keepMounted: false,\n  fullWidth: false,\n} as const satisfies Required<\n  Pick<\n    TabsProps,\n    'variant' | 'size' | 'orientation' | 'activationMode' | 'keepMounted' | 'fullWidth'\n  >\n>;\nexport function selectedTabValue(items: readonly TabsItem[], value: string | undefined) {\n  return (\n"
      }
    ]
  },
  {
    "path": "packages/behaviors/src/tabs/tabs.behavior.test.ts",
    "hunks": [
      {
        "before": "import { it, expect } from 'vitest';\nimport { nextTabFocus, selectedTabValue } from './tabs.behavior';\nit('resolves direction-specific focus and skips disabled selection', () => {\n  expect(nextTabFocus(['a', 'b'], 'a', 'ArrowLeft', 'horizontal', true)).toBe('b');\n  expect(nextTabFocus(['a', 'b'], 'b', 'ArrowDown', 'vertical', false)).toBe('a');\n",
        "after": "import { it, expect } from 'vitest';\nimport { nextTabFocus, selectedTabValue, tabsDefaults } from './tabs.behavior';\nit('preserves the scrolling layout by default', () => {\n  expect(tabsDefaults.fullWidth).toBe(false);\n});\nit('resolves direction-specific focus and skips disabled selection', () => {\n  expect(nextTabFocus(['a', 'b'], 'a', 'ArrowLeft', 'horizontal', true)).toBe('b');\n  expect(nextTabFocus(['a', 'b'], 'b', 'ArrowDown', 'vertical', false)).toBe('a');\n"
      }
    ]
  },
  {
    "path": "packages/styles/src/tabs/tabs.styles.ts",
    "hunks": [
      {
        "before": "    padding: Space1,\n    overflowX: 'auto',\n    scrollbarWidth: 'thin',\n  },\n  '&[data-variant=\"underline\"] [role=\"tablist\"]': {\n    borderBlockEnd: `1px solid ${ColorBorderSubtle}`,\n",
        "after": "    padding: Space1,\n    overflowX: 'auto',\n    scrollbarWidth: 'thin',\n  },\n  '&[data-orientation=\"horizontal\"][data-full-width=\"true\"] [role=\"tablist\"] > [role=\"tab\"]': {\n    flex: '1 1 0%',\n    // Preserve a readable target; the tablist scrolls when the minimum widths no longer fit.\n    minInlineSize: '6rem',\n    whiteSpace: 'normal',\n    textAlign: 'center',\n    '& > [data-tab-label]': {\n      minInlineSize: 0,\n      overflowWrap: 'anywhere',\n    },\n  },\n  '&[data-variant=\"underline\"] [role=\"tablist\"]': {\n    borderBlockEnd: `1px solid ${ColorBorderSubtle}`,\n"
      }
    ]
  },
  {
    "path": "packages/components/src/tabs/tabs.tsx",
    "hunks": [
      {
        "before": "  activationMode = tabsDefaults.activationMode,\n  dir,\n  keepMounted = tabsDefaults.keepMounted,\n}: TabsProps) {\n  const id = useId();\n  const [internalValue, setInternalValue] = useState(defaultValue);\n",
        "after": "  activationMode = tabsDefaults.activationMode,\n  dir,\n  keepMounted = tabsDefaults.keepMounted,\n  fullWidth = tabsDefaults.fullWidth,\n}: TabsProps) {\n  const id = useId();\n  const [internalValue, setInternalValue] = useState(defaultValue);\n"
      },
      {
        "before": "    if (activationMode === 'automatic') select(next);\n  };\n  return (\n    <Root dir={dir} data-orientation={orientation} data-variant={variant}>\n      <div\n        role=\"tablist\"\n        aria-label={label}\n",
        "after": "    if (activationMode === 'automatic') select(next);\n  };\n  return (\n    <Root\n      dir={dir}\n      data-orientation={orientation}\n      data-variant={variant}\n      data-full-width={fullWidth}\n    >\n      <div\n        role=\"tablist\"\n        aria-label={label}\n"
      }
    ]
  },
  {
    "path": "packages/components/src/tab/tab.tsx",
    "hunks": [
      {
        "before": "          {icon}\n        </span>\n      )}\n      <span>{children}</span>\n      {count != null && <Badge tone={selected ? 'primary' : 'neutral'}>{count}</Badge>}\n    </TabRoot>\n  );\n",
        "after": "          {icon}\n        </span>\n      )}\n      <span data-tab-label>{children}</span>\n      {count != null && <Badge tone={selected ? 'primary' : 'neutral'}>{count}</Badge>}\n    </TabRoot>\n  );\n"
      }
    ]
  },
  {
    "path": "legacy/components/src/tabs/tabs.tsx",
    "hunks": [
      {
        "before": "  activationMode = tabsDefaults.activationMode,\n  dir,\n  keepMounted = tabsDefaults.keepMounted,\n}: TabsProps) {\n  const classes = useStyles();\n  const { id, ref } = useClientId('tabs');\n",
        "after": "  activationMode = tabsDefaults.activationMode,\n  dir,\n  keepMounted = tabsDefaults.keepMounted,\n  fullWidth = tabsDefaults.fullWidth,\n}: TabsProps) {\n  const classes = useStyles();\n  const { id, ref } = useClientId('tabs');\n"
      },
      {
        "before": "      dir={dir}\n      data-orientation={orientation}\n      data-variant={variant}\n    >\n      <div\n        role=\"tablist\"\n",
        "after": "      dir={dir}\n      data-orientation={orientation}\n      data-variant={variant}\n      data-full-width={fullWidth}\n    >\n      <div\n        role=\"tablist\"\n"
      }
    ]
  },
  {
    "path": "legacy/components/src/tab/tab.tsx",
    "hunks": [
      {
        "before": "          {icon}\n        </span>\n      )}\n      <span>{children}</span>\n      {count != null && <Badge tone={selected ? 'primary' : 'neutral'}>{count}</Badge>}\n    </button>\n  );\n",
        "after": "          {icon}\n        </span>\n      )}\n      <span data-tab-label>{children}</span>\n      {count != null && <Badge tone={selected ? 'primary' : 'neutral'}>{count}</Badge>}\n    </button>\n  );\n"
      }
    ]
  },
  {
    "path": "packages/components/src/tabs/tabs.test.tsx",
    "hunks": [
      {
        "before": "  render(<Tabs label=\"Sections\" items={items} dir=\"ltr\" />);\n  const first = screen.getByRole('tab', { name: 'First' });\n  const last = screen.getByRole('tab', { name: 'Last' });\n  first.focus();\n  fireEvent.keyDown(first, { key: 'ArrowRight' });\n  expect(last).toHaveFocus();\n",
        "after": "  render(<Tabs label=\"Sections\" items={items} dir=\"ltr\" />);\n  const first = screen.getByRole('tab', { name: 'First' });\n  const last = screen.getByRole('tab', { name: 'Last' });\n  expect(screen.getByRole('tablist').parentElement).toHaveAttribute('data-full-width', 'false');\n  first.focus();\n  fireEvent.keyDown(first, { key: 'ArrowRight' });\n  expect(last).toHaveFocus();\n"
      },
      {
        "before": "      label=\"Sections\"\n      items={items}\n      dir=\"rtl\"\n      activationMode=\"manual\"\n      onValueChange={change}\n    />,\n",
        "after": "      label=\"Sections\"\n      items={items}\n      dir=\"rtl\"\n      fullWidth\n      activationMode=\"manual\"\n      onValueChange={change}\n    />,\n"
      },
      {
        "before": "  fireEvent.keyDown(first, { key: 'ArrowLeft' });\n  expect(last).toHaveFocus();\n  expect(first).toHaveAttribute('aria-selected', 'true');\n  expect(change).not.toHaveBeenCalled();\n  fireEvent.click(last);\n  expect(change).toHaveBeenCalledWith('last');\n",
        "after": "  fireEvent.keyDown(first, { key: 'ArrowLeft' });\n  expect(last).toHaveFocus();\n  expect(first).toHaveAttribute('aria-selected', 'true');\n  expect(screen.getByRole('tablist').parentElement).toHaveAttribute('data-full-width', 'true');\n  expect(change).not.toHaveBeenCalled();\n  fireEvent.click(last);\n  expect(change).toHaveBeenCalledWith('last');\n"
      }
    ]
  },
  {
    "path": "legacy/components/src/tabs/tabs.test.tsx",
    "hunks": [
      {
        "before": "it('renders a selected tab and excludes inactive content on the server', () => {\n  const markup = renderToString(<Tabs label=\"Sections\" items={items} dir=\"rtl\" />);\n  expect(markup).toContain('role=\"tablist\"');\n  expect(markup).toContain('aria-label=\"Sections\"');\n  expect(markup).toContain('dir=\"rtl\"');\n  expect(markup.match(/aria-selected=\"true\"/g)).toHaveLength(1);\n",
        "after": "it('renders a selected tab and excludes inactive content on the server', () => {\n  const markup = renderToString(<Tabs label=\"Sections\" items={items} dir=\"rtl\" />);\n  expect(markup).toContain('role=\"tablist\"');\n  expect(markup).toContain('data-full-width=\"false\"');\n  expect(markup).toContain('aria-label=\"Sections\"');\n  expect(markup).toContain('dir=\"rtl\"');\n  expect(markup.match(/aria-selected=\"true\"/g)).toHaveLength(1);\n"
      },
      {
        "before": "  expect(markup).toContain('First panel');\n  expect(markup).toContain('Last panel');\n});\n",
        "after": "  expect(markup).toContain('First panel');\n  expect(markup).toContain('Last panel');\n});\n\nit('opts into full width without changing selection or panel semantics', () => {\n  const markup = renderToString(<Tabs label=\"Sections\" items={items} fullWidth />);\n  expect(markup).toContain('data-full-width=\"true\"');\n  expect(markup.match(/aria-selected=\"true\"/g)).toHaveLength(1);\n  expect(markup).toContain('First panel');\n});\n"
      }
    ]
  },
  {
    "path": "apps/storybook/src/tabs/tabs.stories.tsx",
    "hunks": [
      {
        "before": "import { Tabs, type TabsProps } from '@menora-ui/components';\nimport { expect, userEvent, within } from 'storybook/test';\nimport preview from '../../.storybook/preview';\n\nconst meta = preview.meta({\n  title: 'Molecules/Tabs',\n",
        "after": "import { Tabs, type TabsProps } from '@menora-ui/components';\nimport { expect, userEvent, within } from 'storybook/test';\nimport preview from '../../.storybook/preview';\nimport { defaultSummary } from '../story-control';\n\nconst meta = preview.meta({\n  title: 'Molecules/Tabs',\n"
      },
      {
        "before": "    size: 'medium',\n    orientation: 'horizontal',\n    activationMode: 'automatic',\n  },\n  argTypes: {\n    label: { control: 'text' },\n",
        "after": "    size: 'medium',\n    orientation: 'horizontal',\n    activationMode: 'automatic',\n    fullWidth: false,\n  },\n  argTypes: {\n    label: { control: 'text' },\n"
      },
      {
        "before": "    orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] },\n    activationMode: { control: 'inline-radio', options: ['automatic', 'manual'] },\n    keepMounted: { control: 'boolean' },\n    items: { control: false },\n    value: { control: false },\n  },\n",
        "after": "    orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] },\n    activationMode: { control: 'inline-radio', options: ['automatic', 'manual'] },\n    keepMounted: { control: 'boolean' },\n    fullWidth: {\n      control: 'boolean',\n      description: 'Equal-width horizontal tabs with wrapping labels and scroll fallback.',\n      table: defaultSummary(false),\n    },\n    items: { control: false },\n    value: { control: false },\n  },\n"
      },
      {
        "before": "    await expect(tab).toHaveFocus();\n  },\n});\n",
        "after": "    await expect(tab).toHaveFocus();\n  },\n});\n\nconst longLabelItems = [\n  { value: 'one', label: 'Overview', content: 'Overview content' },\n  { value: 'two', label: 'Detailed contribution history', content: 'Contribution history' },\n  { value: 'three', label: 'Documents and certificates', content: 'Documents' },\n  { value: 'four', label: 'Payments', content: 'Payment history' },\n];\n\nexport const FullWidthInteraction = meta.story({\n  name: 'Full width and overflow fallback',\n  tags: ['dev', '!autodocs'],\n  render: () => (\n    <>\n      <div style={{ inlineSize: '480px', maxInlineSize: '100%' }}>\n        <Tabs label=\"Full width sections\" items={longLabelItems} fullWidth />\n      </div>\n      <div style={{ inlineSize: '240px', maxInlineSize: '100%' }}>\n        <Tabs label=\"Narrow sections\" items={longLabelItems} fullWidth />\n      </div>\n    </>\n  ),\n  play: async ({ canvasElement }) => {\n    const canvas = within(canvasElement);\n    const wide = canvas.getByRole('tablist', { name: 'Full width sections' });\n    const narrow = canvas.getByRole('tablist', { name: 'Narrow sections' });\n    const tabs = within(wide).getAllByRole('tab');\n    const first = within(wide).getByRole('tab', { name: 'Overview' });\n    const second = within(wide).getByRole('tab', { name: 'Detailed contribution history' });\n    await expect(wide.scrollWidth).toBeLessThanOrEqual(wide.clientWidth + 1);\n    await expect(narrow.scrollWidth).toBeGreaterThan(narrow.clientWidth);\n    for (const tab of tabs) {\n      await expect(\n        Math.abs(tab.getBoundingClientRect().width - first.getBoundingClientRect().width),\n      ).toBeLessThan(1);\n      await expect(tab.getBoundingClientRect().height).toBe(first.getBoundingClientRect().height);\n    }\n    const label = within(second).getByText('Detailed contribution history');\n    await expect(label.getBoundingClientRect().height).toBeGreaterThan(\n      parseFloat(getComputedStyle(label).lineHeight),\n    );\n    first.focus();\n    await userEvent.keyboard(\n      getComputedStyle(first).direction === 'rtl' ? '{ArrowLeft}' : '{ArrowRight}',\n    );\n    await expect(second).toHaveFocus();\n    await expect(second).toHaveAttribute('aria-selected', 'true');\n  },\n});\n"
      }
    ]
  },
  {
    "path": "apps/storybook/src/tabs/tabs-docs.tsx",
    "hunks": [
      {
        "before": "          </Example>\n        </div>\n      </DocsSection>\n      <DocsSection title=\"Usage\">\n        <p>\n          Provide accessible tablist label, unique values and each tab panel. Use manual activation\n          for expensive or delayed content. KeepMounted preserves panel state.\n        </p>\n      </DocsSection>\n      <DocsSection title=\"API\">{api}</DocsSection>\n",
        "after": "          </Example>\n        </div>\n      </DocsSection>\n      <DocsSection title=\"Full width\">\n        <Example label=\"Equal-width tabs with wrapping labels\">\n          <div style={{ maxInlineSize: '480px' }}>\n            <Tabs\n              label=\"Account sections\"\n              fullWidth\n              items={[\n                { value: 'one', label: 'Overview', content: 'Overview content' },\n                {\n                  value: 'two',\n                  label: 'Detailed contribution history',\n                  content: 'Contribution history',\n                },\n                { value: 'three', label: 'Documents and certificates', content: 'Documents' },\n                { value: 'four', label: 'Payments', content: 'Payment history' },\n              ]}\n            />\n          </div>\n        </Example>\n      </DocsSection>\n      <DocsSection title=\"Usage\">\n        <p>\n          Provide accessible tablist label, unique values and each tab panel. Use manual activation\n          for expensive or delayed content. KeepMounted preserves panel state. Use fullWidth for\n          equally sized horizontal tabs with wrapping labels; the tablist scrolls if its minimum\n          widths cannot fit. Vertical tabs are unchanged.\n        </p>\n      </DocsSection>\n      <DocsSection title=\"API\">{api}</DocsSection>\n"
      }
    ]
  },
  {
    "path": "apps/compat-mui5/check-ssr.mjs",
    "hunks": [
      {
        "before": "          }),\n          createElement(Tabs, {\n            label: 'Account sections',\n            items: [{ value: 'summary', label: 'Summary', content: 'Overview content' }],\n          }),\n        ),\n",
        "after": "          }),\n          createElement(Tabs, {\n            label: 'Account sections',\n            fullWidth: true,\n            items: [{ value: 'summary', label: 'Summary', content: 'Overview content' }],\n          }),\n        ),\n"
      },
      {
        "before": "    assert.ok(compositionHtml.includes('Search policies'));\n    assert.match(compositionHtml, /type=\"radio\"/);\n    assert.match(compositionHtml, /role=\"tablist\"/);\n    assert.match(compositionHtml, /role=\"tabpanel\"/);\n    assert.ok(compositionHtml.includes('Overview content'));\n    assert.match(compositionHtml, /aria-controls=\"coverage-panel\"/);\n",
        "after": "    assert.ok(compositionHtml.includes('Search policies'));\n    assert.match(compositionHtml, /type=\"radio\"/);\n    assert.match(compositionHtml, /role=\"tablist\"/);\n    assert.match(compositionHtml, /data-full-width=\"true\"/);\n    assert.match(compositionHtml, /min-inline-size:\\s*6rem/);\n    assert.match(compositionHtml, /role=\"tabpanel\"/);\n    assert.ok(compositionHtml.includes('Overview content'));\n    assert.match(compositionHtml, /aria-controls=\"coverage-panel\"/);\n"
      }
    ]
  },
  {
    "path": "scripts/check-legacy-runtime.mjs",
    "hunks": [
      {
        "before": "        h(\n          'div',\n          null,\n          h(Tabs, { items, label: 'Sections' }),\n          h(Card, { title: 'Policy', description: 'Details' }),\n          h(Divider),\n          h(Divider, { orientation: 'vertical', decorative: true }),\n",
        "after": "        h(\n          'div',\n          null,\n          h(Tabs, { items, label: 'Sections', fullWidth: true }),\n          h(Card, { title: 'Policy', description: 'Details' }),\n          h(Divider),\n          h(Divider, { orientation: 'vertical', decorative: true }),\n"
      },
      {
        "before": "    );\n    assert.ok(markup.includes(`dir=\"${direction}\"`));\n    assert.ok(markup.includes('role=\"tablist\"'));\n    assert.ok(markup.includes('Policy'));\n    assert.match(markup, /<hr\\b[^>]*aria-orientation=\"horizontal\"/);\n    assert.match(markup, /<hr\\b[^>]*aria-orientation=\"vertical\"[^>]*aria-hidden=\"true\"/);\n",
        "after": "    );\n    assert.ok(markup.includes(`dir=\"${direction}\"`));\n    assert.ok(markup.includes('role=\"tablist\"'));\n    assert.match(markup, /data-full-width=\"true\"/);\n    assert.ok(markup.includes('Policy'));\n    assert.match(markup, /<hr\\b[^>]*aria-orientation=\"horizontal\"/);\n    assert.match(markup, /<hr\\b[^>]*aria-orientation=\"vertical\"[^>]*aria-hidden=\"true\"/);\n"
      },
      {
        "before": "            h(Sidebar, { sections: [{ label: 'Account', items: navigationItems }] }),\n            h(DataTable, tableProps),\n            h(Accordion, { items: expansionItems, variant: 'plain' }),\n          ),\n          direction,\n        ),\n",
        "after": "            h(Sidebar, { sections: [{ label: 'Account', items: navigationItems }] }),\n            h(DataTable, tableProps),\n            h(Accordion, { items: expansionItems, variant: 'plain' }),\n            h(Tabs, { items, label: 'Sections', fullWidth: true }),\n          ),\n          direction,\n        ),\n"
      },
      {
        "before": "    assert.match(css, /inline-size:\\s*248px/);\n    assert.match(css, /inline-size:\\s*64px/);\n    assert.match(css, /data-table-frame/);\n    assert.match(css, /grid-template-rows:\\s*0fr/);\n    assert.match(css, /grid-template-rows:\\s*1fr/);\n    assert.match(css, /rotate3d\\(0,\\s*0,\\s*1,\\s*90deg\\)/);\n",
        "after": "    assert.match(css, /inline-size:\\s*248px/);\n    assert.match(css, /inline-size:\\s*64px/);\n    assert.match(css, /data-table-frame/);\n    assert.match(css, /data-full-width=\"true\"/);\n    assert.match(css, /min-inline-size:\\s*6rem/);\n    assert.match(css, /grid-template-rows:\\s*0fr/);\n    assert.match(css, /grid-template-rows:\\s*1fr/);\n    assert.match(css, /rotate3d\\(0,\\s*0,\\s*1,\\s*90deg\\)/);\n"
      },
      {
        "before": "        items,\n        label: 'Sections',\n        dir: 'rtl',\n        onValueChange: (value) => {\n          selected = value;\n        },\n      }),\n    );\n    const first = find('button[role=\"tab\"]');\n    act(() => {\n      first.focus();\n",
        "after": "        items,\n        label: 'Sections',\n        dir: 'rtl',\n        fullWidth: true,\n        onValueChange: (value) => {\n          selected = value;\n        },\n      }),\n    );\n    assert.equal(find('[role=\"tablist\"]').parentElement.getAttribute('data-full-width'), 'true');\n    const first = find('button[role=\"tab\"]');\n    act(() => {\n      first.focus();\n"
      }
    ]
  },
  {
    "path": ".changeset/tabs-full-width.md",
    "create": "---\n'@menora-ui/components': minor\n'@menora-ui/components-legacy': minor\n---\n\nAdd an opt-in fullWidth layout for horizontal Tabs that distributes available space evenly, wraps labels, and preserves scrolling when minimum widths cannot fit. Existing and vertical layouts remain unchanged.\n"
  }
];

const root = realpathSync(process.cwd());
const args = process.argv.slice(2);
const dryRun = args.length === 1 && args[0] === '--check';
const normalize = (value) => value.replace(/\r\n/g, '\n');

function occurrences(source, block) {
  const found = [];
  let offset = 0;
  while (offset <= source.length) {
    const index = source.indexOf(block, offset);
    if (index === -1) break;
    if (index === 0 || source[index - 1] === '\n') found.push(index);
    offset = index + Math.max(1, block.length);
  }
  return found;
}

function safeTarget(path) {
  const target = resolve(root, path);
  const parent = realpathSync(dirname(target));
  const rel = relative(root, parent);
  if (rel === '..' || rel.startsWith('..' + (process.platform === 'win32' ? '\\' : '/'))) {
    throw new Error('Target is outside the workspace: ' + path);
  }
  if (existsSync(target) && !lstatSync(target).isFile()) {
    throw new Error('Target must be a regular file: ' + path);
  }
  return target;
}

try {
  if (args.length && !dryRun) throw new Error('Usage: node restore.mjs [--check]');
  const manifest = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'));
  if (manifest.name !== '@menora-ui/workspace') {
    throw new Error('Run this script from the Menora UI workspace root.');
  }
  const plan = [];
  // Preflight every edit before writing any file. Preserve unrelated changes and line endings.
  for (const change of changes) {
    const target = safeTarget(change.path);
    const exists = existsSync(target);
    const original = exists ? readFileSync(target, 'utf8') : null;
    if ('create' in change) {
      if (original !== null && normalize(original) !== change.create) {
        throw new Error('New file already exists with different contents: ' + change.path);
      }
      plan.push({ target, path: change.path, original, output: original ?? change.create });
      continue;
    }
    if (original === null) throw new Error('Missing file: ' + change.path);
    const eol = original.includes('\r\n') ? '\r\n' : '\n';
    let output = normalize(original);
    for (const [index, hunk] of change.hunks.entries()) {
      const applied = occurrences(output, hunk.after);
      const pending = occurrences(output, hunk.before);
      if (applied.length === 1 && (pending.length === 0 || (pending.length === 1 && pending[0] >= applied[0] && pending[0] + hunk.before.length <= applied[0] + hunk.after.length))) continue;
      if (applied.length !== 0 || pending.length !== 1) {
        throw new Error('Conflicting or unexpected source at ' + change.path + ' (hunk ' + (index + 1) + '). No changes applied.');
      }
      const start = pending[0];
      output = output.slice(0, start) + hunk.after + output.slice(start + hunk.before.length);
    }
    plan.push({ target, path: change.path, original, output: eol === '\n' ? output : output.replace(/\n/g, eol) });
  }
  const pending = plan.filter((entry) => entry.original !== entry.output);
  for (const entry of plan) console.log((entry.original === entry.output ? 'ALREADY  ' : dryRun ? 'READY    ' : 'APPLY    ') + entry.path);
  if (!dryRun) {
    for (const entry of pending) {
      // Recheck before writing to avoid clobbering a file modified during preflight.
      if ((existsSync(entry.target) ? readFileSync(entry.target, 'utf8') : null) !== entry.original) {
        throw new Error('Source changed during preflight: ' + entry.path);
      }
    }
    for (const entry of pending) writeFileSync(entry.target, entry.output, { encoding: 'utf8', flag: entry.original === null ? 'wx' : 'w' });
  }
  console.log(dryRun ? 'Preflight passed: ' + pending.length + ' file(s) ready.' : 'Done: ' + pending.length + ' file(s) updated. Review git diff and run pnpm verify.');
} catch (error) {
  console.error('Restore stopped: ' + error.message);
  process.exitCode = 1;
}
