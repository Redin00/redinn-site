/* Rendering dinamico di identità, icone desktop, Windows Explorer progetti, Sistema/Chi sono e Contatti */
(function () {
  var App = window.REDINN = window.REDINN || {};
  var $, $$, el, tr, fmt, pick, cleanLink;

  var DESK_APPS = [
    { id: 'w-about', key: 'dAbout', lxKey: 'dAboutLx' },
    { id: 'w-proj', key: 'dProj', lxKey: 'dProjLx' },
    { id: 'w-contact', key: 'dContact', lxKey: 'dContactLx' },
    { id: 'w-term', key: 'dTerm', lxKey: 'dTermLx' },
    { id: 'w-notepad', key: 'dNotepad', lxKey: 'dNotepadLx' },
    { id: 'w-snake', key: 'dSnake', lxKey: 'dSnakeLx' },
    { id: 'w-pers', key: 'dPers', lxKey: 'dPersLx' },
    { id: 'w-recycle', key: 'dRecycle', lxKey: 'dRecycleLx' }
  ];
  App.DESK_APPS = DESK_APPS;

  var curTag = '*';
  var curTier = '*';
  var projQuery = '';
  var cardEls = [];
  var tierSecs = [];
  var TIER_SYM = { favorite: '★', secondary: '◆', minor: '○' };

  var iconUid = 0;
  App.iconFor = function (key) {
    var svg = (App.os === 'win7' && App.ICONS_WIN7[key]) ? App.ICONS_WIN7[key] : (App.ICONS[key] || '');
    if (svg.indexOf('id="') < 0) return svg;
    var p = 'i' + (++iconUid) + '_';
    return svg.replace(/id="([^"]+)"/g, 'id="' + p + '$1"').replace(/url\(#([^)]+)\)/g, 'url(#' + p + '$1)');
  };

  App.initDesktopIcons = function () {
    $ = App.$; $$ = App.$$; el = App.el; tr = App.tr; fmt = App.fmt; pick = App.pick; cleanLink = App.cleanLink;
    var deskIconsEl = $('#desk-icons');
    deskIconsEl.textContent = '';
    DESK_APPS.forEach(function (app) {
      var w = document.getElementById(app.id);
      var b = el('button', 'd-ico'); b.type = 'button'; b.dataset.for = app.id;
      var bg = el('span', 'badge'); bg.style.background = w.dataset.ic; bg.innerHTML = App.iconFor(w.dataset.icon);
      b.appendChild(bg);
      b.appendChild(el('span', null, ''));
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        if (App.os === 'win7' && !App.isMobile()) {
          $$('.d-ico', deskIconsEl).forEach(function (x) { x.classList.remove('selected'); });
          b.classList.add('selected');
        }
        App.showWin(w);
      });
      b.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); App.showWin(w); }
      });
      deskIconsEl.appendChild(b);
    });
  };

  App.renderIdentity = function () {
    var ME = App.ME;
    var name = ME.name || 'Redinn';
    document.title = name;
    $('#w-name').textContent = name;
    $('#brand-name').textContent = name.toLowerCase();
    var tag = $('#w-bar-tag');
    if (tag) tag.textContent = App.os === 'win7' ? name + ' — Windows 7' : '~/.motd';
    var smUser = $('#sm-username');
    if (smUser) smUser.textContent = name;
    var smAva = $('#sm-ava');
    if (smAva) smAva.textContent = name.charAt(0).toUpperCase() || 'R';
    $('#w-sub').textContent = [pick(ME.role), pick(ME.place)].filter(Boolean).join(' · ');
    var ws = $('#w-stack');
    if (ws) {
      ws.textContent = '';
      ME.stack.forEach(function (s) { ws.appendChild(el('span', null, s)); });
      ws.hidden = !ME.stack.length;
    }
    var expPath = $('#exp-path');
    if (expPath) expPath.textContent = '▸ ' + tr('expComp') + ' ▸ ' + name + ' ▸ ' + tr('dProj');
    if (App.centerWelcome) App.centerWelcome();
  };

  App.renderAbout = function () {
    var ME = App.ME;
    var ab = $('#about-body'); ab.textContent = '';
    var initials = ME.name.split(/\s+/).map(function (s) { return s.charAt(0); }).slice(0, 2).join('').toUpperCase() || '?';

    if (App.os === 'win7') {
      var wrap = el('div', 'sys-wrap');
      var side = el('div', 'sys-side');
      var logo = el('div', 'sys-win-logo');
      logo.innerHTML = App.iconFor('user');
      side.appendChild(logo);
      side.appendChild(el('div', 'sys-badge', 'Win7'));
      wrap.appendChild(side);

      var main = el('div', 'sys-main');
      main.appendChild(el('div', 'sys-lead', tr('sysTitle')));
      var ed = el('div', 'sys-sec');
      ed.appendChild(el('h3', 'sys-h', tr('sysEdition')));
      ed.appendChild(el('div', 'sys-sub', tr('sysCopyright')));
      main.appendChild(ed);

      var sy = el('div', 'sys-sec');
      sy.appendChild(el('h3', 'sys-h', tr('sysSection')));
      var tbl = el('div', 'sys-grid');
      [
        [tr('edName') + ':', ME.name],
        [tr('sysRoleLbl'), pick(ME.role)],
        [tr('sysPlaceLbl'), pick(ME.place)]
      ].forEach(function (row) {
        tbl.appendChild(el('span', 'sys-k', row[0]));
        tbl.appendChild(el('span', 'sys-v', row[1]));
      });
      sy.appendChild(tbl);
      main.appendChild(sy);

      var bioBox = el('div', 'sys-sec');
      bioBox.appendChild(el('h3', 'sys-h', tr('sysBioLbl')));
      var bio = el('div', 'bio');
      pick(ME.bio).forEach(function (t) { bio.appendChild(el('p', null, t)); });
      bioBox.appendChild(bio);
      main.appendChild(bioBox);

      var acts = el('div', 'about-actions');
      var b1 = el('button', 'act-btn', tr('aboutProjBtn')); b1.type = 'button';
      b1.addEventListener('click', function () { App.showWin(document.getElementById('w-proj')); });
      var b2 = el('button', 'act-btn sec', tr('aboutContactBtn')); b2.type = 'button';
      b2.addEventListener('click', function () { App.showWin(document.getElementById('w-contact')); });
      acts.appendChild(b1); acts.appendChild(b2);
      main.appendChild(acts);

      wrap.appendChild(main);
      ab.appendChild(wrap);
      return;
    }

    var hero = el('div', 'about-hero');
    hero.appendChild(el('div', 'avatar', initials));
    var wt = el('div', 'who-meta');
    wt.appendChild(el('h2', null, ME.name));
    wt.appendChild(el('div', 'role', pick(ME.role)));
    if (pick(ME.place)) wt.appendChild(el('div', 'place-pill', pick(ME.place)));
    hero.appendChild(wt); ab.appendChild(hero);

    var bioSec = el('div', 'about-sec');
    bioSec.appendChild(el('h3', 'sec-lbl', tr('aboutBio')));
    var bio = el('div', 'bio');
    pick(ME.bio).forEach(function (t) { bio.appendChild(el('p', null, t)); });
    bioSec.appendChild(bio);
    ab.appendChild(bioSec);

    if (ME.stack.length) {
      var stSec = el('div', 'about-sec');
      stSec.appendChild(el('h3', 'sec-lbl', tr('aboutStack')));
      var pills = el('div', 'stack-pills');
      ME.stack.forEach(function (s) { pills.appendChild(el('span', 'stack-pill', s)); });
      stSec.appendChild(pills);
      ab.appendChild(stSec);
    }

    var actsLx = el('div', 'about-actions');
    var lb1 = el('button', 'act-btn', tr('aboutProjBtn')); lb1.type = 'button';
    lb1.addEventListener('click', function () { App.showWin(document.getElementById('w-proj')); });
    var lb2 = el('button', 'act-btn sec', tr('aboutContactBtn')); lb2.type = 'button';
    lb2.addEventListener('click', function () { App.showWin(document.getElementById('w-contact')); });
    actsLx.appendChild(lb1); actsLx.appendChild(lb2);
    ab.appendChild(actsLx);
  };

  function renderExplorerSide() {
    var side = $('#exp-side');
    if (!side) return;
    side.textContent = '';
    function grp(title, items) {
      var g = el('div', 'exp-grp');
      g.appendChild(el('div', 'exp-gh', title));
      items.forEach(function (it) {
        var b = el('button', 'exp-si' + (it.active ? ' on' : '')); b.type = 'button';
        b.textContent = it.label;
        b.addEventListener('click', it.fn);
        g.appendChild(b);
      });
      side.appendChild(g);
    }
    grp(tr('expFavs'), [
      { label: '🖥 ' + tr('expDesktop'), fn: App.closeAll },
      { label: '📁 ' + tr('dProj'), active: curTier === '*', fn: function () { curTag = '*'; curTier = '*'; App.renderProjects(); } }
    ]);
    grp(tr('expRank'), App.TIERS.map(function (tier) {
      return {
        label: TIER_SYM[tier] + ' ' + tr('tier_' + tier),
        active: curTier === tier,
        fn: function () { curTier = (curTier === tier ? '*' : tier); App.renderProjects(); }
      };
    }));
    grp(tr('expLibs'), [
      { label: '👤 ' + tr('dAbout'), fn: function () { App.showWin(document.getElementById('w-about')); } },
      { label: '✉️ ' + tr('dContact'), fn: function () { App.showWin(document.getElementById('w-contact')); } },
      { label: '📝 ' + tr('dNotepad'), fn: function () { App.showWin(document.getElementById('w-notepad')); } }
    ]);
    grp(tr('expComp'), [
      { label: '💻 ' + (App.ME.name || 'Redinn'), fn: function () { App.showWin(document.getElementById('w-about')); } },
      { label: '🗑 ' + tr('dRecycle'), fn: function () { App.showWin(document.getElementById('w-recycle')); } }
    ]);
  }

  function applyFilter() {
    var vis = 0, q = projQuery.trim().toLowerCase();
    cardEls.forEach(function (c) {
      var tagOk = curTag === '*' || c.p.tag.indexOf(curTag) >= 0;
      var tierOk = curTier === '*' || App.normTier(c.p.tier) === curTier;
      var textOk = !q || (c.p.dir + ' ' + pick(c.p.desc) + ' ' + c.p.tag.join(' ')).toLowerCase().indexOf(q) >= 0;
      var show = tagOk && tierOk && textOk;
      c.el.hidden = !show;
      if (show) vis++;
    });
    tierSecs.forEach(function (sec) {
      var sv = sec.cards.filter(function (c) { return !c.el.hidden; }).length;
      sec.el.hidden = sv === 0;
      sec.cnt.textContent = String(sv);
    });
    var cnt = $('#proj-count');
    if (cnt) cnt.textContent = vis === 1 ? tr('projCountOne') : fmt('projCount', vis);
    var empty = $('#proj-empty');
    if (empty) empty.hidden = vis > 0;
  }

  App.renderProjects = function () {
    var PROJECTS = App.PROJECTS;
    var filters = $('#filters'), tierBar = $('#tier-bar'), cards = $('#cards'), search = $('#proj-search');
    if (search) {
      search.placeholder = tr('projSearch');
      if (!search.dataset.bound) {
        search.dataset.bound = '1';
        search.addEventListener('input', function () { projQuery = search.value; applyFilter(); });
      }
    }
    var org = $('#exp-org');
    if (org) org.textContent = tr('expOrganize') + ' ▾';
    var back = $('#exp-back');
    if (back && !back.dataset.bound) {
      back.dataset.bound = '1';
      back.addEventListener('click', function () {
        curTag = '*'; curTier = '*'; projQuery = ''; if (search) search.value = '';
        App.renderProjects();
      });
    }
    renderExplorerSide();

    filters.textContent = ''; cards.textContent = ''; cardEls = []; tierSecs = [];
    if (tierBar) {
      tierBar.textContent = '';
      ['*'].concat(App.TIERS).forEach(function (t) {
        var lbl = t === '*' ? tr('tierAll') : (TIER_SYM[t] + ' ' + tr('tier_' + t));
        var b = el('button', 'tier-chip' + (t !== '*' ? ' tier-' + t : ''), lbl);
        b.type = 'button';
        b.setAttribute('aria-pressed', String(curTier === t));
        b.addEventListener('click', function () {
          curTier = t;
          App.renderProjects();
        });
        tierBar.appendChild(b);
      });
    }

    var tags = ['*'];
    PROJECTS.forEach(function (p) { p.tag.forEach(function (t) { if (tags.indexOf(t) < 0) tags.push(t); }); });
    if (tags.indexOf(curTag) < 0) curTag = '*';

    var cardIdx = 0;
    App.TIERS.forEach(function (tier) {
      var items = PROJECTS.filter(function (p) { return App.normTier(p.tier) === tier; });
      if (!items.length) return;
      var secEl = el('section', 'tier-sec tier-sec-' + tier);
      var head = el('div', 'tier-head');
      head.appendChild(el('span', 'tier-ico is-' + tier, TIER_SYM[tier]));
      head.appendChild(el('h4', null, tr('tier_' + tier)));
      var cntEl = el('span', 'tier-cnt', String(items.length));
      head.appendChild(cntEl);
      secEl.appendChild(head);

      var grid = el('div', 'cards');
      var secCards = [];
      items.forEach(function (p) {
        var i = cardIdx++;
        var c = el('article', 'card');
        var h = el('button', 'card-head'); h.type = 'button'; h.setAttribute('aria-expanded', 'false');
        var th = el('div', 'thumb');
        th.style.background = 'linear-gradient(135deg,hsl(' + (138 + i * 24) + ' 54% 34%),hsl(' + (162 + i * 24) + ' 60% 54%))';
        th.appendChild(el('span', null, String(p.year || '—')));
        th.appendChild(el('big', null, (p.dir || '?').charAt(0).toUpperCase()));
        h.appendChild(th);
        var main = el('div', 'card-main');
        var h3 = el('h3');
        h3.appendChild(el('span', null, p.dir + '/'));
        var em = el('em', null, tr('open')); h3.appendChild(em);
        main.appendChild(h3);
        main.appendChild(el('p', null, pick(p.desc)));
        var tg = el('div', 'tags');
        tg.appendChild(el('span', 'tag tier-tag is-' + tier, TIER_SYM[tier] + ' ' + tr('tier_' + tier)));
        p.tag.forEach(function (t) { tg.appendChild(el('span', 'tag', t)); });
        main.appendChild(tg);
        h.appendChild(main);
        var d = el('div', 'detail'); d.hidden = true;
        var lk = cleanLink(p.link);
        if (lk) {
          var lp = el('p', null);
          var a = el('a', 'detail-link', lk + ' ↗'); a.href = 'https://' + lk; a.target = '_blank'; a.rel = 'noopener noreferrer';
          lp.appendChild(a); d.appendChild(lp);
        } else {
          d.appendChild(el('p', null, tr('noLink')));
        }
        h.addEventListener('click', function () {
          var open = d.hidden; d.hidden = !open;
          h.setAttribute('aria-expanded', String(open));
          em.textContent = open ? tr('shut') : tr('open');
        });
        c.appendChild(h); c.appendChild(d);
        grid.appendChild(c);
        var entry = { el: c, p: p };
        cardEls.push(entry);
        secCards.push(entry);
      });
      secEl.appendChild(grid);
      cards.appendChild(secEl);
      tierSecs.push({ el: secEl, cnt: cntEl, cards: secCards });
    });

    tags.forEach(function (t) {
      var b = el('button', 'chip', t === '*' ? tr('all') : t); b.type = 'button'; b.setAttribute('aria-pressed', String(t === curTag));
      b.addEventListener('click', function () {
        curTag = t;
        $$('.chip', filters).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        applyFilter();
      });
      filters.appendChild(b);
    });
    var empty = $('#proj-empty');
    if (empty) empty.textContent = tr('projEmpty');
    applyFilter();
  };

  function copyText(text, btn, node) {
    var done = function () {
      btn.textContent = tr('copied'); btn.classList.add('done');
      setTimeout(function () { btn.textContent = tr('copy'); btn.classList.remove('done'); }, 1500);
    };
    var fallback = function () {
      App.safe(function () {
        var rg = document.createRange(); rg.selectNodeContents(node);
        var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(rg);
      });
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fallback);
    else fallback();
  }

  App.renderContacts = function () {
    var ME = App.ME;
    var cb = $('#contact-body'); cb.textContent = '';
    cb.appendChild(el('p', 'ct-intro', tr('contactIntro')));
    function row(iconKey, label, value, href) {
      var r = el('div', 'ct');
      var ico = el('span', 'ct-ico'); ico.innerHTML = App.ICONS[iconKey] || '';
      r.appendChild(ico);
      var meta = el('div', 'ct-meta');
      meta.appendChild(el('span', 'k', label));
      var v = el('span', 'v');
      if (href) { var a = el('a', null, value); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer'; v.appendChild(a); }
      else v.textContent = value;
      meta.appendChild(v);
      r.appendChild(meta);
      if (!href) {
        var c = el('button', 'copy', tr('copy')); c.type = 'button';
        c.addEventListener('click', function () { copyText(value, c, v); });
        r.appendChild(c);
      } else {
        var ext = el('a', 'copy', tr('extLink')); ext.href = href; ext.target = '_blank'; ext.rel = 'noopener noreferrer';
        r.appendChild(ext);
      }
      cb.appendChild(r);
    }
    if (ME.email) row('mail', 'email', ME.email);
    if (cleanLink(ME.github)) row('github', 'github', cleanLink(ME.github), 'https://' + cleanLink(ME.github));
    if (cleanLink(ME.linkedin)) row('linkedin', 'linkedin', cleanLink(ME.linkedin), 'https://' + cleanLink(ME.linkedin));
  };

  App.renderContent = function () {
    App.renderIdentity();
    App.renderAbout();
    App.renderProjects();
    App.renderContacts();
    if (App.renderNotepad) App.renderNotepad();
    if (App.renderSnake) App.renderSnake();
    if (App.renderRecycle) App.renderRecycle();
    if (App.renderPersonalize) App.renderPersonalize();
  };
})();
