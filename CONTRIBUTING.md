# Contributing

## Change flow

1. Confirm the target compatibility lane and public API before implementation.
2. Put platform-neutral vocabulary and behavior in the private foundation packages; keep renderer details in a leaf package and public declarations self-contained.
3. Add semantic interaction tests and representative Storybook stories, including RTL.
4. Run `pnpm verify`.
5. Add a Changeset for a public package change.

## Quality rules

- TypeScript is strict; avoid `any`, non-null assertions, and exported renderer-library types.
- Public components require accessible names, keyboard behavior, visible focus, reduced-motion handling where applicable, and RTL verification.
- Prefer controlled composition and small props over configuration objects that mirror MUI internals.
- A compatibility lane may adapt semantics but must not silently drop them.
- Tests should assert user-visible behavior rather than implementation details.
- Dependency changes require a lockfile review and an explanation of runtime/build scripts introduced.
- MUI 5 compatibility is proven through `apps/compat-mui5`; do not create a parallel component implementation.
- Next.js compatibility requires the exact router/runtime fixture. A Vite or Storybook build is insufficient evidence.

Use the repository-local workflows in `.agents/skills` when working with Codex.
