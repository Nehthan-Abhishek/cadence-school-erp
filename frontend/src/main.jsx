import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { seedDemoData } from './services/demoData.js'

// Populate every module once for a fresh workspace so the app can be
// explored immediately. Sample data can be reloaded or cleared in Settings.
seedDemoData()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
