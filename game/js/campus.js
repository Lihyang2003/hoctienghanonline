// Hàn Du Ký — Vùng 9: Phố đại học Sinchon (TOPIK 1, vùng cuối). Thuê phòng, gọi điện, thư viện, tiệm làm tóc
REGIONS.campus = { n: 9, name: 'Phố đại học Sinchon', ko: '신촌', short: 'Sinchon', topics: ['room', 'phone', 'library', 'salon'], test: 'gyosu', explore: 'univ', spawn: [130, 640] };
REGION_ORDER.push('campus');
Object.assign(TOPIC_NAME, { room: 'Thuê phòng', phone: 'Gọi điện thoại', library: 'Thư viện', salon: 'Tiệm làm tóc', univ: 'Khám phá phố đại học' });
Object.assign(TOPIC_KO, { room: '방 구하기', phone: '전화', library: '도서관', salon: '미용실', univ: '대학가' });

Object.assign(W, {
  // ── Thuê phòng ──
  budongsan: { ko: '부동산', rom: 'budongsan', vi: 'Văn phòng nhà đất (môi giới thuê nhà)', t: 'room', ic: 'i:realty' },
  wonrum: { ko: '원룸', rom: 'wollum', vi: 'Phòng trọ một gian (phòng studio)', t: 'room', ic: 'i:oneroom' },
  wolse: { ko: '월세', rom: 'wolse', vi: 'Tiền thuê nhà hằng tháng', t: 'room' },
  bojeunggeum: { ko: '보증금', rom: 'bojeunggeum', vi: 'Tiền đặt cọc', t: 'room' },
  balgayo: { ko: '밝아요', rom: 'balgayo', vi: 'Sáng, sáng sủa', t: 'room', ic: 'i:bright' },
  eoduwoyo: { ko: '어두워요', rom: 'eoduwoyo', vi: 'Tối', t: 'room', ic: 'i:dark' },
  jobayo: { ko: '좁아요', rom: 'jobayo', vi: 'Chật, hẹp', t: 'room', ic: 'i:narrow' },
  isahaeyo: { ko: '이사해요', rom: 'isahaeyo', vi: 'Chuyển nhà', t: 'room', ic: 'i:moving' },
  setakgi: { ko: '세탁기', rom: 'setakgi', vi: 'Máy giặt', t: 'room', ic: 'i:washer' },
  naengjanggo: { ko: '냉장고', rom: 'naengjanggo', vi: 'Tủ lạnh', t: 'room', ic: 'i:fridge' },
  eeokeon: { ko: '에어컨', rom: 'eeokeon', vi: 'Máy điều hòa', t: 'room', ic: 'i:aircon' },
  s_wonrumchat: { ko: '원룸을 찾고 있어요.', rom: 'wollumeul chatgo isseoyo.', vi: 'Cháu đang tìm phòng trọ một gian.', t: 'room' },
  s_jigeumsaneun: { ko: '지금 사는 방은 너무 좁아요.', rom: 'jigeum saneun bangeun neomu jobayo.', vi: 'Phòng cháu đang ở bây giờ chật quá.', t: 'room' },
  s_balgetda: { ko: '창문이 커서 방이 밝겠어요.', rom: 'changmuni keoseo bangi balgesseoyo.', vi: 'Cửa sổ to nên chắc phòng sáng lắm.', t: 'room' },
  s_wolseeolma: { ko: '월세가 얼마예요?', rom: 'wolsega eolmayeyo?', vi: 'Tiền thuê một tháng bao nhiêu ạ?', t: 'room' },
  s_eonjeisa: { ko: '언제 이사할 수 있어요?', rom: 'eonje isahal su isseoyo?', vi: 'Khi nào cháu chuyển vào được ạ?', t: 'room' },
  s_ibeonjumal: { ko: '이번 주말에 이사할게요.', rom: 'ibeon jumare isahalgeyo.', vi: 'Cuối tuần này cháu sẽ chuyển đến.', t: 'room' },

  // ── Gọi điện thoại ──
  munja: { ko: '문자', rom: 'munja', vi: 'Tin nhắn (điện thoại)', t: 'phone', ic: 'i:message' },
  jeonhwageoreoyo: { ko: '전화를 걸어요', rom: 'jeonhwareul georeoyo', vi: 'Gọi điện (bấm số gọi đi)', t: 'phone', ic: 'i:dial' },
  kkeunneoyo: { ko: '끊어요', rom: 'kkeuneoyo', vi: 'Cúp máy (전화를 끊어요)', t: 'phone', ic: 'i:hangup' },
  chungjeonhaeyo: { ko: '충전해요', rom: 'chungjeonhaeyo', vi: 'Sạc (pin)', t: 'phone', ic: 'i:charge' },
  baeteori: { ko: '배터리', rom: 'baeteori', vi: 'Pin', t: 'phone', ic: 'i:battery' },
  jamkkanmanyo: { ko: '잠깐만요', rom: 'jamkkanmanyo', vi: 'Chờ một chút ạ', t: 'phone' },
  tonghwajung: { ko: '통화 중', rom: 'tonghwa jung', vi: 'Đang bận máy (đang nói chuyện điện thoại)', t: 'phone' },
  yeollakhaeyo: { ko: '연락해요', rom: 'yeollakaeyo', vi: 'Liên lạc', t: 'phone' },
  najunge: { ko: '나중에', rom: 'najunge', vi: 'Lát nữa, sau này', t: 'phone' },
  s_baeteorieop: { ko: '배터리가 없어요.', rom: 'baeteoriga eopseoyo.', vi: 'Điện thoại tôi hết pin rồi.', t: 'phone' },
  s_chungjeonhaedo: { ko: '여기에서 충전해도 돼요?', rom: 'yeogieseo chungjeonhaedo dwaeyo?', vi: 'Tôi sạc pin ở đây được không?', t: 'phone' },
  s_saryeogo: { ko: '새 휴대폰을 사려고 해요.', rom: 'sae hyudaeponeul saryeogo haeyo.', vi: 'Tôi định mua điện thoại mới.', t: 'phone' },
  s_beonhoga: { ko: '전화번호가 어떻게 돼요?', rom: 'jeonhwabeonhoga eotteoke dwaeyo?', vi: 'Số điện thoại của bạn là gì?', t: 'phone' },
  s_bappeunikka: { ko: '지금 바쁘니까 나중에 연락할게요.', rom: 'jigeum bappeunikka najunge yeollakalgeyo.', vi: 'Giờ mình bận nên lát nữa mình sẽ liên lạc.', t: 'phone' },

  // ── Thư viện ──
  saseo: { ko: '사서', rom: 'saseo', vi: 'Thủ thư', t: 'library' },
  joyonghi: { ko: '조용히', rom: 'joyonghi', vi: 'Một cách yên lặng, khẽ', t: 'library' },
  billyeoyo: { ko: '빌려요', rom: 'billyeoyo', vi: 'Mượn', t: 'library', ic: 'i:borrow' },
  bannaphaeyo: { ko: '반납해요', rom: 'bannapaeyo', vi: 'Trả lại (sách, đồ đã mượn)', t: 'library', ic: 'i:giveback' },
  haksaengjeung: { ko: '학생증', rom: 'haksaengjeung', vi: 'Thẻ sinh viên', t: 'library', ic: 'i:idcard' },
  soseol: { ko: '소설', rom: 'soseol', vi: 'Tiểu thuyết', t: 'library', ic: 'i:novel' },
  japji: { ko: '잡지', rom: 'japji', vi: 'Tạp chí', t: 'library', ic: 'i:magazine' },
  boksahaeyo: { ko: '복사해요', rom: 'boksahaeyo', vi: 'Photo, sao chụp', t: 'library', ic: 'i:copy' },
  yeollamsil: { ko: '열람실', rom: 'yeollamsil', vi: 'Phòng đọc', t: 'library' },
  s_joyonghi: { ko: '도서관에서는 조용히 하세요.', rom: 'doseogwaneseoneun joyonghi haseyo.', vi: 'Ở thư viện hãy giữ yên lặng nhé.', t: 'library' },
  s_eolmadongan: { ko: '며칠 동안 빌릴 수 있어요?', rom: 'myeochil dongan billil su isseoyo?', vi: 'Mượn được trong mấy ngày ạ?', t: 'library' },
  s_iljuildongan: { ko: '일주일 동안 빌릴 수 있어요.', rom: 'iljuil dongan billil su isseoyo.', vi: 'Được mượn trong một tuần.', t: 'library' },
  s_bannapeun: { ko: '책은 어디에 반납해요?', rom: 'chaegeun eodie bannapaeyo?', vi: 'Sách trả ở đâu ạ?', t: 'library' },
  s_ingeunjeok: { ko: '한국 소설을 읽은 적이 있어요?', rom: 'hanguk soseoreul ilgeun jeogi isseoyo?', vi: 'Bạn đã từng đọc tiểu thuyết Hàn Quốc chưa?', t: 'library' },
  s_ingeunjeokeop: { ko: '아니요, 읽은 적이 없어요.', rom: 'aniyo, ilgeun jeogi eopseoyo.', vi: 'Chưa, tôi chưa từng đọc.', t: 'library' },

  // ── Tiệm làm tóc ──
  miyongsil: { ko: '미용실', rom: 'miyongsil', vi: 'Tiệm làm tóc', t: 'salon', ic: 'i:salon' },
  miyongsa: { ko: '미용사', rom: 'miyongsa', vi: 'Thợ làm tóc', t: 'salon' },
  jallayo: { ko: '잘라요', rom: 'jallayo', vi: 'Cắt', t: 'salon', ic: 'i:scissors' },
  jjalge: { ko: '짧게', rom: 'jjalge', vi: 'Ngắn (cắt ngắn)', t: 'salon', ic: 'i:shorthair' },
  gilge: { ko: '길게', rom: 'gilge', vi: 'Dài (để dài)', t: 'salon', ic: 'i:longhair' },
  apmeori: { ko: '앞머리', rom: 'ammeori', vi: 'Tóc mái', t: 'salon', ic: 'i:bangs' },
  pama: { ko: '파마', rom: 'pama', vi: 'Uốn tóc', t: 'salon', ic: 'i:perm' },
  yeomsaek: { ko: '염색', rom: 'yeomsaek', vi: 'Nhuộm tóc', t: 'salon', ic: 'i:dye' },
  geoul: { ko: '거울', rom: 'geoul', vi: 'Cái gương', t: 'salon', ic: 'i:mirror' },
  s_eotteoke: { ko: '어떻게 해 드릴까요?', rom: 'eotteoke hae deurilkkayo?', vi: 'Bạn muốn làm kiểu nào ạ?', t: 'salon' },
  s_jjalgejalla: { ko: '짧게 잘라 주세요.', rom: 'jjalge jalla juseyo.', vi: 'Cắt ngắn giúp tôi.', t: 'salon' },
  s_apmeorineun: { ko: '앞머리는 조금만 잘라 주세요.', rom: 'ammeorineun jogeumman jalla juseyo.', vi: 'Tóc mái thì cắt một chút thôi.', t: 'salon' },
  s_siwonhae: { ko: '와, 정말 시원해 보여요!', rom: 'wa, jeongmal siwonhae boyeoyo!', vi: 'Ồ, trông gọn gàng mát mẻ thật!', t: 'salon' },
  s_maeume: { ko: '네, 마음에 들어요.', rom: 'ne, maeume deureoyo.', vi: 'Vâng, tôi ưng lắm.', t: 'salon' },
  s_meosisseo: { ko: '정말 멋있어 보여요!', rom: 'jeongmal meosisseo boyeoyo!', vi: 'Trông ngầu thật đấy!', t: 'salon' },

  // ── Khám phá phố đại học ──
  c_sinchon: { ko: '신촌', rom: 'sinchon', vi: 'Sinchon (khu phố đại học sôi động ở Seoul)', t: 'univ' },
  c_daehakgyo: { ko: '대학교', rom: 'daehakgyo', vi: 'Trường đại học', t: 'univ' },
  c_jeongmun: { ko: '정문', rom: 'jeongmun', vi: 'Cổng chính', t: 'univ' },
  c_gisuksa: { ko: '기숙사', rom: 'gisuksa', vi: 'Ký túc xá', t: 'univ' },
  c_gangeuisil: { ko: '강의실', rom: 'gangeuisil', vi: 'Giảng đường, phòng học ở đại học', t: 'univ' },
  c_dongari: { ko: '동아리', rom: 'dongari', vi: 'Câu lạc bộ (của sinh viên)', t: 'univ' },
  c_gesipan: { ko: '게시판', rom: 'gesipan', vi: 'Bảng tin', t: 'univ' },
  c_haksaengsikdang: { ko: '학생 식당', rom: 'haksaeng sikdang', vi: 'Nhà ăn sinh viên', t: 'univ' },
  c_jandibat: { ko: '잔디밭', rom: 'jandibat', vi: 'Bãi cỏ', t: 'univ' },
  c_sigyetap: { ko: '시계탑', rom: 'sigyetap', vi: 'Tháp đồng hồ', t: 'univ' },
  c_eunhaengnamu: { ko: '은행나무', rom: 'eunhaengnamu', vi: 'Cây ngân hạnh (lá vàng rực mùa thu)', t: 'univ' },
  c_daramjwi: { ko: '다람쥐', rom: 'daramjwi', vi: 'Con sóc', t: 'univ' }
});

Object.assign(TOPICS, {
  room: {
    npc: 'jang',
    steps: [
      { s: 'npc', ko: '어서 오세요. 신촌 부동산이에요. 뭘 찾으세요?', rom: 'eoseo oseyo. sinchon budongsanieyo. mwol chajeuseyo?', vi: 'Mời vào. Đây là văn phòng nhà đất Sinchon. Cháu tìm gì?' },
      { learn: ['budongsan', 'wonrum'] },
      { q: 'lp', w: 'budongsan' },
      { q: 'rp', w: 'wonrum' },
      { r: ['s_wonrumchat', ['원룸이에요.', 'wollumieyo.', 'Là phòng một gian.', 'Hãy nói bạn đang tìm phòng'], ['원룸을 찾았어요.', 'wollumeul chajasseoyo.', 'Cháu đã tìm được phòng rồi.', 'Đang tìm thì dùng -고 있어요']], ok: [0], h: 'Nói bạn đang tìm phòng trọ' },
      { s: 'npc', ko: '지금 방은 어때요?', rom: 'jigeum bangeun eottaeyo?', vi: 'Phòng cháu đang ở thế nào?' },
      { learn: ['jobayo', 'balgayo', 'eoduwoyo'] },
      { q: 'lp', w: 'jobayo' },
      { q: 'lp', w: 'balgayo' },
      { q: 'rp', w: 'eoduwoyo' },
      { gram: 'g_neunN' },
      { r: ['s_jigeumsaneun', ['지금 살는 방은 너무 좁아요.', 'jigeum salneun bangeun neomu jobayo.', '(sai)', 'Gốc ㄹ mất ㄹ: 살다 → 사는'], ['지금 방은 너무 넓어요.', 'jigeum bangeun neomu neolbeoyo.', 'Phòng bây giờ rộng quá.', 'Bạn muốn chuyển vì phòng chật']], ok: [0], h: 'Nói phòng đang ở chật quá' },
      { s: 'npc', ko: '그럼 이 방을 보세요. 학교에서 가까워요.', rom: 'geureom i bangeul boseyo. hakgyoeseo gakkawoyo.', vi: 'Vậy cháu xem phòng này nhé. Gần trường lắm.' },
      { learn: ['setakgi', 'naengjanggo', 'eeokeon'] },
      { q: 'lp', w: 'setakgi' },
      { q: 'rp', w: 'naengjanggo' },
      { q: 'lp', w: 'eeokeon' },
      { s: 'npc', ko: '세탁기하고 냉장고, 에어컨이 다 있어요. 창문도 커요.', rom: 'setakgihago naengjanggo, eeokeoni da isseoyo. changmundo keoyo.', vi: 'Có đủ máy giặt, tủ lạnh và điều hòa. Cửa sổ cũng to.' },
      { gram: 'g_getda' },
      { r: ['s_balgetda', ['창문이 커서 방이 밝았어요.', 'changmuni keoseo bangi balgasseoyo.', 'Cửa sổ to nên phòng đã sáng.', 'Đoán điều mình chưa thấy: -겠어요'], ['창문이 커서 방이 어두워요.', 'changmuni keoseo bangi eoduwoyo.', 'Cửa sổ to nên phòng tối.', 'Cửa sổ to thì phòng sáng']], ok: [0], h: 'Đoán: chắc phòng sáng lắm' },
      { learn: ['wolse', 'bojeunggeum'] },
      { q: 'lv', w: 'wolse' },
      { q: 'rv', w: 'bojeunggeum' },
      { r: ['s_wolseeolma', ['월세예요.', 'wolseyeyo.', 'Là tiền thuê tháng.', 'Hãy hỏi giá'], 'gamsa'], ok: [0], h: 'Hỏi tiền thuê một tháng' },
      { s: 'npc', ko: '보증금은 오백만 원이고 월세는 오십만 원이에요.', rom: 'bojeunggeumeun obaengman wonigo wolseneun osimman wonieyo.', vi: 'Tiền cọc 5.000.000 won, tiền thuê tháng 500.000 won.' },
      { learn: ['isahaeyo'] },
      { q: 'lp', w: 'isahaeyo' },
      { r: ['s_eonjeisa', ['언제 이사했어요?', 'eonje isahaesseoyo?', 'Chú chuyển nhà khi nào?', 'Hỏi việc sắp làm: -(으)ㄹ 수 있어요?'], ['이사해요.', 'isahaeyo.', 'Chuyển nhà.', 'Hãy hỏi khi nào chuyển vào được']], ok: [0], h: 'Hỏi khi nào chuyển vào được' },
      { s: 'npc', ko: '이번 주말부터 괜찮아요.', rom: 'ibeon jumalbuteo gwaenchanayo.', vi: 'Từ cuối tuần này là được.' },
      { r: ['s_ibeonjumal', ['이번 주말에 이사했어요.', 'ibeon jumare isahaesseoyo.', 'Cuối tuần này cháu đã chuyển.', 'Hứa sẽ làm: -(으)ㄹ게요'], 'aniyo'], ok: [0], h: 'Hứa cuối tuần này chuyển đến' },
      { q: 'build', w: 's_jigeumsaneun', tiles: ['지금', '사는', '방은', '너무', '좁아요'], extra: ['살는'] },
      { q: 'mc', ins: 'Phòng này thế nào?', ko: '이 원룸은 좀 좁아요. 하지만 창문이 커서 밝아요. 그리고 학교에서 가까워요.', ch: ['Hơi chật nhưng sáng và gần trường', 'Rộng và sáng', 'Tối và xa trường', 'Hơi chật và tối'], a: 0, vi: '좁아요 nhưng 밝아요, 가까워요', pv: 'Phòng trọ này hơi chật. Nhưng cửa sổ to nên sáng. Và gần trường.' },
      { q: 'mc', ins: 'Nghe: tiền thuê một tháng bao nhiêu?', audio: '월세는 사십오만 원이에요. 보증금은 삼백만 원이에요.', ch: ['450.000 won', '300.000 won', '3.000.000 won', '540.000 won'], a: 0, vi: '사십오만 원 = 450.000 won (보증금 = tiền cọc 3.000.000 won)', pv: 'Tiền thuê tháng 450.000 won. Tiền cọc 3.000.000 won.' },
      { q: 'type', w: 'wolse' },
      { q: 'dict', w: 'balgayo' },
      { s: 'npc', ko: '계약서는 내일 같이 써요.', rom: 'gyeyakseoneun naeil gachi sseoyo.', vi: 'Hợp đồng thì mai mình cùng ký nhé.' },
      { r: [['네, 내일 다시 올게요. 감사합니다.', 'ne, naeil dasi olgeyo. gamsahamnida.', 'Vâng, mai cháu sẽ quay lại. Cảm ơn chú.'], ['계약서예요.', 'gyeyakseoyeyo.', 'Là hợp đồng.', 'Chú hẹn mai, hãy đồng ý'], 'joesong'], ok: [0], h: 'Hẹn mai quay lại' }
    ]
  },

  phone: {
    npc: 'yuri',
    steps: [
      { s: 'npc', ko: '어서 오세요! 무엇을 도와 드릴까요?', rom: 'eoseo oseyo! mueoseul dowa deurilkkayo?', vi: 'Mời vào! Tôi giúp gì được cho bạn?' },
      { learn: ['baeteori', 'chungjeonhaeyo'] },
      { q: 'lp', w: 'baeteori' },
      { q: 'rp', w: 'chungjeonhaeyo' },
      { r: ['s_baeteorieop', ['배터리예요.', 'baeteoriyeyo.', 'Là pin.', 'Hãy nói điện thoại hết pin'], ['배터리가 많아요.', 'baeteoriga manayo.', 'Pin còn nhiều.', 'Bạn đang cần sạc']], ok: [0], h: 'Nói điện thoại hết pin' },
      { r: ['s_chungjeonhaedo', ['충전해 봤어요.', 'chungjeonhae bwasseoyo.', 'Tôi đã thử sạc rồi.', 'Xin phép: -아/어도 돼요?'], ['충전하지 마세요.', 'chungjeonhaji maseyo.', 'Đừng sạc.', 'Bạn muốn xin phép sạc']], ok: [0], h: 'Xin phép sạc pin ở đây' },
      { s: 'npc', ko: '네, 여기 있어요. 잠깐만요.', rom: 'ne, yeogi isseoyo. jamkkanmanyo.', vi: 'Vâng, đây ạ. Chờ một chút nhé.' },
      { learn: ['jamkkanmanyo'] },
      { q: 'lv', w: 'jamkkanmanyo' },
      { s: 'npc', ko: '휴대폰이 좀 오래됐네요.', rom: 'hyudaeponi jom oraedwaenneyo.', vi: 'Điện thoại của bạn hơi cũ rồi nhỉ.' },
      { gram: 'g_ryeogo' },
      { r: ['s_saryeogo', ['새 휴대폰을 샀어요.', 'sae hyudaeponeul sasseoyo.', 'Tôi đã mua điện thoại mới.', 'Dự định: -(으)려고 해요'], ['새 휴대폰을 사려고 있어요.', 'sae hyudaeponeul saryeogo isseoyo.', '(sai)', 'Đúng là -(으)려고 해요']], ok: [0], h: 'Nói bạn định mua điện thoại mới' },
      { learn: ['munja', 'jeonhwageoreoyo', 'kkeunneoyo'] },
      { q: 'lp', w: 'munja' },
      { q: 'lp', w: 'jeonhwageoreoyo' },
      { q: 'rp', w: 'kkeunneoyo' },
      { s: 'npc', ko: '이 휴대폰은 사진이 정말 예뻐요. 배터리도 오래가요.', rom: 'i hyudaeponeun sajini jeongmal yeppeoyo. baeteorido oraegayo.', vi: 'Điện thoại này chụp ảnh đẹp lắm. Pin cũng dùng được lâu.' },
      { r: [['이걸로 할게요. 얼마예요?', 'igeollo halgeyo. eolmayeyo?', 'Tôi lấy cái này. Bao nhiêu tiền ạ?'], ['사진이에요.', 'sajinieyo.', 'Là ảnh.', 'Hãy chọn mua và hỏi giá'], 'aniyo'], ok: [0], h: 'Chọn mua và hỏi giá' },
      { s: 'npc', w: 's_beonhoga' },
      { r: [['공일공의 일이삼사의 오육칠팔이에요.', 'gongilgong-e irisamsa-e oryukchilpariyeyo.', '010-1234-5678 ạ. (số 0 đọc là 공, dấu gạch đọc là 의 [에])'], ['제 전화번호예요.', 'je jeonhwabeonhoyeyo.', 'Là số điện thoại của tôi.', 'Hãy đọc số ra'], 'aniyo'], ok: [0], h: 'Đọc số điện thoại của bạn' },
      { s: 'npc', ko: '감사합니다. 지금 다른 손님이 있으니까 잠깐만 기다려 주세요.', rom: 'gamsahamnida. jigeum dareun sonnimi isseunikka jamkkanman gidaryeo juseyo.', vi: 'Cảm ơn bạn. Giờ đang có khách khác nên bạn đợi chút nhé.' },
      { gram: 'g_nikka' },
      { learn: ['najunge', 'yeollakhaeyo', 'tonghwajung'] },
      { q: 'lv', w: 'najunge' },
      { q: 'rv', w: 'yeollakhaeyo' },
      { q: 'rv', w: 'tonghwajung' },
      { s: 'npc', ko: '어? 손님 휴대폰이 울려요. 전화 받으세요.', rom: 'eo? sonnim hyudaeponi ullyeoyo. jeonhwa badeuseyo.', vi: 'Ơ? Điện thoại của bạn đang reo kìa. Bạn nghe máy đi.' },
      { r: ['yeoboseyo', ['안녕히 계세요.', 'annyeonghi gyeseyo.', 'Tôi về đây ạ.', 'Nghe máy thì nói 여보세요'], 'gamsa'], ok: [0], h: 'Nghe máy' },
      { r: ['s_bappeunikka', ['지금 바쁘니까 나중에 연락했어요.', 'jigeum bappeunikka najunge yeollakaesseoyo.', 'Giờ bận nên lát nữa đã liên lạc.', 'Lát nữa là chuyện sắp làm: 연락할게요'], ['지금 통화 중이에요.', 'jigeum tonghwa jungieyo.', 'Giờ đang bận máy.', 'Bạn đang nghe máy, hãy hẹn liên lạc sau']], ok: [0], h: 'Nói với bạn mình: giờ bận, lát nữa sẽ liên lạc' },
      { s: 'npc', ko: '다 됐어요. 새 휴대폰이에요. 배터리도 백 퍼센트예요.', rom: 'da dwaesseoyo. sae hyudaeponieyo. baeteorido baek peosenteuyeyo.', vi: 'Xong rồi. Điện thoại mới đây. Pin cũng đầy 100% rồi.' },
      { q: 'build', w: 's_bappeunikka', tiles: ['지금', '바쁘니까', '나중에', '연락할게요'], extra: ['연락했어요'] },
      { q: 'mc', ins: 'Cuối cùng người viết đã làm gì?', ko: '민호 씨에게 전화를 걸었어요. 하지만 통화 중이었어요. 그래서 문자를 보냈어요.', ch: ['Gửi tin nhắn', 'Gọi lại lần nữa', 'Cúp máy rồi đi ngủ', 'Đến nhà anh Minho'], a: 0, vi: '그래서 문자를 보냈어요 = vì vậy đã gửi tin nhắn', pv: 'Tôi đã gọi cho anh Minho. Nhưng máy bận. Vì vậy tôi đã gửi tin nhắn.' },
      { q: 'mc', ins: 'Nghe: số điện thoại là số nào?', audio: '제 전화번호는 공일공의 이삼사오의 육칠팔구예요.', ch: ['010-2345-6789', '010-2345-6798', '011-2345-6789', '010-3456-7890'], a: 0, vi: '공일공 = 010, 이삼사오 = 2345, 육칠팔구 = 6789', pv: 'Số điện thoại của tôi là 010-2345-6789.' },
      { q: 'type', w: 'munja' },
      { q: 'dict', w: 'baeteori' },
      { s: 'npc', ko: '휴대폰에 문제가 있으면 연락하세요.', rom: 'hyudaepone munjega isseumyeon yeollakaseyo.', vi: 'Điện thoại có vấn đề gì thì liên lạc nhé.' },
      { r: [['네, 감사합니다. 안녕히 계세요.', 'ne, gamsahamnida. annyeonghi gyeseyo.', 'Vâng, cảm ơn chị. Tôi về đây ạ.'], ['네, 연락했어요.', 'ne, yeollakaesseoyo.', 'Vâng, đã liên lạc.', 'Chị dặn chuyện sau này, hãy cảm ơn và chào'], 'gaseyo'], ok: [0], h: 'Cảm ơn và chào chị khi bạn đi' }
    ]
  },

  library: {
    npc: 'song',
    steps: [
      { s: 'npc', ko: '안녕하세요. 저는 이 도서관 사서예요.', rom: 'annyeonghaseyo. jeoneun i doseogwan saseoyeyo.', vi: 'Chào bạn. Tôi là thủ thư của thư viện này.' },
      { learn: ['saseo'] },
      { q: 'lv', w: 'saseo' },
      { s: 'npc', w: 's_joyonghi' },
      { learn: ['joyonghi'] },
      { q: 'rv', w: 'joyonghi' },
      { r: [['네, 조용히 할게요.', 'ne, joyonghi halgeyo.', 'Vâng, tôi sẽ giữ yên lặng.'], ['네, 시끄러워요.', 'ne, sikkeureowoyo.', 'Vâng, ồn ào ạ.', 'Cô nhắc giữ yên lặng, hãy hứa'], 'joesong'], ok: [0], h: 'Hứa sẽ giữ yên lặng' },
      { learn: ['billyeoyo', 'bannaphaeyo', 'haksaengjeung'] },
      { q: 'lp', w: 'billyeoyo' },
      { q: 'rp', w: 'bannaphaeyo' },
      { q: 'lp', w: 'haksaengjeung' },
      { s: 'npc', ko: '책을 빌리고 싶어요? 학생증 있어요?', rom: 'chaegeul billigo sipeoyo? haksaengjeung isseoyo?', vi: 'Bạn muốn mượn sách à? Có thẻ sinh viên không?' },
      { r: [['네, 여기 있어요.', 'ne, yeogi isseoyo.', 'Vâng, đây ạ.'], ['학생증이에요?', 'haksaengjeungieyo?', 'Là thẻ sinh viên à?', 'Cô hỏi có thẻ không, hãy đưa thẻ'], 'aniyo'], ok: [0], h: 'Đưa thẻ sinh viên' },
      { gram: 'g_dongan' },
      { r: ['s_eolmadongan', ['며칠에 빌릴 수 있어요?', 'myeochire billil su isseoyo?', 'Ngày mấy thì mượn được?', 'Hỏi một quãng thời gian: 며칠 동안'], ['며칠 동안 빌렸어요?', 'myeochil dongan billyeosseoyo?', 'Bạn đã mượn mấy ngày?', 'Hỏi được mượn bao lâu: 빌릴 수 있어요?']], ok: [0], h: 'Hỏi được mượn trong mấy ngày' },
      { s: 'npc', w: 's_iljuildongan' },
      { s: 'npc', ko: '일주일 후에 이 책을 반납하세요.', rom: 'iljuil hue i chaegeul bannapaseyo.', vi: 'Một tuần sau hãy trả cuốn sách này nhé.' },
      { r: ['s_bannapeun', ['책은 어디에서 빌려요?', 'chaegeun eodieseo billyeoyo?', 'Sách mượn ở đâu ạ?', 'Bạn hỏi chỗ TRẢ sách'], 'gamsa'], ok: [0], h: 'Hỏi chỗ trả sách' },
      { s: 'npc', ko: '저기 입구 옆에 반납하세요.', rom: 'jeogi ipgu yeope bannapaseyo.', vi: 'Trả ở cạnh lối vào đằng kia nhé.' },
      { learn: ['soseol', 'japji'] },
      { q: 'lp', w: 'soseol' },
      { q: 'rp', w: 'japji' },
      { gram: 'g_jeok' },
      { s: 'npc', w: 's_ingeunjeok' },
      { r: ['s_ingeunjeokeop', ['아니요, 읽을 적이 없어요.', 'aniyo, ilgeul jeogi eopseoyo.', '(sai)', 'Kinh nghiệm: -(으)ㄴ 적 (읽은 적)'], ['아니요, 소설이 없어요.', 'aniyo, soseori eopseoyo.', 'Không, tôi không có tiểu thuyết.', 'Cô hỏi bạn đã từng ĐỌC chưa']], ok: [0], h: 'Nói bạn chưa từng đọc' },
      { s: 'npc', ko: '그럼 이 소설을 읽어 보세요. 아주 재미있어요.', rom: 'geureom i soseoreul ilgeo boseyo. aju jaemiisseoyo.', vi: 'Vậy bạn đọc thử tiểu thuyết này đi. Hay lắm.' },
      { learn: ['boksahaeyo', 'yeollamsil'] },
      { q: 'lp', w: 'boksahaeyo' },
      { q: 'rv', w: 'yeollamsil' },
      { s: 'npc', ko: '복사는 이 층 열람실 옆에서 할 수 있어요.', rom: 'boksaneun i cheung yeollamsil yeopeseo hal su isseoyo.', vi: 'Photo thì làm ở cạnh phòng đọc tầng 2 nhé.' },
      { q: 'build', w: 's_eolmadongan', tiles: ['며칠', '동안', '빌릴', '수', '있어요?'], extra: ['빌렸어요?'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '이 도서관에서는 책을 다섯 권까지 빌릴 수 있어요. 이 주 동안 빌릴 수 있어요.', ch: ['Mượn tối đa 5 cuốn, trong 2 tuần', 'Mượn tối đa 2 cuốn, trong 5 tuần', 'Mượn 5 cuốn, trong 1 tuần', 'Không được mượn sách'], a: 0, vi: '다섯 권까지 = tối đa 5 cuốn (권 = cuốn); 이 주 동안 = trong 2 tuần', pv: 'Ở thư viện này được mượn tối đa 5 cuốn sách. Được mượn trong 2 tuần.' },
      { q: 'mc', ins: 'Nghe: người này CHƯA từng làm gì?', audio: '저는 한국 영화를 본 적이 있어요. 하지만 한국 소설은 읽은 적이 없어요.', ch: ['Đọc tiểu thuyết Hàn Quốc', 'Xem phim Hàn Quốc', 'Đến thư viện', 'Học tiếng Hàn'], a: 0, vi: '소설은 읽은 적이 없어요 = chưa từng đọc tiểu thuyết', pv: 'Tôi đã từng xem phim Hàn Quốc. Nhưng tôi chưa từng đọc tiểu thuyết Hàn Quốc.' },
      { q: 'type', w: 'soseol' },
      { q: 'dict', w: 'japji' },
      { s: 'npc', ko: '안녕히 가세요. 다음에 또 오세요.', rom: 'annyeonghi gaseyo. daeume tto oseyo.', vi: 'Tạm biệt bạn. Lần sau lại đến nhé.' },
      { r: [['감사합니다. 안녕히 계세요.', 'gamsahamnida. annyeonghi gyeseyo.', 'Cảm ơn cô. Tôi về đây ạ.'], ['안녕히 가세요.', 'annyeonghi gaseyo.', 'Tạm biệt (nói với người đi).', 'Bạn là người đi, cô ở lại'], 'joesong'], ok: [0], h: 'Chào cô khi bạn đi' }
    ]
  },

  salon: {
    npc: 'ryu',
    steps: [
      { s: 'npc', ko: '어서 오세요! 저는 미용사 류준이에요.', rom: 'eoseo oseyo! jeoneun miyongsa ryujunieyo.', vi: 'Mời vào! Tôi là thợ làm tóc Ryu Jun.' },
      { learn: ['miyongsil', 'miyongsa'] },
      { q: 'lp', w: 'miyongsil' },
      { q: 'lv', w: 'miyongsa' },
      { s: 'npc', w: 's_eotteoke' },
      { learn: ['jallayo', 'jjalge', 'gilge'] },
      { q: 'lp', w: 'jallayo' },
      { q: 'lp', w: 'jjalge' },
      { q: 'rp', w: 'gilge' },
      { gram: 'g_ge' },
      { r: ['s_jjalgejalla', ['짧아 잘라 주세요.', 'jjalba jalla juseyo.', '(sai)', 'Tính từ thành trạng từ: 짧다 → 짧게'], ['길게 잘라 주세요.', 'gilge jalla juseyo.', 'Cắt dài giúp tôi.', 'Bạn muốn cắt NGẮN']], ok: [0], h: 'Nhờ cắt ngắn' },
      { s: 'npc', ko: '앞머리도 자를까요?', rom: 'ammeorido jareulkkayo?', vi: 'Cắt luôn tóc mái nhé?' },
      { learn: ['apmeori'] },
      { q: 'rp', w: 'apmeori' },
      { r: ['s_apmeorineun', ['앞머리를 많이 잘랐어요.', 'ammeorireul mani jallasseoyo.', 'Tôi đã cắt nhiều tóc mái.', 'Hãy dặn chỉ cắt một chút'], 'aniyo'], ok: [0], h: 'Dặn tóc mái chỉ cắt một chút' },
      { learn: ['pama', 'yeomsaek'] },
      { q: 'lp', w: 'pama' },
      { q: 'rp', w: 'yeomsaek' },
      { s: 'npc', ko: '파마나 염색도 해 드릴까요?', rom: 'pamana yeomsaekdo hae deurilkkayo?', vi: 'Có muốn uốn hay nhuộm luôn không ạ?' },
      { r: [['아니요, 오늘은 커트만 할게요.', 'aniyo, oneureun keoteuman halgeyo.', 'Không, hôm nay tôi chỉ cắt thôi.'], ['네, 염색이에요.', 'ne, yeomsaegieyo.', 'Vâng, là nhuộm.', 'Hãy nói hôm nay chỉ cắt'], 'joesong'], ok: [0], h: 'Nói hôm nay chỉ cắt thôi' },
      { s: 'npc', ko: '자, 다 됐어요. 거울을 보세요.', rom: 'ja, da dwaesseoyo. geoureul boseyo.', vi: 'Xong rồi. Bạn nhìn gương xem.' },
      { learn: ['geoul'] },
      { q: 'lp', w: 'geoul' },
      { gram: 'g_boyeo' },
      { s: 'npc', w: 's_siwonhae' },
      { r: ['s_maeume', ['마음에 들었어요?', 'maeume deureosseoyo?', 'Bạn ưng không?', 'Hãy nói bạn ưng'], ['거울이에요.', 'geourieyo.', 'Là cái gương.', 'Hãy nói bạn ưng kiểu tóc']], ok: [0], h: 'Nói bạn ưng kiểu tóc' },
      { s: 'npc', ko: '저는 어때요? 어제 염색했어요.', rom: 'jeoneun eottaeyo? eoje yeomsaekaesseoyo.', vi: 'Còn tôi thế nào? Hôm qua tôi mới nhuộm.' },
      { r: ['s_meosisseo', ['정말 멋있어 봐요!', 'jeongmal meosisseo bwayo!', '(sai)', '“Trông …” là 보여요, không phải 봐요'], ['정말 멋있었어요.', 'jeongmal meosisseosseoyo.', 'Đã ngầu thật.', 'Khen điều đang thấy: 멋있어 보여요']], ok: [0], h: 'Khen anh trông ngầu' },
      { q: 'build', w: 's_jjalgejalla', tiles: ['짧게', '잘라', '주세요'], extra: ['짧아'] },
      { q: 'mc', ins: 'Người này muốn làm gì?', ko: '머리가 너무 길어요. 그래서 짧게 자르고 싶어요. 염색은 안 하고 싶어요.', ch: ['Cắt tóc ngắn, không nhuộm', 'Nhuộm tóc', 'Để tóc dài', 'Uốn tóc'], a: 0, vi: '짧게 자르고 싶어요 = muốn cắt ngắn; 염색은 안 하고 싶어요 = không muốn nhuộm', pv: 'Tóc tôi dài quá. Vì vậy tôi muốn cắt ngắn. Tôi không muốn nhuộm.' },
      { q: 'mc', ins: 'Nghe: người nói khen gì?', audio: '와, 머리를 잘랐어요? 정말 시원해 보여요.', ch: ['Tóc mới cắt trông gọn gàng', 'Tóc dài trông đẹp', 'Màu nhuộm mới đẹp', 'Kiểu uốn đẹp'], a: 0, vi: '머리를 잘랐어요 + 시원해 보여요 = vừa cắt tóc, trông gọn gàng mát mẻ', pv: 'Ồ, bạn cắt tóc à? Trông gọn gàng mát mẻ thật.' },
      { q: 'type', w: 'geoul' },
      { q: 'dict', w: 'pama' },
      { s: 'npc', ko: '다음에 또 오세요. 짧은 머리가 정말 잘 어울려요.', rom: 'daeume tto oseyo. jjalbeun meoriga jeongmal jal eoullyeoyo.', vi: 'Lần sau lại đến nhé. Tóc ngắn hợp với bạn lắm.' },
      { r: [['감사합니다. 또 올게요!', 'gamsahamnida. tto olgeyo!', 'Cảm ơn anh. Tôi sẽ lại đến!'], ['네, 어울렸어요.', 'ne, eoullyeosseoyo.', 'Vâng, đã hợp.', 'Anh khen và mời quay lại, hãy cảm ơn'], 'joesong'], ok: [0], h: 'Cảm ơn và hứa sẽ quay lại' }
    ]
  }
});

Object.assign(GRAMMAR, {
  g_neunN: {
    r: 'campus', title: 'Động từ + 는 + N', mean: 'N mà (ai đó) đang làm / thường làm',
    rows: [['지금 사는 방', 'jigeum saneun bang', 'Căn phòng tôi đang ở bây giờ'], ['학교에 가는 버스', 'hakgyoe ganeun beoseu', 'Xe buýt đi đến trường'], ['제가 좋아하는 음식', 'jega joahaneun eumsik', 'Món ăn tôi thích'], ['도서관에서 공부하는 학생', 'doseogwaneseo gongbuhaneun haksaeng', 'Sinh viên học ở thư viện'], ['자주 듣는 노래', 'jaju deunneun norae', 'Bài hát tôi hay nghe']],
    text: 'Động từ đứng trước danh từ để nói rõ danh từ đó: bỏ 다 rồi thêm 는 (việc đang làm, thường làm), không cần nhìn phụ âm cuối: 가다 → 가는 버스, 먹다 → 먹는 음식. Gốc tận cùng ㄹ thì mất ㄹ: 살다 → 사는 방, 만들다 → 만드는 사람. Giống -는 것 đã học, chỉ thay 것 bằng một danh từ. Tính từ thì dùng -(으)ㄴ đã học: 좁은 방 (phòng chật).',
    drill: [
      { ins: 'Chọn từ đúng', ko: '저기 (  ) 사람이 우리 선생님이에요.', ch: ['웃는', '웃은', '웃고', '웃어'], a: 0, vi: 'Đang cười → 웃는', pv: 'Người đang (  ) đằng kia là cô giáo của chúng tôi.', chv: ['cười (đang cười)', 'đã cười', 'cười và', 'cười (dạng -어)'] },
      { ins: 'Từ gốc 살다 (sống): “ngôi nhà tôi đang sống”', ch: ['제가 사는 집', '제가 살는 집', '제가 살아 집', '제가 살고 집'], a: 0, vi: 'Gốc ㄹ mất ㄹ → 사는', chv: ['ngôi nhà tôi đang sống', 'sai: gốc ㄹ phải mất ㄹ', 'sai', 'sai'] }
    ]
  },
  g_getda: {
    r: 'campus', title: '-겠어요', mean: 'chắc là … (đoán)',
    rows: [['방이 밝겠어요', 'bangi balgesseoyo', 'Chắc phòng sáng lắm'], ['맛있겠어요', 'masitgesseoyo', 'Chắc là ngon lắm'], ['내일 비가 오겠어요', 'naeil biga ogesseoyo', 'Chắc mai trời mưa'], ['많이 피곤하겠어요', 'mani pigonhagesseoyo', 'Chắc bạn mệt lắm'], ['힘들었겠어요', 'himdeureotgesseoyo', 'Chắc (lúc đó) vất vả lắm']],
    text: 'Bỏ 다 rồi thêm 겠어요, không cần nhìn phụ âm cuối: 밝다 → 밝겠어요, 좋다 → 좋겠어요. Dùng khi đoán dựa vào điều mình thấy, nghe: thấy cửa sổ to → 방이 밝겠어요; thấy món ăn → 맛있겠어요. Hay dùng khi đồng cảm với người nghe: 많이 아프겠어요 (chắc đau lắm). Đoán chuyện đã qua: -았/었겠어요.',
    drill: [
      { ins: 'Bạn của bạn vừa chạy bộ hai tiếng. Bạn nói:', ch: ['많이 피곤하겠어요.', '많이 피곤했어요.', '많이 피곤할게요.', '많이 피곤하지 마세요.'], a: 0, vi: 'Đoán, đồng cảm → -겠어요', chv: ['Chắc bạn mệt lắm.', 'Tôi đã rất mệt.', 'sai: -ㄹ게요 là hứa', 'Đừng mệt.'] },
      { ins: 'Chọn từ đúng', ko: '와, 이 케이크 정말 (  ).', ch: ['맛있겠어요', '맛있을게요', '맛있어 주세요', '맛있지 마세요'], a: 0, vi: 'Nhìn thấy rồi đoán là ngon → 맛있겠어요', pv: 'Ồ, bánh này (  ) thật.', chv: ['chắc là ngon', 'sai', 'sai', 'sai'] }
    ]
  },
  g_ryeogo: {
    r: 'campus', title: '-(으)려고 해요', mean: 'định …, có ý định …',
    rows: [['새 휴대폰을 사려고 해요', 'sae hyudaeponeul saryeogo haeyo', 'Tôi định mua điện thoại mới'], ['주말에 이사하려고 해요', 'jumare isaharyeogo haeyo', 'Cuối tuần tôi định chuyển nhà'], ['책을 읽으려고 해요', 'chaegeul ilgeuryeogo haeyo', 'Tôi định đọc sách'], ['머리를 자르려고 해요', 'meorireul jareuryeogo haeyo', 'Tôi định đi cắt tóc'], ['뭐 하려고 해요?', 'mwo haryeogo haeyo?', 'Bạn định làm gì?']],
    text: 'Bỏ 다: không có phụ âm cuối hoặc tận cùng ㄹ thì thêm 려고 해요 (사다 → 사려고 해요, 만들다 → 만들려고 해요), có phụ âm cuối thì thêm 으려고 해요 (읽다 → 읽으려고 해요). Nói về dự định của mình, nghe chưa chắc chắn bằng -(으)ㄹ 거예요. Quá khứ -(으)려고 했어요 = đã định … (mà chưa làm).',
    drill: [
      { ins: 'Chọn từ đúng', ko: '방학에 제주도에 (  ) 해요.', ch: ['가려고', '가러', '가고', '가서'], a: 0, vi: 'Định đi → 가려고 해요', pv: 'Kỳ nghỉ tôi (  ) đi Jeju.', chv: ['định (đi)', 'đi để (làm gì)', 'đi và', 'đi rồi'] },
      { ins: 'Từ gốc 먹다 (ăn): “Tôi định ăn bibimbap”', ch: ['비빔밥을 먹으려고 해요.', '비빔밥을 먹려고 해요.', '비빔밥을 먹으러 해요.', '비빔밥을 먹으려고 있어요.'], a: 0, vi: '먹 có phụ âm cuối → 먹으려고 해요', chv: ['Tôi định ăn bibimbap.', 'sai: thiếu 으', 'sai: -(으)러 đi với 가요 / 와요', 'sai: phải là 해요'] }
    ]
  },
  g_nikka: {
    r: 'campus', title: '-(으)니까', mean: 'vì … nên (hãy) …',
    rows: [['지금 바쁘니까 나중에 연락할게요', 'jigeum bappeunikka najunge yeollakalgeyo', 'Giờ tôi bận nên lát nữa tôi sẽ liên lạc'], ['비가 오니까 우산을 가져가세요', 'biga onikka usaneul gajyeogaseyo', 'Trời mưa nên hãy mang ô đi'], ['도서관이니까 조용히 하세요', 'doseogwaninikka joyonghi haseyo', 'Đây là thư viện nên hãy giữ yên lặng'], ['날씨가 좋으니까 산책할까요?', 'nalssiga joeunikka sanchaekalkkayo?', 'Trời đẹp nên mình đi dạo nhé?'], ['배터리가 없으니까 충전해야 해요', 'baeteoriga eopseunikka chungjeonhaeya haeyo', 'Hết pin nên phải sạc']],
    text: 'Bỏ 다: không có phụ âm cuối thì thêm 니까 (바쁘다 → 바쁘니까), có phụ âm cuối thì thêm 으니까 (없다 → 없으니까). Gốc tận cùng ㄹ thì mất ㄹ rồi thêm 니까 (멀다 → 머니까). Danh từ: 이니까 / 니까. Khác -아/어서 đã học: sau -(으)니까 được nói câu nhờ, câu rủ (-(으)세요, -(으)ㄹ까요?); sau -아/어서 thì không.',
    drill: [
      { ins: 'Chọn câu đúng', ch: ['추우니까 창문을 닫으세요.', '추워서 창문을 닫으세요.', '추우니까 창문을 닫았으세요.', '춥니까 창문을 닫으세요.'], a: 0, vi: 'Câu nhờ phía sau → -(으)니까; 춥다 gốc ㅂ → 추우니까', chv: ['Lạnh nên hãy đóng cửa sổ.', 'sai: -아/어서 không đi với câu nhờ', 'sai', 'sai: 춥다 → 추우니까'] },
      { ins: 'Chọn từ đúng', ko: '시간이 (  ) 택시를 탈까요?', ch: ['없으니까', '없니까', '없어서니까', '없고'], a: 0, vi: '없 có phụ âm cuối → 없으니까', pv: '(  ) thời gian nên mình đi taxi nhé?', chv: ['không có (nên)', 'sai: thiếu 으', 'sai', 'không có và'] }
    ]
  },
  g_dongan: {
    r: 'campus', title: 'N + 동안', mean: 'trong (một quãng thời gian)',
    rows: [['일주일 동안 빌릴 수 있어요', 'iljuil dongan billil su isseoyo', 'Được mượn trong một tuần'], ['며칠 동안 빌릴 수 있어요?', 'myeochil dongan billil su isseoyo?', 'Mượn được trong mấy ngày?'], ['두 시간 동안 공부했어요', 'du sigan dongan gongbuhaesseoyo', 'Tôi đã học trong hai tiếng'], ['방학 동안 고향에 있었어요', 'banghak dongan gohyange isseosseoyo', 'Trong kỳ nghỉ tôi ở quê'], ['삼 년 동안 한국에서 살았어요', 'sam nyeon dongan hangugeseo sarasseoyo', 'Tôi đã sống ở Hàn Quốc ba năm']],
    text: 'Đặt 동안 sau danh từ chỉ thời gian: 일주일 동안 (trong một tuần), 방학 동안 (trong kỳ nghỉ). Giờ đếm bằng số thuần Hàn (두 시간), ngày, tháng, năm dùng số Hán-Hàn (삼 일, 이 년). Hỏi bao lâu: 얼마 동안? / 며칠 동안? Khác 에 đã học: 에 chỉ một thời điểm (세 시에), 동안 chỉ cả một quãng.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '저는 매일 한 시간 (  ) 운동해요.', ch: ['동안', '에', '부터', '보다'], a: 0, vi: 'Trong một tiếng → 한 시간 동안', pv: 'Mỗi ngày tôi tập thể dục (  ) một tiếng.', chv: ['trong (cả quãng)', 'vào lúc', 'từ', 'hơn'] },
      { ins: '“Tôi đã ở Seoul trong ba ngày” nói thế nào?', ch: ['삼 일 동안 서울에 있었어요.', '삼 일에 서울에 있었어요.', '세 일 동안 서울에 있었어요.', '삼 일 동안에서 서울에 있었어요.'], a: 0, vi: 'Ngày dùng số Hán-Hàn: 삼 일; quãng thời gian + 동안', chv: ['Tôi đã ở Seoul trong ba ngày.', 'Ngày mùng ba tôi đã ở Seoul.', 'sai: ngày dùng số Hán-Hàn', 'sai'] }
    ]
  },
  g_jeok: {
    r: 'campus', title: '-(으)ㄴ 적이 있어요 / 없어요', mean: 'đã từng … / chưa từng …',
    rows: [['한국 소설을 읽은 적이 있어요', 'hanguk soseoreul ilgeun jeogi isseoyo', 'Tôi đã từng đọc tiểu thuyết Hàn Quốc'], ['읽은 적이 없어요', 'ilgeun jeogi eopseoyo', 'Tôi chưa từng đọc'], ['제주도에 간 적이 있어요?', 'jejudoe gan jeogi isseoyo?', 'Bạn đã từng đến Jeju chưa?'], ['김치를 만든 적이 있어요', 'gimchireul mandeun jeogi isseoyo', 'Tôi đã từng làm kimchi'], ['한복을 입어 본 적이 있어요', 'hanbogeul ibeo bon jeogi isseoyo', 'Tôi đã từng mặc thử hanbok']],
    text: 'Bỏ 다: không có phụ âm cuối thì thêm ㄴ 적이 있어요 (가다 → 간 적이 있어요), có phụ âm cuối thì thêm 은 적이 있어요 (읽다 → 읽은 적이 있어요). Gốc tận cùng ㄹ thì mất ㄹ rồi thêm ㄴ (만들다 → 만든 적). Chưa từng: đổi 있어요 thành 없어요. Hay ghép với -아/어 보다 đã học: 가 본 적이 있어요 (đã từng đi thử).',
    drill: [
      { ins: 'Chọn từ đúng', ko: '저는 비행기를 (  ) 적이 없어요.', ch: ['탄', '타는', '탈', '타고'], a: 0, vi: 'Kinh nghiệm → -(으)ㄴ 적: 타다 → 탄', pv: 'Tôi chưa từng (  ) máy bay.', chv: ['đi (đã đi)', 'đang đi', 'sẽ đi', 'đi và'] },
      { ins: '“Bạn đã từng ăn naengmyeon chưa?” nói thế nào?', ch: ['냉면을 먹은 적이 있어요?', '냉면을 먹는 적이 있어요?', '냉면을 먹을 적이 있어요?', '냉면을 먹은 적을 있어요?'], a: 0, vi: '먹 có phụ âm cuối → 먹은 적이 있어요', chv: ['Bạn đã từng ăn naengmyeon chưa?', 'sai', 'sai', 'sai: 적이 있어요'] }
    ]
  },
  g_ge: {
    r: 'campus', title: 'Tính từ + 게', mean: '(làm) một cách …',
    rows: [['짧게 잘라 주세요', 'jjalge jalla juseyo', 'Cắt ngắn giúp tôi'], ['길게 해 주세요', 'gilge hae juseyo', 'Để dài giúp tôi'], ['예쁘게 해 주세요', 'yeppeuge hae juseyo', 'Làm đẹp giúp tôi'], ['맛있게 드세요', 'masitge deuseyo', 'Chúc ăn ngon'], ['재미있게 놀았어요', 'jaemiitge norasseoyo', 'Tôi đã chơi rất vui']],
    text: 'Bỏ 다 của tính từ rồi thêm 게, không cần nhìn phụ âm cuối: 짧다 → 짧게, 예쁘다 → 예쁘게. Từ này đứng trước động từ để nói làm việc đó thế nào: 짧게 잘라요 (cắt ngắn). Câu chúc quen thuộc: 맛있게 드세요 (ăn ngon nhé), 재미있게 보세요 (xem vui nhé). Một số trạng từ có sẵn, không cần 게: 많이 (nhiều), 빨리 (nhanh), 잘 (giỏi, tốt).',
    drill: [
      { ins: 'Chọn từ đúng', ko: '여름에는 머리를 (  ) 잘라요. 너무 더워요.', ch: ['짧게', '짧아', '짧은', '짧고'], a: 0, vi: 'Cắt ngắn → 짧게', pv: 'Mùa hè tôi cắt tóc (  ). Nóng quá.', chv: ['ngắn (trạng từ)', 'ngắn (dạng -아)', 'ngắn (trước danh từ)', 'ngắn và'] },
      { ins: 'Nói với khách trước bữa ăn: “Chúc quý khách ăn ngon”', ch: ['맛있게 드세요.', '맛있어 드세요.', '맛있는 드세요.', '맛있고 드세요.'], a: 0, vi: '맛있다 → 맛있게 + 드세요', chv: ['Chúc quý khách ăn ngon.', 'sai', 'sai', 'sai'] }
    ]
  },
  g_boyeo: {
    r: 'campus', title: 'Tính từ + 아/어 보여요', mean: 'trông có vẻ …',
    rows: [['시원해 보여요', 'siwonhae boyeoyo', 'Trông gọn gàng, mát mẻ'], ['멋있어 보여요', 'meosisseo boyeoyo', 'Trông ngầu, trông đẹp'], ['피곤해 보여요', 'pigonhae boyeoyo', 'Trông có vẻ mệt'], ['맛있어 보여요', 'masisseo boyeoyo', 'Trông ngon'], ['어려 보여요', 'eoryeo boyeoyo', 'Trông trẻ (trẻ hơn tuổi)']],
    text: 'Tính từ đổi như -아/어요, bỏ 요 rồi thêm 보여요: 시원하다 → 시원해요 → 시원해 보여요, 멋있다 → 멋있어 보여요. Nói về điều mắt mình thấy. Gần nghĩa với -겠어요 vừa học: 맛있어 보여요 = trông ngon, 맛있겠어요 = chắc ngon; cả hai đều hay dùng. Hỏi: 어때 보여요? (trông thế nào?).',
    drill: [
      { ins: 'Bạn của bạn ngáp liên tục. Bạn nói:', ch: ['피곤해 보여요.', '피곤해 봐요.', '피곤하고 보여요.', '피곤했어요.'], a: 0, vi: 'Trông có vẻ mệt → 피곤해 보여요', chv: ['Trông bạn có vẻ mệt.', 'sai: “trông” là 보여요', 'sai', 'Tôi đã mệt.'] },
      { ins: 'Chọn từ đúng', ko: '새 옷이에요? 정말 (  ).', ch: ['예뻐 보여요', '예쁘 보여요', '예뻐 봐요', '예쁘고 보여요'], a: 0, vi: '예쁘다 → 예뻐요 → 예뻐 보여요', pv: 'Áo mới à? (  ) thật đấy.', chv: ['trông đẹp', 'sai', 'sai: “trông” là 보여요', 'sai'] }
    ]
  }
});

TESTS.campus = [
  { sec: 'nghe', audio: '월세가 얼마예요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['오십만 원이에요.', '원룸이에요.', '네, 있어요.', '학교에서 가까워요.'], a: 0, vi: 'Hỏi 얼마 → trả lời số tiền.', pv: 'Tiền thuê một tháng bao nhiêu?', chv: ['500.000 won.', 'Là phòng một gian.', 'Vâng, có.', 'Gần trường.'] },
  { sec: 'nghe', audio: '며칠 동안 빌릴 수 있어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['일주일 동안 빌릴 수 있어요.', '도서관이에요.', '네, 빌렸어요.', '책이 세 권 있어요.'], a: 0, vi: 'Hỏi 며칠 동안 → trả lời một quãng thời gian.', pv: 'Mượn được trong mấy ngày?', chv: ['Được mượn trong một tuần.', 'Là thư viện.', 'Vâng, đã mượn.', 'Có ba cuốn sách.'] },
  { sec: 'nghe', audio: '한국 소설을 읽은 적이 있어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['네, 읽은 적이 있어요.', '소설이에요.', '네, 읽을게요.', '아니요, 소설이 없어요.'], a: 0, vi: 'Hỏi -(으)ㄴ 적이 있어요? → trả lời đã từng / chưa từng.', pv: 'Bạn đã từng đọc tiểu thuyết Hàn Quốc chưa?', chv: ['Vâng, tôi đã từng đọc.', 'Là tiểu thuyết.', 'Vâng, tôi sẽ đọc.', 'Không, tôi không có tiểu thuyết.'] },
  { sec: 'nghe', audio: '어떻게 잘라 드릴까요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['짧게 잘라 주세요.', '미용실이에요.', '네, 잘랐어요.', '짧아요?'], a: 0, vi: 'Hỏi 어떻게 → nói muốn cắt thế nào.', pv: 'Bạn muốn cắt thế nào ạ?', chv: ['Cắt ngắn giúp tôi.', 'Là tiệm làm tóc.', 'Vâng, đã cắt.', 'Ngắn à?'] },
  { sec: 'nghe', audio: '주말에 뭐 하려고 해요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['이사하려고 해요.', '주말이에요.', '네, 해요.', '이사했어요?'], a: 0, vi: 'Hỏi dự định → trả lời bằng -(으)려고 해요.', pv: 'Cuối tuần bạn định làm gì?', chv: ['Tôi định chuyển nhà.', 'Là cuối tuần.', 'Vâng, tôi làm.', 'Bạn đã chuyển nhà à?'] },
  { sec: 'nghe', audio: '지금 수업 중이니까 전화를 받을 수 없어요. 문자를 보내 주세요.', ins: 'Người này muốn bạn làm gì?', ch: ['Gửi tin nhắn', 'Gọi lại ngay', 'Đến gặp trực tiếp', 'Đợi ở thư viện'], a: 0, vi: '문자를 보내 주세요 = hãy gửi tin nhắn', pv: 'Giờ tôi đang trong giờ học nên không nghe máy được. Hãy gửi tin nhắn cho tôi.' },
  { sec: 'đọc', ko: '원룸 있어요!\n월세: 50만 원\n보증금: 500만 원\n학교까지 걸어서 5분', ins: 'Câu nào đúng?', ch: ['Đi bộ đến trường 5 phút', 'Tiền thuê tháng 5.000.000 won', 'Tiền cọc 500.000 won', 'Phòng ở xa trường'], a: 0, vi: '학교까지 걸어서 5분 = đi bộ đến trường 5 phút.', pv: 'Có phòng trọ một gian! Tiền thuê tháng: 500.000 won. Tiền cọc: 5.000.000 won. Đi bộ đến trường 5 phút.' },
  { sec: 'đọc', ko: '가: 방이 어때요?\n나: 창문이 커서 아주 (    ).', ins: 'Chọn từ điền vào chỗ trống.', ch: ['밝아요', '어두워요', '좁아요', '더러워요'], a: 0, vi: 'Cửa sổ to → phòng sáng.', pv: 'A: Phòng thế nào?  B: Cửa sổ to nên rất (  ).', chv: ['sáng', 'tối', 'chật', 'bẩn'] },
  { sec: 'đọc', ko: '도서관 안내\n책은 2주 동안 빌릴 수 있어요. 도서관 안에서는 조용히 하세요. 음식을 먹지 마세요.', ins: 'Câu nào KHÔNG đúng?', ch: ['Được ăn trong thư viện', 'Mượn sách được 2 tuần', 'Phải giữ yên lặng', 'Không được ăn trong thư viện'], a: 0, vi: '음식을 먹지 마세요 = đừng ăn → câu “được ăn” là sai.', pv: 'Hướng dẫn thư viện. Sách được mượn trong 2 tuần. Trong thư viện hãy giữ yên lặng. Đừng ăn đồ ăn.' },
  { sec: 'đọc', ko: '가: 머리를 잘랐어요?\n나: 네, 어제 잘랐어요.\n가: 정말 시원해 (    ).', ins: 'Chọn từ điền vào chỗ trống.', ch: ['보여요', '봐요', '보세요', '봤어요'], a: 0, vi: 'Trông … → -아/어 보여요.', pv: 'A: Bạn cắt tóc à?  B: Vâng, hôm qua tôi cắt.  A: Trông gọn gàng (  ) thật.', chv: ['trông (có vẻ)', 'xem', 'hãy xem', 'đã xem'] }
];

Object.assign(NPCS, {
  jang: { name: 'Chú Jang', ko: '부동산 사장님 장', topic: 'room' },
  yuri: { name: 'Chị Yuri', ko: '휴대폰 가게 직원 유리', topic: 'phone' },
  song: { name: 'Cô Song', ko: '사서 송미경', topic: 'library' },
  ryu: { name: 'Anh Ryu', ko: '미용사 류준', topic: 'salon' },
  gyosu: { name: 'Giáo sư Lee', ko: '이 교수님', topic: 'test' }
});

QUEST.done_jeju = { text: 'Bay về Seoul, đến phố đại học Sinchon', npc: null };
Object.assign(QUEST, {
  room: { text: 'Tìm phòng trọ ở văn phòng nhà đất của chú Jang', npc: 'jang' },
  phone: { text: 'Ghé cửa hàng điện thoại của chị Yuri', npc: 'yuri' },
  library: { text: 'Mượn sách ở thư viện với cô Song', npc: 'song' },
  salon: { text: 'Cắt tóc ở tiệm của anh Ryu', npc: 'ryu' },
  test_campus: { text: 'Thi thử với giáo sư Lee trên bãi cỏ', npc: 'gyosu' },
  done_campus: { text: 'Bạn đã học xong TOPIK 1! TOPIK 2 sẽ mở ở bản sau. Ôn từ và ngữ pháp trong Sổ từ nhé', npc: null }
});

TEST_INTRO.campus = [
  { s: 'npc', ko: '반가워요. 저는 이 대학교 한국어 교수예요.', rom: 'bangawoyo. jeoneun i daehakgyo hangugeo gyosuyeyo.', vi: 'Chào em. Tôi là giáo sư tiếng Hàn của trường đại học này.' },
  { s: 'npc', ko: '이 시험은 토픽 1의 마지막 연습이에요. 화이팅!', rom: 'i siheomeun topik irui majimak yeonseubieyo. hwaiting!', vi: 'Đây là bài luyện cuối cùng của TOPIK 1. Cố lên! 6 câu nghe, 4 câu đọc, giống đề TOPIK I.' }
];
