# Badra Guest House — Handoff / Ringkasan Sesi

> Dokumen untuk melanjutkan pekerjaan di chat window baru. Berisi: kondisi terkini situs, apa yang sudah dikerjakan, hasil audit lengkap, dan apa yang BELUM selesai.

---

## 1. Kondisi Terkini Situs

- **Jenis:** situs statis multi-halaman (MPA), tanpa build step. Deploy target: Cloudflare Pages (output dir `/`, no build command).
- **Bahasa:** full English (baru diterjemahkan dari Indonesia).
- **Tema desain:** "garden luxury at dusk" — base hijau forest gelap + aksen brass/gold. Font: **Bodoni Moda** (display) + **Manrope** (body). Warna pakai OKLCH tokens di `css/style.css`.
- **Foto:** foto asli properti ada di `images/` (bukan stok lagi).

### Struktur file
```
BadraGuestHouse/
├── index.html      (Home — hero, teaser tiap section, galeri, testimoni, CTA)
├── tentang.html    (About)      — URL file tetap Indonesia, teks English
├── kamar.html      (Rooms)
├── fasilitas.html  (Amenities)
├── checkin.html    (Check-in)
├── galeri.html     (Gallery — 3 grup: Rooms / Breakfast & Dining / Pool & Garden)
├── lokasi.html     (Location — nearby cards + journey timeline + night map)
├── css/style.css   (semua styling + tokens)
├── js/script.js    (nav, scroll-reveal, hero parallax, journey line, WA-float auto-hide)
├── images/         (19 foto asli, sudah di-rename deskriptif)
├── sitemap.xml, robots.txt, README.md, PRODUCT.md
```
> Header, footer, dan Final CTA **di-duplikasi manual** di tiap file (tak ada templating). Kalau ubah nav/footer, ubah di 7 file sekaligus.

### Nama file gambar di `images/`
- Eksterior: `exterior-dawn.jpg`, `exterior-dusk-lit.jpg`, `exterior-dusk-wide.jpg`, `exterior-night.jpg`
- Kamar: `room-deluxe-1.jpg`, `room-deluxe-2.jpg`, `room-deluxe-3.jpg`, `room-twin-1.jpg`
- Makanan: `food-scrambled-egg.jpg`, `food-banana-crepe-1.jpg`, `food-banana-crepe-2.jpg`, `food-nasi-goreng-1.jpg`, `food-nasi-goreng-2.jpg`, `food-fruit-bowl-1.jpg`, `food-fruit-bowl-2.jpg`, `food-coconut.jpg`, `food-sandwich.jpg`
- Dining: `dining-rooftop-1.jpg`, `dining-rooftop-2.jpg`

---

## 2. Yang Sudah Dikerjakan (sesi ini)

1. **Redesign total** dari draft lama jadi tema garden-luxury dusk (CSS tokens OKLCH, Bodoni Moda + Manrope, hero full-bleed, animasi scroll-reveal + parallax via GSAP/Lenis/ScrollTrigger CDN).
2. **Info properti diperbarui:** 2 tipe kamar (Deluxe One Bedroom ×6, Twin Double Bedroom ×2), kolam renang, resepsionis 16 jam, **Free Breakfast**, lokasi Ubud (koordinat asli -8.5017997, 115.2663167), wisata terdekat (Monkey Forest, Ubud Art Market, Ubud Palace, Ubud Water Palace).
3. **Diubah dari SPA jadi MPA** — 6 halaman terpisah + halaman **Galeri** ke-7.
4. **Fix hero** — headline nabrak navbar diperbaiki (padding + ukuran clamp).
5. **Section Lokasi di-"overdrive"** — journey timeline sinematik (garis emas gambar-sendiri saat scroll + lantern spark) + night map (Google Maps di-filter dark).
6. **Nav link "Home"** ditambahkan (sebelumnya tak ada jalan balik ke beranda).
7. **Animasi** — reveal ditambah ke semua section-head + breadcrumb + parallax page-hero di semua sub-halaman.
8. **Folder dirapikan** untuk deploy; foto asli dipasang menggantikan Unsplash di semua halaman + dibuat halaman Galeri.
9. **Harga dihilangkan** → diganti CTA "Check Rates on Booking.com".
10. **Link Booking.com asli dipasang** (9 titik: navbar tiap halaman + 2 tombol kamar). Parameter sesi (`sid`, `chal_t`, dll) dibuang, hanya `aid`+`label` afiliasi dipertahankan.
11. **Fix responsive mobile** — WA-float dikecilkan + auto-hide dekat CTA; galeri grid diseragamkan (fix foto ketumpuk/zigzag di mobile).
12. **Terjemahan full English** — semua 7 halaman: nav, konten, meta/SEO, Open Graph, `og:locale`→en_US, `lang`→en, JSON-LD, alt text, pesan WhatsApp, placeholder `[GANTI]`→`[REPLACE]`.

### Git / PR
- Branch `fix/mobile-wa-float-overlap` sudah dibuat & di-push; **PR #1** dibuat: https://github.com/mahesaezharpratama-creator/badraguesthouse/pull/1 (isinya baru commit fix WA-float mobile; perubahan besar lain BELUM di-commit).
- Repo: `mahesaezharpratama-creator/badraguesthouse`, default branch `main`.
- **Catatan:** banyak perubahan (English, foto, galeri, Booking link, dll) masih uncommitted / belum masuk PR. Perlu di-commit terpisah.

---

## 3. HASIL AUDIT (prioritas untuk dilanjutkan)

**Skor: 15/20 (Good).** Diukur langsung di browser (Resource Timing, getBoundingClientRect, kontras via canvas OKLCH) di viewport 375/965/1000px. Bukan Lighthouse penuh (tak tersedia), jadi LCP/CLS resmi belum diukur tapi akar masalah sudah pasti.

| # | Dimensi | Skor | Temuan kunci |
|---|---------|------|--------------|
| 1 | Accessibility | 3/4 | Kontras & alt text solid; touch target footer/hamburger < 44px |
| 2 | Performance | 2/4 | Gambar 3936px asli (1.5–1.7MB) disajikan apa adanya — ~4MB above-the-fold |
| 3 | Responsive | 3/4 | Layout mulus semua viewport; hanya isu touch target |
| 4 | Theming | 3/4 | Token OKLCH lengkap & konsisten; single-theme (disengaja) |
| 5 | Anti-Patterns | 4/4 | Tidak ada tell AI — desain distinctive |

**Anti-patterns: LULUS** (tidak terlihat AI-generated). **Nol console error** di semua halaman.

### Temuan yang HARUS diperbaiki (BELUM dikerjakan)

**🔴 P1 — Gambar oversized & tak dioptimasi** (`images/*.jpg`)
- Semua foto asli 3936px lebar, 1.5–1.7MB/file; ditampilkan maks ~1366px (desktop) / ~580px (mobile).
- ~4MB hanya untuk 3 gambar above-the-fold; total situs 19 foto bisa 8–12MB.
- **Fix:** resize (hero ~1920, kartu ~1000, thumbnail galeri ~800), konversi **WebP**, idealnya `srcset`/`sizes`. Potensi turun ~85–90% berat.

**🟡 P2 — Touch target < standar**
- Hamburger 26×27px; link nav footer tinggi ~20px (WCAG 2.2 AA 2.5.8 minimum 24px).
- **Fix:** perbesar hit-area hamburger ≥44px (padding), tambah padding vertikal link footer.

**🟡 P2 — Gambar tanpa `width`/`height`** (13/13 `<img>`)
- Menyebabkan Cumulative Layout Shift saat foto masuk.
- **Fix:** tambahkan atribut `width`/`height` asli (CSS aspect-ratio sudah ada).

**🟡 P2 — 3 library CDN + Google Fonts multi-weight**
- GSAP + ScrollTrigger + Lenis + 2 font family. Sudah `defer`. Opsional: self-host + subset font.

**🟢 P3 — Heading hierarchy melompat** — footer pakai `<h4>` tanpa `<h3>` (h2→h4) di beberapa halaman.

**🟢 P3 — `will-change`** — jangan tambah preemptive; hanya kalau ada jank terukur.

### Yang sudah bagus (jangan dirusak)
Kontras ≥4.5:1 semua (mayoritas 8:1+), semantik landmark + aria lengkap, focus-visible, prefers-reduced-motion dihormati, reveal punya safety-net (0 elemen tersembunyi permanen), lazy-loading benar, nol overflow horizontal, token OKLCH konsisten.

### Rencana fix (urutan) — DIMINTA USER, BELUM DIKERJAKAN
1. **[P1]** Optimasi gambar: resize + WebP + `width`/`height` (menyelesaikan P1 + 2×P2 sekaligus, dampak terbesar).
2. **[P2]** Perbesar touch target hamburger & footer link (44px / 24px).
3. **[P3]** Rapikan heading hierarchy + polish akhir.

> User bilang "fix semuanya ya" lalu minta ringkasan ini dulu. **Fix belum dimulai** — mulai dari langkah 1.
> Kendala: tidak ada tool image-processing (ImageMagick/sharp) terkonfirmasi jalan di environment sebelumnya — perlu dicek ulang (`magick`/`convert`/node `sharp`) di sesi baru, atau resize manual.

---

## 4. Placeholder yang masih perlu diisi data asli (cari `[REPLACE`)
- Nomor WhatsApp asli (semua link `wa.me/62XXXXXXXXXX` — hero, kamar ×2, CTA, footer, floating button, tiap halaman).
- Detail kamar: tipe tempat tidur & kapasitas tamu Deluxe; AC/kipas/wifi & kamar mandi dalam/luar (kedua tipe) — `kamar.html`.
- Jam operasional resepsionis & prosedur di luar jam — `checkin.html`.
- Alamat jalan lengkap & patokan; jarak/menit tiap wisata terdekat; estimasi waktu tempuh journey (DPS→Ubud, Ubud→Badra); catatan parkir — `lokasi.html`.
- Cerita "About" & filosofi garden — `tentang.html`.
- Testimoni asli (3) — `index.html`.
- JSON-LD tiap halaman: `streetAddress`, `postalCode`, `telephone`, `checkinTime`, `checkoutTime`.
- Domain `badraguesthouse.com` (kalau beda), `og-image.jpg` (1200×630).
- Link OTA Agoda/Traveloka (badge di CTA masih teks saja; Booking.com sudah aktif).

## 5. Cara menjalankan lokal
- Dev server: config di `.claude/launch.json` (npx serve port 5500). Di chat baru bisa pakai preview_start name `static-site`, atau `npx serve -l 5500 .` manual.
