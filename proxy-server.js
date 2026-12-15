"use strict";

const express = require("express");
const neoProxy = require("./api/proxy");

const app = express();
app.disable("x-powered-by");

app.get("/api/health", (_req, res) => {
  res.setHeader("Cache-Control", "no-store");
  res.json({ ok: true, service: "neo-proxy" });
});

app.all("/api/proxy", neoProxy);

app.use((_req, res) => {
  res.status(404).type("text/plain").send("Neo proxy endpoint not found.");
});

const port = Number(process.env.PORT) || 8080;
app.listen(port, "0.0.0.0", () => {
  console.log("Neo proxy API listening on port " + port);
});
