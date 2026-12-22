// Hàn Du Ký — Vùng 10: Khu trượt tuyết Pyeongchang (TOPIK 2, vùng 1). Đặt phòng nhà nghỉ, thuê đồ trượt tuyết, phòng y tế, đồ thất lạc
REGIONS.ski = { n: 10, lv: 2, name: 'Khu trượt tuyết Pyeongchang', ko: '평창 스키장', short: 'Pyeongchang', topics: ['pension', 'rental', 'clinic', 'lost'], test: 'baek', explore: 'snowland', spawn: [130, 640] };
REGION_ORDER.push('ski');
Object.assign(TOPIC_NAME, { pension: 'Đặt phòng nhà nghỉ', rental: 'Thuê đồ trượt tuyết', clinic: 'Phòng y tế', lost: 'Đồ thất lạc', snowland: 'Khám phá khu trượt tuyết' });
Object.assign(TOPIC_KO, { pension: '펜션 예약', rental: '장비 대여', clinic: '의무실', lost: '분실물', snowland: '스키장' });

Object.assign(W, {
  // ── Đặt phòng nhà nghỉ ──
  penseon: { ko: '펜션', rom: 'pensyeon', vi: 'Nhà nghỉ kiểu nhà gỗ nhỏ (pension)', t: 'pension', ic: 'i:pension' },
  binbang: { ko: '빈방', rom: 'binbang', vi: 'Phòng trống', t: 'pension', ic: 'i:emptyroom' },
  inwon: { ko: '인원', rom: 'inwon', vi: 'Số người', t: 'pension', ic: 'i:people' },
  ilbak: { ko: '1박 2일', rom: 'ilbak iil', vi: '2 ngày 1 đêm (ở lại một đêm)', t: 'pension', ic: 'i:onenight' },
  byeongyeonghaeyo: { ko: '변경해요', rom: 'byeongyeonghaeyo', vi: 'Thay đổi (ngày, lịch đặt)', t: 'pension', ic: 'i:change' },
  chwisohaeyo: { ko: '취소해요', rom: 'chwisohaeyo', vi: 'Huỷ (đặt chỗ, lịch hẹn)', t: 'pension', ic: 'i:cancel' },
  hwaginhaeyo: { ko: '확인해요', rom: 'hwaginhaeyo', vi: 'Kiểm tra, xác nhận', t: 'pension' },
  nanbang: { ko: '난방', rom: 'nanbang', vi: 'Hệ thống sưởi', t: 'pension', ic: 'i:heating' },
  babikyu: { ko: '바비큐', rom: 'babikyu', vi: 'Tiệc nướng BBQ', t: 'pension', ic: 'i:bbq' },
  chekeuaut: { ko: '체크아웃', rom: 'chekeuaut', vi: 'Trả phòng', t: 'pension', ic: 'i:checkout' },
  s_binbangisseo: { ko: '이번 주말에 빈방 있어요?', rom: 'ibeon jumare binbang isseoyo?', vi: 'Cuối tuần này còn phòng trống không ạ?', t: 'pension' },
  s_ogiro: { ko: '친구들하고 스키 타러 오기로 했어요.', rom: 'chingudeulhago seuki tareo ogiro haesseoyo.', vi: 'Cháu với các bạn đã hẹn nhau đến trượt tuyết.', t: 'pension' },
  s_myeotbun: { ko: '몇 분이세요?', rom: 'myeot buniseyo?', vi: 'Mấy người vậy? (cách hỏi lịch sự)', t: 'pension' },
  s_nemyeong: { ko: '네 명이에요.', rom: 'ne myeongieyo.', vi: 'Bốn người ạ.', t: 'pension' },
  s_ilbakyeyak: { ko: '1박 2일로 예약하고 싶어요.', rom: 'ilbak iillo yeyakago sipeoyo.', vi: 'Cháu muốn đặt 2 ngày 1 đêm.', t: 'pension' },
  s_bakkwo: { ko: '토요일로 바꿔 주시겠어요?', rom: 'toyoillo bakkwo jusigesseoyo?', vi: 'Bà đổi sang thứ Bảy giúp cháu được không ạ?', t: 'pension' },
  s_chekeuaut: { ko: '체크아웃은 몇 시예요?', rom: 'chekeuauseun myeot siyeyo?', vi: 'Mấy giờ trả phòng ạ?', t: 'pension' },

  // ── Thuê đồ trượt tuyết ──
  jangbi: { ko: '장비', rom: 'jangbi', vi: 'Dụng cụ, đồ nghề', t: 'rental', ic: 'i:gear' },
  seuki: { ko: '스키', rom: 'seuki', vi: 'Ván trượt tuyết (ski); môn trượt tuyết', t: 'rental', ic: 'i:ski' },
  seunobodeu: { ko: '스노보드', rom: 'seunobodeu', vi: 'Ván trượt tuyết đơn (snowboard)', t: 'rental', ic: 'i:snowboard' },
  chobo: { ko: '초보', rom: 'chobo', vi: 'Người mới học', t: 'rental', ic: 'i:beginner' },
  saijeu: { ko: '사이즈', rom: 'saijeu', vi: 'Cỡ, kích cỡ (size)', t: 'rental', ic: 'i:size' },
  helmet: { ko: '헬멧', rom: 'helmet', vi: 'Mũ bảo hiểm', t: 'rental', ic: 'i:helmet' },
  gogeul: { ko: '고글', rom: 'gogeul', vi: 'Kính trượt tuyết', t: 'rental', ic: 'i:goggles' },
  janggap: { ko: '장갑', rom: 'janggap', vi: 'Găng tay', t: 'rental', ic: 'i:gloves' },
  kkyeoyo: { ko: '껴요', rom: 'kkyeoyo', vi: 'Đeo (găng tay, nhẫn) — từ gốc 끼다', t: 'rental' },
  daeyeoryo: { ko: '대여료', rom: 'daeyeoryo', vi: 'Phí thuê', t: 'rental', ic: 'i:fee' },
  s_seukibilli: { ko: '스키를 빌리고 싶은데요.', rom: 'seukireul billigo sipeundeyo.', vi: 'Tôi muốn thuê ván trượt tuyết ạ.', t: 'rental' },
  s_taljul: { ko: '스키 탈 줄 알아요?', rom: 'seuki tal jul arayo?', vi: 'Bạn có biết trượt tuyết không?', t: 'rental' },
  s_taljulmolla: { ko: '아니요, 탈 줄 몰라요. 처음이에요.', rom: 'aniyo, tal jul mollayo. cheoeumieyo.', vi: 'Không, tôi không biết trượt. Đây là lần đầu.', t: 'rental' },
  s_saijeuga: { ko: '신발 사이즈가 어떻게 되세요?', rom: 'sinbal saijeuga eotteoke doeseyo?', vi: 'Cỡ giày của bạn là bao nhiêu ạ?', t: 'rental' },
  s_ibaekosip: { ko: '이백오십이에요.', rom: 'ibaegosibieyo.', vi: 'Cỡ 250 ạ. (cỡ giày Hàn Quốc tính bằng milimét)', t: 'rental' },
  s_keundeyo: { ko: '이 헬멧은 좀 큰데요. 더 작은 거 있어요?', rom: 'i helmeseun jom keundeyo. deo jageun geo isseoyo?', vi: 'Mũ này hơi rộng ạ. Có cái nhỏ hơn không?', t: 'rental' },
  s_janggapkkyeo: { ko: '추우니까 장갑을 꼭 끼세요.', rom: 'chuunikka janggabeul kkok kkiseyo.', vi: 'Trời lạnh nên nhất định phải đeo găng tay nhé.', t: 'rental' },
  s_daeyeoryo: { ko: '대여료가 얼마예요?', rom: 'daeyeoryoga eolmayeyo?', vi: 'Phí thuê bao nhiêu ạ?', t: 'rental' },

  // ── Phòng y tế ──
  uimusil: { ko: '의무실', rom: 'uimusil', vi: 'Phòng y tế', t: 'clinic', ic: 'i:firstaid' },
  balmok: { ko: '발목', rom: 'balmok', vi: 'Cổ chân', t: 'clinic', ic: 'i:ankle' },
  mureup: { ko: '무릎', rom: 'mureup', vi: 'Đầu gối', t: 'clinic', ic: 'i:knee' },
  heori: { ko: '허리', rom: 'heori', vi: 'Thắt lưng, eo (chỗ lưng dưới)', t: 'clinic', ic: 'i:waist' },
  ppieosseoyo: { ko: '삐었어요', rom: 'ppieosseoyo', vi: 'Bị trật, bị bong gân', t: 'clinic', ic: 'i:sprain' },
  bueosseoyo: { ko: '부었어요', rom: 'bueosseoyo', vi: 'Bị sưng', t: 'clinic', ic: 'i:swollen' },
  ekseurei: { ko: '엑스레이', rom: 'ekseurei', vi: 'Phim chụp X-quang (엑스레이를 찍어요 = chụp X-quang)', t: 'clinic', ic: 'i:xray' },
  gipseu: { ko: '깁스', rom: 'gipseu', vi: 'Bó bột', t: 'clinic', ic: 'i:cast' },
  cheobangjeon: { ko: '처방전', rom: 'cheobangjeon', vi: 'Đơn thuốc', t: 'clinic', ic: 'i:prescription' },
  s_balmokppi: { ko: '넘어져서 발목을 삐었어요.', rom: 'neomeojyeoseo balmogeul ppieosseoyo.', vi: 'Cháu bị ngã nên trật cổ chân.', t: 'clinic' },
  s_dachinji: { ko: '다친 지 한 시간 됐어요.', rom: 'dachin ji han sigan dwaesseoyo.', vi: 'Cháu bị thương được một tiếng rồi.', t: 'clinic' },
  s_tamyeonandwae: { ko: '일주일 동안 스키를 타면 안 돼요.', rom: 'iljuil dongan seukireul tamyeon an dwaeyo.', vi: 'Trong một tuần không được trượt tuyết.', t: 'clinic' },
  s_syawohaedo: { ko: '오늘 샤워해도 돼요?', rom: 'oneul syawohaedo dwaeyo?', vi: 'Hôm nay cháu tắm được không ạ?', t: 'clinic' },

  // ── Đồ thất lạc ──
  bunsilmul: { ko: '분실물', rom: 'bunsilmul', vi: 'Đồ thất lạc', t: 'lost', ic: 'i:lostbox' },
  ileobeoryeosseoyo: { ko: '잃어버렸어요', rom: 'ireobeoryeosseoyo', vi: 'Làm mất, đánh mất', t: 'lost', ic: 'i:lost' },
  jigap: { ko: '지갑', rom: 'jigap', vi: 'Cái ví', t: 'lost', ic: 'i:wallet' },
  nokowasseoyo: { ko: '놓고 왔어요', rom: 'noko wasseoyo', vi: 'Để quên (để lại rồi đi mất)', t: 'lost', ic: 'i:leftbehind' },
  moyang: { ko: '모양', rom: 'moyang', vi: 'Hình dáng', t: 'lost', ic: 'i:shape' },
  deureoisseoyo: { ko: '들어 있어요', rom: 'deureo isseoyo', vi: 'Có ở bên trong, đựng bên trong', t: 'lost', ic: 'i:inside' },
  sinbunjeung: { ko: '신분증', rom: 'sinbunjeung', vi: 'Giấy tờ tuỳ thân', t: 'lost', ic: 'i:idpaper' },
  juwosseoyo: { ko: '주웠어요', rom: 'juwosseoyo', vi: 'Nhặt được', t: 'lost', ic: 'i:pickup' },
  sseoisseoyo: { ko: '써 있어요', rom: 'sseo isseoyo', vi: 'Có viết, có ghi (chữ ở trên đó)', t: 'lost' },
  s_jigapileo: { ko: '지갑을 잃어버렸어요.', rom: 'jigabeul ireobeoryeosseoyo.', vi: 'Tôi làm mất ví rồi.', t: 'lost' },
  s_eodiseoileo: { ko: '어디에서 잃어버렸어요?', rom: 'eodieseo ireobeoryeosseoyo?', vi: 'Bạn làm mất ở đâu?', t: 'lost' },
  s_ripeuteue: { ko: '리프트에 놓고 온 것 같아요.', rom: 'ripeuteue noko on geot gatayo.', vi: 'Hình như tôi để quên trên cáp treo ghế.', t: 'lost' },
  s_kkamansaek: { ko: '까만색 작은 지갑이에요.', rom: 'kkamansaek jageun jigabieyo.', vi: 'Là một cái ví nhỏ màu đen.', t: 'lost' },
  s_mwogadeureo: { ko: '안에 뭐가 들어 있어요?', rom: 'ane mwoga deureo isseoyo?', vi: 'Bên trong có gì?', t: 'lost' },
  s_sinbunjeungdeureo: { ko: '신분증하고 카드가 들어 있어요.', rom: 'sinbunjeunghago kadeuga deureo isseoyo.', vi: 'Trong đó có giấy tờ tuỳ thân và thẻ.', t: 'lost' },
  s_ireumsseo: { ko: '지갑 안에 이름이 써 있어요.', rom: 'jigap ane ireumi sseo isseoyo.', vi: 'Trong ví có ghi tên.', t: 'lost' },

  // ── Khám phá khu trượt tuyết ──
  p_pyeongchang: { ko: '평창', rom: 'pyeongchang', vi: 'Pyeongchang (vùng núi tuyết, nơi tổ chức Thế vận hội mùa đông 2018)', t: 'snowland' },
  p_seukijang: { ko: '스키장', rom: 'seukijang', vi: 'Khu trượt tuyết', t: 'snowland' },
  p_ripeuteu: { ko: '리프트', rom: 'ripeuteu', vi: 'Cáp treo ghế (chở người lên dốc trượt)', t: 'snowland' },
  p_seullopeu: { ko: '슬로프', rom: 'seullopeu', vi: 'Dốc trượt tuyết', t: 'snowland' },
  p_nunsaram: { ko: '눈사람', rom: 'nunsaram', vi: 'Người tuyết', t: 'snowland' },
  p_sseolmae: { ko: '썰매', rom: 'sseolmae', vi: 'Xe trượt tuyết (cái xe kéo trên tuyết)', t: 'snowland' },
  p_godeureum: { ko: '고드름', rom: 'godeureum', vi: 'Cột băng, nhũ băng (rủ xuống từ mái nhà)', t: 'snowland' },
  p_sanjang: { ko: '산장', rom: 'sanjang', vi: 'Nhà nghỉ trên núi', t: 'snowland' },
  p_eoreum: { ko: '얼음', rom: 'eoreum', vi: 'Băng, nước đá', t: 'snowland' },
  p_nunssaum: { ko: '눈싸움', rom: 'nunssaum', vi: 'Trò ném tuyết', t: 'snowland' },
  p_sonamu: { ko: '소나무', rom: 'sonamu', vi: 'Cây thông', t: 'snowland' },
  p_tokki: { ko: '토끼', rom: 'tokki', vi: 'Con thỏ', t: 'snowland' }
});

Object.assign(TOPICS, {
  pension: {
    npc: 'hwang',
    steps: [
      { s: 'npc', ko: '어서 오세요. 눈꽃 펜션이에요.', rom: 'eoseo oseyo. nunkkot pensyeonieyo.', vi: 'Chào cháu. Đây là nhà nghỉ Hoa Tuyết.' },
      { learn: ['penseon', 'binbang'] },
      { q: 'lp', w: 'penseon' },
      { q: 'rp', w: 'binbang' },
      { r: ['s_binbangisseo', ['빈방이에요.', 'binbangieyo.', 'Là phòng trống.', 'Hãy hỏi còn phòng trống không'], ['빈방이 없어요.', 'binbangi eopseoyo.', 'Không có phòng trống.', 'Bạn đang hỏi bà, chưa biết còn hay hết']], ok: [0], h: 'Hỏi cuối tuần này còn phòng trống không' },
      { s: 'npc', ko: '네, 있어요. 스키 타러 왔어요?', rom: 'ne, isseoyo. seuki tareo wasseoyo?', vi: 'Còn đấy. Cháu đến trượt tuyết à?' },
      { gram: 'g_giro' },
      { r: ['s_ogiro', ['친구들하고 스키 타러 오기를 했어요.', 'chingudeulhago seuki tareo ogireul haesseoyo.', '(sai)', 'Đúng là -기로 했어요 (로, không phải 를)'], ['친구들하고 스키를 탔어요.', 'chingudeulhago seukireul tasseoyo.', 'Cháu đã trượt tuyết với các bạn.', 'Chuyện đã hẹn sẽ làm: -기로 했어요']], ok: [0], h: 'Nói bạn đã hẹn với các bạn đến trượt tuyết' },
      { learn: ['inwon'] },
      { q: 'lp', w: 'inwon' },
      { s: 'npc', w: 's_myeotbun' },
      { r: ['s_nemyeong', ['넷 명이에요.', 'net myeongieyo.', '(sai)', '넷 đứng trước 명 thì thành 네: 네 명'], ['사 명이에요.', 'sa myeongieyo.', '(sai)', 'Đếm người dùng số thuần Hàn: 네 명']], ok: [0], h: 'Nói nhóm bạn có bốn người' },
      { learn: ['ilbak'] },
      { q: 'lp', w: 'ilbak' },
      { r: ['s_ilbakyeyak', ['1박 2일이에요.', 'ilbak iirieyo.', 'Là 2 ngày 1 đêm.', 'Hãy nói bạn muốn đặt phòng'], ['1박 2일로 예약했어요.', 'ilbak iillo yeyakaesseoyo.', 'Cháu đã đặt 2 ngày 1 đêm rồi.', 'Bạn chưa đặt, đang muốn đặt: -고 싶어요']], ok: [0], h: 'Nói bạn muốn đặt 2 ngày 1 đêm' },
      { s: 'npc', ko: '그런데 금요일은 빈방이 없어요. 토요일은 괜찮아요.', rom: 'geureonde geumyoireun binbangi eopseoyo. toyoireun gwaenchanayo.', vi: 'Nhưng thứ Sáu hết phòng rồi. Thứ Bảy thì được.' },
      { learn: ['byeongyeonghaeyo', 'chwisohaeyo'] },
      { q: 'lp', w: 'byeongyeonghaeyo' },
      { q: 'rp', w: 'chwisohaeyo' },
      { gram: 'g_jusige' },
      { r: ['s_bakkwo', ['토요일로 바꿔 줬어요.', 'toyoillo bakkwo jwosseoyo.', 'Bà đã đổi sang thứ Bảy.', 'Hãy nhờ thật lịch sự: -아/어 주시겠어요?'], ['토요일을 취소해 주시겠어요?', 'toyoireul chwisohae jusigesseoyo?', 'Bà huỷ thứ Bảy giúp cháu được không ạ?', 'Bạn muốn ĐỔI sang thứ Bảy, không phải huỷ']], ok: [0], h: 'Nhờ bà đổi sang thứ Bảy thật lịch sự' },
      { s: 'npc', ko: '네, 토요일로 변경했어요. 예약 문자를 확인해 보세요.', rom: 'ne, toyoillo byeongyeonghaesseoyo. yeyak munjareul hwaginhae boseyo.', vi: 'Rồi, bà đổi sang thứ Bảy rồi. Cháu xem lại tin nhắn đặt phòng nhé.' },
      { learn: ['hwaginhaeyo'] },
      { q: 'lv', w: 'hwaginhaeyo' },
      { learn: ['nanbang', 'babikyu'] },
      { q: 'lp', w: 'nanbang' },
      { q: 'rp', w: 'babikyu' },
      { s: 'npc', ko: '방에 난방이 잘 돼요. 저녁에는 마당에서 바비큐도 할 수 있어요.', rom: 'bange nanbangi jal dwaeyo. jeonyeogeneun madangeseo babikyudo hal su isseoyo.', vi: 'Phòng sưởi ấm tốt lắm. Buổi tối còn nướng BBQ ngoài sân được nữa.' },
      { learn: ['chekeuaut'] },
      { q: 'lp', w: 'chekeuaut' },
      { r: ['s_chekeuaut', ['체크아웃했어요.', 'chekeuautaesseoyo.', 'Cháu trả phòng rồi.', 'Hãy hỏi giờ trả phòng'], 'gamsa'], ok: [0], h: 'Hỏi mấy giờ trả phòng' },
      { s: 'npc', ko: '체크아웃은 오전 열한 시예요.', rom: 'chekeuauseun ojeon yeolhan siyeyo.', vi: 'Trả phòng lúc 11 giờ sáng.' },
      { q: 'build', w: 's_bakkwo', tiles: ['토요일로', '바꿔', '주시겠어요?'], extra: ['바꿨어요'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '눈꽃 펜션 안내\n체크인: 오후 세 시\n체크아웃: 오전 열한 시\n바비큐: 저녁 여섯 시부터 아홉 시까지', ch: ['Trả phòng lúc 11 giờ sáng', 'Nhận phòng lúc 11 giờ sáng', 'Nướng BBQ từ 3 giờ chiều', 'Trả phòng lúc 3 giờ chiều'], a: 0, vi: '체크아웃: 오전 열한 시 = trả phòng 11 giờ sáng', pv: 'Hướng dẫn nhà nghỉ Hoa Tuyết. Nhận phòng: 3 giờ chiều. Trả phòng: 11 giờ sáng. BBQ: từ 6 giờ đến 9 giờ tối.' },
      { q: 'mc', ins: 'Nghe: người này đã quyết định làm gì?', audio: '이번 주말에 일이 생겨서 예약을 다음 주로 바꾸기로 했어요.', ch: ['Đổi đặt phòng sang tuần sau', 'Huỷ đặt phòng', 'Đặt thêm một phòng', 'Cuối tuần này đi trượt tuyết'], a: 0, vi: '다음 주로 바꾸기로 했어요 = đã quyết định đổi sang tuần sau', pv: 'Cuối tuần này tôi có việc nên đã quyết định đổi đặt phòng sang tuần sau.' },
      { q: 'type', w: 'binbang' },
      { q: 'dict', w: 'nanbang' },
      { s: 'npc', ko: '그럼 토요일에 만나요. 따뜻한 옷을 꼭 가져오세요.', rom: 'geureom toyoire mannayo. ttatteutan oseul kkok gajyeooseyo.', vi: 'Vậy thứ Bảy gặp nhé. Nhớ mang áo ấm đấy.' },
      { r: [['네, 감사합니다. 토요일에 올게요.', 'ne, gamsahamnida. toyoire olgeyo.', 'Vâng, cảm ơn bà. Thứ Bảy cháu sẽ đến.'], ['네, 따뜻했어요.', 'ne, ttatteutaesseoyo.', 'Vâng, đã ấm.', 'Bà dặn mang áo ấm, hãy cảm ơn và hẹn ngày đến'], 'joesong'], ok: [0], h: 'Cảm ơn và hẹn thứ Bảy sẽ đến' }
    ]
  },

  rental: {
    npc: 'woojin',
    steps: [
      { s: 'npc', ko: '어서 오세요! 스키 장비 대여점이에요.', rom: 'eoseo oseyo! seuki jangbi daeyeojeomieyo.', vi: 'Mời vào! Đây là tiệm cho thuê đồ trượt tuyết.' },
      { learn: ['jangbi', 'seuki', 'seunobodeu'] },
      { q: 'lp', w: 'jangbi' },
      { q: 'lp', w: 'seuki' },
      { q: 'rp', w: 'seunobodeu' },
      { gram: 'g_neunde' },
      { r: ['s_seukibilli', ['스키를 빌렸는데요.', 'seukireul billyeonneundeyo.', 'Tôi đã thuê ván rồi ạ.', 'Bạn chưa thuê, đang muốn thuê: -고 싶은데요'], ['스키예요.', 'seukiyeyo.', 'Là ván trượt.', 'Hãy nói bạn muốn thuê']], ok: [0], h: 'Mở lời nhẹ nhàng: bạn muốn thuê ván trượt tuyết' },
      { s: 'npc', w: 's_taljul' },
      { gram: 'g_julal' },
      { learn: ['chobo'] },
      { q: 'lp', w: 'chobo' },
      { r: ['s_taljulmolla', ['아니요, 탈 수 몰라요. 처음이에요.', 'aniyo, tal su mollayo. cheoeumieyo.', '(sai)', 'Biết / không biết cách làm: -(으)ㄹ 줄 알아요 / 몰라요'], ['네, 잘 탈 줄 알아요.', 'ne, jal tal jul arayo.', 'Vâng, tôi trượt giỏi.', 'Bạn là người mới, lần đầu trượt']], ok: [0], h: 'Nói bạn không biết trượt, đây là lần đầu' },
      { s: 'npc', ko: '초보는 스키가 더 쉬워요. 신발도 빌려야 해요.', rom: 'choboneun seukiga deo swiwoyo. sinbaldo billyeoya haeyo.', vi: 'Người mới thì ván ski dễ hơn. Bạn cũng phải thuê giày nữa.' },
      { learn: ['saijeu'] },
      { q: 'lp', w: 'saijeu' },
      { s: 'npc', w: 's_saijeuga' },
      { r: ['s_ibaekosip', ['오십 개예요.', 'osip gaeyeyo.', 'Năm mươi cái.', 'Cỡ giày ở Hàn Quốc tính bằng mm: 250'], 'aniyo'], ok: [0], h: 'Nói cỡ giày của bạn là 250' },
      { learn: ['helmet', 'gogeul', 'janggap'] },
      { q: 'lp', w: 'helmet' },
      { q: 'lp', w: 'gogeul' },
      { q: 'rp', w: 'janggap' },
      { s: 'npc', ko: '헬멧하고 고글도 써 보세요.', rom: 'helmetago gogeuldo sseo boseyo.', vi: 'Bạn đội thử mũ bảo hiểm và đeo thử kính nhé.' },
      { r: ['s_keundeyo', ['이 헬멧은 좀 작은데요. 더 작은 거 있어요?', 'i helmeseun jom jageundeyo. deo jageun geo isseoyo?', 'Mũ này hơi chật. Có cái nhỏ hơn không?', 'Chật rồi sao còn xin cái nhỏ hơn? Mũ đang bị rộng'], ['이 헬멧은 좀 큰데요. 더 큰 거 있어요?', 'i helmeseun jom keundeyo. deo keun geo isseoyo?', 'Mũ này hơi rộng. Có cái to hơn không?', 'Mũ rộng thì cần cái NHỎ hơn']], ok: [0], h: 'Nói nhẹ nhàng: mũ hơi rộng, hỏi cái nhỏ hơn' },
      { s: 'npc', w: 's_janggapkkyeo' },
      { learn: ['kkyeoyo'] },
      { q: 'rv', w: 'kkyeoyo' },
      { learn: ['daeyeoryo'] },
      { q: 'lv', w: 'daeyeoryo' },
      { r: ['s_daeyeoryo', ['대여료예요.', 'daeyeoryoyeyo.', 'Là phí thuê.', 'Hãy hỏi giá'], 'gamsa'], ok: [0], h: 'Hỏi phí thuê bao nhiêu' },
      { s: 'npc', ko: '스키, 신발, 헬멧 다 해서 하루에 사만 원이에요.', rom: 'seuki, sinbal, helmet da haeseo harue saman wonieyo.', vi: 'Ván, giày, mũ tính hết là 40.000 won một ngày.' },
      { q: 'build', w: 's_taljulmolla', tiles: ['아니요,', '탈', '줄', '몰라요.', '처음이에요.'], extra: ['수'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '저는 스노보드를 탈 줄 알아요. 하지만 스키는 탈 줄 몰라요. 그래서 오늘 스키를 배우기로 했어요.', ch: ['Biết trượt snowboard, hôm nay học ski', 'Biết trượt ski, hôm nay học snowboard', 'Không biết trượt môn nào', 'Biết trượt cả ski và snowboard'], a: 0, vi: '스노보드를 탈 줄 알아요, 스키는 탈 줄 몰라요 → 스키를 배우기로 했어요', pv: 'Tôi biết trượt snowboard. Nhưng tôi không biết trượt ski. Vì vậy hôm nay tôi quyết định học ski.' },
      { q: 'mc', ins: 'Nghe: thuê đồ một ngày bao nhiêu tiền?', audio: '스키는 하루에 삼만 원이고 헬멧은 오천 원이에요.', ch: ['Ván 30.000 won, mũ 5.000 won', 'Ván 3.000 won, mũ 5.000 won', 'Ván 30.000 won, mũ 50.000 won', 'Ván 13.000 won, mũ 5.000 won'], a: 0, vi: '삼만 원 = 30.000 won, 오천 원 = 5.000 won', pv: 'Ván trượt 30.000 won một ngày, mũ bảo hiểm 5.000 won.' },
      { q: 'type', w: 'janggap' },
      { q: 'dict', w: 'helmet' },
      { s: 'npc', ko: '처음이니까 천천히 타세요. 재미있게 타세요!', rom: 'cheoeuminikka cheoncheonhi taseyo. jaemiitge taseyo!', vi: 'Lần đầu nên trượt chậm thôi nhé. Trượt vui nhé!' },
      { r: [['감사합니다. 조심할게요!', 'gamsahamnida. josimhalgeyo!', 'Cảm ơn anh. Tôi sẽ cẩn thận!'], ['네, 빨리 탈게요.', 'ne, ppalli talgeyo.', 'Vâng, tôi sẽ trượt nhanh.', 'Anh dặn trượt CHẬM thôi'], 'aniyo'], ok: [0], h: 'Cảm ơn và hứa sẽ cẩn thận' }
    ]
  },

  clinic: {
    npc: 'moon',
    steps: [
      { s: 'npc', ko: '어서 들어오세요. 저는 의무실 의사예요. 어디를 다쳤어요?', rom: 'eoseo deureooseyo. jeoneun uimusil uisayeyo. eodireul dachyeosseoyo?', vi: 'Vào đi cháu. Bác là bác sĩ phòng y tế. Cháu bị thương ở đâu?' },
      { learn: ['uimusil'] },
      { q: 'lp', w: 'uimusil' },
      { learn: ['balmok', 'mureup', 'heori'] },
      { q: 'lp', w: 'balmok' },
      { q: 'lp', w: 'mureup' },
      { q: 'rp', w: 'heori' },
      { learn: ['ppieosseoyo'] },
      { q: 'lp', w: 'ppieosseoyo' },
      { r: ['s_balmokppi', ['넘어져서 무릎을 삐었어요.', 'neomeojyeoseo mureubeul ppieosseoyo.', 'Cháu bị ngã nên trật đầu gối.', 'Chỗ bị trật là cổ chân (발목)'], ['발목이에요.', 'balmogieyo.', 'Là cổ chân.', 'Hãy kể bị ngã rồi trật cổ chân']], ok: [0], h: 'Kể bạn bị ngã nên trật cổ chân' },
      { s: 'npc', ko: '언제 다쳤어요?', rom: 'eonje dachyeosseoyo?', vi: 'Cháu bị thương lúc nào?' },
      { gram: 'g_ji' },
      { r: ['s_dachinji', ['다친 지 한 시간 있어요.', 'dachin ji han sigan isseoyo.', '(sai)', 'Đúng là: -(으)ㄴ 지 + thời gian + 됐어요'], ['한 시간 동안 다쳤어요.', 'han sigan dongan dachyeosseoyo.', '(sai)', 'Nói đã bao lâu kể từ lúc bị thương: 다친 지 … 됐어요']], ok: [0], h: 'Nói bạn bị thương được một tiếng rồi' },
      { learn: ['bueosseoyo'] },
      { q: 'lp', w: 'bueosseoyo' },
      { s: 'npc', ko: '발목이 많이 부었네요. 엑스레이를 찍어 볼까요?', rom: 'balmogi mani bueonneyo. ekseureireul jjigeo bolkkayo?', vi: 'Cổ chân sưng nhiều quá. Mình chụp X-quang thử nhé?' },
      { learn: ['ekseurei', 'gipseu'] },
      { q: 'lp', w: 'ekseurei' },
      { q: 'rp', w: 'gipseu' },
      { s: 'npc', ko: '다행히 뼈는 괜찮아요. 깁스는 안 해도 돼요.', rom: 'dahaenghi ppyeoneun gwaenchanayo. gipseuneun an haedo dwaeyo.', vi: 'May quá, xương không sao. Không cần bó bột đâu.' },
      { gram: 'g_myeonandwae' },
      { s: 'npc', w: 's_tamyeonandwae' },
      { r: [['네, 일주일 동안 안 탈게요.', 'ne, iljuil dongan an talgeyo.', 'Vâng, trong một tuần cháu sẽ không trượt.'], ['네, 내일 또 탈게요.', 'ne, naeil tto talgeyo.', 'Vâng, mai cháu lại trượt.', 'Bác sĩ dặn KHÔNG được trượt'], 'gamsa'], ok: [0], h: 'Hứa sẽ không trượt tuyết trong một tuần' },
      { r: ['s_syawohaedo', ['샤워하면 안 돼요.', 'syawohamyeon an dwaeyo.', 'Không được tắm.', 'Bạn đang HỎI xin phép: -아/어도 돼요?'], ['샤워했어요?', 'syawohaesseoyo?', 'Cháu tắm chưa?', 'Hãy hỏi bạn tắm được không']], ok: [0], h: 'Hỏi bác sĩ hôm nay bạn tắm được không' },
      { s: 'npc', ko: '오늘은 뜨거운 물로 샤워하면 안 돼요.', rom: 'oneureun tteugeoun mullo syawohamyeon an dwaeyo.', vi: 'Hôm nay không được tắm nước nóng.' },
      { learn: ['cheobangjeon'] },
      { q: 'lp', w: 'cheobangjeon' },
      { s: 'npc', ko: '이 처방전을 가지고 약국에 가세요.', rom: 'i cheobangjeoneul gajigo yakguge gaseyo.', vi: 'Cầm đơn thuốc này ra hiệu thuốc nhé.' },
      { q: 'build', w: 's_dachinji', tiles: ['다친', '지', '한', '시간', '됐어요.'], extra: ['다쳐서'] },
      { q: 'mc', ins: 'Người này phải làm gì?', ko: '무릎이 많이 부었어요. 이 주 동안 운동하면 안 돼요. 약은 하루에 두 번 드세요.', ch: ['Không tập thể thao 2 tuần, uống thuốc ngày 2 lần', 'Tập thể thao trong 2 tuần', 'Uống thuốc ngày 3 lần', 'Bó bột trong 2 tuần'], a: 0, vi: '운동하면 안 돼요 = không được tập; 하루에 두 번 = ngày 2 lần', pv: 'Đầu gối sưng nhiều. Trong 2 tuần không được tập thể thao. Thuốc thì uống ngày 2 lần.' },
      { q: 'mc', ins: 'Nghe: người này bị đau bao lâu rồi?', audio: '허리가 아픈 지 삼 일 됐어요.', ch: ['3 ngày', '3 tuần', '3 tiếng', '1 ngày'], a: 0, vi: '아픈 지 삼 일 됐어요 = đau được 3 ngày rồi', pv: 'Tôi bị đau lưng được ba ngày rồi.' },
      { q: 'type', w: 'balmok' },
      { q: 'dict', w: 'mureup' },
      { s: 'npc', ko: '무리하지 마세요. 빨리 나으세요.', rom: 'murihaji maseyo. ppalli naeuseyo.', vi: 'Đừng cố sức quá nhé. Mau khỏi nhé.' },
      { r: [['감사합니다, 선생님.', 'gamsahamnida, seonsaengnim.', 'Cháu cảm ơn bác sĩ.'], ['빨리 나았어요.', 'ppalli naasseoyo.', 'Đã khỏi nhanh.', 'Bác sĩ chúc mau khỏi, hãy cảm ơn'], 'aniyo'], ok: [0], h: 'Cảm ơn bác sĩ' }
    ]
  },

  lost: {
    npc: 'eunji',
    steps: [
      { s: 'npc', ko: '안녕하세요. 분실물 센터예요. 무엇을 도와 드릴까요?', rom: 'annyeonghaseyo. bunsilmul senteoyeyo. mueoseul dowa deurilkkayo?', vi: 'Xin chào. Đây là trung tâm đồ thất lạc. Tôi giúp gì được cho bạn?' },
      { learn: ['bunsilmul', 'ileobeoryeosseoyo'] },
      { q: 'lv', w: 'bunsilmul' },
      { q: 'lp', w: 'ileobeoryeosseoyo' },
      { learn: ['jigap'] },
      { q: 'lp', w: 'jigap' },
      { r: ['s_jigapileo', ['지갑을 찾았어요.', 'jigabeul chajasseoyo.', 'Tôi tìm thấy ví rồi.', 'Bạn bị MẤT ví'], ['지갑이에요.', 'jigabieyo.', 'Là cái ví.', 'Hãy nói bạn làm mất ví']], ok: [0], h: 'Nói bạn làm mất ví' },
      { s: 'npc', w: 's_eodiseoileo' },
      { learn: ['nokowasseoyo'] },
      { q: 'lp', w: 'nokowasseoyo' },
      { gram: 'g_geotgata' },
      { r: ['s_ripeuteue', ['리프트에 놓고 오는 것 같아요.', 'ripeuteue noko oneun geot gatayo.', '(sai)', 'Chuyện đã xảy ra: -(으)ㄴ 것 같아요 (온 것 같아요)'], ['리프트에 놓고 왔어요?', 'ripeuteue noko wasseoyo?', 'Bạn để quên trên cáp treo à?', 'Bạn không chắc lắm, hãy dùng “hình như”']], ok: [0], h: 'Nói hình như bạn để quên trên cáp treo ghế' },
      { learn: ['moyang'] },
      { q: 'lp', w: 'moyang' },
      { s: 'npc', ko: '어떤 지갑이에요? 색깔하고 모양을 말해 주세요.', rom: 'eotteon jigabieyo? saekkkalhago moyangeul malhae juseyo.', vi: 'Ví như thế nào? Bạn nói giúp màu và hình dáng nhé.' },
      { r: ['s_kkamansaek', ['빨간색 큰 지갑이에요.', 'ppalgansaek keun jigabieyo.', 'Là cái ví to màu đỏ.', 'Ví của bạn nhỏ và màu đen'], ['지갑이 없어요.', 'jigabi eopseoyo.', 'Không có ví.', 'Hãy tả cái ví']], ok: [0], h: 'Tả cái ví: nhỏ, màu đen' },
      { gram: 'g_aisseo' },
      { learn: ['deureoisseoyo', 'sinbunjeung'] },
      { q: 'rv', w: 'deureoisseoyo' },
      { q: 'lp', w: 'sinbunjeung' },
      { s: 'npc', w: 's_mwogadeureo' },
      { r: ['s_sinbunjeungdeureo', ['신분증하고 카드가 들어가요.', 'sinbunjeunghago kadeuga deureogayo.', 'Giấy tờ và thẻ đi vào.', 'Trạng thái đang nằm bên trong: 들어 있어요'], ['신분증하고 카드를 잃어버렸어요?', 'sinbunjeunghago kadeureul ireobeoryeosseoyo?', 'Bạn làm mất giấy tờ và thẻ à?', 'Chị hỏi trong ví có gì']], ok: [0], h: 'Nói trong ví có giấy tờ tuỳ thân và thẻ' },
      { learn: ['juwosseoyo'] },
      { q: 'lp', w: 'juwosseoyo' },
      { s: 'npc', ko: '아까 리프트 직원이 지갑을 하나 주웠어요. 이거예요?', rom: 'akka ripeuteu jigwoni jigabeul hana juwosseoyo. igeoyeyo?', vi: 'Lúc nãy nhân viên cáp treo nhặt được một cái ví. Cái này phải không?' },
      { learn: ['sseoisseoyo'] },
      { q: 'rv', w: 'sseoisseoyo' },
      { s: 'npc', w: 's_ireumsseo' },
      { s: 'npc', ko: '이름이 뭐예요?', rom: 'ireumi mwoyeyo?', vi: 'Bạn tên là gì?' },
      { r: [['제 이름은 {Nieyo}. 제 거예요!', 'je ireumeun {Nrieyo}. je geoyeyo!', 'Tên tôi là {Nv}. Ví của tôi đấy!'], ['지갑이 까만색이에요.', 'jigabi kkamansaegieyo.', 'Ví màu đen.', 'Chị hỏi TÊN bạn'], 'aniyo'], ok: [0], h: 'Nói tên bạn và nhận ví' },
      { q: 'build', w: 's_ripeuteue', tiles: ['리프트에', '놓고', '온', '것', '같아요.'], extra: ['오는'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '분실물 안내\n파란색 장갑을 주웠어요. 장갑 안에 이름이 써 있어요. 분실물 센터로 오세요.', ch: ['Có người nhặt được găng tay xanh có ghi tên', 'Có người làm mất ví màu xanh', 'Nhặt được găng tay màu đỏ', 'Hãy đến phòng y tế'], a: 0, vi: '파란색 장갑을 주웠어요 = nhặt được găng tay xanh; 이름이 써 있어요 = có ghi tên', pv: 'Thông báo đồ thất lạc. Chúng tôi nhặt được găng tay màu xanh. Trong găng tay có ghi tên. Hãy đến trung tâm đồ thất lạc.' },
      { q: 'mc', ins: 'Nghe: người này để quên cái gì, ở đâu?', audio: '식당에 휴대폰을 놓고 온 것 같아요.', ch: ['Điện thoại, ở nhà hàng', 'Cái ví, ở nhà hàng', 'Điện thoại, trên cáp treo', 'Găng tay, ở nhà hàng'], a: 0, vi: '식당에 = ở nhà hàng; 휴대폰을 놓고 온 것 같아요 = hình như để quên điện thoại', pv: 'Hình như tôi để quên điện thoại ở nhà hàng.' },
      { q: 'type', w: 'jigap' },
      { q: 'dict', w: 'moyang' },
      { s: 'npc', ko: '다음부터는 조심하세요. 즐거운 시간 보내세요!', rom: 'daeumbuteoneun josimhaseyo. jeulgeoun sigan bonaeseyo!', vi: 'Lần sau cẩn thận nhé. Chúc bạn chơi vui!' },
      { r: [['정말 감사합니다! 안녕히 계세요.', 'jeongmal gamsahamnida! annyeonghi gyeseyo.', 'Cảm ơn chị nhiều! Tôi về đây ạ.'], ['네, 잃어버릴게요.', 'ne, ireobeorilgeyo.', 'Vâng, tôi sẽ làm mất.', 'Chị dặn cẩn thận, hãy cảm ơn và chào'], 'gaseyo'], ok: [0], h: 'Cảm ơn và chào chị khi bạn đi' }
    ]
  }
});

Object.assign(GRAMMAR, {
  g_giro: {
    r: 'ski', title: '-기로 했어요', mean: 'đã quyết định / đã hẹn nhau sẽ …',
    rows: [['스키 타러 오기로 했어요', 'seuki tareo ogiro haesseoyo', 'Đã hẹn đến trượt tuyết'], ['내일 같이 공부하기로 했어요', 'naeil gachi gongbuhagiro haesseoyo', 'Đã hẹn mai học cùng nhau'], ['담배를 끊기로 했어요', 'dambaereul kkeunkiro haesseoyo', 'Đã quyết định bỏ thuốc lá'], ['예약을 바꾸기로 했어요', 'yeyageul bakkugiro haesseoyo', 'Đã quyết định đổi lịch đặt'], ['뭐 하기로 했어요?', 'mwo hagiro haesseoyo?', 'Các bạn đã quyết định làm gì?']],
    text: 'Bỏ 다 của động từ rồi thêm 기로 했어요, không cần nhìn phụ âm cuối: 오다 → 오기로 했어요, 먹다 → 먹기로 했어요. Dùng khi kể một quyết định hay một lời hẹn đã có từ trước (của mình, hoặc mình với người khác). Khác -(으)려고 해요 đã học: -(으)려고 해요 mới là dự định trong đầu, -기로 했어요 là đã chốt. Quyết định không làm: -지 않기로 했어요.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '우리는 다음 주에 같이 (  ) 했어요.', ch: ['여행하기로', '여행하려고', '여행해서', '여행하기를'], a: 0, vi: 'Đã hẹn nhau → -기로 했어요', pv: 'Chúng tôi đã hẹn tuần sau (  ) cùng nhau.', chv: ['đi du lịch (đã hẹn)', 'định đi du lịch', 'đi du lịch rồi', 'sai: phải là 기로'] },
      { ins: '“Tôi đã quyết định học tiếng Hàn mỗi ngày” nói thế nào?', ch: ['매일 한국어를 공부하기로 했어요.', '매일 한국어를 공부했기로 해요.', '매일 한국어를 공부하기로 있어요.', '매일 한국어를 공부하러 했어요.'], a: 0, vi: 'Gốc động từ + 기로 했어요', chv: ['Tôi đã quyết định học tiếng Hàn mỗi ngày.', 'sai', 'sai: phải là 했어요', 'sai: -(으)러 đi với 가요 / 와요'] }
    ]
  },
  g_jusige: {
    r: 'ski', title: '-아/어 주시겠어요?', mean: '… giúp tôi được không ạ? (nhờ rất lịch sự)',
    rows: [['토요일로 바꿔 주시겠어요?', 'toyoillo bakkwo jusigesseoyo?', 'Đổi sang thứ Bảy giúp tôi được không ạ?'], ['사진 좀 찍어 주시겠어요?', 'sajin jom jjigeo jusigesseoyo?', 'Chụp giúp tôi tấm ảnh được không ạ?'], ['다시 한번 말해 주시겠어요?', 'dasi hanbeon malhae jusigesseoyo?', 'Nói lại giúp tôi một lần nữa được không ạ?'], ['천천히 말해 주시겠어요?', 'cheoncheonhi malhae jusigesseoyo?', 'Nói chậm giúp tôi được không ạ?'], ['문 좀 열어 주시겠어요?', 'mun jom yeoreo jusigesseoyo?', 'Mở cửa giúp tôi được không ạ?']],
    text: 'Động từ đổi như -아/어요, bỏ 요 rồi thêm 주시겠어요?: 바꾸다 → 바꿔요 → 바꿔 주시겠어요?, 찍다 → 찍어 주시겠어요? Lịch sự hơn -아/어 주세요 đã học, hay nói với người lạ, nhân viên, người lớn tuổi. Thêm 좀 cho mềm hơn: 사진 좀 찍어 주시겠어요? Người nghe đồng ý: 네, 그럴게요. hoặc 네, 알겠습니다.',
    drill: [
      { ins: 'Bạn nghe không rõ lời nhân viên. Bạn nói:', ch: ['다시 한번 말해 주시겠어요?', '다시 한번 말해 주셨어요?', '다시 한번 말하겠어요?', '다시 한번 말하지 마세요.'], a: 0, vi: 'Nhờ lịch sự → -아/어 주시겠어요?', chv: ['Anh nói lại giúp tôi được không ạ?', 'Anh đã nói lại giúp tôi à?', 'sai', 'Đừng nói lại.'] },
      { ins: 'Từ gốc 찍다 (chụp): “Chụp ảnh giúp tôi được không ạ?”', ch: ['사진 좀 찍어 주시겠어요?', '사진 좀 찍아 주시겠어요?', '사진 좀 찍 주시겠어요?', '사진 좀 찍어서 주시겠어요?'], a: 0, vi: '찍다 → 찍어요 → 찍어 주시겠어요?', chv: ['Chụp giúp tôi tấm ảnh được không ạ?', 'sai: 찍 có nguyên âm ㅣ → 어', 'sai: thiếu 어', 'sai'] }
    ]
  },
  g_neunde: {
    r: 'ski', title: '-(으)ㄴ데요 / -는데요', mean: 'mở lời nhẹ nhàng, nói hoàn cảnh để người kia hiểu',
    rows: [['스키를 빌리고 싶은데요', 'seukireul billigo sipeundeyo', 'Tôi muốn thuê ván ạ (rồi chờ người kia giúp)'], ['이 헬멧은 좀 큰데요', 'i helmeseun jom keundeyo', 'Mũ này hơi rộng ạ'], ['지금 비가 오는데요', 'jigeum biga oneundeyo', 'Giờ trời đang mưa đấy ạ'], ['저는 학생인데요', 'jeoneun haksaengindeyo', 'Tôi là sinh viên ạ'], ['초보인데 괜찮아요?', 'choboinde gwaenchanayo?', 'Tôi là người mới, có được không?']],
    text: 'Động từ: bỏ 다 rồi thêm 는데요 (오다 → 오는데요, 먹다 → 먹는데요). Tính từ: không có phụ âm cuối thêm ㄴ데요 (크다 → 큰데요), có phụ âm cuối thêm 은데요 (작다 → 작은데요); 있다 / 없다 dùng 는데요 (맛있는데요). Danh từ: 인데요. Đuôi này làm câu nghe mềm, chưa nói hết, để người nghe tự hiểu ý: 이 헬멧은 좀 큰데요 = mũ rộng (nên cho tôi cái khác). Giữa câu bỏ 요: 초보인데 괜찮아요? (tôi là người mới, có được không?).',
    drill: [
      { ins: 'Chọn từ đúng', ko: '이 신발은 좀 (  ). 더 큰 거 있어요?', ch: ['작은데요', '작는데요', '작아데요', '작고요'], a: 0, vi: 'Tính từ có phụ âm cuối → 은데요: 작은데요', pv: 'Đôi giày này hơi (  ). Có đôi to hơn không?', chv: ['chật ạ', 'sai: tính từ dùng 은데요', 'sai', 'chật và'] },
      { ins: 'Từ gốc 찾다 (tìm). Bạn mở lời với nhân viên: “Tôi đang tìm nhà vệ sinh ạ…”', ch: ['화장실을 찾는데요.', '화장실을 찾은데요.', '화장실을 찾아데요.', '화장실을 찾는데요?'], a: 0, vi: 'Động từ → 는데요: 찾는데요', chv: ['Tôi đang tìm nhà vệ sinh ạ.', 'sai: động từ dùng 는데요', 'sai', 'Bạn đang tìm nhà vệ sinh à? (hỏi lại)'] }
    ]
  },
  g_julal: {
    r: 'ski', title: '-(으)ㄹ 줄 알아요 / 몰라요', mean: 'biết / không biết (cách) làm …',
    rows: [['스키 탈 줄 알아요?', 'seuki tal jul arayo?', 'Bạn có biết trượt tuyết không?'], ['탈 줄 몰라요', 'tal jul mollayo', 'Tôi không biết trượt'], ['김치를 만들 줄 알아요', 'gimchireul mandeul jul arayo', 'Tôi biết làm kimchi'], ['한글을 읽을 줄 알아요', 'hangeureul ilgeul jul arayo', 'Tôi biết đọc chữ Hàn'], ['운전할 줄 몰라요', 'unjeonhal jul mollayo', 'Tôi không biết lái xe']],
    text: 'Bỏ 다: không có phụ âm cuối thì thêm ㄹ 줄 알아요 (타다 → 탈 줄 알아요), có phụ âm cuối thì thêm 을 줄 알아요 (읽다 → 읽을 줄 알아요); gốc tận cùng ㄹ chỉ thêm 줄 알아요 (만들다 → 만들 줄 알아요). Không biết: đổi 알아요 thành 몰라요. Nói về kỹ năng, cách làm đã học được. Gần nghĩa với -(으)ㄹ 수 있어요 đã học, nhưng -(으)ㄹ 수 있어요 còn nói “có thể” vì hoàn cảnh (hôm nay rảnh nên có thể đi).',
    drill: [
      { ins: 'Chọn từ đúng', ko: '저는 수영할 (  ) 몰라요. 그래서 바다에 안 들어가요.', ch: ['줄', '수', '것', '적'], a: 0, vi: 'Không biết cách → -(으)ㄹ 줄 몰라요', pv: 'Tôi không biết bơi. Vì vậy tôi không xuống biển.', chv: ['(biết) cách', 'khả năng', 'việc', 'lần (đã từng)'] },
      { ins: 'Từ gốc 읽다 (đọc): “Bạn biết đọc chữ Hàn không?”', ch: ['한글을 읽을 줄 알아요?', '한글을 읽 줄 알아요?', '한글을 읽는 줄 알아요?', '한글을 읽을 줄 있어요?'], a: 0, vi: '읽 có phụ âm cuối → 읽을 줄 알아요', chv: ['Bạn biết đọc chữ Hàn không?', 'sai: thiếu 을', 'sai', 'sai: phải là 알아요'] }
    ]
  },
  g_ji: {
    r: 'ski', title: '-(으)ㄴ 지 + thời gian + 됐어요', mean: 'đã … được (bao lâu) rồi',
    rows: [['다친 지 한 시간 됐어요', 'dachin ji han sigan dwaesseoyo', 'Bị thương được một tiếng rồi'], ['한국에 온 지 일 년 됐어요', 'hanguge on ji il nyeon dwaesseoyo', 'Tôi đến Hàn Quốc được một năm rồi'], ['한국어를 배운 지 석 달 됐어요', 'hangugeoreul baeun ji seok dal dwaesseoyo', 'Tôi học tiếng Hàn được ba tháng rồi'], ['밥을 먹은 지 얼마 안 됐어요', 'babeul meogeun ji eolma an dwaesseoyo', 'Tôi mới ăn cơm xong chưa lâu'], ['아픈 지 얼마나 됐어요?', 'apeun ji eolmana dwaesseoyo?', 'Bạn đau được bao lâu rồi?']],
    text: 'Bỏ 다: không có phụ âm cuối thì thêm ㄴ 지 (오다 → 온 지), có phụ âm cuối thì thêm 은 지 (먹다 → 먹은 지); gốc tận cùng ㄹ thì mất ㄹ rồi thêm ㄴ 지 (살다 → 산 지). Sau đó là khoảng thời gian + 됐어요 (cũng nói 지났어요). Đếm từ lúc việc đó xảy ra đến bây giờ. Hỏi: 얼마나 됐어요? (được bao lâu rồi?). Khác 동안 đã học: 동안 là làm suốt một quãng, -(으)ㄴ 지 là tính từ lúc bắt đầu.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '서울에 (  ) 지 두 달 됐어요.', ch: ['온', '오는', '올', '와서'], a: 0, vi: '오다 → 온 지', pv: 'Tôi (  ) Seoul được hai tháng rồi.', chv: ['đến (đã đến)', 'đang đến', 'sẽ đến', 'đến rồi'] },
      { ins: '“Tôi học tiếng Hàn được một năm rồi” nói thế nào?', ch: ['한국어를 배운 지 일 년 됐어요.', '한국어를 배운 지 일 년 있어요.', '한국어를 배우는 지 일 년 됐어요.', '한국어를 일 년 동안 배운 지 됐어요.'], a: 0, vi: '배우다 → 배운 지 + 일 년 됐어요', chv: ['Tôi học tiếng Hàn được một năm rồi.', 'sai: phải là 됐어요', 'sai: phải là 배운 지', 'sai'] }
    ]
  },
  g_myeonandwae: {
    r: 'ski', title: '-(으)면 안 돼요', mean: 'không được …',
    rows: [['스키를 타면 안 돼요', 'seukireul tamyeon an dwaeyo', 'Không được trượt tuyết'], ['여기에서 사진을 찍으면 안 돼요', 'yeogieseo sajineul jjigeumyeon an dwaeyo', 'Ở đây không được chụp ảnh'], ['뜨거운 물로 샤워하면 안 돼요', 'tteugeoun mullo syawohamyeon an dwaeyo', 'Không được tắm nước nóng'], ['술을 마시면 안 돼요', 'sureul masimyeon an dwaeyo', 'Không được uống rượu'], ['들어가면 안 돼요?', 'deureogamyeon an dwaeyo?', 'Vào trong không được à?']],
    text: 'Ghép -(으)면 đã học với 안 돼요: không có phụ âm cuối thì thêm 면 안 돼요 (타다 → 타면 안 돼요), có phụ âm cuối thì thêm 으면 안 돼요 (찍다 → 찍으면 안 돼요), gốc ㄹ chỉ thêm 면 (놀다 → 놀면 안 돼요). Nghĩa là “nếu làm thì không ổn” = cấm, không được phép. Ngược lại với -아/어도 돼요 đã học (làm cũng được). Nói với người khác nhẹ hơn thì dùng -지 마세요 (đừng …).',
    drill: [
      { ins: 'Bác sĩ dặn: “Hôm nay không được uống rượu”', ch: ['오늘은 술을 마시면 안 돼요.', '오늘은 술을 마셔도 돼요.', '오늘은 술을 마시면 돼요.', '오늘은 술을 마시고 안 돼요.'], a: 0, vi: 'Cấm → -(으)면 안 돼요', chv: ['Hôm nay không được uống rượu.', 'Hôm nay uống rượu cũng được.', 'Hôm nay uống rượu là được.', 'sai'] },
      { ins: 'Chọn từ đúng', ko: '박물관 안에서 음식을 (  ) 안 돼요.', ch: ['먹으면', '먹면', '먹어도', '먹고'], a: 0, vi: '먹 có phụ âm cuối → 먹으면 안 돼요', pv: 'Trong bảo tàng không được ăn đồ ăn.', chv: ['nếu ăn', 'sai: thiếu 으', 'ăn cũng', 'ăn và'] }
    ]
  },
  g_geotgata: {
    r: 'ski', title: '-(으)ㄴ / -는 것 같아요', mean: 'hình như …, có lẽ …',
    rows: [['리프트에 놓고 온 것 같아요', 'ripeuteue noko on geot gatayo', 'Hình như tôi để quên trên cáp treo (đã xảy ra)'], ['밖에 눈이 오는 것 같아요', 'bakke nuni oneun geot gatayo', 'Hình như ngoài trời đang có tuyết'], ['이 지갑이 제 것 같아요', 'i jigabi je geot gatayo', 'Hình như cái ví này là của tôi'], ['저 사람이 선생님인 것 같아요', 'jeo sarami seonsaengnimin geot gatayo', 'Hình như người kia là thầy giáo'], ['이 옷이 좀 작은 것 같아요', 'i osi jom jageun geot gatayo', 'Hình như cái áo này hơi chật']],
    text: 'Đoán điều mình không chắc. Việc đã xảy ra: động từ + (으)ㄴ 것 같아요 (오다 → 온 것 같아요, 잃어버리다 → 잃어버린 것 같아요). Việc đang xảy ra: động từ + 는 것 같아요 (오다 → 오는 것 같아요). Tính từ: (으)ㄴ 것 같아요 (작다 → 작은 것 같아요). Danh từ: 인 것 같아요. Người Hàn hay dùng đuôi này để nói ý mình cho mềm, không quả quyết. Gần với -겠어요 đã học, nhưng -겠어요 là đoán ngay lúc nhìn thấy.',
    drill: [
      { ins: 'Bạn không tìm thấy chìa khoá, nghĩ là đã để quên ở nhà. Bạn nói:', ch: ['집에 놓고 온 것 같아요.', '집에 놓고 오는 것 같아요.', '집에 놓고 올 것 같았어요.', '집에 놓고 와 보여요.'], a: 0, vi: 'Đoán chuyện đã xảy ra → -(으)ㄴ 것 같아요', chv: ['Hình như tôi để quên ở nhà.', 'Hình như tôi đang để quên ở nhà. (sai thì)', 'sai', 'sai'] },
      { ins: 'Chọn từ đúng', ko: '창문 밖이 하얘요. 눈이 (  ) 것 같아요.', ch: ['오는', '온', '와서', '오고'], a: 0, vi: 'Đang xảy ra → 오는 것 같아요', pv: 'Ngoài cửa sổ trắng xoá. Hình như tuyết đang (  ).', chv: ['đang rơi', 'đã rơi', 'rơi rồi', 'rơi và'] }
    ]
  },
  g_aisseo: {
    r: 'ski', title: '-아/어 있어요', mean: 'đang ở trạng thái … (kết quả còn nguyên)',
    rows: [['신분증이 들어 있어요', 'sinbunjeungi deureo isseoyo', 'Giấy tờ đang nằm trong đó'], ['이름이 써 있어요', 'ireumi sseo isseoyo', 'Có ghi tên'], ['문이 열려 있어요', 'muni yeollyeo isseoyo', 'Cửa đang mở'], ['의자에 앉아 있어요', 'uijae anja isseoyo', 'Đang ngồi trên ghế'], ['눈이 쌓여 있어요', 'nuni ssayeo isseoyo', 'Tuyết đang phủ dày']],
    text: 'Động từ đổi như -아/어요, bỏ 요 rồi thêm 있어요: 앉다 → 앉아요 → 앉아 있어요, 들다 → 들어 있어요. Nói một việc đã xong rồi mà kết quả vẫn còn: đã ngồi xuống và vẫn đang ngồi, đã viết và chữ vẫn còn đó. Khác -고 있어요 đã học: -고 있어요 là việc đang làm dở (앉고 있어요 = đang ngồi xuống), -아/어 있어요 là trạng thái sau khi làm xong. Hay đi với động từ không có tân ngữ: 열리다 (mở ra), 쌓이다 (chất lên), 서다 (đứng).',
    drill: [
      { ins: 'Chọn từ đúng', ko: '가방 안에 책이 (  ).', ch: ['들어 있어요', '들고 있어요', '들어 봐요', '들어가요'], a: 0, vi: 'Trạng thái đang nằm bên trong → 들어 있어요', pv: 'Trong cặp (  ) sách.', chv: ['có (đang nằm trong)', 'đang cầm', 'thử nghe xem', 'đi vào'] },
      { ins: 'Bạn thấy cửa vẫn mở. Bạn nói:', ch: ['문이 열려 있어요.', '문이 열리고 있어요.', '문이 열려 봤어요.', '문이 열면 있어요.'], a: 0, vi: 'Trạng thái còn nguyên → -아/어 있어요', chv: ['Cửa đang mở.', 'Cửa đang từ từ mở ra.', 'sai', 'sai'] }
    ]
  }
});

TESTS.ski = [
  { sec: 'nghe', audio: '몇 분이세요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['세 명이에요.', '세 시예요.', '네, 세 개 있어요.', '삼 층이에요.'], a: 0, vi: '몇 분 = mấy người (lịch sự) → trả lời số người.', pv: 'Mấy người ạ?', chv: ['Ba người ạ.', 'Ba giờ.', 'Vâng, có ba cái.', 'Tầng ba.'] },
  { sec: 'nghe', audio: '스키 탈 줄 알아요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['아니요, 탈 줄 몰라요.', '네, 스키예요.', '아니요, 안 빌렸어요.', '스키장에 가요.'], a: 0, vi: 'Hỏi -(으)ㄹ 줄 알아요? → trả lời biết / không biết.', pv: 'Bạn có biết trượt tuyết không?', chv: ['Không, tôi không biết trượt.', 'Vâng, là ván trượt.', 'Không, tôi không thuê.', 'Tôi đi khu trượt tuyết.'] },
  { sec: 'nghe', audio: '언제 다쳤어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['다친 지 두 시간 됐어요.', '발목을 다쳤어요.', '병원에 갈 거예요.', '두 번 다쳤어요.'], a: 0, vi: 'Hỏi 언제 → trả lời thời gian.', pv: 'Bạn bị thương lúc nào?', chv: ['Tôi bị thương được hai tiếng rồi.', 'Tôi bị thương ở cổ chân.', 'Tôi sẽ đi bệnh viện.', 'Tôi bị thương hai lần.'] },
  { sec: 'nghe', audio: '날짜를 바꿔 주시겠어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['네, 언제로 바꿔 드릴까요?', '네, 날짜예요.', '아니요, 안 바꿨어요.', '날짜가 좋아요.'], a: 0, vi: 'Được nhờ đổi ngày → đồng ý và hỏi đổi sang khi nào.', pv: 'Đổi ngày giúp tôi được không ạ?', chv: ['Vâng, tôi đổi sang khi nào ạ?', 'Vâng, là ngày.', 'Không, tôi không đổi.', 'Ngày đẹp.'] },
  { sec: 'nghe', audio: '어디에서 잃어버렸어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['버스에 놓고 온 것 같아요.', '지갑을 잃어버렸어요.', '까만색이에요.', '네, 찾았어요.'], a: 0, vi: 'Hỏi 어디에서 → trả lời nơi chốn.', pv: 'Bạn làm mất ở đâu?', chv: ['Hình như tôi để quên trên xe buýt.', 'Tôi làm mất ví.', 'Màu đen.', 'Vâng, tôi tìm thấy rồi.'] },
  { sec: 'nghe', audio: '이번 겨울 방학에 친구들하고 평창에 가기로 했어요. 스키를 타고 눈사람도 만들 거예요.', ins: 'Người này đã quyết định làm gì?', ch: ['Đi Pyeongchang với bạn vào kỳ nghỉ đông', 'Đi biển vào kỳ nghỉ hè', 'Ở nhà nghỉ ngơi', 'Một mình đi Seoul'], a: 0, vi: '겨울 방학에 평창에 가기로 했어요 = đã quyết định kỳ nghỉ đông đi Pyeongchang', pv: 'Kỳ nghỉ đông này tôi đã hẹn với các bạn đi Pyeongchang. Chúng tôi sẽ trượt tuyết và đắp cả người tuyết.' },
  { sec: 'đọc', ko: '스키장 안내\n리프트: 오전 8시 ~ 오후 10시\n초보 슬로프에서는 스노보드를 타면 안 돼요.', ins: 'Câu nào đúng?', ch: ['Ở dốc cho người mới không được đi snowboard', 'Cáp treo chạy từ 10 giờ sáng', 'Ở dốc cho người mới được đi snowboard', 'Cáp treo dừng lúc 8 giờ tối'], a: 0, vi: '스노보드를 타면 안 돼요 = không được đi snowboard.', pv: 'Hướng dẫn khu trượt tuyết. Cáp treo: 8 giờ sáng ~ 10 giờ tối. Ở dốc cho người mới không được đi snowboard.' },
  { sec: 'đọc', ko: '가: 이 신발은 좀 작은데요.\n나: 그럼 더 (    ) 거 드릴까요?', ins: 'Chọn từ điền vào chỗ trống.', ch: ['큰', '작은', '짧은', '싼'], a: 0, vi: 'Giày chật → đưa đôi to hơn.', pv: 'A: Đôi giày này hơi chật ạ.  B: Vậy tôi đưa đôi (  ) hơn nhé?', chv: ['to', 'nhỏ', 'ngắn', 'rẻ'] },
  { sec: 'đọc', ko: '가: 어디가 아파요?\n나: 넘어져서 발목이 (    ).', ins: 'Chọn từ điền vào chỗ trống.', ch: ['부었어요', '주웠어요', '빌렸어요', '취소했어요'], a: 0, vi: 'Ngã → cổ chân sưng.', pv: 'A: Bạn đau ở đâu?  B: Tôi bị ngã nên cổ chân (  ).', chv: ['bị sưng', 'nhặt được', 'đã mượn', 'đã huỷ'] },
  { sec: 'đọc', ko: '가방 안에 책하고 필통이 들어 있어요. 가방 위에는 제 이름이 써 있어요.', ins: 'Câu nào đúng?', ch: ['Trên cặp có ghi tên người viết', 'Trong cặp có cái ví', 'Cặp không có tên', 'Trong cặp chỉ có sách'], a: 0, vi: '가방 위에는 제 이름이 써 있어요 = trên cặp có ghi tên tôi.', pv: 'Trong cặp có sách và hộp bút. Trên cặp có ghi tên tôi.' }
];

Object.assign(NPCS, {
  hwang: { name: 'Bà Hwang', ko: '펜션 주인 황 할머니', topic: 'pension' },
  woojin: { name: 'Anh Woojin', ko: '장비 대여점 직원 우진', topic: 'rental' },
  moon: { name: 'Bác sĩ Moon', ko: '의무실 의사 문', topic: 'clinic' },
  eunji: { name: 'Chị Eunji', ko: '분실물 센터 직원 은지', topic: 'lost' },
  baek: { name: 'Thầy Baek', ko: '스키 강사 백', topic: 'test' }
});

QUEST.done_campus = { text: 'Bạn đã học xong TOPIK 1! Đi tàu lên Pyeongchang để bắt đầu TOPIK 2', npc: null };
Object.assign(QUEST, {
  pension: { text: 'Đặt phòng ở nhà nghỉ Hoa Tuyết của bà Hwang', npc: 'hwang' },
  rental: { text: 'Thuê đồ trượt tuyết ở tiệm của anh Woojin', npc: 'woojin' },
  clinic: { text: 'Đến phòng y tế gặp bác sĩ Moon', npc: 'moon' },
  lost: { text: 'Tìm lại đồ ở trung tâm đồ thất lạc với chị Eunji', npc: 'eunji' },
  test_ski: { text: 'Thi thử với thầy Baek ở chân dốc trượt', npc: 'baek' },
  done_ski: { text: 'Vùng tiếp theo của TOPIK 2 sẽ mở ở bản sau. Ôn từ và ngữ pháp trong Sổ từ nhé', npc: null }
});

TEST_INTRO.ski = [
  { s: 'npc', ko: '반가워요. 저는 스키 강사 백이에요.', rom: 'bangawoyo. jeoneun seuki gangsa baegieyo.', vi: 'Chào bạn. Tôi là Baek, thầy dạy trượt tuyết.' },
  { s: 'npc', ko: '토픽 2급 첫 번째 시험이에요. 천천히 잘 들어 보세요!', rom: 'topik igeup cheot beonjjae siheomieyo. cheoncheonhi jal deureo boseyo!', vi: 'Đây là bài thi đầu tiên của TOPIK cấp 2. Nghe thật kỹ nhé! 6 câu nghe, 4 câu đọc, giống đề TOPIK I.' }
];
