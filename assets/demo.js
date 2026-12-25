// The hero demo: the direction pad moves the highlight on a small drawn TV. Nothing leaves the page.
(function () {
  var tv = document.querySelector('.tv');
  if (!tv) return;
  var tiles = Array.prototype.slice.call(tv.querySelectorAll('.tile'));
  var say = document.querySelector('.demo-say');
  var openName = tv.querySelector('.tv-open strong');
  var cols = 4, at = 0, opened = false;

  function show(text) {
    tiles.forEach(function (t, i) { t.classList.toggle('on', i === at); });
    tv.classList.toggle('opened', opened);
    if (text) say.textContent = text;
  }

  function press(key) {
    var name = tiles[at].textContent;
    if (key === 'back') {
      if (!opened) return show('Already on the home screen.');
      opened = false;
      return show('Back to the home screen.');
    }
    if (opened) return show(name + ' is open. Press Back to leave it.');
    if (key === 'ok') {
      opened = true;
      openName.textContent = name;
      return show('Opened ' + name + '.');
    }
    var row = Math.floor(at / cols), col = at % cols;
    if (key === 'left' && col > 0) at--;
    else if (key === 'right' && col < cols - 1) at++;
    else if (key === 'up' && row > 0) at -= cols;
    else if (key === 'down' && at + cols < tiles.length) at += cols;
    show(tiles[at].textContent + ' selected.');
  }

  document.querySelectorAll('[data-key]').forEach(function (b) {
    b.addEventListener('click', function () { press(b.getAttribute('data-key')); });
  });

  // Arrow keys work while the pad has focus, so the page still scrolls normally elsewhere.
  var keys = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', Escape: 'back', Backspace: 'back' };
  document.querySelector('.pad-row').addEventListener('keydown', function (e) {
    if (keys[e.key]) { e.preventDefault(); press(keys[e.key]); }
  });
  show();
})();
