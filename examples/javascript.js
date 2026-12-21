/**
 * Universal Free Video & Audio Downloader API — Browser JavaScript Example
 * Free & Unlimited (No API Key Required) — https://devyasin.online/
 */

const API_ORIGIN = "https://crrvvh33-hteeg.hf.space";

/**
 * Fetch media metadata & direct download links for 1,400+ websites.
 * @param {string} targetUrl - Video, audio, photo, or social profile URL
 * @returns {Promise<object>}
 */
export async function fetchMedia(targetUrl) {
  const url = `${API_ORIGIN}/ffx/${encodeURIComponent(String(targetUrl).trim())}`;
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

/**
 * Trigger an in-page file download without opening external tabs or popups.
 * Automatically handles standard CORS streams, 2-stage MP3 prep, and direct attachment links.
 */
export async function downloadInPage(link, filename = "media.mp4", onProgress = () => {}) {
  let dlUrl = link.url;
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

  // 2-stage MP3 preparation when link.mp3 === true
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

  // Stream CORS media directly into a Blob with real percentage progress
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
