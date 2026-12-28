// Hàn Du Ký — Vùng 21: Thành phố hồ Chuncheon (TOPIK 3, vùng 6, vùng cuối TOPIK 3). Tiết kiệm và chi tiêu, làn sóng Hàn Quốc, thi bằng lái xe, lễ tốt nghiệp và chia tay
REGIONS.chuncheon = { n: 21, lv: 3, name: 'Thành phố hồ Chuncheon', ko: '춘천 호반도시', short: 'Chuncheon', topics: ['savings', 'hallyu', 'drivinglic', 'farewell'], test: 'principal', explore: 'chuncheoncity', spawn: [130, 640] };
REGION_ORDER.push('chuncheon');
Object.assign(TOPIC_NAME, { savings: 'Tiết kiệm và chi tiêu', hallyu: 'Làn sóng Hàn Quốc', drivinglic: 'Thi bằng lái xe', farewell: 'Tốt nghiệp và chia tay', chuncheoncity: 'Khám phá Chuncheon' });
Object.assign(TOPIC_KO, { savings: '저축과 소비', hallyu: '한류와 드라마', drivinglic: '운전면허', farewell: '졸업과 작별', chuncheoncity: '춘천' });

Object.assign(W, {
  // ── Tiết kiệm và chi tiêu ──
  jeochuk: { ko: '저축하다', rom: 'jeochukada', vi: 'Tiết kiệm, để dành tiền', t: 'savings', ic: 'i:piggybank' },
  jeogeum: { ko: '적금', rom: 'jeogeum', vi: 'Sổ tiết kiệm gửi góp hằng tháng (적금을 들다 = mở sổ gửi góp)', t: 'savings', ic: 'i:savingsbook' },
  ija: { ko: '이자', rom: 'ija', vi: 'Tiền lãi (이자가 붙다 = sinh lãi)', t: 'savings', ic: 'i:interest' },
  mokdon: { ko: '목돈', rom: 'mokdon', vi: 'Một khoản tiền lớn (gom góp được)', t: 'savings', ic: 'i:lumpsum' },
  halbu: { ko: '할부', rom: 'halbu', vi: 'Trả góp (3개월 할부 = trả góp 3 tháng)', t: 'savings', ic: 'i:installment' },
  nangbi: { ko: '낭비하다', rom: 'nangbihada', vi: 'Lãng phí, phung phí', t: 'savings', ic: 'i:waste' },
  gagyebu: { ko: '가계부', rom: 'gagyebu', vi: 'Sổ ghi thu chi trong nhà', t: 'savings', ic: 'i:ledger' },
  saenghwalbi: { ko: '생활비', rom: 'saenghwalbi', vi: 'Chi phí sinh hoạt', t: 'savings', ic: 'i:livingcost' },
  jeoryak: { ko: '절약하다', rom: 'jeoryakada', vi: 'Tiết kiệm, dùng dè sẻn (tiền, điện, nước)', t: 'savings', ic: 'i:saveenergy' },
  s_jeogeum: { ko: '매달 월급의 일부를 적금에 넣는 사람이 많아요.', rom: 'maedal wolgeubui ilbureul jeogeume neonneun sarami manayo.', vi: 'Nhiều người hằng tháng gửi một phần lương vào sổ gửi góp.', t: 'savings' },
  s_kkeute: { ko: '오래 고민한 끝에 1년짜리 적금을 들기로 했어요.', rom: 'orae gominhan kkeute illyeonjjari jeogeumeul deulgiro haesseoyo.', vi: 'Đắn đo mãi, cuối cùng tôi quyết định mở sổ gửi góp kỳ hạn 1 năm.', t: 'savings' },
  s_kkeute2: { ko: '1년 동안 꾸준히 저축한 끝에 목돈을 모았어요.', rom: 'illyeon dongan kkujunhi jeochukan kkeute mokdoneul moasseoyo.', vi: 'Chăm chỉ để dành suốt 1 năm, cuối cùng tôi đã gom được một khoản tiền lớn.', t: 'savings' },
  s_bwatja: { ko: '할부로 사 봤자 결국 이자까지 다 내야 해요.', rom: 'halburo sa bwatja gyeolguk ijakkaji da naeya haeyo.', vi: 'Có mua trả góp thì rốt cuộc cũng phải trả cả tiền lãi thôi.', t: 'savings' },
  s_bwatja2: { ko: '돈을 낭비하고 나서 후회해 봤자 소용없어요.', rom: 'doneul nangbihago naseo huhoehae bwatja soyongeopseoyo.', vi: 'Phung phí tiền rồi thì có hối hận cũng vô ích.', t: 'savings' },
  s_gagyebu: { ko: '가계부를 쓰면 생활비가 어디에 나가는지 알 수 있어요.', rom: 'gagyebureul sseumyeon saenghwalbiga eodie naganeunji al su isseoyo.', vi: 'Ghi sổ thu chi thì bạn sẽ biết chi phí sinh hoạt đi đâu hết.', t: 'savings' },

  // ── Làn sóng Hàn Quốc ──
  kwave: { ko: '한류', rom: 'hallyu', vi: 'Làn sóng Hàn Quốc (phim, nhạc, văn hoá Hàn được yêu thích ở nước ngoài)', t: 'hallyu', ic: 'i:kwave' },
  ingi: { ko: '인기를 끌다', rom: 'ingireul kkeulda', vi: 'Được yêu thích, gây sốt (인기 = sự yêu thích)', t: 'hallyu', ic: 'i:popular' },
  chwaryeongji: { ko: '촬영지', rom: 'chwaryeongji', vi: 'Nơi quay phim', t: 'hallyu', ic: 'i:filmsite' },
  juingong: { ko: '주인공', rom: 'juingong', vi: 'Nhân vật chính', t: 'hallyu', ic: 'i:leadrole' },
  paen: { ko: '팬', rom: 'paen', vi: 'Người hâm mộ, fan', t: 'hallyu', ic: 'i:fans' },
  julgeori: { ko: '줄거리', rom: 'julgeori', vi: 'Cốt truyện, nội dung tóm tắt', t: 'hallyu', ic: 'i:plot' },
  myeongjangmyeon: { ko: '명장면', rom: 'myeongjangmyeon', vi: 'Cảnh phim nổi tiếng, cảnh đáng nhớ', t: 'hallyu', ic: 'i:famousscene' },
  gamdong: { ko: '감동적이다', rom: 'gamdongjeogida', vi: 'Cảm động', t: 'hallyu', ic: 'i:touched' },
  yeoun: { ko: '여운이 남다', rom: 'yeouni namda', vi: 'Còn đọng lại dư âm, cảm xúc (여운 = dư âm)', t: 'hallyu', ic: 'i:afterglow' },
  s_hallyu: { ko: '한국 드라마 덕분에 한류가 전 세계에서 인기를 끌고 있어요.', rom: 'hanguk deurama deokbune hallyuga jeon segyeeseo ingireul kkeulgo isseoyo.', vi: 'Nhờ phim truyền hình Hàn mà làn sóng Hàn Quốc đang được yêu thích khắp thế giới.', t: 'hallyu' },
  s_juingong: { ko: '두 주인공이 처음 만난 곳이 바로 이 섬이에요.', rom: 'du juingongi cheoeum mannan gosi baro i seomieyo.', vi: 'Nơi hai nhân vật chính gặp nhau lần đầu chính là hòn đảo này.', t: 'hallyu' },
  s_maryeon: { ko: '좋은 드라마는 오래 기억에 남기 마련이에요.', rom: 'joeun deuramaneun orae gieoge namgi maryeonieyo.', vi: 'Phim hay thì ắt sẽ đọng lại lâu trong trí nhớ.', t: 'hallyu' },
  s_maryeon2: { ko: '유명한 촬영지에는 팬들이 모이기 마련이에요.', rom: 'yumyeonghan chwaryeongjieneun paendeuri moigi maryeonieyo.', vi: 'Nơi quay phim nổi tiếng thì đương nhiên fan sẽ kéo đến.', t: 'hallyu' },
  s_deorado: { ko: '줄거리를 다 알더라도 이 명장면은 볼 때마다 감동적이에요.', rom: 'julgeorireul da aldeorado i myeongjangmyeoneun bol ttaemada gamdongjeogieyo.', vi: 'Dù đã biết hết cốt truyện thì cảnh này lần nào xem cũng cảm động.', t: 'hallyu' },
  s_deorado2: { ko: '드라마가 끝나더라도 여운은 오래 남을 거예요.', rom: 'deuramaga kkeunnadeorado yeouneun orae nameul geoyeyo.', vi: 'Dù phim có kết thúc thì dư âm vẫn sẽ còn lâu.', t: 'hallyu' },

  // ── Thi bằng lái xe ──
  myeonheo: { ko: '운전면허', rom: 'unjeonmyeonheo', vi: 'Bằng lái xe (운전면허를 따다 = lấy bằng lái)', t: 'drivinglic', ic: 'i:license' },
  chaseon: { ko: '차선', rom: 'chaseon', vi: 'Làn xe (차선을 바꾸다 = chuyển làn)', t: 'drivinglic', ic: 'i:lane' },
  kkieodeulda: { ko: '끼어들다', rom: 'kkieodeulda', vi: 'Chen vào, tạt đầu (xe khác)', t: 'drivinglic', ic: 'i:cutin' },
  gwasok: { ko: '과속', rom: 'gwasok', vi: 'Chạy quá tốc độ (과속하다)', t: 'drivinglic', ic: 'i:speeding' },
  sinhowiban: { ko: '신호 위반', rom: 'sinho wiban', vi: 'Vượt đèn đỏ, vi phạm tín hiệu giao thông', t: 'drivinglic', ic: 'i:redlight' },
  beolgeum: { ko: '벌금', rom: 'beolgeum', vi: 'Tiền phạt (벌금을 내다 = nộp phạt)', t: 'drivinglic', ic: 'i:fine' },
  anjeonbelt: { ko: '안전벨트', rom: 'anjeonbelteu', vi: 'Dây an toàn (안전벨트를 매다 = thắt dây an toàn)', t: 'drivinglic', ic: 'i:seatbelt' },
  joreum: { ko: '졸음운전', rom: 'joreumunjeon', vi: 'Lái xe khi buồn ngủ', t: 'drivinglic', ic: 'i:drowsy' },
  jucha: { ko: '주차하다', rom: 'juchahada', vi: 'Đỗ xe (주차장 = bãi đỗ xe)', t: 'drivinglic', ic: 'i:parking' },
  s_myeonheo: { ko: '운전면허를 따려고 요즘 매일 운전 연습을 하고 있어요.', rom: 'unjeonmyeonheoreul ttaryeogo yojeum maeil unjeon yeonseubeul hago isseoyo.', vi: 'Để lấy bằng lái, dạo này ngày nào tôi cũng tập lái xe.', t: 'drivinglic' },
  s_dasipi: { ko: '아시다시피 운전면허 시험은 세 가지로 나뉘어요.', rom: 'asidasipi unjeonmyeonheo siheomeun se gajiro nanwieoyo.', vi: 'Như các bạn đã biết, thi bằng lái chia làm ba phần.', t: 'drivinglic' },
  s_dasipi2: { ko: '보시다시피 이 차선은 버스만 다닐 수 있어요.', rom: 'bosidasipi i chaseoneun beoseuman danil su isseoyo.', vi: 'Như các bạn thấy đấy, làn này chỉ xe buýt được đi.', t: 'drivinglic' },
  s_kkieo: { ko: '깜빡이를 켜지 않고 갑자기 끼어들면 위험해요.', rom: 'kkamppagireul kyeoji anko gapjagi kkieodeulmyeon wiheomhaeyo.', vi: 'Không bật xi-nhan mà đột ngột tạt đầu thì nguy hiểm lắm. (깜빡이 = đèn xi-nhan)', t: 'drivinglic' },
  s_suga: { ko: '과속하면 큰 사고가 나는 수가 있어요.', rom: 'gwasokamyeon keun sagoga naneun suga isseoyo.', vi: 'Chạy quá tốc độ thì có khi xảy ra tai nạn lớn đấy.', t: 'drivinglic' },
  s_suga2: { ko: '안전벨트를 안 매면 벌금을 내는 수가 있어요.', rom: 'anjeonbelteureul an maemyeon beolgeumeul naeneun suga isseoyo.', vi: 'Không thắt dây an toàn thì có khi bị phạt tiền đấy.', t: 'drivinglic' },

  // ── Tốt nghiệp và chia tay ──
  joreopsik: { ko: '졸업식', rom: 'joreopsik', vi: 'Lễ tốt nghiệp', t: 'farewell', ic: 'i:graduation' },
  kkotdabal: { ko: '꽃다발', rom: 'kkotdabal', vi: 'Bó hoa', t: 'farewell', ic: 'i:flowerbunch' },
  chueok: { ko: '추억', rom: 'chueok', vi: 'Kỷ niệm (추억을 남기다 = lưu lại kỷ niệm)', t: 'farewell', ic: 'i:memories' },
  aswipda: { ko: '아쉽다', rom: 'aswipda', vi: 'Tiếc, luyến tiếc', t: 'farewell', ic: 'i:regretful' },
  eunhye: { ko: '은혜', rom: 'eunhye', vi: 'Ơn, ân huệ (선생님의 은혜 = công ơn thầy cô)', t: 'farewell', ic: 'i:gratitude' },
  geuripda: { ko: '그립다', rom: 'geuripda', vi: 'Nhớ da diết, nhung nhớ', t: 'farewell', ic: 'i:missing' },
  jakbyeol: { ko: '작별 인사', rom: 'jakbyeol insa', vi: 'Lời từ biệt, lời chào tạm biệt (작별 인사를 하다)', t: 'farewell', ic: 'i:farewell' },
  apnal: { ko: '앞날', rom: 'amnal', vi: 'Tương lai, những ngày phía trước', t: 'farewell', ic: 'i:future' },
  gyeolsim: { ko: '결심하다', rom: 'gyeolsimhada', vi: 'Quyết tâm, hạ quyết tâm (결심 = sự quyết tâm)', t: 'farewell', ic: 'i:resolve' },
  s_joreop: { ko: '드디어 오늘 한국어학당 졸업식이 열려요.', rom: 'deudieo oneul hangugeohakdang joreopsigi yeollyeoyo.', vi: 'Cuối cùng hôm nay lễ tốt nghiệp của trường tiếng Hàn cũng diễn ra.', t: 'farewell' },
  s_chueok: { ko: '여기서 보낸 시간은 평생 좋은 추억으로 남을 거예요.', rom: 'yeogiseo bonaen siganeun pyeongsaeng joeun chueogeuro nameul geoyeyo.', vi: 'Thời gian ở đây sẽ là kỷ niệm đẹp suốt đời.', t: 'farewell' },
  s_deoramyeon: { ko: '한국어를 좀 더 일찍 배웠더라면 좋았을 텐데요.', rom: 'hangugeoreul jom deo iljjik baewotdeoramyeon joasseul tendeyo.', vi: 'Giá mà em học tiếng Hàn sớm hơn một chút thì tốt biết mấy.', t: 'farewell' },
  s_deoramyeon2: { ko: '선생님을 만나지 못했더라면 여기까지 오지 못했을 거예요.', rom: 'seonsaengnimeul mannaji motaetdeoramyeon yeogikkaji oji motaesseul geoyeyo.', vi: 'Nếu không gặp được cô thì em đã không thể đi được đến đây.', t: 'farewell' },
  s_sem: { ko: '졸업하면 한국 회사에 취직할 셈이에요.', rom: 'joreopamyeon hanguk hoesae chwijikal semieyo.', vi: 'Tốt nghiệp xong em định xin vào làm ở công ty Hàn Quốc.', t: 'farewell' },
  s_sem2: { ko: '앞으로 어떻게 할 셈이에요?', rom: 'apeuro eotteoke hal semieyo?', vi: 'Sắp tới em định làm thế nào?', t: 'farewell' },

  // ── Khám phá Chuncheon ──
  r_chuncheon: { ko: '춘천', rom: 'chuncheon', vi: 'Chuncheon: thành phố hồ ở tỉnh Gangwon, nổi tiếng với món dakgalbi và đảo Nami', t: 'chuncheoncity' },
  r_uiamho: { ko: '의암호', rom: 'uiamho', vi: 'Hồ Uiam: hồ lớn bao quanh thành phố Chuncheon', t: 'chuncheoncity' },
  r_namiseom: { ko: '남이섬', rom: 'namiseom', vi: 'Đảo Nami: đảo nhỏ trên sông có hàng cây thẳng tắp, nơi quay nhiều phim truyền hình', t: 'chuncheoncity' },
  r_dakgalbi: { ko: '닭갈비', rom: 'dakgalbi', vi: 'Dakgalbi: gà xào cay với bắp cải, khoai lang và bánh gạo trên chảo gang lớn, đặc sản Chuncheon', t: 'chuncheoncity' },
  r_makguksu: { ko: '막국수', rom: 'makguksu', vi: 'Makguksu: mì kiều mạch trộn hoặc chan nước lạnh, đặc sản Chuncheon', t: 'chuncheoncity' },
  r_hakdang: { ko: '한국어학당', rom: 'hangugeohakdang', vi: 'Trường tiếng Hàn: nơi dạy tiếng Hàn cho người nước ngoài (thường thuộc trường đại học)', t: 'chuncheoncity' },
  r_haksamo: { ko: '학사모', rom: 'haksamo', vi: 'Mũ tốt nghiệp: mũ vuông đội trong lễ tốt nghiệp', t: 'chuncheoncity' },
  r_unjeonhagwon: { ko: '운전학원', rom: 'unjeonhagwon', vi: 'Trường dạy lái xe', t: 'chuncheoncity' },
  r_skywalk: { ko: '소양강 스카이워크', rom: 'soyanggang seukaiwokeu', vi: 'Cầu kính Soyang: lối đi sàn kính nhô ra trên sông Soyang', t: 'chuncheoncity' },
  r_keibeulka: { ko: '케이블카', rom: 'keibeulka', vi: 'Cáp treo: cabin treo trên dây cáp chở khách qua hồ', t: 'chuncheoncity' },
  r_reilbaikeu: { ko: '레일바이크', rom: 'reilbaikeu', vi: 'Xe đạp đường ray: đạp xe trên đường ray tàu hoả cũ ven sông', t: 'chuncheoncity' },
  r_nunkkot: { ko: '눈꽃', rom: 'nunkkot', vi: 'Hoa tuyết: tuyết đọng trắng trên cành cây trông như hoa', t: 'chuncheoncity' },
  r_cheongdungori: { ko: '청둥오리', rom: 'cheongdungori', vi: 'Vịt cổ xanh (vịt trời): mùa đông bay về hồ Uiam', t: 'chuncheoncity' }
});

Object.assign(TOPICS, {
  savings: {
    npc: 'bankseo',
    steps: [
      { s: 'npc', ko: '어서 오세요. 은행원 서지원입니다. 무엇을 도와드릴까요?', rom: 'eoseo oseyo. eunhaengwon seo jiwonimnida. mueoseul dowadeurilkkayo?', vi: 'Xin mời vào. Tôi là nhân viên ngân hàng Seo Jiwon. Tôi có thể giúp gì ạ?' },
      { learn: ['jeochuk', 'jeogeum'] },
      { q: 'lp', w: 'jeochuk' },
      { q: 'rp', w: 'jeogeum' },
      { s: 'npc', w: 's_jeogeum' },
      { r: [['저도 적금을 들고 싶은데요. 어떻게 하면 돼요?', 'jeodo jeogeumeul deulgo sipeundeyo. eotteoke hamyeon dwaeyo?', 'Tôi cũng muốn mở sổ gửi góp. Làm thế nào ạ?'], ['적금이 맛있어요.', 'jeogeumi masisseoyo.', 'Sổ gửi góp ngon.', 'Hãy nói bạn muốn mở sổ gửi góp'], 'aniyo'], ok: [0], h: 'Nói bạn cũng muốn mở sổ gửi góp và hỏi cách làm' },
      { learn: ['ija', 'mokdon'] },
      { q: 'lp', w: 'ija' },
      { q: 'rp', w: 'mokdon' },
      { s: 'npc', ko: '1년짜리 적금은 이자가 1년에 3.5%예요. 매달 조금씩 넣으면 1년 후에 목돈이 돼요.', rom: 'illyeonjjari jeogeumeun ijaga illyeone sam jjeom o peosenteuyeyo. maedal jogeumssik neoeumyeon illyeon hue mokdoni dwaeyo.', vi: 'Sổ gửi góp 1 năm có lãi 3,5% một năm. Mỗi tháng gửi một ít thì 1 năm sau sẽ thành một khoản tiền lớn.' },
      { gram: 'g_kkeute' },
      { s: 'npc', ko: '손님은 왜 적금을 들기로 하셨어요?', rom: 'sonnimeun wae jeogeumeul deulgiro hasyeosseoyo?', vi: 'Sao quý khách lại quyết định mở sổ gửi góp ạ?' },
      { r: ['s_kkeute', ['오래 고민하는 끝에 1년짜리 적금을 들기로 했어요.', 'orae gominhaneun kkeute illyeonjjari jeogeumeul deulgiro haesseoyo.', '(sai)', 'Việc đắn đo đã xong → định ngữ quá khứ: 고민한 끝에'], ['오래 고민한 끝에 적금을 안 들기로 했어요.', 'orae gominhan kkeute jeogeumeul an deulgiro haesseoyo.', 'Đắn đo mãi, tôi quyết định không mở sổ.', 'Bạn đang mở sổ mà: 들기로 했어요']], ok: [0], h: 'Nói: đắn đo mãi, cuối cùng bạn quyết định mở sổ gửi góp 1 năm' },
      { s: 'npc', ko: '잘 생각하셨어요. 저도 처음 입사했을 때 적금을 들었어요.', rom: 'jal saenggakasyeosseoyo. jeodo cheoeum ipsahaesseul ttae jeogeumeul deureosseoyo.', vi: 'Quý khách nghĩ đúng đấy. Tôi cũng mở sổ gửi góp khi mới vào làm.' },
      { s: 'npc', w: 's_kkeute2' },
      { learn: ['halbu', 'nangbi'] },
      { q: 'lp', w: 'halbu' },
      { q: 'rp', w: 'nangbi' },
      { s: 'npc', ko: '그런데 요즘 젊은 사람들은 비싼 물건을 할부로 많이 사요. 그러면 돈을 모으기가 어려워요.', rom: 'geureonde yojeum jeolmeun saramdeureun bissan mulgeoneul halburo mani sayo. geureomyeon doneul moeugiga eoryeowoyo.', vi: 'Nhưng dạo này người trẻ hay mua đồ đắt tiền theo kiểu trả góp. Như vậy thì khó gom tiền lắm.' },
      { gram: 'g_bwatja' },
      { s: 'npc', w: 's_bwatja' },
      { s: 'npc', ko: '저도 예전에는 돈을 낭비하고 나서 많이 후회했어요.', rom: 'jeodo yejeoneneun doneul nangbihago naseo mani huhoehaesseoyo.', vi: 'Trước đây tôi cũng hay phung phí tiền rồi lại hối hận nhiều.' },
      { r: ['s_bwatja2', ['돈을 낭비하고 나서 후회해 봤자 소용있어요.', 'doneul nangbihago naseo huhoehae bwatja soyongisseoyo.', 'Phung phí rồi hối hận thì có ích.', '-아/어 봤자 đi với ý vô ích: 소용없어요'], ['돈을 낭비하고 나서 후회한 봤자 소용없어요.', 'doneul nangbihago naseo huhoehan bwatja soyongeopseoyo.', '(sai)', 'Gắn vào gốc như -아/어요: 후회해 봤자']], ok: [0], h: 'Nói: phung phí tiền rồi thì có hối hận cũng vô ích' },
      { learn: ['gagyebu', 'saenghwalbi'] },
      { q: 'lp', w: 'gagyebu' },
      { q: 'rp', w: 'saenghwalbi' },
      { s: 'npc', w: 's_gagyebu' },
      { learn: ['jeoryak'] },
      { q: 'lp', w: 'jeoryak' },
      { s: 'npc', ko: '커피값처럼 작은 돈부터 절약해 보세요. 한 달이면 생각보다 많이 모여요.', rom: 'keopigapcheoreom jageun donbuteo jeoryakae boseyo. han darimyeon saenggakboda mani moyeoyo.', vi: 'Hãy thử tiết kiệm từ những khoản nhỏ như tiền cà phê. Chỉ một tháng là gom được nhiều hơn bạn nghĩ.' },
      { r: [['네, 오늘부터 가계부를 쓰면서 생활비를 절약해 볼게요.', 'ne, oneulbuteo gagyebureul sseumyeonseo saenghwalbireul jeoryakae bolgeyo.', 'Vâng, từ hôm nay tôi sẽ vừa ghi sổ thu chi vừa thử tiết kiệm chi phí sinh hoạt.'], ['네, 오늘부터 돈을 낭비해 볼게요.', 'ne, oneulbuteo doneul nangbihae bolgeyo.', 'Vâng, từ hôm nay tôi sẽ thử phung phí tiền.', 'Hãy hứa tiết kiệm: 절약해 볼게요'], 'aniyo'], ok: [0], h: 'Hứa từ hôm nay sẽ ghi sổ thu chi và tiết kiệm chi phí sinh hoạt' },
      { q: 'build', w: 's_kkeute2', tiles: ['1년', '동안', '꾸준히', '저축한', '끝에', '목돈을', '모았어요.'], extra: ['저축해'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[청년 희망 적금 안내]\n· 가입 대상: 만 19세 ~ 34세\n· 기간: 2년 (매달 최대 50만 원)\n· 이자: 1년에 4.5%\n· 중간에 해지하면 이자가 줄어듭니다.', ch: ['Rút giữa chừng thì tiền lãi bị giảm', 'Ai cũng mở được, không giới hạn tuổi', 'Mỗi tháng gửi tối đa 1.000.000 won', 'Kỳ hạn là 1 năm'], a: 0, vi: '중간에 해지하면 이자가 줄어듭니다 = nếu tất toán giữa chừng thì lãi bị giảm; 만 19세 ~ 34세 = từ 19 đến 34 tuổi', pv: '[Thông tin sổ gửi góp "Hy vọng cho thanh niên"] Đối tượng: từ 19 đến 34 tuổi. Kỳ hạn: 2 năm (mỗi tháng tối đa 500.000 won). Lãi: 4,5% một năm. Nếu tất toán giữa chừng thì tiền lãi sẽ giảm.' },
      { q: 'mc', ins: 'Nghe: người nói tiết kiệm bằng cách nào?', audio: '저는 생활비를 절약하려고 점심에 도시락을 싸 가요. 그리고 커피는 회사에서 마셔요. 그렇게 아낀 돈은 모두 적금에 넣어요.', ch: ['Mang cơm hộp đi làm và uống cà phê ở công ty', 'Mua đồ trả góp', 'Ăn trưa ở nhà hàng', 'Không mở sổ gửi góp'], a: 0, vi: '도시락을 싸 가요 = mang cơm hộp đi; 커피는 회사에서 마셔요 = uống cà phê ở công ty', pv: 'Để tiết kiệm chi phí sinh hoạt, buổi trưa tôi mang cơm hộp đi. Còn cà phê thì tôi uống ở công ty. Tiền tiết kiệm được như vậy tôi gửi hết vào sổ gửi góp.' },
      { q: 'type', w: 'ija' },
      { q: 'dict', w: 'jeogeum' },
      { s: 'npc', ko: '적금 가입이 다 끝났어요. 1년 후에 목돈을 찾으러 꼭 오세요.', rom: 'jeogeum gaibi da kkeunnasseoyo. illyeon hue mokdoneul chajeureo kkok oseyo.', vi: 'Thủ tục mở sổ gửi góp đã xong. 1 năm sau nhớ đến rút khoản tiền lớn nhé.' },
      { r: [['감사합니다. 1년 동안 열심히 모아 볼게요!', 'gamsahamnida. illyeon dongan yeolsimhi moa bolgeyo!', 'Cảm ơn chị. Tôi sẽ chăm chỉ gom góp trong 1 năm!'], ['네, 할부로 살게요.', 'ne, halburo salgeyo.', 'Vâng, tôi sẽ mua trả góp.', 'Hãy cảm ơn và hứa chăm chỉ để dành'], 'aniyo'], ok: [0], h: 'Cảm ơn và hứa sẽ chăm chỉ để dành' }
    ]
  },

  hallyu: {
    npc: 'guidekang',
    steps: [
      { s: 'npc', ko: '반가워요! 저는 관광 가이드 강준호예요. 오늘은 드라마 촬영지를 같이 둘러볼 거예요.', rom: 'bangawoyo! jeoneun gwangwang gaideu gang junhoyeyo. oneureun deurama chwaryeongjireul gachi dulleobol geoyeyo.', vi: 'Rất vui được gặp bạn! Tôi là hướng dẫn viên du lịch Kang Junho. Hôm nay chúng ta sẽ cùng tham quan nơi quay phim.' },
      { learn: ['kwave', 'ingi'] },
      { q: 'lp', w: 'kwave' },
      { q: 'rp', w: 'ingi' },
      { s: 'npc', w: 's_hallyu' },
      { r: [['맞아요. 베트남에서도 한국 드라마가 정말 인기가 많아요.', 'majayo. beteunameseodo hanguk deuramaga jeongmal ingiga manayo.', 'Đúng vậy. Ở Việt Nam phim Hàn cũng rất được yêu thích.'], ['한류가 추워요.', 'hallyuga chuwoyo.', 'Làn sóng Hàn Quốc lạnh.', 'Hãy kể phim Hàn ở Việt Nam cũng được yêu thích'], 'aniyo'], ok: [0], h: 'Đồng ý và kể ở Việt Nam phim Hàn cũng rất được yêu thích' },
      { learn: ['chwaryeongji', 'juingong'] },
      { q: 'lp', w: 'chwaryeongji' },
      { q: 'rp', w: 'juingong' },
      { s: 'npc', w: 's_juingong' },
      { s: 'npc', ko: '이 섬은 오래전에 방송된 드라마의 촬영지로 유명해졌어요. 그 뒤로 외국 관광객이 많이 찾아와요.', rom: 'i seomeun oraejeone bangsongdoen deuramaui chwaryeongjiro yumyeonghaejyeosseoyo. geu dwiro oeguk gwangwanggaegi mani chajawayo.', vi: 'Hòn đảo này nổi tiếng nhờ là nơi quay một bộ phim phát sóng từ lâu. Từ đó khách du lịch nước ngoài đến rất đông.' },
      { r: [['그래서 외국 사람들이 이렇게 많군요!', 'geuraeseo oeguk saramdeuri ireoke mankunyo!', 'Thảo nào người nước ngoài đông thế!'], ['그래서 섬이 작군요.', 'geuraeseo seomi jakgunyo.', 'Thảo nào đảo nhỏ.', 'Hãy nói thảo nào khách nước ngoài đông'], 'aniyo'], ok: [0], h: 'Nói: thảo nào người nước ngoài đông thế' },
      { learn: ['paen'] },
      { q: 'lp', w: 'paen' },
      { gram: 'g_maryeon' },
      { s: 'npc', w: 's_maryeon' },
      { s: 'npc', ko: '보세요, 겨울인데도 사진을 찍는 사람들이 이렇게 많아요. 왜 그럴까요?', rom: 'boseyo, gyeoulindedo sajineul jjingneun saramdeuri ireoke manayo. wae geureolkkayo?', vi: 'Nhìn kìa, mùa đông mà người chụp ảnh vẫn đông thế này. Sao lại vậy nhỉ?' },
      { r: ['s_maryeon2', ['유명한 촬영지에는 팬들이 모이기 마련해요.', 'yumyeonghan chwaryeongjieneun paendeuri moigi maryeonhaeyo.', '(sai)', 'Đuôi đúng là 마련이에요'], ['유명한 촬영지에는 팬들이 모일 셈이에요.', 'yumyeonghan chwaryeongjieneun paendeuri moil semieyo.', 'Fan định tụ tập ở nơi quay phim.', 'Nói lẽ thường: -기 마련이에요']], ok: [0], h: 'Nói: nơi quay phim nổi tiếng thì đương nhiên fan kéo đến' },
      { learn: ['julgeori', 'myeongjangmyeon'] },
      { q: 'lp', w: 'julgeori' },
      { q: 'rp', w: 'myeongjangmyeon' },
      { s: 'npc', ko: '이 길이 바로 그 명장면을 찍은 곳이에요. 두 사람이 눈 덮인 길을 함께 걸어요.', rom: 'i giri baro geu myeongjangmyeoneul jjigeun gosieyo. du sarami nun deopin gireul hamkke georeoyo.', vi: 'Con đường này chính là nơi quay cảnh phim nổi tiếng ấy. Hai người cùng đi trên con đường phủ tuyết.' },
      { learn: ['gamdong', 'yeoun'] },
      { q: 'lp', w: 'gamdong' },
      { q: 'rp', w: 'yeoun' },
      { gram: 'g_deorado' },
      { s: 'npc', w: 's_deorado' },
      { s: 'npc', ko: '요즘 저는 새로 시작한 드라마를 보는데, 다음 주가 마지막 회라서 벌써 아쉬워요.', rom: 'yojeum jeoneun saero sijakan deuramareul boneunde, daeum juga majimak hoeraseo beolsseo aswiwoyo.', vi: 'Dạo này tôi đang xem một bộ phim mới, tuần sau là tập cuối nên đã thấy tiếc rồi.' },
      { r: ['s_deorado2', ['드라마가 끝나더라도 여운은 오래 남았어요.', 'deuramaga kkeunnadeorado yeouneun orae namasseoyo.', 'Dù phim kết thúc thì dư âm đã còn lâu.', 'Đoán chuyện về sau: 남을 거예요'], ['드라마가 끝난더라도 여운은 오래 남을 거예요.', 'deuramaga kkeunnandeorado yeouneun orae nameul geoyeyo.', '(sai)', 'Gắn thẳng vào gốc: 끝나더라도']], ok: [0], h: 'An ủi: dù phim có kết thúc thì dư âm vẫn sẽ còn lâu' },
      { q: 'build', w: 's_maryeon', tiles: ['좋은', '드라마는', '오래', '기억에', '남기', '마련이에요.'], extra: ['남을'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[남이섬 드라마 촬영지 투어]\n· 출발: 매일 오전 10시, 오후 1시\n· 소요 시간: 약 2시간\n· 투어 후 명장면 포토존에서 사진을 찍어 드립니다.\n· 외국어 안내: 영어, 중국어, 베트남어', ch: ['Có hướng dẫn bằng tiếng Việt', 'Tour khởi hành lúc 3 giờ chiều', 'Tour kéo dài khoảng 5 tiếng', 'Khách phải tự chụp ảnh'], a: 0, vi: '외국어 안내: 영어, 중국어, 베트남어 = hướng dẫn bằng tiếng Anh, tiếng Trung, tiếng Việt', pv: '[Tour nơi quay phim trên đảo Nami] Khởi hành: hằng ngày 10 giờ sáng và 1 giờ chiều. Thời gian: khoảng 2 tiếng. Sau tour sẽ chụp ảnh cho bạn ở góc chụp ảnh cảnh phim nổi tiếng. Hướng dẫn bằng ngoại ngữ: tiếng Anh, tiếng Trung, tiếng Việt.' },
      { q: 'mc', ins: 'Nghe: vì sao người nói bắt đầu học tiếng Hàn?', audio: '저는 고등학교 때 한국 드라마를 보고 한국어 공부를 시작했어요. 주인공들이 하는 말을 자막 없이 알아듣고 싶었거든요. 지금은 드라마를 자막 없이 볼 수 있어요.', ch: ['Muốn hiểu lời nhân vật chính mà không cần phụ đề', 'Muốn làm diễn viên', 'Vì bố mẹ bảo', 'Muốn đi du lịch đảo Nami'], a: 0, vi: '자막 없이 알아듣고 싶었거든요 = vì muốn nghe hiểu mà không cần phụ đề', pv: 'Hồi cấp ba tôi xem phim Hàn rồi bắt đầu học tiếng Hàn. Vì tôi muốn nghe hiểu lời các nhân vật chính nói mà không cần phụ đề. Giờ tôi xem phim không cần phụ đề được rồi.' },
      { q: 'type', w: 'paen' },
      { q: 'dict', w: 'julgeori' },
      { s: 'npc', ko: '오늘 투어는 여기까지예요. 저기 선착장에서 배를 타면 섬 안쪽도 구경할 수 있어요.', rom: 'oneul tueoneun yeogikkajiyeyo. jeogi seonchakjangeseo baereul tamyeon seom anjjokdo gugyeonghal su isseoyo.', vi: 'Tour hôm nay đến đây thôi. Lên đò ở bến đằng kia thì có thể ngắm cả phía trong đảo.' },
      { r: [['오늘 정말 즐거웠어요. 드라마를 다시 보고 싶어졌어요!', 'oneul jeongmal jeulgeowosseoyo. deuramareul dasi bogo sipeojyeosseoyo!', 'Hôm nay vui thật. Tôi lại muốn xem lại bộ phim rồi!'], ['네, 배가 맛있어요.', 'ne, baega masisseoyo.', 'Vâng, đò ngon.', 'Hãy cảm ơn anh hướng dẫn viên'], 'aniyo'], ok: [0], h: 'Cảm ơn và nói hôm nay rất vui' }
    ]
  },

  drivinglic: {
    npc: 'driveback',
    steps: [
      { s: 'npc', ko: '안녕하세요. 운전 강사 백경수입니다. 오늘 처음 연습하러 왔죠?', rom: 'annyeonghaseyo. unjeon gangsa baek gyeongsuimnida. oneul cheoeum yeonseupareo watjyo?', vi: 'Xin chào. Tôi là thầy dạy lái xe Baek Gyeongsu. Hôm nay bạn đến tập lần đầu phải không?' },
      { learn: ['myeonheo'] },
      { q: 'lp', w: 'myeonheo' },
      { r: ['s_myeonheo', ['운전면허가 따려고 요즘 매일 운전 연습을 하고 있어요.', 'unjeonmyeonheoga ttaryeogo yojeum maeil unjeon yeonseubeul hago isseoyo.', '(sai)', '따다 cần tân ngữ: 운전면허를 따다'], 'aniyo'], ok: [0], h: 'Nói: dạo này bạn tập lái mỗi ngày để lấy bằng lái' },
      { gram: 'g_dasipi' },
      { s: 'npc', w: 's_dasipi' },
      { s: 'npc', ko: '필기시험, 기능 시험, 그리고 도로 주행 시험이에요. 필기시험은 벌써 합격했다고 들었어요.', rom: 'pilgisiheom, gineung siheom, geurigo doro juhaeng siheomieyo. pilgisiheomeun beolsseo hapgyeokaetdago deureosseoyo.', vi: 'Đó là thi lý thuyết, thi sa hình và thi lái trên đường. Tôi nghe nói bạn đã đỗ lý thuyết rồi.' },
      { learn: ['chaseon', 'kkieodeulda'] },
      { q: 'lp', w: 'chaseon' },
      { q: 'rp', w: 'kkieodeulda' },
      { s: 'npc', w: 's_dasipi2' },
      { s: 'npc', w: 's_kkieo' },
      { r: [['네, 차선을 바꿀 때는 꼭 깜빡이를 켤게요.', 'ne, chaseoneul bakkul ttaeneun kkok kkamppagireul kyeolgeyo.', 'Vâng, khi chuyển làn em nhất định sẽ bật xi-nhan.'], ['네, 갑자기 끼어들게요.', 'ne, gapjagi kkieodeulgeyo.', 'Vâng, em sẽ bất ngờ tạt đầu.', 'Thầy vừa nói tạt đầu là nguy hiểm'], 'aniyo'], ok: [0], h: 'Hứa khi chuyển làn sẽ luôn bật xi-nhan' },
      { learn: ['gwasok', 'sinhowiban'] },
      { q: 'lp', w: 'gwasok' },
      { q: 'rp', w: 'sinhowiban' },
      { learn: ['beolgeum', 'anjeonbelt'] },
      { q: 'lp', w: 'beolgeum' },
      { q: 'rp', w: 'anjeonbelt' },
      { gram: 'g_suga' },
      { s: 'npc', w: 's_suga' },
      { s: 'npc', ko: '출발하기 전에 제일 먼저 해야 할 게 뭐예요? 그리고 그걸 안 하면 어떻게 돼요?', rom: 'chulbalhagi jeone jeil meonjeo haeya hal ge mwoyeyo? geurigo geugeol an hamyeon eotteoke dwaeyo?', vi: 'Trước khi xuất phát việc phải làm đầu tiên là gì? Và nếu không làm thì sẽ thế nào?' },
      { r: ['s_suga2', ['안전벨트를 안 매면 벌금을 낼 수가 없어요.', 'anjeonbelteureul an maemyeon beolgeumeul nael suga eopseoyo.', 'Không thắt dây an toàn thì không thể nộp phạt.', 'Cảnh báo việc có thể xảy ra: 내는 수가 있어요'], ['안전벨트를 안 매면 벌금을 낸 수가 있어요.', 'anjeonbelteureul an maemyeon beolgeumeul naen suga isseoyo.', '(sai)', 'Gắn vào gốc động từ: 내는 수가 있어요']], ok: [0], h: 'Nói: không thắt dây an toàn thì có khi bị phạt tiền' },
      { learn: ['joreum'] },
      { q: 'lp', w: 'joreum' },
      { s: 'npc', ko: '신호 위반, 과속, 졸음운전은 모두 큰 사고로 이어질 수 있어요. 졸리면 꼭 쉬었다 가세요.', rom: 'sinho wiban, gwasok, joreumunjeoneun modu keun sagoro ieojil su isseoyo. jollimyeon kkok swieotda gaseyo.', vi: 'Vượt đèn đỏ, chạy quá tốc độ và lái xe khi buồn ngủ đều có thể dẫn đến tai nạn lớn. Buồn ngủ thì nhớ nghỉ một lát rồi hãy đi.' },
      { r: [['네, 안전 운전을 꼭 할게요.', 'ne, anjeon unjeoneul kkok halgeyo.', 'Vâng, em nhất định sẽ lái xe an toàn.'], ['네, 졸리면 더 빨리 달릴게요.', 'ne, jollimyeon deo ppalli dallilgeyo.', 'Vâng, buồn ngủ thì em sẽ chạy nhanh hơn.', 'Hãy hứa lái xe an toàn'], 'aniyo'], ok: [0], h: 'Hứa sẽ lái xe an toàn' },
      { learn: ['jucha'] },
      { q: 'lp', w: 'jucha' },
      { s: 'npc', ko: '마지막으로 주차 연습을 해 볼게요. 뒤를 잘 보면서 천천히 들어가세요.', rom: 'majimageuro jucha yeonseubeul hae bolgeyo. dwireul jal bomyeonseo cheoncheonhi deureogaseyo.', vi: 'Cuối cùng mình tập đỗ xe nhé. Vừa nhìn kỹ phía sau vừa từ từ cho xe vào.' },
      { r: [['주차가 제일 어렵네요. 한 번만 더 해 볼게요.', 'juchaga jeil eoryeomneyo. han beonman deo hae bolgeyo.', 'Đỗ xe là khó nhất ạ. Em thử thêm một lần nữa.'], ['주차가 제일 맛있네요.', 'juchaga jeil masinneyo.', 'Đỗ xe là ngon nhất.', 'Hãy nói đỗ xe khó và xin tập thêm'], 'aniyo'], ok: [0], h: 'Nói đỗ xe khó nhất và xin thử thêm một lần' },
      { q: 'build', w: 's_suga', tiles: ['과속하면', '큰', '사고가', '나는', '수가', '있어요.'], extra: ['날'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[겨울철 안전 운전 안내]\n· 눈이 오면 평소보다 속도를 반으로 줄이세요.\n· 앞차와의 거리를 두 배로 두세요.\n· 출발 전에 타이어 상태를 확인하세요.\n· 졸음운전을 막기 위해 두 시간마다 쉬세요.', ch: ['Tuyết rơi thì giảm tốc độ còn một nửa', 'Tuyết rơi thì chạy nhanh hơn bình thường', 'Cứ bốn tiếng nghỉ một lần', 'Không cần kiểm tra lốp xe'], a: 0, vi: '속도를 반으로 줄이세요 = giảm tốc độ còn một nửa; 두 시간마다 쉬세요 = cứ hai tiếng nghỉ một lần', pv: '[Hướng dẫn lái xe an toàn mùa đông] Tuyết rơi thì giảm tốc độ còn một nửa so với bình thường. Giữ khoảng cách với xe trước gấp đôi. Trước khi xuất phát hãy kiểm tra lốp xe. Để tránh lái xe khi buồn ngủ, cứ hai tiếng nghỉ một lần.' },
      { q: 'mc', ins: 'Nghe: vì sao người nói phải nộp phạt?', audio: '어제 학원에 늦을까 봐 급하게 운전하다가 신호 위반을 했어요. 결국 벌금을 6만 원이나 냈어요. 이제부터는 조금 늦더라도 천천히 갈 거예요.', ch: ['Vì vượt đèn đỏ', 'Vì không thắt dây an toàn', 'Vì đỗ xe sai chỗ', 'Vì lái xe khi buồn ngủ'], a: 0, vi: '신호 위반을 했어요 = đã vượt đèn đỏ; 벌금을 6만 원이나 냈어요 = nộp phạt tận 60.000 won', pv: 'Hôm qua sợ muộn giờ học nên tôi lái vội rồi vượt đèn đỏ. Rốt cuộc phải nộp phạt tận 60.000 won. Từ giờ dù có muộn một chút tôi cũng sẽ đi chậm thôi.' },
      { q: 'type', w: 'chaseon' },
      { q: 'dict', w: 'beolgeum' },
      { s: 'npc', ko: '오늘 연습 잘했어요. 이 정도면 다음 주 도로 주행 시험도 문제없을 거예요.', rom: 'oneul yeonseup jalhaesseoyo. i jeongdomyeon daeum ju doro juhaeng siheomdo munjeeopseul geoyeyo.', vi: 'Hôm nay tập tốt lắm. Thế này thì tuần sau thi lái trên đường chắc cũng không vấn đề gì.' },
      { r: [['감사합니다, 선생님. 꼭 한 번에 합격할게요!', 'gamsahamnida, seonsaengnim. kkok han beone hapgyeokalgeyo!', 'Em cảm ơn thầy. Em nhất định sẽ đỗ ngay lần đầu!'], ['네, 과속할게요.', 'ne, gwasokalgeyo.', 'Vâng, em sẽ chạy quá tốc độ.', 'Hãy cảm ơn thầy và hứa thi đỗ'], 'aniyo'], ok: [0], h: 'Cảm ơn thầy và hứa sẽ đỗ ngay lần đầu' }
    ]
  },

  farewell: {
    npc: 'teacherim',
    steps: [
      { s: 'npc', ko: '졸업 축하해요! 오늘 정말 멋있네요. 시간이 이렇게 빨리 지나갈 줄 몰랐어요.', rom: 'joreop chukahaeyo! oneul jeongmal meosinneyo. sigani ireoke ppalli jinagal jul mollasseoyo.', vi: 'Chúc mừng em tốt nghiệp! Hôm nay em trông thật bảnh. Cô không ngờ thời gian trôi nhanh như thế.' },
      { learn: ['joreopsik', 'kkotdabal'] },
      { q: 'lp', w: 'joreopsik' },
      { q: 'rp', w: 'kkotdabal' },
      { s: 'npc', w: 's_joreop' },
      { s: 'npc', ko: '이건 선생님이 준비한 꽃다발이에요. 그동안 정말 수고 많았어요.', rom: 'igeon seonsaengnimi junbihan kkotdabarieyo. geudongan jeongmal sugo manasseoyo.', vi: 'Đây là bó hoa cô chuẩn bị cho em. Thời gian qua em vất vả nhiều rồi.' },
      { r: [['감사합니다, 선생님. 정말 예뻐요!', 'gamsahamnida, seonsaengnim. jeongmal yeppeoyo!', 'Em cảm ơn cô. Đẹp quá ạ!'], ['꽃다발이 시끄러워요.', 'kkotdabari sikkeureowoyo.', 'Bó hoa ồn ào.', 'Hãy cảm ơn cô vì bó hoa'], 'aniyo'], ok: [0], h: 'Cảm ơn cô vì bó hoa' },
      { learn: ['chueok', 'aswipda'] },
      { q: 'lp', w: 'chueok' },
      { q: 'rp', w: 'aswipda' },
      { s: 'npc', w: 's_chueok' },
      { gram: 'g_deoramyeon' },
      { s: 'npc', ko: '한국어를 배우면서 아쉬운 점은 없었어요?', rom: 'hangugeoreul baeumyeonseo aswiun jeomeun eopseosseoyo?', vi: 'Trong lúc học tiếng Hàn em có điều gì tiếc nuối không?' },
      { r: ['s_deoramyeon', ['한국어를 좀 더 일찍 배웠더라도 좋았을 텐데요.', 'hangugeoreul jom deo iljjik baewotdeorado joasseul tendeyo.', 'Dù học sớm hơn thì cũng tốt.', 'Tiếc nuối, giả định ngược quá khứ: 배웠더라면'], ['한국어를 좀 더 일찍 배우더라면 좋았을 텐데요.', 'hangugeoreul jom deo iljjik baeudeoramyeon joasseul tendeyo.', '(sai)', 'Gắn vào thì quá khứ: 배웠더라면']], ok: [0], h: 'Nói: giá mà bạn học tiếng Hàn sớm hơn một chút thì tốt biết mấy' },
      { learn: ['eunhye', 'geuripda'] },
      { q: 'lp', w: 'eunhye' },
      { q: 'rp', w: 'geuripda' },
      { r: [['선생님의 은혜를 잊지 않을게요. 많이 그리울 거예요.', 'seonsaengnimui eunhyereul itji aneulgeyo. mani geuriul geoyeyo.', 'Em sẽ không quên công ơn của cô. Em sẽ nhớ cô nhiều lắm.'], ['선생님이 그리워서 기뻐요.', 'seonsaengnimi geuriwoseo gippeoyo.', 'Em nhớ cô nên em vui.', 'Hãy nói không quên công ơn cô và sẽ nhớ cô'], 'aniyo'], ok: [0], h: 'Nói bạn không quên công ơn cô và sẽ nhớ cô lắm' },
      { s: 'npc', ko: '나도 여러분이 많이 그리울 거예요. 하지만 여러분이 열심히 해서 여기까지 온 거예요.', rom: 'nado yeoreobuni mani geuriul geoyeyo. hajiman yeoreobuni yeolsimhi haeseo yeogikkaji on geoyeyo.', vi: 'Cô cũng sẽ nhớ các em lắm. Nhưng chính các em đã chăm chỉ nên mới đi được đến đây.' },
      { learn: ['jakbyeol', 'apnal'] },
      { q: 'lp', w: 'jakbyeol' },
      { q: 'rp', w: 'apnal' },
      { learn: ['gyeolsim'] },
      { q: 'lp', w: 'gyeolsim' },
      { gram: 'g_sem' },
      { s: 'npc', w: 's_sem2' },
      { r: ['s_sem', ['졸업하면 한국 회사에 취직한 셈이에요.', 'joreopamyeon hanguk hoesae chwijikan semieyo.', 'Tốt nghiệp xong coi như đã vào làm công ty.', 'Nói dự định: 취직할 셈이에요'], ['졸업하면 한국 회사에 취직할 셈했어요.', 'joreopamyeon hanguk hoesae chwijikal semhaesseoyo.', '(sai)', 'Đuôi đúng: -(으)ㄹ 셈이에요']], ok: [0], h: 'Nói: tốt nghiệp xong bạn định xin vào làm ở công ty Hàn Quốc' },
      { s: 'npc', ko: '좋은 결심이에요. 앞날이 밝을 거예요. 어디에 있더라도 한국어 공부는 계속하세요.', rom: 'joeun gyeolsimieyo. amnari balgeul geoyeyo. eodie itdeorado hangugeo gongbuneun gyesokaseyo.', vi: 'Quyết tâm tốt đấy. Tương lai của em sẽ tươi sáng. Dù ở đâu thì cũng hãy tiếp tục học tiếng Hàn nhé.' },
      { q: 'build', w: 's_deoramyeon2', tiles: ['선생님을', '만나지', '못했더라면', '여기까지', '오지', '못했을', '거예요.'], extra: ['못했더라도'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[제45회 한국어학당 졸업식 안내]\n· 일시: 2월 20일 오전 11시\n· 장소: 학당 1층 대강당\n· 졸업생은 30분 전까지 와서 학사모를 받으십시오.\n· 졸업식 후 운동장에서 단체 사진을 찍습니다.', ch: ['Sau lễ tốt nghiệp sẽ chụp ảnh tập thể ở sân', 'Lễ bắt đầu lúc 11 giờ tối', 'Lễ tổ chức ở sân trường', 'Không cần đến sớm'], a: 0, vi: '졸업식 후 운동장에서 단체 사진을 찍습니다 = sau lễ chụp ảnh tập thể ở sân; 30분 전까지 = trước 30 phút', pv: '[Thông tin lễ tốt nghiệp khoá 45 của trường tiếng Hàn] Thời gian: 11 giờ sáng ngày 20 tháng 2. Địa điểm: hội trường lớn tầng 1. Học viên tốt nghiệp đến trước 30 phút để nhận mũ tốt nghiệp. Sau lễ sẽ chụp ảnh tập thể ở sân trường.' },
      { q: 'mc', ins: 'Nghe: người nói thấy tiếc điều gì?', audio: '한국에서 보낸 1년이 꿈처럼 지나갔어요. 친구들과 작별 인사를 하니까 눈물이 났어요. 사진을 더 많이 찍었더라면 좋았을 텐데 그게 제일 아쉬워요.', ch: ['Đã không chụp nhiều ảnh hơn', 'Đã không học chăm', 'Đã không nói lời tạm biệt', 'Đã không đi du lịch'], a: 0, vi: '사진을 더 많이 찍었더라면 좋았을 텐데 = giá mà đã chụp nhiều ảnh hơn; 제일 아쉬워요 = tiếc nhất', pv: 'Một năm ở Hàn Quốc trôi qua như một giấc mơ. Nói lời tạm biệt với bạn bè mà tôi rơi nước mắt. Giá mà tôi chụp nhiều ảnh hơn thì tốt biết mấy, đó là điều tôi tiếc nhất.' },
      { q: 'type', w: 'chueok' },
      { q: 'dict', w: 'geuripda' },
      { s: 'npc', ko: '자, 이제 원장님께 마지막으로 인사드리러 가요. 원장님이 마지막 시험을 준비하셨대요.', rom: 'ja, ije wonjangnimkke majimageuro insadeurireo gayo. wonjangnimi majimak siheomeul junbihasyeotdaeyo.', vi: 'Nào, giờ mình đi chào thầy hiệu trưởng lần cuối nhé. Nghe nói thầy đã chuẩn bị bài thi cuối cùng đấy.' },
      { r: [['네, 선생님. 그동안 정말 감사했습니다!', 'ne, seonsaengnim. geudongan jeongmal gamsahaetseumnida!', 'Vâng ạ. Thời gian qua em thật sự cảm ơn cô!'], ['네, 앞날이 추워요.', 'ne, amnari chuwoyo.', 'Vâng, tương lai lạnh.', 'Hãy nói lời cảm ơn cô lần cuối'], 'aniyo'], ok: [0], h: 'Nói lời cảm ơn cô lần cuối' }
    ]
  }
});

Object.assign(GRAMMAR, {
  g_kkeute: {
    r: 'chuncheon', title: '-(으)ㄴ 끝에', mean: 'sau một thời gian dài (cố gắng, đắn đo) … cuối cùng',
    rows: [['오래 고민한 끝에 적금을 들기로 했어요', 'orae gominhan kkeute jeogeumeul deulgiro haesseoyo', 'Đắn đo mãi, cuối cùng tôi quyết định mở sổ gửi góp'], ['꾸준히 저축한 끝에 목돈을 모았어요', 'kkujunhi jeochukan kkeute mokdoneul moasseoyo', 'Chăm chỉ để dành mãi, cuối cùng tôi gom được khoản tiền lớn'], ['여러 번 떨어진 끝에 드디어 합격했어요', 'yeoreo beon tteoreojin kkeute deudieo hapgyeokaesseoyo', 'Trượt mấy lần, cuối cùng tôi cũng đỗ'], ['밤새 이야기한 끝에 화해했어요', 'bamsae iyagihan kkeute hwahaehaesseoyo', 'Nói chuyện suốt đêm, cuối cùng đã làm lành'], ['긴 회의 끝에 계획이 정해졌어요', 'gin hoeui kkeute gyehoegi jeonghaejyeosseoyo', 'Sau cuộc họp dài, kế hoạch đã được chốt']],
    text: 'Nói kết quả có được sau một quá trình dài, vất vả hoặc đắn đo. Động từ dùng định ngữ quá khứ + 끝에: có phụ âm cuối thêm 은 끝에 (찾다 → 찾은 끝에), không có thêm ㄴ 끝에 (고민하다 → 고민한 끝에). Danh từ thì thêm 끝에 luôn (회의 끝에, 고생 끝에). Vế sau là kết quả cuối cùng, hay đi với 드디어, 결국. Không dùng cho việc làm nhanh, dễ dàng.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '여러 번 연습한 (  ) 드디어 면허를 땄어요.', ch: ['끝에', '봤자', '더라도', '다시피'], a: 0, vi: 'Tập nhiều lần rồi mới có kết quả → -(으)ㄴ 끝에', pv: 'Luyện tập nhiều lần, (  ) cuối cùng tôi đã lấy được bằng lái.', chv: ['sau một quá trình dài', 'có … thì cũng (vô ích)', 'dù', 'như đã biết'] },
      { ins: '“Đắn đo mãi, cuối cùng tôi mua trả góp” nói thế nào?', ch: ['오래 고민한 끝에 할부로 샀어요.', '오래 고민하는 끝에 할부로 샀어요.', '오래 고민할 끝에 할부로 샀어요.', '오래 고민한 끝에 할부로 살 거예요.'], a: 0, vi: 'Việc đắn đo đã xong → 고민한 끝에; vế sau là kết quả đã xảy ra', chv: ['Đắn đo mãi, cuối cùng tôi mua trả góp.', 'sai: phải là 고민한', 'sai: phải là 고민한', 'sai: vế sau phải là kết quả đã xảy ra'] }
    ]
  },
  g_bwatja: {
    r: 'chuncheon', title: '-아/어 봤자', mean: 'có … thì cũng (vô ích, chẳng được bao nhiêu)',
    rows: [['할부로 사 봤자 이자까지 내야 해요', 'halburo sa bwatja ijakkaji naeya haeyo', 'Có mua trả góp thì cũng phải trả cả tiền lãi'], ['후회해 봤자 소용없어요', 'huhoehae bwatja soyongeopseoyo', 'Có hối hận cũng vô ích'], ['지금 가 봤자 은행은 문을 닫았을 거예요', 'jigeum ga bwatja eunhaengeun muneul dadasseul geoyeyo', 'Giờ có đi thì ngân hàng cũng đóng cửa rồi'], ['아무리 말해 봤자 동생은 안 들어요', 'amuri malhae bwatja dongsaengeun an deureoyo', 'Có nói thế nào thì em tôi cũng chẳng nghe'], ['비싸 봤자 만 원쯤일 거예요', 'bissa bwatja man wonjjeumil geoyeyo', 'Có đắt thì cũng chỉ tầm 10.000 won thôi']],
    text: 'Nói rằng dù có làm việc đó thì kết quả cũng không như mong muốn, vô ích hoặc chẳng đáng kể. Gắn vào gốc giống -아/어요: 가다 → 가 봤자, 하다 → 해 봤자, 먹다 → 먹어 봤자. Vế sau hay là 소용없다 (vô ích), 마찬가지다 (cũng vậy) hoặc lời đoán -(으)ㄹ 거예요. Vế sau không dùng câu mệnh lệnh hay rủ rê. Đi với tính từ thì nghĩa là "có … lắm thì cũng chỉ": 비싸 봤자 = có đắt mấy thì cũng chỉ.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '지금 (  ) 버스는 벌써 떠났을 거예요.', ch: ['뛰어가 봤자', '뛰어간 끝에', '뛰어가다시피', '뛰어가는 수가 있어서'], a: 0, vi: 'Giờ có chạy thì xe cũng đi mất rồi → -아/어 봤자', pv: 'Bây giờ (  ) thì xe buýt chắc cũng đã đi mất rồi.', chv: ['có chạy đi thì cũng', 'sau khi chạy mãi', 'gần như chạy', 'vì có khi chạy'] },
      { ins: '“Có nổi giận thì cũng chẳng thay đổi gì” nói thế nào?', ch: ['화를 내 봤자 달라지는 건 없어요.', '화를 내 봤자 달라지세요.', '화를 낸 봤자 달라지는 건 없어요.', '화를 내 봤자 같이 달라집시다.'], a: 0, vi: 'Gốc 내다 → 내 봤자; vế sau không dùng mệnh lệnh, rủ rê', chv: ['Có nổi giận thì cũng chẳng thay đổi gì.', 'sai: vế sau không dùng mệnh lệnh', 'sai: gắn vào gốc 내, không phải 낸', 'sai: vế sau không dùng rủ rê'] }
    ]
  },
  g_maryeon: {
    r: 'chuncheon', title: '-기 마련이다', mean: 'đương nhiên sẽ …, ắt sẽ … (lẽ thường)',
    rows: [['좋은 드라마는 오래 기억에 남기 마련이에요', 'joeun deuramaneun orae gieoge namgi maryeonieyo', 'Phim hay thì ắt đọng lại lâu trong trí nhớ'], ['유명한 촬영지에는 팬들이 모이기 마련이에요', 'yumyeonghan chwaryeongjieneun paendeuri moigi maryeonieyo', 'Nơi quay phim nổi tiếng thì đương nhiên fan kéo đến'], ['처음에는 누구나 실수하기 마련이에요', 'cheoeumeneun nuguna silsuhagi maryeonieyo', 'Lúc đầu ai cũng mắc lỗi là chuyện thường'], ['시간이 지나면 잊어버리기 마련이에요', 'sigani jinamyeon ijeobeorigi maryeonieyo', 'Thời gian trôi qua thì người ta sẽ quên thôi'], ['열심히 하면 좋은 결과가 있기 마련이에요', 'yeolsimhi hamyeon joeun gyeolgwaga itgi maryeonieyo', 'Chăm chỉ thì ắt có kết quả tốt']],
    text: 'Nói một điều là lẽ đương nhiên: ai cũng vậy, lúc nào cũng thế. Gắn -기 마련이다 vào gốc động từ hay tính từ, không cần nhìn phụ âm cuối: 남다 → 남기 마련이다, 실수하다 → 실수하기 마련이다. Hay đi với 누구나 (ai cũng) và -(으)면 (hễ … thì). Dùng cho quy luật chung, không dùng cho một việc riêng chỉ xảy ra một lần. Gần nghĩa: -는 법이다.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '외국어를 배울 때는 누구나 (  ).', ch: ['실수하기 마련이에요', '실수해 봤자예요', '실수한 끝이에요', '실수할 셈이에요'], a: 0, vi: 'Ai cũng vậy, lẽ thường → -기 마련이다', pv: 'Khi học ngoại ngữ thì ai cũng (  ).', chv: ['mắc lỗi là chuyện thường', '(sai)', '(sai)', 'định mắc lỗi'] },
      { ins: '“Hễ có tin đồn là người ta tò mò” nói thế nào?', ch: ['소문이 나면 사람들은 궁금해하기 마련이에요.', '소문이 나면 사람들은 궁금해하기 마련해요.', '소문이 나면 사람들은 궁금해하는 마련이에요.', '소문이 나면 사람들은 궁금해할 마련이에요.'], a: 0, vi: 'Lẽ thường → gốc + -기 마련이에요', chv: ['Hễ có tin đồn là người ta tò mò.', 'sai: phải là 마련이에요', 'sai: phải là -기 마련', 'sai: phải là -기 마련'] }
    ]
  },
  g_deorado: {
    r: 'chuncheon', title: '-더라도', mean: 'dù (có) … thì vẫn …',
    rows: [['줄거리를 알더라도 다시 보면 감동적이에요', 'julgeorireul aldeorado dasi bomyeon gamdongjeogieyo', 'Dù biết cốt truyện thì xem lại vẫn cảm động'], ['드라마가 끝나더라도 여운은 남을 거예요', 'deuramaga kkeunnadeorado yeouneun nameul geoyeyo', 'Dù phim có kết thúc thì dư âm vẫn còn'], ['바쁘더라도 아침은 꼭 드세요', 'bappeudeorado achimeun kkok deuseyo', 'Dù bận thì cũng nhớ ăn sáng nhé'], ['비가 오더라도 행사는 열려요', 'biga odeorado haengsaneun yeollyeoyo', 'Dù trời mưa thì sự kiện vẫn diễn ra'], ['힘들더라도 포기하지 마세요', 'himdeuldeorado pogihaji maseyo', 'Dù vất vả cũng đừng bỏ cuộc']],
    text: 'Giả định một tình huống (có thể xảy ra hoặc không), nhưng vế sau vẫn không đổi. Gắn -더라도 vào gốc, không cần nhìn phụ âm cuối: 알다 → 알더라도, 바쁘다 → 바쁘더라도. Danh từ: 이더라도 (학생이더라도). Nghĩa mạnh hơn -아/어도. Vế sau dùng được câu mệnh lệnh, khuyên bảo: 힘들더라도 포기하지 마세요. Hay đi với 아무리 (dù … đến mấy).',
    drill: [
      { ins: 'Chọn từ đúng', ko: '아무리 (  ) 약속은 꼭 지켜야 해요.', ch: ['바쁘더라도', '바쁜 끝에', '바쁘다시피', '바쁠 셈이라'], a: 0, vi: 'Dù bận đến mấy → 아무리 + -더라도', pv: '(  ) đến mấy thì cũng phải giữ lời hứa.', chv: ['dù bận', 'sau khi bận mãi', 'như đã biết là bận', 'vì định bận'] },
      { ins: '“Dù trời lạnh thì tôi vẫn sẽ đi đảo Nami” nói thế nào?', ch: ['날씨가 춥더라도 남이섬에 갈 거예요.', '날씨가 추운더라도 남이섬에 갈 거예요.', '날씨가 춥더라도 남이섬에 안 갈 거예요.', '날씨가 춥기 마련이라서 남이섬에 갈 거예요.'], a: 0, vi: 'Gốc 춥다 + 더라도 → 춥더라도', chv: ['Dù trời lạnh thì tôi vẫn sẽ đi đảo Nami.', 'sai: gắn thẳng vào gốc 춥', 'Dù trời lạnh tôi cũng sẽ không đi: sai nghĩa', 'Vì trời lạnh là lẽ thường nên tôi sẽ đi: sai nghĩa'] }
    ]
  },
  g_dasipi: {
    r: 'chuncheon', title: '-다시피', mean: 'như (bạn) đã biết, đã thấy …; gần như …',
    rows: [['아시다시피 시험은 세 가지로 나뉘어요', 'asidasipi siheomeun se gajiro nanwieoyo', 'Như các bạn đã biết, kỳ thi chia làm ba phần'], ['보시다시피 이 차선은 버스 전용이에요', 'bosidasipi i chaseoneun beoseu jeonyongieyo', 'Như các bạn thấy, làn này dành riêng cho xe buýt'], ['들으셨다시피 내일 수업은 없어요', 'deureusyeotdasipi naeil sueobeun eopseoyo', 'Như các bạn đã nghe, mai không có tiết học'], ['너도 알다시피 나는 운전을 못해', 'neodo aldasipi naneun unjeoneul motae', 'Như cậu biết đấy, tớ không biết lái xe'], ['시험 때문에 도서관에서 살다시피 했어요', 'siheom ttaemune doseogwaneseo saldasipi haesseoyo', 'Vì kỳ thi mà tôi gần như sống luôn ở thư viện']],
    text: 'Nghĩa 1: "như … đã biết, đã thấy", nhắc người nghe điều họ cũng biết. Chỉ đi với động từ nhận biết: 알다, 보다, 듣다, 느끼다. Nói lịch sự: 아시다시피, 보시다시피, 들으셨다시피. Nghĩa 2: -다시피 하다 = "gần như, coi như": 살다시피 했어요 = gần như sống luôn ở đó; 굶다시피 했어요 = gần như nhịn đói. Gắn vào gốc, không cần nhìn phụ âm cuối.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '(  ) 오늘은 눈이 많이 와서 도로 주행 연습은 쉬어요.', ch: ['보시다시피', '보신 끝에', '봐 봤자', '보기 마련이라'], a: 0, vi: 'Như các bạn thấy đấy (tuyết rơi nhiều) → 보시다시피', pv: '(  ), hôm nay tuyết rơi nhiều nên nghỉ tập lái trên đường.', chv: ['như các bạn thấy đấy', 'sau khi xem mãi', 'có xem thì cũng', 'vì xem là lẽ thường'] },
      { ins: '“Mùa thi tôi gần như sống luôn ở thư viện” nói thế nào?', ch: ['시험 기간에는 도서관에서 살다시피 했어요.', '시험 기간에는 도서관에서 산다시피 했어요.', '시험 기간에는 도서관에서 살다시피 하세요.', '시험 기간에는 도서관에서 살아 봤자 했어요.'], a: 0, vi: 'Gần như … → -다시피 하다 (살다시피 했어요)', chv: ['Mùa thi tôi gần như sống luôn ở thư viện.', 'sai: gắn thẳng vào gốc 살', 'sai nghĩa: đây là lời khuyên', 'sai'] }
    ]
  },
  g_suga: {
    r: 'chuncheon', title: '-는 수가 있다', mean: 'có khi …, có thể (xảy ra điều không hay)',
    rows: [['과속하면 큰 사고가 나는 수가 있어요', 'gwasokamyeon keun sagoga naneun suga isseoyo', 'Chạy quá tốc độ thì có khi xảy ra tai nạn lớn'], ['안전벨트를 안 매면 벌금을 내는 수가 있어요', 'anjeonbelteureul an maemyeon beolgeumeul naeneun suga isseoyo', 'Không thắt dây an toàn thì có khi bị phạt'], ['급하게 먹으면 체하는 수가 있어요', 'geupage meogeumyeon chehaneun suga isseoyo', 'Ăn vội thì có khi bị đầy bụng'], ['방심하면 시험에 떨어지는 수가 있어요', 'bangsimhamyeon siheome tteoreojineun suga isseoyo', 'Chủ quan thì có khi thi trượt'], ['길이 미끄러우면 넘어지는 수가 있어요', 'giri mikkeureoumyeon neomeojineun suga isseoyo', 'Đường trơn thì có khi bị ngã']],
    text: 'Cảnh báo rằng một việc (thường là không hay) có thể xảy ra. Gắn -는 수가 있다 vào gốc động từ: 나다 → 나는 수가 있다, 떨어지다 → 떨어지는 수가 있다. Hay đi với -(으)면 ở vế trước: "nếu … thì có khi …". Khác -(으)ㄹ 수 있다 (có thể, có khả năng làm): 운전할 수 있어요 = tôi lái được xe; 사고가 나는 수가 있어요 = có khi gặp tai nạn.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '눈길에서 브레이크를 세게 밟으면 차가 (  ).', ch: ['미끄러지는 수가 있어요', '미끄러져 봤자예요', '미끄러지다시피 해요', '미끄러진 끝이에요'], a: 0, vi: 'Cảnh báo việc có thể xảy ra → -는 수가 있어요', pv: 'Trên đường tuyết mà đạp phanh mạnh thì xe (  ).', chv: ['có khi bị trượt', '(sai)', 'gần như trượt', '(sai)'] },
      { ins: '“Không xem bản đồ thì có khi bị lạc đường” nói thế nào?', ch: ['지도를 안 보면 길을 잃는 수가 있어요.', '지도를 안 보면 길을 잃은 수가 있어요.', '지도를 안 보면 길을 잃는 수가 없어요.', '지도를 봐 봤자 길을 잃는 수가 있어요.'], a: 0, vi: 'Động từ 잃다 → 잃는 수가 있어요', chv: ['Không xem bản đồ thì có khi bị lạc đường.', 'sai: phải là 잃는', 'Không có chuyện lạc đường: sai nghĩa', 'Có xem bản đồ thì cũng có khi lạc: sai nghĩa'] }
    ]
  },
  g_deoramyeon: {
    r: 'chuncheon', title: '-았/었더라면', mean: 'giá mà (đã) …, nếu lúc đó (đã) … (tiếc nuối)',
    rows: [['한국어를 일찍 배웠더라면 좋았을 텐데요', 'hangugeoreul iljjik baewotdeoramyeon joasseul tendeyo', 'Giá mà học tiếng Hàn sớm thì tốt biết mấy'], ['선생님을 못 만났더라면 여기까지 못 왔을 거예요', 'seonsaengnimeul mot mannatdeoramyeon yeogikkaji mot wasseul geoyeyo', 'Nếu không gặp cô thì em đã không tới được đây'], ['조금만 일찍 출발했더라면 기차를 탔을 거예요', 'jogeumman iljjik chulbalhaetdeoramyeon gichareul tasseul geoyeyo', 'Nếu xuất phát sớm một chút thì đã kịp tàu'], ['우산을 가져왔더라면 비를 안 맞았을 텐데', 'usaneul gajyeowatdeoramyeon bireul an majasseul tende', 'Giá mà mang ô thì đã không bị ướt mưa'], ['그때 열심히 저축했더라면 지금 편했을 거예요', 'geuttae yeolsimhi jeochukaetdeoramyeon jigeum pyeonhaesseul geoyeyo', 'Nếu hồi đó chăm để dành thì giờ đã thảnh thơi']],
    text: 'Giả định ngược với việc đã xảy ra trong quá khứ, để tiếc nuối hoặc nói mình may mắn. Gắn vào thì quá khứ: 배웠다 → 배웠더라면, 만났다 → 만났더라면. Vế sau thường là -았/었을 거예요 (thì đã …) hoặc -았/었을 텐데요 (thì tốt biết mấy, tiếc thật). Gần nghĩa -았/었으면, nhưng chỉ dùng cho chuyện quá khứ không có thật.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '어제 일찍 (  ) 오늘 이렇게 피곤하지 않았을 거예요.', ch: ['잤더라면', '자더라도', '자 봤자', '잘 셈이면'], a: 0, vi: 'Giả định ngược quá khứ (hôm qua đã không ngủ sớm) → -았/었더라면', pv: 'Nếu hôm qua (  ) sớm thì hôm nay đã không mệt thế này.', chv: ['đã ngủ', 'dù ngủ', 'có ngủ thì cũng', 'nếu định ngủ'] },
      { ins: '“Giá mà tôi ghi sổ thu chi từ trước thì tốt biết mấy” nói thế nào?', ch: ['미리 가계부를 썼더라면 좋았을 텐데요.', '미리 가계부를 쓰더라면 좋았을 텐데요.', '미리 가계부를 썼더라면 좋을 거예요.', '미리 가계부를 썼더라도 좋았을 텐데요.'], a: 0, vi: 'Tiếc việc đã không làm → 썼더라면 … 좋았을 텐데요', chv: ['Giá mà tôi ghi sổ thu chi từ trước thì tốt biết mấy.', 'sai: phải gắn vào quá khứ 썼', 'sai: vế sau phải là 좋았을', 'Dù đã ghi sổ: sai nghĩa'] }
    ]
  },
  g_sem: {
    r: 'chuncheon', title: '-(으)ㄹ 셈이다', mean: 'định …; (-(으)ㄴ 셈이다) coi như là …',
    rows: [['졸업하면 한국 회사에 취직할 셈이에요', 'joreopamyeon hanguk hoesae chwijikal semieyo', 'Tốt nghiệp xong tôi định xin vào công ty Hàn'], ['앞으로 어떻게 할 셈이에요?', 'apeuro eotteoke hal semieyo?', 'Sắp tới bạn định làm thế nào?'], ['이번 방학에는 고향에 갈 셈이에요', 'ibeon banghageneun gohyange gal semieyo', 'Kỳ nghỉ này tôi định về quê'], ['숙제는 거의 다 한 셈이에요', 'sukjeneun geoui da han semieyo', 'Bài tập coi như làm gần xong rồi'], ['3년을 살았으니까 여기가 고향인 셈이에요', 'samnyeoneul sarasseunikka yeogiga gohyangin semieyo', 'Sống 3 năm rồi nên nơi này coi như quê nhà']],
    text: 'Nghĩa 1: -(으)ㄹ 셈이다 = định, có ý định làm (giống -(으)ㄹ 생각이다): 갈 셈이에요 = định đi. Hay dùng để hỏi kế hoạch: 어떻게 할 셈이에요? Có phụ âm cuối thêm 을 셈 (먹을 셈), không có thêm ㄹ 셈 (갈 셈). Nghĩa 2: -(으)ㄴ 셈이다 (với danh từ là 인 셈) = "coi như là, xem như là": 다 한 셈이에요 = coi như xong; 고향인 셈이에요 = coi như quê nhà.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '가: 방학에 뭐 할 거예요?\n나: 운전면허를 (  ).', ch: ['딸 셈이에요', '딴 셈이에요', '따 봤자예요', '따더라도요'], a: 0, vi: 'Nói dự định → -(으)ㄹ 셈이에요 (딸 셈이에요). 딴 셈이에요 = coi như đã lấy được bằng', pv: 'A: Kỳ nghỉ bạn sẽ làm gì?  B: Tôi (  ) bằng lái xe.', chv: ['định lấy', 'coi như đã lấy', 'có lấy thì cũng', 'dù lấy'] },
      { ins: '“Chỉ còn một câu nên coi như xong rồi” nói thế nào?', ch: ['한 문제만 남았으니까 다 끝난 셈이에요.', '한 문제만 남았으니까 다 끝날 셈이에요.', '한 문제만 남았으니까 다 끝난 셈하세요.', '한 문제만 남았더라도 다 끝난 셈이에요.'], a: 0, vi: 'Coi như là → -(으)ㄴ 셈이다 (끝난 셈이에요)', chv: ['Chỉ còn một câu nên coi như xong rồi.', 'sai: 끝날 셈 = định kết thúc', 'sai', 'Dù chỉ còn một câu: sai nghĩa'] }
    ]
  }
});

TESTS.chuncheon = [
  { sec: 'nghe', audio: '적금은 언제 들었어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['오래 고민한 끝에 지난달에 들었어요.', '적금은 은행에 있어요.', '이자가 높아요.', '두 개예요.'], a: 0, vi: 'Hỏi khi nào mở sổ gửi góp → kể thời điểm: -(으)ㄴ 끝에 지난달에.', pv: 'Bạn mở sổ gửi góp khi nào?', chv: ['Đắn đo mãi, tháng trước tôi mới mở.', 'Sổ gửi góp ở ngân hàng.', 'Lãi cao.', 'Hai sổ.'] },
  { sec: 'nghe', audio: '그 드라마를 또 봐요? 줄거리 다 알잖아요.', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['줄거리를 알더라도 볼 때마다 감동적이에요.', '드라마가 길어요.', '주인공이 키가 커요.', '어제 끝났어요.'], a: 0, vi: 'Bị hỏi sao xem lại → dù biết vẫn cảm động: -더라도.', pv: 'Bạn lại xem phim đó à? Biết hết cốt truyện rồi còn gì.', chv: ['Dù biết cốt truyện thì lần nào xem cũng cảm động.', 'Phim dài.', 'Nhân vật chính cao.', 'Hôm qua kết thúc rồi.'] },
  { sec: 'nghe', audio: '운전할 때 제일 조심해야 할 게 뭐예요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['과속하면 사고가 나는 수가 있으니까 속도를 지켜야 해요.', '운전면허가 있어요.', '차가 새것이에요.', '주차장이 넓어요.'], a: 0, vi: 'Hỏi điều cần cẩn thận → cảnh báo: -는 수가 있으니까.', pv: 'Khi lái xe điều cần cẩn thận nhất là gì?', chv: ['Chạy quá tốc độ có khi gặp tai nạn nên phải giữ đúng tốc độ.', 'Tôi có bằng lái.', 'Xe còn mới.', 'Bãi đỗ xe rộng.'] },
  { sec: 'nghe', audio: '졸업하고 나서 뭐 할 거예요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['한국 회사에 취직할 셈이에요.', '졸업식은 오늘이에요.', '꽃다발을 받았어요.', '선생님이 좋아요.'], a: 0, vi: 'Hỏi kế hoạch sau tốt nghiệp → -(으)ㄹ 셈이에요.', pv: 'Tốt nghiệp xong bạn sẽ làm gì?', chv: ['Tôi định xin vào làm ở công ty Hàn Quốc.', 'Lễ tốt nghiệp là hôm nay.', 'Tôi đã nhận bó hoa.', 'Tôi quý cô giáo.'] },
  { sec: 'nghe', audio: '남이섬으로 가는 배를 기다리시는 승객 여러분께 안내 말씀 드립니다. 오늘은 강에 안개가 많이 끼어서 배가 30분 늦게 출발합니다. 기다리시는 동안 선착장 옆 매점에서 따뜻한 차를 무료로 드립니다.', ins: 'Thông báo nói gì?', ch: ['Vì sương mù nên đò xuất phát muộn 30 phút', 'Hôm nay đò không chạy', 'Trà ở quầy phải trả tiền', 'Đò xuất phát sớm 30 phút'], a: 0, vi: '안개가 많이 끼어서 = vì sương mù dày; 30분 늦게 출발합니다 = xuất phát muộn 30 phút; 무료로 드립니다 = tặng miễn phí', pv: 'Xin thông báo tới quý khách đang chờ đò đi đảo Nami. Hôm nay trên sông sương mù dày nên đò sẽ xuất phát muộn 30 phút. Trong lúc chờ, quầy hàng cạnh bến đò mời quý khách trà nóng miễn phí.' },
  { sec: 'nghe', audio: '저는 대학생 때 돈을 모으지 않고 다 써 버렸어요. 그때 조금씩이라도 저축했더라면 지금 여행 갈 돈이 있었을 거예요. 그래서 요즘은 매달 가계부를 쓰고 적금도 들었어요.', ins: 'Người nói dạo này làm gì?', ch: ['Ghi sổ thu chi hằng tháng và mở sổ gửi góp', 'Tiêu hết tiền', 'Đi du lịch nhiều', 'Vay tiền ngân hàng'], a: 0, vi: '요즘은 매달 가계부를 쓰고 적금도 들었어요 = dạo này mỗi tháng ghi sổ thu chi và còn mở sổ gửi góp; 저축했더라면 = giá mà đã để dành', pv: 'Hồi sinh viên tôi không gom góp mà tiêu hết sạch tiền. Giá mà hồi đó để dành dù chỉ một ít thì giờ đã có tiền đi du lịch. Vì vậy dạo này tháng nào tôi cũng ghi sổ thu chi và còn mở sổ gửi góp nữa.' },
  { sec: 'đọc', ko: '[운전면허 시험 안내]\n· 필기시험: 평일 오전 9시, 오후 2시\n· 기능 시험: 필기시험에 합격한 사람만 볼 수 있습니다.\n· 도로 주행 시험: 연습 면허를 받은 후 1년 안에 보아야 합니다.\n· 신분증을 꼭 가져오십시오.', ins: 'Câu nào đúng?', ch: ['Phải đỗ thi lý thuyết mới được thi sa hình', 'Thi lý thuyết chỉ có vào cuối tuần', 'Không cần mang giấy tờ tùy thân', 'Thi lái trên đường lúc nào cũng được'], a: 0, vi: '필기시험에 합격한 사람만 볼 수 있습니다 = chỉ người đã đỗ thi lý thuyết mới được thi', pv: '[Thông tin thi bằng lái xe] Thi lý thuyết: ngày thường, 9 giờ sáng và 2 giờ chiều. Thi sa hình: chỉ người đã đỗ thi lý thuyết mới được thi. Thi lái trên đường: phải thi trong vòng 1 năm sau khi nhận bằng tập lái. Nhớ mang theo giấy tờ tùy thân.' },
  { sec: 'đọc', ko: '가: 지금 은행에 가면 통장을 만들 수 있을까요?\n나: 지금 (    ) 벌써 문을 닫았을 거예요. 은행은 4시에 끝나거든요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['가 봤자', '간 끝에', '가더라면', '가다시피'], a: 0, vi: 'Giờ có đi thì cũng đóng cửa rồi → -아/어 봤자.', pv: 'A: Giờ đến ngân hàng thì có mở sổ tài khoản được không nhỉ?  B: Giờ (  ) thì chắc ngân hàng đóng cửa rồi. Ngân hàng làm đến 4 giờ thôi mà.', chv: ['có đi thì cũng', 'sau khi đi mãi', '(sai)', 'gần như đi'] },
  { sec: 'đọc', ko: '가: 드라마 촬영지에는 왜 늘 사람이 많아요?\n나: 드라마가 인기를 끌면 팬들이 (    ).', ins: 'Chọn từ điền vào chỗ trống.', ch: ['찾아오기 마련이에요', '찾아올 셈이에요', '찾아와 봤자예요', '찾아온 끝이에요'], a: 0, vi: 'Lẽ đương nhiên → -기 마련이에요.', pv: 'A: Sao nơi quay phim lúc nào cũng đông người thế?  B: Phim mà nổi thì fan (  ).', chv: ['đương nhiên sẽ tìm đến', 'định tìm đến', '(sai)', '(sai)'] },
  { sec: 'đọc', ko: '춘천은 호수로 둘러싸인 도시라서 ‘호반의 도시’라고 불린다. 춘천의 대표 음식인 닭갈비는 1960년대에 값싼 술안주로 처음 팔리기 시작했다. 춘천 근처의 남이섬은 한 드라마의 촬영지로 알려지면서 외국인 관광객이 크게 늘었다. 겨울이 되면 의암호에는 청둥오리 같은 철새들이 날아온다.', ins: 'Câu nào đúng với đoạn văn?', ch: ['Đảo Nami đông khách nước ngoài hơn từ khi được biết đến là nơi quay phim', 'Dakgalbi xưa nay là món ăn đắt tiền', 'Chuncheon là thành phố ven biển', 'Chim di cư bay đến hồ Uiam vào mùa hè'], a: 0, vi: '촬영지로 알려지면서 외국인 관광객이 크게 늘었다 = từ khi được biết đến là nơi quay phim, khách nước ngoài tăng mạnh; 값싼 술안주 = món nhắm rẻ tiền', pv: 'Chuncheon được gọi là "thành phố bên hồ" vì có hồ bao quanh. Dakgalbi, món ăn tiêu biểu của Chuncheon, bắt đầu được bán vào những năm 1960 như một món nhắm rẻ tiền. Đảo Nami gần Chuncheon, từ khi được biết đến là nơi quay một bộ phim, khách du lịch nước ngoài đã tăng mạnh. Mùa đông, chim di cư như vịt cổ xanh bay về hồ Uiam.' }
];

Object.assign(NPCS, {
  bankseo: { name: 'Chị Jiwon', ko: '은행원 서지원', topic: 'savings' },
  guidekang: { name: 'Anh Junho', ko: '관광 가이드 강준호', topic: 'hallyu' },
  driveback: { name: 'Thầy Gyeongsu', ko: '운전 강사 백경수', topic: 'drivinglic' },
  teacherim: { name: 'Cô Seoyeon', ko: '한국어 선생님 임서연', topic: 'farewell' },
  principal: { name: 'Thầy Hyeonsik', ko: '한국어학당 원장 조현식', topic: 'test' }
});

Object.assign(QUEST, {
  savings: { text: 'Đến ngân hàng hỏi chị Jiwon cách mở sổ gửi góp', npc: 'bankseo' },
  hallyu: { text: 'Đi cùng anh Junho tham quan nơi quay phim ở bến đò đảo Nami', npc: 'guidekang' },
  drivinglic: { text: 'Tập lái xe với thầy Gyeongsu ở sân tập lái', npc: 'driveback' },
  farewell: { text: 'Dự lễ tốt nghiệp và chia tay cô Seoyeon ở trường tiếng Hàn', npc: 'teacherim' },
  test_chuncheon: { text: 'Làm bài thi cuối TOPIK 3 với thầy hiệu trưởng Hyeonsik', npc: 'principal' },
  done_chuncheon: { text: 'Bạn đã học xong Vùng 21 và cả TOPIK 3! Đi tàu ITX ở cổng phía đông tới Vùng 22 (Seongsu, TOPIK 4)', npc: null }
});

TEST_INTRO.chuncheon = [
  { s: 'npc', ko: '졸업을 축하해요. 나는 이 한국어학당의 원장 조현식이에요.', rom: 'joreobeul chukahaeyo. naneun i hangugeohakdangui wonjang jo hyeonsigieyo.', vi: 'Chúc mừng em tốt nghiệp. Thầy là Jo Hyeonsik, hiệu trưởng trường tiếng Hàn này.' },
  { s: 'npc', ko: '이제 TOPIK 3의 마지막 시험이에요. 지금까지 배운 것을 믿고 천천히 풀어 봐요!', rom: 'ije TOPIK sam-ui majimak siheomieyo. jigeumkkaji baeun geoseul mitgo cheoncheonhi pureo bwayo!', vi: 'Giờ là bài thi cuối cùng của TOPIK 3. Hãy tin vào những gì đã học và bình tĩnh làm bài nhé! 6 câu nghe, 4 câu đọc, giống đề TOPIK II.' }
];
