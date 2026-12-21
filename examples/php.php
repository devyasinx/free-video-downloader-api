<?php
/**
 * Universal Free Video & Audio Downloader API — PHP cURL Example
 * Free & Unlimited (No API Key Required) — https://devyasin.online/
 */

function fetchMedia(string $targetUrl): array
{
    $endpoint = 'https://crrvvh33-hteeg.hf.space/ffx/' . rawurlencode(trim($targetUrl));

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

// Example usage:
try {
    $media = fetchMedia('https://youtu.be/dQw4w9WgXcQ');
    echo "Title: " . ($media['caption'] ?? 'Untitled') . PHP_EOL;
    echo "Best URL: " . ($media['best'] ?? '') . PHP_EOL;
    foreach ($media['links'] ?? [] as $link) {
        echo " - [{$link['kind']}] {$link['label']}: {$link['url']}" . PHP_EOL;
    }
} catch (Throwable $e) {
    fwrite(STDERR, "Error: " . $e->getMessage() . PHP_EOL);
    exit(1);
}
