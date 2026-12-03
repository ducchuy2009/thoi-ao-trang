'use strict';
/* ============================================================
 *  04zc. TUYẾN TRUYỆN — ĐỢT 3: ĐÀN ANH, ĐÀN CHỊ KHOÁ TRÊN (cùng khung 04za/04zb)
 *   Bảo 11A3 (lớp + sân trường) · Long 11C4 (nhà xe cổng sau, dáng 'hoang') · Thư 11A1 (mã 'ngan'; sáng sớm chạy ở sân vận động)
 *   Khoá trên ra trường ở lễ “Tiễn khóa trên” (ngày học cuối mùa Xuân năm thứ hai) → stHere = false (seniorGone, 04za), chỉ còn nhắn tin
 *  NPC: thầy Nghiêm (giám thị, G.st.nghiem) · thầy Hùng (thể dục, HLV bóng chuyền, G.st.hung) · bà Tư (sạp xôi, phố Bờ Đông)
 *       chú Hải (quán nước mía, sân vận động) · chú Sáu (tiệm sửa xe, phố Bờ Đông)
 * ============================================================ */
Object.assign(LOOKS, {
  baTu: { hair: '#d8d8d8', style: 'bun', shirt: '#8a5a3a', pants: '#3a3340', skin: '#c98a5a', eye: 'smile' },
  longMom: { hair: '#2a2230', style: 'bun', shirt: '#5f8fbf', pants: '#3a4a6b', skin: '#b9784e' },
  beMai: { hair: '#2a2230', style: 'twin', shirt: '#ffd36e', pants: '#d86a8a', skin: '#e3ae80', eye: 'big', band: '#ff8fb4' },
  chuSau: { hair: '#2c2733', style: 'buzz', shirt: '#4a5a6a', pants: '#2f3550', skin: '#a8693f', mustache: true, cap: '#d24a36' },
  chuHai: { hair: '#3a3340', style: 'short', shirt: '#d24a36', pants: '#2a3a6a', skin: '#b9784e', eye: 'smile' },
  coHong: { hair: '#5a3020', style: 'long', shirt: '#e8e0c8', pants: '#3a3340', skin: '#f4c49a', glasses: true },
});
Object.assign(PNAME, { baTu: 'Bà Tư', longMom: 'Cô Hiền', beMai: 'Bé Mai', chuSau: 'Chú Sáu', chuHai: 'Chú Hải', coHong: 'Cô Hồng' });
Object.assign(MSG_TAM, {
  bao: ['Cuối tuần có kèo gì chưa? Chưa thì để anh lo!', 'Bà anh hỏi sao lâu không thấy em ghé sạp xôi.'],
  long: ['Xe em có kêu lạ không. Kêu thì mang qua.', 'Bé Mai hôm nay đỡ hen rồi.'],
  ngan: ['Mai 6 giờ sân vận động. Nhóc đến không?', 'Đầu gối chị hôm nay ổn. Đừng lo.'],
});
Object.assign(MEMO_NOTES, {
  bao: 'Ngày sinh nhật của em anh ghi ở trang đầu rồi. Giờ ghi thêm ngày tốt nghiệp.',
  long: 'Trường này có một đứa không tin tin đồn. Anh nợ em cái bằng này.',
  ngan: 'Nhóc chạy chậm nhất đội nhưng chưa bao giờ bỏ cuộc. Chị học được cái đó từ nhóc.',
});
Object.assign(HANG_ESSAY, {
  bao: 'anh khoá trên lúc nào cũng cười, chỉ mong có người đến ăn lẩu cùng.',
  long: 'anh khoá trên bị cả trường đồn là đầu gấu, mà lại chia nửa hộp cơm cho chó hoang.',
  ngan: 'chị khoá trên dạy em rằng biết dừng lại cũng là một cách để không bỏ cuộc.',
});
Object.assign(ST_NPC, { bao: ['l11a3_bao'], long: ['lo_shed'], ngan: ['l11a1_ngan', 'th_run'] });

/* ---------- dữ liệu từng tuyến ---------- */
const ST3 = {
  bao: {
    titles: ['Hội chợ ném vòng', 'Bản đồ chỗ chơi bí mật', 'Tối thứ bảy không ai đến', 'Đêm văn nghệ 20/11', 'Bà nhập viện', 'Tiệc chia tay', 'Hẹn ở bãi sông'],
    talk: [['“Ném vòng đi em, ba lượt năm nghìn, gây quỹ Đoàn!”', '“Bảo Lầy đây! Có kèo gì vui không?”'],
      ['“Em biết quán chè hẻm 3 chưa? Chưa thì phí cả tuổi trẻ!”', '“Cả trường gọi anh là Bảo Lầy. Lầy mà có tâm nha.”'],
      ['“Bà anh bán xôi ba mươi năm rồi, ngon nhất phố Bờ Đông.”', '“Nhà đông người mới vui. Nhà anh thì… hơi rộng.”'],
      ['“Ban văn nghệ thiếu người, em vào giúp anh không?”', '“Bố mẹ anh bên Hàn, Tết mới gọi video. Quen rồi.”'],
      ['“Cảm ơn em hôm đó đã đến ăn lẩu.”', '“Có em là có kèo, có kèo là có Bảo!”'],
      ['“Anh ở lại tỉnh học Du lịch. Gần bà, gần em.”', '“Mỗi Tết, bãi sông nhé. Hứa rồi đấy.”']],
    msg: { 3: ['Ngủ chưa? Anh vừa nghĩ ra tiết mục mới!', 'Bà anh để phần xôi gấc cho em đó.'], 4: ['Đêm nay nhà im ghê, kể chuyện gì vui đi em.', 'Ban văn nghệ lại bỏ họp… thôi kệ.'], 5: ['Cuối tuần ra bãi sông không? Anh bao chè!', 'Em là đứa đầu tiên anh muốn khoe mọi chuyện.'] },
    end: {
      A: ['Hẹn ở bãi sông', 'Bảo học Cao đẳng Du lịch ngay trong tỉnh, cuối tuần vẫn về phụ bà Tư bán xôi. Tết nào hai anh em cũng gặp nhau ở bãi sông, đúng chỗ đầu tiên trên tấm bản đồ vẽ tay. Cuốn sổ sinh nhật của Bảo, trang đầu là ngày sinh nhật của bạn — giờ ghi thêm ngày tốt nghiệp.', 'Ngày sinh nhật của em anh ghi ở trang đầu rồi. Giờ ghi thêm ngày tốt nghiệp.'],
      B: ['Bảo lên thành phố', 'Bảo lên thành phố làm hướng dẫn viên du lịch. Thỉnh thoảng anh gửi ảnh những nơi mới, kèm một dòng: “Chỗ này chưa có trên bản đồ của anh đâu.”', 'Chỗ này đẹp lắm, khi nào em lên anh dẫn đi!'],
      C: ['Lời chúc trên trang Đoàn', 'Bảo ra trường lặng lẽ. Hôm bạn tốt nghiệp, trang Đoàn trường đăng một lời chúc ký tên “cựu trưởng ban văn nghệ”.', 'Chúc khoá em tốt nghiệp thật rực rỡ nhé.'],
    },
  },
  long: {
    titles: ['Cổng sau', 'Hộp cơm cho chó hoang', 'Vụ đánh nhau oan', 'Tiệm chú Sáu', 'Đêm bệnh viện', 'Hội đồng kỷ luật', 'Tấm bằng nghề'],
    talk: [['“…”', '“Tránh ra. Xe dắt qua.”'],
      ['“…Ừ.”', '“Đừng đứng đây lâu, người ta lại đồn.”'],
      ['“Con vàng hôm nay ăn hết rồi.”', '“Anh học lại một năm. Không phải vì đánh nhau.”'],
      ['“Xích lỏng thì siết, phanh mòn thì thay. Người cũng thế.”', '“Bé Mai thích vẽ. Vẽ anh xấu hoắc.”'],
      ['“…Cảm ơn hôm đó.”', '“Mai anh làm ca chiều ở tiệm. Rảnh thì qua.”'],
      ['“Anh sẽ có cái bằng. Hứa.”', '“Ai bắt nạt em thì bảo anh.”']],
    msg: { 3: ['Xe em có kêu lạ không. Kêu thì mang qua.', 'Hôm nay con vàng đẻ rồi. Bốn con.'], 4: ['Mẹ anh lại tăng ca.', 'Bé Mai ho cả đêm.'], 5: ['Mai qua tiệm. Anh chỉ cho cách vá săm.', '…Cảm ơn. Không có gì. Thế thôi.'] },
    end: {
      A: ['Tấm bằng nghề', 'Long tốt nghiệp, có bằng nghề sửa xe máy. Anh mở một tiệm nhỏ cạnh tiệm chú Sáu, hè đầu tiên chở mẹ và bé Mai đi biển. Hôm bạn tốt nghiệp, anh mặc chiếc áo khoác đen, đứng cuối sân vỗ tay to nhất.', 'Trường này có một đứa không tin tin đồn. Anh nợ em cái bằng này.'],
      B: ['Tin nhắn từ tiệm sửa xe', 'Long ra trường, làm thợ chính ở tiệm chú Sáu. Thỉnh thoảng anh nhắn: “Xe em kêu thì mang qua. Miễn phí.”', 'Xe em kêu thì mang qua. Miễn phí.'],
      C: ['Cảm ơn vì đã không tin tin đồn', 'Long bỏ học, theo chú Sáu làm thợ. Hôm bạn tốt nghiệp có một tin nhắn không tên: “Cảm ơn vì đã không tin tin đồn.”', 'Cảm ơn vì đã không tin tin đồn.'],
    },
  },
  ngan: {
    titles: ['5 giờ sáng', 'Thiếu một người', 'Đầu gối', 'Quán nước chú Hải', 'Tuyển đội trẻ tỉnh', 'Vật lý trị liệu', 'Trận cuối'],
    talk: [['“Nhóc lớp 10! Thở như kéo bễ thế kia à?”', '“Chị là Thư, đội trưởng bóng chuyền nữ.”'],
      ['“Sáng mai 6 giờ, sân vận động. Không đến là thua.”', '“Uống nước mía không? Chị bao.”'],
      ['“Bố chị từng đánh bóng chuyền cho đội tỉnh đấy.”', '“Em gái chị là Khuê, nhỏ hơn nhóc một tuổi, lì y chang chị.”'],
      ['“Chạy thêm vòng nữa! …Đùa thôi, nghỉ đi.”', '“Mẹ chị làm kế toán, muốn chị học kế toán. Chị thì muốn ở trên sân.”'],
      ['“Cảm ơn nhóc đã không coi chị là người sắt.”', '“Hôm nay đầu gối chị không đau. Vui ghê.”'],
      ['“Sau này chị làm huấn luyện viên, nhóc làm trợ lý nhé.”', '“Nhóc là đồng đội chạy sáng tốt nhất của chị.”']],
    msg: { 3: ['Dậy chưa nhóc? 5 giờ 45 rồi đó!', 'Hôm nay chị đập bóng được 20 quả liền.'], 4: ['Đầu gối chị hơi nhức… không sao đâu.', 'Bố chị lại kể chuyện hồi đánh cho đội tỉnh.'], 5: ['Nhóc là đồng đội tốt nhất của chị đó!', 'Sáng mai chạy không? Chị đợi ở cổng sân vận động.'] },
    end: {
      A: ['Trận cuối', 'Đầu gối Thư lành hẳn sau một năm tập vật lý trị liệu. Chị không thi đấu chuyên nghiệp nữa mà học Sư phạm Thể dục, về làm huấn luyện viên đội trẻ — đội đầu tiên chị dẫn có cả Khuê, em gái chị.', 'Nhóc chạy chậm nhất đội nhưng chưa bao giờ bỏ cuộc. Chị học được cái đó từ nhóc.'],
      B: ['Bảng tính và sân bóng', S => (S.f.hid ? 'Đầu gối Thư chấn thương nặng sau buổi thử việc đội trẻ tỉnh, chị phải bỏ bóng chuyền thi đấu. Chị học Kế toán như mẹ; sáng sáng vẫn ra sân vận động đi bộ, nhìn bọn nhỏ chạy.' : 'Thư học Kế toán như mẹ, cuối tuần vẫn ra sân vận động chạy bộ và đánh bóng chuyền phong trào.'), 'Sáng mai 6 giờ, sân vận động. Đừng ngủ nướng!'],
      C: ['Chấn thương', 'Đầu gối Thư chấn thương nặng. Chị bỏ bóng chuyền, ít ra sân vận động hẳn.', 'Nhóc nhớ giữ gìn sức khoẻ nha.'],
    },
  },
};
Object.assign(ST, ST3);
Object.assign(MEMO_SCENES, Object.fromEntries(Object.entries(ST3).flatMap(([id, D]) => D.titles.map((t, i) => [`st_${id}_${i + 1}`, { name: `${FRIENDS[id].name} · ${t}`, icon: ['sc_skip', 'sc_movie', 'm_cards', 'sc_hopph', 'b_hocba', 'sc_hsg', 'sc_totnghiep'][i], desc: `Chương ${i + 1} tuyến ${FRIENDS[id].name}: ${t}.` }]))));
Object.assign(MEMO_SCENES, {
  st_nghiem_1: { name: 'Thầy Nghiêm · Diêm Vương', icon: 'sc_skip', desc: 'Thầy giám thị “Diêm Vương” và tiếng còi khắp sân trường.' },
  st_nghiem_2: { name: 'Thầy Nghiêm · Tấm ảnh kỷ yếu', icon: 'sc_hopph', desc: 'Ba mươi năm trước, thầy Nghiêm từng là học sinh cá biệt.' },
  st_nghiem_3: { name: 'Thầy Nghiêm · Một cơ hội', icon: 'b_hocba', desc: 'Thầy Nghiêm đứng ra xin cho Long một cơ hội.' },
  st_hung_1: { name: 'Thầy Hùng · Thêm một vòng!', icon: 'sc_movie', desc: 'Thầy Hùng dạy thể dục: “Thêm một vòng!”' },
  st_hung_2: { name: 'Thầy Hùng · Đầu gối của Thư', icon: 'sc_hopph', desc: 'Thầy Hùng biết chuyện đầu gối của Thư và đưa chị đi khám.' },
  st_tien: { name: 'Lễ Tiễn khóa trên', icon: 'sc_totnghiep', desc: 'Ký áo, tặng hoa, tiễn các anh chị khoá trên ra trường.' },
});

/* ---------- chỗ đứng, tiện ích chung ---------- */
const nextSat = () => { let d = G.day + 1; while (cal(d).dow !== 5) d++; return d; };
const nextOff = () => { let d = G.day + 1; while (isSchoolDayRaw(d)) d++; return d; };
const hkPast = () => G.day > hkDayOf(cal(G.day).year);
const BT_XY = [200, 262], SAU_XY = [930, 262], HAI_XY = [530, 296];       // sạp xôi bà Tư, tiệm chú Sáu (phố Bờ Đông) · quán nước chú Hải (sân vận động)
ST_PLACE.long = () => schoolToday() && (yardTime() || afterSch(1080));     // Long đứng ở nhà xe cổng sau giờ ra chơi và sau giờ học
// gọi điện lúc tối (chương 5 của Bảo, Long): đủ điều kiện mở chương và có số thì tự gọi; chưa có số thì gặp mới kể
const stReady = (fid, n) => { const S = stS(fid), C = ST_CH[fid][n]; return S.ch === n && !S.inv && !S.f.gone && !(S.wait && G.day < S.wait) && hearts(fid) >= C.h && S.tr >= (C.tr || 0) && stFrom(...C.from) && stHere(fid); };
function buildStory3() {
  NPCS.push({ id: 'lo_shed', fid: 'long', name: 'Long', look: 'long', outfit: () => friendOutfit('long'), map: 'school', x: 508, y: 112, dir: 3,
    vis: () => stAt('long') && !sceneHides('lo_shed'), label: () => 'Long — đứng một mình ở nhà xe cổng sau', act: () => ACT.friend('long', 'school') });
  NPCS.push({ id: 'th_run', fid: 'ngan', name: 'Thư', look: 'ngan', outfit: () => 'cas_ngan', map: 'svd', x: 420, y: 330, dir: 1, wander: 40,
    vis: () => stF('ngan', 'run') && inWin(G.time, 360, 480) && !raining() && !tetTime() && !isComp('ngan') && !meetToday('ngan') && !stS('ngan').f.gone && !sceneHides('th_run'),
    label: () => 'Chị Thư — chạy bộ buổi sáng', act: () => ACT.friend('ngan', 'svd') });
  NPCS.push({ id: 'nghiem_y', name: 'Thầy Nghiêm', look: 'giamthi', map: 'school', x: 270, y: 150, dir: 0, wander: 24, vis: () => yardTime() && !sceneHides('nghiem_y'), label: () => 'Thầy Nghiêm — giám thị', act: () => nghiemAct() });
  NPCS.push({ id: 'hung_f', name: 'Thầy Hùng', look: 'teacherM', map: 'school', x: 610, y: 206, dir: 2, vis: () => afterSch(1080) && !sceneHides('hung_f'), label: () => 'Thầy Hùng — thể dục, HLV bóng chuyền', act: () => hungAct() });
  // phố Bờ Đông: sạp xôi bà Tư (buổi sáng), tiệm sửa xe chú Sáu
  const D = MAPS.dong, open = (a, b) => () => inWin(G.time, a, b) && !tetTime();
  addObj(D, { s: 'cart0', x: BT_XY[0] - 44, y: BT_XY[1] - 30, sol: [1, 22, 38, 18], label: () => 'Sạp xôi bà Tư', act: () => baTuAct() });
  NPCS.push({ id: 'ba_tu', name: 'Bà Tư', look: 'baTu', map: 'dong', x: BT_XY[0], y: BT_XY[1], dir: 0, vis: open(360, 600), label: () => 'Bà Tư — sạp xôi', act: () => baTuAct() });
  for (const [s2, a] of [['bike', SAU_XY[0] - 60], ['moto50', SAU_XY[0] + 24]]) addObj(D, { s: s2, x: a, y: SAU_XY[1] - 20, sol: [2, 12, SPR[s2].width - 4, 9] });
  NPCS.push({ id: 'chu_sau', name: 'Chú Sáu', look: 'chuSau', map: 'dong', x: SAU_XY[0], y: SAU_XY[1], dir: 0, vis: open(420, 1140), label: () => 'Chú Sáu — tiệm sửa xe', act: () => sauAct() });
  // sân vận động: quán nước mía chú Hải
  addObj(MAPS.svd, { s: 'cart0', x: HAI_XY[0] - 44, y: HAI_XY[1] - 30, sol: [1, 22, 38, 18], label: () => 'Quán nước mía chú Hải', act: () => haiAct() });
  NPCS.push({ id: 'chu_hai', name: 'Chú Hải', look: 'chuHai', map: 'svd', x: HAI_XY[0], y: HAI_XY[1], dir: 0, vis: open(360, 1200), label: () => 'Chú Hải — quán nước mía', act: () => haiAct() });
}

/* ============================== BẢO ============================== */
const BAO_RING = [['Lượt đầu: chai nước ngọt hàng trước, cổ chai to.', ['Ném nhẹ tay, vòng bay thấp và thẳng', 'Ném thật mạnh cho xa', 'Nhắm mắt ném bừa']],
  ['Lượt hai: con gấu bông ở hàng giữa.', ['Nghiêng người, xoay cổ tay cho vòng nằm ngang', 'Ném dựng đứng cái vòng', 'Ném hai vòng một lúc']],
  ['Lượt cuối: hộp quà to ở hàng sau cùng.', ['Hít một hơi, ném vồng lên cho vòng rơi xuống', 'Ném thẳng như phi tiêu', 'Nhờ Bảo ném hộ']]];
async function baoC1() {
  RT.lock = true;
  await stCutN('bao', [], ['Hội chợ gây quỹ của Đoàn đây! Ném vòng ba lượt, trúng là có quà!', '@Anh là…?', 'Trần Gia Bảo, 11A3, trưởng ban văn nghệ Đoàn. Cả trường gọi “Bảo Lầy”. Thử một lượt đi em, anh mời!']);
  const ok = await stQuiz('bao', 'Ném vòng ở hội chợ Đoàn', BAO_RING);
  if (ok >= 2) {
    await stAsk('bao', '“Trúng hai phát! Tay em có nghề đấy. Cho anh xin số, có kèo gì anh rủ nha!”', ['Dạ được ạ']);
    if (!hasNum('bao')) G.phone.contacts.push('bao');
    addFriend('bao', 6); stTr('bao', 5); UI.toast('Bảo đã lưu số của bạn (danh bạ, phím P).', 'good');
  } else { await stAsk('bao', '“Trượt hết à? Không sao, anh tặng em cây kẹo mút an ủi. Lần sau quay lại phục thù nhé!”', ['Hì, cảm ơn anh']); addFriend('bao', 3); }
  stDone('bao');
}
const baoC2 = () => stBeat('bao', ['Lên lớp 10 mà chưa biết chỗ nào chơi thì phí cả tuổi trẻ. Đây, bản đồ của anh!', '@(Tờ giấy vẽ tay: “Bãi sông lúc hoàng hôn” · “Quán chè hẻm 3” · “Đồi sim sau núi”.)', 'Ba chỗ này anh chưa chỉ cho ai đâu. Cuối tuần rảnh thì nhắn anh, anh dẫn đi.'],
  'Bảo nháy mắt, gấp tờ bản đồ nhét vào túi áo bạn.', [['Cuối tuần này đi luôn!', '“Chốt! Có kèo là có Bảo.”', 6, 5, 'map'], ['Em sợ bị mắng vì đi chơi', '“Đi đúng giờ, về đúng giờ thì ai mắng. Anh đưa em về trước tối.”', 3, 5, 'map']],
  { after: () => UI.toast('Mở khoá: ngày nghỉ đi “kèo” cùng Bảo (mỗi tuần, hồi thể lực).', 'good') });
async function baoC3() {
  RT.lock = true; const d = nextSat();
  await stAsk('bao', `“Tối thứ bảy (${dateLabel(d)}) nhà anh nấu lẩu, anh rủ cả ban văn nghệ rồi! Nhà anh ở phố Bờ Đông, ngay sau sạp xôi của bà. 18 giờ nhé!”`, ['Em sẽ đến']);
  stS('bao').inv = { kind: 'lau', day: d, from: 1080, to: 1200, map: 'dong', x: BT_XY[0], y: BT_XY[1] };
  RT.lock = false; UI.hud(); UI.toast(`Hẹn: lẩu nhà Bảo, ${dateLabel(d)} 18:00–20:00, phố Bờ Đông (chỗ sạp xôi bà Tư).`, 'info');
}
ST_INV.lau = async () => {
  await stCutN('bao', [{ look: 'baTu' }], ['…Em đến rồi à! Vào đi, vào đi!', '@(Nồi lẩu to, mười cái bát. Chỉ có Bảo, bà Tư, và bạn.)', 'Ờ… chắc tụi nó bận. Ban văn nghệ mà, ai cũng bận.', [1, 'Thằng Bảo rủ cả chục đứa. Năm nào cũng thế, rốt cuộc chỉ có bà với nó.'], 'Bà!… Thôi, ăn đi em. Bố mẹ anh ở Hàn Quốc, Tết mới gọi video. Nhà vui nhất là lúc đông người, mà…', 'Cảm ơn em đã đến. Thật đấy.']);
  return stBeat('bao', null, '“Từ giờ tối nào buồn anh nhắn em được không? Anh hay thức khuya.”', [['Anh nhắn lúc nào cũng được', '“Hehe, em đừng hối hận nha!”', 6, 10, 'night'], ['Tối em phải học bài', '“Ừ, anh hiểu. Học đi.”', 3]],
    { after: () => { gainStam(15); advanceTime(90); stSet('bao', 'xoi'); UI.toast('Mở khoá: buổi sáng ghé sạp xôi bà Tư ở phố Bờ Đông nhận phần xôi (+10 thể lực, mỗi ngày).', 'good'); } });
};
ST_MISS.lau = (S, say) => { say('Nồi lẩu nguội rồi. Chẳng ai đến cả… Thôi, quen rồi.'); S.ch = 3; addMemo('scene', 'st_bao_3'); };
const baoC4 = () => stBeat('bao', ['Còn ba ngày nữa là đêm văn nghệ 20/11. Kịch bản, âm thanh, trang trí, tập múa cho lớp 10… anh lo hết.', 'Không sao! Bảo Lầy gánh được hết!', '@(Mắt Bảo thâm quầng, tay cầm năm tờ danh sách.)'],
  'Bảo cười, nhưng giọng khàn đặc.', [['Em gánh hộ phần trang trí', '“Thật hả? Cứu tinh của anh!”', 6, 0, 'carry'], ['Anh phải nhờ người khác, đừng ôm hết một mình', '“…Ừ. Chắc tại anh sợ nhờ thì người ta từ chối.”', 4, 10, 'ask']],
  { after: async k => {
    if (k === 0) { useStam(15, true); addStat('kheotay', 2); advanceTime(120); }
    await stAsk('bao', '“Đêm diễn thành công rồi! Đây, vé mời của ban văn nghệ: sân vận động có sự kiện gì là anh để dành cho em một vé.”', ['Cảm ơn anh!']);
    stSet('bao', 'ticket'); addStat('vannghe', 2); UI.toast('Mở khoá: mỗi mùa xin Bảo một vé mời sự kiện ở sân vận động.', 'good');
  } });
async function baoC5(w) {
  RT.lock = true;
  if (w === 'call') await UI.ask('Điện thoại', '<p>Điện thoại reo lúc khuya. Là Bảo.</p>', ['Nghe máy'], { who: stWho('bao') });
  return stBeat('bao', null, '“Em ơi… bà anh ngã ở sạp xôi, đang nằm viện. Bác sĩ bảo phải ở lại cả tuần. Bố mẹ anh bên Hàn giờ đang ngủ, anh không biết gọi ai…”',
    [['Em vào viện với anh ngay', '“…Em đến thật à. Cảm ơn em.”', 6, 10, 'visit'], ['Sáng mai em phụ anh dọn sạp xôi', '“Ừ… bà mà biết sạp vẫn mở chắc vui lắm.”', 5, 5]],
    { after: async k => {
      if (k === 0) { await UI.ask('Bệnh viện tỉnh', '<p>Bà Tư nằm ngủ, tay vẫn nắm chặt tay Bảo. Hai anh em ngồi ở hành lang tới gần nửa đêm, chia nhau gói xôi nguội.</p>', ['…'], { who: { look: 'baTu' } }); useStam(10); advanceTime(60); }
    } });
}
async function baoC6() {
  RT.lock = true;
  await stAsk('bao', '“Anh đậu Cao đẳng Du lịch ở tỉnh rồi! Không lên thành phố đâu, ở lại gần bà.”<br>“Mà… chắc chẳng ai làm tiệc chia tay anh đâu nhỉ, haha.”', ['…']);
  const c = await UI.ask('Tiệc chia tay anh Bảo', '<p>Bảo cười, nhưng bạn nhớ cái nồi lẩu mười bát hôm nào. Tự tay tổ chức tiệc chia tay cho anh ấy?</p>', ['Em sẽ làm tiệc chia tay cho anh!', 'Để sau'], { who: stWho('bao') });
  if (c !== 0) { stS('bao').wait = G.day + 3; RT.lock = false; return; }
  const crew = Object.keys(FRIENDS).filter(f => f !== 'bao' && stPal(f, 2)).sort((a, b) => (G.friends[b] || 0) - (G.friends[a] || 0)).slice(0, 3), d = nextSat();
  Object.assign(stS('bao'), { crew, inv: { kind: 'baoParty', day: d, from: 1050, to: 1200, map: 'song' } });
  RT.lock = false; UI.hud(); UI.toast(`Hẹn: tiệc chia tay Bảo ở bãi sông, ${dateLabel(d)} 17:30–20:00${crew.length ? ' · đã rủ ' + crew.map(f => FRIENDS[f].name).join(', ') : ''}.`, 'info');
}
ST_INV.baoParty = async () => {
  const crew = (stS('bao').crew || []).filter(f => stPal(f));
  await stCutN('bao', [{ look: 'baTu' }].concat(crew), ['…Ủa? Sao đông thế này?', '@Tiệc chia tay anh Bảo! Em tổ chức đấy.'].concat(crew.length ? [[2, 'Anh Bảo ơi, ban văn nghệ thiếu anh là toang!']] : [],
    [[1, 'Thằng Bảo, lần này đông thật rồi nhé.'], 'Bãi sông lúc hoàng hôn… chỗ đầu tiên trên bản đồ của anh.', 'Lần đầu có người làm tiệc cho anh. Anh… không biết nói gì luôn.']));
  return stBeat('bao', null, '“Hứa với anh: mỗi Tết, ra bãi sông này gặp nhau nhé.”', [['Hứa! Mỗi Tết, bãi sông', '', 6, 10, 'promise']], { after: () => { for (const f of crew) addFriend(f, 2, true); gainStam(10); advanceTime(120); } });
};
ST_MISS.baoParty = (S, say) => { say('Anh chờ ở bãi sông tới tối… Chắc em bận. Không sao đâu.'); S.f.alone = G.day + 1; S.ch = 6; addMemo('scene', 'st_bao_6'); };
async function baTuAct() {
  if (RT.lock) return;
  const who = { look: 'baTu' }, gift = stF('bao', 'xoi') && !G.daily.xoiTu && inWin(G.time, 360, 600);
  const opts = (gift ? ['Nhận phần xôi bà để dành (+10 thể lực)'] : []).concat('Mua một gói xôi gấc (10.000đ)', 'Thôi');
  const k = await UI.ask('Bà Tư', `<p>“Xôi gấc, xôi đậu đây cháu ơi!${stS('bao').ch >= 3 ? ' Bạn thằng Bảo đấy à, bà để phần rồi.' : ''}”</p>`, opts, { who });
  if (gift && k === 0) { G.daily.xoiTu = true; gainStam(10); UI.hud(); return; }
  if (k !== opts.length - 2) return;
  if (G.money < 10000) return UI.toast('Không đủ tiền.', 'bad');
  addMoney(-10000, true); gAdd('xoi'); UI.toast('Đã mua một gói xôi gấc (bỏ vào túi).', 'good');
}

/* ============================== LONG ============================== */
const loC1 = () => stBeat('long', ['@(Ở cổng sau, xe đạp của bạn tuột xích, dầu đen dính đầy tay.)', '@(Một anh khoá trên mặc áo khoác đen, có vết sẹo nhỏ ở lông mày, ngồi xuống không nói một lời.)', '…', '@(Cạch. Xích vào. Anh ấy lau tay vào quần, đứng dậy định đi.)'],
  'Đó là Long 11C4 — cả trường gọi là “Long Sẹo”.', [['Em cảm ơn anh! Anh là anh Long phải không ạ?', '“…Ừ. Xích lỏng. Về siết lại.”', 6, 10], ['(Lùi lại rồi chạy mất)', '“…”', 1, -5]]);
const loC2 = () => stBeat('long', ['@(Sau nhà xe, Long ngồi xổm, mở hộp cơm cô Mười để dành. Ba con chó hoang gầy nhom vẫy đuôi.)', 'Ăn đi. Hôm nay có trứng.', '@(Anh ấy chỉ ăn nửa hộp. Nửa còn lại chia cho lũ chó.)', '…Em thấy rồi à. Đừng nói ai.'],
  'Long nhìn bạn, ánh mắt không dữ như lời đồn.', [['Em giữ bí mật. Mai em mang thêm cơm cho tụi nó', '“…Con vàng thích xương. Đừng cho ăn cay.”', 6, 10, 'secret'], ['Long Sẹo mà cũng cho chó ăn? Phải kể cả lớp nghe', '“…Tuỳ.”', -3, -10]]);
async function loC3() {
  const S = stS('long'); RT.lock = true;
  if (!S.f.probe) {
    await stCutN('long', [], ['@(Cả trường đồn: hôm qua Long đánh một đứa lớp 10 chảy máu mũi ở cổng sau. Thầy Nghiêm đã ghi tên.)', 'Anh không đánh nó. Nó ngã xe, anh đỡ dậy thì có người chụp ảnh.', 'Mà ai tin. Long Sẹo thì đánh người là phải rồi.']);
    stSet('long', 'probe'); RT.lock = false; UI.hud();
    return UI.toast('Tìm nhân chứng cho Long: hỏi bác Thìn (bảo vệ cổng) và Linh (phóng viên báo tường), rồi quay lại gặp Long.', 'info');
  }
  const who = [S.f.w1 && 'bác Thìn', S.f.w2 && 'Linh'].filter(Boolean);
  return stBeat('long', [`@(Bạn mang lời kể của ${who.join(' và ')} lên phòng giám thị.)`, [1, 'Hừm. Có người thấy cậu ta đỡ em kia dậy… còn ảnh thì cắt mất một nửa.'], [1, 'Được. Tôi xoá tên Long. Còn em — dám đứng ra nói thật, tốt.'], 'Lần đầu có người đứng ra vì anh.'],
    'Long gãi đầu, không nhìn bạn.', [['Vì anh không làm mà', '“…Cảm ơn.”', 6, 15, 'cleared']], { others: [{ look: 'giamthi' }], after: () => addConduct(who.length >= 2 ? 1 : 0.5, 'đứng ra làm chứng, minh oan cho anh Long') });
}
const LO_FIX = [['Xe đạp tuột xích liên tục. Làm gì trước?', ['Kiểm tra độ căng của xích', 'Thay luôn bánh trước', 'Bơm căng lốp']], ['Thay săm xe: bước đầu tiên là gì?', ['Tháo bánh xe ra khỏi khung', 'Bơm căng săm mới', 'Dán miếng vá luôn']],
  ['Lắp lại phanh: thứ tự nào đúng?', ['Lắp má phanh → luồn dây → siết ốc → bóp thử', 'Siết ốc → bóp thử → lắp má phanh', 'Bóp thử trước rồi mới lắp']]];
async function loC4() {
  RT.lock = true;
  const c = await stAsk('long', '“Chiều nay anh làm ở tiệm chú Sáu, phố Bờ Đông. Muốn xem thì đi.”', ['Đi ạ!', 'Hôm khác nhé']);
  if (c !== 0) { stS('long').wait = G.day + 2; RT.lock = false; return; }
  await stTrip('long', 'dong', SAU_XY[0] - 30, SAU_XY[1] + 18, 'Theo Long tới tiệm sửa xe chú Sáu…', [{ look: 'chuSau' }], [[1, 'Bạn thằng Long à? Hiếm đấy! Nó làm ở đây từ năm lớp 9, tay nghề hơn chú rồi.'], 'Chú Sáu bảo học xong lớp 12 thì cho anh đi học nghề, có bằng hẳn hoi.', 'Đây. Em ráp thử cái xe này xem.']);
  return stBeat('long', null, null, null, { after: async () => {
    const ok = await stQuiz({ look: 'chuSau' }, 'Ráp xe ở tiệm chú Sáu', LO_FIX);
    await stAsk('long', ok >= 2 ? '“…Được đấy. Có tay nghề.”' : '“Lắp ngược rồi. Không sao, hồi đầu anh còn tệ hơn.”', ['Hì']);
    addFriend('long', 4 + ok); stTr('long', 10); addStat('kheotay', 1 + ok); useStam(6, true); advanceTime(60); stSet('long', 'math');
    UI.toast('Mở khoá: mỗi tuần kèm Toán cho anh Long — dạy một, học hai (+Toán).', 'good');
  } });
}
async function loC5(w) {
  RT.lock = true;
  if (w === 'call') await UI.ask('Điện thoại', '<p>Gần nửa đêm, một số máy lạ gọi tới. Là Long.</p>', ['Nghe máy'], { who: stWho('long') });
  return stBeat('long', null, '“…Em. Anh đây. Bé Mai lên cơn hen, đang ở bệnh viện tỉnh. Mẹ anh còn ca đêm ở xưởng may chưa về. Anh… không biết gọi ai.”',
    [['Em đến ngay', '', 6, 15, 'hospital'], ['Giờ này em không ra ngoài được…', '“Ừ. Không sao.”', 2]],
    { after: async k => {
      if (k !== 0) return;
      await UI.ask('Bệnh viện tỉnh', '<p>Hành lang bệnh viện lúc nửa đêm. Long ngồi bệt dưới sàn, áo khoác đen trùm lên người bé Mai đang ngủ, bình thở khò khè.</p><p>“Anh tưởng không ai muốn dính vào nhà anh.”</p>', ['…'], { who: stWho('long') });
      useStam(12); advanceTime(60);
    } });
}
async function loC6() {
  RT.lock = true;
  await stCutN('long', [], ['Tháng này anh nghỉ học năm buổi, đi làm thêm lo tiền thuốc cho Mai. Mai trường họp hội đồng kỷ luật.', 'Chắc anh bị đuổi. Cũng đáng.']);
  const sigs = Object.keys(FRIENDS).filter(f => f !== 'long' && stPal(f, 3)), hang = teacherLv('hanh') >= 2, ng = stS('nghiem').ch >= 2, clr = stF('long', 'cleared');
  const score = (sigs.length >= 3) + hang + ng + clr, saved = score >= 2;
  const lines = [{ wait: 400 }, '@(Phòng họp hội đồng kỷ luật. Long đứng cuối phòng, hai tay nắm chặt.)']
    .concat(sigs.length >= 3 ? [`@Đây là chữ ký của ${sigs.length} bạn, xin cho anh Long một cơ hội.`] : ['@(Bạn chỉ xin được vài chữ ký lèo tèo…)'])
    .concat(hang ? [[1, 'Long nghỉ là để chăm em. Tôi đề nghị cho em ấy học tiếp, lớp tôi sẽ kèm bài.']] : [])
    .concat(ng ? [[2, 'Ba mươi năm trước tôi cũng từng đứng đúng chỗ này. Có một người thầy cho tôi cơ hội. Tôi đề nghị cho Long cơ hội đó.']] : [])
    .concat(clr ? ['@Vụ đánh nhau năm ngoái cũng là oan — thầy Nghiêm đã xoá tên rồi ạ.'] : [])
    .concat(saved ? [[2, 'Hội đồng quyết định: Long được học tiếp, cảnh cáo, nhà trường miễn học phí học kỳ này.'], 'Anh sẽ học xong. Hứa.'] : [[2, 'Hội đồng quyết định: buộc thôi học.'], '…Ừ. Anh đi làm ở tiệm chú Sáu. Cảm ơn vì đã không tin tin đồn.']);
  await stCutN('long', [{ look: 'teacherA' }, { look: 'giamthi' }], lines);
  const S = stS('long');
  if (saved) { stSet('long', 'saved'); addFriend('long', 6); stTr('long', 10); }
  else { S.f.gone = G.day + 1; addFriend('long', 2); }
  if (ng) { const N = stS('nghiem'); if (N.ch < 3) { N.ch = 3; addMemo('scene', 'st_nghiem_3'); } }
  stDone('long');
}

/* ============================== THƯ (mã 'ngan') ============================== */
async function thC1() {
  RT.lock = true;
  await stCutN('ngan', [], ['Ê nhóc lớp 10! Thở như kéo bễ thế kia thì sao qua nổi bài chạy của thầy Hùng?', 'Chị là Thư, 11A1, đội trưởng bóng chuyền nữ. Sáng nào chị cũng chạy ở sân vận động.']);
  const d = nextOff(), c = await stAsk('ngan', `“Dám thách không? Sáng ${dateLabel(d)}, 6 giờ, khu sân vận động. Ai bỏ cuộc trước thì bao nước mía.”`, ['Chơi luôn!', 'Thôi, em ngủ nướng']);
  if (c !== 0) { addFriend('ngan', 1); stS('ngan').wait = G.day + 3; RT.lock = false; return; }
  stS('ngan').inv = { kind: 'run', day: d, from: 360, to: 480, map: 'svd' };
  RT.lock = false; UI.hud(); UI.toast(`Hẹn: chạy bộ với chị Thư, ${dateLabel(d)} 06:00–08:00, khu sân vận động.`, 'info');
}
ST_INV.run = async () => {
  const ok = G.stamina >= 25;
  await stCutN('ngan', [], ['Đúng giờ đấy, nhóc! Ba vòng quanh sân vận động. Chạy!', { wait: 600 }].concat(ok ? ['@(Vòng thứ ba, chân nặng như chì, nhưng bạn vẫn chạy tới vạch.)', 'Ồ, không bỏ cuộc! Chị thích nhóc rồi đấy.'] : ['@(Hết vòng hai bạn đã thở không ra hơi, phải chống gối đứng lại.)', 'Haha, nhóc thua! Nhưng dậy được lúc 6 giờ là giỏi rồi.']));
  return stBeat('ngan', null, '“Sáng nào rảnh thì ra đây chạy cùng chị. Chạy đều là thể lực lên, chị bảo đảm.”', [['Sáng nào em cũng ra!', '“Nhớ đấy, chị đợi!”', 6, 10, 'run'], ['Thỉnh thoảng thôi chị ơi…', '“Thỉnh thoảng cũng được. Còn hơn không!”', 4, 5, 'run']],
    { after: () => { useStam(10, true); addStat('thethao', 2); advanceTime(40); UI.toast('Mở khoá: sáng 06:00–08:00 chạy bộ cùng chị Thư ở sân vận động (tăng thể lực tối đa).', 'good'); } });
};
ST_MISS.run = (S, say) => say('Chị chạy một mình rồi nha nhóc. Lần sau đừng ngủ nướng!');
const thC2 = () => stBeat('ngan', ['Nhóc! Đội bóng chuyền nữ giao hữu với trường bên, thiếu đúng một người đỡ bóng. Vào sân giúp chị!', '@Em có biết chơi đâu…', 'Không cần biết! Đỡ bóng theo nhịp thôi. Một, hai — đỡ!'], null, null, { after: async () => {
  const r = gameRes(await sceneKeepup(2, 'Đỡ bóng cùng đội bóng chuyền nữ', { ball: true }));
  await stAsk('ngan', r.win ? '“Đỡ chuẩn! Hôm nay đội thắng có phần của nhóc đấy.”' : '“Rơi bóng vài lần thôi, hồi đầu chị cũng vậy. Lần sau hạ thấp người xuống nhé!”', ['Dạ!']);
  addFriend('ngan', r.win ? 7 : 4); stTr('ngan', r.win ? 10 : 5); addStat('thethao', r.win ? 3 : 1); useStam(8, true);
} });
const thC3 = () => stBeat('ngan', ['@(Sau Hội khoẻ Phù Đổng, bạn thấy Thư ngồi một mình sau khu thi đấu, xoa đầu gối phải, mặt nhăn lại.)', '…Ơ, nhóc. Có gì đâu. Chuột rút thôi.', '@(Đầu gối chị ấy sưng đỏ.)'],
  'Thư vội kéo ống quần xuống.', [['Chị đau đầu gối lâu rồi đúng không?', '“…Từ hè năm ngoái. Đừng nói với ai, nhất là thầy Hùng. Chị sắp được gọi thử đội trẻ tỉnh.”', 5, 10, 'knee'], ['(Giả vờ không thấy, đưa chị chai nước)', '“Cảm ơn nhóc. …Thật đấy.”', 6, 0]]);
async function thC4() {
  RT.lock = true;
  const c = await stAsk('ngan', '“Chiều nay ra quán nước bố chị ở khu sân vận động không? Nước mía bố chị ép ngon nhất tỉnh.”', ['Đi ạ!', 'Hôm khác nhé']);
  if (c !== 0) { stS('ngan').wait = G.day + 2; RT.lock = false; return; }
  await stTrip('ngan', 'svd', HAI_XY[0] - 30, HAI_XY[1] + 18, 'Theo chị Thư ra quán nước chú Hải…', [{ look: 'chuHai' }], [[1, 'Bạn con Thư hả? Ngồi đi, chú ép mía cho.'], [1, 'Hồi trẻ chú đánh bóng chuyền cho đội tỉnh, cùng đội với thầy Hùng trường cháu đấy. Đầu gối hỏng nên chú giải nghệ sớm.'], 'Bố… đừng kể chuyện đầu gối nữa.', [1, 'Ừ thì thôi. Con bé này giống chú, cứng đầu lắm.']]);
  return stBeat('ngan', null, '“Thấy chưa nhóc, nhà chị sống vì bóng chuyền đấy.”', [['Em hiểu vì sao chị cố thế rồi', '“…Ừ. Nhưng đừng thương hại chị nhé.”', 6, 10], ['Uống nước mía thôi chị!', '“Haha, đúng rồi, uống đi!”', 5, 5]],
    { after: () => { gainStam(15); advanceTime(60); stSet('ngan', 'mia'); UI.toast('Mở khoá: quán nước chú Hải ở sân vận động — ly nước mía 5.000đ, +15 thể lực (mỗi ngày).', 'good'); } });
}
async function thC5() {
  RT.lock = true; const S = stS('ngan');
  await stCutN('ngan', [], ['Nhóc ơi! Chị được gọi thử việc đội trẻ tỉnh rồi! Tháng sau kiểm tra.', '@(Nhưng chị ấy đi tập tễnh, đầu gối quấn băng thun.)', 'Đầu gối hả? Uống thuốc giảm đau là được. Nhóc giữ bí mật giùm chị nha.']);
  const told = stF('ngan', 'told'), can = S.tr >= 60 || told;
  const k = await UI.ask('Chị Thư', `<p>Thư nhìn bạn, mắt cầu khẩn.</p>${can ? '' : '<p class="dim">Muốn thuyết phục chị đi khám cần Tin tưởng 60 — hoặc báo cho thầy Hùng (HLV bóng chuyền, ở sân thể thao sau giờ học).</p>'}`,
    ['Em giữ bí mật giùm chị', can ? 'Chị phải đi khám trước đã!' : 'Chị phải đi khám… (chưa đủ tin tưởng)', 'Để em nghĩ đã'], { who: stWho('ngan') });
  if (k === 2 || (k === 1 && !can)) { if (k === 1) await stAsk('ngan', '“Nhóc thì biết gì! …Xin lỗi. Để chị tự lo.”', ['…']); S.wait = G.day + 2; RT.lock = false; UI.hud(); return; }
  if (k === 0) { await stAsk('ngan', '“Biết ngay nhóc là đồng minh của chị mà!”', ['…']); addFriend('ngan', 3); stSet('ngan', 'hid'); S.f.alone = G.day + 1; }
  else {
    await stCutN('ngan', told ? [{ look: 'teacherM' }] : [], (told ? [[1, 'Thư, nhóc này kể hết với thầy rồi. Lên xe, thầy chở đi khám ngay.']] : ['…Được rồi. Chị đi khám. Nhóc đi cùng chị nhé.'])
      .concat(['@(Phòng khám bệnh viện tỉnh. Bác sĩ chỉ vào tấm phim chụp đầu gối.)', '@Bác sĩ bảo dây chằng bị giãn, cố thi đấu bây giờ là đứt hẳn. Nghỉ thi đấu một mùa, tập vật lý trị liệu.', 'Một mùa… Ừ. Còn hơn mất cả đời.']));
    addFriend('ngan', 5); stTr('ngan', 10); stSet('ngan', 'checked');
  }
  stDone('ngan');
}
const thC6 = () => (stF('ngan', 'hid')
  ? stBeat('ngan', ['Buổi thử việc đội trẻ tỉnh… đầu gối chị khuỵu xuống giữa sân. Đứt dây chằng.', 'Bác sĩ bảo mổ xong cũng khó đánh chuyên nghiệp được nữa.', 'Không phải lỗi của nhóc. Là chị nhờ nhóc giấu mà.'],
    'Thư cười, mắt đỏ hoe.', [['Em xin lỗi… lẽ ra em phải nói với thầy', '“…Ừ. Lần sau thấy ai giấu đau, nhóc nhớ nói nhé.”', 4, 5], ['Chị sẽ tập lại được mà', '“Ừ. Chị sẽ cố.”', 5]])
  : stBeat('ngan', ['Hôm nay buổi vật lý trị liệu thứ hai mươi. Chị co được gối chín mươi độ rồi!', 'Chán nhất là ngồi nhìn đội tập mà mình không được vào sân.', '@(Thư đặt chân lên bậc thang, tập từng nhịp chậm rãi.)'],
    'Thư nhăn mặt sau mỗi nhịp, nhưng không dừng.', [['Tuần nào em cũng đi tập cùng chị', '“Thật hả? …Có nhóc chạy chậm bên cạnh, chị thấy mình nhanh hẳn.”', 6, 10, 'physio'], ['Chị tự đi được mà, cố lên', '“Ừ, chị tự đi được.”', 3]]));

/* ---------- điều kiện mở từng chương ---------- */
Object.assign(ST_CH, {
  bao: [{ h: 0, ok: sch, run: baoC1 }, { h: 1, from: [10, 0], ok: anyW, run: baoC2 }, { h: 2, from: [10, 1], ok: anyW, run: baoC3 },
    { h: 3, from: [10, 1], ok: sch, run: baoC4 }, { h: 4, tr: 30, from: [11, 1], ok: anyW, run: baoC5 }, { h: 5, tr: 45, from: [11, 2], ok: anyW, run: baoC6 }],
  // chương 3 Long: đang đi tìm nhân chứng thì nói chuyện bình thường, có ít nhất một lời kể mới mở tiếp
  long: [{ h: 0, ok: onMap('school'), run: loC1 }, { h: 1, from: [10, 0], ok: onMap('school'), run: loC2 }, { h: 2, from: [10, 1], ok: () => G.map === 'school' && (!stF('long', 'probe') || stF('long', 'w1') || stF('long', 'w2')), run: loC3 },
    { h: 3, from: [11, 0], ok: () => freeTime() && G.time < 1110, run: loC4 }, { h: 4, tr: 30, from: [11, 1], ok: anyW, run: loC5 }, { h: 5, tr: 45, from: [11, 2], ok: onMap('school'), run: loC6 }],
  ngan: [{ h: 0, ok: sch, run: thC1 }, { h: 1, from: [10, 0], ok: sch, run: thC2 }, { h: 2, from: [10, 1], ok: () => hkPast() || stFrom(10, 2), run: thC3 },
    { h: 3, from: [10, 2], ok: () => freeTime() && G.time < 1110, run: thC4 }, { h: 4, tr: 30, from: [11, 0], ok: anyW, run: thC5 }, { h: 5, tr: 45, from: [11, 1], ok: anyW, run: thC6 }],
});
ST_TICK.push(() => {
  for (const [f, run] of [['bao', baoC5], ['long', loC5]]) if (stReady(f, 4) && hasNum(f) && inWin(G.time, 1140, 1290) && !G.daily['call_' + f]) { G.daily['call_' + f] = true; RT.lock = true; run('call'); return true; }
  return false;
});

/* ---------- việc làm cùng nhau ---------- */
const seasonKey = () => cal(G.day).year * 4 + cal(G.day).season;
const svdFree = () => svdNext(G.day, 3).filter(e => !(e.day === G.day && G.time > e.from + SVD.late) && !G.svd.tix[e.day]);
ST_OPTS.push((fid, add, where, S) => {
  if (fid === 'bao' && S.f.map && !schoolToday() && !stWk('bao', 'keo')) add('st_bao_keo', 'Đi “kèo” ngày nghỉ cùng Bảo (mỗi tuần)');
  if (fid === 'bao' && S.f.ticket && S.tix !== seasonKey() && svdFree().length) add('st_bao_ve', 'Xin Bảo vé mời sự kiện sân vận động (mỗi mùa)');
  if (fid === 'long' && S.f.math && !stWk('long', 'math')) add('st_lo_math', 'Kèm Toán cho anh Long — dạy một, học hai (mỗi tuần)');
  if (fid === 'ngan' && S.f.run && where === 'svd' && !G.daily.runTh) add('st_th_run', 'Chạy ba vòng sân vận động cùng chị Thư');
  if (fid === 'linh' && stS('long').ch === 2 && stF('long', 'probe') && !stF('long', 'w2')) add('st_lo_w2', 'Hỏi Linh về vụ anh Long ở cổng sau');
});
Object.assign(ST_DO, {
  st_bao_keo: async () => { stWkSet('bao', 'keo'); await activity(`Theo Bảo đi kèo: ${pick(['ăn chè hẻm 3', 'ngắm hoàng hôn ở bãi sông', 'hái sim trên đồi sau núi'])}…`, 90, () => { gainStam(10); addFriend('bao', 2); }); },
  st_bao_ve: async () => {
    const e = svdFree()[0]; if (!e) return;
    stS('bao').tix = seasonKey(); G.svd.tix[e.day] = e.kind;
    await stAsk('bao', `“Vé mời ${e.name} nè (${dateLabel(e.day)}, ${fmtTime(e.from)}). Ghế đẹp nhất đấy, đừng bỏ phí!”`, ['Cảm ơn anh!']);
  },
  st_lo_math: async () => { stWkSet('long', 'math'); await activity('Kèm Toán cho anh Long ở nhà xe…', 40, () => { useStam(4); addStat('toan', 2); addFriend('long', 2); }); },
  st_th_run: async () => { G.daily.runTh = true; await activity('Chạy ba vòng sân vận động cùng chị Thư…', 30, () => { useStam(10, true); addStat('thethao', 2); addFriend('ngan', 1); }); },
  st_lo_w2: async () => {
    stSet('long', 'w2');
    await stAsk('linh', stS('linh').ch >= 3 ? '“Tớ có đủ hai nguồn rồi: bạn lớp 10 kia tự nhận là ngã xe, và tấm ảnh gốc chưa bị cắt. Anh Long chỉ đỡ bạn ấy dậy thôi.”' : '“Để tớ hỏi… Đây, bạn lớp 10 kia tự nhận là ngã xe. Anh Long chỉ đỡ dậy. Tấm ảnh lan truyền bị cắt mất nửa.”', ['Cảm ơn Linh!']);
  },
});
// khoá trên: Bảo nhắn tin đêm khuya (từ chương 3); ra trường rồi thì thỉnh thoảng nhắn hỏi thăm
const BAO_NIGHT = ['Ngủ chưa? Anh vừa nghĩ ra tiết mục văn nghệ mới, nghe thử không?', 'Bà anh ngủ rồi, nhà im ghê. Kể chuyện gì vui đi em.', '1 giờ sáng rồi mà anh vẫn chưa buồn ngủ, haha.'];
const SENIOR_POST = {
  bao: ['Hôm nay anh dẫn đoàn khách đầu tiên ra bãi sông. Nhớ em ghê!', 'Bà anh khoẻ rồi, sáng nào cũng bán xôi. Ghé ăn nha!'],
  long: ['Xe em có kêu không. Mang qua tiệm.', 'Bé Mai được cô khen ngoan. Nó bảo cảm ơn em.'],
  ngan: ['Nhóc còn chạy sáng không đấy?', 'Hôm nay chị tập xong, đi không cần băng gối rồi!'],
};
ST_DAY.push(push => {
  if (!seniorGone() && stF('bao', 'night') && hasNum('bao') && !grudge('bao') && Math.random() < 0.15) inbox('bao', pick(BAO_NIGHT));
  if (seniorGone()) { const ss = Object.keys(SENIOR_POST).filter(f => hasNum(f) && !grudge(f) && hearts(f) >= 2); if (ss.length && Math.random() < 0.1) { const f = pick(ss); inbox(f, pick(SENIOR_POST[f])); } }
  const T = stS('tien');
  if (!T.ch && G.day > tienDay()) { T.ch = 1; push('Hôm qua trường đã làm lễ Tiễn khóa trên. Các anh chị khoá trên ra trường rồi — chỉ còn nhắn tin được thôi.'); }
});

/* ============================== LỄ TIỄN KHÓA TRÊN ============================== */
// ngày học cuối cùng mùa Xuân năm thứ hai (lớp 11 của mình): sau giờ học, ở sân trường
const tienDay = () => { const b = YEAR_DAYS + 2 * CFG.DAYS_PER_SEASON; for (let d = b + CFG.DAYS_PER_SEASON - 1; d >= b; d--) if (isSchoolDay(d)) return d; return b; };
ST_TICK.push(() => {
  if (stS('tien').ch || G.day !== tienDay() || G.map !== 'school' || G.time < schoolEndT() || G.time > 1200) return false;
  RT.lock = true; tienCeremony(); return true;
});
const TIEN = {
  bao: () => [[{ look: 'baTu' }], ['Kính thưa thầy cô và các bạn! Hôm nay MC xin phép không đọc kịch bản…', 'Ba năm làm trưởng ban văn nghệ, lần đầu tiên Bảo Lầy… muốn khóc.', [1, 'Thằng Bảo! Bà ở đây!'], 'Bà ơi! …Em ơi, ký vào áo anh đi, ký thật to vào.'].concat(stF('bao', 'promise') ? ['Tết này, bãi sông nhé.'] : [])],
  long: () => [[{ look: 'longMom' }, { look: 'beMai' }, { look: 'giamthi' }], [[3, 'Lê Hoàng Long — ra trường.'], [3, 'Giữ lấy. Đừng để ai nói em không làm được.'], [1, 'Con trai mẹ…'], [2, 'Anh Long ơi, anh đẹp trai quá!'], 'Cái áo khoác này… em giữ đi. Anh hết cần nó để trông dữ rồi.']],
  ngan: () => [[{ look: 'chuHai' }, { look: 'coHong' }], ['Đầu gối chị vẫn quấn băng. Nhưng hôm nay chị đứng thẳng.', [1, 'Con gái bố!'], [2, 'Chụp ảnh cả nhà nào, cả nhóc nữa!'], 'Nhóc. Đội bóng chuyền nhờ nhóc trông giùm Khuê nha. Năm sau em chị vào lớp 10 đấy.']],
};
async function tienCeremony() {
  stS('tien').ch = 1;
  const S3 = ['bao', 'long', 'ngan'].filter(f => stHere(f) && hearts(f) >= 1 && !grudge(f));
  await UI.ask('Lễ Tiễn khóa trên', `<p>Sân trường treo băng rôn “Tri ân và trưởng thành”. Khoá trên mặc áo trắng, tay ôm hoa; lớp dưới xếp hàng chờ ký áo.</p>${S3.length ? '<p class="dim">Mua một bó hoa (30.000đ) và chọn một anh/chị để đi cùng trong buổi lễ.</p>' : ''}`, ['…']);
  if (S3.length) {
    const k = await pickPerson('Đi cùng ai trong lễ Tiễn khóa trên?', '<p>Bạn chỉ kịp đứng cạnh một người lúc chụp ảnh.</p>', friendPeople(S3), 'Đứng xem thôi');
    if (k >= 0) {
      const f = S3[k], [others, lines] = TIEN[f]();
      if (G.money >= 30000) addMoney(-30000, true);
      await playCut({ inPlace: true, bars: true, title: 'Lễ Tiễn khóa trên', hide: stHide(f), actors: [f].concat(others).map((a, i) => Object.assign(typeof a === 'string' ? stA(a) : Object.assign({}, a), { x: G.x + 20 + 22 * i, y: G.y + (i % 2) * 6, dir: 1 })), steps: [{ fn: () => { G.dir = 2; } }].concat(stL(lines)) });
      addFriend(f, 4, true);
      if (f === 'long') UI.toast('Long tặng bạn chiếc áo khoác đen (lưu trong Lưu bút).', 'good');
    }
    for (const f of S3) addFriend(f, 2, true);   // ký áo cho nhau
  }
  addMemo('scene', 'st_tien'); RT.lock = false; UI.hud();
  UI.toast('Đã ký áo tiễn các anh chị khoá trên. Từ mai họ không còn ở trường — vẫn nhắn tin được nếu có số.', 'good');
}

/* ============================== THẦY NGHIÊM (giám thị) ============================== */
async function nghiemAct() {
  if (RT.lock) return;
  const N = stS('nghiem'), who = { look: 'giamthi' }, T = 'Thầy Nghiêm';
  if (N.ch === 0) {
    await UI.ask(T, '<p>Tuýt! “Áo bỏ vào quần! Đi đứng cho ngay ngắn!”</p><p>“Học sinh lớp 10 hả. Ở trường này người ta gọi tôi là Diêm Vương. Vi phạm thì lao động quét sân, không có ngoại lệ. Nhưng lao động tử tế thì tôi xoá lỗi.”</p>', ['Dạ…'], { who });
    N.ch = 1; addMemo('scene', 'st_nghiem_1'); return UI.toast('Mở khoá: mỗi tuần xin thầy Nghiêm lao động quét sân để chuộc lỗi (+hạnh kiểm).', 'good');
  }
  const opts = [], ids = [];
  if (!stWk('nghiem', 'lab') && G.conduct < 10) { opts.push('Xin lao động chuộc lỗi: quét sân (mỗi tuần)'); ids.push('lab'); }
  if (N.ch === 1 && stF('nghiem', 'book')) { opts.push('Hỏi thầy về tấm ảnh kỷ yếu năm xưa'); ids.push('s2'); }
  if (!ids.length) return UI.ask(T, '<p>“Nhìn gì? Về lớp!”</p>', ['Dạ'], { who });
  const c = ids[await UI.ask(T, '<p>“Có chuyện gì?”</p>', opts.concat('Thôi'), { who })];
  if (c === 'lab') { stWkSet('nghiem', 'lab'); await activity('Quét lá phượng khắp sân trường…', 45, () => { useStam(8, true); addConduct(0.25, 'lao động quét sân chuộc lỗi'); }); }
  if (c === 's2') {
    await UI.ask(T, '<p>Thầy Nghiêm nhìn tấm ảnh rất lâu. Cậu học sinh tóc dựng, má dán băng cá nhân, ngồi cuối hàng.</p><p>“…Ừ. Ba mươi năm trước tôi là đứa cá biệt nhất trường này. Hội đồng định đuổi, có một thầy giám thị đứng ra xin cho tôi học tiếp.”</p><p>“Tôi nghiêm là để không đứa nào phải trượt dài như tôi suýt trượt. Đừng kể với ai.”</p>', ['Dạ, em giữ bí mật'], { who });
    N.ch = 2; addMemo('scene', 'st_nghiem_2');
  }
}
// bí mật của thầy Nghiêm: kệ kỷ yếu ở thư viện (ông Cẩn, 04zb) hoặc chuyện bác Thìn kể
async function nghiemYearbook() {
  stSet('nghiem', 'book');
  return UI.ask('Ông Cẩn', '<p>Ông Cẩn rút một cuốn kỷ yếu bìa đỏ đã bạc màu. “Khoá ba mươi năm trước đấy.”</p><p>Trong ảnh lớp 12C có cậu học sinh tóc dựng, má dán băng cá nhân. Dòng tên bên dưới: <b>Trần Văn Nghiêm</b>.</p>', ['Ơ… thầy Nghiêm?'], { who: { look: 'ongCan' } });
}
ACT.guard = (base => async () => {
  if (!G || RT.lock) return base();
  const opts = [], ids = [];
  if (stS('long').ch === 2 && stF('long', 'probe') && !stF('long', 'w1')) { opts.push('Hỏi bác về vụ anh Long ở cổng sau'); ids.push('w1'); }
  if (stS('nghiem').ch === 1 && !stF('nghiem', 'book')) { opts.push('Hỏi bác về thầy Nghiêm'); ids.push('ng'); }
  if (!ids.length) return base();
  const k = await UI.ask('Bác Thìn', '<p>“Cháu hỏi gì nào?”</p>', opts.concat('Chuyện khác'), { who: { look: 'guard' } });
  if (k >= ids.length) return base();
  meetSoc('baove');
  if (ids[k] === 'w1') { stSet('long', 'w1'); return UI.ask('Bác Thìn', '<p>“Bác thấy hết! Thằng bé lớp 10 phóng xe nhanh, ngã sấp mặt. Thằng Long chạy ra đỡ, lấy khăn lau máu mũi cho nó. Đánh đấm gì!”</p><p>“Cái ảnh trên mạng cắt mất nửa, bác biết ngay. Cần bác lên nói với thầy Nghiêm thì bác lên.”</p>', ['Cháu cảm ơn bác'], { who: { look: 'guard' } }); }
  stSet('nghiem', 'book');
  return UI.ask('Bác Thìn', '<p>“Thằng Nghiêm hả? Ba mươi năm trước nó là học sinh cá biệt nhất trường này, trèo tường trốn học bác bắt hoài.”</p><p>“Rồi có ông thầy giám thị không cho đuổi nó. Giờ nó làm đúng việc của ông ấy. Cháu đừng để nó biết bác kể nhé, hehe.”</p>', ['Dạ'], { who: { look: 'guard' } });
})(ACT.guard);

/* ============================== THẦY HÙNG (thể dục, HLV bóng chuyền) ============================== */
async function hungAct() {
  if (RT.lock) return;
  const H = stS('hung'), who = { look: 'teacherM' }, T = TEACHERS.manh.name, mk = Math.floor(G.day / CFG.DAYS_PER_SEASON);
  if (H.ch === 0) {
    await UI.ask(T, '<p>“Thêm một vòng! Thêm một vòng nữa!” — tiếng còi vang khắp sân.</p><p>“Em lớp 10 hả? Thầy là Hùng, dạy thể dục, kiêm huấn luyện viên bóng chuyền. Mỗi tháng thầy kiểm tra thể lực một lần, ai đuối thì ở lại chạy thêm. Không có ngoại lệ.”</p>', ['Dạ…'], { who });
    H.ch = 1; addMemo('scene', 'st_hung_1'); return UI.toast('Mở khoá: mỗi tháng làm bài kiểm tra thể lực với thầy Hùng ở sân thể thao sau giờ học (+Thể thao).', 'good');
  }
  const opts = [], ids = [];
  if (H.test !== mk) { opts.push('Làm bài kiểm tra thể lực tháng này'); ids.push('test'); }
  if (stF('ngan', 'knee') && stS('ngan').ch === 4 && !stF('ngan', 'told') && stHere('ngan')) { opts.push('Báo thầy chuyện đầu gối của chị Thư'); ids.push('knee'); }
  if (!ids.length) return UI.ask(T, '<p>“Chạy đều, thở đều. Tháng sau kiểm tra tiếp!”</p>', ['Dạ'], { who });
  const c = ids[await UI.ask(T, '<p>“Sao, em cần gì?”</p>', opts.concat('Thôi'), { who })];
  if (c === 'test') {
    H.test = mk; const tip = stHere('ngan') && hearts('ngan') >= 2 && !grudge('ngan'), ok = G.stamina >= 30 || tip;
    if (tip) await stAsk('ngan', '“Nhóc, mẹo nè: hít vào hai bước, thở ra hai bước, vòng cuối mới tăng tốc.”', ['Cảm ơn chị!']);
    await activity('Chạy 5 vòng quanh sân trường…', 30, () => { useStam(ok ? 8 : 14, true); addStat('thethao', ok ? 3 : 1); if (ok) addTeacher(3, 'manh'); });
    await UI.ask(T, ok ? '<p>“Đạt! Thở đều đấy, khá lắm.”</p>' : '<p>“Đuối rồi! Thêm một vòng! …Thôi được, lần sau ngủ sớm, ăn sáng đủ vào.”</p>', ['Dạ'], { who });
  }
  if (c === 'knee') {
    await UI.ask(T, '<p>“Đầu gối con Thư sưng từ hè năm ngoái? Sao giờ mới…” Thầy Hùng im lặng rất lâu.</p><p>“Là lỗi của thầy. Thầy cứ hô thêm một vòng, thêm một vòng. Ngày xưa bố nó hỏng đầu gối cũng vì cả đội không ai biết dừng.”</p><p>“Mai thầy đưa nó đi khám. Cảm ơn em đã nói.”</p>', ['Dạ'], { who });
    stSet('ngan', 'told'); if (H.ch < 2) { H.ch = 2; addMemo('scene', 'st_hung_2'); }
  }
}

/* ---------- quán nước chú Hải, tiệm chú Sáu ---------- */
async function haiAct() {
  if (RT.lock) return;
  const who = { look: 'chuHai' }, fan = stF('ngan', 'mia'), cheap = fan && !G.daily.miaHai, price = cheap ? 5000 : 10000;
  const k = await UI.ask('Chú Hải', `<p>“Nước mía đây! Ép tại chỗ, mát lạnh!”${fan ? ' “Bạn con Thư thì chú lấy nửa giá.”' : ''}</p>`, [`Uống một ly tại quán (${fmtMoney(price)}, +${cheap ? 15 : 6} thể lực)`, 'Mua một ly mang đi (10.000đ)', 'Thôi'], { who });
  if (k > 1) return;
  const p = k === 0 ? price : 10000; if (G.money < p) return UI.toast('Không đủ tiền.', 'bad');
  addMoney(-p, true);
  if (k === 1) { gAdd('nuocmia'); return UI.toast('Đã mua một ly nước mía (bỏ vào túi).', 'good'); }
  if (cheap) G.daily.miaHai = true;
  gainStam(cheap ? 15 : 6); UI.hud();
}
const sauAct = () => UI.ask('Chú Sáu', `<p>${stS('long').ch >= 4 ? '“Bạn thằng Long đấy à! Nó ở trong kia, tay nghề hơn chú rồi.”' : '“Sửa xe, vá săm, thay xích đây cháu!”'}</p>`, ['Dạ'], { who: { look: 'chuSau' } });
