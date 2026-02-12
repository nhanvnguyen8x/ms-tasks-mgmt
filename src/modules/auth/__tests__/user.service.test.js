const authService = require("../auth.service");
const prisma = require("../../../config/prisma");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

jest.mock("../../../config/prisma", () => ({
    user: {
        findUnique: jest.fn(),
        create: jest.fn(),
    },
}));

jest.mock("bcrypt");
jest.mock("jsonwebtoken");

describe("Auth Service Unit Test", () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe("register", () => {
        it("should register successfully", async () => {
            prisma.user.findUnique.mockResolvedValue(null);
            bcrypt.hash.mockResolvedValue("hashedPassword");

            prisma.user.create.mockResolvedValue({
                id: "1",
                email: "test@test.com",
                role: "USER",
            });

            const result = await authService.register({
                email: "test@test.com",
                password: "123456",
            });

            expect(prisma.user.findUnique).toHaveBeenCalledWith({
                where: { email: "test@test.com" },
            });

            expect(bcrypt.hash).toHaveBeenCalledWith("123456", 10);

            expect(prisma.user.create).toHaveBeenCalled();

            expect(result).toEqual({
                id: "1",
                email: "test@test.com",
                role: "USER",
            });
        });

        it("should throw error if email already existing", async () => {
            prisma.user.findUnique.mockResolvedValue({
                id: "1",
                email: "test@test.com",
            });

            await expect(
                authService.register({
                    email: "test@test.com",
                    password: "123456",
                })
            ).rejects.toThrow("Email already existing");
        });
    });


    describe("login", () => {
        it("should login successfully", async () => {
            prisma.user.findUnique.mockResolvedValue({
                id: "1",
                email: "test@test.com",
                password: "hashedPassword",
                role: "USER",
            });

            bcrypt.compare.mockResolvedValue(true);
            jwt.sign.mockReturnValue("mockedToken");

            const result = await authService.login({
                email: "test@test.com",
                password: "123456",
            });

            expect(prisma.user.findUnique).toHaveBeenCalledWith({
                where: { email: "test@test.com" },
            });

            expect(bcrypt.compare).toHaveBeenCalledWith(
                "123456",
                "hashedPassword"
            );

            expect(jwt.sign).toHaveBeenCalledWith(
                {
                    userId: "1",
                    role: "USER",
                },
                process.env.JWT_SECRET,
                { expiresIn: "1d" }
            );

            expect(result).toEqual({
                token: "mockedToken",
            });
        });

        it("should throw error if user not found", async () => {
            prisma.user.findUnique.mockResolvedValue(null);

            await expect(
                authService.login({
                    email: "notfound@test.com",
                    password: "123456",
                })
            ).rejects.toThrow("Invalid email");
        });

        it("should throw error if password is incorrect", async () => {
            prisma.user.findUnique.mockResolvedValue({
                id: "1",
                email: "test@test.com",
                password: "hashedPassword",
            });

            bcrypt.compare.mockResolvedValue(false);

            await expect(
                authService.login({
                    email: "test@test.com",
                    password: "wrong",
                })
            ).rejects.toThrow("Invalid password");
        });
    });
});
