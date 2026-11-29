// Страница фотосерии: все кадры видны сразу, по нажатию кадр открывается крупно и целиком.
(function () {
  var shots = Array.prototype.slice.call(document.querySelectorAll('.shot'));
  var lb = document.querySelector('.lb');
  var lbImg = lb.querySelector('img');

  function show(i) {
    lb.dataset.index = (i + shots.length) % shots.length;
    var img = shots[lb.dataset.index].querySelector('img');
    lbImg.src = img.src;
    lbImg.alt = img.alt;
  }
  shots.forEach(function (s, i) {
    s.addEventListener('click', function () {
      show(i);
      lb.showModal();
      document.documentElement.style.overflow = 'hidden';
    });
  });
  // закрывается кнопкой или нажатием в любом месте, в том числе по фото
  lb.addEventListener('click', function () { lb.close(); });
  lb.addEventListener('close', function () { document.documentElement.style.overflow = ''; });
  lb.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') show(Number(lb.dataset.index) + 1);
    if (e.key === 'ArrowLeft') show(Number(lb.dataset.index) - 1);
  });
})();
