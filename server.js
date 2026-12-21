const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const PORT = Number(process.env.PORT) || 3000;
const ROOT = __dirname;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

const ALLOWED_FILES = new Set([
  "index.html",
  "api.txt",
  "llms.txt",
  "openapi.json",
  "preview.png",
]);

http
  .createServer((req, res) => {
    const cleanPath = decodeURIComponent((req.url || "/").split("?")[0]).replace(/^\/+/, "");
    const target = cleanPath === "" ? "index.html" : cleanPath;

    if (!ALLOWED_FILES.has(target)) {
      const indexFile = path.join(ROOT, "index.html");
      res.writeHead(200, { "Content-Type": MIME[".html"], "Referrer-Policy": "no-referrer" });
      fs.createReadStream(indexFile).pipe(res);
      return;
    }

    const fullPath = path.join(ROOT, target);
    const ext = path.extname(fullPath).toLowerCase();
    fs.readFile(fullPath, (err, data) => {
      if (err) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Not Found");
        return;
      }
      const headers = {
        "Content-Type": MIME[ext] || "application/octet-stream",
        "Referrer-Policy": "no-referrer",
      };
      if (target === "api.txt") {
        headers["Access-Control-Allow-Origin"] = "*";
        headers["Cache-Control"] = "no-cache";
      }
      res.writeHead(200, headers);
      res.end(data);
    });
  })
  .listen(PORT, "0.0.0.0", () => {
    console.log(`FFX Video Downloader running on http://0.0.0.0:${PORT}`);
  });
