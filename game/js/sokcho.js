// Hàn Du Ký — Vùng 24: Sokcho và núi Seorak mùa thu (TOPIK 4, vùng 3). Bảo vệ thiên nhiên, biến đổi khí hậu, rác thải và tái chế, tiết kiệm năng lượng
REGIONS.sokcho = { n: 24, lv: 4, name: 'Sokcho và núi Seorak mùa thu', ko: '가을의 속초와 설악산', short: 'Sokcho', topics: ['parkguard', 'climatecrisis', 'wastecut', 'energysave'], test: 'abaigran', explore: 'sokchocity', spawn: [130, 640] };
REGION_ORDER.push('sokcho');
Object.assign(TOPIC_NAME, { parkguard: 'Bảo vệ thiên nhiên', climatecrisis: 'Biến đổi khí hậu', wastecut: 'Rác thải và tái chế', energysave: 'Tiết kiệm năng lượng', sokchocity: 'Khám phá Sokcho' });
Object.assign(TOPIC_KO, { parkguard: '자연 보호', climatecrisis: '기후 변화', wastecut: '쓰레기와 재활용', energysave: '에너지를 아끼는 생활', sokchocity: '속초' });

Object.assign(W, {
  // ── Bảo vệ thiên nhiên ──
  gungnipgongwon: { ko: '국립공원', rom: 'gungnip gongwon', vi: 'Vườn quốc gia', t: 'parkguard', ic: 'i:natpark' },
  saengtaegye: { ko: '생태계', rom: 'saengtaegye', vi: 'Hệ sinh thái', t: 'parkguard', ic: 'i:ecosystem' },
  wigijong: { ko: '멸종 위기종', rom: 'myeoljong wigijong', vi: 'Loài có nguy cơ tuyệt chủng', t: 'parkguard', ic: 'i:goralwarn' },
  yasaeng: { ko: '야생 동물', rom: 'yasaeng dongmul', vi: 'Động vật hoang dã', t: 'parkguard', ic: 'i:wildanimal' },
  seosikji: { ko: '서식지', rom: 'seosikji', vi: 'Nơi sinh sống (của động vật, thực vật)', t: 'parkguard', ic: 'i:habitat' },
  hweson: { ko: '훼손하다', rom: 'hwesonhada', vi: 'Làm hư hại, phá hoại (thiên nhiên, di sản)', t: 'parkguard', ic: 'i:natdamage' },
  tambangno: { ko: '탐방로', rom: 'tambangno', vi: 'Đường mòn tham quan (trong núi, vườn quốc gia)', t: 'parkguard', ic: 'i:trailpath' },
  churipgeumji: { ko: '출입 금지', rom: 'churip geumji', vi: 'Cấm vào', t: 'parkguard', ic: 'i:noentry' },
  bojon: { ko: '보존하다', rom: 'bojonhada', vi: 'Bảo tồn, giữ nguyên vẹn', t: 'parkguard', ic: 'i:preserve' },
  s_saengtaegye: { ko: '설악산에는 2천 종이 넘는 동식물이 살고 있어서 생태계가 아주 풍부해요.', rom: 'seoraksaneneun icheon jongi neomneun dongsingmuri salgo isseoseo saengtaegyega aju pungbuhaeyo.', vi: 'Ở núi Seorak có hơn 2.000 loài động thực vật sinh sống nên hệ sinh thái rất phong phú.', t: 'parkguard' },
  s_ppunida: { ko: '예전에는 많았는데, 지금은 설악산에 몇백 마리가 남아 있을 뿐이에요.', rom: 'yejeoneneun manatneunde, jigeumeun seoraksane myeotbaek mariga nama isseul ppunieyo.', vi: 'Trước đây có nhiều, nhưng giờ ở núi Seorak chỉ còn lại vài trăm con mà thôi.', t: 'parkguard' },
  s_ppunida2: { ko: '아니요, 저는 멀리서 사진을 찍었을 뿐이에요.', rom: 'aniyo, jeoneun meolliseo sajineul jjigeosseul ppunieyo.', vi: 'Không, tôi chỉ chụp ảnh từ xa thôi.', t: 'parkguard' },
  s_gobo: { ko: '저도 레인저가 되고 보니 작은 쓰레기 하나도 동물에게 위험하다는 걸 알게 됐어요.', rom: 'jeodo reinjeoga doego boni jageun sseuregi hanado dongmurege wiheomhadaneun geol alge dwaesseoyo.', vi: 'Tôi cũng vậy, làm kiểm lâm rồi mới biết ngay cả một mẩu rác nhỏ cũng nguy hiểm cho động vật.', t: 'parkguard' },
  s_gobo2: { ko: '이야기를 듣고 보니 사진을 찍으려고 탐방로 밖으로 나간 게 잘못이었네요.', rom: 'iyagireul deutgo boni sajineul jjigeuryeogo tambangno bakkeuro nagan ge jalmosieonneyo.', vi: 'Nghe chuyện rồi mới thấy việc tôi ra ngoài đường mòn để chụp ảnh là sai.', t: 'parkguard' },
  s_bojon: { ko: '출입 금지 구역은 동식물이 쉴 수 있도록 자연 그대로 보존하는 곳이에요.', rom: 'churip geumji guyeogeun dongsingmuri swil su itdorok jayeon geudaero bojonhaneun gosieyo.', vi: 'Khu vực cấm vào là nơi giữ nguyên thiên nhiên để động thực vật được yên ổn nghỉ ngơi.', t: 'parkguard' },

  // ── Biến đổi khí hậu ──
  gihuwigi: { ko: '기후 위기', rom: 'gihu wigi', vi: 'Khủng hoảng khí hậu', t: 'climatecrisis', ic: 'i:earthfever' },
  onsilgaseu: { ko: '온실가스', rom: 'onsilgaseu', vi: 'Khí nhà kính', t: 'climatecrisis', ic: 'i:ghgas' },
  baechul: { ko: '배출하다', rom: 'baechulhada', vi: 'Thải ra (khí, rác)', t: 'climatecrisis', ic: 'i:emission' },
  isanggihu: { ko: '이상 기후', rom: 'isang gihu', vi: 'Thời tiết bất thường, khí hậu cực đoan', t: 'climatecrisis', ic: 'i:weirdweather' },
  sanbul: { ko: '산불', rom: 'sanbul', vi: 'Cháy rừng', t: 'climatecrisis', ic: 'i:wildfire' },
  haesumyeon: { ko: '해수면', rom: 'haesumyeon', vi: 'Mực nước biển (해수면이 상승하다 = nước biển dâng)', t: 'climatecrisis', ic: 'i:sealevel' },
  tansojungnip: { ko: '탄소 중립', rom: 'tanso jungnip', vi: 'Trung hòa carbon: lượng khí thải ra bằng lượng được hấp thụ', t: 'climatecrisis', ic: 'i:carbonzero' },
  yeonghyang: { ko: '영향을 미치다', rom: 'yeonghyangeul michida', vi: 'Gây ảnh hưởng (đến …)', t: 'climatecrisis', ic: 'i:ripple' },
  daeeung: { ko: '대응하다', rom: 'daeeunghada', vi: 'Ứng phó, đối phó', t: 'climatecrisis', ic: 'i:teamact' },
  s_onsilgaseu: { ko: '자동차와 공장에서 나오는 온실가스가 지구를 점점 뜨겁게 만들어요.', rom: 'jadongchawa gongjangeseo naoneun onsilgaseuga jigureul jeomjeom tteugeopge mandeureoyo.', vi: 'Khí nhà kính thải ra từ ô tô và nhà máy làm Trái Đất ngày càng nóng lên.', t: 'climatecrisis' },
  s_inhae: { ko: '건조한 날씨와 강한 바람으로 인해 강원도에서는 봄마다 큰 산불이 나요.', rom: 'geonjohan nalssiwa ganghan barameuro inhae gangwondoeseoneun bommada keun sanburi nayo.', vi: 'Do thời tiết khô hanh và gió mạnh, ở Gangwon mùa xuân nào cũng xảy ra cháy rừng lớn.', t: 'climatecrisis' },
  s_inhae2: { ko: '이상 기후로 인해 가을인데도 여름처럼 더운 날이 많아요.', rom: 'isang gihuro inhae gaeurindedo yeoreumcheoreom deoun nari manayo.', vi: 'Do thời tiết bất thường nên dù là mùa thu mà vẫn có nhiều ngày nóng như mùa hè.', t: 'climatecrisis' },
  s_jocha: { ko: '오징어로 유명한 속초에서조차 이제는 오징어를 보기 힘들대요.', rom: 'ojingeoro yumyeonghan sokchoeseojocha ijeneun ojingeoreul bogi himdeuldaeyo.', vi: 'Nghe nói ngay cả ở Sokcho nổi tiếng về mực mà giờ cũng khó thấy mực.', t: 'climatecrisis' },
  s_jocha2: { ko: '네, 요즘은 초등학생조차 탄소 중립이 무엇인지 알아요.', rom: 'ne, yojeumeun chodeunghaksaengjocha tanso jungnibi mueosinji arayo.', vi: 'Vâng, dạo này ngay cả học sinh tiểu học cũng biết trung hòa carbon là gì.', t: 'climatecrisis' },
  s_daeeung: { ko: '기후 변화는 우리 모두의 생활에 영향을 미치니까 함께 대응해야 해요.', rom: 'gihu byeonhwaneun uri moduui saenghware yeonghyangeul michinikka hamkke daeeunghaeya haeyo.', vi: 'Biến đổi khí hậu ảnh hưởng đến cuộc sống của tất cả chúng ta nên phải cùng nhau ứng phó.', t: 'climatecrisis' },

  // ── Rác thải và tái chế ──
  jongnyangje: { ko: '종량제 봉투', rom: 'jongnyangje bongtu', vi: 'Túi rác trả phí theo lượng (mua ở cửa hàng, siêu thị)', t: 'wastecut', ic: 'i:paybag' },
  eumsingmul: { ko: '음식물 쓰레기', rom: 'eumsingmul sseuregi', vi: 'Rác thức ăn thừa', t: 'wastecut', ic: 'i:foodwaste' },
  hengguda: { ko: '헹구다', rom: 'hengguda', vi: 'Tráng, súc (cho sạch)', t: 'wastecut', ic: 'i:rinse' },
  rabel: { ko: '라벨을 떼다', rom: 'rabereul ttaeda', vi: 'Bóc nhãn (chai, lọ)', t: 'wastecut', ic: 'i:peellabel' },
  mudantugi: { ko: '무단 투기', rom: 'mudan tugi', vi: 'Vứt rác trái phép', t: 'wastecut', ic: 'i:dumping' },
  gwadaepojang: { ko: '과대 포장', rom: 'gwadae pojang', vi: 'Đóng gói quá mức', t: 'wastecut', ic: 'i:overpack' },
  dahoeyonggi: { ko: '다회용기', rom: 'dahoeyonggi', vi: 'Hộp đựng dùng được nhiều lần', t: 'wastecut', ic: 'i:reusebox' },
  saehwaryong: { ko: '새활용', rom: 'saehwaryong', vi: 'Tái chế sáng tạo (upcycling): biến đồ bỏ đi thành đồ mới có giá trị hơn', t: 'wastecut', ic: 'i:upcycle' },
  jawon: { ko: '자원', rom: 'jawon', vi: 'Tài nguyên (자원을 아끼다 = tiết kiệm tài nguyên)', t: 'wastecut', ic: 'i:resourceore' },
  s_jongnyangje: { ko: '일반 쓰레기는 꼭 종량제 봉투에 담아서 버려야 해요.', rom: 'ilban sseuregineun kkok jongnyangje bongtue damaseo beoryeoya haeyo.', vi: 'Rác thường nhất định phải cho vào túi rác trả phí rồi mới vứt.', t: 'wastecut' },
  s_ttara: { ko: '지역에 따라 쓰레기를 버리는 요일과 방법이 달라요.', rom: 'jiyeoge ttara sseuregireul beorineun yoilgwa bangbeobi dallayo.', vi: 'Tùy theo khu vực mà ngày và cách đổ rác khác nhau.', t: 'wastecut' },
  s_ttara2: { ko: '동네에 따라 규칙이 다르니까 주민센터에 먼저 물어봐야겠어요.', rom: 'dongnee ttara gyuchigi dareunikka jumin senteoe meonjeo mureobwayagesseoyo.', vi: 'Quy định khác nhau tùy theo khu phố nên tôi phải hỏi ủy ban phường trước.', t: 'wastecut' },
  s_namana: { ko: '라벨을 안 떼고 버리면 분리수거를 하나 마나예요.', rom: 'rabereul an ttego beorimyeon bullisugeoreul hana manayeyo.', vi: 'Không bóc nhãn mà vứt thì có phân loại rác cũng như không.', t: 'wastecut' },
  s_namana2: { ko: '아니요, 헹구지 않고 넣으면 재활용 통에 넣으나 마나예요.', rom: 'aniyo, hengguji anko neoeumyeon jaehwaryong tonge neoeuna manayeyo.', vi: 'Không, không tráng mà bỏ vào thì bỏ vào thùng tái chế cũng như không.', t: 'wastecut' },
  s_saehwaryong: { ko: '버려진 현수막으로 가방을 만드는 것처럼 새활용을 하면 쓰레기가 새 물건이 돼요.', rom: 'beoryeojin hyeonsumageuro gabangeul mandeuneun geotcheoreom saehwaryongeul hamyeon sseuregiga sae mulgeoni dwaeyo.', vi: 'Giống như làm túi xách từ băng rôn bỏ đi, tái chế sáng tạo biến rác thành đồ mới.', t: 'wastecut' },

  // ── Tiết kiệm năng lượng ──
  eneojijeollyak: { ko: '에너지 절약', rom: 'eneoji jeollyak', vi: 'Tiết kiệm năng lượng', t: 'energysave', ic: 'i:powersave' },
  jeongiyogeum: { ko: '전기 요금', rom: 'jeongi yogeum', vi: 'Tiền điện', t: 'energysave', ic: 'i:powerbill' },
  daegijeollyeok: { ko: '대기 전력', rom: 'daegi jeollyeok', vi: 'Điện chờ: máy cắm điện mà không dùng vẫn hao điện', t: 'energysave', ic: 'i:standby' },
  peulleogeu: { ko: '플러그를 뽑다', rom: 'peulleogeureul ppopda', vi: 'Rút phích cắm', t: 'energysave', ic: 'i:unplug' },
  jeokjeongondo: { ko: '적정 온도', rom: 'jeokjeong ondo', vi: 'Nhiệt độ phù hợp (적정 실내 온도 = nhiệt độ trong phòng phù hợp)', t: 'energysave', ic: 'i:righttemp' },
  taeyanggwang: { ko: '태양광', rom: 'taeyanggwang', vi: 'Ánh sáng mặt trời (태양광 발전 = điện mặt trời)', t: 'energysave', ic: 'i:solarpanel' },
  sinjaesaeng: { ko: '신재생 에너지', rom: 'sinjaesaeng eneoji', vi: 'Năng lượng tái tạo: mặt trời, gió, nước…', t: 'energysave', ic: 'i:renewable' },
  sobi: { ko: '소비하다', rom: 'sobihada', vi: 'Tiêu thụ, tiêu dùng', t: 'energysave', ic: 'i:powerconsume' },
  danyeol: { ko: '단열', rom: 'danyeol', vi: 'Cách nhiệt (단열이 잘되다 = cách nhiệt tốt)', t: 'energysave', ic: 'i:insulate' },
  s_taeyanggwang: { ko: '지붕 위에 있는 게 태양광 패널이에요. 햇빛으로 전기를 만들지요.', rom: 'jibung wie inneun ge taeyanggwang paeneorieyo. haetbicheuro jeongireul mandeuljiyo.', vi: 'Thứ trên mái là tấm pin mặt trời. Nó làm ra điện từ ánh nắng.', t: 'energysave' },
  s_manhaedo: { ko: '우리 펜션만 해도 태양광을 단 뒤로 전기 요금이 절반으로 줄었어요.', rom: 'uri pensyeonman haedo taeyanggwangeul dan dwiro jeongi yogeumi jeolbaneuro jureosseoyo.', vi: 'Chỉ riêng nhà nghỉ của tôi thôi, từ khi lắp pin mặt trời tiền điện đã giảm một nửa.', t: 'energysave' },
  s_manhaedo2: { ko: '네, 제 고향만 해도 지붕에 태양광 패널을 단 집이 많아요.', rom: 'ne, je gohyangman haedo jibunge taeyanggwang paeneoreul dan jibi manayo.', vi: 'Vâng, chỉ riêng quê tôi thôi cũng có nhiều nhà lắp pin mặt trời trên mái.', t: 'energysave' },
  s_daegijeollyeok: { ko: '텔레비전을 꺼도 플러그가 꽂혀 있으면 대기 전력이 계속 나가요.', rom: 'tellebijeoneul kkeodo peulleogeuga kkochyeo isseumyeon daegi jeollyeogi gyesok nagayo.', vi: 'Dù tắt tivi nhưng nếu phích vẫn cắm thì điện chờ vẫn tiếp tục hao.', t: 'energysave' },
  s_hanpyeon: { ko: '창문을 바꿔서 단열을 강화하는 한편 오래된 전구도 모두 LED로 바꿨어요.', rom: 'changmuneul bakkwoseo danyeoreul ganghwahaneun hanpyeon oraedoen jeongudo modu elidiro bakkwosseoyo.', vi: 'Tôi thay cửa sổ để tăng cách nhiệt, đồng thời đổi hết bóng đèn cũ sang đèn LED.', t: 'energysave' },
  s_hanpyeon2: { ko: '네, 석탄 발전을 줄이는 한편 신재생 에너지를 늘리고 있대요.', rom: 'ne, seoktan baljeoneul jurineun hanpyeon sinjaesaeng eneojireul neulligo itdaeyo.', vi: 'Vâng, nghe nói nhà nước giảm nhiệt điện than, đồng thời tăng năng lượng tái tạo.', t: 'energysave' },

  // ── Khám phá Sokcho (biển hiệu, đồ vật) ──
  sk_sokcho: { ko: '속초', rom: 'sokcho', vi: 'Sokcho: thành phố biển ở đông bắc Hàn Quốc, nằm giữa núi Seorak và biển Đông', t: 'sokchocity' },
  sk_seoraksan: { ko: '설악산', rom: 'seoraksan', vi: 'Núi Seorak: vườn quốc gia nổi tiếng nhất Hàn Quốc về lá đỏ mùa thu', t: 'sokchocity' },
  sk_danpung: { ko: '단풍', rom: 'danpung', vi: 'Lá đỏ, lá vàng mùa thu (단풍놀이 = đi ngắm lá đỏ)', t: 'sokchocity' },
  sk_gaetbae: { ko: '갯배', rom: 'gaetbae', vi: 'Phà kéo dây: thuyền phẳng chở người qua lạch nước, người trên thuyền kéo dây cho thuyền đi', t: 'sokchocity' },
  sk_abaimaeul: { ko: '아바이마을', rom: 'abai maeul', vi: 'Làng Abai: làng do người từ miền Bắc chạy nạn sang lập nên sau chiến tranh (아바이 = “ông, bố” theo tiếng vùng Hamgyeong)', t: 'sokchocity' },
  sk_dakgangjeong: { ko: '닭강정', rom: 'dakgangjeong', vi: 'Gà rán sốt cay ngọt: món nổi tiếng của chợ Sokcho', t: 'sokchocity' },
  sk_susansijang: { ko: '관광수산시장', rom: 'gwangwang susan sijang', vi: 'Chợ du lịch và hải sản: chợ trung tâm của Sokcho', t: 'sokchocity' },
  sk_yeonggeumjeong: { ko: '영금정', rom: 'yeonggeumjeong', vi: 'Đình Yeonggeumjeong: đình nhỏ trên ghềnh đá ven biển Sokcho; tên gọi nói sóng vỗ vào đá nghe như tiếng đàn', t: 'sokchocity' },
  sk_heundeulbawi: { ko: '흔들바위', rom: 'heundeulbawi', vi: 'Tảng đá rung: tảng đá lớn ở núi Seorak, đẩy thì rung nhẹ mà không rơi', t: 'sokchocity' },
  sk_ojingeo: { ko: '오징어', rom: 'ojingeo', vi: 'Mực ống (오징어를 말리다 = phơi mực)', t: 'sokchocity' },
  sk_cheongchoho: { ko: '청초호', rom: 'cheongchoho', vi: 'Hồ Cheongchoho: hồ nước lợ giữa thành phố Sokcho, thông ra biển', t: 'sokchocity' },
  sk_sanbuljosim: { ko: '산불 조심', rom: 'sanbul josim', vi: 'Cẩn thận cháy rừng: biển nhắc ở cửa rừng vào mùa khô', t: 'sokchocity' },
  sk_sanyang: { ko: '산양', rom: 'sanyang', vi: 'Sơn dương đuôi dài (goral): loài quý hiếm sống trên vách đá núi Seorak', t: 'sokchocity' }
});

Object.assign(TOPICS, {
  parkguard: {
    npc: 'rangerchoi',
    steps: [
      { s: 'npc', ko: '설악산 국립공원에 오신 것을 환영합니다. 저는 국립공원 레인저 최민재예요.', rom: 'seoraksan gungnip gongwone osin geoseul hwanyeonghamnida. jeoneun gungnip gongwon reinjeo choeminjaeyeyo.', vi: 'Chào mừng bạn đến vườn quốc gia núi Seorak. Tôi là kiểm lâm Choi Minjae.' },
      { learn: ['gungnipgongwon', 'saengtaegye'] },
      { q: 'lp', w: 'gungnipgongwon' },
      { q: 'rp', w: 'saengtaegye' },
      { s: 'npc', w: 's_saengtaegye' },
      { r: [['단풍이 정말 아름답네요. 이렇게 큰 국립공원은 처음 와 봐요.', 'danpungi jeongmal areumdamneyo. ireoke keun gungnip gongwoneun cheoeum wa bwayo.', 'Lá đỏ đẹp thật. Lần đầu tôi đến một vườn quốc gia lớn thế này.'], ['생태계는 어디에서 팔아요?', 'saengtaegyeneun eodieseo parayo?', 'Hệ sinh thái bán ở đâu ạ?', 'Hệ sinh thái không phải thứ để mua'], 'aniyo'], ok: [0], h: 'Khen lá đỏ đẹp và nói đây là lần đầu bạn đến vườn quốc gia lớn như vậy' },
      { learn: ['wigijong', 'yasaeng'] },
      { q: 'lp', w: 'wigijong' },
      { q: 'rp', w: 'yasaeng' },
      { s: 'npc', ko: '저기 바위 위를 보세요. 산양이에요! 산양은 천연기념물이자 멸종 위기종인 야생 동물이에요.', rom: 'jeogi bawi wireul boseyo. sanyangieyo! sanyangeun cheonyeon ginyeommurija myeoljong wigijongin yasaeng dongmurieyo.', vi: 'Nhìn lên tảng đá kia kìa. Sơn dương đấy! Sơn dương vừa là di sản thiên nhiên vừa là loài động vật hoang dã có nguy cơ tuyệt chủng.' },
      { gram: 'g_ppunida' },
      { s: 'npc', w: 's_ppunida' },
      { s: 'npc', ko: '그런데 혹시 아까 산양한테 과자를 줬어요? 누가 과자를 주는 걸 봤다는 사람이 있어서요.', rom: 'geureonde hoksi akka sanyanghante gwajareul jwosseoyo? nuga gwajareul juneun geol bwatdaneun sarami isseoseoyo.', vi: 'Mà có phải lúc nãy bạn cho sơn dương ăn bánh không? Có người bảo thấy ai đó cho nó ăn bánh.' },
      { r: ['s_ppunida2', ['아니요, 저는 멀리서 사진을 찍는 뿐이에요.', 'aniyo, jeoneun meolliseo sajineul jjingneun ppunieyo.', '(sai)', 'Mẫu: V-았/었을 뿐이에요 → 찍었을 뿐이에요'], ['네, 저는 과자를 줬을 뿐이에요. 아무것도 주지 않았어요.', 'ne, jeoneun gwajareul jwosseul ppunieyo. amugeotdo juji anasseoyo.', 'Vâng, tôi chỉ cho bánh thôi. Tôi không cho gì cả.', 'Mâu thuẫn: vừa nói cho bánh vừa nói không cho gì']], ok: [0], h: 'Nói: không, bạn chỉ chụp ảnh từ xa thôi' },
      { learn: ['seosikji'] },
      { q: 'rp', w: 'seosikji' },
      { s: 'npc', ko: '사람이 주는 음식에 익숙해지면 산양이 서식지를 떠나 도로까지 내려와요. 그러면 정말 위험해요.', rom: 'sarami juneun eumsige iksukaejimyeon sanyangi seosikjireul tteona dorokkaji naeryeowayo. geureomyeon jeongmal wiheomhaeyo.', vi: 'Nếu quen với thức ăn con người cho, sơn dương sẽ rời nơi sinh sống, xuống tận đường xe chạy. Như thế rất nguy hiểm.' },
      { learn: ['hweson', 'tambangno'] },
      { q: 'lp', w: 'hweson' },
      { q: 'rp', w: 'tambangno' },
      { s: 'npc', ko: '탐방로 밖으로 걸으면 식물 뿌리가 밟혀서 자연이 훼손돼요.', rom: 'tambangno bakkeuro georeumyeon singmul ppuriga balpyeoseo jayeoni hwesondwaeyo.', vi: 'Đi ra ngoài đường mòn tham quan thì rễ cây bị giẫm lên, thiên nhiên bị hư hại.' },
      { gram: 'g_gobo' },
      { s: 'npc', w: 's_gobo' },
      { s: 'npc', ko: '오늘 제 이야기를 들으니까 어때요?', rom: 'oneul je iyagireul deureunikka eottaeyo?', vi: 'Nghe tôi kể hôm nay, bạn thấy thế nào?' },
      { r: ['s_gobo2', ['이야기를 듣고 봐서 사진을 찍으려고 탐방로 밖으로 나간 게 잘못이었네요.', 'iyagireul deutgo bwaseo sajineul jjigeuryeogo tambangno bakkeuro nagan ge jalmosieonneyo.', '(sai)', 'Mẫu: V-고 보니 → 듣고 보니'], ['이야기를 듣고 보니 탐방로 밖으로 더 자주 나가야겠어요.', 'iyagireul deutgo boni tambangno bakkeuro deo jaju nagayagesseoyo.', 'Nghe chuyện rồi mới thấy tôi phải ra ngoài đường mòn thường xuyên hơn.', 'Ngược ý: phải đi trong đường mòn']], ok: [0], h: 'Nói: nghe chuyện rồi mới thấy việc ra ngoài đường mòn để chụp ảnh là sai' },
      { learn: ['churipgeumji', 'bojon'] },
      { q: 'lp', w: 'churipgeumji' },
      { q: 'rp', w: 'bojon' },
      { s: 'npc', w: 's_bojon' },
      { s: 'npc', ko: '우리가 오늘 조금 불편하게 걸으면 아이들도 나중에 이 단풍을 볼 수 있어요.', rom: 'uriga oneul jogeum bulpyeonhage georeumyeon aideuldo najunge i danpungeul bol su isseoyo.', vi: 'Hôm nay ta chịu đi bất tiện một chút thì sau này con cháu cũng được ngắm lá đỏ này.' },
      { q: 'build', w: 's_ppunida2', tiles: ['아니요,', '저는', '멀리서', '사진을', '찍었을', '뿐이에요.'], extra: ['찍는'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[설악산 국립공원 탐방 안내]\n· 탐방로 밖으로 나가지 마세요.\n· 야생 동물에게 먹이를 주지 마세요.\n· 가을 산불 조심 기간(11월 1일 ~ 12월 15일)에는 일부 탐방로를 통제합니다.\n· 쓰레기는 되가져 가세요.', ch: ['Không được cho động vật hoang dã ăn', 'Rác có thể bỏ lại trong núi', 'Mọi đường mòn mở cả năm', 'Được đi ra ngoài đường mòn để chụp ảnh'], a: 0, vi: '야생 동물에게 먹이를 주지 마세요 = đừng cho động vật hoang dã ăn; 되가져 가세요 = hãy mang về; 통제합니다 = đóng, kiểm soát', pv: '[Hướng dẫn tham quan vườn quốc gia núi Seorak] Đừng đi ra ngoài đường mòn. Đừng cho động vật hoang dã ăn. Trong mùa phòng cháy rừng mùa thu (1/11 – 15/12) một số đường mòn bị đóng. Hãy mang rác về.' },
      { q: 'mc', ins: 'Nghe: bây giờ người nói làm gì?', audio: '저는 지난 주말에 친구들과 설악산에 갔어요. 단풍이 너무 예뻐서 사진을 찍으려고 출입 금지 구역에 들어갔는데, 레인저가 와서 벌금을 낼 수도 있다고 했어요. 그때 이후로 저는 꼭 탐방로로만 다녀요.', ch: ['Chỉ đi trên đường mòn tham quan', 'Vào khu cấm để chụp ảnh lá đỏ', 'Làm kiểm lâm ở núi Seorak', 'Không bao giờ leo núi nữa'], a: 0, vi: '그때 이후로 저는 꼭 탐방로로만 다녀요 = từ đó tôi chỉ đi trên đường mòn tham quan', pv: 'Cuối tuần trước tôi đi núi Seorak với bạn bè. Lá đỏ đẹp quá nên tôi vào khu vực cấm để chụp ảnh, kiểm lâm đến bảo có thể bị phạt tiền. Từ đó tôi chỉ đi trên đường mòn tham quan.' },
      { q: 'type', w: 'seosikji' },
      { q: 'dict', w: 'tambangno' },
      { s: 'npc', ko: '오늘 함께해 줘서 고마워요. 내려갈 때도 탐방로로 조심해서 가세요.', rom: 'oneul hamkkehae jwoseo gomawoyo. naeryeogal ttaedo tambangnoro josimhaeseo gaseyo.', vi: 'Cảm ơn bạn đã đi cùng hôm nay. Lúc xuống núi cũng đi theo đường mòn cẩn thận nhé.' },
      { r: [['네, 쓰레기도 다 가지고 내려갈게요. 감사합니다!', 'ne, sseuregido da gajigo naeryeogalgeyo. gamsahamnida!', 'Vâng, tôi sẽ mang hết rác xuống núi. Cảm ơn anh!'], ['네, 쓰레기는 산에 두고 갈게요.', 'ne, sseuregineun sane dugo galgeyo.', 'Vâng, tôi sẽ để rác lại trên núi.', 'Hãy hứa mang rác về'], 'aniyo'], ok: [0], h: 'Hứa mang hết rác xuống núi và cảm ơn anh ấy' }
    ]
  },
  climatecrisis: {
    npc: 'climateyoon',
    steps: [
      { s: 'npc', ko: '안녕하세요. 저는 이 기후 관측소에서 일하는 연구원 윤하나예요.', rom: 'annyeonghaseyo. jeoneun i gihu gwanchuksoeseo ilhaneun yeonguwon yunhanayeyo.', vi: 'Xin chào. Tôi là Yoon Hana, nghiên cứu viên làm việc ở trạm quan trắc khí hậu này.' },
      { learn: ['gihuwigi', 'onsilgaseu'] },
      { q: 'lp', w: 'gihuwigi' },
      { q: 'rp', w: 'onsilgaseu' },
      { s: 'npc', w: 's_onsilgaseu' },
      { r: [['그래서 요즘 기후 위기라는 말을 자주 듣는군요.', 'geuraeseo yojeum gihu wigiraneun mareul jaju deunneungunyo.', 'Thảo nào dạo này hay nghe nói đến khủng hoảng khí hậu.'], ['온실가스는 꽃을 키우는 곳이에요.', 'onsilgaseuneun kkocheul kiuneun gosieyo.', 'Khí nhà kính là nơi trồng hoa.', 'Nhầm với 온실 (nhà kính trồng cây); 온실가스 là khí nhà kính'], 'aniyo'], ok: [0], h: 'Nói: thảo nào dạo này hay nghe nói đến khủng hoảng khí hậu' },
      { learn: ['baechul', 'isanggihu'] },
      { q: 'lp', w: 'baechul' },
      { q: 'rp', w: 'isanggihu' },
      { s: 'npc', ko: '온실가스를 많이 배출할수록 폭염, 폭우 같은 이상 기후가 자주 나타나요.', rom: 'onsilgaseureul mani baechulhalsurok pogyeom, pogu gateun isang gihuga jaju natanayo.', vi: 'Càng thải nhiều khí nhà kính thì thời tiết bất thường như nắng nóng, mưa lớn càng hay xảy ra.' },
      { learn: ['sanbul'] },
      { q: 'rp', w: 'sanbul' },
      { gram: 'g_inhae' },
      { s: 'npc', w: 's_inhae' },
      { s: 'npc', ko: '요즘 날씨가 예전과 어떻게 다른 것 같아요?', rom: 'yojeum nalssiga yejeongwa eotteoke dareun geot gatayo?', vi: 'Bạn thấy thời tiết dạo này khác trước thế nào?' },
      { r: ['s_inhae2', ['이상 기후에 인해 가을인데도 여름처럼 더운 날이 많아요.', 'isang gihue inhae gaeurindedo yeoreumcheoreom deoun nari manayo.', '(sai)', 'Phải là N(으)로 인해: 이상 기후로 인해'], ['이상 기후로 인해 가을에는 단풍이 더 예쁘게 들어서 좋아요.', 'isang gihuro inhae gaeureneun danpungi deo yeppeuge deureoseo joayo.', 'Do thời tiết bất thường nên mùa thu lá đỏ lên đẹp hơn, thích quá.', 'Không hợp: -(으)로 인해 thường nói nguyên nhân của việc không tốt']], ok: [0], h: 'Nói: do thời tiết bất thường nên dù là mùa thu vẫn có nhiều ngày nóng như hè' },
      { learn: ['haesumyeon', 'tansojungnip'] },
      { q: 'lp', w: 'haesumyeon' },
      { q: 'rp', w: 'tansojungnip' },
      { s: 'npc', ko: '바닷물이 따뜻해지면서 해수면도 조금씩 올라가고, 동해에서 잡히던 오징어도 많이 줄었어요.', rom: 'badanmuri ttatteutaejimyeonseo haesumyeondo jogeumssik ollagago, donghaeeseo japideon ojingeodo mani jureosseoyo.', vi: 'Nước biển ấm lên nên mực nước biển cũng dâng dần, mực ống từng đánh bắt ở biển Đông cũng giảm nhiều.' },
      { gram: 'g_jocha' },
      { s: 'npc', w: 's_jocha' },
      { s: 'npc', ko: '그래서 많은 나라가 2050년까지 탄소 중립을 이루겠다고 약속했어요. 요즘은 아이들도 이런 걸 잘 알까요?', rom: 'geuraeseo maneun naraga icheonosimnyeonkkaji tanso jungnibeul irugetdago yaksokaesseoyo. yojeumeun aideuldo ireon geol jal alkkayo?', vi: 'Vì vậy nhiều nước đã cam kết đạt trung hòa carbon trước năm 2050. Không biết dạo này trẻ con có biết những chuyện này không nhỉ?' },
      { r: ['s_jocha2', ['네, 요즘은 초등학생조차가 탄소 중립이 무엇인지 알아요.', 'ne, yojeumeun chodeunghaksaengjochaga tanso jungnibi mueosinji arayo.', '(sai)', '조차 không đi với 이/가: 초등학생조차'], ['아니요, 요즘은 초등학생조차 탄소 중립을 잘 알아요.', 'aniyo, yojeumeun chodeunghaksaengjocha tanso jungnibeul jal arayo.', 'Không, dạo này ngay cả học sinh tiểu học cũng biết rõ trung hòa carbon.', 'Mâu thuẫn: nói “không” rồi lại bảo các em biết rõ']], ok: [0], h: 'Nói: vâng, dạo này ngay cả học sinh tiểu học cũng biết trung hòa carbon là gì' },
      { learn: ['yeonghyang', 'daeeung'] },
      { q: 'lp', w: 'yeonghyang' },
      { q: 'rp', w: 'daeeung' },
      { s: 'npc', w: 's_daeeung' },
      { s: 'npc', ko: '가까운 거리는 걷거나 자전거를 타는 것부터 시작해 보세요.', rom: 'gakkaun georineun geotgeona jajeongeoreul taneun geotbuteo sijakae boseyo.', vi: 'Hãy bắt đầu từ việc đi bộ hoặc đạp xe khi đi quãng đường gần.' },
      { q: 'build', w: 's_inhae', tiles: ['건조한', '날씨와', '강한', '바람으로', '인해', '강원도에서는', '봄마다', '큰', '산불이', '나요.'], extra: ['바람에'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[산불 위험 예보]\n· 오늘 강원 동해안 지역에 건조 경보가 내려졌습니다.\n· 산에서 담배를 피우거나 불을 피우면 안 됩니다.\n· 논밭에서 쓰레기를 태우지 마세요.\n· 산불을 보면 바로 119에 신고해 주세요.', ch: ['Thấy cháy rừng phải báo ngay 119', 'Được đốt rác ở ruộng', 'Hôm nay trời ẩm, ít nguy cơ cháy', 'Được hút thuốc trong núi'], a: 0, vi: '산불을 보면 바로 119에 신고해 주세요 = thấy cháy rừng hãy báo ngay 119; 건조 경보 = cảnh báo khô hanh; 태우지 마세요 = đừng đốt', pv: '[Dự báo nguy cơ cháy rừng] Hôm nay vùng ven biển phía đông Gangwon có cảnh báo khô hanh. Không được hút thuốc hay đốt lửa trong núi. Đừng đốt rác ở ruộng. Thấy cháy rừng hãy báo ngay số 119.' },
      { q: 'mc', ins: 'Nghe: dạo này ngư dân bắt được gì?', audio: '저는 속초에서 30년 동안 배를 탄 어부예요. 예전에는 가을만 되면 오징어가 정말 많이 잡혔어요. 그런데 바닷물이 따뜻해지면서 요즘은 오징어 대신 남쪽 바다에 살던 물고기가 잡혀요.', ch: ['Cá vốn sống ở biển phía nam', 'Rất nhiều mực như trước', 'Không bắt được gì cả', 'Chỉ bắt được cua'], a: 0, vi: '오징어 대신 남쪽 바다에 살던 물고기가 잡혀요 = thay cho mực, bắt được cá vốn sống ở biển phía nam', pv: 'Tôi là ngư dân đã đi biển ở Sokcho 30 năm. Trước đây cứ đến mùa thu là bắt được rất nhiều mực. Nhưng nước biển ấm lên nên dạo này thay cho mực lại bắt được loại cá vốn sống ở biển phía nam.' },
      { q: 'type', w: 'sanbul' },
      { q: 'dict', w: 'haesumyeon' },
      { s: 'npc', ko: '오늘 이야기가 도움이 됐으면 좋겠어요. 작은 실천이 모이면 큰 힘이 돼요.', rom: 'oneul iyagiga doumi dwaesseumyeon jokesseoyo. jageun silcheoni moimyeon keun himi dwaeyo.', vi: 'Mong câu chuyện hôm nay có ích cho bạn. Những việc nhỏ gộp lại sẽ thành sức mạnh lớn.' },
      { r: [['네, 저도 오늘부터 가까운 곳은 걸어서 다닐게요.', 'ne, jeodo oneulbuteo gakkaun goseun georeoseo danilgeyo.', 'Vâng, từ hôm nay chỗ gần tôi cũng sẽ đi bộ.'], ['네, 오늘부터 가까운 곳도 차를 타고 다닐게요.', 'ne, oneulbuteo gakkaun gotdo chareul tago danilgeyo.', 'Vâng, từ hôm nay chỗ gần tôi cũng sẽ đi ô tô.', 'Ngược ý: nên đi bộ để giảm khí thải'], 'aniyo'], ok: [0], h: 'Hứa từ hôm nay chỗ gần sẽ đi bộ' }
    ]
  },
  wastecut: {
    npc: 'cleanerjo',
    steps: [
      { s: 'npc', ko: '안녕하세요! 저는 이 동네를 깨끗하게 지키는 환경미화원 조태호예요.', rom: 'annyeonghaseyo! jeoneun i dongnereul kkaekkeutage jikineun hwangyeongmihwawon jotaehoyeyo.', vi: 'Xin chào! Tôi là Jo Taeho, công nhân vệ sinh môi trường giữ cho khu phố này sạch sẽ.' },
      { learn: ['jongnyangje', 'eumsingmul'] },
      { q: 'lp', w: 'jongnyangje' },
      { q: 'rp', w: 'eumsingmul' },
      { s: 'npc', w: 's_jongnyangje' },
      { r: [['종량제 봉투는 어디에서 사요?', 'jongnyangje bongtuneun eodieseo sayo?', 'Túi rác trả phí mua ở đâu ạ?'], ['종량제 봉투는 먹을 수 있어요?', 'jongnyangje bongtuneun meogeul su isseoyo?', 'Túi rác trả phí ăn được không?', 'Hãy hỏi nơi mua túi'], 'aniyo'], ok: [0], h: 'Hỏi túi rác trả phí mua ở đâu' },
      { s: 'npc', ko: '편의점이나 마트에서 팔아요. 음식물 쓰레기는 따로 노란 통에 버리세요.', rom: 'pyeonuijeomina mateueseo parayo. eumsingmul sseuregineun ttaro noran tonge beoriseyo.', vi: 'Bán ở cửa hàng tiện lợi hoặc siêu thị. Rác thức ăn thì bỏ riêng vào thùng màu vàng.' },
      { gram: 'g_ttara' },
      { s: 'npc', w: 's_ttara' },
      { s: 'npc', ko: '그럼 이사 가면 먼저 뭘 확인해야 할까요?', rom: 'geureom isa gamyeon meonjeo mwol hwaginhaeya halkkayo?', vi: 'Vậy khi chuyển nhà thì phải kiểm tra gì trước nhỉ?' },
      { r: ['s_ttara2', ['동네를 따라 규칙이 다르니까 주민센터에 먼저 물어봐야겠어요.', 'dongnereul ttara gyuchigi dareunikka jumin senteoe meonjeo mureobwayagesseoyo.', '(sai)', '“Tùy theo” là N에 따라; N을/를 따라 là “đi dọc theo”'], ['동네에 따라 규칙이 다르니까 아무 데나 버려도 되겠어요.', 'dongnee ttara gyuchigi dareunikka amu dena beoryeodo doegesseoyo.', 'Quy định khác nhau tùy khu phố nên vứt đâu cũng được.', 'Sai ý: quy định khác nhau thì càng phải hỏi']], ok: [0], h: 'Nói: quy định khác nhau tùy khu phố nên bạn phải hỏi ủy ban phường trước' },
      { learn: ['hengguda', 'rabel'] },
      { q: 'lp', w: 'hengguda' },
      { q: 'rp', w: 'rabel' },
      { s: 'npc', ko: '페트병은 물로 헹구고 라벨을 떼서 납작하게 눌러서 버리세요.', rom: 'peteubyeongeun mullo henggugo rabereul ttaeseo napjakage nulleoseo beoriseyo.', vi: 'Chai nhựa thì tráng bằng nước, bóc nhãn, ép dẹt rồi mới vứt.' },
      { gram: 'g_namana' },
      { s: 'npc', w: 's_namana' },
      { learn: ['mudantugi', 'gwadaepojang'] },
      { q: 'lp', w: 'mudantugi' },
      { q: 'rp', w: 'gwadaepojang' },
      { s: 'npc', ko: '밤에 몰래 쓰레기를 버리는 무단 투기는 CCTV로 찾아서 과태료를 내게 해요.', rom: 'bame mollae sseuregireul beorineun mudan tugineun ssissitibiro chajaseo gwataeryoreul naege haeyo.', vi: 'Người lén vứt rác trái phép ban đêm sẽ bị tìm ra qua camera và bị phạt tiền.' },
      { s: 'npc', ko: '택배 상자를 열어 보면 과대 포장이 너무 많지요? 작은 물건 하나에 비닐이 몇 겹씩 있어요.', rom: 'taekbae sangjareul yeoreo bomyeon gwadae pojangi neomu manchiyo? jageun mulgeon hanae biniri myeot gyeopssik isseoyo.', vi: 'Mở hộp hàng giao ra thì thấy đóng gói quá mức nhiều quá phải không? Một món đồ nhỏ mà có mấy lớp ni lông.' },
      { s: 'npc', ko: '그런데 이 컵은 안에 커피가 남아 있는데 그냥 재활용 통에 넣어도 될까요?', rom: 'geureonde i keobeun ane keopiga nama inneunde geunyang jaehwaryong tonge neoeodo doelkkayo?', vi: 'Mà cái cốc này bên trong còn cà phê, cứ thế bỏ vào thùng tái chế được không?' },
      { r: ['s_namana2', ['아니요, 헹구지 않고 넣으면 재활용 통에 넣은 마나예요.', 'aniyo, hengguji anko neoeumyeon jaehwaryong tonge neoeun manayeyo.', '(sai)', 'Mẫu: V-(으)나 마나 → 넣으나 마나'], ['네, 헹구지 않고 넣으면 재활용이 더 잘돼요.', 'ne, hengguji anko neoeumyeon jaehwaryongi deo jaldwaeyo.', 'Vâng, không tráng mà bỏ vào thì tái chế tốt hơn.', 'Sai: cốc bẩn làm hỏng cả mẻ đồ tái chế']], ok: [0], h: 'Nói: không, không tráng mà bỏ vào thì cũng như không' },
      { learn: ['dahoeyonggi', 'saehwaryong'] },
      { q: 'lp', w: 'dahoeyonggi' },
      { q: 'rp', w: 'saehwaryong' },
      { s: 'npc', w: 's_saehwaryong' },
      { learn: ['jawon'] },
      { q: 'rp', w: 'jawon' },
      { s: 'npc', ko: '시장에 장 보러 갈 때 다회용기를 가져가면 비닐도 줄이고 자원도 아낄 수 있어요.', rom: 'sijange jang boreo gal ttae dahoeyonggireul gajyeogamyeon binildo jurigo jawondo akkil su isseoyo.', vi: 'Đi chợ mà mang theo hộp dùng nhiều lần thì vừa bớt ni lông vừa tiết kiệm tài nguyên.' },
      { q: 'build', w: 's_namana', tiles: ['라벨을', '안', '떼고', '버리면', '분리수거를', '하나', '마나예요.'], extra: ['하는'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[속초시 쓰레기 배출 안내]\n· 배출 시간: 저녁 8시 ~ 새벽 4시\n· 일반 쓰레기: 종량제 봉투에 담아 주세요.\n· 음식물 쓰레기: 물기를 빼고 노란 통에\n· 무단 투기 시 과태료 최대 100만 원', ch: ['Vứt rác trái phép bị phạt tối đa 1 triệu won', 'Được đổ rác cả ngày', 'Rác thức ăn bỏ chung với rác thường', 'Rác thường bỏ vào túi nào cũng được'], a: 0, vi: '무단 투기 시 과태료 최대 100만 원 = vứt rác trái phép bị phạt tối đa 1 triệu won; 물기를 빼고 = để ráo nước', pv: '[Hướng dẫn đổ rác của thành phố Sokcho] Giờ đổ rác: 8 giờ tối – 4 giờ sáng. Rác thường: cho vào túi rác trả phí. Rác thức ăn: để ráo nước rồi bỏ vào thùng vàng. Vứt rác trái phép bị phạt tối đa 1 triệu won.' },
      { q: 'mc', ins: 'Nghe: cửa hàng làm gì?', audio: '우리 가게는 지난달부터 포장 손님이 다회용기를 가져오면 천 원을 깎아 드려요. 처음에는 그런 손님이 별로 없었는데, 요즘은 하루에 스무 명 넘게 그릇을 가져와요. 덕분에 일회용 그릇 쓰레기가 많이 줄었어요.', ch: ['Giảm 1.000 won cho khách mang hộp dùng nhiều lần', 'Tặng hộp nhựa cho khách', 'Không bán đồ mang về nữa', 'Tăng giá đồ mang về'], a: 0, vi: '다회용기를 가져오면 천 원을 깎아 드려요 = mang hộp dùng nhiều lần thì được giảm 1.000 won', pv: 'Từ tháng trước, khách mua mang về nếu mang hộp dùng nhiều lần đến thì cửa hàng tôi giảm 1.000 won. Lúc đầu ít khách như thế, nhưng dạo này mỗi ngày hơn hai mươi người mang bát đến. Nhờ vậy rác bát dùng một lần giảm hẳn.' },
      { q: 'type', w: 'jawon' },
      { q: 'dict', w: 'hengguda' },
      { s: 'npc', ko: '오늘 많이 배웠지요? 분리수거만 잘해도 지구가 훨씬 건강해져요.', rom: 'oneul mani baewotjiyo? bullisugeoman jalhaedo jiguga hwolssin geonganghaejyeoyo.', vi: 'Hôm nay học được nhiều rồi chứ? Chỉ cần phân loại rác tốt thôi Trái Đất cũng khỏe hơn nhiều.' },
      { r: [['네, 앞으로 라벨도 꼭 떼고 깨끗이 헹궈서 버릴게요.', 'ne, apeuro rabeldo kkok ttego kkaekkeusi henggwoseo beorilgeyo.', 'Vâng, từ giờ tôi sẽ bóc nhãn và tráng sạch rồi mới vứt.'], ['네, 앞으로 쓰레기는 밤에 몰래 버릴게요.', 'ne, apeuro sseuregineun bame mollae beorilgeyo.', 'Vâng, từ giờ tôi sẽ lén vứt rác vào ban đêm.', 'Đó là vứt rác trái phép'], 'aniyo'], ok: [0], h: 'Hứa sẽ bóc nhãn và tráng sạch rồi mới vứt' }
    ]
  },
  energysave: {
    npc: 'pensionlee',
    steps: [
      { s: 'npc', ko: '어서 오세요! 저는 이 펜션 사장 이순희예요. 우리 펜션은 지붕에서 전기를 만들어요.', rom: 'eoseo oseyo! jeoneun i pensyeon sajang isunhuiyeyo. uri pensyeoneun jibungeseo jeongireul mandeureoyo.', vi: 'Mời vào! Tôi là Lee Sunhee, chủ nhà nghỉ này. Nhà nghỉ của tôi làm ra điện ngay trên mái nhà.' },
      { learn: ['taeyanggwang', 'sinjaesaeng'] },
      { q: 'lp', w: 'taeyanggwang' },
      { q: 'rp', w: 'sinjaesaeng' },
      { s: 'npc', w: 's_taeyanggwang' },
      { r: [['와, 신재생 에너지를 직접 쓰시는군요!', 'wa, sinjaesaeng eneojireul jikjeop sseusineungunyo!', 'Ồ, cô tự dùng năng lượng tái tạo luôn ạ!'], ['태양광은 밤에 더 많이 나와요?', 'taeyanggwangeun bame deo mani nawayo?', 'Ánh nắng ban đêm ra nhiều hơn ạ?', 'Pin mặt trời cần ánh nắng ban ngày'], 'aniyo'], ok: [0], h: 'Khen: cô tự dùng năng lượng tái tạo luôn' },
      { learn: ['jeongiyogeum'] },
      { q: 'rp', w: 'jeongiyogeum' },
      { gram: 'g_manhaedo' },
      { s: 'npc', w: 's_manhaedo' },
      { s: 'npc', ko: '10년 전만 해도 이 동네에 태양광 패널이 있는 집이 거의 없었어요. 베트남에서도 요즘 태양광을 많이 써요?', rom: 'simnyeon jeonman haedo i dongnee taeyanggwang paeneori inneun jibi geoui eopseosseoyo. beteunameseodo yojeum taeyanggwangeul mani sseoyo?', vi: 'Mới mười năm trước thôi, khu này hầu như không nhà nào có pin mặt trời. Ở Việt Nam dạo này cũng dùng điện mặt trời nhiều không?' },
      { r: ['s_manhaedo2', ['네, 제 고향만 하도 지붕에 태양광 패널을 단 집이 많아요.', 'ne, je gohyangman hado jibunge taeyanggwang paeneoreul dan jibi manayo.', '(sai)', 'Mẫu: N만 해도 (không phải 하도)'], ['아니요, 제 고향만 해도 태양광 패널을 단 집이 정말 많아요.', 'aniyo, je gohyangman haedo taeyanggwang paeneoreul dan jibi jeongmal manayo.', 'Không, chỉ riêng quê tôi thôi cũng có rất nhiều nhà lắp pin mặt trời.', 'Mâu thuẫn: nói “không” rồi lại bảo rất nhiều']], ok: [0], h: 'Nói: vâng, chỉ riêng quê bạn thôi cũng có nhiều nhà lắp pin mặt trời' },
      { learn: ['daegijeollyeok', 'peulleogeu'] },
      { q: 'lp', w: 'daegijeollyeok' },
      { q: 'rp', w: 'peulleogeu' },
      { s: 'npc', w: 's_daegijeollyeok' },
      { s: 'npc', ko: '그래서 손님들께 외출할 때는 플러그를 뽑아 달라고 부탁드려요.', rom: 'geuraeseo sonnimdeulkke oechulhal ttaeneun peulleogeureul ppoba dallago butakdeuryeoyo.', vi: 'Vì vậy tôi nhờ khách khi ra ngoài thì rút phích cắm giúp.' },
      { learn: ['jeokjeongondo', 'danyeol'] },
      { q: 'lp', w: 'jeokjeongondo' },
      { q: 'rp', w: 'danyeol' },
      { s: 'npc', ko: '겨울에는 실내 적정 온도를 20도 정도로 맞추세요. 대신 내복을 입으면 따뜻해요.', rom: 'gyeoureneun sillae jeokjeong ondoreul isipdo jeongdoro matchuseyo. daesin naebogeul ibeumyeon ttatteutaeyo.', vi: 'Mùa đông hãy để nhiệt độ trong phòng phù hợp, khoảng 20 độ. Thay vào đó mặc đồ giữ nhiệt bên trong là ấm.' },
      { gram: 'g_hanpyeon' },
      { s: 'npc', w: 's_hanpyeon' },
      { s: 'npc', ko: '요즘 나라에서도 에너지 정책을 많이 바꾸고 있대요. 들어 봤어요?', rom: 'yojeum naraeseodo eneoji jeongchaegeul mani bakkugo itdaeyo. deureo bwasseoyo?', vi: 'Nghe nói dạo này nhà nước cũng thay đổi nhiều chính sách năng lượng. Bạn nghe chưa?' },
      { r: ['s_hanpyeon2', ['네, 석탄 발전을 줄인 한편이 신재생 에너지를 늘리고 있대요.', 'ne, seoktan baljeoneul jurin hanpyeoni sinjaesaeng eneojireul neulligo itdaeyo.', '(sai)', 'Mẫu: V-는 한편 → 줄이는 한편'], ['네, 석탄 발전을 늘리는 한편 신재생 에너지는 모두 없애고 있대요.', 'ne, seoktan baljeoneul neullineun hanpyeon sinjaesaeng eneojineun modu eopsaego itdaeyo.', 'Vâng, nghe nói tăng nhiệt điện than, đồng thời bỏ hết năng lượng tái tạo.', 'Sai ý: xu hướng là giảm điện than, tăng năng lượng tái tạo']], ok: [0], h: 'Nói: nghe nói nhà nước giảm nhiệt điện than, đồng thời tăng năng lượng tái tạo' },
      { learn: ['eneojijeollyak', 'sobi'] },
      { q: 'lp', w: 'eneojijeollyak' },
      { q: 'rp', w: 'sobi' },
      { s: 'npc', ko: '한국은 에너지를 많이 소비하는 나라라서 에너지 절약이 특히 중요해요.', rom: 'hangugeun eneojireul mani sobihaneun nararaseo eneoji jeollyagi teuki jungyohaeyo.', vi: 'Hàn Quốc là nước tiêu thụ nhiều năng lượng nên tiết kiệm năng lượng càng quan trọng.' },
      { q: 'build', w: 's_manhaedo', tiles: ['우리', '펜션만', '해도', '태양광을', '단', '뒤로', '전기', '요금이', '절반으로', '줄었어요.'], extra: ['펜션도'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[객실 에너지 절약 안내]\n· 외출할 때는 플러그를 뽑아 주세요.\n· 겨울 실내 적정 온도는 20도입니다.\n· 창문을 연 채로 난방을 켜지 마세요.\n· 수건은 필요할 때만 바꿔 드립니다.', ch: ['Nhiệt độ phù hợp trong phòng mùa đông là 20 độ', 'Ra ngoài thì cứ để nguyên phích cắm', 'Nên mở cửa sổ khi bật sưởi', 'Khăn được thay mỗi giờ'], a: 0, vi: '겨울 실내 적정 온도는 20도입니다 = nhiệt độ phù hợp trong phòng mùa đông là 20 độ; 연 채로 = trong khi vẫn mở', pv: '[Hướng dẫn tiết kiệm năng lượng trong phòng] Khi ra ngoài xin rút phích cắm. Nhiệt độ phù hợp trong phòng mùa đông là 20 độ. Đừng bật sưởi khi cửa sổ vẫn mở. Khăn chỉ được thay khi cần.' },
      { q: 'mc', ins: 'Nghe: điện mặt trời của khu chung cư dùng vào việc gì?', audio: '우리 아파트는 올해부터 옥상에 태양광 패널을 설치했어요. 엘리베이터와 복도 전등에 쓰는 전기를 태양광으로 만들어서 관리비가 한 달에 만 원쯤 줄었어요. 남는 전기는 전력 회사에 팔기도 해요.', ch: ['Chạy thang máy và đèn hành lang', 'Sưởi ấm từng căn hộ', 'Sạc ô tô điện', 'Chiếu sáng sân bóng'], a: 0, vi: '엘리베이터와 복도 전등에 쓰는 전기를 태양광으로 만들어서 = điện cho thang máy và đèn hành lang làm từ năng lượng mặt trời', pv: 'Từ năm nay khu chung cư của tôi lắp pin mặt trời trên sân thượng. Điện cho thang máy và đèn hành lang làm từ năng lượng mặt trời nên phí quản lý mỗi tháng giảm khoảng 10.000 won. Điện thừa còn bán cho công ty điện lực.' },
      { q: 'type', w: 'danyeol' },
      { q: 'dict', w: 'sobi' },
      { s: 'npc', ko: '우리 펜션에서 지내는 동안 에너지 절약 꼭 같이해 줘요!', rom: 'uri pensyeoneseo jinaeneun dongan eneoji jeollyak kkok gachihae jwoyo!', vi: 'Trong thời gian ở nhà nghỉ của tôi, nhớ cùng tiết kiệm năng lượng nhé!' },
      { r: [['물론이에요. 방에서 나갈 때 불도 끄고 플러그도 뽑을게요.', 'mullonieyo. bangeseo nagal ttae buldo kkeugo peulleogeudo ppobeulgeyo.', 'Tất nhiên rồi ạ. Khi ra khỏi phòng tôi sẽ tắt đèn và rút phích cắm.'], ['물론이에요. 방에서 나갈 때 에어컨을 세게 켜 둘게요.', 'mullonieyo. bangeseo nagal ttae eeokeoneul sege kyeo dulgeyo.', 'Tất nhiên rồi ạ. Khi ra khỏi phòng tôi sẽ bật điều hòa thật mạnh.', 'Ngược ý: như thế là lãng phí điện'], 'aniyo'], ok: [0], h: 'Hứa khi ra khỏi phòng sẽ tắt đèn và rút phích cắm' }
    ]
  }
});

Object.assign(GRAMMAR, {
  g_ppunida: {
    r: 'sokcho', title: '-(으)ㄹ 뿐이다', mean: 'chỉ … mà thôi',
    rows: [['지금은 몇백 마리가 남아 있을 뿐이에요', 'jigeumeun myeotbaek mariga nama isseul ppunieyo', 'Giờ chỉ còn lại vài trăm con mà thôi'], ['저는 멀리서 사진을 찍었을 뿐이에요', 'jeoneun meolliseo sajineul jjigeosseul ppunieyo', 'Tôi chỉ chụp ảnh từ xa thôi'], ['저는 제 일을 했을 뿐이에요', 'jeoneun je ireul haesseul ppunieyo', 'Tôi chỉ làm việc của mình thôi'], ['조금 피곤할 뿐이에요. 아프지 않아요', 'jogeum pigonhal ppunieyo. apeuji anayo', 'Tôi chỉ hơi mệt thôi, không ốm đâu'], ['그 사람은 그냥 친구일 뿐이에요', 'geu sarameun geunyang chinguil ppunieyo', 'Người đó chỉ là bạn thôi']],
    text: 'Nhấn mạnh “chỉ có thế, không hơn”. Gắn -(으)ㄹ 뿐이다 vào gốc động từ, tính từ: 남아 있다 → 남아 있을 뿐이다, 피곤하다 → 피곤할 뿐이다. Việc đã xảy ra: -았/었을 뿐이다 (찍었을 뿐이에요). Danh từ: N일 뿐이다 (친구일 뿐이에요) hay N뿐이다. Khác -(으)ㄹ 뿐만 아니라 (không chỉ … mà còn) đã học ở TOPIK 2.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '화내지 마세요. 저는 사실을 (  ).', ch: ['말했을 뿐이에요', '말할 뿐만 아니에요', '말한 나머지예요', '말하나 마나예요'], a: 0, vi: 'Chỉ nói sự thật thôi (việc đã làm) → 말했을 뿐이에요', pv: 'Đừng giận. Tôi (  ) sự thật.', chv: ['chỉ nói … thôi', '(sai)', 'nói quá đến nỗi', 'nói cũng như không'] },
      { ins: '“Tôi không giận, chỉ hơi buồn thôi” nói thế nào?', ch: ['화난 게 아니라 조금 서운할 뿐이에요.', '화난 게 아니라 조금 서운하는 뿐이에요.', '화난 게 아니라 조금 서운할 뿐만 아니에요.', '화난 게 아니라 아주 화가 날 뿐이에요.'], a: 0, vi: 'Tính từ + -(으)ㄹ 뿐이다: 서운할 뿐이에요', chv: ['Tôi không giận, chỉ hơi buồn thôi.', 'sai: phải là 서운할', 'sai', 'Không giận mà chỉ rất giận (mâu thuẫn)'] }
    ]
  },
  g_gobo: {
    r: 'sokcho', title: '-고 보니(까)', mean: 'làm xong … rồi mới thấy, mới nhận ra',
    rows: [['이야기를 듣고 보니 제가 잘못했네요', 'iyagireul deutgo boni jega jalmotaenneyo', 'Nghe chuyện rồi mới thấy tôi đã sai'], ['레인저가 되고 보니 쓰레기 하나도 위험하다는 걸 알았어요', 'reinjeoga doego boni sseuregi hanado wiheomhadaneun geol arasseoyo', 'Làm kiểm lâm rồi mới biết một mẩu rác cũng nguy hiểm'], ['집에 와서 가방을 열고 보니 지갑이 없었어요', 'jibe waseo gabangeul yeolgo boni jigabi eopseosseoyo', 'Về nhà mở túi ra mới thấy không có ví'], ['정상에 올라오고 보니 경치가 정말 멋있네요', 'jeongsange ollaogo boni gyeongchiga jeongmal meosinneyo', 'Lên tới đỉnh rồi mới thấy cảnh đẹp thật'], ['알고 보니 그 사람이 제 고향 친구였어요', 'algo boni geu sarami je gohyang chinguyeosseoyo', 'Hóa ra người đó là bạn cùng quê tôi']],
    text: 'Làm xong việc ở vế trước rồi mới phát hiện, nhận ra điều ở vế sau (thường bất ngờ). Gắn -고 보니(까) vào gốc động từ: 듣다 → 듣고 보니, 되다 → 되고 보니. 알고 보니 = hóa ra. Khác -다(가) 보니 (làm đi làm lại nhiều lần nên dẫn đến …) đã học ở TOPIK 3: -고 보니 nói việc làm xong một lần rồi mới nhận ra.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '비싸서 걱정했는데 직접 (  ) 생각보다 싸네요.', ch: ['사고 보니', '사다 보니', '살 뿐이라서', '사나 마나'], a: 0, vi: 'Mua xong rồi mới thấy rẻ → 사고 보니', pv: 'Tôi lo vì đắt, nhưng tự (  ) thì thấy rẻ hơn mình nghĩ.', chv: ['mua rồi mới thấy', 'cứ mua mãi thì', 'vì chỉ mua thôi', 'mua cũng như không'] },
      { ins: '“Hóa ra người đó là giáo viên” nói thế nào?', ch: ['알고 보니 그분이 선생님이었어요.', '알다 보니 그분이 선생님이었어요.', '알고 보면서 그분이 선생님이었어요.', '알고 보니 그분이 선생님일 뿐이에요.'], a: 0, vi: '알고 보니 = hóa ra', chv: ['Hóa ra người đó là giáo viên.', 'sai: 알고 보니 là cụm cố định', 'sai', 'Hóa ra người đó chỉ là giáo viên thôi (sai thì, sai sắc thái)'] }
    ]
  },
  g_inhae: {
    r: 'sokcho', title: 'N(으)로 인해 · N(으)로 인한 N', mean: 'do, bởi (trang trọng)',
    rows: [['건조한 날씨로 인해 산불이 자주 나요', 'geonjohan nalssiro inhae sanburi jaju nayo', 'Do thời tiết khô hanh nên hay cháy rừng'], ['이상 기후로 인해 가을에도 더운 날이 많아요', 'isang gihuro inhae gaeuredo deoun nari manayo', 'Do thời tiết bất thường nên mùa thu cũng nhiều ngày nóng'], ['폭설로 인해 비행기가 결항됐습니다', 'pokseollo inhae bihaenggiga gyeolhangdwaetseumnida', 'Do tuyết rơi dày nên chuyến bay bị hủy'], ['교통사고로 인해 길이 막히고 있습니다', 'gyotongsagoro inhae giri makigo itseumnida', 'Do tai nạn giao thông nên đường đang tắc'], ['기후 변화로 인한 피해가 커지고 있어요', 'gihu byeonhwaro inhan pihaega keojigo isseoyo', 'Thiệt hại do biến đổi khí hậu ngày càng lớn']],
    text: 'Nêu nguyên nhân, hay gặp trong tin tức, báo cáo, thông báo. Gắn (으)로 인해(서) sau danh từ: 날씨 → 날씨로 인해, 폭설 → 폭설로 인해 (sau ㄹ dùng 로). Bổ nghĩa cho danh từ: N(으)로 인한 N (기후 변화로 인한 피해). Nghĩa như N 때문에 nhưng trang trọng hơn; vế sau thường là kết quả không tốt.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '태풍(  ) 오늘 모든 배가 운항하지 않습니다.', ch: ['으로 인해', '에 인해', '로 인한', '을 인해'], a: 0, vi: '태풍 có patchim → 태풍으로 인해 (vế sau là động từ)', pv: 'Do bão (  ) nên hôm nay mọi tàu đều không chạy.', chv: ['do (bão)', '(sai)', '(sai: 인한 dùng trước danh từ)', '(sai)'] },
      { ins: '“Thiệt hại do cháy rừng rất lớn” nói thế nào?', ch: ['산불로 인한 피해가 아주 커요.', '산불으로 인한 피해가 아주 커요.', '산불에 인한 피해가 아주 커요.', '산불로 인한 덕분이 아주 커요.'], a: 0, vi: 'Bổ nghĩa cho 피해 → 산불로 인한 피해 (sau ㄹ dùng 로)', chv: ['Thiệt hại do cháy rừng rất lớn.', 'sai: sau ㄹ dùng 로, không dùng 으로', 'sai: phải là 로', '“Nhờ” cháy rừng (sai nghĩa)'] }
    ]
  },
  g_jocha: {
    r: 'sokcho', title: 'N조차', mean: 'ngay cả, thậm chí cả … (thường với việc không tốt)',
    rows: [['속초에서조차 오징어를 보기 힘들대요', 'sokchoeseojocha ojingeoreul bogi himdeuldaeyo', 'Nghe nói ngay cả ở Sokcho cũng khó thấy mực'], ['초등학생조차 탄소 중립이 뭔지 알아요', 'chodeunghaksaengjocha tanso jungnibi mwonji arayo', 'Ngay cả học sinh tiểu học cũng biết trung hòa carbon là gì'], ['너무 바빠서 물 마실 시간조차 없었어요', 'neomu bappaseo mul masil siganjocha eopseosseoyo', 'Bận quá, đến thời gian uống nước cũng không có'], ['비가 안 와서 계곡물조차 말랐어요', 'biga an waseo gyegongmuljocha mallasseoyo', 'Trời không mưa nên ngay cả nước suối cũng cạn'], ['그 사람 이름조차 기억이 안 나요', 'geu saram ireumjocha gieogi an nayo', 'Ngay cả tên người đó tôi cũng không nhớ']],
    text: 'Nói “đến cả cái tối thiểu nhất cũng …”, thường đi với kết quả tiêu cực, phủ định (없다, 못 하다, 힘들다, 안 되다). Gắn 조차 thẳng sau danh từ, không thêm 이/가, 을/를: 시간조차, 이름조차; có thể đứng sau trợ từ khác: 속초에서조차. Gần với N까지, N도 nhưng nhấn mạnh hơn và hầu như chỉ dùng cho việc không mong muốn.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '감기가 심해서 물(  ) 마시기 힘들었어요.', ch: ['조차', '만큼', '뿐', '에 따라'], a: 0, vi: 'Ngay cả nước cũng khó uống → 물조차', pv: 'Cảm nặng đến mức (  ) nước cũng khó uống.', chv: ['ngay cả', 'bằng', 'chỉ', 'tùy theo'] },
      { ins: '“Ngay cả bố mẹ tôi cũng không biết chuyện đó” nói thế nào?', ch: ['그 일은 부모님조차 몰라요.', '그 일은 부모님조차가 몰라요.', '그 일은 부모님조차 잘 알아요.', '그 일은 부모님뿐 몰라요.'], a: 0, vi: '조차 không đi kèm 이/가; vế sau là phủ định', chv: ['Ngay cả bố mẹ tôi cũng không biết chuyện đó.', 'sai: bỏ 가', 'Ngay cả bố mẹ cũng biết rõ (조차 hiếm dùng cho việc tích cực)', 'sai'] }
    ]
  },
  g_ttara: {
    r: 'sokcho', title: 'N에 따라(서)', mean: 'tùy theo, theo',
    rows: [['지역에 따라 쓰레기 버리는 요일이 달라요', 'jiyeoge ttara sseuregi beorineun yoiri dallayo', 'Tùy khu vực mà ngày đổ rác khác nhau'], ['동네에 따라 규칙이 달라요', 'dongnee ttara gyuchigi dallayo', 'Mỗi khu phố có quy định khác nhau'], ['계절에 따라 산의 색깔이 바뀌어요', 'gyejeore ttara sanui saekkkari bakkwieoyo', 'Theo mùa mà màu núi thay đổi'], ['사람에 따라 생각이 다를 수 있어요', 'sarame ttara saenggagi dareul su isseoyo', 'Tùy người mà suy nghĩ có thể khác nhau'], ['규칙에 따라 분리해서 버려 주세요', 'gyuchige ttara bullihaeseo beoryeo juseyo', 'Hãy phân loại rồi vứt theo quy định']],
    text: 'Nói kết quả thay đổi tùy theo danh từ đứng trước, hay làm theo một chuẩn nào đó. Gắn 에 따라(서) sau danh từ: 지역 → 지역에 따라, 계절 → 계절에 따라. Hay đi với 다르다, 바뀌다, 달라지다. Khác N에 따르면 (theo nguồn tin) đã học ở TOPIK 3, và N을/를 따라 (đi dọc theo, đi theo ai).',
    drill: [
      { ins: 'Chọn từ đúng', ko: '날씨(  ) 배가 출발하지 않을 수도 있어요.', ch: ['에 따라', '에 따르면', '를 따라', '조차'], a: 0, vi: 'Tùy thời tiết → 날씨에 따라', pv: '(  ) thời tiết mà tàu có thể không xuất phát.', chv: ['tùy theo', 'theo (nguồn tin)', 'đi dọc theo', 'ngay cả'] },
      { ins: '“Giá vé khác nhau tùy theo tuổi” nói thế nào?', ch: ['나이에 따라 표 값이 달라요.', '나이를 따라 표 값이 달라요.', '나이에 따르면 표 값이 달라요.', '나이에 따라 표 값이 같아요.'], a: 0, vi: 'N에 따라 + 다르다', chv: ['Giá vé khác nhau tùy theo tuổi.', 'sai: 를 따라 là đi theo', 'Theo (nguồn) tuổi thì giá vé khác (sai)', 'Tùy tuổi mà giá vé giống nhau (mâu thuẫn)'] }
    ]
  },
  g_namana: {
    r: 'sokcho', title: '-(으)나 마나', mean: 'có … hay không cũng vậy, … cũng như không',
    rows: [['라벨을 안 떼면 분리수거를 하나 마나예요', 'rabereul an ttemyeon bullisugeoreul hana manayeyo', 'Không bóc nhãn thì phân loại rác cũng như không'], ['헹구지 않으면 재활용 통에 넣으나 마나예요', 'hengguji aneumyeon jaehwaryong tonge neoeuna manayeyo', 'Không tráng thì bỏ vào thùng tái chế cũng như không'], ['보나 마나 또 늦게 올 거예요', 'bona mana tto neutge ol geoyeyo', 'Chẳng cần xem cũng biết lại đến muộn'], ['물어보나 마나 안 된다고 할 거예요', 'mureobona mana an doendago hal geoyeyo', 'Hỏi hay không thì cũng sẽ bảo không được'], ['이 약은 먹으나 마나 효과가 없어요', 'i yageun meogeuna mana hyogwaga eopseoyo', 'Thuốc này uống cũng như không, chẳng có tác dụng']],
    text: 'Nói làm hay không làm thì kết quả cũng thế, việc đó vô ích; hoặc chẳng cần làm cũng đoán được kết quả. Gắn -(으)나 마나 vào gốc động từ: 하다 → 하나 마나, 넣다 → 넣으나 마나, 보다 → 보나 마나. Cuối câu: -(으)나 마나예요; 보나 마나 = chẳng cần xem cũng biết.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '그 친구는 (  ) 또 안 올 거예요.', ch: ['보나 마나', '보고 보니', '볼 뿐이라서', '보는 한편'], a: 0, vi: 'Chẳng cần xem cũng biết → 보나 마나', pv: 'Bạn đó (  ) lại không đến đâu.', chv: ['chẳng cần xem cũng biết', 'xem rồi mới thấy', 'vì chỉ xem', 'đồng thời xem'] },
      { ins: '“Mở cửa sổ thì bật sưởi cũng như không” nói thế nào?', ch: ['창문을 열어 두면 난방을 켜나 마나예요.', '창문을 열어 두면 난방을 켜는 마나예요.', '창문을 열어 두면 난방을 켜나 말나예요.', '창문을 닫아 두면 난방을 켜나 마나예요.'], a: 0, vi: '켜다 → 켜나 마나', chv: ['Mở cửa sổ thì bật sưởi cũng như không.', 'sai: phải là 켜나', 'sai: phải là 마나', 'Đóng cửa sổ thì bật sưởi cũng như không (sai ý)'] }
    ]
  },
  g_manhaedo: {
    r: 'sokcho', title: 'N만 해도', mean: 'chỉ riêng … thôi cũng; mới … thôi mà',
    rows: [['우리 펜션만 해도 전기 요금이 절반으로 줄었어요', 'uri pensyeonman haedo jeongi yogeumi jeolbaneuro jureosseoyo', 'Chỉ riêng nhà nghỉ của tôi thôi, tiền điện đã giảm một nửa'], ['10년 전만 해도 태양광 패널이 거의 없었어요', 'simnyeon jeonman haedo taeyanggwang paeneori geoui eopseosseoyo', 'Mới mười năm trước thôi, hầu như chưa có pin mặt trời'], ['제 고향만 해도 태양광을 단 집이 많아요', 'je gohyangman haedo taeyanggwangeul dan jibi manayo', 'Chỉ riêng quê tôi thôi cũng nhiều nhà lắp pin mặt trời'], ['어제만 해도 따뜻했는데 오늘은 추워요', 'eojeman haedo ttatteutaenneunde oneureun chuwoyo', 'Mới hôm qua thôi còn ấm, hôm nay đã lạnh'], ['저만 해도 하루에 커피를 세 잔 마셔요', 'jeoman haedo harue keopireul se jan masyeoyo', 'Chỉ riêng tôi thôi đã uống ba cốc cà phê một ngày']],
    text: 'Đưa ra một ví dụ gần gũi để chứng minh ý chung (chỉ riêng … thôi cũng đã …), hoặc nhắc một thời điểm gần đây để so với bây giờ (mới … thôi mà …). Gắn 만 해도 sau danh từ: 펜션만 해도, 어제만 해도, 10년 전만 해도. Với mốc thời gian, vế sau thường ở thì quá khứ rồi đối lập với hiện tại.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '작년(  ) 이 길에 차가 별로 없었는데 요즘은 많이 막혀요.', ch: ['만 해도', '조차', '에 따라', '으로 인해'], a: 0, vi: 'Mới năm ngoái thôi → 작년만 해도', pv: '(  ) năm ngoái con đường này ít xe, dạo này tắc nhiều.', chv: ['mới … thôi', 'ngay cả', 'tùy theo', 'do'] },
      { ins: '“Chỉ riêng lớp tôi thôi đã có năm người Việt” nói thế nào?', ch: ['우리 반만 해도 베트남 사람이 다섯 명이나 있어요.', '우리 반만 하도 베트남 사람이 다섯 명이나 있어요.', '우리 반만 해서 베트남 사람이 다섯 명이나 있어요.', '우리 반만 해도 베트남 사람이 한 명도 없어요.'], a: 0, vi: 'N만 해도 + ví dụ chứng minh', chv: ['Chỉ riêng lớp tôi thôi đã có tới năm người Việt.', 'sai: phải là 해도', 'sai: phải là 해도', 'Chỉ riêng lớp tôi không có người Việt nào (không chứng minh được ý “nhiều”)'] }
    ]
  },
  g_hanpyeon: {
    r: 'sokcho', title: '-는 한편', mean: 'đồng thời, mặt khác …',
    rows: [['석탄 발전을 줄이는 한편 신재생 에너지를 늘리고 있어요', 'seoktan baljeoneul jurineun hanpyeon sinjaesaeng eneojireul neulligo isseoyo', 'Giảm nhiệt điện than, đồng thời tăng năng lượng tái tạo'], ['단열을 강화하는 한편 전구도 LED로 바꿨어요', 'danyeoreul ganghwahaneun hanpyeon jeongudo elidiro bakkwosseoyo', 'Tăng cách nhiệt, đồng thời đổi bóng đèn sang LED'], ['낮에는 회사에 다니는 한편 밤에는 한국어를 공부해요', 'najeneun hoesae danineun hanpyeon bameneun hangugeoreul gongbuhaeyo', 'Ban ngày đi làm, còn buổi tối học tiếng Hàn'], ['관광객이 늘어서 기쁜 한편 쓰레기 문제가 걱정돼요', 'gwangwanggaegi neureoseo gippeun hanpyeon sseuregi munjega geokjeongdwaeyo', 'Khách du lịch tăng thì vui, mặt khác lại lo chuyện rác'], ['정부는 지원을 늘리는 한편 단속도 강화하고 있습니다', 'jeongbuneun jiwoneul neullineun hanpyeon dansokdo ganghwahago itseumnida', 'Chính phủ tăng hỗ trợ, đồng thời siết chặt kiểm tra']],
    text: 'Nối hai việc diễn ra song song, hoặc hai mặt khác nhau của một sự việc. Động từ: -는 한편 (줄이는 한편, 다니는 한편); tính từ: -(으)ㄴ 한편 (기쁜 한편). Hay gặp trong tin tức, bài viết. Khác -는 반면에 (hai vế đối lập hẳn, đã học ở TOPIK 3): -는 한편 chủ yếu nói thêm một việc khác cùng lúc.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '그 가게는 음식을 (  ) 요리 수업도 열어요.', ch: ['파는 한편', '팔 뿐이라서', '파나 마나', '판 나머지'], a: 0, vi: 'Bán đồ ăn, đồng thời mở lớp nấu ăn → 파는 한편 (팔다: ㄹ rơi trước 는)', pv: 'Quán đó (  ) còn mở lớp dạy nấu ăn.', chv: ['bán, đồng thời', 'vì chỉ bán', 'bán cũng như không', 'bán quá đến nỗi'] },
      { ins: '“Tốt nghiệp thì vui, mặt khác cũng hơi buồn” nói thế nào?', ch: ['졸업해서 기쁜 한편 조금 서운하기도 해요.', '졸업해서 기쁘는 한편 조금 서운하기도 해요.', '졸업해서 기쁜 한편이 조금 서운하기도 해요.', '졸업해서 기쁜 나머지 조금 서운하기도 해요.'], a: 0, vi: 'Tính từ → -(으)ㄴ 한편: 기쁜 한편', chv: ['Tốt nghiệp thì vui, mặt khác cũng hơi buồn.', 'sai: tính từ dùng -(으)ㄴ', 'sai: bỏ 이', 'Vui quá đến nỗi buồn (sai nghĩa)'] }
    ]
  }
});

TESTS.sokcho = [
  { sec: 'nghe', audio: '산에서는 왜 탐방로로만 다녀야 해요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['탐방로 밖으로 나가면 식물이 밟혀서 자연이 훼손되거든요.', '탐방로는 길어요.', '등산화를 샀어요.', '내일 비가 와요.'], a: 0, vi: 'Hỏi lý do → giải thích: 자연이 훼손되다.', pv: 'Sao trong núi phải đi theo đường mòn tham quan?', chv: ['Vì ra ngoài đường mòn thì cây cỏ bị giẫm, thiên nhiên bị hư hại.', 'Đường mòn dài.', 'Tôi đã mua giày leo núi.', 'Mai trời mưa.'] },
  { sec: 'nghe', audio: '요즘 속초에서 오징어가 왜 잘 안 잡혀요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['바닷물 온도가 올라간 것으로 인해 오징어가 많이 줄었대요.', '오징어는 다리가 열 개예요.', '시장이 아주 커요.', '배를 타고 싶어요.'], a: 0, vi: 'Hỏi nguyên nhân → N(으)로 인해.', pv: 'Dạo này ở Sokcho sao khó bắt được mực thế?', chv: ['Nghe nói do nhiệt độ nước biển tăng nên mực giảm nhiều.', 'Mực có mười cái chân.', 'Chợ rất lớn.', 'Tôi muốn đi tàu.'] },
  { sec: 'nghe', audio: '이 컵은 그냥 재활용 통에 넣으면 되지요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['아니요, 안을 헹구지 않으면 넣으나 마나예요.', '컵이 예뻐요.', '네, 커피를 좋아해요.', '두 개 주세요.'], a: 0, vi: 'Hỏi cách bỏ rác → khuyên: -(으)나 마나.', pv: 'Cốc này cứ thế bỏ vào thùng tái chế là được chứ?', chv: ['Không, không tráng bên trong thì bỏ vào cũng như không.', 'Cốc đẹp.', 'Vâng, tôi thích cà phê.', 'Cho tôi hai cái.'] },
  { sec: 'nghe', audio: '태양광 패널을 달면 정말 전기 요금이 줄어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['그럼요, 우리 집만 해도 반으로 줄었어요.', '패널은 파란색이에요.', '전기가 무서워요.', '지붕이 높아요.'], a: 0, vi: 'Hỏi hiệu quả → đưa ví dụ: N만 해도.', pv: 'Lắp pin mặt trời thì tiền điện có giảm thật không?', chv: ['Tất nhiên, chỉ riêng nhà tôi thôi đã giảm một nửa.', 'Tấm pin màu xanh.', 'Tôi sợ điện.', 'Mái nhà cao.'] },
  { sec: 'nghe', audio: '설악산 국립공원에서 알려 드립니다. 내일부터 12월 15일까지 가을 산불 조심 기간입니다. 이 기간에는 일부 탐방로의 출입이 금지됩니다. 라이터처럼 불을 피울 수 있는 물건은 가지고 오지 마십시오. 자세한 내용은 홈페이지에서 확인하시기 바랍니다.', ins: 'Thông báo nói gì?', ch: ['Một số đường mòn bị cấm vào đến ngày 15/12', 'Mọi đường mòn mở cửa bình thường', 'Được mang bật lửa vào núi', 'Vườn quốc gia đóng cửa hoàn toàn'], a: 0, vi: '일부 탐방로의 출입이 금지됩니다 = một số đường mòn bị cấm vào; 라이터 = bật lửa', pv: 'Vườn quốc gia núi Seorak xin thông báo. Từ ngày mai đến 15 tháng 12 là mùa phòng cháy rừng mùa thu. Trong thời gian này một số đường mòn bị cấm vào. Xin đừng mang theo đồ có thể tạo lửa như bật lửa. Chi tiết xin xem trên trang web.' },
  { sec: 'nghe', audio: '저는 속초에서 작은 카페를 하고 있어요. 작년만 해도 손님들이 일회용 컵을 많이 썼는데, 올해부터는 텀블러를 가져오면 300원을 깎아 주는 한편 매장 안에서는 유리컵만 쓰고 있어요. 덕분에 쓰레기가 반으로 줄었어요.', ins: 'Bây giờ quán cà phê làm gì?', ch: ['Giảm 300 won cho khách mang bình riêng và chỉ dùng cốc thủy tinh trong quán', 'Chỉ bán cà phê mang về bằng cốc giấy', 'Tặng cốc dùng một lần cho khách', 'Đóng cửa vì quá nhiều rác'], a: 0, vi: '텀블러를 가져오면 300원을 깎아 주는 한편 매장 안에서는 유리컵만 쓰고 있어요 = mang bình riêng thì giảm 300 won, đồng thời trong quán chỉ dùng cốc thủy tinh', pv: 'Tôi mở một quán cà phê nhỏ ở Sokcho. Mới năm ngoái thôi khách còn dùng nhiều cốc dùng một lần, nhưng từ năm nay khách mang bình riêng thì được giảm 300 won, đồng thời trong quán chỉ dùng cốc thủy tinh. Nhờ vậy rác giảm một nửa.' },
  { sec: 'đọc', ko: '[아바이마을 갯배 이용 안내]\n· 운행 시간: 오전 5시 ~ 오후 11시\n· 요금: 편도 500원\n· 배가 움직이는 동안에는 자리에서 일어나지 마세요.\n· 바람이 세게 불면 운행하지 않습니다.', ins: 'Câu nào đúng?', ch: ['Gió mạnh thì phà không chạy', 'Phà chạy suốt 24 giờ', 'Vé một chiều 5.000 won', 'Được đứng dậy đi lại khi phà đang chạy'], a: 0, vi: '바람이 세게 불면 운행하지 않습니다 = gió thổi mạnh thì không chạy; 편도 500원 = một chiều 500 won', pv: '[Hướng dẫn đi phà kéo dây làng Abai] Giờ chạy: 5 giờ sáng – 11 giờ đêm. Giá: một chiều 500 won. Khi phà đang chạy xin đừng đứng dậy. Gió thổi mạnh thì phà không chạy.' },
  { sec: 'đọc', ko: '가: 저 사람이 산양한테 과자를 줬어요?\n나: 아니요, 그냥 사진을 (    ). 아무것도 안 줬어요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['찍었을 뿐이에요', '찍고 보니까요', '찍나 마나예요', '찍는 한편이에요'], a: 0, vi: 'Chỉ chụp ảnh thôi (việc đã làm) → -았/었을 뿐이에요.', pv: 'A: Người kia cho sơn dương ăn bánh à?  B: Không, chỉ (  ) thôi. Không cho gì cả.', chv: ['chỉ chụp ảnh thôi', 'chụp rồi mới thấy', 'chụp cũng như không', 'đồng thời chụp'] },
  { sec: 'đọc', ko: '가: 요즘도 겨울에 눈이 많이 와요?\n나: 아니요, 20년 전(    ) 눈이 많이 왔는데 요즘은 별로 안 와요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['만 해도', '조차', '에 따라', '으로 인해'], a: 0, vi: 'Mới 20 năm trước thôi … còn bây giờ → N만 해도.', pv: 'A: Dạo này mùa đông tuyết còn rơi nhiều không?  B: Không, (  ) 20 năm trước tuyết rơi nhiều, giờ thì ít lắm.', chv: ['mới … thôi', 'ngay cả', 'tùy theo', 'do'] },
  { sec: 'đọc', ko: '속초는 설악산과 동해 바다가 함께 있는 도시다. 가을이면 단풍을 보러 오는 관광객으로 붐빈다. 그런데 관광객이 늘면서 산과 바다에 버려지는 쓰레기도 많아졌다. 그래서 요즘은 다회용기를 빌려주는 가게가 생겼고, 해변에는 분리수거함도 늘었다. 또 주민과 관광객이 함께 걸으면서 쓰레기를 줍는 ‘줍깅’ 행사도 자주 열린다.', ins: 'Câu nào đúng với đoạn văn?', ch: ['Có cửa hàng cho mượn hộp dùng nhiều lần', 'Mùa thu khách du lịch không được vào Sokcho', 'Rác ở Sokcho giảm vì ít khách', 'Sự kiện nhặt rác chỉ dành cho người dân'], a: 0, vi: '다회용기를 빌려주는 가게가 생겼고 = đã có cửa hàng cho mượn hộp dùng nhiều lần; 줍깅 = vừa đi bộ (chạy bộ) vừa nhặt rác', pv: 'Sokcho là thành phố có cả núi Seorak lẫn biển Đông. Mùa thu thành phố đông nghịt khách đến ngắm lá đỏ. Nhưng khách tăng thì rác bị vứt trên núi và biển cũng nhiều lên. Vì vậy dạo này đã có cửa hàng cho mượn hộp dùng nhiều lần, ở bãi biển thùng phân loại rác cũng nhiều thêm. Người dân và khách du lịch còn hay cùng nhau vừa đi bộ vừa nhặt rác trong sự kiện “jupging”.' }
];

Object.assign(NPCS, {
  rangerchoi: { name: 'Anh Minjae', ko: '국립공원 레인저 최민재', topic: 'parkguard' },
  climateyoon: { name: 'Chị Hana', ko: '기후 연구원 윤하나', topic: 'climatecrisis' },
  cleanerjo: { name: 'Chú Taeho', ko: '환경미화원 조태호', topic: 'wastecut' },
  pensionlee: { name: 'Cô Sunhee', ko: '펜션 사장 이순희', topic: 'energysave' },
  abaigran: { name: 'Bà Bokja', ko: '아바이순대 가게 할머니 박복자', topic: 'test' }
});

Object.assign(QUEST, {
  parkguard: { text: 'Đến cổng núi Seorak gặp kiểm lâm Minjae', npc: 'rangerchoi' },
  climatecrisis: { text: 'Gặp chị Hana ở trạm quan trắc khí hậu', npc: 'climateyoon' },
  wastecut: { text: 'Học cách phân loại rác với chú Taeho ở điểm thu gom rác', npc: 'cleanerjo' },
  energysave: { text: 'Đến nhà nghỉ có pin mặt trời gặp cô Sunhee', npc: 'pensionlee' },
  test_sokcho: { text: 'Làm bài thi thử với bà Bokja ở làng Abai', npc: 'abaigran' },
  done_sokcho: { text: 'Bạn đã học xong Vùng 24. Đi xe buýt cao tốc ở cổng phía đông về Seoul, tới Vùng 25 (Gwanghwamun)', npc: null }
});

TEST_INTRO.sokcho = [
  { s: 'npc', ko: '어서 와요. 나는 아바이마을에서 60년 동안 순대를 만든 박복자예요.', rom: 'eoseo wayo. naneun abaimaeureseo yuksim nyeon dongan sundaereul mandeun bakbokjayeyo.', vi: 'Vào đi cháu. Bà là Park Bokja, làm dồi ở làng Abai suốt 60 năm.' },
  { s: 'npc', ko: '우리 마을 사람들은 고향을 떠나 왔어도 서로 도우며 살았어요. 공부도 포기하지 않으면 꼭 길이 보여요. 자, 시험을 한번 봐요.', rom: 'uri maeul saramdeureun gohyangeul tteona wasseodo seoro doumyeo sarasseoyo. gongbudo pogihaji aneumyeon kkok giri boyeoyo. ja, siheomeul hanbeon bwayo.', vi: 'Người làng này dù phải rời quê mà đến vẫn giúp đỡ nhau mà sống. Học cũng vậy, không bỏ cuộc thì nhất định sẽ thấy đường. Nào, làm bài thi thử nhé. 6 câu nghe, 4 câu đọc, giống đề TOPIK II.' }
];
