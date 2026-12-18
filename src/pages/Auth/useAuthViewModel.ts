import { useState } from 'react'
import type { AuthMode, AuthViewModel } from '../../types/Auth'
import { login, register } from './AuthModel'

export function useAuthViewModel(): AuthViewModel {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [mode, setMode] = useState<AuthMode>('login')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(): Promise<void> {
    setLoading(true)
    setError(null)

    try {
      if (mode === 'login') {
        await login(email, password)
      } else {
        await register(email, password)
      }

      setPassword('')
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : 'Authentication failed. Please try again.',
      )
    } finally {
      setLoading(false)
    }
  }

  function toggleMode(): void {
    setMode((currentMode) =>
      currentMode === 'login' ? 'register' : 'login',
    )
    setError(null)
  }

  return {
    email,
    setEmail,
    password,
    setPassword,
    mode,
    loading,
    error,
    handleSubmit,
    toggleMode,
  }
}
