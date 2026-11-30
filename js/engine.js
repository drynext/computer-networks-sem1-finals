/* ==========================================================================
   engine.js — Ngân hàng câu hỏi + tạo đề + chấm điểm (không đụng tới DOM)
   Nguyên tắc: khoá đáp án luôn là khoá GỐC (A/B/C/D trong PDF). Khi xáo trộn
   đáp án chỉ đổi THỨ TỰ HIỂN THỊ (item.order), nên chấm điểm không bao giờ sai.
   ========================================================================== */
(function (root) {
  'use strict';
  var DATA = root.MMT_DATA || {};
  var CHAPTERS = root.MMT_CHAPTERS || {};
  var EXPLAIN = root.MMT_EXPLAIN || {};
  var LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
  var LEVELS = { 1: 'Nhận biết', 2: 'Thông hiểu', 3: 'Vận dụng' };
  var NCH = 5;   // số chương

  var bank = [], byId = {};
  for (var ch = 1; ch <= NCH; ch++) {
    (DATA[ch] || []).forEach(function (q) {
      q.explanation = EXPLAIN[q.id] || '';
      bank.push(q);
      byId[q.id] = q;
    });
  }
  var gradable = bank.filter(function (q) { return q.type === 'mcq'; });

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function sameSet(a, b) {
    if (a.length !== b.length) return false;
    var x = a.slice().sort(), y = b.slice().sort();
    for (var i = 0; i < x.length; i++) if (x[i] !== y[i]) return false;
    return true;
  }
  function isCorrect(q, sel) { return sel.length > 0 && sameSet(sel, q.answer); }

  /* Lấy danh sách câu theo phạm vi. ctx = { mistakes, stats } */
  function buildPool(scope, ctx, level) {
    ctx = ctx || {};
    var mistakes = ctx.mistakes || {}, stats = ctx.stats || {}, lv = parseInt(level, 10) || 0, out;
    if (scope === 'all') out = gradable.slice();
    else if (scope === 'mistakes') out = gradable.filter(function (q) { return mistakes[q.id]; });
    else if (scope === 'unseen') out = gradable.filter(function (q) { return !stats[q.id]; });
    else {
      var n = parseInt(scope, 10);
      out = (n >= 1 && n <= NCH) ? gradable.filter(function (q) { return q.chapter === n; }) : [];
    }
    return lv ? out.filter(function (q) { return q.level === lv; }) : out;
  }

  function scopeLabel(scope) {
    if (scope === 'all') return 'Toàn bộ (C1–C5)';
    if (scope === 'mistakes') return 'Sổ tay câu sai';
    if (scope === 'unseen') return 'Câu chưa làm';
    return 'Chương ' + scope;
  }

  function displayOrder(q, shuffleOpt) {
    var keys = Object.keys(q.options);
    return (shuffleOpt && !q.noShuffle && keys.length > 2) ? shuffle(keys) : keys;
  }

  /* opts: { pool, count, shuffleQ, shuffleOpt, practice, timeMin, title, scope } */
  function createSession(opts) {
    var pool = opts.pool.slice();
    if (opts.shuffleQ) pool = shuffle(pool);
    var n = opts.count > 0 ? Math.min(opts.count, pool.length) : pool.length;
    pool = pool.slice(0, n);
    var items = pool.map(function (q) {
      return { id: q.id, order: displayOrder(q, opts.shuffleOpt), sel: [], flagged: false, checked: false };
    });
    var sec = (opts.timeMin || 0) * 60;
    return {
      practice: !!opts.practice, review: false, submitted: false,
      scope: opts.scope || 'all', level: opts.level || 0,
      scopeText: scopeLabel(opts.scope || 'all') + (opts.level ? ' • ' + LEVELS[opts.level] : ''),
      title: opts.title || '', startedAt: Date.now(),
      totalTimeSec: sec, timeLeft: sec, index: 0, items: items
    };
  }

  function grade(session) {
    var c = 0, w = 0, b = 0;
    session.items.forEach(function (it) {
      var q = byId[it.id];
      if (!it.sel.length) b++;
      else if (isCorrect(q, it.sel)) c++;
      else w++;
    });
    var total = session.items.length;
    var score = total ? Math.round(c / total * 100) / 10 : 0;
    return { correct: c, wrong: w, blank: b, total: total, score: score, accuracy: total ? Math.round(c / total * 100) : 0 };
  }

  function evalLabel(score) {
    if (score >= 9) return 'Xuất sắc';
    if (score >= 8) return 'Giỏi';
    if (score >= 6.5) return 'Khá';
    if (score >= 5) return 'Đạt yêu cầu';
    return 'Chưa đạt — cần ôn thêm';
  }

  function normalize(s) {
    return String(s || '').toLowerCase().replace(/đ/g, 'd').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }
  function matches(q, term) {
    if (!term) return true;
    var hay = normalize(q.question + ' ' + Object.keys(q.options).map(function (k) { return q.options[k]; }).join(' ') + ' ' + q.levelLabel + ' ' + q.num);
    return term.split(/\s+/).every(function (t) { return hay.indexOf(t) !== -1; });
  }

  function chapterTitle(ch) { return CHAPTERS[ch] ? 'Chương ' + ch + ': ' + CHAPTERS[ch].title : 'Chương ' + ch; }

  root.MMT = {
    LETTERS: LETTERS, LEVELS: LEVELS, NCH: NCH, bank: bank, byId: byId, gradable: gradable, chapters: CHAPTERS,
    shuffle: shuffle, isCorrect: isCorrect, buildPool: buildPool, scopeLabel: scopeLabel,
    createSession: createSession, grade: grade, evalLabel: evalLabel,
    normalize: normalize, matches: matches, chapterTitle: chapterTitle
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.MMT;
})(typeof window !== 'undefined' ? window : globalThis);
