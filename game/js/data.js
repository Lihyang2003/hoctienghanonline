// Hàn Du Ký — nội dung học (Vùng 1: Làng Hoa Anh Đào, TOPIK 1)
// Từ: ko (Hangul), rom (phiên âm La-tinh chuẩn Hàn), vi (nghĩa), t (chủ đề), ic (hình minh hoạ)
// {N} {Nr} {Nv} {Nieyo} {Nrieyo}: tên nhân vật người chơi, điền lúc chạy.

const NAMES = {
  mai: { N: '마이', Nr: 'mai', Nv: 'Mai', Nieyo: '마이예요', Nrieyo: 'maiyeyo' },
  nam: { N: '호앙', Nr: 'hoang', Nv: 'Hoàng', Nieyo: '호앙이에요', Nrieyo: 'hoangieyo' }
};

const W = {
  // ── Chào hỏi ──
  annyeong: { ko: '안녕하세요', rom: 'annyeonghaseyo', vi: 'Xin chào', t: 'greet' },
  gamsa: { ko: '감사합니다', rom: 'gamsahamnida', vi: 'Cảm ơn', t: 'greet' },
  joesong: { ko: '죄송합니다', rom: 'joesonghamnida', vi: 'Xin lỗi', t: 'greet' },
  ne: { ko: '네', rom: 'ne', vi: 'Vâng, dạ', t: 'greet' },
  aniyo: { ko: '아니요', rom: 'aniyo', vi: 'Không', t: 'greet' },
  bangap: { ko: '만나서 반갑습니다', rom: 'mannaseo bangapseumnida', vi: 'Rất vui được gặp', t: 'greet' },
  gwaenchana: { ko: '괜찮아요', rom: 'gwaenchanayo', vi: 'Không sao', t: 'greet' },
  gaseyo: { ko: '안녕히 가세요', rom: 'annyeonghi gaseyo', vi: 'Tạm biệt (nói với người đi)', t: 'greet' },
  gyeseyo: { ko: '안녕히 계세요', rom: 'annyeonghi gyeseyo', vi: 'Tạm biệt (nói với người ở lại)', t: 'greet' },
  s_welcome: { ko: '우리 마을에 잘 왔어요!', rom: 'uri maeure jal wasseoyo!', vi: 'Chào mừng đến làng của chúng ta!', t: 'greet' },

  // ── Giới thiệu bản thân ──
  ireum: { ko: '이름', rom: 'ireum', vi: 'Tên', t: 'intro' },
  jeo: { ko: '저', rom: 'jeo', vi: 'Tôi (lịch sự)', t: 'intro' },
  nara: { ko: '나라', rom: 'nara', vi: 'Đất nước', t: 'intro' },
  saram: { ko: '사람', rom: 'saram', vi: 'Người', t: 'intro' },
  vnsaram: { ko: '베트남 사람', rom: 'beteunam saram', vi: 'Người Việt Nam', t: 'intro', ic: 'i:vn' },
  krsaram: { ko: '한국 사람', rom: 'hanguk saram', vi: 'Người Hàn Quốc', t: 'intro', ic: 'i:kr' },
  haksaeng: { ko: '학생', rom: 'haksaeng', vi: 'Học sinh, sinh viên', t: 'intro', ic: 'p:student' },
  seonsaeng: { ko: '선생님', rom: 'seonsaengnim', vi: 'Giáo viên', t: 'intro', ic: 'p:teacher' },
  hoesawon: { ko: '회사원', rom: 'hoesawon', vi: 'Nhân viên công ty', t: 'intro', ic: 'p:office' },
  uisa: { ko: '의사', rom: 'uisa', vi: 'Bác sĩ', t: 'intro', ic: 'p:doctor' },
  s_nameq: { ko: '이름이 뭐예요?', rom: 'ireumi mwoyeyo?', vi: 'Bạn tên là gì?', t: 'intro' },
  s_namea: { ko: '제 이름은 {Nieyo}.', rom: 'je ireumeun {Nrieyo}.', vi: 'Tên tôi là {Nv}.', t: 'intro' },
  s_naraq: { ko: '어느 나라 사람이에요?', rom: 'eoneu nara saramieyo?', vi: 'Bạn là người nước nào?', t: 'intro' },
  s_viet: { ko: '저는 베트남 사람이에요.', rom: 'jeoneun beteunam saramieyo.', vi: 'Tôi là người Việt Nam.', t: 'intro' },
  s_student: { ko: '저는 학생이에요.', rom: 'jeoneun haksaengieyo.', vi: 'Tôi là sinh viên.', t: 'intro' },

  // ── Gia đình ──
  gajok: { ko: '가족', rom: 'gajok', vi: 'Gia đình', t: 'family', ic: 'p:family' },
  harabeoji: { ko: '할아버지', rom: 'harabeoji', vi: 'Ông', t: 'family', ic: 'p:grandpa' },
  halmeoni: { ko: '할머니', rom: 'halmeoni', vi: 'Bà', t: 'family', ic: 'p:grandma' },
  abeoji: { ko: '아버지', rom: 'abeoji', vi: 'Bố', t: 'family', ic: 'p:dad' },
  eomeoni: { ko: '어머니', rom: 'eomeoni', vi: 'Mẹ', t: 'family', ic: 'p:mom' },
  oppa: { ko: '오빠', rom: 'oppa', vi: 'Anh trai (em gái gọi)', t: 'family', ic: 'p:bro' },
  hyeong: { ko: '형', rom: 'hyeong', vi: 'Anh trai (em trai gọi)', t: 'family', ic: 'p:bro' },
  eonni: { ko: '언니', rom: 'eonni', vi: 'Chị gái (em gái gọi)', t: 'family', ic: 'p:sis' },
  nuna: { ko: '누나', rom: 'nuna', vi: 'Chị gái (em trai gọi)', t: 'family', ic: 'p:sis' },
  dongsaeng: { ko: '동생', rom: 'dongsaeng', vi: 'Em', t: 'family', ic: 'p:kid' },
  sajin: { ko: '사진', rom: 'sajin', vi: 'Ảnh', t: 'family', ic: 'i:photo' },
  isseoyo: { ko: '있어요', rom: 'isseoyo', vi: 'Có', t: 'family' },
  eopseoyo: { ko: '없어요', rom: 'eopseoyo', vi: 'Không có', t: 'family' },
  myeot: { ko: '몇 명', rom: 'myeot myeong', vi: 'Mấy người', t: 'family' },
  m1: { ko: '한 명', rom: 'han myeong', vi: '1 người', t: 'family' },
  m2: { ko: '두 명', rom: 'du myeong', vi: '2 người', t: 'family' },
  m3: { ko: '세 명', rom: 'se myeong', vi: '3 người', t: 'family' },
  m4: { ko: '네 명', rom: 'ne myeong', vi: '4 người', t: 'family' },
  m5: { ko: '다섯 명', rom: 'daseot myeong', vi: '5 người', t: 'family' },
  m6: { ko: '여섯 명', rom: 'yeoseot myeong', vi: '6 người', t: 'family' },
  s_famq: { ko: '가족이 몇 명이에요?', rom: 'gajogi myeot myeongieyo?', vi: 'Gia đình bạn có mấy người?', t: 'family' },
  s_fam6: { ko: '우리 가족은 여섯 명이에요.', rom: 'uri gajogeun yeoseot myeongieyo.', vi: 'Gia đình em có sáu người.', t: 'family' },
  s_dongq: { ko: '동생이 있어요?', rom: 'dongsaengi isseoyo?', vi: 'Bạn có em không?', t: 'family' },
  s_dongy: { ko: '네, 동생이 있어요.', rom: 'ne, dongsaengi isseoyo.', vi: 'Vâng, tôi có em.', t: 'family' },
  s_dongn: { ko: '아니요, 동생이 없어요.', rom: 'aniyo, dongsaengi eopseoyo.', vi: 'Không, tôi không có em.', t: 'family' },

  // ── Nhà cửa ──
  jip: { ko: '집', rom: 'jip', vi: 'Nhà', t: 'house', ic: 'i:house' },
  bang: { ko: '방', rom: 'bang', vi: 'Phòng', t: 'house', ic: 'i:room' },
  geosil: { ko: '거실', rom: 'geosil', vi: 'Phòng khách', t: 'house', ic: 'i:living' },
  bueok: { ko: '부엌', rom: 'bueok', vi: 'Bếp', t: 'house', ic: 'i:kitchen' },
  hwajangsil: { ko: '화장실', rom: 'hwajangsil', vi: 'Nhà vệ sinh', t: 'house', ic: 'i:toilet' },
  chimdae: { ko: '침대', rom: 'chimdae', vi: 'Giường', t: 'house', ic: 'i:bed' },
  chaeksang: { ko: '책상', rom: 'chaeksang', vi: 'Bàn học', t: 'house', ic: 'i:desk' },
  uija: { ko: '의자', rom: 'uija', vi: 'Ghế', t: 'house', ic: 'i:chair' },
  changmun: { ko: '창문', rom: 'changmun', vi: 'Cửa sổ', t: 'house', ic: 'i:window' },
  yeogi: { ko: '여기', rom: 'yeogi', vi: 'Ở đây, chỗ này', t: 'house' },
  jeogi: { ko: '저기', rom: 'jeogi', vi: 'Đằng kia', t: 'house' },
  eodi: { ko: '어디', rom: 'eodi', vi: 'Ở đâu', t: 'house' },
  eoseo: { ko: '어서 오세요', rom: 'eoseo oseyo', vi: 'Mời vào', t: 'house' },
  s_room: { ko: '여기가 {N} 씨 방이에요.', rom: 'yeogiga {Nr} ssi bangieyo.', vi: 'Đây là phòng của {Nv}.', t: 'house' },
  s_bed: { ko: '방에 침대가 있어요.', rom: 'bange chimdaega isseoyo.', vi: 'Trong phòng có giường.', t: 'house' },
  s_toiletq: { ko: '화장실이 어디에 있어요?', rom: 'hwajangsiri eodie isseoyo?', vi: 'Nhà vệ sinh ở đâu?', t: 'house' },

  // ── Khám phá: biển hiệu và đồ vật trong làng ──
  x_bus: { ko: '정류장', rom: 'jeongnyujang', vi: 'Trạm xe buýt', t: 'explore' },
  x_maeul: { ko: '벚꽃 마을', rom: 'beotkkot maeul', vi: 'Làng Hoa Anh Đào', t: 'explore' },
  x_hasuk: { ko: '하숙집', rom: 'hasukjip', vi: 'Nhà trọ', t: 'explore' },
  x_yeonmot: { ko: '연못', rom: 'yeonmot', vi: 'Cái ao', t: 'explore' },
  x_uche: { ko: '우체통', rom: 'uchetong', vi: 'Hòm thư', t: 'explore' },
  x_hoegwan: { ko: '마을 회관', rom: 'maeul hoegwan', vi: 'Nhà văn hoá làng', t: 'explore' },
  x_sijang: { ko: '시장', rom: 'sijang', vi: 'Chợ', t: 'explore' },
  x_japangi: { ko: '자판기', rom: 'japangi', vi: 'Máy bán hàng tự động', t: 'explore' },
  x_goyangi: { ko: '고양이', rom: 'goyangi', vi: 'Con mèo', t: 'explore' },
  x_kkot: { ko: '꽃', rom: 'kkot', vi: 'Hoa', t: 'explore' },
  x_namu: { ko: '나무', rom: 'namu', vi: 'Cây', t: 'explore' }
};

// Vùng: chủ đề theo thứ tự, người chấm thi, tab khám phá, chỗ xuất hiện
const REGIONS = {
  village: { n: 1, name: 'Làng Hoa Anh Đào', ko: '벚꽃 마을', short: 'Làng', topics: ['greet', 'intro', 'family', 'house'], test: 'ijang', explore: 'explore', spawn: [1000, 1215] }
};
const REGION_ORDER = ['village'];
const TOPIC_NAME = { greet: 'Chào hỏi', intro: 'Giới thiệu', family: 'Gia đình', house: 'Nhà cửa', explore: 'Khám phá làng' };
const TOPIC_KO = { greet: '인사', intro: '자기소개', family: '가족', house: '집', explore: '마을' };

// Bước bài học:
// {s:'npc'|'me', w:id | ko,rom,vi, pic}      lời thoại (có đọc to)
// {r:[opt...], ok:[i...], h:'gợi ý'}           người chơi chọn câu trả lời (opt = id hoặc [ko,rom,vi,why])
// {learn:[id...]}                               thẻ từ mới
// {note:{title, rows:[[ko,rom,vi]], text}}      thẻ ghi chú
// {gram:id}                                    thẻ ngữ pháp (GRAMMAR) + các câu luyện của nó
// {q:'lv'|'lk'|'lp'|'rv'|'rp'|'vk', w, pool}    nghe/đọc rồi chọn
// {q:'mc', ins, ko, audio, ch:[...], a, vi}     câu hỏi tình huống / kiểu TOPIK (a = vị trí đúng trong ch)
// {q:'build', vi, tiles, extra, w}              xếp câu
// {q:'type'|'dict', w}                          gõ chữ (dict = nghe rồi gõ)

const TOPICS = {
  greet: {
    npc: 'kim',
    steps: [
      { s: 'npc', w: 'annyeong' },
      { r: [['안녕하세요!', 'annyeonghaseyo!', 'Xin chào!'], 'gamsa', 'aniyo'], ok: [0], h: 'Chào lại bà Kim' },
      { s: 'npc', w: 'bangap' },
      { r: [['네, 만나서 반갑습니다.', 'ne, mannaseo bangapseumnida.', 'Vâng, rất vui được gặp bà.'], 'joesong', 'gyeseyo'], ok: [0], h: 'Đáp lại lời chào' },
      { s: 'npc', w: 's_welcome' },
      { r: [['감사합니다!', 'gamsahamnida!', 'Cảm ơn!'], 'gwaenchana', 'aniyo'], ok: [0], h: 'Cảm ơn bà' },
      { s: 'npc', ko: '자, 같이 배워요!', rom: 'ja, gachi baewoyo!', vi: 'Nào, cùng học nhé!' },
      { learn: ['annyeong', 'gamsa', 'joesong', 'ne'] },
      { q: 'lv', w: 'annyeong' },
      { q: 'lk', w: 'gamsa' },
      { q: 'rv', w: 'joesong' },
      { q: 'mc', ins: 'Bạn lỡ va vào bà Kim. Bạn nói gì?', ch: ['죄송합니다', '감사합니다', '안녕하세요', '네'], a: 0, vi: '죄송합니다 = Xin lỗi' },
      { q: 'type', w: 'ne' },
      { learn: ['aniyo', 'gwaenchana', 'gaseyo', 'gyeseyo'] },
      { note: { title: 'Hai câu tạm biệt', rows: [['안녕히 가세요', 'annyeonghi gaseyo', 'Nói với người ĐI'], ['안녕히 계세요', 'annyeonghi gyeseyo', 'Nói với người Ở LẠI']], text: 'Mình đi về, bà ở lại thì mình nói 계세요. Bà đi, mình ở lại thì nói 가세요.' } },
      { q: 'mc', ins: 'Bạn ra về, bà Kim ở lại. Bạn nói gì?', ch: ['안녕히 계세요', '안녕히 가세요', '만나서 반갑습니다', '괜찮아요'], a: 0, vi: 'Người ở lại là bà, nên dùng 계세요' },
      { q: 'lv', w: 'gwaenchana' },
      { q: 'vk', w: 'aniyo' },
      { q: 'build', vi: 'Vâng, rất vui được gặp.', tiles: ['네,', '만나서', '반갑습니다'], extra: ['괜찮아요'], say: '네, 만나서 반갑습니다' },
      { q: 'type', w: 'gamsa' },
      { s: 'npc', ko: '그럼, 안녕히 가세요!', rom: 'geureom, annyeonghi gaseyo!', vi: 'Vậy nhé, cháu về cẩn thận!' },
      { r: [['안녕히 계세요!', 'annyeonghi gyeseyo!', 'Bà ở lại mạnh khoẻ!'], ['안녕히 가세요!', 'annyeonghi gaseyo!', 'Tạm biệt (với người đi)', 'Bà ở lại, bạn mới là người đi'], 'joesong'], ok: [0], h: 'Bạn đi, bà ở lại' }
    ]
  },

  intro: {
    npc: 'minjun',
    steps: [
      { s: 'npc', ko: '안녕하세요! 저는 민준이에요.', rom: 'annyeonghaseyo! jeoneun minjunieyo.', vi: 'Xin chào! Mình là Minjun.' },
      { r: [['안녕하세요!', 'annyeonghaseyo!', 'Xin chào!'], 'gyeseyo', 'joesong'], ok: [0], h: 'Chào lại Minjun' },
      { s: 'npc', w: 's_nameq' },
      { r: ['s_namea', ['저는 의사예요.', 'jeoneun uisayeyo.', 'Tôi là bác sĩ.'], 'gamsa'], ok: [0], h: 'Nói tên của bạn' },
      { s: 'npc', ko: '아, {N} 씨! 어느 나라 사람이에요?', rom: 'a, {Nr} ssi! eoneu nara saramieyo?', vi: 'À, {Nv} (씨: gọi tên lịch sự)! Bạn là người nước nào?' },
      { r: ['s_viet', ['저는 한국 사람이에요.', 'jeoneun hanguk saramieyo.', 'Tôi là người Hàn Quốc.', 'Bạn là người Việt mà!'], 'gwaenchana'], ok: [0], h: 'Nói bạn là người Việt Nam' },
      { s: 'npc', ko: '저는 한국 사람이에요. 학생이에요.', rom: 'jeoneun hanguk saramieyo. haksaengieyo.', vi: 'Mình là người Hàn Quốc. Mình là sinh viên.' },
      { learn: ['jeo', 'ireum', 'nara', 'saram', 'vnsaram', 'krsaram'] },
      { q: 'rv', w: 's_nameq' },
      { q: 'rv', w: 's_naraq' },
      { q: 'lv', w: 'nara' },
      { q: 'lk', w: 'vnsaram', pool: ['krsaram', 'ireum', 'saram'] },
      { learn: ['haksaeng', 'seonsaeng', 'hoesawon', 'uisa'] },
      { gram: 'g_ieyo' },
      { gram: 'g_eunneun' },
      { q: 'lp', w: 'seonsaeng' },
      { q: 'rp', w: 'hoesawon' },
      { q: 'build', w: 's_viet', tiles: ['저는', '베트남', '사람이에요'], extra: ['한국'] },
      { q: 'type', w: 'haksaeng' },
      { q: 'mc', ins: 'Chọn câu trả lời đúng', ko: '가: 어느 나라 사람이에요?\n나: ______', ch: ['베트남 사람이에요.', '이름이 뭐예요?', '학생이 있어요.', '안녕히 가세요.'], a: 0, vi: 'Hỏi nước nào → trả lời tên nước', pv: 'A: Bạn là người nước nào?  B: ______', chv: ['Tôi là người Việt Nam.', 'Bạn tên là gì?', 'Có học sinh.', 'Tạm biệt.'] },
      { q: 'build', w: 's_student', tiles: ['저는', '학생이에요'], extra: ['의사예요'] },
      { q: 'dict', w: 'ireum' },
      { s: 'npc', ko: '만나서 반갑습니다, {N} 씨!', rom: 'mannaseo bangapseumnida, {Nr} ssi!', vi: 'Rất vui được gặp bạn, {Nv}!' },
      { r: [['네, 만나서 반갑습니다!', 'ne, mannaseo bangapseumnida!', 'Vâng, rất vui được gặp bạn!'], 'aniyo', 'joesong'], ok: [0], h: 'Đáp lại Minjun' }
    ]
  },

  family: {
    npc: 'jiwoo',
    steps: [
      { s: 'npc', ko: '안녕하세요! 저는 지우예요.', rom: 'annyeonghaseyo! jeoneun jiuyeyo.', vi: 'Em chào anh chị! Em là Jiwoo.' },
      { r: [['안녕하세요! 저는 {Nieyo}.', 'annyeonghaseyo! jeoneun {Nrieyo}.', 'Xin chào! Mình là {Nv}.'], 'gyeseyo', 'gamsa'], ok: [0], h: 'Chào và nói tên bạn' },
      { s: 'npc', ko: '이거 우리 가족 사진이에요.', rom: 'igeo uri gajok sajinieyo.', vi: 'Đây là ảnh gia đình em.', pic: 'family' },
      { s: 'npc', ko: '할아버지, 할머니, 아버지, 어머니, 오빠, 그리고 저예요!', rom: 'harabeoji, halmeoni, abeoji, eomeoni, oppa, geurigo jeoyeyo!', vi: 'Ông, bà, bố, mẹ, anh trai, và em!', pic: 'family' },
      { s: 'npc', w: 's_fam6', pic: 'family' },
      { learn: ['gajok', 'harabeoji', 'halmeoni', 'abeoji', 'eomeoni'] },
      { q: 'lp', w: 'abeoji' },
      { q: 'lp', w: 'halmeoni' },
      { q: 'rp', w: 'eomeoni' },
      { q: 'lv', w: 'gajok' },
      { learn: ['oppa', 'hyeong', 'eonni', 'nuna', 'dongsaeng'] },
      { note: { title: 'Gọi anh chị trong tiếng Hàn', rows: [['오빠', 'oppa', 'Em gái gọi anh trai'], ['형', 'hyeong', 'Em trai gọi anh trai'], ['언니', 'eonni', 'Em gái gọi chị gái'], ['누나', 'nuna', 'Em trai gọi chị gái']], text: 'Cách gọi tuỳ theo người nói là trai hay gái. Jiwoo là con gái nên gọi anh trai là 오빠.' } },
      { q: 'mc', ins: 'Bạn là con trai. Bạn gọi chị gái là gì?', ch: ['누나', '언니', '오빠', '형'], a: 0, vi: 'Em trai gọi chị gái là 누나' },
      { q: 'mc', ins: 'Jiwoo là con gái. Jiwoo gọi anh trai là gì?', ch: ['오빠', '형', '누나', '동생'], a: 0, vi: 'Em gái gọi anh trai là 오빠' },
      { gram: 'g_myeong', learnIds: ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'myeot'] },
      { q: 'lv', w: 'm4', pool: ['m3', 'm5', 'm6'] },
      { q: 'rv', w: 's_famq' },
      { q: 'mc', ins: 'Gia đình này có mấy người?', ko: '우리 가족은 다섯 명이에요.', ch: ['5 người', '4 người', '6 người', '3 người'], a: 0, vi: '다섯 명 = 5 người', pv: 'Gia đình tôi có năm người.' },
      { learn: ['sajin', 'isseoyo', 'eopseoyo'] },
      { gram: 'g_issda' },
      { q: 'build', vi: 'Tôi có em.', tiles: ['동생이', '있어요'], extra: ['없어요'], say: '동생이 있어요' },
      { q: 'type', w: 'gajok' },
      { q: 'dict', w: 'eomeoni' },
      { q: 'mc', ins: 'Đoạn văn nói về gì?', ko: '할아버지, 할머니, 아버지, 어머니가 있어요.', ch: ['가족', '이름', '나라', '방'], a: 0, vi: 'Ông, bà, bố, mẹ → gia đình (가족)', pv: 'Có ông, bà, bố và mẹ.' },
      { s: 'npc', w: 's_dongq' },
      { r: ['s_dongy', 's_dongn', 'gamsa'], ok: [0, 1], h: 'Bạn có em không? Trả lời thật nhé' },
      { s: 'npc', ko: '아, 그래요! 또 놀러 오세요!', rom: 'a, geuraeyo! tto nolleo oseyo!', vi: 'Ồ, vậy ạ! Lần sau lại sang chơi nhé!' }
    ]
  },

  house: {
    npc: 'ajumma',
    steps: [
      { s: 'npc', w: 'eoseo' },
      { r: [['안녕하세요!', 'annyeonghaseyo!', 'Xin chào!'], 'gyeseyo', 'aniyo'], ok: [0], h: 'Chào cô chủ nhà trọ' },
      { s: 'npc', w: 's_room', pic: 'room' },
      { r: [['감사합니다!', 'gamsahamnida!', 'Cảm ơn!'], 'joesong', 'gwaenchana'], ok: [0], h: 'Cảm ơn cô' },
      { s: 'npc', ko: '방에 침대, 책상, 의자가 있어요.', rom: 'bange chimdae, chaeksang, uijaga isseoyo.', vi: 'Trong phòng có giường, bàn học và ghế.', pic: 'room' },
      { r: ['s_toiletq', ['화장실이 있어요.', 'hwajangsiri isseoyo.', 'Có nhà vệ sinh.', 'Đây là câu kể, chưa phải câu hỏi'], ['화장실이에요.', 'hwajangsirieyo.', 'Là nhà vệ sinh.']], ok: [0], h: 'Hỏi nhà vệ sinh ở đâu' },
      { s: 'npc', ko: '화장실은 저기에 있어요.', rom: 'hwajangsireun jeogie isseoyo.', vi: 'Nhà vệ sinh ở đằng kia.' },
      { learn: ['jip', 'bang', 'geosil', 'bueok', 'hwajangsil'] },
      { q: 'lp', w: 'hwajangsil' },
      { q: 'rp', w: 'bueok' },
      { q: 'lv', w: 'geosil' },
      { learn: ['chimdae', 'chaeksang', 'uija', 'changmun'] },
      { q: 'lp', w: 'chimdae' },
      { q: 'lp', w: 'uija' },
      { q: 'rp', w: 'changmun' },
      { learn: ['yeogi', 'jeogi', 'eodi'] },
      { gram: 'g_eiss' },
      { q: 'rv', w: 's_toiletq' },
      { q: 'build', w: 's_bed', tiles: ['방에', '침대가', '있어요'], extra: ['없어요'] },
      { q: 'type', w: 'bang' },
      { q: 'dict', w: 'jip' },
      { q: 'mc', ins: 'Trong phòng KHÔNG có gì?', ko: '방에 침대가 있어요. 책상도 있어요. 의자는 없어요.', ch: ['의자', '침대', '책상', '창문'], a: 0, vi: 'Có giường. Cũng có bàn học. Không có ghế (의자는 없어요).', pv: 'Trong phòng có giường. Cũng có bàn học. Không có ghế.' },
      { s: 'npc', ko: '편히 쉬세요!', rom: 'pyeonhi swiseyo!', vi: 'Nghỉ ngơi thoải mái nhé!' },
      { r: [['감사합니다!', 'gamsahamnida!', 'Cảm ơn!'], 'joesong', 'annyeong'], ok: [0], h: 'Cảm ơn cô' }
    ]
  }
};

// Thi thử kiểu TOPIK I (6 câu nghe, 4 câu đọc)
const TESTS = {};
TESTS.village = [
  { sec: 'nghe', audio: '학생이에요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['네, 학생이에요.', '네, 학생이 없어요.', '아니요, 학생이 있어요.', '아니요, 학생이에요.'], a: 0, vi: 'Hỏi: Bạn là sinh viên à? → Vâng, tôi là sinh viên.', pv: 'Bạn là sinh viên à?', chv: ['Vâng, tôi là sinh viên.', 'Vâng, không có sinh viên.', 'Không, có sinh viên.', 'Không, là sinh viên.'] },
  { sec: 'nghe', audio: '동생이 있어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['네, 동생이 있어요.', '네, 동생이 없어요.', '아니요, 동생이에요.', '아니요, 동생이 있어요.'], a: 0, vi: 'Hỏi: Bạn có em không? → Vâng, tôi có em.', pv: 'Bạn có em không?', chv: ['Vâng, tôi có em.', 'Vâng, tôi không có em.', 'Không, là em.', 'Không, tôi có em.'] },
  { sec: 'nghe', audio: '죄송합니다.', ins: 'Nghe và chọn câu nói tiếp theo.', ch: ['괜찮아요.', '안녕하세요.', '만나서 반갑습니다.', '네, 감사합니다.'], a: 0, vi: 'Xin lỗi → Không sao.', pv: 'Xin lỗi.', chv: ['Không sao.', 'Xin chào.', 'Rất vui được gặp.', 'Vâng, cảm ơn.'] },
  { sec: 'nghe', audio: '안녕히 계세요.', ins: 'Nghe và chọn câu nói tiếp theo.', ch: ['안녕히 가세요.', '안녕히 계세요.', '죄송합니다.', '어서 오세요.'], a: 0, vi: 'Người kia đi về → mình ở lại nói 안녕히 가세요.', pv: 'Tạm biệt (người kia nói khi ra về).', chv: ['Tạm biệt (nói với người đi)', 'Tạm biệt (nói với người ở lại)', 'Xin lỗi', 'Mời vào'] },
  { sec: 'nghe', audio: '우리 가족은 네 명이에요. 아버지, 어머니, 오빠가 있어요.', ins: 'Nghe và chọn chủ đề.', ch: ['가족', '이름', '나라', '집'], a: 0, vi: 'Nói về bố, mẹ, anh trai → gia đình.', pv: 'Gia đình tôi có bốn người. Có bố, mẹ và anh trai.', chv: ['Gia đình', 'Tên', 'Đất nước', 'Nhà'] },
  { sec: 'nghe', audio: '저는 베트남 사람이에요.', ins: 'Nghe và chọn chủ đề.', ch: ['나라', '가족', '방', '이름'], a: 0, vi: 'Người Việt Nam → nói về đất nước.', pv: 'Tôi là người Việt Nam.', chv: ['Đất nước', 'Gia đình', 'Phòng', 'Tên'] },
  { sec: 'đọc', ko: '침대가 있어요. 책상도 있어요.', ins: 'Đọc và chọn chủ đề.', ch: ['방', '가족', '나라', '이름'], a: 0, vi: 'Có giường, có bàn học → căn phòng.', pv: 'Có giường. Cũng có bàn học.', chv: ['Phòng', 'Gia đình', 'Đất nước', 'Tên'] },
  { sec: 'đọc', ko: '저는 학생(    ). 이름은 민준이에요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['이에요', '예요', '있어요', '없어요'], a: 0, vi: '학생 có phụ âm cuối → 학생이에요.', pv: 'Tôi là sinh viên (  ). Tên là Minjun.', chv: ['là (sau phụ âm cuối)', 'là (sau nguyên âm)', 'có', 'không có'] },
  { sec: 'đọc', ko: '가: (    ) 사람이에요?\n나: 베트남 사람이에요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['어느 나라', '어디', '몇 명', '이름이 뭐'], a: 0, vi: '어느 나라 사람이에요? = Người nước nào?', pv: 'A: Bạn là người (  )?  B: Tôi là người Việt Nam.', chv: ['nước nào', 'ở đâu', 'mấy người', 'tên gì'] },
  { sec: 'đọc', ko: '가: 가족이 몇 명이에요?\n나: 다섯 명이에요.', ins: 'Gia đình người này có mấy người?', ch: ['5 người', '4 người', '3 người', '6 người'], a: 0, vi: '다섯 명 = 5 người.', pv: 'A: Gia đình bạn có mấy người?  B: Năm người.' }
];

const NPCS = {
  kim: { name: 'Bà Kim', ko: '김 할머니', topic: 'greet' },
  minjun: { name: 'Minjun', ko: '민준', topic: 'intro' },
  jiwoo: { name: 'Jiwoo', ko: '지우', topic: 'family' },
  ajumma: { name: 'Cô chủ nhà trọ', ko: '하숙집 아주머니', topic: 'house' },
  ijang: { name: 'Trưởng thôn', ko: '이장님', topic: 'test' }
};

const QUEST = {
  greet: { text: 'Chào Bà Kim ở sân làng', npc: 'kim' },
  intro: { text: 'Gặp Minjun bên ao sen', npc: 'minjun' },
  family: { text: 'Thăm Jiwoo ở nhà mái xanh', npc: 'jiwoo' },
  house: { text: 'Nhận phòng ở nhà trọ', npc: 'ajumma' },
  test_village: { text: 'Thi thử với trưởng thôn', npc: 'ijang' },
  done_village: { text: 'Đi theo đường phía đông sang Khu chợ', npc: null }
};
