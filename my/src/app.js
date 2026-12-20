/* ==========================================================================
   PRIMALMORPH 내 개체함 (/my/) — 손님용 사육·번식 포털
   --------------------------------------------------------------------------
   - Google 로그인(GIS) → 서버에서 id_token 검증
   - 내 개체(연동/개인) · 크루 공유 토글 · 3종 QR 라벨
   - 허스번드리: 급여·체중·탈피 + 메이팅·산란·해칭, 산란 예정창/해칭 D-day
   원본입니다. 배포는 build.py → dist/app.min.js 로 합니다.
   ========================================================================== */
(function () {
  'use strict';

  var CFG = window.GD_MY_CONFIG || {};
  var API = String(CFG.API || '');
  var CLIENT = String(CFG.GOOGLE_CLIENT_ID || '');
  var SITE = String(CFG.SITE || 'https://primalmorph.github.io');
  var LS = 'gd_my_auth_v1';

  var TYPES = [
    { id: 'feeding', name: 'Feeding', ic: '🍽️' },
    { id: 'weight', name: 'Weight', ic: '⚖️' },
    { id: 'shed', name: 'Shed', ic: '🌿' },
    { id: 'mating', name: 'Mating', ic: '💞' },
    { id: 'laying', name: 'Laying', ic: '🥚' },
    { id: 'hatching', name: 'Hatching', ic: '🐣' },
    { id: 'note', name: 'Note', ic: '📝' }
  ];
  var FOODS = ['슈퍼푸드', '귀뚜라미', '밀웜', '두비아', '기타'];
  var REACTIONS = ['잘 먹음', '보통', '무반응', '거식'];
  var SHEDS = ['완전', '부분', '부전'];
  var SHED_BODY = ['전신', '부분'];
  var METHODS = ['자연', '인공'];
  var EGG_STATE = ['정상', '중지란', '곰팡이'];
  var SEX = [{ v: 'male', t: 'Male ♂' }, { v: 'female', t: 'Female ♀' }, { v: '', t: 'Unsexed' }];
  /* 저장값은 그대로 두고 화면에서만 영문으로 보여 준다 */
  var VIEW = {
    '슈퍼푸드': 'Superfood', '귀뚜라미': 'Cricket', '밀웜': 'Mealworm', '두비아': 'Dubia', '기타': 'Other',
    '잘 먹음': 'Good', '보통': 'Fair', '무반응': 'None', '거식': 'Refused',
    '완전': 'Complete', '부분': 'Partial', '부전': 'Incomplete', '전신': 'Full body',
    '자연': 'Natural', '인공': 'Assisted',
    '정상': 'Fertile', '중지란': 'Slug', '곰팡이': 'Mold',
    '수컷': 'Male', '암컷': 'Female', '미구분': 'Unsexed'
  };
  function view(v) { return VIEW[v] || v; }

  /* ---------------- 케어노트 (Care Note) ----------------
     5개 항목: 피딩일정 · 피딩방법 · 주먹이 · 사료명 · 영양제
     GAS(My.gs) 스키마를 건드리지 않고 notes 컬럼에 구조화 블록으로 저장한다.
     예) 입양일 2026-12-01 · 부 Zeus · 모 Cuma · 케어노트 ▸ 피딩일정: 주 2~3회 ｜ 피딩방법: 자율급여 ｜ ... */
  var CARE_FIELDS = [
    { key: 'schedule', label: 'Feeding Schedule', ph: '2–3× a week', ko: '피딩일정',
      presets: ['2–3× a week', 'Every other day', '3–4× a week', 'Once a week'] },
    { key: 'method', label: 'Feeding Method', ph: 'Free-feed · Tweezers', ko: '피딩방법',
      presets: ['Free-feed', 'Tweezers', 'Hand-feeding', 'Free-feed · Tweezers'] },
    { key: 'staple', label: 'Staple Diet', ph: 'Superfood · Crickets', ko: '주먹이',
      presets: ['Superfood', 'Crickets', 'Superfood · Crickets', 'Mealworms', 'Dubia'] },
    { key: 'diet', label: 'Diet / Brand', ph: 'Pangea Insect · Repashy', ko: '사료명',
      presets: ['Pangea Insect', 'Repashy', 'Superfood', 'Pangea Fig & Insects'] },
    { key: 'supp', label: 'Supplements', ph: 'Calcium + D3 once a week', ko: '영양제',
      presets: ['Calcium + D3 weekly', 'Calcium + D3 twice a week', 'Repashy Calcium Plus', 'Not needed'] }
  ];
  var CARE_MARK = '케어노트 ▸ ';
  var CARE_SEP = ' ｜ ';

  var LAY_FROM = 21, LAY_TO = 45;         /* 메이팅 → 산란 예정창 */
  var HATCH_DUE = 60, HATCH_MIN = 55, HATCH_MAX = 75, HATCH_WARN = 70;

  var S = {
    token: '', ident: null, owner: null, geckos: [], records: [],
    demo: false, preview: '', status: '', tab: 'geckos', geckoId: '', recType: 'feeding',
    pick: {}, busy: false, labelFocus: '', pendingReg: null
  };

  /* ---------------- 유틸 ---------------- */
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function todayISO() { var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function toDate(iso) {
    var m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return null;
    return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  }
  function addDays(iso, n) {
    var d = toDate(iso);
    if (!d) return '';
    d.setDate(d.getDate() + n);
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function daysBetween(a, b) {
    var da = toDate(a), db = toDate(b);
    if (!da || !db) return null;
    return Math.round((db - da) / 86400000);
  }
  function fmtDot(iso) {
    var m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
    return m ? m[1] + '.' + m[2] + '.' + m[3] : String(iso || '');
  }
  function fmtShort(iso) {
    var m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
    return m ? m[2].replace(/^0/, '') + '/' + m[3] : String(iso || '');
  }
  function dday(iso) {
    var n = daysBetween(todayISO(), iso);
    if (n === null) return '';
    if (n === 0) return 'D-DAY';
    return n > 0 ? 'D-' + n : 'D+' + Math.abs(n);
  }
  function sexMark(v) {
    var t = String(v || '').toLowerCase();
    if (t === 'male' || t === 'm' || t === '수컷') return '♂';
    if (t === 'female' || t === 'f' || t === '암컷') return '♀';
    return '·';
  }
  function sexText(v) {
    var t = String(v || '').toLowerCase();
    if (t === 'male' || t === 'm' || t === '수컷') return 'Male';
    if (t === 'female' || t === 'f' || t === '암컷') return 'Female';
    return 'Unsexed';
  }
  function toast(msg) {
    var t = $('lbToast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('on');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.classList.remove('on'); }, 2600);
  }
  function msg(id, text, kind) {
    var el = $(id);
    if (!el) return;
    el.textContent = text || '';
    el.className = 'msg' + (kind ? ' ' + kind : '');
  }
  function decodeJwt(t) {
    try {
      var p = String(t).split('.')[1];
      if (!p) return null;
      var b = p.replace(/-/g, '+').replace(/_/g, '/');
      while (b.length % 4) b += '=';
      return JSON.parse(decodeURIComponent(escape(atob(b))));
    } catch (e) { return null; }
  }

  /* ---------------- 서버 ---------------- */
  function api(action, extra) {
    if (!API) return Promise.reject(new Error('Server address is not set.'));
    var body = {};
    body.action = action;
    if (S.token) body.id_token = S.token;
    if (extra) Object.keys(extra).forEach(function (k) { body[k] = extra[k]; });
    return fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(body),
      redirect: 'follow'
    }).then(function (r) { return r.text(); })
      .then(function (txt) {
        var d;
        try { d = JSON.parse(txt); } catch (e) { throw new Error('Could not read the server response.'); }
        if (!d || !d.ok) throw new Error((d && d.error) || 'Request failed.');
        return d;
      });
  }

  /* ---------------- 인증 ---------------- */
  function loadAuth() {
    try {
      var a = JSON.parse(localStorage.getItem(LS) || 'null');
      if (a && a.token && a.exp && a.exp > Date.now() + 60000) return a;
    } catch (e) {}
    return null;
  }
  function saveAuth(token) {
    var p = decodeJwt(token) || {};
    var a = { token: token, exp: Number(p.exp || 0) * 1000, name: p.name || '', email: p.email || '',
      picture: p.picture || '', sub: p.sub || '' };
    try { localStorage.setItem(LS, JSON.stringify(a)); } catch (e) {}
    return a;
  }
  function clearAuth() { try { localStorage.removeItem(LS); } catch (e) {} }

  function initGoogle() {
    if (!CLIENT) {
      $('gbtn').innerHTML = '<p class="tiny" style="padding:10px 0">Sign-in appears after <b>GOOGLE_CLIENT_ID</b> is set.</p>';
      return;
    }
    var s = document.createElement('script');
    s.src = 'https://accounts.google.com/gsi/client';
    s.async = true;
    s.defer = true;
    s.onload = function () {
      try {
        google.accounts.id.initialize({
          client_id: CLIENT,
          callback: onCredential,
          auto_select: false,
          cancel_on_tap_outside: true
        });
        google.accounts.id.renderButton($('gbtn'), {
          theme: 'filled_black', size: 'large', shape: 'pill',
          text: 'signin_with', logo_alignment: 'left', width: 300
        });
      } catch (e) {
        $('gbtn').innerHTML = '<p class="tiny" style="color:var(--red)">Could not load Google sign-in: ' + esc(e.message) + '</p>';
      }
    };
    s.onerror = function () {
      $('gbtn').innerHTML = '<p class="tiny" style="color:var(--red)">Could not load the Google script. Check the network.</p>';
    };
    document.head.appendChild(s);
  }

  function onCredential(resp) {
    var token = resp && resp.credential;
    if (!token) return;
    S.token = token;
    var p = decodeJwt(token) || {};
    S.ident = p;
    enterApp();
  }

  /* ---------------- 데이터 ---------------- */
  /* my_me 응답을 화면 상태로 반영한다. status(pending·approved·blocked)에 따라 화면을 고른다. */
  function applyMe(d) {
    S.owner = d.owner || S.owner || {
      display_name: (S.ident && S.ident.name) || '', email: (S.ident && S.ident.email) || '', phone: '', memo: ''
    };
    S.status = String(d.status || (S.owner && S.owner.status) || 'approved');
    S.geckos = d.geckos || [];
    S.records = d.records || [];
    if (S.status === 'approved') { showApp(); renderAll(); resumePendingReg(); }
    else if (S.status === 'blocked') showBlocked();
    else showPending();
    return S.status;
  }

  function loadAll() {
    return api('my_me').then(applyMe);
  }

  function enterApp() {
    if (S.demo) { renderAll(); return; }
    msg('recMsg', '');
    api('my_me').then(function (d) {
      var a = saveAuth(S.token);
      S.ident = S.ident || decodeJwt(S.token);
      if (!d.owner) d.owner = { display_name: a.name, email: a.email, phone: '' };
      applyMe(d);
    }).catch(function (e) {
      clearAuth();
      S.token = '';
      showGate();
      msg('gateNote', e.message, 'err');
      if (/CLIENT_ID/.test(e.message)) showCfgBanner(true);
    });
  }

  function showGate() {
    $('gate').hidden = false;
    $('app').hidden = true;
    $('userChip').hidden = true;
    if ($('pending')) $('pending').hidden = true;
    if ($('blocked')) $('blocked').hidden = true;
  }
  function showApp() {
    $('gate').hidden = true;
    $('app').hidden = false;
    $('userChip').hidden = false;
    if ($('pending')) $('pending').hidden = true;
    if ($('blocked')) $('blocked').hidden = true;
  }

  /* ---------------- 멤버십 승인 게이트 ---------------- */
  function showPending() {
    $('gate').hidden = true;
    $('app').hidden = true;
    if ($('blocked')) $('blocked').hidden = true;
    $('pending').hidden = false;
    $('userChip').hidden = true;
    var o = S.owner || {};
    var nm = o.display_name || (S.ident && S.ident.name) || '';
    $('userName').textContent = nm || 'My account';
    $('userAv').textContent = String(nm || '·').slice(0, 1);
    $('pendName').value = nm;
    $('pendPhone').value = o.phone || '';
    $('pendMemo').value = o.memo || '';
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function showBlocked() {
    $('gate').hidden = true;
    $('app').hidden = true;
    if ($('pending')) $('pending').hidden = true;
    $('blocked').hidden = false;
    $('userChip').hidden = true;
    var nm = (S.owner && S.owner.display_name) || (S.ident && S.ident.name) || '';
    $('userName').textContent = nm || 'My account';
    $('userAv').textContent = String(nm || '·').slice(0, 1);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function savePending() {
    if (S.demo || S.preview) { toast('Preview only'); return; }
    var name = $('pendName').value.trim();
    if (!name) { msg('pendMsg', 'Enter a name.', 'err'); return; }
    var btn = $('pendSave');
    btn.disabled = true;
    msg('pendMsg', 'Saving…');
    api('my_update_owner', {
      display_name: name,
      phone: $('pendPhone').value.trim(),
      memo: $('pendMemo').value.trim()
    }).then(function (d) {
      S.owner = d.owner || S.owner;
      msg('pendMsg', 'Saved. The crew will review it.', 'ok');
      toast('Request saved');
    }).catch(function (e) { msg('pendMsg', e.message, 'err'); })
      .then(function () { btn.disabled = false; });
  }

  function refreshApproval() {
    if (S.demo || S.preview) { toast('Preview · not a real account'); return; }
    var btn = $('pendRefresh');
    btn.disabled = true;
    msg('pendMsg', 'Checking…');
    api('my_me').then(function (d) {
      var st = applyMe(d);
      if (st === 'pending') msg('pendMsg', 'Still pending. Ask the crew.', '');
      else if (st === 'blocked') msg('pendMsg', 'Access is restricted. Contact the crew.', 'err');
    }).catch(function (e) { msg('pendMsg', e.message, 'err'); })
      .then(function () { btn.disabled = false; });
  }

  function showGatePreview(kind) {
    S.preview = kind;
    S.ident = { name: 'Preview guest', email: 'preview@primalmorph', picture: '' };
    S.owner = {
      display_name: 'Preview guest', email: 'preview@primalmorph', phone: '', memo: '',
      status: kind === 'blocked' ? 'blocked' : 'pending'
    };
    if (kind === 'blocked') showBlocked(); else showPending();
    toast('Preview · not a real account');
  }

  function showCfgBanner(on) {
    $('cfgBanner').hidden = !on;
  }

  /* ---------------- 렌더 ---------------- */
  function renderAll() {
    renderHead();
    renderStats();
    renderGeckos();
    renderHusbandry();
    renderSettings();
    if (S.geckoId) renderDetail();
    renderLabels();
    switchTab(S.tab);
  }

  function renderHead() {
    var name = (S.owner && S.owner.display_name) || (S.ident && S.ident.name) || 'My account';
    var mail = (S.owner && S.owner.email) || (S.ident && S.ident.email) || '';
    $('whoName').textContent = name;
    $('whoMail').textContent = S.demo ? 'Preview · not saved' : mail;
    $('userChip').hidden = false;
    $('userName').textContent = name;
    var av = $('userAv');
    var pic = (S.owner && S.owner.picture) || (S.ident && S.ident.picture) || '';
    if (pic) av.innerHTML = '<img src="' + esc(pic) + '" alt="">';
    else av.textContent = String(name).slice(0, 1);
  }

  function renderStats() {
    var active = 0;
    S.geckos.forEach(function (g) { var b = breeding(g); if (b.state) active++; });
    var shared = S.geckos.filter(function (g) { return g.share_with_crew; }).length;
    $('statRow').innerHTML =
      '<div class="stat"><div class="k">Specimens</div><div class="v">' + S.geckos.length + '</div></div>' +
      '<div class="stat"><div class="k">Breeding</div><div class="v">' + active + '</div></div>' +
      '<div class="stat"><div class="k">Shared</div><div class="v">' + shared + '</div></div>';
  }

  function geckoById(id) {
    for (var i = 0; i < S.geckos.length; i++) if (S.geckos[i].gecko_id === id) return S.geckos[i];
    return null;
  }
  function recordsOf(id) {
    return S.records.filter(function (r) { return r.gecko_id === id; });
  }
  function lastRecord(g) { return recordsOf(g.gecko_id)[0] || null; }

  function renderGeckos() {
    var box = $('geckoList');
    $('geckoEmpty').hidden = S.geckos.length > 0;
    box.innerHTML = S.geckos.map(function (g) {
      var lr = lastRecord(g);
      var bits = [];
      if (g.morph) bits.push(esc(g.morph));
      bits.push(sexText(g.sex));
      if (g.weight_g) bits.push('<b>' + esc(g.weight_g) + 'g</b>');
      if (g.hatch_date) bits.push('Hatched ' + fmtDot(g.hatch_date));
      return '<article class="gcard" data-id="' + esc(g.gecko_id) + '">' +
        '<div class="ph">' + (g.photo_url ? '<img src="' + esc(g.photo_url) + '" alt="" loading="lazy">' : '🦎') + '</div>' +
        '<div class="bd">' +
          '<h3>' + esc(g.name || 'Unnamed') +
            (g.linked ? '<span class="badge badge--link">Linked</span>' : '<span class="badge badge--private">Private</span>') +
            (g.share_with_crew ? '<span class="badge badge--shared">Shared</span>' : '') +
          '</h3>' +
          '<div class="meta">' + (bits.join(' · ') || 'Add details') + '</div>' +
          '<div class="foot">' +
            '<button type="button" class="sw' + (g.share_with_crew ? ' on' : '') + '" data-share="' + esc(g.gecko_id) + '" aria-pressed="' + (!!g.share_with_crew) + '">' +
              '<span class="tr"></span>Crew share</button>' +
            '<span class="recent">' + (lr ? fmtShort(lr.date) + ' ' + typeName(lr.type) : 'No records') + '</span>' +
            '<span class="go">Records →</span>' +
          '</div>' +
        '</div>' +
      '</article>';
    }).join('');
  }

  function typeName(t) {
    for (var i = 0; i < TYPES.length; i++) if (TYPES[i].id === t) return TYPES[i].name;
    return t || '';
  }
  function typeIcon(t) {
    for (var i = 0; i < TYPES.length; i++) if (TYPES[i].id === t) return TYPES[i].ic;
    return '•';
  }

  /* ---------------- 케어노트 직렬화/파싱 ---------------- */
  function emptyCare() {
    var o = {};
    CARE_FIELDS.forEach(function (f) { o[f.key] = ''; });
    return o;
  }
  function parseCare(notes) {
    var out = emptyCare();
    var s = String(notes || '');
    var i = s.indexOf(CARE_MARK);
    if (i < 0) return out;
    var body = s.slice(i + CARE_MARK.length);
    body.split('｜').forEach(function (part) {
      part = part.replace(/^\s+|\s+$/g, '');
      var m = part.match(/^([^:：]+)[:：]\s*([\s\S]*)$/);
      if (!m) return;
      var name = m[1].replace(/\s+/g, '');
      for (var k = 0; k < CARE_FIELDS.length; k++) {
        if (CARE_FIELDS[k].ko === name) out[CARE_FIELDS[k].key] = m[2].trim();
      }
    });
    return out;
  }
  function careEmpty(c) {
    if (!c) return true;
    for (var i = 0; i < CARE_FIELDS.length; i++) if (c[CARE_FIELDS[i].key]) return false;
    return true;
  }
  function careBlock(c) {
    if (careEmpty(c)) return '';
    var parts = [];
    CARE_FIELDS.forEach(function (f) {
      var v = String(c[f.key] || '').replace(/[\r\n]+/g, ' ').replace(/[｜|]/g, '/').trim().slice(0, 48);
      if (v) parts.push(f.ko + ': ' + v);
    });
    return parts.length ? CARE_MARK + parts.join(CARE_SEP) : '';
  }
  /* notes 에서 케어노트 블록을 떼어 낸다 — 입양일·부모·메모 파싱 전에 사용 */
  function stripCare(notes) {
    var s = String(notes || '');
    var i = s.indexOf(CARE_MARK);
    if (i < 0) return s;
    return s.slice(0, i).replace(/\s*·\s*$/, '').trim();
  }

  /* ---------------- 프라이멀모프 브리더 케어노트 (assets/care_notes.json) ---------------- */
  var CARE_BY_CODE = {};
  var CARE_PROMISE = null;
  function careOfEntry(e) {
    var o = emptyCare();
    if (!e) return o;
    CARE_FIELDS.forEach(function (f) { o[f.key] = String(e[f.key] || '').trim(); });
    return o;
  }
  function loadCareNotes() {
    if (CARE_PROMISE) return CARE_PROMISE;
    CARE_PROMISE = fetch('../assets/care_notes.json?v=20261220a')
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        var codes = (j && j.codes) || {};
        CARE_BY_CODE = {};
        Object.keys(codes).forEach(function (id) {
          var e = codes[id] || {};
          var c = careOfEntry(e);
          var keys = [id].concat(e.aliases || []);
          keys.forEach(function (a) {
            var k = String(a || '').trim().toUpperCase();
            if (k) CARE_BY_CODE[k] = c;
          });
        });
        /* 크루 포털에서 이 브라우저에 저장한 덮어쓰기(pm_care_notes_v1)도 반영 */
        var over = {};
        try { over = JSON.parse(localStorage.getItem('pm_care_notes_v1') || '{}') || {}; } catch (e) { over = {}; }
        Object.keys(over).forEach(function (id) {
          var k = String(id || '').trim().toUpperCase();
          var o = over[id] || {};
          if (CARE_BY_CODE[k]) {
            CARE_FIELDS.forEach(function (f) { if (o[f.key] != null) CARE_BY_CODE[k][f.key] = String(o[f.key]).trim(); });
          } else {
            var c2 = emptyCare();
            CARE_FIELDS.forEach(function (f) { c2[f.key] = String(o[f.key] || '').trim(); });
            CARE_BY_CODE[k] = c2;
          }
        });
        return CARE_BY_CODE;
      }).catch(function () { CARE_BY_CODE = {}; return CARE_BY_CODE; });
    return CARE_PROMISE;
  }
  function careNoteFor(code) {
    var k = String(code || '').trim().toUpperCase();
    if (!k) return null;
    if (CARE_BY_CODE[k]) return CARE_BY_CODE[k];
    if (PM_ALIAS[k]) {
      var a = CARE_BY_CODE[String(PM_ALIAS[k]).toUpperCase()];
      if (a) return a;
    }
    return null;
  }

  function parentsOf(g) {
    var m = stripCare(g.notes).match(/부\s*([^·]+?)\s*·\s*모\s*(.+)$/);
    if (m) return { sire: m[1].trim(), dam: m[2].trim() };
    return { sire: '', dam: '' };
  }

  function renderDetail() {
    var g = geckoById(S.geckoId);
    if (!g) { switchTab('geckos'); return; }
    var p = parentsOf(g);
    var recs = recordsOf(g.gecko_id);
    $('detail').innerHTML =
      '<div class="d-hero">' +
        '<div class="ph">' + (g.photo_url ? '<img src="' + esc(g.photo_url) + '" alt="">' : '🦎') + '</div>' +
        '<div style="min-width:0">' +
          '<div class="code">' + esc(g.name || 'Unnamed') + '</div>' +
          '<div class="sub">' + esc([g.morph, sexText(g.sex), g.hatch_date ? 'Hatched ' + fmtDot(g.hatch_date) : ''].filter(Boolean).join(' · ') || '—') + '</div>' +
          '<div class="bs">' +
            (g.linked ? '<span class="badge badge--link">Primalmorph ' + esc(g.linked_primalmorph_id) + '</span>' : '<span class="badge badge--private">Private</span>') +
            (g.share_with_crew ? '<span class="badge badge--shared">Shared</span>' : '<span class="badge badge--private">Private</span>') +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="sec">' +
        '<div class="sec-h"><h2><span class="idx" translate="no">INFO</span> Record</h2><span class="hint">' + (recs.length ? recs.length + ' records' : 'No records') + '</span></div>' +
        '<dl class="kv">' +
          '<dt>Morph</dt><dd>' + esc(g.morph || '—') + '</dd>' +
          '<dt>Sex</dt><dd>' + sexText(g.sex) + '</dd>' +
          '<dt>Weight</dt><dd>' + (g.weight_g ? esc(g.weight_g) + ' g' : '—') + '</dd>' +
          '<dt>Hatched</dt><dd>' + (g.hatch_date ? fmtDot(g.hatch_date) + ' (' + Math.max(0, daysBetween(g.hatch_date, todayISO()) || 0) + ' days)' : '—') + '</dd>' +
          (adoptedOf(g) ? '<dt>Adopted</dt><dd>' + fmtDot(adoptedOf(g)) + '</dd>' : '') +
          (p.sire || p.dam ? '<dt>Parents</dt><dd>Sire ' + esc(p.sire || '—') + ' · Dam ' + esc(p.dam || '—') + '</dd>' : '') +
          (noteBody(g) && !p.sire ? '<dt>Note</dt><dd>' + esc(noteBody(g)) + '</dd>' : '') +
        '</dl>' +
        '<div class="btn-row" style="margin-top:12px">' +
          '<button type="button" class="btn btn--sm" data-act="label">🏷️ Label</button>' +
          '<button type="button" class="btn btn--sm" data-act="edit">✏️ Edit</button>' +
          '<a class="btn btn--sm btn--ghost" href="../consult/?care=1&amp;code=' + encodeURIComponent(g.linked_primalmorph_id || g.name) + '">분양 상담 · Acquisition</a>' +
        '</div>' +
        '<button type="button" class="sw' + (g.share_with_crew ? ' on' : '') + '" data-share="' + esc(g.gecko_id) + '" aria-pressed="' + (!!g.share_with_crew) + '" style="margin-top:12px">' +
          '<span class="tr"></span>Share with crew</button>' +
        '<p class="tiny" style="margin-top:6px">' + (g.share_with_crew
          ? 'The crew can see this specimen and its records.'
          : 'Private. The crew cannot see this specimen.') + '</p>' +
      '</div>' +
      careCardHtml(g);

    renderRecForm();
    renderTimeline();
  }

  /* ---------------- 케어노트 카드 ---------------- */
  function careRowsHtml(c, onlyFilled) {
    return '<div class="care-rows" translate="no">' + CARE_FIELDS.map(function (f) {
      var v = c[f.key] || '';
      if (onlyFilled && !v) return '';
      return '<div class="care-row' + (v ? '' : ' is-empty') + '">' +
        '<span class="ck"><b>' + f.ko + '</b><small>' + f.label + '</small></span>' +
        '<span class="cv">' + (v ? esc(v) : '—') + '</span></div>';
    }).join('') + '</div>';
  }
  function careCardHtml(g) {
    var c = parseCare(g.notes);
    var has = !careEmpty(c);
    return '<div class="sec care-card" id="careCard">' +
      '<div class="sec-h"><h2><span translate="no">케어노트 · CARE NOTE</span></h2>' +
        '<button type="button" class="care-edit" data-act="edit">✏️ Edit</button></div>' +
      careRowsHtml(c) +
      (has ? '' : '<p class="tiny" style="margin-top:8px">No care note yet. Tap Edit to add feeding schedule, method, staple diet, brand and supplements.</p>') +
    '</div>';
  }

  function renderTimeline() {
    var recs = recordsOf(S.geckoId);
    $('tlHint').textContent = recs.length ? 'Last ' + Math.min(recs.length, 30) : '';
    if (!recs.length) {
      $('timeline').innerHTML = '<p class="empty">No records yet.<br>Start with today\'s feed.</p>';
      return;
    }
    $('timeline').innerHTML = recs.slice(0, 30).map(function (r) {
      return '<div class="tl-item" data-t="' + esc(r.type) + '">' +
        '<div class="d">' + fmtDot(r.date) + ' · ' + typeName(r.type) + '</div>' +
        '<div class="t">' + typeIcon(r.type) + ' ' + esc(payloadTitle(r)) + '</div>' +
        (payloadSub(r) ? '<div class="x">' + esc(payloadSub(r)) + '</div>' : '') +
      '</div>';
    }).join('');
  }

  function payloadTitle(r) {
    var p = r.payload || {};
    if (r.type === 'feeding') return [view(p.food), p.amount].filter(Boolean).join(' · ') || 'Feeding';
    if (r.type === 'weight') return (p.weight_g || '?') + ' g';
    if (r.type === 'shed') return 'Shed ' + view(p.state || '');
    if (r.type === 'mating') return 'Mating ' + (p.partner || '');
    if (r.type === 'laying') return 'Laying ' + (p.eggs || '') + ' eggs';
    if (r.type === 'hatching') return 'Hatch ' + (p.hatched || '');
    if (r.type === 'note') return (p.text || 'Note').slice(0, 40);
    return typeName(r.type);
  }
  function payloadSub(r) {
    var p = r.payload || {};
    var bits = [];
    if (r.type === 'feeding' && p.reaction) bits.push(view(p.reaction));
    if (r.type === 'shed' && p.body) bits.push(view(p.body));
    if (r.type === 'mating' && p.method) bits.push(view(p.method));
    if ((r.type === 'laying' || r.type === 'hatching') && p.clutch_no) bits.push(p.clutch_no);
    if (r.type === 'laying' && p.egg_status) bits.push(view(p.egg_status));
    if (r.type === 'hatching' && p.morph) bits.push(p.morph);
    if (r.type === 'note' && String(p.text || '').length > 40) bits.push(String(p.text).slice(40));
    return bits.filter(Boolean).join(' · ');
  }

  /* ---------------- 기록 폼 ---------------- */
  function renderRecForm() {
    $('recCount').textContent = recordsOf(S.geckoId).length;
    $('recTypes').innerHTML = TYPES.map(function (t) {
      return '<button type="button" class="chip' + (S.recType === t.id ? ' on' : '') + '" data-rectype="' + t.id + '">' + t.ic + ' ' + t.name + '</button>';
    }).join('');
    $('recDate').value = $('recDate').value || todayISO();
    S.pick = {};
    renderRecFields();
  }

  function chips(key, list, soft) {
    return '<div class="chips">' + list.map(function (v) {
      return '<button type="button" class="chip' + (soft ? ' chip--soft' : '') + '" data-choice="' + key + '" data-val="' + esc(v) + '">' + esc(view(v)) + '</button>';
    }).join('') + '</div>';
  }
  function field(label, id, ph, type) {
    return '<div class="field"><label for="' + id + '">' + label + '</label>' +
      '<input class="inp" id="' + id + '" type="' + (type || 'text') + '" placeholder="' + esc(ph || '') + '"></div>';
  }

  function renderRecFields() {
    var t = S.recType, h = '';
    if (t === 'feeding') {
      h = '<div class="field"><label>Food</label>' + chips('food', FOODS, true) + '</div>' +
        field('Amount', 'recAmount', '2 insects / 5 g') +
        '<div class="field"><label>Response</label>' + chips('reaction', REACTIONS, true) + '</div>';
    } else if (t === 'weight') {
      h = field('Weight (g)', 'recWeight', '42.5', 'text');
    } else if (t === 'shed') {
      h = '<div class="field"><label>Shed</label>' + chips('state', SHEDS, true) + '</div>' +
        '<div class="field"><label>Coverage <span class="opt">Optional</span></label>' + chips('body', SHED_BODY, true) + '</div>';
    } else if (t === 'mating') {
      h = field('Partner', 'recPartner', 'ALW24-0003 / Baeksuk') +
        '<div class="field"><label>Method <span class="opt">Optional</span></label>' + chips('method', METHODS, true) + '</div>';
    } else if (t === 'laying') {
      h = '<div class="two">' + field('Eggs', 'recEggs', '2') + field('Clutch', 'recClutch', '1st') + '</div>' +
        '<div class="field"><label>Egg</label>' + chips('egg', EGG_STATE, true) + '</div>' +
        field('Incubator <span class="opt">Optional</span>', 'recIncubator', 'A-3');
    } else if (t === 'hatching') {
      h = '<div class="two">' + field('Hatched', 'recHatched', '1') + field('Clutch', 'recClutch', '1st') + '</div>' +
        field('Morph <span class="opt">Optional</span>', 'recMorph', 'Super Dalmatian');
    } else {
      h = '<div class="field"><label for="recText">Note</label><textarea class="inp" id="recText" maxlength="500" placeholder="First feed on hand"></textarea></div>';
    }
    $('recFields').innerHTML = h;
  }

  function saveRecord() {
    if (S.demo) { toast('Preview only'); return; }
    var g = geckoById(S.geckoId);
    if (!g) return;
    var t = S.recType;
    var val = function (id) { var el = $(id); return el ? String(el.value || '').trim() : ''; };
    var payload = {};
    if (t === 'feeding') payload = { food: S.pick.food || '', amount: val('recAmount'), reaction: S.pick.reaction || '' };
    if (t === 'weight') payload = { weight_g: val('recWeight') };
    if (t === 'shed') payload = { state: S.pick.state || '', body: S.pick.body || '' };
    if (t === 'mating') payload = { partner: val('recPartner'), method: S.pick.method || '' };
    if (t === 'laying') payload = { eggs: val('recEggs') || '2', clutch_no: val('recClutch'), egg_status: S.pick.egg || '', incubator: val('recIncubator') };
    if (t === 'hatching') payload = { hatched: val('recHatched') || '1', clutch_no: val('recClutch'), morph: val('recMorph') };
    if (t === 'note') payload = { text: val('recText') };

    var btn = $('recSave');
    btn.disabled = true;
    msg('recMsg', 'Saving…');
    api('my_save_record', { gecko_id: g.gecko_id, type: t, date: $('recDate').value || todayISO(), payload: payload })
      .then(function (d) {
        S.records.unshift(d.record);
        S.records.sort(function (a, b) {
          if (a.date !== b.date) return a.date < b.date ? 1 : -1;
          return a.created_at < b.created_at ? 1 : -1;
        });
        if (t === 'weight' && payload.weight_g) g.weight_g = String(payload.weight_g);
        msg('recMsg', 'Saved.', 'ok');
        renderStats(); renderGeckos(); renderDetail(); renderHusbandry();
        toast('Record saved');
      })
      .catch(function (e) { msg('recMsg', e.message, 'err'); })
      .then(function () { btn.disabled = false; });
  }

  /* ---------------- 번식 계산 ---------------- */
  function breeding(g) {
    var recs = recordsOf(g.gecko_id).slice().sort(function (a, b) {
      if (a.date !== b.date) return a.date < b.date ? -1 : 1;
      return a.created_at < b.created_at ? -1 : 1;
    });
    var mating = null, laying = null, hatched = null;
    recs.forEach(function (r) {
      if (r.type === 'mating') { mating = r; laying = null; hatched = null; }
      else if (r.type === 'laying') { if (mating) { laying = r; hatched = null; } }
      else if (r.type === 'hatching') { if (laying) hatched = r; }
    });
    var out = { state: '', gecko: g, mating: mating, laying: laying, hatched: hatched };
    if (laying && !hatched) {
      var due = addDays(laying.date, HATCH_DUE);
      var since = daysBetween(laying.date, todayISO());
      out.state = 'hatch';
      out.due = due;
      out.window = [addDays(laying.date, HATCH_MIN), addDays(laying.date, HATCH_MAX)];
      out.since = since;
      out.dday = since <= HATCH_DUE ? 'D-' + (HATCH_DUE - since) : 'D+' + (since - HATCH_DUE);
      out.level = since > 90 ? 'alert' : (since > HATCH_WARN ? 'warn' : '');
      out.pct = Math.max(0, Math.min(100, Math.round(since / HATCH_DUE * 100)));
      out.label = since > HATCH_MAX ? 'Hatch overdue' : 'Hatch due';
    } else if (mating && !laying) {
      var start = addDays(mating.date, LAY_FROM), end = addDays(mating.date, LAY_TO);
      var passed = daysBetween(mating.date, todayISO());
      out.state = 'laying';
      out.start = start; out.end = end; out.since = passed;
      out.dday = passed < LAY_FROM ? 'D-' + (LAY_FROM - passed) : 'Day ' + (passed - LAY_FROM + 1);
      out.level = passed > LAY_TO ? 'alert' : '';
      out.pct = Math.max(0, Math.min(100, Math.round((passed - LAY_FROM) / (LAY_TO - LAY_FROM) * 100)));
      out.label = passed > LAY_TO ? 'Laying window passed' : (passed >= LAY_FROM ? 'Laying window' : 'Awaiting laying');
    }
    return out;
  }

  function renderHusbandryCare() {
    var box = $('hwCare');
    if (!box) return;
    var list = S.geckos.filter(function (g) { return !careEmpty(parseCare(g.notes)); });
    var hint = $('hwCareHint');
    if (hint) hint.textContent = list.length ? list.length + ' / ' + S.geckos.length : '';
    if (!list.length) {
      box.innerHTML = '<p class="empty">No care notes yet.<br>Open a specimen and tap Edit to add a care note.</p>';
      return;
    }
    box.innerHTML = list.map(function (g) {
      var c = parseCare(g.notes);
      return '<div class="hcare-card" data-hcare-open="' + esc(g.gecko_id) + '">' +
        '<div class="hcare-top"><b>' + esc(g.name || 'Unnamed') + '</b>' +
          '<span>' + esc([g.morph, sexText(g.sex)].filter(Boolean).join(' · ')) + '</span>' +
          '<span class="hcare-go">→</span></div>' +
        careRowsHtml(c, true) +
      '</div>';
    }).join('');
  }

  function renderHusbandry() {
    renderHusbandryCare();
    var list = S.geckos.map(breeding).filter(function (b) { return b.state; });
    $('hwHint').textContent = list.length ? list.length + ' active' : '';
    if (!list.length) {
      $('husbandry').innerHTML = '<p class="empty"><b>No active breeding.</b>' +
        'Record <b>mating</b> for a laying window, <b>laying</b> for a hatch D-day.</p>';
      return;
    }
    $('husbandry').innerHTML = list.map(function (b) {
      var g = b.gecko;
      var rows = '';
      if (b.state === 'laying') {
        rows = '<div class="hw-row"><span>Mating</span><b>' + fmtDot(b.mating.date) + (b.mating.payload.partner ? ' · ' + esc(b.mating.payload.partner) : '') + '</b></div>' +
          '<div class="hw-row"><span>Laying window</span><b>' + fmtDot(b.start) + ' ~ ' + fmtDot(b.end) + ' (+' + LAY_FROM + '–' + LAY_TO + ' days)</b></div>' +
          '<div class="bar"><i style="width:' + b.pct + '%"></i></div>' +
          '<p class="hw-note">' + (b.level === 'alert'
            ? '<b>' + (b.since - LAY_TO) + ' days</b> past the window. Check for eggs.'
            : (b.since >= LAY_FROM ? 'Inside the laying window.' : 'Before the window. Check from ' + (b.start ? fmtDot(b.start) : '') + '.')) + '</p>';
      } else {
        rows = '<div class="hw-row"><span>Laying</span><b>' + fmtDot(b.laying.date) + (b.laying.payload.eggs ? ' · ' + b.laying.payload.eggs + ' eggs' : '') + (b.laying.payload.clutch_no ? ' · ' + esc(b.laying.payload.clutch_no) : '') + '</b></div>' +
          '<div class="hw-row"><span>Hatch due</span><b>' + fmtDot(b.due) + ' (' + (b.since != null ? b.since + ' days' : '') + ')</b></div>' +
          '<div class="bar"><i style="width:' + b.pct + '%"></i></div>' +
          '<p class="hw-note">' + (b.level === 'alert'
            ? '<b>' + b.since + ' days</b>. Check for a retained or dead egg.'
            : (b.level === 'warn' ? 'Due date passed. Check incubator temperature and humidity.'
              : 'Window ' + fmtDot(b.window[0]) + '–' + fmtDot(b.window[1]) + ' · 60±5 days at 25℃')) + '</p>';
      }
      return '<div class="hw-card ' + (b.level || '') + '">' +
        '<div class="hw-top"><h3>' + sexText(g.sex) + ' ' + esc(g.name) + '</h3>' +
          '<span class="dd">' + esc(b.dday || '') + '</span></div>' +
        rows +
        '<div class="btn-row" style="margin-top:10px">' +
          '<button type="button" class="btn btn--sm" data-open="' + esc(g.gecko_id) + '">Open records</button>' +
        '</div>' +
      '</div>';
    }).join('');
  }

  /* ---------------- 라벨 ---------------- */
  function labelItems() {
    return S.geckos.map(function (g) {
      var p = parentsOf(g);
      return {
        key: g.gecko_id,
        name: g.name,
        cid: g.linked ? '' : g.gecko_id,
        morph: g.morph, color: '', sex: g.sex,
        borned: fmtDot(g.hatch_date), sire: p.sire, dam: p.dam,
        url: g.linked
          ? SITE + '/g/?id=' + encodeURIComponent(g.linked_primalmorph_id)
          : SITE + '/my/?g=' + encodeURIComponent(g.gecko_id)
      };
    });
  }
  function renderLabels() {
    if (!window.GD_LABEL) return;
    if (!$('lbSizes')) return;
    window.GD_LABEL.init(labelItems(), S.labelFocus || ((S.geckos[0] && S.geckos[0].gecko_id) || ''));
    S.labelFocus = '';
  }

  /* ---------------- 설정 ---------------- */
  function renderSettings() {
    if (!S.owner) return;
    $('setName').value = S.owner.display_name || '';
    $('setPhone').value = S.owner.phone || '';
    $('setAccount').innerHTML = 'Account <b>' + esc(S.owner.email || (S.ident && S.ident.email) || '') + '</b>' +
      '<br>' + S.geckos.length + ' specimens · ' + S.records.length + ' records' +
      '<br>Status <b>Approved</b>' +
      (S.owner.approved_at ? ' · ' + esc(fmtDot(String(S.owner.approved_at).slice(0, 10))) : '');
  }

  function saveOwner() {
    if (S.demo) { toast('Preview only'); return; }
    msg('setMsg', 'Saving…');
    api('my_update_owner', { display_name: $('setName').value.trim(), phone: $('setPhone').value.trim() })
      .then(function (d) { S.owner = d.owner; renderHead(); msg('setMsg', 'Saved.', 'ok'); toast('Saved'); })
      .catch(function (e) { msg('setMsg', e.message, 'err'); });
  }

  /* ---------------- 탭 ---------------- */
  function switchTab(tab) {
    S.tab = tab;
    ['geckos', 'gecko', 'husbandry', 'labels', 'settings'].forEach(function (t) {
      var el = $('tab-' + t);
      if (el) el.hidden = (t !== tab);
    });
    Array.prototype.forEach.call(document.querySelectorAll('#tabs button'), function (b) {
      b.classList.toggle('on', b.getAttribute('data-tab') === tab);
    });
    if (tab === 'labels') renderLabels();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openGecko(id) {
    S.geckoId = id;
    renderDetail();
    switchTab('gecko');
  }

  /* ---------------- 모달 ---------------- */
  function openSheet(title, html, after) {
    $('sheetTitle').textContent = title;
    $('sheetBody').innerHTML = html;
    $('sheet').hidden = false;
    document.body.style.overflow = 'hidden';
    if (after) after();
  }
  function closeSheet() {
    $('sheet').hidden = true;
    $('sheetBody').innerHTML = '';
    document.body.style.overflow = '';
  }

  function shareToggle(g) {
    if (S.demo) { toast('Preview only'); return; }
    var next = !g.share_with_crew;
    g.share_with_crew = next;
    renderGeckos(); renderStats();
    if (S.geckoId === g.gecko_id) renderDetail();
    api('my_update_gecko', { gecko_id: g.gecko_id, share_with_crew: next })
      .then(function () { toast(next ? 'Shared with crew' : 'Sharing off'); })
      .catch(function (e) {
        g.share_with_crew = !next;
        renderGeckos(); renderStats();
        if (S.geckoId === g.gecko_id) renderDetail();
        toast(e.message);
      });
  }

  /* ---------------- 개체 등록 (프라이멀모프 분양 / 새 개체) ---------------- */
  var PM_ALIAS = {
    'PM-AP': 'AP', 'PM-BAEKYUL': '백율', 'PM-BECK': 'Beck', 'PM-BOPURI': '보푸리', 'PM-DOT': '도트',
    'PM-FLORIS': 'Floris', 'PM-HONGSAM': '홍삼이', 'PM-JANGHWA': '장화', 'PM-MILK': '밀크', 'PM-MK': 'MK',
    'PM-NARI': '나리', 'PM-NAZARIEL': '나자리엘', 'PM-PPOMI': '뽀미', 'PM-PRIMO': '프리모', 'PM-Q': 'Q'
  };

  function adoptedOf(g) {
    var m = String((g && g.notes) || '').match(/입양일\s*(\d{4}-\d{2}-\d{2})/);
    return m ? m[1] : '';
  }
  function noteBody(g) {
    return stripCare(g && g.notes).replace(/입양일\s*\d{4}-\d{2}-\d{2}\s*(?:·\s*)?/, '').trim();
  }
  function composeNotes(adopt, text, care) {
    var t = String(text || '').trim();
    var adoptPart = adopt ? '입양일 ' + adopt : '';
    var block = careBlock(care);
    if (!block) return [adoptPart, t].filter(Boolean).join(' · ').slice(0, 500);
    var base = [adoptPart, t].filter(Boolean).join(' · ');
    var room = 500 - block.length - 3;          /* GAS My.gs notes 500자 한도 */
    if (room < 0) return block.slice(0, 500);
    if (base.length > room) {
      if (adoptPart && room >= adoptPart.length + 4) base = adoptPart + ' · ' + t.slice(0, room - adoptPart.length - 3).trim();
      else base = base.slice(0, room).trim();
    }
    return [base, block].filter(Boolean).join(' · ');
  }
  function isoDate(v) {
    var m = String(v || '').match(/^(\d{4})[.\-\/](\d{1,2})[.\-\/](\d{1,2})/);
    if (!m) return '';
    return m[1] + '-' + ('0' + m[2]).slice(-2) + '-' + ('0' + m[3]).slice(-2);
  }

  function registerSheet() {
    openSheet('Register specimen',
      '<p class="tiny">Choose how you are adding this specimen to your collection.</p>' +
      '<div class="reg-choices">' +
        '<button type="button" class="reg-choice" id="regChoiceLink">' +
          '<span class="rc-ic">🦎</span>' +
          '<span class="rc-tx"><span class="rc-k">PRIMALMORPH</span>' +
            '<b>Adopted from Primalmorph</b>' +
            '<span class="rc-d">Enter the specimen code from the QR or label. Morph, sex, hatch date, parents and photo load automatically.</span>' +
          '</span><span class="rc-go">→</span>' +
        '</button>' +
        '<button type="button" class="reg-choice" id="regChoiceOwn">' +
          '<span class="rc-ic">✏️</span>' +
          '<span class="rc-tx"><span class="rc-k">NEW</span>' +
            '<b>New specimen (enter manually)</b>' +
            '<span class="rc-d">A specimen from elsewhere. Enter name, morph, sex, hatch date, adoption date and photo yourself.</span>' +
          '</span><span class="rc-go">→</span>' +
        '</button>' +
      '</div>' +
      (!S.demo && !S.token ? '<p class="gate-note">Sign in with Google to save to your collection. Your details are kept while you sign in.</p>' : ''),
      function () {
        $('regChoiceLink').onclick = function () { registerLink(); };
        $('regChoiceOwn').onclick = function () { registerOwn(); };
      });
  }

  function lookupSpecimen(code) {
    var raw = String(code || '').trim();
    var list = [];
    function add(c) {
      c = String(c || '').trim();
      if (c && list.indexOf(c) < 0) list.push(c);
    }
    add(raw);
    var up = raw.replace(/\s+/g, '').toUpperCase();
    add(up);
    if (PM_ALIAS[up]) add(PM_ALIAS[up]);
    var i = 0, last = null;
    function next() {
      if (i >= list.length) return Promise.reject(last || new Error('Specimen not found. Check the code.'));
      var c = list[i++];
      return api('public_gecko', { id: c }).catch(function (e) {
        last = e;
        if (/찾을 수 없|not found/i.test(String((e && e.message) || ''))) return next();
        throw e;
      });
    }
    return loadCareNotes().then(next);
  }

  function askSignIn(text) {
    showGate();
    var gn = $('gateNote');
    if (gn) {
      gn.className = 'gate-note';
      gn.style.color = '';
      gn.textContent = text || 'Sign in with Google to save to your collection.';
    }
    try { $('gbtn').scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
    try {
      if (window.google && google.accounts && google.accounts.id && google.accounts.id.prompt) google.accounts.id.prompt();
    } catch (e) {}
    toast('Sign in with Google');
  }

  function resumePendingReg() {
    var p = S.pendingReg;
    if (!p || S.status !== 'approved') return;
    S.pendingReg = null;
    setTimeout(function () {
      if (p.kind === 'link') registerLink({ code: p.code, lookup: p.lookup });
      else if (p.kind === 'own') registerOwn(p.draft);
    }, 80);
  }

  function registerLink(draft) {
    var startCode = draft && draft.code ? draft.code : '';
    openSheet('Register specimen',
      '<button type="button" class="back" id="regBack">← Choose again</button>' +
      '<p class="tiny">Enter the specimen code on the label or QR. Example: PM-HONGSAM · 홍삼이 · 7</p>' +
      '<div class="field"><label for="lnkCode">Specimen code</label><input class="inp" id="lnkCode" value="' + esc(startCode) + '" placeholder="PM-HONGSAM · 홍삼이 · 7" autocapitalize="characters" autocomplete="off"></div>' +
      '<button type="button" class="btn btn--primary" id="lnkGo" style="width:100%;margin-top:12px">Look up specimen</button>' +
      '<p class="msg" id="lnkMsg"></p>' +
      '<div id="lnkPrev"></div>',
      function () {
        $('regBack').onclick = registerSheet;
        $('lnkGo').onclick = doLookup;
        $('lnkCode').addEventListener('keydown', function (e) {
          if (e.key === 'Enter') { e.preventDefault(); doLookup(); }
        });
        if (draft && draft.lookup) renderLookup(draft.lookup);
        else { try { $('lnkCode').focus(); } catch (e) {} }
      });

    function doLookup() {
      var c = $('lnkCode').value.trim();
      if (!c) { msg('lnkMsg', 'Enter a specimen code.', 'err'); return; }
      $('lnkGo').disabled = true;
      msg('lnkMsg', 'Looking up…');
      $('lnkPrev').innerHTML = '';
      lookupSpecimen(c).then(function (d) {
        msg('lnkMsg', '');
        renderLookup(d);
      }).catch(function (e) {
        var m = String((e && e.message) || '');
        if (/찾을 수 없|not found/i.test(m)) m = 'Specimen not found. Check the code.';
        else if (!m || !/[\uac00-\ud7a3]/.test(m)) m = 'Could not reach the server.';
        msg('lnkMsg', m, 'err');
      }).then(function () { if ($('lnkGo')) $('lnkGo').disabled = false; });
    }

    function renderLookup(d) {
      var codeKey = String(d.code || '').toUpperCase();
      var already = S.geckos.some(function (g) {
        return g.linked_primalmorph_id && String(g.linked_primalmorph_id).toUpperCase() === codeKey;
      });
      var sub = [d.morph, sexText(d.sex), d.borned ? 'Hatched ' + d.borned : ''].filter(Boolean).join(' · ') || '—';
      var cn = careNoteFor(d.code);
      d._care = cn;
      var cnHtml = (cn && !careEmpty(cn))
        ? '<div class="lk-care"><div class="lk-care-h" translate="no">케어노트 · CARE NOTE</div>' +
            careRowsHtml(cn) +
            '<p class="tiny" style="margin-top:6px">Breeder care note will be added as the default.</p></div>'
        : '';
      var html = '<div class="lk-card">' +
        '<div class="lk-hero">' +
          '<div class="ph">' + (d.photo ? '<img src="' + esc(d.photo) + '" alt="" loading="lazy">' : '🦎') + '</div>' +
          '<div style="min-width:0">' +
            '<div class="code">' + esc(d.code || '—') + '</div>' +
            '<div class="sub">' + esc(sub) + '</div>' +
            '<div class="bs"><span class="badge badge--link">PRIMALMORPH</span></div>' +
          '</div>' +
        '</div>' +
        '<dl class="kv" style="margin-top:12px">' +
          '<dt>Morph</dt><dd>' + esc(d.morph || '—') + '</dd>' +
          (d.color ? '<dt>Color</dt><dd>' + esc(d.color) + '</dd>' : '') +
          '<dt>Sex</dt><dd>' + sexText(d.sex) + '</dd>' +
          '<dt>Hatched</dt><dd>' + esc(d.borned || '—') + '</dd>' +
          '<dt>Sire</dt><dd>' + esc(d.sire || '—') + '</dd>' +
          '<dt>Dam</dt><dd>' + esc(d.dam || '—') + '</dd>' +
          (d.origins ? '<dt>Origin</dt><dd>' + esc(d.origins) + '</dd>' : '') +
        '</dl>' +
        cnHtml +
        '<p class="tiny" style="margin-top:8px">Loaded from the Primalmorph specimen list. You can edit it later.</p>' +
        (already
          ? '<p class="msg err">Already in your collection.</p>'
          : '<button type="button" class="btn btn--primary" id="lnkAdd" style="width:100%;margin-top:12px">Add to my collection</button>' +
            '<p class="msg" id="lnkMsg2"></p>') +
      '</div>';
      $('lnkPrev').innerHTML = html;
      if (!already) $('lnkAdd').onclick = function () { addLinked(d); };
    }

    function addLinked(d) {
      if (S.demo) { toast('Preview only'); return; }
      if (!S.token) {
        S.pendingReg = { kind: 'link', code: d.code, lookup: d };
        closeSheet();
        askSignIn('Sign in with Google to save to your collection.');
        return;
      }
      var btn = $('lnkAdd');
      btn.disabled = true;
      msg('lnkMsg2', 'Adding…');
      loadCareNotes().then(function () {
        return api('my_link_gecko', { code: d.code });
      }).then(function (res) {
        var g = res.gecko;
        var cn = d._care || careNoteFor(d.code);
        /* 브리더 케어노트가 있으면 기본값으로 함께 채워 둔다 */
        if (cn && !careEmpty(cn) && careEmpty(parseCare(g.notes))) {
          var nextNotes = [String(g.notes || '').trim(), careBlock(cn)].filter(Boolean).join(' · ').slice(0, 500);
          return api('my_update_gecko', { gecko_id: g.gecko_id, notes: nextNotes })
            .then(function (u) { return (u && u.gecko) ? u.gecko : g; })
            .catch(function () { return g; });
        }
        return g;
      }).then(function (g) {
        S.geckos.push(g);
        S.pendingReg = null;
        closeSheet();
        S.geckoId = '';
        renderAll();
        switchTab('geckos');
        toast((g && g.name ? g.name : d.code) + ' added');
      }).catch(function (e) { msg('lnkMsg2', e.message, 'err'); })
        .then(function () { if ($('lnkAdd')) $('lnkAdd').disabled = false; });
    }
  }

  function sexChips(cur) {
    return '<div class="chips" id="gSex">' + SEX.map(function (s) {
      return '<button type="button" class="chip' + (String(cur || '') === s.v ? ' on' : '') + '" data-sex="' + s.v + '">' + s.t + '</button>';
    }).join('') + '</div>';
  }

  function photoField() {
    return '<div class="field"><label>Photo <span class="opt">Optional</span></label>' +
      '<input class="inp" type="file" id="gPhoto" accept="image/*" style="padding:8px">' +
      '<div id="gPhotoPrev" style="margin-top:8px"></div></div>';
  }

  function readPhoto(input, cb) {
    var f = input.files && input.files[0];
    if (!f) return;
    var img = new Image();
    var url = URL.createObjectURL(f);
    img.onload = function () {
      var max = 1200;
      var w = img.width, h = img.height;
      if (w > max || h > max) { var k = Math.min(max / w, max / h); w = Math.round(w * k); h = Math.round(h * k); }
      var c = document.createElement('canvas');
      c.width = w; c.height = h;
      c.getContext('2d').drawImage(img, 0, 0, w, h);
      var data = c.toDataURL('image/jpeg', 0.82);
      URL.revokeObjectURL(url);
      cb(data);
    };
    img.onerror = function () { URL.revokeObjectURL(url); cb(''); };
    img.src = url;
  }

  function bindSexChips() {
    Array.prototype.forEach.call(document.querySelectorAll('#gSex [data-sex]'), function (b) {
      b.onclick = function () {
        Array.prototype.forEach.call(document.querySelectorAll('#gSex [data-sex]'), function (x) { x.classList.remove('on'); });
        b.classList.add('on');
      };
    });
  }

  /* ---------------- 케어노트 입력 폼 ---------------- */
  function careInputs(c) {
    c = c || {};
    var h = '<div class="care-form">' +
      '<div class="care-form-h"><span class="cf-k" translate="no">CARE NOTE</span>' +
        '<span class="cf-s" translate="no">케어노트 · 피딩일정 · 피딩방법 · 주먹이 · 사료명 · 영양제</span></div>';
    CARE_FIELDS.forEach(function (f) {
      var v = c[f.key] || '';
      h += '<div class="field care-field">' +
        '<label for="gCare_' + f.key + '">' + esc(f.label) + ' <span class="opt">Optional</span></label>' +
        '<input class="inp" id="gCare_' + f.key + '" maxlength="48" placeholder="' + esc(f.ph) + '" value="' + esc(v) + '" data-care="' + f.key + '">' +
        '<div class="care-presets">' + f.presets.map(function (p) {
          return '<button type="button" class="chip chip--sm care-preset" data-care-key="' + f.key + '" data-val="' + esc(p) + '">' + esc(p) + '</button>';
        }).join('') + '</div>' +
      '</div>';
    });
    return h + '</div>';
  }
  function syncCarePresets() {
    Array.prototype.forEach.call(document.querySelectorAll('.care-preset'), function (b) {
      var inp = $('gCare_' + b.getAttribute('data-care-key'));
      b.classList.toggle('on', !!inp && inp.value.trim() === b.textContent.trim());
    });
  }
  function bindCarePresets() {
    CARE_FIELDS.forEach(function (f) {
      var el = $('gCare_' + f.key);
      if (el) el.oninput = syncCarePresets;
    });
    Array.prototype.forEach.call(document.querySelectorAll('.care-preset'), function (b) {
      b.onclick = function () {
        var inp = $('gCare_' + b.getAttribute('data-care-key'));
        if (!inp) return;
        inp.value = b.textContent.trim();
        syncCarePresets();
      };
    });
    syncCarePresets();
  }
  function readCare() {
    var c = emptyCare();
    CARE_FIELDS.forEach(function (f) {
      var el = $('gCare_' + f.key);
      c[f.key] = el ? el.value.trim() : '';
    });
    return c;
  }

  function ownFields(d) {
    d = d || {};
    return '<div class="field"><label for="gName">Name</label><input class="inp" id="gName" maxlength="40" placeholder="백숙" value="' + esc(d.name || '') + '"></div>' +
      '<div class="field"><label for="gMorph">Species / Morph <span class="opt">Optional</span></label><input class="inp" id="gMorph" maxlength="80" placeholder="Crested gecko · Super Dalmatian" value="' + esc(d.morph || '') + '"></div>' +
      '<div class="field"><label>Sex</label>' + sexChips(d.sex || '') + '</div>' +
      '<div class="two">' +
        '<div class="field"><label for="gHatch">Hatched <span class="opt">Optional</span></label><input class="inp" type="date" id="gHatch" value="' + esc(isoDate(d.hatch || '')) + '"></div>' +
        '<div class="field"><label for="gAdopt">Adopted <span class="opt">Optional</span></label><input class="inp" type="date" id="gAdopt" value="' + esc(isoDate(d.adopt || '')) + '"></div>' +
      '</div>' +
      '<div class="field"><label for="gWeight">Weight (g) <span class="opt">Optional</span></label><input class="inp" id="gWeight" inputmode="decimal" placeholder="38.4" value="' + esc(d.weight || '') + '"></div>' +
      photoField() +
      careInputs(d.care) +
      '<div class="field"><label for="gNotes">Note <span class="opt">Optional</span></label><textarea class="inp" id="gNotes" maxlength="500" placeholder="Born at home · from a breeder">' + esc(d.notes || '') + '</textarea></div>';
  }

  function registerOwn(draft) {
    var d = draft || {};
    openSheet('Register specimen',
      '<button type="button" class="back" id="regBack">← Choose again</button>' +
      '<p class="tiny">Register your own specimen. Private by default; share with crew when needed.</p>' +
      ownFields(d) +
      '<button type="button" class="btn btn--primary" id="gSave" style="width:100%;margin-top:12px">Add to my collection</button>' +
      '<p class="msg" id="gMsg"></p>',
      function () {
        $('regBack').onclick = registerSheet;
        var photo = d.photo || '';
        if (photo) $('gPhotoPrev').innerHTML = '<img src="' + photo + '" style="max-width:120px;border-radius:10px">';
        $('gPhoto').onchange = function () {
          readPhoto(this, function (p) {
            photo = p;
            $('gPhotoPrev').innerHTML = p ? '<img src="' + p + '" style="max-width:120px;border-radius:10px">' : '';
          });
        };
        bindSexChips();
        bindCarePresets();
        $('gSave').onclick = function () {
          var name = $('gName').value.trim();
          if (!name) { msg('gMsg', 'Enter a name.', 'err'); return; }
          if (S.demo) { toast('Preview only'); return; }
          var sexEl = document.querySelector('#gSex .chip.on');
          var adopt = $('gAdopt').value, note = $('gNotes').value.trim();
          var care = readCare();
          if (!S.token) {
            S.pendingReg = { kind: 'own', draft: {
              name: name, morph: $('gMorph').value.trim(),
              sex: sexEl ? sexEl.getAttribute('data-sex') : '',
              weight: $('gWeight').value.trim(), hatch: $('gHatch').value,
              adopt: adopt, notes: note, care: care, photo: photo || ''
            } };
            closeSheet();
            askSignIn('Sign in with Google to save to your collection.');
            return;
          }
          this.disabled = true;
          msg('gMsg', 'Adding…');
          api('my_save_gecko', {
            name: name, morph: $('gMorph').value.trim(),
            sex: sexEl ? sexEl.getAttribute('data-sex') : '',
            weight_g: $('gWeight').value.trim(), hatch_date: $('gHatch').value,
            notes: composeNotes(adopt, note, care), photoData: photo || ''
          }).then(function (res) {
            S.geckos.push(res.gecko);
            S.pendingReg = null;
            closeSheet();
            S.geckoId = '';
            renderAll();
            switchTab('geckos');
            toast('Specimen registered');
          }).catch(function (e) { msg('gMsg', e.message, 'err'); })
            .then(function () { if ($('gSave')) $('gSave').disabled = false; });
        };
      });
  }

  function editGeckoSheet(g) {
    openSheet('Edit specimen',
      ownFields({ name: g.name, morph: g.morph, sex: g.sex, weight: g.weight_g, hatch: g.hatch_date, adopt: adoptedOf(g), notes: noteBody(g), care: parseCare(g.notes) }) +
      '<button type="button" class="btn btn--primary" id="gSave" style="width:100%;margin-top:12px">Save</button>' +
      '<p class="msg" id="gMsg"></p>',
      function () {
        var photo = '';
        $('gPhoto').onchange = function () {
          readPhoto(this, function (p) {
            photo = p;
            $('gPhotoPrev').innerHTML = p ? '<img src="' + p + '" style="max-width:120px;border-radius:10px">' : '';
          });
        };
        bindSexChips();
        bindCarePresets();
        $('gSave').onclick = function () {
          if (S.demo) { toast('Preview only'); return; }
          var sexEl = document.querySelector('#gSex .chip.on');
          this.disabled = true;
          msg('gMsg', 'Saving…');
          api('my_update_gecko', {
            gecko_id: g.gecko_id, name: $('gName').value.trim(),
            morph: $('gMorph').value.trim(), sex: sexEl ? sexEl.getAttribute('data-sex') : '',
            weight_g: $('gWeight').value.trim(), hatch_date: $('gHatch').value,
            notes: composeNotes($('gAdopt').value, $('gNotes').value.trim(), readCare()),
            photoData: photo || ''
          }).then(function (d) {
            for (var i = 0; i < S.geckos.length; i++) if (S.geckos[i].gecko_id === d.gecko.gecko_id) S.geckos[i] = d.gecko;
            closeSheet(); renderAll(); toast('Saved');
          }).catch(function (e) { msg('gMsg', e.message, 'err'); })
            .then(function () { if ($('gSave')) $('gSave').disabled = false; });
        };
      });
  }

  /* ---------------- 미리보기 ---------------- */
  function demoData() {
    var g1 = { gecko_id: 'demo-linked', linked_primalmorph_id: 'ALW24-0002', linked: true, share_with_crew: true,
      name: 'ALW24-0002', morph: 'Lilly White Axanthic', sex: 'female', weight_g: '52.1', hatch_date: '2024-05-01',
      photo_url: '../assets/specimen-demo.jpg', notes: '부 Zeus · 모 Cuma · 케어노트 ▸ 피딩일정: 주 2~3회 ｜ 피딩방법: 자율급여 · 핀셋 ｜ 주먹이: 슈퍼푸드 · 귀뚜라미 ｜ 사료명: 판게아 인섹트 ｜ 영양제: 칼슘+D3 주 1회', created_at: '', updated_at: '' };
    var g2 = { gecko_id: 'demo-own-1', linked_primalmorph_id: '', linked: false, share_with_crew: false,
      name: 'Baeksuk', morph: 'Super Dalmatian', sex: 'female', weight_g: '41.2', hatch_date: '2026-09-08',
      photo_url: '', notes: '입양일 2026-11-02 · Born at home · 케어노트 ▸ 피딩일정: 주 2~3회 ｜ 피딩방법: 핀셋 ｜ 주먹이: 슈퍼푸드 ｜ 사료명: 레파시 ｜ 영양제: 칼슘+D3 주 1회', created_at: '', updated_at: '' };
    var g3 = { gecko_id: 'demo-own-2', linked_primalmorph_id: '', linked: false, share_with_crew: true,
      name: 'Sambaeksi', morph: 'Axanthic', sex: 'male', weight_g: '47.8', hatch_date: '2025-06-20',
      photo_url: '', notes: '', created_at: '', updated_at: '' };
    var d = function (n) { return addDays(todayISO(), n); };
    var recs = [
      { record_id: 'r1', gecko_id: 'demo-own-1', type: 'laying', date: d(-64), payload: { eggs: '2', clutch_no: '1st', egg_status: '정상' }, created_at: '' },
      { record_id: 'r2', gecko_id: 'demo-own-1', type: 'mating', date: d(-95), payload: { partner: 'Sambaeksi', method: '자연' }, created_at: '' },
      { record_id: 'r3', gecko_id: 'demo-own-1', type: 'weight', date: d(-3), payload: { weight_g: 41.2 }, created_at: '' },
      { record_id: 'r4', gecko_id: 'demo-own-1', type: 'feeding', date: d(-2), payload: { food: '슈퍼푸드', amount: '2', reaction: '잘 먹음' }, created_at: '' },
      { record_id: 'r5', gecko_id: 'demo-own-1', type: 'shed', date: d(-9), payload: { state: '완전', body: '전신' }, created_at: '' },
      { record_id: 'r6', gecko_id: 'demo-linked', type: 'mating', date: d(-30), payload: { partner: 'Sambaeksi', method: '자연' }, created_at: '' },
      { record_id: 'r7', gecko_id: 'demo-linked', type: 'note', date: d(-1), payload: { text: 'Digging a laying spot' }, created_at: '' }
    ];
    recs.sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    return { owner: { display_name: 'Preview mode', email: 'preview@primalmorph', phone: '' }, geckos: [g1, g2, g3], records: recs };
  }

  function startDemo() {
    var d = demoData();
    S.demo = true;
    S.pendingReg = null;
    S.status = 'approved';
    S.owner = d.owner; S.geckos = d.geckos; S.records = d.records;
    showApp();
    renderAll();
    toast('Preview · nothing is saved');
  }

  /* ---------------- 이벤트 ---------------- */
  function bind() {
    $('demoBtn').onclick = startDemo;
    if ($('addGeckoBtn')) $('addGeckoBtn').onclick = registerSheet;
    if ($('gateRegisterBtn')) $('gateRegisterBtn').onclick = registerSheet;
    $('backBtn').onclick = function () { S.geckoId = ''; switchTab('geckos'); };
    $('recSave').onclick = saveRecord;
    $('setSave').onclick = saveOwner;
    $('sheetClose').onclick = closeSheet;
    $('sheet').addEventListener('click', function (e) { if (e.target === $('sheet')) closeSheet(); });
    $('logoutBtn').onclick = doLogout;
    $('logoutBtn2').onclick = doLogout;
    if ($('pendSave')) $('pendSave').onclick = savePending;
    if ($('pendRefresh')) $('pendRefresh').onclick = refreshApproval;
    if ($('pendLogout')) $('pendLogout').onclick = doLogout;
    if ($('blockedLogout')) $('blockedLogout').onclick = doLogout;

    Array.prototype.forEach.call(document.querySelectorAll('#tabs button'), function (b) {
      b.onclick = function () {
        var t = b.getAttribute('data-tab');
        if (t === 'geckos') S.geckoId = '';
        switchTab(t);
      };
    });

    document.addEventListener('click', function (e) {
      var el = e.target.closest ? e.target.closest('[data-share]') : null;
      if (el) {
        e.stopPropagation();
        var g = geckoById(el.getAttribute('data-share'));
        if (g) shareToggle(g);
        return;
      }
      var card = e.target.closest ? e.target.closest('.gcard') : null;
      if (card) { openGecko(card.getAttribute('data-id')); return; }

      var open = e.target.closest ? e.target.closest('[data-open]') : null;
      if (open) { openGecko(open.getAttribute('data-open')); return; }

      var hc = e.target.closest ? e.target.closest('[data-hcare-open]') : null;
      if (hc) { openGecko(hc.getAttribute('data-hcare-open')); return; }

      var rt = e.target.closest ? e.target.closest('[data-rectype]') : null;
      if (rt) { S.recType = rt.getAttribute('data-rectype'); renderRecForm(); return; }

      var pk = e.target.closest ? e.target.closest('[data-choice]') : null;
      if (pk) {
        var key = pk.getAttribute('data-choice'), val = pk.getAttribute('data-val');
        var grp = pk.parentNode;
        Array.prototype.forEach.call(grp.querySelectorAll('[data-choice]'), function (x) { x.classList.remove('on'); });
        if (S.pick[key] === val) { S.pick[key] = ''; }
        else { S.pick[key] = val; pk.classList.add('on'); }
        return;
      }

      var act = e.target.closest ? e.target.closest('[data-act]') : null;
      if (act) {
        var g2 = geckoById(S.geckoId);
        if (!g2) return;
        var a = act.getAttribute('data-act');
        if (a === 'label') { S.labelFocus = g2.gecko_id; switchTab('labels'); }
        if (a === 'edit') editGeckoSheet(g2);
        return;
      }
    });
  }

  function doLogout() {
    clearAuth();
    S.token = ''; S.owner = null; S.geckos = []; S.records = []; S.demo = false; S.geckoId = '';
    S.status = ''; S.preview = ''; S.pendingReg = null;
    var gn = $('gateNote');
    if (gn && S.gateNote) { gn.className = 'gate-note'; gn.innerHTML = S.gateNote; }
    try { if (window.google && google.accounts && google.accounts.id) google.accounts.id.disableAutoSelect(); } catch (e) {}
    showGate();
    toast('Signed out');
  }

  /* ---------------- 시작 ---------------- */
  function boot() {
    bind();
    loadCareNotes();
    S.gateNote = $('gateNote') ? $('gateNote').innerHTML : '';
    if (!API) showCfgBanner(true);
    var auth = loadAuth();
    if (CLIENT) initGoogle();
    else { showCfgBanner(true); initGoogle(); }

    var q = new URLSearchParams(location.search);
    var pv = String(q.get('preview') || '');

    if (auth) {
      S.token = auth.token;
      S.ident = decodeJwt(auth.token);
      loadAll().catch(function (e) {
        clearAuth(); S.token = ''; showGate();
        msg('gateNote', e.message, 'err');
      });
    } else if (pv === 'pending' || pv === 'blocked') {
      showGatePreview(pv);
    } else {
      showGate();
    }

    if (q.get('demo') === '1' && !auth) startDemo();
    var gid = q.get('g');
    if (gid) {
      var tryOpen = setInterval(function () {
        if (geckoById(gid)) { clearInterval(tryOpen); openGecko(gid); }
      }, 300);
      setTimeout(function () { clearInterval(tryOpen); }, 8000);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
