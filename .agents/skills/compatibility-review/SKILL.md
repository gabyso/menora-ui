---
name: compatibility-review
description: Assess support across the shared MUI 5–9 component package, the MUI 4 legacy adapter, Next.js consumers, and the Native pilot. Use before changing public APIs, exports, peers, build targets, tokens, or runtime support.
---

# Compatibility Review

1. Read `docs/compatibility.md` and identify every affected lane.
2. Review four dimensions independently: source API, TypeScript declarations, runtime behavior, and visual/accessibility behavior.
3. State minimum Node, React, renderer, bundler, and TypeScript assumptions. Do not infer support from a permissive peer range or from a repository that happens to install.
4. Prefer an adapter at a renderer leaf over a condition in shared logic. Shared packages must remain platform neutral.
5. Define proof for every claimed combination: install, typecheck, build, interaction/accessibility checks, and representative RTL/LTR rendering.
6. Mark an unexecuted combination `unverified`; never call it supported. Record exceptions and an expiry or migration path.
7. If compatibility would weaken the modern API, retain the modern API and provide an explicit legacy mapping or deprecation instead.

Update the compatibility table and migration notes when the support claim changes.
