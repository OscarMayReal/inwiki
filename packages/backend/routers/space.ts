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
                            userId: opts.ctx.user.id,
                            role: "OWNER"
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

    getMembership: authProcedure
        .input(z.object({
            spaceId: z.string()
        }))
        .query(async (opts) => {
            const membership = await prisma.spaceMember.findUnique({
                where: {
                    spaceId_userId: {
                        spaceId: opts.input.spaceId,
                        userId: opts.ctx.user.id
                    }
                }
            })
            return membership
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
            if (!space) throw new TRPCError({
                message: "Space not found",
                code: "NOT_FOUND"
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
                    content: [{
                        type: "p",
                        children: [{ text: "" }]
                    }]
                }
            })
            return newPage
        }),

    getPage: authProcedure
        .input(z.object({
            id: z.string()
        }))
        .query(async (opts) => {
            const page = await prisma.page.findUnique({
                where: {
                    id: opts.input.id
                },
                include: {
                    space: {
                        include: {
                            members: true
                        }
                    }
                }
            })
            if (!page) throw new TRPCError({
                message: "Page not found",
                code: "NOT_FOUND"
            })
            const membership = page?.space?.members.find(item => item.userId == opts.ctx.session.user.id)
            if (!membership) throw new TRPCError({
                message: "Unauthorised",
                code: "UNAUTHORIZED"
            })
            return page
        }),

    updatePage: authProcedure
        .input(z.object({
            id: z.string(),
            content: z.any().optional(),
            name: z.string().optional()
        }))
        .mutation(async (opts) => {
            const page = await prisma.page.findUnique({
                where: {
                    id: opts.input.id
                },
                include: {
                    space: {
                        include: {
                            members: true
                        }
                    }
                }
            })
            if (!page) throw new TRPCError({
                message: "Page not found",
                code: "NOT_FOUND"
            })
            const membership = page?.space?.members.find(item => item.userId == opts.ctx.session.user.id)
            if (!membership || membership.role == "VIEWER") throw new TRPCError({
                message: "Unauthorised",
                code: "UNAUTHORIZED"
            })
            const newPage = await prisma.page.update({
                where: {
                    id: opts.input.id
                },
                data: {
                    ...(opts.input.content !== undefined && { content: opts.input.content }),
                    ...(opts.input.name !== undefined && { name: opts.input.name })
                }
            })
            return newPage
        }),

    deletePage: authProcedure
        .input(z.object({
            id: z.string()
        }))
        .mutation(async (opts) => {
            const page = await prisma.page.findUnique({
                where: {
                    id: opts.input.id
                },
                include: {
                    space: {
                        include: {
                            members: true
                        }
                    }
                }
            })
            if (!page) throw new TRPCError({
                message: "Page not found",
                code: "NOT_FOUND"
            })
            const membership = page?.space?.members.find(item => item.userId == opts.ctx.session.user.id)
            if (!membership || membership.role == "VIEWER") throw new TRPCError({
                message: "Unauthorised",
                code: "UNAUTHORIZED"
            })
            const deletePage = await prisma.page.delete({
                where: {
                    id: opts.input.id
                }
            })
            return deletePage
        })
})
