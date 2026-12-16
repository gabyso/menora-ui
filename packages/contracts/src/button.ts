export type ButtonTone = 'primary' | 'neutral' | 'danger';
export type ButtonVariant = 'solid' | 'outline' | 'ghost';
export type ButtonSize = 'small' | 'medium' | 'large';

export interface ButtonContractProps {
  busy?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  size?: ButtonSize;
  tone?: ButtonTone;
  variant?: ButtonVariant;
}

export interface ResolvedButtonState {
  ariaBusy: boolean;
  interactive: boolean;
  showProgress: boolean;
}
