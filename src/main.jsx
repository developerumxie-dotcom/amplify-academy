import React from 'react';
import { createRoot } from 'react-dom/client';
// Order matters: theme first, section styles (via App), global overrides last.
import './styles/theme.css';
import App from './App.jsx';
import './styles/global.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
