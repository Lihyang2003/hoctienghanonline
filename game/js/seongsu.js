// Hàn Du Ký — Vùng 22: Phố Seongsu và rừng Seoul (TOPIK 4, vùng 1). Khởi nghiệp, cân bằng công việc và cuộc sống, mua bán đồ cũ, nuôi thú cưng
REGIONS.seongsu = { n: 22, lv: 4, name: 'Phố Seongsu và rừng Seoul', ko: '성수동과 서울숲', short: 'Seongsu', topics: ['startup', 'worklife', 'usedtrade', 'petlife'], test: 'shoemakeroh', explore: 'seongsudong', spawn: [130, 640] };
REGION_ORDER.push('seongsu');
Object.assign(TOPIC_NAME, { startup: 'Khởi nghiệp', worklife: 'Cân bằng công việc và cuộc sống', usedtrade: 'Mua bán đồ cũ', petlife: 'Nuôi thú cưng', seongsudong: 'Khám phá Seongsu' });
Object.assign(TOPIC_KO, { startup: '창업', worklife: '재택근무와 워라밸', usedtrade: '중고 거래', petlife: '반려동물', seongsudong: '성수동' });

Object.assign(W, {
  // ── Khởi nghiệp ──
  changeop: { ko: '창업하다', rom: 'changeopada', vi: 'Khởi nghiệp, mở công ty riêng (창업자 = người khởi nghiệp)', t: 'startup', ic: 'i:rocketlaunch' },
  tuja: { ko: '투자', rom: 'tuja', vi: 'Đầu tư (투자를 받다 = nhận vốn đầu tư)', t: 'startup', ic: 'i:investcoin' },
  saeopgyehoek: { ko: '사업 계획서', rom: 'saeop gyehoekseo', vi: 'Bản kế hoạch kinh doanh', t: 'startup', ic: 'i:bizplan' },
  gyeongjaeng: { ko: '경쟁', rom: 'gyeongjaeng', vi: 'Sự cạnh tranh (경쟁이 치열하다 = cạnh tranh gay gắt)', t: 'startup', ic: 'i:rivalrace' },
  wiheom: { ko: '위험을 감수하다', rom: 'wiheomeul gamsuhada', vi: 'Chấp nhận rủi ro', t: 'startup', ic: 'i:riskcliff' },
  suik: { ko: '수익', rom: 'suik', vi: 'Lợi nhuận, khoản thu (수익을 내다 = tạo ra lợi nhuận)', t: 'startup', ic: 'i:profitup' },
  manghada: { ko: '망하다', rom: 'manghada', vi: 'Phá sản, đổ bể (nói về công ty, cửa hàng)', t: 'startup', ic: 'i:shopclosed' },
  dojeon: { ko: '도전하다', rom: 'dojeonhada', vi: 'Thử thách bản thân, dám thử việc khó', t: 'startup', ic: 'i:summitflag' },
  sijangjosa: { ko: '시장 조사', rom: 'sijang josa', vi: 'Khảo sát thị trường', t: 'startup', ic: 'i:marketsurvey' },
  s_changeop: { ko: '요즘 대학을 졸업하자마자 창업하는 젊은이들이 늘고 있어요.', rom: 'yojeum daehageul joreopajamaja changeopaneun jeolmeunideuri neulgo isseoyo.', vi: 'Dạo này ngày càng nhiều người trẻ khởi nghiệp ngay sau khi tốt nghiệp đại học.', t: 'startup' },
  s_tuja: { ko: '좋은 사업 계획서가 있어야 투자를 받을 수 있어요.', rom: 'joeun saeop gyehoekseoga isseoya tujareul badeul su isseoyo.', vi: 'Phải có bản kế hoạch kinh doanh tốt thì mới nhận được vốn đầu tư.', t: 'startup' },
  s_iisang: { ko: '창업을 결심한 이상 쉽게 포기하지 않을 거예요.', rom: 'changeobeul gyeolsimhan isang swipge pogihaji aneul geoyeyo.', vi: 'Một khi đã quyết tâm khởi nghiệp thì tôi sẽ không dễ dàng bỏ cuộc.', t: 'startup' },
  s_iisang2: { ko: '투자를 받은 이상 반드시 수익을 내야 해요.', rom: 'tujareul badeun isang bandeusi suigeul naeya haeyo.', vi: 'Đã nhận vốn đầu tư rồi thì nhất định phải tạo ra lợi nhuận.', t: 'startup' },
  s_nareum: { ko: '회사가 잘되고 안되고는 우리가 하기 나름이에요.', rom: 'hoesaga jaldoego andoegoneun uriga hagi nareumieyo.', vi: 'Công ty có phát đạt hay không là tùy vào cách chúng ta làm.', t: 'startup' },
  s_nareum2: { ko: '실패도 어떻게 생각하기 나름이에요.', rom: 'silpaedo eotteoke saenggakagi nareumieyo.', vi: 'Thất bại cũng tùy vào cách mình nghĩ về nó.', t: 'startup' },

  // ── Cân bằng công việc và cuộc sống ──
  jaetaek: { ko: '재택근무', rom: 'jaetaekgeunmu', vi: 'Làm việc tại nhà (재택근무를 하다)', t: 'worklife', ic: 'i:homeoffice' },
  chultoegeun: { ko: '출퇴근', rom: 'chultoegeun', vi: 'Việc đi làm và tan làm (출퇴근 시간 = giờ đi làm, giờ tan làm)', t: 'worklife', ic: 'i:commute' },
  kaltoegeun: { ko: '칼퇴근', rom: 'kaltoegeun', vi: 'Tan làm đúng giờ, không ở lại làm thêm (khẩu ngữ)', t: 'worklife', ic: 'i:ontimeclock' },
  warabal: { ko: '워라밸', rom: 'warabal', vi: 'Cân bằng công việc và cuộc sống (viết tắt của work-life balance)', t: 'worklife', ic: 'i:lifebalance' },
  hyoyul: { ko: '효율적이다', rom: 'hyoyuljeogida', vi: 'Hiệu quả, năng suất', t: 'worklife', ic: 'i:efficiency' },
  jipjung: { ko: '집중하다', rom: 'jipjunghada', vi: 'Tập trung', t: 'worklife', ic: 'i:focustarget' },
  beonaut: { ko: '번아웃', rom: 'beonaut', vi: 'Kiệt sức vì làm việc quá nhiều (burnout)', t: 'worklife', ic: 'i:burnout' },
  jagigyebal: { ko: '자기 계발', rom: 'jagi gyebal', vi: 'Tự phát triển bản thân (học thêm kỹ năng, ngoại ngữ…)', t: 'worklife', ic: 'i:selfdev' },
  yuyeon: { ko: '유연 근무제', rom: 'yuyeon geunmuje', vi: 'Chế độ giờ làm linh hoạt', t: 'worklife', ic: 'i:flextime' },
  s_jaetaek: { ko: '우리 회사는 일주일에 두 번 재택근무를 해요.', rom: 'uri hoesaneun iljuire du beon jaetaekgeunmureul haeyo.', vi: 'Công ty tôi mỗi tuần làm việc tại nhà hai buổi.', t: 'worklife' },
  s_warabal: { ko: '요즘 젊은 직장인들은 월급만큼 워라밸을 중요하게 생각해요.', rom: 'yojeum jeolmeun jikjangindeureun wolgeummankeum warabareul jungyohage saenggakaeyo.', vi: 'Dân văn phòng trẻ dạo này coi trọng việc cân bằng công việc và cuộc sống ngang với tiền lương.', t: 'worklife' },
  s_sipsang: { ko: '집에서 일하면 일과 휴식이 섞이기 십상이에요.', rom: 'jibeseo ilhamyeon ilgwa hyusigi seokkigi sipsangieyo.', vi: 'Làm việc ở nhà thì rất dễ lẫn lộn giữa công việc và nghỉ ngơi.', t: 'worklife' },
  s_sipsang2: { ko: '쉬지 않고 일만 하면 번아웃이 오기 십상이에요.', rom: 'swiji anko ilman hamyeon beonausi ogi sipsangieyo.', vi: 'Cứ làm việc không nghỉ thì rất dễ bị kiệt sức.', t: 'worklife' },
  s_jigyeong: { ko: '출퇴근 시간에는 지하철이 너무 붐벼서 숨이 막힐 지경이에요.', rom: 'chultoegeun siganeneun jihacheori neomu bumbyeoseo sumi makil jigyeongieyo.', vi: 'Giờ đi làm và tan làm, tàu điện ngầm đông đến mức ngạt thở.', t: 'worklife' },
  s_jigyeong2: { ko: '요즘 야근이 많아서 쓰러질 지경이에요.', rom: 'yojeum yageuni manaseo sseureojil jigyeongieyo.', vi: 'Dạo này phải làm đêm nhiều đến mức sắp gục.', t: 'worklife' },

  // ── Mua bán đồ cũ ──
  junggo: { ko: '중고', rom: 'junggo', vi: 'Đồ cũ, hàng đã qua sử dụng (중고품, 중고 거래)', t: 'usedtrade', ic: 'i:usedtag' },
  georae: { ko: '거래하다', rom: 'georaehada', vi: 'Giao dịch, mua bán (거래 = cuộc giao dịch)', t: 'usedtrade', ic: 'i:tradedeal' },
  jikgeorae: { ko: '직거래', rom: 'jikgeorae', vi: 'Giao dịch trực tiếp, gặp mặt để mua bán', t: 'usedtrade', ic: 'i:meettrade' },
  sangtae: { ko: '상태', rom: 'sangtae', vi: 'Tình trạng (상태가 좋다 = còn tốt)', t: 'usedtrade', ic: 'i:conditionok' },
  sayonggam: { ko: '사용감', rom: 'sayonggam', vi: 'Dấu vết đã qua sử dụng (사용감이 있다 = trông đã dùng nhiều)', t: 'usedtrade', ic: 'i:wornmark' },
  heungjeong: { ko: '흥정하다', rom: 'heungjeonghada', vi: 'Mặc cả, trả giá', t: 'usedtrade', ic: 'i:haggle' },
  sagi: { ko: '사기를 당하다', rom: 'sagireul danghada', vi: 'Bị lừa đảo', t: 'usedtrade', ic: 'i:scamhook' },
  saegeot: { ko: '새것 같다', rom: 'saegeot gatda', vi: 'Như mới, trông như đồ mới', t: 'usedtrade', ic: 'i:likenew' },
  jaesayong: { ko: '재사용', rom: 'jaesayong', vi: 'Sự dùng lại, tái sử dụng (재사용하다)', t: 'usedtrade', ic: 'i:reuseloop' },
  s_junggo: { ko: '요즘은 중고 거래 앱으로 쓰던 물건을 쉽게 팔 수 있어요.', rom: 'yojeumeun junggo georae aebeuro sseudeon mulgeoneul swipge pal su isseoyo.', vi: 'Dạo này có thể dễ dàng bán đồ mình từng dùng qua ứng dụng mua bán đồ cũ.', t: 'usedtrade' },
  s_jikgeorae: { ko: '사기를 당하지 않으려면 직거래를 하는 게 좋아요.', rom: 'sagireul danghaji aneuryeomyeon jikgeoraereul haneun ge joayo.', vi: 'Muốn không bị lừa thì nên giao dịch trực tiếp.', t: 'usedtrade' },
  s_deonni: { ko: '앱에 사진을 올렸더니 10분 만에 팔렸어요.', rom: 'aebe sajineul ollyeotdeoni sipbun mane pallyeosseoyo.', vi: 'Tôi đăng ảnh lên ứng dụng thì chỉ 10 phút sau đã bán được.', t: 'usedtrade' },
  s_deonni2: { ko: '직접 만나서 확인했더니 사용감이 꽤 있었어요.', rom: 'jikjeop mannaseo hwaginhaetdeoni sayonggami kkwae isseosseoyo.', vi: 'Gặp trực tiếp để kiểm tra thì tôi thấy món đồ có dấu vết sử dụng khá rõ.', t: 'usedtrade' },
  s_keonyeong: { ko: '돈을 벌기는커녕 택배비만 나갔어요.', rom: 'doneul beolgineunkeonyeong taekbaebiman nagasseoyo.', vi: 'Đừng nói kiếm được tiền, tôi chỉ mất thêm tiền gửi hàng.', t: 'usedtrade' },
  s_keonyeong2: { ko: '물건을 받기는커녕 판매자 연락도 끊겼어요.', rom: 'mulgeoneul batgineunkeonyeong panmaeja yeollakdo kkeunkyeosseoyo.', vi: 'Đừng nói nhận được hàng, đến liên lạc với người bán cũng mất luôn.', t: 'usedtrade' },

  // ── Nuôi thú cưng ──
  ballyeo: { ko: '반려동물', rom: 'ballyeodongmul', vi: 'Thú cưng, con vật nuôi làm bạn (반려견 = chó cưng)', t: 'petlife', ic: 'i:petpaw' },
  ibyang: { ko: '입양하다', rom: 'ibyanghada', vi: 'Nhận nuôi', t: 'petlife', ic: 'i:adoptheart' },
  yugigyeon: { ko: '유기견', rom: 'yugigyeon', vi: 'Chó bị bỏ rơi', t: 'petlife', ic: 'i:straydog' },
  sanchaek: { ko: '산책시키다', rom: 'sanchaeksikida', vi: 'Dắt (chó) đi dạo', t: 'petlife', ic: 'i:dogwalk' },
  mokjul: { ko: '목줄', rom: 'mokjul', vi: 'Dây dắt chó, vòng cổ có dây', t: 'petlife', ic: 'i:leashrope' },
  chaegim: { ko: '책임감', rom: 'chaegimgam', vi: 'Tinh thần trách nhiệm', t: 'petlife', ic: 'i:dutyhand' },
  yebang: { ko: '예방 접종', rom: 'yebang jeopjong', vi: 'Tiêm phòng', t: 'petlife', ic: 'i:petvaccine' },
  jitda: { ko: '짖다', rom: 'jitda', vi: 'Sủa', t: 'petlife', ic: 'i:dogbark' },
  teol: { ko: '털이 빠지다', rom: 'teori ppajida', vi: 'Rụng lông', t: 'petlife', ic: 'i:shedding' },
  s_ballyeo: { ko: '요즘 한국에서는 네 집 중 한 집이 반려동물을 키워요.', rom: 'yojeum hangugeseoneun ne jip jung han jibi ballyeodongmureul kiwoyo.', vi: 'Ở Hàn Quốc dạo này cứ bốn nhà thì có một nhà nuôi thú cưng.', t: 'petlife' },
  s_ibyang: { ko: '저는 보호소에서 유기견을 입양했어요.', rom: 'jeoneun bohosoeseo yugigyeoneul ibyanghaesseoyo.', vi: 'Tôi đã nhận nuôi một chú chó bị bỏ rơi ở trại cứu hộ.', t: 'petlife' },
  s_ppeon: { ko: '하루 종일 혼자 두면 강아지가 짖을 게 뻔해요.', rom: 'haru jongil honja dumyeon gangajiga jijeul ge ppeonhaeyo.', vi: 'Để cún ở một mình cả ngày thì chắc chắn nó sẽ sủa.', t: 'petlife' },
  s_ppeon2: { ko: '준비 없이 입양하면 금방 후회할 게 뻔해요.', rom: 'junbi eopsi ibyanghamyeon geumbang huhoehal ge ppeonhaeyo.', vi: 'Nhận nuôi mà không chuẩn bị thì rõ là sẽ sớm hối hận.', t: 'petlife' },
  s_neunhan: { ko: '제가 키울 수 있는 한 끝까지 책임질 거예요.', rom: 'jega kiul su inneun han kkeutkkaji chaegimjil geoyeyo.', vi: 'Chừng nào còn nuôi được, tôi sẽ chịu trách nhiệm đến cùng.', t: 'petlife' },
  s_neunhan2: { ko: '목줄을 하지 않는 한 공원에 들어갈 수 없어요.', rom: 'mokjureul haji anneun han gongwone deureogal su eopseoyo.', vi: 'Nếu không đeo dây dắt thì không được vào công viên.', t: 'petlife' },

  // ── Khám phá Seongsu ──
  g_seongsudong: { ko: '성수동', rom: 'seongsudong', vi: 'Seongsu-dong: khu xưởng cũ ở Seoul, nay thành phố cà phê và cửa hàng thời thượng', t: 'seongsudong' },
  g_seoulsup: { ko: '서울숲', rom: 'seoulsup', vi: 'Rừng Seoul (Seoul Forest): công viên lớn cạnh sông Hàn, có hươu sao và vườn bướm', t: 'seongsudong' },
  g_byeokdol: { ko: '붉은 벽돌', rom: 'bulgeun byeokdol', vi: 'Gạch đỏ: nhiều xưởng gạch đỏ cũ ở Seongsu được sửa thành quán cà phê', t: 'seongsudong' },
  g_sujehwa: { ko: '수제화', rom: 'sujehwa', vi: 'Giày làm thủ công: Seongsu có con hẻm thợ đóng giày nổi tiếng', t: 'seongsudong' },
  g_popup: { ko: '팝업 스토어', rom: 'pabeop seuteoeo', vi: 'Cửa hàng tạm thời, chỉ mở trong một thời gian ngắn (pop-up store)', t: 'seongsudong' },
  g_gongyu: { ko: '공유 오피스', rom: 'gongyu opiseu', vi: 'Văn phòng chia sẻ: nhiều công ty nhỏ thuê chung một văn phòng', t: 'seongsudong' },
  g_seongsuyeok: { ko: '성수역', rom: 'seongsuyeok', vi: 'Ga Seongsu: ga tàu điện tuyến số 2, đường ray chạy trên cao', t: 'seongsudong' },
  g_peullimaket: { ko: '플리마켓', rom: 'peullimaket', vi: 'Chợ đồ cũ (flea market): mọi người mang đồ không dùng đến ra bán', t: 'seongsudong' },
  g_nabi: { ko: '나비정원', rom: 'nabijeongwon', vi: 'Vườn bướm: nhà kính nuôi bướm trong rừng Seoul', t: 'seongsudong' },
  g_ttareungi: { ko: '따릉이', rom: 'ttareungi', vi: 'Ttareungi: xe đạp công cộng của Seoul, thuê bằng điện thoại', t: 'seongsudong' },
  g_seongsudaegyo: { ko: '성수대교', rom: 'seongsudaegyo', vi: 'Cầu Seongsu bắc qua sông Hàn', t: 'seongsudong' },
  g_badakbunsu: { ko: '바닥분수', rom: 'badakbunsu', vi: 'Đài phun nước dưới sàn: mùa hè trẻ em chạy chơi giữa các tia nước', t: 'seongsudong' },
  g_kkotsasum: { ko: '꽃사슴', rom: 'kkotsasum', vi: 'Hươu sao: hươu có đốm trắng trên lưng, sống trong rừng Seoul', t: 'seongsudong' }
});

Object.assign(TOPICS, {
  startup: {
    npc: 'founderyoon',
    steps: [
      { s: 'npc', ko: '어서 와요. 여기는 공유 오피스예요. 저는 작은 스타트업을 운영하는 윤하윤이에요.', rom: 'eoseo wayo. yeogineun gongyu opiseuyeyo. jeoneun jageun seutateobeul unyeonghaneun yunhayunieyo.', vi: 'Chào mừng bạn. Đây là văn phòng chia sẻ. Tôi là Yoon Hayoon, đang điều hành một công ty khởi nghiệp nhỏ.' },
      { learn: ['changeop', 'dojeon'] },
      { q: 'lp', w: 'changeop' },
      { q: 'rp', w: 'dojeon' },
      { s: 'npc', w: 's_changeop' },
      { r: [['저도 언젠가 창업에 도전해 보고 싶어요.', 'jeodo eonjenga changeobe dojeonhae bogo sipeoyo.', 'Tôi cũng muốn một ngày nào đó thử sức khởi nghiệp.'], ['창업은 맛있어요.', 'changeobeun masisseoyo.', 'Khởi nghiệp ngon.', 'Hãy nói bạn cũng muốn thử khởi nghiệp'], 'aniyo'], ok: [0], h: 'Nói bạn cũng muốn một ngày nào đó thử khởi nghiệp' },
      { learn: ['saeopgyehoek', 'tuja'] },
      { q: 'lp', w: 'saeopgyehoek' },
      { q: 'rp', w: 'tuja' },
      { s: 'npc', w: 's_tuja' },
      { s: 'npc', ko: '저는 사업 계획서를 스무 번 넘게 고쳐 쓰고 나서야 투자를 받았어요.', rom: 'jeoneun saeop gyehoekseoreul seumu beon neomge gochyeo sseugo naseoya tujareul badasseoyo.', vi: 'Tôi đã phải sửa đi sửa lại bản kế hoạch kinh doanh hơn hai mươi lần mới nhận được vốn đầu tư.' },
      { gram: 'g_iisang' },
      { s: 'npc', ko: '창업은 힘들 텐데, 정말 해 볼 거예요?', rom: 'changeobeun himdeul tende, jeongmal hae bol geoyeyo?', vi: 'Khởi nghiệp chắc vất vả lắm, bạn thật sự sẽ thử à?' },
      { r: ['s_iisang', ['창업을 결심하는 이상 쉽게 포기하지 않을 거예요.', 'changeobeul gyeolsimhaneun isang swipge pogihaji aneul geoyeyo.', '(sai)', 'Việc quyết tâm đã xảy ra → định ngữ quá khứ: 결심한 이상'], ['창업을 결심한 이상 쉽게 포기할 거예요.', 'changeobeul gyeolsimhan isang swipge pogihal geoyeyo.', 'Đã quyết khởi nghiệp thì tôi sẽ dễ dàng bỏ cuộc.', 'Vế sau phải là quyết tâm: 포기하지 않을 거예요']], ok: [0], h: 'Nói: một khi đã quyết tâm khởi nghiệp thì bạn sẽ không dễ bỏ cuộc' },
      { s: 'npc', ko: '좋아요. 그런 마음이 제일 중요해요.', rom: 'joayo. geureon maeumi jeil jungyohaeyo.', vi: 'Tốt lắm. Tinh thần đó là quan trọng nhất.' },
      { s: 'npc', w: 's_iisang2' },
      { learn: ['gyeongjaeng', 'wiheom'] },
      { q: 'lp', w: 'gyeongjaeng' },
      { q: 'rp', w: 'wiheom' },
      { s: 'npc', ko: '요즘은 비슷한 회사가 많아서 경쟁이 정말 치열해요. 그래서 창업하려면 위험을 감수해야 해요.', rom: 'yojeumeun biseutan hoesaga manaseo gyeongjaengi jeongmal chiyeolhaeyo. geuraeseo changeopaeryeomyeon wiheomeul gamsuhaeya haeyo.', vi: 'Dạo này có nhiều công ty giống nhau nên cạnh tranh rất gay gắt. Vì vậy muốn khởi nghiệp thì phải chấp nhận rủi ro.' },
      { learn: ['suik', 'manghada'] },
      { q: 'lp', w: 'suik' },
      { q: 'rp', w: 'manghada' },
      { s: 'npc', ko: '처음 2년 동안은 수익이 거의 없었어요. 회사가 망할까 봐 밤에 잠도 못 잤어요.', rom: 'cheoeum inyeon donganeun suigi geoui eopseosseoyo. hoesaga manghalkka bwa bame jamdo mot jasseoyo.', vi: 'Hai năm đầu hầu như không có lợi nhuận. Tôi sợ công ty phá sản nên đêm ngủ cũng không được.' },
      { gram: 'g_nareum' },
      { s: 'npc', w: 's_nareum' },
      { s: 'npc', ko: '그리고 망하는 것을 너무 두려워하지 마세요. 실패에서도 배울 게 많아요.', rom: 'geurigo manghaneun geoseul neomu duryeowohaji maseyo. silpaeeseodo baeul ge manayo.', vi: 'Và đừng quá sợ phá sản. Từ thất bại cũng học được nhiều điều.' },
      { r: ['s_nareum2', ['실패도 어떻게 생각한 나름이에요.', 'silpaedo eotteoke saenggakan nareumieyo.', '(sai)', '나름 đi sau -기: 생각하기 나름'], ['실패도 어떻게 생각하기 나름이 없어요.', 'silpaedo eotteoke saenggakagi nareumi eopseoyo.', '(sai)', 'Mẫu cố định: -기 나름이에요']], ok: [0], h: 'Nói: thất bại cũng tùy vào cách mình nghĩ' },
      { learn: ['sijangjosa'] },
      { q: 'lp', w: 'sijangjosa' },
      { s: 'npc', ko: '창업하기 전에 꼭 시장 조사를 하세요. 사람들이 정말 원하는 것을 알아야 해요.', rom: 'changeopagi jeone kkok sijang josareul haseyo. saramdeuri jeongmal wonhaneun geoseul araya haeyo.', vi: 'Trước khi khởi nghiệp nhất định phải khảo sát thị trường. Phải biết mọi người thực sự muốn gì.' },
      { r: [['네, 먼저 시장 조사부터 하고 사업 계획서를 써 볼게요.', 'ne, meonjeo sijang josabuteo hago saeop gyehoekseoreul sseo bolgeyo.', 'Vâng, trước tiên tôi sẽ khảo sát thị trường rồi thử viết bản kế hoạch kinh doanh.'], ['네, 시장 조사는 안 하고 바로 창업할게요.', 'ne, sijang josaneun an hago baro changeopalgeyo.', 'Vâng, tôi sẽ không khảo sát mà khởi nghiệp ngay.', 'Chị ấy khuyên khảo sát trước: 시장 조사부터'], 'aniyo'], ok: [0], h: 'Hứa sẽ khảo sát thị trường trước rồi viết kế hoạch kinh doanh' },
      { q: 'build', w: 's_iisang2', tiles: ['투자를', '받은', '이상', '반드시', '수익을', '내야', '해요.'], extra: ['받는'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[청년 창업 지원 안내]\n· 대상: 만 39세 이하 예비 창업자\n· 지원 내용: 공유 오피스 1년 무료, 창업 교육\n· 신청 방법: 사업 계획서를 이메일로 제출\n· 마감: 6월 30일', ch: ['Nộp bản kế hoạch kinh doanh qua email', 'Ai cũng đăng ký được, không giới hạn tuổi', 'Được dùng văn phòng miễn phí 2 năm', 'Hạn chót là 30 tháng 7'], a: 0, vi: '사업 계획서를 이메일로 제출 = nộp bản kế hoạch kinh doanh qua email; 1년 무료 = miễn phí 1 năm; 만 39세 이하 = từ 39 tuổi trở xuống', pv: '[Thông tin hỗ trợ khởi nghiệp cho thanh niên] Đối tượng: người chuẩn bị khởi nghiệp từ 39 tuổi trở xuống. Nội dung hỗ trợ: văn phòng chia sẻ miễn phí 1 năm, đào tạo khởi nghiệp. Cách đăng ký: nộp bản kế hoạch kinh doanh qua email. Hạn chót: 30 tháng 6.' },
      { q: 'mc', ins: 'Nghe: vì sao đơn hàng tăng lên?', audio: '저는 작년에 친구와 함께 반찬 배달 회사를 창업했어요. 처음에는 손님이 없어서 힘들었지만, 혼자 사는 사람이 많다는 시장 조사 결과를 보고 1인분 반찬을 만들기 시작했어요. 그 뒤로 주문이 많이 늘었어요.', ch: ['Vì bắt đầu làm món ăn kèm phần một người', 'Vì giảm giá mạnh', 'Vì mở thêm cửa hàng', 'Vì thuê nhiều nhân viên'], a: 0, vi: '1인분 반찬을 만들기 시작했어요 = bắt đầu làm món ăn kèm phần một người; 혼자 사는 사람이 많다 = có nhiều người sống một mình', pv: 'Năm ngoái tôi cùng bạn mở công ty giao món ăn kèm. Lúc đầu không có khách nên vất vả, nhưng sau khi xem kết quả khảo sát thị trường cho thấy có nhiều người sống một mình, tôi bắt đầu làm món ăn kèm phần một người. Từ đó đơn hàng tăng lên nhiều.' },
      { q: 'type', w: 'tuja' },
      { q: 'dict', w: 'changeop' },
      { s: 'npc', ko: '오늘 이야기가 도움이 됐으면 좋겠어요. 나중에 창업하면 꼭 연락 주세요!', rom: 'oneul iyagiga doumi dwaesseumyeon jokesseoyo. najunge changeopamyeon kkok yeollak juseyo!', vi: 'Mong câu chuyện hôm nay có ích cho bạn. Sau này khởi nghiệp thì nhớ liên lạc với tôi nhé!' },
      { r: [['감사합니다. 대표님처럼 포기하지 않고 도전해 볼게요!', 'gamsahamnida. daepyonimcheoreom pogihaji anko dojeonhae bolgeyo!', 'Cảm ơn chị. Tôi sẽ thử sức mà không bỏ cuộc giống như chị!'], ['네, 오늘 바로 망할게요.', 'ne, oneul baro manghalgeyo.', 'Vâng, hôm nay tôi sẽ phá sản ngay.', 'Hãy cảm ơn và hứa sẽ thử sức'], 'aniyo'], ok: [0], h: 'Cảm ơn và hứa sẽ thử sức mà không bỏ cuộc' }
    ]
  },
  worklife: {
    npc: 'remotekim',
    steps: [
      { s: 'npc', ko: '안녕하세요. 저는 웹 디자이너 김승민이에요. 오늘은 회사 대신 이 카페에서 일하고 있어요.', rom: 'annyeonghaseyo. jeoneun wep dijaineo gimseungminieyo. oneureun hoesa daesin i kapeeseo ilhago isseoyo.', vi: 'Xin chào. Tôi là nhà thiết kế web Kim Seungmin. Hôm nay tôi làm việc ở quán cà phê này thay vì ở công ty.' },
      { learn: ['jaetaek', 'chultoegeun'] },
      { q: 'lp', w: 'jaetaek' },
      { q: 'rp', w: 'chultoegeun' },
      { s: 'npc', w: 's_jaetaek' },
      { s: 'npc', ko: '재택근무를 하면 출퇴근 시간이 없어서 정말 편해요.', rom: 'jaetaekgeunmureul hamyeon chultoegeun sigani eopseoseo jeongmal pyeonhaeyo.', vi: 'Làm việc tại nhà thì không mất thời gian đi làm, tan làm nên rất tiện.' },
      { gram: 'g_jigyeong' },
      { s: 'npc', w: 's_jigyeong' },
      { s: 'npc', ko: '요즘 일은 어때요? 많이 바빠요?', rom: 'yojeum ireun eottaeyo? mani bappayo?', vi: 'Dạo này công việc của bạn thế nào? Bận lắm không?' },
      { r: ['s_jigyeong2', ['요즘 야근이 많아서 쓰러진 지경이에요.', 'yojeum yageuni manaseo sseureojin jigyeongieyo.', '(sai)', 'Mức độ sắp tới → -(으)ㄹ 지경: 쓰러질 지경'], ['요즘 야근이 없어서 쓰러질 지경이에요.', 'yojeum yageuni eopseoseo sseureojil jigyeongieyo.', 'Dạo này không phải làm đêm nên sắp gục.', 'Vô lý: phải là 야근이 많아서']], ok: [0], h: 'Nói: dạo này phải làm đêm nhiều đến mức sắp gục' },
      { s: 'npc', ko: '아이고, 그러면 안 돼요. 몸이 먼저예요.', rom: 'aigo, geureomyeon an dwaeyo. momi meonjeoyeyo.', vi: 'Ôi, thế thì không được. Sức khỏe là trước tiên.' },
      { learn: ['kaltoegeun', 'warabal'] },
      { q: 'lp', w: 'kaltoegeun' },
      { q: 'rp', w: 'warabal' },
      { s: 'npc', w: 's_warabal' },
      { s: 'npc', ko: '그래서 요즘은 칼퇴근하는 사람이 많아졌어요. 저도 6시가 되면 바로 노트북을 덮어요.', rom: 'geuraeseo yojeumeun kaltoegeunhaneun sarami manajyeosseoyo. jeodo yeoseossiga doemyeon baro noteubugeul deopeoyo.', vi: 'Vì vậy dạo này nhiều người tan làm đúng giờ hơn. Tôi cũng vậy, cứ 6 giờ là gập máy tính lại ngay.' },
      { learn: ['jipjung', 'hyoyul'] },
      { q: 'lp', w: 'jipjung' },
      { q: 'rp', w: 'hyoyul' },
      { s: 'npc', ko: '그런데 집에서 일할 때는 집중하기가 어려워요. 그래서 카페에 나오면 더 효율적으로 일할 수 있어요.', rom: 'geureonde jibeseo ilhal ttaeneun jipjunghagiga eoryeowoyo. geuraeseo kapee naomyeon deo hyoyuljeogeuro ilhal su isseoyo.', vi: 'Nhưng khi làm ở nhà thì khó tập trung. Vì vậy ra quán cà phê thì tôi làm việc hiệu quả hơn.' },
      { gram: 'g_sipsang' },
      { s: 'npc', w: 's_sipsang' },
      { learn: ['beonaut'] },
      { q: 'rp', w: 'beonaut' },
      { s: 'npc', ko: '저도 작년에 주말에도 일하다가 번아웃이 왔어요. 쉬지 않고 계속 일만 하면 어떻게 될까요?', rom: 'jeodo jangnyeone jumaredo ilhadaga beonausi wasseoyo. swiji anko gyesok ilman hamyeon eotteoke doelkkayo?', vi: 'Năm ngoái tôi cũng làm cả cuối tuần rồi bị kiệt sức. Cứ làm việc liên tục không nghỉ thì sẽ thế nào nhỉ?' },
      { r: ['s_sipsang2', ['쉬지 않고 일만 하면 번아웃이 온 십상이에요.', 'swiji anko ilman hamyeon beonausi on sipsangieyo.', '(sai)', '십상 đi sau -기: 오기 십상'], ['쉬지 않고 일만 하면 건강해지기 십상이에요.', 'swiji anko ilman hamyeon geonganghaejigi sipsangieyo.', 'Cứ làm không nghỉ thì rất dễ khỏe lên.', '-기 십상 dùng cho điều không tốt dễ xảy ra']], ok: [0], h: 'Nói: cứ làm không nghỉ thì rất dễ bị kiệt sức' },
      { learn: ['yuyeon', 'jagigyebal'] },
      { q: 'lp', w: 'yuyeon' },
      { q: 'rp', w: 'jagigyebal' },
      { s: 'npc', ko: '다행히 우리 회사는 유연 근무제라서 출근 시간을 정할 수 있어요. 저는 일찍 끝나고 저녁에 자기 계발을 해요.', rom: 'dahaenghi uri hoesaneun yuyeon geunmujeraseo chulgeun siganeul jeonghal su isseoyo. jeoneun iljjik kkeunnago jeonyeoge jagi gyebareul haeyo.', vi: 'May mà công ty tôi có chế độ giờ làm linh hoạt nên tôi chọn được giờ đi làm. Tôi làm xong sớm rồi buổi tối tự học thêm.' },
      { s: 'npc', ko: '일이 끝나면 보통 뭐 해요?', rom: 'iri kkeunnamyeon botong mwo haeyo?', vi: 'Làm xong việc bạn thường làm gì?' },
      { r: [['저는 퇴근 후에 운동을 하거나 한국어를 공부하면서 자기 계발을 해요.', 'jeoneun toegeun hue undongeul hageona hangugeoreul gongbuhamyeonseo jagi gyebareul haeyo.', 'Sau giờ làm tôi tập thể dục hoặc học tiếng Hàn để phát triển bản thân.'], ['저는 퇴근 후에도 밤새 일만 해요.', 'jeoneun toegeun huedo bamsae ilman haeyo.', 'Sau giờ làm tôi vẫn chỉ làm việc suốt đêm.', 'Hãy kể việc tự phát triển bản thân: 자기 계발을 해요'], 'aniyo'], ok: [0], h: 'Kể bạn tập thể dục hoặc học tiếng Hàn sau giờ làm' },
      { q: 'build', w: 's_sipsang2', tiles: ['쉬지', '않고', '일만', '하면', '번아웃이', '오기', '십상이에요.'], extra: ['온'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[근무 제도 안내]\n· 재택근무: 주 2회 (화, 목)\n· 유연 근무제: 오전 7시~10시 사이에 출근\n· 하루 8시간 근무\n· 야근은 팀장의 허락을 받아야 합니다.', ch: ['Được chọn giờ đi làm trong khoảng 7–10 giờ sáng', 'Làm việc tại nhà mỗi ngày', 'Mỗi ngày làm 10 tiếng', 'Muốn làm đêm thì không cần xin phép'], a: 0, vi: '오전 7시~10시 사이에 출근 = đi làm trong khoảng 7 đến 10 giờ sáng; 주 2회 = 2 lần một tuần; 허락을 받아야 합니다 = phải được cho phép', pv: '[Thông tin chế độ làm việc] Làm việc tại nhà: 2 lần một tuần (thứ Ba, thứ Năm). Giờ làm linh hoạt: đi làm trong khoảng 7 giờ đến 10 giờ sáng. Mỗi ngày làm 8 tiếng. Muốn làm thêm buổi tối phải được trưởng nhóm cho phép.' },
      { q: 'mc', ins: 'Nghe: người nói làm gì với thời gian tiết kiệm được?', audio: '저는 회사까지 출퇴근하는 데 왕복 세 시간이 걸려요. 그래서 회사에 재택근무를 신청했어요. 이제는 아낀 시간에 아침 운동을 하고 아이와 함께 저녁을 먹어요.', ch: ['Tập thể dục buổi sáng và ăn tối cùng con', 'Làm thêm buổi tối', 'Ngủ thêm buổi trưa', 'Đi học đại học'], a: 0, vi: '아낀 시간에 아침 운동을 하고 아이와 함께 저녁을 먹어요 = với thời gian tiết kiệm được, tôi tập thể dục buổi sáng và ăn tối cùng con; 왕복 = cả đi lẫn về', pv: 'Tôi đi làm và về mất ba tiếng cả đi lẫn về. Vì thế tôi đã xin công ty cho làm việc tại nhà. Giờ đây với thời gian tiết kiệm được, tôi tập thể dục buổi sáng và ăn tối cùng con.' },
      { q: 'type', w: 'warabal' },
      { q: 'dict', w: 'jipjung' },
      { s: 'npc', ko: '이야기하다 보니 벌써 6시네요. 저는 이제 칼퇴근할게요!', rom: 'iyagihada boni beolsseo yeoseossineyo. jeoneun ije kaltoegeunhalgeyo!', vi: 'Mải nói chuyện mà đã 6 giờ rồi. Giờ tôi tan làm đúng giờ đây!' },
      { r: [['네, 저도 오늘부터 워라밸을 지키도록 노력할게요.', 'ne, jeodo oneulbuteo warabareul jikidorok noryeokalgeyo.', 'Vâng, từ hôm nay tôi cũng sẽ cố gắng giữ cân bằng công việc và cuộc sống.'], ['네, 저는 오늘 밤새 야근할게요.', 'ne, jeoneun oneul bamsae yageunhalgeyo.', 'Vâng, tối nay tôi sẽ làm đêm suốt.', 'Hãy hứa giữ cân bằng: 워라밸을 지키도록'], 'aniyo'], ok: [0], h: 'Hứa sẽ cố gắng giữ cân bằng công việc và cuộc sống' }
    ]
  },
  usedtrade: {
    npc: 'secondpark',
    steps: [
      { s: 'npc', ko: '어서 오세요! 여기는 주말마다 열리는 플리마켓이에요. 천천히 구경하세요.', rom: 'eoseo oseyo! yeogineun jumalmada yeollineun peullimakesieyo. cheoncheonhi gugyeonghaseyo.', vi: 'Mời vào! Đây là chợ đồ cũ mở mỗi cuối tuần. Bạn cứ thong thả xem nhé.' },
      { learn: ['junggo', 'georae'] },
      { q: 'lp', w: 'junggo' },
      { q: 'rp', w: 'georae' },
      { s: 'npc', w: 's_junggo' },
      { r: [['저도 안 쓰는 물건이 많은데 중고로 팔아 보고 싶어요.', 'jeodo an sseuneun mulgeoni maneunde junggoro para bogo sipeoyo.', 'Tôi cũng có nhiều đồ không dùng, muốn thử bán lại dạng đồ cũ.'], ['중고는 너무 비싸요.', 'junggoneun neomu bissayo.', 'Đồ cũ đắt quá.', 'Hãy nói bạn muốn thử bán đồ không dùng'], 'aniyo'], ok: [0], h: 'Nói bạn có nhiều đồ không dùng và muốn thử bán lại' },
      { gram: 'g_deonni' },
      { s: 'npc', ko: '저도 처음에는 걱정했는데, 막상 해 보니까 정말 쉬웠어요.', rom: 'jeodo cheoeumeneun geokjeonghaenneunde, maksang hae bonikka jeongmal swiwosseoyo.', vi: 'Lúc đầu tôi cũng lo, nhưng thử làm rồi mới thấy rất dễ.' },
      { s: 'npc', w: 's_deonni' },
      { learn: ['sangtae', 'saegeot'] },
      { q: 'lp', w: 'sangtae' },
      { q: 'rp', w: 'saegeot' },
      { s: 'npc', ko: '이 카메라 좀 보세요. 5년 된 건데 상태가 좋아서 새것 같아요.', rom: 'i kamera jom boseyo. onyeon doen geonde sangtaega joaseo saegeot gatayo.', vi: 'Bạn xem chiếc máy ảnh này. Đã dùng 5 năm rồi nhưng tình trạng còn tốt nên trông như mới.' },
      { learn: ['sayonggam', 'heungjeong'] },
      { q: 'lp', w: 'sayonggam' },
      { q: 'rp', w: 'heungjeong' },
      { s: 'npc', ko: '옆에 있는 가방은 사용감이 조금 있어서 싸게 팔아요. 흥정도 할 수 있어요.', rom: 'yeope inneun gabangeun sayonggami jogeum isseoseo ssage parayo. heungjeongdo hal su isseoyo.', vi: 'Chiếc túi bên cạnh có chút dấu vết sử dụng nên tôi bán rẻ. Mặc cả cũng được.' },
      { r: [['이 가방 만 원에 주시면 안 될까요?', 'i gabang man wone jusimyeon an doelkkayo?', 'Chị bán cho tôi chiếc túi này 10.000 won được không?'], ['이 가방은 십만 원 더 드릴게요.', 'i gabangeun simman won deo deurilgeyo.', 'Tôi trả thêm 100.000 won cho chiếc túi này.', 'Mặc cả là xin giảm giá: 만 원에 주시면 안 될까요?'], 'aniyo'], ok: [0], h: 'Mặc cả: xin mua chiếc túi với giá 10.000 won' },
      { s: 'npc', ko: '좋아요, 첫 손님이니까 만 원에 드릴게요. 그런데 앱에서 사진만 보고 사면 문제가 생기기도 해요.', rom: 'joayo, cheot sonniminikka man wone deurilgeyo. geureonde aebeseo sajinman bogo samyeon munjega saenggigido haeyo.', vi: 'Được, bạn là khách đầu tiên nên tôi bán 10.000 won. Nhưng chỉ xem ảnh trên ứng dụng rồi mua thì cũng có khi gặp rắc rối.' },
      { s: 'npc', w: 's_deonni2' },
      { learn: ['sagi', 'jikgeorae'] },
      { q: 'lp', w: 'sagi' },
      { q: 'rp', w: 'jikgeorae' },
      { s: 'npc', w: 's_jikgeorae' },
      { gram: 'g_keonyeong' },
      { s: 'npc', ko: '제 친구는 택배로 거래했다가 사기를 당했어요. 돈을 먼저 보냈는데 어떻게 됐을까요?', rom: 'je chinguneun taekbaero georaehaetdaga sagireul danghaesseoyo. doneul meonjeo bonaenneunde eotteoke dwaesseulkkayo?', vi: 'Bạn tôi giao dịch qua chuyển phát rồi bị lừa. Đã gửi tiền trước rồi, bạn đoán xem chuyện gì xảy ra?' },
      { r: ['s_keonyeong2', ['물건을 받기는커녕 물건이 빨리 왔어요.', 'mulgeoneul batgineunkeonyeong mulgeoni ppalli wasseoyo.', 'Đừng nói nhận hàng, hàng đến nhanh.', 'Vô lý: vế sau của -기는커녕 phải tệ hơn'], ['물건을 받는커녕 판매자 연락도 끊겼어요.', 'mulgeoneul banneunkeonyeong panmaeja yeollakdo kkeunkyeosseoyo.', '(sai)', 'Động từ + 기는커녕: 받기는커녕']], ok: [0], h: 'Đoán: đừng nói nhận được hàng, đến liên lạc với người bán cũng mất' },
      { s: 'npc', ko: '맞아요. 저도 처음 팔 때 실수를 했어요. 아주 싸게 팔고 큰 상자에 넣어서 보냈더니,', rom: 'majayo. jeodo cheoeum pal ttae silsureul haesseoyo. aju ssage palgo keun sangjae neoeoseo bonaetdeoni,', vi: 'Đúng vậy. Lần đầu bán tôi cũng mắc lỗi. Tôi bán rất rẻ rồi cho vào hộp to gửi đi, thế là…' },
      { s: 'npc', w: 's_keonyeong' },
      { learn: ['jaesayong'] },
      { q: 'lp', w: 'jaesayong' },
      { s: 'npc', ko: '그래도 중고 거래는 물건을 재사용하니까 환경에도 좋아요.', rom: 'geuraedo junggo georaeneun mulgeoneul jaesayonghanikka hwangyeongedo joayo.', vi: 'Dù vậy, mua bán đồ cũ là dùng lại đồ vật nên cũng tốt cho môi trường.' },
      { r: [['맞아요. 버리는 것보다 필요한 사람이 다시 쓰는 게 훨씬 좋네요.', 'majayo. beorineun geotboda piryohan sarami dasi sseuneun ge hwolssin jonneyo.', 'Đúng vậy. Để người cần dùng lại thì tốt hơn nhiều so với vứt đi.'], ['네, 새 물건만 사는 게 환경에 좋아요.', 'ne, sae mulgeonman saneun ge hwangyeonge joayo.', 'Vâng, chỉ mua đồ mới mới tốt cho môi trường.', 'Ngược ý: dùng lại mới tốt cho môi trường'], 'aniyo'], ok: [0], h: 'Đồng ý: để người cần dùng lại thì tốt hơn vứt đi' },
      { q: 'build', w: 's_deonni', tiles: ['앱에', '사진을', '올렸더니', '10분', '만에', '팔렸어요.'], extra: ['올리더니'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[성수 플리마켓]\n· 매주 토요일 오전 11시 ~ 오후 5시\n· 장소: 서울숲 입구 광장\n· 판매 신청: 홈페이지에서 선착순 30명\n· 음식은 팔 수 없습니다.\n· 비가 오면 열리지 않습니다.', ch: ['Trời mưa thì chợ không mở', 'Chợ mở mỗi Chủ nhật', 'Được bán đồ ăn', 'Ai đến cũng được bán, không cần đăng ký'], a: 0, vi: '비가 오면 열리지 않습니다 = trời mưa thì không mở; 선착순 30명 = 30 người đăng ký trước; 음식은 팔 수 없습니다 = không được bán đồ ăn', pv: '[Chợ đồ cũ Seongsu] Mỗi thứ Bảy từ 11 giờ sáng đến 5 giờ chiều. Địa điểm: quảng trường lối vào rừng Seoul. Đăng ký bán hàng: trên trang web, 30 người đăng ký trước. Không được bán đồ ăn. Trời mưa thì chợ không mở.' },
      { q: 'mc', ins: 'Nghe: người nói đã làm gì?', audio: '어제 중고 거래 앱에서 자전거를 샀어요. 판매자를 직접 만나서 타 봤더니 브레이크가 잘 안 됐어요. 그래서 판매자와 흥정해서 오만 원을 깎았어요.', ch: ['Mặc cả và được bớt 50.000 won', 'Bị lừa mất tiền', 'Trả lại chiếc xe đạp', 'Mua chiếc xe đạp mới'], a: 0, vi: '흥정해서 오만 원을 깎았어요 = mặc cả và được bớt 50.000 won; 브레이크가 잘 안 됐어요 = phanh không ăn lắm', pv: 'Hôm qua tôi mua một chiếc xe đạp trên ứng dụng mua bán đồ cũ. Gặp trực tiếp người bán rồi đạp thử thì thấy phanh không ăn lắm. Vì vậy tôi mặc cả với người bán và được bớt 50.000 won.' },
      { q: 'type', w: 'sangtae' },
      { q: 'dict', w: 'junggo' },
      { s: 'npc', ko: '오늘 첫 손님이라 기분이 좋네요. 다음 주에도 놀러 오세요!', rom: 'oneul cheot sonnimira gibuni jonneyo. daeum juedo nolleo oseyo!', vi: 'Hôm nay có khách đầu tiên nên tôi vui lắm. Tuần sau lại đến chơi nhé!' },
      { r: [['네, 다음에는 저도 안 쓰는 물건을 가지고 와서 팔아 볼게요.', 'ne, daeumeneun jeodo an sseuneun mulgeoneul gajigo waseo para bolgeyo.', 'Vâng, lần sau tôi cũng sẽ mang đồ không dùng đến để thử bán.'], ['네, 다음에는 사기를 칠게요.', 'ne, daeumeneun sagireul chilgeyo.', 'Vâng, lần sau tôi sẽ đi lừa đảo.', 'Hãy hứa lần sau mang đồ đến bán'], 'aniyo'], ok: [0], h: 'Hứa lần sau sẽ mang đồ không dùng đến để bán' }
    ]
  },
  petlife: {
    npc: 'dogjung',
    steps: [
      { s: 'npc', ko: '안녕하세요! 반려견 훈련사 정지호예요. 이 친구는 제 강아지 콩이에요.', rom: 'annyeonghaseyo! ballyeogyeon hullyeonsa jeongjihoyeyo. i chinguneun je gangaji kongieyo.', vi: 'Xin chào! Tôi là huấn luyện viên chó Jeong Jiho. Bạn nhỏ này là chú cún Kong của tôi.' },
      { learn: ['ballyeo', 'ibyang'] },
      { q: 'lp', w: 'ballyeo' },
      { q: 'rp', w: 'ibyang' },
      { s: 'npc', w: 's_ballyeo' },
      { learn: ['yugigyeon'] },
      { q: 'rp', w: 'yugigyeon' },
      { s: 'npc', w: 's_ibyang' },
      { r: [['와, 정말 좋은 일을 하셨네요. 저도 강아지를 입양하고 싶어요.', 'wa, jeongmal joeun ireul hasyeonneyo. jeodo gangajireul ibyanghago sipeoyo.', 'Wow, anh đã làm một việc thật tốt. Tôi cũng muốn nhận nuôi một chú cún.'], ['유기견은 무서워서 싫어요.', 'yugigyeoneun museowoseo sireoyo.', 'Chó bị bỏ rơi đáng sợ nên tôi không thích.', 'Hãy khen anh ấy và nói bạn cũng muốn nhận nuôi'], 'aniyo'], ok: [0], h: 'Khen anh ấy và nói bạn cũng muốn nhận nuôi cún' },
      { gram: 'g_ppeonhada' },
      { s: 'npc', ko: '그런데 강아지를 키우는 건 생각보다 쉽지 않아요. 혼자 살면서 하루 종일 회사에 있으면 강아지가 어떨까요?', rom: 'geureonde gangajireul kiuneun geon saenggakboda swipji anayo. honja salmyeonseo haru jongil hoesae isseumyeon gangajiga eotteolkkayo?', vi: 'Nhưng nuôi cún không dễ như bạn nghĩ đâu. Nếu sống một mình mà cả ngày ở công ty thì chú cún sẽ thế nào nhỉ?' },
      { r: ['s_ppeon', ['하루 종일 혼자 두면 강아지가 짖는 게 뻔해요.', 'haru jongil honja dumyeon gangajiga jinneun ge ppeonhaeyo.', '(sai)', 'Đoán việc sẽ xảy ra → -(으)ㄹ 게 뻔해요: 짖을 게'], ['하루 종일 혼자 두면 강아지가 행복할 게 뻔해요.', 'haru jongil honja dumyeon gangajiga haengbokal ge ppeonhaeyo.', 'Để cún một mình cả ngày thì chắc chắn nó sẽ hạnh phúc.', 'Vô lý: cún ở một mình sẽ buồn và sủa']], ok: [0], h: 'Nói: để cún một mình cả ngày thì chắc chắn nó sẽ sủa' },
      { learn: ['jitda'] },
      { q: 'lp', w: 'jitda' },
      { s: 'npc', ko: '맞아요. 외로워서 계속 짖으면 이웃에게도 피해가 가요.', rom: 'majayo. oerowoseo gyesok jijeumyeon iusegedo pihaega gayo.', vi: 'Đúng vậy. Nó cô đơn rồi cứ sủa mãi thì còn làm phiền hàng xóm nữa.' },
      { s: 'npc', w: 's_ppeon2' },
      { learn: ['sanchaek', 'mokjul'] },
      { q: 'lp', w: 'sanchaek' },
      { q: 'rp', w: 'mokjul' },
      { s: 'npc', ko: '강아지는 하루에 한두 번은 꼭 산책시켜야 해요. 밖에 나갈 때는 목줄도 잊지 마세요.', rom: 'gangajineun harue handu beoneun kkok sanchaeksikyeoya haeyo. bakke nagal ttaeneun mokjuldo itji maseyo.', vi: 'Cún nhất định phải được dắt đi dạo một, hai lần mỗi ngày. Khi ra ngoài cũng đừng quên dây dắt.' },
      { gram: 'g_neunhan' },
      { s: 'npc', w: 's_neunhan2' },
      { learn: ['chaegim'] },
      { q: 'rp', w: 'chaegim' },
      { s: 'npc', ko: '반려동물을 키우려면 무엇보다 책임감이 필요해요. 정말 끝까지 키울 수 있어요?', rom: 'ballyeodongmureul kiuryeomyeon mueotboda chaegimgami piryohaeyo. jeongmal kkeutkkaji kiul su isseoyo?', vi: 'Muốn nuôi thú cưng thì trên hết cần có tinh thần trách nhiệm. Bạn thật sự nuôi được đến cùng chứ?' },
      { r: ['s_neunhan', ['제가 키울 수 있은 한 끝까지 책임질 거예요.', 'jega kiul su isseun han kkeutkkaji chaegimjil geoyeyo.', '(sai)', '있다 + -는 한: 있는 한'], ['제가 키울 수 있는 한 금방 버릴 거예요.', 'jega kiul su inneun han geumbang beoril geoyeyo.', 'Chừng nào còn nuôi được tôi sẽ sớm bỏ rơi nó.', 'Hãy hứa chịu trách nhiệm: 끝까지 책임질 거예요']], ok: [0], h: 'Hứa: chừng nào còn nuôi được, bạn sẽ chịu trách nhiệm đến cùng' },
      { learn: ['yebang', 'teol'] },
      { q: 'lp', w: 'yebang' },
      { q: 'rp', w: 'teol' },
      { s: 'npc', ko: '그럼 입양하기 전에 예방 접종도 알아보고, 털이 많이 빠지는 종인지도 확인해 보세요.', rom: 'geureom ibyanghagi jeone yebang jeopjongdo arabogo, teori mani ppajineun jongindo hwaginhae boseyo.', vi: 'Vậy trước khi nhận nuôi hãy tìm hiểu cả việc tiêm phòng, và xem giống đó có rụng nhiều lông không nhé.' },
      { q: 'build', w: 's_neunhan2', tiles: ['목줄을', '하지', '않는', '한', '공원에', '들어갈', '수', '없어요.'], extra: ['않은'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[서울숲 반려견 놀이터 이용 안내]\n· 이용 시간: 오전 9시 ~ 오후 6시 (월요일 휴무)\n· 예방 접종을 한 반려견만 들어갈 수 있습니다.\n· 놀이터 밖에서는 반드시 목줄을 해야 합니다.\n· 배변 봉투를 꼭 가지고 오십시오.', ch: ['Chỉ chó đã tiêm phòng mới được vào', 'Mở cửa cả thứ Hai', 'Ra ngoài sân chơi không cần dây dắt', 'Mở cửa đến 9 giờ tối'], a: 0, vi: '예방 접종을 한 반려견만 = chỉ chó đã tiêm phòng; 월요일 휴무 = nghỉ thứ Hai; 배변 봉투 = túi nhặt phân', pv: '[Hướng dẫn sử dụng sân chơi cho chó ở rừng Seoul] Giờ mở cửa: 9 giờ sáng đến 6 giờ chiều (nghỉ thứ Hai). Chỉ chó đã tiêm phòng mới được vào. Ra ngoài sân chơi thì nhất định phải đeo dây dắt. Nhớ mang theo túi nhặt phân.' },
      { q: 'mc', ins: 'Nghe: người nói làm gì vì mèo rụng lông?', audio: '저는 작년에 고양이를 입양했어요. 처음에는 털이 너무 많이 빠져서 힘들었어요. 그래서 매일 털을 빗어 주고 청소기를 하루에 두 번 돌려요. 지금은 고양이가 없는 생활은 생각할 수 없어요.', ch: ['Chải lông mỗi ngày và hút bụi hai lần một ngày', 'Mang mèo trả lại trại cứu hộ', 'Không cho mèo vào nhà', 'Đưa mèo đi cắt lông mỗi tuần'], a: 0, vi: '매일 털을 빗어 주고 청소기를 하루에 두 번 돌려요 = mỗi ngày chải lông và hút bụi hai lần một ngày', pv: 'Năm ngoái tôi nhận nuôi một con mèo. Lúc đầu nó rụng lông nhiều quá nên vất vả. Vì vậy ngày nào tôi cũng chải lông cho nó và hút bụi hai lần một ngày. Giờ thì tôi không thể tưởng tượng cuộc sống thiếu mèo.' },
      { q: 'type', w: 'mokjul' },
      { q: 'dict', w: 'ibyang' },
      { s: 'npc', ko: '콩이도 손님이 마음에 드나 봐요. 꼬리를 흔드네요!', rom: 'kongido sonnimi maeume deuna bwayo. kkorireul heundeuneyo!', vi: 'Có vẻ Kong cũng quý bạn đấy. Nó vẫy đuôi kìa!' },
      { r: [['다음에 보호소에 가서 저와 맞는 강아지를 찾아볼게요.', 'daeume bohosoe gaseo jeowa manneun gangajireul chajabolgeyo.', 'Lần tới tôi sẽ đến trại cứu hộ tìm một chú cún hợp với mình.'], ['다음에 강아지를 사서 공원에 버릴게요.', 'daeume gangajireul saseo gongwone beorilgeyo.', 'Lần tới tôi sẽ mua cún rồi bỏ ở công viên.', 'Hãy hứa đến trại cứu hộ tìm cún'], 'aniyo'], ok: [0], h: 'Hứa lần tới sẽ đến trại cứu hộ tìm một chú cún hợp với mình' }
    ]
  }
});

Object.assign(GRAMMAR, {
  g_nareum: {
    r: 'seongsu', title: '-기 나름이다', mean: 'tùy vào (cách làm, cách nghĩ) …',
    rows: [['회사가 잘되고 안되고는 우리가 하기 나름이에요', 'hoesaga jaldoego andoegoneun uriga hagi nareumieyo', 'Công ty có phát đạt hay không là tùy chúng ta làm'], ['행복은 마음먹기 나름이에요', 'haengbogeun maeummeokgi nareumieyo', 'Hạnh phúc là tùy vào cách mình nghĩ'], ['실패도 어떻게 생각하기 나름이에요', 'silpaedo eotteoke saenggakagi nareumieyo', 'Thất bại cũng tùy vào cách mình nghĩ'], ['성적은 공부하기 나름이에요', 'seongjeogeun gongbuhagi nareumieyo', 'Điểm số là tùy vào việc học'], ['아이는 부모가 가르치기 나름이에요', 'aineun bumoga gareuchigi nareumieyo', 'Đứa trẻ thế nào là tùy cha mẹ dạy dỗ']],
    text: 'Nói kết quả không cố định mà phụ thuộc vào cách ai đó làm hoặc nghĩ. Gắn -기 나름이다 vào gốc động từ: 하다 → 하기 나름이다, 생각하다 → 생각하기 나름이다. Mẫu hay gặp: "N은/는 (누가) V-기 나름이에요", thường đi với 어떻게. Vế trước hay là việc có hai khả năng: 잘되고 안되고, 좋고 나쁘고.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '좋은 결과가 나오고 안 나오고는 노력하기 (  ).', ch: ['나름이에요', '십상이에요', '지경이에요', '뻔해요'], a: 0, vi: 'Kết quả tùy vào nỗ lực → -기 나름이에요', pv: 'Có kết quả tốt hay không là (  ) nỗ lực.', chv: ['tùy vào', 'rất dễ (điều xấu)', 'đến mức', '(sai: phải là -(으)ㄹ 게 뻔해요)'] },
      { ins: '“Hạnh phúc là tùy vào cách mình nghĩ” nói thế nào?', ch: ['행복은 생각하기 나름이에요.', '행복은 생각한 나름이에요.', '행복은 생각할 나름이에요.', '행복은 생각하기 십상이에요.'], a: 0, vi: '나름 đi sau -기: 생각하기 나름', chv: ['Hạnh phúc là tùy vào cách mình nghĩ.', 'sai: phải là 생각하기', 'sai: phải là 생각하기', 'Hạnh phúc rất dễ nghĩ (sai nghĩa)'] }
    ]
  },
  g_iisang: {
    r: 'seongsu', title: '-(으)ㄴ/는 이상', mean: 'một khi đã …, đã … thì (chắc chắn phải)',
    rows: [['창업을 결심한 이상 쉽게 포기하지 않을 거예요', 'changeobeul gyeolsimhan isang swipge pogihaji aneul geoyeyo', 'Một khi đã quyết khởi nghiệp thì tôi sẽ không dễ bỏ cuộc'], ['투자를 받은 이상 반드시 수익을 내야 해요', 'tujareul badeun isang bandeusi suigeul naeya haeyo', 'Đã nhận đầu tư thì nhất định phải có lợi nhuận'], ['약속한 이상 꼭 지켜야지요', 'yaksokan isang kkok jikyeoyajiyo', 'Đã hứa thì phải giữ lời chứ'], ['한국에 사는 이상 한국어를 잘해야 해요', 'hanguge saneun isang hangugeoreul jalhaeya haeyo', 'Đã sống ở Hàn Quốc thì phải giỏi tiếng Hàn'], ['시작한 이상 끝까지 해 봅시다', 'sijakan isang kkeutkkaji hae bopsida', 'Đã bắt đầu rồi thì hãy làm đến cùng']],
    text: 'Vế trước là sự thật đã xác định (đã quyết, đã hứa, đang sống ở…), vế sau là việc đương nhiên phải làm hoặc một quyết tâm. Việc đã xảy ra: -(으)ㄴ 이상 (결심한 이상, 받은 이상); việc đang diễn ra: -는 이상 (사는 이상); danh từ: N인 이상 (학생인 이상). Vế sau hay có -아/어야 하다, -(으)ㄹ 거예요, -지 않을 거예요, -아/어야지요.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '회사에 들어간 (  ) 열심히 일해야지요.', ch: ['이상', '나름', '십상', '커녕'], a: 0, vi: 'Đã vào công ty thì phải chăm chỉ → -(으)ㄴ 이상', pv: 'Đã vào công ty (  ) thì phải làm việc chăm chỉ chứ.', chv: ['một khi đã', 'tùy vào', 'rất dễ', 'đừng nói là'] },
      { ins: '“Đã hứa rồi thì phải giữ lời” nói thế nào?', ch: ['약속한 이상 지켜야 해요.', '약속하는 이상 지켜야 해요.', '약속한 이상 안 지켜도 돼요.', '약속하기 이상 지켜야 해요.'], a: 0, vi: 'Việc hứa đã xảy ra → 약속한 이상; vế sau là việc phải làm', chv: ['Đã hứa thì phải giữ lời.', 'sai: việc hứa đã xảy ra → 약속한', 'Đã hứa thì không giữ cũng được (sai nghĩa)', 'sai: không có 하기 이상'] }
    ]
  },
  g_sipsang: {
    r: 'seongsu', title: '-기 십상이다', mean: 'rất dễ … (thường là điều không hay)',
    rows: [['집에서 일하면 일과 휴식이 섞이기 십상이에요', 'jibeseo ilhamyeon ilgwa hyusigi seokkigi sipsangieyo', 'Làm ở nhà thì rất dễ lẫn lộn việc và nghỉ'], ['쉬지 않고 일만 하면 번아웃이 오기 십상이에요', 'swiji anko ilman hamyeon beonausi ogi sipsangieyo', 'Làm không nghỉ thì rất dễ kiệt sức'], ['서두르면 실수하기 십상이에요', 'seodureumyeon silsuhagi sipsangieyo', 'Vội vàng thì rất dễ mắc lỗi'], ['밤늦게 먹으면 살찌기 십상이에요', 'bamneutge meogeumyeon saljjigi sipsangieyo', 'Ăn khuya thì rất dễ tăng cân'], ['얇게 입고 나가면 감기에 걸리기 십상이에요', 'yalge ipgo nagamyeon gamgie geolligi sipsangieyo', 'Mặc mỏng ra ngoài thì rất dễ bị cảm']],
    text: 'Nói một việc (thường không tốt) rất dễ xảy ra trong hoàn cảnh nào đó. Gắn -기 십상이다 vào gốc động từ: 실수하다 → 실수하기 십상이다, 오다 → 오기 십상이다. Vế trước hay là điều kiện -(으)면. Nghĩa gần -기 쉽다 nhưng mạnh hơn, hay dùng khi cảnh báo, khuyên nhủ. Không dùng cho việc tốt.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '급하게 운전하면 사고가 나기 (  ).', ch: ['십상이에요', '나름이에요', '지경이에요', '이상이에요'], a: 0, vi: 'Việc xấu dễ xảy ra → -기 십상이에요', pv: 'Lái xe vội vàng thì (  ) gặp tai nạn.', chv: ['rất dễ', 'tùy vào', '(sai: phải là 날 지경)', '(sai)'] },
      { ins: '“Ăn khuya thì rất dễ tăng cân” nói thế nào?', ch: ['밤늦게 먹으면 살찌기 십상이에요.', '밤늦게 먹으면 살찐 십상이에요.', '밤늦게 먹으면 날씬해지기 십상이에요.', '밤늦게 먹기 십상이면 살쪄요.'], a: 0, vi: '십상 đi sau -기, dùng cho điều không tốt', chv: ['Ăn khuya thì rất dễ tăng cân.', 'sai: phải là 살찌기', 'Ăn khuya thì rất dễ thon gọn (sai nghĩa)', 'sai vị trí'] }
    ]
  },
  g_jigyeong: {
    r: 'seongsu', title: '-(으)ㄹ 지경이다', mean: 'đến mức (sắp) …, tới nỗi …',
    rows: [['요즘 야근이 많아서 쓰러질 지경이에요', 'yojeum yageuni manaseo sseureojil jigyeongieyo', 'Dạo này làm đêm nhiều đến mức sắp gục'], ['지하철이 너무 붐벼서 숨이 막힐 지경이에요', 'jihacheori neomu bumbyeoseo sumi makil jigyeongieyo', 'Tàu điện đông đến mức ngạt thở'], ['너무 피곤해서 눈을 뜰 수 없을 지경이에요', 'neomu pigonhaeseo nuneul tteul su eopseul jigyeongieyo', 'Mệt đến mức không mở nổi mắt'], ['배가 고파서 죽을 지경이에요', 'baega gopaseo jugeul jigyeongieyo', 'Đói muốn chết'], ['일이 많아서 미칠 지경이에요', 'iri manaseo michil jigyeongieyo', 'Việc nhiều đến phát điên']],
    text: 'Nói mức độ rất nặng của một trạng thái, như sắp tới một tình huống cực đoan. Gắn -(으)ㄹ 지경이다 vào gốc động từ: 쓰러지다 → 쓰러질 지경, 죽다 → 죽을 지경. Vế trước hay có -아/어서 chỉ lý do (너무 바빠서, 붐벼서). Dùng trong văn nói để than thở, thường hơi phóng đại; hay đi với 죽을, 미칠, 쓰러질, 숨이 막힐.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '숙제가 너무 많아서 머리가 터질 (  ).', ch: ['지경이에요', '나름이에요', '십상이에요', '이상이에요'], a: 0, vi: 'Mức độ rất nặng → -(으)ㄹ 지경이에요', pv: 'Bài tập nhiều (  ) muốn nổ tung đầu.', chv: ['đến mức', 'tùy vào', 'rất dễ', '(sai)'] },
      { ins: '“Đói muốn chết” nói thế nào?', ch: ['배가 고파서 죽을 지경이에요.', '배가 고파서 죽은 지경이에요.', '배가 고파서 죽기 지경이에요.', '배가 불러서 죽을 지경이에요.'], a: 0, vi: '-(으)ㄹ 지경: 죽을 지경', chv: ['Đói muốn chết.', 'sai: phải là 죽을', 'sai: phải là 죽을', 'No muốn chết (sai nghĩa)'] }
    ]
  },
  g_deonni: {
    r: 'seongsu', title: '-았/었더니', mean: 'tôi đã … thì (thấy, kết quả là) …',
    rows: [['앱에 사진을 올렸더니 10분 만에 팔렸어요', 'aebe sajineul ollyeotdeoni sipbun mane pallyeosseoyo', 'Tôi đăng ảnh lên ứng dụng thì 10 phút sau đã bán được'], ['직접 만나서 확인했더니 사용감이 꽤 있었어요', 'jikjeop mannaseo hwaginhaetdeoni sayonggami kkwae isseosseoyo', 'Gặp trực tiếp kiểm tra thì thấy có dấu vết dùng khá rõ'], ['아침을 굶었더니 배가 너무 고파요', 'achimeul gulmeotdeoni baega neomu gopayo', 'Tôi nhịn ăn sáng nên giờ đói quá'], ['친구에게 전화했더니 안 받았어요', 'chinguege jeonhwahaetdeoni an badasseoyo', 'Tôi gọi cho bạn thì bạn không nghe'], ['열심히 연습했더니 실력이 많이 늘었어요', 'yeolsimhi yeonseupaetdeoni sillyeogi mani neureosseoyo', 'Tôi luyện tập chăm chỉ nên trình độ tiến bộ nhiều']],
    text: 'Kể một việc chính mình đã làm (vế trước) rồi phát hiện ra điều gì hoặc dẫn tới kết quả gì (vế sau). Gắn -았/었더니 vào gốc động từ: 올리다 → 올렸더니, 확인하다 → 확인했더니. Chủ ngữ vế trước thường là 나/저. Khác với -더니 ở Vùng 16, mẫu đó kể điều mình quan sát thấy ở người khác: 친구가 열심히 하더니 합격했어요.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '창문을 (  ) 시원한 바람이 들어왔어요.', ch: ['열었더니', '열기는커녕', '열 지경이라', '열기 나름이라'], a: 0, vi: 'Tôi mở cửa sổ rồi có kết quả → -았/었더니', pv: 'Tôi (  ) cửa sổ thì gió mát thổi vào.', chv: ['đã mở … thì', 'đừng nói là mở', '(sai)', '(sai)'] },
      { ins: '“Tôi gọi cho bạn thì bạn không nghe” nói thế nào?', ch: ['친구에게 전화했더니 안 받았어요.', '친구에게 전화하더니 안 받았어요.', '친구에게 전화할 지경이라 안 받았어요.', '친구에게 전화하기는커녕 받았어요.'], a: 0, vi: 'Việc chính mình làm → 전화했더니', chv: ['Tôi gọi cho bạn thì bạn không nghe.', 'sai: -더니 dùng khi kể về người khác', 'sai nghĩa', 'sai nghĩa'] }
    ]
  },
  g_keonyeong: {
    r: 'seongsu', title: '-기는커녕 · N은/는커녕', mean: 'đừng nói là …, chẳng những không … mà (còn tệ hơn)',
    rows: [['돈을 벌기는커녕 택배비만 나갔어요', 'doneul beolgineunkeonyeong taekbaebiman nagasseoyo', 'Đừng nói kiếm tiền, chỉ mất thêm tiền gửi hàng'], ['물건을 받기는커녕 판매자 연락도 끊겼어요', 'mulgeoneul batgineunkeonyeong panmaeja yeollakdo kkeunkyeosseoyo', 'Đừng nói nhận hàng, đến liên lạc người bán cũng mất'], ['쉬기는커녕 주말에도 일했어요', 'swigineunkeonyeong jumaredo ilhaesseoyo', 'Đừng nói nghỉ ngơi, cuối tuần còn phải làm'], ['살이 빠지기는커녕 오히려 쪘어요', 'sari ppajigineunkeonyeong ohiryeo jjeosseoyo', 'Chẳng những không giảm cân mà còn béo thêm'], ['칭찬은커녕 꾸중만 들었어요', 'chingchaneunkeonyeong kkujungman deureosseoyo', 'Đừng nói được khen, chỉ toàn bị mắng']],
    text: 'Phủ nhận vế trước (điều mong đợi) và nói thực tế còn tệ hơn hoặc ngược lại. Động từ: -기는커녕 (벌다 → 벌기는커녕); danh từ: N은/는커녕 (칭찬은커녕). Vế sau hay có 오히려, -만, -도 (연락도, 택배비만). Dùng khi kết quả trái với kỳ vọng, thường mang ý than phiền.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '비가 와서 여행을 (  ) 호텔에만 있었어요.', ch: ['즐기기는커녕', '즐기기 나름이라', '즐기기 십상이라', '즐길 지경이라'], a: 0, vi: 'Không những không tận hưởng mà chỉ ở khách sạn → -기는커녕', pv: 'Vì trời mưa, (  ) tận hưởng chuyến đi, tôi chỉ ở trong khách sạn.', chv: ['đừng nói là', 'tùy vào', 'rất dễ', 'đến mức'] },
      { ins: '“Chẳng những không giảm cân mà còn béo thêm” nói thế nào?', ch: ['살이 빠지기는커녕 오히려 쪘어요.', '살이 빠지기는커녕 많이 빠졌어요.', '살이 빠진는커녕 오히려 쪘어요.', '살이 빠지기 십상 오히려 쪘어요.'], a: 0, vi: '-기는커녕 + kết quả ngược lại: 오히려 쪘어요', chv: ['Chẳng những không giảm cân mà còn béo thêm.', 'sai nghĩa: vế sau phải ngược lại', 'sai: phải là 빠지기는커녕', 'sai mẫu'] }
    ]
  },
  g_neunhan: {
    r: 'seongsu', title: '-는 한', mean: 'chừng nào còn …, miễn là …',
    rows: [['제가 키울 수 있는 한 끝까지 책임질 거예요', 'jega kiul su inneun han kkeutkkaji chaegimjil geoyeyo', 'Chừng nào còn nuôi được, tôi sẽ chịu trách nhiệm đến cùng'], ['목줄을 하지 않는 한 공원에 들어갈 수 없어요', 'mokjureul haji anneun han gongwone deureogal su eopseoyo', 'Nếu không đeo dây dắt thì không được vào công viên'], ['건강이 허락하는 한 계속 일하고 싶어요', 'geongangi heorakaneun han gyesok ilhago sipeoyo', 'Chừng nào sức khỏe còn cho phép, tôi muốn tiếp tục làm việc'], ['특별한 일이 없는 한 매일 산책해요', 'teukbyeolhan iri eomneun han maeil sanchaekaeyo', 'Trừ khi có việc đặc biệt, ngày nào tôi cũng đi dạo'], ['내가 살아 있는 한 너를 잊지 않을 거야', 'naega sara inneun han neoreul itji aneul geoya', 'Chừng nào tôi còn sống, tôi sẽ không quên bạn']],
    text: 'Nêu điều kiện giới hạn: chừng nào vế trước còn đúng thì vế sau còn đúng. Gắn -는 한 vào gốc động từ hoặc 있다/없다: 할 수 있는 한, 없는 한. Dạng phủ định -지 않는 한 nghĩa là "nếu không … thì (không thể)": 노력하지 않는 한 성공할 수 없어요. Hay dùng trong lời hứa, quy định, văn trang trọng.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '비가 많이 오지 않는 (  ) 축제는 예정대로 열립니다.', ch: ['한', '나름', '지경', '십상'], a: 0, vi: 'Chừng nào không mưa to thì lễ hội vẫn diễn ra → -지 않는 한', pv: '(  ) trời không mưa to, lễ hội sẽ diễn ra theo kế hoạch.', chv: ['chừng nào / nếu', 'tùy vào', 'đến mức', 'rất dễ'] },
      { ins: '“Chừng nào sức khỏe còn cho phép, tôi muốn tiếp tục làm việc” nói thế nào?', ch: ['건강이 허락하는 한 계속 일하고 싶어요.', '건강이 허락한 한 계속 일하고 싶어요.', '건강이 허락하기 한 계속 일하고 싶어요.', '건강이 허락하는 한 일을 그만두고 싶어요.'], a: 0, vi: 'Điều kiện đang còn đúng → 허락하는 한', chv: ['Chừng nào sức khỏe còn cho phép, tôi muốn tiếp tục làm việc.', 'sai: phải là 허락하는', 'sai: phải là 허락하는', 'sai nghĩa'] }
    ]
  },
  g_ppeonhada: {
    r: 'seongsu', title: '-(으)ㄹ 게 뻔하다', mean: 'rõ ràng là sẽ …, chắc chắn sẽ … (đoán chắc)',
    rows: [['하루 종일 혼자 두면 강아지가 짖을 게 뻔해요', 'haru jongil honja dumyeon gangajiga jijeul ge ppeonhaeyo', 'Để cún một mình cả ngày thì chắc chắn nó sẽ sủa'], ['준비 없이 입양하면 금방 후회할 게 뻔해요', 'junbi eopsi ibyanghamyeon geumbang huhoehal ge ppeonhaeyo', 'Nhận nuôi không chuẩn bị thì rõ là sẽ sớm hối hận'], ['지금 출발하면 늦을 게 뻔해요', 'jigeum chulbalhamyeon neujeul ge ppeonhaeyo', 'Giờ mới đi thì chắc chắn muộn'], ['그 사람은 또 거짓말할 게 뻔해요', 'geu sarameun tto geojinmalhal ge ppeonhaeyo', 'Người đó chắc chắn lại nói dối'], ['주말이라 길이 막힐 게 뻔해요', 'jumarira giri makil ge ppeonhaeyo', 'Cuối tuần nên rõ là đường sẽ tắc']],
    text: 'Đoán chắc một việc (thường không tốt) sẽ xảy ra vì quá rõ ràng, dựa trên kinh nghiệm hoặc tình huống. Gắn -(으)ㄹ 게 뻔하다 vào gốc động từ: 짖다 → 짖을 게 뻔하다, 후회하다 → 후회할 게 뻔하다. 게 là dạng nói của 것이. Việc đã xảy ra rồi thì dùng -(으)ㄴ 게 뻔하다: 늦잠을 잔 게 뻔해요.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '숙제를 안 하고 놀기만 하면 선생님께 혼날 게 (  ).', ch: ['뻔해요', '나름이에요', '십상해요', '이상해요'], a: 0, vi: 'Đoán chắc sẽ bị mắng → -(으)ㄹ 게 뻔해요', pv: 'Không làm bài tập mà chỉ chơi thì (  ) bị cô giáo mắng.', chv: ['chắc chắn sẽ', 'tùy vào', '(sai)', 'lạ (sai nghĩa)'] },
      { ins: '“Cuối tuần nên rõ là đường sẽ tắc” nói thế nào?', ch: ['주말이라 길이 막힐 게 뻔해요.', '주말이라 길이 막히는 게 뻔해요.', '주말이라 길이 막히기 뻔해요.', '주말이라 길이 안 막힐 게 뻔해요.'], a: 0, vi: 'Việc sẽ xảy ra → 막힐 게 뻔해요', chv: ['Cuối tuần nên rõ là đường sẽ tắc.', 'sai: đoán việc sắp tới → 막힐', 'sai: phải là 막힐 게', 'sai nghĩa'] }
    ]
  }
});

TESTS.seongsu = [
  { sec: 'nghe', audio: '왜 회사를 그만두고 창업했어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['꼭 하고 싶은 일이라서요. 결심한 이상 끝까지 해 볼 거예요.', '회사가 커요.', '창업은 어려워요.', '어제 그만뒀어요.'], a: 0, vi: 'Hỏi lý do khởi nghiệp → nêu lý do và quyết tâm: -(으)ㄴ 이상.', pv: 'Sao bạn nghỉ việc ở công ty để khởi nghiệp?', chv: ['Vì đó là việc tôi rất muốn làm. Đã quyết rồi thì tôi sẽ làm đến cùng.', 'Công ty lớn.', 'Khởi nghiệp khó.', 'Tôi nghỉ hôm qua.'] },
  { sec: 'nghe', audio: '재택근무 해 보니까 어때요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['편하긴 한데 일과 휴식이 섞이기 십상이에요.', '집이 넓어요.', '회사는 강남에 있어요.', '두 번 했어요.'], a: 0, vi: 'Hỏi cảm nhận → nêu ưu và nhược điểm: -기 십상이에요.', pv: 'Làm việc tại nhà thử rồi bạn thấy thế nào?', chv: ['Tiện thì tiện nhưng rất dễ lẫn lộn việc và nghỉ.', 'Nhà rộng.', 'Công ty ở Gangnam.', 'Tôi làm hai lần rồi.'] },
  { sec: 'nghe', audio: '그 가방을 중고로 어떻게 그렇게 빨리 팔았어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['앱에 사진을 올렸더니 바로 연락이 왔어요.', '가방이 무거워요.', '중고는 싸요.', '내일 살 거예요.'], a: 0, vi: 'Hỏi cách bán nhanh → kể việc mình làm và kết quả: -았/었더니.', pv: 'Bạn bán cái túi cũ đó nhanh thế bằng cách nào?', chv: ['Tôi đăng ảnh lên ứng dụng thì có người liên lạc ngay.', 'Túi nặng.', 'Đồ cũ rẻ.', 'Mai tôi sẽ mua.'] },
  { sec: 'nghe', audio: '강아지를 데리고 멀리 여행 가도 될까요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['차를 오래 타면 강아지가 힘들어할 게 뻔해요.', '강아지가 귀여워요.', '여행은 즐거워요.', '세 살이에요.'], a: 0, vi: 'Hỏi ý kiến → đoán chắc kết quả không tốt: -(으)ㄹ 게 뻔해요.', pv: 'Dẫn cún đi du lịch xa có được không nhỉ?', chv: ['Ngồi xe lâu thì chắc chắn cún sẽ mệt.', 'Cún đáng yêu.', 'Du lịch vui.', 'Nó ba tuổi.'] },
  { sec: 'nghe', audio: '서울숲을 찾아 주신 시민 여러분께 안내 말씀 드립니다. 오늘 오후 2시부터 바닥분수를 운영합니다. 분수 주변은 미끄러우니 뛰지 마시고, 반려동물은 분수 안에 들어갈 수 없습니다.', ins: 'Thông báo nói gì?', ch: ['Thú cưng không được vào khu đài phun nước', 'Đài phun nước mở từ 2 giờ sáng', 'Được chạy nhảy quanh đài phun nước', 'Hôm nay đài phun nước nghỉ'], a: 0, vi: '반려동물은 분수 안에 들어갈 수 없습니다 = thú cưng không được vào trong đài phun nước; 미끄러우니 뛰지 마시고 = vì trơn nên đừng chạy', pv: 'Xin thông báo tới quý khách đến rừng Seoul. Từ 2 giờ chiều nay đài phun nước dưới sàn sẽ hoạt động. Quanh đài phun nước trơn nên xin đừng chạy, và thú cưng không được vào trong đài phun nước.' },
  { sec: 'nghe', audio: '저는 3년 동안 회사에 다니면서 거의 매일 야근을 했어요. 돈은 모았지만 쉬기는커녕 주말에도 일해서 결국 번아웃이 왔어요. 그래서 지금은 유연 근무제가 있는 회사로 옮겨서 저녁마다 그림을 배우고 있어요.', ins: 'Người nói bây giờ thế nào?', ch: ['Chuyển sang công ty có giờ làm linh hoạt và học vẽ mỗi tối', 'Vẫn làm đêm mỗi ngày', 'Nghỉ việc ở nhà', 'Khởi nghiệp mở công ty'], a: 0, vi: '유연 근무제가 있는 회사로 옮겨서 저녁마다 그림을 배우고 있어요 = chuyển sang công ty có giờ làm linh hoạt và mỗi tối học vẽ; 쉬기는커녕 = đừng nói là nghỉ ngơi', pv: 'Tôi đi làm ở công ty 3 năm và gần như ngày nào cũng làm đêm. Tôi để dành được tiền nhưng đừng nói nghỉ ngơi, cuối tuần cũng làm nên cuối cùng bị kiệt sức. Vì vậy giờ tôi đã chuyển sang công ty có giờ làm linh hoạt và mỗi tối đi học vẽ.' },
  { sec: 'đọc', ko: '[중고 거래 안전 수칙]\n· 가능하면 직접 만나서 거래하세요.\n· 물건을 받기 전에 돈을 먼저 보내지 마세요.\n· 너무 싼 물건은 사기일 수 있습니다.\n· 만날 때는 사람이 많은 곳에서 만나세요.', ins: 'Câu nào đúng?', ch: ['Đừng gửi tiền trước khi nhận hàng', 'Nên gặp nhau ở chỗ vắng người', 'Đồ càng rẻ càng an toàn', 'Nên chuyển tiền trước cho nhanh'], a: 0, vi: '물건을 받기 전에 돈을 먼저 보내지 마세요 = đừng gửi tiền trước khi nhận hàng; 사람이 많은 곳 = nơi đông người', pv: '[Quy tắc an toàn khi mua bán đồ cũ] Nếu được hãy gặp trực tiếp để giao dịch. Đừng gửi tiền trước khi nhận hàng. Đồ quá rẻ có thể là lừa đảo. Khi gặp nhau hãy gặp ở nơi đông người.' },
  { sec: 'đọc', ko: '가: 이 일을 다 끝내려면 오늘도 야근해야겠어요.\n나: 그렇게 매일 무리하면 건강을 (    ). 오늘은 일찍 들어가세요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['해치기 십상이에요', '해치기 나름이에요', '해친 이상이에요', '해치기는커녕이에요'], a: 0, vi: 'Cảnh báo điều xấu dễ xảy ra → -기 십상이에요.', pv: 'A: Muốn làm xong hết việc này thì hôm nay chắc lại phải làm đêm.  B: Ngày nào cũng quá sức như vậy thì (  ) sức khỏe đấy. Hôm nay về sớm đi.', chv: ['rất dễ làm hại', '(sai nghĩa)', '(sai)', '(sai)'] },
  { sec: 'đọc', ko: '가: 처음 창업했을 때 걱정이 많았지요?\n나: 네, 그런데 일단 (    ) 끝까지 해 보자고 생각했어요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['시작한 이상', '시작하기 나름', '시작할 지경', '시작하기는커녕'], a: 0, vi: 'Đã bắt đầu thì làm đến cùng → -(으)ㄴ 이상.', pv: 'A: Hồi mới khởi nghiệp chắc bạn lo lắng nhiều nhỉ?  B: Vâng, nhưng tôi nghĩ (  ) thì cứ làm đến cùng.', chv: ['một khi đã bắt đầu', 'tùy vào việc bắt đầu', 'đến mức bắt đầu', 'đừng nói là bắt đầu'] },
  { sec: 'đọc', ko: '성수동은 1970년대부터 구두 공장과 인쇄 공장이 많던 공업 지역이었다. 공장들이 하나둘 문을 닫으면서 비어 있던 붉은 벽돌 건물에 2010년대부터 카페와 작은 가게들이 들어오기 시작했다. 지금은 팝업 스토어와 스타트업 사무실이 모여 있어 많은 젊은이들이 찾는다. 바로 옆에는 넓은 서울숲이 있어 주말이면 반려견과 산책하는 사람들로 붐빈다.', ins: 'Câu nào đúng với đoạn văn?', ch: ['Các tòa nhà gạch đỏ bỏ trống đã thành quán cà phê và cửa hàng nhỏ', 'Seongsu-dong xưa nay là khu dân cư yên tĩnh', 'Các xưởng giày vẫn đông như những năm 1970', 'Rừng Seoul ở rất xa Seongsu-dong'], a: 0, vi: '비어 있던 붉은 벽돌 건물에 카페와 작은 가게들이 들어오기 시작했다 = quán cà phê và cửa hàng nhỏ bắt đầu mở trong các tòa nhà gạch đỏ bỏ trống; 공업 지역 = khu công nghiệp; 바로 옆 = ngay bên cạnh', pv: 'Từ những năm 1970, Seongsu-dong là khu công nghiệp có nhiều xưởng giày và xưởng in. Khi các xưởng lần lượt đóng cửa, từ những năm 2010 quán cà phê và cửa hàng nhỏ bắt đầu mở trong các tòa nhà gạch đỏ bỏ trống. Giờ đây nơi này tập trung cửa hàng tạm thời và văn phòng khởi nghiệp nên có rất nhiều người trẻ tìm đến. Ngay bên cạnh là rừng Seoul rộng lớn nên cuối tuần đông người dắt chó đi dạo.' }
];

Object.assign(NPCS, {
  founderyoon: { name: 'Chị Hayoon', ko: '스타트업 대표 윤하윤', topic: 'startup' },
  remotekim: { name: 'Anh Seungmin', ko: '웹 디자이너 김승민', topic: 'worklife' },
  secondpark: { name: 'Chị Sora', ko: '플리마켓 판매자 박소라', topic: 'usedtrade' },
  dogjung: { name: 'Anh Jiho', ko: '반려견 훈련사 정지호', topic: 'petlife' },
  shoemakeroh: { name: 'Bác Gilsu', ko: '수제화 장인 오길수', topic: 'test' }
});

Object.assign(QUEST, {
  startup: { text: 'Đến văn phòng chia sẻ nghe chị Hayoon kể chuyện khởi nghiệp', npc: 'founderyoon' },
  worklife: { text: 'Trò chuyện với anh Seungmin đang làm việc ở quán cà phê gạch đỏ', npc: 'remotekim' },
  usedtrade: { text: 'Đi chợ đồ cũ, mua bán với chị Sora', npc: 'secondpark' },
  petlife: { text: 'Gặp anh Jiho, huấn luyện viên chó, ở sân chơi cho chó', npc: 'dogjung' },
  test_seongsu: { text: 'Làm bài thi thử với bác Gilsu, thợ đóng giày thủ công', npc: 'shoemakeroh' },
  done_seongsu: { text: 'Bạn đã học xong Vùng 22. Đi tàu KTX ở cổng phía đông tới Vùng 23 (Daegu)', npc: null }
});

TEST_INTRO.seongsu = [
  { s: 'npc', ko: '어서 와요. 나는 이 골목에서 40년 동안 구두를 만든 오길수예요.', rom: 'eoseo wayo. naneun i golmogeseo sasip nyeon dongan gudureul mandeun ogilsuyeyo.', vi: 'Chào cháu. Bác là Oh Gilsu, đã đóng giày ở con hẻm này suốt 40 năm.' },
  { s: 'npc', ko: '좋은 구두는 한 땀 한 땀 정성을 들여야 해요. 시험도 마찬가지예요. 천천히 잘 풀어 봐요!', rom: 'joeun guduneun han ttam han ttam jeongseongeul deuryeoya haeyo. siheomdo machangajiyeyo. cheoncheonhi jal pureo bwayo!', vi: 'Đôi giày tốt phải chăm chút từng mũi khâu. Bài thi cũng vậy. Cháu cứ bình tĩnh làm bài nhé! 6 câu nghe, 4 câu đọc, giống đề TOPIK II.' }
];
