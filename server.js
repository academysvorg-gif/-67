// Local dev server — zero dependencies.
//   • Serves the static frontend (index.html + assets).
//   • Routes POST /api/fortune to the same serverless handler Vercel uses.
//
// Run with: npm run dev   (then open http://localhost:3000)
//
// In production on Vercel this file is unused: Vercel serves the static files
// and runs api/fortune.js as a serverless function automatically.

import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join, normalize, extname } from "node:path";
import fortuneHandler from "./api/fortune.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3000;

// Load .env into process.env (simple parser, no external dep).
try {
  const env = await readFile(join(__dirname, ".env"), "utf8");
  for (const line of env.split("\n")) {
    const m = line.match(/^\s*([\w.-]+)\s*=\s*(.*)\s*$/);
    if (m && !line.trim().startsWith("#")) {
      const key = m[1];
      let val = m[2].trim().replace(/^["']|["']$/g, "");
      if (!(key in process.env)) process.env[key] = val;
    }
  }
} catch {
  // No .env file — the handler falls back to the shared key.
}

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".json": "application/json; charset=utf-8",
};

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === "/api/fortune") {
    return fortuneHandler(req, res);
  }

  // Static file serving, constrained to this directory.
  let pathname = decodeURIComponent(url.pathname);
  if (pathname === "/") pathname = "/index.html";
  const safePath = normalize(join(__dirname, pathname));
  if (!safePath.startsWith(__dirname)) {
    res.statusCode = 403;
    return res.end("Forbidden");
  }

  try {
    const file = await readFile(safePath);
    res.statusCode = 200;
    res.setHeader("Content-Type", MIME[extname(safePath)] || "application/octet-stream");
    res.end(file);
  } catch {
    res.statusCode = 404;
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.end("<h1>404 — Not found</h1>");
  }
});

server.listen(PORT, () => {
  console.log(`\n  🔮 Dooduang running at  http://localhost:${PORT}\n`);
});
