# `@menora-ui`

Menora Mivtachim's accessible, RTL-first design system for modern React applications and controlled legacy migration.

The consumer API is intentionally small:

| Package                        | Responsibility                                               | Status                      |
| ------------------------------ | ------------------------------------------------------------ | --------------------------- |
| `@menora-ui/components`        | Stable React component facade; shared MUI 5–9 implementation | Primary public package      |
| `@menora-ui/tokens`            | Semantic CSS, JavaScript, JSON, and TypeScript design tokens | Public foundation           |
| `@menora-ui/components-legacy` | Same Menora API mapped to MUI 4                              | Temporary migration package |

`contracts`, `behaviors`, compatibility apps, and the Native pilot are private workspace implementation details. Applications must not import them.

```tsx
import { Button, MenoraProvider } from '@menora-ui/components';

export function App() {
  return (
    <MenoraProvider direction="rtl">
      <Button>המשך</Button>
    </MenoraProvider>
  );
}
```

See [architecture](docs/architecture.md), [component architecture](docs/component-architecture.md), [icons](docs/icons.md), [compatibility](docs/compatibility.md), [stack decisions](docs/stack.md), and [migration evidence](docs/migration-evidence.md).

## Development

- Node.js 26.13.x LTS is the reference runtime. Node 24.3+ and 22.13+ remain transition runtimes.
- Use the Corepack-provided pnpm 12.28.0.

```sh
corepack enable
pnpm install --frozen-lockfile
pnpm verify
pnpm storybook
```

The workspace delays newly published dependencies, blocks unapproved lifecycle scripts and exotic sources, uses strict peers, and checks that public declarations do not expose renderer internals. Security policy is documented in [SECURITY.md](SECURITY.md).

Packages are versioned with Changesets. A compatibility claim applies only to the exact combinations listed as `supported` in `docs/compatibility.md`.

The starter colors are provisional engineering defaults, not approved Menora brand assets.
