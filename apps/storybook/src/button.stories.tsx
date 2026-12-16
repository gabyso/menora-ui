import { expect, fn, userEvent, within } from 'storybook/test';
import { Button } from '@menora-ui/components';

import preview from '../.storybook/preview';

const meta = preview.meta({
  component: Button,
  parameters: {
    docs: {
      description: {
        component:
          'A semantic action component. Busy buttons preserve their accessible name and block duplicate activation.',
      },
    },
  },
  title: 'Components/Button',
});

export const Primary = meta.story({
  args: { children: 'המשך', onClick: fn() },
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'המשך' }));
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
});

export const Busy = meta.story({
  args: { busy: true, children: 'שומר...' },
});

export const Variants = meta.story({
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
      <Button>ראשי</Button>
      <Button variant="outline">מסגרת</Button>
      <Button variant="ghost">שקוף</Button>
      <Button tone="danger">מחיקה</Button>
      <Button disabled>לא זמין</Button>
    </div>
  ),
});
