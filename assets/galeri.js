(function () {
  var data = (window.CONTOH || []).slice();
  var list = document.getElementById('list');
  var filters = document.getElementById('filters');
  var count = document.getElementById('count');
  var empty = document.getElementById('empty');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }
  function icon(cls) {
    var i = el('i', 'ph ' + cls);
    i.setAttribute('aria-hidden', 'true');
    return i;
  }

  // Yang sudah tersedia tampil lebih dulu
  data.sort(function (a, b) {
    return (a.status === 'tersedia' ? 0 : 1) - (b.status === 'tersedia' ? 0 : 1);
  });

  // SEKSI: kartu
  var cards = data.map(function (d) {
    var ready = d.status === 'tersedia' && !!d.path;
    var card = el('article', 'item reveal' + (ready ? '' : ' soon'));
    card.dataset.jenis = d.jenis;
    card.dataset.ready = ready ? '1' : '0';

    var thumb = el('div', 'thumb');
    if (ready) {
      var frame = document.createElement('iframe');
      frame.src = d.path;
      frame.title = 'Pratinjau ' + d.judul;
      frame.loading = 'lazy';
      frame.tabIndex = -1;
      frame.setAttribute('aria-hidden', 'true');
      frame.inert = true;
      thumb.appendChild(frame);
    } else {
      var tile = icon(d.ikon || 'ph-browser');
      tile.classList.add('tile-icon');
      thumb.appendChild(tile);
    }

    var body = el('div', 'item-body');
    body.appendChild(el('span', 'caption-3', d.jenis));
    var h = el('h2', 'title-2');
    if (ready) {
      var a = el('a', 'stretch', d.judul);
      a.href = d.path;
      h.appendChild(a);
    } else {
      h.textContent = d.judul;
    }
    body.appendChild(h);
    body.appendChild(el('p', 'body-6 muted', d.deskripsi));

    var st = el('span', 'status button-sm ' + (ready ? 'open' : 'wait'));
    if (ready) {
      st.append('Buka contoh ', icon('ph-arrow-right'));
    } else {
      st.append(icon('ph-clock'), 'Segera hadir');
    }
    body.appendChild(st);

    card.append(thumb, body);
    list.appendChild(card);
    return card;
  });

  // SEKSI: skala thumbnail
  function fit(thumb) {
    var f = thumb.querySelector('iframe');
    if (f) f.style.transform = 'scale(' + (thumb.clientWidth / 1280) + ')';
  }
  var thumbs = Array.prototype.slice.call(document.querySelectorAll('.thumb')).filter(function (t) {
    return t.querySelector('iframe');
  });
  if ('ResizeObserver' in window) {
    var ro = new ResizeObserver(function (es) { es.forEach(function (e) { fit(e.target); }); });
    thumbs.forEach(function (t) { ro.observe(t); });
  } else {
    thumbs.forEach(fit);
  }

  // SEKSI: filter
  var pilihan = ['Semua', 'Siap dilihat'];
  data.forEach(function (d) { if (pilihan.indexOf(d.jenis) < 0) pilihan.push(d.jenis); });

  function cocok(c, p) {
    if (p === 'Semua') return true;
    if (p === 'Siap dilihat') return c.dataset.ready === '1';
    return c.dataset.jenis === p;
  }

  function apply(p) {
    var n = 0;
    cards.forEach(function (c) {
      var show = cocok(c, p);
      c.hidden = !show;
      if (show) n++;
    });
    count.textContent = n + ' dari ' + cards.length + ' contoh';
    empty.hidden = n !== 0;
    filters.querySelectorAll('.chip').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.v === p));
    });
  }

  pilihan.forEach(function (p) {
    var b = el('button', 'chip button-sm', p);
    b.type = 'button';
    b.dataset.v = p;
    b.addEventListener('click', function () { apply(p); });
    filters.appendChild(b);
  });
  apply('Semua');

  // SEKSI: reveal
  if (reduce || !('IntersectionObserver' in window)) {
    cards.forEach(function (c) { c.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.1 });
    cards.forEach(function (c) { io.observe(c); });
  }
})();
