import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/use-auth'

export function ProtectedRoute() {
  const { accessToken } = useAuth()

  if (!accessToken) {
    return <Navigate replace to="/login" />
  }

  return <Outlet />
}
