import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';

import { IconButton } from './icon-button';
import { SearchIcon, WarningIcon } from './icon';
import { MenoraProvider } from './provider';

it('keeps decorative icons out of the accessibility tree', () => {
  const { container } = render(<SearchIcon />);

  const icon = container.querySelector('svg');
  expect(icon).not.toBeNull();
  expect(icon).toHaveAttribute('aria-hidden', 'true');
  expect(icon).not.toHaveAttribute('role');
});

it('gives informative icons an accessible image name', () => {
  render(<WarningIcon decorative={false} label="אזהרה" />);

  expect(screen.getByRole('img', { name: 'אזהרה' })).toBeInTheDocument();
});

it('requires a button label and hides its icon from assistive technology', () => {
  const onClick = vi.fn();

  render(
    <MenoraProvider>
      <IconButton label="חיפוש" onClick={onClick}>
        <SearchIcon decorative={false} label="זכוכית מגדלת" />
      </IconButton>
    </MenoraProvider>,
  );

  const button = screen.getByRole('button', { name: 'חיפוש' });
  expect(button).toHaveAttribute('type', 'button');
  expect(button).toHaveStyle({ height: '44px', width: '44px' });
  expect(screen.queryByRole('img', { name: 'זכוכית מגדלת' })).not.toBeInTheDocument();

  fireEvent.click(button);
  expect(onClick).toHaveBeenCalledOnce();
});

it('blocks activation when an icon button is disabled', () => {
  const onClick = vi.fn();

  render(
    <MenoraProvider>
      <IconButton disabled label="חיפוש" onClick={onClick}>
        <SearchIcon />
      </IconButton>
    </MenoraProvider>,
  );

  const button = screen.getByRole('button', { name: 'חיפוש' });
  expect(button).toBeDisabled();
  fireEvent.click(button);
  expect(onClick).not.toHaveBeenCalled();
});
