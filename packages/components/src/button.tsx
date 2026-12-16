import { resolveButtonState } from '@menora-ui/behaviors';
import MuiButton, { type ButtonProps as MuiButtonProps } from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import { forwardRef, type MouseEventHandler, type ReactNode } from 'react';

export type ButtonTone = 'primary' | 'neutral' | 'danger';
export type ButtonVariant = 'solid' | 'outline' | 'ghost';
export type ButtonSize = 'small' | 'medium' | 'large';

export interface ButtonProps {
  'aria-label'?: string;
  busy?: boolean;
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  id?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  size?: ButtonSize;
  tone?: ButtonTone;
  type?: 'button' | 'reset' | 'submit';
  variant?: ButtonVariant;
}

const variantMap: Record<ButtonVariant, MuiButtonProps['variant']> = {
  ghost: 'text',
  outline: 'outlined',
  solid: 'contained',
};

const colorMap: Record<ButtonTone, MuiButtonProps['color']> = {
  danger: 'error',
  neutral: 'inherit',
  primary: 'primary',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    busy = false,
    children,
    disabled = false,
    fullWidth = false,
    size = 'medium',
    tone = 'primary',
    variant = 'solid',
    ...buttonProps
  },
  ref,
) {
  const state = resolveButtonState({ busy, disabled });

  return (
    <MuiButton
      {...buttonProps}
      aria-busy={state.ariaBusy ? true : undefined}
      color={colorMap[tone]}
      disabled={!state.interactive}
      fullWidth={fullWidth}
      ref={ref}
      size={size}
      startIcon={
        state.showProgress ? <CircularProgress aria-hidden size="1em" color="inherit" /> : undefined
      }
      variant={variantMap[variant]}
    >
      {children}
    </MuiButton>
  );
});
