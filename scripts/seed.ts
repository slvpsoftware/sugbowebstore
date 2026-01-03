import { PrismaClient } from "@prisma/client";
import 'dotenv/config'
import { PrismaPg } from '@prisma/adapter-pg'

const connectionString = `${process.env.DATABASE_URL}`

const adapter = new PrismaPg({ connectionString })
const prisma = new PrismaClient({ adapter })


async function main() {
  console.log("Seeding database...");

  // Create initial invite codes
  const inviteCodes = [
    "DEMO-2024-001",
    "DEMO-2024-002",
    "DEMO-2024-003",
  ];

  for (const code of inviteCodes) {
    await prisma.inviteCode.upsert({
      where: { code },
      update: {},
      create: { code },
    });
    console.log(`Created invite code: ${code}`);
  }

  console.log("Seeding completed!");
}

main()
  .catch((e) => {
    console.error("Error seeding database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
