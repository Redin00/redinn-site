/* Entrypoint: avvio moduli, boot animation (Starting Windows / Linux) e Konami/Brand Easter Eggs */
(function () {
  var App = window.REDINN = window.REDINN || {};
  var $, el, safe, tr;

  App.runBoot = function (force) {
    var boot = $('#boot');
    if (!boot) {
      boot = el('div', 'boot'); boot.id = 'boot'; boot.setAttribute('role', 'presentation');
      boot.innerHTML =
        '<div class="boot-in">' +
        '<div class="boot-win-orb" id="boot-win-orb" aria-hidden="true">' +
        '<svg viewBox="0 0 80 80">' +
        '<path fill="#f36538" d="M16 24c7-4 15-4 21 0l-4 14c-6-3-14-3-21 0z"/>' +
        '<path fill="#84c441" d="M41 24c7 4 15 4 22 0l-4 14c-7 4-15 4-22 0z"/>' +
        '<path fill="#31a8e0" d="M11 42c7-3 15-3 21 0l-4 14c-6-3-14-3-21 0z"/>' +
        '<path fill="#f8c22c" d="M36 42c7 4 15 4 22 0l-4 14c-7 4-15 4-22 0z"/>' +
        '</svg></div>' +
        '<div class="btitle" id="boot-title" aria-hidden="true"></div>' +
        '<div class="blog" id="boot-log" aria-hidden="true"></div>' +
        '<div class="bbar" aria-hidden="true"><i id="boot-bar"></i></div>' +
        '<div class="bskip"></div>' +
        '</div>';
      document.body.appendChild(boot);
    }
    var bootTitle = $('#boot-title'), bootLog = $('#boot-log'), bootBar = $('#boot-bar'), skip = $('.bskip', boot);
    var isWin = App.os === 'win7';
    boot.classList.toggle('win-boot', isWin);
    bootTitle.textContent = isWin ? tr('bootWinTitle') : (App.ME.name || 'Redinn');
    skip.textContent = tr('skip');
    bootLog.textContent = ''; bootBar.style.width = '0%';
    boot.classList.remove('out', 'show-title');

    var bootDone = false;
    function endBoot() {
      if (bootDone) return;
      bootDone = true;
      document.removeEventListener('pointerdown', endBoot);
      document.removeEventListener('keydown', endBoot);
      document.body.classList.add('ready');
      boot.classList.add('out');
      setTimeout(function () { if (boot.parentNode) boot.remove(); }, 750);
    }

    if (App.reduced && !force) {
      endBoot();
      return;
    }

    if (isWin) {
      boot.classList.add('show-title');
      bootLog.textContent = tr('bootWinSub');
      setTimeout(endBoot, 1650);
    } else {
      var BOOT = tr('boot'), STEP = 270;
      BOOT.forEach(function (t, i) {
        setTimeout(function () {
          if (bootDone) return;
          var l = el('div', 'bl');
          l.appendChild(el('span', 'ok', '[  OK  ]'));
          l.appendChild(document.createTextNode(' ' + t));
          bootLog.appendChild(l);
          bootBar.style.width = Math.round(((i + 1) / BOOT.length) * 100) + '%';
        }, 180 + i * STEP);
      });
      setTimeout(function () { if (!bootDone) boot.classList.add('show-title'); }, 180 + BOOT.length * STEP);
      setTimeout(endBoot, 180 + BOOT.length * STEP + 900);
    }

    setTimeout(function () {
      if (bootDone) return;
      document.addEventListener('pointerdown', endBoot);
      document.addEventListener('keydown', endBoot);
    }, 120);
  };

  function initEasterEggs() {
    var seq = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    var idx = 0;
    document.addEventListener('keydown', function (e) {
      var k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (k === seq[idx]) {
        idx++;
        if (idx === seq.length) {
          idx = 0;
          App.toggleCRT();
          App.showWin(document.getElementById('w-term'));
          App.printNote(tr('konamiMsg'));
        }
      } else {
        idx = k === seq[0] ? 1 : 0;
      }
    });

    var clicks = 0, timer = null;
    $('#brand').addEventListener('click', function () {
      clicks++;
      clearTimeout(timer);
      timer = setTimeout(function () { clicks = 0; }, 1400);
      if (clicks >= 5) {
        clicks = 0;
        var on = App.toggleCRT();
        App.showWin(document.getElementById('w-term'));
        App.printNote(tr(on ? 'crtOn' : 'crtOff'));
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    $ = App.$; el = App.el; safe = App.safe; tr = App.tr;

    App.initWM();
    App.initDesktopIcons();
    App.initTerminal();
    App.initApps();
    App.initEditor();

    var storedLang = safe(function () { return localStorage.getItem('lang'); });
    var navLang = ((navigator.languages && navigator.languages[0]) || navigator.language || navigator.userLanguage || 'en').toLowerCase();
    var savedLang = (storedLang === 'it' || storedLang === 'en') ? storedLang : (navLang.indexOf('it') === 0 ? 'it' : 'en');
    var savedOS = safe(function () { return localStorage.getItem('os'); }) || 'linux';
    if (savedOS !== 'linux' && savedOS !== 'win7') savedOS = 'linux';
    var savedWall = safe(function () { return localStorage.getItem('wall'); }) || (savedOS === 'win7' ? 'aurora' : 'forest');
    var savedCRT = safe(function () { return localStorage.getItem('crt'); }) === '1';

    if (savedCRT) App.toggleCRT(true);
    App.setOS(savedOS, true);
    App.setLang(savedLang, true);
    App.setWall(savedWall, true);
    App.sync();
    App.loadContent();
    App.detectEditor();
    initEasterEggs();
    App.runBoot(false);
  });
})();
