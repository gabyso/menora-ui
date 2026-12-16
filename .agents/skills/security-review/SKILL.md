---
name: security-review
description: Review Menora UI changes that affect dependencies, releases, untrusted HTML or URLs, SSR serialization, browser security boundaries, or other security-sensitive behavior.
---

# Security Review

Read `SECURITY.md` first. Treat the design system as software used in regulated financial applications, but do not claim regulatory compliance from a code review.

1. Identify trust boundaries and data flow. Design-system components must not fetch customer data, hold credentials, implement authorization, or embed production endpoints.
2. Prefer APIs that make unsafe states difficult: React text rendering over raw HTML, structured values over markup strings, allowlisted URL schemes, and explicit external-link behavior. Reject a dangerous capability when the component does not need it.
3. Check SSR and Storybook output for secrets, personal data, internal inventory, stack traces, and server-only values. Props crossing a Next.js client boundary must be intentionally serializable.
4. Review dependency and release changes: exact versions, committed lockfile, lifecycle scripts, provenance, maintainer/source changes, licenses, advisories, and whether the package is needed at runtime. Never weaken workspace security controls to complete an install.
5. Check browser-facing risks relevant to the change: XSS, URL injection, reverse tabnabbing, style injection, CSP compatibility, denial-of-service from unbounded input, and unsafe DOM access.
6. Verify with focused tests plus `$change-verification`. Report concrete evidence, remaining risk, and anything not tested.

Use these authoritative baselines when the review needs depth:

- [OWASP ASVS](https://owasp.org/projects/asvs) for application-security verification requirements.
- [NIST SP 800-218 SSDF](https://csrc.nist.gov/pubs/sp/800/218/final) for secure development and supply-chain practices.
- [npm provenance](https://docs.npmjs.com/generating-provenance-statements/) for verifiable package publishing.
