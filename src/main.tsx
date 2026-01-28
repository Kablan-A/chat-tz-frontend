import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { Toaster } from 'sonner';

import App from '@/App';
import { PromptProvider } from '@/lib/providers/prompt';

import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PromptProvider>
      <App />
      <Toaster />
    </PromptProvider>
  </StrictMode>,
);
