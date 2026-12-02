(function () {
  var qs = location.search, seen = false;
  try { seen = sessionStorage.getItem('pl') === '1'; } catch (e) {}
  if (/[?&]pl=1/.test(qs) || (seen && !/[?&]pl=show/.test(qs)) || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  try { sessionStorage.setItem('pl', '1'); } catch (e) {}
  var en = (document.documentElement.lang || '').indexOf('en') === 0;
  try { if (localStorage.getItem('lang') === 'en') en = true; } catch (e) {}
  var imgs = ['r1-1','work-ck','r2-1','r1-2','r2-3','r1-3','r1-5','r2-2','r1-4'];
  var el = document.createElement('div');
  el.className = 'pl';
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = '<p class="pl__tag pl__tl">@sashamadenova.ai</p><p class="pl__tag pl__tr">' + (en ? '/ AI creative director' : '/ AI-креативный директор') + '</p><div class="pl__frame">' +
    imgs.map(function (n) { return '<img alt="" src="assets/' + n + '.jpg">'; }).join('') + '</div><p class="pl__num">0</p>';
  document.body.insertBefore(el, document.body.firstChild);
  document.documentElement.classList.add('pl-lock');
  var num = el.querySelector('.pl__num'), im = el.querySelectorAll('img'), DUR = 2600, start = null, last = -1;
  function ease(x) { return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; }
  function done() {
    el.classList.add('pl--out');
    setTimeout(function () { el.remove(); document.documentElement.classList.remove('pl-lock'); }, 950);
  }
  function tick(t) {
    if (!start) start = t;
    var x = Math.min(1, (t - start) / DUR), i = Math.floor((t - start) / 190) % im.length;
    num.textContent = Math.round(ease(x) * 100);
    if (i !== last) { if (last >= 0) im[last].classList.remove('cur'); im[i].classList.add('cur'); last = i; }
    if (x < 1) requestAnimationFrame(tick); else setTimeout(done, 260);
  }
  requestAnimationFrame(tick);
  setTimeout(function () { if (document.body.contains(el) && !el.classList.contains('pl--out')) done(); }, 6000); // страховка
})();
