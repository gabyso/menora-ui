import {
  CheckIcon,
  CloseIcon,
  SearchIcon,
  WarningIcon,
  type IconProps,
} from '@menora-ui/components';
import { ColorBorderDefault, RadiusMedium, Space3, Space4, Space6 } from '@menora-ui/tokens';
import type { ComponentType } from 'react';

import preview from '../.storybook/preview';

const meta = preview.meta({
  parameters: {
    docs: {
      description: {
        component:
          'A curated, renderer-independent icon set. Icons are decorative by default and require an explicit label when they convey meaning on their own.',
      },
    },
  },
  title: 'Foundations/Icons',
});

const icons: readonly { component: ComponentType<IconProps>; name: string }[] = [
  { component: SearchIcon, name: 'SearchIcon' },
  { component: CloseIcon, name: 'CloseIcon' },
  { component: CheckIcon, name: 'CheckIcon' },
  { component: WarningIcon, name: 'WarningIcon' },
];

export const Gallery = meta.story({
  render: () => (
    <div
      style={{
        display: 'grid',
        gap: Space4,
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
      }}
    >
      {icons.map(({ component: Icon, name }) => (
        <div
          key={name}
          style={{
            alignItems: 'center',
            border: `1px solid ${ColorBorderDefault}`,
            borderRadius: RadiusMedium,
            display: 'grid',
            gap: Space3,
            justifyItems: 'center',
            padding: Space4,
          }}
        >
          <Icon decorative={false} label={name} size="large" />
          <code dir="ltr">{name}</code>
        </div>
      ))}
    </div>
  ),
});

export const SizesAndTones = meta.story({
  render: () => (
    <div style={{ alignItems: 'center', display: 'flex', flexWrap: 'wrap', gap: Space6 }}>
      <SearchIcon size="small" tone="muted" />
      <SearchIcon size="medium" tone="primary" />
      <SearchIcon size="large" tone="danger" />
    </div>
  ),
});

export const Informative = meta.story({
  render: () => <WarningIcon decorative={false} label="אזהרה" size="large" tone="danger" />,
});
