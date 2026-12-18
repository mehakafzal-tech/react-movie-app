import type { User } from 'firebase/auth'
import type { Dispatch, ReactNode, SetStateAction } from 'react'

export type AuthModel = Record<string, never>

export type AuthMode = 'login' | 'register'

export type AuthViewModel = {
  email: string
  setEmail: Dispatch<SetStateAction<string>>
  password: string
  setPassword: Dispatch<SetStateAction<string>>
  mode: AuthMode
  loading: boolean
  error: string | null
  handleSubmit: () => Promise<void>
  toggleMode: () => void
}

export type AuthStateCallback = (user: User | null, error?: Error) => void

export type AuthContextValue = {
  user: User | null
  authLoading: boolean
  logout: () => Promise<void>
}

export type AuthProviderProps = {
  children: ReactNode
}
