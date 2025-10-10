import type { PrismaClient } from "@prisma/client";

type Ctx = { prisma: PrismaClient };

export const resolvers = {
  Query: {
    user: async (_: unknown, { id }: { id: string }, ctx: Ctx) => {
      const intId = Number(id);
      if (Number.isNaN(intId)) return null;
      return ctx.prisma.user.findUnique({ where: { id: intId } });
    },
  },
};