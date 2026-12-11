import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// Activate async Google Fonts stylesheet without inline onload handler (strict-CSP safe)
const fontLink = document.getElementById('async-google-fonts') as HTMLLinkElement | null;
if (fontLink) {
  if (fontLink.sheet) {
    fontLink.media = 'all';
  } else {
    fontLink.addEventListener('load', () => {
      fontLink.media = 'all';
    }, { once: true });
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
