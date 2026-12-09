(function () {
  // SEKSI: konfigurasi (GANTI nomor WhatsApp klien: format 62, tanpa + dan tanpa 0 di depan)
  var WA_NUMBER = '6281234567890';
  var WA_TEXT = 'Halo Teras Kopi, saya ingin memesan.';
  var ONGKIR = 5000, GRATIS_DI_ATAS = 150000;

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var desk = matchMedia('(min-width:1024px) and (hover:hover) and (pointer:fine)').matches;
  var rp = function (n) { return 'Rp' + n.toLocaleString('id-ID'); };
  var wa = function (t) { return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(t); };

  // SEKSI: tautan whatsapp
  $$('[data-wa]').forEach(function (a) { a.href = wa(WA_TEXT); a.target = '_blank'; a.rel = 'noopener'; });

  // SEKSI: kata terpecah
  $$('[data-words]').forEach(function (el) {
    el.innerHTML = el.textContent.trim().split(/\s+/).map(function (w, i) { return '<span class="w" style="--i:' + i + '">' + w + '</span>'; }).join(' ');
  });

  // SEKSI: reveal dan penghitung angka
  function hitung(el) {
    if (reduce) return;
    var to = +el.dataset.ke, pre = el.dataset.pre || '', suf = el.dataset.suf || '', t0;
    (function f(t) {
      t0 = t0 || t;
      var p = Math.min((t - t0) / 1200, 1), e = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + Math.round(to * e).toLocaleString('id-ID') + suf;
      if (p < 1) requestAnimationFrame(f);
    })(performance.now());
  }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      if (e.target.dataset.ke) hitung(e.target);
      io.unobserve(e.target);
    });
  }, { threshold: .2 });
  $$('.rv,[data-words],[data-ke]').forEach(function (el) { io.observe(el); });

  // SEKSI: progres scroll dan parallax (hanya desktop)
  var prog = $('#prog'), vis = $('.visual .slot'), tick = false;
  function frame() {
    tick = false;
    var h = document.documentElement.scrollHeight - innerHeight;
    prog.style.transform = 'scaleX(' + (h > 0 ? scrollY / h : 0) + ')';
    if (desk && !reduce && vis && scrollY < innerHeight * 1.5) vis.style.setProperty('--py', (scrollY * -.06) + 'px');
  }
  addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(frame); } }, { passive: true });
  frame();

  // SEKSI: tombol magnetik (hanya desktop)
  if (desk && !reduce) $$('[data-mag]').forEach(function (b) {
    b.addEventListener('pointermove', function (e) {
      var r = b.getBoundingClientRect();
      b.style.translate = ((e.clientX - r.left - r.width / 2) * .25) + 'px ' + ((e.clientY - r.top - r.height / 2) * .35) + 'px';
    });
    b.addEventListener('pointerleave', function () { b.style.translate = ''; });
  });

  // SEKSI: pemilih menu dan nota
  var items = $$('.item'), qty = items.map(function () { return 0; }), sub = 0, ong = 0, lok = $('#lok'), err = $('#err');
  function render() {
    var li = '';
    sub = 0;
    items.forEach(function (it, i) {
      if (!qty[i]) return;
      var h = qty[i] * +it.dataset.harga;
      sub += h;
      li += '<li class="baris"><span>' + qty[i] + ' x ' + it.dataset.nama + '</span><span>' + rp(h) + '</span></li>';
    });
    ong = sub && sub <= GRATIS_DI_ATAS ? ONGKIR : 0;
    $('#ringkas').innerHTML = li || '<li class="muted">Belum ada pesanan. Pilih menu dulu.</li>';
    $('#ongkir').textContent = sub ? (ong ? rp(ong) : 'Gratis') : 'Rp0';
    $('#total').textContent = rp(sub + ong);
  }
  $$('.step button').forEach(function (b) {
    b.addEventListener('click', function () {
      var it = b.closest('.item'), i = items.indexOf(it);
      qty[i] = Math.max(0, Math.min(20, qty[i] + +b.dataset.d));
      $('output', it).textContent = qty[i];
      err.textContent = '';
      render();
    });
  });
  lok.addEventListener('input', function () { lok.removeAttribute('aria-invalid'); err.textContent = ''; });
  $('#kirim').addEventListener('click', function () {
    if (!sub) { err.textContent = 'Pilih minimal satu menu dulu.'; return; }
    if (lok.value.trim().length < 3) {
      err.textContent = 'Isi lokasi pengantaran, misalnya lantai dan nama gedung.';
      lok.setAttribute('aria-invalid', 'true'); lok.focus(); return;
    }
    var baris = items.map(function (it, i) { return qty[i] ? '- ' + qty[i] + ' x ' + it.dataset.nama : ''; }).filter(Boolean);
    var teks = 'Halo Teras Kopi, saya ingin memesan:\n' + baris.join('\n') + '\nTotal: ' + rp(sub + ong) + (ong ? ' (termasuk ongkir)' : ' (gratis ongkir)') + '\nLokasi: ' + lok.value.trim();
    window.open(wa(teks), '_blank', 'noopener');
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
