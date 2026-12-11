import './theme.css';
import './style.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './ui/App';
import { TAB_TITLE } from './mode';

// The playtest builds (npm run play, npm run meadow) get their own tab title, so KC can tell them from the dev tab.
if (TAB_TITLE) document.title = TAB_TITLE;

createRoot(document.getElementById('app')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
