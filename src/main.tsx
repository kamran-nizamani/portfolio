import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import './styles/liquid-glass.css'
import './styles/feature-depth.css'
import './styles/flow-layout.css'
import './styles/responsive-polish.css'
import './styles/cinema.css'
import './styles/sitewide.css'
import './styles/universe.css'
import './styles/home-polish.css'
import './styles/chapters.css'
import './styles/indus.css'
import './styles/sound.css'

const root = document.getElementById('root');
if (!root) throw new Error('Missing application root');
ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
