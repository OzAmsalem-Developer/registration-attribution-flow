import { Button, Stack, Typography } from '@mui/material'
import { Link } from 'react-router'
import { useAuth } from '../auth/useAuth'

export function HomePage() {
  const { user } = useAuth()

  return (
    <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
      <Typography variant="h4" component="h1">
        {user ? `Welcome back, ${user.name}` : 'Join us today'}
      </Typography>
      {user ? (
        <Button component={Link} to="/account" variant="contained">
          Go to my account
        </Button>
      ) : (
        <>
          <Typography>Create a free account to get started.</Typography>
          <Button component={Link} to="/register" variant="contained">
            Create account
          </Button>
        </>
      )}
    </Stack>
  )
}
