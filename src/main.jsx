import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './assets/css/root.css'
import './assets/css/sections.css'
import './assets/css/projects.css'
import './assets/css/main.css'
import './assets/css/chat.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
