# Native pilot

Native is a renderer over the same semantic foundation, not a promise that web components can be mechanically translated to React Native.

## Baseline

- Expo SDK 58
- React Native 0.88
- React 19.3
- React Native Paper 5.15
- Native Storybook 11+ in a dedicated example app when the pilot begins

## What is shared

- Semantic color, spacing, typography intent, radii, motion duration, and elevation intent.
- Renderer-neutral component vocabulary and deterministic state behavior.

## What remains native

- Accessibility roles and announcements, press/gesture behavior, navigation, safe areas, platform typography, haptics, focus model, and platform-specific components.

## Exit criteria for pilot

One production-like application must demonstrate theme delivery, RTL, dynamic text sizing, screen-reader behavior, dark mode, token generation, package consumption through Metro, and independent release/versioning before Native is marked supported.
