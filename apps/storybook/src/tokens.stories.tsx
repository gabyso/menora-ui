import {
  ColorActionDanger,
  ColorActionOnDanger,
  ColorActionOnPrimary,
  ColorActionPrimary,
  ColorActionPrimaryHover,
  ColorBorderDefault,
  ColorPaletteBlue700,
  ColorPaletteBlue900,
  ColorPaletteGray50,
  ColorPaletteGray200,
  ColorPaletteGray700,
  ColorPaletteGray950,
  ColorPaletteRed700,
  ColorPaletteWhite,
  ColorSurfaceDefault,
  ColorSurfaceSubtle,
  ColorTextPrimary,
  ColorTextSecondary,
  MotionDurationFast,
  MotionDurationStandard,
  RadiusMedium,
  RadiusPill,
  RadiusSmall,
  Space0,
  Space1,
  Space2,
  Space3,
  Space4,
  Space6,
  Space8,
} from '@menora-ui/tokens';

import preview from '../.storybook/preview';

const meta = preview.meta({
  parameters: {
    docs: {
      description: {
        component:
          'Semantic design decisions shared by every Menora UI renderer. Prefer semantic tokens over palette values in product code.',
      },
    },
  },
  title: 'Foundations/Tokens',
});

const paletteTokens = [
  ['ColorPaletteBlue900', ColorPaletteBlue900],
  ['ColorPaletteBlue700', ColorPaletteBlue700],
  ['ColorPaletteRed700', ColorPaletteRed700],
  ['ColorPaletteWhite', ColorPaletteWhite],
  ['ColorPaletteGray950', ColorPaletteGray950],
  ['ColorPaletteGray700', ColorPaletteGray700],
  ['ColorPaletteGray200', ColorPaletteGray200],
  ['ColorPaletteGray50', ColorPaletteGray50],
] as const;

const semanticColorTokens = [
  ['ColorSurfaceDefault', ColorSurfaceDefault],
  ['ColorSurfaceSubtle', ColorSurfaceSubtle],
  ['ColorTextPrimary', ColorTextPrimary],
  ['ColorTextSecondary', ColorTextSecondary],
  ['ColorActionPrimary', ColorActionPrimary],
  ['ColorActionPrimaryHover', ColorActionPrimaryHover],
  ['ColorActionOnPrimary', ColorActionOnPrimary],
  ['ColorActionDanger', ColorActionDanger],
  ['ColorActionOnDanger', ColorActionOnDanger],
  ['ColorBorderDefault', ColorBorderDefault],
] as const;

const spacingTokens = [
  ['Space0', Space0],
  ['Space1', Space1],
  ['Space2', Space2],
  ['Space3', Space3],
  ['Space4', Space4],
  ['Space6', Space6],
  ['Space8', Space8],
] as const;

const radiusTokens = [
  ['RadiusSmall', RadiusSmall],
  ['RadiusMedium', RadiusMedium],
  ['RadiusPill', RadiusPill],
] as const;

const groupStyle = {
  display: 'grid',
  gap: Space4,
} as const;

const gridStyle = {
  display: 'grid',
  gap: Space4,
  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
} as const;

function ColorGroup({
  title,
  tokens,
}: {
  title: string;
  tokens: readonly (readonly [string, string])[];
}) {
  return (
    <section style={groupStyle}>
      <h2>{title}</h2>
      <div style={gridStyle}>
        {tokens.map(([name, value]) => (
          <div key={name}>
            <div
              aria-label={`${name}: ${value}`}
              role="img"
              style={{
                background: value,
                border: `1px solid ${ColorBorderDefault}`,
                borderRadius: RadiusMedium,
                height: 72,
              }}
            />
            <div dir="ltr" style={{ color: ColorTextPrimary, marginTop: Space2 }}>
              {name}
            </div>
            <code dir="ltr" style={{ color: ColorTextSecondary }}>
              {value}
            </code>
          </div>
        ))}
      </div>
    </section>
  );
}

export const Colors = meta.story({
  render: () => (
    <div style={{ ...groupStyle, gap: Space8 }}>
      <h1>Color tokens</h1>
      <ColorGroup title="Semantic colors" tokens={semanticColorTokens} />
      <ColorGroup title="Reference palette" tokens={paletteTokens} />
    </div>
  ),
});

export const Spacing = meta.story({
  render: () => (
    <section style={groupStyle}>
      <h1>Spacing scale</h1>
      {spacingTokens.map(([name, value]) => (
        <div
          key={name}
          style={{
            alignItems: 'center',
            display: 'grid',
            gap: Space4,
            gridTemplateColumns: '90px 1fr',
          }}
        >
          <code dir="ltr">{name}</code>
          <div style={{ alignItems: 'center', display: 'flex', gap: Space3 }}>
            <div
              aria-hidden="true"
              style={{ background: ColorActionPrimary, height: 16, width: value }}
            />
            <span dir="ltr">{value}</span>
          </div>
        </div>
      ))}
    </section>
  ),
});

export const Radius = meta.story({
  render: () => (
    <section style={groupStyle}>
      <h1>Radius scale</h1>
      <div style={gridStyle}>
        {radiusTokens.map(([name, value]) => (
          <div key={name}>
            <div
              aria-hidden="true"
              style={{
                background: ColorSurfaceSubtle,
                border: `2px solid ${ColorActionPrimary}`,
                borderRadius: value,
                height: 72,
              }}
            />
            <code dir="ltr">{name}</code>
            <div dir="ltr">{value}</div>
          </div>
        ))}
      </div>
    </section>
  ),
});

export const Motion = meta.story({
  render: () => (
    <section style={groupStyle}>
      <h1>Motion duration</h1>
      <p>
        Durations are documented without autoplay so the page also respects reduced-motion users.
      </p>
      <dl>
        <dt>
          <code dir="ltr">MotionDurationFast</code>
        </dt>
        <dd dir="ltr">{`${String(MotionDurationFast.value)}${MotionDurationFast.unit}`}</dd>
        <dt>
          <code dir="ltr">MotionDurationStandard</code>
        </dt>
        <dd dir="ltr">{`${String(MotionDurationStandard.value)}${MotionDurationStandard.unit}`}</dd>
      </dl>
    </section>
  ),
});
