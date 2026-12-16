import createCache from '@emotion/cache';
import { CacheProvider } from '@emotion/react';
import {
  ColorActionDanger,
  ColorActionPrimary,
  ColorActionPrimaryHover,
  ColorSurfaceDefault,
  ColorTextPrimary,
  ColorTextSecondary,
} from '@menora-ui/tokens';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { useMemo, type ReactNode } from 'react';
import { prefixer } from 'stylis';
import rtlPlugin from 'stylis-plugin-rtl';

export type Direction = 'ltr' | 'rtl';

export interface MenoraProviderProps {
  children: ReactNode;
  direction?: Direction;
  resetCss?: boolean;
}

const ltrCache = createCache({ key: 'menora' });
type StylisPlugins = NonNullable<Parameters<typeof createCache>[0]['stylisPlugins']>;
const stylisPlugins = [] as StylisPlugins;
stylisPlugins.push(prefixer);
stylisPlugins.push(rtlPlugin);
const rtlCache = createCache({
  key: 'menora-rtl',
  stylisPlugins,
});

export function MenoraProvider({
  children,
  direction = 'rtl',
  resetCss = true,
}: MenoraProviderProps) {
  const theme = useMemo(
    () =>
      createTheme({
        direction,
        palette: {
          background: {
            default: ColorSurfaceDefault,
            paper: ColorSurfaceDefault,
          },
          error: { main: ColorActionDanger },
          primary: {
            dark: ColorActionPrimary,
            main: ColorActionPrimaryHover,
          },
          text: {
            primary: ColorTextPrimary,
            secondary: ColorTextSecondary,
          },
        },
        shape: { borderRadius: 8 },
        typography: {
          button: { fontWeight: 600, textTransform: 'none' },
          fontFamily: 'Arial, sans-serif',
        },
      }),
    [direction],
  );

  return (
    <CacheProvider value={direction === 'rtl' ? rtlCache : ltrCache}>
      <ThemeProvider theme={theme}>
        <div dir={direction}>
          {resetCss ? <CssBaseline /> : null}
          {children}
        </div>
      </ThemeProvider>
    </CacheProvider>
  );
}
