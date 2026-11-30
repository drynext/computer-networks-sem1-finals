/* ==========================================================================
   ui.js — Giao diện & điều khiển (dùng MMT_STORE + MMT)
   ========================================================================== */
(function (root) {
  'use strict';
  var K = root.MMT, ST = root.MMT_STORE, KEYS = ST.KEYS;
  var $ = function (id) { return document.getElementById(id); };
  var PAGE_SIZE = 25;
  var HISTORY_KEEP_DETAIL = 30;   // chỉ giữ chi tiết đáp án cho 30 bài gần nhất (tránh đầy localStorage)
  var HISTORY_MAX = 200;

  var state = {
    view: 'dashboard', session: null, timer: null, paletteFilter: 'all',
    mistakes: {}, stats: {}, history: [], settings: { autoCheck: true },
    bank: { list: [], page: 1 }, searchTimer: null, lastResult: null
  };

  /* ---------- tiện ích ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmtTime(sec) {
    sec = Math.max(0, Math.round(sec));
    var m = Math.floor(sec / 60), s = sec % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }
  function fmtDate(iso) {
    try { return new Date(iso).toLocaleString('vi-VN'); } catch (e) { return String(iso || ''); }
  }
  function letterOf(item, key) { return K.LETTERS[item.order.indexOf(key)] || key; }

  /* ---------- lưu / nạp ---------- */
  function loadAll() {
    state.mistakes = ST.read(KEYS.mistakes, null);
    state.stats = ST.read(KEYS.stats, {});
    state.history = ST.read(KEYS.history, []);
    state.settings = ST.read(KEYS.settings, { autoCheck: true });
    if (state.mistakes === null) state.mistakes = {};
    // Loại bỏ ID không còn tồn tại trong ngân hàng
    Object.keys(state.mistakes).forEach(function (id) { if (!K.byId[id]) delete state.mistakes[id]; });
  }
  function saveMistakes() { ST.write(KEYS.mistakes, state.mistakes); updateBadge(); }
  function saveStats() { ST.write(KEYS.stats, state.stats); }
  function saveHistory() {
    state.history.forEach(function (h, i) { if (i >= HISTORY_KEEP_DETAIL) delete h.qs; });
    if (state.history.length > HISTORY_MAX) state.history.length = HISTORY_MAX;
    if (!ST.write(KEYS.history, state.history)) {
      // hết dung lượng: bỏ chi tiết các bài cũ rồi ghi lại
      state.history.forEach(function (h, i) { if (i >= 5) delete h.qs; });
      ST.write(KEYS.history, state.history);
    }
  }
  function updateBadge() { $('badge-mistakes').textContent = Object.keys(state.mistakes).length; }

  function recordResult(id, correct) {
    var s = state.stats[id] || (state.stats[id] = { r: 0, w: 0, last: '' });
    if (correct) { s.r++; s.last = 'r'; delete state.mistakes[id]; }
    else {
      s.w++; s.last = 'w';
      var m = state.mistakes[id] || (state.mistakes[id] = { wrong: 0, last: '' });
      m.wrong++; m.last = new Date().toISOString();
    }
  }
  function recordItem(item, blankCounts) {
    if (item.recorded) return;
    var q = K.byId[item.id];
    if (!item.sel.length) { if (!blankCounts) return; recordResult(item.id, false); }
    else recordResult(item.id, K.isCorrect(q, item.sel));
    item.recorded = true;
  }

  /* ---------- modal ---------- */
  var modalCb = null;
  function openModal(title, desc, onOk, okLabel, hideCancel) {
    $('modal-title').textContent = title;
    $('modal-desc').textContent = desc;
    $('modal-cancel').style.display = hideCancel ? 'none' : 'inline-flex';
    $('modal-ok').textContent = okLabel || 'Đồng ý';
    modalCb = onOk || null;
    $('modal-ok').onclick = function () { var cb = modalCb; closeModal(); if (cb) cb(); };
    $('app-modal').classList.add('active');
  }
  function closeModal() { $('app-modal').classList.remove('active'); modalCb = null; }
  function info(title, desc, cb) { openModal(title, desc, cb, 'Đã hiểu', true); }

  /* ---------- điều hướng ---------- */
  var TITLES = {
    'dashboard': 'Bảng điều khiển', 'exam-setup': 'Cấu hình thi thử & luyện tập', 'exam-active': 'Phòng thi',
    'exam-result': 'Kết quả bài làm', 'bank': 'Ngân hàng câu hỏi', 'handbook': 'Cẩm nang từng chương', 'mistakes': 'Sổ tay câu sai', 'history': 'Lịch sử bài thi'
  };
  function sessionLive() { var s = state.session; return s && !s.submitted && !s.review; }

  function go(view) {
    if (sessionLive() && view !== 'exam-active') {
      openModal('Rời phòng thi?', 'Bài làm hiện tại sẽ được lưu lại. Bạn có thể tiếp tục từ Trang chủ bất cứ lúc nào.', function () {
        saveSession(); stopTimer(); state.session = null; perform(view);
      }, 'Rời và lưu bài');
      return;
    }
    if (state.session && state.session.review && view !== 'exam-active') state.session = null;
    perform(view);
  }
  function perform(view) {
    state.view = view;
    Array.prototype.forEach.call(document.querySelectorAll('.view-panel'), function (el) { el.classList.remove('active'); });
    $('view-' + view).classList.add('active');
    var s = state.session;
    $('page-title').textContent = view === 'exam-active' && s ? (s.review ? 'Xem lại bài làm' : (s.practice ? 'Luyện tập có phản hồi' : 'Phòng thi thử')) : TITLES[view];
    var navKey = view === 'exam-result' || view === 'exam-active' ? (s && s.practice ? 'quick' : 'exam-setup') : view;
    Array.prototype.forEach.call(document.querySelectorAll('.nav-item'), function (el) {
      el.classList.toggle('active', el.getAttribute('data-nav') === navKey);
    });
    updateBadge();
    if (view === 'dashboard') renderDashboard();
    else if (view === 'exam-setup') renderSetup();
    else if (view === 'bank') initBank();
    else if (view === 'handbook') renderHandbook();
    else if (view === 'mistakes') renderMistakes();
    else if (view === 'history') renderHistory();
    $('main-content').scrollTop = 0;
  }

  /* ---------- dashboard ---------- */
  function chapterStats(ch) {
    var list = K.gradable.filter(function (q) { return q.chapter === ch; });
    var done = 0, mastered = 0, mis = 0;
    list.forEach(function (q) {
      var s = state.stats[q.id];
      if (s) { done++; if (s.last === 'r') mastered++; }
      if (state.mistakes[q.id]) mis++;
    });
    return { total: list.length, refs: K.bank.filter(function (q) { return q.chapter === ch && q.type === 'reference'; }).length, done: done, mastered: mastered, mis: mis };
  }
  function levelSummary(ch) {
    var c = { 1: 0, 2: 0, 3: 0 };
    K.gradable.forEach(function (q) { if (q.chapter === ch) c[q.level]++; });
    return 'Nhận biết ' + c[1] + ' • Thông hiểu ' + c[2] + ' • Vận dụng ' + c[3];
  }
  function renderDashboard() {
    $('stat-total').textContent = K.gradable.length;
    var refs = K.bank.length - K.gradable.length;
    $('stat-total-lbl').textContent = 'Câu trắc nghiệm trong ngân hàng';
    $('stat-mistakes').textContent = Object.keys(state.mistakes).length;
    var r = 0, w = 0;
    Object.keys(state.stats).forEach(function (id) { r += state.stats[id].r; w += state.stats[id].w; });
    $('stat-acc').textContent = (r + w ? Math.round(r / (r + w) * 100) : 0) + '%';
    var exams = state.history.filter(function (h) { return !h.practice && !h.isPractice; });
    $('stat-high').textContent = exams.length ? Math.max.apply(null, exams.map(function (h) { return h.score; })).toFixed(1) : '--';

    var box = $('dash-chapters'); box.innerHTML = '';
    for (var ch = 1; ch <= K.NCH; ch++) {
      var cs = chapterStats(ch), pct = cs.total ? Math.round(cs.mastered / cs.total * 100) : 0;
      var card = document.createElement('div');
      card.className = 'chapter-card';
      card.innerHTML =
        '<div><div class="ch-title">' + esc(K.chapterTitle(ch)) + '</div>' +
        '<div class="ch-meta"><span><strong>' + cs.total + '</strong> câu trắc nghiệm</span><span>' + levelSummary(ch) + '</span>' +
        '<span>Đã làm: <strong>' + cs.done + '</strong>/' + cs.total + '</span>' +
        '<span style="color:' + (cs.mis ? 'var(--warning)' : 'var(--success)') + '">' + (cs.mis ? cs.mis + ' câu cần ôn lại' : 'Không có câu sai tồn đọng') + '</span></div>' +
        '<div style="display:flex;justify-content:space-between;font-size:.75rem;color:var(--muted)"><span>Đã nắm vững (lần làm gần nhất đúng)</span><span>' + pct + '%</span></div>' +
        '<div class="progress-bar"><div class="progress-fill" style="width:' + pct + '%"></div></div></div>' +
        '<div style="display:flex;gap:8px;margin-top:14px">' +
        '<button class="btn btn-secondary btn-sm" style="flex:1" onclick="UI.practiceChapter(' + ch + ')">Luyện tập</button>' +
        '<button class="btn btn-primary btn-sm" style="flex:1" onclick="UI.examChapter(' + ch + ')">Thi thử</button>' +
        '<button class="btn btn-outline btn-sm" style="flex:1" onclick="UI.browseChapter(' + ch + ')">Câu hỏi</button>' +
        '<button class="btn btn-outline btn-sm" style="flex:1" onclick="UI.openHandbook(' + ch + ')">Cẩm nang</button></div>';
      box.appendChild(card);
    }
    var saved = ST.read(KEYS.session, null);
    var banner = $('resume-banner');
    if (saved && saved.session && saved.session.items && saved.session.items.length && !sessionLive()) {
      var done = saved.session.items.filter(function (i) { return i.sel.length; }).length;
      $('resume-desc').textContent = (saved.session.title || 'Bài làm') + ' — đã làm ' + done + '/' + saved.session.items.length + ' câu (' + fmtDate(saved.savedAt) + ')';
      banner.classList.add('show');
    } else banner.classList.remove('show');
  }

  /* ---------- cấu hình đề ---------- */
  function renderSetup() {
    var sel = $('cfg-scope'), cur = sel.value || 'all';
    var opts = [['all', 'Toàn bộ ngân hàng (Chương 1 – 5)']];
    for (var ch = 1; ch <= K.NCH; ch++) opts.push([String(ch), K.chapterTitle(ch)]);
    opts.push(['mistakes', 'Sổ tay câu sai (' + Object.keys(state.mistakes).length + ' câu)']);
    opts.push(['unseen', 'Các câu chưa làm lần nào']);
    sel.innerHTML = opts.map(function (o) { return '<option value="' + o[0] + '">' + esc(o[1]) + '</option>'; }).join('');
    sel.value = cur;
    updateSetupInfo();
  }
  function updateSetupInfo() {
    var n = K.buildPool($('cfg-scope').value, state, $('cfg-level').value).length;
    $('cfg-scope-info').textContent = 'Phạm vi này có ' + n + ' câu trắc nghiệm.';
  }
  function startFromSetup(practice) {
    launch({
      scope: $('cfg-scope').value, level: parseInt($('cfg-level').value, 10) || 0, count: parseInt($('cfg-count').value, 10), timeMin: parseInt($('cfg-time').value, 10),
      shuffleQ: $('cfg-shuffle-q').checked, shuffleOpt: $('cfg-shuffle-o').checked, practice: practice
    });
  }
  function quickPractice() { launch({ scope: 'all', count: 20, shuffleQ: true, shuffleOpt: true, practice: true, title: 'Luyện nhanh 20 câu ngẫu nhiên' }); }
  function practiceChapter(ch) { launch({ scope: String(ch), count: 0, shuffleQ: false, shuffleOpt: false, practice: true, title: 'Luyện tập Chương ' + ch + ' (theo thứ tự tài liệu)' }); }
  function examChapter(ch) { launch({ scope: String(ch), count: 40, timeMin: 40, shuffleQ: true, shuffleOpt: true, practice: false, title: 'Thi thử Chương ' + ch }); }
  function browseChapter(ch) { state.bank.presetCh = String(ch); go('bank'); }

  function launch(o) {
    if (sessionLive()) { stopTimer(); }
    var pool = o.pool || K.buildPool(o.scope, state, o.level);
    if (!pool.length) {
      info('Thông báo', o.scope === 'mistakes' ? 'Sổ tay câu sai đang trống — hãy luyện tập hoặc thi thử trước.' : 'Không có câu hỏi nào trong phạm vi này.');
      return;
    }
    var s = K.createSession({ pool: pool, count: o.count, shuffleQ: o.shuffleQ, shuffleOpt: o.shuffleOpt, practice: o.practice, timeMin: o.timeMin, scope: o.scope, level: o.level });
    s.title = o.title || (s.scopeText + (o.practice ? ' — luyện tập' : ' — thi thử'));
    state.session = s; state.lastResult = null;
    state.paletteFilter = 'all';
    ST.remove(KEYS.session);
    openSession();
  }
  function openSession() {
    var s = state.session;
    perform('exam-active');
    renderQuestion();
    if (!s.practice && !s.review && !s.submitted) startTimer(); else stopTimer();
    saveSession();
  }

  /* ---------- đồng hồ & lưu phiên ---------- */
  function startTimer() {
    stopTimer();
    updateTimer();
    state.timer = setInterval(function () {
      var s = state.session;
      if (!s || s.submitted) return stopTimer();
      s.timeLeft--;
      updateTimer();
      if (s.timeLeft % 5 === 0) saveSession();
      if (s.timeLeft <= 0) {
        stopTimer();
        info('Hết giờ làm bài', 'Thời gian đã hết. Hệ thống tự động nộp bài và chấm điểm.', submit);
      }
    }, 1000);
  }
  function stopTimer() { if (state.timer) { clearInterval(state.timer); state.timer = null; } }
  function updateTimer() {
    var s = state.session; if (!s) return;
    $('timer-val').textContent = fmtTime(s.timeLeft);
    $('timer-box').classList.toggle('urgent', s.timeLeft < 300);
  }
  function saveSession() {
    if (!sessionLive()) return;
    ST.write(KEYS.session, { savedAt: new Date().toISOString(), session: state.session });
  }
  function resumeSession() {
    var saved = ST.read(KEYS.session, null);
    if (!saved || !saved.session) return;
    var s = saved.session;
    s.items = s.items.filter(function (i) { return K.byId[i.id]; });
    if (!s.items.length) return discardSession();
    if (s.index >= s.items.length) s.index = 0;
    state.session = s; state.paletteFilter = 'all';
    openSession();
  }
  function discardSession() { ST.remove(KEYS.session); renderDashboard(); }

  /* ---------- hiển thị câu hỏi ---------- */
  function feedbackVisible(s, item) { return s.review || (s.practice && item.checked); }

  function renderQuestion() {
    var s = state.session; if (!s) return;
    var item = s.items[s.index], q = K.byId[item.id];
    var showFb = feedbackVisible(s, item);

    $('exam-title').textContent = s.title;
    var badge = $('exam-mode-badge');
    badge.textContent = s.review ? 'XEM LẠI' : (s.practice ? 'LUYỆN TẬP' : 'THI THỬ');
    badge.className = 'q-badge' + (s.review ? '' : (s.practice ? ' ok' : ''));
    $('timer-box').style.display = (!s.practice && !s.review) ? 'flex' : 'none';
    $('autocheck-wrap').style.display = (s.practice && !s.review) ? 'inline-flex' : 'none';
    $('chk-autocheck').checked = !!state.settings.autoCheck;
    $('btn-check').style.display = (s.practice && !s.review) ? 'inline-flex' : 'none';
    $('btn-submit').style.display = s.review ? 'none' : 'inline-flex';
    $('btn-submit').textContent = s.practice ? 'Kết thúc & chấm điểm' : 'Nộp bài';
    $('btn-exit-review').style.display = s.review ? 'inline-flex' : 'none';
    $('flt-wrong').style.display = (s.review || s.practice) ? 'inline-block' : 'none';

    $('q-number').textContent = 'Câu ' + (s.index + 1) + ' / ' + s.items.length;
    $('q-chapter').textContent = 'Chương ' + q.chapter;
    $('q-id').textContent = '#' + q.id;
    $('q-multi').style.display = q.multi ? 'inline-block' : 'none';
    var lv = $('q-level'); lv.textContent = q.levelLabel; lv.className = 'q-badge lv lv' + q.level;
    $('q-text').textContent = q.question;
    var img = $('q-image');
    if (q.image) { img.src = q.image; img.alt = 'Câu ' + q.num; img.style.display = 'block'; } else { img.removeAttribute('src'); img.style.display = 'none'; }

    var flag = $('btn-flag');
    flag.className = 'btn btn-sm ' + (item.flagged ? 'btn-secondary' : 'btn-outline');
    flag.style.color = item.flagged ? 'var(--warning)' : '';
    flag.style.marginLeft = 'auto';

    var box = $('q-options'); box.innerHTML = '';
    var locked = s.review || (s.practice && item.checked);
    item.order.forEach(function (key, pos) {
      var div = document.createElement('div');
      div.className = 'option-item' + (locked ? ' locked' : '');
      var selected = item.sel.indexOf(key) !== -1, isAns = q.answer.indexOf(key) !== -1;
      if (selected) div.classList.add('selected');
      if (showFb) { if (isAns) div.classList.add('correct-ans'); else if (selected) div.classList.add('wrong-ans'); }
      div.innerHTML = '<div class="opt-key">' + K.LETTERS[pos] + '</div><div class="opt-content">' + esc(q.options[key]) + '</div>';
      div.onclick = function () { selectKey(key); };
      box.appendChild(div);
    });

    var fb = $('q-feedback'), note = $('q-note');
    if (showFb) {
      var right = q.answer.map(function (k) { return letterOf(item, k) + (q.image ? '' : ' (' + esc(q.options[k]) + ')'); }).join('; ');
      var mine = item.sel.length ? 'Bạn chọn: <strong>' + item.sel.map(function (k) { return letterOf(item, k); }).sort().join(', ') + '</strong>' +
        (K.isCorrect(q, item.sel) ? ' — <span style="color:var(--success)">Đúng</span>' : ' — <span style="color:var(--danger)">Sai</span>') : 'Bạn chưa trả lời câu này.';
      fb.classList.add('show');
      $('q-feedback-text').innerHTML = '<strong>Đáp án đúng: ' + right + '</strong><br><span style="opacity:.9">' + mine + '</span>' +
        (q.explanation ? '<br><span style="opacity:.9">' + esc(q.explanation) + '</span>' : '') +
        '<br><span style="opacity:.6;font-size:.8rem">Câu ' + esc(q.num) + ' • Chương ' + q.chapter + ' • ' + esc(q.levelLabel) + '</span>' +
        ' <a href="#" style="font-size:.8rem;color:var(--accent);margin-left:8px" onclick="UI.openHandbook(' + q.chapter + ');return false">Xem cẩm nang Chương ' + q.chapter + ' →</a>';
      if (q.note) { note.style.display = 'block'; note.textContent = '⚠ Ghi chú của tài liệu nguồn: ' + q.note; } else note.style.display = 'none';
    } else { fb.classList.remove('show'); note.style.display = 'none'; }

    $('btn-prev').disabled = s.index === 0;
    $('btn-next').disabled = s.index === s.items.length - 1;
    renderPalette();
    $('exam-body').scrollTop = 0;
  }

  function selectKey(key) {
    var s = state.session; if (!s || s.submitted || s.review) return;
    var item = s.items[s.index], q = K.byId[item.id];
    if (!q.options[key]) return;
    if (s.practice && item.checked) return;
    if (q.multi) {
      var i = item.sel.indexOf(key);
      if (i === -1) item.sel.push(key); else item.sel.splice(i, 1);
    } else {
      item.sel = [key];
      if (s.practice && state.settings.autoCheck) { checkCurrent(); return; }
    }
    saveSession();
    renderQuestion();
  }
  function selectPos(pos) {
    var s = state.session; if (!s) return;
    var key = s.items[s.index].order[pos];
    if (key) selectKey(key);
  }
  function checkCurrent() {
    var s = state.session; if (!s || !s.practice || s.review) return;
    var item = s.items[s.index];
    if (!item.sel.length) { info('Thông báo', 'Hãy chọn ít nhất một phương án trước khi kiểm tra.'); return; }
    item.checked = true;
    recordItem(item, false);
    saveStats(); saveMistakes(); saveSession();
    renderQuestion();
  }
  function setAutoCheck(v) { state.settings.autoCheck = !!v; ST.write(KEYS.settings, state.settings); }
  function nav(d) {
    var s = state.session; if (!s) return;
    var n = s.index + d;
    if (n >= 0 && n < s.items.length) { s.index = n; saveSession(); renderQuestion(); }
  }
  function toggleFlag() {
    var s = state.session; if (!s) return;
    var it = s.items[s.index]; it.flagged = !it.flagged;
    saveSession(); renderQuestion();
  }
  function setPaletteFilter(f) {
    state.paletteFilter = f;
    Array.prototype.forEach.call(document.querySelectorAll('.filter-chip'), function (el) { el.classList.toggle('active', el.getAttribute('data-flt') === f); });
    renderPalette();
  }
  function renderPalette() {
    var s = state.session; if (!s) return;
    var box = $('palette'); box.innerHTML = '';
    var answered = 0, f = state.paletteFilter;
    s.items.forEach(function (it, idx) {
      if (it.sel.length) answered++;
      var q = K.byId[it.id], fb = feedbackVisible(s, it);
      var correct = fb && K.isCorrect(q, it.sel);
      if (f === 'unanswered' && it.sel.length) return;
      if (f === 'flagged' && !it.flagged) return;
      if (f === 'wrong' && !(fb && !correct)) return;
      var b = document.createElement('div');
      b.className = 'palette-btn';
      b.textContent = idx + 1;
      if (fb) b.classList.add(correct ? 'review-correct' : 'review-wrong');
      else if (it.sel.length) b.classList.add('answered');
      if (it.flagged) b.classList.add('flagged');
      if (idx === s.index) b.classList.add('current');
      b.onclick = function () { s.index = idx; saveSession(); renderQuestion(); };
      box.appendChild(b);
    });
    $('palette-counter').textContent = answered + '/' + s.items.length + ' đã làm';
  }

  /* ---------- nộp bài & kết quả ---------- */
  function promptSubmit() {
    var s = state.session; if (!s || s.submitted) return;
    var blank = s.items.filter(function (i) { return !i.sel.length; }).length;
    openModal('Xác nhận nộp bài', blank ? 'Bạn còn ' + blank + ' câu chưa trả lời. Nộp bài và chấm điểm ngay?' : 'Bạn đã trả lời tất cả các câu. Nộp bài?', submit, 'Nộp bài');
  }
  function submit() {
    var s = state.session; if (!s || s.submitted) return;
    stopTimer();
    s.submitted = true;
    s.items.forEach(function (it) { recordItem(it, !s.practice); it.checked = true; });
    saveStats(); saveMistakes();
    var g = K.grade(s);
    var spent = s.practice ? Math.round((Date.now() - s.startedAt) / 1000) : (s.totalTimeSec - s.timeLeft);
    var entry = {
      id: 'H' + Date.now(), ts: new Date().toISOString(), practice: s.practice, scope: s.scopeText, title: s.title,
      total: g.total, correct: g.correct, wrong: g.wrong, blank: g.blank, score: g.score, spent: spent,
      qs: s.items.map(function (i) { return { id: i.id, order: i.order, sel: i.sel, flagged: i.flagged }; })
    };
    state.history.unshift(entry);
    saveHistory();
    ST.remove(KEYS.session);
    state.lastResult = { g: g, spent: spent, practice: s.practice };
    showResult();
  }
  function showResult() {
    var r = state.lastResult, g = r.g;
    $('res-score').textContent = g.score.toFixed(1);
    $('res-eval').textContent = 'Đánh giá: ' + K.evalLabel(g.score);
    $('res-time').textContent = r.practice ? 'Tự do (luyện tập)' : fmtTime(r.spent);
    $('res-correct').textContent = g.correct; $('res-wrong').textContent = g.wrong; $('res-blank').textContent = g.blank;
    $('res-acc').textContent = g.accuracy + '%';
    perform('exam-result');
  }
  function reviewCurrent() {
    var s = state.session; if (!s) return;
    s.review = true; s.index = 0; s.items.forEach(function (i) { i.checked = true; });
    state.paletteFilter = 'all';
    perform('exam-active'); renderQuestion();
  }
  function exitReview() {
    var from = state.session && state.session.fromHistory;
    if (from) { state.session = null; perform('history'); }
    else perform('exam-result');
  }
  function reviewHistory(id) {
    var h = state.history.filter(function (x) { return x.id === id; })[0];
    if (!h || !h.qs) return;
    var items = h.qs.filter(function (q) { return K.byId[q.id]; }).map(function (q) {
      return { id: q.id, order: q.order, sel: q.sel, flagged: q.flagged, checked: true, recorded: true };
    });
    state.session = { practice: true, review: true, submitted: true, fromHistory: true, scope: h.scope, scopeText: h.scope,
      title: 'Xem lại: ' + h.title + ' (' + fmtDate(h.ts) + ')', startedAt: 0, totalTimeSec: 0, timeLeft: 0, index: 0, items: items };
    state.paletteFilter = 'all';
    perform('exam-active'); renderQuestion();
  }

  /* ---------- ngân hàng câu hỏi ---------- */
  function fillChapterSelect(el, allLabel, keep) {
    var cur = keep ? el.value : 'all';
    var h = '<option value="all">' + allLabel + '</option>';
    for (var ch = 1; ch <= K.NCH; ch++) h += '<option value="' + ch + '">' + esc(K.chapterTitle(ch)) + '</option>';
    el.innerHTML = h; el.value = cur || 'all';
  }
  function initBank() {
    var sel = $('bank-ch');
    fillChapterSelect(sel, 'Tất cả 5 chương', true);
    if (state.bank.presetCh) { sel.value = state.bank.presetCh; state.bank.presetCh = null; }
    $('bank-sub').textContent = K.bank.length + ' câu trắc nghiệm, chia 3 mức độ: Nhận biết • Thông hiểu • Vận dụng.';
    bankReset();
  }
  function bankChapterChanged() { bankReset(); }
  function bankFilter() {
    var ch = $('bank-ch').value, lv = $('bank-level').value, st = $('bank-status').value, term = K.normalize($('bank-search').value).trim();
    return K.bank.filter(function (q) {
      if (ch !== 'all' && String(q.chapter) !== ch) return false;
      if (lv !== 'all' && String(q.level) !== lv) return false;
      if (st === 'mistake' && !state.mistakes[q.id]) return false;
      if (st === 'unseen' && (q.type !== 'mcq' || state.stats[q.id])) return false;
      return K.matches(q, term);
    });
  }
  function bankReset() { state.bank.list = bankFilter(); state.bank.page = 1; renderBank(); }
  function bankSearchDebounced() { clearTimeout(state.searchTimer); state.searchTimer = setTimeout(bankReset, 250); }
  function renderBank() {
    var list = state.bank.list, total = list.length, pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    if (state.bank.page > pages) state.bank.page = pages;
    var from = (state.bank.page - 1) * PAGE_SIZE, show = $('bank-show-ans').checked;
    $('bank-count').textContent = 'Tìm thấy ' + total + ' mục • Trang ' + state.bank.page + '/' + pages;
    var box = $('bank-list'); box.innerHTML = '';
    if (!total) { box.innerHTML = '<div class="card" style="text-align:center;color:var(--muted)">Không có câu hỏi nào khớp bộ lọc.</div>'; $('bank-pager').innerHTML = ''; return; }
    list.slice(from, from + PAGE_SIZE).forEach(function (q) {
      var div = document.createElement('div');
      div.className = 'card bank-item';
      var badges = '<span class="q-badge">Chương ' + q.chapter + '</span><span class="q-badge mute">Câu ' + esc(q.num) + ' • #' + q.id + '</span>';
      if (q.multi) badges += '<span class="q-badge">Chọn nhiều</span>';
      badges += '<span class="q-badge lv lv' + q.level + '">' + esc(q.levelLabel) + '</span>';
      if (state.mistakes[q.id]) badges += '<span class="q-badge bad">Đang sai ' + state.mistakes[q.id].wrong + ' lần</span>';
      else if (state.stats[q.id] && state.stats[q.id].last === 'r') badges += '<span class="q-badge ok">Đã nắm</span>';
      var html = '<div class="q-meta">' + badges + '</div>';
      html += '<div class="q-text" style="font-size:1.02rem">' + esc(q.question) + '</div>';
      if (q.image) html += '<img class="q-image" loading="lazy" src="' + esc(q.image) + '" alt="Câu ' + esc(q.num) + '">';
      if (q.type === 'mcq' && !q.image) {
        html += '<div class="options-group">' + Object.keys(q.options).map(function (k) {
          var ok = show && q.answer.indexOf(k) !== -1;
          return '<div class="option-item' + (ok ? ' correct-ans' : '') + '"><div class="opt-key">' + k + '</div><div class="opt-content">' + esc(q.options[k]) + '</div></div>';
        }).join('') + '</div>';
      } else if (q.type === 'mcq' && show) {
        html += '<div style="color:var(--success);font-weight:700">Đáp án đúng: ' + q.answer.join(', ') + '</div>';
      }
      if (q.note && show) html += '<div class="note-box">⚠ Ghi chú của tài liệu nguồn: ' + esc(q.note) + '</div>';
      if (q.explanation && show) html += '<div class="explanation-box show"><div class="exp-title">Giải thích</div><div class="exp-desc">' + esc(q.explanation) + '</div></div>';
      div.innerHTML = html;
      box.appendChild(div);
    });
    var pg = $('bank-pager');
    pg.innerHTML = '';
    function btn(label, page, dis) {
      var b = document.createElement('button');
      b.className = 'btn btn-secondary btn-sm'; b.textContent = label; b.disabled = dis;
      b.onclick = function () { state.bank.page = page; renderBank(); $('main-content').scrollTop = 0; };
      pg.appendChild(b);
    }
    btn('« Đầu', 1, state.bank.page === 1);
    btn('‹ Trước', state.bank.page - 1, state.bank.page === 1);
    var lbl = document.createElement('span'); lbl.style.cssText = 'color:var(--muted);font-size:.85rem;padding:0 8px'; lbl.textContent = 'Trang ' + state.bank.page + ' / ' + pages; pg.appendChild(lbl);
    btn('Sau ›', state.bank.page + 1, state.bank.page === pages);
    btn('Cuối »', pages, state.bank.page === pages);
  }
  function practiceBankFilter() {
    var pool = state.bank.list.filter(function (q) { return q.type === 'mcq'; });
    launch({ pool: pool, scope: 'all', count: 0, shuffleQ: false, shuffleOpt: false, practice: true, title: 'Luyện ' + pool.length + ' câu đang lọc' });
  }

  /* ---------- sổ tay câu sai ---------- */
  function renderMistakes() {
    fillChapterSelect($('mistakes-ch'), 'Tất cả các chương', true);
    var ch = $('mistakes-ch').value;
    var list = Object.keys(state.mistakes).map(function (id) { return K.byId[id]; }).filter(function (q) {
      return q && (ch === 'all' || String(q.chapter) === ch);
    }).sort(function (a, b) { return state.mistakes[b.id].wrong - state.mistakes[a.id].wrong; });
    var box = $('mistakes-list');
    if (!list.length) {
      box.innerHTML = '<div class="card" style="text-align:center;padding:44px"><h3 style="color:#fff">Rất tuyệt vời!</h3><p style="color:var(--muted);font-size:.9rem;margin-top:6px">Không có câu sai nào trong phạm vi này.</p></div>';
      return;
    }
    box.innerHTML = '';
    list.forEach(function (q, i) {
      var m = state.mistakes[q.id], div = document.createElement('div');
      div.className = 'card'; div.style.marginBottom = '14px';
      var ans = q.image ? 'Đáp án: ' + q.answer.join(', ') + ' (xem ảnh)' : q.answer.map(function (k) { return k + '. ' + q.options[k]; }).join(' • ');
      div.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px"><div class="q-meta" style="margin:0">' +
        '<span class="q-badge">Chương ' + q.chapter + '</span><span class="q-badge bad">Sai ' + m.wrong + ' lần</span><span class="q-badge mute">#' + q.id + '</span>' +
        '<span style="font-size:.78rem;color:var(--muted)">Lần cuối: ' + esc(m.last ? fmtDate(m.last) : '--') + '</span></div>' +
        '<button class="btn btn-outline btn-sm" onclick="UI.removeMistake(\'' + q.id + '\')">Đã thuộc (xoá)</button></div>' +
        '<div style="font-weight:600;margin-bottom:10px;color:#fff">' + (i + 1) + '. ' + esc(q.question) + '</div>' +
        (q.image ? '<img class="q-image" loading="lazy" src="' + esc(q.image) + '" alt="">' : '') +
        '<div style="font-size:.88rem;color:var(--muted);line-height:1.5;background:#0f172a;padding:10px 14px;border-radius:6px;border:1px solid var(--border)"><span style="color:var(--success);font-weight:700">Đáp án chuẩn:</span> ' + esc(ans) +
        (q.explanation ? '<div style="margin-top:6px"><em>Giải thích:</em> ' + esc(q.explanation) + '</div>' : '') + '</div>';
      box.appendChild(div);
    });
  }
  function removeMistake(id) { delete state.mistakes[id]; saveMistakes(); renderMistakes(); }
  function clearMistakes() {
    if (!Object.keys(state.mistakes).length) return;
    openModal('Xác nhận xoá', 'Làm trống toàn bộ sổ tay câu sai?', function () { state.mistakes = {}; saveMistakes(); renderMistakes(); });
  }
  function practiceMistakes() {
    var ch = $('mistakes-ch').value;
    var pool = Object.keys(state.mistakes).map(function (id) { return K.byId[id]; }).filter(function (q) { return q && (ch === 'all' || String(q.chapter) === ch); });
    launch({ pool: pool, scope: 'mistakes', count: 0, shuffleQ: true, shuffleOpt: false, practice: true, title: 'Ôn ' + pool.length + ' câu sai' + (ch === 'all' ? '' : ' (Chương ' + ch + ')') });
  }

  /* ---------- lịch sử ---------- */
  function renderHistory() {
    var tb = $('history-body');
    if (!state.history.length) { tb.innerHTML = '<tr><td colspan="8" style="text-align:center;color:var(--muted);padding:24px">Chưa có bài làm nào được ghi nhận.</td></tr>'; return; }
    tb.innerHTML = state.history.map(function (h) {
      var practice = h.practice != null ? h.practice : h.isPractice;
      var total = h.total != null ? h.total : h.totalQuestions, correct = h.correct != null ? h.correct : h.correctCount;
      var spent = h.spent != null ? h.spent : h.timeSpentSeconds;
      return '<tr><td>' + esc(h.ts ? fmtDate(h.ts) : h.date) + '</td>' +
        '<td><span class="q-badge' + (practice ? ' ok' : '') + '">' + (practice ? 'Luyện tập' : 'Thi thử') + '</span></td>' +
        '<td>' + esc(h.scope) + '</td><td>' + total + '</td>' +
        '<td><strong style="color:var(--success)">' + correct + '</strong> / ' + total + '</td>' +
        '<td><strong style="color:var(--accent);font-size:1.05rem">' + Number(h.score).toFixed(1) + '</strong></td>' +
        '<td>' + (practice ? 'Tự do' : fmtTime(spent)) + '</td>' +
        '<td>' + (h.qs ? '<button class="btn btn-outline btn-sm" onclick="UI.reviewHistory(\'' + h.id + '\')">Xem lại</button>' : '<span style="color:var(--muted);font-size:.78rem">Không còn chi tiết</span>') + '</td></tr>';
    }).join('');
  }


  /* ---------- cẩm nang (nguyên văn từ 01_CAM_NANG_KIEN_THUC_MANG_MAY_TINH.docx) ---------- */
  var HB = root.MMT_HANDBOOK || { hero: [], sections: [] };
  state.hb = { id: 'c1', term: '', timer: null };

  function hbSection(id) { return HB.sections.filter(function (s) { return s.id === id; })[0]; }
  function stripTags(h) { return String(h).replace(/<br>/g, ' ').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'); }
  function blockText(b) {
    if (b.t === 'ul') return b.i.map(stripTags).join(' ');
    if (b.t === 'tbl') return b.h.concat([].concat.apply([], b.r)).map(stripTags).join(' ');
    if (b.t === 'pre') return b.x;
    return stripTags(b.x);
  }
  /* Gom các khối thành "mục": h2 (tiêu đề phần) | h3 (mục có thể thu gọn) | plain (đoạn đứng riêng) */
  function hbUnits(sec) {
    if (sec._units) return sec._units;
    var units = [], h2 = '', unit = null;
    sec.blocks.forEach(function (b) {
      if (b.t === 'h2') { h2 = stripTags(b.x); unit = null; units.push({ kind: 'h2', title: h2 }); }
      else if (b.t === 'h3') { unit = { kind: 'h3', title: stripTags(b.x), h2: h2, blocks: [] }; units.push(unit); }
      else { if (!unit) { unit = { kind: 'plain', title: '', h2: h2, blocks: [] }; units.push(unit); } unit.blocks.push(b); }
    });
    units.forEach(function (x) { if (x.blocks) x.text = K.normalize(x.title + ' ' + x.blocks.map(blockText).join(' ')); });
    sec._units = units; return units;
  }
  function blockHtml(b) {
    switch (b.t) {
      case 'p': return '<p class="hb-p">' + b.x + '</p>';
      case 'ul': return '<ul class="hb-list">' + b.i.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
      case 'tbl': return '<div class="table-container hb-tblwrap"><table class="hb-table"><thead><tr>' + b.h.map(function (c) { return '<th>' + c + '</th>'; }).join('') +
        '</tr></thead><tbody>' + b.r.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
      case 'call': return '<div class="hb-call hb-call-' + b.k + '">' + b.x + '</div>';
      case 'pre': return '<pre class="hb-pre">' + esc(b.x) + '</pre>';
    }
    return '';
  }
  function unitHtml(u, idx, open, ctx) {
    var body = u.blocks.map(blockHtml).join('');
    if (u.kind === 'plain') return '<div class="hb-plain">' + (ctx || '') + body + '</div>';
    return '<details class="hb-sec" id="hb-u-' + idx + '"' + (open ? ' open' : '') + '><summary>' + (ctx || '') + esc(u.title) + '</summary><div class="hb-body">' + body + '</div></details>';
  }

  function renderHandbook() {
    var tabs = $('hb-tabs'), box = $('hb-content'), term = state.hb.term, cur = state.hb.id;
    tabs.innerHTML = '';
    HB.sections.forEach(function (s) {
      var b = document.createElement('button');
      b.className = 'hb-tab' + (!term && s.id === cur ? ' active' : '');
      b.innerHTML = '<span>' + esc(s.short) + '</span><small>' + esc(s.name) + '</small>';
      b.onclick = function () { hbTab(s.id); };
      tabs.appendChild(b);
    });

    if (term) {                                                   // ----- tìm kiếm toàn cẩm nang
      var words = term.split(/\s+/), found = 0, html = '';
      HB.sections.forEach(function (s) {
        hbUnits(s).forEach(function (u, i) {
          if (!u.blocks || !words.every(function (w) { return u.text.indexOf(w) !== -1; })) return;
          found++;
          var ctx = '<span class="hb-ctx">' + esc(s.short) + (u.h2 ? ' › ' + esc(u.h2) : '') + '</span> ';
          html += unitHtml(u, s.id + '-' + i, true, ctx);
        });
      });
      box.innerHTML = found ? '<div class="hb-found">Tìm thấy ' + found + ' mục chứa “' + esc($('hb-search').value.trim()) + '” trong cẩm nang.</div>' + html
                            : '<div class="card" style="text-align:center;color:var(--muted)">Không tìm thấy nội dung khớp trong cẩm nang.</div>';
      highlight(box, words);
      return;
    }

    var sec = hbSection(cur); if (!sec) { box.innerHTML = ''; return; }
    var units = hbUnits(sec), h = '', toc = '', ch = cur.charAt(0) === 'c' ? parseInt(cur.slice(1), 10) : 0;
    if (ch) {
      h += '<div class="hb-head"><div><div class="hb-ch-title">' + esc(sec.title) + '</div>' +
        '<div style="font-size:.84rem;color:var(--muted);margin-top:4px">' + esc(levelSummary(ch)) + '</div></div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
        '<button class="btn btn-secondary btn-sm" onclick="UI.practiceChapter(' + ch + ')">Luyện tập chương này</button>' +
        '<button class="btn btn-primary btn-sm" onclick="UI.examChapter(' + ch + ')">Thi thử chương này</button>' +
        '<button class="btn btn-outline btn-sm" onclick="UI.browseChapter(' + ch + ')">Xem câu hỏi</button></div></div>';
    } else {
      h += '<div class="card hb-hero">' + HB.hero.map(function (t, i) { return '<div class="hb-hero-' + i + '">' + esc(t) + '</div>'; }).join('') + '</div>';
      h += '<div class="hb-head"><div class="hb-ch-title">' + esc(sec.title) + '</div></div>';
    }
    units.forEach(function (u, i) {
      if (u.kind === 'h2') toc += '<span class="hb-toc-h2">' + esc(u.title) + '</span>';
      else if (u.kind === 'h3') toc += '<a href="#" class="hb-chip" onclick="UI.hbJump(' + i + ');return false">' + esc(u.title) + '</a>';
    });
    if (toc) h += '<div class="card hb-toc"><div class="hb-toc-title">Mục lục chương <span><a href="#" onclick="UI.hbAll(true);return false">Mở tất cả</a> • <a href="#" onclick="UI.hbAll(false);return false">Thu gọn tất cả</a></span></div>' + toc + '</div>';
    units.forEach(function (u, i) {
      if (u.kind === 'h2') h += '<h3 class="hb-h2">' + esc(u.title) + '</h3>';
      else h += unitHtml(u, i, true, '');
    });
    box.innerHTML = h;
  }

  /* Đánh dấu từ khoá (không phân biệt dấu) trong các nút chữ của vùng kết quả */
  function highlight(rootEl, words) {
    var walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, null), nodes = [], n;
    while ((n = walker.nextNode())) { if (n.parentNode.className !== 'hb-ctx' && n.nodeValue.trim()) nodes.push(n); }
    nodes.forEach(function (node) {
      var s = node.nodeValue, norm = '', map = [];
      for (var i = 0; i < s.length; i++) { var c = K.normalize(s.charAt(i)); for (var j = 0; j < c.length; j++) { norm += c.charAt(j); map.push(i); } }
      var ranges = [];
      words.forEach(function (w) {
        if (!w) return;
        var p = norm.indexOf(w);
        while (p !== -1) { ranges.push([map[p], map[p + w.length - 1] + 1]); p = norm.indexOf(w, p + w.length); }
      });
      if (!ranges.length) return;
      ranges.sort(function (a, b) { return a[0] - b[0]; });
      var merged = [ranges[0].slice()];
      for (var k = 1; k < ranges.length; k++) { var last = merged[merged.length - 1]; if (ranges[k][0] <= last[1]) last[1] = Math.max(last[1], ranges[k][1]); else merged.push(ranges[k].slice()); }
      for (var m = merged.length - 1; m >= 0; m--) {
        var r = document.createRange(); r.setStart(node, merged[m][0]); r.setEnd(node, merged[m][1]);
        var mark = document.createElement('mark'); mark.className = 'hb-mark'; r.surroundContents(mark);
      }
    });
  }

  function openHandbook(arg) {
    if (typeof arg === 'number') state.hb.id = 'c' + arg; else if (typeof arg === 'string' && hbSection(arg)) state.hb.id = arg;
    state.hb.term = ''; if ($('hb-search')) $('hb-search').value = '';
    go('handbook');
  }
  function hbTab(id) { state.hb.id = id; state.hb.term = ''; $('hb-search').value = ''; renderHandbook(); $('main-content').scrollTop = 0; }
  function hbSearch() {
    clearTimeout(state.hb.timer);
    state.hb.timer = setTimeout(function () { state.hb.term = K.normalize($('hb-search').value).trim(); renderHandbook(); }, 200);
  }
  function hbJump(i) {
    var el = $('hb-u-' + i); if (!el) return;
    el.open = true; el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function hbAll(open) { Array.prototype.forEach.call(document.querySelectorAll('#hb-content details.hb-sec'), function (d) { d.open = open; }); }

  /* ---------- sao lưu / khôi phục / đặt lại ---------- */
  function exportBackup() {
    var data = { version: 2, exportDate: new Date().toISOString(), history: state.history, mistakes: state.mistakes, stats: state.stats };
    var blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
    var url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = 'MMT_Backup_' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 500);
  }
  function importBackup(ev) {
    var f = ev.target.files[0]; if (!f) return;
    var rd = new FileReader();
    rd.onload = function (e) {
      try {
        var p = JSON.parse(e.target.result);
        if (p.history && Array.isArray(p.history)) state.history = p.history;
        if (p.mistakes && typeof p.mistakes === 'object') {
          var m = {};
          Object.keys(p.mistakes).forEach(function (id) {
            if (!K.byId[id]) return;
            var v = p.mistakes[id];
            m[id] = { wrong: v.wrong || v.wrongCount || 1, last: v.last || new Date().toISOString() };
          });
          state.mistakes = m;
        }
        if (p.stats && typeof p.stats === 'object') state.stats = p.stats;
        saveHistory(); saveMistakes(); saveStats();
        perform(state.view === 'exam-active' ? 'dashboard' : state.view);
        info('Thành công', 'Đã khôi phục lịch sử thi, sổ tay câu sai và thống kê.');
      } catch (err) { info('Lỗi dữ liệu', 'File sao lưu không hợp lệ hoặc bị hỏng.'); }
    };
    rd.readAsText(f); ev.target.value = '';
  }
  function confirmReset() {
    openModal('Đặt lại toàn bộ dữ liệu', 'Xoá toàn bộ lịch sử thi, sổ tay câu sai và thống kê tiến độ. Hành động này không thể hoàn tác.', function () {
      [KEYS.history, KEYS.mistakes, KEYS.stats, KEYS.session].forEach(ST.remove);
      state.history = []; state.mistakes = {}; state.stats = {}; state.session = null; stopTimer();
      perform('dashboard');
    }, 'Xoá hết');
  }

  /* ---------- phím tắt ---------- */
  document.addEventListener('keydown', function (e) {
    if (state.view !== 'exam-active' || !state.session) return;
    if ($('app-modal').classList.contains('active')) return;
    var tag = (e.target && e.target.tagName) || '';
    if (/INPUT|SELECT|TEXTAREA/.test(tag)) return;
    var k = e.key;
    if (k === 'ArrowLeft') { e.preventDefault(); nav(-1); }
    else if (k === 'ArrowRight') { e.preventDefault(); nav(1); }
    else if (/^[a-dA-D]$/.test(k) && !e.ctrlKey && !e.metaKey && !e.altKey) { if (k.toLowerCase() === 'f') return; selectPos('abcd'.indexOf(k.toLowerCase())); }
    else if (/^[1-4]$/.test(k)) selectPos(parseInt(k, 10) - 1);
    else if (k === 'f' || k === 'F') { e.preventDefault(); toggleFlag(); }
    else if (k === ' ' && state.session.practice && !state.session.review) { e.preventDefault(); checkCurrent(); }
  });
  window.addEventListener('beforeunload', function () { saveSession(); });

  /* ---------- khởi động ---------- */
  function init() {
    loadAll();
    $('footer-count').textContent = K.gradable.length + ' câu trắc nghiệm • ' + K.bank.length + ' mục';
    if (!ST.persistent()) setTimeout(function () { info('Lưu ý', 'Trình duyệt đang chặn localStorage nên tiến độ chỉ được giữ trong phiên này. Hãy dùng nút “Sao lưu” để lưu dữ liệu.'); }, 300);
    perform('dashboard');
  }

  root.UI = {
    go: go, openHandbook: openHandbook, hbTab: hbTab, hbSearch: hbSearch, hbJump: hbJump, hbAll: hbAll, quickPractice: quickPractice, practiceChapter: practiceChapter, examChapter: examChapter, browseChapter: browseChapter,
    startFromSetup: startFromSetup, updateSetupInfo: updateSetupInfo,
    selectKey: selectKey, checkCurrent: checkCurrent, setAutoCheck: setAutoCheck, nav: nav, toggleFlag: toggleFlag, setPaletteFilter: setPaletteFilter,
    promptSubmit: promptSubmit, reviewCurrent: reviewCurrent, exitReview: exitReview, reviewHistory: reviewHistory,
    resumeSession: resumeSession, discardSession: discardSession,
    bankReset: bankReset, bankChapterChanged: bankChapterChanged, bankSearchDebounced: bankSearchDebounced, renderBank: renderBank, practiceBankFilter: practiceBankFilter,
    renderMistakes: renderMistakes, removeMistake: removeMistake, clearMistakes: clearMistakes, practiceMistakes: practiceMistakes,
    exportBackup: exportBackup, importBackup: importBackup, confirmReset: confirmReset, closeModal: closeModal,
    _state: state
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})(window);
