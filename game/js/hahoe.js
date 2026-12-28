// Hàn Du Ký — Vùng 20: Làng Hahoe (Andong) (TOPIK 3, vùng 5). Tết Trung thu Chuseok, phép lịch sự và khác biệt văn hoá, múa mặt nạ, khám Đông y
REGIONS.hahoe = { n: 20, lv: 3, name: 'Làng Hahoe', ko: '안동 하회마을', short: 'Hahoe', topics: ['chuseok', 'etiquette', 'maskdance', 'herbal'], test: 'ferryjang', explore: 'hahoevillage', spawn: [130, 640] };
REGION_ORDER.push('hahoe');
Object.assign(TOPIC_NAME, { chuseok: 'Tết Trung thu Chuseok', etiquette: 'Lễ nghi và khác biệt văn hoá', maskdance: 'Múa mặt nạ Hahoe', herbal: 'Khám Đông y', hahoevillage: 'Khám phá Hahoe' });
Object.assign(TOPIC_KO, { chuseok: '추석', etiquette: '예절과 문화 차이', maskdance: '하회탈춤', herbal: '한의원', hahoevillage: '하회마을' });

Object.assign(W, {
  // ── Tết Trung thu Chuseok ──
  gwiseonggil: { ko: '귀성길', rom: 'gwiseonggil', vi: 'Đường về quê (dịp lễ Tết)', t: 'chuseok', ic: 'i:homeroad' },
  charye: { ko: '차례', rom: 'charye', vi: 'Lễ cúng tổ tiên sáng ngày Chuseok, Seollal (차례를 지내다 = làm lễ cúng)', t: 'chuseok', ic: 'i:ancestral' },
  seongmyo: { ko: '성묘', rom: 'seongmyo', vi: 'Việc đi tảo mộ, thăm mộ tổ tiên (성묘하다)', t: 'chuseok', ic: 'i:gravevisit' },
  chincheok: { ko: '친척', rom: 'chincheok', vi: 'Họ hàng', t: 'chuseok', ic: 'i:relatives' },
  bitda: { ko: '빚다', rom: 'bitda', vi: 'Nặn (bánh) bằng tay (송편을 빚다 = nặn bánh songpyeon)', t: 'chuseok', ic: 'i:shapedough' },
  boreumdal: { ko: '보름달', rom: 'boreumdal', vi: 'Trăng rằm, trăng tròn', t: 'chuseok', ic: 'i:roundmoon' },
  sowonbilda: { ko: '소원을 빌다', rom: 'sowoneul bilda', vi: 'Ước một điều ước (소원 = điều ước)', t: 'chuseok', ic: 'i:makewish' },
  deokdam: { ko: '덕담', rom: 'deokdam', vi: 'Lời chúc tốt đẹp (người lớn nói với con cháu dịp lễ)', t: 'chuseok', ic: 'i:blessing' },
  pungseong: { ko: '풍성하다', rom: 'pungseonghada', vi: 'Đầy đủ, sung túc, phong phú', t: 'chuseok', ic: 'i:plenty' },
  s_chuseok: { ko: '추석에는 온 가족이 고향에 모여서 차례를 지내요.', rom: 'chuseogeneun on gajogi gohyange moyeoseo charyereul jinaeyo.', vi: 'Vào Chuseok cả nhà tụ họp ở quê và làm lễ cúng tổ tiên.', t: 'chuseok' },
  s_jago: { ko: '할머니께서 같이 송편을 빚자고 하셨어요.', rom: 'halmeonikkeseo gachi songpyeoneul bitjago hasyeosseoyo.', vi: 'Bà rủ (chúng tôi) cùng nặn bánh songpyeon.', t: 'chuseok' },
  s_jago2: { ko: '손녀분이 저녁에 같이 보름달을 보러 가자고 했어요.', rom: 'sonnyeobuni jeonyeoge gachi boreumdareul boreo gajago haesseoyo.', vi: 'Cháu gái bà rủ tối nay cùng đi ngắm trăng rằm ạ.', t: 'chuseok' },
  s_saie: { ko: '어른들이 차례를 준비하는 사이에 아이들은 마당에서 놀았어요.', rom: 'eoreundeuri charyereul junbihaneun saie aideureun madangeseo norasseoyo.', vi: 'Trong lúc người lớn chuẩn bị lễ cúng thì bọn trẻ chơi ngoài sân.', t: 'chuseok' },
  s_saie2: { ko: '잠깐 자는 사이에 고속도로가 다 막혔어요.', rom: 'jamkkan janeun saie gosokdoroga da makyeosseoyo.', vi: 'Tôi chỉ ngủ một lát mà đường cao tốc đã tắc hết.', t: 'chuseok' },
  s_gwiseong: { ko: '귀성길이 막혀서 서울에서 여기까지 여섯 시간이나 걸렸어요.', rom: 'gwiseonggiri makyeoseo seoureseo yeogikkaji yeoseot siganina geollyeosseoyo.', vi: 'Đường về quê tắc nên từ Seoul về đây mất tận sáu tiếng.', t: 'chuseok' },

  // ── Lễ nghi và khác biệt văn hoá ──
  yejeol: { ko: '예절', rom: 'yejeol', vi: 'Phép lịch sự, lễ nghi', t: 'etiquette', ic: 'i:manners' },
  useoreun: { ko: '웃어른', rom: 'useoreun', vi: 'Người bề trên, người lớn tuổi (trong nhà, trong làng)', t: 'etiquette', ic: 'i:elder' },
  gongson: { ko: '공손하다', rom: 'gongsonhada', vi: 'Lễ phép, cung kính', t: 'etiquette', ic: 'i:polite' },
  murye: { ko: '무례하다', rom: 'muryehada', vi: 'Vô lễ, bất lịch sự', t: 'etiquette', ic: 'i:rude' },
  eosaek: { ko: '어색하다', rom: 'eosaekada', vi: 'Ngượng ngùng, lúng túng; gượng gạo', t: 'etiquette', ic: 'i:awkward' },
  munhwachai: { ko: '문화 차이', rom: 'munhwa chai', vi: 'Khác biệt văn hoá (차이 = sự khác biệt)', t: 'etiquette', ic: 'i:culturegap' },
  gogaesugida: { ko: '고개를 숙이다', rom: 'gogaereul sugida', vi: 'Cúi đầu (khi chào, để tỏ lòng kính trọng)', t: 'etiquette', ic: 'i:bowhead' },
  gogaedollida: { ko: '고개를 돌리다', rom: 'gogaereul dollida', vi: 'Quay mặt sang bên (khi uống rượu trước người lớn)', t: 'etiquette', ic: 'i:turnaway' },
  gwanseup: { ko: '관습', rom: 'gwanseup', vi: 'Phong tục, tập quán', t: 'etiquette', ic: 'i:custom' },
  s_yejeol: { ko: '한국에서는 웃어른 앞에서 술을 마실 때 고개를 돌리고 마셔요.', rom: 'hangugeseoneun useoreun apeseo sureul masil ttae gogaereul dolligo masyeoyo.', vi: 'Ở Hàn Quốc, khi uống rượu trước mặt người lớn thì quay mặt sang bên mà uống.', t: 'etiquette' },
  s_banmyeon: { ko: '한국에서는 밥그릇을 들지 않고 먹는 반면에 베트남에서는 밥그릇을 들고 먹어요.', rom: 'hangugeseoneun bapgeureuseul deulji anko meongneun banmyeone beteunameseoneun bapgeureuseul deulgo meogeoyo.', vi: 'Ở Hàn Quốc người ta ăn mà không bưng bát cơm lên, ngược lại ở Việt Nam thì bưng bát lên ăn.', t: 'etiquette' },
  s_banmyeon2: { ko: '한옥은 여름에 시원한 반면에 겨울에는 좀 추워요.', rom: 'hanogeun yeoreume siwonhan banmyeone gyeoureneun jom chuwoyo.', vi: 'Nhà hanok mùa hè mát, ngược lại mùa đông hơi lạnh.', t: 'etiquette' },
  s_geolyo: { ko: '처음에는 좀 어색해도 금방 친해질걸요.', rom: 'cheoeumeneun jom eosaekaedo geumbang chinhaejilgeollyo.', vi: 'Lúc đầu có hơi ngượng nhưng chắc sẽ nhanh thân thôi ạ.', t: 'etiquette' },
  s_geolyo2: { ko: '아까 탈춤 공연을 보러 갔으니까 지금 공연장에 있을걸요.', rom: 'akka talchum gongyeoneul boreo gasseunikka jigeum gongyeonjange isseulgeollyo.', vi: 'Lúc nãy cậu ấy đi xem múa mặt nạ nên chắc giờ đang ở sân diễn ạ.', t: 'etiquette' },
  s_murye: { ko: '한국에서는 처음 만난 사람에게 나이를 물어보는 게 무례한 일이 아니에요.', rom: 'hangugeseoneun cheoeum mannan saramege naireul mureoboneun ge muryehan iri anieyo.', vi: 'Ở Hàn Quốc, hỏi tuổi người mới gặp không phải là việc vô lễ.', t: 'etiquette' },

  // ── Múa mặt nạ Hahoe ──
  tal: { ko: '탈', rom: 'tal', vi: 'Mặt nạ truyền thống (탈을 쓰다 = đeo mặt nạ)', t: 'maskdance', ic: 'i:mask' },
  talchum: { ko: '탈춤', rom: 'talchum', vi: 'Múa mặt nạ', t: 'maskdance', ic: 'i:maskdance' },
  yangban: { ko: '양반', rom: 'yangban', vi: 'Quý tộc thời Joseon (tầng lớp yangban)', t: 'maskdance', ic: 'i:nobleman' },
  pungja: { ko: '풍자하다', rom: 'pungjahada', vi: 'Châm biếm, đả kích bằng tiếng cười', t: 'maskdance', ic: 'i:satire' },
  gwangaek: { ko: '관객', rom: 'gwangaek', vi: 'Khán giả (xem biểu diễn, phim)', t: 'maskdance', ic: 'i:audience' },
  iksal: { ko: '익살스럽다', rom: 'iksalseureopda', vi: 'Khôi hài, tếu táo', t: 'maskdance', ic: 'i:comical' },
  jangdan: { ko: '장단', rom: 'jangdan', vi: 'Nhịp của nhạc truyền thống (장단에 맞추다 = theo nhịp)', t: 'maskdance', ic: 'i:rhythm' },
  muhyeong: { ko: '무형문화재', rom: 'muhyeongmunhwajae', vi: 'Di sản văn hoá phi vật thể', t: 'maskdance', ic: 'i:intangible' },
  sinmyeong: { ko: '신명나다', rom: 'sinmyeongnada', vi: 'Hứng khởi, phấn chấn (khi múa hát) (신명이 나다)', t: 'maskdance', ic: 'i:excited' },
  s_talchum: { ko: '하회별신굿탈놀이는 800년쯤 전부터 이 마을에서 전해 내려왔어요.', rom: 'hahoebyeolsingutallorineun palbaengnyeonjjeum jeonbuteo i maeureseo jeonhae naeryeowasseoyo.', vi: 'Múa mặt nạ Hahoe Byeolsingut đã được truyền lại ở làng này từ khoảng 800 năm trước.', t: 'maskdance' },
  s_deunji: { ko: '양반이든지 스님이든지 탈놀이에서는 모두 웃음거리가 돼요.', rom: 'yangbanideunji seunimideunji tallorieseoneun modu useumgeoriga dwaeyo.', vi: 'Dù là quý tộc hay nhà sư, trong múa mặt nạ ai cũng thành trò cười.', t: 'maskdance' },
  s_deunji2: { ko: '사진을 찍든지 영상을 찍든지 마음대로 하세요.', rom: 'sajineul jjikdeunji yeongsangeul jjikdeunji maeumdaero haseyo.', vi: 'Chụp ảnh hay quay video, tuỳ bạn.', t: 'maskdance' },
  s_sadong: { ko: '초랭이가 양반을 놀려서 관객들을 웃겨요.', rom: 'choraengiga yangbaneul nollyeoseo gwangaekdeureul utgyeoyo.', vi: 'Chorangi (người hầu) trêu chọc quý tộc làm khán giả cười.', t: 'maskdance' },
  s_sadong2: { ko: '공연이 끝나면 아이들에게 탈을 씌워 줘요.', rom: 'gongyeoni kkeunnamyeon aideurege tareul ssiwo jwoyo.', vi: 'Diễn xong thì chúng tôi đội mặt nạ cho các em nhỏ.', t: 'maskdance' },
  s_pungja: { ko: '탈춤은 양반의 잘못을 풍자해서 서민들의 답답한 마음을 풀어 줬어요.', rom: 'talchumeun yangbanui jalmoseul pungjahaeseo seomindeurui dapdapan maeumeul pureo jwosseoyo.', vi: 'Múa mặt nạ châm biếm cái sai của quý tộc, giúp dân thường giải toả nỗi bức bối.', t: 'maskdance' },

  // ── Khám Đông y ──
  hanuiwon: { ko: '한의원', rom: 'hanuiwon', vi: 'Phòng khám Đông y (y học cổ truyền Hàn Quốc)', t: 'herbal', ic: 'i:herbclinic' },
  hanyak: { ko: '한약', rom: 'hanyak', vi: 'Thuốc Đông y, thuốc sắc', t: 'herbal', ic: 'i:herbmed' },
  chimmatda: { ko: '침을 맞다', rom: 'chimeul matda', vi: 'Được châm cứu (bác sĩ thì 침을 놓다 = châm cứu cho người khác)', t: 'herbal', ic: 'i:acupuncture' },
  chejil: { ko: '체질', rom: 'chejil', vi: 'Thể trạng, cơ địa', t: 'herbal', ic: 'i:constitution' },
  giuneopda: { ko: '기운이 없다', rom: 'giuni eopda', vi: 'Mệt mỏi, không có sức (기운 = sinh lực)', t: 'herbal', ic: 'i:noenergy' },
  maekjipda: { ko: '맥을 짚다', rom: 'maegeul jipda', vi: 'Bắt mạch', t: 'herbal', ic: 'i:pulse' },
  myeonyeok: { ko: '면역력', rom: 'myeonyeongnyeok', vi: 'Sức đề kháng, khả năng miễn dịch', t: 'herbal', ic: 'i:immunity' },
  dalida: { ko: '달이다', rom: 'dalida', vi: 'Sắc (thuốc), đun cho cô lại', t: 'herbal', ic: 'i:brew' },
  boyak: { ko: '보약', rom: 'boyak', vi: 'Thuốc bổ (Đông y)', t: 'herbal', ic: 'i:tonic' },
  s_hanuiwon: { ko: '요즘 기운이 없어서 한의원에 침을 맞으러 왔어요.', rom: 'yojeum giuni eopseoseo hanuiwone chimeul majeureo wasseoyo.', vi: 'Dạo này tôi thấy mệt nên đến phòng khám Đông y để châm cứu.', t: 'herbal' },
  s_gire: { ko: '여기 오는 길에 약국에 들러서 파스를 샀어요.', rom: 'yeogi oneun gire yakguge deulleoseo paseureul sasseoyo.', vi: 'Trên đường đến đây tôi ghé hiệu thuốc mua miếng dán giảm đau.', t: 'herbal' },
  s_gire2: { ko: '집에 가는 길에 시장에서 대추를 좀 사 가세요.', rom: 'jibe ganeun gire sijangeseo daechureul jom sa gaseyo.', vi: 'Trên đường về nhà, hãy ghé chợ mua ít táo tàu nhé.', t: 'herbal' },
  s_dueo: { ko: '한약은 제가 미리 달여 두었어요.', rom: 'hanyageun jega miri daryeo dueosseoyo.', vi: 'Thuốc thì tôi đã sắc sẵn rồi.', t: 'herbal' },
  s_dueo2: { ko: '잊어버리지 않게 휴대폰에 알람을 맞춰 둘게요.', rom: 'ijeobeoriji anke hyudaepone allameul matchwo dulgeyo.', vi: 'Tôi sẽ đặt sẵn báo thức trên điện thoại để không quên.', t: 'herbal' },
  s_chejil: { ko: '사람마다 체질이 달라서 같은 음식도 맞는 사람이 있고 안 맞는 사람이 있어요.', rom: 'saramada chejiri dallaseo gateun eumsikdo manneun sarami itgo an manneun sarami isseoyo.', vi: 'Mỗi người một cơ địa nên cùng một món ăn, có người hợp, có người không hợp.', t: 'herbal' },

  // ── Khám phá Hahoe ──
  f_hahoe: { ko: '안동 하회마을', rom: 'andong hahoemaeul', vi: 'Làng Hahoe ở Andong: làng cổ của dòng họ Ryu, sông Nakdong chảy vòng quanh, di sản thế giới UNESCO', t: 'hahoevillage' },
  f_buyongdae: { ko: '부용대', rom: 'buyongdae', vi: 'Vách đá Buyongdae bên kia sông: đứng trên đó nhìn xuống thấy cả làng uốn hình chữ S', t: 'hahoevillage' },
  f_nakdonggang: { ko: '낙동강', rom: 'nakdonggang', vi: 'Sông Nakdong: sông dài nhất Hàn Quốc, uốn vòng quanh làng Hahoe', t: 'hahoevillage' },
  f_narutbae: { ko: '나룻배', rom: 'narutbae', vi: 'Đò ngang: thuyền nhỏ chở người qua sông', t: 'hahoevillage' },
  f_samsindang: { ko: '삼신당 느티나무', rom: 'samsindang neutinamu', vi: 'Cây zelkova thiêng giữa làng, hơn 600 tuổi: người ta buộc giấy ước nguyện quanh gốc', t: 'hahoevillage' },
  f_giwajip: { ko: '기와집', rom: 'giwajip', vi: 'Nhà mái ngói (xưa là nhà của quý tộc yangban)', t: 'hahoevillage' },
  f_heukdam: { ko: '흙담', rom: 'heukdam', vi: 'Tường đất trộn đá: ngõ nhỏ trong làng hai bên là tường đất', t: 'hahoevillage' },
  f_talbangmulgwan: { ko: '하회세계탈박물관', rom: 'hahoe segye tal bangmulgwan', vi: 'Bảo tàng mặt nạ thế giới Hahoe: trưng bày mặt nạ của Hàn Quốc và nhiều nước', t: 'hahoevillage' },
  f_jonggatjip: { ko: '종갓집', rom: 'jonggatjip', vi: 'Nhà trưởng tộc: ngôi nhà chính của dòng họ, nơi lo việc cúng giỗ', t: 'hahoevillage' },
  f_jangseung: { ko: '장승', rom: 'jangseung', vi: 'Trụ gỗ khắc mặt người ở cổng làng, xưa tin là canh giữ làng', t: 'hahoevillage' },
  f_heosuabi: { ko: '허수아비', rom: 'heosuabi', vi: 'Bù nhìn rơm ngoài ruộng lúa', t: 'hahoevillage' },
  f_gamnamu: { ko: '감나무', rom: 'gamnamu', vi: 'Cây hồng: mùa thu trĩu quả màu cam', t: 'hahoevillage' },
  f_talchumjang: { ko: '탈춤 공연장', rom: 'talchum gongyeonjang', vi: 'Sân diễn múa mặt nạ', t: 'hahoevillage' },
  f_jamjari: { ko: '고추잠자리', rom: 'gochujamjari', vi: 'Chuồn chuồn ớt: chuồn chuồn đỏ bay nhiều vào mùa thu', t: 'hahoevillage' }
});

Object.assign(TOPICS, {
  chuseok: {
    npc: 'grandokja',
    steps: [
      { s: 'npc', ko: '어서 와요! 추석이라 마을에 손님이 많아요. 나는 이 마을에 사는 이옥자 할머니예요.', rom: 'eoseo wayo! chuseogira maeure sonnimi manayo. naneun i maeure saneun i okja halmeoniyeyo.', vi: 'Vào đi cháu! Vì là Chuseok nên làng đông khách lắm. Bà là bà Lee Okja sống ở làng này.' },
      { learn: ['gwiseonggil', 'chincheok'] },
      { q: 'lp', w: 'gwiseonggil' },
      { q: 'rp', w: 'chincheok' },
      { s: 'npc', ko: '우리 손주들도 어제 서울에서 내려왔어요. 친척들이 다 모이니까 집이 시끌벅적해요.', rom: 'uri sonjudeuldo eoje seoureseo naeryeowasseoyo. chincheokdeuri da moinikka jibi sikkeulbeokjeokaeyo.', vi: 'Các cháu của bà hôm qua cũng từ Seoul về. Họ hàng tụ họp đông đủ nên nhà náo nhiệt lắm.' },
      { s: 'npc', w: 's_gwiseong' },
      { r: [['많이 힘드셨겠어요. 그래도 가족이 다 모여서 좋으시겠어요.', 'mani himdeusyeotgesseoyo. geuraedo gajogi da moyeoseo joeusigesseoyo.', 'Chắc vất vả lắm ạ. Nhưng cả nhà sum họp đông đủ chắc bà vui lắm.'], ['귀성길이 맛있어요.', 'gwiseonggiri masisseoyo.', 'Đường về quê ngon.', 'Hãy hỏi thăm và chia vui với bà'], 'aniyo'], ok: [0], h: 'Hỏi thăm vì đường xa, chia vui vì cả nhà sum họp' },
      { learn: ['charye', 'seongmyo'] },
      { q: 'lp', w: 'charye' },
      { q: 'rp', w: 'seongmyo' },
      { s: 'npc', w: 's_chuseok' },
      { s: 'npc', ko: '아침에 차례를 지내고 나서 산소에 성묘하러 갔다 왔어요.', rom: 'achime charyereul jinaego naseo sansoe seongmyohareo gatda wasseoyo.', vi: 'Sáng nay làm lễ cúng xong, bà đi tảo mộ tổ tiên rồi về.' },
      { gram: 'g_saie' },
      { s: 'npc', w: 's_saie' },
      { s: 'npc', ko: '서울에서 내려올 때 차가 많이 막혔죠? 운전 안 하는 사람은 편하게 잤겠네요.', rom: 'seoureseo naeryeool ttae chaga mani makyeotjyo? unjeon an haneun sarameun pyeonhage jatgenneyo.', vi: 'Lúc từ Seoul về đường tắc lắm nhỉ? Người không lái xe chắc được ngủ thoải mái.' },
      { r: ['s_saie2', ['잠깐 자기 사이에 고속도로가 다 막혔어요.', 'jamkkan jagi saie gosokdoroga da makyeosseoyo.', '(sai)', 'Động từ đang diễn ra: -는 사이에 (자는 사이에)'], ['잠깐 자는 사이에 고속도로가 다 막힐 거예요.', 'jamkkan janeun saie gosokdoroga da makil geoyeyo.', 'Trong lúc ngủ một lát thì đường sẽ tắc hết.', 'Kể việc đã xảy ra: 막혔어요']], ok: [0], h: 'Kể: bạn chỉ ngủ một lát mà đường cao tốc đã tắc hết' },
      { learn: ['bitda', 'boreumdal'] },
      { q: 'lp', w: 'bitda' },
      { q: 'rp', w: 'boreumdal' },
      { s: 'npc', ko: '이제 송편을 빚을 거예요. 송편을 예쁘게 빚으면 예쁜 딸을 낳는다는 말이 있어요.', rom: 'ije songpyeoneul bijeul geoyeyo. songpyeoneul yeppeuge bijeumyeon yeppeun ttareul nanneundaneun mari isseoyo.', vi: 'Giờ bà sẽ nặn bánh songpyeon. Người ta nói nặn songpyeon đẹp thì sẽ sinh con gái xinh.' },
      { gram: 'g_jago' },
      { s: 'npc', ko: '아까 우리 손녀가 뭐라고 했어요? 나는 귀가 좀 어두워서 못 들었어요.', rom: 'akka uri sonnyeoga mworago haesseoyo? naneun gwiga jom eoduwoseo mot deureosseoyo.', vi: 'Lúc nãy cháu gái bà nói gì thế? Bà hơi nghễnh ngãng nên không nghe được.' },
      { r: ['s_jago2', ['손녀분이 저녁에 같이 보름달을 보러 가라고 했어요.', 'sonnyeobuni jeonyeoge gachi boreumdareul boreo garago haesseoyo.', 'Cháu gái bà bảo (bà) tối nay đi ngắm trăng.', 'Đây là lời rủ cùng đi → -자고 했어요 (가자고)'], ['손녀분이 저녁에 같이 보름달을 보러 갔냐고 했어요.', 'sonnyeobuni jeonyeoge gachi boreumdareul boreo gannyago haesseoyo.', 'Cháu gái bà hỏi tối nay đã đi ngắm trăng chưa.', 'Đây là lời rủ, không phải câu hỏi: 가자고']], ok: [0], h: 'Kể lại: cháu gái bà rủ tối nay cùng đi ngắm trăng rằm' },
      { s: 'npc', ko: '자, 같이 빚어 봐요. 반죽을 동그랗게 만들고 속을 넣으면 돼요.', rom: 'ja, gachi bijeo bwayo. banjugeul donggeurake mandeulgo sogeul neoeumyeon dwaeyo.', vi: 'Nào, cùng nặn thử nhé. Vo bột thành viên tròn rồi cho nhân vào là được.' },
      { learn: ['sowonbilda', 'deokdam'] },
      { q: 'lp', w: 'sowonbilda' },
      { q: 'rp', w: 'deokdam' },
      { s: 'npc', ko: '추석날 밤에는 보름달을 보면서 소원을 빌어요. 그리고 어른들은 아이들에게 덕담을 해 줘요.', rom: 'chuseongnal bameneun boreumdareul bomyeonseo sowoneul bireoyo. geurigo eoreundeureun aideurege deokdameul hae jwoyo.', vi: 'Đêm Chuseok người ta vừa ngắm trăng rằm vừa ước. Còn người lớn thì nói lời chúc tốt đẹp cho con cháu.' },
      { learn: ['pungseong'] },
      { q: 'lp', w: 'pungseong' },
      { s: 'npc', ko: '올해도 풍성한 한가위 보내요. 건강하고, 하는 일 다 잘되길 바라요.', rom: 'olhaedo pungseonghan hangawi bonaeyo. geonganghago, haneun il da jaldoegil barayo.', vi: 'Chúc cháu năm nay có một mùa trung thu sung túc. Chúc cháu khoẻ mạnh, mọi việc đều suôn sẻ. (한가위 = Chuseok)' },
      { r: [['감사합니다, 할머니. 할머니도 건강하세요!', 'gamsahamnida, halmeoni. halmeonido geonganghaseyo!', 'Cháu cảm ơn bà. Bà cũng giữ gìn sức khoẻ nhé!'], ['네, 덕담이에요.', 'ne, deokdamieyo.', 'Vâng, là lời chúc.', 'Hãy cảm ơn và chúc lại bà'], 'aniyo'], ok: [0], h: 'Cảm ơn lời chúc và chúc lại bà' },
      { q: 'build', w: 's_jago', tiles: ['할머니께서', '같이', '송편을', '빚자고', '하셨어요.'], extra: ['빚으라고'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[추석 연휴 고속도로 안내]\n· 연휴 기간: 9월 16일 ~ 18일\n· 귀성길이 가장 막히는 날: 16일 오전\n· 연휴 동안 고속도로 통행료는 무료입니다.\n· 출발 전에 교통 정보를 꼭 확인하세요.', ch: ['Trong kỳ nghỉ đi đường cao tốc không mất phí', 'Đường về quê tắc nhất vào chiều ngày 18', 'Kỳ nghỉ kéo dài 5 ngày', 'Không cần xem thông tin giao thông'], a: 0, vi: '통행료는 무료입니다 = phí qua đường miễn phí; 귀성길이 가장 막히는 날 = ngày đường về quê tắc nhất: sáng ngày 16', pv: '[Thông tin đường cao tốc dịp nghỉ Chuseok] Thời gian nghỉ: 16 ~ 18 tháng 9. Ngày đường về quê tắc nhất: sáng ngày 16. Trong kỳ nghỉ, phí qua đường cao tốc được miễn. Trước khi xuất phát nhớ xem thông tin giao thông.' },
      { q: 'mc', ins: 'Nghe: buổi tối gia đình làm gì?', audio: '추석에 우리 가족은 아침에 차례를 지내고 점심을 먹은 후에 성묘를 가요. 저녁에는 다 같이 윷놀이를 해요.', ch: ['Cùng chơi yunnori', 'Đi tảo mộ', 'Làm lễ cúng tổ tiên', 'Nặn bánh songpyeon'], a: 0, vi: '저녁에는 다 같이 윷놀이를 해요 = buổi tối cả nhà cùng chơi yunnori', pv: 'Dịp Chuseok, nhà tôi buổi sáng làm lễ cúng tổ tiên, ăn trưa xong thì đi tảo mộ. Buổi tối cả nhà cùng chơi yunnori.' },
      { q: 'type', w: 'boreumdal' },
      { q: 'dict', w: 'seongmyo' },
      { s: 'npc', ko: '오늘 같이 송편도 빚고 이야기도 해서 정말 즐거웠어요. 다음 명절에도 꼭 놀러 와요.', rom: 'oneul gachi songpyeondo bitgo iyagido haeseo jeongmal jeulgeowosseoyo. daeum myeongjeoredo kkok nolleo wayo.', vi: 'Hôm nay cùng nặn bánh, trò chuyện nên bà vui lắm. Dịp lễ sau nhớ lại đến chơi nhé.' },
      { r: [['네, 할머니. 다음 설날에 꼭 다시 올게요!', 'ne, halmeoni. daeum seollare kkok dasi olgeyo!', 'Vâng ạ. Tết Seollal tới cháu nhất định sẽ lại đến!'], ['네, 송편이 동그래요.', 'ne, songpyeoni donggeuraeyo.', 'Vâng, bánh songpyeon tròn.', 'Hãy hứa sẽ lại đến thăm bà'], 'aniyo'], ok: [0], h: 'Hứa dịp lễ sau sẽ lại đến thăm bà' }
    ]
  },

  etiquette: {
    npc: 'elderryu',
    steps: [
      { s: 'npc', ko: '어서 와요. 나는 이 종갓집을 지키고 있는 류성호예요. 외국에서 왔어요?', rom: 'eoseo wayo. naneun i jonggatjibeul jikigo inneun ryu seonghoyeyo. oegugeseo wasseoyo?', vi: 'Vào đi cháu. Ta là Ryu Seongho, người trông coi ngôi nhà trưởng tộc này. Cháu từ nước ngoài đến à?' },
      { learn: ['yejeol', 'useoreun'] },
      { q: 'lp', w: 'yejeol' },
      { q: 'rp', w: 'useoreun' },
      { s: 'npc', ko: '하회마을은 옛날부터 예절을 아주 중요하게 여겼어요. 특히 웃어른을 대할 때는 조심해야 해요.', rom: 'hahoemaeureun yennalbuteo yejeoreul aju jungyohage yeogyeosseoyo. teukhi useoreuneul daehal ttaeneun josimhaeya haeyo.', vi: 'Làng Hahoe từ xưa rất coi trọng lễ nghi. Đặc biệt khi đối xử với người bề trên thì phải cẩn thận.' },
      { r: [['네, 한국 예절을 배우고 싶어서 왔어요. 많이 가르쳐 주세요.', 'ne, hanguk yejeoreul baeugo sipeoseo wasseoyo. mani gareuchyeo juseyo.', 'Vâng, cháu muốn học lễ nghi Hàn Quốc nên mới đến. Xin ông chỉ bảo nhiều ạ.'], ['네, 웃어른은 재미없어요.', 'ne, useoreuneun jaemieopseoyo.', 'Vâng, người lớn chán lắm.', 'Hãy nói lễ phép: bạn muốn học lễ nghi Hàn Quốc'], 'aniyo'], ok: [0], h: 'Nói bạn muốn học lễ nghi Hàn Quốc, xin ông chỉ bảo' },
      { learn: ['gogaesugida', 'gongson'] },
      { q: 'lp', w: 'gogaesugida' },
      { q: 'rp', w: 'gongson' },
      { s: 'npc', ko: '인사할 때는 고개를 숙이고 공손하게 해야 해요. 물건을 드릴 때는 두 손으로 드리고요.', rom: 'insahal ttaeneun gogaereul sugigo gongsonhage haeya haeyo. mulgeoneul deuril ttaeneun du soneuro deurigoyo.', vi: 'Khi chào phải cúi đầu và lễ phép. Khi đưa đồ cho người lớn thì đưa bằng hai tay.' },
      { learn: ['gogaedollida'] },
      { q: 'lp', w: 'gogaedollida' },
      { s: 'npc', w: 's_yejeol' },
      { learn: ['munhwachai', 'gwanseup'] },
      { q: 'lp', w: 'munhwachai' },
      { q: 'rp', w: 'gwanseup' },
      { s: 'npc', ko: '나라마다 관습이 다르지요. 베트남은 한국하고 어떤 문화 차이가 있어요?', rom: 'naramada gwanseubi dareujiyo. beteunameun hangukago eotteon munhwa chaiga isseoyo?', vi: 'Mỗi nước một phong tục mà. Việt Nam với Hàn Quốc có khác biệt văn hoá gì?' },
      { gram: 'g_banmyeon' },
      { r: ['s_banmyeon', ['한국에서는 밥그릇을 들지 않고 먹는 반면에 베트남에서도 밥그릇을 들지 않고 먹어요.', 'hangugeseoneun bapgeureuseul deulji anko meongneun banmyeone beteunameseodo bapgeureuseul deulji anko meogeoyo.', 'Ở Hàn không bưng bát, ngược lại ở Việt Nam cũng không bưng bát.', '-는 반면에 nối hai điều trái ngược nhau'], ['한국에서는 밥그릇을 들지 않고 먹은 반면에 베트남에서는 밥그릇을 들고 먹어요.', 'hangugeseoneun bapgeureuseul deulji anko meogeun banmyeone beteunameseoneun bapgeureuseul deulgo meogeoyo.', '(sai)', 'Thói quen hiện tại: 먹는 반면에']], ok: [0], h: 'So sánh: ở Hàn không bưng bát cơm, ở Việt Nam thì bưng lên ăn' },
      { s: 'npc', ko: '오, 그렇군요! 반대로 한국 사람은 처음 만나면 나이를 자주 물어봐요.', rom: 'o, geureokunyo! bandaero hanguk sarameun cheoeum mannamyeon naireul jaju mureobwayo.', vi: 'Ồ, ra vậy! Ngược lại, người Hàn mới gặp lần đầu hay hỏi tuổi.' },
      { learn: ['murye', 'eosaek'] },
      { q: 'lp', w: 'murye' },
      { q: 'rp', w: 'eosaek' },
      { s: 'npc', w: 's_murye' },
      { s: 'npc', ko: '나이를 알아야 존댓말을 쓸지 반말을 쓸지 정할 수 있거든요. 그런데 우리 손자가 외국 친구를 처음 사귀어서 좀 긴장했어요.', rom: 'naireul araya jondaenmareul sseulji banmareul sseulji jeonghal su itgeodeunyo. geureonde uri sonjaga oeguk chingureul cheoeum sagwieoseo jom ginjanghaesseoyo.', vi: 'Vì phải biết tuổi mới quyết định được dùng kính ngữ hay nói trống không. Mà cháu trai ta lần đầu kết bạn với người nước ngoài nên hơi căng thẳng.' },
      { gram: 'g_geolyo' },
      { r: ['s_geolyo', ['처음에는 좀 어색해도 금방 친해질걸요요.', 'cheoeumeneun jom eosaekaedo geumbang chinhaejilgeollyoyo.', '(sai)', 'Thừa 요: đúng là 친해질걸요'], ['처음에는 좀 어색해도 금방 친해졌을걸요.', 'cheoeumeneun jom eosaekaedo geumbang chinhaejyeosseulgeollyo.', 'Lúc đầu hơi ngượng nhưng chắc đã thân rồi.', 'Đoán việc sắp tới: 친해질걸요']], ok: [0], h: 'Trấn an ông: lúc đầu hơi ngượng nhưng chắc sẽ nhanh thân thôi' },
      { s: 'npc', ko: '고마워요. 그런데 그 녀석이 지금 어디 있는지 알아요?', rom: 'gomawoyo. geureonde geu nyeoseogi jigeum eodi inneunji arayo?', vi: 'Cảm ơn cháu. Mà thằng bé giờ đang ở đâu, cháu có biết không?' },
      { r: ['s_geolyo2', ['아까 탈춤 공연을 보러 갔으니까 지금 공연장에 있는걸요요.', 'akka talchum gongyeoneul boreo gasseunikka jigeum gongyeonjange inneungeollyoyo.', '(sai)', 'Đoán: 있다 → 있을걸요'], ['아까 탈춤 공연을 보러 가니까 지금 공연장에 있을 거예요요.', 'akka talchum gongyeoneul boreo ganikka jigeum gongyeonjange isseul geoyeyoyo.', '(sai)', 'Việc đã qua: 갔으니까; đoán: 있을걸요']], ok: [0], h: 'Đoán: cậu ấy đã đi xem múa mặt nạ nên chắc đang ở sân diễn' },
      { q: 'build', w: 's_banmyeon2', tiles: ['한옥은', '여름에', '시원한', '반면에', '겨울에는', '좀', '추워요.'], extra: ['따뜻한'] },
      { q: 'build', w: 's_yejeol', tiles: ['한국에서는', '웃어른', '앞에서', '술을', '마실', '때', '고개를', '돌리고', '마셔요.'], extra: ['숙이고'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[하회마을 관람 예절]\n· 주민이 실제로 살고 있는 집이 많습니다.\n· 대문이 닫힌 집에는 들어가지 마세요.\n· 큰 소리로 떠들지 마세요.\n· 사진을 찍을 때는 주민에게 먼저 물어보세요.', ch: ['Muốn chụp ảnh thì hỏi người dân trước', 'Có thể vào mọi ngôi nhà', 'Trong làng không còn ai sống', 'Được nói to thoải mái'], a: 0, vi: '사진을 찍을 때는 주민에게 먼저 물어보세요 = khi chụp ảnh hãy hỏi người dân trước; 실제로 살고 있는 = thật sự đang sống', pv: '[Phép lịch sự khi tham quan làng Hahoe] Có nhiều nhà người dân thật sự đang sống. Đừng vào những nhà đóng cổng. Đừng nói chuyện ồn ào. Khi chụp ảnh hãy hỏi người dân trước.' },
      { q: 'mc', ins: 'Nghe: khi ăn cùng người lớn thì làm thế nào?', audio: '한국에서는 어른과 같이 식사할 때 어른이 먼저 수저를 드신 다음에 먹기 시작해요.', ch: ['Chờ người lớn cầm thìa đũa trước rồi mới ăn', 'Ăn trước người lớn', 'Không được nói chuyện', 'Phải bưng bát lên'], a: 0, vi: '어른이 먼저 수저를 드신 다음에 = sau khi người lớn cầm thìa đũa trước (수저 = thìa và đũa)', pv: 'Ở Hàn Quốc, khi ăn cùng người lớn thì đợi người lớn cầm thìa đũa trước rồi mới bắt đầu ăn.' },
      { q: 'type', w: 'yejeol' },
      { q: 'dict', w: 'gwanseup' },
      { s: 'npc', ko: '한국 예절을 이렇게 열심히 배우다니 기특하네요. 언제든지 또 와요.', rom: 'hanguk yejeoreul ireoke yeolsimhi baeudani giteukaneyo. eonjedeunji tto wayo.', vi: 'Cháu chăm học lễ nghi Hàn Quốc thế này thật đáng khen. Lúc nào cũng có thể lại đến nhé.' },
      { r: [['가르쳐 주셔서 감사합니다. 안녕히 계세요.', 'gareuchyeo jusyeoseo gamsahamnida. annyeonghi gyeseyo.', 'Cảm ơn ông đã chỉ bảo. Cháu chào ông ạ.'], ['수고하셨어요.', 'sugohasyeosseoyo.', 'Ông vất vả rồi.', 'Không nên nói 수고하셨어요 với người lớn; hãy cảm ơn ông'], 'aniyo'], ok: [0], h: 'Cảm ơn ông và chào tạm biệt cho lễ phép' }
    ]
  },

  maskdance: {
    npc: 'talminjae',
    steps: [
      { s: 'npc', ko: '안녕하세요! 저는 하회탈춤을 추는 김민재예요. 곧 공연이 시작돼요!', rom: 'annyeonghaseyo! jeoneun hahoetalchumeul chuneun gim minjaeyeyo. got gongyeoni sijakdwaeyo!', vi: 'Xin chào! Tôi là Kim Minjae, người múa mặt nạ Hahoe. Buổi diễn sắp bắt đầu rồi!' },
      { learn: ['tal', 'talchum'] },
      { q: 'lp', w: 'tal' },
      { q: 'rp', w: 'talchum' },
      { s: 'npc', w: 's_talchum' },
      { learn: ['muhyeong'] },
      { q: 'lp', w: 'muhyeong' },
      { s: 'npc', ko: '이 공연은 무형문화재로 지정돼서 나라에서 보호하고 있어요.', rom: 'i gongyeoneun muhyeongmunhwajaero jijeongdwaeseo naraeseo bohohago isseoyo.', vi: 'Buổi diễn này được công nhận là di sản văn hoá phi vật thể nên được nhà nước bảo vệ.' },
      { r: [['와, 그렇게 오래된 전통이에요? 꼭 보고 싶어요!', 'wa, geureoke oraedoen jeontongieyo? kkok bogo sipeoyo!', 'Ồ, truyền thống lâu đời vậy sao? Tôi rất muốn xem!'], ['탈을 먹고 싶어요.', 'tareul meokgo sipeoyo.', 'Tôi muốn ăn mặt nạ.', 'Hãy nói bạn rất muốn xem'], 'aniyo'], ok: [0], h: 'Nói bạn rất muốn xem buổi diễn' },
      { learn: ['yangban', 'pungja'] },
      { q: 'lp', w: 'yangban' },
      { q: 'rp', w: 'pungja' },
      { s: 'npc', w: 's_pungja' },
      { gram: 'g_deunji' },
      { s: 'npc', w: 's_deunji' },
      { r: [['공연을 사진으로 찍어도 돼요?', 'gongyeoneul sajineuro jjigeodo dwaeyo?', 'Tôi chụp ảnh buổi diễn được không?'], ['공연을 먹어도 돼요?', 'gongyeoneul meogeodo dwaeyo?', 'Tôi ăn buổi diễn được không?', 'Hãy xin phép chụp ảnh'], 'aniyo'], ok: [0], h: 'Xin phép chụp ảnh buổi diễn' },
      { s: 'npc', w: 's_deunji2' },
      { s: 'npc', ko: '양반탈, 각시탈, 할미탈… 어떤 탈이 제일 마음에 들어요?', rom: 'yangbantal, gaksital, halmital... eotteon tari jeil maeume deureoyo?', vi: 'Mặt nạ quý tộc, mặt nạ cô dâu, mặt nạ bà lão… Bạn thích mặt nạ nào nhất?' },
      { r: [['저는 뭐든지 좋아요. 다 멋있어요!', 'jeoneun mwodeunji joayo. da meosisseoyo!', 'Cái nào tôi cũng thích. Đều đẹp cả!'], ['저는 뭐든지 좋았든지요.', 'jeoneun mwodeunji joatdeunjiyo.', '(sai)', 'Nói: 뭐든지 좋아요 (cái gì cũng thích)'], ['저는 뭐라고 좋아요.', 'jeoneun mworago joayo.', '(sai)', '“Cái gì cũng” → 뭐든지']], ok: [0], h: 'Nói mặt nạ nào bạn cũng thích' },
      { learn: ['gwangaek', 'iksal'] },
      { q: 'lp', w: 'gwangaek' },
      { q: 'rp', w: 'iksal' },
      { s: 'npc', ko: '초랭이 탈 좀 보세요. 입이 삐뚤어져서 정말 익살스럽지요? 관객들이 제일 좋아하는 탈이에요.', rom: 'choraengi tal jom boseyo. ibi ppittureojyeoseo jeongmal iksalseureopjiyo? gwangaekdeuri jeil joahaneun tarieyo.', vi: 'Nhìn mặt nạ Chorangi xem. Miệng méo xệch nên trông khôi hài thật nhỉ? Đó là mặt nạ khán giả thích nhất.' },
      { gram: 'g_sadong' },
      { s: 'npc', w: 's_sadong' },
      { r: [['제 동생에게도 탈을 씌워 주실 수 있어요?', 'je dongsaengegedo tareul ssiwo jusil su isseoyo?', 'Anh có thể đội mặt nạ cho em tôi được không?'], ['제 동생에게도 탈을 써 주실 수 있어요?', 'je dongsaengegedo tareul sseo jusil su isseoyo?', '(sai)', 'Đội cho người khác → dạng sai khiến: 쓰다 → 씌우다 (씌워 주다)'], ['제 동생에게도 탈을 씌우어 주실 수 있어요요?', 'je dongsaengegedo tareul ssiueo jusil su isseoyoyo?', '(sai)', 'Dạng đúng: 씌워 주실 수 있어요?']], ok: [0], h: 'Nhờ anh Minjae đội mặt nạ cho em bạn' },
      { s: 'npc', w: 's_sadong2' },
      { learn: ['jangdan', 'sinmyeong'] },
      { q: 'lp', w: 'jangdan' },
      { q: 'rp', w: 'sinmyeong' },
      { s: 'npc', ko: '장단에 맞춰서 어깨를 들썩이면 저절로 신명이 나요. 같이 춰 볼래요?', rom: 'jangdane matchwoseo eokkaereul deulsseogimyeon jeojeollo sinmyeongi nayo. gachi chwo bollaeyo?', vi: 'Nhún vai theo nhịp thì tự nhiên thấy hứng khởi. Cùng múa thử không?' },
      { r: [['좋아요! 잘 못 추지만 한번 춰 볼게요.', 'joayo! jal mot chujiman hanbeon chwo bolgeyo.', 'Được thôi! Tôi múa không giỏi nhưng sẽ thử một lần.'], ['장단을 마셔요.', 'jangdaneul masyeoyo.', 'Tôi uống nhịp.', 'Hãy nhận lời múa thử'], 'aniyo'], ok: [0], h: 'Nhận lời cùng múa thử' },
      { q: 'build', w: 's_deunji', tiles: ['양반이든지', '스님이든지', '탈놀이에서는', '모두', '웃음거리가', '돼요.'], extra: ['양반이라고'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[하회별신굿탈놀이 상설 공연]\n· 장소: 하회마을 탈춤 공연장\n· 시간: 화~일요일 오후 2시 (월요일 쉼)\n· 관람료: 무료\n· 공연이 끝난 후에 탈 쓰기 체험을 할 수 있습니다.', ch: ['Sau buổi diễn có thể thử đeo mặt nạ', 'Thứ hai có diễn', 'Vào xem phải mua vé', 'Diễn lúc 2 giờ sáng'], a: 0, vi: '공연이 끝난 후에 탈 쓰기 체험 = sau buổi diễn có trải nghiệm đeo mặt nạ; 관람료 무료 = vào xem miễn phí; 월요일 쉼 = thứ hai nghỉ', pv: '[Buổi diễn thường kỳ múa mặt nạ Hahoe Byeolsingut] Địa điểm: sân diễn múa mặt nạ làng Hahoe. Giờ: thứ ba ~ chủ nhật, 2 giờ chiều (thứ hai nghỉ). Phí xem: miễn phí. Sau buổi diễn có thể trải nghiệm đeo mặt nạ.' },
      { q: 'mc', ins: 'Nghe: người đeo mặt nạ cúi đầu thì mặt nạ trông thế nào?', audio: '하회탈은 나무로 만들어요. 턱이 따로 움직이게 만들어서 탈을 쓴 사람이 고개를 들면 웃는 얼굴이 되고, 고개를 숙이면 화난 얼굴이 돼요.', ch: ['Trông như đang giận', 'Trông như đang cười', 'Trông như đang khóc', 'Trông như đang ngủ'], a: 0, vi: '고개를 숙이면 화난 얼굴이 돼요 = cúi đầu thì thành khuôn mặt giận; 턱이 따로 움직이다 = cằm cử động riêng', pv: 'Mặt nạ Hahoe làm bằng gỗ. Cằm được làm để cử động riêng, nên người đeo ngẩng đầu thì thành mặt cười, cúi đầu thì thành mặt giận.' },
      { q: 'type', w: 'talchum' },
      { q: 'dict', w: 'gwangaek' },
      { s: 'npc', ko: '같이 춤춰서 정말 신났어요. 가을에 안동국제탈춤페스티벌이 열리니까 그때 또 와요!', rom: 'gachi chumchwoseo jeongmal sinnasseoyo. gaeure andonggukjetalchumpeseutibeori yeollinikka geuttae tto wayo!', vi: 'Cùng múa vui thật đấy. Mùa thu có Liên hoan múa mặt nạ quốc tế Andong, lúc đó lại đến nhé!' },
      { r: [['네, 꼭 다시 올게요. 공연 정말 멋있었어요!', 'ne, kkok dasi olgeyo. gongyeon jeongmal meosisseosseoyo!', 'Vâng, tôi nhất định sẽ lại đến. Buổi diễn tuyệt lắm!'], ['네, 탈이에요.', 'ne, tarieyo.', 'Vâng, là mặt nạ.', 'Hãy khen buổi diễn và hẹn quay lại'], 'aniyo'], ok: [0], h: 'Khen buổi diễn và hẹn quay lại' }
    ]
  },

  herbal: {
    npc: 'hanuiheo',
    steps: [
      { s: 'npc', ko: '어서 오세요. 한의사 허윤정이에요. 어디가 불편해서 오셨어요?', rom: 'eoseo oseyo. hanuisa heo yunjeongieyo. eodiga bulpyeonhaeseo osyeosseoyo?', vi: 'Mời vào. Tôi là bác sĩ Đông y Heo Yunjeong. Bạn thấy khó chịu ở đâu mà đến đây?' },
      { learn: ['hanuiwon', 'chimmatda'] },
      { q: 'lp', w: 'hanuiwon' },
      { q: 'rp', w: 'chimmatda' },
      { learn: ['giuneopda'] },
      { q: 'lp', w: 'giuneopda' },
      { r: ['s_hanuiwon', ['요즘 기운이 없어서 한의원에 침을 놓으러 왔어요.', 'yojeum giuni eopseoseo hanuiwone chimeul noeureo wasseoyo.', 'Dạo này mệt nên tôi đến để châm cứu cho người khác.', 'Người bệnh thì 침을 맞다; bác sĩ mới 침을 놓다'], 'aniyo'], ok: [0], h: 'Nói dạo này bạn mệt nên đến để châm cứu' },
      { s: 'npc', ko: '그럼 먼저 맥을 짚어 볼게요. 손목을 이렇게 내밀어 보세요.', rom: 'geureom meonjeo maegeul jipeo bolgeyo. sonmogeul ireoke naemireo boseyo.', vi: 'Vậy trước tiên tôi bắt mạch nhé. Bạn đưa cổ tay ra thế này.' },
      { learn: ['maekjipda', 'chejil'] },
      { q: 'lp', w: 'maekjipda' },
      { q: 'rp', w: 'chejil' },
      { s: 'npc', ko: '맥을 보니까 몸이 찬 체질이네요. 찬 음식을 많이 드시면 소화가 잘 안 될 거예요.', rom: 'maegeul bonikka momi chan chejirineyo. chan eumsigeul mani deusimyeon sohwaga jal an doel geoyeyo.', vi: 'Bắt mạch thì thấy bạn có cơ địa hàn (người lạnh). Ăn nhiều đồ lạnh thì sẽ khó tiêu.' },
      { s: 'npc', w: 's_chejil' },
      { r: [['아, 그래서 아이스커피를 마시면 배가 아팠군요.', 'a, geuraeseo aiseukeopireul masimyeon baega apatgunyo.', 'À, thì ra vì vậy mà tôi uống cà phê đá là đau bụng.'], ['아, 그래서 체질이 맛있군요.', 'a, geuraeseo chejiri masitgunyo.', 'À, thì ra cơ địa ngon.', 'Hãy nói bạn đã hiểu vì sao mình hay đau bụng'], 'aniyo'], ok: [0], h: 'Nói bạn đã hiểu vì sao uống đồ lạnh là đau bụng' },
      { gram: 'g_gire' },
      { s: 'npc', ko: '오늘 여기까지 어떻게 왔어요? 마을 입구에서 꽤 멀지요?', rom: 'oneul yeogikkaji eotteoke wasseoyo? maeul ipgueseo kkwae meoljiyo?', vi: 'Hôm nay bạn đến đây thế nào? Từ cổng làng vào khá xa nhỉ?' },
      { r: ['s_gire', ['여기 오는 길로 약국에 들러서 파스를 샀어요.', 'yeogi oneun gillo yakguge deulleoseo paseureul sasseoyo.', '(sai)', '“Trên đường” → -는 길에'], ['여기 오는 길에 약국에 들러서 파스를 살 거예요.', 'yeogi oneun gire yakguge deulleoseo paseureul sal geoyeyo.', 'Trên đường đến đây tôi sẽ ghé mua miếng dán.', 'Việc đã làm rồi: 샀어요']], ok: [0], h: 'Kể: trên đường đến đây bạn đã ghé hiệu thuốc mua miếng dán' },
      { learn: ['myeonyeok', 'boyak'] },
      { q: 'lp', w: 'myeonyeok' },
      { q: 'rp', w: 'boyak' },
      { s: 'npc', ko: '면역력을 높이려면 잘 자고 잘 먹는 게 제일 중요해요. 그리고 이 보약을 드셔 보세요.', rom: 'myeonyeongnyeogeul nopiryeomyeon jal jago jal meongneun ge jeil jungyohaeyo. geurigo i boyageul deusyeo boseyo.', vi: 'Muốn tăng sức đề kháng thì quan trọng nhất là ngủ ngon, ăn ngon. Ngoài ra bạn hãy thử uống thuốc bổ này.' },
      { learn: ['hanyak', 'dalida'] },
      { q: 'lp', w: 'hanyak' },
      { q: 'rp', w: 'dalida' },
      { gram: 'g_dueo' },
      { s: 'npc', w: 's_dueo' },
      { s: 'npc', ko: '하루에 세 번, 밥 먹고 30분 후에 드세요. 잊어버리기 쉬우니까요.', rom: 'harue se beon, bap meokgo samsipbun hue deuseyo. ijeobeorigi swiunikkayo.', vi: 'Ngày ba lần, uống sau bữa ăn 30 phút nhé. Vì dễ quên lắm.' },
      { r: ['s_dueo2', ['잊어버리지 않게 휴대폰에 알람을 맞춰 둬 주세요.', 'ijeobeoriji anke hyudaepone allameul matchwo dwo juseyo.', 'Bác sĩ đặt sẵn báo thức giúp tôi để khỏi quên nhé.', 'Hãy nói bạn sẽ tự đặt: 맞춰 둘게요'], ['잊어버리지 않게 휴대폰에 알람을 맞추어 둔게요.', 'ijeobeoriji anke hyudaepone allameul matchueo dungeyo.', '(sai)', 'Dạng đúng: 맞춰 둘게요']], ok: [0], h: 'Nói bạn sẽ đặt sẵn báo thức để không quên' },
      { s: 'npc', w: 's_gire2' },
      { s: 'npc', ko: '대추차를 따뜻하게 마시면 몸이 찬 사람한테 좋아요.', rom: 'daechuchareul ttatteutage masimyeon momi chan saramhante joayo.', vi: 'Uống trà táo tàu nóng thì tốt cho người có cơ địa hàn.' },
      { q: 'build', w: 's_hanuiwon', tiles: ['요즘', '기운이', '없어서', '한의원에', '침을', '맞으러', '왔어요.'], extra: ['놓으러'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[한약 복용 안내]\n· 하루 3번, 식후 30분에 드세요.\n· 냉장고에 보관하고, 드시기 전에 따뜻하게 데워 드세요.\n· 복용 중에는 술과 찬 음식을 피하세요.', ch: ['Trong thời gian uống thuốc nên tránh rượu và đồ lạnh', 'Uống trước bữa ăn', 'Bảo quản ở nơi nóng', 'Uống lạnh thì tốt hơn'], a: 0, vi: '복용 중에는 = trong thời gian uống thuốc; 술과 찬 음식을 피하세요 = tránh rượu và đồ lạnh; 식후 = sau bữa ăn', pv: '[Hướng dẫn uống thuốc Đông y] Ngày 3 lần, uống sau bữa ăn 30 phút. Bảo quản trong tủ lạnh, trước khi uống hãy hâm nóng. Trong thời gian uống thuốc, hãy tránh rượu và đồ lạnh.' },
      { q: 'mc', ins: 'Nghe: hôm châm cứu không nên làm gì?', audio: '침을 맞은 날에는 샤워를 하지 마세요. 그리고 오늘은 무리하지 말고 푹 쉬세요.', ch: ['Tắm vòi sen', 'Nghỉ ngơi', 'Uống nước', 'Ngủ sớm'], a: 0, vi: '침을 맞은 날에는 샤워를 하지 마세요 = hôm châm cứu đừng tắm vòi sen; 무리하지 말고 = đừng làm quá sức', pv: 'Hôm châm cứu thì đừng tắm vòi sen. Và hôm nay đừng làm quá sức, hãy nghỉ ngơi thật thoải mái.' },
      { q: 'type', w: 'hanyak' },
      { q: 'dict', w: 'chejil' },
      { s: 'npc', ko: '꾸준히 드시면 금방 기운이 날 거예요. 일주일 후에 다시 오세요.', rom: 'kkujunhi deusimyeon geumbang giuni nal geoyeyo. iljuil hue dasi oseyo.', vi: 'Uống đều đặn thì bạn sẽ sớm khoẻ lại. Một tuần nữa quay lại nhé.' },
      { r: [['네, 감사합니다. 일주일 후에 다시 올게요.', 'ne, gamsahamnida. iljuil hue dasi olgeyo.', 'Vâng, cảm ơn bác sĩ. Một tuần nữa tôi sẽ quay lại.'], ['네, 침이 맛있어요.', 'ne, chimi masisseoyo.', 'Vâng, kim châm ngon.', 'Hãy cảm ơn và hẹn quay lại'], 'aniyo'], ok: [0], h: 'Cảm ơn bác sĩ và hẹn một tuần nữa quay lại' }
    ]
  }
});

Object.assign(GRAMMAR, {
  g_jago: {
    r: 'hahoe', title: '-자고 했어요', mean: '(ai đó) rủ …: kể lại lời rủ',
    rows: [['할머니께서 같이 송편을 빚자고 하셨어요', 'halmeonikkeseo gachi songpyeoneul bitjago hasyeosseoyo', 'Bà rủ cùng nặn bánh songpyeon'], ['손녀분이 저녁에 같이 보름달을 보러 가자고 했어요', 'sonnyeobuni jeonyeoge gachi boreumdareul boreo gajago haesseoyo', 'Cháu gái bà rủ tối nay cùng đi ngắm trăng rằm'], ['친구가 주말에 같이 영화를 보자고 했어요', 'chinguga jumare gachi yeonghwareul bojago haesseoyo', 'Bạn rủ cuối tuần cùng đi xem phim'], ['동생이 오늘은 외식하자고 했어요', 'dongsaengi oneureun oesikajago haesseoyo', 'Em tôi rủ hôm nay ăn ở ngoài'], ['형이 비가 오니까 나가지 말자고 했어요', 'hyeongi biga onikka nagaji maljago haesseoyo', 'Anh tôi rủ trời mưa nên thôi đừng ra ngoài']],
    text: 'Kể lại lời rủ của người khác (câu gốc là -(으)ㅂ시다, -자 hay -아/어요 dạng rủ). Bỏ 다 rồi thêm 자고, không cần nhìn phụ âm cuối: 빚다 → 빚자고, 가다 → 가자고. Rủ đừng làm: -지 말자고 (나가지 말자고). Theo sau là 했어요; người trên rủ thì nói 하셨어요. Rút gọn trong văn nói: -재요 (가재요). Thế là đã đủ bốn kiểu kể lại lời nói: -다고 (trần thuật), -냐고 (hỏi), -(으)라고 (bảo), -자고 (rủ).',
    drill: [
      { ins: 'Chọn từ đúng', ko: '친구가 내일 같이 등산을 (  ) 했어요.', ch: ['가자고', '가라고', '가냐고', '간다고'], a: 0, vi: 'Kể lời rủ cùng đi → 가자고', pv: 'Bạn (  ) ngày mai cùng đi leo núi.', chv: ['rủ đi', 'bảo (tôi) đi', 'hỏi có đi không', 'nói là sẽ đi'] },
      { ins: '“Đồng nghiệp rủ hôm nay đừng làm thêm giờ” nói thế nào?', ch: ['동료가 오늘은 야근하지 말자고 했어요.', '동료가 오늘은 야근하지 마자고 했어요.', '동료가 오늘은 야근하지 말라고 했어요.', '동료가 오늘은 야근하자고 물어봤어요.'], a: 0, vi: 'Rủ đừng làm → -지 말자고 (야근 = làm thêm giờ buổi tối)', chv: ['Đồng nghiệp rủ hôm nay đừng làm thêm giờ.', 'sai', 'Đồng nghiệp bảo (tôi) đừng làm thêm giờ: lời bảo, không phải lời rủ', 'sai: lời rủ không đi với 물어보다'] }
    ]
  },
  g_saie: {
    r: 'hahoe', title: '-는 사이에', mean: 'trong lúc …, trong khoảng …',
    rows: [['어른들이 차례를 준비하는 사이에 아이들은 마당에서 놀았어요', 'eoreundeuri charyereul junbihaneun saie aideureun madangeseo norasseoyo', 'Trong lúc người lớn chuẩn bị lễ cúng, bọn trẻ chơi ngoài sân'], ['잠깐 자는 사이에 고속도로가 다 막혔어요', 'jamkkan janeun saie gosokdoroga da makyeosseoyo', 'Ngủ một lát mà đường cao tốc đã tắc hết'], ['제가 샤워하는 사이에 친구가 전화했어요', 'jega syawohaneun saie chinguga jeonhwahaesseoyo', 'Trong lúc tôi tắm thì bạn gọi điện'], ['잠깐 한눈판 사이에 아이가 없어졌어요', 'jamkkan hannunpan saie aiga eopseojyeosseoyo', 'Lơ là một chút mà đứa bé đã biến mất'], ['모르는 사이에 시간이 이렇게 지났네요', 'moreuneun saie sigani ireoke jinanneyo', 'Không biết từ lúc nào mà thời gian đã trôi qua thế này']],
    text: 'Động từ, việc đang diễn ra: -는 사이에 (준비하다 → 준비하는 사이에, 자다 → 자는 사이에). Việc đã làm xong rồi để đó: -(으)ㄴ 사이에 (한눈팔다 → 한눈판 사이에, 가다 → 간 사이에). Nói trong khoảng thời gian việc A đang diễn ra (thường là ngắn) thì việc B xảy ra, hay dùng khi B xảy ra lúc mình không để ý. Có thể bỏ 에: -는 사이. Gần -는 동안 (trong suốt lúc …), nhưng -는 사이에 nhấn mạnh khoảng ngắn và việc bất ngờ.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '아기가 (  ) 사이에 빨래를 했어요.', ch: ['자는', '잘', '자서', '자고'], a: 0, vi: 'Trong lúc em bé đang ngủ → 자는 사이에', pv: 'Trong lúc em bé (  ), tôi đã giặt đồ.', chv: ['đang ngủ', 'sẽ ngủ', 'ngủ nên', 'ngủ và'] },
      { ins: '“Trong lúc tôi nấu ăn thì khách đến” nói thế nào?', ch: ['제가 요리하는 사이에 손님이 오셨어요.', '제가 요리할 사이에 손님이 오셨어요.', '제가 요리하는 사이를 손님이 오셨어요.', '제가 요리하는 사이에 손님이 오실 거예요요.'], a: 0, vi: '요리하다 → 요리하는 사이에', chv: ['Trong lúc tôi nấu ăn thì khách đến.', 'sai: 요리하는 사이에', 'sai: dùng 사이에', 'sai'] }
    ]
  },
  g_banmyeon: {
    r: 'hahoe', title: '-는 반면에', mean: 'trong khi …, ngược lại …',
    rows: [['한국에서는 밥그릇을 들지 않고 먹는 반면에 베트남에서는 밥그릇을 들고 먹어요', 'hangugeseoneun bapgeureuseul deulji anko meongneun banmyeone beteunameseoneun bapgeureuseul deulgo meogeoyo', 'Ở Hàn không bưng bát cơm lên ăn, ngược lại ở Việt Nam thì bưng bát lên'], ['한옥은 여름에 시원한 반면에 겨울에는 좀 추워요', 'hanogeun yeoreume siwonhan banmyeone gyeoureneun jom chuwoyo', 'Nhà hanok mùa hè mát, ngược lại mùa đông hơi lạnh'], ['이 식당은 음식이 맛있는 반면에 값이 비싸요', 'i sikdangeun eumsigi masinneun banmyeone gapsi bissayo', 'Quán này đồ ăn ngon, ngược lại giá đắt'], ['형은 키가 큰 반면에 동생은 키가 작아요', 'hyeongeun kiga keun banmyeone dongsaengeun kiga jagayo', 'Anh thì cao, ngược lại em thì thấp'], ['도시는 편리한 반면에 공기가 안 좋아요', 'dosineun pyeollihan banmyeone gonggiga an joayo', 'Thành phố tiện lợi, ngược lại không khí không tốt']],
    text: 'Động từ: -는 반면에 (먹다 → 먹는 반면에). Tính từ không có phụ âm cuối: -ㄴ 반면에 (크다 → 큰 반면에); có phụ âm cuối: -은 반면에 (작다 → 작은 반면에); 있다/없다: -는 반면에 (맛있는 반면에). Danh từ: N인 반면에. Nối hai điều trái ngược nhau, khi so sánh hai thứ hoặc khi nói mặt tốt và mặt xấu của một thứ. Trang trọng hơn -지만, hay gặp trong bài đọc TOPIK. Có thể bỏ 에: -는 반면.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '서울은 교통이 (  ) 반면에 집값이 비싸요.', ch: ['편리한', '편리하는', '편리해서', '편리할'], a: 0, vi: '편리하다 là tính từ → 편리한 반면에', pv: 'Seoul giao thông (  ), ngược lại giá nhà đắt.', chv: ['tiện lợi', 'sai: tính từ không dùng -는', 'tiện lợi nên', 'sẽ tiện lợi'] },
      { ins: '“Chị tôi thích chỗ ồn ào, ngược lại tôi thích chỗ yên tĩnh” nói thế nào?', ch: ['언니는 시끄러운 곳을 좋아하는 반면에 저는 조용한 곳을 좋아해요.', '언니는 시끄러운 곳을 좋아한 반면에 저는 조용한 곳을 좋아해요.', '언니는 시끄러운 곳을 좋아하는 반면에서 저는 조용한 곳을 좋아해요.', '언니는 시끄러운 곳을 좋아하는 반면에 저도 시끄러운 곳을 좋아해요.'], a: 0, vi: '좋아하다 (động từ, hiện tại) → 좋아하는 반면에', chv: ['Chị tôi thích chỗ ồn ào, ngược lại tôi thích chỗ yên tĩnh.', 'sai: sở thích hiện tại dùng 좋아하는', 'sai: không thêm 서', 'Hai vế không trái ngược nhau'] }
    ]
  },
  g_geolyo: {
    r: 'hahoe', title: '-(으)ㄹ걸요', mean: 'chắc là … đấy (đoán nhẹ, không chắc lắm)',
    rows: [['처음에는 좀 어색해도 금방 친해질걸요', 'cheoeumeneun jom eosaekaedo geumbang chinhaejilgeollyo', 'Lúc đầu có hơi ngượng nhưng chắc sẽ nhanh thân thôi'], ['아까 탈춤 공연을 보러 갔으니까 지금 공연장에 있을걸요', 'akka talchum gongyeoneul boreo gasseunikka jigeum gongyeonjange isseulgeollyo', 'Lúc nãy cậu ấy đi xem múa mặt nạ nên chắc giờ đang ở sân diễn'], ['지금 가면 벌써 문을 닫았을걸요', 'jigeum gamyeon beolsseo muneul dadasseulgeollyo', 'Giờ mà đi thì chắc đã đóng cửa rồi đấy'], ['그 식당은 주말에 사람이 많을걸요', 'geu sikdangeun jumare sarami maneulgeollyo', 'Quán đó cuối tuần chắc đông người đấy'], ['민재 씨는 아마 모를걸요', 'minjae ssineun ama moreulgeollyo', 'Chắc anh Minjae không biết đâu']],
    text: 'Không có phụ âm cuối hoặc có ㄹ cuối: -ㄹ걸요 (친해지다 → 친해질걸요, 모르다 → 모를걸요); có phụ âm cuối khác: -을걸요 (있다 → 있을걸요, 많다 → 많을걸요). Việc đã qua: -았/었을걸요 (닫았을걸요). Đoán nhẹ nhàng, không chắc lắm, hay dùng khi nói điều người nghe không ngờ tới hoặc khác ý người nghe. Chỉ dùng trong văn nói thân mật, lên giọng ở cuối; với người trên trong dịp trang trọng thì không dùng. Đọc là [걸료].',
    drill: [
      { ins: 'Chọn từ đúng', ko: '가: 지금 출발하면 제시간에 도착할까요?\n나: 글쎄요, 길이 많이 (  ).', ch: ['막힐걸요', '막혔잖아요', '막히는 사이에', '막히자고요'], a: 0, vi: 'Đoán → 막힐걸요', pv: 'A: Giờ đi thì có đến kịp không?  B: Chà, đường chắc (  ) đấy.', chv: ['sẽ tắc lắm', 'tắc rồi mà', 'trong lúc tắc', '(sai)'] },
      { ins: '“Chắc anh ấy đã về nhà rồi đấy” nói thế nào?', ch: ['그 사람은 벌써 집에 갔을걸요.', '그 사람은 벌써 집에 갈걸요요.', '그 사람은 벌써 집에 갔는걸요.', '그 사람은 벌써 집에 갔을 걸 주세요.'], a: 0, vi: 'Đoán việc đã qua → -았/었을걸요', chv: ['Chắc anh ấy đã về nhà rồi đấy.', 'sai', 'Anh ấy về rồi mà (khẳng định, không phải đoán)', 'sai'] }
    ]
  },
  g_deunji: {
    r: 'hahoe', title: '-든지', mean: '… hay … (cũng được); dù …',
    rows: [['양반이든지 스님이든지 탈놀이에서는 모두 웃음거리가 돼요', 'yangbanideunji seunimideunji tallorieseoneun modu useumgeoriga dwaeyo', 'Dù là quý tộc hay nhà sư, trong múa mặt nạ ai cũng thành trò cười'], ['사진을 찍든지 영상을 찍든지 마음대로 하세요', 'sajineul jjikdeunji yeongsangeul jjikdeunji maeumdaero haseyo', 'Chụp ảnh hay quay video, tuỳ bạn'], ['저는 뭐든지 좋아요', 'jeoneun mwodeunji joayo', 'Cái gì tôi cũng thích'], ['언제든지 놀러 오세요', 'eonjedeunji nolleo oseyo', 'Lúc nào cũng mời bạn đến chơi'], ['커피든지 차든지 아무거나 주세요', 'keopideunji chadeunji amugeona juseyo', 'Cà phê hay trà, cho tôi gì cũng được']],
    text: 'Bỏ 다 rồi thêm 든지, không cần nhìn phụ âm cuối: 찍다 → 찍든지, 오다 → 오든지. Danh từ có phụ âm cuối: N이든지 (양반이든지); không có: N든지 (차든지). Hai lựa chọn: A든지 B든지 = A hay B đều được. Với từ để hỏi: 뭐든지 (gì cũng), 언제든지 (lúc nào cũng), 어디든지 (đâu cũng), 누구든지 (ai cũng). Văn nói hay rút gọn thành -든 (뭐든). Đừng nhầm với -던지 (nhớ lại việc đã qua).',
    drill: [
      { ins: 'Chọn từ đúng', ko: '궁금한 게 있으면 (  ) 물어보세요.', ch: ['언제든지', '언제부터', '언제까지', '언제쯤'], a: 0, vi: 'Lúc nào cũng được → 언제든지', pv: 'Có gì thắc mắc thì (  ) cứ hỏi nhé.', chv: ['lúc nào cũng', 'từ khi nào', 'đến khi nào', 'khoảng khi nào'] },
      { ins: '“Đi xe buýt hay tàu điện ngầm, tuỳ bạn” nói thế nào?', ch: ['버스를 타든지 지하철을 타든지 마음대로 하세요.', '버스를 타던지 지하철을 타던지 마음대로 하세요.', '버스를 타든지 지하철을 타든지 마음대로 했어요요.', '버스든지를 타고 지하철든지를 타세요.'], a: 0, vi: 'Hai lựa chọn → A든지 B든지', chv: ['Đi xe buýt hay tàu điện ngầm, tuỳ bạn.', 'sai: -던지 là nhớ lại việc đã qua, ở đây dùng -든지', 'sai', 'sai'] }
    ]
  },
  g_sadong: {
    r: 'hahoe', title: 'Sai khiến: -이/히/리/기/우-', mean: 'làm cho (ai) …, khiến (ai) … (động từ sai khiến)',
    rows: [['초랭이가 양반을 놀려서 관객들을 웃겨요', 'choraengiga yangbaneul nollyeoseo gwangaekdeureul utgyeoyo', 'Chorangi trêu quý tộc làm khán giả cười'], ['공연이 끝나면 아이들에게 탈을 씌워 줘요', 'gongyeoni kkeunnamyeon aideurege tareul ssiwo jwoyo', 'Diễn xong thì đội mặt nạ cho các em nhỏ'], ['엄마가 아기에게 밥을 먹여요', 'eommaga agiege babeul meogyeoyo', 'Mẹ cho em bé ăn cơm'], ['사진 좀 보여 주세요', 'sajin jom boyeo juseyo', 'Cho tôi xem ảnh với'], ['아이를 침대에 눕혀요', 'aireul chimdaee nupyeoyo', 'Đặt em bé nằm xuống giường']],
    text: 'Một số động từ thêm -이-, -히-, -리-, -기-, -우- (ít hơn: -구-, -추-) để thành nghĩa “làm cho (ai) …”: 먹다 → 먹이다 (cho ăn), 보다 → 보이다 (cho xem), 눕다 → 눕히다 (đặt nằm), 입다 → 입히다 (mặc cho), 울다 → 울리다 (làm khóc), 놀다 → 놀리다 (trêu chọc), 웃다 → 웃기다 (làm cười), 신다 → 신기다 (đi giày cho), 쓰다 → 씌우다 (đội cho), 자다 → 재우다 (ru ngủ), 타다 → 태우다 (chở), 맞다 → 맞추다 (làm cho khớp). Không có quy tắc chung, phải nhớ từng từ. Người làm là chủ ngữ, người bị khiến đi với 에게 hoặc 을/를. Đã học bị động -이/히/리/기- (보이다 = được nhìn thấy): một số từ giống hệt nhau, phải xem cả câu mới biết nghĩa. Cách nói khác: -게 하다 (먹게 하다) đã học.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '아빠가 아이에게 옷을 (  ).', ch: ['입혀요', '입어요', '입혀져요', '입고 싶어요'], a: 0, vi: 'Mặc cho người khác → 입히다 → 입혀요', pv: 'Bố (  ) quần áo cho con.', chv: ['mặc cho', 'tự mặc', 'được mặc vào', 'muốn mặc'] },
      { ins: '“Bạn tôi làm tôi cười bằng câu chuyện vui” nói thế nào?', ch: ['친구가 재미있는 이야기로 저를 웃겼어요.', '친구가 재미있는 이야기로 저를 웃었어요.', '친구가 재미있는 이야기로 저를 웃겨졌어요.', '친구가 재미있는 이야기로 저를 울렸어요.'], a: 0, vi: 'Làm cho ai cười → 웃기다 → 웃겼어요', chv: ['Bạn tôi làm tôi cười bằng câu chuyện vui.', 'sai: 웃다 là tự cười', 'sai', 'Bạn tôi làm tôi khóc (sai nghĩa)'] }
    ]
  },
  g_gire: {
    r: 'hahoe', title: '-는 길에', mean: 'trên đường (đi/về) …, nhân tiện đi … thì',
    rows: [['여기 오는 길에 약국에 들러서 파스를 샀어요', 'yeogi oneun gire yakguge deulleoseo paseureul sasseoyo', 'Trên đường đến đây tôi ghé hiệu thuốc mua miếng dán'], ['집에 가는 길에 시장에서 대추를 좀 사 가세요', 'jibe ganeun gire sijangeseo daechureul jom sa gaseyo', 'Trên đường về nhà, ghé chợ mua ít táo tàu nhé'], ['출근하는 길에 커피를 사요', 'chulgeunhaneun gire keopireul sayo', 'Trên đường đi làm tôi mua cà phê'], ['학교에 가는 길에 친구를 만났어요', 'hakgyoe ganeun gire chingureul mannasseoyo', 'Trên đường đến trường tôi gặp bạn'], ['산책하는 길에 우체국에 들를게요', 'sanchaekaneun gire ucheguge deureulgeyo', 'Nhân tiện đi dạo tôi sẽ ghé bưu điện']],
    text: 'Dùng với động từ đi lại như 가다, 오다, 출근하다, 퇴근하다, 산책하다: -는 길에 (오다 → 오는 길에, 가다 → 가는 길에). Danh từ: N 길에 hoặc N길에 (출장 길에, 퇴근길에). Nói trên đường đi đâu đó thì tiện làm thêm việc khác, hoặc gặp chuyện gì đó. Hay đi với 들르다 (ghé qua): 들러서, 들를게요. Vế sau có thể ở quá khứ, hiện tại, tương lai, và dùng được lời khuyên.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '퇴근하는 (  ) 마트에 들러서 우유를 샀어요.', ch: ['길에', '사이에', '반면에', '때마다'], a: 0, vi: 'Trên đường tan làm → 퇴근하는 길에', pv: 'Trên (  ) tan làm, tôi ghé siêu thị mua sữa.', chv: ['đường', 'trong lúc', 'ngược lại', 'mỗi khi'] },
      { ins: '“Trên đường về nhà tôi sẽ ghé tiệm bánh” nói thế nào?', ch: ['집에 가는 길에 빵집에 들를게요.', '집에 간 길에 빵집에 들를게요.', '집에 가는 길로 빵집에 들를게요.', '집에 가는 길에 빵집에 들었어요.'], a: 0, vi: '가다 → 가는 길에; 들르다 → 들를게요', chv: ['Trên đường về nhà tôi sẽ ghé tiệm bánh.', 'sai: 가는 길에', 'sai: dùng 길에', 'sai: 들르다 → 들렀어요'] }
    ]
  },
  g_dueo: {
    r: 'hahoe', title: '-아/어 두다', mean: 'làm sẵn, làm trước (để dùng về sau)',
    rows: [['한약은 제가 미리 달여 두었어요', 'hanyageun jega miri daryeo dueosseoyo', 'Thuốc thì tôi đã sắc sẵn rồi'], ['약 먹는 시간을 휴대폰에 적어 두세요', 'yak meongneun siganeul hyudaepone jeogeo duseyo', 'Hãy ghi sẵn giờ uống thuốc vào điện thoại'], ['잊어버리지 않게 알람을 맞춰 둘게요', 'ijeobeoriji anke allameul matchwo dulgeyo', 'Tôi sẽ đặt sẵn báo thức để không quên'], ['손님이 오시기 전에 방을 청소해 두었어요', 'sonnimi osigi jeone bangeul cheongsohae dueosseoyo', 'Trước khi khách đến tôi đã dọn sẵn phòng'], ['기차표를 미리 예매해 두세요', 'gichapyoreul miri yemaehae duseyo', 'Hãy đặt sẵn vé tàu trước']],
    text: 'Gốc có ㅏ, ㅗ: -아 두다 (사다 → 사 두다); gốc khác: -어 두다 (적다 → 적어 두다, 달이다 → 달여 두다, 맞추다 → 맞춰 두다); 하다 → 해 두다. Làm một việc trước rồi giữ nguyên kết quả để dùng về sau. Gần nghĩa -아/어 놓다; -아/어 두다 nhấn mạnh việc giữ kết quả lâu hơn. Văn nói hay rút gọn: 두었어요 → 뒀어요.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '내일 아침에 바쁘니까 오늘 밤에 가방을 (  ) 두세요.', ch: ['싸', '싸는', '쌀', '싸서'], a: 0, vi: '싸다 → 싸 두다 → 싸 두세요', pv: 'Sáng mai bận nên tối nay hãy (  ) sẵn cặp đi.', chv: ['soạn (sẵn)', 'đang soạn', 'sẽ soạn', 'soạn nên'] },
      { ins: '“Tôi đã mở sẵn cửa sổ rồi” nói thế nào?', ch: ['창문을 열어 두었어요.', '창문을 열어 둘어요.', '창문을 열 두었어요.', '창문을 열어서 두세요.'], a: 0, vi: '열다 → 열어 두었어요', chv: ['Tôi đã mở sẵn cửa sổ rồi.', 'sai', 'sai: thiếu 어', 'Mở cửa sổ rồi để đó đi (sai nghĩa)'] }
    ]
  }
});

TESTS.hahoe = [
  { sec: 'nghe', audio: '추석에 뭐 했어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['가족들하고 차례를 지내고 성묘를 갔어요.', '추석은 가을이에요.', '송편이 맛있어요.', '세 명이에요.'], a: 0, vi: 'Hỏi đã làm gì dịp Chuseok → kể việc đã làm.', pv: 'Dịp Chuseok bạn đã làm gì?', chv: ['Tôi cùng gia đình làm lễ cúng tổ tiên rồi đi tảo mộ.', 'Chuseok là mùa thu.', 'Bánh songpyeon ngon.', 'Ba người.'] },
  { sec: 'nghe', audio: '할머니께서 뭐라고 하셨어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['같이 송편을 빚자고 하셨어요.', '할머니는 건강하세요.', '송편은 동그래요.', '어제 오셨어요.'], a: 0, vi: 'Hỏi bà đã nói gì → kể lại lời rủ: -자고 하셨어요.', pv: 'Bà đã nói gì thế?', chv: ['Bà rủ cùng nặn bánh songpyeon.', 'Bà khoẻ mạnh.', 'Bánh songpyeon tròn.', 'Hôm qua bà đến.'] },
  { sec: 'nghe', audio: '민재 씨가 지금 어디에 있는지 알아요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['아마 탈춤 공연장에 있을걸요.', '민재 씨는 키가 커요.', '탈춤을 좋아해요.', '내일 만나요.'], a: 0, vi: 'Hỏi ở đâu → đoán: -(으)ㄹ걸요.', pv: 'Bạn có biết giờ anh Minjae đang ở đâu không?', chv: ['Chắc đang ở sân diễn múa mặt nạ đấy.', 'Anh Minjae cao.', 'Tôi thích múa mặt nạ.', 'Mai gặp nhé.'] },
  { sec: 'nghe', audio: '오늘 한의원에는 어떻게 왔어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['출근하는 길에 잠깐 들렀어요.', '한의원은 조용해요.', '침이 아파요.', '다음 주에 올게요.'], a: 0, vi: 'Hỏi đến bằng cách nào → nhân tiện trên đường: -는 길에.', pv: 'Hôm nay bạn đến phòng khám Đông y thế nào?', chv: ['Trên đường đi làm tôi ghé qua một lát.', 'Phòng khám Đông y yên tĩnh.', 'Kim châm đau.', 'Tuần sau tôi sẽ đến.'] },
  { sec: 'nghe', audio: '하회마을을 찾아 주신 관람객 여러분께 안내 말씀 드립니다. 잠시 후 오후 2시부터 탈춤 공연장에서 하회별신굿탈놀이 공연이 시작됩니다. 공연이 끝난 후에는 탈 쓰기 체험도 하실 수 있습니다.', ins: 'Thông báo nói gì?', ch: ['Buổi diễn bắt đầu lúc 2 giờ chiều, diễn xong có thể thử đeo mặt nạ', 'Buổi diễn bị huỷ', 'Buổi diễn bắt đầu lúc 2 giờ sáng', 'Phải mua vé mới được thử mặt nạ'], a: 0, vi: '오후 2시부터 = từ 2 giờ chiều; 공연이 끝난 후에는 탈 쓰기 체험 = diễn xong có trải nghiệm đeo mặt nạ', pv: 'Xin thông báo tới quý khách đến thăm làng Hahoe. Lát nữa, từ 2 giờ chiều, buổi diễn múa mặt nạ Hahoe Byeolsingut sẽ bắt đầu ở sân diễn. Sau buổi diễn quý khách có thể trải nghiệm đeo mặt nạ.' },
  { sec: 'nghe', audio: '한국에 처음 왔을 때 문화 차이 때문에 많이 당황했어요. 베트남에서는 밥그릇을 들고 먹는 반면에 한국에서는 들지 않고 먹어서 처음에는 어색했어요.', ins: 'Người nói thấy ngượng vì điều gì?', ch: ['Ở Hàn Quốc người ta ăn mà không bưng bát', 'Ở Hàn Quốc phải bưng bát lên ăn', 'Ở Việt Nam không bưng bát', 'Ở Hàn Quốc không dùng đũa'], a: 0, vi: '들지 않고 먹어서 = vì ăn mà không bưng lên; 어색했어요 = thấy ngượng; 당황하다 = bối rối', pv: 'Lần đầu đến Hàn Quốc tôi rất bối rối vì khác biệt văn hoá. Ở Việt Nam người ta bưng bát cơm lên ăn, ngược lại ở Hàn Quốc thì ăn mà không bưng lên, nên lúc đầu tôi thấy ngượng.' },
  { sec: 'đọc', ko: '[하회마을 나룻배 안내]\n· 운행 구간: 하회마을 ↔ 부용대\n· 운행 시간: 오전 9시 ~ 오후 5시\n· 강물이 많거나 바람이 세면 운행하지 않습니다.\n· 요금: 어른 5,000원, 어린이 3,000원', ins: 'Câu nào đúng?', ch: ['Nước sông lên cao hoặc gió mạnh thì đò không chạy', 'Đò chạy đến 9 giờ tối', 'Trẻ em đi miễn phí', 'Đò đi từ làng Hahoe đến Seoul'], a: 0, vi: '강물이 많거나 바람이 세면 운행하지 않습니다 = nếu nước sông lớn hoặc gió mạnh thì không chạy; 운행 = chạy (xe, tàu)', pv: '[Thông tin đò ngang làng Hahoe] Tuyến: làng Hahoe ↔ vách đá Buyongdae. Giờ chạy: 9 giờ sáng ~ 5 giờ chiều. Nước sông lớn hoặc gió mạnh thì không chạy. Giá: người lớn 5.000 won, trẻ em 3.000 won.' },
  { sec: 'đọc', ko: '가: 한약은 언제 받을 수 있어요?\n나: 어제 미리 (    ). 지금 가져가시면 돼요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['달여 두었어요', '달이는 길에', '달일걸요', '달이자고 했어요'], a: 0, vi: 'Đã làm sẵn từ trước → -아/어 두었어요.', pv: 'A: Khi nào tôi lấy được thuốc?  B: Hôm qua tôi đã (  ) rồi. Giờ anh mang về là được.', chv: ['sắc sẵn', 'trên đường sắc', 'chắc sẽ sắc', 'rủ sắc'] },
  { sec: 'đọc', ko: '가: 오늘 저녁에 뭐 먹을까요?\n나: 저는 (    ) 좋아요. 다 잘 먹어요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['뭐든지', '뭐라고', '뭐냐고', '뭐자고'], a: 0, vi: 'Cái gì cũng được → 뭐든지.', pv: 'A: Tối nay ăn gì nhỉ?  B: Tôi thì (  ) cũng được. Món nào tôi cũng ăn được.', chv: ['gì', 'nói gì', 'hỏi gì', '(sai)'] },
  { sec: 'đọc', ko: '안동 하회마을은 풍산 류씨가 600년 넘게 모여 사는 마을이다. 낙동강이 마을을 S자 모양으로 감싸며 흐르고 있어서 ‘하회(河回)’라는 이름이 붙었다. 2010년에는 유네스코 세계유산으로 지정되었다. 마을에는 지금도 주민들이 살고 있으며, 기와집과 초가집이 잘 보존되어 있다.', ins: 'Câu nào đúng với đoạn văn?', ch: ['Sông Nakdong chảy vòng quanh làng nên làng có tên Hahoe', 'Làng mới được xây năm 2010', 'Bây giờ không còn ai sống trong làng', 'Làng chỉ có nhà mái ngói'], a: 0, vi: '낙동강이 마을을 감싸며 흐르고 있어서 = vì sông Nakdong chảy bao quanh làng; 하회 (河回) = sông chảy vòng; 지정되었다 = được công nhận', pv: 'Làng Hahoe ở Andong là nơi dòng họ Ryu ở Pungsan sống quần tụ hơn 600 năm. Vì sông Nakdong chảy bao quanh làng theo hình chữ S nên làng có tên “Hahoe” (sông chảy vòng). Năm 2010 làng được công nhận là di sản thế giới UNESCO. Đến nay trong làng vẫn có người dân sinh sống, nhà mái ngói và nhà mái tranh được giữ gìn tốt.' }
];

Object.assign(NPCS, {
  grandokja: { name: 'Bà Okja', ko: '하회마을 할머니 이옥자', topic: 'chuseok' },
  elderryu: { name: 'Ông Seongho', ko: '종갓집 어르신 류성호', topic: 'etiquette' },
  talminjae: { name: 'Anh Minjae', ko: '탈춤 공연자 김민재', topic: 'maskdance' },
  hanuiheo: { name: 'Bác sĩ Yunjeong', ko: '한의사 허윤정', topic: 'herbal' },
  ferryjang: { name: 'Ông Deoksu', ko: '뱃사공 장덕수', topic: 'test' }
});

Object.assign(QUEST, {
  chuseok: { text: 'Nặn bánh songpyeon đón Chuseok cùng bà Okja trong sân nhà mái tranh', npc: 'grandokja' },
  etiquette: { text: 'Học lễ nghi với ông Seongho trước nhà trưởng tộc', npc: 'elderryu' },
  maskdance: { text: 'Xem múa mặt nạ cùng anh Minjae ở sân diễn', npc: 'talminjae' },
  herbal: { text: 'Đến phòng khám Đông y để bác sĩ Yunjeong bắt mạch', npc: 'hanuiheo' },
  test_hahoe: { text: 'Thi thử với ông lái đò Deoksu ở bến đò', npc: 'ferryjang' },
  done_hahoe: { text: 'Bạn đã học xong Vùng 20. Đi xe buýt ở cổng phía đông tới Vùng 21 (Chuncheon)', npc: null }
});

TEST_INTRO.hahoe = [
  { s: 'npc', ko: '어서 와요. 나는 이 나루에서 40년 동안 나룻배를 저은 장덕수예요.', rom: 'eoseo wayo. naneun i narueseo sasimnyeon dongan narutbaereul jeoeun jang deoksuyeyo.', vi: 'Vào đây cháu. Ông là Jang Deoksu, đã chèo đò ở bến này 40 năm rồi.' },
  { s: 'npc', ko: '강을 건널 때처럼 서두르지 말고, 한 문제씩 천천히 건너가 봐요!', rom: 'gangeul geonneol ttaecheoreom seodureuji malgo, han munjessik cheoncheonhi geonneoga bwayo!', vi: 'Như khi qua sông, đừng vội vàng, cháu cứ từ từ vượt qua từng câu một nhé! 6 câu nghe, 4 câu đọc, giống đề TOPIK II.' }
];
