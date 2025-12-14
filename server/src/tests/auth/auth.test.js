jest.setTimeout(20000);

const request = require("supertest");
const app = require("../../app");

describe("Auth API", () => {
    describe("POST /api/auth/register", () => {

        it("should register a new user", async () => {
            const response = await request(app)
                .post("/api/auth/register")
                .send({
                    name: "Test User",
                    email: "test@example.com",
                    password: "password123",
                });

            expect(response.statusCode).toBe(201);
            expect(response.body.message).toBe("User registered successfully");
        });

        it("should not allow duplicate email registration", async () => {
            const userData = {
                name: "Test User",
                email: "duplicate@example.com",
                password: "password123",
            };

            await request(app)
                .post("/api/auth/register")
                .send(userData);

            const response = await request(app)
                .post("/api/auth/register")
                .send(userData);

            expect(response.statusCode).toBe(409);
            expect(response.body.message).toBe("Email already exists");
        });

    });
    describe("POST /api/auth/login", () => {

        it("should login user with valid credentials and return token", async () => {
            // First register user
            await request(app)
                .post("/api/auth/register")
                .send({
                    name: "Login User",
                    email: "login@example.com",
                    password: "password123",
                });

            // Then login
            const response = await request(app)
                .post("/api/auth/login")
                .send({
                    email: "login@example.com",
                    password: "password123",
                });

            expect(response.statusCode).toBe(200);
            expect(response.body).toHaveProperty("token");
        });

        it("should not login with invalid password", async () => {
            const response = await request(app)
                .post("/api/auth/login")
                .send({
                    email: "login@example.com",
                    password: "wrongpassword",
                });

            expect(response.statusCode).toBe(401);
            expect(response.body.message).toBe("Invalid credentials");
        });

    });

});
