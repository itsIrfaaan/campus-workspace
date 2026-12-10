import { createContext, useContext, useEffect, useState } from 'react'
import { watchUser } from '@/lib/firebase'
const AuthContext = createContext(null)
export const useAuth = () => useContext(AuthContext)
export function AuthProvider({ children }) {
  const [state, setState] = useState({ user: null, loading: true })
  useEffect(() => watchUser((user) => setState({ user, loading: false })), [])
  return <AuthContext.Provider value={state}>{children}</AuthContext.Provider>
}
