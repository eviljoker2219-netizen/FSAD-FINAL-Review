"use client"

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react"
import type { User, UserRole } from "@/lib/types"
import {
  getStoredUser,
  setStoredUser,
  clearStoredUser,
  authenticateUser,
  registerUser,
} from "@/lib/storage"

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => { success: boolean; error?: string }
  signup: (data: {
    name: string
    email: string
    password: string
    role: UserRole
  }) => { success: boolean; error?: string }
  logout: () => void
  isRole: (role: UserRole) => boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const stored = getStoredUser()
    setUser(stored)
    setIsLoading(false)
  }, [])

  const login = useCallback(
    (email: string, password: string): { success: boolean; error?: string } => {
      const found = authenticateUser(email, password)
      if (!found) {
        return { success: false, error: "Invalid email or password" }
      }
      setStoredUser(found)
      setUser(found)
      return { success: true }
    },
    []
  )

  const signup = useCallback(
    (data: {
      name: string
      email: string
      password: string
      role: UserRole
    }): { success: boolean; error?: string } => {
      const result = registerUser(data)
      if (!result.success) {
        return { success: false, error: result.error }
      }
      if (result.user) {
        setStoredUser(result.user)
        setUser(result.user)
      }
      return { success: true }
    },
    []
  )

  const logout = useCallback(() => {
    clearStoredUser()
    setUser(null)
  }, [])

  const isRole = useCallback(
    (role: UserRole) => user?.role === role,
    [user]
  )

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signup, logout, isRole }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
