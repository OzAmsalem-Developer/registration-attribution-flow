import { delay, http } from 'msw'
import { setupWorker } from 'msw/browser'
import { handlers } from './handlers'

// Makes the loading state visible. It returns nothing, so the request continues to
// the real handler. Tests use the handlers directly and do not wait.
const slowDown = http.post('/register', async () => {
  await delay(600)
})

export const worker = setupWorker(slowDown, ...handlers)
