import { Router, Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

export default function userRouter(prisma: PrismaClient) {
  const router = Router();

  /**
   * @openapi
   * /users/{id}:
   *   get:
   *     summary: Get user by id
   *     tags: [Users]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: OK
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/User'
   *       400:
   *         description: Invalid id
   *       404:
   *         description: Not found
   */
  router.get("/:id", async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) return res.status(400).json({ error: "Invalid id" });

    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) return res.status(404).json({ error: "Not found" });
    res.json(user);
  });

  return router;
}