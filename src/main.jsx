import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { HashRouter } from 'react-router-dom'

import { ErrorBoundary } from './components/ErrorBoundary'
import { manterAppAtualizado } from './utils/atualizarApp'

manterAppAtualizado()

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      {console.log("Black Salon Update: v1.6 (Refactoring Scope)")}
      <HashRouter>
        <App />
      </HashRouter>
    </ErrorBoundary>
  </React.StrictMode>,
)
