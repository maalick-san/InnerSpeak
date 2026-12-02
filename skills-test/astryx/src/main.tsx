import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import {Theme} from '@astryxdesign/core/theme';
import {AppShell} from '@astryxdesign/core/AppShell';
import {themes, defaultThemeSlug} from './astryx-themes';
import TradesPage from './pages/Trades/page';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Theme theme={themes[defaultThemeSlug]}>
      <AppShell>
        <TradesPage />
      </AppShell>
    </Theme>
  </StrictMode>,
);
