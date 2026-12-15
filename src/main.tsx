import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { I18nProvider } from './i18n';
import { ThemeProvider } from './theme';
import './styles.css';
import './plus.css';
import './rebrand.css';
import './brandbits.css';
import './hero.css';
import './recruiter.css';
import { initSmoothScroll } from './smoothScroll';
initSmoothScroll();

createRoot(document.getElementById('root')!).render(
  <StrictMode><ThemeProvider><I18nProvider><BrowserRouter><App /></BrowserRouter></I18nProvider></ThemeProvider></StrictMode>,
);
