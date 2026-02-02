import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { TunnelProvider } from './components/TunnelContext';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TunnelProvider>
      <App />
    </TunnelProvider>
  </StrictMode>,
);
