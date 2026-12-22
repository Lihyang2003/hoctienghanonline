// Ngữ pháp TOPIK 1: thẻ ngữ pháp và câu luyện. Bước {gram:id} trong bài học mở thẻ rồi hỏi các câu luyện.
// rows: [ko, rom, vi]   drill: câu hỏi chọn đáp án (chv = nghĩa từng lựa chọn, pv = nghĩa câu hỏi)
const GRAMMAR = {
  // ───── Vùng 1 ─────
  g_ieyo: {
    r: 'village', title: 'N + 이에요 / 예요', mean: 'là N',
    rows: [['학생이에요', 'haksaengieyo', 'Là sinh viên'], ['회사원이에요', 'hoesawonieyo', 'Là nhân viên công ty'], ['의사예요', 'uisayeyo', 'Là bác sĩ'], ['{Nieyo}', '{Nrieyo}', 'Là {Nv}']],
    text: 'Chữ cuối có phụ âm cuối (như 생, 원) thì dùng 이에요. Chữ cuối không có phụ âm cuối (như 사) thì dùng 예요. Hỏi thì lên giọng: 학생이에요?',
    drill: [
      { ins: 'Chọn đuôi câu đúng', ko: '학생 ___', ch: ['이에요', '예요'], a: 0, vi: '생 có phụ âm cuối ㅇ → 이에요', pv: 'Là sinh viên', chv: ['là (sau phụ âm cuối)', 'là (sau nguyên âm)'] },
      { ins: 'Chọn đuôi câu đúng', ko: '의사 ___', ch: ['예요', '이에요'], a: 0, vi: '사 không có phụ âm cuối → 예요', pv: 'Là bác sĩ', chv: ['là (sau nguyên âm)', 'là (sau phụ âm cuối)'] }
    ]
  },
  g_eunneun: {
    r: 'village', title: 'N + 은 / 는', mean: 'về N thì… (chủ đề câu)',
    rows: [['저는', 'jeoneun', 'Tôi thì… / Tôi là…'], ['이름은', 'ireumeun', 'Tên thì…'], ['저는 학생이에요', 'jeoneun haksaengieyo', 'Tôi là sinh viên']],
    text: 'Gắn sau danh từ để nói câu này nói về ai, về cái gì. Có phụ âm cuối dùng 은, không có thì dùng 는.',
    drill: [
      { ins: 'Chọn 은 hay 는', ko: '저(  ) 베트남 사람이에요.', ch: ['는', '은'], a: 0, vi: '저 không có phụ âm cuối → 는', pv: 'Tôi là người Việt Nam.', chv: ['(sau nguyên âm)', '(sau phụ âm cuối)'] },
      { ins: 'Chọn 은 hay 는', ko: '이름(  ) 민준이에요.', ch: ['은', '는'], a: 0, vi: '름 có phụ âm cuối ㅁ → 은', pv: 'Tên là Minjun.', chv: ['(sau phụ âm cuối)', '(sau nguyên âm)'] }
    ]
  },
  g_myeong: {
    r: 'village', title: 'Đếm người: số + 명', mean: 'N người',
    rows: [['한 명', 'han myeong', '1 người'], ['두 명', 'du myeong', '2 người'], ['세 명', 'se myeong', '3 người'], ['네 명', 'ne myeong', '4 người'], ['다섯 명', 'daseot myeong', '5 người'], ['여섯 명', 'yeoseot myeong', '6 người']],
    text: 'Đếm người dùng số thuần Hàn (하나, 둘, 셋, 넷…). Trước 명 thì 하나→한, 둘→두, 셋→세, 넷→네. Chú ý: 네 명 là 4 người, khác với 네 (vâng).',
    drill: [
      { ins: 'Chọn cách nói đúng: 2 người', ch: ['두 명', '둘 명', '이 명', '두 사람 명'], a: 0, vi: 'Trước 명 thì 둘 đổi thành 두', chv: ['2 người', 'sai: 둘 phải đổi thành 두', 'sai: đếm người dùng số thuần Hàn', 'sai: thừa 사람'] }
    ]
  },
  g_issda: {
    r: 'village', title: 'N + 이/가 있어요 / 없어요', mean: 'có N / không có N',
    rows: [['동생이 있어요', 'dongsaengi isseoyo', 'Tôi có em'], ['오빠가 있어요', 'oppaga isseoyo', 'Tôi có anh trai'], ['사진이 없어요', 'sajini eopseoyo', 'Không có ảnh']],
    text: '이/가 đánh dấu chủ ngữ. Có phụ âm cuối dùng 이, không có dùng 가. 있어요 = có, 없어요 = không có. Lên giọng ở cuối là thành câu hỏi: 동생이 있어요?',
    drill: [
      { ins: 'Chọn 이 hay 가', ko: '오빠(  ) 있어요.', ch: ['가', '이'], a: 0, vi: '빠 không có phụ âm cuối → 가', pv: 'Tôi có anh trai.', chv: ['(sau nguyên âm)', '(sau phụ âm cuối)'] },
      { ins: 'Chọn 이 hay 가', ko: '동생(  ) 없어요.', ch: ['이', '가'], a: 0, vi: '생 có phụ âm cuối ㅇ → 이', pv: 'Tôi không có em.', chv: ['(sau phụ âm cuối)', '(sau nguyên âm)'] }
    ]
  },
  g_eiss: {
    r: 'village', title: 'Nơi chốn + 에 있어요', mean: 'ở, trong (nơi nào đó)',
    rows: [['화장실이 어디에 있어요?', 'hwajangsiri eodie isseoyo?', 'Nhà vệ sinh ở đâu?'], ['저기에 있어요', 'jeogie isseoyo', 'Ở đằng kia'], ['방에 침대가 있어요', 'bange chimdaega isseoyo', 'Trong phòng có giường']],
    text: '에 gắn sau nơi chốn = ở, tại, trong. 여기 = đây, 저기 = đằng kia, 어디 = đâu.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '방(  ) 침대가 있어요.', ch: ['에', '가', '는', '예요'], a: 0, vi: 'Nơi chốn + 에 → 방에 = trong phòng', pv: 'Trong phòng có giường.', chv: ['ở, trong (nơi chốn)', 'chủ ngữ', 'chủ đề', 'là'] },
      { ins: 'Chọn từ đúng', ko: '화장실이 (  )에 있어요?', ch: ['어디', '여기', '뭐', '누구'], a: 0, vi: 'Hỏi nơi chốn dùng 어디', pv: 'Nhà vệ sinh ở (  )?', chv: ['đâu', 'đây', 'gì', 'ai'] }
    ]
  },

  // ───── Vùng 2 ─────
  g_num: {
    r: 'market', title: 'Số Hán-Hàn: 일, 이, 삼…', mean: 'số dùng cho giá tiền',
    rows: [['일', 'il', '1'], ['이', 'i', '2'], ['삼', 'sam', '3'], ['사', 'sa', '4'], ['오', 'o', '5'], ['육', 'yuk', '6'], ['칠', 'chil', '7'], ['팔', 'pal', '8'], ['구', 'gu', '9'], ['십', 'sip', '10']],
    text: 'Tiếng Hàn có hai bộ số. Bộ Hán-Hàn (일, 이, 삼…) dùng cho tiền, số điện thoại, ngày tháng. Bộ thuần Hàn (하나, 둘, 셋…) dùng để đếm người và đồ vật.',
    drill: [
      { ins: 'Số 7 đọc là gì?', ch: ['칠', '팔', '일', '구'], a: 0, vi: '칠 = 7', chv: ['7', '8', '1', '9'] },
      { ins: 'Số này là mấy?', ko: '사', ch: ['4', '3', '5', '6'], a: 0, vi: '사 = 4', pv: 'Số 4' }
    ]
  },
  g_money: {
    r: 'market', title: 'Tiền: 백, 천, 만 + 원', mean: 'trăm, nghìn, vạn + won',
    rows: [['백 원', 'baek won', '100 won'], ['천 원', 'cheon won', '1.000 won'], ['오천 원', 'ocheon won', '5.000 won'], ['만 원', 'man won', '10.000 won'], ['만 오천 원', 'man ocheon won', '15.000 won'], ['삼만 원', 'samman won', '30.000 won']],
    text: 'Người Hàn đếm theo vạn: 만 = 10.000. Số 1 đứng đầu thì bỏ đi: nói 천 (không nói 일천), 만 (không nói 일만).',
    drill: [
      { ins: 'Chọn giá đúng: 3.000 won', ch: ['삼천 원', '삼백 원', '삼만 원', '천삼 원'], a: 0, vi: '삼 = 3, 천 = 1.000 → 삼천 = 3.000', chv: ['3.000 won', '300 won', '30.000 won', 'sai'] },
      { ins: 'Giá này là bao nhiêu?', ko: '만 오천 원', ch: ['15.000 won', '5.000 won', '50.000 won', '10.500 won'], a: 0, vi: '만 = 10.000, 오천 = 5.000', pv: 'Mười lăm nghìn won' }
    ]
  },
  g_eul: {
    r: 'market', title: 'N + 을/를 좋아해요', mean: 'thích N',
    rows: [['사과를 좋아해요', 'sagwareul joahaeyo', 'Tôi thích táo'], ['빵을 좋아해요', 'ppangeul joahaeyo', 'Tôi thích bánh mì'], ['뭐를 좋아해요?', 'mworeul joahaeyo?', 'Bạn thích gì?']],
    text: '을/를 gắn sau cái được thích, được ăn, được mua. Có phụ âm cuối dùng 을, không có dùng 를. Khi nói nhanh hay bỏ 을/를: 사과 좋아해요.',
    drill: [
      { ins: 'Chọn 을 hay 를', ko: '사과(  ) 좋아해요.', ch: ['를', '을'], a: 0, vi: '과 không có phụ âm cuối → 를', pv: 'Tôi thích táo.', chv: ['(sau nguyên âm)', '(sau phụ âm cuối)'] },
      { ins: 'Chọn 을 hay 를', ko: '빵(  ) 좋아해요.', ch: ['을', '를'], a: 0, vi: '빵 có phụ âm cuối ㅇ → 을', pv: 'Tôi thích bánh mì.', chv: ['(sau phụ âm cuối)', '(sau nguyên âm)'] }
    ]
  },
  g_do: {
    r: 'market', title: 'N + 도', mean: 'N cũng…',
    rows: [['딸기도 좋아해요', 'ttalgido joahaeyo', 'Tôi cũng thích dâu tây'], ['저도요', 'jeodoyo', 'Tôi cũng vậy'], ['우유도 주세요', 'uyudo juseyo', 'Cho tôi cả sữa nữa']],
    text: '도 = cũng. 도 đứng thay chỗ của 은/는, 이/가, 을/를. Ví dụ: 사과를 좋아해요. 딸기도 좋아해요.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '사과를 좋아해요. 딸기(  ) 좋아해요.', ch: ['도', '를', '가', '는'], a: 0, vi: 'Cũng thích dâu → 딸기도', pv: 'Tôi thích táo. Tôi (  ) thích dâu tây.', chv: ['cũng', 'tân ngữ', 'chủ ngữ', 'chủ đề'] }
    ]
  },
  g_igeo: {
    r: 'market', title: '이거 / 그거 / 저거', mean: 'cái này / cái đó / cái kia',
    rows: [['이거', 'igeo', 'Cái này (gần người nói)'], ['그거', 'geugeo', 'Cái đó (gần người nghe)'], ['저거', 'jeogeo', 'Cái kia (xa cả hai)'], ['이 모자', 'i moja', 'Cái mũ này']],
    text: '이 = này, 그 = đó, 저 = kia. Đứng trước danh từ: 이 가방 = cái túi này, 저 모자 = cái mũ kia. Thêm 거 (đồ, cái) thành 이거, 그거, 저거.',
    drill: [
      { ins: 'Cái mũ ở xa cả bạn và người bán. Bạn hỏi gì?', ch: ['저거 얼마예요?', '이거 얼마예요?', '그거 얼마예요?', '어디예요?'], a: 0, vi: 'Xa cả hai người → 저거', chv: ['Cái kia bao nhiêu?', 'Cái này bao nhiêu?', 'Cái đó bao nhiêu?', 'Ở đâu?'] }
    ]
  },
  g_ayo: {
    r: 'market', title: 'Tính từ + 아요 / 어요', mean: 'đuôi lịch sự của tính từ',
    rows: [['비싸요', 'bissayo', 'Đắt (từ gốc 비싸다)'], ['싸요', 'ssayo', 'Rẻ (từ gốc 싸다)'], ['맛있어요', 'masisseoyo', 'Ngon (từ gốc 맛있다)'], ['예뻐요', 'yeppeoyo', 'Đẹp (từ gốc 예쁘다)'], ['매워요', 'maewoyo', 'Cay (từ gốc 맵다)']],
    text: 'Từ điển ghi dạng gốc có -다 (비싸다). Khi nói lịch sự thì đổi đuôi thành -요. Tính từ tự làm vị ngữ, không cần thêm "là": 비싸요 = (Cái này) đắt.',
    drill: [
      { ins: 'Chọn từ trái nghĩa với 비싸요', ch: ['싸요', '예뻐요', '맛있어요', '매워요'], a: 0, vi: '비싸요 = đắt, 싸요 = rẻ', chv: ['rẻ', 'đẹp', 'ngon', 'cay'] }
    ]
  },
  g_juseyo: {
    r: 'market', title: 'N + 주세요', mean: 'cho tôi N',
    rows: [['이거 주세요', 'igeo juseyo', 'Cho tôi cái này'], ['물 주세요', 'mul juseyo', 'Cho tôi nước'], ['물 좀 주세요', 'mul jom juseyo', 'Cho tôi xin chút nước']],
    text: '주세요 = xin đưa cho tôi. Dùng khi mua đồ, gọi món, nhờ ai đưa gì. Thêm 좀 nghe nhẹ nhàng hơn.',
    drill: [
      { ins: 'Bạn muốn mua cái mũ này. Bạn nói gì?', ch: ['이 모자 주세요.', '모자가 있어요.', '모자예요.', '모자를 좋아해요.'], a: 0, vi: 'Mua → N 주세요', chv: ['Cho tôi cái mũ này.', 'Có mũ.', 'Là cái mũ.', 'Tôi thích mũ.'] }
    ]
  },
  g_count: {
    r: 'market', title: 'Món + số đếm + 주세요', mean: 'gọi món theo số lượng',
    rows: [['김밥 하나 주세요', 'gimbap hana juseyo', 'Cho tôi 1 cơm cuộn'], ['라면 둘 주세요', 'ramyeon dul juseyo', 'Cho tôi 2 mì'], ['떡볶이 셋 주세요', 'tteokbokki set juseyo', 'Cho tôi 3 bánh gạo cay']],
    text: 'Đếm đồ vật, món ăn dùng số thuần Hàn: 하나, 둘, 셋, 넷. Thứ tự là món + số + 주세요. Giá tiền thì dùng số Hán-Hàn: 천 원.',
    drill: [
      { ins: 'Bạn muốn 2 bát mì. Bạn nói gì?', ch: ['라면 둘 주세요.', '라면 이 주세요.', '라면 두 명 주세요.', '라면 둘 있어요.'], a: 0, vi: 'Đếm món dùng số thuần Hàn: 둘', chv: ['Cho tôi 2 mì.', 'sai: đếm món dùng 둘', 'sai: 명 dùng để đếm người', 'Có 2 mì.'] }
    ]
  },
  g_hago: {
    r: 'market', title: 'N + 하고 + N', mean: 'N và N',
    rows: [['떡볶이하고 김밥', 'tteokbokkihago gimbap', 'Bánh gạo cay và cơm cuộn'], ['우유하고 빵 주세요', 'uyuhago ppang juseyo', 'Cho tôi sữa và bánh mì'], ['아버지하고 어머니', 'abeojihago eomeoni', 'Bố và mẹ']],
    text: '하고 nối hai danh từ, nghĩa là "và". Viết liền vào danh từ đứng trước.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '떡볶이(  ) 김밥 주세요.', ch: ['하고', '도', '를', '이'], a: 0, vi: 'Nối hai món → 하고 (và)', pv: 'Cho tôi bánh gạo cay (  ) cơm cuộn.', chv: ['và', 'cũng', 'tân ngữ', 'chủ ngữ'] }
    ]
  }
};
