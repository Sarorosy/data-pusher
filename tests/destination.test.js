// test/destination.test.js
const request = require("supertest");
const { expect } = require("chai");
const app = require("../app");

let token;

before(async () => {
  // login admin first
  const res = await request(app)
    .post("/auth/login")
    .send({ email: "admin@gmail.com", password: "123456" });

  token = res.body.token;
});

describe("Destination API", () => {
  it("should create a new destination", async () => {
    const res = await request(app)
      .post("/destinations")
      .set("Authorization", `Bearer ${token}`)
      .send({
        account_id: 1,
        url: "https://webhook.site/test",
        method: "POST",
        headers: { "Content-Type": "application/json" }
      });

    expect(res.status).to.equal(200);
    expect(res.body).to.have.property("destination");
  });

  it("should get all destinations", async () => {
    const res = await request(app)
      .get("/destinations")
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).to.equal(200);
    expect(res.body).to.have.property("success", true);
  });
});
