import a11y from '@storybook/addon-a11y';
import docs from '@storybook/addon-docs';
import { definePreview } from '@storybook/react-vite';
import { MenoraProvider, type Direction } from '@menora-ui/components';

const preview = definePreview({
  addons: [a11y(), docs()],
  decorators: [
    (Story, context) => (
      <MenoraProvider direction={context.globals.direction as Direction}>
        <div style={{ minHeight: 120, padding: 24 }}>
          <Story />
        </div>
      </MenoraProvider>
    ),
  ],
  globalTypes: {
    direction: {
      description: 'Document direction',
      toolbar: {
        icon: 'globe',
        items: [
          { title: 'RTL', value: 'rtl' },
          { title: 'LTR', value: 'ltr' },
        ],
      },
    },
  },
  initialGlobals: { direction: 'rtl' },
  parameters: {
    a11y: { test: 'error' },
    controls: { expanded: true },
    options: { storySort: { order: ['Introduction', 'Foundations', 'Components'] } },
  },
});

export default preview;
