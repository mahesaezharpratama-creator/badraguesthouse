# Badra Guest House — Website (Draft v2, multi-page)

Situs statis multi-halaman (MPA), siap dipakai buat pitch ke klien. Semua tempat yang butuh data asli ditandai `[GANTI: ...]` — cari pakai Ctrl+F "GANTI" di tiap file `.html` buat nemuin semua titiknya.

Header, footer, dan Final CTA di-duplikasi manual di setiap halaman (tidak ada build step / templating). Kalau nanti mau ubah nav atau footer, ubah di keenam file `.html` sekaligus.

## Checklist sebelum go-live

- [x] Foto asli properti sudah terpasang di `images/` (kamar, sarapan, kolam, eksterior) — masih boleh ditambah/diganti kalau ada foto baru
- [ ] Isi tipe tempat tidur & kapasitas tamu Deluxe One Bedroom (`kamar.html`)
- [ ] Isi fasilitas kamar detail (AC/kipas, wifi, kamar mandi dalam/luar) di kedua tipe kamar
- [ ] Isi jam operasional resepsionis & prosedur di luar jam operasional (`checkin.html`)
- [ ] Isi alamat jalan lengkap & patokan terdekat (`lokasi.html`) — koordinat peta sudah asli
- [ ] Isi nomor WhatsApp asli di semua link `wa.me/62XXXXXXXXXX` (tersebar di semua halaman: hero, room x2, final CTA, footer, floating button)
- [ ] Isi jarak & rute parkir ke bangunan utama
- [ ] Isi cerita singkat & filosofi "Tentang Badra" (`tentang.html`)
- [ ] Isi testimoni asli (parafrase, jangan copy-paste persis dari review OTA)
- [ ] Ganti link "Cek di OTA" dengan URL listing Booking.com/Agoda/Traveloka asli
- [ ] Update JSON-LD schema di `<head>` tiap halaman — streetAddress, postalCode, telephone, checkin/checkout time
- [ ] Ganti domain placeholder `badraguesthouse.com` di semua file (semua `.html`, sitemap.xml, robots.txt) dengan domain asli
- [ ] Buat & pasang `og-image.jpg` (1200x630px) buat preview link share

## SEO yang udah kepasang

- Meta title, description, keywords, canonical URL
- Open Graph + Twitter Card tags
- JSON-LD structured data `LodgingBusiness` (buat rich result Google — nama, alamat, amenity, harga)
- `sitemap.xml` + `robots.txt`
- Semantic HTML (heading hierarchy h1→h2→h3, alt-ready image slots)
- Mobile-responsive, keyboard focus-visible

## Deploy ke Cloudflare Pages

1. Push folder ini ke repo GitHub
2. Connect repo di Cloudflare Pages dashboard
3. Build command: kosongin (static site, no build step)
4. Output directory: `/` (root)
5. Submit `sitemap.xml` ke Google Search Console setelah domain live

## Struktur file

```
badra/
├── index.html      (Beranda — hero, teaser tiap section, galeri, testimoni, CTA)
├── tentang.html
├── kamar.html
├── fasilitas.html
├── checkin.html
├── galeri.html     (semua foto: kamar, sarapan & bersantap, kolam & taman)
├── lokasi.html
├── images/         (foto asli properti — lihat nama file untuk tahu peran masing-masing)
├── css/style.css
├── js/script.js
├── sitemap.xml
├── robots.txt
└── README.md
```
