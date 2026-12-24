/* ==========================================================================
   PRIMALMORPH SEMINARIUM · 개체 공유 (Share) — /available/ · /g/ · /crew/ 공용
   --------------------------------------------------------------------------
   · 링크 복사 (https://primalmorph.github.io/g/?id=<코드>&lang=<ko|en>)
   · 카톡/DM용 요약 문구 복사
   · 공유용 카드 이미지 (PNG · 1080×1350 · 클라이언트 Canvas)
   ※ 절대 포함하지 않는다: 라벨 사진(BLOCKED_PHOTO_IDS), internal_comment,
     예상 가치(crew_valuations.json), 내부 메모, 매입가/소싱 추정, 사업자 정보.
   ========================================================================== */
(function () {
  'use strict';

  var SITE = 'https://primalmorph.github.io';

  /* 트로피칼리움(TROPICALRIUM) 로고·브리더 라벨이 찍힌 사진 — 공유 카드/미리보기에서 절대 사용 금지 */
  var BLOCKED_PHOTO_IDS = [
    'ph_c1811165e2b4', /* 홍삼이 라벨 */
    'ph_0034e0c99e1f', /* 도트 라벨 */
    'ph_d3e2032c7563', /* AP 라벨 */
    'ph_f8253ffde041', /* MK 라벨 */
    'ph_ebe3b4779e38', /* 밀크 라벨 */
    'ph_309140a096d0', /* 나자리엘 라벨 */
    'ph_745cce2a0226', /* Beck 라벨 */
    'ph_51aa999519bb', /* Floris 라벨 */
    'ph_361545d6a258', /* Q 라벨 */
    'ph_84a690c00d8a', /* 프리모 사육통 라벨 */
    'ph_932433642953', /* 참깨 라벨 (TROPICALRIUM) — 2026-12-24 */
    'ph_8563d69c5eae', /* 매직×홍삼 251003 라벨 (TROPICALRIUM) — 2026-12-24 */
    'ph_3b3c5cca3a99', /* 매직×홍삼 260112 라벨 (TROPICALRIUM) — 2026-12-24 */
    'ph_170a1272aced', /* 매직×도트 250818 라벨 (TROPICALRIUM) — 2026-12-24 */
    'ph_a9a2840c1b48', /* 매직×MA 251114 라벨 (TROPICALRIUM) — 2026-12-24 */
    'ph_7bcafb52a757'  /* 담화.10 라벨 (브리더명 포함) — 고객 공개 제외 */
  ];

  function isBlockedPhoto(url) {
    var s = String(url || '').toLowerCase();
    if (!s) return false;
    if (s.indexOf('tropicalrium') >= 0) return true;
    for (var i = 0; i < BLOCKED_PHOTO_IDS.length; i++) {
      if (s.indexOf(BLOCKED_PHOTO_IDS[i]) >= 0) return true;
    }
    return false;
  }

  /* 공개 갤러리 URL 정리: 라벨 사진·외부(옛 도메인 등) 호스트 제외, 절대 URL로 */
  function resolvePhotos(list) {
    var out = [], seen = {};
    (list || []).forEach(function (u) {
      if (!u) return;
      var s = String(u).trim();
      if (!s || isBlockedPhoto(s)) return;
      /* 옛 도메인 절대 URL은 새 도메인 같은 경로(동일 출처)로 바꿔 시도 */
      s = s.replace(/^https?:\/\/conellion\.github\.io\/primalmorph\//i, '/');
      var abs;
      try { abs = new URL(s, location.href).href; } catch (e) { return; }
      if (!/^https?:/i.test(abs)) return;
      if (abs.indexOf(location.origin) !== 0) return;   /* 동일 출처(CORS 안전)만 사용 */
      if (seen[abs]) return;
      seen[abs] = 1;
      out.push(abs);
    });
    return out;
  }

  function curLang() {
    try {
      if (window.PM_I18N && window.PM_I18N.get) return window.PM_I18N.get() || 'ko';
      return localStorage.getItem('pm_lang') || 'ko';
    } catch (e) { return 'ko'; }
  }
  function isEn() { return curLang() === 'en'; }
  function L(ko, en) { return isEn() ? en : ko; }

  function num1(v) {
    if (v === null || v === undefined || v === '') return null;
    var n = Number(v);
    return isFinite(n) ? Math.round(n * 10) / 10 : null;
  }
  function won(n) {
    var v = Number(n);
    return (isFinite(v) && v > 0) ? '₩' + v.toLocaleString('en-US') : '';
  }
  function sexText(sex) {
    var t = String(sex || '').trim().toLowerCase();
    if (t === 'male' || t === 'm' || t === '수컷' || t === '수') return L('♂ 수컷', '♂ Male');
    if (t === 'female' || t === 'f' || t === '암컷' || t === '암') return L('♀ 암컷', '♀ Female');
    return L('미구분', 'Unsexed');
  }
  function sizeText(size) {
    var t = String(size || '').trim().toLowerCase();
    var m = { adult: ['성체', 'Adult'], subadult: ['아성체', 'Sub-adult'], 'semi adult': ['아성체', 'Sub-adult'], juvenile: ['유체', 'Juvenile'], hatchling: ['해치링', 'Hatchling'], baby: ['베이비', 'Baby'] };
    return m[t] ? L(m[t][0], m[t][1]) : (size || '');
  }
  function dateText(v) {
    var s = String(v || '').trim();
    if (!s) return '';
    var m = s.match(/^(\d{4})[.\-\/](\d{1,2})[.\-\/](\d{1,2})/);
    if (m) return m[1] + '.' + ('0' + m[2]).slice(-2) + '.' + ('0' + m[3]).slice(-2);
    return s;
  }
  function weightText(v) {
    if (v === null || v === undefined || v === '') return '';
    var n = Number(v);
    if (!isFinite(n) || n <= 0) return '';
    return (Math.round(n * 10) / 10) + 'g';
  }

  var RATE_DEFS = [
    ['big_spot', '빅스팟', 'Big spot'],
    ['density', '스팟 밀도', 'Spot density'],
    ['clarity', '발색 선명도', 'Color clarity'],
    ['balance', '전신 밸런스', 'Body balance']
  ];

  /* 데이터 정규화 — 호출부(페이지)가 넘긴 공개 필드만 사용한다 */
  function normalize(raw) {
    raw = raw || {};
    var sp = raw.spot || null;
    var sizeRaw = String(raw.size || (sp && sp.size_class) || '').trim().toLowerCase();
    var adult = sizeRaw === 'adult' || sizeRaw === '성체' || (sp && sp.adult === true);
    var cur = sp ? num1(sp.current) : null;
    var pot = (sp && !adult) ? num1(sp.potential) : null;
    var ratings = {};
    if (sp && sp.ratings) {
      RATE_DEFS.forEach(function (d) {
        var v = num1(sp.ratings[d[0]]);
        if (v != null) ratings[d[0]] = v;
      });
    }
    var ko = (sp && (sp.commentKo || sp.expert_comment)) || '';
    var en = (sp && (sp.commentEn || sp.expert_comment_en)) || '';
    var comment = isEn() ? (en || ko) : (ko || en);
    var code = String(raw.code || raw.name || '').trim();
    var name = String(raw.name || raw.code || '').trim();
    return {
      code: code, name: name,
      morph: String(raw.morph || '').trim(),
      color: String(raw.color || '').trim(),
      sex: raw.sex || '',
      size: sizeRaw,
      sizeLabel: sizeText(sizeRaw),
      borned: dateText(raw.borned),
      weight: weightText(raw.weight),
      number: raw.number != null ? String(raw.number).trim() : '',
      price: (raw.price != null && Number(raw.price) > 0) ? Number(raw.price) : null,
      photos: resolvePhotos(raw.photos || []),
      spot: sp ? { current: cur, potential: pot, adult: adult, ratings: ratings, comment: comment, total: sp.total != null ? sp.total : null, mm3plus: sp.mm3plus != null ? sp.mm3plus : null, mm5plus: sp.mm5plus != null ? sp.mm5plus : null } : null
    };
  }

  function linkFor(code) {
    return SITE + '/g/?id=' + encodeURIComponent(code || '') + '&lang=' + curLang();
  }
  function shortLink(code) {
    /* 카드에 찍는 표시용 짧은 주소 — 사람이 읽는 글자(한글 코드) 그대로, QR에는 인코딩 URL */
    return 'primalmorph.github.io/g/?id=' + String(code || '') + '&lang=' + curLang();
  }
  function fitFont(ctx, text, maxW, startSize, minSize, fontTpl) {
    var size = startSize;
    ctx.font = fontTpl.replace('{s}', size);
    while (size > minSize && ctx.measureText(text).width > maxW) { size -= 1; ctx.font = fontTpl.replace('{s}', size); }
    if (ctx.measureText(text).width <= maxW) return text;
    var t = text, cut = 2;
    while (t.length > 10 && ctx.measureText(t).width > maxW) {
      cut += 2;
      t = text.slice(0, Math.max(8, Math.ceil((text.length - cut) / 2))) + '…' + text.slice(-Math.floor((text.length - cut) / 2));
    }
    return t;
  }

  function trimComment(txt, maxLen) {
    txt = String(txt || '').replace(/\s+/g, ' ').trim();
    if (!txt) return '';
    if (txt.length <= maxLen) return txt;
    var cut = txt.slice(0, maxLen);
    var m = cut.match(/^.*[.!?。！？]\s?/);
    if (m && m[0].length >= maxLen * 0.55) return m[0].trim();
    var sp = cut.lastIndexOf(' ');
    if (sp > maxLen * 0.7) cut = cut.slice(0, sp);
    return cut.replace(/[\s,.;:·-]+$/, '') + '…';
  }

  /* 카톡·DM용 요약 문구 */
  function summaryText(d) {
    var lines = [];
    var head = '[' + (isEn() ? 'PRIMALMORPH SEMINARIUM' : 'PRIMALMORPH 세미나리움') + '] ' + (d.name || d.code);
    lines.push(head);
    var sub = [d.morph, d.color].filter(Boolean).join(' · ');
    if (sub) lines.push(sub);
    var meta = [sexText(d.sex)];
    if (d.sizeLabel) meta.push(d.sizeLabel);
    if (d.borned) meta.push(L('해칭 ', 'Hatched ') + d.borned);
    if (d.weight) meta.push(d.weight);
    lines.push(meta.filter(Boolean).join(' · '));
    if (d.spot && d.spot.current != null) {
      var rk = [];
      RATE_DEFS.forEach(function (r) { if (d.spot.ratings[r[0]] != null) rk.push(L(r[1], r[2]) + ' ' + d.spot.ratings[r[0]].toFixed(1)); });
      var s = L('스팟 ', 'Spot ') + d.spot.current.toFixed(1) + '/20' + (d.spot.potential != null ? L(' (포텐셜 ', ' (potential ') + d.spot.potential.toFixed(1) + ')' : '');
      if (rk.length) s += ' — ' + rk.join(' · ');
      lines.push(s);
    }
    var cm = trimComment(d.spot && d.spot.comment, 170);
    if (cm) lines.push('“' + cm + '”');
    if (d.price) lines.push(L('분양가 ', 'Price ') + won(d.price));
    lines.push(linkFor(d.code));
    return lines.join('\n');
  }

  /* ---------------- Canvas 카드 (1080×1350) ---------------- */
  function loadImage(src, cors) {
    return new Promise(function (resolve, reject) {
      var im = new Image();
      if (cors) im.crossOrigin = 'anonymous';
      im.onload = function () { resolve(im); };
      im.onerror = function () { reject(new Error('img')); };
      im.src = src;
    });
  }
  function assetUrl(name) { return new URL('../assets/' + name, document.baseURI).href; }

  function roundRect(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  function drawSpaced(ctx, text, x, y, spacing, align) {
    var chars = String(text || '').split('');
    var total = 0, i;
    for (i = 0; i < chars.length; i++) total += ctx.measureText(chars[i]).width + (i < chars.length - 1 ? spacing : 0);
    var cx = align === 'right' ? x - total : (align === 'center' ? x - total / 2 : x);
    var prevAlign = ctx.textAlign;
    ctx.textAlign = 'left';
    for (i = 0; i < chars.length; i++) {
      ctx.fillText(chars[i], cx, y);
      cx += ctx.measureText(chars[i]).width + spacing;
    }
    ctx.textAlign = prevAlign;
    return total;
  }
  function starPath(ctx, cx, cy, R) {
    var r = R * 0.46;
    ctx.beginPath();
    for (var i = 0; i < 10; i++) {
      var ang = -Math.PI / 2 + i * Math.PI / 5;
      var rad = (i % 2 === 0) ? R : r;
      var px = cx + Math.cos(ang) * rad, py = cy + Math.sin(ang) * rad;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
  }
  function drawStars(ctx, x, y, size, value, colorOn, colorOff) {
    /* x,y = left/baseline-top of star row; size = star radius; value 0..5 (0.5 steps) */
    var gap = size * 2.35;
    for (var i = 0; i < 5; i++) {
      var cx = x + size + i * gap, cy = y + size;
      starPath(ctx, cx, cy, size);
      ctx.fillStyle = colorOff; ctx.fill();
      var fill = Math.max(0, Math.min(1, (Number(value) || 0) - i));
      if (fill > 0) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(cx - size - 1, cy - size - 1, (size * 2 + 2) * fill, size * 2 + 2);
        ctx.clip();
        starPath(ctx, cx, cy, size);
        ctx.fillStyle = colorOn; ctx.fill();
        ctx.restore();
      }
    }
  }
  function wrapLines(ctx, text, maxWidth, maxLines) {
    text = String(text || '').replace(/\s+/g, ' ').trim();
    if (!text) return [];
    var lines = [], line = '';
    var tokens = text.split(' ');
    for (var i = 0; i < tokens.length; i++) {
      var cand = line ? line + ' ' + tokens[i] : tokens[i];
      if (ctx.measureText(cand).width <= maxWidth) { line = cand; continue; }
      if (line) { lines.push(line); line = ''; }
      var tok = tokens[i];
      if (ctx.measureText(tok).width <= maxWidth) { line = tok; continue; }
      /* 긴 단어(한글 등)는 글자 단위로 분할 */
      var chunk = '';
      for (var j = 0; j < tok.length; j++) {
        if (ctx.measureText(chunk + tok[j]).width > maxWidth && chunk) { lines.push(chunk); chunk = ''; }
        chunk += tok[j];
      }
      line = chunk;
    }
    if (line) lines.push(line);
    if (lines.length > maxLines) {
      lines = lines.slice(0, maxLines);
      var last = lines[maxLines - 1];
      while (last.length > 1 && ctx.measureText(last + '…').width > maxWidth) last = last.slice(0, -1);
      lines[maxLines - 1] = last.replace(/[\s,.;:]+$/, '') + '…';
    }
    return lines;
  }

  var FONT_SERIF = '"Noto Serif KR", "Pretendard Variable", Pretendard, serif';
  var FONT_SANS = '"Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
  var FONT_DISPLAY = '"Cormorant Garamond", "Noto Serif KR", Georgia, serif';

  async function renderCard(data) {
    var d = normalize(data);
    var W = 1080, H = 1350, M = 64;
    var canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    var ctx = canvas.getContext('2d');

    /* 폰트 준비 (실패해도 진행) */
    try {
      var fonts = ['600 34px "Cormorant Garamond"', '700 68px "Noto Serif KR"', '400 27px "Noto Serif KR"', '600 24px "Pretendard Variable"', '700 68px "Pretendard Variable"'];
      if (document.fonts && document.fonts.load) {
        await Promise.all(fonts.map(function (f) { return document.fonts.load(f, '도트 0123').catch(function () {}); }));
      }
      if (document.fonts && document.fonts.ready) { try { await document.fonts.ready; } catch (e) {} }
    } catch (e) {}

    /* 배경 — 보태니컬 온실 이미지(있으면) + 딥 그린 그라데이션 */
    var bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, '#12200f');
    bgGrad.addColorStop(0.55, '#0a120c');
    bgGrad.addColorStop(1, '#050806');
    ctx.fillStyle = bgGrad; ctx.fillRect(0, 0, W, H);
    try {
      var bgImg = await loadImage(assetUrl('bg-conservatory.webp'), true);
      ctx.save(); ctx.globalAlpha = 0.20;
      var br = Math.max(W / bgImg.width, H / bgImg.height);
      var bw = bgImg.width * br, bh = bgImg.height * br;
      ctx.drawImage(bgImg, (W - bw) / 2, (H - bh) / 2, bw, bh);
      ctx.restore();
    } catch (e) {}
    var veil = ctx.createLinearGradient(0, 0, 0, H);
    veil.addColorStop(0, 'rgba(6,10,7,0.55)');
    veil.addColorStop(0.4, 'rgba(6,10,7,0.72)');
    veil.addColorStop(1, 'rgba(4,7,5,0.92)');
    ctx.fillStyle = veil; ctx.fillRect(0, 0, W, H);
    var glow = ctx.createRadialGradient(880, 60, 10, 880, 60, 620);
    glow.addColorStop(0, 'rgba(224,138,60,0.20)');
    glow.addColorStop(1, 'rgba(224,138,60,0)');
    ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);

    /* 골드 헤어라인 프레임 */
    ctx.strokeStyle = 'rgba(218,165,90,0.55)'; ctx.lineWidth = 1.6;
    roundRect(ctx, 30, 30, W - 60, H - 60, 26); ctx.stroke();
    ctx.strokeStyle = 'rgba(218,165,90,0.18)'; ctx.lineWidth = 1;
    roundRect(ctx, 42, 42, W - 84, H - 84, 18); ctx.stroke();

    /* 헤더 */
    ctx.fillStyle = '#F4EDDF';
    ctx.font = '600 34px ' + FONT_DISPLAY;
    ctx.textBaseline = 'alphabetic';
    drawSpaced(ctx, 'PRIMALMORPH', M, 108, 7, 'left');
    ctx.fillStyle = '#D8A15A';
    ctx.font = '600 15px ' + FONT_SANS;
    drawSpaced(ctx, 'SEMINARIUM', M + 2, 136, 6, 'left');
    ctx.fillStyle = '#B9AE97';
    ctx.font = '600 13px ' + FONT_SANS;
    drawSpaced(ctx, isEn() ? 'SPECIMEN CARD' : '개체 카드', W - M, 108, 3.5, 'right');
    if (d.number) {
      ctx.fillStyle = '#8E8674';
      ctx.font = '500 13px ' + FONT_SANS;
      drawSpaced(ctx, 'NO. ' + d.number, W - M, 136, 2.5, 'right');
    }

    /* 사진 (라벨 사진 제외 — resolvePhotos 통과분만) */
    var PX = M, PY = 164, PW = W - M * 2, PH = 486;
    ctx.save();
    roundRect(ctx, PX, PY, PW, PH, 22); ctx.clip();
    ctx.fillStyle = '#0b120d'; ctx.fillRect(PX, PY, PW, PH);
    var drawn = false;
    for (var i = 0; i < d.photos.length && !drawn; i++) {
      try {
        var im = await loadImage(d.photos[i], true);
        var sc = Math.max(PW / im.width, PH / im.height);
        var dw = im.width * sc, dh = im.height * sc;
        ctx.drawImage(im, PX + (PW - dw) / 2, PY + (PH - dh) / 2, dw, dh);
        drawn = true;
      } catch (e) { /* 다음 사진 시도 */ }
    }
    if (!drawn) {
      ctx.fillStyle = '#0f1912'; ctx.fillRect(PX, PY, PW, PH);
      ctx.fillStyle = 'rgba(218,165,90,0.55)';
      ctx.font = '600 26px ' + FONT_DISPLAY;
      ctx.textAlign = 'center';
      drawSpaced(ctx, 'PRIMAL MORPH', PX + PW / 2, PY + PH / 2 + 8, 5, 'center');
      ctx.textAlign = 'left';
    }
    var shade = ctx.createLinearGradient(0, PY + PH - 140, 0, PY + PH);
    shade.addColorStop(0, 'rgba(0,0,0,0)'); shade.addColorStop(1, 'rgba(0,0,0,0.38)');
    ctx.fillStyle = shade; ctx.fillRect(PX, PY + PH - 160, PW, 160);
    ctx.restore();
    ctx.strokeStyle = 'rgba(218,165,90,0.45)'; ctx.lineWidth = 1.4;
    roundRect(ctx, PX, PY, PW, PH, 22); ctx.stroke();

    /* 이름 · 모프 */
    var y = 678;
    ctx.fillStyle = '#D8A15A';
    ctx.font = '600 20px ' + FONT_SANS;
    drawSpaced(ctx, isEn() ? 'SPECIMEN' : '개체', M, y, 3.5, 'left');
    if (d.code && d.code !== d.name) {
      ctx.fillStyle = '#9C9283'; ctx.font = '500 20px ' + FONT_SANS;
      ctx.fillText(d.code, M + 120, y);
    }
    y += 66;
    var nm = d.name || d.code || '';
    var nmSize = 68;
    ctx.font = '700 ' + nmSize + 'px ' + FONT_SERIF;
    while (nmSize > 34 && ctx.measureText(nm).width > PW) { nmSize -= 4; ctx.font = '700 ' + nmSize + 'px ' + FONT_SERIF; }
    ctx.fillStyle = '#F6EFE0';
    ctx.fillText(nm, M, y);
    y += 46;
    var sub = [d.morph, d.color].filter(Boolean).join(' · ');
    if (sub) {
      ctx.fillStyle = '#E3D9C4'; ctx.font = '500 27px ' + FONT_SANS;
      var subSize = 27;
      while (subSize > 18 && ctx.measureText(sub).width > PW) { subSize -= 1; ctx.font = '500 ' + subSize + 'px ' + FONT_SANS; }
      ctx.fillText(sub, M, y);
    }

    /* 메타 필(pills) */
    y += 22;
    var pills = [sexText(d.sex)];
    if (d.sizeLabel) pills.push(d.sizeLabel);
    if (d.borned) pills.push(L('해칭 ', 'Hatched ') + d.borned);
    if (d.weight) pills.push(d.weight);
    ctx.font = '600 22px ' + FONT_SANS;
    var px = M, py = y;
    pills.filter(Boolean).forEach(function (t) {
      var tw = ctx.measureText(t).width + 34;
      if (px + tw > W - M) { px = M; py += 54; }
      roundRect(ctx, px, py, tw, 44, 22);
      ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fill();
      ctx.strokeStyle = 'rgba(218,165,90,0.36)'; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.fillStyle = '#EFE6D2'; ctx.textBaseline = 'middle';
      ctx.fillText(t, px + 17, py + 23);
      ctx.textBaseline = 'alphabetic';
      px += tw + 10;
    });
    y = py + 44 + 22;

    /* 스팟 패널 */
    var PH2 = (d.spot && (d.spot.current != null || Object.keys(d.spot.ratings).length)) ? 168 : 0;
    if (PH2) {
      var SX = M, SY = y, SW = PW;
      roundRect(ctx, SX, SY, SW, PH2, 20);
      ctx.fillStyle = 'rgba(255,255,255,0.045)'; ctx.fill();
      ctx.strokeStyle = 'rgba(218,165,90,0.30)'; ctx.lineWidth = 1.3; ctx.stroke();
      /* 왼쪽: 총점 */
      ctx.fillStyle = '#C9A46A'; ctx.font = '600 14px ' + FONT_SANS;
      drawSpaced(ctx, 'SPOT SCORE', SX + 28, SY + 38, 2.5, 'left');
      if (d.spot.current != null) {
        ctx.fillStyle = '#F2C98E';
        ctx.font = '700 72px ' + FONT_DISPLAY;
        var totalTxt = d.spot.current.toFixed(1);
        ctx.fillText(totalTxt, SX + 26, SY + 112);
        var tw = ctx.measureText(totalTxt).width;
        ctx.fillStyle = '#9C9283'; ctx.font = '600 22px ' + FONT_SANS;
        ctx.fillText('/ 20', SX + 26 + tw + 8, SY + 110);
        if (d.spot.potential != null) {
          ctx.fillStyle = '#BFD6AE'; ctx.font = '600 15px ' + FONT_SANS;
          drawSpaced(ctx, isEn() ? 'POTENTIAL' : '포텐셜', SX + 28, SY + 140, 1.5, 'left');
          ctx.font = '700 26px ' + FONT_SANS; ctx.fillStyle = '#CFE4BE';
          ctx.fillText(d.spot.potential.toFixed(1), SX + 118, SY + 142);
        } else {
          ctx.fillStyle = '#9C9283'; ctx.font = '500 17px ' + FONT_SANS;
          ctx.fillText(isEn() ? 'Adult · current score' : '성체 · 커런트 기준', SX + 28, SY + 142);
        }
      }
      /* 오른쪽: 4영역 별점 2×2 */
      var RX = SX + 400, RW = 250, colW = 268, rowH = 74;
      RATE_DEFS.forEach(function (rd, idx) {
        var v = d.spot.ratings[rd[0]];
        if (v == null) return;
        var cx = RX + (idx % 2) * colW;
        var cy = SY + 26 + Math.floor(idx / 2) * rowH;
        ctx.fillStyle = '#CFC5B0'; ctx.font = '600 19px ' + FONT_SANS;
        ctx.fillText(L(rd[1], rd[2]), cx, cy + 18);
        ctx.fillStyle = '#F2C98E'; ctx.font = '700 21px ' + FONT_SANS;
        ctx.textAlign = 'right';
        ctx.fillText(v.toFixed(1), cx + RW - 8, cy + 18);
        ctx.textAlign = 'left';
        drawStars(ctx, cx, cy + 28, 12, v, '#E5A55A', 'rgba(244,237,221,0.16)');
      });
      y = SY + PH2 + 26;
    }

    /* 브리더 코멘트 (고객 공개용 expert_comment만) */
    var comment = trimComment(d.spot && d.spot.comment, 240);
    if (comment) {
      ctx.fillStyle = '#C9A46A'; ctx.font = '600 14px ' + FONT_SANS;
      drawSpaced(ctx, isEn() ? "BREEDER'S NOTE" : '브리더 노트', M, y, 2.5, 'left');
      y += 42;
      ctx.fillStyle = '#DCE3DA';
      var cs = 26;
      ctx.font = '400 ' + cs + 'px ' + FONT_SERIF;
      var lines = wrapLines(ctx, '“' + comment + '”', PW, 2);
      for (var li = 0; li < lines.length; li++) {
        ctx.fillText(lines[li], M, y + li * 38);
      }
      y += (lines.length - 1) * 38 + 30;
    } else {
      y += 8;
    }

    /* 푸터 — 분양가(있을 때만) · 짧은 주소 · QR */
    var FY = H - 192;
    var QS = 112, QX = W - M - QS + 4, QY = FY + 16;
    ctx.strokeStyle = 'rgba(218,165,90,0.22)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(M, FY); ctx.lineTo(W - M, FY); ctx.stroke();

    if (d.price) {
      ctx.fillStyle = '#C9A46A'; ctx.font = '600 14px ' + FONT_SANS;
      drawSpaced(ctx, isEn() ? 'PRICE' : '분양가', M, FY + 38, 2.5, 'left');
      ctx.fillStyle = '#F2C98E'; ctx.font = '700 44px ' + FONT_SANS;
      ctx.fillText(won(d.price), M, FY + 90);
    } else {
      ctx.fillStyle = '#B9AE97'; ctx.font = '600 20px ' + FONT_SANS;
      drawSpaced(ctx, 'PRIMALMORPH SEMINARIUM', M, FY + 62, 1.5, 'left');
    }
    ctx.fillStyle = '#C9C0AE';
    var urlMax = QX - 16 - M;
    var urlTxt = fitFont(ctx, shortLink(d.code), urlMax, 19, 13, '500 {s}px ' + FONT_SANS);
    ctx.fillText(urlTxt, M, FY + 136);

    /* QR */
    try {
      if (typeof window.qrcode === 'function') {
        var url = linkFor(d.code);
        var qr = window.qrcode(0, 'M');
        qr.addData(url); qr.make();
        var qn = qr.getModuleCount();
        var pad = 10;
        roundRect(ctx, QX - 4, QY - 4, QS + 8, QS + 8, 12);
        ctx.fillStyle = '#F4EDDF'; ctx.fill();
        var cell = (QS - pad * 2) / qn;
        ctx.fillStyle = '#0A100C';
        for (var r = 0; r < qn; r++) {
          for (var c = 0; c < qn; c++) {
            if (!qr.isDark(r, c)) continue;
            ctx.fillRect(QX + pad + c * cell, QY + pad + r * cell, cell + 0.6, cell + 0.6);
          }
        }
      }
    } catch (e) { /* QR 실패해도 카드는 유효 */ }

    return canvas;
  }

  /* ---------------- 모달 ---------------- */
  var CSS = [
    '.pms-bg{position:fixed;inset:0;z-index:200;background:rgba(3,6,4,.74);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);opacity:0;pointer-events:none;transition:opacity .18s}',
    '.pms-bg.on{opacity:1;pointer-events:auto}',
    '.pms{position:fixed;left:50%;top:50%;transform:translate(-50%,-47%) scale(.985);z-index:201;width:min(560px,calc(100vw - 24px));max-height:calc(100dvh - 24px);overflow:auto;background:linear-gradient(170deg,#12201a,#0a100c 72%);border:1px solid rgba(218,165,90,.38);border-radius:20px;color:#F4EDDF;box-shadow:0 46px 90px -34px #000,inset 0 1px 0 rgba(255,255,255,.06);opacity:0;pointer-events:none;transition:opacity .18s,transform .18s;font-family:"Pretendard Variable",Pretendard,"Apple SD Gothic Neo","Malgun Gothic",sans-serif}',
    '.pms.on{opacity:1;pointer-events:auto;transform:translate(-50%,-50%) scale(1)}',
    '.pms-h{display:flex;align-items:flex-start;gap:10px;padding:18px 20px 14px;border-bottom:1px solid rgba(244,237,221,.10)}',
    '.pms-h .k{font-size:10px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:#D8A15A}',
    '.pms-h b{display:block;font-family:"Noto Serif KR",serif;font-size:21px;font-weight:700;letter-spacing:-.01em;margin-top:3px;line-height:1.25;word-break:break-word}',
    '.pms-h button{margin-left:auto;flex:none;width:34px;height:34px;border-radius:50%;border:1px solid rgba(244,237,221,.18);background:rgba(244,237,221,.05);color:#DCE3DA;font-size:15px;line-height:1;cursor:pointer}',
    '.pms-h button:hover{background:rgba(244,237,221,.12)}',
    '.pms-body{padding:16px 20px 20px}',
    '.pms-prev{border-radius:14px;overflow:hidden;border:1px solid rgba(218,165,90,.25);background:#070b08;min-height:120px;display:grid;place-items:center}',
    '.pms-prev canvas{display:block;width:100%;height:auto}',
    '.pms-prev .sp{font-size:12px;color:#9C9283;padding:34px 10px}',
    '.pms-acts{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:14px}',
    '.pms-acts button{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:46px;padding:0 12px;border-radius:12px;cursor:pointer;font-family:inherit;font-size:13px;font-weight:700;letter-spacing:-.01em;line-height:1.25;text-align:center}',
    '.pms-acts .pri{background:linear-gradient(158deg,#F2AA5F,#D9812F);border:1px solid rgba(240,178,104,.55);color:#17100A;grid-column:1/-1}',
    '.pms-acts .gho{border:1px solid rgba(244,237,221,.24);background:rgba(244,237,221,.04);color:#F4EDDF}',
    '.pms-acts .gho:hover{background:rgba(244,237,221,.10)}',
    '.pms-acts .gho.wide{grid-column:1/-1}',
    '.pms-text{width:100%;margin-top:10px;min-height:96px;max-height:180px;resize:vertical;border-radius:12px;border:1px solid rgba(244,237,221,.16);background:rgba(4,8,6,.55);color:#E6DDC9;font-family:inherit;font-size:12.5px;line-height:1.65;padding:10px 12px}',
    '.pms-note{margin:10px 0 0;font-size:11px;line-height:1.6;color:#9C9283}',
    '.pms-msg{margin-top:8px;min-height:18px;font-size:12px;font-weight:700;color:#BFD6AE}',
    '.pms-msg.err{color:#F2A392}',
    '@media (max-width:420px){.pms-body{padding:14px 14px 16px}.pms-acts{grid-template-columns:1fr}.pms-acts .pri,.pms-acts .gho.wide{grid-column:auto}}'
  ].join('\n');

  var T = {
    share: ['개체 공유', 'Share specimen'],
    close: ['닫기', 'Close'],
    link: ['🔗 링크 복사', '🔗 Copy link'],
    dm: ['💬 카톡·DM 문구 복사', '💬 Copy caption for DM'],
    png: ['🖼 카드 이미지 저장 (PNG)', '🖼 Save card image (PNG)'],
    native: ['📲 공유 시트 열기', '📲 Share…'],
    building: ['카드 이미지를 만드는 중…', 'Building card image…'],
    note: ['라벨 사진·내부 메모·예상 가치는 포함하지 않습니다.', 'Label photos, internal notes and value estimates are never included.'],
    copiedLink: ['링크가 복사되었습니다.', 'Link copied.'],
    copiedDm: ['요약 문구가 복사되었습니다.', 'Caption copied.'],
    copyFail: ['복사가 막혔습니다. 아래 문구를 길게 눌러 직접 복사해 주세요.', 'Copy was blocked — long-press the text below to copy it.'],
    pngOk: ['PNG 저장을 시작했습니다. 저장이 안 되면 카드를 길게 눌러 저장하세요.', 'PNG download started. If nothing saves, long-press the card to save it.'],
    pngFail: ['이미지를 저장하지 못했습니다. 카드를 길게 눌러 저장해 주세요.', 'Could not save the image — long-press the card to save it.'],
    pngTainted: ['사진을 불러오지 못해 저장이 막혔습니다. 주소를 복사해 공유해 주세요.', 'The photo blocked saving — copy the link instead.']
  };
  function t(key) { return isEn() ? T[key][1] : T[key][0]; }

  var lastCanvas = null;

  function ensureDom() {
    if (document.getElementById('pms')) return;
    var st = document.createElement('style'); st.id = 'pmsStyle'; st.textContent = CSS; document.head.appendChild(st);
    var bg = document.createElement('div'); bg.className = 'pms-bg'; bg.id = 'pmsBg';
    var m = document.createElement('div'); m.className = 'pms'; m.id = 'pms'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'pmsTitle');
    m.innerHTML =
      '<div class="pms-h"><div style="min-width:0;flex:1"><div class="k" id="pmsK">SHARE</div><b id="pmsTitle">—</b></div>' +
      '<button type="button" id="pmsClose" aria-label="close">✕</button></div>' +
      '<div class="pms-body">' +
        '<div class="pms-prev" id="pmsPrev"><div class="sp">' + t('building') + '</div></div>' +
        '<div class="pms-acts">' +
          '<button type="button" class="pri" data-pms="link"></button>' +
          '<button type="button" class="gho" data-pms="dm"></button>' +
          '<button type="button" class="gho" data-pms="png"></button>' +
          '<button type="button" class="gho wide" data-pms="native" hidden></button>' +
        '</div>' +
        '<textarea class="pms-text" id="pmsText" readonly></textarea>' +
        '<div class="pms-note" id="pmsNote"></div>' +
        '<div class="pms-msg" id="pmsMsg"></div>' +
      '</div>';
    document.body.appendChild(bg); document.body.appendChild(m);
    bg.addEventListener('click', close);
    m.querySelector('#pmsClose').addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && m.classList.contains('on')) { e.stopPropagation(); close(); } }, true);
  }

  var S = { data: null, link: '', dm: '', canvas: null, fileName: '' };

  function msg(text, err) {
    var el = document.getElementById('pmsMsg');
    if (!el) return;
    el.textContent = text || '';
    el.className = 'pms-msg' + (err ? ' err' : '');
  }

  function copyText(text, okMsg) {
    function done(ok) { if (ok) msg(okMsg, false); else msg(t('copyFail'), true); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy(text)); });
    } else done(fallbackCopy(text));
  }
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', '');
    ta.style.position = 'fixed'; ta.style.top = '-1000px'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.focus(); ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    ta.remove();
    return ok;
  }

  function savePng() {
    var c = S.canvas;
    if (!c) { msg(t('pngFail'), true); return; }
    try {
      c.toBlob(function (blob) {
        if (!blob) { msg(t('pngFail'), true); return; }
        try {
          var url = URL.createObjectURL(blob);
          var a = document.createElement('a');
          a.href = url; a.download = S.fileName || 'primalmorph_card.png';
          document.body.appendChild(a); a.click(); a.remove();
          setTimeout(function () { try { URL.revokeObjectURL(url); } catch (e) {} }, 4000);
          msg(t('pngOk'), false);
        } catch (e) { msg(t('pngFail'), true); }
      }, 'image/png');
    } catch (e) { msg(t('pngTainted'), true); }
  }

  function nativeShare() {
    var d = S.data; if (!d) return;
    var payload = { title: d.name || d.code, text: S.dm, url: S.link };
    try { navigator.share(payload).catch(function () {}); } catch (e) {}
  }

  function wire() {
    var m = document.getElementById('pms');
    if (!m || m.dataset.wired) return;
    m.dataset.wired = '1';
    m.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-pms]') : null;
      if (!b) return;
      var act = b.getAttribute('data-pms');
      if (act === 'link') copyText(S.link, t('copiedLink'));
      else if (act === 'dm') copyText(S.dm, t('copiedDm'));
      else if (act === 'png') savePng();
      else if (act === 'native') nativeShare();
    });
  }

  async function open(raw) {
    ensureDom(); wire();
    var d = normalize(raw);
    S.data = d;
    S.link = linkFor(d.code);
    S.dm = summaryText(d);
    S.canvas = null;
    S.fileName = 'primalmorph_' + String(d.code || 'specimen').replace(/[\\/:*?"<>|\s]+/g, '_') + '.png';

    var m = document.getElementById('pms');
    document.getElementById('pmsK').textContent = isEn() ? 'SHARE · SPECIMEN CARD' : 'SHARE · 공유하기';
    document.getElementById('pmsTitle').textContent = (d.name || d.code) + (d.code && d.code !== d.name ? ' · ' + d.code : '');
    m.querySelector('[data-pms="link"]').textContent = t('link');
    m.querySelector('[data-pms="dm"]').textContent = t('dm');
    m.querySelector('[data-pms="png"]').textContent = t('png');
    var nat = m.querySelector('[data-pms="native"]');
    nat.textContent = t('native');
    nat.hidden = !(navigator.share && window.isSecureContext !== false);
    document.getElementById('pmsText').value = S.dm;
    document.getElementById('pmsNote').textContent = t('note');
    msg('', false);
    var prev = document.getElementById('pmsPrev');
    prev.innerHTML = '<div class="sp">' + t('building') + '</div>';

    document.getElementById('pmsBg').classList.add('on');
    m.classList.add('on');

    try {
      var canvas = await renderCard(raw);
      S.canvas = canvas; lastCanvas = canvas;
      /* 모달이 닫혔거나 다른 개체로 바뀐 경우 미리보기 갱신 생략 */
      if (S.data === d) {
        prev.innerHTML = '';
        canvas.style.width = '100%'; canvas.style.height = 'auto'; canvas.style.display = 'block';
        prev.appendChild(canvas);
      }
    } catch (e) {
      if (S.data === d) prev.innerHTML = '<div class="sp">' + t('pngFail') + '</div>';
    }
  }

  function close() {
    var m = document.getElementById('pms'), bg = document.getElementById('pmsBg');
    if (m) m.classList.remove('on');
    if (bg) bg.classList.remove('on');
  }

  window.PMShare = {
    open: open,
    close: close,
    linkFor: linkFor,
    summaryText: function (raw) { return summaryText(normalize(raw)); },
    resolvePhotos: resolvePhotos,
    isBlockedPhoto: isBlockedPhoto,
    BLOCKED_PHOTO_IDS: BLOCKED_PHOTO_IDS,
    _renderCard: renderCard,
    _lastCanvas: function () { return lastCanvas; }
  };
})();
