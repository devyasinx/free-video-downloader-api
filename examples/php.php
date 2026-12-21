<?php
/**
 * Universal Free Video & Audio Downloader API — PHP cURL Example
 * Dynamically reads live API origin from api.txt — https://devyasin.online/
 */

function getApiOrigin(): string
{
    $cfg = @file_get_contents('https://raw.githubusercontent.com/devyasinx/free-video-downloader-api/main/api.txt');
    if ($cfg === false) {
        throw new RuntimeException('Unable to load api.txt config.');
    }
    $origin = rtrim(trim(strtok($cfg, "\r\n")), '/');
    if (!str_starts_with($origin, 'https://')) {
        throw new RuntimeException('Invalid API origin in api.txt.');
    }
    return $origin;
}

function fetchMedia(string $targetUrl): array
{
    $endpoint = getApiOrigin() . '/ffx/' . rawurlencode(trim($targetUrl));

    $ch = curl_init($endpoint);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_FOLLOWLOCATION => true,
        CURLOPT_TIMEOUT => 60,
        CURLOPT_HTTPHEADER => ['Accept: application/json'],
    ]);

    $body = curl_exec($ch);
    $status = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $err = curl_error($ch);
    curl_close($ch);

    if ($body === false) {
        throw new RuntimeException("Network error: {$err}");
    }

    $data = json_decode($body, true);
    if ($status < 200 || $status >= 300 || empty($data['ok'])) {
        throw new RuntimeException($data['error'] ?? "API failed (HTTP {$status})");
    }

    return $data;
}

try {
    $media = fetchMedia('https://youtu.be/dQw4w9WgXcQ');
    echo "Title: " . ($media['caption'] ?? 'Untitled') . PHP_EOL;
    echo "Best URL: " . ($media['best'] ?? '') . PHP_EOL;
} catch (Throwable $e) {
    fwrite(STDERR, "Error: " . $e->getMessage() . PHP_EOL);
    exit(1);
}
