---
name: next-compatibility-review
description: Design or review Menora UI integration with Next.js, including App Router, Pages Router, SSR styling, hydration, streaming, client boundaries, and Next-specific compatibility fixtures.
---

# Next.js Compatibility Review

1. Read `docs/compatibility.md` and identify the exact Next.js, React, MUI, router, bundler, and Node combination. Untested combinations remain `candidate` or `unverified`.
2. Keep `@menora-ui/components` framework-neutral. Isolate Next.js code behind deliberate subpath exports or consumer integration code; components must not import routing, data fetching, authentication, or server APIs.
3. For App Router, place `'use client'` only at entries requiring context, state, events, or browser APIs. Keep props crossing the boundary serializable and render providers as deep as practical.
4. For Pages Router, verify server style collection and document integration. For App Router, verify streaming style insertion. Never assume one router's cache/provider recipe works in the other.
5. Keep render output deterministic between server and client. Check direction, locale, generated IDs, portals, media-query defaults, browser globals, and style-cache keys for hydration differences.
6. Run an exact consumer fixture through install, typecheck, production build, SSR render, hydration, navigation, RTL/LTR, and representative interaction/accessibility checks before marking it supported.

Use the current official documentation for version-specific integration details:

- [Next.js Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)
- [Next.js CSS-in-JS guide](https://nextjs.org/docs/app/guides/css-in-js)
- [MUI Next.js integration](https://mui.com/material-ui/integrations/nextjs/)
