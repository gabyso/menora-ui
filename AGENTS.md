# Menora UI agent guide

This workspace is a regulated-company design system. Prefer explicit compatibility evidence, accessibility, security, and small public APIs over clever abstractions.

## Required workflows

- Invoke `$component-workflow` before adding a public component or materially changing its props, behavior, styling, accessibility, or stories.
- Invoke `$compatibility-review` before changing public APIs, exports, peer ranges, build targets, tokens, or supported runtimes.
- Invoke `$next-compatibility-review` before changing Next.js entry points, SSR styling, client boundaries, or router integration.
- Invoke `$security-review` for dependency, release, HTML/URL, SSR serialization, or other security-sensitive changes.
- Invoke `$accessibility-review` when adding or auditing interactive behavior, focus management, forms, overlays, or visual states.
- Invoke `$change-verification` after changing runtime code, tests, Storybook, tokens, package metadata, or build configuration.

## Architecture

- `contracts` and `behaviors` are private, platform-neutral implementation packages. `tokens` is platform neutral and public. None may import React, MUI, DOM, React Native, or renderer packages.
- `components`, `legacy/components`, and the private Native pilot are leaf renderers. No renderer may import another renderer.
- New features start in `components`. MUI 5 is proven with a consumer fixture, not a duplicated renderer. MUI 4 remains an explicit legacy adapter.
- Use Atomic Design as a composition model, not as the public package or import structure: `primitives` (atoms) compose into `composites` (molecules), which compose into reusable `patterns` (organisms).
- Keep templates and pages in consuming applications. A pattern belongs in the design system only after it is domain-light, reusable across products, and reviewed as a stable public API.
- Complex components must separate their public contract, pure behavior, renderer orchestration, and private slots. Do not expose private slots or raw MUI props merely to make composition convenient.
- Do not create a generic `utils` package. Co-locate helpers until at least two packages need a stable, platform-neutral API.
- Treat RTL, keyboard access, focus visibility, responsive layouts, and reduced motion as product requirements.

## Compatibility and security

- `supported` means the exact matrix combination is installed, typechecked, built, and behavior-tested. Otherwise label it `candidate` or `unverified`.
- Never add secrets, internal repository paths, customer data, or production endpoints.
- Keep dependencies exact and update the lockfile through pnpm. Do not bypass release-age, provenance, build-script, lint, or type checks.
- Only `@menora-ui/components` and `@menora-ui/tokens` are primary public APIs. `@menora-ui/components-legacy` is a temporary migration artifact.
- Add a Changeset for public package changes.

## Commands

- `pnpm verify` — complete verification
- `pnpm storybook` — local documentation
- `pnpm changeset` — record a public change
