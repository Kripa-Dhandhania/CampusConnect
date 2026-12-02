
const request = require("supertest");
const app = require("../src/server");

describe("CampusConnect Backend Tests", () => {

    // Test 1: Health check
    test("GET /api/health should return Healthy status", async () => {

        const response = await request(app).get("/api/health");

        expect(response.statusCode).toBe(200);
        expect(response.body.status).toBe("Healthy");
        expect(response.body.application).toBe("CampusConnect");

    });

    // Test 2: Application statistics
    test("GET /api/stats should return application statistics", async () => {

        const response = await request(app).get("/api/stats");

        expect(response.statusCode).toBe(200);
        expect(response.body.application).toBe("CampusConnect");
        expect(response.body.status).toBe("Online");
        expect(typeof response.body.uptime).toBe("number");
        expect(typeof response.body.totalRequests).toBe("number");

    });

    // Test 3: Prometheus metrics
    test("GET /metrics should return Prometheus metrics", async () => {

        const response = await request(app).get("/metrics");

        expect(response.statusCode).toBe(200);
        expect(response.text).toContain(
            "campusconnect_http_requests_total"
        );

        expect(response.text).toContain(
            "campusconnect_http_request_duration_seconds"
        );

    });

    // Test 4: Frontend availability
    test("GET / should load the CampusConnect frontend", async () => {

        const response = await request(app).get("/");

        expect(response.statusCode).toBe(200);
        expect(response.text).toContain("CampusConnect");

    });

});
