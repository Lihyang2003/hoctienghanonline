// Hàn Du Ký — Vùng 19: Bãi biển Gwangalli (Busan) (TOPIK 3, vùng 4). Lễ hội pháo hoa, cổ vũ bóng chày, khiếu nại ở khách sạn, an toàn khi tắm biển
REGIONS.gwangalli = { n: 19, lv: 3, name: 'Bãi biển Gwangalli', ko: '광안리 해수욕장', short: 'Gwangalli', topics: ['fireworks', 'baseball', 'complaint', 'safety'], test: 'yachtchoi', explore: 'gwangallibeach', spawn: [130, 640] };
REGION_ORDER.push('gwangalli');
Object.assign(TOPIC_NAME, { fireworks: 'Lễ hội pháo hoa', baseball: 'Cổ vũ bóng chày', complaint: 'Khiếu nại ở khách sạn', safety: 'An toàn khi tắm biển', gwangallibeach: 'Khám phá Gwangalli' });
Object.assign(TOPIC_KO, { fireworks: '불꽃축제', baseball: '야구 응원', complaint: '불만과 항의', safety: '물놀이 안전', gwangallibeach: '광안리' });

Object.assign(W, {
  // ── Lễ hội pháo hoa ──
  bulkkot: { ko: '불꽃', rom: 'bulkkot', vi: 'Pháo hoa, tia lửa (불꽃이 터지다 = pháo hoa nổ bung)', t: 'fireworks', ic: 'i:sparkburst' },
  yagyeong: { ko: '야경', rom: 'yagyeong', vi: 'Cảnh đêm (야경이 아름답다 = cảnh đêm đẹp)', t: 'fireworks', ic: 'i:nightview' },
  inpa: { ko: '인파', rom: 'inpa', vi: 'Đám đông, biển người', t: 'fireworks', ic: 'i:throng' },
  honjap: { ko: '혼잡하다', rom: 'honjapada', vi: 'Đông đúc, chen chúc', t: 'fireworks', ic: 'i:congested' },
  myeongdang: { ko: '명당', rom: 'myeongdang', vi: 'Chỗ đẹp nhất, vị trí đắc địa (để ngồi xem)', t: 'fireworks', ic: 'i:bestspot' },
  jarimatda: { ko: '자리를 맡다', rom: 'jarireul matda', vi: 'Giữ chỗ (ngồi sẵn hoặc để đồ để giữ chỗ)', t: 'fireworks', ic: 'i:savespot' },
  dotjari: { ko: '돗자리', rom: 'dotjari', vi: 'Chiếu trải ngồi (mang đi dã ngoại)', t: 'fireworks', ic: 'i:mat' },
  gamtan: { ko: '감탄', rom: 'gamtan', vi: 'Sự trầm trồ, thán phục (감탄해요)', t: 'fireworks', ic: 'i:wow' },
  tongje: { ko: '통제', rom: 'tongje', vi: 'Sự kiểm soát; cấm lưu thông (교통 통제 = cấm đường)', t: 'fireworks', ic: 'i:roadblock' },
  s_bulkkot: { ko: '해마다 가을이 되면 광안리에서 불꽃축제가 열려요.', rom: 'haemada gaeuri doemyeon gwangallieseo bulkkotchukjega yeollyeoyo.', vi: 'Năm nào cứ đến mùa thu là ở Gwangalli lại có lễ hội pháo hoa.', t: 'fireworks' },
  s_jana: { ko: '작년에도 사람이 정말 많았잖아요.', rom: 'jangnyeonedo sarami jeongmal manatjanayo.', vi: 'Năm ngoái cũng đông người lắm mà.', t: 'fireworks' },
  s_jana2: { ko: '불꽃놀이는 저녁 8시에 시작하잖아요.', rom: 'bulkkonnorineun jeonyeok yeodeolsie sijakajanayo.', vi: 'Pháo hoa bắt đầu lúc 8 giờ tối mà.', t: 'fireworks' },
  s_tenikka: { ko: '제가 자리를 맡고 있을 테니까 음료수 좀 사 오세요.', rom: 'jega jarireul matgo isseul tenikka eumnyosu jom sa oseyo.', vi: 'Tôi sẽ ngồi giữ chỗ, anh đi mua ít đồ uống nhé.', t: 'fireworks' },
  s_tenikka2: { ko: '사람이 많을 테니까 다음에도 지하철을 타고 오세요.', rom: 'sarami maneul tenikka daeumedo jihacheoreul tago oseyo.', vi: 'Chắc sẽ đông người lắm, nên lần sau bạn cũng đi tàu điện ngầm đến nhé.', t: 'fireworks' },
  s_tongje: { ko: '축제 날에는 오후부터 해변 도로가 통제돼요.', rom: 'chukje nareneun ohubuteo haebyeon doroga tongjedwaeyo.', vi: 'Vào ngày lễ hội, đường ven biển bị cấm lưu thông từ buổi chiều.', t: 'fireworks' },

  // ── Cổ vũ bóng chày ──
  yagujang: { ko: '야구장', rom: 'yagujang', vi: 'Sân bóng chày', t: 'baseball', ic: 'i:ballpark' },
  yeolgwang: { ko: '열광하다', rom: 'yeolgwanghada', vi: 'Cuồng nhiệt, phấn khích tột độ', t: 'baseball', ic: 'i:frenzy' },
  tusu: { ko: '투수', rom: 'tusu', vi: 'Cầu thủ ném bóng (bóng chày)', t: 'baseball', ic: 'i:pitcher' },
  taja: { ko: '타자', rom: 'taja', vi: 'Cầu thủ đánh bóng (bóng chày)', t: 'baseball', ic: 'i:batter' },
  homeon: { ko: '홈런', rom: 'homeon', vi: 'Cú home run (đánh bóng bay ra khỏi sân, ghi điểm ngay)', t: 'baseball', ic: 'i:homerun' },
  eungwonga: { ko: '응원가', rom: 'eungwonga', vi: 'Bài hát cổ vũ', t: 'baseball', ic: 'i:cheersong' },
  gwanjung: { ko: '관중', rom: 'gwanjung', vi: 'Khán giả (ở sân vận động, trận đấu)', t: 'baseball', ic: 'i:spectators' },
  yeokjeon: { ko: '역전', rom: 'yeokjeon', vi: 'Sự lội ngược dòng (역전해요 = lội ngược dòng)', t: 'baseball', ic: 'i:comeback' },
  mogswida: { ko: '목이 쉬다', rom: 'mogi swida', vi: 'Bị khàn giọng', t: 'baseball', ic: 'i:hoarse' },
  s_yagujang: { ko: '부산 사람들은 야구를 정말 좋아해서 야구장이 늘 시끌벅적해요.', rom: 'busan saramdeureun yagureul jeongmal joahaeseo yagujangi neul sikkeulbeokjeokaeyo.', vi: 'Người Busan rất mê bóng chày nên sân bóng lúc nào cũng náo nhiệt.', t: 'baseball' },
  s_ttaemada: { ko: '우리 팀 타자가 홈런을 칠 때마다 다 같이 응원가를 불러요.', rom: 'uri tim tajaga homeoneul chil ttaemada da gachi eungwongareul bulleoyo.', vi: 'Mỗi khi cầu thủ đội mình đánh được home run, mọi người lại cùng hát bài cổ vũ.', t: 'baseball' },
  s_ttaemada2: { ko: '한국 친구를 만날 때마다 야구 이야기를 들어요.', rom: 'hanguk chingureul mannal ttaemada yagu iyagireul deureoyo.', vi: 'Mỗi lần gặp bạn người Hàn, tôi đều nghe chuyện bóng chày.', t: 'baseball' },
  s_dabomyeon: { ko: '같이 응원하다 보면 모르는 사람하고도 친구가 돼요.', rom: 'gachi eungwonhada bomyeon moreuneun saramhagodo chinguga dwaeyo.', vi: 'Cứ cổ vũ cùng nhau thì người lạ cũng thành bạn.', t: 'baseball' },
  s_dabomyeon2: { ko: '규칙을 잘 몰라도 자꾸 보다 보면 재미있어질 거예요.', rom: 'gyuchigeul jal mollado jakku boda bomyeon jaemiisseojil geoyeyo.', vi: 'Dù chưa rành luật, cứ xem nhiều thì sẽ thấy hay thôi.', t: 'baseball' },
  s_yeokjeon: { ko: '9회 말에 역전해서 우리 팀이 이겼어요!', rom: 'guhoe mare yeokjeonhaeseo uri timi igyeosseoyo!', vi: 'Cuối hiệp 9 lội ngược dòng, đội mình thắng rồi!', t: 'baseball' },

  // ── Khiếu nại ở khách sạn ──
  gaeksil: { ko: '객실', rom: 'gaeksil', vi: 'Phòng khách sạn (phòng cho khách ở)', t: 'complaint', ic: 'i:hotelroom' },
  badajeonmang: { ko: '바다 전망', rom: 'bada jeonmang', vi: 'View biển, tầm nhìn ra biển (전망 = tầm nhìn)', t: 'complaint', ic: 'i:seaview' },
  bulman: { ko: '불만', rom: 'bulman', vi: 'Sự không hài lòng, bất mãn (불만이 있다)', t: 'complaint', ic: 'i:complain' },
  hangui: { ko: '항의', rom: 'hangui', vi: 'Sự phản đối, khiếu nại (항의해요)', t: 'complaint', ic: 'i:protest' },
  naeyeok: { ko: '예약 내역', rom: 'yeyak naeyeok', vi: 'Chi tiết đặt chỗ (내역 = chi tiết, danh sách)', t: 'complaint', ic: 'i:bookinfo' },
  chaegimja: { ko: '책임자', rom: 'chaegimja', vi: 'Người phụ trách, người chịu trách nhiệm', t: 'complaint', ic: 'i:manager' },
  eopgeureideu: { ko: '업그레이드', rom: 'eopgeureideu', vi: 'Nâng hạng (phòng, ghế) (업그레이드해요)', t: 'complaint', ic: 'i:upgrade' },
  bosang: { ko: '보상', rom: 'bosang', vi: 'Sự bồi thường (보상해요; 보상으로 = để bồi thường)', t: 'complaint', ic: 'i:compensate' },
  yogu: { ko: '요구하다', rom: 'yoguhada', vi: 'Yêu cầu, đòi hỏi', t: 'complaint', ic: 'i:demand' },
  s_bulman: { ko: '예약한 방은 바다 전망인데 창밖에 건물밖에 안 보여요.', rom: 'yeyakan bangeun bada jeonmanginde changbakke geonmulbakke an boyeoyo.', vi: 'Phòng tôi đặt là view biển, mà nhìn ra cửa sổ chỉ thấy toà nhà.', t: 'complaint' },
  s_nyago: { ko: '아까 다른 손님도 왜 바다가 안 보이냐고 물어보셨어요.', rom: 'akka dareun sonnimdo wae badaga an boinyago mureobosyeosseoyo.', vi: 'Lúc nãy một vị khách khác cũng hỏi sao không thấy biển.', t: 'complaint' },
  s_nyago2: { ko: '친구분이 조식은 몇 시부터냐고 물어보셨어요. 아침 7시부터예요.', rom: 'chingubuni josigeun myeot sibuteonyago mureobosyeosseoyo. achim ilgopsibuteoyeyo.', vi: 'Bạn của quý khách hỏi bữa sáng bắt đầu từ mấy giờ. Từ 7 giờ sáng ạ.', t: 'complaint' },
  s_rago: { ko: '책임자가 손님 방을 바꿔 드리라고 했어요.', rom: 'chaegimjaga sonnim bangeul bakkwo deurirago haesseoyo.', vi: 'Người phụ trách bảo tôi đổi phòng cho quý khách.', t: 'complaint' },
  s_rago2: { ko: '직원이 로비에서 잠깐 기다리라고 했어요.', rom: 'jigwoni robieseo jamkkan gidarirago haesseoyo.', vi: 'Nhân viên bảo (bạn tôi) chờ một lát ở sảnh.', t: 'complaint' },
  s_bosang: { ko: '불편을 드려서 죄송합니다. 보상으로 조식을 무료로 드릴게요.', rom: 'bulpyeoneul deuryeoseo joesonghamnida. bosangeuro josigeul muryoro deurilgeyo.', vi: 'Xin lỗi vì đã làm quý khách bất tiện. Để bồi thường, chúng tôi xin tặng bữa sáng miễn phí.', t: 'complaint' },

  // ── An toàn khi tắm biển ──
  gujoyowon: { ko: '구조 요원', rom: 'gujo yowon', vi: 'Nhân viên cứu hộ (인명 구조 요원 = nhân viên cứu người)', t: 'safety', ic: 'i:rescuer' },
  mullori: { ko: '물놀이', rom: 'mullori', vi: 'Vui chơi dưới nước (tắm biển, bơi, té nước)', t: 'safety', ic: 'i:waterplay' },
  junbiundong: { ko: '준비 운동', rom: 'junbi undong', vi: 'Khởi động (trước khi bơi, chơi thể thao)', t: 'safety', ic: 'i:warmup' },
  ipsugeumji: { ko: '입수 금지', rom: 'ipsu geumji', vi: 'Cấm xuống nước (입수 = xuống nước)', t: 'safety', ic: 'i:noswim' },
  susim: { ko: '수심', rom: 'susim', vi: 'Độ sâu của nước (수심이 깊다 = nước sâu)', t: 'safety', ic: 'i:depth' },
  gumyeongjokki: { ko: '구명조끼', rom: 'gumyeongjokki', vi: 'Áo phao', t: 'safety', ic: 'i:lifejacket' },
  haepari: { ko: '해파리', rom: 'haepari', vi: 'Con sứa (해파리에 쏘이다 = bị sứa đốt)', t: 'safety', ic: 'i:jellyfish' },
  eunggeup: { ko: '응급처치', rom: 'eunggeupcheochi', vi: 'Sơ cứu', t: 'safety', ic: 'i:aidkit' },
  jwiganada: { ko: '쥐가 나다', rom: 'jwiga nada', vi: 'Bị chuột rút (다리에 쥐가 나다 = chân bị chuột rút)', t: 'safety', ic: 'i:cramp' },
  s_mullori: { ko: '물놀이를 하기 전에는 꼭 준비 운동을 하세요.', rom: 'mullorireul hagi jeoneneun kkok junbi undongeul haseyo.', vi: 'Trước khi chơi dưới nước, nhất định phải khởi động nhé.', t: 'safety' },
  s_geureonji: { ko: '오늘은 바람이 세서 그런지 파도가 높아요.', rom: 'oneureun barami seseo geureonji padoga nopayo.', vi: 'Hôm nay chắc tại gió mạnh nên sóng cao.', t: 'safety' },
  s_geureonji2: { ko: '물이 차가워서 그런지 수영하는 사람이 별로 없네요.', rom: 'muri chagawoseo geureonji suyeonghaneun sarami byeollo eomneyo.', vi: 'Chắc tại nước lạnh nên không có mấy người bơi nhỉ.', t: 'safety' },
  s_jigeuraeyo: { ko: '깊은 곳에 들어가려면 구명조끼를 입지 그래요?', rom: 'gipeun gose deureogaryeomyeon gumyeongjokkireul ipji geuraeyo?', vi: 'Nếu muốn ra chỗ sâu thì sao bạn không mặc áo phao vào?', t: 'safety' },
  s_jigeuraeyo2: { ko: '그렇게 피곤하면 그늘에서 좀 쉬지 그래요?', rom: 'geureoke pigonhamyeon geuneureseo jom swiji geuraeyo?', vi: 'Mệt thế thì sao anh không nghỉ chút trong bóng râm?', t: 'safety' },
  s_haepari: { ko: '해파리에 쏘이면 바로 구조 요원에게 알리세요.', rom: 'haeparie ssoimyeon baro gujo yowonege alliseyo.', vi: 'Nếu bị sứa đốt thì báo ngay cho nhân viên cứu hộ.', t: 'safety' },

  // ── Khám phá Gwangalli ──
  l_gwangalli: { ko: '광안리 해수욕장', rom: 'gwangalli haesuyokjang', vi: 'Bãi biển Gwangalli ở Busan: bãi cát dài, tối nhìn ra cầu Gwangan sáng đèn', t: 'gwangallibeach' },
  l_gwangandaegyo: { ko: '광안대교', rom: 'gwangandaegyo', vi: 'Cầu Gwangan: cầu treo hai tầng bắc qua vịnh, ban đêm đèn đổi màu', t: 'gwangallibeach' },
  l_droneshow: { ko: '드론 쇼', rom: 'deuron syo', vi: 'Màn trình diễn drone: tối thứ bảy hàng trăm drone sáng đèn vẽ hình trên trời', t: 'gwangallibeach' },
  l_yacht: { ko: '요트 선착장', rom: 'yoteu seonchakjang', vi: 'Bến du thuyền (선착장 = bến tàu thuyền)', t: 'gwangallibeach' },
  l_hoesenteo: { ko: '민락 회센터', rom: 'millak hoesenteo', vi: 'Chợ cá sống Millak: chọn cá ở tầng dưới, lên tầng trên ăn gỏi cá (회)', t: 'gwangallibeach' },
  l_busking: { ko: '버스킹 무대', rom: 'beoseuking mudae', vi: 'Sân khấu hát rong (버스킹 = biểu diễn trên đường phố)', t: 'gwangallibeach' },
  l_oceanview: { ko: '오션뷰 카페', rom: 'osyeonbyu kape', vi: 'Quán cà phê nhìn ra biển (ocean view)', t: 'gwangallibeach' },
  l_chimaek: { ko: '치맥', rom: 'chimaek', vi: 'Gà rán ăn kèm bia (치킨 + 맥주), món hay ăn khi xem bóng chày', t: 'gwangallibeach' },
  l_moraejogak: { ko: '모래 조각', rom: 'morae jogak', vi: 'Tượng cát (조각 = tác phẩm điêu khắc)', t: 'gwangallibeach' },
  l_mangru: { ko: '구조대 망루', rom: 'gujodae mangnu', vi: 'Chòi canh của đội cứu hộ (망루 = chòi canh cao)', t: 'gwangallibeach' },
  l_gwallamseok: { ko: '불꽃축제 관람석', rom: 'bulkkotchukje gwallamseok', vi: 'Khán đài xem pháo hoa (관람석 = ghế khán giả)', t: 'gwangallibeach' },
  l_minrak: { ko: '민락 수변공원', rom: 'millak subyeongongwon', vi: 'Công viên ven biển Millak: bậc đá rộng để ngồi ngắm biển và cầu', t: 'gwangallibeach' },
  l_sseuregi: { ko: '쓰레기는 가져가세요', rom: 'sseuregineun gajyeogaseyo', vi: 'Biển nhắc: hãy mang rác của bạn về', t: 'gwangallibeach' },
  l_sorage: { ko: '소라게', rom: 'sorage', vi: 'Ốc mượn hồn: con cua nhỏ sống trong vỏ ốc, bò ngang trên cát', t: 'gwangallibeach' }
});

Object.assign(TOPICS, {
  fireworks: {
    npc: 'festjeon',
    steps: [
      { s: 'npc', ko: '안녕하세요! 저는 부산 토박이 대학생 전태민이에요. 불꽃 보러 왔어요?', rom: 'annyeonghaseyo! jeoneun busan tobagi daehaksaeng jeon taeminieyo. bulkkot boreo wasseoyo?', vi: 'Xin chào! Tôi là Jeon Taemin, sinh viên người Busan chính gốc. Bạn đến xem pháo hoa à?' },
      { learn: ['bulkkot', 'yagyeong'] },
      { q: 'lp', w: 'bulkkot' },
      { q: 'rp', w: 'yagyeong' },
      { s: 'npc', w: 's_bulkkot' },
      { r: [['네, 오늘 밤에 불꽃축제가 있다고 들었어요.', 'ne, oneul bame bulkkotchukjega itdago deureosseoyo.', 'Vâng, tôi nghe nói tối nay có lễ hội pháo hoa.'], ['불꽃을 먹으러 왔어요.', 'bulkkocheul meogeureo wasseoyo.', 'Tôi đến để ăn pháo hoa.', 'Hãy nói bạn nghe nói tối nay có lễ hội'], 'aniyo'], ok: [0], h: 'Nói bạn nghe nói tối nay có lễ hội pháo hoa' },
      { s: 'npc', ko: '맞아요, 바로 오늘이에요! 광안대교 위로 불꽃이 터지면 야경이 정말 멋있어요.', rom: 'majayo, baro oneurieyo! gwangandaegyo wiro bulkkochi teojimyeon yagyeongi jeongmal meosisseoyo.', vi: 'Đúng rồi, chính là hôm nay! Khi pháo hoa nổ bung trên cầu Gwangan thì cảnh đêm đẹp tuyệt.' },
      { learn: ['inpa', 'honjap'] },
      { q: 'lp', w: 'inpa' },
      { q: 'rp', w: 'honjap' },
      { s: 'npc', ko: '그런데 저녁이 되면 인파가 몰려서 정말 혼잡해요. 그래서 일찍 와야 돼요.', rom: 'geureonde jeonyeogi doemyeon inpaga mollyeoseo jeongmal honjapaeyo. geuraeseo iljjik waya dwaeyo.', vi: 'Nhưng đến tối người đổ về đông nên chen chúc lắm. Vì thế phải đến sớm.' },
      { gram: 'g_jana' },
      { s: 'npc', w: 's_jana' },
      { s: 'npc', ko: '아, 불꽃놀이가 몇 시에 시작하는지 기억나요? 아까 포스터에 있었는데.', rom: 'a, bulkkonnoriga myeot sie sijakaneunji gieongnayo? akka poseuteoe isseonneunde.', vi: 'À, bạn có nhớ pháo hoa bắt đầu lúc mấy giờ không? Lúc nãy có ghi trên áp phích mà.' },
      { r: ['s_jana2', ['불꽃놀이는 저녁 8시에 시작했잖아요.', 'bulkkonnorineun jeonyeok yeodeolsie sijakaetjanayo.', 'Pháo hoa đã bắt đầu lúc 8 giờ tối rồi mà.', 'Pháo hoa chưa bắt đầu; nói lịch sắp tới: 시작하잖아요'], ['불꽃놀이는 저녁 8시에 시작하잖아요요.', 'bulkkonnorineun jeonyeok yeodeolsie sijakajanayoyo.', '(sai)', 'Thừa 요: đúng là 시작하잖아요']], ok: [0], h: 'Nhắc anh Taemin: pháo hoa bắt đầu lúc 8 giờ tối' },
      { learn: ['myeongdang', 'jarimatda'] },
      { q: 'lp', w: 'myeongdang' },
      { q: 'rp', w: 'jarimatda' },
      { s: 'npc', ko: '여기가 명당이에요. 제가 아침부터 자리를 맡았어요. 같이 앉아요!', rom: 'yeogiga myeongdangieyo. jega achimbuteo jarireul matasseoyo. gachi anjayo!', vi: 'Chỗ này là chỗ đẹp nhất đấy. Tôi giữ chỗ từ sáng rồi. Ngồi cùng nhé!' },
      { learn: ['dotjari'] },
      { q: 'lp', w: 'dotjari' },
      { s: 'npc', ko: '목이 마른데, 편의점에 가면 자리를 뺏길까 봐 걱정이에요.', rom: 'mogi mareunde, pyeonuijeome gamyeon jarireul ppaetgilkka bwa geokjeongieyo.', vi: 'Tôi khát nước, nhưng sợ đi cửa hàng tiện lợi thì bị mất chỗ.' },
      { gram: 'g_tenikka' },
      { r: ['s_tenikka', ['제가 자리를 맡고 있을 테니까 음료수 좀 사 왔어요.', 'jega jarireul matgo isseul tenikka eumnyosu jom sa wasseoyo.', 'Tôi sẽ giữ chỗ nên tôi đã mua đồ uống rồi.', 'Vế sau của -(으)ㄹ 테니까 thường là lời đề nghị: 사 오세요'], ['제가 자리를 맡고 있는 테니까 음료수 좀 사 오세요.', 'jega jarireul matgo inneun tenikka eumnyosu jom sa oseyo.', '(sai)', 'Dạng đúng: 있다 → 있을 테니까']], ok: [0], h: 'Đề nghị: bạn giữ chỗ trên chiếu, anh Taemin đi mua đồ uống' },
      { s: 'npc', ko: '고마워요! 금방 올게요. … 와, 시작했어요! 사람들이 다 감탄하고 있어요.', rom: 'gomawoyo! geumbang olgeyo. ... wa, sijakaesseoyo! saramdeuri da gamtanhago isseoyo.', vi: 'Cảm ơn bạn! Tôi quay lại ngay. … Ôi, bắt đầu rồi! Mọi người đang trầm trồ kìa.' },
      { learn: ['gamtan'] },
      { q: 'lp', w: 'gamtan' },
      { r: [['정말 아름다워요! 이렇게 멋진 야경은 처음 봐요.', 'jeongmal areumdawoyo! ireoke meotjin yagyeongeun cheoeum bwayo.', 'Đẹp quá! Lần đầu tôi thấy cảnh đêm tuyệt thế này.'], ['불꽃이 너무 조용해서 졸려요.', 'bulkkochi neomu joyonghaeseo jollyeoyo.', 'Pháo hoa yên tĩnh quá nên tôi buồn ngủ.', 'Hãy trầm trồ khen pháo hoa'], 'aniyo'], ok: [0], h: 'Trầm trồ khen pháo hoa và cảnh đêm' },
      { learn: ['tongje'] },
      { q: 'lp', w: 'tongje' },
      { s: 'npc', w: 's_tongje' },
      { s: 'npc', w: 's_tenikka2' },
      { q: 'build', w: 's_tenikka', tiles: ['제가', '자리를', '맡고', '있을', '테니까', '음료수', '좀', '사', '오세요.'], extra: ['있는'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[부산 불꽃축제 안내]\n· 날짜: 11월 9일 토요일\n· 행사 시작: 저녁 7시 (불꽃놀이: 저녁 8시)\n· 장소: 광안리 해수욕장\n· 오후 2시부터 해변 도로를 통제합니다.\n· 쓰레기는 꼭 가져가 주세요.', ch: ['Đường ven biển bị cấm lưu thông từ 2 giờ chiều', 'Lễ hội tổ chức vào chủ nhật', 'Pháo hoa bắt đầu lúc 7 giờ tối', 'Có thể để rác lại trên bãi biển'], a: 0, vi: '오후 2시부터 해변 도로를 통제합니다 = cấm đường ven biển từ 2 giờ chiều; 행사 시작 7시, 불꽃놀이 8시', pv: '[Thông tin lễ hội pháo hoa Busan] Ngày: thứ bảy 9/11. Sự kiện bắt đầu: 7 giờ tối (pháo hoa: 8 giờ tối). Địa điểm: bãi biển Gwangalli. Từ 2 giờ chiều cấm lưu thông đường ven biển. Xin nhớ mang rác về.' },
      { q: 'mc', ins: 'Nghe: người nói khuyên điều gì?', audio: '불꽃축제가 끝나면 지하철역이 매우 혼잡합니다. 30분 정도 기다렸다가 천천히 이동해 주세요.', ch: ['Chờ khoảng 30 phút rồi hãy từ từ di chuyển', 'Đi ngay tới ga tàu điện ngầm', 'Đi taxi về nhà', 'Ga tàu điện ngầm đóng cửa 30 phút'], a: 0, vi: '30분 정도 기다렸다가 = chờ khoảng 30 phút rồi; 천천히 이동해 주세요 = hãy từ từ di chuyển', pv: 'Lễ hội pháo hoa kết thúc thì ga tàu điện ngầm rất đông. Xin hãy chờ khoảng 30 phút rồi từ từ di chuyển.' },
      { q: 'type', w: 'bulkkot' },
      { q: 'dict', w: 'inpa' },
      { s: 'npc', ko: '오늘 같이 봐서 정말 즐거웠어요. 내년에도 같이 봐요!', rom: 'oneul gachi bwaseo jeongmal jeulgeowosseoyo. naenyeonedo gachi bwayo!', vi: 'Hôm nay xem cùng nhau vui thật đấy. Năm sau lại cùng xem nhé!' },
      { r: [['네, 내년에는 제가 일찍 와서 자리를 맡을게요!', 'ne, naenyeoneneun jega iljjik waseo jarireul mateulgeyo!', 'Vâng, năm sau tôi sẽ đến sớm giữ chỗ!'], ['네, 돗자리예요.', 'ne, dotjariyeyo.', 'Vâng, là chiếu trải.', 'Hãy hẹn năm sau cùng xem'], 'aniyo'], ok: [0], h: 'Hẹn năm sau, bạn sẽ đến sớm giữ chỗ' }
    ]
  },

  baseball: {
    npc: 'fansua',
    steps: [
      { s: 'npc', ko: '안녕하세요! 저는 야구팬 정수아예요. 오늘 경기는 저 큰 화면으로 같이 봐요!', rom: 'annyeonghaseyo! jeoneun yagupaen jeong suayeyo. oneul gyeongineun jeo keun hwamyeoneuro gachi bwayo!', vi: 'Xin chào! Tôi là Jeong Sua, fan bóng chày. Trận hôm nay mình cùng xem trên màn hình lớn kia nhé!' },
      { learn: ['yagujang', 'yeolgwang'] },
      { q: 'lp', w: 'yagujang' },
      { q: 'rp', w: 'yeolgwang' },
      { s: 'npc', w: 's_yagujang' },
      { r: [['저도 야구장에 꼭 한번 가 보고 싶어요.', 'jeodo yagujange kkok hanbeon ga bogo sipeoyo.', 'Tôi cũng rất muốn đến sân bóng chày một lần.'], ['야구장은 도서관처럼 조용해요.', 'yagujangeun doseogwancheoreom joyonghaeyo.', 'Sân bóng chày yên tĩnh như thư viện.', 'Sân bóng rất náo nhiệt; hãy nói bạn muốn đến xem'], 'aniyo'], ok: [0], h: 'Nói bạn cũng muốn đến sân bóng chày' },
      { learn: ['tusu', 'taja'] },
      { q: 'lp', w: 'tusu' },
      { q: 'rp', w: 'taja' },
      { s: 'npc', ko: '지금 공을 던지는 사람이 투수고, 방망이를 든 사람이 타자예요.', rom: 'jigeum gongeul deonjineun sarami tusugo, bangmangireul deun sarami tajayeyo.', vi: 'Người đang ném bóng là cầu thủ ném, người cầm gậy là cầu thủ đánh.' },
      { learn: ['homeon', 'eungwonga'] },
      { q: 'lp', w: 'homeon' },
      { q: 'rp', w: 'eungwonga' },
      { gram: 'g_ttaemada' },
      { s: 'npc', w: 's_ttaemada' },
      { s: 'npc', ko: '야구에 관심 있어요?', rom: 'yague gwansim isseoyo?', vi: 'Bạn có quan tâm đến bóng chày không?' },
      { r: ['s_ttaemada2', ['한국 친구를 만나는 때마다 야구 이야기를 들어요.', 'hanguk chingureul mannaneun ttaemada yagu iyagireul deureoyo.', '(sai)', 'Dạng đúng: 만나다 → 만날 때마다'], ['한국 친구를 만날 때마다 야구 이야기를 들었을까요?', 'hanguk chingureul mannal ttaemada yagu iyagireul deureosseulkkayo?', 'Mỗi lần gặp bạn Hàn liệu tôi đã nghe chuyện bóng chày chưa nhỉ?', 'Hãy kể một thói quen: 들어요']], ok: [0], h: 'Kể: lần nào gặp bạn Hàn cũng nghe chuyện bóng chày' },
      { learn: ['gwanjung'] },
      { q: 'lp', w: 'gwanjung' },
      { s: 'npc', ko: '부산 관중들은 주황색 비닐봉지를 머리에 쓰고 응원해요. 재미있죠?', rom: 'busan gwanjungdeureun juhwangsaek binilbongjireul meorie sseugo eungwonhaeyo. jaemitjyo?', vi: 'Khán giả Busan đội túi ni lông màu cam lên đầu để cổ vũ. Vui nhỉ?' },
      { gram: 'g_dabomyeon' },
      { s: 'npc', w: 's_dabomyeon' },
      { r: [['그런데 저는 야구 규칙을 잘 몰라요.', 'geureonde jeoneun yagu gyuchigeul jal mollayo.', 'Nhưng tôi không rành luật bóng chày lắm.'], ['저는 야구 규칙을 먹어요.', 'jeoneun yagu gyuchigeul meogeoyo.', 'Tôi ăn luật bóng chày.', 'Hãy nói bạn chưa rành luật'], 'aniyo'], ok: [0], h: 'Nói bạn chưa rành luật bóng chày' },
      { s: 'npc', w: 's_dabomyeon2' },
      { r: [['그럼 저도 자주 보다 보면 팬이 되겠네요!', 'geureom jeodo jaju boda bomyeon paeni doegenneyo!', 'Vậy cứ xem thường xuyên thì tôi cũng sẽ thành fan nhỉ!'], ['그럼 저도 자주 봐 보면 팬이 되겠네요!', 'geureom jeodo jaju bwa bomyeon paeni doegenneyo!', '(sai)', 'Bỏ 다 rồi thêm 다 보면: 보다 → 보다 보면'], ['그럼 저도 자주 보다 보니까 팬이 됐어요!', 'geureom jeodo jaju boda bonikka paeni dwaesseoyo!', 'Vậy là xem nhiều nên tôi đã thành fan rồi!', 'Bạn chưa thành fan; nói chuyện sẽ xảy ra: -다 보면']], ok: [0], h: 'Nói: cứ xem thường xuyên thì bạn cũng sẽ thành fan' },
      { learn: ['yeokjeon', 'mogswida'] },
      { q: 'lp', w: 'yeokjeon' },
      { q: 'rp', w: 'mogswida' },
      { s: 'npc', ko: '와! 홈런이에요! 관중들이 모두 열광하고 있어요!', rom: 'wa! homeonieyo! gwanjungdeuri modu yeolgwanghago isseoyo!', vi: 'Oa! Home run! Khán giả đang phát cuồng hết cả rồi!' },
      { s: 'npc', w: 's_yeokjeon' },
      { s: 'npc', ko: '너무 소리를 질러서 목이 쉬었어요. 하하.', rom: 'neomu sorireul jilleoseo mogi swieosseoyo. haha.', vi: 'Hét to quá nên tôi khàn cả giọng rồi. Haha.' },
      { r: [['정말 신나는 경기였어요! 다음에는 야구장에서 직접 봐요.', 'jeongmal sinnaneun gyeongiyeosseoyo! daeumeneun yagujangeseo jikjeop bwayo.', 'Trận đấu sôi động thật! Lần sau mình xem trực tiếp ở sân nhé.'], ['목이 맛있어요.', 'mogi masisseoyo.', 'Cổ họng ngon quá.', 'Hãy nói trận đấu thật vui'], 'aniyo'], ok: [0], h: 'Nói trận đấu thật vui, hẹn xem ở sân' },
      { q: 'build', w: 's_ttaemada', tiles: ['우리', '팀', '타자가', '홈런을', '칠', '때마다', '다', '같이', '응원가를', '불러요.'], extra: ['치는'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[야구장 이용 안내]\n· 경기 시작 1시간 전부터 입장할 수 있어요.\n· 캔과 병은 가지고 들어갈 수 없어요.\n· 응원 도구는 매장에서 팔아요.', ch: ['Không được mang lon và chai vào sân', 'Chỉ được vào sân sau khi trận bắt đầu', 'Dụng cụ cổ vũ được phát miễn phí', 'Được mang chai thuỷ tinh vào'], a: 0, vi: '캔과 병은 가지고 들어갈 수 없어요 = không được mang lon và chai vào; 매장에서 팔아요 = bán ở cửa hàng', pv: '[Hướng dẫn sử dụng sân bóng chày] Có thể vào sân từ 1 tiếng trước khi trận bắt đầu. Không được mang lon và chai vào. Dụng cụ cổ vũ bán ở cửa hàng.' },
      { q: 'mc', ins: 'Nghe: chuyện gì đã xảy ra với trận đấu?', audio: '오늘 경기는 비 때문에 취소되었습니다. 표는 내일까지 환불받을 수 있습니다.', ch: ['Trận bị huỷ vì mưa, vé được hoàn tiền đến hết ngày mai', 'Trận bắt đầu muộn vì mưa', 'Vé không được hoàn tiền', 'Trận đấu dời sang ngày mai'], a: 0, vi: '비 때문에 취소되었습니다 = bị huỷ vì mưa; 내일까지 환불받을 수 있습니다 = được hoàn tiền đến ngày mai', pv: 'Trận đấu hôm nay bị huỷ vì mưa. Vé có thể được hoàn tiền đến hết ngày mai.' },
      { q: 'type', w: 'tusu' },
      { q: 'dict', w: 'yagujang' },
      { s: 'npc', ko: '다음 주에 사직 야구장에 같이 가요! 제가 표를 예매할게요.', rom: 'daeum jue sajik yagujange gachi gayo! jega pyoreul yemaehalgeyo.', vi: 'Tuần sau cùng đi sân bóng chày Sajik nhé! Tôi sẽ đặt vé trước.' },
      { r: [['좋아요! 저도 응원가를 연습할게요.', 'joayo! jeodo eungwongareul yeonseupalgeyo.', 'Hay quá! Tôi cũng sẽ tập hát bài cổ vũ.'], ['네, 투수예요.', 'ne, tusuyeyo.', 'Vâng, là cầu thủ ném bóng.', 'Hãy nhận lời đi xem cùng'], 'aniyo'], ok: [0], h: 'Nhận lời, hứa tập hát bài cổ vũ' }
    ]
  },

  complaint: {
    npc: 'frontkang',
    steps: [
      { s: 'npc', ko: '어서 오세요. 광안 비치 호텔 프런트 직원 강민서입니다. 무엇을 도와드릴까요?', rom: 'eoseo oseyo. gwangan bichi hotel peureonteu jigwon gang minseoimnida. mueoseul dowadeurilkkayo?', vi: 'Xin mời vào. Tôi là Kang Minseo, nhân viên lễ tân khách sạn Gwangan Beach. Tôi có thể giúp gì ạ?' },
      { learn: ['gaeksil', 'badajeonmang'] },
      { q: 'lp', w: 'gaeksil' },
      { q: 'rp', w: 'badajeonmang' },
      { r: ['s_bulman', ['예약한 방은 바다 전망인데 창밖에 바다가 잘 보여요.', 'yeyakan bangeun bada jeonmanginde changbakke badaga jal boyeoyo.', 'Phòng tôi đặt là view biển, và nhìn ra cửa sổ thấy biển rõ.', 'Bạn đang phàn nàn; hãy nói chỉ thấy toà nhà'], 'aniyo'], ok: [0], h: 'Phàn nàn: đặt phòng view biển mà chỉ thấy toà nhà' },
      { learn: ['bulman', 'hangui'] },
      { q: 'lp', w: 'bulman' },
      { q: 'rp', w: 'hangui' },
      { s: 'npc', ko: '정말 죄송합니다. 바로 예약 내역을 확인해 볼게요.', rom: 'jeongmal joesonghamnida. baro yeyak naeyeogeul hwaginhae bolgeyo.', vi: 'Thành thật xin lỗi quý khách. Tôi kiểm tra chi tiết đặt phòng ngay ạ.' },
      { learn: ['naeyeok'] },
      { q: 'lp', w: 'naeyeok' },
      { gram: 'g_nyago' },
      { s: 'npc', w: 's_nyago' },
      { s: 'npc', ko: '시스템에 문제가 있었나 봐요. 잠시만요, 책임자에게 전화해 볼게요.', rom: 'siseuteme munjega isseonna bwayo. jamsimanyo, chaegimjaege jeonhwahae bolgeyo.', vi: 'Chắc hệ thống bị lỗi rồi. Quý khách chờ chút, tôi gọi điện cho người phụ trách.' },
      { learn: ['chaegimja'] },
      { q: 'lp', w: 'chaegimja' },
      { gram: 'g_rago' },
      { s: 'npc', w: 's_rago' },
      { learn: ['eopgeureideu', 'bosang'] },
      { q: 'lp', w: 'eopgeureideu' },
      { q: 'rp', w: 'bosang' },
      { s: 'npc', ko: '더 높은 층의 바다 전망 객실로 업그레이드해 드릴게요.', rom: 'deo nopeun cheungui bada jeonmang gaeksillo eopgeureideuhae deurilgeyo.', vi: 'Chúng tôi xin nâng hạng cho quý khách lên phòng view biển ở tầng cao hơn.' },
      { s: 'npc', w: 's_bosang' },
      { r: [['감사합니다. 빨리 해결해 주셔서 기분이 풀렸어요.', 'gamsahamnida. ppalli haegyeolhae jusyeoseo gibuni pullyeosseoyo.', 'Cảm ơn chị. Chị giải quyết nhanh nên tôi hết bực rồi.'], ['보상을 마시고 싶어요.', 'bosangeul masigo sipeoyo.', 'Tôi muốn uống bồi thường.', 'Hãy cảm ơn vì đã giải quyết nhanh'], 'aniyo'], ok: [0], h: 'Cảm ơn vì chị lễ tân giải quyết nhanh' },
      { learn: ['yogu'] },
      { q: 'lp', w: 'yogu' },
      { s: 'npc', ko: '화를 내지 않고 정중하게 요구해 주셔서 저희도 감사해요. 그런데 일행분은 어디 계세요?', rom: 'hwareul naeji anko jeongjunghage yoguhae jusyeoseo jeohuido gamsahaeyo. geureonde ilhaengbuneun eodi gyeseyo?', vi: 'Quý khách không nổi nóng mà lịch sự yêu cầu, chúng tôi cũng rất cảm ơn. À, người đi cùng quý khách đang ở đâu ạ?' },
      { r: ['s_rago2', ['직원이 로비에서 잠깐 기다리자고 했어요.', 'jigwoni robieseo jamkkan gidarijago haesseoyo.', 'Nhân viên rủ cùng chờ ở sảnh một lát.', '-자고 là rủ cùng làm; kể lời bảo, lời dặn: -(으)라고'], ['직원이 로비에서 잠깐 기다리으라고 했어요.', 'jigwoni robieseo jamkkan gidarieurago haesseoyo.', '(sai)', 'Không có phụ âm cuối: 기다리 + 라고 = 기다리라고']], ok: [0], h: 'Kể lại: nhân viên bảo bạn bạn chờ ở sảnh' },
      { s: 'npc', w: 's_nyago2' },
      { s: 'npc', ko: '또 궁금하신 점 있으세요?', rom: 'tto gunggeumhasin jeom isseuseyo?', vi: 'Quý khách còn thắc mắc gì nữa không ạ?' },
      { r: [['친구가 수영장이 몇 층에 있냐고 물어봤어요.', 'chinguga suyeongjangi myeot cheunge innyago mureobwasseoyo.', 'Bạn tôi hỏi hồ bơi ở tầng mấy.'], ['친구가 수영장이 몇 층에 있다고 물어봤어요.', 'chinguga suyeongjangi myeot cheunge itdago mureobwasseoyo.', '(sai)', 'Kể câu hỏi thì dùng -냐고, không dùng -다고'], ['친구가 수영장이 몇 층에 있냐고 대답했어요.', 'chinguga suyeongjangi myeot cheunge innyago daedapaesseoyo.', 'Bạn tôi trả lời là hồ bơi ở tầng mấy.', '-냐고 đi với 묻다, 물어보다']], ok: [0], h: 'Hỏi giùm bạn: hồ bơi ở tầng mấy' },
      { s: 'npc', ko: '수영장은 옥상에 있어요. 거기서 보는 광안대교가 아주 예뻐요.', rom: 'suyeongjangeun oksange isseoyo. geogiseo boneun gwangandaegyoga aju yeppeoyo.', vi: 'Hồ bơi ở trên sân thượng. Cầu Gwangan nhìn từ đó đẹp lắm ạ.' },
      { q: 'build', w: 's_rago', tiles: ['책임자가', '손님', '방을', '바꿔', '드리라고', '했어요.'], extra: ['드리자고'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[객실 이용 안내]\n· 체크인: 오후 3시 / 체크아웃: 오전 11시\n· 조식: 아침 7시 ~ 10시 (2층 식당)\n· 객실에 문제가 있으면 프런트(0번)로 전화해 주세요.', ch: ['Phòng có vấn đề thì gọi số 0 tới lễ tân', 'Trả phòng lúc 3 giờ chiều', 'Bữa sáng ở tầng 1', 'Bữa sáng phục vụ đến 11 giờ'], a: 0, vi: '프런트(0번)로 전화해 주세요 = hãy gọi số 0 tới lễ tân; 체크아웃 오전 11시; 조식 2층', pv: '[Hướng dẫn sử dụng phòng] Nhận phòng: 3 giờ chiều / Trả phòng: 11 giờ sáng. Bữa sáng: 7 – 10 giờ sáng (nhà hàng tầng 2). Phòng có vấn đề, xin gọi lễ tân (số 0).' },
      { q: 'mc', ins: 'Nghe: nhân viên nhờ khách làm gì?', audio: '손님, 정말 죄송합니다. 지금 에어컨을 고치고 있으니까 30분만 기다려 주시겠어요?', ch: ['Chờ 30 phút vì đang sửa điều hoà', 'Đổi sang phòng khác ngay', 'Tự sửa điều hoà', 'Trả phòng sau 30 phút'], a: 0, vi: '에어컨을 고치고 있으니까 = vì đang sửa điều hoà; 30분만 기다려 주시겠어요? = xin chờ 30 phút được không ạ?', pv: 'Thưa quý khách, thành thật xin lỗi. Chúng tôi đang sửa điều hoà, quý khách chờ giúp 30 phút được không ạ?' },
      { q: 'type', w: 'gaeksil' },
      { q: 'dict', w: 'bulman' },
      { s: 'npc', ko: '편안한 시간 보내세요. 문제가 있으면 언제든지 말씀해 주세요.', rom: 'pyeonanhan sigan bonaeseyo. munjega isseumyeon eonjedeunji malsseumhae juseyo.', vi: 'Chúc quý khách nghỉ ngơi thoải mái. Có vấn đề gì xin cứ báo chúng tôi bất cứ lúc nào.' },
      { r: [['네, 친절하게 도와주셔서 감사합니다.', 'ne, chinjeolhage dowajusyeoseo gamsahamnida.', 'Vâng, cảm ơn chị đã giúp đỡ tận tình.'], ['네, 항의할게요.', 'ne, hanguihalgeyo.', 'Vâng, tôi sẽ phản đối.', 'Hãy cảm ơn chị lễ tân'], 'aniyo'], ok: [0], h: 'Cảm ơn chị lễ tân' }
    ]
  },

  safety: {
    npc: 'rescuejo',
    steps: [
      { s: 'npc', ko: '안녕하세요! 저는 광안리 해수욕장 인명 구조 요원 조현우예요.', rom: 'annyeonghaseyo! jeoneun gwangalli haesuyokjang inmyeong gujo yowon jo hyeonuyeyo.', vi: 'Xin chào! Tôi là Jo Hyeonu, nhân viên cứu hộ ở bãi biển Gwangalli.' },
      { learn: ['gujoyowon', 'mullori'] },
      { q: 'lp', w: 'gujoyowon' },
      { q: 'rp', w: 'mullori' },
      { s: 'npc', ko: '물놀이하러 왔어요? 그럼 들어가기 전에 몇 가지만 알려 드릴게요.', rom: 'mullorihareo wasseoyo? geureom deureogagi jeone myeot gajiman allyeo deurilgeyo.', vi: 'Bạn đến tắm biển à? Vậy trước khi xuống nước, tôi nói cho bạn vài điều nhé.' },
      { learn: ['junbiundong'] },
      { q: 'lp', w: 'junbiundong' },
      { s: 'npc', w: 's_mullori' },
      { r: [['네, 지금 바로 스트레칭할게요.', 'ne, jigeum baro seuteurechinghalgeyo.', 'Vâng, tôi sẽ giãn cơ ngay bây giờ.'], ['준비 운동은 바다예요.', 'junbi undongeun badayeyo.', 'Khởi động là biển.', 'Hãy nhận lời khởi động'], 'aniyo'], ok: [0], h: 'Nhận lời khởi động ngay' },
      { learn: ['ipsugeumji', 'susim'] },
      { q: 'lp', w: 'ipsugeumji' },
      { q: 'rp', w: 'susim' },
      { gram: 'g_geureonji' },
      { s: 'npc', w: 's_geureonji' },
      { s: 'npc', ko: '그래서 저 빨간 깃발 너머는 오늘 입수 금지예요. 거기는 수심도 갑자기 깊어져요.', rom: 'geuraeseo jeo ppalgan gitbal neomeoneun oneul ipsu geumjiyeyo. geogineun susimdo gapjagi gipeojyeoyo.', vi: 'Vì thế bên kia lá cờ đỏ hôm nay cấm xuống nước. Chỗ đó nước còn đột ngột sâu hơn.' },
      { r: ['s_geureonji2', ['물이 차가워서 그런지 수영하는 사람이 정말 많네요.', 'muri chagawoseo geureonji suyeonghaneun sarami jeongmal manneyo.', 'Chắc tại nước lạnh nên rất đông người bơi nhỉ.', 'Nước lạnh thì ít người bơi; hãy nói “별로 없네요”'], ['물이 차가워서 그런지가 수영하는 사람이 별로 없네요.', 'muri chagawoseo geureonjiga suyeonghaneun sarami byeollo eomneyo.', '(sai)', 'Không thêm 가 sau 그런지']], ok: [0], h: 'Đoán: chắc tại nước lạnh nên ít người bơi' },
      { learn: ['gumyeongjokki'] },
      { q: 'lp', w: 'gumyeongjokki' },
      { gram: 'g_jigeuraeyo' },
      { s: 'npc', w: 's_jigeuraeyo' },
      { s: 'npc', ko: '구명조끼는 저기 구조대 망루 옆에서 무료로 빌릴 수 있어요. 사실 저는 아침 6시부터 일해서 좀 피곤해요.', rom: 'gumyeongjokkineun jeogi gujodae mangnu yeopeseo muryoro billil su isseoyo. sasil jeoneun achim yeoseotsibuteo ilhaeseo jom pigonhaeyo.', vi: 'Áo phao mượn miễn phí ở cạnh chòi canh cứu hộ đằng kia. Thật ra tôi làm từ 6 giờ sáng nên hơi mệt.' },
      { r: ['s_jigeuraeyo2', ['그렇게 피곤하면 그늘에서 좀 쉬지 그랬어요?', 'geureoke pigonhamyeon geuneureseo jom swiji geuraesseoyo?', 'Mệt thế thì lẽ ra anh nên nghỉ chút trong bóng râm chứ?', '-지 그랬어요 là tiếc việc đã qua; khuyên bây giờ thì dùng -지 그래요'], ['그렇게 피곤하면 그늘에서 좀 쉬는지 그래요?', 'geureoke pigonhamyeon geuneureseo jom swineunji geuraeyo?', '(sai)', 'Bỏ 다 rồi thêm 지 그래요: 쉬다 → 쉬지 그래요']], ok: [0], h: 'Khuyên anh Hyeonu nghỉ chút trong bóng râm' },
      { s: 'npc', ko: '고마워요. 그런데 근무 중에는 쉴 수 없어요. 하하.', rom: 'gomawoyo. geureonde geunmu jungeneun swil su eopseoyo. haha.', vi: 'Cảm ơn bạn. Nhưng đang ca trực thì tôi không nghỉ được. Haha.' },
      { learn: ['haepari', 'eunggeup'] },
      { q: 'lp', w: 'haepari' },
      { q: 'rp', w: 'eunggeup' },
      { s: 'npc', w: 's_haepari' },
      { s: 'npc', ko: '쏘인 곳은 바닷물로 씻으면 돼요. 그다음에 제가 응급처치를 해 드릴게요.', rom: 'ssoin goseun badanmullo ssiseumyeon dwaeyo. geudaeume jega eunggeupcheochireul hae deurilgeyo.', vi: 'Chỗ bị đốt thì rửa bằng nước biển là được. Sau đó tôi sẽ sơ cứu cho bạn.' },
      { learn: ['jwiganada'] },
      { q: 'lp', w: 'jwiganada' },
      { s: 'npc', ko: '수영하다가 다리에 쥐가 나면 당황하지 말고 손을 흔드세요.', rom: 'suyeonghadaga darie jwiga namyeon danghwanghaji malgo soneul heundeuseyo.', vi: 'Đang bơi mà chân bị chuột rút thì đừng hoảng, hãy vẫy tay.' },
      { r: [['알겠어요. 위험하면 손을 크게 흔들게요.', 'algesseoyo. wiheomhamyeon soneul keuge heundeulgeyo.', 'Tôi hiểu rồi. Nếu nguy hiểm tôi sẽ vẫy tay thật to.'], ['네, 쥐를 키울게요.', 'ne, jwireul kiulgeyo.', 'Vâng, tôi sẽ nuôi chuột.', '쥐가 나다 là bị chuột rút, không phải con chuột; hãy nói sẽ vẫy tay'], 'aniyo'], ok: [0], h: 'Hứa: nguy hiểm thì sẽ vẫy tay' },
      { q: 'build', w: 's_geureonji', tiles: ['오늘은', '바람이', '세서', '그런지', '파도가', '높아요.'], extra: ['세니까'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[해수욕장 안전 수칙]\n· 수영 시간: 오전 9시 ~ 오후 6시\n· 빨간 깃발이 있으면 들어가지 마세요.\n· 술을 마신 후에는 수영하지 마세요.\n· 어린이는 꼭 보호자와 함께 들어가세요.', ch: ['Uống rượu xong thì không được bơi', 'Có thể bơi lúc 8 giờ tối', 'Có cờ đỏ nghĩa là được xuống nước', 'Trẻ em có thể xuống nước một mình'], a: 0, vi: '술을 마신 후에는 수영하지 마세요 = uống rượu xong đừng bơi; 보호자 = người giám hộ', pv: '[Quy tắc an toàn ở bãi tắm] Giờ bơi: 9 giờ sáng – 6 giờ chiều. Có cờ đỏ thì đừng xuống nước. Uống rượu xong thì đừng bơi. Trẻ em nhất định phải xuống nước cùng người giám hộ.' },
      { q: 'mc', ins: 'Nghe: vì sao cấm xuống nước?', audio: '안내 말씀 드립니다. 지금 해파리가 많이 나타나서 한 시간 동안 입수를 금지합니다.', ch: ['Vì xuất hiện nhiều sứa, cấm xuống nước 1 tiếng', 'Vì trời mưa to', 'Vì sóng cao, cấm cả ngày', 'Vì nhân viên cứu hộ nghỉ trưa'], a: 0, vi: '해파리가 많이 나타나서 = vì xuất hiện nhiều sứa; 입수를 금지합니다 = cấm xuống nước', pv: 'Xin thông báo. Hiện có nhiều sứa xuất hiện nên cấm xuống nước trong một tiếng.' },
      { q: 'type', w: 'haepari' },
      { q: 'dict', w: 'gumyeongjokki' },
      { s: 'npc', ko: '안전하게, 즐겁게 물놀이하세요!', rom: 'anjeonhage, jeulgeopge mullorihaseyo!', vi: 'Chúc bạn tắm biển an toàn và vui vẻ!' },
      { r: [['네, 안전 수칙을 꼭 지킬게요!', 'ne, anjeon suchigeul kkok jikilgeyo!', 'Vâng, tôi nhất định sẽ giữ đúng quy tắc an toàn!'], ['네, 해파리예요.', 'ne, haepariyeyo.', 'Vâng, là con sứa.', 'Hãy hứa giữ an toàn'], 'aniyo'], ok: [0], h: 'Hứa giữ đúng quy tắc an toàn' }
    ]
  }
});

Object.assign(GRAMMAR, {
  g_jana: {
    r: 'gwangalli', title: '-잖아요', mean: '… mà (nhắc điều người nghe cũng biết)',
    rows: [['작년에도 사람이 정말 많았잖아요', 'jangnyeonedo sarami jeongmal manatjanayo', 'Năm ngoái cũng đông người lắm mà'], ['불꽃놀이는 저녁 8시에 시작하잖아요', 'bulkkonnorineun jeonyeok yeodeolsie sijakajanayo', 'Pháo hoa bắt đầu lúc 8 giờ tối mà'], ['제가 어제 말했잖아요', 'jega eoje malhaetjanayo', 'Hôm qua tôi đã nói rồi mà'], ['오늘 토요일이잖아요', 'oneul toyoirijanayo', 'Hôm nay là thứ bảy mà'], ['밖에 비가 오잖아요. 우산 가져가세요', 'bakke biga ojanayo. usan gajyeogaseyo', 'Ngoài trời đang mưa mà. Mang ô đi nhé']],
    text: 'Bỏ 다 rồi thêm 잖아요, không cần nhìn phụ âm cuối: 시작하다 → 시작하잖아요, 오다 → 오잖아요. Việc đã qua: -았/었잖아요 (많았잖아요, 말했잖아요). Danh từ có phụ âm cuối: N이잖아요 (토요일이잖아요); không có: N잖아요 (친구잖아요). Nhắc lại điều người nghe cũng biết hoặc lẽ ra phải biết, hay dùng để giải thích lý do. Gốc là -지 않아요 nhưng không mang nghĩa phủ định. Với người trên nên dùng nhẹ nhàng, vì dễ nghe như trách.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '가: 왜 우산을 가져가요?\n나: 밖에 비가 (  ).', ch: ['오잖아요', '올 테니까', '올 때마다', '와서 그런지'], a: 0, vi: 'Nhắc điều người kia cũng thấy → 오잖아요', pv: 'A: Sao bạn mang ô?  B: Ngoài trời đang (  ) mà.', chv: ['mưa mà', 'chắc sẽ mưa nên', 'mỗi khi mưa', 'có lẽ vì mưa nên'] },
      { ins: '“Anh ấy là bạn thân của tôi mà” nói thế nào?', ch: ['그 사람은 제 친한 친구잖아요.', '그 사람은 제 친한 친구이잖아요요.', '그 사람은 제 친한 친구했잖아요.', '그 사람은 제 친한 친구일 테니까요.'], a: 0, vi: '친구 không có phụ âm cuối → 친구잖아요', chv: ['Anh ấy là bạn thân của tôi mà.', 'sai: thừa 요', 'sai', 'Vì chắc anh ấy là bạn thân của tôi (sai nghĩa)'] }
    ]
  },
  g_tenikka: {
    r: 'gwangalli', title: '-(으)ㄹ 테니까', mean: 'tôi sẽ … nên …; chắc là … nên …',
    rows: [['제가 자리를 맡고 있을 테니까 음료수 좀 사 오세요', 'jega jarireul matgo isseul tenikka eumnyosu jom sa oseyo', 'Tôi sẽ giữ chỗ, anh đi mua ít đồ uống nhé'], ['사람이 많을 테니까 지하철을 타고 오세요', 'sarami maneul tenikka jihacheoreul tago oseyo', 'Chắc sẽ đông người, nên hãy đi tàu điện ngầm đến'], ['제가 설거지할 테니까 좀 쉬세요', 'jega seolgeojihal tenikka jom swiseyo', 'Tôi sẽ rửa bát, bạn nghỉ chút đi'], ['밤에는 추울 테니까 겉옷을 챙기세요', 'bameneun chuul tenikka geodoseul chaenggiseyo', 'Ban đêm chắc sẽ lạnh, nên hãy mang áo khoác'], ['많이 피곤했을 테니까 일찍 자요', 'mani pigonhaesseul tenikka iljjik jayo', 'Chắc bạn đã mệt lắm rồi, ngủ sớm đi']],
    text: 'Không có phụ âm cuối hoặc có ㄹ cuối: -ㄹ 테니까 (하다 → 할 테니까); có phụ âm cuối khác: -을 테니까 (많다 → 많을 테니까, 있다 → 있을 테니까); ㅂ cuối: 춥다 → 추울 테니까. Chủ ngữ là “tôi”: nêu ý định của mình làm lý do (제가 … 할 테니까 = tôi sẽ … nên). Chủ ngữ khác: nêu điều mình đoán làm lý do (… 을 테니까 = chắc là … nên). Vế sau thường là lời khuyên, đề nghị: -(으)세요, -아/어요, -(으)ㅂ시다. Việc đã qua: -았/었을 테니까. Gần -(으)ㄹ 텐데 đã học, nhưng -(으)ㄹ 테니까 nêu lý do rồi đưa ra lời khuyên.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '제가 길을 (  ) 테니까 따라오세요.', ch: ['안내할', '안내하는', '안내해서', '안내했잖아요'], a: 0, vi: '안내하다 → 안내할 테니까', pv: 'Tôi sẽ (  ) đường, bạn đi theo nhé.', chv: ['dẫn', 'đang dẫn', 'dẫn nên', 'đã dẫn rồi mà'] },
      { ins: '“Chắc trời sẽ nắng gắt, nên hãy đội mũ” nói thế nào?', ch: ['햇빛이 강할 테니까 모자를 쓰세요.', '햇빛이 강한 테니까 모자를 쓰세요.', '햇빛이 강할 테니까 모자를 썼어요.', '햇빛이 강할 때마다 모자를 쓸 테니까.'], a: 0, vi: 'Đoán + lời khuyên → 강할 테니까 … 쓰세요', chv: ['Chắc nắng gắt, nên hãy đội mũ.', 'sai: 강하다 → 강할 테니까', 'Vế sau nên là lời khuyên, không kể việc đã qua', 'sai'] }
    ]
  },
  g_ttaemada: {
    r: 'gwangalli', title: '-(으)ㄹ 때마다', mean: 'mỗi khi …, mỗi lần …',
    rows: [['우리 팀 타자가 홈런을 칠 때마다 다 같이 응원가를 불러요', 'uri tim tajaga homeoneul chil ttaemada da gachi eungwongareul bulleoyo', 'Mỗi khi cầu thủ đội mình đánh home run, mọi người cùng hát bài cổ vũ'], ['한국 친구를 만날 때마다 야구 이야기를 들어요', 'hanguk chingureul mannal ttaemada yagu iyagireul deureoyo', 'Mỗi lần gặp bạn Hàn, tôi đều nghe chuyện bóng chày'], ['이 노래를 들을 때마다 고향 생각이 나요', 'i noraereul deureul ttaemada gohyang saenggagi nayo', 'Mỗi lần nghe bài hát này tôi lại nhớ quê'], ['부산에 올 때마다 바다를 보러 가요', 'busane ol ttaemada badareul boreo gayo', 'Mỗi lần đến Busan tôi đều đi ngắm biển'], ['시험 때마다 너무 긴장돼요', 'siheom ttaemada neomu ginjangdwaeyo', 'Mỗi kỳ thi tôi đều rất căng thẳng']],
    text: 'Không có phụ âm cuối hoặc có ㄹ cuối: -ㄹ 때마다 (오다 → 올 때마다, 만나다 → 만날 때마다); có phụ âm cuối khác: -을 때마다; ㄷ cuối đổi thành ㄹ: 듣다 → 들을 때마다. Danh từ: N 때마다 (시험 때마다), hoặc N마다 (주말마다 = mỗi cuối tuần). Nói việc lặp lại: cứ mỗi lần A là lại B. Dựa trên -(으)ㄹ 때 đã học, thêm 마다 = mỗi.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '그 영화를 (  ) 때마다 울어요.', ch: ['볼', '보는', '봐서', '보다 보면'], a: 0, vi: '보다 → 볼 때마다', pv: 'Mỗi lần (  ) bộ phim đó tôi đều khóc.', chv: ['xem', 'đang xem', 'xem nên', 'cứ xem thì'] },
      { ins: '“Mỗi lần đi du lịch tôi đều mua nam châm tủ lạnh” nói thế nào?', ch: ['여행 갈 때마다 냉장고 자석을 사요.', '여행 가는 때마다 냉장고 자석을 사요.', '여행 갈 때마다에 냉장고 자석을 사요.', '여행 갈 테니까 냉장고 자석을 사요.'], a: 0, vi: '가다 → 갈 때마다', chv: ['Mỗi lần đi du lịch tôi đều mua nam châm tủ lạnh.', 'sai: 가다 → 갈 때마다', 'sai: không thêm 에', 'sai nghĩa'] }
    ]
  },
  g_dabomyeon: {
    r: 'gwangalli', title: '-다(가) 보면', mean: 'cứ … (mãi) thì sẽ …',
    rows: [['같이 응원하다 보면 모르는 사람하고도 친구가 돼요', 'gachi eungwonhada bomyeon moreuneun saramhagodo chinguga dwaeyo', 'Cứ cổ vũ cùng nhau thì người lạ cũng thành bạn'], ['규칙을 잘 몰라도 자꾸 보다 보면 재미있어질 거예요', 'gyuchigeul jal mollado jakku boda bomyeon jaemiisseojil geoyeyo', 'Dù chưa rành luật, cứ xem nhiều thì sẽ thấy hay'], ['한국 드라마를 계속 보다 보면 듣기 실력이 늘어요', 'hanguk deuramareul gyesok boda bomyeon deutgi sillyeogi neureoyo', 'Cứ xem phim Hàn liên tục thì khả năng nghe sẽ tiến bộ'], ['이 길로 쭉 가다 보면 바다가 나와요', 'i gillo jjuk gada bomyeon badaga nawayo', 'Cứ đi thẳng đường này thì sẽ thấy biển'], ['살다 보면 힘든 일도 있어요', 'salda bomyeon himdeun ildo isseoyo', 'Sống ở đời thì cũng có lúc vất vả']],
    text: 'Bỏ 다 rồi thêm 다(가) 보면, không cần nhìn phụ âm cuối: 보다 → 보다 보면, 가다 → 가다 보면. Nói nếu cứ làm một việc liên tục hay lặp lại thì sẽ có kết quả ở vế sau. Vế sau thường ở hiện tại hoặc tương lai: -아/어요, -(으)ㄹ 거예요, -게 돼요. Khác -다(가) 보니(까) đã học: -다 보니까 kể kết quả đã thấy rồi, còn -다 보면 nói kết quả sẽ có.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '매일 조금씩 (  ) 한국어를 잘하게 될 거예요.', ch: ['연습하다 보면', '연습하다 보니까', '연습할 때마다', '연습했잖아요'], a: 0, vi: 'Kết quả sẽ có trong tương lai → 연습하다 보면', pv: 'Cứ mỗi ngày (  ) một chút thì bạn sẽ giỏi tiếng Hàn.', chv: ['luyện tập thì', 'luyện mãi nên đã', 'mỗi lần luyện', 'đã luyện rồi mà'] },
      { ins: '“Cứ đi thẳng thì sẽ thấy ga tàu điện ngầm” nói thế nào?', ch: ['쭉 가다 보면 지하철역이 나와요.', '쭉 가다 보니까 지하철역이 나올 거예요.', '쭉 갈 다 보면 지하철역이 나와요.', '쭉 가다 보면서 지하철역이 나와요.'], a: 0, vi: '가다 → 가다 보면', chv: ['Cứ đi thẳng thì sẽ thấy ga tàu điện ngầm.', 'sai: -다 보니까 không đi với tương lai', 'sai', 'sai'] }
    ]
  },
  g_nyago: {
    r: 'gwangalli', title: '-냐고 했어요 / 물어봤어요', mean: '(ai đó) hỏi là …: kể lại câu hỏi',
    rows: [['아까 다른 손님도 왜 바다가 안 보이냐고 물어보셨어요', 'akka dareun sonnimdo wae badaga an boinyago mureobosyeosseoyo', 'Lúc nãy một vị khách khác cũng hỏi sao không thấy biển'], ['친구분이 조식은 몇 시부터냐고 물어보셨어요', 'chingubuni josigeun myeot sibuteonyago mureobosyeosseoyo', 'Bạn của quý khách hỏi bữa sáng từ mấy giờ'], ['친구가 수영장이 몇 층에 있냐고 물어봤어요', 'chinguga suyeongjangi myeot cheunge innyago mureobwasseoyo', 'Bạn tôi hỏi hồ bơi ở tầng mấy'], ['엄마가 밥을 먹었냐고 했어요', 'eommaga babeul meogeonnyago haesseoyo', 'Mẹ hỏi tôi đã ăn cơm chưa'], ['동생이 방이 마음에 드냐고 물어봤어요', 'dongsaengi bangi maeume deunyago mureobwasseoyo', 'Em tôi hỏi tôi có thích căn phòng không']],
    text: 'Kể lại câu hỏi của người khác. Bỏ 다 rồi thêm 냐고 (văn nói ngày nay dùng cho cả động từ lẫn tính từ): 보이다 → 보이냐고, 있다 → 있냐고; ㄹ cuối rơi: 들다 → 드냐고. Việc đã qua: -았/었냐고 (먹었냐고). Danh từ có phụ âm cuối: N이냐고 (학생이냐고); không có: N냐고 (몇 시부터냐고). Theo sau là 했어요, 물어봤어요, 물었어요. Văn viết trang trọng: động từ -느냐고 (먹느냐고). Rút gọn trong văn nói: -냬요 (보이냬요).',
    drill: [
      { ins: 'Chọn từ đúng', ko: '친구가 저한테 언제 한국에 (  ) 물어봤어요.', ch: ['왔냐고', '왔다고', '오라고', '오자고'], a: 0, vi: 'Kể câu hỏi → 왔냐고', pv: 'Bạn hỏi tôi (  ) Hàn Quốc khi nào.', chv: ['đã đến (hỏi)', '(nói là) đã đến', 'hãy đến', 'rủ đến'] },
      { ins: '“Nhân viên hỏi tôi có phải là học sinh không” nói thế nào?', ch: ['직원이 저한테 학생이냐고 물어봤어요.', '직원이 저한테 학생냐고 물어봤어요.', '직원이 저한테 학생이라고 물어봤어요.', '직원이 저한테 학생이냐고 대답했어요.'], a: 0, vi: '학생 có phụ âm cuối → 학생이냐고', chv: ['Nhân viên hỏi tôi có phải học sinh không.', 'sai: thiếu 이', 'sai: -라고 kể câu trần thuật', 'sai: -냐고 không đi với 대답하다'] }
    ]
  },
  g_rago: {
    r: 'gwangalli', title: '-(으)라고 했어요', mean: '(ai đó) bảo, dặn làm …: kể lại lời bảo',
    rows: [['책임자가 손님 방을 바꿔 드리라고 했어요', 'chaegimjaga sonnim bangeul bakkwo deurirago haesseoyo', 'Người phụ trách bảo tôi đổi phòng cho quý khách'], ['직원이 로비에서 잠깐 기다리라고 했어요', 'jigwoni robieseo jamkkan gidarirago haesseoyo', 'Nhân viên bảo chờ một lát ở sảnh'], ['의사 선생님이 매일 약을 먹으라고 했어요', 'uisa seonsaengnimi maeil yageul meogeurago haesseoyo', 'Bác sĩ dặn tôi uống thuốc mỗi ngày'], ['엄마가 일찍 들어오라고 했어요', 'eommaga iljjik deureoorago haesseoyo', 'Mẹ dặn tôi về nhà sớm'], ['선생님이 떠들지 말라고 했어요', 'seonsaengnimi tteodeulji mallago haesseoyo', 'Thầy giáo bảo đừng làm ồn']],
    text: 'Kể lại lời bảo, lời dặn của người khác. Không có phụ âm cuối hoặc có ㄹ cuối: -라고 (기다리다 → 기다리라고, 만들다 → 만들라고); có phụ âm cuối khác: -으라고 (먹다 → 먹으라고). Lời cấm: -지 말라고 (떠들지 말라고). Đặc biệt: 주다 → 달라고 (xin cho chính mình: 물 좀 달라고 했어요) hoặc 주라고 (cho người khác). Văn nói rút gọn: -(으)래요 (기다리래요). Đã học -다고 했어요 (kể câu trần thuật); -(으)라고 kể câu mệnh lệnh.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '선생님이 내일까지 숙제를 (  ) 했어요.', ch: ['내라고', '낸다고', '내냐고', '내자고'], a: 0, vi: 'Kể lời dặn → 내다 → 내라고', pv: 'Thầy giáo dặn (  ) bài tập trước ngày mai.', chv: ['hãy nộp', '(nói là) nộp', 'hỏi có nộp không', 'rủ cùng nộp'] },
      { ins: '“Bác sĩ dặn đừng uống rượu” nói thế nào?', ch: ['의사가 술을 마시지 말라고 했어요.', '의사가 술을 마시지 마라고 했어요.', '의사가 술을 안 마시냐고 했어요.', '의사가 술을 마시지 말으라고 했어요.'], a: 0, vi: 'Lời cấm → -지 말라고', chv: ['Bác sĩ dặn đừng uống rượu.', 'sai', 'Bác sĩ hỏi có phải không uống rượu không (sai nghĩa)', 'sai'] }
    ]
  },
  g_geureonji: {
    r: 'gwangalli', title: '-아/어서 그런지', mean: 'có lẽ vì … nên …, chắc tại … mà …',
    rows: [['오늘은 바람이 세서 그런지 파도가 높아요', 'oneureun barami seseo geureonji padoga nopayo', 'Hôm nay chắc tại gió mạnh nên sóng cao'], ['물이 차가워서 그런지 수영하는 사람이 별로 없네요', 'muri chagawoseo geureonji suyeonghaneun sarami byeollo eomneyo', 'Chắc tại nước lạnh nên không có mấy người bơi'], ['어제 늦게 자서 그런지 머리가 아파요', 'eoje neutge jaseo geureonji meoriga apayo', 'Chắc tại hôm qua ngủ muộn nên tôi đau đầu'], ['주말이라서 그런지 사람이 많아요', 'jumariraseo geureonji sarami manayo', 'Chắc vì cuối tuần nên đông người'], ['비가 와서 그런지 좀 쌀쌀하네요', 'biga waseo geureonji jom ssalssalhaneyo', 'Chắc tại trời mưa nên hơi se lạnh']],
    text: 'Gốc có ㅏ, ㅗ: -아서 그런지 (자다 → 자서 그런지, 오다 → 와서 그런지); gốc khác: -어서 그런지 (세다 → 세서 그런지, 차갑다 → 차가워서 그런지); 하다 → 해서 그런지. Danh từ: N(이)라서 그런지. Nói lý do mà người nói đoán, không chắc chắn: “có lẽ vì A mà B”. Mềm hơn -아/어서 đã học. Vế sau là điều đang thấy, không dùng lời khuyên hay rủ rê.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '커피를 많이 (  ) 그런지 잠이 안 와요.', ch: ['마셔서', '마시면', '마실 테니까', '마시잖아요'], a: 0, vi: 'Đoán lý do → 마셔서 그런지', pv: 'Chắc tại (  ) nhiều cà phê nên tôi không ngủ được.', chv: ['uống', 'nếu uống', 'sẽ uống nên', 'uống mà'] },
      { ins: '“Chắc vì là ngày lễ nên đường vắng” nói thế nào?', ch: ['공휴일이라서 그런지 길이 한산해요.', '공휴일이라서 그런지가 길이 한산해요.', '공휴일이라서 그런데 길이 한산해요.', '공휴일이라서 그런지 길이 한산할 테니까요.'], a: 0, vi: 'Danh từ → N(이)라서 그런지', chv: ['Chắc vì là ngày lễ nên đường vắng.', 'sai: không thêm 가', 'sai', 'sai'] }
    ]
  },
  g_jigeuraeyo: {
    r: 'gwangalli', title: '-지 그래요?', mean: 'sao bạn không … đi? (khuyên nhẹ)',
    rows: [['깊은 곳에 들어가려면 구명조끼를 입지 그래요?', 'gipeun gose deureogaryeomyeon gumyeongjokkireul ipji geuraeyo?', 'Nếu muốn ra chỗ sâu thì sao không mặc áo phao vào?'], ['그렇게 피곤하면 그늘에서 좀 쉬지 그래요?', 'geureoke pigonhamyeon geuneureseo jom swiji geuraeyo?', 'Mệt thế thì sao không nghỉ chút trong bóng râm?'], ['추우면 창문을 닫지 그래요?', 'chuumyeon changmuneul datji geuraeyo?', 'Lạnh thì sao không đóng cửa sổ lại?'], ['모르면 선생님께 물어보지 그래요?', 'moreumyeon seonsaengnimkke mureoboji geuraeyo?', 'Không biết thì sao không hỏi thầy giáo?'], ['미리 예약하지 그랬어요?', 'miri yeyakaji geuraesseoyo?', 'Sao bạn không đặt trước? (lẽ ra nên đặt trước)']],
    text: 'Bỏ 다 rồi thêm 지 그래요?, không cần nhìn phụ âm cuối: 입다 → 입지 그래요?, 쉬다 → 쉬지 그래요?. Khuyên người nghe một cách nhẹ nhàng, thân mật: “sao không … đi?”. Việc đã qua, tiếc vì người kia đã không làm: -지 그랬어요? (lẽ ra nên …). Với người trên trong dịp trang trọng thì nói -(으)시는 게 어떠세요?',
    drill: [
      { ins: 'Chọn từ đúng', ko: '가: 이 옷이 좀 작아요.\n나: 그럼 큰 사이즈로 (  )?', ch: ['바꾸지 그래요', '바꿨잖아요', '바꿀 때마다', '바꿔서 그런지'], a: 0, vi: 'Khuyên nhẹ → 바꾸지 그래요?', pv: 'A: Áo này hơi chật.  B: Vậy sao không (  ) sang cỡ to hơn?', chv: ['đổi đi', 'đã đổi rồi mà', 'mỗi lần đổi', 'có lẽ vì đổi nên'] },
      { ins: '“Sao hôm qua bạn không gọi cho tôi?” (tiếc việc đã qua) nói thế nào?', ch: ['어제 저한테 전화하지 그랬어요?', '어제 저한테 전화하지 그래요?', '어제 저한테 전화하라고 그랬어요?', '어제 저한테 전화했지 그래요?'], a: 0, vi: 'Việc đã qua → -지 그랬어요?', chv: ['Sao hôm qua bạn không gọi cho tôi?', 'Dùng cho việc bây giờ, không hợp với 어제', 'Ai bảo bạn gọi cho tôi à? (sai nghĩa)', 'sai'] }
    ]
  }
});

TESTS.gwangalli = [
  { sec: 'nghe', audio: '불꽃축제에 어떻게 가요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['사람이 많을 테니까 지하철을 타고 가세요.', '어제 갔어요.', '불꽃이 예뻐요.', '세 시간이에요.'], a: 0, vi: 'Hỏi cách đi → lý do + lời khuyên: -(으)ㄹ 테니까.', pv: 'Đi lễ hội pháo hoa bằng cách nào?', chv: ['Chắc sẽ đông người, nên hãy đi tàu điện ngầm.', 'Hôm qua tôi đã đi.', 'Pháo hoa đẹp.', 'Ba tiếng.'] },
  { sec: 'nghe', audio: '왜 그렇게 일찍 왔어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['명당자리는 금방 없어지잖아요.', '내일 올게요.', '바다가 넓어요.', '친구하고 왔어요.'], a: 0, vi: 'Hỏi lý do → nhắc điều ai cũng biết: -잖아요.', pv: 'Sao bạn đến sớm thế?', chv: ['Chỗ đẹp hết nhanh lắm mà.', 'Mai tôi sẽ đến.', 'Biển rộng.', 'Tôi đến với bạn.'] },
  { sec: 'nghe', audio: '야구장에 자주 가요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['네, 우리 팀 경기가 있을 때마다 가요.', '야구공이 작아요.', '어제 이겼어요.', '두 명이에요.'], a: 0, vi: 'Hỏi có hay đi không → -(으)ㄹ 때마다.', pv: 'Bạn có hay đến sân bóng chày không?', chv: ['Có, mỗi lần đội mình có trận là tôi đi.', 'Quả bóng chày nhỏ.', 'Hôm qua thắng rồi.', 'Hai người.'] },
  { sec: 'nghe', audio: '아까 직원이 뭐라고 했어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['로비에서 기다리라고 했어요.', '직원이 친절해요.', '호텔이 커요.', '오후 3시예요.'], a: 0, vi: 'Hỏi người kia đã nói gì → kể lại lời bảo: -(으)라고 했어요.', pv: 'Lúc nãy nhân viên đã nói gì?', chv: ['Nhân viên bảo chờ ở sảnh.', 'Nhân viên thân thiện.', 'Khách sạn to.', '3 giờ chiều.'] },
  { sec: 'nghe', audio: '광안리 해수욕장을 찾아 주신 여러분께 안내 말씀 드립니다. 오늘은 파도가 높아서 오후 3시부터 수영을 금지합니다. 안전을 위해 물에 들어가지 마세요.', ins: 'Thông báo nói gì?', ch: ['Sóng cao nên cấm bơi từ 3 giờ chiều', 'Hôm nay sóng nhỏ nên bơi thoải mái', 'Có nhiều sứa nên cấm bơi', 'Nhân viên cứu hộ nghỉ từ 3 giờ chiều'], a: 0, vi: '파도가 높아서 = vì sóng cao; 오후 3시부터 수영을 금지합니다 = cấm bơi từ 3 giờ chiều', pv: 'Xin thông báo tới quý khách đến bãi biển Gwangalli. Hôm nay sóng cao nên cấm bơi từ 3 giờ chiều. Vì an toàn, xin đừng xuống nước.' },
  { sec: 'nghe', audio: '친구가 계속 기침을 해요. 어제 바닷바람을 많이 맞아서 그런지 감기에 걸린 것 같아요.', ins: 'Người nói đoán gì?', ch: ['Bạn bị cảm, có lẽ vì hôm qua hứng nhiều gió biển', 'Bạn bị sứa đốt', 'Bạn bị cảm vì ăn đồ lạnh', 'Người nói bị cảm'], a: 0, vi: '바닷바람을 맞다 = hứng gió biển; -아/어서 그런지 = có lẽ vì', pv: 'Bạn tôi cứ ho mãi. Có lẽ vì hôm qua hứng nhiều gió biển nên hình như bị cảm rồi.' },
  { sec: 'đọc', ko: '[광안리 드론 쇼]\n· 매주 토요일 저녁 8시, 10시 (하루 2회)\n· 장소: 광안리 해수욕장\n· 비가 오거나 바람이 강하면 쇼가 취소됩니다.', ins: 'Câu nào đúng?', ch: ['Trời mưa hoặc gió mạnh thì màn diễn bị huỷ', 'Ngày nào cũng có màn diễn', 'Mỗi tối chỉ diễn 1 lần', 'Diễn lúc 8 giờ sáng'], a: 0, vi: '비가 오거나 바람이 강하면 = nếu mưa hoặc gió mạnh; 취소됩니다 = bị huỷ; 매주 토요일 = thứ bảy hằng tuần', pv: '[Màn diễn drone Gwangalli] Thứ bảy hằng tuần, 8 giờ và 10 giờ tối (2 lần mỗi ngày). Địa điểm: bãi biển Gwangalli. Nếu mưa hoặc gió mạnh, màn diễn sẽ bị huỷ.' },
  { sec: 'đọc', ko: '가: 너무 졸려요.\n나: 그럼 잠깐 (    )?', ins: 'Chọn từ điền vào chỗ trống.', ch: ['자지 그래요', '잘 때마다', '자서 그런지', '잤잖아요'], a: 0, vi: 'Khuyên nhẹ → -지 그래요?', pv: 'A: Tôi buồn ngủ quá.  B: Vậy sao không (  ) một lát?', chv: ['ngủ đi', 'mỗi lần ngủ', 'có lẽ vì ngủ', 'ngủ rồi mà'] },
  { sec: 'đọc', ko: '가: 친구가 뭐라고 물어봤어요?\n나: 저녁을 (    ) 물어봤어요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['먹었냐고', '먹으라고', '먹었다고', '먹자고'], a: 0, vi: 'Kể câu hỏi → -았/었냐고.', pv: 'A: Bạn bạn hỏi gì?  B: Bạn ấy hỏi tôi đã (  ) bữa tối chưa.', chv: ['ăn chưa (hỏi)', 'hãy ăn', '(nói là) đã ăn', 'rủ ăn'] },
  { sec: 'đọc', ko: '광안리 해수욕장은 부산의 대표적인 해수욕장 중 하나이다. 낮에는 물놀이를 즐기는 사람이 많고, 밤에는 불이 켜진 광안대교를 보러 오는 사람이 많다. 특히 가을에 열리는 불꽃축제에는 100만 명이 넘는 관람객이 찾아온다.', ins: 'Câu nào đúng với đoạn văn?', ch: ['Lễ hội pháo hoa mùa thu có hơn 1 triệu người đến xem', 'Ban đêm không ai đến bãi biển', 'Lễ hội pháo hoa tổ chức vào mùa hè', 'Cầu Gwangan không có đèn'], a: 0, vi: '100만 명이 넘는 = hơn 1 triệu người; 가을에 열리는 = được tổ chức vào mùa thu', pv: 'Bãi biển Gwangalli là một trong những bãi tắm tiêu biểu của Busan. Ban ngày có nhiều người vui chơi dưới nước, ban đêm có nhiều người đến ngắm cầu Gwangan sáng đèn. Đặc biệt, lễ hội pháo hoa tổ chức vào mùa thu có hơn 1 triệu khách đến xem.' }
];

Object.assign(NPCS, {
  festjeon: { name: 'Anh Taemin', ko: '부산 대학생 전태민', topic: 'fireworks' },
  fansua: { name: 'Chị Sua', ko: '야구팬 정수아', topic: 'baseball' },
  frontkang: { name: 'Chị Minseo', ko: '호텔 직원 강민서', topic: 'complaint' },
  rescuejo: { name: 'Anh Hyeonu', ko: '구조 요원 조현우', topic: 'safety' },
  yachtchoi: { name: 'Ông Mansik', ko: '요트 선장 최만식', topic: 'test' }
});

Object.assign(QUEST, {
  fireworks: { text: 'Giữ chỗ xem pháo hoa cùng anh Taemin trên tấm chiếu ở bãi cát', npc: 'festjeon' },
  baseball: { text: 'Xem bóng chày trên màn hình lớn với chị Sua trước quán gà rán', npc: 'fansua' },
  complaint: { text: 'Khiếu nại về phòng với chị Minseo trước khách sạn', npc: 'frontkang' },
  safety: { text: 'Học cách tắm biển an toàn với anh Hyeonu bên chòi cứu hộ', npc: 'rescuejo' },
  test_gwangalli: { text: 'Thi thử với ông Mansik ở bến du thuyền', npc: 'yachtchoi' },
  done_gwangalli: { text: 'Bạn đã học xong Vùng 19. Đi xe buýt ở cổng phía đông tới Vùng 20 (làng Hahoe)', npc: null }
});

TEST_INTRO.gwangalli = [
  { s: 'npc', ko: '어서 와요. 나는 요트 선장 최만식이에요. 이 바다에서 30년 동안 배를 몰았어요.', rom: 'eoseo wayo. naneun yoteu seonjang choe mansigieyo. i badaeseo samsimnyeon dongan baereul morasseoyo.', vi: 'Vào đây cháu. Ông là Choi Mansik, thuyền trưởng du thuyền. Ông đã lái thuyền trên vùng biển này 30 năm rồi.' },
  { s: 'npc', ko: '파도가 높아도 키를 꽉 잡듯이, 하나씩 차분하게 풀어 봐요!', rom: 'padoga nopado kireul kkwak japdeusi, hanassik chabunhage pureo bwayo!', vi: 'Sóng cao mấy cũng giữ chắc tay lái như người lái thuyền, cháu cứ bình tĩnh giải từng câu một nhé! 6 câu nghe, 4 câu đọc, giống đề TOPIK II.' }
];
