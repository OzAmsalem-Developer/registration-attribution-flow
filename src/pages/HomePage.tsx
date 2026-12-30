import { Button, Stack, Typography } from '@mui/material'
import { Link } from 'react-router'
import { useAuth } from '../auth/useAuth'
import type { Modal } from '../modals/modalParams'
import { useModals } from '../modals/useModals'

const DEMO_MODALS: { label: string; modal: Modal }[] = [
  { label: 'Welcome', modal: { type: 'welcome' } },
  { label: 'Promo', modal: { type: 'promo', params: { code: 'SAVE20' } } },
  { label: 'Invite', modal: { type: 'invite', params: { friendId: '42' } } },
  { label: 'Sign up', modal: { type: 'signup' } },
]

export function HomePage() {
  const { user } = useAuth()
  const { openModal } = useModals()

  return (
    <Stack spacing={6}>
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

      <Stack spacing={1}>
        <Typography variant="h6" component="h2">
          Demo
        </Typography>
        {!user && <Typography variant="body2">You'll be asked to register first.</Typography>}
        <Stack direction="row" spacing={1}>
          {DEMO_MODALS.map(({ label, modal }) => (
            <Button key={label} variant="outlined" size="small" onClick={() => openModal(modal)}>
              {label}
            </Button>
          ))}
        </Stack>
      </Stack>
    </Stack>
  )
}
