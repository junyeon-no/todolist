import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/use-auth'

export function AuthRedirectRoute() {
  const { accessToken } = useAuth()

  if (accessToken) {
    return <Navigate replace to="/" />
  }

  return <Outlet />
}
