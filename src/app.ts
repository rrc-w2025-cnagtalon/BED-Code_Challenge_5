import express, { Express } from "express";
import resourcesRoutes from "./api/v1/routes/resourceRoutes";
import { getHelmetConfig } from "../src/config/helmetConfig";
import { getCorsOptions } from "../src/config/corsConfig";
import cors from "cors";
import setupSwagger from "../src/config/swagger";
import dotenv from "dotenv";

// Initialize Express application
const app: Express = express();

app.use(getHelmetConfig());
app.use(cors(getCorsOptions()));
app.use(express.json());

// Define a route
app.get("/", (req, res) => {
    res.send("Hello, World!");
});
// Use resource routes
app.use("/api/v1/resources", resourcesRoutes);   

app.get("/api/v1/health", (req, res) => {
    res.json({
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0",
    });
});

setupSwagger(app);

export default app;