require("dotenv").config();

const express = require("express");
const helmet = require("helmet");

const app = express();
const port = Number(process.env.PORT || 4100);
const serviceName =
  process.env.SERVICE_NAME || "nusadigital-license-manager-api";
const apiVersion = process.env.API_VERSION || "0.1.0";

app.disable("x-powered-by");
app.use(helmet());
app.use(express.json({ limit: "32kb" }));

app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
    service: serviceName,
    timestamp: new Date().toISOString()
  });
});

app.get("/api/v1/meta", (_req, res) => {
  res.status(200).json({
    service: serviceName,
    version: apiVersion,
    stage: "starter",
    capabilities: ["health-check", "api-metadata"]
  });
});

app.use((_req, res) => {
  res.status(404).json({
    error: "NOT_FOUND",
    message: "Endpoint tidak ditemukan."
  });
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({
    error: "INTERNAL_SERVER_ERROR",
    message: "Terjadi kesalahan pada server."
  });
});

app.listen(port, () => {
  console.log(`${serviceName} listening on port ${port}`);
});
