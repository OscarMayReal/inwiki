import { prisma } from "../prisma"
import { authProcedure, t } from "../trpc"

export const spaceRouter = t.router({
  list: authProcedure.query(({ ctx }) =>
    prisma.space.findMany({
      where: {
        tenantId: ctx.tenant.id,
        OR: [
          { ownedById: ctx.user.id },
          { members: { some: { userId: ctx.user.id } } },
        ],
      },
      orderBy: { createdAt: "desc" },
    })
  ),
  create: authProcedure.mutation(async (opts) => {
    
  })
})
