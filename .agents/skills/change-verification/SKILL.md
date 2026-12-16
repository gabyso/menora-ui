---
name: change-verification
description: Verify a Menora UI change proportionately. Use after changing runtime code, tests, Storybook, package metadata, tokens, build configuration, or compatibility adapters.
---

# Change Verification

Run the narrowest relevant checks first, fix failures, then run `pnpm verify` before handoff when dependencies are available.

- Components: run behavior tests, renderer tests, typecheck, build, Storybook build, and inspect RTL/LTR plus keyboard and focus behavior.
- Tokens: run token validation and build; inspect CSS, JavaScript, JSON, and declaration outputs. Confirm contrast checks and stable names.
- Package metadata or peer ranges: install with the frozen lockfile, run boundary checks, and exercise each newly claimed fixture.
- Legacy or Native adapters: typecheck and build that lane, then run its fixture. A modern Storybook pass does not certify another lane.
- Documentation-only changes: run formatting and link/path checks where available.

Report exactly what passed, failed, or was not run. Do not weaken lint, type, security, or test rules to make verification pass.
