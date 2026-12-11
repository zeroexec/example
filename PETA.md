# PETA proyek

Perbarui file ini setiap kali struktur berubah. Update terakhir: 021

## File
- index.html : GALERI sederhana (halaman utama): judul, filter, grid kartu
- 404.html : halaman 404 mandiri (CSS inline; ubah BASE di skrip bila repo proyek, misal "/nama-repo/")
- assets/galeri.css : gaya galeri (token, gaya teks, kartu, thumbnail)
- assets/contoh.js : DATA kartu (window.CONTOH): judul, jenis, ikon, deskripsi, status ('tersedia' atau 'segera'), path. 28 kartu: 16 tersedia (Portofolio pribadi, Profil perusahaan, Properti dan perumahan, Donasi dan galang dana, Spa dan perawatan, Kursus online, Aplikasi dan SaaS, Seminar dan event, Undangan digital, Teras Kopi, Restoran dan katering, Klinik dan kesehatan, Salon dan barbershop, Bengkel dan servis, Gym dan kebugaran, Klinik hewan dan petshop), 12 segera. Saat contoh jadi: ubah status dan isi path
- assets/galeri.js : render kartu (iframe untuk tersedia, tile ikon untuk segera), filter (Semua, Siap dilihat, Landing page, Website), skala thumbnail, reveal
- contoh/<slug>/ : satu folder per contoh (index.html, style.css, script.js, PROMPT_GAMBAR.md, gambar/.gitkeep). Aturan wajib: README bagian 7
- contoh/teras-kopi/ : landing page kedai kopi fiktif. Sudah sesuai bagian 7 (karakter nota kertas, slot gambar, PROMPT_GAMBAR.md, responsif 7.5)
- contoh/dapur-pelita/ : landing page restoran dan katering fiktif, sesuai bagian 7
- contoh/klinik-bening/ : landing page klinik fiktif, sesuai bagian 7
- contoh/torsi-garasi/ : landing page bengkel motor dan mobil fiktif, sesuai bagian 7
- contoh/denyut-fitness/ : landing page gym 24 jam dan studio kelas fiktif (tema malam ungu dan limau, motif garis denyut), sesuai bagian 7
- contoh/kumis-kawan/ : landing page klinik hewan dan petshop fiktif (gaya stiker: sage, bunga matahari, koral, garis tebal), sesuai bagian 7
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

## contoh/torsi-garasi
index.html seksi (marker SEKSI): navigasi (header.bar, nav#menu, .dok, #bukaMenu), hero (#top, .odo [data-hitung]), pita, cek servis (#cek, form#form: [name=jenis], .gauge, #odo, #jarak, #item, #total, #durasi, #slot, #nama, #nopol, #galat), proses (#proses, .tl, slot kunci-pas), layanan (#layanan, .bento .k), ulasan, tanya (#tanya), footer (#privasi, #syarat)
Navigasi: satu markup nav#menu. Mobile = dok bawah + lembar menu dari bawah (class html.buka); tablet dan desktop = bar atas
style.css : grep -n "=====" ; token di :root; titik patah 640, 1024, 1440 dan ponsel landscape
script.js : WA_NUMBER, WA_TEXT di atas; data SERVIS (interval km, harga, menit per jenis), ANTREAN dan KAPASITAS; seksi: whatsapp, menu bawah, kata terpecah, reveal dan penghitung, progres dan garis proses, tilt kartu, cek servis dan antrean, slot gambar
PROMPT_GAMBAR.md : 6 slot (hero-bengkel, mekanik, servis-mesin, ruang-tunggu, oli-botol, kunci-pas)
Independen: tidak ada tautan ke galeri atau contoh lain

## Dependensi eksternal
Google Fonts Manrope (galeri), Fraunces dan DM Sans (Teras Kopi), Cormorant Garamond dan Hanken Grotesk (Dapur Pelita), Bricolage Grotesque dan Figtree (Klinik Bening), Anton dan Work Sans (Pangkas Garis), Chakra Petch dan IBM Plex Sans (Torsi Garasi); Phosphor Icons 2.1.1 (unpkg)

## contoh/denyut-fitness
index.html seksi (marker SEKSI): navigasi (header.bar, nav#menu, .dok, #bukaMenu, .tabir), hero (#top, .ecg, [data-hitung]), pita (.pita-isi), paket (#paket, form#penc: [name=tujuan], #frek, [name=durasi]; #hasil, #h-nama, #h-bln, #h-cat, #h-wa; #tiers .tier[data-tier]), kelas (#kelas, #filter, #hari, #listKelas), fasilitas (#fasilitas, .bento .b1 sampai .b6), pelatih (#pelatih, .pk), perjalanan (#perjalanan, ol#tl), ulasan, tanya (#tanya), daftar (#daftar, form#form, #g-nama, #g-wa, #g-tujuan, #sukses), footer (#privasi, #syarat)
Navigasi: satu markup nav#menu. Mobile = dok bawah + lembar menu dari bawah (class html.buka); tablet = bar atas dua baris; desktop = bar satu baris
style.css : grep -n "=====" ; token di :root; titik patah 640, 1024, 1440, 1920 dan ponsel landscape
script.js : WA_NUMBER, WA_AWAL di atas; data TIER, DISKON, TUJUAN (pencocok paket) dan KELAS (jadwal: hari, jam, nama, tipe, pelatih, kuota, terisi, menit); seksi: whatsapp, menu bawah, kata terpecah, reveal dan penghitung, pita, progres dan garis proses, tilt dan magnetik (desktop), pencocok paket, jadwal kelas, form daftar, detail footer, slot gambar
PROMPT_GAMBAR.md : 8 slot (hero-latihan, zona-beban, zona-kardio, studio-kelas, ruang-pulih, pelatih-raka, pelatih-santi, pelatih-dimas)
Independen: tidak ada tautan ke galeri atau contoh lain

## contoh/kumis-kawan
index.html seksi (marker SEKSI): navigasi (header.bar, nav#menu, #bukaMenu, a.cta-bar, a.fab), hero (#top, .hero-g, .blob[data-para], [data-hitung]), pita, layanan (#layanan, .lay-daftar .kt), vaksin (#vaksin, form#vform: [name=jenis], #umur; #vlist, #v-wa), petshop (#petshop, #filter, #prod .p[data-kat], #kosong), dokter (#dokter, .d-foto, .d-foto2), ulasan, jam (#jam, #jamd, #status), janji (#janji, form#form, #g-nama, #g-wa, #g-hewan, #g-tgl, #layanan-s, #sukses), footer (#privasi, #syarat)
Navigasi: satu markup nav#menu. Di bawah 1024px = tombol burger + menu layar penuh (html.buka); mobile punya tombol mengambang .fab; tablet memakai pil atas dengan .cta-bar; desktop (1024 ke atas) = pil atas dengan menu terbuka
style.css : grep -n "=====" ; token di :root; kartu stiker = class .kt (bayangan keras lewat box-shadow); titik patah 640, 1024, 1440, 1920 dan ponsel landscape
script.js : WA_NUMBER, WA_AWAL di atas; data VAKSIN (nama, minggu ideal per jenis) dan JAM (jam buka per hari); seksi: whatsapp, menu layar penuh, reveal dan penghitung, pita, blob melayang, jejak telapak (desktop), perencana vaksin, katalog petshop, jam buka, form janji, detail footer, slot gambar
PROMPT_GAMBAR.md : 10 slot (hero-sahabat, dokter-sari, ruang-periksa, grooming, pakan-kucing, pakan-anjing, mainan-tali, pasir-gumpal, kalung-hewan, tas-bawa); slot produk dan hero berlatar transparan
Independen: tidak ada tautan ke galeri atau contoh lain

## contoh/sekar-bima
Undangan pernikahan fiktif (biru porselen dan bata, lengkung gapura; Italiana dan Karla; ikon tidak dipakai)
index.html seksi (marker SEKSI): sampul (#sampul, ?to=Nama), hero (#top), mempelai, acara (#acara), cerita (#cerita, .galeri), rsvp (#rsvp, #form), kado (#kado)
Navigasi: satu markup nav. Mobile = dok bawah; desktop = pil atas dengan hero menetap di kiri
script.js : WA_NUMBER dan MULAI di atas; tanggal juga ada di index.html dan tautan kalender
PROMPT_GAMBAR.md : 6 slot (mempelai, sekar, bima, galeri-taman, galeri-cincin, galeri-tawa)

## contoh/temu-rintis
Seminar usaha kecil fiktif (poster tegas: oranye, hitam, putih; Syne dan Albert Sans)
index.html seksi (marker SEKSI): navigasi, hero (#top), agenda (#agenda: #filter, #sesi, #pilihan), pembicara, lokasi, tiket (#tiket: #form, #jml, #total), tanya
Navigasi: satu markup nav. Mobile = bilah bawah; desktop = bar atas
script.js : WA_NUMBER dan data SESI di atas
PROMPT_GAMBAR.md : 5 slot (hero-panggung, pembicara-nadia, pembicara-yoga, pembicara-maya, venue)

## contoh/alir-kas
Aplikasi catatan kas fiktif (hijau hutan dan lila; Sora dan Plus Jakarta Sans)
index.html seksi (marker SEKSI): navigasi, hero dan demo (#demo: #catat, #saldo, #grafik, #riwayat), fitur, cerita, harga (#tahunan), tanya, coba (#daftar)
Navigasi: satu markup nav. Mobile = baris geser di atas + tombol coba menempel di bawah; desktop = pil mengambang
script.js : WA_NUMBER dan data AWAL di atas
PROMPT_GAMBAR.md : 5 slot (fitur-catat, fitur-struk, fitur-laporan, pengguna-warung, pengguna-bengkel)

## contoh/kelas-bingkai
Kursus foto ponsel fiktif (kamar gelap: grafit dan kuning film; DM Serif Display dan Outfit)
index.html seksi (marker SEKSI): navigasi, hero, banding (#geser), kurikulum (#waktu, #estimasi, details[data-jam]), karya, pengajar, tanya, daftar (#form)
Navigasi: satu markup nav. Mobile = baris atas + tombol daftar menempel di bawah; desktop = bar atas penuh
script.js : WA_NUMBER di atas
PROMPT_GAMBAR.md : 6 slot (hero-memotret, contoh-edit, karya-pasar, karya-potret, karya-makanan, pengajar)

## contoh/rumah-teduh
Spa fiktif (pasir, kakao, mawar tanah; bentuk batu sungai; Marcellus dan Mulish)
index.html seksi (marker SEKSI): navigasi, hero, ritual, napas (#mulai), suasana, reservasi (#form, #total), tanya
Navigasi: satu markup nav. Mobile = dok bawah; desktop = bar atas dengan merek di tengah
script.js : WA_NUMBER di atas
PROMPT_GAMBAR.md : 6 slot (hero-ruang, ritual-pijat, ritual-lulur, ritual-wajah, taman, bahan)

## contoh/sumur-bersama
Galang dana air bersih fiktif (biru air, kuning matahari, gelombang; Newsreader dan Rubik)
index.html seksi (marker SEKSI): navigasi, hero, cerita, dana, kabar, tanya, donasi (aside: #air, #form, #dampak)
Navigasi: satu markup nav. Mobile = baris atas + tombol donasi menempel di bawah; desktop = bar atas, kartu donasi menempel di kanan
script.js : WA_NUMBER, TARGET, TERKUMPUL di atas
PROMPT_GAMBAR.md : 6 slot (hero-desa, cerita-antre, cerita-gali, cerita-air, relawan, warga)

## contoh/lembah-asri
Perumahan fiktif (arsitektural: putih kapur, hijau arang, kuningan, garis tipis; Libre Caslon Display dan Jost)
index.html seksi (marker SEKSI): navigasi, hero, tipe (tab #t36 #t45 #t60), kpr (#hitung, #cicil), lokasi, survei (#form), tanya
Navigasi: satu markup nav. Mobile = baris atas + dua tombol menempel di bawah; desktop = bar atas
script.js : WA_NUMBER di atas; harga unit ada di index.html (opsi #unit, data-harga, panel tipe)
PROMPT_GAMBAR.md : 6 slot (hero-rumah, tipe-36, tipe-45, tipe-60, lingkungan, interior)

## contoh/karsa-tapak
Website profil perusahaan kontraktor fiktif (beton, tinta, merah sinyal; Archivo dan Source Sans 3)
Halaman (hash, satu index.html): #beranda, #layanan, #proyek, #tentang, #kontak (class .hal)
Navigasi: header.bar. Mobile = tombol Menu (html.buka); tablet dan desktop = tautan terbuka
script.js : WA_NUMBER di atas; seksi: halaman dan menu, filter proyek, kontak, slot gambar
PROMPT_GAMBAR.md : 6 slot (hero-lokasi, proyek-gudang, proyek-sekolah, proyek-klinik, tim, studio)

## contoh/laras-anindita
Portofolio desainer fiktif (abu lavender, hitam, merah muda tajam; Instrument Serif dan Instrument Sans)
Halaman (hash, satu index.html): #karya, #tentang, #riwayat, #kontak (class .hal); rincian karya di dialog #rinci
Navigasi: satu markup nav. Mobile = tab bawah; desktop = kolom kiri menetap
script.js : WA_NUMBER di atas
PROMPT_GAMBAR.md : 6 slot (karya-aplikasi, karya-kemasan, karya-poster, karya-situs, potret, meja)
