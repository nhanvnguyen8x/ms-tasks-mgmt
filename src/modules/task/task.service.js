const prisma = require("../../config/prisma");

const createTask = async (data, currentUser) => {

    const { title, description, assignedToId } = data;

    return prisma.task.create({
        data: {
            title,
            description,
            assignedToId,
            createdById: currentUser.userId,
        },
    });
};

const getTasks = async (user) => {
    if (user.role === "ADMIN") {
        return prisma.task.findMany({
            include: {
                assignedTo: {
                    select: { id: true, email: true, role: true },
                },
            },
        });
    }

    return prisma.task.findMany({
        where: { assignedToId: user.userId },
    });
};

module.exports = {
    createTask,
    getTasks,
};
