import React from 'react'
import ReactDOM from 'react-dom/client'
import { registerSW } from 'virtual:pwa-register'
import App from './App'
import './index.css'

try {
  const redirect = window.sessionStorage.getItem('passcivic_redirect')
  if (redirect) {
    window.history.replaceState(window.history.state, '', redirect)
    window.sessionStorage.removeItem('passcivic_redirect')
  }
} catch {
  // Ignore sessionStorage issues so direct loads still work.
}

registerSW({
  immediate: true
})

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
