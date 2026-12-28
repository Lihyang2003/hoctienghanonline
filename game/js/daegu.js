// Hàn Du Ký — Vùng 23: Daegu giữa mùa hè (TOPIK 4, vùng 2). Khám sức khỏe, tập luyện và ăn uống, sức khỏe tinh thần, nắng nóng mùa hè
REGIONS.daegu = { n: 23, lv: 4, name: 'Daegu giữa mùa hè', ko: '한여름의 대구', short: 'Daegu', topics: ['checkup', 'fitness', 'mindcare', 'heatwave'], test: 'herbmaster', explore: 'daegucity', spawn: [130, 640] };
REGION_ORDER.push('daegu');
Object.assign(TOPIC_NAME, { checkup: 'Khám sức khỏe tổng quát', fitness: 'Tập luyện và ăn uống', mindcare: 'Sức khỏe tinh thần', heatwave: 'Nắng nóng mùa hè', daegucity: 'Khám phá Daegu' });
Object.assign(TOPIC_KO, { checkup: '건강 검진', fitness: '운동과 식단', mindcare: '마음 건강', heatwave: '폭염과 여름 건강', daegucity: '대구' });

Object.assign(W, {
  // ── Khám sức khỏe tổng quát ──
  geomjin: { ko: '건강 검진', rom: 'geongang geomjin', vi: 'Khám sức khỏe tổng quát (건강 검진을 받다 = đi khám sức khỏe)', t: 'checkup', ic: 'i:healthcheck' },
  hyeorap: { ko: '혈압', rom: 'hyeorap', vi: 'Huyết áp (혈압을 재다 = đo huyết áp)', t: 'checkup', ic: 'i:bloodpressure' },
  saenghwalseupgwan: { ko: '생활 습관', rom: 'saenghwal seupgwan', vi: 'Thói quen sinh hoạt', t: 'checkup', ic: 'i:dailyhabit' },
  geumsik: { ko: '금식하다', rom: 'geumsikada', vi: 'Nhịn ăn (trước khi xét nghiệm, nội soi)', t: 'checkup', ic: 'i:fastnofood' },
  naesigyeong: { ko: '내시경', rom: 'naesigyeong', vi: 'Nội soi (위 내시경 = nội soi dạ dày)', t: 'checkup', ic: 'i:endoscope' },
  suchi: { ko: '수치', rom: 'suchi', vi: 'Chỉ số (혈당 수치 = chỉ số đường huyết)', t: 'checkup', ic: 'i:levelgauge' },
  jeongsang: { ko: '정상', rom: 'jeongsang', vi: 'Bình thường (정상 범위 = trong mức bình thường)', t: 'checkup', ic: 'i:normalcheck' },
  jaegeomsa: { ko: '재검사', rom: 'jaegeomsa', vi: 'Xét nghiệm lại, kiểm tra lại', t: 'checkup', ic: 'i:retest' },
  jogibalgyeon: { ko: '조기 발견', rom: 'jogi balgyeon', vi: 'Phát hiện sớm (bệnh)', t: 'checkup', ic: 'i:earlyfind' },
  s_geomjin: { ko: '한국에서는 직장인이면 2년에 한 번 무료로 건강 검진을 받을 수 있어요.', rom: 'hangugeseoneun jikjanginimyeon inyeone han beon muryoro geongang geomjineul badeul su isseoyo.', vi: 'Ở Hàn Quốc, người đi làm cứ hai năm một lần được khám sức khỏe tổng quát miễn phí.', t: 'checkup' },
  s_bihae: { ko: '혈압이 나이에 비해 조금 높은 편이에요.', rom: 'hyeorabi naie bihae jogeum nopeun pyeonieyo.', vi: 'So với tuổi thì huyết áp của bạn hơi cao.', t: 'checkup' },
  s_bihae2: { ko: '한국에 온 뒤로 예전에 비해 운동을 훨씬 덜 해요.', rom: 'hanguge on dwiro yejeone bihae undongeul hwolssin deol haeyo.', vi: 'Từ khi sang Hàn, so với trước đây tôi tập thể dục ít hơn nhiều.', t: 'checkup' },
  s_eoya: { ko: '검사 전날 밤부터 금식해야 정확한 결과가 나와요.', rom: 'geomsa jeonnal bambuteo geumsikaeya jeonghwakan gyeolgwaga nawayo.', vi: 'Phải nhịn ăn từ tối hôm trước thì xét nghiệm mới cho kết quả chính xác.', t: 'checkup' },
  s_eoya2: { ko: '전날 밤 9시부터 금식해야 내시경을 받을 수 있지요?', rom: 'jeonnal bam ahopsibuteo geumsikaeya naesigyeongeul badeul su itjiyo?', vi: 'Phải nhịn ăn từ 9 giờ tối hôm trước thì mới nội soi được, đúng không ạ?', t: 'checkup' },
  s_jaegeomsa: { ko: '수치가 정상보다 높게 나와서 석 달 뒤에 재검사를 받아야 해요.', rom: 'suchiga jeongsangboda nopge nawaseo seok dal dwie jaegeomsareul badaya haeyo.', vi: 'Chỉ số ra cao hơn bình thường nên ba tháng sau phải xét nghiệm lại.', t: 'checkup' },

  // ── Tập luyện và ăn uống ──
  chejung: { ko: '체중', rom: 'chejung', vi: 'Cân nặng (체중을 줄이다 = giảm cân)', t: 'fitness', ic: 'i:weightscale' },
  sikdan: { ko: '식단', rom: 'sikdan', vi: 'Thực đơn ăn uống (식단을 짜다 = lên thực đơn)', t: 'fitness', ic: 'i:mealplan' },
  gwasik: { ko: '과식하다', rom: 'gwasikada', vi: 'Ăn quá nhiều, ăn quá no', t: 'fitness', ic: 'i:overeat' },
  yayasik: { ko: '야식', rom: 'yasik', vi: 'Đồ ăn khuya (야식을 시키다 = gọi đồ ăn khuya)', t: 'fitness', ic: 'i:latesnack' },
  geunyuk: { ko: '근육', rom: 'geunyuk', vi: 'Cơ bắp (근육을 키우다 = tập cho cơ to ra)', t: 'fitness', ic: 'i:muscle' },
  yusanso: { ko: '유산소 운동', rom: 'yusanso undong', vi: 'Bài tập aerobic: chạy, đạp xe, bơi…', t: 'fitness', ic: 'i:cardio' },
  yeongyangso: { ko: '영양소', rom: 'yeongyangso', vi: 'Chất dinh dưỡng', t: 'fitness', ic: 'i:nutrients' },
  ggujunhi: { ko: '꾸준히', rom: 'kkujunhi', vi: 'Đều đặn, bền bỉ', t: 'fitness', ic: 'i:steadysteps' },
  seuteureching: { ko: '스트레칭', rom: 'seuteureching', vi: 'Giãn cơ, khởi động (스트레칭을 하다)', t: 'fitness', ic: 'i:stretch' },
  s_chejung: { ko: '제 회원 한 분은 식단을 바꾸고 석 달 만에 체중이 5킬로그램 줄었어요.', rom: 'je hoewon han buneun sikdaneul bakkugo seok dal mane chejungi okillogeuraem jureosseoyo.', vi: 'Một học viên của tôi đổi thực đơn ăn uống, chỉ ba tháng đã giảm 5 kg.', t: 'fitness' },
  s_daeda: { ko: '스트레스를 받으면 밤마다 야식을 먹어 대요.', rom: 'seuteureseureul badeumyeon bammada yasigeul meogeo daeyo.', vi: 'Hễ bị căng thẳng là đêm nào tôi cũng ăn đồ ăn khuya liên tục.', t: 'fitness' },
  s_daeda2: { ko: '친구는 다이어트를 한다면서 하루 종일 과자를 먹어 대요.', rom: 'chinguneun daieoteureul handamyeonseo haru jongil gwajareul meogeo daeyo.', vi: 'Bạn tôi bảo đang ăn kiêng mà cả ngày cứ ăn bánh kẹo liên tục.', t: 'fitness' },
  s_georani: { ko: '무조건 굶을 게 아니라 식단을 골고루 짜야 해요.', rom: 'mujogeon gulmeul ge anira sikdaneul golgoru jjaya haeyo.', vi: 'Đừng cứ thế nhịn đói mà phải lên thực đơn ăn uống cân đối.', t: 'fitness' },
  s_georani2: { ko: '아니요, 처음부터 무리할 게 아니라 조금씩 꾸준히 할게요.', rom: 'aniyo, cheoeumbuteo murihal ge anira jogeumssik kkujunhi halgeyo.', vi: 'Không, tôi sẽ không tập quá sức ngay từ đầu mà tập từng chút một cách đều đặn.', t: 'fitness' },
  s_seuteureching: { ko: '운동 전후에 스트레칭을 하면 다칠 위험이 줄어요.', rom: 'undong jeonhue seuteurechingeul hamyeon dachil wiheomi jureoyo.', vi: 'Giãn cơ trước và sau khi tập thì giảm nguy cơ chấn thương.', t: 'fitness' },

  // ── Sức khỏe tinh thần ──
  seuteureseu: { ko: '스트레스를 풀다', rom: 'seuteureseureul pulda', vi: 'Giải tỏa căng thẳng (스트레스를 받다 = bị căng thẳng)', t: 'mindcare', ic: 'i:stressrelief' },
  bulan: { ko: '불안하다', rom: 'buranhada', vi: 'Bất an, lo âu', t: 'mindcare', ic: 'i:anxious' },
  bulmyeon: { ko: '불면증', rom: 'bulmyeonjeung', vi: 'Chứng mất ngủ', t: 'mindcare', ic: 'i:insomnia' },
  sungmyeon: { ko: '숙면', rom: 'sungmyeon', vi: 'Giấc ngủ sâu, ngủ ngon (숙면을 취하다)', t: 'mindcare', ic: 'i:deepsleep' },
  uul: { ko: '우울하다', rom: 'uulhada', vi: 'Buồn bã, u uất (우울증 = bệnh trầm cảm)', t: 'mindcare', ic: 'i:raincloud' },
  geunjeong: { ko: '긍정적', rom: 'geungjeongjeok', vi: 'Tích cực, lạc quan (긍정적으로 생각하다)', t: 'mindcare', ic: 'i:sunnysmile' },
  myeongsang: { ko: '명상', rom: 'myeongsang', vi: 'Thiền, tĩnh tâm (명상을 하다)', t: 'mindcare', ic: 'i:meditate' },
  sangdam: { ko: '상담', rom: 'sangdam', vi: 'Tư vấn (상담을 받다 = được tư vấn)', t: 'mindcare', ic: 'i:counseltalk' },
  geukbok: { ko: '극복하다', rom: 'geukbokada', vi: 'Vượt qua (khó khăn, nỗi sợ)', t: 'mindcare', ic: 'i:overcome' },
  s_seuteureseu: { ko: '스트레스를 받을 때는 좋아하는 일을 하면서 푸는 게 좋아요.', rom: 'seuteureseureul badeul ttaeneun joahaneun ireul hamyeonseo puneun ge joayo.', vi: 'Khi bị căng thẳng, nên giải tỏa bằng cách làm việc mình thích.', t: 'mindcare' },
  s_ilssu: { ko: '네, 걱정이 많아서 새벽까지 잠을 못 자기 일쑤예요.', rom: 'ne, geokjeongi manaseo saebyeokkkaji jameul mot jagi ilssuyeyo.', vi: 'Vâng, lo nghĩ nhiều nên tôi thường mất ngủ đến tận sáng sớm.', t: 'mindcare' },
  s_ilssu2: { ko: '잠을 못 자면 다음 날 짜증을 내기 일쑤예요.', rom: 'jameul mot jamyeon daeum nal jjajeungeul naegi ilssuyeyo.', vi: 'Mất ngủ thì hôm sau hay cáu gắt.', t: 'mindcare' },
  s_nameoji: { ko: '발표 때 너무 긴장한 나머지 준비한 말을 다 잊어버렸어요.', rom: 'balpyo ttae neomu ginjanghan nameoji junbihan mareul da ijeobeoryeosseoyo.', vi: 'Lúc thuyết trình tôi căng thẳng quá đến nỗi quên hết những gì đã chuẩn bị.', t: 'mindcare' },
  s_nameoji2: { ko: '면접 때 너무 떨린 나머지 제 이름도 틀리게 말했어요.', rom: 'myeonjeop ttae neomu tteollin nameoji je ireumdo teulige malhaesseoyo.', vi: 'Lúc phỏng vấn tôi run quá đến nỗi nói sai cả tên mình.', t: 'mindcare' },
  s_sangdam: { ko: '어려움은 혼자보다 함께 이야기할 때 더 쉽게 극복할 수 있어요.', rom: 'eoryeoumeun honjaboda hamkke iyagihal ttae deo swipge geukbokal su isseoyo.', vi: 'Khó khăn thì khi cùng chia sẻ sẽ dễ vượt qua hơn là một mình.', t: 'mindcare' },

  // ── Nắng nóng mùa hè ──
  pogyeom: { ko: '폭염', rom: 'pogyeom', vi: 'Nắng nóng gay gắt (폭염 경보 = cảnh báo nắng nóng)', t: 'heatwave', ic: 'i:heatsun' },
  yeoldaeya: { ko: '열대야', rom: 'yeoldaeya', vi: 'Đêm nhiệt đới: đêm vẫn nóng trên 25 độ', t: 'heatwave', ic: 'i:hotnight' },
  naengbangbyeong: { ko: '냉방병', rom: 'naengbangbyeong', vi: 'Bệnh do máy lạnh: mệt, cảm vì ngồi phòng lạnh lâu', t: 'heatwave', ic: 'i:acsick' },
  deowi: { ko: '더위를 먹다', rom: 'deowireul meokda', vi: 'Bị say nắng, mệt lả vì nóng', t: 'heatwave', ic: 'i:heatdizzy' },
  talsu: { ko: '탈수', rom: 'talsu', vi: 'Mất nước (탈수 증상 = triệu chứng mất nước)', t: 'heatwave', ic: 'i:dehydrate' },
  subun: { ko: '수분', rom: 'subun', vi: 'Nước trong cơ thể (수분을 보충하다 = bổ sung nước)', t: 'heatwave', ic: 'i:waterdrop' },
  oechul: { ko: '외출을 자제하다', rom: 'oechureul jajehada', vi: 'Hạn chế ra ngoài', t: 'heatwave', ic: 'i:stayindoor' },
  jaoeseon: { ko: '자외선', rom: 'jaoeseon', vi: 'Tia cực tím (자외선 차단제 = kem chống nắng)', t: 'heatwave', ic: 'i:uvrays' },
  sikjungdok: { ko: '식중독', rom: 'sikjungdok', vi: 'Ngộ độc thực phẩm', t: 'heatwave', ic: 'i:foodpoison' },
  s_pogyeom: { ko: '대구는 여름마다 폭염이 심해서 ‘대프리카’라고 불려요.', rom: 'daeguneun yeoreummada pogyeomi simhaeseo daepeurikarago bullyeoyo.', vi: 'Daegu mùa hè nào cũng nắng nóng gay gắt nên được gọi là “Daefrica” (Daegu + châu Phi).', t: 'heatwave' },
  s_subakke: { ko: '열대야가 계속되니까 밤새 에어컨을 켤 수밖에 없어요.', rom: 'yeoldaeyaga gyesokdoenikka bamsae eeokeoneul kyeol subakke eopseoyo.', vi: 'Đêm nhiệt đới kéo dài nên đành phải bật điều hòa suốt đêm.', t: 'heatwave' },
  s_subakke2: { ko: '네, 폭염 경보가 내려서 취소할 수밖에 없었대요.', rom: 'ne, pogyeom gyeongboga naeryeoseo chwisohal subakke eopseotdaeyo.', vi: 'Vâng, nghe nói vì có cảnh báo nắng nóng nên đành phải hủy.', t: 'heatwave' },
  s_uryeo: { ko: '한낮에 밖에서 오래 일하면 열사병에 걸릴 우려가 있어요.', rom: 'hannaje bakkeseo orae ilhamyeon yeolsabyeonge geollil uryeoga isseoyo.', vi: 'Làm việc ngoài trời lâu vào giữa trưa thì có nguy cơ bị sốc nhiệt.', t: 'heatwave' },
  s_uryeo2: { ko: '더운 차 안에 오래 두면 식중독에 걸릴 우려가 있어요.', rom: 'deoun cha ane orae dumyeon sikjungdoge geollil uryeoga isseoyo.', vi: 'Để lâu trong xe nóng thì có nguy cơ bị ngộ độc thực phẩm.', t: 'heatwave' },
  s_subun: { ko: '목이 마르지 않아도 물을 자주 마셔서 수분을 보충하세요.', rom: 'mogi mareuji anado mureul jaju masyeoseo subuneul bochunghaseyo.', vi: 'Dù không khát cũng hãy uống nước thường xuyên để bổ sung nước.', t: 'heatwave' },

  // ── Khám phá Daegu (biển hiệu, đồ vật) ──
  dg_daegu: { ko: '대구', rom: 'daegu', vi: 'Daegu: thành phố lớn ở đông nam Hàn Quốc, nổi tiếng nóng nhất nước vào mùa hè', t: 'daegucity' },
  dg_yangnyeongsi: { ko: '약령시', rom: 'yangnyeongsi', vi: 'Chợ thuốc Bắc Yangnyeongsi: chợ dược liệu hơn 350 năm tuổi của Daegu', t: 'daegucity' },
  dg_yakjae: { ko: '약재', rom: 'yakjae', vi: 'Dược liệu: rễ, lá, vỏ cây phơi khô để làm thuốc Đông y', t: 'daegucity' },
  dg_geomjinsenteo: { ko: '건강검진센터', rom: 'geongang geomjin senteo', vi: 'Trung tâm khám sức khỏe tổng quát', t: 'daegucity' },
  dg_sangdamsenteo: { ko: '심리 상담 센터', rom: 'simni sangdam senteo', vi: 'Trung tâm tư vấn tâm lý', t: 'daegucity' },
  dg_swimteo: { ko: '무더위 쉼터', rom: 'mudeowi swimteo', vi: 'Điểm tránh nóng: nơi công cộng có điều hòa, ai cũng vào nghỉ được khi trời nắng nóng', t: 'daegucity' },
  dg_geuneulmak: { ko: '그늘막', rom: 'geuneulmak', vi: 'Ô che nắng lớn dựng ở chỗ chờ qua đường', t: 'daegucity' },
  dg_undonggigu: { ko: '야외 운동기구', rom: 'yaoe undonggigu', vi: 'Dụng cụ tập thể dục ngoài trời trong công viên, ai cũng dùng miễn phí', t: 'daegucity' },
  dg_daejong: { ko: '달구벌대종', rom: 'dalgubeol daejong', vi: 'Chuông lớn Dalgubeol: chuông đồng của Daegu, đánh vào đêm giao thừa (Dalgubeol là tên cổ của Daegu)', t: 'daegucity' },
  dg_napjakmandu: { ko: '납작만두', rom: 'napjangmandu', vi: 'Bánh bao dẹt: món ăn vặt nổi tiếng của Daegu, vỏ mỏng, nhân ít, áp chảo giòn', t: 'daegucity' },
  dg_sincheon: { ko: '신천', rom: 'sincheon', vi: 'Suối Sincheon: con suối chảy qua giữa thành phố Daegu, hai bên có đường đi bộ', t: 'daegucity' },
  dg_jinggeomdari: { ko: '징검다리', rom: 'jinggeomdari', vi: 'Cầu đá: những tảng đá đặt cách nhau để bước qua suối', t: 'daegucity' },
  dg_waegari: { ko: '왜가리', rom: 'waegari', vi: 'Cò xám (diệc xám): chim lớn chân dài, hay lội ven suối Sincheon rình bắt cá', t: 'daegucity' }
});

Object.assign(TOPICS, {
  checkup: {
    npc: 'drseo',
    steps: [
      { s: 'npc', ko: '어서 오세요. 여기는 건강검진센터예요. 저는 가정의학과 의사 서민아예요.', rom: 'eoseo oseyo. yeogineun geongang geomjin senteoyeyo. jeoneun gajeonguihakgwa uisa seominayeyo.', vi: 'Chào mừng bạn. Đây là trung tâm khám sức khỏe tổng quát. Tôi là bác sĩ y học gia đình Seo Mina.' },
      { learn: ['geomjin', 'hyeorap'] },
      { q: 'lp', w: 'geomjin' },
      { q: 'rp', w: 'hyeorap' },
      { s: 'npc', w: 's_geomjin' },
      { r: [['저는 아직 한 번도 건강 검진을 받아 본 적이 없어요.', 'jeoneun ajik han beondo geongang geomjineul bada bon jeogi eopseoyo.', 'Tôi vẫn chưa từng khám sức khỏe tổng quát lần nào.'], ['건강 검진은 너무 맛있어요.', 'geongang geomjineun neomu masisseoyo.', 'Khám sức khỏe ngon quá.', 'Hãy nói thật là bạn chưa từng đi khám'], 'aniyo'], ok: [0], h: 'Nói bạn chưa từng khám sức khỏe tổng quát lần nào' },
      { s: 'npc', ko: '그럼 오늘 한번 받아 보세요. 먼저 혈압부터 잴게요. 팔을 이쪽으로 주세요.', rom: 'geureom oneul hanbeon bada boseyo. meonjeo hyeorapbuteo jaelgeyo. pareul ijjogeuro juseyo.', vi: 'Vậy hôm nay bạn thử khám một lần nhé. Trước tiên tôi đo huyết áp đã. Đưa tay sang bên này nào.' },
      { gram: 'g_bihae' },
      { s: 'npc', w: 's_bihae' },
      { s: 'npc', ko: '요즘 생활은 어때요? 짜게 먹거나 운동을 거의 안 하지는 않아요?', rom: 'yojeum saenghwareun eottaeyo? jjage meokgeona undongeul geoui an hajineun anayo?', vi: 'Dạo này sinh hoạt thế nào? Bạn có ăn mặn hay hầu như không tập thể dục không?' },
      { r: ['s_bihae2', ['한국에 온 뒤로 예전에 비하면서 운동을 훨씬 덜 해요.', 'hanguge on dwiro yejeone bihamyeonseo undongeul hwolssin deol haeyo.', '(sai)', 'Mẫu đúng: N에 비해(서)'], ['한국에 온 뒤로 예전에 비해 운동을 훨씬 덜 해서 혈압이 낮아졌어요.', 'hanguge on dwiro yejeone bihae undongeul hwolssin deol haeseo hyeorabi najajyeosseoyo.', 'Từ khi sang Hàn tôi tập ít hơn nhiều nên huyết áp thấp đi.', 'Không hợp: tập ít thì huyết áp không thấp đi']], ok: [0], h: 'Nói: từ khi sang Hàn, so với trước đây bạn tập thể dục ít hơn nhiều' },
      { learn: ['saenghwalseupgwan'] },
      { q: 'rp', w: 'saenghwalseupgwan' },
      { s: 'npc', ko: '생활 습관을 조금만 바꿔도 혈압은 충분히 내려갈 수 있어요.', rom: 'saenghwal seupgwaneul jogeumman bakkwodo hyeorabeun chungbunhi naeryeogal su isseoyo.', vi: 'Chỉ cần thay đổi thói quen sinh hoạt một chút thôi là huyết áp hoàn toàn có thể hạ xuống.' },
      { learn: ['geumsik', 'naesigyeong'] },
      { q: 'lp', w: 'geumsik' },
      { q: 'rp', w: 'naesigyeong' },
      { s: 'npc', ko: '다음 주에는 위 내시경 검사가 있어요. 전날 밤 9시부터는 아무것도 드시면 안 돼요.', rom: 'daeum jueneun wi naesigyeong geomsaga isseoyo. jeonnal bam ahopsibuteoneun amugeotdo deusimyeon an dwaeyo.', vi: 'Tuần sau có nội soi dạ dày. Từ 9 giờ tối hôm trước bạn không được ăn gì cả.' },
      { gram: 'g_eoya' },
      { s: 'npc', w: 's_eoya' },
      { s: 'npc', ko: '그럼 언제부터 금식해야 하는지 한번 말해 볼래요?', rom: 'geureom eonjebuteo geumsikaeya haneunji hanbeon malhae bollaeyo?', vi: 'Vậy bạn thử nói lại xem phải nhịn ăn từ khi nào?' },
      { r: ['s_eoya2', ['전날 밤 9시부터 금식하야 내시경을 받을 수 있지요?', 'jeonnal bam ahopsibuteo geumsikaya naesigyeongeul badeul su itjiyo?', '(sai)', '금식하다 → 금식해야'], ['전날 밤 9시부터 많이 먹어야 내시경을 받을 수 있지요?', 'jeonnal bam ahopsibuteo mani meogeoya naesigyeongeul badeul su itjiyo?', 'Phải ăn nhiều từ 9 giờ tối hôm trước thì mới nội soi được đúng không?', 'Ngược lại: phải nhịn ăn (금식해야)']], ok: [0], h: 'Hỏi lại: phải nhịn ăn từ 9 giờ tối hôm trước thì mới nội soi được, đúng không' },
      { learn: ['suchi', 'jeongsang'] },
      { q: 'lp', w: 'suchi' },
      { q: 'rp', w: 'jeongsang' },
      { s: 'npc', ko: '피검사 결과도 나왔어요. 혈당 수치는 정상이에요. 그런데 콜레스테롤 수치가 정상보다 조금 높네요.', rom: 'pigeomsa gyeolgwado nawasseoyo. hyeoldang suchineun jeongsangieyo. geureonde kolleseuterol suchiga jeongsangboda jogeum nomneyo.', vi: 'Kết quả xét nghiệm máu cũng có rồi. Chỉ số đường huyết bình thường. Nhưng chỉ số cholesterol cao hơn bình thường một chút.' },
      { learn: ['jaegeomsa', 'jogibalgyeon'] },
      { q: 'lp', w: 'jaegeomsa' },
      { q: 'rp', w: 'jogibalgyeon' },
      { s: 'npc', w: 's_jaegeomsa' },
      { s: 'npc', ko: '너무 걱정하지 마세요. 병은 조기 발견이 제일 중요해요. 그래서 검진을 받는 거예요.', rom: 'neomu geokjeonghaji maseyo. byeongeun jogi balgyeoni jeil jungyohaeyo. geuraeseo geomjineul banneun geoyeyo.', vi: 'Đừng lo lắng quá. Với bệnh tật, phát hiện sớm là quan trọng nhất. Vì thế mới cần đi khám.' },
      { q: 'build', w: 's_eoya', tiles: ['검사', '전날', '밤부터', '금식해야', '정확한', '결과가', '나와요.'], extra: ['금식하고'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[직장인 건강 검진 안내]\n· 대상: 만 20세 이상 직장인\n· 검사 항목: 혈압, 피검사, 위 내시경\n· 주의: 검사 전날 밤 9시부터 금식\n· 결과: 2주 뒤에 문자로 알려 드립니다.', ch: ['Kết quả được báo qua tin nhắn sau 2 tuần', 'Được ăn sáng trước khi khám', 'Chỉ người trên 40 tuổi được khám', 'Có kết quả ngay trong ngày'], a: 0, vi: '2주 뒤에 문자로 알려 드립니다 = sau 2 tuần sẽ báo bằng tin nhắn; 전날 밤 9시부터 금식 = nhịn ăn từ 9 giờ tối hôm trước', pv: '[Hướng dẫn khám sức khỏe cho người đi làm] Đối tượng: người đi làm từ đủ 20 tuổi. Hạng mục: huyết áp, xét nghiệm máu, nội soi dạ dày. Lưu ý: nhịn ăn từ 9 giờ tối hôm trước. Kết quả: sau 2 tuần sẽ báo bằng tin nhắn.' },
      { q: 'mc', ins: 'Nghe: vì sao huyết áp trở lại bình thường?', audio: '저는 회사 건강 검진에서 혈압이 높다는 결과를 받았어요. 그래서 짜게 먹던 습관을 바꾸고 매일 30분씩 걸었어요. 석 달 뒤에 재검사를 받았더니 혈압이 정상으로 돌아왔어요.', ch: ['Vì bỏ thói quen ăn mặn và đi bộ mỗi ngày', 'Vì uống thuốc huyết áp', 'Vì nghỉ việc ở công ty', 'Vì nhịn ăn suốt ba tháng'], a: 0, vi: '짜게 먹던 습관을 바꾸고 매일 30분씩 걸었어요 = bỏ thói quen ăn mặn và mỗi ngày đi bộ 30 phút', pv: 'Ở đợt khám sức khỏe của công ty, tôi nhận kết quả là huyết áp cao. Vì vậy tôi bỏ thói quen ăn mặn và mỗi ngày đi bộ 30 phút. Ba tháng sau đi xét nghiệm lại thì huyết áp đã trở lại bình thường.' },
      { q: 'type', w: 'hyeorap' },
      { q: 'dict', w: 'suchi' },
      { s: 'npc', ko: '오늘 검진 받느라 고생 많았어요. 결과지는 집으로 보내 드릴게요.', rom: 'oneul geomjin banneura gosaeng manasseoyo. gyeolgwajineun jibeuro bonae deurilgeyo.', vi: 'Hôm nay đi khám vất vả cho bạn rồi. Tôi sẽ gửi phiếu kết quả về nhà bạn.' },
      { r: [['감사합니다. 이제부터 생활 습관을 바꿔서 건강을 잘 챙길게요.', 'gamsahamnida. ijebuteo saenghwal seupgwaneul bakkwoseo geongangeul jal chaenggilgeyo.', 'Cảm ơn bác sĩ. Từ giờ tôi sẽ đổi thói quen sinh hoạt để giữ gìn sức khỏe.'], ['네, 이제부터 매일 더 짜게 먹을게요.', 'ne, ijebuteo maeil deo jjage meogeulgeyo.', 'Vâng, từ giờ ngày nào tôi cũng sẽ ăn mặn hơn.', 'Hãy cảm ơn và hứa đổi thói quen sinh hoạt'], 'aniyo'], ok: [0], h: 'Cảm ơn bác sĩ và hứa đổi thói quen sinh hoạt để giữ sức khỏe' }
    ]
  },
  fitness: {
    npc: 'trainerbae',
    steps: [
      { s: 'npc', ko: '안녕하세요! 저는 헬스 트레이너 배준서예요. 아침마다 이 공원에서 운동을 가르쳐요.', rom: 'annyeonghaseyo! jeoneun helseu teureineo baejunseoyeyo. achimmada i gongwoneseo undongeul gareuchyeoyo.', vi: 'Xin chào! Tôi là huấn luyện viên thể hình Bae Junseo. Sáng nào tôi cũng dạy tập ở công viên này.' },
      { learn: ['chejung', 'sikdan'] },
      { q: 'lp', w: 'chejung' },
      { q: 'rp', w: 'sikdan' },
      { s: 'npc', w: 's_chejung' },
      { r: [['저도 체중을 좀 줄이고 싶은데 어떻게 해야 해요?', 'jeodo chejungeul jom jurigo sipeunde eotteoke haeya haeyo?', 'Tôi cũng muốn giảm cân một chút, phải làm thế nào ạ?'], ['저는 체중이 하나도 없어요.', 'jeoneun chejungi hanado eopseoyo.', 'Tôi không có chút cân nặng nào.', 'Hãy hỏi cách giảm cân'], 'aniyo'], ok: [0], h: 'Nói bạn cũng muốn giảm cân và hỏi phải làm thế nào' },
      { learn: ['gwasik', 'yayasik'] },
      { q: 'lp', w: 'gwasik' },
      { q: 'rp', w: 'yayasik' },
      { s: 'npc', ko: '먼저 평소 식습관을 말해 보세요. 밤늦게 뭘 먹는 편이에요?', rom: 'meonjeo pyeongso siksseupgwaneul malhae boseyo. bamneutge mwol meongneun pyeonieyo?', vi: 'Trước hết hãy kể thói quen ăn uống thường ngày. Bạn có hay ăn gì đó vào đêm khuya không?' },
      { gram: 'g_daeda' },
      { r: ['s_daeda', ['스트레스를 받으면 밤마다 야식을 먹어 대해요.', 'seuteureseureul badeumyeon bammada yasigeul meogeo daehaeyo.', '(sai)', 'Mẫu: V-아/어 대다 → 먹어 대요'], ['스트레스를 받으면 밤마다 야식을 먹는대요.', 'seuteureseureul badeumyeon bammada yasigeul meongneundaeyo.', '(sai)', '먹는대요 = nghe nói (ai đó) ăn; ở đây phải là 먹어 대요']], ok: [0], h: 'Kể: hễ bị căng thẳng là đêm nào bạn cũng ăn đồ ăn khuya liên tục' },
      { s: 'npc', ko: '그렇게 밤늦게 과식하면 위에도 부담이 가고 잠도 잘 못 자요.', rom: 'geureoke bamneutge gwasikamyeon wiedo budami gago jamdo jal mot jayo.', vi: 'Ăn quá nhiều vào đêm khuya như thế thì dạ dày bị nặng nề, ngủ cũng không ngon.' },
      { s: 'npc', w: 's_daeda2' },
      { learn: ['geunyuk', 'yusanso'] },
      { q: 'lp', w: 'geunyuk' },
      { q: 'rp', w: 'yusanso' },
      { s: 'npc', ko: '살을 빼려면 유산소 운동과 근육 운동을 같이 해야 해요. 근육이 많으면 가만히 있어도 에너지를 더 많이 써요.', rom: 'sareul ppaeryeomyeon yusanso undonggwa geunyuk undongeul gachi haeya haeyo. geunyugi maneumyeon gamanhi isseodo eneojireul deo mani sseoyo.', vi: 'Muốn giảm cân thì phải tập cả aerobic lẫn tập cơ. Có nhiều cơ bắp thì ngồi yên cũng tiêu hao nhiều năng lượng hơn.' },
      { gram: 'g_georani' },
      { s: 'npc', w: 's_georani' },
      { learn: ['yeongyangso'] },
      { q: 'rp', w: 'yeongyangso' },
      { s: 'npc', ko: '단백질, 채소, 과일 같은 영양소를 골고루 먹어야 근육도 생겨요.', rom: 'danbaekjil, chaeso, gwail gateun yeongyangsoreul golgoru meogeoya geunyukdo saenggyeoyo.', vi: 'Phải ăn đủ các chất dinh dưỡng như đạm, rau, trái cây thì cơ bắp mới phát triển.' },
      { s: 'npc', ko: '그럼 내일부터 매일 두 시간씩 뛸 거예요?', rom: 'geureom naeilbuteo maeil du siganssik ttwil geoyeyo?', vi: 'Vậy từ mai bạn sẽ chạy hai tiếng mỗi ngày à?' },
      { r: ['s_georani2', ['아니요, 처음부터 무리하는 게 아니라 조금씩 꾸준히 할게요.', 'aniyo, cheoeumbuteo murihaneun ge anira jogeumssik kkujunhi halgeyo.', '(sai)', 'Khuyên hay quyết định → -(으)ㄹ 게 아니라: 무리할 게 아니라'], ['네, 처음부터 무리할 게 아니라 매일 두 시간씩 뛸게요.', 'ne, cheoeumbuteo murihal ge anira maeil du siganssik ttwilgeyo.', 'Vâng, không tập quá sức từ đầu mà tôi sẽ chạy hai tiếng mỗi ngày.', 'Mâu thuẫn: chạy hai tiếng mỗi ngày chính là quá sức']], ok: [0], h: 'Nói: bạn sẽ không tập quá sức ngay từ đầu mà tập từng chút một cách đều đặn' },
      { learn: ['ggujunhi', 'seuteureching'] },
      { q: 'lp', w: 'ggujunhi' },
      { q: 'rp', w: 'seuteureching' },
      { s: 'npc', w: 's_seuteureching' },
      { s: 'npc', ko: '운동은 한 번에 많이 하는 것보다 꾸준히 하는 게 훨씬 중요해요.', rom: 'undongeun han beone mani haneun geotboda kkujunhi haneun ge hwolssin jungyohaeyo.', vi: 'Tập thể dục thì tập đều đặn quan trọng hơn nhiều so với tập thật nhiều một lần.' },
      { q: 'build', w: 's_georani', tiles: ['무조건', '굶을', '게', '아니라', '식단을', '골고루', '짜야', '해요.'], extra: ['굶는'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[야외 운동기구 이용 안내]\n· 운동 전에 가볍게 스트레칭을 하세요.\n· 한 기구를 20분 넘게 쓰지 마세요.\n· 어린이는 보호자와 함께 이용하세요.\n· 고장 난 기구는 구청에 신고해 주세요.', ch: ['Không nên dùng một dụng cụ quá 20 phút', 'Trẻ em được tự tập một mình', 'Dụng cụ hỏng thì tự sửa', 'Không cần khởi động trước khi tập'], a: 0, vi: '한 기구를 20분 넘게 쓰지 마세요 = đừng dùng một dụng cụ quá 20 phút; 보호자와 함께 = cùng người giám hộ; 구청에 신고 = báo cho ủy ban quận', pv: '[Hướng dẫn dùng dụng cụ tập ngoài trời] Trước khi tập hãy giãn cơ nhẹ. Đừng dùng một dụng cụ quá 20 phút. Trẻ em hãy tập cùng người giám hộ. Dụng cụ bị hỏng xin báo cho ủy ban quận.' },
      { q: 'mc', ins: 'Nghe: bây giờ người nói làm gì?', audio: '저는 작년 여름에 저녁을 굶으면서 살을 뺐어요. 그런데 금방 다시 살이 찌고 몸도 약해졌어요. 그래서 요즘은 세 끼를 골고루 먹고 일주일에 세 번 근육 운동을 해요.', ch: ['Ăn đủ ba bữa và tập cơ ba lần một tuần', 'Bỏ bữa tối để giảm cân', 'Chạy bộ hai tiếng mỗi ngày', 'Chỉ uống nước trái cây'], a: 0, vi: '세 끼를 골고루 먹고 일주일에 세 번 근육 운동을 해요 = ăn đủ ba bữa và tập cơ ba lần một tuần', pv: 'Mùa hè năm ngoái tôi giảm cân bằng cách nhịn bữa tối. Nhưng chẳng bao lâu tôi lại tăng cân và cơ thể cũng yếu đi. Vì vậy dạo này tôi ăn đủ ba bữa và mỗi tuần tập cơ ba lần.' },
      { q: 'type', w: 'geunyuk' },
      { q: 'dict', w: 'chejung' },
      { s: 'npc', ko: '오늘 처음인데 정말 잘했어요. 내일 아침 7시에 여기서 또 만나요!', rom: 'oneul cheoeuminde jeongmal jalhaesseoyo. naeil achim ilgopsie yeogiseo tto mannayo!', vi: 'Hôm nay là lần đầu mà bạn làm tốt lắm. Hẹn gặp lại ở đây lúc 7 giờ sáng mai nhé!' },
      { r: [['네, 내일도 늦지 않게 나올게요. 감사합니다!', 'ne, naeildo neutji anke naolgeyo. gamsahamnida!', 'Vâng, mai tôi cũng sẽ ra đúng giờ. Cảm ơn anh!'], ['내일은 야식을 먹어야 해서 못 와요.', 'naeireun yasigeul meogeoya haeseo mot wayo.', 'Mai tôi phải ăn đồ ăn khuya nên không đến được.', 'Hãy hứa mai sẽ đến tập đúng giờ'], 'aniyo'], ok: [0], h: 'Hứa mai sẽ đến tập đúng giờ và cảm ơn anh ấy' }
    ]
  },
  mindcare: {
    npc: 'counselmin',
    steps: [
      { s: 'npc', ko: '어서 오세요. 저는 심리 상담사 민서연이에요. 여기서는 편하게 이야기하셔도 돼요.', rom: 'eoseo oseyo. jeoneun simni sangdamsa minseoyeonieyo. yeogiseoneun pyeonhage iyagihasyeodo dwaeyo.', vi: 'Mời bạn vào. Tôi là chuyên viên tư vấn tâm lý Min Seoyeon. Ở đây bạn cứ thoải mái trò chuyện nhé.' },
      { learn: ['seuteureseu', 'bulan'] },
      { q: 'lp', w: 'seuteureseu' },
      { q: 'rp', w: 'bulan' },
      { s: 'npc', ko: '요즘 한국 생활은 어때요? 스트레스를 많이 받지는 않아요?', rom: 'yojeum hanguk saenghwareun eottaeyo? seuteureseureul mani batjineun anayo?', vi: 'Dạo này cuộc sống ở Hàn thế nào? Bạn có bị căng thẳng nhiều không?' },
      { r: [['요즘 일이 많아서 스트레스를 많이 받고 마음이 불안해요.', 'yojeum iri manaseo seuteureseureul mani batgo maeumi buranhaeyo.', 'Dạo này nhiều việc nên tôi bị căng thẳng nhiều và trong lòng bất an.'], ['스트레스는 아주 맛있어요.', 'seuteureseuneun aju masisseoyo.', 'Căng thẳng ngon lắm.', 'Hãy kể thật là dạo này bạn căng thẳng'], 'aniyo'], ok: [0], h: 'Kể thật: dạo này nhiều việc nên bạn căng thẳng và bất an' },
      { s: 'npc', w: 's_seuteureseu' },
      { learn: ['bulmyeon', 'sungmyeon'] },
      { q: 'lp', w: 'bulmyeon' },
      { q: 'rp', w: 'sungmyeon' },
      { s: 'npc', ko: '마음이 불안하면 밤에 잠도 잘 못 자지요?', rom: 'maeumi buranhamyeon bame jamdo jal mot jajiyo?', vi: 'Lòng bất an thì ban đêm cũng khó ngủ phải không?' },
      { gram: 'g_ilssu' },
      { r: ['s_ilssu', ['네, 걱정이 많아서 새벽까지 잠을 못 자는 일쑤예요.', 'ne, geokjeongi manaseo saebyeokkkaji jameul mot janeun ilssuyeyo.', '(sai)', 'Mẫu: V-기 일쑤예요 → 못 자기 일쑤예요'], ['네, 걱정이 많아서 매일 푹 자기 일쑤예요.', 'ne, geokjeongi manaseo maeil puk jagi ilssuyeyo.', 'Vâng, lo nghĩ nhiều nên tôi thường ngủ rất ngon.', '-기 일쑤 nói việc không tốt hay lặp lại; ngủ ngon thì không hợp']], ok: [0], h: 'Nói: lo nghĩ nhiều nên bạn thường mất ngủ đến tận sáng sớm' },
      { s: 'npc', ko: '불면증이 오래가면 몸도 마음도 지쳐요. 숙면을 취하려면 자기 전에 휴대폰을 보지 마세요.', rom: 'bulmyeonjeungi oraegamyeon momdo maeumdo jichyeoyo. sungmyeoneul chwiharyeomyeon jagi jeone hyudaeponeul boji maseyo.', vi: 'Mất ngủ kéo dài thì cả thân lẫn tâm đều kiệt sức. Muốn ngủ sâu thì trước khi ngủ đừng xem điện thoại.' },
      { s: 'npc', w: 's_ilssu2' },
      { learn: ['uul', 'geunjeong'] },
      { q: 'lp', w: 'uul' },
      { q: 'rp', w: 'geunjeong' },
      { s: 'npc', ko: '우울한 기분이 들 때는 그날 있었던 긍정적인 일을 세 가지씩 적어 보세요.', rom: 'uulhan gibuni deul ttaeneun geunal isseotdeon geungjeongjeogin ireul se gajissik jeogeo boseyo.', vi: 'Khi thấy buồn, hãy thử viết ra ba điều tích cực đã xảy ra trong ngày.' },
      { gram: 'g_nameoji' },
      { s: 'npc', w: 's_nameoji' },
      { s: 'npc', ko: '저도 대학생 때 그랬어요. 혹시 너무 긴장해서 실수한 적이 있어요?', rom: 'jeodo daehaksaeng ttae geuraesseoyo. hoksi neomu ginjanghaeseo silsuhan jeogi isseoyo?', vi: 'Hồi sinh viên tôi cũng thế. Bạn đã bao giờ căng thẳng quá mà mắc lỗi chưa?' },
      { r: ['s_nameoji2', ['면접 때 너무 떨리는 나머지 제 이름도 틀리게 말했어요.', 'myeonjeop ttae neomu tteollineun nameoji je ireumdo teulige malhaesseoyo.', '(sai)', 'Việc đã xảy ra → -(으)ㄴ 나머지: 떨린 나머지'], ['면접 때 너무 떨린 나머지 제 이름을 자신 있게 말했어요.', 'myeonjeop ttae neomu tteollin nameoji je ireumeul jasin itge malhaesseoyo.', 'Lúc phỏng vấn tôi run quá đến nỗi nói tên mình rất tự tin.', '-(으)ㄴ 나머지 dẫn tới hậu quả không tốt; run quá thì không nói tự tin được']], ok: [0], h: 'Kể: lúc phỏng vấn bạn run quá đến nỗi nói sai cả tên mình' },
      { learn: ['myeongsang', 'sangdam', 'geukbok'] },
      { q: 'lp', w: 'myeongsang' },
      { q: 'rp', w: 'sangdam' },
      { q: 'rp', w: 'geukbok' },
      { s: 'npc', ko: '마음이 힘들 때는 하루 10분씩 명상을 해 보세요. 그리고 혼자 고민하지 말고 상담을 받으세요.', rom: 'maeumi himdeul ttaeneun haru sipbunssik myeongsangeul hae boseyo. geurigo honja gominhaji malgo sangdameul badeuseyo.', vi: 'Khi lòng mệt mỏi, hãy thử thiền mỗi ngày 10 phút. Và đừng lo nghĩ một mình, hãy đi tư vấn.' },
      { s: 'npc', w: 's_sangdam' },
      { q: 'build', w: 's_nameoji', tiles: ['발표', '때', '너무', '긴장한', '나머지', '준비한', '말을', '다', '잊어버렸어요.'], extra: ['긴장하는'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[마음 건강 무료 상담 안내]\n· 대상: 대구에 사는 시민 누구나 (외국인 포함)\n· 시간: 평일 오전 10시 ~ 오후 7시\n· 방법: 전화 또는 방문 (예약 필수)\n· 상담 내용은 비밀이 보장됩니다.', ch: ['Người nước ngoài sống ở Daegu cũng được tư vấn', 'Mở cửa cả cuối tuần', 'Không cần đặt lịch trước', 'Nội dung tư vấn sẽ được công khai'], a: 0, vi: '외국인 포함 = kể cả người nước ngoài; 평일 = ngày thường; 예약 필수 = bắt buộc đặt lịch; 비밀이 보장됩니다 = được giữ bí mật', pv: '[Hướng dẫn tư vấn sức khỏe tinh thần miễn phí] Đối tượng: mọi người dân sống ở Daegu (kể cả người nước ngoài). Thời gian: ngày thường, 10 giờ sáng đến 7 giờ tối. Cách thức: gọi điện hoặc đến trực tiếp (bắt buộc đặt lịch). Nội dung tư vấn được giữ bí mật.' },
      { q: 'mc', ins: 'Nghe: người nói làm gì để ngủ ngon hơn?', audio: '저는 회사 일 때문에 스트레스를 많이 받은 나머지 불면증이 생겼어요. 그래서 자기 전에 휴대폰을 끄고 10분씩 명상을 하기 시작했어요. 요즘은 전보다 훨씬 푹 자요.', ch: ['Tắt điện thoại và thiền 10 phút trước khi ngủ', 'Uống thuốc ngủ mỗi tối', 'Xin nghỉ việc ở công ty', 'Xem phim đến khuya'], a: 0, vi: '자기 전에 휴대폰을 끄고 10분씩 명상을 하기 시작했어요 = trước khi ngủ bắt đầu tắt điện thoại và thiền 10 phút', pv: 'Tôi căng thẳng quá vì việc ở công ty đến nỗi bị mất ngủ. Vì vậy trước khi ngủ tôi bắt đầu tắt điện thoại và thiền 10 phút. Dạo này tôi ngủ ngon hơn trước nhiều.' },
      { q: 'type', w: 'sangdam' },
      { q: 'dict', w: 'myeongsang' },
      { s: 'npc', ko: '오늘 이야기해 줘서 고마워요. 힘들 때는 언제든지 다시 오세요.', rom: 'oneul iyagihae jwoseo gomawoyo. himdeul ttaeneun eonjedeunji dasi oseyo.', vi: 'Cảm ơn bạn hôm nay đã chia sẻ. Lúc nào thấy mệt mỏi cứ quay lại nhé.' },
      { r: [['감사합니다. 이야기하고 나니까 마음이 한결 가벼워졌어요.', 'gamsahamnida. iyagihago nanikka maeumi hangyeol gabyeowojyeosseoyo.', 'Cảm ơn chị. Nói ra rồi lòng tôi nhẹ nhõm hơn hẳn.'], ['아니요, 다시는 안 올 거예요.', 'aniyo, dasineun an ol geoyeyo.', 'Không, tôi sẽ không bao giờ quay lại.', 'Hãy cảm ơn chị ấy'], 'aniyo'], ok: [0], h: 'Cảm ơn chị ấy và nói lòng bạn đã nhẹ nhõm hơn' }
    ]
  },
  heatwave: {
    npc: 'shelterkang',
    steps: [
      { s: 'npc', ko: '아이고, 더운데 어서 들어와요. 여기는 주민센터 무더위 쉼터예요. 나는 주민센터 직원 강동수예요.', rom: 'aigo, deounde eoseo deureowayo. yeogineun jumin senteo mudeowi swimteoyeyo. naneun jumin senteo jigwon gangdongsuyeyo.', vi: 'Ôi, trời nóng thế này, mau vào đi cháu. Đây là điểm tránh nóng của trung tâm phường. Chú là Kang Dongsu, nhân viên trung tâm phường.' },
      { learn: ['pogyeom', 'yeoldaeya'] },
      { q: 'lp', w: 'pogyeom' },
      { q: 'rp', w: 'yeoldaeya' },
      { s: 'npc', w: 's_pogyeom' },
      { r: [['정말 덥네요. 어젯밤에도 열대야 때문에 잠을 못 잤어요.', 'jeongmal deomneyo. eojetbamedo yeoldaeya ttaemune jameul mot jasseoyo.', 'Nóng thật đấy ạ. Đêm qua cháu cũng không ngủ được vì đêm nhiệt đới.'], ['정말 시원하네요. 겨울 같아요.', 'jeongmal siwonhaneyo. gyeoul gatayo.', 'Mát thật đấy. Giống mùa đông.', 'Hãy nói trời nóng và đêm qua bạn mất ngủ vì nóng'], 'aniyo'], ok: [0], h: 'Nói trời nóng thật, đêm qua bạn mất ngủ vì đêm nhiệt đới' },
      { gram: 'g_subakke' },
      { s: 'npc', w: 's_subakke' },
      { learn: ['naengbangbyeong'] },
      { q: 'rp', w: 'naengbangbyeong' },
      { s: 'npc', ko: '그런데 에어컨을 너무 세게 틀면 냉방병에 걸리기 쉬워요. 실내 온도는 26도 정도가 좋아요.', rom: 'geureonde eeokeoneul neomu sege teulmyeon naengbangbyeonge geolligi swiwoyo. silnae ondoneun isibyukdo jeongdoga joayo.', vi: 'Nhưng bật điều hòa quá lạnh thì dễ mắc bệnh máy lạnh. Nhiệt độ trong phòng khoảng 26 độ là vừa.' },
      { s: 'npc', ko: '참, 오늘 오후에 신천에서 하려던 야외 음악회 소식 들었어요?', rom: 'cham, oneul ohue sincheoneseo haryeodeon yaoe eumakhoe sosik deureosseoyo?', vi: 'À, cháu nghe tin về buổi hòa nhạc ngoài trời định tổ chức ở suối Sincheon chiều nay chưa?' },
      { r: ['s_subakke2', ['네, 폭염 경보가 내려서 취소할 수만 없었대요.', 'ne, pogyeom gyeongboga naeryeoseo chwisohal suman eopseotdaeyo.', '(sai)', 'Mẫu cố định: -(으)ㄹ 수밖에 없다'], ['네, 폭염 경보가 내려서 취소할 수밖에 있었대요.', 'ne, pogyeom gyeongboga naeryeoseo chwisohal subakke isseotdaeyo.', '(sai)', '수밖에 luôn đi với 없다']], ok: [0], h: 'Kể lại: nghe nói vì có cảnh báo nắng nóng nên đành phải hủy' },
      { learn: ['deowi', 'talsu'] },
      { q: 'lp', w: 'deowi' },
      { q: 'rp', w: 'talsu' },
      { s: 'npc', ko: '이런 날 모자도 안 쓰고 오래 걸으면 더위를 먹기 쉬워요. 어지럽고 머리가 아프면 탈수 증상일 수도 있어요.', rom: 'ireon nal mojado an sseugo orae georeumyeon deowireul meokgi swiwoyo. eojireopgo meoriga apeumyeon talsu jeungsangil sudo isseoyo.', vi: 'Ngày thế này mà không đội mũ, đi bộ lâu thì dễ bị say nắng. Nếu chóng mặt, đau đầu thì có thể là triệu chứng mất nước.' },
      { gram: 'g_uryeo' },
      { s: 'npc', w: 's_uryeo' },
      { learn: ['subun', 'oechul'] },
      { q: 'lp', w: 'subun' },
      { q: 'rp', w: 'oechul' },
      { s: 'npc', w: 's_subun' },
      { s: 'npc', ko: '특히 오후 2시부터 5시까지는 외출을 자제하는 게 좋아요.', rom: 'teuki ohu dusibuteo daseossikkajineun oechureul jajehaneun ge joayo.', vi: 'Đặc biệt từ 2 giờ đến 5 giờ chiều thì nên hạn chế ra ngoài.' },
      { learn: ['jaoeseon', 'sikjungdok'] },
      { q: 'lp', w: 'jaoeseon' },
      { q: 'rp', w: 'sikjungdok' },
      { s: 'npc', ko: '밖에 나갈 때는 자외선 차단제를 바르고 양산을 쓰세요. 그리고 여름에는 음식이 금방 상해요.', rom: 'bakke nagal ttaeneun jaoeseon chadanjereul bareugo yangsaneul sseuseyo. geurigo yeoreumeneun eumsigi geumbang sanghaeyo.', vi: 'Khi ra ngoài hãy bôi kem chống nắng và che ô. Và mùa hè đồ ăn rất nhanh bị hỏng.' },
      { s: 'npc', ko: '시장에서 산 김밥을 차 안에 두고 왔다고요? 그러면 어떻게 될까요?', rom: 'sijangeseo san gimbabeul cha ane dugo watdagoyo? geureomyeon eotteoke doelkkayo?', vi: 'Cháu bảo để cuộn kimbap mua ở chợ trong xe à? Vậy thì sẽ thế nào nhỉ?' },
      { r: ['s_uryeo2', ['더운 차 안에 오래 두면 식중독에 걸릴 우려가 없어요.', 'deoun cha ane orae dumyeon sikjungdoge geollil uryeoga eopseoyo.', 'Để lâu trong xe nóng thì không có nguy cơ ngộ độc.', 'Ngược nghĩa: đồ ăn để trong xe nóng rất dễ hỏng'], ['더운 차 안에 오래 두면 식중독에 걸리는 우려가 있어요.', 'deoun cha ane orae dumyeon sikjungdoge geollineun uryeoga isseoyo.', '(sai)', 'Mẫu: -(으)ㄹ 우려가 있다 → 걸릴 우려']], ok: [0], h: 'Nói: để lâu trong xe nóng thì có nguy cơ bị ngộ độc thực phẩm' },
      { q: 'build', w: 's_subakke', tiles: ['열대야가', '계속되니까', '밤새', '에어컨을', '켤', '수밖에', '없어요.'], extra: ['켜는'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[폭염 경보 행동 요령]\n· 낮 12시 ~ 오후 5시에는 야외 활동을 자제하세요.\n· 물을 자주 마시고, 술이나 커피는 줄이세요.\n· 어지러우면 바로 시원한 곳에서 쉬세요.\n· 가까운 무더위 쉼터는 주민센터에 물어보세요.', ch: ['Nên uống ít rượu và cà phê', 'Nên tập thể dục ngoài trời lúc giữa trưa', 'Thấy chóng mặt thì cố đi tiếp', 'Điểm tránh nóng chỉ dành cho người già'], a: 0, vi: '술이나 커피는 줄이세요 = hãy uống ít rượu và cà phê; 야외 활동을 자제하세요 = hạn chế hoạt động ngoài trời', pv: '[Cách ứng phó khi có cảnh báo nắng nóng] Từ 12 giờ trưa đến 5 giờ chiều hãy hạn chế hoạt động ngoài trời. Uống nước thường xuyên, giảm rượu và cà phê. Nếu chóng mặt hãy nghỉ ngay ở nơi mát. Điểm tránh nóng gần nhất xin hỏi trung tâm phường.' },
      { q: 'mc', ins: 'Nghe: bác sĩ dặn điều gì?', audio: '어제 아버지께서 한낮에 밭에서 일하시다가 어지러워서 쓰러지실 뻔했어요. 다행히 이웃이 바로 그늘로 모셔 가서 물을 드렸어요. 의사 선생님께서 폭염 때는 오후에 밖에서 일하지 말라고 하셨어요.', ch: ['Khi nắng nóng đừng làm việc ngoài trời buổi chiều', 'Phải ra đồng làm việc mỗi ngày', 'Uống cà phê cho tỉnh táo', 'Nhập viện ngay lập tức'], a: 0, vi: '폭염 때는 오후에 밖에서 일하지 말라고 하셨어요 = (bác sĩ) dặn khi nắng nóng thì đừng làm việc ngoài trời vào buổi chiều', pv: 'Hôm qua bố tôi làm việc ngoài đồng giữa trưa thì chóng mặt, suýt ngã quỵ. May là hàng xóm đưa ngay vào chỗ râm và cho uống nước. Bác sĩ dặn khi nắng nóng thì đừng làm việc ngoài trời vào buổi chiều.' },
      { q: 'type', w: 'talsu' },
      { q: 'dict', w: 'pogyeom' },
      { s: 'npc', ko: '여기서 좀 쉬다가 가요. 시원한 보리차도 한 잔 마시고요.', rom: 'yeogiseo jom swidaga gayo. siwonhan boricha do han jan masigoyo.', vi: 'Cháu nghỉ ở đây một lát rồi hẵng đi. Uống một cốc trà lúa mạch mát nữa nhé.' },
      { r: [['감사합니다. 물을 자주 마시고 한낮에는 외출을 자제할게요.', 'gamsahamnida. mureul jaju masigo hannajeneun oechureul jajehalgeyo.', 'Cháu cảm ơn chú. Cháu sẽ uống nước thường xuyên và hạn chế ra ngoài giữa trưa.'], ['네, 지금 바로 땡볕에서 달리기를 할게요.', 'ne, jigeum baro ttaengbyeocheseo dalligireul halgeyo.', 'Vâng, cháu sẽ chạy bộ ngay dưới nắng gắt.', 'Hãy cảm ơn và hứa giữ gìn sức khỏe khi trời nóng'], 'aniyo'], ok: [0], h: 'Cảm ơn chú và hứa uống nhiều nước, hạn chế ra ngoài giữa trưa' }
    ]
  }
});

Object.assign(GRAMMAR, {
  g_bihae: {
    r: 'daegu', title: 'N에 비해(서)', mean: 'so với N thì …',
    rows: [['혈압이 나이에 비해 조금 높은 편이에요', 'hyeorabi naie bihae jogeum nopeun pyeonieyo', 'So với tuổi thì huyết áp hơi cao'], ['예전에 비해 운동을 훨씬 덜 해요', 'yejeone bihae undongeul hwolssin deol haeyo', 'So với trước đây thì tập ít hơn nhiều'], ['작년에 비해서 물가가 많이 올랐어요', 'jangnyeone bihaeseo mulgaga mani ollasseoyo', 'So với năm ngoái thì vật giá tăng nhiều'], ['대구는 서울에 비해 여름이 더 더워요', 'daeguneun seoure bihae yeoreumi deo deowoyo', 'So với Seoul thì mùa hè ở Daegu nóng hơn'], ['가격에 비해 품질이 좋아요', 'gagyeoge bihae pumjiri joayo', 'So với giá thì chất lượng tốt']],
    text: 'Đem một thứ ra so với N để nói nó hơn hay kém. Gắn 에 비해(서) sau danh từ: 나이에 비해, 작년에 비해서. Vế sau thường có 더, 덜, 높다, 낮다, 많다, 적다 hoặc -(으)ㄴ 편이다. Nghĩa gần với 보다 nhưng trang trọng hơn, hay gặp trong tin tức và bài đọc. Dạng 에 비하면 cũng dùng được.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '이 식당은 양이 많아서 가격에 (  ) 싼 편이에요.', ch: ['비해', '대해', '위해', '따라'], a: 0, vi: 'So với lượng thì giá rẻ → 가격에 비해', pv: 'Quán này phần ăn nhiều nên (  ) giá thì thuộc loại rẻ.', chv: ['so với', 'về', 'vì (mục đích)', 'theo'] },
      { ins: '“So với năm ngoái, năm nay người đi khám tăng nhiều” nói thế nào?', ch: ['작년에 비해 올해는 검진을 받는 사람이 많이 늘었어요.', '작년을 비해 올해는 검진을 받는 사람이 많이 늘었어요.', '작년에 비하고 올해는 검진을 받는 사람이 많이 늘었어요.', '작년에 비해 올해는 검진을 받는 사람이 많이 줄었어요.'], a: 0, vi: 'N에 비해 (dùng 에, không dùng 을/를)', chv: ['So với năm ngoái, năm nay số người đi khám tăng nhiều.', 'sai: phải là 작년에', 'sai: phải là 비해', 'So với năm ngoái thì giảm nhiều (sai nghĩa)'] }
    ]
  },
  g_eoya: {
    r: 'daegu', title: '-아/어야', mean: 'phải … thì mới …',
    rows: [['검사 전날 밤부터 금식해야 정확한 결과가 나와요', 'geomsa jeonnal bambuteo geumsikaeya jeonghwakan gyeolgwaga nawayo', 'Phải nhịn ăn từ tối hôm trước thì kết quả mới chính xác'], ['병은 일찍 발견해야 쉽게 고칠 수 있어요', 'byeongeun iljjik balgyeonhaeya swipge gochil su isseoyo', 'Bệnh phải phát hiện sớm thì mới dễ chữa'], ['꾸준히 운동해야 효과가 있어요', 'kkujunhi undonghaeya hyogwaga isseoyo', 'Phải tập đều đặn thì mới có hiệu quả'], ['표가 있어야 들어갈 수 있어요', 'pyoga isseoya deureogal su isseoyo', 'Phải có vé thì mới vào được'], ['잠을 푹 자야 피로가 풀려요', 'jameul puk jaya piroga pullyeoyo', 'Phải ngủ say thì mới hết mệt']],
    text: 'Vế trước là điều kiện bắt buộc, vế sau là kết quả chỉ có được khi điều kiện xảy ra. Gốc có ㅏ, ㅗ → -아야 (자다 → 자야); gốc khác → -어야 (먹다 → 먹어야); 하다 → 해야; 이다 → 이어야/여야. Khác -(으)면 (nếu) ở chỗ nhấn mạnh “phải có điều này mới được”. Vế sau hay có -(으)ㄹ 수 있다, -아/어요. Không dùng thì quá khứ trước -아/어야 trong câu điều kiện chung.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '물을 자주 (  ) 탈수를 막을 수 있어요.', ch: ['마셔야', '마시면서', '마셔서', '마시느라고'], a: 0, vi: 'Phải uống nước thường xuyên thì mới ngăn được mất nước → 마셔야', pv: '(  ) nước thường xuyên thì mới ngăn được mất nước.', chv: ['phải uống … thì mới', 'vừa uống', 'uống rồi (nên)', 'vì mải uống'] },
      { ins: '“Phải có thẻ ngoại kiều thì mới mở được tài khoản” nói thế nào?', ch: ['외국인 등록증이 있어야 통장을 만들 수 있어요.', '외국인 등록증이 있어서 통장을 만들 수 있어요.', '외국인 등록증이 있아야 통장을 만들 수 있어요.', '외국인 등록증이 없어야 통장을 만들 수 있어요.'], a: 0, vi: '있다 → 있어야', chv: ['Phải có thẻ ngoại kiều thì mới mở được tài khoản.', 'Vì có thẻ ngoại kiều nên mở được tài khoản (khác nghĩa)', 'sai: 있다 → 있어야', 'Phải không có thẻ mới mở được (sai nghĩa)'] }
    ]
  },
  g_daeda: {
    r: 'daegu', title: '-아/어 대다', mean: 'cứ … liên tục, … mãi (nói quá, thường chê)',
    rows: [['스트레스를 받으면 밤마다 야식을 먹어 대요', 'seuteureseureul badeumyeon bammada yasigeul meogeo daeyo', 'Hễ căng thẳng là đêm nào cũng ăn khuya liên tục'], ['친구는 하루 종일 과자를 먹어 대요', 'chinguneun haru jongil gwajareul meogeo daeyo', 'Bạn tôi cả ngày cứ ăn bánh kẹo liên tục'], ['옆집 개가 밤새 짖어 대서 못 잤어요', 'yeopjip gaega bamsae jijeo daeseo mot jasseoyo', 'Chó nhà bên sủa suốt đêm nên không ngủ được'], ['아이가 장난감을 사 달라고 울어 대요', 'aiga jangnangameul sa dallago ureo daeyo', 'Đứa bé cứ khóc đòi mua đồ chơi'], ['동생이 계속 질문을 해 대요', 'dongsaengi gyesok jilmuneul hae daeyo', 'Em tôi cứ hỏi liên tục']],
    text: 'Nói một hành động lặp đi lặp lại quá nhiều, mạnh, thường khiến người nói khó chịu hoặc chê. Gắn -아/어 대다 vào gốc động từ: 먹다 → 먹어 대다, 짖다 → 짖어 대다, 하다 → 해 대다. Hay đi với 계속, 하루 종일, 밤마다, 밤새. Đây là văn nói; không dùng cho việc tốt mà mình khen.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '위층 사람들이 밤늦게까지 쿵쿵 (  ) 시끄러워요.', ch: ['뛰어 대서', '뛰어 놓아서', '뛰어 두어서', '뛰고 나서'], a: 0, vi: 'Cứ nhảy thình thịch liên tục (khó chịu) → 뛰어 대서', pv: 'Người tầng trên cứ (  ) thình thịch đến khuya nên ồn ào.', chv: ['cứ chạy nhảy liên tục nên', 'chạy sẵn nên (sai)', 'chạy để đó nên (sai)', 'chạy xong rồi'] },
      { ins: '“Đứa bé cứ khóc mãi nên tôi không làm việc được” nói thế nào?', ch: ['아이가 계속 울어 대서 일을 못 했어요.', '아이가 계속 울어 대해서 일을 못 했어요.', '아이가 계속 우는 대서 일을 못 했어요.', '아이가 계속 울어 대서 일을 많이 했어요.'], a: 0, vi: '울다 → 울어 대다 → 울어 대서', chv: ['Đứa bé cứ khóc mãi nên tôi không làm việc được.', 'sai: phải là 울어 대서', 'sai: phải là 울어 대서', 'Bé khóc mãi nên tôi làm được nhiều việc (sai nghĩa)'] }
    ]
  },
  g_georani: {
    r: 'daegu', title: '-(으)ㄹ 게 아니라', mean: 'đừng … mà nên …, không phải … mà …',
    rows: [['무조건 굶을 게 아니라 식단을 골고루 짜야 해요', 'mujogeon gulmeul ge anira sikdaneul golgoru jjaya haeyo', 'Đừng cứ nhịn đói mà phải lên thực đơn cân đối'], ['처음부터 무리할 게 아니라 조금씩 꾸준히 할게요', 'cheoeumbuteo murihal ge anira jogeumssik kkujunhi halgeyo', 'Không tập quá sức từ đầu mà tập dần đều đặn'], ['혼자 고민할 게 아니라 친구에게 말해 봐요', 'honja gominhal ge anira chinguege malhae bwayo', 'Đừng lo một mình mà hãy kể với bạn'], ['기다릴 게 아니라 먼저 연락해 보세요', 'gidaril ge anira meonjeo yeollakae boseyo', 'Đừng chờ mà hãy liên lạc trước'], ['약만 먹을 게 아니라 운동도 하세요', 'yangman meogeul ge anira undongdo haseyo', 'Đừng chỉ uống thuốc mà hãy tập thể dục nữa']],
    text: 'Gạt đi cách làm thứ nhất và đưa ra cách làm tốt hơn. Gắn -(으)ㄹ 게 아니라 vào gốc động từ: 굶다 → 굶을 게 아니라, 무리하다 → 무리할 게 아니라 (게 = 것이). Vế sau thường là lời khuyên, đề nghị hay quyết định: -아/어야 해요, -(으)세요, -아/어 보세요, -(으)ㄹ게요. Khác N이/가 아니라 (không phải N mà là …) vốn chỉ đi với danh từ.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '더우면 참을 (  ) 시원한 곳에서 쉬세요.', ch: ['게 아니라', '뿐만 아니라', '수밖에 없어서', '나머지'], a: 0, vi: 'Đừng chịu đựng mà hãy nghỉ ở chỗ mát → 참을 게 아니라', pv: 'Nếu nóng thì (  ) chịu đựng mà hãy nghỉ ở chỗ mát.', chv: ['đừng … mà', 'không chỉ … mà còn', 'đành phải … nên', 'quá … đến nỗi'] },
      { ins: '“Đừng chỉ ngồi lo mà hãy đi khám thử” nói thế nào?', ch: ['걱정만 할 게 아니라 병원에 가 보세요.', '걱정만 하는 게 아니라 병원에 가 보세요.', '걱정만 할 게 아니고서 병원에 가 보세요.', '걱정만 할 게 아니라 병원에 가지 마세요.'], a: 0, vi: 'Lời khuyên → -(으)ㄹ 게 아니라: 할 게 아니라', chv: ['Đừng chỉ ngồi lo mà hãy đi khám thử.', 'Không phải chỉ đang lo mà … (sai sắc thái khuyên)', 'sai: phải là 할 게 아니라', 'Đừng chỉ lo mà đừng đi khám (sai nghĩa)'] }
    ]
  },
  g_ilssu: {
    r: 'daegu', title: '-기 일쑤이다', mean: 'thường xuyên (xảy ra việc không tốt), hay bị …',
    rows: [['걱정이 많아서 새벽까지 잠을 못 자기 일쑤예요', 'geokjeongi manaseo saebyeokkkaji jameul mot jagi ilssuyeyo', 'Lo nghĩ nhiều nên thường mất ngủ đến sáng'], ['잠을 못 자면 다음 날 짜증을 내기 일쑤예요', 'jameul mot jamyeon daeum nal jjajeungeul naegi ilssuyeyo', 'Mất ngủ thì hôm sau hay cáu gắt'], ['시험 기간에는 밤을 새우기 일쑤였어요', 'siheom giganeneun bameul saeugi ilssuyeosseoyo', 'Mùa thi thì thường thức trắng đêm'], ['아침에 바빠서 밥을 거르기 일쑤예요', 'achime bappaseo babeul georeugi ilssuyeyo', 'Buổi sáng bận nên hay bỏ bữa'], ['그 친구는 약속에 늦기 일쑤예요', 'geu chinguneun yaksoge neutgi ilssuyeyo', 'Bạn đó hay trễ hẹn']],
    text: 'Nói một việc không mong muốn xảy ra rất thường xuyên, như một thói quen xấu. Gắn -기 일쑤이다 vào gốc động từ: 자다 → 못 자기 일쑤예요, 늦다 → 늦기 일쑤예요. Quá khứ: -기 일쑤였어요. Chỉ dùng cho việc tiêu cực; với thói quen tốt hãy dùng -곤 하다 hay -는 편이다.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '저는 길을 잘 몰라서 버스를 잘못 (  ).', ch: ['타기 일쑤예요', '타기 나름이에요', '탈 게 아니라요', '타기 마련이 없어요'], a: 0, vi: 'Hay đi nhầm xe buýt (việc không tốt, thường xuyên) → 타기 일쑤예요', pv: 'Tôi không rành đường nên (  ) nhầm xe buýt.', chv: ['hay đi (nhầm)', 'tùy vào việc đi', '(sai)', '(sai)'] },
      { ins: '“Hồi mới sang Hàn tôi hay nói nhầm kính ngữ” nói thế nào?', ch: ['한국에 처음 왔을 때는 존댓말을 틀리기 일쑤였어요.', '한국에 처음 왔을 때는 존댓말을 틀리는 일쑤였어요.', '한국에 처음 왔을 때는 존댓말을 틀리기 일쑤해요.', '한국에 처음 왔을 때는 존댓말을 잘하기 일쑤였어요.'], a: 0, vi: 'Quá khứ: -기 일쑤였어요', chv: ['Hồi mới sang Hàn tôi hay nói nhầm kính ngữ.', 'sai: phải là 틀리기', 'sai: phải là 일쑤였어요', 'Hồi mới sang tôi hay nói kính ngữ giỏi (không dùng -기 일쑤 cho việc tốt)'] }
    ]
  },
  g_nameoji: {
    r: 'daegu', title: '-(으)ㄴ 나머지', mean: 'quá … đến nỗi (dẫn đến hậu quả)',
    rows: [['너무 긴장한 나머지 준비한 말을 다 잊어버렸어요', 'neomu ginjanghan nameoji junbihan mareul da ijeobeoryeosseoyo', 'Căng thẳng quá đến nỗi quên hết lời đã chuẩn bị'], ['면접 때 너무 떨린 나머지 이름도 틀리게 말했어요', 'myeonjeop ttae neomu tteollin nameoji ireumdo teulige malhaesseoyo', 'Run quá đến nỗi nói sai cả tên'], ['일에 집중한 나머지 점심 먹는 것도 잊었어요', 'ire jipjunghan nameoji jeomsim meongneun geotdo ijeosseoyo', 'Tập trung vào việc quá đến nỗi quên cả ăn trưa'], ['너무 기쁜 나머지 눈물이 났어요', 'neomu gippeun nameoji nunmuri nasseoyo', 'Vui quá đến nỗi bật khóc'], ['스트레스를 많이 받은 나머지 병이 났어요', 'seuteureseureul mani badeun nameoji byeongi nasseoyo', 'Căng thẳng nhiều quá đến nỗi đổ bệnh']],
    text: 'Vế trước là một trạng thái, cảm xúc ở mức quá đà; vế sau là kết quả (thường không tốt hoặc ngoài ý muốn) do nó gây ra. Động từ: -(으)ㄴ 나머지 (긴장한 나머지, 받은 나머지); tính từ: -(으)ㄴ 나머지 (기쁜 나머지, 피곤한 나머지). Hay có 너무, 지나치게 ở vế trước; vế sau thường là quá khứ.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '너무 (  ) 나머지 버스에서 내릴 곳을 지나쳤어요.', ch: ['피곤한', '피곤하는', '피곤할', '피곤하기'], a: 0, vi: 'Tính từ + -(으)ㄴ 나머지 → 피곤한 나머지', pv: 'Mệt (  ) đến nỗi ngồi xe buýt quá cả chỗ xuống.', chv: ['quá (mệt)', '(sai)', '(sai)', '(sai)'] },
      { ins: '“Vui quá đến nỗi tôi hét lên” nói thế nào?', ch: ['너무 기쁜 나머지 소리를 질렀어요.', '너무 기쁘는 나머지 소리를 질렀어요.', '너무 기쁜 나머지에 소리를 지를게요.', '너무 슬픈 나머지 소리를 질렀어요.'], a: 0, vi: '기쁘다 → 기쁜 나머지; vế sau là việc đã xảy ra', chv: ['Vui quá đến nỗi tôi hét lên.', 'sai: phải là 기쁜', 'sai: vế sau không dùng thì tương lai', 'Buồn quá đến nỗi hét lên (sai nghĩa)'] }
    ]
  },
  g_uryeo: {
    r: 'daegu', title: '-(으)ㄹ 우려가 있다', mean: 'có nguy cơ …, e rằng sẽ … (trang trọng)',
    rows: [['한낮에 오래 일하면 열사병에 걸릴 우려가 있어요', 'hannaje orae ilhamyeon yeolsabyeonge geollil uryeoga isseoyo', 'Làm lâu giữa trưa thì có nguy cơ sốc nhiệt'], ['차 안에 오래 두면 식중독에 걸릴 우려가 있어요', 'cha ane orae dumyeon sikjungdoge geollil uryeoga isseoyo', 'Để lâu trong xe thì có nguy cơ ngộ độc'], ['비가 많이 와서 산사태가 일어날 우려가 있습니다', 'biga mani waseo sansataega ireonal uryeoga itseumnida', 'Mưa nhiều nên có nguy cơ sạt lở núi'], ['약을 너무 많이 먹으면 부작용이 생길 우려가 있어요', 'yageul neomu mani meogeumyeon bujagyongi saenggil uryeoga isseoyo', 'Uống quá nhiều thuốc thì có nguy cơ tác dụng phụ'], ['이대로 가면 물가가 더 오를 우려가 있습니다', 'idaero gamyeon mulgaga deo oreul uryeoga itseumnida', 'Cứ thế này thì e rằng vật giá còn tăng nữa']],
    text: 'Báo trước một khả năng xấu có thể xảy ra. Gắn -(으)ㄹ 우려가 있다 vào gốc động từ: 걸리다 → 걸릴 우려가 있다, 오르다 → 오를 우려가 있다. Hay gặp trong tin tức, thông báo, lời bác sĩ; nghĩa gần với -(으)ㄹ 수도 있다 nhưng trang trọng hơn và luôn là việc không tốt. Phủ định: -(으)ㄹ 우려가 없다; danh từ: N의 우려가 있다.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '태풍 때문에 비행기가 (  ) 우려가 있으니 미리 확인하세요.', ch: ['결항될', '결항되는', '결항된', '결항되기'], a: 0, vi: 'Nguy cơ (việc chưa xảy ra) → -(으)ㄹ 우려: 결항될 우려', pv: 'Vì bão nên có nguy cơ chuyến bay (  ), hãy kiểm tra trước.', chv: ['bị hủy (sẽ)', '(sai)', '(sai)', '(sai)'] },
      { ins: '“Ở dưới nắng lâu thì có nguy cơ bỏng da” nói thế nào?', ch: ['햇볕 아래 오래 있으면 피부에 화상을 입을 우려가 있어요.', '햇볕 아래 오래 있으면 피부에 화상을 입는 우려가 있어요.', '햇볕 아래 오래 있으면 피부에 화상을 입을 우려해요.', '햇볕 아래 오래 있으면 피부가 좋아질 우려가 있어요.'], a: 0, vi: '입다 → 입을 우려가 있어요', chv: ['Ở dưới nắng lâu thì có nguy cơ bỏng da.', 'sai: phải là 입을 우려', 'sai: phải là 우려가 있어요', 'Có “nguy cơ” da đẹp lên (우려 chỉ dùng cho việc xấu)'] }
    ]
  },
  g_subakke: {
    r: 'daegu', title: '-(으)ㄹ 수밖에 없다', mean: 'đành phải …, không thể không …',
    rows: [['열대야가 계속되니까 밤새 에어컨을 켤 수밖에 없어요', 'yeoldaeyaga gyesokdoenikka bamsae eeokeoneul kyeol subakke eopseoyo', 'Đêm nóng kéo dài nên đành phải bật điều hòa cả đêm'], ['폭염 경보가 내려서 행사를 취소할 수밖에 없었어요', 'pogyeom gyeongboga naeryeoseo haengsareul chwisohal subakke eopseosseoyo', 'Có cảnh báo nắng nóng nên đành phải hủy sự kiện'], ['버스가 끊겨서 택시를 탈 수밖에 없었어요', 'beoseuga kkeunkyeoseo taeksireul tal subakke eopseosseoyo', 'Hết xe buýt nên đành phải đi taxi'], ['그렇게 매일 먹어 대면 살이 찔 수밖에 없지요', 'geureoke maeil meogeo daemyeon sari jjil subakke eopjiyo', 'Ngày nào cũng ăn liên tục thế thì không thể không tăng cân'], ['재료가 좋으니까 맛있을 수밖에 없어요', 'jaeryoga joeunikka masisseul subakke eopseoyo', 'Nguyên liệu tốt nên chắc chắn phải ngon']],
    text: 'Nói ngoài cách đó ra không còn lựa chọn nào khác (đành phải), hoặc kết quả là đương nhiên. Gắn -(으)ㄹ 수밖에 없다 vào gốc: 켜다 → 켤 수밖에 없다, 먹다 → 먹을 수밖에 없다, 맛있다 → 맛있을 수밖에 없다. Quá khứ: -(으)ㄹ 수밖에 없었어요. Vế trước thường nêu lý do bằng -아/어서, -(으)니까.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '엘리베이터가 고장 나서 계단으로 (  ).', ch: ['올라갈 수밖에 없었어요', '올라갈 수밖에 있었어요', '올라가는 수밖에요', '올라갈 수만 없었어요'], a: 0, vi: 'Thang máy hỏng nên đành phải đi bộ lên → 올라갈 수밖에 없었어요', pv: 'Thang máy hỏng nên (  ) bằng cầu thang bộ.', chv: ['đành phải đi lên', '(sai)', '(sai)', '(sai)'] },
      { ins: '“Đã hết vé nên đành phải đi chuyến sau” nói thế nào?', ch: ['표가 다 팔려서 다음 기차를 탈 수밖에 없었어요.', '표가 다 팔려서 다음 기차를 탈 수밖에 있었어요.', '표가 다 팔려서 다음 기차를 타는 수밖에 없었어요겠어요.', '표가 다 팔려서 다음 기차를 탈 수 없었어요.'], a: 0, vi: '-(으)ㄹ 수밖에 없었어요 = đành phải (quá khứ)', chv: ['Vé bán hết nên đành phải đi chuyến tàu sau.', 'sai: luôn là 없다', 'sai', 'Vé bán hết nên không đi chuyến sau được (sai nghĩa)'] }
    ]
  }
});

TESTS.daegu = [
  { sec: 'nghe', audio: '건강 검진 결과가 어떻게 나왔어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['작년에 비해 혈압이 조금 높아져서 재검사를 받아야 해요.', '검진 센터는 2층이에요.', '내일 갈 거예요.', '의사 선생님이 친절해요.'], a: 0, vi: 'Hỏi kết quả khám → nói kết quả: N에 비해, 재검사.', pv: 'Kết quả khám sức khỏe ra sao?', chv: ['So với năm ngoái huyết áp cao lên một chút nên phải xét nghiệm lại.', 'Trung tâm khám ở tầng 2.', 'Mai tôi sẽ đi.', 'Bác sĩ thân thiện.'] },
  { sec: 'nghe', audio: '요즘 왜 이렇게 살이 쪘어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['스트레스를 받아서 밤마다 야식을 먹어 댔거든요.', '살은 고기예요.', '운동장이 넓어요.', '다음 주에 쪄요.'], a: 0, vi: 'Hỏi lý do tăng cân → nêu thói quen xấu: -아/어 대다.', pv: 'Dạo này sao bạn tăng cân nhiều thế?', chv: ['Vì căng thẳng nên đêm nào tôi cũng ăn khuya liên tục.', 'Thịt là thịt.', 'Sân vận động rộng.', 'Tuần sau mới tăng.'] },
  { sec: 'nghe', audio: '요즘 잠은 잘 자요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['아니요, 걱정이 많아서 새벽에 깨기 일쑤예요.', '침대가 커요.', '네, 잠옷을 샀어요.', '어제는 월요일이었어요.'], a: 0, vi: 'Hỏi giấc ngủ → kể việc không tốt hay xảy ra: -기 일쑤예요.', pv: 'Dạo này bạn ngủ có ngon không?', chv: ['Không, lo nghĩ nhiều nên tôi hay tỉnh giấc lúc rạng sáng.', 'Giường to.', 'Vâng, tôi đã mua đồ ngủ.', 'Hôm qua là thứ Hai.'] },
  { sec: 'nghe', audio: '오늘 같은 날 등산을 가도 괜찮을까요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['폭염 경보가 내려서 더위를 먹을 우려가 있으니 다음에 가세요.', '산이 높아요.', '등산화가 예뻐요.', '어제 갔다 왔어요.'], a: 0, vi: 'Hỏi ý kiến → cảnh báo nguy cơ: -(으)ㄹ 우려가 있다.', pv: 'Ngày như hôm nay đi leo núi có ổn không nhỉ?', chv: ['Có cảnh báo nắng nóng, e là bị say nắng, nên để lần khác hãy đi.', 'Núi cao.', 'Giày leo núi đẹp.', 'Hôm qua tôi đi về rồi.'] },
  { sec: 'nghe', audio: '시민 여러분께 알려 드립니다. 오늘 대구에 폭염 경보가 내려졌습니다. 낮 최고 기온은 38도까지 오르겠습니다. 오후 2시부터 5시 사이에는 외출을 자제하시고, 가까운 무더위 쉼터를 이용해 주시기 바랍니다.', ins: 'Thông báo nói gì?', ch: ['Từ 2 đến 5 giờ chiều nên hạn chế ra ngoài', 'Nhiệt độ cao nhất là 28 độ', 'Điểm tránh nóng hôm nay đóng cửa', 'Nên ra ngoài tập thể dục buổi chiều'], a: 0, vi: '오후 2시부터 5시 사이에는 외출을 자제하시고 = từ 2 đến 5 giờ chiều xin hạn chế ra ngoài; 38도 = 38 độ', pv: 'Xin thông báo đến người dân. Hôm nay Daegu có cảnh báo nắng nóng. Nhiệt độ cao nhất ban ngày sẽ lên tới 38 độ. Từ 2 giờ đến 5 giờ chiều xin hạn chế ra ngoài và sử dụng điểm tránh nóng gần nhất.' },
  { sec: 'nghe', audio: '저는 회사에서 큰 프로젝트를 맡은 뒤로 스트레스를 너무 많이 받은 나머지 위염에 걸렸어요. 의사 선생님께서 약만 먹을 게 아니라 생활 습관을 바꿔야 한다고 하셨어요. 그래서 요즘은 퇴근 후에 신천을 따라 30분씩 걷고, 주말에는 명상 수업을 들어요.', ins: 'Bây giờ người nói làm gì?', ch: ['Đi bộ dọc suối Sincheon sau giờ làm và học thiền cuối tuần', 'Chỉ uống thuốc dạ dày mỗi ngày', 'Xin nghỉ việc ở công ty', 'Nhận thêm một dự án lớn'], a: 0, vi: '퇴근 후에 신천을 따라 30분씩 걷고, 주말에는 명상 수업을 들어요 = sau giờ làm đi bộ dọc suối Sincheon 30 phút, cuối tuần học thiền', pv: 'Từ khi nhận một dự án lớn ở công ty, tôi căng thẳng quá đến nỗi bị viêm dạ dày. Bác sĩ bảo đừng chỉ uống thuốc mà phải thay đổi thói quen sinh hoạt. Vì vậy dạo này sau giờ làm tôi đi bộ dọc suối Sincheon 30 phút, cuối tuần thì học lớp thiền.' },
  { sec: 'đọc', ko: '[야외 운동 주의 사항]\n· 기온이 33도가 넘으면 야외 운동을 쉬세요.\n· 운동 중에는 15분마다 물을 드세요.\n· 머리가 아프거나 어지러우면 바로 멈추세요.\n· 운동기구가 뜨거우니 손을 데지 않게 조심하세요.', ins: 'Câu nào đúng?', ch: ['Trên 33 độ thì nên nghỉ tập ngoài trời', 'Uống nước mỗi tiếng một lần', 'Chóng mặt thì tập tiếp cho quen', 'Dụng cụ tập luôn mát nên yên tâm'], a: 0, vi: '기온이 33도가 넘으면 야외 운동을 쉬세요 = nhiệt độ trên 33 độ thì nghỉ tập ngoài trời; 15분마다 = cứ 15 phút', pv: '[Lưu ý khi tập ngoài trời] Nhiệt độ trên 33 độ thì hãy nghỉ tập ngoài trời. Trong lúc tập cứ 15 phút uống nước một lần. Nếu đau đầu hay chóng mặt hãy dừng ngay. Dụng cụ tập nóng nên cẩn thận kẻo bỏng tay.' },
  { sec: 'đọc', ko: '가: 의사 선생님, 살을 빼려면 저녁을 안 먹는 게 좋을까요?\n나: 아니요, 무조건 (    ) 골고루 조금씩 드세요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['굶을 게 아니라', '굶은 나머지', '굶기 일쑤라서', '굶을 우려가 있어서'], a: 0, vi: 'Đừng nhịn mà hãy ăn ít, đủ chất → -(으)ㄹ 게 아니라.', pv: 'A: Thưa bác sĩ, muốn giảm cân thì có nên bỏ bữa tối không?  B: Không, (  ) hãy ăn đủ chất, mỗi thứ một ít.', chv: ['đừng nhịn đói mà', 'nhịn quá đến nỗi', 'vì hay nhịn đói', 'vì có nguy cơ nhịn đói'] },
  { sec: 'đọc', ko: '가: 어제 발표는 잘했어요?\n나: 아니요, 너무 (    ) 준비한 내용을 반도 말하지 못했어요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['긴장한 나머지', '긴장할 게 아니라', '긴장해야', '긴장하기 일쑤라서요'], a: 0, vi: 'Căng thẳng quá đến nỗi không nói được → -(으)ㄴ 나머지.', pv: 'A: Hôm qua thuyết trình tốt chứ?  B: Không, tôi (  ) nên không nói được một nửa nội dung đã chuẩn bị.', chv: ['căng thẳng quá đến nỗi', 'đừng căng thẳng mà', 'phải căng thẳng thì mới', 'vì hay căng thẳng'] },
  { sec: 'đọc', ko: '대구는 분지 지형이라 산이 도시를 둘러싸고 있다. 그래서 여름에는 더운 공기가 빠져나가지 못해 전국에서 가장 더운 도시로 알려져 있다. 사람들은 대구를 ‘대프리카’라고 부르기도 한다. 대구시는 더위를 이기기 위해 횡단보도 앞에 그늘막을 세우고 거리에 물안개를 뿜는 시설을 만들었다. 또 무더위 쉼터를 운영해 누구나 시원한 곳에서 쉴 수 있게 하고 있다.', ins: 'Câu nào đúng với đoạn văn?', ch: ['Daegu dựng ô che nắng trước vạch qua đường để chống nóng', 'Daegu nằm ven biển nên gió thổi mát', 'Daegu là thành phố lạnh nhất Hàn Quốc', 'Điểm tránh nóng chỉ dành cho học sinh'], a: 0, vi: '횡단보도 앞에 그늘막을 세우고 = dựng ô che nắng trước vạch qua đường; 분지 지형 = địa hình lòng chảo; 물안개를 뿜는 시설 = thiết bị phun sương', pv: 'Daegu có địa hình lòng chảo nên núi bao quanh thành phố. Vì vậy mùa hè không khí nóng không thoát ra được, Daegu được biết đến là thành phố nóng nhất cả nước. Người ta còn gọi Daegu là “Daefrica”. Để chống nóng, thành phố dựng ô che nắng trước vạch qua đường và làm thiết bị phun sương trên phố. Thành phố còn mở các điểm tránh nóng để ai cũng được nghỉ ở chỗ mát.' }
];

Object.assign(NPCS, {
  drseo: { name: 'Bác sĩ Mina', ko: '가정의학과 의사 서민아', topic: 'checkup' },
  trainerbae: { name: 'Anh Junseo', ko: '헬스 트레이너 배준서', topic: 'fitness' },
  counselmin: { name: 'Chị Seoyeon', ko: '심리 상담사 민서연', topic: 'mindcare' },
  shelterkang: { name: 'Chú Dongsu', ko: '주민센터 직원 강동수', topic: 'heatwave' },
  herbmaster: { name: 'Ông Jeongman', ko: '약재상 허정만', topic: 'test' }
});

Object.assign(QUEST, {
  checkup: { text: 'Vào trung tâm khám sức khỏe gặp bác sĩ Mina', npc: 'drseo' },
  fitness: { text: 'Tập thể dục với anh Junseo ở khu dụng cụ tập ngoài trời', npc: 'trainerbae' },
  mindcare: { text: 'Trò chuyện với chị Seoyeon ở trung tâm tư vấn tâm lý', npc: 'counselmin' },
  heatwave: { text: 'Vào điểm tránh nóng nghe chú Dongsu dặn cách giữ sức khỏe mùa hè', npc: 'shelterkang' },
  test_daegu: { text: 'Làm bài thi thử với ông Jeongman ở chợ thuốc Bắc', npc: 'herbmaster' },
  done_daegu: { text: 'Bạn đã học xong Vùng 23. Đi xe buýt cao tốc ở cổng phía đông tới Vùng 24 (Sokcho)', npc: null }
});

TEST_INTRO.daegu = [
  { s: 'npc', ko: '어서 오게. 나는 이 약령시에서 50년 동안 약재를 판 허정만이네.', rom: 'eoseo oge. naneun i yangnyeongsieseo osip nyeon dongan yakjaereul pan heojeongmanine.', vi: 'Vào đi cháu. Ông là Heo Jeongman, đã bán dược liệu ở chợ thuốc Bắc này suốt 50 năm.' },
  { s: 'npc', ko: '좋은 약도 꾸준히 먹어야 효과가 있듯이, 공부도 꾸준히 해야 실력이 늘지. 자, 시험을 한번 볼까?', rom: 'joeun yakdo kkujunhi meogeoya hyogwaga itdeusi, gongbudo kkujunhi haeya sillyeogi neulji. ja, siheomeul hanbeon bolkka?', vi: 'Thuốc tốt cũng phải uống đều mới có hiệu quả, học cũng vậy, phải học đều mới giỏi lên. Nào, thi thử một bài nhé? 6 câu nghe, 4 câu đọc, giống đề TOPIK II.' }
];
