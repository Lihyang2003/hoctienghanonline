// Hàn Du Ký — Vùng 8: Đảo Jeju (TOPIK 1). Thể thao, hiệu thuốc, việc nhà, thiên nhiên
REGIONS.jeju = { n: 8, name: 'Đảo Jeju', ko: '제주도', short: 'Jeju', topics: ['sport', 'medic', 'chore', 'nature'], test: 'haenyeo', explore: 'island', spawn: [130, 640] };
REGION_ORDER.push('jeju');
Object.assign(TOPIC_NAME, { sport: 'Thể thao', medic: 'Hiệu thuốc', chore: 'Việc nhà', nature: 'Thiên nhiên', island: 'Khám phá đảo Jeju' });
Object.assign(TOPIC_KO, { sport: '운동', medic: '약국', chore: '집안일', nature: '자연', island: '제주도' });

Object.assign(W, {
  // ── Thể thao ──
  undong: { ko: '운동', rom: 'undong', vi: 'Thể thao, tập thể dục', t: 'sport' },
  gyeonggi: { ko: '경기', rom: 'gyeonggi', vi: 'Trận đấu', t: 'sport' },
  seonsu: { ko: '선수', rom: 'seonsu', vi: 'Cầu thủ, vận động viên', t: 'sport', ic: 'p:player' },
  tim: { ko: '팀', rom: 'tim', vi: 'Đội (thể thao)', t: 'sport' },
  gong: { ko: '공', rom: 'gong', vi: 'Quả bóng', t: 'sport', ic: 'i:ball' },
  chayo: { ko: '차요', rom: 'chayo', vi: 'Đá (bóng)', t: 'sport', ic: 'i:kick' },
  deonjyeoyo: { ko: '던져요', rom: 'deonjyeoyo', vi: 'Ném', t: 'sport', ic: 'i:throw' },
  dallyeoyo: { ko: '달려요', rom: 'dallyeoyo', vi: 'Chạy', t: 'sport', ic: 'i:run' },
  igyeoyo: { ko: '이겨요', rom: 'igyeoyo', vi: 'Thắng', t: 'sport', ic: 'i:win' },
  jyeoyo: { ko: '져요', rom: 'jyeoyo', vi: 'Thua', t: 'sport', ic: 'i:lose' },
  eungwonhaeyo: { ko: '응원해요', rom: 'eungwonhaeyo', vi: 'Cổ vũ', t: 'sport', ic: 'i:cheer' },
  nonggu: { ko: '농구', rom: 'nonggu', vi: 'Bóng rổ', t: 'sport', ic: 'i:basketball' },
  yagu: { ko: '야구', rom: 'yagu', vi: 'Bóng chày', t: 'sport', ic: 'i:baseball' },
  s_museunundong: { ko: '무슨 운동을 좋아해요?', rom: 'museun undongeul joahaeyo?', vi: 'Em thích môn thể thao nào?', t: 'sport' },
  s_nonggujoa: { ko: '농구하는 것을 좋아해요.', rom: 'nongguhaneun geoseul joahaeyo.', vi: 'Em thích chơi bóng rổ.', t: 'sport' },
  s_suyeongmot: { ko: '저는 수영을 못 해요.', rom: 'jeoneun suyeongeul mot haeyo.', vi: 'Em không biết bơi.', t: 'sport' },
  s_hwaiting: { ko: '우리 팀, 화이팅!', rom: 'uri tim, hwaiting!', vi: 'Đội mình cố lên!', t: 'sport' },
  s_igyeosseo: { ko: '우리 팀이 이겼어요!', rom: 'uri timi igyeosseoyo!', vi: 'Đội mình thắng rồi!', t: 'sport' },
  s_chukguhalkka: { ko: '내일 또 같이 축구할까요?', rom: 'naeil tto gachi chukguhalkkayo?', vi: 'Mai mình lại đá bóng cùng nhau nhé?', t: 'sport' },

  // ── Hiệu thuốc ──
  yaksa: { ko: '약사', rom: 'yaksa', vi: 'Dược sĩ', t: 'medic' },
  mok: { ko: '목', rom: 'mok', vi: 'Cổ, họng', t: 'medic', ic: 'i:throat' },
  gichim: { ko: '기침', rom: 'gichim', vi: 'Cơn ho (기침을 해요 = bị ho)', t: 'medic', ic: 'i:cough' },
  kotmul: { ko: '콧물', rom: 'konmul', vi: 'Nước mũi (콧물이 나요 = sổ mũi)', t: 'medic', ic: 'i:runnynose' },
  allyak: { ko: '알약', rom: 'allyak', vi: 'Thuốc viên', t: 'medic', ic: 'i:pill' },
  harue: { ko: '하루에', rom: 'harue', vi: 'Mỗi ngày, trong một ngày', t: 'medic' },
  beon: { ko: '번', rom: 'beon', vi: 'Lần (đếm số lần)', t: 'medic' },
  sikhu: { ko: '식후', rom: 'sikhu', vi: 'Sau bữa ăn (chữ trên hộp thuốc)', t: 'medic' },
  dachyeosseoyo: { ko: '다쳤어요', rom: 'dachyeosseoyo', vi: 'Bị thương', t: 'medic', ic: 'i:hurt' },
  baendeu: { ko: '밴드', rom: 'baendeu', vi: 'Băng dán cá nhân', t: 'medic', ic: 'i:bandage' },
  yeongo: { ko: '연고', rom: 'yeongo', vi: 'Thuốc mỡ, thuốc bôi', t: 'medic', ic: 'i:ointment' },
  s_mokgichim: { ko: '목이 아프고 기침을 해요.', rom: 'mogi apeugo gichimeul haeyo.', vi: 'Tôi đau họng và bị ho.', t: 'medic' },
  s_myeotbeon: { ko: '하루에 몇 번 먹어요?', rom: 'harue myeot beon meogeoyo?', vi: 'Một ngày uống mấy lần ạ?', t: 'medic' },
  s_sebeon: { ko: '하루에 세 번 드세요.', rom: 'harue se beon deuseyo.', vi: 'Ngày uống ba lần nhé.', t: 'medic' },
  s_siksahu: { ko: '식사 후에 드세요.', rom: 'siksa hue deuseyo.', vi: 'Uống sau bữa ăn nhé.', t: 'medic' },
  s_jagijeon: { ko: '자기 전에 이 약을 드세요.', rom: 'jagi jeone i yageul deuseyo.', vi: 'Thuốc này uống trước khi ngủ nhé.', t: 'medic' },
  s_neomeojyeo: { ko: '넘어져서 다리를 다쳤어요.', rom: 'neomeojyeoseo darireul dachyeosseoyo.', vi: 'Tôi bị ngã nên bị thương ở chân.', t: 'medic' },
  s_ppalli: { ko: '빨리 나으세요.', rom: 'ppalli naeuseyo.', vi: 'Mau khỏi nhé.', t: 'medic' },

  // ── Việc nhà ──
  jibanil: { ko: '집안일', rom: 'jibanil', vi: 'Việc nhà', t: 'chore' },
  cheongsohaeyo: { ko: '청소해요', rom: 'cheongsohaeyo', vi: 'Quét dọn, lau dọn', t: 'chore', ic: 'i:broom' },
  ppallaehaeyo: { ko: '빨래해요', rom: 'ppallaehaeyo', vi: 'Giặt quần áo', t: 'chore', ic: 'i:laundry' },
  seolgeojihaeyo: { ko: '설거지해요', rom: 'seolgeojihaeyo', vi: 'Rửa bát', t: 'chore', ic: 'i:dishes' },
  sseuregi: { ko: '쓰레기', rom: 'sseuregi', vi: 'Rác', t: 'chore', ic: 'i:trash' },
  beoryeoyo: { ko: '버려요', rom: 'beoryeoyo', vi: 'Vứt, bỏ đi', t: 'chore' },
  bunrisugeo: { ko: '분리수거', rom: 'bullisugeo', vi: 'Phân loại rác', t: 'chore', ic: 'i:recycle' },
  jeongrihaeyo: { ko: '정리해요', rom: 'jeongnihaeyo', vi: 'Sắp xếp, dọn cho gọn', t: 'chore', ic: 'i:tidy' },
  kkaekkeutaeyo: { ko: '깨끗해요', rom: 'kkaekkeutaeyo', vi: 'Sạch sẽ', t: 'chore', ic: 'i:sparkle' },
  deoreowoyo: { ko: '더러워요', rom: 'deoreowoyo', vi: 'Bẩn', t: 'chore', ic: 'i:dirty' },
  s_bappeujianh: { ko: '오늘은 바쁘지 않아요.', rom: 'oneureun bappeuji anayo.', vi: 'Hôm nay em không bận ạ.', t: 'chore' },
  s_dowadeuril: { ko: '제가 도와 드릴게요.', rom: 'jega dowa deurilgeyo.', vi: 'Để em giúp chị.', t: 'chore' },
  s_seolgeojineun: { ko: '설거지는 제가 할게요.', rom: 'seolgeojineun jega halgeyo.', vi: 'Rửa bát để em làm.', t: 'chore' },
  s_eodibeoryeo: { ko: '쓰레기는 어디에 버려요?', rom: 'sseuregineun eodie beoryeoyo?', vi: 'Rác vứt ở đâu ạ?', t: 'chore' },
  s_kkaekkeutane: { ko: '와, 정말 깨끗하네요!', rom: 'wa, jeongmal kkaekkeutaneyo!', vi: 'Ôi, sạch thật đấy!', t: 'chore' },

  // ── Thiên nhiên ──
  jayeon: { ko: '자연', rom: 'jayeon', vi: 'Thiên nhiên', t: 'nature' },
  gyeongchi: { ko: '경치', rom: 'gyeongchi', vi: 'Phong cảnh', t: 'nature' },
  areumdawoyo: { ko: '아름다워요', rom: 'areumdawoyo', vi: 'Đẹp (cảnh vật), tươi đẹp', t: 'nature' },
  haneul: { ko: '하늘', rom: 'haneul', vi: 'Bầu trời', t: 'nature', ic: 'i:sky' },
  gureum: { ko: '구름', rom: 'gureum', vi: 'Mây', t: 'nature', ic: 'i:clouds' },
  byeol: { ko: '별', rom: 'byeol', vi: 'Ngôi sao', t: 'nature', ic: 'i:stars' },
  dol: { ko: '돌', rom: 'dol', vi: 'Hòn đá', t: 'nature', ic: 'i:stone' },
  mal: { ko: '말', rom: 'mal', vi: 'Con ngựa', t: 'nature', ic: 'i:horse' },
  nopayo: { ko: '높아요', rom: 'nopayo', vi: 'Cao', t: 'nature', ic: 'i:tall' },
  najayo: { ko: '낮아요', rom: 'najayo', vi: 'Thấp', t: 'nature', ic: 'i:low' },
  neolbeoyo: { ko: '넓어요', rom: 'neolbeoyo', vi: 'Rộng', t: 'nature' },
  joyonghaeyo: { ko: '조용해요', rom: 'joyonghaeyo', vi: 'Yên tĩnh', t: 'nature', ic: 'i:quiet' },
  s_gyeongchiareum: { ko: '경치가 정말 아름답네요!', rom: 'gyeongchiga jeongmal areumdamneyo!', vi: 'Phong cảnh đẹp thật đấy!', t: 'nature' },
  s_namsanboda: { ko: '한라산이 남산보다 더 높아요.', rom: 'hallasani namsanboda deo nopayo.', vi: 'Núi Halla cao hơn núi Namsan.', t: 'nature' },
  s_hallajeil: { ko: '한라산은 한국에서 제일 높은 산이에요.', rom: 'hallasaneun hangugeseo jeil nopeun sanieyo.', vi: 'Núi Halla là núi cao nhất Hàn Quốc.', t: 'nature' },
  s_eoneugyejeol: { ko: '어느 계절이 제일 좋아요?', rom: 'eoneu gyejeori jeil joayo?', vi: 'Cháu thích mùa nào nhất?', t: 'nature' },
  s_gaeuljeil: { ko: '저는 가을이 제일 좋아요.', rom: 'jeoneun gaeuri jeil joayo.', vi: 'Cháu thích mùa thu nhất.', t: 'nature' },

  // ── Khám phá đảo Jeju ──
  u_hallasan: { ko: '한라산', rom: 'hallasan', vi: 'Núi Halla (núi cao nhất Hàn Quốc, giữa đảo Jeju)', t: 'island' },
  u_dolhareubang: { ko: '돌하르방', rom: 'dolhareubang', vi: 'Tượng ông đá (biểu tượng của Jeju)', t: 'island' },
  u_gyulbat: { ko: '귤밭', rom: 'gyulbat', vi: 'Vườn quýt', t: 'island' },
  u_yuchae: { ko: '유채꽃', rom: 'yuchaekkot', vi: 'Hoa cải dầu (hoa cải vàng nở mùa xuân)', t: 'island' },
  u_olle: { ko: '올레길', rom: 'ollegil', vi: 'Đường Olle (đường đi bộ vòng quanh đảo)', t: 'island' },
  u_choga: { ko: '초가집', rom: 'chogajip', vi: 'Nhà mái tranh', t: 'island' },
  u_batdam: { ko: '밭담', rom: 'batdam', vi: 'Tường đá đen quanh ruộng (chắn gió)', t: 'island' },
  u_bawi: { ko: '바위', rom: 'bawi', vi: 'Tảng đá lớn', t: 'island' },
  u_pungcha: { ko: '풍차', rom: 'pungcha', vi: 'Cối xay gió', t: 'island' },
  u_gonghang: { ko: '공항', rom: 'gonghang', vi: 'Sân bay', t: 'island' },
  u_jeongnang: { ko: '정낭', rom: 'jeongnang', vi: 'Cổng ba thanh gỗ (báo chủ nhà có ở nhà không)', t: 'island' },
  u_jorangmal: { ko: '조랑말', rom: 'jorangmal', vi: 'Ngựa lùn (giống ngựa nhỏ của Jeju)', t: 'island' }
});

Object.assign(TOPICS, {
  sport: {
    npc: 'dohyun',
    steps: [
      { s: 'npc', ko: '안녕하세요! 저는 축구 코치 도현이에요.', rom: 'annyeonghaseyo! jeoneun chukgu kochi dohyeonieyo.', vi: 'Chào em! Anh là Dohyun, huấn luyện viên bóng đá.' },
      { learn: ['undong', 'gyeonggi', 'seonsu', 'tim'] },
      { q: 'lv', w: 'undong' },
      { q: 'rp', w: 'seonsu' },
      { q: 'lv', w: 'gyeonggi' },
      { q: 'rv', w: 'tim' },
      { s: 'npc', ko: '오늘 우리 팀 경기가 있어요. 같이 연습해요!', rom: 'oneul uri tim gyeonggiga isseoyo. gachi yeonseupaeyo!', vi: 'Hôm nay đội anh có trận đấu. Cùng tập luyện nào!' },
      { r: [['좋아요! 같이 연습해요.', 'joayo! gachi yeonseupaeyo.', 'Hay quá! Cùng tập nào.'], ['경기예요.', 'gyeonggiyeyo.', 'Là trận đấu.', 'Anh ấy rủ bạn tập, hãy đồng ý'], 'joesong'], ok: [0], h: 'Đồng ý tập cùng' },
      { learn: ['gong', 'chayo', 'deonjyeoyo', 'dallyeoyo'] },
      { q: 'lp', w: 'gong' },
      { q: 'lp', w: 'chayo' },
      { q: 'rp', w: 'deonjyeoyo' },
      { q: 'lp', w: 'dallyeoyo' },
      { learn: ['nonggu', 'yagu'] },
      { q: 'lp', w: 'nonggu' },
      { q: 'rp', w: 'yagu' },
      { gram: 'g_neungeot' },
      { s: 'npc', w: 's_museunundong' },
      { r: ['s_nonggujoa', ['농구해요 좋아해요.', 'nongguhaeyo joahaeyo.', '(sai)', 'Ghép đúng: 농구하다 → 농구하는 것을 좋아해요'], ['농구예요.', 'nongguyeyo.', 'Là bóng rổ.', 'Anh hỏi bạn thích môn nào, hãy nói bạn thích chơi gì']], ok: [0], h: 'Nói bạn thích chơi bóng rổ' },
      { s: 'npc', ko: '그럼 수영도 해요? 제주도 바다는 정말 좋아요.', rom: 'geureom suyeongdo haeyo? jejudo badaneun jeongmal joayo.', vi: 'Thế em có bơi không? Biển Jeju tuyệt lắm.' },
      { gram: 'g_mot' },
      { r: ['s_suyeongmot', ['수영을 못 좋아해요.', 'suyeongeul mot joahaeyo.', '(sai)', '못 đi với việc mình không làm được: 수영을 못 해요'], ['수영해요.', 'suyeonghaeyo.', 'Em bơi.', 'Hãy nói bạn KHÔNG biết bơi']], ok: [0], h: 'Nói bạn không biết bơi' },
      { s: 'npc', ko: '괜찮아요. 다음에 제가 가르쳐 줄게요.', rom: 'gwaenchanayo. daeume jega gareuchyeo julgeyo.', vi: 'Không sao. Lần sau anh dạy em.' },
      { learn: ['igyeoyo', 'jyeoyo', 'eungwonhaeyo'] },
      { q: 'lp', w: 'igyeoyo' },
      { q: 'lp', w: 'jyeoyo' },
      { q: 'rp', w: 'eungwonhaeyo' },
      { s: 'npc', ko: '이제 경기 시작이에요! 같이 응원해요!', rom: 'ije gyeonggi sijagieyo! gachi eungwonhaeyo!', vi: 'Trận đấu bắt đầu rồi! Cùng cổ vũ nào!' },
      { r: ['s_hwaiting', ['우리 팀이 졌어요.', 'uri timi jyeosseoyo.', 'Đội mình thua rồi.', 'Trận mới bắt đầu, hãy cổ vũ'], 'gamsa'], ok: [0], h: 'Cổ vũ đội mình' },
      { s: 'npc', ko: '골! 골! 경기가 끝났어요. 이 대 영!', rom: 'gol! gol! gyeonggiga kkeunnasseoyo. i dae yeong!', vi: 'Vào! Vào! Trận đấu kết thúc rồi. Hai không!' },
      { r: ['s_igyeosseo', ['우리 팀이 이겨요?', 'uri timi igyeoyo?', 'Đội mình thắng à?', 'Trận đã xong: dùng quá khứ 이겼어요'], ['우리 팀이 응원해요.', 'uri timi eungwonhaeyo.', 'Đội mình cổ vũ.', 'Hãy nói đội mình đã thắng']], ok: [0], h: 'Reo lên: đội mình thắng rồi' },
      { q: 'build', w: 's_igyeosseo', tiles: ['우리', '팀이', '이겼어요'], extra: ['팀을'] },
      { q: 'mc', ins: 'Người này KHÔNG chơi được môn nào?', ko: '저는 야구하는 것을 좋아해요. 하지만 농구는 못 해요. 키가 작아요.', ch: ['Bóng rổ', 'Bóng chày', 'Bóng đá', 'Bơi'], a: 0, vi: '농구는 못 해요 = không chơi được bóng rổ', pv: 'Tôi thích chơi bóng chày. Nhưng bóng rổ thì tôi không chơi được. Tôi thấp.' },
      { q: 'mc', ins: 'Nghe: hôm qua chuyện gì xảy ra?', audio: '어제 우리 팀이 축구 경기에서 이겼어요.', ch: ['Đội mình thắng trận bóng đá', 'Đội mình thua trận bóng đá', 'Đội mình thắng trận bóng rổ', 'Không có trận đấu nào'], a: 0, vi: '축구 경기에서 이겼어요 = đã thắng trận bóng đá', pv: 'Hôm qua đội mình đã thắng trận bóng đá.' },
      { q: 'type', w: 'gong' },
      { q: 'dict', w: 'undong' },
      { s: 'npc', w: 's_chukguhalkka' },
      { r: [['좋아요! 내일 봐요.', 'joayo! naeil bwayo.', 'Được ạ! Mai gặp nhé.'], ['축구했어요.', 'chukguhaesseoyo.', 'Đã đá bóng.', 'Anh rủ bạn ngày mai, hãy đồng ý'], 'joesong'], ok: [0], h: 'Nhận lời hẹn ngày mai' }
    ]
  },

  medic: {
    npc: 'seo',
    steps: [
      { s: 'npc', ko: '어서 오세요. 저는 약사 서지은이에요.', rom: 'eoseo oseyo. jeoneun yaksa seojieunieyo.', vi: 'Mời vào. Tôi là dược sĩ Seo Jieun.' },
      { learn: ['yaksa'] },
      { q: 'lv', w: 'yaksa' },
      { s: 'npc', w: 's_eodiapa' },
      { learn: ['mok', 'gichim', 'kotmul'] },
      { q: 'lp', w: 'mok' },
      { q: 'lp', w: 'gichim' },
      { q: 'rp', w: 'kotmul' },
      { r: ['s_mokgichim', ['목이에요.', 'mogieyo.', 'Là cổ họng.', 'Hãy nói đầy đủ: đau họng và bị ho'], ['기침이 아파요.', 'gichimi apayo.', '(sai)', 'Bị ho nói là 기침을 해요']], ok: [0], h: 'Nói bạn đau họng và bị ho' },
      { s: 'npc', ko: '감기네요. 이 알약을 드세요.', rom: 'gamgineyo. i allyageul deuseyo.', vi: 'Bạn bị cảm rồi. Uống thuốc viên này nhé.' },
      { learn: ['allyak', 'harue', 'beon'] },
      { q: 'rp', w: 'allyak' },
      { q: 'lv', w: 'harue' },
      { q: 'rv', w: 'beon' },
      { gram: 'g_beon' },
      { r: ['s_myeotbeon', ['몇 시예요?', 'myeot siyeyo?', 'Mấy giờ rồi?', 'Hỏi số lần thì dùng 몇 번'], 'gamsa'], ok: [0], h: 'Hỏi một ngày uống mấy lần' },
      { s: 'npc', w: 's_sebeon' },
      { r: [['네, 하루에 세 번 먹을게요.', 'ne, harue se beon meogeulgeyo.', 'Vâng, tôi sẽ uống ngày ba lần.'], ['네, 하루에 삼 번 먹을게요.', 'ne, harue sam beon meogeulgeyo.', '(sai)', 'Đếm số lần dùng số thuần Hàn: 세 번'], ['네, 한 번 먹을게요.', 'ne, han beon meogeulgeyo.', 'Vâng, tôi uống một lần.', 'Cô dặn ba lần (세 번)']], ok: [0], h: 'Nhắc lại: ngày ba lần' },
      { learn: ['sikhu'] },
      { q: 'lv', w: 'sikhu' },
      { gram: 'g_jeonhu' },
      { s: 'npc', w: 's_siksahu' },
      { s: 'npc', w: 's_jagijeon' },
      { r: [['네, 자기 전에 먹을게요.', 'ne, jagi jeone meogeulgeyo.', 'Vâng, tôi sẽ uống trước khi ngủ.'], ['네, 자고 전에 먹을게요.', 'ne, jago jeone meogeulgeyo.', '(sai)', 'Ghép đúng: 자다 → 자기 전에'], ['네, 잔 후에 먹을게요.', 'ne, jan hue meogeulgeyo.', 'Vâng, ngủ xong tôi uống.', 'Cô dặn TRƯỚC khi ngủ (전에)']], ok: [0], h: 'Nhắc lại: uống trước khi ngủ' },
      { s: 'npc', ko: '어머, 다리는 왜 그래요?', rom: 'eomeo, darineun wae geuraeyo?', vi: 'Ơ, chân bạn bị sao thế?' },
      { learn: ['dachyeosseoyo', 'baendeu', 'yeongo'] },
      { q: 'lp', w: 'dachyeosseoyo' },
      { q: 'rp', w: 'baendeu' },
      { q: 'lp', w: 'yeongo' },
      { r: ['s_neomeojyeo', ['다쳐서 넘어졌어요.', 'dachyeoseo neomeojyeosseoyo.', 'Bị thương nên bị ngã.', 'Ngược rồi: ngã trước, bị thương sau'], ['다리예요.', 'dariyeyo.', 'Là cái chân.', 'Cô hỏi chuyện gì xảy ra với chân']], ok: [0], h: 'Nói bạn bị ngã nên chân bị thương' },
      { s: 'npc', ko: '여기 연고하고 밴드예요. 하루에 두 번 바르세요.', rom: 'yeogi yeongohago baendeuyeyo. harue du beon bareuseyo.', vi: 'Đây là thuốc mỡ và băng dán. Ngày bôi hai lần nhé.' },
      { r: [['감사합니다. 모두 얼마예요?', 'gamsahamnida. modu eolmayeyo?', 'Cảm ơn cô. Tất cả bao nhiêu tiền ạ?'], ['연고예요.', 'yeongoyeyo.', 'Là thuốc mỡ.', 'Hãy cảm ơn và hỏi giá'], 'aniyo'], ok: [0], h: 'Cảm ơn và hỏi giá' },
      { s: 'npc', ko: '모두 팔천 원이에요.', rom: 'modu palcheon wonieyo.', vi: 'Tất cả 8.000 won.' },
      { s: 'npc', w: 's_ppalli' },
      { q: 'build', w: 's_siksahu', tiles: ['식사', '후에', '드세요'], extra: ['전에'] },
      { q: 'mc', ins: 'Uống thuốc này khi nào?', ko: '이 약은 하루에 두 번 드세요. 아침하고 저녁 식사 후에 드세요.', ch: ['Sau bữa sáng và bữa tối', 'Trước bữa sáng và bữa tối', 'Ngày ba lần', 'Trước khi ngủ'], a: 0, vi: '아침하고 저녁 식사 후에 = sau bữa sáng và bữa tối', pv: 'Thuốc này uống ngày hai lần. Uống sau bữa sáng và bữa tối.' },
      { q: 'mc', ins: 'Nghe: người này bị làm sao?', audio: '어제 계단에서 넘어져서 팔을 다쳤어요.', ch: ['Ngã nên bị thương ở tay', 'Bị ho và sổ mũi', 'Đau đầu', 'Đau bụng'], a: 0, vi: '넘어져서 팔을 다쳤어요 = ngã nên bị thương ở tay (팔 = cánh tay)', pv: 'Hôm qua tôi ngã ở cầu thang nên bị thương ở tay.' },
      { q: 'type', w: 'mok' },
      { q: 'dict', w: 'gichim' },
      { r: [['고맙습니다. 안녕히 계세요.', 'gomapseumnida. annyeonghi gyeseyo.', 'Cảm ơn cô. Tôi về đây ạ.'], ['빨리 나으세요.', 'ppalli naeuseyo.', 'Mau khỏi nhé.', 'Câu này là cô nói với bạn'], 'gaseyo'], ok: [0], h: 'Cảm ơn và chào cô khi bạn đi' }
    ]
  },

  chore: {
    npc: 'mira',
    steps: [
      { s: 'npc', ko: '어서 와요! 제주 게스트하우스예요.', rom: 'eoseo wayo! jeju geseuteuhauseuyeyo.', vi: 'Chào em! Đây là nhà nghỉ Jeju.' },
      { s: 'npc', ko: '아이고, 오늘 집안일이 너무 많아요.', rom: 'aigo, oneul jibanili neomu manayo.', vi: 'Ôi, hôm nay việc nhà nhiều quá.' },
      { learn: ['jibanil'] },
      { q: 'lv', w: 'jibanil' },
      { s: 'npc', ko: '혹시 오늘 바빠요?', rom: 'hoksi oneul bappayo?', vi: 'Hôm nay em có bận không?' },
      { gram: 'g_jianh' },
      { r: ['s_bappeujianh', ['바쁘지 않았어요.', 'bappeuji anasseoyo.', 'Đã không bận.', 'Chị hỏi hôm nay: dùng hiện tại'], ['안 바쁘지 않아요.', 'an bappeuji anayo.', '(sai)', 'Chỉ phủ định một lần: 안 바빠요 hoặc 바쁘지 않아요']], ok: [0], h: 'Nói hôm nay bạn không bận' },
      { gram: 'g_lgeyo' },
      { r: ['s_dowadeuril', ['도와 주세요.', 'dowa juseyo.', 'Giúp em với.', 'Bạn là người giúp, không phải người nhờ'], ['제가 도와 드렸어요.', 'jega dowa deuryeosseoyo.', 'Em đã giúp chị rồi.', 'Hứa sẽ làm: -(으)ㄹ게요']], ok: [0], h: 'Nói bạn sẽ giúp chị' },
      { s: 'npc', ko: '고마워요! 그럼 같이 해요.', rom: 'gomawoyo! geureom gachi haeyo.', vi: 'Cảm ơn em! Vậy mình cùng làm nhé.' },
      { learn: ['cheongsohaeyo', 'ppallaehaeyo', 'seolgeojihaeyo'] },
      { q: 'lp', w: 'cheongsohaeyo' },
      { q: 'rp', w: 'ppallaehaeyo' },
      { q: 'lp', w: 'seolgeojihaeyo' },
      { s: 'npc', ko: '저는 빨래할게요. 설거지는 누가 할까요?', rom: 'jeoneun ppallaehalgeyo. seolgeojineun nuga halkkayo?', vi: 'Chị sẽ giặt đồ. Rửa bát thì ai làm nhỉ?' },
      { r: ['s_seolgeojineun', ['설거지는 제가 했어요.', 'seolgeojineun jega haesseoyo.', 'Rửa bát em làm rồi.', 'Nhận việc sắp làm: 할게요'], ['설거지해 주세요.', 'seolgeojihae juseyo.', 'Chị rửa bát giúp em.', 'Chị hỏi ai làm, hãy nhận việc']], ok: [0], h: 'Nhận việc rửa bát' },
      { learn: ['sseuregi', 'beoryeoyo', 'bunrisugeo'] },
      { q: 'rp', w: 'sseuregi' },
      { q: 'lv', w: 'beoryeoyo' },
      { q: 'lp', w: 'bunrisugeo' },
      { s: 'npc', ko: '설거지 후에 쓰레기도 버려 주세요.', rom: 'seolgeoji hue sseuregido beoryeo juseyo.', vi: 'Rửa bát xong thì đổ rác giúp chị nhé.' },
      { r: ['s_eodibeoryeo', ['쓰레기를 버리세요.', 'sseuregireul beoriseyo.', 'Chị vứt rác đi.', 'Bạn chưa biết chỗ vứt, hãy hỏi'], 'joesong'], ok: [0], h: 'Hỏi rác vứt ở đâu' },
      { s: 'npc', ko: '저기 문 옆에 버리세요. 제주도는 분리수거를 잘 해요.', rom: 'jeogi mun yeope beoriseyo. jejudoneun bullisugeoreul jal haeyo.', vi: 'Vứt cạnh cửa đằng kia nhé. Ở Jeju người ta phân loại rác kỹ lắm.' },
      { learn: ['jeongrihaeyo', 'kkaekkeutaeyo', 'deoreowoyo'] },
      { q: 'lp', w: 'jeongrihaeyo' },
      { q: 'rp', w: 'kkaekkeutaeyo' },
      { q: 'lp', w: 'deoreowoyo' },
      { s: 'npc', ko: '방도 다 정리했어요. 어때요?', rom: 'bangdo da jeongnihaesseoyo. eottaeyo?', vi: 'Phòng chị cũng dọn gọn rồi. Thế nào?' },
      { r: ['s_kkaekkeutane', ['방이 더러워요.', 'bangi deoreowoyo.', 'Phòng bẩn.', 'Phòng vừa dọn xong, hãy khen'], ['정말 깨끗했어요.', 'jeongmal kkaekkeutaesseoyo.', 'Đã sạch thật.', 'Khen ngay lúc thấy: -네요']], ok: [0], h: 'Khen phòng sạch (vừa thấy)' },
      { q: 'build', w: 's_dowadeuril', tiles: ['제가', '도와', '드릴게요'], extra: ['드렸어요'] },
      { q: 'mc', ins: 'Chủ nhật người này làm gì?', ko: '저는 주말에 집안일을 해요. 토요일에는 청소하고 일요일에는 빨래해요.', ch: ['Giặt quần áo', 'Quét dọn', 'Rửa bát', 'Đổ rác'], a: 0, vi: '일요일에는 빨래해요 = chủ nhật thì giặt đồ', pv: 'Cuối tuần tôi làm việc nhà. Thứ bảy tôi quét dọn, chủ nhật thì giặt đồ.' },
      { q: 'mc', ins: 'Nghe: người nói sẽ làm gì?', audio: '설거지는 제가 할게요. 엄마는 좀 쉬세요.', ch: ['Rửa bát', 'Giặt đồ', 'Nấu cơm', 'Đi ngủ'], a: 0, vi: '설거지는 제가 할게요 = rửa bát để con làm', pv: 'Rửa bát để con làm. Mẹ nghỉ một chút đi.' },
      { q: 'type', w: 'sseuregi' },
      { q: 'dict', w: 'jibanil' },
      { s: 'npc', ko: '정말 고마워요. 덕분에 일이 빨리 끝났어요!', rom: 'jeongmal gomawoyo. deokbune iri ppalli kkeunnasseoyo!', vi: 'Cảm ơn em nhiều. Nhờ em mà xong việc nhanh!' },
      { r: [['아니에요. 다음에 또 도와 드릴게요.', 'anieyo. daeume tto dowa deurilgeyo.', 'Không có gì ạ. Lần sau em lại giúp chị.'], ['네, 고마워요.', 'ne, gomawoyo.', 'Vâng, cảm ơn.', 'Chị cảm ơn bạn, hãy đáp lại khiêm tốn'], 'joesong'], ok: [0], h: 'Đáp lại lời cảm ơn' }
    ]
  },

  nature: {
    npc: 'taeho',
    steps: [
      { s: 'npc', ko: '반가워요! 저는 올레길 안내원 태호예요.', rom: 'bangawoyo! jeoneun ollegil annaewon taehoyeyo.', vi: 'Chào cháu! Chú là Taeho, hướng dẫn viên đường Olle.' },
      { s: 'npc', ko: '같이 올레길을 걸어요. 제주도는 자연이 정말 아름다워요.', rom: 'gachi ollegireul georeoyo. jejudoneun jayeoni jeongmal areumdawoyo.', vi: 'Cùng đi bộ đường Olle nào. Thiên nhiên Jeju đẹp lắm.' },
      { learn: ['jayeon', 'gyeongchi', 'areumdawoyo'] },
      { q: 'lv', w: 'jayeon' },
      { q: 'rv', w: 'gyeongchi' },
      { q: 'lv', w: 'areumdawoyo' },
      { s: 'npc', ko: '여기 보세요. 바다하고 산이 다 보여요.', rom: 'yeogi boseyo. badahago sani da boyeoyo.', vi: 'Nhìn đây này. Thấy cả biển lẫn núi.' },
      { r: ['s_gyeongchiareum', ['경치가 아름다웠어요.', 'gyeongchiga areumdawosseoyo.', 'Phong cảnh đã đẹp.', 'Khen ngay lúc thấy: -네요'], ['경치가 아름답어요.', 'gyeongchiga areumdabeoyo.', '(sai)', 'Gốc ㅂ: 아름답다 → 아름다워요, 아름답네요']], ok: [0], h: 'Khen phong cảnh đẹp (vừa thấy)' },
      { learn: ['haneul', 'gureum', 'byeol'] },
      { q: 'lp', w: 'haneul' },
      { q: 'rp', w: 'gureum' },
      { q: 'lp', w: 'byeol' },
      { s: 'npc', ko: '오늘은 하늘이 맑고 구름이 없어요. 밤에는 별이 정말 많아요.', rom: 'oneureun haneuri malgo gureumi eopseoyo. bameneun byeori jeongmal manayo.', vi: 'Hôm nay trời trong, không có mây. Ban đêm có rất nhiều sao.' },
      { learn: ['dol', 'mal'] },
      { q: 'lp', w: 'dol' },
      { q: 'rp', w: 'mal' },
      { s: 'npc', ko: '제주도에는 돌하고 바람이 많아요. 저기 말도 있어요!', rom: 'jejudoeneun dolhago barami manayo. jeogi maldo isseoyo!', vi: 'Jeju có nhiều đá và gió. Đằng kia còn có ngựa nữa!' },
      { learn: ['nopayo', 'najayo', 'neolbeoyo', 'joyonghaeyo'] },
      { q: 'lp', w: 'nopayo' },
      { q: 'lp', w: 'najayo' },
      { q: 'rv', w: 'neolbeoyo' },
      { q: 'rp', w: 'joyonghaeyo' },
      { gram: 'g_boda' },
      { s: 'npc', ko: '저기 한라산이에요. 서울의 남산을 알아요? 어느 산이 더 높아요?', rom: 'jeogi hallasanieyo. seourui namsaneul arayo? eoneu sani deo nopayo?', vi: 'Kia là núi Halla. Cháu biết núi Namsan ở Seoul chứ? Núi nào cao hơn?' },
      { r: ['s_namsanboda', ['남산이 한라산보다 더 높아요.', 'namsani hallasanboda deo nopayo.', 'Núi Namsan cao hơn núi Halla.', 'Ngược rồi: núi Halla cao hơn nhiều'], ['한라산보다 남산이 더 높아요.', 'hallasanboda namsani deo nopayo.', 'Namsan cao hơn Halla.', 'Ngược rồi: 보다 đánh dấu núi bị đem ra so']], ok: [0], h: 'Nói núi Halla cao hơn núi Namsan' },
      { gram: 'g_jeil' },
      { s: 'npc', w: 's_hallajeil' },
      { s: 'npc', w: 's_eoneugyejeol' },
      { r: ['s_gaeuljeil', ['가을이에요.', 'gaeurieyo.', 'Là mùa thu.', 'Nói đầy đủ: 가을이 제일 좋아요'], ['가을보다 좋아요.', 'gaeulboda joayo.', 'Thích hơn mùa thu.', 'Chú hỏi mùa nào NHẤT: 제일']], ok: [0], h: 'Nói bạn thích mùa thu nhất' },
      { s: 'npc', ko: '저는 봄이 제일 좋아요. 봄에는 유채꽃이 정말 예뻐요.', rom: 'jeoneun bomi jeil joayo. bomeneun yuchaekkochi jeongmal yeppeoyo.', vi: 'Chú thích mùa xuân nhất. Mùa xuân hoa cải vàng đẹp lắm.' },
      { q: 'build', w: 's_namsanboda', tiles: ['한라산이', '남산보다', '더', '높아요'], extra: ['낮아요'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '제주도는 바다가 아름다워요. 그리고 한라산이 있어요. 한라산은 한국에서 제일 높은 산이에요.', ch: ['Núi Halla là núi cao nhất Hàn Quốc', 'Núi Namsan cao hơn núi Halla', 'Jeju không có biển', 'Núi Halla ở Seoul'], a: 0, vi: '한국에서 제일 높은 산 = núi cao nhất Hàn Quốc', pv: 'Biển Jeju đẹp. Và có núi Halla. Núi Halla là núi cao nhất Hàn Quốc.' },
      { q: 'mc', ins: 'Nghe: hôm nay thế nào?', audio: '오늘은 어제보다 더 추워요. 바람도 많이 불어요.', ch: ['Lạnh hơn hôm qua', 'Nóng hơn hôm qua', 'Không có gió', 'Ấm hơn hôm qua'], a: 0, vi: '어제보다 더 추워요 = lạnh hơn hôm qua', pv: 'Hôm nay lạnh hơn hôm qua. Gió cũng thổi nhiều.' },
      { q: 'type', w: 'byeol' },
      { q: 'dict', w: 'haneul' },
      { s: 'npc', ko: '오늘 같이 걸어서 정말 좋았어요.', rom: 'oneul gachi georeoseo jeongmal joasseoyo.', vi: 'Hôm nay đi bộ cùng cháu vui thật.' },
      { r: [['저도요! 정말 감사합니다.', 'jeodoyo! jeongmal gamsahamnida.', 'Cháu cũng vậy! Cảm ơn chú nhiều ạ.'], ['네, 걸었어요.', 'ne, georeosseoyo.', 'Vâng, đã đi bộ.', 'Chú nói vui, hãy đáp lại'], 'joesong'], ok: [0], h: 'Đáp lại và cảm ơn chú' }
    ]
  }
});

Object.assign(GRAMMAR, {
  g_neungeot: {
    r: 'jeju', title: '-는 것을 좋아해요', mean: 'thích (làm việc gì)',
    rows: [['농구하는 것을 좋아해요', 'nongguhaneun geoseul joahaeyo', 'Tôi thích chơi bóng rổ'], ['책 읽는 것을 좋아해요', 'chaek ingneun geoseul joahaeyo', 'Tôi thích đọc sách'], ['노래하는 것을 좋아해요', 'noraehaneun geoseul joahaeyo', 'Tôi thích hát'], ['뭐 하는 것을 좋아해요?', 'mwo haneun geoseul joahaeyo?', 'Bạn thích làm gì?'], ['걷는 걸 좋아해요', 'geonneun geol joahaeyo', 'Tôi thích đi bộ (nói nhanh: 것을 → 걸)']],
    text: 'Động từ bỏ 다 rồi thêm 는 것: 하다 → 하는 것, 먹다 → 먹는 것, 읽다 → 읽는 것. Cụm “việc làm …” này là một danh từ, nên ghép như N + 을/를 좋아해요 đã học. Nói nhanh thì 것을 → 걸. Gốc tận cùng ㄹ thì mất ㄹ: 만들다 → 만드는 것.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '저는 사진을 (  ) 것을 좋아해요.', ch: ['찍는', '찍어', '찍고', '찍은'], a: 0, vi: '찍다 → bỏ 다 → 찍는 것', pv: 'Tôi thích (  ) ảnh.', chv: ['chụp (việc chụp)', 'chụp (dạng -어)', 'chụp và', 'đã chụp'] },
      { ins: 'Từ gốc 만들다 (làm): “Tôi thích làm đồ ăn”', ch: ['음식을 만드는 것을 좋아해요.', '음식을 만들는 것을 좋아해요.', '음식을 만들어 것을 좋아해요.', '음식을 만들고 것을 좋아해요.'], a: 0, vi: 'Gốc tận cùng ㄹ mất ㄹ → 만드는 것', chv: ['Tôi thích làm đồ ăn.', 'sai: gốc ㄹ phải mất ㄹ', 'sai', 'sai'] }
    ]
  },
  g_mot: {
    r: 'jeju', title: '못 + động từ', mean: 'không … được, không biết …',
    rows: [['저는 수영을 못 해요', 'jeoneun suyeongeul mot haeyo', 'Tôi không biết bơi'], ['매운 음식을 못 먹어요', 'maeun eumsigeul mot meogeoyo', 'Tôi không ăn được đồ cay'], ['어제 잠을 못 잤어요', 'eoje jameul mot jasseoyo', 'Hôm qua tôi không ngủ được'], ['다리가 아파서 못 가요', 'dariga apaseo mot gayo', 'Chân đau nên tôi không đi được'], ['농구 못 해요', 'nonggu mot haeyo', 'Tôi không chơi được bóng rổ']],
    text: 'Đặt 못 ngay trước động từ: 못 가요, 못 먹어요. Nghĩa là muốn mà không làm được (không biết, không đủ sức, hoàn cảnh không cho). Còn 안 + động từ đã học là không làm vì không muốn. Động từ có 하다 thì đặt 못 trước 해요: 수영을 못 해요, 농구 못 해요. 못 không đi với tính từ. Nghĩa gần với -(으)ㄹ 수 없어요 nhưng ngắn hơn.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '다리를 다쳐서 오늘 축구를 (  ).', ch: ['못 해요', '잘 해요', '해 봤어요', '하고 싶어요'], a: 0, vi: 'Bị thương nên không chơi được → 못 해요', pv: 'Chân bị thương nên hôm nay tôi (  ) bóng đá.', chv: ['không chơi được', 'chơi giỏi', 'đã từng chơi', 'muốn chơi'] },
      { ins: '“Tôi không ăn được kimchi” nói thế nào?', ch: ['김치를 못 먹어요.', '못 김치를 먹어요.', '김치를 먹어 못 해요.', '김치를 못 먹지 마세요.'], a: 0, vi: '못 đứng ngay trước động từ', chv: ['Tôi không ăn được kimchi.', 'sai: 못 đứng ngay trước động từ', 'sai', 'sai'] }
    ]
  },
  g_beon: {
    r: 'jeju', title: 'Số thuần Hàn + 번 · 하루에 …', mean: '… lần · mỗi ngày …',
    rows: [['하루에 세 번 드세요', 'harue se beon deuseyo', 'Ngày uống ba lần'], ['일주일에 두 번 운동해요', 'iljuire du beon undonghaeyo', 'Mỗi tuần tôi tập thể dục hai lần'], ['한 달에 한 번 가요', 'han dare han beon gayo', 'Mỗi tháng tôi đi một lần'], ['하루에 몇 번 먹어요?', 'harue myeot beon meogeoyo?', 'Một ngày uống mấy lần?'], ['제주도에 두 번 가 봤어요', 'jejudoe du beon ga bwasseoyo', 'Tôi đã đến Jeju hai lần']],
    text: 'Đếm số lần dùng số thuần Hàn + 번, giống cách nói tuổi với 살: 한 번, 두 번, 세 번, 네 번 (하나 → 한, 둘 → 두, 셋 → 세, 넷 → 네). Khoảng thời gian + 에 nghĩa là “trong mỗi”: 하루에 (mỗi ngày), 일주일에 (mỗi tuần), 한 달에 (mỗi tháng). Hỏi số lần: 몇 번.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '이 약은 하루에 (  ) 번 드세요. 아침, 점심, 저녁에요.', ch: ['세', '삼', '셋', '셋째'], a: 0, vi: 'Ba lần → 세 번 (số thuần Hàn, dạng rút gọn)', pv: 'Thuốc này uống ngày (  ) lần. Sáng, trưa, tối.', chv: ['ba (đứng trước 번)', 'ba (số Hán-Hàn)', 'ba (đứng một mình)', 'thứ ba'] },
      { ins: '“Mỗi tuần tôi tập thể dục hai lần” nói thế nào?', ch: ['일주일에 두 번 운동해요.', '일주일에 이 번 운동해요.', '일주일 두 번에 운동해요.', '일주일에 둘 번 운동해요.'], a: 0, vi: 'Khoảng thời gian + 에, rồi 두 번', chv: ['Mỗi tuần tôi tập thể dục hai lần.', 'sai: đếm lần dùng số thuần Hàn', 'sai: 에 gắn sau 일주일', 'sai: 둘 → 두 trước 번'] }
    ]
  },
  g_jeonhu: {
    r: 'jeju', title: '-기 전에 · -(으)ㄴ 후에', mean: 'trước khi … · sau khi …',
    rows: [['자기 전에 이 약을 드세요', 'jagi jeone i yageul deuseyo', 'Uống thuốc này trước khi ngủ'], ['식사 후에 드세요', 'siksa hue deuseyo', 'Uống sau bữa ăn'], ['밥을 먹은 후에 산책해요', 'babeul meogeun hue sanchaekaeyo', 'Ăn cơm xong tôi đi dạo'], ['수업 전에 숙제를 해요', 'sueop jeone sukjereul haeyo', 'Trước giờ học tôi làm bài tập'], ['운동한 후에 물을 마셔요', 'undonghan hue mureul masyeoyo', 'Tập thể dục xong tôi uống nước']],
    text: 'Danh từ + 전에 / 후에: 식사 전에 (trước bữa ăn), 수업 후에 (sau giờ học). Động từ + 기 전에: bỏ 다 thêm 기 (자다 → 자기 전에). Động từ + (으)ㄴ 후에: không có phụ âm cuối thì thêm ㄴ (하다 → 한 후에), có phụ âm cuối thì thêm 은 (먹다 → 먹은 후에). Chữ 식후 trên hộp thuốc là 식사 후.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '(  ) 전에 손을 씻으세요.', ch: ['밥을 먹기', '밥을 먹은', '밥을 먹고', '밥을 먹어'], a: 0, vi: 'Trước khi → -기 전에', pv: 'Trước khi (  ) hãy rửa tay.', chv: ['ăn cơm (dạng -기)', 'đã ăn cơm (dạng -은)', 'ăn cơm và', 'ăn cơm (dạng -어)'] },
      { ins: 'Từ gốc 운동하다 (tập thể dục): “sau khi tập thể dục”', ch: ['운동한 후에', '운동하은 후에', '운동하기 후에', '운동해 후에'], a: 0, vi: '하 không có phụ âm cuối → 한 후에', chv: ['sau khi tập thể dục', 'sai', 'sai: -기 đi với 전에', 'sai'] }
    ]
  },
  g_jianh: {
    r: 'jeju', title: '-지 않아요', mean: 'không … (cách phủ định dài)',
    rows: [['오늘은 바쁘지 않아요', 'oneureun bappeuji anayo', 'Hôm nay tôi không bận'], ['방이 더럽지 않아요', 'bangi deoreopji anayo', 'Phòng không bẩn'], ['저는 고기를 먹지 않아요', 'jeoneun gogireul meokji anayo', 'Tôi không ăn thịt'], ['별로 춥지 않아요', 'byeollo chupji anayo', 'Không lạnh lắm'], ['안 바빠요', 'an bappayo', 'Không bận (cách ngắn với 안)']],
    text: 'Bỏ 다 rồi thêm 지 않아요, không cần nhìn phụ âm cuối: 바쁘다 → 바쁘지 않아요. Nghĩa giống 안 + động từ / tính từ đã học (안 바빠요), nhưng nghe nhẹ nhàng hơn và hay dùng khi viết. Quá khứ: -지 않았어요. Chỉ phủ định một lần: không nói 안 바쁘지 않아요.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '이 방은 (  ). 아주 깨끗해요.', ch: ['더럽지 않아요', '더러워요', '더러울게요', '더럽고 있어요'], a: 0, vi: 'Rất sạch → không bẩn', pv: 'Phòng này (  ). Rất sạch sẽ.', chv: ['không bẩn', 'bẩn', 'sai: tính từ không dùng -ㄹ게요', 'sai'] },
      { ins: '“Tôi không uống cà phê” cách nói dài là:', ch: ['커피를 마시지 않아요.', '커피를 안 마시지 않아요.', '커피를 마셔지 않아요.', '커피를 마시 않아요.'], a: 0, vi: '마시다 → bỏ 다 → 마시지 않아요', chv: ['Tôi không uống cà phê.', 'sai: phủ định hai lần', 'sai', 'sai: thiếu 지'] }
    ]
  },
  g_lgeyo: {
    r: 'jeju', title: '-(으)ㄹ게요', mean: 'tôi sẽ … (hứa, nhận làm)',
    rows: [['제가 도와 드릴게요', 'jega dowa deurilgeyo', 'Để tôi giúp'], ['설거지는 제가 할게요', 'seolgeojineun jega halgeyo', 'Rửa bát để tôi làm'], ['내일 다시 올게요', 'naeil dasi olgeyo', 'Mai tôi sẽ quay lại'], ['이거 먹을게요', 'igeo meogeulgeyo', 'Tôi sẽ ăn cái này'], ['빨리 갈게요', 'ppalli galgeyo', 'Tôi sẽ đến ngay']],
    text: 'Bỏ 다: không có phụ âm cuối thì thêm ㄹ게요 (하다 → 할게요), có phụ âm cuối thì thêm 을게요 (먹다 → 먹을게요). Gốc tận cùng ㄹ chỉ thêm 게요 (만들다 → 만들게요). Đọc 게 thành [께]: 할게요 [할께요]. Dùng khi hứa hoặc nhận làm việc gì, thường là vì người nghe. Chỉ nói về mình và không dùng để hỏi. Kế hoạch bình thường thì dùng -(으)ㄹ 거예요 đã học.',
    drill: [
      { ins: 'Bạn quên mang ô. Người bạn nói “Để tớ cho cậu mượn ô”:', ch: ['제가 우산을 빌려 줄게요.', '우산을 빌려 주세요.', '우산을 빌려 줬어요.', '우산을 빌려 주지 마세요.'], a: 0, vi: 'Hứa làm giúp → -(으)ㄹ게요', chv: ['Để tôi cho bạn mượn ô.', 'Cho tôi mượn ô.', 'Tôi đã cho mượn ô.', 'Đừng cho mượn ô.'] },
      { ins: 'Từ gốc 먹다 (ăn): “Tôi sẽ ăn (cái này)”', ch: ['먹을게요', '먹ㄹ게요', '먹게요', '먹어게요'], a: 0, vi: '먹 có phụ âm cuối → 먹을게요', chv: ['Tôi sẽ ăn', 'sai', 'sai: thiếu 을', 'sai'] }
    ]
  },
  g_boda: {
    r: 'jeju', title: 'N + 보다 (더)', mean: '… hơn N',
    rows: [['한라산이 남산보다 더 높아요', 'hallasani namsanboda deo nopayo', 'Núi Halla cao hơn núi Namsan'], ['오늘이 어제보다 추워요', 'oneuri eojeboda chuwoyo', 'Hôm nay lạnh hơn hôm qua'], ['저는 커피보다 차를 더 좋아해요', 'jeoneun keopiboda chareul deo joahaeyo', 'Tôi thích trà hơn cà phê'], ['버스보다 지하철이 빨라요', 'beoseuboda jihacheori ppallayo', 'Tàu điện ngầm nhanh hơn xe buýt'], ['제주도가 서울보다 조용해요', 'jejudoga seoulboda joyonghaeyo', 'Jeju yên tĩnh hơn Seoul']],
    text: '보다 gắn ngay sau cái bị đem ra so: A이/가 B보다 + tính từ = A … hơn B. Thêm 더 (hơn) cho rõ, có thể bỏ. Đổi chỗ A và B vẫn đúng vì 보다 luôn đánh dấu B: 남산보다 한라산이 더 높아요 cũng là “Halla cao hơn Namsan”.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '비행기가 기차(  ) 더 빨라요.', ch: ['보다', '하고', '에서', '도'], a: 0, vi: 'So sánh → 보다', pv: 'Máy bay nhanh (  ) tàu hỏa.', chv: ['hơn', 'và', 'ở', 'cũng'] },
      { ins: '“Tôi thích mùa hè hơn mùa đông” nói thế nào?', ch: ['저는 겨울보다 여름을 더 좋아해요.', '저는 여름보다 겨울을 더 좋아해요.', '저는 겨울하고 여름을 좋아해요.', '저는 겨울보다 여름이 더 추워요.'], a: 0, vi: '보다 gắn sau mùa đông (cái bị đem ra so)', chv: ['Tôi thích mùa hè hơn mùa đông.', 'Tôi thích mùa đông hơn mùa hè.', 'Tôi thích mùa đông và mùa hè.', 'Mùa hè lạnh hơn mùa đông.'] }
    ]
  },
  g_jeil: {
    r: 'jeju', title: '제일 · 가장', mean: '… nhất',
    rows: [['한라산은 한국에서 제일 높은 산이에요', 'hallasaneun hangugeseo jeil nopeun sanieyo', 'Núi Halla là núi cao nhất Hàn Quốc'], ['어느 계절이 제일 좋아요?', 'eoneu gyejeori jeil joayo?', 'Bạn thích mùa nào nhất?'], ['저는 가을이 제일 좋아요', 'jeoneun gaeuri jeil joayo', 'Tôi thích mùa thu nhất'], ['우리 반에서 민수가 가장 커요', 'uri baneseo minsuga gajang keoyo', 'Trong lớp, Minsu cao nhất'], ['제일 맛있는 음식이 뭐예요?', 'jeil masinneun eumsigi mwoyeyo?', 'Món nào ngon nhất?']],
    text: 'Đặt 제일 hoặc 가장 trước tính từ, động từ: 제일 높아요 (cao nhất). 가장 trang trọng hơn, hay dùng khi viết. Phạm vi so sánh + 에서: 한국에서 (ở Hàn Quốc), 우리 반에서 (trong lớp mình). Đứng trước danh từ thì đổi tính từ như bài Tính từ + (으)ㄴ + N: 높다 → 높은 산 (núi cao).',
    drill: [
      { ins: 'Chọn từ đúng', ko: '저는 과일 중에서 귤을 (  ) 좋아해요.', ch: ['제일', '보다', '도', '못'], a: 0, vi: 'Nhất → 제일', pv: 'Trong các loại trái cây, tôi thích quýt (  ).', chv: ['nhất', 'hơn (gắn sau danh từ)', 'cũng', 'không … được'] },
      { ins: '“Seoul là thành phố lớn nhất Hàn Quốc” nói thế nào?', ch: ['서울은 한국에서 제일 큰 도시예요.', '서울은 한국보다 제일 큰 도시예요.', '서울은 한국에서 제일 커 도시예요.', '서울은 한국에서 제일 크은 도시예요.'], a: 0, vi: 'Phạm vi + 에서; 크다 → 큰 + danh từ', chv: ['Seoul là thành phố lớn nhất Hàn Quốc.', 'sai: phạm vi dùng 에서', 'sai: trước danh từ dùng 큰', 'sai: 크다 → 큰'] }
    ]
  }
});

TESTS.jeju = [
  { sec: 'nghe', audio: '무슨 운동을 좋아해요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['농구하는 것을 좋아해요.', '운동이에요.', '네, 좋아해요.', '농구가 높아요.'], a: 0, vi: 'Hỏi môn thể thao → nói môn mình thích.', pv: 'Bạn thích môn thể thao nào?', chv: ['Tôi thích chơi bóng rổ.', 'Là thể thao.', 'Vâng, tôi thích.', 'Bóng rổ cao.'] },
  { sec: 'nghe', audio: '하루에 몇 번 먹어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['세 번 먹어요.', '하루예요.', '약국에 가요.', '네, 먹어요.'], a: 0, vi: 'Hỏi 몇 번 → trả lời số lần.', pv: 'Một ngày uống mấy lần?', chv: ['Uống ba lần.', 'Là một ngày.', 'Tôi đi hiệu thuốc.', 'Vâng, tôi uống.'] },
  { sec: 'nghe', audio: '왜 다리를 다쳤어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['넘어져서요.', '다리예요.', '네, 다쳤어요.', '빨리 나으세요.'], a: 0, vi: 'Hỏi 왜 → trả lời lý do bằng -아/어서(요).', pv: 'Sao bạn bị thương ở chân?', chv: ['Vì tôi bị ngã.', 'Là cái chân.', 'Vâng, bị thương.', 'Mau khỏi nhé.'] },
  { sec: 'nghe', audio: '설거지는 누가 할까요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['제가 할게요.', '설거지예요.', '네, 했어요.', '설거지를 좋아해요?'], a: 0, vi: 'Hỏi ai làm → nhận việc bằng -(으)ㄹ게요.', pv: 'Rửa bát thì ai làm nhỉ?', chv: ['Để tôi làm.', 'Là rửa bát.', 'Vâng, đã làm.', 'Bạn thích rửa bát à?'] },
  { sec: 'nghe', audio: '어느 계절이 제일 좋아요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['저는 가을이 제일 좋아요.', '계절이에요.', '네, 좋아요.', '가을보다 좋아요.'], a: 0, vi: 'Hỏi 제일 → trả lời cái mình thích nhất.', pv: 'Bạn thích mùa nào nhất?', chv: ['Tôi thích mùa thu nhất.', 'Là mùa.', 'Vâng, thích.', 'Thích hơn mùa thu.'] },
  { sec: 'nghe', audio: '어제 우리 팀이 농구 경기에서 졌어요. 그래서 기분이 안 좋아요.', ins: 'Vì sao người này không vui?', ch: ['Đội thua trận bóng rổ', 'Đội thắng trận bóng rổ', 'Bị thương ở chân', 'Bị cảm'], a: 0, vi: '농구 경기에서 졌어요 = thua trận bóng rổ', pv: 'Hôm qua đội tôi thua trận bóng rổ. Vì vậy tôi không vui.' },
  { sec: 'đọc', ko: '이 약은 식후 30분에 드세요. 하루에 두 번 드세요.', ins: 'Uống thuốc này thế nào?', ch: ['Sau bữa ăn 30 phút, ngày hai lần', 'Trước bữa ăn, ngày hai lần', 'Sau bữa ăn, ngày ba lần', 'Trước khi ngủ, ngày một lần'], a: 0, vi: '식후 = sau bữa ăn; 하루에 두 번 = ngày hai lần.', pv: 'Thuốc này uống sau bữa ăn 30 phút. Ngày uống hai lần.' },
  { sec: 'đọc', ko: '가: 어느 산이 더 높아요?\n나: 한라산이 남산(    ) 더 높아요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['보다', '하고', '에서', '도'], a: 0, vi: 'So sánh → N보다 더.', pv: 'A: Núi nào cao hơn?  B: Núi Halla cao (  ) núi Namsan.', chv: ['hơn', 'và', 'ở', 'cũng'] },
  { sec: 'đọc', ko: '저는 집안일 중에서 청소를 제일 좋아해요. 하지만 설거지는 좋아하지 않아요.', ins: 'Câu nào đúng?', ch: ['Người này không thích rửa bát', 'Người này thích rửa bát nhất', 'Người này không thích quét dọn', 'Người này không làm việc nhà'], a: 0, vi: '좋아하지 않아요 = không thích.', pv: 'Trong các việc nhà, tôi thích quét dọn nhất. Nhưng tôi không thích rửa bát.' },
  { sec: 'đọc', ko: '가: 쓰레기 좀 버려 주세요.\n나: 네, 지금 (    ).', ins: 'Chọn từ điền vào chỗ trống.', ch: ['버릴게요', '버리세요', '버리지 마세요', '버렸어요?'], a: 0, vi: 'Nhận lời làm ngay → -(으)ㄹ게요.', pv: 'A: Đổ rác giúp tôi nhé.  B: Vâng, tôi (  ) ngay.', chv: ['sẽ đổ', 'hãy đổ', 'đừng đổ', 'đã đổ rồi à?'] }
];

Object.assign(NPCS, {
  dohyun: { name: 'Anh Dohyun', ko: '축구 코치 도현', topic: 'sport' },
  seo: { name: 'Dược sĩ Seo', ko: '약사 서지은', topic: 'medic' },
  mira: { name: 'Chị Mira', ko: '게스트하우스 사장님 미라', topic: 'chore' },
  taeho: { name: 'Chú Taeho', ko: '올레길 안내원 태호', topic: 'nature' },
  haenyeo: { name: 'Bà haenyeo Go', ko: '해녀 고 할머니', topic: 'test' }
});

QUEST.done_hanok = { text: 'Bay ra đảo Jeju', npc: null };
Object.assign(QUEST, {
  sport: { text: 'Tập bóng với anh Dohyun ở sân bóng', npc: 'dohyun' },
  medic: { text: 'Ghé hiệu thuốc của dược sĩ Seo', npc: 'seo' },
  chore: { text: 'Giúp chị Mira dọn nhà nghỉ', npc: 'mira' },
  nature: { text: 'Đi đường Olle với chú Taeho', npc: 'taeho' },
  test_jeju: { text: 'Thi thử với bà haenyeo Go bên bờ đá', npc: 'haenyeo' },
  done_jeju: { text: 'Vùng 9 sắp mở. Ôn từ và ngữ pháp trong Sổ từ nhé', npc: null }
});

TEST_INTRO.jeju = [
  { s: 'npc', ko: '어서 와요. 나는 바다에서 일하는 해녀예요.', rom: 'eoseo wayo. naneun badaeseo ilhaneun haenyeoyeyo.', vi: 'Chào cháu. Bà là haenyeo, người lặn biển bắt hải sản.' },
  { s: 'npc', ko: '시험을 잘 보면 귤을 줄게요.', rom: 'siheomeul jal bomyeon gyureul julgeyo.', vi: 'Cháu làm tốt bài thi thử thì bà cho quýt. 6 câu nghe, 4 câu đọc, giống đề TOPIK I.' }
];
