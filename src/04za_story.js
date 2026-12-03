'use strict';
/* ============================================================
 *  04za. TUYẾN TRUYỆN BẠN BÈ (theo tài liệu “Cốt truyện nhân vật – Thời Áo Trắng”) — ĐỢT 1
 *  Khung chung cho các tuyến mới, cùng kiểu tuyến Vy / Quang:
 *   - Giữ thang 0–5 tim (hearts()). Thêm chỉ số ẩn TIN TƯỞNG (0–100): chỉ tăng khi giữ lời hứa, giữ bí mật, chọn đúng ở lựa chọn quan trọng.
 *   - Mỗi tuyến 7 chương: mốc tim + thời điểm năm học (từ lớp/mùa đó trở đi) + chương trước đã xong; từ chương 5 cần thêm Tin tưởng.
 *     Chương 7 diễn ra ở ngày tốt nghiệp, chọn 1 trong 3 kết thúc: A tri kỷ (xong tuyến, Tin tưởng cao) · B bạn tốt · C lỡ nhịp.
 *   - Lưu: G.st[mã bạn] = { ch: chương đã xong, tr: tin tưởng, f: { cờ sự kiện → ngày+1 }, wk: { việc hằng tuần → tuần }, inv: lời hẹn, … }
 *   - Từ 3 tim bạn chủ động nhắn tin; 5 tim nhắn nhiều hơn, rủ đi, nhờ giúp.
 *   - Thế giới đổi theo tuyến: Kiệt có thể phải ở lại lớp (bàn bên trái trống từ lớp 11), Kim Ngân / Phúc có thể nghỉ học giữa lớp 11,
 *     Châu có thể rời đi trước lớp 12 (cờ f.gone → không còn ngồi trong lớp, không ra sân).
 *  Nhân vật đợt 1: Kiệt (mã 'khoa', bạn cùng bàn) · Kim Ngân ('kimngan') · Phúc ('phuc') · Châu ('chau', chuyển đến từ mùa Xuân lớp 10)
 *  NPC không có tim nhưng có câu chuyện 3 bước: cô Hằng (chủ nhiệm, G.st.hang) · bác Thìn (bảo vệ, G.st.thin).
 * ============================================================ */
Object.assign(LOOKS, {
  kietDad: { hair: '#2c2733', style: 'short', shirt: '#4a6fa5', pants: '#3a4a6b', skin: '#c98a5a', mustache: true },
  kietMom: { hair: '#3a2a2a', style: 'bun', shirt: '#7aa0c9', pants: '#3a3340', skin: '#d39a6a', eye: 'smile' },
  nganDad: { hair: '#26262e', style: 'buzz', shirt: '#b8865a', pants: '#4a3f3a', skin: '#a8693f', cap: '#e8b83a' },
  phucDad: { hair: '#8a8f99', style: 'side', shirt: '#2a2f3a', pants: '#2a2f3a', tie: '#b23b3b', skin: '#e3ae80', glasses: true },
  chauMom: { hair: '#5a3020', style: 'long', shirt: '#f2a6c4', pants: '#fbfdff', earring: '#ffd23a', skin: '#f4c49a', glasses: true, glassCol: '#1f1f29' },
  ongNam: { hair: '#dcdcdc', style: 'buzz', shirt: '#8a6a4a', pants: '#4a3f3a', skin: '#b9784e', mustache: true },
  baNam: { hair: '#cfcfcf', style: 'bun', shirt: '#6a8a5a', pants: '#3a3340', skin: '#c98a5a', eye: 'smile' },
});
Object.assign(PNAME, { kietDad: 'Bố Kiệt', kietMom: 'Mẹ Kiệt', nganDad: 'Chú Tâm', nganMom: 'Cô Thoa', phucDad: 'Bố Phúc', chauMom: 'Mẹ Châu', ongNam: 'Ông Năm', baNam: 'Bà Năm' });   // tên trong hộp thoại cắt cảnh
Object.assign(SEAT_OF, { phuc: [125, 100], kimngan: [205, 100], chau: [205, 134] });
Object.assign(SEAT_AISLE, { phuc: 150, kimngan: 170, chau: 170 });
Object.assign(FUN_SPOT, {
  phuc: { f: [125, 100, 0], me: [111, 134, 3], p: [118, 117], t: [[158, 62], [158, 96], [140, 96, 1]] },
  kimngan: { f: [139, 120, 1], me: [113, 134, 2], p: [126, 121], t: [[176, 62], [176, 112, 0]] },
  chau: { f: [161, 134, 1], me: [113, 134, 2], p: [144, 121], t: [[176, 62], [176, 112, 0]] },
});
Object.assign(MSG_TAM, {
  kimngan: ['Tớ đang trông ba đứa em, tụi nó nghịch kinh khủng!', 'Mai cậu ăn sáng ở quán mẹ tớ không? Tớ để phần.', 'Bài Sử dài quá, cậu đọc to cho tớ nghe được không?'],
  phuc: ['Tớ đang ở nhà một mình, chán ghê.', 'Cuối tuần đi trà sữa Mây không? Tớ bao.', 'Cậu học tiếng Anh tới đâu rồi? Có gì hỏi tớ nha.'],
  chau: ['Ở đây tối là tối thui luôn, không có đèn đường nữa.', 'Tớ vừa dựng xong video, cậu xem thử nha.', 'Mai đi trà sữa Mây không? Chỗ duy nhất tớ chịu ngồi đó.'],
});
Object.assign(MEMO_NOTES, {
  kimngan: 'Cảm ơn cậu vì những lần đọc to bài cho tớ nghe. Ra chợ Bờ Đông nhớ ghé quán mẹ tớ nha, bún riêu giá bạn bè trọn đời!',
  phuc: 'Cảm ơn cậu đã không muốn gì ở tớ ngoài một bữa bánh tráng trộn. Tớ nợ cậu một ly trà sữa đấy.',
  chau: 'Hồi mới về tớ chê mọi thứ ở đây. Giờ thì có một chỗ để tớ nhớ — có cả cậu trong đó.',
});
// điểm trung bình của Kim Ngân trong bảng xếp hạng họp phụ huynh: lên dần theo tuyến (được đánh giá, học bằng ghi âm, thuyết phục được bố)
{ const r = PM_NAMED.find(x => x[0] === 'c10'); if (r) Object.defineProperty(r, 2, { get: () => 5.4 + (stF('kimngan', 'acc') ? 1.2 : 0) + (stF('kimngan', 'dad') ? 0.8 : 0) }); }

/* ---------- trạng thái chung ---------- */
const stS = id => { const A = (G.st = G.st || {}); return (A[id] = A[id] || { ch: 0, tr: 0, f: {}, wk: {} }); };
const stF = (id, k) => !!(typeof G !== 'undefined' && G && G.st && G.st[id] && G.st[id].f[k]);
const stSet = (id, k) => { stS(id).f[k] = G.day + 1; };
const stWk = (id, k) => stS(id).wk[k] === wk(G.day);
const stWkSet = (id, k) => { stS(id).wk[k] = wk(G.day); };
function stTr(id, n) {
  const S = stS(id); S.tr = clamp(S.tr + n, 0, 100);
  if (FRIENDS[id]) UI.toast(n > 0 ? `${FRIENDS[id].name} tin tưởng bạn hơn.` : `${FRIENDS[id].name} có vẻ thất vọng về bạn.`, n > 0 ? 'good' : 'bad');
}
// từ lớp g, mùa s (0 Thu, 1 Đông, 2 Xuân, 3 Hè) trở đi
const stFrom = (g, s) => (G.grade - 10) * 4 + cal(G.day).season >= (g - 10) * 4 + s;
const stWho = id => ({ look: id, outfit: friendOutfit(id) });
const stAsk = (id, t, opts) => UI.ask(FRIENDS[id].name, `<p>${t}</p>`, opts || ['…'], { who: stWho(id) });
const stA = (id, x, y, dir, extra) => Object.assign({ look: id, outfit: friendOutfit(id), x, y, dir }, extra || {});
const sch = w => w === 'school' || w === 'class';
// lời thoại: chuỗi = nhân vật số 0 nói, '@…' = mình nói, [i, '…'] = nhân vật số i nói; đối tượng khác giữ nguyên (move, wait, fn…)
const stL = a => a.map(x => (typeof x === 'string' ? (x[0] === '@' ? { say: ['me', x.slice(1)] } : { say: [0, x] }) : Array.isArray(x) ? { say: x } : x));
const ST_NPC = { kimngan: ['kn_mk'], phuc: ['ph_tea', 'ph_mk'], chau: ['ch_st', 'ch_tea'] };
const stHide = id => [id, 'p_' + id, 'h_' + id, 'meet_tea_' + id].concat(ST_NPC[id] || []);
// cắt cảnh ngay tại chỗ: bạn đứng cạnh mình
function stCut(id, title, lines, extra) {
  const m = MAPS[G.map], fx = G.x + 20 < m.pw - 10 ? G.x + 20 : G.x - 20;
  return playCut(Object.assign({ inPlace: true, bars: true, title, actors: [stA(id, fx, G.y, fx > G.x ? 1 : 2)], hide: stHide(id), steps: [{ fn: () => { G.dir = fx > G.x ? 2 : 1; } }].concat(stL(lines)) }, extra || {}));
}
function stDone(id) { const S = stS(id); S.ch++; addMemo('scene', `st_${id}_${S.ch}`); RT.lock = false; UI.hud(); }
// anh chị khoá trên ra trường sau lễ Tiễn khóa trên (tienDay ở 04zc: ngày học cuối mùa Xuân năm thứ hai) — tính theo lịch, mình có ở lại lớp thì anh chị vẫn ra trường
const seniorGone = () => G.day > tienDay();
// bạn này có còn đi học ở trường mình không (Châu chuyển đến từ mùa Xuân lớp 10; có bạn nghỉ học / ở lại lớp / chuyển đi)
// bạn có ST[id].arrive = [lớp, mùa] thì chỉ có mặt từ đó trở đi (Khang chuyển về từ mùa Đông lớp 10)
function stHere(id) {
  if (!G) return id !== 'chau';
  const S = G.st && G.st[id], A = ST[id] && ST[id].arrive;
  if (S && S.f.gone) return false;
  if (A && !stFrom(...A)) return false;
  if (FRIENDS[id] && FRIENDS[id].senior && seniorGone()) return false;          // anh chị khoá trên ra trường sau lễ Tiễn khóa trên
  return id !== 'chau' || (!!S && S.ch >= 1 && G.day > (S.inDay || 0));
}
// bạn cùng lớp mình (có mặt và không phải bạn lớp khác) — dùng cho các trò trong giờ học
const mate = f => stHere(f) && !FRIENDS[f].cls && !FRIENDS[f].senior;
// mini-game dạng câu hỏi: rounds = [[đề, [đáp án đúng, sai, sai]]] → số câu đúng
async function stQuiz(id, title, rounds) {
  let ok = 0; const who = typeof id === 'string' ? stWho(id) : id;      // id: mã bạn, hoặc { look } của NPC
  for (const [q, opts] of rounds) {
    const o = opts.map((t, i) => [t, i === 0]).sort(() => Math.random() - 0.5);
    const c = await UI.ask(title, `<p>${q}</p>`, o.map(x => x[0]), { who });
    if (o[c] && o[c][1]) ok++;
  }
  return ok;
}
const GIFT_GRP = { fruit: 'trái cây', flower: 'hoa', art: 'tranh vẽ', school: 'đồ dùng học tập', fish: 'cá', veg: 'rau củ', food: 'đồ ăn', drink: 'đồ uống', gift: 'quà lưu niệm', seed: 'hạt giống', tool: 'dụng cụ' };
const giftLabel = k => ((goodsInfo(k) || {}).name || GIFT_GRP[k] || k).toLowerCase();

/* ---------- dữ liệu từng tuyến: tên chương, lời thoại theo tim, tin nhắn chủ động, kết thúc ---------- */
const ST = {
  khoa: { mid: 5,
    titles: ['Bạn cùng bàn mượn vở', 'Tiệm net anh Phát', 'Game về lớp 10A1', 'Giấy mời phụ huynh', 'Kế hoạch “lên lớp”', 'Cuộc thi Tin học trẻ', 'Bản phát hành cuối cùng'],
    talk: [['“Cho tớ mượn cây bút với… à, mượn luôn 5 nghìn được không? Mai trả!”', '“Oáp… tiết này học gì vậy?”'],
      ['“Mượn vở Lý tí nha, tớ ngủ quên mất đoạn cuối.”', '“Giám thị hay đi tuần cầu thang bên trái, nhớ đi bên phải.”', '“Cậu nói giùm tớ với lớp phó bàn bên được không? Nhìn Vy tớ sợ như sợ cọp.”'],
      ['“Mẹo nè: căn tin ra bánh mì nóng lúc 9 giờ 30, ra sớm khỏi xếp hàng.”', '“Cuối tuần ra tiệm net không? Tớ giữ chỗ cho.”'],
      ['“Tớ vừa sửa xong con boss màn 3, tối gửi cậu chơi thử.”', '“Đêm qua tớ code tới 1 giờ sáng, giờ mắt như gấu trúc.”'],
      ['“Bố mẹ tớ làm ca đêm, tuần này cả nhà chưa ăn chung bữa nào.”', '“Cậu giảng lại bài này cho tớ được không? Tớ muốn hiểu thật.”'],
      ['“Mai kiểm tra Hoá đó, tớ ôn trước rồi. Ngạc nhiên chưa?”', '“Cảm ơn cậu, bạn cùng bàn. Không có cậu chắc tớ bỏ cuộc lâu rồi.”']],
    msg: { 3: ['1 giờ sáng rồi mà tớ vẫn đang sửa lỗi nhân vật đi xuyên tường 😩', 'Bản demo mới nè, cậu chơi thử rồi chê thật lòng nha.'], 4: ['Hôm nay bố mẹ tớ lại cãi nhau vì tiền. Tớ ra đê ngồi một lúc.', 'Bài Lý chương này khó hiểu ghê, mai giảng tớ với?'], 5: ['Mai kiểm tra đó, tớ học trước rồi nha. Cậu ôn chưa?', 'Cuối tuần ra tiệm net, tớ cho xem bản cập nhật mới!', 'Hôm nay cậu ngủ gật, tớ véo cho tỉnh đấy, nhớ cảm ơn tớ 😎'] },
    end: {
      A: ['Tester số 1', 'Kiệt đậu ngành Công nghệ thông tin. Game “Lớp 10A1” có hàng nghìn lượt chơi; màn cuối là cảnh hai đứa ngồi chung bàn, dòng credit ghi: “Tester số 1 – bạn cùng bàn”.', 'Tester số 1 của tớ ơi, màn cuối game “Lớp 10A1” là hai đứa mình ngồi chung bàn đó. Lên đại học nhớ tải bản mới nhất nha!'],
      B: ['Vẫn lập trình lén', 'Kiệt lên lớp bình thường, tốt nghiệp cùng cả lớp, và cuối tuần vẫn lén ra tiệm net anh Phát viết game.', 'Ba năm chia nhau cái bàn, chia nhau cả bịch bánh tráng. Có game mới tớ gửi cậu đầu tiên!'],
      C: ['Bàn bên trái trống', 'Kiệt phải ở lại lớp. Từ lớp 11, bàn bên trái của bạn trống trơn, thỉnh thoảng mới thấy cậu ấy đi ngang hành lang.', 'Tớ ở lại lớp rồi, nhưng vẫn nhớ hồi ngồi cạnh cậu. Cố lên nhé.'],
    },
  },
  kimngan: {
    titles: ['Đọc bài trước lớp', 'Bún riêu lúc sáng sớm', 'Kèm bài lần đầu', 'Cô chủ nhiệm nhận ra', '“Mình không ngu”', 'Thuyết phục bố', 'Bảng vàng tiến bộ'],
    talk: [['“Chào cậu!!! Tớ là Kim Ngân, cả lớp gọi Ngân Ngơ, hì hì.”', '“Tớ ngu lắm, có gì cậu đừng cười nha.”'],
      ['“Tớ nhớ tên cả lớp rồi đó! Nhớ cả giọng nói luôn.”', '“Hôm nay tớ lại vấp ngã ở cầu thang… chỗ đó có gì đâu mà vấp!”'],
      ['“Mẹ tớ làm bánh bao, tớ để phần cậu một cái nè!”', '“Bài này tớ đọc mãi không hiểu, cậu chỉ tớ với?”'],
      ['“Tớ gửi tin nhắn thoại cho cậu nha, gõ chữ lâu lắm.”', '“Ba đứa em tớ hôm qua làm đổ cả nồi canh, mệt mà vui.”'],
      ['“Bố tớ bảo con gái học nhiều làm gì… Tớ thì muốn học tiếp lắm.”', '“Làm chị cả mệt lắm cậu ạ. Nhưng tụi nhỏ cười là tớ quên hết.”'],
      ['“Ăn sáng chưa? Đừng nhịn đói đi học đó!”', '“Tớ không gọi mình là ngu nữa đâu. Cậu dạy tớ vậy mà.”']],
    msg: { 3: ['🎤 (tin nhắn thoại) “Cậu ơi, mai nhớ mang vở Sử cho tớ mượn nha, hì!”', '🎤 (tin nhắn thoại) “Mẹ tớ bảo sáng mai ghé quán, có bún riêu mới nấu!”'], 4: ['Tối nay bố tớ lại nói chuyện cho tớ nghỉ học… Buồn ghê.', 'Cảm ơn cậu đã nghe tớ kể chuyện nhà nha.'], 5: ['Nhớ ăn sáng đó nha! Tớ để phần bánh rồi.', 'Hôm nay tớ đọc hết một trang mà không vấp! Khoe cậu đầu tiên 🥳'] },
    end: {
      A: ['Cô giáo kể chuyện', 'Ngân được tuyên dương “học sinh tiến bộ nhất trường”, đọc trước toàn trường một đoạn ngắn, chậm rãi, không vấp chữ nào. Cô chọn Cao đẳng Sư phạm Mầm non — sau này dạy trẻ bằng chuyện kể, như bạn từng dạy cô.', 'Cảm ơn cậu đã đọc to cho tớ nghe suốt ba năm. Sau này tớ thành cô giáo, tớ sẽ kể chuyện cho tụi nhỏ y như cậu từng kể cho tớ.'],
      B: ['Quán bún của Ngân', 'Ngân tốt nghiệp, về phụ quán bún riêu của mẹ rồi mở rộng thành quán riêng ngay đầu chợ Bờ Đông.', 'Ra chợ Bờ Đông nhớ ghé quán tớ nha, bún riêu giá bạn bè trọn đời!'],
      C: ['Nghỉ học giữa chừng', 'Giữa lớp 11, Ngân nghỉ học ở nhà phụ mẹ bán hàng. Thỉnh thoảng đi chợ sớm, bạn vẫn thấy cậu ấy cười tít mắt sau nồi bún.', 'Tớ nghỉ học rồi, nhưng vẫn nhớ cả lớp. Ra chợ nhớ ghé tớ nha.'],
    },
  },
  phuc: { mid: 5,
    titles: ['Trà sữa thứ sáu', '“Cậu muốn gì ở tớ?”', 'Tiệc sinh nhật trống vắng', 'Chợ Bờ Đông', 'Một đêm mất tất cả', 'Đứa con ông chủ đi bán hàng', 'Cửa hàng đầu tiên'],
    talk: [['“Giày này hàng giới hạn đó, cả tỉnh có ba đôi.”', '“Đi ăn không? Tớ bao, chọn chỗ nào đắt đắt ấy.”'],
      ['“Điện thoại mới ra tuần trước, tớ đặt trước từ tháng rồi.”', '“Cậu không thích quà đắt à? Lạ ghê.”'],
      ['“Nhà cậu ăn cơm cùng nhau mỗi tối à? Thích thật.”', '“Đi xe buýt là đi thế nào? Có phải đặt trước không?”'],
      ['“Bố tớ tuần này đi công tác, tớ ăn tối một mình.”', '“Dạo này tớ bớt khoe rồi đó, cậu thấy không?”'],
      ['“Chỉ tớ nấu mì gói đi. Tớ thử một lần, cháy cả nồi.”', '“Hôm qua tớ đi xe buýt một mình, đi nhầm tuyến mà vẫn về được!”'],
      ['“Tớ hết tiền rồi. Ra quán vỉa hè ăn bánh tráng trộn không?”', '“Hoá ra không có tiền, tớ vẫn có bạn. Cảm ơn cậu.”']],
    msg: { 3: ['Hôm nay mẹ tớ lại dặn “chỉ chơi với bạn cùng đẳng cấp”. Tớ mặc kệ.', 'Bố tớ lại không về ăn tối. Kể cậu nghe cho đỡ buồn.'], 4: ['Chỉ tớ đi xe buýt với, tuyến nào ra chợ Bờ Đông?', 'Tớ vừa nấu mì không bị cháy! Có tiến bộ chưa?'], 5: ['Ra quán vỉa hè đầu ngõ không? Chia đôi tiền nha 😅', 'Hôm nay gian hàng online bán được 12 đơn đó!'] },
    end: {
      A: ['Cửa hàng đầu tiên', 'Phúc học Quản trị kinh doanh. Cậu và bố mở một cửa hàng tạp hoá nhỏ, không phải chuỗi; gian hàng online thì ba người — Phúc, Quang và bạn — vẫn giữ chung. Hôm tốt nghiệp, Phúc trả lại bạn đúng một ly trà sữa, mua bằng tiền tự kiếm.', 'Ly trà sữa này tớ mua bằng tiền tự kiếm đó. Cảm ơn cậu đã là bạn của tớ cả lúc tớ chẳng còn gì.'],
      B: ['Nhắn tin từ phương xa', 'Phúc chuyển trường theo gia đình. Hai đứa vẫn nhắn tin, thỉnh thoảng cậu ấy gửi ảnh gian hàng nhỏ mới mở.', 'Ở trường mới không ai bao ai trà sữa cả, mà tớ thấy vậy lại hay. Nhớ cậu nhiều.'],
      C: ['Không ai biết đi đâu', 'Giữa lớp 11, sau khi nhà phá sản, Phúc nghỉ học. Số điện thoại cũ không còn liên lạc được.', 'Xin lỗi vì đã đi mà không chào ai.'],
    },
  },
  chau: {
    titles: ['Bến xe Hoa Phượng', 'Hướng dẫn viên bất đắc dĩ', 'Trang mạng toàn ảnh cũ', 'Một ngày làm nông dân', 'Kênh “Gái phố về quê”', 'Mẹ đến đón', 'Nơi để về'],
    talk: [['“Ở đây không có nổi một quán cà phê ra hồn, trời ạ.”', '“Cái này ở Sài Gòn người ta gọi là ‘chill’ á, hiểu không?”'],
      ['“Đường ra chợ đi lối nào? Chỉ tớ với.”', '“Chụp cho tớ tấm ảnh, góc này nè, nghiêng nghiêng xíu.”'],
      ['“Tớ dựng thử video nháp, cậu xem có nhạt không?”', '“Hôm qua con trâu chắn đường, tớ đứng im 20 phút luôn đó!”'],
      ['“Mẹ tớ lại hẹn tháng sau. Tháng sau nào nữa…”', '“Bà tớ nấu canh chua ngon hơn mọi nhà hàng tớ từng ăn.”'],
      ['“Tối qua tớ gọi cậu lúc nửa đêm, xin lỗi nha. Tự dưng nhớ nhà.”', '“Hồi trước tớ cứ nghĩ bố mẹ chia tay là tại tớ.”'],
      ['“Hôm nay tớ không trang điểm đó. Thấy lạ không?”', '“Cuối tuần về nhà ông bà ăn cơm với tớ nha, bà dặn rủ cậu.”']],
    msg: { 3: ['Cậu xem thử video nháp này, cảnh câu cá có dài quá không?', 'Hôm nay con ếch nhảy vào chân tớ. Tớ thét to nhất trường luôn 😭'], 4: ['Cậu ngủ chưa… Tớ vừa nói chuyện với mẹ xong. Buồn ghê.', 'Nửa đêm rồi mà tớ vẫn không ngủ được. Kể chuyện gì đi.'], 5: ['Cuối tuần qua nhà ông bà ăn cơm nha! Bà nấu canh chua.', 'Video mới lên xu hướng rồi! Cảm ơn cậu đã gợi ý ❤'] },
    end: {
      A: ['Nơi để về', null, 'Hồi mới về tớ đếm từng ngày để đi. Giờ thì tớ biết mình thuộc về đâu — có cả cậu trong đó.'],
      B: ['Liên lạc thưa dần', 'Châu được đón về thành phố. Lúc đầu ngày nào cũng nhắn, rồi thưa dần, thỉnh thoảng mới thấy một video mới.', 'Thành phố vẫn ồn như cũ. Thỉnh thoảng tớ nhớ tiếng gà sáng ở nhà ông bà.'],
      C: ['Rời đi không chào', 'Một sáng, chỗ ngồi cạnh Vy trống trơn. Châu đã lên xe về thành phố mà không chào ai.', 'Xin lỗi vì đã đi mà không chào.'],
    },
  },
};
Object.assign(MEMO_SCENES, Object.fromEntries(Object.entries(ST).flatMap(([id, D]) => D.titles.map((t, i) => [`st_${id}_${i + 1}`, { name: `${FRIENDS[id].name} · ${t}`, icon: ['sc_skip', 'sc_movie', 'm_cards', 'sc_hopph', 'b_hocba', 'sc_hsg', 'sc_totnghiep'][i], desc: `Chương ${i + 1} tuyến ${FRIENDS[id].name}: ${t}.` }]))));
Object.assign(MEMO_SCENES, {
  st_hang_1: { name: 'Cô Hằng · Sổ đầu bài', icon: 'sc_hopph', desc: 'Lần đầu được cô chủ nhiệm giao việc: kiểm tra sổ đầu bài.' },
  st_hang_2: { name: 'Cô Hằng · Đại diện lớp đi thăm cô', icon: 'sc_tetvisit', desc: 'Mang quà của cả lớp đến thăm cô Hằng nghỉ sinh.' },
  st_hang_3: { name: 'Cô Hằng · Người bạn đã thay đổi em', icon: 'b_hocba', desc: 'Bài văn cuối cùng cô Hằng ra đề.' },
  st_thin_1: { name: 'Bác Thìn · Chén trà ở chòi bảo vệ', icon: 'sc_chua', desc: 'Nghe bác Thìn kể chuyện các khoá trước.' },
  st_thin_2: { name: 'Bác Thìn · Giữ lại cây phượng', icon: 'sc_trungthu', desc: 'Cả nhóm bạn cùng vận động giữ lại cây phượng cổ bác Thìn trồng.' },
  st_thin_3: { name: 'Phượng nở mùa tốt nghiệp', icon: 'sc_totnghiep', desc: 'Cây phượng cổ nở đỏ rực đúng ngày tốt nghiệp.' },
});

/* ---------- chỗ đứng ngoài giờ học ---------- */
// Kim Ngân: sáng sớm phụ mẹ bán bún riêu ở chợ Bờ Đông (ngày học 06:00–07:00, ngày nghỉ 06:00–10:30)
function knPlace() {
  if (!G || meetToday('kimngan') || isComp('kimngan') || tetTime()) return null;
  const t = G.time;
  if (schoolToday()) return inWin(t, 360, 420) ? 'market' : null;
  return inWin(t, 360, 630) ? 'market' : null;
}
// Phúc: lớp 10 thứ 6 tan học + chiều thứ 7 ngồi tiệm trà sữa Mây; sau khi nhà phá sản thì phụ bán ở chợ
function phPlace() {
  if (!G || meetToday('phuc') || isComp('phuc') || tetTime() || stF('phuc', 'gone')) return null;
  const t = G.time, c = cal(G.day), end = schoolEndT(), sd = schoolToday();
  if (stF('phuc', 'broke')) return (sd ? inWin(t, end + 30, 1080) : inWin(t, 420, 690)) ? 'market' : null;
  if (sd) return c.dow === 4 && inWin(t, end + 10, end + 110) ? 'tea' : null;
  return inWin(t, 840, 1020) ? 'tea' : null;
}
// Châu: mấy hôm đầu mùa Xuân lớp 10 lạc ở ga (sau giờ học); quen rồi thì sau giờ học + sáng ngày nghỉ ngồi trà sữa Mây
function chPlace() {
  if (!G || meetToday('chau') || isComp('chau') || tetTime()) return null;
  const S = stS('chau'), t = G.time;
  if (S.f.gone) return null;
  if (S.ch === 0) return S.arr !== undefined && G.day <= S.arr + 2 && inWin(t, 900, 1170) ? 'station' : null;
  if (!S.f.tea) return null;
  return (schoolToday() ? inWin(t, schoolEndT() + 20, 1080) : inWin(t, 540, 720)) && !raining() ? 'tea' : null;
}
function buildStory() {
  const add = (id, fid, map, x, y, dir, place, fn, label, extra) => NPCS.push(Object.assign({ id, fid, name: FRIENDS[fid].name, look: fid, outfit: () => friendOutfit(fid), map, x, y, dir, vis: () => fn() === place && !sceneHides(id), label: () => `${FRIENDS[fid].name} — ${label}`, act: () => ACT.friend(fid, place) }, extra || {}));
  add('kn_mk', 'kimngan', 'cho', 236, 96, 0, 'market', knPlace, 'đang phụ mẹ bưng bún riêu');
  add('ph_tea', 'phuc', 'pho', 556, 152, 0, 'tea', phPlace, 'đang ngồi trước tiệm trà sữa Mây', { wander: 6 });
  add('ph_mk', 'phuc', 'cho', 150, 100, 0, 'market', phPlace, 'đang phụ bán hàng ở chợ');
  add('ch_st', 'chau', 'ga', 276, 270, 0, 'station', chPlace, 'kéo vali hồng, có vẻ lạc đường');
  add('ch_tea', 'chau', 'pho', 462, 152, 0, 'tea', chPlace, 'đang chụp ảnh trước tiệm trà sữa Mây', { wander: 6 });
  // cô Thoa (mẹ Kim Ngân) bán bún riêu ở dãy hàng ăn trong chợ
  const v = NPCS.find(n => n.id === 'mk_an');
  if (v) Object.assign(v, { name: 'Cô Thoa', look: 'nganMom', outfit: undefined, label: () => 'Cô Thoa (mẹ Kim Ngân) — bún riêu, hàng ăn', act: () => knStall() });
  // giáo viên trong lớp: lớp 11 học kỳ 2 cô Hằng nghỉ sinh, có thầy dạy thay
  const T = NPCS.find(n => n.id === 'teacher');
  if (T) { const dl = T.dynLook; T.dynLook = () => (RT.scene && RT.scene.teacher) || (hangLeave() ? 'teacherC' : dl()); T.label = () => (hangLeave() ? 'Thầy dạy thay (cô Hằng nghỉ sinh)' : 'Cô Hằng — chủ nhiệm'); }
}
const hangLeave = () => !!G && G.grade === 11 && cal(G.day).season >= 2;
const KN_BUN = 24000;
async function knStall() {
  if (!inWin(G.time, 300, 1080)) return UI.say('Hàng ăn cô Thoa', 'Chợ đã tan.<p class="dim">Chợ họp 05:00–18:00.</p>');
  const friend = stF('kimngan', 'bun'), price = friend ? KN_BUN / 2 : KN_BUN, early = G.time < 660;
  const opts = [early ? `Ăn một tô bún riêu (${fmtMoney(price)}${friend ? ', giá bạn bè' : ''})` : 'Bún riêu hết rồi (chỉ bán buổi sáng)', 'Xem các món khác', 'Thôi'];
  const c = await UI.ask('Cô Thoa', `<p>“${friend ? 'Bạn của Ngân tới đấy à! Ngồi đi cháu, cô múc tô đầy cho.' : 'Bún riêu nóng đây cháu ơi! Riêu cua đồng, cô nấu từ 3 giờ sáng đấy.'}”</p>`, opts, { who: { look: 'nganMom' } });
  if (c === 1) return ACT.marketStall('an');
  if (c !== 0 || !early) return;
  if (G.daily.knBun) return UI.toast('Hôm nay ăn bún riêu rồi, no lắm rồi.');
  if (G.money < price) return UI.toast('Không đủ tiền.', 'bad');
  G.daily.knBun = true; addMoney(-price, true);
  await activity('Ăn tô bún riêu nóng hổi…', 20, () => { gainStam(20); if (knPlace() === 'market') addFriend('kimngan', 1, true); });
}

/* ============================== KIỆT ============================== */
async function kietC1() {
  RT.lock = true;
  await stCut('khoa', 'Chương 1 · Bạn cùng bàn mượn vở', ['Oáp… Chào bạn cùng bàn. Tớ là Kiệt, cả lớp gọi là Kiệt Gà — vì hồi đầu chơi game toàn thua. Đừng cười!', 'Tiết đầu tớ ngủ quên mất rồi. Cho tớ mượn vở chép bài với, năn nỉ đó!']);
  const c = await stAsk('khoa', 'Kiệt chắp tay, mắt cún con.', ['Ừ, cầm lấy mà chép', 'Tự nghe giảng đi chứ!']);
  await stAsk('khoa', c === 0 ? '“Cứu tinh! Đổi lại tặng cậu món này: bản đồ “chỗ trốn giám thị”, có đủ mọi lối tắt trong trường. Hàng độc quyền!”' : '“Keo ghê… Thôi, coi như làm quen, tặng cậu bản đồ “chỗ trốn giám thị” này. Mai cho tớ mượn vở nha!”', ['Cảm ơn nhé']);
  stSet('khoa', 'map'); addFriend('khoa', c === 0 ? 4 : 2); if (c === 0) stTr('khoa', 5);
  stDone('khoa'); UI.toast('Mở khoá: bản đồ lối tắt của Kiệt — đi lại trong khuôn viên trường nhanh hơn.', 'good');
}
async function kietC2() {
  RT.lock = true;
  const c = await stAsk('khoa', '“Ê, chiều nay trốn buổi học thêm đi. Ra tiệm net anh Phát (khu game Arcade) với tớ, tớ cho xem cái này hay lắm.”', ['Đi luôn! (trốn học thêm)', 'Hẹn sáng thứ 7 đi', 'Thôi, tớ không đi']);
  const S = stS('khoa');
  if (c === 2) { S.wait = G.day + 3; RT.lock = false; return stAsk('khoa', '“Chán cậu ghê… Thôi, hôm khác vậy.”', ['Ừ']); }
  if (c === 0) {
    S.skipNet = true;
    S.inv = { kind: 'net', day: G.day, from: freeTime() ? Math.max(G.time, 540) : Math.max(schoolEndT(), 540), to: 1200, map: 'arc' };
    RT.lock = false; return stAsk('khoa', `“Chốt! ${freeTime() ? 'Đi luôn bây giờ' : 'Tan học'} ra khu game Arcade ở phố Hoa Phượng nhé, tớ ngồi máy góc trong cùng.”`, ['Ok']);
  }
  let d = G.day + 1; while (cal(d).dow !== 5) d++;
  S.inv = { kind: 'net', day: d, from: 540, to: 720, map: 'arc' };
  RT.lock = false; return stAsk('khoa', `“Ok, thứ 7 (${dateLabel(d)}) 9 giờ sáng ở khu game Arcade nhé. Nhớ đấy, đừng cho tớ leo cây!”`, ['Hứa!']);
}
async function kietNet() {
  const S = stS('khoa'), weekend = !S.skipNet; RT.lock = true;
  await stCut('khoa', 'Chương 2 · Tiệm net anh Phát', ['Đây, chỗ quen của tớ. Anh Phát lúc nào cũng để dành máy góc cho tớ.', '@Ơ… màn hình toàn chữ với số. Cậu không chơi game à?', 'Tớ viết game. Tự học từ lớp 7 đấy. Bố mẹ cấm máy tính ở nhà, nên tớ ra đây.', 'Đừng nói với ai nhé. Người lớn nghe “viết game” là bảo vô dụng.']);
  const c = await stAsk('khoa', 'Kiệt gãi đầu, lần đầu trông nghiêm túc hẳn.', ['Ngầu thật đấy! Tớ giữ bí mật', 'Cũng chỉ là chơi thôi mà?']);
  if (c === 0) stTr('khoa', weekend ? 15 : 10); else stTr('khoa', -5);
  stSet('khoa', 'net'); addFriend('khoa', c === 0 ? 6 : 2); advanceTime(60);
  if (S.skipNet && Math.random() < 0.4) addConduct(-0.5, 'trốn buổi học thêm ra tiệm net');
  delete S.skipNet; stDone('khoa');
}
const KIET_BUGS = [['Màn “sân trường giờ ra chơi”: chỗ nào là lỗi?', ['Nhân vật đi xuyên qua cột cờ', 'Lá phượng rơi lả tả', 'Tiếng trống trường vang lên']],
  ['Màn “căn tin”: chỗ nào là lỗi?', ['Mua bánh mì xong tiền lại tăng lên', 'Cô căn tin cười chào', 'Hàng người xếp lộn xộn']],
  ['Màn “lớp học”: chỗ nào là lỗi?', ['Bạn Vy ngồi hai chỗ cùng lúc', 'Cái quạt trần quay vù vù', 'Nắng chiếu qua cửa sổ']],
  ['Màn “cổng trường”: chỗ nào là lỗi?', ['Bác bảo vệ đứng lơ lửng trên mái chòi', 'Xe đạp dựng ở nhà xe', 'Cổng mở lúc 6 giờ sáng']],
  ['Màn “thư viện”: chỗ nào là lỗi?', ['Sách bay ngược lên trần nhà', 'Ông thủ thư đeo kính đọc báo', 'Bàn ghế xếp ngay ngắn']]];
async function kietC3() {
  RT.lock = true;
  await stCut('khoa', 'Chương 3 · Game về lớp 10A1', ['Cậu là người đầu tiên được chơi thử bản demo của tớ. Tên game: “Lớp 10A1”!', '@Ơ, nhân vật này là… tớ à?', 'Ừ, có cả cậu, cả Vy, cả lớp trưởng nữa. Tìm lỗi giúp tớ nhé, tớ dò mãi không ra.']);
  const ok = await stQuiz('khoa', 'Tìm lỗi trong game của Kiệt', KIET_BUGS.slice().sort(() => Math.random() - 0.5).slice(0, 3));
  await stAsk('khoa', ok >= 2 ? `“Cậu tìm ra ${ok}/3 lỗi! Mắt tinh ghê. Từ giờ mỗi tuần tớ gửi bản cập nhật, cậu làm tester chính thức nhé!”` : `“Tìm được ${ok}/3… không sao, game tớ lỗi nhiều thật mà, hì. Tuần nào tớ cũng gửi bản mới, cậu thử tiếp nha!”`, ['Tester sẵn sàng!']);
  stSet('khoa', 'demo'); addFriend('khoa', 5 + ok); addStat('toan', ok); if (ok >= 2) stTr('khoa', 5);
  stDone('khoa'); UI.toast('Mở khoá: mỗi tuần tìm bug cho game của Kiệt (tiền tiêu vặt nhỏ, +điểm Toán nhờ luyện tư duy). Kiệt còn cài lịch nhắc sinh nhật bạn bè vào điện thoại của bạn.', 'good');
}
async function kietC4() {
  RT.lock = true; stS('khoa').c4 = G.day;
  const c = await UI.ask('Tin nhắn từ Kiệt', '<p>“Tớ trượt 3 môn. Có giấy mời phụ huynh. Bố tớ đập vỡ bàn phím rồi…”</p><p>“Tớ đang ngồi ngoài đê bờ sông. Không muốn về nhà.”</p>', ['Ra ngồi cùng cậu ấy', 'Nhắn tin động viên'], { who: stWho('khoa') });
  if (c === 0) {
    RT.lock = false; if (G.ride) dismount(true);
    await goPlace('song', 300, 64, 2, 15, 'Chạy ra đê bờ sông…'); RT.lock = true;
    await playCut({ map: 'song', inPlace: true, bars: true, title: 'Chương 4 · Giấy mời phụ huynh', actors: [stA('khoa', 322, 64, 1)], hide: stHide('khoa'),
      steps: stL(['Cậu ra thật à…', 'Anh tớ bỏ học đi làm, giờ bố mẹ sợ tớ cũng thế. Mà tớ chỉ giỏi đúng cái thứ bố mẹ không coi là học.', '@Tớ chơi game của cậu rồi. Hay thật đấy. Nhưng mình phải lên lớp đã, rồi tính tiếp.', { wait: 700 }, '…Ừ. Cảm ơn cậu đã ra đây.']) });
    stTr('khoa', 20); stSet('khoa', 'sat'); addFriend('khoa', 6); advanceTime(40);
  } else {
    await stAsk('khoa', 'Bạn nhắn: “Cố lên Kiệt! Mai tớ kèm cậu ôn bài.” · Kiệt: “Ừ… cảm ơn cậu.”', ['…']);
    stTr('khoa', 5); addFriend('khoa', 3);
  }
  stDone('khoa');
}
async function kietC5() {
  RT.lock = true;
  await stCut('khoa', 'Chương 5 · Kế hoạch “lên lớp”', ['Tuần sau tớ thi lại Toán với Lý. Trượt nữa là ở lại lớp, rồi bị bắt nghỉ học luôn…', '@Tớ có kế này: biến bài Toán, Lý thành màn chơi trong game của cậu. Quang ra đề giúp rồi!', 'Màn chơi á? Thế thì tớ học được!']);
  const ok = await stQuiz('khoa', 'Kèm Kiệt thi lại', [['Màn 1 — Chạy ra cổng trường: nhân vật chạy 3 m/s trong 20 giây. Được bao xa?', ['60 m', '23 m', '6,7 m']], ['Màn 2 — Boss phương trình: 2x + 6 = 20. x = ?', ['7', '13', '4']], ['Màn 3 — Lò xo: lực kéo tăng gấp đôi thì độ giãn…', ['Tăng gấp đôi', 'Giảm một nửa', 'Không đổi']]]);
  await stAsk('khoa', `Một tuần sau, Kiệt chạy ào tới: “ĐẬU RỒI! Toán ${6 + ok}, Lý ${5 + ok}! Tớ được lên lớp 11 rồi!”`, ['Biết ngay mà!']);
  stSet('khoa', 'passed'); stTr('khoa', 10); addFriend('khoa', 6); addStat('toan', 2); addStat('ly', 2); advanceTime(90);
  stDone('khoa');
}
async function kietC6() {
  RT.lock = true;
  const c = await stAsk('khoa', '“Cô Hằng bảo có cuộc thi Tin học trẻ cấp tỉnh. Cậu nghĩ… game của tớ nộp được không?”', ['Nộp đi! Tớ làm tester cho', 'Để năm sau cho chắc']);
  if (c !== 0) { stS('khoa').wait = G.day + 5; RT.lock = false; return stAsk('khoa', '“Ừ… chắc cậu nói đúng. Để tớ sửa thêm.”', ['Ừ']); }
  await playCut({ map: 'school', me: [330, 300, 2], cam: { x: 350, y: 270 }, title: 'Chương 6 · Cuộc thi Tin học trẻ — lễ trao giải', hide: stHide('khoa').concat(['m1']),
    actors: [stA('khoa', 352, 300, 3), { look: 'principal', x: 352, y: 262, dir: 0 }, { look: 'kietDad', x: 384, y: 304, dir: 1 }, { look: 'kietMom', x: 400, y: 304, dir: 1 }],
    steps: stL([[1, 'Giải Nhất bảng Trung học phổ thông: em Đặng Tuấn Kiệt, với trò chơi “Lớp 10A1”!'], { fn: sc => { sc.actors[0].dir = 1; } }, '…Bố, mẹ… con được giải thật đấy.', [2, '…'], { wait: 600 }, [2, 'Bố mua cái bàn phím mới rồi. Cái cũ… bố xin lỗi con.'], [3, 'Từ giờ con cứ viết game ở nhà, mẹ nấu cơm chờ.'], { fn: sc => { sc.actors[0].dir = 2; } }, 'Cảm ơn cậu, tester số 1.']) });
  stSet('khoa', 'contest'); stTr('khoa', 10); addFriend('khoa', 6);
  stDone('khoa');
}

/* ============================== KIM NGÂN ============================== */
async function knC1() {
  RT.lock = true;
  await playCut({ map: 'class', me: [SEAT.x, SEAT.y, 3], cam: { x: 160, y: 80 }, title: 'Chương 1 · Đọc bài trước lớp', hide: stHide('kimngan').concat(['teacher']),
    actors: [stA('kimngan', 205, 100, 3), { look: 'teacherA', x: 160, y: 52, dir: 0 }],
    steps: stL([[1, 'Em Kim Ngân, đọc to đoạn văn trang 24 cho cả lớp nào.'], 'Dạ… “Mùa… mùa thu… lá vàng… rơi… rơi đầy… sân trường”… à không, “sân… sương”…', { wait: 500 }, 'Hì hì, em đọc sai rồi! Ngân Ngơ mà!', [1, 'Cả lớp trật tự! Em đọc lại chậm thôi, không sao cả.']]) });
  const c = await UI.ask('Giờ ra chơi', '<p>Cả lớp vẫn còn cười khúc khích. Kim Ngân cũng cười to nhất, nhưng tay cứ vò mép sách.</p>', ['Cười theo cả lớp cho vui', 'Mua cho Kim Ngân ly nước, ngồi cạnh cậu ấy'], { who: stWho('kimngan') });
  if (c === 1) { await stAsk('kimngan', '“Ơ… cho tớ á? Tớ quen bị cười rồi, không sao đâu… Nhưng cảm ơn cậu thật đó.”', ['…']); stTr('kimngan', 10); stSet('kimngan', 'didnt_laugh'); addFriend('kimngan', 6); }
  else { UI.toast('Kim Ngân cười theo, rồi lặng lẽ cúi xuống cuốn sách.'); addFriend('kimngan', 1); }
  stDone('kimngan');
}
async function knC2() {
  RT.lock = true;
  await playCut({ map: 'cho', me: [217, 112, 3], cam: { x: 210, y: 84 }, title: 'Chương 2 · Bún riêu lúc sáng sớm', hide: stHide('kimngan').concat(['mk_an']),
    actors: [stA('kimngan', 238, 94, 1), { look: 'nganMom', x: 217, y: 54, dir: 0 }],
    steps: stL(['Bún riêu bàn số 3 đây ạ! Hai tô thêm chả là 56 nghìn, cô đưa 100 con thối 44 ạ!', '@Kim Ngân? Cậu tính nhẩm nhanh thế!', { fn: sc => { sc.actors[0].dir = 3; } }, 'Ơ, cậu đi chợ sớm vậy! Tớ phụ mẹ từ 3 giờ sáng cơ. Tính tiền thì dễ, chỉ có đọc sách là khó thôi, hì.', [1, 'Bạn của Ngân hả? Ngồi đi cháu, cô múc cho tô bún, giá bạn bè!']]) });
  stSet('kimngan', 'bun'); addFriend('kimngan', 6); gainStam(20); advanceTime(20);
  stDone('kimngan'); UI.toast('Mở khoá: bún riêu cô Thoa giá bạn bè (hồi 20 thể lực, nửa giá) ở dãy hàng ăn chợ Bờ Đông, buổi sáng.', 'good');
}
async function knC3() {
  RT.lock = true;
  await stCut('kimngan', 'Chương 3 · Kèm bài lần đầu', ['Sắp thi học kỳ rồi… tớ đọc mãi mà chữ cứ nhảy lung tung. Cậu kèm tớ được không?']);
  const ok = await stQuiz('kimngan', 'Kèm bài cho Kim Ngân', [['Bài Sử: chiến thắng Bạch Đằng năm 938. Kèm thế nào?', ['Đọc to rồi kể lại như kể chuyện', 'Bảo Ngân tự đọc đi đọc lại 5 lần', 'Chép phạt 10 lần cho nhớ']],
    ['Bài Sinh: cấu tạo tế bào.', ['Vẽ sơ đồ thật to, tô màu từng phần', 'Đưa sách bảo tự học thuộc', 'Đọc thật nhanh cho kịp giờ']], ['Bài Địa: các vùng kinh tế.', ['Ghi âm lời giảng để Ngân nghe lại', 'Bắt Ngân đọc to trước lớp', 'Bỏ qua bài này cho nhanh']]]);
  await stAsk('kimngan', ok >= 2 ? '“Lạ ghê… cậu đọc to là tớ nhớ gần hết. Tự đọc thì chữ cứ trôi đi đâu mất.” · Bạn: “Vậy là cậu học bằng tai giỏi lắm đó!”' : '“Hôm nay tớ nhớ được một ít… Hình như lúc cậu đọc to là tớ nhớ nhất.”', ['Mình học tiếp nhé']);
  stSet('kimngan', 'tutor_audio'); addFriend('kimngan', 5 + ok); if (ok >= 2) stTr('kimngan', 10); addStat('su', 1); addStat('sinh', 1); addStat('dia', 1); advanceTime(60);
  stDone('kimngan'); UI.toast('Mở khoá: “Dạy một, học hai” — mỗi tuần kèm bài cho Kim Ngân, bạn cũng được cộng điểm môn đang kèm.', 'good');
}
async function knC4() {
  RT.lock = true;
  const c = await stAsk('kimngan', '“Mẹ tớ bảo điểm kỳ này không lên là bố cho tớ nghỉ học, ở nhà phụ quán…”', ['Kể với cô Hằng về cách cậu học', 'Cố lên, chăm hơn là được']);
  if (c !== 0) { stS('kimngan').wait = G.day + 3; RT.lock = false; return stAsk('kimngan', '“Ừ… tớ sẽ cố.” (Kim Ngân cười, nhưng mắt buồn hẳn)', ['…']); }
  await playCut({ map: 'class', me: [150, 96, 0], cam: { x: 160, y: 80 }, title: 'Chương 4 · Cô chủ nhiệm nhận ra', hide: stHide('kimngan').concat(['teacher']),
    actors: [stA('kimngan', 172, 96, 0), { look: 'teacherA', x: 160, y: 62, dir: 0 }],
    steps: stL([[1, 'Em kể cô nghe: Ngân nghe giảng thì nhớ, tự đọc thì chữ như bị xáo trộn?'], '@Dạ… em kèm bạn mấy tuần, thấy rõ lắm ạ.', [1, 'Có thể Ngân gặp khó khăn đặc biệt khi đọc chữ. Không phải do lười hay kém đâu. Cô sẽ nói với gia đình đưa em lên trung tâm chuyên môn trên tỉnh đánh giá.'], 'Đánh giá… tức là em bị bệnh hả cô?']) });
  const k = await UI.ask('Kim Ngân sợ hãi', '<p>Kim Ngân nắm chặt vạt áo, nhìn sang bạn.</p>', ['“Tớ đi cùng cậu. Không phải bệnh đâu, chỉ là cách học khác thôi.”', '“Cô nói đúng mà, cậu tự đi nhé.”'], { who: stWho('kimngan') });
  stTr('kimngan', k === 0 ? 15 : 3); stSet('kimngan', 'assess'); addFriend('kimngan', k === 0 ? 6 : 3); addTeacher(3, 'hanh');
  stDone('kimngan');
}
async function knC5() {
  RT.lock = true;
  await stCut('kimngan', 'Chương 5 · “Mình không ngu”', ['Có kết quả rồi… Họ bảo tớ có khó khăn về đọc, nhưng trí nhớ bằng tai thì rất tốt.', 'Tức là… tớ không ngu, đúng không?', '@Cậu chưa bao giờ ngu cả.', { wait: 700 }, '…Hu hu. Xin lỗi, tớ khóc mất rồi. Mười mấy năm nay tớ cứ tưởng mình kém nhất thế giới.']);
  stSet('kimngan', 'acc'); stTr('kimngan', 10); addFriend('kimngan', 6);
  stDone('kimngan'); UI.toast('Trường cho Kim Ngân dùng bài ghi âm và thêm thời gian làm bài. Điểm của cậu ấy bắt đầu lên.', 'good');
}
async function knC6() {
  RT.lock = true;
  await playCut({ map: 'cho', me: [200, 112, 3], cam: { x: 210, y: 84 }, title: 'Chương 6 · Thuyết phục bố', hide: stHide('kimngan').concat(['mk_an']),
    actors: [stA('kimngan', 222, 104, 0), { look: 'nganDad', x: 222, y: 76, dir: 0 }, { look: 'nganMom', x: 196, y: 54, dir: 0 }, { look: 'teacherA', x: 248, y: 106, dir: 1 }],
    steps: stL([[1, 'Con gái học vừa vừa thôi. Ở nhà phụ mẹ bán hàng, trông em, thế là được rồi.'], 'Bố… bố xem bảng điểm này. Con lên 2 điểm rồi. Con học bằng tai, con nghe giảng là nhớ.', [3, 'Anh Tâm, em làm chứng: Ngân là học sinh tiến bộ nhất lớp học kỳ này.'], '@Ngân giỏi thật đấy chú. Cậu ấy còn giảng lại bài cho cháu nữa.', { wait: 700 }, [1, '…Thôi được. Học tiếp đi. Nhưng phải học cho đàng hoàng đấy.'], 'Dạ! Con cảm ơn bố!']) });
  stSet('kimngan', 'dad'); stTr('kimngan', 10); addFriend('kimngan', 6); addTeacher(3, 'hanh', true);
  stDone('kimngan');
}

/* ============================== PHÚC ============================== */
async function phC1() {
  RT.lock = true;
  await stCut('phuc', 'Chương 1 · Trà sữa thứ sáu', ['Thứ sáu này tớ bao cả lớp trà sữa Mây! Size lớn, full topping, khỏi khách sáo.', 'Cậu lấy vị gì? Ly của tớ giá gấp đôi ly thường đó, hàng đặt riêng.']);
  const c = await stAsk('phuc', 'Phúc chìa thực đơn, nói to như cả lớp phải nghe.', ['Cảm ơn, tớ lấy trà sữa trân châu', 'Thôi, tớ không lấy đâu, cảm ơn cậu']);
  if (c === 0) { gAdd('trasua'); addFriend('phuc', 2); await stAsk('phuc', '“Đó, ai mà chẳng thích được bao.”', ['…']); }
  else { addFriend('phuc', 4); stTr('phuc', 5); await stAsk('phuc', '“…Không lấy á? Lạ thật. Cậu là người đầu tiên đấy.” (Phúc nhìn bạn đầy tò mò)', ['…']); }
  stDone('phuc'); UI.toast('Lớp 10: thứ sáu gặp Phúc ở trường để nhận ly trà sữa cậu ấy bao (mỗi tuần một ly).', 'good');
}
async function phC2() {
  RT.lock = true;
  const c = await stAsk('phuc', '“Tặng cậu cái tai nghe này. Hàng xách tay, ba triệu đấy.”', ['Nhận quà', 'Trả lại, rủ Phúc ăn bánh tráng trộn ở cổng trường']);
  if (c === 0) { addFriend('phuc', 2); await stAsk('phuc', '“Thấy chưa, ai cũng thích quà.” (Phúc cười, nhưng có vẻ hơi hụt hẫng)', ['…']); return stDone('phuc'); }
  if (G.money >= 10000) addMoney(-10000, true);
  await stCut('phuc', 'Chương 2 · “Cậu muốn gì ở tớ?”', ['Bánh tráng trộn… mười nghìn một bịch? Ăn được thật à?', '@Ngon lắm, thử đi. Tớ bao!', { wait: 500 }, '…Ngon thật. Mà sao cậu không lấy tai nghe? Ai cũng muốn gì đó ở tớ mà.', '@Tớ chỉ muốn rủ cậu đi ăn thôi.', '…Cậu muốn gì ở tớ thật đấy?']);
  stSet('phuc', 'refused_gift'); stTr('phuc', 15); addFriend('phuc', 5);
  stDone('phuc');
}
async function phC3() {
  RT.lock = true;
  await stAsk('phuc', '“Tối nay tiệc sinh nhật tớ ở nhà hàng trong Hoa Phượng Plaza. Cậu đến nhé? 18:30–19:30 tớ chờ ở cửa.”', ['Tớ sẽ đến!']);
  stS('phuc').inv = { kind: 'party', day: G.day, from: 1110, to: 1170, map: 'pho', x: 644, y: 150 };
  RT.lock = false;
}
async function phParty() {
  RT.lock = true;
  await playCut({ map: 'pho', inPlace: true, bars: true, title: 'Chương 3 · Tiệc sinh nhật trống vắng', actors: [stA('phuc', 662, 156, 1)], hide: stHide('phuc'),
    steps: stL(['Cậu đến rồi à. Trong kia đông lắm, toàn bạn làm ăn của bố mẹ tớ.', 'Bố tớ gửi quà qua thư ký. Đồng hồ xịn. Thiệp đánh máy, không có chữ ký.', '@Tớ không có quà xịn… chỉ có cái bánh bông lan nhỏ này thôi.', { wait: 600 }, '…Đây là cái bánh sinh nhật đầu tiên có người tự tay mang đến cho tớ đấy.']) });
  stSet('phuc', 'party'); stTr('phuc', 15); addFriend('phuc', 8); advanceTime(40);
  stDone('phuc');
}
async function phC4() {
  RT.lock = true;
  const c = await stAsk('phuc', '“Cậu bảo tớ chưa đi chợ bao giờ… ừ thì đúng là chưa thật. Dẫn tớ đi một lần được không?”', ['Đi luôn! Ra chợ Bờ Đông', 'Hôm khác nhé']);
  if (c !== 0) { stS('phuc').wait = G.day + 2; RT.lock = false; return; }
  RT.lock = false; if (G.ride) dismount(true);
  await goPlace('cho', MAPS.cho.entry[0], MAPS.cho.entry[1], 3, 20, 'Dẫn Phúc ra chợ Bờ Đông…'); RT.lock = true;
  await playCut({ map: 'cho', me: [190, 112, 3], cam: { x: 210, y: 90 }, title: 'Chương 4 · Chợ Bờ Đông', hide: stHide('phuc').concat(['qg_mk', 'mk_mk_kho']),
    actors: [stA('phuc', 212, 112, 2), qgA(QG.me[0], QG.me[1], 0)],
    steps: stL(['Một ổ bánh mì… mười lăm nghìn?! Tớ tưởng phải năm chục.', [1, 'Ông đại gia lớp mình đi chợ cơ à? Đừng có trả giá kiểu trả cao hơn đấy.'], 'Tớ trả cao hơn là lịch sự mà!']) });
  const ok = await stQuiz('phuc', 'Dạy Phúc trả giá', [['Bó rau muống 10 nghìn. Phúc nên nói gì?', ['“Cô bớt cho cháu 2 nghìn được không ạ?”', '“Cháu trả 20 nghìn luôn ạ!”', '“Rau gì mà đắt thế!”']],
    ['Cam 40 nghìn một cân, Phúc mua 2 cân.', ['“Cháu lấy 2 cân, cô tính 75 được không ạ?”', '“100 nghìn, khỏi thối!”', '“Cháu chỉ trả 20 thôi.”']], ['Bà cụ bán chè không chịu bớt.', ['Mỉm cười, mua đúng giá, khen chè ngon', 'Cãi tới cùng cho bằng được', 'Bỏ đi không nói gì']]]);
  await UI.ask('Chợ Bờ Đông', `<p>Quang: “Cũng được đấy ông đại gia.” · Phúc: “…Cảm ơn. Mà rau sạp cậu bán đắt hơn chỗ kia một nghìn đó.” · Quang: “Hừ!”</p><p class="dim">Phúc trả giá đúng ${ok}/3 lần.</p>`, ['Haha'], { who: stWho('phuc') });
  stSet('phuc', 'market_trip'); stTr('phuc', 10); addFriend('phuc', 6); addFriend('quang', 2, true); addStat('buonban', 2 + ok); advanceTime(40);
  stDone('phuc');
}
async function phBroke() {
  RT.lock = true;
  const c = await UI.ask('Bản tin sáng', '<p>Báo đăng: chuỗi siêu thị Thành Phát vỡ nợ, nhà ông chủ bị niêm phong. Cả lớp xôn xao; nhóm “bạn bè” hay được Phúc bao trà sữa bỗng im bặt.</p>', ['Nhắn tin cho Phúc: “Cậu ổn không? Có gì tớ ở đây.”', 'Thôi, để cậu ấy yên'], { who: stWho('phuc') });
  if (c === 0) { await stAsk('phuc', '“Cảm ơn cậu… Cả danh bạ hơn trăm người, chỉ vài người nhắn hỏi thăm. Nhà tớ dọn vào nhà thuê gần chợ Bờ Đông rồi.”', ['Tớ ở đây mà']); stSet('phuc', 'texted'); stTr('phuc', 20); addFriend('phuc', 6); }
  else stTr('phuc', -5);
  stDone('phuc');
}
async function phC6() {
  RT.lock = true;
  await playCut({ map: 'cho', me: [190, 112, 3], cam: { x: 210, y: 90 }, title: 'Chương 6 · Đứa con ông chủ đi bán hàng', hide: stHide('phuc').concat(['qg_mk', 'mk_mk_kho']),
    actors: [stA('phuc', 236, 142, 1), qgA(QG.me[0], QG.me[1], 0), { look: 'quangMom', x: QG.stall[0], y: QG.stall[1], dir: 0 }, { look: 'phucDad', x: 290, y: 170, dir: 1 }],
    steps: stL(['Cô Lan cho tớ phụ bán hàng. Tớ đếm tiền thối còn chậm, nhưng mà vui.', [1, 'Tớ với Phúc tính làm gian hàng online cho các cô chú tiểu thương chợ mình. Cậu vào cùng nhé?'], '@Vào chứ! Tớ lo chụp ảnh với viết mô tả.', [3, '…Phúc.'], { fn: sc => { sc.actors[0].dir = 2; } }, 'Bố? Sao bố ra đây…', [3, 'Bố đứng nhìn con bán hàng nãy giờ. Con làm tốt hơn bố hồi mới mở cửa hàng đầu tiên.'], [3, 'Bố xin lỗi vì bao năm chỉ nói chuyện với con qua thư ký.']]) });
  stSet('phuc', 'online_stall'); stTr('phuc', 10); addFriend('phuc', 6); addFriend('quang', 2, true);
  stDone('phuc'); UI.toast('Mở khoá: mỗi tuần làm gian hàng online cùng Phúc và Quang (tiền công + điểm Buôn bán).', 'good');
}

/* ============================== CHÂU ============================== */
const chSuitcase = (x, y) => () => { wRect('#ff8fb4', x, y, 8, 10); wRect('#c94f7c', x + 2, y - 2, 4, 2); };
async function chC1() {
  RT.lock = true;
  await stCut('chau', 'Chương 1 · Bến xe Hoa Phượng', ['Ê, bạn gì ơi! Ở đây có xe công nghệ không? À thôi, điện thoại tớ sập nguồn rồi.', 'Tớ cần về nhà ông bà ngoại — ông bà Năm, trồng rau nuôi cá gì đó. Nghe nói cách trường bốn cây số đường đất. Đường ĐẤT đó!', '@Đi theo đường bờ sông, qua cầu rồi rẽ trái là tới. Để tớ chỉ cho.', '…Cảm ơn. Mà ở đây không có nổi một quán cà phê ra hồn nhỉ.'],
    { props: [chSuitcase(G.x + 30, G.y - 10)] });
  const S = stS('chau'); S.inDay = G.day; stSet('chau', 'bus_station_help'); stTr('chau', 10); addFriend('chau', 4);
  stDone('chau'); UI.toast('Hôm sau, bạn mới tên Châu xuất hiện ở lớp 10A1…', 'info');
}
async function chC2() {
  RT.lock = true;
  await playCut({ map: 'class', me: [150, 96, 0], cam: { x: 160, y: 80 }, title: 'Chương 2 · Hướng dẫn viên bất đắc dĩ', hide: stHide('chau').concat(['teacher']),
    actors: [stA('chau', 172, 96, 0), { look: 'teacherA', x: 160, y: 62, dir: 0 }],
    steps: stL([[1, 'Châu mới chuyển về, em dẫn bạn làm quen trường nhé. Cô giao cho em đấy.'], { fn: sc => { sc.actors[0].dir = 1; } }, 'Căn tin gì mà không có cà phê muối. Sân trường không có wifi. Trời ơi…']) });
  const WR = { 'Căn tin trường': '“Ghế nhựa đỏ á? Thôi.”', 'Quán nước mía cổng trường': '“Ruồi bay vo ve kìa!”', 'Thư viện': '“Im lặng quá, tớ không quay video được.”' };
  const left = ['Căn tin trường', 'Quán nước mía cổng trường', 'Thư viện', 'Tiệm trà sữa Mây'];
  for (let n = 0; n < 4; n++) {
    const c = await UI.ask('Tìm một chỗ Châu chịu ngồi', '<p>Dẫn Châu đi đâu bây giờ?</p>', left, { who: stWho('chau') });
    const p = left[c] || left[0];
    if (p === 'Tiệm trà sữa Mây') { await stAsk('chau', '“…Ừ. Chỗ này được. Trà sữa cũng tạm.” (Châu lén chụp ba tấm ảnh)', ['Phù!']); break; }
    await stAsk('chau', WR[p], ['Đi chỗ khác vậy']); left.splice(left.indexOf(p), 1); addFriend('chau', 1, true);
  }
  stSet('chau', 'tea'); addFriend('chau', 5); addTeacher(2, 'hanh'); stSet('hang', 'chau'); advanceTime(30);
  stDone('chau'); UI.toast('Từ giờ Châu hay ngồi ở tiệm trà sữa Mây sau giờ học và sáng ngày nghỉ.', 'good');
}
async function chC3() {
  RT.lock = true;
  await stCut('chau', 'Chương 3 · Trang mạng toàn ảnh cũ', ['@Ảnh này cậu đăng hôm nay, chú thích “hôm nay ở quận 1”… mà sáng nay cậu ngồi đây với tớ mà?', '…']);
  const c = await UI.ask('Ảnh cũ', '<p>Châu cúi mặt, tay siết chặt điện thoại.</p>', ['Hỏi riêng: “Có chuyện gì à? Cậu kể tớ nghe được không?”', 'Vạch trần: chụp màn hình gửi nhóm lớp'], { who: stWho('chau') });
  if (c === 0) {
    await stCut('chau', 'Chương 3 · Trang mạng toàn ảnh cũ', ['Bố mẹ tớ đang ly thân. Tranh nhau nhà, tranh nhau cả tớ. Mẹ bảo “vài tháng thôi con”, mà tháng nào gọi cũng hẹn lại.', 'Tớ đăng ảnh cũ để không ai biết tớ bị gửi về quê. Nghe buồn cười ghê ha.', '@Không buồn cười đâu. Cảm ơn cậu đã kể.']);
    stTr('chau', 15); stSet('chau', 'asked_privately'); addFriend('chau', 6);
  } else { await stAsk('chau', '“Cậu… thích biến tớ thành trò cười cho cả lớp lắm hả?”', ['…']); stTr('chau', -15); addFriend('chau', -10); }
  stDone('chau');
}
async function chC4() {
  RT.lock = true;
  const c = await stAsk('chau', '“Ông bà tớ nhờ ra đồng phụ một hôm. Tớ… rủ cậu đi cùng được không? Tớ sợ gà.”', ['Đi luôn!', 'Hôm khác nhé']);
  if (c !== 0) { stS('chau').wait = G.day + 2; RT.lock = false; return; }
  RT.lock = false; if (G.ride) dismount(true);
  await goPlace('song', 300, 100, 2, 30, 'Theo Châu về nhà ông bà Năm…'); RT.lock = true;
  await playCut({ map: 'song', inPlace: true, bars: true, title: 'Chương 4 · Một ngày làm nông dân', hide: stHide('chau'),
    actors: [stA('chau', 322, 100, 1), { look: 'ongNam', x: 350, y: 86, dir: 1 }, { look: 'baNam', x: 366, y: 94, dir: 1 }],
    steps: stL([[2, 'Hai đứa ra cho gà ăn rồi câu mấy con cá về nấu canh chua nhé!'], 'Gà… con gà nó nhìn tớ kìa! Á Á Á!', { move: [0, 270, 160, 600] }, { wait: 300 }, '…Tớ ngã xuống ao rồi. Ướt hết rồi.', { wait: 600 }, 'Haha… hahaha! Trời ơi, nhìn tớ kìa!', '@Lần đầu tớ thấy cậu cười thật đấy.', [2, 'Châu nó cười rồi kìa ông ơi.'], [1, 'Ừ. Nào, ra câu cá với ông.']]) });
  const ok = await stQuiz('chau', 'Câu cá với ông Năm', [['Phao nhấp nháy… Giật lúc nào?', ['Phao chìm hẳn xuống', 'Phao vừa rung nhẹ', 'Chưa có gì đã giật']], ['Cá kéo căng dây!', ['Giữ chặt cần, kéo từ từ', 'Giật thật mạnh một phát', 'Thả tay ra']], ['Cá lên gần bờ.', ['Đưa vợt xuống hớt cá', 'Kéo thẳng cá lên bờ', 'Gọi Châu ra bắt bằng tay']]]);
  await stAsk('chau', `“Được ${ok} con cá! Tối nay bà nấu canh chua, cậu ở lại ăn nhé.”`, ['Ừ!']);
  stSet('chau', 'farm_day'); stTr('chau', 10); addFriend('chau', 6); addStat('nongsan', 2 + ok); useStam(8, true); advanceTime(120);
  stDone('chau'); UI.toast('Mở khoá: mỗi tuần nhận rau nhà ông bà Năm qua Châu (nguyên liệu miễn phí).', 'good');
}
async function chC5() {
  RT.lock = true;
  const c = await stAsk('chau', '“Tớ đang nghĩ… hay bỏ ảnh cũ đi, quay video thật về cuộc sống ở đây?”', ['Quay đi! Nấu cơm với bà, câu cá với ông, chợ Bờ Đông…', 'Ảnh cũ đẹp hơn mà']);
  if (c !== 0) { stS('chau').wait = G.day + 4; RT.lock = false; return stAsk('chau', '“…Ừ, chắc vậy.”', ['…']); }
  await stCut('chau', 'Chương 5 · Kênh “Gái phố về quê”', ['Xin chào, đây là kênh “Gái phố về quê”! Hôm nay tớ học nấu canh chua với bà.', { wait: 600 }, 'Ơ… video đầu tiên hai trăm nghìn lượt xem?! Nhiều hơn mọi ảnh cũ cộng lại!', '@Vì nó là cậu thật mà.']);
  stSet('chau', 'real_vlog'); stTr('chau', 10); addFriend('chau', 6);
  stDone('chau'); UI.toast('Mở khoá: mỗi tuần quay video cùng Châu (tiền tiêu vặt, bạn bè trong trường quý hơn).', 'good');
}
async function chC6() {
  RT.lock = true;
  await stAsk('chau', '“Mẹ tớ về đón tớ lên thành phố học lớp 12. Sáng mai 8 giờ ở ga Hoa Phượng… Cậu ra được không?”', ['Tớ sẽ ra']);
  stS('chau').inv = { kind: 'leave', day: G.day + 1, from: 480, to: 660, map: 'ga' };
  RT.lock = false;
}
async function chLeave() {
  RT.lock = true;
  const S = stS('chau'), stay = S.tr >= 65 && stF('chau', 'farm_day') && stF('chau', 'real_vlog');
  await playCut({ map: 'ga', inPlace: true, bars: true, title: 'Chương 6 · Mẹ đến đón', hide: stHide('chau'), props: [chSuitcase(G.x + 34, G.y - 10)],
    actors: [stA('chau', G.x + 20, G.y, 1), { look: 'chauMom', x: G.x + 52, y: G.y - 4, dir: 1 }],
    steps: stL([[1, 'Châu, lên xe thôi con. Mẹ lo xong hết rồi, lớp 12 con học lại trường cũ.'], { wait: 1200 }].concat(stay
      ? ['Mẹ ơi… con muốn ở lại. Con có ông bà, có kênh video, có bạn ở đây.', [1, '…Con chắc chứ?'], 'Con chắc. Lần này con tự chọn.', [1, 'Ừ. Mẹ sẽ về thăm con thường xuyên hơn. Mẹ hứa thật.']]
      : ['Con đi, mẹ ạ. Nhưng con sẽ về. Ở đây có một chỗ để con về.', { fn: sc => { sc.actors[0].dir = 2; } }, 'Đừng quên tớ đấy. Tớ sẽ đăng video từ thành phố, nhớ xem nha.'])) });
  stSet('chau', stay ? 'chau_stayed' : 'chose'); stTr('chau', 10); addFriend('chau', 6); advanceTime(30);
  stDone('chau');
}

/* ---------- điều kiện mở từng chương khi gặp bạn ---------- */
const anyW = () => true;
// chỗ để các đợt sau cắm thêm: việc hằng tuần (ST_OPTS / ST_DO), lời hẹn tới nơi (ST_INV), lỡ hẹn (ST_MISS), mỗi ngày (ST_DAY), mỗi nhịp (ST_TICK)
const ST_OPTS = [], ST_DO = {}, ST_INV = {}, ST_MISS = {}, ST_DAY = [], ST_TICK = [];
const ST_CH = {
  khoa: [{ h: 0, ok: sch, run: kietC1 }, { h: 1, from: [10, 0], day: 3, ok: sch, run: kietC2 }, { h: 2, from: [10, 1], ok: anyW, run: kietC3 },
    null, { h: 4, tr: 30, from: [10, 3], ok: anyW, run: kietC5 }, { h: 5, tr: 45, from: [11, 1], ok: sch, run: kietC6 }],
  kimngan: [{ h: 0, day: 1, ok: sch, run: knC1 }, { h: 1, from: [10, 0], ok: w => w === 'market', run: knC2 }, { h: 2, from: [10, 1], ok: anyW, run: knC3 },
    { h: 3, from: [10, 2], ok: sch, run: knC4 }, { h: 4, tr: 30, from: [11, 0], ok: anyW, run: knC5 }, { h: 5, tr: 45, from: [11, 2], ok: anyW, run: knC6 }],
  phuc: [{ h: 0, day: 1, ok: sch, run: phC1 }, { h: 1, from: [10, 0], day: 5, ok: anyW, run: phC2 },
    { h: 2, from: [10, 1], ok: () => cal(G.day).season !== 1 || cal(G.day).dos >= FRIENDS.phuc.bday[1] ? G.time < 1080 : false, run: phC3 },
    { h: 3, from: [10, 2], ok: () => freeTime() && inWin(G.time, 360, 1000) && !tetTime(), run: phC4 }, null, { h: 5, tr: 45, from: [11, 1], ok: w => w === 'market', run: phC6 }],
  chau: [{ h: 0, from: [10, 2], ok: w => w === 'station', run: chC1 }, { h: 1, from: [10, 2], ok: sch, run: chC2 }, { h: 2, from: [10, 3], ok: anyW, run: chC3 },
    { h: 3, from: [10, 3], ok: () => freeTime() && G.time < 900, run: chC4 }, { h: 4, tr: 30, from: [11, 0], ok: anyW, run: chC5 }, { h: 5, from: [11, 3], ok: anyW, run: chC6 }],
};
async function stTalkHook(fid, where) {
  const D = ST_CH[fid]; if (!D || RT.lock) return false;
  const S = stS(fid), C = D[S.ch];
  if (!C || S.inv || S.f.gone || (S.wait && G.day < S.wait)) return false;
  if (hearts(fid) < C.h || S.tr < (C.tr || 0) || (C.from && !stFrom(...C.from)) || G.day < (C.day || 0) || !C.ok(where)) return false;
  if (fid === 'chau' && S.ch >= 1 && !stHere('chau') && where !== 'tea') return false;
  await C.run(where); return true;
}

/* ---------- nói chuyện, việc làm cùng nhau hằng tuần ---------- */
function stChat(fid) { const D = ST[fid]; if (D) stAsk(fid, pick(D.talk[Math.min(5, hearts(fid))]), ['…']); }
function stTalkOpts(fid, add, where) {
  const S = G.st && G.st[fid]; if (!S) return;
  if (fid === 'khoa' && S.f.demo && !stWk('khoa', 'bug')) add('st_bug', 'Tìm bug cho game của Kiệt (mỗi tuần)');
  if (fid === 'kimngan' && S.f.tutor_audio && !stWk('kimngan', 'tutor')) add('st_tutor', 'Kèm bài cho Kim Ngân — dạy một, học hai (mỗi tuần)');
  if (fid === 'kimngan' && hearts(fid) >= 2 && !G.daily.knMem) add('st_mem', 'Hỏi Kim Ngân: một bạn thích quà gì?');
  if (fid === 'phuc' && G.grade === 10 && !S.f.broke && cal(G.day).dow === 4 && S.ch >= 1 && !stWk('phuc', 'tea')) add('st_tea', 'Nhận ly trà sữa Phúc bao (thứ sáu)');
  if (fid === 'phuc' && hearts(fid) >= 2 && !stWk('phuc', 'eng')) add('st_eng', 'Nhờ Phúc kèm tiếng Anh (mỗi tuần)');
  if (fid === 'phuc' && S.f.online_stall && !stWk('phuc', 'stall')) add('st_stall', 'Làm gian hàng online cùng Phúc và Quang (mỗi tuần)');
  if (fid === 'chau' && S.f.farm_day && !stWk('chau', 'veg')) add('st_veg', 'Nhận rau nhà ông bà Năm (mỗi tuần)');
  if (fid === 'chau' && S.f.real_vlog && !stWk('chau', 'vlog')) add('st_vlog', 'Quay video cùng Châu (mỗi tuần)');
  for (const fn of ST_OPTS) fn(fid, add, where, S);
}
async function stTalkDo(fid, c) {
  if (!c || !c.startsWith('st_')) return false;
  if (ST_DO[c]) await ST_DO[c](fid);
  else if (c === 'st_bug') {
    stWkSet('khoa', 'bug');
    const ok = await stQuiz('khoa', 'Tìm bug — bản cập nhật tuần này', KIET_BUGS.slice().sort(() => Math.random() - 0.5).slice(0, 2));
    const pay = 5000 + ok * 5000; addMoney(pay); addStat('toan', 1 + ok); addFriend('khoa', 2);
    UI.toast(`Tìm được ${ok}/2 lỗi · Kiệt “trả công” ${fmtMoney(pay)} · +${1 + ok} Toán.`, 'good');
  } else if (c === 'st_tutor') {
    const subs = BOOK_SUBJ.filter(s => !SUBJ[s].nograde && !SUBJ[s].outdoor);
    const k = await UI.ask('Kèm bài cho Kim Ngân', '<p>“Hôm nay học môn gì? Cậu đọc to giúp tớ nha.”</p><p class="dim">60 phút · Kim Ngân +thân thiết · bạn cũng được cộng điểm môn đó.</p>', subs.map(s => SUBJ[s].name).concat('Thôi'), { grid: true, who: stWho('kimngan') });
    if (k < 0 || k >= subs.length) return true;
    stWkSet('kimngan', 'tutor');
    await activity(`Kèm ${SUBJ[subs[k]].name} cho Kim Ngân…`, 60, () => { useStam(6); addStat(subs[k], 3); addFriend('kimngan', 3); });
  } else if (c === 'st_mem') {
    const ids = Object.keys(FRIENDS).filter(f => f !== 'kimngan' && GIFT_TASTE[f]);
    const k = await pickPerson('Hỏi Kim Ngân', '<p>“Tớ nhớ hết sở thích mọi người đó! Cậu muốn hỏi ai?”</p>', ids.map(f => ({ look: f, name: FRIENDS[f].name })), 'Thôi');
    if (k < 0) return true;
    G.daily.knMem = true;
    const f = ids[k], like = pick(GIFT_TASTE[f].love);
    await stAsk('kimngan', `“${FRIENDS[f].name} hả? Bạn ấy mê <b>${giftLabel(like)}</b> lắm. Tặng cái đó là bạn ấy cười tít mắt luôn!”`, ['Cảm ơn nhé!']);
  } else if (c === 'st_tea') {
    stWkSet('phuc', 'tea'); gAdd('trasua'); addFriend('phuc', 1, true); UI.toast('Phúc đưa bạn một ly trà sữa Mây size lớn (đã bỏ vào túi).', 'good');
  } else if (c === 'st_eng') {
    stWkSet('phuc', 'eng');
    await activity('Phúc kèm tiếng Anh cho bạn…', 30, () => { addStat('anh', 3); addFriend('phuc', 2); });
  } else if (c === 'st_stall') {
    stWkSet('phuc', 'stall');
    await activity('Chụp ảnh, viết mô tả, chốt đơn cho gian hàng online…', 90, () => { useStam(6); addWage('Gian hàng online cùng Phúc và Quang', 40000); addStat('buonban', 3); addFriend('phuc', 2); addFriend('quang', 1, true); });
  } else if (c === 'st_veg') {
    stWkSet('chau', 'veg'); gAdd('c_cachua', 2); gAdd('c_ot', 1); addFriend('chau', 1, true);
    UI.toast('Châu đưa bạn túi rau bà Năm gửi: 2 quả cà chua, 1 nắm ớt.', 'good');
  } else if (c === 'st_vlog') {
    stWkSet('chau', 'vlog');
    await activity('Quay video “Gái phố về quê” cùng Châu…', 60, () => { useStam(5); addMoney(20000); addFriend('chau', 3); for (const f in FRIENDS) if (f !== 'chau') addFriend(f, 1, true); });
  }
  return true;
}

/* ---------- hằng ngày: mở chương theo thời gian, nhắn tin chủ động, các bước ngoặt của thế giới ---------- */
function stNewDay() {
  const c = cal(G.day), push = t => { if (RT.morning) RT.morning.push(t); };
  // Châu tới vào mùa Xuân lớp 10: lạc ở ga 3 hôm đầu; không gặp thì cô Hằng tự giới thiệu bạn mới
  const C = stS('chau');
  if (C.arr === undefined && stFrom(10, 2)) { C.arr = G.day; push('Nghe đồn ở ga Hoa Phượng có một bạn gái kéo vali hồng, đeo kính râm, có vẻ lạc đường…'); }
  if (C.ch === 0 && C.arr !== undefined && G.day > C.arr + 2) { C.ch = 1; C.inDay = G.day - 1; push('Lớp có bạn mới chuyển từ Sài Gòn về: Tạ Bảo Châu, ngồi cạnh Vy.'); }
  // Kiệt: nhận giấy mời phụ huynh mà chưa kịp thi lại → ở lại lớp
  const K = stS('khoa');
  if (G.grade >= 11 && K.ch === 4 && !K.f.gone) { K.f.gone = G.day + 1; push('Kiệt không qua được kỳ thi lại, phải ở lại lớp 10. Bàn bên trái của bạn trống trơn.'); }
  // Kim Ngân: đến giữa lớp 11 mà chưa có kết quả đánh giá → bố cho nghỉ học
  const N = stS('kimngan');
  if (stFrom(11, 2) && N.ch < 5 && !N.f.gone) { N.f.gone = G.day + 1; push('Kim Ngân nghỉ học rồi, ở nhà phụ mẹ bán bún riêu. Sáng sớm ra chợ Bờ Đông vẫn gặp cậu ấy.'); }
  // Phúc: giữa mùa Thu lớp 11 nhà phá sản
  const P = stS('phuc');
  if (stFrom(11, 0) && (G.grade > 11 || c.season > 0 || c.dos >= 10) && !P.f.broke) { P.f.broke = G.day + 1; if (P.ch !== 4) push('Báo đăng: chuỗi siêu thị Thành Phát (nhà Phúc) vỡ nợ, nhà bị niêm phong.'); }
  if (stFrom(11, 1) && P.ch < 5 && !P.f.gone) { P.f.gone = G.day + 1; push('Phúc nghỉ học sau khi gia đình phá sản. Không ai biết cậu ấy đi đâu.'); }
  if (G.grade >= 12 && P.ch === 5 && !P.f.gone) { P.f.gone = G.day + 1; push('Phúc chuyển trường theo gia đình. Cậu ấy nhắn sẽ vẫn giữ liên lạc.'); }
  // Châu: sang lớp 12 mà không tự chọn ở lại thì đã lên thành phố
  if (G.grade >= 12 && C.ch >= 1 && !C.f.chau_stayed && !C.f.gone) { C.f.gone = G.day + 1; push(C.ch >= 6 ? 'Châu đã lên thành phố học lớp 12. Chỗ cạnh Vy trống trơn, nhưng tối nào cũng có video mới.' : 'Châu đã theo mẹ lên thành phố, chỗ cạnh Vy trống trơn.'); }
  // lời hẹn đã lỡ
  for (const fid in ST) {
    const S = stS(fid); if (!S.inv || S.inv.day >= G.day) continue;
    const k = S.inv.kind; S.inv = null; stTr(fid, -10);
    const say = t => { if (hasNum(fid)) inbox(fid, t); };
    if (k === 'net') { delete S.skipNet; say('Tớ chờ cậu cả buổi ở tiệm net… Thôi, không sao.'); S.ch = 2; addMemo('scene', 'st_khoa_2'); }
    if (k === 'party') { say('Tiệc tan rồi. Cũng chẳng sao, tớ quen rồi.'); S.ch = 3; addMemo('scene', 'st_phuc_3'); }
    if (k === 'leave') { say('Tớ đi rồi. Đứng ở ga mãi không thấy cậu…'); S.f.alone = G.day + 1; S.ch = 6; addMemo('scene', 'st_chau_6'); }
    if (ST_MISS[k]) ST_MISS[k](S, say);
  }
  // Kiệt cài ứng dụng nhắc sinh nhật (từ chương 3)
  if (K.f.demo) { const tm = Object.keys(FRIENDS).filter(f => isDate(FRIENDS[f].bday, G.day + 1)); if (tm.length) push(`Ứng dụng của Kiệt nhắc: mai là sinh nhật ${tm.map(f => FRIENDS[f].name).join(', ')}.`); }
  // bạn chủ động nhắn tin từ 3 tim (5 tim nhắn nhiều hơn) — mỗi ngày tối đa một người
  const who = Object.keys(ST).filter(f => hasNum(f) && hearts(f) >= 3 && !grudge(f) && Math.random() < (hearts(f) >= 5 ? 0.3 : 0.15));
  if (who.length) { const f = pick(who); inbox(f, pick(ST[f].msg[Math.min(5, hearts(f))])); }
  hangNewDay(push); thinNewDay(push);
  for (const fn of ST_DAY) fn(push);
}
function stTick() {
  if (!G || !G.st || RT.lock || RT.scene || UI.isOpen()) return false;
  for (const fid in ST) {
    const S = G.st[fid], I = S && S.inv; if (!I || I.day !== G.day || G.map !== I.map || !inWin(G.time, I.from, I.to)) continue;
    if (I.x !== undefined && Math.hypot(G.x - I.x, G.y - I.y) > 70) continue;
    S.inv = null; RT.lock = true;
    (ST_INV[I.kind] || { net: kietNet, party: phParty, leave: chLeave }[I.kind])(I);
    return true;
  }
  const P = G.st.phuc; if (P && P.ch === 4 && P.f.broke) { RT.lock = true; phBroke(); return true; }   // chương 5 đến bằng bản tin, không cần gặp
  // Kiệt nhắn tin lúc tối khi trượt 3 môn (chương 4) — cần có số điện thoại của Kiệt
  const K = G.st.khoa;
  if (K && K.ch === 3 && hearts('khoa') >= 3 && stFrom(10, 2) && hasNum('khoa') && inWin(G.time, 1110, 1190) && G.map !== 'song' && !(K.wait && G.day < K.wait)) { RT.lock = true; kietC4(); return true; }
  for (const fn of ST_TICK) if (fn()) return true;
  return hangTick();
}

/* ---------- chương 7: tốt nghiệp ---------- */
function stEnding(fid) {
  const S = stS(fid); if (!S.ch) return null;
  const full = ST[fid].full || 6, midOk = ST[fid].mid || 4;      // A: xong 6 chương + Tin tưởng ≥ 60 · B: qua mốc giữa tuyến
  if (S.f.gone && fid !== 'chau') return 'C';
  if (S.ch >= full && S.tr >= 60 && !S.f.alone) return 'A';
  if (S.ch >= midOk) return 'B';
  return 'C';
}
async function stGraduation() {
  for (const fid in ST) {
    const e = stEnding(fid); if (!e) continue;
    const S = stS(fid), [name, txt0, note] = ST[fid].end[e];
    const txt = typeof txt0 === 'function' ? txt0(S) : txt0 || (S.f.chau_stayed ? 'Châu ở lại, tốt nghiệp cùng lớp. Kênh video của cô thành nơi giới thiệu rau, cá nhà ông bà Năm, và hai bạn vẫn là bạn thân.' : 'Châu chọn lên thành phố, nhưng hôm nay cô về dự lễ tốt nghiệp của bạn bằng chuyến xe khách đêm, xuống đúng bến xe hôm đầu. Hai bạn vẫn là bạn thân.');
    S.end = e; S.note = note;
    await UI.ask(`Chương 7 · ${ST[fid].titles[6]} — ${name}`, `<p>${txt}</p><p class="dim">Kết thúc ${e} tuyến ${FRIENDS[fid].name}.</p>`, ['…'], { who: { look: fid, outfit: 'cas_' + fid } });
    if (e === 'A') { S.ch = 7; addMemo('scene', `st_${fid}_7`); }
  }
  const T = stS('thin'); if (T.f.saved) { addMemo('scene', 'st_thin_3'); await UI.ask('Phượng nở mùa tốt nghiệp', '<p>Cây phượng cổ giữa sân — cây bác Thìn trồng ngày đầu đi làm, cây cả nhóm từng vận động giữ lại — nở đỏ rực đúng ngày tốt nghiệp.</p>', ['…'], { who: { look: 'guard' } }); }
}

/* ============================== CÔ HẰNG (chủ nhiệm) ============================== */
const HANG_ESSAY = { khoa: 'cậu bạn cùng bàn ngủ gật suốt tiết nhưng tự viết được cả một trò chơi. Nhờ cậu ấy, em hiểu ai cũng có một thứ mình giỏi.', kimngan: 'cô bạn cười to nhất lớp và học bằng đôi tai. Nhờ bạn ấy, em học được kiên nhẫn và lắng nghe.', phuc: 'cậu bạn từng có tất cả rồi mất tất cả, mà vẫn đứng dậy bán từng mớ rau ở chợ.', chau: 'cô bạn đếm từng ngày để rời đi, rồi tự chọn nơi mình thuộc về.', vy: 'cô bạn hoàn hảo đến mệt mỏi, người dạy em rằng không cần hoàn hảo mới đáng được yêu thương.' };
function hangNewDay(push) {
  const H = stS('hang');
  if (hangLeave() && !H.f.leave) { H.f.leave = G.day + 1; push('Cô Hằng nghỉ sinh em bé từ học kỳ 2. Thầy dạy thay rất khó tính — cả lớp mong cô sớm quay lại.'); }
  if (G.grade >= 12 && H.f.leave && !H.f.back) { H.f.back = G.day + 1; push('Cô Hằng đã đi dạy lại, sẽ cùng lớp mình đi đến ngày tốt nghiệp!'); }
}
// trong lớp, ngoài giờ cắt cảnh: cô Hằng nhờ việc / cả lớp cử đi thăm cô / bài văn cuối cùng
function hangTick() {
  if (G.map !== 'class' || !schoolToday() || classSeated()) return false;
  const H = stS('hang');
  if (H.ch === 0 && G.grade === 10 && G.day >= 3) { RT.lock = true; hangStep1(); return true; }
  if (H.ch === 1 && hangLeave() && !H.f.asked) { H.f.asked = G.day + 1; RT.lock = true; hangStep2(); return true; }
  if (H.ch >= 1 && stFrom(12, 2) && !H.f.essay) { RT.lock = true; hangStep3(); return true; }
  return false;
}
async function hangStep1() {
  const c = await UI.ask('Cô Hằng', '<p>“Em ở lại giúp cô kiểm tra sổ đầu bài tuần này nhé. Cô để ý thấy em làm việc cẩn thận.”</p>', ['Dạ, em nhận ạ', 'Dạ, em bận ạ'], { who: { look: 'teacherA' } });
  const H = stS('hang'); H.ch = 1;
  if (c === 0) { addTeacher(4, 'hanh'); addConduct(0.25, 'giúp cô chủ nhiệm kiểm tra sổ đầu bài'); advanceTime(15); addMemo('scene', 'st_hang_1'); }
  RT.lock = false; UI.hud();
}
async function hangStep2() {
  const c = await UI.ask('Thăm cô Hằng', '<p>Cả lớp góp tiền mua quà thăm cô Hằng nghỉ sinh. Lớp trưởng Quang đề cử bạn làm đại diện mang quà đến nhà cô.</p>', ['Dạ, em đi', 'Để bạn khác đi'], { who: { look: 'c1' } });
  const H = stS('hang'); H.ch = 2;
  if (c === 0) {
    RT.lock = false; if (G.ride) dismount(true);
    await goPlace('town', 610, 152, 3, 20, 'Mang quà của lớp đến nhà cô Hằng…'); RT.lock = true;
    await playCut({ map: 'town', inPlace: true, bars: true, title: 'Cô Hằng · Đại diện lớp đi thăm cô', actors: [{ look: 'teacherA', outfit: 'noapron', x: 632, y: 148, dir: 1 }],
      steps: stL(['Các em còn nhớ cô à? Cô cảm ơn cả lớp nhiều lắm.', 'Thầy dạy thay khó tính lắm hả? Ráng chịu khó nhé, năm sau cô về dạy các em tới lúc tốt nghiệp.', '@Cả lớp mong cô về lắm ạ!']) });
    addTeacher(8, 'hanh'); addMemo('scene', 'st_hang_2'); advanceTime(30);
  }
  RT.lock = false; UI.hud();
}
async function hangStep3() {
  const H = stS('hang'); H.f.essay = G.day + 1; H.ch = 3;
  const cand = Object.keys(ST).filter(f => stS(f).ch >= 1).map(f => [f, stS(f).tr]);
  if (G.vy && G.vy.ch >= 1) cand.push(['vy', G.vy.trust || 0]);
  const best = cand.sort((a, b) => b[1] - a[1])[0], nm = best ? FRIENDS[best[0]].name : '', line = best ? HANG_ESSAY[best[0]] : '';
  await UI.ask('Bài văn cuối cùng', `<p>Cô Hằng ra đề: <b>“Người bạn đã thay đổi em”</b>.</p>${best ? `<p>Bạn viết về <b>${nm}</b> — ${line}</p>` : '<p>Bạn viết về bố mẹ — những người bạn đầu tiên của mình.</p>'}<p class="dim">Lời phê của cô Hằng (dài gần kín trang): “Bài viết chân thành. Cô mừng vì ba năm qua em đã có một người bạn như thế.”</p>`, ['…'], { who: { look: 'teacherA' } });
  addStat('van', 3); addTeacher(4, 'hanh', true); addMemo('scene', 'st_hang_3');
  RT.lock = false; UI.hud();
}

/* ============================== BÁC THÌN (bảo vệ) ============================== */
const THIN_TALES = ['Bác làm bảo vệ ở đây ba mươi năm rồi. Cây phượng giữa sân là bác trồng ngày đầu đi làm đấy, hồi ấy nó bé tí bằng cái chổi.',
  'Con mèo vàng hay nằm ở chòi này tên Đại Ca. Có hôm nó lạc ra tận phố, một cô bé lớp 10 bế về trả bác, mặt lạnh tanh mà tay ôm mèo nhẹ lắm.',
  'Thầy Nghiêm giám thị ấy hả? Hồi xưa thầy cũng là học sinh cá biệt trường này đấy. May có một thầy giáo không bỏ rơi. Ảnh kỷ yếu cũ trong thư viện còn đấy.',
  'Chị Mây tiệm trà sữa là cựu học sinh khoá bác nhớ nhất: thi đỗ đại học trên thành phố mà bỏ ngang về mở tiệm.',
  'Thằng Kiệt lớp cháu hay lẻn ra tiệm net anh Phát. Bác thấy hết, nhưng bác thấy nó toàn ngồi gõ chữ chứ có chơi gì đâu.',
  'Ngày xưa có cậu học trò cứ đứng ở cổng sau trường đến tối mịt, người ta đồn là đầu gấu. Hoá ra cậu ấy đợi đón em đi học về.',
  'Cái ghế đá cạnh căn tin ấy, khoá nào cũng có đôi ngồi đó tỏ tình. Bác giả vờ không thấy thôi.'];
const thinPassKey = () => Math.floor(G.day / 30);
// đi học muộn: bác Thìn mở cổng cho, không ghi tên (mỗi tháng một lần, từ khi đã ngồi uống trà với bác)
function thinLatePass() {
  const T = G.st && G.st.thin; if (!T || T.ch < 1 || T.pass === thinPassKey()) return false;
  T.pass = thinPassKey(); UI.toast('Bác Thìn hé cổng cho bạn vào: “Lần này thôi đấy nhé, bác không ghi tên.” (không bị trừ hạnh kiểm)', 'good'); return true;
}
function thinNewDay(push) {
  const T = stS('thin'), c = cal(G.day);
  if (stFrom(11, 0) && (G.grade > 11 || c.season > 0 || c.dos >= 20) && !T.f.storm) { T.f.storm = G.day + 1; push('Đêm qua bão to, nhánh lớn nhất của cây phượng cổ giữa sân trường bị gãy. Nghe nói trường định chặt cây… Bác Thìn buồn lắm.'); }
  if (G.grade >= 12 && T.f.storm && !T.f.saved && !T.f.cut) { T.f.cut = G.day + 1; push('Cây phượng cổ giữa sân trường đã bị chặt. Mấy hôm nay bác Thìn ít nói hẳn.'); }
}
const thinTeaOk = () => (!schoolToday() || G.time >= schoolEndT()) && G.time < 1200 && !G.daily.thinTea;
ACT.guard = (base => async () => {
  meetSoc('baove');
  const T = stS('thin'), opts = ['Chào bác'], ids = ['hi'];
  if (thinTeaOk()) { opts.push('Ngồi uống trà nghe bác kể chuyện'); ids.push('tea'); }
  if (T.ch >= 1 && !G.owned.o && !G.daily.umb && wxToday().win) { opts.push('Mượn bác cái ô (hôm nay có mưa)'); ids.push('umb'); }
  if (T.f.storm && !T.f.saved && !T.f.cut) { opts.push('Hỏi bác về cây phượng cổ'); ids.push('tree'); }
  const c = ids.length === 1 ? 'hi' : ids[await UI.ask('Bác Thìn', '<p>“Cháu cần gì nào?”</p>', opts.concat('Thôi'), { who: { look: 'guard' } })];
  if (c === 'hi') return base();
  if (c === 'tea') {
    G.daily.thinTea = true;
    await activity('Ngồi uống chén trà ở chòi bảo vệ…', 20, () => { G.soc.baove = clamp((G.soc.baove || 0) + 4, 0, 100); });
    const t = THIN_TALES[(T.n || 0) % THIN_TALES.length]; T.n = (T.n || 0) + 1;
    await UI.ask('Bác Thìn kể chuyện', `<p>“${t}”</p>`, ['Hay quá bác ạ'], { who: { look: 'guard' } });
    if (T.ch === 0) { T.ch = 1; addMemo('scene', 'st_thin_1'); UI.toast('Bác Thìn quý bạn: đi học muộn bác mở cổng giúp (mỗi tháng một lần), ngày mưa cho mượn ô.', 'good'); }
  }
  if (c === 'umb') { G.daily.umb = true; UI.toast('Bác Thìn cho mượn cái ô cũ: hôm nay đi mưa không bị ướt.', 'good'); }
  if (c === 'tree') return thinTree();
})(ACT.guard);
async function thinTree() {
  // Ngọc kiểm tra rễ, Linh viết bài kêu gọi, Lam vẽ tranh cổ động — nếu đã thân; thiếu ai thì bạn thân nhất khác vào thay
  const ok = f => hearts(f) >= 3 && !grudge(f) && stHere(f), rest = Object.keys(FRIENDS).filter(f => ok(f) && !['ngoc', 'linh', 'lam'].includes(f)).sort((a, b) => (G.friends[b] || 0) - (G.friends[a] || 0));
  const pals = ['ngoc', 'linh', 'lam'].map(f => (ok(f) ? f : rest.shift())).filter(Boolean);
  if (pals.length < 3) return UI.ask('Bác Thìn', `<p>“Cây này bác trồng ngày đầu đi làm, ba mươi năm rồi… Một mình bác nói thì trường không nghe đâu cháu ạ.”</p><p class="dim">Rủ ít nhất 3 người bạn thân (từ 3♥) cùng vận động giữ cây — hiện có ${pals.length}. Hạn: trước khi lên lớp 12.</p>`, ['Cháu sẽ rủ thêm bạn'], { who: { look: 'guard' } });
  RT.lock = true;
  await playCut({ map: 'school', me: [300, 236, 2], cam: { x: 330, y: 220 }, title: 'Bác Thìn · Giữ lại cây phượng', hide: ['guard'].concat(pals),
    actors: [{ look: 'guard', x: 324, y: 236, dir: 1 }].concat(pals.map((f, i) => stA(f, 296 + i * 22, 262, 3))),
    steps: stL(['Cây này bác trồng ngày đầu đi làm, ba mươi năm rồi…', [1, 'Bọn cháu hỏi cô dạy Sinh rồi: rễ cây vẫn khoẻ, chỉ cần cưa nhánh gãy và làm cột chống!'], [2, 'Bài kêu gọi dán lên bảng tin rồi, cả trường ký tên kín hai tờ giấy!'], [3, 'Tranh cổ động thì để tớ vẽ, treo ngay cổng trường.'], { wait: 600 }, 'Các cháu… cảm ơn các cháu. Mùa hè năm sau nó sẽ nở cho các cháu xem.']) });
  stSet('thin', 'saved'); stS('thin').ch = 2; addMemo('scene', 'st_thin_2'); for (const f of pals) addFriend(f, 4, true); G.soc.baove = clamp((G.soc.baove || 0) + 15, 0, 100);
  RT.lock = false; UI.hud(); UI.toast('Trường đồng ý giữ lại cây phượng cổ!', 'good');
}
ACT.teacher = (base => () => (G.st && stS('hang').ch === 0 && G.grade === 10 && G.day >= 3 && !RT.lock ? (RT.lock = true, hangStep1()) : base()))(ACT.teacher);
