# Component architecture

## Composition model

The library follows Atomic Design without exposing atomic categories as package names:

| Atomic Design term | Repository term         | Purpose                                          | Examples                                     |
| ------------------ | ----------------------- | ------------------------------------------------ | -------------------------------------------- |
| Atom               | Primitive               | Small semantic interaction or display unit       | Button, Icon, Text, Surface                  |
| Molecule           | Composite               | One focused task built from primitives           | FormField, SearchInput, AmountField          |
| Organism           | Pattern                 | Reusable domain-light section                    | FilterBar, SummaryCardGroup, StepHeader      |
| Template / page    | Application composition | Product workflow, data, routing, and permissions | Claim page, pension flow, customer dashboard |

The terms describe composition, not visual size. A technically small input with validation and accessibility behavior may be a composite; a visually large Surface may still be a primitive.

## Layering for a complex component

Every complex component is split by responsibility:

```text
@menora-ui/contracts   private renderer-neutral vocabulary and serializable state
        │
@menora-ui/behaviors   pure validation, state transitions, and derived state
        │
renderer package       React orchestration, refs, events, styling, and private slots
        │
public package export  self-contained semantic React API
```

For example, a `FormField` implementation in the modern renderer may use this private layout:

```text
src/
  primitives/
    button/
      button.tsx
      button.test.tsx
  composites/
    form-field/
      form-field.tsx
      form-field-context.tsx
      form-field-slots.tsx
      form-field.test.tsx
  patterns/
    filter-bar/
      filter-bar.tsx
      filter-bar.test.tsx
  index.ts
```

The folders above are implementation details. Public imports remain stable:

```ts
import { Button, FilterBar, FormField } from '@menora-ui/components';
```

The MUI 5 and MUI 9 candidates use the same renderer source. The legacy MUI 4 and Native renderers may use different private structures while implementing the same contract. A renderer must not import another renderer.

## Public API rules

- Prefer a small semantic API over forwarding every MUI prop. Raw MUI types are not public contracts.
- Keep generated public declarations self-contained; private foundation, MUI, Emotion, and JSS types must not appear in them.
- Use controlled state for product-owned state and support uncontrolled state only when it removes real boilerplate without creating two sources of truth.
- Use compound components only when consumers genuinely need to rearrange meaningful regions. Otherwise prefer one component with named semantic props.
- Keep slots private by default. Promote a slot only after it has stable semantics, accessibility rules, and equivalent behavior in supported renderers.
- Prefer explicit variants over Boolean prop combinations that can create invalid states.
- Accept data and callbacks; do not fetch data, navigate, check permissions, or embed product workflow in the design-system package.
- Expose refs only for documented focus or measurement use cases.

## Required states and evidence

Before a component can be called supported, define and verify:

1. Default, hover, focus-visible, active, disabled, busy, empty, error, and read-only states where applicable.
2. Accessible name, description, error association, keyboard model, focus order, and screen-reader semantics.
3. RTL layout and keyboard behavior, responsive behavior, zoom/reflow, high contrast, and reduced motion.
4. Pure behavior tests, rendered interaction tests, and Storybook stories for representative states.
5. Compatibility fixtures for each renderer/runtime combination claimed as supported.

Storybook documents the modern renderer first. Compatibility renderers receive their own fixtures; visual resemblance alone does not prove semantic compatibility.

## Promotion rule

Build the smallest useful primitive or composite first. Promote a repeated composition to a pattern only when at least two real product usages share the same semantics and accessibility model. Business-specific organisms stay in the consuming application until that evidence exists.
