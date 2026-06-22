import { useState, type FormEvent } from 'react'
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

export function SignUpPage() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [form, setForm] = useState({
    email: '',
    password: '',
    passwordConfirm: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  function updateField(name: string, value: string) {
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setFormError('')
  }

  function validateForm() {
    const nextErrors: Record<string, string> = {}

    if (!validateEmail(form.email)) {
      nextErrors.email = '올바른 이메일 형식을 입력해주세요.'
    }

    if (!validatePassword(form.password)) {
      nextErrors.password = '비밀번호는 8자 이상이어야 합니다.'
    }

    if (form.password !== form.passwordConfirm) {
      nextErrors.passwordConfirm = '비밀번호 확인이 일치하지 않습니다.'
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
      const result = await authApi.signup(form.email.trim(), form.password)
      login(result.accessToken, result.user)
      navigate('/', { replace: true })
    } catch (error) {
      if (error instanceof ApiError) {
        setFormError(error.message)
      } else {
        setFormError('회원가입 중 오류가 발생했습니다.')
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthLayout>
      <BrandHeader
        description="이메일과 비밀번호를 등록하고 나만의 할 일 목록을 바로 시작하세요."
        title="나만의 할 일을 간단하게 관리하세요"
      />
      <PanelCard as="section" className="auth-card space-y-5">
        <form className="space-y-4" onSubmit={handleSubmit}>
          <FormField error={errors.email} htmlFor="signup-email" label="이메일">
            <Input
              autoComplete="email"
              hasError={Boolean(errors.email)}
              id="signup-email"
              onChange={(event) => updateField('email', event.target.value)}
              placeholder="user@example.com"
              type="email"
              value={form.email}
            />
          </FormField>
          <FormField error={errors.password} htmlFor="signup-password" label="비밀번호">
            <Input
              autoComplete="new-password"
              hasError={Boolean(errors.password)}
              id="signup-password"
              onChange={(event) => updateField('password', event.target.value)}
              placeholder="8자 이상 입력"
              type="password"
              value={form.password}
            />
          </FormField>
          <FormField
            error={errors.passwordConfirm}
            htmlFor="signup-password-confirm"
            label="비밀번호 확인"
          >
            <Input
              autoComplete="new-password"
              hasError={Boolean(errors.passwordConfirm)}
              id="signup-password-confirm"
              onChange={(event) => updateField('passwordConfirm', event.target.value)}
              placeholder="비밀번호를 다시 입력"
              type="password"
              value={form.passwordConfirm}
            />
          </FormField>
          <InlineMessage message={formError} />
          <Button disabled={isSubmitting} fullWidth type="submit">
            {isSubmitting ? '가입 중...' : '회원가입'}
          </Button>
        </form>
        <p className="text-sm text-neutral-500">
          이미 계정이 있나요?{' '}
          <Link className="font-medium text-brand-400 hover:text-brand-500" to="/login">
            로그인으로 이동
          </Link>
        </p>
      </PanelCard>
    </AuthLayout>
  )
}
