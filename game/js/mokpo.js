// Hàn Du Ký — Vùng 32: Mokpo, thành phố cảng giữa mùa đông (TOPIK 5, vùng 5). Ngoại giao và quan hệ quốc tế, xã hội đa văn hóa, biển và nghề cá, lịch sử cận đại
REGIONS.mokpo = { n: 32, lv: 5, name: 'Mokpo thành phố cảng giữa mùa đông', ko: '한겨울 항구 도시 목포', short: 'Mokpo', topics: ['diplomacy', 'multiculture', 'ocean', 'modernhistory'], test: 'captainmo', explore: 'mokpocity', spawn: [130, 640] };
REGION_ORDER.push('mokpo');
Object.assign(TOPIC_NAME, { diplomacy: 'Ngoại giao và quan hệ quốc tế', multiculture: 'Xã hội đa văn hóa', ocean: 'Biển và nghề cá', modernhistory: 'Lịch sử cận đại', mokpocity: 'Khám phá Mokpo' });
Object.assign(TOPIC_KO, { diplomacy: '외교와 국제 관계', multiculture: '다문화 사회', ocean: '해양과 수산업', modernhistory: '근대 역사', mokpocity: '목포 항구와 유달산' });

Object.assign(W, {
  // ── Ngoại giao và quan hệ quốc tế ──
  oegyo: { ko: '외교', rom: 'oegyo', vi: 'Ngoại giao (quan hệ, đối thoại giữa các nước)', t: 'diplomacy', ic: 'i:mpdiplomacy' },
  oegyogwan: { ko: '외교관', rom: 'oegyogwan', vi: 'Nhà ngoại giao', t: 'diplomacy', ic: 'i:mpdiplomat' },
  daesagwan: { ko: '대사관', rom: 'daesagwan', vi: 'Đại sứ quán', t: 'diplomacy', ic: 'i:mpembassy' },
  hyeopsang: { ko: '협상', rom: 'hyeopsang', vi: 'Đàm phán, thương lượng (협상하다 = đàm phán)', t: 'diplomacy', ic: 'i:mpnegotiate' },
  gugik: { ko: '국익', rom: 'gugik', vi: 'Lợi ích quốc gia', t: 'diplomacy', ic: 'i:mpinterest' },
  gukjegigu: { ko: '국제기구', rom: 'gukjjegigu', vi: 'Tổ chức quốc tế (như Liên Hợp Quốc)', t: 'diplomacy', ic: 'i:mporg' },
  joyak: { ko: '조약', rom: 'joyak', vi: 'Hiệp ước (조약을 맺다 = ký kết hiệp ước)', t: 'diplomacy', ic: 'i:mptreaty' },
  bunjaeng: { ko: '분쟁', rom: 'bunjaeng', vi: 'Tranh chấp, xung đột (giữa các nước, các bên)', t: 'diplomacy', ic: 'i:mpdispute' },
  sugyo: { ko: '수교', rom: 'sugyo', vi: 'Thiết lập quan hệ ngoại giao (수교하다)', t: 'diplomacy', ic: 'i:mpties' },
  s_oegyo: { ko: '외교관은 다른 나라와 대화하면서 외교 문제를 풀어 가는 사람이에요.', rom: 'oegyogwaneun dareun narawa daehwahamyeonseo oegyo munjereul pureo ganeun saramieyo.', vi: 'Nhà ngoại giao là người vừa đối thoại với nước khác vừa gỡ rối các vấn đề ngoại giao.', t: 'diplomacy' },
  s_jieonjeong: { ko: '협상이 늦어질지언정 우리 국민에게 불리한 조건은 받아들일 수 없었어요.', rom: 'hyeopsangi neujeojiljjieonjeong uri gungminege bullihan jogeoneun badadeuril su eopseosseoyo.', vi: 'Thà để đàm phán chậm lại chứ không thể chấp nhận điều kiện bất lợi cho người dân nước mình.', t: 'diplomacy' },
  s_jieonjeong2: { ko: '시간이 걸릴지언정 서로 믿을 수 있는 약속을 해야 해요.', rom: 'sigani geolliljjieonjeong seoro mideul su inneun yaksogeul haeya haeyo.', vi: 'Thà mất thời gian chứ phải đưa ra lời hứa mà hai bên tin được.', t: 'diplomacy' },
  s_goseoya: { ko: '두 나라 대표는 밤새 협상을 하고서야 겨우 합의했어요.', rom: 'du nara daepyoneun bamsae hyeopsangeul hagoseoya gyeou habuihaesseoyo.', vi: 'Đại diện hai nước phải đàm phán suốt đêm rồi mới khó khăn lắm đạt được thỏa thuận.', t: 'diplomacy' },
  s_goseoya2: { ko: '여러 해 동안 대화를 하고서야 문제가 풀렸어요.', rom: 'yeoreo hae dongan daehwareul hagoseoya munjega pullyeosseoyo.', vi: 'Phải đối thoại suốt nhiều năm rồi vấn đề mới được gỡ.', t: 'diplomacy' },
  s_bunjaeng: { ko: '두 나라는 오랜 분쟁을 끝내고 평화 조약을 맺었어요.', rom: 'du naraneun oraen bunjaengeul kkeunnaego pyeonghwa joyageul maejeosseoyo.', vi: 'Hai nước đã chấm dứt cuộc tranh chấp lâu dài và ký hiệp ước hòa bình.', t: 'diplomacy' },
  s_sugyo: { ko: '한국과 베트남은 1992년에 수교했어요. 지금은 서로에게 아주 가까운 나라가 되었어요.', rom: 'hangukkwa beteunameun cheongubaekgusibinyeone sugyohaesseoyo. jigeumeun seoroege aju gakkaun naraga doeeosseoyo.', vi: 'Hàn Quốc và Việt Nam thiết lập quan hệ ngoại giao năm 1992. Giờ hai nước đã trở nên rất gần gũi với nhau.', t: 'diplomacy' },

  // ── Xã hội đa văn hóa ──
  damunhwasahoe: { ko: '다문화 사회', rom: 'damunhwa sahoe', vi: 'Xã hội đa văn hóa (nhiều người từ các nền văn hóa khác nhau cùng chung sống)', t: 'multiculture', ic: 'i:mpmulti' },
  gyeolhoniminja: { ko: '결혼 이민자', rom: 'gyeolhon iminja', vi: 'Người nhập cư theo diện kết hôn (lấy chồng, vợ Hàn rồi sang Hàn sống)', t: 'multiculture', ic: 'i:mpmarriage' },
  ijunodongja: { ko: '이주 노동자', rom: 'iju nodongja', vi: 'Lao động nhập cư (người nước ngoài sang làm việc)', t: 'multiculture', ic: 'i:mpworker' },
  munhwachunggyeok: { ko: '문화 충격', rom: 'munhwa chunggyeok', vi: 'Sốc văn hóa (bỡ ngỡ khi gặp văn hóa quá khác mình)', t: 'multiculture', ic: 'i:mpshock' },
  chabyeol: { ko: '차별', rom: 'chabyeol', vi: 'Sự phân biệt đối xử (차별하다, 차별을 받다 = bị phân biệt đối xử)', t: 'multiculture', ic: 'i:mpdiscrim' },
  eoneojangbyeok: { ko: '언어 장벽', rom: 'eoneo jangbyeok', vi: 'Rào cản ngôn ngữ', t: 'multiculture', ic: 'i:mpbarrier' },
  ijungeoneo: { ko: '이중 언어', rom: 'ijung eoneo', vi: 'Song ngữ (nói được hai thứ tiếng)', t: 'multiculture', ic: 'i:mpbilingual' },
  jeongchesseong: { ko: '정체성', rom: 'jeongchesseong', vi: 'Bản sắc, bản thể (cảm nhận mình là ai, thuộc về đâu)', t: 'multiculture', ic: 'i:mpidentity' },
  gongjon: { ko: '공존', rom: 'gongjon', vi: 'Sự chung sống, cùng tồn tại (공존하다)', t: 'multiculture', ic: 'i:mpcoexist' },
  s_damunhwa: { ko: '요즘 한국은 결혼 이민자를 비롯해 여러 나라에서 온 사람들이 함께 사는 다문화 사회가 되었어요.', rom: 'yojeum hangugeun gyeolhon iminjareul birotae yeoreo naraeseo on saramdeuri hamkke saneun damunhwa sahoega doeeosseoyo.', vi: 'Ngày nay Hàn Quốc đã trở thành xã hội đa văn hóa, nơi người từ nhiều nước cùng chung sống, trong đó có người nhập cư theo diện kết hôn.', t: 'multiculture' },
  s_lsera: { ko: '처음 한국에 왔을 때는 실수할세라 말 한마디도 조심스럽게 했어요.', rom: 'cheoeum hanguge wasseul ttaeneun silsuhalssera mal hanmadido josimseureopge haesseoyo.', vi: 'Lúc mới đến Hàn Quốc, vì sợ mắc lỗi nên một câu nói chị cũng nói thật dè dặt.', t: 'multiculture' },
  s_lsera2: { ko: '딸이 친구들에게 놀림을 받을세라 걱정을 많이 하셨겠어요.', rom: 'ttari chingudeurege nollimeul badeulssera geokjjeongeul mani hasyeotkkesseoyo.', vi: 'Chắc chị đã rất lo vì sợ con gái bị bạn bè trêu chọc.', t: 'multiculture' },
  s_motji: { ko: '지금 우리 센터의 결혼 이민자들은 한국 사람 못지않게 한국어를 잘해요.', rom: 'jigeum uri senteoui gyeolhon iminjadeureun hanguk saram motjjianke hangugeoreul jalhaeyo.', vi: 'Giờ đây những người nhập cư theo diện kết hôn ở trung tâm chị nói tiếng Hàn giỏi không kém người Hàn.', t: 'multiculture' },
  s_motji2: { ko: '한국어 못지않게 베트남어도 잘할 것 같아요.', rom: 'hangugeo motjjianke beteunameodo jalhal geot gatayo.', vi: 'Chắc bé nói tiếng Việt cũng giỏi không kém tiếng Hàn.', t: 'multiculture' },
  s_ijung: { ko: '이중 언어로 자란 아이들은 두 나라의 문화를 이해하면서 자기만의 정체성을 만들어 가요.', rom: 'ijung eoneoro jaran aideureun du naraui munhwareul ihaehamyeonseo jagimanui jeongchesseongeul mandeureo gayo.', vi: 'Những đứa trẻ lớn lên song ngữ vừa hiểu văn hóa của hai nước vừa dần hình thành bản sắc riêng của mình.', t: 'multiculture' },
  s_gongjon: { ko: '서로 다른 문화를 존중할 때 진짜 공존이 시작돼요.', rom: 'seoro dareun munhwareul jonjunghal ttae jinjja gongjoni sijakdwaeyo.', vi: 'Khi tôn trọng những nền văn hóa khác nhau thì sự chung sống thật sự mới bắt đầu.', t: 'multiculture' },

  // ── Biển và nghề cá ──
  haeyang: { ko: '해양', rom: 'haeyang', vi: 'Biển cả, đại dương (từ Hán Hàn, dùng trong văn viết: 해양 자원 = tài nguyên biển)', t: 'ocean', ic: 'i:mpocean' },
  susanmul: { ko: '수산물', rom: 'susanmul', vi: 'Thủy sản, hải sản (cá, tôm, sò, rong biển…)', t: 'ocean', ic: 'i:mpseafood' },
  eomin: { ko: '어민', rom: 'eomin', vi: 'Ngư dân', t: 'ocean', ic: 'i:mpfisher' },
  eohoengnyang: { ko: '어획량', rom: 'eohoengnyang', vi: 'Sản lượng đánh bắt (cá, hải sản)', t: 'ocean', ic: 'i:mpcatch' },
  yangsik: { ko: '양식', rom: 'yangsik', vi: 'Nuôi trồng thủy sản (김 양식 = nuôi rong biển). Chú ý: 양식 còn có nghĩa khác là "món Âu"', t: 'ocean', ic: 'i:mpfarm' },
  namhoek: { ko: '남획', rom: 'namhoek', vi: 'Đánh bắt quá mức, khai thác bừa bãi', t: 'ocean', ic: 'i:mpoverfish' },
  suon: { ko: '수온', rom: 'suon', vi: 'Nhiệt độ nước', t: 'ocean', ic: 'i:mptemp' },
  jeokjo: { ko: '적조', rom: 'jeokjjo', vi: 'Thủy triều đỏ (tảo sinh sôi quá nhiều làm nước biển đỏ, cá chết)', t: 'ocean', ic: 'i:mpredtide' },
  haeyangsseuregi: { ko: '해양 쓰레기', rom: 'haeyang sseuregi', vi: 'Rác thải biển', t: 'ocean', ic: 'i:mptrash' },
  s_haeyang: { ko: '한국은 삼면이 바다로 둘러싸여 있어서 해양에서 나는 수산물이 아주 다양해요.', rom: 'hangugeun sammyeoni badaro dulleossayeo isseoseo haeyangeseo naneun susanmuri aju dayanghaeyo.', vi: 'Hàn Quốc có ba mặt giáp biển nên hải sản từ biển rất phong phú.', t: 'ocean' },
  s_lakmallak: { ko: '새벽에 나간 어선들은 해가 질락 말락 할 때 항구로 돌아와요.', rom: 'saebyeoge nagan eoseondeureun haega jillak mallak hal ttae hangguro dorawayo.', vi: 'Những chiếc tàu cá ra khơi từ sáng sớm trở về cảng khi mặt trời vừa sắp lặn.', t: 'ocean' },
  s_lakmallak2: { ko: '아니요, 해가 뜰락 말락 할 때 도착했어요.', rom: 'aniyo, haega tteullak mallak hal ttae dochakaesseoyo.', vi: 'Chưa ạ, cháu đến lúc mặt trời vừa sắp mọc.', t: 'ocean' },
  s_lbaeneun: { ko: '어린 물고기까지 다 잡아 버릴 바에는 차라리 오늘은 그물을 내리지 않는 게 나아요.', rom: 'eorin mulkkogikkaji da jaba beoril baeneun charari oneureun geumureul naeriji anneun ge naayo.', vi: 'Thà hôm nay không thả lưới còn hơn là bắt sạch cả cá con.', t: 'ocean' },
  s_lbaeneun2: { ko: '몸에 나쁜 약을 쓸 바에는 차라리 조금 덜 키우는 게 나아요.', rom: 'mome nappeun yageul sseul baeneun charari jogeum deol kiuneun ge naayo.', vi: 'Thà nuôi ít đi một chút còn hơn dùng thuốc hại sức khỏe.', t: 'ocean' },
  s_suon: { ko: '여름에 수온이 너무 올라가면 적조가 생겨서 물고기가 떼로 죽기도 해요.', rom: 'yeoreume suoni neomu ollagamyeon jeokjjoga saenggyeoseo mulkkogiga ttero jukkido haeyo.', vi: 'Mùa hè, nếu nhiệt độ nước lên quá cao thì sinh ra thủy triều đỏ, có khi cá chết hàng đàn.', t: 'ocean' },
  s_sseuregi: { ko: '사람들이 버린 해양 쓰레기는 결국 물고기 몸속으로 들어가 다시 우리 밥상에 올라와요.', rom: 'saramdeuri beorin haeyang sseuregineun gyeolguk mulkkogi momssogeuro deureoga dasi uri bapssange ollawayo.', vi: 'Rác thải biển do con người vứt đi rốt cuộc vào bụng cá rồi lại quay về mâm cơm của chúng ta.', t: 'ocean' },

  // ── Lịch sử cận đại ──
  gaehang: { ko: '개항', rom: 'gaehang', vi: 'Mở cửa cảng (cho tàu buôn nước ngoài ra vào)', t: 'modernhistory', ic: 'i:mpopenport' },
  geundaehwa: { ko: '근대화', rom: 'geundaehwa', vi: 'Hiện đại hóa, cận đại hóa (đổi mới theo kiểu thời cận đại)', t: 'modernhistory', ic: 'i:mpmodern' },
  singminji: { ko: '식민지', rom: 'singminji', vi: 'Thuộc địa', t: 'modernhistory', ic: 'i:mpcolony' },
  sutal: { ko: '수탈', rom: 'sutal', vi: 'Sự cướp đoạt, bóc lột (lấy đi của cải bằng sức mạnh)', t: 'modernhistory', ic: 'i:mpexploit' },
  dongnibundong: { ko: '독립운동', rom: 'dongnibundong', vi: 'Phong trào đấu tranh giành độc lập', t: 'modernhistory', ic: 'i:mpindep' },
  gwangbok: { ko: '광복', rom: 'gwangbok', vi: 'Giải phóng, khôi phục độc lập (Hàn Quốc: 15/8/1945, ngày 광복절)', t: 'modernhistory', ic: 'i:mpliberation' },
  geonchungmul: { ko: '건축물', rom: 'geonchungmul', vi: 'Công trình kiến trúc', t: 'modernhistory', ic: 'i:mpbuilding' },
  heunjeok: { ko: '흔적', rom: 'heunjeok', vi: 'Dấu vết', t: 'modernhistory', ic: 'i:mptrace' },
  gyohun: { ko: '교훈', rom: 'gyohun', vi: 'Bài học (rút ra từ việc đã qua)', t: 'modernhistory', ic: 'i:mplesson' },
  s_gaehang: { ko: '목포는 1897년에 개항한 뒤 빠르게 근대화된 항구 도시예요.', rom: 'mokponeun cheonpalbaekgusipchillyeone gaehanghan dwi ppareuge geundaehwadoen hanggu dosiyeyo.', vi: 'Mokpo là thành phố cảng mở cửa năm 1897 rồi nhanh chóng được hiện đại hóa.', t: 'modernhistory' },
  s_geonman: { ko: '농민들은 일 년 내내 땀 흘려 농사를 지었건만 쌀은 대부분 일본으로 실려 갔어요.', rom: 'nongmindeureun il lyeon naenae ttam heullyeo nongsareul jieotkkeonman ssareun daebubun ilboneuro sillyeo gasseoyo.', vi: 'Nông dân đổ mồ hôi làm ruộng quanh năm, vậy mà phần lớn gạo bị chở sang Nhật.', t: 'modernhistory' },
  s_geonman2: { ko: '아니요, 열심히 장사했건만 살림은 점점 어려워졌을 거예요.', rom: 'aniyo, yeolsimhi jangsahaetkkeonman sallimeun jeomjeom eoryeowojeosseul geoyeyo.', vi: 'Không, buôn bán chăm chỉ vậy mà cuộc sống chắc ngày càng khó khăn.', t: 'modernhistory' },
  s_semchigo: { ko: '오늘은 시간 여행을 하는 셈 치고 근대 거리를 천천히 걸어 봐요.', rom: 'oneureun sigan yeohaengeul haneun sem chigo geundae georireul cheoncheonhi georeo bwayo.', vi: 'Hôm nay ta cứ coi như đang du hành thời gian, thong thả dạo bước trên phố cận đại nhé.', t: 'modernhistory' },
  s_semchigo2: { ko: '아니요, 역사 공부를 하는 셈 치고 기꺼이 낼게요.', rom: 'aniyo, yeoksa gongbureul haneun sem chigo gikkeoi naelgeyo.', vi: 'Không ạ, coi như đi học lịch sử, em sẵn lòng trả.', t: 'modernhistory' },
  s_geonchuk: { ko: '이 붉은 벽돌 건축물은 원래 일본 영사관이었는데, 지금은 아픈 역사의 흔적을 보여 주는 역사관이 되었어요.', rom: 'i bulgeun byeokttol geonchungmureun wollae ilbon yeongsagwanieonneunde, jigeumeun apeun yeoksaui heunjeogeul boyeo juneun yeoksagwani doeeosseoyo.', vi: 'Công trình gạch đỏ này vốn là lãnh sự quán Nhật Bản, giờ đã thành bảo tàng lịch sử cho thấy dấu vết của một thời đau thương.', t: 'modernhistory' },
  s_gyohun: { ko: '역사를 배우는 건 과거에서 교훈을 얻어 같은 잘못을 되풀이하지 않기 위해서예요.', rom: 'yeoksareul baeuneun geon gwageoeseo gyohuneul eodeo gateun jalmoseul doepurihaji anki wihaeseoyeyo.', vi: 'Học lịch sử là để rút ra bài học từ quá khứ và không lặp lại sai lầm cũ.', t: 'modernhistory' },

  // ── Khám phá Mokpo (biển hiệu, đồ vật) ──
  mp_yudalsan: { ko: '유달산', rom: 'yudalsan', vi: 'Núi Yudal: ngọn núi đá nhỏ ngay giữa lòng Mokpo, trên đỉnh nhìn xuống bến cảng và các hòn đảo', t: 'mokpocity' },
  mp_yeoksagwan: { ko: '근대역사관', rom: 'geundae yeoksagwan', vi: 'Bảo tàng lịch sử cận đại Mokpo: tòa nhà gạch đỏ xây năm 1900, xưa là lãnh sự quán Nhật Bản', t: 'mokpocity' },
  mp_geoneomul: { ko: '건어물', rom: 'geoneomul', vi: 'Đồ khô biển: cá khô, mực khô, rong biển khô bày bán ở chợ cảng', t: 'mokpocity' },
  mp_sebalnakji: { ko: '세발낙지', rom: 'sebalnakji', vi: 'Bạch tuộc chân mảnh sống ở bãi bùn ven biển Mokpo, đặc sản nổi tiếng. 세 ở đây là "mảnh, nhỏ" (細), không phải số ba', t: 'mokpocity' },
  mp_hongeo: { ko: '홍어', rom: 'hongeo', vi: 'Cá đuối. Người Jeolla ăn cá đuối lên men, mùi khai rất nặng; món đặc sản đãi khách dịp lễ', t: 'mokpocity' },
  mp_keibeulka: { ko: '해상케이블카', rom: 'haesang keibeulka', vi: 'Cáp treo trên biển Mokpo: cabin bay qua núi Yudal rồi vượt mặt biển sang đảo Goha', t: 'mokpocity' },
  mp_mokpodaegyo: { ko: '목포대교', rom: 'mokpodaegyo', vi: 'Cầu Mokpo: cầu dây văng bắc qua cửa biển nối Mokpo với đảo Goha, đêm lên đèn rực rỡ', t: 'mokpocity' },
  mp_dongbaek: { ko: '동백꽃', rom: 'dongbaekkot', vi: 'Hoa trà mi (camellia): nở đỏ thắm giữa mùa đông ở miền Nam, khi cây khác đã trụi lá', t: 'mokpocity' },
  mp_dadohae: { ko: '다도해', rom: 'dadohae', vi: 'Vùng biển nhiều đảo: biển Tây Nam Hàn Quốc có hơn hai nghìn hòn đảo lớn nhỏ, nhìn từ Mokpo thấy rải rác khắp mặt biển', t: 'mokpocity' },
  mp_yujacha: { ko: '유자차', rom: 'yujacha', vi: 'Trà thanh yên (yuja): mứt quả yuja ngâm đường pha nước nóng, thức uống ấm mùa đông; miền Nam trồng nhiều yuja', t: 'mokpocity' },
  mp_yeogaekseon: { ko: '여객선', rom: 'yeogaekseon', vi: 'Tàu khách: tàu chở người từ bến Mokpo ra các đảo xa như Heuksan, Hong', t: 'mokpocity' },
  mp_gatbawi: { ko: '갓바위', rom: 'gatppawi', vi: 'Đá Gatbawi bên bờ biển: hai khối đá trông như người đội nón gat (mũ truyền thống), do gió và sóng bào mòn suốt hàng nghìn năm', t: 'mokpocity' },
  mp_gamauji: { ko: '가마우지', rom: 'gamauji', vi: 'Chim cốc: chim nước lông đen, lặn rất giỏi để bắt cá, hay đứng trên đá dang cánh phơi khô', t: 'mokpocity' }
});

Object.assign(TOPICS, {
  diplomacy: {
    npc: 'diplomatyoo',
    steps: [
      { s: 'npc', ko: '어서 오세요. 나는 삼십 년 동안 외교관으로 일하다가 지금은 대학에서 국제 관계를 가르치는 유선희예요. 바닷바람이 차니까 목도리를 단단히 해요.', rom: 'eoseo oseyo. naneun samsip nyeon dongan oegyogwaneuro ilhadaga jigeumeun daehageseo gukjje gwangyereul gareuchineun yuseonhuiyeyo. badatpparami chanikka mokdorireul dandanhi haeyo.', vi: 'Mời vào. Tôi là Yoo Seonhee, từng làm nhà ngoại giao ba mươi năm, giờ dạy quan hệ quốc tế ở trường đại học. Gió biển lạnh, quàng khăn cho chặt vào nhé.' },
      { learn: ['oegyo', 'oegyogwan'] },
      { q: 'lp', w: 'oegyo' },
      { q: 'rp', w: 'oegyogwan' },
      { s: 'npc', w: 's_oegyo' },
      { r: [['그럼 말 한마디가 정말 중요하겠네요!', 'geureom mal hanmadiga jeongmal jungyohagenneyo!', 'Vậy thì từng lời nói chắc là quan trọng lắm nhỉ!'], ['네, 외교관은 생선 가게예요.', 'ne, oegyogwaneun saengseon gageyeyo.', 'Vâng, nhà ngoại giao là cửa hàng cá.', 'Vô lý: nhà ngoại giao là một nghề, không phải cửa hàng'], 'aniyo'], ok: [0], h: 'Nói vậy thì từng lời nói chắc là quan trọng lắm' },
      { learn: ['daesagwan', 'hyeopsang'] },
      { q: 'lp', w: 'daesagwan' },
      { q: 'rp', w: 'hyeopsang' },
      { s: 'npc', ko: '나는 여러 나라의 한국 대사관에서 일했어요. 가장 어려운 일은 협상이었어요. 두 나라가 원하는 것이 서로 다르니까요.', rom: 'naneun yeoreo naraui hanguk daesagwaneseo ilhaesseoyo. gajang eoryeoun ireun hyeopsangieosseoyo. du naraga wonhaneun geosi seoro dareunikkayo.', vi: 'Tôi đã làm việc ở đại sứ quán Hàn Quốc tại nhiều nước. Việc khó nhất là đàm phán, vì điều hai nước mong muốn khác nhau.' },
      { gram: 'g_jieonjeong' },
      { s: 'npc', w: 's_jieonjeong' },
      { s: 'npc', ko: '협상이 너무 오래 걸리니까 그냥 빨리 서명하자는 사람도 있었어요. 학생이라면 어떻게 하겠어요?', rom: 'hyeopsangi neomu orae geollinikka geunyang ppalli seomyeonghajaneun saramdo isseosseoyo. haksaengiramyeon eotteoke hagesseoyo?', vi: 'Vì đàm phán kéo dài quá nên cũng có người bảo cứ ký nhanh cho xong. Nếu là bạn thì bạn sẽ làm thế nào?' },
      { r: ['s_jieonjeong2', ['시간이 걸리지언정 서로 믿을 수 있는 약속을 해야 해요.', 'sigani geollijieonjeong seoro mideul su inneun yaksogeul haeya haeyo.', '(sai)', 'Mẫu: -(으)ㄹ지언정 → 걸릴지언정'], ['시간이 걸릴지언정 아무 약속이나 빨리 해야 해요.', 'sigani geolliljjieonjeong amu yaksogina ppalli haeya haeyo.', 'Thà mất thời gian chứ phải hứa đại cho nhanh.', 'Mâu thuẫn: "thà mất thời gian" mà lại "hứa đại cho nhanh"']], ok: [0], h: 'Nói: thà mất thời gian chứ phải đưa ra lời hứa mà hai bên tin được' },
      { learn: ['gugik', 'gukjegigu'] },
      { q: 'lp', w: 'gugik' },
      { q: 'rp', w: 'gukjegigu' },
      { s: 'npc', ko: '외교의 첫 번째 목표는 국익을 지키는 거예요. 하지만 기후 변화처럼 한 나라만으로는 풀 수 없는 문제도 많아서 유엔 같은 국제기구에서 함께 이야기해요.', rom: 'oegyoui cheot beonjjae mokpyoneun gugigeul jikineun geoyeyo. hajiman gihu byeonhwacheoreom han naramaneuroneun pul su eomneun munjedo manaseo yuen gateun gukjjegigueseo hamkke iyagihaeyo.', vi: 'Mục tiêu đầu tiên của ngoại giao là bảo vệ lợi ích quốc gia. Nhưng có nhiều vấn đề như biến đổi khí hậu mà một nước không thể tự giải quyết, nên các nước cùng bàn bạc ở những tổ chức quốc tế như Liên Hợp Quốc.' },
      { gram: 'g_goseoya' },
      { s: 'npc', w: 's_goseoya' },
      { s: 'npc', ko: '두 이웃 나라가 바다 경계 때문에 오랫동안 다퉜어요. 여러 해 동안 대화한 끝에 문제가 풀렸대요. 이 이야기를 한 문장으로 말해 볼래요?', rom: 'du iut naraga bada gyeonggye ttaemune oraettongan datwosseoyo. yeoreo hae dongan daehwahan kkeute munjega pullyeotdaeyo. i iyagireul han munjangeuro malhae bollaeyo?', vi: 'Hai nước láng giềng đã tranh cãi rất lâu vì đường ranh giới trên biển. Nghe nói sau nhiều năm đối thoại thì vấn đề mới được gỡ. Bạn thử nói chuyện này bằng một câu nhé?' },
      { r: ['s_goseoya2', ['여러 해 동안 대화를 했고서야 문제가 풀렸어요.', 'yeoreo hae dongan daehwareul haetkkoseoya munjega pullyeosseoyo.', '(sai)', 'Mẫu: gốc động từ + 고서야 (không chia quá khứ) → 하고서야'], ['대화를 한 번도 하지 않고서야 문제가 풀렸어요.', 'daehwareul han beondo haji ankoseoya munjega pullyeosseoyo.', 'Mãi không đối thoại lần nào rồi vấn đề mới được gỡ.', 'Sai ý: câu chuyện nói hai nước đã đối thoại nhiều năm']], ok: [0], h: 'Nói: phải đối thoại nhiều năm rồi vấn đề mới được gỡ' },
      { learn: ['joyak', 'bunjaeng'] },
      { q: 'lp', w: 'joyak' },
      { q: 'rp', w: 'bunjaeng' },
      { s: 'npc', w: 's_bunjaeng' },
      { s: 'npc', ko: '조약은 종이 몇 장이지만, 그 뒤에는 수많은 사람의 땀과 눈물이 있어요.', rom: 'joyageun jongi myeot jangijiman, geu dwieneun sumaneun saramui ttamgwa nunmuri isseoyo.', vi: 'Hiệp ước chỉ là vài tờ giấy, nhưng phía sau là mồ hôi và nước mắt của biết bao người.' },
      { learn: ['sugyo'] },
      { q: 'rp', w: 'sugyo' },
      { s: 'npc', w: 's_sugyo' },
      { q: 'build', w: 's_jieonjeong', tiles: ['협상이', '늦어질지언정', '우리', '국민에게', '불리한', '조건은', '받아들일', '수', '없었어요.'], extra: ['늦어지지언정'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[대사관 영사과 이용 안내]\n· 업무 시간: 월~금 오전 9시 ~ 오후 5시\n· 비자 신청은 홈페이지에서 먼저 예약해야 합니다.\n· 여권을 잃어버렸을 때는 가까운 경찰서에 신고한 뒤 영사과에 연락하세요.\n· 토요일과 일요일, 두 나라의 공휴일에는 쉽니다.', ch: ['Muốn xin visa phải đặt lịch trên trang web trước', 'Phòng lãnh sự làm việc cả thứ Bảy', 'Mất hộ chiếu thì không cần báo cảnh sát', 'Ngày lễ của hai nước vẫn làm việc'], a: 0, vi: '홈페이지에서 먼저 예약해야 합니다 = phải đặt lịch trước trên trang web; 경찰서에 신고한 뒤 = sau khi trình báo đồn cảnh sát', pv: '[Hướng dẫn sử dụng phòng lãnh sự đại sứ quán] Giờ làm việc: thứ Hai – thứ Sáu, 9 giờ sáng – 5 giờ chiều. Xin visa phải đặt lịch trước trên trang web. Khi mất hộ chiếu, hãy trình báo đồn cảnh sát gần nhất rồi liên lạc với phòng lãnh sự. Nghỉ thứ Bảy, Chủ nhật và ngày lễ của hai nước.' },
      { q: 'mc', ins: 'Nghe: cuối cùng các sinh viên công bố điều gì?', audio: '오늘 목포에서 한국, 베트남, 일본의 대학생들이 모여 모의 국제회의를 열었습니다. 학생들은 사흘 동안 바다 환경을 주제로 토론한 끝에, 바다 쓰레기를 함께 줄이자는 약속을 발표했습니다.', ch: ['Lời hứa cùng nhau giảm rác thải biển', 'Kế hoạch xây một bến cảng mới', 'Kết quả một cuộc thi bơi', 'Quyết định đóng cửa trường học'], a: 0, vi: '바다 쓰레기를 함께 줄이자는 약속을 발표했습니다 = đã công bố lời hứa cùng giảm rác thải biển; 모의 국제회의 = hội nghị quốc tế mô phỏng', pv: 'Hôm nay ở Mokpo, sinh viên đại học Hàn Quốc, Việt Nam và Nhật Bản đã tụ họp mở một hội nghị quốc tế mô phỏng. Sau ba ngày thảo luận về chủ đề môi trường biển, các bạn đã công bố lời hứa cùng nhau giảm rác thải biển.' },
      { q: 'type', w: 'daesagwan' },
      { q: 'dict', w: 'hyeopsang' },
      { s: 'npc', ko: '오늘 이야기 들어 줘서 고마워요. 외교도 결국은 사람과 사람이 마음을 여는 일이에요.', rom: 'oneul iyagi deureo jwoseo gomawoyo. oegyodo gyeolgugeun saramgwa sarami maeumeul yeoneun irieyo.', vi: 'Cảm ơn bạn hôm nay đã lắng nghe. Ngoại giao rốt cuộc cũng là việc con người mở lòng với nhau.' },
      { r: [['네, 저도 다른 나라 친구들을 더 이해하려고 노력할게요!', 'ne, jeodo dareun nara chingudeureul deo ihaeharyeogo noryeokalgeyo!', 'Vâng, tôi cũng sẽ cố gắng hiểu các bạn nước khác hơn!'], ['아니요, 외교는 아이스크림이에요.', 'aniyo, oegyoneun aiseukeurimieyo.', 'Không, ngoại giao là kem.', 'Vô lý: ngoại giao không phải món ăn'], 'aniyo'], ok: [0], h: 'Hứa sẽ cố gắng hiểu các bạn nước khác hơn' }
    ]
  },
  multiculture: {
    npc: 'mentorthu',
    steps: [
      { s: 'npc', ko: '어서 와요! 나는 베트남 하노이에서 온 응우옌 티 투예요. 한국 사람과 결혼해서 목포에 산 지 벌써 십오 년이 됐어요. 지금은 이 다문화가족지원센터에서 통역을 해요.', rom: 'eoseo wayo! naneun beteunam hanoieseo on eunguyen ti tuyeyo. hanguk saramgwa gyeolhonhaeseo mokpoe san ji beolsseo sibo nyeoni dwaesseoyo. jigeumeun i damunhwa gajok jiwon senteoeseo tongyeogeul haeyo.', vi: 'Vào đây em! Chị là Nguyễn Thị Thu đến từ Hà Nội, Việt Nam. Chị lấy chồng Hàn và sống ở Mokpo đã mười lăm năm rồi. Giờ chị làm phiên dịch ở trung tâm hỗ trợ gia đình đa văn hóa này.' },
      { learn: ['damunhwasahoe', 'gyeolhoniminja'] },
      { q: 'lp', w: 'damunhwasahoe' },
      { q: 'rp', w: 'gyeolhoniminja' },
      { s: 'npc', w: 's_damunhwa' },
      { r: [['그래서 시장에서도 여러 나라 말이 들리는군요!', 'geuraeseo sijangeseodo yeoreo nara mari deullineungunyo!', 'Thảo nào ở chợ cũng nghe thấy tiếng của nhiều nước!'], ['네, 다문화는 겨울 과일이에요.', 'ne, damunhwaneun gyeoul gwairieyo.', 'Vâng, đa văn hóa là trái cây mùa đông.', 'Vô lý: đa văn hóa không phải trái cây'], 'aniyo'], ok: [0], h: 'Nói thảo nào ở chợ cũng nghe thấy tiếng của nhiều nước' },
      { learn: ['ijunodongja', 'munhwachunggyeok'] },
      { q: 'lp', w: 'ijunodongja' },
      { q: 'rp', w: 'munhwachunggyeok' },
      { s: 'npc', ko: '이 근처 조선소와 고기잡이배에서 일하는 이주 노동자도 많아요. 처음 한국에 오면 누구나 문화 충격을 받아요. 나도 처음에는 사람들이 나이를 먼저 물어봐서 깜짝 놀랐어요.', rom: 'i geuncheo joseonsowa gogijabibaeeseo ilhaneun iju nodongjado manayo. cheoeum hanguge omyeon nuguna munhwa chunggyeogeul badayo. nado cheoeumeneun saramdeuri naireul meonjeo mureobwaseo kkamjjak nollasseoyo.', vi: 'Quanh đây cũng có nhiều lao động nhập cư làm ở xưởng đóng tàu và trên tàu cá. Mới đến Hàn Quốc thì ai cũng bị sốc văn hóa. Hồi đầu chị cũng giật mình vì người ta hỏi tuổi trước tiên.' },
      { gram: 'g_lsera' },
      { s: 'npc', w: 's_lsera' },
      { s: 'npc', ko: '우리 딸이 처음 초등학교에 들어갈 때 나는 어땠을 것 같아요?', rom: 'uri ttari cheoeum chodeunghakkyoe deureogal ttae naneun eottaesseul geot gatayo?', vi: 'Hồi con gái chị mới vào tiểu học, em đoán chị đã thế nào?' },
      { r: ['s_lsera2', ['딸이 친구들에게 놀림을 받는세라 걱정을 많이 하셨겠어요.', 'ttari chingudeurege nollimeul banneunsera geokjjeongeul mani hasyeotkkesseoyo.', '(sai)', 'Mẫu: -(으)ㄹ세라 → 받을세라'], ['딸이 친구들에게 놀림을 받을세라 아주 신나셨겠어요.', 'ttari chingudeurege nollimeul badeulssera aju sinnasyeotkkesseoyo.', 'Chắc chị đã rất phấn khởi vì sợ con bị bạn trêu chọc.', 'Vô lý: -(으)ㄹ세라 là lo sợ điều xấu, không đi với "phấn khởi"']], ok: [0], h: 'Đoán: chắc chị đã rất lo vì sợ con bị bạn bè trêu chọc' },
      { learn: ['chabyeol', 'eoneojangbyeok'] },
      { q: 'lp', w: 'chabyeol' },
      { q: 'rp', w: 'eoneojangbyeok' },
      { s: 'npc', ko: '말이 서툴다고 무시를 당하거나 차별을 받을 때가 가장 힘들었어요. 언어 장벽 때문에 병원에서 아이가 어디가 아픈지 설명하지 못한 적도 있어요.', rom: 'mari seotuldago musireul danghageona chabyeoreul badeul ttaega gajang himdeureosseoyo. eoneo jangbyeok ttaemune byeongwoneseo aiga eodiga apeunji seolmyeonghaji motan jeokdo isseoyo.', vi: 'Khó khăn nhất là khi bị coi thường hay bị phân biệt đối xử vì nói chưa sõi. Vì rào cản ngôn ngữ, đã có lần chị không giải thích được với bệnh viện là con mình đau ở đâu.' },
      { gram: 'g_motji' },
      { s: 'npc', w: 's_motji' },
      { s: 'npc', ko: '우리 딸은 집에서 나하고는 베트남어로, 아빠하고는 한국어로 이야기해요. 딸의 베트남어 실력이 어떨 것 같아요?', rom: 'uri ttareun jibeseo nahagoneun beteunameoro, appahagoneun hangugeoro iyagihaeyo. ttarui beteunameo sillyeogi eotteol geot gatayo?', vi: 'Con gái chị ở nhà nói tiếng Việt với chị, nói tiếng Hàn với bố. Em đoán tiếng Việt của bé thế nào?' },
      { r: ['s_motji2', ['한국어 못지않은 베트남어도 잘할 것 같아요.', 'hangugeo motjjianeun beteunameodo jalhal geot gatayo.', '(sai)', 'Mẫu: N 못지않게 + động từ (không phải 못지않은)'], ['한국어 못지않게 베트남어는 한마디도 못할 것 같아요.', 'hangugeo motjjianke beteunameoneun hanmadido motal geot gatayo.', 'Chắc bé không nói được câu tiếng Việt nào, không kém tiếng Hàn.', 'Mâu thuẫn: 못지않게 = không kém, mà lại "không nói được câu nào"']], ok: [0], h: 'Đoán: chắc bé nói tiếng Việt cũng giỏi không kém tiếng Hàn' },
      { learn: ['ijungeoneo', 'jeongchesseong'] },
      { q: 'lp', w: 'ijungeoneo' },
      { q: 'rp', w: 'jeongchesseong' },
      { s: 'npc', w: 's_ijung' },
      { s: 'npc', ko: '그래서 우리 센터에서는 엄마 나라 말을 가르치는 수업도 열어요. 아이들이 엄마의 나라를 자랑스럽게 여기도록요.', rom: 'geuraeseo uri senteoeseoneun eomma nara mareul gareuchineun sueopdo yeoreoyo. aideuri eommaui narareul jarangseureopge yeogidorogyo.', vi: 'Vì vậy trung tâm chị còn mở lớp dạy tiếng của nước mẹ, để các con tự hào về đất nước của mẹ.' },
      { learn: ['gongjon'] },
      { q: 'rp', w: 'gongjon' },
      { s: 'npc', w: 's_gongjon' },
      { q: 'build', w: 's_motji', tiles: ['지금', '우리', '센터의', '결혼', '이민자들은', '한국', '사람', '못지않게', '한국어를', '잘해요.'], extra: ['못지않은'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[다문화가족지원센터 한국어 교실]\n· 대상: 결혼 이민자, 이주 노동자 등 한국어를 배우고 싶은 외국인 누구나\n· 시간: 매주 화요일, 목요일 저녁 7시\n· 수업료: 무료 (교재도 드립니다)\n· 아이를 데리고 오시면 옆 교실에서 돌봐 드립니다.', ch: ['Mang con theo thì có người trông ở phòng bên cạnh', 'Phải trả học phí mỗi tháng', 'Lớp học vào sáng thứ Hai', 'Chỉ người nhập cư theo diện kết hôn mới được học'], a: 0, vi: '옆 교실에서 돌봐 드립니다 = trông giúp ở phòng học bên cạnh; 수업료: 무료 = học phí: miễn phí', pv: '[Lớp tiếng Hàn của trung tâm hỗ trợ gia đình đa văn hóa] Đối tượng: mọi người nước ngoài muốn học tiếng Hàn như người nhập cư theo diện kết hôn, lao động nhập cư. Thời gian: 7 giờ tối thứ Ba và thứ Năm hằng tuần. Học phí: miễn phí (tặng cả giáo trình). Nếu mang con theo, chúng tôi sẽ trông giúp ở phòng học bên cạnh.' },
      { q: 'mc', ins: 'Nghe: bây giờ người nói làm gì?', audio: '저는 필리핀에서 온 이주 노동자예요. 처음에는 한국어를 하나도 몰라서 공장에서 실수를 많이 했어요. 그런데 동료들이 천천히 말해 주고 쉬는 시간마다 단어를 가르쳐 줬어요. 지금은 제가 새로 온 외국인 동료들을 도와주고 있어요.', ch: ['Giúp những đồng nghiệp nước ngoài mới đến', 'Đã về nước làm việc', 'Dạy tiếng Anh ở trường học', 'Mở một nhà hàng Philippines'], a: 0, vi: '새로 온 외국인 동료들을 도와주고 있어요 = đang giúp các đồng nghiệp nước ngoài mới đến', pv: 'Tôi là lao động nhập cư đến từ Philippines. Lúc đầu tôi không biết chút tiếng Hàn nào nên mắc nhiều lỗi ở nhà máy. Nhưng đồng nghiệp nói chậm cho tôi và cứ giờ nghỉ lại dạy tôi từ vựng. Giờ tôi đang giúp những đồng nghiệp nước ngoài mới đến.' },
      { q: 'type', w: 'chabyeol' },
      { q: 'dict', w: 'gongjon' },
      { s: 'npc', ko: '같은 베트남 사람을 만나서 정말 반가웠어요. 한국 생활이 힘들 때는 언제든지 센터에 놀러 와요.', rom: 'gateun beteunam sarameul mannaseo jeongmal bangawosseoyo. hanguk saenghwari himdeul ttaeneun eonjedeunji senteoe nolleo wayo.', vi: 'Gặp được người Việt Nam chị vui lắm. Khi cuộc sống ở Hàn vất vả thì lúc nào cũng cứ đến trung tâm chơi nhé.' },
      { r: [['네, 꼭 다시 올게요. 고마워요!', 'ne, kkok dasi olgeyo. gomawoyo!', 'Vâng, nhất định em sẽ quay lại. Cảm ơn chị!'], ['아니요, 센터는 바닷속에 있어요.', 'aniyo, senteoneun badatssoge isseoyo.', 'Không, trung tâm ở dưới đáy biển.', 'Vô lý: trung tâm ở ngay trên phố'], 'aniyo'], ok: [0], h: 'Hứa nhất định sẽ quay lại và cảm ơn chị' }
    ]
  },
  ocean: {
    npc: 'fisherseo',
    steps: [
      { s: 'npc', ko: '어이, 반가워요. 나는 목포 앞바다에서 삼십 년째 고기를 잡고 김을 키우는 서대호예요. 바닷바람이 매서우니까 이쪽 난로 옆으로 와요.', rom: 'eoi, bangawoyo. naneun mokpo appadaeseo samsip nyeonjjae gogireul japkko gimeul kiuneun seodaehoyeyo. badatpparami maeseounikka ijjok nallo yeopeuro wayo.', vi: 'Ơ, chào cháu. Chú là Seo Daeho, ba mươi năm nay đánh cá và nuôi rong biển ở vùng biển trước Mokpo. Gió biển buốt lắm, lại đây cạnh lò sưởi này.' },
      { learn: ['haeyang', 'susanmul'] },
      { q: 'lp', w: 'haeyang' },
      { q: 'rp', w: 'susanmul' },
      { s: 'npc', w: 's_haeyang' },
      { r: [['그래서 시장에 생선과 조개가 이렇게 많군요!', 'geuraeseo sijange saengseongwa jogaega ireoke mankunnyo!', 'Thảo nào ở chợ có nhiều cá và sò thế này!'], ['네, 수산물은 산에서 자라요.', 'ne, susanmureun saneseo jarayo.', 'Vâng, hải sản mọc trên núi.', 'Vô lý: hải sản là sản vật từ biển'], 'aniyo'], ok: [0], h: 'Nói thảo nào ở chợ có nhiều cá và sò thế này' },
      { learn: ['eomin', 'eohoengnyang'] },
      { q: 'lp', w: 'eomin' },
      { q: 'rp', w: 'eohoengnyang' },
      { s: 'npc', ko: '목포 어민들은 대대로 고기잡이를 해 왔어요. 그런데 요즘은 어획량이 예전의 절반밖에 안 돼요. 바다가 많이 변했거든요.', rom: 'mokpo eomindeureun daedaero gogijabireul hae wasseoyo. geureonde yojeumeun eohoengnyangi yejeonui jeolbanbakke an dwaeyo. badaga mani byeonhaetkkeodeunyo.', vi: 'Ngư dân Mokpo bao đời nay làm nghề đánh cá. Nhưng dạo này sản lượng đánh bắt chỉ còn một nửa so với trước, vì biển đã thay đổi nhiều.' },
      { gram: 'g_lakmallak' },
      { s: 'npc', w: 's_lakmallak' },
      { s: 'npc', ko: '오늘 새벽에 부두에 왔을 때 해가 떠 있었어요?', rom: 'oneul saebyeoge budue wasseul ttae haega tteo isseosseoyo?', vi: 'Sáng sớm nay lúc cháu đến bến tàu, mặt trời đã mọc chưa?' },
      { r: ['s_lakmallak2', ['아니요, 해가 뜨락 말락 할 때 도착했어요.', 'aniyo, haega tteurak mallak hal ttae dochakaesseoyo.', '(sai)', 'Mẫu: -(으)ㄹ락 말락 → 뜰락 말락'], ['네, 해가 뜰락 말락 할 때 이미 해가 높이 떠 있었어요.', 'ne, haega tteullak mallak hal ttae imi haega nopi tteo isseosseoyo.', 'Vâng, lúc mặt trời sắp mọc thì mặt trời đã lên cao rồi.', 'Mâu thuẫn: 뜰락 말락 = sắp mọc, chưa thể lên cao']], ok: [0], h: 'Nói: chưa, cháu đến lúc mặt trời vừa sắp mọc' },
      { learn: ['yangsik', 'namhoek'] },
      { q: 'lp', w: 'yangsik' },
      { q: 'rp', w: 'namhoek' },
      { s: 'npc', ko: '겨울은 김 양식이 한창인 때예요. 바다에 그물을 매달아 김을 키우지요. 그런데 고기를 너무 많이 잡는 남획도 큰 문제예요.', rom: 'gyeoureun gim yangsigi hanchangin ttaeyeyo. badae geumureul maedara gimeul kiujiyo. geureonde gogireul neomu mani jamneun namhoekdo keun munjeyeyo.', vi: 'Mùa đông là lúc nuôi rong biển rộ nhất. Người ta treo lưới dưới biển để nuôi rong biển. Nhưng việc đánh bắt quá nhiều cá cũng là vấn đề lớn.' },
      { gram: 'g_lbaeneun' },
      { s: 'npc', w: 's_lbaeneun' },
      { s: 'npc', ko: '김값이 싸니까 몸에 나쁜 약을 뿌려서라도 빨리 키우자는 사람도 있어요. 어떻게 생각해요?', rom: 'gimkkapssi ssanikka mome nappeun yageul ppuryeoseorado ppalli kiujaneun saramdo isseoyo. eotteoke saenggakaeyo?', vi: 'Vì giá rong biển rẻ nên có người bảo cứ phun cả thuốc hại sức khỏe để nuôi cho nhanh. Cháu nghĩ sao?' },
      { r: ['s_lbaeneun2', ['몸에 나쁜 약을 쓰는 바에는 차라리 조금 덜 키우는 게 나아요.', 'mome nappeun yageul sseuneun baeneun charari jogeum deol kiuneun ge naayo.', '(sai)', 'Mẫu: -(으)ㄹ 바에는 → 쓸 바에는'], ['몸에 나쁜 약을 쓸 바에는 차라리 약을 더 많이 쓰는 게 나아요.', 'mome nappeun yageul sseul baeneun charari yageul deo mani sseuneun ge naayo.', 'Thà dùng thêm nhiều thuốc còn hơn dùng thuốc hại sức khỏe.', 'Vô lý: vế sau của "thà … còn hơn" phải là lựa chọn tốt hơn']], ok: [0], h: 'Nói: thà nuôi ít đi một chút còn hơn dùng thuốc hại sức khỏe' },
      { learn: ['suon', 'jeokjo'] },
      { q: 'lp', w: 'suon' },
      { q: 'rp', w: 'jeokjo' },
      { s: 'npc', w: 's_suon' },
      { s: 'npc', ko: '그래서 어민들은 매일 아침 바다 온도부터 확인해요. 바다가 건강해야 우리도 살 수 있으니까요.', rom: 'geuraeseo eomindeureun maeil achim bada ondobuteo hwaginhaeyo. badaga geonganghaeya urido sal su isseunikkayo.', vi: 'Vì vậy sáng nào ngư dân cũng kiểm tra nhiệt độ biển trước tiên. Biển có khỏe thì chúng ta mới sống được.' },
      { learn: ['haeyangsseuregi'] },
      { q: 'rp', w: 'haeyangsseuregi' },
      { s: 'npc', w: 's_sseuregi' },
      { q: 'build', w: 's_lakmallak', tiles: ['새벽에', '나간', '어선들은', '해가', '질락', '말락', '할', '때', '항구로', '돌아와요.'], extra: ['지락'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[겨울 바다 정화 활동 안내]\n· 일시: 매주 토요일 오전 10시 ~ 12시\n· 장소: 목포항 앞 해변\n· 장갑과 쓰레기 봉투는 나눠 드립니다.\n· 바닷바람이 차니 따뜻한 옷을 입고 오세요.\n· 참가자에게는 따뜻한 어묵탕을 드립니다.', ch: ['Găng tay và túi rác được phát cho người tham gia', 'Người tham gia phải tự mang găng tay', 'Hoạt động diễn ra vào buổi chiều', 'Người tham gia được nhận tiền công'], a: 0, vi: '장갑과 쓰레기 봉투는 나눠 드립니다 = phát găng tay và túi rác; 어묵탕 = canh chả cá', pv: '[Hướng dẫn hoạt động làm sạch biển mùa đông] Thời gian: 10 – 12 giờ sáng thứ Bảy hằng tuần. Địa điểm: bãi biển trước cảng Mokpo. Găng tay và túi rác sẽ được phát. Gió biển lạnh nên hãy mặc ấm. Người tham gia được tặng canh chả cá nóng.' },
      { q: 'mc', ins: 'Nghe: hôm nay những chuyến tàu khách nào vẫn chạy?', audio: '안내 말씀 드립니다. 오늘 오후부터 바람이 강해져서 남해 먼바다에 풍랑 주의보가 내려졌습니다. 그래서 목포에서 섬으로 가는 여객선은 오전 배만 정상 운항하고, 오후 배는 모두 운항하지 않습니다.', ch: ['Chỉ các chuyến buổi sáng', 'Chỉ các chuyến buổi chiều', 'Tất cả các chuyến', 'Không chuyến nào'], a: 0, vi: '오전 배만 정상 운항하고 = chỉ tàu buổi sáng chạy bình thường; 풍랑 주의보 = cảnh báo sóng gió', pv: 'Xin thông báo. Từ chiều nay gió mạnh lên nên đã có cảnh báo sóng gió ở vùng biển xa phía Nam. Vì vậy tàu khách từ Mokpo ra các đảo chỉ chạy bình thường các chuyến buổi sáng, các chuyến buổi chiều đều không chạy.' },
      { q: 'type', w: 'eomin' },
      { q: 'dict', w: 'susanmul' },
      { s: 'npc', ko: '오늘 이야기 들어 줘서 고마워요. 다음에 오면 갓 구운 김에 밥 한 그릇 대접할게요.', rom: 'oneul iyagi deureo jwoseo gomawoyo. daeume omyeon gat guun gime bap han geureut daejeopalgeyo.', vi: 'Cảm ơn cháu hôm nay đã nghe chú kể. Lần sau đến, chú sẽ mời cháu một bát cơm với rong biển vừa nướng.' },
      { r: [['네, 저도 바다를 아끼는 사람이 될게요!', 'ne, jeodo badareul akkineun sarami doelgeyo!', 'Vâng, cháu cũng sẽ là người biết quý biển!'], ['아니요, 김은 나무에서 열려요.', 'aniyo, gimeun namueseo yeollyeoyo.', 'Không, rong biển mọc trên cây.', 'Vô lý: rong biển mọc dưới biển'], 'aniyo'], ok: [0], h: 'Hứa sẽ là người biết quý biển' }
    ]
  },
  modernhistory: {
    npc: 'teacherbang',
    steps: [
      { s: 'npc', ko: '반가워요. 나는 목포의 고등학교에서 역사를 가르치는 방석진이에요. 오늘은 학생들과 이 붉은 벽돌 건물을 보러 왔어요.', rom: 'bangawoyo. naneun mokpoui godeunghakkyoeseo yeoksareul gareuchineun bangseokjinieyo. oneureun haksaengdeulgwa i bulgeun byeokttol geonmureul boreo wasseoyo.', vi: 'Rất vui được gặp em. Thầy là Bang Seokjin, dạy lịch sử ở một trường cấp ba ở Mokpo. Hôm nay thầy đưa học sinh đến xem tòa nhà gạch đỏ này.' },
      { learn: ['gaehang', 'geundaehwa'] },
      { q: 'lp', w: 'gaehang' },
      { q: 'rp', w: 'geundaehwa' },
      { s: 'npc', w: 's_gaehang' },
      { r: [['그래서 거리에 오래된 근대 건물이 많군요!', 'geuraeseo georie oraedoen geundae geonmuri mankunnyo!', 'Thảo nào trên phố có nhiều tòa nhà cận đại cũ!'], ['네, 개항은 겨울 축제예요.', 'ne, gaehangeun gyeoul chukjjeyeyo.', 'Vâng, mở cửa cảng là lễ hội mùa đông.', 'Vô lý: mở cửa cảng là sự kiện lịch sử'], 'aniyo'], ok: [0], h: 'Nói thảo nào trên phố có nhiều tòa nhà cận đại cũ' },
      { learn: ['singminji', 'sutal'] },
      { q: 'lp', w: 'singminji' },
      { q: 'rp', w: 'sutal' },
      { s: 'npc', ko: '하지만 일제 강점기에 한국은 일본의 식민지였어요. 그때 이 지역의 쌀과 목화가 목포항을 통해 일본으로 실려 갔어요. 이런 것을 수탈이라고 해요.', rom: 'hajiman ilje gangjeomgie hangugeun ilbonui singminjiyeosseoyo. geuttae i jiyeogui ssalgwa mokwaga mokpohangeul tonghae ilboneuro sillyeo gasseoyo. ireon geoseul sutarirago haeyo.', vi: 'Nhưng thời Nhật chiếm đóng, Hàn Quốc là thuộc địa của Nhật. Khi ấy gạo và bông của vùng này bị chở sang Nhật qua cảng Mokpo. Việc như vậy gọi là sự cướp đoạt.' },
      { gram: 'g_geonman' },
      { s: 'npc', w: 's_geonman' },
      { s: 'npc', ko: '그때 이 거리의 조선 상인들도 정말 열심히 장사했어요. 그럼 살림이 나아졌을까요?', rom: 'geuttae i georiui joseon sangindeuldo jeongmal yeolsimhi jangsahaesseoyo. geureom sallimi naajeosseulkkayo?', vi: 'Hồi ấy các thương nhân Joseon trên phố này cũng buôn bán rất chăm chỉ. Vậy cuộc sống của họ có khá lên không nhỉ?' },
      { r: ['s_geonman2', ['아니요, 열심히 장사했는건만 살림은 점점 어려워졌을 거예요.', 'aniyo, yeolsimhi jangsahaenneungeonman sallimeun jeomjeom eoryeowojeosseul geoyeyo.', '(sai)', 'Mẫu: gốc từ + 건만 → 장사했건만'], ['아니요, 열심히 장사했건만 큰 부자가 되었을 거예요.', 'aniyo, yeolsimhi jangsahaetkkeonman keun bujaga doeeosseul geoyeyo.', 'Không, buôn bán chăm chỉ vậy mà chắc đã thành đại gia.', 'Mâu thuẫn: -건만 (vậy mà) thì kết quả phải trái mong đợi']], ok: [0], h: 'Nói: không, buôn bán chăm chỉ vậy mà cuộc sống chắc ngày càng khó khăn' },
      { learn: ['dongnibundong', 'gwangbok'] },
      { q: 'lp', w: 'dongnibundong' },
      { q: 'rp', w: 'gwangbok' },
      { s: 'npc', ko: '이렇게 힘든 시절에도 많은 사람들이 목숨을 걸고 독립운동을 했어요. 그리고 1945년 8월 15일, 마침내 광복을 맞았어요.', rom: 'ireoke himdeun sijeoredo maneun saramdeuri mokssumeul geolgo dongnibundongeul haesseoyo. geurigo cheongubaeksasibonyeon parwol siboil, machimnae gwangbogeul majasseoyo.', vi: 'Ngay trong thời kỳ khó khăn như thế, nhiều người vẫn liều mạng tham gia phong trào độc lập. Và ngày 15 tháng 8 năm 1945, cuối cùng đất nước đã được giải phóng.' },
      { gram: 'g_semchigo' },
      { s: 'npc', w: 's_semchigo' },
      { s: 'npc', ko: '역사관 입장료가 이천 원인데 아깝지 않아요?', rom: 'yeoksagwan ipjjangnyoga icheon woninde akkapjji anayo?', vi: 'Vé vào bảo tàng lịch sử là 2.000 won, em có thấy tiếc tiền không?' },
      { r: ['s_semchigo2', ['아니요, 역사 공부를 하는 셈이고 기꺼이 낼게요.', 'aniyo, yeoksa gongbureul haneun semigo gikkeoi naelgeyo.', '(sai)', 'Mẫu: -는 셈 치고 (không phải 셈이고)'], ['네, 역사 공부를 하는 셈 치고 절대 안 낼게요.', 'ne, yeoksa gongbureul haneun sem chigo jeoldae an naelgeyo.', 'Có, coi như học lịch sử nên nhất định không trả.', 'Mâu thuẫn: coi như học lịch sử thì phải sẵn lòng trả']], ok: [0], h: 'Nói: không, coi như đi học lịch sử, em sẵn lòng trả' },
      { learn: ['geonchungmul', 'heunjeok'] },
      { q: 'lp', w: 'geonchungmul' },
      { q: 'rp', w: 'heunjeok' },
      { s: 'npc', w: 's_geonchuk' },
      { s: 'npc', ko: '부끄럽고 아픈 역사도 지우지 않고 남겨 두는 건 잊지 않기 위해서예요.', rom: 'bukkeureopkko apeun yeoksado jiuji anko namgyeo duneun geon itjji anki wihaeseoyeyo.', vi: 'Giữ lại cả những trang sử đáng hổ thẹn và đau thương mà không xóa đi là để không quên.' },
      { learn: ['gyohun'] },
      { q: 'rp', w: 'gyohun' },
      { s: 'npc', w: 's_gyohun' },
      { q: 'build', w: 's_semchigo', tiles: ['오늘은', '시간', '여행을', '하는', '셈', '치고', '근대', '거리를', '천천히', '걸어', '봐요.'], extra: ['한들'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[근대역사관 관람 안내]\n· 관람 시간: 오전 9시 ~ 오후 6시 (월요일 휴관)\n· 입장료: 어른 2,000원, 청소년 1,000원\n· 1관과 2관은 걸어서 5분 거리입니다.\n· 표 한 장으로 두 곳을 모두 관람할 수 있습니다.', ch: ['Một vé xem được cả hai nhà', 'Bảo tàng mở cửa vào thứ Hai', 'Thanh thiếu niên được vào miễn phí', 'Hai nhà cách nhau 30 phút đi bộ'], a: 0, vi: '표 한 장으로 두 곳을 모두 관람할 수 있습니다 = một vé xem được cả hai nơi; 월요일 휴관 = nghỉ thứ Hai', pv: '[Hướng dẫn tham quan bảo tàng lịch sử cận đại] Giờ mở cửa: 9 giờ sáng – 6 giờ chiều (nghỉ thứ Hai). Vé vào: người lớn 2.000 won, thanh thiếu niên 1.000 won. Nhà 1 và nhà 2 cách nhau 5 phút đi bộ. Một vé xem được cả hai nơi.' },
      { q: 'mc', ins: 'Nghe: theo cuốn nhật ký, ngày giải phóng mọi người đã làm gì?', audio: '우리 증조할아버지께서는 광복이 되던 날 일기를 쓰셨어요. 그 일기에는 사람들이 모두 거리로 뛰어나와 태극기를 흔들며 만세를 불렀다고 적혀 있어요.', ch: ['Chạy ra đường vẫy cờ Thái Cực và hô vạn tuế', 'Ở nhà im lặng chờ đợi', 'Lên tàu sang Nhật Bản', 'Ra đồng làm ruộng như thường ngày'], a: 0, vi: '태극기를 흔들며 만세를 불렀다 = vẫy cờ Thái Cực và hô vạn tuế; 증조할아버지 = cụ ông (ông cố)', pv: 'Cụ ông nhà tôi đã viết nhật ký vào ngày đất nước được giải phóng. Trong cuốn nhật ký ghi rằng mọi người đều chạy ùa ra đường, vẫy cờ Thái Cực và hô vạn tuế.' },
      { q: 'type', w: 'gwangbok' },
      { q: 'dict', w: 'heunjeok' },
      { s: 'npc', ko: '오늘 끝까지 함께해 줘서 고마워요. 역사는 지나간 이야기가 아니라 지금의 우리를 만든 이야기예요.', rom: 'oneul kkeutkkaji hamkkehae jwoseo gomawoyo. yeoksaneun jinagan iyagiga anira jigeumui urireul mandeun iyagiyeyo.', vi: 'Cảm ơn em hôm nay đã đi cùng đến cuối. Lịch sử không phải chuyện đã qua mà là câu chuyện đã làm nên chúng ta hôm nay.' },
      { r: [['네, 베트남 역사도 다시 공부해 볼게요!', 'ne, beteunam yeoksado dasi gongbuhae bolgeyo!', 'Vâng, em cũng sẽ học lại lịch sử Việt Nam!'], ['아니요, 역사관은 놀이공원이에요.', 'aniyo, yeoksagwaneun norigongwonieyo.', 'Không, bảo tàng lịch sử là công viên giải trí.', 'Vô lý: bảo tàng lịch sử không phải công viên giải trí'], 'aniyo'], ok: [0], h: 'Nói em cũng sẽ học lại lịch sử Việt Nam' }
    ]
  }
});

Object.assign(GRAMMAR, {
  g_jieonjeong: {
    r: 'mokpo', title: '-(으)ㄹ지언정', mean: 'thà … chứ (nhất định không) …',
    rows: [['협상이 늦어질지언정 불리한 조건은 받아들일 수 없어요', 'hyeopsangi neujeojiljjieonjeong bullihan jogeoneun badadeuril su eopseoyo', 'Thà đàm phán chậm lại chứ không thể chấp nhận điều kiện bất lợi'], ['굶을지언정 남의 것을 훔치지는 않겠어요', 'gulmeuljjieonjeong namui geoseul humchijineun ankesseoyo', 'Thà nhịn đói chứ không ăn trộm của người khác'], ['시간이 걸릴지언정 제대로 하고 싶어요', 'sigani geolliljjieonjeong jedaero hago sipeoyo', 'Thà mất thời gian chứ tôi muốn làm cho đúng'], ['조금 손해를 볼지언정 약속은 지켜야 해요', 'jogeum sonhaereul boljjieonjeong yaksogeun jikyeoya haeyo', 'Thà chịu thiệt một chút chứ phải giữ lời hứa'], ['혼자일지언정 포기하지 않을 거예요', 'honjailjjieonjeong pogihaji aneul geoyeyo', 'Dù chỉ có một mình, tôi cũng sẽ không bỏ cuộc']],
    text: 'Chấp nhận điều ở vế trước (dù bất lợi) để giữ lấy điều ở vế sau, như "thà … chứ không …, dù có … cũng (nhất định) …". Gắn -(으)ㄹ지언정 vào gốc từ: gốc có patchim dùng -을지언정 (굶을지언정), không có patchim dùng -ㄹ지언정 (늦어질지언정), gốc có ㄹ thì giữ nguyên ㄹ (걸리다 → 걸릴지언정, 살다 → 살지언정); danh từ dùng N일지언정 (혼자일지언정). Vế sau thường là ý chí mạnh hoặc phủ định: -지 않겠다, -(으)ㄹ 수 없다, -아/어야 하다. Trang trọng, hay gặp trong văn viết, lời tuyên bố. Gần nghĩa -(으)ㄹ망정.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '배가 (  ) 남의 음식에는 손대지 않겠어요.', ch: ['고플지언정', '고프고서야', '고플세라', '고픈 셈 치고'], a: 0, vi: 'Thà đói chứ không đụng vào đồ ăn của người khác → 고플지언정', pv: 'Thà (  ) bụng chứ tôi sẽ không đụng vào đồ ăn của người khác.', chv: ['thà đói', 'đói rồi mới', 'sợ rằng đói', 'coi như đói'] },
      { ins: '“Thà nghèo chứ tôi sẽ sống trung thực” nói thế nào?', ch: ['가난할지언정 정직하게 살겠어요.', '가난하지언정 정직하게 살겠어요.', '가난할지언정 거짓말을 하며 살겠어요.', '가난할세라 정직하게 살겠어요.'], a: 0, vi: '-(으)ㄹ지언정 + ý chí ở vế sau', chv: ['Thà nghèo chứ tôi sẽ sống trung thực.', 'sai: phải là 가난할지언정', 'Thà nghèo chứ sống dối trá (sai ý)', '"sợ rằng nghèo" (sai ý)'] }
    ]
  },
  g_goseoya: {
    r: 'mokpo', title: '-고서야', mean: 'phải … rồi mới …; (không …) thì làm sao …',
    rows: [['밤새 협상을 하고서야 겨우 합의했어요', 'bamsae hyeopsangeul hagoseoya gyeou habuihaesseoyo', 'Phải đàm phán suốt đêm rồi mới đạt được thỏa thuận'], ['여러 해 동안 대화를 하고서야 문제가 풀렸어요', 'yeoreo hae dongan daehwareul hagoseoya munjega pullyeosseoyo', 'Phải đối thoại nhiều năm rồi vấn đề mới được gỡ'], ['잃어버리고서야 그 소중함을 알았어요', 'ireobeorigoseoya geu sojunghameul arasseoyo', 'Phải mất đi rồi mới biết nó quý giá'], ['직접 가 보고서야 그 말이 사실인 걸 알았어요', 'jikjjeop ga bogoseoya geu mari sasirin geol arasseoyo', 'Phải tận nơi xem rồi mới biết lời đó là thật'], ['서로 믿지 않고서야 어떻게 협력하겠어요?', 'seoro mitjji ankoseoya eotteoke hyeomnyeokagesseoyo?', 'Không tin nhau thì làm sao hợp tác được?']],
    text: 'Nói phải xong việc ở vế trước thì việc ở vế sau mới xảy ra, nhấn mạnh "mãi đến khi … mới …". Gắn -고서야 vào gốc động từ (하고서야, 잃어버리고서야); không chia quá khứ ở vế trước. Cách dùng thứ hai: -지 않고서야 (어떻게) … nghĩa là "không … thì làm sao …", vế sau là câu hỏi tu từ (믿지 않고서야 어떻게 협력하겠어요?). Nhấn mạnh hơn -고 나서야, -아/어서야.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '병원에 (  ) 감기가 아니라 독감인 걸 알았어요.', ch: ['가 보고서야', '가 볼지언정', '가 볼세라', '가 볼 바에는'], a: 0, vi: 'Phải đến bệnh viện rồi mới biết → 가 보고서야', pv: 'Phải (  ) bệnh viện rồi tôi mới biết đó không phải cảm thường mà là cúm.', chv: ['đến xem rồi mới', 'thà đến xem', 'sợ rằng đến xem', 'thà … còn hơn đến xem'] },
      { ins: '“Phải đến khi tốt nghiệp rồi tôi mới hiểu lời thầy giáo” nói thế nào?', ch: ['졸업하고서야 선생님 말씀을 이해했어요.', '졸업했고서야 선생님 말씀을 이해했어요.', '졸업하고서야 선생님 말씀을 처음부터 다 알았어요.', '졸업할지언정 선생님 말씀을 이해했어요.'], a: 0, vi: 'Gốc động từ + 고서야 (không chia quá khứ)', chv: ['Phải đến khi tốt nghiệp rồi tôi mới hiểu lời thầy.', 'sai: không dùng 했고서야', 'Tốt nghiệp rồi mới biết hết ngay từ đầu (mâu thuẫn)', '"thà tốt nghiệp" (sai ý)'] }
    ]
  },
  g_lsera: {
    r: 'mokpo', title: '-(으)ㄹ세라', mean: 'sợ rằng (điều xấu xảy ra) nên …',
    rows: [['실수할세라 말 한마디도 조심했어요', 'silsuhalssera mal hanmadido josimhaesseoyo', 'Sợ mắc lỗi nên một câu nói cũng thận trọng'], ['아이가 깰세라 조용히 문을 닫았어요', 'aiga kkaelssera joyonghi muneul dadasseoyo', 'Sợ con thức giấc nên khẽ đóng cửa'], ['기차를 놓칠세라 서둘러 뛰어갔어요', 'gichareul nochilssera seodulleo ttwieogasseoyo', 'Sợ lỡ tàu nên vội chạy đi'], ['감기에 걸릴세라 목도리를 둘러 줬어요', 'gamgie geollilssera mokdorireul dulleo jwosseoyo', 'Sợ bị cảm nên quàng khăn cho'], ['놀림을 받을세라 걱정했어요', 'nollimeul badeulssera geokjjeonghaesseoyo', 'Lo sợ bị trêu chọc']],
    text: 'Nói vì lo sợ điều ở vế trước có thể xảy ra nên làm việc ở vế sau, như "sợ rằng …, e rằng … nên". Gắn -(으)ㄹ세라 vào gốc từ: gốc có patchim dùng -을세라 (받을세라), không có patchim dùng -ㄹ세라 (깰세라, 놓칠세라), gốc ㅂ bất quy tắc đổi thành 우 (춥다 → 추울세라). Điều ở vế trước là điều không mong muốn; vế sau là việc làm để phòng tránh, thường ở quá khứ. Mang sắc thái văn chương, hơi cổ; khẩu ngữ hay nói -(으)ㄹ까 봐.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '할머니는 손자가 (  ) 밤새 옆에 앉아 계셨어요.', ch: ['추울세라', '추울지언정', '춥고서야', '추운 셈 치고'], a: 0, vi: 'Sợ cháu bị lạnh → 추울세라 (춥다: ㅂ → 우)', pv: 'Bà ngồi bên cạnh suốt đêm vì (  ) cháu bị lạnh.', chv: ['sợ rằng lạnh', 'thà lạnh', 'lạnh rồi mới', 'coi như lạnh'] },
      { ins: '“Sợ quên nên tôi đã ghi vào sổ tay” nói thế nào?', ch: ['잊어버릴세라 수첩에 적어 두었어요.', '잊어버리는세라 수첩에 적어 두었어요.', '잊어버릴세라 수첩을 버렸어요.', '잊어버리고서야 수첩에 적어 두었어요.'], a: 0, vi: '-(으)ㄹ세라 + việc làm để phòng tránh', chv: ['Sợ quên nên tôi đã ghi vào sổ tay.', 'sai: phải là 잊어버릴세라', 'Sợ quên nên đã vứt sổ tay (vô lý)', '"quên rồi mới ghi" (sai ý)'] }
    ]
  },
  g_motji: {
    r: 'mokpo', title: 'N 못지않게', mean: 'không kém (gì) N',
    rows: [['한국 사람 못지않게 한국어를 잘해요', 'hanguk saram motjjianke hangugeoreul jalhaeyo', 'Nói tiếng Hàn giỏi không kém người Hàn'], ['한국어 못지않게 베트남어도 잘해요', 'hangugeo motjjianke beteunameodo jalhaeyo', 'Tiếng Việt cũng giỏi không kém tiếng Hàn'], ['동생도 형 못지않게 키가 커요', 'dongsaengdo hyeong motjjianke kiga keoyo', 'Em trai cũng cao không kém anh'], ['이 식당 음식은 엄마 요리 못지않게 맛있어요', 'i sikttang eumsigeun eomma yori motjjianke masisseoyo', 'Món ăn quán này ngon không kém mẹ nấu'], ['건강은 돈 못지않게 중요해요', 'geongangeun don motjjianke jungyohaeyo', 'Sức khỏe quan trọng không kém tiền bạc']],
    text: 'So sánh và nói mức độ ngang bằng hoặc hơn N, như "không kém (gì) N". Đặt 못지않게 ngay sau danh từ (한국 사람 못지않게); cũng nói N에 못지않게. Trước danh từ dùng N 못지않은 N (전문가 못지않은 실력 = trình độ không kém chuyên gia). 못지않다 nghĩa là "không thua kém". Hay dùng khi khen ngợi, so sánh.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '이 아이는 어른 (  ) 그림을 잘 그려요.', ch: ['못지않게', '못지않은', '일지언정', '일세라'], a: 0, vi: 'Vẽ giỏi không kém người lớn → 못지않게 (đứng trước động từ)', pv: 'Đứa bé này vẽ tranh giỏi (  ) người lớn.', chv: ['không kém', 'không kém (đứng trước danh từ)', 'thà là', 'sợ rằng là'] },
      { ins: '“Sức khỏe tinh thần cũng quan trọng không kém sức khỏe thể chất” nói thế nào?', ch: ['마음의 건강도 몸의 건강 못지않게 중요해요.', '마음의 건강도 몸의 건강 못지않은 중요해요.', '마음의 건강도 몸의 건강 못지않게 전혀 중요하지 않아요.', '마음의 건강도 몸의 건강일지언정 중요해요.'], a: 0, vi: 'N 못지않게 + tính từ', chv: ['Sức khỏe tinh thần cũng quan trọng không kém sức khỏe thể chất.', 'sai: phải là 못지않게', 'Không kém mà lại hoàn toàn không quan trọng (mâu thuẫn)', '"thà là" (sai ý)'] }
    ]
  },
  g_lbaeneun: {
    r: 'mokpo', title: '-(으)ㄹ 바에는', mean: 'thà … còn hơn (phải) …',
    rows: [['어린 물고기까지 잡을 바에는 차라리 쉬는 게 나아요', 'eorin mulkkogikkaji jabeul baeneun charari swineun ge naayo', 'Thà nghỉ còn hơn bắt cả cá con'], ['몸에 나쁜 약을 쓸 바에는 조금 덜 키우는 게 나아요', 'mome nappeun yageul sseul baeneun jogeum deol kiuneun ge naayo', 'Thà nuôi ít đi còn hơn dùng thuốc hại sức khỏe'], ['억지로 할 바에는 안 하는 게 나아요', 'eokjjiro hal baeneun an haneun ge naayo', 'Thà không làm còn hơn làm miễn cưỡng'], ['비싼 택시를 탈 바에는 조금 걸어가겠어요', 'bissan taeksireul tal baeneun jogeum georeogagesseoyo', 'Thà đi bộ một chút còn hơn đi taxi đắt'], ['이렇게 기다릴 바에는 다른 식당에 가요', 'ireoke gidaril baeneun dareun sikttange gayo', 'Thà đi quán khác còn hơn chờ thế này']],
    text: 'So sánh hai lựa chọn đều không hay và nói chọn vế sau thì tốt hơn vế trước, như "thà … còn hơn …". Gắn -(으)ㄹ 바에는 vào gốc động từ: gốc có patchim dùng -을 바에는 (잡을 바에는), không có patchim dùng -ㄹ 바에는 (쓸 바에는, 탈 바에는). Vế sau hay có 차라리 (thà rằng) và -는 게 낫다, -겠다. Cũng nói -(으)ㄹ 바에야 (nhấn mạnh hơn). 바 nghĩa là "điều, việc".',
    drill: [
      { ins: 'Chọn từ đúng', ko: '맛없는 음식을 (  ) 차라리 굶겠어요.', ch: ['먹을 바에는', '먹고서야', '먹을세라', '먹는 셈 치고'], a: 0, vi: 'Thà nhịn đói còn hơn ăn đồ dở → 먹을 바에는', pv: 'Thà nhịn đói còn hơn (  ) đồ ăn dở.', chv: ['thà … còn hơn ăn', 'ăn rồi mới', 'sợ rằng ăn', 'coi như ăn'] },
      { ins: '“Thà xin lỗi ngay còn hơn nói dối” nói thế nào?', ch: ['거짓말을 할 바에는 차라리 지금 사과하겠어요.', '거짓말을 하는 바에는 차라리 지금 사과하겠어요.', '거짓말을 할 바에는 차라리 거짓말을 더 하겠어요.', '거짓말을 할세라 차라리 지금 사과하겠어요.'], a: 0, vi: '-(으)ㄹ 바에는 + 차라리', chv: ['Thà xin lỗi ngay còn hơn nói dối.', 'sai: phải là 할 바에는', 'Thà nói dối thêm còn hơn nói dối (vô lý)', '"sợ rằng nói dối" (sai ý)'] }
    ]
  },
  g_lakmallak: {
    r: 'mokpo', title: '-(으)ㄹ락 말락 하다', mean: 'suýt, gần như (sắp … mà chưa)',
    rows: [['해가 질락 말락 할 때 항구로 돌아와요', 'haega jillak mallak hal ttae hangguro dorawayo', 'Trở về cảng khi mặt trời vừa sắp lặn'], ['해가 뜰락 말락 할 때 도착했어요', 'haega tteullak mallak hal ttae dochakaesseoyo', 'Đến lúc mặt trời vừa sắp mọc'], ['밀물 때는 바위가 물에 잠길락 말락 해요', 'milmul ttaeneun bawiga mure jamgillak mallak haeyo', 'Lúc thủy triều lên, tảng đá gần như bị ngập'], ['손이 천장에 닿을락 말락 해요', 'soni cheonjange daeullak mallak haeyo', 'Tay suýt chạm tới trần nhà'], ['그 사람 이름이 생각날락 말락 해요', 'geu saram ireumi saenggangnallak mallak haeyo', 'Tên người đó cứ chực nhớ ra mà không ra']],
    text: 'Diễn tả một việc ở ngay ranh giới sắp xảy ra mà chưa hẳn xảy ra, như "suýt, gần như, chực … mà chưa". Gắn -(으)ㄹ락 말락 하다 vào gốc động từ: gốc có patchim dùng -을락 말락 (닿을락 말락), không có patchim dùng -ㄹ락 말락 (질락 말락, 뜰락 말락). Trước danh từ dùng -(으)ㄹ락 말락 한 N; chỉ thời điểm dùng -(으)ㄹ락 말락 할 때. Hay đi với các động từ chạm, ngập, mọc, lặn, nhớ ra.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '키가 작아서 손이 선반에 (  ) 해요.', ch: ['닿을락 말락', '닿을지언정', '닿고서야', '닿을 바에는'], a: 0, vi: 'Tay suýt chạm tới kệ → 닿을락 말락', pv: 'Vì thấp nên tay tôi (  ) tới cái kệ.', chv: ['suýt chạm', 'thà chạm', 'chạm rồi mới', 'thà … còn hơn chạm'] },
      { ins: '“Trời cứ như sắp có tuyết mà mãi không rơi” nói thế nào?', ch: ['눈이 올락 말락 해요.', '눈이 오락 말락 해요.', '눈이 올락 말락 하게 펑펑 쏟아져요.', '눈이 올세라 해요.'], a: 0, vi: 'Gốc không có patchim + ㄹ락 말락 (오다 → 올락)', chv: ['Trời như sắp có tuyết mà lại không.', 'sai: phải là 올락', 'Sắp rơi mà lại rơi ầm ầm (mâu thuẫn)', 'sai ngữ pháp'] }
    ]
  },
  g_geonman: {
    r: 'mokpo', title: '-건만', mean: '… vậy mà, … thế mà (kết quả trái mong đợi)',
    rows: [['일 년 내내 농사를 지었건만 쌀은 일본으로 실려 갔어요', 'il lyeon naenae nongsareul jieotkkeonman ssareun ilboneuro sillyeo gasseoyo', 'Làm ruộng quanh năm, vậy mà gạo bị chở sang Nhật'], ['열심히 장사했건만 살림은 어려워졌어요', 'yeolsimhi jangsahaetkkeonman sallimeun eoryeowojeosseoyo', 'Buôn bán chăm chỉ, vậy mà cuộc sống lại khó khăn hơn'], ['봄이 왔건만 날씨는 아직 추워요', 'bomi watkkeonman nalssineun ajik chuwoyo', 'Xuân đã về, vậy mà trời vẫn còn lạnh'], ['몇 번이나 말했건만 동생은 듣지 않아요', 'myeot beonina malhaetkkeonman dongsaengeun deutjji anayo', 'Đã nói mấy lần rồi, thế mà em vẫn không nghe'], ['약을 먹었건만 열이 내리지 않아요', 'yageul meogeotkkeonman yeori naeriji anayo', 'Đã uống thuốc, vậy mà vẫn không hạ sốt']],
    text: 'Nói đã làm (hoặc có) điều ở vế trước, vậy mà kết quả ở vế sau lại trái với mong đợi, như "… vậy mà, … thế mà". Gắn -건만 vào gốc từ (오건만, 춥건만); việc đã qua dùng -았/었건만 (지었건만, 말했건만); danh từ dùng N(이)건만. Mang sắc thái tiếc nuối, trách móc. Trang trọng, hay gặp trong văn viết, tiểu thuyết; khẩu ngữ hay nói -는데도, -지만. Dạng đầy đủ là -건마는.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '밤새 (  ) 시험 문제가 하나도 생각나지 않았어요.', ch: ['공부했건만', '공부할지언정', '공부할세라', '공부할 바에는'], a: 0, vi: 'Học suốt đêm, vậy mà chẳng nhớ ra câu nào → 공부했건만', pv: 'Tôi đã (  ) suốt đêm, vậy mà chẳng nhớ ra câu hỏi thi nào.', chv: ['học vậy mà', 'thà học', 'sợ rằng học', 'thà … còn hơn học'] },
      { ins: '“Tôi đã chờ cả tiếng đồng hồ, vậy mà bạn không đến” nói thế nào?', ch: ['한 시간이나 기다렸건만 친구는 오지 않았어요.', '한 시간이나 기다렸는건만 친구는 오지 않았어요.', '한 시간이나 기다렸건만 친구가 일찍 와서 기뻤어요.', '한 시간이나 기다릴세라 친구는 오지 않았어요.'], a: 0, vi: '-았/었건만 + kết quả trái mong đợi', chv: ['Tôi đã chờ cả tiếng, vậy mà bạn không đến.', 'sai: phải là 기다렸건만', 'Chờ cả tiếng vậy mà bạn đến sớm nên vui (mâu thuẫn)', '"sợ rằng chờ" (sai ý)'] }
    ]
  },
  g_semchigo: {
    r: 'mokpo', title: '-는 셈 치고', mean: 'coi như (là) … mà …',
    rows: [['시간 여행을 하는 셈 치고 근대 거리를 걸어 봐요', 'sigan yeohaengeul haneun sem chigo geundae georireul georeo bwayo', 'Coi như đang du hành thời gian, dạo phố cận đại thử nhé'], ['역사 공부를 하는 셈 치고 기꺼이 낼게요', 'yeoksa gongbureul haneun sem chigo gikkeoi naelgeyo', 'Coi như đi học lịch sử, tôi sẵn lòng trả'], ['운동하는 셈 치고 계단으로 올라가요', 'undonghaneun sem chigo gyedaneuro ollagayo', 'Coi như tập thể dục, ta đi cầu thang lên nhé'], ['속는 셈 치고 한 번만 믿어 볼게요', 'songneun sem chigo han beonman mideo bolgeyo', 'Coi như bị lừa, tôi tin thử một lần'], ['잃어버린 셈 치고 잊어버리세요', 'ireobeorin sem chigo ijeobeoriseyo', 'Coi như đã mất rồi, hãy quên đi']],
    text: 'Giả định coi như việc ở vế trước là thật (dù thực tế không hẳn vậy) rồi làm việc ở vế sau, như "coi như (là) …". Gắn -는 셈 치고 vào gốc động từ (하는 셈 치고, 속는 셈 치고); coi như việc đã xảy ra dùng -(으)ㄴ 셈 치고 (잃어버린 셈 치고); danh từ dùng N인 셈 치고. Hay dùng khi tự an ủi hoặc khuyên người khác chấp nhận. 셈 nghĩa gốc là "sự tính toán", 치다 ở đây là "coi là". Khác -는 셈이다 (gần như là, tính ra là).',
    drill: [
      { ins: 'Chọn từ đúng', ko: '나에게 (  ) 비싼 수업료를 냈어요.', ch: ['투자하는 셈 치고', '투자할지언정', '투자하고서야', '투자할세라'], a: 0, vi: 'Coi như đầu tư cho bản thân → 투자하는 셈 치고', pv: 'Tôi đã trả học phí đắt, (  ) cho chính mình.', chv: ['coi như đầu tư', 'thà đầu tư', 'đầu tư rồi mới', 'sợ rằng đầu tư'] },
      { ins: '“Coi như bị lừa, tôi sẽ tin anh ấy thêm một lần” nói thế nào?', ch: ['속는 셈 치고 그 사람을 한 번 더 믿어 볼게요.', '속는 셈이고 그 사람을 한 번 더 믿어 볼게요.', '속는 셈 치고 그 사람을 절대 안 믿을게요.', '속고서야 그 사람을 한 번 더 믿어 볼게요.'], a: 0, vi: '-는 셈 치고', chv: ['Coi như bị lừa, tôi sẽ tin anh ấy thêm một lần.', 'sai: phải là 셈 치고', 'Coi như bị lừa mà nhất định không tin (mâu thuẫn)', '"bị lừa rồi mới tin" (sai ý)'] }
    ]
  }
});

TESTS.mokpo = [
  { sec: 'nghe', audio: '협상이 오래 걸리면 그냥 상대 나라 조건을 받아들일 거예요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['아니요, 늦어질지언정 국익을 포기할 수는 없어요.', '협상은 재미있어요.', '저는 내일 출장 가요.', '날씨가 추워요.'], a: 0, vi: 'Hỏi có cứ chấp nhận điều kiện của nước kia không → -(으)ㄹ지언정.', pv: 'Nếu đàm phán kéo dài thì anh sẽ cứ chấp nhận điều kiện của nước đối phương à?', chv: ['Không, thà chậm trễ chứ không thể từ bỏ lợi ích quốc gia.', 'Đàm phán thú vị lắm.', 'Ngày mai tôi đi công tác.', 'Trời lạnh.'] },
  { sec: 'nghe', audio: '처음 한국에 왔을 때 한국어로 말하는 게 어땠어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['틀릴세라 한마디 한마디 조심스럽게 말했어요.', '한국어 책을 샀어요.', '한국은 겨울이 추워요.', '저는 학생이에요.'], a: 0, vi: 'Hỏi hồi mới đến nói tiếng Hàn thế nào → -(으)ㄹ세라.', pv: 'Hồi mới đến Hàn Quốc, bạn nói tiếng Hàn thế nào?', chv: ['Sợ nói sai nên từng câu tôi đều nói dè dặt.', 'Tôi đã mua sách tiếng Hàn.', 'Mùa đông Hàn Quốc lạnh.', 'Tôi là học sinh.'] },
  { sec: 'nghe', audio: '이렇게 줄이 긴데 계속 기다릴 거예요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['아니요, 한 시간이나 기다릴 바에는 차라리 다른 데로 가요.', '줄이 길어요.', '저는 기다리는 걸 좋아해요.', '어제 갔어요.'], a: 0, vi: 'Hỏi có chờ tiếp không → -(으)ㄹ 바에는.', pv: 'Hàng dài thế này mà bạn vẫn định chờ tiếp à?', chv: ['Không, thà đi chỗ khác còn hơn chờ cả tiếng.', 'Hàng dài.', 'Tôi thích chờ đợi.', 'Hôm qua tôi đi rồi.'] },
  { sec: 'nghe', audio: '오늘 아침 그 배는 몇 시쯤 항구를 떠났어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['해가 뜰락 말락 할 때 떠났어요.', '배가 아파요.', '항구가 넓어요.', '저는 배를 좋아해요.'], a: 0, vi: 'Hỏi tàu rời cảng lúc nào → -(으)ㄹ락 말락. (배 vừa là "tàu" vừa là "bụng")', pv: 'Sáng nay con tàu ấy rời cảng khoảng mấy giờ?', chv: ['Nó rời đi lúc mặt trời vừa sắp mọc.', 'Tôi đau bụng.', 'Bến cảng rộng.', 'Tôi thích tàu thuyền.'] },
  { sec: 'nghe', audio: '안내 말씀 드립니다. 오늘 목포 앞바다에 풍랑 주의보가 내려졌습니다. 이에 따라 흑산도와 홍도로 가는 여객선은 오전 9시 배를 마지막으로 운항을 멈춥니다. 이미 표를 사신 분은 여객선 터미널 2층 매표소에서 전액 환불받으실 수 있습니다. 내일 운항 여부는 오늘 저녁 6시에 홈페이지에 알려 드리겠습니다.', ins: 'Thông báo nói gì?', ch: ['Người đã mua vé được hoàn lại toàn bộ tiền ở tầng 2', 'Tàu chạy bình thường cả ngày', 'Lịch tàu ngày mai sẽ báo vào sáng mai', 'Quầy bán vé ở tầng 1'], a: 0, vi: '전액 환불받으실 수 있습니다 = được hoàn lại toàn bộ tiền; 9시 배를 마지막으로 = chuyến 9 giờ là chuyến cuối', pv: 'Xin thông báo. Hôm nay đã có cảnh báo sóng gió ở vùng biển trước Mokpo. Vì vậy tàu khách đi đảo Heuksan và đảo Hong sẽ ngừng chạy sau chuyến 9 giờ sáng. Hành khách đã mua vé có thể được hoàn lại toàn bộ tiền ở quầy bán vé tầng 2 bến tàu khách. Việc tàu có chạy ngày mai hay không sẽ được báo trên trang web lúc 6 giờ tối nay.' },
  { sec: 'nghe', audio: '저는 베트남에서 온 결혼 이민자예요. 처음에는 한국어를 몰라서 시장에 가는 것도 무서웠어요. 그런데 센터에서 한국어를 배우고 친구들을 사귀면서 자신감이 생겼어요. 지금은 한국 사람 못지않게 한국어를 잘한다는 말을 들어요. 요즘은 새로 온 이민자들에게 통역을 해 주고 있어요.', ins: 'Câu nào đúng với người nói?', ch: ['Bây giờ người nói làm phiên dịch cho người nhập cư mới đến', 'Người nói chưa từng học tiếng Hàn ở trung tâm', 'Lúc đầu người nói rất thích đi chợ', 'Người nói vẫn chưa có bạn ở Hàn Quốc'], a: 0, vi: '새로 온 이민자들에게 통역을 해 주고 있어요 = đang làm phiên dịch cho những người nhập cư mới đến', pv: 'Tôi là người nhập cư theo diện kết hôn đến từ Việt Nam. Lúc đầu không biết tiếng Hàn nên ngay cả đi chợ tôi cũng sợ. Nhưng nhờ học tiếng Hàn ở trung tâm và kết bạn, tôi đã có tự tin. Giờ người ta khen tôi nói tiếng Hàn giỏi không kém người Hàn. Dạo này tôi đang làm phiên dịch cho những người nhập cư mới đến.' },
  { sec: 'đọc', ko: '[해상케이블카 이용 안내]\n· 운행 시간: 오전 9시 ~ 오후 9시\n· 표는 매표소에서 사거나 인터넷으로 예매할 수 있습니다.\n· 바람이 초속 15m 이상 불면 운행을 멈춥니다.\n· 유달산 정류장에서 내려 산책을 한 뒤 다시 탈 수 있습니다.', ins: 'Câu nào đúng?', ch: ['Có thể xuống ở trạm núi Yudal đi dạo rồi lên lại', 'Cáp treo chạy suốt 24 giờ', 'Gió mạnh mấy cũng vẫn chạy', 'Chỉ mua được vé qua mạng'], a: 0, vi: '내려 산책을 한 뒤 다시 탈 수 있습니다 = xuống đi dạo rồi có thể lên lại; 초속 15m 이상 = từ 15 m/giây trở lên', pv: '[Hướng dẫn đi cáp treo trên biển] Giờ chạy: 9 giờ sáng – 9 giờ tối. Vé mua ở quầy bán vé hoặc đặt trước qua mạng. Gió từ 15 m/giây trở lên thì ngừng chạy. Có thể xuống ở trạm núi Yudal đi dạo rồi lên lại.' },
  { sec: 'đọc', ko: '가: 그 식당 음식은 어땠어요?\n나: 정말 맛있었어요. 우리 엄마 요리 (    ) 맛있더라고요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['못지않게', '일지언정', '일세라', '인 셈 치고'], a: 0, vi: 'Ngon không kém mẹ nấu → 못지않게.', pv: 'A: Món ăn ở quán đó thế nào?  B: Ngon lắm. Ngon (  ) món mẹ tôi nấu.', chv: ['không kém', 'thà là', 'sợ rằng là', 'coi như là'] },
  { sec: 'đọc', ko: '가: 동생에게 조심하라고 말했어요?\n나: 네, 여러 번 (    ) 결국 또 넘어졌어요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['말했건만', '말할 바에는', '말할락 말락', '말하고서야'], a: 0, vi: 'Đã nói nhiều lần vậy mà vẫn ngã → -건만.', pv: 'A: Bạn đã bảo em cẩn thận chưa?  B: Rồi, tôi đã (  ) nhiều lần vậy mà rốt cuộc em lại ngã.', chv: ['nói vậy mà', 'thà … còn hơn nói', 'suýt nói', 'nói rồi mới'] },
  { sec: 'đọc', ko: '목포는 1897년에 개항한 항구 도시이다. 개항 이후 일본 사람들이 많이 들어와 살면서 거리에는 일본식 건물과 서양식 건물이 함께 세워졌다. 일제 강점기에 목포항은 이 지역의 쌀과 목화, 소금을 일본으로 실어 나르는 곳이었다. 지금 목포에는 그 시절의 건물이 많이 남아 있는데, 옛 일본 영사관 건물은 근대역사관으로 바뀌어 아픈 역사를 보여 주고 있다.', ins: 'Câu nào đúng với đoạn văn?', ch: ['Tòa lãnh sự quán Nhật cũ nay là bảo tàng lịch sử cận đại', 'Mokpo mở cửa cảng sau năm 1945', 'Ở Mokpo không còn tòa nhà nào của thời đó', 'Cảng Mokpo chở gạo từ Nhật sang Hàn Quốc'], a: 0, vi: '옛 일본 영사관 건물은 근대역사관으로 바뀌어 = tòa lãnh sự quán Nhật cũ đã đổi thành bảo tàng lịch sử cận đại; 실어 나르는 = chở đi', pv: 'Mokpo là thành phố cảng mở cửa năm 1897. Sau khi mở cảng, nhiều người Nhật đến sống nên trên phố mọc lên cả nhà kiểu Nhật lẫn nhà kiểu phương Tây. Thời Nhật chiếm đóng, cảng Mokpo là nơi chở gạo, bông và muối của vùng này sang Nhật. Ngày nay ở Mokpo còn lại nhiều tòa nhà của thời ấy; tòa lãnh sự quán Nhật cũ đã trở thành bảo tàng lịch sử cận đại, cho thấy một trang sử đau thương.' }
];

Object.assign(NPCS, {
  diplomatyoo: { name: 'Bà Seonhee', ko: '전직 외교관 유선희', topic: 'diplomacy' },
  mentorthu: { name: 'Chị Thu', ko: '다문화가족지원센터 통역사 응우옌 티 투', topic: 'multiculture' },
  fisherseo: { name: 'Chú Daeho', ko: '김 양식 어민 서대호', topic: 'ocean' },
  teacherbang: { name: 'Thầy Seokjin', ko: '역사 교사 방석진', topic: 'modernhistory' },
  captainmo: { name: 'Chú Jeonghun', ko: '여객선 선장 모정훈', topic: 'test' }
});

Object.assign(QUEST, {
  diplomacy: { text: 'Gặp bà Seonhee, nhà ngoại giao về hưu, trước trung tâm giao lưu quốc tế', npc: 'diplomatyoo' },
  multiculture: { text: 'Ghé trung tâm hỗ trợ gia đình đa văn hóa gặp chị Thu, người Việt ở Mokpo', npc: 'mentorthu' },
  ocean: { text: 'Gặp chú Daeho, ngư dân nuôi rong biển, bên giàn phơi rong trên bến cá', npc: 'fisherseo' },
  modernhistory: { text: 'Đi cùng thầy Seokjin đến Bảo tàng lịch sử cận đại gạch đỏ', npc: 'teacherbang' },
  test_mokpo: { text: 'Làm bài thi thử với chú Jeonghun, thuyền trưởng tàu khách, trước bến tàu khách', npc: 'captainmo' },
  done_mokpo: { text: 'Bạn đã học xong Vùng 32. Đi xe buýt ở cổng phía đông tới Vùng 33 (Goheung, thị trấn vũ trụ đầu xuân)', npc: null }
});

TEST_INTRO.mokpo = [
  { s: 'npc', ko: '어서 와요. 나는 목포에서 섬으로 가는 여객선을 이십오 년째 몰고 있는 선장 모정훈이에요. 오늘은 바람이 세서 배가 잠깐 쉬고 있어요.', rom: 'eoseo wayo. naneun mokpoeseo seomeuro ganeun yeogaekseoneul isibo nyeonjjae molgo inneun seonjang mojeonghunieyo. oneureun barami seseo baega jamkkan swigo isseoyo.', vi: 'Vào đây cháu. Chú là Mo Jeonghun, thuyền trưởng đã lái tàu khách từ Mokpo ra các đảo hai mươi lăm năm. Hôm nay gió mạnh nên tàu tạm nghỉ.' },
  { s: 'npc', ko: '배가 다시 뜰 때까지 시험 한번 볼까요? 다 맞히면 섬에 갈 때 내 옆자리에 태워 줄게요. 자, 출발해 볼까요?', rom: 'baega dasi tteul ttaekkaji siheom hanbeon bolkkayo? da matimyeon seome gal ttae nae yeopjjarie taewo julgeyo. ja, chulbalhae bolkkayo?', vi: 'Trong lúc chờ tàu chạy lại, mình làm bài thi nhé? Làm đúng hết thì khi ra đảo chú sẽ cho cháu ngồi cạnh chú. Nào, xuất phát nhé? 6 câu nghe, 4 câu đọc, giống đề TOPIK II.' }
];
