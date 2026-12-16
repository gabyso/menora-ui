import {
  IconButton as MuiIconButton,
  type IconButtonProps as MuiIconButtonProps,
} from '@material-ui/core';
import * as React from 'react';

export type IconButtonSize = 'small' | 'medium' | 'large';
export type IconButtonTone = 'neutral' | 'primary' | 'danger';

export interface IconButtonProps {
  'aria-controls'?: string;
  'aria-describedby'?: string;
  'aria-expanded'?: boolean;
  'aria-haspopup'?: boolean | 'dialog' | 'grid' | 'listbox' | 'menu' | 'tree';
  'aria-pressed'?: boolean | 'mixed';
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
  id?: string;
  label: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  size?: IconButtonSize;
  tone?: IconButtonTone;
  type?: 'button' | 'reset' | 'submit';
}

const colorMap: Record<IconButtonTone, NonNullable<MuiIconButtonProps['color']>> = {
  danger: 'secondary',
  neutral: 'default',
  primary: 'primary',
};

const muiSizeMap: Record<IconButtonSize, NonNullable<MuiIconButtonProps['size']>> = {
  large: 'medium',
  medium: 'medium',
  small: 'small',
};

const targetSizeMap: Record<IconButtonSize, number> = {
  large: 48,
  medium: 44,
  small: 40,
};

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  {
    children,
    disabled = false,
    label,
    size = 'medium',
    tone = 'neutral',
    type = 'button',
    ...buttonProps
  },
  ref,
) {
  const targetSize = targetSizeMap[size];

  return (
    <MuiIconButton
      {...buttonProps}
      aria-label={label}
      color={colorMap[tone]}
      disabled={disabled}
      ref={ref}
      size={muiSizeMap[size]}
      style={{ height: targetSize, width: targetSize }}
      type={type}
    >
      <span aria-hidden="true" style={{ display: 'inline-flex' }}>
        {children}
      </span>
    </MuiIconButton>
  );
});
