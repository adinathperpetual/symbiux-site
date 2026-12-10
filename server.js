// Zero-dependency static server for the Symbiux site.
// Usage: node server.js   (PORT env var optional, default 8080)
const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ROOT = __dirname;
// The site lives at the repo root (GitHub Pages serves it from there), so only
// these files and assets/ are public: never server.js, package.json, .git, etc.
const PUBLIC_FILES = new Set([
  "/index.html", "/favicon.ico", "/favicon.png", "/apple-touch-icon.png",
  "/robots.txt", "/site.webmanifest",
]);
const isPublic = (p) => p === "/" || PUBLIC_FILES.has(p) || p.startsWith("/assets/");
const PORT = Number(process.env.PORT) || 8080;

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".webmanifest": "application/manifest+json",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
};

// CSP hashes for index.html's inline scripts (the theme snippet), computed at
// startup so they always match the built page.
const inlineScriptHashes = [...fs.readFileSync(path.join(ROOT, "index.html"), "utf8")
  .matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .map((m) => `'sha256-${crypto.createHash("sha256").update(m[1]).digest("base64")}'`);

const SECURITY_HEADERS = {
  "Content-Security-Policy": [
    "default-src 'self'",
    ["script-src 'self'", ...inlineScriptHashes].join(" "),
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join("; "),
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
};

function send(res, file, status = 200) {
  const ext = path.extname(file).toLowerCase();
  const headers = { ...SECURITY_HEADERS, "Content-Type": TYPES[ext] || "application/octet-stream" };
  // Hashed build assets can be cached forever; HTML must stay fresh.
  headers["Cache-Control"] = file.includes(`${path.sep}assets${path.sep}`)
    ? "public, max-age=31536000, immutable"
    : "no-cache";
  res.writeHead(status, headers);
  fs.createReadStream(file).pipe(res);
}

http
  .createServer((req, res) => {
    let urlPath;
    try {
      urlPath = decodeURIComponent(new URL(req.url, "http://x").pathname);
    } catch {
      res.writeHead(400).end("Bad request");
      return;
    }
    const file = path.normalize(path.join(ROOT, urlPath));
    if (file !== ROOT && !file.startsWith(ROOT + path.sep)) {
      res.writeHead(403).end("Forbidden");
      return;
    }
    // Check the resolved path, so "/assets/../server.js" can't slip through
    const rel = "/" + path.relative(ROOT, file).split(path.sep).join("/");
    if (!isPublic(rel)) return send(res, path.join(ROOT, "index.html"));
    fs.stat(file, (err, st) => {
      if (!err && st.isFile()) return send(res, file);
      if (!err && st.isDirectory() && fs.existsSync(path.join(file, "index.html")))
        return send(res, path.join(file, "index.html"));
      // Unknown asset -> real 404; any other path -> SPA fallback to index.html
      if (urlPath.startsWith("/assets/")) {
        res.writeHead(404).end("Not found");
        return;
      }
      send(res, path.join(ROOT, "index.html"));
    });
  })
  .listen(PORT, () => console.log(`Symbiux site running at http://localhost:${PORT}`));
