(function () {
  'use strict';
  var oyunlar = window.OYUNLAR || [];
  var $ = function (id) { return document.getElementById(id); };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function yeniMi(o) {
    return o.tarih && (Date.now() - new Date(o.tarih + 'T00:00:00').getTime()) < 14 * 864e5;
  }

  /* Üstteki adalar: "populer" sırası en küçük olan 4 oyun (adası çizilmiş olanlar) */
  $('adalar').innerHTML = oyunlar.filter(function (o) { return o.ada; })
    .sort(function (a, b) { return (a.populer || 999) - (b.populer || 999); }).slice(0, 4)
    .map(function (o, i) {
      return '<a class="ada" href="/' + esc(o.yol) + '" style="--i:' + i + ';--renk:' + esc(o.renk) + '">' +
        '<img src="/' + esc(o.ada) + '" alt="" width="615" height="686"><span class="tabela">' + esc(o.ad) + '</span></a>';
    }).join('');

  /* Kartlar: en yeni oyun önde */
  var sirali = oyunlar.slice().sort(function (a, b) { return String(b.tarih).localeCompare(String(a.tarih)); });
  var secili = 'Hepsi';
  function ciz() {
    $('liste').innerHTML = sirali.filter(function (o) { return secili === 'Hepsi' || o.tur === secili; }).map(function (o) {
      return '<li><a class="card" href="/' + esc(o.yol) + '" style="--renk:' + esc(o.renk || '#ffcb3d') + '">' +
        '<div class="card-img"><img src="/' + esc(o.kapak) + '" alt="" loading="lazy" width="1340" height="753">' +
        (yeniMi(o) ? '<span class="badge">Yeni!</span>' : '') +
        '<svg viewBox="0 0 600 38" preserveAspectRatio="none" aria-hidden="true"><path d="M0 20c70-26 130-20 200 0s130 20 200-2 140-18 200 4v16H0z"/></svg></div>' +
        '<div class="card-body"><h3>' + esc(o.ad) + '</h3><p>' + esc(o.kisa) + '</p>' +
        '<span class="oyna" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 4.3v15.4a1.8 1.8 0 0 0 2.8 1.5l11.6-7.7a1.8 1.8 0 0 0 0-3L8.8 2.8A1.8 1.8 0 0 0 6 4.3z"/></svg></span></div></a></li>';
    }).join('');
  }
  var turler = ['Hepsi'];
  sirali.forEach(function (o) { if (o.tur && turler.indexOf(o.tur) < 0) turler.push(o.tur); });
  $('turler').innerHTML = turler.map(function (t) {
    return '<button type="button" aria-pressed="' + (t === secili) + '" data-t="' + esc(t) + '">' + esc(t) + '</button>';
  }).join('');
  $('turler').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    secili = b.getAttribute('data-t');
    Array.prototype.forEach.call(this.children, function (x) { x.setAttribute('aria-pressed', x === b); });
    ciz();
  });
  ciz();

  $('yil').textContent = new Date().getFullYear();
})();
