#!/usr/bin/env node
// Menora UI R6 -> R7: self-contained update, no additional files required.
// Run: node restore-all.mjs [new-output-directory]
// Creates a separate reviewed tree. Does not modify the project or install dependencies.
import { createHash } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const files = [
  {
    path: '.changeset/radio-group-orientation.md',
    sha256: '5ed5e887814b13e7eb0ceb36190f6260b0bcf131adbc3424f26f0c7217fd59c7',
    content:
      "---\n'@menora-ui/components': minor\n'@menora-ui/components-legacy': minor\n---\n\nAdd an optional horizontal RadioGroup layout with automatic wrapping in both renderers. The default remains vertical and native selection behavior is unchanged.\n",
  },
  {
    path: 'apps/storybook/src/radio-group/radio-group-docs.tsx',
    sha256: '344288d29ab96ba2d0b2ec207e590802461a67306a2d1d46523f032006d59230',
    content:
      'import { RadioGroup } from \'@menora-ui/components\';\nimport type { ReactNode } from \'react\';\n\nimport { DocsPage, DocsSection, Example } from \'../shared/component-docs\';\n\nconst options = [\n  { value: \'email\', label: \'Email\' },\n  { value: \'sms\', label: \'SMS\' },\n  { value: \'post\', label: \'Post\', disabled: true },\n];\n\nexport function RadioGroupDocumentation({\n  children,\n  api,\n}: {\n  children: ReactNode;\n  api: ReactNode;\n}) {\n  return (\n    <DocsPage\n      title="Radio group"\n      eyebrow="Molecule"\n      description="A labeled selection made by composing individual Menora Radio atoms."\n    >\n      <DocsSection title="Playground">{children}</DocsSection>\n      <DocsSection title="Orientation">\n        <div className="component-docs__strip" role="list" aria-label="Group orientations">\n          <Example label="Vertical">\n            <RadioGroup\n              id="radio-doc-vertical"\n              name="radio-doc-vertical"\n              label="Notification channel"\n              options={options}\n              defaultValue="email"\n            />\n          </Example>\n          <Example label="Horizontal">\n            <RadioGroup\n              id="radio-doc-horizontal"\n              name="radio-doc-horizontal"\n              label="Notification channel"\n              options={options}\n              defaultValue="email"\n              orientation="horizontal"\n            />\n          </Example>\n        </div>\n      </DocsSection>\n      <DocsSection title="States">\n        <div className="component-docs__strip" role="list" aria-label="Group states">\n          <Example label="No selection">\n            <RadioGroup\n              id="radio-doc-none"\n              name="radio-doc-none"\n              label="Notification channel"\n              options={options}\n            />\n          </Example>\n          <Example label="Disabled">\n            <RadioGroup\n              id="radio-doc-disabled"\n              name="radio-doc-disabled"\n              label="Notification channel"\n              options={options}\n              disabled\n              defaultValue="email"\n            />\n          </Example>\n        </div>\n      </DocsSection>\n      <DocsSection title="Usage">\n        <p>\n          Provide a stable unique id, a group name and distinct values for each option. Use\n          defaultValue for uncontrolled selection or value with onChange for controlled selection.\n          Horizontal choices wrap when space is limited.\n        </p>\n      </DocsSection>\n      <DocsSection title="API">{api}</DocsSection>\n    </DocsPage>\n  );\n}\n',
  },
  {
    path: 'apps/storybook/src/radio-group/radio-group.mdx',
    sha256: '1408a4777371e76d27ffc90048d87a6fc91ac1888959a8b4196da11f3223be4f',
    content:
      "import { ArgTypes, Canvas, Controls, Meta } from '@storybook/addon-docs/blocks';\n\nimport { RadioGroupDocumentation } from './radio-group-docs';\nimport * as RadioGroupStories from './radio-group.stories';\n\n<Meta of={RadioGroupStories} />\n\n<RadioGroupDocumentation api={<ArgTypes of={RadioGroupStories.Default} exclude={['key']} />}>\n  <div className=\"component-docs__workbench\">\n    <Canvas\n      layout=\"centered\"\n      meta={RadioGroupStories}\n      of={RadioGroupStories.Default}\n      sourceState=\"hidden\"\n    />\n    <Controls\n      of={RadioGroupStories.Default}\n      include={['label', 'defaultValue', 'orientation', 'disabled', 'required']}\n    />\n  </div>\n</RadioGroupDocumentation>\n",
  },
  {
    path: 'apps/storybook/src/radio-group/radio-group.stories.tsx',
    sha256: '8a30683ea2e4775d1d5157578169458155fd36e18b4bec37db23ea1a1faff010',
    content:
      "import { RadioGroup, type RadioGroupProps } from '@menora-ui/components';\nimport { expect, fn, userEvent, within } from 'storybook/test';\n\nimport preview from '../../.storybook/preview';\n\nconst options = [\n  { value: 'email', label: 'Email', description: 'Receive messages by email.' },\n  { value: 'sms', label: 'SMS', description: 'Receive a text message.' },\n  { value: 'post', label: 'Post', disabled: true },\n] satisfies RadioGroupProps['options'];\n\nconst meta = preview.meta({\n  title: 'Molecules/RadioGroup',\n  component: RadioGroup,\n  parameters: { layout: 'centered' },\n  args: {\n    id: 'radio-preview',\n    name: 'radio-preview',\n    label: 'Delivery preference',\n    options,\n    disabled: false,\n    required: false,\n    orientation: 'vertical',\n    defaultValue: 'email',\n    onChange: fn(),\n  },\n  argTypes: {\n    label: { control: 'text' },\n    options: { control: false },\n    defaultValue: { control: 'inline-radio', options: ['email', 'sms'] },\n    value: { control: false },\n    disabled: { control: 'boolean' },\n    required: { control: 'boolean' },\n    orientation: { control: 'inline-radio', options: ['vertical', 'horizontal'] },\n    onChange: { control: false },\n  },\n});\nexport const Default = meta.story({\n  tags: ['!dev'],\n  name: 'Radio group',\n  render: (args: RadioGroupProps) => <RadioGroup {...args} key={args.defaultValue} />,\n});\nexport const KeyboardInteraction = meta.story({\n  name: 'Native choice navigation',\n  tags: ['dev', '!autodocs'],\n  args: { onChange: fn(), defaultValue: 'email' },\n  play: async ({ canvasElement }) => {\n    const email = within(canvasElement).getByRole('radio', { name: 'Email' });\n    const sms = within(canvasElement).getByRole('radio', { name: 'SMS' });\n    await userEvent.click(sms);\n    await expect(sms).toBeChecked();\n    await expect(email).not.toBeChecked();\n    await userEvent.click(email);\n    await userEvent.keyboard('{ArrowDown}');\n    await expect(sms).toBeChecked();\n  },\n});\n",
  },
  {
    path: 'legacy/components/src/radio-group/radio-group.test.tsx',
    sha256: '0db333334153c0b481480ce5c3cf4c2ef8fcdad604f1529c44bdc8be2c0373df',
    content:
      "import { ServerStyleSheets } from '@material-ui/core/styles';\nimport { createElement, type ComponentProps } from 'react';\nimport { renderToStaticMarkup } from 'react-dom/server';\nimport { expect, it } from 'vitest';\n\nimport { RadioGroup } from './radio-group';\n\nit('renders a native fieldset, unique label associations and option descriptions during legacy SSR', () => {\n  const html = renderToStaticMarkup(\n    createElement<ComponentProps<typeof RadioGroup>>(RadioGroup, {\n      id: 'group',\n      name: 'group',\n      label: 'Delivery',\n      options: [{ value: 'email', label: 'Email', description: 'Email messages' }],\n    }),\n  );\n  expect(html).toContain('<fieldset');\n  expect(html).toContain('role=\"radiogroup\"');\n  expect(html).toContain('data-orientation=\"vertical\"');\n  expect(html).toContain('aria-labelledby=\"group-label\"');\n  expect(html).toContain('aria-describedby=\"group-option-0-description\"');\n});\n\nit('renders horizontal options with native group semantics and shared JSS wrapping', () => {\n  const sheets = new ServerStyleSheets();\n  const html = renderToStaticMarkup(\n    sheets.collect(\n      createElement<ComponentProps<typeof RadioGroup>>(RadioGroup, {\n        id: 'horizontal',\n        name: 'horizontal',\n        label: 'Delivery',\n        options: [{ value: 'email', label: 'Email' }],\n        orientation: 'horizontal',\n        dir: 'rtl',\n      }),\n    ),\n  );\n  expect(html).toContain('data-orientation=\"horizontal\"');\n  expect(html).toContain(\n    '<legend id=\"horizontal-label\">Delivery</legend><div data-radio-options=\"\">',\n  );\n  expect(html).toContain('name=\"horizontal\"');\n  const horizontalRule =\n    /\\[data-orientation=\"horizontal\"\\] \\[data-radio-options\\]\\s*\\{([^}]*)\\}/.exec(\n      sheets.toString(),\n    )?.[1];\n  expect(horizontalRule).toContain('flex-direction: row;');\n  expect(horizontalRule).toContain('flex-wrap: wrap;');\n});\n",
  },
  {
    path: 'legacy/components/src/radio-group/radio-group.tsx',
    sha256: '1002d1c707e574066a2b4afdaebd616805daa06c5b4adb2b85560fb9189ff8a9',
    content:
      "import { radioGroupDefaults } from '@menora-ui/behaviors';\nimport type { RadioGroupProps } from '@menora-ui/contracts';\nimport { getRadioGroupStyles } from '@menora-ui/styles';\nimport { makeStyles } from '@material-ui/core/styles';\nimport * as React from 'react';\n\nimport { Radio } from '../radio';\n\nexport type { RadioGroupOption, RadioGroupProps } from '@menora-ui/contracts';\n\nconst useRadioGroupStyles = makeStyles({ root: getRadioGroupStyles() });\n\nexport const RadioGroup = React.forwardRef<HTMLFieldSetElement, RadioGroupProps>(\n  function RadioGroup(\n    {\n      id,\n      name,\n      label,\n      options,\n      disabled = radioGroupDefaults.disabled,\n      required = radioGroupDefaults.required,\n      orientation = radioGroupDefaults.orientation,\n      dir,\n      className,\n      onChange,\n      value,\n      defaultValue,\n    },\n    ref,\n  ) {\n    const classes = useRadioGroupStyles();\n\n    const children = (\n      <>\n        <legend id={`${id}-label`}>{label}</legend>\n        <div data-radio-options=\"\">\n          {options.map((option, index) => {\n            const optionId = `${id}-option-${String(index)}`;\n            const optionDisabled = disabled || (option.disabled ?? false);\n\n            return (\n              <label\n                key={option.value}\n                data-radio-row=\"\"\n                {...(optionDisabled ? { 'data-disabled': '' } : {})}\n              >\n                <Radio\n                  {...(value === undefined\n                    ? {\n                        defaultChecked: defaultValue === option.value,\n                        ...(onChange === undefined ? {} : { onChange }),\n                      }\n                    : { checked: value === option.value, onChange: (event) => onChange?.(event) })}\n                  id={optionId}\n                  name={name}\n                  value={option.value}\n                  disabled={optionDisabled}\n                  required={required}\n                  aria-labelledby={`${optionId}-label`}\n                  {...(option.description === undefined\n                    ? {}\n                    : { 'aria-describedby': `${optionId}-description` })}\n                />\n                <span>\n                  <span id={`${optionId}-label`}>{option.label}</span>\n                  {option.description === undefined ? null : (\n                    <span id={`${optionId}-description`} data-radio-description=\"\">\n                      {option.description}\n                    </span>\n                  )}\n                </span>\n              </label>\n            );\n          })}\n        </div>\n      </>\n    );\n\n    return (\n      <fieldset\n        ref={ref}\n        id={id}\n        role=\"radiogroup\"\n        data-orientation={orientation}\n        aria-labelledby={`${id}-label`}\n        dir={dir}\n        disabled={disabled}\n        className={[classes.root, className].filter(Boolean).join(' ')}\n      >\n        {children}\n      </fieldset>\n    );\n  },\n);\n",
  },
  {
    path: 'packages/behaviors/src/radio-group/radio-group.behavior.ts',
    sha256: '41310e5bbd1f5c665197628c76790f2b94c460d7d765bfab8bd9309625fe6fe3',
    content:
      "import type { RadioGroupProps } from '@menora-ui/contracts';\n\nexport const radioGroupDefaults = {\n  disabled: false,\n  required: false,\n  orientation: 'vertical',\n} as const satisfies Required<Pick<RadioGroupProps, 'disabled' | 'required' | 'orientation'>>;\n",
  },
  {
    path: 'packages/components/src/radio-group/radio-group.test.tsx',
    sha256: '5c465617ba8d8bed50c1e7867c8d6aa7b0b586079021eeecc70dbface2eb0f65',
    content:
      "import { fireEvent, render, screen } from '@testing-library/react';\nimport { expect, it, vi } from 'vitest';\n\nimport { RadioGroup } from './radio-group';\n\nconst options = [\n  { value: 'email', label: 'Email', description: 'Use email' },\n  { value: 'sms', label: 'SMS' },\n  { value: 'post', label: 'Post', disabled: true },\n];\n\nit('renders a labeled, mutually exclusive native group with accessible descriptions', () => {\n  const onChange = vi.fn();\n  render(\n    <RadioGroup\n      id=\"delivery\"\n      name=\"delivery\"\n      label=\"Delivery preference\"\n      options={options}\n      defaultValue=\"email\"\n      onChange={onChange}\n    />,\n  );\n  expect(screen.getByRole('radiogroup', { name: 'Delivery preference' })).toHaveAttribute(\n    'data-orientation',\n    'vertical',\n  );\n  expect(screen.getByRole('radio', { name: 'Email' })).toHaveAccessibleDescription('Use email');\n  fireEvent.click(screen.getByRole('radio', { name: 'SMS' }));\n  expect(screen.getByRole('radio', { name: 'Email' })).not.toBeChecked();\n  expect(screen.getByRole('radio', { name: 'SMS' })).toBeChecked();\n  expect(screen.getByRole('radio', { name: 'Post' })).toBeDisabled();\n  expect(onChange).toHaveBeenCalledOnce();\n});\n\nit('lays choices out horizontally and preserves native selection', () => {\n  render(\n    <RadioGroup\n      id=\"horizontal\"\n      name=\"horizontal\"\n      label=\"Delivery preference\"\n      options={options}\n      defaultValue=\"email\"\n      orientation=\"horizontal\"\n      dir=\"rtl\"\n    />,\n  );\n  const group = screen.getByRole('radiogroup', { name: 'Delivery preference' });\n  expect(group).toHaveAttribute('data-orientation', 'horizontal');\n  expect(group.firstElementChild?.tagName).toBe('LEGEND');\n  const choices = group.querySelector('[data-radio-options]');\n  expect(choices).not.toBeNull();\n  if (!choices) throw new Error('Missing radio options container');\n  expect(getComputedStyle(choices).flexDirection).toBe('row');\n  expect(getComputedStyle(choices).flexWrap).toBe('wrap');\n  fireEvent.click(screen.getByRole('radio', { name: 'SMS' }));\n  expect(screen.getByRole('radio', { name: 'Email' })).not.toBeChecked();\n  expect(screen.getByRole('radio', { name: 'SMS' })).toBeChecked();\n  expect(screen.getByRole('radio', { name: 'Post' })).toBeDisabled();\n});\n",
  },
  {
    path: 'packages/components/src/radio-group/radio-group.tsx',
    sha256: '2c1c54edea99135560151b7bd9e60d3ffd10d3a79869e99d5f001e4a9f5e8da1',
    content:
      "import { radioGroupDefaults } from '@menora-ui/behaviors';\nimport type { RadioGroupProps } from '@menora-ui/contracts';\nimport { getRadioGroupStyles } from '@menora-ui/styles';\nimport { Box } from '@mui/material';\nimport { forwardRef } from 'react';\n\nimport { Radio } from '../radio';\n\nexport type { RadioGroupOption, RadioGroupProps } from '@menora-ui/contracts';\n\nexport const RadioGroup = forwardRef<HTMLFieldSetElement, RadioGroupProps>(function RadioGroup(\n  {\n    id,\n    name,\n    label,\n    options,\n    disabled = radioGroupDefaults.disabled,\n    required = radioGroupDefaults.required,\n    orientation = radioGroupDefaults.orientation,\n    dir,\n    className,\n    onChange,\n    value,\n    defaultValue,\n  },\n  ref,\n) {\n  const children = (\n    <>\n      <legend id={`${id}-label`}>{label}</legend>\n      <div data-radio-options=\"\">\n        {options.map((option, index) => {\n          const optionId = `${id}-option-${String(index)}`;\n          const optionDisabled = disabled || (option.disabled ?? false);\n\n          return (\n            <label\n              key={option.value}\n              data-radio-row=\"\"\n              {...(optionDisabled ? { 'data-disabled': '' } : {})}\n            >\n              <Radio\n                {...(value === undefined\n                  ? {\n                      defaultChecked: defaultValue === option.value,\n                      ...(onChange === undefined ? {} : { onChange }),\n                    }\n                  : { checked: value === option.value, onChange: (event) => onChange?.(event) })}\n                id={optionId}\n                name={name}\n                value={option.value}\n                disabled={optionDisabled}\n                required={required}\n                aria-labelledby={`${optionId}-label`}\n                {...(option.description === undefined\n                  ? {}\n                  : { 'aria-describedby': `${optionId}-description` })}\n              />\n              <span>\n                <span id={`${optionId}-label`}>{option.label}</span>\n                {option.description === undefined ? null : (\n                  <span id={`${optionId}-description`} data-radio-description=\"\">\n                    {option.description}\n                  </span>\n                )}\n              </span>\n            </label>\n          );\n        })}\n      </div>\n    </>\n  );\n\n  return (\n    <Box\n      ref={ref}\n      id={id}\n      component=\"fieldset\"\n      role=\"radiogroup\"\n      data-orientation={orientation}\n      aria-labelledby={`${id}-label`}\n      dir={dir}\n      disabled={disabled}\n      className={className}\n      sx={getRadioGroupStyles()}\n    >\n      {children}\n    </Box>\n  );\n});\n",
  },
  {
    path: 'packages/contracts/src/radio-group/radio-group.contract.ts',
    sha256: 'db2c35d383961a85028e3d6b9813c147cc3f8803efec268685687da18b02d099',
    content:
      "import type { ChangeEventHandler, ReactNode } from 'react';\n\nexport interface RadioGroupOption {\n  value: string;\n  label: ReactNode;\n  description?: ReactNode;\n  disabled?: boolean;\n}\n\ninterface RadioGroupBaseProps {\n  /** A unique, stable DOM id. */\n  id: string;\n  name: string;\n  label: ReactNode;\n  options: readonly RadioGroupOption[];\n  /** Horizontal choices wrap when the available width is limited. */\n  orientation?: 'vertical' | 'horizontal';\n  disabled?: boolean;\n  required?: boolean;\n  dir?: 'ltr' | 'rtl' | 'auto';\n  className?: string;\n  onChange?: ChangeEventHandler<HTMLInputElement>;\n}\n\nexport type RadioGroupProps = RadioGroupBaseProps &\n  (\n    | { value?: never; defaultValue?: string }\n    | { value: string; defaultValue?: never; onChange: ChangeEventHandler<HTMLInputElement> }\n    | { value: string; defaultValue?: never; disabled: true }\n  );\n",
  },
  {
    path: 'packages/styles/src/radio-group/radio-group.styles.ts',
    sha256: '07316606e32d72b0e06dc2450fc851bfaa1e1375f37979293a519142a188cbac',
    content:
      "import {\n  ColorTextDisabled,\n  ColorTextPrimary,\n  ColorTextSecondary,\n  Space3,\n  TypeCaptionFontSize,\n  TypeCaptionLineHeight,\n  TypeLabelFontSize,\n  TypeLabelFontWeight,\n  TypeLabelLineHeight,\n} from '@menora-ui/tokens';\n\nimport { disabledCursorStyles } from '../control-state';\n\nexport function getRadioGroupStyles() {\n  return {\n    display: 'grid',\n    gap: Space3,\n    minInlineSize: 0,\n    border: 0,\n    margin: 0,\n    padding: 0,\n    color: ColorTextPrimary,\n    fontSize: TypeLabelFontSize,\n    lineHeight: TypeLabelLineHeight,\n    '& legend': {\n      fontWeight: TypeLabelFontWeight,\n      padding: 0,\n      marginBlockEnd: Space3,\n    },\n    '&:disabled legend': {\n      ...disabledCursorStyles,\n      color: ColorTextDisabled,\n    },\n    '& [data-radio-options]': {\n      display: 'flex',\n      flexDirection: 'column',\n      gap: Space3,\n      minInlineSize: 0,\n    },\n    '&[data-orientation=\"horizontal\"] [data-radio-options]': {\n      flexDirection: 'row',\n      flexWrap: 'wrap',\n      alignItems: 'flex-start',\n    },\n    '& [data-radio-row]': {\n      display: 'flex',\n      alignItems: 'flex-start',\n      gap: Space3,\n      cursor: 'pointer',\n      minBlockSize: '32px',\n      width: 'fit-content',\n      maxInlineSize: '100%',\n      minInlineSize: 0,\n    },\n    '& [data-radio-row] > span': { minInlineSize: 0, overflowWrap: 'anywhere' },\n    '& [data-radio-description]': {\n      display: 'block',\n      fontSize: TypeCaptionFontSize,\n      lineHeight: TypeCaptionLineHeight,\n      color: ColorTextSecondary,\n    },\n    '& [data-radio-row][data-disabled]': {\n      ...disabledCursorStyles,\n      color: ColorTextDisabled,\n    },\n    '& [data-radio-row][data-disabled] [data-radio-description]': {\n      color: ColorTextDisabled,\n    },\n  } as const;\n}\n",
  },
];

async function main() {
  if (process.argv.length > 3) {
    throw new Error('Usage: node restore-all.mjs [new-output-directory]');
  }

  const paths = new Set();
  if (files.length !== 11) throw new Error('Expected 11 files.');
  for (const { path, sha256, content } of files) {
    if (
      paths.has(path) ||
      path
        .split('/')
        .some(
          (segment) =>
            !segment || segment === '.' || segment === '..' || !/^[a-zA-Z0-9._-]+$/.test(segment),
        )
    ) {
      throw new Error(`Invalid or duplicate path: ${path}`);
    }
    if (createHash('sha256').update(content, 'utf8').digest('hex') !== sha256) {
      throw new Error(
        `Integrity check failed for ${path}. Copy the original complete script again.`,
      );
    }
    paths.add(path);
  }

  const outputDir = process.argv[2]
    ? resolve(process.argv[2])
    : join(dirname(fileURLToPath(import.meta.url)), 'restored-r6-to-r7');
  // Validate all content before writing anything. Refuse existing destinations.
  await mkdir(outputDir);
  const changesDir = join(outputDir, 'changed-files');
  for (const { path, content } of files) {
    const destination = join(changesDir, ...path.split('/'));
    await mkdir(dirname(destination), { recursive: true });
    await writeFile(destination, content, { encoding: 'utf8', flag: 'wx' });
  }
  console.log(`Restored ${files.length} verified files to:\n${changesDir}`);
  console.log('No deletions. No existing project files were modified.');
}

main().catch((error) => {
  console.error(
    error.code === 'EEXIST'
      ? 'Output directory already exists. Choose a new output directory.'
      : error.message,
  );
  process.exitCode = 1;
});
