/* Terminale interattivo (zsh in Linux / cmd.exe in Windows 7) + easter egg */
(function () {
  var App = window.REDINN = window.REDINN || {};
  var $, el, tr, fmt, pick;
  var out, inp, tbody;
  var history = [], hpos = 0;
  var startedAt = Date.now();
  var matrixTimer = null;

  var WINMAP = {
    terminal: 'w-term', terminale: 'w-term', term: 'w-term', cmd: 'w-term',
    projects: 'w-proj', progetti: 'w-proj', explorer: 'w-proj', about: 'w-about', computer: 'w-about',
    contact: 'w-contact', contacts: 'w-contact', contatti: 'w-contact',
    notepad: 'w-notepad', notes: 'w-notepad', snake: 'w-snake',
    personalize: 'w-pers', settings: 'w-pers', recycle: 'w-recycle', trash: 'w-recycle', cestino: 'w-recycle'
  };
  var ALIASES = ['progetti', 'contatti', 'edit', 'cmatrix', 'aero', 'win7', 'linux', 'panic', 'brew', 'dir', 'cls', 'ver'];

  function promptStr() {
    return App.os === 'win7' ? 'C:\\Users\\visitor>' : 'visitor@redinn:~$';
  }

  App.updatePrompt = function () {
    var lbl = $('#t-prompt-lbl');
    if (!lbl) return;
    if (App.os === 'win7') {
      lbl.innerHTML = '<span class="p-path">C:\\Users\\visitor&gt;</span>';
    } else {
      lbl.innerHTML = '<span class="p-user">visitor@redinn</span><span class="p-dim">:</span><span class="p-path">~</span><span class="p-dim">$</span>';
    }
  };

  function print(text, cls) { out.appendChild(el('div', 'line' + (cls ? ' ' + cls : ''), text)); }
  function printLines(arr, cls) { arr.forEach(function (l) { print(l, cls); }); }
  function pad(s, n) { while (s.length < n) s += ' '; return s; }
  function toBottom() { tbody.scrollTop = tbody.scrollHeight; out.scrollTop = out.scrollHeight; }

  function printContacts() {
    var ME = App.ME;
    print(pad('email', 10) + ME.email);
    print(pad('github', 10) + ME.github);
    print(pad('linkedin', 10) + ME.linkedin);
  }

  var FILES = {
    'about.txt': function () { printLines(pick(App.ME.bio)); },
    'contacts.txt': printContacts,
    'contatti.txt': printContacts
  };

  function stopMatrix() {
    if (!matrixTimer) return;
    clearInterval(matrixTimer);
    matrixTimer = null;
    var box = $('#matrix-box');
    if (box) box.remove();
  }

  function startMatrix() {
    stopMatrix();
    var box = el('pre', 'line pre');
    box.id = 'matrix-box';
    box.style.color = '#75dfa8';
    out.appendChild(box);
    print(tr('matrixHint'), 'muted');
    toBottom();
    var cols = 44, rows = 8;
    var drops = [];
    for (var i = 0; i < cols; i++) drops.push(Math.floor(Math.random() * rows));
    var chars = '01redinn<>/{}[]*+#';
    matrixTimer = setInterval(function () {
      var grid = [];
      for (var r = 0; r < rows; r++) grid.push(new Array(cols).fill(' '));
      for (var c = 0; c < cols; c++) {
        var y = drops[c];
        if (y >= 0 && y < rows) grid[y][c] = chars[Math.floor(Math.random() * chars.length)];
        if (y - 1 >= 0 && y - 1 < rows) grid[y - 1][c] = chars[Math.floor(Math.random() * chars.length)];
        drops[c] = (y > rows + Math.random() * 5) ? 0 : y + 1;
      }
      box.textContent = grid.map(function (row) { return row.join(''); }).join('\n');
      toBottom();
    }, 95);
    var end = function () { stopMatrix(); document.removeEventListener('keydown', end); out.removeEventListener('click', end); };
    setTimeout(function () {
      document.addEventListener('keydown', end, { once: true });
      out.addEventListener('click', end, { once: true });
    }, 150);
  }

  function runTrain() {
    var box = el('pre', 'line pre');
    box.style.color = '#ecc065';
    out.appendChild(box);
    var train = [
      '      ====        ________                ___________ ',
      '  _D _|  |_______/        \\__I_I_____===__|_________| ',
      '   |(_)---  |   H\\________/ |   |        =|___ ___|   ',
      '   /     |  |   H  |  |     |   |         ||_| |_||   ',
      '  |      |  |   H  |__--------------------| [___] |   ',
      '  | ________|___H__/__|_____/[][]~\\_______|       |   ',
      '  |/ |   |-----------I_____I [][] []  D   |=======|__ '
    ];
    var step = 36;
    var t = setInterval(function () {
      var padStr = new Array(Math.max(0, step) + 1).join(' ');
      box.textContent = train.map(function (l) {
        return step >= 0 ? padStr + l.slice(0, Math.max(0, 52 - step)) : l.slice(-step, -step + 52);
      }).join('\n');
      step -= 2;
      toBottom();
      if (step < -54) { clearInterval(t); box.remove(); print('Choo choo! 🚂', 'muted'); toBottom(); }
    }, 65);
  }

  App.triggerPanic = function () {
    if ($('#panic-screen')) return;
    var isWin = App.os === 'win7';
    var scr = el('div', 'panic' + (isWin ? '' : ' linux'));
    scr.id = 'panic-screen';
    var inner = el('div', 'panic-in');
    if (isWin) {
      inner.appendChild(el('h2', null, ':(   A problem has been detected and Windows has been shut down'));
      inner.appendChild(el('pre', null,
        'REDINN_PORTFOLIO_EXCEPTION\n\n' +
        '*** STOP: 0x000000ED (0xDEADBEEF, 0xC0FFEE42, 0x00000000)\n' +
        'Collecting good vibes... 100% complete.\n' +
        'No actual pixels were harmed during this crash.'
      ));
    } else {
      inner.appendChild(el('h2', null, 'Kernel panic - not syncing: Too much coffee!'));
      inner.appendChild(el('pre', null,
        '[  42.069] CPU: 0 PID: 1337 Comm: visitor Tainted: P  O\n' +
        '[  42.070] Call Trace:\n' +
        '[  42.071]  <TASK> redinn_render_portfolio+0x42/0xff\n' +
        '[  42.072] ---[ end Kernel panic - just kidding :) ]---'
      ));
    }
    inner.appendChild(el('p', null, App.lang === 'it' ? 'Clicca o premi un tasto per tornare al desktop.' : 'Click or press any key to return to desktop.'));
    scr.appendChild(inner);
    document.body.appendChild(scr);
    var close = function () { scr.remove(); document.removeEventListener('keydown', close); };
    scr.addEventListener('click', close);
    document.addEventListener('keydown', close, { once: true });
  };

  var COMMANDS = {
    help: function () { printLines(tr('help'), 'muted'); },
    about: function () { printLines(pick(App.ME.bio)); },
    whoami: function () { print('visitor'); },
    uname: function () {
      var osName = App.os === 'win7' ? 'Microsoft Windows [Version 6.1.7601]' : 'Linux redinn-box 6.12.0-retro x86_64 GNU/HTML5';
      print(osName);
    },
    uptime: function () {
      var sec = Math.floor((Date.now() - startedAt) / 1000);
      var m = Math.floor(sec / 60), s = sec % 60;
      print('up ' + (m ? m + ' min, ' : '') + s + ' sec, 1 user (visitor), load average: 0.07, 0.04, 0.01');
    },
    ping: function (a) {
      var host = a[0] || 'redinn.local';
      print('PING ' + host + ' (127.0.0.1) 56(84) bytes of data.');
      [1, 2, 3].forEach(function (i) {
        setTimeout(function () {
          print('64 bytes from ' + host + ': icmp_seq=' + i + ' ttl=64 time=' + (0.2 + Math.random() * 0.6).toFixed(2) + ' ms');
          toBottom();
        }, i * 240);
      });
    },
    ls: function (a) {
      var t = (a[0] || '').replace('/', '');
      if (t === 'projects' || t === 'progetti') App.PROJECTS.forEach(function (p) { print(p.dir + '/'); });
      else print(tr('lsRoot'));
    },
    cat: function (a) {
      if (!a[0]) { print(tr('catUsage'), 'err'); return; }
      var f = FILES[a[0]];
      if (f) f(); else print(fmt('catMissing', a[0]), 'err');
    },
    projects: function () {
      var sym = { favorite: '★', secondary: '◆', minor: '○' };
      App.TIERS.forEach(function (tier) {
        var items = App.PROJECTS.filter(function (p) { return App.normTier(p.tier) === tier; });
        if (!items.length) return;
        print(sym[tier] + ' ' + tr('tier_' + tier).toUpperCase(), 'muted');
        items.forEach(function (p) {
          print('  drwxr-xr-x  ' + p.year + '  ' + p.dir + '/');
          print('      ' + pick(p.desc), 'muted');
        });
      });
    },
    contacts: printContacts,
    neofetch: function () {
      var n = tr('nf'), ME = App.ME;
      var grid = el('div', 'nf-grid');
      var art = el('pre', 'nf-art',
        App.os === 'win7'
          ? '  .----. .----.\n  |    | |    |\n  \'----\' \'----\'\n  .----. .----.\n  |    | |    |\n  \'----\' \'----\''
          : '   .-""""-.\n  /  .--.  \\\n /  /    \\  \\\n |  | () |  |\n \\  \\ __ /  /\n  \'-.____.-\''
      );
      var info = el('div', 'nf-info');
      var head = el('div'); head.appendChild(el('b', null, 'visitor@' + (ME.name || 'redinn').toLowerCase().replace(/[^a-z0-9]+/g, '')));
      info.appendChild(head);
      [
        [n.name, ME.name],
        [n.role, pick(ME.role)],
        [n.place, pick(ME.place)],
        [n.stack, ME.stack.join(', ')],
        [n.projects, String(App.PROJECTS.length)],
        [n.os, App.os === 'win7' ? 'Windows 7 Aero' : 'Linux Retro'],
        [n.wall, App.WALLS[document.body.dataset.wall || 'forest'][App.lang]]
      ].forEach(function (row) {
        var d = el('div');
        d.appendChild(el('span', null, pad(row[0] + ':', 10)));
        d.appendChild(document.createTextNode(row[1]));
        info.appendChild(d);
      });
      grid.appendChild(art); grid.appendChild(info);
      out.appendChild(grid);
    },
    date: function () { print(new Date().toLocaleString(tr('locale'))); },
    open: function (a) {
      var id = WINMAP[(a[0] || '').replace('/', '').toLowerCase()];
      if (!id) { print(tr('openUsage'), 'err'); return; }
      App.showWin(document.getElementById(id));
    },
    notepad: function () { App.showWin(document.getElementById('w-notepad')); },
    snake: function () { App.showWin(document.getElementById('w-snake')); },
    personalize: function () { App.showWin(document.getElementById('w-pers')); },
    recycle: function () { App.showWin(document.getElementById('w-recycle')); },
    os: function (a) {
      var target = (a[0] || '').toLowerCase();
      if (target !== 'linux' && target !== 'win7') { print(tr('osUsage'), 'err'); return; }
      App.setOS(target);
      print(fmt('osSet', target === 'win7' ? tr('osWin7') : tr('osLinux')), 'muted');
    },
    win7: function () { COMMANDS.os(['win7']); },
    aero: function () { COMMANDS.os(['win7']); },
    linux: function () { COMMANDS.os(['linux']); },
    crt: function () {
      var on = App.toggleCRT();
      print(tr(on ? 'crtOn' : 'crtOff'), 'muted');
    },
    theme: function (a) {
      var k = App.WALLS[a[0]] ? a[0] : App.WALL_ALIAS[(a[0] || '').toLowerCase()];
      if (!k) { print(tr('themeUsage'), 'err'); return; }
      App.setWall(k); print(fmt('wallSet', App.WALLS[k][App.lang]), 'muted');
    },
    lang: function (a) {
      var l = (a[0] || '').toLowerCase();
      if (l !== 'en' && l !== 'it') { print(tr('langUsage'), 'err'); return; }
      App.setLang(l);
    },
    fortune: function () { var f = tr('fortunes'); print(f[Math.floor(Math.random() * f.length)]); },
    coffee: function () {
      printLines([
        '     ( (',
        '      ) )',
        '   ........',
        '   |      |]',
        '   \\      /',
        '    `----\'   brewed fresh for ' + App.ME.name + '.'
      ], 'pre');
    },
    cowsay: function (a) {
      var t = a.join(' ') || tr('cowDefault');
      var bar = new Array(t.length + 3).join('_');
      printLines([' ' + bar, '< ' + t + ' >', ' ' + bar.replace(/_/g, '-'),
        '        \\   ^__^', '         \\  (oo)\\_______', '            (__)\\       )\\/\\', '                ||----w |', '                ||     ||'], 'pre');
    },
    matrix: startMatrix,
    cmatrix: startMatrix,
    sl: runTrain,
    bsod: App.triggerPanic,
    panic: App.triggerPanic,
    reboot: function () { if (App.runBoot) App.runBoot(true); },
    rm: function (a) {
      if (a.join(' ').indexOf('-rf') >= 0) {
        print(tr('rmJoke'), 'err');
        var w = document.getElementById('w-term');
        w.classList.remove('shake'); void w.offsetWidth; w.classList.add('shake');
      } else print('rm: missing operand', 'err');
    },
    clear: function () { stopMatrix(); out.textContent = ''; },
    sudo: function () { print(tr('sudo'), 'err'); }
  };
  COMMANDS.progetti = COMMANDS.projects;
  COMMANDS.contatti = COMMANDS.contacts;
  COMMANDS.dir = COMMANDS.ls;
  COMMANDS.cls = COMMANDS.clear;
  COMMANDS.ver = COMMANDS.uname;
  COMMANDS.brew = COMMANDS.coffee;
  COMMANDS.edit = function () { App.enableEditor(); App.showWin(document.getElementById('w-edit')); };

  function commonPrefix(list) {
    var p = list[0];
    for (var i = 1; i < list.length; i++) {
      while (list[i].indexOf(p) !== 0) p = p.slice(0, -1);
    }
    return p;
  }

  function argPool(cmd) {
    if (cmd === 'cat') return Object.keys(FILES);
    if (cmd === 'open') return Object.keys(WINMAP);
    if (cmd === 'theme') return Object.keys(App.WALLS);
    if (cmd === 'os') return ['linux', 'win7'];
    if (cmd === 'lang') return ['en', 'it'];
    if (cmd === 'ls' || cmd === 'dir') return ['projects', 'progetti'];
    return [];
  }

  App.runCommand = function (raw) {
    var line = raw.trim();
    print(promptStr() + ' ' + raw);
    if (!line) return;
    var parts = line.split(/\s+/), name = parts[0].toLowerCase();
    if (COMMANDS.hasOwnProperty(name)) COMMANDS[name](parts.slice(1));
    else print(fmt('notFound', name), 'err');
    toBottom();
  };

  App.printNote = function (text, cls) {
    if (!out) return;
    print(text, cls || 'muted');
    toBottom();
  };

  App.renderChips = function () {
    var chips = $('#chips'); chips.textContent = '';
    chips.appendChild(el('span', null, tr('tryLabel')));
    ['help', 'about', 'projects', 'neofetch', 'matrix', 'coffee'].forEach(function (c) {
      var b = el('button', null, c); b.type = 'button';
      b.addEventListener('click', function () { App.runCommand(c); });
      chips.appendChild(b);
    });
  };

  App.termWelcome = function () {
    stopMatrix();
    out.textContent = '';
    print(App.ME.name, 'name');
    print(pick(App.ME.role) + ' / ' + pick(App.ME.place), 'muted');
    print('');
    print(fmt('hello', App.ME.name));
    print(App.isMobile() ? tr('hintMobile') : tr('hint'), 'muted');
    print('');
    App.updatePrompt();
  };

  App.initTerminal = function () {
    $ = App.$; el = App.el; tr = App.tr; fmt = App.fmt; pick = App.pick;
    out = $('#t-out'); inp = $('#t-in'); tbody = $('#t-body');

    $('#t-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var v = inp.value;
      if (v.trim()) { history.push(v); hpos = history.length; }
      inp.value = ''; App.runCommand(v);
    });

    inp.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowUp') { if (hpos > 0) { hpos--; inp.value = history[hpos]; } e.preventDefault(); }
      else if (e.key === 'ArrowDown') {
        if (hpos < history.length - 1) { hpos++; inp.value = history[hpos]; } else { hpos = history.length; inp.value = ''; }
        e.preventDefault();
      } else if (e.key === 'l' && e.ctrlKey) { COMMANDS.clear(); e.preventDefault(); }
      else if (e.key === 'Tab') {
        e.preventDefault();
        var v = inp.value, sp = v.indexOf(' ');
        var cmd = sp < 0 ? '' : v.slice(0, sp).trim().toLowerCase();
        var pool = sp < 0
          ? Object.keys(COMMANDS).filter(function (c) { return ALIASES.indexOf(c) < 0; })
          : argPool(cmd);
        var word = sp < 0 ? v : v.slice(sp + 1);
        var m = pool.filter(function (c) { return c.indexOf(word) === 0; });
        if (m.length === 1) inp.value = (sp < 0 ? '' : v.slice(0, sp + 1)) + m[0] + ' ';
        else if (m.length > 1) {
          var cp = commonPrefix(m);
          if (cp.length > word.length) inp.value = (sp < 0 ? '' : v.slice(0, sp + 1)) + cp;
          else { print(promptStr() + ' ' + v); print(m.join('   '), 'muted'); toBottom(); }
        }
      }
    });

    $('#w-term .body').addEventListener('click', function (e) {
      if (e.target.closest('button, a')) return;
      var sel = window.getSelection && window.getSelection().toString();
      if (!sel) inp.focus({ preventScroll: true });
    });
  };
})();
