import { expect, fn, userEvent, within } from 'storybook/test';
import { CloseIcon, IconButton, SearchIcon, WarningIcon } from '@menora-ui/components';

import preview from '../.storybook/preview';

const meta = preview.meta({
  component: IconButton,
  parameters: {
    docs: {
      description: {
        component:
          'A native button with a required accessible label. Its icon is hidden from assistive technology so the control receives one concise name.',
      },
    },
  },
  title: 'Components/IconButton',
});

export const Primary = meta.story({
  args: {
    children: <SearchIcon />,
    label: 'חיפוש',
    onClick: fn(),
    tone: 'primary',
  },
  play: async ({ args, canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: 'חיפוש' });
    button.focus();
    await expect(button).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
});

export const States = meta.story({
  render: () => (
    <div style={{ alignItems: 'center', display: 'flex', flexWrap: 'wrap', gap: 16 }}>
      <IconButton label="חיפוש" size="small">
        <SearchIcon size="small" />
      </IconButton>
      <IconButton label="סגירה" tone="primary">
        <CloseIcon />
      </IconButton>
      <IconButton label="אזהרה" size="large" tone="danger">
        <WarningIcon size="large" />
      </IconButton>
      <IconButton disabled label="חיפוש לא זמין">
        <SearchIcon />
      </IconButton>
    </div>
  ),
});
