/* ==========================================================================
   storage.js — Lưu trữ offline bằng localStorage (có fallback bộ nhớ nếu bị chặn)
   Dữ liệu lưu gọn: chỉ lưu ID câu hỏi + lựa chọn, nội dung câu luôn lấy từ data/.
   ========================================================================== */
(function (root) {
  'use strict';
  var KEYS = {
    history: 'mmt_history',
    mistakes: 'mmt_mistakes',   // { id: { wrong: n, last: ISO } }
    stats: 'mmt_stats',         // { id: { r: n, w: n, last: 'r'|'w' } }
    settings: 'mmt_settings',
    session: 'mmt_session'      // phiên đang làm dở (để tiếp tục sau khi tải lại trang)
  };
  var mem = {};
  var canLS = true;
  try { var t = '__t'; root.localStorage.setItem(t, '1'); root.localStorage.removeItem(t); } catch (e) { canLS = false; }

  function read(key, def) {
    try {
      var raw = canLS ? root.localStorage.getItem(key) : mem[key];
      return raw ? JSON.parse(raw) : def;
    } catch (e) { return def; }
  }
  function write(key, val) {
    var s = JSON.stringify(val);
    try { if (canLS) root.localStorage.setItem(key, s); else mem[key] = s; return true; }
    catch (e) { mem[key] = s; return false; }
  }
  function remove(key) { try { if (canLS) root.localStorage.removeItem(key); } catch (e) {} delete mem[key]; }

  root.MMT_STORE = {
    KEYS: KEYS, read: read, write: write, remove: remove,
    persistent: function () { return canLS; }
  };
})(typeof window !== 'undefined' ? window : globalThis);
