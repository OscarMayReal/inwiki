"use client"

import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { createTRPCClient, httpBatchLink, routerType } from "@trpc/client"
import { createTRPCContext } from "@trpc/tanstack-react-query"
import type { AppRouter } from "backend/router"
import { useState } from "react"
import { getSessionId } from "@/app/session"

const { TRPCProvider, useTRPC, useTRPCClient } = createTRPCContext<AppRouter>()

function getApiUrl() {
  return `${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001"}/trpc`
}

export function TRPCReactProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient())
  const [trpcClient] = useState(() =>
    createTRPCClient<AppRouter>({
      router: routerType<AppRouter>(),
      links: [
        httpBatchLink({
          url: getApiUrl(),
          headers: () => {
            const token = getSessionId()
            return token ? { authorization: `Bearer ${token}` } : {}
          },
          fetch(url, options) {
            return fetch(url, { ...options, credentials: "include" })
          },
        }),
      ],
    })
  )

  return (
    <QueryClientProvider client={queryClient}>
      <TRPCProvider trpcClient={trpcClient} queryClient={queryClient}>
        {children}
      </TRPCProvider>
    </QueryClientProvider>
  )
}

export { useTRPC, useTRPCClient }
