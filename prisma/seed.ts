import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.user.createMany({
    data: [
      { name: "María José Treviño" },
      { name: "Diego Abarca" },
      { name: "Pamela Nájera" },
      { name: "Héctor Lozano" }
    ]
  });
  console.log("Seed complete");
}

main().finally(() => prisma.$disconnect());