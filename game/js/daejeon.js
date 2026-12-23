// Hàn Du Ký — Vùng 17: Thành phố khoa học Daejeon (TOPIK 3, vùng 2). Phát minh, robot và trí tuệ nhân tạo, vũ trụ và ngắm sao, thí nghiệm ở viện nghiên cứu
REGIONS.daejeon = { n: 17, lv: 3, name: 'Thành phố khoa học Daejeon', ko: '대전 과학도시', short: 'Daejeon', topics: ['invention', 'robot', 'space', 'lab'], test: 'profseok', explore: 'sciencecity', spawn: [130, 640] };
REGION_ORDER.push('daejeon');
Object.assign(TOPIC_NAME, { invention: 'Phát minh', robot: 'Robot và trí tuệ nhân tạo', space: 'Vũ trụ và ngắm sao', lab: 'Làm thí nghiệm', sciencecity: 'Khám phá Daejeon' });
Object.assign(TOPIC_KO, { invention: '발명', robot: '로봇과 인공지능', space: '우주와 별', lab: '과학 실험', sciencecity: '대전' });

Object.assign(W, {
  // ── Phát minh ──
  balmyeong: { ko: '발명', rom: 'balmyeong', vi: 'Sự phát minh (발명해요; 발명가 = nhà phát minh; 발명품 = vật phát minh)', t: 'invention', ic: 'i:invent' },
  aidieo: { ko: '아이디어', rom: 'aidieo', vi: 'Ý tưởng', t: 'invention', ic: 'i:idea' },
  jangchi: { ko: '장치', rom: 'jangchi', vi: 'Thiết bị, bộ máy nhỏ', t: 'invention', ic: 'i:gadget' },
  gineung: { ko: '기능', rom: 'gineung', vi: 'Chức năng', t: 'invention', ic: 'i:feature' },
  wolli: { ko: '원리', rom: 'wolli', vi: 'Nguyên lý', t: 'invention', ic: 'i:principle' },
  gaebal: { ko: '개발', rom: 'gaebal', vi: 'Việc phát triển, nghiên cứu chế tạo (개발해요)', t: 'invention', ic: 'i:develop' },
  sijepum: { ko: '시제품', rom: 'sijepum', vi: 'Sản phẩm mẫu, sản phẩm làm thử', t: 'invention', ic: 'i:prototype' },
  gaeseon: { ko: '개선', rom: 'gaeseon', vi: 'Sự cải tiến, cải thiện (개선해요)', t: 'invention', ic: 'i:improve' },
  teukheo: { ko: '특허', rom: 'teukheo', vi: 'Bằng sáng chế (특허를 신청해요 = đăng ký sáng chế)', t: 'invention', ic: 'i:patent' },
  s_balmyeong: { ko: '할머니가 밤에도 안전하게 걸으시게 하려고 이 지팡이를 만들었어요.', rom: 'halmeoniga bamedo anjeonhage georeusige haryeogo i jipangireul mandeureosseoyo.', vi: 'Tôi làm cây gậy này để bà có thể đi lại an toàn cả vào ban đêm.', t: 'invention' },
  s_sseuyeoyo: { ko: '이 센서는 넘어진 것을 알아내는 데 쓰여요.', rom: 'i senseoneun neomeojin geoseul araeneun de sseuyeoyo.', vi: 'Cảm biến này được dùng để phát hiện việc bị ngã.', t: 'invention' },
  s_gaebalde: { ko: '이 지팡이를 개발하는 데 3년이 걸렸어요.', rom: 'i jipangireul gaebalhaneun de samnyeoni geollyeosseoyo.', vi: 'Tôi mất 3 năm để phát triển cây gậy này.', t: 'invention' },
  s_sijepum: { ko: '이건 아직 시제품이라서 조금 무거워요.', rom: 'igeon ajik sijepumiraseo jogeum mugeowoyo.', vi: 'Cái này vẫn là sản phẩm mẫu nên hơi nặng.', t: 'invention' },
  s_gaeseon: { ko: '더 가볍게 개선하면 많은 사람들이 쓸 수 있겠어요.', rom: 'deo gabyeopge gaeseonhamyeon maneun saramdeuri sseul su itgesseoyo.', vi: 'Nếu cải tiến cho nhẹ hơn thì nhiều người sẽ dùng được.', t: 'invention' },
  s_teukheo: { ko: '좋은 아이디어가 있으면 특허를 신청해 보세요.', rom: 'joeun aidieoga isseumyeon teukheoreul sincheonghae boseyo.', vi: 'Nếu có ý tưởng hay, hãy thử đăng ký bằng sáng chế.', t: 'invention' },

  // ── Robot và trí tuệ nhân tạo ──
  robot: { ko: '로봇', rom: 'robot', vi: 'Robot, người máy', t: 'robot', ic: 'i:robot' },
  gigye: { ko: '기계', rom: 'gigye', vi: 'Máy móc', t: 'robot', ic: 'i:machine' },
  jakdong: { ko: '작동', rom: 'jakdong', vi: 'Sự vận hành, hoạt động (của máy) (작동해요)', t: 'robot', ic: 'i:operate' },
  eumseongin: { ko: '음성 인식', rom: 'eumseong insik', vi: 'Nhận diện giọng nói', t: 'robot', ic: 'i:voicerec' },
  ingongjineung: { ko: '인공지능', rom: 'ingongjineung', vi: 'Trí tuệ nhân tạo (AI)', t: 'robot', ic: 'i:ai' },
  deiteo: { ko: '데이터', rom: 'deiteo', vi: 'Dữ liệu', t: 'robot', ic: 'i:data' },
  hakseup: { ko: '학습', rom: 'hakseup', vi: 'Sự học (của máy, của người) (학습해요)', t: 'robot', ic: 'i:learnai' },
  jadonghwa: { ko: '자동화', rom: 'jadonghwa', vi: 'Sự tự động hoá (자동화돼요)', t: 'robot', ic: 'i:automate' },
  iljari: { ko: '일자리', rom: 'iljari', vi: 'Việc làm, chỗ làm việc', t: 'robot', ic: 'i:workplace' },
  s_jakdong: { ko: '이 로봇은 음성 인식 기능이 있어서 말로 작동해요.', rom: 'i roboseun eumseong insik gineungi isseoseo mallo jakdonghaeyo.', vi: 'Robot này có chức năng nhận diện giọng nói nên vận hành bằng lời nói.', t: 'robot' },
  s_rigaeopda: { ko: '이상하네요. 어제 점검했으니까 고장 날 리가 없어요.', rom: 'isanghaneyo. eoje jeomgeomhaesseunikka gojang nal riga eopseoyo.', vi: 'Lạ thật. Hôm qua tôi mới kiểm tra nên không lẽ nào nó hỏng được.', t: 'robot' },
  s_nabwayo: { ko: '화면에 불이 안 들어온 걸 보니 배터리가 다 됐나 봐요.', rom: 'hwamyeone buri an deureoon geol boni baeteoriga da dwaenna bwayo.', vi: 'Thấy màn hình không sáng, chắc là hết pin rồi.', t: 'robot' },
  s_hakseup: { ko: '똑똑이는 인공지능이 있어서 많은 데이터를 학습했어요.', rom: 'ttokttogineun ingongjineungi isseoseo maneun deiteoreul hakseupaesseoyo.', vi: 'Ttokttoki có trí tuệ nhân tạo nên đã học rất nhiều dữ liệu.', t: 'robot' },
  s_hakseupnabwa: { ko: '대답을 잘하는 걸 보니 데이터를 많이 학습했나 봐요.', rom: 'daedabeul jalhaneun geol boni deiteoreul mani hakseupaenna bwayo.', vi: 'Thấy nó trả lời giỏi, chắc là đã học nhiều dữ liệu lắm.', t: 'robot' },
  s_iljari: { ko: '하지만 로봇 때문에 일자리가 줄어들까 봐 걱정하는 사람도 있어요.', rom: 'hajiman robot ttaemune iljariga jureodeulkka bwa geokjeonghaneun saramdo isseoyo.', vi: 'Nhưng cũng có người lo việc làm sẽ giảm đi vì robot.', t: 'robot' },

  // ── Vũ trụ và ngắm sao ──
  uju: { ko: '우주', rom: 'uju', vi: 'Vũ trụ', t: 'space', ic: 'i:cosmos' },
  gwancheuk: { ko: '관측', rom: 'gwancheuk', vi: 'Sự quan sát (bầu trời, thời tiết) bằng máy (관측해요)', t: 'space', ic: 'i:skywatch' },
  cheonchemang: { ko: '천체 망원경', rom: 'cheonche mangwongyeong', vi: 'Kính thiên văn (망원경 = kính viễn vọng; 천체 = thiên thể, các vì sao)', t: 'space', ic: 'i:scope' },
  byeoljari: { ko: '별자리', rom: 'byeoljari', vi: 'Chòm sao', t: 'space', ic: 'i:constellation' },
  haengseong: { ko: '행성', rom: 'haengseong', vi: 'Hành tinh (목성 = Sao Mộc, 화성 = Sao Hoả)', t: 'space', ic: 'i:planet' },
  wiseong: { ko: '위성', rom: 'wiseong', vi: 'Vệ tinh (인공위성 = vệ tinh nhân tạo)', t: 'space', ic: 'i:satellite' },
  roket: { ko: '로켓', rom: 'roket', vi: 'Tên lửa', t: 'space', ic: 'i:rocket' },
  ujuseon: { ko: '우주선', rom: 'ujuseon', vi: 'Tàu vũ trụ', t: 'space', ic: 'i:spaceship' },
  ujubihaengsa: { ko: '우주 비행사', rom: 'uju bihaengsa', vi: 'Phi hành gia', t: 'space', ic: 'i:astronaut' },
  s_tende: { ko: '오늘 밤은 구름이 없으니까 별자리가 잘 보일 텐데요.', rom: 'oneul bameun gureumi eopseunikka byeoljariga jal boil tendeyo.', vi: 'Tối nay không có mây nên chắc sẽ nhìn rõ các chòm sao.', t: 'space' },
  s_chuultende: { ko: '추울 텐데 따뜻한 차를 가져올게요.', rom: 'chuul tende ttatteutan chareul gajyeoolgeyo.', vi: 'Chắc trời sẽ lạnh, nên tôi sẽ mang theo trà nóng.', t: 'space' },
  s_haengseong: { ko: '저 밝은 별은 사실 별이 아니라 목성이라는 행성이에요.', rom: 'jeo balgeun byeoreun sasil byeori anira mokseongiraneun haengseongieyo.', vi: 'Ngôi sao sáng kia thực ra không phải sao mà là một hành tinh tên là Sao Mộc.', t: 'space' },
  s_gonhada: { ko: '저는 어렸을 때 아버지와 같이 별을 보곤 했어요.', rom: 'jeoneun eoryeosseul ttae abeojiwa gachi byeoreul bogon haesseoyo.', vi: 'Hồi nhỏ tôi thường cùng bố ngắm sao.', t: 'space' },
  s_roket: { ko: '한국도 직접 만든 로켓으로 위성을 우주에 보냈어요.', rom: 'hangukdo jikjeop mandeun rokeseuro wiseongeul ujue bonaesseoyo.', vi: 'Hàn Quốc cũng đã đưa vệ tinh lên vũ trụ bằng tên lửa tự chế tạo.', t: 'space' },
  s_bihaengsa: { ko: '어릴 때 제 꿈은 우주 비행사였어요.', rom: 'eoril ttae je kkumeun uju bihaengsayeosseoyo.', vi: 'Hồi nhỏ ước mơ của tôi là làm phi hành gia.', t: 'space' },

  // ── Làm thí nghiệm ──
  silheom: { ko: '실험', rom: 'silheom', vi: 'Thí nghiệm (실험해요; 실험실 = phòng thí nghiệm)', t: 'lab', ic: 'i:experiment' },
  gwahakja: { ko: '과학자', rom: 'gwahakja', vi: 'Nhà khoa học', t: 'lab', ic: 'i:scientist' },
  boangyeong: { ko: '보안경', rom: 'boangyeong', vi: 'Kính bảo hộ', t: 'lab', ic: 'i:safetyglass' },
  gaseol: { ko: '가설', rom: 'gaseol', vi: 'Giả thuyết', t: 'lab', ic: 'i:hypothesis' },
  cheukjeong: { ko: '측정', rom: 'cheukjeong', vi: 'Sự đo, đo đạc (측정해요)', t: 'lab', ic: 'i:measure' },
  yongaek: { ko: '용액', rom: 'yongaek', vi: 'Dung dịch', t: 'lab', ic: 'i:solution' },
  siheomgwan: { ko: '시험관', rom: 'siheomgwan', vi: 'Ống nghiệm', t: 'lab', ic: 'i:testtube' },
  baneung: { ko: '반응', rom: 'baneung', vi: 'Phản ứng (반응이 일어나요 = xảy ra phản ứng)', t: 'lab', ic: 'i:reaction' },
  silpae: { ko: '실패', rom: 'silpae', vi: 'Sự thất bại (실패해요; ngược lại là 성공)', t: 'lab', ic: 'i:failure' },
  s_chaero: { ko: '실험이 끝날 때까지 보안경을 쓴 채로 있어야 해요.', rom: 'silheomi kkeunnal ttaekkaji boangyeongeul sseun chaero isseoya haeyo.', vi: 'Phải đeo nguyên kính bảo hộ cho đến khi thí nghiệm kết thúc.', t: 'lab' },
  s_gaseol: { ko: '제 가설이 맞는지 실험으로 확인해 볼 거예요.', rom: 'je gaseori manneunji silheomeuro hwaginhae bol geoyeyo.', vi: 'Tôi sẽ kiểm chứng xem giả thuyết của mình có đúng không bằng thí nghiệm.', t: 'lab' },
  s_gajigo: { ko: '두 용액을 섞어 가지고 색깔이 어떻게 변하는지 관찰해 보세요.', rom: 'du yongaegeul seokkeo gajigo saekkkari eotteoke byeonhaneunji gwanchalhae boseyo.', vi: 'Hãy trộn hai dung dịch lại rồi quan sát xem màu thay đổi thế nào.', t: 'lab' },
  s_baneung: { ko: '와, 반응이 일어나서 파란색으로 변했어요!', rom: 'wa, baneungi ireonaseo paransaegeuro byeonhaesseoyo!', vi: 'Ôi, phản ứng xảy ra nên chuyển sang màu xanh rồi!', t: 'lab' },
  s_singihae: { ko: '너무 신기해 가지고 사진을 찍었어요.', rom: 'neomu singihae gajigo sajineul jjigeosseoyo.', vi: 'Thấy lạ quá nên tôi đã chụp ảnh lại.', t: 'lab' },
  s_silpae: { ko: '실패해도 괜찮아요. 실패에서 배우는 게 많아요.', rom: 'silpaehaedo gwaenchanayo. silpaeeseo baeuneun ge manayo.', vi: 'Thất bại cũng không sao. Học được nhiều điều từ thất bại.', t: 'lab' },

  // ── Khám phá Daejeon ──
  e_daejeon: { ko: '대전 과학도시', rom: 'daejeon gwahak dosi', vi: 'Thành phố khoa học Daejeon, nơi có nhiều viện nghiên cứu, nằm ở giữa Hàn Quốc', t: 'sciencecity' },
  e_gwahakgwan: { ko: '국립중앙과학관', rom: 'gungnip jungang gwahakgwan', vi: 'Bảo tàng Khoa học Quốc gia (ở Daejeon)', t: 'sciencecity' },
  e_yeonguso: { ko: '대덕연구소', rom: 'daedeok yeonguso', vi: 'Viện nghiên cứu Daedeok (연구소 = viện nghiên cứu)', t: 'sciencecity' },
  e_robotgwan: { ko: '로봇 체험관', rom: 'robot cheheomgwan', vi: 'Nhà trải nghiệm robot', t: 'sciencecity' },
  e_daejeonyeok: { ko: '대전역', rom: 'daejeonyeok', vi: 'Ga Daejeon (tàu cao tốc KTX)', t: 'sciencecity' },
  e_ppangjip: { ko: '대전 빵집', rom: 'daejeon ppangjip', vi: 'Tiệm bánh mì Daejeon (thành phố nổi tiếng bánh mì)', t: 'sciencecity' },
  e_hanbittap: { ko: '한빛탑', rom: 'hanbittap', vi: 'Tháp Hanbit, biểu tượng của Hội chợ Expo Daejeon 1993', t: 'sciencecity' },
  e_bunsu: { ko: '음악 분수', rom: 'eumak bunsu', vi: 'Đài phun nước theo nhạc', t: 'sciencecity' },
  e_cheonmundae: { ko: '시민천문대', rom: 'simin cheonmundae', vi: 'Đài thiên văn cho người dân (천문대 = đài thiên văn)', t: 'sciencecity' },
  e_jagibusang: { ko: '자기부상열차', rom: 'jagi busang yeolcha', vi: 'Tàu đệm từ (chạy lơ lửng trên đường ray nhờ nam châm)', t: 'sciencecity' },
  e_gapcheon: { ko: '갑천', rom: 'gapcheon', vi: 'Sông Gapcheon chảy qua Daejeon', t: 'sciencecity' },
  e_expodari: { ko: '엑스포다리', rom: 'ekseupo dari', vi: 'Cầu Expo bắc qua sông Gapcheon (다리 = cây cầu)', t: 'sciencecity' },
  e_tashu: { ko: '타슈', rom: 'tasyu', vi: 'Tashu, xe đạp công cộng của Daejeon (giọng vùng Chungcheong nghĩa là “mời đi xe”)', t: 'sciencecity' },
  e_sudal: { ko: '수달', rom: 'sudal', vi: 'Rái cá (sống ở sông Gapcheon)', t: 'sciencecity' }
});

Object.assign(TOPICS, {
  invention: {
    npc: 'drnoh',
    steps: [
      { s: 'npc', ko: '안녕하세요. 저는 발명가 노현우예요. 과학관에서 발명품 전시회를 하고 있어요.', rom: 'annyeonghaseyo. jeoneun balmyeongga no hyeonuyeyo. gwahakgwaneseo balmyeongpum jeonsihoereul hago isseoyo.', vi: 'Xin chào. Tôi là nhà phát minh Noh Hyeonu. Tôi đang tổ chức triển lãm phát minh ở bảo tàng khoa học.' },
      { learn: ['balmyeong', 'aidieo'] },
      { q: 'lp', w: 'balmyeong' },
      { q: 'rp', w: 'aidieo' },
      { s: 'npc', ko: '발명은 생활 속 작은 불편에서 시작돼요. 좋은 아이디어가 있으면 꼭 메모하세요.', rom: 'balmyeongeun saenghwal sok jageun bulpyeoneseo sijakdwaeyo. joeun aidieoga isseumyeon kkok memohaseyo.', vi: 'Phát minh bắt đầu từ những bất tiện nhỏ trong cuộc sống. Có ý tưởng hay thì nhớ ghi lại nhé.' },
      { learn: ['jangchi', 'gineung'] },
      { q: 'lp', w: 'jangchi' },
      { q: 'rp', w: 'gineung' },
      { gram: 'g_gehada' },
      { s: 'npc', w: 's_balmyeong' },
      { r: [['지팡이에 어떤 기능이 있어요?', 'jipangie eotteon gineungi isseoyo?', 'Cây gậy có những chức năng gì ạ?'], ['지팡이가 할머니를 먹게 해요.', 'jipangiga halmeonireul meokge haeyo.', 'Cây gậy bắt bà ăn.', 'Hãy hỏi cây gậy có chức năng gì'], 'aniyo'], ok: [0], h: 'Hỏi cây gậy có chức năng gì' },
      { s: 'npc', ko: '밤에는 불이 켜지고, 넘어지면 가족에게 문자를 보내요.', rom: 'bameneun buri kyeojigo, neomeojimyeon gajogege munjareul bonaeyo.', vi: 'Ban đêm nó tự sáng đèn, và nếu bà ngã thì nó gửi tin nhắn cho gia đình.' },
      { learn: ['wolli'] },
      { q: 'lp', w: 'wolli' },
      { gram: 'g_dese' },
      { s: 'npc', w: 's_sseuyeoyo' },
      { r: [['원리가 생각보다 간단하네요!', 'wolliga saenggakboda gandanhaneyo!', 'Nguyên lý đơn giản hơn tôi nghĩ!'], ['센서는 넘어지는 데 맛있어요.', 'senseoneun neomeojineun de masisseoyo.', 'Cảm biến ngon cho việc ngã.', 'Hãy khen nguyên lý đơn giản'], 'aniyo'], ok: [0], h: 'Khen nguyên lý đơn giản' },
      { learn: ['gaebal', 'sijepum'] },
      { q: 'lp', w: 'gaebal' },
      { q: 'rp', w: 'sijepum' },
      { s: 'npc', w: 's_gaebalde' },
      { s: 'npc', w: 's_sijepum' },
      { learn: ['gaeseon'] },
      { q: 'lp', w: 'gaeseon' },
      { r: ['s_gaeseon', ['더 무겁게 개선하면 좋겠어요.', 'deo mugeopge gaeseonhamyeon jokesseoyo.', 'Cải tiến cho nặng hơn thì tốt.', 'Cây gậy đang hơi nặng; hãy góp ý làm nhẹ hơn'], ['더 가볍게 개선하는 데 쓰여요.', 'deo gabyeopge gaeseonhaneun de sseuyeoyo.', '(sai)', '-는 데 쓰여요 nói công dụng của đồ vật; ở đây hãy góp ý']], ok: [0], h: 'Góp ý: cải tiến cho nhẹ hơn thì nhiều người dùng được' },
      { learn: ['teukheo'] },
      { q: 'lp', w: 'teukheo' },
      { s: 'npc', w: 's_teukheo' },
      { r: [['저도 생활 속 불편을 잘 살펴볼게요.', 'jeodo saenghwal sok bulpyeoneul jal salpyeobolgeyo.', 'Tôi cũng sẽ để ý những bất tiện trong cuộc sống.'], ['저는 특허를 마실게요.', 'jeoneun teukheoreul masilgeyo.', 'Tôi sẽ uống bằng sáng chế.', 'Hãy nói bạn cũng sẽ để ý để tìm ý tưởng'], 'aniyo'], ok: [0], h: 'Nói bạn cũng sẽ để ý những bất tiện để tìm ý tưởng' },
      { q: 'build', w: 's_sseuyeoyo', tiles: ['이', '센서는', '넘어진', '것을', '알아내는', '데', '쓰여요.'], extra: ['데서'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[발명품 전시회]\n· 기간: 10월 1일 ~ 10월 14일\n· 장소: 국립중앙과학관 1층\n· 매주 월요일은 쉽니다.\n· 직접 만들어 보는 체험은 주말에만 해요.', ch: ['Hoạt động tự tay làm thử chỉ có vào cuối tuần', 'Triển lãm mở cửa cả thứ hai', 'Triển lãm ở tầng 2', 'Triển lãm kéo dài một tháng'], a: 0, vi: '체험은 주말에만 해요 = hoạt động trải nghiệm chỉ có vào cuối tuần; 매주 월요일은 쉽니다 = nghỉ thứ hai hằng tuần', pv: '[Triển lãm phát minh] Thời gian: 1/10 – 14/10. Địa điểm: tầng 1 Bảo tàng Khoa học Quốc gia. Nghỉ thứ hai hằng tuần. Hoạt động tự tay làm thử chỉ có vào cuối tuần.' },
      { q: 'mc', ins: 'Nghe: chiếc ô này có gì đặc biệt?', audio: '이 우산은 바람이 세게 불어도 뒤집어지지 않게 만들었어요. 그래서 태풍이 올 때도 쓸 수 있어요.', ch: ['Ô không bị lật ngược dù gió mạnh', 'Ô rất nhẹ và rẻ', 'Ô tự mở khi trời mưa', 'Không được dùng ô khi có bão'], a: 0, vi: '뒤집어지지 않게 = để không bị lật ngược; 태풍이 올 때도 쓸 수 있어요 = khi bão đến cũng dùng được', pv: 'Chiếc ô này được làm để không bị lật ngược dù gió thổi mạnh. Vì vậy khi có bão cũng dùng được.' },
      { q: 'type', w: 'jangchi' },
      { q: 'dict', w: 'balmyeong' },
      { s: 'npc', ko: '오늘 와 줘서 고마워요. 다음에는 당신의 발명품도 보고 싶어요.', rom: 'oneul wa jwoseo gomawoyo. daeumeneun dangsinui balmyeongpumdo bogo sipeoyo.', vi: 'Cảm ơn bạn hôm nay đã đến. Lần sau tôi muốn được xem cả phát minh của bạn nữa.' },
      { r: [['네, 꼭 하나 만들어 볼게요!', 'ne, kkok hana mandeureo bolgeyo!', 'Vâng, nhất định tôi sẽ thử làm một cái!'], ['네, 특허예요.', 'ne, teukheoyeyo.', 'Vâng, là bằng sáng chế.', 'Hãy hứa sẽ thử làm một phát minh'], 'aniyo'], ok: [0], h: 'Hứa sẽ thử làm một phát minh' }
    ]
  },

  robot: {
    npc: 'engyoon',
    steps: [
      { s: 'npc', ko: '어서 오세요! 저는 로봇 체험관 엔지니어 윤서진이에요. 이 친구는 안내 로봇 똑똑이예요.', rom: 'eoseo oseyo! jeoneun robot cheheomgwan enjinieo yun seojinieyo. i chinguneun annae robot ttokttogiyeyo.', vi: 'Chào mừng bạn! Tôi là Yoon Seojin, kỹ sư ở nhà trải nghiệm robot. Bạn này là robot hướng dẫn Ttokttoki (“Bé Thông Minh”).' },
      { learn: ['robot', 'gigye'] },
      { q: 'lp', w: 'robot' },
      { q: 'rp', w: 'gigye' },
      { learn: ['jakdong', 'eumseongin'] },
      { q: 'lp', w: 'jakdong' },
      { q: 'rp', w: 'eumseongin' },
      { s: 'npc', w: 's_jakdong' },
      { r: [['똑똑아, 안녕? 화장실이 어디야?', 'ttokttoga, annyeong? hwajangsiri eodiya?', 'Ttokttoki, chào nhé! Nhà vệ sinh ở đâu?'], ['똑똑아, 기계를 먹어.', 'ttokttoga, gigyereul meogeo.', 'Ttokttoki, ăn máy móc đi.', 'Hãy chào robot và hỏi đường'], 'aniyo'], ok: [0], h: 'Chào robot và hỏi nhà vệ sinh ở đâu' },
      { s: 'npc', ko: '어? 대답을 안 하네요.', rom: 'eo? daedabeul an haneyo.', vi: 'Ơ? Nó không trả lời nhỉ.' },
      { gram: 'g_riga' },
      { s: 'npc', w: 's_rigaeopda' },
      { r: [['배터리를 한번 확인해 볼까요?', 'baeteorireul hanbeon hwaginhae bolkkayo?', 'Mình thử kiểm tra pin xem nhé?'], ['고장 날 리가 있어요.', 'gojang nal riga isseoyo.', '(sai)', 'Mẫu này đi với 없다: -(으)ㄹ 리가 없어요; hãy gợi ý kiểm tra pin'], 'aniyo'], ok: [0], h: 'Gợi ý kiểm tra pin' },
      { gram: 'g_nabwa' },
      { s: 'npc', w: 's_nabwayo' },
      { s: 'npc', ko: '충전했어요. 이제 다시 물어보세요!', rom: 'chungjeonhaesseoyo. ije dasi mureoboseyo!', vi: 'Sạc xong rồi. Giờ hỏi lại đi!' },
      { learn: ['ingongjineung', 'deiteo'] },
      { q: 'lp', w: 'ingongjineung' },
      { q: 'rp', w: 'deiteo' },
      { learn: ['hakseup'] },
      { q: 'lp', w: 'hakseup' },
      { s: 'npc', w: 's_hakseup' },
      { r: ['s_hakseupnabwa', ['대답을 잘하는 걸 보니 데이터를 학습할 리가 없어요.', 'daedabeul jalhaneun geol boni deiteoreul hakseuphal riga eopseoyo.', 'Thấy nó trả lời giỏi, không lẽ nào nó học dữ liệu.', 'Robot trả lời giỏi → hãy đoán: 학습했나 봐요'], ['대답을 잘하는 걸 보니 데이터를 학습했어 봐요.', 'daedabeul jalhaneun geol boni deiteoreul hakseupaesseo bwayo.', '(sai)', 'Sai dạng: việc đã xảy ra là 학습했나 봐요']], ok: [0], h: 'Đoán: thấy robot trả lời giỏi, chắc đã học nhiều dữ liệu' },
      { learn: ['jadonghwa', 'iljari'] },
      { q: 'lp', w: 'jadonghwa' },
      { q: 'rp', w: 'iljari' },
      { s: 'npc', ko: '요즘은 공장도 많이 자동화됐어요. 위험한 일은 로봇이 해요.', rom: 'yojeumeun gongjangdo mani jadonghwadwaesseoyo. wiheomhan ireun robosi haeyo.', vi: 'Dạo này nhà máy cũng được tự động hoá nhiều. Việc nguy hiểm thì robot làm.' },
      { s: 'npc', w: 's_iljari' },
      { r: [['맞아요. 그래도 로봇을 관리하는 새 일자리도 생길 거예요.', 'majayo. geuraedo roboseul gwallihaneun sae iljarido saenggil geoyeyo.', 'Đúng vậy. Dù vậy cũng sẽ có thêm việc làm mới là quản lý robot.'], ['맞아요. 일자리를 먹을 거예요.', 'majayo. iljarireul meogeul geoyeyo.', 'Đúng. Sẽ ăn việc làm.', 'Hãy nói ý kiến của bạn về việc làm'], 'aniyo'], ok: [0], h: 'Nói: sẽ có việc làm mới là quản lý robot' },
      { q: 'build', w: 's_rigaeopda', tiles: ['이상하네요.', '어제', '점검했으니까', '고장', '날', '리가', '없어요.'], extra: ['리는'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[로봇 체험관 이용 안내]\n· 로봇을 만질 때는 직원에게 먼저 물어보세요.\n· 음성 인식 로봇에게는 천천히 말해 주세요.\n· 사진 촬영은 가능합니다.', ch: ['Được chụp ảnh', 'Không được nói chuyện với robot', 'Muốn chạm vào robot thì cứ chạm thoải mái', 'Phải nói thật nhanh với robot'], a: 0, vi: '사진 촬영은 가능합니다 = được phép chụp ảnh; 직원에게 먼저 물어보세요 = hãy hỏi nhân viên trước', pv: '[Hướng dẫn nhà trải nghiệm robot] Khi muốn chạm vào robot, hãy hỏi nhân viên trước. Hãy nói chậm với robot nhận diện giọng nói. Được phép chụp ảnh.' },
      { q: 'mc', ins: 'Nghe: người nói nghĩ gì về AI?', audio: '요즘 인공지능은 그림도 그리고 음악도 만들어요. 하지만 사람의 마음까지 이해하기는 아직 어려워요.', ch: ['AI vẽ và soạn nhạc được nhưng hiểu lòng người thì còn khó', 'AI không làm được gì', 'AI hiểu lòng người rất rõ', 'AI chỉ biết vẽ tranh'], a: 0, vi: '그림도 그리고 음악도 만들어요 = vừa vẽ tranh vừa soạn nhạc; 이해하기는 아직 어려워요 = hiểu thì vẫn còn khó', pv: 'Dạo này AI vừa vẽ tranh vừa soạn nhạc. Nhưng hiểu được cả lòng người thì vẫn còn khó.' },
      { q: 'type', w: 'gigye' },
      { q: 'dict', w: 'robot' },
      { s: 'npc', ko: '똑똑이가 인사하고 싶대요. 안녕히 가세요!', rom: 'ttokttogiga insahago sipdaeyo. annyeonghi gaseyo!', vi: 'Ttokttoki nói muốn chào bạn. Tạm biệt nhé!' },
      { r: [['똑똑아, 고마워! 또 올게!', 'ttokttoga, gomawo! tto olge!', 'Ttokttoki, cảm ơn nhé! Mình sẽ lại đến!'], ['똑똑아, 고장 나!', 'ttokttoga, gojang na!', 'Ttokttoki, hỏng đi!', 'Hãy cảm ơn robot'], 'aniyo'], ok: [0], h: 'Cảm ơn robot và hẹn quay lại' }
    ]
  },

  space: {
    npc: 'astrosong',
    steps: [
      { s: 'npc', ko: '안녕하세요. 저는 시민천문대 연구원 송유리예요. 오늘 밤 별 관측 행사가 있어요.', rom: 'annyeonghaseyo. jeoneun simin cheonmundae yeonguwon song yuriyeyo. oneul bam byeol gwancheuk haengsaga isseoyo.', vi: 'Xin chào. Tôi là Song Yuri, nhà nghiên cứu ở đài thiên văn. Tối nay có buổi quan sát sao.' },
      { learn: ['uju', 'gwancheuk'] },
      { q: 'lp', w: 'uju' },
      { q: 'rp', w: 'gwancheuk' },
      { learn: ['cheonchemang', 'byeoljari'] },
      { q: 'lp', w: 'cheonchemang' },
      { q: 'rp', w: 'byeoljari' },
      { gram: 'g_tende' },
      { s: 'npc', w: 's_tende' },
      { s: 'npc', ko: '그런데 천문대는 산 위에 있어서 밤에는 꽤 추워요.', rom: 'geureonde cheonmundaeneun san wie isseoseo bameneun kkwae chuwoyo.', vi: 'Nhưng đài thiên văn ở trên núi nên ban đêm khá lạnh đấy.' },
      { r: ['s_chuultende', ['추울 텐데 얇은 옷만 입고 올게요.', 'chuul tende yalbeun otman ipgo olgeyo.', 'Chắc trời lạnh nên tôi sẽ chỉ mặc áo mỏng.', 'Trời lạnh thì nên mang đồ ấm'], ['추울 텐데요 따뜻한 차를 가져올 텐데요.', 'chuul tendeyo ttatteutan chareul gajyeool tendeyo.', '(sai)', 'Nối hai vế: 추울 텐데 + -(으)ㄹ게요']], ok: [0], h: 'Nói: chắc lạnh nên sẽ mang trà nóng' },
      { learn: ['haengseong', 'wiseong'] },
      { q: 'lp', w: 'haengseong' },
      { q: 'rp', w: 'wiseong' },
      { s: 'npc', w: 's_haengseong' },
      { r: [['와, 망원경으로 보면 더 크게 보여요?', 'wa, mangwongyeongeuro bomyeon deo keuge boyeoyo?', 'Ôi, nhìn bằng kính thiên văn thì trông to hơn không ạ?'], ['와, 행성이 맛있네요.', 'wa, haengseongi masinneyo.', 'Ôi, hành tinh ngon nhỉ.', 'Hãy hỏi nhìn qua kính thiên văn có to hơn không'], 'aniyo'], ok: [0], h: 'Hỏi nhìn qua kính thiên văn có to hơn không' },
      { s: 'npc', ko: '네, 목성의 줄무늬까지 보여요.', rom: 'ne, mokseongui julmunuikkaji boyeoyo.', vi: 'Có, thấy được cả các sọc của Sao Mộc.' },
      { gram: 'g_gonhada' },
      { s: 'npc', w: 's_gonhada' },
      { r: [['저도 시골에서 할머니와 은하수를 보곤 했어요.', 'jeodo sigoreseo halmeoniwa eunhasureul bogon haesseoyo.', 'Tôi cũng hay cùng bà ngắm dải Ngân Hà ở quê.'], ['저도 내일 별을 보곤 했어요.', 'jeodo naeil byeoreul bogon haesseoyo.', '(sai)', '-곤 했어요 kể thói quen trong quá khứ, không đi với 내일'], 'aniyo'], ok: [0], h: 'Kể bạn cũng hay ngắm Ngân Hà với bà ở quê' },
      { learn: ['roket', 'ujuseon'] },
      { q: 'lp', w: 'roket' },
      { q: 'rp', w: 'ujuseon' },
      { s: 'npc', w: 's_roket' },
      { learn: ['ujubihaengsa'] },
      { q: 'lp', w: 'ujubihaengsa' },
      { s: 'npc', w: 's_bihaengsa' },
      { r: [['저도요! 우주선을 타고 달에 가 보고 싶었어요.', 'jeodoyo! ujuseoneul tago dare ga bogo sipeosseoyo.', 'Tôi cũng vậy! Tôi từng muốn đi tàu vũ trụ lên mặt trăng.'], ['저도요! 우주 비행사를 마시고 싶었어요.', 'jeodoyo! uju bihaengsareul masigo sipeosseoyo.', 'Tôi cũng vậy! Tôi từng muốn uống phi hành gia.', 'Hãy kể ước mơ hồi nhỏ của bạn'], 'aniyo'], ok: [0], h: 'Kể bạn cũng từng muốn đi tàu vũ trụ lên mặt trăng' },
      { q: 'build', w: 's_gonhada', tiles: ['저는', '어렸을', '때', '아버지와', '같이', '별을', '보곤', '했어요.'], extra: ['보고'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[별 보기 행사]\n· 매주 금요일, 토요일 저녁 8시\n· 날씨가 흐리면 행사가 취소됩니다.\n· 어린이는 부모님과 함께 오세요.\n· 요금: 무료', ch: ['Trời âm u thì buổi ngắm sao bị huỷ', 'Phải trả tiền vé', 'Trẻ em được đi một mình', 'Tổ chức tối nào cũng có'], a: 0, vi: '날씨가 흐리면 행사가 취소됩니다 = trời âm u thì buổi ngắm sao bị huỷ; 무료 = miễn phí', pv: '[Buổi ngắm sao] Thứ sáu, thứ bảy hằng tuần, 8 giờ tối. Nếu trời âm u thì buổi ngắm sao bị huỷ. Trẻ em hãy đi cùng bố mẹ. Phí: miễn phí.' },
      { q: 'mc', ins: 'Nghe: vì sao khó thấy sao nhỏ?', audio: '오늘은 보름달이라서 달이 너무 밝아요. 그래서 작은 별들은 잘 안 보일 거예요.', ch: ['Trăng tròn quá sáng nên khó thấy các ngôi sao nhỏ', 'Hôm nay không có trăng', 'Trời mưa nên không thấy sao', 'Kính thiên văn bị hỏng'], a: 0, vi: '보름달 = trăng rằm (trăng tròn); 잘 안 보일 거예요 = chắc sẽ khó thấy', pv: 'Hôm nay là trăng rằm nên trăng rất sáng. Vì vậy các ngôi sao nhỏ chắc sẽ khó thấy.' },
      { q: 'type', w: 'uju' },
      { q: 'dict', w: 'haengseong' },
      { s: 'npc', ko: '오늘 밤 행사에도 꼭 오세요. 같이 별자리를 찾아봐요.', rom: 'oneul bam haengsaedo kkok oseyo. gachi byeoljarireul chajabwayo.', vi: 'Nhớ đến buổi ngắm sao tối nay nhé. Cùng nhau tìm các chòm sao.' },
      { r: [['네, 8시까지 올게요!', 'ne, yeodeolsikkaji olgeyo!', 'Vâng, tôi sẽ đến trước 8 giờ!'], ['네, 로켓이에요.', 'ne, rokesieyo.', 'Vâng, là tên lửa.', 'Hãy hứa sẽ đến buổi ngắm sao'], 'aniyo'], ok: [0], h: 'Hứa sẽ đến trước 8 giờ' }
    ]
  },

  lab: {
    npc: 'labmin',
    steps: [
      { s: 'npc', ko: '반가워요. 저는 연구소에서 일하는 연구원 이민재예요. 오늘은 학생들과 과학 실험을 해요.', rom: 'bangawoyo. jeoneun yeongusoeseo ilhaneun yeonguwon i minjaeyeyo. oneureun haksaengdeulgwa gwahak silheomeul haeyo.', vi: 'Rất vui được gặp bạn. Tôi là Lee Minjae, nghiên cứu viên ở viện nghiên cứu. Hôm nay tôi làm thí nghiệm khoa học cùng các bạn học sinh.' },
      { learn: ['silheom', 'gwahakja'] },
      { q: 'lp', w: 'silheom' },
      { q: 'rp', w: 'gwahakja' },
      { learn: ['boangyeong'] },
      { q: 'lp', w: 'boangyeong' },
      { gram: 'g_chaero' },
      { s: 'npc', w: 's_chaero' },
      { r: [['네, 장갑도 껴야 돼요?', 'ne, janggapdo kkyeoya dwaeyo?', 'Vâng, có cần đeo cả găng tay không ạ?'], ['네, 보안경을 벗은 채로 할게요.', 'ne, boangyeongeul beoseun chaero halgeyo.', 'Vâng, tôi sẽ làm khi đã tháo kính ra.', 'Phải đeo kính, không được tháo'], 'aniyo'], ok: [0], h: 'Hỏi có cần đeo găng tay không' },
      { s: 'npc', ko: '네, 꼭 끼세요. 그리고 장갑을 낀 채로 얼굴을 만지면 안 돼요.', rom: 'ne, kkok kkiseyo. geurigo janggabeul kkin chaero eolgureul manjimyeon an dwaeyo.', vi: 'Có, nhớ đeo vào. Và không được chạm vào mặt khi vẫn đang đeo găng.' },
      { learn: ['gaseol', 'cheukjeong'] },
      { q: 'lp', w: 'gaseol' },
      { q: 'rp', w: 'cheukjeong' },
      { s: 'npc', w: 's_gaseol' },
      { s: 'npc', ko: '온도도 정확하게 측정해야 결과를 믿을 수 있어요.', rom: 'ondodo jeonghwakage cheukjeonghaeya gyeolgwareul mideul su isseoyo.', vi: 'Phải đo cả nhiệt độ thật chính xác thì mới tin được kết quả.' },
      { learn: ['yongaek', 'siheomgwan'] },
      { q: 'lp', w: 'yongaek' },
      { q: 'rp', w: 'siheomgwan' },
      { gram: 'g_gajigo' },
      { s: 'npc', w: 's_gajigo' },
      { learn: ['baneung'] },
      { q: 'lp', w: 'baneung' },
      { s: 'npc', w: 's_baneung' },
      { r: ['s_singihae', ['너무 신기해 가지고 실험을 안 했어요.', 'neomu singihae gajigo silheomeul an haesseoyo.', 'Lạ quá nên tôi đã không làm thí nghiệm.', 'Bạn vừa làm xong thí nghiệm mà'], ['너무 신기하가지고 사진을 찍었어요.', 'neomu singihagajigo sajineul jjigeosseoyo.', '(sai)', '신기하다 → 신기해 가지고']], ok: [0], h: 'Nói: thấy lạ quá nên đã chụp ảnh' },
      { learn: ['silpae'] },
      { q: 'lp', w: 'silpae' },
      { s: 'npc', ko: '사실 처음에는 이 실험이 계속 실패했어요.', rom: 'sasil cheoeumeneun i silheomi gyesok silpaehaesseoyo.', vi: 'Thật ra lúc đầu thí nghiệm này cứ thất bại mãi.' },
      { s: 'npc', w: 's_silpae' },
      { r: [['맞아요. 유명한 과학자들도 실패를 많이 했겠죠?', 'majayo. yumyeonghan gwahakjadeuldo silpaereul mani haetgetjyo?', 'Đúng vậy. Các nhà khoa học nổi tiếng chắc cũng thất bại nhiều lần nhỉ?'], ['맞아요. 실패를 섞어 가지고 마셔요.', 'majayo. silpaereul seokkeo gajigo masyeoyo.', 'Đúng. Trộn thất bại rồi uống.', 'Hãy đồng ý và nói về các nhà khoa học'], 'aniyo'], ok: [0], h: 'Đồng ý: các nhà khoa học chắc cũng thất bại nhiều' },
      { q: 'build', w: 's_chaero', tiles: ['실험이', '끝날', '때까지', '보안경을', '쓴', '채로', '있어야', '해요.'], extra: ['쓰는'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[실험실 안전 수칙]\n· 실험실 안에서는 음식을 먹지 마세요.\n· 보안경과 장갑을 꼭 착용하세요.\n· 실험이 끝나면 손을 깨끗이 씻으세요.', ch: ['Làm thí nghiệm xong phải rửa tay sạch', 'Được ăn uống trong phòng thí nghiệm', 'Không cần đeo găng tay', 'Chỉ cần rửa tay trước khi vào'], a: 0, vi: '실험이 끝나면 손을 깨끗이 씻으세요 = thí nghiệm xong hãy rửa tay sạch; 착용하세요 = hãy đeo vào', pv: '[Nội quy an toàn phòng thí nghiệm] Không ăn uống trong phòng thí nghiệm. Nhất định phải đeo kính bảo hộ và găng tay. Thí nghiệm xong hãy rửa tay sạch sẽ.' },
      { q: 'mc', ins: 'Nghe: kết quả thí nghiệm thế nào?', audio: '이번 실험은 실패했지만 이유를 찾았어요. 다음 주에 조건을 바꿔서 다시 해 볼 거예요.', ch: ['Thất bại nhưng đã tìm ra lý do, tuần sau thử lại', 'Thành công ngay lần đầu', 'Họ sẽ bỏ thí nghiệm', 'Không ai biết vì sao thất bại'], a: 0, vi: '이유를 찾았어요 = đã tìm ra lý do; 조건을 바꿔서 다시 해 볼 거예요 = sẽ đổi điều kiện rồi thử lại', pv: 'Thí nghiệm lần này thất bại nhưng đã tìm ra lý do. Tuần sau sẽ đổi điều kiện rồi thử lại.' },
      { q: 'type', w: 'silheom' },
      { q: 'dict', w: 'yongaek' },
      { s: 'npc', ko: '오늘 같이 실험해서 즐거웠어요. 과학자가 될 수도 있겠는데요?', rom: 'oneul gachi silheomhaeseo jeulgeowosseoyo. gwahakjaga doel sudo itgenneundeyo?', vi: 'Hôm nay làm thí nghiệm cùng bạn vui lắm. Biết đâu bạn thành nhà khoa học được đấy?' },
      { r: [['하하, 과학이 이렇게 재미있는 줄 몰랐어요!', 'haha, gwahagi ireoke jaemiinneun jul mollasseoyo!', 'Haha, tôi không ngờ khoa học lại thú vị thế này!'], ['네, 시험관이에요.', 'ne, siheomgwanieyo.', 'Vâng, là ống nghiệm.', 'Hãy nói cảm nghĩ về buổi thí nghiệm'], 'aniyo'], ok: [0], h: 'Nói không ngờ khoa học lại thú vị thế' }
    ]
  }
});

Object.assign(GRAMMAR, {
  g_gehada: {
    r: 'daejeon', title: '-게 하다', mean: 'làm cho …, để (ai) …, bắt / cho (ai) làm …',
    rows: [['할머니가 안전하게 걸으시게 하려고 만들었어요', 'halmeoniga anjeonhage georeusige haryeogo mandeureosseoyo', 'Tôi làm ra để bà đi lại an toàn'], ['엄마가 동생에게 채소를 먹게 했어요', 'eommaga dongsaenge chaesoreul meokge haesseoyo', 'Mẹ bắt em tôi ăn rau'], ['선생님이 학생들을 일찍 집에 가게 했어요', 'seonsaengnimi haksaengdeureul iljjik jibe gage haesseoyo', 'Thầy giáo cho học sinh về nhà sớm'], ['이 음악은 사람들을 편안하게 해요', 'i eumageun saramdeureul pyeonanhage haeyo', 'Bản nhạc này làm mọi người thấy thư thái'], ['아이들이 휴대폰을 너무 오래 보지 않게 하세요', 'aideuri hyudaeponeul neomu orae boji anke haseyo', 'Hãy để trẻ con không xem điện thoại quá lâu']],
    text: 'Bỏ 다 rồi thêm 게 하다, không cần nhìn phụ âm cuối: 먹다 → 먹게 하다, 가다 → 가게 하다. Người khiến người khác làm: A이/가 B에게 (hoặc B을/를) V-게 해요. Với tính từ: làm cho (ai) cảm thấy … (편안하게 해요). Không cho làm: -지 않게 해요 hoặc 못 V-게 해요. Gần nghĩa -도록 하다 đã học.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '의사 선생님이 저에게 술을 못 (  ) 했어요.', ch: ['마시게', '마셔서', '마시면', '마시려고'], a: 0, vi: 'Không cho uống → 못 마시게 했어요', pv: 'Bác sĩ không cho tôi (  ) rượu.', chv: ['uống', 'uống nên', 'nếu uống', 'để uống'] },
      { ins: '“Mẹ bắt tôi dọn phòng” nói thế nào?', ch: ['엄마가 저에게 방을 청소하게 했어요.', '엄마가 저에게 방을 청소하게 됐어요.', '엄마가 저에게 방을 청소하게서 했어요.', '엄마가 저에게 방을 청소하려 했어요.'], a: 0, vi: 'Người khiến làm + V-게 했어요', chv: ['Mẹ bắt tôi dọn phòng.', 'sai: -게 됐어요 là “trở nên, rốt cuộc”', 'sai', 'sai nghĩa'] }
    ]
  },
  g_dese: {
    r: 'daejeon', title: '-는 데 (쓰여요 · 좋아요 · 걸려요)', mean: 'cho việc …, để …',
    rows: [['이 센서는 넘어진 것을 알아내는 데 쓰여요', 'i senseoneun neomeojin geoseul araeneun de sseuyeoyo', 'Cảm biến này dùng để phát hiện việc bị ngã'], ['이 지팡이를 개발하는 데 3년이 걸렸어요', 'i jipangireul gaebalhaneun de samnyeoni geollyeosseoyo', 'Phát triển cây gậy này mất 3 năm'], ['녹차는 피로를 푸는 데 좋아요', 'nokchaneun piroreul puneun de joayo', 'Trà xanh tốt cho việc giảm mệt mỏi'], ['집을 사는 데 돈이 많이 들어요', 'jibeul saneun de doni mani deureoyo', 'Mua nhà tốn nhiều tiền'], ['한국어를 배우는 데 드라마가 도움이 돼요', 'hangugeoreul baeuneun de deuramaga doumi dwaeyo', 'Phim truyền hình giúp ích cho việc học tiếng Hàn']],
    text: 'Động từ + 는 데, không cần nhìn phụ âm cuối: 알아내다 → 알아내는 데, 풀다 → 푸는 데 (ㄹ rơi). 데 ở đây là “việc”, nên viết cách ra. Theo sau thường là 쓰여요 (được dùng), 좋아요 (tốt cho), 필요해요 (cần cho), 도움이 돼요 (giúp ích), 걸려요 (mất thời gian), 들어요 (tốn tiền). Khác -는데 viết liền (… mà, nên) đã học.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '이 앱은 단어를 (  ) 데 도움이 돼요.', ch: ['외우는', '외워서', '외우면', '외우려면'], a: 0, vi: 'Động từ + 는 데 도움이 돼요', pv: 'Ứng dụng này giúp ích cho việc (  ) từ vựng.', chv: ['học thuộc', 'học thuộc nên', 'nếu học thuộc', 'muốn học thuộc thì'] },
      { ins: '“Đến sân bay mất một tiếng” nói thế nào?', ch: ['공항에 가는 데 한 시간 걸려요.', '공항에 가는데 한 시간이에요 걸려요.', '공항에 가서 데 한 시간 걸려요.', '공항에 가는 데서 한 시간 걸려요요.'], a: 0, vi: '-는 데 + thời gian + 걸려요', chv: ['Đến sân bay mất một tiếng.', 'sai', 'sai', 'sai'] }
    ]
  },
  g_riga: {
    r: 'daejeon', title: '-(으)ㄹ 리가 없어요', mean: 'không lẽ nào …, không thể nào …',
    rows: [['어제 점검했으니까 고장 날 리가 없어요', 'eoje jeomgeomhaesseunikka gojang nal riga eopseoyo', 'Hôm qua vừa kiểm tra nên không lẽ nào hỏng'], ['민수가 거짓말을 할 리가 없어요', 'minsuga geojinmareul hal riga eopseoyo', 'Minsu không thể nào nói dối'], ['그 식당이 맛없을 리가 없어요. 항상 사람이 많아요', 'geu sikdangi madeopseul riga eopseoyo. hangsang sarami manayo', 'Quán đó không thể nào dở. Lúc nào cũng đông khách'], ['지갑을 가방에 넣었는데 없을 리가 없어요', 'jigabeul gabange neoeonneunde eopseul riga eopseoyo', 'Tôi đã cho ví vào túi rồi, không thể nào không có'], ['벌써 끝났을 리가 없어요', 'beolsseo kkeunnasseul riga eopseoyo', 'Không lẽ nào đã xong rồi']],
    text: 'Không có phụ âm cuối hoặc có ㄹ cuối: -ㄹ 리가 없어요 (하다 → 할 리가, 날다 → 날 리가); có phụ âm cuối khác: -을 리가 없어요 (없다 → 없을 리가). Việc đã xảy ra: -았/었을 리가 없어요 (끝났을 리가). Người nói tin chắc điều đó không thể xảy ra, thường kèm lý do. Câu hỏi nghi ngờ ngắn: 그럴 리가요? (Làm gì có chuyện đó?)',
    drill: [
      { ins: 'Chọn từ đúng', ko: '그 사람은 아주 부지런해요. 늦잠을 (  ) 리가 없어요.', ch: ['잘', '자는', '자서', '잤던'], a: 0, vi: '자다 → 잘 리가 없어요', pv: 'Người đó rất chăm chỉ. Không lẽ nào lại (  ) dậy muộn.', chv: ['ngủ', 'đang ngủ', 'ngủ nên', 'từng ngủ'] },
      { ins: '“Không lẽ nào người đó đã quên” nói thế nào?', ch: ['그 사람이 잊어버렸을 리가 없어요.', '그 사람이 잊어버릴 리가 있어요요.', '그 사람이 잊어버린 리가 없어요.', '그 사람이 잊어버려서 리가 없어요.'], a: 0, vi: 'Việc đã xảy ra → -았/었을 리가 없어요', chv: ['Không lẽ nào người đó đã quên.', 'sai', 'sai: phải là -(으)ㄹ 리가', 'sai'] }
    ]
  },
  g_nabwa: {
    r: 'daejeon', title: '-나 봐요 · -(으)ㄴ가 봐요', mean: 'hình như …, chắc là … (đoán qua điều mình thấy)',
    rows: [['화면에 불이 안 들어온 걸 보니 배터리가 다 됐나 봐요', 'hwamyeone buri an deureoon geol boni baeteoriga da dwaenna bwayo', 'Thấy màn hình không sáng, chắc là hết pin rồi'], ['사람들이 우산을 쓴 걸 보니 비가 오나 봐요', 'saramdeuri usaneul sseun geol boni biga ona bwayo', 'Thấy mọi người che ô, hình như trời đang mưa'], ['민수 씨가 계속 웃네요. 기분이 좋은가 봐요', 'minsu ssiga gyesok unneyo. gibuni joeunga bwayo', 'Minsu cứ cười mãi. Chắc là tâm trạng vui'], ['가게 문이 닫혀 있어요. 오늘은 쉬나 봐요', 'gage muni dachyeo isseoyo. oneureun swina bwayo', 'Cửa hàng đóng cửa. Chắc hôm nay nghỉ'], ['저 사람이 이 회사 사장인가 봐요', 'jeo sarami i hoesa sajanginga bwayo', 'Người kia hình như là giám đốc công ty này']],
    text: 'Động từ và 있다/없다: -나 봐요 (오다 → 오나 봐요, 맛있다 → 맛있나 봐요); việc đã xảy ra: -았/었나 봐요 (됐나 봐요). Tính từ: không có phụ âm cuối -ㄴ가 봐요 (바쁘다 → 바쁜가 봐요), có phụ âm cuối -은가 봐요 (좋다 → 좋은가 봐요). Danh từ: N인가 봐요. Đoán dựa vào điều nhìn thấy, hay đi với -(으)ㄴ/는 걸 보니. Không dùng để đoán về chính mình.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '동생이 밥을 세 그릇이나 먹었어요. 배가 많이 (  ) 봐요.', ch: ['고팠나', '고프나요', '고파서', '고프면'], a: 0, vi: 'Việc đã xảy ra → 고팠나 봐요', pv: 'Em tôi ăn tận ba bát cơm. Chắc là (  ) lắm.', chv: ['đã đói', 'sai', 'đói nên', 'nếu đói'] },
      { ins: '“Thấy đông người thế, chắc quán này ngon” nói thế nào?', ch: ['사람이 많은 걸 보니 이 식당이 맛있나 봐요.', '사람이 많은 걸 보니 이 식당이 맛있는가 봐요요.', '사람이 많은 걸 보니 이 식당이 맛있을 리가 없어요.', '사람이 많아서 보니 이 식당이 맛있나 봐요.'], a: 0, vi: '맛있다 (có 있다) → 맛있나 봐요', chv: ['Thấy đông người thế, chắc quán này ngon.', 'sai', 'Thấy đông người, không lẽ nào quán này ngon.', 'sai'] }
    ]
  },
  g_tende: {
    r: 'daejeon', title: '-(으)ㄹ 텐데', mean: 'chắc là … (nên / vậy mà) …',
    rows: [['오늘 밤은 구름이 없으니까 별이 잘 보일 텐데요', 'oneul bameun gureumi eopseunikka byeori jal boil tendeyo', 'Tối nay không có mây nên chắc sẽ thấy sao rõ'], ['추울 텐데 따뜻한 차를 가져올게요', 'chuul tende ttatteutan chareul gajyeoolgeyo', 'Chắc sẽ lạnh nên tôi mang theo trà nóng'], ['바쁠 텐데 와 줘서 고마워요', 'bappeul tende wa jwoseo gomawoyo', 'Chắc bạn bận lắm vậy mà vẫn đến, cảm ơn nhé'], ['지금 출발하면 늦을 텐데 택시를 타세요', 'jigeum chulbalhamyeon neujeul tende taeksireul taseyo', 'Giờ mới đi thì chắc sẽ muộn, đi taxi đi'], ['시간이 있으면 좋을 텐데요', 'sigani isseumyeon joeul tendeyo', 'Giá mà có thời gian thì tốt biết mấy']],
    text: 'Không có phụ âm cuối hoặc có ㄹ cuối: -ㄹ 텐데 (보이다 → 보일 텐데, 바쁘다 → 바쁠 텐데); có phụ âm cuối khác: -을 텐데 (춥다 → 추울 텐데, 늦다 → 늦을 텐데). Vế 1 là điều mình đoán, vế 2 là lời khuyên, lời đề nghị hay việc mình sẽ làm. Đứng cuối câu: -(으)ㄹ 텐데요 (chắc là … đấy). -(으)면 좋을 텐데요 = giá mà … thì tốt.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '밖에 비가 많이 (  ) 우산을 가져가세요.', ch: ['올 텐데', '와서', '오면서', '오는 데'], a: 0, vi: 'Đoán + lời khuyên → 올 텐데', pv: 'Ngoài trời chắc (  ) to, mang ô đi nhé.', chv: ['sẽ mưa', 'mưa nên', 'vừa mưa', 'cho việc mưa'] },
      { ins: '“Chắc bạn mệt lắm, nghỉ đi” nói thế nào?', ch: ['피곤할 텐데 좀 쉬세요.', '피곤한 텐데 좀 쉬세요.', '피곤할 텐데요서 좀 쉬세요.', '피곤할 리가 없어서 좀 쉬세요.'], a: 0, vi: '피곤하다 → 피곤할 텐데', chv: ['Chắc bạn mệt lắm, nghỉ đi.', 'sai: phải là -(으)ㄹ 텐데', 'sai', 'sai'] }
    ]
  },
  g_gonhada: {
    r: 'daejeon', title: '-곤 했어요', mean: 'thường hay … (thói quen ngày trước)',
    rows: [['어렸을 때 아버지와 같이 별을 보곤 했어요', 'eoryeosseul ttae abeojiwa gachi byeoreul bogon haesseoyo', 'Hồi nhỏ tôi thường cùng bố ngắm sao'], ['대학생 때는 밤새 이야기하곤 했어요', 'daehaksaeng ttaeneun bamsae iyagihagon haesseoyo', 'Hồi sinh viên chúng tôi hay nói chuyện thâu đêm'], ['비가 오면 엄마가 전을 부쳐 주곤 했어요', 'biga omyeon eommaga jeoneul buchyeo jugon haesseoyo', 'Hễ trời mưa là mẹ lại rán bánh cho tôi'], ['고향에 있을 때 강에서 수영하곤 했어요', 'gohyange isseul ttae gangeseo suyeonghagon haesseoyo', 'Hồi ở quê tôi hay bơi ở sông'], ['요즘도 가끔 그 노래를 듣곤 해요', 'yojeumdo gakkeum geu noraereul deutgon haeyo', 'Dạo này thỉnh thoảng tôi vẫn hay nghe bài hát đó']],
    text: 'Bỏ 다 rồi thêm 곤 하다, không cần nhìn phụ âm cuối: 보다 → 보곤 했어요, 듣다 → 듣곤 했어요. Chỉ dùng với động từ, nói việc lặp lại nhiều lần. Thường ở quá khứ (-곤 했어요) để kể thói quen ngày xưa, hay đi với 어렸을 때, -(으)ㄹ 때, 자주, 가끔. Không dùng cho việc chỉ xảy ra một lần.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '학생 때 친구들과 이 공원에서 자전거를 (  ) 했어요.', ch: ['타곤', '타서', '타면', '타려고'], a: 0, vi: 'Thói quen ngày trước → 타곤 했어요', pv: 'Hồi đi học tôi thường cùng bạn bè (  ) xe đạp ở công viên này.', chv: ['hay đạp', 'đạp nên', 'nếu đạp', 'để đạp'] },
      { ins: 'Câu nào dùng đúng?', ch: ['어렸을 때 할머니 댁에 자주 가곤 했어요.', '어제 한 번 할머니 댁에 가곤 했어요.', '다음 주에 할머니 댁에 가곤 했어요.', '어렸을 때 할머니가 아주 친절하곤 했어요.'], a: 0, vi: 'Việc lặp lại trong quá khứ, chỉ với động từ', chv: ['Hồi nhỏ tôi hay đến nhà bà.', 'sai: chỉ xảy ra một lần', 'sai: tương lai', 'sai: không dùng với tính từ'] }
    ]
  },
  g_gajigo: {
    r: 'daejeon', title: '-아/어 가지고', mean: '… rồi (giữ đó mà) …; vì … nên … (văn nói)',
    rows: [['두 용액을 섞어 가지고 색깔을 관찰해 보세요', 'du yongaegeul seokkeo gajigo saekkkareul gwanchalhae boseyo', 'Trộn hai dung dịch rồi quan sát màu'], ['너무 신기해 가지고 사진을 찍었어요', 'neomu singihae gajigo sajineul jjigeosseoyo', 'Lạ quá nên tôi chụp ảnh lại'], ['도서관에서 책을 빌려 가지고 집에서 읽었어요', 'doseogwaneseo chaegeul billyeo gajigo jibeseo ilgeosseoyo', 'Tôi mượn sách ở thư viện rồi đem về nhà đọc'], ['김밥을 만들어 가지고 소풍을 갔어요', 'gimbabeul mandeureo gajigo sopungeul gasseoyo', 'Tôi làm kimbap rồi mang đi dã ngoại'], ['길이 막혀 가지고 늦었어요', 'giri makyeo gajigo neujeosseoyo', 'Đường tắc nên tôi đến muộn']],
    text: 'Gốc có ㅏ, ㅗ: -아 가지고 (사다 → 사 가지고); gốc khác: -어 가지고 (섞다 → 섞어 가지고); 하다 → 해 가지고. Nghĩa 1: làm việc 1 rồi giữ kết quả đó để làm việc 2 (giống -아/어서 “… rồi …”). Nghĩa 2: vì … nên … (giống -아/어서 “vì”). Rất hay dùng khi nói chuyện, ít dùng khi viết trang trọng.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '과일을 (  ) 가지고 친구 집에 갔어요.', ch: ['사', '사면', '사고', '살'], a: 0, vi: '사다 → 사 가지고', pv: 'Tôi (  ) trái cây rồi mang đến nhà bạn.', chv: ['mua', 'nếu mua', 'mua và', 'sẽ mua'] },
      { ins: '“Đói quá nên tôi ăn hai bát” nói thế nào (văn nói)?', ch: ['배가 너무 고파 가지고 두 그릇 먹었어요.', '배가 너무 고프 가지고 두 그릇 먹었어요.', '배가 너무 고파서 가지고 두 그릇 먹었어요요.', '배가 너무 고픈 가지고 두 그릇 먹었어요.'], a: 0, vi: '고프다 → 고파 가지고', chv: ['Đói quá nên tôi ăn hai bát.', 'sai', 'sai', 'sai'] }
    ]
  },
  g_chaero: {
    r: 'daejeon', title: '-(으)ㄴ 채로', mean: 'cứ để nguyên …, trong khi vẫn …',
    rows: [['실험이 끝날 때까지 보안경을 쓴 채로 있어야 해요', 'silheomi kkeunnal ttaekkaji boangyeongeul sseun chaero isseoya haeyo', 'Phải đeo nguyên kính bảo hộ cho đến khi thí nghiệm xong'], ['장갑을 낀 채로 얼굴을 만지면 안 돼요', 'janggabeul kkin chaero eolgureul manjimyeon an dwaeyo', 'Không được chạm mặt khi vẫn đang đeo găng'], ['너무 피곤해서 옷을 입은 채로 잠이 들었어요', 'neomu pigonhaeseo oseul ibeun chaero jami deureosseoyo', 'Mệt quá nên tôi ngủ thiếp đi mà vẫn mặc nguyên quần áo'], ['창문을 연 채로 외출했어요', 'changmuneul yeon chaero oechulhaesseoyo', 'Tôi ra ngoài mà để cửa sổ mở nguyên'], ['신발을 신은 채로 들어오지 마세요', 'sinbareul sineun chaero deureooji maseyo', 'Đừng đi nguyên giày vào nhà']],
    text: 'Động từ không có phụ âm cuối hoặc có ㄹ cuối (ㄹ rơi): -ㄴ 채로 (쓰다 → 쓴 채로, 열다 → 연 채로); có phụ âm cuối khác: -은 채로 (입다 → 입은 채로). Việc 1 đã xong và giữ nguyên trạng thái đó trong khi làm việc 2. Hay dùng với 입다, 신다, 쓰다, 끼다, 켜다, 열다, 앉다. Không dùng với 가다, 오다.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '불을 (  ) 채로 잤어요.', ch: ['켠', '켜는', '켜서', '켜고'], a: 0, vi: '켜다 → 켠 채로', pv: 'Tôi ngủ mà (  ) đèn nguyên.', chv: ['để bật', 'đang bật', 'bật nên', 'bật và'] },
      { ins: '“Đừng nói chuyện khi còn đang ngậm thức ăn” nói thế nào?', ch: ['음식을 입에 넣은 채로 말하지 마세요.', '음식을 입에 넣는 채로 말하지 마세요.', '음식을 입에 넣은 채서 말하지 마세요.', '음식을 입에 넣을 채로 말하지 마세요.'], a: 0, vi: '넣다 → 넣은 채로', chv: ['Đừng nói khi còn để thức ăn trong miệng.', 'sai: phải là -(으)ㄴ 채로', 'sai', 'sai'] }
    ]
  }
});

TESTS.daejeon = [
  { sec: 'nghe', audio: '이 장치는 어디에 쓰여요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['넘어진 것을 알아내는 데 쓰여요.', '과학관에 있어요.', '3년이 걸렸어요.', '발명가예요.'], a: 0, vi: 'Hỏi dùng vào việc gì → -는 데 쓰여요.', pv: 'Thiết bị này dùng vào việc gì?', chv: ['Dùng để phát hiện việc bị ngã.', 'Nó ở bảo tàng khoa học.', 'Mất 3 năm.', 'Là nhà phát minh.'] },
  { sec: 'nghe', audio: '로봇이 왜 대답을 안 해요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['배터리가 다 됐나 봐요.', '로봇이 두 대 있어요.', '어제 샀어요.', '체험관이에요.'], a: 0, vi: 'Hỏi lý do → đoán: -나 봐요.', pv: 'Sao robot không trả lời?', chv: ['Chắc là hết pin rồi.', 'Có hai con robot.', 'Hôm qua tôi đã mua.', 'Là nhà trải nghiệm.'] },
  { sec: 'nghe', audio: '오늘 밤에 별이 잘 보일까요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['구름이 없으니까 잘 보일 텐데요.', '별을 좋아해요.', '어제 봤어요.', '천문대에 있어요.'], a: 0, vi: 'Hỏi đoán → -(으)ㄹ 텐데요.', pv: 'Tối nay có thấy sao rõ không nhỉ?', chv: ['Không có mây nên chắc sẽ thấy rõ.', 'Tôi thích sao.', 'Hôm qua tôi đã thấy.', 'Ở đài thiên văn.'] },
  { sec: 'nghe', audio: '실험할 때 뭘 조심해야 해요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['보안경을 쓴 채로 있어야 해요.', '실험실이 커요.', '두 시에 끝나요.', '파란색이에요.'], a: 0, vi: 'Hỏi cần cẩn thận gì → nói điều phải làm.', pv: 'Khi làm thí nghiệm phải cẩn thận gì?', chv: ['Phải đeo nguyên kính bảo hộ.', 'Phòng thí nghiệm rộng.', 'Hai giờ thì xong.', 'Là màu xanh.'] },
  { sec: 'nghe', audio: '관람객 여러분께 안내 말씀 드립니다. 오늘 오후 3시 로봇 공연은 무대 점검 때문에 4시 30분으로 바뀌었습니다.', ins: 'Có gì thay đổi?', ch: ['Buổi biểu diễn robot lúc 3 giờ dời sang 4 giờ 30 vì kiểm tra sân khấu', 'Buổi biểu diễn bị huỷ', 'Sân khấu đã kiểm tra xong lúc 3 giờ', 'Buổi biểu diễn sớm hơn, lúc 2 giờ'], a: 0, vi: '무대 점검 때문에 = vì kiểm tra sân khấu; 4시 30분으로 바뀌었습니다 = đã đổi sang 4 giờ 30', pv: 'Xin thông báo tới quý khách tham quan. Buổi biểu diễn robot lúc 3 giờ chiều nay đã đổi sang 4 giờ 30 vì kiểm tra sân khấu.' },
  { sec: 'nghe', audio: '어렸을 때는 과학이 싫어서 과학 시간에 졸곤 했어요. 그런데 과학관에 와 보니 정말 재미있네요.', ins: 'Người nói thế nào?', ch: ['Hồi nhỏ ghét khoa học, giờ đến bảo tàng lại thấy thú vị', 'Từ nhỏ đã rất thích khoa học', 'Hôm nay ngủ gật ở bảo tàng', 'Không muốn đến bảo tàng khoa học'], a: 0, vi: '-곤 했어요 = hay … (ngày trước); 와 보니 = đến rồi mới thấy', pv: 'Hồi nhỏ tôi ghét khoa học nên hay ngủ gật trong giờ khoa học. Nhưng đến bảo tàng khoa học rồi mới thấy thú vị thật.' },
  { sec: 'đọc', ko: '[로봇 체험관]\n· 관람 시간: 오전 10시 ~ 오후 6시\n· 입장은 5시까지 가능합니다.\n· 초등학생 이하 어린이는 보호자와 함께 입장하세요.', ins: 'Câu nào đúng?', ch: ['Phải vào cửa trước 5 giờ', 'Mở cửa đến 10 giờ tối', 'Trẻ em được vào một mình', 'Vào lúc 5 giờ 30 vẫn được'], a: 0, vi: '입장은 5시까지 가능합니다 = được vào cửa đến 5 giờ', pv: '[Nhà trải nghiệm robot] Giờ tham quan: 10 giờ sáng – 6 giờ chiều. Được vào cửa đến 5 giờ. Trẻ em từ tiểu học trở xuống hãy vào cùng người giám hộ.' },
  { sec: 'đọc', ko: '가: 민수가 시험에 떨어졌대요.\n나: 그렇게 열심히 했는데 떨어졌을 (    ) 없어요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['리가', '텐데', '채로', '데'], a: 0, vi: 'Tin chắc không thể → -았/었을 리가 없어요.', pv: 'A: Nghe nói Minsu thi trượt.  B: Chăm chỉ thế mà, không (  ) nào lại trượt.', chv: ['lẽ', 'chắc là', 'để nguyên', 'việc'] },
  { sec: 'đọc', ko: '가: 이 약은 어디에 좋아요?\n나: 감기를 빨리 낫게 하는 (    ) 좋아요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['데', '채로', '텐데', '리가'], a: 0, vi: '-는 데 좋아요 = tốt cho việc …', pv: 'A: Thuốc này tốt cho việc gì?  B: Tốt (  ) làm cảm mau khỏi.', chv: ['cho việc', 'để nguyên', 'chắc là', 'lẽ nào'] },
  { sec: 'đọc', ko: '인공지능은 우리 생활을 편리하게 만들었다. 길을 찾거나 외국어를 번역할 때 큰 도움이 된다. 하지만 인공지능이 주는 정보가 항상 맞는 것은 아니다. 그래서 중요한 정보는 직접 다시 확인하는 습관이 필요하다.', ins: 'Ý chính của đoạn văn là gì?', ch: ['Thông tin quan trọng do AI đưa ra cần tự kiểm tra lại', 'AI lúc nào cũng đúng', 'Không nên dùng AI để tìm đường', 'AI làm cuộc sống bất tiện hơn'], a: 0, vi: 'Câu cuối là ý chính: 중요한 정보는 직접 다시 확인하는 습관이 필요하다.', pv: 'Trí tuệ nhân tạo đã làm cuộc sống của chúng ta tiện lợi hơn. Nó giúp ích nhiều khi tìm đường hay dịch ngoại ngữ. Nhưng thông tin AI đưa ra không phải lúc nào cũng đúng. Vì vậy cần thói quen tự kiểm tra lại những thông tin quan trọng.' }
];

Object.assign(NPCS, {
  drnoh: { name: 'Tiến sĩ Noh', ko: '발명가 노현우', topic: 'invention' },
  engyoon: { name: 'Chị Yoon', ko: '로봇 엔지니어 윤서진', topic: 'robot' },
  astrosong: { name: 'Chị Yuri', ko: '천문대 연구원 송유리', topic: 'space' },
  labmin: { name: 'Anh Minjae', ko: '연구원 이민재', topic: 'lab' },
  profseok: { name: 'Giáo sư Seok', ko: '과학관장 석진호', topic: 'test' }
});

Object.assign(QUEST, {
  invention: { text: 'Xem triển lãm phát minh với tiến sĩ Noh trước bảo tàng khoa học', npc: 'drnoh' },
  robot: { text: 'Trò chuyện với robot cùng chị Yoon ở nhà trải nghiệm robot', npc: 'engyoon' },
  space: { text: 'Hỏi chị Yuri về buổi ngắm sao ở đài thiên văn', npc: 'astrosong' },
  lab: { text: 'Làm thí nghiệm với anh Minjae trước viện nghiên cứu', npc: 'labmin' },
  test_daejeon: { text: 'Thi thử với giáo sư Seok bên bờ sông Gapcheon', npc: 'profseok' },
  done_daejeon: { text: 'Đi tàu KTX xuống Busan để học vùng tiếp theo', npc: null }
});

TEST_INTRO.daejeon = [
  { s: 'npc', ko: '반가워요. 저는 국립중앙과학관 관장 석진호예요.', rom: 'bangawoyo. jeoneun gungnip jungang gwahakgwan gwanjang seok jinhoyeyo.', vi: 'Rất vui được gặp bạn. Tôi là Seok Jinho, giám đốc Bảo tàng Khoa học Quốc gia.' },
  { s: 'npc', ko: '과학자처럼 차분하게, 잘 듣고 잘 관찰하면서 풀어 보세요!', rom: 'gwahakjacheoreom chabunhage, jal deutgo jal gwanchalhamyeonseo pureo boseyo!', vi: 'Hãy bình tĩnh như nhà khoa học, vừa nghe kỹ vừa quan sát kỹ mà làm bài nhé! 6 câu nghe, 4 câu đọc, giống đề TOPIK II.' }
];
