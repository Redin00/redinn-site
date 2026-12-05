/* Mini-app interattive: Blocco note, Snake, Personalizza, Cestino, Gadget Orologio e Conky */
(function () {
  var App = window.REDINN = window.REDINN || {};
  var $, el, safe, tr, pick;

  /* ---------- BLOC NOTES ---------- */
  var NOTE_KEY = 'redinn-notepad';
  var npArea, npStatus;

  function updateNpStats() {
    if (!npArea || !npStatus) return;
    var val = npArea.value;
    var linesCount = val ? val.split('\n').length : 0;
    npStatus.textContent = tr('npStats').replace('{0}', linesCount).replace('{1}', val.length);
  }

  App.renderNotepad = function () {
    if (!npArea) return;
    npArea.placeholder = tr('npPlaceholder');
    $('#np-load').textContent = tr('npFileLoad');
    $('#np-copy').textContent = tr('npCopy');
    $('#np-save').textContent = tr('npDownload');
    $('#np-clear').textContent = tr('npClear');
    updateNpStats();
  };

  function initNotepad() {
    npArea = $('#np-area'); npStatus = $('#np-status');
    var saved = safe(function () { return localStorage.getItem(NOTE_KEY); });
    if (saved !== null) npArea.value = saved;

    npArea.addEventListener('input', function () {
      safe(function () { localStorage.setItem(NOTE_KEY, npArea.value); });
      updateNpStats();
    });

    $('#np-load').addEventListener('click', function () {
      var ME = App.ME;
      npArea.value =
        ME.name + ' — ' + pick(ME.role) + ' (' + pick(ME.place) + ')\n' +
        'Stack: ' + ME.stack.join(', ') + '\n\n' +
        pick(ME.bio).join('\n\n') + '\n\n' +
        'Email: ' + ME.email + '\nGitHub: ' + ME.github;
      safe(function () { localStorage.setItem(NOTE_KEY, npArea.value); });
      updateNpStats();
    });

    $('#np-clear').addEventListener('click', function () {
      npArea.value = '';
      safe(function () { localStorage.removeItem(NOTE_KEY); });
      updateNpStats();
    });

    $('#np-copy').addEventListener('click', function () {
      var btn = $('#np-copy');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(npArea.value).then(function () {
          btn.textContent = tr('npCopied');
          setTimeout(function () { btn.textContent = tr('npCopy'); }, 1400);
        });
      }
    });

    $('#np-save').addEventListener('click', function () {
      try {
        var url = URL.createObjectURL(new Blob([npArea.value], { type: 'text/plain;charset=utf-8' }));
        var a = document.createElement('a'); a.href = url; a.download = 'notes.txt';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      } catch (e) {}
    });
  }

  /* ---------- SNAKE ---------- */
  var SN_GRID = 14, SN_CELL = 20, SN_BEST_KEY = 'redinn_snake_best';
  var snSnake = [], snDir = { x: 1, y: 0 }, snNext = { x: 1, y: 0 }, snFood = { x: 10, y: 7 };
  var snScore = 0, snBest = 0, snOver = false, snStarted = false, snTimer = null;

  function snStop() {
    if (snTimer) { clearInterval(snTimer); snTimer = null; }
  }

  function snSpawnFood() {
    var free = [];
    for (var y = 0; y < SN_GRID; y++) {
      for (var x = 0; x < SN_GRID; x++) {
        if (!snSnake.some(function (s) { return s.x === x && s.y === y; })) free.push({ x: x, y: y });
      }
    }
    snFood = free.length ? free[Math.floor(Math.random() * free.length)] : { x: 0, y: 0 };
  }

  function snHud() {
    var sc = $('#sn-score'), bs = $('#sn-best'), msg = $('#sn-msg');
    if (sc) sc.textContent = String(snScore);
    if (bs) bs.textContent = String(snBest);
    if (msg) msg.textContent = snOver ? tr('snOver') : (snStarted ? '' : tr('snReady'));
  }

  function snDraw() {
    var cv = $('#sn-board');
    if (!cv || !cv.getContext) return;
    var ctx = cv.getContext('2d');
    ctx.fillStyle = '#0a1f16';
    ctx.fillRect(0, 0, cv.width, cv.height);

    ctx.strokeStyle = 'rgba(117, 223, 168, 0.08)';
    ctx.lineWidth = 1;
    for (var i = 1; i < SN_GRID; i++) {
      var p = i * SN_CELL + 0.5;
      ctx.beginPath(); ctx.moveTo(p, 0); ctx.lineTo(p, cv.height); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, p); ctx.lineTo(cv.width, p); ctx.stroke();
    }

    ctx.fillStyle = '#ff6259';
    ctx.beginPath();
    ctx.arc(snFood.x * SN_CELL + SN_CELL / 2, snFood.y * SN_CELL + SN_CELL / 2, SN_CELL * 0.34, 0, Math.PI * 2);
    ctx.fill();

    snSnake.forEach(function (seg, idx) {
      ctx.fillStyle = idx === 0 ? '#b5e662' : '#43b874';
      var pad = idx === 0 ? 1.5 : 2.5;
      var x = seg.x * SN_CELL + pad, y = seg.y * SN_CELL + pad, w = SN_CELL - pad * 2;
      if (ctx.roundRect) {
        ctx.beginPath(); ctx.roundRect(x, y, w, w, 4); ctx.fill();
      } else {
        ctx.fillRect(x, y, w, w);
      }
    });
  }

  function snStep() {
    var win = document.getElementById('w-snake');
    if (snOver || !snStarted || !win || win.hidden) return;
    snDir = snNext;
    var head = { x: snSnake[0].x + snDir.x, y: snSnake[0].y + snDir.y };
    if (head.x < 0 || head.x >= SN_GRID || head.y < 0 || head.y >= SN_GRID ||
        snSnake.some(function (s) { return s.x === head.x && s.y === head.y; })) {
      snOver = true; snStop(); snHud(); snDraw();
      return;
    }
    snSnake.unshift(head);
    if (head.x === snFood.x && head.y === snFood.y) {
      snScore += 10;
      if (snScore > snBest) {
        snBest = snScore;
        safe(function () { localStorage.setItem(SN_BEST_KEY, String(snBest)); });
      }
      snSpawnFood();
    } else {
      snSnake.pop();
    }
    snHud();
    snDraw();
  }

  function snSetDir(d) {
    var map = { U: { x: 0, y: -1 }, D: { x: 0, y: 1 }, L: { x: -1, y: 0 }, R: { x: 1, y: 0 } };
    var v = map[d];
    if (!v || snOver) return;
    if (snStarted && v.x === -snDir.x && v.y === -snDir.y) return;
    if (!snStarted) {
      if (v.x === -1 && v.y === 0) return;
      snStarted = true;
      snTimer = setInterval(snStep, 130);
    }
    snNext = v;
    snHud();
  }

  function snReset() {
    snStop();
    snSnake = [{ x: 5, y: 7 }, { x: 4, y: 7 }, { x: 3, y: 7 }];
    snDir = { x: 1, y: 0 }; snNext = { x: 1, y: 0 };
    snScore = 0; snOver = false; snStarted = false;
    snSpawnFood();
    snHud();
    snDraw();
  }

  App.renderSnake = function () {
    if (!$('#sn-new')) return;
    $('#sn-new').textContent = tr('snNew');
    var sl = $('#sn-score-lbl'), bl = $('#sn-best-lbl');
    if (sl) sl.textContent = tr('snScore');
    if (bl) bl.textContent = tr('snBest');
    snHud();
  };

  function initSnake() {
    snBest = Number(safe(function () { return localStorage.getItem(SN_BEST_KEY); }) || 0) || 0;
    var rst = $('#sn-new');
    if (rst) rst.addEventListener('click', snReset);

    App.$$('.sn-dpad button').forEach(function (b) {
      b.addEventListener('click', function () { snSetDir(b.dataset.dir); });
    });

    var cv = $('#sn-board'), sx = 0, sy = 0;
    if (cv) {
      cv.addEventListener('pointerdown', function (e) { sx = e.clientX; sy = e.clientY; });
      cv.addEventListener('pointerup', function (e) {
        var dx = e.clientX - sx, dy = e.clientY - sy;
        if (Math.abs(dx) < 18 && Math.abs(dy) < 18) return;
        if (Math.abs(dx) > Math.abs(dy)) snSetDir(dx > 0 ? 'R' : 'L');
        else snSetDir(dy > 0 ? 'D' : 'U');
      });
    }

    document.addEventListener('keydown', function (e) {
      var win = document.getElementById('w-snake');
      if (!win || win.hidden || !win.classList.contains('focus')) return;
      var k = e.key.toLowerCase();
      var d = k === 'arrowup' || k === 'w' ? 'U' : k === 'arrowdown' || k === 's' ? 'D' :
              k === 'arrowleft' || k === 'a' ? 'L' : k === 'arrowright' || k === 'd' ? 'R' : null;
      if (d) { e.preventDefault(); snSetDir(d); }
    });
    snReset();
  }

  /* ---------- RECYCLE BIN ---------- */
  var binCleared = false;
  App.renderRecycle = function () {
    var rb = $('#recycle-body');
    if (!rb) return;
    rb.textContent = '';
    var bar = el('div', 'bin-bar');
    var btn = el('button', 'act-btn sec', tr('binEmptyBtn')); btn.type = 'button';
    btn.disabled = binCleared;
    var msg = el('span', 'bin-msg', binCleared ? tr('binIsEmpty') : '');
    btn.addEventListener('click', function () {
      binCleared = true;
      App.renderRecycle();
      var m = $('.bin-msg', rb);
      if (m) m.textContent = tr('binRestoreMsg');
    });
    bar.appendChild(btn); bar.appendChild(msg);
    rb.appendChild(bar);

    if (binCleared) {
      rb.appendChild(el('p', 'ed-hint', tr('binIsEmpty')));
      return;
    }

    var tbl = el('table', 'bin-tbl');
    var thead = el('thead');
    var hr = el('tr');
    [tr('binColName'), tr('binColSize'), tr('binColDate')].forEach(function (h) { hr.appendChild(el('th', null, h)); });
    thead.appendChild(hr); tbl.appendChild(thead);
    var tbody = el('tbody');
    App.TRASH_ITEMS.forEach(function (it) {
      var r = el('tr'); r.title = pick(it.note);
      r.appendChild(el('td', null, '📄 ' + it.name));
      r.appendChild(el('td', null, it.size));
      r.appendChild(el('td', null, it.date));
      tbody.appendChild(r);
    });
    tbl.appendChild(tbody);
    rb.appendChild(tbl);
  };

  /* ---------- PERSONALIZE CONTROL PANEL ---------- */
  App.renderPersonalize = function () {
    var pb = $('#pers-body');
    if (!pb) return;
    pb.textContent = '';

    var s1 = el('div', 'ps-sec');
    s1.appendChild(el('h3', 'sec-lbl', tr('psStyle')));
    var osGrid = el('div', 'ps-os-grid');
    [
      { id: 'win7', title: 'Windows 7 Aero', desc: tr('psWin7Desc'), cls: 'prev-w7' },
      { id: 'linux', title: 'Linux GNOME / GTK4', desc: tr('psLinuxDesc'), cls: 'prev-lx' }
    ].forEach(function (item) {
      var card = el('button', 'ps-os-card'); card.type = 'button';
      card.setAttribute('aria-pressed', String(App.os === item.id));
      var prev = el('div', 'ps-prev ' + item.cls);
      prev.innerHTML = '<i></i><span></span>';
      card.appendChild(prev);
      card.appendChild(el('b', null, item.title));
      card.appendChild(el('small', null, item.desc));
      card.addEventListener('click', function () {
        App.setOS(item.id);
        App.renderPersonalize();
      });
      osGrid.appendChild(card);
    });
    s1.appendChild(osGrid);
    pb.appendChild(s1);

    var s2 = el('div', 'ps-sec');
    s2.appendChild(el('h3', 'sec-lbl', tr('psWall')));
    var wGrid = el('div', 'ps-walls');
    var curWall = document.body.dataset.wall || 'aurora';
    Object.keys(App.WALLS).forEach(function (k) {
      var b = el('button', 'ps-wall'); b.type = 'button';
      b.setAttribute('aria-pressed', String(curWall === k));
      var sw = el('span', 'ps-sw'); sw.style.background = App.WALLS[k].sw;
      b.appendChild(sw);
      b.appendChild(el('span', null, App.WALLS[k][App.lang]));
      b.addEventListener('click', function () {
        App.setWall(k);
        App.renderPersonalize();
      });
      wGrid.appendChild(b);
    });
    s2.appendChild(wGrid);
    pb.appendChild(s2);

    var s3 = el('div', 'ps-sec');
    s3.appendChild(el('h3', 'sec-lbl', tr('psExtra')));
    var row = el('div', 'ps-row');
    var crtBtn = el('button', 'chip', 'CRT: ' + (document.body.classList.contains('crt') ? 'ON' : 'OFF'));
    crtBtn.type = 'button';
    crtBtn.setAttribute('aria-pressed', String(document.body.classList.contains('crt')));
    crtBtn.addEventListener('click', function () {
      App.toggleCRT();
      App.renderPersonalize();
    });
    row.appendChild(crtBtn);

    ['en', 'it'].forEach(function (l) {
      var lb = el('button', 'chip', l.toUpperCase()); lb.type = 'button';
      lb.setAttribute('aria-pressed', String(App.lang === l));
      lb.addEventListener('click', function () { App.setLang(l); });
      row.appendChild(lb);
    });
    s3.appendChild(row);
    pb.appendChild(s3);
  };

  /* ---------- GADGET OROLOGIO WIN 7 ---------- */
  function updateAnalogClock() {
    var hr = $('#gad-hr'), mn = $('#gad-min'), sc = $('#gad-sec');
    if (!hr || !mn || !sc) return;
    var now = new Date();
    var s = now.getSeconds();
    var m = now.getMinutes() + s / 60;
    var h = (now.getHours() % 12) + m / 60;
    hr.setAttribute('transform', 'rotate(' + (h * 30).toFixed(1) + ' 60 60)');
    mn.setAttribute('transform', 'rotate(' + (m * 6).toFixed(1) + ' 60 60)');
    sc.setAttribute('transform', 'rotate(' + (s * 6) + ' 60 60)');
  }

  function initGadget() {
    var gad = $('#gadget-clock'), close = $('#gad-close');
    if (!gad) return;
    updateAnalogClock();
    setInterval(updateAnalogClock, 1000);
    if (close) close.addEventListener('click', function () { gad.hidden = true; });
  }

  /* ---------- CONKY MONITOR LINUX ---------- */
  function initConky() {
    var box = $('#linux-conky'), upEl = $('#conky-up'), memEl = $('#conky-mem'), barEl = $('#conky-bar');
    var closeBtn = $('#conky-close'), termBtn = $('#conky-term');
    if (!box) return;
    var bootTs = Date.now();
    function pad2(n) { return (n < 10 ? '0' : '') + n; }
    function updateConky() {
      var sec = Math.max(1, Math.floor((Date.now() - bootTs) / 1000));
      var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
      if (upEl) upEl.textContent = pad2(h) + ':' + pad2(m) + ':' + pad2(s);
      var openWins = App.$$('.win').filter(function (w) { return !w.hidden; }).length;
      var gb = 1.6 + openWins * 0.4 + ((sec % 3) * 0.1);
      if (memEl) memEl.textContent = gb.toFixed(1) + ' / 16 GiB';
      if (barEl) barEl.style.width = Math.min(88, Math.round((gb / 16) * 100) + 8) + '%';
    }
    updateConky();
    setInterval(updateConky, 1000);
    if (closeBtn) closeBtn.addEventListener('click', function () { box.hidden = true; });
    if (termBtn) termBtn.addEventListener('click', function () { App.showWin(document.getElementById('w-term')); });
  }

  App.initApps = function () {
    $ = App.$; el = App.el; safe = App.safe; tr = App.tr; pick = App.pick;
    initNotepad();
    initSnake();
    initGadget();
    initConky();
  };
})();
