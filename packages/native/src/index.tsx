import { resolveButtonState } from '@menora-ui/behaviors';
import type { ButtonContractProps, ButtonTone, ButtonVariant } from '@menora-ui/contracts';
import { ColorPaletteBlue700, ColorPaletteGray700, ColorPaletteRed700 } from '@menora-ui/tokens';
import type { ComponentProps } from 'react';
import { Button as PaperButton, MD3LightTheme, PaperProvider } from 'react-native-paper';

export interface ButtonProps extends ButtonContractProps {
  accessibilityLabel?: string;
  children: ComponentProps<typeof PaperButton>['children'];
  onPress?: () => void;
}

const modeMap: Record<ButtonVariant, 'contained' | 'outlined' | 'text'> = {
  ghost: 'text',
  outline: 'outlined',
  solid: 'contained',
};

const buttonColor: Record<ButtonTone, string> = {
  danger: ColorPaletteRed700,
  neutral: ColorPaletteGray700,
  primary: ColorPaletteBlue700,
};

const minimumHeight = { large: 48, medium: 40, small: 32 } as const;

export function Button({
  busy = false,
  children,
  disabled = false,
  fullWidth = false,
  onPress,
  size = 'medium',
  tone = 'primary',
  variant = 'solid',
  ...buttonProps
}: ButtonProps) {
  const state = resolveButtonState({ busy, disabled });
  return (
    <PaperButton
      {...buttonProps}
      {...(onPress ? { onPress } : {})}
      {...(fullWidth ? { style: { width: '100%' } } : {})}
      buttonColor={buttonColor[tone]}
      disabled={!state.interactive}
      loading={state.showProgress}
      mode={modeMap[variant]}
      contentStyle={{ minHeight: minimumHeight[size] }}
    >
      {children}
    </PaperButton>
  );
}

export const menoraNativeTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    error: ColorPaletteRed700,
    primary: ColorPaletteBlue700,
  },
};

export function MenoraNativeProvider({
  children,
}: {
  children: ComponentProps<typeof PaperProvider>['children'];
}) {
  return <PaperProvider theme={menoraNativeTheme}>{children}</PaperProvider>;
}
