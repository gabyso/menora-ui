import { Button, MenoraProvider } from '@menora-ui/components';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

const rootElement = document.querySelector<HTMLDivElement>('#root');

if (!rootElement) {
  throw new Error('Compatibility fixture root element is missing.');
}

createRoot(rootElement).render(
  <StrictMode>
    <MenoraProvider>
      <main>
        <h1>MUI 5 compatibility fixture</h1>
        <Button>המשך</Button>
        <Button busy>שומר...</Button>
      </main>
    </MenoraProvider>
  </StrictMode>,
);
