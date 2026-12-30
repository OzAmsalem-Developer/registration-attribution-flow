import type { RegistrationDetails } from './registerUser'

type RegistrationErrors = { name?: string; email?: string }

export function validateRegistration({ name, email }: RegistrationDetails): RegistrationErrors {
  const errors: RegistrationErrors = {}
  if (!name.trim()) errors.name = 'Enter your name'
  if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = 'Enter a valid email address'
  return errors
}
