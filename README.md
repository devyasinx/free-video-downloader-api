# Universal Free Video, Audio & Media Downloader API (1,400+ Websites)

[![API Status](https://img.shields.io/badge/API-Free%20%26%20Unlimited-ff0033?style=for-the-badge)](#api-reference)
[![Auth](https://img.shields.io/badge/Auth-No%20API%20Key%20Required-111827?style=for-the-badge)](#api-reference)
[![Supported Sites](https://img.shields.io/badge/Supported-1%2C400%2B%20Websites-ff0033?style=for-the-badge)](#supported-platforms)
[![OpenAPI 3.0](https://img.shields.io/badge/OpenAPI-3.0.3-85ea2d?style=for-the-badge&logo=openapiinitiative&logoColor=black)](./openapi.json)
[![llms.txt](https://img.shields.io/badge/AI%20Ready-llms.txt-7c4dff?style=for-the-badge)](./llms.txt)
[![License: MIT](https://img.shields.io/badge/License-MIT-ffffff?style=for-the-badge)](./LICENSE)

A **100% Free & Unlimited All-in-One Media Downloader REST API** supporting **1,400+ websites** — download **HD Videos (Watermark-Free)**, **MP3 Audio**, **Photo Carousels**, **HD Thumbnails**, and **Social Profile Pictures / Banners** with a **single GET request**.

No API key. No signup. No credit card. No daily quota. Includes the ready-made **[`index.html`](./index.html) web app**, **instant zero-code `/link/` tester**, **1-Click Render / Vercel / Netlify deployment with custom `web-name` & `web-pic` environment branding**, **auto-syncing [`api.txt`](./api.txt)**, [`openapi.json`](./openapi.json), [`llms.txt`](./llms.txt), and multi-language code examples.

<p align="center">
  <img src="./preview.png" alt="FFX Universal Free Video Downloader Web App Preview" width="420" />
</p>

---

## Try Instantly Without Writing Any Code (`/link/`)

Do not want to build a website or write code yet? You can **test and download immediately in any browser** by placing any public video, audio, photo, or social profile link right after `/link/`:

```text
{API_BASE_URL}/link/{ANY_VIDEO_OR_PROFILE_URL}
```

**Live Quick-Test Examples** *(active API Base URL is always stored in [`api.txt`](./api.txt))*:

- **YouTube Video / Shorts:**
  ```text
  https://crrvvh33-hteeg.hf.space/link/https://youtu.be/dQw4w9WgXcQ
  ```
- **TikTok / Instagram / Facebook / X / Any Supported Link:**
  ```text
  https://crrvvh33-hteeg.hf.space/link/https://www.tiktok.com/@username/video/1234567890
  ```
- **HD Profile Picture / Banner (12 Platforms):**
  ```text
  https://crrvvh33-hteeg.hf.space/link/https://www.youtube.com/@devyasin
  ```

> Just paste that URL into your browser address bar — a ready-to-use download page opens automatically with HD Video, MP3 Audio, Thumbnail, and Photo download buttons.

---

## One-Click Free Deployment & Custom Branding (`web-name` & `web-pic`)

Connect this repository to **Render**, **Vercel**, **Netlify**, **Cloudflare Pages**, or **GitHub Pages** — Build Command, Start Command, and Publish Directory are **auto-configured** via [`render.yaml`](./render.yaml), [`build.js`](./build.js), [`package.json`](./package.json), [`vercel.json`](./vercel.json), and [`netlify.toml`](./netlify.toml):

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/devyasinx/free-video-downloader-api)
&nbsp;
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/devyasinx/free-video-downloader-api)
&nbsp;
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/devyasinx/free-video-downloader-api)

### Customize Your Site Name & Profile Picture (No HTML Editing!)

When deploying on **Render**, **Vercel**, **Netlify**, **Railway**, or any Node/static host, open your project's **Environment Variables** tab and add:

| Option | Environment Variable Key | Example Value | What Changes Automatically |
| --- | --- | --- | --- |
| **Website Name** | `web-name` *(or `WEB_NAME`)* | `MyVideoHub` | Replaces `FFX` everywhere — page `<title>`, loading screen, animated header logo, FAQ, and footer |
| **Profile Picture / Logo** | `web-pic` *(or `WEB_PIC`)* | `https://example.com/my-avatar.jpg` | Replaces the header profile picture automatically |

> **Tip for Render:** In your Render Dashboard → **Environment**, enter `web-name` (or `WEB_NAME`) in the **Key** box and your brand name in the **Value** box; enter `web-pic` (or `WEB_PIC`) in the **Key** box and any direct image URL in the **Value** box, then click **Save & Deploy**. Both `web-name`/`web-pic` and `WEB_NAME`/`WEB_PIC` are supported automatically!

### Hosting Settings Reference (Auto-Detected)

| Hosting Platform | Auto-Config File | Service Type | Build Command | Start Command / Publish Dir |
| --- | --- | --- | --- | --- |
| **Render (Recommended — Free Forever)** | [`render.yaml`](./render.yaml) | Blueprint / Static Site | `node build.js` | Publish Directory: `.` |
| **Render (Web Service)** | [`package.json`](./package.json) + [`server.js`](./server.js) | Node Web Service | `npm run build` | `npm start` |
| **Vercel** | [`vercel.json`](./vercel.json) | Static Site | `node build.js` | Output Directory: `.` |
| **Netlify** | [`netlify.toml`](./netlify.toml) | Static Site | `node build.js` | Publish Directory: `.` |
| **Cloudflare Pages** | Automatic | Static Site | `node build.js` | Output Directory: `.` |
| **GitHub Pages / cPanel** | [`index.html`](./index.html) | Static Site | None | Upload `index.html` + `config.js` |

> **Auto-Syncing API Host (`api.txt`):** [`index.html`](./index.html) never hardcodes the API server URL. It automatically reads the active API origin from [`api.txt`](https://raw.githubusercontent.com/devyasinx/free-video-downloader-api/main/api.txt). If the API ever migrates to a new host, every deployed website and app reading `api.txt` updates automatically with zero redeployment!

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
| [`index.html`](./index.html) | **Main Web App** — Single-page downloader with custom profile logo, color theme switcher, built-in **GUIDE** tab (how to download + `/link/` tester), direct in-page streaming downloads (HD Video, MP3 Audio, Photo Carousels, HD Thumbnails, Profile Pics), `web-name` / `web-pic` branding, and automatic `api.txt` endpoint sync. |
| [`api.txt`](./api.txt) | **Live API Endpoint Config** — Plain-text file containing the active API Base URL. Read this file dynamically in your own frontend/apps so your site never breaks on host updates. |
| [`build.js`](./build.js) & [`config.js`](./config.js) | **Environment Branding Builder** — Reads `web-name` / `WEB_NAME` and `web-pic` / `WEB_PIC` during static builds on Render, Vercel, Netlify, or Cloudflare Pages. |
| [`render.yaml`](./render.yaml) | **Render Blueprint** — Auto-configures free Render Static Site deployment with `buildCommand: node build.js` and customizable `WEB_NAME` / `WEB_PIC` variables. |
| [`package.json`](./package.json) & [`server.js`](./server.js) | **Zero-Dependency Node Server** — Dynamically injects `web-name` and `web-pic` on every request for Render Web Services, Railway, Koyeb, or VPS hosts. |
| [`vercel.json`](./vercel.json) & [`netlify.toml`](./netlify.toml) | **Vercel & Netlify Auto-Deploy Configs** — Runs `node build.js` automatically with clean static headers and routing. |
| [`preview.png`](./preview.png) | **UI Preview** — Visual preview of the ready-made `index.html` interface. |
| [`openapi.json`](./openapi.json) | **OpenAPI 3.0.3 Spec** — Machine-readable REST API specification for Swagger, Postman, Insomnia, and SDK generators. |
| [`llms.txt`](./llms.txt) | **AI Agent Guide** — Concise reference following the `llms.txt` standard for ChatGPT, Claude, Gemini, Cursor, and Copilot. |
| [`examples/`](./examples/) | **Starter Code Examples** — Ready-to-run snippets for JavaScript, Node.js, Python, PHP, cURL, and Flutter/Dart. |

---

## API Reference

**Live API Base URL Source (Recommended — Auto-Updates):**
```text
https://raw.githubusercontent.com/devyasinx/free-video-downloader-api/main/api.txt
```

| Method | Endpoint | Response | Purpose |
| --- | --- | --- | --- |
| `GET` | `{API_BASE}/ffx/{ENCODED_MEDIA_URL}` | `application/json` | Extract direct HD video, MP3 audio, photo carousel, thumbnail, or profile picture links as structured JSON |
| `GET` | `{API_BASE}/link/{MEDIA_URL}` | `text/html` | Instant ready-to-use hosted download page for any supported media or profile link (no coding needed) |

---

## Quick Start Examples (Using Dynamic `api.txt`)

### JavaScript (`fetch`)

```javascript
const API_CONFIG = "https://raw.githubusercontent.com/devyasinx/free-video-downloader-api/main/api.txt";

async function getApiOrigin() {
  const res = await fetch(API_CONFIG, { cache: "no-store" });
  if (!res.ok) throw new Error("API config unavailable");
  return (await res.text()).trim().replace(/\/+$/, "");
}

async function fetchMedia(targetUrl) {
  const origin = await getApiOrigin();
  const res = await fetch(`${origin}/ffx/${encodeURIComponent(targetUrl.trim())}`, {
    headers: { Accept: "application/json" },
    referrerPolicy: "no-referrer",
  });
  const data = await res.json();
  if (!res.ok || !data.ok) throw new Error(data.error || `HTTP ${res.status}`);
  return data;
}

fetchMedia("https://youtu.be/dQw4w9WgXcQ").then(console.log).catch(console.error);
```

### Python (`requests`)

```python
from urllib.parse import quote
import requests

API_ORIGIN = requests.get(
    "https://raw.githubusercontent.com/devyasinx/free-video-downloader-api/main/api.txt",
    timeout=10,
).text.strip().rstrip("/")

target_url = "https://youtu.be/dQw4w9WgXcQ"
data = requests.get(
    f"{API_ORIGIN}/ffx/{quote(target_url, safe='')}",
    headers={"Accept": "application/json"},
    timeout=60,
).json()

print("Title:", data.get("caption"))
print("Best URL:", data.get("best"))
```

### cURL

```bash
API_ORIGIN=$(curl -s https://raw.githubusercontent.com/devyasinx/free-video-downloader-api/main/api.txt | tr -d '\r\n')
curl -s -H "Accept: application/json" \
  "${API_ORIGIN}/ffx/https%3A%2F%2Fyoutu.be%2FdQw4w9WgXcQ"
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

### Direct Browser Download Notes (Zero Redirects / Zero Popups)

1. **Standard CORS media links:** Fetch with `fetch(url, { mode: "cors", credentials: "omit", referrerPolicy: "no-referrer" })`, stream progress via `response.body.getReader()`, create a `Blob`, and save via `<a download="filename.ext">`.
2. **MP3 conversion links (`link.mp3 === true`):** Call `fetch(url + (url.includes("?") ? "&" : "?") + "prep=1")` first; if JSON `{ "ok": true, "dl": "..." }` is returned, trigger a same-tab download on `j.dl`.
3. **Direct attachment links (`link.direct === true`):** Trigger a same-tab `<a href="..." rel="noreferrer">` click without `target="_blank"`.

---

## Supported Platforms (1,400+ Real Websites)

| Category | Supported Platforms & Networks |
| --- | --- |
| **Major Social & Video** | YouTube (Videos, Shorts, Music), TikTok (Watermark-Free Video, Photo Carousels, MP3), Instagram (Reels, Posts, Carousels), Facebook (Reels, Watch, Videos), X / Twitter, Threads, Reddit (Videos with Audio, Photos, Galleries), Likee |
| **Short Video, Clips & Media** | Pinterest (Videos & Original HD Pins), Bluesky, Telegram Public Posts, Twitch Clips, Odysee / LBRY, Giphy, Tenor, Imgur, Coub, Mixkit, NASA Media Library |
| **Music, Audio & Podcasts** | Apple Podcasts, 100,000+ Podcast RSS/XML Feeds, SoundCloud, Jamendo (600k+ tracks), Freesound (650k+ SFX), Audius, Hearthis.at, Vocaroo, Internet Archive |
| **Federated & Embedded Web** | PeerTube (**1,500+ video sites**), Mastodon / Pixelfed / Pleroma / Akkoma (**10,000+ servers**), Misskey / Firefish / Sharkey (**500+ sites**), Lemmy (**400+ sites**), Wistia (**500,000+ embedded sites**), Invidious & Piped (**50+ YouTube frontends**), Wikimedia Commons & Wikipedia (**300+ wikis**), plus direct HTML5/OpenGraph media pages |
| **HD Profile Pictures & Banners** | Pass any profile URL from **YouTube, TikTok, Instagram, Facebook, X/Twitter, Threads, Bluesky, Telegram, Twitch, SoundCloud, GitHub, or Dailymotion** to extract full-resolution profile pictures and channel banners |

---

## Maintenance, Updates & Community

This API is actively maintained and **100% free and unlimited** for the community. All announcements, new platform support, and maintenance notices are posted first on Telegram — join **[t.me/auraffxofficial](https://t.me/auraffxofficial)** to stay informed.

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
