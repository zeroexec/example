// SEKSI: konfigurasi
var WA_NUMBER = '6281234567890';
var WA_AWAL = 'Halo Denyut Fitness, ';
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
var hoverOK = matchMedia('(hover: hover) and (pointer: fine)').matches;
var html = document.documentElement;
function $(s, r) { return (r || document).querySelector(s); }
function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
function wa(t) { return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(WA_AWAL + t); }
function rp(n) { return 'Rp ' + Math.round(n).toLocaleString('id-ID'); }
function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }

// SEKSI: whatsapp
function pasangWA() {
  $$('[data-wa]').forEach(function (a) { a.href = wa(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });
}
pasangWA();

// SEKSI: menu bawah
var bm = $('#bukaMenu');
function menu(b) {
  html.classList.toggle('buka', b);
  bm.setAttribute('aria-expanded', b);
  if (b) $('#menu a').focus();
}
bm.addEventListener('click', function () { menu(!html.classList.contains('buka')); });
$$('[data-tutup]').forEach(function (e) { e.addEventListener('click', function () { menu(false); }); });
$$('#menu a').forEach(function (a) { a.addEventListener('click', function () { menu(false); }); });
addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && html.classList.contains('buka')) { menu(false); bm.focus(); }
});
matchMedia('(min-width: 640px)').addEventListener('change', function (e) { if (e.matches) menu(false); });

// SEKSI: kata terpecah
$$('[data-pecah]').forEach(function (h) {
  var kata = h.textContent.trim().split(/\s+/);
  h.textContent = '';
  kata.forEach(function (k, i) {
    var w = el('span', 'w'), s = el('span', '', k);
    s.style.setProperty('--i', i);
    w.appendChild(s); h.appendChild(w);
    if (i < kata.length - 1) h.appendChild(document.createTextNode(' '));
  });
});

// SEKSI: reveal dan penghitung
function hitung(d) {
  var to = +d.dataset.hitung, fmt = function (n) { return Math.round(n).toLocaleString('id-ID'); };
  if (reduce) { d.textContent = fmt(to); return; }
  var t0 = performance.now();
  (function f(t) {
    var p = Math.min((t - t0) / 1500, 1);
    d.textContent = fmt(to * (1 - Math.pow(1 - p, 4)));
    if (p < 1) requestAnimationFrame(f);
  })(t0);
}
$$('[data-hitung]').forEach(function (d) { d.textContent = '0'; });
var io = new IntersectionObserver(function (es) {
  es.forEach(function (e) {
    if (!e.isIntersecting) return;
    e.target.classList.add('tampil');
    if (e.target.dataset.hitung) hitung(e.target);
    io.unobserve(e.target);
  });
}, { threshold: 0.15, rootMargin: '0px 0px -5% 0px' });
$$('.rv,[data-pecah],[data-hitung]').forEach(function (e) { io.observe(e); });

// SEKSI: pita
var pi = $('.pita-isi');
pi.innerHTML += pi.innerHTML;

// SEKSI: progres dan garis proses
var prog = $('.prog'), tl = $('#tl'), tli = $$('#tl li'), tik = false;
function skr() {
  tik = false;
  var h = html.scrollHeight - innerHeight;
  prog.style.setProperty('--s', h > 0 ? Math.min(scrollY / h, 1) : 0);
  var r = tl.getBoundingClientRect();
  var p = Math.max(0, Math.min((innerHeight * 0.8 - r.top) / (r.height + innerHeight * 0.3), 1));
  tl.style.setProperty('--p', p);
  tli.forEach(function (li, i) { li.classList.toggle('on', p > (i / tli.length) * 0.9 + 0.03); });
}
addEventListener('scroll', function () { if (!tik) { tik = true; requestAnimationFrame(skr); } }, { passive: true });
addEventListener('resize', skr);
skr();
var nav = new IntersectionObserver(function (es) {
  es.forEach(function (e) {
    if (!e.isIntersecting) return;
    $$('#menu a').forEach(function (a) {
      if (a.getAttribute('href') === '#' + e.target.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  });
}, { rootMargin: '-45% 0px -50% 0px' });
$$('main section[id]').forEach(function (s) { nav.observe(s); });

// SEKSI: tilt dan magnetik (desktop)
if (hoverOK && !reduce) {
  $$('.pk').forEach(function (c) {
    var f = $('.slot', c);
    c.addEventListener('pointermove', function (e) {
      var r = c.getBoundingClientRect();
      f.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 12 + 'deg');
      f.style.setProperty('--rx', -((e.clientY - r.top) / r.height - 0.5) * 12 + 'deg');
    });
    c.addEventListener('pointerleave', function () { f.style.setProperty('--rx', '0deg'); f.style.setProperty('--ry', '0deg'); });
  });
  $$('.mag').forEach(function (b) {
    b.addEventListener('pointermove', function (e) {
      var r = b.getBoundingClientRect();
      b.style.setProperty('--mx', (e.clientX - r.left - r.width / 2) * 0.22 + 'px');
      b.style.setProperty('--my', (e.clientY - r.top - r.height / 2) * 0.3 + 'px');
    });
    b.addEventListener('pointerleave', function () { b.style.setProperty('--mx', '0px'); b.style.setProperty('--my', '0px'); });
  });
}

// SEKSI: pencocok paket
var TIER = { lepas: { n: 'Lepas', h: 189000 }, denyut: { n: 'Denyut', h: 349000 }, penuh: { n: 'Penuh', h: 549000 } };
var DISKON = { 1: 0, 3: 0.1, 12: 0.25 };
var TUJUAN = { lemak: 'turun lemak', otot: 'bentuk otot', stamina: 'tambah stamina', santai: 'hidup sehat dan santai' };
function rekomendasi(tj, f) {
  if (f <= 2 || (tj === 'santai' && f <= 3)) return 'lepas';
  if (f >= 5 && (tj === 'otot' || tj === 'lemak')) return 'penuh';
  return 'denyut';
}
function penc() {
  var f = +$('#frek').value, tj = $('input[name=tujuan]:checked').value, du = +$('input[name=durasi]:checked').value;
  var id = rekomendasi(tj, f), t = TIER[id], bln = t.h * (1 - DISKON[du]), total = bln * du;
  $('#frek-o').textContent = f + 'x';
  $('#h-nama').textContent = t.n;
  $('#h-bln').textContent = rp(bln);
  $('#h-cat').textContent = 'Untuk ' + TUJUAN[tj] + ' dengan ' + f + 'x latihan per pekan, biayamu sekitar ' + rp(bln / (f * 4.3)) + ' per latihan.' +
    (du > 1 ? ' Total ' + rp(total) + ', hemat ' + rp(t.h * du - total) + '.' : '') + (id === 'lepas' ? ' Kelas bisa ditambah Rp 55.000 per sesi.' : '');
  var a = $('#h-wa');
  a.href = wa('saya tertarik paket ' + t.n + ' untuk ' + du + ' bulan (' + rp(total) + ').');
  $$('.tier').forEach(function (e) {
    var k = e.dataset.tier;
    e.classList.toggle('pilih', k === id);
    $('.tp', e).textContent = rp(TIER[k].h * (1 - DISKON[du]));
  });
  var h = $('#hasil'); h.classList.remove('ganti'); void h.offsetWidth; h.classList.add('ganti');
}
$('#penc').addEventListener('input', penc);
penc();

// SEKSI: jadwal kelas
var SING = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
var TIPE = { semua: 'Semua', kekuatan: 'Kekuatan', kardio: 'Kardio', tubuh: 'Tubuh dan pikiran' };
// [hari 0=Senin, jam, nama, tipe, pelatih, kuota, terisi, menit]
var KELAS = [
  [0, '06:00', 'Yoga Alir', 'tubuh', 'Santi', 16, 11, 60], [0, '12:15', 'Kekuatan 45', 'kekuatan', 'Raka', 14, 9, 45], [0, '17:30', 'Spin Ritme', 'kardio', 'Dimas', 20, 19, 45], [0, '19:00', 'Boxing Dasar', 'kardio', 'Dimas', 16, 8, 60],
  [1, '06:00', 'Pilates Mat', 'tubuh', 'Santi', 14, 6, 55], [1, '12:15', 'Kardio Sirkuit', 'kardio', 'Raka', 18, 10, 40], [1, '18:00', 'Kekuatan Atas', 'kekuatan', 'Raka', 14, 14, 60], [1, '19:30', 'Mobilitas', 'tubuh', 'Santi', 16, 5, 45],
  [2, '06:00', 'Spin Ritme', 'kardio', 'Dimas', 20, 12, 45], [2, '12:15', 'Yoga Siang', 'tubuh', 'Santi', 16, 7, 45], [2, '17:30', 'Kekuatan Bawah', 'kekuatan', 'Raka', 14, 11, 60], [2, '19:00', 'Boxing Dasar', 'kardio', 'Dimas', 16, 15, 60],
  [3, '06:00', 'Kekuatan 45', 'kekuatan', 'Raka', 14, 4, 45], [3, '12:15', 'Pilates Mat', 'tubuh', 'Santi', 14, 8, 55], [3, '18:00', 'Kardio Sirkuit', 'kardio', 'Dimas', 18, 17, 40], [3, '19:30', 'Yoga Alir', 'tubuh', 'Santi', 16, 10, 60],
  [4, '06:00', 'Boxing Dasar', 'kardio', 'Dimas', 16, 9, 60], [4, '12:15', 'Kekuatan Atas', 'kekuatan', 'Raka', 14, 6, 60], [4, '17:30', 'Spin Ritme', 'kardio', 'Dimas', 20, 20, 45], [4, '19:00', 'Mobilitas', 'tubuh', 'Santi', 16, 9, 45],
  [5, '08:00', 'Kekuatan Penuh', 'kekuatan', 'Raka', 16, 13, 75], [5, '09:30', 'Yoga Alir', 'tubuh', 'Santi', 18, 12, 60], [5, '11:00', 'Kardio Sirkuit', 'kardio', 'Dimas', 18, 8, 40],
  [6, '08:00', 'Spin Ritme', 'kardio', 'Dimas', 20, 10, 45], [6, '09:30', 'Pilates Mat', 'tubuh', 'Santi', 14, 5, 55], [6, '16:00', 'Mobilitas', 'tubuh', 'Santi', 16, 4, 45]
];
var hr = (new Date().getDay() + 6) % 7, ft = 'semua', hariTab = $('#hari'), lis = $('#listKelas');
var hariIni = hr;
function saring(h) { return KELAS.filter(function (k) { return k[0] === h && (ft === 'semua' || k[3] === ft); }); }
function tabHari() {
  hariTab.textContent = '';
  SING.forEach(function (s, i) {
    var b = el('button', i === hariIni ? 'ini' : ''), n = saring(i).length;
    b.type = 'button'; b.setAttribute('role', 'tab'); b.id = 'tab' + i;
    b.setAttribute('aria-selected', i === hr); b.setAttribute('aria-controls', 'panel'); b.tabIndex = i === hr ? 0 : -1;
    b.appendChild(el('b', '', s)); b.appendChild(el('small', '', n + ' kelas'));
    b.addEventListener('click', function () { hr = i; render(); });
    b.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return; e.preventDefault(); hr = (hr + d + 7) % 7; render(); $('#tab' + hr).focus();
    });
    hariTab.appendChild(b);
  });
  $('#panel').setAttribute('aria-labelledby', 'tab' + hr);
}
function render() {
  tabHari();
  lis.textContent = '';
  var data = saring(hr);
  if (!data.length) lis.appendChild(el('li', 'info-kosong', 'Tidak ada kelas ' + TIPE[ft].toLowerCase() + ' di hari ini. Coba hari lain.'));
  data.forEach(function (k, i) {
    var sisa = k[5] - k[6], li = el('li', 'k' + (sisa <= 3 ? ' sedikit' : '')), isi = el('div', 'k-i');
    li.style.setProperty('--i', i);
    li.appendChild(el('time', '', k[1]));
    isi.appendChild(el('h3', '', k[2]));
    isi.appendChild(el('p', '', k[4] + ', ' + k[7] + ' menit, ' + TIPE[k[3]]));
    var kuota = el('div', 'kuota'), bar = el('i'); bar.style.setProperty('--isi', k[6] / k[5]); kuota.appendChild(bar); isi.appendChild(kuota);
    isi.appendChild(el('p', 'sisa', sisa === 0 ? 'Penuh' : 'Sisa ' + sisa + ' dari ' + k[5] + ' tempat'));
    li.appendChild(isi);
    var a = el('a', 'btn kecil ' + (sisa === 0 ? 'btn-g' : 'btn-l'), sisa === 0 ? 'Daftar tunggu' : 'Ikut');
    a.dataset.wa = (sisa === 0 ? 'saya mau masuk daftar tunggu ' : 'saya mau ikut kelas ') + k[2] + ' hari ' + ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'][k[0]] + ' jam ' + k[1] + '.';
    li.appendChild(a); lis.appendChild(li);
  });
  pasangWA();
}
var fl = $('#filter');
Object.keys(TIPE).forEach(function (k) {
  var l = el('label'), i = el('input'); i.type = 'radio'; i.name = 'tipe'; i.value = k; i.checked = k === 'semua';
  l.appendChild(i); l.appendChild(el('span', '', TIPE[k])); fl.appendChild(l);
  i.addEventListener('change', function () { ft = k; render(); });
});
render();

// SEKSI: form daftar
var fm = $('#form');
function cek(id, salah) {
  var e = $('#' + id), pesan = salah(e.value.trim());
  e.setAttribute('aria-invalid', !!pesan); $('#g-' + id).textContent = pesan || '';
  return !pesan;
}
fm.addEventListener('input', function (e) { if (e.target.id && $('#g-' + e.target.id)) { e.target.setAttribute('aria-invalid', 'false'); $('#g-' + e.target.id).textContent = ''; } });
fm.addEventListener('submit', function (e) {
  e.preventDefault();
  var h = [
    cek('nama', function (v) { return v.length < 2 ? 'Tulis namamu, minimal 2 huruf.' : ''; }),
    cek('wa', function (v) { return /^(\+62|62|0)8\d{8,11}$/.test(v.replace(/[\s-]/g, '')) ? '' : 'Nomor WhatsApp belum benar. Contoh: 0812 3456 7890.'; }),
    cek('tujuan', function (v) { return v ? '' : 'Pilih tujuan latihanmu.'; })
  ];
  var salah = ['nama', 'wa', 'tujuan'].filter(function (id, i) { return !h[i]; });
  if (salah.length) { $('#' + salah[0]).focus(); return; }
  var pesan = 'saya ' + $('#nama').value.trim() + ' (WA ' + $('#wa').value.trim() + ') mau coba gratis 1 hari. Tujuan: ' + $('#tujuan').value.toLowerCase() + '. Waktu favorit: ' + $('#waktu').value.toLowerCase() + '.';
  $('#sukses').hidden = false;
  window.open(wa(pesan), '_blank', 'noopener');
});

// SEKSI: detail footer
function bukaHash() {
  try { var t = location.hash && $(location.hash); if (t && t.tagName === 'DETAILS') t.open = true; } catch (x) {}
}
addEventListener('hashchange', bukaHash); bukaHash();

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
