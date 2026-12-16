import { describe, expect, it } from 'vitest';

import { resolveButtonState } from './button';

describe('resolveButtonState', () => {
  it('keeps an idle enabled button interactive', () => {
    expect(resolveButtonState({})).toEqual({
      ariaBusy: false,
      interactive: true,
      showProgress: false,
    });
  });

  it('prevents interaction while busy', () => {
    expect(resolveButtonState({ busy: true })).toEqual({
      ariaBusy: true,
      interactive: false,
      showProgress: true,
    });
  });

  it('prevents interaction while disabled', () => {
    expect(resolveButtonState({ disabled: true }).interactive).toBe(false);
  });
});
