import {
  Button as MuiButton,
  CircularProgress,
  CssBaseline,
  type ButtonProps as MuiButtonProps,
} from '@material-ui/core';
import {
  StylesProvider,
  ThemeProvider,
  createGenerateClassName,
  createTheme,
  jssPreset,
} from '@material-ui/core/styles';
import { resolveButtonState } from '@menora-ui/behaviors';
import {
  ColorActionDanger,
  ColorActionPrimaryHover,
  ColorSurfaceDefault,
  ColorTextPrimary,
  ColorTextSecondary,
} from '@menora-ui/tokens';
import { create } from 'jss';
import rtl from 'jss-rtl';
import * as React from 'react';

export type ButtonTone = 'primary' | 'neutral' | 'danger';
export type ButtonVariant = 'solid' | 'outline' | 'ghost';
export type ButtonSize = 'small' | 'medium' | 'large';

export interface ButtonProps {
  'aria-label'?: string;
  busy?: boolean;
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  id?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  size?: ButtonSize;
  tone?: ButtonTone;
  type?: 'button' | 'reset' | 'submit';
  variant?: ButtonVariant;
}

const variantMap: Record<ButtonVariant, NonNullable<MuiButtonProps['variant']>> = {
  ghost: 'text',
  outline: 'outlined',
  solid: 'contained',
};
const colorMap: Record<ButtonTone, NonNullable<MuiButtonProps['color']>> = {
  danger: 'secondary',
  neutral: 'default',
  primary: 'primary',
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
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
      {...(state.showProgress
        ? {
            startIcon: <CircularProgress aria-hidden color="inherit" size="1em" />,
          }
        : {})}
      aria-busy={state.ariaBusy ? true : undefined}
      color={colorMap[tone]}
      disabled={!state.interactive}
      fullWidth={fullWidth}
      ref={ref}
      size={size}
      variant={variantMap[variant]}
    >
      {children}
    </MuiButton>
  );
});

const generateClassName = createGenerateClassName({
  productionPrefix: 'menora',
});
const ltrJss = create({ plugins: [...jssPreset().plugins] });
const rtlJss = create({ plugins: [...jssPreset().plugins, rtl()] });

export interface MenoraProviderProps {
  children: React.ReactNode;
  direction?: 'ltr' | 'rtl';
  resetCss?: boolean;
}

export function MenoraProvider({
  children,
  direction = 'rtl',
  resetCss = true,
}: MenoraProviderProps) {
  const theme = React.useMemo(
    () =>
      createTheme({
        direction,
        palette: {
          background: {
            default: ColorSurfaceDefault,
            paper: ColorSurfaceDefault,
          },
          primary: { main: ColorActionPrimaryHover },
          secondary: { main: ColorActionDanger },
          text: {
            primary: ColorTextPrimary,
            secondary: ColorTextSecondary,
          },
        },
        shape: { borderRadius: 8 },
        typography: { button: { fontWeight: 600, textTransform: 'none' } },
      }),
    [direction],
  );
  return (
    <StylesProvider
      generateClassName={generateClassName}
      jss={direction === 'rtl' ? rtlJss : ltrJss}
    >
      <ThemeProvider theme={theme}>
        <div dir={direction}>
          {resetCss ? <CssBaseline /> : null}
          {children}
        </div>
      </ThemeProvider>
    </StylesProvider>
  );
}

export {
  CheckIcon,
  CloseIcon,
  SearchIcon,
  WarningIcon,
  type IconProps,
  type IconSize,
  type IconTone,
} from './icon';
export {
  IconButton,
  type IconButtonProps,
  type IconButtonSize,
  type IconButtonTone,
} from './icon-button';
