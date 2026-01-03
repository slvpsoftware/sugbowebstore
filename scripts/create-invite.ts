import { PrismaClient } from "@prisma/client";
import 'dotenv/config'
import { PrismaPg } from '@prisma/adapter-pg'

const connectionString = `${process.env.DATABASE_URL}`

const adapter = new PrismaPg({ connectionString })
const prisma = new PrismaClient({ adapter })
async function main() {
  const code = process.argv[2];

  if (!code) {
    console.error("Usage: npm run create-invite <code>");
    process.exit(1);
  }

  try {
    const inviteCode = await prisma.inviteCode.create({
      data: { code },
    });

    console.log(`✓ Created invite code: ${inviteCode.code}`);
  } catch (error: any) {
    if (error.code === "P2002") {
      console.error(`✗ Error: Invite code "${code}" already exists`);
    } else {
      console.error("✗ Error creating invite code:", error.message);
    }
    process.exit(1);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
