// Hàn Du Ký — Vùng 4: Công viên sông Hàn (TOPIK 1). Thời tiết và mùa, sở thích, cơ thể và sức khoẻ, hẹn gặp và gọi điện
REGIONS.river = { n: 4, name: 'Công viên sông Hàn', ko: '한강 공원', short: 'Sông Hàn', topics: ['weather', 'hobby', 'body', 'plan'], test: 'min', explore: 'riverside', spawn: [130, 600] };
REGION_ORDER.push('river');
Object.assign(TOPIC_NAME, { weather: 'Thời tiết và mùa', hobby: 'Sở thích', body: 'Cơ thể và sức khoẻ', plan: 'Hẹn gặp, gọi điện', riverside: 'Khám phá bờ sông' });
Object.assign(TOPIC_KO, { weather: '날씨', hobby: '취미', body: '몸과 건강', plan: '약속', riverside: '한강' });

Object.assign(W, {
  // ── Thời tiết và mùa ──
  nalssi: { ko: '날씨', rom: 'nalssi', vi: 'Thời tiết', t: 'weather', ic: 'i:weather' },
  malgayo: { ko: '맑아요', rom: 'malgayo', vi: 'Trời quang, nắng đẹp', t: 'weather', ic: 'i:sun' },
  heuryeoyo: { ko: '흐려요', rom: 'heuryeoyo', vi: 'Trời âm u, nhiều mây', t: 'weather', ic: 'i:cloud' },
  biwayo: { ko: '비가 와요', rom: 'biga wayo', vi: 'Trời mưa', t: 'weather', ic: 'i:rain' },
  nunwayo: { ko: '눈이 와요', rom: 'nuni wayo', vi: 'Tuyết rơi', t: 'weather', ic: 'i:snow' },
  baram: { ko: '바람이 불어요', rom: 'barami bureoyo', vi: 'Gió thổi, có gió', t: 'weather', ic: 'i:wind' },
  deowoyo: { ko: '더워요', rom: 'deowoyo', vi: 'Nóng', t: 'weather' },
  chuwoyo: { ko: '추워요', rom: 'chuwoyo', vi: 'Lạnh', t: 'weather' },
  ttatteut: { ko: '따뜻해요', rom: 'ttatteuthaeyo', vi: 'Ấm áp', t: 'weather' },
  siwon: { ko: '시원해요', rom: 'siwonhaeyo', vi: 'Mát mẻ', t: 'weather' },
  bom: { ko: '봄', rom: 'bom', vi: 'Mùa xuân', t: 'weather', ic: 'i:spring' },
  yeoreum: { ko: '여름', rom: 'yeoreum', vi: 'Mùa hè', t: 'weather', ic: 'i:summer' },
  gaeul: { ko: '가을', rom: 'gaeul', vi: 'Mùa thu', t: 'weather', ic: 'i:autumn' },
  gyeoul: { ko: '겨울', rom: 'gyeoul', vi: 'Mùa đông', t: 'weather', ic: 'i:winter' },
  gyejeol: { ko: '계절', rom: 'gyejeol', vi: 'Mùa (trong năm)', t: 'weather' },
  eoneu: { ko: '어느', rom: 'eoneu', vi: 'Nào (cái nào, mùa nào…)', t: 'weather' },
  usan: { ko: '우산', rom: 'usan', vi: 'Cái ô, cái dù', t: 'weather', ic: 'i:umbrella' },
  s_eottae: { ko: '오늘 날씨가 어때요?', rom: 'oneul nalssiga eottaeyo?', vi: 'Hôm nay thời tiết thế nào?', t: 'weather' },
  s_malgo: { ko: '날씨가 맑고 따뜻해요.', rom: 'nalssiga malgo ttatteuthaeyo.', vi: 'Trời quang và ấm.', t: 'weather' },
  s_gyejeol: { ko: '어느 계절을 좋아해요?', rom: 'eoneu gyejeoreul joahaeyo?', vi: 'Bạn thích mùa nào?', t: 'weather' },
  s_bom: { ko: '저는 봄을 좋아해요.', rom: 'jeoneun bomeul joahaeyo.', vi: 'Tôi thích mùa xuân.', t: 'weather' },

  // ── Sở thích ──
  chwimi: { ko: '취미', rom: 'chwimi', vi: 'Sở thích', t: 'hobby' },
  norae: { ko: '노래', rom: 'norae', vi: 'Bài hát', t: 'hobby', ic: 'i:sing' },
  noraehae: { ko: '노래해요', rom: 'noraehaeyo', vi: 'Hát', t: 'hobby' },
  chum: { ko: '춤을 춰요', rom: 'chumeul chwoyo', vi: 'Nhảy, múa', t: 'hobby', ic: 'i:dance' },
  eumak: { ko: '음악', rom: 'eumak', vi: 'Âm nhạc', t: 'hobby', ic: 'i:music' },
  deureoyo: { ko: '들어요', rom: 'deureoyo', vi: 'Nghe', t: 'hobby' },
  gita: { ko: '기타', rom: 'gita', vi: 'Đàn ghi-ta', t: 'hobby', ic: 'i:guitar' },
  piano: { ko: '피아노', rom: 'piano', vi: 'Đàn piano', t: 'hobby', ic: 'i:piano' },
  chyeoyo: { ko: '쳐요', rom: 'chyeoyo', vi: 'Chơi (đàn), đánh', t: 'hobby' },
  geurim: { ko: '그림을 그려요', rom: 'geurimeul geuryeoyo', vi: 'Vẽ tranh', t: 'hobby', ic: 'i:paint' },
  sajinjjik: { ko: '사진을 찍어요', rom: 'sajineul jjigeoyo', vi: 'Chụp ảnh', t: 'hobby', ic: 'i:camera' },
  chukgu: { ko: '축구', rom: 'chukgu', vi: 'Bóng đá', t: 'hobby', ic: 'i:soccer' },
  suyeong: { ko: '수영', rom: 'suyeong', vi: 'Bơi lội', t: 'hobby', ic: 'i:swim' },
  deungsan: { ko: '등산', rom: 'deungsan', vi: 'Leo núi', t: 'hobby', ic: 'i:hiking' },
  yori: { ko: '요리', rom: 'yori', vi: 'Nấu ăn', t: 'hobby', ic: 'i:cooking' },
  jalhae: { ko: '잘해요', rom: 'jalhaeyo', vi: 'Giỏi, làm tốt', t: 'hobby' },
  mothae: { ko: '못해요', rom: 'motaeyo', vi: 'Không giỏi, không làm được', t: 'hobby' },
  baewoyo: { ko: '배워요', rom: 'baewoyo', vi: 'Học (một môn, một kỹ năng)', t: 'hobby' },
  gachi: { ko: '같이', rom: 'gachi', vi: 'Cùng nhau', t: 'hobby' },
  s_chwimi: { ko: '취미가 뭐예요?', rom: 'chwimiga mwoyeyo?', vi: 'Sở thích của bạn là gì?', t: 'hobby' },
  s_gosipeo: { ko: '저도 배우고 싶어요.', rom: 'jeodo baeugo sipeoyo.', vi: 'Tôi cũng muốn học.', t: 'hobby' },
  s_jumalhaess: { ko: '주말에 뭐 했어요?', rom: 'jumare mwo haesseoyo?', vi: 'Cuối tuần bạn đã làm gì?', t: 'hobby' },
  s_deungsan: { ko: '등산을 했어요.', rom: 'deungsaneul haesseoyo.', vi: 'Tôi đã đi leo núi.', t: 'hobby' },

  // ── Cơ thể và sức khoẻ ──
  mom: { ko: '몸', rom: 'mom', vi: 'Cơ thể', t: 'body' },
  meori: { ko: '머리', rom: 'meori', vi: 'Đầu; tóc', t: 'body', ic: 'i:head' },
  nun_e: { ko: '눈', rom: 'nun', vi: 'Mắt', t: 'body', ic: 'i:eye' },
  ko_n: { ko: '코', rom: 'ko', vi: 'Mũi', t: 'body', ic: 'i:nose' },
  ip: { ko: '입', rom: 'ip', vi: 'Miệng', t: 'body', ic: 'i:mouth' },
  gwi: { ko: '귀', rom: 'gwi', vi: 'Tai', t: 'body', ic: 'i:ear' },
  son: { ko: '손', rom: 'son', vi: 'Bàn tay', t: 'body', ic: 'i:hand' },
  bal: { ko: '발', rom: 'bal', vi: 'Bàn chân', t: 'body', ic: 'i:foot' },
  bae: { ko: '배', rom: 'bae', vi: 'Bụng', t: 'body', ic: 'i:belly' },
  apayo: { ko: '아파요', rom: 'apayo', vi: 'Đau; bị ốm', t: 'body' },
  gamgi: { ko: '감기', rom: 'gamgi', vi: 'Bệnh cảm', t: 'body', ic: 'i:sick' },
  yeolna: { ko: '열이 나요', rom: 'yeori nayo', vi: 'Bị sốt', t: 'body', ic: 'i:fever' },
  yak: { ko: '약', rom: 'yak', vi: 'Thuốc', t: 'body', ic: 'i:medicine' },
  byeongwon: { ko: '병원', rom: 'byeongwon', vi: 'Bệnh viện, phòng khám', t: 'body', ic: 'i:hospital' },
  uisa: { ko: '의사', rom: 'uisa', vi: 'Bác sĩ', t: 'body', ic: 'p:doctor' },
  ganhosa: { ko: '간호사', rom: 'ganhosa', vi: 'Y tá', t: 'body', ic: 'p:nurse' },
  swieoyo: { ko: '쉬어요', rom: 'swieoyo', vi: 'Nghỉ ngơi', t: 'body' },
  s_eodiapa: { ko: '어디가 아파요?', rom: 'eodiga apayo?', vi: 'Bạn đau ở đâu?', t: 'body' },
  s_meori: { ko: '머리가 아파요.', rom: 'meoriga apayo.', vi: 'Tôi đau đầu.', t: 'body' },
  s_yak: { ko: '이 약을 드세요.', rom: 'i yageul deuseyo.', vi: 'Hãy uống thuốc này.', t: 'body' },
  s_swi: { ko: '푹 쉬세요.', rom: 'puk swiseyo.', vi: 'Hãy nghỉ ngơi cho khoẻ.', t: 'body' },

  // ── Hẹn gặp, gọi điện ──
  yeoboseyo: { ko: '여보세요', rom: 'yeoboseyo', vi: 'A lô (khi nghe điện thoại)', t: 'plan' },
  jeonhwa: { ko: '전화해요', rom: 'jeonhwahaeyo', vi: 'Gọi điện thoại', t: 'plan' },
  hyudaepon: { ko: '휴대폰', rom: 'hyudaepon', vi: 'Điện thoại di động', t: 'plan', ic: 'i:phone' },
  jeonhwabeonho: { ko: '전화번호', rom: 'jeonhwabeonho', vi: 'Số điện thoại', t: 'plan' },
  yaksok: { ko: '약속', rom: 'yaksok', vi: 'Cuộc hẹn, lời hẹn', t: 'plan', ic: 'i:calendar' },
  eonje: { ko: '언제', rom: 'eonje', vi: 'Khi nào', t: 'plan' },
  sigan: { ko: '시간 있어요?', rom: 'sigan isseoyo?', vi: 'Bạn có rảnh không? (có thời gian không)', t: 'plan' },
  jowa: { ko: '좋아요', rom: 'joayo', vi: 'Được đấy, hay đấy', t: 'plan' },
  mianhae: { ko: '미안해요', rom: 'mianhaeyo', vi: 'Xin lỗi (thân mật)', t: 'plan' },
  daeume: { ko: '다음에', rom: 'daeume', vi: 'Lần sau', t: 'plan' },
  gidaryeo: { ko: '기다려요', rom: 'gidaryeoyo', vi: 'Đợi, chờ', t: 'plan' },
  neujeo: { ko: '늦어요', rom: 'neujeoyo', vi: 'Muộn, trễ', t: 'plan' },
  chikin: { ko: '치킨', rom: 'chikin', vi: 'Gà rán', t: 'plan', ic: 'i:chicken' },
  s_sigan: { ko: '토요일에 시간 있어요?', rom: 'toyoire sigan isseoyo?', vi: 'Thứ Bảy bạn có rảnh không?', t: 'plan' },
  s_gachi: { ko: '같이 자전거를 탈까요?', rom: 'gachi jajeongeoreul talkkayo?', vi: 'Mình cùng đạp xe nhé?', t: 'plan' },
  s_joayo: { ko: '좋아요. 몇 시에 만날까요?', rom: 'joayo. myeot sie mannalkkayo?', vi: 'Được. Mấy giờ mình gặp nhau?', t: 'plan' },
  s_mian: { ko: '미안하지만 약속이 있어요.', rom: 'mianhajiman yaksogi isseoyo.', vi: 'Xin lỗi nhưng tôi có hẹn rồi.', t: 'plan' },
  s_daeum: { ko: '다음에 같이 가요.', rom: 'daeume gachi gayo.', vi: 'Lần sau mình cùng đi nhé.', t: 'plan' },

  // ── Khám phá bờ sông ──
  h_hangang: { ko: '한강', rom: 'hangang', vi: 'Sông Hàn (sông lớn ở Seoul)', t: 'riverside' },
  h_gongwon: { ko: '공원', rom: 'gongwon', vi: 'Công viên', t: 'riverside' },
  h_maejeom: { ko: '매점', rom: 'maejeom', vi: 'Quầy bán đồ ăn vặt', t: 'riverside' },
  h_annaeso: { ko: '안내소', rom: 'annaeso', vi: 'Quầy thông tin', t: 'riverside' },
  h_bunsu: { ko: '분수', rom: 'bunsu', vi: 'Đài phun nước', t: 'riverside' },
  h_jajeongeogil: { ko: '자전거 길', rom: 'jajeongeo gil', vi: 'Đường dành cho xe đạp', t: 'riverside' },
  h_yuramseon: { ko: '유람선', rom: 'yuramseon', vi: 'Du thuyền, tàu chở khách ngắm cảnh', t: 'riverside' },
  h_yeon: { ko: '연', rom: 'yeon', vi: 'Con diều', t: 'riverside' },
  h_tenteu: { ko: '텐트', rom: 'tenteu', vi: 'Cái lều', t: 'riverside' },
  h_sseuregi: { ko: '쓰레기통', rom: 'sseuregitong', vi: 'Thùng rác', t: 'riverside' },
  h_geumji: { ko: '수영 금지', rom: 'suyeong geumji', vi: 'Cấm bơi', t: 'riverside' },
  h_ori: { ko: '오리', rom: 'ori', vi: 'Con vịt', t: 'riverside' }
});

Object.assign(TOPICS, {
  weather: {
    npc: 'oh',
    steps: [
      { s: 'npc', ko: '허허, 바람이 좋네요! 연을 날려요.', rom: 'heoheo, barami jonneyo! yeoneul nallyeoyo.', vi: 'Hà hà, gió thích quá! Ông đang thả diều.' },
      { r: [['안녕하세요, 할아버지!', 'annyeonghaseyo, harabeoji!', 'Cháu chào ông ạ!'], 'gaseyo', 'joesong'], ok: [0], h: 'Chào ông' },
      { s: 'npc', w: 's_eottae', pic: 'forecast' },
      { learn: ['nalssi', 'malgayo', 'heuryeoyo', 'biwayo', 'nunwayo', 'baram'] },
      { q: 'lp', w: 'malgayo' },
      { q: 'lp', w: 'biwayo' },
      { q: 'rp', w: 'nunwayo' },
      { q: 'lv', w: 'heuryeoyo' },
      { q: 'lk', w: 'baram' },
      { learn: ['deowoyo', 'chuwoyo', 'ttatteut', 'siwon'] },
      { q: 'lv', w: 'chuwoyo' },
      { q: 'rv', w: 'ttatteut' },
      { q: 'vk', w: 'deowoyo' },
      { gram: 'g_bieup' },
      { learn: ['bom', 'yeoreum', 'gaeul', 'gyeoul', 'gyejeol'] },
      { q: 'lp', w: 'gaeul' },
      { q: 'rp', w: 'gyeoul' },
      { q: 'lv', w: 'yeoreum' },
      { q: 'mc', ins: 'Mùa nào ấm áp và có hoa anh đào nở?', ch: ['봄', '여름', '가을', '겨울'], a: 0, vi: '봄 = mùa xuân', chv: ['Mùa xuân', 'Mùa hè', 'Mùa thu', 'Mùa đông'] },
      { gram: 'g_go' },
      { learn: ['eoneu', 'usan'] },
      { s: 'npc', w: 's_gyejeol' },
      { r: ['s_bom', ['봄이에요.', 'bomieyo.', 'Là mùa xuân.', 'Ông hỏi bạn thích mùa nào'], 'aniyo'], ok: [0], h: 'Nói bạn thích mùa xuân' },
      { q: 'build', w: 's_malgo', tiles: ['날씨가', '맑고', '따뜻해요'], extra: ['맑아요'] },
      { q: 'mc', ins: 'Mùa hè ở Hà Nội thế nào?', ko: '하노이는 여름에 아주 더워요. 그리고 비가 많이 와요.', ch: ['Rất nóng và mưa nhiều', 'Lạnh và có tuyết', 'Mát và nắng nhẹ', 'Ấm và có gió'], a: 0, vi: '아주 더워요 = rất nóng, 비가 많이 와요 = mưa nhiều', pv: 'Hà Nội mùa hè rất nóng. Và mưa nhiều.' },
      { q: 'mc', ins: 'Nghe: ngày mai thời tiết thế nào?', audio: '내일은 비가 와요. 우산이 있어요?', ch: ['Trời mưa', 'Tuyết rơi', 'Trời nắng', 'Trời lạnh'], a: 0, vi: '비가 와요 = trời mưa', pv: 'Ngày mai trời mưa. Bạn có ô không?' },
      { q: 'type', w: 'usan' },
      { q: 'dict', w: 'bom' },
      { s: 'npc', ko: '바람이 불어요! 연이 높이 날아요!', rom: 'barami bureoyo! yeoni nopi narayo!', vi: 'Gió thổi rồi! Diều bay cao quá!' },
      { r: [['와, 정말 높아요!', 'wa, jeongmal nopayo!', 'Oa, cao thật!'], ['추워요?', 'chuwoyo?', 'Ông có lạnh không ạ?', 'Ông đang vui vì diều bay cao'], 'joesong'], ok: [0], h: 'Khen con diều' }
    ]
  },

  hobby: {
    npc: 'hyun',
    steps: [
      { s: 'npc', ko: '안녕하세요! 제 노래 어땠어요?', rom: 'annyeonghaseyo! je norae eottaesseoyo?', vi: 'Xin chào! Bài hát của tôi thế nào?' },
      { r: [['정말 좋았어요!', 'jeongmal joasseoyo!', 'Hay lắm ạ!'], ['노래예요.', 'noraeyeyo.', 'Là bài hát.', 'Anh ấy hỏi bạn thấy bài hát thế nào'], 'gyeseyo'], ok: [0], h: 'Khen bài hát' },
      { s: 'npc', w: 's_chwimi' },
      { learn: ['chwimi', 'norae', 'noraehae', 'chum', 'eumak', 'deureoyo'] },
      { q: 'lv', w: 'noraehae' },
      { q: 'lp', w: 'chum' },
      { q: 'rp', w: 'eumak' },
      { q: 'lk', w: 'deureoyo' },
      { learn: ['gita', 'piano', 'chyeoyo', 'geurim', 'sajinjjik'] },
      { q: 'lp', w: 'gita' },
      { q: 'rp', w: 'piano' },
      { q: 'lp', w: 'geurim' },
      { q: 'rv', w: 'sajinjjik' },
      { learn: ['chukgu', 'suyeong', 'deungsan', 'yori', 'jalhae', 'mothae'] },
      { q: 'lp', w: 'suyeong' },
      { q: 'rp', w: 'deungsan' },
      { q: 'lp', w: 'yori' },
      { q: 'lv', w: 'mothae' },
      { s: 'npc', ko: '제 취미는 기타예요. 기타를 칠 수 있어요?', rom: 'je chwimineun gitayeyo. gitareul chil su isseoyo?', vi: 'Sở thích của tôi là đàn ghi-ta. Bạn chơi ghi-ta được không?' },
      { gram: 'g_su' },
      { r: [['아니요, 못 쳐요.', 'aniyo, mot chyeoyo.', 'Không, tôi không chơi được.'], ['네, 기타예요.', 'ne, gitayeyo.', 'Vâng, là đàn ghi-ta.', 'Anh ấy hỏi bạn có chơi được không'], 'gamsa'], ok: [0], h: 'Nói bạn không chơi được' },
      { learn: ['baewoyo', 'gachi'] },
      { gram: 'g_gosipeo' },
      { s: 'npc', ko: '같이 배워요! 어렵지 않아요.', rom: 'gachi baewoyo! eoryeopji anayo.', vi: 'Cùng học đi! Không khó đâu.' },
      { r: ['s_gosipeo', ['기타를 좋아해요?', 'gitareul joahaeyo?', 'Bạn thích ghi-ta không?', 'Hãy nói bạn muốn học'], 'aniyo'], ok: [0], h: 'Nói bạn cũng muốn học' },
      { s: 'npc', w: 's_jumalhaess' },
      { gram: 'g_past' },
      { r: ['s_deungsan', ['등산해요.', 'deungsanhaeyo.', 'Tôi leo núi.', 'Anh ấy hỏi cuối tuần trước, hãy dùng thì quá khứ'], ['등산할 수 있어요.', 'deungsanhal su isseoyo.', 'Tôi leo núi được.']], ok: [0], h: 'Nói bạn đã đi leo núi' },
      { q: 'build', w: 's_gosipeo', tiles: ['저도', '배우고', '싶어요'], extra: ['배워요'] },
      { q: 'mc', ins: 'Người này không giỏi môn gì?', ko: '저는 수영을 좋아해요. 그런데 축구는 못해요.', ch: ['Bóng đá', 'Bơi lội', 'Leo núi', 'Nấu ăn'], a: 0, vi: '축구는 못해요 = bóng đá thì không giỏi', pv: 'Tôi thích bơi. Nhưng bóng đá thì tôi không giỏi.' },
      { q: 'type', w: 'chwimi' },
      { q: 'dict', w: 'norae' },
      { s: 'npc', ko: '같이 노래해요!', rom: 'gachi noraehaeyo!', vi: 'Mình cùng hát nào!' },
      { r: [['좋아요!', 'joayo!', 'Hay đấy!'], ['노래예요.', 'noraeyeyo.', 'Là bài hát.', 'Anh ấy rủ bạn cùng hát'], 'joesong'], ok: [0], h: 'Đồng ý hát cùng' }
    ]
  },

  body: {
    npc: 'nurse',
    steps: [
      { s: 'npc', ko: '어서 오세요. 여기는 의무실이에요.', rom: 'eoseo oseyo. yeogineun uimusirieyo.', vi: 'Mời vào. Đây là trạm y tế của công viên.' },
      { s: 'npc', w: 's_eodiapa' },
      { learn: ['mom', 'meori', 'nun_e', 'ko_n', 'ip', 'gwi'] },
      { q: 'lp', w: 'meori' },
      { q: 'lp', w: 'nun_e' },
      { q: 'rp', w: 'ko_n' },
      { q: 'lp', w: 'gwi' },
      { q: 'lk', w: 'ip' },
      { learn: ['son', 'bal', 'bae', 'apayo'] },
      { q: 'lp', w: 'son' },
      { q: 'rp', w: 'bal' },
      { q: 'lv', w: 'bae' },
      { r: ['s_meori', ['머리예요.', 'meoriyeyo.', 'Là cái đầu.', 'Cô hỏi bạn đau ở đâu'], 'gwaenchana'], ok: [0], h: 'Nói bạn đau đầu' },
      { learn: ['gamgi', 'yeolna', 'yak', 'byeongwon', 'uisa', 'ganhosa'] },
      { q: 'lp', w: 'gamgi' },
      { q: 'rp', w: 'yak' },
      { q: 'lp', w: 'byeongwon' },
      { q: 'rv', w: 'uisa' },
      { s: 'npc', ko: '감기예요. 열이 나요?', rom: 'gamgiyeyo. yeori nayo?', vi: 'Cháu bị cảm rồi. Có sốt không?' },
      { r: [['네, 열이 나요.', 'ne, yeori nayo.', 'Vâng, cháu bị sốt.'], ['네, 열이에요.', 'ne, yeorieyo.', 'Vâng, là số mười.', '열 ở đây là “sốt”: nói 열이 나요'], 'gamsa'], ok: [0], h: 'Nói bạn bị sốt' },
      { gram: 'g_seyo' },
      { s: 'npc', w: 's_yak' },
      { learn: ['swieoyo'] },
      { s: 'npc', w: 's_swi' },
      { gram: 'g_jima' },
      { q: 'mc', ins: 'Nghe: cô y tá dặn gì?', audio: '찬 물을 마시지 마세요. 그리고 푹 쉬세요.', ch: ['Đừng uống nước lạnh, nghỉ cho khoẻ', 'Uống nhiều nước lạnh', 'Đi bơi cho khoẻ', 'Đừng nghỉ ngơi'], a: 0, vi: '마시지 마세요 = đừng uống, 푹 쉬세요 = nghỉ cho khoẻ', pv: 'Đừng uống nước lạnh. Và hãy nghỉ ngơi cho khoẻ.' },
      { q: 'build', w: 's_meori', tiles: ['머리가', '아파요'], extra: ['머리를'] },
      { q: 'mc', ins: 'Người này bị làm sao?', ko: '어제 비가 왔어요. 오늘 감기에 걸렸어요. 열이 나요.', ch: ['Bị cảm và sốt', 'Đau chân', 'Đau bụng', 'Đau mắt'], a: 0, vi: '감기에 걸렸어요 = bị cảm, 열이 나요 = bị sốt', pv: 'Hôm qua trời mưa. Hôm nay tôi bị cảm. Tôi bị sốt.' },
      { q: 'type', w: 'yak' },
      { q: 'dict', w: 'meori' },
      { s: 'npc', ko: '빨리 나으세요!', rom: 'ppalli naeuseyo!', vi: 'Mau khỏi bệnh nhé!' },
      { r: [['감사합니다!', 'gamsahamnida!', 'Cảm ơn cô ạ!'], ['아파요.', 'apayo.', 'Đau ạ.', 'Cô chúc bạn mau khỏi'], 'joesong'], ok: [0], h: 'Cảm ơn cô y tá' }
    ]
  },

  plan: {
    npc: 'sora',
    steps: [
      { s: 'npc', ko: '안녕하세요! 저는 소라예요. 이 근처에 살아요.', rom: 'annyeonghaseyo! jeoneun sorayeyo. i geuncheoe sarayo.', vi: 'Chào bạn! Mình là Sora. Mình sống gần đây.' },
      { r: [['안녕하세요! 저는 {Nieyo}.', 'annyeonghaseyo! jeoneun {Nrieyo}.', 'Xin chào! Mình là {Nv}.'], 'gyeseyo', 'mianhae'], ok: [0], h: 'Chào và nói tên bạn' },
      { learn: ['yeoboseyo', 'jeonhwa', 'hyudaepon', 'jeonhwabeonho'] },
      { q: 'lp', w: 'hyudaepon' },
      { q: 'lv', w: 'yeoboseyo' },
      { q: 'rv', w: 'jeonhwabeonho' },
      { s: 'npc', ko: '전화번호가 뭐예요?', rom: 'jeonhwabeonhoga mwoyeyo?', vi: 'Số điện thoại của bạn là gì?', pic: 'phone' },
      { r: [['공일공 일이삼사 오육칠팔이에요.', 'gong-il-gong il-i-sam-sa o-yuk-chil-par-ieyo.', 'Là 010-1234-5678.'], ['휴대폰이에요.', 'hyudaeponieyo.', 'Là điện thoại.', 'Bạn ấy hỏi số điện thoại'], 'aniyo'], ok: [0], h: 'Đọc số điện thoại: số Hán-Hàn, số 0 đọc là 공' },
      { learn: ['yaksok', 'eonje', 'sigan', 'jowa'] },
      { q: 'lp', w: 'yaksok' },
      { q: 'rv', w: 'eonje' },
      { s: 'npc', w: 's_sigan' },
      { gram: 'g_kkayo' },
      { s: 'npc', w: 's_gachi' },
      { r: ['s_joayo', ['자전거예요.', 'jajeongeoyeyo.', 'Là xe đạp.', 'Bạn ấy rủ bạn đi xe đạp'], 'joesong'], ok: [0], h: 'Đồng ý và hỏi giờ gặp' },
      { s: 'npc', ko: '열 시 어때요? 역 앞에서 만나요.', rom: 'yeol si eottaeyo? yeok apeseo mannayo.', vi: '10 giờ được không? Gặp nhau trước ga nhé.' },
      { learn: ['mianhae', 'daeume', 'gidaryeo', 'neujeo', 'chikin'] },
      { q: 'lp', w: 'chikin' },
      { q: 'lv', w: 'neujeo' },
      { gram: 'g_jiman' },
      { r: ['s_mian', ['좋아요, 열 시에 만나요.', 'joayo, yeol sie mannayo.', 'Được, gặp lúc 10 giờ.', 'Lúc 10 giờ bạn có hẹn khác rồi'], ['미안하고 약속이 있어요.', 'mianhago yaksogi isseoyo.', '(sai) Xin lỗi và có hẹn.', 'Muốn nói “nhưng” thì dùng 지만']], ok: [0], h: 'Từ chối khéo: lúc 10 giờ bạn có hẹn khác' },
      { s: 'npc', ko: '그럼 열두 시는 어때요? 같이 치킨 먹어요!', rom: 'geureom yeoldu sineun eottaeyo? gachi chikin meogeoyo!', vi: 'Vậy 12 giờ thì sao? Mình cùng ăn gà rán nhé!' },
      { r: [['좋아요! 열두 시에 만나요.', 'joayo! yeoldu sie mannayo.', 'Được! Gặp nhau lúc 12 giờ.'], ['열두 명이에요.', 'yeoldu myeongieyo.', 'Là 12 người.', 'Bạn ấy đang nói về giờ hẹn'], 'gamsa'], ok: [0], h: 'Đồng ý gặp lúc 12 giờ' },
      { q: 'mc', ins: 'Nghe: Sora nói gì?', audio: '미안해요, 조금 늦어요. 십 분만 기다려 주세요.', ch: ['Đến muộn, xin đợi 10 phút', 'Không đến được nữa', 'Đến sớm 10 phút', 'Đổi sang ngày mai'], a: 0, vi: '늦어요 = muộn, 십 분만 기다려 주세요 = đợi mình 10 phút thôi', pv: 'Xin lỗi, mình đến muộn một chút. Đợi mình 10 phút nhé.' },
      { q: 'build', w: 's_daeum', tiles: ['다음에', '같이', '가요'], extra: ['갔어요'] },
      { q: 'type', w: 'yaksok' },
      { q: 'dict', w: 'jeonhwa' },
      { s: 'npc', ko: '토요일에 봐요!', rom: 'toyoire bwayo!', vi: 'Thứ Bảy gặp nhé!' },
      { r: [['네, 토요일에 봐요!', 'ne, toyoire bwayo!', 'Ừ, thứ Bảy gặp nhé!'], ['토요일이에요.', 'toyoirieyo.', 'Là thứ Bảy.', 'Hãy chào hẹn gặp lại'], 'mianhae'], ok: [0], h: 'Chào hẹn gặp lại' }
    ]
  }
});

Object.assign(GRAMMAR, {
  g_bieup: {
    r: 'river', title: 'Tính từ gốc ㅂ: 춥다 → 추워요', mean: 'ㅂ biến thành 워',
    rows: [['춥다 → 추워요', 'chupda → chuwoyo', 'Lạnh'], ['덥다 → 더워요', 'deopda → deowoyo', 'Nóng'], ['쉽다 → 쉬워요', 'swipda → swiwoyo', 'Dễ'], ['어렵다 → 어려워요', 'eoryeopda → eoryeowoyo', 'Khó'], ['가깝다 → 가까워요', 'gakkapda → gakkawoyo', 'Gần']],
    text: 'Nhiều tính từ có từ gốc tận cùng bằng ㅂ. Khi thêm đuôi 요, bỏ ㅂ rồi thêm 워요. Các từ 쉬워요, 어려워요, 가까워요 ở Vùng 3 cũng theo luật này.',
    drill: [
      { ins: 'Từ gốc 덥다 (nóng) đổi thành gì?', ch: ['더워요', '덥어요', '더요', '덥해요'], a: 0, vi: '덥다: bỏ ㅂ, thêm 워요 → 더워요', chv: ['Nóng', 'sai: ㅂ phải đổi thành 워', 'sai', 'sai'] },
      { ins: 'Từ gốc 맵다 (cay) đổi thành gì?', ch: ['매워요', '맵어요', '매요', '맵아요'], a: 0, vi: '맵다 → 매워요 (cay)', chv: ['Cay', 'sai: ㅂ phải đổi thành 워', 'sai', 'sai'] }
    ]
  },
  g_go: {
    r: 'river', title: '-고', mean: 'và; rồi (nối hai ý)',
    rows: [['맑고 따뜻해요', 'malgo ttatteuthaeyo', 'Trời quang và ấm'], ['춥고 바람이 불어요', 'chupgo barami bureoyo', 'Lạnh và có gió'], ['싸고 맛있어요', 'ssago masisseoyo', 'Rẻ và ngon'], ['밥을 먹고 커피를 마셔요', 'babeul meokgo keopireul masyeoyo', 'Ăn cơm rồi uống cà phê']],
    text: 'Bỏ 다 ở từ gốc rồi thêm 고 để nối hai ý: “và”, hoặc “rồi” khi kể việc theo thứ tự. Chỉ vế cuối mới có đuôi 요.',
    drill: [
      { ins: '“Trời lạnh và có gió” nói thế nào?', ch: ['춥고 바람이 불어요.', '추워요고 바람이 불어요.', '춥고 바람이에요.', '추웠어요 바람이 불어요.'], a: 0, vi: '춥다 → 춥고', chv: ['Lạnh và có gió.', 'sai: bỏ đuôi 요 trước 고', 'sai: “có gió” là 바람이 불어요', 'sai: thiếu 고 để nối'] },
      { ins: 'Chọn từ đúng', ko: '밥을 (  ) 학교에 가요.', ch: ['먹고', '먹어요', '먹을까요', '먹지 마세요'], a: 0, vi: 'Ăn cơm rồi đi học → 먹고', pv: 'Tôi ăn cơm (  ) đi học.', chv: ['ăn rồi', 'ăn', 'ăn nhé?', 'đừng ăn'] }
    ]
  },
  g_su: {
    r: 'river', title: '-(으)ㄹ 수 있어요 / 없어요', mean: 'có thể / không thể',
    rows: [['수영할 수 있어요', 'suyeonghal su isseoyo', 'Tôi bơi được'], ['기타를 칠 수 있어요', 'gitareul chil su isseoyo', 'Tôi chơi ghi-ta được'], ['한국어를 읽을 수 있어요', 'hangugeoreul ilgeul su isseoyo', 'Tôi đọc được tiếng Hàn'], ['오늘은 갈 수 없어요', 'oneureun gal su eopseoyo', 'Hôm nay tôi không đi được'], ['못 가요', 'mot gayo', 'Không đi được (nói gọn)']],
    text: 'Từ gốc không có phụ âm cuối thì thêm ㄹ 수 있어요 (가다 → 갈 수 있어요). Có phụ âm cuối thì thêm 을 수 있어요 (읽다 → 읽을 수 있어요). Không làm được thì đổi 있어요 thành 없어요, hoặc nói gọn: 못 + động từ.',
    drill: [
      { ins: 'Từ gốc 먹다 (ăn): “ăn được” nói thế nào?', ch: ['먹을 수 있어요', '먹ㄹ 수 있어요', '먹을 수 없어요', '먹고 싶어요'], a: 0, vi: '먹 có phụ âm cuối → 먹을 수 있어요', chv: ['Ăn được', 'sai: có phụ âm cuối thì thêm 을', 'Không ăn được', 'Muốn ăn'] },
      { ins: 'Chọn câu “Tôi không bơi được.”', ch: ['수영할 수 없어요.', '수영할 수 있어요.', '수영하고 싶어요.', '수영했어요.'], a: 0, vi: '없어요 = không thể', chv: ['Tôi không bơi được.', 'Tôi bơi được.', 'Tôi muốn bơi.', 'Tôi đã bơi.'] }
    ]
  },
  g_gosipeo: {
    r: 'river', title: '-고 싶어요', mean: 'muốn (làm gì)',
    rows: [['가고 싶어요', 'gago sipeoyo', 'Muốn đi'], ['먹고 싶어요', 'meokgo sipeoyo', 'Muốn ăn'], ['배우고 싶어요', 'baeugo sipeoyo', 'Muốn học'], ['보고 싶어요', 'bogo sipeoyo', 'Muốn xem; nhớ (ai đó)'], ['뭐 하고 싶어요?', 'mwo hago sipeoyo?', 'Bạn muốn làm gì?']],
    text: 'Bỏ 다 ở từ gốc rồi thêm 고 싶어요 để nói điều mình muốn làm. Dùng với động từ, không dùng với danh từ: muốn cà phê thì nói 커피를 마시고 싶어요.',
    drill: [
      { ins: 'Chọn câu “Tôi muốn uống cà phê.”', ch: ['커피를 마시고 싶어요.', '커피를 마셔요.', '커피가 싶어요.', '커피를 마셨어요.'], a: 0, vi: '마시다 → 마시고 싶어요', chv: ['Tôi muốn uống cà phê.', 'Tôi uống cà phê.', 'sai: 싶어요 phải đi sau động từ + 고', 'Tôi đã uống cà phê.'] }
    ]
  },
  g_past: {
    r: 'river', title: '-았어요 / -었어요 / -했어요', mean: 'đã (thì quá khứ)',
    rows: [['가요 → 갔어요', 'gayo → gasseoyo', 'Đã đi'], ['봐요 → 봤어요', 'bwayo → bwasseoyo', 'Đã xem'], ['먹어요 → 먹었어요', 'meogeoyo → meogeosseoyo', 'Đã ăn'], ['마셔요 → 마셨어요', 'masyeoyo → masyeosseoyo', 'Đã uống'], ['해요 → 했어요', 'haeyo → haesseoyo', 'Đã làm']],
    text: 'Lấy đuôi 아요 / 어요 / 해요 đã học ở Vùng 3, thay 요 bằng ㅆ어요: 가요 → 갔어요, 먹어요 → 먹었어요, 해요 → 했어요. Hỏi “đã làm gì?”: 뭐 했어요?',
    drill: [
      { ins: 'Chọn từ đúng', ko: '어제 영화를 (  ).', ch: ['봤어요', '봐요', '보고 싶어요', '볼 수 있어요'], a: 0, vi: '어제 (hôm qua) → thì quá khứ 봤어요', pv: 'Hôm qua tôi (  ) phim.', chv: ['đã xem', 'xem', 'muốn xem', 'xem được'] },
      { ins: 'Từ gốc 공부하다 ở thì quá khứ là gì?', ch: ['공부했어요', '공부해요', '공부하었어요', '공부할까요'], a: 0, vi: '하다 → 했어요', chv: ['Đã học', 'Học', 'sai: 하다 thành 했어요', 'Mình học nhé?'] }
    ]
  },
  g_seyo: {
    r: 'river', title: '-(으)세요', mean: 'hãy…, mời… (lịch sự)',
    rows: [['쉬세요', 'swiseyo', 'Hãy nghỉ ngơi (쉬다)'], ['가세요', 'gaseyo', 'Hãy đi (가다)'], ['앉으세요', 'anjeuseyo', 'Mời ngồi (앉다)'], ['읽으세요', 'ilgeuseyo', 'Hãy đọc (읽다)'], ['드세요', 'deuseyo', 'Mời ăn, mời uống (kính trọng)']],
    text: 'Bỏ 다 ở từ gốc. Không có phụ âm cuối thì thêm 세요, có phụ âm cuối thì thêm 으세요. Dùng để mời hay khuyên một cách lịch sự. Với 먹다, 마시다 người Hàn dùng từ kính trọng 드세요.',
    drill: [
      { ins: 'Từ gốc 앉다 (ngồi): “Mời ngồi.” nói thế nào?', ch: ['앉으세요.', '앉세요.', '앉아세요.', '앉았어요.'], a: 0, vi: '앉 có phụ âm cuối → 앉으세요', chv: ['Mời ngồi.', 'sai: có phụ âm cuối thì thêm 으세요', 'sai', 'Đã ngồi.'] },
      { ins: 'Bác sĩ khuyên người ốm câu nào?', ch: ['푹 쉬세요.', '푹 쉬었어요.', '푹 쉬고 싶어요.', '푹 쉴 수 없어요.'], a: 0, vi: '쉬세요 = hãy nghỉ ngơi', chv: ['Hãy nghỉ cho khoẻ.', 'Đã nghỉ khoẻ.', 'Muốn nghỉ khoẻ.', 'Không nghỉ được.'] }
    ]
  },
  g_jima: {
    r: 'river', title: '-지 마세요', mean: 'đừng… (lịch sự)',
    rows: [['가지 마세요', 'gaji maseyo', 'Đừng đi'], ['먹지 마세요', 'meokji maseyo', 'Đừng ăn'], ['수영하지 마세요', 'suyeonghaji maseyo', 'Đừng bơi'], ['걱정하지 마세요', 'geokjeonghaji maseyo', 'Đừng lo']],
    text: 'Bỏ 다 ở từ gốc rồi thêm 지 마세요 để khuyên hay cấm một cách lịch sự. Biển 수영 금지 bên bờ sông cũng có nghĩa “cấm bơi”.',
    drill: [
      { ins: 'Chọn câu “Đừng uống cà phê.”', ch: ['커피를 마시지 마세요.', '커피를 드세요.', '커피를 마셨어요.', '커피를 마실까요?'], a: 0, vi: '마시다 → 마시지 마세요', chv: ['Đừng uống cà phê.', 'Mời uống cà phê.', 'Đã uống cà phê.', 'Mình uống cà phê nhé?'] }
    ]
  },
  g_kkayo: {
    r: 'river', title: '-(으)ㄹ까요?', mean: 'mình… nhé? / … đây?',
    rows: [['같이 갈까요?', 'gachi galkkayo?', 'Mình cùng đi nhé?'], ['뭐 먹을까요?', 'mwo meogeulkkayo?', 'Mình ăn gì đây?'], ['몇 시에 만날까요?', 'myeot sie mannalkkayo?', 'Mấy giờ mình gặp nhau?'], ['영화를 볼까요?', 'yeonghwareul bolkkayo?', 'Mình xem phim nhé?'], ['네, 그래요.', 'ne, geuraeyo.', 'Ừ, được thôi.']],
    text: 'Dùng để rủ ai cùng làm, hoặc hỏi ý người kia. Không có phụ âm cuối thì thêm ㄹ까요 (가다 → 갈까요), có phụ âm cuối thì thêm 을까요 (먹다 → 먹을까요). Đồng ý thì nói 좋아요! hoặc 네, 그래요.',
    drill: [
      { ins: '“Mình cùng ăn cơm nhé?” nói thế nào?', ch: ['같이 밥을 먹을까요?', '같이 밥을 먹ㄹ까요?', '같이 밥을 먹었어요?', '같이 밥을 먹지 마세요.'], a: 0, vi: '먹 có phụ âm cuối → 먹을까요', chv: ['Mình cùng ăn cơm nhé?', 'sai: có phụ âm cuối thì thêm 을까요', 'Bạn đã ăn cơm cùng chưa?', 'Đừng ăn cơm cùng.'] },
      { ins: 'Từ gốc 보다 (xem): rủ bạn xem phim', ch: ['영화를 볼까요?', '영화를 보을까요?', '영화를 봤어요?', '영화를 봐요.'], a: 0, vi: '보 không có phụ âm cuối → 볼까요', chv: ['Mình xem phim nhé?', 'sai: không có phụ âm cuối thì thêm ㄹ까요', 'Bạn đã xem phim chưa?', 'Tôi xem phim.'] }
    ]
  },
  g_jiman: {
    r: 'river', title: '-지만', mean: 'nhưng',
    rows: [['미안하지만 시간이 없어요', 'mianhajiman sigani eopseoyo', 'Xin lỗi nhưng tôi không rảnh'], ['비싸지만 맛있어요', 'bissajiman masisseoyo', 'Đắt nhưng ngon'], ['한국어는 어렵지만 재미있어요', 'hangugeoneun eoryeopjiman jaemiisseoyo', 'Tiếng Hàn khó nhưng thú vị'], ['춥지만 날씨가 맑아요', 'chupjiman nalssiga malgayo', 'Lạnh nhưng trời quang']],
    text: 'Bỏ 다 ở từ gốc rồi thêm 지만 để nối hai ý trái nhau. So sánh với 고: 싸고 맛있어요 = rẻ và ngon; 비싸지만 맛있어요 = đắt nhưng ngon.',
    drill: [
      { ins: '“Đắt nhưng ngon” nói thế nào?', ch: ['비싸지만 맛있어요.', '비싸고 맛있어요.', '비싸요지만 맛있어요.', '비쌌어요 맛있어요.'], a: 0, vi: '비싸다 → 비싸지만', chv: ['Đắt nhưng ngon.', 'Đắt và ngon.', 'sai: bỏ đuôi 요 trước 지만', 'sai: thiếu từ nối'] }
    ]
  }
});

TESTS.river = [
  { sec: 'nghe', audio: '오늘 날씨가 어때요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['비가 와요.', '봄이에요.', '우산이에요.', '세 시예요.'], a: 0, vi: 'Hỏi thời tiết → trả lời thời tiết.', pv: 'Hôm nay thời tiết thế nào?', chv: ['Trời mưa.', 'Là mùa xuân.', 'Là cái ô.', '3 giờ.'] },
  { sec: 'nghe', audio: '취미가 뭐예요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['등산이에요.', '네, 있어요.', '병원이에요.', '토요일이에요.'], a: 0, vi: 'Hỏi sở thích → nói sở thích.', pv: 'Sở thích của bạn là gì?', chv: ['Là leo núi.', 'Vâng, có.', 'Là bệnh viện.', 'Là thứ Bảy.'] },
  { sec: 'nghe', audio: '어디가 아파요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['배가 아파요.', '병원에 가요.', '약을 먹어요.', '의사예요.'], a: 0, vi: 'Hỏi đau ở đâu → chỗ đau + 이/가 아파요.', pv: 'Bạn đau ở đâu?', chv: ['Tôi đau bụng.', 'Tôi đi bệnh viện.', 'Tôi uống thuốc.', 'Là bác sĩ.'] },
  { sec: 'nghe', audio: '주말에 뭐 했어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['영화를 봤어요.', '영화를 볼까요?', '영화를 보세요.', '영화를 보고 싶어요.'], a: 0, vi: 'Hỏi bằng thì quá khứ → trả lời bằng thì quá khứ.', pv: 'Cuối tuần bạn đã làm gì?', chv: ['Tôi đã xem phim.', 'Mình xem phim nhé?', 'Hãy xem phim.', 'Tôi muốn xem phim.'] },
  { sec: 'nghe', audio: '같이 점심을 먹을까요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['좋아요. 같이 먹어요.', '네, 점심이에요.', '아니요, 안 먹었어요.', '점심을 드세요.'], a: 0, vi: 'Lời rủ -(으)ㄹ까요? → đồng ý: 좋아요.', pv: 'Mình cùng ăn trưa nhé?', chv: ['Được. Cùng ăn nhé.', 'Vâng, là bữa trưa.', 'Không, tôi chưa ăn.', 'Mời ăn trưa.'] },
  { sec: 'nghe', audio: '너무 추워요. 그리고 눈이 와요.', ins: 'Bây giờ là mùa nào?', ch: ['겨울', '여름', '봄', '가을'], a: 0, vi: 'Lạnh và có tuyết → mùa đông.', pv: 'Lạnh quá. Và tuyết đang rơi.', chv: ['Mùa đông', 'Mùa hè', 'Mùa xuân', 'Mùa thu'] },
  { sec: 'đọc', ko: '저는 노래를 잘해요. 그런데 춤은 못 춰요.', ins: 'Câu nào đúng?', ch: ['Hát giỏi, không nhảy được', 'Nhảy giỏi, không hát được', 'Hát và nhảy đều giỏi', 'Không hát được'], a: 0, vi: '노래를 잘해요 = hát giỏi, 춤은 못 춰요 = không nhảy được.', pv: 'Tôi hát giỏi. Nhưng tôi không nhảy được.' },
  { sec: 'đọc', ko: '감기에 걸렸어요? 찬 물을 (    ).', ins: 'Chọn từ điền vào chỗ trống.', ch: ['마시지 마세요', '마실까요', '마셨어요', '마시고 싶어요'], a: 0, vi: 'Khuyên người bị cảm → 마시지 마세요 (đừng uống).', pv: 'Bạn bị cảm à? (  ) nước lạnh.', chv: ['đừng uống', 'uống nhé?', 'đã uống', 'muốn uống'] },
  { sec: 'đọc', ko: '가: 토요일에 시간 있어요?\n나: 미안하지만 (    ).', ins: 'Chọn từ điền vào chỗ trống.', ch: ['약속이 있어요', '시간이 있어요', '좋아요', '토요일이에요'], a: 0, vi: '미안하지만 (xin lỗi nhưng) → từ chối: 약속이 있어요.', pv: 'A: Thứ Bảy bạn có rảnh không?  B: Xin lỗi nhưng (  ).', chv: ['tôi có hẹn rồi', 'tôi có thời gian', 'được đấy', 'là thứ Bảy'] },
  { sec: 'đọc', ko: '어제는 비가 왔어요. 오늘은 맑고 따뜻해요.', ins: 'Hôm nay thời tiết thế nào?', ch: ['Trời quang và ấm', 'Trời mưa', 'Có tuyết', 'Lạnh và có gió'], a: 0, vi: '오늘은 맑고 따뜻해요 = hôm nay trời quang và ấm.', pv: 'Hôm qua trời mưa. Hôm nay trời quang và ấm.' }
];

Object.assign(NPCS, {
  oh: { name: 'Ông Oh', ko: '오 할아버지', topic: 'weather' },
  hyun: { name: 'Anh Hyun', ko: '버스커 현', topic: 'hobby' },
  nurse: { name: 'Cô y tá Seo', ko: '서 간호사', topic: 'body' },
  sora: { name: 'Sora', ko: '소라', topic: 'plan' },
  min: { name: 'Chị Min', ko: '안내소 직원 민', topic: 'test' }
});

QUEST.done_school = { text: 'Đi tiếp về phía đông: Công viên sông Hàn', npc: null };
Object.assign(QUEST, {
  weather: { text: 'Gặp ông Oh đang thả diều trên bãi cỏ', npc: 'oh' },
  hobby: { text: 'Nghe anh Hyun hát bên đài phun nước', npc: 'hyun' },
  body: { text: 'Ghé trạm y tế của cô Seo', npc: 'nurse' },
  plan: { text: 'Làm quen với Sora ở bến thuyền', npc: 'sora' },
  test_river: { text: 'Thi thử ở quầy thông tin với chị Min', npc: 'min' },
  done_river: { text: 'Vùng 5 sắp mở. Ôn từ và ngữ pháp trong Sổ từ nhé', npc: null }
});

TEST_INTRO.river = [
  { s: 'npc', ko: '안녕하세요. 한강 공원 안내소예요.', rom: 'annyeonghaseyo. hangang gongwon annaesoyeyo.', vi: 'Xin chào. Đây là quầy thông tin công viên sông Hàn.' },
  { s: 'npc', ko: '시험을 볼까요?', rom: 'siheomeul bolkkayo?', vi: 'Bạn làm bài thi thử nhé? 6 câu nghe, 4 câu đọc, giống đề TOPIK I.' }
];
