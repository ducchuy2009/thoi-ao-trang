/* ---------- Số liệu chơi ẩn danh cho trang admin (admin/index.html) ----------
 * Điền URL + anon key (hoặc publishable key) của project Supabase (Project Settings → API Keys / Data API) vào TELEMETRY_CFG rồi chạy lại build.py.
 * Để trống thì game không gửi gì. Mở file trực tiếp (file://) cũng không gửi, để chơi thử / kiểm thử không làm bẩn số liệu.
 * Chỉ gửi: mã người chơi ngẫu nhiên (lưu ở localStorage), mã lượt chơi, số giây thật sự chơi (tab đang mở, đã vào game,
 * có bấm phím / chuột trong 2 phút), ngày · khối · mùa trong game, đã tốt nghiệp chưa, máy tính hay điện thoại, FPS,
 * thời gian tải trang, số lỗi + lỗi gần nhất. Không gửi tên nhân vật hay thông tin cá nhân nào.
 * Anon key được phép công khai: người chơi chỉ gọi được hàm track() (admin/supabase.sql), không đọc được bảng. */
const TELEMETRY_CFG = { url: '', key: '' };
(() => {
  const C = Object.assign({ tick: 15000, beat: 60000 }, TELEMETRY_CFG, window.TAT_TELEMETRY || {});
  if (!C.url || !C.key || (location.protocol === 'file:' && !C.force)) return;
  const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };
  const uid = () => (window.crypto && crypto.randomUUID ? crypto.randomUUID()
    : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); }));
  let player = store('tat_pid');
  const isNew = !player;
  if (!player) { player = uid(); store('tat_pid', player); }
  const S = { id: uid(), secs: 0, vis: 0, frames: 0, errors: 0, err: null, sent: '' };
  let lastIn = performance.now(), last = performance.now();
  for (const ev of ['keydown', 'pointerdown', 'pointermove', 'wheel', 'touchstart']) addEventListener(ev, () => { lastIn = performance.now(); }, { passive: true, capture: true });
  const oops = m => { S.errors++; S.err = String(m || 'error').slice(0, 300); };
  addEventListener('error', e => oops(e.message || e.error));
  addEventListener('unhandledrejection', e => oops((e.reason && e.reason.message) || e.reason));
  const frame = () => { S.frames++; requestAnimationFrame(frame); };          // rAF dừng khi ẩn tab → FPS = khung hình / giây đang hiện
  requestAnimationFrame(frame);
  setInterval(() => {
    const now = performance.now(), dt = (now - last) / 1000;
    last = now;
    if (document.visibilityState !== 'visible') return;
    S.vis += dt;
    if (document.body.classList.contains('playing') && now - lastIn < 120000) S.secs += dt;
  }, C.tick);
  const send = () => {
    const g = typeof G !== 'undefined' && G, nav = performance.getEntriesByType ? performance.getEntriesByType('navigation')[0] : null;
    const body = {
      p_id: S.id, p_player: player, p_new: isNew, p_secs: Math.round(S.secs),
      p_day: g ? g.day : null, p_grade: g ? g.grade : null, p_season: g ? cal(g.day).season : null, p_grad: !!(g && g.graduated),
      p_device: matchMedia('(pointer: coarse)').matches ? 'mobile' : 'desktop',
      p_fps: S.vis > 5 ? Math.round(S.frames / S.vis) : null, p_load: nav && nav.loadEventEnd ? Math.round(nav.loadEventEnd) : null,
      p_errors: S.errors, p_err: S.err,
    };
    const key = [body.p_secs, body.p_day, body.p_grade, body.p_errors].join();
    if (key === S.sent) return;                                                  // không có gì mới thì khỏi gửi
    const headers = { apikey: C.key, 'Content-Type': 'application/json' };
    if (/^eyJ/.test(C.key)) headers.Authorization = 'Bearer ' + C.key;          // anon key kiểu cũ (JWT); publishable key mới chỉ cần header apikey
    fetch(C.url.replace(/\/$/, '') + '/rest/v1/rpc/track', { method: 'POST', keepalive: true, body: JSON.stringify(body), headers })
      .then(r => { if (r.ok) S.sent = key; }, () => {});
  };
  setTimeout(send, Math.min(10000, C.beat));                                     // lượt ghé trang: gửi sớm để đếm cả người chưa vào game
  setInterval(send, C.beat);
  addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') send(); });
  addEventListener('pagehide', send);
})();
