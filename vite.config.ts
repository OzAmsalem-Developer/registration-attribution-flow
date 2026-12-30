import react from '@vitejs/plugin-react'
import { msw } from 'msw/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Serves the MSW worker file in dev and adds it to the production build.
  plugins: [react(), msw({ mode: 'worker-only' })],
})
