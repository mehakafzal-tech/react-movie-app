import type { FormEvent } from 'react'
import { useAuthViewModel } from './useAuthViewModel'
import './AuthView.css'

export function AuthView() {
  const {
    email,
    setEmail,
    password,
    setPassword,
    mode,
    loading,
    error,
    handleSubmit,
    toggleMode,
  } = useAuthViewModel()

  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    void handleSubmit()
  }

  const isRegistering = mode === 'register'

  return (
    <main className="auth-page">
      <form className="auth-form" onSubmit={handleFormSubmit}>
        <h1>{isRegistering ? 'Create Account' : 'Login'}</h1>

        <label htmlFor="auth-email">Email</label>
        <input
          id="auth-email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <label htmlFor="auth-password">Password</label>
        <input
          id="auth-password"
          name="password"
          type="password"
          autoComplete={isRegistering ? 'new-password' : 'current-password'}
          minLength={6}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        {error && (
          <p className="auth-form__error" role="alert">
            {error}
          </p>
        )}

        <button className="auth-form__submit" type="submit" disabled={loading}>
          {loading
            ? 'Please wait...'
            : isRegistering
              ? 'Create Account'
              : 'Login'}
        </button>

        <button
          className="auth-form__toggle"
          type="button"
          onClick={toggleMode}
          disabled={loading}
        >
          {isRegistering
            ? 'Already have an account? Login'
            : 'Need an account? Create one'}
        </button>
      </form>
    </main>
  )
}

export default AuthView
