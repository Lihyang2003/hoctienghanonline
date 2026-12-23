// Hàn Du Ký — Vùng 15: Thành phố sân bay Incheon (TOPIK 2, vùng 6, vùng cuối của TOPIK 2). Gia hạn visa, khám ở bệnh viện lớn, làm tình nguyện viên phiên dịch, ra sân bay về nước
REGIONS.incheon = { n: 15, lv: 2, name: 'Thành phố sân bay Incheon', ko: '인천 송도', short: 'Incheon', topics: ['visa', 'hospital', 'volunteer', 'airport'], test: 'kwonjang', explore: 'airportcity', spawn: [130, 640] };
REGION_ORDER.push('incheon');
Object.assign(TOPIC_NAME, { visa: 'Gia hạn visa', hospital: 'Khám ở bệnh viện lớn', volunteer: 'Làm tình nguyện', airport: 'Ra sân bay về nước', airportcity: 'Khám phá Incheon' });
Object.assign(TOPIC_KO, { visa: '비자 연장', hospital: '종합병원 진료', volunteer: '봉사 활동', airport: '출국하는 날', airportcity: '인천' });

Object.assign(W, {
  // ── Gia hạn visa ──
  bija: { ko: '비자', rom: 'bija', vi: 'Visa, thị thực', t: 'visa', ic: 'i:visa' },
  yeonjang: { ko: '연장', rom: 'yeonjang', vi: 'Việc gia hạn, kéo dài (연장해요)', t: 'visa', ic: 'i:extend' },
  deungnokjeung: { ko: '외국인 등록증', rom: 'oegugin deungnokjeung', vi: 'Thẻ đăng ký người nước ngoài (thẻ cư trú ở Hàn)', t: 'visa', ic: 'i:arc' },
  seoryu: { ko: '서류', rom: 'seoryu', vi: 'Giấy tờ, hồ sơ', t: 'visa', ic: 'i:documents' },
  sincheongseo: { ko: '신청서', rom: 'sincheongseo', vi: 'Đơn đăng ký, đơn xin', t: 'visa', ic: 'i:appform' },
  jakseonghaeyo: { ko: '작성해요', rom: 'jakseonghaeyo', vi: 'Điền, viết (đơn, giấy tờ) — từ gốc 작성하다', t: 'visa', ic: 'i:fillform' },
  mallyo: { ko: '만료', rom: 'mallyo', vi: 'Sự hết hạn (만료돼요 = hết hạn)', t: 'visa', ic: 'i:expire' },
  gigan: { ko: '기간', rom: 'gigan', vi: 'Thời hạn, khoảng thời gian', t: 'visa', ic: 'i:period' },
  beonhopyo: { ko: '번호표', rom: 'beonhopyo', vi: 'Phiếu số thứ tự (번호표를 뽑아요 = lấy số)', t: 'visa', ic: 'i:queueticket' },
  s_yeonjangharyeomyeon: { ko: '비자를 연장하려면 무슨 서류가 필요해요?', rom: 'bijareul yeonjangharyeomyeon museun seoryuga piryohaeyo?', vi: 'Muốn gia hạn visa thì cần giấy tờ gì ạ?', t: 'visa' },
  s_mallyodoeneunji: { ko: '비자가 언제 만료되는지 확인해 보세요.', rom: 'bijaga eonje mallyodoeneunji hwaginhae boseyo.', vi: 'Hãy kiểm tra xem visa khi nào hết hạn.', t: 'visa' },
  s_beonhopyo: { ko: '번호표를 뽑고 잠깐 기다려 주세요.', rom: 'beonhopyoreul ppopgo jamkkan gidaryeo juseyo.', vi: 'Hãy lấy số rồi đợi một lát.', t: 'visa' },
  s_jakseonghaeseo: { ko: '신청서를 작성해서 여권과 같이 내세요.', rom: 'sincheongseoreul jakseonghaeseo yeogwongwa gachi naeseyo.', vi: 'Hãy điền đơn rồi nộp cùng với hộ chiếu.', t: 'visa' },
  s_bangmunharyeomyeon: { ko: '방문하려면 먼저 인터넷으로 예약해야 해요.', rom: 'bangmunharyeomyeon meonjeo inteoneseuro yeyakaeya haeyo.', vi: 'Muốn đến làm thủ tục thì phải đặt lịch trên mạng trước.', t: 'visa' },
  s_eolmanageollineunji: { ko: '얼마나 걸리는지 알고 싶어요.', rom: 'eolmana geollineunji algo sipeoyo.', vi: 'Tôi muốn biết mất bao lâu.', t: 'visa' },

  // ── Khám ở bệnh viện lớn ──
  jonghapbyeongwon: { ko: '종합병원', rom: 'jonghapbyeongwon', vi: 'Bệnh viện đa khoa (bệnh viện lớn nhiều khoa)', t: 'hospital', ic: 'i:bighospital' },
  jeopsu: { ko: '접수', rom: 'jeopsu', vi: 'Việc đăng ký, tiếp nhận (접수해요 = đăng ký khám)', t: 'hospital', ic: 'i:reception' },
  jillyo: { ko: '진료', rom: 'jillyo', vi: 'Việc khám chữa bệnh (진료를 받아요 = được khám)', t: 'hospital', ic: 'i:checkup' },
  jeungsang: { ko: '증상', rom: 'jeungsang', vi: 'Triệu chứng', t: 'hospital', ic: 'i:pain' },
  geomsa: { ko: '검사', rom: 'geomsa', vi: 'Việc xét nghiệm, kiểm tra (피 검사 = xét nghiệm máu)', t: 'hospital', ic: 'i:medtest' },
  gyeolgwa: { ko: '결과', rom: 'gyeolgwa', vi: 'Kết quả', t: 'hospital', ic: 'i:result' },
  ibwon: { ko: '입원', rom: 'ibwon', vi: 'Việc nhập viện (입원해요; 퇴원 = ra viện)', t: 'hospital', ic: 'i:hospitalbed' },
  susul: { ko: '수술', rom: 'susul', vi: 'Ca phẫu thuật, mổ (수술해요)', t: 'hospital', ic: 'i:surgery' },
  boheom: { ko: '건강 보험', rom: 'geongang boheom', vi: 'Bảo hiểm y tế', t: 'hospital', ic: 'i:insurance' },
  s_eodieseojeopsu: { ko: '처음 왔는데 어디에서 접수해요?', rom: 'cheoeum wanneunde eodieseo jeopsuhaeyo?', vi: 'Tôi đến lần đầu, đăng ký khám ở đâu ạ?', t: 'hospital' },
  s_jeongdoyeyo: { ko: '배가 너무 아파서 잠을 못 잘 정도예요.', rom: 'baega neomu apaseo jameul mot jal jeongdoyeyo.', vi: 'Bụng đau đến mức không ngủ được.', t: 'hospital' },
  s_geomsahagonaseo: { ko: '검사를 하고 나서 결과를 알려 드릴게요.', rom: 'geomsareul hago naseo gyeolgwareul allyeo deurilgeyo.', vi: 'Xét nghiệm xong tôi sẽ báo kết quả cho anh/chị.', t: 'hospital' },
  s_susulpiryo: { ko: '수술은 필요 없지만 며칠 동안 푹 쉬어야 해요.', rom: 'susureun piryo eopjiman myeochil dongan puk swieoya haeyo.', vi: 'Không cần mổ nhưng phải nghỉ ngơi thật kỹ vài ngày.', t: 'hospital' },
  s_boheom: { ko: '외국인 등록증이 있으면 건강 보험을 받을 수 있어요.', rom: 'oegugin deungnokjeungi isseumyeon geongang boheomeul badeul su isseoyo.', vi: 'Nếu có thẻ đăng ký người nước ngoài thì được hưởng bảo hiểm y tế.', t: 'hospital' },
  s_meokgonaseo: { ko: '약은 밥을 먹고 나서 드세요.', rom: 'yageun babeul meokgo naseo deuseyo.', vi: 'Thuốc thì hãy uống sau khi ăn cơm.', t: 'hospital' },

  // ── Làm tình nguyện ──
  bongsa: { ko: '봉사 활동', rom: 'bongsa hwaldong', vi: 'Hoạt động tình nguyện', t: 'volunteer', ic: 'i:volunteering' },
  jawonbongsaja: { ko: '자원봉사자', rom: 'jawonbongsaja', vi: 'Tình nguyện viên', t: 'volunteer', ic: 'i:helper' },
  damunhwa: { ko: '다문화 가정', rom: 'damunhwa gajeong', vi: 'Gia đình đa văn hoá (có bố hoặc mẹ là người nước ngoài)', t: 'volunteer', ic: 'i:multicultural' },
  tongyeok: { ko: '통역', rom: 'tongyeok', vi: 'Việc phiên dịch nói (통역해요; 번역 = dịch viết)', t: 'volunteer', ic: 'i:interpret' },
  chamyeo: { ko: '참여', rom: 'chamyeo', vi: 'Sự tham gia (참여해요)', t: 'volunteer', ic: 'i:join' },
  boram: { ko: '보람', rom: 'boram', vi: 'Cảm giác việc mình làm có ý nghĩa (보람이 있어요 = thấy đáng công)', t: 'volunteer', ic: 'i:fulfil' },
  doum: { ko: '도움', rom: 'doum', vi: 'Sự giúp đỡ (도움이 돼요 = có ích, giúp được)', t: 'volunteer', ic: 'i:helpout' },
  gibu: { ko: '기부', rom: 'gibu', vi: 'Việc quyên góp, ủng hộ (기부해요)', t: 'volunteer', ic: 'i:donate' },
  ijumin: { ko: '이주민', rom: 'ijumin', vi: 'Người nhập cư (người từ nước khác đến sống)', t: 'volunteer', ic: 'i:newcomer' },
  s_tongyeokhagido: { ko: '저는 통역을 하기도 하고 아이들한테 베트남어를 가르치기도 해요.', rom: 'jeoneun tongyeogeul hagido hago aideulhante beteunameoreul gareuchigido haeyo.', vi: 'Tôi khi thì phiên dịch, khi thì dạy tiếng Việt cho bọn trẻ.', t: 'volunteer' },
  s_ppunmananira: { ko: '봉사 활동은 남을 도울 뿐만 아니라 저도 많이 배워요.', rom: 'bongsa hwaldongeun nameul doul ppunman anira jeodo mani baewoyo.', vi: 'Làm tình nguyện không chỉ giúp người khác mà bản thân tôi cũng học được nhiều.', t: 'volunteer' },
  s_chamyeohago: { ko: '이번 주말 봉사 활동에 참여하고 싶어요.', rom: 'ibeon jumal bongsa hwaldonge chamyeohago sipeoyo.', vi: 'Tôi muốn tham gia hoạt động tình nguyện cuối tuần này.', t: 'volunteer' },
  s_boramisseoyo: { ko: '조금 힘들지만 정말 보람이 있어요.', rom: 'jogeum himdeuljiman jeongmal borami isseoyo.', vi: 'Hơi vất vả nhưng thật sự thấy rất ý nghĩa.', t: 'volunteer' },
  s_gibuhagido: { ko: '안 입는 옷을 모아서 기부하기도 해요.', rom: 'an imneun oseul moaseo gibuhagido haeyo.', vi: 'Có khi chúng tôi gom quần áo không mặc nữa để quyên góp.', t: 'volunteer' },
  s_doumidwaeyo: { ko: '베트남어를 할 수 있어서 큰 도움이 돼요.', rom: 'beteunameoreul hal su isseoseo keun doumi dwaeyo.', vi: 'Bạn nói được tiếng Việt nên giúp ích rất nhiều.', t: 'volunteer' },

  // ── Ra sân bay về nước ──
  chulguk: { ko: '출국', rom: 'chulguk', vi: 'Việc xuất cảnh, rời khỏi đất nước (출국해요; 입국 = nhập cảnh)', t: 'airport', ic: 'i:departure' },
  tapseunggwon: { ko: '탑승권', rom: 'tapseunggwon', vi: 'Thẻ lên máy bay', t: 'airport', ic: 'i:boardingpass' },
  suhamul: { ko: '수하물', rom: 'suhamul', vi: 'Hành lý ký gửi (부치다 = gửi hành lý)', t: 'airport', ic: 'i:checkbag' },
  mugae: { ko: '무게', rom: 'mugae', vi: 'Cân nặng, trọng lượng', t: 'airport', ic: 'i:weight' },
  boangeomsa: { ko: '보안 검색', rom: 'boan geomsa', vi: 'Kiểm tra an ninh', t: 'airport', ic: 'i:security' },
  myeonsejeom: { ko: '면세점', rom: 'myeonsejeom', vi: 'Cửa hàng miễn thuế', t: 'airport', ic: 'i:dutyfree' },
  tapseunggu: { ko: '탑승구', rom: 'tapseunggu', vi: 'Cửa ra máy bay (gate)', t: 'airport', ic: 'i:boardgate' },
  jiyeon: { ko: '지연', rom: 'jiyeon', vi: 'Sự chậm trễ (지연돼요 = bị hoãn, bị trễ)', t: 'airport', ic: 'i:delay' },
  hwanseung: { ko: '환승', rom: 'hwanseung', vi: 'Việc chuyển tuyến, quá cảnh (환승해요)', t: 'airport', ic: 'i:layover' },
  s_jiyeondoeljul: { ko: '비행기가 두 시간이나 지연될 줄 몰랐어요.', rom: 'bihaenggiga du siganina jiyeondoel jul mollasseoyo.', vi: 'Tôi không ngờ máy bay lại bị trễ tận hai tiếng.', t: 'airport' },
  s_mugaeneomeumyeon: { ko: '가방 무게가 23킬로그램을 넘으면 돈을 더 내야 해요.', rom: 'gabang mugaega isipsam killogeuraemeul neomeumyeon doneul deo naeya haeyo.', vi: 'Nếu túi nặng quá 23 ki-lô-gam thì phải trả thêm tiền.', t: 'airport' },
  s_tapseungguneun: { ko: '탑승구는 출발 30분 전에 닫혀요.', rom: 'tapseungguneun chulbal samsip bun jeone dachyeoyo.', vi: 'Cửa ra máy bay đóng 30 phút trước giờ khởi hành.', t: 'airport' },
  s_noteubuk: { ko: '보안 검색을 받을 때 노트북은 가방에서 꺼내 주세요.', rom: 'boan geomsaegeul badeul ttae noteubugeun gabangeseo kkeonae juseyo.', vi: 'Khi kiểm tra an ninh, hãy lấy máy tính xách tay ra khỏi túi.', t: 'airport' },
  s_wasseumyeon: { ko: '다음에 꼭 한국에 다시 왔으면 좋겠어요.', rom: 'daeume kkok hanguge dasi wasseumyeon jokesseoyo.', vi: 'Tôi mong lần sau nhất định lại được đến Hàn Quốc.', t: 'airport' },
  s_bogosipeul: { ko: '한국 친구들이 많이 보고 싶을 거예요.', rom: 'hanguk chingudeuri mani bogo sipeul geoyeyo.', vi: 'Tôi sẽ nhớ các bạn Hàn Quốc lắm.', t: 'airport' },

  // ── Khám phá Incheon ──
  n_incheon: { ko: '인천', rom: 'incheon', vi: 'Incheon (thành phố cảng phía tây Seoul, có sân bay quốc tế lớn nhất Hàn Quốc)', t: 'airportcity' },
  n_songdo: { ko: '송도 센트럴파크', rom: 'songdo senteureolpakeu', vi: 'Công viên trung tâm Songdo (có kênh nước biển giữa các toà nhà cao tầng)', t: 'airportcity' },
  n_suro: { ko: '해수로', rom: 'haesuro', vi: 'Kênh nước biển chảy qua công viên', t: 'airportcity' },
  n_sutaek: { ko: '수상 택시', rom: 'susang taeksi', vi: 'Taxi trên nước (thuyền nhỏ chở khách dọc kênh)', t: 'airportcity' },
  n_churipguk: { ko: '출입국·외국인청', rom: 'churipguk oegugincheong', vi: 'Cục xuất nhập cảnh và người nước ngoài (nơi làm visa, thẻ cư trú)', t: 'airportcity' },
  n_eungeupsil: { ko: '응급실', rom: 'eungeupsil', vi: 'Phòng cấp cứu', t: 'airportcity' },
  n_jiwonsenteo: { ko: '다문화 가족 지원 센터', rom: 'damunhwa gajok jiwon senteo', vi: 'Trung tâm hỗ trợ gia đình đa văn hoá', t: 'airportcity' },
  n_cheoldo: { ko: '공항철도', rom: 'gonghangcheoldo', vi: 'Tàu điện sân bay (chạy từ Seoul ra sân bay Incheon)', t: 'airportcity' },
  n_rimujin: { ko: '공항 리무진 버스', rom: 'gonghang rimujin beoseu', vi: 'Xe buýt limousine ra sân bay', t: 'airportcity' },
  n_teomineol: { ko: '인천국제공항 제1여객터미널', rom: 'incheon gukje gonghang je il yeogaek teomineol', vi: 'Nhà ga hành khách số 1 sân bay quốc tế Incheon', t: 'airportcity' },
  n_gwanjetap: { ko: '관제탑', rom: 'gwanjetap', vi: 'Tháp điều khiển không lưu', t: 'airportcity' },
  n_hwallyuro: { ko: '활주로', rom: 'hwaljuro', vi: 'Đường băng', t: 'airportcity' },
  n_kateu: { ko: '수하물 카트', rom: 'suhamul kateu', vi: 'Xe đẩy hành lý', t: 'airportcity' },
  n_mulbeom: { ko: '점박이물범', rom: 'jeombagimulbeom', vi: 'Hải cẩu đốm (loài hải cẩu sống ở biển Incheon, linh vật của thành phố)', t: 'airportcity' }
});

Object.assign(TOPICS, {
  visa: {
    npc: 'jangofc',
    steps: [
      { s: 'npc', ko: '어서 오세요. 인천 출입국·외국인청입니다. 무엇을 도와드릴까요?', rom: 'eoseo oseyo. incheon churipguk oegugincheongimnida. mueoseul dowadeurilkkayo?', vi: 'Xin mời vào. Đây là Cục xuất nhập cảnh và người nước ngoài Incheon. Tôi có thể giúp gì ạ?' },
      { learn: ['bija', 'yeonjang'] },
      { q: 'lp', w: 'bija' },
      { q: 'rp', w: 'yeonjang' },
      { gram: 'g_ryeomyeon' },
      { r: ['s_yeonjangharyeomyeon', ['비자를 연장하면서 무슨 서류가 필요해요?', 'bijareul yeonjanghamyeonseo museun seoryuga piryohaeyo?', 'Vừa gia hạn visa vừa cần giấy tờ gì?', 'Mục đích, “muốn … thì”: -(으)려면'], ['비자를 연장하려고 무슨 서류가 필요해요?', 'bijareul yeonjangharyeogo museun seoryuga piryohaeyo?', '(sai)', 'Hỏi điều kiện cần: -(으)려면 … 필요해요']], ok: [0], h: 'Hỏi muốn gia hạn visa thì cần giấy tờ gì' },
      { learn: ['seoryu', 'deungnokjeung'] },
      { q: 'lp', w: 'seoryu' },
      { q: 'rp', w: 'deungnokjeung' },
      { s: 'npc', ko: '여권하고 외국인 등록증, 그리고 재학 증명서가 필요해요.', rom: 'yeogwonhago oegugin deungnokjeung, geurigo jaehak jeungmyeongseoga piryohaeyo.', vi: 'Cần hộ chiếu, thẻ đăng ký người nước ngoài và giấy xác nhận đang đi học.' },
      { r: [['재학 증명서는 학교에서 받으면 돼요?', 'jaehak jeungmyeongseoneun hakgyoeseo badeumyeon dwaeyo?', 'Giấy xác nhận đang đi học thì lấy ở trường là được ạ?'], ['여권이 맛있어요?', 'yeogwoni masisseoyo?', 'Hộ chiếu có ngon không?', 'Hãy hỏi lấy giấy xác nhận ở đâu'], 'aniyo'], ok: [0], h: 'Hỏi lấy giấy xác nhận đi học ở trường có được không' },
      { s: 'npc', ko: '네, 학교 행정실에서 받을 수 있어요.', rom: 'ne, hakgyo haengjeongsireseo badeul su isseoyo.', vi: 'Vâng, bạn lấy được ở phòng hành chính của trường.' },
      { learn: ['mallyo', 'gigan'] },
      { q: 'lp', w: 'mallyo' },
      { q: 'rp', w: 'gigan' },
      { gram: 'g_neunji' },
      { s: 'npc', w: 's_mallyodoeneunji' },
      { r: [['다음 달 10일에 만료돼요. 그래서 왔어요.', 'daeum dal siboire mallyodwaeyo. geuraeseo wasseoyo.', 'Ngày 10 tháng sau là hết hạn. Vì vậy tôi đến ạ.'], ['어제 비자를 먹었어요.', 'eoje bijareul meogeosseoyo.', 'Hôm qua tôi ăn visa.', 'Hãy nói ngày visa hết hạn'], 'aniyo'], ok: [0], h: 'Nói visa hết hạn ngày 10 tháng sau' },
      { s: 'npc', ko: '아직 기간이 남았네요. 만료되기 전에 꼭 신청하세요.', rom: 'ajik gigani namanneyo. mallyodoegi jeone kkok sincheonghaseyo.', vi: 'Vẫn còn hạn nhỉ. Nhớ nộp đơn trước khi hết hạn nhé.' },
      { learn: ['beonhopyo'] },
      { q: 'lp', w: 'beonhopyo' },
      { s: 'npc', w: 's_beonhopyo' },
      { learn: ['sincheongseo', 'jakseonghaeyo'] },
      { q: 'lp', w: 'sincheongseo' },
      { q: 'rp', w: 'jakseonghaeyo' },
      { s: 'npc', w: 's_jakseonghaeseo' },
      { s: 'npc', ko: '처리하는 데 보통 2주쯤 걸려요.', rom: 'cheorihaneun de botong ijujjeum geollyeoyo.', vi: 'Xử lý thường mất khoảng 2 tuần.' },
      { r: ['s_eolmanageollineunji', ['얼마나 걸리는지 알아요.', 'eolmana geollineunji arayo.', 'Tôi biết mất bao lâu.', 'Anh vừa nói rồi; hãy hỏi lại cho chắc: 알고 싶어요'], ['얼마나 걸려는지 알고 싶어요.', 'eolmana geollyeoneunji algo sipeoyo.', '(sai)', 'Động từ + 는지: 걸리는지']], ok: [0], h: 'Hỏi lại cho chắc: muốn biết mất bao lâu' },
      { s: 'npc', ko: '결과는 문자로 알려 드려요. 다음에는 꼭 예약하고 오세요.', rom: 'gyeolgwaneun munjaro allyeo deuryeoyo. daeumeneun kkok yeyakago oseyo.', vi: 'Kết quả sẽ báo bằng tin nhắn. Lần sau nhớ đặt lịch rồi hãy đến nhé.' },
      { s: 'npc', w: 's_bangmunharyeomyeon' },
      { q: 'build', w: 's_yeonjangharyeomyeon', tiles: ['비자를', '연장하려면', '무슨', '서류가', '필요해요?'], extra: ['연장하려고'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '체류 기간 연장 안내\n· 만료일 4개월 전부터 신청할 수 있습니다.\n· 방문 전에 인터넷으로 예약하세요.\n· 수수료: 6만 원', ch: ['Phải đặt lịch trên mạng trước, phí 60.000 won', 'Chỉ được nộp đơn sau khi hết hạn', 'Không cần đặt lịch', 'Phí 6.000 won'], a: 0, vi: '방문 전에 인터넷으로 예약하세요 = đặt lịch trên mạng trước khi đến; 6만 원 = 60.000 won', pv: 'Hướng dẫn gia hạn thời gian lưu trú. Có thể nộp đơn từ 4 tháng trước ngày hết hạn. Hãy đặt lịch trên mạng trước khi đến. Lệ phí: 60.000 won.' },
      { q: 'mc', ins: 'Nghe: người này muốn làm gì?', audio: '외국인 등록증을 잃어버렸어요. 다시 받으려면 어떻게 해야 돼요?', ch: ['Làm lại thẻ đăng ký người nước ngoài bị mất', 'Gia hạn hộ chiếu', 'Xin visa du lịch', 'Đổi tiền'], a: 0, vi: '잃어버렸어요 = làm mất; 다시 받으려면 = muốn được cấp lại thì', pv: 'Tôi làm mất thẻ đăng ký người nước ngoài. Muốn được cấp lại thì phải làm thế nào ạ?' },
      { q: 'type', w: 'bija' },
      { q: 'dict', w: 'seoryu' },
      { s: 'npc', ko: '서류가 다 있네요. 접수됐습니다.', rom: 'seoryuga da inneyo. jeopsudwaetseumnida.', vi: 'Đủ giấy tờ rồi. Hồ sơ đã được tiếp nhận.' },
      { r: [['감사합니다. 문자 기다릴게요!', 'gamsahamnida. munja gidarilgeyo!', 'Cảm ơn anh. Tôi sẽ đợi tin nhắn ạ!'], ['네, 번호표예요.', 'ne, beonhopyoyeyo.', 'Vâng, là phiếu số.', 'Hãy cảm ơn anh'], 'aniyo'], ok: [0], h: 'Cảm ơn và nói sẽ đợi tin nhắn' }
    ]
  },

  hospital: {
    npc: 'drlim',
    steps: [
      { s: 'npc', ko: '안녕하세요. 저는 인천 종합병원 내과 의사 임지훈이에요.', rom: 'annyeonghaseyo. jeoneun incheon jonghapbyeongwon naegwa uisa im jihunieyo.', vi: 'Xin chào. Tôi là Lim Jihoon, bác sĩ khoa nội Bệnh viện đa khoa Incheon.' },
      { learn: ['jonghapbyeongwon', 'jeopsu'] },
      { q: 'lp', w: 'jonghapbyeongwon' },
      { q: 'rp', w: 'jeopsu' },
      { s: 'npc', ko: '접수는 하셨어요?', rom: 'jeopsuneun hasyeosseoyo?', vi: 'Bạn đã đăng ký khám chưa?' },
      { r: ['s_eodieseojeopsu', ['처음 왔는데 어디에서 수술해요?', 'cheoeum wanneunde eodieseo susulhaeyo?', 'Tôi mới đến lần đầu, mổ ở đâu ạ?', 'Bạn cần ĐĂNG KÝ khám, chưa phải mổ'], 'aniyo'], ok: [0], h: 'Nói bạn đến lần đầu và hỏi đăng ký khám ở đâu' },
      { s: 'npc', ko: '1층 원무과에서 접수하고 오세요. 외국인 등록증을 꼭 가져가세요.', rom: 'il cheung wonmugwaeseo jeopsuhago oseyo. oegugin deungnokjeungeul kkok gajyeogaseyo.', vi: 'Bạn đăng ký ở quầy tiếp nhận tầng 1 rồi quay lại nhé. Nhớ mang thẻ đăng ký người nước ngoài.' },
      { learn: ['boheom'] },
      { q: 'lp', w: 'boheom' },
      { s: 'npc', w: 's_boheom' },
      { learn: ['jillyo', 'jeungsang'] },
      { q: 'lp', w: 'jillyo' },
      { q: 'rp', w: 'jeungsang' },
      { s: 'npc', ko: '자, 진료를 시작할게요. 어떤 증상이 있어요?', rom: 'ja, jillyoreul sijakalgeyo. eotteon jeungsangi isseoyo?', vi: 'Nào, bắt đầu khám nhé. Bạn có triệu chứng gì?' },
      { gram: 'g_jeongdo' },
      { r: ['s_jeongdoyeyo', ['배가 너무 아파서 잠을 못 잘 정도이에요.', 'baega neomu apaseo jameul mot jal jeongdoieyo.', '(sai)', '정도 không có phụ âm cuối: 정도예요'], ['배가 조금 아파서 잠을 잘 잘 정도예요.', 'baega jogeum apaseo jameul jal jal jeongdoyeyo.', 'Bụng hơi đau đến mức ngủ ngon.', 'Bạn đau NHIỀU, không ngủ được']], ok: [0], h: 'Nói bụng đau đến mức không ngủ được' },
      { s: 'npc', ko: '언제부터 아팠어요?', rom: 'eonjebuteo apasseoyo?', vi: 'Bạn bị đau từ khi nào?' },
      { r: [['그저께 밤부터 아팠어요. 열도 조금 있어요.', 'geujeokke bambuteo apasseoyo. yeoldo jogeum isseoyo.', 'Tôi đau từ tối hôm kia. Cũng hơi sốt nữa.'], ['종합병원이에요.', 'jonghapbyeongwonieyo.', 'Là bệnh viện đa khoa.', 'Hãy nói đau từ khi nào'], 'aniyo'], ok: [0], h: 'Nói đau từ tối hôm kia và hơi sốt' },
      { learn: ['geomsa', 'gyeolgwa'] },
      { q: 'lp', w: 'geomsa' },
      { q: 'rp', w: 'gyeolgwa' },
      { gram: 'g_gonaseo' },
      { s: 'npc', w: 's_geomsahagonaseo' },
      { learn: ['ibwon', 'susul'] },
      { q: 'lp', w: 'ibwon' },
      { q: 'rp', w: 'susul' },
      { s: 'npc', ko: '검사 결과가 나왔어요. 장염이에요.', rom: 'geomsa gyeolgwaga nawasseoyo. jangyeomieyo.', vi: 'Có kết quả xét nghiệm rồi. Bạn bị viêm ruột.' },
      { r: [['입원해야 돼요? 수술도 해야 돼요?', 'ibwonhaeya dwaeyo? susuldo haeya dwaeyo?', 'Tôi có phải nhập viện không? Có phải mổ không ạ?'], ['장염이 좋아요.', 'jangyeomi joayo.', 'Tôi thích viêm ruột.', 'Hãy hỏi có phải nhập viện, có phải mổ không'], 'aniyo'], ok: [0], h: 'Lo lắng hỏi có phải nhập viện, có phải mổ không' },
      { s: 'npc', w: 's_susulpiryo' },
      { s: 'npc', ko: '처방전을 드릴게요. 약은 하루에 세 번 드세요.', rom: 'cheobangjeoneul deurilgeyo. yageun harue se beon deuseyo.', vi: 'Tôi đưa đơn thuốc nhé. Thuốc uống ngày ba lần.' },
      { s: 'npc', w: 's_meokgonaseo' },
      { r: [['네, 밥을 먹고 나서 먹을게요.', 'ne, babeul meokgo naseo meogeulgeyo.', 'Vâng, tôi sẽ uống sau khi ăn cơm.'], ['네, 밥을 먹기 전에 먹을게요.', 'ne, babeul meokgi jeone meogeulgeyo.', 'Vâng, tôi sẽ uống trước khi ăn cơm.', 'Bác sĩ dặn uống SAU khi ăn'], 'aniyo'], ok: [0], h: 'Hứa sẽ uống thuốc sau khi ăn cơm' },
      { s: 'npc', ko: '밥을 먹고 나서 30분 후에 드시면 돼요. 그리고 매운 음식은 먹지 마세요.', rom: 'babeul meokgo naseo samsip bun hue deusimyeon dwaeyo. geurigo maeun eumsigeun meokji maseyo.', vi: 'Ăn cơm xong 30 phút rồi uống là được. Và đừng ăn đồ cay nhé.' },
      { q: 'build', w: 's_geomsahagonaseo', tiles: ['검사를', '하고', '나서', '결과를', '알려', '드릴게요.'], extra: ['하면서'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '인천 종합병원 진료 안내\n평일: 오전 9시 ~ 오후 5시\n토요일: 오전 9시 ~ 12시\n일요일, 공휴일: 응급실만 진료합니다.', ch: ['Chủ nhật chỉ có phòng cấp cứu khám', 'Thứ bảy khám đến 5 giờ chiều', 'Chủ nhật khám bình thường', 'Ngày thường mở cửa từ 12 giờ'], a: 0, vi: '일요일, 공휴일: 응급실만 = Chủ nhật, ngày lễ: chỉ phòng cấp cứu', pv: 'Hướng dẫn khám bệnh Bệnh viện đa khoa Incheon. Ngày thường: 9 giờ sáng đến 5 giờ chiều. Thứ bảy: 9 giờ đến 12 giờ trưa. Chủ nhật, ngày lễ: chỉ phòng cấp cứu khám.' },
      { q: 'mc', ins: 'Nghe: bác sĩ dặn gì?', audio: '이 약을 먹으면 졸릴 수 있어요. 약을 먹고 나서 운전하지 마세요.', ch: ['Uống thuốc xong thì đừng lái xe vì có thể buồn ngủ', 'Lái xe xong rồi uống thuốc', 'Thuốc này giúp tỉnh ngủ', 'Phải uống thuốc trước khi ngủ'], a: 0, vi: '졸릴 수 있어요 = có thể buồn ngủ; 먹고 나서 운전하지 마세요 = uống xong đừng lái xe', pv: 'Uống thuốc này có thể buồn ngủ. Uống thuốc xong thì đừng lái xe.' },
      { q: 'type', w: 'jeopsu' },
      { q: 'dict', w: 'geomsa' },
      { s: 'npc', ko: '물을 많이 마시고 푹 쉬세요. 빨리 나을 거예요.', rom: 'mureul mani masigo puk swiseyo. ppalli naeul geoyeyo.', vi: 'Uống nhiều nước và nghỉ ngơi thật kỹ. Bạn sẽ mau khỏi thôi.' },
      { r: [['감사합니다, 선생님. 약 잘 먹을게요.', 'gamsahamnida, seonsaengnim. yak jal meogeulgeyo.', 'Cảm ơn bác sĩ. Tôi sẽ uống thuốc đầy đủ.'], ['네, 매운 떡볶이 먹으러 갈게요.', 'ne, maeun tteokbokki meogeureo galgeyo.', 'Vâng, tôi sẽ đi ăn tteokbokki cay.', 'Bác sĩ dặn đừng ăn đồ cay'], 'aniyo'], ok: [0], h: 'Cảm ơn bác sĩ và hứa uống thuốc đầy đủ' }
    ]
  },

  volunteer: {
    npc: 'soheevol',
    steps: [
      { s: 'npc', ko: '반가워요! 저는 다문화 가족 지원 센터에서 일하는 김소희예요.', rom: 'bangawoyo! jeoneun damunhwa gajok jiwon senteoeseo ilhaneun gim sohuiyeyo.', vi: 'Rất vui được gặp bạn! Tôi là Kim Sohee, làm việc ở Trung tâm hỗ trợ gia đình đa văn hoá.' },
      { learn: ['bongsa', 'jawonbongsaja'] },
      { q: 'lp', w: 'bongsa' },
      { q: 'rp', w: 'jawonbongsaja' },
      { s: 'npc', ko: '요즘 자원봉사자가 부족해서 걱정이에요.', rom: 'yojeum jawonbongsajaga bujokaeseo geokjeongieyo.', vi: 'Dạo này thiếu tình nguyện viên nên tôi lo lắm.' },
      { learn: ['chamyeo'] },
      { q: 'lp', w: 'chamyeo' },
      { r: ['s_chamyeohago', ['이번 주말 봉사 활동에 참여해서 싶어요.', 'ibeon jumal bongsa hwaldonge chamyeohaeseo sipeoyo.', '(sai)', 'Muốn: -고 싶어요'], ['이번 주말 봉사 활동이 부족해요.', 'ibeon jumal bongsa hwaldongi bujokaeyo.', 'Cuối tuần này thiếu hoạt động tình nguyện.', 'Hãy nói bạn muốn tham gia']], ok: [0], h: 'Nói bạn muốn tham gia hoạt động tình nguyện cuối tuần này' },
      { s: 'npc', ko: '정말요? 고마워요! 혹시 베트남어 할 수 있어요?', rom: 'jeongmallyo? gomawoyo! hoksi beteunameo hal su isseoyo?', vi: 'Thật à? Cảm ơn bạn! Bạn có nói được tiếng Việt không?' },
      { learn: ['damunhwa', 'ijumin'] },
      { q: 'lp', w: 'damunhwa' },
      { q: 'rp', w: 'ijumin' },
      { r: [['네, 저는 베트남 사람이에요. 베트남어를 잘해요.', 'ne, jeoneun beteunam saramieyo. beteunameoreul jalhaeyo.', 'Vâng, tôi là người Việt Nam. Tôi giỏi tiếng Việt.'], ['아니요, 한국어를 몰라요.', 'aniyo, hangugeoreul mollayo.', 'Không, tôi không biết tiếng Hàn.', 'Bạn biết cả hai thứ tiếng'], 'aniyo'], ok: [0], h: 'Nói bạn là người Việt và giỏi tiếng Việt' },
      { s: 'npc', ko: '우리 센터에는 베트남에서 온 다문화 가정이 많아요.', rom: 'uri senteoeneun beteunameseo on damunhwa gajeongi manayo.', vi: 'Trung tâm chúng tôi có nhiều gia đình đa văn hoá đến từ Việt Nam.' },
      { learn: ['doum', 'tongyeok'] },
      { q: 'lp', w: 'doum' },
      { q: 'rp', w: 'tongyeok' },
      { s: 'npc', w: 's_doumidwaeyo' },
      { gram: 'g_gido' },
      { s: 'npc', ko: '자원봉사자들은 여기서 무슨 일을 해요?', rom: 'jawonbongsajadeureun yeogiseo museun ireul haeyo?', vi: 'Các tình nguyện viên ở đây làm những việc gì?' },
      { s: 'npc', w: 's_tongyeokhagido' },
      { r: [['저도 병원에서 통역을 하기도 할 수 있어요.', 'jeodo byeongwoneseo tongyeogeul hagido hal su isseoyo.', '(sai)', 'Nói đơn giản: 통역할 수 있어요'], ['저도 병원에서 통역할 수 있어요.', 'jeodo byeongwoneseo tongyeokal su isseoyo.', 'Tôi cũng có thể phiên dịch ở bệnh viện.'], ['저는 통역을 싫어하기도 해요.', 'jeoneun tongyeogeul sireohagido haeyo.', 'Tôi cũng có khi ghét phiên dịch.', 'Hãy nói bạn có thể giúp']], ok: [1], h: 'Nói bạn cũng có thể phiên dịch ở bệnh viện' },
      { learn: ['gibu'] },
      { q: 'lp', w: 'gibu' },
      { s: 'npc', w: 's_gibuhagido' },
      { learn: ['boram'] },
      { q: 'lp', w: 'boram' },
      { gram: 'g_ppunmanani' },
      { s: 'npc', ko: '봉사 활동을 하면 어떤 점이 좋아요?', rom: 'bongsa hwaldongeul hamyeon eotteon jeomi joayo?', vi: 'Làm tình nguyện thì có điểm gì tốt?' },
      { r: ['s_ppunmananira', ['봉사 활동은 남을 돕을 뿐만 아니라 저도 많이 배워요.', 'bongsa hwaldongeun nameul dobeul ppunman anira jeodo mani baewoyo.', '(sai)', 'Gốc ㅂ: 돕다 → 도울'], ['봉사 활동은 남을 도울 뿐만 아니라 저는 아무것도 안 배워요.', 'bongsa hwaldongeun nameul doul ppunman anira jeoneun amugeotdo an baewoyo.', 'Không chỉ giúp người khác mà tôi chẳng học được gì.', '뿐만 아니라 nối hai điều TỐT']], ok: [0], h: 'Nói làm tình nguyện không chỉ giúp người khác mà mình cũng học được nhiều' },
      { s: 'npc', w: 's_boramisseoyo' },
      { q: 'build', w: 's_ppunmananira', tiles: ['봉사 활동은', '남을', '도울', '뿐만 아니라', '저도', '많이', '배워요.'], extra: ['돕을'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '자원봉사자 모집\n· 활동: 통역, 한국어 수업 돕기\n· 시간: 매주 토요일 오후 2시 ~ 5시\n· 베트남어를 할 수 있는 분 환영!', ch: ['Tìm tình nguyện viên phiên dịch, chiều thứ bảy hằng tuần', 'Làm việc mỗi sáng chủ nhật', 'Chỉ tuyển người Hàn Quốc', 'Được trả lương theo giờ'], a: 0, vi: '자원봉사자 모집 = tuyển tình nguyện viên; 매주 토요일 오후 = chiều thứ bảy hằng tuần', pv: 'Tuyển tình nguyện viên. Hoạt động: phiên dịch, hỗ trợ lớp tiếng Hàn. Thời gian: thứ bảy hằng tuần, 2 giờ đến 5 giờ chiều. Hoan nghênh người nói được tiếng Việt!' },
      { q: 'mc', ins: 'Nghe: người này làm gì vào cuối tuần?', audio: '저는 주말에 도서관에서 책을 정리하기도 하고 아이들에게 책을 읽어 주기도 해요.', ch: ['Khi thì sắp xếp sách, khi thì đọc sách cho trẻ em', 'Chỉ ngủ ở nhà', 'Đi mua sách', 'Học ở thư viện'], a: 0, vi: '정리하기도 하고 … 읽어 주기도 해요 = khi thì sắp xếp, khi thì đọc cho nghe', pv: 'Cuối tuần, tôi khi thì sắp xếp sách ở thư viện, khi thì đọc sách cho trẻ em nghe.' },
      { q: 'type', w: 'tongyeok' },
      { q: 'dict', w: 'boram' },
      { s: 'npc', ko: '그럼 토요일에 같이 해요. 정말 든든하네요!', rom: 'geureom toyoire gachi haeyo. jeongmal deundeunhaneyo!', vi: 'Vậy thứ bảy cùng làm nhé. Có bạn thật yên tâm!' },
      { r: [['네, 토요일 2시까지 올게요!', 'ne, toyoil dusikkaji olgeyo!', 'Vâng, tôi sẽ đến trước 2 giờ thứ bảy!'], ['네, 일요일 아침에 자요.', 'ne, iryoil achime jayo.', 'Vâng, sáng chủ nhật tôi ngủ.', 'Hãy hẹn đến vào thứ bảy'], 'aniyo'], ok: [0], h: 'Hẹn đến trước 2 giờ chiều thứ bảy' }
    ]
  },

  airport: {
    npc: 'minjiair',
    steps: [
      { s: 'npc', ko: '안녕하세요, 한빛항공입니다. 어디로 가세요?', rom: 'annyeonghaseyo, hanbithanggongimnida. eodiro gaseyo?', vi: 'Xin chào, đây là hãng hàng không Hanbit. Quý khách đi đâu ạ?' },
      { learn: ['chulguk', 'tapseunggwon'] },
      { q: 'lp', w: 'chulguk' },
      { q: 'rp', w: 'tapseunggwon' },
      { r: [['하노이로 가요. 방학이라서 고향에 가요.', 'hanoiro gayo. banghagiraseo gohyange gayo.', 'Tôi đi Hà Nội. Đang nghỉ học nên tôi về quê.'], ['하노이에서 왔어요. 비행기가 좋아요.', 'hanoieseo wasseoyo. bihaenggiga joayo.', 'Tôi đến từ Hà Nội. Tôi thích máy bay.', 'Chị hỏi bạn ĐI đâu'], 'aniyo'], ok: [0], h: 'Nói bạn đi Hà Nội về quê dịp nghỉ học' },
      { s: 'npc', ko: '여권 주세요. 여기 탑승권이요.', rom: 'yeogwon juseyo. yeogi tapseunggwoniyo.', vi: 'Cho tôi xin hộ chiếu. Đây là thẻ lên máy bay của quý khách.' },
      { learn: ['suhamul', 'mugae'] },
      { q: 'lp', w: 'suhamul' },
      { q: 'rp', w: 'mugae' },
      { s: 'npc', ko: '부치실 짐은 이 위에 올려 주세요.', rom: 'buchisil jimeun i wie ollyeo juseyo.', vi: 'Hành lý ký gửi xin đặt lên đây ạ.' },
      { s: 'npc', w: 's_mugaeneomeumyeon' },
      { s: 'npc', ko: '손님 가방은 25킬로그램이에요.', rom: 'sonnim gabangeun isibo killogeuraemieyo.', vi: 'Túi của quý khách nặng 25 ki-lô-gam.' },
      { r: [['그럼 짐을 조금 빼서 기내에 가지고 탈게요.', 'geureom jimeul jogeum ppaeseo ginaee gajigo talgeyo.', 'Vậy tôi lấy bớt đồ ra để mang lên máy bay.'], ['그럼 가방을 하나 더 살게요.', 'geureom gabangeul hana deo salgeyo.', 'Vậy tôi mua thêm một cái túi.', 'Túi QUÁ nặng; hãy lấy bớt đồ ra'], 'aniyo'], ok: [0], h: 'Nói bạn sẽ lấy bớt đồ ra để mang lên máy bay' },
      { learn: ['tapseunggu', 'jiyeon'] },
      { q: 'lp', w: 'tapseunggu' },
      { q: 'rp', w: 'jiyeon' },
      { s: 'npc', ko: '죄송합니다. 날씨 때문에 비행기가 두 시간 지연됐어요.', rom: 'joesonghamnida. nalssi ttaemune bihaenggiga du sigan jiyeondwaesseoyo.', vi: 'Xin lỗi quý khách. Vì thời tiết nên máy bay bị trễ hai tiếng.' },
      { gram: 'g_julmolla' },
      { r: ['s_jiyeondoeljul', ['비행기가 두 시간이나 지연될 줄 알았어요.', 'bihaenggiga du siganina jiyeondoel jul arasseoyo.', 'Tôi đã biết trước máy bay sẽ trễ hai tiếng.', 'Bạn bất ngờ: 줄 몰랐어요'], ['비행기가 두 시간이나 지연하는 줄 몰랐어요.', 'bihaenggiga du siganina jiyeonhaneun jul mollasseoyo.', '(sai)', 'Việc chưa xảy ra lúc đó: -(으)ㄹ 줄; 지연되다']], ok: [0], h: 'Ngạc nhiên: không ngờ máy bay lại trễ tận hai tiếng' },
      { s: 'npc', w: 's_tapseungguneun' },
      { learn: ['hwanseung'] },
      { q: 'lp', w: 'hwanseung' },
      { r: [['직항이에요? 환승해야 돼요?', 'jikangieyo? hwanseunghaeya dwaeyo?', 'Là bay thẳng ạ? Hay phải quá cảnh?'], ['환승이 맛있어요?', 'hwanseungi masisseoyo?', 'Quá cảnh có ngon không?', 'Hãy hỏi có phải quá cảnh không'], 'aniyo'], ok: [0], h: 'Hỏi chuyến bay thẳng hay phải quá cảnh' },
      { s: 'npc', ko: '직항이에요. 환승하지 않아도 돼요.', rom: 'jikangieyo. hwanseunghaji anado dwaeyo.', vi: 'Là chuyến bay thẳng. Không cần quá cảnh ạ.' },
      { learn: ['boangeomsa', 'myeonsejeom'] },
      { q: 'lp', w: 'boangeomsa' },
      { q: 'rp', w: 'myeonsejeom' },
      { s: 'npc', w: 's_noteubuk' },
      { s: 'npc', ko: '시간이 있으니까 면세점에서 선물을 사도 돼요.', rom: 'sigani isseunikka myeonsejeomeseo seonmureul sado dwaeyo.', vi: 'Còn thời gian nên quý khách có thể mua quà ở cửa hàng miễn thuế.' },
      { gram: 'g_eumyeon' },
      { s: 'npc', ko: '한국 생활은 어땠어요?', rom: 'hanguk saenghwareun eottaesseoyo?', vi: 'Cuộc sống ở Hàn Quốc thế nào ạ?' },
      { r: ['s_wasseumyeon', ['다음에 꼭 한국에 다시 왔으면 싫겠어요.', 'daeume kkok hanguge dasi wasseumyeon silkesseoyo.', '(sai)', 'Mong muốn: -았/었으면 좋겠어요'], ['다음에 꼭 한국에 다시 오으면 좋겠어요.', 'daeume kkok hanguge dasi oeumyeon jokesseoyo.', '(sai)', '오다 → 왔으면']], ok: [0], h: 'Nói bạn mong lần sau lại được đến Hàn Quốc' },
      { s: 'npc', w: 's_bogosipeul' },
      { q: 'build', w: 's_wasseumyeon', tiles: ['다음에', '꼭', '한국에', '다시', '왔으면', '좋겠어요.'], extra: ['오면서'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '탑승권\nKE 681  인천 → 하노이\n탑승구: 23\n탑승 시작: 13:20\n출발: 13:50', ch: ['Bay từ Incheon đi Hà Nội, lên máy bay ở cửa 23', 'Máy bay cất cánh lúc 13:20', 'Bay từ Hà Nội đến Incheon', 'Cửa ra máy bay số 13'], a: 0, vi: '인천 → 하노이 = Incheon đi Hà Nội; 탑승구: 23 = cửa số 23; 출발: 13:50 = cất cánh 13:50', pv: 'Thẻ lên máy bay. KE 681, Incheon → Hà Nội. Cửa ra máy bay: 23. Bắt đầu lên máy bay: 13:20. Khởi hành: 13:50.' },
      { q: 'mc', ins: 'Nghe: có thông báo gì?', audio: '하노이로 가는 승객 여러분께 알려 드립니다. 탑승구가 23번에서 31번으로 바뀌었습니다.', ch: ['Cửa ra máy bay đi Hà Nội đổi từ số 23 sang số 31', 'Chuyến bay đi Hà Nội bị huỷ', 'Máy bay đã cất cánh', 'Hành khách phải quá cảnh'], a: 0, vi: '23번에서 31번으로 바뀌었습니다 = đã đổi từ số 23 sang số 31', pv: 'Xin thông báo tới quý hành khách đi Hà Nội. Cửa ra máy bay đã đổi từ số 23 sang số 31.' },
      { q: 'type', w: 'chulguk' },
      { q: 'dict', w: 'mugae' },
      { s: 'npc', ko: '좋은 여행 되세요. 또 만나요!', rom: 'joeun yeohaeng doeseyo. tto mannayo!', vi: 'Chúc quý khách chuyến đi tốt đẹp. Hẹn gặp lại!' },
      { r: [['감사합니다! 꼭 다시 올게요!', 'gamsahamnida! kkok dasi olgeyo!', 'Cảm ơn chị! Tôi nhất định sẽ quay lại!'], ['네, 수하물이에요.', 'ne, suhamurieyo.', 'Vâng, là hành lý ký gửi.', 'Hãy cảm ơn và hẹn quay lại'], 'aniyo'], ok: [0], h: 'Cảm ơn và hứa nhất định sẽ quay lại' }
    ]
  }
});

Object.assign(GRAMMAR, {
  g_ryeomyeon: {
    r: 'incheon', title: '-(으)려면', mean: 'muốn … thì … (nói điều kiện cần để làm một việc)',
    rows: [['비자를 연장하려면 서류가 필요해요', 'bijareul yeonjangharyeomyeon seoryuga piryohaeyo', 'Muốn gia hạn visa thì cần giấy tờ'], ['방문하려면 먼저 예약해야 해요', 'bangmunharyeomyeon meonjeo yeyakaeya haeyo', 'Muốn đến làm thủ tục thì phải đặt lịch trước'], ['공항에 가려면 공항철도를 타세요', 'gonghange garyeomyeon gonghangcheoldoreul taseyo', 'Muốn ra sân bay thì hãy đi tàu sân bay'], ['한국어를 잘하려면 매일 연습하세요', 'hangugeoreul jalharyeomyeon maeil yeonseupaseyo', 'Muốn giỏi tiếng Hàn thì hãy luyện mỗi ngày'], ['책을 빌리려면 회원 카드가 있어야 돼요', 'chaegeul billiryeomyeon hoewon kadeuga isseoya dwaeyo', 'Muốn mượn sách thì phải có thẻ thành viên']],
    text: 'Không có phụ âm cuối hoặc có ㄹ cuối thì thêm 려면 (가다 → 가려면, 만들다 → 만들려면), có phụ âm cuối khác thì thêm 으려면 (받다 → 받으려면). Đây là -(으)려고 (định làm) ghép với -(으)면 (nếu): “nếu định làm … thì”. Vế sau nói điều cần có, việc phải làm: 필요해요, -아/어야 해요, -(으)세요. Khác -(으)려고: -(으)려고 nói mục đích của việc đang làm, -(으)려면 nói điều kiện để làm được.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '명동에 (  ) 4호선을 타세요.', ch: ['가려면', '가려고', '가면서', '가다가'], a: 0, vi: 'Muốn đi … thì hãy … → 가려면', pv: '(  ) Myeongdong thì hãy đi tuyến số 4.', chv: ['muốn đến', 'định đến', 'vừa đến', 'đang đến thì'] },
      { ins: '“Muốn được khám thì phải đăng ký trước” nói thế nào?', ch: ['진료를 받으려면 먼저 접수해야 해요.', '진료를 받려면 먼저 접수해야 해요.', '진료를 받으려고 먼저 접수해야 했어요요.', '진료를 받으면서 먼저 접수해야 해요.'], a: 0, vi: '받다 có phụ âm cuối → 받으려면', chv: ['Muốn được khám thì phải đăng ký trước.', 'sai: phải thêm 으', 'sai', 'sai: vừa … vừa'] }
    ]
  },
  g_neunji: {
    r: 'incheon', title: '-(으)ㄴ/는지', mean: '… hay không, … gì / bao giờ / bao lâu (câu hỏi lồng trong câu)',
    rows: [['비자가 언제 만료되는지 확인해 보세요', 'bijaga eonje mallyodoeneunji hwaginhae boseyo', 'Hãy kiểm tra xem visa khi nào hết hạn'], ['얼마나 걸리는지 알고 싶어요', 'eolmana geollineunji algo sipeoyo', 'Tôi muốn biết mất bao lâu'], ['어디에서 접수하는지 몰라요', 'eodieseo jeopsuhaneunji mollayo', 'Tôi không biết đăng ký ở đâu'], ['그 사람이 누구인지 아세요?', 'geu sarami nuguinji aseyo?', 'Anh có biết người đó là ai không?'], ['날씨가 얼마나 추운지 몰라요', 'nalssiga eolmana chuunji mollayo', 'Không biết trời lạnh đến mức nào']],
    text: 'Động từ: thêm 는지 (가다 → 가는지, 걸리다 → 걸리는지). Tính từ: không có phụ âm cuối thêm ㄴ지 (크다 → 큰지), có phụ âm cuối thêm 은지 (많다 → 많은지); gốc ㅂ: 춥다 → 추운지. Danh từ: N인지 (누구인지). Việc đã qua: -았/었는지. Câu hỏi nhỏ (với 언제, 어디, 얼마나, 누구, 무엇) được đặt vào trong câu lớn, sau đó là 알아요, 몰라요, 알고 싶어요, 확인해 보세요, 물어봐요.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '이 버스가 공항에 (  ) 모르겠어요.', ch: ['가는지', '간지', '가지', '가려면'], a: 0, vi: 'Động từ + 는지', pv: 'Tôi không biết xe buýt này có (  ) sân bay không.', chv: ['đi đến … hay không', 'sai', 'sai', 'muốn đi thì'] },
      { ins: '“Bạn có biết phòng cấp cứu ở đâu không?” nói thế nào?', ch: ['응급실이 어디에 있는지 알아요?', '응급실이 어디에 있은지 알아요?', '응급실이 어디에 있지 알아요?', '응급실이 어디에 있는지 알아요요?'], a: 0, vi: '있다 → 있는지', chv: ['Bạn có biết phòng cấp cứu ở đâu không?', 'sai: 있다 dùng 는지', 'sai: thiếu 는', 'sai'] }
    ]
  },
  g_jeongdo: {
    r: 'incheon', title: '-(으)ㄹ 정도로 / -(으)ㄹ 정도예요', mean: 'đến mức …',
    rows: [['배가 아파서 잠을 못 잘 정도예요', 'baega apaseo jameul mot jal jeongdoyeyo', 'Đau bụng đến mức không ngủ được'], ['눈물이 날 정도로 매워요', 'nunmuri nal jeongdoro maewoyo', 'Cay đến mức chảy nước mắt'], ['걸을 수 없을 정도로 다리가 아파요', 'georeul su eopseul jeongdoro dariga apayo', 'Chân đau đến mức không đi được'], ['믿을 수 없을 정도로 싸요', 'mideul su eopseul jeongdoro ssayo', 'Rẻ đến mức không thể tin được'], ['배가 터질 정도로 먹었어요', 'baega teojil jeongdoro meogeosseoyo', 'Ăn no đến mức muốn vỡ bụng']],
    text: 'Không có phụ âm cuối hoặc có ㄹ cuối thì thêm ㄹ 정도 (나다 → 날 정도, 자다 → 잘 정도), có phụ âm cuối khác thì thêm 을 정도 (걷다 → 걸을 정도, 없다 → 없을 정도). Đặt ở giữa câu dùng 정도로 (… đến mức), ở cuối câu dùng 정도예요. Dùng để nói một trạng thái nặng, nhiều tới mức nào, rất hay dùng khi tả triệu chứng với bác sĩ.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '머리가 (  ) 정도로 아파요.', ch: ['깨질', '깨지는', '깨져서', '깨지고'], a: 0, vi: '깨지다 → 깨질 정도로', pv: 'Đầu đau như (  ).', chv: ['muốn vỡ ra', 'sai', 'sai', 'sai'] },
      { ins: '“Lạnh đến mức tay tê cứng” nói thế nào?', ch: ['손이 얼 정도로 추워요.', '손이 얼을 정도로 추워요.', '손이 얼어 정도로 추워요.', '손이 얼 정도예요로 추워요.'], a: 0, vi: '얼다 (gốc ㄹ) → 얼 정도로', chv: ['Lạnh đến mức tay tê cứng.', 'sai: gốc ㄹ không thêm 을', 'sai', 'sai'] }
    ]
  },
  g_gonaseo: {
    r: 'incheon', title: '-고 나서', mean: 'làm xong … rồi … (hết việc trước mới tới việc sau)',
    rows: [['검사를 하고 나서 결과를 알려 드릴게요', 'geomsareul hago naseo gyeolgwareul allyeo deurilgeyo', 'Xét nghiệm xong tôi sẽ báo kết quả'], ['약은 밥을 먹고 나서 드세요', 'yageun babeul meokgo naseo deuseyo', 'Ăn cơm xong rồi hãy uống thuốc'], ['숙제를 하고 나서 놀아요', 'sukjereul hago naseo norayo', 'Làm bài tập xong rồi mới chơi'], ['영화를 보고 나서 저녁을 먹었어요', 'yeonghwareul bogo naseo jeonyeogeul meogeosseoyo', 'Xem phim xong rồi chúng tôi ăn tối'], ['손을 씻고 나서 드세요', 'soneul ssitgo naseo deuseyo', 'Rửa tay xong rồi hãy ăn']],
    text: 'Bỏ 다 rồi thêm 고 나서, không cần nhìn phụ âm cuối: 하다 → 하고 나서, 먹다 → 먹고 나서. Nhấn mạnh việc trước đã làm XONG hẳn rồi mới đến việc sau. Thì quá khứ chỉ chia ở vế sau (보고 나서 먹었어요). Gần nghĩa -(으)ㄴ 후에 đã học; -고 나서 hay dùng trong lời nói hằng ngày.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '샤워를 (  ) 잘 거예요.', ch: ['하고 나서', '하면서', '하다가', '하려면'], a: 0, vi: 'Tắm xong rồi mới ngủ → 하고 나서', pv: '(  ) tắm tôi sẽ đi ngủ.', chv: ['xong', 'vừa', 'đang … thì', 'muốn … thì'] },
      { ins: 'Câu nào đúng?', ch: ['수업이 끝나고 나서 친구를 만났어요.', '수업이 끝났고 나서 친구를 만났어요.', '수업이 끝나고 나서서 친구를 만났어요.', '수업이 끝나으고 나서 친구를 만났어요.'], a: 0, vi: 'Không chia thì ở vế trước', chv: ['Tan học xong tôi gặp bạn.', 'sai: không chia quá khứ trước 고 나서', 'sai', 'sai'] }
    ]
  },
  g_gido: {
    r: 'incheon', title: '-기도 하다', mean: 'cũng có khi …, khi thì … khi thì …',
    rows: [['통역을 하기도 하고 베트남어를 가르치기도 해요', 'tongyeogeul hagido hago beteunameoreul gareuchigido haeyo', 'Khi thì phiên dịch, khi thì dạy tiếng Việt'], ['안 입는 옷을 기부하기도 해요', 'an imneun oseul gibuhagido haeyo', 'Cũng có khi quyên góp quần áo không mặc'], ['주말에는 등산을 하기도 해요', 'jumareneun deungsaneul hagido haeyo', 'Cuối tuần có khi tôi đi leo núi'], ['한국 생활은 재미있기도 하고 힘들기도 해요', 'hanguk saenghwareun jaemiitgido hago himdeulgido haeyo', 'Cuộc sống ở Hàn vừa vui lại vừa vất vả'], ['가끔 혼자 울기도 했어요', 'gakkeum honja ulgido haesseoyo', 'Thỉnh thoảng tôi cũng từng khóc một mình']],
    text: 'Bỏ 다 rồi thêm 기도 해요, không cần nhìn phụ âm cuối: 하다 → 하기도 해요, 울다 → 울기도 해요. Nói một việc không phải lúc nào cũng làm nhưng có khi làm. Hai việc xen kẽ: -기도 하고 -기도 해요 (khi thì …, khi thì …). Với tính từ: vừa … vừa … (재미있기도 하고 힘들기도 해요). Hay đi với 가끔 (thỉnh thoảng), 때로는 (đôi khi).',
    drill: [
      { ins: 'Chọn từ đúng', ko: '주말에는 집에서 영화를 (  ) 해요.', ch: ['보기도', '보고도', '보면서', '보려면'], a: 0, vi: 'Có khi xem → 보기도 해요', pv: 'Cuối tuần có khi tôi (  ) phim ở nhà.', chv: ['cũng xem', 'dù xem', 'vừa xem', 'muốn xem thì'] },
      { ins: '“Khi thì đi bộ, khi thì đi xe đạp” nói thế nào?', ch: ['걸어가기도 하고 자전거를 타기도 해요.', '걸어가기도 하고 자전거를 타도 해요.', '걸어가도 하고 자전거를 타기도 해요.', '걸어가기 하고 자전거를 타기 해요.'], a: 0, vi: '-기도 하고 -기도 해요', chv: ['Khi thì đi bộ, khi thì đi xe đạp.', 'sai', 'sai', 'sai: thiếu 도'] }
    ]
  },
  g_ppunmanani: {
    r: 'incheon', title: '-(으)ㄹ 뿐만 아니라 · N뿐만 아니라', mean: 'không chỉ … mà còn …',
    rows: [['봉사 활동은 남을 도울 뿐만 아니라 저도 많이 배워요', 'bongsa hwaldongeun nameul doul ppunman anira jeodo mani baewoyo', 'Làm tình nguyện không chỉ giúp người khác mà tôi cũng học được nhiều'], ['이 식당은 쌀 뿐만 아니라 맛있어요', 'i sikdangeun ssal ppunman anira masisseoyo', 'Quán này không chỉ rẻ mà còn ngon'], ['송도는 깨끗할 뿐만 아니라 조용해요', 'songdoneun kkaekkeutal ppunman anira joyonghaeyo', 'Songdo không chỉ sạch mà còn yên tĩnh'], ['한국어뿐만 아니라 영어도 잘해요', 'hangugeoppunman anira yeongeodo jalhaeyo', 'Không chỉ tiếng Hàn mà tiếng Anh cũng giỏi'], ['비가 올 뿐만 아니라 바람도 불어요', 'biga ol ppunman anira baramdo bureoyo', 'Không chỉ mưa mà gió cũng thổi']],
    text: 'Không có phụ âm cuối hoặc có ㄹ cuối thì thêm ㄹ 뿐만 아니라 (싸다 → 쌀 뿐만 아니라, 살다 → 살 뿐만 아니라), có phụ âm cuối khác thì thêm 을 뿐만 아니라 (많다 → 많을 뿐만 아니라). Gốc ㅂ: 돕다 → 도울. Danh từ: viết liền 뿐만 아니라 (한국어뿐만 아니라), vế sau hay có 도. Hai vế cùng chiều: cùng tốt hoặc cùng xấu. Hay gặp trong bài viết TOPIK II.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '이 방은 (  ) 뿐만 아니라 밝아요.', ch: ['넓을', '넓은', '넓어서', '넓고'], a: 0, vi: '넓다 có phụ âm cuối → 넓을 뿐만 아니라', pv: 'Phòng này không chỉ (  ) mà còn sáng sủa.', chv: ['rộng', 'sai', 'rộng nên', 'rộng và'] },
      { ins: '“Không chỉ tôi mà bạn tôi cũng thích” nói thế nào?', ch: ['저뿐만 아니라 친구도 좋아해요.', '저일 뿐만 아니라 친구도 좋아해요.', '저 뿐만 아니면 친구도 좋아해요.', '저뿐만 아니라 친구가 싫어해요.'], a: 0, vi: 'Danh từ + 뿐만 아니라, vế sau có 도', chv: ['Không chỉ tôi mà bạn tôi cũng thích.', 'sai', 'sai', 'sai: hai vế phải cùng chiều'] }
    ]
  },
  g_julmolla: {
    r: 'incheon', title: '-(으)ㄹ 줄 몰랐어요 / 알았어요', mean: 'không ngờ … / cứ tưởng …',
    rows: [['비행기가 지연될 줄 몰랐어요', 'bihaenggiga jiyeondoel jul mollasseoyo', 'Không ngờ máy bay bị trễ'], ['한국어가 이렇게 재미있을 줄 몰랐어요', 'hangugeoga ireoke jaemiisseul jul mollasseoyo', 'Không ngờ tiếng Hàn lại thú vị đến vậy'], ['비가 올 줄 알았어요', 'biga ol jul arasseoyo', 'Tôi cứ tưởng trời sẽ mưa'], ['네가 올 줄 몰랐어', 'nega ol jul mollasseo', 'Không ngờ cậu lại đến'], ['시험이 쉬울 줄 알았는데 어려웠어요', 'siheomi swiul jul aranneunde eoryeowosseoyo', 'Cứ tưởng bài thi dễ, hoá ra khó']],
    text: 'Không có phụ âm cuối hoặc có ㄹ cuối thêm ㄹ 줄 (오다 → 올 줄, 지연되다 → 지연될 줄), có phụ âm cuối khác thêm 을 줄 (있다 → 있을 줄). Gốc ㅂ: 쉽다 → 쉬울 줄. 줄 몰랐어요 = không ngờ (việc xảy ra làm mình bất ngờ). 줄 알았어요 = cứ tưởng (mình nghĩ thế nhưng thực tế khác). Khác -(으)ㄹ 줄 알아요/몰라요 đã học (biết/không biết cách làm).',
    drill: [
      { ins: 'Chọn từ đúng', ko: '이 김치가 이렇게 (  ) 몰랐어요.', ch: ['매울 줄', '매운 줄', '맵을 줄', '매워서'], a: 0, vi: '맵다 (gốc ㅂ) → 매울 줄', pv: 'Không ngờ kim chi này lại (  ) đến thế.', chv: ['cay', 'sai', 'sai: gốc ㅂ đổi thành 우', 'cay nên'] },
      { ins: 'Bạn cứ tưởng bạn mình đã về nhà, nhưng không phải. Câu nào đúng?', ch: ['친구가 집에 간 줄 알았어요.', '친구가 집에 갈 줄 몰랐어요요.', '친구가 집에 가는 줄 몰라요.', '친구가 집에 가려면 알았어요.'], a: 0, vi: 'Việc đã xảy ra: -(으)ㄴ 줄 알았어요 = cứ tưởng đã', chv: ['Tôi cứ tưởng bạn đã về nhà.', 'sai', 'Tôi không biết bạn có về nhà không.', 'sai'] }
    ]
  },
  g_eumyeon: {
    r: 'incheon', title: '-았/었으면 좋겠어요', mean: 'mong là …, ước gì …',
    rows: [['다음에 꼭 한국에 다시 왔으면 좋겠어요', 'daeume kkok hanguge dasi wasseumyeon jokesseoyo', 'Mong lần sau nhất định lại được đến Hàn Quốc'], ['비가 그쳤으면 좋겠어요', 'biga geuchyeosseumyeon jokesseoyo', 'Mong là trời tạnh mưa'], ['토픽 시험에 합격했으면 좋겠어요', 'topik siheome hapgyeokaesseumyeon jokesseoyo', 'Mong là đỗ kỳ thi TOPIK'], ['방학이 길었으면 좋겠어요', 'banghagi gireosseumyeon jokesseoyo', 'Ước gì kỳ nghỉ dài hơn'], ['우리 계속 연락했으면 좋겠어요', 'uri gyesok yeollakaesseumyeon jokesseoyo', 'Mong là chúng ta cứ giữ liên lạc']],
    text: 'Chia quá khứ -았/었 rồi thêm 으면 좋겠어요: 오다 → 왔으면 좋겠어요, 그치다 → 그쳤으면 좋겠어요, 하다 → 했으면 좋겠어요. Dù dùng dạng quá khứ, nghĩa vẫn là mong muốn cho bây giờ hoặc tương lai. Nói điều mình hy vọng, ước ao. Nhẹ hơn và nhiều cảm xúc hơn -고 싶어요; cũng dùng được cho mong muốn về người khác (친구가 빨리 나았으면 좋겠어요 = mong bạn mau khỏi).',
    drill: [
      { ins: 'Chọn từ đúng', ko: '내일은 날씨가 (  ) 좋겠어요.', ch: ['맑았으면', '맑으면서', '맑아서', '맑다가'], a: 0, vi: 'Mong muốn → -았/었으면 좋겠어요', pv: 'Mong là ngày mai trời (  ).', chv: ['quang đãng', 'vừa quang', 'quang nên', 'đang quang thì'] },
      { ins: '“Mong là bạn mau khỏi bệnh” nói thế nào?', ch: ['친구가 빨리 나았으면 좋겠어요.', '친구가 빨리 낫았으면 좋겠어요.', '친구가 빨리 나으면서 좋겠어요.', '친구가 빨리 나았으면 좋아요겠어요.'], a: 0, vi: '낫다 (gốc ㅅ) → 나았으면', chv: ['Mong là bạn mau khỏi bệnh.', 'sai: ㅅ bị lược', 'sai', 'sai'] }
    ]
  }
});

TESTS.incheon = [
  { sec: 'nghe', audio: '비자를 연장하려면 뭐가 필요해요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['여권하고 외국인 등록증이 필요해요.', '비자가 예뻐요.', '다음 주에 가요.', '네, 연장했어요.'], a: 0, vi: 'Hỏi cần gì → nói giấy tờ cần có.', pv: 'Muốn gia hạn visa thì cần gì?', chv: ['Cần hộ chiếu và thẻ đăng ký người nước ngoài.', 'Visa đẹp.', 'Tuần sau tôi đi.', 'Vâng, tôi đã gia hạn rồi.'] },
  { sec: 'nghe', audio: '어디가 아프세요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['머리가 깨질 정도로 아파요.', '병원에 있어요.', '어제 왔어요.', '약국이에요.'], a: 0, vi: 'Hỏi đau ở đâu → tả chỗ đau.', pv: 'Anh/chị đau ở đâu?', chv: ['Đầu đau như muốn vỡ ra.', 'Ở bệnh viện.', 'Hôm qua đến.', 'Là hiệu thuốc.'] },
  { sec: 'nghe', audio: '센터에서 무슨 봉사를 해요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['통역을 하기도 하고 한국어를 가르치기도 해요.', '센터가 커요.', '토요일이에요.', '네, 봉사예요.'], a: 0, vi: 'Hỏi làm việc gì → kể công việc.', pv: 'Bạn làm tình nguyện việc gì ở trung tâm?', chv: ['Khi thì phiên dịch, khi thì dạy tiếng Hàn.', 'Trung tâm to.', 'Là thứ bảy.', 'Vâng, là tình nguyện.'] },
  { sec: 'nghe', audio: '비행기가 왜 늦게 출발해요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['날씨 때문에 지연됐어요.', '하노이로 가요.', '탑승권이에요.', '23번 탑승구예요.'], a: 0, vi: 'Hỏi 왜 → nói lý do.', pv: 'Vì sao máy bay khởi hành muộn?', chv: ['Bị trễ vì thời tiết.', 'Đi Hà Nội.', 'Là thẻ lên máy bay.', 'Là cửa số 23.'] },
  { sec: 'nghe', audio: '약은 언제 먹어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['밥을 먹고 나서 드세요.', '약국에서 사요.', '세 개 있어요.', '써요.'], a: 0, vi: 'Hỏi 언제 → nói thời điểm.', pv: 'Thuốc uống khi nào?', chv: ['Hãy uống sau khi ăn cơm.', 'Mua ở hiệu thuốc.', 'Có ba viên.', 'Đắng.'] },
  { sec: 'nghe', audio: '인천국제공항으로 가시는 손님께 알려 드립니다. 공항철도는 공사 때문에 오늘 운행하지 않습니다. 리무진 버스를 이용해 주세요.', ins: 'Có chuyện gì?', ch: ['Hôm nay tàu sân bay không chạy, hãy đi xe buýt limousine', 'Xe buýt limousine bị huỷ', 'Tàu sân bay chạy nhanh hơn', 'Sân bay đóng cửa'], a: 0, vi: '공항철도는 … 운행하지 않습니다 = tàu sân bay không chạy; 리무진 버스를 이용해 주세요 = hãy đi xe buýt limousine', pv: 'Xin thông báo tới quý khách đi sân bay quốc tế Incheon. Hôm nay tàu sân bay không chạy vì sửa chữa. Xin hãy đi xe buýt limousine.' },
  { sec: 'đọc', ko: '출입국·외국인청 안내\n· 번호표를 뽑고 기다리세요.\n· 방문하려면 인터넷으로 먼저 예약하세요.\n· 점심시간: 12시 ~ 1시', ins: 'Câu nào đúng?', ch: ['Muốn đến phải đặt lịch trên mạng trước', 'Không cần lấy số', 'Làm việc cả giờ trưa', 'Chỉ làm thủ tục bằng điện thoại'], a: 0, vi: '방문하려면 인터넷으로 먼저 예약하세요 = muốn đến thì đặt lịch trên mạng trước.', pv: 'Hướng dẫn Cục xuất nhập cảnh. Hãy lấy số rồi đợi. Muốn đến làm thủ tục thì đặt lịch trên mạng trước. Giờ nghỉ trưa: 12 giờ đến 1 giờ.' },
  { sec: 'đọc', ko: '가: 이 버스가 공항에 가요?\n나: 저도 공항에 (    ) 잘 모르겠어요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['가는지', '가려면', '가고 나서', '가기도'], a: 0, vi: 'Câu hỏi lồng → -는지 모르겠어요.', pv: 'A: Xe buýt này có ra sân bay không?  B: Tôi cũng không rõ nó có (  ) sân bay không.', chv: ['đi … hay không', 'muốn đi thì', 'đi xong', 'cũng có khi đi'] },
  { sec: 'đọc', ko: '가: 한국 생활 어땠어요?\n나: 이렇게 재미있을 (    ) 몰랐어요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['줄', '지', '정도', '뿐'], a: 0, vi: 'Không ngờ → -(으)ㄹ 줄 몰랐어요.', pv: 'A: Cuộc sống ở Hàn thế nào?  B: Tôi không (  ) lại vui đến thế.', chv: ['ngờ', 'sai', 'mức', 'chỉ'] },
  { sec: 'đọc', ko: '저는 3년 동안 한국에서 공부했어요. 처음에는 힘들기도 했지만 친구들 덕분에 즐거웠어요. 내일 베트남으로 출국해요. 꼭 다시 왔으면 좋겠어요.', ins: 'Câu nào đúng?', ch: ['Ngày mai người viết về Việt Nam và mong được quay lại', 'Người viết học ở Hàn 1 năm', 'Cuộc sống ở Hàn chỉ toàn vất vả', 'Người viết không muốn quay lại'], a: 0, vi: '내일 베트남으로 출국해요 = mai rời Hàn về Việt Nam; 다시 왔으면 좋겠어요 = mong được quay lại.', pv: 'Tôi đã học ở Hàn Quốc 3 năm. Lúc đầu cũng có khi vất vả nhưng nhờ các bạn nên rất vui. Ngày mai tôi về Việt Nam. Tôi mong nhất định được quay lại.' }
];

Object.assign(NPCS, {
  jangofc: { name: 'Anh Jang', ko: '출입국 직원 장민수', topic: 'visa' },
  drlim: { name: 'Bác sĩ Lim', ko: '내과 의사 임지훈', topic: 'hospital' },
  soheevol: { name: 'Chị Sohee', ko: '다문화 센터 직원 김소희', topic: 'volunteer' },
  minjiair: { name: 'Chị Minji', ko: '항공사 직원 이민지', topic: 'airport' },
  kwonjang: { name: 'Ông Kwon', ko: '외국인 지원 센터 권 센터장', topic: 'test' }
});

QUEST.done_suncheon = { text: 'Đi xe buýt cao tốc lên Incheon để học vùng cuối của TOPIK 2', npc: null };
Object.assign(QUEST, {
  visa: { text: 'Gia hạn visa với anh Jang ở Cục xuất nhập cảnh', npc: 'jangofc' },
  hospital: { text: 'Đi khám với bác sĩ Lim ở bệnh viện đa khoa', npc: 'drlim' },
  volunteer: { text: 'Đăng ký làm tình nguyện viên với chị Sohee ở trung tâm đa văn hoá', npc: 'soheevol' },
  airport: { text: 'Làm thủ tục bay về Việt Nam với chị Minji ở sân bay', npc: 'minjiair' },
  test_incheon: { text: 'Thi thử cuối TOPIK 2 với ông Kwon ở công viên Songdo', npc: 'kwonjang' },
  done_incheon: { text: 'Bạn đã học xong TOPIK 2! TOPIK 3 sẽ mở ở bản sau. Ôn từ và ngữ pháp trong Sổ từ nhé', npc: null }
});

TEST_INTRO.incheon = [
  { s: 'npc', ko: '반가워요. 저는 외국인 지원 센터 센터장 권영호예요.', rom: 'bangawoyo. jeoneun oegugin jiwon senteo senteojang gwon yeonghoyeyo.', vi: 'Rất vui được gặp bạn. Tôi là Kwon Youngho, giám đốc Trung tâm hỗ trợ người nước ngoài.' },
  { s: 'npc', ko: '토픽 2급 마지막 시험이에요. 지금까지 배운 대로 하면 돼요!', rom: 'topik igeup majimak siheomieyo. jigeumkkaji baeun daero hamyeon dwaeyo!', vi: 'Đây là bài thi cuối cùng của TOPIK cấp 2. Cứ làm đúng như đã học từ trước tới giờ là được! 6 câu nghe, 4 câu đọc, giống đề TOPIK I.' }
];
