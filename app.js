/* كِسوة — page behaviour
   1. builds the WhatsApp links
   2. live open-now line in Cairo time
   Nothing else runs. */

(function () {
  'use strict';

  var SHOP = 'كِسوة';
  var WA = '201000000000';           // placeholder number, replaced per client
  var TZ = 'Africa/Cairo';

  function wa(text) {
    return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(text);
  }

  document.querySelectorAll('[data-wa="general"]').forEach(function (a) {
    a.href = wa('السلام عليكم، كنت أطّلع على صفحة ' + SHOP + ' وأريد الاستفسار');
    a.target = '_blank';
    a.rel = 'noopener';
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
