import { PrismaClient } from "../generated/prisma/client";
import bcrypt from "bcryptjs";

const db = new PrismaClient();

async function main() {
  const password = "12345678";
  const hashedPassword = await bcrypt.hash(password, 12);

  await db.user.create({
    data: {
      firstName: "Admin",
      lastName: "User",
      email: "admin@user.com",
      isEmailVerified: true,
      hashedPassword,
    },
  });
}
main()
  .then(async () => {
    await db.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await db.$disconnect();
    process.exit(1);
  });
