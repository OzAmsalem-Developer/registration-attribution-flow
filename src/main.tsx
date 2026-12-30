import { CssBaseline } from '@mui/material'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { App } from './App'
import { captureAttribution } from './attribution/pendingAttribution'
import { AuthProvider } from './auth/AuthProvider'

// Must run before the router renders: a redirect can remove the params from the URL.
captureAttribution()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CssBaseline />
    <AuthProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </AuthProvider>
  </StrictMode>,
)
