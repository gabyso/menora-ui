# Migration evidence

The attached assessment is pseudonymized and is used only for aggregate architecture decisions. Raw inventories are not copied into this repository.

## Observed estate

- 281 repositories were visible: 200 Material UI, 80 out of scope, and 1 unknown.
- The 200 Material repositories contain 201 package records: 148 use the legacy `@material-ui/core` namespace and 53 use `@mui/material`.
- Resolved MUI majors: 126 v4, 32 v5, 10 v7, 8 v9, 8 v3, 2 v6, and 15 unresolved.
- Resolved React majors: 123 v16, 43 v18, 19 v19, 1 v17, and 15 unresolved.
- Webpack 4 appears in 138 rows; Webpack 5 in 14. Only 12 Vite versions were resolved.
- 188 rows use an npm lockfile. A monorepo cannot force an application-wide package-manager migration as a prerequisite for using a library.
- All compatibility results are `not_tested`; current presence is not a support certificate.
- High-frequency migration signals include legacy namespace imports, JSS styling, old Grid props, `inputProps`, and legacy date-picker render APIs.
- Only one React Native repository was detected, so Native starts as a pilot rather than a release blocker.

## Rollout order

1. Establish public tokens, private contracts/behavior, the shared MUI 5–9 component facade, Storybook, and CI.
2. Prove MUI 5 with the same packaged implementation used by MUI 9; do not maintain a duplicate renderer.
3. Build a MUI 4 fixture for the dominant React 16 / Next 9 / Webpack 4 cohort and migrate a low-risk component slice.
4. Add separate modern Next.js App Router and Pages Router fixtures when their exact application cohorts are selected.
5. Add MUI 6–8 fixtures only when a real application requires a support claim.
6. Pilot Native with one real application and validate token semantics before expanding its surface.

Repository-specific migration details belong in a controlled internal tracker, not in the public package API or Storybook.
