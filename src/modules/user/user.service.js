const prisma = require("../../config/prisma");

const updateUserRole = async (userId, role) => {
    return prisma.user.update({
        where: { id: userId },
        data: { role },
    });
};

const getUsers = async () => {
    return prisma.user.findMany({
        select: {
            id: true,
            email: true,
            role: true,
        },
    });
};

module.exports = {
    updateUserRole,
    getUsers,
};
