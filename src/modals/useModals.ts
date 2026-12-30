import { createContext, useContext } from 'react'
import type { Modal, ModalType } from './modalParams'

type ModalContextValue = {
  openModals: Modal[]
  openModal: (modal: Modal) => void
  closeModal: (type: ModalType) => void
}

export const ModalContext = createContext<ModalContextValue | null>(null)

export function useModals(): ModalContextValue {
  const modals = useContext(ModalContext)
  if (!modals) {
    throw new Error('useModals must be used inside ModalProvider')
  }
  return modals
}
