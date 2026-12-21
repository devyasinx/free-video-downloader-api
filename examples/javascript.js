/**
 * Universal Free Video & Audio Downloader API — Browser JavaScript Example
 * Automatically resolves live API origin from GitHub api.txt (Zero hardcoding!)
 */

const API_CONFIG_URL = "https://raw.githubusercontent.com/devyasinx/free-video-downloader-api/main/api.txt";
let cachedOrigin = "";

export async function getApiOrigin() {
  if (cachedOrigin) return cachedOrigin;
  const res = await fetch(API_CONFIG_URL, { cache: "no-store", referrerPolicy: "no-referrer" });
  if (!res.ok) throw new Error("API config unavailable (repository may be private or offline).");
  const origin = (await res.text()).split(/\r?\n/).map((s) => s.trim()).find((s) => /^https:\/\/[^\s]+/i.test(s));
  if (!origin) throw new Error("No valid API URL found in api.txt");
  cachedOrigin = origin.replace(/\/+$/, "");
  return cachedOrigin;
}

export async function fetchMedia(targetUrl) {
  const origin = await getApiOrigin();
  const url = `${origin}/ffx/${encodeURIComponent(String(targetUrl).trim())}`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 60000);

  try {
    const res = await fetch(url, {
      headers: { Accept: "application/json" },
      referrerPolicy: "no-referrer",
      signal: controller.signal,
    });
    const data = await res.json();
    if (!res.ok || !data?.ok) {
      throw new Error(data?.error || `Request failed (HTTP ${res.status})`);
    }
    return data;
  } finally {
    clearTimeout(timer);
  }
}

export async function downloadInPage(link, filename = "media.mp4", onProgress = () => {}) {
  const dlUrl = link.url;
  const triggerSameTab = (href, downloadName) => {
    const a = document.createElement("a");
    a.href = href;
    if (downloadName) a.download = downloadName;
    a.rel = "noreferrer";
    a.referrerPolicy = "no-referrer";
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  if (link.direct) {
    triggerSameTab(dlUrl);
    onProgress(100);
    return;
  }

  if (link.mp3) {
    const prepUrl = dlUrl + (dlUrl.includes("?") ? "&" : "?") + "prep=1";
    const prepRes = await fetch(prepUrl, { mode: "cors", credentials: "omit", referrerPolicy: "no-referrer" });
    if (prepRes.ok && (prepRes.headers.get("content-type") || "").includes("json")) {
      const json = await prepRes.json();
      if (json?.ok && json.dl) {
        triggerSameTab(json.dl);
        onProgress(100);
        return;
      }
    }
  }

  const res = await fetch(dlUrl, { mode: "cors", credentials: "omit", referrerPolicy: "no-referrer" });
  if (!res.ok) throw new Error(`Download failed (HTTP ${res.status})`);
  const total = Number(res.headers.get("content-length")) || 0;
  const reader = res.body?.getReader();
  const chunks = [];
  let loaded = 0;

  if (reader) {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value);
      loaded += value.length;
      if (total) onProgress(Math.min(99, Math.round((loaded / total) * 100)));
    }
  }

  const blob = reader ? new Blob(chunks, { type: res.headers.get("content-type") || "application/octet-stream" }) : await res.blob();
  const blobUrl = URL.createObjectURL(blob);
  triggerSameTab(blobUrl, filename);
  setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
  onProgress(100);
}
