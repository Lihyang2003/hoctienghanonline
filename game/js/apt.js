// Hàn Du Ký — Vùng 11: Khu chung cư Ilsan (TOPIK 2, vùng 2). Chuyển nhà, sửa đồ hỏng, hàng xóm và tiếng ồn, nhận hàng giao
REGIONS.apt = { n: 11, lv: 2, name: 'Khu chung cư Ilsan', ko: '일산 아파트 단지', short: 'Ilsan', topics: ['moving', 'repair', 'noise', 'parcel'], test: 'na', explore: 'complex', spawn: [130, 640] };
REGION_ORDER.push('apt');
Object.assign(TOPIC_NAME, { moving: 'Chuyển nhà', repair: 'Báo hỏng, gọi sửa', noise: 'Hàng xóm và tiếng ồn', parcel: 'Nhận hàng giao', complex: 'Khám phá khu chung cư' });
Object.assign(TOPIC_KO, { moving: '이사', repair: '고장 신고', noise: '층간 소음', parcel: '택배', complex: '아파트 단지' });

Object.assign(W, {
  // ── Chuyển nhà ──
  isatjim: { ko: '이삿짐', rom: 'isatjim', vi: 'Đồ đạc chuyển nhà', t: 'moving', ic: 'i:movetruck' },
  sangja: { ko: '상자', rom: 'sangja', vi: 'Cái thùng, cái hộp (thùng các-tông)', t: 'moving', ic: 'i:apbox' },
  jimssayo: { ko: '짐을 싸요', rom: 'jimeul ssayo', vi: 'Đóng gói đồ, xếp đồ đạc', t: 'moving', ic: 'i:packbag' },
  omgyeoyo: { ko: '옮겨요', rom: 'omgyeoyo', vi: 'Chuyển, dời (đồ vật sang chỗ khác) — từ gốc 옮기다', t: 'moving', ic: 'i:carry' },
  kkaejyeoyo: { ko: '깨져요', rom: 'kkaejyeoyo', vi: 'Bị vỡ — từ gốc 깨지다 (깨지기 쉬워요 = dễ vỡ)', t: 'moving', ic: 'i:broken' },
  josimhi: { ko: '조심히', rom: 'josimhi', vi: 'Một cách cẩn thận', t: 'moving' },
  chaekjang: { ko: '책장', rom: 'chaekjang', vi: 'Giá sách, kệ sách', t: 'moving', ic: 'i:bookshelf' },
  jipdeuri: { ko: '집들이', rom: 'jipdeuri', vi: 'Tiệc tân gia (mời mọi người đến nhà mới)', t: 'moving', ic: 'i:housewarm' },
  s_isahage: { ko: '회사 때문에 일산으로 이사하게 됐어요.', rom: 'hoesa ttaemune ilsaneuro isahage dwaesseoyo.', vi: 'Vì công ty nên tôi phải chuyển đến Ilsan.', t: 'moving' },
  s_missa: { ko: '짐은 어제 미리 다 싸 놓았어요.', rom: 'jimeun eoje miri da ssa noasseoyo.', vi: 'Đồ đạc tôi đã đóng gói sẵn hết từ hôm qua.', t: 'moving' },
  s_kkaejigi: { ko: '깨지기 쉬우니까 조심히 옮겨 주세요.', rom: 'kkaejigi swiunikka josimhi omgyeo juseyo.', vi: 'Đồ dễ vỡ nên anh chuyển cẩn thận giúp tôi nhé.', t: 'moving' },
  s_eodienoeul: { ko: '이 책장은 어디에 놓을까요?', rom: 'i chaekjangeun eodie noeulkkayo?', vi: 'Cái giá sách này đặt ở đâu ạ?', t: 'moving' },
  s_changmunyeop: { ko: '창문 옆에 놓아 주세요.', rom: 'changmun yeope noa juseyo.', vi: 'Anh đặt cạnh cửa sổ giúp tôi.', t: 'moving' },
  s_jipdeuri: { ko: '다음 주말에 집들이를 하기로 했어요.', rom: 'daeum jumare jipdeurireul hagiro haesseoyo.', vi: 'Tôi đã định cuối tuần sau làm tiệc tân gia.', t: 'moving' },

  // ── Báo hỏng, gọi sửa ──
  gojangnasseoyo: { ko: '고장 났어요', rom: 'gojang nasseoyo', vi: 'Bị hỏng (máy móc, đồ điện)', t: 'repair', ic: 'i:outoforder' },
  boilleo: { ko: '보일러', rom: 'boilleo', vi: 'Nồi hơi (máy đun nước nóng và sưởi sàn)', t: 'repair', ic: 'i:boiler' },
  kkeojyeosseoyo: { ko: '꺼졌어요', rom: 'kkeojyeosseoyo', vi: 'Bị tắt (đèn, máy, lửa) — từ gốc 꺼지다', t: 'repair', ic: 'i:poweroff' },
  jeondeung: { ko: '전등', rom: 'jeondeung', vi: 'Đèn điện (đèn trần)', t: 'repair', ic: 'i:ceilinglight' },
  murisaeyo: { ko: '물이 새요', rom: 'muri saeyo', vi: 'Bị rò nước, bị dột', t: 'repair', ic: 'i:leak' },
  makyeosseoyo: { ko: '막혔어요', rom: 'makyeosseoyo', vi: 'Bị tắc, bị nghẹt', t: 'repair', ic: 'i:clogged' },
  suri: { ko: '수리', rom: 'suri', vi: 'Việc sửa chữa (수리해요 = sửa)', t: 'repair', ic: 'i:fixit' },
  gisanim: { ko: '기사님', rom: 'gisanim', vi: 'Thợ, chú kỹ thuật (cách gọi lịch sự)', t: 'repair', ic: 'i:technician' },
  bangmun: { ko: '방문', rom: 'bangmun', vi: 'Việc đến tận nơi, ghé thăm (방문해요 = đến thăm)', t: 'repair', ic: 'i:visit' },
  jeomgeom: { ko: '점검', rom: 'jeomgeom', vi: 'Kiểm tra (định kỳ, an toàn)', t: 'repair', ic: 'i:inspect' },
  s_boilleogojang: { ko: '보일러가 고장 났어요.', rom: 'boilleoga gojang nasseoyo.', vi: 'Nồi hơi bị hỏng rồi ạ.', t: 'repair' },
  s_kkeojyeobeoryeo: { ko: '어젯밤에 보일러가 갑자기 꺼져 버렸어요.', rom: 'eojetbame boilleoga gapjagi kkeojyeo beoryeosseoyo.', vi: 'Đêm qua nồi hơi tự nhiên tắt ngấm mất.', t: 'repair' },
  s_tteugeounmul: { ko: '그래서 뜨거운 물이 안 나와요.', rom: 'geuraeseo tteugeoun muri an nawayo.', vi: 'Vì vậy không có nước nóng ạ.', t: 'repair' },
  s_hwajangsilmul: { ko: '화장실 천장에서 물이 새요.', rom: 'hwajangsil cheonjangeseo muri saeyo.', vi: 'Trần nhà vệ sinh bị rò nước ạ.', t: 'repair' },
  s_eonjebangmun: { ko: '언제 방문하실 수 있어요?', rom: 'eonje bangmunhasil su isseoyo?', vi: 'Khi nào thợ có thể đến ạ?', t: 'repair' },
  s_ojeone: { ko: '기사님이 내일 오전에 방문하도록 할게요.', rom: 'gisanimi naeil ojeone bangmunhadorok halgeyo.', vi: 'Sáng mai chị sẽ cho thợ đến.', t: 'repair' },
  s_jibeitdorok: { ko: '그 시간에 집에 있도록 할게요.', rom: 'geu sigane jibe itdorok halgeyo.', vi: 'Lúc đó tôi sẽ cố ở nhà.', t: 'repair' },

  // ── Hàng xóm và tiếng ồn ──
  iut: { ko: '이웃', rom: 'iut', vi: 'Hàng xóm', t: 'noise', ic: 'i:neighbor' },
  araecheung: { ko: '아래층', rom: 'araecheung', vi: 'Tầng dưới', t: 'noise', ic: 'i:downstairs' },
  wicheung: { ko: '위층', rom: 'wicheung', vi: 'Tầng trên', t: 'noise', ic: 'i:upstairs' },
  cheunggansoeum: { ko: '층간 소음', rom: 'cheunggan soeum', vi: 'Tiếng ồn giữa các tầng (ở chung cư)', t: 'noise', ic: 'i:noise' },
  balsori: { ko: '발소리', rom: 'balsori', vi: 'Tiếng bước chân', t: 'noise', ic: 'i:footsteps' },
  sikkeureowoyo: { ko: '시끄러워요', rom: 'sikkeureowoyo', vi: 'Ồn ào — từ gốc 시끄럽다', t: 'noise', ic: 'i:loud' },
  seullipeo: { ko: '슬리퍼', rom: 'seullipeo', vi: 'Dép đi trong nhà', t: 'noise', ic: 'i:slippers' },
  maeteu: { ko: '매트', rom: 'maeteu', vi: 'Tấm thảm lót sàn (매트를 깔아요 = trải thảm)', t: 'noise', ic: 'i:floormat' },
  ihaehaeyo: { ko: '이해해요', rom: 'ihaehaeyo', vi: 'Hiểu, thông cảm', t: 'noise', ic: 'i:understand' },
  s_araecheungsaneun: { ko: '저는 아래층에 사는 사람이에요.', rom: 'jeoneun araecheunge saneun saramieyo.', vi: 'Bà là người sống ở tầng dưới.', t: 'noise' },
  s_balsoriga: { ko: '밤마다 발소리가 좀 시끄러워서요.', rom: 'bammada balsoriga jom sikkeureowoseoyo.', vi: 'Tối nào tiếng bước chân cũng hơi ồn ấy mà.', t: 'noise' },
  s_joesonghaeyo: { ko: '정말 죄송해요. 몰랐어요.', rom: 'jeongmal joesonghaeyo. mollasseoyo.', vi: 'Cháu thật sự xin lỗi. Cháu không biết ạ.', t: 'noise' },
  s_chingudeuri: { ko: '어제 친구들이 놀러 오는 바람에 좀 시끄러웠어요.', rom: 'eoje chingudeuri nolleo oneun barame jom sikkeureowosseoyo.', vi: 'Hôm qua bạn bè cháu đến chơi nên hơi ồn ạ.', t: 'noise' },
  s_iljjikjageodeun: { ko: '제가 밤에 일찍 자거든요.', rom: 'jega bame iljjik jageodeunyo.', vi: 'Vì bà đi ngủ sớm mà.', t: 'noise' },
  s_seullipeoreul: { ko: '앞으로 집에서 슬리퍼를 신을게요.', rom: 'apeuro jibeseo seullipeoreul sineulgeyo.', vi: 'Từ giờ cháu sẽ đi dép trong nhà.', t: 'noise' },
  s_maeteudo: { ko: '바닥에 매트도 깔게요.', rom: 'badage maeteudo kkalgeyo.', vi: 'Cháu sẽ trải thêm thảm lên sàn nữa.', t: 'noise' },
  s_ihaehaejwo: { ko: '이해해 줘서 고마워요.', rom: 'ihaehae jwoseo gomawoyo.', vi: 'Cảm ơn cháu đã thông cảm.', t: 'noise' },

  // ── Nhận hàng giao ──
  taekbae: { ko: '택배', rom: 'taekbae', vi: 'Hàng chuyển phát (bưu kiện giao tận nhà)', t: 'parcel', ic: 'i:parcelbox' },
  baedal: { ko: '배달', rom: 'baedal', vi: 'Giao tận nơi (đồ ăn, hàng)', t: 'parcel', ic: 'i:delivery' },
  dongho: { ko: '동 / 호', rom: 'dong / ho', vi: 'Toà nhà số… / phòng số… (trong khu chung cư)', t: 'parcel' },
  gyeongbisil: { ko: '경비실', rom: 'gyeongbisil', vi: 'Phòng bảo vệ', t: 'parcel', ic: 'i:guardroom' },
  bujaejung: { ko: '부재중', rom: 'bujaejung', vi: 'Vắng nhà, không có mặt', t: 'parcel', ic: 'i:away' },
  matgyeoyo: { ko: '맡겨요', rom: 'matgyeoyo', vi: 'Gửi (nhờ người khác giữ hộ) — từ gốc 맡기다', t: 'parcel', ic: 'i:entrust' },
  munap: { ko: '문 앞', rom: 'mun ap', vi: 'Trước cửa', t: 'parcel', ic: 'i:doorstep' },
  baesong: { ko: '배송', rom: 'baesong', vi: 'Việc vận chuyển, giao hàng', t: 'parcel', ic: 'i:shipping' },
  banpum: { ko: '반품', rom: 'banpum', vi: 'Trả lại hàng', t: 'parcel', ic: 'i:returnbox' },
  s_dongho: { ko: '102동 1501호예요.', rom: 'baegi dong cheonobaegil hoyeyo.', vi: 'Toà 102, phòng 1501 ạ.', t: 'parcel' },
  s_taekbaewatdago: { ko: '택배가 왔다고 문자가 왔어요.', rom: 'taekbaega watdago munjaga wasseoyo.', vi: 'Có tin nhắn báo là hàng đến rồi ạ.', t: 'parcel' },
  s_daeumeneun: { ko: '다음에는 문 앞에 놓아 주세요.', rom: 'daeumeneun mun ape noa juseyo.', vi: 'Lần sau anh để trước cửa giúp em nhé.', t: 'parcel' },
  s_dochakajamaja: { ko: '도착하자마자 문자 보낼게요.', rom: 'dochakajamaja munja bonaelgeyo.', vi: 'Vừa tới nơi là anh nhắn tin ngay.', t: 'parcel' },
  s_banpum: { ko: '주문한 신발이 작아서 반품하고 싶은데요.', rom: 'jumunhan sinbari jagaseo banpumhago sipeundeyo.', vi: 'Đôi giày em đặt bị chật nên em muốn trả hàng ạ.', t: 'parcel' },

  // ── Khám phá khu chung cư ──
  a_ilsan: { ko: '일산', rom: 'ilsan', vi: 'Ilsan (thành phố mới ở phía tây bắc Seoul, rất nhiều khu chung cư)', t: 'complex' },
  a_danji: { ko: '아파트 단지', rom: 'apateu danji', vi: 'Khu chung cư (nhiều toà nhà chung một khuôn viên)', t: 'complex' },
  a_dong: { ko: '101동', rom: 'baegil dong', vi: 'Toà 101 (동 = toà nhà trong khu chung cư)', t: 'complex' },
  a_nolliteo: { ko: '놀이터', rom: 'nolliteo', vi: 'Sân chơi trẻ em', t: 'complex' },
  a_mikkeureomteul: { ko: '미끄럼틀', rom: 'mikkeureomteul', vi: 'Cầu trượt', t: 'complex' },
  a_siso: { ko: '시소', rom: 'siso', vi: 'Bập bênh', t: 'complex' },
  a_juchajang: { ko: '주차장', rom: 'juchajang', vi: 'Bãi đỗ xe', t: 'complex' },
  a_gwallisamuso: { ko: '관리사무소', rom: 'gwallisamuso', vi: 'Văn phòng ban quản lý (chung cư)', t: 'complex' },
  a_gyeongnodang: { ko: '경로당', rom: 'gyeongnodang', vi: 'Nhà sinh hoạt của người cao tuổi', t: 'complex' },
  a_sadaricha: { ko: '사다리차', rom: 'sadaricha', vi: 'Xe thang (đưa đồ lên tầng cao qua cửa sổ)', t: 'complex' },
  a_upyeonham: { ko: '우편함', rom: 'upyeonham', vi: 'Hộp thư (của từng nhà)', t: 'complex' },
  a_gilgoyangi: { ko: '길고양이', rom: 'gilgoyangi', vi: 'Mèo hoang (mèo sống ngoài đường)', t: 'complex' }
});

Object.assign(TOPICS, {
  moving: {
    npc: 'seokjin',
    steps: [
      { s: 'npc', ko: '안녕하세요! 이삿짐센터에서 왔어요. 오늘 이사하는 날이죠?', rom: 'annyeonghaseyo! isatjimsenteoeseo wasseoyo. oneul isahaneun narijyo?', vi: 'Chào bạn! Tôi đến từ công ty chuyển nhà. Hôm nay là ngày bạn chuyển nhà đúng không?' },
      { learn: ['isatjim', 'sangja'] },
      { q: 'lp', w: 'isatjim' },
      { q: 'rp', w: 'sangja' },
      { s: 'npc', ko: '일산에는 어떻게 오게 됐어요?', rom: 'ilsaneneun eotteoke oge dwaesseoyo?', vi: 'Sao bạn lại đến Ilsan vậy?' },
      { gram: 'g_gedoe' },
      { r: ['s_isahage', ['회사 때문에 일산으로 이사했게 됐어요.', 'hoesa ttaemune ilsaneuro isahaetge dwaesseoyo.', '(sai)', 'Gốc động từ + 게 됐어요: 이사하게 됐어요'], ['일산으로 이사하고 싶어요.', 'ilsaneuro isahago sipeoyo.', 'Tôi muốn chuyển đến Ilsan.', 'Bạn ĐÃ phải chuyển rồi (vì công ty), không phải mong muốn']], ok: [0], h: 'Nói vì công ty nên bạn phải chuyển đến Ilsan' },
      { s: 'npc', ko: '짐이 많네요. 다 쌌어요?', rom: 'jimi manneyo. da ssasseoyo?', vi: 'Đồ nhiều quá nhỉ. Bạn đóng gói hết chưa?' },
      { learn: ['jimssayo'] },
      { q: 'lp', w: 'jimssayo' },
      { gram: 'g_noh' },
      { r: ['s_missa', ['짐은 어제 미리 다 싸 있었어요.', 'jimeun eoje miri da ssa isseosseoyo.', '(sai)', 'Làm sẵn để chuẩn bị: -아/어 놓았어요'], ['짐은 아직 안 쌌어요.', 'jimeun ajik an ssasseoyo.', 'Tôi chưa đóng gói đồ.', 'Bạn đã đóng gói sẵn rồi']], ok: [0], h: 'Nói bạn đã đóng gói sẵn hết đồ từ hôm qua' },
      { s: 'npc', ko: '좋아요. 15층이니까 사다리차로 옮길게요.', rom: 'joayo. sibo cheunginikka sadaricharo omgilgeyo.', vi: 'Tốt quá. Tầng 15 nên chúng tôi sẽ chuyển bằng xe thang.' },
      { learn: ['omgyeoyo', 'kkaejyeoyo'] },
      { q: 'lp', w: 'omgyeoyo' },
      { q: 'rp', w: 'kkaejyeoyo' },
      { learn: ['josimhi'] },
      { q: 'lv', w: 'josimhi' },
      { r: ['s_kkaejigi', ['깨지니까 빨리 옮겨 주세요.', 'kkaejinikka ppalli omgyeo juseyo.', 'Vỡ nên anh chuyển nhanh giúp tôi.', 'Đồ dễ vỡ thì cần CẨN THẬN, không phải nhanh'], ['상자가 깨졌어요.', 'sangjaga kkaejyeosseoyo.', 'Thùng bị vỡ rồi.', 'Hãy dặn anh ấy chuyển cẩn thận']], ok: [0], h: 'Dặn anh ấy: đồ dễ vỡ, chuyển cẩn thận giúp' },
      { learn: ['chaekjang'] },
      { q: 'lp', w: 'chaekjang' },
      { s: 'npc', w: 's_eodienoeul' },
      { r: ['s_changmunyeop', ['창문 옆에 있어요.', 'changmun yeope isseoyo.', 'Nó ở cạnh cửa sổ.', 'Anh hỏi ĐẶT ở đâu, hãy nhờ: 놓아 주세요'], ['책장이에요.', 'chaekjangieyo.', 'Là giá sách.', 'Hãy nói chỗ đặt giá sách']], ok: [0], h: 'Nhờ anh ấy đặt giá sách cạnh cửa sổ' },
      { s: 'npc', ko: '다 끝났어요. 이사 축하해요!', rom: 'da kkeunnasseoyo. isa chukahaeyo!', vi: 'Xong hết rồi. Chúc mừng bạn chuyển nhà mới!' },
      { learn: ['jipdeuri'] },
      { q: 'lp', w: 'jipdeuri' },
      { r: ['s_jipdeuri', ['다음 주말에 집들이를 했어요.', 'daeum jumare jipdeurireul haesseoyo.', 'Cuối tuần sau tôi đã làm tân gia.', 'Cuối tuần SAU là chuyện chưa tới'], ['집들이예요.', 'jipdeuriyeyo.', 'Là tiệc tân gia.', 'Hãy kể bạn đã định làm tân gia']], ok: [0], h: 'Kể bạn đã định cuối tuần sau làm tiệc tân gia' },
      { q: 'build', w: 's_kkaejigi', tiles: ['깨지기', '쉬우니까', '조심히', '옮겨', '주세요.'], extra: ['빨리'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '이사 안내\n이사 날짜: 6월 15일 토요일\n상자는 전날까지 다 싸 놓으세요.\n깨지기 쉬운 물건은 미리 말해 주세요.', ch: ['Phải đóng gói xong trước ngày chuyển', 'Ngày chuyển là Chủ nhật', 'Đồ dễ vỡ thì không cần nói', 'Nhân viên sẽ đóng gói hộ vào hôm chuyển'], a: 0, vi: '전날까지 다 싸 놓으세요 = hãy đóng gói xong trước một ngày', pv: 'Hướng dẫn chuyển nhà. Ngày chuyển: thứ Bảy 15 tháng 6. Hãy đóng gói xong hết thùng trước một ngày. Đồ dễ vỡ thì hãy nói trước.' },
      { q: 'mc', ins: 'Nghe: vì sao người này chuyển nhà?', audio: '회사가 서울로 옮겨서 다음 달에 서울로 이사하게 됐어요.', ch: ['Vì công ty chuyển về Seoul', 'Vì muốn ở gần trường', 'Vì nhà cũ quá nhỏ', 'Vì sắp kết hôn'], a: 0, vi: '회사가 서울로 옮겨서 = vì công ty chuyển về Seoul', pv: 'Công ty chuyển về Seoul nên tháng sau tôi phải chuyển nhà về Seoul.' },
      { q: 'type', w: 'sangja' },
      { q: 'dict', w: 'chaekjang' },
      { s: 'npc', ko: '집들이 때 이웃들도 초대해 보세요.', rom: 'jipdeuri ttae iutdeuldo chodaehae boseyo.', vi: 'Lúc làm tân gia, bạn thử mời cả hàng xóm nhé.' },
      { r: [['네, 그럴게요. 수고하셨어요!', 'ne, geureolgeyo. sugohasyeosseoyo!', 'Vâng, tôi sẽ làm vậy. Anh vất vả rồi!'], ['네, 이사할게요.', 'ne, isahalgeyo.', 'Vâng, tôi sẽ chuyển nhà.', 'Anh khuyên mời hàng xóm; hãy đồng ý và cảm ơn anh đã vất vả'], 'aniyo'], ok: [0], h: 'Đồng ý và cảm ơn anh đã vất vả' }
    ]
  },

  repair: {
    npc: 'bora',
    steps: [
      { s: 'npc', ko: '관리사무소입니다. 무슨 문제가 있어요?', rom: 'gwallisamusoimnida. museun munjega isseoyo?', vi: 'Văn phòng ban quản lý đây ạ. Bạn gặp vấn đề gì vậy?' },
      { learn: ['gojangnasseoyo', 'boilleo'] },
      { q: 'lp', w: 'gojangnasseoyo' },
      { q: 'rp', w: 'boilleo' },
      { r: ['s_boilleogojang', ['보일러가 고쳤어요.', 'boilleoga gochyeosseoyo.', '(sai)', 'Máy bị hỏng: 고장 났어요'], ['보일러를 샀어요.', 'boilleoreul sasseoyo.', 'Tôi đã mua nồi hơi.', 'Hãy báo nồi hơi bị hỏng']], ok: [0], h: 'Báo nồi hơi bị hỏng' },
      { s: 'npc', ko: '언제부터 그랬어요?', rom: 'eonjebuteo geuraesseoyo?', vi: 'Bị từ khi nào vậy?' },
      { learn: ['kkeojyeosseoyo'] },
      { q: 'lp', w: 'kkeojyeosseoyo' },
      { gram: 'g_beorida' },
      { r: ['s_kkeojyeobeoryeo', ['어젯밤에 보일러가 갑자기 꺼져 버릴 거예요.', 'eojetbame boilleoga gapjagi kkeojyeo beoril geoyeyo.', '(sai)', 'Chuyện đã xảy ra: -아/어 버렸어요'], ['어젯밤에 보일러를 켰어요.', 'eojetbame boilleoreul kyeosseoyo.', 'Đêm qua tôi bật nồi hơi.', 'Nồi hơi bị TẮT mất']], ok: [0], h: 'Kể đêm qua nồi hơi tự nhiên tắt ngấm' },
      { r: ['s_tteugeounmul', ['그래서 뜨거운 물이 많이 나와요.', 'geuraeseo tteugeoun muri mani nawayo.', 'Vì vậy nước nóng chảy nhiều.', 'Nồi hơi tắt thì KHÔNG có nước nóng'], 'gamsa'], ok: [0], h: 'Nói vì vậy không có nước nóng' },
      { s: 'npc', ko: '아이고, 춥겠어요. 다른 문제는 없어요?', rom: 'aigo, chupgesseoyo. dareun munjeneun eopseoyo?', vi: 'Ôi, chắc lạnh lắm. Còn vấn đề gì khác không?' },
      { learn: ['murisaeyo', 'makyeosseoyo'] },
      { q: 'lp', w: 'murisaeyo' },
      { q: 'rp', w: 'makyeosseoyo' },
      { r: ['s_hwajangsilmul', ['화장실이 막혔어요.', 'hwajangsiri makyeosseoyo.', 'Nhà vệ sinh bị tắc.', 'Vấn đề là nước RÒ từ trần'], ['화장실에 물이 있어요.', 'hwajangsire muri isseoyo.', 'Trong nhà vệ sinh có nước.', 'Hãy nói trần nhà vệ sinh bị rò nước']], ok: [0], h: 'Nói trần nhà vệ sinh bị rò nước' },
      { learn: ['jeondeung'] },
      { q: 'lp', w: 'jeondeung' },
      { s: 'npc', ko: '전등은 괜찮아요? 같이 봐 드릴게요.', rom: 'jeondeungeun gwaenchanayo? gachi bwa deurilgeyo.', vi: 'Đèn thì có sao không? Chị cho xem luôn một thể.' },
      { learn: ['suri', 'gisanim'] },
      { q: 'lp', w: 'suri' },
      { q: 'rp', w: 'gisanim' },
      { s: 'npc', ko: '수리 기사님을 보내 드릴게요.', rom: 'suri gisanimeul bonae deurilgeyo.', vi: 'Chị sẽ cử thợ sửa đến cho bạn.' },
      { learn: ['bangmun'] },
      { q: 'lp', w: 'bangmun' },
      { r: ['s_eonjebangmun', ['언제 방문했어요?', 'eonje bangmunhaesseoyo?', 'Thợ đã đến lúc nào?', 'Hãy hỏi khi nào CÓ THỂ đến'], ['방문이에요.', 'bangmunieyo.', 'Là việc đến thăm.', 'Hãy hỏi thời gian']], ok: [0], h: 'Hỏi khi nào thợ có thể đến' },
      { gram: 'g_dorok' },
      { s: 'npc', w: 's_ojeone' },
      { r: ['s_jibeitdorok', ['그 시간에 집에 있도록 하세요.', 'geu sigane jibe itdorok haseyo.', 'Lúc đó hãy ở nhà nhé.', 'Bạn hứa VỀ MÌNH: -도록 할게요'], ['그 시간에 집에 없어요.', 'geu sigane jibe eopseoyo.', 'Lúc đó tôi không ở nhà.', 'Hãy hứa sẽ ở nhà']], ok: [0], h: 'Hứa lúc đó bạn sẽ cố ở nhà' },
      { learn: ['jeomgeom'] },
      { q: 'lp', w: 'jeomgeom' },
      { s: 'npc', ko: '그리고 다음 주에 가스 점검이 있어요. 안내문을 꼭 읽도록 하세요.', rom: 'geurigo daeum jue gaseu jeomgeomi isseoyo. annaemuneul kkok ikdorok haseyo.', vi: 'Còn tuần sau có kiểm tra gas. Nhớ đọc kỹ thông báo nhé.' },
      { q: 'build', w: 's_kkeojyeobeoryeo', tiles: ['어젯밤에', '보일러가', '갑자기', '꺼져', '버렸어요.'], extra: ['꺼질'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '안내\n6월 20일 오전 10시부터 오후 4시까지 엘리베이터를 점검합니다.\n이 시간에는 계단을 이용하도록 하세요.', ch: ['Kiểm tra thang máy, lúc đó hãy đi cầu thang', 'Kiểm tra nồi hơi cả ngày', 'Thang máy hỏng đến tối', 'Lúc đó hãy dùng thang máy'], a: 0, vi: '엘리베이터를 점검합니다 = kiểm tra thang máy; 계단을 이용하도록 하세요 = hãy đi cầu thang', pv: 'Thông báo. Ngày 20 tháng 6, từ 10 giờ sáng đến 4 giờ chiều sẽ kiểm tra thang máy. Trong giờ đó hãy đi cầu thang bộ.' },
      { q: 'mc', ins: 'Nghe: cái gì bị hỏng?', audio: '세탁기가 고장 나 버려서 수리 기사님을 불렀어요.', ch: ['Máy giặt', 'Tủ lạnh', 'Nồi hơi', 'Bóng đèn'], a: 0, vi: '세탁기가 고장 나 버려서 = máy giặt hỏng mất nên', pv: 'Máy giặt hỏng mất nên tôi đã gọi thợ sửa.' },
      { q: 'type', w: 'boilleo' },
      { q: 'dict', w: 'suri' },
      { s: 'npc', ko: '불편한 일이 있으면 언제든지 연락하세요.', rom: 'bulpyeonhan iri isseumyeon eonjedeunji yeollakaseyo.', vi: 'Có gì bất tiện thì cứ liên lạc bất cứ lúc nào nhé.' },
      { r: [['네, 감사합니다. 수고하세요!', 'ne, gamsahamnida. sugohaseyo!', 'Vâng, cảm ơn chị. Chị làm việc vui nhé!'], ['네, 고장 났어요.', 'ne, gojang nasseoyo.', 'Vâng, bị hỏng rồi.', 'Hãy cảm ơn chị'], 'aniyo'], ok: [0], h: 'Cảm ơn chị và chào' }
    ]
  },

  noise: {
    npc: 'chagran',
    steps: [
      { s: 'npc', ko: '똑똑, 계세요?', rom: 'ttokttok, gyeseyo?', vi: 'Cốc cốc, có ai ở nhà không?' },
      { learn: ['iut', 'araecheung', 'wicheung'] },
      { q: 'lp', w: 'iut' },
      { q: 'lp', w: 'araecheung' },
      { q: 'rp', w: 'wicheung' },
      { s: 'npc', w: 's_araecheungsaneun' },
      { r: [['아, 안녕하세요. 위층에 새로 이사 온 {Nieyo}.', 'a, annyeonghaseyo. wicheunge saero isa on {Nrieyo}.', 'À, cháu chào bà. Cháu là {Nv}, mới chuyển lên tầng trên ạ.'], ['저도 아래층에 사는 사람이에요.', 'jeodo araecheunge saneun saramieyo.', 'Cháu cũng sống ở tầng dưới.', 'BÀ sống tầng dưới, bạn ở tầng trên'], 'aniyo'], ok: [0], h: 'Chào bà và giới thiệu bạn mới chuyển lên tầng trên' },
      { learn: ['cheunggansoeum', 'balsori'] },
      { q: 'lp', w: 'cheunggansoeum' },
      { q: 'rp', w: 'balsori' },
      { learn: ['sikkeureowoyo'] },
      { q: 'lp', w: 'sikkeureowoyo' },
      { s: 'npc', w: 's_balsoriga' },
      { r: ['s_joesonghaeyo', ['괜찮아요. 몰랐어요.', 'gwaenchanayo. mollasseoyo.', 'Không sao đâu. Cháu không biết.', 'Hãy xin lỗi bà'], ['네, 시끄러워요.', 'ne, sikkeureowoyo.', 'Vâng, ồn ạ.', 'Hãy xin lỗi bà']], ok: [0], h: 'Xin lỗi bà, bạn không biết' },
      { gram: 'g_baram' },
      { r: ['s_chingudeuri', ['어제 친구들이 놀러 온 바람에 좀 시끄러웠어요.', 'eoje chingudeuri nolleo on barame jom sikkeureowosseoyo.', '(sai)', 'Luôn dùng 는 바람에: 오는 바람에'], ['어제 친구들이 놀러 오는 바람에 좀 조용했어요.', 'eoje chingudeuri nolleo oneun barame jom joyonghaesseoyo.', 'Hôm qua bạn đến chơi nên hơi yên tĩnh.', 'Kết quả không hay ở đây là ỒN']], ok: [0], h: 'Giải thích hôm qua bạn bè đến chơi nên hơi ồn' },
      { gram: 'g_geodeun' },
      { s: 'npc', w: 's_iljjikjageodeun' },
      { learn: ['seullipeo', 'maeteu'] },
      { q: 'lp', w: 'seullipeo' },
      { q: 'rp', w: 'maeteu' },
      { r: ['s_seullipeoreul', ['앞으로 집에서 운동화를 신을게요.', 'apeuro jibeseo undonghwareul sineulgeyo.', 'Từ giờ cháu sẽ đi giày thể thao trong nhà.', 'Đi DÉP trong nhà cho êm'], 'aniyo'], ok: [0], h: 'Hứa từ giờ sẽ đi dép trong nhà' },
      { r: ['s_maeteudo', ['바닥에 매트가 있어요.', 'badage maeteuga isseoyo.', 'Trên sàn có thảm.', 'Hãy hứa sẽ TRẢI thảm'], 'gamsa'], ok: [0], h: 'Hứa sẽ trải thêm thảm lên sàn' },
      { learn: ['ihaehaeyo'] },
      { q: 'lp', w: 'ihaehaeyo' },
      { s: 'npc', w: 's_ihaehaejwo' },
      { q: 'build', w: 's_seullipeoreul', tiles: ['앞으로', '집에서', '슬리퍼를', '신을게요.'], extra: ['신었어요.'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '알림\n밤 10시부터 아침 7시까지 조용히 해 주세요.\n집 안에서는 슬리퍼를 신도록 하세요.', ch: ['Từ 10 giờ tối đến 7 giờ sáng hãy giữ yên lặng', 'Từ 7 giờ tối đến 10 giờ sáng hãy giữ yên lặng', 'Trong nhà không được đi dép', 'Hãy mở nhạc to buổi tối'], a: 0, vi: '밤 10시부터 아침 7시까지 조용히 = yên lặng từ 10 giờ tối đến 7 giờ sáng', pv: 'Thông báo. Từ 10 giờ tối đến 7 giờ sáng xin hãy giữ yên lặng. Trong nhà hãy đi dép.' },
      { q: 'mc', ins: 'Nghe: vì sao người này không ngủ được?', audio: '위층 아이들이 뛰어다니는 바람에 잠을 못 잤어요.', ch: ['Vì trẻ con tầng trên chạy nhảy', 'Vì tầng dưới bật nhạc to', 'Vì bị ốm', 'Vì uống cà phê'], a: 0, vi: '위층 아이들이 뛰어다니는 바람에 = vì trẻ con tầng trên chạy nhảy', pv: 'Vì trẻ con tầng trên chạy nhảy nên tôi không ngủ được.' },
      { q: 'type', w: 'iut' },
      { q: 'dict', w: 'balsori' },
      { s: 'npc', ko: '이사 온 걸 환영해요. 다음에 떡 가지고 올게요.', rom: 'isa on geol hwanyeonghaeyo. daeume tteok gajigo olgeyo.', vi: 'Chào mừng cháu chuyển đến. Lần sau bà sẽ mang bánh tteok sang.' },
      { r: [['감사합니다, 할머니. 안녕히 가세요!', 'gamsahamnida, halmeoni. annyeonghi gaseyo!', 'Cháu cảm ơn bà. Bà về ạ!'], ['안녕히 계세요.', 'annyeonghi gyeseyo.', 'Chào (người ở lại).', 'Bà là người ra về, bạn ở lại: 안녕히 가세요'], 'joesong'], ok: [0], h: 'Cảm ơn và chào bà ra về' }
    ]
  },

  parcel: {
    npc: 'taeyang',
    steps: [
      { s: 'npc', ko: '안녕하세요! 택배 기사예요. 혹시 이 아파트에 사세요?', rom: 'annyeonghaseyo! taekbae gisayeyo. hoksi i apateue saseyo?', vi: 'Chào bạn! Anh là người giao hàng. Bạn sống ở chung cư này à?' },
      { learn: ['taekbae', 'baedal'] },
      { q: 'lp', w: 'taekbae' },
      { q: 'rp', w: 'baedal' },
      { learn: ['dongho'] },
      { q: 'lv', w: 'dongho' },
      { s: 'npc', ko: '몇 동 몇 호세요?', rom: 'myeot dong myeot hoseyo?', vi: 'Bạn ở toà mấy, phòng mấy?' },
      { r: ['s_dongho', ['102층 1501호예요.', 'baegi cheung cheonobaegil hoyeyo.', 'Tầng 102, phòng 1501.', 'Toà nhà trong khu chung cư đếm bằng 동'], ['15층이에요.', 'sibo cheungieyo.', 'Tầng 15 ạ.', 'Anh hỏi toà (동) mấy, phòng (호) mấy']], ok: [0], h: 'Nói bạn ở toà 102, phòng 1501' },
      { s: 'npc', ko: '아, 1501호! 아까 문자 받았어요?', rom: 'a, cheonobaegil ho! akka munja badasseoyo?', vi: 'À, phòng 1501! Lúc nãy bạn nhận được tin nhắn chưa?' },
      { gram: 'g_dago' },
      { r: ['s_taekbaewatdago', ['택배가 온다고 문자가 왔어요.', 'taekbaega ondago munjaga wasseoyo.', 'Có tin nhắn báo là hàng sắp đến.', 'Hàng ĐÃ đến rồi: 왔다고'], ['택배가 왔어요?', 'taekbaega wasseoyo?', 'Hàng đến rồi à?', 'Hãy kể lại nội dung tin nhắn']], ok: [0], h: 'Kể lại: tin nhắn báo hàng đã đến' },
      { learn: ['bujaejung', 'gyeongbisil', 'matgyeoyo'] },
      { q: 'lp', w: 'bujaejung' },
      { q: 'lp', w: 'gyeongbisil' },
      { q: 'rp', w: 'matgyeoyo' },
      { s: 'npc', ko: '부재중이어서 경비실에 맡겼어요.', rom: 'bujaejungieoseo gyeongbisire matgyeosseoyo.', vi: 'Bạn vắng nhà nên anh gửi ở phòng bảo vệ rồi.' },
      { learn: ['munap'] },
      { q: 'lp', w: 'munap' },
      { r: ['s_daeumeneun', ['다음에는 문 앞에 있어요.', 'daeumeneun mun ape isseoyo.', 'Lần sau ở trước cửa.', 'Hãy nhờ: 놓아 주세요'], ['다음에는 경비실에 가세요.', 'daeumeneun gyeongbisire gaseyo.', 'Lần sau anh đi phòng bảo vệ đi.', 'Bạn muốn hàng để TRƯỚC CỬA']], ok: [0], h: 'Nhờ lần sau để hàng trước cửa' },
      { learn: ['baesong'] },
      { q: 'lp', w: 'baesong' },
      { s: 'npc', ko: '알겠어요. 다음 배송 때는 문 앞에 놓을게요.', rom: 'algesseoyo. daeum baesong ttaeneun mun ape noeulgeyo.', vi: 'Anh biết rồi. Lần giao sau anh sẽ để trước cửa.' },
      { gram: 'g_jamaja' },
      { s: 'npc', w: 's_dochakajamaja' },
      { learn: ['banpum'] },
      { q: 'lp', w: 'banpum' },
      { r: ['s_banpum', ['주문한 신발이 작아서 하나 더 사고 싶은데요.', 'jumunhan sinbari jagaseo hana deo sago sipeundeyo.', 'Giày em đặt bị chật nên em muốn mua thêm một đôi.', 'Bạn muốn TRẢ HÀNG'], ['주문한 신발이 커서 반품하고 싶은데요.', 'jumunhan sinbari keoseo banpumhago sipeundeyo.', 'Giày em đặt bị rộng nên em muốn trả hàng.', 'Giày bị CHẬT (작아서)']], ok: [0], h: 'Nói đôi giày đã đặt bị chật, bạn muốn trả hàng' },
      { s: 'npc', ko: '앱에서 반품을 신청하면 내일 가지러 올게요.', rom: 'aebeseo banpumeul sincheonghamyeon naeil gajireo olgeyo.', vi: 'Bạn đăng ký trả hàng trên ứng dụng thì mai anh sẽ đến lấy.' },
      { q: 'build', w: 's_dochakajamaja', tiles: ['도착하자마자', '문자', '보낼게요.'], extra: ['도착했자마자'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '배송 안내\n고객님의 택배가 오늘 오후 2시에 도착했습니다.\n부재중이어서 경비실에 맡겼습니다.', ch: ['Vắng nhà nên hàng được gửi ở phòng bảo vệ', 'Hàng được để trước cửa', 'Hàng sẽ đến lúc 2 giờ chiều mai', 'Hàng đã bị trả lại'], a: 0, vi: '부재중이어서 경비실에 맡겼습니다 = vì vắng nhà nên đã gửi ở phòng bảo vệ', pv: 'Thông báo giao hàng. Hàng của quý khách đã đến lúc 2 giờ chiều nay. Vì quý khách vắng nhà nên chúng tôi đã gửi ở phòng bảo vệ.' },
      { q: 'mc', ins: 'Nghe: bạn của người này nói gì?', audio: '친구가 내일 우리 집에 온다고 했어요.', ch: ['Mai sẽ đến nhà', 'Hôm qua đã đến nhà', 'Mai không đến được', 'Đang ở nhà'], a: 0, vi: '내일 우리 집에 온다고 했어요 = (bạn) nói là mai sẽ đến nhà', pv: 'Bạn tôi nói là mai sẽ đến nhà tôi.' },
      { q: 'type', w: 'taekbae' },
      { q: 'dict', w: 'gyeongbisil' },
      { s: 'npc', ko: '그럼 좋은 하루 보내세요!', rom: 'geureom joeun haru bonaeseyo!', vi: 'Vậy chúc bạn một ngày tốt lành!' },
      { r: [['감사합니다. 수고하세요!', 'gamsahamnida. sugohaseyo!', 'Cảm ơn anh. Anh làm việc vui nhé!'], ['네, 택배예요.', 'ne, taekbaeyeyo.', 'Vâng, là hàng chuyển phát.', 'Hãy cảm ơn anh'], 'joesong'], ok: [0], h: 'Cảm ơn anh và chào' }
    ]
  }
});

Object.assign(GRAMMAR, {
  g_gedoe: {
    r: 'apt', title: '-게 됐어요', mean: 'thành ra …, được / phải … (do hoàn cảnh, không do mình chọn)',
    rows: [['일산으로 이사하게 됐어요', 'ilsaneuro isahage dwaesseoyo', 'Tôi phải chuyển đến Ilsan (vì hoàn cảnh)'], ['한국 회사에서 일하게 됐어요', 'hanguk hoesaeseo ilhage dwaesseoyo', 'Tôi được làm ở công ty Hàn Quốc'], ['김치를 잘 먹게 됐어요', 'gimchireul jal meokge dwaesseoyo', 'Giờ tôi đã ăn được kimchi (trước thì không)'], ['그 사람을 좋아하게 됐어요', 'geu sarameul joahage dwaesseoyo', 'Tôi đã thích người đó lúc nào không hay'], ['어떻게 오게 됐어요?', 'eotteoke oge dwaesseoyo?', 'Sao bạn lại đến đây?']],
    text: 'Bỏ 다 của động từ rồi thêm 게 됐어요, không cần nhìn phụ âm cuối: 이사하다 → 이사하게 됐어요, 먹다 → 먹게 됐어요. Dùng khi một việc thay đổi do hoàn cảnh, do người khác quyết định hay tự nhiên mà thành, không phải mình chủ động chọn. Khác -기로 했어요 đã học: -기로 했어요 là mình quyết định, -게 됐어요 là “thành ra như vậy”. Chuyện sắp tới: -게 될 거예요.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '아버지 일 때문에 한국에서 (  ) 됐어요.', ch: ['살게', '살기로', '살아서', '살고'], a: 0, vi: 'Do hoàn cảnh → -게 됐어요', pv: 'Vì công việc của bố nên tôi (  ) ở Hàn Quốc.', chv: ['thành ra sống', 'sai: -기로 đi với 했어요', 'sống rồi nên', 'sống và'] },
      { ins: '“Tôi được nhận vào làm ở công ty này” nói thế nào?', ch: ['이 회사에서 일하게 됐어요.', '이 회사에서 일하기 됐어요.', '이 회사에서 일하게 했어요.', '이 회사에서 일하러 됐어요.'], a: 0, vi: 'Gốc động từ + 게 됐어요', chv: ['Tôi được làm ở công ty này.', 'sai: phải là 게', 'Tôi bắt (ai đó) làm ở công ty này.', 'sai'] }
    ]
  },
  g_noh: {
    r: 'apt', title: '-아/어 놓았어요', mean: 'làm sẵn (để chuẩn bị), làm rồi để đó',
    rows: [['짐을 미리 싸 놓았어요', 'jimeul miri ssa noasseoyo', 'Đã đóng gói đồ sẵn'], ['음식을 만들어 놓았어요', 'eumsigeul mandeureo noasseoyo', 'Đã nấu sẵn đồ ăn'], ['창문을 열어 놓았어요', 'changmuneul yeoreo noasseoyo', 'Đã mở sẵn cửa sổ (để đó)'], ['표를 예약해 놓았어요', 'pyoreul yeyakae noasseoyo', 'Đã đặt vé sẵn'], ['물을 받아 놓으세요', 'mureul bada noeuseyo', 'Hãy hứng nước để sẵn']],
    text: 'Động từ đổi như -아/어요, bỏ 요 rồi thêm 놓았어요 (nói nhanh: 놨어요): 싸다 → 싸 놓았어요, 만들다 → 만들어 놓았어요. Nghĩa là làm xong một việc rồi giữ nguyên kết quả để dùng sau, thường là chuẩn bị trước. Nhờ người khác: -아/어 놓으세요. Gần với -아/어 있어요 đã học: -아/어 있어요 tả trạng thái (cửa đang mở), -아/어 놓았어요 nói ai đó đã cố ý làm sẵn (tôi mở cửa sẵn rồi).',
    drill: [
      { ins: 'Chọn từ đúng', ko: '손님이 오니까 과일을 미리 (  ) 놓았어요.', ch: ['씻어', '씻고', '씻으면', '씻게'], a: 0, vi: '씻다 → 씻어 놓았어요', pv: 'Khách sắp đến nên tôi đã (  ) trái cây sẵn.', chv: ['rửa', 'rửa và', 'nếu rửa', 'để rửa'] },
      { ins: 'Bạn đã đặt nhà hàng từ trước. Bạn nói:', ch: ['식당을 예약해 놓았어요.', '식당을 예약해 있어요.', '식당을 예약하게 됐어요.', '식당을 예약해 버렸어요.'], a: 0, vi: 'Cố ý làm sẵn → -아/어 놓았어요', chv: ['Tôi đã đặt nhà hàng sẵn rồi.', 'sai: 예약하다 có tân ngữ, dùng 놓았어요', 'Thành ra tôi phải đặt nhà hàng.', 'Tôi lỡ đặt nhà hàng mất rồi.'] }
    ]
  },
  g_beorida: {
    r: 'apt', title: '-아/어 버렸어요', mean: '… mất rồi, … hết rồi (xong hẳn, thường kèm tiếc nuối)',
    rows: [['보일러가 꺼져 버렸어요', 'boilleoga kkeojyeo beoryeosseoyo', 'Nồi hơi tắt ngấm mất rồi'], ['케이크를 다 먹어 버렸어요', 'keikeureul da meogeo beoryeosseoyo', 'Ăn sạch bánh mất rồi'], ['버스가 떠나 버렸어요', 'beoseuga tteona beoryeosseoyo', 'Xe buýt chạy mất rồi'], ['비밀번호를 잊어버렸어요', 'bimilbeonhoreul ijeobeoryeosseoyo', 'Quên béng mật khẩu rồi'], ['숙제를 다 끝내 버렸어요', 'sukjereul da kkeunnae beoryeosseoyo', 'Làm xong hẳn bài tập rồi (nhẹ cả người)']],
    text: 'Động từ đổi như -아/어요, bỏ 요 rồi thêm 버렸어요: 꺼지다 → 꺼져 버렸어요, 먹다 → 먹어 버렸어요. Nói việc đã xong hẳn, không quay lại được. Thường mang ý tiếc hay bất ngờ (xe chạy mất rồi), có khi là nhẹ nhõm vì xong việc. 잃어버렸어요 (làm mất) và 잊어버렸어요 (quên mất) mà bạn đã gặp cũng từ đuôi này mà ra.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '늦게 가서 기차가 벌써 (  ) 버렸어요.', ch: ['떠나', '떠나고', '떠날', '떠나서'], a: 0, vi: '떠나다 → 떠나 버렸어요', pv: 'Đi muộn nên tàu đã (  ) mất rồi.', chv: ['rời đi', 'rời đi và', 'sẽ rời', 'rời rồi nên'] },
      { ins: 'Em bạn ăn hết bánh của bạn. Bạn nói:', ch: ['동생이 제 빵을 다 먹어 버렸어요.', '동생이 제 빵을 다 먹어 놓았어요.', '동생이 제 빵을 다 먹게 됐어요.', '동생이 제 빵을 다 먹어 있어요.'], a: 0, vi: 'Xong hẳn, tiếc → -아/어 버렸어요', chv: ['Em tôi ăn sạch bánh của tôi mất rồi.', 'Em tôi ăn sẵn bánh để đó. (sai nghĩa)', 'Thành ra em tôi ăn hết bánh.', 'sai'] }
    ]
  },
  g_dorok: {
    r: 'apt', title: '-도록 하세요 / -도록 할게요', mean: 'hãy (cố) … nhé / tôi sẽ (cố) …',
    rows: [['기사님이 내일 방문하도록 할게요', 'gisanimi naeil bangmunhadorok halgeyo', 'Mai tôi sẽ cho thợ đến'], ['그 시간에 집에 있도록 할게요', 'geu sigane jibe itdorok halgeyo', 'Lúc đó tôi sẽ cố ở nhà'], ['안내문을 꼭 읽도록 하세요', 'annaemuneul kkok ikdorok haseyo', 'Nhớ đọc thông báo nhé'], ['늦지 않도록 하세요', 'neutji antorok haseyo', 'Cố đừng đến muộn nhé'], ['약을 잘 먹도록 하세요', 'yageul jal meokdorok haseyo', 'Nhớ uống thuốc đều nhé']],
    text: 'Bỏ 다 rồi thêm 도록 하세요 hoặc 도록 할게요, không cần nhìn phụ âm cuối: 읽다 → 읽도록 하세요, 있다 → 있도록 할게요. -도록 하세요 là lời dặn, lời khuyên lịch sự (trang trọng hơn -(으)세요), hay gặp trong thông báo, lời bác sĩ, thầy cô. -도록 할게요 là hứa sẽ cố làm (trang trọng hơn -(으)ㄹ게요). Dặn đừng làm: -지 않도록 하세요.',
    drill: [
      { ins: 'Bác sĩ dặn: “Nhớ uống thuốc sau bữa ăn nhé.” Câu nào đúng?', ch: ['식사 후에 약을 먹도록 하세요.', '식사 후에 약을 먹도록 할게요.', '식사 후에 약을 먹어 버리세요.', '식사 후에 약을 먹게 됐어요.'], a: 0, vi: 'Dặn người khác → -도록 하세요', chv: ['Nhớ uống thuốc sau bữa ăn nhé.', 'Tôi sẽ uống thuốc sau bữa ăn. (người hứa nói)', 'sai nghĩa', 'Thành ra uống thuốc sau bữa ăn.'] },
      { ins: 'Thầy dặn mai đến sớm. Bạn hứa:', ch: ['내일 일찍 오도록 할게요.', '내일 일찍 오도록 하세요.', '내일 일찍 왔도록 해요.', '내일 일찍 오게 됐어요.'], a: 0, vi: 'Mình hứa → -도록 할게요', chv: ['Mai em sẽ cố đến sớm.', 'Mai hãy đến sớm nhé. (dặn người khác)', 'sai: không chia thì trước 도록', 'Thành ra mai đến sớm.'] }
    ]
  },
  g_baram: {
    r: 'apt', title: '-는 바람에', mean: 'vì … nên (gây ra kết quả không hay)',
    rows: [['친구들이 놀러 오는 바람에 시끄러웠어요', 'chingudeuri nolleo oneun barame sikkeureowosseoyo', 'Bạn bè đến chơi nên hơi ồn'], ['늦잠을 자는 바람에 지각했어요', 'neutjameul janeun barame jigakaesseoyo', 'Ngủ quên nên tôi đi muộn'], ['비가 오는 바람에 옷이 젖었어요', 'biga oneun barame osi jeojeosseoyo', 'Trời mưa nên áo bị ướt'], ['보일러가 고장 나는 바람에 추웠어요', 'boilleoga gojang naneun barame chuwosseoyo', 'Nồi hơi hỏng nên bị lạnh'], ['휴대폰을 떨어뜨리는 바람에 화면이 깨졌어요', 'hyudaeponeul tteoreotteurineun barame hwamyeoni kkaejyeosseoyo', 'Làm rơi điện thoại nên vỡ màn hình']],
    text: 'Gắn 는 바람에 vào gốc động từ, không đổi theo thì: 오다 → 오는 바람에, 자다 → 자는 바람에 (kể chuyện quá khứ vẫn dùng 는). Vế sau là kết quả không mong muốn, thường ở quá khứ (-았/었어요). Không dùng với tính từ, và vế sau không được là lời rủ hay lời dặn. Khác -아/어서 đã học: -아/어서 nói lý do chung, -는 바람에 nhấn mạnh một chuyện bất ngờ gây ra rắc rối, hay dùng để giải thích, xin lỗi.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '버스를 (  ) 바람에 회사에 늦었어요.', ch: ['놓치는', '놓친', '놓쳐서', '놓치고'], a: 0, vi: 'Luôn là 는 바람에', pv: 'Vì (  ) xe buýt nên tôi đến công ty muộn.', chv: ['lỡ', 'sai: luôn là 는 바람에', 'lỡ nên', 'lỡ và'] },
      { ins: 'Câu nào dùng -는 바람에 đúng?', ch: ['길이 막히는 바람에 늦었어요.', '날씨가 좋는 바람에 산책했어요.', '배가 고프는 바람에 밥을 먹읍시다.', '길이 막히는 바람에 빨리 오세요.'], a: 0, vi: 'Động từ + 는 바람에 + kết quả không hay (quá khứ)', chv: ['Tắc đường nên tôi đến muộn.', 'sai: không dùng với tính từ', 'sai: tính từ, vế sau là lời rủ', 'sai: vế sau là lời dặn'] }
    ]
  },
  g_geodeun: {
    r: 'apt', title: '-거든요', mean: 'vì … mà (thêm lý do người nghe chưa biết)',
    rows: [['제가 밤에 일찍 자거든요', 'jega bame iljjik jageodeunyo', 'Vì bà ngủ sớm mà'], ['내일 시험이 있거든요', 'naeil siheomi itgeodeunyo', 'Vì mai tôi có bài thi'], ['어제 이사했거든요', 'eoje isahaetgeodeunyo', 'Vì hôm qua tôi mới chuyển nhà ấy'], ['이 집 음식이 정말 맛있거든요', 'i jip eumsigi jeongmal masitgeodeunyo', 'Vì quán này ngon lắm cơ'], ['제가 고양이를 좋아하거든요', 'jega goyangireul joahageodeunyo', 'Vì tôi thích mèo mà']],
    text: 'Bỏ 다 rồi thêm 거든요, động từ hay tính từ đều vậy: 자다 → 자거든요, 있다 → 있거든요; quá khứ: 했거든요. Danh từ: (이)거든요. Nói sau câu chính để thêm lý do mà người nghe chưa biết, giọng thân mật, tự nhiên. Không dùng để hỏi. Khác -(으)니까 đã học: -(으)니까 nối hai vế trong một câu, -거든요 đứng cuối một câu riêng để giải thích.',
    drill: [
      { ins: 'Bạn từ chối đi xem phim. Chọn câu đúng', ko: '가: 오늘 같이 영화 볼까요?\n나: 미안해요. 오늘은 (  ).', ch: ['일이 많거든요', '일이 많을까요?', '일이 많게 됐어요', '일이 많아 버렸어요'], a: 0, vi: 'Giải thích lý do → -거든요', pv: 'A: Hôm nay đi xem phim cùng nhé?  B: Xin lỗi. Hôm nay (  ).', chv: ['vì tôi nhiều việc mà', 'nhiều việc không nhỉ?', 'thành ra nhiều việc', 'sai'] },
      { ins: 'Chọn từ đúng', ko: '가: 왜 그렇게 한국어를 열심히 공부해요?\n나: 내년에 한국 회사에 (  ).', ch: ['취직하고 싶거든요', '취직하고 싶었어요?', '취직하고 싶도록 해요', '취직하고 싶는 바람에'], a: 0, vi: 'Thêm lý do → -거든요', pv: 'A: Sao bạn học tiếng Hàn chăm thế?  B: (  ) vào công ty Hàn Quốc năm sau.', chv: ['Vì tôi muốn làm', 'Bạn đã muốn làm à?', 'sai', 'sai'] }
    ]
  },
  g_dago: {
    r: 'apt', title: '-다고 했어요 / -(이)라고 했어요', mean: '(ai đó) nói là …, nghe nói …',
    rows: [['택배가 왔다고 문자가 왔어요', 'taekbaega watdago munjaga wasseoyo', 'Có tin nhắn báo là hàng đến rồi'], ['친구가 내일 온다고 했어요', 'chinguga naeil ondago haesseoyo', 'Bạn nói là mai sẽ đến'], ['날씨가 춥다고 했어요', 'nalssiga chupdago haesseoyo', '(Họ) nói là trời lạnh'], ['지금 밥을 먹는다고 했어요', 'jigeum babeul meongneundago haesseoyo', '(Anh ấy) nói là đang ăn cơm'], ['저 사람이 선생님이라고 했어요', 'jeo sarami seonsaengnimirago haesseoyo', '(Họ) nói người kia là thầy giáo']],
    text: 'Kể lại lời người khác. Quá khứ: -았/었다고 (오다 → 왔다고). Hiện tại với động từ: không có phụ âm cuối thêm ㄴ다고 (오다 → 온다고), có phụ âm cuối thêm 는다고 (먹다 → 먹는다고). Tính từ: giữ nguyên + 다고 (춥다 → 춥다고). Danh từ: (이)라고 (선생님이라고). Sau đó là 했어요 (nói), 들었어요 (nghe) hoặc 문자가 왔어요 (có tin nhắn).',
    drill: [
      { ins: 'Chọn từ đúng', ko: '수진 씨가 오늘 바빠서 못 (  ) 했어요.', ch: ['온다고', '오다고', '오는다고', '오라고'], a: 0, vi: '오 không có phụ âm cuối → 온다고', pv: 'Sujin nói hôm nay bận nên không (  ) được.', chv: ['đến (nói là)', 'sai: động từ cần ㄴ', 'sai: 오 không có phụ âm cuối → 온다고', '(bảo người khác) hãy đến'] },
      { ins: 'Dự báo nói mai trời mưa. Bạn kể lại:', ch: ['내일 비가 온다고 했어요.', '내일 비가 오다고 했어요.', '내일 비가 왔다고 했어요.', '내일 비가 오라고 했어요.'], a: 0, vi: 'Chuyện sắp tới, động từ → ㄴ다고', chv: ['Nghe nói mai trời mưa.', 'sai', 'Nghe nói mai trời đã mưa. (sai thì)', 'sai nghĩa'] }
    ]
  },
  g_jamaja: {
    r: 'apt', title: '-자마자', mean: 'vừa … là … ngay',
    rows: [['도착하자마자 문자 보낼게요', 'dochakajamaja munja bonaelgeyo', 'Vừa đến nơi là tôi nhắn tin ngay'], ['집에 오자마자 잤어요', 'jibe ojamaja jasseoyo', 'Vừa về nhà là ngủ luôn'], ['수업이 끝나자마자 나갔어요', 'sueobi kkeunnajamaja nagasseoyo', 'Vừa tan học là ra ngoài ngay'], ['이사하자마자 집들이를 했어요', 'isahajamaja jipdeurireul haesseoyo', 'Vừa chuyển nhà là làm tân gia ngay'], ['일어나자마자 물을 마셔요', 'ireonajamaja mureul masyeoyo', 'Vừa thức dậy là uống nước']],
    text: 'Bỏ 다 rồi thêm 자마자, không cần nhìn phụ âm cuối và không chia thì: 도착하다 → 도착하자마자, 먹다 → 먹자마자. Thì của cả câu nằm ở vế sau (잤어요, 보낼게요). Hai việc xảy ra liền nhau, gần như không có khoảng cách. Khác -(으)ㄴ 후에 đã học: -(으)ㄴ 후에 chỉ là sau đó, -자마자 là ngay lập tức.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '시험이 (  ) 친구들하고 놀러 갔어요.', ch: ['끝나자마자', '끝났자마자', '끝나도록', '끝나 놓았어요'], a: 0, vi: 'Không chia thì trước 자마자', pv: 'Thi (  ) là tôi đi chơi với các bạn ngay.', chv: ['vừa xong', 'sai: không chia thì trước 자마자', 'để xong', 'sai'] },
      { ins: '“Vừa về đến nhà là tôi tắm ngay” nói thế nào?', ch: ['집에 오자마자 샤워했어요.', '집에 왔자마자 샤워했어요.', '집에 오자마자 샤워하자마자.', '집에 오는 바람에 샤워했어요.'], a: 0, vi: 'Gốc động từ + 자마자, thì ở vế sau', chv: ['Vừa về nhà là tôi tắm ngay.', 'sai: không chia thì trước 자마자', 'sai', 'sai: -는 바람에 dùng cho kết quả không hay'] }
    ]
  }
});

TESTS.apt = [
  { sec: 'nghe', audio: '일산에는 왜 이사했어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['회사 때문에 이사하게 됐어요.', '이사는 다음 주예요.', '네, 이사했어요.', '일산에 살아요.'], a: 0, vi: 'Hỏi 왜 (vì sao) → trả lời lý do.', pv: 'Sao bạn chuyển đến Ilsan?', chv: ['Vì công ty nên tôi phải chuyển.', 'Tuần sau chuyển nhà.', 'Vâng, tôi chuyển rồi.', 'Tôi sống ở Ilsan.'] },
  { sec: 'nghe', audio: '보일러가 언제 고장 났어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['어젯밤에 갑자기 꺼져 버렸어요.', '보일러가 커요.', '관리사무소에 있어요.', '기사님이에요.'], a: 0, vi: 'Hỏi 언제 → trả lời thời gian.', pv: 'Nồi hơi hỏng lúc nào?', chv: ['Đêm qua tự nhiên tắt ngấm.', 'Nồi hơi to.', 'Ở văn phòng ban quản lý.', 'Là thợ.'] },
  { sec: 'nghe', audio: '어제 왜 그렇게 시끄러웠어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['손님이 오는 바람에 그랬어요. 죄송해요.', '네, 조용해요.', '아래층에 살아요.', '내일 시끄러울 거예요.'], a: 0, vi: 'Hỏi lý do ồn → giải thích và xin lỗi.', pv: 'Hôm qua sao ồn thế?', chv: ['Vì có khách đến nên vậy ạ. Xin lỗi.', 'Vâng, yên tĩnh.', 'Tôi sống ở tầng dưới.', 'Mai sẽ ồn.'] },
  { sec: 'nghe', audio: '택배를 어디에 놓을까요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['문 앞에 놓아 주세요.', '택배가 왔어요.', '네, 놓았어요.', '택배 기사예요.'], a: 0, vi: 'Hỏi để ở đâu → nói chỗ để.', pv: 'Để hàng ở đâu ạ?', chv: ['Để trước cửa giúp tôi.', 'Hàng đến rồi.', 'Vâng, tôi để rồi.', 'Là người giao hàng.'] },
  { sec: 'nghe', audio: '몇 동 몇 호세요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['105동 802호예요.', '8층이에요.', '네 명이에요.', '두 시예요.'], a: 0, vi: '몇 동 몇 호 = toà mấy phòng mấy.', pv: 'Bạn ở toà mấy phòng mấy?', chv: ['Toà 105, phòng 802.', 'Tầng 8.', 'Bốn người.', 'Hai giờ.'] },
  { sec: 'nghe', audio: '다음 주 화요일에 엘리베이터를 점검한다고 해요. 그래서 그날은 계단을 이용해야 돼요.', ins: 'Tuần sau có chuyện gì?', ch: ['Thứ Ba kiểm tra thang máy, phải đi cầu thang', 'Thứ Năm kiểm tra nồi hơi', 'Lắp thang máy mới', 'Sửa cầu thang bộ'], a: 0, vi: '화요일에 엘리베이터를 점검한다고 해요 = nghe nói thứ Ba kiểm tra thang máy', pv: 'Nghe nói thứ Ba tuần sau sẽ kiểm tra thang máy. Vì vậy hôm đó phải đi cầu thang bộ.' },
  { sec: 'đọc', ko: '관리사무소 안내\n이번 주 토요일 오전에 물이 안 나옵니다.\n물을 미리 받아 놓도록 하세요.', ins: 'Câu nào đúng?', ch: ['Sáng thứ Bảy mất nước, hãy hứng nước sẵn', 'Chiều thứ Bảy mất điện', 'Thứ Bảy kiểm tra gas', 'Hãy tắt nồi hơi'], a: 0, vi: '물이 안 나옵니다 = không có nước; 받아 놓도록 하세요 = hãy hứng sẵn.', pv: 'Thông báo của ban quản lý. Sáng thứ Bảy tuần này sẽ không có nước. Hãy hứng nước để sẵn.' },
  { sec: 'đọc', ko: '가: 왜 늦었어요?\n나: 늦잠을 자는 (    ) 버스를 놓쳤어요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['바람에', '자마자', '거든요', '도록'], a: 0, vi: 'Lý do gây kết quả không hay → -는 바람에.', pv: 'A: Sao bạn đến muộn?  B: Tôi ngủ quên (  ) lỡ xe buýt.', chv: ['nên (kết quả không hay)', 'vừa … là', 'vì … mà (cuối câu)', 'để'] },
  { sec: 'đọc', ko: '가: 왜 매일 일찍 자요?\n나: 아침 여섯 시에 (    ).', ins: 'Chọn từ điền vào chỗ trống.', ch: ['일어나거든요', '일어나자마자', '일어나도록', '일어나 버렸어요'], a: 0, vi: 'Thêm lý do ở cuối câu → -거든요.', pv: 'A: Sao ngày nào bạn cũng ngủ sớm?  B: (  ) lúc 6 giờ sáng.', chv: ['Vì tôi dậy', 'vừa dậy là', 'để dậy', 'lỡ dậy mất rồi'] },
  { sec: 'đọc', ko: '저는 작년에 회사 때문에 일산으로 이사하게 됐어요. 이사하자마자 이웃들을 초대해서 집들이를 했어요.', ins: 'Câu nào đúng?', ch: ['Vừa chuyển đến là mời hàng xóm làm tân gia', 'Chuyển đến Ilsan vì trường học', 'Làm tân gia một năm sau', 'Không mời hàng xóm'], a: 0, vi: '이사하자마자 … 집들이를 했어요 = vừa chuyển đến là làm tân gia.', pv: 'Năm ngoái vì công ty mà tôi phải chuyển đến Ilsan. Vừa chuyển đến là tôi mời hàng xóm làm tiệc tân gia.' }
];

Object.assign(NPCS, {
  seokjin: { name: 'Anh Seokjin', ko: '이삿짐센터 직원 석진', topic: 'moving' },
  bora: { name: 'Chị Bora', ko: '관리사무소 직원 보라', topic: 'repair' },
  chagran: { name: 'Bà Cha', ko: '아래층 할머니 차', topic: 'noise' },
  taeyang: { name: 'Anh Taeyang', ko: '택배 기사 태양', topic: 'parcel' },
  na: { name: 'Cô Na', ko: '관리소장 나', topic: 'test' }
});

QUEST.done_ski = { text: 'Đi xe buýt về Ilsan để học vùng 2 của TOPIK 2', npc: null };
Object.assign(QUEST, {
  moving: { text: 'Chuyển đồ vào nhà mới với anh Seokjin bên công ty chuyển nhà', npc: 'seokjin' },
  repair: { text: 'Báo nồi hơi hỏng với chị Bora ở văn phòng ban quản lý', npc: 'bora' },
  noise: { text: 'Nói chuyện với bà Cha ở tầng dưới', npc: 'chagran' },
  parcel: { text: 'Hỏi anh Taeyang giao hàng về bưu kiện của bạn', npc: 'taeyang' },
  test_apt: { text: 'Thi thử với cô Na, trưởng ban quản lý, ở vườn hoa phía đông', npc: 'na' },
  done_apt: { text: 'Vùng tiếp theo của TOPIK 2 sẽ mở ở bản sau. Ôn từ và ngữ pháp trong Sổ từ nhé', npc: null }
});

TEST_INTRO.apt = [
  { s: 'npc', ko: '어서 와요. 저는 이 아파트 관리소장이에요.', rom: 'eoseo wayo. jeoneun i apateu gwallisojangieyo.', vi: 'Chào bạn. Cô là trưởng ban quản lý khu chung cư này.' },
  { s: 'npc', ko: '토픽 2급 두 번째 시험이에요. 잘 들어 보세요!', rom: 'topik igeup du beonjjae siheomieyo. jal deureo boseyo!', vi: 'Đây là bài thi thứ hai của TOPIK cấp 2. Nghe thật kỹ nhé! 6 câu nghe, 4 câu đọc, giống đề TOPIK I.' }
];
