import { useState, type ReactNode } from 'react'
import { clearUser, loadUser, saveUser, type User } from './session'
import { AuthContext } from './useAuth'

export function AuthProvider({ children }: { children: ReactNode }) {
  // Read synchronously, so the first render already knows who the user is and
  // a logged-in user is never redirected by mistake.
  const [user, setUser] = useState(loadUser)

  const login = (newUser: User) => {
    saveUser(newUser)
    setUser(newUser)
  }

  const logout = () => {
    clearUser()
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
}
