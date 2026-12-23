// Hàn Du Ký — Vùng 16: Phố truyền thông Sangam (TOPIK 3, vùng 1). Tin tức và tai nạn, lên sóng truyền hình, quảng cáo và mua sắm, mạng xã hội và video
REGIONS.sangam = { n: 16, lv: 3, name: 'Phố truyền thông Sangam', ko: '상암 DMC', short: 'Sangam', topics: ['news', 'broadcast', 'advert', 'sns'], test: 'baedir', explore: 'mediacity', spawn: [130, 640] };
REGION_ORDER.push('sangam');
Object.assign(TOPIC_NAME, { news: 'Tin tức và tai nạn', broadcast: 'Lên sóng truyền hình', advert: 'Quảng cáo và mua sắm', sns: 'Mạng xã hội và video', mediacity: 'Khám phá Sangam' });
Object.assign(TOPIC_KO, { news: '뉴스와 사건 사고', broadcast: '방송 출연', advert: '광고와 소비', sns: '인터넷과 SNS', mediacity: '상암' });

Object.assign(W, {
  // ── Tin tức và tai nạn ──
  nyuseu: { ko: '뉴스', rom: 'nyuseu', vi: 'Tin tức, bản tin', t: 'news', ic: 'i:newscast' },
  bodo: { ko: '보도', rom: 'bodo', vi: 'Việc đưa tin (보도해요 = đưa tin)', t: 'news', ic: 'i:reportmic' },
  sageon: { ko: '사건', rom: 'sageon', vi: 'Vụ việc, sự kiện (thường là chuyện không hay)', t: 'news', ic: 'i:incident' },
  sago: { ko: '사고', rom: 'sago', vi: 'Tai nạn, sự cố (교통사고 = tai nạn giao thông)', t: 'news', ic: 'i:accident' },
  hwajae: { ko: '화재', rom: 'hwajae', vi: 'Hoả hoạn, vụ cháy (불이 나다 = bị cháy)', t: 'news', ic: 'i:blaze' },
  balsaeng: { ko: '발생', rom: 'balsaeng', vi: 'Sự xảy ra, phát sinh (발생해요 = xảy ra)', t: 'news', ic: 'i:happen' },
  wonin: { ko: '원인', rom: 'wonin', vi: 'Nguyên nhân', t: 'news', ic: 'i:cause' },
  pogu: { ko: '폭우', rom: 'pogu', vi: 'Mưa lớn, mưa như trút', t: 'news', ic: 'i:downpour' },
  mokgyeokja: { ko: '목격자', rom: 'mokgyeokja', vi: 'Người chứng kiến, nhân chứng', t: 'news', ic: 'i:witness' },
  s_balsaeng: { ko: '어제 저녁 7시쯤 상암동의 한 식당에서 화재가 발생했습니다.', rom: 'eoje jeonyeok ilgopsijjeum sangamdongui han sikdangeseo hwajaega balsaenghaetseumnida.', vi: 'Khoảng 7 giờ tối qua, một vụ cháy đã xảy ra tại một quán ăn ở phường Sangam.', t: 'news' },
  s_dahaeng: { ko: '다친 사람이 없어서 정말 다행이에요.', rom: 'dachin sarami eopseoseo jeongmal dahaengieyo.', vi: 'Không có ai bị thương, thật là may.', t: 'news' },
  s_ttareumyeon: { ko: '경찰에 따르면 화재의 원인은 아직 모른다고 합니다.', rom: 'gyeongchare ttareumyeon hwajaeui woneuneun ajik moreundago hamnida.', vi: 'Theo cảnh sát, nguyên nhân vụ cháy vẫn chưa rõ.', t: 'news' },
  s_pogutase: { ko: '어젯밤 폭우가 내린 탓에 도로가 많이 막혔어요.', rom: 'eojetbam poguga naerin tase doroga mani makyeosseoyo.', vi: 'Vì đêm qua mưa lớn nên đường bị tắc nhiều.', t: 'news' },
  s_jigak: { ko: '저도 비가 많이 온 탓에 회사에 지각했어요.', rom: 'jeodo biga mani on tase hoesae jigakaesseoyo.', vi: 'Tôi cũng vì mưa to mà bị đi làm muộn.', t: 'news' },
  s_mokgyeok: { ko: '사고를 직접 본 목격자가 있으면 연락해 주세요.', rom: 'sagoreul jikjeop bon mokgyeokjaga isseumyeon yeollakae juseyo.', vi: 'Nếu có ai tận mắt chứng kiến vụ tai nạn, xin hãy liên lạc.', t: 'news' },

  // ── Lên sóng truyền hình ──
  bangsong: { ko: '방송', rom: 'bangsong', vi: 'Việc phát sóng, chương trình truyền hình (방송국 = đài truyền hình)', t: 'broadcast', ic: 'i:tvshow' },
  churyeon: { ko: '출연', rom: 'churyeon', vi: 'Việc tham gia chương trình, lên sóng (출연해요)', t: 'broadcast', ic: 'i:ontv' },
  sicheongja: { ko: '시청자', rom: 'sicheongja', vi: 'Khán giả xem truyền hình', t: 'broadcast', ic: 'i:viewers' },
  jinhaengja: { ko: '진행자', rom: 'jinhaengja', vi: 'Người dẫn chương trình (MC)', t: 'broadcast', ic: 'i:host' },
  nokhwa: { ko: '녹화', rom: 'nokhwa', vi: 'Việc ghi hình (녹화해요)', t: 'broadcast', ic: 'i:recording' },
  saengbangsong: { ko: '생방송', rom: 'saengbangsong', vi: 'Truyền hình trực tiếp', t: 'broadcast', ic: 'i:liveshow' },
  daebon: { ko: '대본', rom: 'daebon', vi: 'Kịch bản', t: 'broadcast', ic: 'i:script' },
  inteobyu: { ko: '인터뷰', rom: 'inteobyu', vi: 'Cuộc phỏng vấn (trên báo, truyền hình)', t: 'broadcast', ic: 'i:interview' },
  sogam: { ko: '소감', rom: 'sogam', vi: 'Cảm nghĩ, cảm tưởng', t: 'broadcast', ic: 'i:thoughts' },
  s_churyeon: { ko: '다음 주 방송에 출연해 주실 수 있어요?', rom: 'daeum ju bangsonge churyeonhae jusil su isseoyo?', vi: 'Bạn có thể tham gia chương trình phát sóng tuần sau không?', t: 'broadcast' },
  s_nokhwa: { ko: '생방송이 아니라 녹화라서 실수해도 괜찮아요.', rom: 'saengbangsongi anira nokhwaraseo silsuhaedo gwaenchanayo.', vi: 'Không phải truyền hình trực tiếp mà là ghi hình nên có lỡ sai cũng không sao.', t: 'broadcast' },
  s_damyeon: { ko: '다시 한국에 처음 온다면 뭘 제일 먼저 하고 싶어요?', rom: 'dasi hanguge cheoeum ondamyeon mwol jeil meonjeo hago sipeoyo?', vi: 'Giả sử được đến Hàn Quốc lần đầu một lần nữa, bạn muốn làm gì trước tiên?', t: 'broadcast' },
  s_baeundamyeon: { ko: '다시 온다면 한국어를 더 일찍 배우고 싶어요.', rom: 'dasi ondamyeon hangugeoreul deo iljjik baeugo sipeoyo.', vi: 'Nếu được đến lại, tôi muốn học tiếng Hàn sớm hơn.', t: 'broadcast' },
  s_deoni: { ko: '처음에는 긴장하더니 지금은 아주 자연스럽네요.', rom: 'cheoeumeneun ginjanghadeoni jigeumeun aju jayeonseureomneyo.', vi: 'Lúc đầu thì bạn hồi hộp, vậy mà bây giờ đã rất tự nhiên rồi.', t: 'broadcast' },
  s_sogam: { ko: '마지막으로 방송에 출연한 소감을 한마디 해 주세요.', rom: 'majimageuro bangsonge churyeonhan sogameul hanmadi hae juseyo.', vi: 'Cuối cùng, hãy nói một câu cảm nghĩ khi tham gia chương trình.', t: 'broadcast' },

  // ── Quảng cáo và mua sắm ──
  gwanggo: { ko: '광고', rom: 'gwanggo', vi: 'Quảng cáo (광고 모델 = người mẫu quảng cáo)', t: 'advert', ic: 'i:advert' },
  hongbo: { ko: '홍보', rom: 'hongbo', vi: 'Việc quảng bá, giới thiệu rộng rãi (홍보해요)', t: 'advert', ic: 'i:promote' },
  sangpum: { ko: '상품', rom: 'sangpum', vi: 'Sản phẩm, hàng hoá', t: 'advert', ic: 'i:product' },
  sobija: { ko: '소비자', rom: 'sobija', vi: 'Người tiêu dùng', t: 'advert', ic: 'i:consumer' },
  hyogwa: { ko: '효과', rom: 'hyogwa', vi: 'Hiệu quả, tác dụng', t: 'advert', ic: 'i:effect' },
  gumae: { ko: '구매', rom: 'gumae', vi: 'Việc mua (구매해요 = mua; 판매 = bán)', t: 'advert', ic: 'i:purchase' },
  chungdonggumae: { ko: '충동구매', rom: 'chungdonggumae', vi: 'Mua sắm bốc đồng (không cần mà vẫn mua)', t: 'advert', ic: 'i:impulsebuy' },
  hugi: { ko: '후기', rom: 'hugi', vi: 'Bài đánh giá, cảm nhận sau khi dùng (review)', t: 'advert', ic: 'i:review' },
  pumjil: { ko: '품질', rom: 'pumjil', vi: 'Chất lượng (hàng hoá)', t: 'advert', ic: 'i:quality' },
  s_dedaga: { ko: '이 청소기는 가벼운 데다가 소리도 아주 작아요.', rom: 'i cheongsogineun gabyeoun dedaga sorido aju jagayo.', vi: 'Máy hút bụi này đã nhẹ lại còn chạy rất êm.', t: 'advert' },
  s_nureugiman: { ko: '이 버튼을 누르기만 하면 혼자 청소해요.', rom: 'i beoteuneul nureugiman hamyeon honja cheongsohaeyo.', vi: 'Chỉ cần nhấn nút này là nó tự dọn dẹp.', t: 'advert' },
  s_hyogwa: { ko: '광고 효과가 좋아서 벌써 많이 팔렸어요.', rom: 'gwanggo hyogwaga joaseo beolsseo mani pallyeosseoyo.', vi: 'Quảng cáo hiệu quả nên đã bán được nhiều rồi.', t: 'advert' },
  s_chungdong: { ko: '네, 광고를 보고 필요 없는 옷을 산 적이 있어요.', rom: 'ne, gwanggoreul bogo piryo eomneun oseul san jeogi isseoyo.', vi: 'Có, tôi từng xem quảng cáo rồi mua quần áo không cần thiết.', t: 'advert' },
  s_hugi: { ko: '사기 전에 후기를 꼭 읽어 보세요.', rom: 'sagi jeone hugireul kkok ilgeo boseyo.', vi: 'Trước khi mua hãy nhớ đọc bài đánh giá.', t: 'advert' },
  s_pumjil: { ko: '품질이 좋은지 값이 적당한지 확인하는 게 좋아요.', rom: 'pumjiri joeunji gapsi jeokdanghanji hwaginhaneun ge joayo.', vi: 'Nên kiểm tra xem chất lượng có tốt không, giá có hợp lý không.', t: 'advert' },

  // ── Mạng xã hội và video ──
  yeongsang: { ko: '영상', rom: 'yeongsang', vi: 'Video, đoạn phim (영상을 찍어요 = quay video)', t: 'sns', ic: 'i:video' },
  ollyeoyo: { ko: '올려요', rom: 'ollyeoyo', vi: 'Đăng lên (mạng) — từ gốc 올리다', t: 'sns', ic: 'i:upload' },
  gudokja: { ko: '구독자', rom: 'gudokja', vi: 'Người đăng ký theo dõi kênh (구독해요 = đăng ký kênh)', t: 'sns', ic: 'i:subscriber' },
  johoesu: { ko: '조회수', rom: 'johoesu', vi: 'Lượt xem', t: 'sns', ic: 'i:viewcount' },
  daetgeul: { ko: '댓글', rom: 'daetgeul', vi: 'Bình luận (댓글을 달아요 = viết bình luận)', t: 'sns', ic: 'i:comment' },
  gongyu: { ko: '공유', rom: 'gongyu', vi: 'Sự chia sẻ (공유해요)', t: 'sns', ic: 'i:share' },
  akpeul: { ko: '악플', rom: 'akpeul', vi: 'Bình luận ác ý (ngược lại là 선플 = bình luận tốt)', t: 'sns', ic: 'i:hatecomment' },
  pyeonjip: { ko: '편집', rom: 'pyeonjip', vi: 'Việc biên tập, dựng (video, sách) (편집해요)', t: 'sns', ic: 'i:editing' },
  gaeinjeongbo: { ko: '개인 정보', rom: 'gaein jeongbo', vi: 'Thông tin cá nhân', t: 'sns', ic: 'i:privacy' },
  s_ollidaboni: { ko: '매일 영상을 올리다 보니 구독자가 많이 늘었어요.', rom: 'maeil yeongsangeul ollida boni gudokjaga mani neureosseoyo.', vi: 'Cứ đăng video mỗi ngày nên số người đăng ký đã tăng nhiều.', t: 'sns' },
  s_johoesu: { ko: '이 영상은 조회수가 벌써 백만이 넘었어요.', rom: 'i yeongsangeun johoesuga beolsseo baengmani neomeosseoyo.', vi: 'Video này đã vượt một triệu lượt xem rồi.', t: 'sns' },
  s_gongyu: { ko: '좋은 영상이면 친구한테 공유해 주세요.', rom: 'joeun yeongsangimyeon chinguhante gongyuhae juseyo.', vi: 'Nếu thấy video hay thì hãy chia sẻ cho bạn bè nhé.', t: 'sns' },
  s_akpeul: { ko: '그런 댓글은 읽지 말 걸 그랬어요.', rom: 'geureon daetgeureun ikji mal geol geuraesseoyo.', vi: 'Lẽ ra tôi không nên đọc những bình luận như thế.', t: 'sns' },
  s_pyeonjip: { ko: '촬영보다 편집이 시간이 더 오래 걸려요.', rom: 'chwaryeongboda pyeonjibi sigani deo orae geollyeoyo.', vi: 'Dựng video mất thời gian lâu hơn quay.', t: 'sns' },
  s_gaein: { ko: '영상에 개인 정보가 나오지 않게 조심해야 해요.', rom: 'yeongsange gaein jeongboga naoji anke josimhaeya haeyo.', vi: 'Phải cẩn thận để thông tin cá nhân không lộ ra trong video.', t: 'sns' },

  // ── Khám phá Sangam ──
  o_sangam: { ko: '상암 디지털미디어시티', rom: 'sangam dijiteol midieo siti', vi: 'Thành phố truyền thông kỹ thuật số Sangam (DMC), nơi tập trung nhiều đài truyền hình ở Seoul', t: 'mediacity' },
  o_bangsongguk: { ko: '한빛방송국', rom: 'hanbit bangsongguk', vi: 'Đài truyền hình Hanbit (방송국 = đài truyền hình)', t: 'mediacity' },
  o_onair: { ko: '방송 중', rom: 'bangsong jung', vi: 'Đang phát sóng (đèn ON AIR)', t: 'mediacity' },
  o_gonggaehol: { ko: '공개홀', rom: 'gonggaehol', vi: 'Trường quay mở cửa cho khán giả vào xem', t: 'mediacity' },
  o_jeongwangpan: { ko: '전광판', rom: 'jeongwangpan', vi: 'Bảng điện tử lớn ngoài trời', t: 'mediacity' },
  o_yaoemudae: { ko: '야외 무대', rom: 'yaoe mudae', vi: 'Sân khấu ngoài trời', t: 'mediacity' },
  o_junggyecha: { ko: '중계차', rom: 'junggyecha', vi: 'Xe truyền hình lưu động (xe phát sóng trực tiếp)', t: 'mediacity' },
  o_kamera: { ko: '방송 카메라', rom: 'bangsong kamera', vi: 'Máy quay truyền hình', t: 'mediacity' },
  o_dmcyeok: { ko: '디지털미디어시티역', rom: 'dijiteol midieo siti yeok', vi: 'Ga Digital Media City (ga tàu điện ngầm và tàu sân bay)', t: 'mediacity' },
  o_haneul: { ko: '하늘공원', rom: 'haneul gongwon', vi: 'Công viên Bầu Trời (đồi cỏ lau trên cao ở Sangam)', t: 'mediacity' },
  o_eoksae: { ko: '억새', rom: 'eoksae', vi: 'Cỏ lau bạc (trổ bông trắng vào mùa thu)', t: 'mediacity' },
  o_pungnyeok: { ko: '풍력 발전기', rom: 'pungnyeok baljeongi', vi: 'Tua bin gió phát điện', t: 'mediacity' },
  o_worldcup: { ko: '서울월드컵경기장', rom: 'seoul woldeukeop gyeonggijang', vi: 'Sân vận động World Cup Seoul', t: 'mediacity' },
  o_neoguri: { ko: '너구리', rom: 'neoguri', vi: 'Lửng chó (thú hoang giống gấu mèo, hay gặp ở công viên Seoul)', t: 'mediacity' }
});

Object.assign(TOPICS, {
  news: {
    npc: 'reporterha',
    steps: [
      { s: 'npc', ko: '안녕하세요. 저는 한빛방송 사회부 기자 하은지예요. 시민 인터뷰를 하고 있어요.', rom: 'annyeonghaseyo. jeoneun hanbit bangsong sahoebu gija ha eunjiyeyo. simin inteobyureul hago isseoyo.', vi: 'Xin chào. Tôi là Ha Eunji, phóng viên ban xã hội của đài Hanbit. Tôi đang phỏng vấn người dân.' },
      { learn: ['nyuseu', 'bodo'] },
      { q: 'lp', w: 'nyuseu' },
      { q: 'rp', w: 'bodo' },
      { s: 'npc', ko: '오늘 저녁 뉴스에서 동네 사건 사고를 보도할 거예요.', rom: 'oneul jeonyeok nyuseueseo dongne sageon sagoreul bodohal geoyeyo.', vi: 'Tối nay chúng tôi sẽ đưa tin các vụ việc, tai nạn trong khu phố trên bản tin.' },
      { learn: ['sageon', 'sago'] },
      { q: 'lp', w: 'sageon' },
      { q: 'rp', w: 'sago' },
      { learn: ['hwajae', 'balsaeng'] },
      { q: 'lp', w: 'hwajae' },
      { q: 'rp', w: 'balsaeng' },
      { s: 'npc', w: 's_balsaeng' },
      { r: [['혹시 다친 사람은 없어요?', 'hoksi dachin sarameun eopseoyo?', 'Có ai bị thương không ạ?'], ['화재가 정말 맛있었어요.', 'hwajaega jeongmal masisseosseoyo.', 'Vụ cháy ngon thật.', 'Hãy hỏi có ai bị thương không'], 'aniyo'], ok: [0], h: 'Hỏi có ai bị thương không' },
      { s: 'npc', w: 's_dahaeng' },
      { learn: ['wonin'] },
      { q: 'lp', w: 'wonin' },
      { gram: 'g_ttareumyeon' },
      { s: 'npc', w: 's_ttareumyeon' },
      { r: [['그럼 원인은 언제쯤 알 수 있어요?', 'geureom woneuneun eonjejjeum al su isseoyo?', 'Vậy khoảng khi nào thì biết được nguyên nhân ạ?'], ['경찰에 따라면 원인을 알아요?', 'gyeongchare ttaramyeon woneuneul arayo?', '(sai)', 'Mẫu đúng là 에 따르면; hãy hỏi khi nào biết nguyên nhân'], 'aniyo'], ok: [0], h: 'Hỏi khi nào thì biết nguyên nhân' },
      { s: 'npc', ko: '내일쯤 알 수 있을 거예요. 다음은 폭우 소식이에요.', rom: 'naeiljjeum al su isseul geoyeyo. daeumeun pogu sosigieyo.', vi: 'Chắc khoảng ngày mai sẽ biết. Tiếp theo là tin về mưa lớn.' },
      { learn: ['pogu'] },
      { q: 'lp', w: 'pogu' },
      { gram: 'g_tase' },
      { s: 'npc', w: 's_pogutase' },
      { r: ['s_jigak', ['저도 비가 많이 온 덕분에 회사에 지각했어요.', 'jeodo biga mani on deokbune hoesae jigakaesseoyo.', '(sai)', '덕분에 dùng cho chuyện tốt; chuyện xấu dùng 탓에'], ['저도 비가 많이 오는 탓에 내일 지각했어요.', 'jeodo biga mani oneun tase naeil jigakaesseoyo.', '(sai)', 'Việc đã xảy ra: 온 탓에; 내일 không đi với quá khứ']], ok: [0], h: 'Kể bạn cũng bị đi làm muộn vì mưa to' },
      { learn: ['mokgyeokja'] },
      { q: 'lp', w: 'mokgyeokja' },
      { s: 'npc', ko: '그리고 오늘 아침 사거리에서 교통사고가 났어요.', rom: 'geurigo oneul achim sageorieseo gyotongsagoga nasseoyo.', vi: 'Còn nữa, sáng nay có một vụ tai nạn giao thông ở ngã tư.' },
      { s: 'npc', w: 's_mokgyeok' },
      { r: [['제가 봤어요. 오토바이가 신호를 안 지켰어요.', 'jega bwasseoyo. otobaiga sinhoreul an jikyeosseoyo.', 'Tôi đã thấy. Chiếc xe máy không chấp hành đèn tín hiệu.'], ['저는 목격자를 먹었어요.', 'jeoneun mokgyeokjareul meogeosseoyo.', 'Tôi đã ăn nhân chứng.', 'Hãy kể bạn đã thấy gì'], 'aniyo'], ok: [0], h: 'Kể bạn đã thấy xe máy vượt đèn' },
      { s: 'npc', ko: '정말요? 그럼 잠깐 인터뷰해 주시겠어요?', rom: 'jeongmallyo? geureom jamkkan inteobyuhae jusigesseoyo?', vi: 'Thật ạ? Vậy bạn trả lời phỏng vấn một chút được không?' },
      { q: 'build', w: 's_ttareumyeon', tiles: ['경찰에', '따르면', '화재의', '원인은', '아직', '모른다고', '합니다.'], extra: ['따라서'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[속보] 상암동 식당 화재\n· 어제 저녁 7시쯤 불이 났습니다.\n· 다친 사람은 없습니다.\n· 소방서에 따르면 원인은 전기 문제로 보입니다.', ch: ['Không ai bị thương, nguyên nhân có vẻ do điện', 'Vụ cháy xảy ra vào buổi sáng', 'Nhiều người bị thương', 'Nguyên nhân là mưa to'], a: 0, vi: '다친 사람은 없습니다 = không ai bị thương; 원인은 전기 문제로 보입니다 = nguyên nhân có vẻ là do điện', pv: '[Tin nóng] Cháy quán ăn ở phường Sangam. Lửa bùng lên khoảng 7 giờ tối qua. Không có ai bị thương. Theo sở cứu hoả, nguyên nhân có vẻ là sự cố về điện.' },
      { q: 'mc', ins: 'Nghe: chuyện gì xảy ra?', audio: '폭우 때문에 오늘 한강 공원 축제가 취소됐습니다. 축제는 다음 주 토요일에 다시 열립니다.', ch: ['Lễ hội bị huỷ vì mưa lớn, thứ bảy tuần sau mở lại', 'Lễ hội vẫn diễn ra hôm nay', 'Công viên đóng cửa mãi', 'Lễ hội dời sang tháng sau'], a: 0, vi: '취소됐습니다 = đã bị huỷ; 다음 주 토요일에 다시 열립니다 = thứ bảy tuần sau mở lại', pv: 'Vì mưa lớn, lễ hội ở công viên sông Hàn hôm nay đã bị huỷ. Lễ hội sẽ mở lại vào thứ bảy tuần sau.' },
      { q: 'type', w: 'sago' },
      { q: 'dict', w: 'nyuseu' },
      { s: 'npc', ko: '도와주셔서 감사해요. 오늘 저녁 뉴스에 나올 거예요!', rom: 'dowajusyeoseo gamsahaeyo. oneul jeonyeok nyuseue naol geoyeyo!', vi: 'Cảm ơn bạn đã giúp. Bạn sẽ xuất hiện trên bản tin tối nay đấy!' },
      { r: [['와, 꼭 볼게요!', 'wa, kkok bolgeyo!', 'Ôi, nhất định tôi sẽ xem!'], ['네, 화재예요.', 'ne, hwajaeyeyo.', 'Vâng, là hoả hoạn.', 'Hãy nói bạn sẽ xem bản tin'], 'aniyo'], ok: [0], h: 'Nói nhất định sẽ xem bản tin' }
    ]
  },

  broadcast: {
    npc: 'pdkang',
    steps: [
      { s: 'npc', ko: "안녕하세요, 저는 '한국에서 살아요' 프로그램 PD 강태오예요.", rom: "annyeonghaseyo, jeoneun 'hangugeseo sarayo' peurogeuraem pidi gang taeoyeyo.", vi: 'Xin chào, tôi là Kang Taeo, đạo diễn (PD) của chương trình “Sống ở Hàn Quốc”.' },
      { learn: ['bangsong', 'churyeon'] },
      { q: 'lp', w: 'bangsong' },
      { q: 'rp', w: 'churyeon' },
      { s: 'npc', w: 's_churyeon' },
      { r: [['정말요? 제가 방송에 나가도 돼요?', 'jeongmallyo? jega bangsonge nagado dwaeyo?', 'Thật ạ? Tôi lên truyền hình cũng được sao?'], ['네, 방송을 먹을게요.', 'ne, bangsongeul meogeulgeyo.', 'Vâng, tôi sẽ ăn chương trình.', 'Hãy ngạc nhiên hỏi lại'], 'aniyo'], ok: [0], h: 'Ngạc nhiên hỏi mình lên truyền hình được sao' },
      { learn: ['sicheongja', 'jinhaengja'] },
      { q: 'lp', w: 'sicheongja' },
      { q: 'rp', w: 'jinhaengja' },
      { s: 'npc', ko: '외국인의 한국 생활을 시청자들에게 보여 주는 프로그램이에요. 진행자가 질문을 몇 개 할 거예요.', rom: 'oegugin-ui hanguk saenghwareul sicheongjadeurege boyeo juneun peurogeuraemieyo. jinhaengjaga jilmuneul myeot gae hal geoyeyo.', vi: 'Đây là chương trình cho khán giả xem cuộc sống của người nước ngoài ở Hàn. Người dẫn chương trình sẽ hỏi bạn vài câu.' },
      { learn: ['nokhwa', 'saengbangsong'] },
      { q: 'lp', w: 'nokhwa' },
      { q: 'rp', w: 'saengbangsong' },
      { s: 'npc', w: 's_nokhwa' },
      { learn: ['daebon'] },
      { q: 'lp', w: 'daebon' },
      { r: [['대본이 있어요? 미리 읽어 보고 싶어요.', 'daeboni isseoyo? miri ilgeo bogo sipeoyo.', 'Có kịch bản không ạ? Tôi muốn đọc trước.'], ['대본이 아주 맵네요.', 'daeboni aju maemneyo.', 'Kịch bản cay quá nhỉ.', 'Hãy hỏi xin kịch bản để đọc trước'], 'aniyo'], ok: [0], h: 'Hỏi có kịch bản để đọc trước không' },
      { s: 'npc', ko: '네, 여기 있어요. 그럼 연습으로 인터뷰를 한번 해 볼까요?', rom: 'ne, yeogi isseoyo. geureom yeonseubeuro inteobyureul hanbeon hae bolkkayo?', vi: 'Vâng, đây ạ. Vậy mình thử tập phỏng vấn một lần nhé?' },
      { learn: ['inteobyu'] },
      { q: 'lp', w: 'inteobyu' },
      { gram: 'g_damyeon' },
      { s: 'npc', w: 's_damyeon' },
      { r: ['s_baeundamyeon', ['다시 왔다면 한국어를 배웠어요.', 'dasi wattamyeon hangugeoreul baewosseoyo.', '(sai)', 'Giả định: 온다면 … -고 싶어요'], ['다시 오면서 한국어를 배우고 싶어요.', 'dasi omyeonseo hangugeoreul baeugo sipeoyo.', 'Vừa đến lại vừa muốn học tiếng Hàn.', 'Giả sử thì dùng -ㄴ다면, không phải -면서']], ok: [0], h: 'Trả lời: nếu được đến lại thì muốn học tiếng Hàn sớm hơn' },
      { s: 'npc', ko: '좋은 대답이에요!', rom: 'joeun daedabieyo!', vi: 'Câu trả lời hay đấy!' },
      { gram: 'g_deoni' },
      { s: 'npc', w: 's_deoni' },
      { r: [['연습을 하니까 긴장이 많이 풀렸어요.', 'yeonseubeul hanikka ginjangi mani pullyeosseoyo.', 'Tập luyện rồi nên tôi đỡ hồi hộp nhiều.'], ['네, 저는 긴장이에요.', 'ne, jeoneun ginjangieyo.', 'Vâng, tôi là hồi hộp.', 'Hãy nói tập luyện rồi nên đỡ hồi hộp'], 'aniyo'], ok: [0], h: 'Nói tập rồi nên đỡ hồi hộp' },
      { learn: ['sogam'] },
      { q: 'lp', w: 'sogam' },
      { s: 'npc', w: 's_sogam' },
      { r: [['떨렸지만 좋은 경험이었어요. 감사합니다!', 'tteollyeotjiman joeun gyeongheomieosseoyo. gamsahamnida!', 'Run thật nhưng là trải nghiệm tốt. Cảm ơn ạ!'], ['소감이 맛있어요.', 'sogami masisseoyo.', 'Cảm nghĩ ngon.', 'Hãy nói cảm nghĩ của bạn'], 'aniyo'], ok: [0], h: 'Nói cảm nghĩ: run nhưng là trải nghiệm tốt' },
      { q: 'build', w: 's_nokhwa', tiles: ['생방송이', '아니라', '녹화라서', '실수해도', '괜찮아요.'], extra: ['녹화라도'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[방송 안내] 한국에서 살아요\n· 방송: 매주 토요일 저녁 8시\n· 녹화: 목요일 오후 2시, 한빛방송국 공개홀\n· 출연자는 1시까지 와 주세요.', ch: ['Người tham gia phải đến trước 1 giờ chiều thứ năm', 'Chương trình phát sóng vào thứ năm', 'Ghi hình vào tối thứ bảy', 'Ghi hình ở công viên'], a: 0, vi: '녹화: 목요일 오후 2시 = ghi hình 2 giờ chiều thứ năm; 출연자는 1시까지 = người tham gia đến trước 1 giờ', pv: '[Thông báo chương trình] Sống ở Hàn Quốc. Phát sóng: 8 giờ tối thứ bảy hằng tuần. Ghi hình: 2 giờ chiều thứ năm, trường quay đài Hanbit. Người tham gia xin đến trước 1 giờ.' },
      { q: 'mc', ins: 'Nghe: người nói dặn gì?', audio: '오늘 방송은 생방송이라서 실수하면 안 돼요. 대본을 꼭 외워 오세요.', ch: ['Hôm nay phát trực tiếp, hãy học thuộc kịch bản', 'Hôm nay là ghi hình, sai cũng được', 'Không cần kịch bản', 'Chương trình bị huỷ'], a: 0, vi: '생방송이라서 실수하면 안 돼요 = là phát trực tiếp nên không được sai; 외워 오세요 = học thuộc rồi đến', pv: 'Chương trình hôm nay là phát trực tiếp nên không được sai. Nhớ học thuộc kịch bản rồi đến nhé.' },
      { q: 'type', w: 'bangsong' },
      { q: 'dict', w: 'daebon' },
      { s: 'npc', ko: '수고하셨어요! 방송은 토요일에 나가요.', rom: 'sugohasyeosseoyo! bangsongeun toyoire nagayo.', vi: 'Bạn vất vả rồi! Chương trình sẽ phát sóng vào thứ bảy.' },
      { r: [['가족들하고 같이 볼게요!', 'gajokdeulhago gachi bolgeyo!', 'Tôi sẽ xem cùng gia đình!'], ['네, 녹화예요.', 'ne, nokhwayeyo.', 'Vâng, là ghi hình.', 'Hãy nói bạn sẽ xem chương trình'], 'aniyo'], ok: [0], h: 'Nói sẽ xem cùng gia đình' }
    ]
  },

  advert: {
    npc: 'minaad',
    steps: [
      { s: 'npc', ko: '안녕하세요! 저는 광고 회사에서 일하는 서미나예요. 새 광고 설문 조사를 하고 있어요.', rom: 'annyeonghaseyo! jeoneun gwanggo hoesaeseo ilhaneun seo minayeyo. sae gwanggo seolmun josareul hago isseoyo.', vi: 'Xin chào! Tôi là Seo Mina, làm ở công ty quảng cáo. Tôi đang khảo sát ý kiến về một quảng cáo mới.' },
      { learn: ['gwanggo', 'hongbo'] },
      { q: 'lp', w: 'gwanggo' },
      { q: 'rp', w: 'hongbo' },
      { s: 'npc', ko: '저 전광판에 나오는 청소기 광고 봤어요? 이번에 새로 홍보하는 상품이에요.', rom: 'jeo jeongwangpane naoneun cheongsogi gwanggo bwasseoyo? ibeone saero hongbohaneun sangpumieyo.', vi: 'Bạn đã xem quảng cáo máy hút bụi trên bảng điện tử kia chưa? Đó là sản phẩm mới chúng tôi đang quảng bá.' },
      { learn: ['sangpum', 'sobija'] },
      { q: 'lp', w: 'sangpum' },
      { q: 'rp', w: 'sobija' },
      { r: [['네, 봤어요. 광고 모델이 유명한 가수죠?', 'ne, bwasseoyo. gwanggo moderi yumyeonghan gasujyo?', 'Vâng, tôi xem rồi. Người mẫu quảng cáo là ca sĩ nổi tiếng phải không?'], ['네, 상품을 마셨어요.', 'ne, sangpumeul masyeosseoyo.', 'Vâng, tôi đã uống sản phẩm.', 'Hãy nói bạn đã xem quảng cáo'], 'aniyo'], ok: [0], h: 'Nói đã xem và hỏi về người mẫu quảng cáo' },
      { gram: 'g_deda' },
      { s: 'npc', w: 's_dedaga' },
      { r: [['가벼운 데다가 소리도 작으면 정말 편하겠네요.', 'gabyeoun dedaga sorido jageumyeon jeongmal pyeonhagenneyo.', 'Đã nhẹ lại còn êm thì chắc tiện lắm nhỉ.'], ['가벼운 데다가 너무 무거워요.', 'gabyeoun dedaga neomu mugeowoyo.', 'Đã nhẹ lại còn quá nặng.', '-(으)ㄴ 데다가: hai vế phải cùng chiều'], 'aniyo'], ok: [0], h: 'Khen máy vừa nhẹ vừa êm thì tiện' },
      { gram: 'g_giman' },
      { s: 'npc', w: 's_nureugiman' },
      { learn: ['hyogwa'] },
      { q: 'lp', w: 'hyogwa' },
      { s: 'npc', w: 's_hyogwa' },
      { learn: ['gumae', 'chungdonggumae'] },
      { q: 'lp', w: 'gumae' },
      { q: 'rp', w: 'chungdonggumae' },
      { s: 'npc', ko: '혹시 광고를 보고 충동구매를 한 적이 있어요?', rom: 'hoksi gwanggoreul bogo chungdonggumaereul han jeogi isseoyo?', vi: 'Bạn đã bao giờ xem quảng cáo rồi mua bốc đồng chưa?' },
      { r: ['s_chungdong', ['네, 충동구매를 먹은 적이 있어요.', 'ne, chungdonggumaereul meogeun jeogi isseoyo.', 'Có, tôi từng ăn mua bốc đồng.', 'Hãy kể bạn từng mua gì không cần'], 'aniyo'], ok: [0], h: 'Kể bạn từng xem quảng cáo rồi mua quần áo không cần' },
      { s: 'npc', ko: '저도 그래요. 그래서 요즘은 광고만 보고 사지 않아요.', rom: 'jeodo geuraeyo. geuraeseo yojeumeun gwanggoman bogo saji anayo.', vi: 'Tôi cũng vậy. Vì thế dạo này tôi không mua chỉ vì xem quảng cáo nữa.' },
      { learn: ['hugi', 'pumjil'] },
      { q: 'lp', w: 'hugi' },
      { q: 'rp', w: 'pumjil' },
      { s: 'npc', w: 's_hugi' },
      { s: 'npc', w: 's_pumjil' },
      { r: [['맞아요. 광고만 믿으면 안 되겠네요.', 'majayo. gwanggoman mideumyeon an doegenneyo.', 'Đúng vậy. Không thể chỉ tin quảng cáo nhỉ.'], ['맞아요. 후기는 읽으면 안 돼요.', 'majayo. hugineun ilgeumyeon an dwaeyo.', 'Đúng. Không được đọc đánh giá.', 'Chị vừa khuyên nên đọc đánh giá'], 'aniyo'], ok: [0], h: 'Đồng ý: không thể chỉ tin quảng cáo' },
      { q: 'build', w: 's_nureugiman', tiles: ['이', '버튼을', '누르기만', '하면', '혼자', '청소해요.'], extra: ['누르면서'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[새 청소기 출시]\n· 무게 1.5kg, 가벼운 데다가 조용해요\n· 이번 주만 20% 할인\n· 후기를 쓰면 선물을 드려요', ch: ['Viết bài đánh giá sẽ được tặng quà', 'Giảm giá 20% cả tháng', 'Máy nặng 15 ki-lô-gam', 'Máy chạy rất ồn'], a: 0, vi: '후기를 쓰면 선물을 드려요 = viết đánh giá thì được tặng quà; 이번 주만 = chỉ tuần này', pv: '[Ra mắt máy hút bụi mới] Nặng 1,5 kg, đã nhẹ lại còn êm. Chỉ tuần này giảm giá 20%. Viết bài đánh giá sẽ được tặng quà.' },
      { q: 'mc', ins: 'Nghe: người nói khuyên gì?', audio: '광고만 보고 물건을 사면 후회할 수 있어요. 필요한 물건인지 먼저 생각해 보세요.', ch: ['Trước khi mua hãy nghĩ xem có thật sự cần không', 'Hãy mua ngay khi xem quảng cáo', 'Đừng bao giờ mua đồ', 'Hãy làm người mẫu quảng cáo'], a: 0, vi: '후회할 수 있어요 = có thể hối hận; 필요한 물건인지 먼저 생각해 보세요 = hãy nghĩ trước xem có phải đồ cần không', pv: 'Nếu chỉ xem quảng cáo mà mua đồ thì có thể sẽ hối hận. Hãy nghĩ trước xem đó có phải món đồ cần thiết không.' },
      { q: 'type', w: 'hugi' },
      { q: 'dict', w: 'gwanggo' },
      { s: 'npc', ko: '설문 조사에 참여해 주셔서 고마워요. 이건 작은 선물이에요.', rom: 'seolmun josae chamyeohae jusyeoseo gomawoyo. igeon jageun seonmurieyo.', vi: 'Cảm ơn bạn đã tham gia khảo sát. Đây là món quà nhỏ.' },
      { r: [['와, 감사합니다! 잘 쓸게요.', 'wa, gamsahamnida! jal sseulgeyo.', 'Ôi, cảm ơn chị! Tôi sẽ dùng thật tốt.'], ['네, 홍보예요.', 'ne, hongboyeyo.', 'Vâng, là quảng bá.', 'Hãy cảm ơn chị'], 'aniyo'], ok: [0], h: 'Cảm ơn và nói sẽ dùng thật tốt' }
    ]
  },

  sns: {
    npc: 'junyt',
    steps: [
      { s: 'npc', ko: '안녕하세요, 여러분! 아, 미안해요. 지금 영상을 찍고 있었어요. 저는 크리에이터 최준이에요.', rom: 'annyeonghaseyo, yeoreobun! a, mianhaeyo. jigeum yeongsangeul jjikgo isseosseoyo. jeoneun keurieiteo choe junieyo.', vi: 'Xin chào mọi người! À, xin lỗi. Tôi đang quay video. Tôi là Choi Jun, người làm video trên mạng.' },
      { learn: ['yeongsang', 'ollyeoyo'] },
      { q: 'lp', w: 'yeongsang' },
      { q: 'rp', w: 'ollyeoyo' },
      { s: 'npc', ko: '저는 서울 맛집 영상을 만들어서 인터넷에 올려요.', rom: 'jeoneun seoul matjip yeongsangeul mandeureoseo inteonese ollyeoyo.', vi: 'Tôi làm video về các quán ngon ở Seoul rồi đăng lên mạng.' },
      { learn: ['gudokja', 'johoesu'] },
      { q: 'lp', w: 'gudokja' },
      { q: 'rp', w: 'johoesu' },
      { gram: 'g_daboni' },
      { s: 'npc', w: 's_ollidaboni' },
      { r: [['구독자가 몇 명이에요?', 'gudokjaga myeot myeongieyo?', 'Có bao nhiêu người đăng ký ạ?'], ['구독자가 맛있어요?', 'gudokjaga masisseoyo?', 'Người đăng ký có ngon không?', 'Hãy hỏi có bao nhiêu người đăng ký'], 'aniyo'], ok: [0], h: 'Hỏi có bao nhiêu người đăng ký' },
      { s: 'npc', ko: '지금은 20만 명쯤 돼요.', rom: 'jigeumeun isimman myeongjjeum dwaeyo.', vi: 'Giờ thì khoảng 200.000 người.' },
      { s: 'npc', w: 's_johoesu' },
      { learn: ['daetgeul', 'gongyu'] },
      { q: 'lp', w: 'daetgeul' },
      { q: 'rp', w: 'gongyu' },
      { s: 'npc', ko: '저는 댓글을 읽는 게 제일 재미있어요.', rom: 'jeoneun daetgeureul ingneun ge jeil jaemiisseoyo.', vi: 'Tôi thấy đọc bình luận là vui nhất.' },
      { s: 'npc', w: 's_gongyu' },
      { r: [['좋아요. 저도 구독하고 댓글 달게요!', 'joayo. jeodo gudokago daetgeul dalgeyo!', 'Được ạ. Tôi cũng sẽ đăng ký và để lại bình luận!'], ['좋아요. 공유를 먹을게요.', 'joayo. gongyureul meogeulgeyo.', 'Được. Tôi sẽ ăn chia sẻ.', 'Hãy nói sẽ đăng ký và bình luận'], 'aniyo'], ok: [0], h: 'Nói sẽ đăng ký và để lại bình luận' },
      { learn: ['akpeul'] },
      { q: 'lp', w: 'akpeul' },
      { s: 'npc', ko: '그런데 가끔 악플도 달려요. 지난번에는 악플을 읽고 밤새 잠을 못 잤어요.', rom: 'geureonde gakkeum akpeuldo dallyeoyo. jinanbeoneneun akpeureul ilgo bamsae jameul mot jasseoyo.', vi: 'Nhưng thỉnh thoảng cũng có bình luận ác ý. Lần trước tôi đọc xong mà mất ngủ cả đêm.' },
      { gram: 'g_geol' },
      { s: 'npc', w: 's_akpeul' },
      { r: [['악플은 신경 쓰지 마세요. 좋은 댓글이 훨씬 많잖아요.', 'akpeureun singyeong sseuji maseyo. joeun daetgeuri hwolssin manjanayo.', 'Đừng bận tâm bình luận ác ý. Bình luận tốt nhiều hơn hẳn mà.'], ['악플을 더 많이 읽을 걸 그랬어요.', 'akpeureul deo mani ilgeul geol geuraesseoyo.', 'Lẽ ra nên đọc nhiều bình luận ác ý hơn.', 'Hãy an ủi anh ấy'], 'aniyo'], ok: [0], h: 'An ủi: đừng bận tâm, bình luận tốt nhiều hơn' },
      { learn: ['pyeonjip', 'gaeinjeongbo'] },
      { q: 'lp', w: 'pyeonjip' },
      { q: 'rp', w: 'gaeinjeongbo' },
      { s: 'npc', w: 's_pyeonjip' },
      { s: 'npc', w: 's_gaein' },
      { r: [['맞아요. 집 주소나 전화번호가 나오면 위험해요.', 'majayo. jip jusona jeonhwabeonhoga naomyeon wiheomhaeyo.', 'Đúng vậy. Lộ địa chỉ nhà hay số điện thoại thì nguy hiểm.'], ['맞아요. 개인 정보를 모두 올려야 해요.', 'majayo. gaein jeongboreul modu ollyeoya haeyo.', 'Đúng. Phải đăng hết thông tin cá nhân.', 'Anh vừa nói phải giữ kín thông tin cá nhân'], 'aniyo'], ok: [0], h: 'Đồng ý: lộ địa chỉ, số điện thoại thì nguy hiểm' },
      { q: 'build', w: 's_ollidaboni', tiles: ['매일', '영상을', '올리다', '보니', '구독자가', '많이', '늘었어요.'], extra: ['올려서'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '최준 @jun_matjip\n상암동 국밥집 영상을 올렸어요!\n조회수 1만, 감사합니다.\n댓글로 다음 맛집을 추천해 주세요.', ch: ['Anh Jun nhờ người xem gợi ý quán ngon tiếp theo trong bình luận', 'Video có 100.000 lượt xem', 'Anh Jun đăng video du lịch Busan', 'Anh Jun đã tắt bình luận'], a: 0, vi: '댓글로 다음 맛집을 추천해 주세요 = hãy gợi ý quán ngon tiếp theo bằng bình luận; 1만 = 10.000', pv: 'Choi Jun @jun_matjip. Tôi đã đăng video quán canh cơm ở Sangam! Cảm ơn 10.000 lượt xem. Hãy gợi ý quán ngon tiếp theo trong bình luận nhé.' },
      { q: 'mc', ins: 'Nghe: người nói khuyên gì?', audio: '인터넷에 사진을 올릴 때는 개인 정보가 보이지 않는지 꼭 확인하세요.', ch: ['Khi đăng ảnh, hãy kiểm tra để thông tin cá nhân không bị lộ', 'Hãy đăng thật nhiều ảnh', 'Đừng bao giờ dùng mạng', 'Hãy đăng số điện thoại lên'], a: 0, vi: '개인 정보가 보이지 않는지 꼭 확인하세요 = nhớ kiểm tra xem thông tin cá nhân có bị lộ không', pv: 'Khi đăng ảnh lên mạng, nhớ kiểm tra xem thông tin cá nhân có bị lộ ra không.' },
      { q: 'type', w: 'daetgeul' },
      { q: 'dict', w: 'gongyu' },
      { s: 'npc', ko: '오늘 같이 영상 찍어서 즐거웠어요. 다음에 또 출연해 주세요!', rom: 'oneul gachi yeongsang jjigeoseo jeulgeowosseoyo. daeume tto churyeonhae juseyo!', vi: 'Hôm nay quay video cùng bạn vui lắm. Lần sau lại góp mặt nhé!' },
      { r: [['네, 다음 영상도 기대할게요!', 'ne, daeum yeongsangdo gidaehalgeyo!', 'Vâng, tôi sẽ mong chờ video tiếp theo!'], ['네, 악플을 달게요.', 'ne, akpeureul dalgeyo.', 'Vâng, tôi sẽ viết bình luận ác ý.', 'Hãy nói sẽ mong chờ video sau'], 'aniyo'], ok: [0], h: 'Nói sẽ mong chờ video tiếp theo' }
    ]
  }
});

Object.assign(GRAMMAR, {
  g_ttareumyeon: {
    r: 'sangam', title: 'N에 따르면', mean: 'theo … (nói nguồn của tin)',
    rows: [['경찰에 따르면 원인은 아직 모른다고 합니다', 'gyeongchare ttareumyeon woneuneun ajik moreundago hamnida', 'Theo cảnh sát, nguyên nhân vẫn chưa rõ'], ['일기 예보에 따르면 내일 비가 온대요', 'ilgi yeboe ttareumyeon naeil biga ondaeyo', 'Theo dự báo thời tiết, mai trời mưa'], ['뉴스에 따르면 기름값이 올랐대요', 'nyuseue ttareumyeon gireumgapsi ollatdaeyo', 'Theo tin tức, giá xăng đã tăng'], ['조사에 따르면 대학생들은 하루에 다섯 시간 휴대폰을 본대요', 'josae ttareumyeon daehaksaengdeureun harue daseot sigan hyudaeponeul bondaeyo', 'Theo khảo sát, sinh viên xem điện thoại 5 tiếng mỗi ngày'], ['친구 말에 따르면 그 식당이 문을 닫았대요', 'chingu mare ttareumyeon geu sikdangi muneul dadatdaeyo', 'Theo lời bạn tôi, quán đó đã đóng cửa']],
    text: 'Đặt sau danh từ chỉ nguồn tin: 뉴스, 신문, 일기 예보, 경찰, 조사, N의 말. Vế sau thường kết thúc bằng lời kể lại: -대요 (đã học) khi nói, -다고 합니다 trên bản tin. Không dùng cho ý kiến của chính mình. Khác N에 따라 (tuỳ theo …): 나라에 따라 문화가 달라요 = tuỳ nước mà văn hoá khác nhau.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '일기 예보에 (  ) 오늘 오후에 눈이 온대요.', ch: ['따르면', '따라서', '대해서', '위해서'], a: 0, vi: 'Nói nguồn tin → N에 따르면', pv: '(  ) dự báo thời tiết, chiều nay có tuyết.', chv: ['theo', 'tuỳ theo, vì thế', 'về', 'để'] },
      { ins: '“Theo tin tức, cây cầu đã bị cấm đi qua” nói thế nào?', ch: ['뉴스에 따르면 다리가 통제됐대요.', '뉴스에 따라면 다리가 통제됐대요.', '뉴스를 따르면 다리가 통제됐대요요.', '뉴스에 따르면서 다리가 통제됐대요.'], a: 0, vi: 'N에 따르면 + -대요', chv: ['Theo tin tức, cây cầu đã bị cấm đi qua.', 'sai: 따르면', 'sai', 'sai'] }
    ]
  },
  g_tase: {
    r: 'sangam', title: '-(으)ㄴ/는 탓에 · N 탓에', mean: 'vì … nên (dẫn tới chuyện không hay)',
    rows: [['폭우가 내린 탓에 도로가 막혔어요', 'poguga naerin tase doroga makyeosseoyo', 'Vì mưa lớn nên đường bị tắc'], ['늦게 일어난 탓에 버스를 놓쳤어요', 'neutge ireonan tase beoseureul nochyeosseoyo', 'Vì dậy muộn nên tôi lỡ xe buýt'], ['날씨가 추운 탓에 감기에 걸렸어요', 'nalssiga chuun tase gamgie geollyeosseoyo', 'Vì trời lạnh nên bị cảm'], ['사람이 많은 탓에 들어갈 수 없었어요', 'sarami maneun tase deureogal su eopseosseoyo', 'Vì đông người nên không vào được'], ['제 실수 탓에 우리 팀이 졌어요', 'je silsu tase uri timi jyeosseoyo', 'Vì lỗi của tôi mà đội mình thua']],
    text: 'Động từ, việc đã xảy ra: -(으)ㄴ 탓에 (내리다 → 내린 탓에, 먹다 → 먹은 탓에); việc đang diễn ra: -는 탓에 (오는 탓에). Tính từ: -(으)ㄴ 탓에 (춥다 → 추운 탓에, 많다 → 많은 탓에). Danh từ: N 탓에 (실수 탓에). Chỉ dùng khi kết quả xấu, có ý đổ lỗi. Kết quả tốt thì dùng 덕분에 (đã học). Vế sau không dùng câu mời hay câu ra lệnh.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '길이 (  ) 탓에 약속에 늦었어요.', ch: ['막힌', '막혀서', '막히는데', '막히면'], a: 0, vi: 'Việc đã xảy ra → 막힌 탓에', pv: 'Vì đường (  ) nên tôi trễ hẹn.', chv: ['bị tắc', 'bị tắc nên', 'bị tắc mà', 'nếu bị tắc'] },
      { ins: 'Câu nào dùng đúng?', ch: ['감기에 걸린 탓에 시험을 못 봤어요.', '친구가 도와준 탓에 시험에 합격했어요.', '비가 온 탓에 우산을 가져가세요.', '감기에 걸리는 탓에 어제 시험을 못 봤어요.'], a: 0, vi: 'Chuyện xấu đã xảy ra + 탓에', chv: ['Vì bị cảm nên tôi không thi được.', 'sai: chuyện tốt dùng 덕분에', 'sai: không dùng câu ra lệnh', 'sai: việc đã xảy ra dùng 걸린'] }
    ]
  },
  g_damyeon: {
    r: 'sangam', title: '-(ㄴ/는)다면 · N(이)라면', mean: 'nếu (giả sử) …',
    rows: [['다시 한국에 처음 온다면 뭘 하고 싶어요?', 'dasi hanguge cheoeum ondamyeon mwol hago sipeoyo?', 'Giả sử được đến Hàn lần đầu lần nữa, bạn muốn làm gì?'], ['복권에 당첨된다면 세계 여행을 할 거예요', 'bokgwone dangcheomdoendamyeon segye yeohaengeul hal geoyeyo', 'Nếu trúng xổ số tôi sẽ đi du lịch vòng quanh thế giới'], ['시간이 있다면 같이 가고 싶어요', 'sigani itdamyeon gachi gago sipeoyo', 'Nếu có thời gian thì tôi muốn đi cùng'], ['내가 너라면 그렇게 안 할 거야', 'naega neoramyeon geureoke an hal geoya', 'Nếu tôi là cậu, tôi sẽ không làm thế'], ['다시 태어난다면 새가 되고 싶어요', 'dasi taeeonandamyeon saega doego sipeoyo', 'Nếu được sinh ra lần nữa, tôi muốn làm con chim']],
    text: 'Động từ không có phụ âm cuối hoặc có ㄹ cuối: -ㄴ다면 (오다 → 온다면, 살다 → 산다면); có phụ âm cuối khác: -는다면 (먹다 → 먹는다면). Tính từ và 있다/없다: -다면 (바쁘다 → 바쁘다면, 있다 → 있다면). Danh từ: N(이)라면 (너라면, 학생이라면). Giống -(으)면 nhưng nói điều khó xảy ra hoặc chỉ là tưởng tượng. Vế sau hay là -고 싶어요, -(으)ㄹ 거예요, -겠어요.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '돈이 많이 (  ) 큰 집을 사고 싶어요.', ch: ['있다면', '있는다면', '있으면서', '있어서'], a: 0, vi: '있다 → 있다면', pv: 'Giả sử (  ) nhiều tiền, tôi muốn mua một căn nhà to.', chv: ['có', 'sai: 있다 dùng -다면', 'vừa có', 'có nên'] },
      { ins: '“Nếu tôi là cậu, tôi sẽ đi ngay” nói thế nào?', ch: ['내가 너라면 바로 갈 거야.', '내가 너다면 바로 갈 거야.', '내가 너면서 바로 갈 거야.', '내가 너라면 바로 갔어야야.'], a: 0, vi: 'Danh từ + (이)라면', chv: ['Nếu tôi là cậu, tôi sẽ đi ngay.', 'sai: danh từ dùng 라면', 'sai', 'sai'] }
    ]
  },
  g_deoni: {
    r: 'sangam', title: '-더니', mean: 'đã thấy … mà giờ … (kể một thay đổi mình đã chứng kiến)',
    rows: [['처음에는 긴장하더니 지금은 자연스럽네요', 'cheoeumeneun ginjanghadeoni jigeumeun jayeonseureomneyo', 'Lúc đầu thì hồi hộp, giờ đã tự nhiên rồi'], ['아침에는 맑더니 오후에 비가 와요', 'achimeneun makdeoni ohue biga wayo', 'Sáng thì trời quang, chiều lại mưa'], ['동생이 열심히 공부하더니 시험에 합격했어요', 'dongsaengi yeolsimhi gongbuhadeoni siheome hapgyeokaesseoyo', 'Em tôi chăm học, rồi đã đỗ kỳ thi'], ['민수가 어제 많이 먹더니 배가 아프대요', 'minsuga eoje mani meokdeoni baega apeudaeyo', 'Hôm qua Minsu ăn nhiều, giờ kêu đau bụng'], ['작년에는 작더니 올해는 키가 많이 컸네요', 'jangnyeoneneun jakdeoni olhaeneun kiga mani keonneyo', 'Năm ngoái còn bé, năm nay đã cao lên nhiều']],
    text: 'Bỏ 다 rồi thêm 더니, không cần nhìn phụ âm cuối: 하다 → 하더니, 맑다 → 맑더니. Vế 1 là điều chính mình đã nhìn thấy trước đó, vế 2 là kết quả hoặc sự thay đổi. Chủ ngữ thường là người khác hoặc trời, cảnh vật, không dùng cho chính mình (나, 저). Gần nghĩa -았/었는데 지금은 …, nhưng mang ý “tôi đã chứng kiến”.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '어제는 날씨가 (  ) 오늘은 따뜻하네요.', ch: ['춥더니', '추워서', '춥다면', '추우려면'], a: 0, vi: 'Đã thấy hôm qua lạnh, hôm nay thay đổi → 춥더니', pv: 'Hôm qua trời (  ), vậy mà hôm nay ấm nhỉ.', chv: ['lạnh (mà giờ khác)', 'lạnh nên', 'nếu lạnh', 'muốn lạnh thì'] },
      { ins: '“Bạn tôi chăm chỉ tập luyện, rồi đã thắng cuộc thi” nói thế nào?', ch: ['친구가 열심히 연습하더니 대회에서 이겼어요.', '친구가 열심히 연습했더니요 대회에서 이겼어요.', '친구가 열심히 연습한다면 대회에서 이겼어요.', '친구가 열심히 연습하더니서 대회에서 이겼어요.'], a: 0, vi: 'Người khác + -더니 + kết quả', chv: ['Bạn tôi chăm tập luyện, rồi đã thắng cuộc thi.', 'sai', 'sai: -다면 là giả định', 'sai'] }
    ]
  },
  g_deda: {
    r: 'sangam', title: '-(으)ㄴ/는 데다가', mean: 'đã … lại còn …',
    rows: [['이 청소기는 가벼운 데다가 소리도 작아요', 'i cheongsogineun gabyeoun dedaga sorido jagayo', 'Máy hút bụi này đã nhẹ lại còn êm'], ['비가 오는 데다가 바람도 불어요', 'biga oneun dedaga baramdo bureoyo', 'Trời đã mưa lại còn gió'], ['그 식당은 맛있는 데다가 값도 싸요', 'geu sikdangeun masinneun dedaga gapdo ssayo', 'Quán đó đã ngon lại còn rẻ'], ['늦게 일어난 데다가 버스도 놓쳤어요', 'neutge ireonan dedaga beoseudo nochyeosseoyo', 'Đã dậy muộn lại còn lỡ xe buýt'], ['그 사람은 친절한 데다가 똑똑해요', 'geu sarameun chinjeolhan dedaga ttokttokaeyo', 'Người đó đã tốt bụng lại còn thông minh']],
    text: 'Tính từ: -(으)ㄴ 데다가 (가볍다 → 가벼운 데다가, 싸다 → 싼 데다가). Động từ đang diễn ra: -는 데다가 (오다 → 오는 데다가); việc đã xảy ra: -(으)ㄴ 데다가 (일어난 데다가). 있다/없다: 있는 데다가, 맛있는 데다가. Danh từ: N인 데다가. Nối hai điều cùng chiều (cùng tốt hoặc cùng xấu), vế sau hay có 도. Gần nghĩa -(으)ㄹ 뿐만 아니라 đã học.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '이 방은 (  ) 데다가 깨끗해요.', ch: ['넓은', '넓는', '넓어서', '넓고'], a: 0, vi: 'Tính từ → 넓은 데다가', pv: 'Phòng này đã (  ) lại còn sạch.', chv: ['rộng', 'sai: tính từ dùng 은', 'rộng nên', 'rộng và'] },
      { ins: 'Câu nào đúng?', ch: ['감기에 걸린 데다가 숙제도 많아요.', '감기에 걸린 데다가 기분이 정말 좋아요.', '감기에 걸리는 데다가요 숙제도 많아요.', '감기에 걸린 데다 숙제도 많아서다.'], a: 0, vi: 'Hai vế cùng xấu, vế sau có 도', chv: ['Đã bị cảm lại còn nhiều bài tập.', 'sai: hai vế phải cùng chiều', 'sai', 'sai'] }
    ]
  },
  g_giman: {
    r: 'sangam', title: '-기만 하면', mean: 'chỉ cần … là … / hễ cứ … là …',
    rows: [['이 버튼을 누르기만 하면 혼자 청소해요', 'i beoteuneul nureugiman hamyeon honja cheongsohaeyo', 'Chỉ cần nhấn nút này là nó tự dọn'], ['동생은 눕기만 하면 잠이 들어요', 'dongsaengeun nupgiman hamyeon jami deureoyo', 'Em tôi hễ nằm xuống là ngủ'], ['앱으로 주문하기만 하면 집까지 갖다줘요', 'aebeuro jumunhagiman hamyeon jipkkaji gatdajwoyo', 'Chỉ cần đặt qua ứng dụng là họ mang tới tận nhà'], ['이 노래를 듣기만 하면 고향 생각이 나요', 'i noraereul deutgiman hamyeon gohyang saenggagi nayo', 'Cứ nghe bài hát này là tôi nhớ quê'], ['열심히 하기만 하면 누구나 할 수 있어요', 'yeolsimhi hagiman hamyeon nuguna hal su isseoyo', 'Chỉ cần chăm chỉ là ai cũng làm được']],
    text: 'Bỏ 다 rồi thêm 기만 하면, không cần nhìn phụ âm cuối: 누르다 → 누르기만 하면, 듣다 → 듣기만 하면. Nghĩa 1: chỉ cần làm một việc là đủ để có kết quả. Nghĩa 2: hễ cứ … là … (lần nào cũng vậy). Câu quảng cáo rất hay dùng mẫu này.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '이 약은 (  ) 하면 금방 나아요.', ch: ['먹기만', '먹으면서', '먹다가', '먹어서만'], a: 0, vi: 'Chỉ cần uống → 먹기만 하면', pv: 'Thuốc này chỉ cần (  ) là khỏi ngay.', chv: ['uống', 'vừa uống', 'đang uống thì', 'sai'] },
      { ins: '“Hễ cứ trời mưa là tôi đau đầu” nói thế nào?', ch: ['비가 오기만 하면 머리가 아파요.', '비가 오기만 하니까 머리가 아파요.', '비가 오기만면 머리가 아파요.', '비가 오면만 하면 머리가 아파요.'], a: 0, vi: '오다 → 오기만 하면', chv: ['Hễ trời mưa là tôi đau đầu.', 'sai', 'sai', 'sai'] }
    ]
  },
  g_daboni: {
    r: 'sangam', title: '-다(가) 보니(까)', mean: 'cứ … mãi rồi (thấy kết quả, nhận ra điều mới)',
    rows: [['매일 영상을 올리다 보니 구독자가 늘었어요', 'maeil yeongsangeul ollida boni gudokjaga neureosseoyo', 'Cứ đăng video mỗi ngày nên người đăng ký tăng'], ['한국 드라마를 보다 보니 한국어를 잘하게 됐어요', 'hanguk deuramareul boda boni hangugeoreul jalhage dwaesseoyo', 'Xem phim Hàn mãi rồi nói tiếng Hàn giỏi lên'], ['이야기하다 보니 시간이 이렇게 됐네요', 'iyagihada boni sigani ireoke dwaenneyo', 'Mải nói chuyện mà đã muộn thế này rồi'], ['자주 만나다 보니 친해졌어요', 'jaju mannada boni chinhaejyeosseoyo', 'Gặp nhau thường xuyên nên đã thân nhau'], ['혼자 살다 보니 요리를 잘하게 됐어요', 'honja salda boni yorireul jalhage dwaesseoyo', 'Sống một mình mãi nên đã nấu ăn giỏi lên']],
    text: 'Bỏ 다 rồi thêm 다(가) 보니(까), không cần nhìn phụ âm cuối: 올리다 → 올리다 보니, 살다 → 살다 보니. Vế 1 là việc làm lặp lại hoặc kéo dài; vế 2 là kết quả hoặc điều mới nhận ra, thường ở quá khứ, -게 됐어요 hoặc -네요. Khác -다가 (đang làm việc này thì chuyển sang việc khác) đã học.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '한국 음식을 자주 (  ) 매운 음식도 잘 먹게 됐어요.', ch: ['먹다 보니', '먹으려면', '먹기만 하면', '먹을 걸'], a: 0, vi: 'Làm lặp lại → kết quả: 먹다 보니', pv: 'Cứ (  ) đồ ăn Hàn thường xuyên, tôi đã ăn cay được rồi.', chv: ['ăn mãi nên', 'muốn ăn thì', 'chỉ cần ăn là', 'lẽ ra nên ăn'] },
      { ins: '“Mải nói chuyện nên đi quá bến cần xuống” nói thế nào?', ch: ['이야기하다 보니 내릴 정류장을 지나쳤어요.', '이야기하다 보면 내릴 정류장을 지나쳤어요.', '이야기하려면 내릴 정류장을 지나쳤어요.', '이야기하다 보니까요 내릴 정류장을 지나쳤어요요.'], a: 0, vi: 'Việc đã xảy ra → -다 보니', chv: ['Mải nói chuyện nên tôi đi quá bến cần xuống.', 'sai: -다 보면 nói chuyện sẽ xảy ra', 'sai', 'sai'] }
    ]
  },
  g_geol: {
    r: 'sangam', title: '-(으)ㄹ 걸 그랬어요', mean: 'lẽ ra nên … (tiếc nuối)',
    rows: [['그런 댓글은 읽지 말 걸 그랬어요', 'geureon daetgeureun ikji mal geol geuraesseoyo', 'Lẽ ra không nên đọc những bình luận như thế'], ['우산을 가져올 걸 그랬어요', 'usaneul gajyeool geol geuraesseoyo', 'Lẽ ra nên mang ô'], ['더 일찍 출발할 걸 그랬어요', 'deo iljjik chulbalhal geol geuraesseoyo', 'Lẽ ra nên xuất phát sớm hơn'], ['미리 예약할 걸 그랬어요', 'miri yeyakal geol geuraesseoyo', 'Lẽ ra nên đặt chỗ trước'], ['그 말은 하지 말 걸 그랬어요', 'geu mareun haji mal geol geuraesseoyo', 'Lẽ ra không nên nói câu đó']],
    text: 'Không có phụ âm cuối hoặc có ㄹ cuối: -ㄹ 걸 그랬어요 (가져오다 → 가져올 걸, 만들다 → 만들 걸); có phụ âm cuối khác: -을 걸 그랬어요 (읽다 → 읽을 걸). Tiếc vì đã KHÔNG làm. Tiếc vì đã làm: -지 말 걸 그랬어요. Nói thân mật một mình: -(으)ㄹ걸 (우산 가져올걸!).',
    drill: [
      { ins: 'Chọn từ đúng', ko: '시험이 어려웠어요. 공부를 더 (  ) 그랬어요.', ch: ['할 걸', '하다 보니', '하기만 하면', '한 탓에'], a: 0, vi: 'Tiếc vì đã không học → 할 걸 그랬어요', pv: 'Bài thi khó quá. Lẽ ra tôi (  ) thêm.', chv: ['nên học', 'cứ học mãi', 'chỉ cần học là', 'vì đã học'] },
      { ins: '“Lẽ ra không nên ăn nhiều như thế” nói thế nào?', ch: ['그렇게 많이 먹지 말 걸 그랬어요.', '그렇게 많이 안 먹을 걸 그랬어요요.', '그렇게 많이 먹지 마 걸 그랬어요.', '그렇게 많이 먹을 걸 그랬어요.'], a: 0, vi: 'Tiếc vì đã làm → -지 말 걸 그랬어요', chv: ['Lẽ ra không nên ăn nhiều như thế.', 'sai', 'sai: -지 말 걸', 'Lẽ ra nên ăn nhiều như thế.'] }
    ]
  }
});

TESTS.sangam = [
  { sec: 'nghe', audio: '어제 무슨 사고가 났어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['식당에서 불이 났어요.', '뉴스가 재미있어요.', '내일 볼 거예요.', '기자예요.'], a: 0, vi: 'Hỏi chuyện gì xảy ra → kể sự việc.', pv: 'Hôm qua có tai nạn gì vậy?', chv: ['Đã có cháy ở quán ăn.', 'Tin tức hay.', 'Mai tôi sẽ xem.', 'Là phóng viên.'] },
  { sec: 'nghe', audio: '방송에 출연한 소감이 어때요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['떨렸지만 좋은 경험이었어요.', '방송국에 있어요.', '토요일에 나와요.', '대본이에요.'], a: 0, vi: 'Hỏi cảm nghĩ → nói cảm nghĩ.', pv: 'Cảm nghĩ của bạn khi lên truyền hình thế nào?', chv: ['Run thật nhưng là trải nghiệm tốt.', 'Ở đài truyền hình.', 'Thứ bảy sẽ chiếu.', 'Là kịch bản.'] },
  { sec: 'nghe', audio: '이 청소기는 어때요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['가벼운 데다가 소리도 작아요.', '청소기를 샀어요.', '전광판에 나와요.', '가게에 있어요.'], a: 0, vi: 'Hỏi 어때요 → nói đặc điểm.', pv: 'Máy hút bụi này thế nào?', chv: ['Đã nhẹ lại còn êm.', 'Tôi đã mua máy hút bụi.', 'Nó hiện trên bảng điện tử.', 'Nó ở cửa hàng.'] },
  { sec: 'nghe', audio: '구독자가 어떻게 그렇게 많이 늘었어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['매일 영상을 올리다 보니 늘었어요.', '구독자가 이십만 명이에요.', '댓글을 달아요.', '어제 찍었어요.'], a: 0, vi: 'Hỏi 어떻게 (bằng cách nào) → nói lý do, cách làm.', pv: 'Làm sao người đăng ký tăng nhiều đến thế?', chv: ['Cứ đăng video mỗi ngày nên tăng lên.', 'Có 200.000 người đăng ký.', 'Tôi viết bình luận.', 'Hôm qua tôi đã quay.'] },
  { sec: 'nghe', audio: '시청자 여러분께 알려 드립니다. 오늘 밤 9시 뉴스는 축구 경기 중계 때문에 10시에 방송됩니다.', ins: 'Có gì thay đổi?', ch: ['Bản tin 9 giờ dời sang 10 giờ vì truyền hình trận bóng đá', 'Bản tin bị huỷ', 'Trận bóng đá bị hoãn', 'Bản tin chiếu sớm lúc 8 giờ'], a: 0, vi: '축구 경기 중계 때문에 = vì truyền hình trận bóng đá; 10시에 방송됩니다 = sẽ phát lúc 10 giờ', pv: 'Xin thông báo tới quý khán giả. Bản tin 9 giờ tối nay sẽ phát lúc 10 giờ vì truyền hình trực tiếp trận bóng đá.' },
  { sec: 'nghe', audio: '광고를 보고 운동화를 샀는데 발에 안 맞아요. 후기를 먼저 읽어 볼 걸 그랬어요.', ins: 'Người nói cảm thấy thế nào?', ch: ['Tiếc vì đã không đọc đánh giá trước khi mua', 'Rất hài lòng với đôi giày', 'Muốn mua thêm một đôi nữa', 'Thích người mẫu quảng cáo'], a: 0, vi: '-(으)ㄹ 걸 그랬어요 = lẽ ra nên … (tiếc nuối)', pv: 'Tôi xem quảng cáo rồi mua giày thể thao, nhưng không vừa chân. Lẽ ra tôi nên đọc đánh giá trước.' },
  { sec: 'đọc', ko: '폭우 피해 소식\n· 어젯밤 폭우가 내린 탓에 강변도로가 통제됐습니다.\n· 기상청에 따르면 오늘 오후에 비가 그칩니다.', ins: 'Câu nào đúng?', ch: ['Theo cục khí tượng, chiều nay mưa sẽ tạnh', 'Đường ven sông vẫn đi lại bình thường', 'Mưa lớn vào sáng nay', 'Mưa sẽ kéo dài cả tuần'], a: 0, vi: '기상청에 따르면 오늘 오후에 비가 그칩니다 = theo cục khí tượng, chiều nay mưa tạnh.', pv: 'Tin thiệt hại do mưa lớn. Vì đêm qua mưa lớn nên đường ven sông đã bị cấm đi lại. Theo cục khí tượng, chiều nay mưa sẽ tạnh.' },
  { sec: 'đọc', ko: '가: 어제 왜 늦었어요?\n나: 버스를 놓친 (    ) 늦었어요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['탓에', '덕분에', '데다가', '다면'], a: 0, vi: 'Lý do của chuyện xấu → 탓에.', pv: 'A: Hôm qua sao bạn đến muộn?  B: (  ) lỡ xe buýt nên tôi đến muộn.', chv: ['vì (chuyện xấu)', 'nhờ', 'đã … lại còn', 'nếu'] },
  { sec: 'đọc', ko: '가: 이 앱 어때요?\n나: 사진을 찍기만 (    ) 바로 번역해 줘요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['하면', '해서', '하니까요', '하다가'], a: 0, vi: '-기만 하면 = chỉ cần … là …', pv: 'A: Ứng dụng này thế nào?  B: Chỉ cần chụp ảnh (  ) nó dịch ngay cho.', chv: ['là', 'nên', 'sai', 'đang … thì'] },
  { sec: 'đọc', ko: '요즘 많은 사람들이 인터넷 후기를 보고 물건을 산다. 그런데 어떤 후기는 회사가 돈을 주고 쓰게 한 광고이다. 그래서 후기를 읽을 때는 좋은 점뿐만 아니라 나쁜 점도 함께 확인하는 것이 좋다.', ins: 'Ý chính của đoạn văn là gì?', ch: ['Khi đọc đánh giá nên xem cả điểm xấu chứ không chỉ điểm tốt', 'Không nên mua hàng trên mạng', 'Mọi bài đánh giá đều là quảng cáo', 'Công ty nên viết nhiều đánh giá hơn'], a: 0, vi: 'Câu cuối là ý chính: 좋은 점뿐만 아니라 나쁜 점도 함께 확인하는 것이 좋다.', pv: 'Dạo này nhiều người xem đánh giá trên mạng rồi mới mua đồ. Nhưng có những bài đánh giá là quảng cáo do công ty trả tiền nhờ viết. Vì thế khi đọc đánh giá, nên xem cả điểm xấu chứ không chỉ điểm tốt.' }
];

Object.assign(NPCS, {
  reporterha: { name: 'Chị Ha', ko: '기자 하은지', topic: 'news' },
  pdkang: { name: 'Anh Kang', ko: 'PD 강태오', topic: 'broadcast' },
  minaad: { name: 'Chị Mina', ko: '광고 회사 직원 서미나', topic: 'advert' },
  junyt: { name: 'Anh Jun', ko: '크리에이터 최준', topic: 'sns' },
  baedir: { name: 'Ông Bae', ko: '방송국 국장 배성민', topic: 'test' }
});

QUEST.done_incheon = { text: 'Bạn đã học xong TOPIK 2! Đi tàu sân bay đến ga DMC để bắt đầu TOPIK 3 ở Sangam', npc: null };
Object.assign(QUEST, {
  news: { text: 'Trả lời phỏng vấn của chị Ha, phóng viên trước đài truyền hình', npc: 'reporterha' },
  broadcast: { text: 'Tập lên sóng với anh Kang ở trường quay', npc: 'pdkang' },
  advert: { text: 'Trả lời khảo sát quảng cáo của chị Mina dưới bảng điện tử', npc: 'minaad' },
  sns: { text: 'Quay video cùng anh Jun ở sân khấu ngoài trời', npc: 'junyt' },
  test_sangam: { text: 'Thi thử với ông Bae ở Công viên Bầu Trời', npc: 'baedir' },
  done_sangam: { text: 'Đi tàu KTX xuống Daejeon để học vùng tiếp theo', npc: null }
});

TEST_INTRO.sangam = [
  { s: 'npc', ko: '반가워요. 저는 한빛방송국 국장 배성민이에요.', rom: 'bangawoyo. jeoneun hanbit bangsongguk gukjang bae seongminieyo.', vi: 'Rất vui được gặp bạn. Tôi là Bae Seongmin, giám đốc đài truyền hình Hanbit.' },
  { s: 'npc', ko: '이제 토픽 3급이에요. 문제가 조금 길어졌지만 천천히 들으면 돼요!', rom: 'ije topik samgeubieyo. munjega jogeum gireojyeotjiman cheoncheonhi deureumyeon dwaeyo!', vi: 'Giờ là TOPIK cấp 3 rồi. Câu hỏi dài hơn một chút, nhưng cứ nghe từ từ là được! 6 câu nghe, 4 câu đọc, giống đề TOPIK II.' }
];
