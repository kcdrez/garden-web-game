import './theme.css';
import './styles/base.css';
import './styles/topbar.css';
import './styles/layout.css';
import './styles/garden.css';
import './styles/dock.css';
import './styles/details.css';
import './styles/meadow.css';
import './styles/places.css';
import './styles/almanac.css';
import './styles/overlays.css';
import './styles/seeding.css';
import './styles/cradle.css';
import './styles/dewcatch.css';
import './styles/walktend.css';
import './styles/juggletend.css';
import './styles/discoverytest.css';
import './styles/company.css';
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
