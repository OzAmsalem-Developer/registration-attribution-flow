import { Container } from '@mui/material'
import { Navigate, Route, Routes, useLocation } from 'react-router'
import { AuthGuard } from './auth/AuthGuard'
import { ModalProvider } from './modals/ModalProvider'
import { ModalRenderer } from './modals/ModalRenderer'
import { AccountPage } from './pages/AccountPage'
import { HomePage } from './pages/HomePage'
import { RegisterPage } from './pages/RegisterPage'

export function App() {
  const { search } = useLocation()

  return (
    <ModalProvider>
      <Container component="main" maxWidth="sm" sx={{ py: 6 }}>
        <Routes>
          <Route element={<AuthGuard />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/account" element={<AccountPage />} />
          </Route>
          {/* Keep the query, so an ad link with a wrong path does not lose its promo. */}
          <Route path="*" element={<Navigate to={{ pathname: '/', search }} replace />} />
        </Routes>
      </Container>
      <ModalRenderer />
    </ModalProvider>
  )
}
