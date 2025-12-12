import express from "express";
import cors from "cors";
import { resources } from "./data.js";
import { validateResource, summarize } from "./policy.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "cloud-tagging-server", ts: new Date().toISOString() });
});

app.get("/api/resources", (_req, res) => {
  res.json(resources);
});

app.get("/api/summary", (_req, res) => {
  const summary = summarize(resources);
  res.json(summary);
});

app.post("/api/validate", (req, res) => {
  const { resource } = req.body || {};
  if (!resource || !resource.id) {
    return res.status(400).json({ error: "Provide a resource object with an id" });
  }
  return res.json(validateResource(resource));
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});
