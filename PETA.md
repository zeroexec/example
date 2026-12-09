# PETA proyek

Perbarui file ini setiap kali struktur berubah. Update terakhir: 004

## File
- index.html : GALERI sederhana (halaman utama): judul, filter, grid kartu
- 404.html : halaman 404 mandiri (CSS inline; ubah BASE di skrip bila repo proyek, misal "/nama-repo/")
- assets/galeri.css : gaya galeri (token, gaya teks, kartu, thumbnail)
- assets/contoh.js : DATA kartu (window.CONTOH): judul, jenis, ikon, deskripsi, status ('tersedia' atau 'segera'), path. 28 kartu: 1 tersedia (Teras Kopi), 27 segera. Saat contoh jadi: ubah status dan isi path
- assets/galeri.js : render kartu (iframe untuk tersedia, tile ikon untuk segera), filter (Semua, Siap dilihat, Landing page, Website), skala thumbnail, reveal
- contoh/<slug>/ : satu folder per contoh (index.html, style.css, script.js, PROMPT_GAMBAR.md, gambar/.gitkeep). Aturan wajib: README bagian 7
- contoh/teras-kopi/ : landing page kedai kopi fiktif. Belum sesuai bagian 7 (belum ada slot gambar dan PROMPT_GAMBAR.md, favicon emoji)
- README.md : aturan kerja untuk AI
- PETA.md : peta ini

## index.html (id penting)
- #filters : tombol filter (dibuat oleh galeri.js)
- #count : teks "N dari M contoh"
- #list : grid kartu (dibuat oleh galeri.js)
- #empty : pesan saat filter tidak punya hasil

## assets/galeri.js
- Membaca window.CONTOH, membuat filter dan kartu
- Thumbnail = iframe 1280x800 diskalakan lewat ResizeObserver
- Reveal kartu dengan IntersectionObserver

## contoh/teras-kopi
index.html id seksi: nav, #menu, #top (hero), tagline (data-words), #manfaat, #cara, #ulasan, #faq, #kontak (form#form), footer (#privasi, #syarat)
style.css : cari dengan grep -n "=====" ; token di :root
script.js : WA_NUMBER dan WA_TEXT di baris paling atas (ganti nomor klien); menu mobile, reveal, tagline, menu aktif, validasi form
Independen: tidak ada tautan ke galeri atau contoh lain

## Dependensi eksternal
Google Fonts Manrope; Phosphor Icons 2.1.1 (unpkg)
