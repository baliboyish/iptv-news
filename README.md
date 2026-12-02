# IPTV News — US & Indonesia National News

Playlist IPTV terverifikasi untuk channel berita **US / International** dan **Berita Nasional Indonesia** (siap impor langsung ke **Nuvio IPTV**, **TiviMate**, **OTT Navigator**, **Kodi**, atau **VLC**).

---

## Single EPG URL (Gabungan US + Indonesia)

Semua file `.m3u` di repo ini **sudah menyertakan link EPG otomatis** di baris `#EXTM3U` (`url-tvg` & `x-tvg-url`) dan seluruh `tvg-id` sudah disinkronkan. Jika aplikasi IPTV meminta URL EPG terpisah, cukup tempel **1 link ini**:

- **EPG XML (Kompatibel semua player):**
  `https://raw.githubusercontent.com/baliboyish/iptv-news/main/epg.xml`
- **EPG Gzip (Lebih ringan/cepat):**
  `https://raw.githubusercontent.com/baliboyish/iptv-news/main/epg.xml.gz`
- **GitHub Pages Mirror:**
  `https://baliboyish.github.io/iptv-news/epg.xml`

> Jadwal EPG di-update otomatis setiap **12 jam** melalui GitHub Actions (`scripts/build-epg.mjs`).

---

## Link Import Langsung (Direct M3U URLs)

| File | Isi Playlist | Raw GitHub URL | Short GitHub Pages URL |
| :--- | :--- | :--- | :--- |
| **`main.m3u`** *(Rekomendasi TV)* | 21 channel inti (1 stream terbaik per channel, tanpa duplikat) | `https://raw.githubusercontent.com/baliboyish/iptv-news/main/main.m3u` | `https://baliboyish.github.io/iptv-news/main.m3u` |
| **`news.m3u`** | Semua 46 stream terverifikasi (lengkap dengan backup) | `https://raw.githubusercontent.com/baliboyish/iptv-news/main/news.m3u` | `https://baliboyish.github.io/iptv-news/news.m3u` |
| **`id.m3u`** | 23 stream khusus **Indonesia National News** | `https://raw.githubusercontent.com/baliboyish/iptv-news/main/id.m3u` | `https://baliboyish.github.io/iptv-news/id.m3u` |
| **`us.m3u`** | 23 stream khusus **US News** | `https://raw.githubusercontent.com/baliboyish/iptv-news/main/us.m3u` | `https://baliboyish.github.io/iptv-news/us.m3u` |
| **`nasional.m3u`** | 9 channel **Nasional TV (Entertainment)** terverifikasi | `https://raw.githubusercontent.com/baliboyish/iptv-news/main/nasional.m3u` | `https://baliboyish.github.io/iptv-news/nasional.m3u` |

---

## Daftar Channel Utama (`main.m3u`)

### US News
- CNN (US) (`CNN.us`)
- CNN International (Europe) (`CNNIntl.us`)
- MSNBC / MS NOW (`MSNBC.us`)
- NBC News NOW (`NBCNewsNOW.us`)
- Fox News Channel (`FoxNews.us`)
- LiveNOW from FOX (`LiveNOWFox.us`)
- Fox Business Network (`FoxBusiness.us`)
- ABC News Live (`ABCNewsLive.us`)
- CBS News 24/7 (`CBSNews.us`)

### Indonesia National News
- Metro TV (`MetroTV.id`)
- tvOne (`tvOne.id`)
- iNews (`iNews.id`)
- Kompas TV (`KompasTV.id`)
- CNN Indonesia (`CNNIndonesia.id`)
- BTV (`BTV.id`) & BeritaSatu (`BeritaSatu.id`)
- TVRI World (`TVRIWorld.id`) & TVRI Nasional (`TVRI.id`)
- CNBC Indonesia (`CNBCIndonesia.id`)
- Garuda TV (`GarudaTV.id`)
- Nusantara TV (`NusantaraTV.id`)

> **Catatan Player:** Beberapa channel (`tvOne`, `CNN Indonesia`, `CNBC Indonesia`, serta backup `p13/p14.usnlive.com`) menyertakan tag `#EXTVLCOPT:http-user-agent` dan `#EXTVLCOPT:http-referrer` di dalam M3U agar tidak terkena HTTP 403. Gunakan player yang mendukung `#EXTVLCOPT` (seperti Nuvio IPTV, TiviMate, OTT Navigator, atau VLC).
