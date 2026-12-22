// Hàn Du Ký — Vùng 3: Trường tiếng Hàn (TOPIK 1). Trường học, giờ và ngày, sinh hoạt hằng ngày, đi lại
REGIONS.school = { n: 3, name: 'Trường tiếng Hàn', ko: '한국어 학교', short: 'Trường', topics: ['school', 'time', 'daily', 'trans'], test: 'kang', explore: 'town', spawn: [110, 820] };
REGION_ORDER.push('school');
Object.assign(TOPIC_NAME, { school: 'Trường lớp', time: 'Giờ và ngày', daily: 'Một ngày của tôi', trans: 'Đi lại', town: 'Khám phá phố' });
Object.assign(TOPIC_KO, { school: '학교', time: '시간', daily: '하루', trans: '교통', town: '거리' });

Object.assign(W, {
  // ── Trường lớp ──
  hakgyo: { ko: '학교', rom: 'hakgyo', vi: 'Trường học', t: 'school', ic: 'i:school' },
  gyosil: { ko: '교실', rom: 'gyosil', vi: 'Phòng học, lớp học', t: 'school', ic: 'i:classroom' },
  chaek: { ko: '책', rom: 'chaek', vi: 'Quyển sách', t: 'school', ic: 'i:book' },
  gongchaek: { ko: '공책', rom: 'gongchaek', vi: 'Quyển vở', t: 'school', ic: 'i:notebook' },
  yeonpil: { ko: '연필', rom: 'yeonpil', vi: 'Bút chì', t: 'school', ic: 'i:pencil' },
  bolpen: { ko: '볼펜', rom: 'bolpen', vi: 'Bút bi', t: 'school', ic: 'i:pen' },
  jiugae: { ko: '지우개', rom: 'jiugae', vi: 'Cục tẩy', t: 'school', ic: 'i:eraser' },
  sigye: { ko: '시계', rom: 'sigye', vi: 'Đồng hồ', t: 'school', ic: 'i:clock' },
  chingu: { ko: '친구', rom: 'chingu', vi: 'Bạn bè', t: 'school', ic: 'i:friends' },
  sueop: { ko: '수업', rom: 'sueop', vi: 'Giờ học, tiết học', t: 'school' },
  sukje: { ko: '숙제', rom: 'sukje', vi: 'Bài tập về nhà', t: 'school', ic: 'i:homework' },
  siheom: { ko: '시험', rom: 'siheom', vi: 'Bài thi, kỳ thi', t: 'school', ic: 'i:exam' },
  hangugeo: { ko: '한국어', rom: 'hangugeo', vi: 'Tiếng Hàn', t: 'school' },
  gongbu: { ko: '공부해요', rom: 'gongbuhaeyo', vi: 'Học (bài)', t: 'school' },
  eoryeowo: { ko: '어려워요', rom: 'eoryeowoyo', vi: 'Khó', t: 'school' },
  swiwo: { ko: '쉬워요', rom: 'swiwoyo', vi: 'Dễ', t: 'school' },
  jaemi: { ko: '재미있어요', rom: 'jaemiisseoyo', vi: 'Thú vị, hay', t: 'school' },
  nugu: { ko: '누구', rom: 'nugu', vi: 'Ai', t: 'school' },
  s_igeomwo: { ko: '이게 뭐예요?', rom: 'ige mwoyeyo?', vi: 'Cái này là gì?', t: 'school' },
  s_chaek: { ko: '책이에요.', rom: 'chaegieyo.', vi: 'Là quyển sách.', t: 'school' },
  s_jaemi: { ko: '한국어 공부가 재미있어요.', rom: 'hangugeo gongbuga jaemiisseoyo.', vi: 'Học tiếng Hàn thú vị lắm.', t: 'school' },

  // ── Giờ và ngày ──
  net: { ko: '넷', rom: 'net', vi: 'Bốn (thuần Hàn)', t: 'time' },
  daseot: { ko: '다섯', rom: 'daseot', vi: 'Năm (thuần Hàn)', t: 'time' },
  yeoseot: { ko: '여섯', rom: 'yeoseot', vi: 'Sáu (thuần Hàn)', t: 'time' },
  ilgop: { ko: '일곱', rom: 'ilgop', vi: 'Bảy (thuần Hàn)', t: 'time' },
  yeodeol: { ko: '여덟', rom: 'yeodeol', vi: 'Tám (thuần Hàn)', t: 'time' },
  ahop: { ko: '아홉', rom: 'ahop', vi: 'Chín (thuần Hàn)', t: 'time' },
  yeol: { ko: '열', rom: 'yeol', vi: 'Mười (thuần Hàn)', t: 'time' },
  si: { ko: '시', rom: 'si', vi: 'Giờ (mấy giờ)', t: 'time', ic: 'i:clock' },
  bun: { ko: '분', rom: 'bun', vi: 'Phút', t: 'time' },
  ban: { ko: '반', rom: 'ban', vi: 'Rưỡi (30 phút)', t: 'time' },
  myeotsi: { ko: '몇 시', rom: 'myeot si', vi: 'Mấy giờ', t: 'time' },
  jigeum: { ko: '지금', rom: 'jigeum', vi: 'Bây giờ', t: 'time' },
  oneul: { ko: '오늘', rom: 'oneul', vi: 'Hôm nay', t: 'time' },
  naeil: { ko: '내일', rom: 'naeil', vi: 'Ngày mai', t: 'time' },
  eoje: { ko: '어제', rom: 'eoje', vi: 'Hôm qua', t: 'time' },
  achim: { ko: '아침', rom: 'achim', vi: 'Buổi sáng; bữa sáng', t: 'time' },
  jeonyeok: { ko: '저녁', rom: 'jeonyeok', vi: 'Buổi tối; bữa tối', t: 'time' },
  d_wol: { ko: '월요일', rom: 'woryoil', vi: 'Thứ Hai', t: 'time' },
  d_hwa: { ko: '화요일', rom: 'hwayoil', vi: 'Thứ Ba', t: 'time' },
  d_su: { ko: '수요일', rom: 'suyoil', vi: 'Thứ Tư', t: 'time' },
  d_mok: { ko: '목요일', rom: 'mogyoil', vi: 'Thứ Năm', t: 'time' },
  d_geum: { ko: '금요일', rom: 'geumyoil', vi: 'Thứ Sáu', t: 'time' },
  d_to: { ko: '토요일', rom: 'toyoil', vi: 'Thứ Bảy', t: 'time' },
  d_il: { ko: '일요일', rom: 'iryoil', vi: 'Chủ nhật', t: 'time' },
  musun: { ko: '무슨 요일', rom: 'museun yoil', vi: 'Thứ mấy', t: 'time' },
  sijak: { ko: '시작해요', rom: 'sijakhaeyo', vi: 'Bắt đầu', t: 'time' },
  s_myeotsi: { ko: '지금 몇 시예요?', rom: 'jigeum myeot siyeyo?', vi: 'Bây giờ là mấy giờ?', t: 'time' },
  s_3si: { ko: '세 시예요.', rom: 'se siyeyo.', vi: 'Ba giờ.', t: 'time' },
  s_yoil: { ko: '오늘 무슨 요일이에요?', rom: 'oneul museun yoirieyo?', vi: 'Hôm nay là thứ mấy?', t: 'time' },
  s_class: { ko: '수업이 아홉 시에 시작해요.', rom: 'sueobi ahop sie sijakhaeyo.', vi: 'Giờ học bắt đầu lúc 9 giờ.', t: 'time' },

  // ── Một ngày của tôi ──
  gayo: { ko: '가요', rom: 'gayo', vi: 'Đi', t: 'daily' },
  wayo: { ko: '와요', rom: 'wayo', vi: 'Đến', t: 'daily' },
  meogeoyo: { ko: '먹어요', rom: 'meogeoyo', vi: 'Ăn', t: 'daily' },
  masyeoyo: { ko: '마셔요', rom: 'masyeoyo', vi: 'Uống', t: 'daily' },
  bwayo: { ko: '봐요', rom: 'bwayo', vi: 'Xem, nhìn', t: 'daily' },
  jayo: { ko: '자요', rom: 'jayo', vi: 'Ngủ', t: 'daily' },
  ireonayo: { ko: '일어나요', rom: 'ireonayo', vi: 'Thức dậy', t: 'daily' },
  ilgeoyo: { ko: '읽어요', rom: 'ilgeoyo', vi: 'Đọc', t: 'daily' },
  mannayo: { ko: '만나요', rom: 'mannayo', vi: 'Gặp', t: 'daily' },
  undong: { ko: '운동해요', rom: 'undonghaeyo', vi: 'Tập thể dục', t: 'daily' },
  doseogwan: { ko: '도서관', rom: 'doseogwan', vi: 'Thư viện', t: 'daily', ic: 'i:library' },
  kape: { ko: '카페', rom: 'kape', vi: 'Quán cà phê', t: 'daily', ic: 'i:cafe' },
  keopi: { ko: '커피', rom: 'keopi', vi: 'Cà phê', t: 'daily', ic: 'i:coffee' },
  yeonghwa: { ko: '영화', rom: 'yeonghwa', vi: 'Phim', t: 'daily', ic: 'i:movie' },
  jumal: { ko: '주말', rom: 'jumal', vi: 'Cuối tuần', t: 'daily' },
  maeil: { ko: '매일', rom: 'maeil', vi: 'Mỗi ngày', t: 'daily' },
  s_eodi: { ko: '어디에 가요?', rom: 'eodie gayo?', vi: 'Bạn đi đâu đấy?', t: 'daily' },
  s_gongbu: { ko: '도서관에서 공부해요.', rom: 'doseogwaneseo gongbuhaeyo.', vi: 'Tôi học ở thư viện.', t: 'daily' },
  s_jumal: { ko: '주말에 뭐 해요?', rom: 'jumare mwo haeyo?', vi: 'Cuối tuần bạn làm gì?', t: 'daily' },
  s_yeonghwa: { ko: '친구하고 영화를 봐요.', rom: 'chinguhago yeonghwareul bwayo.', vi: 'Tôi xem phim với bạn.', t: 'daily' },
  s_7si: { ko: '일곱 시에 일어나요.', rom: 'ilgop sie ireonayo.', vi: 'Tôi dậy lúc 7 giờ.', t: 'daily' },

  // ── Đi lại ──
  beoseu: { ko: '버스', rom: 'beoseu', vi: 'Xe buýt', t: 'trans', ic: 'i:bus' },
  jihacheol: { ko: '지하철', rom: 'jihacheol', vi: 'Tàu điện ngầm', t: 'trans', ic: 'i:subway' },
  taeksi: { ko: '택시', rom: 'taeksi', vi: 'Taxi', t: 'trans', ic: 'i:taxi' },
  jajeongeo: { ko: '자전거', rom: 'jajeongeo', vi: 'Xe đạp', t: 'trans', ic: 'i:bike' },
  gicha: { ko: '기차', rom: 'gicha', vi: 'Tàu hoả', t: 'trans', ic: 'i:train' },
  bihaenggi: { ko: '비행기', rom: 'bihaenggi', vi: 'Máy bay', t: 'trans', ic: 'i:plane' },
  yeok: { ko: '역', rom: 'yeok', vi: 'Nhà ga', t: 'trans' },
  tayo: { ko: '타요', rom: 'tayo', vi: 'Đi (xe), lên (xe)', t: 'trans' },
  naeryeoyo: { ko: '내려요', rom: 'naeryeoyo', vi: 'Xuống (xe)', t: 'trans' },
  georeoseo: { ko: '걸어서', rom: 'georeoseo', vi: 'Đi bộ (bằng chân)', t: 'trans' },
  meoreoyo: { ko: '멀어요', rom: 'meoreoyo', vi: 'Xa', t: 'trans' },
  gakkawoyo: { ko: '가까워요', rom: 'gakkawoyo', vi: 'Gần', t: 'trans' },
  eotteoke: { ko: '어떻게', rom: 'eotteoke', vi: 'Bằng cách nào, thế nào', t: 'trans' },
  oenjjok: { ko: '왼쪽', rom: 'oenjjok', vi: 'Bên trái', t: 'trans' },
  oreunjjok: { ko: '오른쪽', rom: 'oreunjjok', vi: 'Bên phải', t: 'trans' },
  s_eotteoke: { ko: '학교에 어떻게 가요?', rom: 'hakgyoe eotteoke gayo?', vi: 'Bạn đến trường bằng gì?', t: 'trans' },
  s_jihacheol: { ko: '지하철로 가요.', rom: 'jihacheollo gayo.', vi: 'Tôi đi bằng tàu điện ngầm.', t: 'trans' },
  s_meoreoyo: { ko: '여기에서 멀어요?', rom: 'yeogieseo meoreoyo?', vi: 'Từ đây có xa không?', t: 'trans' },
  s_10bun: { ko: '걸어서 십 분이에요.', rom: 'georeoseo sip bunieyo.', vi: 'Đi bộ mất mười phút.', t: 'trans' },
  s_oreun: { ko: '오른쪽으로 가세요.', rom: 'oreunjjogeuro gaseyo.', vi: 'Hãy đi về bên phải.', t: 'trans' },
  s_naeryeo: { ko: '여기에서 내려요.', rom: 'yeogieseo naeryeoyo.', vi: 'Tôi xuống ở đây.', t: 'trans' },

  // ── Khám phá phố ──
  z_hakgyo: { ko: '한국어 학교', rom: 'hangugeo hakgyo', vi: 'Trường tiếng Hàn', t: 'town' },
  z_seojeom: { ko: '서점', rom: 'seojeom', vi: 'Hiệu sách', t: 'town' },
  z_unjang: { ko: '운동장', rom: 'undongjang', vi: 'Sân vận động, sân trường', t: 'town' },
  z_sinho: { ko: '신호등', rom: 'sinhodeung', vi: 'Đèn giao thông', t: 'town' },
  z_hoengdan: { ko: '횡단보도', rom: 'hoengdanbodo', vi: 'Vạch sang đường', t: 'town' },
  z_bomyeok: { ko: '봄역', rom: 'bomyeok', vi: 'Ga Mùa Xuân (tên ga)', t: 'town' },
  z_chulgu: { ko: '출구', rom: 'chulgu', vi: 'Lối ra', t: 'town' },
  z_apateu: { ko: '아파트', rom: 'apateu', vi: 'Chung cư', t: 'town' },
  z_taegeukgi: { ko: '태극기', rom: 'taegeukgi', vi: 'Quốc kỳ Hàn Quốc', t: 'town' },
  z_hwadan: { ko: '화단', rom: 'hwadan', vi: 'Bồn hoa', t: 'town' },
  z_bidulgi: { ko: '비둘기', rom: 'bidulgi', vi: 'Chim bồ câu', t: 'town' }
});

Object.assign(TOPICS, {
  school: {
    npc: 'lee',
    steps: [
      { s: 'npc', ko: '안녕하세요! 한국어 학교에 온 걸 환영해요.', rom: 'annyeonghaseyo! hangugeo hakgyoe on geol hwanyeonghaeyo.', vi: 'Xin chào! Chào mừng em đến trường tiếng Hàn.' },
      { r: [['안녕하세요, 선생님!', 'annyeonghaseyo, seonsaengnim!', 'Em chào cô ạ!'], 'gaseyo', 'aniyo'], ok: [0], h: 'Chào cô giáo' },
      { s: 'npc', ko: '저는 이 선생님이에요. 여기가 우리 교실이에요.', rom: 'jeoneun i seonsaengnimieyo. yeogiga uri gyosirieyo.', vi: 'Cô là cô Lee. Đây là lớp học của chúng ta.', pic: 'classroom' },
      { learn: ['hakgyo', 'gyosil', 'chaek', 'gongchaek', 'yeonpil'] },
      { q: 'lp', w: 'chaek' },
      { q: 'lp', w: 'yeonpil' },
      { q: 'rp', w: 'gongchaek' },
      { q: 'lv', w: 'hakgyo' },
      { learn: ['bolpen', 'jiugae', 'sigye', 'chingu'] },
      { q: 'lp', w: 'jiugae' },
      { q: 'rp', w: 'bolpen' },
      { q: 'lk', w: 'sigye' },
      { s: 'npc', w: 's_igeomwo', pic: 'book' },
      { r: ['s_chaek', ['책이 있어요.', 'chaegi isseoyo.', 'Có quyển sách.', 'Cô hỏi đây là cái gì'], 'gamsa'], ok: [0], h: 'Trả lời: đây là quyển sách' },
      { learn: ['sueop', 'sukje', 'siheom', 'hangugeo', 'gongbu'] },
      { q: 'rp', w: 'sukje' },
      { q: 'lv', w: 'siheom' },
      { learn: ['eoryeowo', 'swiwo', 'jaemi'] },
      { gram: 'g_an' },
      { s: 'npc', ko: '한국어 공부 어때요?', rom: 'hangugeo gongbu eottaeyo?', vi: 'Học tiếng Hàn thấy thế nào em?' },
      { r: ['s_jaemi', ['한국어 공부가 없어요.', 'hangugeo gongbuga eopseoyo.', 'Không có việc học tiếng Hàn.', 'Câu này không hợp với câu hỏi'], 'joesong'], ok: [0], h: 'Nói học tiếng Hàn rất thú vị' },
      { learn: ['nugu'] },
      { q: 'mc', ins: 'Muốn hỏi “Người này là ai?” thì nói gì?', ch: ['누구예요?', '뭐예요?', '어디예요?', '얼마예요?'], a: 0, vi: '누구 = ai', chv: ['Là ai?', 'Là gì?', 'Ở đâu?', 'Bao nhiêu tiền?'] },
      { q: 'build', w: 's_igeomwo', tiles: ['이게', '뭐예요?'], extra: ['누구예요?'] },
      { q: 'type', w: 'chaek' },
      { q: 'dict', w: 'hakgyo' },
      { q: 'mc', ins: 'Người này thấy học tiếng Hàn thế nào?', ko: '한국어 수업이 재미있어요. 그런데 숙제가 많아요.', ch: ['Thú vị nhưng nhiều bài tập', 'Khó và chán', 'Dễ và ít bài tập', 'Không có lớp học'], a: 0, vi: '재미있어요 = thú vị, 숙제가 많아요 = bài tập nhiều', pv: 'Lớp tiếng Hàn thú vị. Nhưng bài tập về nhà nhiều.' },
      { s: 'npc', ko: '내일 또 만나요!', rom: 'naeil tto mannayo!', vi: 'Mai gặp lại nhé!' },
      { r: [['네, 선생님. 안녕히 계세요!', 'ne, seonsaengnim. annyeonghi gyeseyo!', 'Vâng ạ. Em chào cô!'], ['안녕히 주무세요.', 'annyeonghi jumuseyo.', 'Chúc ngủ ngon.', 'Đang là ban ngày mà'], 'gamsa'], ok: [0], h: 'Chào cô rồi về' }
    ]
  },

  time: {
    npc: 'guard',
    steps: [
      { s: 'npc', ko: '안녕하세요! 학생, 수업에 가요?', rom: 'annyeonghaseyo! haksaeng, sueobe gayo?', vi: 'Chào cháu! Cháu đi học à?' },
      { r: [['네, 안녕하세요!', 'ne, annyeonghaseyo!', 'Vâng, cháu chào chú!'], 'gaseyo', 'joesong'], ok: [0], h: 'Chào chú bảo vệ' },
      { s: 'npc', ko: '자, 시간을 배워요. 학교 시계를 보세요.', rom: 'ja, siganeul baewoyo. hakgyo sigyereul boseyo.', vi: 'Nào, học cách nói giờ nhé. Cháu nhìn đồng hồ của trường đi.', pic: 'clock3' },
      { learn: ['net', 'daseot', 'yeoseot', 'ilgop', 'yeodeol', 'ahop', 'yeol'] },
      { q: 'lv', w: 'ilgop' },
      { q: 'lk', w: 'yeol' },
      { q: 'vk', w: 'ahop' },
      { learn: ['si', 'bun', 'ban', 'myeotsi', 'jigeum'] },
      { gram: 'g_si' },
      { q: 'mc', ins: 'Đồng hồ chỉ 3 giờ. Nói thế nào?', ch: ['세 시예요.', '삼 시예요.', '셋 시예요.', '세 분이에요.'], a: 0, vi: 'Giờ dùng số thuần Hàn: 셋 → 세 시', chv: ['3 giờ.', 'sai: giờ dùng số thuần Hàn', 'sai: 셋 phải đổi thành 세', '3 phút.'] },
      { q: 'mc', ins: 'Nghe và chọn giờ đúng', audio: '열 시 삼십 분이에요.', ch: ['10:30', '10:13', '3:10', '12:30'], a: 0, vi: '열 시 = 10 giờ, 삼십 분 = 30 phút', pv: 'Mười giờ ba mươi phút.' },
      { s: 'npc', w: 's_myeotsi', pic: 'clock3' },
      { r: ['s_3si', ['세 분이에요.', 'se bunieyo.', 'Ba phút.', 'Chú hỏi giờ, không hỏi phút'], ['삼 시예요.', 'sam siyeyo.', '(sai) 3 giờ', 'Giờ dùng số thuần Hàn: 세 시']], ok: [0], h: 'Đồng hồ chỉ 3 giờ' },
      { learn: ['oneul', 'naeil', 'eoje', 'achim', 'jeonyeok'] },
      { q: 'lv', w: 'naeil' },
      { q: 'rv', w: 'eoje' },
      { learn: ['d_wol', 'd_hwa', 'd_su', 'd_mok', 'd_geum', 'd_to', 'd_il', 'musun'] },
      { gram: 'g_etime' },
      { q: 'rv', w: 's_yoil' },
      { q: 'lv', w: 'd_geum', pool: ['d_mok', 'd_to', 'd_il'] },
      { q: 'mc', ins: 'Hôm nay là thứ Hai. Ngày mai là thứ mấy?', ch: ['화요일', '수요일', '일요일', '월요일'], a: 0, vi: 'Sau thứ Hai (월요일) là thứ Ba (화요일)' },
      { learn: ['sijak'] },
      { q: 'build', w: 's_class', tiles: ['수업이', '아홉 시에', '시작해요'], extra: ['아홉 분에'] },
      { q: 'type', w: 'jigeum' },
      { q: 'dict', w: 'naeil' },
      { s: 'npc', ko: '고마워요! 수업에 늦지 마세요!', rom: 'gomawoyo! sueobe neutji maseyo!', vi: 'Giỏi lắm! Đừng đến lớp muộn nhé!' },
      { r: [['네, 감사합니다!', 'ne, gamsahamnida!', 'Vâng, cảm ơn chú!'], 'joesong', 'aniyo'], ok: [0], h: 'Đáp lại chú' }
    ]
  },

  daily: {
    npc: 'yuki',
    steps: [
      { s: 'npc', ko: '안녕하세요! 저는 유키예요. 일본 사람이에요.', rom: 'annyeonghaseyo! jeoneun yukiyeyo. ilbon saramieyo.', vi: 'Chào bạn! Mình là Yuki. Mình là người Nhật.' },
      { r: [['안녕하세요! 저는 {Nieyo}.', 'annyeonghaseyo! jeoneun {Nrieyo}.', 'Xin chào! Mình là {Nv}.'], 'gyeseyo', 'gamsa'], ok: [0], h: 'Chào và nói tên bạn' },
      { s: 'npc', w: 's_eodi' },
      { r: [['학교에 가요.', 'hakgyoe gayo.', 'Mình đi đến trường.'], ['학교예요.', 'hakgyoyeyo.', 'Là trường học.', 'Bạn ấy hỏi bạn đi đâu'], 'aniyo'], ok: [0], h: 'Nói bạn đi đến trường' },
      { s: 'npc', ko: '저는 도서관에 가요. 도서관에서 공부해요.', rom: 'jeoneun doseogwane gayo. doseogwaneseo gongbuhaeyo.', vi: 'Mình đi thư viện. Mình học ở thư viện.' },
      { learn: ['gayo', 'wayo', 'meogeoyo', 'masyeoyo', 'bwayo'] },
      { q: 'lv', w: 'meogeoyo' },
      { q: 'lk', w: 'bwayo' },
      { q: 'rv', w: 'masyeoyo' },
      { gram: 'g_verb' },
      { learn: ['jayo', 'ireonayo', 'ilgeoyo', 'mannayo', 'undong'] },
      { q: 'lv', w: 'ireonayo' },
      { q: 'rv', w: 'ilgeoyo' },
      { learn: ['doseogwan', 'kape', 'keopi', 'yeonghwa'] },
      { q: 'lp', w: 'doseogwan' },
      { q: 'lp', w: 'keopi' },
      { q: 'rp', w: 'yeonghwa' },
      { gram: 'g_ega' },
      { gram: 'g_eseo' },
      { q: 'build', w: 's_gongbu', tiles: ['도서관에서', '공부해요'], extra: ['도서관에'] },
      { learn: ['jumal', 'maeil'] },
      { s: 'npc', w: 's_jumal' },
      { r: ['s_yeonghwa', ['주말이에요.', 'jumarieyo.', 'Là cuối tuần.', 'Bạn ấy hỏi bạn làm gì'], ['영화가 비싸요.', 'yeonghwaga bissayo.', 'Phim đắt.']], ok: [0], h: 'Nói bạn xem phim với bạn bè' },
      { q: 'mc', ins: 'Yuki thức dậy lúc mấy giờ?', ko: '저는 매일 일곱 시에 일어나요. 여덟 시에 아침을 먹어요.', ch: ['7 giờ', '8 giờ', '9 giờ', '6 giờ'], a: 0, vi: '일곱 시에 일어나요 = dậy lúc 7 giờ', pv: 'Mình dậy lúc 7 giờ mỗi ngày. Mình ăn sáng lúc 8 giờ.' },
      { q: 'build', w: 's_7si', tiles: ['일곱 시에', '일어나요'], extra: ['일곱 분에'] },
      { q: 'type', w: 'kape' },
      { q: 'dict', w: 'gayo' },
      { s: 'npc', ko: '우리 같이 커피 마셔요!', rom: 'uri gachi keopi masyeoyo!', vi: 'Mình cùng đi uống cà phê nhé!' },
      { r: [['좋아요!', 'joayo!', 'Hay đấy!'], ['커피예요.', 'keopiyeyo.', 'Là cà phê.', 'Hãy đồng ý lời rủ'], 'joesong'], ok: [0], h: 'Đồng ý đi cùng Yuki' }
    ]
  },

  trans: {
    npc: 'junho',
    steps: [
      { s: 'npc', ko: '안녕하세요! 봄역이에요. 어디에 가요?', rom: 'annyeonghaseyo! bomyeogieyo. eodie gayo?', vi: 'Xin chào! Đây là ga Mùa Xuân. Bạn đi đâu ạ?' },
      { r: [['시장에 가요.', 'sijange gayo.', 'Tôi đi chợ.'], ['시장이에요.', 'sijangieyo.', 'Là chợ.', 'Anh ấy hỏi bạn đi đâu'], 'gamsa'], ok: [0], h: 'Nói bạn đi chợ' },
      { s: 'npc', w: 's_10bun' },
      { learn: ['beoseu', 'jihacheol', 'taeksi', 'jajeongeo', 'gicha', 'bihaenggi'] },
      { q: 'lp', w: 'beoseu' },
      { q: 'lp', w: 'taeksi' },
      { q: 'rp', w: 'jihacheol' },
      { q: 'lk', w: 'jajeongeo' },
      { q: 'rp', w: 'bihaenggi' },
      { learn: ['yeok', 'tayo', 'naeryeoyo', 'georeoseo'] },
      { gram: 'g_ro' },
      { s: 'npc', w: 's_eotteoke' },
      { r: ['s_jihacheol', ['지하철이에요.', 'jihacheorieyo.', 'Là tàu điện ngầm.', 'Hãy dùng 로 để nói đi bằng gì'], ['지하철을 좋아해요.', 'jihacheoreul joahaeyo.', 'Tôi thích tàu điện ngầm.']], ok: [0], h: 'Nói bạn đi bằng tàu điện ngầm' },
      { learn: ['meoreoyo', 'gakkawoyo', 'eotteoke', 'oenjjok', 'oreunjjok'] },
      { q: 'rv', w: 's_meoreoyo' },
      { q: 'vk', w: 'gakkawoyo' },
      { q: 'lv', w: 's_oreun' },
      { q: 'rv', w: 's_naeryeo' },
      { q: 'mc', ins: 'Nghe: trạm xe buýt ở đâu?', audio: '버스 정류장은 왼쪽에 있어요.', ch: ['Bên trái', 'Bên phải', 'Rất xa', 'Trong ga'], a: 0, vi: '왼쪽 = bên trái', pv: 'Trạm xe buýt ở bên trái.' },
      { q: 'build', w: 's_jihacheol', tiles: ['지하철로', '가요'], extra: ['지하철에'] },
      { q: 'type', w: 'yeok' },
      { q: 'dict', w: 'beoseu' },
      { q: 'mc', ins: 'Người này đến trường bằng gì?', ko: '집에서 학교까지 멀어요. 그래서 버스를 타요.', ch: ['Xe buýt', 'Đi bộ', 'Taxi', 'Xe đạp'], a: 0, vi: '버스를 타요 = đi xe buýt (타요: lên xe, đi xe)', pv: 'Từ nhà đến trường xa. Vì vậy tôi đi xe buýt.' },
      { s: 'npc', ko: '조심히 가세요!', rom: 'josimhi gaseyo!', vi: 'Đi cẩn thận nhé!' },
      { r: [['감사합니다! 안녕히 계세요!', 'gamsahamnida! annyeonghi gyeseyo!', 'Cảm ơn anh! Chào anh!'], ['안녕히 가세요!', 'annyeonghi gaseyo!', 'Tạm biệt (nói với người đi)', 'Bạn mới là người đi'], 'joesong'], ok: [0], h: 'Cảm ơn rồi chào anh ấy' }
    ]
  }
});

Object.assign(GRAMMAR, {
  g_an: {
    r: 'school', title: '안 + động từ / tính từ', mean: 'không (phủ định)',
    rows: [['안 어려워요', 'an eoryeowoyo', 'Không khó'], ['안 가요', 'an gayo', 'Không đi'], ['안 비싸요', 'an bissayo', 'Không đắt'], ['공부 안 해요', 'gongbu an haeyo', 'Không học']],
    text: 'Đặt 안 ngay trước động từ hay tính từ. Động từ có 하다 (공부해요, 운동해요) thì đặt 안 vào giữa: 공부 안 해요.',
    drill: [
      { ins: 'Chọn câu đúng: “Tôi không học.”', ch: ['공부 안 해요.', '안 공부해요.', '공부해요 안.', '공부가 없어요.'], a: 0, vi: 'Với 공부하다 thì 안 đứng giữa: 공부 안 해요', chv: ['Tôi không học.', 'sai: 안 phải đứng giữa 공부 và 해요', 'sai vị trí', 'Không có việc học.'] },
      { ins: 'Chọn câu có nghĩa “Không khó.”', ch: ['안 어려워요.', '안 쉬워요.', '어려워요.', '쉬워요.'], a: 0, vi: '안 + 어려워요 = không khó', chv: ['Không khó.', 'Không dễ.', 'Khó.', 'Dễ.'] }
    ]
  },
  g_si: {
    r: 'school', title: 'Nói giờ: … 시 … 분', mean: 'mấy giờ mấy phút',
    rows: [['한 시', 'han si', '1 giờ'], ['두 시', 'du si', '2 giờ'], ['세 시', 'se si', '3 giờ'], ['네 시', 'ne si', '4 giờ'], ['다섯 시 십 분', 'daseot si sip bun', '5 giờ 10 phút'], ['열두 시 반', 'yeoldu si ban', '12 giờ rưỡi']],
    text: 'Giờ dùng số thuần Hàn (한, 두, 세, 네, 다섯… giống khi đếm người), phút dùng số Hán-Hàn (십 분, 삼십 분). 30 phút có thể nói 반 (rưỡi). Hỏi giờ: 몇 시예요?',
    drill: [
      { ins: 'Chọn cách nói đúng: 9 giờ', ch: ['아홉 시', '구 시', '아홉 분', '구 분'], a: 0, vi: 'Giờ dùng số thuần Hàn: 아홉 시', chv: ['9 giờ', 'sai: giờ dùng số thuần Hàn', '9 phút (sai số)', '9 phút'] },
      { ins: 'Chọn cách nói đúng: 3 giờ 10 phút', ch: ['세 시 십 분', '삼 시 십 분', '세 시 열 분', '셋 시 십 분'], a: 0, vi: 'Giờ thuần Hàn (세 시), phút Hán-Hàn (십 분)', chv: ['3 giờ 10 phút', 'sai: giờ dùng 세', 'sai: phút dùng 십', 'sai: 셋 đổi thành 세'] }
    ]
  },
  g_etime: {
    r: 'school', title: 'Thời gian + 에', mean: 'lúc, vào (thời điểm)',
    rows: [['세 시에', 'se sie', 'Lúc 3 giờ'], ['월요일에', 'woryoire', 'Vào thứ Hai'], ['아침에', 'achime', 'Vào buổi sáng'], ['주말에', 'jumare', 'Vào cuối tuần']],
    text: '에 gắn sau giờ, thứ, buổi để nói việc xảy ra lúc nào. Riêng 오늘, 내일, 어제, 지금 thì không thêm 에.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '월요일(  ) 학교에 가요.', ch: ['에', '을', '이', '도'], a: 0, vi: 'Vào thứ Hai → 월요일에', pv: 'Tôi đi học (  ) thứ Hai.', chv: ['vào, lúc', 'tân ngữ', 'chủ ngữ', 'cũng'] },
      { ins: 'Câu nào SAI?', ch: ['오늘에 가요.', '세 시에 가요.', '주말에 가요.', '내일 가요.'], a: 0, vi: '오늘 không đi với 에', chv: ['sai: 오늘 không thêm 에', 'Đi lúc 3 giờ.', 'Đi vào cuối tuần.', 'Mai đi.'] }
    ]
  },
  g_verb: {
    r: 'school', title: 'Động từ + 아요 / 어요 / 해요', mean: 'đuôi lịch sự của động từ',
    rows: [['가요', 'gayo', 'Đi (từ gốc 가다)'], ['봐요', 'bwayo', 'Xem (từ gốc 보다)'], ['먹어요', 'meogeoyo', 'Ăn (từ gốc 먹다)'], ['마셔요', 'masyeoyo', 'Uống (từ gốc 마시다)'], ['공부해요', 'gongbuhaeyo', 'Học (từ gốc 공부하다)']],
    text: 'Bỏ 다 ở từ gốc. Nguyên âm cuối là ㅏ hoặc ㅗ thì thêm 아요 (가다 → 가요, 보다 → 봐요). Nguyên âm khác thì thêm 어요 (먹다 → 먹어요). Từ có 하다 thì thành 해요. Cùng một đuôi dùng cho hiện tại, câu hỏi và lời rủ: 같이 가요!',
    drill: [
      { ins: 'Từ gốc 읽다 (đọc) đổi thành gì?', ch: ['읽어요', '읽아요', '읽해요', '읽요'], a: 0, vi: '읽 có nguyên âm ㅣ → thêm 어요', chv: ['Đọc', 'sai: ㅣ thì thêm 어요', 'sai: không có 하다', 'sai'] },
      { ins: 'Từ gốc 운동하다 (tập thể dục) đổi thành gì?', ch: ['운동해요', '운동하아요', '운동어요', '운동하요'], a: 0, vi: '하다 → 해요', chv: ['Tập thể dục', 'sai: 하다 thành 해요', 'sai', 'sai'] }
    ]
  },
  g_ega: {
    r: 'school', title: 'Nơi chốn + 에 가요 / 와요', mean: 'đi đến / đến (nơi nào)',
    rows: [['학교에 가요', 'hakgyoe gayo', 'Đi đến trường'], ['도서관에 가요', 'doseogwane gayo', 'Đi thư viện'], ['집에 와요', 'jibe wayo', 'Về đến nhà'], ['어디에 가요?', 'eodie gayo?', 'Đi đâu đấy?']],
    text: 'Nơi đến + 에 rồi đến 가요 (đi) hoặc 와요 (đến chỗ người nói). Giống 에 ở Vùng 1 (방에 있어요), 에 chỉ nơi chốn.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '어디(  ) 가요?', ch: ['에', '에서', '를', '로'], a: 0, vi: 'Đi đến đâu → 어디에 가요?', pv: 'Bạn đi (  ) đâu?', chv: ['đến (nơi chốn)', 'ở (làm gì ở đâu)', 'tân ngữ', 'bằng'] }
    ]
  },
  g_eseo: {
    r: 'school', title: 'Nơi chốn + 에서 + động từ', mean: 'làm gì ở đâu',
    rows: [['도서관에서 공부해요', 'doseogwaneseo gongbuhaeyo', 'Học ở thư viện'], ['카페에서 커피를 마셔요', 'kapeeseo keopireul masyeoyo', 'Uống cà phê ở quán'], ['집에서 자요', 'jibeseo jayo', 'Ngủ ở nhà']],
    text: '에서 = nơi một việc đang diễn ra. So sánh: 도서관에 가요 (đi đến thư viện) và 도서관에서 공부해요 (học ở thư viện). Với 있어요 / 없어요 thì vẫn dùng 에.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '도서관(  ) 책을 읽어요.', ch: ['에서', '에', '로', '를'], a: 0, vi: 'Làm việc (đọc sách) ở thư viện → 에서', pv: 'Tôi đọc sách (  ) thư viện.', chv: ['ở (làm gì ở đâu)', 'đến (đi đến)', 'bằng', 'tân ngữ'] },
      { ins: 'Chọn từ đúng', ko: '카페(  ) 가요.', ch: ['에', '에서', '를', '도'], a: 0, vi: 'Đi đến quán → 에 가요', pv: 'Tôi đi (  ) quán cà phê.', chv: ['đến', 'ở (làm gì ở đâu)', 'tân ngữ', 'cũng'] }
    ]
  },
  g_ro: {
    r: 'school', title: 'Phương tiện + 로 / 으로', mean: 'bằng (xe gì)',
    rows: [['버스로 가요', 'beoseuro gayo', 'Đi bằng xe buýt'], ['지하철로 가요', 'jihacheollo gayo', 'Đi bằng tàu điện ngầm'], ['택시로 와요', 'taeksiro wayo', 'Đến bằng taxi'], ['걸어서 가요', 'georeoseo gayo', 'Đi bộ']],
    text: 'Không có phụ âm cuối, hoặc phụ âm cuối là ㄹ thì dùng 로 (버스로, 지하철로). Có phụ âm cuối khác thì dùng 으로. Đi bộ thì nói 걸어서. Cũng dùng chỉ hướng: 오른쪽으로 가세요 = đi về bên phải.',
    drill: [
      { ins: 'Chọn 로 hay 으로', ko: '지하철(  ) 가요.', ch: ['로', '으로'], a: 0, vi: '철 có phụ âm cuối ㄹ → vẫn dùng 로', pv: 'Tôi đi (  ) tàu điện ngầm.', chv: ['(sau nguyên âm hoặc ㄹ)', '(sau phụ âm cuối khác)'] },
      { ins: 'Hỏi “Bạn đến trường bằng gì?” thì nói gì?', ch: ['학교에 어떻게 가요?', '학교에 언제 가요?', '학교가 어디예요?', '학교에서 뭐 해요?'], a: 0, vi: '어떻게 = bằng cách nào', chv: ['Đến trường bằng gì?', 'Khi nào đến trường?', 'Trường ở đâu?', 'Ở trường làm gì?'] }
    ]
  }
});

TESTS.school = [
  { sec: 'nghe', audio: '지금 몇 시예요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['세 시예요.', '세 시에 가요.', '세 명이에요.', '삼천 원이에요.'], a: 0, vi: 'Hỏi giờ → trả lời giờ.', pv: 'Bây giờ là mấy giờ?', chv: ['3 giờ.', 'Đi lúc 3 giờ.', '3 người.', '3.000 won.'] },
  { sec: 'nghe', audio: '오늘 무슨 요일이에요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['금요일이에요.', '오늘이에요.', '학교예요.', '아홉 시예요.'], a: 0, vi: 'Hỏi thứ → trả lời thứ.', pv: 'Hôm nay là thứ mấy?', chv: ['Thứ Sáu.', 'Là hôm nay.', 'Là trường học.', '9 giờ.'] },
  { sec: 'nghe', audio: '어디에 가요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['도서관에 가요.', '도서관이에요.', '도서관에서 자요.', '네, 가요.'], a: 0, vi: 'Hỏi đi đâu → nơi + 에 가요.', pv: 'Bạn đi đâu đấy?', chv: ['Tôi đi thư viện.', 'Là thư viện.', 'Tôi ngủ ở thư viện.', 'Vâng, tôi đi.'] },
  { sec: 'nghe', audio: '학교에 어떻게 가요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['버스로 가요.', '학교에 가요.', '아침에 가요.', '친구하고 가요.'], a: 0, vi: 'Hỏi 어떻게 (bằng gì) → phương tiện + 로.', pv: 'Bạn đến trường bằng gì?', chv: ['Đi bằng xe buýt.', 'Đi đến trường.', 'Đi vào buổi sáng.', 'Đi cùng bạn.'] },
  { sec: 'nghe', audio: '책, 공책, 연필이 있어요. 선생님도 있어요.', ins: 'Đây là ở đâu?', ch: ['교실', '식당', '역', '카페'], a: 0, vi: 'Sách, vở, bút chì, giáo viên → lớp học.', pv: 'Có sách, vở, bút chì. Cũng có giáo viên.', chv: ['Lớp học', 'Quán ăn', 'Nhà ga', 'Quán cà phê'] },
  { sec: 'nghe', audio: '저는 일곱 시에 일어나요. 그리고 여덟 시에 학교에 가요.', ins: 'Người này đi học lúc mấy giờ?', ch: ['8 giờ', '7 giờ', '9 giờ', '10 giờ'], a: 0, vi: '여덟 시에 학교에 가요 = đi học lúc 8 giờ.', pv: 'Tôi dậy lúc 7 giờ. Và đi học lúc 8 giờ.' },
  { sec: 'đọc', ko: '주말에 친구하고 영화를 봐요.', ins: 'Người này làm gì vào cuối tuần?', ch: ['Xem phim', 'Đi học', 'Ngủ', 'Đi tàu'], a: 0, vi: '영화를 봐요 = xem phim.', pv: 'Cuối tuần tôi xem phim với bạn.' },
  { sec: 'đọc', ko: '도서관(    ) 책을 읽어요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['에서', '에', '로', '를'], a: 0, vi: 'Làm gì ở đâu → 에서.', pv: 'Tôi đọc sách (  ) thư viện.', chv: ['ở (làm gì ở đâu)', 'đến', 'bằng', 'tân ngữ'] },
  { sec: 'đọc', ko: '가: 몇 시에 만나요?\n나: (    ) 만나요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['두 시에', '두 시예요', '이 시에', '두 명'], a: 0, vi: 'Gặp lúc mấy giờ → 두 시에 (lúc 2 giờ).', pv: 'A: Mấy giờ mình gặp nhau?  B: Gặp (  ).', chv: ['lúc 2 giờ', 'là 2 giờ', 'sai: giờ dùng 두', '2 người'] },
  { sec: 'đọc', ko: '학교는 멀어요. 그래서 지하철을 타요.', ins: 'Câu nào đúng?', ch: ['Trường xa, đi tàu điện ngầm', 'Trường gần, đi bộ', 'Trường xa, đi taxi', 'Trường gần, đi xe buýt'], a: 0, vi: '멀어요 = xa, 지하철을 타요 = đi tàu điện ngầm.', pv: 'Trường thì xa. Vì vậy tôi đi tàu điện ngầm.' }
];

Object.assign(NPCS, {
  lee: { name: 'Cô Lee', ko: '이 선생님', topic: 'school' },
  guard: { name: 'Chú bảo vệ', ko: '경비 아저씨', topic: 'time' },
  yuki: { name: 'Yuki', ko: '유키', topic: 'daily' },
  junho: { name: 'Anh Junho', ko: '역무원 준호', topic: 'trans' },
  kang: { name: 'Thầy Kang', ko: '강 교장 선생님', topic: 'test' }
});

QUEST.done_market = { text: 'Đi tiếp về phía đông: Trường tiếng Hàn', npc: null };
Object.assign(QUEST, {
  school: { text: 'Gặp cô Lee ở cửa trường', npc: 'lee' },
  time: { text: 'Hỏi giờ chú bảo vệ ở cổng trường', npc: 'guard' },
  daily: { text: 'Gặp Yuki trước thư viện', npc: 'yuki' },
  trans: { text: 'Hỏi đường anh Junho ở ga 봄역', npc: 'junho' },
  test_school: { text: 'Thi thử với thầy hiệu trưởng ở sân trường', npc: 'kang' },
  done_school: { text: 'Vùng 4 sắp mở. Ôn từ và ngữ pháp trong Sổ từ nhé', npc: null }
});

TEST_INTRO.school = [
  { s: 'npc', ko: '안녕하세요. 저는 교장이에요.', rom: 'annyeonghaseyo. jeoneun gyojangieyo.', vi: 'Chào em. Thầy là hiệu trưởng.' },
  { s: 'npc', ko: '시험을 볼까요?', rom: 'siheomeul bolkkayo?', vi: 'Em làm bài thi thử nhé? 6 câu nghe, 4 câu đọc, giống đề TOPIK I.' }
];
