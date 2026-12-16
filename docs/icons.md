# Icons

Menora UI exposes a small curated icon set through `@menora-ui/components`. Consumers must not depend on Material icon components or pass SVG markup, paths, or remote URLs into the design system.

```tsx
import { IconButton, SearchIcon, WarningIcon } from '@menora-ui/components';

<IconButton label="חיפוש">
  <SearchIcon />
</IconButton>;

<WarningIcon decorative={false} label="אזהרה" tone="danger" />;
```

## API rules

- Icons are decorative by default and are removed from the accessibility tree.
- A standalone informative icon must use `decorative={false}` and provide `label`.
- `IconButton` requires a concise action label and hides its child icon from assistive technology, preventing duplicate accessible names.
- Icon buttons use native button semantics, default to `type="button"`, preserve visible focus, and provide 40, 44, or 48 CSS-pixel targets for small, medium, and large sizes.
- When an action is unfamiliar or ambiguous, pair the icon button with visible context or a dedicated accessible tooltip; do not rely on the HTML `title` attribute as the only explanation.
- Only reviewed static SVG geometry is accepted. The public API does not accept raw HTML, SVG markup, path strings, external URLs, or MUI icon types.
- Color comes from semantic tones and icons inherit surrounding text color by default.
- Physical or brand-specific direction must be reviewed before adding a directional icon. Do not mirror every icon in RTL automatically.

## Adding an icon

1. Confirm a real reusable product need and a source/license that allows redistribution.
2. Normalize the artwork to a `24 × 24` view box and remove embedded color, scripts, styles, metadata, masks, and external references.
3. Add a named, tree-shakeable component rather than a public string registry.
4. Add the icon to the Storybook gallery and test decorative and informative semantics.
5. Review RTL behavior, contrast, forced colors, zoom, and visual alignment at every supported size.
6. Implement the same public name in the MUI 4 adapter when the legacy compatibility matrix requires it.

The first four glyphs are repository-owned starter geometry. Product and brand icons still require design approval before being treated as approved Menora assets.
