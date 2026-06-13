// Serverless proxy for the Fortune API.
//
// Why a proxy and not a direct browser call?
//   1. Keeps the API key server-side (read from FORTUNE_API_KEY in .env / Vercel env).
//   2. Avoids the upstream's 403 "Bad origin" check, since the request now comes
//      from our server rather than the browser.
//
// This handler uses only the standard Node req/res objects, so the very same
// function backs both the Vercel deployment and the local dev server (server.js).

const UPSTREAM = "https://fortune-api-server.vercel.app/api/fortune";
// Fall back to the shared academy key so the app works even before the env var
// is configured on Vercel. Set FORTUNE_API_KEY to override.
const API_KEY = process.env.FORTUNE_API_KEY || "sv-academy-bro";

const VALID_ANIMALS = new Set([
  "Rat", "Ox", "Tiger", "Rabbit", "Dragon", "Snake",
  "Horse", "Goat", "Monkey", "Rooster", "Dog", "Pig",
]);

function sendJson(res, status, payload) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(payload));
}

async function readBody(req) {
  // Vercel may have already parsed the body; otherwise read the raw stream.
  if (req.body !== undefined && req.body !== null) {
    return typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body;
  }
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString("utf8").trim();
  return raw ? JSON.parse(raw) : {};
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return sendJson(res, 405, { error: "Method not allowed. Use POST." });
  }

  let body;
  try {
    body = await readBody(req);
  } catch {
    return sendJson(res, 400, { error: "Invalid JSON body." });
  }

  // Light validation so we fail clearly before bothering the upstream.
  const { birthday, zodiac } = body || {};
  const dateOk = typeof birthday === "string" && /^\d{4}-\d{2}-\d{2}$/.test(birthday);
  const zodiacOk =
    zodiac &&
    VALID_ANIMALS.has(zodiac.animal) &&
    typeof zodiac.element === "string";
  if (!dateOk || !zodiacOk) {
    return sendJson(res, 400, {
      error: "Missing or invalid fields: need birthday (YYYY-MM-DD) and zodiac.",
    });
  }

  try {
    const upstream = await fetch(UPSTREAM, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY,
      },
      body: JSON.stringify({ birthday, zodiac }),
    });

    const text = await upstream.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      data = { error: "Unexpected response from fortune service.", raw: text };
    }

    if (!upstream.ok) {
      // Pass the upstream status through so the client can show 429 (rate limit) etc.
      return sendJson(res, upstream.status, {
        error: data?.error || data?.message || `Fortune service error (${upstream.status}).`,
        status: upstream.status,
      });
    }

    return sendJson(res, 200, data);
  } catch (err) {
    return sendJson(res, 502, {
      error: "Could not reach the fortune service. Please try again.",
      detail: String(err?.message || err),
    });
  }
}
