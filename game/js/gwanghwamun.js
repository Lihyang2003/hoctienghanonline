// Hàn Du Ký — Vùng 25: Gwanghwamun mùa tuyết (TOPIK 4, vùng 4). Báo chí và tin giả, thủ tục hành chính, lịch sử triều Joseon, chia sẻ mùa đông
REGIONS.gwanghwamun = { n: 25, lv: 4, name: 'Gwanghwamun mùa tuyết', ko: '눈 내리는 광화문', short: 'Gwanghwamun', topics: ['pressnews', 'civilwork', 'joseonera', 'winterlove'], test: 'sumunjang', explore: 'gwanghwamuncity', spawn: [130, 640] };
REGION_ORDER.push('gwanghwamun');
Object.assign(TOPIC_NAME, { pressnews: 'Báo chí và tin giả', civilwork: 'Thủ tục hành chính', joseonera: 'Lịch sử triều Joseon', winterlove: 'Chia sẻ mùa đông', gwanghwamuncity: 'Khám phá Gwanghwamun' });
Object.assign(TOPIC_KO, { pressnews: '언론과 가짜 뉴스', civilwork: '민원 처리', joseonera: '조선의 역사', winterlove: '겨울 나눔', gwanghwamuncity: '광화문' });

Object.assign(W, {
  // ── Báo chí và tin giả ──
  eollon: { ko: '언론', rom: 'eollon', vi: 'Báo chí, giới truyền thông (nói chung)', t: 'pressnews', ic: 'i:pressmic' },
  gajjanyuseu: { ko: '가짜 뉴스', rom: 'gajja nyuseu', vi: 'Tin giả', t: 'pressnews', ic: 'i:fakenews' },
  yeoron: { ko: '여론', rom: 'yeoron', vi: 'Dư luận (여론 조사 = thăm dò dư luận)', t: 'pressnews', ic: 'i:pubopinion' },
  chulcheo: { ko: '출처', rom: 'chulcheo', vi: 'Nguồn (của thông tin, bài viết)', t: 'pressnews', ic: 'i:sourcelink' },
  sasilhwagin: { ko: '사실 확인', rom: 'sasil hwagin', vi: 'Kiểm chứng sự thật (fact-check)', t: 'pressnews', ic: 'i:factcheck' },
  waegok: { ko: '왜곡하다', rom: 'waegokada', vi: 'Bóp méo, xuyên tạc (sự thật)', t: 'pressnews', ic: 'i:distort' },
  pyeonhyang: { ko: '편향되다', rom: 'pyeonhyangdoeda', vi: 'Thiên lệch, nghiêng về một phía', t: 'pressnews', ic: 'i:biased' },
  sinroe: { ko: '신뢰하다', rom: 'silloehada', vi: 'Tin cậy, tín nhiệm', t: 'pressnews', ic: 'i:trusthand' },
  bipanjeok: { ko: '비판적', rom: 'bipanjeok', vi: 'Có tính phê phán (비판적으로 보다 = nhìn một cách phê phán, không tin ngay)', t: 'pressnews', ic: 'i:critical' },
  s_gajjanyuseu: { ko: '요즘은 SNS 때문에 가짜 뉴스가 아주 빨리 퍼져요.', rom: 'yojeumeun eseuenesseu ttaemune gajja nyuseuga aju ppalli peojyeoyo.', vi: 'Dạo này vì mạng xã hội mà tin giả lan đi rất nhanh.', t: 'pressnews' },
  s_gaunde: { ko: '폭설이 내리는 가운데 광화문 광장에서 겨울 나눔 행사가 열렸습니다.', rom: 'pokseori naerineun gaunde gwanghwamun gwangjangeseo gyeoul nanum haengsaga yeollyeotseumnida.', vi: 'Giữa lúc tuyết rơi dày, sự kiện sẻ chia mùa đông đã được tổ chức ở quảng trường Gwanghwamun.', t: 'pressnews' },
  s_gaunde2: { ko: '네, 많은 시민이 지켜보는 가운데 행사가 시작됐대요.', rom: 'ne, maneun simini jikyeoboneun gaunde haengsaga sijakdwaetdaeyo.', vi: 'Vâng, nghe nói sự kiện bắt đầu trong lúc rất nhiều người dân đứng xem.', t: 'pressnews' },
  s_dagohaeseo: { ko: '조회 수가 많다고 해서 다 사실인 건 아니에요.', rom: 'johoe suga mantago haeseo da sasirin geon anieyo.', vi: 'Không phải cứ lượt xem nhiều là tất cả đều là sự thật.', t: 'pressnews' },
  s_dagohaeseo2: { ko: '네, 유명한 사람이 말했다고 해서 무조건 믿으면 안 되겠네요.', rom: 'ne, yumyeonghan sarami malhaetdago haeseo mujogeon mideumyeon an doegenneyo.', vi: 'Vâng, không thể cứ vì người nổi tiếng nói mà tin ngay được.', t: 'pressnews' },
  s_chulcheo: { ko: '기사를 읽을 때는 먼저 출처가 어디인지 확인해 보세요.', rom: 'gisareul ilgeul ttaeneun meonjeo chulcheoga eodiinji hwaginhae boseyo.', vi: 'Khi đọc bài báo, hãy xem nguồn ở đâu trước đã.', t: 'pressnews' },

  // ── Thủ tục hành chính ──
  minwon: { ko: '민원', rom: 'minwon', vi: 'Việc dân cần cơ quan nhà nước giải quyết (xin giấy tờ, khiếu nại…) (민원실 = phòng tiếp dân)', t: 'civilwork', ic: 'i:civilreq' },
  balgeup: { ko: '발급하다', rom: 'balgeupada', vi: 'Cấp (giấy tờ) (발급받다 = được cấp)', t: 'civilwork', ic: 'i:issuedoc' },
  jeungmyeongseo: { ko: '증명서', rom: 'jeungmyeongseo', vi: 'Giấy chứng nhận, giấy xác nhận', t: 'civilwork', ic: 'i:certificate' },
  susuryo: { ko: '수수료', rom: 'susuryo', vi: 'Lệ phí (khi làm giấy tờ, chuyển tiền…)', t: 'civilwork', ic: 'i:feecoin' },
  damdangja: { ko: '담당자', rom: 'damdangja', vi: 'Người phụ trách', t: 'civilwork', ic: 'i:incharge' },
  gubiseoryu: { ko: '구비 서류', rom: 'gubi seoryu', vi: 'Giấy tờ cần chuẩn bị (kèm theo hồ sơ)', t: 'civilwork', ic: 'i:docstack' },
  muninbalgeupgi: { ko: '무인 발급기', rom: 'munin balgeupgi', vi: 'Máy tự động cấp giấy tờ', t: 'civilwork', ic: 'i:kiosk' },
  cheori: { ko: '처리하다', rom: 'cheorihada', vi: 'Xử lý, giải quyết (công việc, hồ sơ)', t: 'civilwork', ic: 'i:processgear' },
  wiimjang: { ko: '위임장', rom: 'wiimjang', vi: 'Giấy ủy quyền', t: 'civilwork', ic: 'i:proxy' },
  s_balgeup: { ko: '간단한 증명서는 1층 무인 발급기에서도 바로 발급받을 수 있어요.', rom: 'gandanhan jeungmyeongseoneun ilcheung munin balgeupgieseodo baro balgeupbadeul su isseoyo.', vi: 'Giấy chứng nhận đơn giản thì có thể lấy ngay ở máy tự động tầng 1.', t: 'civilwork' },
  s_goja: { ko: '이 창구는 외국인 주민의 민원을 돕고자 만든 곳이에요.', rom: 'i changguneun oegugin juminui minwoneul dopgoja mandeun gosieyo.', vi: 'Quầy này được lập ra nhằm giúp người nước ngoài cư trú giải quyết thủ tục.', t: 'civilwork' },
  s_goja2: { ko: '네, 이사를 해서 주소를 변경하고자 왔어요.', rom: 'ne, isareul haeseo jusoreul byeongyeonghagoja wasseoyo.', vi: 'Vâng, tôi chuyển nhà nên đến để đổi địa chỉ.', t: 'civilwork' },
  s_eumeuro: { ko: '본인이 직접 오지 못하는 경우 위임장이 필요하므로 미리 준비해 주십시오.', rom: 'bonini jikjeop oji motaneun gyeongu wiimjangi piryohameuro miri junbihae jusipsio.', vi: 'Trường hợp không tự đến được thì cần giấy ủy quyền, vì vậy xin chuẩn bị trước.', t: 'civilwork' },
  s_eumeuro2: { ko: '알겠습니다. 오늘은 서류가 부족하므로 내일 다시 오겠습니다.', rom: 'algetseumnida. oneureun seoryuga bujokameuro naeil dasi ogetseumnida.', vi: 'Tôi hiểu rồi. Hôm nay giấy tờ còn thiếu nên mai tôi sẽ quay lại.', t: 'civilwork' },
  s_cheori: { ko: '접수하신 민원은 3일 안에 처리해 드리겠습니다.', rom: 'jeopsuhasin minwoneun samil ane cheorihae deurigetseumnida.', vi: 'Hồ sơ anh chị đã nộp sẽ được giải quyết trong vòng 3 ngày.', t: 'civilwork' },

  // ── Lịch sử triều Joseon ──
  joseonsidae: { ko: '조선 시대', rom: 'joseon sidae', vi: 'Thời Joseon (1392–1897)', t: 'joseonera', ic: 'i:joseon' },
  imgeum: { ko: '임금', rom: 'imgeum', vi: 'Vua (từ thuần Hàn)', t: 'joseonera', ic: 'i:joseonking' },
  baekseong: { ko: '백성', rom: 'baekseong', vi: 'Dân chúng, trăm họ (thời xưa)', t: 'joseonera', ic: 'i:commoners' },
  changje: { ko: '창제하다', rom: 'changjehada', vi: 'Sáng tạo ra (chữ viết, chế độ) (한글 창제 = sáng tạo chữ Hangul)', t: 'joseonera', ic: 'i:hangulmake' },
  eopjeok: { ko: '업적', rom: 'eopjeok', vi: 'Thành tựu, công lao', t: 'joseonera', ic: 'i:achieve' },
  chimnyak: { ko: '침략', rom: 'chimnyak', vi: 'Sự xâm lược (침략하다 = xâm lược)', t: 'joseonera', ic: 'i:invasion' },
  geobukseon: { ko: '거북선', rom: 'geobukseon', vi: 'Thuyền rùa: chiến thuyền có mái che bọc gai thời Joseon', t: 'joseonera', ic: 'i:turtleship' },
  bogwon: { ko: '복원하다', rom: 'bogwonhada', vi: 'Phục dựng, khôi phục (công trình xưa)', t: 'joseonera', ic: 'i:restore' },
  sillok: { ko: '실록', rom: 'sillok', vi: 'Biên niên sử (조선왕조실록 = Biên niên sử triều Joseon)', t: 'joseonera', ic: 'i:annals' },
  s_changje: { ko: '세종대왕은 백성들이 쉽게 글을 배우도록 한글을 창제했어요.', rom: 'sejongdaewangeun baekseongdeuri swipge geureul baeudorok hangeureul changjehaesseoyo.', vi: 'Vua Sejong đã sáng tạo chữ Hangul để dân chúng dễ học chữ.', t: 'joseonera' },
  s_yamallo: { ko: '한글이야말로 세종대왕의 가장 큰 업적이라고 할 수 있어요.', rom: 'hangeuriyamallo sejongdaewangui gajang keun eopjeogirago hal su isseoyo.', vi: 'Chính chữ Hangul mới là thành tựu lớn nhất của vua Sejong.', t: 'joseonera' },
  s_yamallo2: { ko: '네, 이순신 장군이야말로 나라를 지킨 영웅이네요.', rom: 'ne, isunsin jangguniyamallo narareul jikin yeongungineyo.', vi: 'Vâng, chính đô đốc Yi Sun-sin mới là người anh hùng đã giữ nước.', t: 'joseonera' },
  s_gie: { ko: '백성을 아끼는 마음이 컸기에 세종대왕은 지금도 존경을 받아요.', rom: 'baekseongeul akkineun maeumi keotgie sejongdaewangeun jigeumdo jongyeongeul badayo.', vi: 'Vì lòng thương dân rất lớn nên vua Sejong đến nay vẫn được kính trọng.', t: 'joseonera' },
  s_gie2: { ko: '네, 그런 기록이 남아 있기에 옛날 일을 자세히 알 수 있군요.', rom: 'ne, geureon girogi nama itgie yennal ireul jasehi al su itgunyo.', vi: 'Vâng, vì những ghi chép như thế còn lại nên ta mới biết rõ chuyện ngày xưa.', t: 'joseonera' },
  s_bogwon: { ko: '경복궁은 전쟁 때 불에 탔지만 지금도 조금씩 복원하고 있어요.', rom: 'gyeongbokgungeun jeonjaeng ttae bure tatjiman jigeumdo jogeumssik bogwonhago isseoyo.', vi: 'Cung Gyeongbokgung từng bị cháy trong chiến tranh, đến nay vẫn đang được phục dựng dần.', t: 'joseonera' },

  // ── Chia sẻ mùa đông ──
  nanum: { ko: '나눔', rom: 'nanum', vi: 'Sự sẻ chia', t: 'winterlove', ic: 'i:sharehands' },
  huwon: { ko: '후원하다', rom: 'huwonhada', vi: 'Ủng hộ, tài trợ (thường đều đặn)', t: 'winterlove', ic: 'i:sponsor' },
  mogeum: { ko: '모금', rom: 'mogeum', vi: 'Quyên góp tiền (모금함 = thùng quyên góp)', t: 'winterlove', ic: 'i:fundbox' },
  yeontan: { ko: '연탄', rom: 'yeontan', vi: 'Than tổ ong (để sưởi, nấu ăn)', t: 'winterlove', ic: 'i:briquette' },
  chwiyak: { ko: '취약 계층', rom: 'chwiyak gyecheung', vi: 'Nhóm người yếu thế (khó khăn về kinh tế, sức khỏe)', t: 'winterlove', ic: 'i:vulnerable' },
  dokgeonoin: { ko: '독거노인', rom: 'dokgeonoin', vi: 'Người già sống một mình', t: 'winterlove', ic: 'i:lonelyelder' },
  nanbangbi: { ko: '난방비', rom: 'nanbangbi', vi: 'Tiền sưởi ấm', t: 'winterlove', ic: 'i:heatbill' },
  onjeong: { ko: '온정', rom: 'onjeong', vi: 'Tình người ấm áp, lòng tốt', t: 'winterlove', ic: 'i:warmheart' },
  dongcham: { ko: '동참하다', rom: 'dongchamhada', vi: 'Cùng tham gia (vào việc chung)', t: 'winterlove', ic: 'i:joinin' },
  s_yeontan: { ko: '연탄 한 장이면 작은 방을 몇 시간 동안 따뜻하게 할 수 있어요.', rom: 'yeontan han jangimyeon jageun bangeul myeot sigan dongan ttatteuthage hal su isseoyo.', vi: 'Chỉ một viên than tổ ong là có thể sưởi ấm một căn phòng nhỏ trong mấy tiếng.', t: 'winterlove' },
  s_deuthada: { ko: '올겨울은 작년보다 기부하는 사람이 조금 줄어든 듯해요.', rom: 'olgyeoureun jangnyeonboda gibuhaneun sarami jogeum jureodeun deutaeyo.', vi: 'Mùa đông năm nay hình như người quyên góp ít đi một chút so với năm ngoái.', t: 'winterlove' },
  s_deuthada2: { ko: '물가가 많이 올라서 다들 여유가 없는 듯해요.', rom: 'mulgaga mani ollaseo dadeul yeoyuga eomneun deutaeyo.', vi: 'Hình như vật giá tăng nhiều nên ai cũng không dư dả.', t: 'winterlove' },
  s_majeo: { ko: '난방비가 올라서 연탄마저 사기 힘든 어르신이 많아요.', rom: 'nanbangbiga ollaseo yeontanmajeo sagi himdeun eoreusini manayo.', vi: 'Tiền sưởi tăng nên nhiều cụ đến cả than tổ ong cũng khó mua nổi.', t: 'winterlove' },
  s_majeo2: { ko: '저런, 이렇게 추운데 난방마저 못 하시면 정말 힘드시겠어요.', rom: 'jeoreon, ireoke chuunde nanbangmajeo mot hasimyeon jeongmal himdeusigesseoyo.', vi: 'Trời ơi, lạnh thế này mà đến sưởi ấm cũng không được thì các cụ khổ lắm.', t: 'winterlove' },
  s_dongcham: { ko: '작은 돈이라도 많은 사람이 동참하면 큰 힘이 돼요.', rom: 'jageun donirado maneun sarami dongchamhamyeon keun himi dwaeyo.', vi: 'Dù chỉ là số tiền nhỏ, nhiều người cùng tham gia thì sẽ thành sức mạnh lớn.', t: 'winterlove' },

  // ── Khám phá Gwanghwamun (biển hiệu, đồ vật) ──
  gh_gwanghwamun: { ko: '광화문', rom: 'gwanghwamun', vi: 'Cổng Gwanghwamun: cổng chính phía nam của cung Gyeongbokgung, giữa trung tâm Seoul', t: 'gwanghwamuncity' },
  gh_gyeongbokgung: { ko: '경복궁', rom: 'gyeongbokgung', vi: 'Cung Gyeongbokgung: cung điện chính của triều Joseon, xây năm 1395', t: 'gwanghwamuncity' },
  gh_geunjeongjeon: { ko: '근정전', rom: 'geunjeongjeon', vi: 'Điện Geunjeongjeon: chính điện của cung Gyeongbokgung, nơi vua thiết triều', t: 'gwanghwamuncity' },
  gh_sejong: { ko: '세종대왕', rom: 'sejongdaewang', vi: 'Vua Sejong: vị vua thứ tư của triều Joseon, người sáng tạo chữ Hangul; tượng vua ngồi ở quảng trường Gwanghwamun', t: 'gwanghwamuncity' },
  gh_isunsin: { ko: '이순신 장군', rom: 'isunsin janggun', vi: 'Đô đốc Yi Sun-sin: danh tướng thời Joseon, đánh thắng thủy quân xâm lược bằng thuyền rùa; tượng đứng ở quảng trường', t: 'gwanghwamuncity' },
  gh_haechi: { ko: '해치', rom: 'haechi', vi: 'Haechi: con vật thần trong truyền thuyết, biết phân biệt phải trái; biểu tượng của Seoul', t: 'gwanghwamuncity' },
  gh_cheonggyecheon: { ko: '청계천', rom: 'cheonggyecheon', vi: 'Suối Cheonggyecheon: con suối được khôi phục, chảy giữa trung tâm Seoul', t: 'gwanghwamuncity' },
  gh_sumunjang: { ko: '수문장 교대식', rom: 'sumunjang gyodaesik', vi: 'Lễ đổi gác cổng cung: tái hiện nghi lễ lính gác thời Joseon trước cổng cung', t: 'gwanghwamuncity' },
  gh_bungeoppang: { ko: '붕어빵', rom: 'bungeoppang', vi: 'Bánh cá nướng nhân đậu đỏ: món ăn vặt mùa đông', t: 'gwanghwamuncity' },
  gh_gunbam: { ko: '군밤', rom: 'gunbam', vi: 'Hạt dẻ nướng: món ăn vặt mùa đông', t: 'gwanghwamuncity' },
  gh_gapandae: { ko: '가판대', rom: 'gapandae', vi: 'Sạp báo bên đường', t: 'gwanghwamuncity' },
  gh_bitchukje: { ko: '빛 축제', rom: 'bit chukje', vi: 'Lễ hội ánh sáng: mùa đông quảng trường giăng đèn lồng, đèn trang trí', t: 'gwanghwamuncity' },
  gh_jikbakguri: { ko: '직박구리', rom: 'jikbakguri', vi: 'Chim chào mào tai nâu: loài chim hay gặp trong công viên Seoul cả mùa đông', t: 'gwanghwamuncity' }
});

Object.assign(TOPICS, {
  pressnews: {
    npc: 'deskjin',
    steps: [
      { s: 'npc', ko: '안녕하세요. 저는 광화문에 있는 신문사에서 일하는 기자 진도훈이에요.', rom: 'annyeonghaseyo. jeoneun gwanghwamune inneun sinmunsaeseo ilhaneun gija jindohunieyo.', vi: 'Xin chào. Tôi là Jin Dohun, phóng viên làm ở một tòa soạn báo tại Gwanghwamun.' },
      { learn: ['eollon', 'gajjanyuseu'] },
      { q: 'lp', w: 'eollon' },
      { q: 'rp', w: 'gajjanyuseu' },
      { s: 'npc', w: 's_gajjanyuseu' },
      { r: [['맞아요. 저도 어제 친구가 보낸 이상한 뉴스를 봤어요.', 'majayo. jeodo eoje chinguga bonaen isanghan nyuseureul bwasseoyo.', 'Đúng vậy. Hôm qua tôi cũng thấy một tin lạ bạn gửi.'], ['가짜 뉴스는 어디에서 사요?', 'gajja nyuseuneun eodieseo sayo?', 'Tin giả mua ở đâu ạ?', 'Tin giả không phải thứ để mua'], 'aniyo'], ok: [0], h: 'Đồng ý và kể hôm qua bạn cũng thấy một tin lạ do bạn bè gửi' },
      { learn: ['yeoron', 'pyeonhyang'] },
      { q: 'lp', w: 'yeoron' },
      { q: 'rp', w: 'pyeonhyang' },
      { s: 'npc', ko: '언론은 여론을 만드는 힘이 있어요. 그래서 기사가 한쪽으로 편향되면 안 돼요.', rom: 'eolloneun yeoroneul mandeuneun himi isseoyo. geuraeseo gisaga hanjjogeuro pyeonhyangdoemyeon an dwaeyo.', vi: 'Báo chí có sức mạnh tạo ra dư luận. Vì vậy bài báo không được thiên lệch về một phía.' },
      { gram: 'g_gaunde' },
      { s: 'npc', w: 's_gaunde' },
      { s: 'npc', ko: '이건 오늘 아침에 제가 쓴 기사예요. 행사 분위기는 어땠다고 했지요?', rom: 'igeon oneul achime jega sseun gisayeyo. haengsa bunwigineun eottaetdago haetjiyo?', vi: 'Đây là bài tôi viết sáng nay. Bài nói không khí sự kiện thế nào nhỉ?' },
      { r: ['s_gaunde2', ['네, 많은 시민이 지켜보다 가운데 행사가 시작됐대요.', 'ne, maneun simini jikyeoboda gaunde haengsaga sijakdwaetdaeyo.', '(sai)', 'Mẫu: V-는 가운데 → 지켜보는 가운데'], ['네, 시민이 한 명도 없는 가운데 행사가 아주 붐볐대요.', 'ne, simini han myeongdo eomneun gaunde haengsaga aju bumbyeotdaeyo.', 'Vâng, nghe nói trong lúc không có người dân nào, sự kiện rất đông đúc.', 'Mâu thuẫn: không có ai mà lại đông']], ok: [0], h: 'Nói: nghe nói sự kiện bắt đầu trong lúc nhiều người dân đứng xem' },
      { learn: ['chulcheo', 'sasilhwagin'] },
      { q: 'lp', w: 'chulcheo' },
      { q: 'rp', w: 'sasilhwagin' },
      { s: 'npc', w: 's_chulcheo' },
      { s: 'npc', ko: '우리 신문사에는 기사를 내기 전에 사실 확인만 하는 팀이 따로 있어요.', rom: 'uri sinmunsaeneun gisareul naegi jeone sasil hwaginman haneun timi ttaro isseoyo.', vi: 'Tòa soạn chúng tôi có riêng một nhóm chỉ làm việc kiểm chứng sự thật trước khi đăng bài.' },
      { learn: ['waegok', 'sinroe'] },
      { q: 'lp', w: 'waegok' },
      { q: 'rp', w: 'sinroe' },
      { s: 'npc', ko: '사진 한 장도 잘라서 쓰면 사실이 왜곡될 수 있어요. 그러면 독자들이 언론을 신뢰하지 않게 되지요.', rom: 'sajin han jangdo jallaseo sseumyeon sasiri waegokdoel su isseoyo. geureomyeon dokjadeuri eolloneul silloehaji anke doejiyo.', vi: 'Ngay cả một tấm ảnh, nếu cắt bớt mà dùng thì sự thật cũng có thể bị bóp méo. Khi đó độc giả sẽ không còn tin báo chí.' },
      { gram: 'g_dagohaeseo' },
      { s: 'npc', w: 's_dagohaeseo' },
      { s: 'npc', ko: '어떤 배우가 SNS에 올린 글이라서 많은 사람이 그냥 믿었는데, 나중에 가짜로 밝혀졌어요.', rom: 'eotteon baeuga eseuenesseue ollin geuriraseo maneun sarami geunyang mideonneunde, najunge gajjaro balkyeojyeosseoyo.', vi: 'Vì là bài một diễn viên đăng lên mạng xã hội nên nhiều người cứ thế tin, sau đó mới biết là giả.' },
      { r: ['s_dagohaeseo2', ['네, 유명한 사람이 말한다고 해서 무조건 믿어야겠네요.', 'ne, yumyeonghan sarami malhandago haeseo mujogeon mideoyagenneyo.', 'Vâng, cứ người nổi tiếng nói là phải tin ngay thôi.', 'Ngược ý: không nên tin ngay'], ['네, 유명한 사람이 말했다고 하니까 무조건 믿으면 안 되겠네요.', 'ne, yumyeonghan sarami malhaetdago hanikka mujogeon mideumyeon an doegenneyo.', '(sai)', 'Mẫu: -다고 해서 (không phải cứ vì …), không phải -다고 하니까']], ok: [0], h: 'Nói: không thể cứ vì người nổi tiếng nói mà tin ngay' },
      { learn: ['bipanjeok'] },
      { q: 'rp', w: 'bipanjeok' },
      { s: 'npc', ko: '뉴스를 볼 때는 늘 비판적으로 생각하는 습관이 필요해요. 누가, 왜 이 글을 썼는지 생각해 보세요.', rom: 'nyuseureul bol ttaeneun neul bipanjeogeuro saenggakaneun seupgwani piryohaeyo. nuga, wae i geureul sseonneunji saenggakae boseyo.', vi: 'Khi xem tin tức luôn cần thói quen suy nghĩ một cách phê phán. Hãy nghĩ xem ai viết bài này và vì sao.' },
      { q: 'build', w: 's_dagohaeseo', tiles: ['조회', '수가', '많다고', '해서', '다', '사실인', '건', '아니에요.'], extra: ['많아서'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[가짜 뉴스 구별하는 법]\n· 출처가 분명한지 확인하세요.\n· 제목만 읽고 공유하지 마세요.\n· 날짜가 오래된 기사인지 보세요.\n· 다른 언론사의 기사와 비교해 보세요.', ch: ['Nên so sánh với bài của các báo khác', 'Đọc tiêu đề là chia sẻ được ngay', 'Bài cũ thì luôn đáng tin hơn', 'Không cần biết nguồn tin'], a: 0, vi: '다른 언론사의 기사와 비교해 보세요 = hãy so sánh với bài của các báo khác; 제목만 읽고 공유하지 마세요 = đừng chỉ đọc tiêu đề rồi chia sẻ', pv: '[Cách nhận ra tin giả] Hãy xem nguồn có rõ ràng không. Đừng chỉ đọc tiêu đề rồi chia sẻ. Hãy xem có phải bài đã cũ không. Hãy so sánh với bài của các báo khác.' },
      { q: 'mc', ins: 'Nghe: người nói đã làm gì?', audio: '지난주에 할머니께서 이상한 건강 정보를 단체 대화방에 보내셨어요. 출처를 찾아보니 병원 이름도 없고 근거도 없는 가짜 뉴스였어요. 그래서 할머니께 사실 확인하는 방법을 천천히 알려 드렸어요.', ch: ['Chỉ cho bà cách kiểm chứng thông tin', 'Gửi tin đó cho cả nhóm chat', 'Đưa bà đến bệnh viện', 'Viết một bài báo về sức khỏe'], a: 0, vi: '할머니께 사실 확인하는 방법을 천천히 알려 드렸어요 = chậm rãi chỉ cho bà cách kiểm chứng sự thật', pv: 'Tuần trước bà tôi gửi một thông tin sức khỏe lạ vào nhóm chat. Tôi tìm nguồn thì thấy không có tên bệnh viện, cũng không có căn cứ, là tin giả. Vì vậy tôi chậm rãi chỉ cho bà cách kiểm chứng sự thật.' },
      { q: 'type', w: 'chulcheo' },
      { q: 'dict', w: 'yeoron' },
      { s: 'npc', ko: '오늘 이야기 재미있었어요? 뉴스를 공유하기 전에 한 번만 더 생각해 주세요.', rom: 'oneul iyagi jaemiisseosseoyo? nyuseureul gongyuhagi jeone han beonman deo saenggakae juseyo.', vi: 'Chuyện hôm nay thú vị chứ? Trước khi chia sẻ tin tức, hãy nghĩ thêm một lần nữa nhé.' },
      { r: [['네, 앞으로는 출처부터 꼭 확인할게요. 감사합니다!', 'ne, apeuroneun chulcheobuteo kkok hwaginhalgeyo. gamsahamnida!', 'Vâng, từ nay tôi sẽ luôn xem nguồn trước. Cảm ơn anh!'], ['네, 제목만 보고 바로 공유할게요.', 'ne, jemongman bogo baro gongyuhalgeyo.', 'Vâng, tôi sẽ chỉ xem tiêu đề rồi chia sẻ ngay.', 'Hãy hứa xem nguồn trước'], 'aniyo'], ok: [0], h: 'Hứa từ nay sẽ xem nguồn trước và cảm ơn anh ấy' }
    ]
  },
  civilwork: {
    npc: 'minwonyu',
    steps: [
      { s: 'npc', ko: '어서 오세요. 구청 민원실 직원 유지민입니다. 무엇을 도와드릴까요?', rom: 'eoseo oseyo. gucheong minwonsil jigwon yujiminimnida. mueoseul dowadeurilkkayo?', vi: 'Mời vào. Tôi là Yoo Jimin, nhân viên phòng tiếp dân của ủy ban quận. Tôi giúp gì được ạ?' },
      { learn: ['minwon', 'damdangja'] },
      { q: 'lp', w: 'minwon' },
      { q: 'rp', w: 'damdangja' },
      { s: 'npc', ko: '민원 종류에 따라 담당자가 달라요. 먼저 번호표를 뽑고 기다려 주세요.', rom: 'minwon jongnyue ttara damdangjaga dallayo. meonjeo beonhopyoreul ppopgo gidaryeo juseyo.', vi: 'Tùy loại việc mà người phụ trách khác nhau. Trước hết xin lấy số rồi chờ ạ.' },
      { gram: 'g_goja' },
      { s: 'npc', w: 's_goja' },
      { s: 'npc', ko: '오늘은 어떤 일로 오셨어요?', rom: 'oneureun eotteon illo osyeosseoyo?', vi: 'Hôm nay anh chị đến vì việc gì ạ?' },
      { r: ['s_goja2', ['네, 이사를 해서 주소를 변경하고자 해서 왔어요.', 'ne, isareul haeseo jusoreul byeongyeonghagoja haeseo wasseoyo.', '(sai)', 'Mẫu: V-고자 + động từ chính → 변경하고자 왔어요'], ['네, 이사를 해서 주소를 변경하고자 안 왔어요.', 'ne, isareul haeseo jusoreul byeongyeonghagoja an wasseoyo.', 'Vâng, tôi chuyển nhà nên không đến để đổi địa chỉ.', 'Mâu thuẫn: đã đến rồi']], ok: [0], h: 'Nói: bạn chuyển nhà nên đến để đổi địa chỉ' },
      { learn: ['susuryo', 'gubiseoryu'] },
      { q: 'lp', w: 'susuryo' },
      { q: 'rp', w: 'gubiseoryu' },
      { s: 'npc', ko: '주소 변경은 수수료가 없어요. 대신 구비 서류가 필요해요. 외국인 등록증과 새 집의 계약서를 보여 주세요.', rom: 'juso byeongyeongeun susuryoga eopseoyo. daesin gubi seoryuga piryohaeyo. oegugin deungnokjeunggwa sae jibui gyeyakseoreul boyeo juseyo.', vi: 'Đổi địa chỉ thì không mất lệ phí. Thay vào đó cần giấy tờ kèm theo. Cho tôi xem thẻ người nước ngoài và hợp đồng nhà mới.' },
      { learn: ['wiimjang'] },
      { q: 'rp', w: 'wiimjang' },
      { gram: 'g_eumeuro' },
      { s: 'npc', w: 's_eumeuro' },
      { s: 'npc', ko: '아, 계약서를 안 가지고 오셨네요. 계약서가 없으면 오늘은 접수가 어려워요.', rom: 'a, gyeyakseoreul an gajigo osyeonneyo. gyeyakseoga eopseumyeon oneureun jeopsuga eoryeowoyo.', vi: 'À, anh chị không mang hợp đồng. Không có hợp đồng thì hôm nay khó nhận hồ sơ.' },
      { r: ['s_eumeuro2', ['알겠습니다. 오늘은 서류가 부족하므로 지금 바로 접수해 주세요.', 'algetseumnida. oneureun seoryuga bujokameuro jigeum baro jeopsuhae juseyo.', 'Tôi hiểu rồi. Hôm nay giấy tờ còn thiếu nên hãy nhận hồ sơ ngay bây giờ.', 'Vô lý: thiếu giấy tờ thì không nhận được'], ['알겠습니다. 오늘은 서류가 부족하니까므로 내일 다시 오겠습니다.', 'algetseumnida. oneureun seoryuga bujokanikkameuro naeil dasi ogetseumnida.', '(sai)', 'Mẫu: -(으)므로 gắn thẳng vào gốc: 부족하므로']], ok: [0], h: 'Nói: hôm nay giấy tờ còn thiếu nên mai bạn sẽ quay lại' },
      { learn: ['balgeup', 'jeungmyeongseo'] },
      { q: 'lp', w: 'balgeup' },
      { q: 'rp', w: 'jeungmyeongseo' },
      { s: 'npc', ko: '아, 그리고 증명서가 필요하시면 꼭 창구에 오지 않으셔도 돼요.', rom: 'a, geurigo jeungmyeongseoga piryohasimyeon kkok changgue oji aneusyeodo dwaeyo.', vi: 'À, còn nếu cần giấy chứng nhận thì không nhất thiết phải ra quầy đâu.' },
      { learn: ['muninbalgeupgi', 'cheori'] },
      { q: 'lp', w: 'muninbalgeupgi' },
      { q: 'rp', w: 'cheori' },
      { s: 'npc', w: 's_balgeup' },
      { s: 'npc', w: 's_cheori' },
      { q: 'build', w: 's_goja2', tiles: ['네,', '이사를', '해서', '주소를', '변경하고자', '왔어요.'], extra: ['변경하고'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[민원실 이용 안내]\n· 운영 시간: 평일 오전 9시 ~ 오후 6시\n· 점심시간(12시 ~ 1시)에도 접수합니다.\n· 대리인이 신청하는 경우 위임장과 신분증이 필요합니다.\n· 주말에는 1층 무인 발급기만 이용할 수 있습니다.', ch: ['Cuối tuần chỉ dùng được máy tự động tầng 1', 'Giờ nghỉ trưa không nhận hồ sơ', 'Người được ủy quyền không cần giấy tờ gì', 'Phòng tiếp dân mở cả thứ Bảy'], a: 0, vi: '주말에는 1층 무인 발급기만 이용할 수 있습니다 = cuối tuần chỉ dùng được máy cấp giấy tờ tự động tầng 1; 대리인 = người được ủy quyền', pv: '[Hướng dẫn phòng tiếp dân] Giờ làm việc: ngày thường 9 giờ sáng – 6 giờ chiều. Giờ nghỉ trưa (12 giờ – 1 giờ) vẫn nhận hồ sơ. Người khác nộp thay thì cần giấy ủy quyền và giấy tờ tùy thân. Cuối tuần chỉ dùng được máy cấp giấy tờ tự động ở tầng 1.' },
      { q: 'mc', ins: 'Nghe: vì sao người nói phải quay lại phòng tiếp dân?', audio: '저는 회사 일 때문에 증명서가 필요해서 어제 민원실에 갔어요. 그런데 신분증을 집에 두고 가서 발급받지 못했어요. 그래서 오늘 아침에 신분증을 가지고 다시 갔어요.', ch: ['Vì quên mang giấy tờ tùy thân', 'Vì phòng tiếp dân đóng cửa', 'Vì máy tự động bị hỏng', 'Vì người phụ trách đi vắng'], a: 0, vi: '신분증을 집에 두고 가서 발급받지 못했어요 = để quên giấy tờ tùy thân ở nhà nên không được cấp', pv: 'Tôi cần giấy chứng nhận cho việc ở công ty nên hôm qua đã đến phòng tiếp dân. Nhưng tôi để quên giấy tờ tùy thân ở nhà nên không được cấp. Vì vậy sáng nay tôi mang giấy tờ tùy thân đến lại.' },
      { q: 'type', w: 'minwon' },
      { q: 'dict', w: 'wiimjang' },
      { s: 'npc', ko: '내일 계약서를 가지고 오시면 바로 처리해 드릴게요.', rom: 'naeil gyeyakseoreul gajigo osimyeon baro cheorihae deurilgeyo.', vi: 'Mai anh chị mang hợp đồng đến là tôi giải quyết ngay.' },
      { r: [['네, 친절하게 설명해 주셔서 감사합니다.', 'ne, chinjeolhage seolmyeonghae jusyeoseo gamsahamnida.', 'Vâng, cảm ơn chị đã giải thích tận tình.'], ['네, 다음 달에 올게요. 급하지 않아요.', 'ne, daeum dare olgeyo. geuphaji anayo.', 'Vâng, tháng sau tôi sẽ đến. Không gấp đâu.', 'Chị ấy hẹn ngày mai'], 'aniyo'], ok: [0], h: 'Cảm ơn chị ấy đã giải thích tận tình' }
    ]
  },
  joseonera: {
    npc: 'palacehan',
    steps: [
      { s: 'npc', ko: '광화문에 오신 걸 환영합니다. 저는 경복궁 해설사 한상우예요. 눈 오는 궁궐은 정말 아름답지요?', rom: 'gwanghwamune osin geol hwanyeonghamnida. jeoneun gyeongbokgung haeseolsa hansanguyeyo. nun oneun gunggworeun jeongmal areumdapjiyo?', vi: 'Chào mừng bạn đến Gwanghwamun. Tôi là Han Sangwoo, hướng dẫn viên cung Gyeongbokgung. Cung điện trong tuyết đẹp thật nhỉ?' },
      { learn: ['joseonsidae', 'imgeum'] },
      { q: 'lp', w: 'joseonsidae' },
      { q: 'rp', w: 'imgeum' },
      { s: 'npc', ko: '경복궁은 조선 시대에 처음 지은 궁궐이에요. 임금이 살면서 나랏일을 보던 곳이지요.', rom: 'gyeongbokgungeun joseon sidaee cheoeum jieun gunggworieyo. imgeumi salmyeonseo naratireul bodeon gosijiyo.', vi: 'Gyeongbokgung là cung điện xây đầu tiên thời Joseon. Là nơi vua vừa ở vừa lo việc nước.' },
      { learn: ['baekseong', 'changje'] },
      { q: 'lp', w: 'baekseong' },
      { q: 'rp', w: 'changje' },
      { s: 'npc', w: 's_changje' },
      { r: [['그래서 광장에 세종대왕 동상이 있군요.', 'geuraeseo gwangjange sejongdaewang dongsangi itgunyo.', 'Thì ra vì vậy mà ở quảng trường có tượng vua Sejong.'], ['한글은 중국에서 만들었어요?', 'hangeureun junggugeseo mandeureosseoyo?', 'Chữ Hangul được làm ở Trung Quốc ạ?', 'Ông vừa nói vua Sejong sáng tạo ra Hangul'], 'aniyo'], ok: [0], h: 'Nói: thì ra vì vậy mà quảng trường có tượng vua Sejong' },
      { learn: ['eopjeok'] },
      { q: 'rp', w: 'eopjeok' },
      { gram: 'g_yamallo' },
      { s: 'npc', w: 's_yamallo' },
      { learn: ['chimnyak', 'geobukseon'] },
      { q: 'lp', w: 'chimnyak' },
      { q: 'rp', w: 'geobukseon' },
      { s: 'npc', ko: '세종대왕 동상 앞에는 이순신 장군 동상이 있어요. 장군은 거북선을 만들어 바다로 침략해 온 적을 물리쳤어요.', rom: 'sejongdaewang dongsang apeneun isunsin janggun dongsangi isseoyo. jangguneun geobukseoneul mandeureo badaro chimnyakae on jeogeul mullicheosseoyo.', vi: 'Phía trước tượng vua Sejong là tượng đô đốc Yi Sun-sin. Ông đã đóng thuyền rùa, đánh lui quân giặc xâm lược từ biển.' },
      { r: ['s_yamallo2', ['네, 이순신 장군이야말로 나라를 침략한 영웅이네요.', 'ne, isunsin jangguniyamallo narareul chimnyakan yeongungineyo.', 'Vâng, chính đô đốc Yi Sun-sin là anh hùng đã xâm lược đất nước.', 'Sai nghĩa: ông giữ nước, không xâm lược'], ['네, 이순신 장군야말로 나라를 지킨 영웅이네요.', 'ne, isunsin janggunyamallo narareul jikin yeongungineyo.', '(sai)', 'Mẫu: sau patchim dùng 이야말로 → 장군이야말로']], ok: [0], h: 'Nói: chính đô đốc Yi Sun-sin mới là người anh hùng giữ nước' },
      { learn: ['sillok'] },
      { q: 'rp', w: 'sillok' },
      { s: 'npc', ko: '조선 시대에는 임금이 한 일을 날마다 자세히 적어서 실록으로 남겼어요. 임금도 그 기록을 마음대로 볼 수 없었대요.', rom: 'joseon sidaeeneun imgeumi han ireul nalmada jasehi jeogeoseo sillogeuro namgyeosseoyo. imgeumdo geu girogeul maeumdaero bol su eopseotdaeyo.', vi: 'Thời Joseon, việc vua làm được ghi chép tỉ mỉ mỗi ngày rồi để lại thành biên niên sử. Nghe nói ngay cả vua cũng không được tùy ý xem những ghi chép đó.' },
      { gram: 'g_gie' },
      { s: 'npc', w: 's_gie' },
      { s: 'npc', ko: '실록이 500년 동안의 일을 기록해 두었어요. 이 기록 덕분에 무엇을 알 수 있을까요?', rom: 'sillogi obaengnyeon donganui ireul girokae dueosseoyo. i girok deokbune mueoseul al su isseulkkayo?', vi: 'Biên niên sử đã ghi lại sự việc suốt 500 năm. Nhờ những ghi chép này ta biết được gì nhỉ?' },
      { r: ['s_gie2', ['네, 그런 기록이 남아 있기에 옛날 일을 전혀 알 수 없군요.', 'ne, geureon girogi nama itgie yennal ireul jeonhyeo al su eopgunyo.', 'Vâng, vì những ghi chép như thế còn lại nên ta hoàn toàn không biết chuyện xưa.', 'Ngược ý: nhờ ghi chép mới biết'], ['네, 그런 기록이 남아 있었기에서 옛날 일을 자세히 알 수 있군요.', 'ne, geureon girogi nama isseotgieseo yennal ireul jasehi al su itgunyo.', '(sai)', 'Mẫu: -기에 không thêm 서']], ok: [0], h: 'Nói: vì những ghi chép đó còn lại nên ta biết rõ chuyện xưa' },
      { learn: ['bogwon'] },
      { q: 'lp', w: 'bogwon' },
      { s: 'npc', w: 's_bogwon' },
      { q: 'build', w: 's_yamallo', tiles: ['한글이야말로', '세종대왕의', '가장', '큰', '업적이라고', '할', '수', '있어요.'], extra: ['한글야말로'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[경복궁 관람 안내]\n· 관람 시간: 오전 9시 ~ 오후 5시 (겨울)\n· 매주 화요일은 쉽니다.\n· 한복을 입으면 무료로 들어갈 수 있습니다.\n· 수문장 교대식: 오전 10시, 오후 2시', ch: ['Mặc hanbok thì được vào miễn phí', 'Cung mở cửa mọi ngày trong tuần', 'Mùa đông cung mở đến 9 giờ tối', 'Lễ đổi gác chỉ có buổi tối'], a: 0, vi: '한복을 입으면 무료로 들어갈 수 있습니다 = mặc hanbok thì vào miễn phí; 매주 화요일은 쉽니다 = thứ Ba hằng tuần nghỉ', pv: '[Hướng dẫn tham quan cung Gyeongbokgung] Giờ tham quan: 9 giờ sáng – 5 giờ chiều (mùa đông). Thứ Ba hằng tuần nghỉ. Mặc hanbok thì vào miễn phí. Lễ đổi gác: 10 giờ sáng, 2 giờ chiều.' },
      { q: 'mc', ins: 'Nghe: người nói thích điều gì nhất ở vua Sejong?', audio: '저는 세종대왕을 가장 존경해요. 한글을 만드신 것도 대단하지만, 저는 신분이 낮은 장영실 같은 사람도 능력만 있으면 일을 맡기셨다는 점이 제일 멋있다고 생각해요.', ch: ['Giao việc cho người có tài dù thân phận thấp', 'Xây nhiều cung điện lớn', 'Đánh thắng nhiều trận chiến', 'Viết biên niên sử mỗi ngày'], a: 0, vi: '신분이 낮은 … 사람도 능력만 있으면 일을 맡기셨다 = dù thân phận thấp, chỉ cần có tài là vua giao việc', pv: 'Tôi kính trọng vua Sejong nhất. Sáng tạo chữ Hangul đã là phi thường, nhưng tôi nghĩ điều tuyệt nhất là ngay cả người thân phận thấp như Jang Yeong-sil, chỉ cần có tài là vua giao việc.' },
      { q: 'type', w: 'imgeum' },
      { q: 'dict', w: 'baekseong' },
      { s: 'npc', ko: '이제 수문장 교대식이 곧 시작해요. 광화문 앞에서 꼭 보고 가세요.', rom: 'ije sumunjang gyodaesigi got sijakaeyo. gwanghwamun apeseo kkok bogo gaseyo.', vi: 'Lễ đổi gác sắp bắt đầu rồi. Nhất định xem trước cổng Gwanghwamun rồi hãy về nhé.' },
      { r: [['네, 재미있는 설명 정말 감사합니다!', 'ne, jaemiinneun seolmyeong jeongmal gamsahamnida!', 'Vâng, cảm ơn chú rất nhiều vì phần giới thiệu thú vị!'], ['아니요, 역사는 하나도 재미없었어요.', 'aniyo, yeoksaneun hanado jaemieopseosseoyo.', 'Không, lịch sử chẳng thú vị chút nào.', 'Hãy cảm ơn chú ấy'], 'aniyo'], ok: [0], h: 'Cảm ơn chú ấy vì phần giới thiệu thú vị' }
    ]
  },
  winterlove: {
    npc: 'shareoh',
    steps: [
      { s: 'npc', ko: '추운데 와 줘서 고마워요. 저는 나눔 단체에서 일하는 오은숙이에요.', rom: 'chuunde wa jwoseo gomawoyo. jeoneun nanum dancheeseo ilhaneun oeunsugieyo.', vi: 'Trời lạnh mà bạn vẫn đến, cảm ơn nhé. Tôi là Oh Eunsook, làm ở một tổ chức sẻ chia.' },
      { learn: ['nanum', 'mogeum'] },
      { q: 'lp', w: 'nanum' },
      { q: 'rp', w: 'mogeum' },
      { s: 'npc', ko: '겨울마다 광화문 광장에서 나눔 행사를 해요. 저기 빨간 모금함에 모인 돈은 어려운 이웃에게 전해져요.', rom: 'gyeoulmada gwanghwamun gwangjangeseo nanum haengsareul haeyo. jeogi ppalgan mogeumhame moin doneun eoryeoun iusege jeonhaejyeoyo.', vi: 'Mùa đông nào chúng tôi cũng làm sự kiện sẻ chia ở quảng trường Gwanghwamun. Tiền gom ở thùng quyên góp màu đỏ kia sẽ được trao cho những người hàng xóm khó khăn.' },
      { learn: ['yeontan', 'dokgeonoin'] },
      { q: 'lp', w: 'yeontan' },
      { q: 'rp', w: 'dokgeonoin' },
      { s: 'npc', w: 's_yeontan' },
      { s: 'npc', ko: '이번 주말에는 독거노인 댁에 연탄을 배달할 거예요. 혹시 같이 할 수 있어요?', rom: 'ibeon jumareneun dokgeonoin daege yeontaneul baedalhal geoyeyo. hoksi gachi hal su isseoyo?', vi: 'Cuối tuần này chúng tôi sẽ chở than tổ ong đến nhà các cụ sống một mình. Bạn có thể làm cùng không?' },
      { r: [['네, 좋아요. 무거운 것도 잘 들 수 있어요.', 'ne, joayo. mugeoun geotdo jal deul su isseoyo.', 'Vâng, được ạ. Đồ nặng tôi cũng khiêng được.'], ['연탄은 맛있어요?', 'yeontaneun masisseoyo?', 'Than tổ ong có ngon không ạ?', 'Than tổ ong để sưởi, không phải để ăn'], 'aniyo'], ok: [0], h: 'Nhận lời và nói bạn khiêng được đồ nặng' },
      { learn: ['nanbangbi', 'chwiyak'] },
      { q: 'lp', w: 'nanbangbi' },
      { q: 'rp', w: 'chwiyak' },
      { s: 'npc', ko: '겨울에는 난방비 때문에 취약 계층이 특히 힘들어요.', rom: 'gyeoureneun nanbangbi ttaemune chwiyak gyecheungi teuki himdeureoyo.', vi: 'Mùa đông vì tiền sưởi mà nhóm người yếu thế đặc biệt vất vả.' },
      { gram: 'g_majeo' },
      { s: 'npc', w: 's_majeo' },
      { r: ['s_majeo2', ['저런, 이렇게 추운데 난방마저 하시면 정말 힘드시겠어요.', 'jeoreon, ireoke chuunde nanbangmajeo hasimyeon jeongmal himdeusigesseoyo.', 'Trời ơi, lạnh thế này mà đến sưởi cũng có thì các cụ khổ lắm.', 'Thiếu phủ định: phải là 못 하시면'], ['저런, 이렇게 추운데 난방마저가 못 하시면 정말 힘드시겠어요.', 'jeoreon, ireoke chuunde nanbangmajeoga mot hasimyeon jeongmal himdeusigesseoyo.', '(sai)', 'Mẫu: 마저 không thêm 가 → 난방마저']], ok: [0], h: 'Nói: lạnh thế này mà đến sưởi ấm cũng không được thì các cụ khổ lắm' },
      { learn: ['huwon', 'onjeong'] },
      { q: 'lp', w: 'huwon' },
      { q: 'rp', w: 'onjeong' },
      { s: 'npc', ko: '매달 조금씩 후원해 주시는 분들의 온정 덕분에 우리 단체가 일할 수 있어요.', rom: 'maedal jogeumssik huwonhae jusineun bundeurui onjeong deokbune uri danchega ilhal su isseoyo.', vi: 'Nhờ tấm lòng ấm áp của những người ủng hộ mỗi tháng một ít mà tổ chức chúng tôi mới hoạt động được.' },
      { gram: 'g_deuthada' },
      { s: 'npc', w: 's_deuthada' },
      { s: 'npc', ko: '왜 그런 것 같아요?', rom: 'wae geureon geot gatayo?', vi: 'Bạn nghĩ vì sao vậy?' },
      { r: ['s_deuthada2', ['물가가 많이 올라서 다들 여유가 많은 듯해요.', 'mulgaga mani ollaseo dadeul yeoyuga maneun deutaeyo.', 'Hình như vật giá tăng nhiều nên ai cũng dư dả.', 'Ngược ý: vật giá tăng thì khó khăn hơn'], ['물가가 많이 올라서 다들 여유가 없을 듯해서요.', 'mulgaga mani ollaseo dadeul yeoyuga eopseul deutaeseoyo.', '(sai)', 'Nói về hiện tại: 없는 듯해요']], ok: [0], h: 'Nói: hình như vật giá tăng nhiều nên ai cũng không dư dả' },
      { learn: ['dongcham'] },
      { q: 'lp', w: 'dongcham' },
      { s: 'npc', w: 's_dongcham' },
      { q: 'build', w: 's_majeo', tiles: ['난방비가', '올라서', '연탄마저', '사기', '힘든', '어르신이', '많아요.'], extra: ['연탄마저가'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[연탄 나눔 봉사자 모집]\n· 날짜: 12월 20일(토) 오전 10시\n· 장소: 광화문역 2번 출구 앞에 모여서 함께 이동\n· 준비물: 장갑은 단체에서 드립니다. 편한 옷을 입고 오세요.\n· 신청: 12월 15일까지 홈페이지에서', ch: ['Găng tay do tổ chức phát', 'Tình nguyện viên phải tự mang găng tay', 'Đăng ký trực tiếp vào ngày 20/12', 'Tập trung ở cửa ra số 1'], a: 0, vi: '장갑은 단체에서 드립니다 = găng tay do tổ chức phát; 신청: 12월 15일까지 = đăng ký đến ngày 15/12', pv: '[Tuyển tình nguyện viên sẻ chia than tổ ong] Ngày: thứ Bảy 20/12, 10 giờ sáng. Địa điểm: tập trung trước cửa ra số 2 ga Gwanghwamun rồi cùng di chuyển. Chuẩn bị: găng tay do tổ chức phát, hãy mặc quần áo thoải mái. Đăng ký: trên trang web đến ngày 15/12.' },
      { q: 'mc', ins: 'Nghe: người nói đã làm gì với tiền tiết kiệm?', audio: '저는 대학생이라서 돈이 많지 않아요. 그래도 한 달 동안 커피를 사 마시는 대신 돈을 모았어요. 그 돈으로 오늘 광장에 있는 모금함에 기부했어요. 작은 돈이지만 마음이 정말 따뜻해졌어요.', ch: ['Bỏ vào thùng quyên góp ở quảng trường', 'Mua cà phê cho bạn bè', 'Mua than tổ ong cho nhà mình', 'Gửi tiết kiệm ở ngân hàng'], a: 0, vi: '그 돈으로 오늘 광장에 있는 모금함에 기부했어요 = hôm nay đã dùng số tiền đó quyên góp vào thùng ở quảng trường', pv: 'Tôi là sinh viên nên không có nhiều tiền. Dù vậy, suốt một tháng tôi đã để dành tiền thay vì mua cà phê. Hôm nay tôi dùng số tiền đó quyên góp vào thùng ở quảng trường. Tuy là số tiền nhỏ nhưng lòng tôi ấm hẳn lên.' },
      { q: 'type', w: 'yeontan' },
      { q: 'dict', w: 'nanum' },
      { s: 'npc', ko: '그럼 토요일 아침에 광장에서 만나요. 따뜻하게 입고 오세요!', rom: 'geureom toyoil achime gwangjangeseo mannayo. ttatteuthage ipgo oseyo!', vi: 'Vậy sáng thứ Bảy gặp nhau ở quảng trường nhé. Mặc thật ấm vào!' },
      { r: [['네, 친구들한테도 같이 동참하자고 할게요!', 'ne, chingudeulhantedo gachi dongchamhajago halgeyo!', 'Vâng, tôi sẽ rủ cả bạn bè cùng tham gia!'], ['네, 그런데 저는 안 갈 거예요.', 'ne, geureonde jeoneun an gal geoyeyo.', 'Vâng, nhưng tôi sẽ không đi.', 'Bạn đã nhận lời đi cùng'], 'aniyo'], ok: [0], h: 'Hứa sẽ rủ cả bạn bè cùng tham gia' }
    ]
  }
});

Object.assign(GRAMMAR, {
  g_gaunde: {
    r: 'gwanghwamun', title: '-(으)ㄴ/는 가운데', mean: 'trong lúc, giữa lúc (trang trọng)',
    rows: [['폭설이 내리는 가운데 행사가 열렸습니다', 'pokseori naerineun gaunde haengsaga yeollyeotseumnida', 'Giữa lúc tuyết rơi dày, sự kiện đã được tổ chức'], ['많은 시민이 지켜보는 가운데 행사가 시작됐어요', 'maneun simini jikyeoboneun gaunde haengsaga sijakdwaesseoyo', 'Sự kiện bắt đầu trong lúc nhiều người dân đứng xem'], ['바쁘신 가운데 와 주셔서 감사합니다', 'bappeusin gaunde wa jusyeoseo gamsahamnida', 'Cảm ơn quý vị đã đến dù đang bận rộn'], ['추위가 계속되는 가운데 감기 환자가 늘고 있습니다', 'chuwiga gyesokdoeneun gaunde gamgi hwanjaga neulgo itseumnida', 'Trong lúc trời lạnh kéo dài, số người bị cảm đang tăng'], ['경기가 어려운 가운데 기부가 늘었습니다', 'gyeonggiga eoryeoun gaunde gibuga neureotseumnida', 'Giữa lúc kinh tế khó khăn, quyên góp lại tăng']],
    text: 'Nói một việc xảy ra trong bối cảnh, hoàn cảnh của vế trước. Hay gặp trong tin tức, bài phát biểu. Động từ: -는 가운데 (내리는 가운데, 지켜보는 가운데); tính từ: -(으)ㄴ 가운데 (어려운 가운데, 바쁘신 가운데). Nghĩa gần -는 중에, -는 동안 nhưng trang trọng hơn.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '비가 (  ) 축제가 예정대로 열렸습니다.', ch: ['오는 가운데', '온다고 해서', '오고자', '오므로'], a: 0, vi: 'Trong lúc trời mưa → 오는 가운데', pv: '(  ) lễ hội vẫn diễn ra theo kế hoạch.', chv: ['giữa lúc trời mưa', 'không phải cứ vì mưa', 'nhằm để mưa', 'vì mưa (văn viết)'] },
      { ins: '“Cảm ơn quý vị đã đến dù đang bận” nói thế nào?', ch: ['바쁘신 가운데 와 주셔서 감사합니다.', '바쁘시는 가운데 와 주셔서 감사합니다.', '바쁘신 가운데를 와 주셔서 감사합니다.', '한가하신 가운데 와 주셔서 감사합니다.'], a: 0, vi: 'Tính từ → -(으)ㄴ 가운데: 바쁘신 가운데', chv: ['Cảm ơn quý vị đã đến dù đang bận.', 'sai: tính từ dùng -(으)ㄴ', 'sai: bỏ 를', 'Cảm ơn đã đến lúc đang rảnh (sai ý)'] }
    ]
  },
  g_dagohaeseo: {
    r: 'gwanghwamun', title: '-(ㄴ/는)다고 해서', mean: 'không phải cứ vì … mà …',
    rows: [['조회 수가 많다고 해서 다 사실인 건 아니에요', 'johoe suga mantago haeseo da sasirin geon anieyo', 'Không phải cứ lượt xem nhiều là đều là sự thật'], ['유명한 사람이 말했다고 해서 무조건 믿으면 안 돼요', 'yumyeonghan sarami malhaetdago haeseo mujogeon mideumyeon an dwaeyo', 'Không thể cứ vì người nổi tiếng nói mà tin ngay'], ['비싸다고 해서 다 좋은 건 아니에요', 'bissadago haeseo da joeun geon anieyo', 'Không phải cứ đắt là tốt'], ['한국 사람이라고 해서 다 김치를 좋아하는 건 아니에요', 'hanguk saramirago haeseo da gimchireul joahaneun geon anieyo', 'Không phải cứ là người Hàn là ai cũng thích kim chi'], ['한 번 실패했다고 해서 포기하지 마세요', 'han beon silpaehaetdago haeseo pogihaji maseyo', 'Đừng vì thất bại một lần mà bỏ cuộc']],
    text: 'Nói lý do ở vế trước không đủ để dẫn đến kết luận ở vế sau. Vế sau thường là phủ định: -는 건 아니에요, -(으)면 안 돼요, -지 마세요. Gắn như câu tường thuật: tính từ -다고 해서 (많다고 해서), động từ -ㄴ/는다고 해서 (먹는다고 해서), quá khứ -았/었다고 해서 (말했다고 해서), danh từ -(이)라고 해서 (한국 사람이라고 해서).',
    drill: [
      { ins: 'Chọn từ đúng', ko: '얼굴이 (  ) 성격도 좋은 건 아니에요.', ch: ['예쁘다고 해서', '예쁜 가운데', '예쁘고자', '예쁘기에'], a: 0, vi: 'Không phải cứ đẹp mà tính cũng tốt → 예쁘다고 해서', pv: 'Không phải cứ (  ) là tính cách cũng tốt.', chv: ['cứ vì đẹp', 'giữa lúc đẹp', 'nhằm để đẹp', 'vì đẹp (văn viết)'] },
      { ins: '“Đừng vì thi trượt một lần mà bỏ cuộc” nói thế nào?', ch: ['시험에 한 번 떨어졌다고 해서 포기하지 마세요.', '시험에 한 번 떨어졌다고 해서 꼭 포기하세요.', '시험에 한 번 떨어진다고 해서서 포기하지 마세요.', '시험에 한 번 떨어졌다가 해서 포기하지 마세요.'], a: 0, vi: 'Việc đã xảy ra → -았/었다고 해서; vế sau phủ định', chv: ['Đừng vì thi trượt một lần mà bỏ cuộc.', 'Vì trượt một lần thì nhất định hãy bỏ cuộc (ngược ý)', 'sai: thừa 서', 'sai: phải là 떨어졌다고'] }
    ]
  },
  g_goja: {
    r: 'gwanghwamun', title: '-고자', mean: 'để, nhằm (trang trọng)',
    rows: [['주소를 변경하고자 왔습니다', 'jusoreul byeongyeonghagoja watseumnida', 'Tôi đến để đổi địa chỉ'], ['외국인 주민을 돕고자 이 창구를 만들었어요', 'oegugin jumineul dopgoja i changgureul mandeureosseoyo', 'Lập quầy này nhằm giúp người nước ngoài cư trú'], ['증명서를 발급받고자 합니다', 'jeungmyeongseoreul balgeupbatgoja hamnida', 'Tôi muốn được cấp giấy chứng nhận'], ['더 많이 배우고자 대학원에 진학했어요', 'deo mani baeugoja daehagwone jinhakaesseoyo', 'Tôi học lên cao học để học được nhiều hơn'], ['환경을 보호하고자 일회용품을 줄이고 있습니다', 'hwangyeongeul bohohagoja ilhoeyongpumeul jurigo itseumnida', 'Chúng tôi đang giảm đồ dùng một lần nhằm bảo vệ môi trường']],
    text: 'Nói mục đích, ý định một cách trang trọng: trong văn bản, phát biểu, khi làm thủ tục. Gắn -고자 vào gốc động từ: 변경하다 → 변경하고자, 돕다 → 돕고자. -고자 하다 = muốn, định (trang trọng của -(으)려고 하다). Nghĩa như -(으)려고 nhưng hai vế cùng chủ ngữ và hợp với văn phong lịch sự.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '여권을 다시 (  ) 합니다. 어떻게 하면 되나요?', ch: ['발급받고자', '발급받은 가운데', '발급받기에', '발급받으므로'], a: 0, vi: 'Muốn được cấp lại (trang trọng) → 발급받고자 합니다', pv: 'Tôi (  ) hộ chiếu. Phải làm thế nào ạ?', chv: ['muốn được cấp lại', 'giữa lúc được cấp', 'vì được cấp', 'vì được cấp (văn viết)'] },
      { ins: '“Tôi đến để hỏi về học bổng” nói trang trọng thế nào?', ch: ['장학금에 대해 문의하고자 왔습니다.', '장학금에 대해 문의하고자서 왔습니다.', '장학금에 대해 문의하므로 왔습니다.', '장학금에 대해 문의한다고 해서 왔습니다.'], a: 0, vi: 'Mục đích (trang trọng) → -고자', chv: ['Tôi đến để hỏi về học bổng.', 'sai: bỏ 서', 'Vì hỏi nên tôi đến (sai nghĩa mục đích)', 'Không phải cứ vì hỏi mà đến (sai)'] }
    ]
  },
  g_eumeuro: {
    r: 'gwanghwamun', title: '-(으)므로', mean: 'vì … nên (văn viết, trang trọng)',
    rows: [['위임장이 필요하므로 미리 준비해 주십시오', 'wiimjangi piryohameuro miri junbihae jusipsio', 'Vì cần giấy ủy quyền nên xin chuẩn bị trước'], ['서류가 부족하므로 내일 다시 오겠습니다', 'seoryuga bujokameuro naeil dasi ogetseumnida', 'Vì giấy tờ còn thiếu nên mai tôi sẽ quay lại'], ['길이 미끄러우므로 조심하시기 바랍니다', 'giri mikkeureoumeuro josimhasigi baramnida', 'Vì đường trơn nên xin cẩn thận'], ['점심시간에도 접수하므로 편하게 오세요', 'jeomsimsiganedo jeopsuhameuro pyeonhage oseyo', 'Vì giờ trưa vẫn nhận hồ sơ nên cứ đến thoải mái'], ['공사 중이므로 출입을 금합니다', 'gongsa jungimeuro churibeul geumhamnida', 'Vì đang thi công nên cấm vào']],
    text: 'Nêu lý do trong văn viết, thông báo, phát biểu trang trọng. Gắn vào gốc: có patchim -으므로 (있으므로), không patchim hoặc ㄹ -므로 (필요하므로, 만들므로); danh từ: -(이)므로 (공사 중이므로). Nghĩa như -기 때문에, -(으)니까 nhưng cứng hơn; ít dùng trong nói chuyện thường ngày.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '눈이 많이 와서 길이 (  ) 천천히 운전하십시오.', ch: ['미끄러우므로', '미끄럽므로', '미끄러운 가운데서', '미끄럽고자'], a: 0, vi: '미끄럽다 (gốc ㅂ) → 미끄러우므로', pv: 'Tuyết rơi nhiều nên đường (  ) xin lái xe chậm.', chv: ['vì trơn', 'sai: gốc ㅂ đổi thành 우', 'sai', 'nhằm để trơn'] },
      { ins: 'Câu thông báo nào đúng?', ch: ['오늘은 공사 중이므로 엘리베이터를 이용할 수 없습니다.', '오늘은 공사 중므로 엘리베이터를 이용할 수 없습니다.', '오늘은 공사 중이므로서 엘리베이터를 이용할 수 없습니다.', '오늘은 공사 중이고자 엘리베이터를 이용할 수 없습니다.'], a: 0, vi: 'Danh từ có patchim → N이므로', chv: ['Hôm nay đang thi công nên không dùng được thang máy.', 'sai: thiếu 이', 'sai: thừa 서', 'sai: -고자 là mục đích'] }
    ]
  },
  g_yamallo: {
    r: 'gwanghwamun', title: 'N(이)야말로', mean: 'chính … mới là, … mới thật sự là',
    rows: [['한글이야말로 세종대왕의 가장 큰 업적이에요', 'hangeuriyamallo sejongdaewangui gajang keun eopjeogieyo', 'Chính chữ Hangul mới là thành tựu lớn nhất của vua Sejong'], ['이순신 장군이야말로 나라를 지킨 영웅이에요', 'isunsin jangguniyamallo narareul jikin yeongungieyo', 'Chính đô đốc Yi Sun-sin mới là người anh hùng giữ nước'], ['겨울이야말로 경복궁이 가장 아름다운 계절이에요', 'gyeouriyamallo gyeongbokgungi gajang areumdaun gyejeorieyo', 'Mùa đông mới là mùa cung Gyeongbokgung đẹp nhất'], ['건강이야말로 가장 큰 재산이에요', 'geongangiyamallo gajang keun jaesanieyo', 'Sức khỏe mới là tài sản lớn nhất'], ['저야말로 감사합니다', 'jeoyamallo gamsahamnida', 'Chính tôi mới phải cảm ơn ạ']],
    text: 'Nhấn mạnh danh từ đứng trước: chính nó, chứ không phải cái khác, mới đúng là như vậy. Gắn sau danh từ: có patchim 이야말로 (한글이야말로, 장군이야말로), không patchim 야말로 (저야말로). 저야말로 감사합니다 / 죄송합니다 = chính tôi mới phải cảm ơn / xin lỗi (đáp lại lời người khác).',
    drill: [
      { ins: 'Chọn từ đúng', ko: '가: 도와주셔서 고마워요.\n나: 아니에요, (  ) 고마워요.', ch: ['저야말로', '저이야말로', '저마저', '저라고 해서'], a: 0, vi: 'Đáp lại lời cảm ơn: chính tôi mới phải cảm ơn → 저야말로', pv: 'A: Cảm ơn chị đã giúp.  B: Không đâu, (  ) mới phải cảm ơn.', chv: ['chính tôi', 'sai: 저 không có patchim', 'đến cả tôi', 'không phải cứ vì là tôi'] },
      { ins: '“Chính sức khỏe mới là quan trọng nhất” nói thế nào?', ch: ['건강이야말로 가장 중요해요.', '건강야말로 가장 중요해요.', '건강이야말로 가장 안 중요해요.', '건강이야말로서 가장 중요해요.'], a: 0, vi: '건강 có patchim → 건강이야말로', chv: ['Chính sức khỏe mới là quan trọng nhất.', 'sai: có patchim phải dùng 이야말로', 'Chính sức khỏe là không quan trọng nhất (sai)', 'sai: thừa 서'] }
    ]
  },
  g_gie: {
    r: 'gwanghwamun', title: '-기에', mean: 'vì … nên (văn viết)',
    rows: [['백성을 아끼는 마음이 컸기에 지금도 존경을 받아요', 'baekseongeul akkineun maeumi keotgie jigeumdo jongyeongeul badayo', 'Vì lòng thương dân rất lớn nên đến nay vẫn được kính trọng'], ['기록이 남아 있기에 옛날 일을 알 수 있어요', 'girogi nama itgie yennal ireul al su isseoyo', 'Vì ghi chép còn lại nên ta biết được chuyện xưa'], ['날씨가 춥기에 따뜻한 차를 준비했어요', 'nalssiga chupgie ttatteutan chareul junbihaesseoyo', 'Vì trời lạnh nên tôi đã chuẩn bị trà nóng'], ['길이 막히기에 지하철을 탔어요', 'giri makigie jihacheoreul tasseoyo', 'Vì đường tắc nên tôi đi tàu điện ngầm'], ['좋은 책이기에 친구에게도 추천했어요', 'joeun chaegigie chinguegedo chucheonhaesseoyo', 'Vì là sách hay nên tôi giới thiệu cho cả bạn']],
    text: 'Nêu lý do, căn cứ để làm việc ở vế sau, hay gặp trong văn viết và lời nói trang trọng. Gắn -기에 vào gốc động từ, tính từ: 있다 → 있기에, 춥다 → 춥기에; quá khứ -았/었기에 (컸기에); danh từ -(이)기에 (책이기에). Vế sau không dùng mệnh lệnh, rủ rê (-(으)세요, -(으)ㅂ시다).',
    drill: [
      { ins: 'Chọn từ đúng', ko: '사람이 너무 (  ) 다음에 다시 오기로 했어요.', ch: ['많기에', '많고자', '많은 가운데서', '많기에서'], a: 0, vi: 'Vì đông quá → 많기에', pv: 'Vì người (  ) nên tôi quyết định lần sau quay lại.', chv: ['vì đông', 'nhằm để đông', 'sai', 'sai: thừa 서'] },
      { ins: 'Câu nào đúng?', ch: ['비가 오기에 우산을 가지고 나갔어요.', '비가 오기에 우산을 가지고 나가세요.', '비가 오기에서 우산을 가지고 나갔어요.', '비가 오고자 우산을 가지고 나갔어요.'], a: 0, vi: 'Vế sau của -기에 không dùng mệnh lệnh', chv: ['Vì trời mưa nên tôi mang ô ra ngoài.', 'sai: vế sau là mệnh lệnh', 'sai: thừa 서', 'Nhằm để mưa mà mang ô (sai nghĩa)'] }
    ]
  },
  g_deuthada: {
    r: 'gwanghwamun', title: '-(으)ㄴ/는 듯하다', mean: 'hình như, dường như',
    rows: [['올겨울은 기부하는 사람이 조금 줄어든 듯해요', 'olgyeoureun gibuhaneun sarami jogeum jureodeun deutaeyo', 'Mùa đông năm nay hình như người quyên góp ít đi'], ['다들 여유가 없는 듯해요', 'dadeul yeoyuga eomneun deutaeyo', 'Hình như ai cũng không dư dả'], ['밖에 눈이 오는 듯해요', 'bakke nuni oneun deutaeyo', 'Hình như ngoài trời đang có tuyết'], ['내일은 더 추울 듯해요', 'naeireun deo chuul deutaeyo', 'Hình như mai còn lạnh hơn'], ['그 사람은 이미 집에 간 듯합니다', 'geu sarameun imi jibe gan deutamnida', 'Hình như người đó đã về nhà rồi']],
    text: 'Đoán điều gì đó dựa trên quan sát, nói nhẹ nhàng, không khẳng định. Nghĩa như -(으)ㄴ/는 것 같다 nhưng trang trọng hơn, hay gặp trong văn viết. Động từ hiện tại -는 듯하다 (오는 듯해요), quá khứ -(으)ㄴ 듯하다 (줄어든 듯해요), tương lai -(으)ㄹ 듯하다 (추울 듯해요); tính từ -(으)ㄴ 듯하다 (바쁜 듯해요), 있다/없다 → -는 듯하다.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '하늘이 어두운 걸 보니 곧 비가 (  ).', ch: ['올 듯해요', '오기에요', '오고자 해요', '온다고 해서요'], a: 0, vi: 'Đoán việc sắp xảy ra → -(으)ㄹ 듯해요', pv: 'Thấy trời tối thế này thì hình như sắp (  ).', chv: ['hình như sẽ mưa', 'vì mưa', 'định mưa', 'cứ vì nói mưa'] },
      { ins: '“Hình như anh ấy đang bận” nói thế nào?', ch: ['그분은 지금 바쁜 듯해요.', '그분은 지금 바쁘는 듯해요.', '그분은 지금 바쁠 듯해서 해요.', '그분은 지금 바쁜 듯이야말로요.'], a: 0, vi: 'Tính từ hiện tại → -(으)ㄴ 듯해요: 바쁜 듯해요', chv: ['Hình như anh ấy đang bận.', 'sai: tính từ dùng -(으)ㄴ', 'sai', 'sai'] }
    ]
  },
  g_majeo: {
    r: 'gwanghwamun', title: 'N마저', mean: 'đến cả … (cái cuối cùng còn lại) cũng',
    rows: [['연탄마저 사기 힘든 어르신이 많아요', 'yeontanmajeo sagi himdeun eoreusini manayo', 'Nhiều cụ đến cả than tổ ong cũng khó mua nổi'], ['추운데 난방마저 못 하면 정말 힘들어요', 'chuunde nanbangmajeo mot hamyeon jeongmal himdeureoyo', 'Trời lạnh mà đến sưởi cũng không được thì khổ lắm'], ['비가 오는데 바람마저 불어요', 'biga oneunde barammajeo bureoyo', 'Trời mưa mà đến gió cũng thổi'], ['마지막 희망마저 사라졌어요', 'majimak huimangmajeo sarajyeosseoyo', 'Đến cả hy vọng cuối cùng cũng tan biến'], ['가장 친한 친구마저 이사를 갔어요', 'gajang chinhan chingumajeo isareul gasseoyo', 'Đến cả người bạn thân nhất cũng chuyển đi rồi']],
    text: 'Nói thêm một điều (thường là cái cuối cùng còn lại, hay điều không mong muốn) chồng lên tình huống vốn đã khó khăn. Gắn 마저 thẳng sau danh từ, không thêm 이/가, 을/를: 연탄마저, 바람마저. Gần với N조차 (đã học ở Vùng 24): 조차 nhấn mạnh “đến cái tối thiểu cũng không”, 마저 nhấn mạnh “đến cái cuối cùng còn lại cũng mất”.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '지갑을 잃어버렸는데 휴대폰(  ) 고장이 났어요.', ch: ['마저', '야말로', '이라고 해서', '가운데'], a: 0, vi: 'Mất ví rồi mà đến điện thoại cũng hỏng → 휴대폰마저', pv: 'Tôi đã mất ví mà (  ) điện thoại cũng hỏng.', chv: ['đến cả', 'chính … mới là', 'cứ vì là', 'giữa lúc'] },
      { ins: '“Đến cả em trai tôi cũng đi du học rồi” nói thế nào?', ch: ['남동생마저 유학을 갔어요.', '남동생마저가 유학을 갔어요.', '남동생이마저 유학을 갔어요.', '남동생야말로 유학을 갔어요.'], a: 0, vi: '마저 gắn thẳng sau danh từ', chv: ['Đến cả em trai tôi cũng đi du học rồi.', 'sai: bỏ 가', 'sai: bỏ 이', 'Chính em trai tôi mới đi du học (sai nghĩa)'] }
    ]
  }
});

TESTS.gwanghwamun = [
  { sec: 'nghe', audio: '이 뉴스 정말이에요? 친구가 보내 줬는데요.', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['글쎄요, 친구가 보냈다고 해서 다 사실은 아니니까 출처부터 확인해 봐요.', '뉴스는 아침 7시에 해요.', '친구가 아주 많아요.', '네, 신문을 샀어요.'], a: 0, vi: 'Hỏi tin có thật không → khuyên: -다고 해서 … 출처 확인.', pv: 'Tin này thật không vậy? Bạn tôi gửi cho đấy.', chv: ['Ừm, không phải cứ bạn gửi là thật, xem nguồn trước đã.', 'Bản tin có lúc 7 giờ sáng.', 'Tôi có rất nhiều bạn.', 'Vâng, tôi đã mua báo.'] },
  { sec: 'nghe', audio: '주소를 바꾸려면 어디로 가야 해요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['민원실 3번 창구로 가시면 담당자가 처리해 드릴 거예요.', '주소가 너무 길어요.', '이사를 좋아해요.', '집이 아주 넓어요.'], a: 0, vi: 'Hỏi nơi làm thủ tục → chỉ chỗ: 민원실 창구, 담당자.', pv: 'Muốn đổi địa chỉ thì phải đến đâu ạ?', chv: ['Đến quầy số 3 phòng tiếp dân, người phụ trách sẽ giải quyết.', 'Địa chỉ dài quá.', 'Tôi thích chuyển nhà.', 'Nhà rất rộng.'] },
  { sec: 'nghe', audio: '세종대왕은 왜 이렇게 존경을 받아요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['백성을 위해 한글을 창제했기에 지금도 존경을 받아요.', '동상이 아주 커요.', '광화문은 지하철역 근처에 있어요.', '왕은 궁궐에서 살았어요.'], a: 0, vi: 'Hỏi lý do → -기에.', pv: 'Vì sao vua Sejong được kính trọng đến vậy?', chv: ['Vì đã sáng tạo chữ Hangul cho dân nên đến nay vẫn được kính trọng.', 'Bức tượng rất lớn.', 'Gwanghwamun ở gần ga tàu điện ngầm.', 'Vua sống trong cung điện.'] },
  { sec: 'nghe', audio: '요즘 모금함에 돈이 잘 안 모인다면서요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['네, 물가가 올라서 다들 여유가 없는 듯해요.', '모금함은 빨간색이에요.', '돈을 찾으러 은행에 가요.', '광장이 아주 넓어요.'], a: 0, vi: 'Hỏi tình hình → đoán nguyên nhân: -(으)ㄴ/는 듯해요.', pv: 'Nghe nói dạo này thùng quyên góp gom được ít tiền?', chv: ['Vâng, hình như vật giá tăng nên ai cũng không dư dả.', 'Thùng quyên góp màu đỏ.', 'Tôi đi ngân hàng rút tiền.', 'Quảng trường rất rộng.'] },
  { sec: 'nghe', audio: '경복궁에서 안내 말씀 드립니다. 오늘은 눈이 많이 내려 길이 미끄러우므로 천천히 걸어 주시기 바랍니다. 오후 2시 수문장 교대식은 예정대로 진행되며, 근정전 앞 일부 구역은 눈을 치우는 동안 출입이 제한됩니다.', ins: 'Thông báo nói gì?', ch: ['Lễ đổi gác 2 giờ chiều vẫn diễn ra như kế hoạch', 'Lễ đổi gác bị hủy vì tuyết', 'Cung đóng cửa cả ngày hôm nay', 'Khu trước điện Geunjeongjeon mở cửa bình thường'], a: 0, vi: '수문장 교대식은 예정대로 진행되며 = lễ đổi gác vẫn diễn ra theo kế hoạch; 출입이 제한됩니다 = bị hạn chế ra vào', pv: 'Cung Gyeongbokgung xin thông báo. Hôm nay tuyết rơi nhiều, đường trơn nên xin quý khách đi chậm. Lễ đổi gác lúc 2 giờ chiều vẫn diễn ra theo kế hoạch, một số khu vực trước điện Geunjeongjeon bị hạn chế ra vào trong lúc dọn tuyết.' },
  { sec: 'nghe', audio: '저는 동네 주민센터에서 주말마다 외국인 주민을 돕는 봉사를 하고 있어요. 처음에는 서류 작성만 도와드렸는데, 요즘은 가짜 뉴스 때문에 불안해하는 분들이 많아서 믿을 수 있는 정보를 찾는 방법도 알려 드리고 있어요.', ins: 'Dạo này người nói còn giúp thêm việc gì?', ch: ['Chỉ cách tìm thông tin đáng tin cậy', 'Dạy nấu món ăn Hàn Quốc', 'Viết bài báo về khu phố', 'Cấp giấy tờ thay cho nhân viên'], a: 0, vi: '믿을 수 있는 정보를 찾는 방법도 알려 드리고 있어요 = còn chỉ cách tìm thông tin đáng tin cậy', pv: 'Cuối tuần nào tôi cũng làm tình nguyện giúp người nước ngoài ở ủy ban phường. Lúc đầu tôi chỉ giúp điền giấy tờ, nhưng dạo này nhiều người lo lắng vì tin giả nên tôi còn chỉ cách tìm thông tin đáng tin cậy.' },
  { sec: 'đọc', ko: '[광화문 광장 겨울 행사 안내]\n· 기간: 12월 1일 ~ 1월 31일\n· 빛 축제: 오후 5시 ~ 밤 11시, 무료\n· 나눔 장터: 매주 토요일, 판매 수익금은 전부 기부됩니다.\n· 폭설이 내리는 날에는 나눔 장터를 열지 않습니다.', ins: 'Câu nào đúng?', ch: ['Tiền bán hàng ở chợ sẻ chia được quyên góp hết', 'Ngày tuyết rơi dày chợ sẻ chia vẫn họp', 'Xem lễ hội ánh sáng phải mua vé', 'Chợ sẻ chia họp mỗi ngày'], a: 0, vi: '판매 수익금은 전부 기부됩니다 = tiền lãi bán hàng được quyên góp toàn bộ; 폭설 = tuyết rơi dày', pv: '[Hướng dẫn sự kiện mùa đông ở quảng trường Gwanghwamun] Thời gian: 1/12 – 31/1. Lễ hội ánh sáng: 5 giờ chiều – 11 giờ đêm, miễn phí. Chợ sẻ chia: thứ Bảy hằng tuần, tiền lãi bán hàng được quyên góp toàn bộ. Ngày tuyết rơi dày chợ sẻ chia không họp.' },
  { sec: 'đọc', ko: '가: 오늘 창구에 사람이 많네요.\n나: 네, 연말이라서 증명서를 (    ) 오신 분이 많아요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['발급받고자', '발급받기에', '발급받는 가운데', '발급받았다고 해서'], a: 0, vi: 'Đến để được cấp giấy (mục đích, trang trọng) → -고자.', pv: 'A: Hôm nay quầy đông người nhỉ.  B: Vâng, vì cuối năm nên nhiều người đến (  ) giấy chứng nhận.', chv: ['để được cấp', 'vì được cấp', 'giữa lúc được cấp', 'không phải cứ vì đã được cấp'] },
  { sec: 'đọc', ko: '가: 오늘 정말 춥네요.\n나: 네, 눈도 많이 오는데 바람(    ) 세게 불어서 더 추워요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['마저', '야말로', '이라고 해서', '이므로'], a: 0, vi: 'Tuyết đã rơi nhiều mà đến gió cũng thổi mạnh → 바람마저.', pv: 'A: Hôm nay lạnh thật.  B: Vâng, tuyết rơi nhiều mà (  ) gió cũng thổi mạnh nên càng lạnh.', chv: ['đến cả', 'chính … mới là', 'cứ vì là', 'vì là (văn viết)'] },
  { sec: 'đọc', ko: '광화문 광장에는 세종대왕 동상과 이순신 장군 동상이 있다. 세종대왕은 백성이 쉽게 글을 읽고 쓰도록 한글을 만들었고, 이순신 장군은 거북선으로 나라를 지켰다. 광장 아래에는 두 사람의 업적을 소개하는 작은 전시관도 있다. 겨울에는 광장에서 빛 축제가 열리고, 어려운 이웃을 돕는 나눔 행사도 있어서 많은 시민이 찾는다.', ins: 'Câu nào đúng với đoạn văn?', ch: ['Dưới quảng trường có nhà trưng bày giới thiệu công lao của hai người', 'Tượng vua Sejong nằm ở cung Gyeongbokgung', 'Đô đốc Yi Sun-sin sáng tạo chữ Hangul', 'Mùa đông quảng trường không có sự kiện nào'], a: 0, vi: '광장 아래에는 두 사람의 업적을 소개하는 작은 전시관도 있다 = dưới quảng trường còn có nhà trưng bày nhỏ giới thiệu công lao của hai người', pv: 'Ở quảng trường Gwanghwamun có tượng vua Sejong và tượng đô đốc Yi Sun-sin. Vua Sejong đã làm ra chữ Hangul để dân chúng dễ đọc và viết, đô đốc Yi Sun-sin đã giữ nước bằng thuyền rùa. Dưới quảng trường còn có một nhà trưng bày nhỏ giới thiệu công lao của hai người. Mùa đông quảng trường có lễ hội ánh sáng, lại có sự kiện sẻ chia giúp hàng xóm khó khăn nên rất nhiều người dân đến.' }
];

Object.assign(NPCS, {
  deskjin: { name: 'Anh Dohun', ko: '신문 기자 진도훈', topic: 'pressnews' },
  minwonyu: { name: 'Chị Jimin', ko: '민원실 직원 유지민', topic: 'civilwork' },
  palacehan: { name: 'Chú Sangwoo', ko: '경복궁 해설사 한상우', topic: 'joseonera' },
  shareoh: { name: 'Cô Eunsook', ko: '나눔 활동가 오은숙', topic: 'winterlove' },
  sumunjang: { name: 'Chú Taesik', ko: '수문장 역할 배우 문태식', topic: 'test' }
});

Object.assign(QUEST, {
  pressnews: { text: 'Gặp phóng viên Dohun ở sạp báo trước tòa soạn', npc: 'deskjin' },
  civilwork: { text: 'Đến phòng tiếp dân gặp chị Jimin để đổi địa chỉ', npc: 'minwonyu' },
  joseonera: { text: 'Nghe chú Sangwoo kể chuyện triều Joseon trước cổng Gwanghwamun', npc: 'palacehan' },
  winterlove: { text: 'Gặp cô Eunsook ở điểm sẻ chia than tổ ong trên quảng trường', npc: 'shareoh' },
  test_gwanghwamun: { text: 'Làm bài thi thử với chú Taesik, người đóng vai lính gác cổng cung', npc: 'sumunjang' },
  done_gwanghwamun: { text: 'Bạn đã học xong Vùng 25. Đi xe buýt ở cổng phía đông xuống Boseong, tới Vùng 26 (đồi chè Boseong)', npc: null }
});

TEST_INTRO.gwanghwamun = [
  { s: 'npc', ko: '멈추시오! 하하, 놀랐지요? 나는 수문장 교대식에서 수문장 역할을 하는 배우 문태식이에요.', rom: 'meomchusio! haha, nollatjiyo? naneun sumunjang gyodaesigeseo sumunjang yeokareul haneun baeu muntaesigieyo.', vi: 'Dừng lại! Haha, giật mình hả? Chú là Moon Taesik, diễn viên đóng vai lính gác trong lễ đổi gác cổng cung.' },
  { s: 'npc', ko: '옛날에는 암호를 맞혀야 궁궐에 들어갈 수 있었어요. 오늘은 암호 대신 시험을 봐요. 자, 시작해 볼까요?', rom: 'yennareneun amhoreul matyeoya gunggwore deureogal su isseosseoyo. oneureun amho daesin siheomeul bwayo. ja, sijakae bolkkayo?', vi: 'Ngày xưa phải nói đúng mật khẩu mới được vào cung. Hôm nay thay cho mật khẩu là bài thi. Nào, bắt đầu nhé? 6 câu nghe, 4 câu đọc, giống đề TOPIK II.' }
];
