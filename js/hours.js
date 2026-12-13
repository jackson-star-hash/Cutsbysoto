/* Opening hours from the booking page (America/Chicago). Sunday is not listed there, so it shows as closed. */
window.SOTO = {
  tz: 'America/Chicago',
  // 0 = Sunday ... 6 = Saturday; [open, close] in hours
  hours: { 0: null, 1: [10, 20], 2: [10, 20], 3: [10, 20], 4: [10, 20], 5: [9, 20], 6: [9, 18] },
  services: [
    { id: 'cut', en: 'Haircut', es: 'Corte', min: 45, price: 35, color: '#e0352b' },
    { id: 'kids', en: 'Kids cut', es: 'Niños', min: 45, price: 30, color: '#f2b33d' },
    { id: 'beard', en: 'Beard line up', es: 'Barba', min: 35, price: 20, color: '#3d6bff' }
  ],
  booking: 'https://cutsbysoto.as.me/',
  // the time in Plano right now, as {day, minutes, date}
  now: function () {
    var p = new Intl.DateTimeFormat('en-US', { timeZone: this.tz, weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(new Date());
    var o = {}; p.forEach(function (x) { o[x.type] = x.value; });
    var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return { day: days[o.weekday], minutes: (+o.hour) * 60 + (+o.minute), key: o.year + '-' + o.month + '-' + o.day };
  },
  fmt: function (mins, lang) {
    var h = Math.floor(mins / 60), m = mins % 60;
    if (lang === 'es') return h + ':' + (m < 10 ? '0' : '') + m;
    var ap = h >= 12 ? 'pm' : 'am', hh = h % 12 || 12;
    return hh + (m ? ':' + (m < 10 ? '0' : '') + m : '') + ap;
  }
};
