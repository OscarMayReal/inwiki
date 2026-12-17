"use client"

import { useTRPC } from "@/app/trpc/client"
import { useQuery } from "@tanstack/react-query"

export default function InWikiHome() {
  const trpc = useTRPC()
  const health = useQuery(trpc.health.queryOptions())

  return (
    <div className="p-6 pt-20">
      <p className="text-sm text-muted-foreground">
        Backend status:{" "}
        {health.data?.status ??
          (health.isPending ? "checking…" : "unavailable")}
      </p>
    </div>
  )
}
