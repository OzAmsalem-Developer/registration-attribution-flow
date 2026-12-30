import { Navigate, Outlet, useLocation } from 'react-router'
import { getRedirect } from './redirects'
import { useAuth } from './useAuth'

export function AuthGuard() {
  const { user } = useAuth()
  const redirect = getRedirect(useLocation(), user !== null)

  return redirect ? <Navigate to={redirect.to} state={redirect.state} replace /> : <Outlet />
}
