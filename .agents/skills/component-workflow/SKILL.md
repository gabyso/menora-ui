---
name: component-workflow
description: Design and ship a public Menora UI component. Use when adding a component or materially changing its props, behavior, styling, accessibility, or Storybook stories.
---

# Component Workflow

1. Classify the capability by composition: primitive (atom), composite (molecule), or reusable domain-light pattern (organism). Treat this as an internal design decision, never as a required consumer import path. Keep templates, pages, data access, routing, and product workflows in applications.
2. Define states, keyboard behavior, accessible name, focus behavior, responsive behavior, reduced-motion behavior, and RTL behavior before coding.
3. Keep renderer-neutral vocabulary in the private `@menora-ui/contracts` package and reusable state transitions in the private `@menora-ui/behaviors` package. Do not import React, MUI, DOM, or React Native there. Public declarations must be self-contained and must not reference either private package.
4. For complex components, separate the public contract, pure behavior, React orchestration, and private slots. Prefer explicit variants to incompatible Boolean combinations. Use compound components only when consumers need to rearrange meaningful regions.
5. Implement new capability in `@menora-ui/components` first. Prove MUI 5 with the consumer fixture instead of creating a second renderer. Add a MUI 4 or Native adapter only when `docs/compatibility.md` includes that lane and the component can preserve its semantics.
6. Keep renderer-specific styling, slots, refs, and event translation in the renderer package. Do not leak MUI types or forward unrestricted MUI props through shared contracts.
7. Export a deliberate semantic API from the package root and document representative, disabled, busy, empty, error, read-only, responsive, and RTL states in Storybook when applicable. Prefer CSF4 stories.
8. Test pure behavior in `@menora-ui/behaviors`; test rendered semantics and user interaction in the renderer. Avoid snapshots as the only assertion.
9. Add a Changeset for any public package change. Explain migration steps for breaking or deprecated APIs.

Before handoff, invoke `$change-verification`.
