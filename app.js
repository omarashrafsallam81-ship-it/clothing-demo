/* كِسوة — page behaviour
   1. builds the WhatsApp links (general + per item)
   2. filters the product grid from the search panel (text + section + price)
   3. shows whether the shop is open right now, in Cairo time
   4. heart button on a card toggles a saved mark
   Nothing else runs: no scroll effects, no animation. */

(function () {
  'use strict';

  var SHOP = 'كِسوة';
  var WA = '201000000000';           // placeholder number, replaced per client
  var TZ = 'Africa/Cairo';

  function wa(text) {
    return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(text);
  }

  function openWa(a, text) {
    a.href = wa(text);
    a.target = '_blank';
    a.rel = 'noopener';
  }

  /* ---------- WhatsApp links ---------- */

  document.querySelectorAll('[data-item]').forEach(function (a) {
    var name = a.getAttribute('data-item');
    var price = a.getAttribute('data-price');
    var text = 'السلام عليكم، عايز أسأل عن ' + name + (price ? ' (' + price + ' ج.م)' : '') + ' — من صفحة ' + SHOP;
    openWa(a, text);
  });

  document.querySelectorAll('[data-wa="general"]').forEach(function (a) {
    openWa(a, 'السلام عليكم، كنت بشوف صفحة ' + SHOP + ' وعايز أستفسر');
  });

  /* ---------- search + filter ---------- */

  var form = document.getElementById('searchForm');
  var q = document.getElementById('q');
  var cat = document.getElementById('cat');
  var price = document.getElementById('price');
  var cards = Array.prototype.slice.call(document.querySelectorAll('#grid .card'));
  var count = document.getElementById('count');
  var countPill = document.getElementById('countPill');

  function inPrice(range, value) {
    if (range === 'all') return true;
    if (range === 'u400') return value < 400;
    if (range === '400-600') return value >= 400 && value <= 600;
    if (range === 'o600') return value > 600;
    return true;
  }

  function apply() {
    var term = (q && q.value ? q.value : '').trim().toLowerCase();
    var section = cat ? cat.value : 'all';
    var range = price ? price.value : 'all';
    var shown = 0;

    cards.forEach(function (card) {
      var name = (card.getAttribute('data-name') || '').toLowerCase();
      var okTerm = !term || name.indexOf(term) > -1;
      var okCat = section === 'all' || card.getAttribute('data-cat') === section;
      var okPrice = inPrice(range, parseInt(card.getAttribute('data-price'), 10));
      var match = okTerm && okCat && okPrice;
      card.hidden = !match;
      if (match) shown++;
    });

    if (count) count.textContent = shown ? shown + ' قطعة معروضة' : 'مفيش قطعة بالمواصفات دي — جرّب قسم تاني';
    if (countPill) countPill.textContent = shown + ' قطعة';
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      apply();
      var target = document.getElementById('products');
      if (target) target.scrollIntoView({ block: 'start' });
    });
  }
  [q, cat, price].forEach(function (el) {
    if (!el) return;
    el.addEventListener('change', apply);
    if (el === q) el.addEventListener('input', apply);
  });

  /* ---------- saved mark ---------- */

  document.querySelectorAll('.save').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var on = btn.classList.toggle('is-saved');
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  });

  /* ---------- open now, Cairo time ---------- */

  // 0 = Sunday … 6 = Saturday
  var HOURS = {
    0: [11, 22], 1: [11, 22], 2: [11, 22], 3: [11, 22],
    4: [11, 22], 5: [14, 22], 6: [11, 22]
  };
  var DAY_NAMES = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  var DAY_KEYS = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

  function cairoNow() {
    var parts = new Intl.DateTimeFormat('en-US', {
      timeZone: TZ, weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false
    }).formatToParts(new Date());
    var get = function (type) {
      for (var i = 0; i < parts.length; i++) if (parts[i].type === type) return parts[i].value;
      return '';
    };
    var hour = parseInt(get('hour'), 10) % 24;
    return { day: DAY_KEYS[get('weekday')], minutes: hour * 60 + parseInt(get('minute'), 10) };
  }

  function clock(h) {
    var suffix = h < 12 ? 'ص' : 'م';
    var h12 = h % 12 === 0 ? 12 : h % 12;
    return h12 + ' ' + suffix;
  }

  function renderOpenState() {
    var state = document.getElementById('openState');
    var label = document.getElementById('openText');
    if (!state || !label) return;

    var now = cairoNow();
    var today = HOURS[now.day];
    var open = now.minutes >= today[0] * 60 && now.minutes < today[1] * 60;
    var text;

    if (open) {
      text = 'مفتوح دلوقتي — يقفل ' + clock(today[1]);
      state.className = 'openstate is-open';
    } else if (now.minutes < today[0] * 60) {
      text = 'مقفول دلوقتي — يفتح ' + clock(today[0]);
      state.className = 'openstate is-closed';
    } else {
      var next = HOURS[(now.day + 1) % 7];
      text = 'مقفول دلوقتي — يفتح ' + DAY_NAMES[(now.day + 1) % 7] + ' ' + clock(next[0]);
      state.className = 'openstate is-closed';
    }

    label.textContent = text;

    document.querySelectorAll('.hours__row').forEach(function (row) {
      row.classList.toggle('is-today', parseInt(row.getAttribute('data-day'), 10) === now.day);
    });
  }

  renderOpenState();
  setInterval(renderOpenState, 60000);
})();
