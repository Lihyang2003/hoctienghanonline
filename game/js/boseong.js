// Hàn Du Ký — Vùng 26: Đồi chè Boseong mùa xuân (TOPIK 4, vùng 5). Văn hóa trà, về quê làm nông, khoảng cách thế hệ, đặc sản và bán hàng trực tuyến
REGIONS.boseong = { n: 26, lv: 4, name: 'Đồi chè Boseong mùa xuân', ko: '봄날의 보성 녹차밭', short: 'Boseong', topics: ['teaculture', 'returnfarm', 'generation', 'localtrade'], test: 'icecreamkim', explore: 'boseongfield', spawn: [130, 640] };
REGION_ORDER.push('boseong');
Object.assign(TOPIC_NAME, { teaculture: 'Văn hóa trà', returnfarm: 'Về quê làm nông', generation: 'Khoảng cách thế hệ', localtrade: 'Đặc sản và bán hàng trực tuyến', boseongfield: 'Khám phá Boseong' });
Object.assign(TOPIC_KO, { teaculture: '차 문화', returnfarm: '귀농과 농촌', generation: '세대 차이', localtrade: '특산물과 온라인 판매', boseongfield: '보성 녹차밭' });

Object.assign(W, {
  // ── Văn hóa trà ──
  dado: { ko: '다도', rom: 'dado', vi: 'Trà đạo: cách pha và uống trà theo lễ nghi', t: 'teaculture', ic: 'i:teaceremony' },
  chatip: { ko: '찻잎', rom: 'channip', vi: 'Lá trà', t: 'teaculture', ic: 'i:tealeaf' },
  urida: { ko: '우리다', rom: 'urida', vi: 'Hãm, ngâm (trà) cho ra vị', t: 'teaculture', ic: 'i:steep' },
  tteolda: { ko: '떫다', rom: 'tteolda', vi: 'Chát', t: 'teaculture', ic: 'i:astringent' },
  deokda: { ko: '덖다', rom: 'deokda', vi: 'Sao (lá trà) trên chảo nóng', t: 'teaculture', ic: 'i:panroast' },
  ujeon: { ko: '우전', rom: 'ujeon', vi: 'Trà Ujeon: trà hái đợt đầu tiên, trước tiết Cốc Vũ (khoảng 20/4), vị dịu và quý nhất', t: 'teaculture', ic: 'i:firstflush' },
  euneun: { ko: '은은하다', rom: 'euneunhada', vi: 'Dịu nhẹ, thoang thoảng (hương thơm, ánh sáng)', t: 'teaculture', ic: 'i:softscent' },
  jeongseong: { ko: '정성', rom: 'jeongseong', vi: 'Sự tận tâm, chu đáo (정성껏 = hết lòng)', t: 'teaculture', ic: 'i:devotion' },
  yeoyu: { ko: '여유', rom: 'yeoyu', vi: 'Sự thong thả, thảnh thơi (마음의 여유 = lòng thư thái)', t: 'teaculture', ic: 'i:leisure' },
  s_urida: { ko: '녹차는 너무 뜨거운 물에 우리면 맛이 떫어져요.', rom: 'nokchaneun neomu tteugeoun mure urimyeon masi tteolbeojyeoyo.', vi: 'Trà xanh mà hãm bằng nước quá nóng thì vị sẽ chát.', t: 'teaculture' },
  s_dallyeo: { ko: '차 맛은 물의 온도와 우리는 시간에 달려 있어요.', rom: 'cha maseun murui ondowa urineun sigane dallyeo isseoyo.', vi: 'Vị trà tùy vào nhiệt độ nước và thời gian hãm.', t: 'teaculture' },
  s_dallyeo2: { ko: '네, 결국 맛있는 차는 우리는 사람의 정성에 달려 있네요.', rom: 'ne, gyeolguk masinneun chaneun urineun saramui jeongseonge dallyeo inneyo.', vi: 'Vâng, rốt cuộc trà ngon hay không là tùy vào sự tận tâm của người pha.', t: 'teaculture' },
  s_mureop: { ko: '벚꽃이 질 무렵에 첫 찻잎을 따기 시작해요.', rom: 'beotkkochi jil mureobe cheot channibeul ttagi sijakaeyo.', vi: 'Khoảng lúc hoa anh đào rụng thì bắt đầu hái lứa lá trà đầu tiên.', t: 'teaculture' },
  s_mureop2: { ko: '네, 5월 초 차 축제가 열릴 무렵에 오라고 할게요.', rom: 'ne, owol cho cha chukjega yeollil mureobe orago halgeyo.', vi: 'Vâng, tôi sẽ bảo bạn đến vào khoảng lúc lễ hội trà diễn ra đầu tháng 5.', t: 'teaculture' },
  s_yeoyu: { ko: '차를 천천히 마시다 보면 마음에 여유가 생겨요.', rom: 'chareul cheoncheonhi masida bomyeon maeume yeoyuga saenggyeoyo.', vi: 'Cứ uống trà chậm rãi thì lòng sẽ thư thái hơn.', t: 'teaculture' },

  // ── Về quê làm nông ──
  gwinong: { ko: '귀농', rom: 'gwinong', vi: 'Bỏ thành phố về quê làm nông (귀농하다)', t: 'returnfarm', ic: 'i:backtofarm' },
  gwichon: { ko: '귀촌', rom: 'gwichon', vi: 'Về sống ở nông thôn (không nhất thiết làm nông)', t: 'returnfarm', ic: 'i:countryhome' },
  goryeonghwa: { ko: '고령화', rom: 'goryeonghwa', vi: 'Sự già hóa (dân số)', t: 'returnfarm', ic: 'i:aging' },
  ingugamso: { ko: '인구 감소', rom: 'ingu gamso', vi: 'Dân số giảm', t: 'returnfarm', ic: 'i:popdown' },
  ilson: { ko: '일손', rom: 'ilson', vi: 'Người làm, nhân lực (일손이 부족하다 = thiếu người làm)', t: 'returnfarm', ic: 'i:workhands' },
  binjip: { ko: '빈집', rom: 'binjip', vi: 'Nhà bỏ trống, không người ở', t: 'returnfarm', ic: 'i:emptyhouse' },
  jeongchak: { ko: '정착하다', rom: 'jeongchakada', vi: 'Định cư, ổn định cuộc sống ở nơi mới', t: 'returnfarm', ic: 'i:settle' },
  sihaengchago: { ko: '시행착오', rom: 'sihaengchago', vi: 'Thử và sai (rút kinh nghiệm từ những lần làm hỏng)', t: 'returnfarm', ic: 'i:trialerror' },
  jiwonsaeop: { ko: '지원 사업', rom: 'jiwon saeop', vi: 'Chương trình hỗ trợ (của nhà nước, địa phương)', t: 'returnfarm', ic: 'i:supportprog' },
  s_gwinong: { ko: '회사를 그만두고 3년 전에 보성으로 귀농했어요.', rom: 'hoesareul geumandugo samnyeon jeone boseongeuro gwinonghaesseoyo.', vi: 'Tôi bỏ việc ở công ty và về Boseong làm nông từ 3 năm trước.', t: 'returnfarm' },
  s_gohaeseo: { ko: '공기도 맑고 아이들 키우기도 좋고 해서 시골로 왔어요.', rom: 'gonggido malkko aideul kiugido joko haeseo sigollo wasseoyo.', vi: 'Không khí trong lành, nuôi con cũng tốt, vì những lẽ đó mà tôi về nông thôn.', t: 'returnfarm' },
  s_gohaeseo2: { ko: '날씨도 좋고 녹차밭도 보고 싶고 해서 왔어요.', rom: 'nalssido joko nokchabatdo bogo sipgo haeseo wasseoyo.', vi: 'Trời cũng đẹp, tôi lại muốn ngắm đồi chè nên đến đây.', t: 'returnfarm' },
  s_ilson: { ko: '시골은 고령화 때문에 일손이 많이 부족해요.', rom: 'sigoreun goryeonghwa ttaemune ilsoni mani bujokaeyo.', vi: 'Nông thôn thiếu người làm trầm trọng vì già hóa dân số.', t: 'returnfarm' },
  s_sihaeng: { ko: '처음 2년 동안은 시행착오를 많이 겪었어요.', rom: 'cheoeum inyeon donganeun sihaengchagoreul mani gyeokkeosseoyo.', vi: 'Hai năm đầu tôi đã trải qua rất nhiều lần thử và sai.', t: 'returnfarm' },
  s_lkkahada: { ko: '올해는 녹차로 만든 과자도 팔아 볼까 해요.', rom: 'olhaeneun nokcharo mandeun gwajado para bolkka haeyo.', vi: 'Năm nay tôi đang tính thử bán cả bánh làm từ trà xanh.', t: 'returnfarm' },
  s_lkkahada2: { ko: '저는 시골에서 한 달쯤 살아 볼까 해요.', rom: 'jeoneun sigoreseo han daljjeum sara bolkka haeyo.', vi: 'Tôi đang tính thử sống ở nông thôn chừng một tháng.', t: 'returnfarm' },

  // ── Khoảng cách thế hệ ──
  sedaechai: { ko: '세대 차이', rom: 'sedae chai', vi: 'Khoảng cách thế hệ', t: 'generation', ic: 'i:gengap' },
  gachigwan: { ko: '가치관', rom: 'gachigwan', vi: 'Quan niệm giá trị (điều mình cho là quan trọng trong cuộc sống)', t: 'generation', ic: 'i:values' },
  galdeung: { ko: '갈등', rom: 'galdeung', vi: 'Mâu thuẫn, xung đột (ý kiến, tình cảm)', t: 'generation', ic: 'i:conflict' },
  sotong: { ko: '소통하다', rom: 'sotonghada', vi: 'Trò chuyện để hiểu nhau, giao tiếp hai chiều', t: 'generation', ic: 'i:talkboth' },
  jonjung: { ko: '존중하다', rom: 'jonjunghada', vi: 'Tôn trọng', t: 'generation', ic: 'i:respectbow' },
  gojeonggwannyeom: { ko: '고정관념', rom: 'gojeonggwannyeom', vi: 'Định kiến, lối nghĩ rập khuôn', t: 'generation', ic: 'i:stereotype' },
  jansori: { ko: '잔소리', rom: 'jansori', vi: 'Lời cằn nhằn, nhắc đi nhắc lại', t: 'generation', ic: 'i:nagging' },
  mullyeobatda: { ko: '물려받다', rom: 'mullyeobatda', vi: 'Được truyền lại, thừa kế (nghề, đất, đồ đạc)', t: 'generation', ic: 'i:inherit' },
  gonggam: { ko: '공감하다', rom: 'gonggamhada', vi: 'Đồng cảm, thấy đúng như người kia nghĩ', t: 'generation', ic: 'i:empathy' },
  s_mullyeo: { ko: '이 차밭은 시아버지께 물려받은 거예요.', rom: 'i chabateun siabeojikke mullyeobadeun geoyeyo.', vi: 'Đồi chè này bà được bố chồng truyền lại.', t: 'generation' },
  s_galdeung: { ko: '처음에는 손자와 생각이 달라서 갈등도 있었어요.', rom: 'cheoeumeneun sonjawa saenggagi dallaseo galdeungdo isseosseoyo.', vi: 'Lúc đầu bà với cháu nghĩ khác nhau nên cũng có mâu thuẫn.', t: 'generation' },
  s_aoda: { ko: '우리 가족은 3대째 이 차밭을 지켜 왔어요.', rom: 'uri gajogeun samdaejjae i chabateul jikyeo wasseoyo.', vi: 'Gia đình bà đã giữ đồi chè này suốt 3 đời.', t: 'generation' },
  s_aoda2: { ko: '손자분이 앞으로도 잘 지켜 갈 거예요.', rom: 'sonjabuni apeurodo jal jikyeo gal geoyeyo.', vi: 'Cháu trai của bà sẽ tiếp tục giữ gìn nó thật tốt.', t: 'generation' },
  s_sotong: { ko: '세대 차이는 서로 소통하고 존중하면 줄일 수 있어요.', rom: 'sedae chaineun seoro sotonghago jonjunghamyeon juril su isseoyo.', vi: 'Khoảng cách thế hệ có thể thu hẹp nếu trò chuyện và tôn trọng nhau.', t: 'generation' },
  s_dani: { ko: '손자가 차밭을 물려받겠다니 정말 기뻐요.', rom: 'sonjaga chabateul mullyeobatgetdani jeongmal gippeoyo.', vi: 'Cháu nói sẽ nhận lại đồi chè, bà vui quá.', t: 'generation' },
  s_dani2: { ko: '와, 할머니 차밭 영상을 10만 명이나 본다니 정말 대단해요!', rom: 'wa, halmeoni chabat yeongsangeul simman myeongina bondani jeongmal daedanhaeyo!', vi: 'Ồ, có đến 10 vạn người xem video đồi chè của bà ư, tuyệt thật!', t: 'generation' },

  // ── Đặc sản và bán hàng trực tuyến ──
  teuksanmul: { ko: '특산물', rom: 'teuksanmul', vi: 'Đặc sản (của một vùng)', t: 'localtrade', ic: 'i:localspecial' },
  raibeu: { ko: '라이브 방송', rom: 'raibeu bangsong', vi: 'Phát trực tiếp (livestream)', t: 'localtrade', ic: 'i:livestream' },
  gagong: { ko: '가공하다', rom: 'gagonghada', vi: 'Chế biến (nguyên liệu thành sản phẩm) (가공식품 = thực phẩm chế biến)', t: 'localtrade', ic: 'i:processing' },
  sinseondo: { ko: '신선도', rom: 'sinseondo', vi: 'Độ tươi', t: 'localtrade', ic: 'i:freshness' },
  ssodajida: { ko: '쏟아지다', rom: 'ssodajida', vi: 'Đổ ập xuống, ùa tới (주문이 쏟아지다 = đơn hàng đổ về tới tấp)', t: 'localtrade', ic: 'i:orderrush' },
  maechul: { ko: '매출', rom: 'maechul', vi: 'Doanh thu (bán hàng)', t: 'localtrade', ic: 'i:revenue' },
  panro: { ko: '판로', rom: 'pallo', vi: 'Đầu ra, nơi tiêu thụ hàng', t: 'localtrade', ic: 'i:salesroute' },
  yutong: { ko: '유통', rom: 'yutong', vi: 'Lưu thông, phân phối hàng hóa (유통 과정 = khâu phân phối)', t: 'localtrade', ic: 'i:distribution' },
  jiyeokgyeongje: { ko: '지역 경제', rom: 'jiyeok gyeongje', vi: 'Kinh tế địa phương', t: 'localtrade', ic: 'i:localecon' },
  s_teuksan: { ko: '보성의 대표 특산물은 녹차예요.', rom: 'boseongui daepyo teuksanmureun nokchayeyo.', vi: 'Đặc sản tiêu biểu của Boseong là trà xanh.', t: 'localtrade' },
  s_ja: { ko: '라이브 방송을 시작하자 주문이 쏟아졌어요.', rom: 'raibeu bangsongeul sijakaja jumuni ssodajyeosseoyo.', vi: 'Vừa bắt đầu phát trực tiếp thì đơn hàng đã đổ về tới tấp.', t: 'localtrade' },
  s_ja2: { ko: '네, 중고 옷을 인터넷에 올리자 한 시간 만에 다 팔렸어요.', rom: 'ne, junggo oseul inteonese ollija han sigan mane da pallyeosseoyo.', vi: 'Vâng, tôi vừa đăng quần áo cũ lên mạng là một tiếng sau đã bán hết.', t: 'localtrade' },
  s_yutong: { ko: '유통 과정을 줄이면 농민도 소비자도 이익이에요.', rom: 'yutong gwajeongeul jurimyeon nongmindo sobijado iigieyo.', vi: 'Rút gọn khâu phân phối thì cả nông dân lẫn người tiêu dùng đều có lợi.', t: 'localtrade' },
  s_dameonseo: { ko: '한국어 공부를 시작한 지 2년밖에 안 됐다면서요? 정말 잘하네요!', rom: 'hangugeo gongbureul sijakan ji inyeonbakke an dwaetdamyeonseoyo? jeongmal jalhaneyo!', vi: 'Nghe nói bạn mới học tiếng Hàn được có 2 năm thôi phải không? Giỏi thật đấy!', t: 'localtrade' },
  s_dameonseo2: { ko: '다음 달부터 녹차 아이스크림도 택배로 보낸다면서요?', rom: 'daeum dalbuteo nokcha aiseukeurimdo taekbaero bonaendamyeonseoyo?', vi: 'Nghe nói từ tháng sau chị còn gửi cả kem trà xanh qua đường chuyển phát phải không?', t: 'localtrade' },
  s_jiyeok: { ko: '특산물이 잘 팔려야 지역 경제도 살아나요.', rom: 'teuksanmuri jal pallyeoya jiyeok gyeongjedo saranayo.', vi: 'Đặc sản bán chạy thì kinh tế địa phương mới khởi sắc.', t: 'localtrade' },

  // ── Khám phá Boseong (biển hiệu, đồ vật) ──
  bs_nokchabat: { ko: '녹차밭', rom: 'nokchabat', vi: 'Đồi chè xanh: Boseong có những đồi chè xếp tầng nổi tiếng nhất Hàn Quốc', t: 'boseongfield' },
  bs_samnamugil: { ko: '삼나무 길', rom: 'samnamu gil', vi: 'Con đường hàng cây tuyết tùng (삼나무) cao vút dẫn vào đồi chè', t: 'boseongfield' },
  bs_chatjip: { ko: '찻집', rom: 'chatjip', vi: 'Quán trà', t: 'boseongfield' },
  bs_dagi: { ko: '다기', rom: 'dagi', vi: 'Bộ đồ pha trà: ấm, chén, bát nguội nước, khay', t: 'boseongfield' },
  bs_gamasot: { ko: '가마솥', rom: 'gamasot', vi: 'Chảo gang lớn, dùng để sao lá trà bằng tay', t: 'boseongfield' },
  bs_chatbaguni: { ko: '찻잎 바구니', rom: 'channip baguni', vi: 'Giỏ đựng lá trà người hái đeo bên hông', t: 'boseongfield' },
  bs_icecream: { ko: '녹차 아이스크림', rom: 'nokcha aiseukeurim', vi: 'Kem trà xanh: món nhất định phải thử khi đến Boseong', t: 'boseongfield' },
  bs_yulpo: { ko: '율포 해변', rom: 'yulpo haebyeon', vi: 'Bãi biển Yulpo: bãi biển của Boseong, cách đồi chè không xa', t: 'boseongfield' },
  bs_cheoljjuk: { ko: '철쭉', rom: 'cheoljjuk', vi: 'Hoa đỗ quyên núi: cuối xuân nở hồng rực các sườn núi Boseong', t: 'boseongfield' },
  bs_mullebanga: { ko: '물레방아', rom: 'mullebanga', vi: 'Cối xay nước: bánh xe gỗ quay nhờ dòng nước, thấy ở làng quê xưa', t: 'boseongfield' },
  bs_bomnamul: { ko: '봄나물', rom: 'bomnamul', vi: 'Rau rừng mùa xuân (ngải cứu non, tề thái…), các cụ hái bán ven đường', t: 'boseongfield' },
  bs_chukje: { ko: '녹차 축제', rom: 'nokcha chukje', vi: 'Lễ hội trà xanh: mỗi đầu tháng 5 ở Boseong, có hái trà, sao trà, pha trà', t: 'boseongfield' },
  bs_gorani: { ko: '고라니', rom: 'gorani', vi: 'Hoẵng nước: loài hươu nhỏ có răng nanh, hay gặp ở đồng quê Hàn Quốc', t: 'boseongfield' }
});

Object.assign(TOPICS, {
  teaculture: {
    npc: 'teamaster',
    steps: [
      { s: 'npc', ko: '어서 오세요. 이 찻집에서 다도를 가르치는 서지연이에요. 녹차밭 구경은 잘 하셨어요?', rom: 'eoseo oseyo. i chatjibeseo dadoreul gareuchineun seojiyeonieyo. nokchabat gugyeongeun jal hasyeosseoyo?', vi: 'Mời vào. Tôi là Seo Jiyeon, dạy trà đạo ở quán trà này. Bạn ngắm đồi chè vui chứ?' },
      { learn: ['dado', 'chatip'] },
      { q: 'lp', w: 'dado' },
      { q: 'rp', w: 'chatip' },
      { s: 'npc', ko: '다도는 차를 우리고 마시는 예절이에요. 오늘은 아침에 딴 찻잎으로 만든 차를 같이 마셔 봐요.', rom: 'dadoneun chareul urigo masineun yejeorieyo. oneureun achime ttan channibeuro mandeun chareul gachi masyeo bwayo.', vi: 'Trà đạo là lễ nghi pha và uống trà. Hôm nay mình cùng uống thử trà làm từ lá hái sáng nay nhé.' },
      { r: [['좋아요. 다도는 처음이라서 정말 기대돼요.', 'joayo. dadoneun cheoeumiraseo jeongmal gidaedwaeyo.', 'Hay quá. Lần đầu tôi thử trà đạo nên rất háo hức.'], ['찻잎은 고기로 만들어요?', 'channibeun gogiro mandeureoyo?', 'Lá trà làm từ thịt ạ?', 'Lá trà là lá của cây trà'], 'aniyo'], ok: [0], h: 'Nói bạn rất háo hức vì lần đầu thử trà đạo' },
      { learn: ['urida', 'tteolda'] },
      { q: 'lp', w: 'urida' },
      { q: 'rp', w: 'tteolda' },
      { s: 'npc', w: 's_urida' },
      { s: 'npc', ko: '그래서 끓인 물을 이 그릇에 한 번 옮겨서 조금 식혀요. 70도쯤이 좋아요.', rom: 'geuraeseo kkeurin mureul i geureuse han beon omgyeoseo jogeum sikyeoyo. chilsipdojjeumi joayo.', vi: 'Vì vậy nước sôi được rót sang cái bát này một lần cho nguội bớt. Khoảng 70 độ là vừa.' },
      { gram: 'g_dallyeoitda' },
      { s: 'npc', w: 's_dallyeo' },
      { s: 'npc', ko: '그런데 같은 찻잎으로 우려도 사람마다 맛이 달라요. 왜 그럴까요?', rom: 'geureonde gateun channibeuro uryeodo saramada masi dallayo. wae geureolkkayo?', vi: 'Nhưng cùng một loại lá trà mà mỗi người pha lại ra một vị khác. Vì sao vậy nhỉ?' },
      { r: ['s_dallyeo2', ['네, 결국 맛있는 차는 우리는 사람의 정성이 달려 있네요.', 'ne, gyeolguk masinneun chaneun urineun saramui jeongseongi dallyeo inneyo.', '(sai)', 'Mẫu: N에 달려 있다 → 정성에 달려 있네요'], ['네, 결국 차 맛은 찻잔 색깔에 달려 있네요.', 'ne, gyeolguk cha maseun chatjan saekkkare dallyeo inneyo.', 'Vâng, rốt cuộc vị trà tùy vào màu chén.', 'Vô lý: vị trà không phụ thuộc màu chén']], ok: [0], h: 'Nói: rốt cuộc trà ngon hay không là tùy vào sự tận tâm của người pha' },
      { learn: ['deokda', 'ujeon'] },
      { q: 'lp', w: 'deokda' },
      { q: 'rp', w: 'ujeon' },
      { s: 'npc', ko: '딴 찻잎을 뜨거운 가마솥에 넣고 손으로 여러 번 덖으면 향이 좋아져요. 그중에서 곡우 전에 딴 첫 차를 우전이라고 해요.', rom: 'ttan channibeul tteugeoun gamasote neoko soneuro yeoreo beon deokkeumyeon hyangi joajyeoyo. geujungeseo gogu jeone ttan cheot chareul ujeonirago haeyo.', vi: 'Lá trà hái xong cho vào chảo gang nóng, dùng tay sao nhiều lần thì hương sẽ thơm hơn. Trong đó, trà đầu mùa hái trước tiết Cốc Vũ gọi là Ujeon.' },
      { gram: 'g_mureop' },
      { s: 'npc', w: 's_mureop' },
      { s: 'npc', ko: '친구한테 보성을 추천하고 싶어요? 언제 오면 좋다고 할 거예요?', rom: 'chinguhante boseongeul chucheonhago sipeoyo? eonje omyeon jotago hal geoyeyo?', vi: 'Bạn muốn giới thiệu Boseong cho bạn bè à? Bạn sẽ bảo họ đến lúc nào thì đẹp?' },
      { r: ['s_mureop2', ['네, 5월 초 차 축제가 열리는 무렵에 오라고 할게요.', 'ne, owol cho cha chukjega yeollineun mureobe orago halgeyo.', '(sai)', 'Mẫu: luôn dùng -(으)ㄹ 무렵 → 열릴 무렵'], ['네, 찻잎이 하나도 없는 한겨울에 오라고 할게요.', 'ne, channibi hanado eomneun hangyeoure orago halgeyo.', 'Vâng, tôi sẽ bảo bạn đến giữa mùa đông lúc không có lá trà nào.', 'Ngược ý: nên đến lúc đồi chè đẹp nhất']], ok: [0], h: 'Nói: bạn sẽ bảo bạn mình đến vào khoảng lúc lễ hội trà diễn ra đầu tháng 5' },
      { learn: ['euneun', 'jeongseong'] },
      { q: 'lp', w: 'euneun' },
      { q: 'rp', w: 'jeongseong' },
      { s: 'npc', ko: '자, 한 모금 드셔 보세요. 향이 은은하지요? 차를 정성껏 우리면 마시는 사람도 그 마음을 느낄 수 있어요.', rom: 'ja, han mogeum deusyeo boseyo. hyangi euneunhajiyo? chareul jeongseongkkeot urimyeon masineun saramdo geu maeumeul neukkil su isseoyo.', vi: 'Nào, mời bạn nhấp một ngụm. Hương thoang thoảng phải không? Pha trà hết lòng thì người uống cũng cảm nhận được tấm lòng ấy.' },
      { learn: ['yeoyu'] },
      { q: 'rp', w: 'yeoyu' },
      { s: 'npc', w: 's_yeoyu' },
      { q: 'build', w: 's_dallyeo', tiles: ['차', '맛은', '물의', '온도와', '우리는', '시간에', '달려', '있어요.'], extra: ['시간이'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[찻집 다도 체험 안내]\n· 체험 시간: 매일 오전 11시, 오후 3시 (1시간)\n· 체험비: 1인 1만 원 (우전 차 시음 포함)\n· 5명 이상 단체는 미리 예약해 주세요.\n· 다기는 깨지기 쉬우니 조심해서 다뤄 주세요.', ch: ['Phí trải nghiệm đã gồm nếm thử trà Ujeon', 'Trải nghiệm trà đạo chỉ có buổi tối', 'Nhóm đông không cần đặt trước', 'Được mang bộ đồ pha trà về nhà'], a: 0, vi: '체험비: 1인 1만 원 (우전 차 시음 포함) = phí trải nghiệm 1 vạn won một người, đã gồm nếm thử trà Ujeon; 미리 예약해 주세요 = hãy đặt trước', pv: '[Hướng dẫn trải nghiệm trà đạo ở quán trà] Giờ trải nghiệm: mỗi ngày 11 giờ sáng và 3 giờ chiều (1 tiếng). Phí: 1 vạn won một người (gồm nếm thử trà Ujeon). Nhóm từ 5 người xin đặt trước. Bộ đồ pha trà dễ vỡ, xin cầm nhẹ tay.' },
      { q: 'mc', ins: 'Nghe: vì sao bây giờ người nói thích trà xanh?', audio: '저는 원래 커피만 마셨는데 요즘은 녹차를 자주 마셔요. 처음에는 맛이 떫어서 싫었지만, 물을 조금 식혀서 우리니까 맛이 부드럽고 향도 은은했어요. 이제는 아침마다 녹차 한 잔으로 하루를 시작해요.', ch: ['Vì để nước nguội bớt rồi hãm thì vị dịu hơn', 'Vì cà phê đắt quá', 'Vì bác sĩ bảo bỏ cà phê', 'Vì trà xanh rất chát'], a: 0, vi: '물을 조금 식혀서 우리니까 맛이 부드럽고 향도 은은했어요 = để nước nguội bớt rồi hãm thì vị dịu, hương thoang thoảng', pv: 'Trước đây tôi chỉ uống cà phê, dạo này tôi hay uống trà xanh. Lúc đầu tôi không thích vì vị chát, nhưng để nước nguội bớt rồi hãm thì vị dịu và hương thoang thoảng. Giờ sáng nào tôi cũng bắt đầu ngày mới bằng một chén trà xanh.' },
      { q: 'type', w: 'dado' },
      { q: 'dict', w: 'chatip' },
      { s: 'npc', ko: '차 한 잔 더 드릴까요? 다음에는 친구와 함께 오세요.', rom: 'cha han jan deo deurilkkayo? daeumeneun chinguwa hamkke oseyo.', vi: 'Tôi rót thêm cho bạn một chén nhé? Lần sau hãy đến cùng bạn bè.' },
      { r: [['네, 오늘 마음에 여유가 생긴 것 같아요. 감사합니다!', 'ne, oneul maeume yeoyuga saenggin geot gatayo. gamsahamnida!', 'Vâng, hôm nay lòng tôi thư thái hẳn. Cảm ơn cô!'], ['아니요, 차는 너무 시끄러워요.', 'aniyo, chaneun neomu sikkeureowoyo.', 'Không, trà ồn ào quá.', 'Vô lý: trà không ồn ào'], 'aniyo'], ok: [0], h: 'Nói hôm nay lòng bạn thư thái hẳn và cảm ơn cô ấy' }
    ]
  },
  returnfarm: {
    npc: 'farmerkang',
    steps: [
      { s: 'npc', ko: '안녕하세요. 저는 이 차밭에서 일하는 강민호예요. 원래는 서울에서 회사에 다녔어요.', rom: 'annyeonghaseyo. jeoneun i chabateseo ilhaneun gangminhoyeyo. wollaeneun seoureseo hoesae danyeosseoyo.', vi: 'Xin chào. Tôi là Kang Minho, làm ở đồi chè này. Trước đây tôi đi làm công ty ở Seoul.' },
      { learn: ['gwinong', 'gwichon'] },
      { q: 'lp', w: 'gwinong' },
      { q: 'rp', w: 'gwichon' },
      { s: 'npc', w: 's_gwinong' },
      { r: [['와, 정말 큰 결심을 하셨네요.', 'wa, jeongmal keun gyeolsimeul hasyeonneyo.', 'Ồ, anh đã quyết định lớn thật đấy.'], ['서울에서 찻잎을 따세요?', 'seoureseo channibeul ttaseyo?', 'Anh hái lá trà ở Seoul ạ?', 'Anh ấy đã về Boseong'], 'aniyo'], ok: [0], h: 'Khen anh ấy đã quyết định lớn' },
      { learn: ['goryeonghwa', 'ingugamso'] },
      { q: 'lp', w: 'goryeonghwa' },
      { q: 'rp', w: 'ingugamso' },
      { s: 'npc', ko: '우리 마을은 고령화가 심해요. 젊은 사람들이 도시로 떠나서 인구 감소도 큰 문제예요.', rom: 'uri maeureun goryeonghwaga simhaeyo. jeolmeun saramdeuri dosiro tteonaseo ingu gamsodo keun munjeyeyo.', vi: 'Làng chúng tôi già hóa nặng. Người trẻ bỏ lên thành phố nên dân số giảm cũng là vấn đề lớn.' },
      { gram: 'g_gohaeseo' },
      { s: 'npc', w: 's_gohaeseo' },
      { s: 'npc', ko: '그런데 오늘은 보성에 왜 오셨어요?', rom: 'geureonde oneureun boseonge wae osyeosseoyo?', vi: 'Thế hôm nay bạn đến Boseong vì sao?' },
      { r: ['s_gohaeseo2', ['날씨도 좋고 녹차밭도 보고 싶어서 해서 왔어요.', 'nalssido joko nokchabatdo bogo sipeoseo haeseo wasseoyo.', '(sai)', 'Mẫu: -고 해서 gắn vào gốc → 보고 싶고 해서'], ['날씨도 나쁘고 녹차밭도 보기 싫고 해서 왔어요.', 'nalssido nappeugo nokchabatdo bogi silko haeseo wasseoyo.', 'Trời cũng xấu, tôi lại không muốn ngắm đồi chè nên đến đây.', 'Mâu thuẫn: lý do ngược với việc đến']], ok: [0], h: 'Nói: trời cũng đẹp, bạn lại muốn ngắm đồi chè nên đến' },
      { learn: ['ilson', 'binjip'] },
      { q: 'lp', w: 'ilson' },
      { q: 'rp', w: 'binjip' },
      { s: 'npc', w: 's_ilson' },
      { s: 'npc', ko: '마을에 빈집도 많아요. 군에서는 빈집을 고쳐서 귀농하는 사람에게 싸게 빌려줘요.', rom: 'maeure binjipdo manayo. guneseoneun binjibeul gochyeoseo gwinonghaneun saramege ssage billyeojwoyo.', vi: 'Trong làng cũng nhiều nhà bỏ trống. Huyện sửa lại nhà trống rồi cho người về làm nông thuê rẻ.' },
      { learn: ['jeongchak', 'sihaengchago'] },
      { q: 'lp', w: 'jeongchak' },
      { q: 'rp', w: 'sihaengchago' },
      { s: 'npc', w: 's_sihaeng' },
      { s: 'npc', ko: '그래도 마을 어르신들이 많이 도와주셔서 잘 정착할 수 있었어요.', rom: 'geuraedo maeul eoreusindeuri mani dowajusyeoseo jal jeongchakal su isseosseoyo.', vi: 'Dù vậy nhờ các cụ trong làng giúp đỡ nhiều nên tôi đã ổn định được cuộc sống.' },
      { gram: 'g_lkkahada' },
      { s: 'npc', w: 's_lkkahada' },
      { s: 'npc', ko: '시골 생활에 관심 있어요? 다음 방학에는 뭘 할 생각이에요?', rom: 'sigol saenghware gwansim isseoyo? daeum banghageneun mwol hal saenggagieyo?', vi: 'Bạn có quan tâm đến cuộc sống nông thôn không? Kỳ nghỉ tới bạn định làm gì?' },
      { r: ['s_lkkahada2', ['저는 시골에서 한 달쯤 살아 볼까 봐요.', 'jeoneun sigoreseo han daljjeum sara bolkka bwayo.', '(sai)', 'Dự định là -(으)ㄹ까 해요; -(으)ㄹ까 봐 là sợ rằng'], ['저는 시골이 너무 싫어서 시골에서 살아 볼까 해요.', 'jeoneun sigori neomu sireoseo sigoreseo sara bolkka haeyo.', 'Tôi rất ghét nông thôn nên đang tính thử sống ở nông thôn.', 'Mâu thuẫn: ghét mà lại muốn sống ở đó']], ok: [0], h: 'Nói: bạn đang tính thử sống ở nông thôn chừng một tháng' },
      { learn: ['jiwonsaeop'] },
      { q: 'rp', w: 'jiwonsaeop' },
      { s: 'npc', ko: '귀농하고 싶으면 먼저 지원 사업을 알아보세요. 집이나 농사 교육을 도와주는 곳이 많아요.', rom: 'gwinonghago sipeumyeon meonjeo jiwon saeobeul araboseyo. jibina nongsa gyoyugeul dowajuneun gosi manayo.', vi: 'Nếu muốn về quê làm nông thì trước hết hãy tìm hiểu các chương trình hỗ trợ. Có nhiều nơi giúp về nhà ở hay dạy làm nông.' },
      { q: 'build', w: 's_gohaeseo', tiles: ['공기도', '맑고', '아이들', '키우기도', '좋고', '해서', '시골로', '왔어요.'], extra: ['좋아서'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[귀농 지원 사업 안내]\n· 대상: 다른 지역에서 우리 군으로 이사 온 지 1년이 안 된 사람\n· 지원 내용: 빈집 수리비, 농사 교육 (무료)\n· 신청 기간: 3월 2일 ~ 3월 31일\n· 신청 방법: 군청 누리집 또는 군청 방문', ch: ['Được hỗ trợ tiền sửa nhà bỏ trống', 'Khóa học làm nông phải trả phí', 'Người sống ở huyện trên 10 năm mới được đăng ký', 'Chỉ đăng ký qua điện thoại'], a: 0, vi: '지원 내용: 빈집 수리비 = nội dung hỗ trợ: tiền sửa nhà bỏ trống; 누리집 = trang web', pv: '[Hướng dẫn chương trình hỗ trợ về quê làm nông] Đối tượng: người từ nơi khác chuyển về huyện chưa đến 1 năm. Nội dung: tiền sửa nhà bỏ trống, khóa học làm nông (miễn phí). Thời gian đăng ký: 2/3 – 31/3. Cách đăng ký: trên trang web của huyện hoặc đến trụ sở huyện.' },
      { q: 'mc', ins: 'Nghe: bố mẹ người nói bây giờ thế nào?', audio: '저희 부모님은 은퇴하고 나서 시골로 귀촌하셨어요. 농사는 짓지 않으시지만 작은 텃밭에서 채소를 키우세요. 처음에는 심심해하셨는데 지금은 마을 사람들과 친해져서 서울에서 살 때보다 훨씬 행복하다고 하세요.', ch: ['Thân với người trong làng và hạnh phúc hơn hồi ở Seoul', 'Làm nông trên cánh đồng lớn', 'Muốn quay lại Seoul', 'Vẫn thấy buồn chán'], a: 0, vi: '마을 사람들과 친해져서 서울에서 살 때보다 훨씬 행복하다고 하세요 = thân với người trong làng nên bảo hạnh phúc hơn nhiều so với hồi ở Seoul', pv: 'Bố mẹ tôi sau khi nghỉ hưu đã về sống ở nông thôn. Ông bà không làm nông, chỉ trồng rau ở mảnh vườn nhỏ. Lúc đầu ông bà thấy buồn chán, nhưng giờ thân với người trong làng nên bảo hạnh phúc hơn nhiều so với hồi sống ở Seoul.' },
      { q: 'type', w: 'gwinong' },
      { q: 'dict', w: 'ilson' },
      { s: 'npc', ko: '시골 생활이 궁금하면 언제든지 연락하세요. 일손이 필요할 때 와 주면 더 좋고요!', rom: 'sigol saenghwari gunggeumhamyeon eonjedeunji yeollakaseyo. ilsoni piryohal ttae wa jumyeon deo jokoyo!', vi: 'Muốn biết thêm về cuộc sống nông thôn thì cứ liên lạc nhé. Lúc cần người làm mà bạn đến giúp thì càng tốt!' },
      { r: [['네, 찻잎 딸 때 꼭 도우러 올게요!', 'ne, channip ttal ttae kkok doureo olgeyo!', 'Vâng, mùa hái trà nhất định tôi sẽ đến giúp!'], ['시골은 사람이 너무 많아서 싫어요.', 'sigoreun sarami neomu manaseo sireoyo.', 'Nông thôn đông người quá nên tôi không thích.', 'Anh ấy vừa nói nông thôn thiếu người'], 'aniyo'], ok: [0], h: 'Hứa mùa hái trà sẽ đến giúp' }
    ]
  },
  generation: {
    npc: 'grandmajeong',
    steps: [
      { s: 'npc', ko: '아이고, 젊은 사람이 차밭에 놀러 왔네. 나는 여기서 50년 동안 찻잎을 딴 정순자예요.', rom: 'aigo, jeolmeun sarami chabate nolleo wanne. naneun yeogiseo osimnyeon dongan channibeul ttan jeongsunjayeyo.', vi: 'Ôi chao, có người trẻ đến chơi đồi chè này. Bà là Jeong Sunja, hái lá trà ở đây đã 50 năm.' },
      { learn: ['mullyeobatda', 'sedaechai'] },
      { q: 'lp', w: 'mullyeobatda' },
      { q: 'rp', w: 'sedaechai' },
      { s: 'npc', w: 's_mullyeo' },
      { r: [['와, 정말 오래된 차밭이네요.', 'wa, jeongmal oraedoen chabachineyo.', 'Ồ, đồi chè lâu đời thật đấy ạ.'], ['할머니, 몇 살이야?', 'halmeoni, myeot sariya?', 'Bà ơi, bà mấy tuổi?', 'Nói trống không với người lớn là bất lịch sự'], 'aniyo'], ok: [0], h: 'Nói lễ phép: đồi chè lâu đời thật' },
      { learn: ['gachigwan', 'galdeung'] },
      { q: 'lp', w: 'gachigwan' },
      { q: 'rp', w: 'galdeung' },
      { s: 'npc', ko: '서울에서 내려온 손자는 나랑 가치관이 많이 달라요. 손자는 기계로 빨리 따자고 하고, 나는 손으로 따야 한다고 했지요.', rom: 'seoureseo naeryeoon sonjaneun narang gachigwani mani dallayo. sonjaneun gigyero ppalli ttajago hago, naneun soneuro ttaya handago haetjiyo.', vi: 'Cháu trai từ Seoul về đây có quan niệm khác bà nhiều lắm. Cháu thì rủ hái nhanh bằng máy, còn bà thì bảo phải hái bằng tay.' },
      { s: 'npc', w: 's_galdeung' },
      { gram: 'g_aoda' },
      { s: 'npc', w: 's_aoda' },
      { s: 'npc', ko: '이제는 손자가 이 일을 같이 해요. 앞으로 이 차밭은 어떻게 될까요?', rom: 'ijeneun sonjaga i ireul gachi haeyo. apeuro i chabateun eotteoke doelkkayo?', vi: 'Giờ thì cháu cùng làm việc này với bà. Từ nay đồi chè này sẽ ra sao nhỉ?' },
      { r: ['s_aoda2', ['손자분이 앞으로도 잘 지켜 올 거예요.', 'sonjabuni apeurodo jal jikyeo ol geoyeyo.', '(sai)', 'Hướng về tương lai dùng -아/어 가다 → 지켜 갈 거예요'], ['손자분이 내일 차밭을 팔아 버릴 거예요.', 'sonjabuni naeil chabateul para beoril geoyeyo.', 'Cháu bà sẽ bán phắt đồi chè vào ngày mai.', 'Thiếu lịch sự và ngược với mong muốn của bà']], ok: [0], h: 'Nói: cháu của bà sẽ tiếp tục giữ gìn đồi chè thật tốt' },
      { learn: ['jansori', 'gojeonggwannyeom'] },
      { q: 'lp', w: 'jansori' },
      { q: 'rp', w: 'gojeonggwannyeom' },
      { s: 'npc', ko: '나도 예전에는 잔소리를 많이 했어요. 요즘 젊은 사람은 힘든 일을 싫어한다는 고정관념이 있었거든요.', rom: 'nado yejeoneneun jansorireul mani haesseoyo. yojeum jeolmeun sarameun himdeun ireul sireohandaneun gojeonggwannyeomi isseotgeodeunyo.', vi: 'Trước đây bà cũng cằn nhằn nhiều lắm. Vì bà có định kiến rằng người trẻ bây giờ ghét việc nặng nhọc.' },
      { learn: ['sotong', 'jonjung'] },
      { q: 'lp', w: 'sotong' },
      { q: 'rp', w: 'jonjung' },
      { s: 'npc', w: 's_sotong' },
      { gram: 'g_dani' },
      { s: 'npc', w: 's_dani' },
      { s: 'npc', ko: '손자가 차밭 일을 영상으로 찍어서 인터넷에 올리는데, 그걸 보는 사람이 10만 명이래요.', rom: 'sonjaga chabat ireul yeongsangeuro jjigeoseo inteonese ollineunde, geugeol boneun sarami simman myeongiraeyo.', vi: 'Cháu quay việc ở đồi chè thành video rồi đăng lên mạng, nghe nói có tới 10 vạn người xem.' },
      { r: ['s_dani2', ['와, 할머니 차밭 영상을 10만 명이나 본다니서 정말 대단해요!', 'wa, halmeoni chabat yeongsangeul simman myeongina bondaniseo jeongmal daedanhaeyo!', '(sai)', 'Mẫu: -다니 không thêm 서'], ['와, 할머니 차밭 영상을 10만 명이나 본다니 정말 슬퍼요.', 'wa, halmeoni chabat yeongsangeul simman myeongina bondani jeongmal seulpeoyo.', 'Ồ, có đến 10 vạn người xem video của bà ư, buồn thật.', 'Cảm xúc sai: đây là tin vui']], ok: [0], h: 'Ngạc nhiên và khen: có đến 10 vạn người xem video ư, tuyệt thật' },
      { learn: ['gonggam'] },
      { q: 'rp', w: 'gonggam' },
      { s: 'npc', ko: '요즘은 손자 이야기를 들으면 나도 공감이 돼요. 서로 이야기를 많이 하니까 사이가 더 좋아졌어요.', rom: 'yojeumeun sonja iyagireul deureumyeon nado gonggami dwaeyo. seoro iyagireul mani hanikka saiga deo joajyeosseoyo.', vi: 'Dạo này nghe cháu nói, bà cũng thấy đồng cảm. Hai bà cháu nói chuyện nhiều nên càng thân hơn.' },
      { q: 'build', w: 's_aoda', tiles: ['우리', '가족은', '3대째', '이', '차밭을', '지켜', '왔어요.'], extra: ['지켜서'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[세대 공감 차 모임]\n· 할머니, 할아버지와 손자, 손녀가 함께 차를 마시며 이야기하는 모임입니다.\n· 일시: 매월 둘째 주 토요일 오후 2시\n· 장소: 마을 회관\n· 가족이 함께 오면 녹차 과자를 드립니다.', ch: ['Gia đình đi cùng nhau được tặng bánh trà xanh', 'Chỉ dành cho người trẻ', 'Họp vào thứ Bảy hằng tuần', 'Họp ở quán trà'], a: 0, vi: '가족이 함께 오면 녹차 과자를 드립니다 = gia đình đến cùng nhau sẽ được tặng bánh trà xanh; 매월 둘째 주 토요일 = thứ Bảy tuần thứ hai mỗi tháng', pv: '[Buổi trà gắn kết các thế hệ] Đây là buổi ông bà và cháu cùng uống trà, trò chuyện. Thời gian: 2 giờ chiều thứ Bảy tuần thứ hai mỗi tháng. Địa điểm: nhà văn hóa của làng. Gia đình đến cùng nhau sẽ được tặng bánh trà xanh.' },
      { q: 'mc', ins: 'Nghe: bây giờ bố của người nói thế nào?', audio: '제가 회사를 그만두고 시골에서 차 농사를 짓겠다고 했을 때 아버지는 크게 반대하셨어요. 그래서 한동안 대화도 안 했어요. 그런데 제가 만든 차를 드셔 보시고는 맛있다고 하시면서 이제는 누구보다 열심히 응원해 주세요.', ch: ['Ủng hộ người nói nhiệt tình hơn ai hết', 'Vẫn phản đối gay gắt', 'Không nói chuyện với người nói', 'Bảo người nói quay lại công ty'], a: 0, vi: '이제는 누구보다 열심히 응원해 주세요 = giờ thì ông ủng hộ nhiệt tình hơn ai hết', pv: 'Khi tôi nói sẽ bỏ công ty về quê trồng trà, bố tôi phản đối dữ lắm. Vì vậy có một thời gian hai bố con không nói chuyện. Nhưng uống thử trà tôi làm, bố khen ngon, và giờ thì ông ủng hộ tôi nhiệt tình hơn ai hết.' },
      { q: 'type', w: 'jansori' },
      { q: 'dict', w: 'sedaechai' },
      { s: 'npc', ko: '오늘 이야기 들어 줘서 고마워요. 가는 길에 녹차 한 봉지 가져가요.', rom: 'oneul iyagi deureo jwoseo gomawoyo. ganeun gire nokcha han bongji gajyeogayo.', vi: 'Cảm ơn cháu đã nghe bà kể. Trên đường về cầm theo một gói trà xanh nhé.' },
      { r: [['감사합니다, 할머니. 건강하세요!', 'gamsahamnida, halmeoni. geonganghaseyo!', 'Cháu cảm ơn bà. Bà giữ gìn sức khỏe nhé!'], ['됐어요, 녹차는 필요 없어.', 'dwaesseoyo, nokchaneun piryo eopseo.', 'Thôi khỏi, tôi không cần trà xanh.', 'Từ chối cộc lốc, thiếu lễ phép'], 'aniyo'], ok: [0], h: 'Cảm ơn bà và chúc bà khỏe' }
    ]
  },
  localtrade: {
    npc: 'livepark',
    steps: [
      { s: 'npc', ko: '안녕하세요! 저는 보성 녹차로 만든 상품을 인터넷으로 파는 박서윤이에요. 마침 방송 준비 중이었어요.', rom: 'annyeonghaseyo! jeoneun boseong nokcharo mandeun sangpumeul inteoneseuro paneun bakseoyunieyo. machim bangsong junbi jungieosseoyo.', vi: 'Xin chào! Tôi là Park Seoyun, bán sản phẩm làm từ trà xanh Boseong qua mạng. Đúng lúc tôi đang chuẩn bị phát sóng.' },
      { learn: ['teuksanmul', 'raibeu'] },
      { q: 'lp', w: 'teuksanmul' },
      { q: 'rp', w: 'raibeu' },
      { s: 'npc', w: 's_teuksan' },
      { r: [['그래서 가게에 녹차 상품이 이렇게 많군요.', 'geuraeseo gagee nokcha sangpumi ireoke mankunyo.', 'Thì ra vì vậy mà cửa hàng có nhiều sản phẩm trà xanh thế.'], ['보성에는 버스가 없어요?', 'boseongeneun beoseuga eopseoyo?', 'Ở Boseong không có xe buýt ạ?', 'Lạc đề: chị ấy đang nói về đặc sản'], 'aniyo'], ok: [0], h: 'Nói: thì ra vì vậy mà cửa hàng có nhiều sản phẩm trà xanh' },
      { learn: ['gagong', 'sinseondo'] },
      { q: 'lp', w: 'gagong' },
      { q: 'rp', w: 'sinseondo' },
      { s: 'npc', ko: '찻잎은 신선도가 중요해서 따자마자 바로 가공해요. 녹차 가루, 녹차 과자, 녹차 비누도 만들어요.', rom: 'channibeun sinseondoga jungyohaeseo ttajamaja baro gagonghaeyo. nokcha garu, nokcha gwaja, nokcha binudo mandeureoyo.', vi: 'Lá trà quan trọng nhất là độ tươi nên vừa hái xong là chế biến ngay. Chúng tôi làm bột trà xanh, bánh trà xanh, cả xà phòng trà xanh nữa.' },
      { gram: 'g_ja' },
      { s: 'npc', w: 's_ja' },
      { s: 'npc', ko: '혹시 물건을 인터넷에서 팔아 본 적 있어요?', rom: 'hoksi mulgeoneul inteoneseseo para bon jeok isseoyo?', vi: 'Bạn đã từng bán đồ trên mạng bao giờ chưa?' },
      { r: ['s_ja2', ['네, 중고 옷을 인터넷에 올렸자 한 시간 만에 다 팔렸어요.', 'ne, junggo oseul inteonese ollyeotja han sigan mane da pallyeosseoyo.', '(sai)', 'Mẫu: -자 gắn thẳng vào gốc, không chia quá khứ → 올리자'], ['네, 중고 옷을 인터넷에 올리자 아무도 안 사서 다 팔렸어요.', 'ne, junggo oseul inteonese ollija amudo an saseo da pallyeosseoyo.', 'Vâng, tôi vừa đăng lên mạng thì không ai mua nên đã bán hết.', 'Mâu thuẫn: không ai mua thì sao bán hết']], ok: [0], h: 'Kể: bạn vừa đăng quần áo cũ lên mạng là một tiếng sau đã bán hết' },
      { learn: ['ssodajida', 'maechul'] },
      { q: 'lp', w: 'ssodajida' },
      { q: 'rp', w: 'maechul' },
      { s: 'npc', ko: '라이브 방송을 시작하고 나서 매출이 세 배로 늘었어요. 방송 날에는 밤새 포장만 해요.', rom: 'raibeu bangsongeul sijakago naseo maechuri se baero neureosseoyo. bangsong nareneun bamsae pojangman haeyo.', vi: 'Từ khi bắt đầu phát trực tiếp, doanh thu tăng gấp ba. Hôm nào phát sóng là tôi đóng gói hàng suốt đêm.' },
      { learn: ['panro', 'yutong'] },
      { q: 'lp', w: 'panro' },
      { q: 'rp', w: 'yutong' },
      { s: 'npc', ko: '예전에는 판로가 없어서 농민들이 찻잎을 아주 싸게 팔았어요.', rom: 'yejeoneneun palloga eopseoseo nongmindeuri channibeul aju ssage parasseoyo.', vi: 'Trước đây không có đầu ra nên nông dân phải bán lá trà rất rẻ.' },
      { s: 'npc', w: 's_yutong' },
      { gram: 'g_damyeonseoyo' },
      { s: 'npc', w: 's_dameonseo' },
      { s: 'npc', ko: '하하, 소문이 빠르네요. 여러분도 저에 대해서 들은 이야기가 있어요?', rom: 'haha, somuni ppareuneyo. yeoreobundo jeoe daehaeseo deureun iyagiga isseoyo?', vi: 'Haha, tin đồn lan nhanh thật. Còn bạn có nghe chuyện gì về tôi không?' },
      { r: ['s_dameonseo2', ['다음 달부터 녹차 아이스크림도 택배로 보내다면서요?', 'daeum dalbuteo nokcha aiseukeurimdo taekbaero bonaedamyeonseoyo?', '(sai)', 'Động từ ở hiện tại: -ㄴ/는다면서요 → 보낸다면서요'], ['다음 달부터 녹차 아이스크림도 보낸다면서요? 저는 그런 이야기를 들은 적이 없어요.', 'daeum dalbuteo nokcha aiseukeurimdo bonaendamyeonseoyo? jeoneun geureon iyagireul deureun jeogi eopseoyo.', 'Nghe nói từ tháng sau chị gửi cả kem trà xanh phải không? Tôi chưa từng nghe chuyện đó.', 'Mâu thuẫn: -다면서요 là đã nghe nói']], ok: [0], h: 'Hỏi xác nhận: nghe nói từ tháng sau chị gửi cả kem trà xanh qua chuyển phát phải không' },
      { learn: ['jiyeokgyeongje'] },
      { q: 'rp', w: 'jiyeokgyeongje' },
      { s: 'npc', w: 's_jiyeok' },
      { q: 'build', w: 's_ja', tiles: ['라이브', '방송을', '시작하자', '주문이', '쏟아졌어요.'], extra: ['시작했자'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[보성 녹차 라이브 방송 안내]\n· 방송 시간: 매주 수요일 저녁 8시\n· 방송 중에 주문하면 10% 할인\n· 3만 원 이상 사면 배송비 무료\n· 녹차 아이스크림은 아직 택배로 보낼 수 없습니다.', ch: ['Mua từ 3 vạn won được miễn phí giao hàng', 'Phát sóng mỗi sáng thứ Tư', 'Kem trà xanh đã gửi chuyển phát được', 'Đặt hàng sau buổi phát mới được giảm giá'], a: 0, vi: '3만 원 이상 사면 배송비 무료 = mua từ 3 vạn won trở lên thì miễn phí giao hàng; 방송 중에 주문하면 10% 할인 = đặt trong lúc phát sóng thì giảm 10%', pv: '[Hướng dẫn buổi phát trực tiếp trà xanh Boseong] Giờ phát: 8 giờ tối thứ Tư hằng tuần. Đặt hàng trong lúc phát sóng được giảm 10%. Mua từ 3 vạn won trở lên miễn phí giao hàng. Kem trà xanh hiện chưa gửi chuyển phát được.' },
      { q: 'mc', ins: 'Nghe: điều gì khiến khách bắt đầu mua hàng?', audio: '저는 고향 마을의 감을 인터넷으로 팔고 있어요. 처음에는 사진을 대충 찍어서 올렸더니 아무도 안 샀어요. 그래서 감을 따는 과정을 영상으로 보여 주자 손님들이 믿고 사기 시작했어요.', ch: ['Quay video cảnh hái hồng cho khách xem', 'Giảm giá một nửa', 'Chụp ảnh qua loa', 'Mở cửa hàng ở Seoul'], a: 0, vi: '감을 따는 과정을 영상으로 보여 주자 손님들이 믿고 사기 시작했어요 = vừa quay video cảnh hái hồng cho xem thì khách tin và bắt đầu mua', pv: 'Tôi bán hồng của làng quê mình qua mạng. Lúc đầu tôi chụp ảnh qua loa rồi đăng lên thì chẳng ai mua. Vì vậy tôi quay video cảnh hái hồng cho khách xem, thế là khách tin và bắt đầu mua.' },
      { q: 'type', w: 'panro' },
      { q: 'dict', w: 'teuksanmul' },
      { s: 'npc', ko: '이제 방송 시작할 시간이에요. 잠깐 나와서 시청자들한테 인사해 줄래요?', rom: 'ije bangsong sijakal siganieyo. jamkkan nawaseo sicheongjadeulhante insahae jullaeyo?', vi: 'Đến giờ phát sóng rồi. Bạn ra chào người xem một chút được không?' },
      { r: [['네, 좋아요! 보성 녹차 많이 사랑해 주세요!', 'ne, joayo! boseong nokcha mani saranghae juseyo!', 'Vâng, được ạ! Mọi người hãy ủng hộ trà xanh Boseong nhé!'], ['아니요, 방송은 라디오로만 들어요.', 'aniyo, bangsongeun radioroman deureoyo.', 'Không, tôi chỉ nghe phát sóng bằng radio.', 'Lạc đề: chị ấy nhờ bạn chào người xem'], 'aniyo'], ok: [0], h: 'Nhận lời và chào người xem: hãy ủng hộ trà xanh Boseong' }
    ]
  }
});

Object.assign(GRAMMAR, {
  g_dallyeoitda: {
    r: 'boseong', title: 'N에 달려 있다', mean: 'tùy vào, phụ thuộc vào',
    rows: [['차 맛은 물의 온도에 달려 있어요', 'cha maseun murui ondoe dallyeo isseoyo', 'Vị trà tùy vào nhiệt độ nước'], ['맛있는 차는 우리는 사람의 정성에 달려 있어요', 'masinneun chaneun urineun saramui jeongseonge dallyeo isseoyo', 'Trà ngon hay không tùy vào sự tận tâm của người pha'], ['성공은 노력에 달려 있어요', 'seonggongeun noryeoge dallyeo isseoyo', 'Thành công phụ thuộc vào sự nỗ lực'], ['올해 수확은 날씨에 달려 있어요', 'olhae suhwageun nalssie dallyeo isseoyo', 'Vụ thu hoạch năm nay tùy vào thời tiết'], ['갈지 말지는 네 마음에 달려 있어', 'galji maljineun ne maeume dallyeo isseo', 'Đi hay không là tùy em']],
    text: 'Nói một kết quả được quyết định bởi điều gì. Gắn 에 달려 있다 sau danh từ: 온도에 달려 있다, 노력에 달려 있다; với người dùng 에게 달려 있다 (너에게 달려 있어). Có thể đứng sau mệnh đề -(으)ㄹ지, -느냐: 갈지 말지는 … 에 달려 있다. Gần nghĩa N에 따라 다르다 (đã học ở Vùng 24).',
    drill: [
      { ins: 'Chọn từ đúng', ko: '좋은 찻잎을 얻을 수 있는지는 봄 날씨(  ).', ch: ['에 달려 있어요', '가 달려 있어요', '에 달리고 해요', '를 달려 있어요'], a: 0, vi: 'Tùy vào thời tiết mùa xuân → 날씨에 달려 있어요', pv: 'Có được lá trà tốt hay không (  ) thời tiết mùa xuân.', chv: ['tùy vào', 'sai: phải là 에', 'sai', 'sai: phải là 에'] },
      { ins: '“Kết quả tùy vào sự nỗ lực của các bạn” nói thế nào?', ch: ['결과는 여러분의 노력에 달려 있어요.', '결과는 여러분의 노력이 달려 있어요.', '결과는 여러분의 노력에 달려 가요.', '노력은 결과에 달려 있어요.'], a: 0, vi: 'N에 달려 있다: 노력에 달려 있어요', chv: ['Kết quả tùy vào sự nỗ lực của các bạn.', 'sai: thiếu 에', 'sai: không đổi 있다 thành 가다', 'Nỗ lực tùy vào kết quả (ngược ý)'] }
    ]
  },
  g_mureop: {
    r: 'boseong', title: '-(으)ㄹ 무렵', mean: 'vào khoảng lúc, độ chừng khi',
    rows: [['벚꽃이 질 무렵에 첫 찻잎을 따요', 'beotkkochi jil mureobe cheot channibeul ttayo', 'Khoảng lúc hoa anh đào rụng thì hái lứa lá trà đầu tiên'], ['차 축제가 열릴 무렵에 오세요', 'cha chukjega yeollil mureobe oseyo', 'Hãy đến vào khoảng lúc lễ hội trà diễn ra'], ['해가 질 무렵 녹차밭이 가장 아름다워요', 'haega jil mureop nokchabachi gajang areumdawoyo', 'Lúc chiều tà, đồi chè đẹp nhất'], ['대학교를 졸업할 무렵에 진로를 정했어요', 'daehakgyoreul joreopal mureobe jilloreul jeonghaesseoyo', 'Khoảng lúc sắp tốt nghiệp đại học tôi đã chọn hướng đi'], ['어릴 무렵에는 시골에서 살았어요', 'eoril mureobeneun sigoreseo sarasseoyo', 'Hồi còn nhỏ tôi sống ở nông thôn']],
    text: 'Chỉ khoảng thời gian một việc xảy ra, không chính xác từng ngày. Gắn -(으)ㄹ 무렵 vào gốc động từ, tính từ: 지다 → 질 무렵, 열리다 → 열릴 무렵, 졸업하다 → 졸업할 무렵; kể cả chuyện đã qua vẫn dùng -(으)ㄹ: 어릴 무렵. Hay đi với 에: -(으)ㄹ 무렵에. Với danh từ chỉ thời gian: N 무렵 (그 무렵, 새벽 무렵).',
    drill: [
      { ins: 'Chọn từ đúng', ko: '봄비가 (  ) 딴 찻잎이 부드럽고 맛있어요.', ch: ['내릴 무렵에', '내린다니', '내리고 해서', '내릴까 해서'], a: 0, vi: 'Khoảng lúc mưa xuân rơi → 내릴 무렵에', pv: 'Lá trà hái (  ) thì mềm và ngon.', chv: ['vào khoảng lúc mưa xuân rơi', 'mưa xuân rơi cơ à (ngạc nhiên)', 'vì mưa rơi (và lý do khác)', 'vì định cho mưa'] },
      { ins: '“Khoảng lúc tôi đến Hàn Quốc, trời rất lạnh” nói thế nào?', ch: ['제가 한국에 올 무렵에는 날씨가 아주 추웠어요.', '제가 한국에 오는 무렵에는 날씨가 아주 추웠어요.', '제가 한국에 올 무렵에서는 날씨가 아주 추웠어요.', '제가 한국에 올 무렵에는 날씨가 아주 더웠어요.'], a: 0, vi: 'Luôn dùng -(으)ㄹ 무렵, kể cả chuyện đã qua: 올 무렵', chv: ['Khoảng lúc tôi đến Hàn Quốc, trời rất lạnh.', 'sai: phải là 올 무렵', 'sai: thời gian không đi với 에서', 'Khoảng lúc tôi đến Hàn Quốc, trời rất nóng (sai ý)'] }
    ]
  },
  g_gohaeseo: {
    r: 'boseong', title: '-고 해서', mean: 'vì … (và vài lẽ khác nữa) nên',
    rows: [['공기도 맑고 아이들 키우기도 좋고 해서 시골로 왔어요', 'gonggido malkko aideul kiugido joko haeseo sigollo wasseoyo', 'Không khí trong lành, nuôi con cũng tốt, vì những lẽ đó mà tôi về quê'], ['날씨도 좋고 해서 산책하러 나왔어요', 'nalssido joko haeseo sanchaekareo nawasseoyo', 'Trời cũng đẹp nên tôi ra ngoài đi dạo'], ['피곤하고 해서 일찍 잤어요', 'pigonhago haeseo iljjik jasseoyo', 'Mệt (và vì mấy lẽ khác) nên tôi ngủ sớm'], ['배도 고프고 해서 라면을 끓였어요', 'baedo gopeugo haeseo ramyeoneul kkeuryeosseoyo', 'Cũng đói bụng nên tôi nấu mì'], ['오랜만이고 해서 친구에게 전화했어요', 'oraenmanigo haeseo chinguege jeonhwahaesseoyo', 'Cũng lâu rồi nên tôi gọi cho bạn']],
    text: 'Nêu một lý do tiêu biểu, ngầm hiểu còn những lý do khác nữa. Gắn -고 해서 vào gốc động từ, tính từ: 좋다 → 좋고 해서, 피곤하다 → 피곤하고 해서; danh từ: N(이)고 해서 (오랜만이고 해서). Hay đi với 도: 날씨도 좋고 해서. Nhiều lý do: A-고 B-고 해서. Nghe nhẹ nhàng hơn -아/어서.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '오늘은 비도 (  ) 집에서 차를 마셨어요.', ch: ['오고 해서', '올 무렵', '온다니', '오자'], a: 0, vi: 'Trời cũng mưa (và vì lẽ khác) nên → 오고 해서', pv: 'Hôm nay trời cũng (  ) nên tôi uống trà ở nhà.', chv: ['mưa (và vì lẽ khác) nên', 'khoảng lúc mưa', 'mưa cơ à', 'vừa mưa thì'] },
      { ins: '“Trời cũng nóng nên tôi ăn kem trà xanh” nói thế nào?', ch: ['날씨도 덥고 해서 녹차 아이스크림을 먹었어요.', '날씨도 더워서 해서 녹차 아이스크림을 먹었어요.', '날씨도 덥고 해서서 녹차 아이스크림을 먹었어요.', '날씨도 춥고 해서 녹차 아이스크림을 먹었어요.'], a: 0, vi: 'Gắn -고 해서 vào gốc: 덥고 해서', chv: ['Trời cũng nóng nên tôi ăn kem trà xanh.', 'sai: không dùng -아/어서 trước 해서', 'sai: thừa 서', 'Trời cũng lạnh nên ăn kem (sai ý)'] }
    ]
  },
  g_lkkahada: {
    r: 'boseong', title: '-(으)ㄹ까 하다', mean: 'đang tính, định (chưa chắc chắn)',
    rows: [['올해는 녹차 과자도 팔아 볼까 해요', 'olhaeneun nokcha gwajado para bolkka haeyo', 'Năm nay tôi đang tính thử bán cả bánh trà xanh'], ['시골에서 한 달쯤 살아 볼까 해요', 'sigoreseo han daljjeum sara bolkka haeyo', 'Tôi đang tính thử sống ở nông thôn chừng một tháng'], ['주말에는 집에서 쉴까 해요', 'jumareneun jibeseo swilkka haeyo', 'Cuối tuần tôi định nghỉ ở nhà'], ['머리를 짧게 자를까 해요', 'meorireul jjalge jareulkka haeyo', 'Tôi đang tính cắt tóc ngắn'], ['회사를 그만둘까 했는데 조금 더 다니기로 했어요', 'hoesareul geumandulkka haenneunde jogeum deo danigiro haesseoyo', 'Tôi đã tính nghỉ việc nhưng quyết định làm thêm một thời gian nữa']],
    text: 'Nói dự định còn đang cân nhắc, chưa chắc chắn. Gắn -(으)ㄹ까 하다 vào gốc động từ: 팔다 → 팔까 해요, 쉬다 → 쉴까 해요, 자르다 → 자를까 해요; hay đi với -아/어 보다: 살아 볼까 해요. -(으)ㄹ까 했는데 = đã định … nhưng (rồi không làm). Đừng nhầm với -(으)ㄹ까 봐 (sợ rằng) đã học ở vùng trước.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '날씨가 좋아서 오후에는 녹차밭을 (  ) 해요.', ch: ['걸어 볼까', '걸어 볼까 봐', '걸어 보자', '걸어 봤자'], a: 0, vi: 'Đang tính thử đi dạo → 걸어 볼까 해요', pv: 'Trời đẹp nên chiều nay tôi (  ) dạo đồi chè.', chv: ['đang tính thử đi', 'sợ rằng sẽ đi', 'vừa đi thử thì', 'có đi thử cũng chẳng'] },
      { ins: '“Tôi đã định đi Jeju nhưng đổi sang Boseong” nói thế nào?', ch: ['제주도에 갈까 했는데 보성으로 바꿨어요.', '제주도에 갈까 봐 했는데 보성으로 바꿨어요.', '제주도에 가까 했는데 보성으로 바꿨어요.', '제주도에 갈까 해서 제주도에 갔어요.'], a: 0, vi: 'Đã định … nhưng → -(으)ㄹ까 했는데', chv: ['Tôi đã định đi Jeju nhưng đổi sang Boseong.', 'sai: -(으)ㄹ까 봐 là sợ rằng', 'sai: phải là 갈까', 'Vì định đi Jeju nên đã đi Jeju (sai ý)'] }
    ]
  },
  g_aoda: {
    r: 'boseong', title: '-아/어 오다 · -아/어 가다', mean: 'làm liên tục (từ trước đến nay / từ nay về sau)',
    rows: [['우리 가족은 3대째 이 차밭을 지켜 왔어요', 'uri gajogeun samdaejjae i chabateul jikyeo wasseoyo', 'Gia đình tôi đã giữ đồi chè này suốt 3 đời'], ['손자가 앞으로도 잘 지켜 갈 거예요', 'sonjaga apeurodo jal jikyeo gal geoyeyo', 'Cháu tôi sẽ tiếp tục giữ gìn từ nay về sau'], ['10년 동안 한국어를 공부해 왔어요', 'simnyeon dongan hangugeoreul gongbuhae wasseoyo', 'Tôi đã học tiếng Hàn suốt 10 năm nay'], ['일이 거의 다 끝나 가요', 'iri geoui da kkeunna gayo', 'Công việc sắp xong rồi'], ['날씨가 점점 따뜻해져 가요', 'nalssiga jeomjeom ttatteutaejyeo gayo', 'Thời tiết đang ấm dần lên']],
    text: 'Nói một việc kéo dài theo thời gian. -아/어 오다: từ quá khứ đến bây giờ (지켜 왔어요, 공부해 왔어요). -아/어 가다: từ bây giờ tiếp về sau, hoặc đang dần tiến tới một điểm (지켜 갈 거예요, 끝나 가요 = sắp xong). Chia gốc như -아/어요: 지키다 → 지켜, 공부하다 → 공부해.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '할머니는 50년 동안 손으로 찻잎을 (  ).', ch: ['따 오셨어요', '따 가셨어요', '따 볼까 하셨어요', '딸 무렵이에요'], a: 0, vi: 'Từ trước đến nay → -아/어 오다: 따 오셨어요', pv: 'Bà đã (  ) lá trà bằng tay suốt 50 năm.', chv: ['đã hái suốt (đến nay)', 'hái tiếp về sau (sai thời)', 'đã tính thử hái', 'khoảng lúc hái'] },
      { ins: '“Bài tập sắp xong rồi” nói thế nào?', ch: ['숙제가 거의 다 끝나 가요.', '숙제가 거의 다 끝나 왔어요.', '숙제가 거의 다 끝나고 가요.', '숙제를 이제 막 시작했어요.'], a: 0, vi: 'Đang dần tới chỗ xong → 끝나 가요', chv: ['Bài tập sắp xong rồi.', 'sai: hướng tới phía trước dùng 가다', 'sai: không có 고', 'Bài tập vừa mới bắt đầu (sai ý)'] }
    ]
  },
  g_dani: {
    r: 'boseong', title: '-다니', mean: '… ư! thật không ngờ (ngạc nhiên, cảm thán)',
    rows: [['손자가 차밭을 물려받겠다니 정말 기뻐요', 'sonjaga chabateul mullyeobatgetdani jeongmal gippeoyo', 'Cháu nói sẽ nhận lại đồi chè, vui quá'], ['10만 명이나 본다니 정말 대단해요', 'simman myeongina bondani jeongmal daedanhaeyo', 'Có đến 10 vạn người xem ư, giỏi thật'], ['벌써 봄이라니 시간이 정말 빨라요', 'beolsseo bomirani sigani jeongmal ppallayo', 'Đã sang xuân rồi ư, thời gian trôi nhanh thật'], ['이렇게 맛있는 차를 공짜로 주시다니 감사합니다', 'ireoke masinneun chareul gongjjaro jusidani gamsahamnida', 'Cho trà ngon thế này miễn phí, cảm ơn nhiều ạ'], ['그 사람이 거짓말을 했다니 믿을 수 없어요', 'geu sarami geojinmareul haetdani mideul su eopseoyo', 'Người đó đã nói dối ư, không thể tin được']],
    text: 'Bày tỏ cảm xúc (ngạc nhiên, vui, tiếc, bực) trước một việc vừa biết hoặc vừa thấy; vế sau thường là cảm xúc: 기뻐요, 대단해요, 믿을 수 없어요. Gắn như câu tường thuật: động từ -ㄴ/는다니 (본다니) hoặc gắn thẳng -다니 vào gốc (주시다니), tính từ -다니 (좋다니), quá khứ -았/었다니 (했다니), ý định -겠다니, danh từ -(이)라니 (봄이라니).',
    drill: [
      { ins: 'Chọn từ đúng', ko: '이 차를 1년에 한 번밖에 못 (  ) 정말 귀하네요.', ch: ['만든다니', '만들 무렵', '만들고 해서', '만들까 해서'], a: 0, vi: 'Ngạc nhiên vì một năm chỉ làm được một lần → 만든다니', pv: 'Trà này một năm chỉ (  ) được một lần ư, quý thật.', chv: ['làm được ư (ngạc nhiên)', 'khoảng lúc làm', 'làm (và vì lẽ khác) nên', 'vì định làm'] },
      { ins: '“Đã 9 giờ rồi ư! Muộn rồi” nói thế nào?', ch: ['벌써 9시라니! 늦었어요.', '벌써 9시라니가! 늦었어요.', '벌써 9시이라니! 늦었어요.', '벌써 9시라니! 아직 일러요.'], a: 0, vi: 'Danh từ → -(이)라니; 9시 đọc là 아홉 시, không có patchim → 9시라니', chv: ['Đã 9 giờ rồi ư! Muộn rồi.', 'sai: thừa 가', 'sai: 시 không có patchim → 시라니', 'Đã 9 giờ rồi ư! Còn sớm (mâu thuẫn)'] }
    ]
  },
  g_ja: {
    r: 'boseong', title: '-자', mean: 'vừa … thì (liền xảy ra)',
    rows: [['라이브 방송을 시작하자 주문이 쏟아졌어요', 'raibeu bangsongeul sijakaja jumuni ssodajyeosseoyo', 'Vừa bắt đầu phát trực tiếp thì đơn hàng đổ về tới tấp'], ['중고 옷을 인터넷에 올리자 한 시간 만에 다 팔렸어요', 'junggo oseul inteonese ollija han sigan mane da pallyeosseoyo', 'Vừa đăng quần áo cũ lên mạng thì một tiếng sau đã bán hết'], ['봄비가 내리자 찻잎이 쑥쑥 자랐어요', 'bombiga naerija channibi ssukssuk jarasseoyo', 'Mưa xuân vừa rơi thì lá trà mọc vùn vụt'], ['문을 열자 녹차 향이 났어요', 'muneul yeolja nokcha hyangi nasseoyo', 'Vừa mở cửa thì thoảng mùi trà xanh'], ['선생님이 들어오시자 학생들이 조용해졌어요', 'seonsaengnimi deureoosija haksaengdeuri joyonghaejyeosseoyo', 'Thầy vừa bước vào thì học sinh im lặng']],
    text: 'Vế trước vừa xảy ra thì vế sau xảy ra theo, thường là kết quả hay điều phát hiện ngay sau đó. Gắn -자 thẳng vào gốc động từ, không chia thì: 시작하다 → 시작하자, 올리다 → 올리자, 열다 → 열자; thì quá khứ để ở vế sau (쏟아졌어요). Vế sau không dùng mệnh lệnh, rủ rê. Gần -자마자 đã học trước đây, nhưng -자 nhấn mạnh quan hệ trước – sau, nguyên nhân – kết quả, hay gặp trong văn kể chuyện.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '가격을 반으로 (  ) 손님이 두 배로 늘었어요.', ch: ['내리자', '내렸자', '내린다니', '내릴까 해서'], a: 0, vi: 'Vừa giảm giá một nửa thì khách tăng gấp đôi → 내리자', pv: '(  ) giá xuống một nửa thì khách tăng gấp đôi.', chv: ['vừa giảm', 'sai: -자 không chia quá khứ', 'giảm cơ à', 'vì định giảm'] },
      { ins: '“Vừa uống trà xanh thì người ấm lên” nói thế nào?', ch: ['녹차를 마시자 몸이 따뜻해졌어요.', '녹차를 마셨자 몸이 따뜻해졌어요.', '녹차를 마시자 몸이 따뜻해지세요.', '녹차를 마시자 몸이 차가워졌어요.'], a: 0, vi: '-자 gắn vào gốc; vế sau không dùng mệnh lệnh', chv: ['Vừa uống trà xanh thì người ấm lên.', 'sai: không chia quá khứ trước -자', 'sai: vế sau không dùng -(으)세요', 'Vừa uống trà thì người lạnh đi (sai ý)'] }
    ]
  },
  g_damyeonseoyo: {
    r: 'boseong', title: '-다면서요?', mean: 'nghe nói … phải không?',
    rows: [['요즘 보성 녹차가 외국에서도 인기가 많다면서요?', 'yojeum boseong nokchaga oegugeseodo ingiga mantamyeonseoyo?', 'Nghe nói dạo này trà xanh Boseong được ưa chuộng cả ở nước ngoài phải không?'], ['한국어 공부를 시작한 지 2년밖에 안 됐다면서요?', 'hangugeo gongbureul sijakan ji inyeonbakke an dwaetdamyeonseoyo?', 'Nghe nói bạn mới học tiếng Hàn được 2 năm thôi phải không?'], ['다음 달부터 아이스크림도 택배로 보낸다면서요?', 'daeum dalbuteo aiseukeurimdo taekbaero bonaendamyeonseoyo?', 'Nghe nói từ tháng sau còn gửi cả kem qua chuyển phát phải không?'], ['내일 비가 온다면서요?', 'naeil biga ondamyeonseoyo?', 'Nghe nói mai trời mưa phải không?'], ['그분이 이 마을 이장님이라면서요?', 'geubuni i maeul ijangnimiramyeonseoyo?', 'Nghe nói ông ấy là trưởng thôn làng này phải không?']],
    text: 'Hỏi lại để xác nhận điều mình đã nghe được từ người khác. Chia như câu tường thuật: tính từ -다면서요 (많다면서요), động từ -ㄴ/는다면서요 (보낸다면서요, 온다면서요), quá khứ -았/었다면서요 (됐다면서요), danh từ -(이)라면서요 (이장님이라면서요). Nói thân mật bỏ 요: -다면서?',
    drill: [
      { ins: 'Chọn từ đúng', ko: '가: 서윤 씨, 다음 주에 텔레비전에 (  )?\n나: 네, 어떻게 알았어요?', ch: ['나온다면서요', '나올 무렵이에요', '나오고 해서요', '나오자요'], a: 0, vi: 'Xác nhận điều đã nghe → 나온다면서요?', pv: 'A: Chị Seoyun, nghe nói tuần sau chị (  ) truyền hình phải không?  B: Vâng, sao bạn biết?', chv: ['nghe nói sẽ lên … phải không', 'khoảng lúc lên', 'vì lên (và vì lẽ khác)', 'sai'] },
      { ins: '“Nghe nói bạn đã đi Boseong về rồi phải không?” nói thế nào?', ch: ['보성에 다녀왔다면서요?', '보성에 다녀왔면서요?', '보성에 다녀왔다니면서요?', '보성에 다녀올까 해요.'], a: 0, vi: 'Quá khứ → -았/었다면서요', chv: ['Nghe nói bạn đã đi Boseong về rồi phải không?', 'sai: thiếu 다', 'sai', 'Tôi đang tính đi Boseong (sai ý)'] }
    ]
  }
});

TESTS.boseong = [
  { sec: 'nghe', audio: '녹차는 몇 도 물에 우려야 맛있어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['70도쯤으로 식힌 물에 우리세요. 맛은 물의 온도에 달려 있어요.', '녹차밭은 아주 넓어요.', '저는 커피를 좋아해요.', '찻잔이 예뻐요.'], a: 0, vi: 'Hỏi cách pha → trả lời nhiệt độ nước: N에 달려 있다.', pv: 'Trà xanh phải hãm bằng nước bao nhiêu độ thì mới ngon?', chv: ['Hãy hãm bằng nước để nguội còn khoảng 70 độ. Vị trà tùy vào nhiệt độ nước.', 'Đồi chè rất rộng.', 'Tôi thích cà phê.', 'Chén trà đẹp quá.'] },
  { sec: 'nghe', audio: '이번 방학에 뭐 할 거예요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['아직 잘 모르겠지만 시골에 가서 일을 좀 도와 볼까 해요.', '지난 방학에 시골에 다녀왔어요.', '시골은 공기가 맑아요.', '네, 방학이 좋아요.'], a: 0, vi: 'Hỏi dự định → -(으)ㄹ까 해요.', pv: 'Kỳ nghỉ lần này bạn sẽ làm gì?', chv: ['Tôi chưa chắc lắm nhưng đang tính về quê giúp việc một chút.', 'Kỳ nghỉ trước tôi đã về quê.', 'Nông thôn không khí trong lành.', 'Vâng, tôi thích kỳ nghỉ.'] },
  { sec: 'nghe', audio: '할머니, 이 차밭은 언제부터 하셨어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['시집온 뒤로 50년 동안 이 차밭을 지켜 왔지요.', '차밭은 산 아래에 있어요.', '찻잎을 많이 땄어요.', '손자가 서울에 살아요.'], a: 0, vi: 'Hỏi từ bao giờ → -아/어 오다.', pv: 'Bà ơi, bà làm đồi chè này từ bao giờ ạ?', chv: ['Từ khi về làm dâu, bà đã giữ đồi chè này suốt 50 năm.', 'Đồi chè ở dưới chân núi.', 'Bà đã hái nhiều lá trà.', 'Cháu bà sống ở Seoul.'] },
  { sec: 'nghe', audio: '녹차 과자가 벌써 다 팔렸다면서요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['네, 방송에서 소개하자 30분 만에 다 팔렸어요.', '녹차 과자는 달아요.', '과자를 사러 가요.', '가게가 아주 커요.'], a: 0, vi: 'Hỏi xác nhận tin đã nghe → trả lời với -자.', pv: 'Nghe nói bánh trà xanh đã bán hết rồi phải không?', chv: ['Vâng, vừa giới thiệu trên sóng là 30 phút sau đã hết sạch.', 'Bánh trà xanh ngọt.', 'Tôi đi mua bánh.', 'Cửa hàng rất lớn.'] },
  { sec: 'nghe', audio: '보성 녹차밭에서 안내 말씀 드립니다. 오늘 오후 3시부터 찻잎 따기 체험이 있습니다. 체험은 30분 동안 진행되며, 직접 딴 찻잎은 찻집에서 덖어서 가져가실 수 있습니다. 비가 오면 체험은 찻집 안의 다도 체험으로 바뀝니다.', ins: 'Thông báo nói gì?', ch: ['Lá trà tự hái có thể đem sao ở quán trà rồi mang về', 'Trải nghiệm hái trà kéo dài 3 tiếng', 'Trời mưa thì trải nghiệm bị hủy', 'Trải nghiệm bắt đầu lúc 3 giờ sáng'], a: 0, vi: '직접 딴 찻잎은 찻집에서 덖어서 가져가실 수 있습니다 = lá trà tự hái có thể đem sao ở quán trà rồi mang về; 비가 오면 … 다도 체험으로 바뀝니다 = trời mưa thì đổi sang trải nghiệm trà đạo', pv: 'Đồi chè Boseong xin thông báo. Từ 3 giờ chiều nay có trải nghiệm hái lá trà. Trải nghiệm kéo dài 30 phút, lá trà tự tay hái có thể đem sao ở quán trà rồi mang về. Nếu trời mưa, trải nghiệm sẽ đổi thành trải nghiệm trà đạo trong quán.' },
  { sec: 'nghe', audio: '저는 서울에서 디자이너로 일하다가 2년 전에 고향인 보성으로 돌아왔어요. 지금은 부모님의 녹차밭 일을 도우면서 녹차 상품의 포장을 새로 디자인하고 있어요. 포장을 바꾸자 젊은 손님들이 많이 찾아와서 매출도 늘었어요.', ins: 'Người nói đang làm gì ở Boseong?', ch: ['Thiết kế lại bao bì sản phẩm trà xanh', 'Mở quán cà phê', 'Làm thiết kế cho công ty ở Seoul', 'Dạy trà đạo'], a: 0, vi: '녹차 상품의 포장을 새로 디자인하고 있어요 = đang thiết kế lại bao bì cho sản phẩm trà xanh', pv: 'Tôi từng làm thiết kế ở Seoul rồi 2 năm trước trở về quê là Boseong. Giờ tôi vừa giúp bố mẹ làm đồi chè vừa thiết kế lại bao bì cho sản phẩm trà xanh. Vừa đổi bao bì thì khách trẻ tìm đến nhiều nên doanh thu cũng tăng.' },
  { sec: 'đọc', ko: '[보성 녹차 축제 안내]\n· 기간: 5월 1일 ~ 5월 5일\n· 장소: 녹차밭 입구 광장\n· 찻잎 따기 체험: 하루 2번, 미리 신청한 사람만\n· 녹차 아이스크림 만들기: 어린이 무료\n· 축제 기간에는 주차장이 복잡하므로 셔틀버스를 이용하세요.', ins: 'Câu nào đúng?', ch: ['Trẻ em làm kem trà xanh miễn phí', 'Ai cũng hái trà được mà không cần đăng ký', 'Lễ hội kéo dài cả tháng 5', 'Nên đi ô tô riêng vì bãi đỗ rộng'], a: 0, vi: '녹차 아이스크림 만들기: 어린이 무료 = làm kem trà xanh: trẻ em miễn phí; 미리 신청한 사람만 = chỉ người đăng ký trước', pv: '[Hướng dẫn lễ hội trà xanh Boseong] Thời gian: 1/5 – 5/5. Địa điểm: quảng trường trước lối vào đồi chè. Trải nghiệm hái lá trà: mỗi ngày 2 lần, chỉ dành cho người đăng ký trước. Làm kem trà xanh: trẻ em miễn phí. Trong thời gian lễ hội bãi đỗ xe rất đông nên hãy đi xe buýt đưa đón.' },
  { sec: 'đọc', ko: '가: 녹차밭은 언제 가면 제일 예뻐요?\n나: 해가 (    ) 가면 노을과 녹차밭이 정말 아름다워요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['질 무렵에', '진다니', '지고 해서', '지자고'], a: 0, vi: 'Khoảng lúc mặt trời lặn → 질 무렵에.', pv: 'A: Đồi chè đi lúc nào đẹp nhất?  B: Đi (  ) thì ráng chiều với đồi chè đẹp lắm.', chv: ['khoảng lúc mặt trời lặn', 'mặt trời lặn ư', 'mặt trời lặn (và vì lẽ khác) nên', 'rủ mặt trời lặn'] },
  { sec: 'đọc', ko: '가: 왜 이렇게 일찍 일어났어요?\n나: 오늘은 찻잎도 따야 하고 (    ) 일찍 일어났어요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['바쁘고 해서', '바쁠 무렵', '바쁘다니', '바쁘자'], a: 0, vi: 'Bận (và vì lẽ khác) nên → 바쁘고 해서.', pv: 'A: Sao bạn dậy sớm thế?  B: Hôm nay phải hái lá trà, lại (  ) nên tôi dậy sớm.', chv: ['bận (và vì lẽ khác) nên', 'khoảng lúc bận', 'bận cơ à', 'vừa bận thì'] },
  { sec: 'đọc', ko: '보성은 한국에서 녹차를 가장 많이 생산하는 지역이다. 산비탈을 따라 계단처럼 만든 녹차밭은 봄이 되면 연두색으로 물들어 많은 관광객이 찾는다. 하지만 농촌 고령화로 찻잎을 딸 일손이 부족해지자, 마을에서는 귀농한 젊은이들과 함께 기계로 차를 수확하는 방법을 연구하고 있다. 또 녹차를 아이스크림이나 과자로 가공해 인터넷으로 팔면서 지역 경제도 살아나고 있다.', ins: 'Câu nào đúng với đoạn văn?', ch: ['Làng đang cùng người trẻ về quê nghiên cứu cách thu hoạch trà bằng máy', 'Boseong sản xuất ít trà xanh nhất Hàn Quốc', 'Mùa xuân đồi chè chuyển sang màu đỏ', 'Trà xanh Boseong chỉ bán ở chợ'], a: 0, vi: '귀농한 젊은이들과 함께 기계로 차를 수확하는 방법을 연구하고 있다 = đang cùng những người trẻ về quê làm nông nghiên cứu cách thu hoạch trà bằng máy', pv: 'Boseong là vùng sản xuất nhiều trà xanh nhất Hàn Quốc. Những đồi chè làm thành bậc thang men theo sườn núi, đến mùa xuân nhuộm màu xanh non nên rất nhiều khách du lịch tìm đến. Nhưng vì nông thôn già hóa, người hái lá trà ngày càng thiếu, làng đang cùng những người trẻ về quê làm nông nghiên cứu cách thu hoạch trà bằng máy. Ngoài ra, nhờ chế biến trà xanh thành kem, bánh rồi bán qua mạng, kinh tế địa phương cũng đang khởi sắc.' }
];

Object.assign(NPCS, {
  teamaster: { name: 'Cô Jiyeon', ko: '다도 선생님 서지연', topic: 'teaculture' },
  farmerkang: { name: 'Anh Minho', ko: '귀농 청년 강민호', topic: 'returnfarm' },
  grandmajeong: { name: 'Bà Sunja', ko: '차밭 할머니 정순자', topic: 'generation' },
  livepark: { name: 'Chị Seoyun', ko: '녹차 상품 판매자 박서윤', topic: 'localtrade' },
  icecreamkim: { name: 'Anh Junho', ko: '아이스크림 가게 사장 김준호', topic: 'test' }
});

Object.assign(QUEST, {
  teaculture: { text: 'Vào quán trà học trà đạo với cô Jiyeon', npc: 'teamaster' },
  returnfarm: { text: 'Gặp anh Minho, người bỏ Seoul về làm đồi chè', npc: 'farmerkang' },
  generation: { text: 'Nghe bà Sunja kể chuyện đồi chè ba đời', npc: 'grandmajeong' },
  localtrade: { text: 'Gặp chị Seoyun đang chuẩn bị phát trực tiếp bán trà', npc: 'livepark' },
  test_boseong: { text: 'Làm bài thi thử ở quán kem trà xanh của anh Junho', npc: 'icecreamkim' },
  done_boseong: { text: 'Bạn đã học xong Vùng 26. Đi xe buýt ở cổng phía đông lên Paju, tới Vùng 27 (thành phố sách Paju)', npc: null }
});

TEST_INTRO.boseong = [
  { s: 'npc', ko: '어서 오세요! 보성에 오면 녹차 아이스크림은 꼭 먹어야지요. 저는 이 가게 사장 김준호예요.', rom: 'eoseo oseyo! boseonge omyeon nokcha aiseukeurimeun kkok meogeoyajiyo. jeoneun i gage sajang gimjunhoyeyo.', vi: 'Mời vào! Đến Boseong thì nhất định phải ăn kem trà xanh. Tôi là Kim Junho, chủ quán này.' },
  { s: 'npc', ko: '오늘은 특별 행사가 있어요. 시험을 다 맞히면 아이스크림이 공짜예요! 자, 시작해 볼까요?', rom: 'oneureun teukbyeol haengsaga isseoyo. siheomeul da matimyeon aiseukeurimi gongjjayeyo! ja, sijakae bolkkayo?', vi: 'Hôm nay có sự kiện đặc biệt. Làm đúng hết bài thi là kem miễn phí! Nào, bắt đầu nhé? 6 câu nghe, 4 câu đọc, giống đề TOPIK II.' }
];
