# README untuk AI: Galeri contoh website dan landing page

File ini khusus untuk AI. Baca file ini dan `PETA.md` dulu. Jangan membuka file lain sebelum benar benar perlu.

## 1. Ringkasan proyek

- Situs statis (HTML, CSS, JS murni) tanpa framework, bundler, atau npm. Semua jalan di browser.
- Halaman utama (`index.html`) adalah GALERI sederhana: kartu berbagai jenis website dan landing page, dengan filter (Semua, Siap dilihat, Landing page, Website).
- Setiap contoh hidup di foldernya sendiri: `contoh/<slug>/` (berisi `index.html`, `style.css`, `script.js`). Contoh INDEPENDEN: tidak berbagi file dengan contoh lain dan tidak memiliki tautan ke galeri atau ke contoh lain. Pengunjung masuk ke contoh lewat galeri, tetapi di dalam contoh tampilannya seperti website biasa milik klien.
- Kartu galeri dibuat dari satu file data: `assets/contoh.js`. Kartu berstatus `tersedia` menampilkan pratinjau iframe langsung ke halaman contoh; kartu berstatus `segera` hanya tile ikon dan label "Segera hadir" (isinya menyusul, tanpa halaman).
- Contoh yang sudah jadi: `contoh/teras-kopi/` (landing page kedai kopi fiktif, tombol utama pesan lewat WhatsApp). Contoh kedua: `contoh/dapur-pelita/` (restoran dan katering fiktif, tema gelap anggur dan saffron, dibuat sesuai bagian 7). Contoh ketiga: `contoh/klinik-bening/` (klinik fiktif, tema bersih teal dan mint, pemilih jadwal dokter, dibuat sesuai bagian 7). Teras Kopi sudah dirombak (update 006) mengikuti seluruh bagian 7, termasuk 7.5.
- Jenis lain sudah terdaftar di galeri sebagai `segera` dan dikerjakan satu per satu atas permintaan pengguna.
- Di-hosting di GitHub Pages (branch `main`, folder root). Semua halaman memakai `noindex` karena ini demo untuk klien.
- Semua nama, harga, angka, dan ulasan di contoh adalah CONTOH, bukan data asli klien.

## 2. Lingkungan pengguna

- Pengguna bekerja di GitHub Codespaces (Linux, bash).
- Gambar untuk contoh dibuat pengguna lewat ChatGPT dari prompt di `PROMPT_GAMBAR.md`, lalu diletakkan di `contoh/<slug>/gambar/`.
- Pengguna menyalin file secara manual atau lewat zip. Jangan menyuruh membuat file lewat terminal (cat, heredoc, sed, echo). Semua kode dikirim sebagai file di dalam zip.
- Perintah bantu di terminal pengguna: `zipit` (membuat `kirim.zip` di root proyek) dan `remove` (menghapus semua zip di root proyek).
- Pratinjau lokal: `python3 -m http.server 8000`.

## 3. Alur pembaruan lewat zip (WAJIB)

### Dari pengguna ke AI
Pengguna mengetik `zipit`, lalu mengirim `kirim.zip` ke AI.

### Langkah AI
1. Lihat isi zip tanpa mengekstrak semuanya: `unzip -l kirim.zip`.
2. Ekstrak hanya `README.md` dan `PETA.md`, lalu baca keduanya.
3. Dari `PETA.md`, tentukan file dan seksi yang perlu diubah. Ekstrak dan baca hanya itu (lihat bagian 4).
4. Kerjakan permintaan dengan perubahan sekecil mungkin.
5. Perbarui `PETA.md` bila ada file, seksi, atau marker yang berubah, dan naikkan nomor "Update terakhir".
6. Bungkus hasil menjadi zip baru, lalu kirim bersama kode terminalnya.

### Aturan zip balasan
- Nama zip SELALU berbeda dari zip sebelumnya. Format: `update-NNN-topik.zip`, contoh `update-004-hero-baru.zip`. NNN = "Update terakhir" di `PETA.md` ditambah 1.
- Isi zip hanya file yang baru atau berubah, termasuk `PETA.md` bila diperbarui.
- Path di dalam zip relatif terhadap root proyek, tanpa folder pembungkus. Pengguna meletakkan zip di root lalu mengekstrak di sana.
- Setiap file dikirim utuh, bukan potongan atau diff.
- File yang perlu dihapus tidak bisa ikut di zip. Tulis perintah `rm` untuk file itu di kode terminal.

### Kode terminal (WAJIB, setiap kali memberi zip)
Setiap zip HARUS disertai kode terminal satu baris yang bisa langsung disalin: ekstrak zip, hapus zip, hapus file lama bila ada, lalu jalankan proyek. Template:

```
unzip -oq update-004-hero-baru.zip && rm update-004-hero-baru.zip && python3 -m http.server 8000
```

Dengan penghapusan file lama:

```
unzip -oq update-004-hero-baru.zip && rm update-004-hero-baru.zip && rm -f contoh/teras-kopi/lama.css && python3 -m http.server 8000
```

Catatan:
- Pakai nama zip yang sama persis dengan zip yang baru dikirim.
- Pesan "Address already in use" tidak berbahaya: server sudah jalan, pengguna cukup memuat ulang tab pratinjau.
- Jika pengguna ingin langsung online, tambahkan: `git add -A && git commit -m "pesan singkat" && git push`.

## 4. Hemat token (WAJIB)

- Mulai dari `PETA.md`. Jangan membaca file besar secara utuh.
- Cari dengan pintar:
  - Daftar seksi: `grep -n "=====" contoh/<slug>/style.css`
  - Cari kata: `grep -rn "kata_kunci" --include="*.html" --include="*.css" --include="*.js" .`
  - Baca rentang baris saja (`view_range`, atau `sed -n '40,90p' file`).
- Satu file target maksimal sekitar 150 baris. Pecah file besar bertahap saat memang perlu diubah (misalnya CSS per bagian, JS per fitur). Jangan melakukan refactor besar tanpa diminta.
- Karena contoh terpisah per folder, kerjakan hanya folder contoh yang diminta. Jangan membuka folder contoh lain.
- Beri marker pencarian: CSS `/* ===== Nama seksi ===== */`, JS `// SEKSI: nama`, HTML `<!-- SEKSI: nama -->`.
- Jaga `PETA.md` singkat dan akurat: catat file, seksi, id penting, dan letak konfigurasi. Jangan memakai nomor baris karena cepat basi.
- Jangan membaca ulang file yang baru ditulis. Jangan mengulang isi file di jawaban.

## 5. Mengisi atau menambah contoh

Urutan kerja:
1. Baca bagian 7 (aturan website). Tulis dulu `contoh/<slug>/PROMPT_GAMBAR.md` (karakter, gaya gambar, daftar slot), baru bangun halamannya.
2. Struktur folder:
   ```
   contoh/<slug>/
     index.html
     style.css
     script.js
     PROMPT_GAMBAR.md
     gambar/.gitkeep      (folder tempat gambar nanti diletakkan)
   ```
   Semua file contoh berada di dalam foldernya sendiri (CSS, JS, gambar). Jangan memakai file dari luar folder.
3. Di `assets/contoh.js`: kartu jenis itu sudah ada dengan `status: 'segera'`. Ubah menjadi `status: 'tersedia'` dan tambahkan `path: 'contoh/<slug>/'`. Untuk jenis yang belum terdaftar, tambahkan objek baru: `judul`, `jenis` ("Landing page" atau "Website"), `ikon` (nama ikon Phosphor, mis. `ph-coffee`), `deskripsi` (satu baris pendek), `status`, `path` (hanya bila tersedia).
4. Jangan menambahkan tombol atau tautan kembali ke galeri.
5. Perbarui `PETA.md`. Kartu, filter, dan pratinjau galeri muncul otomatis, tidak ada kode galeri yang perlu diubah.

## 6. Aturan galeri (hanya `index.html` dan `assets/`)

Gaya galeri sengaja tenang dan seragam supaya contoh di dalamnya yang menonjol. Aturan ini TIDAK berlaku untuk halaman contoh. Sebaliknya, bagian 7.5 (tampilan berbeda per layar) berlaku untuk contoh saja; galeri cukup responsif lewat grid yang menyesuaikan lebar.

- Satu font: Manrope (400, 500, 600). Tema gelap. Ukuran teks dari gaya bernama (`heading-1` sampai `caption-3`), spasi dari token `--s-25` sampai `--s-900`, radius nilai Tailwind (radius dalam = radius luar dikurangi jarak bila jarak di bawah 32px).
- Latar hanya `#000000`, `#181818`, `#1F1F1F`, `#272727`, `#313131`, `#131209`. Gradien hanya pada teks judul.
- Gerak memakai `cubic-bezier(0.22,1,0.36,1)`, hanya `transform` dan `opacity`, dan menghormati `prefers-reduced-motion`.
- Teks tanpa tanda hubung di dalam kalimat dan tanpa kata yatim di baris terakhir.

## 7. Aturan website contoh (WAJIB untuk setiap contoh)

### 7.1 Karakter: dilarang monoton
Setiap website harus punya karakter sendiri yang cocok dengan jenis bisnisnya. Jangan memakai ulang tampilan contoh lain, dan jangan memakai tampilan template generik (hero di tengah, lalu tiga kartu, lalu tanya jawab, lalu form).

- **Identitas visual berbeda antar contoh:** palet warna, font, bentuk (radius, garis, pola, tekstur), tata letak hero, dan gaya gerak. Terang, gelap, atau berwarna boleh, asal sesuai karakter. Font bebas (maksimal 2 keluarga, mis. judul dan isi) dan harus berbeda dari contoh lain.
- **Ritme seksi bervariasi:** gabungkan susunan yang berbeda, misalnya split dua kolom, bagian lebar penuh, tipografi raksasa, bento, garis waktu, galeri berselang seling, marquee, cerita yang digeser saat scroll. Pola "judul + deretan kartu" tidak boleh dipakai lebih dari dua kali berurutan.
- **Gerak dan interaksi bukan sekadar fade naik:** pakai minimal 3 jenis gerak yang berbeda dan sesuai karakter (mis. parallax halus, teks terpecah per kata atau huruf, hover magnetik, tilt, penghitung angka, progres scroll, kursor khusus, scroll snap). Tambahkan minimal 1 elemen interaktif yang bermakna untuk jenis bisnisnya (mis. filter menu restoran, kalkulator cicilan properti, slider sebelum dan sesudah, pemilih paket, tab layanan).
- **Aturan gerak yang tetap:** utamakan `transform` dan `opacity`, jangan animasikan `top`, `left`, `width`, `height`; pakai kurva easing khas (bukan `ease` atau `linear` bawaan); wajib `prefers-reduced-motion` (gerak diganti perubahan opacity biasa); observer memakai `IntersectionObserver`, bukan scroll listener tanpa throttle.
- Tulis "Karakter" (mood, palet, font, bentuk, gerak) di bagian atas `PROMPT_GAMBAR.md` agar gambar dan halaman selaras.

### 7.2 Ikon: dilarang emoji
- Emoji tidak boleh dipakai sebagai ikon, penanda daftar, dekorasi, tombol, atau favicon.
- Ikon memakai SVG inline buatan sendiri (disarankan, agar punya karakter) atau pustaka ikon: Phosphor, Solar, Iconamoon, Lucide, atau Tabler. Jangan Material Icons.
- Favicon berupa SVG bentuk (data URI atau file di folder contoh), bukan teks emoji.

### 7.3 Siap gambar
Gambar dibuat pengguna lewat ChatGPT (pembuat gambar), lalu dimasukkan ke `contoh/<slug>/gambar/`. Halaman harus tampil bagus sebelum gambar ada, dan langsung benar setelah file diletakkan tanpa mengubah kode.

- Setiap gambar adalah SLOT bernama. Markup:
  ```html
  <figure class="slot kosong" data-slot data-label="hero">
    <img data-gambar="hero" alt="Deskripsi singkat isi gambar" width="1536" height="1024" decoding="async">
  </figure>
  ```
  Nama pada `data-gambar` adalah nama file tanpa ekstensi. Untuk gambar dekoratif pakai `alt=""`. Isi `width` dan `height` sesuai rasio slot agar tata letak tidak bergeser. Gambar di bawah layar pertama memakai `loading="lazy"`.
- Placeholder: `.slot.kosong` tampil dengan latar bergaya sesuai karakter (pola, warna, atau garis) dan label nama slot lewat `::after{content:attr(data-label)}`. Tidak boleh ada ikon gambar rusak atau kotak kosong polos.
- Ekstensi bebas. Salin potongan ini apa adanya ke `script.js` (seksi `SLOT GAMBAR`); ia mencoba webp, png, jpg, jpeg, svg, gif, avif sampai ada yang cocok:
  ```js
  // SEKSI: slot gambar
  (function () {
    var EXT = ['webp', 'png', 'jpg', 'jpeg', 'svg', 'gif', 'avif'];
    document.querySelectorAll('img[data-gambar]').forEach(function (img) {
      var slot = img.closest('[data-slot]'), i = 0;
      function coba() {
        if (i >= EXT.length) { img.hidden = true; if (slot) slot.classList.add('kosong'); return; }
        img.src = 'gambar/' + img.dataset.gambar + '.' + EXT[i++];
      }
      img.addEventListener('error', coba);
      img.addEventListener('load', function () { img.hidden = false; if (slot) slot.classList.remove('kosong'); });
      coba();
    });
  })();
  ```
- Semua jenis gambar harus didukung oleh desain slot:
  - **Foto atau ilustrasi penuh (latar solid):** `object-fit: cover`, titik fokus lewat `object-position` (variabel CSS per slot). Rancang slot dengan `aspect-ratio`.
  - **Gambar transparan (produk, maskot, objek lepas, stiker):** PNG atau WebP beralfa. Slot memakai `object-fit: contain`, tanpa latar putih, bayangan lewat `filter: drop-shadow` (bukan `box-shadow`), dan latar di belakangnya adalah bagian dari desain halaman.
  - **Logo dan ikon:** SVG bila ada, atau PNG transparan; `object-fit: contain`.
  - **Pola dan tekstur:** dapat diulang (tileable), dipakai sebagai `background-image` dengan variabel CSS.
  - **Latar penuh dengan teks di atasnya:** beri lapisan penjaga keterbacaan (overlay solid atau semi transparan) supaya teks terbaca pada gambar apa pun.
- Rasio: ChatGPT umumnya menghasilkan 1:1, 3:2 (lanskap), dan 2:3 (potret). Rancang slot di sekitar rasio itu; slot dengan rasio lain (16:9, 21:9, 4:5) di-crop dengan `object-fit: cover`, dan promptnya meminta subjek di tengah dengan margin aman.

### 7.4 `PROMPT_GAMBAR.md` (WAJIB di setiap contoh)
Berisi prompt yang akan ditempel pengguna ke ChatGPT. Satu slot di HTML = satu entri di file ini, nama sama persis. Template:

```markdown
# Prompt gambar: <Nama contoh>

## Karakter
- Mood: ...
- Palet: #xxxxxx (peran), #xxxxxx (peran)
- Font: ...
- Bentuk: ...
- Gerak: ...

## Gaya gambar bersama
(satu paragraf bahasa Inggris, ditempel di awal SETIAP prompt: medium, pencahayaan, palet,
sudut kamera, suasana, dan hal yang dihindari. Tujuannya agar semua gambar terlihat satu keluarga.)

## Slot

### hero
- File: gambar/hero (simpan sebagai .webp, .png, atau .jpg)
- Dipakai di: bagian hero, sisi kanan
- Rasio: 3:2 | Latar: solid
- Prompt: <prompt bahasa Inggris yang rinci>

### produk-gelas
- File: gambar/produk-gelas
- Dipakai di: kartu menu
- Rasio: 1:1 | Latar: TRANSPARAN
- Prompt: <prompt ... transparent background, isolated subject, no ground shadow, clean soft edges>
```

Aturan isi prompt:
- Bahasa Inggris yang rinci (hasil gambar lebih akurat). Keterangan slot dalam bahasa Indonesia. Bila pengguna meminta, tulis dalam bahasa Indonesia.
- Setiap prompt memuat: subjek, komposisi dan sudut, pencahayaan, palet (sebut hex yang sama dengan halaman), gaya, rasio, dan ruang aman untuk teks bila gambar akan ditimpa teks.
- Bila slot memakai rasio berbeda antar ukuran layar (bagian 7.5), minta subjek di tengah dengan margin aman yang cukup agar tetap utuh saat dipotong ke rasio mobile maupun desktop. Satu slot tetap satu file.
- Tanpa teks, huruf, logo, atau watermark di dalam gambar. Semua teks tetap berupa teks HTML.
- Untuk gambar transparan tulis eksplisit: "transparent background, PNG, isolated subject, no background, no ground shadow, no checkerboard". Jika hasilnya tidak benar benar transparan, pengguna menghapus latarnya dulu sebelum disimpan.
- Orang dan wajah dibuat generik. Jangan meminta tokoh nyata, merek, atau karakter berhak cipta.
- Jumlah slot yang wajar: sekitar 6 sampai 14 per contoh. Beri nama file kebab case huruf kecil tanpa spasi.
- Cara pakai untuk pengguna: tempel "Gaya gambar bersama" + prompt slot ke ChatGPT, simpan hasilnya ke `contoh/<slug>/gambar/` dengan nama file sesuai slot, lalu muat ulang halaman.

### 7.5 Responsif: tampilan BERBEDA per ukuran layar
Setiap website dirancang sebagai tampilan yang berbeda untuk mobile dan desktop, dan untuk layar sempit dan lebar. Bukan satu desain yang sekadar mengecil atau melebar. Rancang tiap kelas layar secara terpisah:

| Kelas | Lebar | Arah rancangan |
|---|---|---|
| Mobile (sempit) | di bawah 640px | Satu kolom, ritme vertikal, teks dan target sentuh besar (minimal 44px), navigasi ramah jempol (menu layar penuh atau bilah bawah), tombol utama selalu terjangkau (menempel di bawah atau terlihat di layar pertama). |
| Tablet | 640px sampai 1023px | Komposisi sendiri, biasanya dua kolom atau susunan campuran. Bukan mobile yang dibesarkan dan bukan desktop yang dikecilkan. |
| Desktop | 1024px sampai 1439px | Multi kolom, split, sticky, bento atau susunan berlapis; navigasi terbuka di atas atau samping; interaksi hover dan kursor. |
| Layar sangat lebar | 1440px ke atas | Isi dibatasi wadah (`max-width`) dan tetap seimbang di 1920px dan 2560px; hero dan latar memanfaatkan lebar dengan sengaja, bukan melebar kosong atau terpusat di tengah tanpa komposisi. |

Wajib berbeda antara mobile dan desktop, minimal pada:
- **Hero:** tata letak dan urutan elemen berbeda (mis. mobile: gambar di atas lalu teks; desktop: split atau teks raksasa menimpa gambar).
- **Navigasi:** pola berbeda (mis. mobile: menu layar penuh atau bilah bawah; desktop: bar atas atau sisi).
- **Minimal 2 seksi** disusun ulang dengan pola berbeda, bukan hanya kolomnya ditumpuk (mis. mobile: deretan kartu yang digeser dengan scroll snap; desktop: grid bento atau panel sticky; garis waktu vertikal di mobile, horizontal di desktop).
- **Tipografi dan spasi:** ukuran dan ritme berbeda, memakai `clamp()` agar mengalir di antara titik patah, bukan melompat kasar.
- **Interaksi:** mobile memakai gestur dan sentuhan (geser, snap, tap); gerak yang bergantung pada kursor (magnetik, tilt, kursor khusus, hover reveal) hanya aktif di desktop lewat `@media (hover: hover) and (pointer: fine)`. Fungsi penting tidak boleh hanya bisa lewat hover.

Aturan teknis:
- Mobile first: gaya dasar untuk layar sempit, lalu `@media (min-width: 640px)`, `1024px`, `1440px`. Container query boleh untuk komponen.
- `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">`. Beri ruang untuk `env(safe-area-inset-*)` pada elemen yang menempel di tepi layar. Pakai `dvh` (bukan `vh`) untuk tinggi layar penuh.
- Konten penting tidak boleh dibuang di salah satu ukuran. Boleh disusun ulang atau diringkas tampilannya, tetapi bukan disembunyikan dengan `display: none`. Utamakan SATU markup yang diatur lewat CSS; markup ganda hanya bila benar benar perlu, dan versi yang tersembunyi harus ikut tersembunyi dari pembaca layar.
- Slot gambar: file tetap satu, tetapi `aspect-ratio`, `object-position`, dan ukuran slot boleh berbeda per titik patah lewat variabel CSS (`--rasio`, `--fokus`).
- Ponsel landscape (tinggi di bawah 500px): hero tidak boleh terpotong; pakai `min-height`, bukan tinggi tetap.
- Tidak ada overflow horizontal dan tidak ada teks terpotong pada zoom 200 persen atau ukuran teks sistem besar.
- Gerak di mobile lebih ringan (kurangi parallax berat dan efek yang membebani) tetapi tetap memenuhi minimal 3 jenis gerak pada bagian 7.1.

Cara memeriksa: buka pada lebar 360, 390, 768, 1024, 1280, 1440, dan 1920px, plus ponsel landscape. Setiap kelas harus terlihat dirancang, bukan sekadar muat.

### 7.6 Kualitas umum
- HTML semantik, fokus keyboard terlihat, kontras teks memadai, `prefers-reduced-motion` dihormati.
- Setiap elemen interaktif punya status hover, active, dan focus. Tidak ada tautan mati. Form punya validasi dengan pesan kesalahan inline (bukan `alert`).
- Responsif mengikuti bagian 7.5. Pada 390px: tanpa overflow horizontal dan tombol utama terlihat di layar pertama.
- Teks contoh terasa nyata (bukan "Lorem ipsum"). Untuk klien sungguhan jangan mengarang harga, angka, atau ulasan; pakai penanda seperti `{{harga}}`.
- Tanpa framework atau build. Pustaka boleh dimuat dari CDN (cdnjs, jsDelivr) dengan versi dikunci.
- Contoh independen: tanpa tautan ke galeri atau contoh lain.

### 7.7 Daftar periksa sebelum mengirim zip
- [ ] Karakter berbeda dari contoh lain (palet, font, hero, gerak) dan ritme seksi bervariasi
- [ ] Minimal 3 jenis gerak dan 1 elemen interaktif bermakna; reduced motion ditangani
- [ ] Tidak ada emoji (termasuk favicon)
- [ ] Setiap slot gambar: `data-gambar`, placeholder bergaya, `alt`, `width` dan `height`, snippet slot gambar ada di `script.js`
- [ ] `PROMPT_GAMBAR.md` ada, daftar slotnya sama persis dengan HTML
- [ ] `gambar/.gitkeep` ada di zip
- [ ] Tampilan berbeda per layar (bagian 7.5): hero, navigasi, minimal 2 seksi, tipografi, dan interaksi berbeda antara mobile dan desktop; layar sangat lebar (1440px ke atas) tetap seimbang
- [ ] Diperiksa di 360, 390, 768, 1024, 1280, 1440, 1920px dan ponsel landscape: tanpa overflow horizontal, tombol utama terlihat di layar pertama mobile, tidak ada tautan mati
- [ ] Gerak berbasis hover hanya aktif di desktop; fungsi penting tidak bergantung pada hover
- [ ] `assets/contoh.js` dan `PETA.md` diperbarui

## 8. Format jawaban AI

- Singkat: sebutkan apa yang diubah, file apa saja di zip, dan lokasi `PROMPT_GAMBAR.md` bila contoh baru dibuat.
- Langkah pemasangan hanya kode terminal satu baris (bagian 3).
- Bahasa Indonesia. Jika permintaan ambigu, buat asumsi, sebutkan dalam satu kalimat, lalu kerjakan.
