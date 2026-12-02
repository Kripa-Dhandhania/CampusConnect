
const express = require("express");
const client = require("prom-client");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Prometheus registry
const register = new client.Registry();

client.collectDefaultMetrics({
    register,
    prefix: "campusconnect_"
});

// Track total HTTP requests
let requestCount = 0;

const totalRequests = new client.Counter({
    name: "campusconnect_http_requests_total",
    help: "Total number of HTTP requests",
    labelNames: ["method", "route", "status"]
});

register.registerMetric(totalRequests);

// Track HTTP response duration
const requestDuration = new client.Histogram({
    name: "campusconnect_http_request_duration_seconds",
    help: "HTTP request duration in seconds",
    labelNames: ["method", "route"],
    buckets: [0.1, 0.5, 1, 2, 5]
});

register.registerMetric(requestDuration);

// Middleware for request monitoring
app.use((req, res, next) => {

    const start = Date.now();

    res.on("finish", () => {

        const route = req.route?.path || req.path;

        requestCount++;

        totalRequests.inc({
            method: req.method,
            route: route,
            status: res.statusCode
        });

        requestDuration.observe(
            {
                method: req.method,
                route: route
            },
            (Date.now() - start) / 1000
        );

    });

    next();
});

// Serve frontend files
app.use(express.static(path.join(__dirname, "../public")));

// Health check API
app.get("/api/health", (req, res) => {

    res.json({
        status: "Healthy",
        application: "CampusConnect",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV || "development"
    });

});

// Application statistics API
app.get("/api/stats", (req, res) => {

    res.json({
        application: "CampusConnect",
        status: "Online",
        uptime: process.uptime(),
        totalRequests: requestCount,
        nodeVersion: process.version,
        environment: process.env.NODE_ENV || "development"
    });

});

// Prometheus metrics endpoint
app.get("/metrics", async (req, res) => {

    res.set("Content-Type", register.contentType);

    res.end(await register.metrics());

});

// Start server
if (require.main === module) {

    app.listen(PORT, "0.0.0.0", () => {
        console.log(
            `CampusConnect running on http://localhost:${PORT}`
        );
    });

}

module.exports = app;
