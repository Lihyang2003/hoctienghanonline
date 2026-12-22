// Hàn Du Ký — Vùng 5: Bãi biển Haeundae (TOPIK 1). Du lịch, khách sạn và vị trí, bưu điện, sinh nhật
REGIONS.beach = { n: 5, name: 'Bãi biển Haeundae', ko: '해운대 해변', short: 'Haeundae', topics: ['travel', 'hotel', 'post', 'bday'], test: 'captain', explore: 'seaside', spawn: [130, 560] };
REGION_ORDER.push('beach');
Object.assign(TOPIC_NAME, { travel: 'Du lịch', hotel: 'Khách sạn và vị trí', post: 'Bưu điện', bday: 'Sinh nhật', seaside: 'Khám phá bãi biển' });
Object.assign(TOPIC_KO, { travel: '여행', hotel: '호텔', post: '우체국', bday: '생일', seaside: '해운대' });

Object.assign(W, {
  // ── Du lịch ──
  yeohaeng: { ko: '여행', rom: 'yeohaeng', vi: 'Du lịch, chuyến đi', t: 'travel', ic: 'i:suitcase' },
  bada: { ko: '바다', rom: 'bada', vi: 'Biển', t: 'travel', ic: 'i:sea' },
  san_m: { ko: '산', rom: 'san', vi: 'Núi', t: 'travel', ic: 'i:mountain' },
  seom: { ko: '섬', rom: 'seom', vi: 'Hòn đảo', t: 'travel', ic: 'i:island' },
  gugyeong: { ko: '구경해요', rom: 'gugyeonghaeyo', vi: 'Ngắm, đi tham quan', t: 'travel' },
  pyo: { ko: '표', rom: 'pyo', vi: 'Vé', t: 'travel', ic: 'i:ticket' },
  yeogwon: { ko: '여권', rom: 'yeogwon', vi: 'Hộ chiếu', t: 'travel', ic: 'i:passport' },
  seoul: { ko: '서울', rom: 'seoul', vi: 'Seoul (thủ đô Hàn Quốc)', t: 'travel' },
  busan: { ko: '부산', rom: 'busan', vi: 'Busan (thành phố cảng phía nam)', t: 'travel' },
  jejudo: { ko: '제주도', rom: 'jejudo', vi: 'Đảo Jeju', t: 'travel' },
  tteonayo: { ko: '떠나요', rom: 'tteonayo', vi: 'Rời đi, khởi hành', t: 'travel' },
  dochak: { ko: '도착해요', rom: 'dochakaeyo', vi: 'Đến nơi', t: 'travel' },
  geollyeoyo: { ko: '걸려요', rom: 'geollyeoyo', vi: 'Mất (bao lâu)', t: 'travel' },
  eolmana: { ko: '얼마나', rom: 'eolmana', vi: 'Bao lâu, bao nhiêu', t: 'travel' },
  s_eodiyeohaeng: { ko: '어디에 여행을 갈 거예요?', rom: 'eodie yeohaengeul gal geoyeyo?', vi: 'Bạn sẽ đi du lịch ở đâu?', t: 'travel' },
  s_jeju: { ko: '제주도에 갈 거예요.', rom: 'jejudoe gal geoyeyo.', vi: 'Tôi sẽ đi đảo Jeju.', t: 'travel' },
  s_gugyeongreo: { ko: '바다를 구경하러 왔어요.', rom: 'badareul gugyeonghareo wasseoyo.', vi: 'Tôi đến để ngắm biển.', t: 'travel' },
  s_eolmana: { ko: '서울에서 부산까지 얼마나 걸려요?', rom: 'seoureseo busankkaji eolmana geollyeoyo?', vi: 'Từ Seoul đến Busan mất bao lâu?', t: 'travel' },
  s_gicha: { ko: '기차로 세 시간 걸려요.', rom: 'gicharo se sigan geollyeoyo.', vi: 'Đi tàu mất ba tiếng.', t: 'travel' },

  // ── Khách sạn và vị trí ──
  hotel: { ko: '호텔', rom: 'hotel', vi: 'Khách sạn', t: 'hotel', ic: 'i:hotel' },
  yeyak: { ko: '예약', rom: 'yeyak', vi: 'Sự đặt trước (phòng, chỗ)', t: 'hotel' },
  yeolsoe: { ko: '열쇠', rom: 'yeolsoe', vi: 'Chìa khoá', t: 'hotel', ic: 'i:key' },
  cheung: { ko: '층', rom: 'cheung', vi: 'Tầng (nhà)', t: 'hotel' },
  elibeiteo: { ko: '엘리베이터', rom: 'ellibeiteo', vi: 'Thang máy', t: 'hotel', ic: 'i:elevator' },
  wi: { ko: '위', rom: 'wi', vi: 'Trên, phía trên', t: 'hotel', ic: 'i:pos_wi' },
  arae: { ko: '아래', rom: 'arae', vi: 'Dưới, phía dưới', t: 'hotel', ic: 'i:pos_arae' },
  ap: { ko: '앞', rom: 'ap', vi: 'Phía trước', t: 'hotel', ic: 'i:pos_ap' },
  dwi: { ko: '뒤', rom: 'dwi', vi: 'Phía sau', t: 'hotel', ic: 'i:pos_dwi' },
  yeop: { ko: '옆', rom: 'yeop', vi: 'Bên cạnh', t: 'hotel', ic: 'i:pos_yeop' },
  an_p: { ko: '안', rom: 'an', vi: 'Trong, bên trong', t: 'hotel', ic: 'i:pos_an' },
  bak: { ko: '밖', rom: 'bak', vi: 'Ngoài, bên ngoài', t: 'hotel', ic: 'i:pos_bak' },
  s_yeyak: { ko: '예약했어요.', rom: 'yeyakaesseoyo.', vi: 'Tôi đã đặt phòng rồi.', t: 'hotel' },
  s_myeotcheung: { ko: '방이 몇 층이에요?', rom: 'bangi myeot cheungieyo?', vi: 'Phòng ở tầng mấy?', t: 'hotel' },
  s_ocheung: { ko: '오 층이에요.', rom: 'o cheungieyo.', vi: 'Ở tầng năm.', t: 'hotel' },
  s_yeolsoe: { ko: '열쇠가 어디에 있어요?', rom: 'yeolsoega eodie isseoyo?', vi: 'Chìa khoá ở đâu?', t: 'hotel' },
  s_chaeksangwi: { ko: '책상 위에 있어요.', rom: 'chaeksang wie isseoyo.', vi: 'Ở trên bàn.', t: 'hotel' },

  // ── Bưu điện ──
  ucheguk: { ko: '우체국', rom: 'ucheguk', vi: 'Bưu điện', t: 'post', ic: 'i:postoffice' },
  pyeonji: { ko: '편지', rom: 'pyeonji', vi: 'Lá thư', t: 'post', ic: 'i:letter' },
  sopo: { ko: '소포', rom: 'sopo', vi: 'Bưu kiện, gói hàng gửi đi', t: 'post', ic: 'i:parcel' },
  upyo: { ko: '우표', rom: 'upyo', vi: 'Tem thư', t: 'post', ic: 'i:stamp' },
  yeopseo: { ko: '엽서', rom: 'yeopseo', vi: 'Bưu thiếp', t: 'post', ic: 'i:postcard' },
  juso: { ko: '주소', rom: 'juso', vi: 'Địa chỉ', t: 'post' },
  bonaeyo: { ko: '보내요', rom: 'bonaeyo', vi: 'Gửi', t: 'post' },
  badayo: { ko: '받아요', rom: 'badayo', vi: 'Nhận', t: 'post' },
  sseoyo: { ko: '써요', rom: 'sseoyo', vi: 'Viết', t: 'post' },
  mugeowoyo: { ko: '무거워요', rom: 'mugeowoyo', vi: 'Nặng', t: 'post' },
  gabyeowoyo: { ko: '가벼워요', rom: 'gabyeowoyo', vi: 'Nhẹ', t: 'post' },
  iljuil: { ko: '일주일', rom: 'iljuil', vi: 'Một tuần', t: 'post' },
  s_sopobonae: { ko: '베트남에 소포를 보내고 싶어요.', rom: 'beteuname soporeul bonaego sipeoyo.', vi: 'Tôi muốn gửi bưu kiện sang Việt Nam.', t: 'post' },
  s_myeochilgeol: { ko: '며칠 걸려요?', rom: 'myeochil geollyeoyo?', vi: 'Mất mấy ngày?', t: 'post' },
  s_iljuil: { ko: '일주일 걸려요.', rom: 'iljuil geollyeoyo.', vi: 'Mất một tuần.', t: 'post' },
  s_jusosseo: { ko: '여기에 주소를 써 주세요.', rom: 'yeogie jusoreul sseo juseyo.', vi: 'Xin hãy viết địa chỉ vào đây.', t: 'post' },
  s_eomeonie: { ko: '어머니에게 편지를 보내요.', rom: 'eomeoniege pyeonjireul bonaeyo.', vi: 'Tôi gửi thư cho mẹ.', t: 'post' },

  // ── Sinh nhật ──
  saengil: { ko: '생일', rom: 'saengil', vi: 'Sinh nhật', t: 'bday', ic: 'i:party' },
  seonmul: { ko: '선물', rom: 'seonmul', vi: 'Món quà', t: 'bday', ic: 'i:gift' },
  keikeu: { ko: '케이크', rom: 'keikeu', vi: 'Bánh kem, bánh ga-tô', t: 'bday', ic: 'i:cake' },
  chukha: { ko: '축하해요', rom: 'chukahaeyo', vi: 'Chúc mừng', t: 'bday' },
  pati: { ko: '파티', rom: 'pati', vi: 'Bữa tiệc', t: 'bday', ic: 'i:balloon' },
  myeotwol: { ko: '몇 월', rom: 'myeot wol', vi: 'Tháng mấy', t: 'bday', ic: 'i:calendar' },
  myeochil: { ko: '며칠', rom: 'myeochil', vi: 'Ngày mấy; mấy ngày', t: 'bday' },
  yuwol: { ko: '유월', rom: 'yuwol', vi: 'Tháng sáu', t: 'bday' },
  siwol: { ko: '시월', rom: 'siwol', vi: 'Tháng mười', t: 'bday' },
  sal: { ko: '살', rom: 'sal', vi: 'Tuổi (đi sau số thuần Hàn)', t: 'bday' },
  nai: { ko: '나이', rom: 'nai', vi: 'Tuổi tác', t: 'bday' },
  jwoyo: { ko: '줘요', rom: 'jwoyo', vi: 'Cho, tặng', t: 'bday' },
  s_saengilchukha: { ko: '생일 축하해요!', rom: 'saengil chukahaeyo!', vi: 'Chúc mừng sinh nhật!', t: 'bday' },
  s_saengileonje: { ko: '생일이 언제예요?', rom: 'saengiri eonjeyeyo?', vi: 'Sinh nhật bạn là khi nào?', t: 'bday' },
  s_siwolgu: { ko: '시월 구 일이에요.', rom: 'siwol gu irieyo.', vi: 'Ngày 9 tháng 10.', t: 'bday' },
  s_myeotsal: { ko: '몇 살이에요?', rom: 'myeot sarieyo?', vi: 'Bạn mấy tuổi?', t: 'bday' },
  s_yeodeolsal: { ko: '여덟 살이에요.', rom: 'yeodeol sarieyo.', vi: 'Cháu tám tuổi.', t: 'bday' },
  s_seonmurieyo: { ko: '이거 선물이에요.', rom: 'igeo seonmurieyo.', vi: 'Cái này là quà (tặng bạn).', t: 'bday' },

  // ── Khám phá bãi biển ──
  b_haeundae: { ko: '해운대', rom: 'haeundae', vi: 'Haeundae (bãi biển nổi tiếng ở Busan)', t: 'seaside' },
  b_haebyeon: { ko: '해변', rom: 'haebyeon', vi: 'Bãi biển', t: 'seaside' },
  b_deungdae: { ko: '등대', rom: 'deungdae', vi: 'Ngọn hải đăng', t: 'seaside' },
  b_morae: { ko: '모래', rom: 'morae', vi: 'Cát', t: 'seaside' },
  b_pado: { ko: '파도', rom: 'pado', vi: 'Sóng biển', t: 'seaside' },
  b_jogae: { ko: '조개', rom: 'jogae', vi: 'Con sò, vỏ sò', t: 'seaside' },
  b_parasol: { ko: '파라솔', rom: 'parasol', vi: 'Ô che nắng ở bãi biển', t: 'seaside' },
  b_hoetjip: { ko: '횟집', rom: 'hoetjip', vi: 'Quán gỏi cá sống', t: 'seaside' },
  b_maepyoso: { ko: '매표소', rom: 'maepyoso', vi: 'Quầy bán vé', t: 'seaside' },
  b_hanggu: { ko: '항구', rom: 'hanggu', vi: 'Bến cảng', t: 'seaside' },
  b_gujodae: { ko: '구조대', rom: 'gujodae', vi: 'Đội cứu hộ', t: 'seaside' },
  b_galmaegi: { ko: '갈매기', rom: 'galmaegi', vi: 'Chim hải âu', t: 'seaside' }
});

Object.assign(TOPICS, {
  travel: {
    npc: 'yuna',
    steps: [
      { s: 'npc', ko: '안녕하세요! 해운대에 잘 왔어요. 저는 가이드 유나예요.', rom: 'annyeonghaseyo! haeundaee jal wasseoyo. jeoneun gaideu yunayeyo.', vi: 'Xin chào! Chào mừng đến Haeundae. Tôi là hướng dẫn viên Yuna.' },
      { r: [['안녕하세요! 만나서 반가워요.', 'annyeonghaseyo! mannaseo bangawoyo.', 'Xin chào! Rất vui được gặp chị.'], 'gaseyo', 'joesong'], ok: [0], h: 'Chào hướng dẫn viên' },
      { learn: ['yeohaeng', 'bada', 'san_m', 'seom', 'gugyeong'] },
      { q: 'lp', w: 'bada' },
      { q: 'lp', w: 'san_m' },
      { q: 'rp', w: 'seom' },
      { q: 'lp', w: 'yeohaeng' },
      { q: 'lv', w: 'gugyeong' },
      { s: 'npc', ko: '해운대에 왜 왔어요?', rom: 'haeundaee wae wasseoyo?', vi: 'Bạn đến Haeundae để làm gì?' },
      { gram: 'g_reo' },
      { r: ['s_gugyeongreo', ['바다예요.', 'badayeyo.', 'Là biển.', 'Chị ấy hỏi bạn đến để làm gì'], ['바다를 구경했어요.', 'badareul gugyeonghaesseoyo.', 'Tôi đã ngắm biển.', 'Muốn nói “đến để…” thì dùng -(으)러 왔어요']], ok: [0], h: 'Nói bạn đến để ngắm biển' },
      { learn: ['pyo', 'yeogwon', 'seoul', 'busan', 'jejudo'] },
      { q: 'lp', w: 'pyo' },
      { q: 'rp', w: 'yeogwon' },
      { q: 'rv', w: 'jejudo' },
      { s: 'npc', w: 's_eodiyeohaeng' },
      { gram: 'g_geoyeyo' },
      { r: ['s_jeju', ['제주도에 갔어요.', 'jejudoe gasseoyo.', 'Tôi đã đi Jeju.', 'Chị ấy hỏi về chuyến đi sắp tới'], 'aniyo'], ok: [0], h: 'Nói bạn sẽ đi đảo Jeju' },
      { learn: ['tteonayo', 'dochak', 'geollyeoyo', 'eolmana'] },
      { q: 'lv', w: 'dochak' },
      { q: 'rv', w: 'geollyeoyo' },
      { gram: 'g_kkaji' },
      { s: 'npc', w: 's_eolmana' },
      { r: ['s_gicha', ['기차예요.', 'gichayeyo.', 'Là tàu hoả.', 'Chị ấy hỏi mất bao lâu'], ['세 시예요.', 'se siyeyo.', 'Ba giờ.', '“Ba giờ” là giờ trên đồng hồ; “mất ba tiếng” là 세 시간 걸려요']], ok: [0], h: 'Nói đi tàu mất ba tiếng' },
      { q: 'build', w: 's_jeju', tiles: ['제주도에', '갈', '거예요'], extra: ['갔어요'] },
      { q: 'mc', ins: 'Người này đi Busan để làm gì?', ko: '저는 다음 주에 부산에 갈 거예요. 바다에서 수영하러 가요.', ch: ['Để bơi ở biển', 'Để leo núi', 'Để đi học', 'Để mua vé'], a: 0, vi: '수영하러 가요 = đi để bơi', pv: 'Tuần sau tôi sẽ đi Busan. Tôi đi để bơi ở biển.' },
      { q: 'mc', ins: 'Nghe: tàu khởi hành lúc mấy giờ?', audio: '기차가 아홉 시에 떠나요. 표가 있어요?', ch: ['9 giờ', '3 giờ', '10 giờ', '12 giờ'], a: 0, vi: '아홉 시에 떠나요 = khởi hành lúc 9 giờ', pv: 'Tàu khởi hành lúc 9 giờ. Bạn có vé chưa?' },
      { q: 'type', w: 'bada' },
      { q: 'dict', w: 'pyo' },
      { s: 'npc', ko: '즐거운 여행 되세요!', rom: 'jeulgeoun yeohaeng doeseyo!', vi: 'Chúc bạn có chuyến đi vui vẻ!' },
      { r: [['감사합니다!', 'gamsahamnida!', 'Cảm ơn chị!'], ['여행이에요.', 'yeohaengieyo.', 'Là du lịch.', 'Chị ấy chúc bạn đi vui'], 'joesong'], ok: [0], h: 'Cảm ơn lời chúc' }
    ]
  },

  hotel: {
    npc: 'park',
    steps: [
      { s: 'npc', ko: '어서 오세요. 바다 호텔입니다.', rom: 'eoseo oseyo. bada hotelimnida.', vi: 'Kính chào quý khách. Đây là khách sạn Biển.' },
      { learn: ['hotel', 'yeyak', 'yeolsoe', 'elibeiteo', 'cheung'] },
      { q: 'lp', w: 'hotel' },
      { q: 'rp', w: 'yeolsoe' },
      { q: 'lp', w: 'elibeiteo' },
      { q: 'lv', w: 'yeyak' },
      { s: 'npc', ko: '예약했어요?', rom: 'yeyakaesseoyo?', vi: 'Quý khách đã đặt phòng chưa ạ?' },
      { r: ['s_yeyak', ['예약이에요.', 'yeyagieyo.', 'Là sự đặt trước.', 'Anh ấy hỏi bạn đã đặt phòng chưa'], 'aniyo'], ok: [0], h: 'Nói bạn đã đặt phòng' },
      { s: 'npc', ko: '네, {N} 씨. 여기 열쇠 있어요.', rom: 'ne, {Nr} ssi. yeogi yeolsoe isseoyo.', vi: 'Vâng, {Nv}. Chìa khoá đây ạ.' },
      { gram: 'g_cheung' },
      { r: ['s_myeotcheung', ['열쇠예요?', 'yeolsoeyeyo?', 'Là chìa khoá à?', 'Hãy hỏi phòng ở tầng mấy'], 'gamsa'], ok: [0], h: 'Hỏi phòng ở tầng mấy' },
      { s: 'npc', w: 's_ocheung' },
      { q: 'mc', ins: 'Phòng ở tầng mấy?', ko: '방이 칠 층이에요. 엘리베이터는 저기 있어요.', ch: ['Tầng 7', 'Tầng 5', 'Tầng 1', 'Tầng 10'], a: 0, vi: '칠 층 = tầng 7', pv: 'Phòng ở tầng 7. Thang máy ở đằng kia.' },
      { learn: ['wi', 'arae', 'ap', 'dwi', 'yeop', 'an_p', 'bak'] },
      { q: 'lp', w: 'wi' },
      { q: 'lp', w: 'arae' },
      { q: 'rp', w: 'yeop' },
      { q: 'lp', w: 'an_p' },
      { q: 'rp', w: 'dwi' },
      { q: 'lv', w: 'ap' },
      { gram: 'g_wichi' },
      { s: 'npc', ko: '손님, 방에 휴대폰을 두고 왔어요?', rom: 'sonnim, bange hyudaeponeul dugo wasseoyo?', vi: 'Thưa quý khách, quý khách để quên điện thoại trong phòng ạ?' },
      { r: [['네, 침대 위에 있어요.', 'ne, chimdae wie isseoyo.', 'Vâng, nó ở trên giường.'], ['네, 침대 위예요 있어요.', 'ne, chimdae wiyeyo isseoyo.', '(sai)', 'Nói vị trí: đồ vật + 위에 있어요'], 'gwaenchana'], ok: [0], h: 'Nói điện thoại ở trên giường' },
      { s: 'npc', ko: '내일 아침에 방을 청소해요.', rom: 'naeil achime bangeul cheongsohaeyo.', vi: 'Sáng mai chúng tôi dọn phòng ạ.' },
      { s: 'npc', w: 's_yeolsoe' },
      { r: ['s_chaeksangwi', ['열쇠예요.', 'yeolsoeyeyo.', 'Là chìa khoá.', 'Anh ấy hỏi chìa khoá ở đâu'], ['위 책상에 있어요.', 'wi chaeksange isseoyo.', '(sai)', 'Đồ vật mốc đứng trước: 책상 위에']], ok: [0], h: 'Nói chìa khoá ở trên bàn' },
      { q: 'mc', ins: 'Nghe: con mèo ở đâu?', audio: '고양이가 의자 아래에 있어요.', ch: ['Dưới ghế', 'Trên ghế', 'Trong túi', 'Trước cửa sổ'], a: 0, vi: '의자 아래에 = ở dưới ghế', pv: 'Con mèo ở dưới ghế.' },
      { q: 'mc', ins: 'Bưu điện ở đâu?', ko: '우체국은 호텔 옆에 있어요. 은행은 우체국 뒤에 있어요.', ch: ['Bên cạnh khách sạn', 'Sau ngân hàng', 'Trong khách sạn', 'Trước ngân hàng'], a: 0, vi: '호텔 옆에 = bên cạnh khách sạn', pv: 'Bưu điện ở bên cạnh khách sạn. Ngân hàng ở sau bưu điện.' },
      { q: 'build', w: 's_chaeksangwi', tiles: ['책상', '위에', '있어요'], extra: ['아래'] },
      { q: 'type', w: 'wi' },
      { q: 'dict', w: 'yeolsoe' },
      { s: 'npc', ko: '편히 쉬세요. 바다가 아주 예뻐요!', rom: 'pyeonhi swiseyo. badaga aju yeppeoyo!', vi: 'Chúc quý khách nghỉ ngơi thoải mái. Biển đẹp lắm ạ!' },
      { r: [['감사합니다!', 'gamsahamnida!', 'Cảm ơn anh!'], ['바다예요.', 'badayeyo.', 'Là biển.', 'Anh ấy chúc bạn nghỉ ngơi'], 'aniyo'], ok: [0], h: 'Cảm ơn nhân viên' }
    ]
  },

  post: {
    npc: 'jung',
    steps: [
      { s: 'npc', ko: '어서 오세요. 해운대 우체국입니다.', rom: 'eoseo oseyo. haeundae uchegugimnida.', vi: 'Xin mời vào. Đây là bưu điện Haeundae.' },
      { learn: ['ucheguk', 'pyeonji', 'sopo', 'upyo', 'yeopseo'] },
      { q: 'lp', w: 'pyeonji' },
      { q: 'lp', w: 'sopo' },
      { q: 'rp', w: 'upyo' },
      { q: 'rp', w: 'ucheguk' },
      { q: 'lp', w: 'yeopseo' },
      { s: 'npc', ko: '뭘 도와 드릴까요?', rom: 'mwol dowa deurilkkayo?', vi: 'Tôi giúp gì được cho bạn?' },
      { learn: ['bonaeyo', 'badayo'] },
      { r: ['s_sopobonae', ['소포를 받았어요.', 'soporeul badasseoyo.', 'Tôi đã nhận bưu kiện.', 'Bạn muốn GỬI, không phải nhận'], 'gwaenchana'], ok: [0], h: 'Nói bạn muốn gửi bưu kiện về Việt Nam' },
      { learn: ['mugeowoyo', 'gabyeowoyo'] },
      { s: 'npc', ko: '소포가 무거워요. 이 킬로예요.', rom: 'sopoga mugeowoyo. i killoyeyo.', vi: 'Bưu kiện nặng đấy. 2 ký.' },
      { q: 'lv', w: 'mugeowoyo' },
      { q: 'rv', w: 'gabyeowoyo' },
      { learn: ['juso', 'sseoyo'] },
      { gram: 'g_ajuseyo' },
      { s: 'npc', w: 's_jusosseo' },
      { r: [['네, 알겠어요.', 'ne, algesseoyo.', 'Vâng, tôi biết rồi.'], ['주소예요.', 'jusoyeyo.', 'Là địa chỉ.', 'Anh ấy nhờ bạn viết địa chỉ'], 'joesong'], ok: [0], h: 'Đồng ý viết địa chỉ' },
      { learn: ['iljuil'] },
      { r: ['s_myeochilgeol', ['며칠이에요?', 'myeochirieyo?', 'Là ngày mấy?', 'Hãy hỏi gửi mất mấy ngày: dùng 걸려요'], 'gamsa'], ok: [0], h: 'Hỏi gửi mất mấy ngày' },
      { s: 'npc', w: 's_iljuil' },
      { gram: 'g_ege' },
      { s: 'npc', ko: '누구에게 보내요?', rom: 'nuguege bonaeyo?', vi: 'Bạn gửi cho ai?' },
      { r: ['s_eomeonie', ['어머니가 보내요.', 'eomeoniga bonaeyo.', 'Mẹ gửi.', 'Gửi CHO ai thì dùng 에게'], ['어머니예요.', 'eomeoniyeyo.', 'Là mẹ.']], ok: [0], h: 'Nói bạn gửi thư cho mẹ' },
      { q: 'build', w: 's_jusosseo', tiles: ['여기에', '주소를', '써', '주세요'], extra: ['써요'] },
      { q: 'mc', ins: 'Nghe: người này gửi gì cho ai?', audio: '친구에게 엽서를 보내고 싶어요. 우표 한 장 주세요.', ch: ['Gửi bưu thiếp cho bạn', 'Gửi bưu kiện cho mẹ', 'Nhận thư của bạn', 'Mua vé tàu'], a: 0, vi: '친구에게 엽서를 = bưu thiếp cho bạn', pv: 'Tôi muốn gửi bưu thiếp cho bạn. Cho tôi một con tem.' },
      { q: 'type', w: 'pyeonji' },
      { q: 'dict', w: 'juso' },
      { s: 'npc', ko: '안녕히 가세요. 또 오세요!', rom: 'annyeonghi gaseyo. tto oseyo!', vi: 'Chào bạn. Lần sau lại đến nhé!' },
      { r: ['gyeseyo', 'gaseyo', ['소포예요.', 'sopoyeyo.', 'Là bưu kiện.', 'Bạn đi, anh ấy ở lại']], ok: [0], h: 'Chào khi bạn rời đi, anh ấy ở lại' }
    ]
  },

  bday: {
    npc: 'dami',
    steps: [
      { s: 'npc', ko: '언니, 오빠! 오늘 제 생일이에요!', rom: 'eonni, oppa! oneul je saengirieyo!', vi: 'Anh chị ơi! Hôm nay là sinh nhật em!' },
      { learn: ['saengil', 'chukha', 'keikeu', 'pati', 'seonmul'] },
      { q: 'lp', w: 'keikeu' },
      { q: 'lp', w: 'seonmul' },
      { q: 'rp', w: 'saengil' },
      { q: 'lp', w: 'pati' },
      { r: ['s_saengilchukha', ['생일이에요.', 'saengirieyo.', 'Là sinh nhật.', 'Hãy chúc mừng em ấy'], 'joesong'], ok: [0], h: 'Chúc mừng sinh nhật' },
      { learn: ['nai', 'sal'] },
      { gram: 'g_sal' },
      { r: ['s_myeotsal', ['생일이에요?', 'saengirieyo?', 'Là sinh nhật à?', 'Hãy hỏi em ấy mấy tuổi'], 'gamsa'], ok: [0], h: 'Hỏi em ấy mấy tuổi' },
      { s: 'npc', w: 's_yeodeolsal' },
      { q: 'mc', ins: '“Mười tuổi” nói thế nào?', ch: ['열 살', '십 살', '열 시', '십 일'], a: 0, vi: 'Tuổi dùng số thuần Hàn: 열 살', chv: ['Mười tuổi', 'sai: tuổi dùng số thuần Hàn', 'Mười giờ', 'Ngày 10'] },
      { learn: ['myeotwol', 'myeochil', 'yuwol', 'siwol'] },
      { q: 'rv', w: 'yuwol' },
      { q: 'lv', w: 'siwol' },
      { gram: 'g_date' },
      { s: 'npc', w: 's_saengileonje' },
      { r: ['s_siwolgu', ['아홉 살이에요.', 'ahop sarieyo.', 'Chín tuổi.', 'Em ấy hỏi ngày sinh, không hỏi tuổi'], ['십월 구 일이에요.', 'sibwol gu irieyo.', '(sai)', 'Tháng mười đọc là 시월']], ok: [0], h: 'Nói sinh nhật bạn: ngày 9 tháng 10' },
      { learn: ['jwoyo'] },
      { s: 'npc', ko: '엄마가 저에게 케이크를 줬어요!', rom: 'eommaga jeoege keikeureul jwosseoyo!', vi: 'Mẹ đã cho em bánh kem!' },
      { r: ['s_seonmurieyo', ['선물을 받았어요.', 'seonmureul badasseoyo.', 'Tôi đã nhận quà.', 'Bạn đang tặng quà cho em ấy'], 'aniyo'], ok: [0], h: 'Tặng quà: “Cái này là quà”' },
      { q: 'build', w: 's_saengilchukha', tiles: ['생일', '축하해요'], extra: ['생일이'] },
      { q: 'mc', ins: 'Sinh nhật của Minjun là ngày nào?', ko: '민준 씨 생일은 유월 이십 일이에요. 그날 파티를 할 거예요.', ch: ['Ngày 20 tháng 6', 'Ngày 6 tháng 20', 'Ngày 2 tháng 10', 'Ngày 20 tháng 10'], a: 0, vi: '유월 이십 일 = ngày 20 tháng 6', pv: 'Sinh nhật Minjun là ngày 20 tháng 6. Hôm đó sẽ có tiệc.' },
      { q: 'mc', ins: 'Nghe: Dami muốn quà gì?', audio: '생일 선물로 인형을 받고 싶어요.', ch: ['Con búp bê', 'Bánh kem', 'Bưu thiếp', 'Con mèo'], a: 0, vi: '인형 = búp bê, 받고 싶어요 = muốn nhận', pv: 'Em muốn nhận một con búp bê làm quà sinh nhật.' },
      { q: 'type', w: 'saengil' },
      { q: 'dict', w: 'seonmul' },
      { s: 'npc', ko: '같이 케이크 먹어요!', rom: 'gachi keikeu meogeoyo!', vi: 'Cùng ăn bánh kem nào!' },
      { r: [['좋아요! 고마워요.', 'joayo! gomawoyo.', 'Hay quá! Cảm ơn em.'], ['케이크예요.', 'keikeuyeyo.', 'Là bánh kem.', 'Em ấy mời bạn ăn bánh'], 'gaseyo'], ok: [0], h: 'Nhận lời mời ăn bánh' }
    ]
  }
});

Object.assign(GRAMMAR, {
  g_reo: {
    r: 'beach', title: '-(으)러 가요 / 와요', mean: 'đi / đến để (làm gì)',
    rows: [['바다를 보러 왔어요', 'badareul boreo wasseoyo', 'Tôi đến để xem biển'], ['밥을 먹으러 가요', 'babeul meogeureo gayo', 'Tôi đi ăn cơm'], ['사진을 찍으러 가요', 'sajineul jjigeureo gayo', 'Tôi đi chụp ảnh'], ['책을 사러 서점에 가요', 'chaegeul sareo seojeome gayo', 'Tôi đến hiệu sách để mua sách'], ['수영하러 가요', 'suyeonghareo gayo', 'Tôi đi bơi']],
    text: 'Bỏ 다 ở từ gốc. Không có phụ âm cuối (hoặc tận cùng ㄹ) thì thêm 러, có phụ âm cuối thì thêm 으러. Theo sau luôn là động từ đi lại: 가요, 와요.',
    drill: [
      { ins: 'Từ gốc 먹다 (ăn): “đi ăn” nói thế nào?', ch: ['먹으러 가요', '먹러 가요', '먹을 가요', '먹으러 해요'], a: 0, vi: '먹 có phụ âm cuối → 먹으러 가요', chv: ['Đi để ăn', 'sai: có phụ âm cuối thì thêm 으러', 'sai', 'sai: sau 러 phải là 가요 / 와요'] },
      { ins: 'Chọn từ đúng', ko: '우체국에 편지를 (  ) 가요.', ch: ['보내러', '보내고 싶어', '보냈어요', '보내지 마세요'], a: 0, vi: 'Đi bưu điện để gửi thư → 보내러 가요', pv: 'Tôi đến bưu điện (  ) thư.', chv: ['để gửi', 'muốn gửi', 'đã gửi', 'đừng gửi'] }
    ]
  },
  g_geoyeyo: {
    r: 'beach', title: '-(으)ㄹ 거예요', mean: 'sẽ (dự định)',
    rows: [['제주도에 갈 거예요', 'jejudoe gal geoyeyo', 'Tôi sẽ đi Jeju'], ['내일 수영할 거예요', 'naeil suyeonghal geoyeyo', 'Mai tôi sẽ đi bơi'], ['사진을 찍을 거예요', 'sajineul jjigeul geoyeyo', 'Tôi sẽ chụp ảnh'], ['주말에 뭐 할 거예요?', 'jumare mwo hal geoyeyo?', 'Cuối tuần bạn sẽ làm gì?']],
    text: 'Bỏ 다 ở từ gốc. Không có phụ âm cuối thì thêm ㄹ 거예요, có phụ âm cuối thì thêm 을 거예요. Dùng để nói việc mình định làm. So sánh: 갔어요 (đã đi) · 가요 (đi) · 갈 거예요 (sẽ đi).',
    drill: [
      { ins: 'Chọn từ đúng', ko: '내일 친구를 (  ).', ch: ['만날 거예요', '만났어요', '만나세요', '만나지 마세요'], a: 0, vi: '내일 (ngày mai) → 만날 거예요', pv: 'Ngày mai tôi (  ) bạn.', chv: ['sẽ gặp', 'đã gặp', 'hãy gặp', 'đừng gặp'] },
      { ins: 'Từ gốc 읽다 (đọc): “sẽ đọc” là gì?', ch: ['읽을 거예요', '읽ㄹ 거예요', '읽었어요', '읽을까요'], a: 0, vi: '읽 có phụ âm cuối → 읽을 거예요', chv: ['Sẽ đọc', 'sai: có phụ âm cuối thì thêm 을', 'Đã đọc', 'Mình đọc nhé?'] }
    ]
  },
  g_kkaji: {
    r: 'beach', title: '에서 ~ 까지 · 부터 ~ 까지', mean: 'từ ~ đến ~',
    rows: [['서울에서 부산까지', 'seoureseo busankkaji', 'Từ Seoul đến Busan'], ['집에서 학교까지', 'jibeseo hakgyokkaji', 'Từ nhà đến trường'], ['아홉 시부터 다섯 시까지', 'ahop sibuteo daseot sikkaji', 'Từ 9 giờ đến 5 giờ'], ['얼마나 걸려요?', 'eolmana geollyeoyo?', 'Mất bao lâu?'], ['한 시간 걸려요', 'han sigan geollyeoyo', 'Mất một tiếng']],
    text: 'Nơi chốn: nơi bắt đầu + 에서, nơi kết thúc + 까지. Thời gian: lúc bắt đầu + 부터, lúc kết thúc + 까지. Hỏi mất bao lâu: 얼마나 걸려요? Trả lời bằng số thuần Hàn + 시간 (tiếng), hoặc 분 (phút).',
    drill: [
      { ins: '“Từ nhà đến bưu điện” nói thế nào?', ch: ['집에서 우체국까지', '집까지 우체국에서', '집부터 우체국에', '집에 우체국까지'], a: 0, vi: 'Nơi chốn: 에서 ~ 까지', chv: ['Từ nhà đến bưu điện', 'Đến nhà từ bưu điện (ngược)', 'sai', 'sai'] },
      { ins: 'Chọn từ đúng', ko: '수업은 아홉 시(  ) 열두 시까지예요.', ch: ['부터', '에서', '까지', '에'], a: 0, vi: 'Thời gian bắt đầu → 부터', pv: 'Giờ học (  ) 9 giờ đến 12 giờ.', chv: ['từ (thời gian)', 'từ (nơi chốn)', 'đến', 'vào lúc'] }
    ]
  },
  g_wichi: {
    r: 'beach', title: 'N + 위 / 아래 / 앞 / 뒤 / 옆 / 안 + 에 있어요', mean: 'ở trên / dưới / trước / sau / cạnh / trong',
    rows: [['책상 위에 있어요', 'chaeksang wie isseoyo', 'Ở trên bàn'], ['의자 아래에 있어요', 'uija araee isseoyo', 'Ở dưới ghế'], ['호텔 앞에 있어요', 'hotel ape isseoyo', 'Ở trước khách sạn'], ['우체국 뒤에 있어요', 'ucheguk dwie isseoyo', 'Ở sau bưu điện'], ['은행 옆에 있어요', 'eunhaeng yeope isseoyo', 'Ở cạnh ngân hàng'], ['가방 안에 있어요', 'gabang ane isseoyo', 'Ở trong túi']],
    text: 'Khác tiếng Việt: tiếng Hàn nói đồ vật mốc TRƯỚC, từ chỉ vị trí SAU. “Trên bàn” = 책상 위 (bàn + trên). Rồi thêm 에 있어요 như ở Vùng 1. Hỏi: 어디에 있어요?',
    drill: [
      { ins: '“Ở trong túi” nói thế nào?', ch: ['가방 안에 있어요.', '안 가방에 있어요.', '가방 안이 있어요.', '가방에 안 있어요.'], a: 0, vi: 'Mốc trước, vị trí sau: 가방 안에', chv: ['Ở trong túi.', 'sai: đồ vật mốc đứng trước', 'sai: phải là 안에', 'Không có ở túi.'] },
      { ins: 'Con chó ở đâu?', ko: '강아지가 나무 뒤에 있어요.', ch: ['Sau cái cây', 'Trên cái cây', 'Trước cái cây', 'Cạnh cái cây'], a: 0, vi: '나무 뒤에 = ở sau cái cây', pv: 'Con chó ở sau cái cây.', chv: ['Sau cái cây', 'Trên cái cây', 'Trước cái cây', 'Cạnh cái cây'] }
    ]
  },
  g_cheung: {
    r: 'beach', title: 'Số Hán-Hàn + 층', mean: 'tầng mấy',
    rows: [['일 층', 'il cheung', 'Tầng 1'], ['이 층', 'i cheung', 'Tầng 2'], ['오 층', 'o cheung', 'Tầng 5'], ['십 층', 'sip cheung', 'Tầng 10'], ['지하 일 층', 'jiha il cheung', 'Tầng hầm 1'], ['몇 층이에요?', 'myeot cheungieyo?', 'Tầng mấy?']],
    text: 'Tầng dùng số Hán-Hàn (일, 이, 삼… như khi đọc giá tiền), không dùng 하나, 둘. Tầng hầm thêm 지하 ở trước. Hỏi: 몇 층이에요?',
    drill: [
      { ins: '“Tầng 3” nói thế nào?', ch: ['삼 층', '세 층', '셋 층', '삼 시'], a: 0, vi: 'Tầng dùng số Hán-Hàn: 삼 층', chv: ['Tầng 3', 'sai: tầng dùng số Hán-Hàn', 'sai', '3 giờ (sai: giờ dùng số thuần Hàn 세 시)'] }
    ]
  },
  g_ajuseyo: {
    r: 'beach', title: '-아 / 어 주세요', mean: 'xin hãy … (giúp tôi)',
    rows: [['써 주세요', 'sseo juseyo', 'Xin hãy viết giúp (쓰다)'], ['기다려 주세요', 'gidaryeo juseyo', 'Xin hãy đợi tôi (기다리다)'], ['보내 주세요', 'bonae juseyo', 'Xin hãy gửi giúp (보내다)'], ['사진 좀 찍어 주세요', 'sajin jom jjigeo juseyo', 'Chụp giúp tôi tấm ảnh (찍다)'], ['도와주세요', 'dowajuseyo', 'Giúp tôi với']],
    text: 'Lấy dạng -아요 / -어요 đã học, bỏ 요 rồi thêm 주세요: 찍어요 → 찍어 주세요. Dùng khi nhờ ai làm gì cho mình. Thêm 좀 cho mềm hơn. So sánh với Vùng 2: N + 주세요 = cho tôi (món đồ).',
    drill: [
      { ins: 'Từ gốc 찍다 (chụp): nhờ người khác chụp ảnh giúp', ch: ['사진 좀 찍어 주세요.', '사진 좀 찍 주세요.', '사진 좀 찍으세요 주세요.', '사진 좀 찍었어요.'], a: 0, vi: '찍어요 → 찍어 주세요', chv: ['Chụp giúp tôi tấm ảnh.', 'sai: cần dạng 찍어', 'sai', 'Tôi đã chụp ảnh.'] },
      { ins: 'Chọn từ đúng', ko: '조금만 (  ) 주세요.', ch: ['기다려', '기다리', '기다려요', '기다렸어'], a: 0, vi: '기다려요 → bỏ 요 → 기다려 주세요', pv: 'Xin hãy (  ) một chút.', chv: ['đợi', 'sai', 'sai: bỏ 요 trước 주세요', 'sai'] }
    ]
  },
  g_ege: {
    r: 'beach', title: 'N + 에게 / 한테', mean: 'cho (ai), với (ai)',
    rows: [['친구에게 편지를 써요', 'chinguege pyeonjireul sseoyo', 'Tôi viết thư cho bạn'], ['어머니에게 소포를 보내요', 'eomeoniege soporeul bonaeyo', 'Tôi gửi bưu kiện cho mẹ'], ['동생한테 선물을 줘요', 'dongsaenghante seonmureul jwoyo', 'Tôi tặng quà cho em (nói)'], ['할머니께 드려요', 'halmeonikke deuryeoyo', 'Tôi biếu bà (kính trọng)']],
    text: 'Gắn 에게 sau người nhận: cho ai, gửi ai, nói với ai. 한테 cùng nghĩa, hay dùng khi nói chuyện. Với người lớn tuổi, dùng 께 và 드려요 thay cho 줘요. Chỉ dùng với người và con vật; với nơi chốn thì dùng 에 (베트남에 보내요).',
    drill: [
      { ins: 'Chọn từ đúng', ko: '선생님(  ) 이메일을 보냈어요.', ch: ['에게', '에서', '까지', '을'], a: 0, vi: 'Gửi cho người → 에게', pv: 'Tôi đã gửi email (  ) thầy giáo.', chv: ['cho', 'từ / ở', 'đến', '(tân ngữ)'] },
      { ins: 'Câu nào đúng?', ch: ['베트남에 소포를 보내요.', '베트남에게 소포를 보내요.', '베트남한테 소포를 보내요.', '베트남께 소포를 보내요.'], a: 0, vi: 'Việt Nam là nơi chốn → dùng 에', chv: ['Tôi gửi bưu kiện về Việt Nam.', 'sai: 에게 chỉ dùng với người', 'sai: 한테 chỉ dùng với người', 'sai'] }
    ]
  },
  g_date: {
    r: 'beach', title: '월 · 일: ngày tháng', mean: 'tháng … ngày …',
    rows: [['일월, 이월, 삼월…', 'irwol, iwol, samwol…', 'Tháng 1, 2, 3…'], ['유월', 'yuwol', 'Tháng 6 (không nói 육월)'], ['시월', 'siwol', 'Tháng 10 (không nói 십월)'], ['시월 구 일', 'siwol gu il', 'Ngày 9 tháng 10'], ['몇 월 며칠이에요?', 'myeot wol myeochirieyo?', 'Ngày mấy tháng mấy?']],
    text: 'Tháng và ngày dùng số Hán-Hàn + 월 (tháng), + 일 (ngày). Tiếng Hàn nói tháng TRƯỚC, ngày SAU. Hai tháng đọc khác: tháng 6 là 유월, tháng 10 là 시월. Hỏi ngày: 며칠 (không viết 몇 일).',
    drill: [
      { ins: '“Ngày 15 tháng 6” nói thế nào?', ch: ['유월 십오 일', '육월 십오 일', '십오 일 유월', '여섯 월 열다섯 일'], a: 0, vi: 'Tháng trước, ngày sau; tháng 6 = 유월', chv: ['Ngày 15 tháng 6', 'sai: tháng 6 đọc là 유월', 'sai: tháng đứng trước', 'sai: dùng số Hán-Hàn'] },
      { ins: 'Tháng 10 đọc là gì?', ch: ['시월', '십월', '열월', '시 월요일'], a: 0, vi: 'Tháng 10 = 시월', chv: ['Tháng 10', 'sai: bỏ ㅂ thành 시월', 'sai: dùng số Hán-Hàn', 'sai'] }
    ]
  },
  g_sal: {
    r: 'beach', title: 'Số thuần Hàn + 살', mean: '… tuổi',
    rows: [['한 살', 'han sal', '1 tuổi'], ['여덟 살', 'yeodeol sal', '8 tuổi'], ['열 살', 'yeol sal', '10 tuổi'], ['스무 살', 'seumu sal', '20 tuổi (스물 → 스무)'], ['몇 살이에요?', 'myeot sarieyo?', 'Bạn mấy tuổi?'], ['나이가 어떻게 되세요?', 'naiga eotteoke doeseyo?', 'Bác bao nhiêu tuổi ạ? (lịch sự)']],
    text: 'Tuổi dùng số thuần Hàn (하나, 둘, 셋… như khi đếm người 명). Trước 살, 하나 → 한, 둘 → 두, 셋 → 세, 넷 → 네, 스물 → 스무. Hỏi trẻ em hoặc bạn bè: 몇 살이에요? Hỏi người lớn: 나이가 어떻게 되세요?',
    drill: [
      { ins: '“Ba tuổi” nói thế nào?', ch: ['세 살', '셋 살', '삼 살', '세 시'], a: 0, vi: '셋 → 세 trước 살', chv: ['3 tuổi', 'sai: 셋 đổi thành 세', 'sai: tuổi dùng số thuần Hàn', '3 giờ'] }
    ]
  }
});

TESTS.beach = [
  { sec: 'nghe', audio: '주말에 뭐 할 거예요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['바다에 갈 거예요.', '바다에 갔어요.', '바다예요.', '바다에 가세요.'], a: 0, vi: 'Hỏi “sẽ làm gì” → trả lời 갈 거예요.', pv: 'Cuối tuần bạn sẽ làm gì?', chv: ['Tôi sẽ đi biển.', 'Tôi đã đi biển.', 'Là biển.', 'Hãy đi biển.'] },
  { sec: 'nghe', audio: '열쇠가 어디에 있어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['가방 안에 있어요.', '열쇠예요.', '네, 있어요.', '오 층이에요.'], a: 0, vi: 'Hỏi ở đâu → vị trí + 에 있어요.', pv: 'Chìa khoá ở đâu?', chv: ['Ở trong túi.', 'Là chìa khoá.', 'Vâng, có.', 'Ở tầng 5.'] },
  { sec: 'nghe', audio: '생일이 언제예요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['유월 십 일이에요.', '열 살이에요.', '케이크예요.', '생일 축하해요.'], a: 0, vi: 'Hỏi sinh nhật khi nào → ngày tháng.', pv: 'Sinh nhật bạn là khi nào?', chv: ['Ngày 10 tháng 6.', '10 tuổi.', 'Là bánh kem.', 'Chúc mừng sinh nhật.'] },
  { sec: 'nghe', audio: '누구에게 편지를 써요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['친구에게 써요.', '우체국에서 써요.', '어제 썼어요.', '편지예요.'], a: 0, vi: 'Hỏi viết cho ai → người + 에게.', pv: 'Bạn viết thư cho ai?', chv: ['Tôi viết cho bạn.', 'Tôi viết ở bưu điện.', 'Hôm qua tôi đã viết.', 'Là thư.'] },
  { sec: 'nghe', audio: '여기에서 공항까지 얼마나 걸려요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['한 시간 걸려요.', '한 시예요.', '공항이에요.', '한 살이에요.'], a: 0, vi: 'Hỏi mất bao lâu → … 걸려요.', pv: 'Từ đây đến sân bay mất bao lâu?', chv: ['Mất một tiếng.', 'Một giờ.', 'Là sân bay.', 'Một tuổi.'] },
  { sec: 'nghe', audio: '우표를 사러 우체국에 가요.', ins: 'Người này đến bưu điện để làm gì?', ch: ['Mua tem', 'Gửi bưu kiện', 'Nhận thư', 'Gặp bạn'], a: 0, vi: '우표를 사러 = để mua tem.', pv: 'Tôi đến bưu điện để mua tem.', chv: ['Mua tem', 'Gửi bưu kiện', 'Nhận thư', 'Gặp bạn'] },
  { sec: 'đọc', ko: '우리 호텔은 바다 앞에 있어요. 식당은 일 층에 있어요.', ins: 'Câu nào đúng?', ch: ['Nhà ăn ở tầng 1', 'Khách sạn ở sau biển', 'Nhà ăn ở tầng 10', 'Khách sạn ở trên núi'], a: 0, vi: '식당은 일 층에 = nhà ăn ở tầng 1.', pv: 'Khách sạn chúng tôi ở trước biển. Nhà ăn ở tầng 1.' },
  { sec: 'đọc', ko: '가: 사진 좀 (    ).\n나: 네, 하나, 둘, 셋!', ins: 'Chọn từ điền vào chỗ trống.', ch: ['찍어 주세요', '찍었어요', '찍지 마세요', '찍을 수 없어요'], a: 0, vi: 'Nhờ người khác → -아/어 주세요.', pv: 'A: Chụp giúp tôi (  ).  B: Vâng, một, hai, ba!', chv: ['chụp giúp', 'đã chụp', 'đừng chụp', 'không chụp được'] },
  { sec: 'đọc', ko: '저는 다음 달에 제주도에 갈 거예요. 거기에서 산에 갈 거예요.', ins: 'Người này sẽ làm gì?', ch: ['Đi Jeju và lên núi', 'Đã đi Jeju', 'Đi biển ở Busan', 'Ở nhà'], a: 0, vi: '갈 거예요 = sẽ đi; 산에 = lên núi.', pv: 'Tháng sau tôi sẽ đi Jeju. Ở đó tôi sẽ đi núi.' },
  { sec: 'đọc', ko: '오늘은 제 동생 생일이에요. 동생은 (    ) 살이에요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['일곱', '칠', '일곱 시', '칠 층'], a: 0, vi: 'Tuổi dùng số thuần Hàn: 일곱 살.', pv: 'Hôm nay là sinh nhật em tôi. Em tôi (  ) tuổi.', chv: ['bảy (thuần Hàn)', 'bảy (Hán-Hàn)', '7 giờ', 'tầng 7'] }
];

Object.assign(NPCS, {
  yuna: { name: 'Chị Yuna', ko: '가이드 유나', topic: 'travel' },
  park: { name: 'Anh Park', ko: '호텔 직원 박', topic: 'hotel' },
  jung: { name: 'Chú Jung', ko: '우체국 직원 정', topic: 'post' },
  dami: { name: 'Bé Dami', ko: '다미', topic: 'bday' },
  captain: { name: 'Thuyền trưởng Bae', ko: '배 선장님', topic: 'test' }
});

QUEST.done_river = { text: 'Đi tiếp về phía đông: Bãi biển Haeundae', npc: null };
Object.assign(QUEST, {
  travel: { text: 'Gặp chị hướng dẫn viên Yuna ở quầy bán vé', npc: 'yuna' },
  hotel: { text: 'Nhận phòng ở khách sạn Biển với anh Park', npc: 'park' },
  post: { text: 'Gửi bưu kiện ở bưu điện với chú Jung', npc: 'jung' },
  bday: { text: 'Bé Dami đang có tiệc sinh nhật trên bãi cát', npc: 'dami' },
  test_beach: { text: 'Thi thử với thuyền trưởng Bae ở bến cảng', npc: 'captain' },
  done_beach: { text: 'Vùng 6 sắp mở. Ôn từ và ngữ pháp trong Sổ từ nhé', npc: null }
});

TEST_INTRO.beach = [
  { s: 'npc', ko: '허허, 바다 냄새 좋지요? 나는 배 선장이에요.', rom: 'heoheo, bada naemsae jochiyo? naneun bae seonjangieyo.', vi: 'Hà hà, mùi biển thơm nhỉ? Ta là thuyền trưởng Bae.' },
  { s: 'npc', ko: '시험을 볼까요?', rom: 'siheomeul bolkkayo?', vi: 'Cháu làm bài thi thử nhé? 6 câu nghe, 4 câu đọc, giống đề TOPIK I.' }
];
