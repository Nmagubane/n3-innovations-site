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
