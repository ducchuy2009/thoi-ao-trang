'use strict';
/* ============================================================
 *  04zb. TUYẾN TRUYỆN BẠN BÈ — ĐỢT 2 (cùng khung 04za: 7 chương, Tin tưởng 0–100, kết thúc A/B/C ở lễ tốt nghiệp)
 *  Bạn lớp khác (không ngồi trong lớp mình, gặp ở chỗ riêng ngoài giờ):
 *   Ngọc 10A2 (phòng Hoá sau giờ học) · Nhiên 10A4 (phòng nhạc) · Miên 10A3 (thư viện) · Lam 10A4 (bức tường sau căn tin)
 *   Trung 10A2 (cổng trường buổi sáng, sao đỏ) · Ngân Hà 10A3 (núi sau trường lúc chiều) · Linh 10A2 (bảng tin)
 *   Khang (mã 'dat') 10A3 — chuyển về từ mùa Đông lớp 10 (ST.dat.arrive), phòng nhạc sau giờ học từ chương 4
 *  NPC 3 bước: cô Mười (căn tin, G.st.muoi) · chị Mây (trà sữa, G.st.may) · ông Cẩn (thủ thư, G.st.can)
 * ============================================================ */
Object.assign(LOOKS, {
  ongBay: { hair: '#d8d8d8', style: 'buzz', shirt: '#7a8a5a', pants: '#4a3f3a', skin: '#a8693f', mustache: true, cap: '#c9a467' },
  cuTrinh: { hair: '#eeeeee', style: 'side', shirt: '#e8e0c8', pants: '#3a3340', skin: '#c98a5a', mustache: true, glasses: true },
  bacCa: { hair: '#2c2733', style: 'short', shirt: '#3a4a6b', pants: '#2a2f3a', skin: '#d39a6a', tie: '#6a2a2a' },
  mienMom: { hair: '#3a2a2a', style: 'long', shirt: '#c97a9a', pants: '#3a3340', skin: '#e3ae80', glasses: true },
  lamDad: { hair: '#26262e', style: 'buzz', shirt: '#8a6a4a', pants: '#4a4a52', skin: '#a8693f', cap: '#e8e0c8' },
  trungDad: { hair: '#1a1a24', style: 'buzz', shirt: '#5a6a3a', pants: '#4a5a32', skin: '#b9784e', cap: '#5a6a3a' },
  haMom: { hair: '#5a3020', style: 'bun', shirt: '#8ac0e8', pants: '#3a3340', skin: '#f4c49a', eye: 'smile' },
  linhDad: { hair: '#5a5a66', style: 'side', shirt: '#d8d0c0', pants: '#4a4a52', skin: '#d39a6a', glasses: true },
  khangMom: { hair: '#2a2230', style: 'long', shirt: '#1f1f29', pants: '#1f1f29', skin: '#f4c49a', earring: '#ffd23a', glasses: true, glassCol: '#1f1f29' },
  coMuoi: { hair: '#3a2a2a', style: 'bun', shirt: '#e8a87c', pants: '#3a3340', skin: '#c98a5a', eye: 'smile' },
  chiMay: { hair: '#5a3a26', style: 'pony', shirt: '#f2a6c4', pants: '#3a4a6b', skin: '#f4c49a', eye: 'smile' },
  ongCan: { hair: '#cfcfcf', style: 'side', shirt: '#6a5a4a', pants: '#3a3340', skin: '#d39a6a', glasses: true, mustache: true },
});
Object.assign(PNAME, { ongBay: 'Ông Bảy', cuTrinh: 'Cụ Trịnh', bacCa: 'Bác cả', mienMom: 'Cô Thủy', lamDad: 'Chú Lực', trungDad: 'Thiếu tá Chính', haMom: 'Cô Xuân', linhDad: 'Chú Dũng', khangMom: 'Chị Diễm', coMuoi: 'Cô Mười', chiMay: 'Chị Mây', ongCan: 'Ông Cẩn' });
Object.assign(MSG_TAM, {
  ngoc: ['Chậu lúa Bé Bảy ra lá mới rồi nè!', 'Mai phòng Hoá mở cửa, cậu ghé phụ tớ ghi số liệu nha.'],
  nhien: ['Tớ vừa lên dây đàn xong, nghe trong trẻo lắm.', 'Cụ tớ hỏi thăm cậu đó.'],
  mien: ['Tớ vừa đọc xong một cuốn hay lắm, mai đưa cậu mượn.', 'Chương mới viết xong rồi… cậu đọc thử không?'],
  lam: ['Hoàng hôn hôm nay màu cam đẹp ghê, tớ vẽ vội một bức.', 'Mai tớ cần người mẫu… à không, đùa thôi.'],
  trung: ['Mai 6 giờ 15 cổng trường. Đừng muộn.', 'Hôm nay tớ chạy được 5 cây số.'],
  ha: ['Tối nay trời quang, ra núi ngắm sao không?', 'Cung của cậu hôm nay may mắn đấy!'],
  linh: ['Tin nóng: căn tin sắp có món mới!', 'Tớ cần một câu trích dẫn cho số báo này, cậu nói gì đi.'],
  dat: ['Hôm nay tớ đi xe buýt một mình. Đi nhầm tuyến mà vui ghê.', 'Mẹ tớ lại gọi về chuyện đi hát…'],
});
Object.assign(MEMO_NOTES, {
  dat: 'Cảm ơn cậu đã chỉ tớ lối tắt hôm đầu tiên, và dạy tớ những việc rất bình thường.',
  ngoc: 'Đồng nghiên cứu số 1: cảm ơn cậu đã ghi số liệu, dọn khói và tin vào chậu lúa Bé Bảy.',
  nhien: 'Câu lạc bộ ba thành viên mãi có tên cậu. Về thăm nhà rường nhớ ghé nghe tớ đàn.',
  mien: 'Gửi biên tập viên đầu tiên của tớ: cảm ơn vì đã đọc tớ khi tớ còn chưa dám ký tên thật.',
  lam: 'Người mẫu bất đắc dĩ ơi, bức chân dung cậu tớ vẫn giữ. Đừng có cử động nữa nha!',
  trung: 'Ghi nhận: ba năm không vi phạm. Ghi nhận thêm: cảm ơn.',
  ha: 'Điều ước số 1 của tớ thành sự thật rồi. Nhìn lên trời là nhớ cậu.',
  linh: 'Cộng tác viên số 1: luôn kiểm tra hai nguồn nhé. Tớ nợ cậu một trang nhất.',
});
Object.assign(HANG_ESSAY, {
  ngoc: 'cô bạn làm khói bay mù phòng Hoá chỉ vì muốn cứu ruộng lúa của ông.', nhien: 'cô bạn giữ cả một ngôi nhà xưa bằng tiếng đàn tranh.',
  mien: 'cô bạn viết truyện giấu tên, rồi một ngày dám ký tên thật.', lam: 'cô bạn vẽ trong bóng tối sau căn tin cho tới khi cả trường nhìn thấy.',
  trung: 'cậu bạn sao đỏ đúng giờ đến từng giây, và học được rằng có nhiều cách để phục vụ.', ha: 'cô bạn ngẩng đầu nhìn trời mà vẫn đứng vững dưới đất.',
  linh: 'cô bạn phóng viên dạy em kiểm tra hai nguồn trước khi tin một điều gì.', dat: 'cậu ca sĩ nhí chỉ mong được làm những việc bình thường nhất.',
});
Object.assign(ST_NPC, { ngoc: ['ng_lab'], nhien: ['nh_nhac'], mien: ['mi_lib'], lam: ['la_wall'], trung: ['tr_gate'], ha: ['ha_nui'], linh: ['li_board'], dat: ['kh_nhac'] });

/* ---------- dữ liệu từng tuyến ---------- */
const ST2 = {
  ngoc: {
    titles: ['Vụ nổ nhỏ trong phòng Hoá', 'Trợ lý thí nghiệm', 'Chậu lúa tên “Bé Bảy”', 'Về quê ngoại', 'Đội hai người', 'Mô hình hỏng trước ngày thi', 'Cánh đồng xanh lại'],
    talk: [['“Khụ khụ… xin lỗi, phòng Hoá hơi nhiều khói.”', '“Cậu biết vỏ trứng làm phân bón được không?”'],
      ['“Ghi giúp tớ: 15 giờ 40, lá thứ ba hết vàng.”', '“Đừng chạm vào lọ đó! …À, nước lọc thôi.”'],
      ['“Ông tớ bảo đất cũng biết buồn đấy.”', '“Tớ đặt tên chậu lúa là Bé Bảy, theo tên ông.”'],
      ['“Ruộng nhà ông bị nhiễm mặn ba vụ liền rồi.”', '“Hôm nay tớ đọc được một bài báo về lúa chịu mặn, hay lắm!”'],
      ['“Đồng nghiên cứu ơi, số liệu tuần này đẹp ghê!”', '“Cảm ơn cậu đã ở lại phòng Hoá với tớ tới tối.”'],
      ['“Sau này tớ học Nông học. Cậu phải về thăm ruộng đấy.”', '“Không có cậu chắc tớ nổ tung cả phòng Hoá rồi.”']],
    msg: { 3: ['Chậu Bé Bảy hôm nay cao thêm 2 phân! 🌱', 'Tớ vừa pha được dung dịch mới, mai cho cậu xem.'], 4: ['Ông tớ gọi, bảo ruộng lại mặn… buồn ghê.', 'Ngủ sớm đi, mai còn ghi số liệu.'], 5: ['Đồng nghiên cứu số 1 ơi, tớ nhớ cậu!', 'Cuối tuần về quê ngoại với tớ nữa không?'] },
    end: {
      A: ['Cánh đồng xanh lại', 'Ngọc đỗ ngành Nông học. Ruộng nhà ông Bảy trồng giống lúa chịu mặn hai đứa từng thử; trên bờ ruộng có tấm bảng gỗ nhỏ: “Thí nghiệm của Ngọc và đồng nghiên cứu số 1”.', 'Đồng nghiên cứu số 1 ơi, vụ lúa đầu tiên trên ruộng ông xanh rồi! Lên đại học tớ vẫn cần cậu ghi số liệu đấy.'],
      B: ['Chậu lúa Bé Bảy', 'Ngọc đỗ đại học, vẫn hay về thăm ông Bảy và gửi bạn ảnh chậu lúa “Bé Bảy”.', 'Chậu Bé Bảy năm nay trổ bông rồi đó! Nhớ những buổi chiều trong phòng Hoá ghê.'],
      C: ['Một mình trong phòng thí nghiệm', 'Ngọc vẫn làm thí nghiệm một mình tới tối mịt. Hai đứa chỉ còn gật đầu chào nhau ngoài hành lang.', 'Cảm ơn cậu hôm đó đã giúp tớ dọn khói trong phòng Hoá.'],
    },
  },
  nhien: {
    titles: ['Tiếng đàn trong phòng nhạc', 'Ba thành viên', 'Đêm Trung thu', 'Ngôi nhà rường', 'Đề nghị của người lạ', 'Buổi diễn “Nhà xưa kể chuyện”', 'Câu đối năm thứ ba'],
    talk: [['“Câu lạc bộ Nhạc dân tộc… hiện có một thành viên. Là tớ.”', '“Cậu nghe đàn tranh bao giờ chưa?”'],
      ['“Dây thứ mười sáu hơi chùng, cậu nghe ra không?”', '“Cụ tớ bảo: đàn hay là đàn biết chờ.”'],
      ['“Nhà tớ là nhà rường, cột gỗ mít hơn trăm năm tuổi.”', '“Áo dài trắng này của bà tớ đấy.”'],
      ['“Đừng kể ai chuyện tớ nhảy nhé… xấu hổ lắm.”', '“Bác cả lại về nói chuyện bán nhà.”'],
      ['“Cậu là thành viên thứ hai của câu lạc bộ, nhớ chưa?”', '“Có cậu nghe, tớ đàn không run nữa.”'],
      ['“Sau này về nhà rường, cửa luôn mở cho cậu.”', '“Tớ viết cho cậu một bài, tên là “Người nghe thứ nhất”.”']],
    msg: { 3: ['Hôm nay tớ đàn được trọn bài “Lưu thuỷ” rồi!', 'Cậu thích nghe bài gì, tớ tập cho.'], 4: ['Bác cả lại về… tớ sợ mất nhà lắm.', 'Tối nay cụ kể chuyện ngày xưa, tớ ghi âm gửi cậu nhé.'], 5: ['Về nhà rường ăn cơm với cụ nha, cụ dặn đấy.', 'Tớ nhớ cậu. Thật đấy, không phải câu trong bài hát đâu.'] },
    end: {
      A: ['Câu đối năm thứ ba', 'Nhà rường được giữ lại thành “Nhà xưa kể chuyện”, mỗi tháng một buổi đàn tranh. Trên cột nhà treo đôi câu đối mới cụ Trịnh viết; dòng lạc khoản ghi tên câu lạc bộ ba thành viên, có cả tên bạn.', 'Câu đối năm thứ ba có tên cậu đấy. Nhà xưa còn, là nhờ người nghe thứ nhất.'],
      B: ['Tiếng đàn ở phòng nhạc', 'Nhiên vào Nhạc viện. Ngôi nhà rường vẫn còn, dù bác cả chưa hết ý định bán.', 'Phòng nhạc giờ có mười thành viên rồi. Nhưng tớ vẫn nhớ hồi chỉ có tớ với cậu.'],
      C: ['Ngôi nhà đã bán', 'Nhà rường được bán đi. Nhiên ít đàn hơn, phòng nhạc thường khoá cửa.', 'Cảm ơn cậu đã từng ngồi nghe tớ đàn.'],
    },
  },
  mien: {
    titles: ['Cuốn sổ rơi ở thư viện', 'Câu lạc bộ đọc sách hai người', '“Gạo Phượng” là ai?', 'Biên tập viên', 'Truyện bị lộ', 'Chương mới viết bằng tên thật', 'Trang cuối'],
    talk: [['“…Suỵt. Thư viện.”', '“Cậu đứng che ánh sáng của tớ rồi.”'],
      ['“Cuốn này hay. Cầm lấy, trả sau.”', '“Tớ không giỏi nói chuyện. Tớ giỏi đọc thôi.”'],
      ['“Cậu đã đọc chương mới của “Gạo Phượng” chưa? À… tớ chỉ hỏi thế thôi.”', '“Ông Cẩn bảo tớ đọc hết nửa thư viện rồi.”'],
      ['“Bút đỏ của biên tập viên đâu? Sửa giúp tớ đoạn này.”', '“Mẹ tớ muốn tớ học Y. Tớ thì chỉ muốn viết.”'],
      ['“Cảm ơn cậu đã đọc tớ trước cả khi tớ dám ký tên.”', '“Hôm nay tớ nói được ba câu liền với người lạ đó!”'],
      ['“Trang đề tặng cuốn đầu tiên… tớ để dành rồi.”', '“Đọc xong nhớ chê thật lòng nhé, biên tập viên.”']],
    msg: { 3: ['Chương 12 xong rồi. Cậu đọc trước nhé.', 'Ngoài trời mưa, đọc sách là đúng nhất.'], 4: ['Mẹ tớ lại nhắc chuyện thi Y…', 'Tớ viết một nhân vật giống cậu. Đừng giận nha.'], 5: ['Biên tập viên ơi, mai thư viện nha!', 'Tớ chưa từng có ai để kể chuyện. Giờ thì có rồi.'] },
    end: {
      A: ['Trang cuối', S => (S.f.returned ? 'Miên in cuốn sách đầu tay bằng tên thật. Trang đề tặng ghi: “Gửi người đã trả lại cuốn sổ mà không mở ra.”' : 'Miên in cuốn sách đầu tay bằng tên thật. Trang đề tặng ghi: “Gửi biên tập viên đầu tiên của tớ.”'), 'Trang đề tặng là của cậu đấy. Cuốn tiếp theo, cậu vẫn là người đọc đầu tiên.'],
      B: ['Gạo Phượng vẫn viết', 'Miên đỗ ngành Văn học, vẫn viết dưới bút danh “Gạo Phượng”. Thỉnh thoảng bạn nhận được một chương mới trước khi đăng.', 'Chương mới đây. Đọc rồi chê giúp tớ nhé.'],
      C: ['Cuốn sổ khoá kín', 'Miên ngừng đăng truyện. Cuốn sổ bìa xanh nằm im trong ngăn bàn.', 'Có lẽ có những câu chuyện chỉ nên ở trong sổ thôi.'],
    },
  },
  lam: {
    titles: ['Bức tường sau căn tin', 'Người mẫu bất đắc dĩ', 'Dự án tranh tường của trường', 'Chiếc quạt giấy của mẹ', 'Thuê giàn giáo', 'Thư gọi thi năng khiếu', 'Phòng tranh nhỏ'],
    talk: [['“Đừng đứng đó, che mất ánh đèn rồi!”', '“Tay dính sơn thôi, không phải máu đâu.”'],
      ['“Cậu có khuôn mặt dễ vẽ ghê.”', '“Ngồi yên! …À, cậu chưa ngồi. Thôi được.”'],
      ['“Bố tớ bảo vẽ không ra tiền.”', '“Màu xanh này tớ pha mất ba ngày đấy.”'],
      ['“Mẹ tớ cũng vẽ. Ngày xưa.”', '“Bức tường này mà kín tranh thì đẹp lắm.”'],
      ['“Cảm ơn cậu đã cầm đèn cho tớ suốt mấy tháng.”', '“Hôm nay bố tớ hỏi bức tranh tường vẽ gì. Lần đầu đấy.”'],
      ['“Phòng tranh của tớ sau này, bức đầu tiên là cậu.”', '“Ngồi yên năm phút thôi, lần này thật!”']],
    msg: { 3: ['Hoàng hôn hôm nay màu cam y như tranh tớ vẽ.', 'Cậu có thích màu tím không? Hỏi vậy thôi.'], 4: ['Bố tớ lại cất hộp màu đi…', 'Tớ tìm thấy một tờ phác thảo của mẹ trong tủ.'], 5: ['Mai ra sân vẽ ngoài trời với tớ nhé!', 'Tớ vẽ cậu hôm nay, đẹp hơn ngoài đời đấy, hehe.'] },
    end: {
      A: ['Phòng tranh nhỏ', 'Lam đỗ Đại học Mỹ thuật. Chú Lực tự tay đóng cho con gái một phòng tranh nhỏ trước nhà; bức đầu tiên treo lên là chân dung bạn — người mẫu bất đắc dĩ năm lớp 10.', 'Người mẫu bất đắc dĩ ơi, bức đầu tiên trong phòng tranh là cậu đó. Nhớ về thăm.'],
      B: ['Bức tường còn đó', 'Lam học Sư phạm Mỹ thuật. Bức tranh tường sau căn tin vẫn còn, khoá sau nào cũng chụp ảnh ở đó.', 'Bức tường vẫn còn đấy. Có cả bóng cậu cầm đèn pin trong góc tranh.'],
      C: ['Hộp màu cất đi', 'Lam cất hộp màu, theo bố học nghề. Bức tường sau căn tin được quét vôi lại.', 'Tớ vẫn giữ cây cọ cũ. Biết đâu sau này.'],
    },
  },
  trung: {
    titles: ['47 giây', 'Kho dụng cụ thể dục', 'Bữa cơm lính', 'Bố về phép', 'Phiếu khám mắt', 'Những cách khác để phục vụ', 'Lễ tốt nghiệp, tư thế nghỉ'],
    talk: [['“Sao đỏ lớp 10A2. Đeo phù hiệu vào.”', '“Cổng đóng lúc 8 giờ. Không phải 8 giờ 1 phút.”'],
      ['“Đi đúng làn bên phải hành lang.”', '“…Con mèo đó không phải của tớ. Tớ chỉ cho nó ăn thôi.”'],
      ['“Ăn đủ, ngủ đủ, tập đủ. Bố tớ dạy vậy.”', '“Cơm hộp này tớ tự nấu. Lính phải tự lo.”'],
      ['“Bố tớ ở đơn vị, một năm về hai lần.”', '“Tớ muốn thi trường Sĩ quan. Từ năm lớp 3 rồi.”'],
      ['“Hôm nay cậu đến sớm hơn tớ 2 phút. Ghi nhận.”', '“Cảm ơn hôm đó cậu đã ngồi với tớ ở phòng y tế.”'],
      ['“Dậy sớm chạy bộ với tớ không? 5 giờ 30.”', '“Có nhiều cách để phục vụ. Cậu dạy tớ đấy.”']],
    msg: { 3: ['Dậy chưa? 5 giờ 45 rồi.', 'Hôm nay tớ chạy 5 cây số. Cậu?'], 4: ['Bố tớ gọi về. Ông chỉ hỏi điểm.', 'Mắt tớ dạo này mỏi lắm.'], 5: ['Mai 6 giờ 15 cổng trường nhé. Tớ chờ.', 'Cảm ơn. Không có gì. Chỉ muốn nói vậy thôi.'] },
    end: {
      A: ['Lễ tốt nghiệp, tư thế nghỉ', S => `Trung đỗ ${['Học viện Quân y', 'Đại học Phòng cháy chữa cháy', 'Đại học Sư phạm Thể dục thể thao'][S.path || 0]}. Hôm tốt nghiệp cậu đứng tư thế nghỉ, đọc to cuốn sổ sao đỏ: “Ghi nhận: ba năm không vi phạm. Ghi nhận thêm: cảm ơn.”`, 'Ghi nhận: ba năm không vi phạm. Ghi nhận thêm: cảm ơn.'],
      B: ['Sao đỏ về hưu', 'Trung đỗ một trường đại học gần nhà, vẫn dậy 5 giờ 30 mỗi sáng chạy bộ.', 'Tớ vẫn dậy đúng giờ. Còn cậu?'],
      C: ['Cổng trường lúc 8 giờ', 'Trung vẫn đứng ở cổng trường đến ngày cuối, nghiêm như hôm đầu. Hai đứa chưa bao giờ nói chuyện quá ba câu.', 'Chúc cậu đi đúng giờ ở mọi nơi.'],
    },
  },
  ha: {
    titles: ['Người trên sân thượng', 'Điềm báo hôm nay', 'Đêm mưa sao băng', 'Sổ ước', 'Mẹ ốm', 'Cuộc thi Olympic Thiên văn', 'Điều ước số 1'],
    talk: [['“Đám mây kia giống con cá voi không?”', '“Cung của cậu là gì? Đừng nói, để tớ đoán.”'],
      ['“Hôm nay sao Kim mọc sớm đấy.”', '“Tử vi bảo hôm nay tớ gặp quý nhân. Là cậu à?”'],
      ['“Mẹ tớ bán hàng ở chợ, tối mới về.”', '“Tớ muốn làm nhà thiên văn. Nghe xa xôi nhỉ.”'],
      ['“Mỗi tuần tớ viết một điều ước vào sổ.”', '“Ánh sáng ngôi sao kia đi mất trăm năm mới tới mắt mình đấy.”'],
      ['“Cảm ơn cậu đã cùng tớ ngắm sao băng.”', '“Hôm nay tớ không xem tử vi. Có cậu là đủ may rồi.”'],
      ['“Điều ước số 1 trong sổ… bí mật!”', '“Sau này tớ đặt tên một tiểu hành tinh theo tên cậu nhé.”']],
    msg: { 3: ['Tối nay trời quang lắm, nhìn lên đi!', 'Tử vi bảo cung cậu mai gặp may đó.'], 4: ['Mẹ tớ ho nhiều quá…', 'Tớ không ngủ được, ngồi đếm sao.'], 5: ['Ra núi sau trường ngắm hoàng hôn không?', 'Điều ước tuần này tớ viết về cậu đấy.'] },
    end: {
      A: ['Điều ước số 1', S => `Ngân Hà đỗ ngành Vật lý thiên văn. Trang đầu sổ ước — điều ước số 1, viết từ năm lớp 10 — được gạch bằng mực xanh: “Luôn là bạn của ${G.name}.” Bên cạnh ghi: “Đã thành sự thật.”${S.wishes ? ` Cuốn sổ có ${S.wishes} điều ước hai đứa cùng viết.` : ''}`, 'Điều ước số 1 thành sự thật rồi. Nhìn lên trời là nhớ cậu.'],
      B: ['Ngôi sao xa', 'Ngân Hà vào đại học trên thành phố. Thỉnh thoảng bạn nhận được ảnh chụp bầu trời đêm kèm một dòng: “Nhìn lên đi.”', 'Nhìn lên đi. Tớ cũng đang nhìn.'],
      C: ['Sổ ước bỏ dở', 'Ngân Hà nghỉ học thêm, ở nhà phụ mẹ. Cuốn sổ ước dừng ở trang thứ ba.', 'Chúc cậu luôn may mắn.'],
    },
  },
  linh: {
    titles: ['Phỏng vấn học sinh mới', 'Cộng tác viên', 'Tin đồn về anh Long', 'Đính chính', 'Điều tra quỹ lớp', 'Hộp hồ sơ của bố', 'Số báo cuối cùng'],
    talk: [['“Phóng viên báo tường đây! Cho tớ hỏi một câu thôi.”', '“Cậu có tin gì hot không?”'],
      ['“Tin nóng: căn tin sắp tăng giá bánh mì.”', '“Câu trích dẫn của cậu hôm trước được khen đấy.”'],
      ['“Một tin chưa có hai nguồn thì chưa phải tin.”', '“Bố tớ ngày xưa là nhà báo. Giờ ông chạy xe ôm.”'],
      ['“Sổ tay phóng viên của tớ ghi đủ sinh nhật cả trường đấy.”', '“Hôm nay ban biên tập họp, cậu đến nhé.”'],
      ['“Cảm ơn cậu hôm đó đã đứng cạnh tớ.”', '“Cộng tác viên số 1, tối nay nộp bài nhé!”'],
      ['“Số báo cuối cùng, tớ để trang nhất cho cậu.”', '“Sau này tớ làm nhà báo thật. Như bố.”']],
    msg: { 3: ['Tin nóng: mai có kiểm tra 15 phút đó!', 'Cậu có ảnh đẹp nào của trường không?'], 4: ['Tớ mở hộp hồ sơ cũ của bố… nhiều thứ lắm.', 'Có những tin mình biết mà không được viết.'], 5: ['Ban biên tập thiếu cậu là không chạy được đâu!', 'Cảm ơn cậu đã dạy tớ chậm lại một nhịp.'] },
    end: {
      A: ['Số báo cuối cùng', 'Linh đỗ ngành Báo chí. Số báo tường cuối khoá in một dòng nhỏ dưới tên ban biên tập: “Cộng tác viên số 1 — người dạy tớ kiểm tra hai nguồn.” Chú Dũng đóng khung số báo ấy treo trong nhà.', 'Cộng tác viên số 1: tớ nợ cậu một trang nhất. Mãi mãi.'],
      B: ['Báo tường khoá sau', 'Linh học Truyền thông, vẫn hay gửi bạn bản nháp để “kiểm tra hai nguồn”.', 'Bài này đọc giúp tớ nha. Nguồn thứ hai là cậu đấy.'],
      C: ['Tin đồn không đính chính', 'Báo tường ngừng ra sau một vụ đăng tin sai. Linh ít nói hẳn.', 'Có lẽ tớ vội quá. Xin lỗi.'],
    },
  },
  dat: {
    arrive: [10, 1],
    titles: ['Học sinh chuyển trường', 'Những thứ lần đầu', 'Không hát trong giờ Âm nhạc', 'Phòng nhạc sau giờ học', 'Paparazzi', 'Đêm văn nghệ cuối năm', 'Bài hát có tên bạn'],
    talk: [['“Đừng gọi tớ là KAN. Tớ là Khang.”', '“Cậu chỉ tớ đường ra căn tin được không? Không có ai đi theo là được.”'],
      ['“Xiên que ngon thật! Sao trước giờ không ai cho tớ ăn?”', '“Hôm nay tớ đi xe buýt một mình đấy.”'],
      ['“Giọng tớ đang vỡ. Hát lên nghe như vịt.”', '“Mẹ tớ lại gọi về, bảo quay lại sân khấu.”'],
      ['“Phòng nhạc buổi chiều yên ghê.”', '“Tớ đang viết một bài. Không phải để hát cho đám đông.”'],
      ['“Cảm ơn cậu đã che cho tớ khỏi đám chụp ảnh.”', '“Việc bình thường thứ tám: ngồi xổm ăn kem ở cổng trường. Xong!”'],
      ['“Bài hát mới có tên cậu đấy. Đừng nói ai nhé.”', '“Lần đầu tớ thấy hát là vui, không phải là việc.”']],
    msg: { 3: ['Hôm nay tớ tự mua bánh mì. Cô bán hàng không nhận ra tớ!', 'Cậu thích bài nào? Tớ đàn cho.'], 4: ['Mẹ tớ lại gọi về chuyện đi hát…', 'Ngoài cổng có người chụp ảnh, tớ đi cửa sau.'], 5: ['Phòng nhạc chiều nay nha, tớ có bài mới!', 'Việc bình thường thứ mười: có một người bạn thân. Xong rồi.'] },
    end: {
      A: ['Bài hát có tên bạn', 'Khang không quay lại làm ca sĩ nhí. Cậu học Sáng tác ở Nhạc viện; bài hát đầu tiên cậu đăng bằng giọng thật có tên bạn ngay trong lời.', 'Bài hát có tên cậu đấy. Lần này tớ hát bằng giọng thật của mình.'],
      B: ['Khang, không phải KAN', 'Khang thi vào một trường đại học bình thường, sống một cuộc sống bình thường — đúng như cậu muốn.', 'Hôm nay tớ đi xe buýt, không ai nhận ra. Tuyệt vời!'],
      C: ['Trở lại sân khấu', 'Khang theo mẹ quay lại sân khấu. Lâu lâu bạn thấy cậu trên tivi, vẫn cười như được dạy.', 'Lâu lâu nhớ những buổi chiều ở trường.'],
    },
  },
};
Object.assign(ST, ST2);
Object.assign(MEMO_SCENES, Object.fromEntries(Object.entries(ST2).flatMap(([id, D]) => D.titles.map((t, i) => [`st_${id}_${i + 1}`, { name: `${FRIENDS[id].name} · ${t}`, icon: ['sc_skip', 'sc_movie', 'm_cards', 'sc_hopph', 'b_hocba', 'sc_hsg', 'sc_totnghiep'][i], desc: `Chương ${i + 1} tuyến ${FRIENDS[id].name}: ${t}.` }]))));
Object.assign(MEMO_SCENES, {
  st_muoi_1: { name: 'Cô Mười · Phần cơm để dành', icon: 'sc_chua', desc: 'Cô Mười căn tin để phần cơm cho anh Long mỗi trưa.' },
  st_muoi_2: { name: 'Cô Mười · Chuỗi đồ ăn nhanh', icon: 'sc_hopph', desc: 'Căn tin của cô Mười có nguy cơ bị thay bằng chuỗi đồ ăn nhanh.' },
  st_muoi_3: { name: 'Cô Mười · Căn tin ở lại', icon: 'sc_trungthu', desc: 'Cả nhóm bạn cùng giữ lại căn tin của cô Mười.' },
  st_may_1: { name: 'Chị Mây · Ca làm thêm đầu tiên', icon: 'sc_movie', desc: 'Làm thêm ở tiệm trà sữa Mây.' },
  st_may_2: { name: 'Chị Mây · Đêm nhạc mộc', icon: 'sc_trungthu', desc: 'Đêm nhạc mộc kéo khách về tiệm trà sữa Mây.' },
  st_may_3: { name: 'Chị Mây · Lời khuyên trước kỳ thi', icon: 'b_hocba', desc: 'Chị Mây kể chuyện bỏ đại học về mở tiệm.' },
  st_can_1: { name: 'Ông Cẩn · Ván cờ tướng', icon: 'm_cards', desc: 'Thắng ông Cẩn một ván cờ tướng trong thư viện.' },
  st_can_2: { name: 'Ông Cẩn · Thư viện bị chia đôi', icon: 'sc_hopph', desc: 'Nửa thư viện thành phòng máy tính.' },
  st_can_3: { name: 'Ông Cẩn · Bàn cờ gỗ', icon: 'sc_totnghiep', desc: 'Thư viện số ra đời; ông Cẩn tặng bàn cờ gỗ.' },
});

/* ---------- khung chương gọn ---------- */
const stTitle = id => `Chương ${stS(id).ch + 1} · ${ST[id].titles[stS(id).ch]}`;
// cắt cảnh tại chỗ có nhiều người: bạn chính đứng cạnh mình, others (mã bạn hoặc { look } của NPC) đứng xếp sau
function stCutN(id, others, lines, extra) {
  const ids = [id].concat(others || []), m = MAPS[G.map], side = G.x + 20 + 22 * ids.length < m.pw - 10 ? 1 : -1;
  const actors = ids.map((f, i) => Object.assign(typeof f === 'string' ? stA(f) : Object.assign({}, f), { x: G.x + side * (20 + 22 * i), y: G.y + (i % 2) * 6, dir: side > 0 ? 1 : 2 }));
  return playCut(Object.assign({ inPlace: true, bars: true, title: stTitle(id), actors, hide: ids.filter(f => typeof f === 'string').flatMap(stHide), steps: [{ fn: () => { G.dir = side > 0 ? 2 : 1; } }].concat(stL(lines)) }, extra || {}));
}
// một chương: cắt cảnh → một câu hỏi → lựa chọn [nhãn, lời đáp, +thân, +tin, cờ] → after(k) → xong chương; after trả 'wait' thì hoãn 3 ngày
async function stBeat(id, lines, q, opts, more) {
  more = more || {}; RT.lock = true;
  if (lines) await stCutN(id, more.others, lines);
  let k = -1;
  if (q) {
    k = await UI.ask(FRIENDS[id].name, `<p>${q}</p>`, opts.map(o => o[0]), { who: stWho(id) });
    const o = opts[k] || opts[opts.length - 1];
    if (o[1]) await stAsk(id, o[1], ['…']);
    if (o[2]) addFriend(id, o[2]);
    if (o[3]) stTr(id, o[3]);
    if (o[4]) stSet(id, o[4]);
  }
  if (more.after && (await more.after(k)) === 'wait') { stS(id).wait = G.day + 3; RT.lock = false; UI.hud(); return k; }
  stDone(id); return k;
}
// đi cùng bạn tới chỗ khác rồi diễn cảnh ở đó
async function stTrip(id, map, x, y, label, others, lines) {
  RT.lock = false; if (G.ride) dismount(true);
  await goPlace(map, x, y, 2, 30, label); RT.lock = true;
  await stCutN(id, others, lines);
}
// bạn khác đi cùng cảnh nếu đã quen (≥ n tim, còn đi học)
const stPal = (f, n) => stHere(f) && hearts(f) >= (n || 1) && !grudge(f);
// tin “nóng” cho ngày mai: lễ hội, bài kiểm tra, sinh nhật bạn
function stTomorrow() {
  const d = G.day + 1, F = FESTIVALS.find(f => isDate([f.season, f.day], d)), T = upcomingTests().find(t => t.day === d), B = Object.keys(FRIENDS).filter(f => stHere(f) && isDate(FRIENDS[f].bday, d));
  return F ? `mai là ${F.name}!` : T ? `mai kiểm tra ${SUBJ[T.subj].name}, ôn đi!` : B.length ? `mai là sinh nhật ${B.map(f => FRIENDS[f].name).join(', ')}.` : null;
}

/* ---------- chỗ đứng ngoài giờ học ---------- */
const stOff = f => !G || meetToday(f) || isComp(f) || tetTime() || !stHere(f);
const afterSch = (b) => schoolToday() && inWin(G.time, schoolEndT(), b || 1050);
const ST_PLACE = {
  ngoc: () => afterSch(1110),
  nhien: () => afterSch(1110),
  dat: () => stS('dat').ch >= 3 && afterSch(1110),
  mien: () => (schoolToday() ? yardTime() || afterSch(1110) : inWin(G.time, 480, 660)),
  lam: () => afterSch(1110) && !raining(),
  trung: () => schoolToday() && inWin(G.time, 380, CFG.GATE_TIME + 10),
  linh: () => afterSch(1110),
  ha: () => inWin(G.time, 990, 1100) && !raining(),
};
const stAt = f => !stOff(f) && ST_PLACE[f]();
function buildStory2() {
  // đang tụ chơi ngoài sân (yardPos) thì không đứng ở chỗ riêng
  const add = (id, fid, map, x, y, dir, label, where) => NPCS.push({ id, fid, name: FRIENDS[fid].name, look: fid, outfit: () => friendOutfit(fid), map, x, y, dir,
    vis: () => stAt(fid) && !sceneHides(id) && !yardPos(fid), label: () => `${FRIENDS[fid].name} — ${label}`, act: () => ACT.friend(fid, where || 'school') });
  add('ng_lab', 'ngoc', 'lab', 58, 104, 0, 'đang làm thí nghiệm sau giờ học');
  add('nh_nhac', 'nhien', 'nhac', 52, 104, 0, 'đang đàn tranh trong phòng nhạc');
  add('kh_nhac', 'dat', 'nhac', 232, 100, 1, 'đang ôm đàn ghi-ta viết nhạc');
  add('mi_lib', 'mien', 'thuvien', 70, 142, 3, 'đang đọc sách ở thư viện');
  add('la_wall', 'lam', 'school', 24, 96, 3, 'đang vẽ lên bức tường sau căn tin');
  add('tr_gate', 'trung', 'school', 318, 372, 0, 'sao đỏ trực cổng');
  add('li_board', 'linh', 'school', 186, 118, 3, 'đang dán báo tường ở bảng tin');
  add('ha_nui', 'ha', 'nui', 292, 276, 3, 'đang ngồi ngắm trời trên núi', 'nui');
  // ông Cẩn thay cô thủ thư
  const L = NPCS.find(n => n.id === 'thuthu');
  if (L) Object.assign(L, { name: 'Ông Cẩn', look: 'ongCan', label: () => 'Ông Cẩn — thủ thư', act: () => canAct() });
}

/* ============================== NGỌC ============================== */
const NG_MIX = [['Pha loãng axit thì làm thế nào?', ['Rót từ từ axit vào nước', 'Rót nước vào axit', 'Đổ cả hai vào cùng lúc']], ['Vỏ trứng nghiền chủ yếu là chất gì?', ['Canxi cacbonat', 'Natri clorua', 'Đường glucozơ']],
  ['Lá lúa vàng úa thường do thiếu chất gì?', ['Đạm (nitơ)', 'Muối ăn', 'Nước đá']], ['Đo độ mặn của đất thì cần làm gì trước?', ['Hoà đất với nước cất rồi đo', 'Nếm thử', 'Phơi đất thật khô']]];
const ngC1 = () => stBeat('ngoc', ['Khụ khụ… xin lỗi, xin lỗi! Tớ cho hơi nhiều tro bếp.', '@Cậu làm gì mà khói bay mù cả phòng thế?', 'Tớ là Ngọc, 10A2. Tớ đang thử làm phân bón từ vỏ trứng với tro bếp. Chậu lúa của ông tớ dạo này vàng lá lắm.'],
  'Ngọc lau vội vết tro trên má, mắt vẫn sáng rực.', [['Ngầu đấy! Cần phụ không?', '“Thật á? Vậy chiều nào cũng ghé nhé, tớ đang thiếu người ghi số liệu!”', 6, 5], ['Cẩn thận kẻo cô bắt đấy', '“Ừ… tớ dọn sạch trước khi cô thấy. Cảm ơn cậu đã nhắc.”', 3]]);
const ngC2 = () => stBeat('ngoc', ['Hôm nay thử công thức số 7. Cậu đọc quy trình giúp tớ nhé, trợ lý!'], null, null, { after: async () => {
  const ok = await stQuiz('ngoc', 'Trợ lý thí nghiệm', NG_MIX.slice(0, 3));
  await stAsk('ngoc', ok >= 2 ? '“Chuẩn từng bước! Từ giờ cậu là trợ lý chính thức của phòng Hoá.”' : '“Hơi run tay chút thôi, lần sau sẽ quen. Vẫn là trợ lý của tớ nhé!”', ['Ừ!']);
  addFriend('ngoc', 4 + ok); stTr('ngoc', 5); addStat('hoa', 1 + ok); stSet('ngoc', 'lab'); advanceTime(30);
  UI.toast('Mở khoá: mỗi tuần làm trợ lý thí nghiệm cho Ngọc (+Hoá, +Sinh).', 'good');
} });
const ngC3 = () => stBeat('ngoc', ['Giới thiệu với cậu: Bé Bảy! Chậu lúa lấy giống từ ruộng ông tớ.', 'Tớ đặt theo tên ông Bảy. Ông bảo lúa cũng như người, cần có ai trò chuyện.', 'À, cái này tặng cậu: đèn học tớ tự lắp từ pin cũ với vỏ lon. Học khuya đỡ mỏi mắt.'],
  'Ngọc đặt cái đèn nhỏ vào tay bạn.', [['Cảm ơn! Tối nào tớ cũng dùng', '“Hì, nhớ báo cáo số giờ học cho tớ ghi số liệu nhé!”', 5, 5], ['Ơ… cái này có nổ không đấy?', '“Lần này tớ tính kỹ rồi mà! …Chắc vậy.”', 3]],
  { after: () => { stSet('ngoc', 'lamp'); UI.toast('Mở khoá: đèn học của Ngọc — học ở bàn sau 20:00 đỡ tốn 3 thể lực.', 'good'); } });
async function ngC4() {
  RT.lock = true;
  const c = await stAsk('ngoc', '“Chiều nay tớ về quê ngoại thăm ông, ruộng ông ở gần biển, đi tàu một lúc là tới. Cậu đi cùng không?”', ['Đi chứ!', 'Hôm khác nhé']);
  if (c !== 0) { stS('ngoc').wait = G.day + 2; RT.lock = false; return; }
  await stTrip('ngoc', 'bien', 300, 160, 'Theo Ngọc về quê ngoại ven biển…', [{ look: 'ongBay' }], [[1, 'Bạn của cái Ngọc đấy à? Ra đây ông chỉ cho.'], [1, 'Ba vụ rồi, nước mặn tràn vào. Lúa trổ được nửa bông thì cháy.'], 'Ông ơi, cháu sẽ tìm được giống lúa chịu mặn. Cháu hứa.', [1, 'Ừ. Ông tin hai đứa.']]);
  return stBeat('ngoc', null, '“Tớ muốn làm đề tài khoa học kỹ thuật về lúa chịu mặn cho ruộng ông. Cậu… làm cùng tớ nhé?”', [['Đội hai người, chốt!', '“Chốt! Đồng nghiên cứu số 1!”', 6, 10, 'khkt'], ['Tớ sợ không giúp được gì', '“Cậu chỉ cần ở đó thôi cũng được mà.”', 3, 0, 'khkt']],
    { after: () => { addStat('nongsan', 2); addStat('sinh', 2); useStam(8, true); advanceTime(90); } });
}
const ngC5 = () => stBeat('ngoc', ['Ba đêm nay tớ ngủ có bốn tiếng. Còn hai tuần nữa là thi rồi, phải chạy thêm mười mẫu đất nữa!', '@Cậu xanh như tàu lá rồi đấy.', 'Tớ không sao! …Khụ.'],
  'Ngọc dụi mắt, tay vẫn cầm ống nghiệm.', [['Nghỉ một hôm đi. Đội hai người, tớ chạy mẫu thay', '“…Ừ. Cảm ơn cậu, đồng nghiên cứu.”', 5, 10], ['Ừ, thức tiếp, phải thắng!', '“Đúng! …Mà sao đầu tớ quay quay thế này.”', 2, -5]],
  { after: k => { if (k === 0) { useStam(10); addStat('hoa', 2); } } });
const ngC6 = () => stBeat('ngoc', ['Sáng nay… chậu đối chứng bị đổ. Cả mô hình hỏng hết rồi.', 'Ban giám khảo đến lúc 9 giờ. Tớ phải làm sao đây?'],
  'Ngọc đứng lặng giữa đống đất vương vãi.', [['Trình bày thật: mô hình hỏng, nhưng số liệu ba tháng là thật', '“…Ừ. Số liệu là thật. Cậu ghi từng con số mà.”', 6, 15, 'award'], ['Lấy tạm số liệu đẹp trên mạng cho kịp', '“Không… đó không phải là thí nghiệm của tụi mình.”', 1, -10]],
  { after: async k => { if (k !== 0) return; await stAsk('ngoc', '“Giải Ba cấp tỉnh! Giám khảo bảo: số liệu thật quý hơn mô hình đẹp.”', ['Tuyệt vời!']); addMoney(300000); addConduct(0.5, 'giải Ba khoa học kỹ thuật cấp tỉnh cùng Ngọc'); } });

/* ============================== NHIÊN ============================== */
const NH_NOTES = [['Nhạc dân tộc dùng thang âm ngũ cung — gồm mấy âm?', ['Năm âm: hò, xự, xang, xê, cống', 'Bảy âm như đô rê mi', 'Ba âm']], ['Đàn tranh thường có bao nhiêu dây?', ['16 dây', '6 dây', '1 dây']], ['Đàn bầu có mấy dây?', ['1 dây', '4 dây', '16 dây']]];
const nhC1 = () => stBeat('nhien', ['…(tiếng đàn tranh ngừng lại)', 'A, xin lỗi. Tớ tưởng giờ này không còn ai. Tớ là Nhiên, 10A4.', 'Đây là câu lạc bộ Nhạc dân tộc. Hiện có… một thành viên. Là tớ.'],
  'Nhiên ôm cây đàn, nhìn bạn chờ đợi.', [['Cho tớ vào câu lạc bộ với!', '“Thật không? …Vậy là hai thành viên rồi!”', 6, 5, 'club'], ['Tớ chỉ đứng nghe thôi', '“Nghe thôi cũng được. Lâu lắm rồi mới có người nghe.”', 3]]);
async function nhC2() {
  RT.lock = true;
  const pool = Object.keys(FRIENDS).filter(f => f !== 'nhien' && stPal(f));
  if (!pool.length) { stS('nhien').wait = G.day + 3; RT.lock = false; return stAsk('nhien', '“Thầy bảo câu lạc bộ dưới ba người là giải thể… Cậu quen ai thích nghe nhạc không? Rủ giúp tớ nhé.”', ['Để tớ hỏi thử']); }
  const k = await pickPerson('Rủ ai vào câu lạc bộ?', '<p>“Thầy bảo dưới ba thành viên là giải thể. Cậu rủ giúp tớ một người nhé?”</p>', friendPeople(pool), 'Để sau');
  if (k < 0) { stS('nhien').wait = G.day + 1; RT.lock = false; return; }
  const p = pool[k]; stS('nhien').club3 = p; addFriend(p, 2, true);
  await stCutN('nhien', [p], [`Chào ${FRIENDS[p].name}! Ba thành viên rồi, câu lạc bộ sống lại rồi!`, [1, 'Tớ không biết đàn đâu nhé… nhưng nghe thì được.'], 'Vậy kiểm tra nhạc lý nhẹ nhàng thôi nha!']);
  return stBeat('nhien', null, null, null, { after: async () => { const ok = await stQuiz('nhien', 'Nhạc lý nhập môn', NH_NOTES); addStat('vannghe', 1 + ok); addFriend('nhien', 4 + ok); stTr('nhien', 5); } });
}
const nhC3 = () => stBeat('nhien', ['Hôm Trung thu… sau sân khấu múa lân… cậu thấy tớ rồi, đúng không?', '@Thấy gì cơ? À — cậu nhảy theo nhạc K-pop! Đẹp lắm luôn.', 'Suỵt! Đừng nói với ai nhé. Ai cũng nghĩ tớ chỉ biết đàn tranh với áo dài thôi.'],
  'Nhiên đỏ bừng mặt.', [['Bí mật của hai đứa. Hôm nào dạy tớ một đoạn nhé!', '“…Thật á? Ừ! Nhưng cậu mà kể là tớ đàn bài buồn nhất cho cậu nghe đấy.”', 6, 10, 'kpop'], ['Kể cho cả lớp nghe, vui mà', '“…Tớ tưởng cậu khác mọi người.”', -4, -10]]);
async function nhC4() {
  RT.lock = true;
  const c = await stAsk('nhien', '“Nhà tớ đang quét dọn nhà rường. Cậu về phụ tớ một buổi không? Cụ tớ muốn gặp thành viên câu lạc bộ.”', ['Đi chứ!', 'Hôm khác nhé']);
  if (c !== 0) { stS('nhien').wait = G.day + 2; RT.lock = false; return; }
  await stTrip('nhien', 'song', 420, 72, 'Theo Nhiên về ngôi nhà rường…', [{ look: 'cuTrinh' }, { look: 'bacCa' }], [[1, 'Cháu là bạn đàn của con Nhiên đấy à? Vào đây, vào đây.'], [2, 'Cụ ơi, người ta trả giá cao lắm rồi. Nhà cũ dột nát, bán đi chia cho con cháu.'], { wait: 500 }, [1, '…'], 'Cụ không nói gì. Cụ chỉ viết một chữ lên giấy dó.', '@Chữ gì vậy?', 'Chữ “Nhẫn”.']);
  return stBeat('nhien', null, '“Bác cả muốn bán nhà. Cụ thì chỉ viết chữ “Nhẫn”. Cậu nghĩ tớ nên làm gì?”', [['Làm cho mọi người thấy ngôi nhà này đáng giữ', '“…Ừ. Tớ sẽ không chỉ ngồi chờ nữa.”', 6, 10, 'house'], ['Nhà cũ thì bán cũng phải thôi', '“…Có lẽ cậu đúng. Chỉ là tớ buồn thôi.”', 2, -5]],
    { after: () => { addStat('su', 2); advanceTime(90); } });
}
const nhC5 = () => stBeat('nhien', ['Hôm qua có người lạ đến xem nhà. Họ muốn mua để dỡ ra, chở gỗ đi làm khu nghỉ dưỡng.', 'Bác cả gật gù rồi. Tớ còn chưa nghĩ ra cách gì cả…'],
  'Nhiên siết chặt dây đàn.', [['Quay video nhà rường, đàn ngay trong nhà, đăng lên mạng!', '“Để mọi người thấy nhà xưa vẫn đang sống… Hay đấy!”', 6, 10, 'online'], ['Mặc cả giá cao hơn đi', '“Tớ không muốn bán nó, dù giá bao nhiêu.”', 2, -5]]);
async function nhC6() {
  RT.lock = true;
  const pals = ['linh', 'dat', stS('nhien').club3].filter((f, i, a) => f && a.indexOf(f) === i && stPal(f)).slice(0, 2);
  await stTrip('nhien', 'song', 420, 72, 'Tới buổi diễn “Nhà xưa kể chuyện”…', [{ look: 'cuTrinh' }, { look: 'bacCa' }].concat(pals), ['Kính thưa mọi người, đây là buổi diễn “Nhà xưa kể chuyện”!', { wait: 800 }].concat(pals.length ? [[3, 'Video tối qua được mười nghìn lượt xem đó! Ngoài ngõ người ta đứng kín rồi.']] : [],
    [[2, '…Bao nhiêu người đến nghe đàn trong nhà mình thế này à.'], [1, 'Nhẫn là thế đấy, con ạ. Đợi đến lúc con cháu hiểu.'], [2, 'Thôi… nhà này giữ lại. Con không bán nữa.']]));
  return stBeat('nhien', null, '“Giữ được rồi… Cảm ơn cậu, thành viên thứ hai.”', [['Cả câu lạc bộ cùng làm mà', '', 6, 10, 'saved']], { after: () => { addStat('vannghe', 3); for (const f of pals) addFriend(f, 3, true); advanceTime(90); } });
}

/* ============================== MIÊN ============================== */
const miC1 = () => stBeat('mien', ['@(Dưới gầm bàn thư viện có một cuốn sổ bìa xanh. Trang đầu ghi: “ĐỪNG ĐỌC.”)', '…Cuốn sổ đó. Của tớ.'],
  'Một cô bạn đeo kính tròn đứng sau lưng bạn, tay nắm chặt quai cặp. Đó là Miên, 10A3.', [['Trả lại ngay — tớ chưa mở ra đâu', '“…Cảm ơn. Thật đấy.”', 6, 10, 'returned'], ['Tớ lỡ đọc vài trang rồi… hay lắm!', '“…Cậu đọc rồi à. Ừ. Thôi.”', 2, -5, 'peek']]);
const miC2 = () => stBeat('mien', ['Cậu… có muốn đọc chung không? Mỗi tuần một cuốn. Rồi kể cho nhau nghe.', 'Câu lạc bộ đọc sách. Hai người. Tớ không giỏi rủ người khác lắm.'],
  'Miên đẩy một cuốn sách sang phía bạn.', [['Mỗi tuần một cuốn, hứa!', '“…Ừ. Tuần này cuốn này.”', 5, 5, 'club'], ['Tớ đọc chậm lắm…', '“Không sao. Tớ đợi được.”', 4, 0, 'club']],
  { after: () => UI.toast('Mở khoá: mỗi tuần đọc chung một cuốn sách với Miên (+Văn, hồi thể lực).', 'good') });
const miC3 = () => stBeat('mien', ['@Cả trường đang đọc truyện “Mùa phượng không tên” của “Gạo Phượng” trên diễn đàn trường. Cậu đọc chưa?', '…', '@Khoan. Câu này… y hệt câu trong cuốn sổ bìa xanh!', 'Suỵt! …Là tớ. “Gạo Phượng” là tớ.'],
  'Miên cúi gằm mặt, giọng nhỏ như muỗi.', [['Tớ giữ bí mật. Mà tớ là fan đấy!', '“…Fan á? Tớ có fan á?”', 6, 10, 'secret'], ['Cả trường phải biết chứ, ngầu thế mà!', '“Đừng… làm ơn.”', -3, -10]]);
const miC4 = () => stBeat('mien', ['Chương này tớ viết mãi không xong. Cậu đọc rồi gạch đỏ giúp tớ được không?', 'Như biên tập viên ấy. Tớ cần một người đọc thật lòng.'],
  'Miên đưa bạn cây bút đỏ.', [['Nhận chức biên tập viên!', '“Vậy biên tập viên cũng được tớ sửa bài văn lại nhé, đổi công.”', 5, 10, 'editor'], ['Tớ chỉ khen thôi được không?', '“Khen không giúp tớ viết hay hơn đâu. Nhưng cảm ơn.”', 3, 0, 'editor']],
  { after: () => { addStat('van', 2); UI.toast('Mở khoá: mỗi tuần nhờ Miên sửa bài văn (+Văn).', 'good'); } });
const miC5 = () => stBeat('mien', ['Có người chụp được cuốn sổ của tớ, đăng lên nhóm trường. Giờ ai cũng biết “Gạo Phượng” là tớ.', 'Tệ hơn… nhân vật “cô lớp phó lạnh lùng” trong truyện, ai cũng bảo là Vy. Vy giận lắm.'],
  'Miên run run.', [['Đi cùng tớ, mình đến xin lỗi Vy', '', 4, 5], ['Kệ đi, rồi mọi người sẽ quên', '“…Ừ. Chắc vậy.”', 1, -5]],
  { after: async k => {
    if (k !== 0) return 'wait';
    if (stS('mien').tr < 45) { await UI.ask('Vy', '<p>“Xin lỗi thì để làm gì? Cả trường cười vào mặt tớ rồi.”</p><p class="dim">Vy chưa nguôi. Miên cần tin bạn hơn nữa (Tin tưởng 45) — vài hôm nữa thử lại.</p>', ['…'], { who: { look: 'vy' } }); return 'wait'; }
    await UI.ask('Vy', '<p>“…Nhân vật đó cuối truyện có bạn thân, đúng không? Thì… viết tiếp đi. Nhưng cho tớ đọc trước.”</p>', ['Cảm ơn Vy!'], { who: { look: 'vy' } });
    addFriend('vy', 2, true);
  } });
const miC6 = () => stBeat('mien', ['Tớ viết xong chương mới rồi. Lần này tớ ký tên thật: Lê Ngọc Miên.', 'Mẹ tớ đọc được rồi…', [1, 'Cháu là biên tập viên của con bé đấy à?'], [1, 'Cô cứ nghĩ con gái cô chỉ biết cắm mặt vào sách. Hoá ra nó viết được thế này.'], [1, 'Thi Y hay thi Văn… cô để con tự chọn.'], 'Mẹ…'],
  null, null, { others: [{ look: 'mienMom' }], after: () => { addFriend('mien', 6); stTr('mien', 10); stSet('mien', 'realname'); addStat('van', 3); } });

/* ============================== LAM ============================== */
const LA_STILL = [['Mũi ngứa quá…', ['Cố nhịn, mặt không đổi sắc', 'Gãi một cái thôi', 'Hắt xì luôn']], ['Lam bảo “cười nhẹ thôi”.', ['Nhếch mép thật khẽ', 'Cười toe hết cỡ', 'Nháy mắt với Lam']], ['Một con muỗi đậu lên tay.', ['Kệ nó, giữ nguyên tư thế', 'Đập cái bốp', 'Nhảy dựng lên']]];
const laC1 = () => stBeat('lam', ['@(Sau căn tin, có ai đang vẽ lên bức tường cũ dưới ánh đèn điện thoại chập chờn.)', 'Ơ! Đừng mách thầy giám thị nhé. Tớ là Lam, 10A4.', 'Đèn điện thoại sắp hết pin rồi… tớ chưa vẽ xong cánh chim.'],
  'Lam nheo mắt nhìn bức tường tối om.', [['Cầm đèn pin soi giúp cậu', '“Cậu… tốt ghê. Đứng yên đó nhé, đừng run tay!”', 6, 10], ['Vẽ lên tường là bị kỷ luật đấy', '“Tớ xin phép cô hiệu phó rồi mà. Cô bảo “cứ vẽ, đừng để ai thấy”. Lạ nhỉ.”', 2]],
  { after: k => { if (k === 0) addStat('kheotay', 1); } });
const laC2 = () => stBeat('lam', ['Ngồi xuống đây. Đừng hỏi, cứ ngồi.', '@Để làm gì?', 'Tớ cần người mẫu. Người mẫu không được cử động. Bắt đầu!'], null, null, { after: async () => {
  const ok = await stQuiz('lam', 'Người mẫu bất đắc dĩ', LA_STILL);
  gAdd(ok >= 2 ? 'tranh4' : 'tranh3');
  await stAsk('lam', ok >= 2 ? '“Xong! Đẹp nhất từ trước tới giờ. Tặng cậu đấy, người mẫu!”' : '“Cậu cử động như con sâu ấy… nhưng tranh vẫn tặng cậu.”', ['Cảm ơn!']);
  addFriend('lam', 4 + ok); stTr('lam', 5); advanceTime(40);
  UI.toast('Lam tặng bạn bức chân dung (đã bỏ vào túi). Mở khoá: mỗi tuần ra sân vẽ ngoài trời cùng Lam.', 'good');
} });
const laC3 = () => stBeat('lam', ['Trường có cuộc thi “Không gian xanh”. Tớ muốn xin vẽ chính thức cả bức tường sau căn tin.', 'Nhưng cô hiệu phó bảo phải có chữ ký các bạn ủng hộ.'],
  'Lam chìa ra tờ giấy trắng tinh.', [['Để tớ đi xin chữ ký các bạn', '', 3], ['Thôi, vẽ lén vẫn hay hơn', '“…Ừ. Chắc vậy.”', 1, -5]],
  { after: async k => {
    if (k !== 0) return 'wait';
    const n = Object.keys(FRIENDS).filter(f => f !== 'lam' && stPal(f)).length;
    if (n < 4) { await stAsk('lam', `“Mới có ${n} chữ ký… Cần ít nhất 4 người quen ủng hộ.”`, ['Tớ sẽ quen thêm bạn']); return 'wait'; }
    await stAsk('lam', `“${n} chữ ký! Cô hiệu phó duyệt rồi! Bức tường là của tụi mình!”`, ['Tuyệt!']); stSet('lam', 'mural'); stTr('lam', 10); addStat('kheotay', 2);
  } });
async function laC4() {
  RT.lock = true;
  const c = await stAsk('lam', '“Ghé nhà tớ lấy thêm màu nhé? Giờ này bố tớ đi làm chưa về đâu.”', ['Đi thôi', 'Hôm khác nhé']);
  if (c !== 0) { stS('lam').wait = G.day + 2; RT.lock = false; return; }
  await stTrip('lam', 'town', 470, 152, 'Theo Lam về nhà lấy màu…', [{ look: 'lamDad', hidden: true }], ['Đây là chiếc quạt giấy mẹ tớ vẽ. Mẹ mất năm tớ lên sáu.', 'Từ đó bố cất hết màu vẽ. Bố bảo vẽ chỉ làm người ta buồn.', { fn: sc => { sc.actors[1].hidden = false; } }, [1, 'Lam! Lại bày màu ra đấy à?'], { wait: 400 }, [1, '…Cái quạt đó. Con lấy ra làm gì?']]);
  return stBeat('lam', null, 'Lam nhìn bạn, tay ôm chặt chiếc quạt.', [['Khuyên Lam cho bố xem tranh của cậu ấy', '“…Bố ơi, con muốn cho bố xem cái này.”', 6, 10, 'fan'], ['Kéo Lam đi cho yên chuyện', '“…Ừ. Đi thôi.”', 2, -5]], { after: () => advanceTime(60) });
}
const laC5 = () => stBeat('lam', ['Bức tường cao bốn mét. Phần trên tớ không với tới được.', 'Thuê giàn giáo mất 100.000 đồng một tuần… tớ chỉ có 40.000.'],
  'Lam đếm lại mấy tờ tiền lẻ.', [['Góp tiền thuê giàn giáo (100.000đ)', '“Cậu… tớ sẽ trả bằng một bức tranh to nhất!”', 5, 10, 'scaffold'], ['Rủ cả nhóm khiêng thang tre', '“Ý hay! Mỏi tay chút thôi.”', 4, 5, 'scaffold']],
  { after: k => { if (k === 0) addMoney(-Math.min(G.money, 100000)); else useStam(10, true); addStat('kheotay', 2); } });
const laC6 = () => stBeat('lam', ['Thư gọi thi năng khiếu Đại học Mỹ thuật! Nhưng bố tớ chưa đồng ý…', { wait: 500 }, [1, '…Bức tranh tường sau căn tin là con vẽ à?'], [1, 'Cánh chim này… mẹ con cũng hay vẽ cánh chim y như thế.'], [1, 'Đi thi đi con. Bố chở.']],
  null, null, { others: [{ look: 'lamDad' }], after: () => { addFriend('lam', 6); stTr('lam', 10); stSet('lam', 'letter'); } });

/* ============================== TRUNG ============================== */
const trC1 = () => stBeat('trung', ['Dừng lại. Sao đỏ lớp 10A2.', G.daily.late ? 'Cậu vào cổng trễ 47 giây. Tớ phải ghi tên.' : 'Hôm qua cậu vào cổng sát giờ, chỉ còn 47 giây nữa là muộn. Tớ có ghi lại.', 'Tớ là Trung. Đúng giờ là tôn trọng người khác.'],
  'Trung gõ bút vào cuốn sổ sao đỏ.', [['Cảm ơn đã nhắc, mai tớ dậy sớm hơn', '“…Ghi nhận.”', 5, 5], ['47 giây mà cũng ghi à?', '“Quy định là quy định.”', 2]]);
const trC2 = () => stBeat('trung', ['@(Trong kho dụng cụ thể dục có tiếng mèo kêu. Trung đang ngồi xổm, đút cho một con mèo mướp từng miếng cá khô.)', '…Đóng cửa lại. Nhanh.', 'Nó bị thương ở chân. Mang động vật vào trường là vi phạm nội quy. Tớ biết.'],
  'Trung nhìn bạn, lần đầu trông không nghiêm chút nào.', [['Giữ bí mật, mai tớ mang thêm hộp sữa', '“…Cảm ơn. Nó tên Bốn Bảy. Như 47 giây.”', 6, 15, 'cat'], ['Sao đỏ mà cũng phạm quy à?', '“…Ừ. Tớ sẽ tự lên báo với thầy.”', 2, -5]]);
const trC3 = () => stBeat('trung', ['Cơm hộp. Tớ tự nấu. Bố dạy: lính phải tự lo cho mình.', 'Cậu ăn bánh mì suốt thế là thiếu chất. Ăn chung đi.'],
  'Trung đẩy nửa hộp cơm sang.', [['Cảm ơn! Ngon thật đấy', '“Mai tớ nấu nhiều hơn. Còn nữa: sáng sớm tập thể dục với tớ. Đi không?”', 5, 5, 'drill'], ['Tớ không ăn rau đâu', '“Lính không kén ăn. …Thôi, ăn trứng đi.”', 3, 0, 'drill']],
  { after: () => { gainStam(15); UI.toast('Mở khoá: mỗi tuần tập thể dục buổi sáng và ăn chung cơm hộp với Trung.', 'good'); } });
const trC4 = () => stBeat('trung', ['@(Trước cổng trường có một chú bộ đội đứng thẳng như cây cột. Trung đứng nghiêm trước mặt chú.)', [1, 'Học kỳ này điểm thế nào?'], 'Báo cáo bố, Toán 8, Lý 8,5.', [1, 'Ừ. Bố về đơn vị đây. Ở nhà lo cho mẹ.'], { wait: 600 }],
  'Chú bộ đội quay lưng đi. Trung vẫn đứng nghiêm, tay nắm chặt.', [['Huých Trung: “Nói đi!”', '“…Bố ơi! Con… con nhớ bố.”', 6, 10, 'miss'], ['Để yên cho cậu ấy', '“…Bố tớ không thích nói mấy chuyện đó.”', 2]],
  { others: [{ look: 'trungDad' }], after: async k => { if (k === 0) await UI.ask('Thiếu tá Chính', '<p>Chú bộ đội khựng lại, rồi quay lại xoa đầu con trai. “…Bố cũng nhớ con.”</p>', ['…'], { who: { look: 'trungDad' } }); } });
const trC5 = () => stBeat('trung', ['Phiếu khám sức khoẻ… mắt trái cận 2 độ. Trường Sĩ quan không nhận.', 'Tớ… tớ đã chuẩn bị từ năm lớp 3.', { wait: 500 }, '@Trung! Trung ơi!', '@(Trung ngã khuỵu giữa sân. Mấy hôm nay cậu ấy tập gấp đôi mà không ăn sáng.)'],
  null, null, { after: async () => {
    const k = await UI.ask('Phòng y tế', '<p>Cô y tế bảo Trung chỉ bị hạ đường huyết, nằm nghỉ một lúc là đỡ.</p>', ['Ngồi lại cạnh Trung đến khi cậu ấy tỉnh', 'Báo thầy rồi về lớp'], { who: stWho('trung') });
    if (k === 0) { await stAsk('trung', '“…Cậu vẫn ở đây à. Tớ tưởng mình không còn gì để phấn đấu nữa.”', ['Cậu vẫn còn nhiều cách mà']); addFriend('trung', 6); stTr('trung', 10); advanceTime(40); } else addFriend('trung', 2);
    stSet('trung', 'eye');
  } });
const trC6 = () => stBeat('trung', ['Tớ nghĩ rồi. Không làm sĩ quan được, nhưng vẫn có những cách khác để phục vụ.', 'Cậu nghĩ tớ hợp với việc gì?'],
  'Trung rút cuốn sổ sao đỏ ra, chờ bạn trả lời.', [['Quân y — vẫn mặc quân phục, lại cứu người', '', 6, 10], ['Phòng cháy chữa cháy — cậu chạy nhanh nhất trường', '', 6, 10], ['Giáo viên thể dục — dạy tụi nhỏ đúng giờ', '', 6, 10]],
  { after: async k => { stS('trung').path = Math.max(0, k); await UI.ask('Điện thoại của Trung', '<p>Trung gọi cho bố. Đầu dây im lặng một lúc lâu.</p><p>“…Con chọn đường nào cũng được. Miễn là con phục vụ hết lòng. Bố tự hào về con.”</p>', ['…'], { who: { look: 'trungDad' } }); } });

/* ============================== NGÂN HÀ ============================== */
const HA_SKY = [['Sao nào sáng nhất bầu trời đêm (trừ Mặt Trăng)?', ['Sao Kim (sao Mai, sao Hôm)', 'Sao Bắc Cực', 'Sao Hoả']], ['Vì sao sao chổi có đuôi?', ['Băng bụi bốc hơi khi lại gần Mặt Trời', 'Vì nó đang cháy', 'Vì gió thổi']], ['Mưa sao băng thật ra là gì?', ['Bụi đá cháy sáng khi lao vào khí quyển', 'Sao rơi xuống đất', 'Pháo hoa của vũ trụ']]];
const HA_OLY = [['Hành tinh nào có vành đai rõ nhất?', ['Sao Thổ', 'Sao Kim', 'Sao Thuỷ']], ['Ánh sáng Mặt Trời tới Trái Đất mất khoảng bao lâu?', ['Hơn 8 phút', '1 giây', '1 ngày']], ['Thiên hà của chúng ta tên là gì?', ['Ngân Hà', 'Tiên Nữ', 'Mắt Đen']]];
const HA_HORO = ['Tử vi Ngân Hà gửi: “Hôm nay hợp màu xanh, tránh bị gọi lên bảng.”', 'Tử vi Ngân Hà gửi: “Quý nhân phù trợ: người ngồi gần cửa sổ.”', 'Tử vi Ngân Hà gửi: “Ăn sáng no thì may mắn tăng gấp đôi.”', 'Tử vi Ngân Hà gửi: “Hôm nay nhớ ngẩng lên nhìn trời ít nhất một lần.”'];
const haC1 = () => stBeat('ha', ['Này, cậu. Đám mây kia giống cái gì?', '@Ơ… sao lại hỏi tớ?', 'Vì cậu là người đầu tiên đi ngang mà ngẩng đầu lên. Tớ là Ngân Hà, 10A3.'],
  'Ngân Hà chỉ lên một đám mây trắng to.', [['Mây tích. Chiều nay có khi mưa rào', '“Ồ, cậu biết nhìn mây! Thú vị đấy.”', 5, 5], ['Giống… con cá voi?', '“Đúng! Cậu nhìn giống tớ.”', 5, 5]]);
const haC2 = () => stBeat('ha', ['Tử vi hôm nay bảo tớ gặp quý nhân. Chắc là cậu.', 'Để thử xem quý nhân có biết nhìn trời không nhé!'], null, null, { after: async () => {
  const ok = await stQuiz('ha', 'Điềm báo hôm nay', HA_SKY);
  await stAsk('ha', ok >= 2 ? '“Quý nhân xịn! Từ giờ sáng nào tớ cũng gửi tử vi cho cậu.”' : '“Không sao, sao trời học dần là thuộc. Sáng mai tớ gửi tử vi cho cậu nhé.”', ['Ừ!']);
  addFriend('ha', 4 + ok); stTr('ha', 5); addStat('dia', 1 + ok); stSet('ha', 'horo');
} });
const haC3 = () => { const P = stPal('ngoc') ? ['ngoc'] : []; return stBeat('ha', ['Tối nay có mưa sao băng! Ngồi đây với tớ đợi trời tối nhé.'].concat(P.length ? [[1, 'Tớ mang theo ống nhòm tự chế nè!']] : [], [{ wait: 900 }, 'Kìa! Một vệt… hai vệt… ước đi, nhanh lên!', '@(Bạn nhắm mắt ước một điều.)', 'Cậu ước gì đấy?']),
  'Ngân Hà quay sang, mắt lấp lánh ánh sao.', [['Bí mật — nói ra là không linh', '“Hứ! Thôi được, tớ cũng giữ bí mật của tớ.”', 6, 10], ['Ước được ngắm sao với cậu mãi', '“…Ngốc. Nhưng mà, được.”', 6, 10]],
  { others: P, after: () => { advanceTime(150); gainStam(10); for (const f of P) addFriend(f, 3, true); } }); };
const haC4 = () => stBeat('ha', ['Đây là sổ ước của tớ. Mỗi tuần tớ viết một điều.', 'Trang đầu… điều ước số 1… đừng nhìn! Bí mật.', 'Từ giờ mỗi tuần cậu viết chung một điều với tớ nhé?'],
  'Ngân Hà đưa bạn cây bút.', [['Ừ! Tuần này ước: điểm Lý trên 8', '“Ghi rồi! Sao chứng giám.”', 5, 10, 'wish'], ['Ước mấy cái này có thật không?', '“Ước để mình nhớ mình muốn gì thôi mà.”', 3, 5, 'wish']],
  { after: () => { stS('ha').wishes = 1; UI.toast('Mở khoá: mỗi tuần viết một điều ước vào sổ của Ngân Hà; chiều trên núi ngắm trời cùng cậu ấy.', 'good'); } });
const haC5 = () => stBeat('ha', ['Mẹ tớ ốm phải nằm viện một tuần. Gian hàng ngoài chợ đóng cửa rồi.', 'Tiền thuốc… tớ định nghỉ học đi làm.'],
  'Ngân Hà không ngẩng lên nhìn trời nữa.', [['Tiệm trà sữa chị Mây đang tìm người làm buổi tối', '“Buổi tối? Vậy ban ngày tớ vẫn đi học được! Cảm ơn cậu…”', 6, 10, 'job'], ['Tớ góp 100.000đ trước, cậu đừng nghỉ học', '“Tớ sẽ trả lại. Nhất định.”', 5, 5]],
  { after: k => { if (k === 1) addMoney(-Math.min(G.money, 100000)); else UI.toast('Ngân Hà xin được việc buổi tối ở tiệm chị Mây, cô chủ nhiệm còn giới thiệu học bổng vượt khó.', 'good'); } });
const haC6 = () => stBeat('ha', ['Olympic Thiên văn cấp tỉnh! Ôn với tớ nhé: tớ hỏi, cậu trả lời!'], null, null, { after: async () => {
  const ok = await stQuiz('ha', 'Luyện thi Olympic Thiên văn', HA_OLY);
  await stAsk('ha', ok >= 2 ? '“Thuộc làu luôn! …Và tuần sau tớ được giải Khuyến khích đó! Lần đầu tên tớ lên bảng vàng!”' : '“Hơi run… nhưng tớ vẫn được giải Khuyến khích! Cảm ơn cậu đã ôn cùng tớ.”', ['Giỏi lắm!']);
  addFriend('ha', 5 + ok); stTr('ha', 10); addStat('ly', 1 + ok); stSet('ha', 'oly');
} });

/* ============================== LINH ============================== */
const LI_FUND = [['Sổ quỹ ghi: thu 30 bạn × 20.000đ = 500.000đ. Có gì sai?', ['Phép nhân sai: phải là 600.000đ', 'Không sai gì cả', 'Thiếu chữ ký cô chủ nhiệm']], ['Hoá đơn mua nước ghi ngày Chủ nhật, mà căn tin Chủ nhật đóng cửa.', ['Hoá đơn có vấn đề, cần hỏi lại', 'Chắc căn tin mở thêm', 'Bỏ qua cho nhanh']], ['Trước khi viết bài, cần làm gì?', ['Hỏi chính bạn thủ quỹ để nghe giải thích', 'Đăng ngay kèm ảnh', 'Kể trước cho cả lớp']]];
const liC1 = () => stBeat('linh', ['Phóng viên báo tường đây! Linh, 10A2. Cho tớ phỏng vấn học sinh khối 10 một câu thôi!', 'Câu hỏi: “Điều cậu mong chờ nhất ở ba năm cấp ba là gì?”'],
  'Linh giơ cây bút, sẵn sàng ghi.', [['“Có một người bạn thân thật sự.”', '“Hay! Lên trang 2 nhé.”', 5, 5], ['“Được ngủ đủ tám tiếng.”', '“Haha, thật thà ghê! Lên mục “Tiếng lòng học sinh” luôn.”', 5, 5], ['“Hoa phượng nở đúng mùa thi.”', '“Thơ quá! Tớ lấy làm tít.”', 5, 5]],
  { after: () => UI.toast('Câu trích dẫn của bạn sẽ lên số báo tường tuần này!', 'good') });
const liC2 = () => stBeat('linh', ['Số báo vừa rồi ai cũng hỏi câu trích dẫn của cậu đấy.', 'Ban biên tập thiếu người. Cậu làm cộng tác viên nhé? Viết bài có nhuận bút hẳn hoi!'],
  'Linh chìa ra cuốn sổ tay phóng viên.', [['Nhận lời! Cộng tác viên số 1', '“Tuyệt! Cho cậu xem sổ tay của tớ luôn — sinh nhật, sở thích cả trường đấy.”', 5, 10, 'ctv'], ['Tớ viết dở lắm', '“Không sao, tớ sửa cho. Cứ thử nhé!”', 3, 0, 'ctv']],
  { after: () => UI.toast('Mở khoá: xem sổ tay phóng viên của Linh; mỗi tuần viết bài cho báo tường (nhuận bút); sáng sáng Linh báo tin nóng.', 'good') });
const liC3 = () => stBeat('linh', ['Tin nóng! Có người thấy anh Long 11C4 đứng ở cổng sau trường tới tối mịt, mặt hằm hằm. Ai cũng bảo anh ấy là đầu gấu, chuyên chặn đường đàn em.', 'Tớ định đăng ngay số này. Cậu thấy sao?'],
  'Linh đã viết sẵn cái tít: “ĐẦU GẤU CỔNG SAU”.', [['Khoan, kiểm tra thêm hai nguồn đã', '“…Hai nguồn. Bố tớ ngày xưa cũng hay nói vậy.”', 6, 10, 'check'], ['Đăng luôn cho nóng!', '“Chốt! Số báo này sẽ cháy hàng.”', 2, -10, 'rush']]);
const liC4 = () => (stF('linh', 'rush')
  ? stBeat('linh', ['Hoá ra anh Long đứng ở cổng sau là để đợi đón em Mai 9 tuổi, bé bị hen. Bố anh ấy mất rồi, mẹ làm công nhân may tận tối mới về.', 'Bài của tớ sai. Cả trường đang chỉ trỏ anh ấy…'], 'Linh cầm tờ báo, tay run run.', [['Cùng cậu đứng trước cả trường đính chính', '“…Cảm ơn cậu đã đứng cạnh tớ.”', 6, 15, 'fix'], ['Im lặng, mọi người sẽ quên thôi', '“…Ừ.”', 1, -10]])
  : stBeat('linh', ['Cậu nói đúng. Anh Long đứng ở cổng sau là để đợi đón em Mai 9 tuổi, bé bị hen. Bố anh ấy mất rồi, mẹ làm công nhân may tận tối mới về.', 'Nếu tớ đăng cái tít đó… tớ không dám nghĩ nữa.'], 'Linh xé tờ nháp có cái tít cũ.', [['Viết bài khác: “Người anh ở cổng sau”', '“Ý hay! Bài này lên trang nhất.”', 6, 10, 'fix'], ['Thôi, khỏi viết gì', '“Ừ… nhưng tớ vẫn muốn mọi người biết sự thật.”', 3]]));
const liC5 = () => stBeat('linh', ['Có thư nặc danh: quỹ lớp 10A4 bị hụt. Lần này tớ muốn làm thật cẩn thận.', 'Cậu xem sổ quỹ với tớ nhé.'], null, null, { after: async () => {
  const ok = await stQuiz('linh', 'Điều tra quỹ lớp', LI_FUND);
  await stAsk('linh', ok >= 2 ? '“Hoá ra bạn thủ quỹ cộng nhầm và làm mất một hoá đơn. Không ai ăn chặn cả. Bài viết sẽ là “Bài học về sổ sách”, không phải “Bê bối”.”' : '“Mình suýt kết luận sai… May mà hỏi bạn thủ quỹ trước. Cảm ơn cậu đã kiên nhẫn.”', ['Ừ!']);
  addFriend('linh', 5 + ok); stTr('linh', 10); addStat('toan', 1 + ok);
} });
const liC6 = () => stBeat('linh', ['Tớ tìm thấy hộp hồ sơ của bố. Mười năm trước bố viết một bài điều tra… rồi bị kiện vì thiếu một nguồn. Bố bỏ nghề từ đó.', 'Bố chưa bao giờ kể. Tớ có nên hỏi bố không?'],
  'Linh ôm cái hộp các-tông cũ.', [['Hỏi đi. Rồi cho bố đọc số báo của cậu', '', 6, 10, 'dad'], ['Để yên chuyện cũ', '“…Ừ. Có lẽ bố không muốn nhớ lại.”', 2]],
  { after: async k => { if (k === 0) await UI.ask('Chú Dũng', '<p>Chú Dũng đọc hết số báo của Linh, rồi lặng đi rất lâu.</p><p>“…Con viết tốt hơn bố ngày xưa. Vì con biết chậm lại.”</p>', ['…'], { who: { look: 'linhDad' } }); } });

/* ============================== KHANG ============================== */
const KH_NORMAL = ['ăn xiên que ở cổng trường', 'đi xe buýt một mình', 'xếp hàng mua bánh mì', 'đá cầu giờ ra chơi', 'ngồi xổm ăn kem', 'chép bài trên bảng', 'bị gọi lên bảng mà không ai xin chữ ký', 'mặc áo mưa tiện lợi', 'nhặt lá phượng ép vào vở', 'có một người bạn thân'];
const KH_LYRIC = [['Lời bài hát: “Phượng rơi trên vai áo, ___” — câu tiếp theo nên là gì?', ['tiếng ve gọi mùa hè', 'tớ đi mua bánh mì', 'ánh đèn sân khấu chói loà']], ['Điệp khúc nên hát thế nào?', ['Nhẹ thôi, như kể chuyện', 'Gào thật to cho đã', 'Hát nhép theo băng']], ['Đặt tên bài hát là gì?', ['Những việc bình thường', 'Siêu sao KAN', 'Không tên số 1']]];
const khC1 = () => stBeat('dat', ['@(Một đám đông vây kín sân trường: “KAN! KAN ơi, ký tên cho em!”)', 'Làm ơn… cho tớ đi qua…', '@(Cậu bạn đội mũ lưỡi trai bị kẹt giữa đám đông, nhìn bạn cầu cứu.)'],
  'Cậu bạn ra hiệu bằng mắt: “Cứu!”', [[stF('khoa', 'map') ? 'Kéo cậu ấy đi lối tắt trong bản đồ của Kiệt' : 'Kéo cậu ấy chạy vòng sau nhà xe', '“Phù… cảm ơn cậu. Tớ là Khang. Không phải KAN. Chỉ là Khang thôi.”', 6, 10], ['Xin chữ ký luôn cho vui', '“…Ừ. Ký đây. Cho tớ đi được chưa?”', 1, -5]]);
const khC2 = () => stBeat('dat', ['Cậu biết không, tớ chưa từng ăn xiên que ở cổng trường. Chưa từng đi xe buýt. Chưa từng xếp hàng mua bánh mì.', 'Từ năm 7 tuổi tớ chỉ có phòng thu với sân khấu.', 'Tớ viết một danh sách: “10 việc bình thường”. Cậu dạy tớ được không?'],
  'Khang đưa ra tờ giấy ghi kín mười dòng.', [['Bắt đầu luôn: đi ăn xiên que!', '“Ngon thật! Sao trước giờ không ai cho tớ ăn cái này?”', 6, 10], ['Mấy việc này chán lắm mà', '“Với cậu thì chán. Với tớ thì là ước mơ đấy.”', 2]],
  { after: () => { stS('dat').normal = 1; UI.toast('Mở khoá: mỗi tuần dạy Khang một “việc bình thường” (10 việc).', 'good'); } });
const khC3 = () => stBeat('dat', ['Giờ Âm nhạc cô gọi tớ lên hát mẫu. Cả lớp quay lại nhìn chờ đợi.', 'Tớ không hát. Tớ… không hát được nữa.', '@(Ra chơi, Khang thú nhận: giọng cậu đang vỡ, hát lên là lạc. Mẹ cậu bảo nghỉ một năm rồi quay lại sân khấu.)'],
  'Khang cúi đầu, xoay xoay cái mũ.', [['Không hát cũng được. Cậu vẫn là Khang', '“…Cậu là người đầu tiên nói vậy.”', 6, 10], ['Thử hát nhỏ thôi, chắc không sao đâu', '“Cậu không hiểu đâu.”', 1, -5]]);
const khC4 = () => { const P = stPal('nhien', 2) ? ['nhien'] : []; return stBeat('dat', ['Phòng nhạc buổi chiều yên ghê. Tớ đang viết một bài. Không phải để hát cho đám đông.', 'Giọng mới của tớ trầm hơn. Lạ, nhưng… là của tớ.'].concat(P.length ? [[1, 'Tớ đệm đàn tranh cho cậu nhé? Song ca thử xem.']] : []), null, null, { others: P, after: async () => {
  const ok = await stQuiz('dat', 'Viết lời cùng Khang', KH_LYRIC);
  await stAsk('dat', ok >= 2 ? '“Xong bài đầu tiên bằng giọng thật: “Những việc bình thường”. Cảm ơn cậu.”' : '“Lời hơi lạ… nhưng là lời của tụi mình. Tớ thích.”', ['Hay lắm!']);
  addFriend('dat', 5 + ok); stTr('dat', 10); addStat('vannghe', 2 + ok); for (const f of P) addFriend(f, 3, true);
  UI.toast('Mở khoá: nhờ Khang luyện thanh (mỗi tuần, +Văn nghệ).', 'good');
} }); };
const khC5 = () => { const L = stPal('linh') && stS('linh').ch >= 4 ? ['linh'] : []; return stBeat('dat', ['@(Một tay máy ảnh lạ rình ở cổng trường. Trang tin lá cải đã viết sẵn tít: “Cựu sao nhí KAN vỡ giọng, sa sút ở trường tỉnh”.)', 'Họ chụp tớ ăn xiên que, chụp cả cậu nữa…'].concat(L.length ? [[1, 'Để tớ. Báo tường sẽ đăng bài thật: “Khang — người làm những việc bình thường”. Có tin thật thì tin bịa hết đất sống.']] : []),
  'Khang kéo mũ sụp xuống.', [['Đứng chắn ống kính, đưa Khang vào trường', '“…Cảm ơn. Lần này tớ không trốn nữa.”', 6, 10], ['Đi cửa sau cho nhanh', '“Ừ. Lại trốn.”', 3]],
  { others: L, after: () => { for (const f of L) addFriend(f, 3, true); } }); };
const khC6 = () => stBeat('dat', ['Đêm văn nghệ cuối năm. Tớ đăng ký hát. Bằng giọng thật.', { wait: 600 }, '@(Sân khấu tắt đèn. Một vệt sáng. Khang ôm đàn ghi-ta, hát “Những việc bình thường”.)', { wait: 900 }, '@(Không vũ đạo, không nhạc nền. Cả sân trường im phăng phắc, rồi vỡ oà tiếng vỗ tay.)', 'Tớ hát xong rồi. Lần đầu tiên, tớ thấy hát là vui.'],
  null, null, { others: [{ look: 'khangMom' }], after: async () => {
    await UI.ask('Chị Diễm', '<p>Mẹ Khang đứng cuối sân, lau nước mắt. “Mẹ xin lỗi con. Từ giờ con hát vì con thôi.”</p>', ['…'], { who: { look: 'khangMom' } });
    addFriend('dat', 6); stTr('dat', 10); stSet('dat', 'concert'); addStat('vannghe', 3);
  } });

/* ---------- điều kiện mở từng chương ---------- */
const onMap = m => () => G.map === m;
const atWall = () => G.map === 'school' && Math.hypot(G.x - 24, G.y - 96) < 60;   // bức tường sau căn tin
Object.assign(ST_CH, {
  ngoc: [{ h: 0, ok: onMap('lab'), run: ngC1 }, { h: 1, from: [10, 0], ok: onMap('lab'), run: ngC2 }, { h: 2, from: [10, 1], ok: onMap('lab'), run: ngC3 },
    { h: 3, from: [10, 2], ok: () => freeTime() && G.time < 1110, run: ngC4 }, { h: 4, tr: 30, from: [11, 0], ok: anyW, run: ngC5 }, { h: 5, tr: 45, from: [11, 1], ok: anyW, run: ngC6 }],
  nhien: [{ h: 0, ok: onMap('nhac'), run: nhC1 }, { h: 1, from: [10, 0], ok: onMap('nhac'), run: nhC2 }, { h: 2, from: [10, 1], ok: anyW, run: nhC3 },
    { h: 3, from: [10, 2], ok: () => freeTime() && G.time < 1110, run: nhC4 }, { h: 4, tr: 30, from: [11, 2], ok: anyW, run: nhC5 }, { h: 5, tr: 45, from: [12, 0], ok: () => stF('nhien', 'online') && freeTime() && G.time < 1110, run: nhC6 }],
  mien: [{ h: 0, ok: onMap('thuvien'), run: miC1 }, { h: 1, from: [10, 0], ok: onMap('thuvien'), run: miC2 }, { h: 2, from: [10, 1], ok: anyW, run: miC3 },
    { h: 3, from: [10, 2], ok: anyW, run: miC4 }, { h: 4, tr: 30, from: [11, 0], ok: anyW, run: miC5 }, { h: 5, tr: 45, from: [11, 2], ok: anyW, run: miC6 }],
  lam: [{ h: 0, ok: atWall, run: laC1 }, { h: 1, from: [10, 0], ok: atWall, run: laC2 }, { h: 2, from: [10, 1], ok: anyW, run: laC3 },
    { h: 3, from: [10, 2], ok: () => freeTime() && G.time < 1140, run: laC4 }, { h: 4, tr: 30, from: [11, 0], ok: () => stF('lam', 'mural'), run: laC5 }, { h: 5, tr: 45, from: [12, 2], ok: () => stF('lam', 'scaffold'), run: laC6 }],
  trung: [{ h: 0, ok: onMap('school'), run: trC1 }, { h: 1, from: [10, 0], ok: anyW, run: trC2 }, { h: 2, from: [10, 1], ok: anyW, run: trC3 },
    { h: 3, from: [10, 2], ok: onMap('school'), run: trC4 }, { h: 4, tr: 30, from: [11, 0], ok: anyW, run: trC5 }, { h: 5, tr: 45, from: [11, 2], ok: anyW, run: trC6 }],
  ha: [{ h: 0, from: [10, 1], ok: anyW, run: haC1 }, { h: 1, from: [10, 1], ok: anyW, run: haC2 }, { h: 2, from: [10, 2], ok: w => w === 'nui', run: haC3 },
    { h: 3, from: [10, 3], ok: anyW, run: haC4 }, { h: 4, tr: 30, from: [11, 1], ok: anyW, run: haC5 }, { h: 5, tr: 45, from: [11, 2], ok: anyW, run: haC6 }],
  linh: [{ h: 0, ok: onMap('school'), run: liC1 }, { h: 1, from: [10, 0], ok: onMap('school'), run: liC2 }, { h: 2, from: [10, 1], ok: onMap('school'), run: liC3 },
    { h: 3, from: [10, 2], ok: anyW, run: liC4 }, { h: 4, tr: 30, from: [11, 0], ok: onMap('school'), run: liC5 }, { h: 5, tr: 45, from: [11, 1], ok: anyW, run: liC6 }],
  dat: [{ h: 0, from: [10, 1], ok: onMap('school'), run: khC1 }, { h: 1, from: [10, 1], ok: anyW, run: khC2 }, { h: 2, from: [10, 2], ok: anyW, run: khC3 },
    { h: 3, from: [10, 3], ok: onMap('nhac'), run: khC4 }, { h: 4, tr: 30, from: [11, 0], ok: anyW, run: khC5 }, { h: 5, tr: 45, from: [12, 1], ok: anyW, run: khC6 }],
});

/* ---------- việc làm cùng nhau hằng tuần ---------- */
ST_OPTS.push((fid, add, where, S) => {
  const w = k => !stWk(fid, k);
  if (fid === 'ngoc' && S.f.lab && w('lab')) add('st_ng_lab', 'Làm trợ lý thí nghiệm cho Ngọc (mỗi tuần)');
  if (fid === 'nhien' && S.f.club && hearts(fid) >= 2 && w('tho')) add('st_nh_tho', 'Nghe Nhiên đàn, cùng bình thơ (mỗi tuần)');
  if (fid === 'mien' && S.f.club && w('book')) add('st_mi_book', 'Đọc chung một cuốn sách với Miên (mỗi tuần)');
  if (fid === 'mien' && S.f.editor && w('fix')) add('st_mi_fix', 'Nhờ Miên sửa bài văn (mỗi tuần)');
  if (fid === 'lam' && S.ch >= 2 && w('draw') && !raining()) add('st_la_draw', 'Ra sân vẽ ngoài trời cùng Lam (mỗi tuần)');
  if (fid === 'trung' && S.f.drill && w('drill')) add('st_tr_drill', 'Tập thể dục cùng Trung (mỗi tuần)');
  if (fid === 'trung' && S.f.drill && w('com')) add('st_tr_com', 'Ăn chung cơm hộp với Trung (mỗi tuần)');
  if (fid === 'ha' && S.f.wish && w('wish')) add('st_ha_wish', 'Viết một điều ước vào sổ của Ngân Hà (mỗi tuần)');
  if (fid === 'ha' && S.f.wish && where === 'nui' && !G.daily.haStar) add('st_ha_star', 'Ngồi lại ngắm trời đến tối cùng Ngân Hà');
  if (fid === 'linh' && S.f.ctv) add('st_li_note', 'Xem sổ tay phóng viên của Linh');
  if (fid === 'linh' && S.f.ctv && w('bai')) add('st_li_bai', 'Viết bài cho báo tường (mỗi tuần, có nhuận bút)');
  if (fid === 'dat' && S.normal && S.normal < 10 && w('norm')) add('st_kh_norm', `Dạy Khang việc bình thường số ${S.normal + 1}: ${KH_NORMAL[S.normal]}`);
  if (fid === 'dat' && S.ch >= 4 && w('sing')) add('st_kh_sing', 'Nhờ Khang luyện thanh (mỗi tuần)');
});
Object.assign(ST_DO, {
  st_ng_lab: async () => { stWkSet('ngoc', 'lab'); const ok = await stQuiz('ngoc', 'Trợ lý thí nghiệm', NG_MIX.slice().sort(() => Math.random() - 0.5).slice(0, 2)); await activity('Phụ Ngọc làm thí nghiệm…', 45, () => { useStam(4); addStat('hoa', 1 + ok); addStat('sinh', 1); addStat('th_hoa', 1); addFriend('ngoc', 2); }); },
  st_nh_tho: async () => { stWkSet('nhien', 'tho'); await activity('Nghe Nhiên đàn, cùng bình mấy câu thơ…', 30, () => { addStat('van', 2); addStat('vannghe', 1); addFriend('nhien', 2); }); },
  st_mi_book: async () => { stWkSet('mien', 'book'); await activity('Đọc chung một cuốn sách với Miên…', 40, () => { addStat('van', 2); gainStam(5); addFriend('mien', 2); }); },
  st_mi_fix: async () => { stWkSet('mien', 'fix'); await activity('Miên gạch đỏ bài văn của bạn…', 20, () => { addStat('van', 4); addFriend('mien', 1, true); }); },
  st_la_draw: async () => { stWkSet('lam', 'draw'); await activity('Ra sân vẽ ngoài trời cùng Lam…', 60, () => { useStam(4); addStat('kheotay', 3); addFriend('lam', 2); }); },
  st_tr_drill: async () => { stWkSet('trung', 'drill'); await activity('Chạy bộ, hít đất cùng Trung…', 30, () => { useStam(8, true); addStat('thethao', 3); addFriend('trung', 2); }); },
  st_tr_com: async () => { stWkSet('trung', 'com'); await activity('Ăn chung hộp cơm Trung tự nấu…', 20, () => { gainStam(15); addFriend('trung', 1, true); }); },
  st_ha_wish: async () => { stWkSet('ha', 'wish'); const S = stS('ha'); S.wishes = (S.wishes || 0) + 1; addFriend('ha', 2); await stAsk('ha', `“Điều ước thứ ${S.wishes} của hai đứa. Ghi rồi, sao chứng giám!”`, ['Sao chứng giám!']); },
  st_ha_star: async () => { G.daily.haStar = true; await activity('Ngồi trên núi ngắm trời đến khi sao mọc…', 60, () => { addStat('dia', 1); addStat('ly', 1); gainStam(8); addFriend('ha', 2); }); },
  st_li_note: async () => {
    const ids = Object.keys(FRIENDS).filter(f => f !== 'linh' && hearts(f) >= 1 && GIFT_TASTE[f] && FRIENDS[f].bday);
    await UI.ask('Sổ tay phóng viên của Linh', ids.length ? ids.map(f => `<p><b>${FRIENDS[f].name}</b> — sinh nhật ${FRIENDS[f].bday[1]} ${SEASONS[FRIENDS[f].bday[0]].name} · mê ${giftLabel(GIFT_TASTE[f].love[0])}</p>`).join('') : '<p>“Cậu quen thêm bạn đi rồi tớ ghi cho!”</p>', ['Cảm ơn Linh'], { who: stWho('linh') });
  },
  st_li_bai: async () => { stWkSet('linh', 'bai'); await activity('Viết bài cho báo tường…', 45, () => { useStam(4); addStat('van', 2); addWage('Nhuận bút báo tường', 30000); addFriend('linh', 2); }); },
  st_kh_norm: async () => {
    const S = stS('dat'); stWkSet('dat', 'norm'); const t = KH_NORMAL[S.normal]; S.normal++;
    await activity(`Dạy Khang: ${t}…`, 30, () => addFriend('dat', S.normal >= 10 ? 6 : 2));
    if (S.normal >= 10) await stAsk('dat', '“Việc bình thường thứ mười: có một người bạn thân. …Xong rồi. Cảm ơn cậu.”', ['…']);
  },
  st_kh_sing: async () => { stWkSet('dat', 'sing'); await activity('Khang luyện thanh cho bạn…', 30, () => { addStat('vannghe', 3); addFriend('dat', 2); }); },
});
// mỗi sáng: tử vi của Ngân Hà, tin nóng của Linh, Trung nhắn “Dậy.”, sổ nợ căn tin
ST_DAY.push(push => {
  const sd = schoolToday();
  if (stF('ha', 'horo') && sd && Math.random() < 0.4) push(pick(HA_HORO));
  if (stF('linh', 'ctv') && hearts('linh') >= 2) { const t = stTomorrow(); if (t) push(`Linh báo tin nóng: ${t}`); }
  if (stF('trung', 'drill') && hearts('trung') >= 2 && sd && Math.random() < 0.15) inbox('trung', 'Dậy.');
  muoiNewDay(push);
});

/* ============================== CÔ MƯỜI (căn tin) ============================== */
const MUOI_CREDIT = 15000;
function muoiNewDay(push) {
  const M = stS('muoi');
  if (M.debt && G.day > M.debt.due && !M.debt.late) { M.debt.late = true; addConduct(-0.25, 'nợ tiền căn tin quá hạn'); push('Cô Mười nhắc khéo: khoản ghi sổ ở căn tin quá hạn rồi đấy.'); }
  if (M.ch === 1 && stFrom(11, 1) && !M.f.threat) { M.f.threat = G.day + 1; push('Nghe đồn trường định cho một chuỗi đồ ăn nhanh thuê chỗ căn tin. Căn tin cô Mười có thể phải đóng cửa…'); }
}
ACT.canteen = (base => async () => {
  if (!G || RT.lock || !inWin(G.time, 360, 1030)) return base();
  const M = stS('muoi'), opts = [], ids = [];
  if (M.ch === 0 && G.day >= 5) { RT.lock = true; return muoiStep1(); }
  if (M.ch === 1 && M.f.threat) { RT.lock = true; return muoiStep2(); }
  if (M.ch === 2) { opts.push('Bàn với cô Mười chuyện giữ căn tin'); ids.push('save'); }
  if (M.ch >= 1 && !M.debt && G.money < MUOI_CREDIT && !G.daily.muoiCredit) { opts.push('Xin cô ghi sổ một ổ bánh mì (trả trong 14 ngày)'); ids.push('credit'); }
  if (M.debt && G.money >= M.debt.amt) { opts.push(`Trả tiền ghi sổ (${fmtMoney(M.debt.amt)})`); ids.push('pay'); }
  if (!ids.length) return base();
  const k = await UI.ask('Cô Mười', '<p>“Ăn gì con?”</p>', ['Xem món'].concat(opts, 'Thôi'), { who: { look: 'coMuoi' } });
  if (k === 0) return base();
  const c = ids[k - 1];
  if (c === 'credit') { G.daily.muoiCredit = true; M.debt = { amt: MUOI_CREDIT, due: G.day + 14 }; gAdd('banhmi'); UI.toast('Cô Mười ghi sổ một ổ bánh mì (đã bỏ vào túi). Nhớ trả trong 14 ngày nhé.', 'info'); }
  if (c === 'pay') { addMoney(-M.debt.amt, true); M.debt = null; UI.toast('Đã trả tiền ghi sổ. Cô Mười cười: “Con ngoan.”', 'good'); }
  if (c === 'save') return muoiStep3();
})(ACT.canteen);
async function muoiStep1() {
  await UI.ask('Cô Mười', '<p>Cô Mười đang lấy riêng một hộp cơm, gói kỹ, đặt dưới gầm quầy.</p><p>“Phần của thằng Long 11C4 đấy. Nhà nó khó khăn, trưa nào cô cũng để dành. Nó không bao giờ hỏi, cô cũng không bao giờ nói.”</p><p>“Con nào đói mà hết tiền thì cứ bảo cô, cô ghi sổ cho.”</p>', ['Dạ, con cảm ơn cô'], { who: { look: 'coMuoi' } });
  stS('muoi').ch = 1; addMemo('scene', 'st_muoi_1'); meetSoc('cantin');
  RT.lock = false; UI.hud(); UI.toast('Mở khoá: hết tiền thì xin cô Mười ghi sổ một ổ bánh mì.', 'good');
}
async function muoiStep2() {
  await UI.ask('Cô Mười', '<p>Cô Mười ngồi thừ sau quầy. “Nhà trường muốn cho chuỗi đồ ăn nhanh thuê chỗ này. Ba mươi năm cô bán ở đây rồi…”</p><p class="dim">Rủ các bạn cùng giữ căn tin: cần Lam (từ 2♥) vẽ tranh cổ động và ít nhất 3 bạn thân (từ 3♥) ký tên.</p>', ['Con sẽ giúp cô'], { who: { look: 'coMuoi' } });
  stS('muoi').ch = 2; addMemo('scene', 'st_muoi_2'); RT.lock = false; UI.hud();
}
async function muoiStep3() {
  const pals = Object.keys(FRIENDS).filter(f => f !== 'lam' && stPal(f, 3)).sort((a, b) => (G.friends[b] || 0) - (G.friends[a] || 0)).slice(0, 3);
  if (!stPal('lam', 2) || pals.length < 3) return UI.ask('Cô Mười', `<p>“Cảm ơn con. Nhưng một mình con nói thì nhà trường không nghe đâu.”</p><p class="dim">Cần Lam từ 2♥ (${stPal('lam', 2) ? 'đã có' : 'chưa có'}) và 3 bạn từ 3♥ (hiện có ${pals.length}).</p>`, ['Con sẽ rủ thêm bạn'], { who: { look: 'coMuoi' } });
  RT.lock = true;
  const crew = ['lam'].concat(pals);
  await playCut({ inPlace: true, bars: true, title: 'Cô Mười · Căn tin ở lại', hide: crew.flatMap(stHide),
    actors: [{ look: 'coMuoi', x: G.x + 20, y: G.y, dir: 1 }].concat(crew.map((f, i) => stA(f, G.x + 42 + i * 22, G.y + (i % 2) * 6, 1))),
    steps: stL([[1, 'Tranh cổ động “Căn tin cô Mười — 30 năm nuôi cả trường” treo ở cổng rồi ạ!'], [2, 'Cả trường ký tên kín năm tờ giấy!'], { wait: 500 }, 'Nhà trường đồng ý giữ căn tin rồi… Các con ơi, cô cảm ơn.', 'Sổ nợ của tụi con cô xoá hết. Hôm nay cô mời!']) });
  const M = stS('muoi'); M.ch = 3; M.debt = null; addMemo('scene', 'st_muoi_3'); gainStam(15); for (const f of crew) addFriend(f, 3, true); G.soc.cantin = clamp((G.soc.cantin || 0) + 15, 0, 100);
  RT.lock = false; UI.hud(); UI.toast('Căn tin cô Mười được giữ lại!', 'good');
}

/* ============================== CHỊ MÂY (tiệm trà sữa) ============================== */
const MAY_MIX = [['Khách gọi: “Trà sữa ít đường, nhiều đá”. Làm thế nào?', ['Nửa thìa đường, ly đầy đá', 'Ba thìa đường, không đá', 'Không đường, không đá']], ['Trân châu đường đen nấu xong để bao lâu thì ngon nhất?', ['Dùng trong vài tiếng', 'Để qua đêm cho ngấm', 'Để cả tuần']],
  ['Khách phàn nàn ly trà quá ngọt.', ['Xin lỗi, pha lại ly mới', 'Bảo khách tự thêm đá', 'Lờ đi']], ['Trà đào cam sả trang trí bằng gì?', ['Lát đào và cây sả', 'Lát chanh muối', 'Lá bạc hà với ớt']]];
ACT.tea = (base => async () => {
  if (!G || RT.lock || tetShut(PLACES.tea.name) || !placeOpen(PLACES.tea)) return base();
  const Y = stS('may'), opts = [], ids = [];
  if (Y.ch === 0 && stFrom(11, 0)) { opts.push('Hỏi chị Mây sao dạo này tiệm vắng'); ids.push('s1'); }
  if (Y.ch >= 1 && !stWk('may', 'shift') && G.time < 1260) { opts.push('Làm một ca ở tiệm (mỗi tuần)'); ids.push('shift'); }
  if (Y.ch === 1 && (Y.shifts || 0) >= 3 && stFrom(11, 2)) { opts.push('Bàn với chị Mây về đêm nhạc mộc'); ids.push('s2'); }
  if (Y.ch === 2 && stFrom(12, 2)) { opts.push('Ngồi nói chuyện với chị Mây trước kỳ thi'); ids.push('s3'); }
  if (!ids.length) return base();
  const k = await UI.ask('Chị Mây', '<p>“Em uống gì nè?”</p>', ['Gọi đồ uống'].concat(opts, 'Thôi'), { who: { look: 'chiMay' } });
  if (k === 0) return base();
  const c = ids[k - 1];
  if (c === 's1') {
    await UI.ask('Chị Mây', '<p>“Bên kia mới mở chuỗi trà sữa to đùng, khách sang hết rồi.”</p><p>“Chị đỗ đại học trên thành phố mà bỏ ngang về mở tiệm này… nhiều người bảo chị dại. Em làm thêm cho chị vài ca không? Chị trả lương đàng hoàng.”</p>', ['Dạ, em làm!'], { who: { look: 'chiMay' } });
    Y.ch = 1; addMemo('scene', 'st_may_1'); UI.toast('Mở khoá: mỗi tuần làm một ca ở tiệm trà sữa Mây.', 'good');
  } else if (c === 'shift') {
    stWkSet('may', 'shift');
    const ok = await stQuiz({ look: 'chiMay' }, 'Ca làm ở tiệm Mây', MAY_MIX.slice().sort(() => Math.random() - 0.5).slice(0, 2));
    Y.shifts = (Y.shifts || 0) + 1;
    await activity('Pha trà, chốt đơn, lau bàn…', 90, () => { useStam(6); addWage('Ca làm ở tiệm trà sữa Mây', 40000 + ok * 10000); addStat('buonban', 2); });
  } else if (c === 's2') {
    const P = ['dat', 'chau'].filter(f => stPal(f)); RT.lock = true;
    await playCut({ inPlace: true, bars: true, title: 'Chị Mây · Đêm nhạc mộc', hide: P.flatMap(stHide), actors: [{ look: 'chiMay', x: G.x + 20, y: G.y, dir: 1 }].concat(P.map((f, i) => stA(f, G.x + 42 + i * 22, G.y + (i % 2) * 6, 1))),
      steps: stL([].concat(P.length ? [[1, 'Bài tiếp theo, tặng tiệm Mây!']] : [], [{ wait: 800 }, 'Lâu lắm rồi tiệm mới chật kín khách thế này. Cảm ơn em… và các bạn của em.'])) });
    Y.ch = 2; addMemo('scene', 'st_may_2'); for (const f of P) addFriend(f, 2, true); RT.lock = false; UI.hud();
  } else if (c === 's3') {
    await UI.ask('Chị Mây', '<p>“Hồi đó chị học đại học được một năm thì bỏ về. Không phải vì thua, mà vì chị biết mình muốn gì.”</p><p>“Thi cử quan trọng, nhưng đừng để nó quyết định em là ai. Uống ly này đi, chị mời.”</p>', ['Em cảm ơn chị'], { who: { look: 'chiMay' } });
    Y.ch = 3; addMemo('scene', 'st_may_3'); gainStam(20); UI.hud();
  }
})(ACT.tea);

/* ============================== ÔNG CẨN (thủ thư) ============================== */
const CAN_CHESS = [['Ông Cẩn đẩy con Pháo vào giữa: “Pháo đầu!” Cháu đáp thế nào?', ['Lên Mã che Tốt đầu', 'Đẩy Tốt biên', 'Đưa Tướng ra ngoài']], ['Xe của ông đang dọa ăn Mã của cháu.', ['Đưa Mã đến chỗ có quân bảo vệ', 'Mặc kệ, đi quân khác', 'Đổi Mã lấy một con Tốt']], ['Ông chiếu Tướng!', ['Che bằng Sĩ hoặc né Tướng', 'Đẩy Tốt lên', 'Bỏ cuộc']]];
// từ khi thắng ông một ván cờ: mỗi ngày đọc thêm một lượt sách ở thư viện
ACT.readBook = (base => s => { const C = G && G.st && G.st.can; if (C && C.ch >= 1 && (G.daily.lib || 0) >= LIBRARY.perDay && !G.daily.canExtra) { G.daily.canExtra = true; G.daily.lib--; } return base(s); })(ACT.readBook);
async function canAct() {
  if (RT.lock) return;
  const C = stS('can'), opts = ['Chào ông'], ids = ['hi'], who = { look: 'ongCan' };
  if (C.ch === 0 && !G.daily.canChess) { opts.push('Xin ông một ván cờ tướng'); ids.push('s1'); }
  if (C.ch === 1 && stFrom(11, 0)) { opts.push('Hỏi ông sao thư viện có thợ vào đo đạc'); ids.push('s2'); }
  if (C.ch === 2) { opts.push('Bàn với ông chuyện làm thư viện số'); ids.push('s3'); }
  if (stS('nghiem').ch === 1 && !stF('nghiem', 'book')) { opts.push('Xem kệ kỷ yếu cũ'); ids.push('yb'); }       // bí mật của thầy Nghiêm (04zc)
  const c = ids.length === 1 ? 'hi' : ids[await UI.ask('Ông Cẩn', '<p>“Cháu cần gì?”</p>', opts.concat('Thôi'), { who })];
  if (c === 'yb') return nghiemYearbook();
  if (c === 'hi') return UI.ask('Ông Cẩn', '<p>“Sách xếp theo từng môn trên các tủ sát tường. Cháu tới tủ nào thì đọc sách môn đó. Giữ trật tự nhé.”</p>', ['Dạ'], { who });
  if (c === 's1') {
    G.daily.canChess = true;
    const ok = await stQuiz(who, 'Cờ tướng với ông Cẩn', CAN_CHESS);
    if (ok < 2) return UI.ask('Ông Cẩn', `<p>“${ok ? 'Khá đấy, nhưng chưa đủ.' : 'Non lắm cháu ạ.'} Mai lại đây, ông chấp cháu con Xe.”</p>`, ['Dạ'], { who });
    C.ch = 1; addMemo('scene', 'st_can_1'); addStat('toan', 2);
    await UI.ask('Ông Cẩn', '<p>“Ha! Lâu lắm mới thua một đứa nhóc. Từ giờ cháu muốn đọc thêm lúc nào cứ vào, ông giữ chỗ cho.”</p>', ['Cháu cảm ơn ông'], { who });
    UI.toast('Mở khoá: mỗi ngày đọc sách ở thư viện thêm một lượt.', 'good');
  }
  if (c === 's2') {
    await UI.ask('Ông Cẩn', '<p>“Nhà trường lấy nửa thư viện làm phòng máy tính. Sách cũ thì đóng thùng cất kho.”</p><p>Ông Cẩn lau cặp kính. “Ông già rồi, không biết dùng máy. Có lẽ đến lúc ông nghỉ.”</p><p class="dim">Rủ Kiệt (từ 3♥, giỏi máy tính) và Miên (từ 3♥, mọt sách) cùng làm thư viện số cho ông.</p>', ['Ông đừng nghỉ ạ'], { who });
    C.ch = 2; addMemo('scene', 'st_can_2');
  }
  if (c === 's3') {
    if (!stPal('khoa', 3) || !stPal('mien', 3)) return UI.ask('Ông Cẩn', `<p>“Thư viện số à? Ông chẳng biết bắt đầu từ đâu…”</p><p class="dim">Cần Kiệt từ 3♥ (${stPal('khoa', 3) ? 'đã có' : 'chưa có'}) và Miên từ 3♥ (${stPal('mien', 3) ? 'đã có' : 'chưa có'}).</p>`, ['Cháu sẽ rủ các bạn'], { who });
    RT.lock = true;
    await playCut({ inPlace: true, bars: true, title: 'Ông Cẩn · Bàn cờ gỗ', hide: stHide('khoa').concat(stHide('mien')),
      actors: [{ look: 'ongCan', x: G.x + 20, y: G.y, dir: 1 }, stA('khoa', G.x + 42, G.y + 6, 1), stA('mien', G.x + 64, G.y, 1)],
      steps: stL([[1, 'Phần mềm tra cứu xong rồi ông ơi! Gõ tên sách là ra ngay tủ nào, ngăn nào.'], [2, 'Cháu nhập xong hai nghìn cuốn rồi ạ. Sách cũ không phải cất kho nữa.'], { wait: 500 }, 'Thư viện số… mà vẫn là thư viện của ông.', 'Bàn cờ gỗ này ông dùng ba mươi năm. Tặng cháu. Nhớ ván cờ đầu tiên nhé.']) });
    C.ch = 3; addMemo('scene', 'st_can_3'); addFriend('khoa', 3, true); addFriend('mien', 3, true);
    RT.lock = false; UI.hud(); UI.toast('Ông Cẩn tặng bạn bàn cờ gỗ (lưu trong Lưu bút).', 'good');
  }
}
