#!/usr/bin/env bash
# Universal Free Video, Audio & Media Downloader API — cURL Examples
# Automatically resolves live API origin from api.txt!

API_ORIGIN=$(curl -s "https://raw.githubusercontent.com/devyasinx/free-video-downloader-api/main/api.txt" | head -n 1 | tr -d '\r\n' | sed 's:/*$::')

# 1. YouTube HD Video + MP3 Audio + Thumbnail
curl -s -H "Accept: application/json" \
  "${API_ORIGIN}/ffx/https%3A%2F%2Fyoutu.be%2FdQw4w9WgXcQ" | jq .

# 2. TikTok Watermark-Free Video + Audio
curl -s -H "Accept: application/json" \
  "${API_ORIGIN}/ffx/https%3A%2F%2Fwww.tiktok.com%2F%40scout2015%2Fvideo%2F6718335390845095173" | jq .

# 3. Pinterest Original HD Photo / Video
curl -s -H "Accept: application/json" \
  "${API_ORIGIN}/ffx/https%3A%2F%2Fwww.pinterest.com%2Fpin%2F211174977328258%2F" | jq .

# 4. Social Profile Picture & Banner (12 Platforms)
curl -s -H "Accept: application/json" \
  "${API_ORIGIN}/ffx/https%3A%2F%2Fwww.youtube.com%2F%40MrBeast" | jq .

# 5. Instant Hosted Web Download Page
echo "${API_ORIGIN}/link/https://youtu.be/dQw4w9WgXcQ"
