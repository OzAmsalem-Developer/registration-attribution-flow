import { Alert, Button, Stack, TextField, Typography } from '@mui/material'
import { useState, type FormEvent } from 'react'
import type { RegistrationDetails } from '../registration/registerUser'
import { useRegister } from '../registration/useRegister'
import { validateRegistration } from '../registration/validateRegistration'

export function RegisterPage() {
  const register = useRegister()
  const [details, setDetails] = useState<RegistrationDetails>({ name: '', email: '' })
  const [submitted, setSubmitted] = useState(false)

  const trimmed = { name: details.name.trim(), email: details.email.trim() }
  const errors = validateRegistration(trimmed)
  const visibleErrors = submitted ? errors : {}

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    setSubmitted(true)
    if (!errors.name && !errors.email) {
      register.mutate(trimmed)
    }
  }

  return (
    <Stack component="form" noValidate onSubmit={handleSubmit} spacing={2}>
      <Typography variant="h4" component="h1">
        Create your account
      </Typography>
      <TextField
        label="Name"
        autoComplete="name"
        value={details.name}
        onChange={(event) => setDetails({ ...details, name: event.target.value })}
        error={Boolean(visibleErrors.name)}
        helperText={visibleErrors.name}
      />
      <TextField
        label="Email"
        type="email"
        autoComplete="email"
        value={details.email}
        onChange={(event) => setDetails({ ...details, email: event.target.value })}
        error={Boolean(visibleErrors.email)}
        helperText={visibleErrors.email}
      />
      {register.isError && (
        <Alert severity="error">We could not create your account. Please try again.</Alert>
      )}
      {/* loading also disables the button, which prevents a double submit. */}
      <Button type="submit" variant="contained" loading={register.isPending}>
        Create account
      </Button>
    </Stack>
  )
}
