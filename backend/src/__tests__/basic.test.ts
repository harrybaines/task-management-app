import request from "supertest";
import app from "../app";

describe("Basic API endpoints", () => {
  it("GET /api/health returns healthy", async () => {
    const res = await request(app).get("/api/health").expect(200);
    expect(res.body.success).toBe(true);
    expect(res.body.message).toBeDefined();
  });

  it("GET / returns API root info", async () => {
    const res = await request(app).get("/").expect(200);
    expect(res.body.success).toBe(true);
    expect(res.body.message).toMatch(/Task Management API/i);
  });

  it("non-existent route returns 404 JSON", async () => {
    const res = await request(app).get("/does-not-exist").expect(404);
    expect(res.body.success).toBe(false);
    expect(res.body.message).toMatch(/not found/i);
  });
});
