# Universal Free Video, Audio & Media Downloader API (1,400+ Websites)

[![API Status](https://img.shields.io/badge/API-Free%20%26%20Unlimited-00c853?style=for-the-badge)](https://crrvvh33-hteeg.hf.space/link/https://youtu.be/dQw4w9WgXcQ)
[![Auth](https://img.shields.io/badge/Auth-No%20API%20Key%20Required-2979ff?style=for-the-badge)](#api-reference)
[![Supported Sites](https://img.shields.io/badge/Supported-1%2C400%2B%20Websites-ff6d00?style=for-the-badge)](#supported-platforms)
[![OpenAPI 3.0](https://img.shields.io/badge/OpenAPI-3.0.3-85ea2d?style=for-the-badge&logo=openapiinitiative&logoColor=black)](./openapi.json)
[![llms.txt](https://img.shields.io/badge/AI%20Ready-llms.txt-7c4dff?style=for-the-badge)](./llms.txt)
[![License: MIT](https://img.shields.io/badge/License-MIT-ffffff?style=for-the-badge)](./LICENSE)

A **100% Free & Unlimited All-in-One Media Downloader REST API** supporting **1,400+ websites** — download **HD Videos (Watermark-Free)**, **MP3 Audio**, **Photo Carousels**, **HD Thumbnails**, and **Social Profile Pictures / Banners** with a **single GET request**.

No API key. No signup. No credit card. No daily quota. Bundled with a **ready-to-host standalone [`index.html`](./index.html) web app**, multi-language starter examples, [`openapi.json`](./openapi.json), and [`llms.txt`](./llms.txt) for instant developer and AI agent integration.

<p align="center">
  <img src="./preview.png" alt="Universal Free Video Downloader Ready-Made HTML Web App Preview" width="460" />
</p>

---

## Why Developers Choose This API

- **100% Free & Truly Unlimited** — No API keys, no paywalls, no artificial daily caps.
- **1,400+ Websites Supported** — Major social platforms, short-video apps, podcasts, open audio platforms, embedded players, and federated networks.
- **All Media Formats** — HD/4K progressive MP4 videos, watermark-free TikTok/Reels, high-quality MP3 audio extraction, multi-photo carousels, HD thumbnails, and HD profile pictures/banners.
- **Zero-Code Instant Page (`/link/`)** — Prepend the `/link/` URL before any supported link to get a ready-to-download glassmorphism page instantly.
- **Clean JSON REST API (`/ffx/`)** — Fast CORS-enabled JSON endpoint ready for web apps, mobile apps (Android/iOS/Flutter), Telegram/Discord bots, and scripts.
- **Ready-to-Host Frontend Included** — Upload [`index.html`](./index.html) to GitHub Pages, Netlify, Vercel, Cloudflare Pages, or cPanel — works out of the box with direct in-page downloads (no external redirects or popups).

---

## Fair-Use & Anti-Spam Policy

> **Unlimited Access — Never Blocked Unless You Spam**
>
> - This API is **completely free and unlimited** for legitimate websites, mobile apps, bots, and personal projects.
> - **As long as you do not spam, you will NEVER be blocked.**
> - **Anti-Spam Rule:** Automated abuse, DDoS attacks, bot flooding, scraping loops, or deliberate spam traffic will result in an **automatic permanent block**. Use it fairly and enjoy unlimited access forever!

---

## What's Included

| File | Description |
| --- | --- |
| [`index.html`](./index.html) | **Ready-Made Web App** — Single self-contained HTML file with direct in-page downloads (Video, MP3 Audio, Photo Carousels, Thumbnails, Profile Pictures). Host anywhere with zero build step. |
| [`preview.png`](./preview.png) | **UI Preview** — Visual preview of the ready-made `index.html` downloader interface. |
| [`openapi.json`](./openapi.json) | **OpenAPI 3.0.3 Spec** — Machine-readable REST API specification for Swagger, Postman, Insomnia, and SDK generators. |
| [`llms.txt`](./llms.txt) | **AI Agent Guide** — Concise reference following the `llms.txt` standard so ChatGPT, Claude, Gemini, Cursor, and Copilot can discover and integrate this API accurately. |
| [`examples/`](./examples/) | **Starter Code Examples** — Ready-to-run snippets for JavaScript, Node.js, Python, PHP, cURL, and Flutter/Dart. |

---

## API Reference

**Base URL:** `https://crrvvh33-hteeg.hf.space`

| Method | Endpoint | Response | Purpose |
| --- | --- | --- | --- |
| `GET` | `/ffx/{ENCODED_MEDIA_URL}` | `application/json` | Extract direct HD video, MP3 audio, photo carousel, thumbnail, or profile picture links as structured JSON |
| `GET` | `/link/{MEDIA_URL}` | `text/html` | Instant ready-to-use hosted download page for any supported media or profile link |

### 1. JSON API Endpoint (`/ffx/`)

Pass any supported URL (URL-encoded) after `/ffx/`:

```http
GET https://crrvvh33-hteeg.hf.space/ffx/https%3A%2F%2Fyoutu.be%2FdQw4w9WgXcQ
Accept: application/json
```

### 2. Instant Hosted Download Page (`/link/`)

No coding required — simply open or redirect users to `/link/` followed by the target link:

```text
https://crrvvh33-hteeg.hf.space/link/https://youtu.be/dQw4w9WgXcQ
```

---

## Quick Start Examples

### cURL

```bash
curl -s -H "Accept: application/json" \
  "https://crrvvh33-hteeg.hf.space/ffx/https%3A%2F%2Fyoutu.be%2FdQw4w9WgXcQ"
```

### JavaScript (`fetch`)

```javascript
const API_ORIGIN = "https://crrvvh33-hteeg.hf.space";

async function fetchMedia(targetUrl) {
  const endpoint = `${API_ORIGIN}/ffx/${encodeURIComponent(targetUrl.trim())}`;
  const res = await fetch(endpoint, {
    headers: { Accept: "application/json" },
    referrerPolicy: "no-referrer",
  });

  const data = await res.json();
  if (!res.ok || !data.ok) {
    throw new Error(data.error || `Request failed (HTTP ${res.status})`);
  }
  return data;
}

// Example usage:
fetchMedia("https://youtu.be/dQw4w9WgXcQ")
  .then((media) => {
    console.log("Title:", media.caption);
    console.log("Best URL:", media.best);
    console.log("All Links:", media.links);
  })
  .catch(console.error);
```

### Python (`requests`)

```python
from urllib.parse import quote
import requests

API_BASE = "https://crrvvh33-hteeg.hf.space/ffx/"
target_url = "https://youtu.be/dQw4w9WgXcQ"

res = requests.get(
    API_BASE + quote(target_url, safe=""),
    headers={"Accept": "application/json"},
    timeout=45,
)
data = res.json()

if data.get("ok"):
    print("Title:", data.get("caption"))
    print("Best Download URL:", data.get("best"))
    for link in data.get("links", []):
        print(f" - [{link.get('kind')}] {link.get('label')}: {link.get('url')}")
else:
    print("Error:", data.get("error"))
```

More ready-to-run examples are available in [`examples/`](./examples/):
- [`examples/javascript.js`](./examples/javascript.js) — Browser fetch + direct in-page Blob/MP3 downloader
- [`examples/nodejs.mjs`](./examples/nodejs.mjs) — Zero-dependency Node.js 18+ CLI downloader
- [`examples/python.py`](./examples/python.py) — Python CLI downloader (Video, Audio, Photos, Profile Pictures)
- [`examples/php.php`](./examples/php.php) — PHP cURL integration
- [`examples/curl.sh`](./examples/curl.sh) — cURL recipes for all media types
- [`examples/flutter_dart.dart`](./examples/flutter_dart.dart) — Flutter / Dart client snippet

---

## JSON Response Schema

### Video + Audio Response (`type: "video"`)

```json
{
  "ok": true,
  "type": "video",
  "author": "Creator Name",
  "avatar": "https://cdn.example.com/avatar.jpg",
  "caption": "Video Title or Post Caption",
  "cover": "https://cdn.example.com/thumbnail.jpg",
  "best": "https://cdn.example.com/video-1080p.mp4",
  "links": [
    {
      "kind": "video_no_watermark",
      "label": "Download Video (1080p HD)",
      "url": "https://cdn.example.com/video-1080p.mp4"
    },
    {
      "kind": "audio",
      "label": "Download Audio (MP3)",
      "url": "https://cdn.example.com/audio.mp3",
      "mp3": true
    }
  ],
  "slides": []
}
```

### Photo / Carousel Response (`type: "photos"`)

```json
{
  "ok": true,
  "type": "photos",
  "author": "Creator Name",
  "avatar": "",
  "caption": "Photo Post Title",
  "cover": "https://cdn.example.com/photo-1-preview.jpg",
  "best": "",
  "links": [],
  "slides": [
    {
      "img": "https://cdn.example.com/photo-1-preview.jpg",
      "url": "https://cdn.example.com/photo-1-original.jpg",
      "video": false
    }
  ]
}
```

### Error Response

```json
{
  "ok": false,
  "error": "Could not fetch media from this link."
}
```

### Response Fields Reference

| Field | Type | Description |
| --- | --- | --- |
| `ok` | `boolean` | `true` on success, `false` on error |
| `type` | `string` | `"video"`, `"photo"`, or `"photos"` |
| `author` | `string` | Creator, channel, or platform name (if available) |
| `avatar` | `string` | Author avatar image URL (if available) |
| `caption` | `string` | Video title, post caption, or track title |
| `cover` | `string` | Thumbnail / cover preview image URL |
| `best` | `string` | Recommended best-quality direct media URL |
| `links` | `array` | Downloadable options: `{ kind, label, url, mp3?, direct?, once? }` |
| `slides` | `array` | Photo/video carousel items: `{ img, url, video }` |
| `error` | `string` | Human-readable error message when `ok` is `false` |

### Best Practices for Direct Browser Downloads (No Redirects / No Popups)

To give users a seamless download experience inside your own web app (already implemented inside [`index.html`](./index.html)):

1. **Standard CORS media links:** Fetch the URL with `fetch(url, { mode: "cors", credentials: "omit", referrerPolicy: "no-referrer" })`, stream progress via `response.body.getReader()`, create a `Blob`, and save via `<a download="filename.ext">`.
2. **MP3 conversion links (`link.mp3 === true`):** Call `fetch(url + (url.includes("?") ? "&" : "?") + "prep=1")` first to prepare the MP3 cleanly; if JSON `{ "ok": true, "dl": "..." }` is returned, trigger a same-tab download on `j.dl` — zero new tabs opened!
3. **Direct attachment links (`link.direct === true`):** Trigger a same-tab anchor click (`<a href="..." rel="noreferrer">`) directly without `target="_blank"` so the browser saves the file straight to Downloads.
4. **Timeout recommendation:** Use a `45s–60s` client timeout for media extraction and up to `95s` for MP3 conversion on long videos.

---

## Supported Platforms (1,400+ Real Websites)

| Category | Supported Platforms & Networks |
| --- | --- |
| **Major Social & Video** | YouTube (Videos, Shorts, Music), TikTok (Watermark-Free Video, Photo Carousels, MP3), Instagram (Reels, Posts, Carousels), Facebook (Reels, Watch, Videos), X / Twitter, Threads, Reddit (Videos with Audio, Photos, Galleries), Likee |
| **Short Video, Clips & Media** | Pinterest (Videos & Original HD Pins), Bluesky, Telegram Public Posts, Twitch Clips, Odysee / LBRY, Giphy, Tenor, Imgur, Coub, Mixkit, NASA Media Library |
| **Music, Audio & Podcasts** | Apple Podcasts, 100,000+ Podcast RSS/XML Feeds, SoundCloud, Jamendo (600k+ tracks), Freesound (650k+ SFX), Audius, Hearthis.at, Vocaroo, Internet Archive |
| **Federated & Embedded Web** | PeerTube (**1,500+ video sites**), Mastodon / Pixelfed / Pleroma / Akkoma (**10,000+ servers**), Misskey / Firefish / Sharkey (**500+ sites**), Lemmy (**400+ sites**), Wistia (**500,000+ embedded sites**), Invidious & Piped (**50+ YouTube frontends**), Wikimedia Commons & Wikipedia (**300+ wikis**), plus direct HTML5/OpenGraph media pages |
| **HD Profile Pictures & Banners** | Pass any profile URL from **YouTube, TikTok, Instagram, Facebook, X/Twitter, Threads, Bluesky, Telegram, Twitch, SoundCloud, GitHub, or Dailymotion** to extract full-resolution profile pictures (and channel banners where available) |

---

## Deploy the Ready-Made Web App in 10 Seconds

[`index.html`](./index.html) is a complete, zero-dependency, mobile-responsive web application:

1. Download [`index.html`](./index.html) from this repository.
2. Upload it to **GitHub Pages**, **Netlify**, **Vercel**, **Cloudflare Pages**, or any **cPanel / shared web host** (or double-click to open locally in any browser).
3. Done! Paste any link and download HD videos, MP3 audio, photos, thumbnails, or profile pictures immediately.

---

## Maintenance, Updates & Support

This API is actively maintained and **100% free and unlimited** for the community. All announcements, newly supported platforms, and maintenance notices are posted first on Telegram — join **[t.me/auraffxofficial](https://t.me/auraffxofficial)** to stay updated.

If this project helped you, please **Star** the repository so more developers can discover it!

---

## Author & Community

Created and maintained by **Dev Yasin X**

- **Website:** https://devyasin.online/
- **YouTube:** https://youtube.com/@devyasin
- **Telegram:** https://t.me/auraffxofficial
- **Discord:** https://discord.com/invite/HnYMABuAPj
- **TikTok:** https://www.tiktok.com/@devxyasin

## License

Released under the [MIT License](./LICENSE) — free to use in personal, open-source, and commercial projects.
