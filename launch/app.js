/* Road to 5: app logic. Everything is saved on this phone (localStorage). */
(function () {
  'use strict';
  var KEY = 'ts-launch-v1';
  var DEFAULTS = { name: 'Ben', OF: '99', OS: '149', HF: '149', HS: '199', HI: '1 in-person session a month with me at Trainsmart',
    START: 'Monday 4 January', HOPEN: 'February', BOOK: '', PAY: '', PAYH: '', APP: '', PLAN: '', FORM: '', target: '5' };
  var STATUSES = ['To send news', 'News sent', 'Chatting', 'Call booked', 'Signed: Online', 'Signed: Hybrid', 'Not now'];
  var TYPES = { old: 'Old client', contact: 'Friend / contact', lead: 'Got in touch' };
  var SOURCES = { coach: 'Asked about coaching', plan: 'Asked for the free plan', story: 'Replied to a story', waitlist: 'Joined the waitlist', referral: 'Referred by someone', other: 'Other' };
  var memoryOnly = false;
  var state = load();

  function load() {
    var s = null;
    try { s = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { memoryOnly = true; }
    s = s || {};
    s.checks = s.checks || {}; s.inputs = s.inputs || {}; s.contacts = s.contacts || []; s.doneDays = s.doneDays || {};
    s.settings = Object.assign({}, DEFAULTS, s.settings || {}); s.round = s.round || 1;
    if (!s.v || s.v < 2) { // the plan changed: start the ticks again, keep people and settings
      s.checks = {}; s.inputs = {}; s.doneDays = {}; s.round = 1;
      if (s.settings.PAYO && !s.settings.PAY) { s.settings.PAY = s.settings.PAYO; }
      var map = { 'To message': 'To send news', 'Messaged': 'News sent', 'Replied': 'Chatting' };
      s.contacts.forEach(function (c) {
        if (map[c.status]) { c.status = map[c.status]; }
        if (c.type === 'referral') { c.type = 'lead'; c.source = 'referral'; }
        if (STATUSES.indexOf(c.status) < 0) { c.status = c.type === 'lead' ? 'Chatting' : 'To send news'; }
      });
      s.v = 2;
    }
    if (s.v === 2) { // posts became ready-made graphics, so the step order changed: start the ticks again
      s.checks = {}; s.doneDays = {}; s.v = 3;
    }
    return s;
  }
  var saveTimer = null;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { memoryOnly = true; } }, 150);
  }

  // ---------- helpers ----------
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fill(t) {
    var st = state.settings;
    return String(t || '')
      .replace(/\{OF\}/g, st.OF).replace(/\{OS\}/g, st.OS).replace(/\{HF\}/g, st.HF).replace(/\{HS\}/g, st.HS)
      .replace(/\{HI\}/g, st.HI).replace(/\{HOPEN\}/g, st.HOPEN || 'February').replace(/\{START\}/g, st.START || 'Monday 4 January')
      .replace(/\{NAME\}/g, st.name || 'Ben')
      .replace(/\{BOOK\}/g, st.BOOK || '[your booking link]').replace(/\{PAY\}/g, st.PAY || '[your payment link]')
      .replace(/\{APP\}/g, st.APP || '[their app link]').replace(/\{PLAN\}/g, st.PLAN || '[your free plan link]')
      .replace(/\{FORM\}/g, st.FORM || '[your waitlist link]');
  }
  function today() { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function daysAgo(iso) { if (!iso) { return 999; } var a = new Date(iso + 'T12:00:00'), b = new Date(today() + 'T12:00:00'); return Math.round((b - a) / 864e5); }
  function sid(w, d, s) { return 'w' + w + 'd' + d + 's' + s; }
  function did(w, d) { return 'w' + w + 'd' + d; }
  function dayDone(w, d) { var st = WEEKS[w].days[d].steps; for (var i = 0; i < st.length; i++) { if (!state.checks[sid(w, d, i)]) { return false; } } return true; }
  function dayCount(w, d) { var st = WEEKS[w].days[d].steps, n = 0; for (var i = 0; i < st.length; i++) { if (state.checks[sid(w, d, i)]) { n++; } } return n; }
  function nextDay() { for (var w = 0; w < WEEKS.length; w++) { for (var d = 0; d < WEEKS[w].days.length; d++) { if (!dayDone(w, d)) { return { w: w, d: d }; } } } return null; }
  function totalDays() { var n = 0; WEEKS.forEach(function (wk) { n += wk.days.length; }); return n; }
  function doneDaysCount() { var n = 0; WEEKS.forEach(function (wk, w) { wk.days.forEach(function (_, d) { if (dayDone(w, d)) { n++; } }); }); return n; }
  function signed() { return state.contacts.filter(function (c) { return c.status.indexOf('Signed') === 0; }).length; }
  function firstName(n) { return String(n || '').trim().split(/\s+/)[0] || '[name]'; }
  function uid() { return 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function dayLabel(w, d) { var day = WEEKS[w].days[d]; return day.d + (state.round === 1 && day.date && day.d.indexOf(day.date) < 0 ? ' ' + day.date : ''); }
  function badgeClass(t) { return t === 'old' ? 'old' : t === 'lead' ? 'ref' : ''; }

  var COPYBUF = [];
  function copyBox(label, text) {
    var t = fill(text); var i = COPYBUF.push(t) - 1;
    return '<div class="copy">' + (label ? '<div class="copy-label">' + esc(label) + '</div>' : '') +
      '<div class="copy-text">' + esc(t) + '</div><button class="btn small" data-copy="' + i + '">Copy</button></div>';
  }
  function copyText(t) {
    var done = function () { toast('Copied'); };
    if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(t).then(done, function () { fallbackCopy(t); done(); }); }
    else { fallbackCopy(t); done(); }
  }
  function fallbackCopy(t) {
    var ta = document.createElement('textarea'); ta.value = t; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) { /* nothing more to try */ } document.body.removeChild(ta);
  }
  var toastTimer;
  function toast(msg) { var el = document.getElementById('toast'); el.textContent = msg; el.classList.add('on'); clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.classList.remove('on'); }, 1400); }

  function messageFor(c) {
    var id = c.type === 'lead' ? ({ plan: 'plan', story: 'story', waitlist: 'waitlist' }[c.source] || 'coach') : 'news';
    return fill(S(id).text).replace('[name]', firstName(c.name));
  }
  function newsQueue() { return state.contacts.filter(function (c) { return c.type !== 'lead' && c.status === 'To send news'; }); }
  function newsTotal() { return state.contacts.filter(function (c) { return c.type !== 'lead'; }).length; }
  function nudgeQueue() { return state.contacts.filter(function (c) { return c.status === 'Chatting' && !c.nudged && daysAgo(c.last) >= 3; }); }
  function chatting() { return state.contacts.filter(function (c) { return c.status === 'Chatting' || c.status === 'Call booked'; }); }

  // ---------- views ----------
  var view = document.getElementById('view');
  function renderHeader() { var s = signed(), t = Number(state.settings.target) || 5; document.getElementById('hdr-count').textContent = s + ' of ' + t + ' clients'; }

  function stepHTML(w, d, si, st) {
    var id = sid(w, d, si), done = !!state.checks[id];
    var h = '<div class="step' + (done ? ' done' : '') + '" id="' + id + '">' +
      '<button class="tick" data-tick="' + id + '" aria-pressed="' + done + '" aria-label="Mark step ' + (si + 1) + ' done">' + (done ? '&#10003;' : (si + 1)) + '</button><div class="grow">';
    if (st.t === 'post') {
      h += '<div class="kind">Feed post &middot; ' + esc(st.time) + '</div><div class="stitle">' + esc(st.code) + ': ' + esc(st.title) + '</div>' +
        '<div class="stext">1. Open the Week ' + st.week + ' folder below.\n2. Save the ' + st.slides + ' images that start "' + esc(st.code) + '" to your phone.\n3. In Instagram tap +, then Post. Pick all ' + st.slides + ' in order, slide 1 first.\n4. Paste the caption and share.</div>' +
        (st.note ? '<div class="note">' + esc(st.note) + '</div>' : '') +
        '<div style="margin-top:10px"><a class="btn small" target="_blank" rel="noopener" href="' + st.folder + '">Open Week ' + st.week + ' folder</a></div>' +
        copyBox('Caption', st.caption);
    } else if (st.t === 'story') {
      h += '<div class="kind">Story &middot; ' + esc(st.time) + '</div><div class="stitle">' + esc(st.code) + ': ' + esc(st.title) + '</div>' +
        '<div class="stext">1. Open the Week ' + st.week + ' folder below and save "' + esc(st.code) + ' story" to your phone.\n2. In Instagram tap +, then Story, and pick it.' + (st.sticker ? '\n3. ' + esc(st.sticker) : '') + '</div>' +
        (st.note ? '<div class="note">' + esc(st.note) + '</div>' : '') +
        '<div style="margin-top:10px"><a class="btn small" target="_blank" rel="noopener" href="' + st.folder + '">Open Week ' + st.week + ' folder</a></div>';
    } else {
      h += '<div class="stitle">' + esc(fill(st.title || '')) + '</div>';
      if (st.text) { h += '<div class="stext">' + esc(fill(st.text)) + '</div>'; }
      (st.copy || []).forEach(function (c) { if (c) { h += copyBox(c.label, c.text); } });
      (st.inputs || []).forEach(function (f) { h += inputHTML(f); });
      if (st.t === 'list') { h += listWidget(st); }
      if (st.t === 'news') { h += newsWidget(); }
      if (st.t === 'inbox') { h += inboxWidget(); }
      if (st.t === 'nudge') { h += nudgeWidget(); }
      if (st.t === 'restart') { h += '<button class="btn primary block" style="margin-top:10px" data-restart="1">Start the next round</button>'; }
      if (st.settings) { h += '<div style="margin-top:10px"><a class="btn small" href="#settings">Open Settings</a></div>'; }
    }
    if (st.m) { h += '<div><span class="chip">The Syatt &amp; Vacanti way</span></div>'; }
    return h + '</div></div>';
  }

  function inputHTML(f) {
    var v = f.setting ? (state.settings[f.setting] || '') : (state.inputs[f.id] == null ? '' : state.inputs[f.id]);
    var attr = f.setting ? 'data-set="' + f.setting + '"' : 'data-in="' + f.id + '"';
    var lab = '<label class="f" for="in-' + f.id + '">' + esc(f.label) + '<span class="saved" data-saved="' + f.id + '">Saved</span></label>';
    if (f.type === 'textarea') { return lab + '<textarea id="in-' + f.id + '" ' + attr + ' data-flash="' + f.id + '">' + esc(v) + '</textarea>'; }
    var num = f.type === 'number';
    return lab + '<input id="in-' + f.id + '" ' + attr + ' data-flash="' + f.id + '" type="' + (num ? 'number' : 'text') + '"' + (num ? ' inputmode="numeric" min="0"' : '') + ' value="' + esc(v) + '">';
  }

  function addForm(prefix, defType) {
    var types = defType === 'lead' ? ['lead', 'old', 'contact'] : ['old', 'contact', 'lead'];
    return '<div class="row" style="margin-top:10px;flex-wrap:wrap"><input type="text" id="' + prefix + '-name" placeholder="Name" style="flex:2;min-width:140px;margin:0" autocomplete="off">' +
      '<select id="' + prefix + '-type" style="flex:1;min-width:130px;margin:0">' + types.map(function (t) { return '<option value="' + t + '">' + TYPES[t] + '</option>'; }).join('') + '</select>' +
      '<select id="' + prefix + '-source" style="flex:1 1 100%;margin:0' + (defType === 'lead' ? '' : ';display:none') + '" aria-label="How they got in touch">' +
      Object.keys(SOURCES).map(function (k) { return '<option value="' + k + '">' + SOURCES[k] + '</option>'; }).join('') + '</select>' +
      '<button class="btn primary small" data-add="' + prefix + '">Add</button></div>';
  }

  function listWidget(st) {
    var n = newsTotal(), pct = Math.min(100, Math.round(n / st.target * 100));
    return '<div class="card" style="margin:10px 0 0;padding:12px"><div class="row"><strong class="grow">' + n + ' names added (aim: ' + st.target + '+)</strong><a href="#contacts" class="small">See all</a></div>' +
      '<div class="bar" style="margin-top:8px"><i style="width:' + pct + '%"></i></div>' + addForm('quick', 'old') + '</div>';
  }

  function newsWidget() {
    var q = newsQueue(), total = newsTotal(), sent = total - q.length;
    var h = '<div class="card" style="margin:10px 0 0;padding:12px"><div class="row"><strong class="grow">News sent: ' + sent + ' of ' + total + '</strong></div>' +
      '<div class="bar" style="margin:8px 0"><i style="width:' + (total ? sent / total * 100 : 0) + '%"></i></div>';
    if (!total) { h += '<div class="note">No old clients in People yet. Add them first (Week 1, Wednesday).</div>'; }
    else if (!q.length) { h += '<div class="muted small">Everyone has had your news. Nothing more to send: no follow-ups needed.</div>'; }
    q.forEach(function (c) {
      var i = COPYBUF.push(messageFor(c)) - 1;
      h += '<div class="mrow"><span class="cname grow">' + esc(c.name) + ' <span class="badge ' + badgeClass(c.type) + '">' + TYPES[c.type] + '</span></span>' +
        '<button class="btn small" data-copy="' + i + '">Copy message</button><button class="btn small good" data-news="' + c.id + '">Sent</button></div>';
    });
    return h + '</div>';
  }

  function inboxWidget() {
    var ch = chatting();
    var h = '<div class="card" style="margin:10px 0 0;padding:12px"><div class="copy-label">Someone got in touch? Add them</div>' + addForm('inbox', 'lead');
    if (ch.length) {
      h += '<div class="copy-label" style="margin-top:12px">Talking to you now (' + ch.length + ')</div>';
      ch.forEach(function (c) {
        var i = COPYBUF.push(messageFor(c)) - 1;
        h += '<div class="mrow"><span class="cname grow">' + esc(c.name) + ' <span class="small muted">' + esc(c.status === 'Call booked' ? 'call booked' : (SOURCES[c.source] || 'got in touch').toLowerCase()) + '</span></span>' +
          '<button class="btn small" data-copy="' + i + '">Copy reply</button><a class="btn small" href="#contacts">Update</a></div>';
      });
    }
    return h + '</div>';
  }

  function nudgeWidget() {
    var q = nudgeQueue();
    var h = '<div class="card" style="margin:10px 0 0;padding:12px">';
    if (!q.length) { h += '<div class="muted small">Nobody to nudge today. Tick this step and move on.</div>'; }
    q.forEach(function (c) {
      var i = COPYBUF.push(fill(S('nudge').text).replace('[name]', firstName(c.name))) - 1;
      h += '<div class="mrow"><span class="cname grow">' + esc(c.name) + ' <span class="small muted">last spoke ' + daysAgo(c.last) + ' days ago</span></span>' +
        '<button class="btn small" data-copy="' + i + '">Copy nudge</button><button class="btn small good" data-nudged="' + c.id + '">Sent</button></div>';
    });
    return h + '</div>';
  }

  function dayHeader(w, d, back) {
    var wk = WEEKS[w], day = wk.days[d], c = dayCount(w, d);
    return (back ? '<div style="margin-top:16px"><a href="#plan" class="small">&larr; Plan</a></div>' : '<div style="margin-top:20px" class="muted small">TODAY\'S JOB</div>') +
      '<h1 style="margin:4px 0 2px">Week ' + wk.n + ' · ' + esc(dayLabel(w, d)) + '</h1>' +
      '<div class="muted">' + esc(wk.name) + (day.mins ? ' · about ' + day.mins + ' minutes' : '') + '</div>' +
      '<div class="row" style="margin-top:10px"><div class="bar grow"><i id="daybar" style="width:' + (c / day.steps.length * 100) + '%"></i></div><span class="small muted" id="daycount">' + c + ' of ' + day.steps.length + '</span></div>';
  }

  function viewToday() {
    var nd = nextDay(), s = signed(), t = Number(state.settings.target) || 5;
    var h = '<div class="card hero" style="margin-top:16px"><div class="row"><div class="ring" style="--p:' + Math.min(100, s / t * 100) + '"><div><div><strong>' + s + '</strong><br><span>of ' + t + '</span></div></div></div>' +
      '<div class="grow"><div class="muted small">Online clients signed</div><h2 style="margin:4px 0">' + (s >= t ? 'Target hit!' : (t - s) + ' to go') + '</h2>' +
      '<div class="small muted">' + doneDaysCount() + ' of ' + totalDays() + ' days done' + (state.round > 1 ? ' · round ' + state.round : '') + '</div></div></div></div>';
    if (memoryOnly) { h += '<div class="note">This browser isn\'t letting the app save. Open the link in Safari or Chrome (not a private tab) so your ticks are kept.</div>'; }
    if (!nd) {
      view.innerHTML = h + '<div class="card" style="text-align:center"><div class="big-tick">&#10003;</div><h2>All 8 weeks done</h2><p class="muted">Go to Week 8, Friday and tap "Start the next round" to go again.</p><a class="btn primary" href="#plan">Open the plan</a></div>';
      return;
    }
    var wk = WEEKS[nd.w], day = wk.days[nd.d];
    h += dayHeader(nd.w, nd.d, false);
    if (nd.d === 0) { h += '<div class="card" style="padding:12px 14px"><div class="copy-label">This week\'s goal</div>' + esc(fill(wk.goal)) + '</div>'; }
    h += '<div class="muted small" style="margin-top:12px">Do the steps in order. Tap the number when each one is done.</div>';
    day.steps.forEach(function (st, si) { h += stepHTML(nd.w, nd.d, si, st); });
    h += '<p class="muted small" style="text-align:center;margin:18px 0">Behind the dates? No problem. This is simply your next day.<br>No energy? Just post a story and reply to anyone who messaged.</p>';
    view.innerHTML = h;
  }

  function viewDay(w, d) {
    var h = dayHeader(w, d, true);
    WEEKS[w].days[d].steps.forEach(function (st, si) { h += stepHTML(w, d, si, st); });
    view.innerHTML = h;
  }

  function viewPlan() {
    var nd = nextDay();
    var h = '<h1 style="margin-top:18px">Your 8 weeks</h1><p class="muted">Tap any day to open it. Yellow is your next day.</p>';
    WEEKS.forEach(function (wk, w) {
      var dd = 0; wk.days.forEach(function (_, d) { if (dayDone(w, d)) { dd++; } });
      h += '<details class="card wk"' + (nd && nd.w === w ? ' open' : '') + '><summary><div class="row"><div class="grow"><div class="muted small">WEEK ' + wk.n + (state.round === 1 ? ' · ' + esc(wk.dates) : '') + '</div><h3>' + esc(wk.name) + '</h3></div><div class="small muted">' + dd + '/' + wk.days.length + '</div></div>' +
        '<div class="daybar">' + wk.days.map(function (_, d) { return '<i class="' + (dayDone(w, d) ? 'done' : (nd && nd.w === w && nd.d === d ? 'now' : '')) + '"></i>'; }).join('') + '</div></summary>' +
        '<p class="small muted" style="margin:10px 0 4px">' + esc(fill(wk.goal)) + '</p><div class="dlist">' +
        wk.days.map(function (day, d) {
          var cls = dayDone(w, d) ? 'done' : (nd && nd.w === w && nd.d === d ? 'now' : '');
          return '<a href="#d-' + w + '-' + d + '"><span class="dot ' + cls + '"></span><span class="grow">' + esc(dayLabel(w, d)) + '</span><span class="small muted">' + dayCount(w, d) + '/' + day.steps.length + '</span></a>';
        }).join('') + '</div></details>';
    });
    view.innerHTML = h;
  }

  var cFilter = 'All';
  function viewContacts() {
    var counts = { All: state.contacts.length };
    STATUSES.forEach(function (s) { counts[s] = 0; });
    state.contacts.forEach(function (c) { counts[c.status] = (counts[c.status] || 0) + 1; });
    var list = state.contacts.filter(function (c) { return cFilter === 'All' || c.status === cFilter; });
    var h = '<h1 style="margin-top:18px">People</h1><p class="muted">Two kinds of people go here: old clients and contacts (they get your news once), and anyone who gets in touch with you. Nobody else gets a message.</p>' +
      '<div class="card">' + addForm('main', 'old') + '</div>' +
      '<div class="filters">' + ['All'].concat(STATUSES).map(function (s) { return '<button data-filter="' + esc(s) + '" class="' + (cFilter === s ? 'on' : '') + '">' + esc(s) + ' (' + (counts[s] || 0) + ')</button>'; }).join('') + '</div>' +
      '<div class="card" style="padding:8px 14px">';
    if (!list.length) { h += '<div class="empty">' + (state.contacts.length ? 'Nobody here yet.' : 'Add your first name above. Start with old clients.') + '</div>'; }
    list.forEach(function (c) {
      var i = COPYBUF.push(messageFor(c)) - 1;
      h += '<div class="crow"><button class="star' + (c.star ? ' on' : '') + '" data-star="' + c.id + '" aria-label="Star ' + esc(c.name) + '">&#9733;</button>' +
        '<div class="grow"><div class="cname">' + esc(c.name) + '</div><span class="badge ' + badgeClass(c.type) + '">' + TYPES[c.type] + '</span>' +
        (c.type === 'lead' && c.source ? ' <span class="small muted">' + esc(SOURCES[c.source] || '') + '</span>' : '') +
        (c.last ? '<div class="small muted">last contact ' + (daysAgo(c.last) === 0 ? 'today' : daysAgo(c.last) + 'd ago') + '</div>' : '') + '</div>' +
        '<div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end"><select class="cstatus" data-status="' + c.id + '" aria-label="Status for ' + esc(c.name) + '">' +
        STATUSES.map(function (s) { return '<option' + (s === c.status ? ' selected' : '') + '>' + s + '</option>'; }).join('') + '</select>' +
        '<div class="row" style="gap:6px"><button class="btn small" data-copy="' + i + '">Copy ' + (c.type === 'lead' ? 'reply' : 'news') + '</button><button class="btn small" data-del="' + c.id + '" aria-label="Remove ' + esc(c.name) + '">&times;</button></div></div></div>';
    });
    view.innerHTML = h + '</div>';
  }

  function viewScripts() {
    var st = state.settings;
    var h = '<h1 style="margin-top:18px">Scripts</h1><p class="muted">Everything you send or say, ready to copy. Change the [brackets] each time.</p>';
    h += '<div class="card"><h3>Your links</h3>' +
      [['Call booking link', st.BOOK], ['Payment link (£' + st.OF + ')', st.PAY], ['Free January plan', st.PLAN], ['Waitlist form', st.FORM]].map(function (l) {
        return l[1] ? copyBox(l[0], l[1]) : '<div class="note">' + esc(l[0]) + ': not added yet. <a href="#settings">Add it in Settings</a>.</div>';
      }).join('') + '</div>';
    var groups = []; SCRIPTS.forEach(function (s) { if (groups.indexOf(s.group) < 0) { groups.push(s.group); } });
    groups.forEach(function (g) {
      h += '<div class="card"><h3>' + esc(g) + '</h3>';
      SCRIPTS.filter(function (s) { return s.group === g; }).forEach(function (s) { h += copyBox(s.label, s.text); });
      h += '</div>';
    });
    view.innerHTML = h;
  }

  function viewMore() {
    var cs = state.contacts, by = function (f) { return cs.filter(f).length; };
    var inTouch = by(function (c) { return c.type === 'lead'; }), news = by(function (c) { return c.type !== 'lead' && c.status !== 'To send news'; });
    var calls = by(function (c) { return ['Call booked', 'Signed: Online', 'Signed: Hybrid'].indexOf(c.status) > -1; });
    var so = by(function (c) { return c.status === 'Signed: Online'; }), sh = by(function (c) { return c.status === 'Signed: Hybrid'; });
    var h = '<h1 style="margin-top:18px">Progress</h1>' +
      '<div class="card"><h3>From your People list</h3><div class="stat" style="margin-top:10px"><div><strong>' + inTouch + '</strong><span>Got in touch</span></div><div><strong>' + calls + '</strong><span>Calls</span></div><div><strong>' + news + '</strong><span>News sent</span></div></div>' +
      '<div class="stat" style="margin-top:10px"><div><strong>' + so + '</strong><span>Online clients</span></div><div><strong>' + sh + '</strong><span>Hybrid clients</span></div><div><strong>' + doneDaysCount() + '</strong><span>Days done</span></div></div></div>';
    h += '<div class="card"><h3>Your Sunday numbers</h3><table><tr><th>Week</th><th>Got in touch</th><th>Calls</th><th>Clients</th></tr>';
    [2, 4, 5, 6, 7].forEach(function (w) {
      var g = function (k) { var v = state.inputs['w' + w + '_' + k]; return v === undefined || v === '' ? '&ndash;' : esc(v); };
      h += '<tr><td>Week ' + w + '</td><td>' + g('in') + '</td><td>' + g('calls') + '</td><td>' + g('clients') + '</td></tr>';
    });
    h += '</table><p class="small muted">Fill these in on each Sunday check-in.</p></div>';
    h += '<div class="card"><h3>Your mentors</h3><p><strong>' + esc(MENTOR.name) + '</strong></p><p class="small muted">' + esc(MENTOR.who) + '</p>' +
      '<div class="copy-label" style="margin-top:12px">Their rules</div><ol style="margin:6px 0 0;padding-left:20px">' + MENTOR.rules.map(function (r) { return '<li style="margin:4px 0">' + esc(r) + '</li>'; }).join('') + '</ol>' +
      '<div class="copy-label" style="margin-top:12px">Learn from them free</div><ul style="margin:6px 0 0;padding-left:20px">' + MENTOR.free.map(function (r) { return '<li style="margin:4px 0" class="small">' + esc(r) + '</li>'; }).join('') + '</ul>' +
      '<p class="small muted" style="margin-top:12px">Want a different mentor? Ask Claude in your chat and the plan will be rebuilt around them.</p></div>';
    h += '<div class="card"><a class="btn block" href="#settings">Settings, prices and backup</a></div>';
    view.innerHTML = h;
  }

  function viewSettings() {
    var st = state.settings;
    var f = function (k, label, type, help) {
      return '<label class="f" for="set-' + k + '">' + esc(label) + '</label><input id="set-' + k + '" data-set="' + k + '" type="' + (type === 'number' ? 'number' : 'text') + '"' + (type === 'number' ? ' inputmode="decimal"' : type === 'url' ? ' inputmode="url" autocapitalize="off"' : '') + ' value="' + esc(st[k]) + '">' + (help ? '<div class="small muted" style="margin-top:4px">' + help + '</div>' : '');
    };
    view.innerHTML = '<div style="margin-top:16px"><a href="#more" class="small">&larr; Progress</a></div><h1 style="margin:8px 0">Settings</h1>' +
      '<div class="card"><h3>Online Coaching</h3><p class="small muted">Prices and dates fill into every message and script automatically.</p>' +
      f('START', 'Start date for your first clients', 'text') + f('OF', 'Founding price (£ a month, first 5 clients)', 'number') + f('OS', 'Price after the first 5 (£ a month)', 'number') + '</div>' +
      '<div class="card"><h3>Hybrid Coaching</h3>' + f('HOPEN', 'Hybrid opens in', 'text') + f('HF', 'Hybrid price (£ a month)', 'number') + f('HS', 'Hybrid price later (£ a month)', 'number') +
      f('HI', 'What Hybrid adds on top of Online', 'text', 'Finishes the sentence "...the same, plus ___". Boxing stays in person only.') + '</div>' +
      '<div class="card"><h3>Your links</h3>' + f('BOOK', 'Call booking link', 'url') + f('PAY', 'Online payment link', 'url') + f('PAYH', 'Hybrid payment link (for February)', 'url') +
      f('PLAN', 'Free January plan link', 'url') + f('FORM', 'Waitlist form link', 'url') +
      f('APP', 'Client app link', 'url', 'Each client has their own private link, so you can leave this blank and paste theirs each time.') +
      f('name', 'Your first name', 'text') + f('target', 'Client target', 'number') + '</div>' +
      '<div class="card"><h3>Backup</h3><p class="small muted">Your ticks, people and notes are saved on this phone only. Copy a backup now and then and keep it in your notes.</p>' +
      '<button class="btn block" data-backup="1">Copy backup</button><label class="f" for="restore">Restore a backup (paste it here)</label><textarea id="restore"></textarea><button class="btn block" style="margin-top:8px" data-restore="1">Restore</button>' +
      '<hr><button class="btn block" data-wipe="1" style="color:var(--bad)">Start again from scratch</button></div>';
  }

  // ---------- routing ----------
  function route() {
    COPYBUF = [];
    var hsh = (location.hash || '#today').slice(1), nav = hsh;
    var m = /^d-(\d+)-(\d+)$/.exec(hsh);
    if (m && WEEKS[+m[1]] && WEEKS[+m[1]].days[+m[2]]) { viewDay(+m[1], +m[2]); nav = 'plan'; }
    else if (hsh === 'plan') { viewPlan(); }
    else if (hsh === 'contacts') { viewContacts(); }
    else if (hsh === 'scripts') { viewScripts(); }
    else if (hsh === 'more') { viewMore(); }
    else if (hsh === 'settings') { viewSettings(); nav = 'more'; }
    else { viewToday(); nav = 'today'; }
    document.querySelectorAll('[data-nav]').forEach(function (a) { a.classList.toggle('on', a.dataset.nav === nav); });
    renderHeader();
  }
  function rerender() { var y = window.scrollY; route(); window.scrollTo(0, y); }
  window.addEventListener('hashchange', function () { route(); window.scrollTo(0, 0); });

  // ---------- actions ----------
  function setTick(id, on) {
    var m = /^w(\d+)d(\d+)s(\d+)$/.exec(id); if (!m) { return; }
    var w = +m[1], d = +m[2], wasDone = dayDone(w, d);
    if (on) { state.checks[id] = true; } else { delete state.checks[id]; }
    var nowDone = dayDone(w, d);
    if (nowDone && !wasDone) { state.doneDays[did(w, d)] = today(); }
    if (!nowDone) { delete state.doneDays[did(w, d)]; }
    save();
    var el = document.getElementById(id);
    if (el) { el.classList.toggle('done', on); var b = el.querySelector('.tick'); b.innerHTML = on ? '&#10003;' : (Number(m[3]) + 1); b.setAttribute('aria-pressed', on); }
    var day = WEEKS[w].days[d], c = dayCount(w, d), bar = document.getElementById('daybar'), cnt = document.getElementById('daycount');
    if (bar) { bar.style.width = (c / day.steps.length * 100) + '%'; }
    if (cnt) { cnt.textContent = c + ' of ' + day.steps.length; }
    if (on && navigator.vibrate) { try { navigator.vibrate(15); } catch (e) { /* not supported */ } }
    if (nowDone && !wasDone) { celebrate(w, d); }
    renderHeader();
  }

  function celebrate(w, d) {
    var nd = nextDay(), day = WEEKS[w].days[d];
    var last = d === WEEKS[w].days.length - 1;
    document.getElementById('cel-title').textContent = last ? 'Week ' + WEEKS[w].n + ' done!' : day.d + ' done!';
    document.getElementById('cel-text').textContent = nd ? 'Next up: Week ' + WEEKS[nd.w].n + ', ' + dayLabel(nd.w, nd.d) + '.' : 'That\'s all 8 weeks. Incredible work.';
    document.getElementById('celebrate').classList.add('on');
  }
  document.getElementById('cel-btn').addEventListener('click', function () {
    document.getElementById('celebrate').classList.remove('on');
    if (location.hash === '#today' || !location.hash) { route(); window.scrollTo(0, 0); } else { location.hash = '#today'; }
  });

  function addPerson(prefix) {
    var ni = document.getElementById(prefix + '-name'), ti = document.getElementById(prefix + '-type'), si = document.getElementById(prefix + '-source');
    var name = (ni.value || '').trim(); if (!name) { ni.focus(); return; }
    var type = ti.value, lead = type === 'lead';
    state.contacts.push({ id: uid(), name: name, type: type, source: lead ? si.value : null, star: false, status: lead ? 'Chatting' : 'To send news', last: lead ? today() : null, added: Date.now() });
    save(); toast('Added ' + firstName(name));
    var keep = { type: type, source: si.value };
    rerender();
    var n2 = document.getElementById(prefix + '-name'), t2 = document.getElementById(prefix + '-type'), s2 = document.getElementById(prefix + '-source');
    if (t2) { t2.value = keep.type; } if (s2) { s2.value = keep.source; s2.style.display = keep.type === 'lead' ? '' : 'none'; } if (n2) { n2.focus(); }
    autoTickLists();
  }
  function autoTickLists() {
    WEEKS.forEach(function (wk, w) { wk.days.forEach(function (day, d) { day.steps.forEach(function (st, si) {
      if (st.t === 'list' && newsTotal() >= st.target && !state.checks[sid(w, d, si)] && document.getElementById(sid(w, d, si))) { setTick(sid(w, d, si), true); }
    }); }); });
  }
  function findC(id) { for (var i = 0; i < state.contacts.length; i++) { if (state.contacts[i].id === id) { return state.contacts[i]; } } return null; }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('button, a'); if (!t) { return; }
    var ds = t.dataset;
    if (ds.tick) { setTick(ds.tick, !state.checks[ds.tick]); return; }
    if (ds.copy !== undefined) { copyText(COPYBUF[+ds.copy]); return; }
    if (ds.add) { addPerson(ds.add); return; }
    if (ds.news) { var c = findC(ds.news); if (c) { c.status = 'News sent'; c.last = today(); save(); toast('News sent to ' + firstName(c.name)); } rerender(); return; }
    if (ds.nudged) { var n = findC(ds.nudged); if (n) { n.nudged = true; n.last = today(); save(); toast('Nudge sent'); } rerender(); return; }
    if (ds.star) { var s = findC(ds.star); if (s) { s.star = !s.star; save(); } rerender(); return; }
    if (ds.del) { var dc = findC(ds.del); if (dc && confirm('Remove ' + dc.name + ' from People?')) { state.contacts = state.contacts.filter(function (x) { return x.id !== ds.del; }); save(); rerender(); } return; }
    if (ds.filter) { cFilter = ds.filter; rerender(); return; }
    if (ds.restart) {
      if (!confirm('Untick the Launch week and weeks 5-8 so you can run them again? Your people, numbers and notes are kept.')) { return; }
      var again = [1, 4, 5, 6, 7];
      [state.checks, state.doneDays].forEach(function (obj) { Object.keys(obj).forEach(function (k) { var m = /^w(\d+)d/.exec(k); if (m && again.indexOf(+m[1]) > -1) { delete obj[k]; } }); });
      state.round += 1; save(); toast('Round ' + state.round + ' ready'); location.hash = '#today'; return;
    }
    if (ds.backup) { copyText(JSON.stringify(state)); return; }
    if (ds.restore) {
      try {
        var data = JSON.parse(document.getElementById('restore').value);
        if (!data || typeof data !== 'object' || !data.checks) { throw new Error('bad'); }
        localStorage.setItem(KEY, JSON.stringify(data)); state = load(); save(); toast('Backup restored'); rerender();
      } catch (err) { toast('That backup didn\'t work'); }
      return;
    }
    if (ds.wipe) {
      if (confirm('Delete all your ticks, people and notes on this phone and start again?')) {
        state = { v: 3, checks: {}, inputs: {}, contacts: [], doneDays: {}, settings: Object.assign({}, DEFAULTS), round: 1 }; save(); location.hash = '#today'; route();
      }
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target.id && /-name$/.test(e.target.id)) { e.preventDefault(); addPerson(e.target.id.replace(/-name$/, '')); }
  });

  var savedTimers = {};
  function flashSaved(id) { var el = document.querySelector('[data-saved="' + id + '"]'); if (!el) { return; } el.classList.add('on'); clearTimeout(savedTimers[id]); savedTimers[id] = setTimeout(function () { el.classList.remove('on'); }, 1000); }
  function onEdit(e) {
    var t = e.target;
    if (t.dataset.in) { state.inputs[t.dataset.in] = t.value; save(); }
    if (t.dataset.set) { state.settings[t.dataset.set] = t.value.trim(); save(); renderHeader(); }
    if (t.dataset.flash) { flashSaved(t.dataset.flash); }
    if (/-type$/.test(t.id || '')) { var src = document.getElementById(t.id.replace(/-type$/, '-source')); if (src) { src.style.display = t.value === 'lead' ? '' : 'none'; } }
  }
  document.addEventListener('input', onEdit);
  document.addEventListener('change', function (e) {
    var t = e.target;
    onEdit(e);
    if (t.dataset.status) { var c = findC(t.dataset.status); if (c) { c.status = t.value; c.last = today(); save(); toast(firstName(c.name) + ': ' + t.value); rerender(); } }
  });

  route();
})();
