import type { Express } from "express";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";
import bodyParser from "body-parser";
import { typeDefs } from "./typeDefs";
import { resolvers } from "./resolvers";
import type { PrismaClient } from "@prisma/client";

export async function mountGraphQL(app: Express, prisma: PrismaClient) {
  const server = new ApolloServer({ typeDefs, resolvers });
  await server.start();
  app.use("/graphql", bodyParser.json(), expressMiddleware(server, {
    context: async () => ({ prisma })
  }));
}