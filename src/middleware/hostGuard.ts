import type { Request, Response, NextFunction } from "express";
import cors from "cors";

export const allowedHost = process.env.ALLOWED_HOST || "example.com";

// CORS solo permite peticiones desde el origen permitido (navegador)
export const corsMiddleware = cors({
  origin(origin, callback) {
    // Permite herramientas sin header Origin (curl/Postman)
    if (!origin) return callback(null, true);
    if (origin.includes(allowedHost)) return callback(null, true);
    return callback(new Error("Not allowed by CORS"));
  },
});

// Para cualquier request (REST/GraphQL), valida Host/X-Forwarded-Host
export function hostGuard(req: Request, res: Response, next: NextFunction) {
  const hostHeader = (req.headers["x-forwarded-host"] || req.headers.host || "") as string;
  const originHeader = (req.headers.origin || "") as string;

  const allowed = hostHeader.includes(allowedHost) || originHeader.includes(allowedHost);
  if (!allowed) {
    return res.status(403).json({ error: "Forbidden: host not allowed" });
  }
  next();
}