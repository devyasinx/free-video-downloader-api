/// Universal Free Video & Audio Downloader API — Flutter / Dart Example
/// Add `http` to pubspec.yaml: flutter pub add http

import 'dart:convert';
import 'package:http/http.dart' as http;

class MediaDownloaderClient {
  static const String apiOrigin = 'https://crrvvh33-hteeg.hf.space';

  static Future<Map<String, dynamic>> fetchMedia(String targetUrl) async {
    final encoded = Uri.encodeComponent(targetUrl.trim());
    final uri = Uri.parse('$apiOrigin/ffx/$encoded');

    final response = await http
        .get(uri, headers: {'Accept': 'application/json'})
        .timeout(const Duration(seconds: 60));

    final Map<String, dynamic> data = jsonDecode(response.body);
    if (response.statusCode != 200 || data['ok'] != true) {
      throw Exception(data['error'] ?? 'Failed to fetch media (HTTP ${response.statusCode})');
    }
    return data;
  }
}

// Example usage:
// final media = await MediaDownloaderClient.fetchMedia('https://youtu.be/dQw4w9WgXcQ');
// print('Best video URL: ${media['best']}');
