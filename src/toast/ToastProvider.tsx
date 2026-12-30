import { Snackbar } from '@mui/material'
import { useState, type ReactNode } from 'react'
import { ToastContext } from './useToast'

export function ToastProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState<string | null>(null)

  return (
    <ToastContext.Provider value={{ showToast: setMessage }}>
      {children}
      {message && (
        <Snackbar open message={message} autoHideDuration={5000} onClose={() => setMessage(null)} />
      )}
    </ToastContext.Provider>
  )
}
