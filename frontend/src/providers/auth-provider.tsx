import {
  createContext,
  useEffect,
  useRef,
  useState,
  type PropsWithChildren,
} from 'react'
import { useNavigate } from 'react-router-dom'
import { setUnauthorizedHandler } from '../lib/api'
import {
  clearStoredToken,
  clearStoredUser,
  consumeSessionError,
  getStoredToken,
  getStoredUser,
  setStoredToken,
  setStoredUser,
} from '../lib/storage'
import type { User } from '../types'

type AuthContextValue = {
  accessToken: string | null
  user: User | null
  sessionMessage: string
  setSessionMessage: (message: string) => void
  login: (token: string, nextUser: User) => void
  logout: () => void
  clearSessionMessage: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: PropsWithChildren) {
  const navigate = useNavigate()
  const [accessToken, setAccessToken] = useState<string | null>(() => getStoredToken())
  const [user, setUser] = useState<User | null>(() => getStoredUser())
  const [sessionMessage, setSessionMessage] = useState(() => consumeSessionError() ?? '')
  const navigateRef = useRef(navigate)

  useEffect(() => {
    navigateRef.current = navigate
  }, [navigate])

  useEffect(() => {
    setUnauthorizedHandler(() => {
      setAccessToken(null)
      setUser(null)
      navigateRef.current('/login', { replace: true })
    })

    return () => {
      setUnauthorizedHandler(null)
    }
  }, [])

  function handleLogin(token: string, nextUser: User) {
    setStoredToken(token)
    setStoredUser(nextUser)
    setAccessToken(token)
    setUser(nextUser)
    setSessionMessage('')
  }

  function handleLogout() {
    clearStoredToken()
    clearStoredUser()
    setAccessToken(null)
    setUser(null)
    setSessionMessage('')
  }

  return (
    <AuthContext.Provider
      value={{
        accessToken,
        user,
        sessionMessage,
        setSessionMessage,
        login: handleLogin,
        logout: handleLogout,
        clearSessionMessage: () => setSessionMessage(''),
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
