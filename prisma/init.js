const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcrypt");

const prisma = new PrismaClient();

async function main() {
    const hashedPassword = await bcrypt.hash("134566", 10);

    await prisma.user.upsert({
        where: { email: "nhanvnguyen8x@gmail.com" },
        update: {},
        create: {
            email: "nhanvnguyen8x@gmail.com",
            password: hashedPassword,
            role: "ADMIN",
        },
    });

    console.log("Init admin user successfully");
}

main()
    .then(() => prisma.$disconnect())
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
