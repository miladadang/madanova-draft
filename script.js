(function () {
  // ---------- i18n ----------
  var dict = {
    ru: {
      menu: 'Меню', menu_close: 'Закрыть',
      nav_work: 'Работы', nav_recognition: 'Признание', nav_services: 'Услуги', nav_about: 'Обо мне', nav_contact: 'Контакты',
      role: 'AI-креативный директор', role2: 'AI-продакшн',
      h1a: 'Привет, я', h1b: 'Саша Мадэнова',
      m1: 'Привет,', m2: 'я Саша', m3: 'Мадэнова', top_cta: 'Обсудить проект',
      cta: 'Смотреть работы', tag: 'Фотосерии и имиджевые ролики для fashion-брендов',
      w_s1: 'Серия 01', w_s2: 'Серия 02', w_film: 'Спек-ролик', w_photo: 'AI-фотосерия', w_hint: 'Нажмите на работу, чтобы открыть проект',
      rec_a: 'Премия', rec_award: 'AI Design Awards 2026', rec_b: 'Отличие', rec_c: 'Категория', rec_d: 'Выставка',
      rec_city: 'Барселона, Испания', rec_date: 'март 2027', rec_cert: 'Смотреть сертификат'
    },
    en: {
      menu: 'Menu', menu_close: 'Close',
      nav_work: 'Work', nav_recognition: 'Recognition', nav_services: 'Services', nav_about: 'About', nav_contact: 'Contact',
      role: 'AI Creative Director', role2: 'AI Production',
      h1a: 'Hello, I’m', h1b: 'Sasha Madenova',
      m1: 'Hello,', m2: 'I’m Sasha', m3: 'Madenova', top_cta: 'Discuss a project',
      cta: 'View work', tag: 'Photo series and brand films for fashion brands',
      w_s1: 'Series 01', w_s2: 'Series 02', w_film: 'Spec film', w_photo: 'AI photo series', w_hint: 'Tap a work to open the project',
      rec_a: 'Award', rec_award: '2026 AI Design Awards', rec_b: 'Recognition', rec_c: 'Category', rec_d: 'Exhibition',
      rec_city: 'Barcelona, Spain', rec_date: 'March 2027', rec_cert: 'View certificate'
    }
  };

  // тексты страниц проектов лежат в самой странице
  if (window.PAGE_I18N) ['ru', 'en'].forEach(function (l) { Object.assign(dict[l], window.PAGE_I18N[l]); });

  function setLang(l) {
    document.documentElement.lang = l;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = dict[l][el.getAttribute('data-i18n')];
    });
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === l));
    });
    try { localStorage.setItem('lang', l); } catch (e) {}
  }
  document.querySelectorAll('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.lang); });
  });
  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  setLang(saved === 'en' ? 'en' : 'ru');

  // ---------- mobile title: «я» и «М» по одной вертикали ----------
  // У букв разные боковые поля шрифта, поэтому выравниваем строки по реальному краю первой буквы.
  var ctx = document.createElement('canvas').getContext('2d');
  function alignTitle() {
    var lines = Array.prototype.slice.call(document.querySelectorAll('.title-m .blk > span'));
    if (!lines.length) return;
    lines.forEach(function (el) { el.style.marginLeft = ''; });
    var cs = getComputedStyle(lines[0]);
    ctx.font = cs.fontWeight + ' 200px ' + cs.fontFamily;
    var b = lines.map(function (el) { return -ctx.measureText(el.textContent.trim().charAt(0).toUpperCase()).actualBoundingBoxLeft / 200; });
    var min = Math.min.apply(null, b), fs = parseFloat(cs.fontSize);
    lines.forEach(function (el, i) { el.style.marginLeft = (-(b[i] - min) * fs).toFixed(2) + 'px'; });
  }
  // ---------- title: равные отступы слева и справа по реальным краям букв ----------
  // Рамка блока чуть шире и смещена относительно самих букв, поэтому центрируем по краям букв.
  function centerTitle() {
    document.querySelectorAll('.hero__title').forEach(function (title) {
      title.style.transform = '';
      if (getComputedStyle(title).display === 'none') return;
      var left = Infinity, right = -Infinity;
      title.querySelectorAll('span').forEach(function (s) {
        if (s.children.length) return;
        var cs = getComputedStyle(s), text = s.textContent.trim().toUpperCase();
        ctx.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
        var m = ctx.measureText(text);
        var x = s.getBoundingClientRect().left + parseFloat(cs.paddingLeft);
        var spacing = parseFloat(cs.letterSpacing) || 0;
        left = Math.min(left, x - m.actualBoundingBoxLeft);
        right = Math.max(right, x + m.actualBoundingBoxRight + spacing * (text.length - 1));
      });
      var shift = (document.documentElement.clientWidth - right - left) / 2;
      title.style.transform = 'translateX(' + shift.toFixed(2) + 'px)';
    });
  }
  function fitTitle() { alignTitle(); centerTitle(); }

  document.querySelectorAll('[data-lang]').forEach(function (el) { el.addEventListener('click', fitTitle); });
  window.addEventListener('resize', fitTitle);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitTitle);
  fitTitle();

  // ---------- menu ----------
  var btn = document.querySelector('.menu-btn');
  var menu = document.getElementById('menu');
  function toggleMenu(open) {
    btn.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
  }
  btn.addEventListener('click', function () { toggleMenu(btn.getAttribute('aria-expanded') !== 'true'); });
  menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') toggleMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') toggleMenu(false); });

  // ---------- задача / идея / моя работа: каждая строка открывается сама по себе ----------
  Array.prototype.forEach.call(document.querySelectorAll('.acc__row'), function (row) {
    row.addEventListener('click', function () {
      var on = row.classList.toggle('is-open');
      row.querySelector('.acc__btn').setAttribute('aria-expanded', String(on));
    });
  });

  // ---------- главная: работа и сертификат открываются поверх страницы ----------
  var viewer = document.getElementById('viewer');
  if (viewer) {
    Array.prototype.forEach.call(document.querySelectorAll('[data-full]'), function (el) {
      el.addEventListener('click', function () {
        var img = viewer.querySelector('img');
        img.src = el.getAttribute('data-full');
        img.alt = el.textContent.trim() || 'Unspoken Emotions';
        viewer.showModal();
        document.documentElement.style.overflow = 'hidden';
      });
    });
    viewer.addEventListener('click', function () { viewer.close(); });
    viewer.addEventListener('close', function () { document.documentElement.style.overflow = ''; });
  }

  // ---------- ribbon: slow drift along a shallow arc, inside its own zone ----------
  var ribbon = document.querySelector('.ribbon');
  if (!ribbon) return; // лента первого экрана есть только на главной
  var track = document.querySelector('.ribbon__track');
  var frames = Array.prototype.slice.call(document.querySelectorAll('.frame'));
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var GAP = 0, total = 0, offset = 0, last = 0, raf = null;
  function speed() { return Math.max(16, Math.min(30, window.innerWidth * 0.018)); } // px per second

  function layout() {
    GAP = Math.round(window.innerWidth * 0.045);
    var x = 0;
    frames.forEach(function (f) { f._x = x; f._w = f.offsetWidth; f._h = f.offsetHeight; x += f._w + GAP; });
    total = x;
  }

  function render() {
    var vw = window.innerWidth, vh = ribbon.clientHeight;
    // the 6 frames are one set of 3 shown twice; wrap the whole strip seamlessly
    frames.forEach(function (f, i) {
      var x = f._x - offset;
      x = ((x % total) + total) % total;     // wrap into [0,total)
      if (x > vw + 40) x -= total;           // frames that wrapped past the right edge reappear on the left
      var c = (x + f._w / 2 - vw / 2) / (vw / 2);   // -1..1 across the screen
      var arc = c * c * vh * 0.035;                 // shallow arc, centre higher
      var tilt = c * 2.6;                           // follows the arc
      var lift = (i % 3 - 1) * vh * 0.03;           // frames sit at slightly different heights
      f.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + (-f._h / 2 + arc + lift).toFixed(1) + 'px,0) rotate(' + tilt.toFixed(2) + 'deg)';
    });
  }

  function tick(t) {
    if (!last) last = t;
    offset += (t - last) / 1000 * speed(); last = t;
    render();
    raf = requestAnimationFrame(tick);
  }

  function start() {
    stop();
    layout(); render();
    if (!reduce.matches) { last = 0; raf = requestAnimationFrame(tick); }
  }
  function stop() { if (raf) cancelAnimationFrame(raf); raf = null; }

  window.addEventListener('resize', start);
  document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
  window.addEventListener('load', start);
  start();
})();
