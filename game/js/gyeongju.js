// Hàn Du Ký — Vùng 13: Cố đô Gyeongju (TOPIK 2, vùng 4). Tham quan di tích, nghe chuyện Silla, lễ hội đèn lồng, đổi trả đồ lưu niệm
REGIONS.gyeongju = { n: 13, lv: 2, name: 'Cố đô Gyeongju', ko: '경주 역사 도시', short: 'Gyeongju', topics: ['heritage', 'silla', 'festival', 'exchange'], test: 'gwanjang', explore: 'oldcapital', spawn: [130, 640] };
REGION_ORDER.push('gyeongju');
Object.assign(TOPIC_NAME, { heritage: 'Tham quan di tích', silla: 'Chuyện xưa Silla', festival: 'Lễ hội đèn lồng', exchange: 'Đổi trả đồ lưu niệm', oldcapital: 'Khám phá cố đô' });
Object.assign(TOPIC_KO, { heritage: '문화재 관람', silla: '신라 이야기', festival: '축제', exchange: '교환과 환불', oldcapital: '경주' });

Object.assign(W, {
  // ── Tham quan di tích ──
  munhwajae: { ko: '문화재', rom: 'munhwajae', vi: 'Di sản văn hoá, di tích (đồ vật, công trình xưa được giữ gìn)', t: 'heritage', ic: 'i:heritage' },
  ipjangnyo: { ko: '입장료', rom: 'ipjangnyo', vi: 'Phí vào cửa', t: 'heritage', ic: 'i:entryfee' },
  gwallam: { ko: '관람', rom: 'gwallam', vi: 'Việc tham quan, xem (di tích, triển lãm, buổi diễn) — 관람해요', t: 'heritage', ic: 'i:viewing' },
  haeseol: { ko: '해설', rom: 'haeseol', vi: 'Lời thuyết minh, giải thích (해설사 = người thuyết minh)', t: 'heritage', ic: 'i:guidetalk' },
  chwaryeong: { ko: '촬영', rom: 'chwaryeong', vi: 'Việc chụp ảnh, quay phim', t: 'heritage', ic: 'i:camerashot' },
  geumji: { ko: '금지', rom: 'geumji', vi: 'Sự cấm (촬영 금지 = cấm chụp ảnh)', t: 'heritage', ic: 'i:forbidden' },
  manjyeoyo: { ko: '만져요', rom: 'manjyeoyo', vi: 'Sờ, chạm vào — từ gốc 만지다', t: 'heritage', ic: 'i:touch' },
  tap: { ko: '탑', rom: 'tap', vi: 'Tháp (thường là tháp đá trong chùa)', t: 'heritage', ic: 'i:pagoda' },
  jeol: { ko: '절', rom: 'jeol', vi: 'Ngôi chùa', t: 'heritage', ic: 'i:temple' },
  s_eoreun: { ko: '어른 입장료는 육천 원이에요.', rom: 'eoreun ipjangnyoneun yukcheon wonieyo.', vi: 'Phí vào cửa người lớn là 6.000 won.', t: 'heritage' },
  s_haeseoreun: { ko: '해설은 매일 열 시하고 두 시에 있어요.', rom: 'haeseoreun maeil yeol sihago du sie isseoyo.', vi: 'Ngày nào cũng có thuyết minh lúc 10 giờ và 2 giờ.', t: 'heritage' },
  s_bolmanhan: { ko: '불국사는 경주에서 꼭 볼 만한 곳이에요.', rom: 'bulguksaneun gyeongjueseo kkok bol manhan gosieyo.', vi: 'Bulguksa là nơi rất đáng xem ở Gyeongju.', t: 'heritage' },
  s_manjimyeon: { ko: '탑을 손으로 만지면 안 돼요.', rom: 'tabeul soneuro manjimyeon an dwaeyo.', vi: 'Không được lấy tay sờ vào tháp.', t: 'heritage' },
  s_chwaryeong: { ko: '법당 안에서는 사진 촬영이 금지예요.', rom: 'beopdang aneseoneun sajin chwaryeongi geumjiyeyo.', vi: 'Bên trong điện thờ thì cấm chụp ảnh.', t: 'heritage' },
  s_wabonikka: { ko: '직접 와 보니까 사진보다 훨씬 아름다워요.', rom: 'jikjeop wa bonikka sajinboda hwolssin areumdawoyo.', vi: 'Đến tận nơi mới thấy đẹp hơn trong ảnh nhiều.', t: 'heritage' },

  // ── Chuyện xưa Silla ──
  silla: { ko: '신라', rom: 'silla', vi: 'Silla (vương quốc xưa của Hàn Quốc, kinh đô ở Gyeongju gần 1.000 năm)', t: 'silla', ic: 'i:sillacrown' },
  yeoksa: { ko: '역사', rom: 'yeoksa', vi: 'Lịch sử', t: 'silla', ic: 'i:historybook' },
  wang: { ko: '왕', rom: 'wang', vi: 'Vua', t: 'silla', ic: 'i:king' },
  wangneung: { ko: '왕릉', rom: 'wangneung', vi: 'Lăng mộ của vua', t: 'silla', ic: 'i:royaltomb' },
  yennal: { ko: '옛날', rom: 'yennal', vi: 'Ngày xưa (옛날이야기 = chuyện ngày xưa)', t: 'silla', ic: 'i:oldtimes' },
  jeonseol: { ko: '전설', rom: 'jeonseol', vi: 'Truyền thuyết', t: 'silla', ic: 'i:legend' },
  sudo: { ko: '수도', rom: 'sudo', vi: 'Thủ đô, kinh đô', t: 'silla', ic: 'i:capital' },
  sewoyo: { ko: '세워요', rom: 'sewoyo', vi: 'Dựng lên, xây (tháp, tượng, đất nước) — từ gốc 세우다', t: 'silla', ic: 'i:buildup' },
  cheonmundae: { ko: '천문대', rom: 'cheonmundae', vi: 'Đài thiên văn (nơi ngắm sao, quan sát bầu trời)', t: 'silla', ic: 'i:stargaze' },
  s_sudoyeosseoyo: { ko: '경주는 천 년 동안 신라의 수도였어요.', rom: 'gyeongjuneun cheon nyeon dongan sillaui sudoyeosseoyo.', vi: 'Gyeongju từng là kinh đô của Silla suốt một nghìn năm.', t: 'silla' },
  s_wangneungieyo: { ko: '이 언덕들은 모두 신라 왕의 왕릉이에요.', rom: 'i eondeokdeureun modu silla wangui wangneungieyo.', vi: 'Những ngọn đồi này đều là lăng mộ của các vua Silla.', t: 'silla' },
  s_bodeon: { ko: '첨성대는 옛날 사람들이 별을 보던 천문대예요.', rom: 'cheomseongdaeneun yennal saramdeuri byeoreul bodeon cheonmundaeyeyo.', vi: 'Cheomseongdae là đài thiên văn nơi người xưa từng ngắm sao.', t: 'silla' },
  s_haejusideon: { ko: '어릴 때 할머니가 해 주시던 이야기가 생각나요.', rom: 'eoril ttae halmeoniga hae jusideon iyagiga saenggangnayo.', vi: 'Tôi nhớ những câu chuyện bà từng kể hồi nhỏ.', t: 'silla' },
  s_taeeonatdaeyo: { ko: '전설에 따르면 첫 번째 왕은 알에서 태어났대요.', rom: 'jeonseore ttareumyeon cheot beonjjae wangeun areseo taeeonatdaeyo.', vi: 'Theo truyền thuyết, nghe nói vị vua đầu tiên sinh ra từ một quả trứng.', t: 'silla' },
  s_sewotdaeyo: { ko: '석가탑은 천삼백 년 전에 세웠대요.', rom: 'seokgatabeun cheonsambaek nyeon jeone sewotdaeyo.', vi: 'Nghe nói tháp Seokga được dựng từ 1.300 năm trước.', t: 'silla' },

  // ── Lễ hội đèn lồng ──
  chukje: { ko: '축제', rom: 'chukje', vi: 'Lễ hội', t: 'festival', ic: 'i:festival' },
  gongyeon: { ko: '공연', rom: 'gongyeon', vi: 'Buổi biểu diễn (ca nhạc, múa, kịch)', t: 'festival', ic: 'i:stageshow' },
  yeollyeoyo: { ko: '열려요', rom: 'yeollyeoyo', vi: 'Được tổ chức, được mở (lễ hội, cửa) — từ gốc 열리다', t: 'festival', ic: 'i:opened' },
  yeondeung: { ko: '연등', rom: 'yeondeung', vi: 'Đèn lồng hoa sen', t: 'festival', ic: 'i:lotuslamp' },
  maejin: { ko: '매진', rom: 'maejin', vi: 'Việc bán hết vé, hết hàng (매진됐어요 = hết vé rồi)', t: 'festival', ic: 'i:soldout' },
  bulkkonnori: { ko: '불꽃놀이', rom: 'bulkkonnori', vi: 'Pháo hoa, màn bắn pháo hoa', t: 'festival', ic: 'i:fireworks' },
  haengsajang: { ko: '행사장', rom: 'haengsajang', vi: 'Khu tổ chức sự kiện', t: 'festival', ic: 'i:eventarea' },
  jawonbongsa: { ko: '자원봉사', rom: 'jawonbongsa', vi: 'Việc tình nguyện (자원봉사자 = tình nguyện viên)', t: 'festival', ic: 'i:volunteer' },
  bumbyeoyo: { ko: '붐벼요', rom: 'bumbyeoyo', vi: 'Đông đúc, chen chúc — từ gốc 붐비다', t: 'festival', ic: 'i:crowd' },
  s_jawonbongsareul: { ko: '저는 축제에서 자원봉사를 하고 있어요.', rom: 'jeoneun chukjeeseo jawonbongsareul hago isseoyo.', vi: 'Tôi đang làm tình nguyện ở lễ hội.', t: 'festival' },
  s_chukjega: { ko: '이번 주말에 경주에서 신라 문화 축제가 열려요.', rom: 'ibeon jumare gyeongjueseo silla munhwa chukjega yeollyeoyo.', vi: 'Cuối tuần này ở Gyeongju có lễ hội văn hoá Silla.', t: 'festival' },
  s_pallyeosseoyo: { ko: '저녁 공연 표는 벌써 다 팔렸어요.', rom: 'jeonyeok gongyeon pyoneun beolsseo da pallyeosseoyo.', vi: 'Vé buổi diễn tối đã bán hết rồi.', t: 'festival' },
  s_jalboyeoyo: { ko: '저기 다리 위에서 불꽃놀이가 잘 보여요.', rom: 'jeogi dari wieseo bulkkonnoriga jal boyeoyo.', vi: 'Đứng trên cây cầu đằng kia nhìn pháo hoa rất rõ.', t: 'festival' },
  s_gipeulsurok: { ko: '밤이 깊을수록 연등이 더 예뻐 보여요.', rom: 'bami gipeulsurok yeondeungi deo yeppeo boyeoyo.', vi: 'Đêm càng khuya thì đèn lồng trông càng đẹp.', t: 'festival' },
  s_maneulsurok: { ko: '사람이 많을수록 손을 꼭 잡고 다니세요.', rom: 'sarami maneulsurok soneul kkok japgo daniseyo.', vi: 'Càng đông người thì càng phải nắm chặt tay nhau mà đi.', t: 'festival' },

  // ── Đổi trả đồ lưu niệm ──
  ginyeompum: { ko: '기념품', rom: 'ginyeompum', vi: 'Đồ lưu niệm', t: 'exchange', ic: 'i:souvenir' },
  chatjan: { ko: '찻잔', rom: 'chatjan', vi: 'Chén uống trà', t: 'exchange', ic: 'i:teacup' },
  heumjip: { ko: '흠집', rom: 'heumjip', vi: 'Vết xước, vết trầy', t: 'exchange', ic: 'i:scratch' },
  bullyang: { ko: '불량', rom: 'bullyang', vi: 'Lỗi, kém chất lượng (불량품 = hàng lỗi)', t: 'exchange', ic: 'i:defect' },
  kkaejyeosseoyo: { ko: '깨졌어요', rom: 'kkaejyeosseoyo', vi: 'Bị vỡ rồi — từ gốc 깨지다', t: 'exchange', ic: 'i:cracked' },
  gyohwan: { ko: '교환', rom: 'gyohwan', vi: 'Việc đổi hàng (교환해요 = đổi)', t: 'exchange', ic: 'i:swapitem' },
  yeongsujeung: { ko: '영수증', rom: 'yeongsujeung', vi: 'Hoá đơn, biên lai', t: 'exchange', ic: 'i:receipt' },
  hwanbul: { ko: '환불', rom: 'hwanbul', vi: 'Việc trả hàng lấy lại tiền, hoàn tiền (환불해요)', t: 'exchange', ic: 'i:refund' },
  pojang: { ko: '포장', rom: 'pojang', vi: 'Việc gói hàng, đóng gói (포장해 주세요 = gói giúp tôi)', t: 'exchange', ic: 'i:giftwrap' },
  s_heumjibi: { ko: '어제 여기에서 산 찻잔에 흠집이 있어요.', rom: 'eoje yeogieseo san chatjane heumjibi isseoyo.', vi: 'Cái chén trà tôi mua ở đây hôm qua có vết xước.', t: 'exchange' },
  s_gyohwanhal: { ko: '이거 다른 걸로 교환할 수 있어요?', rom: 'igeo dareun geollo gyohwanhal su isseoyo?', vi: 'Cái này đổi sang cái khác được không ạ?', t: 'exchange' },
  s_yeongsujeung: { ko: '영수증 가지고 오셨어요?', rom: 'yeongsujeung gajigo osyeosseoyo?', vi: 'Bạn có mang hoá đơn theo không?', t: 'exchange' },
  s_hwanbureun: { ko: '환불은 일주일 안에만 할 수 있어요.', rom: 'hwanbureun iljuil aneman hal su isseoyo.', vi: 'Hoàn tiền chỉ được trong vòng một tuần.', t: 'exchange' },
  s_daesine: { ko: '환불 대신에 새 찻잔으로 바꿔 주세요.', rom: 'hwanbul daesine sae chatjaneuro bakkwo juseyo.', vi: 'Thay vì hoàn tiền, xin đổi cho tôi chén trà mới.', t: 'exchange' },
  s_ongime: { ko: '온 김에 친구 선물도 하나 살게요.', rom: 'on gime chingu seonmuldo hana salgeyo.', vi: 'Nhân tiện đã đến, tôi mua thêm một món quà cho bạn.', t: 'exchange' },

  // ── Khám phá cố đô ──
  q_gyeongju: { ko: '경주', rom: 'gyeongju', vi: 'Gyeongju (cố đô của vương quốc Silla, ở tỉnh Gyeongsangbuk-do)', t: 'oldcapital' },
  q_bulguksa: { ko: '불국사', rom: 'bulguksa', vi: 'Chùa Bulguksa (di sản thế giới, xây thời Silla)', t: 'oldcapital' },
  q_seokgatap: { ko: '석가탑', rom: 'seokgatap', vi: 'Tháp Seokga (tháp đá ba tầng ở chùa Bulguksa)', t: 'oldcapital' },
  q_cheomseongdae: { ko: '첨성대', rom: 'cheomseongdae', vi: 'Cheomseongdae (đài thiên văn bằng đá cổ nhất Đông Á)', t: 'oldcapital' },
  q_daereungwon: { ko: '대릉원', rom: 'daereungwon', vi: 'Daereungwon (khu lăng các vua Silla, trông như những ngọn đồi cỏ)', t: 'oldcapital' },
  q_kkotbat: { ko: '유채꽃밭', rom: 'yuchaekkotbat', vi: 'Ruộng hoa cải dầu (cạnh Cheomseongdae, vàng rực mùa xuân)', t: 'oldcapital' },
  q_hwangnidan: { ko: '황리단길', rom: 'hwangnidangil', vi: 'Phố Hwangnidan (con phố nhà hanok có nhiều quán cà phê, cửa hàng)', t: 'oldcapital' },
  q_hanbokdaeyeo: { ko: '한복 대여점', rom: 'hanbok daeyeojeom', vi: 'Tiệm cho thuê hanbok', t: 'oldcapital' },
  q_gyeongjuppang: { ko: '경주빵', rom: 'gyeongjuppang', vi: 'Bánh Gyeongju (bánh nhân đậu đỏ, đặc sản của Gyeongju)', t: 'oldcapital' },
  q_bangmulgwan: { ko: '국립경주박물관', rom: 'gungnip gyeongju bangmulgwan', vi: 'Bảo tàng Quốc gia Gyeongju', t: 'oldcapital' },
  q_sinjong: { ko: '성덕대왕신종', rom: 'seongdeokdaewang sinjong', vi: 'Chuông thần vua Seongdeok (chuông đồng lớn thời Silla, còn gọi là chuông Emille)', t: 'oldcapital' },
  q_wolji: { ko: '동궁과 월지', rom: 'donggunggwa wolji', vi: 'Donggung và hồ Wolji (cung điện và hồ của thái tử Silla)', t: 'oldcapital' },
  q_mudae: { ko: '공연 무대', rom: 'gongyeon mudae', vi: 'Sân khấu biểu diễn', t: 'oldcapital' },
  q_geobugi: { ko: '거북이', rom: 'geobugi', vi: 'Con rùa', t: 'oldcapital' }
});

Object.assign(TOPICS, {
  heritage: {
    npc: 'seoguide',
    steps: [
      { s: 'npc', ko: '불국사에 오신 것을 환영해요. 저는 문화 해설사 서지민이에요.', rom: 'bulguksae osin geoseul hwanyeonghaeyo. jeoneun munhwa haeseolsa seo jiminieyo.', vi: 'Chào mừng bạn đến chùa Bulguksa. Tôi là Seo Jimin, người thuyết minh di sản.' },
      { learn: ['munhwajae', 'jeol'] },
      { q: 'lp', w: 'munhwajae' },
      { q: 'rp', w: 'jeol' },
      { s: 'npc', ko: '불국사는 천삼백 년 전에 지은 절이에요. 유네스코 세계 문화유산이에요.', rom: 'bulguksaneun cheonsambaek nyeon jeone jieun jeorieyo. yuneseuko segye munhwayusanieyo.', vi: 'Bulguksa là ngôi chùa xây từ 1.300 năm trước, là di sản văn hoá thế giới UNESCO.' },
      { learn: ['ipjangnyo'] },
      { q: 'lp', w: 'ipjangnyo' },
      { r: [['입장료가 얼마예요?', 'ipjangnyoga eolmayeyo?', 'Phí vào cửa bao nhiêu ạ?'], ['입장료가 어디예요?', 'ipjangnyoga eodiyeyo?', 'Phí vào cửa ở đâu ạ?', 'Hỏi giá tiền dùng 얼마'], 'gamsa'], ok: [0], h: 'Hỏi phí vào cửa bao nhiêu' },
      { s: 'npc', w: 's_eoreun' },
      { r: [['어른 한 명 주세요.', 'eoreun han myeong juseyo.', 'Cho tôi một vé người lớn.'], ['어른 육천 명 주세요.', 'eoreun yukcheon myeong juseyo.', 'Cho tôi 6.000 người lớn.', 'Bạn chỉ mua MỘT vé: 한 명'], 'aniyo'], ok: [0], h: 'Mua một vé người lớn' },
      { learn: ['gwallam', 'haeseol'] },
      { q: 'lp', w: 'gwallam' },
      { q: 'rp', w: 'haeseol' },
      { r: [['해설은 몇 시에 있어요?', 'haeseoreun myeot sie isseoyo?', 'Thuyết minh có lúc mấy giờ ạ?'], ['해설이 있어요.', 'haeseori isseoyo.', 'Có thuyết minh.', 'Hãy HỎI giờ thuyết minh'], 'aniyo'], ok: [0], h: 'Hỏi mấy giờ có thuyết minh' },
      { s: 'npc', w: 's_haeseoreun' },
      { gram: 'g_manhae' },
      { s: 'npc', w: 's_bolmanhan' },
      { r: [['네, 정말 와 볼 만한 곳이네요.', 'ne, jeongmal wa bol manhan gosineyo.', 'Vâng, đúng là nơi đáng để đến thật.'], ['네, 정말 와 볼 만해 곳이네요.', 'ne, jeongmal wa bol manhae gosineyo.', '(sai)', 'Trước danh từ: -(으)ㄹ 만한 + N'], ['네, 정말 볼 만하지 않아요.', 'ne, jeongmal bol manhaji anayo.', 'Vâng, thật sự không đáng xem.', 'Bạn đang khen nơi này']], ok: [0], h: 'Đồng ý: đúng là nơi đáng để đến' },
      { learn: ['tap'] },
      { q: 'lp', w: 'tap' },
      { s: 'npc', ko: '이게 석가탑이에요. 천삼백 년 동안 이 자리에 서 있었어요.', rom: 'ige seokgatabieyo. cheonsambaek nyeon dongan i jarie seo isseosseoyo.', vi: 'Đây là tháp Seokga. Suốt 1.300 năm nó đứng ở chỗ này.' },
      { learn: ['manjyeoyo'] },
      { q: 'lp', w: 'manjyeoyo' },
      { s: 'npc', w: 's_manjimyeon' },
      { r: [['아, 죄송해요. 안 만질게요.', 'a, joesonghaeyo. an manjilgeyo.', 'À, xin lỗi cô. Tôi sẽ không sờ nữa.'], ['네, 만져 보세요.', 'ne, manjyeo boseyo.', 'Vâng, cô sờ thử đi.', 'Cô vừa nói KHÔNG được sờ'], 'gamsa'], ok: [0], h: 'Xin lỗi và hứa không sờ nữa' },
      { learn: ['chwaryeong', 'geumji'] },
      { q: 'lp', w: 'chwaryeong' },
      { q: 'rp', w: 'geumji' },
      { s: 'npc', w: 's_chwaryeong' },
      { r: [['그럼 밖에서는 사진을 찍어도 돼요?', 'geureom bakkeseoneun sajineul jjigeodo dwaeyo?', 'Vậy ở bên ngoài thì chụp ảnh được không ạ?'], ['그럼 안에서 촬영할게요.', 'geureom aneseo chwaryeonghalgeyo.', 'Vậy tôi sẽ chụp ở bên trong.', 'Bên trong bị CẤM'], 'aniyo'], ok: [0], h: 'Hỏi ở bên ngoài có được chụp ảnh không' },
      { s: 'npc', ko: '네, 밖에서는 괜찮아요.', rom: 'ne, bakkeseoneun gwaenchanayo.', vi: 'Vâng, bên ngoài thì không sao.' },
      { gram: 'g_boniga' },
      { s: 'npc', ko: '불국사 어때요?', rom: 'bulguksa eottaeyo?', vi: 'Bạn thấy Bulguksa thế nào?' },
      { r: ['s_wabonikka', ['직접 와 봤으니까 사진보다 훨씬 아름다워요.', 'jikjeop wa bwasseunikka sajinboda hwolssin areumdawoyo.', '(sai)', 'Thử rồi mới thấy: 와 보니까, không chia thì'], ['직접 와 보니까 사진보다 안 예뻐요.', 'jikjeop wa bonikka sajinboda an yeppeoyo.', 'Đến tận nơi mới thấy không đẹp bằng ảnh.', 'Bạn đang khen nơi này']], ok: [0], h: 'Nói đến tận nơi mới thấy đẹp hơn ảnh nhiều' },
      { q: 'build', w: 's_wabonikka', tiles: ['직접', '와', '보니까', '사진보다', '훨씬', '아름다워요.'], extra: ['봤으니까'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '관람 안내\n관람 시간: 오전 9시 ~ 오후 6시\n입장료: 어른 6,000원, 어린이 3,000원\n법당 안 사진 촬영 금지', ch: ['Trẻ em 3.000 won, cấm chụp ảnh trong điện', 'Mở cửa đến 9 giờ tối', 'Người lớn được miễn phí', 'Chụp ảnh ở đâu cũng được'], a: 0, vi: '어린이 3,000원 = trẻ em 3.000 won; 법당 안 사진 촬영 금지 = cấm chụp ảnh trong điện thờ', pv: 'Hướng dẫn tham quan. Giờ tham quan: 9 giờ sáng đến 6 giờ chiều. Phí vào cửa: người lớn 6.000 won, trẻ em 3.000 won. Cấm chụp ảnh trong điện thờ.' },
      { q: 'mc', ins: 'Nghe: ở đây được làm gì?', audio: '여기에서는 음식을 먹으면 안 돼요. 물은 마셔도 돼요.', ch: ['Không được ăn, nhưng được uống nước', 'Ăn uống thoải mái', 'Không được uống nước', 'Không được vào'], a: 0, vi: '음식을 먹으면 안 돼요 = không được ăn; 물은 마셔도 돼요 = uống nước thì được', pv: 'Ở đây không được ăn. Uống nước thì được.' },
      { q: 'type', w: 'ipjangnyo' },
      { q: 'dict', w: 'tap' },
      { s: 'npc', ko: '오늘 관람 즐거우셨어요?', rom: 'oneul gwallam jeulgeousyeosseoyo?', vi: 'Hôm nay bạn tham quan có vui không?' },
      { r: [['네, 설명해 주셔서 감사합니다!', 'ne, seolmyeonghae jusyeoseo gamsahamnida!', 'Vâng, cảm ơn cô đã giải thích ạ!'], ['네, 입장료예요.', 'ne, ipjangnyoyeyo.', 'Vâng, là phí vào cửa.', 'Hãy cảm ơn cô đã thuyết minh'], 'aniyo'], ok: [0], h: 'Cảm ơn cô đã thuyết minh' }
    ]
  },

  silla: {
    npc: 'moongr',
    steps: [
      { s: 'npc', ko: '허허, 외국에서 왔어요? 나는 평생 경주에서 산 문 할아버지예요.', rom: 'heoheo, oegugeseo wasseoyo? naneun pyeongsaeng gyeongjueseo san mun harabeojiyeyo.', vi: 'Ha ha, cháu từ nước ngoài đến à? Ông là ông Moon, sống cả đời ở Gyeongju.' },
      { learn: ['silla', 'yeoksa'] },
      { q: 'lp', w: 'silla' },
      { q: 'rp', w: 'yeoksa' },
      { r: [['네, 베트남에서 왔어요. 경주 역사가 궁금해요.', 'ne, beteunameseo wasseoyo. gyeongju yeoksaga gunggeumhaeyo.', 'Vâng, cháu từ Việt Nam đến. Cháu muốn biết về lịch sử Gyeongju.'], ['네, 할아버지예요.', 'ne, harabeojiyeyo.', 'Vâng, là ông ạ.', 'Hãy nói bạn từ đâu đến'], 'aniyo'], ok: [0], h: 'Nói bạn từ Việt Nam đến và muốn biết lịch sử Gyeongju' },
      { learn: ['sudo'] },
      { q: 'lp', w: 'sudo' },
      { s: 'npc', w: 's_sudoyeosseoyo' },
      { r: [['와, 천 년이나요? 정말 오래됐네요.', 'wa, cheon nyeoninayo? jeongmal oraedwaenneyo.', 'Oa, những một nghìn năm ạ? Lâu đời thật.'], ['와, 천 원이에요?', 'wa, cheon wonieyo?', 'Oa, một nghìn won ạ?', 'Ông nói 천 년 (nghìn năm), không phải tiền'], 'aniyo'], ok: [0], h: 'Ngạc nhiên vì Silla kéo dài cả nghìn năm' },
      { learn: ['wang', 'wangneung'] },
      { q: 'lp', w: 'wang' },
      { q: 'rp', w: 'wangneung' },
      { s: 'npc', w: 's_wangneungieyo' },
      { r: [['저렇게 큰 언덕이 무덤이에요? 신기해요!', 'jeoreoke keun eondeogi mudeomieyo? singihaeyo!', 'Đồi to như thế kia mà là mộ ạ? Lạ thật!'], ['네, 왕이에요.', 'ne, wangieyo.', 'Vâng, là vua.', 'Hãy ngạc nhiên về những ngọn đồi'], 'aniyo'], ok: [0], h: 'Ngạc nhiên vì đồi to như vậy mà là mộ' },
      { learn: ['yennal', 'cheonmundae'] },
      { q: 'lp', w: 'yennal' },
      { q: 'rp', w: 'cheonmundae' },
      { gram: 'g_deon' },
      { s: 'npc', w: 's_bodeon' },
      { s: 'npc', ko: '어릴 때 누가 옛날이야기를 해 줬어요?', rom: 'eoril ttae nuga yennariyagireul hae jwosseoyo?', vi: 'Hồi nhỏ ai kể chuyện ngày xưa cho cháu nghe?' },
      { r: ['s_haejusideon', ['어릴 때 할머니가 해 주신던 이야기가 생각나요.', 'eoril ttae halmeoniga hae jusindeon iyagiga saenggangnayo.', '(sai)', '-던 gắn ngay vào gốc: 해 주시던'], ['어릴 때 할머니가 해 주실 이야기가 생각나요.', 'eoril ttae halmeoniga hae jusil iyagiga saenggangnayo.', 'Tôi nhớ câu chuyện bà sẽ kể hồi nhỏ.', 'Chuyện ĐÃ từng xảy ra nhiều lần: -던']], ok: [0], h: 'Nói bạn nhớ những câu chuyện bà từng kể hồi nhỏ' },
      { learn: ['jeonseol'] },
      { q: 'lp', w: 'jeonseol' },
      { gram: 'g_dae' },
      { s: 'npc', w: 's_taeeonatdaeyo' },
      { r: [['정말요? 알에서 태어났대요? 재미있네요!', 'jeongmallyo? areseo taeeonatdaeyo? jaemiinneyo!', 'Thật ạ? Sinh ra từ trứng sao? Thú vị quá!'], ['정말요? 알을 먹었대요?', 'jeongmallyo? areul meogeotdaeyo?', 'Thật ạ? Nghe nói ăn trứng à?', 'Ông nói vua SINH RA từ trứng'], 'aniyo'], ok: [0], h: 'Ngạc nhiên nhắc lại: vua sinh ra từ trứng' },
      { learn: ['sewoyo'] },
      { q: 'lp', w: 'sewoyo' },
      { s: 'npc', ko: '아까 불국사에서 석가탑 봤어요? 해설사가 뭐라고 했어요?', rom: 'akka bulguksaeseo seokgatap bwasseoyo? haeseolsaga mworago haesseoyo?', vi: 'Lúc nãy ở Bulguksa cháu xem tháp Seokga chưa? Người thuyết minh nói gì?' },
      { r: ['s_sewotdaeyo', ['석가탑은 천삼백 년 전에 세운대요.', 'seokgatabeun cheonsambaek nyeon jeone seundaeyo.', '(sai)', 'Chuyện đã qua: 세웠대요'], ['석가탑은 천삼백 년 후에 세웠대요.', 'seokgatabeun cheonsambaek nyeon hue sewotdaeyo.', 'Nghe nói tháp được dựng 1.300 năm sau.', 'Là 1.300 năm TRƯỚC: 전에']], ok: [0], h: 'Kể lại: nghe nói tháp Seokga dựng từ 1.300 năm trước' },
      { q: 'build', w: 's_taeeonatdaeyo', tiles: ['전설에 따르면', '첫 번째 왕은', '알에서', '태어났대요.'], extra: ['태어난대요.'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '첨성대\n신라 시대에 세웠어요.\n옛날 사람들은 여기에서 별을 봤어요.\n높이: 9미터', ch: ['Người xưa ngắm sao ở đây, cao 9 mét', 'Mới xây năm ngoái', 'Là lăng mộ vua', 'Cao 90 mét'], a: 0, vi: '별을 봤어요 = đã ngắm sao; 높이: 9미터 = cao 9 mét', pv: 'Cheomseongdae. Được dựng thời Silla. Người xưa ngắm sao ở đây. Chiều cao: 9 mét.' },
      { q: 'mc', ins: 'Nghe: con đường này là gì với người nói?', audio: '이 길은 제가 어릴 때 매일 걷던 길이에요.', ch: ['Con đường hồi nhỏ ngày nào cũng đi', 'Con đường mới làm', 'Con đường ngày mai sẽ đi', 'Con đường cấm đi'], a: 0, vi: '어릴 때 매일 걷던 길 = con đường hồi nhỏ ngày nào cũng đi', pv: 'Đây là con đường hồi nhỏ ngày nào tôi cũng đi.' },
      { q: 'type', w: 'yeoksa' },
      { q: 'dict', w: 'wang' },
      { s: 'npc', ko: '역사 이야기, 재미있었어요?', rom: 'yeoksa iyagi, jaemiisseosseoyo?', vi: 'Chuyện lịch sử có thú vị không cháu?' },
      { r: [['네, 할아버지 덕분에 신라 역사를 많이 알게 됐어요.', 'ne, harabeoji deokbune silla yeoksareul mani alge dwaesseoyo.', 'Vâng, nhờ ông mà cháu biết thêm nhiều về lịch sử Silla.'], ['네, 할아버지 때문에 재미없었어요.', 'ne, harabeoji ttaemune jaemieopseosseoyo.', 'Vâng, tại ông mà chán.', 'Hãy cảm ơn ông'], 'aniyo'], ok: [0], h: 'Cảm ơn: nhờ ông mà bạn biết nhiều về Silla' }
    ]
  },

  festival: {
    npc: 'dohyunv',
    steps: [
      { s: 'npc', ko: '안녕하세요! 축제 안내 부스예요. 무엇을 도와드릴까요?', rom: 'annyeonghaseyo! chukje annae buseuyeyo. mueoseul dowadeurilkkayo?', vi: 'Xin chào! Đây là quầy hướng dẫn lễ hội. Tôi giúp gì được ạ?' },
      { learn: ['chukje', 'jawonbongsa'] },
      { q: 'lp', w: 'chukje' },
      { q: 'rp', w: 'jawonbongsa' },
      { s: 'npc', w: 's_jawonbongsareul' },
      { learn: ['yeollyeoyo'] },
      { q: 'lp', w: 'yeollyeoyo' },
      { gram: 'g_pidong' },
      { r: [['축제가 언제 열려요?', 'chukjega eonje yeollyeoyo?', 'Lễ hội được tổ chức khi nào ạ?'], ['축제를 언제 열려요?', 'chukjereul eonje yeollyeoyo?', '(sai)', 'Bị động dùng 이/가: 축제가 열려요'], 'gamsa'], ok: [0], h: 'Hỏi lễ hội được tổ chức khi nào' },
      { s: 'npc', w: 's_chukjega' },
      { learn: ['gongyeon', 'maejin'] },
      { q: 'lp', w: 'gongyeon' },
      { q: 'rp', w: 'maejin' },
      { r: [['저녁 공연 표를 사고 싶어요.', 'jeonyeok gongyeon pyoreul sago sipeoyo.', 'Tôi muốn mua vé buổi diễn tối.'], ['저녁 공연을 했어요.', 'jeonyeok gongyeoneul haesseoyo.', 'Tôi đã biểu diễn buổi tối.', 'Bạn muốn MUA VÉ'], 'aniyo'], ok: [0], h: 'Nói bạn muốn mua vé buổi diễn tối' },
      { s: 'npc', w: 's_pallyeosseoyo' },
      { r: [['아, 매진됐어요? 아쉽네요.', 'a, maejindwaesseoyo? aswimneyo.', 'Ôi, hết vé rồi ạ? Tiếc quá.'], ['아, 표를 팔았어요?', 'a, pyoreul parasseoyo?', 'À, anh đã bán vé à?', 'Vé đã BỊ bán hết: 매진됐어요'], 'gamsa'], ok: [0], h: 'Tiếc vì vé đã bán hết' },
      { learn: ['bulkkonnori'] },
      { q: 'lp', w: 'bulkkonnori' },
      { s: 'npc', ko: '그래도 불꽃놀이는 무료예요. 밤 아홉 시에 시작해요.', rom: 'geuraedo bulkkonnorineun muryoyeyo. bam ahop sie sijakaeyo.', vi: 'Dù vậy pháo hoa thì miễn phí. Bắt đầu lúc 9 giờ tối.' },
      { r: [['어디에서 잘 보여요?', 'eodieseo jal boyeoyo?', 'Đứng ở đâu thì nhìn rõ ạ?'], ['어디에서 잘 봐요?', 'eodieseo jal bwayo?', 'Anh xem giỏi ở đâu?', 'Hỏi chỗ NHÌN THẤY rõ: 잘 보여요'], 'aniyo'], ok: [0], h: 'Hỏi đứng ở đâu thì nhìn pháo hoa rõ' },
      { s: 'npc', w: 's_jalboyeoyo' },
      { learn: ['yeondeung'] },
      { q: 'lp', w: 'yeondeung' },
      { gram: 'g_surok' },
      { s: 'npc', ko: '연등은 해가 지면 켜요. 이따가 꼭 보세요.', rom: 'yeondeungeun haega jimyeon kyeoyo. ittaga kkok boseyo.', vi: 'Đèn lồng bật lên khi mặt trời lặn. Lát nữa nhất định xem nhé.' },
      { r: ['s_gipeulsurok', ['밤이 깊을수록 연등이 덜 예뻐 보여요.', 'bami gipeulsurok yeondeungi deol yeppeo boyeoyo.', 'Đêm càng khuya đèn lồng trông càng kém đẹp.', 'Đèn lồng đẹp hơn khi trời tối'], ['밤이 깊으수록 연등이 더 예뻐 보여요.', 'bami gipeusurok yeondeungi deo yeppeo boyeoyo.', '(sai)', 'Có phụ âm cuối: 깊을수록']], ok: [0], h: 'Nói đêm càng khuya đèn lồng trông càng đẹp' },
      { learn: ['haengsajang', 'bumbyeoyo'] },
      { q: 'lp', w: 'haengsajang' },
      { q: 'rp', w: 'bumbyeoyo' },
      { s: 'npc', ko: '저녁에는 행사장이 정말 붐벼요.', rom: 'jeonyeogeneun haengsajangi jeongmal bumbyeoyo.', vi: 'Buổi tối khu lễ hội đông lắm.' },
      { s: 'npc', w: 's_maneulsurok' },
      { r: [['네, 조심할게요. 고마워요!', 'ne, josimhalgeyo. gomawoyo!', 'Vâng, tôi sẽ cẩn thận. Cảm ơn anh!'], ['네, 사람이 없어요.', 'ne, sarami eopseoyo.', 'Vâng, không có ai.', 'Khu lễ hội đang rất đông'], 'aniyo'], ok: [0], h: 'Hứa sẽ cẩn thận và cảm ơn' },
      { q: 'build', w: 's_gipeulsurok', tiles: ['밤이', '깊을수록', '연등이', '더', '예뻐', '보여요.'], extra: ['깊으면서'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '신라 문화 축제\n기간: 10월 3일 ~ 10월 6일\n장소: 월정교 앞 행사장\n불꽃놀이: 매일 밤 9시 (무료)', ch: ['Pháo hoa 9 giờ tối mỗi ngày, miễn phí', 'Lễ hội chỉ có một ngày', 'Xem pháo hoa phải mua vé', 'Lễ hội ở Seoul'], a: 0, vi: '매일 밤 9시 (무료) = 9 giờ tối mỗi ngày (miễn phí)', pv: 'Lễ hội văn hoá Silla. Thời gian: 3 đến 6 tháng 10. Địa điểm: khu sự kiện trước cầu Woljeong. Pháo hoa: 9 giờ tối mỗi ngày (miễn phí).' },
      { q: 'mc', ins: 'Nghe: vì sao không vào được?', audio: '공연장 문이 닫혔어요. 공연이 벌써 시작됐어요.', ch: ['Cửa đã đóng vì buổi diễn đã bắt đầu', 'Buổi diễn bị huỷ', 'Cửa đang mở', 'Buổi diễn ngày mai mới bắt đầu'], a: 0, vi: '문이 닫혔어요 = cửa đã đóng (bị động); 시작됐어요 = đã bắt đầu', pv: 'Cửa nhà hát đã đóng. Buổi diễn đã bắt đầu rồi.' },
      { q: 'type', w: 'chukje' },
      { q: 'dict', w: 'gongyeon' },
      { s: 'npc', ko: '즐거운 축제 되세요!', rom: 'jeulgeoun chukje doeseyo!', vi: 'Chúc bạn lễ hội vui vẻ!' },
      { r: [['감사합니다. 자원봉사 힘내세요!', 'gamsahamnida. jawonbongsa himnaeseyo!', 'Cảm ơn anh. Làm tình nguyện cố lên nhé!'], ['네, 축제예요.', 'ne, chukjeyeyo.', 'Vâng, là lễ hội.', 'Hãy cảm ơn và động viên anh'], 'aniyo'], ok: [0], h: 'Cảm ơn và động viên anh tình nguyện viên' }
    ]
  },

  exchange: {
    npc: 'yerin',
    steps: [
      { s: 'npc', ko: '어서 오세요! 황리단길 기념품 가게예요.', rom: 'eoseo oseyo! hwangnidangil ginyeompum gageyeyo.', vi: 'Chào mừng bạn! Đây là cửa hàng đồ lưu niệm phố Hwangnidan.' },
      { learn: ['ginyeompum', 'chatjan'] },
      { q: 'lp', w: 'ginyeompum' },
      { q: 'rp', w: 'chatjan' },
      { learn: ['heumjip'] },
      { q: 'lp', w: 'heumjip' },
      { s: 'npc', ko: '무슨 일로 오셨어요?', rom: 'museun illo osyeosseoyo?', vi: 'Bạn đến có việc gì ạ?' },
      { r: ['s_heumjibi', ['어제 여기에서 살 찻잔에 흠집이 있어요.', 'eoje yeogieseo sal chatjane heumjibi isseoyo.', '(sai)', 'Đồ đã mua hôm qua: 산 (quá khứ)'], ['어제 여기에서 산 찻잔이 예뻐요.', 'eoje yeogieseo san chatjani yeppeoyo.', 'Chén trà mua hôm qua đẹp.', 'Hãy nói chén có vết xước']], ok: [0], h: 'Nói chén trà mua hôm qua có vết xước' },
      { learn: ['bullyang', 'kkaejyeosseoyo'] },
      { q: 'lp', w: 'bullyang' },
      { q: 'rp', w: 'kkaejyeosseoyo' },
      { s: 'npc', ko: '어머, 죄송해요. 불량품이네요. 깨진 데는 없어요?', rom: 'eomeo, joesonghaeyo. bullyangpumineyo. kkaejin deneun eopseoyo?', vi: 'Ôi, xin lỗi bạn. Đúng là hàng lỗi rồi. Có chỗ nào bị vỡ không?' },
      { r: [['깨지지는 않았어요. 흠집만 있어요.', 'kkaejijineun anasseoyo. heumjimman isseoyo.', 'Không bị vỡ ạ. Chỉ có vết xước thôi.'], ['네, 깨졌어요. 흠집이 없어요.', 'ne, kkaejyeosseoyo. heumjibi eopseoyo.', 'Vâng, vỡ rồi. Không có vết xước.', 'Chén chỉ bị XƯỚC, không vỡ'], 'aniyo'], ok: [0], h: 'Nói chén không vỡ, chỉ có vết xước' },
      { learn: ['gyohwan', 'yeongsujeung'] },
      { q: 'lp', w: 'gyohwan' },
      { q: 'rp', w: 'yeongsujeung' },
      { r: ['s_gyohwanhal', ['이거 다른 걸로 교환해 수 있어요?', 'igeo dareun geollo gyohwanhae su isseoyo?', '(sai)', 'Gốc + (으)ㄹ 수 있어요: 교환할 수 있어요'], ['이거 다른 걸로 교환했어요.', 'igeo dareun geollo gyohwanhaesseoyo.', 'Tôi đã đổi cái này rồi.', 'Bạn đang HỎI có đổi được không']], ok: [0], h: 'Hỏi có đổi sang cái khác được không' },
      { s: 'npc', w: 's_yeongsujeung' },
      { r: [['네, 여기 영수증이요.', 'ne, yeogi yeongsujeungiyo.', 'Vâng, hoá đơn đây ạ.'], ['아니요, 영수증을 줬어요.', 'aniyo, yeongsujeungeul jwosseoyo.', 'Không, tôi đã đưa hoá đơn rồi.', 'Hãy đưa hoá đơn cho chị'], 'aniyo'], ok: [0], h: 'Đưa hoá đơn' },
      { learn: ['hwanbul'] },
      { q: 'lp', w: 'hwanbul' },
      { s: 'npc', w: 's_hwanbureun' },
      { s: 'npc', ko: '환불해 드릴까요, 교환해 드릴까요?', rom: 'hwanbulhae deurilkkayo, gyohwanhae deurilkkayo?', vi: 'Chị hoàn tiền hay đổi hàng cho bạn ạ?' },
      { gram: 'g_daesin' },
      { r: ['s_daesine', ['환불 대신에 새 찻잔이 바꿔 주세요.', 'hwanbul daesine sae chatjani bakkwo juseyo.', '(sai)', 'Đổi SANG cái mới: 새 찻잔으로'], ['교환 대신에 환불해 주세요.', 'gyohwan daesine hwanbulhae juseyo.', 'Thay vì đổi, xin hoàn tiền cho tôi.', 'Bạn muốn chén MỚI, không lấy tiền']], ok: [0], h: 'Xin đổi chén mới thay vì hoàn tiền' },
      { learn: ['pojang'] },
      { q: 'lp', w: 'pojang' },
      { s: 'npc', ko: '여기 새 찻잔이에요. 예쁘게 포장해 드릴게요.', rom: 'yeogi sae chatjanieyo. yeppeuge pojanghae deurilgeyo.', vi: 'Chén mới đây ạ. Chị gói thật đẹp cho bạn nhé.' },
      { gram: 'g_gime' },
      { r: ['s_ongime', ['온 김에 친구 선물도 하나 샀어요.', 'on gime chingu seonmuldo hana sasseoyo.', 'Nhân tiện đến, tôi đã mua quà cho bạn rồi.', 'Bạn SẮP mua: 살게요'], ['올 김에 친구 선물도 하나 살게요.', 'ol gime chingu seonmuldo hana salgeyo.', '(sai)', 'Đã đến rồi: 온 김에']], ok: [0], h: 'Nhân tiện đã đến, nói bạn sẽ mua thêm quà cho bạn' },
      { q: 'build', w: 's_daesine', tiles: ['환불', '대신에', '새 찻잔으로', '바꿔', '주세요.'], extra: ['덕분에'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '교환·환불 안내\n구입 후 7일 안에 가능해요.\n영수증을 꼭 가지고 오세요.\n사용한 물건은 환불이 안 돼요.', ch: ['Phải mang hoá đơn, đồ đã dùng không được hoàn tiền', 'Đổi trả trong một tháng', 'Không cần hoá đơn', 'Đồ đã dùng vẫn được hoàn tiền'], a: 0, vi: '영수증을 꼭 가지고 오세요 = nhớ mang hoá đơn; 사용한 물건은 환불이 안 돼요 = đồ đã dùng không được hoàn tiền', pv: 'Hướng dẫn đổi, trả hàng. Được đổi trả trong vòng 7 ngày sau khi mua. Nhớ mang theo hoá đơn. Đồ đã dùng thì không được hoàn tiền.' },
      { q: 'mc', ins: 'Nghe: người này muốn gì?', audio: '이 티셔츠가 좀 작아요. 큰 사이즈로 바꿔 주세요.', ch: ['Đổi sang cỡ to hơn', 'Lấy lại tiền', 'Mua thêm áo', 'Đổi sang màu khác'], a: 0, vi: '큰 사이즈로 바꿔 주세요 = đổi giúp sang cỡ to', pv: 'Cái áo phông này hơi nhỏ. Đổi giúp tôi sang cỡ to.' },
      { q: 'type', w: 'yeongsujeung' },
      { q: 'dict', w: 'pojang' },
      { s: 'npc', ko: '불편을 드려서 죄송해요. 또 오세요!', rom: 'bulpyeoneul deuryeoseo joesonghaeyo. tto oseyo!', vi: 'Xin lỗi vì đã làm bạn phiền. Lần sau lại ghé nhé!' },
      { r: [['괜찮아요. 친절하게 해 주셔서 감사해요!', 'gwaenchanayo. chinjeolhage hae jusyeoseo gamsahaeyo!', 'Không sao ạ. Cảm ơn chị đã tận tình!'], ['네, 죄송해요.', 'ne, joesonghaeyo.', 'Vâng, xin lỗi.', 'Chị xin lỗi bạn; hãy nói không sao và cảm ơn'], 'aniyo'], ok: [0], h: 'Nói không sao và cảm ơn chị' }
    ]
  }
});

Object.assign(GRAMMAR, {
  g_manhae: {
    r: 'gyeongju', title: '-(으)ㄹ 만해요 / -(으)ㄹ 만한 N', mean: 'đáng để …; cũng tạm được',
    rows: [['불국사는 볼 만해요', 'bulguksaneun bol manhaeyo', 'Bulguksa đáng xem'], ['꼭 가 볼 만한 곳이에요', 'kkok ga bol manhan gosieyo', 'Là nơi rất đáng đến'], ['이 책은 읽을 만해요', 'i chaegeun ilgeul manhaeyo', 'Cuốn sách này đáng đọc'], ['경주빵은 먹을 만해요', 'gyeongjuppangeun meogeul manhaeyo', 'Bánh Gyeongju đáng ăn thử'], ['추천할 만한 식당 있어요?', 'chucheonhal manhan sikdang isseoyo?', 'Có quán nào đáng giới thiệu không?']],
    text: 'Gốc động từ không có phụ âm cuối thêm ㄹ 만해요 (보다 → 볼 만해요), có phụ âm cuối thêm 을 만해요 (먹다 → 먹을 만해요, 읽다 → 읽을 만해요). Đứng trước danh từ thì dùng -(으)ㄹ 만한 + N (볼 만한 곳 = nơi đáng xem). Dùng để khen một việc đáng làm, hoặc nói việc gì đó cũng tạm được (참을 만해요 = vẫn chịu được). Hay đi với 가 보다, 먹어 보다: 가 볼 만해요.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '이 영화는 한 번 (  ) 만해요.', ch: ['볼', '본', '봐서', '보는'], a: 0, vi: '보다 → 볼 만해요', pv: 'Bộ phim này đáng (  ) một lần.', chv: ['xem', 'sai: dùng ㄹ', 'xem nên', 'sai: dùng ㄹ'] },
      { ins: '“Có món nào đáng ăn không?” nói thế nào?', ch: ['먹을 만한 음식 있어요?', '먹을 만해 음식 있어요?', '먹는 만한 음식 있어요?', '먹을 만한다 음식 있어요?'], a: 0, vi: 'Trước danh từ: -(으)ㄹ 만한 + N', chv: ['Có món nào đáng ăn không?', 'sai: trước danh từ là 만한', 'sai: dùng 을', 'sai'] }
    ]
  },
  g_boniga: {
    r: 'gyeongju', title: '-아/어 보니까', mean: 'thử … rồi mới thấy, sau khi … thì nhận ra',
    rows: [['직접 와 보니까 정말 아름다워요', 'jikjeop wa bonikka jeongmal areumdawoyo', 'Đến tận nơi mới thấy đẹp thật'], ['먹어 보니까 맛있었어요', 'meogeo bonikka masisseosseoyo', 'Ăn thử rồi thấy ngon'], ['살아 보니까 경주가 좋아요', 'sara bonikka gyeongjuga joayo', 'Sống rồi mới thấy thích Gyeongju'], ['입어 보니까 좀 작아요', 'ibeo bonikka jom jagayo', 'Mặc thử thì thấy hơi chật'], ['한국어를 배워 보니까 재미있어요', 'hangugeoreul baewo bonikka jaemiisseoyo', 'Học tiếng Hàn rồi mới thấy thú vị']],
    text: 'Chia động từ như -아/어요 rồi đổi 요 thành 보니까: 오다 → 와 보니까, 먹다 → 먹어 보니까, 하다 → 해 보니까. Không chia thì trước 보니까. Vế trước là việc mình đã thử làm, vế sau là điều mình nhận ra sau khi làm, thường là điều mới biết. Đã học -아/어 보세요 (hãy thử) và -(으)니까 (vì); ghép lại thành “thử rồi mới thấy”.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '이 옷을 (  ) 보니까 좀 커요.', ch: ['입어', '입고', '입을', '입어서'], a: 0, vi: '입다 → 입어 보니까', pv: '(  ) thử cái áo này thì thấy hơi rộng.', chv: ['mặc', 'mặc và', 'sẽ mặc', 'mặc nên'] },
      { ins: 'Bạn ăn thử kimchi và thấy không cay lắm. Câu nào đúng?', ch: ['김치를 먹어 보니까 별로 안 매워요.', '김치를 먹었어 보니까 별로 안 매워요.', '김치를 먹어 보세요 별로 안 매워요.', '김치를 먹어 보니까 먹을 거예요.'], a: 0, vi: 'Gốc + 아/어 보니까 + điều nhận ra', chv: ['Ăn thử kimchi rồi thấy không cay lắm.', 'sai: không chia thì', 'sai', 'sai: vế sau phải là điều nhận ra'] }
    ]
  },
  g_deon: {
    r: 'gyeongju', title: '-던 + N', mean: '… từng (làm nhiều lần hồi trước); đang làm dở',
    rows: [['옛날 사람들이 별을 보던 곳', 'yennal saramdeuri byeoreul bodeon got', 'Nơi người xưa từng ngắm sao'], ['할머니가 해 주시던 이야기', 'halmeoniga hae jusideon iyagi', 'Câu chuyện bà từng kể'], ['어릴 때 살던 집', 'eoril ttae saldeon jip', 'Ngôi nhà hồi nhỏ từng sống'], ['제가 자주 가던 식당', 'jega jaju gadeon sikdang', 'Quán ăn tôi từng hay đến'], ['먹던 빵 어디 있어요?', 'meokdeon ppang eodi isseoyo?', 'Cái bánh đang ăn dở đâu rồi?']],
    text: 'Gắn 던 vào gốc động từ, không cần nhìn phụ âm cuối: 보다 → 보던, 살다 → 살던, 먹다 → 먹던. Luôn đứng trước danh từ. Nói một việc hồi trước diễn ra nhiều lần hoặc kéo dài một thời gian (어릴 때 살던 집), hoặc một việc đang làm dở chưa xong (먹던 빵 = bánh đang ăn dở). Khác -(으)ㄴ + N đã học: 어제 본 영화 = bộ phim đã xem xong hôm qua. Hay đi với 옛날, 어릴 때, 자주.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '여기는 제가 학생 때 자주 (  ) 카페예요.', ch: ['오던', '온다', '올', '와서'], a: 0, vi: 'Hồi trước hay đến → 오던', pv: 'Đây là quán cà phê hồi còn đi học tôi (  ).', chv: ['từng hay đến', 'sai', 'sẽ đến', 'đến nên'] },
      { ins: '“Đây là ngôi nhà hồi nhỏ tôi từng sống” nói thế nào?', ch: ['여기는 어릴 때 살던 집이에요.', '여기는 어릴 때 살 집이에요.', '여기는 어릴 때 살던다 집이에요.', '여기는 어릴 때 사는 집이에요.'], a: 0, vi: 'Gốc + 던 + N', chv: ['Đây là ngôi nhà hồi nhỏ tôi từng sống.', 'Đây là ngôi nhà tôi sẽ sống. (sai nghĩa)', 'sai', 'Đây là ngôi nhà tôi đang sống. (sai nghĩa)'] }
    ]
  },
  g_dae: {
    r: 'gyeongju', title: '-대요 / -(이)래요', mean: 'nghe nói …, người ta bảo … (kể lại lời người khác, nói gọn)',
    rows: [['첫 번째 왕은 알에서 태어났대요', 'cheot beonjjae wangeun areseo taeeonatdaeyo', 'Nghe nói vua đầu tiên sinh ra từ trứng'], ['석가탑은 천삼백 년 전에 세웠대요', 'seokgatabeun cheonsambaek nyeon jeone sewotdaeyo', 'Nghe nói tháp Seokga dựng từ 1.300 năm trước'], ['내일 비가 온대요', 'naeil biga ondaeyo', 'Nghe nói mai trời mưa'], ['그 식당이 맛있대요', 'geu sikdangi masitdaeyo', 'Nghe nói quán đó ngon'], ['저 사람이 가이드래요', 'jeo sarami gaideuraeyo', 'Nghe nói người kia là hướng dẫn viên']],
    text: 'Là cách nói gọn của -다고 해요 đã học. Quá khứ: -았/었대요 (태어나다 → 태어났대요). Động từ ở hiện tại: không có phụ âm cuối thêm ㄴ대요 (오다 → 온대요), có phụ âm cuối thêm 는대요 (먹다 → 먹는대요). Tính từ: thêm 대요 (맛있다 → 맛있대요, 크다 → 크대요). Danh từ: không có phụ âm cuối thêm 래요 (가이드 → 가이드래요), có phụ âm cuối thêm 이래요 (곳 → 곳이래요). Dùng khi kể lại điều mình nghe được, đọc được; rất hay gặp khi nói chuyện.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '친구가 그러는데 내일 시험이 (  ).', ch: ['없대요', '없어요대', '없다요', '없래요'], a: 0, vi: 'Tính từ 없다 → 없대요', pv: 'Bạn tôi bảo là mai (  ) thi.', chv: ['nghe nói không có', 'sai', 'sai', 'sai: 래요 dùng cho danh từ'] },
      { ins: 'Bạn đọc trên mạng: “경주빵이 유명해요.” Kể lại thế nào?', ch: ['경주빵이 유명하대요.', '경주빵이 유명한대요.', '경주빵이 유명했대요요.', '경주빵이 유명이래요.'], a: 0, vi: 'Tính từ + 대요', chv: ['Nghe nói bánh Gyeongju nổi tiếng.', 'sai: tính từ không thêm ㄴ', 'sai', 'sai: 유명하다 là tính từ'] }
    ]
  },
  g_pidong: {
    r: 'gyeongju', title: 'Bị động: -이/히/리/기-', mean: 'được …, bị … (việc tự xảy ra, không nói ai làm)',
    rows: [['축제가 열려요', 'chukjega yeollyeoyo', 'Lễ hội được tổ chức (열다 → 열리다)'], ['표가 다 팔렸어요', 'pyoga da pallyeosseoyo', 'Vé đã bán hết (팔다 → 팔리다)'], ['불꽃놀이가 잘 보여요', 'bulkkonnoriga jal boyeoyo', 'Nhìn thấy pháo hoa rõ (보다 → 보이다)'], ['문이 닫혔어요', 'muni dachyeosseoyo', 'Cửa đã đóng (닫다 → 닫히다)'], ['음악 소리가 들려요', 'eumak soriga deullyeoyo', 'Nghe thấy tiếng nhạc (듣다 → 들리다)']],
    text: 'Một số động từ thêm 이, 히, 리, 기 vào gốc để thành bị động: 보다 → 보이다, 닫다 → 닫히다, 열다 → 열리다, 팔다 → 팔리다, 듣다 → 들리다, 안다 → 안기다. Không có quy tắc chung, cần học từng từ. Câu chủ động: 사람들이 축제를 열어요 (người ta mở lễ hội, dùng 을/를). Câu bị động: 축제가 열려요 (lễ hội được mở, dùng 이/가). Dùng khi không cần nói ai làm; rất hay gặp trong thông báo, tin tức.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '창문이 바람에 (  ).', ch: ['열렸어요', '열었어요', '열어요', '열고'], a: 0, vi: 'Cửa sổ tự mở do gió → bị động 열렸어요', pv: 'Cửa sổ bị gió thổi (  ).', chv: ['mở ra (bị động)', 'đã mở (có người mở)', 'mở', 'mở và'] },
      { ins: 'Câu nào đúng?', ch: ['여기에서 바다가 보여요.', '여기에서 바다를 보여요.', '여기에서 바다가 봐요.', '여기에서 바다가 보이었어요요.'], a: 0, vi: 'Bị động dùng 이/가: 바다가 보여요', chv: ['Từ đây nhìn thấy biển.', 'sai: bị động dùng 이/가', 'sai: cần dạng bị động', 'sai'] }
    ]
  },
  g_surok: {
    r: 'gyeongju', title: '-(으)ㄹ수록', mean: 'càng … càng …',
    rows: [['밤이 깊을수록 연등이 예뻐요', 'bami gipeulsurok yeondeungi yeppeoyo', 'Đêm càng khuya đèn lồng càng đẹp'], ['사람이 많을수록 조심하세요', 'sarami maneulsurok josimhaseyo', 'Càng đông người càng phải cẩn thận'], ['한국어는 배울수록 재미있어요', 'hangugeoneun baeulsurok jaemiisseoyo', 'Tiếng Hàn càng học càng thấy thú vị'], ['볼수록 귀여워요', 'bolsurok gwiyeowoyo', 'Càng nhìn càng thấy dễ thương'], ['빠를수록 좋아요', 'ppareulsurok joayo', 'Càng nhanh càng tốt']],
    text: 'Không có phụ âm cuối hoặc có ㄹ cuối thì thêm ㄹ수록 (배우다 → 배울수록, 빠르다 → 빠를수록, 멀다 → 멀수록), có phụ âm cuối khác thì thêm 을수록 (많다 → 많을수록, 깊다 → 깊을수록). Dùng được với cả động từ và tính từ. Có thể nói dài: -(으)면 -(으)ㄹ수록 (보면 볼수록 = càng nhìn càng …). Vế sau hay có 더 (hơn).',
    drill: [
      { ins: 'Chọn từ đúng', ko: '이 노래는 (  ) 좋아요.', ch: ['들을수록', '듣을수록', '들수록', '듣수록'], a: 0, vi: '듣다 (gốc ㄷ) → 들을수록', pv: 'Bài hát này càng (  ) càng hay.', chv: ['nghe', 'sai: 듣 đổi thành 들', 'sai', 'sai'] },
      { ins: '“Càng nhanh càng tốt” nói thế nào?', ch: ['빠를수록 좋아요.', '빠르수록 좋아요.', '빠른수록 좋아요.', '빨라서 좋아요.'], a: 0, vi: '빠르다 → 빠를수록', chv: ['Càng nhanh càng tốt.', 'sai: thiếu ㄹ', 'sai', 'Nhanh nên tốt.'] }
    ]
  },
  g_daesin: {
    r: 'gyeongju', title: 'N 대신에 / -는 대신에', mean: 'thay vì …, thay cho …; bù lại …',
    rows: [['환불 대신에 새 찻잔으로 바꿔 주세요', 'hwanbul daesine sae chatjaneuro bakkwo juseyo', 'Thay vì hoàn tiền, đổi cho tôi chén mới'], ['커피 대신에 차를 마셔요', 'keopi daesine chareul masyeoyo', 'Uống trà thay cho cà phê'], ['택시를 타는 대신에 걸어갔어요', 'taeksireul taneun daesine georeogasseoyo', 'Thay vì đi taxi, tôi đã đi bộ'], ['제가 요리하는 대신에 설거지는 오빠가 해요', 'jega yorihaneun daesine seolgeojineun oppaga haeyo', 'Tôi nấu ăn, bù lại anh trai rửa bát'], ['이 가게는 좁은 대신에 싸요', 'i gageneun jobeun daesine ssayo', 'Cửa hàng này chật nhưng bù lại rẻ']],
    text: 'Danh từ: N 대신에 (커피 대신에 = thay cho cà phê). Động từ: thêm 는 대신에 (타다 → 타는 대신에). Tính từ: không có phụ âm cuối thêm ㄴ 대신에, có phụ âm cuối thêm 은 대신에 (좁다 → 좁은 대신에). Nghĩa thứ nhất: chọn cái này thay cho cái kia. Nghĩa thứ hai: có một điểm này, bù lại có một điểm khác (좁은 대신에 싸요). Có thể bỏ 에: 대신.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '오늘은 밥 (  ) 빵을 먹었어요.', ch: ['대신에', '덕분에', '때문에', '동안'], a: 0, vi: 'Thay cho cơm → 밥 대신에', pv: 'Hôm nay tôi ăn bánh mì (  ) cơm.', chv: ['thay cho', 'nhờ', 'vì', 'trong suốt'] },
      { ins: '“Thay vì đi xe buýt, tôi đã đi xe đạp” nói thế nào?', ch: ['버스를 타는 대신에 자전거를 탔어요.', '버스를 탄 대신에 자전거를 탔어요.', '버스 대신에서 자전거를 탔어요.', '버스를 타기 대신에 자전거를 탔어요.'], a: 0, vi: 'Động từ + 는 대신에', chv: ['Thay vì đi xe buýt, tôi đã đi xe đạp.', 'sai: động từ dùng 는', 'sai', 'sai'] }
    ]
  },
  g_gime: {
    r: 'gyeongju', title: '-(으)ㄴ/는 김에', mean: 'nhân tiện …, tiện thể … thì làm luôn',
    rows: [['온 김에 선물도 살게요', 'on gime seonmuldo salgeyo', 'Nhân tiện đến đây, tôi mua quà luôn'], ['시장에 가는 김에 우유도 사 올게요', 'sijange ganeun gime uyudo sa olgeyo', 'Tiện đi chợ, tôi mua sữa về luôn'], ['경주에 간 김에 친구를 만났어요', 'gyeongjue gan gime chingureul mannasseoyo', 'Nhân dịp đi Gyeongju, tôi gặp bạn luôn'], ['청소하는 김에 빨래도 했어요', 'cheongsohaneun gime ppallaedo haesseoyo', 'Tiện dọn dẹp, tôi giặt đồ luôn'], ['말이 나온 김에 하나 물어볼게요', 'mari naon gime hana mureobolgeyo', 'Nhân tiện nói đến, cho tôi hỏi một câu']],
    text: 'Việc đã làm rồi: không có phụ âm cuối thêm ㄴ 김에 (오다 → 온 김에), có phụ âm cuối thêm 은 김에 (먹다 → 먹은 김에). Việc đang hoặc sắp làm: thêm 는 김에 (가다 → 가는 김에). Chỉ dùng với động từ. Vế trước là việc chính, vế sau là việc làm thêm cho tiện. Giống tiếng Việt “nhân tiện”, “tiện thể”.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '서울에 (  ) 김에 남산 타워도 구경했어요.', ch: ['간', '갈', '가서', '가기'], a: 0, vi: 'Đã đến Seoul rồi → 간 김에', pv: 'Nhân tiện (  ) Seoul, tôi ngắm cả tháp Namsan.', chv: ['đã đến', 'sẽ đi (sai: không dùng ㄹ)', 'đi rồi', 'sai'] },
      { ins: 'Bạn đang đi siêu thị, muốn mua bánh cho em luôn. Câu nào đúng?', ch: ['마트에 가는 김에 동생 과자도 살게요.', '마트에 갈 김에 동생 과자도 살게요.', '마트에 가는 김에서 동생 과자도 살게요.', '마트에 가기 김에 동생 과자도 살게요.'], a: 0, vi: 'Việc sắp làm → 는 김에', chv: ['Tiện đi siêu thị, tôi sẽ mua bánh cho em luôn.', 'sai: không dùng ㄹ', 'sai', 'sai'] }
    ]
  }
});

TESTS.gyeongju = [
  { sec: 'nghe', audio: '입장료가 얼마예요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['어른은 육천 원이에요.', '오전 아홉 시예요.', '매표소에 있어요.', '네, 입장료예요.'], a: 0, vi: 'Hỏi 얼마 → trả lời giá tiền.', pv: 'Phí vào cửa bao nhiêu?', chv: ['Người lớn 6.000 won.', '9 giờ sáng.', 'Ở quầy bán vé.', 'Vâng, là phí vào cửa.'] },
  { sec: 'nghe', audio: '여기서 사진 찍어도 돼요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['아니요, 여기는 촬영 금지예요.', '사진이 예뻐요.', '카메라가 없어요.', '네, 사진을 봤어요.'], a: 0, vi: 'Hỏi có được làm không → được / không được.', pv: 'Ở đây chụp ảnh được không?', chv: ['Không, ở đây cấm chụp ảnh.', 'Ảnh đẹp.', 'Không có máy ảnh.', 'Vâng, tôi đã xem ảnh.'] },
  { sec: 'nghe', audio: '축제가 언제 열려요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['다음 주 토요일에 열려요.', '행사장에서 열려요.', '네, 축제예요.', '친구하고 가요.'], a: 0, vi: 'Hỏi 언제 → trả lời thời gian.', pv: 'Lễ hội được tổ chức khi nào?', chv: ['Thứ Bảy tuần sau.', 'Tổ chức ở khu sự kiện.', 'Vâng, là lễ hội.', 'Tôi đi với bạn.'] },
  { sec: 'nghe', audio: '이거 교환할 수 있어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['네, 영수증 있으면 돼요.', '네, 포장해 드릴게요.', '기념품이에요.', '어제 샀어요.'], a: 0, vi: 'Hỏi có đổi được không → trả lời được và điều kiện.', pv: 'Cái này đổi được không?', chv: ['Vâng, có hoá đơn là được.', 'Vâng, tôi gói cho bạn.', 'Là đồ lưu niệm.', 'Hôm qua tôi mua.'] },
  { sec: 'nghe', audio: '경주에 가 봤어요? 어땠어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['네, 가 보니까 정말 볼 만했어요.', '다음 달에 갈 거예요.', '기차로 가요.', '경주는 멀어요?'], a: 0, vi: 'Hỏi đã đi chưa, thấy thế nào → kể cảm nhận.', pv: 'Bạn đi Gyeongju chưa? Thấy thế nào?', chv: ['Rồi, đi rồi mới thấy thật đáng xem.', 'Tháng sau tôi sẽ đi.', 'Đi bằng tàu.', 'Gyeongju có xa không?'] },
  { sec: 'nghe', audio: '오늘 밤 공연 표는 다 팔렸어요. 하지만 불꽃놀이는 무료라서 표가 필요 없어요.', ins: 'Có chuyện gì?', ch: ['Vé diễn đã hết, nhưng xem pháo hoa không cần vé', 'Vẫn còn vé diễn tối nay', 'Xem pháo hoa phải mua vé', 'Lễ hội bị huỷ'], a: 0, vi: '다 팔렸어요 = đã bán hết; 무료라서 표가 필요 없어요 = miễn phí nên không cần vé', pv: 'Vé buổi diễn tối nay đã bán hết. Nhưng pháo hoa miễn phí nên không cần vé.' },
  { sec: 'đọc', ko: '국립경주박물관\n관람 시간: 오전 10시 ~ 오후 6시\n입장료: 무료\n월요일은 쉽니다.', ins: 'Câu nào đúng?', ch: ['Vào cửa miễn phí, nghỉ thứ Hai', 'Mở cửa lúc 6 giờ sáng', 'Phí vào cửa 6.000 won', 'Nghỉ Chủ nhật'], a: 0, vi: '입장료: 무료 = miễn phí; 월요일은 쉽니다 = nghỉ thứ Hai.', pv: 'Bảo tàng Quốc gia Gyeongju. Giờ tham quan: 10 giờ sáng đến 6 giờ chiều. Phí vào cửa: miễn phí. Nghỉ thứ Hai.' },
  { sec: 'đọc', ko: '가: 첨성대는 뭐 하던 곳이에요?\n나: 옛날 사람들이 별을 (    ) 곳이래요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['보던', '볼', '봐서', '보고'], a: 0, vi: 'Việc hồi xưa từng làm → 보던 + N.', pv: 'A: Cheomseongdae là nơi để làm gì?  B: Nghe nói là nơi người xưa (  ) sao.', chv: ['từng ngắm', 'sẽ ngắm', 'ngắm nên', 'ngắm và'] },
  { sec: 'đọc', ko: '가: 한국어 공부 어때요?\n나: 배울(    ) 재미있어요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['수록', '대신에', '김에', '만해요'], a: 0, vi: 'càng … càng → -(으)ㄹ수록.', pv: 'A: Học tiếng Hàn thế nào?  B: Càng học (  ) thú vị.', chv: ['càng', 'thay vì', 'nhân tiện', 'đáng'] },
  { sec: 'đọc', ko: '저는 지난 주말에 경주에 갔어요. 불국사에 간 김에 석굴암도 구경했어요. 가 보니까 사진보다 훨씬 아름다웠어요.', ins: 'Câu nào đúng?', ch: ['Nhân tiện đi Bulguksa nên xem cả Seokguram', 'Tuần sau mới đi Gyeongju', 'Chỉ xem ảnh, không đi', 'Thấy không đẹp bằng ảnh'], a: 0, vi: '불국사에 간 김에 석굴암도 구경했어요 = nhân tiện đi Bulguksa nên ngắm cả Seokguram.', pv: 'Cuối tuần trước tôi đi Gyeongju. Nhân tiện đến Bulguksa tôi ngắm cả Seokguram. Đến tận nơi mới thấy đẹp hơn ảnh nhiều.' }
];

Object.assign(NPCS, {
  seoguide: { name: 'Cô Seo', ko: '문화 해설사 서지민', topic: 'heritage' },
  moongr: { name: 'Ông Moon', ko: '경주 토박이 문 할아버지', topic: 'silla' },
  dohyunv: { name: 'Anh Dohyun', ko: '축제 자원봉사자 도현', topic: 'festival' },
  yerin: { name: 'Chị Yerin', ko: '기념품 가게 사장 예린', topic: 'exchange' },
  gwanjang: { name: 'Ông Jung', ko: '국립경주박물관 정 관장', topic: 'test' }
});

QUEST.done_yeouido = { text: 'Đi tàu KTX xuống Gyeongju để học vùng 4 của TOPIK 2', npc: null };
Object.assign(QUEST, {
  heritage: { text: 'Tham quan chùa Bulguksa với cô Seo, người thuyết minh di sản', npc: 'seoguide' },
  silla: { text: 'Nghe ông Moon kể chuyện Silla bên các lăng vua', npc: 'moongr' },
  festival: { text: 'Hỏi anh Dohyun ở quầy hướng dẫn về lễ hội đèn lồng', npc: 'dohyunv' },
  exchange: { text: 'Đổi chén trà bị xước ở cửa hàng lưu niệm của chị Yerin', npc: 'yerin' },
  test_gyeongju: { text: 'Thi thử với ông Jung, giám đốc bảo tàng, trước Bảo tàng Gyeongju', npc: 'gwanjang' },
  done_gyeongju: { text: 'Vùng tiếp theo của TOPIK 2 sẽ mở ở bản sau. Ôn từ và ngữ pháp trong Sổ từ nhé', npc: null }
});

TEST_INTRO.gyeongju = [
  { s: 'npc', ko: '어서 오세요. 저는 국립경주박물관 관장이에요.', rom: 'eoseo oseyo. jeoneun gungnipgyeongjubangmulgwan gwanjangieyo.', vi: 'Chào bạn. Tôi là giám đốc Bảo tàng Quốc gia Gyeongju.' },
  { s: 'npc', ko: '토픽 2급 네 번째 시험이에요. 잘 들어 보세요!', rom: 'topik igeup ne beonjjae siheomieyo. jal deureo boseyo!', vi: 'Đây là bài thi thứ tư của TOPIK cấp 2. Nghe thật kỹ nhé! 6 câu nghe, 4 câu đọc, giống đề TOPIK I.' }
];
