import express, { type Express } from "express";
import helmet from "helmet";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./swagger";
import userRouter from "./routes/user.routes";
import { PrismaClient } from "@prisma/client";
import { corsMiddleware, hostGuard } from "./middleware/hostGuard";
import { mountGraphQL } from "./graphql";

export class App {
  private static _instance: App;
  public readonly app: Express;
  public readonly prisma: PrismaClient;

  private constructor() {
    this.app = express();
    this.prisma = new PrismaClient();
    this.configure();
    this.routes();
  }

  public static get instance(): App {
    if (!this._instance) this._instance = new App();
    return this._instance;
  }

  private configure() {
    this.app.use(helmet({ contentSecurityPolicy: false, crossOriginEmbedderPolicy: false }));
    this.app.use(express.json());

    // Seguridad de dominio
    this.app.use(corsMiddleware);
    this.app.use(hostGuard);

    // Swagger UI 
    this.app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

    // Healthcheck
    this.app.get("/health", (_req, res) => res.json({ status: "ok" }));
  }

  private routes() {
    // REST
    this.app.use("/users", userRouter(this.prisma));

    // GraphQL
    void mountGraphQL(this.app, this.prisma);
  }
}