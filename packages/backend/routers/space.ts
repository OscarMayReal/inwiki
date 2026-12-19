import z from "zod"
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
  create: authProcedure
    .input(z.object({
        name: z.string()
    }))
    .mutation(async (opts) => {
        const space = await prisma.space.create({
            data: {
                name: opts.input.name,
                tenantId: opts.ctx.user.tenantId,
                ownedById: opts.ctx.user.id,
                members: {
                    create: {
                        userId: opts.ctx.user.id
                    }
                }
            }
        })
        return space
    })
})
