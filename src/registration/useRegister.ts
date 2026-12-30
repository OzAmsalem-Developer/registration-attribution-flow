import { useMutation } from '@tanstack/react-query'
import { clearPendingAttribution, getPendingAttribution } from '../attribution/pendingAttribution'
import { useAuth } from '../auth/useAuth'
import { useToast } from '../toast/useToast'
import { registerUser, type RegistrationDetails } from './registerUser'

export function useRegister() {
  const { login } = useAuth()
  const { showToast } = useToast()

  return useMutation({
    // Read on every submit, so a campaign that expired while the form was open is not sent.
    mutationFn: (details: RegistrationDetails) =>
      registerUser({ ...details, attribution: getPendingAttribution() }),
    // Defined here and not in mutate(), so it runs even if the user leaves the form early.
    // There is no navigation: AuthGuard redirects once the user is logged in.
    onSuccess: (user) => {
      login(user)
      clearPendingAttribution()
      showToast('Your account was created')
    },
  })
}
