/// Universal Free Video & Audio Downloader API — Flutter / Dart Example
/// Dynamically reads live API origin from api.txt — zero hardcoded host!

import 'dart:convert';
import 'package:http/http.dart' as http;

class MediaDownloaderClient {
  static const String apiConfigUrl =
      'https://raw.githubusercontent.com/devyasinx/free-video-downloader-api/main/api.txt';
  static String? _cachedOrigin;

  static Future<String> getApiOrigin() async {
    if (_cachedOrigin != null && _cachedOrigin!.isNotEmpty) return _cachedOrigin!;
    final res = await http.get(Uri.parse(apiConfigUrl)).timeout(const Duration(seconds: 12));
    if (res.statusCode != 200) throw Exception('API config unavailable (HTTP ${res.statusCode})');
    final origin = res.body.trim().split('\n').first.trim().replaceAll(RegExp(r'/+$'), '');
    if (!origin.startsWith('https://')) throw Exception('Invalid API origin in api.txt');
    _cachedOrigin = origin;
    return origin;
  }

  static Future<Map<String, dynamic>> fetchMedia(String targetUrl) async {
    final origin = await getApiOrigin();
    final encoded = Uri.encodeComponent(targetUrl.trim());
    final uri = Uri.parse('$origin/ffx/$encoded');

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
