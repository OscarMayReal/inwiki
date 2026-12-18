import { z } from "zod"
import { authProcedure, publicProcedure as procedure, router } from "./trpc"
import { spaceRouter } from "./routers/space"

export const appRouter = router({
  health: procedure.query(() => ({
    status: "ok" as const,
    service: "inwiki-backend" as const,
  })),
  hello: procedure
    .input(z.object({ name: z.string().min(1) }))
    .query(({ input }) => ({ greeting: `Hello, ${input.name}!` })),
  privateHealth: authProcedure.query(({ ctx }) => ({
    status: "ok" as const,
    user: ctx.session.user,
  })),
  space: spaceRouter
})

export type AppRouter = typeof appRouter
