// auth.test.js - Placeholder for Mini CRM Application
import request from "supertest";
import app from "../app.js"; // modify to export app instance

describe("Auth API", () => {
  it("should register a new user", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({ name: "Test", email: "test@example.com", password: "123456" });
    expect(res.statusCode).toEqual(201);
  });
});
