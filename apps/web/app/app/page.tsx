"use client"

import { useTRPC } from "@/app/trpc/client"
import { useQuery } from "@tanstack/react-query"
import { AuthGuard } from "@/app/auth-guard"

export default function InWikiHome() {
  const trpc = useTRPC()
  const health = useQuery(trpc.health.queryOptions())

  return <AuthGuard>
    <div className="p-6 pt-20">
      <p className="text-sm text-muted-foreground">
        Backend status: {health.data?.status ?? (health.isPending ? "checking…" : "unavailable")}
      </p>
    </div>
  </AuthGuard>
}
