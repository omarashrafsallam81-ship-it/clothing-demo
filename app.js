/* كِسوة — page behaviour
   1. builds the WhatsApp links (general + per piece)
   2. filters the grid from the search field and the section tabs
   3. counts the pieces marked with the heart
   4. live open-now line in Cairo time
   Nothing else runs. */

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

  document.querySelectorAll('[data-item]').forEach(function (a) {
    var name = a.getAttribute('data-item');
    var price = a.getAttribute('data-price');
    openWa(a, 'السلام عليكم، أريد طلب ' + name + (price ? ' (' + price + ' ج.م)' : '') + ' — من صفحة ' + SHOP);
  });

  document.querySelectorAll('[data-wa="general"]').forEach(function (a) {
    openWa(a, 'السلام عليكم، كنت أطّلع على صفحة ' + SHOP + ' وأريد الاستفسار');
  });

  /* ---------- filter ---------- */

  var q = document.getElementById('q');
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('#grid .card'));
  var count = document.getElementById('count');
  var section = 'all';

  function apply() {
    var term = (q && q.value ? q.value : '').trim().toLowerCase();
    var shown = 0;

    cards.forEach(function (card) {
      var name = (card.getAttribute('data-name') || '').toLowerCase();
      var okTerm = !term || name.indexOf(term) > -1;
      var okCat = section === 'all' || card.getAttribute('data-cat') === section;
      var match = okTerm && okCat;
      card.hidden = !match;
      if (match) shown++;
    });

    if (count) count.textContent = shown ? shown + ' قطع' : 'لا شيء';
  }

  if (q) q.addEventListener('input', apply);

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (other) {
        var on = other === tab;
        other.classList.toggle('is-on', on);
        other.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      section = tab.getAttribute('data-filter');
      apply();
    });
  });

  /* ---------- heart counter ---------- */

  var saveCount = document.getElementById('saveCount');
  document.querySelectorAll('.save').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var on = btn.classList.toggle('is-saved');
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      if (saveCount) {
        saveCount.textContent = String(document.querySelectorAll('.save.is-saved').length);
      }
    });
  });

  /* ---------- open now, Cairo time ---------- */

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
      text = 'مفتوح الآن حتى ' + clock(today[1]);
      state.className = 'openstate is-open';
    } else if (now.minutes < today[0] * 60) {
      text = 'يفتح ' + clock(today[0]);
      state.className = 'openstate is-closed';
    } else {
      text = 'يفتح ' + DAY_NAMES[(now.day + 1) % 7] + ' ' + clock(HOURS[(now.day + 1) % 7][0]);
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
