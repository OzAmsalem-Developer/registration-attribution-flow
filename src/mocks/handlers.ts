import { http, HttpResponse } from 'msw'
import type { User } from '../auth/session'
import type { RegistrationPayload } from '../registration/registerUser'

export const handlers = [
  http.post<never, RegistrationPayload>('/register', async ({ request }) => {
    const { name, email, attribution } = await request.json()

    if (email === 'fail@test.com') {
      return new HttpResponse(null, { status: 500 })
    }

    const user: User = { name, email, registeredAt: new Date().toISOString(), attribution }
    return HttpResponse.json(user, { status: 201 })
  }),
]
