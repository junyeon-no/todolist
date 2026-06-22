import { useEffect, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthLayout } from '../components/auth/auth-layout'
import { BrandHeader } from '../components/auth/brand-header'
import { Button } from '../components/ui/button'
import { FormField } from '../components/ui/form-field'
import { InlineMessage } from '../components/ui/inline-message'
import { Input } from '../components/ui/input'
import { PanelCard } from '../components/ui/panel-card'
import { useAuth } from '../hooks/use-auth'
import { ApiError, authApi } from '../lib/api'
import { validateEmail, validatePassword } from '../lib/validators'

export function LoginPage() {
  const navigate = useNavigate()
  const { clearSessionMessage, login, sessionMessage } = useAuth()
  const [form, setForm] = useState({
    email: '',
    password: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    return () => {
      clearSessionMessage()
    }
  }, [clearSessionMessage])

  function updateField(name: string, value: string) {
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setFormError('')
  }

  function validateForm() {
    const nextErrors: Record<string, string> = {}

    if (!validateEmail(form.email)) {
      nextErrors.email = '이메일과 비밀번호를 모두 입력해야 합니다.'
    }

    if (!validatePassword(form.password)) {
      nextErrors.password = '이메일과 비밀번호를 모두 입력해야 합니다.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    try {
      const result = await authApi.login(form.email.trim(), form.password)
      login(result.accessToken, result.user)
      navigate('/', { replace: true })
    } catch (error) {
      if (error instanceof ApiError) {
        setFormError(error.message)
      } else {
        setFormError('로그인 중 오류가 발생했습니다.')
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthLayout>
      <BrandHeader
        description="다시 로그인하고 오늘 처리할 할 일 목록을 이어서 확인하세요."
        title="다시 로그인하고 할 일 목록을 확인하세요"
      />
      <PanelCard as="section" className="auth-card space-y-5">
        <form className="space-y-4" onSubmit={handleSubmit}>
          <FormField error={errors.email} htmlFor="login-email" label="이메일">
            <Input
              autoComplete="email"
              hasError={Boolean(errors.email)}
              id="login-email"
              onChange={(event) => updateField('email', event.target.value)}
              placeholder="user@example.com"
              type="email"
              value={form.email}
            />
          </FormField>
          <FormField error={errors.password} htmlFor="login-password" label="비밀번호">
            <Input
              autoComplete="current-password"
              hasError={Boolean(errors.password)}
              id="login-password"
              onChange={(event) => updateField('password', event.target.value)}
              placeholder="비밀번호 입력"
              type="password"
              value={form.password}
            />
          </FormField>
          <InlineMessage message={formError || sessionMessage} />
          <Button disabled={isSubmitting} fullWidth type="submit">
            {isSubmitting ? '로그인 중...' : '로그인'}
          </Button>
        </form>
        <p className="text-sm text-neutral-500">
          계정이 없나요?{' '}
          <Link className="font-medium text-brand-400 hover:text-brand-500" to="/signup">
            회원가입으로 이동
          </Link>
        </p>
      </PanelCard>
    </AuthLayout>
  )
}
