# Audit anti-slop: wireframe redesign portfolio

- **Yang diaudit:** wireframe "Portfolio redesign wireframe" di Claude Design (artboard `Main.dc.html`, versi 15 Des 2026)
- **Alat:** skill `anti-slop-design` (`.claude/skills/anti-slop-design`), gate 1–6 di `references/13-pre-emit-checklist.md`
- **Skala:** CRITICAL = wajib diulang · HIGH = ulang kecuali bisa dibela dalam satu kalimat spesifik · MEDIUM = beri alasan atau ganti · LOW = pertanyakan default-nya

## Ringkasan

Arsitekturnya sudah benar: karya muncul tepat setelah hero, ada wajah asli, testimoni asli, kontak asli, dan aksen dipakai hanya untuk aksi. Masalah terbesarnya ada di tiga area:

1. **Kontras**: dua elemen gagal WCAG.
2. **Pola bawaan template**: hero dengan dua tombol, marquee logo, dan carousel berisi satu testimoni.
3. **Gerak yang terlalu banyak**: hampir setiap section punya animasi masuk. Ini persis "fade-in di semua tempat" yang dilarang skill, hanya dengan nama yang lebih keren.

## Temuan

| # | Sev | Area | Temuan | Perbaikan |
|---|---|---|---|---|
| 1 | **CRITICAL** | Aksesibilitas | Nama proyek yang tidak aktif (#B5B3AD di atas #FEFCF6) kontrasnya cuma ±2,0:1. Teks 28 px tetap butuh minimal 3:1. | Ubah ke #8A8780 (±3,5:1) untuk teks besar. Penanda baris aktif cukup lewat warna tinta + titik aksen. |
| 2 | **CRITICAL** | Aksesibilitas | Kalimat abu-abu di About (#B5B3AD, ±2,0:1) jadi teks final kalau animasi mati atau reduced-motion aktif. | Kondisi akhir dan versi reduced-motion harus tinta penuh. Abu-abu hanya untuk kondisi awal animasi. |
| 3 | HIGH | Layout (05) | Hero = pill → headline besar → sub abu-abu → dua tombol. Ini pola hero "instant reject", cuma rata kiri. | Satu aksi saja ("View selected work"), karena kontak sudah ada di nav dan footer. Pertimbangkan membuang pill "Available for work", atau pindahkan ke nav. |
| 4 | HIGH | Komponen (6.8) | Marquee logo yang auto-scroll. Riset NN/g: banner blindness, interaksi mendekati nol. | Grid logo statis: semua terlihat sekaligus, dibagi dua baris berlabel "Worked at" dan "Clients". Kalau tetap mau bergerak: tanpa auto-scroll, hanya ikut scroll, dengan versi reduced-motion statis. |
| 5 | HIGH | Komponen (6.8) | Carousel testimoni dengan tombol ← →, padahal testimoni asli cuma satu. Kartu kedua placeholder. | Tampilkan satu testimoni Hafizh besar-besaran, tanpa carousel. Tambahkan yang lain nanti dalam bentuk grid. |
| 6 | HIGH | Gerak (7.4) | Parallax pada nama raksasa di footer: skill melarang parallax pada teks. | Nama footer diam, atau cukup reveal sekali tanpa parallax. |
| 7 | HIGH | Gerak (7.x) | Animasi masuk ada di hampir semua section: hero, media, kartu, angka, kata, footer. | Pilih tiga momen yang punya tugas cerita: (a) headline hero, (b) indeks proyek yang sticky, (c) pergantian latar ke testimoni. Sisanya diam. |
| 8 | HIGH | Kepercayaan (18) | Logo klien (UOB, 2K, SG Enable) dari pekerjaan di agensi. Logo tanpa izin termasuk tier 5 "negatif". | Pastikan GERMS dan kliennya mengizinkan logo dipakai di portfolio pribadi. Kalau ragu, tulis nama klien sebagai teks di setiap studi kasus, bukan sebagai logo wall. |
| 9 | MEDIUM | Tipografi (04) | Inter Tight masih keluarga Inter, default yang ditandai skill. Situs lama juga pakai Inter. | Pakai Geist (sepasang dengan Geist Mono yang sudah dipakai), atau beri alasan tertulis kenapa Inter Tight. |
| 10 | MEDIUM | Copy (08) | "Get in touch" ada di daftar frasa terlarang. | Ganti dengan aksi spesifik: "Email me", "Book a mentoring call" atau "Hire me". |
| 11 | MEDIUM | Copy (08) | Em-dash di body copy ("…case studies — the problem…", "…usable — for the people…"). | Pecah jadi dua kalimat, atau pakai titik dua. |
| 12 | MEDIUM | Copy (Gate 3) | Headline "I make complex products feel simple." generik dan tidak bisa dicek. | Jadikan spesifik dan bisa diverifikasi, misalnya diambil dari testimoni Hafizh atau satu hasil proyek nyata. |
| 13 | MEDIUM | Bukti | Angka "3 companies" dan "2 mentor certifications" cuma mengisi ruang (tier 3–4). Penghitung angka yang naik juga pola klise. | Ganti dengan satu fakta yang bisa dicek, misalnya jumlah mentee atau satu metrik proyek. Atau buang baris angkanya. |
| 14 | MEDIUM | Data palsu | Penggaris tahun 2019–2025 di bawah proyek adalah angka karangan. | Isi dengan tahun proyek yang sebenarnya, atau hapus penggarisnya. |
| 15 | MEDIUM | Komponen | Empat kartu studi kasus identik dalam satu baris. | Beri hierarki: satu studi kasus utama yang besar, sisanya dalam daftar. |
| 16 | LOW | Aksesibilitas | Tidak ada skip link dan tidak ada landmark `<footer>`. Kontak berada di dalam `<main>`. | Tambahkan saat dibangun jadi kode. |
| 17 | LOW | Register (15) | Mengambil gaya shortscut (sebuah agensi) berisiko membuat situs terlihat seperti "agensi" padahal ini satu orang. | Pertahankan suara orang pertama ("I") dan wajah asli. Jangan pakai "we". |

## Yang sudah benar

- Karya proyek muncul pertama setelah hero, sesuai "the work, large, first" untuk kategori portfolio.
- Ada foto potret asli, testimoni asli dengan nama dan jabatan, serta kontak yang bisa diklik.
- Aksen #D9214A punya satu arti: aksi dan posisi aktif.
- Teks abu-abu kecil (#6E6C66) dan catatan (#C2183F) lolos 4,5:1.
- `prefers-reduced-motion` sudah direncanakan.
- Tidak ada gradien, efek glass, blob, emoji, atau buzzword.

## Gate 6: ide visual

Skill bertanya: "Apakah ada ide visual, atau cuma tidak ada ide yang buruk?" Saat ini jawabannya baru "minimalis ala shortscut", dan itu gaya pinjaman, bukan ide.

Usulan ide yang benar-benar milikmu, berangkat dari kekuatan yang disebut Hafizh ("taking something complicated and making it usable"): **setiap proyek dibuka dengan "sebelum → sesudah"**. Indeks proyek yang sticky menampilkan alur yang rumit, lalu saat di-scroll berubah jadi versi yang sudah kamu sederhanakan. Gerakan scroll punya tugas cerita, sehingga terasa tidak garing tanpa harus menganimasikan semuanya.

## Belum dicek

- Pengecekan di browser sungguhan (axe-core, zoom 200%, keyboard, lebar 375 px). Wireframe ini belum jadi kode.
- Kontras logo setelah dibuat abu-abu.

## Status perbaikan (15 Des 2026)

Sudah diperbaiki di wireframe: #1, #2, #3, #4, #5, #6, #7, #9, #10, #11, #12, #13, #14, #15, #16.

- #3: hero tinggal satu tombol. "Open to work" dipindah ke nav.
- #4: marquee diganti dua baris logo statis, "Worked at" dan "Clients".
- #5: satu testimoni besar, tanpa carousel.
- #7: gerak dipangkas jadi tiga momen (headline hero, scrub before → after di Selected work, latar hitam di Kind words).
- #9: font diganti ke Geist + Geist Mono.
- #12: headline baru "Six years making complicated products usable."
- #13, #14: baris angka dan penggaris tahun dihapus.
- #15: satu studi kasus utama + daftar.
- #16: skip link, focus-visible, dan `<footer>` ditambahkan.

Masih terbuka:
- #8: izin logo klien dari GERMS.
- #17: dijaga terus saat menulis copy (pakai "I", bukan "we").
- Placeholder `[ ]` (judul proyek, tahun, kota) menunggu data asli.
