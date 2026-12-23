// Hàn Du Ký — Vùng 14: Vịnh sinh thái Suncheon (TOPIK 2, vùng 5). Bảo vệ môi trường, thời tiết và thiên tai, ngắm chim di cư, một ngày làm nông
REGIONS.suncheon = { n: 14, lv: 2, name: 'Vịnh sinh thái Suncheon', ko: '순천만 습지', short: 'Suncheon', topics: ['eco', 'climate', 'birds', 'farm'], test: 'hanjang', explore: 'wetland', spawn: [130, 640] };
REGION_ORDER.push('suncheon');
Object.assign(TOPIC_NAME, { eco: 'Bảo vệ môi trường', climate: 'Thời tiết và thiên tai', birds: 'Ngắm chim di cư', farm: 'Một ngày làm nông', wetland: 'Khám phá vịnh Suncheon' });
Object.assign(TOPIC_KO, { eco: '환경 보호', climate: '기후와 재난', birds: '철새 관찰', farm: '농촌 체험', wetland: '순천만' });

Object.assign(W, {
  // ── Bảo vệ môi trường ──
  hwangyeong: { ko: '환경', rom: 'hwangyeong', vi: 'Môi trường', t: 'eco', ic: 'i:environment' },
  oyeom: { ko: '오염', rom: 'oyeom', vi: 'Sự ô nhiễm (오염돼요 = bị ô nhiễm)', t: 'eco', ic: 'i:pollution' },
  jaehwaryong: { ko: '재활용', rom: 'jaehwaryong', vi: 'Việc tái chế (재활용해요)', t: 'eco', ic: 'i:recyclemark' },
  ilhoeyongpum: { ko: '일회용품', rom: 'ilhoeyongpum', vi: 'Đồ dùng một lần (cốc giấy, ống hút, hộp nhựa…)', t: 'eco', ic: 'i:disposable' },
  peullaseutik: { ko: '플라스틱', rom: 'peullaseutik', vi: 'Nhựa, đồ nhựa', t: 'eco', ic: 'i:plastic' },
  binil: { ko: '비닐', rom: 'binil', vi: 'Nilon, túi nilon (비닐봉지)', t: 'eco', ic: 'i:plasticbag' },
  julyeoyo: { ko: '줄여요', rom: 'juryeoyo', vi: 'Giảm bớt, làm ít đi — từ gốc 줄이다', t: 'eco', ic: 'i:reduce' },
  jikyeoyo: { ko: '지켜요', rom: 'jikyeoyo', vi: 'Giữ gìn, bảo vệ; tuân thủ (규칙을 지켜요) — từ gốc 지키다', t: 'eco', ic: 'i:protect' },
  teombeulleo: { ko: '텀블러', rom: 'teombeulleo', vi: 'Bình nước, cốc mang theo dùng nhiều lần', t: 'eco', ic: 'i:tumbler' },
  s_oyeomdwaeyo: { ko: '플라스틱 쓰레기 때문에 바다가 오염돼요.', rom: 'peullaseutik sseuregi ttaemune badaga oyeomdwaeyo.', vi: 'Biển bị ô nhiễm vì rác nhựa.', t: 'eco' },
  s_sseugittaemune: { ko: '일회용 컵을 많이 쓰기 때문에 쓰레기가 늘어요.', rom: 'ilhoeyong keobeul mani sseugi ttaemune sseuregiga neureoyo.', vi: 'Vì dùng nhiều cốc dùng một lần nên rác tăng lên.', t: 'eco' },
  s_teombeulleo: { ko: '저는 일회용 컵 대신에 텀블러를 가지고 다녀요.', rom: 'jeoneun ilhoeyong keop daesine teombeulleoreul gajigo danyeoyo.', vi: 'Tôi mang theo bình nước riêng thay cho cốc dùng một lần.', t: 'eco' },
  s_nanwoseo: { ko: '쓰레기는 종류별로 나눠서 버려야 해요.', rom: 'sseuregineun jongnyubyeollo nanwoseo beoryeoya haeyo.', vi: 'Rác phải chia theo từng loại rồi mới vứt.', t: 'eco' },
  s_sseuyeoinneun: { ko: '안내문에 쓰여 있는 대로 버리세요.', rom: 'annaemune sseuyeo inneun daero beoriseyo.', vi: 'Hãy vứt đúng như bảng hướng dẫn ghi.', t: 'eco' },
  s_baeundaero: { ko: '배운 대로 해 보니까 어렵지 않아요.', rom: 'baeun daero hae bonikka eoryeopji anayo.', vi: 'Làm đúng như đã học thì thấy không khó.', t: 'eco' },

  // ── Thời tiết và thiên tai ──
  gihu: { ko: '기후', rom: 'gihu', vi: 'Khí hậu', t: 'climate', ic: 'i:climate' },
  onnanhwa: { ko: '지구 온난화', rom: 'jigu onnanhwa', vi: 'Hiện tượng trái đất nóng lên', t: 'climate', ic: 'i:warming' },
  gamum: { ko: '가뭄', rom: 'gamum', vi: 'Hạn hán', t: 'climate', ic: 'i:drought' },
  simhaejyeoyo: { ko: '심해져요', rom: 'simhaejyeoyo', vi: 'Trở nên nghiêm trọng hơn, nặng thêm — từ gốc 심해지다', t: 'climate', ic: 'i:worsen' },
  hongsu: { ko: '홍수', rom: 'hongsu', vi: 'Lũ lụt', t: 'climate', ic: 'i:flood' },
  pihae: { ko: '피해', rom: 'pihae', vi: 'Thiệt hại (피해를 입어요 = bị thiệt hại)', t: 'climate', ic: 'i:damage' },
  taepung: { ko: '태풍', rom: 'taepung', vi: 'Bão', t: 'climate', ic: 'i:typhoon' },
  gyeongbo: { ko: '경보', rom: 'gyeongbo', vi: 'Cảnh báo (태풍 경보 = cảnh báo bão)', t: 'climate', ic: 'i:alert' },
  daepihaeyo: { ko: '대피해요', rom: 'daepihaeyo', vi: 'Sơ tán, đi lánh nạn — từ gốc 대피하다', t: 'climate', ic: 'i:evacuate' },
  s_deowojigo: { ko: '여름이 해마다 점점 더워지고 있어요.', rom: 'yeoreumi haemada jeomjeom deowojigo isseoyo.', vi: 'Mùa hè mỗi năm một nóng dần lên.', t: 'climate' },
  s_simhaejyeosseoyo: { ko: '비가 안 와서 가뭄이 심해졌어요.', rom: 'biga an waseo gamumi simhaejyeosseoyo.', vi: 'Trời không mưa nên hạn hán nặng thêm.', t: 'climate' },
  s_oljido: { ko: '내일 태풍이 올지도 몰라요.', rom: 'naeil taepungi oljido mollayo.', vi: 'Ngày mai có thể có bão.', t: 'climate' },
  s_chwisodoel: { ko: '내일 갯벌 체험은 취소될지도 몰라요.', rom: 'naeil getbeol cheheomeun chwisodoeljido mollayo.', vi: 'Buổi trải nghiệm bãi bùn ngày mai có thể bị huỷ.', t: 'climate' },
  s_gyeongboga: { ko: '태풍 경보가 내리면 바로 대피하세요.', rom: 'taepung gyeongboga naerimyeon baro daepihaseyo.', vi: 'Nếu có cảnh báo bão thì hãy sơ tán ngay.', t: 'climate' },
  s_bisang: { ko: '비상 가방을 미리 싸 놓으세요.', rom: 'bisang gabangeul miri ssa noeuseyo.', vi: 'Hãy chuẩn bị sẵn túi đồ khẩn cấp.', t: 'climate' },

  // ── Ngắm chim di cư ──
  cheolsae: { ko: '철새', rom: 'cheolsae', vi: 'Chim di cư (chim bay đi bay về theo mùa)', t: 'birds', ic: 'i:migbird' },
  durumi: { ko: '두루미', rom: 'durumi', vi: 'Chim sếu', t: 'birds', ic: 'i:crane' },
  narawayo: { ko: '날아와요', rom: 'narawayo', vi: 'Bay đến — từ gốc 날아오다 (날아가요 = bay đi)', t: 'birds', ic: 'i:flyin' },
  myeoljong: { ko: '멸종', rom: 'myeoljong', vi: 'Sự tuyệt chủng (멸종 위기 = có nguy cơ tuyệt chủng)', t: 'birds', ic: 'i:endangered' },
  mangwongyeong: { ko: '망원경', rom: 'mangwongyeong', vi: 'Ống nhòm, kính viễn vọng', t: 'birds', ic: 'i:binoculars' },
  gwanchal: { ko: '관찰', rom: 'gwanchal', vi: 'Việc quan sát (관찰해요)', t: 'birds', ic: 'i:observe' },
  nalgae: { ko: '날개', rom: 'nalgae', vi: 'Cánh (của chim)', t: 'birds', ic: 'i:wing' },
  galdae: { ko: '갈대', rom: 'galdae', vi: 'Cây lau sậy', t: 'birds', ic: 'i:reed' },
  getbeol: { ko: '갯벌', rom: 'getbeol', vi: 'Bãi bùn ven biển (bãi triều)', t: 'birds', ic: 'i:mudflat' },
  s_narawayo: { ko: '겨울이 되면 흑두루미가 시베리아에서 날아와요.', rom: 'gyeouri doemyeon heukdurumiga siberiaeseo narawayo.', vi: 'Đến mùa đông, sếu đen bay từ Siberia đến đây.', t: 'birds' },
  s_myeoljong: { ko: '흑두루미는 멸종 위기에 있는 새예요.', rom: 'heukdurumineun myeoljong wigie inneun saeyeyo.', vi: 'Sếu đen là loài chim đang có nguy cơ tuyệt chủng.', t: 'birds' },
  s_georeumyeonseo: { ko: '데크길을 걸으면서 철새를 관찰할 수 있어요.', rom: 'dekeugireul georeumyeonseo cheolsaereul gwanchalhal su isseoyo.', vi: 'Có thể vừa đi trên đường gỗ vừa quan sát chim di cư.', t: 'birds' },
  s_soriga: { ko: '큰 소리를 내면 새들이 놀라요.', rom: 'keun sorireul naemyeon saedeuri nollayo.', vi: 'Nếu làm ồn to, chim sẽ giật mình.', t: 'birds' },
  s_geotdaga: { ko: '데크길을 걷다가 게를 봤어요.', rom: 'dekeugireul geotdaga gereul bwasseoyo.', vi: 'Đang đi trên đường gỗ thì tôi thấy con cua.', t: 'birds' },
  s_jjikdaga: { ko: '사진을 찍다가 새가 날아갔어요.', rom: 'sajineul jjikdaga saega naragasseoyo.', vi: 'Đang chụp ảnh thì chim bay mất.', t: 'birds' },

  // ── Một ngày làm nông ──
  nongsa: { ko: '농사', rom: 'nongsa', vi: 'Việc làm nông, trồng trọt (농사를 지어요 = làm nông)', t: 'farm', ic: 'i:farming' },
  nongbu: { ko: '농부', rom: 'nongbu', vi: 'Người nông dân', t: 'farm', ic: 'i:farmer' },
  non: { ko: '논', rom: 'non', vi: 'Ruộng lúa nước', t: 'farm', ic: 'i:paddy' },
  byeo: { ko: '벼', rom: 'byeo', vi: 'Cây lúa (khi còn trên ruộng)', t: 'farm', ic: 'i:riceplant' },
  simeoyo: { ko: '심어요', rom: 'simeoyo', vi: 'Trồng, cấy — từ gốc 심다', t: 'farm', ic: 'i:plant' },
  suhwak: { ko: '수확', rom: 'suhwak', vi: 'Việc thu hoạch, gặt (수확해요)', t: 'farm', ic: 'i:harvest' },
  heuk: { ko: '흙', rom: 'heuk', vi: 'Đất', t: 'farm', ic: 'i:soil' },
  ttam: { ko: '땀', rom: 'ttam', vi: 'Mồ hôi (땀을 흘려요 = đổ mồ hôi)', t: 'farm', ic: 'i:sweat' },
  sigol: { ko: '시골', rom: 'sigol', vi: 'Nông thôn, miền quê', t: 'farm', ic: 'i:countryside' },
  s_simgo: { ko: '봄에 모를 심고 가을에 벼를 수확해요.', rom: 'bome moreul simgo gaeure byeoreul suhwakaeyo.', vi: 'Mùa xuân cấy mạ, mùa thu gặt lúa.', t: 'farm' },
  s_heulgeul: { ko: '흙을 만지면 마음이 편해져요.', rom: 'heulgeul manjimyeon maeumi pyeonhaejyeoyo.', vi: 'Sờ vào đất thì lòng thấy thư thái.', t: 'farm' },
  s_amuri: { ko: '아무리 힘들어도 끝까지 할게요.', rom: 'amuri himdeureodo kkeutkkaji halgeyo.', vi: 'Dù vất vả đến mấy tôi cũng sẽ làm đến cùng.', t: 'farm' },
  s_amuribappa: { ko: '아무리 바빠도 밥은 꼭 먹어야 해요.', rom: 'amuri bappado babeun kkok meogeoya haeyo.', vi: 'Dù bận đến mấy cũng phải ăn cơm.', t: 'farm' },
  s_himdeuldeora: { ko: '직접 해 보니까 농사가 정말 힘들더라고요.', rom: 'jikjeop hae bonikka nongsaga jeongmal himdeuldeoragoyo.', vi: 'Tự làm thử mới thấy làm nông vất vả thật đấy.', t: 'farm' },
  s_makdeora: { ko: '시골 공기가 정말 맑더라고요.', rom: 'sigol gonggiga jeongmal makdeoragoyo.', vi: 'Không khí ở quê trong lành thật đấy.', t: 'farm' },

  // ── Khám phá vịnh Suncheon ──
  w_suncheon: { ko: '순천', rom: 'suncheon', vi: 'Suncheon (thành phố ở tỉnh Jeollanam-do, phía nam Hàn Quốc)', t: 'wetland' },
  w_suncheonman: { ko: '순천만 습지', rom: 'suncheonman seupji', vi: 'Đầm lầy vịnh Suncheon (vùng đất ngập nước có ruộng lau sậy rất rộng)', t: 'wetland' },
  w_galdaebat: { ko: '갈대밭', rom: 'galdaebat', vi: 'Ruộng lau sậy', t: 'wetland' },
  w_dekeugil: { ko: '데크길', rom: 'dekeugil', vi: 'Đường đi lát ván gỗ', t: 'wetland' },
  w_jeonmangdae: { ko: '용산 전망대', rom: 'yongsan jeonmangdae', vi: 'Đài quan sát Yongsan (ngắm toàn cảnh vịnh lúc hoàng hôn)', t: 'wetland' },
  w_saengtaegwan: { ko: '자연생태관', rom: 'jayeonsaengtaegwan', vi: 'Bảo tàng sinh thái tự nhiên', t: 'wetland' },
  w_bunlijang: { ko: '분리배출장', rom: 'bullibaechuljang', vi: 'Khu vứt rác đã phân loại', t: 'wetland' },
  w_gisang: { ko: '기상 관측소', rom: 'gisang gwanchukso', vi: 'Trạm quan trắc khí tượng', t: 'wetland' },
  w_tamsaseon: { ko: '생태 탐사선', rom: 'saengtae tamsaseon', vi: 'Thuyền tham quan sinh thái (chạy dọc lạch nước trong vịnh)', t: 'wetland' },
  w_jeongwon: { ko: '순천만 국가정원', rom: 'suncheonman gukgajeongwon', vi: 'Vườn quốc gia vịnh Suncheon', t: 'wetland' },
  w_wondumak: { ko: '원두막', rom: 'wondumak', vi: 'Chòi canh ruộng (lều gỗ có sàn cao giữa đồng)', t: 'wetland' },
  w_jjangttungeo: { ko: '짱뚱어', rom: 'jjangttungeo', vi: 'Cá thòi lòi (cá nhảy trên bãi bùn)', t: 'wetland' },
  w_nongge: { ko: '농게', rom: 'nongge', vi: 'Cua bãi bùn có một càng đỏ rất to', t: 'wetland' },
  w_heukdurumi: { ko: '흑두루미', rom: 'heukdurumi', vi: 'Sếu đen (loài sếu mỗi mùa đông bay về vịnh Suncheon)', t: 'wetland' }
});

Object.assign(TOPICS, {
  eco: {
    npc: 'nari',
    steps: [
      { s: 'npc', ko: '안녕하세요! 저는 순천만 환경 지킴이 나리예요.', rom: 'annyeonghaseyo! jeoneun suncheonman hwangyeong jikimi nariyeyo.', vi: 'Xin chào! Tôi là Nari, người giữ gìn môi trường ở vịnh Suncheon.' },
      { learn: ['hwangyeong', 'jikyeoyo'] },
      { q: 'lp', w: 'hwangyeong' },
      { q: 'rp', w: 'jikyeoyo' },
      { s: 'npc', ko: '순천만에는 많은 생물이 살아요. 그래서 우리가 환경을 지켜야 해요.', rom: 'suncheonmaneneun maneun saengmuri sarayo. geuraeseo uriga hwangyeongeul jikyeoya haeyo.', vi: 'Ở vịnh Suncheon có rất nhiều sinh vật sống. Vì vậy chúng ta phải bảo vệ môi trường.' },
      { r: [['제가 뭘 도와드릴까요?', 'jega mwol dowadeurilkkayo?', 'Tôi có thể giúp gì ạ?'], ['환경이 없어요.', 'hwangyeongi eopseoyo.', 'Không có môi trường.', 'Hãy hỏi bạn có thể giúp gì'], 'aniyo'], ok: [0], h: 'Hỏi bạn có thể giúp gì' },
      { learn: ['oyeom', 'peullaseutik'] },
      { q: 'lp', w: 'oyeom' },
      { q: 'rp', w: 'peullaseutik' },
      { gram: 'g_ttaemune' },
      { s: 'npc', ko: '바다가 왜 오염될까요?', rom: 'badaga wae oyeomdoelkkayo?', vi: 'Vì sao biển bị ô nhiễm nhỉ?' },
      { r: ['s_oyeomdwaeyo', ['플라스틱 쓰레기 때문이에 바다가 오염돼요.', 'peullaseutik sseuregi ttaemunie badaga oyeomdwaeyo.', '(sai)', 'Danh từ + 때문에'], ['바다 때문에 플라스틱이 오염돼요.', 'bada ttaemune peullaseutigi oyeomdwaeyo.', 'Vì biển mà nhựa bị ô nhiễm.', 'Nhựa làm biển ô nhiễm, không phải ngược lại']], ok: [0], h: 'Nói biển bị ô nhiễm vì rác nhựa' },
      { s: 'npc', ko: '맞아요. 그래서 물고기와 새들이 아파요.', rom: 'majayo. geuraeseo mulgogiwa saedeuri apayo.', vi: 'Đúng vậy. Vì thế cá và chim bị ốm.' },
      { learn: ['ilhoeyongpum'] },
      { q: 'lp', w: 'ilhoeyongpum' },
      { s: 'npc', w: 's_sseugittaemune' },
      { learn: ['julyeoyo', 'teombeulleo'] },
      { q: 'lp', w: 'julyeoyo' },
      { q: 'rp', w: 'teombeulleo' },
      { s: 'npc', ko: '일회용품을 줄이려면 어떻게 해야 할까요?', rom: 'ilhoeyongpumeul juriryeomyeon eotteoke haeya halkkayo?', vi: 'Muốn giảm đồ dùng một lần thì phải làm thế nào nhỉ?' },
      { r: ['s_teombeulleo', ['저는 텀블러 대신에 일회용 컵을 가지고 다녀요.', 'jeoneun teombeulleo daesine ilhoeyong keobeul gajigo danyeoyo.', 'Tôi mang cốc dùng một lần thay cho bình nước riêng.', 'Bạn đang GIẢM đồ dùng một lần'], ['저는 일회용 컵 덕분에 텀블러를 가지고 다녀요.', 'jeoneun ilhoeyong keop deokbune teombeulleoreul gajigo danyeoyo.', '(sai)', 'Thay vì: 대신에']], ok: [0], h: 'Nói bạn mang bình nước riêng thay cho cốc dùng một lần' },
      { s: 'npc', ko: '와, 정말 잘하고 있네요!', rom: 'wa, jeongmal jalhago inneyo!', vi: 'Oa, bạn làm tốt lắm!' },
      { learn: ['jaehwaryong', 'binil'] },
      { q: 'lp', w: 'jaehwaryong' },
      { q: 'rp', w: 'binil' },
      { s: 'npc', w: 's_nanwoseo' },
      { gram: 'g_daero' },
      { s: 'npc', w: 's_sseuyeoinneun' },
      { r: [['이 비닐은 어디에 버려요?', 'i binireun eodie beoryeoyo?', 'Túi nilon này vứt vào đâu ạ?'], ['비닐을 먹어요?', 'binireul meogeoyo?', 'Ăn túi nilon à?', 'Hãy hỏi vứt túi nilon vào đâu'], 'aniyo'], ok: [0], h: 'Hỏi túi nilon vứt vào đâu' },
      { s: 'npc', ko: '비닐은 깨끗하게 씻어서 비닐 통에 넣으세요. 플라스틱 병은 라벨을 떼고 버리세요.', rom: 'binireun kkaekkeutage ssiseoseo binil tonge neoeuseyo. peullaseutik byeongeun rabereul ttego beoriseyo.', vi: 'Túi nilon thì rửa sạch rồi bỏ vào thùng nilon. Chai nhựa thì bóc nhãn ra rồi mới vứt.' },
      { r: ['s_baeundaero', ['배울 대로 해 보니까 어렵지 않아요.', 'baeul daero hae bonikka eoryeopji anayo.', '(sai)', 'Đã học rồi: 배운 대로'], ['배운 대로 해 보니까 너무 어려워요.', 'baeun daero hae bonikka neomu eoryeowoyo.', 'Làm đúng như đã học thì thấy khó quá.', 'Bạn thấy KHÔNG khó']], ok: [0], h: 'Nói làm theo như đã học thì thấy không khó' },
      { q: 'build', w: 's_oyeomdwaeyo', tiles: ['플라스틱', '쓰레기', '때문에', '바다가', '오염돼요.'], extra: ['덕분에'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '분리배출 안내\n플라스틱: 깨끗하게 씻어서 버리세요.\n종이 상자: 접어서 버리세요.\n음식물 쓰레기는 여기에 버리면 안 돼요.', ch: ['Nhựa phải rửa sạch, không được vứt rác thức ăn ở đây', 'Hộp giấy để nguyên, không gấp', 'Rác thức ăn bỏ vào đây', 'Nhựa vứt luôn không cần rửa'], a: 0, vi: '깨끗하게 씻어서 = rửa sạch rồi; 음식물 쓰레기는 여기에 버리면 안 돼요 = không được vứt rác thức ăn ở đây', pv: 'Hướng dẫn phân loại rác. Nhựa: rửa sạch rồi hãy vứt. Hộp giấy: gấp lại rồi vứt. Không được vứt rác thức ăn ở đây.' },
      { q: 'mc', ins: 'Nghe: vì sao rác giảm?', audio: '요즘 일회용 컵을 쓰지 않기 때문에 쓰레기가 많이 줄었어요.', ch: ['Vì không dùng cốc dùng một lần nữa', 'Vì có nhiều thùng rác', 'Vì cốc giấy rẻ hơn', 'Rác không giảm, tăng lên'], a: 0, vi: '쓰지 않기 때문에 = vì không dùng; 많이 줄었어요 = giảm nhiều', pv: 'Dạo này vì không dùng cốc dùng một lần nên rác đã giảm nhiều.' },
      { q: 'type', w: 'hwangyeong' },
      { q: 'dict', w: 'jaehwaryong' },
      { s: 'npc', ko: '도와줘서 고마워요. 순천만이 더 깨끗해졌어요!', rom: 'dowajwoseo gomawoyo. suncheonmani deo kkaekkeutaejyeosseoyo!', vi: 'Cảm ơn bạn đã giúp. Vịnh Suncheon sạch hơn rồi!' },
      { r: [['저도 앞으로 일회용품을 줄일게요!', 'jeodo apeuro ilhoeyongpumeul jurilgeyo!', 'Từ nay tôi cũng sẽ giảm đồ dùng một lần!'], ['네, 플라스틱을 많이 쓸게요.', 'ne, peullaseutigeul mani sseulgeyo.', 'Vâng, tôi sẽ dùng nhiều đồ nhựa.', 'Hãy hứa bảo vệ môi trường'], 'aniyo'], ok: [0], h: 'Hứa từ nay sẽ giảm đồ dùng một lần' }
    ]
  },

  climate: {
    npc: 'taehow',
    steps: [
      { s: 'npc', ko: '어서 오세요. 여기는 순천 기상 관측소예요. 저는 연구원 강태호예요.', rom: 'eoseo oseyo. yeogineun suncheon gisang gwanchuksoyeyo. jeoneun yeonguwon gang taehoyeyo.', vi: 'Chào bạn. Đây là trạm quan trắc khí tượng Suncheon. Tôi là Kang Taeho, nghiên cứu viên.' },
      { learn: ['gihu', 'onnanhwa'] },
      { q: 'lp', w: 'gihu' },
      { q: 'rp', w: 'onnanhwa' },
      { s: 'npc', ko: '요즘 지구 온난화 때문에 기후가 많이 바뀌고 있어요.', rom: 'yojeum jigu onnanhwa ttaemune gihuga mani bakkwigo isseoyo.', vi: 'Dạo này vì trái đất nóng lên nên khí hậu đang thay đổi nhiều.' },
      { gram: 'g_jida' },
      { s: 'npc', w: 's_deowojigo' },
      { r: [['맞아요. 베트남도 점점 더워지고 있어요.', 'majayo. beteunamdo jeomjeom deowojigo isseoyo.', 'Đúng vậy. Việt Nam cũng đang nóng dần lên.'], ['맞아요. 베트남도 점점 덥어지고 있어요.', 'majayo. beteunamdo jeomjeom deobeojigo isseoyo.', '(sai)', 'Gốc ㅂ: 덥다 → 더워지다'], 'aniyo'], ok: [0], h: 'Đồng ý: Việt Nam cũng đang nóng dần lên' },
      { learn: ['gamum', 'simhaejyeoyo'] },
      { q: 'lp', w: 'gamum' },
      { q: 'rp', w: 'simhaejyeoyo' },
      { s: 'npc', w: 's_simhaejyeosseoyo' },
      { learn: ['hongsu', 'pihae'] },
      { q: 'lp', w: 'hongsu' },
      { q: 'rp', w: 'pihae' },
      { s: 'npc', ko: '반대로 여름에는 비가 너무 많이 와서 홍수 피해도 생겨요.', rom: 'bandaero yeoreumeneun biga neomu mani waseo hongsu pihaedo saenggyeoyo.', vi: 'Ngược lại, mùa hè mưa quá nhiều nên cũng có thiệt hại do lũ lụt.' },
      { r: [['베트남 중부에도 홍수가 자주 나요.', 'beteunam jungbuedo hongsuga jaju nayo.', 'Miền Trung Việt Nam cũng hay bị lũ lụt.'], ['베트남에는 홍수가 맛있어요.', 'beteunameneun hongsuga masisseoyo.', 'Ở Việt Nam lũ lụt ngon.', 'Hãy kể về lũ lụt ở Việt Nam'], 'aniyo'], ok: [0], h: 'Kể miền Trung Việt Nam cũng hay bị lũ' },
      { learn: ['taepung', 'gyeongbo'] },
      { q: 'lp', w: 'taepung' },
      { q: 'rp', w: 'gyeongbo' },
      { s: 'npc', ko: '그런데 지금 남쪽 바다에서 태풍이 올라오고 있어요.', rom: 'geureonde jigeum namjjok badaeseo taepungi ollaogo isseoyo.', vi: 'Mà hiện giờ có một cơn bão đang tiến lên từ vùng biển phía nam.' },
      { gram: 'g_jidomolla' },
      { s: 'npc', w: 's_oljido' },
      { s: 'npc', ko: '내일 무슨 계획 있어요?', rom: 'naeil museun gyehoek isseoyo?', vi: 'Mai bạn có kế hoạch gì không?' },
      { r: ['s_chwisodoel', ['내일 갯벌 체험은 취소될지도 알아요.', 'naeil getbeol cheheomeun chwisodoeljido arayo.', '(sai)', 'Có thể: -(으)ㄹ지도 몰라요'], ['내일 갯벌 체험은 취소됐어요.', 'naeil getbeol cheheomeun chwisodwaesseoyo.', 'Buổi trải nghiệm bãi bùn ngày mai đã bị huỷ rồi.', 'Chưa chắc chắn, chỉ là CÓ THỂ']], ok: [0], h: 'Nói buổi trải nghiệm bãi bùn ngày mai có thể bị huỷ' },
      { learn: ['daepihaeyo'] },
      { q: 'lp', w: 'daepihaeyo' },
      { s: 'npc', w: 's_gyeongboga' },
      { r: [['어디로 대피해야 해요?', 'eodiro daepihaeya haeyo?', 'Phải sơ tán đi đâu ạ?'], ['언제 태풍을 만들어요?', 'eonje taepungeul mandeureoyo?', 'Khi nào làm ra bão?', 'Hãy hỏi phải sơ tán đi đâu'], 'aniyo'], ok: [0], h: 'Hỏi phải sơ tán đi đâu' },
      { s: 'npc', ko: '마을 회관으로 가면 돼요.', rom: 'maeul hoegwaneuro gamyeon dwaeyo.', vi: 'Bạn đến nhà văn hoá của làng là được.' },
      { s: 'npc', w: 's_bisang' },
      { r: [['네, 오늘 밤에 미리 싸 놓을게요.', 'ne, oneul bame miri ssa noeulgeyo.', 'Vâng, tối nay tôi sẽ chuẩn bị sẵn.'], ['네, 태풍이 와서 좋아요.', 'ne, taepungi waseo joayo.', 'Vâng, bão đến nên vui.', 'Hãy nói bạn sẽ chuẩn bị trước'], 'aniyo'], ok: [0], h: 'Nói tối nay bạn sẽ chuẩn bị sẵn' },
      { q: 'build', w: 's_deowojigo', tiles: ['여름이', '해마다', '점점', '더워지고', '있어요.'], extra: ['덥어지고'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '기상 특보\n태풍 경보: 오늘 밤 ~ 내일 오후\n바람이 아주 강하게 불고 비가 많이 오겠습니다.\n바닷가에 가지 마세요.', ch: ['Cảnh báo bão từ tối nay đến chiều mai, đừng ra bờ biển', 'Trời nắng đẹp cả ngày', 'Cảnh báo bão chỉ có sáng nay', 'Nên ra biển chơi'], a: 0, vi: '오늘 밤 ~ 내일 오후 = từ tối nay đến chiều mai; 바닷가에 가지 마세요 = đừng ra bờ biển', pv: 'Bản tin thời tiết đặc biệt. Cảnh báo bão: từ tối nay đến chiều mai. Gió sẽ thổi rất mạnh và mưa nhiều. Đừng ra bờ biển.' },
      { q: 'mc', ins: 'Nghe: người nói khuyên gì?', audio: '하늘이 어두워졌어요. 곧 비가 올지도 몰라요. 우산을 가지고 가세요.', ch: ['Trời tối lại, có thể sắp mưa, hãy mang ô', 'Trời đang nắng, không cần ô', 'Mưa đã tạnh rồi', 'Hãy ở nhà vì có bão'], a: 0, vi: '어두워졌어요 = đã tối lại; 비가 올지도 몰라요 = có thể sẽ mưa', pv: 'Trời đã tối sầm lại. Có thể sắp mưa. Hãy mang ô theo.' },
      { q: 'type', w: 'taepung' },
      { q: 'dict', w: 'gihu' },
      { s: 'npc', ko: '조심하세요! 날씨 소식은 매일 확인하세요.', rom: 'josimhaseyo! nalssi sosigeun maeil hwaginhaseyo.', vi: 'Cẩn thận nhé! Hãy xem tin thời tiết mỗi ngày.' },
      { r: [['네, 알려 주셔서 감사합니다!', 'ne, allyeo jusyeoseo gamsahamnida!', 'Vâng, cảm ơn anh đã cho biết!'], ['네, 태풍 경보예요.', 'ne, taepung gyeongboyeyo.', 'Vâng, là cảnh báo bão.', 'Hãy cảm ơn anh'], 'aniyo'], ok: [0], h: 'Cảm ơn anh đã cho biết' }
    ]
  },

  birds: {
    npc: 'ryubird',
    steps: [
      { s: 'npc', ko: '쉿, 조용히요. 저기 새들이 보여요?', rom: 'swit, joyonghiyo. jeogi saedeuri boyeoyo?', vi: 'Suỵt, khẽ thôi. Cháu có thấy đàn chim đằng kia không?' },
      { s: 'npc', ko: '나는 새를 연구하는 류 박사예요.', rom: 'naneun saereul yeonguhaneun ryu baksayeyo.', vi: 'Ông là tiến sĩ Ryu, người nghiên cứu chim.' },
      { learn: ['cheolsae', 'durumi'] },
      { q: 'lp', w: 'cheolsae' },
      { q: 'rp', w: 'durumi' },
      { learn: ['narawayo'] },
      { q: 'lp', w: 'narawayo' },
      { s: 'npc', w: 's_narawayo' },
      { r: [['와, 그렇게 먼 곳에서 날아와요?', 'wa, geureoke meon goseseo narawayo?', 'Oa, chúng bay từ nơi xa như thế ạ?'], ['와, 비행기를 타고 와요?', 'wa, bihaenggireul tago wayo?', 'Oa, chúng đi máy bay đến ạ?', 'Sếu tự BAY đến'], 'aniyo'], ok: [0], h: 'Ngạc nhiên vì chim bay từ nơi rất xa' },
      { learn: ['myeoljong'] },
      { q: 'lp', w: 'myeoljong' },
      { s: 'npc', w: 's_myeoljong' },
      { r: [['그럼 우리가 잘 보호해야겠네요.', 'geureom uriga jal bohohaeyagenneyo.', 'Vậy chúng ta phải bảo vệ chúng thật tốt.'], ['그럼 많이 잡아야겠네요.', 'geureom mani jabayagenneyo.', 'Vậy phải bắt thật nhiều.', 'Loài sắp tuyệt chủng thì phải BẢO VỆ'], 'aniyo'], ok: [0], h: 'Nói chúng ta phải bảo vệ loài chim này' },
      { learn: ['mangwongyeong', 'gwanchal'] },
      { q: 'lp', w: 'mangwongyeong' },
      { q: 'rp', w: 'gwanchal' },
      { s: 'npc', ko: '이 망원경으로 한번 관찰해 보세요.', rom: 'i mangwongyeongeuro hanbeon gwanchalhae boseyo.', vi: 'Cháu thử quan sát bằng ống nhòm này xem.' },
      { learn: ['nalgae'] },
      { q: 'lp', w: 'nalgae' },
      { r: [['날개가 정말 커요! 머리는 하얗고 몸은 검은색이에요.', 'nalgaega jeongmal keoyo! meorineun hayako momeun geomeunsaegieyo.', 'Cánh to thật! Đầu thì trắng, thân thì màu đen.'], ['날개가 없어요.', 'nalgaega eopseoyo.', 'Không có cánh.', 'Hãy tả con sếu bạn thấy'], 'aniyo'], ok: [0], h: 'Tả con sếu: cánh to, đầu trắng, thân đen' },
      { learn: ['galdae', 'getbeol'] },
      { q: 'lp', w: 'galdae' },
      { q: 'rp', w: 'getbeol' },
      { gram: 'g_myeonseo' },
      { s: 'npc', w: 's_georeumyeonseo' },
      { s: 'npc', ko: '갈대밭에서는 어떻게 다녀야 할까요?', rom: 'galdaebateseoneun eotteoke danyeoya halkkayo?', vi: 'Ở ruộng lau thì nên đi lại thế nào nhỉ?' },
      { r: [['조용히 걸으면서 새를 봐야 해요.', 'joyonghi georeumyeonseo saereul bwaya haeyo.', 'Phải vừa đi khẽ vừa ngắm chim.'], ['조용히 걸면서 새를 봐야 해요.', 'joyonghi geolmyeonseo saereul bwaya haeyo.', '(sai)', 'Gốc ㄷ: 걷다 → 걸으면서'], ['크게 노래하면서 새를 봐야 해요.', 'keuge noraehamyeonseo saereul bwaya haeyo.', 'Phải vừa hát to vừa ngắm chim.', 'Ở đây phải giữ YÊN LẶNG']], ok: [0], h: 'Nói phải vừa đi khẽ vừa ngắm chim' },
      { s: 'npc', w: 's_soriga' },
      { gram: 'g_daga' },
      { s: 'npc', ko: '아까 데크길에서 뭘 봤어요?', rom: 'akka dekeugireseo mwol bwasseoyo?', vi: 'Lúc nãy trên đường gỗ cháu thấy gì?' },
      { r: ['s_geotdaga', ['데크길을 걸다가 게를 봤어요.', 'dekeugireul geoldaga gereul bwasseoyo.', '(sai)', 'Trước 다가 thì 걷 không đổi: 걷다가'], ['게를 보다가 데크길을 걸었어요.', 'gereul bodaga dekeugireul georeosseoyo.', 'Đang xem cua thì tôi đi bộ.', 'Bạn đang ĐI thì thấy cua']], ok: [0], h: 'Kể đang đi trên đường gỗ thì thấy con cua' },
      { s: 'npc', ko: '나는 아까 흑두루미를 봤는데…', rom: 'naneun akka heukdurumireul bwanneunde...', vi: 'Lúc nãy ông thấy một con sếu đen, mà…' },
      { s: 'npc', w: 's_jjikdaga' },
      { r: [['아쉽네요. 다음에는 꼭 찍으세요!', 'aswimneyo. daeumeneun kkok jjigeuseyo!', 'Tiếc quá. Lần sau ông nhất định chụp được nhé!'], ['좋네요. 새가 없어요.', 'jonneyo. saega eopseoyo.', 'Hay quá. Không có chim.', 'Hãy tiếc cùng ông'], 'aniyo'], ok: [0], h: 'Tiếc cùng ông và chúc lần sau chụp được' },
      { q: 'build', w: 's_georeumyeonseo', tiles: ['데크길을', '걸으면서', '철새를', '관찰할 수', '있어요.'], extra: ['걷다가'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '철새 관찰 안내\n관찰 기간: 11월 ~ 3월\n큰 소리를 내지 마세요.\n새에게 먹이를 주면 안 돼요.', ch: ['Mùa xem chim từ tháng 11 đến tháng 3, không được cho chim ăn', 'Xem chim được quanh năm', 'Nên cho chim ăn', 'Được nói to'], a: 0, vi: '11월 ~ 3월 = tháng 11 đến tháng 3; 먹이를 주면 안 돼요 = không được cho ăn', pv: 'Hướng dẫn quan sát chim di cư. Thời gian quan sát: tháng 11 đến tháng 3. Đừng làm ồn. Không được cho chim ăn.' },
      { q: 'mc', ins: 'Nghe: người này thích làm gì?', audio: '저는 음악을 들으면서 산책하는 걸 좋아해요.', ch: ['Vừa nghe nhạc vừa đi dạo', 'Nghe nhạc xong rồi mới đi dạo', 'Không thích đi dạo', 'Vừa hát vừa nấu ăn'], a: 0, vi: '들으면서 = vừa nghe; 산책하는 걸 좋아해요 = thích đi dạo', pv: 'Tôi thích vừa nghe nhạc vừa đi dạo.' },
      { q: 'type', w: 'cheolsae' },
      { q: 'dict', w: 'nalgae' },
      { s: 'npc', ko: '오늘 같이 관찰해 줘서 고마워요.', rom: 'oneul gachi gwanchalhae jwoseo gomawoyo.', vi: 'Cảm ơn cháu hôm nay đã cùng ông quan sát.' },
      { r: [['저도 감사합니다. 흑두루미를 직접 보니까 정말 신기했어요!', 'jeodo gamsahamnida. heukdurumireul jikjeop bonikka jeongmal singihaesseoyo!', 'Cháu cũng cảm ơn ông. Tận mắt thấy sếu đen thật là kỳ thú!'], ['네, 망원경이에요.', 'ne, mangwongyeongieyo.', 'Vâng, là ống nhòm.', 'Hãy cảm ơn ông'], 'aniyo'], ok: [0], h: 'Cảm ơn ông và nói tận mắt thấy sếu thật kỳ thú' }
    ]
  },

  farm: {
    npc: 'ohfarm',
    steps: [
      { s: 'npc', ko: '아이고, 젊은이 왔어요? 나는 여기서 평생 농사를 지은 오 할머니예요.', rom: 'aigo, jeolmeuni wasseoyo? naneun yeogiseo pyeongsaeng nongsareul jieun o halmeoniyeyo.', vi: 'Ôi, cháu đến rồi à? Bà là bà Oh, cả đời làm nông ở đây.' },
      { learn: ['nongsa', 'nongbu'] },
      { q: 'lp', w: 'nongsa' },
      { q: 'rp', w: 'nongbu' },
      { r: [['안녕하세요, 할머니! 오늘 농촌 체험을 하러 왔어요.', 'annyeonghaseyo, halmeoni! oneul nongchon cheheomeul hareo wasseoyo.', 'Cháu chào bà! Hôm nay cháu đến để trải nghiệm làm nông ạ.'], ['안녕하세요, 할머니! 농부예요?', 'annyeonghaseyo, halmeoni! nongbuyeyo?', 'Cháu chào bà! Bà là nông dân ạ?', 'Bà vừa nói rồi; hãy nói bạn đến để trải nghiệm'], 'aniyo'], ok: [0], h: 'Chào bà và nói bạn đến để trải nghiệm làm nông' },
      { learn: ['non', 'byeo'] },
      { q: 'lp', w: 'non' },
      { q: 'rp', w: 'byeo' },
      { s: 'npc', ko: '이 논이 다 우리 논이에요. 벼가 노랗게 익었지요?', rom: 'i noni da uri nonieyo. byeoga norake igeotjiyo?', vi: 'Cả ruộng này là của nhà bà đấy. Lúa chín vàng rồi nhỉ?' },
      { learn: ['simeoyo', 'suhwak'] },
      { q: 'lp', w: 'simeoyo' },
      { q: 'rp', w: 'suhwak' },
      { s: 'npc', w: 's_simgo' },
      { r: [['그럼 지금이 수확할 때네요!', 'geureom jigeumi suhwakal ttaeneyo!', 'Vậy bây giờ là lúc thu hoạch rồi!'], ['그럼 지금 모를 심어요?', 'geureom jigeum moreul simeoyo?', 'Vậy giờ cấy mạ ạ?', 'Lúa đã chín, bây giờ là mùa THU'], 'aniyo'], ok: [0], h: 'Nói bây giờ là lúc thu hoạch' },
      { learn: ['heuk', 'ttam'] },
      { q: 'lp', w: 'heuk' },
      { q: 'rp', w: 'ttam' },
      { s: 'npc', ko: '자, 낫으로 벼를 같이 베어 봐요. 흙이 묻어도 괜찮아요.', rom: 'ja, naseuro byeoreul gachi beeo bwayo. heulgi mudeodo gwaenchanayo.', vi: 'Nào, cùng thử cắt lúa bằng liềm (낫) nhé. Dính đất cũng không sao.' },
      { s: 'npc', w: 's_heulgeul' },
      { gram: 'g_amuri' },
      { s: 'npc', ko: '힘들면 쉬어도 돼요.', rom: 'himdeulmyeon swieodo dwaeyo.', vi: 'Mệt thì nghỉ cũng được.' },
      { r: ['s_amuri', ['아무리 힘들면 끝까지 할게요.', 'amuri himdeulmyeon kkeutkkaji halgeyo.', '(sai)', '아무리 đi với -아/어도'], ['아무리 힘들어도 지금 그만할게요.', 'amuri himdeureodo jigeum geumanhalgeyo.', 'Dù vất vả đến mấy tôi cũng nghỉ ngay bây giờ.', 'Bạn muốn làm ĐẾN CÙNG']], ok: [0], h: 'Nói dù vất vả đến mấy bạn cũng làm đến cùng' },
      { s: 'npc', ko: '허허, 땀을 많이 흘렸네요. 이제 좀 쉬고 밥 먹어요.', rom: 'heoheo, ttameul mani heullyeonneyo. ije jom swigo bap meogeoyo.', vi: 'Ha ha, cháu đổ nhiều mồ hôi quá. Giờ nghỉ chút rồi ăn cơm nào.' },
      { s: 'npc', w: 's_amuribappa' },
      { learn: ['sigol'] },
      { q: 'lp', w: 'sigol' },
      { gram: 'g_deora' },
      { s: 'npc', ko: '오늘 일해 보니까 어땠어요?', rom: 'oneul ilhae bonikka eottaesseoyo?', vi: 'Hôm nay làm thử thấy thế nào cháu?' },
      { r: ['s_himdeuldeora', ['직접 해 보니까 농사가 정말 쉽더라고요.', 'jikjeop hae bonikka nongsaga jeongmal swipdeoragoyo.', 'Tự làm thử mới thấy làm nông dễ thật.', 'Bạn đổ nhiều mồ hôi, tức là VẤT VẢ'], ['직접 해 보니까 농사가 정말 힘드더라고요.', 'jikjeop hae bonikka nongsaga jeongmal himdeudeoragoyo.', '(sai)', 'Giữ nguyên gốc 힘들 + 더라고요']], ok: [0], h: 'Kể tự làm thử mới thấy làm nông vất vả thật' },
      { s: 'npc', ko: '시골 생활은 어때요?', rom: 'sigol saenghwareun eottaeyo?', vi: 'Cháu thấy cuộc sống ở quê thế nào?' },
      { r: ['s_makdeora', ['시골 공기가 정말 나쁘더라고요.', 'sigol gonggiga jeongmal nappeudeoragoyo.', 'Không khí ở quê tệ thật.', 'Hãy khen không khí trong lành'], 'aniyo'], ok: [0], h: 'Khen không khí ở quê trong lành' },
      { s: 'npc', ko: '허허, 언제든지 또 놀러 와요.', rom: 'heoheo, eonjedeunji tto nolleo wayo.', vi: 'Ha ha, lúc nào cũng có thể ghé chơi nhé.' },
      { q: 'build', w: 's_amuri', tiles: ['아무리', '힘들어도', '끝까지', '할게요.'], extra: ['힘들면'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '농촌 체험 프로그램\n모내기 체험: 5월\n벼 베기 체험: 10월\n장화를 꼭 신고 오세요.', ch: ['Gặt lúa vào tháng 10, nhớ đi ủng', 'Cấy mạ vào tháng 10', 'Không cần đi ủng', 'Chỉ có trải nghiệm hái táo'], a: 0, vi: '벼 베기 체험: 10월 = trải nghiệm gặt lúa tháng 10; 장화를 꼭 신고 오세요 = nhớ đi ủng', pv: 'Chương trình trải nghiệm nông thôn. Trải nghiệm cấy mạ: tháng 5. Trải nghiệm gặt lúa: tháng 10. Nhớ đi ủng khi đến.' },
      { q: 'mc', ins: 'Nghe: người nói đã thấy gì?', audio: '어제 시골 할머니 댁에 갔는데 밤하늘에 별이 정말 많더라고요.', ch: ['Ở quê, trên trời đêm có rất nhiều sao', 'Trời đêm không có sao', 'Hôm qua ở nhà xem phim', 'Bà sống ở thành phố'], a: 0, vi: '별이 정말 많더라고요 = (tôi thấy) sao nhiều thật', pv: 'Hôm qua tôi về nhà bà ở quê, thấy trên trời đêm nhiều sao thật đấy.' },
      { q: 'type', w: 'nongsa' },
      { q: 'dict', w: 'non' },
      { s: 'npc', ko: '오늘 도와줘서 정말 고마워요. 이 쌀 가지고 가요.', rom: 'oneul dowajwoseo jeongmal gomawoyo. i ssal gajigo gayo.', vi: 'Hôm nay cảm ơn cháu đã giúp bà. Cầm túi gạo này về nhé.' },
      { r: [['감사합니다, 할머니! 맛있게 먹을게요.', 'gamsahamnida, halmeoni! masitge meogeulgeyo.', 'Cháu cảm ơn bà! Cháu sẽ ăn thật ngon.'], ['아니요, 쌀이 싫어요.', 'aniyo, ssari sireoyo.', 'Không, cháu ghét gạo.', 'Hãy cảm ơn bà'], 'aniyo'], ok: [0], h: 'Cảm ơn bà và nói sẽ ăn thật ngon' }
    ]
  }
});

Object.assign(GRAMMAR, {
  g_ttaemune: {
    r: 'suncheon', title: '-기 때문에 / N 때문에', mean: 'vì …, bởi vì … (nói rõ nguyên nhân)',
    rows: [['플라스틱 쓰레기 때문에 바다가 오염돼요', 'peullaseutik sseuregi ttaemune badaga oyeomdwaeyo', 'Biển bị ô nhiễm vì rác nhựa'], ['일회용 컵을 많이 쓰기 때문에 쓰레기가 늘어요', 'ilhoeyong keobeul mani sseugi ttaemune sseuregiga neureoyo', 'Vì dùng nhiều cốc dùng một lần nên rác tăng'], ['비가 많이 왔기 때문에 길이 막혀요', 'biga mani watgi ttaemune giri makyeoyo', 'Vì mưa nhiều nên đường bị tắc'], ['감기 때문에 학교에 못 갔어요', 'gamgi ttaemune hakgyoe mot gasseoyo', 'Vì bị cảm nên không đi học được'], ['내일 시험이기 때문에 공부해야 해요', 'naeil siheomigi ttaemune gongbuhaeya haeyo', 'Vì mai thi nên phải học']],
    text: 'Danh từ + 때문에 (감기 때문에 = vì bị cảm). Động từ, tính từ: bỏ 다 rồi thêm 기 때문에, không cần nhìn phụ âm cuối (쓰다 → 쓰기 때문에, 많다 → 많기 때문에). Việc đã qua: -았/었기 때문에 (왔기 때문에). Danh từ làm vị ngữ: N(이)기 때문에 (시험이기 때문에). Nghĩa giống -아/어서 đã học nhưng nhấn mạnh nguyên nhân hơn, hay gặp trong văn viết và tin tức. Vế sau không dùng câu mời, câu nhờ (-(으)세요, -(으)ㅂ시다); muốn nhờ thì dùng -(으)니까. N 때문에 thường nói lý do xấu; lý do tốt dùng 덕분에 đã học.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '태풍 (  ) 비행기가 취소됐어요.', ch: ['때문에', '덕분에', '대신에', '동안'], a: 0, vi: 'Lý do xấu → 때문에', pv: 'Chuyến bay bị huỷ (  ) bão.', chv: ['vì', 'nhờ', 'thay vì', 'trong suốt'] },
      { ins: '“Vì bận nên tôi không gọi điện được” nói thế nào?', ch: ['바쁘기 때문에 전화를 못 했어요.', '바쁜 때문에 전화를 못 했어요.', '바쁘기 때문에서 전화를 못 했어요.', '바빠 때문에 전화를 못 했어요.'], a: 0, vi: 'Tính từ + 기 때문에', chv: ['Vì bận nên tôi không gọi điện được.', 'sai: phải thêm 기', 'sai', 'sai'] }
    ]
  },
  g_daero: {
    r: 'suncheon', title: '-(으)ㄴ/는 대로 · N대로', mean: 'theo như …, đúng như …',
    rows: [['안내문에 쓰여 있는 대로 버리세요', 'annaemune sseuyeo inneun daero beoriseyo', 'Hãy vứt đúng như bảng hướng dẫn ghi'], ['배운 대로 해 보세요', 'baeun daero hae boseyo', 'Hãy làm thử đúng như đã học'], ['선생님이 말한 대로 했어요', 'seonsaengnimi malhan daero haesseoyo', 'Tôi đã làm đúng như thầy nói'], ['계획대로 잘 됐어요', 'gyehoekdaero jal dwaesseoyo', 'Mọi việc diễn ra đúng kế hoạch'], ['마음대로 고르세요', 'maeumdaero goreuseyo', 'Cứ chọn tuỳ thích']],
    text: 'Việc đã xảy ra: không có phụ âm cuối thêm ㄴ 대로 (배우다 → 배운 대로), có phụ âm cuối thêm 은 대로 (읽다 → 읽은 대로). Việc đang có, đang diễn ra: thêm 는 대로 (하다 → 하는 대로, 쓰여 있다 → 쓰여 있는 대로). Danh từ: viết liền 대로 (계획대로, 순서대로 = theo thứ tự). Nghĩa là làm giống hệt như điều đã nói, đã học, đã viết. 마음대로 = tuỳ ý, tuỳ thích.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '지도에 (  ) 대로 가면 돼요.', ch: ['나온', '나올', '나와서', '나오고'], a: 0, vi: 'Bản đồ đã chỉ ra → 나온 대로', pv: 'Cứ đi theo như bản đồ (  ) là được.', chv: ['đã chỉ ra', 'sẽ chỉ ra', 'chỉ ra nên', 'chỉ ra và'] },
      { ins: '“Hãy làm theo thứ tự” nói thế nào?', ch: ['순서대로 하세요.', '순서 대로서 하세요.', '순서한 대로 하세요.', '순서는 대로 하세요.'], a: 0, vi: 'Danh từ + 대로, viết liền', chv: ['Hãy làm theo thứ tự.', 'sai', 'sai', 'sai'] }
    ]
  },
  g_jida: {
    r: 'suncheon', title: '-아/어지다', mean: 'trở nên …, dần dần … (trạng thái thay đổi)',
    rows: [['여름이 점점 더워지고 있어요', 'yeoreumi jeomjeom deowojigo isseoyo', 'Mùa hè đang nóng dần lên'], ['가뭄이 심해졌어요', 'gamumi simhaejyeosseoyo', 'Hạn hán đã nặng thêm'], ['하늘이 어두워졌어요', 'haneuri eoduwojyeosseoyo', 'Bầu trời đã tối lại'], ['한국어가 쉬워졌어요', 'hangugeoga swiwojyeosseoyo', 'Tiếng Hàn đã dễ hơn'], ['날씨가 따뜻해질 거예요', 'nalssiga ttatteutaejil geoyeyo', 'Trời sẽ ấm dần lên']],
    text: 'Gắn vào tính từ: chia như -아/어요, bỏ 요 rồi thêm 지다 (많다 → 많아지다, 심하다 → 심해지다, 어둡다 → 어두워지다). Gốc ㅂ: 덥다 → 더워지다, 쉽다 → 쉬워지다. Sau đó chia 지다 như động từ bình thường: 더워져요, 더워졌어요, 더워지고 있어요, 더워질 거예요. Nói một trạng thái thay đổi theo thời gian. Hay đi với 점점 (dần dần), 더 (hơn), 해마다 (mỗi năm).',
    drill: [
      { ins: 'Chọn từ đúng', ko: '운동을 하니까 몸이 (  ).', ch: ['건강해졌어요', '건강했어요', '건강하지요', '건강해서'], a: 0, vi: 'Trạng thái thay đổi → 건강해지다', pv: 'Tập thể dục nên cơ thể đã (  ).', chv: ['khoẻ lên', 'đã khoẻ', 'khoẻ nhỉ', 'khoẻ nên'] },
      { ins: '“Trời lạnh dần lên” nói thế nào?', ch: ['날씨가 점점 추워져요.', '날씨가 점점 춥어져요.', '날씨가 점점 추워요지다.', '날씨가 점점 춥지다.'], a: 0, vi: '춥다 → 추워지다', chv: ['Trời lạnh dần lên.', 'sai: gốc ㅂ đổi thành 워', 'sai', 'sai'] }
    ]
  },
  g_jidomolla: {
    r: 'suncheon', title: '-(으)ㄹ지도 몰라요', mean: 'có thể …, không chừng … (đoán, chưa chắc)',
    rows: [['내일 태풍이 올지도 몰라요', 'naeil taepungi oljido mollayo', 'Mai có thể có bão'], ['갯벌 체험이 취소될지도 몰라요', 'getbeol cheheomi chwisodoeljido mollayo', 'Buổi trải nghiệm bãi bùn có thể bị huỷ'], ['길이 막힐지도 몰라요', 'giri makiljido mollayo', 'Đường có thể bị tắc'], ['그 식당은 문을 닫았을지도 몰라요', 'geu sikdangeun muneul dadasseuljido mollayo', 'Quán đó không chừng đã đóng cửa rồi'], ['우산을 가져가세요. 비가 올지도 몰라요', 'usaneul gajyeogaseyo. biga oljido mollayo', 'Mang ô đi. Có thể trời sẽ mưa']],
    text: 'Không có phụ âm cuối thêm ㄹ지도 몰라요 (오다 → 올지도 몰라요, 막히다 → 막힐지도 몰라요), có phụ âm cuối thêm 을지도 몰라요 (먹다 → 먹을지도 몰라요). Gốc ㄹ chỉ thêm 지도 몰라요 (살다 → 살지도 몰라요). Việc có thể đã xảy ra: -았/었을지도 몰라요 (닫았을지도 몰라요). Dùng khi đoán một việc có thể xảy ra nhưng không chắc, hay đi kèm lời khuyên chuẩn bị trước. Chắc chắn hơn thì dùng -(으)ㄹ 거예요 đã học.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '친구가 늦게 (  ) 몰라요.', ch: ['올지도', '오지도', '온지도', '오고도'], a: 0, vi: '오다 → 올지도 몰라요', pv: 'Bạn tôi (  ) đến muộn.', chv: ['có thể', 'sai', 'sai', 'sai'] },
      { ins: 'Bạn đoán cửa hàng không chừng đã bán hết. Câu nào đúng?', ch: ['벌써 다 팔렸을지도 몰라요.', '벌써 다 팔렸지도 몰라요.', '벌써 다 팔릴지도 알아요.', '벌써 다 팔렸을지도 몰라서요요.'], a: 0, vi: 'Việc có thể đã xảy ra: -았/었을지도 몰라요', chv: ['Không chừng đã bán hết rồi.', 'sai: thiếu 을', 'sai: phải dùng 몰라요', 'sai'] }
    ]
  },
  g_myeonseo: {
    r: 'suncheon', title: '-(으)면서', mean: 'vừa … vừa … (một người làm hai việc cùng lúc)',
    rows: [['데크길을 걸으면서 철새를 관찰해요', 'dekeugireul georeumyeonseo cheolsaereul gwanchalhaeyo', 'Vừa đi trên đường gỗ vừa quan sát chim'], ['음악을 들으면서 공부해요', 'eumageul deureumyeonseo gongbuhaeyo', 'Vừa nghe nhạc vừa học'], ['커피를 마시면서 이야기해요', 'keopireul masimyeonseo iyagihaeyo', 'Vừa uống cà phê vừa nói chuyện'], ['운전하면서 전화하면 안 돼요', 'unjeonhamyeonseo jeonhwahamyeon an dwaeyo', 'Không được vừa lái xe vừa gọi điện'], ['일하면서 대학교에 다녀요', 'ilhamyeonseo daehakgyoe danyeoyo', 'Vừa đi làm vừa học đại học']],
    text: 'Không có phụ âm cuối hoặc có ㄹ cuối thì thêm 면서 (마시다 → 마시면서, 만들다 → 만들면서), có phụ âm cuối khác thì thêm 으면서 (먹다 → 먹으면서). Gốc ㄷ: 걷다 → 걸으면서, 듣다 → 들으면서. Hai việc do cùng một người làm cùng lúc. Thì quá khứ chỉ chia ở vế sau: 먹으면서 이야기했어요.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '밥을 (  ) 텔레비전을 봐요.', ch: ['먹으면서', '먹면서', '먹다가서', '먹었으면서'], a: 0, vi: '먹다 → 먹으면서', pv: 'Tôi vừa (  ) cơm vừa xem tivi.', chv: ['ăn', 'sai: phải thêm 으', 'sai', 'sai: không chia thì ở vế trước'] },
      { ins: '“Vừa đi bộ vừa nghe nhạc” nói thế nào?', ch: ['걸으면서 음악을 들어요.', '걷으면서 음악을 들어요.', '걸면서 음악을 들어요.', '걸어서면서 음악을 들어요.'], a: 0, vi: '걷다 (gốc ㄷ) → 걸으면서', chv: ['Vừa đi bộ vừa nghe nhạc.', 'sai: ㄷ đổi thành ㄹ', 'sai: thiếu 으', 'sai'] }
    ]
  },
  g_daga: {
    r: 'suncheon', title: '-다가', mean: 'đang … thì … (việc đang làm bị ngắt, hoặc chuyển sang việc khác)',
    rows: [['데크길을 걷다가 게를 봤어요', 'dekeugireul geotdaga gereul bwasseoyo', 'Đang đi trên đường gỗ thì thấy con cua'], ['사진을 찍다가 새가 날아갔어요', 'sajineul jjikdaga saega naragasseoyo', 'Đang chụp ảnh thì chim bay mất'], ['공부하다가 잠이 들었어요', 'gongbuhadaga jami deureosseoyo', 'Đang học thì ngủ thiếp đi'], ['집에 가다가 친구를 만났어요', 'jibe gadaga chingureul mannasseoyo', 'Đang về nhà thì gặp bạn'], ['똑바로 가다가 왼쪽으로 가세요', 'ttokbaro gadaga oenjjogeuro gaseyo', 'Đi thẳng một đoạn rồi rẽ trái']],
    text: 'Bỏ 다 rồi thêm 다가, không cần nhìn phụ âm cuối: 걷다 → 걷다가, 먹다 → 먹다가, 하다 → 하다가. Vế trước là việc đang làm dở, vế sau là việc xảy ra giữa chừng hoặc việc chuyển sang. Khác -(으)면서 (hai việc cùng lúc): -다가 là việc thứ nhất bị ngắt hoặc đổi sang việc khác. Khi chỉ đường cũng hay dùng: 가다가 = đi một đoạn rồi.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '영화를 (  ) 전화가 와서 밖에 나갔어요.', ch: ['보다가', '보면서', '봐서', '보고'], a: 0, vi: 'Đang xem thì bị ngắt → 보다가', pv: 'Đang (  ) phim thì có điện thoại nên tôi ra ngoài.', chv: ['xem thì', 'vừa xem', 'xem nên', 'xem và'] },
      { ins: 'Câu nào đúng?', ch: ['밥을 먹다가 전화를 받았어요.', '밥을 먹으다가 전화를 받았어요.', '밥을 먹다 전화가요.', '밥을 먹다가서 전화를 받았어요.'], a: 0, vi: 'Gốc + 다가 + việc xảy ra giữa chừng', chv: ['Đang ăn cơm thì nghe điện thoại.', 'sai: không thêm 으', 'sai', 'sai'] }
    ]
  },
  g_deora: {
    r: 'suncheon', title: '-더라고요', mean: '(tôi thấy) … lắm, … thật đấy (kể lại điều chính mình đã thấy, đã cảm nhận)',
    rows: [['농사가 정말 힘들더라고요', 'nongsaga jeongmal himdeuldeoragoyo', '(Tôi thấy) làm nông vất vả thật đấy'], ['시골 공기가 정말 맑더라고요', 'sigol gonggiga jeongmal makdeoragoyo', 'Không khí ở quê trong lành lắm'], ['밤하늘에 별이 많더라고요', 'bamhaneure byeori manteoragoyo', 'Trên trời đêm nhiều sao lắm'], ['그 식당 음식이 맛있더라고요', 'geu sikdang eumsigi masitdeoragoyo', 'Đồ ăn quán đó ngon lắm'], ['가 보니까 친구가 벌써 와 있더라고요', 'ga bonikka chinguga beolsseo wa itdeoragoyo', 'Tôi đến thì thấy bạn đã ở đó rồi']],
    text: 'Bỏ 다 rồi thêm 더라고요, không cần nhìn phụ âm cuối: 힘들다 → 힘들더라고요, 맑다 → 맑더라고요, 있다 → 있더라고요. Danh từ: N(이)더라고요. Dùng khi kể lại cho người nghe điều chính mình đã nhìn thấy, nghe thấy, cảm thấy trước đây, thường là điều mới phát hiện. Không dùng cho việc mình tự làm có chủ ý (không nói 제가 밥을 먹더라고요). Khác -았/었어요: -았/었어요 chỉ kể sự việc, -더라고요 mang ý “tôi đã tận mắt thấy”.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '제주도에 가 보니까 바다가 정말 (  ).', ch: ['예쁘더라고요', '예쁘더라요', '예뻐더라고요', '예쁠더라고요'], a: 0, vi: '예쁘다 → 예쁘더라고요', pv: 'Đến Jeju mới thấy biển (  ).', chv: ['đẹp lắm', 'sai', 'sai', 'sai'] },
      { ins: 'Bạn kể lại: hôm qua đi chợ thấy đông người lắm. Câu nào đúng?', ch: ['어제 시장에 갔는데 사람이 많더라고요.', '어제 시장에 갔는데 사람이 많을더라고요.', '어제 시장에 갔는데 사람이 많아더라고요.', '어제 시장에 갔는데 제가 많더라고요.'], a: 0, vi: 'Tính từ + 더라고요', chv: ['Hôm qua đi chợ thấy đông người lắm.', 'sai', 'sai', 'sai nghĩa'] }
    ]
  },
  g_amuri: {
    r: 'suncheon', title: '아무리 -아/어도', mean: 'dù … đến mấy cũng …',
    rows: [['아무리 힘들어도 끝까지 할게요', 'amuri himdeureodo kkeutkkaji halgeyo', 'Dù vất vả đến mấy tôi cũng làm đến cùng'], ['아무리 바빠도 밥은 꼭 먹어야 해요', 'amuri bappado babeun kkok meogeoya haeyo', 'Dù bận đến mấy cũng phải ăn cơm'], ['아무리 찾아도 없어요', 'amuri chajado eopseoyo', 'Tìm mãi mà không thấy'], ['아무리 추워도 운동해요', 'amuri chuwodo undonghaeyo', 'Dù lạnh đến mấy tôi cũng tập thể dục'], ['아무리 생각해도 모르겠어요', 'amuri saenggakaedo moreugesseoyo', 'Nghĩ mãi vẫn không hiểu']],
    text: 'Đặt 아무리 ở đầu, rồi chia động từ hoặc tính từ như -아/어요, bỏ 요 thêm 도: 힘들다 → 힘들어도, 바쁘다 → 바빠도, 춥다 → 추워도, 하다 → 해도. Đã học -아/어도 돼요 (làm cũng được); ở đây -아/어도 nghĩa là “dù”, thêm 아무리 để nhấn mạnh “dù … đến mấy”. Vế sau là việc vẫn xảy ra, hoặc quyết tâm vẫn làm.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '음식이 너무 많아서 아무리 (  ) 다 못 먹어요.', ch: ['배고파도', '배고프면', '배고파서', '배고프고'], a: 0, vi: '아무리 đi với -아/어도: 배고프다 → 배고파도', pv: 'Đồ ăn nhiều quá nên dù (  ) đến mấy cũng không ăn hết được.', chv: ['đói', 'nếu đói', 'đói nên', 'đói và'] },
      { ins: '“Dù đắt đến mấy tôi cũng sẽ mua” nói thế nào?', ch: ['아무리 비싸도 살 거예요.', '아무리 비싸면 살 거예요.', '아무리 비싸서 살 거예요.', '아무리 비싸도요 살 거예요.'], a: 0, vi: '아무리 + -아/어도', chv: ['Dù đắt đến mấy tôi cũng sẽ mua.', 'sai: không dùng -(으)면', 'sai: không dùng -아/어서', 'sai'] }
    ]
  }
});

TESTS.suncheon = [
  { sec: 'nghe', audio: '왜 바다가 오염됐어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['플라스틱 쓰레기 때문이에요.', '바다가 넓어요.', '내일 갈 거예요.', '네, 오염됐어요.'], a: 0, vi: 'Hỏi 왜 → trả lời lý do.', pv: 'Vì sao biển bị ô nhiễm?', chv: ['Vì rác nhựa.', 'Biển rộng.', 'Mai tôi sẽ đi.', 'Vâng, bị ô nhiễm rồi.'] },
  { sec: 'nghe', audio: '내일 날씨가 어때요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['태풍이 올지도 몰라요.', '어제 왔어요.', '우산이에요.', '기상 관측소에 있어요.'], a: 0, vi: 'Hỏi thời tiết → đoán thời tiết.', pv: 'Thời tiết ngày mai thế nào?', chv: ['Có thể sẽ có bão.', 'Hôm qua đến.', 'Là cái ô.', 'Ở trạm khí tượng.'] },
  { sec: 'nghe', audio: '철새는 언제 와요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['겨울이 되면 날아와요.', '시베리아예요.', '망원경으로 봐요.', '네, 철새예요.'], a: 0, vi: 'Hỏi 언제 → trả lời thời gian.', pv: 'Chim di cư đến khi nào?', chv: ['Đến mùa đông thì bay đến.', 'Là Siberia.', 'Xem bằng ống nhòm.', 'Vâng, là chim di cư.'] },
  { sec: 'nghe', audio: '농촌 체험 어땠어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['힘들었지만 정말 재미있더라고요.', '다음 주에 해요.', '논에서 해요.', '할머니하고 해요.'], a: 0, vi: 'Hỏi thấy thế nào → kể cảm nhận.', pv: 'Trải nghiệm làm nông thế nào?', chv: ['Vất vả nhưng vui thật đấy.', 'Tuần sau làm.', 'Làm ở ruộng.', 'Làm với bà.'] },
  { sec: 'nghe', audio: '이 병은 어디에 버려요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['깨끗하게 씻어서 플라스틱 통에 버리세요.', '병이 예뻐요.', '어제 샀어요.', '물을 마셨어요.'], a: 0, vi: 'Hỏi 어디에 → chỉ chỗ vứt.', pv: 'Cái chai này vứt ở đâu?', chv: ['Rửa sạch rồi vứt vào thùng nhựa.', 'Cái chai đẹp.', 'Hôm qua tôi mua.', 'Tôi đã uống nước.'] },
  { sec: 'nghe', audio: '태풍 때문에 오늘 생태 탐사선은 운행하지 않습니다. 내일은 다시 운행할지도 모릅니다.', ins: 'Có chuyện gì?', ch: ['Hôm nay thuyền không chạy vì bão, mai có thể chạy lại', 'Thuyền vẫn chạy như bình thường', 'Mai chắc chắn không chạy', 'Thuyền bị hỏng'], a: 0, vi: '태풍 때문에 운행하지 않습니다 = vì bão nên không chạy; 운행할지도 모릅니다 = có thể sẽ chạy', pv: 'Vì bão nên hôm nay thuyền tham quan sinh thái không chạy. Ngày mai có thể sẽ chạy lại.' },
  { sec: 'đọc', ko: '순천만 습지\n관람 시간: 오전 8시 ~ 오후 7시\n갈대밭 안에 들어가면 안 돼요.\n데크길로만 다니세요.', ins: 'Câu nào đúng?', ch: ['Chỉ được đi trên đường gỗ, không vào ruộng lau', 'Mở cửa lúc 7 giờ sáng', 'Được đi vào ruộng lau', 'Đóng cửa lúc 8 giờ tối'], a: 0, vi: '데크길로만 다니세요 = chỉ đi trên đường gỗ; 갈대밭 안에 들어가면 안 돼요 = không được vào ruộng lau.', pv: 'Đầm lầy vịnh Suncheon. Giờ tham quan: 8 giờ sáng đến 7 giờ tối. Không được đi vào trong ruộng lau. Chỉ đi trên đường gỗ.' },
  { sec: 'đọc', ko: '가: 요즘 날씨가 어때요?\n나: 날씨가 점점 (    ).', ins: 'Chọn từ điền vào chỗ trống.', ch: ['따뜻해져요', '따뜻하게요', '따뜻해도', '따뜻하면서'], a: 0, vi: 'Thay đổi dần → -아/어지다.', pv: 'A: Dạo này thời tiết thế nào?  B: Trời (  ) dần.', chv: ['ấm lên', 'sai', 'dù ấm', 'vừa ấm'] },
  { sec: 'đọc', ko: '가: 주말에 뭐 했어요?\n나: 공원에서 산책하(    ) 비가 와서 집에 왔어요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['다가', '면서', '대로', '도'], a: 0, vi: 'Đang đi dạo thì mưa → -다가.', pv: 'A: Cuối tuần bạn làm gì?  B: Đang đi dạo ở công viên (  ) trời mưa nên tôi về nhà.', chv: ['thì', 'vừa', 'theo như', 'dù'] },
  { sec: 'đọc', ko: '저는 어제 순천만에 갔어요. 데크길을 걸으면서 흑두루미를 관찰했어요. 아무리 추워도 다음에 또 가고 싶어요.', ins: 'Câu nào đúng?', ch: ['Vừa đi trên đường gỗ vừa ngắm sếu, muốn đi lần nữa', 'Không thấy con chim nào', 'Trời lạnh nên không muốn đi nữa', 'Đi tham quan bằng thuyền'], a: 0, vi: '걸으면서 관찰했어요 = vừa đi vừa quan sát; 아무리 추워도 또 가고 싶어요 = dù lạnh mấy cũng muốn đi lại.', pv: 'Hôm qua tôi đến vịnh Suncheon. Tôi vừa đi trên đường gỗ vừa quan sát sếu đen. Dù lạnh đến mấy tôi cũng muốn đi lần nữa.' }
];

Object.assign(NPCS, {
  nari: { name: 'Chị Nari', ko: '순천만 환경 지킴이 나리', topic: 'eco' },
  taehow: { name: 'Anh Taeho', ko: '기상 관측소 연구원 강태호', topic: 'climate' },
  ryubird: { name: 'Ông Ryu', ko: '조류 연구가 류 박사', topic: 'birds' },
  ohfarm: { name: 'Bà Oh', ko: '농부 오 할머니', topic: 'farm' },
  hanjang: { name: 'Bà Han', ko: '순천만 자연생태관 한 관장', topic: 'test' }
});

QUEST.done_gyeongju = { text: 'Đi xe buýt xuống Suncheon để học vùng 5 của TOPIK 2', npc: null };
Object.assign(QUEST, {
  eco: { text: 'Cùng chị Nari phân loại rác ở khu vứt rác cạnh bảo tàng sinh thái', npc: 'nari' },
  climate: { text: 'Hỏi anh Taeho ở trạm khí tượng về khí hậu và cơn bão sắp tới', npc: 'taehow' },
  birds: { text: 'Ngắm sếu đen với ông Ryu ở chòi quan sát chim giữa ruộng lau', npc: 'ryubird' },
  farm: { text: 'Gặt lúa cùng bà Oh ở cánh đồng phía tây', npc: 'ohfarm' },
  test_suncheon: { text: 'Thi thử với bà Han, giám đốc bảo tàng sinh thái', npc: 'hanjang' },
  done_suncheon: { text: 'Vùng cuối cùng của TOPIK 2 sẽ mở ở bản sau. Ôn từ và ngữ pháp trong Sổ từ nhé', npc: null }
});

TEST_INTRO.suncheon = [
  { s: 'npc', ko: '어서 오세요. 저는 순천만 자연생태관 관장이에요.', rom: 'eoseo oseyo. jeoneun suncheonman jayeonsaengtaegwan gwanjangieyo.', vi: 'Chào bạn. Tôi là giám đốc Bảo tàng sinh thái tự nhiên vịnh Suncheon.' },
  { s: 'npc', ko: '토픽 2급 다섯 번째 시험이에요. 잘 들어 보세요!', rom: 'topik igeup daseot beonjjae siheomieyo. jal deureo boseyo!', vi: 'Đây là bài thi thứ năm của TOPIK cấp 2. Nghe thật kỹ nhé! 6 câu nghe, 4 câu đọc, giống đề TOPIK I.' }
];
