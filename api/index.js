const express = require("express");
const serverless = require("serverless-http");

const app = express();
app.use(express.json());

// This route must match the path AFTER /api (because it's inside api/index.js)
app.post("/structure", (req, res) => {
  const { input } = req.body;

  if (!input || typeof input !== "string") {
    return res.status(400).json({ error: "Input must be a non-empty string." });
  }

  const lines = input.split("\n");
  const structured = {};

  lines.forEach((line) => {
    const [key, ...rest] = line.split(":");
    if (key && rest.length > 0) {
      structured[key.trim()] = rest.join(":").trim();
    }
  });

  res.json({ structured });
});

module.exports = serverless(app);
