import z from "zod"
import { prisma } from "../prisma"
import { authProcedure, t } from "../trpc"
import { TRPCError } from "@trpc/server"

export const spaceRouter = t.router({
    list: authProcedure
        .query(({ ctx }) =>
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
        }),
    
    get: authProcedure
        .input(z.object({
            id: z.string()
        }))
        .query(async (opts) => {
            const space = await prisma.space.findUnique({
                where: {
                    id: opts.input.id
                },
                include: {
                    members: true,
                    pages: true
                }
            })
            const membership = space?.members.find(item => item.userId == opts.ctx.session.user.id)
            if (!membership) throw new TRPCError({
                message: "Unauthorised",
                code: "UNAUTHORIZED"
            })
            return space
        }),
    
    createPage: authProcedure
        .input(z.object({
            name: z.string(),
            spaceId: z.string()
        }))
        .mutation(async (opts) => {
            const space = await prisma.space.findUnique({
                where: {
                    id: opts.input.spaceId
                },
                include: {
                    members: true,
                    pages: true
                }
            })
            const membership = space?.members.find(item => item.userId == opts.ctx.session.user.id)
            if (!membership) throw new TRPCError({
                message: "Unauthorised",
                code: "UNAUTHORIZED"
            })
            const newPage = await prisma.page.create({
                data: {
                    name: opts.input.name,
                    spaceId: opts.input.spaceId,
                    content: {}
                }
            })
            return newPage
        })
})
