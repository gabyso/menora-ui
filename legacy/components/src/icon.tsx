import { ColorActionDanger, ColorActionPrimary, ColorTextSecondary } from '@menora-ui/tokens';
import * as React from 'react';

export type IconSize = 'small' | 'medium' | 'large';
export type IconTone = 'inherit' | 'primary' | 'danger' | 'muted';

interface CommonIconProps {
  className?: string;
  size?: IconSize;
  tone?: IconTone;
}

interface DecorativeIconProps {
  decorative?: true;
  label?: never;
}

interface InformativeIconProps {
  decorative: false;
  label: string;
}

export type IconProps = CommonIconProps & (DecorativeIconProps | InformativeIconProps);

type IconBaseProps = IconProps & {
  children: React.ReactNode;
};

const sizeMap: Record<IconSize, number> = {
  large: 24,
  medium: 20,
  small: 16,
};

const toneMap: Record<IconTone, string> = {
  danger: ColorActionDanger,
  inherit: 'inherit',
  muted: ColorTextSecondary,
  primary: ColorActionPrimary,
};

const IconBase = React.forwardRef<SVGSVGElement, IconBaseProps>(function IconBase(
  { children, className, decorative = true, label, size = 'medium', tone = 'inherit' },
  ref,
) {
  const dimension = sizeMap[size];

  return (
    <svg
      {...(decorative ? { 'aria-hidden': true } : { 'aria-label': label, role: 'img' as const })}
      className={className}
      fill="none"
      focusable="false"
      height={dimension}
      ref={ref}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      style={{ color: toneMap[tone], display: 'block', flexShrink: 0 }}
      viewBox="0 0 24 24"
      width={dimension}
      xmlns="http://www.w3.org/2000/svg"
    >
      {children}
    </svg>
  );
});

function createIcon(displayName: string, paths: React.ReactNode) {
  const Icon = React.forwardRef<SVGSVGElement, IconProps>(function MenoraIcon(props, ref) {
    return (
      <IconBase {...props} ref={ref}>
        {paths}
      </IconBase>
    );
  });
  Icon.displayName = displayName;
  return Icon;
}

export const SearchIcon = createIcon(
  'SearchIcon',
  <>
    <circle cx="11" cy="11" r="7" />
    <path d="m16 16 5 5" />
  </>,
);

export const CloseIcon = createIcon(
  'CloseIcon',
  <>
    <path d="M6 6l12 12" />
    <path d="M18 6 6 18" />
  </>,
);

export const CheckIcon = createIcon('CheckIcon', <path d="m5 12 4 4L19 6" />);

export const WarningIcon = createIcon(
  'WarningIcon',
  <>
    <path d="M10.3 4.1 2.6 18a2 2 0 0 0 1.7 3h15.4a2 2 0 0 0 1.7-3L13.7 4.1a2 2 0 0 0-3.4 0Z" />
    <path d="M12 9v4" />
    <path d="M12 17h.01" />
  </>,
);
