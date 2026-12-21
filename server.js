const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const PORT = Number(process.env.PORT) || 3000;
const ROOT = __dirname;
const DEFAULT_WEB_NAME = "FFX";
const DEFAULT_WEB_PIC = "https://i.ibb.co/xq6bkYkJ/1000002774.jpg";

function readEnv(preferredKeys, fallback) {
  for (const key of preferredKeys) {
    const exact = process.env[key];
    if (typeof exact === "string" && exact.trim()) return exact.trim();
  }
  const lowered = new Map(
    Object.entries(process.env).map(([k, v]) => [k.toLowerCase(), v])
  );
  for (const key of preferredKeys) {
    const val = lowered.get(key.toLowerCase());
    if (typeof val === "string" && val.trim()) return val.trim();
  }
  return fallback;
}

function getRuntimeConfig() {
  return {
    webName: readEnv(
      ["web-name", "WEB_NAME", "web_name", "SITE_NAME", "site-name"],
      DEFAULT_WEB_NAME
    ),
    webPic: readEnv(
      ["web-pic", "WEB_PIC", "web_pic", "PROFILE_PIC", "profile-pic"],
      DEFAULT_WEB_PIC
    ),
  };
}

function escHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderIndexHtml() {
  const cfg = getRuntimeConfig();
  let html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escHtml(cfg.webName)}</title>`);
  if (/^https?:\/\//i.test(cfg.webPic)) {
    html = html.replace(
      /(<img\s+id="header-logo-img"\s+src=")[^"]*(")/i,
      `$1${escHtml(cfg.webPic)}$2`
    );
  }
  const inlineCfg = `<script>window.__SITE_CONFIG__=${JSON.stringify(cfg).replace(/</g, "\\u003c")};</script>`;
  html = html.replace('<script src="./config.js"></script>', inlineCfg);
  return html;
}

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
  "api.txt",
  "llms.txt",
  "openapi.json",
  "preview.png",
]);

http
  .createServer((req, res) => {
    const cleanPath = decodeURIComponent((req.url || "/").split("?")[0]).replace(/^\/+/, "");
    const target = cleanPath === "" ? "index.html" : cleanPath;

    if (target === "config.js") {
      const cfg = getRuntimeConfig();
      res.writeHead(200, {
        "Content-Type": MIME[".js"],
        "Cache-Control": "no-store",
        "Referrer-Policy": "no-referrer",
      });
      res.end(`window.__SITE_CONFIG__ = ${JSON.stringify(cfg, null, 2)};\n`);
      return;
    }

    if (target === "index.html" || !ALLOWED_FILES.has(target)) {
      try {
        const html = renderIndexHtml();
        res.writeHead(200, {
          "Content-Type": MIME[".html"],
          "Cache-Control": "no-cache",
          "Referrer-Policy": "no-referrer",
        });
        res.end(html);
      } catch (_) {
        res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Failed to load index.html");
      }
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
    const cfg = getRuntimeConfig();
    console.log(`${cfg.webName} Video Downloader running on http://0.0.0.0:${PORT}`);
  });
