import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'

function mountApp() {
  const rootElement = document.getElementById('amlak-system-root');
  
  if (rootElement && !rootElement.dataset.rendered) {
    rootElement.dataset.rendered = 'true';
    ReactDOM.createRoot(rootElement).render(
      <React.StrictMode>
        <App />
      </React.StrictMode>,
    )
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountApp);
} else {
  mountApp();
}
