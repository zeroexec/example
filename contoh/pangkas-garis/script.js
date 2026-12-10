var WA_NUMBER = '6281234567890';
var WA_TEXT = 'Halo Pangkas Garis, saya mau booking.';

// SEKSI: kata terpecah
document.querySelectorAll('[data-pecah]').forEach(function (el) {
  el.innerHTML = el.textContent.split(' ').map(function (k, i) {
    return '<span class="kata" style="--i:' + i + '">' + k + '</span>';
  }).join(' ');
});

// SEKSI: booking
(function () {
  var f = document.getElementById('layanan'), $ = function (id) { return document.getElementById(id); };
  var d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  $('tgl').min = d.toISOString().slice(0, 10);
  function pilihan() { return Array.from(f.querySelectorAll('[name=s]:checked')); }
  function rp(n) { return 'Rp' + n.toLocaleString('id-ID'); }
  function jumlah(k) { return pilihan().reduce(function (a, x) { return a + Number(x.dataset[k]); }, 0); }
  function hitung() {
    $('total').textContent = pilihan().length ? rp(jumlah('h')) + ' / ' + jumlah('m') + ' menit' : 'Belum ada layanan';
  }
  f.addEventListener('change', function (e) { e.target.removeAttribute('aria-invalid'); $('galat').textContent = ''; hitung(); });
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var salah = null, pesan = '';
    if (!pilihan().length) { salah = f.querySelector('[name=s]'); pesan = 'Pilih minimal satu layanan di daftar harga.'; }
    else if (!$('nama').value.trim()) { salah = $('nama'); pesan = 'Isi nama kamu.'; }
    else if (!$('tgl').value || $('tgl').value < $('tgl').min) { salah = $('tgl'); pesan = 'Pilih tanggal hari ini atau sesudahnya.'; }
    $('galat').textContent = pesan;
    if (salah) { salah.setAttribute('aria-invalid', 'true'); salah.focus(); return; }
    var teks = [WA_TEXT, 'Nama: ' + $('nama').value.trim(), 'Layanan: ' + pilihan().map(function (x) { return x.value; }).join(', '),
      'Kapster: ' + $('kapster').value, 'Jadwal: ' + $('tgl').value + ' jam ' + $('jam').value, 'Perkiraan: ' + rp(jumlah('h'))].join('\n');
    window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(teks), '_blank', 'noopener');
  });
  hitung();
})();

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
