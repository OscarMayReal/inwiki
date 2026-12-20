"use client"

import type { AuthState } from "keystone-lib"
import { createContext, useCallback, useContext, useEffect, useMemo } from "react"
import { useAppAuth } from "./appAuth"
import { TRPCReactProvider } from "./trpc/client"

type AuthContextValue = {
  user: NonNullable<AuthState["data"]>["user"] | null
  isLoading: boolean
  signIn: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const auth = useAppAuth()

  const signIn = useCallback(() => {
    const next = window.location.pathname + window.location.search + window.location.hash
    window.location.href = `${process.env.NEXT_PUBLIC_KEYSTONE_FRONTEND_URL!}/appflow/${process.env.NEXT_PUBLIC_APP_ID}/acquire?redirect=${encodeURIComponent(window.location.origin + next)}`
  }, [])

  useEffect(() => {
    if (auth.loaded && !auth.data?.user) signIn()
  }, [auth.loaded, auth.data?.user, signIn])

  const value = useMemo<AuthContextValue>(() => ({
    user: auth.data?.user ?? null,
    isLoading: !auth.loaded,
    signIn,
  }), [auth.data?.user, auth.loaded, signIn])

  if (!auth.loaded || !auth.data?.user) {
    return <div className="p-6 text-sm text-muted-foreground">{auth.loaded ? "Redirecting to Keystone…" : "Checking your session…"}</div>
  }

  return (
    <AuthContext.Provider value={value}>
      <TRPCReactProvider
        key={auth.data?.sessionId ?? "anonymous"}
        sessionId={auth.data?.sessionId}
      >
        {children}
      </TRPCReactProvider>
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const value = useContext(AuthContext)
  if (!value) throw new Error("useAuth must be used inside AuthProvider")
  return value
}
