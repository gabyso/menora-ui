---
name: accessibility-review
description: Review interactive Menora UI components and visual states for keyboard, focus, screen-reader, RTL, zoom, contrast, reduced-motion, and form accessibility.
---

# Accessibility Review

1. Start from native HTML semantics. Add ARIA only when native semantics cannot express the required behavior, and keep name, role, value, description, and status changes testable.
2. Define the keyboard model and focus lifecycle before implementation. Check entry, movement, activation, escape, restoration, disabled items, focus visibility, and absence of traps.
3. Review RTL and LTR independently. Direction may change layout and directional keys, but must not reverse semantic reading or control order without a documented interaction model.
4. Verify 200% zoom, 320 CSS-pixel reflow, text spacing, target size, contrast, forced colors, reduced motion, error association, and non-color state cues where relevant.
5. Test with semantic queries and real keyboard interaction. Automated checks supplement, but do not replace, a representative browser and assistive-technology review.
6. Record the applicable WCAG criteria and what was not manually tested. Do not claim full conformance from component tests alone.

Authoritative references:

- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
