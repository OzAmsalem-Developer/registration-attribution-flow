import { createContext, useContext } from 'react'

type ToastContextValue = {
  showToast: (message: string) => void
}

export const ToastContext = createContext<ToastContextValue | null>(null)

export function useToast(): ToastContextValue {
  const toast = useContext(ToastContext)
  if (!toast) {
    throw new Error('useToast must be used inside ToastProvider')
  }
  return toast
}
