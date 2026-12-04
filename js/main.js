

(function () {
  
  var yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();

  
  document.querySelectorAll('img').forEach(function (img) {
    img.addEventListener('error', function () {
      img.style.visibility = 'hidden';
      img.dataset.missing = img.getAttribute('src');
    });
  });

  
  var modalEl = document.getElementById('detailModal');
  modalEl.addEventListener('show.bs.modal', function (event) {
    var t = event.relatedTarget;
    if (!t) return;
    var d = t.dataset;

    document.getElementById('detailTitle').innerHTML = d.title || '';
    var img = document.getElementById('detailImg');
    img.style.visibility = 'visible';
    img.src = d.img || '';
    img.alt = (d.title || '').replace(/&amp;/g, '&');
    document.getElementById('detailDesc').textContent = d.desc || '';
    document.getElementById('detailPrice').textContent = d.price || '';
    document.getElementById('detailInfo').textContent = d.info || '';

    var list = document.getElementById('detailSpecs');
    list.innerHTML = '';
    (d.specs || '').split('|').forEach(function (s) {
      if (!s.trim()) return;
      var li = document.createElement('li');
      li.textContent = s.trim();
      list.appendChild(li);
    });
  });

  document.querySelectorAll('.tile, .gal').forEach(function (el) {
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        el.click();
      }
    });
  });

  var filters = document.querySelectorAll('#galleryFilters .btn-filter');
  var items = document.querySelectorAll('#galleryGrid .gal-item');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filters.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var f = btn.dataset.filter;
      items.forEach(function (it) {
        it.classList.toggle('hide', f !== 'all' && it.dataset.cat !== f);
      });
    });
  });


  var links = document.querySelectorAll('.hh-nav .nav-link');
  var sections = ['home', 'rooms', 'furniture', 'smart-home', 'design-ideas', 'about']
    .map(function (id) { return document.getElementById(id); });

  window.addEventListener('scroll', function () {
    var y = window.scrollY + 120;
    var current = 'home';
    sections.forEach(function (s) { if (s && s.offsetTop <= y) current = s.id; });
    links.forEach(function (l) {
      l.classList.toggle('active', l.getAttribute('href') === '#' + current);
    });
  });

  var nav = document.getElementById('mainNav');
  document.querySelectorAll('#mainNav a:not(.dropdown-toggle)').forEach(function (a) {
    a.addEventListener('click', function () {
      if (nav.classList.contains('show')) {
        bootstrap.Collapse.getOrCreateInstance(nav).hide();
      }
    });
  });
})();
