# Stack decisions — 2026-12-15

Versions are exact in the workspace. They are intentionally selected from stable, vendor-supported lines rather than blindly following every `latest` tag.

| Concern          | Baseline          | Reason                                                                                             |
| ---------------- | ----------------- | -------------------------------------------------------------------------------------------------- |
| Node.js          | 26.13 LTS         | Reference CI runtime with a long support horizon; 24.3+ and 22.13+ are transition runtimes         |
| pnpm             | 12.28             | Workspace catalogs and supply-chain policy controls                                                |
| Turborepo        | 2.11              | Task graph, package boundaries, and cacheable builds                                               |
| React            | 19.3              | Modern renderer baseline                                                                           |
| Material UI      | 9.6               | Primary development baseline; the same source is separately exercised against MUI 5.18             |
| TypeScript       | 6.0               | Strict mode; TypeScript 7 is deferred because Storybook 11 server-side docgen is not yet supported |
| Vite             | 8.4               | Library and Storybook builder                                                                      |
| Storybook        | 11.0              | CSF4-first documentation and interaction review                                                    |
| Vitest           | 5.1               | Behavior and renderer tests                                                                        |
| ESLint           | 9.39              | Flat config with current React ecosystem compatibility                                             |
| Prettier         | 3.10              | Deterministic formatting                                                                           |
| Style Dictionary | 5.8               | Multi-platform token artifacts from a DTCG-shaped source subset                                    |
| Native pilot     | Expo 58 / RN 0.88 | Stable Expo line; RN 0.89 is too new for the initial regulated-company baseline                    |

## Upgrade policy

- Renovation is scheduled, reviewed, and grouped by ecosystem; it does not auto-merge runtime upgrades.
- Security fixes can bypass the 24-hour release-age delay only through a documented review.
- Major upgrades require compatibility fixtures and a Changeset.
- Versions accepted by a peer range remain unverified until their exact fixture passes the compatibility policy.
- MUI v4 is vendor-unsupported. The adapter reduces migration cost but cannot manufacture upstream security maintenance.

Official references:

- [MUI version and production guidance](https://mui.com/material-ui/getting-started/versions/)
- [MUI support policy](https://mui.com/material-ui/getting-started/support/)
- [MUI supported platforms](https://mui.com/material-ui/getting-started/supported-platforms/)
- [Storybook 11 migration requirements](https://storybook.js.org/docs/releases/migration-guide)
- [Vite 8 announcement](https://vite.dev/blog/announcing-vite8.html)
- [React 19.3 release](https://react.dev/blog/2026/09/09/react-19-3)
- [Node.js release schedule](https://nodejs.org/en/blog/announcements/evolving-the-nodejs-release-schedule)
- [pnpm workspace settings](https://pnpm.io/settings)
- [React Native support policy](https://reactnative.dev/releases/overview)
- [Expo SDK 58](https://docs.expo.dev/versions/v58.0.0/)
