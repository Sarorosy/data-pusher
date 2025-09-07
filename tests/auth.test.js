// test/auth.test.js
const request = require("supertest");
const { expect } = require("chai");
const app = require("../app"); 

describe("Authentication API", () => {
  describe("POST /auth/signup", () => {
    it("should create a new user", async () => {
      const res = await request(app)
        .post("/auth/signup")
        .send({
          email: "testuser123@example.com",
          password: "password123",
        });
      
      expect(res.status).to.equal(201);
      expect(res.body).to.have.property("success", true);
    });

    it("should fail with invalid email", async () => {
      const res = await request(app)
        .post("/auth/signup")
        .send({
          email: "invalid-email",
          password: "password123",
        });
      
      expect(res.status).to.equal(400);
    });
  });

  describe("POST /auth/login", () => {
    it("should login with valid credentials", async () => {
      const res = await request(app)
        .post("/auth/login")
        .send({
          email: "testuser@example.com",
          password: "password123",
        });

      expect(res.status).to.equal(200);
      expect(res.body).to.have.property("token");
    });

    it("should reject wrong password", async () => {
      const res = await request(app)
        .post("/auth/login")
        .send({
          email: "testuser@example.com",
          password: "wrongpass",
        });

      expect(res.status).to.equal(401);
    });
  });
});
