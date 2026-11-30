(function () {
  // Console tabs (illustrative product view)
  document.querySelectorAll('[data-console]').forEach(function (root) {
    var btns = root.querySelectorAll('[data-tab]');
    var panels = root.querySelectorAll('[data-panel]');
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        btns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        panels.forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== b.getAttribute('data-tab'); });
      });
    });
  });

  // Mobile menu
  var mb = document.querySelector('.menu-btn'), mm = document.getElementById('mobile-menu');
  if (mb && mm) mb.addEventListener('click', function () {
    var open = mb.getAttribute('aria-expanded') === 'true';
    mb.setAttribute('aria-expanded', open ? 'false' : 'true');
    mm.hidden = open;
  });

  // Contact form: opens the visitor's email app with the message filled in
  var form = document.getElementById('n3-form');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements;
    var subject = 'Enquiry: ' + f.company.value + ' (' + f.area.value + ')';
    var body = 'Name: ' + f.name.value + '\nCompany: ' + f.company.value + '\nRole: ' + f.role.value +
      '\nEmail: ' + f.email.value + '\nArea: ' + f.area.value + '\n\n' + f.message.value;
    window.location.href = 'mailto:info@n3innovations.co.za?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);
    document.getElementById('form-wrap').hidden = true;
    document.getElementById('form-sent').hidden = false;
  });
  var reset = document.getElementById('form-reset');
  if (reset) reset.addEventListener('click', function () {
    document.getElementById('form-wrap').hidden = false;
    document.getElementById('form-sent').hidden = true;
  });

  // Morning brief comes alive (platform page). Illustrative only.
  // Plays while the card is on screen; still for reduced motion or old browsers.
  var brief = document.querySelector('[data-brief]');
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (brief && !still && 'IntersectionObserver' in window) {
    var clock = brief.querySelector('[data-clock]');
    var items = brief.querySelectorAll('li');
    var first = brief.querySelector('li.crit');
    var fTitle = first.querySelector('b'), fNote = first.querySelector('span');
    var ask = brief.querySelector('[data-ask]'), answer = brief.querySelector('[data-answer]');
    var QUESTION = 'why was Site 3 down yesterday?';
    var timers = [];
    var at = function (ms, fn) { timers.push(setTimeout(fn, ms)); };
    var setClock = function (t) {
      clock.style.opacity = 0;
      at(250, function () { clock.textContent = t; clock.style.opacity = 1; });
    };
    var reset = function () {
      timers.forEach(clearTimeout); timers = [];
      brief.classList.remove('is-on');
      clock.textContent = '05:59'; clock.style.opacity = 1;
      for (var i = 0; i < items.length; i++) items[i].classList.remove('in');
      first.classList.remove('done');
      fTitle.textContent = '2 machines down at Site 3';
      fNote.textContent = 'Parts on order. Owner assigned.';
      ask.textContent = 'Ask N³ anything';
      ask.classList.remove('typing', 'typed');
      answer.classList.remove('in');
    };
    var play = function () {
      reset();
      at(600, function () { setClock('06:00'); brief.classList.add('is-on'); });
      for (var i = 0; i < items.length; i++) (function (li, n) { at(1200 + n * 380, function () { li.classList.add('in'); }); })(items[i], i);
      at(3600, function () {
        ask.textContent = 'Ask: '; ask.classList.add('typing');
        for (var c = 1; c <= QUESTION.length; c++) (function (k) {
          at(k * 45, function () { ask.textContent = 'Ask: ' + QUESTION.slice(0, k); });
        })(c);
      });
      var typed = 3600 + QUESTION.length * 45;
      at(typed + 300, function () { ask.classList.remove('typing'); ask.classList.add('typed'); });
      at(typed + 800, function () { answer.classList.add('in'); });
      at(typed + 4200, function () {
        setClock('09:40');
        first.classList.add('done');
        fTitle.textContent = 'Site 3 back in service';
        fNote.textContent = 'Closed at 09:40. Evidence attached.';
      });
      at(typed + 10500, play);
    };
    brief.classList.add('is-armed');
    reset();
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) play(); else reset(); });
    }, { threshold: 0.35 }).observe(brief);
  }

  // Copy email
  document.querySelectorAll('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var v = b.getAttribute('data-copy');
      if (navigator.clipboard) navigator.clipboard.writeText(v).then(function () {
        var t = b.textContent; b.textContent = 'Copied'; setTimeout(function () { b.textContent = t; }, 1600);
      });
    });
  });
})();
