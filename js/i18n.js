/* English / Spanish switch shared by the site and the control room.
   Elements carry data-i18n="key" (text) or data-i18n-attr="attr:key;attr:key". The choice is kept per browser. */
(function () {
  var D = {
    en: {
      'nav.menu': 'Menu', 'nav.work': 'Work', 'nav.chair': 'The chair', 'nav.visit': 'Visit', 'nav.book': 'Book a cut',
      'nav.skip': 'Skip to content', 'lang.label': 'Language',
      'hero.kicker': 'Barber · Plano, Texas',
      'hero.lead': 'Low tapers, drop fades, burst fades and razor line-ups on K Avenue. Haircuts $35, booked online in under a minute.',
      'hero.cta': 'Book a cut', 'hero.cta2': 'See prices', 'hero.scroll': 'Scroll',
      'status.open': 'Open now', 'status.closed': 'Closed now', 'status.until': 'until', 'status.opens': 'opens',
      'badge': 'BOOK ONLINE • PLANO TX • CUTSBYSOTO • ',
      'menu.kicker': 'Prices', 'menu.title': 'The menu',
      'menu.note': 'Pick a service, pick a time. Add a hot towel or eyebrows to any cut when you book.',
      's1.name': 'Haircut', 's1.desc': 'Fade, taper or scissor cut, washed up and lined',
      's2.name': 'Kids cut', 's2.desc': 'Any style, same care, for the little ones',
      's3.name': 'Beard line up & shape up', 's3.desc': 'Razor edges, cheek line and trim',
      's4.name': 'Hot towel · Eyebrows', 's4.desc': 'Add to any cut', 's4.price': 'Add-on',
      'min': 'min', 'book.row': 'Book',
      'work.kicker': 'Recent work', 'work.title': 'Fresh out the chair', 'work.ig': 'More on Instagram',
      'w1': 'Low taper', 'w2': 'Drop fade crop', 'w3': 'Burst fade', 'w4': 'Beard shape up', 'w5': 'Kids cut', 'w6': 'Line up',
      'chair.kicker': 'How it goes', 'chair.title': 'Your 45 minutes',
      'c1.t': 'Book online', 'c1.d': 'Choose your service and a time on the booking app. New clients are always welcome.',
      'c2.t': 'Talk it through', 'c2.d': 'Show a photo or describe the cut. We settle the length, the fade height and the shape before the clippers come out.',
      'c3.t': 'The cut', 'c3.d': 'Clippers, scissors and a razor for the edges. Every cut gets the full 45 minutes.',
      'c4.t': 'The finish', 'c4.d': 'Add a hot towel, eyebrows or a beard shape up, check it in the mirror, and you are out the door.',
      'facts.1': 'haircut', 'facts.2': 'minutes, every cut', 'facts.3': 'days a week', 'facts.4': 'Cash · Zelle · Tap to pay',
      'visit.kicker': 'Visit', 'visit.city': 'Plano, Texas', 'visit.hours': 'Hours',
      'd.mon': 'Monday', 'd.tue': 'Tuesday', 'd.wed': 'Wednesday', 'd.thu': 'Thursday', 'd.fri': 'Friday', 'd.sat': 'Saturday', 'd.sun': 'Sunday',
      'closed': 'Closed', 'visit.dir': 'Get directions', 'visit.call': 'Call',
      'visit.policy': 'No-shows and last-minute cancels carry a fee.',
      'cta.title': 'Your chair is waiting', 'cta.sub': 'Haircuts $35 · Kids $30 · Beard $20', 'cta.btn': 'Book a cut',
      'foot.line': 'Bryan Soto, barber in Plano, Texas.', 'foot.staff': 'Control room', 'foot.photos': 'Photographs are AI-made stand-ins.',
      /* control room */
      'cr.title': 'Control room', 'cr.demo': 'Demo data. Bookings here are samples until the Acuity calendar is connected.',
      'cr.acuity': 'Open Acuity', 'cr.site': 'View site',
      'cr.status': 'Status', 'st.chair': 'In the chair', 'st.break': 'On break', 'st.closed': 'Closed', 'st.free': 'Free',
      'k.today': 'Bookings today', 'k.rev': 'Expected today', 'k.next': 'Next client', 'k.free': 'Open slots', 'k.breaks': 'Break time',
      'k.none': 'None left', 'k.in': 'in',
      'tl.title': 'Today', 'tl.now': 'Now',
      'up.title': 'Up next', 'up.empty': 'No more bookings today.',
      'a.checkin': 'Check in', 'a.done': 'Done', 'a.noshow': 'No-show', 'a.remove': 'Remove',
      'sx.booked': 'Booked', 'sx.here': 'Here', 'sx.done': 'Done', 'sx.noshow': 'No-show',
      'wk.title': 'This week', 'wk.bookings': 'bookings',
      'add.title': 'Add to the day', 'add.booking': 'Booking', 'add.break': 'Break',
      'f.name': 'Client name', 'f.service': 'Service', 'f.time': 'Start time', 'f.len': 'Length (min)', 'f.save': 'Add',
      'f.err.name': 'Write the client\'s name.', 'f.err.time': 'Pick a time inside opening hours.', 'f.err.clash': 'That time overlaps another booking or break.',
      'brk.title': 'Breaks today', 'brk.lunch': 'Lunch', 'brk.short': 'Short break', 'brk.none': 'No breaks planned. Add one so the app stops booking you solid.',
      'reset': 'Reset demo day', 'closed.today': 'Closed today', 'hrs': 'Open'
    },
    es: {
      'nav.menu': 'Precios', 'nav.work': 'Trabajos', 'nav.chair': 'La silla', 'nav.visit': 'Visítanos', 'nav.book': 'Reserva tu corte',
      'nav.skip': 'Ir al contenido', 'lang.label': 'Idioma',
      'hero.kicker': 'Barbero · Plano, Texas',
      'hero.lead': 'Low taper, drop fade, burst fade y line-ups con navaja en K Avenue. Cortes a $35, reserva en línea en menos de un minuto.',
      'hero.cta': 'Reserva tu corte', 'hero.cta2': 'Ver precios', 'hero.scroll': 'Desliza',
      'status.open': 'Abierto ahora', 'status.closed': 'Cerrado ahora', 'status.until': 'hasta las', 'status.opens': 'abre',
      'badge': 'RESERVA EN LÍNEA • PLANO TX • CUTSBYSOTO • ',
      'menu.kicker': 'Precios', 'menu.title': 'El menú',
      'menu.note': 'Elige el servicio y la hora. Agrega toalla caliente o cejas a cualquier corte al reservar.',
      's1.name': 'Corte de cabello', 's1.desc': 'Fade, taper o con tijera, lavado y delineado',
      's2.name': 'Corte para niños', 's2.desc': 'Cualquier estilo, el mismo cuidado, para los pequeños',
      's3.name': 'Barba: delineado y forma', 's3.desc': 'Bordes con navaja, línea de mejilla y recorte',
      's4.name': 'Toalla caliente · Cejas', 's4.desc': 'Agrégalo a cualquier corte', 's4.price': 'Extra',
      'min': 'min', 'book.row': 'Reservar',
      'work.kicker': 'Trabajos recientes', 'work.title': 'Recién salidos de la silla', 'work.ig': 'Más en Instagram',
      'w1': 'Low taper', 'w2': 'Drop fade con fleco', 'w3': 'Burst fade', 'w4': 'Forma de barba', 'w5': 'Corte para niños', 'w6': 'Line up',
      'chair.kicker': 'Cómo funciona', 'chair.title': 'Tus 45 minutos',
      'c1.t': 'Reserva en línea', 'c1.d': 'Elige tu servicio y una hora en la app de citas. Siempre aceptamos clientes nuevos.',
      'c2.t': 'Platícalo', 'c2.d': 'Enseña una foto o describe el corte. Definimos el largo, la altura del fade y la forma antes de empezar.',
      'c3.t': 'El corte', 'c3.d': 'Máquina, tijera y navaja para los bordes. Cada corte recibe sus 45 minutos completos.',
      'c4.t': 'El acabado', 'c4.d': 'Agrega toalla caliente, cejas o barba, revísalo en el espejo y listo.',
      'facts.1': 'el corte', 'facts.2': 'minutos por corte', 'facts.3': 'días a la semana', 'facts.4': 'Efectivo · Zelle · Pago sin contacto',
      'visit.kicker': 'Visítanos', 'visit.city': 'Plano, Texas', 'visit.hours': 'Horario',
      'd.mon': 'Lunes', 'd.tue': 'Martes', 'd.wed': 'Miércoles', 'd.thu': 'Jueves', 'd.fri': 'Viernes', 'd.sat': 'Sábado', 'd.sun': 'Domingo',
      'closed': 'Cerrado', 'visit.dir': 'Cómo llegar', 'visit.call': 'Llamar',
      'visit.policy': 'Las inasistencias y cancelaciones de último momento tienen cargo.',
      'cta.title': 'Tu silla te espera', 'cta.sub': 'Corte $35 · Niños $30 · Barba $20', 'cta.btn': 'Reserva tu corte',
      'foot.line': 'Bryan Soto, barbero en Plano, Texas.', 'foot.staff': 'Panel de control', 'foot.photos': 'Las fotos son de muestra, hechas con IA.',
      'cr.title': 'Panel de control', 'cr.demo': 'Datos de muestra. Las citas son ejemplos hasta conectar el calendario de Acuity.',
      'cr.acuity': 'Abrir Acuity', 'cr.site': 'Ver sitio',
      'cr.status': 'Estado', 'st.chair': 'Con cliente', 'st.break': 'En descanso', 'st.closed': 'Cerrado', 'st.free': 'Libre',
      'k.today': 'Citas hoy', 'k.rev': 'Ingreso esperado', 'k.next': 'Próximo cliente', 'k.free': 'Espacios libres', 'k.breaks': 'Descansos',
      'k.none': 'Ninguno', 'k.in': 'en',
      'tl.title': 'Hoy', 'tl.now': 'Ahora',
      'up.title': 'Siguientes', 'up.empty': 'No hay más citas hoy.',
      'a.checkin': 'Llegó', 'a.done': 'Listo', 'a.noshow': 'No vino', 'a.remove': 'Quitar',
      'sx.booked': 'Reservado', 'sx.here': 'Aquí', 'sx.done': 'Listo', 'sx.noshow': 'No vino',
      'wk.title': 'Esta semana', 'wk.bookings': 'citas',
      'add.title': 'Agregar al día', 'add.booking': 'Cita', 'add.break': 'Descanso',
      'f.name': 'Nombre del cliente', 'f.service': 'Servicio', 'f.time': 'Hora de inicio', 'f.len': 'Duración (min)', 'f.save': 'Agregar',
      'f.err.name': 'Escribe el nombre del cliente.', 'f.err.time': 'Elige una hora dentro del horario.', 'f.err.clash': 'Esa hora choca con otra cita o descanso.',
      'brk.title': 'Descansos de hoy', 'brk.lunch': 'Comida', 'brk.short': 'Descanso corto', 'brk.none': 'Sin descansos. Agrega uno para no quedar lleno todo el día.',
      'reset': 'Reiniciar día de muestra', 'closed.today': 'Cerrado hoy', 'hrs': 'Abierto'
    }
  };
  /* v3 additions */
  var X = {
    en: {
      'lock.title': 'Control room', 'lock.sub': 'Enter your 4-digit PIN', 'lock.demo': 'Demo PIN: 1234', 'lock.err': 'Wrong PIN. Try again.',
      'earn.title': 'Earnings', 'earn.day': 'Day', 'earn.week': 'Week', 'earn.month': 'Month', 'earn.svc': 'Services', 'earn.tips': 'Tips', 'earn.total': 'Total', 'earn.clients': 'Clients',
      'tip.q': 'Tip?', 'tip.none': 'No tip',
      'cl.title': 'Clients', 'cl.search': 'Search clients or notes', 'cl.visits': 'visits', 'cl.last': 'last', 'cl.next': 'next', 'cl.notes': 'Notes for', 'cl.ph': 'Add a note, like "#2 on the sides"',
      'al.title': 'Text alerts', 'al.me': 'Text me before each appointment', 'al.cl': 'Text clients a reminder', 'al.lead': 'How early', 'al.prev': 'Preview', 'al.off': 'Alerts are off.',
      'al.note': 'Texts start sending once a text service (such as Twilio) is connected at launch.',
      'off.title': 'Days off', 'off.add': 'Block day', 'off.date': 'Day to block', 'off.none': 'No days blocked. Add vacations and holidays here.', 'off.err': 'Pick today or a later date.', 'off.tag': 'Day off',
      'ch.home': 'Home', 'ch.work': 'Work', 'ch.about': 'About', 'ch.book': 'Book', 'ch.next': 'Next chapter', 's3b.name': 'Beard', 's4.add': '+ Hot towel or eyebrows on any cut',
      'nav.reviews': 'Reviews', 'nav.book2': 'Book', 'sound.on': 'Sound on', 'sound.off': 'Sound off',
      'hero.meet': 'Your barber', 'hero.next': 'Next opening', 'hero.text': 'Text me',
      's5.name': 'Cut + beard', 's5.desc': 'The full haircut and a razor beard shape up in one visit',
      'w7': 'Curly taper', 'w8': 'Burst fade mohawk', 'w9': 'Drop fade twists',
      'ba.kicker': 'Before and after', 'ba.title': 'Drag the blade', 'ba.before': 'Before', 'ba.after': 'After', 'ba.label': 'Slide to compare before and after',
      'clips.kicker': 'In motion', 'clips.title': 'Watch the work', 'clips.1': 'Fade blend', 'clips.2': 'Razor line-up', 'clips.3': 'The reveal',
      'ig.kicker': 'Instagram', 'ig.title': 'Latest on the feed', 'ig.followers': 'followers', 'ig.follow': 'Follow on Instagram', 'ig.loc': 'Plano TX barber',
      'about.kicker': 'About Bryan', 'about.title': 'The hands behind the chair',
      'about.p1': 'Bryan Soto cuts under the name Cutsbysoto on K Avenue in Plano. Tapers, drop fades, burst fades and textured crops are what he is known for, and every cut gets the full 45 minutes.',
      'about.p2': 'He takes walk-in questions by text, cuts kids with the same care as adults and speaks English and Spanish in the chair.',
      'about.quote': 'Bryan\'s own words go here. We will write this line with him.', 'about.sig': 'Bryan Soto', 'about.ph': 'Placeholder quote',
      'about.shop': 'Shop', 'about.shopv': 'Shop name and logo go here',
      'rv.kicker': 'Reviews', 'rv.title': 'What clients say', 'rv.sample': 'Sample', 'rv.note': 'Sample layout. Real reviews from Google or the booking app replace these at launch.',
      'rv.1': 'Placeholder review. A real client\'s words about their fade go here.', 'rv.2': 'Placeholder review. A real client\'s words about booking and timing go here.', 'rv.3': 'Placeholder review. A parent\'s words about their kid\'s cut go here.',
      'rv.who': 'Client name', 'rv.rating': 'average rating',
      'faq.kicker': 'Questions', 'faq.title': 'Good to know',
      'faq.q1': 'How do I pay?', 'faq.a1': 'Cash, Zelle or tap to pay with your card or phone.',
      'faq.q2': 'Do you take walk-ins?', 'faq.a2': 'Booking online is the surest way to get a seat. For a same-day spot, send a text and ask.',
      'faq.q3': 'What if I need to cancel?', 'faq.a3': 'Cancel or move your time in the booking app as early as you can. No-shows and last-minute cancels carry a fee.',
      'faq.q4': 'Do you cut kids?', 'faq.a4': 'Yes. Kids cuts are $30 and get the same 45 minutes.',
      'faq.q5': 'Can I add a hot towel or eyebrows?', 'faq.a5': 'Yes, add either one to any cut when you book.',
      'faq.q6': 'Do you speak Spanish?', 'faq.a6': 'Yes. Sí, hablamos español.',
      'bk.kicker': 'Book', 'bk.title': 'Pick your time', 'bk.lead': 'Choose a service and an open time right here. You get a confirmation by email.',
      'bk.alt': 'Calendar not showing?', 'bk.next': 'Next opening', 'bk.open': 'Open booking page', 'bk.text': 'Text Bryan', 'bk.call': 'Call', 'bk.frame': 'Cutsbysoto booking calendar',
      'visit.map': 'Map of 2460 K Ave, Plano'
    },
    es: {
      'lock.title': 'Panel de control', 'lock.sub': 'Escribe tu PIN de 4 dígitos', 'lock.demo': 'PIN de muestra: 1234', 'lock.err': 'PIN incorrecto. Intenta de nuevo.',
      'earn.title': 'Ganancias', 'earn.day': 'Día', 'earn.week': 'Semana', 'earn.month': 'Mes', 'earn.svc': 'Servicios', 'earn.tips': 'Propinas', 'earn.total': 'Total', 'earn.clients': 'Clientes',
      'tip.q': '¿Propina?', 'tip.none': 'Sin propina',
      'cl.title': 'Clientes', 'cl.search': 'Buscar clientes o notas', 'cl.visits': 'visitas', 'cl.last': 'última', 'cl.next': 'próxima', 'cl.notes': 'Notas de', 'cl.ph': 'Agrega una nota, como "#2 a los lados"',
      'al.title': 'Avisos por texto', 'al.me': 'Avísame antes de cada cita', 'al.cl': 'Mandar recordatorio a clientes', 'al.lead': 'Con cuánto tiempo', 'al.prev': 'Vista previa', 'al.off': 'Los avisos están apagados.',
      'al.note': 'Los textos se envían cuando se conecte un servicio de mensajes (como Twilio) al lanzar.',
      'off.title': 'Días libres', 'off.add': 'Bloquear día', 'off.date': 'Día a bloquear', 'off.none': 'Sin días bloqueados. Agrega vacaciones y feriados aquí.', 'off.err': 'Elige hoy o una fecha posterior.', 'off.tag': 'Día libre',
      'ch.home': 'Inicio', 'ch.work': 'Trabajos', 'ch.about': 'Bryan', 'ch.book': 'Reservar', 'ch.next': 'Siguiente', 's3b.name': 'Barba', 's4.add': '+ Toalla caliente o cejas en cualquier corte',
      'nav.reviews': 'Reseñas', 'nav.book2': 'Reservar', 'sound.on': 'Sonido activado', 'sound.off': 'Sonido apagado',
      'hero.meet': 'Tu barbero', 'hero.next': 'Próxima apertura', 'hero.text': 'Mándame texto',
      's5.name': 'Corte + barba', 's5.desc': 'El corte completo y forma de barba con navaja en una sola visita',
      'w7': 'Taper con rizos', 'w8': 'Burst fade mohawk', 'w9': 'Drop fade con twists',
      'ba.kicker': 'Antes y después', 'ba.title': 'Desliza la navaja', 'ba.before': 'Antes', 'ba.after': 'Después', 'ba.label': 'Desliza para comparar antes y después',
      'clips.kicker': 'En movimiento', 'clips.title': 'Mira el trabajo', 'clips.1': 'Degradado', 'clips.2': 'Line-up con navaja', 'clips.3': 'El resultado',
      'ig.kicker': 'Instagram', 'ig.title': 'Lo último en el feed', 'ig.followers': 'seguidores', 'ig.follow': 'Síguelo en Instagram', 'ig.loc': 'Barbero en Plano TX',
      'about.kicker': 'Sobre Bryan', 'about.title': 'Las manos detrás de la silla',
      'about.p1': 'Bryan Soto corta como Cutsbysoto en K Avenue, en Plano. Es conocido por sus tapers, drop fades, burst fades y crops con textura, y cada corte recibe sus 45 minutos completos.',
      'about.p2': 'Responde preguntas por texto, corta a los niños con el mismo cuidado que a los adultos y habla inglés y español en la silla.',
      'about.quote': 'Aquí van las palabras de Bryan. Escribiremos esta frase con él.', 'about.sig': 'Bryan Soto', 'about.ph': 'Frase de muestra',
      'about.shop': 'Barbería', 'about.shopv': 'Aquí va el nombre y logo de la barbería',
      'rv.kicker': 'Reseñas', 'rv.title': 'Lo que dicen los clientes', 'rv.sample': 'Muestra', 'rv.note': 'Diseño de muestra. Las reseñas reales de Google o de la app de citas reemplazan estas al lanzar.',
      'rv.1': 'Reseña de muestra. Aquí van las palabras de un cliente real sobre su fade.', 'rv.2': 'Reseña de muestra. Aquí van las palabras de un cliente real sobre la reserva y el tiempo.', 'rv.3': 'Reseña de muestra. Aquí van las palabras de un papá sobre el corte de su hijo.',
      'rv.who': 'Nombre del cliente', 'rv.rating': 'calificación promedio',
      'faq.kicker': 'Preguntas', 'faq.title': 'Bueno saber',
      'faq.q1': '¿Cómo pago?', 'faq.a1': 'Efectivo, Zelle o pago sin contacto con tarjeta o teléfono.',
      'faq.q2': '¿Atiendes sin cita?', 'faq.a2': 'Reservar en línea es la forma segura de tener lugar. Para el mismo día, manda un texto y pregunta.',
      'faq.q3': '¿Y si necesito cancelar?', 'faq.a3': 'Cancela o cambia tu hora en la app lo antes posible. Las inasistencias y cancelaciones de último momento tienen cargo.',
      'faq.q4': '¿Cortas a niños?', 'faq.a4': 'Sí. El corte para niños cuesta $30 y recibe los mismos 45 minutos.',
      'faq.q5': '¿Puedo agregar toalla caliente o cejas?', 'faq.a5': 'Sí, agrega cualquiera de los dos a tu corte al reservar.',
      'faq.q6': '¿Hablas español?', 'faq.a6': 'Sí, hablamos español.',
      'bk.kicker': 'Reservar', 'bk.title': 'Elige tu hora', 'bk.lead': 'Escoge el servicio y una hora libre aquí mismo. Recibes la confirmación por correo.',
      'bk.alt': '¿No ves el calendario?', 'bk.next': 'Próxima apertura', 'bk.open': 'Abrir página de citas', 'bk.text': 'Mándale texto a Bryan', 'bk.call': 'Llamar', 'bk.frame': 'Calendario de citas de Cutsbysoto',
      'visit.map': 'Mapa de 2460 K Ave, Plano'
    }
  };
  for (var l in X) for (var k in X[l]) D[l][k] = X[l][k];
  var KEY = 'soto-lang';
  function get() {
    var h = (location.hash || '').replace('#', '');
    if (h === 'es' || h === 'en') return h;
    try { var s = localStorage.getItem(KEY); if (s) return s; } catch (e) {}
    return (navigator.language || 'en').slice(0, 2) === 'es' ? 'es' : 'en';
  }
  var lang = get();
  function t(k) { return (D[lang] && D[lang][k]) || D.en[k] || k; }
  function apply() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (p) { var kv = p.split(':'); if (kv[1]) el.setAttribute(kv[0].trim(), t(kv[1].trim())); });
    });
    document.querySelectorAll('[data-lang-btn]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang-btn') === lang)); });
    document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  }
  function set(l) { lang = l; try { localStorage.setItem(KEY, l); } catch (e) {} apply(); }
  window.I18N = { t: t, set: set, get lang() { return lang; }, apply: apply };
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-lang-btn]'); if (b) set(b.getAttribute('data-lang-btn')); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply); else apply();
})();
