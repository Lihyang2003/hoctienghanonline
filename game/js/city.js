// Hàn Du Ký — Vùng 6: Phố Myeongdong (TOPIK 1). Nghề nghiệp, ngân hàng và đổi tiền, hỏi đường, màu sắc và thử đồ
REGIONS.city = { n: 6, name: 'Phố Myeongdong', ko: '명동 거리', short: 'Myeongdong', topics: ['job', 'bank', 'way', 'color'], test: 'shin', explore: 'downtown', spawn: [130, 640] };
REGION_ORDER.push('city');
Object.assign(TOPIC_NAME, { job: 'Nghề nghiệp', bank: 'Ngân hàng', way: 'Hỏi đường', color: 'Màu sắc và thử đồ', downtown: 'Khám phá Myeongdong' });
Object.assign(TOPIC_KO, { job: '직업', bank: '은행', way: '길 찾기', color: '색깔', downtown: '명동' });

Object.assign(W, {
  // ── Nghề nghiệp ──
  jigeop: { ko: '직업', rom: 'jigeop', vi: 'Nghề nghiệp', t: 'job', ic: 'i:job' },
  gija: { ko: '기자', rom: 'gija', vi: 'Phóng viên, nhà báo', t: 'job', ic: 'p:hana' },
  gyeongchal: { ko: '경찰', rom: 'gyeongchal', vi: 'Cảnh sát', t: 'job', ic: 'p:cho' },
  yorisa: { ko: '요리사', rom: 'yorisa', vi: 'Đầu bếp', t: 'job', ic: 'p:chef' },
  gasu: { ko: '가수', rom: 'gasu', vi: 'Ca sĩ', t: 'job', ic: 'p:singer' },
  baeu: { ko: '배우', rom: 'baeu', vi: 'Diễn viên', t: 'job', ic: 'p:actor' },
  unjeongisa: { ko: '운전기사', rom: 'unjeongisa', vi: 'Tài xế, người lái xe', t: 'job', ic: 'p:driver' },
  hoesa: { ko: '회사', rom: 'hoesa', vi: 'Công ty', t: 'job', ic: 'i:company' },
  ilhaeyo: { ko: '일해요', rom: 'ilhaeyo', vi: 'Làm việc', t: 'job' },
  kkum: { ko: '꿈', rom: 'kkum', vi: 'Ước mơ; giấc mơ', t: 'job', ic: 'i:dream' },
  doegosipeo: { ko: '되고 싶어요', rom: 'doego sipeoyo', vi: 'Muốn trở thành', t: 'job' },
  s_museunil: { ko: '무슨 일을 하세요?', rom: 'museun ireul haseyo?', vi: 'Anh/chị làm nghề gì ạ?', t: 'job' },
  s_abeojihoesa: { ko: '아버지는 회사에서 일하세요.', rom: 'abeojineun hoesaeseo ilhaseyo.', vi: 'Bố tôi làm việc ở công ty.', t: 'job' },
  s_kkum: { ko: '꿈이 뭐예요?', rom: 'kkumi mwoyeyo?', vi: 'Ước mơ của bạn là gì?', t: 'job' },
  s_gasudoego: { ko: '가수가 되고 싶어요.', rom: 'gasuga doego sipeoyo.', vi: 'Tôi muốn trở thành ca sĩ.', t: 'job' },

  // ── Ngân hàng ──
  hwanjeon: { ko: '환전', rom: 'hwanjeon', vi: 'Đổi tiền (ngoại tệ)', t: 'bank', ic: 'i:exchange' },
  dalleo: { ko: '달러', rom: 'dalleo', vi: 'Đô-la', t: 'bank', ic: 'i:dollar' },
  dong_m: { ko: '동', rom: 'dong', vi: 'Đồng (tiền Việt Nam)', t: 'bank' },
  bakkwoyo: { ko: '바꿔요', rom: 'bakkwoyo', vi: 'Đổi', t: 'bank' },
  tongjang: { ko: '통장', rom: 'tongjang', vi: 'Sổ tài khoản ngân hàng', t: 'bank', ic: 'i:bankbook' },
  kadeu: { ko: '카드', rom: 'kadeu', vi: 'Thẻ (ngân hàng)', t: 'bank', ic: 'i:card' },
  hyeongeum: { ko: '현금', rom: 'hyeongeum', vi: 'Tiền mặt', t: 'bank', ic: 'i:cash' },
  chajayo: { ko: '찾아요', rom: 'chajayo', vi: 'Rút (tiền); tìm', t: 'bank' },
  bimilbeonho: { ko: '비밀번호', rom: 'bimilbeonho', vi: 'Mật khẩu, mã PIN', t: 'bank', ic: 'i:pin' },
  nulleoyo: { ko: '눌러요', rom: 'nulleoyo', vi: 'Bấm, ấn', t: 'bank' },
  mandeureoyo: { ko: '만들어요', rom: 'mandeureoyo', vi: 'Làm, tạo ra (mở tài khoản)', t: 'bank' },
  s_hwanjeon: { ko: '환전하고 싶어요.', rom: 'hwanjeonhago sipeoyo.', vi: 'Tôi muốn đổi tiền.', t: 'bank' },
  s_dalleowon: { ko: '달러를 원으로 바꿔 주세요.', rom: 'dalleoreul woneuro bakkwo juseyo.', vi: 'Xin đổi đô-la sang won giúp tôi.', t: 'bank' },
  s_eolmabakkwo: { ko: '얼마 바꿔 드릴까요?', rom: 'eolma bakkwo deurilkkayo?', vi: 'Quý khách muốn đổi bao nhiêu ạ?', t: 'bank' },
  s_baekdalleo: { ko: '백 달러요.', rom: 'baek dalleoyo.', vi: '100 đô-la ạ.', t: 'bank' },
  s_yeogwonboyeo: { ko: '여권 좀 보여 주세요.', rom: 'yeogwon jom boyeo juseyo.', vi: 'Cho tôi xem hộ chiếu.', t: 'bank' },
  s_tongjang: { ko: '통장을 만들고 싶어요.', rom: 'tongjangeul mandeulgo sipeoyo.', vi: 'Tôi muốn mở tài khoản.', t: 'bank' },
  s_isseoyahae: { ko: '여권이 있어야 해요.', rom: 'yeogwoni isseoya haeyo.', vi: 'Phải có hộ chiếu ạ.', t: 'bank' },
  s_bimilbeonho: { ko: '비밀번호를 눌러 주세요.', rom: 'bimilbeonhoreul nulleo juseyo.', vi: 'Xin hãy bấm mật khẩu.', t: 'bank' },

  // ── Hỏi đường ──
  gil: { ko: '길', rom: 'gil', vi: 'Đường, con đường', t: 'way' },
  jido: { ko: '지도', rom: 'jido', vi: 'Bản đồ', t: 'way', ic: 'i:map' },
  geuncheo: { ko: '근처', rom: 'geuncheo', vi: 'Gần đây, quanh đây', t: 'way' },
  ttokbaro: { ko: '똑바로', rom: 'ttokbaro', vi: 'Thẳng', t: 'way', ic: 'i:straight' },
  jjuk: { ko: '쭉', rom: 'jjuk', vi: 'Cứ (đi) thẳng một mạch', t: 'way' },
  sageori: { ko: '사거리', rom: 'sageori', vi: 'Ngã tư', t: 'way', ic: 'i:crossroad' },
  dorayo: { ko: '돌아요', rom: 'dorayo', vi: 'Rẽ, quẹo', t: 'way', ic: 'i:turn' },
  geonneoyo: { ko: '건너요', rom: 'geonneoyo', vi: 'Băng qua (đường)', t: 'way', ic: 'i:crosswalk' },
  geonneopyeon: { ko: '건너편', rom: 'geonneopyeon', vi: 'Phía bên kia (đường)', t: 'way', ic: 'i:across' },
  s_gilileo: { ko: '길을 잃었어요.', rom: 'gireul ireosseoyo.', vi: 'Tôi bị lạc đường.', t: 'way' },
  s_yeokeotteoke: { ko: '명동역에 어떻게 가요?', rom: 'myeongdongyeoge eotteoke gayo?', vi: 'Đến ga Myeongdong đi thế nào ạ?', t: 'way' },
  s_jjukgaseo: { ko: '쭉 가서 사거리에서 오른쪽으로 도세요.', rom: 'jjuk gaseo sageorieseo oreunjjogeuro doseyo.', vi: 'Đi thẳng rồi đến ngã tư thì rẽ phải.', t: 'way' },
  s_jjukgaseyo: { ko: '이 길로 쭉 가세요.', rom: 'i gillo jjuk gaseyo.', vi: 'Cứ đi thẳng đường này.', t: 'way' },
  s_gamyeon: { ko: '오른쪽으로 돌면 명동역이 있어요.', rom: 'oreunjjogeuro dolmyeon myeongdongyeogi isseoyo.', vi: 'Rẽ phải là thấy ga Myeongdong.', t: 'way' },
  s_geonneopyeon: { ko: '은행 건너편에 있어요.', rom: 'eunhaeng geonneopyeone isseoyo.', vi: 'Ở bên kia đường, đối diện ngân hàng.', t: 'way' },
  s_geuncheo: { ko: '이 근처에 약국이 있어요?', rom: 'i geuncheoe yakgugi isseoyo?', vi: 'Gần đây có hiệu thuốc không ạ?', t: 'way' },

  // ── Màu sắc và thử đồ ──
  saekkal: { ko: '색깔', rom: 'saekkal', vi: 'Màu sắc', t: 'color', ic: 'i:palette' },
  ppalgan: { ko: '빨간색', rom: 'ppalgansaek', vi: 'Màu đỏ', t: 'color', ic: 'i:col_red' },
  paran: { ko: '파란색', rom: 'paransaek', vi: 'Màu xanh dương', t: 'color', ic: 'i:col_blue' },
  noran: { ko: '노란색', rom: 'noransaek', vi: 'Màu vàng', t: 'color', ic: 'i:col_yellow' },
  hayan: { ko: '하얀색', rom: 'hayansaek', vi: 'Màu trắng', t: 'color', ic: 'i:col_white' },
  geomeun: { ko: '검은색', rom: 'geomeunsaek', vi: 'Màu đen', t: 'color', ic: 'i:col_black' },
  chorok: { ko: '초록색', rom: 'choroksaek', vi: 'Màu xanh lá', t: 'color', ic: 'i:col_green' },
  tisyeocheu: { ko: '티셔츠', rom: 'tisyeocheu', vi: 'Áo phông', t: 'color', ic: 'i:tshirt' },
  ibeoyo: { ko: '입어요', rom: 'ibeoyo', vi: 'Mặc (quần áo)', t: 'color' },
  sineoyo: { ko: '신어요', rom: 'sineoyo', vi: 'Đi, mang (giày, tất)', t: 'color' },
  keoyo: { ko: '커요', rom: 'keoyo', vi: 'To, rộng', t: 'color' },
  jagayo: { ko: '작아요', rom: 'jagayo', vi: 'Nhỏ, chật', t: 'color' },
  eoullyeoyo: { ko: '어울려요', rom: 'eoullyeoyo', vi: 'Hợp (với ai)', t: 'color' },
  s_museunsaek: { ko: '무슨 색을 좋아해요?', rom: 'museun saegeul joahaeyo?', vi: 'Bạn thích màu gì?', t: 'color' },
  s_paransaek: { ko: '파란색을 좋아해요.', rom: 'paransaegeul joahaeyo.', vi: 'Tôi thích màu xanh dương.', t: 'color' },
  s_ibeobwado: { ko: '입어 봐도 돼요?', rom: 'ibeo bwado dwaeyo?', vi: 'Tôi mặc thử được không?', t: 'color' },
  s_keoyo: { ko: '이 옷이 좀 커요.', rom: 'i osi jom keoyo.', vi: 'Bộ đồ này hơi rộng.', t: 'color' },
  s_jageun: { ko: '더 작은 거 있어요?', rom: 'deo jageun geo isseoyo?', vi: 'Có cái nhỏ hơn không?', t: 'color' },
  s_eoullyeo: { ko: '정말 잘 어울려요!', rom: 'jeongmal jal eoullyeoyo!', vi: 'Hợp với bạn lắm!', t: 'color' },

  // ── Khám phá Myeongdong ──
  m_myeongdong: { ko: '명동', rom: 'myeongdong', vi: 'Myeongdong (khu mua sắm ở trung tâm Seoul)', t: 'downtown' },
  m_baekhwajeom: { ko: '백화점', rom: 'baekhwajeom', vi: 'Cửa hàng bách hoá, trung tâm thương mại', t: 'downtown' },
  m_hwajangpum: { ko: '화장품', rom: 'hwajangpum', vi: 'Mỹ phẩm', t: 'downtown' },
  m_hwanjeonso: { ko: '환전소', rom: 'hwanjeonso', vi: 'Quầy đổi tiền', t: 'downtown' },
  m_pachulso: { ko: '파출소', rom: 'pachulso', vi: 'Đồn cảnh sát (nhỏ, trong phố)', t: 'downtown' },
  m_nojeom: { ko: '노점', rom: 'nojeom', vi: 'Quầy bán hàng rong ngoài phố', t: 'downtown' },
  m_eomuk: { ko: '어묵', rom: 'eomuk', vi: 'Chả cá xiên (món ăn đường phố)', t: 'downtown' },
  m_yeok: { ko: '명동역', rom: 'myeongdongyeok', vi: 'Ga tàu điện ngầm Myeongdong', t: 'downtown' },
  m_gwangjang: { ko: '광장', rom: 'gwangjang', vi: 'Quảng trường', t: 'downtown' },
  m_namsan: { ko: '남산 타워', rom: 'namsan tawo', vi: 'Tháp Namsan (tháp N Seoul)', t: 'downtown' },
  m_dongsang: { ko: '동상', rom: 'dongsang', vi: 'Bức tượng', t: 'downtown' },
  m_chamsae: { ko: '참새', rom: 'chamsae', vi: 'Chim sẻ', t: 'downtown' }
});

Object.assign(TOPICS, {
  job: {
    npc: 'hana',
    steps: [
      { s: 'npc', ko: '안녕하세요! 저는 기자예요. 이름은 하나예요.', rom: 'annyeonghaseyo! jeoneun gijayeyo. ireumeun hanayeyo.', vi: 'Xin chào! Tôi là phóng viên. Tên tôi là Hana.' },
      { s: 'npc', ko: '오늘 명동에서 사람들의 직업을 물어봐요.', rom: 'oneul myeongdongeseo saramdeurui jigeobeul mureobwayo.', vi: 'Hôm nay tôi hỏi mọi người ở Myeongdong về nghề nghiệp.' },
      { r: [['안녕하세요! 반가워요.', 'annyeonghaseyo! bangawoyo.', 'Xin chào! Rất vui được gặp chị.'], 'gaseyo', 'joesong'], ok: [0], h: 'Chào chị phóng viên' },
      { learn: ['jigeop', 'gija', 'gyeongchal', 'yorisa', 'gasu'] },
      { q: 'lp', w: 'gija' },
      { q: 'lp', w: 'yorisa' },
      { q: 'rp', w: 'gyeongchal' },
      { q: 'rp', w: 'gasu' },
      { q: 'lv', w: 'jigeop' },
      { gram: 'g_honor' },
      { s: 'npc', w: 's_museunil' },
      { r: ['s_student', ['저는 학생이세요.', 'jeoneun haksaengiseyo.', '(sai)', 'Không dùng kính ngữ -세요 cho chính mình'], ['무슨 일이에요?', 'museun irieyo?', 'Có chuyện gì vậy?', 'Chị ấy hỏi nghề của bạn']], ok: [0], h: 'Nói bạn là sinh viên' },
      { learn: ['baeu', 'unjeongisa', 'hoesa', 'ilhaeyo'] },
      { q: 'lp', w: 'unjeongisa' },
      { q: 'rp', w: 'baeu' },
      { q: 'lp', w: 'hoesa' },
      { q: 'rv', w: 'ilhaeyo' },
      { s: 'npc', ko: '저는 방송국에서 일해요. 아버지는 무슨 일을 하세요?', rom: 'jeoneun bangsonggugeseo ilhaeyo. abeojineun museun ireul haseyo?', vi: 'Tôi làm việc ở đài truyền hình. Bố bạn làm nghề gì?' },
      { r: ['s_abeojihoesa', ['저는 회사에서 일해요.', 'jeoneun hoesaeseo ilhaeyo.', 'Tôi làm việc ở công ty.', 'Chị ấy hỏi về BỐ bạn'], ['아버지는 회사원이에요?', 'abeojineun hoesawonieyo?', 'Bố là nhân viên công ty à?', 'Đây là câu hỏi, bạn cần trả lời']], ok: [0], h: 'Nói bố bạn làm việc ở công ty (kính ngữ)' },
      { learn: ['kkum', 'doegosipeo'] },
      { gram: 'g_doego' },
      { s: 'npc', w: 's_kkum' },
      { r: ['s_gasudoego', ['가수예요.', 'gasuyeyo.', 'Tôi là ca sĩ.', 'Chị ấy hỏi ƯỚC MƠ, bạn chưa là ca sĩ'], ['가수를 되고 싶어요.', 'gasureul doego sipeoyo.', '(sai)', 'Trước 되다 dùng 이/가, không dùng 을/를']], ok: [0], h: 'Nói bạn muốn trở thành ca sĩ' },
      { q: 'build', w: 's_museunil', tiles: ['무슨', '일을', '하세요'], extra: ['해요'] },
      { q: 'mc', ins: 'Chị gái của người này làm nghề gì?', ko: '제 언니는 병원에서 일해요. 언니는 간호사예요. 저는 요리사가 되고 싶어요.', ch: ['Y tá', 'Đầu bếp', 'Bác sĩ', 'Ca sĩ'], a: 0, vi: '언니는 간호사예요 = chị gái là y tá', pv: 'Chị gái tôi làm việc ở bệnh viện. Chị là y tá. Tôi muốn trở thành đầu bếp.' },
      { q: 'mc', ins: 'Nghe: bố của người này làm nghề gì?', audio: '우리 아버지는 택시 운전기사세요. 매일 서울에서 일하세요.', ch: ['Tài xế taxi', 'Cảnh sát', 'Phóng viên', 'Đầu bếp'], a: 0, vi: '택시 운전기사 = tài xế taxi', pv: 'Bố tôi là tài xế taxi. Ngày nào bố cũng làm việc ở Seoul.' },
      { q: 'type', w: 'gija' },
      { q: 'dict', w: 'gasu' },
      { s: 'npc', ko: '인터뷰 고마워요! 꿈을 꼭 이루세요!', rom: 'inteobyu gomawoyo! kkumeul kkok iruseyo!', vi: 'Cảm ơn bạn đã trả lời phỏng vấn! Chúc bạn thực hiện được ước mơ!' },
      { r: [['고맙습니다!', 'gomapseumnida!', 'Cảm ơn chị!'], ['기자예요.', 'gijayeyo.', 'Là phóng viên.', 'Chị ấy chúc bạn, hãy cảm ơn'], 'aniyo'], ok: [0], h: 'Cảm ơn lời chúc' }
    ]
  },

  bank: {
    npc: 'yoon',
    steps: [
      { s: 'npc', ko: '어서 오세요. 명동 은행입니다. 뭘 도와 드릴까요?', rom: 'eoseo oseyo. myeongdong eunhaengimnida. mwol dowa deurilkkayo?', vi: 'Kính chào quý khách. Đây là ngân hàng Myeongdong. Tôi giúp gì được ạ?' },
      { learn: ['hwanjeon', 'dalleo', 'dong_m', 'bakkwoyo'] },
      { q: 'lp', w: 'dalleo' },
      { q: 'rp', w: 'hwanjeon' },
      { q: 'lv', w: 'bakkwoyo' },
      { q: 'rv', w: 'dong_m' },
      { r: ['s_hwanjeon', ['환전이에요.', 'hwanjeonieyo.', 'Là đổi tiền.', 'Hãy nói bạn MUỐN đổi tiền: -고 싶어요'], 'gamsa'], ok: [0], h: 'Nói bạn muốn đổi tiền' },
      { gram: 'g_euro' },
      { r: ['s_dalleowon', ['원을 달러로 바꿔 주세요.', 'woneul dalleoro bakkwo juseyo.', 'Đổi won sang đô-la giúp tôi.', 'Bạn có đô-la và cần lấy won'], ['달러를 원에 바꿔 주세요.', 'dalleoreul wone bakkwo juseyo.', '(sai)', 'Đổi SANG cái gì thì dùng (으)로']], ok: [0], h: 'Nhờ đổi đô-la sang won' },
      { gram: 'g_deurilkka' },
      { s: 'npc', w: 's_eolmabakkwo' },
      { r: ['s_baekdalleo', ['백 원이에요.', 'baek wonieyo.', 'Là 100 won.', 'Bạn đổi 100 đô-la'], 'aniyo'], ok: [0], h: 'Nói bạn đổi 100 đô-la' },
      { s: 'npc', w: 's_yeogwonboyeo' },
      { r: [['네, 여기 있어요.', 'ne, yeogi isseoyo.', 'Vâng, đây ạ.'], ['여권이에요?', 'yeogwonieyo?', 'Là hộ chiếu à?', 'Anh ấy xin xem hộ chiếu, hãy đưa ra'], 'gwaenchana'], ok: [0], h: 'Đưa hộ chiếu' },
      { s: 'npc', ko: '십삼만 원이에요. 여기 있습니다.', rom: 'sipsamman wonieyo. yeogi itseumnida.', vi: 'Của quý khách 130.000 won đây ạ.' },
      { learn: ['tongjang', 'kadeu', 'hyeongeum', 'chajayo', 'bimilbeonho'] },
      { q: 'lp', w: 'kadeu' },
      { q: 'rp', w: 'tongjang' },
      { q: 'lp', w: 'hyeongeum' },
      { q: 'rp', w: 'bimilbeonho' },
      { q: 'lv', w: 'chajayo' },
      { learn: ['mandeureoyo', 'nulleoyo'] },
      { r: ['s_tongjang', ['통장이에요.', 'tongjangieyo.', 'Là sổ tài khoản.', 'Hãy nói bạn muốn MỞ tài khoản'], 'aniyo'], ok: [0], h: 'Nói bạn muốn mở tài khoản' },
      { gram: 'g_aya' },
      { s: 'npc', w: 's_isseoyahae' },
      { s: 'npc', w: 's_bimilbeonho' },
      { r: [['네, 눌렀어요.', 'ne, nulleosseoyo.', 'Vâng, tôi bấm rồi.'], ['비밀번호예요.', 'bimilbeonhoyeyo.', 'Là mật khẩu.', 'Anh ấy nhờ bạn bấm mật khẩu'], 'joesong'], ok: [0], h: 'Bấm mật khẩu xong thì nói cho anh ấy biết' },
      { q: 'build', w: 's_dalleowon', tiles: ['달러를', '원으로', '바꿔', '주세요'], extra: ['원에'] },
      { q: 'mc', ins: 'Rút tiền ở ATM cần gì?', ko: 'ATM에서 돈을 찾을 수 있어요. 카드하고 비밀번호가 있어야 해요.', ch: ['Thẻ và mật khẩu', 'Hộ chiếu và tem', 'Sổ và vé', 'Tiền mặt và chìa khoá'], a: 0, vi: '카드하고 비밀번호가 있어야 해요 = phải có thẻ và mật khẩu', pv: 'Có thể rút tiền ở ATM. Phải có thẻ và mật khẩu.' },
      { q: 'mc', ins: 'Nghe: người này muốn làm gì?', audio: '베트남 돈을 한국 돈으로 바꾸고 싶어요.', ch: ['Đổi tiền Việt sang tiền Hàn', 'Đổi tiền Hàn sang tiền Việt', 'Rút tiền ở ATM', 'Mở tài khoản'], a: 0, vi: '한국 돈으로 바꾸고 싶어요 = muốn đổi sang tiền Hàn', pv: 'Tôi muốn đổi tiền Việt Nam sang tiền Hàn Quốc.' },
      { q: 'type', w: 'kadeu' },
      { q: 'dict', w: 'dalleo' },
      { s: 'npc', ko: '감사합니다. 좋은 하루 되세요!', rom: 'gamsahamnida. joeun haru doeseyo!', vi: 'Cảm ơn quý khách. Chúc một ngày tốt lành!' },
      { r: [['감사합니다!', 'gamsahamnida!', 'Cảm ơn anh!'], ['하루예요.', 'haruyeyo.', 'Là một ngày.', 'Anh ấy chúc bạn, hãy cảm ơn'], 'joesong'], ok: [0], h: 'Cảm ơn nhân viên' }
    ]
  },

  way: {
    npc: 'cho',
    steps: [
      { s: 'npc', ko: '무슨 일이에요? 도와 드릴까요?', rom: 'museun irieyo? dowa deurilkkayo?', vi: 'Có chuyện gì vậy cháu? Chú giúp gì được không?' },
      { learn: ['gil', 'jido', 'geuncheo'] },
      { q: 'lp', w: 'jido' },
      { q: 'lv', w: 'gil' },
      { q: 'rv', w: 'geuncheo' },
      { r: ['s_gilileo', ['길이에요.', 'girieyo.', 'Là con đường.', 'Hãy nói bạn bị lạc'], 'gamsa'], ok: [0], h: 'Nói bạn bị lạc đường' },
      { s: 'npc', ko: '어디에 가요?', rom: 'eodie gayo?', vi: 'Cháu đi đâu?' },
      { r: ['s_yeokeotteoke', ['명동역이에요.', 'myeongdongyeogieyo.', 'Là ga Myeongdong.', 'Hãy hỏi đi đến đó thế nào: 어떻게 가요?'], ['명동역에 갔어요.', 'myeongdongyeoge gasseoyo.', 'Tôi đã đến ga Myeongdong.', 'Bạn chưa đến được mà']], ok: [0], h: 'Hỏi đường đến ga Myeongdong' },
      { learn: ['ttokbaro', 'jjuk', 'sageori', 'dorayo', 'geonneoyo'] },
      { q: 'lp', w: 'sageori' },
      { q: 'lp', w: 'ttokbaro' },
      { q: 'rp', w: 'dorayo' },
      { q: 'rp', w: 'geonneoyo' },
      { q: 'lv', w: 'jjuk' },
      { gram: 'g_aseo' },
      { s: 'npc', w: 's_jjukgaseo' },
      { r: [['사거리에서 오른쪽이요?', 'sageorieseo oreunjjogiyo?', 'Đến ngã tư thì rẽ phải ạ?'], ['사거리에서 왼쪽이요?', 'sageorieseo oenjjogiyo?', 'Đến ngã tư thì rẽ trái ạ?', 'Chú ấy nói 오른쪽 = bên phải'], 'aniyo'], ok: [0], h: 'Hỏi lại cho chắc: đến ngã tư rẽ phải' },
      { gram: 'g_myeon' },
      { s: 'npc', w: 's_gamyeon' },
      { learn: ['geonneopyeon'] },
      { q: 'lp', w: 'geonneopyeon' },
      { s: 'npc', ko: '또 궁금한 거 있어요?', rom: 'tto gunggeumhan geo isseoyo?', vi: 'Cháu còn muốn hỏi gì nữa không?' },
      { r: ['s_geuncheo', ['약국이에요.', 'yakgugieyo.', 'Là hiệu thuốc.', 'Hãy hỏi gần đây có hiệu thuốc không'], 'gaseyo'], ok: [0], h: 'Hỏi gần đây có hiệu thuốc không' },
      { s: 'npc', w: 's_geonneopyeon' },
      { q: 'build', w: 's_jjukgaseyo', tiles: ['이', '길로', '쭉', '가세요'], extra: ['길에'] },
      { q: 'mc', ins: 'Bưu điện ở đâu?', ko: '우체국은 은행 건너편에 있어요. 은행에서 왼쪽으로 가면 서점이 있어요.', ch: ['Bên kia đường, đối diện ngân hàng', 'Cạnh hiệu sách', 'Sau ngân hàng', 'Trong ngân hàng'], a: 0, vi: '은행 건너편에 = bên kia đường, đối diện ngân hàng', pv: 'Bưu điện ở bên kia đường, đối diện ngân hàng. Từ ngân hàng đi về bên trái thì có hiệu sách.' },
      { q: 'mc', ins: 'Nghe: đến ngã tư thì làm gì?', audio: '여기에서 쭉 가세요. 사거리에서 왼쪽으로 도세요.', ch: ['Rẽ trái', 'Rẽ phải', 'Đi thẳng', 'Quay lại'], a: 0, vi: '왼쪽으로 도세요 = rẽ trái', pv: 'Từ đây đi thẳng. Đến ngã tư thì rẽ trái.' },
      { q: 'type', w: 'jido' },
      { q: 'dict', w: 'sageori' },
      { s: 'npc', ko: '조심히 가세요!', rom: 'josimhi gaseyo!', vi: 'Đi cẩn thận nhé cháu!' },
      { r: [['감사합니다! 안녕히 계세요.', 'gamsahamnida! annyeonghi gyeseyo.', 'Cảm ơn chú! Chào chú ạ.'], ['감사합니다! 안녕히 가세요.', 'gamsahamnida! annyeonghi gaseyo.', 'Cảm ơn chú! Chú đi nhé.', 'Bạn là người đi, chú ở lại: 안녕히 계세요'], 'joesong'], ok: [0], h: 'Cảm ơn và chào chú cảnh sát' }
    ]
  },

  color: {
    npc: 'ara',
    steps: [
      { s: 'npc', ko: '어서 오세요! 천천히 구경하세요.', rom: 'eoseo oseyo! cheoncheonhi gugyeonghaseyo.', vi: 'Xin mời vào! Bạn cứ xem thoải mái nhé.' },
      { learn: ['saekkal', 'ppalgan', 'paran', 'noran'] },
      { q: 'lp', w: 'ppalgan' },
      { q: 'lp', w: 'paran' },
      { q: 'rp', w: 'noran' },
      { q: 'rv', w: 'saekkal' },
      { learn: ['hayan', 'geomeun', 'chorok'] },
      { q: 'lp', w: 'hayan' },
      { q: 'rp', w: 'geomeun' },
      { q: 'lp', w: 'chorok' },
      { s: 'npc', w: 's_museunsaek' },
      { r: ['s_paransaek', ['파란색이에요?', 'paransaegieyo?', 'Là màu xanh à?', 'Chị ấy hỏi bạn thích màu gì'], 'aniyo'], ok: [0], h: 'Nói bạn thích màu xanh dương' },
      { learn: ['tisyeocheu', 'ibeoyo', 'sineoyo'] },
      { q: 'rp', w: 'tisyeocheu' },
      { q: 'lv', w: 'ibeoyo' },
      { q: 'rv', w: 'sineoyo' },
      { gram: 'g_eun' },
      { s: 'npc', ko: '이 파란 티셔츠 어때요? 요즘 인기가 많아요.', rom: 'i paran tisyeocheu eottaeyo? yojeum ingiga manayo.', vi: 'Cái áo phông xanh này thế nào? Dạo này nhiều người thích lắm.' },
      { gram: 'g_dodwae' },
      { r: ['s_ibeobwado', ['입어요.', 'ibeoyo.', 'Tôi mặc.', 'Hãy xin phép mặc thử: -아/어 봐도 돼요?'], ['입지 마세요.', 'ipji maseyo.', 'Đừng mặc.', 'Đây là câu cấm']], ok: [0], h: 'Xin mặc thử chiếc áo' },
      { s: 'npc', ko: '네, 입어 보세요. 탈의실은 저기예요.', rom: 'ne, ibeo boseyo. taruisireun jeogiyeyo.', vi: 'Vâng, bạn mặc thử đi. Phòng thử đồ ở đằng kia.' },
      { learn: ['keoyo', 'jagayo'] },
      { q: 'lv', w: 'keoyo' },
      { q: 'rv', w: 'jagayo' },
      { s: 'npc', ko: '어때요? 사이즈 괜찮아요?', rom: 'eottaeyo? saijeu gwaenchanayo?', vi: 'Thế nào? Cỡ có vừa không?' },
      { r: ['s_keoyo', ['이 옷이 좀 작아요.', 'i osi jom jagayo.', 'Bộ đồ này hơi chật.', 'Chiếc áo quá RỘNG so với bạn'], 'gwaenchana'], ok: [0], h: 'Nói chiếc áo hơi rộng' },
      { r: ['s_jageun', ['더 큰 거 있어요?', 'deo keun geo isseoyo?', 'Có cái to hơn không?', 'Áo đang rộng, bạn cần cái NHỎ hơn'], ['작아요 거 있어요?', 'jagayo geo isseoyo?', '(sai)', 'Đứng trước danh từ: 작다 → 작은']], ok: [0], h: 'Hỏi có cái nhỏ hơn không' },
      { s: 'npc', ko: '네, 여기 있어요. 입어 보세요.', rom: 'ne, yeogi isseoyo. ibeo boseyo.', vi: 'Có, đây ạ. Bạn mặc thử đi.' },
      { learn: ['eoullyeoyo'] },
      { s: 'npc', w: 's_eoullyeo' },
      { r: [['고마워요! 이거 살게요.', 'gomawoyo! igeo salgeyo.', 'Cảm ơn chị! Tôi mua cái này.'], ['어울려요.', 'eoullyeoyo.', 'Hợp.', 'Chị ấy khen bạn, hãy cảm ơn'], 'joesong'], ok: [0], h: 'Cảm ơn và mua chiếc áo' },
      { q: 'build', w: 's_ibeobwado', tiles: ['입어', '봐도', '돼요'], extra: ['입어요'] },
      { q: 'mc', ins: 'Giày của người này màu gì?', ko: '저는 하얀 티셔츠하고 검은 바지를 샀어요. 신발은 빨간색이에요.', ch: ['Màu đỏ', 'Màu trắng', 'Màu đen', 'Màu xanh lá'], a: 0, vi: '신발은 빨간색이에요 = giày màu đỏ', pv: 'Tôi đã mua áo phông trắng và quần đen. Giày màu đỏ.' },
      { q: 'mc', ins: 'Nghe: người này muốn thử gì?', audio: '이 노란 모자 써 봐도 돼요?', ch: ['Mũ màu vàng', 'Áo màu vàng', 'Mũ màu đỏ', 'Giày màu vàng'], a: 0, vi: '노란 모자 = mũ màu vàng; 써 보다 = đội thử', pv: 'Tôi đội thử cái mũ vàng này được không?' },
      { q: 'type', w: 'saekkal' },
      { q: 'dict', w: 'ppalgan' },
      { s: 'npc', ko: '감사합니다. 또 오세요!', rom: 'gamsahamnida. tto oseyo!', vi: 'Cảm ơn bạn. Lần sau lại đến nhé!' },
      { r: ['gyeseyo', 'gaseyo', ['색깔이에요.', 'saekkarieyo.', 'Là màu sắc.', 'Bạn đi, chị ấy ở lại']], ok: [0], h: 'Chào khi bạn rời đi, chị ấy ở lại' }
    ]
  }
});

Object.assign(GRAMMAR, {
  g_honor: {
    r: 'city', title: '-(으)세요? (kính ngữ)', mean: 'nói, hỏi lịch sự về người khác',
    rows: [['무슨 일을 하세요?', 'museun ireul haseyo?', 'Anh/chị làm nghề gì ạ?'], ['어디에서 일하세요?', 'eodieseo ilhaseyo?', 'Anh/chị làm việc ở đâu ạ?'], ['아버지는 회사에서 일하세요', 'abeojineun hoesaeseo ilhaseyo', 'Bố tôi làm việc ở công ty'], ['할머니는 책을 읽으세요', 'halmeonineun chaegeul ilgeuseyo', 'Bà đang đọc sách'], ['선생님이세요?', 'seonsaengnimiseyo?', 'Cô là giáo viên ạ?']],
    text: 'Khi nói về người lớn tuổi, người lạ hay khách hàng, tiếng Hàn đổi đuôi động từ để tỏ lòng kính trọng. Ở thì hiện tại, đuôi lịch sự là -(으)세요: 하다 → 하세요, 읽다 → 읽으세요. Danh từ + (이)세요: 기자세요, 선생님이세요. Không dùng kính ngữ cho chính mình: người ta hỏi 하세요?, mình trả lời 해요. Câu ra lệnh lịch sự ở Vùng 4 cũng là -(으)세요, nghe ngữ cảnh để phân biệt.',
    drill: [
      { ins: 'Hỏi lịch sự một bác lớn tuổi: “Bác làm nghề gì ạ?”', ch: ['무슨 일을 하세요?', '무슨 일을 해요?', '무슨 일이에요?', '무슨 일을 했어요?'], a: 0, vi: 'Hỏi người lớn → 하세요?', chv: ['Bác làm nghề gì ạ? (kính trọng)', 'Bạn làm nghề gì? (thường)', 'Có chuyện gì vậy?', 'Bạn đã làm việc gì?'] },
      { ins: 'Người ta hỏi bạn “무슨 일을 하세요?”. Bạn là sinh viên, trả lời thế nào?', ch: ['저는 학생이에요.', '저는 학생이세요.', '학생 하세요.', '저는 학생 해요.'], a: 0, vi: 'Nói về mình thì không dùng kính ngữ', chv: ['Tôi là sinh viên.', 'sai: không dùng kính ngữ cho mình', 'sai', 'sai'] }
    ]
  },
  g_doego: {
    r: 'city', title: 'N + 이/가 되고 싶어요', mean: 'muốn trở thành …',
    rows: [['가수가 되고 싶어요', 'gasuga doego sipeoyo', 'Tôi muốn trở thành ca sĩ'], ['의사가 되고 싶어요', 'uisaga doego sipeoyo', 'Tôi muốn trở thành bác sĩ'], ['선생님이 되고 싶어요', 'seonsaengnimi doego sipeoyo', 'Tôi muốn trở thành giáo viên'], ['꿈이 뭐예요?', 'kkumi mwoyeyo?', 'Ước mơ của bạn là gì?']],
    text: '되다 = trở thành. Nghề nào cũng đi với 이/가 (không dùng 을/를): không có phụ âm cuối + 가, có phụ âm cuối + 이. Ghép với -고 싶어요 (Vùng 4) để nói ước mơ. Nói nghề hiện tại thì vẫn dùng 이에요/예요: 저는 학생이에요.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '저는 요리사(  ) 되고 싶어요.', ch: ['가', '를', '는', '에'], a: 0, vi: '요리사 không có phụ âm cuối → 가 되고 싶어요', pv: 'Tôi muốn trở thành đầu bếp.', chv: ['(đi với 되다)', 'sai: 되다 không đi với 을/를', '(chủ đề)', '(ở, đến)'] },
      { ins: '“Tôi muốn trở thành cảnh sát” nói thế nào?', ch: ['경찰이 되고 싶어요.', '경찰가 되고 싶어요.', '경찰을 되고 싶어요.', '경찰이에요.'], a: 0, vi: '경찰 có phụ âm cuối → 경찰이', chv: ['Tôi muốn trở thành cảnh sát.', 'sai: có phụ âm cuối thì dùng 이', 'sai: 되다 dùng 이/가', 'Tôi là cảnh sát.'] }
    ]
  },
  g_euro: {
    r: 'city', title: 'N + (으)로: sang, về phía', mean: 'đổi sang … · đi về phía …',
    rows: [['달러를 원으로 바꿔요', 'dalleoreul woneuro bakkwoyo', 'Đổi đô-la sang won'], ['큰 거로 바꿔 주세요', 'keun georo bakkwo juseyo', 'Đổi giúp tôi sang cái to hơn'], ['오른쪽으로 가세요', 'oreunjjogeuro gaseyo', 'Đi về phía bên phải'], ['이 길로 쭉 가세요', 'i gillo jjuk gaseyo', 'Cứ đi thẳng đường này'], ['버스로 가요', 'beoseuro gayo', 'Tôi đi bằng xe buýt (Vùng 3)']],
    text: '(으)로 có nhiều nghĩa. Ở Vùng 3 đã học nghĩa “bằng” (phương tiện). Ở đây thêm hai nghĩa: đổi SANG cái gì (đi với 바꿔요), và đi VỀ PHÍA nào (đi với 가요, 도세요). Không có phụ âm cuối hoặc tận cùng ㄹ thì thêm 로 (길로), có phụ âm cuối thì thêm 으로 (원으로, 오른쪽으로).',
    drill: [
      { ins: 'Chọn từ đúng', ko: '베트남 돈을 한국 돈(  ) 바꾸고 싶어요.', ch: ['으로', '로', '에서', '을'], a: 0, vi: '돈 có phụ âm cuối → 으로', pv: 'Tôi muốn đổi tiền Việt (  ) tiền Hàn.', chv: ['sang (sau phụ âm cuối)', 'sang (sau nguyên âm)', 'từ, ở', '(tân ngữ)'] },
      { ins: '“Đi về phía bên trái” nói thế nào?', ch: ['왼쪽으로 가세요.', '왼쪽로 가세요.', '왼쪽을 가세요.', '왼쪽이 가세요.'], a: 0, vi: '왼쪽 có phụ âm cuối → 왼쪽으로', chv: ['Đi về phía bên trái.', 'sai: có phụ âm cuối thì 으로', 'sai', 'sai'] }
    ]
  },
  g_deurilkka: {
    r: 'city', title: '-아/어 드릴까요?', mean: 'tôi … giúp bạn nhé?',
    rows: [['도와 드릴까요?', 'dowa deurilkkayo?', 'Tôi giúp bạn nhé?'], ['바꿔 드릴까요?', 'bakkwo deurilkkayo?', 'Tôi đổi giúp bạn nhé?'], ['사진 찍어 드릴까요?', 'sajin jjigeo deurilkkayo?', 'Tôi chụp ảnh giúp bạn nhé?'], ['네, 바꿔 주세요', 'ne, bakkwo juseyo', 'Vâng, đổi giúp tôi'], ['아니요, 괜찮아요', 'aniyo, gwaenchanayo', 'Không, không sao đâu']],
    text: 'Lấy dạng -아요/-어요, bỏ 요, thêm 드릴까요? để lịch sự ngỏ ý làm gì đó cho người kia. Nhân viên ngân hàng, cửa hàng rất hay dùng. Đồng ý thì trả lời bằng -아/어 주세요 (Vùng 5), từ chối thì nói 괜찮아요.',
    drill: [
      { ins: 'Bạn muốn ngỏ ý chụp ảnh giúp một bác. Nói thế nào?', ch: ['사진 찍어 드릴까요?', '사진 찍어 주세요.', '사진 찍었어요?', '사진 찍지 마세요.'], a: 0, vi: 'Ngỏ ý giúp → -아/어 드릴까요?', chv: ['Cháu chụp ảnh giúp bác nhé?', 'Chụp giúp tôi với.', 'Bác chụp ảnh rồi ạ?', 'Đừng chụp ảnh.'] },
      { ins: 'Nhân viên hỏi: “포장해 드릴까요?” (Tôi gói lại giúp nhé?). Bạn đồng ý:', ch: ['네, 포장해 주세요.', '네, 포장해 드릴까요.', '포장이에요.', '아니요, 포장해요.'], a: 0, vi: 'Đồng ý → -아/어 주세요', chv: ['Vâng, gói giúp tôi.', 'sai: 드릴까요 là câu người giúp nói', 'Là gói hàng.', 'Không, tôi gói.'] }
    ]
  },
  g_aya: {
    r: 'city', title: '-아/어야 해요', mean: 'phải …',
    rows: [['여권이 있어야 해요', 'yeogwoni isseoya haeyo', 'Phải có hộ chiếu'], ['돈을 찾아야 해요', 'doneul chajaya haeyo', 'Tôi phải rút tiền'], ['숙제를 해야 해요', 'sukjereul haeya haeyo', 'Tôi phải làm bài tập'], ['일찍 일어나야 해요', 'iljjik ireonaya haeyo', 'Tôi phải dậy sớm']],
    text: 'Lấy dạng -아요/-어요/-해요, bỏ 요, thêm 야 해요: 있어요 → 있어야 해요, 해요 → 해야 해요. Dùng để nói việc bắt buộc, việc cần phải làm.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '내일 시험이 있어요. 오늘 공부(  ).', ch: ['해야 해요', '했어요', '하지 마세요', '할까요'], a: 0, vi: 'Mai thi → hôm nay phải học: 해야 해요', pv: 'Ngày mai có bài thi. Hôm nay (  ) học.', chv: ['phải (học)', 'đã (học)', 'đừng (học)', '(học) nhé?'] }
    ]
  },
  g_aseo: {
    r: 'city', title: '-아/어서: … rồi …', mean: 'làm việc này rồi làm việc kia',
    rows: [['쭉 가서 오른쪽으로 도세요', 'jjuk gaseo oreunjjogeuro doseyo', 'Đi thẳng rồi rẽ phải'], ['길을 건너서 왼쪽으로 가세요', 'gireul geonneoseo oenjjogeuro gaseyo', 'Qua đường rồi đi về bên trái'], ['은행에 가서 돈을 찾아요', 'eunhaenge gaseo doneul chajayo', 'Tôi đến ngân hàng rồi rút tiền'], ['친구를 만나서 영화를 봐요', 'chingureul mannaseo yeonghwareul bwayo', 'Tôi gặp bạn rồi (cùng) xem phim']],
    text: 'Lấy dạng -아요/-어요, bỏ 요, thêm 서: 가요 → 가서, 건너요 → 건너서. Nối hai việc liền nhau, việc sau làm ngay ở chỗ hoặc với người của việc trước. Khác -고 (Vùng 4) chỉ kể ra từng việc. Rất hay dùng khi chỉ đường. Chú ý: 돌다 (rẽ) mất ㄹ trước 세요 nên nói 도세요.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '사거리까지 (  ) 왼쪽으로 도세요.', ch: ['가서', '가세요', '갔어요', '가지만'], a: 0, vi: 'Đi đến ngã tư RỒI rẽ trái → 가서', pv: '(  ) đến ngã tư rồi rẽ trái.', chv: ['đi rồi', 'hãy đi', 'đã đi', 'đi nhưng'] },
      { ins: 'Từ gốc 건너다 (băng qua): “qua đường rồi …”', ch: ['길을 건너서', '길을 건너아서', '길을 건너요서', '길을 건넜서'], a: 0, vi: '건너요 → bỏ 요 → 건너서', chv: ['qua đường rồi', 'sai', 'sai: bỏ 요 rồi mới thêm 서', 'sai'] }
    ]
  },
  g_myeon: {
    r: 'city', title: '-(으)면', mean: 'nếu …, … thì …',
    rows: [['쭉 가면 은행이 있어요', 'jjuk gamyeon eunhaengi isseoyo', 'Đi thẳng thì sẽ thấy ngân hàng'], ['오른쪽으로 돌면 명동역이에요', 'oreunjjogeuro dolmyeon myeongdongyeogieyo', 'Rẽ phải là đến ga Myeongdong'], ['비가 오면 집에 있어요', 'biga omyeon jibe isseoyo', 'Nếu trời mưa thì tôi ở nhà'], ['시간이 있으면 같이 가요', 'sigani isseumyeon gachi gayo', 'Nếu có thời gian thì đi cùng nhé']],
    text: 'Bỏ 다 ở từ gốc. Không có phụ âm cuối hoặc tận cùng ㄹ thì thêm 면 (가면, 돌면), có phụ âm cuối thì thêm 으면 (있으면). Vế trước là điều kiện, vế sau là kết quả. Khi chỉ đường: “làm thế này thì sẽ thấy …”.',
    drill: [
      { ins: 'Từ gốc 있다 (có): “nếu có thời gian” nói thế nào?', ch: ['시간이 있으면', '시간이 있면', '시간이 있어면', '시간이 있고'], a: 0, vi: '있 có phụ âm cuối → 있으면', chv: ['nếu có thời gian', 'sai: có phụ âm cuối thì thêm 으면', 'sai', 'có thời gian và'] },
      { ins: 'Câu nào có nghĩa “Đi thẳng thì có hiệu thuốc”?', ch: ['쭉 가면 약국이 있어요.', '쭉 가지만 약국이 있어요.', '쭉 가고 싶어요.', '쭉 가지 마세요.'], a: 0, vi: 'Điều kiện → -(으)면', chv: ['Đi thẳng thì có hiệu thuốc.', 'Đi thẳng nhưng có hiệu thuốc.', 'Tôi muốn đi thẳng.', 'Đừng đi thẳng.'] }
    ]
  },
  g_dodwae: {
    r: 'city', title: '-아/어도 돼요?', mean: 'được phép … không?',
    rows: [['입어 봐도 돼요?', 'ibeo bwado dwaeyo?', 'Tôi mặc thử được không?'], ['여기 앉아도 돼요?', 'yeogi anjado dwaeyo?', 'Tôi ngồi đây được không?'], ['사진 찍어도 돼요?', 'sajin jjigeodo dwaeyo?', 'Tôi chụp ảnh được không?'], ['네, 입어 보세요', 'ne, ibeo boseyo', 'Vâng, bạn mặc thử đi'], ['아니요, 찍으면 안 돼요', 'aniyo, jjigeumyeon an dwaeyo', 'Không, không được chụp']],
    text: 'Lấy dạng -아요/-어요, bỏ 요, thêm 도 돼요? để xin phép. Muốn nói “thử làm” thì dùng -아/어 보다, nên “mặc thử được không” là 입어 봐도 돼요? Đồng ý: 네, -(으)세요. Không cho phép: -(으)면 안 돼요.',
    drill: [
      { ins: 'Từ gốc 앉다 (ngồi): xin phép ngồi ở đây', ch: ['여기 앉아도 돼요?', '여기 앉도 돼요?', '여기 앉아요 돼요?', '여기 앉으세요?'], a: 0, vi: '앉아요 → bỏ 요 → 앉아도 돼요?', chv: ['Tôi ngồi đây được không?', 'sai: cần dạng 앉아', 'sai', 'Bác ngồi đây ạ?'] },
      { ins: 'Ở cửa hàng giày, xin đi thử đôi giày', ch: ['신어 봐도 돼요?', '신어 주세요.', '신었어요?', '신지 마세요.'], a: 0, vi: '신다 (mang giày) → 신어 봐도 돼요?', chv: ['Tôi đi thử được không?', 'Mang giúp tôi với.', 'Bạn mang rồi à?', 'Đừng mang.'] }
    ]
  },
  g_eun: {
    r: 'city', title: 'Tính từ + (으)ㄴ + N', mean: 'N … (tính từ đứng trước danh từ)',
    rows: [['작은 가방', 'jageun gabang', 'Cái túi nhỏ'], ['큰 신발', 'keun sinbal', 'Đôi giày to'], ['예쁜 옷', 'yeppeun ot', 'Bộ quần áo đẹp'], ['빨간 모자', 'ppalgan moja', 'Cái mũ đỏ'], ['파란 티셔츠', 'paran tisyeocheu', 'Áo phông xanh dương'], ['더 작은 거 있어요?', 'deo jageun geo isseoyo?', 'Có cái nhỏ hơn không?']],
    text: 'Tiếng Hàn đặt tính từ TRƯỚC danh từ (ngược với tiếng Việt). Bỏ 다: không có phụ âm cuối thì thêm ㄴ (크다 → 큰, 예쁘다 → 예쁜), có phụ âm cuối thì thêm 은 (작다 → 작은). Màu sắc: 빨갛다 → 빨간, 파랗다 → 파란, 노랗다 → 노란, 하얗다 → 하얀, 검다 → 검은. 거 = cái, thứ (더 작은 거 = cái nhỏ hơn).',
    drill: [
      { ins: '“Cái túi đẹp” nói thế nào?', ch: ['예쁜 가방', '가방 예쁜', '예뻐요 가방', '예쁘은 가방'], a: 0, vi: 'Tính từ đứng trước: 예쁜 가방', chv: ['Cái túi đẹp', 'sai: tính từ đứng trước', 'sai: 예뻐요 chỉ dùng cuối câu', 'sai'] },
      { ins: 'Chọn từ đúng', ko: '(  ) 우산 있어요? 이거는 너무 작아요.', ch: ['큰', '커요', '크은', '큰요'], a: 0, vi: '크다 → 큰 + 우산', pv: 'Có cái ô (  ) không? Cái này nhỏ quá.', chv: ['to', 'to (dạng cuối câu)', 'sai', 'sai'] }
    ]
  }
});

TESTS.city = [
  { sec: 'nghe', audio: '무슨 일을 하세요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['저는 경찰이에요.', '경찰서에 가요.', '일이에요.', '네, 해요.'], a: 0, vi: 'Hỏi nghề → 저는 + nghề + 이에요/예요.', pv: 'Anh/chị làm nghề gì ạ?', chv: ['Tôi là cảnh sát.', 'Tôi đến đồn cảnh sát.', 'Là công việc.', 'Vâng, tôi làm.'] },
  { sec: 'nghe', audio: '얼마 바꿔 드릴까요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['오십 달러요.', '은행이에요.', '네, 바꿨어요.', '카드예요.'], a: 0, vi: 'Hỏi đổi bao nhiêu → số tiền.', pv: 'Quý khách muốn đổi bao nhiêu ạ?', chv: ['50 đô-la ạ.', 'Là ngân hàng.', 'Vâng, tôi đổi rồi.', 'Là thẻ.'] },
  { sec: 'nghe', audio: '명동역에 어떻게 가요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['쭉 가서 왼쪽으로 도세요.', '명동역이에요.', '지하철을 좋아해요.', '어제 갔어요.'], a: 0, vi: 'Hỏi đường → chỉ đường.', pv: 'Đến ga Myeongdong đi thế nào ạ?', chv: ['Đi thẳng rồi rẽ trái.', 'Là ga Myeongdong.', 'Tôi thích tàu điện ngầm.', 'Hôm qua tôi đã đi.'] },
  { sec: 'nghe', audio: '무슨 색을 좋아해요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['초록색을 좋아해요.', '색깔이 예뻐요.', '네, 좋아요.', '티셔츠예요.'], a: 0, vi: 'Hỏi thích màu gì → màu + 을/를 좋아해요.', pv: 'Bạn thích màu gì?', chv: ['Tôi thích màu xanh lá.', 'Màu đẹp quá.', 'Vâng, được.', 'Là áo phông.'] },
  { sec: 'nghe', audio: '이 신발 신어 봐도 돼요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['네, 신어 보세요.', '신발이에요.', '신발 가게예요.', '아니요, 신발이 없어요.'], a: 0, vi: 'Xin phép → 네, -(으)세요.', pv: 'Tôi đi thử đôi giày này được không?', chv: ['Vâng, bạn đi thử đi.', 'Là giày.', 'Là cửa hàng giày.', 'Không, không có giày.'] },
  { sec: 'nghe', audio: '사거리에서 오른쪽으로 돌면 은행이 있어요.', ins: 'Ngân hàng ở đâu?', ch: ['Rẽ phải ở ngã tư', 'Rẽ trái ở ngã tư', 'Đi thẳng qua ngã tư', 'Bên kia đường'], a: 0, vi: '오른쪽으로 돌면 = rẽ phải thì …', pv: 'Đến ngã tư rẽ phải thì có ngân hàng.', chv: ['Rẽ phải ở ngã tư', 'Rẽ trái ở ngã tư', 'Đi thẳng qua ngã tư', 'Bên kia đường'] },
  { sec: 'đọc', ko: '저는 학생이에요. 나중에 의사가 되고 싶어요.', ins: 'Ước mơ của người này là gì?', ch: ['Trở thành bác sĩ', 'Trở thành học sinh', 'Đi bệnh viện', 'Làm y tá'], a: 0, vi: '의사가 되고 싶어요 = muốn trở thành bác sĩ.', pv: 'Tôi là học sinh. Sau này tôi muốn trở thành bác sĩ.' },
  { sec: 'đọc', ko: '가: 이 바지 좀 (    )?\n나: 네, 저기에서 입어 보세요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['입어 봐도 돼요', '입었어요', '입지 마세요', '입을 거예요'], a: 0, vi: 'Xin phép → -아/어도 돼요?', pv: 'A: Tôi (  ) cái quần này?  B: Vâng, bạn mặc thử ở đằng kia.', chv: ['mặc thử được không', 'đã mặc', 'đừng mặc', 'sẽ mặc'] },
  { sec: 'đọc', ko: '오늘 은행에서 돈을 찾아야 해요. 카드하고 통장이 있어요.', ins: 'Câu nào đúng?', ch: ['Hôm nay người này phải rút tiền', 'Người này không có thẻ', 'Người này đổi đô-la', 'Người này đi bưu điện'], a: 0, vi: '찾아야 해요 = phải rút (tiền).', pv: 'Hôm nay tôi phải rút tiền ở ngân hàng. Tôi có thẻ và sổ tài khoản.' },
  { sec: 'đọc', ko: '우리 언니는 (    ) 가방을 좋아해요. 언니 가방은 다 빨간색이에요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['빨간', '파란', '노란', '하얀'], a: 0, vi: 'Túi của chị đều màu đỏ → 빨간 가방.', pv: 'Chị tôi thích túi (  ). Túi của chị đều màu đỏ.', chv: ['đỏ', 'xanh dương', 'vàng', 'trắng'] }
];

Object.assign(NPCS, {
  hana: { name: 'Chị Hana', ko: '기자 하나', topic: 'job' },
  yoon: { name: 'Anh Yoon', ko: '은행 직원 윤', topic: 'bank' },
  cho: { name: 'Chú cảnh sát Cho', ko: '경찰관 조', topic: 'way' },
  ara: { name: 'Chị Ara', ko: '옷 가게 직원 아라', topic: 'color' },
  shin: { name: 'Hoạ sĩ Shin', ko: '화가 신 선생님', topic: 'test' }
});

QUEST.done_beach = { text: 'Đi tàu KTX lên Seoul: Phố Myeongdong', npc: null };
Object.assign(QUEST, {
  job: { text: 'Chị phóng viên Hana đang phỏng vấn trên phố', npc: 'hana' },
  bank: { text: 'Đổi tiền ở ngân hàng với anh Yoon', npc: 'yoon' },
  way: { text: 'Hỏi đường chú cảnh sát Cho ở đồn cảnh sát', npc: 'cho' },
  color: { text: 'Thử quần áo ở cửa hàng của chị Ara', npc: 'ara' },
  test_city: { text: 'Thi thử với hoạ sĩ Shin ở quảng trường', npc: 'shin' },
  done_city: { text: 'Vùng 7 sắp mở. Ôn từ và ngữ pháp trong Sổ từ nhé', npc: null }
});

TEST_INTRO.city = [
  { s: 'npc', ko: '허허, 그림 좋아해요? 나는 화가 신이에요.', rom: 'heoheo, geurim joahaeyo? naneun hwaga sinieyo.', vi: 'Hà hà, cháu thích tranh không? Ta là hoạ sĩ Shin.' },
  { s: 'npc', ko: '그림을 그리기 전에 시험을 볼까요?', rom: 'geurimeul geurigi jeone siheomeul bolkkayo?', vi: 'Trước khi ta vẽ, cháu làm bài thi thử nhé? 6 câu nghe, 4 câu đọc, giống đề TOPIK I.' }
];
