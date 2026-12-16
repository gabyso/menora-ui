# Security policy

## Reporting

Do not open a public issue for a suspected vulnerability. Use the private security-reporting channel configured for the repository and include the affected package/version, impact, reproduction, and suggested mitigation when known.

## Supported releases

Security fixes are backported only to releases explicitly listed as supported in `docs/compatibility.md`. The MUI v4 lane is a migration containment boundary, not a promise that its upstream dependencies receive vendor fixes.

## Supply-chain controls

- Dependencies are exact and installed from a committed pnpm lockfile.
- Newly published versions are delayed by at least 24 hours unless a reviewed exception is recorded.
- Dependency lifecycle scripts are denied unless explicitly listed in `allowBuilds`.
- Exotic transitive sources and silent integrity downgrades are blocked.
- CI uses a frozen lockfile and reviews dependency/license changes before release.

Secrets, production URLs, customer data, internal repository inventories, and credentials must never be committed or embedded in Storybook.

Public component APIs should prefer structured data and React text rendering over raw HTML. New HTML, URL, SSR serialization, dependency, or release capabilities require the repository-local `$security-review` workflow.

## Baselines

Security review uses [OWASP ASVS](https://owasp.org/projects/asvs) for application-control verification and [NIST SP 800-218 SSDF](https://csrc.nist.gov/pubs/sp/800/218/final) for secure development and supply-chain practices. These references guide engineering evidence; they do not by themselves establish regulatory compliance.
