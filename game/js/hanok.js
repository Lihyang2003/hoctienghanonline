// Hàn Du Ký — Vùng 7: Làng Hanok Jeonju (TOPIK 1). Ngày lễ, nấu ăn và vị, cảm xúc, làm khách nhà Hàn
REGIONS.hanok = { n: 7, name: 'Làng Hanok Jeonju', ko: '전주 한옥마을', short: 'Jeonju', topics: ['holiday', 'cook', 'feel', 'guest'], test: 'bae', explore: 'oldtown', spawn: [130, 640] };
REGION_ORDER.push('hanok');
Object.assign(TOPIC_NAME, { holiday: 'Ngày lễ', cook: 'Nấu ăn và vị', feel: 'Cảm xúc', guest: 'Làm khách', oldtown: 'Khám phá làng Hanok' });
Object.assign(TOPIC_KO, { holiday: '명절', cook: '요리', feel: '기분', guest: '손님', oldtown: '한옥마을' });

Object.assign(W, {
  // ── Ngày lễ ──
  myeongjeol: { ko: '명절', rom: 'myeongjeol', vi: 'Ngày lễ truyền thống (Tết, Chuseok)', t: 'holiday' },
  seollal: { ko: '설날', rom: 'seollal', vi: 'Tết Nguyên đán (Tết âm lịch)', t: 'holiday', ic: 'i:seollal' },
  chuseok: { ko: '추석', rom: 'chuseok', vi: 'Chuseok (Tết trung thu, rằm tháng Tám)', t: 'holiday', ic: 'i:fullmoon' },
  hanbok: { ko: '한복', rom: 'hanbok', vi: 'Hanbok (trang phục truyền thống Hàn)', t: 'holiday', ic: 'p:hbk' },
  gohyang: { ko: '고향', rom: 'gohyang', vi: 'Quê hương, quê nhà', t: 'holiday' },
  tteokguk: { ko: '떡국', rom: 'tteokguk', vi: 'Canh bánh gạo (ăn ngày Tết)', t: 'holiday', ic: 'i:tteokguk' },
  sebae: { ko: '세배', rom: 'sebae', vi: 'Lạy chúc Tết người lớn', t: 'holiday' },
  sebaetdon: { ko: '세뱃돈', rom: 'sebaetdon', vi: 'Tiền mừng tuổi, tiền lì xì', t: 'holiday', ic: 'i:envelope' },
  songpyeon: { ko: '송편', rom: 'songpyeon', vi: 'Bánh songpyeon (bánh gạo ăn dịp Chuseok)', t: 'holiday', ic: 'i:songpyeon' },
  yunnori: { ko: '윷놀이', rom: 'yunnori', vi: 'Trò chơi yut (tung que)', t: 'holiday', ic: 'i:yut' },
  s_cheoeum: { ko: '네, 처음이에요.', rom: 'ne, cheoeumieyo.', vi: 'Vâng, đây là lần đầu ạ.', t: 'holiday' },
  s_saehae: { ko: '새해 복 많이 받으세요!', rom: 'saehae bok mani badeuseyo!', vi: 'Chúc mừng năm mới! (Chúc nhận nhiều phúc)', t: 'holiday' },
  s_ibeobwasseo: { ko: '한복을 입어 봤어요?', rom: 'hanbogeul ibeo bwasseoyo?', vi: 'Cháu đã mặc hanbok bao giờ chưa?', t: 'holiday' },
  s_anibeobwa: { ko: '아니요, 아직 안 입어 봤어요.', rom: 'aniyo, ajik an ibeo bwasseoyo.', vi: 'Chưa ạ, cháu chưa mặc thử bao giờ.', t: 'holiday' },
  s_vntet: { ko: '베트남에도 설날이 있어요?', rom: 'beteunamedo seollari isseoyo?', vi: 'Việt Nam cũng có Tết à?', t: 'holiday' },
  s_vntetne: { ko: '네, 베트남에도 설날이 있어요.', rom: 'ne, beteunamedo seollari isseoyo.', vi: 'Vâng, Việt Nam cũng có Tết ạ.', t: 'holiday' },
  s_tteokgukmeok: { ko: '설날에 떡국을 먹어요.', rom: 'seollare tteokgugeul meogeoyo.', vi: 'Ngày Tết người ta ăn canh bánh gạo.', t: 'holiday' },

  // ── Nấu ăn và vị ──
  naembi: { ko: '냄비', rom: 'naembi', vi: 'Cái nồi', t: 'cook', ic: 'i:pot' },
  geureut: { ko: '그릇', rom: 'geureut', vi: 'Cái bát, cái tô', t: 'cook', ic: 'i:bowl' },
  sutgarak: { ko: '숟가락', rom: 'sutgarak', vi: 'Cái thìa', t: 'cook', ic: 'i:spoon' },
  jeotgarak: { ko: '젓가락', rom: 'jeotgarak', vi: 'Đôi đũa', t: 'cook', ic: 'i:chopsticks' },
  sseoreoyo: { ko: '썰어요', rom: 'sseoreoyo', vi: 'Thái, cắt (bằng dao)', t: 'cook', ic: 'i:chop' },
  kkeuryeoyo: { ko: '끓여요', rom: 'kkeuryeoyo', vi: 'Đun sôi, nấu (canh)', t: 'cook', ic: 'i:boil' },
  neoeoyo: { ko: '넣어요', rom: 'neoeoyo', vi: 'Cho vào, bỏ vào', t: 'cook' },
  seokkeoyo: { ko: '섞어요', rom: 'seokkeoyo', vi: 'Trộn', t: 'cook', ic: 'i:mix' },
  gochujang: { ko: '고추장', rom: 'gochujang', vi: 'Tương ớt Hàn Quốc', t: 'cook', ic: 'i:gochujang' },
  mat: { ko: '맛', rom: 'mat', vi: 'Vị, mùi vị', t: 'cook' },
  dalayo: { ko: '달아요', rom: 'darayo', vi: 'Ngọt', t: 'cook', ic: 'i:t_sweet' },
  jjayo: { ko: '짜요', rom: 'jjayo', vi: 'Mặn', t: 'cook', ic: 'i:t_salty' },
  syeoyo: { ko: '셔요', rom: 'syeoyo', vi: 'Chua', t: 'cook', ic: 'i:t_sour' },
  singgeowoyo: { ko: '싱거워요', rom: 'singgeowoyo', vi: 'Nhạt', t: 'cook' },
  s_mulkkeuri: { ko: '저는 물을 끓이고 있어요.', rom: 'jeoneun mureul kkeurigo isseoyo.', vi: 'Cháu đang đun nước ạ.', t: 'cook' },
  s_neoeoboseyo: { ko: '고추장을 넣어 보세요.', rom: 'gochujangeul neoeo boseyo.', vi: 'Cháu thử cho tương ớt vào xem.', t: 'cook' },
  s_seokkeoboseyo: { ko: '잘 섞어 보세요.', rom: 'jal seokkeo boseyo.', vi: 'Cháu trộn đều thử xem.', t: 'cook' },
  s_mateottae: { ko: '맛이 어때요?', rom: 'masi eottaeyo?', vi: 'Vị thế nào?', t: 'cook' },
  s_jogeumjja: { ko: '조금 짜요.', rom: 'jogeum jjayo.', vi: 'Hơi mặn ạ.', t: 'cook' },

  // ── Cảm xúc ──
  gibun: { ko: '기분', rom: 'gibun', vi: 'Tâm trạng, cảm giác trong lòng', t: 'feel' },
  gippeoyo: { ko: '기뻐요', rom: 'gippeoyo', vi: 'Vui', t: 'feel', ic: 'i:f_happy' },
  seulpeoyo: { ko: '슬퍼요', rom: 'seulpeoyo', vi: 'Buồn', t: 'feel', ic: 'i:f_sad' },
  hwanayo: { ko: '화가 나요', rom: 'hwaga nayo', vi: 'Tức giận', t: 'feel', ic: 'i:f_angry' },
  pigonhaeyo: { ko: '피곤해요', rom: 'pigonhaeyo', vi: 'Mệt', t: 'feel', ic: 'i:f_tired' },
  simsimhaeyo: { ko: '심심해요', rom: 'simsimhaeyo', vi: 'Buồn chán, chán (không có gì làm)', t: 'feel', ic: 'i:f_bored' },
  museowoyo: { ko: '무서워요', rom: 'museowoyo', vi: 'Sợ', t: 'feel', ic: 'i:f_scared' },
  haengbokhaeyo: { ko: '행복해요', rom: 'haengbokaeyo', vi: 'Hạnh phúc', t: 'feel', ic: 'i:f_love' },
  geokjeongdwaeyo: { ko: '걱정돼요', rom: 'geokjeongdwaeyo', vi: 'Lo lắng', t: 'feel', ic: 'i:f_worried' },
  wae: { ko: '왜', rom: 'wae', vi: 'Tại sao, vì sao', t: 'feel' },
  s_waemuseun: { ko: '왜요? 무슨 일이에요?', rom: 'waeyo? museun irieyo?', vi: 'Sao vậy? Có chuyện gì thế?', t: 'feel' },
  s_yeonseulpeo: { ko: '연이 나무에 걸려서 슬퍼요.', rom: 'yeoni namue geollyeoseo seulpeoyo.', vi: 'Diều mắc trên cây nên em buồn.', t: 'feel' },
  s_geokjeongmal: { ko: '걱정하지 마세요.', rom: 'geokjeonghaji maseyo.', vi: 'Đừng lo nhé.', t: 'feel' },
  s_gibuneottae: { ko: '기분이 어때요?', rom: 'gibuni eottaeyo?', vi: 'Anh/chị thấy trong lòng thế nào?', t: 'feel' },
  s_pigonhaeseo: { ko: '많이 걸어서 피곤해요.', rom: 'mani georeoseo pigonhaeyo.', vi: 'Đi bộ nhiều nên mệt.', t: 'feel' },
  s_yeppeune: { ko: '와, 연이 정말 예쁘네요!', rom: 'wa, yeoni jeongmal yeppeuneyo!', vi: 'Ôi, con diều đẹp thật đấy!', t: 'feel' },

  // ── Làm khách nhà Hàn ──
  sonnim: { ko: '손님', rom: 'sonnim', vi: 'Khách', t: 'guest' },
  deureooseyo: { ko: '들어오세요', rom: 'deureooseyo', vi: 'Mời vào', t: 'guest' },
  beoseoyo: { ko: '벗어요', rom: 'beoseoyo', vi: 'Cởi (giày, áo)', t: 'guest', ic: 'i:shoesoff' },
  cha: { ko: '차', rom: 'cha', vi: 'Trà (đồ uống)', t: 'guest', ic: 'i:tea' },
  anjeuseyo: { ko: '앉으세요', rom: 'anjeuseyo', vi: 'Mời ngồi', t: 'guest' },
  deuseyo: { ko: '드세요', rom: 'deuseyo', vi: 'Mời dùng (ăn, uống) — kính ngữ', t: 'guest' },
  ondol: { ko: '온돌', rom: 'ondol', vi: 'Ondol (sàn sưởi ấm kiểu Hàn)', t: 'guest', ic: 'i:ondol' },
  ibul: { ko: '이불', rom: 'ibul', vi: 'Chăn, mền', t: 'guest', ic: 'i:futon' },
  jumuseyo: { ko: '주무세요', rom: 'jumuseyo', vi: 'Ngủ (kính ngữ của 자요)', t: 'guest' },
  jalmeogeot: { ko: '잘 먹었습니다', rom: 'jal meogeotseumnida', vi: 'Cảm ơn vì bữa ăn (nói sau khi ăn)', t: 'guest' },
  s_sinbalbeot: { ko: '신발을 벗고 들어오세요.', rom: 'sinbareul beotgo deureooseyo.', vi: 'Cháu cởi giày rồi vào nhé.', t: 'guest' },
  s_cheoeumboep: { ko: '처음 뵙겠습니다.', rom: 'cheoeum boepgetseumnida.', vi: 'Rất hân hạnh được gặp (lần đầu gặp).', t: 'guest' },
  s_vnwatseum: { ko: '저는 베트남에서 왔습니다.', rom: 'jeoneun beteunameseo watseumnida.', vi: 'Tôi đến từ Việt Nam.', t: 'guest' },
  s_chadeuseyo: { ko: '여기 앉으세요. 차 좀 드세요.', rom: 'yeogi anjeuseyo. cha jom deuseyo.', vi: 'Mời cháu ngồi đây. Cháu uống chút trà đi.', t: 'guest' },
  s_jalmasigess: { ko: '잘 마시겠습니다.', rom: 'jal masigetseumnida.', vi: 'Cháu xin phép uống ạ.', t: 'guest' },
  s_ttatteutane: { ko: '와, 방이 정말 따뜻하네요!', rom: 'wa, bangi jeongmal ttatteutaneyo!', vi: 'Ôi, phòng ấm thật đấy!', t: 'guest' },
  s_jumuseyo: { ko: '할아버지도 안녕히 주무세요.', rom: 'harabeojido annyeonghi jumuseyo.', vi: 'Ông cũng ngủ ngon ạ.', t: 'guest' },

  // ── Khám phá làng Hanok ──
  j_jeonju: { ko: '전주', rom: 'jeonju', vi: 'Jeonju (thành phố cổ, quê của món cơm trộn)', t: 'oldtown' },
  j_hanokmaeul: { ko: '한옥마을', rom: 'hanongmaeul', vi: 'Làng nhà truyền thống hanok', t: 'oldtown' },
  j_jangdokdae: { ko: '장독대', rom: 'jangdokdae', vi: 'Sân đặt chum tương', t: 'oldtown' },
  j_hanji: { ko: '한지', rom: 'hanji', vi: 'Giấy hanji (giấy truyền thống làm từ vỏ cây dó)', t: 'oldtown' },
  j_buchae: { ko: '부채', rom: 'buchae', vi: 'Cái quạt (quạt giấy)', t: 'oldtown' },
  j_minbak: { ko: '민박', rom: 'minbak', vi: 'Nhà nghỉ trong nhà dân (homestay)', t: 'oldtown' },
  j_doldam: { ko: '돌담', rom: 'doldam', vi: 'Tường đá', t: 'oldtown' },
  j_jeongja: { ko: '정자', rom: 'jeongja', vi: 'Đình nghỉ mát (nhà gỗ không tường)', t: 'oldtown' },
  j_umul: { ko: '우물', rom: 'umul', vi: 'Cái giếng', t: 'oldtown' },
  j_geune: { ko: '그네', rom: 'geune', vi: 'Cái xích đu', t: 'oldtown' },
  j_yeonkkot: { ko: '연꽃', rom: 'yeonkkot', vi: 'Hoa sen', t: 'oldtown' },
  j_hongsi: { ko: '홍시', rom: 'hongsi', vi: 'Quả hồng chín mềm', t: 'oldtown' },
  j_kkachi: { ko: '까치', rom: 'kkachi', vi: 'Chim ác là (người Hàn coi là chim báo tin vui)', t: 'oldtown' }
});

Object.assign(TOPICS, {
  holiday: {
    npc: 'sunja',
    steps: [
      { s: 'npc', ko: '어서 와요. 한옥마을에 처음 왔어요?', rom: 'eoseo wayo. hanongmaeure cheoeum wasseoyo?', vi: 'Vào đây cháu. Lần đầu cháu đến làng Hanok à?' },
      { r: ['s_cheoeum', ['네, 한옥이에요.', 'ne, hanogieyo.', 'Vâng, là nhà hanok.', 'Bà hỏi có phải lần đầu bạn đến không'], 'joesong'], ok: [0], h: 'Nói đây là lần đầu bạn đến' },
      { s: 'npc', ko: '곧 설날이에요. 한국의 큰 명절이에요.', rom: 'got seollarieyo. hangugui keun myeongjeorieyo.', vi: 'Sắp Tết rồi. Đó là ngày lễ lớn của Hàn Quốc.' },
      { learn: ['myeongjeol', 'seollal', 'chuseok', 'hanbok'] },
      { q: 'lp', w: 'seollal' },
      { q: 'lp', w: 'chuseok' },
      { q: 'rp', w: 'hanbok' },
      { q: 'lv', w: 'myeongjeol' },
      { gram: 'g_ttae' },
      { s: 'npc', ko: '설날 때 가족들이 모두 고향에 와요.', rom: 'seollal ttae gajokdeuri modu gohyange wayo.', vi: 'Dịp Tết cả nhà đều về quê.' },
      { learn: ['gohyang', 'tteokguk', 'sebae', 'sebaetdon'] },
      { q: 'lp', w: 'tteokguk' },
      { q: 'rv', w: 'gohyang' },
      { q: 'lv', w: 'sebae' },
      { q: 'rp', w: 'sebaetdon' },
      { s: 'npc', ko: '설날 아침에 떡국을 먹고 어른들께 세배를 해요.', rom: 'seollal achime tteokgugeul meokgo eoreundeulkke sebaereul haeyo.', vi: 'Sáng mùng Một ăn canh bánh gạo rồi lạy chúc Tết người lớn.' },
      { s: 'npc', ko: '세배할 때 이렇게 말해요. 해 봐요!', rom: 'sebaehal ttae ireoke malhaeyo. hae bwayo!', vi: 'Khi lạy chúc Tết thì nói thế này. Cháu nói thử xem!' },
      { r: ['s_saehae', ['생일 축하해요!', 'saengil chukahaeyo!', 'Chúc mừng sinh nhật!', 'Đó là câu chúc sinh nhật'], ['맛있게 드세요.', 'masitge deuseyo.', 'Chúc ngon miệng.', 'Đó là câu mời ăn']], ok: [0], h: 'Chúc Tết bà' },
      { s: 'npc', ko: '아이고, 착하다! 여기 세뱃돈이에요.', rom: 'aigo, chakada! yeogi sebaetdonieyo.', vi: 'Ôi, ngoan quá! Tiền mừng tuổi của cháu đây.' },
      { r: [['감사합니다, 할머니!', 'gamsahamnida, halmeoni!', 'Cháu cảm ơn bà!'], ['세뱃돈이에요.', 'sebaetdonieyo.', 'Là tiền mừng tuổi.', 'Bà cho bạn tiền, hãy cảm ơn'], 'aniyo'], ok: [0], h: 'Cảm ơn bà' },
      { learn: ['songpyeon', 'yunnori'] },
      { q: 'lp', w: 'songpyeon' },
      { q: 'rp', w: 'yunnori' },
      { gram: 'g_bwasseo' },
      { s: 'npc', w: 's_ibeobwasseo' },
      { r: ['s_anibeobwa', ['네, 한복이에요.', 'ne, hanbogieyo.', 'Vâng, là hanbok.', 'Bà hỏi bạn đã từng mặc chưa'], ['한복을 입어 봐요.', 'hanbogeul ibeo bwayo.', 'Mặc thử hanbok đi.', 'Đây là câu rủ người khác mặc thử']], ok: [0], h: 'Nói bạn chưa từng mặc hanbok' },
      { s: 'npc', ko: '그럼 오늘 한번 입어 봐요. 정말 예뻐요.', rom: 'geureom oneul hanbeon ibeo bwayo. jeongmal yeppeoyo.', vi: 'Vậy hôm nay cháu mặc thử một lần đi. Đẹp lắm đấy.' },
      { s: 'npc', w: 's_vntet' },
      { r: ['s_vntetne', ['아니요, 베트남 사람이에요.', 'aniyo, beteunam saramieyo.', 'Không, tôi là người Việt.', 'Bà hỏi Việt Nam có Tết không'], 'gamsa'], ok: [0], h: 'Nói Việt Nam cũng có Tết' },
      { q: 'build', w: 's_tteokgukmeok', tiles: ['설날에', '떡국을', '먹어요'], extra: ['떡국이'] },
      { q: 'mc', ins: 'Dịp Chuseok người này làm gì với gia đình?', ko: '추석 때 고향에 가요. 가족하고 송편을 만들어요. 밤에는 달을 봐요.', ch: ['Làm bánh songpyeon', 'Ăn canh bánh gạo', 'Chơi yut', 'Đi chợ mua hanbok'], a: 0, vi: '송편을 만들어요 = làm bánh songpyeon', pv: 'Dịp Chuseok tôi về quê. Tôi làm bánh songpyeon với gia đình. Buổi tối thì ngắm trăng.' },
      { q: 'mc', ins: 'Nghe: người này đã nhận được gì?', audio: '설날에 할머니께 세배를 했어요. 그리고 세뱃돈을 받았어요.', ch: ['Tiền mừng tuổi', 'Bánh songpyeon', 'Áo hanbok', 'Canh bánh gạo'], a: 0, vi: '세뱃돈을 받았어요 = đã nhận tiền mừng tuổi', pv: 'Ngày Tết tôi đã lạy chúc Tết bà. Rồi tôi được nhận tiền mừng tuổi.' },
      { q: 'type', w: 'seollal' },
      { q: 'dict', w: 'hanbok' },
      { s: 'npc', ko: '설날에 또 놀러 와요!', rom: 'seollare tto nolleo wayo!', vi: 'Tết lại đến chơi nhé!' },
      { r: [['네, 할머니! 안녕히 계세요.', 'ne, halmeoni! annyeonghi gyeseyo.', 'Vâng ạ! Cháu chào bà.'], ['네, 안녕히 가세요.', 'ne, annyeonghi gaseyo.', 'Vâng, bà đi nhé.', 'Bạn là người đi, bà ở lại: 안녕히 계세요'], 'joesong'], ok: [0], h: 'Chào bà khi bạn đi' }
    ]
  },

  cook: {
    npc: 'oksun',
    steps: [
      { s: 'npc', ko: '어서 오세요! 전주는 비빔밥이 유명해요.', rom: 'eoseo oseyo! jeonjuneun bibimbabi yumyeonghaeyo.', vi: 'Mời vào! Jeonju nổi tiếng với cơm trộn bibimbap đấy.' },
      { s: 'npc', ko: '오늘은 같이 비빔밥을 만들어 봐요.', rom: 'oneureun gachi bibimbabeul mandeureo bwayo.', vi: 'Hôm nay mình cùng thử làm cơm trộn nhé.' },
      { r: [['좋아요! 같이 만들어요.', 'joayo! gachi mandeureoyo.', 'Hay quá! Cùng làm nào.'], ['비빔밥이에요.', 'bibimbabieyo.', 'Là cơm trộn.', 'Cô ấy rủ bạn cùng làm, hãy đồng ý'], 'joesong'], ok: [0], h: 'Đồng ý cùng làm' },
      { learn: ['naembi', 'geureut', 'sutgarak', 'jeotgarak'] },
      { q: 'lp', w: 'naembi' },
      { q: 'rp', w: 'geureut' },
      { q: 'lp', w: 'sutgarak' },
      { q: 'rp', w: 'jeotgarak' },
      { learn: ['sseoreoyo', 'kkeuryeoyo', 'neoeoyo', 'seokkeoyo'] },
      { q: 'lp', w: 'sseoreoyo' },
      { q: 'rp', w: 'kkeuryeoyo' },
      { q: 'lv', w: 'neoeoyo' },
      { q: 'lp', w: 'seokkeoyo' },
      { gram: 'g_goiss' },
      { s: 'npc', ko: '저는 지금 채소를 썰고 있어요. 손님은 뭐 하고 있어요?', rom: 'jeoneun jigeum chaesoreul sseolgo isseoyo. sonnimeun mwo hago isseoyo?', vi: 'Cô đang thái rau. Còn cháu đang làm gì đấy?' },
      { r: ['s_mulkkeuri', ['물을 끓였어요?', 'mureul kkeuryeosseoyo?', 'Cô đun nước rồi à?', 'Cô hỏi bạn ĐANG làm gì: -고 있어요'], ['물을 끓이세요.', 'mureul kkeuriseyo.', 'Cô đun nước đi.', 'Đây là câu nhờ người khác']], ok: [0], h: 'Nói bạn đang đun nước' },
      { learn: ['gochujang'] },
      { q: 'rp', w: 'gochujang' },
      { gram: 'g_boseyo' },
      { s: 'npc', w: 's_neoeoboseyo' },
      { r: [['네, 조금 넣을게요.', 'ne, jogeum neoeulgeyo.', 'Vâng, cháu cho một ít.'], ['고추장이 없어요.', 'gochujangi eopseoyo.', 'Không có tương ớt.', 'Tương ớt ở ngay đây, hãy làm theo'], 'aniyo'], ok: [0], h: 'Đồng ý cho một ít tương ớt' },
      { s: 'npc', w: 's_seokkeoboseyo' },
      { learn: ['mat', 'dalayo', 'jjayo', 'syeoyo', 'singgeowoyo'] },
      { q: 'lp', w: 'dalayo' },
      { q: 'rp', w: 'jjayo' },
      { q: 'lp', w: 'syeoyo' },
      { q: 'rv', w: 'singgeowoyo' },
      { q: 'lv', w: 'mat' },
      { s: 'npc', w: 's_mateottae' },
      { r: ['s_jogeumjja', ['짜요 맛이에요.', 'jjayo masieyo.', '(sai)', 'Nói ngắn gọn thôi: 조금 짜요'], ['맛이 없어요?', 'masi eopseoyo?', 'Không ngon à?', 'Cô hỏi bạn, hãy trả lời vị thế nào']], ok: [0], h: 'Nói món ăn hơi mặn' },
      { s: 'npc', ko: '그럼 밥을 조금 더 넣어 보세요. 이제 어때요?', rom: 'geureom babeul jogeum deo neoeo boseyo. ije eottaeyo?', vi: 'Vậy cháu thử cho thêm chút cơm xem. Giờ thế nào?' },
      { r: ['s_mas', ['맛있게 드세요.', 'masitge deuseyo.', 'Chúc ngon miệng.', 'Câu này người mời ăn nói'], ['고추장을 넣어요.', 'gochujangeul neoeoyo.', 'Tôi cho tương ớt vào.', 'Cô hỏi vị thế nào']], ok: [0], h: 'Khen món ăn ngon' },
      { q: 'build', w: 's_neoeoboseyo', tiles: ['고추장을', '넣어', '보세요'], extra: ['넣어요'] },
      { q: 'mc', ins: 'Món canh này vị thế nào?', ko: '이 김치찌개는 조금 매워요. 그리고 짜요. 물을 넣어 보세요.', ch: ['Hơi cay và mặn', 'Ngọt và chua', 'Nhạt', 'Đắng'], a: 0, vi: '조금 매워요. 그리고 짜요 = hơi cay, và mặn', pv: 'Món canh kimchi này hơi cay. Và mặn nữa. Bạn thử cho thêm nước xem.' },
      { q: 'mc', ins: 'Nghe: mẹ đang làm gì?', audio: '지금 엄마는 부엌에서 떡국을 끓이고 있어요.', ch: ['Đang nấu canh bánh gạo', 'Đang thái rau', 'Đang ăn cơm trộn', 'Đang rửa bát'], a: 0, vi: '떡국을 끓이고 있어요 = đang nấu canh bánh gạo', pv: 'Bây giờ mẹ đang nấu canh bánh gạo trong bếp.' },
      { q: 'type', w: 'naembi' },
      { q: 'dict', w: 'geureut' },
      { s: 'npc', ko: '잘했어요! 이제 같이 먹어요.', rom: 'jalhaesseoyo! ije gachi meogeoyo.', vi: 'Giỏi lắm! Giờ mình cùng ăn nào.' },
      { r: ['s_jalmeok', ['잘 먹었습니다.', 'jal meogeotseumnida.', 'Cảm ơn vì bữa ăn.', 'Chưa ăn mà: trước bữa ăn nói 잘 먹겠습니다'], ['맛있게 드세요.', 'masitge deuseyo.', 'Chúc ngon miệng.', 'Câu này người mời ăn nói']], ok: [0], h: 'Nói câu trước khi ăn' }
    ]
  },

  feel: {
    npc: 'jiho',
    steps: [
      { s: 'npc', ko: '흑흑…', rom: 'heukheuk…', vi: '(khóc) Hu hu…' },
      { r: ['s_waemuseun', ['안녕히 계세요.', 'annyeonghi gyeseyo.', 'Chào em, anh/chị đi đây.', 'Em bé đang khóc, hãy hỏi chuyện'], 'gamsa'], ok: [0], h: 'Hỏi em bé có chuyện gì' },
      { s: 'npc', ko: '연이 나무에 걸렸어요. 너무 슬퍼요.', rom: 'yeoni namue geollyeosseoyo. neomu seulpeoyo.', vi: 'Diều của em mắc trên cây rồi. Em buồn lắm.' },
      { learn: ['gibun', 'gippeoyo', 'seulpeoyo', 'hwanayo'] },
      { q: 'lp', w: 'seulpeoyo' },
      { q: 'lp', w: 'gippeoyo' },
      { q: 'rp', w: 'hwanayo' },
      { q: 'lv', w: 'gibun' },
      { learn: ['wae'] },
      { q: 'rv', w: 'wae' },
      { gram: 'g_aseo2' },
      { s: 'npc', w: 's_yeonseulpeo' },
      { r: ['s_geokjeongmal', ['기뻐요!', 'gippeoyo!', 'Vui quá!', 'Em đang buồn, hãy an ủi em'], ['슬퍼서 좋아요.', 'seulpeoseo joayo.', 'Buồn nên thích.', 'Hãy an ủi em: 걱정하지 마세요']], ok: [0], h: 'Bảo em đừng lo' },
      { learn: ['pigonhaeyo', 'simsimhaeyo', 'museowoyo', 'haengbokhaeyo'] },
      { q: 'lp', w: 'pigonhaeyo' },
      { q: 'rp', w: 'simsimhaeyo' },
      { q: 'lp', w: 'museowoyo' },
      { q: 'rp', w: 'haengbokhaeyo' },
      { s: 'npc', w: 's_gibuneottae' },
      { r: ['s_pigonhaeseo', ['피곤해서 많이 걸어요.', 'pigonhaeseo mani georeoyo.', 'Mệt nên đi bộ nhiều.', 'Ngược rồi: lý do đứng trước -아/어서'], ['피곤하지 마세요.', 'pigonhaji maseyo.', '(sai)', 'Không dùng -지 마세요 với tính từ']], ok: [0], h: 'Nói bạn mệt vì đi bộ nhiều' },
      { s: 'npc', ko: '어! 바람이 불어서 연이 떨어졌어요!', rom: 'eo! barami bureoseo yeoni tteoreojeosseoyo!', vi: 'Ơ! Gió thổi nên diều rơi xuống rồi!' },
      { gram: 'g_neyo' },
      { s: 'npc', ko: '이제 정말 기뻐요! 고마워요!', rom: 'ije jeongmal gippeoyo! gomawoyo!', vi: 'Giờ em vui lắm! Cảm ơn anh/chị!' },
      { r: ['s_yeppeune', ['연이 예뻤어요.', 'yeoni yeppeosseoyo.', 'Con diều đã đẹp.', 'Hãy khen ngay lúc vừa thấy: -네요'], ['연이 예쁘세요.', 'yeoni yeppeuseyo.', '(sai)', 'Không dùng kính ngữ cho đồ vật']], ok: [0], h: 'Khen con diều đẹp (vừa mới thấy)' },
      { learn: ['geokjeongdwaeyo'] },
      { q: 'lp', w: 'geokjeongdwaeyo' },
      { q: 'build', w: 's_yeonseulpeo', tiles: ['연이', '나무에', '걸려서', '슬퍼요'], extra: ['걸리고'] },
      { q: 'mc', ins: 'Vì sao người này vui?', ko: '오늘 친구를 만나서 기뻐요. 같이 한옥마을을 구경했어요.', ch: ['Vì gặp bạn', 'Vì được quà', 'Vì trời đẹp', 'Vì được ăn ngon'], a: 0, vi: '친구를 만나서 기뻐요 = gặp bạn nên vui', pv: 'Hôm nay gặp bạn nên tôi vui. Chúng tôi đã cùng đi ngắm làng Hanok.' },
      { q: 'mc', ins: 'Nghe: người này thấy thế nào?', audio: '어제 잠을 못 자서 너무 피곤해요.', ch: ['Rất mệt', 'Rất vui', 'Đang giận', 'Đang sợ'], a: 0, vi: '피곤해요 = mệt; 잠을 못 자서 = vì không ngủ được', pv: 'Hôm qua tôi không ngủ được nên mệt quá.' },
      { q: 'type', w: 'gibun' },
      { q: 'dict', w: 'seulpeoyo' },
      { s: 'npc', ko: '같이 연 날려요! 진짜 신나요!', rom: 'gachi yeon nallyeoyo! jinjja sinnayo!', vi: 'Cùng thả diều nào! Vui quá đi!' },
      { r: [['좋아요! 같이 놀아요.', 'joayo! gachi norayo.', 'Được! Cùng chơi nào.'], ['슬퍼요.', 'seulpeoyo.', 'Buồn.', 'Em rủ bạn chơi, hãy đồng ý'], 'joesong'], ok: [0], h: 'Đồng ý chơi cùng em' }
    ]
  },

  guest: {
    npc: 'han',
    steps: [
      { s: 'npc', ko: '어서 오십시오. 한옥 민박입니다.', rom: 'eoseo osipsio. hanok minbagimnida.', vi: 'Xin mời vào. Đây là nhà nghỉ hanok.' },
      { learn: ['sonnim', 'deureooseyo', 'beoseoyo'] },
      { q: 'lv', w: 'sonnim' },
      { q: 'rv', w: 'deureooseyo' },
      { q: 'lp', w: 'beoseoyo' },
      { s: 'npc', w: 's_sinbalbeot' },
      { r: [['네, 알겠습니다.', 'ne, algetseumnida.', 'Vâng, cháu hiểu rồi ạ.'], ['신발을 신어요.', 'sinbareul sineoyo.', 'Tôi mang giày vào.', 'Ông bảo cởi giày (벗어요), không phải mang'], 'joesong'], ok: [0], h: 'Vâng lời ông' },
      { gram: 'g_seumnida' },
      { s: 'npc', w: 's_cheoeumboep' },
      { s: 'npc', ko: '저는 한민수입니다. 손님은 어디에서 오셨습니까?', rom: 'jeoneun hanminsuimnida. sonnimeun eodieseo osyeotseumnikka?', vi: 'Tôi là Han Minsu. Quý khách từ đâu đến ạ?' },
      { r: ['s_vnwatseum', ['저는 베트남에서 왔습니까?', 'jeoneun beteunameseo watseumnikka?', '(sai)', 'Đuôi -습니까? là câu hỏi'], ['한민수입니다.', 'hanminsuimnida.', 'Là Han Minsu.', 'Đó là tên của ông']], ok: [0], h: 'Nói trang trọng bạn đến từ Việt Nam' },
      { learn: ['cha', 'anjeuseyo', 'deuseyo'] },
      { q: 'lp', w: 'cha' },
      { q: 'rv', w: 'anjeuseyo' },
      { q: 'lv', w: 'deuseyo' },
      { gram: 'g_deusida' },
      { s: 'npc', w: 's_chadeuseyo' },
      { r: ['s_jalmasigess', ['차를 드세요.', 'chareul deuseyo.', 'Mời ông dùng trà.', 'Ông đang mời bạn, hãy đáp lại'], 'aniyo'], ok: [0], h: 'Nhận trà lễ phép' },
      { learn: ['ondol', 'ibul', 'jumuseyo'] },
      { q: 'lp', w: 'ondol' },
      { q: 'rp', w: 'ibul' },
      { q: 'lv', w: 'jumuseyo' },
      { s: 'npc', ko: '한옥 방은 온돌이에요. 바닥이 따뜻해요.', rom: 'hanok bangeun ondorieyo. badagi ttatteuthaeyo.', vi: 'Phòng hanok có sàn sưởi ondol. Sàn nhà ấm lắm.' },
      { r: ['s_ttatteutane', ['방이 따뜻했어요.', 'bangi ttatteuthaesseoyo.', 'Phòng đã ấm.', 'Hãy nói cảm nhận ngay lúc này: -네요'], ['방이 추워요.', 'bangi chuwoyo.', 'Phòng lạnh.', 'Ông nói sàn ấm mà']], ok: [0], h: 'Khen phòng ấm (vừa cảm nhận)' },
      { s: 'npc', ko: '저녁 드셨어요?', rom: 'jeonyeok deusyeosseoyo?', vi: 'Cháu ăn tối chưa?' },
      { r: [['네, 비빔밥을 먹었어요.', 'ne, bibimbabeul meogeosseoyo.', 'Rồi ạ, cháu ăn cơm trộn rồi.'], ['네, 비빔밥을 드셨어요.', 'ne, bibimbabeul deusyeosseoyo.', '(sai)', 'Không dùng kính ngữ cho mình: 먹었어요'], ['저녁이에요.', 'jeonyeogieyo.', 'Là buổi tối.', 'Ông hỏi bạn ăn tối chưa']], ok: [0], h: 'Nói bạn đã ăn cơm trộn rồi' },
      { learn: ['jalmeogeot'] },
      { q: 'lv', w: 'jalmeogeot' },
      { q: 'build', w: 's_sinbalbeot', tiles: ['신발을', '벗고', '들어오세요'], extra: ['신고'] },
      { q: 'mc', ins: 'Vào nhà hanok phải làm gì?', ko: '한옥에 들어갈 때 신발을 벗어야 해요. 방은 온돌입니다. 아주 따뜻합니다.', ch: ['Cởi giày', 'Mặc hanbok', 'Uống trà', 'Tắt đèn'], a: 0, vi: '신발을 벗어야 해요 = phải cởi giày', pv: 'Khi vào nhà hanok phải cởi giày. Phòng có sàn sưởi ondol. Rất ấm.' },
      { q: 'mc', ins: 'Nghe: ông đang làm gì?', audio: '할아버지는 지금 방에서 주무세요.', ch: ['Đang ngủ', 'Đang ăn', 'Đang uống trà', 'Đang đọc sách'], a: 0, vi: '주무세요 = ngủ (kính ngữ của 자요)', pv: 'Ông đang ngủ trong phòng.' },
      { q: 'type', w: 'sonnim' },
      { q: 'dict', w: 'ondol' },
      { s: 'npc', ko: '편하게 쉬세요. 안녕히 주무세요.', rom: 'pyeonhage swiseyo. annyeonghi jumuseyo.', vi: 'Cháu nghỉ ngơi thoải mái nhé. Chúc ngủ ngon.' },
      { r: ['s_jumuseyo', ['잘 자.', 'jal ja.', 'Ngủ ngon nhé. (nói trống không)', 'Với người lớn phải nói 안녕히 주무세요'], 'gaseyo'], ok: [0], h: 'Chúc ông ngủ ngon (lễ phép)' }
    ]
  }
});

Object.assign(GRAMMAR, {
  g_ttae: {
    r: 'hanok', title: 'N 때 · -(으)ㄹ 때', mean: 'khi, lúc, dịp …',
    rows: [['설날 때 고향에 가요', 'seollal ttae gohyange gayo', 'Dịp Tết tôi về quê'], ['추석 때 송편을 먹어요', 'chuseok ttae songpyeoneul meogeoyo', 'Dịp Chuseok ăn bánh songpyeon'], ['세배할 때 한복을 입어요', 'sebaehal ttae hanbogeul ibeoyo', 'Khi lạy chúc Tết thì mặc hanbok'], ['비가 올 때 우산을 써요', 'biga ol ttae usaneul sseoyo', 'Khi trời mưa thì che ô'], ['어릴 때 부산에 살았어요', 'eoril ttae busane sarasseoyo', 'Hồi nhỏ tôi sống ở Busan']],
    text: 'Danh từ chỉ dịp + 때: 설날 때, 추석 때, 방학 때. Động từ, tính từ: bỏ 다, không có phụ âm cuối thì thêm ㄹ 때 (가다 → 갈 때), có phụ âm cuối thì thêm 을 때 (먹다 → 먹을 때). Gốc tận cùng ㄹ chỉ thêm 때 (살다 → 살 때). Với giờ, thứ, ngày (3시, 월요일) thì vẫn dùng 에 như Vùng 3.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '집에 (  ) 때 전화하세요.', ch: ['갈', '가요', '가고', '가서'], a: 0, vi: '가다 → 갈 때', pv: 'Khi (  ) về nhà thì gọi điện nhé.', chv: ['đi (khi …)', 'đi (dạng cuối câu)', 'đi và', 'đi rồi'] },
      { ins: 'Từ gốc 먹다 (ăn): “khi ăn” nói thế nào?', ch: ['먹을 때', '먹ㄹ 때', '먹는 때', '먹어 때'], a: 0, vi: '먹 có phụ âm cuối → 먹을 때', chv: ['khi ăn', 'sai: có phụ âm cuối thì thêm 을', 'sai', 'sai'] }
    ]
  },
  g_bwasseo: {
    r: 'hanok', title: '-아/어 봤어요', mean: 'đã từng (thử) …',
    rows: [['한복을 입어 봤어요?', 'hanbogeul ibeo bwasseoyo?', 'Bạn đã mặc hanbok bao giờ chưa?'], ['네, 입어 봤어요', 'ne, ibeo bwasseoyo', 'Rồi, tôi từng mặc rồi'], ['아니요, 아직 안 입어 봤어요', 'aniyo, ajik an ibeo bwasseoyo', 'Chưa, tôi chưa mặc thử bao giờ'], ['떡국을 먹어 봤어요', 'tteokgugeul meogeo bwasseoyo', 'Tôi đã từng ăn canh bánh gạo'], ['제주도에 가 봤어요?', 'jejudoe ga bwasseoyo?', 'Bạn đến Jeju bao giờ chưa?']],
    text: 'Lấy dạng -아요/-어요, bỏ 요, thêm 봤어요 (quá khứ của 보다 = thử): 입어요 → 입어 봤어요, 가요 → 가 봤어요. Dùng để kể kinh nghiệm “đã từng”. Chưa từng thì nói 안 -아/어 봤어요, thêm 아직 (vẫn chưa) cho tự nhiên.',
    drill: [
      { ins: '“Bạn đã ăn bánh songpyeon bao giờ chưa?” nói thế nào?', ch: ['송편을 먹어 봤어요?', '송편을 먹었어요.', '송편을 먹을 거예요?', '송편을 먹지 마세요.'], a: 0, vi: 'Hỏi kinh nghiệm → -아/어 봤어요?', chv: ['Bạn đã ăn songpyeon bao giờ chưa?', 'Tôi đã ăn songpyeon.', 'Bạn sẽ ăn songpyeon à?', 'Đừng ăn songpyeon.'] },
      { ins: 'Từ gốc 가다 (đi): “Tôi đã từng đến Seoul”', ch: ['서울에 가 봤어요.', '서울에 가아 봤어요.', '서울에 가요 봤어요.', '서울에 갈 봤어요.'], a: 0, vi: '가요 → bỏ 요 → 가 봤어요', chv: ['Tôi đã từng đến Seoul.', 'sai', 'sai: bỏ 요 trước', 'sai'] }
    ]
  },
  g_goiss: {
    r: 'hanok', title: '-고 있어요', mean: 'đang …',
    rows: [['채소를 썰고 있어요', 'chaesoreul sseolgo isseoyo', 'Tôi đang thái rau'], ['물을 끓이고 있어요', 'mureul kkeurigo isseoyo', 'Tôi đang đun nước'], ['지금 뭐 하고 있어요?', 'jigeum mwo hago isseoyo?', 'Bây giờ bạn đang làm gì?'], ['비가 오고 있어요', 'biga ogo isseoyo', 'Trời đang mưa']],
    text: 'Bỏ 다 ở từ gốc rồi thêm 고 있어요, không cần nhìn phụ âm cuối: 썰다 → 썰고 있어요, 먹다 → 먹고 있어요. Nói việc đang diễn ra ngay lúc này. Chú ý từ gốc: 끓여요 là dạng của 끓이다, nên nói 끓이고 있어요.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '엄마는 지금 부엌에서 밥을 (  ).', ch: ['먹고 있어요', '먹었어요', '먹을 거예요', '먹고 싶어요'], a: 0, vi: 'Ngay bây giờ (지금) → -고 있어요', pv: 'Bây giờ mẹ (  ) cơm trong bếp.', chv: ['đang ăn', 'đã ăn', 'sẽ ăn', 'muốn ăn'] },
      { ins: 'Từ gốc 섞다 (trộn): “Tôi đang trộn”', ch: ['섞고 있어요', '섞어고 있어요', '섞으고 있어요', '섞어요 있어요'], a: 0, vi: '섞다 → bỏ 다 → 섞고 있어요', chv: ['Tôi đang trộn', 'sai', 'sai', 'sai'] }
    ]
  },
  g_boseyo: {
    r: 'hanok', title: '-아/어 보세요', mean: 'hãy thử … xem',
    rows: [['고추장을 넣어 보세요', 'gochujangeul neoeo boseyo', 'Bạn thử cho tương ớt vào xem'], ['잘 섞어 보세요', 'jal seokkeo boseyo', 'Bạn trộn đều thử xem'], ['한번 먹어 보세요', 'hanbeon meogeo boseyo', 'Bạn ăn thử một lần xem'], ['한복을 입어 보세요', 'hanbogeul ibeo boseyo', 'Bạn mặc thử hanbok đi'], ['이 길로 가 보세요', 'i gillo ga boseyo', 'Bạn thử đi đường này xem']],
    text: 'Lấy dạng -아요/-어요, bỏ 요, thêm 보세요: 넣어요 → 넣어 보세요. Lời khuyên, lời mời lịch sự “làm thử xem”. Cùng gốc 보다 (thử) với -아/어 봤어요 (đã từng) ở chủ đề Ngày lễ và -아/어 봐도 돼요? (thử được không) ở Vùng 6.',
    drill: [
      { ins: 'Bà bán hàng mời bạn nếm thử. Bà nói:', ch: ['한번 먹어 보세요.', '한번 먹어 봤어요.', '한번 먹고 있어요.', '먹지 마세요.'], a: 0, vi: 'Mời làm thử → -아/어 보세요', chv: ['Cháu ăn thử một lần xem.', 'Tôi đã ăn thử một lần.', 'Tôi đang ăn một lần.', 'Đừng ăn.'] },
      { ins: 'Chọn từ đúng', ko: '이 노래 정말 좋아요. 한번 (  ).', ch: ['들어 보세요', '들어 봤어요', '듣고 있어요', '들었어요'], a: 0, vi: 'Khuyên người khác nghe thử → 들어 보세요 (듣다 → 들어요)', pv: 'Bài hát này hay lắm. (  ) một lần.', chv: ['nghe thử xem', 'đã từng nghe', 'đang nghe', 'đã nghe'] }
    ]
  },
  g_aseo2: {
    r: 'hanok', title: '-아/어서: vì … nên …', mean: 'nói lý do',
    rows: [['연이 걸려서 슬퍼요', 'yeoni geollyeoseo seulpeoyo', 'Diều bị mắc nên em buồn'], ['많이 걸어서 피곤해요', 'mani georeoseo pigonhaeyo', 'Đi bộ nhiều nên tôi mệt'], ['친구를 만나서 기뻐요', 'chingureul mannaseo gippeoyo', 'Gặp bạn nên tôi vui'], ['왜 늦었어요?', 'wae neujeosseoyo?', 'Sao bạn đến muộn?'], ['버스가 안 와서 늦었어요', 'beoseuga an waseo neujeosseoyo', 'Xe buýt không đến nên tôi muộn']],
    text: 'Ghép giống -아/어서 “rồi” ở Vùng 6 (bỏ 요, thêm 서), nhưng ở đây vế trước là LÝ DO, vế sau là kết quả. Vế lý do không chia quá khứ: nói 늦어서, không nói 늦었어서. Không dùng cách này trước câu mời, câu khuyên (-(으)세요, -(으)ㄹ까요?). Hỏi lý do thì dùng 왜.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '오늘 너무 (  ) 일찍 잘 거예요.', ch: ['피곤해서', '피곤하고', '피곤하지만', '피곤하면'], a: 0, vi: 'Vì mệt nên → 피곤해서', pv: 'Hôm nay (  ) nên tôi sẽ ngủ sớm.', chv: ['mệt quá (nên)', 'mệt và', 'mệt nhưng', 'nếu mệt'] },
      { ins: '“Vì trời mưa nên tôi ở nhà” nói thế nào?', ch: ['비가 와서 집에 있어요.', '비가 왔어서 집에 있어요.', '집에 있어서 비가 와요.', '비가 오지만 집에 있어요.'], a: 0, vi: 'Lý do trước, kết quả sau', chv: ['Trời mưa nên tôi ở nhà.', 'sai: vế lý do không chia quá khứ', 'Tôi ở nhà nên trời mưa (ngược nghĩa)', 'Trời mưa nhưng tôi ở nhà.'] }
    ]
  },
  g_neyo: {
    r: 'hanok', title: '-네요', mean: 'ồ, … thật đấy (vừa mới thấy)',
    rows: [['연이 정말 예쁘네요!', 'yeoni jeongmal yeppeuneyo!', 'Con diều đẹp thật đấy!'], ['방이 따뜻하네요', 'bangi ttatteutaneyo', 'Phòng ấm quá'], ['한국어를 잘하네요!', 'hangugeoreul jalhaneyo!', 'Bạn giỏi tiếng Hàn ghê!'], ['비가 오네요', 'biga oneyo', 'Ồ, trời mưa rồi'], ['맛있네요!', 'masinneyo!', 'Ngon quá!']],
    text: 'Bỏ 다 rồi thêm 네요, không cần nhìn phụ âm cuối: 예쁘다 → 예쁘네요, 맛있다 → 맛있네요. Dùng khi vừa thấy, vừa cảm nhận điều gì và hơi ngạc nhiên, thích thú. Gốc tận cùng ㄹ thì mất ㄹ: 멀다 → 머네요. Kể chuyện bình thường thì vẫn dùng -아요/-어요.',
    drill: [
      { ins: 'Bạn vừa nếm món ăn và thấy rất ngon. Nói:', ch: ['와, 맛있네요!', '와, 맛있었어요.', '와, 맛있을 거예요.', '와, 맛있으세요!'], a: 0, vi: 'Cảm thán ngay lúc nếm → -네요', chv: ['Ôi, ngon quá!', 'Ôi, đã ngon.', 'Ôi, sẽ ngon.', 'sai: không dùng kính ngữ cho đồ ăn'] },
      { ins: 'Từ gốc 크다 (to): “Ồ, to thật đấy!”', ch: ['정말 크네요!', '정말 큰네요!', '정말 커네요!', '정말 크었네요!'], a: 0, vi: '크다 → bỏ 다 → 크네요', chv: ['To thật đấy!', 'sai', 'sai', 'sai'] }
    ]
  },
  g_seumnida: {
    r: 'hanok', title: '-(스)ㅂ니다 / -(스)ㅂ니까?', mean: 'đuôi câu trang trọng',
    rows: [['한옥 민박입니다', 'hanok minbagimnida', 'Đây là nhà nghỉ hanok'], ['처음 뵙겠습니다', 'cheoeum boepgetseumnida', 'Rất hân hạnh được gặp (lần đầu)'], ['저는 베트남에서 왔습니다', 'jeoneun beteunameseo watseumnida', 'Tôi đến từ Việt Nam'], ['감사합니다', 'gamsahamnida', 'Cảm ơn'], ['어디에서 왔습니까?', 'eodieseo watseumnikka?', 'Bạn từ đâu đến?']],
    text: 'Đuôi trang trọng dùng khi gặp lần đầu, nói với khách, trong tin tức, thông báo. Bỏ 다: không có phụ âm cuối thì thêm ㅂ니다 (가다 → 갑니다), có phụ âm cuối thì thêm 습니다 (먹다 → 먹습니다). Câu hỏi đổi thành ㅂ니까? / 습니까?. Danh từ + 입니다. Câu quen thuộc 감사합니다, 죄송합니다 chính là đuôi này.',
    drill: [
      { ins: 'Từ gốc 먹다 (ăn): dạng trang trọng', ch: ['먹습니다', '먹ㅂ니다', '먹니다', '먹어습니다'], a: 0, vi: '먹 có phụ âm cuối → 먹습니다', chv: ['ăn (trang trọng)', 'sai: có phụ âm cuối thì thêm 습니다', 'sai', 'sai'] },
      { ins: 'Từ gốc 가다 (đi): hỏi trang trọng “Anh đi đâu ạ?”', ch: ['어디에 갑니까?', '어디에 갑니다.', '어디에 가습니까?', '어디에 갔어요.'], a: 0, vi: '가 không có phụ âm cuối → 갑니까?', chv: ['Anh đi đâu ạ? (trang trọng)', 'sai: câu hỏi dùng 니까?', 'sai: không có phụ âm cuối thì thêm ㅂ니까', 'Tôi đã đi đâu đó.'] }
    ]
  },
  g_deusida: {
    r: 'hanok', title: 'Kính ngữ riêng: 드세요 · 주무세요 · 계세요', mean: 'từ riêng để kính trọng người lớn',
    rows: [['차 좀 드세요', 'cha jom deuseyo', 'Mời ông bà dùng trà'], ['안녕히 주무세요', 'annyeonghi jumuseyo', 'Chúc ông bà ngủ ngon'], ['할머니는 방에 계세요', 'halmeonineun bange gyeseyo', 'Bà đang ở trong phòng'], ['저녁 드셨어요?', 'jeonyeok deusyeosseoyo?', 'Ông bà đã dùng bữa tối chưa ạ?'], ['네, 먹었어요', 'ne, meogeosseoyo', 'Rồi, cháu ăn rồi (nói về mình)']],
    text: 'Vài động từ không thêm -(으)세요 như thường mà có từ kính ngữ riêng: 먹다, 마시다 → 드시다 (드세요), 자다 → 주무시다 (주무세요), 있다 (ở) → 계시다 (계세요). 안녕히 계세요 ở Vùng 1 nghĩa đen là “xin hãy ở lại bình an”. Quá khứ: 드셨어요, 주무셨어요. Nói về mình thì dùng từ thường: 먹었어요, 잤어요.',
    drill: [
      { ins: 'Mời bà ăn cơm thế nào cho lễ phép?', ch: ['할머니, 밥 드세요.', '할머니, 밥 먹어.', '할머니, 밥 주무세요.', '할머니, 밥 계세요.'], a: 0, vi: 'Ăn → kính ngữ 드세요', chv: ['Bà ơi, bà ăn cơm đi ạ.', 'Bà ơi, ăn cơm đi. (trống không)', 'sai: 주무세요 là ngủ', 'sai: 계세요 là ở'] },
      { ins: 'Chọn từ đúng', ko: '할아버지는 지금 방에서 (  ). 조용히 하세요.', ch: ['주무세요', '자요', '드세요', '먹어요'], a: 0, vi: 'Nói về ông đang ngủ → 주무세요', pv: 'Ông đang (  ) trong phòng. Hãy giữ yên lặng.', chv: ['ngủ (kính ngữ)', 'ngủ (thường)', 'ăn (kính ngữ)', 'ăn (thường)'] }
    ]
  }
});

TESTS.hanok = [
  { sec: 'nghe', audio: '설날에 뭐 해요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['떡국을 먹고 세배를 해요.', '설날이에요.', '네, 해요.', '한복이 예뻐요.'], a: 0, vi: 'Hỏi làm gì ngày Tết → kể việc làm.', pv: 'Ngày Tết bạn làm gì?', chv: ['Ăn canh bánh gạo và lạy chúc Tết.', 'Là ngày Tết.', 'Vâng, tôi làm.', 'Hanbok đẹp.'] },
  { sec: 'nghe', audio: '기분이 어때요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['정말 기뻐요.', '기분이에요.', '네, 어때요.', '기분을 좋아해요.'], a: 0, vi: 'Hỏi tâm trạng → nói cảm xúc.', pv: 'Bạn thấy trong lòng thế nào?', chv: ['Vui lắm.', 'Là tâm trạng.', 'Vâng, thế nào.', '(sai nghĩa)'] },
  { sec: 'nghe', audio: '맛이 어때요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['조금 짜요.', '맛이에요.', '네, 먹었어요.', '냄비예요.'], a: 0, vi: 'Hỏi vị → nói vị món ăn.', pv: 'Vị thế nào?', chv: ['Hơi mặn.', 'Là vị.', 'Vâng, tôi ăn rồi.', 'Là cái nồi.'] },
  { sec: 'nghe', audio: '한복을 입어 봤어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['아니요, 아직 안 입어 봤어요.', '한복을 입어 보세요.', '한복 가게예요.', '한복이 커요.'], a: 0, vi: 'Hỏi kinh nghiệm → 네, -아/어 봤어요 / 아니요, 안 -아/어 봤어요.', pv: 'Bạn đã mặc hanbok bao giờ chưa?', chv: ['Chưa, tôi chưa mặc thử bao giờ.', 'Bạn mặc thử hanbok đi.', 'Là cửa hàng hanbok.', 'Hanbok rộng.'] },
  { sec: 'nghe', audio: '왜 피곤해요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['어제 많이 걸어서요.', '네, 피곤해요.', '피곤하지 마세요.', '내일 피곤할 거예요.'], a: 0, vi: 'Hỏi 왜 → trả lời lý do bằng -아/어서(요).', pv: 'Sao bạn mệt?', chv: ['Vì hôm qua tôi đi bộ nhiều.', 'Vâng, tôi mệt.', '(sai)', 'Mai tôi sẽ mệt.'] },
  { sec: 'nghe', audio: '지금 엄마는 부엌에서 비빔밥을 만들고 있어요.', ins: 'Mẹ đang làm gì?', ch: ['Đang làm cơm trộn', 'Đang ăn cơm trộn', 'Đang đi chợ', 'Đang ngủ'], a: 0, vi: '만들고 있어요 = đang làm', pv: 'Bây giờ mẹ đang làm cơm trộn trong bếp.' },
  { sec: 'đọc', ko: '추석 때 가족들이 모두 고향에 와요. 같이 송편을 만들어요.', ins: 'Dịp Chuseok gia đình làm gì?', ch: ['Cùng làm bánh songpyeon', 'Cùng ăn canh bánh gạo', 'Đi du lịch nước ngoài', 'Mặc hanbok đi học'], a: 0, vi: '같이 송편을 만들어요 = cùng làm bánh songpyeon.', pv: 'Dịp Chuseok cả nhà đều về quê. Mọi người cùng làm bánh songpyeon.' },
  { sec: 'đọc', ko: '가: 이 김치 좀 (    ).\n나: 와, 정말 맛있네요!', ins: 'Chọn từ điền vào chỗ trống.', ch: ['먹어 보세요', '먹고 있어요', '먹어 봤어요', '먹지 마세요'], a: 0, vi: 'Mời ăn thử → -아/어 보세요.', pv: 'A: Bạn (  ) kimchi này.  B: Ôi, ngon thật đấy!', chv: ['ăn thử xem', 'đang ăn', 'đã từng ăn', 'đừng ăn'] },
  { sec: 'đọc', ko: '저는 어제 잠을 못 자서 오늘 너무 피곤합니다.', ins: 'Câu nào đúng?', ch: ['Hôm nay người này rất mệt', 'Hôm qua người này ngủ ngon', 'Hôm nay người này rất vui', 'Hôm qua người này đi ngủ sớm'], a: 0, vi: '피곤합니다 = mệt (trang trọng).', pv: 'Hôm qua tôi không ngủ được nên hôm nay mệt quá.' },
  { sec: 'đọc', ko: '할머니는 지금 방에서 (    ). 조용히 하세요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['주무세요', '자요', '먹어요', '드셨어요'], a: 0, vi: 'Nói về bà đang ngủ → kính ngữ 주무세요.', pv: 'Bà đang (  ) trong phòng. Hãy giữ yên lặng.', chv: ['ngủ (kính ngữ)', 'ngủ (thường)', 'ăn (thường)', 'đã dùng bữa (kính ngữ)'] }
];

Object.assign(NPCS, {
  sunja: { name: 'Bà Sunja', ko: '순자 할머니', topic: 'holiday' },
  oksun: { name: 'Cô Oksun', ko: '비빔밥집 사장님 옥순', topic: 'cook' },
  jiho: { name: 'Bé Jiho', ko: '어린이 지호', topic: 'feel' },
  han: { name: 'Ông Han', ko: '민박 주인 한 할아버지', topic: 'guest' },
  bae: { name: 'Nghệ nhân Bae', ko: '부채 장인 배 선생님', topic: 'test' }
});

QUEST.done_city = { text: 'Đi tàu KTX xuống Jeonju: Làng Hanok', npc: null };
Object.assign(QUEST, {
  holiday: { text: 'Bà Sunja kể chuyện ngày Tết bên sân chum tương', npc: 'sunja' },
  cook: { text: 'Học làm cơm trộn ở quán của cô Oksun', npc: 'oksun' },
  feel: { text: 'Bé Jiho đang khóc dưới cây hồng', npc: 'jiho' },
  guest: { text: 'Nghỉ lại nhà hanok của ông Han', npc: 'han' },
  test_hanok: { text: 'Thi thử với nghệ nhân Bae ở đình bên hồ sen', npc: 'bae' },
  done_hanok: { text: 'Vùng 8 sắp mở. Ôn từ và ngữ pháp trong Sổ từ nhé', npc: null }
});

TEST_INTRO.hanok = [
  { s: 'npc', ko: '어서 와요. 나는 부채 장인 배예요.', rom: 'eoseo wayo. naneun buchae jangin baeyeyo.', vi: 'Chào cháu. Ta là Bae, nghệ nhân làm quạt.' },
  { s: 'npc', ko: '시험을 잘 보면 부채를 줄게요.', rom: 'siheomeul jal bomyeon buchaereul julgeyo.', vi: 'Cháu làm tốt bài thi thử thì ta tặng cái quạt. 6 câu nghe, 4 câu đọc, giống đề TOPIK I.' }
];
