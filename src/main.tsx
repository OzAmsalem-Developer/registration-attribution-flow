import { CssBaseline } from '@mui/material'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { AppProviders } from './AppProviders'
import { captureAttribution } from './attribution/pendingAttribution'

// Must run before the router renders: a redirect can remove the params from the URL.
captureAttribution()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CssBaseline />
    <AppProviders>
      <App />
    </AppProviders>
  </StrictMode>,
)
