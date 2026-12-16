import type { ResolvedButtonState } from '@menora-ui/contracts';

export function resolveButtonState(input: {
  busy?: boolean;
  disabled?: boolean;
}): ResolvedButtonState {
  const showProgress = input.busy === true;

  return {
    ariaBusy: showProgress,
    interactive: input.disabled !== true && !showProgress,
    showProgress,
  };
}
