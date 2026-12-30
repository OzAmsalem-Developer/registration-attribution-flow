import type { ReactNode } from 'react'
import { useSearchParams } from 'react-router'
import { getOpenModals, withModal, withoutModal, type Modal, type ModalType } from './modalParams'
import { ModalContext } from './useModals'

// Holds no state: the URL is the only source of truth for open modals.
export function ModalProvider({ children }: { children: ReactNode }) {
  const [searchParams, setSearchParams] = useSearchParams()

  const openModals = getOpenModals(searchParams)

  const openModal = (modal: Modal) => {
    setSearchParams(withModal(searchParams, modal))
  }

  const closeModal = (type: ModalType) => {
    setSearchParams(withoutModal(searchParams, type), { replace: true })
  }

  return (
    <ModalContext.Provider value={{ openModals, openModal, closeModal }}>
      {children}
    </ModalContext.Provider>
  )
}
