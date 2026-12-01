(function () {
  // ---------- контакты: настоящие адреса меняются здесь, в одном месте ----------
  var CONTACT = {
    email: 'hello@sashamadenova.com',   // ЗАГЛУШКА: заменить на рабочую почту до публикации
    telegram: ''                          // например 'https://t.me/имя'; пока пусто — кнопка скрыта
  };
  // ---------- i18n ----------
  var dict = {
    ru: {
      contact_copy: 'Скопировать почту', contact_copied: 'Скопировано',
      footer_privacy: 'Политика обработки персональных данных',
      footer_top: 'Наверх',
      about_portrait: 'Место для портрета',
      about_lead_a: "Привет, я Саша Мадэнова, креативный директор. Создаю концептуальные фотосерии и имиджевые ролики для брендов.",
      about_lead_b: "Мой основной фокус — фэшн. Разрабатываю концепции с нуля и работаю с визуальным языком бренда.",
      about_task_tag: "Задача",
      about_task: "Моя задача — раскрыть ДНК бренда через визуальные истории, которые вовлекают зрителя и передают характер бренда. Я создаю контрастную атмосферу, сочетая разные по характеру фактуры и выстраивая светотеневые конструкции.",
      about_ai_tag: "До AI",
      about_ai: "До работы с AI я занималась дизайном интерьеров. Оттуда в мои проекты пришло внимание к свету, материалам и композиции. Мои статьи выходили в онлайн-версии журнала SALON, а одна из них — в печатном выпуске газеты Metro.",
      menu: 'Меню', menu_close: 'Закрыть',
      nav_work: 'Работы', nav_recognition: 'Признание', nav_services: 'Услуги', nav_about: 'Обо мне', nav_contact: 'Контакты',
      role: 'AI-креативный директор', role2: 'AI-продакшн',
      h1a: 'Привет, я', h1b: 'Саша Мадэнова',
      m1: 'Привет,', m2: 'я Саша', m3: 'Мадэнова', top_cta: 'Обсудить проект',
      cta: 'Смотреть работы', tag: 'Фотосерии и имиджевые ролики для fashion-брендов',
      w_s1: 'Серия 01', w_s2: 'Серия 02', w_film: 'Спек-ролик', w_photo: 'AI-фотосерия', w_hint: 'Нажмите на работу, чтобы открыть проект',
      rec_a: 'Премия', rec_award: 'AI Design Awards 2026', rec_b: 'Отличие', rec_c: 'Категория', rec_d: 'Выставка',
      rec_city: 'Барселона, Испания', rec_date: 'март 2027', rec_cert: 'Смотреть сертификат',
      svc_lead1: "Создаю концептуальные AI-фотосерии и имиджевые ролики для брендов.",
      svc_lead2: "Работаю по готовому визуальному направлению или разрабатываю концепцию с нуля.",
      how_a: "Как мы",
      how_b: "работаем",
      s1a: "AI-фотосерия",
      s1b: "по концепции бренда",
      s1u: "за кадр",
      s2a: "AI-фотосерия",
      s2b: "с разработкой концепции",
      s2u: "за 5 кадров",
      s3a: "Короткий AI-ролик",
      s3b: "из фотосерии до 10 секунд",
      s3u: "",
      s4a: "AI-ролик с нуля",
      s4b: "до 10 секунд",
      s4u: "",
      s5a: "Имиджевый AI-ролик",
      s5b: "свыше 10 секунд",
      s5u: "",
      s1d: "Работаю по вашему ТЗ и референсам, создаю кадры, выполняю ручную ретушь и цветокоррекцию. Минимальный объём — 5 кадров. Цена зависит от того, сколько продуктов в кадре, нужна ли модель и насколько сложна сцена. Ориентир по срокам — 5–14 дней.",
      s1p: "4 000–7 000 ₽",
      s2d: "Бриф, визуальная концепция, мудборд, создание кадров, ручная ретушь и цветокоррекция. Срок согласовываем по брифу.",
      s2p: "От 45 000 ₽",
      s3d: "Анимация утверждённых кадров. Стоимость зависит от количества кадров и сложности движения. Ориентир по срокам — 5 дней.",
      s3p: "От 20 000 ₽",
      s4d: "Идея, создание и анимация 5–7 планов, базовый монтаж и цветокоррекция. Ориентир — 5–10 рабочих дней.",
      s4p: "От 40 000 ₽",
      s5d: "Концепция, сценарий, мудборд, создание и анимация сцен, базовый монтаж и цветокоррекция. Ориентир — 14–20 дней.",
      s5p: "От 65 000 ₽",
      svc_note: "На брифе или созвоне обсуждаем задачу, площадки, форматы и сроки. После этого я готовлю предложение с точными сроками, стоимостью и составом работ. Адаптацию под площадки, дополнительные кадры, срочное производство, сложный монтаж, озвучку и саунд-дизайн рассчитываю отдельно.",
      how1t: "Бриф и смета",
      how1d: "Согласовываем объём работ, сроки и форматы. После подписания договора и приложения вносится 50% предоплаты.",
      how2t: "Концепция и производство",
      how2d: "В зависимости от проекта согласовываем мудборд и раскадровку, затем кадры. Для видео после утверждения кадров согласовываем анимацию и переходим к монтажу.",
      how3t: "Правки",
      how3d: "В фотосерию включён один раунд правок по кадрам. В ролик с нуля — один раунд по статичным кадрам и один по анимации. В ролик из готовой фотосерии — один раунд правок по анимации. Раунд — это один сводный список замечаний. Технические недочёты исправляю бесплатно. К ним относятся искажения формы изделия, ошибки в деталях и отклонения от согласованной цветокоррекции и эффектов. Дополнительные правки согласовываем и оцениваем отдельно.",
      how4t: "Приёмка и передача",
      how4d: "Вы утверждаете просмотровую версию и вносите оставшиеся 50%. После оплаты я передаю финальные файлы в полном качестве."
    },
    en: {
      contact_copy: 'Copy email', contact_copied: 'Copied',
      footer_privacy: 'Personal Data Processing Policy',
      footer_top: 'Back to top',
      about_portrait: 'Portrait placeholder',
      about_lead_a: "Hello, I’m Sasha Madenova, a creative director. I create conceptual photo series and brand films, with a focus on fashion.",
      about_lead_b: "I develop concepts from scratch and work within a brand’s established visual language.",
      about_task_tag: "Aim",
      about_task: "My aim is to express a brand’s DNA through visual stories that draw viewers in and convey its character. I create atmosphere by pairing contrasting textures and shaping scenes with light and shadow.",
      about_ai_tag: "Before AI",
      about_ai: "Before working with AI, I was an interior designer. That experience shaped my eye for light, materials and composition. My articles appeared in the online edition of SALON magazine, and one was published in the print edition of Metro.",
      menu: 'Menu', menu_close: 'Close',
      nav_work: 'Work', nav_recognition: 'Recognition', nav_services: 'Services', nav_about: 'About', nav_contact: 'Contact',
      role: 'AI Creative Director', role2: 'AI Production',
      h1a: 'Hello, I’m', h1b: 'Sasha Madenova',
      m1: 'Hello,', m2: 'I’m Sasha', m3: 'Madenova', top_cta: 'Discuss a project',
      cta: 'View work', tag: 'Photo series and brand films for fashion brands',
      w_s1: 'Series 01', w_s2: 'Series 02', w_film: 'Spec film', w_photo: 'AI photo series', w_hint: 'Tap a work to open the project',
      rec_a: 'Award', rec_award: '2026 AI Design Awards', rec_b: 'Recognition', rec_c: 'Category', rec_d: 'Exhibition',
      rec_city: 'Barcelona, Spain', rec_date: 'March 2027', rec_cert: 'View certificate',
      svc_lead1: "I create conceptual AI photo series and brand videos.",
      svc_lead2: "I work within an existing visual direction or develop a concept from scratch.",
      how_a: "How we",
      how_b: "work",
      s1a: "AI photo series",
      s1b: "for your brand concept",
      s1u: "",
      s2a: "AI photo series",
      s2b: "with concept development",
      s2u: "",
      s3a: "Short AI video",
      s3b: "from photos, up to 10 sec",
      s3u: "",
      s4a: "AI video from scratch",
      s4b: "up to 10 seconds",
      s4u: "",
      s5a: "AI brand video",
      s5b: "over 10 seconds",
      s5u: "",
      s1d: "I work from your brief and references, create the images, and handle manual retouching and color grading. Minimum of five images. Pricing depends on the number of products per image, whether a model is needed, and scene complexity. Typical turnaround is 5–14 days.",
      s1p: "Pricing on request",
      s2d: "Brief, visual concept, mood board, image creation, manual retouching, and color grading. We agree on the timeline based on the brief.",
      s2p: "Pricing on request",
      s3d: "Animation of approved images. Pricing depends on the number of images and the complexity of the movement. Typical turnaround is 5 days.",
      s3p: "Pricing on request",
      s4d: "Creative idea, creation and animation of 5–7 shots, basic editing, and color grading. Typical turnaround is 5–10 business days.",
      s4p: "Pricing on request",
      s5d: "Concept, script, mood board, scene creation and animation, basic editing, and color grading. Typical turnaround is 14–20 days.",
      s5p: "Pricing on request",
      svc_note: "For international clients, pricing and payment terms are agreed individually based on the project brief. We discuss the goals, channels, formats, and timeline before I prepare a quote. Platform adaptations, additional shots, rush production, advanced editing, voice-over, and sound design are quoted separately.",
      how1t: "Brief and quote",
      how1d: "We agree on the scope, timeline, formats, and payment schedule before production.",
      how2t: "Concept and production",
      how2d: "Depending on the project, we approve the mood board and storyboard, then the stills. For video, we review the animation after the stills are approved, then move on to editing.",
      how3t: "Revisions",
      how3d: "A photo series includes one round of image revisions. A video created from scratch includes one round for stills and one for animation. A video based on an existing photo series includes one animation round. Each round covers one consolidated list of comments. I correct technical issues free of charge, including distorted product shapes, errors in details, and departures from the agreed color grading and effects. We agree on and price additional revisions separately.",
      how4t: "Approval and delivery",
      how4d: "You approve a preview version. I deliver the final files in full quality once payment is complete."
    }
  };

  // тексты страниц проектов лежат в самой странице
  if (window.PAGE_I18N) ['ru', 'en'].forEach(function (l) { Object.assign(dict[l], window.PAGE_I18N[l]); });

  // типографика: предлог, союз или число не остаются в конце строки
  var SHORT = /(^|[\s\u00a0(«])(а|без|в|во|для|до|вы|за|и|из|как|мы|что|я|или|к|ко|на|не|ни|но|о|об|от|по|под|при|про|с|со|у|a|an|and|at|by|for|in|of|on|or|the|to|we) +/gi;
  function typo(s) {
    return s.replace(SHORT, '$1$2\u00a0').replace(SHORT, '$1$2\u00a0')
      .replace(/ —/g, '\u00a0—')
      .replace(/(\d) +(?=[а-яёa-z₽%])/gi, '$1\u00a0')
      .replace(/(AI|саунд|voice)-/g, '$1-\u2060')   // «AI-» не отрывается от слова
      .replace(/(\d)–(\d)/g, '$1\u2060–\u2060$2');
  }

  function setLang(l) {
    document.documentElement.lang = l;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = typo(dict[l][el.getAttribute('data-i18n')]);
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

  // ---------- контакты: почта крупной строкой на всю ширину ----------
  var mail = document.getElementById('mail');
  if (mail) {
    var addr = mail.querySelector('.contact__addr'), at = CONTACT.email.indexOf('@') + 1;
    addr.innerHTML = '<span>' + CONTACT.email.slice(0, at) + '</span><span>' + CONTACT.email.slice(at) + '</span>';
    mail.href = document.getElementById('mailCta').href = 'mailto:' + CONTACT.email;
    var tg = document.getElementById('tg');
    if (CONTACT.telegram) { tg.href = CONTACT.telegram; tg.hidden = false; } else { document.querySelector('.contact__channels').classList.add('is-single'); }
    var copy = document.getElementById('copyMail'), label = copy.querySelector('span');
    copy.addEventListener('click', function () {
      function done() {
        label.textContent = dict[document.documentElement.lang].contact_copied;
        setTimeout(function () { label.textContent = dict[document.documentElement.lang].contact_copy; }, 1800);
      }
      if (navigator.clipboard) navigator.clipboard.writeText(CONTACT.email).then(done, done); else done();
    });
    var fitMail = function () {
      var w = document.documentElement.clientWidth - 2 * parseFloat(getComputedStyle(document.querySelector('.section')).paddingLeft);
      mail.style.fontSize = '100px';
      var lw = addr.getBoundingClientRect().width;
      mail.style.fontSize = Math.max(14, (w - 16) / (lw / 100 + .5)) + 'px';
    };
    window.fitMail = fitMail;
    window.addEventListener('resize', fitMail);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitMail);
    fitMail();
  }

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
  Array.prototype.forEach.call(document.querySelectorAll('.acc__row, .srow'), function (row) {
    row.addEventListener('click', function () {
      var on = row.classList.toggle('is-open');
      row.querySelector('button').setAttribute('aria-expanded', String(on));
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
