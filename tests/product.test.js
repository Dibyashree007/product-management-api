require("dotenv").config();

const request = require("supertest");
const mongoose = require("mongoose");

const app = require("../src/app");
const connectDatabase = require("../src/config/database");

describe("Product API", () => {

    beforeAll(async () => {
        await connectDatabase();
    });

    afterAll(async () => {
        await mongoose.connection.close();
    });

    test("GET / should return API status", async () => {
        const response = await request(app)
            .get("/");

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
    });

    test("POST /api/v1/products should reject invalid data", async () => {
        const response = await request(app)
            .post("/api/v1/products")
            .send({
                name: "",
                description: "",
                price: -100,
                category: "",
                stock: -5
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.success).toBe(false);
    });

    test("GET /api/v1/products should return products", async () => {
        const response = await request(app)
            .get("/api/v1/products");

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.data).toHaveProperty("products");
        expect(response.body.data).toHaveProperty("pagination");
    });

    test("GET /api/v1/products should support pagination", async () => {
        const response = await request(app)
            .get("/api/v1/products?page=1&limit=2");

        expect(response.statusCode).toBe(200);
        expect(response.body.data.pagination.currentPage).toBe(1);
        expect(response.body.data.pagination.itemsPerPage).toBe(2);
    });

    test("GET /api/v1/products should support search", async () => {
        const response = await request(app)
            .get("/api/v1/products?search=Samsung");

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
    });

    test("GET /api/v1/products should support filtering", async () => {
        const response = await request(app)
            .get("/api/v1/products?category=Electronics");

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
    });

    test("GET /api/v1/products should support sorting", async () => {
        const response = await request(app)
            .get("/api/v1/products?sortBy=price&sortOrder=asc");

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
    });
});