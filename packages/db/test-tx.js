const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
async function main() {
  try {
    await prisma.$transaction(async (tx) => {
      console.log("Acquiring lock...");
      await tx.$queryRaw`SELECT * FROM "Balance" WHERE "userId" = 1 FOR UPDATE`;
      console.log("Holding lock for 6 seconds...");
      await new Promise(r => setTimeout(r, 6000));
      console.log("Done waiting");
    });
  } catch (e) {
    console.error("Error:", e.message);
  } finally {
    prisma.$disconnect();
  }
}
main();
