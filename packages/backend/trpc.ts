import { initTRPC, TRPCError } from "@trpc/server"
import { VerifySession } from "keystone-lib"
import { prisma } from "./prisma"

export const sessionIdContext = async (opts: { req: Request }) => {
  const authorization = opts.req.headers.get("authorization")
  const sessionId = authorization?.replace(/^Bearer\s+/i, "").trim() || null

  return { req: opts.req, sessionId }
}

export type SessionIdContext = Awaited<ReturnType<typeof sessionIdContext>>

export const t = initTRPC.context<SessionIdContext>().create()
export const router = t.router
export const publicProcedure = t.procedure

export const authProcedure = t.procedure.use(async ({ ctx, next }) => {
  if (!ctx.sessionId) {
    throw new TRPCError({
      code: "UNAUTHORIZED",
      message: "No session ID provided",
    })
  }

  try {
    const session = await VerifySession({
      sessionId: ctx.sessionId,
      appId: process.env.APP_ID!,
      keystoneUrl: process.env.KEYSTONE_URL!,
      appSecret: process.env.APP_SECRET!,
    })

    const tenant = await prisma.tenant.upsert({
      where: { id: session.tenant.id },
      update: {
        name: session.tenant.displayName ?? session.tenant.name,
        keystoneObject: JSON.parse(JSON.stringify(session.tenant)),
      },
      create: {
        id: session.tenant.id,
        name: session.tenant.displayName ?? session.tenant.name,
        keystoneObject: JSON.parse(JSON.stringify(session.tenant)),
      },
    })

    const user = await prisma.user.upsert({
      where: { id: session.user.id },
      update: {
        email: session.user.email ?? "",
        name: session.user.name ?? session.user.username ?? "Keystone user",
        keystoneObject: JSON.parse(JSON.stringify(session.user)),
        tenantId: tenant.id,
      },
      create: {
        id: session.user.id,
        email: session.user.email ?? "",
        name: session.user.name ?? session.user.username ?? "Keystone user",
        keystoneObject: JSON.parse(JSON.stringify(session.user)),
        tenantId: tenant.id,
      },
    })

    return next({ ctx: { ...ctx, session, tenant, user } })
  } catch (error) {
    console.warn("session verification failed:", error)
    throw new TRPCError({
      code: "UNAUTHORIZED",
      message: "Failed to verify session",
    })
  }
})
