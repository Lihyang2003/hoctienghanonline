// Hàn Du Ký — Vùng 2: Chợ Hoa Anh Đào (TOPIK 1). Thêm vào W, TOPICS, NPCS, QUEST, TESTS của data.js
REGIONS.market = { n: 2, name: 'Chợ Hoa Anh Đào', ko: '벚꽃 시장', short: 'Chợ', topics: ['num', 'food', 'shop', 'order'], test: 'choi', explore: 'market', spawn: [190, 600] };
REGION_ORDER.push('market');
Object.assign(TOPIC_NAME, { num: 'Số và tiền', food: 'Đồ ăn', shop: 'Mua sắm', order: 'Gọi món', market: 'Khám phá chợ' });
Object.assign(TOPIC_KO, { num: '숫자', food: '음식', shop: '쇼핑', order: '주문', market: '시장' });

Object.assign(W, {
  // ── Số và tiền ──
  n1: { ko: '일', rom: 'il', vi: 'Một (1)', t: 'num' },
  n2: { ko: '이', rom: 'i', vi: 'Hai (2)', t: 'num' },
  n3: { ko: '삼', rom: 'sam', vi: 'Ba (3)', t: 'num' },
  n4: { ko: '사', rom: 'sa', vi: 'Bốn (4)', t: 'num' },
  n5: { ko: '오', rom: 'o', vi: 'Năm (5)', t: 'num' },
  n6: { ko: '육', rom: 'yuk', vi: 'Sáu (6)', t: 'num' },
  n7: { ko: '칠', rom: 'chil', vi: 'Bảy (7)', t: 'num' },
  n8: { ko: '팔', rom: 'pal', vi: 'Tám (8)', t: 'num' },
  n9: { ko: '구', rom: 'gu', vi: 'Chín (9)', t: 'num' },
  n10: { ko: '십', rom: 'sip', vi: 'Mười (10)', t: 'num' },
  n100: { ko: '백', rom: 'baek', vi: 'Một trăm (100)', t: 'num' },
  n1000: { ko: '천', rom: 'cheon', vi: 'Một nghìn (1.000)', t: 'num' },
  n10000: { ko: '만', rom: 'man', vi: 'Mười nghìn (10.000)', t: 'num' },
  won: { ko: '원', rom: 'won', vi: 'Won (tiền Hàn)', t: 'num', ic: 'i:coin' },
  don: { ko: '돈', rom: 'don', vi: 'Tiền', t: 'num', ic: 'i:money' },
  eolma: { ko: '얼마', rom: 'eolma', vi: 'Bao nhiêu (tiền)', t: 'num' },
  s_eolma: { ko: '이거 얼마예요?', rom: 'igeo eolmayeyo?', vi: 'Cái này bao nhiêu tiền?', t: 'num' },
  s_1000: { ko: '천 원이에요.', rom: 'cheon wonieyo.', vi: 'Một nghìn won.', t: 'num' },
  s_yeogi: { ko: '여기 있어요.', rom: 'yeogi isseoyo.', vi: 'Đây ạ (khi đưa tiền, đưa đồ).', t: 'num' },

  // ── Đồ ăn ──
  gwail: { ko: '과일', rom: 'gwail', vi: 'Hoa quả', t: 'food', ic: 'i:fruit' },
  sagwa: { ko: '사과', rom: 'sagwa', vi: 'Quả táo', t: 'food', ic: 'i:apple' },
  banana: { ko: '바나나', rom: 'banana', vi: 'Quả chuối', t: 'food', ic: 'i:banana' },
  ttalgi: { ko: '딸기', rom: 'ttalgi', vi: 'Dâu tây', t: 'food', ic: 'i:strawberry' },
  subak: { ko: '수박', rom: 'subak', vi: 'Dưa hấu', t: 'food', ic: 'i:watermelon' },
  gyul: { ko: '귤', rom: 'gyul', vi: 'Quả quýt', t: 'food', ic: 'i:tangerine' },
  podo: { ko: '포도', rom: 'podo', vi: 'Nho', t: 'food', ic: 'i:grapes' },
  ppang: { ko: '빵', rom: 'ppang', vi: 'Bánh mì', t: 'food', ic: 'i:bread' },
  uyu: { ko: '우유', rom: 'uyu', vi: 'Sữa', t: 'food', ic: 'i:milk' },
  mul: { ko: '물', rom: 'mul', vi: 'Nước', t: 'food', ic: 'i:water' },
  bap: { ko: '밥', rom: 'bap', vi: 'Cơm', t: 'food', ic: 'i:rice' },
  gogi: { ko: '고기', rom: 'gogi', vi: 'Thịt', t: 'food', ic: 'i:meat' },
  kimchi: { ko: '김치', rom: 'gimchi', vi: 'Kim chi', t: 'food', ic: 'i:kimchi' },
  joa: { ko: '좋아해요', rom: 'joahaeyo', vi: 'Thích', t: 'food' },
  mas: { ko: '맛있어요', rom: 'masisseoyo', vi: 'Ngon', t: 'food' },
  s_joaq: { ko: '뭐 좋아해요?', rom: 'mwo joahaeyo?', vi: 'Bạn thích gì?', t: 'food' },
  s_sagwa: { ko: '사과를 좋아해요.', rom: 'sagwareul joahaeyo.', vi: 'Tôi thích táo.', t: 'food' },
  s_ttalgido: { ko: '딸기도 좋아해요.', rom: 'ttalgido joahaeyo.', vi: 'Tôi cũng thích dâu tây.', t: 'food' },
  s_mas: { ko: '정말 맛있어요!', rom: 'jeongmal masisseoyo!', vi: 'Ngon thật đấy!', t: 'food' },

  // ── Mua sắm ──
  ot: { ko: '옷', rom: 'ot', vi: 'Quần áo', t: 'shop', ic: 'i:shirt' },
  moja: { ko: '모자', rom: 'moja', vi: 'Cái mũ', t: 'shop', ic: 'i:hat' },
  sinbal: { ko: '신발', rom: 'sinbal', vi: 'Giày dép', t: 'shop', ic: 'i:shoes' },
  gabang: { ko: '가방', rom: 'gabang', vi: 'Cái túi, cặp', t: 'shop', ic: 'i:bag' },
  chima: { ko: '치마', rom: 'chima', vi: 'Váy', t: 'shop', ic: 'i:skirt' },
  baji: { ko: '바지', rom: 'baji', vi: 'Quần', t: 'shop', ic: 'i:pants' },
  igeo: { ko: '이거', rom: 'igeo', vi: 'Cái này', t: 'shop' },
  geugeo: { ko: '그거', rom: 'geugeo', vi: 'Cái đó', t: 'shop' },
  jeogeo: { ko: '저거', rom: 'jeogeo', vi: 'Cái kia', t: 'shop' },
  bissayo: { ko: '비싸요', rom: 'bissayo', vi: 'Đắt', t: 'shop' },
  ssayo: { ko: '싸요', rom: 'ssayo', vi: 'Rẻ', t: 'shop' },
  yeppeoyo: { ko: '예뻐요', rom: 'yeppeoyo', vi: 'Đẹp', t: 'shop' },
  juseyo: { ko: '주세요', rom: 'juseyo', vi: 'Cho tôi (xin đưa)', t: 'shop' },
  s_kkakka: { ko: '좀 깎아 주세요.', rom: 'jom kkakka juseyo.', vi: 'Bớt cho tôi một chút.', t: 'shop' },
  s_igeojuseyo: { ko: '이거 주세요.', rom: 'igeo juseyo.', vi: 'Cho tôi cái này.', t: 'shop' },

  // ── Gọi món ──
  sikdang: { ko: '식당', rom: 'sikdang', vi: 'Quán ăn, nhà hàng', t: 'order', ic: 'i:restaurant' },
  menyu: { ko: '메뉴', rom: 'menyu', vi: 'Thực đơn', t: 'order', ic: 'i:menu' },
  tteokbokki: { ko: '떡볶이', rom: 'tteokbokki', vi: 'Bánh gạo cay', t: 'order', ic: 'i:tteokbokki' },
  gimbap: { ko: '김밥', rom: 'gimbap', vi: 'Cơm cuộn', t: 'order', ic: 'i:gimbap' },
  ramyeon: { ko: '라면', rom: 'ramyeon', vi: 'Mì gói', t: 'order', ic: 'i:ramyeon' },
  bibimbap: { ko: '비빔밥', rom: 'bibimbap', vi: 'Cơm trộn', t: 'order', ic: 'i:bibimbap' },
  hana: { ko: '하나', rom: 'hana', vi: 'Một (đếm đồ vật)', t: 'order' },
  dul: { ko: '둘', rom: 'dul', vi: 'Hai (đếm đồ vật)', t: 'order' },
  set: { ko: '셋', rom: 'set', vi: 'Ba (đếm đồ vật)', t: 'order' },
  maewoyo: { ko: '매워요', rom: 'maewoyo', vi: 'Cay', t: 'order' },
  yeogiyo: { ko: '여기요!', rom: 'yeogiyo!', vi: 'Cho tôi gọi! (gọi người phục vụ)', t: 'order' },
  s_mwo: { ko: '뭐 드릴까요?', rom: 'mwo deurilkkayo?', vi: 'Quý khách dùng gì ạ?', t: 'order' },
  s_gimbap1: { ko: '김밥 하나 주세요.', rom: 'gimbap hana juseyo.', vi: 'Cho tôi một cơm cuộn.', t: 'order' },
  s_hago: { ko: '떡볶이하고 라면 주세요.', rom: 'tteokbokkihago ramyeon juseyo.', vi: 'Cho tôi bánh gạo cay và mì.', t: 'order' },
  s_masitge: { ko: '맛있게 드세요.', rom: 'masitge deuseyo.', vi: 'Chúc ngon miệng.', t: 'order' },
  s_jalmeok: { ko: '잘 먹겠습니다.', rom: 'jal meokgetseumnida.', vi: 'Tôi xin phép ăn ạ (nói trước khi ăn).', t: 'order' },

  // ── Khám phá chợ ──
  k_ipgu: { ko: '입구', rom: 'ipgu', vi: 'Lối vào', t: 'market' },
  k_pyeon: { ko: '편의점', rom: 'pyeonuijeom', vi: 'Cửa hàng tiện lợi', t: 'market' },
  k_ppangjip: { ko: '빵집', rom: 'ppangjip', vi: 'Tiệm bánh', t: 'market' },
  k_yakguk: { ko: '약국', rom: 'yakguk', vi: 'Hiệu thuốc', t: 'market' },
  k_eunhaeng: { ko: '은행', rom: 'eunhaeng', vi: 'Ngân hàng', t: 'market' },
  k_kkotjip: { ko: '꽃집', rom: 'kkotjip', vi: 'Tiệm hoa', t: 'market' },
  k_chaeso: { ko: '채소', rom: 'chaeso', vi: 'Rau', t: 'market' },
  k_saengseon: { ko: '생선', rom: 'saengseon', vi: 'Cá (để ăn)', t: 'market' },
  k_hotteok: { ko: '호떡', rom: 'hotteok', vi: 'Bánh hotteok (bánh rán nhân đường)', t: 'market' },
  k_dari: { ko: '다리', rom: 'dari', vi: 'Cây cầu', t: 'market' },
  k_deung: { ko: '등', rom: 'deung', vi: 'Đèn lồng', t: 'market' },
  k_ganggaji: { ko: '강아지', rom: 'gangaji', vi: 'Con chó con', t: 'market' }
});

Object.assign(TOPICS, {
  num: {
    npc: 'tteok',
    steps: [
      { s: 'npc', ko: '어서 오세요! 떡 사세요!', rom: 'eoseo oseyo! tteok saseyo!', vi: 'Mời vào! Mua bánh gạo đi cháu!' },
      { r: [['안녕하세요!', 'annyeonghaseyo!', 'Xin chào!'], 'gaseyo', 'joesong'], ok: [0], h: 'Chào ông' },
      { s: 'npc', ko: '처음 왔어요? 시장에서는 숫자를 알아야 해요.', rom: 'cheoeum wasseoyo? sijangeseoneun sutjareul araya haeyo.', vi: 'Cháu mới đến à? Đi chợ thì phải biết số đấy.' },
      { learn: ['n1', 'n2', 'n3', 'n4', 'n5'] },
      { q: 'lk', w: 'n3' },
      { q: 'lv', w: 'n5' },
      { learn: ['n6', 'n7', 'n8', 'n9', 'n10'] },
      { gram: 'g_num' },
      { q: 'lv', w: 'n8' },
      { q: 'vk', w: 'n10' },
      { q: 'type', w: 'n3' },
      { s: 'npc', w: 's_1000' },
      { learn: ['n100', 'n1000', 'n10000', 'won', 'don'] },
      { gram: 'g_money' },
      { q: 'lv', w: 'n1000', pool: ['n100', 'n10000', 'n10'] },
      { q: 'mc', ins: 'Nghe và chọn giá đúng', audio: '오천 원이에요.', ch: ['5.000 won', '500 won', '50.000 won', '5 won'], a: 0, vi: '오천 = 5 × 1.000 = 5.000', pv: 'Năm nghìn won.' },
      { learn: ['eolma', 's_eolma'] },
      { q: 'mc', ins: 'Bạn muốn hỏi giá cái bánh. Bạn nói gì?', ch: ['이거 얼마예요?', '이거 뭐예요?', '이름이 뭐예요?', '어디예요?'], a: 0, vi: '얼마 = bao nhiêu (tiền)', chv: ['Cái này bao nhiêu tiền?', 'Cái này là gì?', 'Tên là gì?', 'Ở đâu?'] },
      { q: 'build', w: 's_eolma', tiles: ['이거', '얼마예요?'], extra: ['뭐예요?'] },
      { q: 'dict', w: 'n1000' },
      { s: 'npc', ko: '자, 떡 하나 드세요. 이천 원이에요.', rom: 'ja, tteok hana deuseyo. icheon wonieyo.', vi: 'Nào, ăn thử một cái. Hai nghìn won.' },
      { r: ['s_yeogi', ['이천 원이 없어요.', 'icheon woni eopseoyo.', 'Tôi không có 2.000 won.', 'Bạn có tiền mà, đưa tiền cho ông đi'], 'gaseyo'], ok: [0], h: 'Đưa tiền cho ông' },
      { s: 'npc', ko: '감사합니다! 또 오세요!', rom: 'gamsahamnida! tto oseyo!', vi: 'Cảm ơn cháu! Lần sau lại đến nhé!' }
    ]
  },

  food: {
    npc: 'fruit',
    steps: [
      { s: 'npc', ko: '어서 오세요! 과일이 싸요!', rom: 'eoseo oseyo! gwairi ssayo!', vi: 'Mời vào! Hoa quả rẻ lắm!' },
      { r: [['안녕하세요!', 'annyeonghaseyo!', 'Xin chào!'], 'gyeseyo', 'aniyo'], ok: [0], h: 'Chào cô' },
      { s: 'npc', w: 's_joaq' },
      { r: ['s_sagwa', ['사과예요.', 'sagwayeyo.', 'Là quả táo.', 'Cô hỏi bạn thích gì, hãy nói "thích"'], ['사과가 없어요.', 'sagwaga eopseoyo.', 'Không có táo.']], ok: [0], h: 'Nói bạn thích táo' },
      { s: 'npc', ko: '사과 좋아해요? 저도 좋아해요!', rom: 'sagwa joahaeyo? jeodo joahaeyo!', vi: 'Cháu thích táo à? Cô cũng thích!' },
      { learn: ['gwail', 'sagwa', 'banana', 'ttalgi', 'subak'] },
      { q: 'lp', w: 'sagwa' },
      { q: 'lp', w: 'ttalgi' },
      { q: 'rp', w: 'subak' },
      { q: 'lv', w: 'gwail' },
      { learn: ['gyul', 'podo', 'ppang', 'uyu', 'mul'] },
      { q: 'lp', w: 'podo' },
      { q: 'rp', w: 'uyu' },
      { q: 'lk', w: 'mul' },
      { learn: ['bap', 'gogi', 'kimchi', 'joa', 'mas'] },
      { q: 'rp', w: 'kimchi' },
      { gram: 'g_eul' },
      { q: 'build', w: 's_sagwa', tiles: ['사과를', '좋아해요'], extra: ['사과가'] },
      { gram: 'g_do', learnIds: ['s_ttalgido'] },
      { q: 'rv', w: 's_ttalgido' },
      { q: 'type', w: 'ppang' },
      { q: 'dict', w: 'uyu' },
      { q: 'mc', ins: 'Người này KHÔNG thích gì?', ko: '저는 사과를 좋아해요. 딸기도 좋아해요. 김치는 안 좋아해요.', ch: ['김치', '사과', '딸기', '과일'], a: 0, vi: '김치는 안 좋아해요 = Không thích kim chi (안 = không)', pv: 'Tôi thích táo. Tôi cũng thích dâu tây. Tôi không thích kim chi.' },
      { s: 'npc', ko: '이 딸기 드셔 보세요.', rom: 'i ttalgi deusyeo boseyo.', vi: 'Cháu ăn thử dâu này đi.' },
      { r: ['s_mas', ['맛없어요.', 'maseopseoyo.', 'Không ngon.', 'Nói vậy hơi bất lịch sự đấy'], 'joesong'], ok: [0], h: 'Khen dâu ngon' },
      { s: 'npc', ko: '하하, 감사합니다!', rom: 'haha, gamsahamnida!', vi: 'Haha, cảm ơn cháu!' }
    ]
  },

  shop: {
    npc: 'soyeon',
    steps: [
      { s: 'npc', ko: '어서 오세요! 구경하세요!', rom: 'eoseo oseyo! gugyeonghaseyo!', vi: 'Mời vào! Cứ xem thoải mái nhé!' },
      { r: [['안녕하세요!', 'annyeonghaseyo!', 'Xin chào!'], 'gaseyo', 'gamsa'], ok: [0], h: 'Chào chị' },
      { learn: ['ot', 'moja', 'sinbal', 'gabang', 'chima', 'baji'] },
      { q: 'lp', w: 'moja' },
      { q: 'lp', w: 'sinbal' },
      { q: 'rp', w: 'gabang' },
      { q: 'lk', w: 'chima' },
      { q: 'rp', w: 'baji' },
      { learn: ['igeo', 'geugeo', 'jeogeo'] },
      { gram: 'g_igeo' },
      { s: 'npc', ko: '이 모자 어때요? 예뻐요!', rom: 'i moja eottaeyo? yeppeoyo!', vi: 'Cái mũ này thế nào? Đẹp lắm!', pic: 'hat' },
      { r: ['s_eolma', ['모자예요?', 'mojayeyo?', 'Là cái mũ à?', 'Hãy hỏi giá'], 'gamsa'], ok: [0], h: 'Hỏi giá cái mũ' },
      { s: 'npc', ko: '삼만 원이에요.', rom: 'samman wonieyo.', vi: 'Ba mươi nghìn won.' },
      { learn: ['bissayo', 'ssayo', 'yeppeoyo', 's_kkakka'] },
      { gram: 'g_ayo' },
      { r: [['너무 비싸요! 좀 깎아 주세요.', 'neomu bissayo! jom kkakka juseyo.', 'Đắt quá! Bớt cho em chút đi.'], ['너무 싸요!', 'neomu ssayo!', 'Rẻ quá!', '30.000 won cho một cái mũ là đắt đấy'], 'gwaenchana'], ok: [0], h: 'Chê đắt và xin bớt' },
      { s: 'npc', ko: '음… 그럼 이만 오천 원! 됐어요?', rom: 'eum… geureom iman ocheon won! dwaesseoyo?', vi: 'Ừm… vậy 25.000 won! Được chưa?' },
      { learn: ['juseyo'] },
      { gram: 'g_juseyo' },
      { r: ['s_igeojuseyo', ['이거 있어요.', 'igeo isseoyo.', 'Có cái này.', 'Hãy nói "cho tôi"'], 'aniyo'], ok: [0], h: 'Đồng ý mua cái mũ' },
      { q: 'mc', ins: 'Nghe lại: cuối cùng cái mũ giá bao nhiêu?', audio: '이만 오천 원이에요.', ch: ['25.000 won', '30.000 won', '20.500 won', '2.500 won'], a: 0, vi: '이만 = 20.000, 오천 = 5.000 → 25.000', pv: 'Hai mươi lăm nghìn won.' },
      { q: 'build', w: 's_igeojuseyo', tiles: ['이거', '주세요'], extra: ['있어요'] },
      { q: 'type', w: 'moja' },
      { q: 'dict', w: 'ot' },
      { q: 'mc', ins: 'Cái gì đắt?', ko: '가방은 싸요. 신발은 비싸요.', ch: ['신발', '가방', '모자', '옷'], a: 0, vi: '신발은 비싸요 = Giày thì đắt', pv: 'Túi thì rẻ. Giày thì đắt.' },
      { s: 'npc', ko: '감사합니다! 잘 어울려요!', rom: 'gamsahamnida! jal eoullyeoyo!', vi: 'Cảm ơn em! Đội hợp lắm!' },
      { r: [['감사합니다!', 'gamsahamnida!', 'Cảm ơn chị!'], 'joesong', 'aniyo'], ok: [0], h: 'Cảm ơn chị' }
    ]
  },

  order: {
    npc: 'sikdang',
    steps: [
      { s: 'npc', ko: '어서 오세요! 여기 앉으세요.', rom: 'eoseo oseyo! yeogi anjeuseyo.', vi: 'Mời vào! Ngồi đây nhé.' },
      { r: [['감사합니다.', 'gamsahamnida.', 'Cảm ơn bác.'], 'gyeseyo', 'aniyo'], ok: [0], h: 'Cảm ơn bác' },
      { s: 'npc', ko: '메뉴 여기 있어요.', rom: 'menyu yeogi isseoyo.', vi: 'Thực đơn đây.', pic: 'menu' },
      { learn: ['sikdang', 'menyu', 'tteokbokki', 'gimbap', 'ramyeon', 'bibimbap'] },
      { q: 'lp', w: 'tteokbokki' },
      { q: 'lp', w: 'gimbap' },
      { q: 'rp', w: 'ramyeon' },
      { q: 'lv', w: 'bibimbap' },
      { s: 'npc', w: 's_mwo', pic: 'menu' },
      { learn: ['hana', 'dul', 'set'] },
      { gram: 'g_count' },
      { r: ['s_gimbap1', ['김밥 한 명 주세요.', 'gimbap han myeong juseyo.', 'Cho tôi một người cơm cuộn.', '명 chỉ dùng để đếm người'], ['김밥이에요.', 'gimbabieyo.', 'Là cơm cuộn.']], ok: [0], h: 'Gọi một cơm cuộn' },
      { s: 'npc', ko: '떡볶이도 드릴까요? 조금 매워요.', rom: 'tteokbokkido deurilkkayo? jogeum maewoyo.', vi: 'Lấy thêm bánh gạo cay không? Hơi cay đấy.' },
      { learn: ['maewoyo', 'yeogiyo'] },
      { gram: 'g_hago' },
      { q: 'build', w: 's_hago', tiles: ['떡볶이하고', '라면', '주세요'], extra: ['있어요'] },
      { q: 'mc', ins: 'Bạn muốn gọi người phục vụ. Bạn nói gì?', ch: ['여기요!', '저기예요.', '어디예요?', '이거예요.'], a: 0, vi: '여기요! = Cho tôi gọi! (gọi phục vụ)', chv: ['Cho tôi gọi!', 'Là đằng kia.', 'Ở đâu?', 'Là cái này.'] },
      { q: 'mc', ins: 'Nghe và chọn món được gọi', audio: '비빔밥 하나하고 라면 둘 주세요.', ch: ['1 cơm trộn và 2 mì', '2 cơm trộn và 1 mì', '1 cơm trộn và 1 mì', '2 cơm cuộn'], a: 0, vi: '비빔밥 하나 = 1 cơm trộn, 라면 둘 = 2 mì', pv: 'Cho tôi một cơm trộn và hai mì.' },
      { q: 'type', w: 'ramyeon' },
      { q: 'dict', w: 'gimbap' },
      { s: 'npc', w: 's_masitge' },
      { r: ['s_jalmeok', ['안녕히 계세요.', 'annyeonghi gyeseyo.', 'Tạm biệt (nói với người ở lại).', 'Bạn chưa về, bạn sắp ăn mà'], 'joesong'], ok: [0], h: 'Nói trước khi ăn' },
      { s: 'npc', ko: '맛있어요?', rom: 'masisseoyo?', vi: 'Có ngon không cháu?' },
      { r: [['네, 정말 맛있어요!', 'ne, jeongmal masisseoyo!', 'Vâng, ngon thật ạ!'], ['네, 매워요… 물 주세요!', 'ne, maewoyo… mul juseyo!', 'Vâng, cay quá… cho cháu nước!'], 'joesong'], ok: [0, 1], h: 'Trả lời bác' }
    ]
  }
});

TESTS.market = [
  { sec: 'nghe', audio: '사과 좋아해요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['네, 사과를 좋아해요.', '네, 사과가 없어요.', '아니요, 사과예요.', '아니요, 사과가 싸요.'], a: 0, vi: 'Hỏi: Bạn thích táo không? → Vâng, tôi thích táo.', pv: 'Bạn thích táo không?', chv: ['Vâng, tôi thích táo.', 'Vâng, không có táo.', 'Không, là táo.', 'Không, táo rẻ.'] },
  { sec: 'nghe', audio: '모자가 있어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['네, 모자가 있어요.', '네, 모자예요.', '아니요, 모자를 좋아해요.', '아니요, 모자가 예뻐요.'], a: 0, vi: 'Hỏi: Có mũ không? → Vâng, có mũ.', pv: 'Có mũ không?', chv: ['Vâng, có mũ.', 'Vâng, là mũ.', 'Không, tôi thích mũ.', 'Không, mũ đẹp.'] },
  { sec: 'nghe', audio: '이거 얼마예요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['천 원이에요.', '사과예요.', '여기 있어요.', '네, 맛있어요.'], a: 0, vi: 'Hỏi giá → trả lời số tiền.', pv: 'Cái này bao nhiêu tiền?', chv: ['1.000 won.', 'Là táo.', 'Đây ạ.', 'Vâng, ngon.'] },
  { sec: 'nghe', audio: '뭐 드릴까요?', ins: 'Nghe và chọn câu nói tiếp theo.', ch: ['김밥 하나 주세요.', '안녕히 계세요.', '김밥이 비싸요.', '저는 학생이에요.'], a: 0, vi: 'Chủ quán hỏi dùng gì → gọi món.', pv: 'Quý khách dùng gì ạ?', chv: ['Cho tôi một cơm cuộn.', 'Tạm biệt.', 'Cơm cuộn đắt.', 'Tôi là sinh viên.'] },
  { sec: 'nghe', audio: '사과, 딸기, 수박이 있어요. 다 맛있어요.', ins: 'Nghe và chọn chủ đề.', ch: ['과일', '옷', '식당', '가족'], a: 0, vi: 'Táo, dâu, dưa hấu → hoa quả.', pv: 'Có táo, dâu tây, dưa hấu. Đều ngon cả.', chv: ['Hoa quả', 'Quần áo', 'Quán ăn', 'Gia đình'] },
  { sec: 'nghe', audio: '여기는 식당이에요. 비빔밥이 맛있어요.', ins: 'Đây là ở đâu?', ch: ['식당', '약국', '은행', '빵집'], a: 0, vi: '여기는 식당이에요 = Đây là quán ăn.', pv: 'Đây là quán ăn. Cơm trộn ngon lắm.', chv: ['Quán ăn', 'Hiệu thuốc', 'Ngân hàng', 'Tiệm bánh'] },
  { sec: 'đọc', ko: '가방이 만 원이에요.', ins: 'Cái túi giá bao nhiêu?', ch: ['10.000 won', '1.000 won', '100 won', '100.000 won'], a: 0, vi: '만 = 10.000.', pv: 'Cái túi giá 10.000 won.' },
  { sec: 'đọc', ko: '김밥 (    ) 주세요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['하나', '한 명', '일', '하고'], a: 0, vi: 'Đếm món ăn dùng số thuần Hàn: 하나.', pv: 'Cho tôi (  ) cơm cuộn.', chv: ['một (đếm đồ)', 'một người', 'một (số Hán-Hàn)', 'và'] },
  { sec: 'đọc', ko: '가: 이거 얼마예요?\n나: 오천 (    ).', ins: 'Chọn từ điền vào chỗ trống.', ch: ['원이에요', '명이에요', '주세요', '있어요'], a: 0, vi: '오천 원이에요 = 5.000 won.', pv: 'A: Cái này bao nhiêu tiền?  B: Năm nghìn (  ).', chv: ['won (là…)', 'người (là…)', 'cho tôi', 'có'] },
  { sec: 'đọc', ko: '사과는 싸요. 딸기는 비싸요.', ins: 'Cái gì đắt?', ch: ['딸기', '사과', '수박', '포도'], a: 0, vi: '딸기는 비싸요 = Dâu tây thì đắt.', pv: 'Táo thì rẻ. Dâu tây thì đắt.' }
];

Object.assign(NPCS, {
  tteok: { name: 'Ông Han', ko: '떡집 할아버지', topic: 'num' },
  fruit: { name: 'Cô Park', ko: '과일가게 사장님', topic: 'food' },
  soyeon: { name: 'Chị Soyeon', ko: '소연 언니', topic: 'shop' },
  sikdang: { name: 'Bác chủ quán', ko: '식당 사장님', topic: 'order' },
  choi: { name: 'Ông Choi', ko: '최 관리인', topic: 'test' }
});

Object.assign(QUEST, {
  num: { text: 'Gặp ông Han ở sạp bánh gạo', npc: 'tteok' },
  food: { text: 'Mua hoa quả ở sạp cô Park', npc: 'fruit' },
  shop: { text: 'Xem quần áo ở sạp chị Soyeon', npc: 'soyeon' },
  order: { text: 'Vào quán ăn của bác chủ quán', npc: 'sikdang' },
  test_market: { text: 'Thi thử với ông Choi quản lý chợ', npc: 'choi' },
  done_market: { text: 'Vùng 3 sắp mở. Ôn từ và ngữ pháp trong Sổ từ nhé', npc: null }
});

// Lời mở đầu bài thi của từng vùng
const TEST_INTRO = {
  village: [
    { s: 'npc', ko: '안녕하세요. 저는 이장이에요.', rom: 'annyeonghaseyo. jeoneun ijangieyo.', vi: 'Chào cháu. Ta là trưởng thôn.' },
    { s: 'npc', ko: '시험을 볼까요?', rom: 'siheomeul bolkkayo?', vi: 'Cháu làm bài thi thử nhé? 6 câu nghe, 4 câu đọc, giống đề TOPIK I.' }
  ],
  market: [
    { s: 'npc', ko: '어서 와요. 저는 시장 관리인이에요.', rom: 'eoseo wayo. jeoneun sijang gwalliinieyo.', vi: 'Chào cháu. Ta là người quản lý chợ.' },
    { s: 'npc', ko: '시험을 볼까요?', rom: 'siheomeul bolkkayo?', vi: 'Cháu làm bài thi thử nhé? 6 câu nghe, 4 câu đọc, giống đề TOPIK I.' }
  ]
};
