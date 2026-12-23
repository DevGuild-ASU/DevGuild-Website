// @ts-check

import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'

import { BrowserRouter } from 'react-router-dom';

import '@fontsource-variable/saira/wdth.css';
import '@fontsource-variable/saira/wdth-italic.css';
import '@fontsource/barlow/latin-400.css';
import '@fontsource/barlow/latin-600.css';

import './styles/variables.css';
import './styles/reset.css';

import App from './App.jsx';

const root = document.getElementById('root');

if (root == null) throw new Error("`root` not present!");

const app = (
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// The build puts ready-made HTML in the page. The dev server does not.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
