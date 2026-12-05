/* Window Manager: gestione finestre, Aero Peek, selezione desktop, Start Menu Win7, Flyout Tray, temi e lingua */
(function () {
  var App = window.REDINN = window.REDINN || {};
  var $, $$, el, safe, tr, fmt;

  var desk, wall, dock, snapEl, welcome, startMenu, startBtn, clockPop, trayPop, volPop, selBox, rofiPop, rofiSearch, rofiList;
  var wins = [];
  var dks = [];
  var Z = 10;
  var reduced = false;
  var isMobile = function () { return window.matchMedia('(max-width: 759px)').matches; };
  var fmtClock = null, fmtWin7Time = null, fmtWin7Date = null;
  var ctx = null;
  var peekRestore = [];
  var volLevel = 72, volMuted = false;

  var SIZES = {
    'w-term': [660, 420], 'w-proj': [840, 520], 'w-about': [650, 535], 'w-contact': [480, 380],
    'w-notepad': [520, 410], 'w-snake': [340, 495], 'w-pers': [600, 480], 'w-recycle': [520, 360], 'w-edit': [620, 560]
  };

  function normWall(n) { return App.WALLS[n] ? n : App.WALL_ALIAS[n]; }

  function updateAppIcons() {
    var deskIconsEl = $('#desk-icons');
    if (deskIconsEl) {
      $$('.d-ico', deskIconsEl).forEach(function (b) {
        var w = document.getElementById(b.dataset.for);
        if (w) $('.badge', b).innerHTML = App.iconFor(w.dataset.icon);
      });
    }
    wins.forEach(function (w) {
      var ico = $('.win-ico', w);
      if (ico) ico.innerHTML = App.iconFor(w.dataset.icon);
      var dk = App.dockFor(w);
      if (dk) $('.ico', dk).innerHTML = App.iconFor(w.dataset.icon);
    });
  }

  App.setWall = function (name, quiet) {
    name = normWall(name);
    if (!name) return;
    document.body.dataset.wall = name;
    $$('.sw').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.wall === name)); });
    safe(function () { localStorage.setItem('wall', name); });
    if (!quiet && !reduced) { wall.classList.remove('swap'); void wall.offsetWidth; wall.classList.add('swap'); }
    if (App.renderPersonalize) App.renderPersonalize();
  };

  App.os = 'linux';
  App.setOS = function (os, quiet) {
    if (os !== 'linux' && os !== 'win7') return;
    App.os = os;
    document.body.dataset.os = os;
    $$('#os-sw button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.os === os)); });
    $('#top-badge').textContent = os === 'win7' ? 'Aero 7' : 'GTK4';
    closeFlyouts();
    safe(function () { localStorage.setItem('os', os); });
    if (!quiet) {
      if (os === 'win7') App.setWall('aurora', quiet);
      else if (document.body.dataset.wall === 'aurora') App.setWall('forest', quiet);
    }
    updateAppIcons();
    App.applyStatic();
    if (App.renderContent) App.renderContent();
    if (App.updatePrompt) App.updatePrompt();
    clampWins();
  };

  App.toggleCRT = function (force) {
    var next = typeof force === 'boolean' ? force : !document.body.classList.contains('crt');
    document.body.classList.toggle('crt', next);
    safe(function () { localStorage.setItem('crt', next ? '1' : '0'); });
    if (App.renderPersonalize) App.renderPersonalize();
    return next;
  };

  App.dockFor = function (w) {
    return dks.filter(function (b) { return b.dataset.for === w.id; })[0];
  };

  function updateDockSize() {
    dock.style.setProperty('--n', dks.length);
  }

  App.addDockButton = function (w) {
    var existing = App.dockFor(w);
    if (existing) return existing;
    var b = el('button', 'dk'); b.type = 'button'; b.dataset.for = w.id;
    var ico = el('span', 'ico'); ico.style.background = w.dataset.ic; ico.innerHTML = App.iconFor(w.dataset.icon);
    var lbl = el('span', 'dk-lbl', '');
    b.appendChild(ico); b.appendChild(lbl);
    var tray = $('#win7-tray');
    if (tray) dock.insertBefore(b, tray); else dock.appendChild(b);
    dks.push(b);
    dks.forEach(function (btn, i) { btn.style.setProperty('--i', i); });
    updateDockSize();
    return b;
  };

  function removeDockButton(w) {
    var b = App.dockFor(w);
    if (!b) return;
    dks = dks.filter(function (x) { return x !== b; });
    App.dks = dks;
    b.remove();
    dks.forEach(function (btn, i) { btn.style.setProperty('--i', i); });
    updateDockSize();
  }

  function place(w) {
    if (isMobile() || w.dataset.placed) return;
    var dw = desk.clientWidth, dh = desk.clientHeight - (App.os === 'win7' ? 46 : 84);
    var s = SIZES[w.id] || [520, 400], ww = Math.min(s[0], dw - 24), hh = Math.min(s[1], dh - 12);
    var n = wins.filter(function (x) { return x !== w && !x.hidden; }).length % 5;
    var x = (dw - ww) / 2 + n * 26 - 30, y = (dh - hh) / 2 + n * 24 - 24;
    w.style.width = Math.round(ww) + 'px'; w.style.height = Math.round(hh) + 'px';
    w.style.left = Math.round(Math.max(0, Math.min(x, dw - ww))) + 'px';
    w.style.top = Math.round(Math.max(0, Math.min(y, dh - hh))) + 'px';
    w.dataset.placed = '1';
  }

  function centerWelcome() {
    if (!welcome || isMobile() || welcome.dataset.dragged) return;
    var dw = desk.clientWidth, dh = desk.clientHeight - (App.os === 'win7' ? 44 : 80);
    var ww = welcome.offsetWidth, wh = welcome.offsetHeight;
    if (!ww || !wh) return;
    welcome.classList.add('dragging');
    welcome.style.left = Math.round(Math.max(0, (dw - ww) / 2)) + 'px';
    welcome.style.top = Math.round(Math.max(8, (dh - wh) * 0.44)) + 'px';
    welcome.classList.add('moved');
    void welcome.offsetWidth;
    welcome.classList.remove('dragging');
  }

  function clampWins() {
    if (isMobile()) return;
    var dw = desk.clientWidth, dh = desk.clientHeight;
    wins.forEach(function (w) {
      if (!w.dataset.placed || w.hidden || w.classList.contains('max')) return;
      if (w.offsetLeft > dw - 100) w.style.left = Math.max(0, dw - 100) + 'px';
      if (w.offsetTop > dh - 100) w.style.top = Math.max(0, dh - 100) + 'px';
    });
    if (welcome && !welcome.classList.contains('away')) {
      if (!welcome.dataset.dragged) centerWelcome();
      else {
        if (welcome.offsetLeft > dw - 100) welcome.style.left = Math.max(0, dw - 100) + 'px';
        if (welcome.offsetTop > dh - 100) welcome.style.top = Math.max(0, dh - 100) + 'px';
      }
    }
  }

  App.sync = function () {
    var any = false;
    wins.forEach(function (w) { if (!w.hidden) any = true; });
    dks.forEach(function (b) {
      var w = document.getElementById(b.dataset.for);
      var open = Boolean(w && !w.hidden);
      b.classList.toggle('open', open);
      b.classList.toggle('active-win', Boolean(w && !w.hidden && w.classList.contains('focus')));
    });
    welcome.classList.toggle('away', any);
    if (any) dock.classList.remove('hint');
  };

  App.focusWin = function (w) {
    wins.forEach(function (x) { x.classList.remove('focus'); });
    w.classList.add('focus'); w.style.zIndex = ++Z; App.sync();
  };

  function animWin(w, dk, opening, done) {
    if (App.os === 'win7') {
      var frames = [
        { transform: 'scale(.94) translateY(8px)', opacity: 0 },
        { transform: 'none', opacity: 1 }
      ];
      if (!opening) frames.reverse();
      var a = w.animate(frames, { duration: 170, easing: 'cubic-bezier(.2,.8,.2,1)', fill: opening ? 'none' : 'forwards' });
      a.onfinish = function () { if (done) done(); a.cancel(); };
      return;
    }
    var r = w.getBoundingClientRect(), t = dk.getBoundingClientRect();
    var dx = (t.left + t.width / 2) - (r.left + r.width / 2), dy = (t.top + t.height / 2) - (r.top + r.height / 2);
    var lxFrames = [{ transform: 'none', opacity: 1 }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.08)', opacity: 0 }];
    if (opening) lxFrames.reverse();
    var la = w.animate(lxFrames, { duration: 230, easing: 'cubic-bezier(.4,0,.2,1)', fill: opening ? 'none' : 'forwards' });
    la.onfinish = function () { if (done) done(); la.cancel(); };
  }

  function bounce(dk) {
    if (!dk || reduced || App.os === 'win7') return;
    var i = $('.ico', dk); i.classList.remove('bounce'); void i.offsetWidth; i.classList.add('bounce');
    i.addEventListener('animationend', function () { i.classList.remove('bounce'); }, { once: true });
  }

  App.hideWin = function (w, removeTransient) {
    if (w.dataset.hiding) return;
    var dk = App.dockFor(w);
    var finish = function () {
      w.hidden = true; delete w.dataset.hiding; w.classList.remove('focus');
      if (removeTransient && w.dataset.transient === '1') removeDockButton(w);
      var top = null;
      wins.forEach(function (x) { if (!x.hidden && (!top || (+x.style.zIndex || 0) > (+top.style.zIndex || 0))) top = x; });
      if (top) App.focusWin(top); else App.sync();
    };
    if (reduced || isMobile() || !dk) { finish(); return; }
    w.dataset.hiding = '1';
    animWin(w, dk, false, finish);
  };

  App.showWin = function (w) {
    closeFlyouts();
    document.body.classList.remove('peek');
    peekRestore = [];
    if (w.dataset.transient === '1' && !App.dockFor(w)) {
      App.addDockButton(w);
      App.applyStatic();
    }
    var was = w.hidden;
    if (isMobile()) wins.forEach(function (x) { if (x !== w && !x.hidden) { x.hidden = true; x.classList.remove('focus'); } });
    if (was) place(w);
    w.hidden = false; App.focusWin(w);
    if (was) {
      var dk = App.dockFor(w);
      if (isMobile()) {
        if (!reduced) w.animate([{ transform: 'translateY(24px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 200, easing: 'cubic-bezier(.2,.8,.2,1)' });
      } else if (dk && !reduced) animWin(w, dk, true);
      bounce(dk);
    }
  };

  App.closeAll = function () {
    closeFlyouts();
    wins.forEach(function (w) {
      delete w.dataset.moved; delete w.dataset.snapped; delete w.dataset.placed;
      w.classList.remove('max');
      if (!w.hidden) App.hideWin(w, true);
    });
  };

  function toggleShowDesktop() {
    closeFlyouts();
    document.body.classList.remove('peek');
    var open = wins.filter(function (w) { return !w.hidden; });
    if (open.length) {
      peekRestore = open.slice();
      open.forEach(function (w) { App.hideWin(w, false); });
    } else if (peekRestore.length) {
      var list = peekRestore.slice(); peekRestore = [];
      list.forEach(function (w) { App.showWin(w); });
    }
  }

  function closeCtx() { if (ctx) { ctx.remove(); ctx = null; } }
  function closeStartMenu() {
    if (startMenu) startMenu.hidden = true;
    if (startBtn) startBtn.setAttribute('aria-expanded', 'false');
  }
  function closeRofi() {
    if (rofiPop) rofiPop.hidden = true;
    var act = $('#lx-act');
    if (act) act.setAttribute('aria-expanded', 'false');
  }
  function closeFlyouts() {
    closeStartMenu();
    closeRofi();
    if (clockPop) clockPop.hidden = true;
    if (trayPop) trayPop.hidden = true;
    if (volPop) volPop.hidden = true;
  }

  function renderRofi(query) {
    if (!rofiList) return;
    rofiList.textContent = '';
    var q = (query || '').trim().toLowerCase();
    var entries = App.DESK_APPS.map(function (app) {
      var w = document.getElementById(app.id);
      return {
        label: tr((App.os === 'linux' && app.lxKey) ? app.lxKey : app.key),
        cmd: app.id.replace('w-', ''),
        ic: w.dataset.ic,
        icon: w.dataset.icon,
        fn: function () { App.showWin(w); }
      };
    }).concat([
      {
        label: tr('smCloseAll'),
        cmd: 'desktop',
        ic: 'linear-gradient(145deg,#355442,#1f3c2d)',
        icon: 'proj',
        fn: function () {
          wins.forEach(function (w) { if (!w.hidden) App.hideWin(w, false); });
        }
      },
      {
        label: tr('smSwitchWin7'),
        cmd: 'win7',
        ic: 'linear-gradient(145deg,#31a8e0,#1b6fc2)',
        icon: 'pers',
        fn: function () { App.setOS('win7'); }
      },
      {
        label: tr('ctxCrt'),
        cmd: 'crt',
        ic: 'linear-gradient(145deg,#4f6d5a,#22382c)',
        icon: 'term',
        fn: function () { App.toggleCRT(); }
      }
    ]);
    entries.filter(function (it) {
      return !q || (it.label + ' ' + it.cmd).toLowerCase().indexOf(q) >= 0;
    }).forEach(function (it, idx) {
      var b = el('button', 'rofi-item' + (idx === 0 ? ' act' : ''));
      b.type = 'button'; b.setAttribute('role', 'option');
      var ico = el('span', 'rofi-ico'); ico.style.background = it.ic; ico.innerHTML = App.iconFor(it.icon);
      b.appendChild(ico);
      b.appendChild(el('span', 'rofi-name', it.label));
      b.appendChild(el('span', 'rofi-cmd', it.cmd));
      b.addEventListener('click', function () { closeRofi(); it.fn(); });
      rofiList.appendChild(b);
    });
  }

  function toggleRofi(force) {
    if (!rofiPop || App.os !== 'linux') return;
    var open = typeof force === 'boolean' ? force : rofiPop.hidden;
    closeFlyouts();
    if (open) {
      rofiPop.hidden = false;
      var act = $('#lx-act');
      if (act) act.setAttribute('aria-expanded', 'true');
      if (rofiSearch) {
        rofiSearch.value = '';
        rofiSearch.placeholder = tr('lxLauncherSearch');
        renderRofi('');
        setTimeout(function () { rofiSearch.focus(); }, 20);
      }
    }
  }

  function renderClockPop() {
    if (!clockPop) return;
    clockPop.textContent = '';
    var now = new Date();
    var y = now.getFullYear(), m = now.getMonth(), d = now.getDate();
    var head = el('div', 'cp-head');
    head.appendChild(el('b', null, tr('calMonths')[m] + ' ' + y));
    head.appendChild(el('span', null, now.toLocaleTimeString(tr('locale'), { hour: '2-digit', minute: '2-digit', second: '2-digit' })));
    clockPop.appendChild(head);

    var grid = el('div', 'cp-grid');
    tr('calDays').forEach(function (dn) { grid.appendChild(el('i', null, dn)); });
    var firstDay = (new Date(y, m, 1).getDay() + 6) % 7;
    var daysInMonth = new Date(y, m + 1, 0).getDate();
    for (var i = 0; i < firstDay; i++) grid.appendChild(el('span', 'empty', ''));
    for (var day = 1; day <= daysInMonth; day++) {
      grid.appendChild(el('span', day === d ? 'today' : '', String(day)));
    }
    clockPop.appendChild(grid);
  }

  function renderTrayPop() {
    if (!trayPop) return;
    trayPop.textContent = '';
    var b1 = el('button', null, tr('smSwitchLinux')); b1.type = 'button';
    b1.addEventListener('click', function () { App.setOS('linux'); });
    var b2 = el('button', null, tr('smCrt')); b2.type = 'button';
    b2.addEventListener('click', function () { App.toggleCRT(); closeFlyouts(); });
    var b3 = el('button', null, tr('dPers')); b3.type = 'button';
    b3.addEventListener('click', function () { App.showWin(document.getElementById('w-pers')); });
    var b4 = el('button', null, 'Gadget'); b4.type = 'button';
    b4.addEventListener('click', function () {
      var g = $('#gadget-clock'); if (g) g.hidden = !g.hidden;
      closeFlyouts();
    });
    trayPop.appendChild(b1); trayPop.appendChild(b2); trayPop.appendChild(b3); trayPop.appendChild(b4);
  }

  function renderVolPop() {
    if (!volPop) return;
    volPop.textContent = '';
    volPop.appendChild(el('div', 'vp-head', tr('trayVol')));
    var row = el('div', 'vp-row');
    var sl = el('input'); sl.type = 'range'; sl.min = 0; sl.max = 100; sl.value = volMuted ? 0 : volLevel;
    var num = el('span', 'vp-val', String(volMuted ? 0 : volLevel) + '%');
    sl.addEventListener('input', function () {
      volLevel = Number(sl.value); volMuted = volLevel === 0;
      num.textContent = sl.value + '%';
    });
    row.appendChild(sl); row.appendChild(num);
    volPop.appendChild(row);
    var mBtn = el('button', 'chip', tr('volMute') + (volMuted ? ' ✓' : '')); mBtn.type = 'button';
    mBtn.addEventListener('click', function () { volMuted = !volMuted; renderVolPop(); });
    volPop.appendChild(mBtn);
  }

  function populateStartList(query) {
    var list = $('#sm-list');
    if (!list) return;
    list.textContent = '';
    var q = (query || '').trim().toLowerCase();
    var items = App.DESK_APPS.map(function (app) {
      var w = document.getElementById(app.id);
      return { w: w, label: tr(app.key) };
    }).filter(function (it) {
      return !q || it.label.toLowerCase().indexOf(q) >= 0;
    });

    if (!items.length) {
      list.appendChild(el('div', 'sm-empty', tr('smNoMatch')));
      return;
    }
    items.forEach(function (it) {
      var b = el('button'); b.type = 'button';
      var dot = el('span', 'sm-dot'); dot.innerHTML = App.iconFor(it.w.dataset.icon);
      b.appendChild(dot);
      b.appendChild(el('span', null, it.label));
      b.addEventListener('click', function () { App.showWin(it.w); });
      list.appendChild(b);
    });
  }

  function renderStartMenu() {
    if (!startMenu) return;
    var left = $('#sm-left'), right = $('#sm-right');
    left.textContent = ''; right.textContent = '';

    var list = el('div', 'sm-list'); list.id = 'sm-list';
    left.appendChild(list);

    var sWrap = el('div', 'sm-search-wrap');
    var sInp = el('input', 'sm-search'); sInp.id = 'sm-search'; sInp.type = 'search';
    sInp.placeholder = tr('smSearch');
    sInp.addEventListener('input', function () { populateStartList(sInp.value); });
    sInp.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        var first = $('#sm-list button');
        if (first) first.click();
      }
    });
    sWrap.appendChild(sInp);
    left.appendChild(sWrap);
    populateStartList('');

    var u = el('div', 'sm-user');
    var ava = el('span', 'sm-ava', (App.ME.name || 'R').charAt(0).toUpperCase()); ava.id = 'sm-ava';
    var nm = el('span', null, App.ME.name || 'Redinn'); nm.id = 'sm-username';
    u.appendChild(ava); u.appendChild(nm);
    right.appendChild(u);

    [
      [tr('smDocuments'), function () { App.showWin(document.getElementById('w-about')); }],
      [tr('smProjects'), function () { App.showWin(document.getElementById('w-proj')); }],
      [tr('smContacts'), function () { App.showWin(document.getElementById('w-contact')); }],
      [tr('smControlPanel'), function () { App.showWin(document.getElementById('w-pers')); }],
      [tr('dRecycle'), function () { App.showWin(document.getElementById('w-recycle')); }]
    ].forEach(function (row) {
      var btn = el('button', null, row[0]); btn.type = 'button';
      btn.addEventListener('click', row[1]);
      right.appendChild(btn);
    });

    right.appendChild(el('hr', 'sm-sep'));

    var sw = el('button', null, tr('smSwitchLinux')); sw.type = 'button';
    sw.addEventListener('click', function () { App.setOS('linux'); });
    var crt = el('button', null, tr('smCrt')); crt.type = 'button';
    crt.addEventListener('click', function () { App.toggleCRT(); closeStartMenu(); });
    right.appendChild(sw); right.appendChild(crt);

    var foot = el('div', 'sm-foot');
    var rb = el('button', 'sm-boot', tr('smReboot')); rb.type = 'button';
    rb.addEventListener('click', function () { closeStartMenu(); if (App.runBoot) App.runBoot(true); });
    var bs = el('button', 'sm-boot sm-bsod', 'BSOD'); bs.type = 'button'; bs.title = 'Easter egg';
    bs.addEventListener('click', function () { closeStartMenu(); if (App.triggerPanic) App.triggerPanic(); });
    foot.appendChild(rb); foot.appendChild(bs);
    right.appendChild(foot);
  }

  function snapRect(z) {
    var dw = desk.clientWidth, h = desk.clientHeight - (App.os === 'win7' ? 40 : 80);
    if (z === 'left') return { x: 0, y: 0, w: Math.round(dw / 2 - 5), h: h };
    if (z === 'right') return { x: Math.round(dw / 2 + 5), y: 0, w: Math.round(dw / 2 - 5), h: h };
    return { x: 0, y: 0, w: dw, h: h };
  }

  function showSnap(z) {
    if (!z) { snapEl.style.opacity = 0; return; }
    var r = snapRect(z);
    snapEl.style.left = r.x + 'px'; snapEl.style.top = r.y + 'px'; snapEl.style.width = r.w + 'px'; snapEl.style.height = r.h + 'px';
    snapEl.style.opacity = 1;
  }

  function tick() {
    var now = new Date();
    if (fmtClock) $('#clock').textContent = fmtClock.format(now);
    var t7t = $('#tray-time'), t7d = $('#tray-date');
    if (t7t && fmtWin7Time) t7t.textContent = fmtWin7Time.format(now);
    if (t7d && fmtWin7Date) t7d.textContent = fmtWin7Date.format(now);
  }

  App.applyStatic = function () {
    $$('[data-i18n]').forEach(function (e) { e.textContent = tr(e.dataset.i18n); });
    $$('[data-i18n-aria]').forEach(function (e) { e.setAttribute('aria-label', tr(e.dataset.i18nAria)); });

    wins.forEach(function (w) {
      var dk = App.dockFor(w);
      var name = tr(w.dataset.dk);
      var titleKey = (App.os === 'win7' && w.dataset.t7) ? w.dataset.t7 : w.dataset.t;
      var titleEl = $('.title b', w);
      if (titleEl && titleKey) titleEl.textContent = tr(titleKey);
      if (dk) {
        dk.dataset.label = name; dk.setAttribute('aria-label', name);
        var lbl = $('.dk-lbl', dk); if (lbl) lbl.textContent = name;
      }
      w.setAttribute('aria-label', name);
    });

    var deskIconsEl = $('#desk-icons');
    App.DESK_APPS.forEach(function (app) {
      var b = deskIconsEl.querySelector('[data-for="' + app.id + '"]');
      if (b) b.lastChild.textContent = tr(app.key);
    });

    $$('.sw').forEach(function (b) {
      var n = App.WALLS[b.dataset.wall][App.lang];
      b.setAttribute('aria-label', fmt('ctxWall', n)); b.title = n;
    });
    $$('#lang button, #w-lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === App.lang)); });

    var trayLang = $('#tray-lang');
    if (trayLang) trayLang.textContent = App.lang.toUpperCase();
    var wOsBtn = $('#w-os-btn');
    if (wOsBtn) {
      if (App.os === 'win7') {
        wOsBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8l5 4-5 4"/><path d="M12 17h7"/></svg><span></span>';
        wOsBtn.lastChild.textContent = tr('smSwitchLinux');
      } else {
        wOsBtn.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="#f36538" d="M1 2.2l6-.9v6.2H1z"/><path fill="#84c441" d="M8 1.2L15 0v7.5H8z"/><path fill="#31a8e0" d="M1 8.5h6v6.2l-6-.8z"/><path fill="#f8c22c" d="M8 8.5h7V16l-7-1z"/></svg><span></span>';
        wOsBtn.lastChild.textContent = tr('smSwitchWin7');
      }
    }
    var trayHid = $('#tray-hidden'); if (trayHid) trayHid.title = tr('trayHidden');
    var trayNet = $('#tray-net'); if (trayNet) trayNet.title = tr('trayNet');
    var trayVol = $('#tray-vol'); if (trayVol) trayVol.title = tr('trayVol');
    $('#swatches').setAttribute('aria-label', tr('wallpaper'));
    if (startBtn) startBtn.setAttribute('aria-label', tr('smStart'));
    var peek = $('#tray-peek'); if (peek) { peek.setAttribute('aria-label', tr('smCloseAll')); peek.title = tr('smCloseAll'); }

    fmtClock = new Intl.DateTimeFormat(tr('locale'), { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
    fmtWin7Time = new Intl.DateTimeFormat(tr('locale'), { hour: '2-digit', minute: '2-digit' });
    fmtWin7Date = new Intl.DateTimeFormat(tr('locale'), { day: '2-digit', month: '2-digit', year: 'numeric' });
    function applyLinuxOverrides() {
      var act = $('#lx-act');
      if (act) {
        act.textContent = tr('lxActivities');
        act.setAttribute('aria-expanded', String(Boolean(rofiPop && !rofiPop.hidden)));
      }
      if (rofiSearch) rofiSearch.placeholder = tr('lxLauncherSearch');
      if (App.os !== 'linux') return;

      var appById = {};
      App.DESK_APPS.forEach(function (app) { appById[app.id] = app; });
      $$('#desk-icons .d-ico').forEach(function (b) {
        var app = appById[b.dataset.for];
        if (app && app.lxKey) b.lastChild.textContent = tr(app.lxKey);
      });
      dks.forEach(function (b) {
        var app = appById[b.dataset.for];
        if (!app || !app.lxKey) return;
        var label = tr(app.lxKey);
        b.dataset.label = label;
        b.setAttribute('aria-label', label);
        var lbl = $('.dk-lbl', b);
        if (lbl) lbl.textContent = label;
      });
      [
        ['eyebrow', 'lxEyebrow'],
        ['wP', 'lxWP'],
        ['wBtnProj', 'lxBtnProj'],
        ['wBtnAbout', 'lxBtnAbout'],
        ['wBtnTerm', 'lxBtnTerm'],
        ['wDown', 'lxDown']
      ].forEach(function (pair) {
        var node = $('.welcome [data-i18n="' + pair[0] + '"]');
        if (node) node.textContent = tr(pair[1]);
      });
      if (rofiPop && !rofiPop.hidden) renderRofi(rofiSearch ? rofiSearch.value : '');
    }

    applyLinuxOverrides();
    tick();
    renderStartMenu();
  };

  App.setLang = function (l, quiet) {
    if (!App.STR[l]) return;
    App.lang = l;
    document.documentElement.lang = l;
    if (!quiet) safe(function () { localStorage.setItem('lang', l); });
    App.applyStatic();
    App.renderContent();
    if (App.renderChips) App.renderChips();
    if (App.termWelcome) App.termWelcome();
    if (App.renderEditor) App.renderEditor();
    if (App.updateStatus) App.updateStatus();
  };

  App.initWM = function () {
    $ = App.$; $$ = App.$$; el = App.el; safe = App.safe; tr = App.tr; fmt = App.fmt;
    desk = $('#desk'); wall = $('#wall'); dock = $('#dock'); snapEl = $('#snap');
    welcome = $('#welcome'); startMenu = $('#start-menu'); startBtn = $('#start-btn');
    clockPop = $('#clock-pop'); trayPop = $('#tray-pop'); volPop = $('#vol-pop'); selBox = $('#sel-box');
    rofiPop = $('#rofi-pop'); rofiSearch = $('#rofi-search'); rofiList = $('#rofi-list');
    wins = $$('.win');
    App.wins = wins; App.dks = dks;
    reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    App.reduced = reduced; App.isMobile = isMobile;

    var sws = $('#swatches');
    Object.keys(App.WALLS).forEach(function (k) {
      var b = el('button', 'sw'); b.type = 'button'; b.dataset.wall = k; b.style.background = App.WALLS[k].sw;
      b.addEventListener('click', function () { App.setWall(k); });
      sws.appendChild(b);
    });

    if (!reduced) {
      document.addEventListener('pointermove', function (e) {
        if (e.pointerType === 'touch') return;
        wall.style.setProperty('--mx', ((e.clientX / window.innerWidth - .5) * 2).toFixed(3));
        wall.style.setProperty('--my', ((e.clientY / window.innerHeight - .5) * 2).toFixed(3));
      });
    }

    $$('.win > .title').forEach(function (t) {
      var w = t.parentNode;
      var ico = el('span', 'win-ico');
      ico.innerHTML = App.iconFor(w.dataset.icon);
      t.insertBefore(ico, t.firstChild);

      var l = el('span', 'lights');
      [['close', 'close'], ['min', 'min'], ['max', 'max']].forEach(function (a) {
        var b = el('button'); b.type = 'button'; b.dataset.act = a[0]; b.dataset.i18nAria = a[1];
        b.innerHTML = App.CAP_ICONS[a[0]];
        l.appendChild(b);
      });
      t.insertBefore(l, t.firstChild);
      w.appendChild(el('div', 'rz')).setAttribute('aria-hidden', 'true');
    });

    wins.forEach(function (w) { if (w.dataset.transient !== '1' && w.id !== 'w-edit') App.addDockButton(w); });

    dock.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch' || App.os === 'win7') return;
      var first = dks[0]; if (!first) return;
      var left = dock.getBoundingClientRect().left + 10;
      dks.forEach(function (b, i) {
        var c = left + i * 54 + 23;
        b.style.setProperty('--s', (1 + .45 * Math.max(0, 1 - Math.abs(e.clientX - c) / 110)).toFixed(3));
      });
    });
    dock.addEventListener('pointerleave', function () { dks.forEach(function (b) { b.style.setProperty('--s', 1); }); });

    dock.addEventListener('click', function (e) {
      var b = e.target.closest('.dk'); if (!b) return;
      var w = document.getElementById(b.dataset.for);
      if (w.hidden) App.showWin(w);
      else if (isMobile() || w.classList.contains('focus')) App.hideWin(w, false);
      else App.focusWin(w);
    });

    if (startBtn) {
      startBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var wasOpen = !startMenu.hidden;
        closeFlyouts();
        if (!wasOpen) {
          startMenu.hidden = false;
          startBtn.setAttribute('aria-expanded', 'true');
          var s = $('#sm-search');
          if (s) { s.value = ''; populateStartList(''); if (!isMobile()) setTimeout(function () { s.focus(); }, 20); }
        }
      });
    }

    var trayHid = $('#tray-hidden');
    if (trayHid) {
      trayHid.addEventListener('click', function (e) {
        e.stopPropagation();
        var wasOpen = !trayPop.hidden;
        closeFlyouts();
        if (!wasOpen) { renderTrayPop(); trayPop.hidden = false; }
      });
    }

    var trayVol = $('#tray-vol');
    if (trayVol) {
      trayVol.addEventListener('click', function (e) {
        e.stopPropagation();
        var wasOpen = !volPop.hidden;
        closeFlyouts();
        if (!wasOpen) { renderVolPop(); volPop.hidden = false; }
      });
    }

    var trayNet = $('#tray-net');
    if (trayNet) trayNet.addEventListener('click', function () { App.showWin(document.getElementById('w-contact')); });

    var trayLang = $('#tray-lang');
    if (trayLang) trayLang.addEventListener('click', function () { App.setLang(App.lang === 'en' ? 'it' : 'en'); });

    var trayClock = $('#tray-clock');
    if (trayClock) {
      trayClock.addEventListener('click', function (e) {
        e.stopPropagation();
        var wasOpen = !clockPop.hidden;
        closeFlyouts();
        if (!wasOpen) { renderClockPop(); clockPop.hidden = false; }
      });
    }

    var peek = $('#tray-peek');
    if (peek) {
      peek.addEventListener('click', toggleShowDesktop);
      peek.addEventListener('pointerenter', function (e) {
        if (e.pointerType !== 'touch' && App.os === 'win7' && wins.some(function (w) { return !w.hidden; })) {
          document.body.classList.add('peek');
        }
      });
      peek.addEventListener('pointerleave', function () { document.body.classList.remove('peek'); });
    }

    desk.addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]'); if (!b) return;
      var w = b.closest('.win'), act = b.dataset.act;
      if (act === 'close') App.hideWin(w, true);
      else if (act === 'min') App.hideWin(w, false);
      else if (act === 'max') { w.classList.toggle('max'); App.focusWin(w); }
    });

    desk.addEventListener('dblclick', function (e) {
      var t = e.target.closest('.title');
      if (!t || e.target.closest('button') || isMobile()) return;
      var w = t.closest('.win'); w.classList.toggle('max'); App.focusWin(w);
    });

    desk.addEventListener('pointerdown', function (e) {
      if (isMobile()) return;
      if (!e.target.closest('.d-ico')) {
        $$('.d-ico.selected').forEach(function (x) { x.classList.remove('selected'); });
      }
      if (e.button === 0 && !e.target.closest('.win, .dock, .ctx, .start-menu, .clock-pop, .tray-pop, .vol-pop, .welcome, .d-ico, .gadget-clock, .linux-conky, .rofi-pop')) {
        e.preventDefault();
        var dr = desk.getBoundingClientRect();
        var sx = e.clientX - dr.left, sy = e.clientY - dr.top;
        selBox.hidden = false;
        selBox.style.left = sx + 'px'; selBox.style.top = sy + 'px';
        selBox.style.width = '0px'; selBox.style.height = '0px';
        var smv = function (ev) {
          var cx = Math.max(0, Math.min(ev.clientX - dr.left, dr.width));
          var cy = Math.max(0, Math.min(ev.clientY - dr.top, dr.height));
          var bx = Math.min(sx, cx), by = Math.min(sy, cy);
          var bw = Math.abs(cx - sx), bh = Math.abs(cy - sy);
          selBox.style.left = bx + 'px'; selBox.style.top = by + 'px';
          selBox.style.width = bw + 'px'; selBox.style.height = bh + 'px';
          if (bw > 6 || bh > 6) {
            var sRect = { left: dr.left + bx, top: dr.top + by, right: dr.left + bx + bw, bottom: dr.top + by + bh };
            $$('.d-ico').forEach(function (ic) {
              var ir = ic.getBoundingClientRect();
              var hit = !(ir.right < sRect.left || ir.left > sRect.right || ir.bottom < sRect.top || ir.top > sRect.bottom);
              ic.classList.toggle('selected', hit);
            });
          }
        };
        var sup = function () {
          selBox.hidden = true;
          document.removeEventListener('pointermove', smv);
          document.removeEventListener('pointerup', sup);
          document.removeEventListener('pointercancel', sup);
        };
        document.addEventListener('pointermove', smv);
        document.addEventListener('pointerup', sup);
        document.addEventListener('pointercancel', sup);
        return;
      }

      var wb = e.target.closest('.welcome');
      if (wb && e.button === 0 && !e.target.closest('button, a, input, select, textarea')) {
        e.preventDefault();
        var wd = desk.getBoundingClientRect(), wr = welcome.getBoundingClientRect();
        welcome.classList.add('dragging');
        if (!welcome.classList.contains('moved')) {
          welcome.style.left = Math.round(wr.left - wd.left) + 'px';
          welcome.style.top = Math.round(wr.top - wd.top) + 'px';
          welcome.classList.add('moved');
          void welcome.offsetWidth;
        }
        var wox = e.clientX - wr.left, woy = e.clientY - wr.top, ww0 = wr.width;
        var wBar = $('.w-bar', welcome);
        if (wBar) wBar.classList.add('drag');
        var wmv = function (ev) {
          var px = ev.clientX - wd.left, py = ev.clientY - wd.top;
          welcome.style.left = Math.max(80 - ww0, Math.min(wd.width - 80, px - wox)) + 'px';
          welcome.style.top = Math.max(0, Math.min(wd.height - 100, py - woy)) + 'px';
          welcome.dataset.dragged = '1';
        };
        var wup = function () {
          document.removeEventListener('pointermove', wmv);
          document.removeEventListener('pointerup', wup);
          document.removeEventListener('pointercancel', wup);
          if (wBar) wBar.classList.remove('drag');
          welcome.classList.remove('dragging');
        };
        document.addEventListener('pointermove', wmv);
        document.addEventListener('pointerup', wup);
        document.addEventListener('pointercancel', wup);
        return;
      }

      var w = e.target.closest('.win'); if (!w) return;
      if (!w.classList.contains('focus')) App.focusWin(w);
      if (w.classList.contains('max')) return;
      var d = desk.getBoundingClientRect();

      var rz = e.target.closest('.rz');
      if (rz) {
        var sw = w.offsetWidth, sh = w.offsetHeight, rx = e.clientX, ry = e.clientY;
        safe(function () { rz.setPointerCapture(e.pointerId); });
        var rmv = function (ev) {
          w.style.width = Math.max(260, Math.min(sw + ev.clientX - rx, d.width - w.offsetLeft)) + 'px';
          w.style.height = Math.max(160, Math.min(sh + ev.clientY - ry, d.height - w.offsetTop)) + 'px';
          w.dataset.moved = '1'; delete w.dataset.snapped;
        };
        var rup = function () { rz.removeEventListener('pointermove', rmv); rz.removeEventListener('pointerup', rup); rz.removeEventListener('pointercancel', rup); };
        rz.addEventListener('pointermove', rmv); rz.addEventListener('pointerup', rup); rz.addEventListener('pointercancel', rup);
        return;
      }

      var t = e.target.closest('.title');
      if (!t || e.target.closest('button')) return;
      var r = w.getBoundingClientRect();
      var ww = r.width, ox = e.clientX - r.left, oy = e.clientY - r.top;
      if (w.dataset.snapped) {
        var pw = +w.dataset.pw, ph = +w.dataset.ph;
        ox = (ox / r.width) * pw; ww = pw;
        w.style.width = pw + 'px'; w.style.height = ph + 'px';
        delete w.dataset.snapped;
      }
      safe(function () { t.setPointerCapture(e.pointerId); });
      t.classList.add('drag');
      var zone = null;
      var mv = function (ev) {
        var px = ev.clientX - d.left, py = ev.clientY - d.top;
        w.style.left = Math.max(80 - ww, Math.min(d.width - 80, px - ox)) + 'px';
        w.style.top = Math.max(0, Math.min(d.height - 100, py - oy)) + 'px';
        w.dataset.moved = '1';
        zone = py < 8 ? 'max' : (px < 10 ? 'left' : (px > d.width - 10 ? 'right' : null));
        showSnap(zone);
      };
      var up = function () {
        t.removeEventListener('pointermove', mv); t.removeEventListener('pointerup', up); t.removeEventListener('pointercancel', up);
        t.classList.remove('drag'); showSnap(null);
        if (zone === 'max') w.classList.add('max');
        else if (zone) {
          var sr = snapRect(zone);
          w.dataset.pw = Math.round(w.offsetWidth); w.dataset.ph = Math.round(w.offsetHeight); w.dataset.snapped = '1';
          w.style.left = sr.x + 'px'; w.style.top = sr.y + 'px'; w.style.width = sr.w + 'px'; w.style.height = sr.h + 'px';
        }
      };
      t.addEventListener('pointermove', mv); t.addEventListener('pointerup', up); t.addEventListener('pointercancel', up);
    });

    window.addEventListener('resize', function () {
      if (isMobile()) {
        var open = wins.filter(function (x) { return !x.hidden; });
        if (open.length > 1) {
          var keep = open.filter(function (x) { return x.classList.contains('focus'); })[0] || open[open.length - 1];
          open.forEach(function (x) { if (x !== keep) { x.hidden = true; x.classList.remove('focus'); } });
        }
      }
      clampWins(); App.sync();
    });

    desk.addEventListener('contextmenu', function (e) {
      if (isMobile() || e.target.closest('.win, .dock, .ctx, .start-menu, .clock-pop, .tray-pop, .vol-pop, .rofi-pop, .linux-conky')) return;
      e.preventDefault(); closeCtx(); closeFlyouts();
      ctx = el('div', 'ctx'); ctx.setAttribute('role', 'menu');
      function item(label, fn) {
        var b = el('button', null, label); b.type = 'button'; b.setAttribute('role', 'menuitem');
        b.addEventListener('click', function () { closeCtx(); fn(); });
        ctx.appendChild(b);
      }
      item(tr('ctxTerm'), function () { App.showWin(document.getElementById('w-term')); });
      item(tr('ctxNotepad'), function () { App.showWin(document.getElementById('w-notepad')); });
      item(tr('ctxSnake'), function () { App.showWin(document.getElementById('w-snake')); });
      item(tr('ctxClose'), App.closeAll);
      ctx.appendChild(el('hr'));
      item(tr('ctxPers'), function () { App.showWin(document.getElementById('w-pers')); });
      item(fmt('ctxOs', App.os === 'linux' ? tr('osWin7') : tr('osLinux')), function () { App.setOS(App.os === 'linux' ? 'win7' : 'linux'); });
      item(tr('ctxCrt'), function () { App.toggleCRT(); });
      ctx.appendChild(el('hr'));
      Object.keys(App.WALLS).forEach(function (k) { item(fmt('ctxWall', App.WALLS[k][App.lang]), function () { App.setWall(k); }); });
      desk.appendChild(ctx);
      var d = desk.getBoundingClientRect();
      ctx.style.left = Math.max(4, Math.min(e.clientX - d.left, d.width - ctx.offsetWidth - 8)) + 'px';
      ctx.style.top = Math.max(4, Math.min(e.clientY - d.top, d.height - ctx.offsetHeight - 8)) + 'px';
    });

    document.addEventListener('pointerdown', function (e) {
      if (ctx && !e.target.closest('.ctx')) closeCtx();
      if (!e.target.closest('.start-menu, .start-btn, .clock-pop, #tray-clock, .tray-pop, #tray-hidden, .vol-pop, #tray-vol, .rofi-box, #lx-act')) closeFlyouts();
    });
    document.addEventListener('keydown', function (e) {
      if (e.altKey && e.code === 'Space' && App.os === 'linux') {
        e.preventDefault(); toggleRofi(); return;
      }
      if (e.key !== 'Escape') return;
      if (ctx) { closeCtx(); return; }
      if ((startMenu && !startMenu.hidden) || (rofiPop && !rofiPop.hidden) || (clockPop && !clockPop.hidden) || (trayPop && !trayPop.hidden) || (volPop && !volPop.hidden)) {
        closeFlyouts(); return;
      }
      var fw = $('.win.focus');
      if (fw && !fw.hidden) App.hideWin(fw, false);
    });

    var lxAct = $('#lx-act');
    if (lxAct) lxAct.addEventListener('click', function (e) { e.stopPropagation(); toggleRofi(); });
    if (rofiPop) rofiPop.addEventListener('click', function (e) { if (e.target === rofiPop) closeRofi(); });
    if (rofiSearch) {
      rofiSearch.addEventListener('input', function () { renderRofi(rofiSearch.value); });
      rofiSearch.addEventListener('keydown', function (e) {
        var items = $$('.rofi-item', rofiList);
        if (!items.length) return;
        var cur = items.indexOf($('.rofi-item.act', rofiList));
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          var next = e.key === 'ArrowDown' ? (cur + 1) % items.length : (cur <= 0 ? items.length - 1 : cur - 1);
          items.forEach(function (x, i) { x.classList.toggle('act', i === next); });
          items[next].scrollIntoView({ block: 'nearest' });
        } else if (e.key === 'Enter') {
          e.preventDefault();
          (items[cur >= 0 ? cur : 0]).click();
        }
      });
    }
    var lxWs = $('#lx-ws');
    if (lxWs) {
      lxWs.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        $$('#lx-ws button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        var ws = b.dataset.ws;
        if (ws === '1') {
          wins.forEach(function (w) { if (!w.hidden) App.hideWin(w, false); });
        } else if (ws === '2') {
          App.showWin(document.getElementById('w-proj'));
        } else if (ws === '3') {
          App.showWin(document.getElementById('w-term'));
        }
      });
    }

    $('#lang').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (b) App.setLang(b.dataset.lang);
    });
    var wLang = $('#w-lang');
    if (wLang) wLang.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (b) App.setLang(b.dataset.lang);
    });
    $('#os-sw').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (b) App.setOS(b.dataset.os);
    });
    $$('[data-open]', welcome).forEach(function (b) {
      b.addEventListener('click', function () { App.showWin(document.getElementById(b.dataset.open)); });
    });
    var wOsBtn = $('#w-os-btn');
    if (wOsBtn) {
      wOsBtn.addEventListener('click', function () {
        App.setOS(App.os === 'win7' ? 'linux' : 'win7');
      });
    }

    setInterval(tick, 20000);
    App.centerWelcome = centerWelcome;
  };
})();
