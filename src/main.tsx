import './theme.css';
import './style.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './ui/App';

// The playtest build (npm run play) gets its own tab title, so KC can tell it from the dev tab.
if (import.meta.env.MODE === 'play') document.title = 'Garden · Play';

createRoot(document.getElementById('app')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
