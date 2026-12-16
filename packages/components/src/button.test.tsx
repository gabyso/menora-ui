import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';

import { Button } from './button';
import { MenoraProvider } from './provider';

it('exposes busy state and blocks activation', () => {
  const onClick = vi.fn();

  render(
    <MenoraProvider>
      <Button busy onClick={onClick}>
        שמירה
      </Button>
    </MenoraProvider>,
  );

  const button = screen.getByRole('button', { name: 'שמירה' });
  expect(button).toHaveAttribute('aria-busy', 'true');
  expect(button).toBeDisabled();
  fireEvent.click(button);
  expect(onClick).not.toHaveBeenCalled();
});

it('uses RTL by default', () => {
  render(
    <MenoraProvider>
      <Button>המשך</Button>
    </MenoraProvider>,
  );

  expect(screen.getByRole('button', { name: 'המשך' }).parentElement).toHaveAttribute('dir', 'rtl');
});
