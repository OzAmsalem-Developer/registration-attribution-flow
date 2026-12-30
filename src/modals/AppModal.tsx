import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from '@mui/material'
import type { ReactNode } from 'react'

type AppModalProps = {
  title: string
  children: ReactNode
  onClose: () => void
  cta?: { label: string; onClick: () => void }
}

export function AppModal({ title, children, onClose, cta }: AppModalProps) {
  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>
        <DialogContentText>{children}</DialogContentText>
      </DialogContent>
      <DialogActions>
        {cta && <Button onClick={cta.onClick}>{cta.label}</Button>}
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  )
}
