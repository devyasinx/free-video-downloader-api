const fs = require("node:fs");
const path = require("node:path");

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

const webName = readEnv(
  ["web-name", "WEB_NAME", "web_name", "SITE_NAME", "site-name"],
  DEFAULT_WEB_NAME
);

const webPic = readEnv(
  ["web-pic", "WEB_PIC", "web_pic", "PROFILE_PIC", "profile-pic"],
  DEFAULT_WEB_PIC
);

const configObj = { webName, webPic };
const configContent = `window.__SITE_CONFIG__ = ${JSON.stringify(configObj, null, 2)};\n`;

fs.writeFileSync(path.join(__dirname, "config.js"), configContent, "utf8");

if (
  process.env.CI ||
  process.env.RENDER ||
  process.env.VERCEL ||
  process.env.NETLIFY ||
  process.argv.includes("--patch-html")
) {
  const indexPath = path.join(__dirname, "index.html");
  if (fs.existsSync(indexPath)) {
    const esc = (s) =>
      String(s)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    let html = fs.readFileSync(indexPath, "utf8");
    html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${esc(webName)}</title>`);
    if (/^https?:\/\//i.test(webPic)) {
      html = html.replace(
        /(<img\s+id="header-logo-img"\s+src=")[^"]*(")/i,
        `$1${esc(webPic)}$2`
      );
    }
    const inlineCfg = `<script>window.__SITE_CONFIG__=${JSON.stringify(configObj).replace(/</g, "\\u003c")};</script>`;
    html = html.replace('<script src="./config.js"></script>', inlineCfg);
    fs.writeFileSync(indexPath, html, "utf8");
  }
}

console.log(`Built config.js -> webName="${webName}", webPic="${webPic}"`);
