/**
 * Universal Free Video & Audio Downloader API — Node.js 18+ CLI Example (Zero Dependencies)
 * Dynamically resolves live API origin from api.txt!
 * Run: node examples/nodejs.mjs "https://youtu.be/dQw4w9WgXcQ"
 */

import fs from "node:fs";
import path from "node:path";

const API_CONFIG_URL = "https://raw.githubusercontent.com/devyasinx/free-video-downloader-api/main/api.txt";
const targetUrl = process.argv[2] || "https://youtu.be/dQw4w9WgXcQ";

async function main() {
  const cfgRes = await fetch(API_CONFIG_URL);
  if (!cfgRes.ok) throw new Error("Failed to read api.txt (repository may be private or offline).");
  const apiOrigin = (await cfgRes.text()).trim().replace(/\/+$/, "");

  console.log(`Fetching media info for: ${targetUrl}`);
  const res = await fetch(`${apiOrigin}/ffx/${encodeURIComponent(targetUrl)}`, {
    headers: { Accept: "application/json" },
  });
  const data = await res.json();

  if (!res.ok || !data?.ok) {
    throw new Error(data?.error || `HTTP ${res.status}`);
  }

  console.log("Title :", data.caption || data.author || "Untitled");
  console.log("Type  :", data.type);

  const downloadUrl = data.best || data.links?.[0]?.url || data.slides?.[0]?.url;
  if (!downloadUrl) throw new Error("No downloadable media URL found.");

  const ext = data.type === "photos" || data.type === "photo" ? "jpg" : "mp4";
  const safeName = (data.caption || "media").replace(/[\\/:*?"<>|\r\n]+/g, " ").trim().slice(0, 60) || "media";
  const outFile = path.resolve(`${safeName}.${ext}`);

  console.log(`Downloading -> ${outFile}`);
  const fileRes = await fetch(downloadUrl);
  if (!fileRes.ok) throw new Error(`File download failed (HTTP ${fileRes.status})`);

  const buf = Buffer.from(await fileRes.arrayBuffer());
  fs.writeFileSync(outFile, buf);
  console.log(`Saved ${(buf.length / (1024 * 1024)).toFixed(2)} MB to ${outFile}`);
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
