// Hàn Du Ký — Vùng 27: Thành phố sách Paju mùa mưa (TOPIK 4, vùng 6). Xuất bản và biên tập, bản quyền và đạo văn, mùa mưa và đời sống, học tập suốt đời
REGIONS.paju = { n: 27, lv: 4, name: 'Thành phố sách Paju mùa mưa', ko: '장마철 파주 출판도시', short: 'Paju', topics: ['publishing', 'copyright', 'rainyseason', 'lifelong'], test: 'printerjung', explore: 'pajubook', spawn: [130, 640] };
REGION_ORDER.push('paju');
Object.assign(TOPIC_NAME, { publishing: 'Xuất bản và biên tập', copyright: 'Bản quyền và đạo văn', rainyseason: 'Mùa mưa và đời sống', lifelong: 'Học tập suốt đời', pajubook: 'Khám phá Paju' });
Object.assign(TOPIC_KO, { publishing: '출판과 편집', copyright: '저작권과 표절', rainyseason: '장마철 생활', lifelong: '평생 학습', pajubook: '파주 출판도시' });

Object.assign(W, {
  // ── Xuất bản và biên tập ──
  chulpansa: { ko: '출판사', rom: 'chulpansa', vi: 'Nhà xuất bản', t: 'publishing', ic: 'i:pubhouse' },
  pyeonjipja: { ko: '편집자', rom: 'pyeonjipja', vi: 'Biên tập viên (người đọc, sửa và làm sách cùng tác giả)', t: 'publishing', ic: 'i:pjeditor' },
  wongo: { ko: '원고', rom: 'wongo', vi: 'Bản thảo (bài viết chưa in thành sách)', t: 'publishing', ic: 'i:manuscript' },
  gyojeong: { ko: '교정', rom: 'gyojeong', vi: 'Việc soát lỗi bản in, sửa chữ sai (교정을 보다 = soát lỗi)', t: 'publishing', ic: 'i:proofread' },
  chulgan: { ko: '출간하다', rom: 'chulganhada', vi: 'Xuất bản, cho ra mắt (sách)', t: 'publishing', ic: 'i:publishbook' },
  dokja: { ko: '독자', rom: 'dokja', vi: 'Độc giả, người đọc', t: 'publishing', ic: 'i:pjreader' },
  pyoji: { ko: '표지', rom: 'pyoji', vi: 'Bìa sách', t: 'publishing', ic: 'i:bookcover' },
  inswae: { ko: '인쇄', rom: 'inswae', vi: 'In ấn (인쇄하다 = in)', t: 'publishing', ic: 'i:pjprint' },
  jeonjachaek: { ko: '전자책', rom: 'jeonjachaek', vi: 'Sách điện tử', t: 'publishing', ic: 'i:ebook' },
  s_chulpan: { ko: '이 출판사에서는 1년에 책을 50권쯤 출간해요.', rom: 'i chulpansaeseoneun illyeone chaegeul osipgwonjjeum chulganhaeyo.', vi: 'Nhà xuất bản này mỗi năm cho ra khoảng 50 cuốn sách.', t: 'publishing' },
  s_aseoya: { ko: '작가님 원고를 마감 날 밤 12시가 되어서야 받았어요.', rom: 'jakganim wongoreul magam nal bam yeoldusiga doeeoseoya badasseoyo.', vi: 'Mãi đến 12 giờ đêm hôm hạn chót tôi mới nhận được bản thảo của tác giả.', t: 'publishing' },
  s_aseoya2: { ko: '저도 시험 전날이 되어서야 공부를 시작했어요.', rom: 'jeodo siheom jeonnari doeeoseoya gongbureul sijakaesseoyo.', vi: 'Tôi cũng mãi đến hôm trước ngày thi mới bắt đầu học.', t: 'publishing' },
  s_birotae: { ko: '우리 출판사는 소설을 비롯해 그림책, 요리책까지 다양한 책을 만들어요.', rom: 'uri chulpansaneun soseoreul birotae geurimchaek, yorichaekkkaji dayanghan chaegeul mandeureoyo.', vi: 'Nhà xuất bản chúng tôi làm đủ loại sách, từ tiểu thuyết cho đến sách tranh, sách nấu ăn.', t: 'publishing' },
  s_birotae2: { ko: '이 도시에는 출판사를 비롯해 인쇄소와 서점이 많네요.', rom: 'i dosieneun chulpansareul birotae inswaesowa seojeomi manneyo.', vi: 'Thành phố này có nhiều nhà xuất bản, cùng với xưởng in và hiệu sách.', t: 'publishing' },
  s_gyojeong: { ko: '책이 나오기 전에 편집자가 교정을 세 번 봐요.', rom: 'chaegi naogi jeone pyeonjipjaga gyojeongeul se beon bwayo.', vi: 'Trước khi sách ra, biên tập viên soát lỗi ba lần.', t: 'publishing' },
  s_jeonja: { ko: '요즘은 종이책보다 전자책으로 읽는 독자도 많아요.', rom: 'yojeumeun jongichaekppoda jeonjachaegeuro ingneun dokjado manayo.', vi: 'Dạo này cũng nhiều độc giả đọc sách điện tử hơn sách giấy.', t: 'publishing' },

  // ── Bản quyền và đạo văn ──
  jeojakgwon: { ko: '저작권', rom: 'jeojakgwon', vi: 'Bản quyền tác giả', t: 'copyright', ic: 'i:copyrightc' },
  pyojeol: { ko: '표절', rom: 'pyojeol', vi: 'Đạo văn, chép tác phẩm của người khác rồi nhận là của mình', t: 'copyright', ic: 'i:plagiarism' },
  inyong: { ko: '인용하다', rom: 'inyonghada', vi: 'Trích dẫn', t: 'copyright', ic: 'i:pjquote' },
  heorak: { ko: '허락', rom: 'heorak', vi: 'Sự cho phép (허락을 받다 = được phép)', t: 'copyright', ic: 'i:pjpermit' },
  chimhae: { ko: '침해하다', rom: 'chimhaehada', vi: 'Xâm phạm (quyền lợi của người khác)', t: 'copyright', ic: 'i:infringe' },
  changjangmul: { ko: '창작물', rom: 'changjangmul', vi: 'Tác phẩm sáng tạo (truyện, tranh, nhạc…)', t: 'copyright', ic: 'i:pjcreation' },
  bulbeopbokje: { ko: '불법 복제', rom: 'bulppeop bokje', vi: 'Sao chép trái phép, làm hàng lậu', t: 'copyright', ic: 'i:piracy' },
  wonjak: { ko: '원작', rom: 'wonjak', vi: 'Nguyên tác, tác phẩm gốc', t: 'copyright', ic: 'i:pjoriginal' },
  daega: { ko: '대가', rom: 'daekka', vi: 'Tiền công, cái giá xứng đáng (정당한 대가 = sự trả công chính đáng)', t: 'copyright', ic: 'i:fairpay' },
  s_jeojak: { ko: '웹툰도 작가의 창작물이라서 저작권이 있어요.', rom: 'weptundo jakgaui changjangmuriraseo jeojakgwoni isseoyo.', vi: 'Webtoon cũng là tác phẩm sáng tạo của tác giả nên có bản quyền.', t: 'copyright' },
  s_tonghae: { ko: '요즘은 독자들이 휴대폰을 통해 웹툰을 봐요.', rom: 'yojeumeun dokjadeuri hyudaeponeul tonghae weptuneul bwayo.', vi: 'Dạo này độc giả xem webtoon qua điện thoại.', t: 'copyright' },
  s_tonghae2: { ko: '저는 웹툰을 통해 한국 문화를 많이 배웠어요.', rom: 'jeoneun weptuneul tonghae hanguk munhwareul mani baewosseoyo.', vi: 'Tôi đã học được nhiều về văn hóa Hàn Quốc qua webtoon.', t: 'copyright' },
  s_beop: { ko: '남의 그림을 몰래 베끼면 결국 들키는 법이에요.', rom: 'namui geurimeul mollae bekkimyeon gyeolguk deulkineun beobieyo.', vi: 'Lén chép tranh của người khác thì rốt cuộc kiểu gì cũng bị phát hiện.', t: 'copyright' },
  s_beop2: { ko: '맞아요, 노력 없이 얻은 인기는 오래가지 않는 법이에요.', rom: 'majayo, noryeok eopsi eodeun ingineun oraegaji anneun beobieyo.', vi: 'Đúng vậy, sự nổi tiếng có được mà không nỗ lực thì vốn dĩ không bền lâu.', t: 'copyright' },
  s_inyong: { ko: '다른 사람의 글을 인용할 때는 꼭 출처를 밝혀야 해요.', rom: 'dareun saramui geureul inyonghal ttaeneun kkok chulcheoreul balkyeoya haeyo.', vi: 'Khi trích dẫn bài viết của người khác thì nhất định phải ghi rõ nguồn.', t: 'copyright' },
  s_bulbeop: { ko: '불법 복제 사이트에서 보면 작가에게 정당한 대가가 돌아가지 않아요.', rom: 'bulppeop bokje saiteueseo bomyeon jakgaege jeongdanghan daekkaga doragaji anayo.', vi: 'Xem trên trang web lậu thì tác giả không nhận được sự trả công chính đáng.', t: 'copyright' },

  // ── Mùa mưa và đời sống ──
  jangma: { ko: '장마', rom: 'jangma', vi: 'Mùa mưa dầm (ở Hàn Quốc khoảng cuối tháng 6 đến tháng 7)', t: 'rainyseason', ic: 'i:monsoon' },
  seupgi: { ko: '습기', rom: 'seupgi', vi: 'Hơi ẩm', t: 'rainyseason', ic: 'i:humidity' },
  gompangi: { ko: '곰팡이', rom: 'gompangi', vi: 'Nấm mốc', t: 'rainyseason', ic: 'i:pjmold' },
  jeseupgi: { ko: '제습기', rom: 'jeseupgi', vi: 'Máy hút ẩm', t: 'rainyseason', ic: 'i:dehumid' },
  nungnuk: { ko: '눅눅하다', rom: 'nungnukada', vi: 'Ẩm, ỉu (mất độ khô giòn)', t: 'rainyseason', ic: 'i:pjdamp' },
  jipjunghou: { ko: '집중 호우', rom: 'jipjung hou', vi: 'Mưa lớn tập trung, mưa như trút', t: 'rainyseason', ic: 'i:pjdownpour' },
  chimsu: { ko: '침수', rom: 'chimsu', vi: 'Ngập nước (침수되다 = bị ngập)', t: 'rainyseason', ic: 'i:pjflood' },
  jeotda: { ko: '젖다', rom: 'jeotda', vi: 'Ướt', t: 'rainyseason', ic: 'i:pjwet' },
  hwangi: { ko: '환기', rom: 'hwangi', vi: 'Sự thông gió, mở cửa cho thoáng khí (환기하다, 환기를 시키다)', t: 'rainyseason', ic: 'i:ventilate' },
  s_jangma: { ko: '장마가 시작되면 한 달 가까이 비가 와요.', rom: 'jangmaga sijakttoemyeon han dal gakkai biga wayo.', vi: 'Mùa mưa dầm bắt đầu thì trời mưa gần một tháng.', t: 'rainyseason' },
  s_tonge: { ko: '어제는 천둥이 치는 통에 밤새 잠을 못 잤어요.', rom: 'eojeneun cheondungi chineun tonge bamsae jameul mot jasseoyo.', vi: 'Hôm qua sấm sét ầm ầm nên cả đêm tôi không ngủ được.', t: 'rainyseason' },
  s_tonge2: { ko: '저는 갑자기 비가 쏟아지는 통에 옷이 다 젖었어요.', rom: 'jeoneun gapjagi biga ssodajineun tonge osi da jeojeosseoyo.', vi: 'Mưa đột ngột trút xuống nên quần áo tôi ướt hết.', t: 'rainyseason' },
  s_chigo: { ko: '올해는 장마치고 비가 별로 안 오네요.', rom: 'olhaeneun jangmachigo biga byeollo an oneyo.', vi: 'Năm nay là mùa mưa dầm mà trời chẳng mưa mấy nhỉ.', t: 'rainyseason' },
  s_chigo2: { ko: '와, 50년 된 건물치고 정말 깨끗하네요.', rom: 'wa, osimnyeon doen geonmulchigo jeongmal kkaekkeutaneyo.', vi: 'Ồ, là tòa nhà 50 năm tuổi mà sạch thật đấy.', t: 'rainyseason' },
  s_gompangi: { ko: '습기가 많으면 벽에 곰팡이가 생기기 쉬워요.', rom: 'seupgiga maneumyeon byeoge gompangiga saenggigi swiwoyo.', vi: 'Hơi ẩm nhiều thì tường dễ bị mốc.', t: 'rainyseason' },
  s_hwangi: { ko: '비가 그치면 창문을 열어서 환기를 시키세요.', rom: 'biga geuchimyeon changmuneul yeoreoseo hwangireul sikiseyo.', vi: 'Khi mưa tạnh thì hãy mở cửa sổ cho thoáng khí.', t: 'rainyseason' },

  // ── Học tập suốt đời ──
  pyeongsaenggyoyuk: { ko: '평생 교육', rom: 'pyeongsaeng gyoyuk', vi: 'Giáo dục suốt đời (học ở mọi lứa tuổi)', t: 'lifelong', ic: 'i:lifelongedu' },
  neutkkakki: { ko: '늦깎이', rom: 'neutkkakki', vi: 'Người làm một việc muộn hơn người khác (늦깎이 학생 = người đi học muộn)', t: 'lifelong', ic: 'i:latebloomer' },
  baeum: { ko: '배움', rom: 'baeum', vi: 'Sự học, việc học', t: 'lifelong', ic: 'i:pjlearning' },
  geomjeonggosi: { ko: '검정고시', rom: 'geomjeonggosi', vi: 'Kỳ thi lấy bằng tương đương (cho người không học ở trường)', t: 'lifelong', ic: 'i:qualexam' },
  munhae: { ko: '문해 교육', rom: 'munhae gyoyuk', vi: 'Lớp xóa mù chữ, dạy đọc viết cho người lớn', t: 'lifelong', ic: 'i:literacy' },
  sugang: { ko: '수강하다', rom: 'suganghada', vi: 'Theo học (một khóa, một môn) (수강 신청 = đăng ký môn học)', t: 'lifelong', ic: 'i:pjenroll' },
  jaeneunggibu: { ko: '재능 기부', rom: 'jaeneung gibu', vi: 'Đem tài năng của mình giúp người khác miễn phí', t: 'lifelong', ic: 'i:talentshare' },
  euntoe: { ko: '은퇴', rom: 'euntoe', vi: 'Sự nghỉ hưu (은퇴하다)', t: 'lifelong', ic: 'i:pjretire' },
  dokhak: { ko: '독학', rom: 'dokak', vi: 'Tự học (không có thầy) (독학하다)', t: 'lifelong', ic: 'i:selfstudy' },
  s_neutkkakki: { ko: '나는 일흔 살에 학교 공부를 다시 시작한 늦깎이 학생이에요.', rom: 'naneun ireun sare hakgyo gongbureul dasi sijakan neutkkakki haksaengieyo.', vi: 'Ta là học sinh muộn, 70 tuổi mới bắt đầu học lại chương trình phổ thông.', t: 'lifelong' },
  s_neuni: { ko: '집에서 텔레비전만 보느니 뭐라도 배우는 게 낫다고 생각했어요.', rom: 'jibeseo tellebijeonman boneuni mworado baeuneun ge nattago saenggakaesseoyo.', vi: 'Ta nghĩ thà học cái gì đó còn hơn ở nhà chỉ xem tivi.', t: 'lifelong' },
  s_neuni2: { ko: '혼자 고민하느니 선생님께 바로 물어봐요.', rom: 'honja gominhaneuni seonsaengnimkke baro mureobwayo.', vi: 'Thà hỏi ngay thầy cô còn hơn một mình đau đầu.', t: 'lifelong' },
  s_aenae: { ko: '포기하고 싶을 때도 있었지만 끝까지 해 냈어요.', rom: 'pogihago sipeul ttaedo isseotjjiman kkeutkkaji hae naesseoyo.', vi: 'Cũng có lúc muốn bỏ cuộc nhưng ta đã làm được đến cùng.', t: 'lifelong' },
  s_aenae2: { ko: '할아버지처럼 저도 한국어 공부를 끝까지 해 낼 거예요.', rom: 'harabeojicheoreom jeodo hangugeo gongbureul kkeutkkaji hae nael geoyeyo.', vi: 'Giống như ông, cháu cũng sẽ học tiếng Hàn đến cùng.', t: 'lifelong' },
  s_baeum: { ko: '배움에는 나이가 없다고 하잖아요.', rom: 'baeumeneun naiga eopttago hajanayo.', vi: 'Người ta vẫn nói việc học không phân biệt tuổi tác mà.', t: 'lifelong' },
  s_jaeneung: { ko: '대학생들이 재능 기부로 할머니들에게 한글을 가르쳐 줘요.', rom: 'daehaksaengdeuri jaeneung giburo halmeonideurege hangeureul gareuchyeo jwoyo.', vi: 'Các bạn sinh viên đem khả năng của mình dạy chữ Hangeul miễn phí cho các bà.', t: 'lifelong' },

  // ── Khám phá Paju (biển hiệu, đồ vật) ──
  pj_chulpandosi: { ko: '출판도시', rom: 'chulpandosi', vi: 'Thành phố sách Paju: khu có rất nhiều nhà xuất bản, xưởng in, hiệu sách, ở gần cửa sông Hán', t: 'pajubook' },
  pj_heonchaekbang: { ko: '헌책방', rom: 'heonchaekbang', vi: 'Hiệu sách cũ', t: 'pajubook' },
  pj_bukkape: { ko: '북카페', rom: 'bukkape', vi: 'Quán cà phê sách: vừa uống cà phê vừa đọc sách', t: 'pajubook' },
  pj_inswaeso: { ko: '인쇄소', rom: 'inswaeso', vi: 'Xưởng in', t: 'pajubook' },
  pj_hwalja: { ko: '활자', rom: 'hwalja', vi: 'Con chữ rời để in. Cuốn Jikji in năm 1377 ở thời Goryeo là sách in bằng chữ kim loại cổ nhất còn lại', t: 'pajubook' },
  pj_geurimchaek: { ko: '그림책', rom: 'geurimchaek', vi: 'Sách tranh cho trẻ em', t: 'pajubook' },
  pj_jogaksang: { ko: '조각상', rom: 'jogaksang', vi: 'Tượng điêu khắc', t: 'pajubook' },
  pj_heyri: { ko: '헤이리 마을', rom: 'heiri maeul', vi: 'Làng nghệ thuật Heyri: làng của họa sĩ, nhà văn, có nhiều phòng tranh và bảo tàng nhỏ, ở gần thành phố sách', t: 'pajubook' },
  pj_galdae: { ko: '갈대 습지', rom: 'galdae seupji', vi: 'Đầm lầy lau sậy', t: 'pajubook' },
  pj_murungdeongi: { ko: '물웅덩이', rom: 'murungdeongi', vi: 'Vũng nước (sau cơn mưa)', t: 'pajubook' },
  pj_ubi: { ko: '우비', rom: 'ubi', vi: 'Áo mưa', t: 'pajubook' },
  pj_cheoma: { ko: '처마', rom: 'cheoma', vi: 'Mái hiên (처마 밑 = dưới mái hiên, chỗ trú mưa)', t: 'pajubook' },
  pj_cheonggaeguri: { ko: '청개구리', rom: 'cheonggaeguri', vi: 'Nhái bén (ếch cây xanh). Truyện cổ Hàn Quốc kể chú nhái bén luôn làm ngược lời mẹ, nên trẻ không vâng lời bị gọi là 청개구리', t: 'pajubook' }
});

Object.assign(TOPICS, {
  publishing: {
    npc: 'editoryoo',
    steps: [
      { s: 'npc', ko: '어서 오세요. 이 출판사에서 편집자로 일하는 유하은이에요. 비가 많이 오는데 오시느라 고생하셨죠?', rom: 'eoseo oseyo. i chulpansaeseo pyeonjipjaro ilhaneun yuhaeunieyo. biga mani oneunde osineura gosaenghasyeotjjyo?', vi: 'Mời vào. Tôi là Yoo Haeun, biên tập viên ở nhà xuất bản này. Mưa to thế mà bạn vẫn đến, vất vả rồi nhỉ?' },
      { learn: ['chulpansa', 'pyeonjipja'] },
      { q: 'lp', w: 'chulpansa' },
      { q: 'rp', w: 'pyeonjipja' },
      { s: 'npc', w: 's_chulpan' },
      { r: [['와, 정말 많네요. 편집자는 무슨 일을 해요?', 'wa, jeongmal manneyo. pyeonjipjaneun museun ireul haeyo?', 'Ồ, nhiều thật đấy. Biên tập viên làm những việc gì ạ?'], ['출판사에서 빵을 만들어요?', 'chulpansaeseo ppangeul mandeureoyo?', 'Nhà xuất bản làm bánh mì ạ?', 'Nhà xuất bản làm sách, không làm bánh'], 'aniyo'], ok: [0], h: 'Khen nhiều thật và hỏi biên tập viên làm những việc gì' },
      { learn: ['wongo', 'gyojeong'] },
      { q: 'lp', w: 'wongo' },
      { q: 'rp', w: 'gyojeong' },
      { s: 'npc', ko: '작가가 쓴 원고를 읽고 고칠 부분을 찾아요. 마감 날짜를 지키는 것도 중요해요.', rom: 'jakgaga sseun wongoreul ilkko gochil bubuneul chajayo. magam naljjareul jikineun geotto jungyohaeyo.', vi: 'Tôi đọc bản thảo tác giả viết rồi tìm chỗ cần sửa. Giữ đúng ngày hạn chót cũng quan trọng.' },
      { gram: 'g_aseoya' },
      { s: 'npc', w: 's_aseoya' },
      { s: 'npc', ko: '여러분도 일을 미루다가 아주 늦게 시작한 적이 있어요?', rom: 'yeoreobundo ireul mirudaga aju neutkke sijakan jeogi isseoyo?', vi: 'Bạn cũng từng chần chừ rồi bắt đầu rất muộn chưa?' },
      { r: ['s_aseoya2', ['저도 시험 전날이 되어야서 공부를 시작했어요.', 'jeodo siheom jeonnari doeeoyaseo gongbureul sijakaesseoyo.', '(sai)', 'Mẫu: -아/어서야 → 되어서야'], ['저는 항상 시험 한 달 전에 공부를 다 끝내요.', 'jeoneun hangsang siheom han dal jeone gongbureul da kkeunnaeyo.', 'Tôi luôn học xong hết một tháng trước kỳ thi.', 'Ngược ý: chị ấy hỏi chuyện chần chừ, bắt đầu muộn']], ok: [0], h: 'Nói: bạn cũng mãi đến hôm trước ngày thi mới bắt đầu học' },
      { learn: ['chulgan', 'dokja'] },
      { q: 'lp', w: 'chulgan' },
      { q: 'rp', w: 'dokja' },
      { s: 'npc', ko: '책을 출간하기 전에는 늘 걱정돼요. 독자들이 좋아해 줄까요?', rom: 'chaegeul chulganhagi jeoneneun neul geokjjeongdwaeyo. dokjadeuri joahae julkkayo?', vi: 'Trước khi cho ra sách tôi luôn lo lắng. Độc giả có thích không nhỉ?' },
      { gram: 'g_birotae' },
      { s: 'npc', w: 's_birotae' },
      { s: 'npc', ko: '출판도시를 걸어 보니까 어때요? 뭐가 많이 보였어요?', rom: 'chulpandosireul georeo bonikka eottaeyo? mwoga mani boyeosseoyo?', vi: 'Đi dạo thành phố sách thấy thế nào? Bạn thấy nhiều cái gì?' },
      { r: ['s_birotae2', ['이 도시에는 출판사를 비롯하고 인쇄소와 서점이 많네요.', 'i dosieneun chulpansareul birotago inswaesowa seojeomi manneyo.', '(sai)', 'Mẫu: N을/를 비롯해(서) → 출판사를 비롯해'], ['이 도시에는 출판사를 비롯해 책이 하나도 없네요.', 'i dosieneun chulpansareul birotae chaegi hanado eomneyo.', 'Thành phố này kể cả nhà xuất bản cũng không có cuốn sách nào.', 'Vô lý: thành phố sách mà không có sách']], ok: [0], h: 'Nói: thành phố này có nhiều nhà xuất bản, cùng với xưởng in và hiệu sách' },
      { learn: ['pyoji', 'inswae'] },
      { q: 'lp', w: 'pyoji' },
      { q: 'rp', w: 'inswae' },
      { s: 'npc', w: 's_gyojeong' },
      { s: 'npc', ko: '교정이 끝나면 표지를 정하고 인쇄소에 보내요. 저 앞 인쇄소에서 오늘도 우리 책을 찍고 있어요.', rom: 'gyojeongi kkeunnamyeon pyojireul jeonghago inswaesoe bonaeyo. jeo ap inswaesoeseo oneuldo uri chaegeul jjikko isseoyo.', vi: 'Soát lỗi xong thì chọn bìa rồi gửi sang xưởng in. Hôm nay xưởng in đằng kia cũng đang in sách của chúng tôi.' },
      { learn: ['jeonjachaek'] },
      { q: 'rp', w: 'jeonjachaek' },
      { s: 'npc', w: 's_jeonja' },
      { q: 'build', w: 's_aseoya', tiles: ['작가님', '원고를', '마감', '날', '밤', '12시가', '되어서야', '받았어요.'], extra: ['되어야서'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[출판사 편집자 모집]\n· 하는 일: 원고 읽기, 교정, 작가와 연락\n· 조건: 책 읽기를 좋아하는 사람 (경력 없어도 됨)\n· 근무 시간: 오전 10시 ~ 오후 7시\n· 지원 방법: 이메일로 이력서와 좋아하는 책 소개 글 보내기\n· 마감: 7월 15일', ch: ['Người chưa có kinh nghiệm cũng nộp đơn được', 'Phải nộp hồ sơ trực tiếp ở nhà xuất bản', 'Làm việc từ 7 giờ sáng', 'Công việc chính là in sách'], a: 0, vi: '경력 없어도 됨 = không có kinh nghiệm cũng được; 이메일로 … 보내기 = gửi qua email', pv: '[Tuyển biên tập viên nhà xuất bản] Công việc: đọc bản thảo, soát lỗi, liên lạc với tác giả. Điều kiện: người thích đọc sách (không cần kinh nghiệm). Giờ làm: 10 giờ sáng – 7 giờ tối. Cách nộp: gửi qua email sơ yếu lý lịch và bài giới thiệu cuốn sách mình thích. Hạn: 15/7.' },
      { q: 'mc', ins: 'Nghe: khi nào người nói thấy hạnh phúc nhất?', audio: '저는 어릴 때부터 그림책을 좋아했어요. 대학을 졸업하고 출판사에 들어가서 지금은 그림책을 만드는 편집자로 일하고 있어요. 제가 만든 책을 아이들이 도서관에서 읽고 있는 모습을 보면 정말 행복해요.', ch: ['Khi thấy trẻ em đọc sách mình làm ở thư viện', 'Khi được tăng lương', 'Khi tự vẽ tranh', 'Khi tốt nghiệp đại học'], a: 0, vi: '제가 만든 책을 아이들이 도서관에서 읽고 있는 모습을 보면 정말 행복해요 = thấy trẻ em đọc cuốn sách mình làm ở thư viện thì rất hạnh phúc', pv: 'Từ nhỏ tôi đã thích sách tranh. Tốt nghiệp đại học xong tôi vào nhà xuất bản, giờ làm biên tập viên sách tranh. Mỗi khi thấy trẻ em đọc cuốn sách tôi làm ở thư viện, tôi thấy rất hạnh phúc.' },
      { q: 'type', w: 'chulpansa' },
      { q: 'dict', w: 'wongo' },
      { s: 'npc', ko: '오늘 고마웠어요. 우리 책이 나오면 꼭 읽어 주세요.', rom: 'oneul gomawosseoyo. uri chaegi naomyeon kkok ilgeo juseyo.', vi: 'Hôm nay cảm ơn bạn. Khi sách của chúng tôi ra, nhất định đọc nhé.' },
      { r: [['네, 책이 나오면 제일 먼저 사서 읽을게요!', 'ne, chaegi naomyeon jeil meonjeo saseo ilgeulgeyo!', 'Vâng, sách ra là tôi sẽ mua đọc đầu tiên!'], ['아니요, 저는 책을 먹어요.', 'aniyo, jeoneun chaegeul meogeoyo.', 'Không, tôi ăn sách.', 'Vô lý: sách để đọc'], 'aniyo'], ok: [0], h: 'Hứa khi sách ra sẽ mua đọc đầu tiên' }
    ]
  },
  copyright: {
    npc: 'authorbaek',
    steps: [
      { s: 'npc', ko: '안녕하세요. 저는 웹툰을 그리는 백승민이에요. 비 오는 날에는 작업실에서 그림 그리기 딱 좋아요.', rom: 'annyeonghaseyo. jeoneun weptuneul geurineun baekseungminieyo. bi oneun nareneun jageopsireseo geurim geurigi ttak joayo.', vi: 'Xin chào. Tôi là Baek Seungmin, người vẽ webtoon. Ngày mưa ngồi vẽ trong xưởng thì thật hợp.' },
      { learn: ['jeojakgwon', 'changjangmul'] },
      { q: 'lp', w: 'jeojakgwon' },
      { q: 'rp', w: 'changjangmul' },
      { s: 'npc', w: 's_jeojak' },
      { r: [['그렇군요. 그럼 그림을 마음대로 쓰면 안 되겠네요.', 'geureokunnyo. geureom geurimeul maeumdaero sseumyeon an doegenneyo.', 'Ra vậy. Thế thì không được tùy tiện dùng tranh rồi.'], ['웹툰은 아무나 마음대로 팔아도 돼요?', 'weptuneun amuna maeumdaero parado dwaeyo?', 'Webtoon thì ai cũng tùy ý bán được ạ?', 'Ngược ý: có bản quyền nên không được tùy ý bán'], 'aniyo'], ok: [0], h: 'Nói: vậy thì không được tùy tiện dùng tranh' },
      { learn: ['pyojeol', 'heorak'] },
      { q: 'lp', w: 'pyojeol' },
      { q: 'rp', w: 'heorak' },
      { s: 'npc', ko: '얼마 전에 어떤 사람이 제 그림을 허락 없이 가져가서 자기 그림이라고 올렸어요. 이건 분명한 표절이에요.', rom: 'eolma jeone eotteon sarami je geurimeul heorak eopsi gajyeogaseo jagi geurimirago ollyeosseoyo. igeon bunmyeonghan pyojeorieyo.', vi: 'Cách đây không lâu có người lấy tranh của tôi mà không xin phép rồi đăng lên bảo là tranh của mình. Đây rõ ràng là đạo văn.' },
      { gram: 'g_tonghae' },
      { s: 'npc', w: 's_tonghae' },
      { s: 'npc', ko: '한국 웹툰은 외국에서도 인기가 많아요. 여러분은 한국 문화를 어떻게 알게 됐어요?', rom: 'hanguk weptuneun oegugeseodo ingiga manayo. yeoreobuneun hanguk munhwareul eotteoke alge dwaesseoyo?', vi: 'Webtoon Hàn Quốc được ưa chuộng cả ở nước ngoài. Bạn biết đến văn hóa Hàn Quốc bằng cách nào?' },
      { r: ['s_tonghae2', ['저는 웹툰을 통하고 한국 문화를 많이 배웠어요.', 'jeoneun weptuneul tonghago hanguk munhwareul mani baewosseoyo.', '(sai)', 'Mẫu: N을/를 통해(서) → 웹툰을 통해'], ['저는 웹툰을 통해 한국 문화를 하나도 몰라요.', 'jeoneun weptuneul tonghae hanguk munhwareul hanado mollayo.', 'Qua webtoon tôi chẳng biết gì về văn hóa Hàn.', 'Lạc ý: câu hỏi là bạn biết đến văn hóa Hàn bằng cách nào']], ok: [0], h: 'Nói: bạn đã học được nhiều về văn hóa Hàn Quốc qua webtoon' },
      { learn: ['inyong', 'chimhae'] },
      { q: 'lp', w: 'inyong' },
      { q: 'rp', w: 'chimhae' },
      { s: 'npc', w: 's_inyong' },
      { s: 'npc', ko: '출처를 안 밝히고 남의 글이나 그림을 쓰면 저작권을 침해하는 거예요.', rom: 'chulcheoreul an balkigo namui geurina geurimeul sseumyeon jeojakgwoneul chimhaehaneun geoyeyo.', vi: 'Không ghi nguồn mà dùng bài viết hay tranh của người khác là xâm phạm bản quyền.' },
      { gram: 'g_beop' },
      { s: 'npc', w: 's_beop' },
      { s: 'npc', ko: '그 사람은 결국 사과했어요. 그런데 표절로 유명해지면 오래갈 수 있을까요?', rom: 'geu sarameun gyeolguk sagwahaesseoyo. geureonde pyojeollo yumyeonghaejimyeon oraegal su isseulkkayo?', vi: 'Cuối cùng người đó đã xin lỗi. Nhưng nổi tiếng nhờ đạo văn thì liệu có bền lâu?' },
      { r: ['s_beop2', ['맞아요, 노력 없이 얻은 인기는 오래가지 않은 법이에요.', 'majayo, noryeok eopsi eodeun ingineun oraegaji aneun beobieyo.', '(sai)', 'Mẫu: động từ + 는 법이다 → 않는 법이에요'], ['맞아요, 노력 없이 얻은 인기는 영원히 가는 법이에요.', 'majayo, noryeok eopsi eodeun ingineun yeongwonhi ganeun beobieyo.', 'Đúng vậy, sự nổi tiếng có được mà không nỗ lực thì vốn dĩ kéo dài mãi.', 'Ngược ý: nói "đúng vậy" nhưng lại bảo kéo dài mãi']], ok: [0], h: 'Đồng ý: nổi tiếng mà không nhờ nỗ lực thì vốn dĩ không bền lâu' },
      { learn: ['bulbeopbokje', 'wonjak'] },
      { q: 'lp', w: 'bulbeopbokje' },
      { q: 'rp', w: 'wonjak' },
      { s: 'npc', ko: '제 웹툰이 원작인 드라마도 곧 나와요. 그런데 불법 복제 사이트 때문에 걱정이에요.', rom: 'je weptuni wonjagin deuramado got nawayo. geureonde bulppeop bokje saiteu ttaemune geokjjeongieyo.', vi: 'Sắp có phim truyền hình làm từ webtoon của tôi. Nhưng tôi lo vì các trang web lậu.' },
      { learn: ['daega'] },
      { q: 'rp', w: 'daega' },
      { s: 'npc', w: 's_bulbeop' },
      { q: 'build', w: 's_beop', tiles: ['남의', '그림을', '몰래', '베끼면', '결국', '들키는', '법이에요.'], extra: ['들킨'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[작가 지망생을 위한 저작권 특강]\n· 일시: 7월 20일(토) 오후 2시\n· 장소: 출판도시 북카페 2층\n· 내용: 바르게 인용하는 방법, 표절을 피하는 방법\n· 참가비: 무료 (선착순 30명)\n· 비가 와도 특강은 그대로 진행합니다.', ch: ['Bài giảng vẫn diễn ra dù trời mưa', 'Phải trả phí tham gia', 'Diễn ra ở tầng 1 quán cà phê sách', 'Không giới hạn số người'], a: 0, vi: '비가 와도 특강은 그대로 진행합니다 = trời mưa bài giảng vẫn diễn ra như cũ; 선착순 30명 = 30 người đến trước', pv: '[Bài giảng đặc biệt về bản quyền cho người muốn làm tác giả] Thời gian: 2 giờ chiều thứ Bảy 20/7. Địa điểm: tầng 2 quán cà phê sách trong thành phố sách. Nội dung: cách trích dẫn đúng, cách tránh đạo văn. Phí: miễn phí (30 người đến trước). Trời mưa bài giảng vẫn diễn ra như cũ.' },
      { q: 'mc', ins: 'Nghe: bây giờ người nói làm gì khi dùng bài của người khác?', audio: '저는 대학교 과제를 할 때 인터넷 글을 그대로 복사해서 냈다가 교수님께 혼난 적이 있어요. 그 뒤로는 다른 사람의 글을 쓸 때 반드시 인용 표시를 하고 출처를 적어요. 처음에는 귀찮았지만 지금은 당연한 일이라고 생각해요.', ch: ['Đánh dấu trích dẫn và ghi nguồn', 'Chép nguyên văn', 'Không dùng Internet nữa', 'Nhờ giáo sư viết hộ'], a: 0, vi: '반드시 인용 표시를 하고 출처를 적어요 = nhất định đánh dấu trích dẫn và ghi nguồn', pv: 'Hồi làm bài tập đại học, tôi từng chép nguyên bài trên mạng nộp lên rồi bị giáo sư mắng. Từ đó, khi dùng bài của người khác tôi nhất định đánh dấu trích dẫn và ghi nguồn. Lúc đầu thấy phiền nhưng giờ tôi nghĩ đó là chuyện đương nhiên.' },
      { q: 'type', w: 'pyojeol' },
      { q: 'dict', w: 'jeojakgwon' },
      { s: 'npc', ko: '앞으로 웹툰은 꼭 정식 사이트에서 봐 줄 거죠?', rom: 'apeuro weptuneun kkok jeongsik saiteueseo bwa jul geojyo?', vi: 'Từ nay bạn sẽ xem webtoon ở trang chính thức chứ?' },
      { r: [['그럼요! 작가님 웹툰도 정식 사이트에서 볼게요.', 'geureomyo! jakganim weptundo jeongsik saiteueseo bolgeyo.', 'Tất nhiên rồi! Tôi sẽ xem cả webtoon của anh ở trang chính thức.'], ['아니요, 공짜니까 불법 사이트에서 볼래요.', 'aniyo, gongjjanikka bulppeop saiteueseo bollaeyo.', 'Không, miễn phí nên tôi sẽ xem ở trang lậu.', 'Trái ý cả bài: xem lậu làm tác giả thiệt'], 'aniyo'], ok: [0], h: 'Hứa sẽ xem webtoon ở trang chính thức' }
    ]
  },
  rainyseason: {
    npc: 'bookcafeshin',
    steps: [
      { s: 'npc', ko: '어서 오세요. 비 많이 맞았죠? 여기 수건 쓰세요. 저는 이 북카페 사장 신다은이에요.', rom: 'eoseo oseyo. bi mani majatjjyo? yeogi sugeon sseuseyo. jeoneun i bukkape sajang sindaeunieyo.', vi: 'Mời vào. Bạn bị mưa ướt nhiều phải không? Khăn đây, dùng đi. Tôi là Shin Daeun, chủ quán cà phê sách này.' },
      { learn: ['jangma', 'jipjunghou'] },
      { q: 'lp', w: 'jangma' },
      { q: 'rp', w: 'jipjunghou' },
      { s: 'npc', w: 's_jangma' },
      { s: 'npc', ko: '특히 요즘처럼 집중 호우가 내리면 우산을 써도 소용이 없어요.', rom: 'teuki yojeumcheoreom jipjung houga naerimyeon usaneul sseodo soyongi eopseoyo.', vi: 'Nhất là khi mưa như trút như dạo này thì có che ô cũng vô ích.' },
      { r: [['맞아요. 저도 신발이 다 젖었어요.', 'majayo. jeodo sinbari da jeojeosseoyo.', 'Đúng vậy. Giày tôi cũng ướt hết.'], ['그럼 선글라스를 써야겠네요.', 'geureom seongeullaseureul sseoyagenneyo.', 'Vậy phải đeo kính râm thôi.', 'Lạc đề: trời mưa cần ô, áo mưa'], 'aniyo'], ok: [0], h: 'Đồng ý và nói giày bạn cũng ướt hết' },
      { learn: ['seupgi', 'nungnuk'] },
      { q: 'lp', w: 'seupgi' },
      { q: 'rp', w: 'nungnuk' },
      { s: 'npc', ko: '장마철에는 습기 때문에 책이 금방 눅눅해져요. 그래서 책방 주인들한테는 제일 힘든 계절이에요.', rom: 'jangmacheoreneun seupgi ttaemune chaegi geumbang nungnukaejyeoyo. geuraeseo chaekppang juindeulhanteneun jeil himdeun gyejeorieyo.', vi: 'Mùa mưa dầm sách nhanh bị ẩm vì hơi ẩm. Nên với chủ hiệu sách đây là mùa vất vả nhất.' },
      { gram: 'g_tonge' },
      { s: 'npc', w: 's_tonge' },
      { s: 'npc', ko: '여러분은 오늘 여기 오는 길에 괜찮았어요?', rom: 'yeoreobuneun oneul yeogi oneun gire gwaenchanasseoyo?', vi: 'Hôm nay trên đường đến đây bạn có ổn không?' },
      { r: ['s_tonge2', ['저는 갑자기 비가 쏟아진 통에 옷이 다 젖었어요.', 'jeoneun gapjagi biga ssodajin tonge osi da jeojeosseoyo.', '(sai)', 'Mẫu: động từ + 는 통에 → 쏟아지는 통에'], ['저는 갑자기 날씨가 맑아지는 통에 옷이 다 젖었어요.', 'jeoneun gapjagi nalssiga malgajineun tonge osi da jeojeosseoyo.', 'Trời đột nhiên hửng nắng nên quần áo tôi ướt hết.', 'Vô lý: trời nắng thì không làm ướt quần áo']], ok: [0], h: 'Nói: mưa đột ngột trút xuống nên quần áo bạn ướt hết' },
      { learn: ['gompangi', 'jeseupgi'] },
      { q: 'lp', w: 'gompangi' },
      { q: 'rp', w: 'jeseupgi' },
      { s: 'npc', w: 's_gompangi' },
      { s: 'npc', ko: '그래서 가게에 제습기를 세 대나 켜 놓았어요. 그래도 습도가 80퍼센트가 넘어요.', rom: 'geuraeseo gagee jeseupgireul se daena kyeo noasseoyo. geuraedo seupttoga palsip peosenteuga neomeoyo.', vi: 'Vì vậy tôi bật sẵn tới ba cái máy hút ẩm trong quán. Vậy mà độ ẩm vẫn trên 80 phần trăm.' },
      { gram: 'g_chigo' },
      { s: 'npc', w: 's_chigo' },
      { s: 'npc', ko: '이 건물은 지은 지 50년이 넘었어요. 안을 보니까 어때요?', rom: 'i geonmureun jieun ji osimnyeoni neomeosseoyo. aneul bonikka eottaeyo?', vi: 'Tòa nhà này xây đã hơn 50 năm. Nhìn bên trong bạn thấy thế nào?' },
      { r: ['s_chigo2', ['와, 50년 된 건물이치고 정말 깨끗하네요.', 'wa, osimnyeon doen geonmurichigo jeongmal kkaekkeutaneyo.', '(sai)', 'Mẫu: N치고 gắn thẳng vào danh từ → 건물치고'], ['와, 50년 된 건물치고 정말 오래돼 보이네요.', 'wa, osimnyeon doen geonmulchigo jeongmal oraedwae boineyo.', 'Ồ, là tòa nhà 50 năm mà trông cũ thật.', 'Sai cách dùng: N치고 đi với điều trái mong đợi, nhà 50 năm trông cũ là bình thường']], ok: [0], h: 'Khen: là tòa nhà 50 năm tuổi mà sạch thật' },
      { learn: ['chimsu', 'jeotda'] },
      { q: 'lp', w: 'chimsu' },
      { q: 'rp', w: 'jeotda' },
      { s: 'npc', ko: '작년에는 집중 호우로 지하 창고가 침수돼서 책이 다 젖었어요. 정말 속상했어요.', rom: 'jangnyeoneneun jipjung houro jiha changgoga chimsudwaeseo chaegi da jeojeosseoyo. jeongmal sokssanghaesseoyo.', vi: 'Năm ngoái vì mưa lớn mà kho dưới tầng hầm bị ngập, sách ướt hết. Buồn lắm.' },
      { learn: ['hwangi'] },
      { q: 'rp', w: 'hwangi' },
      { s: 'npc', w: 's_hwangi' },
      { q: 'build', w: 's_tonge', tiles: ['어제는', '천둥이', '치는', '통에', '밤새', '잠을', '못', '잤어요.'], extra: ['친'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[장마철 집중 호우 대비 안내]\n· 비가 많이 올 때는 지하 주차장에 차를 세우지 마세요.\n· 물에 잠긴 도로는 걸어서도 건너지 마세요.\n· 창문은 닫고, 비가 그친 뒤에 환기하세요.\n· 침수 피해가 생기면 주민센터로 연락하세요.', ch: ['Mưa tạnh rồi mới mở cửa cho thoáng', 'Nên đỗ xe ở bãi tầng hầm khi mưa to', 'Đường ngập thì đi bộ qua được', 'Bị ngập thì gọi cho cửa hàng tiện lợi'], a: 0, vi: '비가 그친 뒤에 환기하세요 = sau khi mưa tạnh hãy mở cửa cho thoáng; 물에 잠긴 도로는 걸어서도 건너지 마세요 = đường bị ngập thì đi bộ cũng đừng qua', pv: '[Hướng dẫn phòng mưa lớn mùa mưa dầm] Khi mưa to đừng đỗ xe ở bãi đỗ tầng hầm. Đường ngập nước thì đi bộ cũng đừng băng qua. Đóng cửa sổ, sau khi mưa tạnh hãy mở cho thoáng khí. Nếu bị thiệt hại do ngập, hãy liên lạc trung tâm phường.' },
      { q: 'mc', ins: 'Nghe: người nói làm gì để quần áo không bị mùi?', audio: '장마철이 되면 빨래가 잘 안 말라서 고민이에요. 그래서 저는 빨래를 할 때 제습기를 같이 틀어요. 그리고 옷장 안에 신문지를 넣어 두면 습기가 줄어서 옷에서 냄새가 나지 않아요.', ch: ['Để giấy báo trong tủ quần áo', 'Phơi quần áo dưới mưa', 'Không giặt quần áo', 'Mua quần áo mới'], a: 0, vi: '옷장 안에 신문지를 넣어 두면 습기가 줄어서 = để sẵn giấy báo trong tủ thì hơi ẩm giảm', pv: 'Đến mùa mưa dầm quần áo giặt không khô nên tôi rất khổ. Vì vậy khi giặt tôi bật cả máy hút ẩm. Ngoài ra để sẵn giấy báo trong tủ quần áo thì hơi ẩm giảm nên quần áo không bị mùi.' },
      { q: 'type', w: 'jangma' },
      { q: 'dict', w: 'seupgi' },
      { s: 'npc', ko: '비가 그칠 때까지 여기서 책 읽다 가세요. 따뜻한 차도 한 잔 드릴게요.', rom: 'biga geuchil ttaekkaji yeogiseo chaek iktta gaseyo. ttatteutan chado han jan deurilgeyo.', vi: 'Bạn cứ ngồi đây đọc sách đến khi mưa tạnh rồi hãy đi. Tôi mời bạn một tách trà nóng.' },
      { r: [['감사합니다. 빗소리를 들으면서 책을 읽으니까 정말 좋네요.', 'gamsahamnida. bitssorireul deureumyeonseo chaegeul ilgeunikka jeongmal jonneyo.', 'Cảm ơn chị. Vừa nghe tiếng mưa vừa đọc sách thật dễ chịu.'], ['괜찮아요, 저는 비를 맞으면서 책을 읽을게요.', 'gwaenchanayo, jeoneun bireul majeumyeonseo chaegeul ilgeulgeyo.', 'Không sao, tôi sẽ vừa dầm mưa vừa đọc sách.', 'Vô lý: sách sẽ ướt hết'], 'aniyo'], ok: [0], h: 'Cảm ơn và nói vừa nghe tiếng mưa vừa đọc sách thật dễ chịu' }
    ]
  },
  lifelong: {
    npc: 'latebloomer',
    steps: [
      { s: 'npc', ko: '안녕하세요. 나는 최영수예요. 이 헌책방에 교과서를 사러 자주 와요.', rom: 'annyeonghaseyo. naneun choeyeongsuyeyo. i heonchaekbange gyogwaseoreul sareo jaju wayo.', vi: 'Chào cháu. Ta là Choi Youngsoo. Ta hay đến hiệu sách cũ này mua sách giáo khoa.' },
      { learn: ['neutkkakki', 'euntoe'] },
      { q: 'lp', w: 'neutkkakki' },
      { q: 'rp', w: 'euntoe' },
      { s: 'npc', w: 's_neutkkakki' },
      { r: [['와, 정말 멋지세요! 무슨 공부를 하세요?', 'wa, jeongmal meotjjiseyo! museun gongbureul haseyo?', 'Ồ, ông thật tuyệt! Ông đang học gì ạ?'], ['할아버지는 몇 학년 선생님이세요?', 'harabeojineun myeot hangnyeon seonsaengnimiseyo?', 'Ông là thầy giáo lớp mấy ạ?', 'Ông là học sinh, không phải thầy giáo'], 'aniyo'], ok: [0], h: 'Khen ông và hỏi ông đang học gì' },
      { learn: ['geomjeonggosi', 'munhae'] },
      { q: 'lp', w: 'geomjeonggosi' },
      { q: 'rp', w: 'munhae' },
      { s: 'npc', ko: '어릴 때 집이 가난해서 학교를 못 다녔어요. 은퇴하고 나서 문해 교육으로 한글을 배우고, 지금은 고등학교 검정고시를 준비하고 있어요.', rom: 'eoril ttae jibi gananhaeseo hakgyoreul mot danyeosseoyo. euntoehago naseo munhae gyoyugeuro hangeureul baeugo, jigeumeun godeunghakgyo geomjeonggosireul junbihago isseoyo.', vi: 'Hồi nhỏ nhà nghèo nên ta không được đi học. Nghỉ hưu rồi ta học chữ Hangeul ở lớp xóa mù chữ, giờ đang ôn thi lấy bằng tương đương trung học phổ thông.' },
      { gram: 'g_neuni' },
      { s: 'npc', w: 's_neuni' },
      { s: 'npc', ko: '젊은이는 공부하다가 모르는 게 있으면 어떻게 해요?', rom: 'jeolmeunineun gongbuhadaga moreuneun ge isseumyeon eotteoke haeyo?', vi: 'Cháu học mà có chỗ không hiểu thì làm thế nào?' },
      { r: ['s_neuni2', ['혼자 고민하는니 선생님께 바로 물어봐요.', 'honja gominhaneunni seonsaengnimkke baro mureobwayo.', '(sai)', 'Mẫu: -느니 gắn vào gốc → 고민하느니'], ['혼자 고민하느니 그냥 계속 모르는 채로 둬요.', 'honja gominhaneuni geunyang gyesok moreuneun chaero dwoyo.', 'Thà cứ để không hiểu như thế còn hơn một mình đau đầu.', 'Sai cách dùng: vế sau của -느니 phải là cách tốt hơn']], ok: [0], h: 'Nói: thà hỏi ngay thầy cô còn hơn một mình đau đầu' },
      { learn: ['baeum', 'pyeongsaenggyoyuk'] },
      { q: 'lp', w: 'baeum' },
      { q: 'rp', w: 'pyeongsaenggyoyuk' },
      { s: 'npc', w: 's_baeum' },
      { s: 'npc', ko: '요즘은 도서관이나 주민센터에 평생 교육 강좌가 많아서 누구나 배울 수 있어요.', rom: 'yojeumeun doseogwanina jumin senteoe pyeongsaeng gyoyuk gangjwaga manaseo nuguna baeul su isseoyo.', vi: 'Dạo này thư viện hay trung tâm phường có nhiều lớp giáo dục suốt đời nên ai cũng học được.' },
      { gram: 'g_aenaeda' },
      { s: 'npc', w: 's_aenae' },
      { s: 'npc', ko: '젊은이도 한국어 공부가 힘들 때가 있지요? 그래도 계속할 거예요?', rom: 'jeolmeunido hangugeo gongbuga himdeul ttaega itjjiyo? geuraedo gyesokal geoyeyo?', vi: 'Cháu học tiếng Hàn chắc cũng có lúc vất vả nhỉ? Dù vậy cháu vẫn sẽ tiếp tục chứ?' },
      { r: ['s_aenae2', ['할아버지처럼 저도 한국어 공부를 끝까지 해고 낼 거예요.', 'harabeojicheoreom jeodo hangugeo gongbureul kkeutkkaji haego nael geoyeyo.', '(sai)', 'Mẫu: -아/어 내다 → 해 내다'], ['할아버지처럼 저도 한국어 공부를 내일 포기해 낼 거예요.', 'harabeojicheoreom jeodo hangugeo gongbureul naeil pogihae nael geoyeyo.', 'Giống ông, mai cháu sẽ bỏ cuộc học tiếng Hàn.', 'Sai cách dùng: -아/어 내다 là vượt khó làm xong, không dùng với bỏ cuộc']], ok: [0], h: 'Nói: giống ông, bạn cũng sẽ học tiếng Hàn đến cùng' },
      { learn: ['sugang', 'dokhak'] },
      { q: 'lp', w: 'sugang' },
      { q: 'rp', w: 'dokhak' },
      { s: 'npc', ko: '처음에는 혼자 독학했는데 너무 어려웠어요. 그래서 지금은 주말마다 수학 강의를 수강하고 있어요.', rom: 'cheoeumeneun honja dokakaenneunde neomu eoryeowosseoyo. geuraeseo jigeumeun jumalmada suhak gangeuireul suganghago isseoyo.', vi: 'Lúc đầu ta tự học một mình nhưng khó quá. Nên giờ cuối tuần nào ta cũng theo học lớp toán.' },
      { learn: ['jaeneunggibu'] },
      { q: 'rp', w: 'jaeneunggibu' },
      { s: 'npc', w: 's_jaeneung' },
      { q: 'build', w: 's_neuni', tiles: ['집에서', '텔레비전만', '보느니', '뭐라도', '배우는', '게', '낫다고', '생각했어요.'], extra: ['보는니'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[주민센터 평생 교육 강좌 안내 (가을 학기)]\n· 한글 교실: 월, 수 오전 10시 (문해 교육)\n· 스마트폰 쉽게 쓰기: 화 오후 2시\n· 검정고시 수학: 토 오전 9시\n· 대상: 우리 동 주민 누구나 / 수강료 무료 (교재비 따로)\n· 신청: 8월 20일부터 주민센터 방문', ch: ['Học phí miễn phí nhưng tiền giáo trình trả riêng', 'Lớp chữ Hangeul học vào thứ Bảy', 'Chỉ người cao tuổi mới được học', 'Đăng ký qua điện thoại'], a: 0, vi: '수강료 무료 (교재비 따로) = học phí miễn phí (tiền giáo trình riêng)', pv: '[Hướng dẫn các lớp giáo dục suốt đời ở trung tâm phường (học kỳ thu)] Lớp chữ Hangeul: thứ Hai, thứ Tư 10 giờ sáng (lớp xóa mù chữ). Dùng điện thoại thông minh dễ dàng: thứ Ba 2 giờ chiều. Toán ôn thi bằng tương đương: thứ Bảy 9 giờ sáng. Đối tượng: mọi cư dân trong phường / học phí miễn phí (tiền giáo trình riêng). Đăng ký: từ 20/8, đến trực tiếp trung tâm phường.' },
      { q: 'mc', ins: 'Nghe: vì sao mẹ người nói học tiếng Anh?', audio: '우리 어머니는 예순다섯 살에 처음 영어를 배우기 시작하셨어요. 손녀와 영어로 이야기하고 싶으셨대요. 매일 아침 한 시간씩 공부하시더니 지금은 간단한 영어 그림책을 손녀에게 읽어 주세요.', ch: ['Vì muốn nói chuyện bằng tiếng Anh với cháu gái', 'Vì phải đi làm ở nước ngoài', 'Vì muốn thi đại học', 'Vì bác sĩ khuyên'], a: 0, vi: '손녀와 영어로 이야기하고 싶으셨대요 = nghe nói bà muốn nói chuyện bằng tiếng Anh với cháu gái', pv: 'Mẹ tôi 65 tuổi mới bắt đầu học tiếng Anh. Nghe nói bà muốn nói chuyện bằng tiếng Anh với cháu gái. Sáng nào bà cũng học một tiếng, giờ bà đã đọc được sách tranh tiếng Anh đơn giản cho cháu nghe.' },
      { q: 'type', w: 'baeum' },
      { q: 'dict', w: 'neutkkakki' },
      { s: 'npc', ko: '젊은이를 만나니 나도 힘이 나네요. 우리 같이 열심히 해 봐요.', rom: 'jeolmeunireul mannani nado himi naneyo. uri gachi yeolsimhi hae bwayo.', vi: 'Gặp cháu ta cũng thấy có thêm sức. Chúng ta cùng cố gắng nhé.' },
      { r: [['네, 할아버지! 검정고시 꼭 합격하실 거예요. 응원할게요!', 'ne, harabeoji! geomjeonggosi kkok hapkkyeokasil geoyeyo. eungwonhalgeyo!', 'Vâng, ông ơi! Ông nhất định sẽ đỗ kỳ thi. Cháu sẽ cổ vũ ông!'], ['할아버지는 나이가 많아서 공부하면 안 돼요.', 'harabeojineun naiga manaseo gongbuhamyeon an dwaeyo.', 'Ông nhiều tuổi rồi nên không được học.', 'Trái ý cả bài: việc học không phân biệt tuổi'], 'aniyo'], ok: [0], h: 'Chúc ông đỗ kỳ thi và nói sẽ cổ vũ ông' }
    ]
  }
});

Object.assign(GRAMMAR, {
  g_aseoya: {
    r: 'paju', title: '-아/어서야', mean: 'mãi đến … mới (muộn hơn mong đợi)',
    rows: [['마감 날 밤 12시가 되어서야 원고를 받았어요', 'magam nal bam yeoldusiga doeeoseoya wongoreul badasseoyo', 'Mãi đến 12 giờ đêm hôm hạn chót mới nhận được bản thảo'], ['시험 전날이 되어서야 공부를 시작했어요', 'siheom jeonnari doeeoseoya gongbureul sijakaesseoyo', 'Mãi đến hôm trước ngày thi mới bắt đầu học'], ['집에 와서야 우산을 두고 온 걸 알았어요', 'jibe waseoya usaneul dugo on geol arasseoyo', 'Về đến nhà mới biết mình để quên ô'], ['밤 11시가 넘어서야 비가 그쳤어요', 'bam yeolhansiga neomeoseoya biga geuchyeosseoyo', 'Quá 11 giờ đêm mưa mới tạnh'], ['부모가 되어서야 부모님 마음을 알게 됐어요', 'buboga doeeoseoya bumonim maeumeul alge dwaesseoyo', 'Đến khi làm cha mẹ mới hiểu lòng cha mẹ']],
    text: 'Nói một việc chỉ xảy ra sau một thời điểm hay điều kiện muộn hơn mong đợi, như tiếng Việt "mãi đến … mới". Gắn -아/어서야 vào gốc động từ: 되다 → 되어서야 (돼서야), 오다 → 와서야, 넘다 → 넘어서야. Hay đi với mốc thời gian: N이/가 되어서야. Cũng nói -고 나서야 (그치고 나서야). Vế sau thường ở quá khứ, kể việc cuối cùng cũng xảy ra. Khác -아/어서 (vì, rồi): 야 nhấn mạnh "mãi đến lúc đó".',
    drill: [
      { ins: 'Chọn từ đúng', ko: '회의가 길어져서 밤 10시가 (  ) 집에 왔어요.', ch: ['넘어서야', '넘느니', '넘는 통에', '넘는 법이에요'], a: 0, vi: 'Mãi đến quá 10 giờ đêm mới về → 넘어서야', pv: 'Cuộc họp kéo dài nên (  ) 10 giờ đêm tôi mới về nhà.', chv: ['mãi đến quá', 'thà quá còn hơn', 'vì quá (rối ren)', 'vốn dĩ quá'] },
      { ins: '“Mãi đến khi mưa tạnh tôi mới ra ngoài” nói thế nào?', ch: ['비가 그치고 나서야 밖에 나갔어요.', '비가 그쳐야서 밖에 나갔어요.', '비가 그치고 나서야 밖에 안 나갔어요.', '비가 그치느니 밖에 나갔어요.'], a: 0, vi: '-고 나서야 / -아/어서야 = mãi đến … mới', chv: ['Mãi đến khi mưa tạnh tôi mới ra ngoài.', 'sai: phải là 그쳐서야', 'Mãi đến khi mưa tạnh tôi mới không ra ngoài (vô lý)', 'sai: -느니 là "thà"'] }
    ]
  },
  g_birotae: {
    r: 'paju', title: 'N을/를 비롯해(서)', mean: 'kể cả, đứng đầu là (nêu ví dụ tiêu biểu rồi kể thêm)',
    rows: [['소설을 비롯해 그림책, 요리책까지 만들어요', 'soseoreul birotae geurimchaek, yorichaekkkaji mandeureoyo', 'Làm đủ loại, từ tiểu thuyết đến sách tranh, sách nấu ăn'], ['출판사를 비롯해 인쇄소와 서점이 많아요', 'chulpansareul birotae inswaesowa seojeomi manayo', 'Có nhiều nhà xuất bản, cùng với xưởng in và hiệu sách'], ['사장님을 비롯해서 모든 직원이 모였어요', 'sajangnimeul birotaeseo modeun jigwoni moyeosseoyo', 'Từ giám đốc đến toàn bộ nhân viên đều tập trung'], ['서울을 비롯한 큰 도시에 비가 많이 왔어요', 'seoureul birotan keun dosie biga mani wasseoyo', 'Các thành phố lớn, đứng đầu là Seoul, mưa nhiều'], ['김치를 비롯한 한국 음식이 인기가 많아요', 'gimchireul birotan hanguk eumsigi ingiga manayo', 'Món ăn Hàn Quốc, tiêu biểu là kimchi, rất được ưa chuộng']],
    text: 'Nêu một ví dụ tiêu biểu đứng đầu rồi kể thêm những cái khác cùng loại. Gắn 을/를 비롯해(서) sau danh từ: 소설을 비롯해, 사장님을 비롯해서; trước danh từ dùng 을/를 비롯한 N: 서울을 비롯한 큰 도시. Hay đi với 등, 까지, 모든. Đọc là [비로태]. Văn viết và tin tức hay dùng.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '이번 축제에는 유명한 작가들을 (  ) 많은 독자들이 왔어요.', ch: ['비롯해', '통해', '치고', '되어서야'], a: 0, vi: 'Đứng đầu là các tác giả nổi tiếng, cùng nhiều độc giả → 비롯해', pv: 'Lễ hội lần này có nhiều độc giả đến, (  ) các tác giả nổi tiếng.', chv: ['kể cả, đứng đầu là', 'thông qua', 'đã là … mà', 'mãi đến … mới'] },
      { ins: '“Nhiều nước, tiêu biểu là Việt Nam, yêu thích webtoon” nói thế nào?', ch: ['베트남을 비롯한 여러 나라에서 웹툰을 좋아해요.', '베트남을 비롯해 한 여러 나라에서 웹툰을 좋아해요.', '베트남이 비롯한 여러 나라에서 웹툰을 좋아해요.', '베트남을 비롯한 여러 나라에서 웹툰을 싫어해요.'], a: 0, vi: 'Trước danh từ: N을/를 비롯한 N', chv: ['Nhiều nước, tiêu biểu là Việt Nam, yêu thích webtoon.', 'sai: thừa 해', 'sai: phải là 을/를', '… ghét webtoon (sai ý)'] }
    ]
  },
  g_tonghae: {
    r: 'paju', title: 'N을/를 통해(서)', mean: 'thông qua, nhờ (phương tiện, người trung gian, trải nghiệm)',
    rows: [['독자들이 휴대폰을 통해 웹툰을 봐요', 'dokjadeuri hyudaeponeul tonghae weptuneul bwayo', 'Độc giả xem webtoon qua điện thoại'], ['웹툰을 통해 한국 문화를 배웠어요', 'weptuneul tonghae hanguk munhwareul baewosseoyo', 'Tôi học văn hóa Hàn Quốc qua webtoon'], ['친구를 통해서 그 소식을 들었어요', 'chingureul tonghaeseo geu sosigeul deureosseoyo', 'Tôi nghe tin đó qua bạn bè'], ['이번 실수를 통해 많은 것을 배웠어요', 'ibeon silsureul tonghae maneun geoseul baewosseoyo', 'Qua lần sai sót này tôi học được nhiều điều'], ['인터넷을 통한 불법 복제가 문제예요', 'inteoneseul tonghan bulppeop bokjega munjeyeyo', 'Sao chép trái phép qua Internet là vấn đề']],
    text: 'Nói phương tiện, con đường, người trung gian hay trải nghiệm giúp đạt được điều gì. Gắn 을/를 통해(서) sau danh từ: 휴대폰을 통해, 친구를 통해서, 실수를 통해; trước danh từ dùng 을/를 통한 N: 인터넷을 통한 판매. Trang trọng hơn N(으)로.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '저는 라디오 방송을 (  ) 그 작가를 처음 알게 됐어요.', ch: ['통해서', '비롯해서', '치고', '되어서야'], a: 0, vi: 'Biết đến qua chương trình radio → 통해서', pv: 'Tôi biết đến tác giả đó lần đầu (  ) chương trình radio.', chv: ['qua', 'kể cả', 'đã là … mà', 'mãi đến … mới'] },
      { ins: '“Qua việc đọc sách, tôi học được nhiều từ mới” nói thế nào?', ch: ['독서를 통해 새로운 단어를 많이 배웠어요.', '독서가 통해 새로운 단어를 많이 배웠어요.', '독서를 통하고 새로운 단어를 많이 배웠어요.', '독서를 통해 새로운 단어를 하나도 몰라요.'], a: 0, vi: 'N을/를 통해 + động từ', chv: ['Qua việc đọc sách, tôi học được nhiều từ mới.', 'sai: phải là 을/를', 'sai: phải là 통해', '… không biết từ mới nào (sai ý)'] }
    ]
  },
  g_beop: {
    r: 'paju', title: '-는 법이다', mean: 'vốn dĩ là thế, lẽ thường là',
    rows: [['남의 그림을 베끼면 결국 들키는 법이에요', 'namui geurimeul bekkimyeon gyeolguk deulkineun beobieyo', 'Chép tranh người khác thì rốt cuộc kiểu gì cũng bị lộ'], ['노력 없이 얻은 인기는 오래가지 않는 법이에요', 'noryeok eopsi eodeun ingineun oraegaji anneun beobieyo', 'Nổi tiếng không nhờ nỗ lực thì vốn không bền'], ['비가 온 뒤에 땅이 굳는 법이에요', 'biga on dwie ttangi gunneun beobieyo', 'Sau mưa đất lại cứng (qua khó khăn sẽ vững vàng hơn)'], ['처음에는 누구나 실수하는 법이에요', 'cheoeumeneun nuguna silsuhaneun beobieyo', 'Lúc đầu ai cũng mắc lỗi'], ['좋은 약은 입에 쓴 법이에요', 'joeun yageun ibe sseun beobieyo', 'Thuốc tốt thì đắng (thuốc đắng dã tật)']],
    text: 'Nói một điều đương nhiên, lẽ thường ai cũng biết, hay dùng khi khuyên nhủ, an ủi. Động từ -는 법이다 (들키는 법이다, 실수하는 법이다); tính từ -(으)ㄴ 법이다 (쓴 법이다). Nhiều câu tục ngữ dùng mẫu này: 비 온 뒤에 땅이 굳는다. Thường ở hiện tại, không dùng cho chuyện riêng xảy ra một lần.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '걱정하지 마세요. 처음 일을 시작하면 누구나 (  ).', ch: ['힘든 법이에요', '힘들어서야', '힘든 통에', '힘들느니'], a: 0, vi: 'Tính từ → -(으)ㄴ 법이다: 힘든 법이에요', pv: 'Đừng lo. Mới bắt đầu làm việc thì ai cũng (  ).', chv: ['vốn dĩ vất vả', 'mãi đến khi vất vả mới', 'vì vất vả (rối ren)', 'sai'] },
      { ins: '“Nói dối thì rốt cuộc cũng bị lộ thôi” nói thế nào?', ch: ['거짓말은 결국 들통나는 법이에요.', '거짓말은 결국 들통난 법이에요.', '거짓말은 결국 들통나는 법이었어요.', '거짓말은 절대 들통나지 않는 법이에요.'], a: 0, vi: 'Động từ + 는 법이다, thường ở hiện tại', chv: ['Nói dối thì rốt cuộc cũng bị lộ thôi.', 'sai: động từ dùng -는', 'sai: lẽ thường không dùng quá khứ', 'Nói dối thì không bao giờ bị lộ (sai ý)'] }
    ]
  },
  g_tonge: {
    r: 'paju', title: '-는 통에', mean: 'vì (chuyện ồn ào, rối ren) nên (kết quả không hay)',
    rows: [['천둥이 치는 통에 밤새 잠을 못 잤어요', 'cheondungi chineun tonge bamsae jameul mot jasseoyo', 'Sấm sét ầm ầm nên cả đêm không ngủ được'], ['갑자기 비가 쏟아지는 통에 옷이 다 젖었어요', 'gapjagi biga ssodajineun tonge osi da jeojeosseoyo', 'Mưa đột ngột trút xuống nên quần áo ướt hết'], ['아이들이 떠드는 통에 책을 못 읽었어요', 'aideuri tteodeuneun tonge chaegeul mot ilgeosseoyo', 'Bọn trẻ ồn ào nên tôi không đọc sách được'], ['사람들이 미는 통에 넘어질 뻔했어요', 'saramdeuri mineun tonge neomeojil ppeonhaesseoyo', 'Người ta xô đẩy nên tôi suýt ngã'], ['옆집 공사 소리가 시끄러운 통에 일을 못 했어요', 'yeopjjip gongsa soriga sikkeureoun tonge ireul mot haesseoyo', 'Tiếng công trình nhà bên ồn quá nên tôi không làm việc được']],
    text: 'Nói nguyên nhân là một tình huống ồn ào, lộn xộn, dồn dập khiến kết quả không như ý. Gắn -는 통에 vào gốc động từ (치는 통에, 떠드는 통에); tính từ dùng -(으)ㄴ 통에 (시끄러운 통에). Vế sau là kết quả xấu: không làm được, suýt …, hỏng việc; không dùng mệnh lệnh, rủ rê. Gần với -는 바람에 đã học.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '윗집에서 밤늦게 (  ) 잠을 한숨도 못 잤어요.', ch: ['쿵쿵거리는 통에', '쿵쿵거려서야', '쿵쿵거리느니', '쿵쿵거리는 법이라'], a: 0, vi: 'Vì nhà trên dậm thình thịch → 쿵쿵거리는 통에', pv: 'Nhà tầng trên khuya (  ) nên tôi không chợp mắt được chút nào.', chv: ['dậm thình thịch nên', 'mãi đến khi dậm mới', 'thà dậm còn hơn', 'vốn dĩ dậm'] },
      { ins: '“Mưa trút ầm ầm nên chuyến dã ngoại bị hủy” nói thế nào?', ch: ['비가 억수같이 쏟아지는 통에 소풍이 취소됐어요.', '비가 억수같이 쏟아진 통에서 소풍이 취소됐어요.', '비가 억수같이 쏟아지는 통에 소풍이 정말 즐거웠어요.', '비가 억수같이 쏟아지는 통에 소풍을 갑시다.'], a: 0, vi: '-는 통에 + kết quả xấu; không dùng câu rủ rê', chv: ['Mưa trút ầm ầm nên chuyến dã ngoại bị hủy.', 'sai: không có 에서', '… nên dã ngoại rất vui (sai: kết quả phải xấu)', 'sai: không dùng câu rủ rê'] }
    ]
  },
  g_chigo: {
    r: 'paju', title: 'N치고', mean: 'đã là N mà … / N nào cũng …',
    rows: [['올해는 장마치고 비가 별로 안 오네요', 'olhaeneun jangmachigo biga byeollo an oneyo', 'Năm nay là mùa mưa dầm mà chẳng mưa mấy'], ['50년 된 건물치고 정말 깨끗하네요', 'osimnyeon doen geonmulchigo jeongmal kkaekkeutaneyo', 'Là tòa nhà 50 năm mà sạch thật'], ['외국인치고 한국어를 정말 잘하네요', 'oeguginchigo hangugeoreul jeongmal jalhaneyo', 'Là người nước ngoài mà nói tiếng Hàn giỏi thật'], ['한국 사람치고 김치를 싫어하는 사람은 별로 없어요', 'hanguk saramchigo gimchireul sireohaneun sarameun byeollo eopseoyo', 'Người Hàn hầu như ai cũng thích kimchi'], ['비싼 물건치고 나쁜 물건은 없어요', 'bissan mulgeonchigo nappeun mulgeoneun eopseoyo', 'Đồ đắt thì chẳng có cái nào tồi']],
    text: 'Hai cách dùng. 1) "đã là N mà …": điều nói sau khác với điều người ta thường nghĩ về N (장마치고 비가 안 와요, 외국인치고 잘해요). 2) "N nào cũng …": đi với câu phủ định như 없다, 드물다 để nói không có ngoại lệ (한국 사람치고 김치를 싫어하는 사람은 별로 없어요). Gắn 치고 thẳng sau danh từ, không thêm 이: 건물치고, 장마치고.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '이 책은 (  ) 아주 가볍고 읽기 쉬워요.', ch: ['두꺼운 책치고', '두꺼운 책을 통해', '두꺼운 책이 되어서야', '두꺼운 책인 통에'], a: 0, vi: 'Là sách dày mà nhẹ, dễ đọc → 두꺼운 책치고', pv: 'Cuốn này (  ) mà rất nhẹ và dễ đọc.', chv: ['là sách dày', 'qua sách dày', 'mãi đến khi thành sách dày', 'vì là sách dày (rối ren)'] },
      { ins: '“Là trẻ con mà bé rất điềm tĩnh” nói thế nào?', ch: ['아이치고 아주 차분하네요.', '아이이치고 아주 차분하네요.', '아이치고 아주 시끄럽네요.', '아이를 치고 아주 차분하네요.'], a: 0, vi: 'N치고 gắn thẳng vào danh từ; vế sau khác điều thường nghĩ', chv: ['Là trẻ con mà bé rất điềm tĩnh.', 'sai: không thêm 이', 'Là trẻ con mà ồn quá (trẻ con ồn là bình thường)', 'sai: 치다 ở đây là đánh'] }
    ]
  },
  g_neuni: {
    r: 'paju', title: '-느니 (차라리)', mean: 'thà … còn hơn (làm việc kia)',
    rows: [['텔레비전만 보느니 뭐라도 배우는 게 나아요', 'tellebijeonman boneuni mworado baeuneun ge naayo', 'Thà học cái gì đó còn hơn chỉ xem tivi'], ['혼자 고민하느니 선생님께 바로 물어봐요', 'honja gominhaneuni seonsaengnimkke baro mureobwayo', 'Thà hỏi ngay thầy cô còn hơn một mình đau đầu'], ['이렇게 기다리느니 차라리 걸어가겠어요', 'ireoke gidarineuni charari georeogagesseoyo', 'Đợi thế này thì thà tôi đi bộ còn hơn'], ['비싼 돈을 내느니 집에서 만들어 먹을래요', 'bissan doneul naeneuni jibeseo mandeureo meogeullaeyo', 'Thà tự nấu ở nhà còn hơn trả nhiều tiền'], ['포기하느니 한 번 더 도전해 볼게요', 'pogihaneuni han beon deo dojeonhae bolgeyo', 'Thà thử thêm một lần còn hơn bỏ cuộc']],
    text: 'So hai lựa chọn đều không hay lắm và chọn vế sau vì đỡ hơn. Gắn -느니 vào gốc động từ, không chia thì (보느니, 기다리느니, 내느니); vế sau hay có 차라리 và đuôi -는 게 낫다, -겠어요, -(으)ㄹ래요. Chỉ dùng với động từ.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '비 오는 날 사람 많은 버스를 (  ) 차라리 집에서 쉬겠어요.', ch: ['타느니', '타는 통에', '타서야', '타는 법이라'], a: 0, vi: 'Thà nghỉ ở nhà còn hơn đi xe buýt đông → 타느니', pv: 'Ngày mưa mà (  ) xe buýt đông người thì thà tôi nghỉ ở nhà.', chv: ['thà … còn hơn đi', 'vì đi (rối ren)', 'mãi đến khi đi mới', 'vốn dĩ đi'] },
      { ins: '“Thà tự học còn hơn đi học thêm đắt tiền” nói thế nào?', ch: ['비싼 학원에 다니느니 차라리 독학을 할래요.', '비싼 학원에 다니는니 차라리 독학을 할래요.', '비싼 학원에 다니느니 차라리 비싼 학원에 다닐래요.', '비싼 학원에 다녔느니 차라리 독학을 할래요.'], a: 0, vi: '-느니 gắn vào gốc, không chia thì', chv: ['Thà tự học còn hơn đi học thêm đắt tiền.', 'sai: phải là 다니느니', 'vô lý: hai vế giống nhau', 'sai: không chia quá khứ trước -느니'] }
    ]
  },
  g_aenaeda: {
    r: 'paju', title: '-아/어 내다', mean: 'làm được đến cùng (vượt qua khó khăn)',
    rows: [['포기하고 싶었지만 끝까지 해 냈어요', 'pogihago sipeotjjiman kkeutkkaji hae naesseoyo', 'Muốn bỏ cuộc nhưng tôi đã làm được đến cùng'], ['저도 한국어 공부를 끝까지 해 낼 거예요', 'jeodo hangugeo gongbureul kkeutkkaji hae nael geoyeyo', 'Tôi cũng sẽ học tiếng Hàn đến cùng'], ['힘든 시간을 잘 견뎌 냈어요', 'himdeun siganeul jal gyeondyeo naesseoyo', 'Tôi đã chịu đựng vượt qua quãng thời gian khó khăn'], ['병을 이겨 내고 다시 학교에 갔어요', 'byeongeul igyeo naego dasi hakgyoe gasseoyo', 'Tôi vượt qua bệnh tật rồi lại đi học'], ['드디어 문제의 답을 찾아 냈어요', 'deudieo munjeui dabeul chaja naesseoyo', 'Cuối cùng tôi đã tìm ra đáp án']],
    text: 'Nói đã cố gắng vượt qua khó khăn để làm xong một việc. Chia gốc như -아/어요 rồi thêm 내다: 하다 → 해 내다, 견디다 → 견뎌 내다, 이기다 → 이겨 내다, 찾다 → 찾아 내다. Hay đi với 끝까지, 결국, 드디어. Không dùng với việc dễ hay việc như 포기하다.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '할머니는 어려운 시절을 잘 (  ) 지금은 행복하게 사세요.', ch: ['견뎌 내시고', '견디느니', '견디는 통에', '견디셔서야'], a: 0, vi: 'Vượt qua thời khó khăn → 견뎌 내시고', pv: 'Bà đã (  ) những năm tháng khó khăn, giờ sống hạnh phúc.', chv: ['chịu đựng vượt qua', 'thà chịu còn hơn', 'vì chịu (rối ren)', 'mãi đến khi chịu mới'] },
      { ins: '“Cuối cùng tôi đã viết xong bản thảo” nói thế nào?', ch: ['드디어 원고를 다 써 냈어요.', '드디어 원고를 다 썼어 냈어요.', '드디어 원고를 다 써 내요.', '드디어 원고를 포기해 냈어요.'], a: 0, vi: '쓰다 → 써 내다; việc đã xong dùng quá khứ', chv: ['Cuối cùng tôi đã viết xong bản thảo.', 'sai: phải là 써 냈어요', 'sai thì: việc đã xong cần 냈어요', 'sai: không dùng 내다 với bỏ cuộc'] }
    ]
  }
});

TESTS.paju = [
  { sec: 'nghe', audio: '이 책은 언제 나와요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['원고가 늦게 와서 다음 달 말이 되어서야 나올 것 같아요.', '이 책은 아주 재미있어요.', '저는 책을 좋아해요.', '서점이 가까워요.'], a: 0, vi: 'Hỏi khi nào ra → -아/어서야.', pv: 'Cuốn sách này bao giờ ra?', chv: ['Bản thảo đến muộn nên chắc phải đến cuối tháng sau mới ra.', 'Cuốn sách này rất hay.', 'Tôi thích sách.', 'Hiệu sách ở gần.'] },
  { sec: 'nghe', audio: '어제 잘 잤어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['아니요, 밤새 천둥이 치는 통에 한숨도 못 잤어요.', '네, 어제 비가 왔어요.', '저는 열 시에 자요.', '침대가 커요.'], a: 0, vi: 'Hỏi ngủ có ngon không → -는 통에.', pv: 'Hôm qua bạn ngủ ngon không?', chv: ['Không, sấm sét cả đêm nên tôi không chợp mắt được.', 'Vâng, hôm qua trời mưa.', 'Tôi ngủ lúc 10 giờ.', 'Giường to.'] },
  { sec: 'nghe', audio: '이 그림, 인터넷에서 그냥 가져다 써도 될까요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['안 돼요. 작가에게 허락을 받고 출처를 밝혀야 해요.', '그림이 정말 예쁘네요.', '인터넷이 느려요.', '저는 그림을 못 그려요.'], a: 0, vi: 'Hỏi có được dùng tranh tùy ý → trả lời về bản quyền.', pv: 'Bức tranh này lấy trên mạng dùng luôn có được không?', chv: ['Không được. Phải xin phép tác giả và ghi rõ nguồn.', 'Bức tranh đẹp thật.', 'Mạng chậm.', 'Tôi không biết vẽ.'] },
  { sec: 'nghe', audio: '이렇게 비가 오는데 택시를 기다릴까요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['택시를 한참 기다리느니 차라리 지하철역까지 걸어가요.', '택시는 노란색이에요.', '어제도 비가 왔어요.', '저는 운전을 못 해요.'], a: 0, vi: 'Hỏi có nên đợi taxi → -느니.', pv: 'Mưa thế này, mình có nên đợi taxi không?', chv: ['Thà đi bộ đến ga tàu điện ngầm còn hơn đợi taxi lâu.', 'Taxi màu vàng.', 'Hôm qua cũng mưa.', 'Tôi không biết lái xe.'] },
  { sec: 'nghe', audio: '출판도시에서 안내 말씀 드립니다. 오늘 오후부터 내일까지 집중 호우가 예상됩니다. 이에 따라 내일 열릴 예정이던 야외 책 시장은 북카페 2층 실내로 장소를 옮깁니다. 행사 시간은 그대로 오전 10시부터이며, 우산은 입구에서 무료로 빌려 드립니다.', ins: 'Thông báo nói gì?', ch: ['Chợ sách ngày mai chuyển vào trong nhà', 'Chợ sách bị hủy', 'Giờ bắt đầu đổi thành 2 giờ chiều', 'Phải mua ô ở lối vào'], a: 0, vi: '야외 책 시장은 북카페 2층 실내로 장소를 옮깁니다 = chợ sách ngoài trời chuyển vào trong nhà ở tầng 2 quán cà phê sách; 우산은 … 무료로 빌려 드립니다 = cho mượn ô miễn phí', pv: 'Thành phố sách xin thông báo. Từ chiều nay đến ngày mai dự báo có mưa lớn. Vì vậy chợ sách ngoài trời dự định mở ngày mai sẽ chuyển vào trong nhà, tầng 2 quán cà phê sách. Giờ vẫn như cũ, từ 10 giờ sáng; ô được cho mượn miễn phí ở lối vào.' },
  { sec: 'nghe', audio: '저는 마흔 살에 회사를 그만두고 그림책 작가가 되었어요. 처음 3년 동안은 출판사마다 원고를 보냈지만 모두 거절당했어요. 그래도 포기하지 않고 계속 그렸더니 다섯 번째 원고가 드디어 책으로 나왔어요. 지금은 늦게 시작한 사람들에게 용기를 주는 강연도 하고 있어요.', ins: 'Câu nào đúng với người nói?', ch: ['Không bỏ cuộc và cuối cùng bản thảo thứ năm được in thành sách', 'Trở thành tác giả từ năm 20 tuổi', 'Bản thảo đầu tiên được nhận ngay', 'Đã bỏ vẽ sau 3 năm'], a: 0, vi: '포기하지 않고 계속 그렸더니 다섯 번째 원고가 드디어 책으로 나왔어요 = không bỏ cuộc, vẽ tiếp, cuối cùng bản thảo thứ năm thành sách', pv: 'Tôi bỏ công ty năm 40 tuổi để làm tác giả sách tranh. 3 năm đầu tôi gửi bản thảo đến nhà xuất bản nào cũng bị từ chối. Dù vậy tôi không bỏ cuộc, tiếp tục vẽ, và bản thảo thứ năm cuối cùng đã thành sách. Giờ tôi còn đi nói chuyện truyền cảm hứng cho những người bắt đầu muộn.' },
  { sec: 'đọc', ko: '[파주 출판도시 여름 책 축제]\n· 기간: 7월 25일 ~ 7월 28일\n· 헌책 교환: 다 읽은 책 2권을 가져오면 다른 헌책 1권으로 교환\n· 그림책 작가와의 만남: 26일 오후 3시 (어린이 선착순 50명)\n· 비가 오면 모든 야외 행사는 실내에서 진행합니다.\n· 주차 공간이 부족하므로 대중교통을 이용해 주세요.', ins: 'Câu nào đúng?', ch: ['Mang 2 cuốn sách đã đọc thì đổi được 1 cuốn sách cũ khác', 'Trời mưa thì lễ hội bị hủy', 'Ai cũng gặp tác giả sách tranh được, không giới hạn', 'Nên đi ô tô riêng vì bãi đỗ rộng'], a: 0, vi: '다 읽은 책 2권을 가져오면 다른 헌책 1권으로 교환 = mang 2 cuốn đã đọc thì đổi được 1 cuốn sách cũ khác', pv: '[Lễ hội sách mùa hè thành phố sách Paju] Thời gian: 25/7 – 28/7. Đổi sách cũ: mang 2 cuốn đã đọc xong thì đổi được 1 cuốn sách cũ khác. Gặp gỡ tác giả sách tranh: 3 giờ chiều ngày 26 (50 trẻ em đến trước). Trời mưa thì mọi hoạt động ngoài trời chuyển vào trong nhà. Chỗ đỗ xe ít nên xin đi phương tiện công cộng.' },
  { sec: 'đọc', ko: '가: 이 카페 음식, 어때요?\n나: 북카페 음식(    ) 정말 맛있네요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['치고', '을 통해', '이 되어서야', '인 통에'], a: 0, vi: 'Là đồ ăn quán cà phê sách mà ngon → 음식치고.', pv: 'A: Đồ ăn quán này thế nào?  B: Là đồ ăn quán cà phê sách (  ) ngon thật đấy.', chv: ['là … mà', 'qua', 'mãi đến khi thành … mới', 'vì là (rối ren)'] },
  { sec: 'đọc', ko: '가: 왜 그렇게 옷이 젖었어요?\n나: 버스에서 내리자마자 비가 갑자기 (    ) 우산을 펼 시간도 없었어요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['쏟아지는 통에', '쏟아지느니', '쏟아져서야', '쏟아지는 법이라'], a: 0, vi: 'Mưa đột ngột trút xuống nên (kết quả không hay) → 쏟아지는 통에.', pv: 'A: Sao quần áo bạn ướt thế?  B: Vừa xuống xe buýt thì mưa đột ngột (  ) nên không kịp bật ô.', chv: ['trút xuống nên', 'thà trút còn hơn', 'mãi đến khi trút mới', 'vốn dĩ trút'] },
  { sec: 'đọc', ko: '파주 출판도시는 출판사와 인쇄소, 서점이 한곳에 모여 있는 책의 도시이다. 책을 만드는 사람들이 오랫동안 함께 계획해서 만든 곳으로, 건물마다 개성이 있어 건축을 보러 오는 사람도 많다. 지금은 출판사를 비롯해 북카페, 헌책방, 작은 도서관까지 생겨 주말마다 많은 사람이 찾는다. 특히 비가 오는 장마철에도 실내에서 책을 읽으며 시간을 보낼 수 있어 인기가 많다.', ins: 'Câu nào đúng với đoạn văn?', ch: ['Kể cả mùa mưa dầm vẫn ngồi trong nhà đọc sách được nên được ưa chuộng', 'Thành phố sách chỉ có nhà xuất bản', 'Các tòa nhà đều giống hệt nhau', 'Mùa mưa không ai đến'], a: 0, vi: '비가 오는 장마철에도 실내에서 책을 읽으며 시간을 보낼 수 있어 인기가 많다 = cả mùa mưa dầm cũng ngồi trong nhà đọc sách được nên rất được ưa chuộng', pv: 'Thành phố sách Paju là thành phố của sách, nơi nhà xuất bản, xưởng in và hiệu sách tập trung một chỗ. Đây là nơi những người làm sách đã cùng nhau lên kế hoạch xây dựng trong thời gian dài; tòa nhà nào cũng có nét riêng nên nhiều người đến để ngắm kiến trúc. Giờ không chỉ nhà xuất bản mà còn có quán cà phê sách, hiệu sách cũ, cả thư viện nhỏ nên cuối tuần nào cũng đông người. Đặc biệt cả vào mùa mưa dầm cũng có thể ngồi trong nhà đọc sách nên rất được ưa chuộng.' }
];

Object.assign(NPCS, {
  editoryoo: { name: 'Chị Haeun', ko: '출판사 편집자 유하은', topic: 'publishing' },
  authorbaek: { name: 'Anh Seungmin', ko: '웹툰 작가 백승민', topic: 'copyright' },
  bookcafeshin: { name: 'Chị Daeun', ko: '북카페 사장 신다은', topic: 'rainyseason' },
  latebloomer: { name: 'Ông Youngsoo', ko: '늦깎이 학생 최영수', topic: 'lifelong' },
  printerjung: { name: 'Chú Taeho', ko: '인쇄소 사장 정태호', topic: 'test' }
});

Object.assign(QUEST, {
  publishing: { text: 'Vào nhà xuất bản gặp chị Haeun, biên tập viên', npc: 'editoryoo' },
  copyright: { text: 'Gặp anh Seungmin, tác giả webtoon, nghe chuyện bản quyền', npc: 'authorbaek' },
  rainyseason: { text: 'Trú mưa ở quán cà phê sách của chị Daeun', npc: 'bookcafeshin' },
  lifelong: { text: 'Gặp ông Youngsoo, học sinh 70 tuổi, ở hiệu sách cũ', npc: 'latebloomer' },
  test_paju: { text: 'Làm bài thi thử ở xưởng in của chú Taeho', npc: 'printerjung' },
  done_paju: { text: 'Bạn đã học xong Vùng 27 và cả 6 vùng TOPIK 4. Đi tàu KTX ở cổng phía đông tới Ulsan, mở đầu TOPIK 5 (Vùng 28)', npc: null }
});

TEST_INTRO.paju = [
  { s: 'npc', ko: '어서 와요! 여기는 40년 된 인쇄소예요. 나는 사장 정태호라고 해요.', rom: 'eoseo wayo! yeogineun sasimnyeon doen inswaesoyeyo. naneun sajang jeongtaehorago haeyo.', vi: 'Vào đi! Đây là xưởng in 40 năm tuổi. Chú là Jeong Taeho, chủ xưởng.' },
  { s: 'npc', ko: '시험을 다 맞히면 이름을 넣은 책갈피를 직접 인쇄해 줄게요. 자, 시작해 볼까요?', rom: 'siheomeul da matimyeon ireumeul neoeun chaekgalpireul jikjjeop inswaehae julgeyo. ja, sijakae bolkkayo?', vi: 'Làm đúng hết bài thi, chú sẽ tự tay in cho cháu cái kẹp sách có tên cháu. Nào, bắt đầu nhé? 6 câu nghe, 4 câu đọc, giống đề TOPIK II.' }
];
