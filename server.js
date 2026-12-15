const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
app.disable("x-powered-by");
app.use(express.json({ limit: "1mb" }));

const APP_ID = "6a83d89cecbce69b361331b1";
const neoSearch = require("./api/search");

// Neo's own search route; browsing itself uses direct iframe navigation.
app.get("/api/search", neoSearch);

app.get("/api/public/prod/public-settings/by-id/:id", (req, res) =>
  res.json({ id: req.params.id || APP_ID, appName: "Neo", theme: "dark", accent: "0 80% 55%", features: {} })
);
app.get("/api/apps/:appId/entities/:entity", (req, res) => res.json([]));
app.get("/api/apps/:appId/entities/:entity/:id", (req, res) => res.json(null));
app.get("/api/apps/:appId", (req, res) => res.json({ id: req.params.appId || APP_ID, name: "Neo", slug: "neo" }));
app.post("/api/apps/:appId/analytics/track/batch", (req, res) => res.status(204).end());
app.post("/api/apps/:appId/analytics/*", (req, res) => res.status(204).end());
app.post("/api/app-logs/:appId/*", (req, res) => res.status(204).end());
app.all("/api/*", (req, res) => {
  if (req.method === "GET") return res.json([]);
  return res.status(204).end();
});

function sendIndexWithCardOverride(req, res, next) {
  const indexPath = path.join(__dirname, "index.html");
  fs.readFile(indexPath, "utf8", (err, html) => {
    if (err) return next(err);
    const scripts = '<script src="/explore-card-override.js?v=174"></script>';
    let injected = html
      .replace(/<script[^>]+explore-card-override\.js[^>]*><\/script>/gi, "");
    injected = injected.replace(/<\/body>/i, scripts + "</body>");
    res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
    return res.type("html").send(injected);
  });
}

app.get("/", sendIndexWithCardOverride);
app.get("/Browser", sendIndexWithCardOverride);

const staticRoot = __dirname;
app.use(express.static(staticRoot, {
  setHeaders(res, filePath) {
    if (path.basename(filePath) === "index.html") res.setHeader("Cache-Control", "no-cache");
    else if (/\.(js|css|webp|png|woff2|svg)$/i.test(filePath)) {
      res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
    }
  }
}));

app.get("*", sendIndexWithCardOverride);

const port = process.env.PORT || 3000;
app.listen(port, "0.0.0.0", () => {
  console.log(`Neo static server listening on 0.0.0.0:${port}`);
  console.log(`Static root: ${staticRoot}`);
});
