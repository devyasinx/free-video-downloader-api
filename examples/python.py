"""
Universal Free Video & Audio Downloader API — Python CLI Example
Dynamically loads the live API origin from api.txt (auto-updates if host changes!)
Install: pip install requests
Run:     python examples/python.py "https://youtu.be/dQw4w9WgXcQ"
"""

import re
import sys
from urllib.parse import quote
import requests

API_CONFIG_URL = "https://raw.githubusercontent.com/devyasinx/free-video-downloader-api/main/api.txt"


def get_api_origin() -> str:
    r = requests.get(API_CONFIG_URL, timeout=12)
    r.raise_for_status()
    origin = r.text.strip().splitlines()[0].strip().rstrip("/")
    if not origin.startswith("https://"):
        raise RuntimeError("Invalid API origin in api.txt")
    return origin


def sanitize_filename(name: str, fallback: str = "media") -> str:
    cleaned = re.sub(r'[\\/:*?"<>|\r\n\t]+', " ", name or "")
    cleaned = re.sub(r"\s+", " ", cleaned).strip(" .")[:60]
    return cleaned or fallback


def fetch_and_download(target_url: str) -> None:
    api_origin = get_api_origin()
    print(f"Fetching: {target_url}")
    res = requests.get(
        f"{api_origin}/ffx/{quote(target_url.strip(), safe='')}",
        headers={"Accept": "application/json"},
        timeout=60,
    )
    data = res.json()

    if not res.ok or not data.get("ok"):
        raise RuntimeError(data.get("error") or f"API failed with HTTP {res.status_code}")

    title = data.get("caption") or data.get("author") or "media"
    print(f"Title : {title}")
    print(f"Type  : {data.get('type')}")

    links = data.get("links") or []
    slides = data.get("slides") or []
    dl_url = data.get("best") or (links[0]["url"] if links else (slides[0]["url"] if slides else ""))
    if not dl_url:
        raise RuntimeError("No downloadable URL returned.")

    ext = "jpg" if data.get("type") in ("photos", "photo") else "mp4"
    filename = f"{sanitize_filename(title)}.{ext}"
    print(f"Saving -> {filename}")

    with requests.get(dl_url, stream=True, timeout=120) as r:
        r.raise_for_status()
        total = 0
        with open(filename, "wb") as f:
            for chunk in r.iter_content(chunk_size=65536):
                if chunk:
                    f.write(chunk)
                    total += len(chunk)

    print(f"Done! Saved {total / (1024 * 1024):.2f} MB -> {filename}")


if __name__ == "__main__":
    url = sys.argv[1] if len(sys.argv) > 1 else "https://youtu.be/dQw4w9WgXcQ"
    fetch_and_download(url)
