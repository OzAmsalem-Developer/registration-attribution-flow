import { Button, Stack, Typography } from '@mui/material'
import { useAuth } from '../auth/useAuth'

export function AccountPage() {
  const { user, logout } = useAuth()

  // AuthGuard already redirected guests. This check is only for TypeScript.
  if (!user) return null

  const registeredOn = new Date(user.registeredAt).toLocaleDateString('en', { dateStyle: 'long' })

  return (
    <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
      <Typography variant="h4" component="h1">
        Hello, {user.name}
      </Typography>
      <Typography>Registered on {registeredOn}</Typography>
      <Button variant="outlined" onClick={logout}>
        Log out
      </Button>

      <Typography variant="h6" component="h2">
        Demo info
      </Typography>
      <Typography variant="body2">Attribution sent at sign-up:</Typography>
      {user.attribution ? (
        Object.entries(user.attribution).map(([name, value]) => (
          <Typography key={name} variant="body2">
            {name}: {value}
          </Typography>
        ))
      ) : (
        <Typography variant="body2">None</Typography>
      )}
    </Stack>
  )
}
