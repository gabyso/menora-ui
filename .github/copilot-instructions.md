# Menora UI Copilot instructions

This repository is a design system intended for regulated-company products. Read and follow the root `AGENTS.md` before making changes. Use the repository skills under `.agents/skills` when their trigger conditions apply.

- Keep the public API small, explicit, accessible, secure, and backed by compatibility evidence.
- Public packages are `@menora-ui/components` and `@menora-ui/tokens`; the MUI 4 implementation is a temporary legacy migration lane.
- Keep contracts, tokens, and pure behavior platform-neutral. Do not let them import React, MUI, DOM, React Native, or renderer packages.
- Treat MUI as a private renderer detail. Do not expose raw MUI props or private slots through public component contracts.
- Use Atomic Design only as an internal composition model: primitives compose into composites, which compose into reusable, domain-light patterns. Templates and pages belong in consuming applications.
- Treat RTL, keyboard access, visible focus, responsive behavior, reduced motion, and Next.js SSR/hydration as product requirements.
- Do not add a generic utils package. Co-locate helpers until multiple packages need a stable, platform-neutral API.
- Never commit secrets, customer data, production endpoints, or internal repository inventories. Do not weaken dependency, provenance, release-age, build-script, lint, type, or security controls.
- Add a Changeset for public package changes.
- Use pnpm. Run the narrowest relevant checks first, then run `pnpm verify` before handing off a code change.

Required repository skills:

- Use `.agents/skills/component-workflow/SKILL.md` before adding or materially changing a public component.
- Use `.agents/skills/compatibility-review/SKILL.md` before changing public APIs, exports, peer ranges, build targets, tokens, or supported runtimes.
- Use `.agents/skills/change-verification/SKILL.md` after changing runtime code, tests, Storybook, tokens, package metadata, or build configuration.
- Use the accessibility, Next.js compatibility, and security review skills whenever their scopes apply.
