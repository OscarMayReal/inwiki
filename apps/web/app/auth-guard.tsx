"use client"

import { Button } from "@workspace/ui/components/button"
import { useAuth } from "./auth-provider"

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const { user, isLoading, signIn } = useAuth()

  if (isLoading) return <div className="p-6 text-sm text-muted-foreground">Checking your session…</div>
  if (!user) {
    return (
      <div className="flex min-h-svh items-center justify-center p-6">
        <div className="flex max-w-sm flex-col gap-3 text-center">
          <h1 className="text-xl font-semibold">Sign in to InWiki</h1>
          <p className="text-sm text-muted-foreground">Use your Quntem Keystone account to continue.</p>
          <Button onClick={signIn}>Continue with Keystone</Button>
        </div>
      </div>
    )
  }

  return children
}
