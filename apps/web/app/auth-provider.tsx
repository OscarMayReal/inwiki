"use client"

import type { AuthState } from "keystone-lib"
import { createContext, useContext, useEffect, useMemo } from "react"
import { setSessionId } from "./session"
import { useAppAuth } from "./appAuth"

type AuthContextValue = {
  user: NonNullable<AuthState["data"]>["user"] | null
  isLoading: boolean
  signIn: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const auth = useAppAuth()

  useEffect(() => {
    setSessionId(auth.data?.sessionId ?? null)
  }, [auth.data?.sessionId])

  const value = useMemo<AuthContextValue>(() => ({
    user: auth.data?.user ?? null,
    isLoading: !auth.loaded,
    signIn: () => {
      const next = window.location.pathname + window.location.search
      window.location.href = `${process.env.NEXT_PUBLIC_KEYSTONE_FRONTEND_URL!}/appflow/${process.env.NEXT_PUBLIC_APP_ID}/acquire?redirect=${encodeURIComponent(window.location.origin + next)}`
    },
  }), [auth.data?.user, auth.loaded])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const value = useContext(AuthContext)
  if (!value) throw new Error("useAuth must be used inside AuthProvider")
  return value
}
