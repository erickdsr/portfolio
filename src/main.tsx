import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/inter/wght.css';
import './styles/global.css';
import Home from './pages/Home';

const root = document.getElementById('root');

if (!root) {
  throw new Error('Elemento raiz do portfólio não encontrado.');
}

createRoot(root).render(
  <StrictMode>
    <Home />
  </StrictMode>,
);
