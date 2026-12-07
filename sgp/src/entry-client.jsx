import { hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import '@fontsource-variable/schibsted-grotesk/wght.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import './styles.css';
import App from './App.jsx';
import { registerServiceWorker } from './lib/push.js';

hydrateRoot(
  document.getElementById('root'),
  <BrowserRouter>
    <App initial={window.__SGP__ || {}} />
  </BrowserRouter>,
);

registerServiceWorker();
