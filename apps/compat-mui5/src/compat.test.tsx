import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { Button, IconButton, MenoraProvider, SearchIcon } from '@menora-ui/components';

afterEach(cleanup);

describe('MUI 5 packaged consumer', () => {
  it('preserves the busy button contract', () => {
    render(
      <MenoraProvider>
        <Button busy>שמירה</Button>
      </MenoraProvider>,
    );

    const button = document.querySelector('button');
    if (!button) throw new Error('Expected the packaged Button to render a button element');
    expect(button).toHaveAccessibleName('שמירה');
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(button).toBeDisabled();
  });

  it('uses RTL by default', () => {
    render(
      <MenoraProvider>
        <Button>המשך</Button>
      </MenoraProvider>,
    );

    const button = document.querySelector('button');
    if (!button) throw new Error('Expected the packaged Button to render a button element');
    expect(button).toHaveAccessibleName('המשך');
    expect(button.parentElement).toHaveAttribute('dir', 'rtl');
  });

  it('preserves accessible icon button semantics', () => {
    render(
      <MenoraProvider>
        <IconButton label="חיפוש">
          <SearchIcon />
        </IconButton>
      </MenoraProvider>,
    );

    const button = document.querySelector('button');
    if (!button) throw new Error('Expected the packaged IconButton to render a button element');
    expect(button).toHaveAccessibleName('חיפוש');
    expect(button).toHaveAttribute('type', 'button');
    expect(button).toHaveStyle({ height: '44px', width: '44px' });
  });
});
