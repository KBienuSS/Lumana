  // Header
  var hdr = document.getElementById('header');
  window.addEventListener('scroll', function() {
    hdr.classList.toggle('scrolled', window.scrollY > 40);
  });

  // Reveal
  var io = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0 });
  document.querySelectorAll('.reveal').forEach(function(el) { io.observe(el); });

  // Toggle accordion
  function toggleGroup(group) {
    group.classList.toggle('open');
  }

  // Scrollspy
  var SECTIONS = ['rezerwacja', 'dostawa', 'odpowiedzialnosc', 'okres'];
  var scrollingTo = null;
  var scrollTimer = null;

  function setActive(id) {
    document.querySelectorAll('.terms-nav a').forEach(function(a) {
      a.classList.remove('active');
    });
    var active = document.querySelector('.terms-nav a[href="#' + id + '"]');
    if (active) active.classList.add('active');
  }

  var spyIO = new IntersectionObserver(function(entries) {
    // ignoruj podczas programowego scrolla
    if (scrollingTo) return;
    entries.forEach(function(entry) {
      if (!entry.isIntersecting) return;
      setActive(entry.target.id);
    });
  }, { rootMargin: '-80px 0px -55% 0px', threshold: 0 });

  SECTIONS.forEach(function(id) {
    var el = document.getElementById(id);
    if (el) spyIO.observe(el);
  });

  // Klik w sidebar — smooth scroll + otwórz akordeon
  document.querySelectorAll('.terms-nav a').forEach(function(link) {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      var id = this.getAttribute('href').slice(1);
      var el = document.getElementById(id);
      if (!el) return;

      // ustaw active od razu
      setActive(id);

      // zablokuj scrollspy na czas animacji
      scrollingTo = id;
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(function() { scrollingTo = null; }, 1000);

      if (!el.classList.contains('open')) el.classList.add('open');
      var top = el.getBoundingClientRect().top + window.scrollY - 110;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });