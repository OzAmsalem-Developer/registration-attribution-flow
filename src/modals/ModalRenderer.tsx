import { useAuth } from '../auth/useAuth'
import { AppModal } from './AppModal'
import { useModals } from './useModals'

export function ModalRenderer() {
  const { user, logout } = useAuth()
  const { openModals, closeModal } = useModals()

  // Only the top modal is rendered. MUI stacks dialogs by the time they opened,
  // which could differ from the order in the URL.
  const modal = openModals.at(-1)
  if (!user || !modal) return null

  const close = () => closeModal(modal.type)

  switch (modal.type) {
    case 'welcome':
      return (
        <AppModal title={`Welcome, ${user.name}`} onClose={close}>
          Your account is ready.
        </AppModal>
      )
    case 'promo':
      return (
        <AppModal title="You have a promo" onClose={close}>
          Your promo code is {modal.params.code}.
        </AppModal>
      )
    case 'invite':
      return (
        <AppModal title="You have an invite" onClose={close}>
          You were invited by friend {modal.params.friendId}.
        </AppModal>
      )
    case 'signup':
      return (
        <AppModal
          title="You already have an account"
          onClose={close}
          cta={{ label: 'Not you? Sign out', onClick: logout }}
        >
          You are already signed in as {user.name}.
        </AppModal>
      )
  }
}
