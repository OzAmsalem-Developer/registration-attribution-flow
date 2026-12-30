import { CssBaseline } from '@mui/material'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { AppProviders } from './AppProviders'
import { captureAttribution } from './attribution/pendingAttribution'

// Must run before the router renders: a redirect can remove the params from the URL.
captureAttribution()

// There is no real server, so the mock also runs in the production build.
async function startMockServer() {
  // Imported here because loading MSW throws when localStorage is blocked.
  const { worker } = await import('./mocks/browser')
  // Only sign-up is mocked. Other requests pass through without a warning.
  await worker.start({ onUnhandledFrame: 'bypass' })
}

function renderApp() {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <CssBaseline />
      <AppProviders>
        <App />
      </AppProviders>
    </StrictMode>,
  )
}

// If the mock cannot start, the app still renders and sign-up shows an error.
startMockServer().finally(renderApp)
