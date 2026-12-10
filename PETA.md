# PETA proyek

Perbarui file ini setiap kali struktur berubah. Update terakhir: 009

## File
- index.html : GALERI sederhana (halaman utama): judul, filter, grid kartu
- 404.html : halaman 404 mandiri (CSS inline; ubah BASE di skrip bila repo proyek, misal "/nama-repo/")
- assets/galeri.css : gaya galeri (token, gaya teks, kartu, thumbnail)
- assets/contoh.js : DATA kartu (window.CONTOH): judul, jenis, ikon, deskripsi, status ('tersedia' atau 'segera'), path. 28 kartu: 4 tersedia (Teras Kopi, Restoran dan katering, Klinik dan kesehatan, Salon dan barbershop), 24 segera. Saat contoh jadi: ubah status dan isi path
- assets/galeri.js : render kartu (iframe untuk tersedia, tile ikon untuk segera), filter (Semua, Siap dilihat, Landing page, Website), skala thumbnail, reveal
- contoh/<slug>/ : satu folder per contoh (index.html, style.css, script.js, PROMPT_GAMBAR.md, gambar/.gitkeep). Aturan wajib: README bagian 7
- contoh/teras-kopi/ : landing page kedai kopi fiktif. Sudah sesuai bagian 7 (karakter nota kertas, slot gambar, PROMPT_GAMBAR.md, responsif 7.5)
- contoh/dapur-pelita/ : landing page restoran dan katering fiktif, sesuai bagian 7
- contoh/klinik-bening/ : landing page klinik fiktif, sesuai bagian 7
- README.md : aturan kerja untuk AI (bagian 7.5 = aturan responsif: tampilan berbeda mobile, tablet, desktop, layar sangat lebar)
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
index.html seksi (marker SEKSI): hero (#top, .visual, .nota), marquee (.mq), pesan (#pesan: .items, .item, aside.total, #lok, #kirim), cara (#cara: slot kurir, .tl), manfaat (#manfaat, .big b[data-ke]), ulasan (#ulasan, .rev), faq (#faq), footer (#kontak, #privasi, #syarat)
Navigasi: satu markup nav.dock. Mobile = dock bawah, desktop = bar atas
style.css : grep -n "=====" ; token di :root; titik patah 640, 1024, 1440 dan ponsel landscape
script.js : WA_NUMBER, WA_TEXT, ONGKIR, GRATIS_DI_ATAS di atas; seksi: tautan whatsapp, kata terpecah, reveal dan penghitung, progres dan parallax, tombol magnetik, pemilih menu dan nota, slot gambar
PROMPT_GAMBAR.md : 6 slot (hero-meja, es-kopi, roti-bakar, teh-tarik, americano, kurir)
Independen: tidak ada tautan ke galeri atau contoh lain

## contoh/dapur-pelita
index.html seksi (marker SEKSI): hero (#top, .plate), menu (#menu: .tabs, #list li[data-k], slot menu-meja), cerita (#cerita), keunggulan (.bento), katering (#katering: .calc, #jml, #tgl, #est, #kirim), ulasan (#ulasan: .qf, .qtabs), faq (#faq), footer (#reservasi, #privasi, #syarat)
Navigasi: satu markup nav.nav-links. Mobile = menu layar penuh (burger, class html.buka), desktop = bar atas
style.css : grep -n "=====" ; titik patah 640, 1024, 1440 dan ponsel landscape
script.js : WA_NUMBER dan WA_TEXT di atas; teks WhatsApp per tombol lewat atribut data-wa; seksi: tautan whatsapp, menu layar penuh, reveal, sorotan kursor, tombol magnetik, filter menu, ulasan, kalkulator katering, slot gambar
PROMPT_GAMBAR.md : 5 slot (hero-piring, menu-meja, dapur, tumpeng, meja-malam)
Independen: tidak ada tautan ke galeri atau contoh lain

## contoh/klinik-bening
index.html seksi (marker SEKSI): hero (#top, .ecg, .floats), layanan (#layanan, .poli), janji (#janji: #poli, #dokter, #hari, #jam, #nama, #hp, #ringkas, #kirim), angka (.band), ulasan (#ulasan, .bub), faq (#faq), footer (#privasi, #syarat), bilah janji melekat (#sticky, mobile)
Navigasi: satu markup nav.nav-links. Mobile = baris chip di bawah brand, desktop = bar atas sticky
style.css : grep -n "=====" ; titik patah 640, 1024, 1440 dan ponsel landscape
script.js : WA_NUMBER dan WA_TEXT di atas; data jadwal contoh di const POLI (hari, jam, dokter); seksi: tautan whatsapp, kata terpecah dan reveal, bilah janji, data jadwal, pemilih jadwal, kirim janji, slot gambar
PROMPT_GAMBAR.md : 4 slot (hero-klinik, ruang-periksa, tim-dokter, ruang-tunggu)
Independen: tidak ada tautan ke galeri atau contoh lain

## contoh/pangkas-garis
index.html seksi: hero (#top), booking (#layanan: .daftar, .tiket), gaya (#gaya, .rel), pita, ruang, tanya (#tanya), footer
Navigasi: satu markup nav.nav. Mobile/tablet = bilah bawah, desktop = rel samping kiri
script.js : WA_NUMBER dan WA_TEXT di atas; seksi: kata terpecah, booking, slot gambar
PROMPT_GAMBAR.md : 6 slot (hero-kursi, gaya-fade, gaya-sisir, gaya-tekstur, ruang, alat)

## Dependensi eksternal
Google Fonts Manrope (galeri), Fraunces dan DM Sans (Teras Kopi), Cormorant Garamond dan Hanken Grotesk (Dapur Pelita), Bricolage Grotesque dan Figtree (Klinik Bening), Anton dan Work Sans (Pangkas Garis); Phosphor Icons 2.1.1 (unpkg)
