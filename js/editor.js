/* Pannello #admin per modifica contenuti, bozza in localStorage e download/copia JSON */
(function () {
  var App = window.REDINN = window.REDINN || {};
  var $, $$, el, safe, tr, txt, strs, pair, lines, csv;
  var DEFAULTS, savedJson, edTab = 'about', edTimer = null;
  var edBody, edStatus, edSave, edReset, edCopy, edJson;
  var DRAFT_KEY = 'redinn-draft';

  function snapshot() {
    var ME = App.ME;
    return {
      version: 1, name: ME.name, role: ME.role, place: ME.place, bio: ME.bio, stack: ME.stack,
      email: ME.email, github: ME.github, linkedin: ME.linkedin, projects: App.PROJECTS
    };
  }

  function applyContent(j) {
    if (!j || typeof j !== 'object') return;
    var D = JSON.parse(JSON.stringify(DEFAULTS)), ME = App.ME, PROJECTS = App.PROJECTS;
    ME.name = txt(j.name, D.name);
    ME.role = pair(j.role, D.role);
    ME.place = pair(j.place, D.place);
    ME.bio = { en: strs(j.bio && j.bio.en, D.bio.en), it: strs(j.bio && j.bio.it, D.bio.it) };
    ME.stack = strs(j.stack, D.stack);
    ME.email = txt(j.email, D.email); ME.github = txt(j.github, D.github); ME.linkedin = txt(j.linkedin, D.linkedin);
    var items = Array.isArray(j.projects) ? j.projects : D.projects;
    PROJECTS.length = 0;
    items.slice(0, 40).forEach(function (p) {
      if (!p || typeof p !== 'object') return;
      var y = (typeof p.year === 'number' || typeof p.year === 'string') ? p.year : '';
      PROJECTS.push({ dir: txt(p.dir, ''), year: y, tier: App.normTier(p.tier), tag: strs(p.tag, []), link: txt(p.link, ''), desc: pair(p.desc, { en: '', it: '' }) });
    });
  }

  function setStatus(key, cls) { edStatus.textContent = tr(key); edStatus.className = cls || ''; }

  App.updateStatus = function () {
    if (!edSave) return;
    var dirty = JSON.stringify(snapshot()) !== savedJson;
    edSave.disabled = !dirty;
    edReset.disabled = !dirty;
    setStatus(dirty ? 'edDirty' : 'edClean', dirty ? '' : 'ok');
  };

  function saveDraft() {
    safe(function () {
      var cur = JSON.stringify(snapshot());
      if (cur === savedJson) localStorage.removeItem(DRAFT_KEY); else localStorage.setItem(DRAFT_KEY, cur);
    });
  }

  function edChanged() {
    App.updateStatus();
    clearTimeout(edTimer);
    edTimer = setTimeout(function () { App.renderContent(); saveDraft(); }, 200);
  }

  function structural() { App.renderContent(); App.renderEditor(); App.updateStatus(); saveDraft(); }

  function field(label, value, onInput, area, rows) {
    var w = el('label', 'fld');
    w.appendChild(el('span', 'fl', label));
    var i = el(area ? 'textarea' : 'input');
    if (area) i.rows = rows || 3; else i.type = 'text';
    i.value = value;
    i.addEventListener('input', function () { onInput(i.value); edChanged(); });
    w.appendChild(i);
    return w;
  }

  function selectField(label, value, options, onChange) {
    var w = el('label', 'fld');
    w.appendChild(el('span', 'fl', label));
    var s = el('select');
    options.forEach(function (o) {
      var opt = el('option', null, o[1]); opt.value = o[0];
      if (o[0] === value) opt.selected = true;
      s.appendChild(opt);
    });
    s.addEventListener('change', function () { onChange(s.value); edChanged(); });
    w.appendChild(s);
    return w;
  }

  function pairFields(label, get, set, area, rows) {
    var g = el('div', area ? 'ed-sec' : 'fgrid');
    ['en', 'it'].forEach(function (l) {
      g.appendChild(field(label + ' (' + l.toUpperCase() + ')', get(l), function (v) { set(l, v); }, area, rows));
    });
    return g;
  }

  function mini(label, aria, fn, off) {
    var b = el('button', 'mini', label); b.type = 'button'; b.setAttribute('aria-label', aria);
    if (off) b.disabled = true;
    b.addEventListener('click', fn);
    return b;
  }

  function moveProject(i, d) {
    var PROJECTS = App.PROJECTS, j = i + d;
    if (j < 0 || j >= PROJECTS.length) return;
    var t = PROJECTS[i]; PROJECTS[i] = PROJECTS[j]; PROJECTS[j] = t;
    structural();
  }

  function buildAbout(sec) {
    var ME = App.ME;
    sec.appendChild(field(tr('edName'), ME.name, function (v) { ME.name = v; }));
    sec.appendChild(pairFields(tr('edRole'), function (l) { return ME.role[l]; }, function (l, v) { ME.role[l] = v; }));
    sec.appendChild(pairFields(tr('edPlace'), function (l) { return ME.place[l]; }, function (l, v) { ME.place[l] = v; }));
    sec.appendChild(pairFields(tr('edBio'), function (l) { return ME.bio[l].join('\n'); }, function (l, v) { ME.bio[l] = lines(v); }, true, 6));
    sec.appendChild(el('p', 'ed-hint', tr('edBioHint')));
    sec.appendChild(field(tr('edStack'), ME.stack.join(', '), function (v) { ME.stack = csv(v); }));
  }

  function buildContact(sec) {
    var ME = App.ME;
    sec.appendChild(field(tr('edEmail'), ME.email, function (v) { ME.email = v.trim(); }));
    sec.appendChild(field('GitHub', ME.github, function (v) { ME.github = v.trim(); }));
    sec.appendChild(field('LinkedIn', ME.linkedin, function (v) { ME.linkedin = v.trim(); }));
    sec.appendChild(el('p', 'ed-hint', tr('edLinkHint')));
  }

  function buildProjects(sec) {
    var PROJECTS = App.PROJECTS;
    var sym = { favorite: '★', secondary: '◆', minor: '○' };
    var tierOpts = App.TIERS.map(function (t) { return [t, sym[t] + ' ' + tr('tier_' + t)]; });
    if (!PROJECTS.length) sec.appendChild(el('p', 'ed-hint', tr('edEmpty')));
    PROJECTS.forEach(function (p, i) {
      var curT = App.normTier(p.tier);
      var c = el('div', 'ed-proj');
      var h = el('div', 'ed-ph');
      var nm = el('b', null, sym[curT] + ' ' + (p.dir || '…'));
      h.appendChild(nm);
      h.appendChild(mini('↑', tr('edUp'), function () { moveProject(i, -1); }, i === 0));
      h.appendChild(mini('↓', tr('edDown'), function () { moveProject(i, 1); }, i === PROJECTS.length - 1));
      var del = mini(tr('edDel'), tr('edDel'), function () {
        if (del.classList.contains('armed')) { PROJECTS.splice(i, 1); structural(); return; }
        del.classList.add('armed'); del.textContent = tr('edSure');
        setTimeout(function () { del.classList.remove('armed'); del.textContent = tr('edDel'); }, 3000);
      });
      del.classList.add('danger');
      h.appendChild(del);
      c.appendChild(h);
      var g = el('div', 'fgrid');
      g.appendChild(field(tr('edProjName'), p.dir, function (v) { p.dir = v.trim(); nm.textContent = sym[App.normTier(p.tier)] + ' ' + (p.dir || '…'); }));
      g.appendChild(field(tr('edYear'), String(p.year), function (v) { v = v.trim(); p.year = /^\d+$/.test(v) ? Number(v) : v; }));
      c.appendChild(g);
      var g2 = el('div', 'fgrid');
      g2.appendChild(selectField(tr('edTier'), curT, tierOpts, function (v) { p.tier = v; nm.textContent = sym[v] + ' ' + (p.dir || '…'); }));
      g2.appendChild(field(tr('edTags'), p.tag.join(', '), function (v) { p.tag = csv(v); }));
      c.appendChild(g2);
      c.appendChild(field(tr('edLink'), p.link, function (v) { p.link = v.trim(); }));
      c.appendChild(pairFields(tr('edDesc'), function (l) { return p.desc[l]; }, function (l, v) { p.desc[l] = v; }, true, 2));
      sec.appendChild(c);
    });
    var add = mini(tr('edAdd'), tr('edAdd'), function () {
      PROJECTS.push({ dir: 'new-project', year: new Date().getFullYear(), tier: 'secondary', tag: [], link: '', desc: { en: '', it: '' } });
      structural();
      var cs = $$('.ed-proj', edBody);
      if (cs.length) cs[cs.length - 1].scrollIntoView({ block: 'nearest' });
    });
    add.classList.add('wide');
    sec.appendChild(add);
  }

  App.renderEditor = function () {
    if (!edBody) return;
    edBody.textContent = '';
    var tabs = el('div', 'ed-tabs'); tabs.setAttribute('role', 'group');
    [['about', 'edAbout'], ['projects', 'edProjects'], ['contact', 'edContact']].forEach(function (t) {
      var b = el('button', 'chip', tr(t[1])); b.type = 'button'; b.setAttribute('aria-pressed', String(edTab === t[0]));
      b.addEventListener('click', function () { edTab = t[0]; App.renderEditor(); });
      tabs.appendChild(b);
    });
    edBody.appendChild(tabs);
    var sec = el('div', 'ed-sec'); edBody.appendChild(sec);
    if (edTab === 'about') buildAbout(sec);
    else if (edTab === 'projects') buildProjects(sec);
    else buildContact(sec);
  };

  function showJson(json) {
    edJson.value = json || JSON.stringify(snapshot(), null, 2);
    edJson.hidden = false;
    edJson.select();
  }

  function saveContent() {
    var json = JSON.stringify(snapshot(), null, 2) + '\n';
    var ok = false;
    try {
      var url = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
      var a = document.createElement('a');
      a.href = url; a.download = 'content.json';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      ok = true;
    } catch (e) {}
    if (ok) setStatus('edSaved', 'ok');
    else { setStatus('edNoSave', 'err'); showJson(json); }
  }

  App.enableEditor = function () {
    var w = $('#w-edit');
    if (App.dockFor(w)) return;
    App.addDockButton(w);
    App.applyStatic();
  };

  function adminHash() { return /^#admin\b/i.test(location.hash); }

  App.detectEditor = function () {
    if (adminHash()) App.enableEditor();
    window.addEventListener('hashchange', function () { if (adminHash()) App.enableEditor(); });
  };

  App.loadContent = function () {
    var finish = function () {
      var draft = adminHash() ? safe(function () { return localStorage.getItem(DRAFT_KEY); }) : null;
      if (draft) safe(function () { applyContent(JSON.parse(draft)); });
      App.renderContent(); App.renderEditor(); App.updateStatus();
      if (App.termWelcome) App.termWelcome();
      if (draft && JSON.stringify(snapshot()) === savedJson) safe(function () { localStorage.removeItem(DRAFT_KEY); });
    };
    if (!window.fetch) { finish(); return; }
    fetch('content.json', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; })
      .then(function (j) {
        if (j) { applyContent(j); savedJson = JSON.stringify(snapshot()); }
        finish();
      });
  };

  App.initEditor = function () {
    $ = App.$; $$ = App.$$; el = App.el; safe = App.safe; tr = App.tr;
    txt = App.txt; strs = App.strs; pair = App.pair; lines = App.lines; csv = App.csv;
    DEFAULTS = JSON.parse(JSON.stringify(snapshot()));
    savedJson = JSON.stringify(snapshot());

    edBody = $('#ed-body'); edStatus = $('#ed-status'); edSave = $('#ed-save');
    edReset = $('#ed-reset'); edCopy = $('#ed-copy'); edJson = $('#ed-json');

    edSave.addEventListener('click', saveContent);
    edReset.addEventListener('click', function () {
      applyContent(JSON.parse(savedJson)); edJson.hidden = true; structural();
    });
    edCopy.addEventListener('click', function () {
      var json = JSON.stringify(snapshot(), null, 2);
      var fail = function () { showJson(json); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(json).then(function () { setStatus('edCopied', 'ok'); }, fail);
      else fail();
    });
  };
})();
