(function () {
  // SEKSI: konfigurasi (GANTI nomor WhatsApp klien: format 62, tanpa + dan tanpa 0 di depan)
  var WA_NUMBER = '6281234567890';
  var WA_TEXT = 'Halo Klinik Bening, saya ingin bertanya.';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var wa = function (t) { return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(t); };

  // SEKSI: tautan whatsapp
  $$('[data-wa]').forEach(function (a) { a.href = wa(a.dataset.wa || WA_TEXT); a.target = '_blank'; a.rel = 'noopener'; });

  // SEKSI: kata terpecah dan reveal
  $$('[data-words]').forEach(function (el) {
    el.innerHTML = el.textContent.trim().split(/\s+/).map(function (w, i) { return '<span class="w" style="--i:' + i + '">' + w + '</span>'; }).join(' ');
  });
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: .15 });
  $$('.rv,[data-words]').forEach(function (el) { io.observe(el); });

  // SEKSI: bilah janji melekat (mobile)
  var bar = $('#sticky'), heroLihat = true, janjiLihat = false;
  function bilah() { bar.classList.toggle('on', !heroLihat && !janjiLihat); }
  new IntersectionObserver(function (es) { heroLihat = es[0].isIntersecting; bilah(); }).observe($('.hero'));
  new IntersectionObserver(function (es) { janjiLihat = es[0].isIntersecting; bilah(); }, { threshold: .1 }).observe($('#janji'));

  // SEKSI: data jadwal (CONTOH, h = nomor hari: 0 Minggu sampai 6 Sabtu, j = jam mulai dan selesai)
  var POLI = {
    umum: { nama: 'Poli umum', dokter: [
      { n: 'dr. Anindya Prasetyo', s: 'Dokter umum', h: [1, 2, 3, 4, 5], j: ['07.30', '14.00'] },
      { n: 'dr. Rudi Hartono', s: 'Dokter umum', h: [1, 3, 5], j: ['15.00', '20.00'] }] },
    gigi: { nama: 'Poli gigi', dokter: [
      { n: 'drg. Maya Lestari', s: 'Dokter gigi', h: [1, 2, 3, 4, 5, 6], j: ['09.00', '17.00'] }] },
    anak: { nama: 'Poli anak', dokter: [
      { n: 'dr. Farah Nabila, Sp.A', s: 'Spesialis anak', h: [2, 4, 6], j: ['08.00', '13.00'] }] },
    kandungan: { nama: 'Poli kandungan', dokter: [
      { n: 'dr. Teguh Santoso, Sp.OG', s: 'Spesialis kandungan', h: [1, 3, 5], j: ['16.00', '20.00'] }] }
  };
  var fmt = new Intl.DateTimeFormat('id-ID', { weekday: 'short', day: 'numeric', month: 'short' });
  var st = { poli: null, dok: null, tgl: null, jam: null };

  // SEKSI: pemilih jadwal
  function el(tag, txt, cls) { var e = document.createElement(tag); if (txt) e.textContent = txt; if (cls) e.className = cls; return e; }
  function isi(box, kids, hint) { box.textContent = ''; if (!kids.length) box.appendChild(el('p', hint, 'hint')); kids.forEach(function (k) { box.appendChild(k); }); }
  function chip(txt, on, fn) { var b = el('button', txt); b.type = 'button'; b.setAttribute('aria-pressed', on); b.addEventListener('click', fn); return b; }
  function menit(s) { var a = s.split('.'); return +a[0] * 60 + +a[1]; }
  function sama(a, b) { return a.toDateString() === b.toDateString(); }
  function sekarang() { var n = new Date(); return n.getHours() * 60 + n.getMinutes(); }

  function ringkas() {
    var d = st.dok !== null ? POLI[st.poli].dokter[st.dok] : null, t = [];
    if (st.poli) t.push(POLI[st.poli].nama);
    if (d) t.push(d.n);
    if (st.tgl) t.push(fmt.format(st.tgl));
    if (st.jam) t.push('pukul ' + st.jam);
    $('#ringkas').textContent = t.length ? t.join(', ') : 'Belum ada jadwal dipilih.';
    $('#e-form').textContent = '';
  }
  function renderJam() {
    var d = POLI[st.poli].dokter[st.dok], now = sekarang(), isHariIni = sama(st.tgl, new Date()), s = [];
    for (var m = menit(d.j[0]); m < menit(d.j[1]); m += 30) {
      if (isHariIni && m < now + 30) continue;
      s.push(('0' + Math.floor(m / 60)).slice(-2) + '.' + ('0' + m % 60).slice(-2));
    }
    isi($('#jam'), s.map(function (j) { return chip(j, st.jam === j, function () { st.jam = j; renderJam(); ringkas(); }); }), 'Jam hari ini sudah lewat. Pilih hari lain.');
  }
  function renderHari() {
    var d = POLI[st.poli].dokter[st.dok], k = [], now = sekarang();
    for (var i = 0; i < 14 && k.length < 6; i++) {
      var t = new Date(); t.setDate(t.getDate() + i);
      if (d.h.indexOf(t.getDay()) < 0) continue;
      if (i === 0 && now >= menit(d.j[1]) - 30) continue;
      k.push(t);
    }
    isi($('#hari'), k.map(function (t) {
      return chip(fmt.format(t), st.tgl && sama(st.tgl, t), function () { st.tgl = t; st.jam = null; renderHari(); renderJam(); ringkas(); });
    }), 'Tidak ada jadwal terdekat.');
    if (!st.tgl) isi($('#jam'), [], 'Pilih hari dulu.');
  }
  function renderDokter() {
    isi($('#dokter'), POLI[st.poli].dokter.map(function (d, i) {
      var b = el('button'); b.type = 'button'; b.setAttribute('aria-pressed', st.dok === i);
      b.appendChild(el('b', d.n));
      b.appendChild(el('span', d.s + ', ' + d.h.map(function (h) { return ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'][h]; }).join(' ') + ', ' + d.j[0] + ' sampai ' + d.j[1]));
      b.addEventListener('click', function () { st.dok = i; st.tgl = st.jam = null; renderDokter(); renderHari(); ringkas(); });
      return b;
    }), 'Pilih poli dulu.');
  }
  $$('#poli button').forEach(function (b) {
    b.addEventListener('click', function () {
      st = { poli: b.dataset.p, dok: null, tgl: null, jam: null };
      $$('#poli button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      renderDokter();
      isi($('#hari'), [], 'Pilih dokter dulu.'); isi($('#jam'), [], 'Pilih hari dulu.');
      ringkas();
    });
  });

  // SEKSI: kirim janji
  var nama = $('#nama'), hp = $('#hp');
  [nama, hp].forEach(function (i) { i.addEventListener('input', function () { i.removeAttribute('aria-invalid'); $('#e-' + i.id).textContent = ''; }); });
  $('#kirim').addEventListener('click', function () {
    var ok = true, nomor = hp.value.replace(/[\s\-]/g, '');
    $('#e-form').textContent = '';
    if (st.jam === null) { $('#e-form').textContent = 'Lengkapi poli, dokter, hari, dan jam terlebih dulu.'; ok = false; }
    if (nama.value.trim().length < 2) { $('#e-nama').textContent = 'Isi nama pasien.'; nama.setAttribute('aria-invalid', 'true'); ok = false; }
    if (!/^(\+62|62|0)8\d{8,11}$/.test(nomor)) { $('#e-hp').textContent = 'Isi nomor WhatsApp yang benar, misalnya 0812 3456 7890.'; hp.setAttribute('aria-invalid', 'true'); ok = false; }
    if (!ok) return;
    var d = POLI[st.poli].dokter[st.dok];
    window.open(wa('Halo Klinik Bening, saya ingin membuat janji:\n- Pasien: ' + nama.value.trim() + '\n- Poli: ' + POLI[st.poli].nama + '\n- Dokter: ' + d.n + '\n- Hari: ' + fmt.format(st.tgl) + '\n- Jam: ' + st.jam + '\n- Nomor WhatsApp: ' + hp.value.trim()), '_blank', 'noopener');
  });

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
})();
