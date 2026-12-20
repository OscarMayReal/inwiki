"use client"

import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { httpBatchLink } from "@trpc/client"
import { createTRPCReact } from "@trpc/react-query"
import type { AppRouter } from "backend/router"
import { useState } from "react"

const trpc = createTRPCReact<AppRouter>()

function getApiUrl() {
  return `${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3701"}/trpc`
}

export function TRPCReactProvider({
  children,
  sessionId,
}: {
  children: React.ReactNode
  sessionId?: string | null
}) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            retry: (failureCount, error) => {
              const code = (error as { data?: { code?: string } }).data?.code
              if (
                code === "UNAUTHORIZED" ||
                code === "FORBIDDEN" ||
                code === "NOT_FOUND" ||
                code === "BAD_REQUEST"
              ) {
                return false
              }

              return failureCount < 3
            },
            refetchOnWindowFocus: (query) => query.state.status !== "error",
          },
        },
      })
  )
  const [trpcClient] = useState(() =>
    trpc.createClient({
      links: [
        httpBatchLink({
          url: getApiUrl(),
          headers: () => ({
            authorization: sessionId ? `Bearer ${sessionId}` : "",
          }),
        }),
      ],
    })
  )

  return (
    <trpc.Provider client={trpcClient} queryClient={queryClient}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </trpc.Provider>
  )
}

export { trpc }
