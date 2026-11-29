import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import './style.css';
import App from './App.tsx';
import { I18nProvider } from './i18n';
import { AccessibilityProvider } from './mmse/accessibility';

registerSW({ immediate: true });

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <I18nProvider>
      <AccessibilityProvider>
        <App />
      </AccessibilityProvider>
    </I18nProvider>
  </StrictMode>,
);
