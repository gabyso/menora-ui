# Architecture

## Decision

Menora UI exposes a small, stable facade. Material UI is a replaceable renderer detail, not the consumer contract.

```text
private contracts ─┐
public tokens ─────┼──> @menora-ui/components (one implementation, MUI 5–9 candidates)
private behaviors ─┤
                   └──> @menora-ui/components-legacy (MUI 4 migration adapter)
```

The primary public surface is `@menora-ui/components` and `@menora-ui/tokens`. The legacy package is a temporary migration artifact with the same Menora component names and semantic props. Consumers must not import the private foundation packages.

## Repository shape

```text
apps/
  storybook/          modern documentation and interaction review
  compat-mui5/        packaged consumer proof for the shared implementation
legacy/
  components/         MUI 4 adapter; compatibility and migration fixes only
packages/
  behaviors/          private pure state decisions
  components/         public React facade; MUI is internal
  contracts/          private renderer-neutral vocabulary
  native/             private pilot
  tokens/             public semantic design decisions
```

MUI 5 does not receive a duplicate component tree. The primary package uses the common API subset and an exact consumer fixture proves each claimed combination. MUI 4 remains separate because it uses a different package namespace, styling engine, React baseline, and server-rendering integration.

## Dependency rules

- `contracts` and `behaviors` are private and platform neutral. They must not import React, MUI, DOM, Next.js, or React Native.
- `tokens` is public and renderer neutral. Renderers consume semantic tokens instead of raw palette values whenever a semantic token exists.
- Renderers are leaves and never import another renderer.
- Public TypeScript declarations are self-contained. They may expose React and DOM types where appropriate, but never MUI, Emotion, JSS, or private Menora package types.
- MUI imports stay in renderer implementation files. Application code must not rely on `.Mui-*` selectors, MUI theme types, raw slots, or unrestricted `sx` forwarding.

## Next.js boundary

Components remain independent of Next.js. Router-specific style collection, streaming, and client boundaries belong in narrow integration exports or consumer setup documented for the exact supported matrix.

The intended public shape is:

```text
@menora-ui/components
@menora-ui/components/next/app-router      planned and unverified
@menora-ui/components/next/pages-router    planned and unverified
@menora-ui/components-legacy
```

App Router and Pages Router are separate compatibility targets. A component is not certified for Next.js merely because it renders in Storybook.

## Atomic Design

Atomic Design is a composition model, not a package taxonomy:

- **Primitives (atoms):** Button, Text, Icon, Surface.
- **Composites (molecules):** FormField, SearchInput, AmountField.
- **Patterns (organisms):** reusable domain-light sections such as FilterBar.

Consumers import semantic names from the package root. Templates, pages, routing, permissions, data access, and product workflows stay in applications.

## API evolution

1. Design the smallest Menora semantic API and its accessibility behavior.
2. Separate reusable pure behavior from React orchestration and private MUI slots.
3. Implement in `@menora-ui/components` and prove MUI 9 first.
4. Run the same packaged consumer contract against MUI 5.
5. Add a MUI 4 mapping only when it can preserve the semantics.
6. Mark lossy or untested mappings unsupported instead of weakening the modern API.

There is no generic `utils` package. Helpers stay with their caller until at least two packages need a stable, renderer-neutral capability.
