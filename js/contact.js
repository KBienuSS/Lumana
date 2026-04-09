  var API_URL = '/send.php';

  // ── Header scroll ──
  const hdr = document.getElementById('header');
  window.addEventListener('scroll', function() {
    hdr.classList.toggle('scrolled', window.scrollY > 40);
  });

  // ── Scroll reveal ──
  var revealIO = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting) { e.target.classList.add('visible'); revealIO.unobserve(e.target); }
    });
  }, { threshold: 0 });
  document.querySelectorAll('.reveal').forEach(function(el) { revealIO.observe(el); });

  // ── Checkbox atrakcji ──
  function toggleAttr(el) { el.classList.toggle('checked'); }
  function toggleNeon() {
    var neonBtn = document.getElementById('ci-neon');
    var sub = document.getElementById('neon-sub');
    if (neonBtn.classList.contains('checked')) {
      sub.classList.add('open');
    } else {
      sub.classList.remove('open');
      sub.querySelectorAll('.neon-item').forEach(function(n) { n.classList.remove('checked'); });
    }
  }

  // ── Licznik znaków ──
  (function() {
    var ta = document.getElementById('fmsg');
    if (!ta) return;
    var MAX = 1000;
    var counter = document.createElement('p');
    counter.id = 'fmsg-counter';
    counter.style.cssText = 'font-size:12px;color:#888;margin-top:4px;text-align:right';
    counter.textContent = '0 / ' + MAX;
    ta.parentNode.insertBefore(counter, ta.nextSibling);
    ta.addEventListener('input', function() {
      if (ta.value.length > MAX) ta.value = ta.value.slice(0, MAX);
      counter.textContent = ta.value.length + ' / ' + MAX;
    });
  })();

  // ── Walidacja ──
  var RULES = {
    fname:  { required: true,  re: /^[A-Za-zÀ-žąćęłńóśźżĄĆĘŁŃÓŚŹŻ\s'\-]{2,60}$/, msg: 'Podaj imię i nazwisko (min. 2 znaki, tylko litery).' },
    femail: { required: true,  re: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,                msg: 'Podaj poprawny adres e-mail.' },
    fphone: { required: false, re: /^(\+?[\d\s\-()\u00A0]{7,20})?$/,              msg: 'Niepoprawny numer telefonu.' },
    ftype:  { required: true,  fn: function(v) { return v ? '' : 'Wybierz rodzaj wydarzenia.'; } },
    fdate:  { required: true,  fn: function(v) {
                if (!v) return 'Wybierz datę wydarzenia.';
                var d = new Date(v), today = new Date();
                today.setHours(0, 0, 0, 0);
                return d < today ? 'Data nie może być w przeszłości.' : '';
              }
    }
  };

  function ensureErrorEl(id) {
    var existing = document.getElementById('err-' + id);
    if (existing) return existing;
    var field = document.getElementById(id);
    if (!field) return null;
    var el = document.createElement('p');
    el.id = 'err-' + id;
    el.style.cssText = 'font-size:12px;color:#d93025;margin-top:3px;min-height:16px';
    field.parentNode.insertBefore(el, field.nextSibling);
    return el;
  }

  function validateField(id) {
    var field = document.getElementById(id);
    if (!field) return true;
    var rule = RULES[id];
    if (!rule) return true;
    var value = field.value.trim();
    var errEl = ensureErrorEl(id);
    var msg = '';
    if (rule.fn) {
      msg = rule.fn(value);
    } else {
      if (rule.required && !value) { msg = 'To pole jest wymagane.'; }
      else if (value && rule.re && !rule.re.test(value)) { msg = rule.msg; }
    }
    if (errEl) errEl.textContent = msg;
    field.style.borderColor = msg ? '#d93025' : (value ? '#2d7a2d' : '');
    field.style.background  = msg ? 'rgba(217,48,37,.06)' : '';
    return !msg;
  }

  Object.keys(RULES).forEach(function(id) {
    var field = document.getElementById(id);
    if (!field) return;
    ensureErrorEl(id);
    field.addEventListener('blur',   function() { validateField(id); });
    field.addEventListener('change', function() { validateField(id); });
    field.addEventListener('input',  function() {
      if (document.getElementById('err-' + id).textContent) validateField(id);
    });
  });

  // ── Zbieranie atrakcji ──
  function getSelectedAttrs() {
    var items = document.querySelectorAll('#attr-grid .check-item.checked, #neon-sub .neon-item.checked');
    return Array.from(items).map(function(el) {
      return el.querySelector('.check-label').textContent.trim();
    });
  }

  function validateAttrs() {
    var attrErr = document.getElementById('err-attr');
    if (!attrErr) {
      attrErr = document.createElement('p');
      attrErr.id = 'err-attr';
      attrErr.style.cssText = 'font-size:12px;color:#d93025;margin-top:6px;min-height:16px';
      var grid = document.getElementById('attr-grid');
      grid.parentNode.insertBefore(attrErr, grid.nextSibling);
    }
    if (getSelectedAttrs().length === 0) {
      attrErr.textContent = 'Zaznacz przynajmniej jedną atrakcję.';
      return false;
    }
    attrErr.textContent = '';
    return true;
  }

  // ── Przycisk loading ──
  function setLoading(on) {
    document.getElementById('btn-submit').disabled = on;
    document.getElementById('btn-text').style.display    = on ? 'none'   : 'inline';
    document.getElementById('btn-spinner').style.display = on ? 'inline' : 'none';
  }

  // ── Submit → fetch → send.php ──
  async function submitForm() {
    var ok = true;
    Object.keys(RULES).forEach(function(id) { if (!validateField(id)) ok = false; });
    if (!validateAttrs()) ok = false;

    if (!ok) {
      var firstErr = document.querySelector('[style*="border-color: rgb(217"]');
      if (firstErr) firstErr.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    var serverErr = document.getElementById('err-server');
    serverErr.style.display = 'none';
    serverErr.textContent = '';
    setLoading(true);

    var payload = {
      fname:  document.getElementById('fname').value.trim(),
      femail: document.getElementById('femail').value.trim(),
      fphone: document.getElementById('fphone').value.trim(),
      ftype:  document.getElementById('ftype').value,
      fdate:  document.getElementById('fdate').value,
      attrs:  getSelectedAttrs(),
      fmsg:   document.getElementById('fmsg').value.trim()
    };

    try {
      var res  = await fetch(API_URL, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(payload)
      });
      var data = await res.json();

      if (data.ok) {
        document.getElementById('form-content').style.display = 'none';
        document.getElementById('form-success').style.display = 'block';
      } else {
        serverErr.textContent = (data.errors || []).join(' ') || 'Wystąpił błąd. Spróbuj ponownie.';
        serverErr.style.display = 'block';
        setLoading(false);
      }
    } catch (err) {
      serverErr.textContent = 'Nie można połączyć się z serwerem. Napisz bezpośrednio na kontakt@lumanaevents.pl';
      serverErr.style.display = 'block';
      setLoading(false);
    }
  }