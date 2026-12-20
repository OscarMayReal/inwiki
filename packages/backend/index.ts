import { fetchRequestHandler } from "@trpc/server/adapters/fetch"
import { appRouter } from "./router"
import { sessionIdContext } from "./trpc"

export { appRouter } from "./router"
export type { AppRouter } from "./router"

const corsHeaders = {
  "Access-Control-Allow-Credentials": "true",
  "Access-Control-Allow-Headers": "content-type, authorization",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Origin":
    process.env.WEB_ORIGIN ?? "http://localhost:3700",
}

const server = Bun.serve({
  port: Number(process.env.PORT ?? 3701),
  fetch(request) {
    const url = new URL(request.url)

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders })
    }

    if (!url.pathname.startsWith("/trpc")) {
      return new Response("Not found", { status: 404 })
    }

    return fetchRequestHandler({
      endpoint: "/trpc",
      req: request,
      router: appRouter,
      createContext: () => sessionIdContext({ req: request }),
      responseMeta: () => ({ headers: corsHeaders }),
    })
  },
})

console.log(`tRPC server listening on ${server.url}`)
