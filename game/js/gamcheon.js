// Hàn Du Ký — Vùng 18: Làng văn hoá Gamcheon (Busan) (TOPIK 3, vùng 3). Triển lãm và tranh tường, tính cách, hiểu lầm và làm lành, đám cưới
REGIONS.gamcheon = { n: 18, lv: 3, name: 'Làng văn hoá Gamcheon', ko: '감천문화마을', short: 'Gamcheon', topics: ['exhibit', 'personality', 'reconcile', 'wedding'], test: 'elderpark', explore: 'gamcheonvil', spawn: [130, 640] };
REGION_ORDER.push('gamcheon');
Object.assign(TOPIC_NAME, { exhibit: 'Tranh tường và triển lãm', personality: 'Tính cách', reconcile: 'Hiểu lầm và làm lành', wedding: 'Đám cưới', gamcheonvil: 'Khám phá Gamcheon' });
Object.assign(TOPIC_KO, { exhibit: '벽화와 전시회', personality: '성격', reconcile: '오해와 화해', wedding: '결혼식', gamcheonvil: '감천' });

Object.assign(W, {
  // ── Tranh tường và triển lãm ──
  byeokhwa: { ko: '벽화', rom: 'byeokhwa', vi: 'Tranh tường, tranh vẽ trên tường', t: 'exhibit', ic: 'i:mural' },
  hwaga: { ko: '화가', rom: 'hwaga', vi: 'Hoạ sĩ', t: 'exhibit', ic: 'i:painter' },
  jakpum: { ko: '작품', rom: 'jakpum', vi: 'Tác phẩm (nghệ thuật)', t: 'exhibit', ic: 'i:artwork' },
  jeonsihoe: { ko: '전시회', rom: 'jeonsihoe', vi: 'Cuộc triển lãm (전시해요 = trưng bày)', t: 'exhibit', ic: 'i:exhibition' },
  mulgam: { ko: '물감', rom: 'mulgam', vi: 'Màu vẽ (màu nước, màu sơn để vẽ)', t: 'exhibit', ic: 'i:paints' },
  but: { ko: '붓', rom: 'but', vi: 'Cây cọ vẽ, bút lông', t: 'exhibit', ic: 'i:brush' },
  gamsang: { ko: '감상', rom: 'gamsang', vi: 'Sự thưởng thức, cảm nhận (tranh, nhạc, phim) (감상해요)', t: 'exhibit', ic: 'i:appreciate' },
  gwallamgaek: { ko: '관람객', rom: 'gwallamgaek', vi: 'Khách tham quan, người xem', t: 'exhibit', ic: 'i:visitor' },
  jogak: { ko: '조각', rom: 'jogak', vi: 'Tác phẩm điêu khắc (조각상 = bức tượng; 조각가 = nhà điêu khắc)', t: 'exhibit', ic: 'i:sculpture' },
  s_byeokhwa: { ko: '감천마을의 벽화는 마을 주민들과 화가들이 같이 그렸어요.', rom: 'gamcheonmaeurui byeokhwaneun maeul jumindeulgwa hwagadeuri gachi geuryeosseoyo.', vi: 'Tranh tường ở làng Gamcheon do người dân trong làng và các hoạ sĩ cùng vẽ.', t: 'exhibit' },
  s_mankeum: { ko: '이 벽화는 눈을 뗄 수 없을 만큼 아름다워요.', rom: 'i byeokhwaneun nuneul ttel su eopseul mankeum areumdawoyo.', vi: 'Bức tranh tường này đẹp đến mức không rời mắt được.', t: 'exhibit' },
  s_mankeum2: { ko: '하루 종일 볼 만큼 작품이 많네요.', rom: 'haru jongil bol mankeum jakpumi manneyo.', vi: 'Tác phẩm nhiều đến mức xem cả ngày được nhỉ.', t: 'exhibit' },
  s_gineun: { ko: '조금 힘들기는 하지만 벽화를 그리는 일이 정말 즐거워요.', rom: 'jogeum himdeulgineun hajiman byeokhwareul geurineun iri jeongmal jeulgeowoyo.', vi: 'Vất vả thì có hơi vất vả, nhưng việc vẽ tranh tường thật sự rất vui.', t: 'exhibit' },
  s_gineun2: { ko: '조금 어렵기는 하지만 이 그림이 정말 마음에 들어요.', rom: 'jogeum eoryeopgineun hajiman i geurimi jeongmal maeume deureoyo.', vi: 'Hơi khó hiểu thì có, nhưng tôi rất thích bức tranh này.', t: 'exhibit' },
  s_gamsang: { ko: '작품을 감상할 때는 카메라 플래시를 꺼 주세요.', rom: 'jakpumeul gamsanghal ttaeneun kamera peullaesireul kkeo juseyo.', vi: 'Khi thưởng thức tác phẩm, xin hãy tắt đèn flash máy ảnh.', t: 'exhibit' },

  // ── Tính cách ──
  seonggyeok: { ko: '성격', rom: 'seonggyeok', vi: 'Tính cách, tính tình', t: 'personality', ic: 'i:personality' },
  kkomkkom: { ko: '꼼꼼하다', rom: 'kkomkkomhada', vi: 'Tỉ mỉ, cẩn thận', t: 'personality', ic: 'i:careful' },
  teoltteol: { ko: '털털하다', rom: 'teoltteolhada', vi: 'Xuề xoà, dễ tính, không câu nệ', t: 'personality', ic: 'i:easygoing' },
  sosim: { ko: '소심하다', rom: 'sosimhada', vi: 'Nhút nhát, rụt rè, hay lo', t: 'personality', ic: 'i:timid' },
  naeseong: { ko: '내성적', rom: 'naeseongjeok', vi: 'Hướng nội (내성적인 사람 = người hướng nội)', t: 'personality', ic: 'i:introvert' },
  oehyang: { ko: '외향적', rom: 'oehyangjeok', vi: 'Hướng ngoại (외향적인 사람 = người hướng ngoại)', t: 'personality', ic: 'i:extrovert' },
  gojip: { ko: '고집', rom: 'gojip', vi: 'Tính bướng, cố chấp (고집이 세다 = rất bướng)', t: 'personality', ic: 'i:stubborn' },
  soljik: { ko: '솔직하다', rom: 'soljikada', vi: 'Thẳng thắn, thật thà', t: 'personality', ic: 'i:honest' },
  seongsil: { ko: '성실하다', rom: 'seongsilhada', vi: 'Chăm chỉ, chu đáo, có trách nhiệm', t: 'personality', ic: 'i:earnest' },
  s_seonggyeok: { ko: '새로 온 아르바이트생은 성격이 밝고 꼼꼼해요.', rom: 'saero on areubaiteusaengeun seonggyeogi balkgo kkomkkomhaeyo.', vi: 'Bạn làm thêm mới đến tính tình vui vẻ và tỉ mỉ.', t: 'personality' },
  s_deonde: { ko: '어제 보니까 손님들한테 정말 친절하던데요.', rom: 'eoje bonikka sonnimdeulhante jeongmal chinjeolhadeondeyo.', vi: 'Hôm qua tôi thấy bạn ấy rất thân thiện với khách đấy.', t: 'personality' },
  s_deonde2: { ko: '어제 만나 보니까 좀 조용하던데요.', rom: 'eoje manna bonikka jom joyonghadeondeyo.', vi: 'Hôm qua gặp thì tôi thấy bạn ấy hơi trầm đấy.', t: 'personality' },
  s_cheok: { ko: '사실 그 친구는 소심해서 괜찮은 척할 때가 많아요.', rom: 'sasil geu chinguneun sosimhaeseo gwaenchaneun cheokal ttaega manayo.', vi: 'Thật ra bạn ấy nhút nhát nên hay giả vờ là mình ổn.', t: 'personality' },
  s_cheok2: { ko: '저도 처음에는 한국어를 아는 척했어요.', rom: 'jeodo cheoeumeneun hangugeoreul aneun cheokaesseoyo.', vi: 'Lúc đầu tôi cũng giả vờ là mình biết tiếng Hàn.', t: 'personality' },
  s_soljik: { ko: '솔직하게 말해 주는 친구가 진짜 친구예요.', rom: 'soljikage malhae juneun chinguga jinjja chinguyeyo.', vi: 'Người bạn nói thẳng với mình mới là bạn thật.', t: 'personality' },

  // ── Hiểu lầm và làm lành ──
  datu: { ko: '다투다', rom: 'datuda', vi: 'Cãi nhau, tranh cãi', t: 'reconcile', ic: 'i:quarrel' },
  saiga: { ko: '사이', rom: 'sai', vi: 'Mối quan hệ giữa hai người (사이가 좋다 = thân nhau, hợp nhau)', t: 'reconcile', ic: 'i:relation' },
  seoun: { ko: '서운하다', rom: 'seounhada', vi: 'Tủi thân, buồn lòng (vì người thân làm mình thất vọng)', t: 'reconcile', ic: 'i:heartache' },
  gamjeong: { ko: '감정', rom: 'gamjeong', vi: 'Cảm xúc, tình cảm', t: 'reconcile', ic: 'i:emotion' },
  ohae: { ko: '오해', rom: 'ohae', vi: 'Sự hiểu lầm (오해해요; 오해를 풀다 = giải toả hiểu lầm)', t: 'reconcile', ic: 'i:misunderstand' },
  jajonsim: { ko: '자존심', rom: 'jajonsim', vi: 'Lòng tự trọng, sĩ diện', t: 'reconcile', ic: 'i:pride' },
  jinsim: { ko: '진심', rom: 'jinsim', vi: 'Lòng thành, thật lòng (진심으로 = một cách thật lòng)', t: 'reconcile', ic: 'i:sincere' },
  yongseo: { ko: '용서', rom: 'yongseo', vi: 'Sự tha thứ (용서해요)', t: 'reconcile', ic: 'i:forgive' },
  hwahae: { ko: '화해', rom: 'hwahae', vi: 'Sự làm lành, hoà giải (화해해요)', t: 'reconcile', ic: 'i:makeup' },
  s_datu: { ko: '어제 제일 친한 친구 소라랑 크게 다퉜어요.', rom: 'eoje jeil chinhan chingu sorarang keuge datwosseoyo.', vi: 'Hôm qua tôi cãi nhau to với Sora, bạn thân nhất của tôi.', t: 'reconcile' },
  s_gomalda: { ko: '소라 생일을 깜빡 잊어버리고 말았어요.', rom: 'sora saengireul kkamppak ijeobeorigo marasseoyo.', vi: 'Tôi lỡ quên mất sinh nhật của Sora.', t: 'reconcile' },
  s_gomalda2: { ko: '그래서 저도 모르게 화를 내고 말았어요.', rom: 'geuraeseo jeodo moreuge hwareul naego marasseoyo.', vi: 'Thế là tôi lỡ nổi giận lúc nào không hay.', t: 'reconcile' },
  s_neundedo: { ko: '여러 번 전화했는데도 소라가 안 받아요.', rom: 'yeoreo beon jeonhwahaenneundedo soraga an badayo.', vi: 'Tôi đã gọi nhiều lần mà Sora vẫn không nghe máy.', t: 'reconcile' },
  s_neundedo2: { ko: '미안하다고 했는데도 화가 안 풀렸나 봐요.', rom: 'mianhadago haenneundedo hwaga an pullyeonna bwayo.', vi: 'Bạn đã xin lỗi rồi mà chắc Sora vẫn chưa nguôi giận.', t: 'reconcile' },
  s_jinsim: { ko: '진심으로 사과하면 소라도 용서해 줄 거예요.', rom: 'jinsimeuro sagwahamyeon sorado yongseohae jul geoyeyo.', vi: 'Nếu bạn xin lỗi thật lòng thì Sora cũng sẽ tha thứ cho bạn.', t: 'reconcile' },

  // ── Đám cưới ──
  sinbu: { ko: '신부', rom: 'sinbu', vi: 'Cô dâu (예비 신부 = cô dâu sắp cưới)', t: 'wedding', ic: 'i:bride' },
  sillang: { ko: '신랑', rom: 'sillang', vi: 'Chú rể', t: 'wedding', ic: 'i:groom' },
  yesikjang: { ko: '예식장', rom: 'yesikjang', vi: 'Nơi tổ chức lễ cưới, nhà hàng tiệc cưới', t: 'wedding', ic: 'i:weddinghall' },
  cheongcheop: { ko: '청첩장', rom: 'cheongcheopjang', vi: 'Thiệp mời cưới', t: 'wedding', ic: 'i:invitation' },
  hagaek: { ko: '하객', rom: 'hagaek', vi: 'Khách dự đám cưới', t: 'wedding', ic: 'i:guests' },
  chugeugeum: { ko: '축의금', rom: 'chuguigeum', vi: 'Tiền mừng cưới (bỏ trong phong bì)', t: 'wedding', ic: 'i:giftmoney' },
  buke: { ko: '부케', rom: 'buke', vi: 'Bó hoa cưới của cô dâu', t: 'wedding', ic: 'i:bouquet' },
  pyebaek: { ko: '폐백', rom: 'pyebaek', vi: 'Lễ pyebaek: cô dâu chú rể mặc hanbok lạy chào bố mẹ, họ hàng sau lễ cưới', t: 'wedding', ic: 'i:pyebaek' },
  sinhon: { ko: '신혼여행', rom: 'sinhonyeohaeng', vi: 'Tuần trăng mật (đi du lịch sau khi cưới)', t: 'wedding', ic: 'i:honeymoon' },
  s_yesik: { ko: '내일 이 마을 정원에서 작은 결혼식을 해요.', rom: 'naeil i maeul jeongwoneseo jageun gyeolhonsigeul haeyo.', vi: 'Ngày mai tôi làm một đám cưới nhỏ ở khu vườn của làng này.', t: 'wedding' },
  s_gyeom: { ko: '바다도 볼 겸 사진도 찍을 겸 여기서 하기로 했어요.', rom: 'badado bol gyeom sajindo jjigeul gyeom yeogiseo hagiro haesseoyo.', vi: 'Vừa để ngắm biển vừa để chụp ảnh, nên chúng tôi quyết định làm ở đây.', t: 'wedding' },
  s_gyeom2: { ko: '저도 축하해 줄 겸 구경도 할 겸 꼭 올게요.', rom: 'jeodo chukahae jul gyeom gugyeongdo hal gyeom kkok olgeyo.', vi: 'Tôi nhất định sẽ đến, vừa để chúc mừng vừa để xem lễ cưới.', t: 'wedding' },
  s_eoyaji: { ko: '그럼요, 당연히 가야지요!', rom: 'geureomyo, dangyeonhi gayajiyo!', vi: 'Tất nhiên rồi, phải đến chứ!', t: 'wedding' },
  s_eoyaji2: { ko: '신랑이 긴장했나 봐요. 결혼식 전에 잠을 푹 자야지요.', rom: 'sillangi ginjanghaenna bwayo. gyeolhonsik jeone jameul puk jayajiyo.', vi: 'Chú rể hình như căng thẳng rồi. Trước lễ cưới phải ngủ thật ngon chứ.', t: 'wedding' },
  s_chugeugeum: { ko: '한국에서는 결혼식에 갈 때 보통 축의금을 봉투에 넣어 가요.', rom: 'hangugeseoneun gyeolhonsige gal ttae botong chuguigeumeul bongtue neoeo gayo.', vi: 'Ở Hàn Quốc, khi đi đám cưới người ta thường bỏ tiền mừng vào phong bì mang theo.', t: 'wedding' },

  // ── Khám phá Gamcheon ──
  v_gamcheon: { ko: '감천문화마을', rom: 'gamcheon munhwa maeul', vi: 'Làng văn hoá Gamcheon ở Busan: nhà nhiều màu xếp tầng trên sườn đồi nhìn ra biển', t: 'gamcheonvil' },
  v_wangja: { ko: '어린 왕자와 사막여우', rom: 'eorin wangjawa samangnyeou', vi: 'Tượng Hoàng tử bé và cáo sa mạc ngồi ngắm làng (어린 왕자 = Hoàng tử bé)', t: 'gamcheonvil' },
  v_jeonmangdae: { ko: '하늘마루 전망대', rom: 'haneulmaru jeonmangdae', vi: 'Đài ngắm cảnh Haneulmaru ở chỗ cao nhất của làng', t: 'gamcheonvil' },
  v_saekjip: { ko: '알록달록한 집', rom: 'allokdallokan jip', vi: 'Những ngôi nhà sặc sỡ nhiều màu (알록달록하다 = sặc sỡ)', t: 'gamcheonvil' },
  v_miro: { ko: '미로 골목', rom: 'miro golmok', vi: 'Con hẻm như mê cung (미로 = mê cung; 골목 = hẻm)', t: 'gamcheonvil' },
  v_mulgogi: { ko: '물고기 길 안내', rom: 'mulgogi gil annae', vi: 'Biển chỉ đường hình con cá: đi theo hướng con cá thì không bị lạc', t: 'gamcheonvil' },
  v_uchetong: { ko: '느린 우체통', rom: 'neurin uchetong', vi: 'Hòm thư chậm: thư bỏ vào đây 1 năm sau mới tới tay người nhận', t: 'gamcheonvil' },
  v_gamcheonhang: { ko: '감천항', rom: 'gamcheonhang', vi: 'Cảng Gamcheon nhìn từ trên làng (항 = cảng)', t: 'gamcheonvil' },
  v_photozone: { ko: '포토존', rom: 'potojon', vi: 'Chỗ chụp ảnh đẹp (photo zone)', t: 'gamcheonvil' },
  v_gongbang: { ko: '공예 공방', rom: 'gongye gongbang', vi: 'Xưởng thủ công nhỏ (공방 = xưởng nhỏ; 공예 = thủ công mỹ nghệ)', t: 'gamcheonvil' },
  v_eomuk: { ko: '부산 어묵', rom: 'busan eomuk', vi: 'Chả cá Busan, món nổi tiếng của thành phố biển Busan', t: 'gamcheonvil' },
  v_hotteok: { ko: '씨앗호떡', rom: 'ssiat hotteok', vi: 'Bánh hotteok nhân hạt (씨앗 = hạt), món ăn vặt của Busan', t: 'gamcheonvil' },
  v_stamp: { ko: '스탬프 투어 지도', rom: 'seutaempeu tueo jido', vi: 'Bản đồ đóng dấu: đi quanh làng, đóng dấu ở từng điểm để nhận quà', t: 'gamcheonvil' },
  v_agigoyangi: { ko: '아기 고양이', rom: 'agi goyangi', vi: 'Mèo con (sống trong hẻm của làng)', t: 'gamcheonvil' }
});

Object.assign(TOPICS, {
  exhibit: {
    npc: 'painterkim',
    steps: [
      { s: 'npc', ko: '어서 오세요. 저는 감천마을에서 벽화를 그리는 화가 김다은이에요.', rom: 'eoseo oseyo. jeoneun gamcheonmaeureseo byeokhwareul geurineun hwaga gim daeunieyo.', vi: 'Chào mừng bạn. Tôi là Kim Daeun, hoạ sĩ vẽ tranh tường ở làng Gamcheon.' },
      { learn: ['byeokhwa', 'hwaga'] },
      { q: 'lp', w: 'byeokhwa' },
      { q: 'rp', w: 'hwaga' },
      { s: 'npc', w: 's_byeokhwa' },
      { r: [['정말요? 주민들도 같이 그렸어요?', 'jeongmallyo? jumindeuldo gachi geuryeosseoyo?', 'Thật ạ? Người dân cũng cùng vẽ sao?'], ['벽화를 먹어 봤어요.', 'byeokhwareul meogeo bwasseoyo.', 'Tôi đã thử ăn tranh tường.', 'Hãy tỏ ra ngạc nhiên và hỏi lại'], 'aniyo'], ok: [0], h: 'Ngạc nhiên hỏi lại: người dân cũng cùng vẽ sao' },
      { s: 'npc', ko: '네, 옛날에는 가난한 마을이었는데 벽화 덕분에 예술 마을이 됐어요.', rom: 'ne, yennareneun gananhan maeurieonneunde byeokhwa deokbune yesul maeuri dwaesseoyo.', vi: 'Vâng, ngày xưa đây là làng nghèo, nhưng nhờ tranh tường mà thành làng nghệ thuật.' },
      { learn: ['jakpum', 'jeonsihoe'] },
      { q: 'lp', w: 'jakpum' },
      { q: 'rp', w: 'jeonsihoe' },
      { s: 'npc', ko: '오늘은 작은 미술관에서 마을 화가들의 전시회가 열려요.', rom: 'oneureun jageun misulgwaneseo maeul hwagadeurui jeonsihoega yeollyeoyo.', vi: 'Hôm nay ở bảo tàng mỹ thuật nhỏ có triển lãm của các hoạ sĩ trong làng.' },
      { gram: 'g_mankeum' },
      { s: 'npc', w: 's_mankeum' },
      { r: ['s_mankeum2', ['하루 종일 볼 만큼 작품이 적네요.', 'haru jongil bol mankeum jakpumi jeongneyo.', 'Tác phẩm ít đến mức xem cả ngày được nhỉ.', 'Xem được cả ngày nghĩa là tác phẩm nhiều'], ['하루 종일 볼 만큼이 작품이 많네요.', 'haru jongil bol mankeumi jakpumi manneyo.', '(sai)', 'Không thêm 이 sau 만큼: 볼 만큼 작품이 많네요']], ok: [0], h: 'Khen: tác phẩm nhiều đến mức xem cả ngày được' },
      { learn: ['mulgam', 'but'] },
      { q: 'lp', w: 'mulgam' },
      { q: 'rp', w: 'but' },
      { s: 'npc', ko: '이 그림은 바다색 물감과 큰 붓으로 그렸어요.', rom: 'i geurimeun badasaek mulgamgwa keun buseuro geuryeosseoyo.', vi: 'Bức tranh này được vẽ bằng màu xanh biển và một cây cọ to.' },
      { gram: 'g_gineun' },
      { s: 'npc', w: 's_gineun' },
      { r: ['s_gineun2', ['조금 어렵기는 하지만 이 그림이 정말 싫어요.', 'jogeum eoryeopgineun hajiman i geurimi jeongmal sireoyo.', 'Hơi khó hiểu thì có, nhưng tôi rất ghét bức tranh này.', 'Hãy khen bức tranh: vế sau mới là ý chính'], 'aniyo'], ok: [0], h: 'Nói: hơi khó hiểu nhưng rất thích bức tranh' },
      { learn: ['gamsang', 'gwallamgaek'] },
      { q: 'lp', w: 'gamsang' },
      { q: 'rp', w: 'gwallamgaek' },
      { s: 'npc', w: 's_gamsang' },
      { learn: ['jogak'] },
      { q: 'lp', w: 'jogak' },
      { s: 'npc', ko: '저기 지붕 위의 새 조각도 마을 화가가 만들었어요.', rom: 'jeogi jibung wiui sae jogakdo maeul hwagaga mandeureosseoyo.', vi: 'Tượng chim trên mái nhà đằng kia cũng do hoạ sĩ trong làng làm.' },
      { r: [['어린 왕자 조각상 옆에서 사진을 찍어도 돼요?', 'eorin wangja jogaksang yeopeseo sajineul jjigeodo dwaeyo?', 'Tôi chụp ảnh cạnh tượng Hoàng tử bé được không ạ?'], ['조각을 마셔도 돼요?', 'jogageul masyeodo dwaeyo?', 'Tôi uống tác phẩm điêu khắc được không?', 'Hãy hỏi xin chụp ảnh cạnh tượng'], 'aniyo'], ok: [0], h: 'Hỏi có được chụp ảnh cạnh tượng Hoàng tử bé không' },
      { q: 'build', w: 's_mankeum', tiles: ['이', '벽화는', '눈을', '뗄', '수', '없을', '만큼', '아름다워요.'], extra: ['없는'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[감천 작은 미술관]\n· 관람 시간: 오전 10시 ~ 오후 5시\n· 입장료: 무료\n· 작품을 만지지 마세요.\n· 사진은 찍을 수 있지만 플래시는 안 됩니다.', ch: ['Được chụp ảnh nhưng không dùng đèn flash', 'Phải mua vé vào cửa', 'Được chạm vào tác phẩm', 'Mở cửa đến 9 giờ tối'], a: 0, vi: '사진은 찍을 수 있지만 플래시는 안 됩니다 = được chụp ảnh nhưng không được dùng flash; 무료 = miễn phí', pv: '[Bảo tàng mỹ thuật nhỏ Gamcheon] Giờ tham quan: 10 giờ sáng – 5 giờ chiều. Vé vào cửa: miễn phí. Xin đừng chạm vào tác phẩm. Được chụp ảnh nhưng không được dùng đèn flash.' },
      { q: 'mc', ins: 'Nghe: vì sao tranh tường được sơn lại?', audio: '이 마을 벽화는 1년에 한 번 새로 칠해요. 바닷바람 때문에 색이 빨리 바래기 때문이에요.', ch: ['Gió biển làm màu nhanh phai nên mỗi năm sơn lại một lần', 'Tranh tường không bao giờ được sơn lại', 'Khách tham quan làm bẩn tranh', 'Mỗi tháng sơn lại một lần'], a: 0, vi: '1년에 한 번 = mỗi năm một lần; 색이 바래다 = màu bị phai; 바닷바람 = gió biển', pv: 'Tranh tường ở làng này mỗi năm được sơn lại một lần. Vì gió biển làm màu nhanh phai.' },
      { q: 'type', w: 'hwaga' },
      { q: 'dict', w: 'byeokhwa' },
      { s: 'npc', ko: '다음에 오면 같이 벽화를 그려 봐요. 붓은 제가 빌려 줄게요.', rom: 'daeume omyeon gachi byeokhwareul geuryeo bwayo. buseun jega billyeo julgeyo.', vi: 'Lần sau bạn đến thì cùng vẽ tranh tường nhé. Cọ thì tôi cho mượn.' },
      { r: [['좋아요! 꼭 같이 그려 봐요.', 'joayo! kkok gachi geuryeo bwayo.', 'Hay quá! Nhất định cùng vẽ nhé.'], ['네, 붓이에요.', 'ne, busieyo.', 'Vâng, là cái cọ.', 'Hãy nhận lời rủ vẽ tranh'], 'aniyo'], ok: [0], h: 'Nhận lời cùng vẽ tranh tường' }
    ]
  },

  personality: {
    npc: 'cafehan',
    steps: [
      { s: 'npc', ko: '어서 오세요! 저는 계단 카페 사장 한지수예요. 여기서 보는 바다가 제일 예뻐요.', rom: 'eoseo oseyo! jeoneun gyedan kape sajang han jisuyeyo. yeogiseo boneun badaga jeil yeppeoyo.', vi: 'Chào mừng bạn! Tôi là Han Jisu, chủ quán cà phê trên bậc thang. Biển nhìn từ đây là đẹp nhất đấy.' },
      { learn: ['seonggyeok', 'kkomkkom'] },
      { q: 'lp', w: 'seonggyeok' },
      { q: 'rp', w: 'kkomkkom' },
      { s: 'npc', w: 's_seonggyeok' },
      { learn: ['teoltteol', 'sosim'] },
      { q: 'lp', w: 'teoltteol' },
      { q: 'rp', w: 'sosim' },
      { gram: 'g_deonde' },
      { s: 'npc', w: 's_deonde' },
      { s: 'npc', ko: '그 친구 이름은 민호예요. 어제 민호 만나 봤죠? 어땠어요?', rom: 'geu chingu ireumeun minhoyeyo. eoje minho manna bwatjyo? eottaesseoyo?', vi: 'Bạn ấy tên là Minho. Hôm qua bạn gặp Minho rồi nhỉ? Thấy thế nào?' },
      { r: ['s_deonde2', ['어제 만나 보니까 좀 조용한던데요.', 'eoje manna bonikka jom joyonghandeondeyo.', '(sai)', 'Bỏ 다 rồi thêm 던데요: 조용하다 → 조용하던데요, không thêm ㄴ'], ['내일 만나 보니까 좀 조용하던데요.', 'naeil manna bonikka jom joyonghadeondeyo.', 'Ngày mai gặp thì thấy bạn ấy hơi trầm đấy.', '-던데요 kể điều mình đã thấy, không đi với 내일']], ok: [0], h: 'Kể điều bạn đã thấy: hôm qua gặp thấy Minho hơi trầm' },
      { s: 'npc', ko: '맞아요. 민호는 좀 내성적이에요. 저는 외향적이라서 반대예요.', rom: 'majayo. minhoneun jom naeseongjeogieyo. jeoneun oehyangjeogiraseo bandaeyeyo.', vi: 'Đúng rồi. Minho hơi hướng nội. Tôi thì hướng ngoại nên ngược lại.' },
      { learn: ['naeseong', 'oehyang'] },
      { q: 'lp', w: 'naeseong' },
      { q: 'rp', w: 'oehyang' },
      { gram: 'g_cheok' },
      { s: 'npc', w: 's_cheok' },
      { r: ['s_cheok2', ['저도 처음에는 한국어를 알 척했어요.', 'jeodo cheoeumeneun hangugeoreul al cheokaesseoyo.', '(sai)', 'Động từ hiện tại: 알다 → 아는 척 (ㄹ rơi)'], ['저도 처음에는 한국어를 아는 척해서 했어요.', 'jeodo cheoeumeneun hangugeoreul aneun cheokaeseo haesseoyo.', '(sai)', 'Đúng dạng: 아는 척했어요']], ok: [0], h: 'Kể bạn lúc đầu cũng giả vờ biết tiếng Hàn' },
      { s: 'npc', ko: '하하, 그럴 수 있어요. 모르면 솔직하게 물어보는 게 좋아요.', rom: 'haha, geureol su isseoyo. moreumyeon soljikage mureoboneun ge joayo.', vi: 'Haha, chuyện đó bình thường mà. Không biết thì cứ thẳng thắn hỏi là tốt nhất.' },
      { learn: ['soljik', 'gojip'] },
      { q: 'lp', w: 'soljik' },
      { q: 'rp', w: 'gojip' },
      { s: 'npc', w: 's_soljik' },
      { s: 'npc', ko: '저는 고집이 좀 세요. 그래도 성실하다는 말은 자주 들어요.', rom: 'jeoneun gojibi jom seyo. geuraedo seongsilhadaneun mareun jaju deureoyo.', vi: 'Tôi hơi bướng. Nhưng tôi hay được khen là chăm chỉ.' },
      { learn: ['seongsil'] },
      { q: 'lp', w: 'seongsil' },
      { r: [['사장님은 성격이 털털하고 밝으신 것 같아요.', 'sajangnimeun seonggyeogi teoltteolhago balgeusin geot gatayo.', 'Chị chủ có vẻ tính xuề xoà và vui vẻ ạ.'], ['사장님은 고집을 마셔요.', 'sajangnimeun gojibeul masyeoyo.', 'Chị chủ uống tính bướng.', 'Hãy nói cảm nhận về tính cách chị chủ'], 'aniyo'], ok: [0], h: 'Nói cảm nhận: chị chủ xuề xoà và vui vẻ' },
      { q: 'build', w: 's_cheok', tiles: ['사실', '그', '친구는', '소심해서', '괜찮은', '척할', '때가', '많아요.'], extra: ['괜찮는'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[아르바이트생 구함]\n· 일하는 곳: 감천 계단 카페\n· 시간: 주말 오후 1시 ~ 6시\n· 이런 분을 찾아요: 꼼꼼하고 성실한 분\n· 커피를 만들어 본 적이 없어도 괜찮아요.', ch: ['Chưa từng pha cà phê cũng được', 'Phải làm cả ngày thường', 'Cần người hướng ngoại', 'Làm từ 6 giờ sáng'], a: 0, vi: '만들어 본 적이 없어도 괜찮아요 = chưa từng làm cũng không sao; 꼼꼼하고 성실한 분 = người tỉ mỉ và chăm chỉ', pv: '[Tuyển nhân viên làm thêm] Nơi làm: quán cà phê bậc thang Gamcheon. Thời gian: cuối tuần, 1 giờ – 6 giờ chiều. Tìm người tỉ mỉ và chăm chỉ. Chưa từng pha cà phê cũng không sao.' },
      { q: 'mc', ins: 'Nghe: người bạn là người thế nào?', audio: '제 친구는 처음 보면 차가워 보여요. 그런데 알고 보면 정이 많고 다른 사람 이야기를 잘 들어 줘요.', ch: ['Thoạt nhìn lạnh lùng nhưng thật ra giàu tình cảm, biết lắng nghe', 'Rất lạnh lùng và không nghe ai nói', 'Lúc nào cũng nói rất nhiều', 'Lúc đầu thân thiện nhưng sau thì lạnh lùng'], a: 0, vi: '차가워 보여요 = trông có vẻ lạnh lùng; 알고 보면 = hiểu rồi mới thấy; 정이 많다 = giàu tình cảm', pv: 'Bạn tôi lần đầu gặp trông có vẻ lạnh lùng. Nhưng hiểu rồi mới thấy bạn ấy giàu tình cảm và biết lắng nghe người khác.' },
      { q: 'type', w: 'seonggyeok' },
      { q: 'dict', w: 'gojip' },
      { s: 'npc', ko: '다음에 오면 민호한테 먼저 말 걸어 주세요. 좋아할 거예요.', rom: 'daeume omyeon minhohante meonjeo mal georeo juseyo. joahal geoyeyo.', vi: 'Lần sau đến, bạn bắt chuyện trước với Minho nhé. Chắc bạn ấy sẽ vui lắm.' },
      { r: [['네, 제가 먼저 인사할게요.', 'ne, jega meonjeo insahalgeyo.', 'Vâng, tôi sẽ chào trước.'], ['네, 민호는 성격이에요.', 'ne, minhoneun seonggyeogieyo.', 'Vâng, Minho là tính cách.', 'Hãy hứa sẽ chủ động chào Minho'], 'aniyo'], ok: [0], h: 'Hứa sẽ chủ động chào Minho' }
    ]
  },

  reconcile: {
    npc: 'yerinfr',
    steps: [
      { s: 'npc', ko: '안녕하세요… 저는 대학생 최예린이에요. 지금 기분이 좀 안 좋아요.', rom: 'annyeonghaseyo... jeoneun daehaksaeng choe yerinieyo. jigeum gibuni jom an joayo.', vi: 'Xin chào… Tôi là Choi Yerin, sinh viên. Bây giờ tâm trạng tôi không tốt lắm.' },
      { learn: ['datu', 'saiga'] },
      { q: 'lp', w: 'datu' },
      { q: 'rp', w: 'saiga' },
      { s: 'npc', w: 's_datu' },
      { r: [['왜요? 무슨 일이 있었어요?', 'waeyo? museun iri isseosseoyo?', 'Sao vậy? Có chuyện gì thế?'], ['잘됐네요!', 'jaldwaenneyo!', 'Tốt quá nhỉ!', 'Bạn ấy đang buồn; hãy hỏi chuyện gì đã xảy ra'], 'aniyo'], ok: [0], h: 'Hỏi chuyện gì đã xảy ra' },
      { gram: 'g_gomalda' },
      { s: 'npc', w: 's_gomalda' },
      { s: 'npc', ko: '소라가 서운하다고 했는데 저는 별일 아니라고 했어요.', rom: 'soraga seounhadago haenneunde jeoneun byeoril anirago haesseoyo.', vi: 'Sora nói là tủi thân, mà tôi lại bảo chuyện có gì to tát đâu.' },
      { learn: ['seoun', 'gamjeong'] },
      { q: 'lp', w: 'seoun' },
      { q: 'rp', w: 'gamjeong' },
      { s: 'npc', w: 's_gomalda2' },
      { learn: ['ohae'] },
      { q: 'lp', w: 'ohae' },
      { s: 'npc', ko: '소라는 제가 일부러 잊어버렸다고 오해했어요.', rom: 'soraneun jega ilbureo ijeobeoryeotdago ohaehaesseoyo.', vi: 'Sora hiểu lầm là tôi cố tình quên.' },
      { gram: 'g_neundedo' },
      { s: 'npc', w: 's_neundedo' },
      { r: ['s_neundedo2', ['미안하다고 했는데도 화가 다 풀렸나 봐요.', 'mianhadago haenneundedo hwaga da pullyeonna bwayo.', 'Bạn xin lỗi rồi mà chắc Sora đã hết giận.', '-는데도 nối hai việc trái ngược; Sora vẫn chưa nghe máy'], ['미안하다고 했는데도서 화가 안 풀렸나 봐요.', 'mianhadago haenneundedoseo hwaga an pullyeonna bwayo.', '(sai)', 'Không thêm 서 sau -는데도']], ok: [0], h: 'Đoán: xin lỗi rồi mà chắc Sora vẫn chưa nguôi giận' },
      { learn: ['jajonsim'] },
      { q: 'lp', w: 'jajonsim' },
      { s: 'npc', ko: '사실 자존심 때문에 직접 만나서 말하기가 어려워요.', rom: 'sasil jajonsim ttaemune jikjeop mannaseo malhagiga eoryeowoyo.', vi: 'Thật ra vì sĩ diện nên tôi khó mà gặp trực tiếp để nói.' },
      { learn: ['jinsim', 'yongseo'] },
      { q: 'lp', w: 'jinsim' },
      { q: 'rp', w: 'yongseo' },
      { r: ['s_jinsim', ['진심으로 사과하면 소라가 더 화낼 거예요.', 'jinsimeuro sagwahamyeon soraga deo hwanael geoyeyo.', 'Nếu xin lỗi thật lòng thì Sora sẽ giận hơn.', 'Hãy động viên Yerin'], 'aniyo'], ok: [0], h: 'Động viên: xin lỗi thật lòng thì Sora sẽ tha thứ' },
      { s: 'npc', ko: '고마워요. 저기 느린 우체통에 편지를 넣어 볼까요? 1년 후에 도착한대요.', rom: 'gomawoyo. jeogi neurin uchetonge pyeonjireul neoeo bolkkayo? illyeon hue dochakandaeyo.', vi: 'Cảm ơn bạn. Hay tôi bỏ thư vào hòm thư chậm đằng kia nhỉ? Nghe nói 1 năm sau thư mới tới.' },
      { learn: ['hwahae'] },
      { q: 'lp', w: 'hwahae' },
      { r: [['편지도 좋지만, 오늘 먼저 만나서 화해하세요!', 'pyeonjido jochiman, oneul meonjeo mannaseo hwahaehaseyo!', 'Thư cũng hay, nhưng hôm nay hãy gặp nhau làm lành trước đi!'], ['네, 1년 동안 다투세요.', 'ne, illyeon dongan datuseyo.', 'Vâng, hãy cãi nhau suốt 1 năm.', 'Hãy khuyên Yerin làm lành sớm'], 'aniyo'], ok: [0], h: 'Khuyên Yerin hôm nay gặp Sora làm lành' },
      { q: 'build', w: 's_neundedo', tiles: ['여러', '번', '전화했는데도', '소라가', '안', '받아요.'], extra: ['전화해서'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[느린 우체통]\n· 여기에 넣은 편지는 1년 후에 배달됩니다.\n· 엽서는 마을 안내소에서 살 수 있어요.\n· 주소를 정확하게 써 주세요.', ch: ['Thư bỏ vào đây 1 năm sau mới được giao', 'Thư được giao ngay hôm sau', 'Bưu thiếp bán ngay ở hòm thư', 'Không cần ghi địa chỉ'], a: 0, vi: '1년 후에 배달됩니다 = được giao sau 1 năm; 엽서 = bưu thiếp; 안내소 = trạm hướng dẫn', pv: '[Hòm thư chậm] Thư bỏ vào đây sẽ được giao sau 1 năm. Bưu thiếp mua ở trạm hướng dẫn của làng. Hãy ghi địa chỉ thật chính xác.' },
      { q: 'mc', ins: 'Nghe: chuyện kết thúc thế nào?', audio: '어제 동생이랑 싸웠는데 오늘 아침에 동생이 먼저 미안하다고 했어요. 그래서 같이 맛있는 걸 먹으면서 화해했어요.', ch: ['Em xin lỗi trước, rồi hai người vừa ăn vừa làm lành', 'Hai người vẫn còn giận nhau', 'Người nói xin lỗi trước', 'Hai người lại cãi nhau khi ăn'], a: 0, vi: '먼저 미안하다고 했어요 = đã xin lỗi trước; 화해했어요 = đã làm lành', pv: 'Hôm qua tôi cãi nhau với em, sáng nay em xin lỗi tôi trước. Thế là hai chị em vừa ăn đồ ngon vừa làm lành.' },
      { q: 'type', w: 'ohae' },
      { q: 'dict', w: 'hwahae' },
      { s: 'npc', ko: '지금 바로 소라한테 가 볼게요. 정말 고마워요!', rom: 'jigeum baro sorahante ga bolgeyo. jeongmal gomawoyo!', vi: 'Tôi sẽ đến gặp Sora ngay bây giờ. Thật sự cảm ơn bạn!' },
      { r: [['힘내세요! 잘될 거예요.', 'himnaeseyo! jaldoel geoyeyo.', 'Cố lên! Sẽ ổn thôi.'], ['네, 오해예요.', 'ne, ohaeyeyo.', 'Vâng, là hiểu lầm.', 'Hãy động viên Yerin'], 'aniyo'], ok: [0], h: 'Động viên Yerin' }
    ]
  },

  wedding: {
    npc: 'bridehana',
    steps: [
      { s: 'npc', ko: '안녕하세요! 저는 내일 결혼하는 예비 신부 서하나예요.', rom: 'annyeonghaseyo! jeoneun naeil gyeolhonhaneun yebi sinbu seo hanayeyo.', vi: 'Xin chào! Tôi là Seo Hana, cô dâu sắp cưới, ngày mai tôi làm đám cưới.' },
      { learn: ['sinbu', 'sillang'] },
      { q: 'lp', w: 'sinbu' },
      { q: 'rp', w: 'sillang' },
      { s: 'npc', w: 's_yesik' },
      { learn: ['yesikjang'] },
      { q: 'lp', w: 'yesikjang' },
      { r: [['예식장이 아니라 마을에서 해요? 멋지네요!', 'yesikjangi anira maeureseo haeyo? meotjineyo!', 'Không làm ở nhà hàng tiệc cưới mà làm ở làng ạ? Tuyệt quá!'], ['예식장을 먹어요?', 'yesikjangeul meogeoyo?', 'Ăn nhà hàng tiệc cưới à?', 'Hãy ngạc nhiên và khen'], 'aniyo'], ok: [0], h: 'Ngạc nhiên và khen đám cưới ở làng' },
      { gram: 'g_gyeom' },
      { s: 'npc', w: 's_gyeom' },
      { learn: ['cheongcheop', 'hagaek'] },
      { q: 'lp', w: 'cheongcheop' },
      { q: 'rp', w: 'hagaek' },
      { s: 'npc', ko: '여기 청첩장이에요. 하객이 많지 않으니까 내일 편하게 와요.', rom: 'yeogi cheongcheopjangieyo. hagaegi manchi aneunikka naeil pyeonhage wayo.', vi: 'Thiệp mời cưới đây. Khách không đông đâu nên mai cứ đến thoải mái nhé.' },
      { gram: 'g_eoyaji' },
      { r: ['s_eoyaji', ['그럼요, 당연히 갔어야지요!', 'geureomyo, dangyeonhi gasseoyajiyo!', 'Tất nhiên, lẽ ra phải đi rồi chứ!', '-았/었어야지요 là trách việc đã qua; ở đây nói việc sẽ làm: 가야지요'], ['그럼요, 당연히 가지요야!', 'geureomyo, dangyeonhi gajiyoya!', '(sai)', 'Đúng dạng: 가다 → 가야지요']], ok: [0], h: 'Nhận lời: tất nhiên phải đến chứ' },
      { r: ['s_gyeom2', ['저도 축하해 줄 겸에 구경도 할 겸에 꼭 올게요.', 'jeodo chukahae jul gyeome gugyeongdo hal gyeome kkok olgeyo.', '(sai)', 'Không thêm 에 sau 겸'], ['저도 축하해 주는 겸 구경도 하는 겸 꼭 올게요.', 'jeodo chukahae juneun gyeom gugyeongdo haneun gyeom kkok olgeyo.', '(sai)', '겸 đi với -(으)ㄹ: 줄 겸, 할 겸']], ok: [0], h: 'Hứa sẽ đến, vừa để chúc mừng vừa để xem' },
      { learn: ['chugeugeum'] },
      { q: 'lp', w: 'chugeugeum' },
      { s: 'npc', w: 's_chugeugeum' },
      { r: [['봉투에 이름도 써야 돼요?', 'bongtue ireumdo sseoya dwaeyo?', 'Có phải viết cả tên lên phong bì không ạ?'], ['축의금을 마셔요?', 'chuguigeumeul masyeoyo?', 'Uống tiền mừng cưới à?', 'Hãy hỏi cách bỏ tiền mừng'], 'aniyo'], ok: [0], h: 'Hỏi có phải viết tên lên phong bì không' },
      { s: 'npc', ko: '네, 봉투 뒤에 이름을 쓰면 돼요. 그리고 하얀 옷은 신부 색이니까 피하세요.', rom: 'ne, bongtu dwie ireumeul sseumyeon dwaeyo. geurigo hayan oseun sinbu saegiinikka pihaseyo.', vi: 'Vâng, viết tên ở mặt sau phong bì là được. Và màu trắng là màu của cô dâu nên bạn tránh mặc nhé.' },
      { learn: ['buke', 'pyebaek'] },
      { q: 'lp', w: 'buke' },
      { q: 'rp', w: 'pyebaek' },
      { s: 'npc', ko: '식이 끝나면 폐백도 하고, 마지막에 부케를 던질 거예요.', rom: 'sigi kkeunnamyeon pyebaekdo hago, majimage bukereul deonjil geoyeyo.', vi: 'Lễ xong thì làm cả lễ pyebaek, cuối cùng tôi sẽ tung bó hoa cưới.' },
      { s: 'npc', w: 's_eoyaji2' },
      { learn: ['sinhon'] },
      { q: 'lp', w: 'sinhon' },
      { s: 'npc', ko: '신혼여행은 베트남 다낭으로 가요!', rom: 'sinhonyeohaengeun beteunam danangeuro gayo!', vi: 'Tuần trăng mật chúng tôi đi Đà Nẵng, Việt Nam!' },
      { r: [['와, 제 고향이 베트남이에요! 맛있는 식당을 알려 드릴게요.', 'wa, je gohyangi beteunamieyo! masinneun sikdangeul allyeo deurilgeyo.', 'Ôi, quê tôi ở Việt Nam đấy! Tôi sẽ chỉ chị mấy quán ăn ngon.'], ['와, 신혼여행이 맛있어요.', 'wa, sinhonyeohaengi masisseoyo.', 'Ôi, tuần trăng mật ngon quá.', 'Hãy kể quê bạn ở Việt Nam và chỉ quán ăn ngon'], 'aniyo'], ok: [0], h: 'Kể quê bạn ở Việt Nam, hứa chỉ quán ăn ngon' },
      { q: 'build', w: 's_gyeom', tiles: ['바다도', '볼', '겸', '사진도', '찍을', '겸', '여기서', '하기로', '했어요.'], extra: ['보는'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[결혼합니다]\n신랑 박준호 · 신부 서하나\n· 날짜: 5월 20일 토요일 낮 12시\n· 장소: 감천마을 하늘정원\n· 주차할 곳이 없으니 마을버스를 이용해 주세요.', ch: ['Không có chỗ đỗ xe nên hãy đi xe buýt làng', 'Lễ cưới vào chủ nhật', 'Lễ cưới tổ chức ở nhà hàng tiệc cưới', 'Lễ cưới lúc 12 giờ đêm'], a: 0, vi: '주차할 곳이 없으니 = vì không có chỗ đỗ xe; 낮 12시 = 12 giờ trưa', pv: '[Chúng tôi kết hôn] Chú rể Park Junho · Cô dâu Seo Hana. Ngày: thứ bảy 20/5, 12 giờ trưa. Địa điểm: Vườn Haneul, làng Gamcheon. Không có chỗ đỗ xe, xin hãy đi xe buýt làng.' },
      { q: 'mc', ins: 'Nghe: bây giờ ai chụp ảnh?', audio: '결혼식이 끝나고 신랑 신부가 가족들과 사진을 찍겠습니다. 친구분들은 잠시 후에 나와 주세요.', ch: ['Cô dâu chú rể chụp với gia đình, bạn bè lát nữa mới ra', 'Bạn bè chụp ảnh trước', 'Tất cả khách chụp cùng lúc', 'Không chụp ảnh'], a: 0, vi: '가족들과 사진을 찍겠습니다 = sẽ chụp ảnh với gia đình; 잠시 후에 나와 주세요 = lát nữa xin hãy ra', pv: 'Lễ cưới đã xong, cô dâu chú rể sẽ chụp ảnh với gia đình. Các bạn bè xin lát nữa hãy ra.' },
      { q: 'type', w: 'sinbu' },
      { q: 'dict', w: 'cheongcheop' },
      { s: 'npc', ko: '내일 꼭 와요! 맛있는 잔치국수도 준비했어요.', rom: 'naeil kkok wayo! masinneun janchiguksudo junbihaesseoyo.', vi: 'Mai nhớ đến nhé! Tôi chuẩn bị cả mì tiệc cưới (잔치국수) ngon lắm.' },
      { r: [['결혼 정말 축하드려요! 행복하세요!', 'gyeolhon jeongmal chukadeuryeoyo! haengbokaseyo!', 'Chúc mừng đám cưới của chị! Chúc chị hạnh phúc!'], ['네, 폐백이에요.', 'ne, pyebaegieyo.', 'Vâng, là lễ pyebaek.', 'Hãy chúc mừng cô dâu'], 'aniyo'], ok: [0], h: 'Chúc mừng cô dâu' }
    ]
  }
});

Object.assign(GRAMMAR, {
  g_mankeum: {
    r: 'gamcheon', title: '-(으)ㄹ 만큼', mean: 'đến mức …, đủ để …',
    rows: [['이 벽화는 눈을 뗄 수 없을 만큼 아름다워요', 'i byeokhwaneun nuneul ttel su eopseul mankeum areumdawoyo', 'Bức tranh tường này đẹp đến mức không rời mắt được'], ['하루 종일 볼 만큼 작품이 많네요', 'haru jongil bol mankeum jakpumi manneyo', 'Tác phẩm nhiều đến mức xem cả ngày được'], ['배가 터질 만큼 많이 먹었어요', 'baega teojil mankeum mani meogeosseoyo', 'Tôi ăn nhiều đến mức muốn vỡ bụng'], ['모두가 먹을 만큼 음식을 준비했어요', 'moduga meogeul mankeum eumsigeul junbihaesseoyo', 'Tôi đã chuẩn bị đủ đồ ăn cho mọi người'], ['노력한 만큼 결과가 좋을 거예요', 'noryeokan mankeum gyeolgwaga joeul geoyeyo', 'Cố gắng bao nhiêu thì kết quả sẽ tốt bấy nhiêu']],
    text: 'Không có phụ âm cuối hoặc có ㄹ cuối: -ㄹ 만큼 (보다 → 볼 만큼, 터지다 → 터질 만큼); có phụ âm cuối khác: -을 만큼 (먹다 → 먹을 만큼, 없다 → 없을 만큼). Nói mức độ “đến mức …” hoặc lượng “đủ để …”. Việc đã làm: -(으)ㄴ 만큼 (노력한 만큼 = cố bao nhiêu thì … bấy nhiêu). Sau danh từ: N만큼 = bằng N (형만큼 키가 커요 = cao bằng anh).',
    drill: [
      { ins: 'Chọn từ đúng', ko: '어제는 눈을 못 뜰 (  ) 바람이 세게 불었어요.', ch: ['만큼', '텐데', '척', '겸'], a: 0, vi: 'Mức độ: đến mức không mở mắt được → -(으)ㄹ 만큼', pv: 'Hôm qua gió thổi mạnh (  ) không mở mắt được.', chv: ['đến mức', 'chắc là', 'giả vờ', 'vừa để'] },
      { ins: '“Tôi đã mua đủ bánh cho cả lớp ăn” nói thế nào?', ch: ['반 친구들이 다 먹을 만큼 빵을 샀어요.', '반 친구들이 다 먹는 만큼에 빵을 샀어요.', '반 친구들이 다 먹을 만큼이 빵을 샀어요.', '반 친구들이 다 먹을 겸 빵을 샀어요.'], a: 0, vi: 'Đủ để … → -(으)ㄹ 만큼', chv: ['Tôi đã mua đủ bánh cho cả lớp ăn.', 'sai', 'sai: không thêm 이', 'sai nghĩa: -(으)ㄹ 겸 là “vừa để”'] }
    ]
  },
  g_gineun: {
    r: 'gamcheon', title: '-기는 하지만', mean: '… thì … thật, nhưng …',
    rows: [['조금 힘들기는 하지만 벽화를 그리는 일이 정말 즐거워요', 'jogeum himdeulgineun hajiman byeokhwareul geurineun iri jeongmal jeulgeowoyo', 'Vất vả thì có hơi vất vả, nhưng vẽ tranh tường rất vui'], ['조금 어렵기는 하지만 이 그림이 정말 마음에 들어요', 'jogeum eoryeopgineun hajiman i geurimi jeongmal maeume deureoyo', 'Hơi khó hiểu thì có, nhưng tôi rất thích bức tranh này'], ['비싸기는 하지만 맛있어요', 'bissagineun hajiman masisseoyo', 'Đắt thì đắt thật, nhưng ngon'], ['한국 드라마를 보기는 보지만 자주는 안 봐요', 'hanguk deuramareul bogineun bojiman jajuneun an bwayo', 'Phim Hàn thì tôi có xem, nhưng không xem thường xuyên'], ['길이 멀기는 멀지만 경치가 좋아요', 'giri meolgineun meoljiman gyeongchiga joayo', 'Đường thì xa thật, nhưng cảnh đẹp']],
    text: 'Bỏ 다 rồi thêm 기는 하지만, không cần nhìn phụ âm cuối: 힘들다 → 힘들기는 하지만, 비싸다 → 비싸기는 하지만. Có thể lặp lại chính từ đó: 멀기는 멀지만, 보기는 보지만. Người nói công nhận vế 1, nhưng vế 2 mới là ý chính, thường ngược lại hoặc nói giảm đi. Quá khứ: -기는 했지만, hoặc lặp từ: 가기는 갔지만.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '이 옷은 (  ) 하지만 너무 커요.', ch: ['예쁘기는', '예뻐서', '예쁘면', '예쁠 만큼'], a: 0, vi: 'Công nhận vế 1 rồi nói vế 2 → 예쁘기는 하지만', pv: 'Chiếc áo này (  ) nhưng to quá.', chv: ['đẹp thì đẹp', 'đẹp nên', 'nếu đẹp', 'đẹp đến mức'] },
      { ins: '“Đi thì tôi có đi, nhưng không gặp được bạn” nói thế nào?', ch: ['가기는 갔지만 친구를 못 만났어요.', '가기는 가지만 친구를 못 만났어요요.', '가는 척했지만 친구를 못 만났어요.', '가기는 했는데도서 친구를 못 만났어요.'], a: 0, vi: 'Quá khứ, lặp từ: 가기는 갔지만', chv: ['Đi thì tôi có đi, nhưng không gặp được bạn.', 'sai', 'Tôi giả vờ đi nhưng không gặp bạn (sai nghĩa)', 'sai'] }
    ]
  },
  g_deonde: {
    r: 'gamcheon', title: '-던데요', mean: '(tôi thấy) … đấy, … cơ mà (kể điều chính mình đã thấy)',
    rows: [['어제 보니까 손님들한테 정말 친절하던데요', 'eoje bonikka sonnimdeulhante jeongmal chinjeolhadeondeyo', 'Hôm qua tôi thấy bạn ấy rất thân thiện với khách đấy'], ['어제 만나 보니까 좀 조용하던데요', 'eoje manna bonikka jom joyonghadeondeyo', 'Hôm qua gặp thì tôi thấy bạn ấy hơi trầm đấy'], ['그 식당 음식이 생각보다 맛있던데요', 'geu sikdang eumsigi saenggakboda masitdeondeyo', 'Đồ ăn quán đó ngon hơn tôi nghĩ đấy'], ['아까 보니까 밖에 비가 오던데요', 'akka bonikka bakke biga odeondeyo', 'Lúc nãy tôi thấy ngoài trời đang mưa đấy'], ['민수 씨 동생이 고등학생이던데요', 'minsu ssi dongsaengi godeunghaksaengideondeyo', 'Tôi thấy em của Minsu là học sinh cấp ba đấy']],
    text: 'Bỏ 다 rồi thêm 던데요, không cần nhìn phụ âm cuối: 친절하다 → 친절하던데요, 맛있다 → 맛있던데요, 오다 → 오던데요. Danh từ: N(이)던데요. Người nói kể lại điều chính mình đã thấy, nghe hay cảm nhận trước đây, hay dùng để trả lời, hoặc nói khác ý người kia một cách nhẹ nhàng. Gần nghĩa -더라고요 đã học, nhưng -던데요 nghe như còn để ngỏ, chờ người kia đáp lại. Không dùng để kể hành động của chính mình.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '가: 그 영화 재미없대요.\n나: 그래요? 저는 재미(  ).', ch: ['있던데요', '있을 텐데', '있는 척', '있을 겸'], a: 0, vi: 'Kể điều mình đã trải qua, nói khác ý người kia → 재미있던데요', pv: 'A: Nghe nói phim đó chán.  B: Vậy à? Tôi thấy (  ) đấy.', chv: ['hay', 'chắc sẽ hay', 'giả vờ hay', 'vừa để hay'] },
      { ins: '“Lúc nãy tôi thấy Minsu ở thư viện đấy” nói thế nào?', ch: ['아까 민수 씨가 도서관에 있던데요.', '아까 민수 씨가 도서관에 있을 던데요.', '아까 민수 씨가 도서관에 있는 던데요.', '아까 민수 씨가 도서관에 있던데요서.'], a: 0, vi: '있다 → 있던데요', chv: ['Lúc nãy tôi thấy Minsu ở thư viện đấy.', 'sai', 'sai', 'sai'] }
    ]
  },
  g_cheok: {
    r: 'gamcheon', title: '-(으)ㄴ/는 척하다', mean: 'giả vờ …, làm như …',
    rows: [['그 친구는 괜찮은 척할 때가 많아요', 'geu chinguneun gwaenchaneun cheokal ttaega manayo', 'Bạn ấy hay giả vờ là mình ổn'], ['저도 처음에는 한국어를 아는 척했어요', 'jeodo cheoeumeneun hangugeoreul aneun cheokaesseoyo', 'Lúc đầu tôi cũng giả vờ là biết tiếng Hàn'], ['동생이 자는 척했어요', 'dongsaengi janeun cheokaesseoyo', 'Em tôi giả vờ ngủ'], ['친구가 바쁜 척해서 서운했어요', 'chinguga bappeun cheokaeseo seounhaesseoyo', 'Bạn giả vờ bận nên tôi tủi thân'], ['못 들은 척하지 마세요', 'mot deureun cheokaji maseyo', 'Đừng giả vờ như không nghe thấy']],
    text: 'Động từ, việc đang diễn ra: -는 척하다 (알다 → 아는 척, ㄹ rơi; 자다 → 자는 척). Động từ, việc đã xảy ra: -(으)ㄴ 척하다 (듣다 → 들은 척, 보다 → 본 척). Tính từ: không có phụ âm cuối -ㄴ 척 (바쁘다 → 바쁜 척), có phụ âm cuối -은 척 (괜찮다 → 괜찮은 척). Danh từ: N인 척하다. Làm ra vẻ như thế dù sự thật không phải vậy.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '숙제를 안 했는데 선생님 앞에서 (  ) 척했어요.', ch: ['한', '하는', '할', '하던데'], a: 0, vi: 'Giả vờ đã làm xong → 한 척', pv: 'Tôi chưa làm bài tập mà trước mặt thầy lại giả vờ (  ).', chv: ['đã làm', 'đang làm', 'sẽ làm', 'sai'] },
      { ins: '“Đừng giả vờ không biết” nói thế nào?', ch: ['모르는 척하지 마세요.', '모를 척하지 마세요.', '모르는 척에 마세요.', '몰라서 척하지 마세요.'], a: 0, vi: '모르다 (động từ, hiện tại) → 모르는 척', chv: ['Đừng giả vờ không biết.', 'sai', 'sai', 'sai'] }
    ]
  },
  g_neundedo: {
    r: 'gamcheon', title: '-(으)ㄴ/는데도', mean: 'mặc dù … mà vẫn …, … rồi mà vẫn …',
    rows: [['여러 번 전화했는데도 소라가 안 받아요', 'yeoreo beon jeonhwahaenneundedo soraga an badayo', 'Tôi gọi nhiều lần mà Sora vẫn không nghe máy'], ['미안하다고 했는데도 화가 안 풀렸나 봐요', 'mianhadago haenneundedo hwaga an pullyeonna bwayo', 'Xin lỗi rồi mà chắc vẫn chưa nguôi giận'], ['약을 먹었는데도 열이 안 내려요', 'yageul meogeonneundedo yeori an naeryeoyo', 'Uống thuốc rồi mà vẫn chưa hạ sốt'], ['비가 오는데도 사람이 많아요', 'biga oneundedo sarami manayo', 'Trời mưa mà vẫn đông người'], ['이 가방은 싼데도 튼튼해요', 'i gabangeun ssandedo teunteunhaeyo', 'Cái túi này rẻ mà vẫn bền']],
    text: 'Động từ và 있다/없다: -는데도 (오다 → 오는데도); việc đã xảy ra: -았/었는데도 (전화했는데도). Tính từ: không có phụ âm cuối -ㄴ데도 (싸다 → 싼데도), có phụ âm cuối -은데도 (작다 → 작은데도). Danh từ: N인데도. Vế 2 là kết quả trái với điều người ta mong ở vế 1. Mạnh hơn -지만, gần nghĩa -아/어도.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '열심히 (  ) 시험에 떨어졌어요.', ch: ['공부했는데도', '공부할 겸', '공부하는 척', '공부했던데요'], a: 0, vi: 'Trái với mong đợi → 공부했는데도', pv: 'Tôi (  ) mà vẫn thi trượt.', chv: ['đã học chăm rồi', 'vừa để học', 'giả vờ học', 'thấy đã học'] },
      { ins: '“Đã 12 giờ đêm mà em tôi vẫn chưa ngủ” nói thế nào?', ch: ['밤 12시인데도 동생이 아직 안 자요.', '밤 12시는데도 동생이 아직 안 자요.', '밤 12시인데도서 동생이 아직 안 자요.', '밤 12시일 만큼 동생이 아직 안 자요.'], a: 0, vi: 'Danh từ → N인데도', chv: ['Đã 12 giờ đêm mà em tôi vẫn chưa ngủ.', 'sai', 'sai', 'sai'] }
    ]
  },
  g_gomalda: {
    r: 'gamcheon', title: '-고 말았어요', mean: 'lỡ … mất rồi, rốt cuộc đã … (điều không mong muốn)',
    rows: [['소라 생일을 깜빡 잊어버리고 말았어요', 'sora saengireul kkamppak ijeobeorigo marasseoyo', 'Tôi lỡ quên mất sinh nhật của Sora'], ['그래서 저도 모르게 화를 내고 말았어요', 'geuraeseo jeodo moreuge hwareul naego marasseoyo', 'Thế là tôi lỡ nổi giận lúc nào không hay'], ['늦게 일어나서 버스를 놓치고 말았어요', 'neutge ireonaseo beoseureul nochigo marasseoyo', 'Dậy muộn nên tôi lỡ mất chuyến xe buýt'], ['다이어트 중인데 케이크를 다 먹고 말았어요', 'daieoteu junginde keikeureul da meokgo marasseoyo', 'Đang ăn kiêng mà tôi lỡ ăn hết cái bánh kem mất rồi'], ['결국 그 영화를 보고 울고 말았어요', 'gyeolguk geu yeonghwareul bogo ulgo marasseoyo', 'Rốt cuộc xem phim đó tôi đã bật khóc']],
    text: 'Bỏ 다 rồi thêm 고 말았어요, không cần nhìn phụ âm cuối: 잊어버리다 → 잊어버리고 말았어요, 놓치다 → 놓치고 말았어요. Chỉ dùng với động từ. Nói việc đã xảy ra ngoài ý muốn, đáng tiếc, hoặc rốt cuộc vẫn xảy ra dù đã cố tránh. Hay đi với 결국 (rốt cuộc), 깜빡 (lỡ quên), 저도 모르게 (lúc nào không hay). Gần nghĩa -아/어 버렸어요.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '조심했는데도 컵을 (  ) 말았어요.', ch: ['깨뜨리고', '깨뜨려서', '깨뜨릴', '깨뜨리는'], a: 0, vi: 'Lỡ làm vỡ → 깨뜨리고 말았어요', pv: 'Cẩn thận rồi mà tôi vẫn lỡ (  ) cái cốc mất.', chv: ['làm vỡ', 'làm vỡ nên', 'sẽ làm vỡ', 'đang làm vỡ'] },
      { ins: 'Câu nào dùng đúng?', ch: ['결국 약속 시간에 늦고 말았어요.', '내일 약속 시간에 늦고 말았어요.', '결국 날씨가 춥고 말았어요.', '오늘 친구를 만나고 말았어요서.'], a: 0, vi: 'Việc đáng tiếc đã xảy ra, chỉ đi với động từ', chv: ['Rốt cuộc tôi đã đến muộn giờ hẹn.', 'sai: 내일 là tương lai', 'sai: không dùng với tính từ', 'sai'] }
    ]
  },
  g_gyeom: {
    r: 'gamcheon', title: '-(으)ㄹ 겸', mean: 'vừa để … (vừa để …), nhân tiện …',
    rows: [['바다도 볼 겸 사진도 찍을 겸 여기서 하기로 했어요', 'badado bol gyeom sajindo jjigeul gyeom yeogiseo hagiro haesseoyo', 'Vừa để ngắm biển vừa để chụp ảnh, nên chúng tôi quyết định làm ở đây'], ['저도 축하해 줄 겸 구경도 할 겸 꼭 올게요', 'jeodo chukahae jul gyeom gugyeongdo hal gyeom kkok olgeyo', 'Tôi sẽ đến, vừa để chúc mừng vừa để xem'], ['운동도 할 겸 걸어서 회사에 가요', 'undongdo hal gyeom georeoseo hoesae gayo', 'Tôi đi bộ đến công ty, nhân tiện tập thể dục'], ['친구도 만날 겸 쇼핑도 할 겸 시내에 갔어요', 'chingudo mannal gyeom syopingdo hal gyeom sinaee gasseoyo', 'Tôi ra phố vừa để gặp bạn vừa để mua sắm'], ['기분 전환도 할 겸 머리를 잘랐어요', 'gibun jeonhwando hal gyeom meorireul jallasseoyo', 'Tôi cắt tóc, nhân tiện đổi tâm trạng']],
    text: 'Không có phụ âm cuối hoặc có ㄹ cuối: -ㄹ 겸 (보다 → 볼 겸, 만나다 → 만날 겸); có phụ âm cuối khác: -을 겸 (찍다 → 찍을 겸). Nói một việc làm có hai mục đích trở lên: A도 -(으)ㄹ 겸 B도 -(으)ㄹ 겸. Với danh từ: N 겸 N (아침 겸 점심 = bữa sáng kiêm bữa trưa). Theo sau thường là động từ đi lại hay hành động: 가요, 와요, 했어요.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '한국어도 (  ) 겸 한국 친구를 사귀고 싶어요.', ch: ['연습할', '연습하는', '연습해서', '연습했던'], a: 0, vi: '연습하다 → 연습할 겸', pv: 'Tôi muốn kết bạn với người Hàn, nhân tiện (  ) tiếng Hàn.', chv: ['luyện tập', 'đang luyện', 'luyện nên', 'từng luyện'] },
      { ins: '“Tôi về quê, vừa để gặp bố mẹ vừa để nghỉ ngơi” nói thế nào?', ch: ['부모님도 뵐 겸 쉴 겸 고향에 가요.', '부모님도 뵈는 겸 쉬는 겸 고향에 가요.', '부모님도 뵐 겸에 쉴 겸에 고향에 가요.', '부모님도 뵐 만큼 쉴 만큼 고향에 가요.'], a: 0, vi: '뵈다 → 뵐 겸; 쉬다 → 쉴 겸', chv: ['Tôi về quê, vừa để gặp bố mẹ vừa để nghỉ.', 'sai: 겸 đi với -(으)ㄹ', 'sai: không thêm 에', 'sai nghĩa'] }
    ]
  },
  g_eoyaji: {
    r: 'gamcheon', title: '-아/어야지요', mean: 'phải … chứ, tất nhiên phải …; (mình) phải … thôi',
    rows: [['그럼요, 당연히 가야지요', 'geureomyo, dangyeonhi gayajiyo', 'Tất nhiên rồi, phải đến chứ'], ['결혼식 전에 잠을 푹 자야지요', 'gyeolhonsik jeone jameul puk jayajiyo', 'Trước lễ cưới phải ngủ thật ngon chứ'], ['많이 걸었으니까 좀 쉬어야지요', 'mani georeosseunikka jom swieoyajiyo', 'Đi bộ nhiều rồi nên phải nghỉ chút chứ'], ['내일 시험이 있으니까 오늘은 일찍 자야지', 'naeil siheomi isseunikka oneureun iljjik jayaji', 'Mai thi rồi nên hôm nay mình phải ngủ sớm thôi'], ['손님이 오시면 먼저 인사를 드려야지요', 'sonnimi osimyeon meonjeo insareul deuryeoyajiyo', 'Khách đến thì phải chào trước chứ']],
    text: 'Gốc có ㅏ, ㅗ: -아야지요 (가다 → 가야지요, 보다 → 봐야지요); gốc khác: -어야지요 (쉬다 → 쉬어야지요); 하다 → 해야지요. Nói việc tất nhiên phải làm, hoặc khuyên nhẹ người kia. Tự nói với mình (quyết tâm): -아/어야지, không có 요. Trách việc đã qua: -았/었어야지요 (lẽ ra phải … chứ). Văn nói thường rút gọn: -아/어야죠.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '가: 감기에 걸렸어요.\n나: 그럼 따뜻한 물을 많이 (  ).', ch: ['마셔야지요', '마실 겸', '마시는 척해요', '마시고 말았어요'], a: 0, vi: 'Khuyên điều đương nhiên → 마셔야지요', pv: 'A: Tôi bị cảm rồi.  B: Vậy thì phải (  ) nhiều nước ấm chứ.', chv: ['uống chứ', 'vừa để uống', 'giả vờ uống', 'lỡ uống mất'] },
      { ins: '“Mai thi rồi, hôm nay mình phải học thôi” (tự nói với mình) nói thế nào?', ch: ['내일 시험이니까 오늘은 공부해야지.', '내일 시험이니까 오늘은 공부했어야지요.', '내일 시험이니까 오늘은 공부할 겸.', '내일 시험이니까 오늘은 공부하야지.'], a: 0, vi: 'Tự nói với mình → -아/어야지 (không có 요)', chv: ['Mai thi nên hôm nay mình phải học thôi.', 'Lẽ ra phải học chứ (trách việc đã qua)', 'sai', 'sai: 하다 → 해야지'] }
    ]
  }
});

TESTS.gamcheon = [
  { sec: 'nghe', audio: '그 영화 어땠어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['생각보다 재미있던데요.', '내일 볼 거예요.', '영화관이 커요.', '두 시간이에요.'], a: 0, vi: 'Hỏi cảm nhận → kể điều mình đã trải qua: -던데요.', pv: 'Bộ phim đó thế nào?', chv: ['Hay hơn tôi nghĩ đấy.', 'Mai tôi sẽ xem.', 'Rạp phim to.', 'Dài hai tiếng.'] },
  { sec: 'nghe', audio: '왜 친구랑 다퉜어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['약속을 깜빡 잊어버리고 말았어요.', '친구가 두 명 있어요.', '어제 만났어요.', '카페에서요.'], a: 0, vi: 'Hỏi lý do → kể việc lỡ xảy ra: -고 말았어요.', pv: 'Sao bạn lại cãi nhau với bạn?', chv: ['Tôi lỡ quên mất cuộc hẹn.', 'Tôi có hai người bạn.', 'Hôm qua tôi đã gặp.', 'Ở quán cà phê.'] },
  { sec: 'nghe', audio: '부산에 왜 왔어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['친구도 만날 겸 바다도 볼 겸 왔어요.', '기차로 왔어요.', '세 시간 걸렸어요.', '어제 왔어요.'], a: 0, vi: 'Hỏi mục đích → -(으)ㄹ 겸 … -(으)ㄹ 겸.', pv: 'Sao bạn đến Busan?', chv: ['Tôi đến vừa để gặp bạn vừa để ngắm biển.', 'Tôi đến bằng tàu.', 'Mất ba tiếng.', 'Hôm qua tôi đến.'] },
  { sec: 'nghe', audio: '민호 씨는 성격이 어때요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['좀 내성적이지만 꼼꼼해요.', '키가 커요.', '회사원이에요.', '커피를 좋아해요.'], a: 0, vi: 'Hỏi tính cách → trả lời bằng từ chỉ tính cách.', pv: 'Tính cách anh Minho thế nào?', chv: ['Hơi hướng nội nhưng tỉ mỉ.', 'Anh ấy cao.', 'Là nhân viên văn phòng.', 'Anh ấy thích cà phê.'] },
  { sec: 'nghe', audio: '감천문화마을을 찾아 주신 여러분, 환영합니다. 마을 안에는 주민들이 살고 있으니 큰 소리로 이야기하지 마세요. 그리고 집 안을 들여다보지 마세요.', ins: 'Du khách được nhắc điều gì?', ch: ['Đừng nói to và đừng nhìn vào trong nhà dân', 'Không được chụp ảnh', 'Phải mua vé vào làng', 'Trong làng không có ai ở'], a: 0, vi: '주민들이 살고 있으니 = vì có người dân đang sống; 들여다보지 마세요 = đừng nhìn vào', pv: 'Chào mừng quý khách đến làng văn hoá Gamcheon. Trong làng có người dân đang sinh sống, xin đừng nói chuyện to. Và xin đừng nhìn vào trong nhà.' },
  { sec: 'nghe', audio: '친구가 계속 바쁜 척해서 서운했어요. 그런데 알고 보니 제 생일 파티를 몰래 준비하고 있었어요.', ins: 'Chuyện gì đã xảy ra?', ch: ['Bạn giả vờ bận vì đang bí mật chuẩn bị tiệc sinh nhật', 'Bạn thật sự rất bận', 'Bạn quên sinh nhật của người nói', 'Người nói giả vờ bận'], a: 0, vi: '바쁜 척해서 = vì giả vờ bận; 알고 보니 = hoá ra; 몰래 = lén, bí mật', pv: 'Bạn tôi cứ giả vờ bận nên tôi tủi thân. Nhưng hoá ra bạn đang bí mật chuẩn bị tiệc sinh nhật cho tôi.' },
  { sec: 'đọc', ko: '[스탬프 투어]\n· 지도는 마을 안내소에서 2,000원에 팔아요.\n· 스탬프를 8개 다 찍으면 엽서를 선물로 드려요.\n· 안내소는 오후 6시에 문을 닫아요.', ins: 'Câu nào đúng?', ch: ['Đóng đủ 8 con dấu thì được tặng bưu thiếp', 'Bản đồ phát miễn phí', 'Trạm hướng dẫn mở đến 9 giờ tối', 'Đóng 1 con dấu là được quà'], a: 0, vi: '8개 다 찍으면 = nếu đóng đủ cả 8 cái; 선물로 드려요 = tặng làm quà', pv: '[Tour đóng dấu] Bản đồ bán ở trạm hướng dẫn của làng, giá 2.000 won. Đóng đủ 8 con dấu sẽ được tặng bưu thiếp. Trạm hướng dẫn đóng cửa lúc 6 giờ chiều.' },
  { sec: 'đọc', ko: '가: 약은 먹었어요?\n나: 네, 약을 (    ) 열이 안 내려요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['먹었는데도', '먹을 겸', '먹는 척', '먹던데요'], a: 0, vi: 'Hai vế trái ngược → -았/었는데도.', pv: 'A: Bạn uống thuốc chưa?  B: Rồi, tôi (  ) mà vẫn chưa hạ sốt.', chv: ['đã uống rồi', 'vừa để uống', 'giả vờ uống', 'thấy uống'] },
  { sec: 'đọc', ko: '가: 다리가 너무 아파요.\n나: 많이 걸었으니까 좀 (    ).', ins: 'Chọn từ điền vào chỗ trống.', ch: ['쉬어야지요', '쉴 겸', '쉬는 척해요', '쉬고 말았어요'], a: 0, vi: 'Đồng ý điều đương nhiên → -아/어야지요.', pv: 'A: Chân tôi đau quá.  B: Đi bộ nhiều rồi nên phải (  ) chứ.', chv: ['nghỉ chứ', 'vừa để nghỉ', 'giả vờ nghỉ', 'lỡ nghỉ mất'] },
  { sec: 'đọc', ko: '감천문화마을은 원래 가난한 사람들이 모여 살던 마을이었다. 2009년부터 예술가와 주민들이 함께 벽에 그림을 그리고 빈집을 작은 미술관으로 바꾸었다. 지금은 일 년에 수많은 관광객이 찾는 부산의 유명한 관광지가 되었다.', ins: 'Câu nào đúng với đoạn văn?', ch: ['Nghệ sĩ và người dân cùng vẽ tranh, làng thành nơi du lịch nổi tiếng', 'Làng này xưa nay vẫn là làng giàu', 'Chỉ có nghệ sĩ vẽ tranh tường', 'Rất ít người đến thăm làng'], a: 0, vi: '예술가와 주민들이 함께 = nghệ sĩ và người dân cùng nhau; 수많은 관광객이 찾는 = rất nhiều du khách tìm đến', pv: 'Làng văn hoá Gamcheon vốn là nơi người nghèo tụ về sống. Từ năm 2009, nghệ sĩ và người dân cùng vẽ tranh lên tường và biến nhà bỏ trống thành bảo tàng mỹ thuật nhỏ. Bây giờ làng đã thành điểm du lịch nổi tiếng của Busan, mỗi năm có rất nhiều du khách tìm đến.' }
];

Object.assign(NPCS, {
  painterkim: { name: 'Chị Daeun', ko: '화가 김다은', topic: 'exhibit' },
  cafehan: { name: 'Chị Jisu', ko: '카페 사장 한지수', topic: 'personality' },
  yerinfr: { name: 'Chị Yerin', ko: '대학생 최예린', topic: 'reconcile' },
  bridehana: { name: 'Chị Hana', ko: '예비 신부 서하나', topic: 'wedding' },
  elderpark: { name: 'Bà Park', ko: '감천마을 이장 박순자', topic: 'test' }
});

Object.assign(QUEST, {
  exhibit: { text: 'Xem tranh tường và triển lãm với chị Daeun trước bảo tàng mỹ thuật nhỏ', npc: 'painterkim' },
  personality: { text: 'Trò chuyện về tính cách với chị Jisu ở quán cà phê bậc thang', npc: 'cafehan' },
  reconcile: { text: 'Nghe chị Yerin kể chuyện cãi nhau bên hòm thư chậm', npc: 'yerinfr' },
  wedding: { text: 'Gặp cô dâu Hana ở vườn cưới của làng', npc: 'bridehana' },
  test_gamcheon: { text: 'Thi thử với bà Park ở đài ngắm cảnh Haneulmaru', npc: 'elderpark' },
  done_gamcheon: { text: 'Bạn đã học xong Vùng 18. Đi tàu điện ngầm ở cổng phía đông tới Vùng 19 (bãi biển Gwangalli)', npc: null }
});

TEST_INTRO.gamcheon = [
  { s: 'npc', ko: '어서 와요. 나는 감천마을 이장 박순자예요. 이 마을에서 50년을 살았어요.', rom: 'eoseo wayo. naneun gamcheonmaeul ijang bak sunjayeyo. i maeureseo osimnyeoneul sarasseoyo.', vi: 'Vào đây cháu. Bà là Park Sunja, trưởng thôn làng Gamcheon. Bà đã sống ở làng này 50 năm rồi.' },
  { s: 'npc', ko: '골목길을 천천히 걷듯이, 하나씩 차분하게 풀어 봐요!', rom: 'golmokgireul cheoncheonhi geotdeusi, hanassik chabunhage pureo bwayo!', vi: 'Như đi dạo chậm rãi trong hẻm, cháu cứ bình tĩnh giải từng câu một nhé! 6 câu nghe, 4 câu đọc, giống đề TOPIK II.' }
];
