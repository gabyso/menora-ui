# Compatibility policy

A permissive peer range is an installation contract, not evidence of support. A row becomes `supported` only after the exact combination is installed, typechecked, production-built, behavior-tested, and reviewed in representative RTL and LTR rendering.

## Matrix

| Lane         | React       | Renderer                | Framework / bundler                              | Status                   | Required proof                                                                         |
| ------------ | ----------- | ----------------------- | ------------------------------------------------ | ------------------------ | -------------------------------------------------------------------------------------- |
| Primary      | 19.3        | MUI 9.6                 | Vite 8 / modern Webpack                          | Candidate                | Current unit, type, build, Storybook, RTL/LTR and accessibility evidence               |
| Shared MUI 5 | 18.2        | MUI 5.18                | Vite fixture; Next fixture planned               | Candidate                | Packaged type/build and semantic tests pass; visual and Next proof remain              |
| MUI 6–8      | Unspecified | MUI 6, 7, or 8          | Unspecified                                      | Unverified               | Add exact fixtures only when an application requires the combination                   |
| Legacy       | 16.14 or 17 | MUI 4.12                | Pages Router / Webpack 4 cohort                  | Candidate                | Exact legacy app fixture, SSR/JSS collection, behavior, RTL/LTR and security exception |
| Modern Next  | 18 or 19    | MUI 5 or 9              | App Router and Pages Router are separate targets | Planned fixture          | Production build, SSR, streaming where applicable, hydration and navigation            |
| Native pilot | 19.3        | React Native Paper 5.15 | Metro                                            | Unverified private pilot | One production-like consumer and native accessibility evidence                         |

The primary package peer range accepts MUI `>=5.15.0 <10`, React `>=18.2.0 <20`, and Emotion 11. That range allows fixtures to install; it does not certify every version inside it.

## Explicit non-claims

- MUI 5 and MUI 9 share one source implementation. They are still tested as separate runtime combinations.
- MUI 3 is not a direct target. Move those applications to the MUI 4 adapter or keep an application-local facade during migration.
- React 18 with MUI 4 appears in inventory but is not an upstream-supported combination and is not certified here.
- Webpack 4 is a legacy-only target unless an independently validated transpiled distribution proves otherwise.
- Next.js support is router- and version-specific. Storybook or a client-only Vite build does not prove SSR or hydration.

## Compatibility dimensions

Every support decision records:

1. Source API compatibility.
2. Type declaration compatibility, including absence of MUI and private-package leaks.
3. Runtime, Node, framework, and bundler compatibility.
4. SSR, streaming, hydration, and CSS insertion where applicable.
5. Visual, RTL, keyboard, screen-reader, focus, zoom, and reduced-motion behavior.
6. Security ownership, vendor support, exceptions, and migration/end-of-life path.
