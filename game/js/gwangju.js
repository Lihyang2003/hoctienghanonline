// Hàn Du Ký — Vùng 30: Thành phố nghệ thuật Gwangju cuối thu (TOPIK 5, vùng 3). Mỹ thuật đương đại, văn học, pansori và quốc nhạc, triết học và đạo đức
REGIONS.gwangju = { n: 30, lv: 5, name: 'Thành phố nghệ thuật Gwangju cuối thu', ko: '늦가을 예술의 도시 광주', short: 'Gwangju', topics: ['modernart', 'literature', 'pansori', 'ethics'], test: 'gogumaoh', explore: 'gwangjucity', spawn: [130, 640] };
REGION_ORDER.push('gwangju');
Object.assign(TOPIC_NAME, { modernart: 'Mỹ thuật đương đại', literature: 'Văn học và nhà văn', pansori: 'Pansori và quốc nhạc', ethics: 'Triết học và đạo đức', gwangjucity: 'Khám phá Gwangju' });
Object.assign(TOPIC_KO, { modernart: '현대 미술', literature: '문학과 작가', pansori: '판소리와 국악', ethics: '철학과 윤리', gwangjucity: '광주 비엔날레와 양림동' });

Object.assign(W, {
  // ── Mỹ thuật đương đại ──
  hyeondaemisul: { ko: '현대 미술', rom: 'hyeondae misul', vi: 'Mỹ thuật đương đại (nghệ thuật của thời nay)', t: 'modernart', ic: 'i:gwmodern' },
  seolchimisul: { ko: '설치 미술', rom: 'seolchi misul', vi: 'Nghệ thuật sắp đặt (bày đồ vật trong không gian thành tác phẩm)', t: 'modernart', ic: 'i:gwinstall' },
  chusanghwa: { ko: '추상화', rom: 'chusanghwa', vi: 'Tranh trừu tượng (không vẽ giống vật thật)', t: 'modernart', ic: 'i:gwabstract' },
  kyureiteo: { ko: '큐레이터', rom: 'kyureiteo', vi: 'Người giám tuyển (người lên kế hoạch, chọn tác phẩm và tổ chức triển lãm)', t: 'modernart', ic: 'i:gwcurator' },
  haeseok: { ko: '해석하다', rom: 'haeseokada', vi: 'Diễn giải, lý giải (ý nghĩa của tác phẩm, câu chữ)', t: 'modernart', ic: 'i:gwinterpret' },
  yeonggam: { ko: '영감', rom: 'yeonggam', vi: 'Cảm hứng (영감을 받다 = có cảm hứng, lấy cảm hứng)', t: 'modernart', ic: 'i:gwinspire' },
  bipyeong: { ko: '비평', rom: 'bipyeong', vi: 'Sự phê bình (đánh giá cái hay cái dở của tác phẩm)', t: 'modernart', ic: 'i:gwcritique' },
  sojangpum: { ko: '소장품', rom: 'sojangpum', vi: 'Hiện vật sưu tầm, tác phẩm do bảo tàng hay cá nhân lưu giữ', t: 'modernart', ic: 'i:gwcollection' },
  sangjing: { ko: '상징하다', rom: 'sangjinghada', vi: 'Tượng trưng cho', t: 'modernart', ic: 'i:gwsymbol' },
  s_hyeondae: { ko: '광주비엔날레는 2년마다 열리는 국제 현대 미술 전시회예요.', rom: 'gwangjubiennalleneun inyeonmada yeollineun gukjje hyeondae misul jeonsihoeyeyo.', vi: 'Gwangju Biennale là triển lãm mỹ thuật đương đại quốc tế, cứ hai năm tổ chức một lần.', t: 'modernart' },
  s_isseo: { ko: '추상화를 감상하는 데 있어서 정답은 없어요. 느끼는 대로 보면 돼요.', rom: 'chusanghwareul gamsanghaneun de isseoseo jeongdabeun eopseoyo. neukkineun daero bomyeon dwaeyo.', vi: 'Trong việc thưởng thức tranh trừu tượng thì không có đáp án đúng. Cảm thấy thế nào thì cứ xem như thế ấy là được.', t: 'modernart' },
  s_isseo2: { ko: '저에게 있어서 그림은 마음을 쉬게 해 주는 친구예요.', rom: 'jeoege isseoseo geurimeun maeumeul swige hae juneun chinguyeyo.', vi: 'Đối với tôi, tranh vẽ là người bạn giúp tâm hồn được nghỉ ngơi.', t: 'modernart' },
  s_batang: { ko: '이 설치 미술은 광주 시장 상인들의 실제 이야기를 바탕으로 만들었어요.', rom: 'i seolchi misureun gwangju sijang sangindeurui siljje iyagireul batangeuro mandeureosseoyo.', vi: 'Tác phẩm sắp đặt này được làm dựa trên câu chuyện có thật của những người buôn bán ở chợ Gwangju.', t: 'modernart' },
  s_batang2: { ko: '할머니의 옛날 일기를 바탕으로 만들었어요.', rom: 'halmeoniui yennal ilgireul batangeuro mandeureosseoyo.', vi: 'Tác phẩm được làm dựa trên cuốn nhật ký ngày xưa của bà.', t: 'modernart' },
  s_sojang: { ko: '미술관의 소장품 중에는 관람객에게 잘 보여 주지 않는 귀한 작품도 있어요.', rom: 'misulgwanui sojangpum jungeneun gwallamgaegege jal boyeo juji anneun gwihan jakpumdo isseoyo.', vi: 'Trong số hiện vật của bảo tàng mỹ thuật, có cả những tác phẩm quý ít khi cho khách tham quan xem.', t: 'modernart' },
  s_sangjing: { ko: '이 작품에 있는 빨간 감은 늦가을 광주의 따뜻한 정을 상징해요.', rom: 'i jakpume inneun ppalgan gameun neutkkaeul gwangjuui ttatteutan jeongeul sangjinghaeyo.', vi: 'Những quả hồng đỏ trong tác phẩm này tượng trưng cho tình người ấm áp của Gwangju cuối thu.', t: 'modernart' },

  // ── Văn học và nhà văn ──
  munhak: { ko: '문학', rom: 'munhak', vi: 'Văn học', t: 'literature', ic: 'i:gwliterature' },
  soseolga: { ko: '소설가', rom: 'soseolga', vi: 'Nhà văn viết tiểu thuyết, tiểu thuyết gia', t: 'literature', ic: 'i:gwnovelist' },
  deungjanginmul: { ko: '등장인물', rom: 'deungjanginmul', vi: 'Nhân vật (xuất hiện trong truyện, phim)', t: 'literature', ic: 'i:gwcharacter' },
  gyeolmal: { ko: '결말', rom: 'gyeolmal', vi: 'Đoạn kết, cái kết (của truyện)', t: 'literature', ic: 'i:gwending' },
  biyu: { ko: '비유', rom: 'biyu', vi: 'Phép ví von, so sánh (nói A bằng hình ảnh B); 비유하다 = ví như', t: 'literature', ic: 'i:gwmetaphor' },
  munche: { ko: '문체', rom: 'munche', vi: 'Văn phong, lối viết riêng của tác giả', t: 'literature', ic: 'i:gwstyle' },
  siin: { ko: '시인', rom: 'siin', vi: 'Nhà thơ', t: 'literature', ic: 'i:gwpoet' },
  supil: { ko: '수필', rom: 'supil', vi: 'Tùy bút (bài viết tự do về trải nghiệm, suy nghĩ của mình)', t: 'literature', ic: 'i:gwessay' },
  gojeon: { ko: '고전', rom: 'gojeon', vi: 'Tác phẩm kinh điển (được đọc mãi qua nhiều đời)', t: 'literature', ic: 'i:gwclassic' },
  s_munhak: { ko: '광주는 노벨 문학상을 받은 소설가 한강이 태어난 도시예요.', rom: 'gwangjuneun nobel munhakssangeul badeun soseolga hangangi taeeonan dosiyeyo.', vi: 'Gwangju là thành phố nơi nhà văn Han Kang, người đoạt giải Nobel Văn học, đã ra đời.', t: 'literature' },
  s_beophae: { ko: '이 소설의 주인공은 우리 동네에서 한 번쯤 만났을 법한 평범한 사람이에요.', rom: 'i soseorui juingongeun uri dongneeseo han beonjjeum mannasseul beopan pyeongbeomhan saramieyo.', vi: 'Nhân vật chính của tiểu thuyết này là một người bình thường mà có lẽ ta từng gặp một lần ở khu phố mình.', t: 'literature' },
  s_beophae2: { ko: '네, 그런 일을 당하면 누구라도 화가 날 법해요.', rom: 'ne, geureon ireul danghamyeon nugurado hwaga nal beopaeyo.', vi: 'Có ạ, gặp phải chuyện như thế thì ai cũng có thể nổi giận.', t: 'literature' },
  s_eumsseo: { ko: '작가는 짧은 문장을 반복함으로써 슬픔을 더 크게 느끼게 해요.', rom: 'jakkaneun jjalbeun munjangeul banbokameuroseo seulpeumeul deo keuge neukkige haeyo.', vi: 'Tác giả lặp lại những câu ngắn, qua đó khiến người đọc cảm nhận nỗi buồn lớn hơn.', t: 'literature' },
  s_eumsseo2: { ko: '떨어지는 낙엽에 자신을 비유함으로써 쓸쓸함을 표현했어요.', rom: 'tteoreojineun nagyeobe jasineul biyuhameuroseo sseulsseulhameul pyohyeonhaesseoyo.', vi: 'Nhà thơ ví mình như chiếc lá rơi, qua đó thể hiện nỗi hiu quạnh.', t: 'literature' },
  s_supil: { ko: '시인이 쓴 수필을 읽으면 그 사람의 하루를 옆에서 보는 것 같아요.', rom: 'siini sseun supireul ilgeumyeon geu saramui harureul yeopeseo boneun geot gatayo.', vi: 'Đọc tùy bút của nhà thơ, cứ như đang ngồi bên cạnh nhìn một ngày của người ấy.', t: 'literature' },
  s_gojeon: { ko: '고전은 오래전에 쓰였지만 지금 읽어도 우리 이야기처럼 느껴져요.', rom: 'gojeoneun oraejeone sseuyeotjjiman jigeum ilgeodo uri iyagicheoreom neukkyeojyeoyo.', vi: 'Tác phẩm kinh điển được viết từ rất lâu, nhưng bây giờ đọc vẫn thấy như chuyện của chính chúng ta.', t: 'literature' },

  // ── Pansori và quốc nhạc ──
  pansoriart: { ko: '판소리', rom: 'pansori', vi: 'Pansori: nghệ thuật hát kể chuyện của Hàn Quốc, một người hát, một người đánh trống', t: 'pansori', ic: 'i:gwpansori' },
  gosu: { ko: '고수', rom: 'gosu', vi: 'Người đánh trống đệm cho pansori (còn có nghĩa là "cao thủ")', t: 'pansori', ic: 'i:gwdrummer' },
  sorikkun: { ko: '소리꾼', rom: 'sorikkun', vi: 'Người hát pansori (소리 = tiếng hát)', t: 'pansori', ic: 'i:gwsinger' },
  chuimsae: { ko: '추임새', rom: 'chuimsae', vi: 'Tiếng hô đệm để cổ vũ người hát, như 얼씨구 (hay lắm), 좋다 (tuyệt), 잘한다 (giỏi lắm)', t: 'pansori', ic: 'i:gwcheer' },
  myeongchang: { ko: '명창', rom: 'myeongchang', vi: 'Danh ca, người hát (pansori) rất giỏi và nổi tiếng', t: 'pansori', ic: 'i:gwmaster' },
  wanchang: { ko: '완창', rom: 'wanchang', vi: 'Hát trọn một tích pansori từ đầu đến cuối (có khi mất mấy tiếng)', t: 'pansori', ic: 'i:gwfull' },
  gugak: { ko: '국악', rom: 'gugak', vi: 'Quốc nhạc, âm nhạc truyền thống Hàn Quốc', t: 'pansori', ic: 'i:gwgugak' },
  garak: { ko: '가락', rom: 'garak', vi: 'Giai điệu, làn điệu', t: 'pansori', ic: 'i:gwmelody' },
  jeonseung: { ko: '전승하다', rom: 'jeonseunghada', vi: 'Truyền lại (nghệ thuật, phong tục) cho đời sau; bị động: 전승되다', t: 'pansori', ic: 'i:gwhandon' },
  s_pansori: { ko: '판소리는 소리꾼 한 명과 북을 치는 고수 한 명이 함께 이야기를 노래로 들려주는 공연이에요.', rom: 'pansorineun sorikkun han myeonggwa bugeul chineun gosu han myeongi hamkke iyagireul noraero deullyeojuneun gongyeonieyo.', vi: 'Pansori là loại hình biểu diễn trong đó một người hát và một người đánh trống cùng kể chuyện bằng tiếng hát.', t: 'pansori' },
  s_mullon: { ko: '요즘은 한국 사람은 물론이고 외국 사람들도 판소리를 배우러 광주에 와요.', rom: 'yojeumeun hanguk sarameun mullonigo oeguk saramdeuldo pansorireul baeureo gwangjue wayo.', vi: 'Dạo này không chỉ người Hàn mà cả người nước ngoài cũng đến Gwangju để học pansori.', t: 'pansori' },
  s_mullon2: { ko: '좋은 목소리는 물론이고 오랫동안 연습할 끈기도 필요할 것 같아요.', rom: 'joeun moksorineun mullonigo oraetdongan yeonseupal kkeungido piryohal geot gatayo.', vi: 'Tôi nghĩ không chỉ cần giọng hay mà còn cần cả sự kiên trì luyện tập lâu dài.', t: 'pansori' },
  s_dung: { ko: '어릴 때는 소리 연습에 빠져서 밥도 먹는 둥 마는 둥 했어요.', rom: 'eoril ttaeneun sori yeonseube ppajyeoseo bapdo meongneun dung maneun dung haesseoyo.', vi: 'Hồi nhỏ bà mải mê luyện hát nên ăn cơm cũng qua loa.', t: 'pansori' },
  s_dung2: { ko: '아니요, 늦게 일어나서 먹는 둥 마는 둥 하고 나왔어요.', rom: 'aniyo, neutkke ireonaseo meongneun dung maneun dung hago nawasseoyo.', vi: 'Không ạ, cháu dậy muộn nên ăn qua loa rồi ra ngay.', t: 'pansori' },
  s_garak: { ko: '판소리의 가락에는 기쁨과 슬픔이 함께 담겨 있어서 듣는 사람의 마음을 울려요.', rom: 'pansoriui garageneun gippeumgwa seulpeumi hamkke damgyeo isseoseo deunneun saramui maeumeul ullyeoyo.', vi: 'Giai điệu pansori chứa cả niềm vui lẫn nỗi buồn, nên làm lay động lòng người nghe.', t: 'pansori' },
  s_jeonseung: { ko: '판소리는 제자가 스승의 소리를 듣고 따라 부르면서 입에서 입으로 전승되어 왔어요.', rom: 'pansorineun jejaga seuseungui sorireul deutkko ttara bureumyeonseo ibeseo ibeuro jeonseungdoeeo wasseoyo.', vi: 'Pansori được truyền từ miệng người này sang miệng người kia: trò nghe thầy hát rồi hát theo.', t: 'pansori' },

  // ── Triết học và đạo đức ──
  cheorhak: { ko: '철학', rom: 'cheorak', vi: 'Triết học', t: 'ethics', ic: 'i:gwphilosophy' },
  yulli: { ko: '윤리', rom: 'yulli', vi: 'Luân lý, đạo đức (những chuẩn mực con người nên giữ)', t: 'ethics', ic: 'i:gwethics' },
  dodeok: { ko: '도덕', rom: 'dodeok', vi: 'Đạo đức', t: 'ethics', ic: 'i:gwmoral' },
  yangsim: { ko: '양심', rom: 'yangsim', vi: 'Lương tâm (양심에 찔리다 = cắn rứt lương tâm)', t: 'ethics', ic: 'i:gwconscience' },
  sinnyeom: { ko: '신념', rom: 'sinnyeom', vi: 'Niềm tin, tín niệm (điều mình tin chắc là đúng)', t: 'ethics', ic: 'i:gwbelief' },
  dillema: { ko: '딜레마', rom: 'dillema', vi: 'Thế khó xử, tình thế tiến thoái lưỡng nan (딜레마에 빠지다 = rơi vào thế khó xử)', t: 'ethics', ic: 'i:gwdilemma' },
  jeongui: { ko: '정의', rom: 'jeongui', vi: 'Công lý, lẽ phải (cùng chữ còn có nghĩa là "định nghĩa")', t: 'ethics', ic: 'i:gwjustice' },
  itajeok: { ko: '이타적', rom: 'itajeok', vi: 'Vị tha, vì người khác (trái nghĩa: 이기적 = ích kỷ)', t: 'ethics', ic: 'i:gwaltruism' },
  gongdongche: { ko: '공동체', rom: 'gongdongche', vi: 'Cộng đồng', t: 'ethics', ic: 'i:gwcommunity' },
  s_cheorhak: { ko: '철학은 "어떻게 살아야 하는가"라는 질문에 답을 찾아가는 학문이에요.', rom: 'cheorageun "eotteoke saraya haneunga"raneun jilmune dabeul chajaganeun hangmunieyo.', vi: 'Triết học là môn học đi tìm câu trả lời cho câu hỏi "phải sống thế nào".', t: 'ethics' },
  s_geoniwa: { ko: '정직한 사람은 남에게 믿음을 주거니와 스스로도 떳떳하게 살 수 있어요.', rom: 'jeongjikan sarameun namege mideumeul jugeoniwa seuseurodo tteottteotage sal su isseoyo.', vi: 'Người trung thực không những tạo được niềm tin cho người khác mà bản thân cũng sống đàng hoàng, thanh thản.', t: 'ethics' },
  s_geoniwa2: { ko: '남을 도울 수 있거니와 저 자신도 많이 배울 수 있어요.', rom: 'nameul doul su itkkeoniwa jeo jasindo mani baeul su isseoyo.', vi: 'Không những giúp được người khác mà bản thân tôi cũng học được nhiều.', t: 'ethics' },
  s_teora: { ko: '친구가 숙제를 보여 달라고 했는데, 워낙 친한 친구인 터라 거절하기가 어려웠어요.', rom: 'chinguga sukjjereul boyeo dallago haenneunde, wonak chinhan chinguin teora geojeolhagiga eoryeowosseoyo.', vi: 'Bạn tôi nhờ cho xem bài tập, mà vì là bạn rất thân nên tôi khó từ chối.', t: 'ethics' },
  s_teora2: { ko: '전날 밤에 한숨도 못 잔 터라 너무 졸렸어요.', rom: 'jeonnal bame hansumdo mot jjan teora neomu jollyeosseoyo.', vi: 'Vì đêm hôm trước tôi không chợp mắt được chút nào nên buồn ngủ quá.', t: 'ethics' },
  s_itajeok: { ko: '남을 먼저 생각하는 이타적인 사람이 많을수록 사회가 따뜻해져요.', rom: 'nameul meonjeo saenggakaneun itajeogin sarami maneulssurok sahoega ttatteutaejyeoyo.', vi: 'Càng nhiều người vị tha, biết nghĩ cho người khác trước, xã hội càng ấm áp.', t: 'ethics' },
  s_gongdong: { ko: '광주 사람들은 어려운 일이 생기면 서로 돕는 공동체 정신을 소중히 여겨요.', rom: 'gwangju saramdeureun eoryeoun iri saenggimyeon seoro domneun gongdongche jeongsineul sojunghi yeogyeoyo.', vi: 'Người Gwangju rất quý tinh thần cộng đồng: gặp chuyện khó khăn là giúp đỡ lẫn nhau.', t: 'ethics' },

  // ── Khám phá Gwangju (biển hiệu, đồ vật) ──
  gw_biennale: { ko: '광주비엔날레', rom: 'gwangju biennalle', vi: 'Gwangju Biennale: triển lãm mỹ thuật đương đại quốc tế, hai năm tổ chức một lần ở Gwangju, bắt đầu từ năm 1995', t: 'gwangjucity' },
  gw_acc: { ko: '국립아시아문화전당', rom: 'gungnip asia munhwa jeondang', vi: 'Trung tâm Văn hóa châu Á Quốc gia (ACC): nơi triển lãm, biểu diễn và giảng dạy về văn hóa châu Á ở trung tâm Gwangju', t: 'gwangjucity' },
  gw_mudeungsan: { ko: '무등산', rom: 'mudeungsan', vi: 'Núi Mudeung, ngọn núi biểu tượng của Gwangju, trên đỉnh có những cột đá dựng đứng như bức bình phong', t: 'gwangjucity' },
  gw_kkachibap: { ko: '까치밥', rom: 'kkachibap', vi: '"Cơm của chim ác là": vài quả hồng người Hàn cố ý để lại trên cây cuối thu cho chim ăn qua mùa đông', t: 'gwangjucity' },
  gw_ijel: { ko: '이젤', rom: 'ijel', vi: 'Giá vẽ (để dựng tranh khi vẽ)', t: 'gwangjucity' },
  gw_penguin: { ko: '펭귄마을', rom: 'penggwin maeul', vi: 'Làng Chim cánh cụt ở Yangnim-dong: con hẻm treo đầy đồng hồ cũ và đồ bỏ đi được làm thành tác phẩm nghệ thuật', t: 'gwangjucity' },
  gw_chungjangno: { ko: '충장로', rom: 'chungjangno', vi: 'Phố Chungjang, con phố mua sắm sầm uất lâu năm ở trung tâm Gwangju', t: 'gwangjucity' },
  gw_gimjang: { ko: '김장', rom: 'gimjang', vi: 'Muối kimchi cho cả mùa đông vào cuối thu; cả nhà, cả xóm cùng làm. UNESCO công nhận văn hóa kimjang năm 2013', t: 'gwangjucity' },
  gw_buk: { ko: '북', rom: 'buk', vi: 'Cái trống. Trong pansori, người đánh trống (고수) gõ trống để giữ nhịp cho người hát', t: 'gwangjucity' },
  gw_gukhwa: { ko: '국화', rom: 'gukhwa', vi: 'Hoa cúc, nở rộ vào cuối thu', t: 'gwangjucity' },
  gw_gungoguma: { ko: '군고구마', rom: 'gungoguma', vi: 'Khoai lang nướng, món ăn đường phố nóng hổi của mùa thu đông', t: 'gwangjucity' },
  gw_yeongsangang: { ko: '영산강', rom: 'yeongsangang', vi: 'Sông Yeongsan chảy qua Gwangju rồi đổ ra biển ở Mokpo', t: 'gwangjucity' },
  gw_cheongseolmo: { ko: '청설모', rom: 'cheongseolmo', vi: 'Con sóc xám (đuôi to xù, tai có chùm lông). Cuối thu sóc chăm chỉ gom hạt dẻ, quả sồi để dành cho mùa đông', t: 'gwangjucity' }
});

Object.assign(TOPICS, {
  modernart: {
    npc: 'curatorbaek',
    steps: [
      { s: 'npc', ko: '어서 오세요. 저는 광주비엔날레에서 일하는 큐레이터 백소윤이에요. 예술의 도시 광주에 온 걸 환영해요.', rom: 'eoseo oseyo. jeoneun gwangjubiennalleeseo ilhaneun kyureiteo baeksoyunieyo. yesurui dosi gwangjue on geol hwanyeonghaeyo.', vi: 'Mời vào. Tôi là Baek Soyoon, người giám tuyển làm việc ở Gwangju Biennale. Chào mừng bạn đến Gwangju, thành phố nghệ thuật.' },
      { learn: ['hyeondaemisul', 'seolchimisul'] },
      { q: 'lp', w: 'hyeondaemisul' },
      { q: 'rp', w: 'seolchimisul' },
      { s: 'npc', w: 's_hyeondae' },
      { r: [['와, 그럼 세계 여러 나라의 작품을 볼 수 있겠네요!', 'wa, geureom segye yeoreo naraui jakpumeul bol su itkkenneyo!', 'Ồ, vậy là có thể xem tác phẩm của nhiều nước trên thế giới nhỉ!'], ['네, 현대 미술은 김치찌개예요.', 'ne, hyeondae misureun gimchijjigaeyeyo.', 'Vâng, mỹ thuật đương đại là canh kimchi.', 'Vô lý: mỹ thuật không phải món ăn'], 'aniyo'], ok: [0], h: 'Ngạc nhiên nói vậy là có thể xem tác phẩm của nhiều nước trên thế giới' },
      { learn: ['chusanghwa', 'kyureiteo'] },
      { q: 'lp', w: 'chusanghwa' },
      { q: 'rp', w: 'kyureiteo' },
      { s: 'npc', ko: '현대 미술은 그림만 있는 게 아니에요. 공간 전체를 작품으로 만드는 설치 미술도 있고, 추상화처럼 보는 사람이 뜻을 찾아야 하는 작품도 있어요. 저 같은 큐레이터는 어떤 작품을 어떤 순서로 보여 줄지 정해요.', rom: 'hyeondae misureun geurimman inneun ge anieyo. gonggan jeonchereul jakpumeuro mandeuneun seolchi misuldo itkko, chusanghwacheoreom boneun sarami tteuseul chajaya haneun jakpumdo isseoyo. jeo gateun kyureiteoneun eotteon jakpumeul eotteon sunseoro boyeo juljji jeonghaeyo.', vi: 'Mỹ thuật đương đại không chỉ có tranh. Có nghệ thuật sắp đặt biến cả không gian thành tác phẩm, cũng có tác phẩm như tranh trừu tượng mà người xem phải tự tìm ý nghĩa. Người giám tuyển như tôi quyết định cho xem tác phẩm nào theo thứ tự nào.' },
      { gram: 'g_isseo' },
      { s: 'npc', w: 's_isseo' },
      { s: 'npc', ko: '여러분에게 그림은 어떤 의미예요?', rom: 'yeoreobunege geurimeun eotteon uimiyeyo?', vi: 'Với bạn, tranh vẽ có ý nghĩa gì?' },
      { r: ['s_isseo2', ['저를 있어서 그림은 마음을 쉬게 해 주는 친구예요.', 'jeoreul isseoseo geurimeun maeumeul swige hae juneun chinguyeyo.', '(sai)', 'Mẫu: N에게 있어서 → 저에게 있어서'], ['저에게 있어서 그림은 매일 먹는 반찬이에요.', 'jeoege isseoseo geurimeun maeil meongneun banchanieyo.', 'Đối với tôi, tranh vẽ là món ăn kèm mỗi ngày.', 'Vô lý: tranh vẽ không phải món ăn']], ok: [0], h: 'Nói: đối với bạn, tranh vẽ là người bạn giúp tâm hồn được nghỉ ngơi' },
      { learn: ['haeseok', 'yeonggam'] },
      { q: 'lp', w: 'haeseok' },
      { q: 'rp', w: 'yeonggam' },
      { s: 'npc', ko: '같은 작품도 보는 사람마다 다르게 해석해요. 그리고 작가들은 일상생활에서 영감을 받는 경우가 많아요.', rom: 'gateun jakpumdo boneun sarammada dareuge haeseokaeyo. geurigo jakkadeureun ilsangsaenghwareseo yeonggameul banneun gyeonguga manayo.', vi: 'Cùng một tác phẩm mà mỗi người xem lại diễn giải khác nhau. Còn các tác giả thì thường lấy cảm hứng từ cuộc sống hằng ngày.' },
      { gram: 'g_batang' },
      { s: 'npc', w: 's_batang' },
      { s: 'npc', ko: '저 사진 작품은 작가가 할머니의 옛날 일기를 읽고 만든 거래요. 무엇을 바탕으로 만들었다고요?', rom: 'jeo sajin jakpumeun jakkaga halmeoniui yennal ilgireul ilkko mandeun georaeyo. mueoseul batangeuro mandeureotdagoyo?', vi: 'Nghe nói tác phẩm ảnh kia tác giả làm sau khi đọc cuốn nhật ký ngày xưa của bà. Tác phẩm được làm dựa trên cái gì nhỉ?' },
      { r: ['s_batang2', ['할머니의 옛날 일기에 바탕으로 만들었어요.', 'halmeoniui yennal ilgie batangeuro mandeureosseoyo.', '(sai)', 'Mẫu: N을/를 바탕으로 → 일기를 바탕으로'], ['작가의 상상만을 바탕으로 만들었어요.', 'jakkaui sangsangmaneul batangeuro mandeureosseoyo.', 'Tác phẩm được làm chỉ dựa trên trí tưởng tượng của tác giả.', 'Sai ý: tác phẩm dựa trên cuốn nhật ký của bà']], ok: [0], h: 'Nói: tác phẩm được làm dựa trên cuốn nhật ký ngày xưa của bà' },
      { learn: ['bipyeong', 'sojangpum'] },
      { q: 'lp', w: 'bipyeong' },
      { q: 'rp', w: 'sojangpum' },
      { s: 'npc', w: 's_sojang' },
      { s: 'npc', ko: '전시가 끝나면 신문에 비평이 실려요. 칭찬하는 비평도 있고 날카로운 비평도 있지만, 다 작가에게 도움이 돼요.', rom: 'jeonsiga kkeunnamyeon sinmune bipyeongi sillyeoyo. chingchanhaneun bipyeongdo itkko nalkaroun bipyeongdo itjjiman, da jakkaege doumi dwaeyo.', vi: 'Triển lãm kết thúc thì báo đăng bài phê bình. Có bài khen ngợi, có bài sắc bén, nhưng đều giúp ích cho tác giả.' },
      { learn: ['sangjing'] },
      { q: 'rp', w: 'sangjing' },
      { s: 'npc', w: 's_sangjing' },
      { q: 'build', w: 's_batang', tiles: ['이', '설치', '미술은', '광주', '시장', '상인들의', '실제', '이야기를', '바탕으로', '만들었어요.'], extra: ['이야기에'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[비엔날레 관람 안내]\n· 관람 시간: 오전 9시 ~ 오후 6시 (월요일 휴관)\n· 입장권: 성인 18,000원, 청소년 7,000원\n· 전시관 안에서 사진은 찍을 수 있지만 플래시는 사용할 수 없습니다.\n· 작품을 손으로 만지지 마세요.', ch: ['Được chụp ảnh nhưng không được dùng đèn flash', 'Triển lãm mở cửa cả ngày thứ Hai', 'Vé người lớn rẻ hơn vé thanh thiếu niên', 'Được sờ tay vào tác phẩm'], a: 0, vi: '사진은 찍을 수 있지만 플래시는 사용할 수 없습니다 = được chụp ảnh nhưng không được dùng flash; 휴관 = đóng cửa nghỉ', pv: '[Hướng dẫn tham quan Biennale] Giờ tham quan: 9 giờ sáng – 6 giờ chiều (nghỉ thứ Hai). Vé vào cửa: người lớn 18.000 won, thanh thiếu niên 7.000 won. Trong phòng triển lãm được chụp ảnh nhưng không được dùng đèn flash. Xin đừng sờ tay vào tác phẩm.' },
      { q: 'mc', ins: 'Nghe: khách tham quan có thể làm gì ở triển lãm này?', audio: '이번 전시에서는 관람객이 직접 작품에 참여할 수 있습니다. 입구에서 받은 종이에 소원을 적어 벽에 붙이면, 그 종이들이 모여 하나의 큰 작품이 됩니다.', ch: ['Viết điều ước lên giấy rồi dán lên tường để thành tác phẩm', 'Mua tranh với giá rẻ', 'Tự vẽ lên tranh của họa sĩ', 'Gặp họa sĩ nổi tiếng'], a: 0, vi: '소원을 적어 벽에 붙이면 … 하나의 큰 작품이 됩니다 = viết điều ước dán lên tường thì … thành một tác phẩm lớn', pv: 'Ở triển lãm lần này, khách tham quan có thể trực tiếp tham gia vào tác phẩm. Viết điều ước lên tờ giấy nhận ở lối vào rồi dán lên tường, những tờ giấy ấy gộp lại sẽ thành một tác phẩm lớn.' },
      { q: 'type', w: 'chusanghwa' },
      { q: 'dict', w: 'yeonggam' },
      { s: 'npc', ko: '오늘 함께 전시를 봐 줘서 고마워요. 다음 비엔날레에도 꼭 다시 와요.', rom: 'oneul hamkke jeonsireul bwa jwoseo gomawoyo. daeum biennalleedo kkok dasi wayo.', vi: 'Cảm ơn bạn hôm nay đã cùng xem triển lãm. Kỳ Biennale sau nhất định lại đến nhé.' },
      { r: [['네, 다음에는 친구들이랑 같이 올게요!', 'ne, daeumeneun chingudeurirang gachi olgeyo!', 'Vâng, lần sau tôi sẽ đến cùng các bạn!'], ['아니요, 비엔날레는 기차역이에요.', 'aniyo, biennalleneun gichayeogieyo.', 'Không, Biennale là ga tàu.', 'Vô lý: Biennale là triển lãm'], 'aniyo'], ok: [0], h: 'Hứa lần sau sẽ đến cùng các bạn' }
    ]
  },
  literature: {
    npc: 'poetmoon',
    steps: [
      { s: 'npc', ko: '반가워요. 저는 시를 쓰는 문다은이에요. 이 오래된 벽돌집에서 매주 문학 모임을 열어요.', rom: 'bangawoyo. jeoneun sireul sseuneun mundaeunieyo. i oraedoen byeokttoljibeseo maeju munhak moimeul yeoreoyo.', vi: 'Rất vui được gặp bạn. Tôi là Moon Daeun, người làm thơ. Hằng tuần tôi mở buổi sinh hoạt văn học ở ngôi nhà gạch cũ này.' },
      { learn: ['munhak', 'soseolga'] },
      { q: 'lp', w: 'munhak' },
      { q: 'rp', w: 'soseolga' },
      { s: 'npc', w: 's_munhak' },
      { r: [['와, 저도 그 작가의 소설을 읽어 보고 싶어요!', 'wa, jeodo geu jakkaui soseoreul ilgeo bogo sipeoyo!', 'Ồ, tôi cũng muốn đọc thử tiểu thuyết của nhà văn ấy!'], ['네, 소설가는 버스 운전기사예요.', 'ne, soseolganeun beoseu unjeongisayeyo.', 'Vâng, tiểu thuyết gia là tài xế xe buýt.', 'Vô lý: tiểu thuyết gia là người viết tiểu thuyết'], 'aniyo'], ok: [0], h: 'Nói bạn cũng muốn đọc thử tiểu thuyết của nhà văn ấy' },
      { learn: ['deungjanginmul', 'gyeolmal'] },
      { q: 'lp', w: 'deungjanginmul' },
      { q: 'rp', w: 'gyeolmal' },
      { s: 'npc', ko: '좋은 소설을 읽으면 등장인물이 정말 살아 있는 것처럼 느껴져요. 그리고 결말을 읽고 나서도 오랫동안 생각하게 만들어요.', rom: 'joeun soseoreul ilgeumyeon deungjanginmuri jeongmal sara inneun geotcheoreom neukkyeojyeoyo. geurigo gyeolmareul ilkko naseodo oraetdongan saenggakage mandeureoyo.', vi: 'Đọc tiểu thuyết hay thì thấy nhân vật như đang sống thật. Và đọc xong cái kết rồi vẫn khiến người ta suy nghĩ rất lâu.' },
      { gram: 'g_beophae' },
      { s: 'npc', w: 's_beophae' },
      { s: 'npc', ko: '이 등장인물이 마지막에 왜 그렇게 화를 냈는지 알겠어요?', rom: 'i deungjanginmuri majimage wae geureoke hwareul naenneunji algesseoyo?', vi: 'Bạn có hiểu vì sao cuối truyện nhân vật này lại nổi giận như thế không?' },
      { r: ['s_beophae2', ['네, 그런 일을 당하면 누구라도 화가 나는 법해요.', 'ne, geureon ireul danghamyeon nugurado hwaga naneun beopaeyo.', '(sai)', 'Mẫu: -(으)ㄹ 법하다 → 날 법해요'], ['네, 그런 일을 당하면 누구라도 기쁠 법해요.', 'ne, geureon ireul danghamyeon nugurado gippeul beopaeyo.', 'Có ạ, gặp phải chuyện như thế thì ai cũng có thể vui.', 'Vô lý: gặp chuyện khiến người ta nổi giận thì không vui']], ok: [0], h: 'Nói: gặp phải chuyện như thế thì ai cũng có thể nổi giận' },
      { learn: ['biyu', 'munche'] },
      { q: 'lp', w: 'biyu' },
      { q: 'rp', w: 'munche' },
      { s: 'npc', ko: '시인은 마음을 바로 말하지 않고 비유를 써요. 그리고 작가마다 문체가 달라서 몇 줄만 읽어도 누구 글인지 알 수 있어요.', rom: 'siineun maeumeul baro malhaji anko biyureul sseoyo. geurigo jakkamada munchega dallaseo myeot jjulman ilgeodo nugu geurinji al su isseoyo.', vi: 'Nhà thơ không nói thẳng nỗi lòng mà dùng phép ví von. Còn mỗi tác giả có văn phong khác nhau, nên chỉ đọc vài dòng cũng biết là văn của ai.' },
      { gram: 'g_eumsseo' },
      { s: 'npc', w: 's_eumsseo' },
      { s: 'npc', ko: '이 시에서 시인은 가을의 쓸쓸함을 어떻게 표현했을까요?', rom: 'i sieseo siineun gaeurui sseulsseulhameul eotteoke pyohyeonhaesseulkkayo?', vi: 'Trong bài thơ này, nhà thơ đã thể hiện nỗi hiu quạnh của mùa thu bằng cách nào nhỉ?' },
      { r: ['s_eumsseo2', ['떨어지는 낙엽에 자신을 비유하므로써 쓸쓸함을 표현했어요.', 'tteoreojineun nagyeobe jasineul biyuhameuroseo sseulsseulhameul pyohyeonhaesseoyo.', '(sai)', 'Chính tả: viết 비유함으로써 (đọc giống nhưng không viết 하므로써)'], ['떨어지는 낙엽에 자신을 비유함으로써 기쁨을 표현했어요.', 'tteoreojineun nagyeobe jasineul biyuhameuroseo gippeumeul pyohyeonhaesseoyo.', 'Nhà thơ ví mình như chiếc lá rơi, qua đó thể hiện niềm vui.', 'Sai ý: câu hỏi nói về nỗi hiu quạnh']], ok: [0], h: 'Nói: nhà thơ ví mình như chiếc lá rơi, qua đó thể hiện nỗi hiu quạnh' },
      { learn: ['siin', 'supil'] },
      { q: 'lp', w: 'siin' },
      { q: 'rp', w: 'supil' },
      { s: 'npc', w: 's_supil' },
      { s: 'npc', ko: '저는 아침에는 시를 쓰고 저녁에는 수필을 써요. 시는 짧지만 단어 하나를 고르는 데 며칠이 걸리기도 해요.', rom: 'jeoneun achimeneun sireul sseugo jeonyeogeneun supireul sseoyo. sineun jjaljjiman daneo hanareul goreuneun de myeochiri geolligido haeyo.', vi: 'Buổi sáng tôi làm thơ, buổi tối tôi viết tùy bút. Thơ ngắn thôi nhưng chọn một từ có khi mất mấy ngày.' },
      { learn: ['gojeon'] },
      { q: 'rp', w: 'gojeon' },
      { s: 'npc', w: 's_gojeon' },
      { q: 'build', w: 's_beophae', tiles: ['이', '소설의', '주인공은', '우리', '동네에서', '한', '번쯤', '만났을', '법한', '평범한', '사람이에요.'], extra: ['만나는'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[가을 시 낭송회]\n· 일시: 11월 둘째 주 토요일 오후 4시\n· 장소: 옛 벽돌집 2층 작은 방\n· 내용: 시인과 함께 가을 시 읽기, 짧은 시 쓰기\n· 준비물: 없음 (따뜻한 차 무료 제공)', ch: ['Có trà nóng miễn phí', 'Buổi đọc thơ diễn ra vào buổi sáng', 'Người tham gia phải mang theo sách', 'Buổi đọc thơ ở tầng 1'], a: 0, vi: '따뜻한 차 무료 제공 = có trà nóng miễn phí; 시 낭송회 = buổi đọc thơ; 준비물 = đồ cần chuẩn bị', pv: '[Buổi đọc thơ mùa thu] Thời gian: 4 giờ chiều thứ Bảy tuần thứ hai tháng 11. Địa điểm: căn phòng nhỏ ở tầng 2 ngôi nhà gạch cũ. Nội dung: cùng nhà thơ đọc thơ mùa thu, viết bài thơ ngắn. Đồ cần chuẩn bị: không có (có trà nóng miễn phí).' },
      { q: 'mc', ins: 'Nghe: người nói đã viết tiểu thuyết đầu tiên như thế nào?', audio: '저는 어렸을 때부터 책 읽기를 좋아했지만 소설을 쓸 생각은 못 했어요. 그런데 회사를 그만두고 여행을 하면서 매일 일기를 쓰다 보니, 그 일기를 바탕으로 첫 소설을 쓰게 됐어요.', ch: ['Dựa trên cuốn nhật ký viết mỗi ngày khi đi du lịch', 'Học ở trường viết văn suốt mười năm', 'Viết khi vẫn còn đi làm ở công ty', 'Dịch lại tiểu thuyết nước ngoài'], a: 0, vi: '그 일기를 바탕으로 첫 소설을 쓰게 됐어요 = dựa trên cuốn nhật ký ấy mà viết thành tiểu thuyết đầu tiên', pv: 'Từ nhỏ tôi đã thích đọc sách nhưng chưa từng nghĩ sẽ viết tiểu thuyết. Thế rồi tôi nghỉ việc ở công ty, vừa đi du lịch vừa viết nhật ký mỗi ngày, rồi dựa trên cuốn nhật ký ấy tôi đã viết tiểu thuyết đầu tiên.' },
      { q: 'type', w: 'biyu' },
      { q: 'dict', w: 'gojeon' },
      { s: 'npc', ko: '오늘 이야기 즐거웠어요. 마음에 드는 문장을 만나면 꼭 공책에 적어 두세요.', rom: 'oneul iyagi jeulgeowosseoyo. maeume deuneun munjangeul mannamyeon kkok gongchaege jeogeo duseyo.', vi: 'Hôm nay nói chuyện vui quá. Gặp được câu văn nào ưng ý thì nhớ chép lại vào sổ nhé.' },
      { r: [['네, 저도 언젠가 한국어로 시를 써 볼게요!', 'ne, jeodo eonjenga hangugeoro sireul sseo bolgeyo!', 'Vâng, một ngày nào đó tôi cũng sẽ thử làm thơ bằng tiếng Hàn!'], ['아니요, 시인은 시계를 고치는 사람이에요.', 'aniyo, siineun sigyereul gochineun saramieyo.', 'Không, nhà thơ là người sửa đồng hồ.', 'Vô lý: nhà thơ là người làm thơ'], 'aniyo'], ok: [0], h: 'Hứa một ngày nào đó sẽ thử làm thơ bằng tiếng Hàn' }
    ]
  },
  pansori: {
    npc: 'singerim',
    steps: [
      { s: 'npc', ko: '어서 와요. 나는 평생 판소리를 해 온 소리꾼 임복례예요. 오늘 이 마당에서 공연이 있어요.', rom: 'eoseo wayo. naneun pyeongsaeng pansorireul hae on sorikkun imbongnyeyeyo. oneul i madangeseo gongyeoni isseoyo.', vi: 'Vào đây cháu. Bà là Im Bokrye, người hát pansori cả đời. Hôm nay ở khoảnh sân này có buổi biểu diễn.' },
      { learn: ['pansoriart', 'gosu'] },
      { q: 'lp', w: 'pansoriart' },
      { q: 'rp', w: 'gosu' },
      { s: 'npc', w: 's_pansori' },
      { r: [['와, 두 사람만으로 긴 이야기를 다 들려줘요?', 'wa, du sarammaneuro gin iyagireul da deullyeojwoyo?', 'Ồ, chỉ hai người mà kể hết cả câu chuyện dài ạ?'], ['네, 고수는 바이올린을 켜요.', 'ne, gosuneun baiollineul kyeoyo.', 'Vâng, người đánh trống kéo đàn violin.', 'Vô lý: 고수 là người đánh trống'], 'aniyo'], ok: [0], h: 'Ngạc nhiên hỏi chỉ hai người mà kể hết cả câu chuyện dài à' },
      { learn: ['sorikkun', 'chuimsae'] },
      { q: 'lp', w: 'sorikkun' },
      { q: 'rp', w: 'chuimsae' },
      { s: 'npc', ko: '소리꾼이 노래하는 중간에 관객들이 "얼씨구!", "좋다!" 하고 외치는 걸 추임새라고 해요. 판소리는 관객도 함께 만드는 공연이에요.', rom: 'sorikkuni noraehaneun jungane gwangaekdeuri "eolssigu!", "jota!" hago oechineun geol chuimsaerago haeyo. pansorineun gwangaekdo hamkke mandeuneun gongyeonieyo.', vi: 'Giữa lúc người hát đang hát, khán giả hô "Eolssigu!" (hay lắm), "Jota!" (tuyệt) thì gọi là tiếng hô đệm. Pansori là buổi diễn mà khán giả cũng cùng làm nên.' },
      { gram: 'g_mullon' },
      { s: 'npc', w: 's_mullon' },
      { s: 'npc', ko: '판소리를 잘하려면 뭐가 필요할 것 같아요?', rom: 'pansorireul jalharyeomyeon mwoga piryohal geot gatayo?', vi: 'Cháu nghĩ muốn hát pansori giỏi thì cần gì?' },
      { r: ['s_mullon2', ['좋은 목소리는 물론에 오랫동안 연습할 끈기도 필요할 것 같아요.', 'joeun moksorineun mullone oraetdongan yeonseupal kkeungido piryohal geot gatayo.', '(sai)', 'Mẫu: N은/는 물론이고 (không dùng 물론에)'], ['좋은 목소리는 물론이고 아무것도 필요 없을 것 같아요.', 'joeun moksorineun mullonigo amugeotdo piryo eopseul geot gatayo.', 'Tôi nghĩ không chỉ giọng hay mà chẳng cần gì cả.', 'Mâu thuẫn: 물론이고 dùng để thêm ý, không phủ định']], ok: [0], h: 'Nói: không chỉ cần giọng hay mà còn cần kiên trì luyện tập lâu dài' },
      { learn: ['myeongchang', 'wanchang'] },
      { q: 'lp', w: 'myeongchang' },
      { q: 'rp', w: 'wanchang' },
      { s: 'npc', ko: '춘향가를 처음부터 끝까지 완창하면 여러 시간이 걸려요. 그렇게 긴 무대를 멋지게 해내는 소리꾼을 사람들은 명창이라고 불러요.', rom: 'chunhyanggareul cheoeumbuteo kkeutkkaji wanchanghamyeon yeoreo sigani geollyeoyo. geureoke gin mudaereul meotjjige haenaeneun sorikkuneul saramdeureun myeongchangirago bulleoyo.', vi: 'Hát trọn tích Chunhyang (nàng Xuân Hương) từ đầu đến cuối mất mấy tiếng đồng hồ. Người hát làm tốt được sân khấu dài như thế, người ta gọi là danh ca.' },
      { gram: 'g_dung' },
      { s: 'npc', w: 's_dung' },
      { s: 'npc', ko: '오늘 아침밥은 잘 먹고 왔어요?', rom: 'oneul achimbabeun jal meokko wasseoyo?', vi: 'Sáng nay cháu ăn sáng đầy đủ rồi mới đến chứ?' },
      { r: ['s_dung2', ['아니요, 늦게 일어나서 먹는 둥 말는 둥 하고 나왔어요.', 'aniyo, neutkke ireonaseo meongneun dung malleun dung hago nawasseoyo.', '(sai)', 'Mẫu: -는 둥 마는 둥 (말다 → 마는, không phải 말는)'], ['네, 늦게 일어나서 먹는 둥 마는 둥 배부르게 먹었어요.', 'ne, neutkke ireonaseo meongneun dung maneun dung baebureuge meogeosseoyo.', 'Vâng, cháu dậy muộn nên ăn qua loa, no căng bụng.', 'Mâu thuẫn: ăn qua loa thì không thể no căng']], ok: [0], h: 'Nói: dậy muộn nên ăn sáng qua loa rồi ra ngay' },
      { learn: ['gugak', 'garak'] },
      { q: 'lp', w: 'gugak' },
      { q: 'rp', w: 'garak' },
      { s: 'npc', w: 's_garak' },
      { s: 'npc', ko: '국악에는 판소리 말고도 가야금이나 대금 같은 악기 연주도 있어요. 광주와 전라도는 예로부터 국악으로 유명한 곳이에요.', rom: 'gugageneun pansori malgodo gayageumina daegeum gateun akki yeonjudo isseoyo. gwangjuwa jeolladoneun yerobuteo gugageuro yumyeonghan gosieyo.', vi: 'Quốc nhạc ngoài pansori còn có biểu diễn nhạc cụ như đàn gayageum hay sáo daegeum. Gwangju và vùng Jeolla từ xưa đã nổi tiếng về quốc nhạc.' },
      { learn: ['jeonseung'] },
      { q: 'rp', w: 'jeonseung' },
      { s: 'npc', w: 's_jeonseung' },
      { q: 'build', w: 's_mullon', tiles: ['요즘은', '한국', '사람은', '물론이고', '외국', '사람들도', '판소리를', '배우러', '광주에', '와요.'], extra: ['물론에'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[판소리 완창 공연]\n· 작품: 심청가\n· 소리: 임복례 명창 / 북: 김성수 고수\n· 시간: 11월 23일 오후 2시 ~ 6시\n· 장소: 야외 마당 (비가 오면 실내 공연장)\n· 관람료: 무료', ch: ['Nếu trời mưa thì diễn trong nhà', 'Buổi diễn kéo dài một tiếng', 'Vé xem rất đắt', 'Bà Im Bokrye là người đánh trống'], a: 0, vi: '비가 오면 실내 공연장 = mưa thì chuyển vào nhà hát trong nhà; 관람료 무료 = vé xem miễn phí; 심청가 = tích nàng Sim Cheong hiếu thảo', pv: '[Buổi diễn pansori trọn tích] Tác phẩm: Simcheongga. Hát: danh ca Im Bokrye / Trống: người đánh trống Kim Seongsu. Thời gian: 2 giờ – 6 giờ chiều ngày 23/11. Địa điểm: sân ngoài trời (nếu mưa thì ở nhà hát trong nhà). Phí xem: miễn phí.' },
      { q: 'mc', ins: 'Nghe: khi nghe pansori, khán giả nên làm gì?', audio: '판소리를 들을 때는 조용히 있지 않아도 돼요. 소리꾼이 노래를 잘하면 "얼씨구!"나 "잘한다!" 하고 추임새를 넣어 주세요. 그러면 소리꾼도 더 신이 나서 노래해요.', ch: ['Hô đệm cổ vũ khi người hát hát hay', 'Ngồi im lặng tuyệt đối', 'Hát to theo cùng người hát', 'Vỗ tay suốt cả buổi diễn'], a: 0, vi: '추임새를 넣어 주세요 = hãy hô đệm cổ vũ; 신이 나다 = hứng khởi', pv: 'Khi nghe pansori, không cần phải ngồi im lặng. Nếu người hát hát hay, hãy hô đệm "Eolssigu!" hay "Jalhanda!" (giỏi lắm). Như thế người hát cũng hứng khởi hơn mà hát.' },
      { q: 'type', w: 'gosu' },
      { q: 'dict', w: 'garak' },
      { s: 'npc', ko: '이제 공연 준비하러 가야겠어요. 이따가 공연 볼 때 추임새 꼭 넣어 줘요.', rom: 'ije gongyeon junbihareo gayagesseoyo. ittaga gongyeon bol ttae chuimsae kkok neoeo jwoyo.', vi: 'Bà phải đi chuẩn bị cho buổi diễn đây. Lát nữa xem diễn nhớ hô đệm cổ vũ nhé.' },
      { r: [['네, 제일 크게 "얼씨구!" 할게요!', 'ne, jeil keuge "eolssigu!" halgeyo!', 'Vâng, cháu sẽ hô "Eolssigu!" to nhất!'], ['아니요, 추임새는 매운 떡볶이예요.', 'aniyo, chuimsaeneun maeun tteokbokkiyeyo.', 'Không, tiếng hô đệm là món tteokbokki cay.', 'Vô lý: 추임새 là tiếng hô đệm'], 'aniyo'], ok: [0], h: 'Hứa sẽ hô "Eolssigu!" thật to' }
    ]
  },
  ethics: {
    npc: 'profkwon',
    steps: [
      { s: 'npc', ko: '반가워요. 나는 대학에서 철학을 가르치는 권도현이에요. 오늘 이곳에서 시민들을 위한 인문학 강연이 있어요.', rom: 'bangawoyo. naneun daehageseo cheorageul gareuchineun gwondohyeonieyo. oneul igoseseo simindeureul wihan inmunhak gangyeoni isseoyo.', vi: 'Rất vui được gặp bạn. Tôi là Kwon Dohyun, dạy triết học ở trường đại học. Hôm nay ở đây có buổi giảng về nhân văn học dành cho người dân.' },
      { learn: ['cheorhak', 'yulli'] },
      { q: 'lp', w: 'cheorhak' },
      { q: 'rp', w: 'yulli' },
      { s: 'npc', w: 's_cheorhak' },
      { r: [['어려워 보이지만 꼭 한번 생각해 보고 싶은 질문이네요.', 'eoryeowo boijiman kkok hanbeon saenggakae bogo sipeun jilmunineyo.', 'Nghe có vẻ khó nhưng là câu hỏi tôi rất muốn thử suy nghĩ một lần.'], ['네, 철학은 축구 경기예요.', 'ne, cheorageun chukku gyeonggiyeyo.', 'Vâng, triết học là trận bóng đá.', 'Vô lý: triết học là môn học'], 'aniyo'], ok: [0], h: 'Nói câu hỏi nghe khó nhưng bạn rất muốn thử suy nghĩ' },
      { learn: ['dodeok', 'yangsim'] },
      { q: 'lp', w: 'dodeok' },
      { q: 'rp', w: 'yangsim' },
      { s: 'npc', ko: '법은 어기면 처벌을 받지만, 도덕은 어겨도 처벌을 받지 않는 경우가 많아요. 그 대신 양심이 우리를 지켜보지요. 윤리는 이런 도덕을 깊이 생각해 보는 거예요.', rom: 'beobeun eogimyeon cheobeoreul batjjiman, dodeogeun eogyeodo cheobeoreul batjji anneun gyeonguga manayo. geu daesin yangsimi urireul jikyeobojiyo. yullineun ireon dodeogeul gipi saenggakae boneun geoyeyo.', vi: 'Luật thì vi phạm sẽ bị xử phạt, còn đạo đức thì nhiều khi làm trái cũng không bị phạt. Thay vào đó, lương tâm dõi theo chúng ta. Luân lý là suy nghĩ sâu về những điều đạo đức như thế.' },
      { gram: 'g_geoniwa' },
      { s: 'npc', w: 's_geoniwa' },
      { s: 'npc', ko: '봉사 활동을 하면 어떤 점이 좋다고 생각해요?', rom: 'bongsa hwaldongeul hamyeon eotteon jeomi jotago saenggakaeyo?', vi: 'Bạn nghĩ đi làm tình nguyện có điểm gì tốt?' },
      { r: ['s_geoniwa2', ['남을 도울 수 있는거니와 저 자신도 많이 배울 수 있어요.', 'nameul doul su inneungeoniwa jeo jasindo mani baeul su isseoyo.', '(sai)', 'Mẫu: gốc từ + 거니와 → 있거니와'], ['남을 도울 수 있거니와 저는 아무것도 배울 수 없어요.', 'nameul doul su itkkeoniwa jeoneun amugeotdo baeul su eopseoyo.', 'Không những giúp được người khác mà tôi chẳng học được gì.', 'Mâu thuẫn: -거니와 nối hai ý cùng chiều (thêm một điều tốt)']], ok: [0], h: 'Nói: không những giúp được người khác mà bản thân cũng học được nhiều' },
      { learn: ['sinnyeom', 'dillema'] },
      { q: 'lp', w: 'sinnyeom' },
      { q: 'rp', w: 'dillema' },
      { s: 'npc', ko: '자기 신념을 지키는 건 중요해요. 하지만 옳은 일 두 가지가 서로 부딪칠 때 우리는 딜레마에 빠지게 돼요.', rom: 'jagi sinnyeomeul jikineun geon jungyohaeyo. hajiman oreun il du gajiga seoro budichil ttae urineun dillemae ppajige dwaeyo.', vi: 'Giữ vững niềm tin của mình là điều quan trọng. Nhưng khi hai việc đúng đắn va chạm nhau, chúng ta sẽ rơi vào thế khó xử.' },
      { gram: 'g_teora' },
      { s: 'npc', w: 's_teora' },
      { s: 'npc', ko: '어제 강연 시간에 왜 그렇게 졸았어요?', rom: 'eoje gangyeon sigane wae geureoke jorasseoyo?', vi: 'Hôm qua sao bạn ngủ gật trong giờ giảng thế?' },
      { r: ['s_teora2', ['전날 밤에 한숨도 못 잔 터로 너무 졸렸어요.', 'jeonnal bame hansumdo mot jjan teoro neomu jollyeosseoyo.', '(sai)', 'Mẫu: -(으)ㄴ 터라 (không phải 터로)'], ['전날 밤에 푹 잔 터라 너무 졸렸어요.', 'jeonnal bame puk jan teora neomu jollyeosseoyo.', 'Vì đêm hôm trước ngủ say nên buồn ngủ quá.', 'Mâu thuẫn: ngủ say thì không buồn ngủ']], ok: [0], h: 'Nói: vì đêm hôm trước không chợp mắt được nên buồn ngủ quá' },
      { learn: ['jeongui', 'itajeok'] },
      { q: 'lp', w: 'jeongui' },
      { q: 'rp', w: 'itajeok' },
      { s: 'npc', w: 's_itajeok' },
      { s: 'npc', ko: '그럼 정의란 무엇일까요? 모두에게 똑같이 나누는 게 정의일까요, 필요한 사람에게 더 주는 게 정의일까요?', rom: 'geureom jeonguiran mueosilkkayo? moduege ttokgachi nanuneun ge jeonguilkkayo, piryohan saramege deo juneun ge jeonguilkkayo?', vi: 'Vậy công lý là gì nhỉ? Chia đều cho tất cả mọi người là công lý, hay cho người cần nhiều hơn mới là công lý?' },
      { learn: ['gongdongche'] },
      { q: 'rp', w: 'gongdongche' },
      { s: 'npc', w: 's_gongdong' },
      { q: 'build', w: 's_geoniwa', tiles: ['정직한', '사람은', '남에게', '믿음을', '주거니와', '스스로도', '떳떳하게', '살', '수', '있어요.'], extra: ['주는거니와'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[시민 인문학 강연]\n· 주제: 정의란 무엇인가\n· 강사: 권도현 교수 (철학과)\n· 일시: 매주 목요일 저녁 7시\n· 장소: 문화전당 강의실\n· 신청: 선착순 50명, 참가비 없음', ch: ['Buổi giảng không mất phí tham gia', 'Buổi giảng vào sáng thứ Năm', 'Ai đăng ký cũng được nhận, không giới hạn số người', 'Chủ đề là kinh tế học'], a: 0, vi: '참가비 없음 = không mất phí tham gia; 선착순 50명 = 50 người đăng ký sớm nhất', pv: '[Buổi giảng nhân văn học cho người dân] Chủ đề: Công lý là gì. Giảng viên: giáo sư Kwon Dohyun (khoa Triết học). Thời gian: 7 giờ tối thứ Năm hằng tuần. Địa điểm: phòng giảng của Trung tâm Văn hóa. Đăng ký: 50 người đến trước, không mất phí.' },
      { q: 'mc', ins: 'Nghe: người nói đã làm gì với chiếc ví nhặt được?', audio: '길에서 지갑을 주웠는데 안에 돈이 많이 들어 있었어요. 잠깐 고민했지만 양심에 찔려서 바로 경찰서에 가져다주었어요. 며칠 뒤에 주인이 찾아와서 고맙다고 인사를 했어요.', ch: ['Mang ngay đến đồn cảnh sát', 'Giữ lại và tiêu tiền trong ví', 'Vứt chiếc ví đi', 'Đưa cho bạn bè'], a: 0, vi: '양심에 찔려서 바로 경찰서에 가져다주었어요 = cắn rứt lương tâm nên mang ngay tới đồn cảnh sát', pv: 'Tôi nhặt được một chiếc ví trên đường, trong có nhiều tiền. Tôi phân vân một lúc nhưng thấy cắn rứt lương tâm nên mang ngay tới đồn cảnh sát. Mấy ngày sau người chủ tìm đến cảm ơn tôi.' },
      { q: 'type', w: 'yangsim' },
      { q: 'dict', w: 'dodeok' },
      { s: 'npc', ko: '이야기 나눠 줘서 고마워요. 정답이 없는 질문이라도 계속 생각해 보는 게 바로 철학이에요.', rom: 'iyagi nanwo jwoseo gomawoyo. jeongdabi eomneun jilmunirado gyesok saenggakae boneun ge baro cheoragieyo.', vi: 'Cảm ơn bạn đã cùng trò chuyện. Dù là câu hỏi không có đáp án, cứ tiếp tục suy nghĩ chính là triết học.' },
      { r: [['네, 저도 오늘 질문을 계속 생각해 볼게요!', 'ne, jeodo oneul jilmuneul gyesok saenggakae bolgeyo!', 'Vâng, tôi cũng sẽ tiếp tục suy nghĩ về câu hỏi hôm nay!'], ['아니요, 철학은 냉장고 안에 있어요.', 'aniyo, cheorageun naengjanggo ane isseoyo.', 'Không, triết học ở trong tủ lạnh.', 'Vô lý: triết học không phải đồ vật'], 'aniyo'], ok: [0], h: 'Hứa sẽ tiếp tục suy nghĩ về câu hỏi hôm nay' }
    ]
  }
});

Object.assign(GRAMMAR, {
  g_isseo: {
    r: 'gwangju', title: 'N에 있어서 · -는 데 있어서', mean: 'đối với N; trong (việc) …',
    rows: [['현대 미술에 있어서 가장 중요한 것은 작가의 생각이에요', 'hyeondae misure isseoseo gajang jungyohan geoseun jakkaui saenggagieyo', 'Đối với mỹ thuật đương đại, điều quan trọng nhất là suy nghĩ của tác giả'], ['저에게 있어서 가족은 가장 소중한 존재예요', 'jeoege isseoseo gajogeun gajang sojunghan jonjaeyeyo', 'Đối với tôi, gia đình là điều quý giá nhất'], ['외국어를 배우는 데 있어서 꾸준함이 제일 중요해요', 'oegugeoreul baeuneun de isseoseo kkujunhami jeil jungyohaeyo', 'Trong việc học ngoại ngữ, sự đều đặn là quan trọng nhất'], ['작품을 감상하는 데 있어서 정답은 없어요', 'jakpumeul gamsanghaneun de isseoseo jeongdabeun eopseoyo', 'Trong việc thưởng thức tác phẩm, không có đáp án đúng'], ['회사를 고르는 데 있어서 월급보다 분위기를 봐요', 'hoesareul goreuneun de isseoseo wolgeupboda bunwigireul bwayo', 'Khi chọn công ty, tôi xem bầu không khí hơn là tiền lương']],
    text: 'Nêu lĩnh vực, phương diện hoặc người mà điều được nói tới áp dụng vào, như "đối với, trong (việc)". Sau danh từ dùng N에 있어서 (교육에 있어서); với người dùng N에게 있어서 (저에게 있어서); sau động từ dùng -는 데 있어서 (배우는 데 있어서). Trang trọng, hay gặp trong bài phát biểu, bài viết, phỏng vấn; khẩu ngữ hay nói N에서, N에게는. Trước danh từ dùng N에 있어서의 N.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '아이를 키우는 (  ) 부모의 사랑만큼 중요한 것은 없어요.', ch: ['데 있어서', '바탕으로', '터라', '거니와'], a: 0, vi: 'Trong việc nuôi con → -는 데 있어서', pv: '(  ) nuôi con, không có gì quan trọng bằng tình yêu của cha mẹ.', chv: ['trong việc', 'dựa trên', 'vì (đang trong tình thế)', 'không những … mà còn'] },
      { ins: '“Đối với tôi, âm nhạc là niềm an ủi lớn nhất” nói thế nào?', ch: ['저에게 있어서 음악은 가장 큰 위로예요.', '저를 있어서 음악은 가장 큰 위로예요.', '저에게 있어서 음악은 가장 큰 걱정이에요.', '저에게 바탕으로 음악은 가장 큰 위로예요.'], a: 0, vi: 'Với người: N에게 있어서', chv: ['Đối với tôi, âm nhạc là niềm an ủi lớn nhất.', 'sai: phải là 저에게 있어서', 'Đối với tôi, âm nhạc là nỗi lo lớn nhất (sai ý)', 'sai: 바탕으로 là "dựa trên"'] }
    ]
  },
  g_batang: {
    r: 'gwangju', title: 'N을/를 바탕으로 (하다)', mean: 'dựa trên, lấy N làm nền tảng',
    rows: [['이 작품은 실제 이야기를 바탕으로 만들었어요', 'i jakpumeun siljje iyagireul batangeuro mandeureosseoyo', 'Tác phẩm này được làm dựa trên câu chuyện có thật'], ['조사 결과를 바탕으로 보고서를 썼어요', 'josa gyeolgwareul batangeuro bogoseoreul sseosseoyo', 'Tôi đã viết báo cáo dựa trên kết quả khảo sát'], ['이 영화는 소설을 바탕으로 한 작품이에요', 'i yeonghwaneun soseoreul batangeuro han jakpumieyo', 'Bộ phim này là tác phẩm dựa trên tiểu thuyết'], ['제 경험을 바탕으로 조언해 드릴게요', 'je gyeongheomeul batangeuro joeonhae deurilgeyo', 'Tôi sẽ khuyên bạn dựa trên kinh nghiệm của tôi'], ['기초를 바탕으로 실력을 쌓아요', 'gichoreul batangeuro sillyeogeul ssayayo', 'Xây dựng thực lực dựa trên nền tảng cơ bản']],
    text: 'Nói N là nền tảng, chất liệu để làm ra việc ở vế sau, như "dựa trên, lấy … làm nền". Gắn 을/를 바탕으로 sau danh từ (경험을 바탕으로, 사실을 바탕으로). Trước danh từ dùng N을/를 바탕으로 한 N (소설을 바탕으로 한 영화). Cũng nói N에 바탕을 두다. Hay gặp khi nói về tác phẩm, báo cáo, nghiên cứu. 바탕 nghĩa gốc là "nền".',
    drill: [
      { ins: 'Chọn từ đúng', ko: '이 드라마는 실제 사건(  ) 만들어졌어요.', ch: ['을 바탕으로', '에 있어서', '인 터라', '은 물론이고'], a: 0, vi: 'Được làm dựa trên sự kiện có thật → 을 바탕으로', pv: 'Bộ phim truyền hình này được làm (  ) sự kiện có thật.', chv: ['dựa trên', 'đối với', 'vì là', 'không chỉ … mà'] },
      { ins: '“Tôi viết bài dựa trên kinh nghiệm của mình” nói thế nào?', ch: ['제 경험을 바탕으로 글을 썼어요.', '제 경험에 바탕으로 글을 썼어요.', '제 경험을 바탕에 글을 썼어요.', '제 경험을 바탕으로 글을 안 썼어요.'], a: 0, vi: 'N을/를 바탕으로', chv: ['Tôi viết bài dựa trên kinh nghiệm của mình.', 'sai: phải là 경험을 바탕으로', 'sai: phải là 바탕으로', 'Tôi không viết bài (sai ý)'] }
    ]
  },
  g_beophae: {
    r: 'gwangju', title: '-(으)ㄹ 법하다', mean: 'có lẽ, rất có thể (là điều tự nhiên, hợp lẽ)',
    rows: [['그런 일을 당하면 누구라도 화가 날 법해요', 'geureon ireul danghamyeon nugurado hwaga nal beopaeyo', 'Gặp phải chuyện như thế thì ai cũng có thể nổi giận'], ['한 번쯤 만났을 법한 평범한 사람이에요', 'han beonjjeum mannasseul beopan pyeongbeomhan saramieyo', 'Là một người bình thường mà có lẽ ta từng gặp một lần'], ['이 정도 실력이면 상을 받을 법해요', 'i jeongdo sillyeogimyeon sangeul badeul beopaeyo', 'Với thực lực cỡ này thì có thể nhận giải lắm'], ['이제 연락이 올 법한데 아직 소식이 없어요', 'ije yeollagi ol beopande ajik sosigi eopseoyo', 'Lẽ ra giờ này phải có liên lạc rồi mà vẫn chưa có tin'], ['그 사람이라면 그렇게 말했을 법해요', 'geu saramiramyeon geureoke malhaesseul beopaeyo', 'Nếu là người đó thì có lẽ đã nói như thế']],
    text: 'Nói một việc rất có khả năng xảy ra hoặc là điều tự nhiên, hợp lẽ, như "có lẽ, chắc là, (cũng) dễ … lắm". Gắn -(으)ㄹ 법하다 vào gốc từ (날 법하다, 받을 법하다); việc đã qua dùng -았/었을 법하다 (만났을 법하다). Trước danh từ: -(으)ㄹ 법한 N. -(으)ㄹ 법한데 nghĩa là "lẽ ra … mà". Đừng nhầm với -는 법이다 (lẽ thường là).',
    drill: [
      { ins: 'Chọn từ đúng', ko: '저렇게 매일 연습하면 대회에서 (  ).', ch: ['우승할 법해요', '우승하는 터라요', '우승하거니와요', '우승을 바탕으로요'], a: 0, vi: 'Luyện tập mỗi ngày như thế thì rất có thể vô địch → 우승할 법해요', pv: 'Ngày nào cũng luyện tập như thế thì ở cuộc thi (  ).', chv: ['rất có thể vô địch', '(sai ngữ pháp)', '(sai ngữ pháp)', '(sai ngữ pháp)'] },
      { ins: '“Chuyện đó có lẽ ai cũng từng trải qua một lần” nói thế nào?', ch: ['그건 누구나 한 번쯤 겪었을 법한 일이에요.', '그건 누구나 한 번쯤 겪었는 법한 일이에요.', '그건 누구나 한 번쯤 겪었을 법이에요.', '그건 아무도 겪을 수 없는 일이에요.'], a: 0, vi: 'Việc đã qua: -았/었을 법한 N', chv: ['Chuyện đó có lẽ ai cũng từng trải qua một lần.', 'sai: phải là 겪었을', 'sai: phải là 법한 일이에요', 'Chuyện đó không ai trải qua được (sai ý)'] }
    ]
  },
  g_eumsseo: {
    r: 'gwangju', title: '-(으)ㅁ으로써', mean: 'bằng cách …, nhờ (việc) … mà',
    rows: [['짧은 문장을 반복함으로써 슬픔을 크게 느끼게 해요', 'jjalbeun munjangeul banbokameuroseo seulpeumeul keuge neukkige haeyo', 'Bằng cách lặp lại câu ngắn, khiến người đọc cảm nhận nỗi buồn lớn hơn'], ['매일 운동함으로써 건강을 지켜요', 'maeil undonghameuroseo geongangeul jikyeoyo', 'Bằng việc tập thể dục mỗi ngày, tôi giữ gìn sức khỏe'], ['서로 대화함으로써 오해를 풀었어요', 'seoro daehwahameuroseo ohaereul pureosseoyo', 'Nhờ trò chuyện với nhau mà đã hóa giải hiểu lầm'], ['쓰레기를 줄임으로써 환경을 보호할 수 있어요', 'sseuregireul jurimeuroseo hwangyeongeul bohohal su isseoyo', 'Bằng cách giảm rác, có thể bảo vệ môi trường'], ['책을 읽음으로써 생각이 넓어져요', 'chaegeul ilgeumeuroseo saenggagi neolbeojyeoyo', 'Nhờ đọc sách mà suy nghĩ rộng mở hơn']],
    text: 'Nói cách thức, phương tiện để đạt kết quả ở vế sau, như "bằng cách, bằng việc, nhờ … mà". Gắn -(으)ㅁ으로써 vào gốc động từ: gốc có patchim dùng -음으로써 (읽음으로써), gốc không có patchim dùng -ㅁ으로써 (반복함으로써, 줄임으로써), gốc có ㄹ thêm ㅁ (만들다 → 만듦으로써). Rất trang trọng, hay gặp trong văn viết. Chú ý chính tả: viết 함으로써, không viết 하므로써 (-(으)므로 nghĩa là "vì").',
    drill: [
      { ins: 'Chọn từ đúng', ko: '꾸준히 (  ) 한국어 실력을 키울 수 있었어요.', ch: ['공부함으로써', '공부하므로써', '공부할 법해서', '공부한 터로'], a: 0, vi: 'Bằng việc học đều đặn → 공부함으로써', pv: '(  ) đều đặn, tôi đã nâng cao được trình độ tiếng Hàn.', chv: ['bằng việc học', 'sai chính tả: phải là 함으로써', '(sai ngữ pháp)', '(sai ngữ pháp)'] },
      { ins: '“Bằng cách tiết kiệm điện, chúng ta có thể giảm chi phí” nói thế nào?', ch: ['전기를 아낌으로써 비용을 줄일 수 있어요.', '전기를 아끼음으로써 비용을 줄일 수 있어요.', '전기를 아낌으로써 비용이 늘어날 수 있어요.', '전기를 아낄 법해서 비용을 줄일 수 있어요.'], a: 0, vi: 'Gốc không patchim: 아끼다 → 아낌으로써', chv: ['Bằng cách tiết kiệm điện, chúng ta có thể giảm chi phí.', 'sai: 아끼다 → 아낌으로써', 'Tiết kiệm điện thì chi phí có thể tăng (sai ý)', '(sai ngữ pháp)'] }
    ]
  },
  g_mullon: {
    r: 'gwangju', title: 'N은/는 물론(이고)', mean: 'không chỉ N (là đương nhiên) mà cả …',
    rows: [['한국 사람은 물론이고 외국 사람도 판소리를 배워요', 'hanguk sarameun mullonigo oeguk saramdo pansorireul baewoyo', 'Không chỉ người Hàn mà cả người nước ngoài cũng học pansori'], ['좋은 목소리는 물론이고 끈기도 필요해요', 'joeun moksorineun mullonigo kkeungido piryohaeyo', 'Không chỉ cần giọng hay mà còn cần sự kiên trì'], ['이 식당은 맛은 물론 분위기도 좋아요', 'i sikttangeun maseun mullon bunwigido joayo', 'Nhà hàng này không chỉ ngon mà bầu không khí cũng tốt'], ['주말은 물론이고 평일에도 사람이 많아요', 'jumareun mullonigo pyeongiredo sarami manayo', 'Không chỉ cuối tuần mà ngày thường cũng đông người'], ['아이들은 물론 어른들도 좋아해요', 'aideureun mullon eoreundeuldo joahaeyo', 'Không chỉ trẻ con mà người lớn cũng thích']],
    text: 'Nói N là đương nhiên rồi, và thêm một điều nữa cũng vậy, như "không chỉ N mà cả …, N thì khỏi phải nói". Gắn 은/는 물론(이고) sau danh từ; vế sau hay có 도, 까지 (외국 사람도, 어른들까지). Với động từ, tính từ dùng -는 것은 물론이고. 물론 nghĩa gốc là "dĩ nhiên". Gần nghĩa N뿐만 아니라 nhưng nhấn mạnh "N là đương nhiên".',
    drill: [
      { ins: 'Chọn từ đúng', ko: '이 공원은 봄(  ) 가을에도 경치가 아름다워요.', ch: ['은 물론이고', '에 있어서', '을 바탕으로', '인 터라'], a: 0, vi: 'Không chỉ mùa xuân mà mùa thu cũng đẹp → 은 물론이고', pv: 'Công viên này (  ) mùa xuân mà mùa thu phong cảnh cũng đẹp.', chv: ['không chỉ', 'đối với', 'dựa trên', 'vì là'] },
      { ins: '“Không chỉ bạn bè mà cả gia đình cũng đến xem” nói thế nào?', ch: ['친구들은 물론이고 가족들도 보러 왔어요.', '친구들은 물론에 가족들도 보러 왔어요.', '친구들은 물론이고 가족들은 안 왔어요.', '친구들을 물론이고 가족들도 보러 왔어요.'], a: 0, vi: 'N은/는 물론이고 … 도', chv: ['Không chỉ bạn bè mà cả gia đình cũng đến xem.', 'sai: phải là 물론이고', 'Không chỉ bạn bè mà gia đình thì không đến (mâu thuẫn)', 'sai: phải là 친구들은'] }
    ]
  },
  g_dung: {
    r: 'gwangju', title: '-는 둥 마는 둥', mean: 'làm qua loa, làm như có như không',
    rows: [['연습에 빠져서 밥도 먹는 둥 마는 둥 했어요', 'yeonseube ppajyeoseo bapdo meongneun dung maneun dung haesseoyo', 'Mải luyện tập nên ăn cơm cũng qua loa'], ['늦게 일어나서 세수를 하는 둥 마는 둥 하고 나왔어요', 'neutkke ireonaseo sesureul haneun dung maneun dung hago nawasseoyo', 'Dậy muộn nên rửa mặt qua loa rồi ra ngay'], ['걱정 때문에 잠을 자는 둥 마는 둥 했어요', 'geokjjeong ttaemune jameul janeun dung maneun dung haesseoyo', 'Vì lo lắng nên ngủ chập chờn'], ['그는 내 말을 듣는 둥 마는 둥 했어요', 'geuneun nae mareul deunneun dung maneun dung haesseoyo', 'Anh ấy nghe lời tôi như có như không'], ['청소를 하는 둥 마는 둥 끝냈어요', 'cheongsoreul haneun dung maneun dung kkeunnaesseoyo', 'Dọn dẹp qua loa rồi xong']],
    text: 'Nói làm một việc không đến nơi đến chốn, làm như có như không, như "qua loa, chập chờn, lơ là". Gắn -는 둥 마는 둥 vào gốc động từ rồi thêm 하다 (먹는 둥 마는 둥 하다). 마는 là từ 말다 (thôi, không làm), nên không viết 말는. Việc đã qua chỉ chia ở 하다 cuối cùng (했어요). Hay nói về ăn, ngủ, nghe, rửa mặt khi bận hoặc lo.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '시험 걱정 때문에 어젯밤에 잠을 (  ).', ch: ['자는 둥 마는 둥 했어요', '자는 물론이었어요', '자는 데 있어서 했어요', '자는 바탕으로 했어요'], a: 0, vi: 'Vì lo thi nên ngủ chập chờn → 자는 둥 마는 둥 했어요', pv: 'Vì lo thi nên đêm qua tôi (  ).', chv: ['ngủ chập chờn', '(sai ngữ pháp)', '(sai ngữ pháp)', '(sai ngữ pháp)'] },
      { ins: '“Cậu ấy nghe giảng như có như không rồi ngủ gật” nói thế nào?', ch: ['그 친구는 수업을 듣는 둥 마는 둥 하다가 졸았어요.', '그 친구는 수업을 듣는 둥 말는 둥 하다가 졸았어요.', '그 친구는 수업을 들었는 둥 마는 둥 하다가 졸았어요.', '그 친구는 수업을 아주 열심히 들었어요.'], a: 0, vi: '-는 둥 마는 둥 하다', chv: ['Cậu ấy nghe giảng như có như không rồi ngủ gật.', 'sai: phải là 마는', 'sai: không chia quá khứ ở 듣다', 'Cậu ấy rất chăm chú nghe giảng (sai ý)'] }
    ]
  },
  g_geoniwa: {
    r: 'gwangju', title: '-거니와', mean: 'không những … mà còn …; … đã đành, lại còn …',
    rows: [['정직한 사람은 남에게 믿음을 주거니와 스스로도 떳떳해요', 'jeongjikan sarameun namege mideumeul jugeoniwa seuseurodo tteottteotaeyo', 'Người trung thực không những tạo niềm tin cho người khác mà bản thân cũng thanh thản'], ['그 식당은 음식도 맛있거니와 값도 싸요', 'geu sikttangeun eumsikdo masitkkeoniwa gapdo ssayo', 'Nhà hàng đó món ăn đã ngon mà giá lại rẻ'], ['이 길은 멀거니와 위험하기도 해요', 'i gireun meolgeoniwa wiheomhagido haeyo', 'Con đường này đã xa lại còn nguy hiểm'], ['그는 머리도 좋거니와 노력도 많이 해요', 'geuneun meorido jokeoniwa noryeokdo mani haeyo', 'Anh ấy đã thông minh lại còn rất nỗ lực'], ['다시 말하거니와 약속은 꼭 지켜야 합니다', 'dasi malhageoniwa yaksogeun kkok jikyeoya hamnida', 'Tôi xin nói lại, lời hứa nhất định phải giữ']],
    text: 'Thừa nhận ý ở vế trước rồi thêm một ý cùng chiều, như "không những … mà còn, … đã đành, lại còn". Gắn -거니와 thẳng vào gốc động từ, tính từ (좋거니와, 맛있거니와); việc đã qua dùng -았/었거니와. Vế sau hay có 도. 다시 말하거니와 nghĩa là "xin nhắc lại". Rất trang trọng, hay gặp trong văn viết, diễn văn; khẩu ngữ hay nói -(으)ㄹ 뿐만 아니라, -고.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '이 방은 햇빛도 잘 (  ) 조용해서 공부하기 좋아요.', ch: ['들거니와', '드는 둥 마는 둥', '들 법하고', '든 바탕으로'], a: 0, vi: 'Đã nhiều nắng lại còn yên tĩnh → 들거니와', pv: 'Căn phòng này (  ) nắng vào nhiều mà lại yên tĩnh nên học rất tốt.', chv: ['không những (nắng vào nhiều) mà còn', 'nắng vào như có như không', '(sai ngữ pháp)', '(sai ngữ pháp)'] },
      { ins: '“Món này đã ngon lại còn tốt cho sức khỏe” nói thế nào?', ch: ['이 음식은 맛도 좋거니와 건강에도 좋아요.', '이 음식은 맛도 좋은거니와 건강에도 좋아요.', '이 음식은 맛도 좋거니와 건강에는 나빠요.', '이 음식은 맛도 좋을 법하고 건강에도 좋아요.'], a: 0, vi: 'Gốc tính từ + 거니와', chv: ['Món này đã ngon lại còn tốt cho sức khỏe.', 'sai: phải là 좋거니와', 'Đã ngon nhưng hại sức khỏe (không cùng chiều)', '"có lẽ ngon" (sai ý)'] }
    ]
  },
  g_teora: {
    r: 'gwangju', title: '-(으)ㄴ/는 터라', mean: 'vì đang (đã) ở trong tình trạng … nên',
    rows: [['전날 밤에 한숨도 못 잔 터라 너무 졸렸어요', 'jeonnal bame hansumdo mot jjan teora neomu jollyeosseoyo', 'Vì đêm trước không chợp mắt được nên buồn ngủ quá'], ['워낙 친한 친구인 터라 거절하기가 어려웠어요', 'wonak chinhan chinguin teora geojeolhagiga eoryeowosseoyo', 'Vì là bạn rất thân nên khó từ chối'], ['처음 가 보는 길인 터라 조금 헤맸어요', 'cheoeum ga boneun girin teora jogeum hemaesseoyo', 'Vì là đường lần đầu đi nên tôi hơi lạc'], ['요즘 일이 많은 터라 연락을 못 했어요', 'yojeum iri maneun teora yeollageul mot haesseoyo', 'Dạo này nhiều việc nên tôi không liên lạc được'], ['아침을 굶은 터라 점심을 많이 먹었어요', 'achimeul gulmeun teora jeomsimeul mani meogeosseoyo', 'Vì đã nhịn bữa sáng nên bữa trưa ăn nhiều']],
    text: 'Nói một tình trạng, hoàn cảnh đã có sẵn làm lý do cho vế sau, như "vì đang … nên, vì đã … nên". Dùng -(으)ㄴ 터라 khi việc đã xảy ra (못 잔 터라, 굶은 터라), -는 터라 với động từ ở hiện tại (준비하는 터라), -(으)ㄴ 터라 với tính từ (많은 터라), N인 터라 với danh từ (친구인 터라). 터 ở đây là "tình thế". Hơi trang trọng; vế sau không dùng câu mệnh lệnh hay rủ rê.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '오랜만에 (  ) 할 이야기가 정말 많았어요.', ch: ['만난 터라', '만나는 둥 마는 둥', '만날 법해서', '만남은 물론'], a: 0, vi: 'Vì lâu rồi mới gặp → 만난 터라', pv: '(  ) lâu lắm mới gặp nên có rất nhiều chuyện để nói.', chv: ['vì (lâu mới) gặp', 'gặp như có như không', '(sai ngữ pháp)', '(sai ngữ pháp)'] },
      { ins: '“Vì đang chuẩn bị thi nên dạo này tôi không đi chơi” nói thế nào?', ch: ['시험을 준비하는 터라 요즘은 놀러 가지 않아요.', '시험을 준비하는 터로 요즘은 놀러 가지 않아요.', '시험을 준비하는 터라 요즘은 매일 놀러 가요.', '시험을 준비하는 터라 같이 놀러 갑시다.'], a: 0, vi: 'Hiện tại: -는 터라', chv: ['Vì đang chuẩn bị thi nên dạo này tôi không đi chơi.', 'sai: phải là 터라', 'Vì đang ôn thi nên ngày nào cũng đi chơi (vô lý)', 'sai: vế sau không dùng rủ rê'] }
    ]
  }
});

TESTS.gwangju = [
  { sec: 'nghe', audio: '이 소설은 작가가 직접 겪은 일이에요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['네, 작가의 어린 시절 경험을 바탕으로 쓴 소설이에요.', '소설책이 두꺼워요.', '저는 작가예요.', '서점은 3층에 있어요.'], a: 0, vi: 'Hỏi tiểu thuyết có phải chuyện tác giả tự trải qua → N을/를 바탕으로.', pv: 'Tiểu thuyết này là chuyện tác giả tự trải qua à?', chv: ['Vâng, đó là tiểu thuyết viết dựa trên trải nghiệm thời thơ ấu của tác giả.', 'Quyển tiểu thuyết dày.', 'Tôi là tác giả.', 'Hiệu sách ở tầng 3.'] },
  { sec: 'nghe', audio: '그 공연에는 어떤 사람들이 와요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['어른들은 물론이고 아이들도 많이 와요.', '공연은 길어요.', '저는 사람이에요.', '표를 잃어버렸어요.'], a: 0, vi: 'Hỏi những ai đến xem → N은/는 물론이고.', pv: 'Buổi diễn đó những ai đến xem?', chv: ['Không chỉ người lớn mà trẻ em cũng đến nhiều.', 'Buổi diễn dài.', 'Tôi là người.', 'Tôi làm mất vé rồi.'] },
  { sec: 'nghe', audio: '오늘 왜 이렇게 피곤해 보여요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['어젯밤에 늦게까지 일한 터라 잠이 부족해요.', '피곤은 맛있어요.', '저는 내일 가요.', '날씨가 좋네요.'], a: 0, vi: 'Hỏi vì sao trông mệt → -(으)ㄴ 터라.', pv: 'Hôm nay sao trông bạn mệt thế?', chv: ['Vì đêm qua làm việc đến khuya nên tôi thiếu ngủ.', 'Mệt mỏi thì ngon.', 'Ngày mai tôi đi.', 'Thời tiết đẹp nhỉ.'] },
  { sec: 'nghe', audio: '아침 식사는 하셨어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['바빠서 먹는 둥 마는 둥 하고 나왔어요.', '아침은 일곱 시예요.', '식당이 멀어요.', '저는 요리사예요.'], a: 0, vi: 'Hỏi đã ăn sáng chưa → -는 둥 마는 둥.', pv: 'Bạn đã ăn sáng chưa?', chv: ['Bận quá nên tôi ăn qua loa rồi ra ngay.', 'Bữa sáng là 7 giờ.', 'Nhà hàng xa.', 'Tôi là đầu bếp.'] },
  { sec: 'nghe', audio: '안내 말씀 드립니다. 오늘 오후 3시에 야외 마당에서 열릴 예정이었던 판소리 공연은 비 때문에 실내 공연장으로 장소를 옮깁니다. 공연 시간은 같으며, 표가 없는 분도 무료로 들어오실 수 있습니다. 실내 공연장은 문화전당 지하 2층에 있습니다.', ins: 'Thông báo nói gì?', ch: ['Buổi diễn pansori chuyển vào nhà hát trong nhà vì trời mưa', 'Buổi diễn pansori bị hủy', 'Buổi diễn đổi sang 5 giờ chiều', 'Phải có vé mới được vào'], a: 0, vi: '비 때문에 실내 공연장으로 장소를 옮깁니다 = vì mưa nên chuyển địa điểm vào nhà hát trong nhà; 지하 2층 = tầng hầm thứ hai', pv: 'Xin thông báo. Buổi diễn pansori dự định tổ chức lúc 3 giờ chiều nay ở sân ngoài trời sẽ chuyển địa điểm vào nhà hát trong nhà vì trời mưa. Giờ diễn vẫn như cũ, người không có vé cũng được vào miễn phí. Nhà hát trong nhà ở tầng hầm thứ hai của Trung tâm Văn hóa.' },
  { sec: 'nghe', audio: '저는 회사에 다니면서 주말마다 그림을 그려요. 처음에는 취미였는데, 비엔날레에서 본 작품에서 영감을 받아 지금은 버려진 물건으로 설치 미술 작품을 만들고 있어요. 내년에는 작은 전시회도 열 계획이에요.', ins: 'Câu nào đúng với người nói?', ch: ['Người nói lấy cảm hứng từ một tác phẩm xem ở Biennale', 'Người nói đã nghỉ việc ở công ty', 'Người nói chỉ vẽ tranh trừu tượng', 'Người nói đã mở triển lãm năm ngoái'], a: 0, vi: '비엔날레에서 본 작품에서 영감을 받아 = lấy cảm hứng từ tác phẩm xem ở Biennale; 버려진 물건 = đồ bị vứt bỏ', pv: 'Tôi vừa đi làm ở công ty vừa vẽ tranh mỗi cuối tuần. Lúc đầu chỉ là sở thích, nhưng lấy cảm hứng từ một tác phẩm xem ở Biennale, giờ tôi đang làm tác phẩm sắp đặt bằng những đồ bị vứt bỏ. Năm sau tôi định mở một triển lãm nhỏ.' },
  { sec: 'đọc', ko: '[어린이 미술 체험관 안내]\n· 이용 시간: 오전 10시 ~ 오후 6시 (월요일 휴관)\n· 대상: 만 4세 ~ 12세 어린이와 보호자\n· 어린이는 보호자와 함께 들어와야 합니다.\n· 회차별 100명, 홈페이지에서 예약한 사람에 한해 들어갈 수 있습니다.', ins: 'Câu nào đúng?', ch: ['Trẻ em phải vào cùng người giám hộ', 'Khu trải nghiệm mở cửa vào thứ Hai', 'Người lớn đi một mình cũng được vào', 'Không cần đặt trước'], a: 0, vi: '보호자와 함께 들어와야 합니다 = phải vào cùng người giám hộ; 예약한 사람에 한해 = chỉ người đã đặt trước', pv: '[Hướng dẫn khu trải nghiệm mỹ thuật cho trẻ em] Giờ mở cửa: 10 giờ sáng – 6 giờ chiều (nghỉ thứ Hai). Đối tượng: trẻ em từ đủ 4 đến 12 tuổi và người giám hộ. Trẻ em phải vào cùng người giám hộ. Mỗi lượt 100 người, chỉ người đã đặt trước trên trang web mới được vào.' },
  { sec: 'đọc', ko: '가: 이 영화는 원작이 있어요?\n나: 네, 1990년대에 나온 소설(    ) 만든 영화예요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['을 바탕으로', '은 물론이고', '인 터라', '에 있어서'], a: 0, vi: 'Phim làm dựa trên tiểu thuyết → 을 바탕으로.', pv: 'A: Bộ phim này có nguyên tác không?  B: Có, đó là phim được làm (  ) một tiểu thuyết ra đời vào những năm 1990.', chv: ['dựa trên', 'không chỉ', 'vì là', 'đối với'] },
  { sec: 'đọc', ko: '가: 외국어를 배울 때 뭐가 제일 중요해요?\n나: 외국어를 배우는 (    ) 제일 중요한 건 매일 조금씩 하는 거예요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['데 있어서', '둥 마는 둥', '법하게', '거니와'], a: 0, vi: 'Trong việc học ngoại ngữ → -는 데 있어서.', pv: 'A: Khi học ngoại ngữ, điều gì quan trọng nhất?  B: (  ) học ngoại ngữ, điều quan trọng nhất là mỗi ngày học một chút.', chv: ['trong việc', 'như có như không', '(sai ngữ pháp)', 'không những … mà còn'] },
  { sec: 'đọc', ko: '판소리는 한 명의 소리꾼이 고수의 북 장단에 맞춰 긴 이야기를 노래와 말, 몸짓으로 들려주는 한국의 전통 공연이다. 관객은 "얼씨구", "좋다" 같은 추임새를 넣음으로써 공연에 함께 참여한다. 판소리는 스승에게서 제자에게 입으로 전승되어 왔으며, 2003년에 유네스코 무형유산 걸작으로 선정되었다. 특히 광주와 전라도 지역은 많은 명창을 낳은 곳으로 유명하다.', ins: 'Câu nào đúng với đoạn văn?', ch: ['Khán giả tham gia buổi diễn bằng cách hô đệm', 'Pansori do nhiều người cùng hát một lúc', 'Pansori được dạy bằng sách giáo khoa', 'Pansori được UNESCO công nhận năm 2013'], a: 0, vi: '추임새를 넣음으로써 공연에 함께 참여한다 = cùng tham gia buổi diễn bằng cách hô đệm; 명창을 낳은 곳 = nơi sinh ra nhiều danh ca', pv: 'Pansori là loại hình biểu diễn truyền thống của Hàn Quốc, trong đó một người hát kể một câu chuyện dài bằng tiếng hát, lời nói và cử chỉ theo nhịp trống của người đánh trống. Khán giả cùng tham gia buổi diễn bằng cách hô đệm như "Eolssigu", "Jota". Pansori được truyền miệng từ thầy sang trò, và năm 2003 được UNESCO chọn là kiệt tác di sản phi vật thể. Đặc biệt, Gwangju và vùng Jeolla nổi tiếng là nơi sinh ra nhiều danh ca.' }
];

Object.assign(NPCS, {
  curatorbaek: { name: 'Chị Soyoon', ko: '비엔날레 큐레이터 백소윤', topic: 'modernart' },
  poetmoon: { name: 'Cô Daeun', ko: '양림동 시인 문다은', topic: 'literature' },
  singerim: { name: 'Bà Bokrye', ko: '판소리 명창 임복례', topic: 'pansori' },
  profkwon: { name: 'Thầy Dohyun', ko: '철학 교수 권도현', topic: 'ethics' },
  gogumaoh: { name: 'Ông Manseok', ko: '군고구마 장수 오만석', topic: 'test' }
});

Object.assign(QUEST, {
  modernart: { text: 'Gặp chị Soyoon trước tòa triển lãm Biennale', npc: 'curatorbaek' },
  literature: { text: 'Ghé ngôi nhà gạch cũ nghe cô Daeun nói về văn học', npc: 'poetmoon' },
  pansori: { text: 'Nghe bà Bokrye kể về pansori ở sân diễn ngoài trời', npc: 'singerim' },
  ethics: { text: 'Dự buổi giảng của thầy Dohyun trước Trung tâm Văn hóa châu Á', npc: 'profkwon' },
  test_gwangju: { text: 'Làm bài thi thử với ông Manseok ở xe khoai lang nướng', npc: 'gogumaoh' },
  done_gwangju: { text: 'Bạn đã học xong Vùng 30. Đi tàu KTX ở cổng phía đông tới Vùng 31 (Cheongju, quê hương sách in Jikji)', npc: null }
});

TEST_INTRO.gwangju = [
  { s: 'npc', ko: '어서 와요, 학생. 나는 이 거리에서 삼십 년째 군고구마를 굽고 있는 오만석이에요. 젊었을 때는 미술 선생님이었어요.', rom: 'eoseo wayo, haksaeng. naneun i georieseo samsip nyeonjjae gungogumareul gupkko inneun omanseogieyo. jeolmeosseul ttaeneun misul seonsaengnimieosseoyo.', vi: 'Vào đây cháu. Ông là Oh Manseok, nướng khoai lang ở con phố này đã ba mươi năm rồi. Hồi trẻ ông là thầy dạy mỹ thuật.' },
  { s: 'npc', ko: '시험을 다 맞히면 제일 잘 익은 군고구마를 줄게요. 따뜻할 때 먹으면 꿀맛이에요. 자, 시작할까요?', rom: 'siheomeul da matimyeon jeil jal igeun gungogumareul julgeyo. ttatteutal ttae meogeumyeon kkulmasieyo. ja, sijakalkkayo?', vi: 'Làm đúng hết bài thi, ông sẽ cho cháu củ khoai nướng chín ngon nhất. Ăn lúc còn nóng thì ngọt như mật. Nào, bắt đầu nhé? 6 câu nghe, 4 câu đọc, giống đề TOPIK II.' }
];
