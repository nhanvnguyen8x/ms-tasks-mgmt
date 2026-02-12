const taskService = require("../task.service");
const prisma = require("../../../config/prisma");

jest.mock("../../../config/prisma", () => ({
    task: {
        create: jest.fn(),
        findMany: jest.fn(),
    },
}));

describe("Task Service", () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe("createTask", () => {
        it("should create task with createdById from token", async () => {
            const mockTask = {
                id: "1",
                title: "Test Task",
            };

            prisma.task.create.mockResolvedValue(mockTask);

            const result = await taskService.createTask(
                {
                    title: "Test Task",
                    assignedToId: "2",
                },
                { userId: "1" }
            );

            expect(prisma.task.create).toHaveBeenCalledWith({
                data: expect.objectContaining({
                    title: "Test Task",
                    createdById: "1",
                }),
            });

            expect(result).toEqual(mockTask);
        });
    });
});
