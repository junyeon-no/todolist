import { Navigate, Route, Routes } from 'react-router-dom'
import { LoginPage } from './pages/login-page'
import { SignUpPage } from './pages/signup-page'
import { TodosPage } from './pages/todos-page'
import { AuthRedirectRoute } from './routes/auth-redirect-route'
import { ProtectedRoute } from './routes/protected-route'

function App() {
  return (
    <Routes>
      <Route element={<AuthRedirectRoute />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
      </Route>
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<TodosPage />} />
      </Route>
      <Route path="*" element={<Navigate replace to="/" />} />
    </Routes>
  )
}

export default App
