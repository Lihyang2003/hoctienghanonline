// Hàn Du Ký — Vùng 28: Thành phố công nghiệp Ulsan cuối hè (TOPIK 5, vùng 1). Kinh tế và giá cả, lao động và việc làm, công nghiệp và đổi mới, hồi sinh dòng sông
REGIONS.ulsan = { n: 28, lv: 5, name: 'Thành phố công nghiệp Ulsan cuối hè', ko: '늦여름 산업도시 울산', short: 'Ulsan', topics: ['economy', 'labor', 'industry', 'restore'], test: 'whalego', explore: 'ulsanport', spawn: [130, 640] };
REGION_ORDER.push('ulsan');
Object.assign(TOPIC_NAME, { economy: 'Kinh tế và giá cả', labor: 'Lao động và việc làm', industry: 'Công nghiệp và đổi mới', restore: 'Hồi sinh dòng sông', ulsanport: 'Khám phá Ulsan' });
Object.assign(TOPIC_KO, { economy: '경제와 물가', labor: '노동과 고용', industry: '산업과 혁신', restore: '생태 복원', ulsanport: '울산 태화강과 장생포' });

Object.assign(W, {
  // ── Kinh tế và giá cả ──
  mulga: { ko: '물가', rom: 'mulkka', vi: 'Vật giá, giá cả nói chung (물가가 오르다 = giá cả tăng)', t: 'economy', ic: 'i:ulprices' },
  geumni: { ko: '금리', rom: 'geumni', vi: 'Lãi suất (금리를 올리다 = tăng lãi suất)', t: 'economy', ic: 'i:ulinterest' },
  hwannyul: { ko: '환율', rom: 'hwanyul', vi: 'Tỷ giá hối đoái (giá đổi tiền nước này sang tiền nước khác)', t: 'economy', ic: 'i:ulexrate' },
  suchul: { ko: '수출', rom: 'suchul', vi: 'Xuất khẩu (수출하다); ngược lại là 수입 = nhập khẩu', t: 'economy', ic: 'i:ulexport' },
  bulhwang: { ko: '불황', rom: 'bulhwang', vi: 'Thời kỳ kinh tế đình trệ, buôn bán ế ẩm', t: 'economy', ic: 'i:ulrecession' },
  sangseung: { ko: '상승하다', rom: 'sangseunghada', vi: 'Tăng lên (giá, nhiệt độ, tỷ lệ…)', t: 'economy', ic: 'i:ulrise' },
  harak: { ko: '하락하다', rom: 'harakada', vi: 'Giảm xuống, sụt (giá, tỷ lệ…)', t: 'economy', ic: 'i:ulfall' },
  sobisimni: { ko: '소비 심리', rom: 'sobi simni', vi: 'Tâm lý tiêu dùng (người dân muốn tiêu tiền nhiều hay ít)', t: 'economy', ic: 'i:ulspend' },
  gagyebuchae: { ko: '가계 부채', rom: 'gagye buchae', vi: 'Nợ của các hộ gia đình', t: 'economy', ic: 'i:uldebt' },
  s_mulga: { ko: '요즘 물가가 많이 올라서 장바구니가 가벼워졌다는 말이 많아요.', rom: 'yojeum mulkkaga mani ollaseo jangbaguniga gabyeowojyeottaneun mari manayo.', vi: 'Dạo này giá cả tăng nhiều nên nhiều người than rằng giỏ đi chợ nhẹ hẳn đi.', t: 'economy' },
  s_bulguhago: { ko: '수출이 늘었음에도 불구하고 사람들은 경제가 어렵다고 느껴요.', rom: 'suchuri neureosseumedo bulguhago saramdeureun gyeongjega eoryeoptago neukkyeoyo.', vi: 'Mặc dù xuất khẩu tăng, người dân vẫn cảm thấy kinh tế khó khăn.', t: 'economy' },
  s_bulguhago2: { ko: '월급이 올랐음에도 불구하고 생활은 더 빠듯해진 것 같아요.', rom: 'wolgeubi ollasseumedo bulguhago saenghwareun deo ppadeutaejin geot gatayo.', vi: 'Mặc dù lương đã tăng, cuộc sống có vẻ còn chật vật hơn.', t: 'economy' },
  s_bulgwa: { ko: '올해 월급 인상률은 2%에 불과했지만 물가는 4%나 올랐어요.', rom: 'olhae wolgeup insangnyureun i peosenteue bulgwahaetjjiman mulkkaneun sa peosenteuna ollasseoyo.', vi: 'Năm nay lương chỉ tăng vỏn vẹn 2% mà giá cả tăng tới 4%.', t: 'economy' },
  s_bulgwa2: { ko: '제 용돈도 한 달에 20만 원에 불과해서 아껴 써야 해요.', rom: 'je yongdondo han dare isimman wone bulgwahaeseo akkyeo sseoya haeyo.', vi: 'Tiền tiêu vặt của tôi cũng chỉ có 200 nghìn won một tháng nên phải tiêu dè sẻn.', t: 'economy' },
  s_hwannyul: { ko: '환율이 오르면 수입품 가격도 함께 상승해요.', rom: 'hwanyuri oreumyeon suipum gagyeokdo hamkke sangseunghaeyo.', vi: 'Tỷ giá hối đoái tăng thì giá hàng nhập khẩu cũng tăng theo.', t: 'economy' },
  s_sobi: { ko: '금리가 오르면 가계 부채 부담이 커져서 소비 심리가 위축돼요.', rom: 'geumniga oreumyeon gagye buchae budami keojyeoseo sobi simniga wichukttwaeyo.', vi: 'Lãi suất tăng thì gánh nặng nợ hộ gia đình lớn hơn, nên tâm lý tiêu dùng co lại.', t: 'economy' },

  // ── Lao động và việc làm ──
  geulloja: { ko: '근로자', rom: 'geulloja', vi: 'Người lao động (làm công ăn lương)', t: 'labor', ic: 'i:ulworker' },
  goyong: { ko: '고용', rom: 'goyong', vi: 'Việc thuê, tuyển người làm (고용하다); 고용 안정 = việc làm ổn định', t: 'labor', ic: 'i:ulhire' },
  bijeonggyujik: { ko: '비정규직', rom: 'bijeonggyujik', vi: 'Lao động không chính thức (hợp đồng ngắn hạn); ngược lại là 정규직 = lao động chính thức', t: 'labor', ic: 'i:ultemp' },
  sanjae: { ko: '산업 재해', rom: 'saneop jaehae', vi: 'Tai nạn lao động (gọi tắt là 산재)', t: 'labor', ic: 'i:ulaccident' },
  anjeonsuchik: { ko: '안전 수칙', rom: 'anjeon suchik', vi: 'Quy tắc an toàn', t: 'labor', ic: 'i:ulsafety' },
  gyodae: { ko: '교대 근무', rom: 'gyodae geunmu', vi: 'Làm việc theo ca, thay ca', t: 'labor', ic: 'i:ulshift' },
  nojo: { ko: '노동조합', rom: 'nodongjohap', vi: 'Công đoàn (gọi tắt là 노조)', t: 'labor', ic: 'i:ulunion' },
  choejeoimgeum: { ko: '최저 임금', rom: 'choejeo imgeum', vi: 'Lương tối thiểu (mức lương thấp nhất theo luật)', t: 'labor', ic: 'i:ulminwage' },
  anjeonmo: { ko: '안전모', rom: 'anjeonmo', vi: 'Mũ bảo hộ', t: 'labor', ic: 'i:ulhardhat' },
  s_geullo: { ko: '이 조선소에서는 근로자 만 명이 교대 근무를 하면서 배를 만들어요.', rom: 'i joseonsoeseoneun geulloja man myeongi gyodae geunmureul hamyeonseo baereul mandeureoyo.', vi: 'Ở xưởng đóng tàu này, mười nghìn người lao động làm theo ca để đóng tàu.', t: 'labor' },
  s_debanhae: { ko: '정규직은 고용이 안정적인 데 반해 비정규직은 계약이 끝나면 일을 그만둬야 해요.', rom: 'jeonggyujigeun goyongi anjeongjeogin de banhae bijeonggyujigeun gyeyagi kkeunnamyeon ireul geumandwoya haeyo.', vi: 'Lao động chính thức có việc làm ổn định, trong khi lao động không chính thức hết hợp đồng là phải nghỉ việc.', t: 'labor' },
  s_debanhae2: { ko: '제 고향은 일자리가 부족한 데 반해 울산은 일자리가 많은 편이네요.', rom: 'je gohyangeun iljariga bujokan de banhae ulsaneun iljariga maneun pyeonineyo.', vi: 'Quê tôi thiếu việc làm, trong khi Ulsan thì khá nhiều việc làm nhỉ.', t: 'labor' },
  s_hani: { ko: '일이 늦어지는 한이 있더라도 안전 수칙은 꼭 지켜야 해요.', rom: 'iri neujeojineun hani itteorado anjeon suchigeun kkok jikyeoya haeyo.', vi: 'Dù công việc có bị chậm đi nữa, quy tắc an toàn nhất định phải giữ.', t: 'labor' },
  s_hani2: { ko: '네, 땀이 나는 한이 있더라도 안전모는 꼭 쓸게요.', rom: 'ne, ttami naneun hani itteorado anjeonmoneun kkok sseulgeyo.', vi: 'Vâng, dù có đổ mồ hôi đi nữa cháu cũng nhất định đội mũ bảo hộ.', t: 'labor' },
  s_sanjae: { ko: '산업 재해를 줄이려면 회사와 근로자가 함께 노력해야 해요.', rom: 'saneop jaehaereul juriryeomyeon hoesawa geullojaga hamkke noryeokaeya haeyo.', vi: 'Muốn giảm tai nạn lao động thì công ty và người lao động phải cùng nỗ lực.', t: 'labor' },
  s_choejeo: { ko: '최저 임금이 오르면 근로자의 생활은 나아지지만 작은 가게는 부담이 커져요.', rom: 'choejeo imgeumi oreumyeon geullojaui saenghwareun naajijiman jageun gageneun budami keojyeoyo.', vi: 'Lương tối thiểu tăng thì đời sống người lao động khá lên, nhưng gánh nặng của các cửa hàng nhỏ lớn hơn.', t: 'labor' },

  // ── Công nghiệp và đổi mới ──
  jejoeop: { ko: '제조업', rom: 'jejoeop', vi: 'Ngành chế tạo, sản xuất (làm ra hàng hóa trong nhà máy)', t: 'industry', ic: 'i:ulmanufact' },
  cheomdan: { ko: '첨단', rom: 'cheomdan', vi: 'Tiên tiến nhất, mũi nhọn (첨단 기술 = công nghệ cao)', t: 'industry', ic: 'i:ulhightech' },
  gyeongjaengnyeok: { ko: '경쟁력', rom: 'gyeongjaengnyeok', vi: 'Sức cạnh tranh', t: 'industry', ic: 'i:ulcompete' },
  suso: { ko: '수소', rom: 'suso', vi: 'Khí hydro (수소차 = ô tô chạy bằng hydro)', t: 'industry', ic: 'i:ulhydrogen' },
  saengsanseong: { ko: '생산성', rom: 'saengsanseong', vi: 'Năng suất (làm ra được bao nhiêu trong một khoảng thời gian)', t: 'industry', ic: 'i:ulproductivity' },
  jaegyoyuk: { ko: '재교육', rom: 'jaegyoyuk', vi: 'Đào tạo lại (học kỹ năng mới cho công việc)', t: 'industry', ic: 'i:ulretrain' },
  hyeoksin: { ko: '혁신', rom: 'hyeoksin', vi: 'Sự đổi mới, cách tân', t: 'industry', ic: 'i:ulinnovate' },
  jeongicha: { ko: '전기차', rom: 'jeongicha', vi: 'Ô tô điện', t: 'industry', ic: 'i:ulev' },
  daeche: { ko: '대체하다', rom: 'daechehada', vi: 'Thay thế', t: 'industry', ic: 'i:ulreplace' },
  s_jejo: { ko: '울산은 자동차, 배, 석유 화학 같은 제조업이 발달한 도시예요.', rom: 'ulsaneun jadongcha, bae, seogyu hwahak gateun jejoeobi baldalhan dosiyeyo.', vi: 'Ulsan là thành phố phát triển các ngành chế tạo như ô tô, tàu thủy, hóa dầu.', t: 'industry' },
  s_suso: { ko: '수소차는 달릴 때 물만 나오기 때문에 공기를 더럽히지 않아요.', rom: 'susochaneun dallil ttae mulman naogi ttaemune gonggireul deoreopiji anayo.', vi: 'Ô tô chạy hydro khi chạy chỉ thải ra nước nên không làm bẩn không khí.', t: 'industry' },
  s_apseo: { ko: '공장을 자동화하기에 앞서 직원들의 재교육부터 시작했어요.', rom: 'gongjangeul jadonghwahagie apseo jigwondeurui jaegyoyukbuteo sijakaesseoyo.', vi: 'Trước khi tự động hóa nhà máy, chúng tôi bắt đầu từ việc đào tạo lại nhân viên.', t: 'industry' },
  s_apseo2: { ko: '저도 발표하기에 앞서 자료를 꼼꼼히 확인해요.', rom: 'jeodo balpyohagie apseo jaryoreul kkomkkomhi hwaginhaeyo.', vi: 'Tôi cũng kiểm tra tài liệu thật kỹ trước khi thuyết trình.', t: 'industry' },
  s_makron: { ko: '요즘은 나이를 막론하고 누구나 새로운 기술을 배워야 해요.', rom: 'yojeumeun naireul mangnonhago nuguna saeroun gisureul baewoya haeyo.', vi: 'Dạo này bất kể tuổi tác, ai cũng phải học công nghệ mới.', t: 'industry' },
  s_makron2: { ko: '맞아요, 직업을 막론하고 컴퓨터를 못 쓰면 일하기 힘들어요.', rom: 'majayo, jigeobeul mangnonhago keompyuteoreul mot sseumyeon ilhagi himdeureoyo.', vi: 'Đúng vậy, bất kể nghề gì, không dùng được máy tính thì khó làm việc.', t: 'industry' },
  s_daeche: { ko: '로봇이 사람의 일을 대체하면 일자리가 줄어들까 봐 걱정하는 사람도 있어요.', rom: 'robosi saramui ireul daechehamyeon iljariga jureodeulkka bwa geokjjeonghaneun saramdo isseoyo.', vi: 'Cũng có người lo rằng robot thay thế công việc của con người thì việc làm sẽ giảm đi.', t: 'industry' },

  // ── Hồi sinh dòng sông ──
  hacheon: { ko: '하천', rom: 'hacheon', vi: 'Sông ngòi, sông suối (nói chung)', t: 'restore', ic: 'i:ulstream' },
  dayangseong: { ko: '생물 다양성', rom: 'saengmul dayangseong', vi: 'Đa dạng sinh học: nhiều loài sinh vật cùng sống ở một nơi', t: 'restore', ic: 'i:ulbiodiv' },
  sujil: { ko: '수질', rom: 'sujil', vi: 'Chất lượng nước', t: 'restore', ic: 'i:ulwater' },
  pyesu: { ko: '폐수', rom: 'pyesu', vi: 'Nước thải (từ nhà máy, nhà ở)', t: 'restore', ic: 'i:ulwaste' },
  doesallida: { ko: '되살리다', rom: 'doesallida', vi: 'Làm sống lại, hồi sinh', t: 'restore', ic: 'i:ulrevive' },
  akchwi: { ko: '악취', rom: 'akchwi', vi: 'Mùi hôi thối', t: 'restore', ic: 'i:ulstench' },
  jeonghwa: { ko: '정화', rom: 'jeonghwa', vi: 'Sự lọc sạch, làm sạch (정화하다)', t: 'restore', ic: 'i:ulpurify' },
  sanran: { ko: '산란', rom: 'sallan', vi: 'Sự đẻ trứng (của cá, chim…)', t: 'restore', ic: 'i:ulspawn' },
  hoegwi: { ko: '회귀', rom: 'hoegwi', vi: 'Sự quay trở về (cá hồi bơi về nơi mình sinh ra)', t: 'restore', ic: 'i:ulhoming' },
  s_hacheon: { ko: '태화강은 울산 시내를 가로질러 바다로 흘러가는 하천이에요.', rom: 'taehwagangeun ulsan sinaereul garojilleo badaro heulleoganeun hacheonieyo.', vi: 'Sông Taehwa là con sông chảy ngang qua trung tâm Ulsan rồi đổ ra biển.', t: 'restore' },
  s_dareum: { ko: '30년 전만 해도 이 강은 폐수 때문에 죽은 강이나 다름없었어요.', rom: 'samsimnyeon jeonman haedo i gangeun pyesu ttaemune jugeun gangina dareumeopseosseoyo.', vi: 'Chỉ 30 năm trước, vì nước thải mà con sông này chẳng khác gì một dòng sông chết.', t: 'restore' },
  s_dareum2: { ko: '와, 지금은 거의 새로 태어난 강이나 다름없네요.', rom: 'wa, jigeumeun geoui saero taeeonan gangina dareumeomneyo.', vi: 'Ồ, giờ thì chẳng khác gì một dòng sông mới sinh ra nhỉ.', t: 'restore' },
  s_pyesu: { ko: '공장 폐수를 깨끗하게 정화한 뒤에 내보내면서 수질이 좋아졌어요.', rom: 'gongjang pyesureul kkaekkeutage jeonghwahan dwie naebonaemyeonseo sujiri joajyeosseoyo.', vi: 'Từ khi nước thải nhà máy được lọc sạch rồi mới xả ra, chất lượng nước đã tốt lên.', t: 'restore' },
  s_iraero: { ko: '강을 복원한 이래로 해마다 가을이 되면 연어가 돌아와요.', rom: 'gangeul bogwonhan iraero haemada gaeuri doemyeon yeoneoga dorawayo.', vi: 'Từ khi con sông được phục hồi, năm nào cứ đến mùa thu là cá hồi lại quay về.', t: 'restore' },
  s_iraero2: { ko: '저도 한국에 온 이래로 매일 한국어 일기를 쓰고 있어요.', rom: 'jeodo hanguge on iraero maeil hangugeo ilgireul sseugo isseoyo.', vi: 'Tôi cũng viết nhật ký bằng tiếng Hàn mỗi ngày kể từ khi đến Hàn Quốc.', t: 'restore' },
  s_hoegwi: { ko: '연어는 산란을 하려고 자기가 태어난 강으로 회귀해요.', rom: 'yeoneoneun sallaneul haryeogo jagiga taeeonan gangeuro hoegwihaeyo.', vi: 'Cá hồi quay về con sông nơi mình sinh ra để đẻ trứng.', t: 'restore' },

  // ── Khám phá Ulsan (biển hiệu, đồ vật) ──
  ul_joseonso: { ko: '조선소', rom: 'joseonso', vi: 'Xưởng đóng tàu. Ulsan có một trong những xưởng đóng tàu lớn nhất thế giới', t: 'ulsanport' },
  ul_keurein: { ko: '크레인', rom: 'keurein', vi: 'Cần cẩu (loại khổng lồ ở xưởng đóng tàu gọi là 골리앗 크레인)', t: 'ulsanport' },
  ul_susochungjeonso: { ko: '수소 충전소', rom: 'suso chungjeonso', vi: 'Trạm nạp khí hydro cho ô tô', t: 'ulsanport' },
  ul_goraebangmulgwan: { ko: '고래박물관', rom: 'goraebangmulgwan', vi: 'Bảo tàng cá voi ở làng Jangsaengpo, xưa là làng săn cá voi. Hàn Quốc đã cấm săn cá voi từ năm 1986', t: 'ulsanport' },
  ul_keonteineo: { ko: '컨테이너', rom: 'keonteineo', vi: 'Thùng container chở hàng xuất khẩu', t: 'ulsanport' },
  ul_amgakhwa: { ko: '반구대 암각화', rom: 'bangudae amgakhwa', vi: 'Tranh khắc đá Bangudae: hình cá voi, hươu, người đi săn được khắc lên vách đá từ thời tiền sử', t: 'ulsanport' },
  ul_gorae: { ko: '고래', rom: 'gorae', vi: 'Cá voi. Ulsan còn được gọi là thành phố cá voi', t: 'ulsanport' },
  ul_taehwaru: { ko: '태화루', rom: 'taehwaru', vi: 'Taehwaru: lầu gỗ truyền thống bên sông Taehwa', t: 'ulsanport' },
  ul_simnidaesup: { ko: '십리대숲', rom: 'simnidaesup', vi: 'Rừng tre mười dặm (십 리 ≈ 4 km) dọc sông Taehwa', t: 'ulsanport' },
  ul_daenamu: { ko: '대나무', rom: 'daenamu', vi: 'Cây tre', t: 'ulsanport' },
  ul_ganjeolgot: { ko: '간절곶', rom: 'ganjeolgot', vi: 'Mũi Ganjeolgot ở Ulsan, một trong những nơi đón bình minh năm mới sớm nhất trên đất liền Hàn Quốc', t: 'ulsanport' },
  ul_yeoneo: { ko: '연어', rom: 'yeoneo', vi: 'Cá hồi. Mỗi mùa thu cá hồi bơi ngược sông Taehwa về nơi chúng sinh ra', t: 'ulsanport' },
  ul_baengno: { ko: '백로', rom: 'baengno', vi: 'Cò trắng. Rừng tre bên sông Taehwa là nơi cò trắng về làm tổ mỗi mùa hè', t: 'ulsanport' }
});

Object.assign(TOPICS, {
  economy: {
    npc: 'ecojoo',
    steps: [
      { s: 'npc', ko: '반가워요. 저는 경제 연구소에서 일하는 주민아예요. 울산은 처음이에요?', rom: 'bangawoyo. jeoneun gyeongje yeongusoeseo ilhaneun juminayeyo. ulsaneun cheoeumieyo?', vi: 'Rất vui được gặp bạn. Tôi là Joo Mina, làm ở viện nghiên cứu kinh tế. Bạn đến Ulsan lần đầu à?' },
      { learn: ['mulga', 'geumni'] },
      { q: 'lp', w: 'mulga' },
      { q: 'rp', w: 'geumni' },
      { s: 'npc', w: 's_mulga' },
      { r: [['정말요? 물가가 왜 이렇게 오르는 거예요?', 'jeongmallyo? mulkkaga wae ireoke oreuneun geoyeyo?', 'Thật ạ? Sao giá cả lại tăng thế này ạ?'], ['네, 저는 장바구니를 먹어요.', 'ne, jeoneun jangbagunireul meogeoyo.', 'Vâng, tôi ăn giỏ đi chợ.', 'Vô lý: giỏ đi chợ để đựng đồ'], 'aniyo'], ok: [0], h: 'Hỏi vì sao giá cả lại tăng như vậy' },
      { learn: ['hwannyul', 'suchul'] },
      { q: 'lp', w: 'hwannyul' },
      { q: 'rp', w: 'suchul' },
      { s: 'npc', ko: '울산은 자동차와 배를 많이 수출하는 도시라서 환율이 바뀌면 지역 경제도 크게 흔들려요.', rom: 'ulsaneun jadongchawa baereul mani suchulhaneun dosiraseo hwanyuri bakkwimyeon jiyeok gyeongjedo keuge heundeullyeoyo.', vi: 'Ulsan là thành phố xuất khẩu nhiều ô tô và tàu thủy nên tỷ giá thay đổi là kinh tế địa phương cũng chao đảo mạnh.' },
      { gram: 'g_bulguhago' },
      { s: 'npc', w: 's_bulguhago' },
      { s: 'npc', ko: '여러분 생활은 어때요? 수입이 늘었는데도 여유가 없다고 느낀 적 있어요?', rom: 'yeoreobun saenghwareun eottaeyo? suibi neureonneundedo yeoyuga eoptago neukkin jeok isseoyo?', vi: 'Cuộc sống của bạn thế nào? Bạn từng thấy dù thu nhập tăng mà vẫn không dư dả chưa?' },
      { r: ['s_bulguhago2', ['월급이 올랐음에 불구하고 생활은 더 빠듯해진 것 같아요.', 'wolgeubi ollasseume bulguhago saenghwareun deo ppadeutaejin geot gatayo.', '(sai)', 'Mẫu: -(으)ㅁ에도 불구하고 → 올랐음에도'], ['월급이 올랐음에도 불구하고 생활이 훨씬 여유로워졌어요.', 'wolgeubi ollasseumedo bulguhago saenghwari hwolssin yeoyurowojyeosseoyo.', 'Mặc dù lương tăng, cuộc sống dư dả hơn hẳn.', 'Sai ý: "mặc dù" phải đi với kết quả trái ngược']], ok: [0], h: 'Nói: mặc dù lương đã tăng, cuộc sống có vẻ còn chật vật hơn' },
      { learn: ['bulhwang', 'sangseung'] },
      { q: 'lp', w: 'bulhwang' },
      { q: 'rp', w: 'sangseung' },
      { s: 'npc', ko: '불황이 오면 회사들이 투자를 줄이고, 그러면 일자리도 줄어들어요.', rom: 'bulhwangi omyeon hoesadeuri tujareul jurigo, geureomyeon iljarido jureodeureoyo.', vi: 'Khi suy thoái đến, các công ty cắt giảm đầu tư, rồi việc làm cũng giảm theo.' },
      { gram: 'g_bulgwa' },
      { s: 'npc', w: 's_bulgwa' },
      { s: 'npc', ko: '용돈이나 월급이 생각보다 적다고 느낀 적 있어요? 얼마예요?', rom: 'yongdonina wolgeubi saenggakppoda jeoktago neukkin jeok isseoyo? eolmayeyo?', vi: 'Bạn từng thấy tiền tiêu vặt hay lương ít hơn mình nghĩ chưa? Bao nhiêu?' },
      { r: ['s_bulgwa2', ['제 용돈도 한 달에 20만 원이 불과해서 아껴 써야 해요.', 'je yongdondo han dare isimman woni bulgwahaeseo akkyeo sseoya haeyo.', '(sai)', 'Mẫu: N에 불과하다 → 20만 원에 불과해서'], ['제 용돈은 한 달에 20만 원에 불과해서 돈이 너무 많이 남아요.', 'je yongdoneun han dare isimman wone bulgwahaeseo doni neomu mani namayo.', 'Tiền tiêu vặt chỉ có 200 nghìn won nên dư quá nhiều tiền.', 'Vô lý: "chỉ có" mà lại dư nhiều']], ok: [0], h: 'Nói: tiền tiêu vặt của bạn chỉ có 200 nghìn won một tháng nên phải tiêu dè sẻn' },
      { learn: ['harak', 'sobisimni'] },
      { q: 'lp', w: 'harak' },
      { q: 'rp', w: 'sobisimni' },
      { s: 'npc', w: 's_hwannyul' },
      { s: 'npc', ko: '반대로 환율이 하락하면 해외여행은 싸지지만 수출 기업은 걱정이 많아져요.', rom: 'bandaero hwanyuri harakamyeon haeoeyeohaengeun ssajijiman suchul gieobeun geokjjeongi manajyeoyo.', vi: 'Ngược lại, tỷ giá giảm thì du lịch nước ngoài rẻ đi, nhưng các công ty xuất khẩu lại lo hơn.' },
      { learn: ['gagyebuchae'] },
      { q: 'rp', w: 'gagyebuchae' },
      { s: 'npc', w: 's_sobi' },
      { q: 'build', w: 's_bulguhago', tiles: ['수출이', '늘었음에도', '불구하고', '사람들은', '경제가', '어렵다고', '느껴요.'], extra: ['늘었음에'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[울산 경제 동향 (8월)]\n· 수출: 지난달보다 3% 상승 (자동차, 배)\n· 물가 상승률: 3.8%\n· 기준 금리: 그대로 유지\n· 소비 심리: 지난달보다 조금 하락', ch: ['Xuất khẩu tăng so với tháng trước', 'Lãi suất cơ bản đã tăng', 'Tâm lý tiêu dùng tăng mạnh', 'Giá cả giảm 3,8%'], a: 0, vi: '수출: 지난달보다 3% 상승 = xuất khẩu tăng 3% so với tháng trước; 그대로 유지 = giữ nguyên', pv: '[Tình hình kinh tế Ulsan (tháng 8)] Xuất khẩu: tăng 3% so với tháng trước (ô tô, tàu thủy). Tỷ lệ tăng giá: 3,8%. Lãi suất cơ bản: giữ nguyên. Tâm lý tiêu dùng: giảm nhẹ so với tháng trước.' },
      { q: 'mc', ins: 'Nghe: người nói làm gì để tiết kiệm?', audio: '요즘 장을 보러 가면 같은 돈으로 살 수 있는 물건이 예전보다 훨씬 적어요. 그래서 저는 할인 쿠폰을 모으고, 필요한 것만 목록에 적어서 사요. 외식도 한 달에 두 번으로 줄였어요.', ch: ['Chỉ mua những thứ đã ghi trong danh sách', 'Ngày nào cũng ăn ngoài', 'Vay ngân hàng để mua sắm', 'Không bao giờ đi chợ'], a: 0, vi: '필요한 것만 목록에 적어서 사요 = chỉ ghi những thứ cần vào danh sách rồi mua', pv: 'Dạo này đi chợ, cùng một số tiền mà mua được ít đồ hơn trước nhiều. Vì vậy tôi gom phiếu giảm giá, chỉ ghi những thứ cần vào danh sách rồi mua. Ăn ngoài tôi cũng giảm xuống còn hai lần một tháng.' },
      { q: 'type', w: 'mulga' },
      { q: 'dict', w: 'geumni' },
      { s: 'npc', ko: '오늘 이야기 재미있었어요? 이제 뉴스에서 경제 이야기가 나오면 잘 들릴 거예요.', rom: 'oneul iyagi jaemiisseosseoyo? ije nyuseueseo gyeongje iyagiga naomyeon jal deullil geoyeyo.', vi: 'Hôm nay câu chuyện có thú vị không? Giờ thì khi tin tức nói về kinh tế, bạn sẽ nghe hiểu được rồi.' },
      { r: [['네, 이제 경제 뉴스도 무섭지 않아요!', 'ne, ije gyeongje nyuseudo museopjji anayo!', 'Vâng, giờ tôi không sợ tin tức kinh tế nữa!'], ['아니요, 경제는 먹는 거예요.', 'aniyo, gyeongjeneun meongneun geoyeyo.', 'Không, kinh tế là đồ ăn.', 'Vô lý: kinh tế không phải đồ ăn'], 'aniyo'], ok: [0], h: 'Nói giờ bạn không sợ tin tức kinh tế nữa' }
    ]
  },
  labor: {
    npc: 'safetykwak',
    steps: [
      { s: 'npc', ko: '어이, 거기! 조선소 안에서는 안전모부터 써야 해요. 나는 안전 관리자 곽동수예요.', rom: 'eoi, geogi! joseonso aneseoneun anjeonmobuteo sseoya haeyo. naneun anjeon gwallija gwakttongsuyeyo.', vi: 'Này, cháu kia! Trong xưởng đóng tàu thì phải đội mũ bảo hộ trước đã. Chú là Kwak Dongsu, quản lý an toàn.' },
      { learn: ['anjeonmo', 'geulloja'] },
      { q: 'lp', w: 'anjeonmo' },
      { q: 'rp', w: 'geulloja' },
      { s: 'npc', w: 's_geullo' },
      { r: [['와, 만 명이나요? 다들 몇 시간씩 일해요?', 'wa, man myeonginayo? dadeul myeot siganssik ilhaeyo?', 'Ồ, tận mười nghìn người ạ? Mỗi người làm mấy tiếng ạ?'], ['네, 배는 하늘을 날아요.', 'ne, baeneun haneureul narayo.', 'Vâng, tàu bay trên trời.', 'Vô lý: tàu chạy trên biển'], 'aniyo'], ok: [0], h: 'Ngạc nhiên vì có tận mười nghìn người và hỏi mỗi người làm mấy tiếng' },
      { learn: ['goyong', 'bijeonggyujik'] },
      { q: 'lp', w: 'goyong' },
      { q: 'rp', w: 'bijeonggyujik' },
      { s: 'npc', ko: '요즘은 젊은 사람을 고용하기가 쉽지 않아요. 그리고 같은 일을 해도 비정규직은 월급이 더 적은 경우가 많아요.', rom: 'yojeumeun jeolmeun sarameul goyonghagiga swipjji anayo. geurigo gateun ireul haedo bijeonggyujigeun wolgeubi deo jeogeun gyeonguga manayo.', vi: 'Dạo này tuyển người trẻ không dễ. Mà cùng làm một việc nhưng lao động không chính thức thường lương thấp hơn.' },
      { gram: 'g_debanhae' },
      { s: 'npc', w: 's_debanhae' },
      { s: 'npc', ko: '여러분 고향은 어때요? 울산과 비교하면 일자리가 많아요?', rom: 'yeoreobun gohyangeun eottaeyo? ulsangwa bigyohamyeon iljariga manayo?', vi: 'Quê cháu thế nào? So với Ulsan thì có nhiều việc làm không?' },
      { r: ['s_debanhae2', ['제 고향은 일자리가 부족한 데 반하고 울산은 일자리가 많은 편이네요.', 'je gohyangeun iljariga bujokan de banhago ulsaneun iljariga maneun pyeonineyo.', '(sai)', 'Mẫu: -(으)ㄴ/는 데 반해 → 부족한 데 반해'], ['제 고향은 일자리가 부족한 데 반해 울산도 일자리가 부족하네요.', 'je gohyangeun iljariga bujokan de banhae ulsando iljariga bujokaneyo.', 'Quê tôi thiếu việc, trong khi Ulsan cũng thiếu việc.', 'Sai ý: -는 데 반해 dùng để so hai điều trái ngược']], ok: [0], h: 'Nói: quê bạn thiếu việc làm, trong khi Ulsan khá nhiều việc làm' },
      { learn: ['anjeonsuchik', 'sanjae'] },
      { q: 'lp', w: 'anjeonsuchik' },
      { q: 'rp', w: 'sanjae' },
      { s: 'npc', ko: '배를 만드는 일은 높은 곳에서 무거운 철판을 다루는 일이라서 위험해요. 작은 실수가 큰 사고로 이어질 수 있어요.', rom: 'baereul mandeuneun ireun nopeun goseseo mugeoun cheolpaneul daruneun iriraseo wiheomhaeyo. jageun silsuga keun sagoro ieojil su isseoyo.', vi: 'Đóng tàu là việc xử lý những tấm thép nặng ở trên cao nên nguy hiểm. Sai sót nhỏ cũng có thể dẫn tới tai nạn lớn.' },
      { gram: 'g_hanieodo' },
      { s: 'npc', w: 's_hani' },
      { s: 'npc', ko: '이 안은 여름에 정말 더워요. 그래도 안전모는 쓸 거죠?', rom: 'i aneun yeoreume jeongmal deowoyo. geuraedo anjeonmoneun sseul geojyo?', vi: 'Trong này mùa hè nóng lắm. Dù vậy cháu vẫn sẽ đội mũ bảo hộ chứ?' },
      { r: ['s_hani2', ['네, 땀이 난 한이 있더라도 안전모는 꼭 쓸게요.', 'ne, ttami nan hani itteorado anjeonmoneun kkok sseulgeyo.', '(sai)', 'Mẫu: động từ + 는 한이 있더라도 → 나는 한이 있더라도'], ['네, 땀이 나는 한이 있더라도 안전모는 절대 안 쓸게요.', 'ne, ttami naneun hani itteorado anjeonmoneun jeoldae an sseulgeyo.', 'Vâng, dù có đổ mồ hôi cháu cũng tuyệt đối không đội mũ.', 'Ngược ý: chú ấy dặn phải đội mũ bảo hộ']], ok: [0], h: 'Hứa: dù có đổ mồ hôi đi nữa cũng nhất định đội mũ bảo hộ' },
      { learn: ['gyodae', 'nojo'] },
      { q: 'lp', w: 'gyodae' },
      { q: 'rp', w: 'nojo' },
      { s: 'npc', w: 's_sanjae' },
      { s: 'npc', ko: '우리 노동조합도 해마다 회사와 만나서 근로 조건과 안전 문제를 이야기해요.', rom: 'uri nodongjohapdo haemada hoesawa mannaseo geullo jogeongwa anjeon munjereul iyagihaeyo.', vi: 'Công đoàn của chúng tôi cũng gặp công ty hằng năm để bàn về điều kiện làm việc và vấn đề an toàn.' },
      { learn: ['choejeoimgeum'] },
      { q: 'rp', w: 'choejeoimgeum' },
      { s: 'npc', w: 's_choejeo' },
      { q: 'build', w: 's_hani', tiles: ['일이', '늦어지는', '한이', '있더라도', '안전', '수칙은', '꼭', '지켜야', '해요.'], extra: ['늦어진'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[조선소 안전 수칙]\n· 작업장 안에서는 항상 안전모와 안전화를 착용할 것\n· 높은 곳에서 일할 때는 안전띠를 반드시 맬 것\n· 몸이 안 좋으면 바로 관리자에게 알릴 것\n· 작업 중 휴대폰 사용 금지', ch: ['Thấy không khỏe thì phải báo ngay cho người quản lý', 'Chỉ cần đội mũ bảo hộ khi trời mưa', 'Làm ở trên cao thì không cần đai an toàn', 'Được dùng điện thoại khi đang làm việc'], a: 0, vi: '몸이 안 좋으면 바로 관리자에게 알릴 것 = thấy không khỏe thì báo ngay cho người quản lý; -(으)ㄹ 것 = đuôi câu quy định', pv: '[Quy tắc an toàn xưởng đóng tàu] Trong khu làm việc luôn đội mũ bảo hộ và đi giày bảo hộ. Khi làm ở trên cao nhất định phải thắt đai an toàn. Thấy không khỏe thì báo ngay cho người quản lý. Cấm dùng điện thoại khi đang làm việc.' },
      { q: 'mc', ins: 'Nghe: bây giờ người nói làm gì?', audio: '저는 베트남에서 온 용접공이에요. 처음에는 한국어를 잘 못해서 안전 교육을 이해하기 힘들었어요. 그런데 회사에서 베트남어로 된 안내서를 만들어 주고, 한국어 수업도 열어 줬어요. 지금은 제가 새로 온 동료들에게 안전 수칙을 설명해 줘요.', ch: ['Giải thích quy tắc an toàn cho đồng nghiệp mới', 'Dạy tiếng Việt ở trường', 'Về Việt Nam làm việc', 'Viết sách hướng dẫn bằng tiếng Hàn'], a: 0, vi: '제가 새로 온 동료들에게 안전 수칙을 설명해 줘요 = tôi giải thích quy tắc an toàn cho các đồng nghiệp mới đến', pv: 'Tôi là thợ hàn đến từ Việt Nam. Lúc đầu tôi chưa giỏi tiếng Hàn nên khó hiểu được buổi học an toàn. Nhưng công ty đã làm sổ hướng dẫn bằng tiếng Việt, còn mở cả lớp tiếng Hàn. Giờ tôi là người giải thích quy tắc an toàn cho các đồng nghiệp mới đến.' },
      { q: 'type', w: 'geulloja' },
      { q: 'dict', w: 'anjeonmo' },
      { s: 'npc', ko: '오늘 잘 들어 줘서 고마워요. 어디서 일하든 안전이 제일 중요하다는 거, 잊지 마요.', rom: 'oneul jal deureo jwoseo gomawoyo. eodiseo ilhadeun anjeoni jeil jungyohadaneun geo, itjji mayo.', vi: 'Cảm ơn cháu hôm nay đã chịu khó nghe. Làm ở đâu thì an toàn vẫn là quan trọng nhất, đừng quên nhé.' },
      { r: [['네, 안전이 제일이에요. 꼭 기억할게요!', 'ne, anjeoni jeirieyo. kkok gieokalgeyo!', 'Vâng, an toàn là trên hết. Cháu nhất định sẽ nhớ!'], ['아니요, 안전모는 모자 가게에서 팔아요.', 'aniyo, anjeonmoneun moja gageeseo parayo.', 'Không, mũ bảo hộ bán ở tiệm mũ.', 'Lạc đề: chú ấy dặn nhớ an toàn'], 'aniyo'], ok: [0], h: 'Hứa sẽ nhớ an toàn là trên hết' }
    ]
  },
  industry: {
    npc: 'engineerseol',
    steps: [
      { s: 'npc', ko: '안녕하세요. 미래차 연구소에서 일하는 연구원 설지훈입니다. 이 차 처음 보시죠?', rom: 'annyeonghaseyo. miraecha yeongusoeseo ilhaneun yeonguwon seoljihunimnida. i cha cheoeum bosijyo?', vi: 'Xin chào. Tôi là Seol Jihoon, nhà nghiên cứu ở viện ô tô tương lai. Lần đầu bạn thấy chiếc xe này nhỉ?' },
      { learn: ['jejoeop', 'cheomdan'] },
      { q: 'lp', w: 'jejoeop' },
      { q: 'rp', w: 'cheomdan' },
      { s: 'npc', w: 's_jejo' },
      { r: [['그럼 이 차도 울산에서 만든 첨단 자동차예요?', 'geureom i chado ulsaneseo mandeun cheomdan jadongchayeyo?', 'Vậy chiếc xe này cũng là ô tô công nghệ cao làm ở Ulsan ạ?'], ['이 차는 바나나로 만들었어요?', 'i chaneun bananaro mandeureosseoyo?', 'Chiếc xe này làm bằng chuối ạ?', 'Vô lý: ô tô không làm bằng chuối'], 'aniyo'], ok: [0], h: 'Hỏi chiếc xe này có phải ô tô công nghệ cao làm ở Ulsan không' },
      { learn: ['suso', 'jeongicha'] },
      { q: 'lp', w: 'suso' },
      { q: 'rp', w: 'jeongicha' },
      { s: 'npc', w: 's_suso' },
      { gram: 'g_apseo' },
      { s: 'npc', w: 's_apseo' },
      { s: 'npc', ko: '여러분도 중요한 일을 하기 전에 먼저 준비하는 게 있어요?', rom: 'yeoreobundo jungyohan ireul hagi jeone meonjeo junbihaneun ge isseoyo?', vi: 'Bạn có việc gì chuẩn bị trước khi làm việc quan trọng không?' },
      { r: ['s_apseo2', ['저도 발표하기 앞서에 자료를 꼼꼼히 확인해요.', 'jeodo balpyohagi apseoe jaryoreul kkomkkomhi hwaginhaeyo.', '(sai)', 'Mẫu: -기에 앞서 → 발표하기에 앞서'], ['저도 발표하기에 앞서 자료를 하나도 안 봐요.', 'jeodo balpyohagie apseo jaryoreul hanado an bwayo.', 'Trước khi thuyết trình tôi chẳng xem tài liệu gì.', 'Ngược ý: anh ấy hỏi việc chuẩn bị trước']], ok: [0], h: 'Nói: trước khi thuyết trình, bạn cũng kiểm tra tài liệu thật kỹ' },
      { learn: ['saengsanseong', 'jaegyoyuk'] },
      { q: 'lp', w: 'saengsanseong' },
      { q: 'rp', w: 'jaegyoyuk' },
      { s: 'npc', ko: '로봇이 들어오고 나서 생산성은 30%나 높아졌어요. 그 대신 직원들은 로봇을 다루는 법을 새로 배워야 했죠.', rom: 'robosi deureoogo naseo saengsanseongeun samsip peosenteuna nopajyeosseoyo. geu daesin jigwondeureun roboseul daruneun beobeul saero baewoya haetjjyo.', vi: 'Sau khi có robot, năng suất tăng tới 30%. Đổi lại nhân viên phải học mới cách điều khiển robot.' },
      { gram: 'g_makron' },
      { s: 'npc', w: 's_makron' },
      { s: 'npc', ko: '여러분은 요즘 어떤 새로운 기술을 배우고 있어요?', rom: 'yeoreobuneun yojeum eotteon saeroun gisureul baeugo isseoyo?', vi: 'Dạo này bạn đang học công nghệ mới nào?' },
      { r: ['s_makron2', ['맞아요, 직업이 막론하고 컴퓨터를 못 쓰면 일하기 힘들어요.', 'majayo, jigeobi mangnonhago keompyuteoreul mot sseumyeon ilhagi himdeureoyo.', '(sai)', 'Mẫu: N을/를 막론하고 → 직업을 막론하고'], ['맞아요, 직업을 막론하고 요즘은 아무도 컴퓨터를 안 써요.', 'majayo, jigeobeul mangnonhago yojeumeun amudo keompyuteoreul an sseoyo.', 'Đúng vậy, bất kể nghề gì, dạo này chẳng ai dùng máy tính.', 'Sai thực tế: giờ nghề nào cũng cần máy tính']], ok: [0], h: 'Nói: bất kể nghề gì, không dùng được máy tính thì khó làm việc' },
      { learn: ['daeche', 'gyeongjaengnyeok'] },
      { q: 'lp', w: 'daeche' },
      { q: 'rp', w: 'gyeongjaengnyeok' },
      { s: 'npc', w: 's_daeche' },
      { s: 'npc', ko: '하지만 로봇이 위험하고 힘든 일을 맡으면 사람은 더 창의적인 일을 할 수 있어요. 그게 바로 우리 도시의 경쟁력이에요.', rom: 'hajiman robosi wiheomhago himdeun ireul mateumyeon sarameun deo changuijeogin ireul hal su isseoyo. geuge baro uri dosiui gyeongjaengnyeogieyo.', vi: 'Nhưng khi robot đảm nhận việc nguy hiểm và nặng nhọc, con người có thể làm những việc sáng tạo hơn. Đó chính là sức cạnh tranh của thành phố chúng tôi.' },
      { learn: ['hyeoksin'] },
      { q: 'rp', w: 'hyeoksin' },
      { s: 'npc', ko: '기술 혁신은 연구실에서만 일어나는 게 아니에요. 현장에서 일하는 사람들의 작은 아이디어도 혁신이 될 수 있어요.', rom: 'gisul hyeoksineun yeongusireseoman ireonaneun ge anieyo. hyeonjangeseo ilhaneun saramdeurui jageun aidieodo hyeoksini doel su isseoyo.', vi: 'Đổi mới công nghệ không chỉ diễn ra trong phòng thí nghiệm. Ý tưởng nhỏ của người làm việc ở hiện trường cũng có thể thành đổi mới.' },
      { q: 'build', w: 's_apseo', tiles: ['공장을', '자동화하기에', '앞서', '직원들의', '재교육부터', '시작했어요.'], extra: ['자동화하기'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[미래차 연구소 견학 안내]\n· 대상: 중학생 이상 누구나\n· 내용: 수소차 시승, 로봇 공장 영상 관람\n· 시간: 매주 토요일 오후 2시 (1시간 30분)\n· 신청: 홈페이지에서 일주일 전까지\n※ 연구실 안에서는 사진 촬영 금지', ch: ['Phải đăng ký trên trang web trước một tuần', 'Học sinh tiểu học cũng tham gia được', 'Được chụp ảnh trong phòng thí nghiệm', 'Buổi tham quan kéo dài 3 tiếng'], a: 0, vi: '홈페이지에서 일주일 전까지 = đăng ký trên trang web chậm nhất trước một tuần; 중학생 이상 = từ học sinh cấp hai trở lên', pv: '[Hướng dẫn tham quan viện ô tô tương lai] Đối tượng: bất kỳ ai từ học sinh cấp hai trở lên. Nội dung: lái thử xe hydro, xem phim về nhà máy robot. Thời gian: 2 giờ chiều thứ Bảy hằng tuần (1 tiếng 30 phút). Đăng ký: trên trang web, chậm nhất trước một tuần. ※ Cấm chụp ảnh trong phòng thí nghiệm.' },
      { q: 'mc', ins: 'Nghe: bây giờ người nói làm công việc gì?', audio: '저는 20년 동안 자동차 공장에서 부품을 조립했어요. 몇 년 전 공장에 로봇이 들어오면서 일자리를 잃을까 봐 걱정했어요. 그런데 회사의 재교육 프로그램에서 로봇 관리 기술을 배워서, 지금은 로봇을 점검하는 일을 하고 있어요.', ch: ['Kiểm tra, bảo dưỡng robot', 'Lắp ráp phụ tùng bằng tay', 'Bán ô tô', 'Dạy lái xe'], a: 0, vi: '지금은 로봇을 점검하는 일을 하고 있어요 = giờ tôi làm công việc kiểm tra robot', pv: 'Tôi lắp ráp phụ tùng ở nhà máy ô tô suốt 20 năm. Vài năm trước robot vào nhà máy, tôi đã lo sợ mất việc. Nhưng tôi học kỹ thuật quản lý robot trong chương trình đào tạo lại của công ty, nên giờ tôi làm công việc kiểm tra robot.' },
      { q: 'type', w: 'jeongicha' },
      { q: 'dict', w: 'suso' },
      { s: 'npc', ko: '오늘 연구소 구경 즐거웠어요? 다음에 오면 수소차를 직접 타 보세요.', rom: 'oneul yeonguso gugyeong jeulgeowosseoyo? daeume omyeon susochareul jikjjeop ta boseyo.', vi: 'Hôm nay tham quan viện có vui không? Lần sau đến thì hãy tự lái thử xe hydro nhé.' },
      { r: [['네, 다음에는 꼭 타 볼게요. 감사합니다!', 'ne, daeumeneun kkok ta bolgeyo. gamsahamnida!', 'Vâng, lần sau tôi nhất định sẽ thử. Cảm ơn anh!'], ['아니요, 저는 수소를 마셔요.', 'aniyo, jeoneun susoreul masyeoyo.', 'Không, tôi uống hydro.', 'Vô lý: hydro không phải đồ uống'], 'aniyo'], ok: [0], h: 'Hứa lần sau nhất định sẽ lái thử và cảm ơn' }
    ]
  },
  restore: {
    npc: 'riverbong',
    steps: [
      { s: 'npc', ko: '어서 오세요. 저는 태화강 생태 해설사 봉은숙이에요. 이 대나무 숲 정말 시원하죠?', rom: 'eoseo oseyo. jeoneun taehwagang saengtae haeseolsa bongeunsugieyo. i daenamu sup jeongmal siwonhajyo?', vi: 'Mời vào. Tôi là Bong Eunsuk, người thuyết minh sinh thái sông Taehwa. Rừng tre này mát thật nhỉ?' },
      { learn: ['hacheon', 'sujil'] },
      { q: 'lp', w: 'hacheon' },
      { q: 'rp', w: 'sujil' },
      { s: 'npc', w: 's_hacheon' },
      { r: [['물이 정말 맑네요. 수질이 원래 이렇게 좋았어요?', 'muri jeongmal mangneyo. sujiri wollae ireoke joasseoyo?', 'Nước trong thật ạ. Chất lượng nước vốn tốt thế này ạ?'], ['네, 강에서 비행기가 다녀요.', 'ne, gangeseo bihaenggiga danyeoyo.', 'Vâng, máy bay đi lại trên sông.', 'Vô lý: máy bay không chạy trên sông'], 'aniyo'], ok: [0], h: 'Khen nước trong và hỏi chất lượng nước vốn tốt như vậy sao' },
      { learn: ['pyesu', 'akchwi'] },
      { q: 'lp', w: 'pyesu' },
      { q: 'rp', w: 'akchwi' },
      { s: 'npc', ko: '아니요. 공장이 많이 생기면서 폐수가 강으로 흘러 들어갔어요. 여름이면 악취가 나서 아무도 강 근처에 오지 않았대요.', rom: 'aniyo. gongjangi mani saenggimyeonseo pyesuga gangeuro heulleo deureogasseoyo. yeoreumimyeon akchwiga naseo amudo gang geuncheoe oji anattaeyo.', vi: 'Không đâu. Khi nhiều nhà máy mọc lên, nước thải chảy vào sông. Nghe nói mùa hè bốc mùi hôi thối nên chẳng ai đến gần sông.' },
      { gram: 'g_dareum' },
      { s: 'npc', w: 's_dareum' },
      { s: 'npc', ko: '그런데 지금 강을 보니까 어때요? 어떤 느낌이 들어요?', rom: 'geureonde jigeum gangeul bonikka eottaeyo? eotteon neukkimi deureoyo?', vi: 'Thế giờ nhìn con sông thì bạn thấy thế nào? Cảm giác ra sao?' },
      { r: ['s_dareum2', ['와, 지금은 거의 새로 태어난 강이다 다름없네요.', 'wa, jigeumeun geoui saero taeeonan gangida dareumeomneyo.', '(sai)', 'Mẫu: N(이)나 다름없다 → 강이나 다름없네요'], ['와, 지금도 죽은 강이나 다름없네요.', 'wa, jigeumdo jugeun gangina dareumeomneyo.', 'Ồ, bây giờ vẫn chẳng khác gì sông chết nhỉ.', 'Sai ý: nước giờ đã trong sạch']], ok: [0], h: 'Nói: giờ con sông chẳng khác gì một dòng sông mới sinh ra' },
      { learn: ['dayangseong', 'jeonghwa'] },
      { q: 'lp', w: 'dayangseong' },
      { q: 'rp', w: 'jeonghwa' },
      { s: 'npc', w: 's_pyesu' },
      { gram: 'g_iraero' },
      { s: 'npc', w: 's_iraero' },
      { s: 'npc', ko: '여러분도 어떤 일을 시작한 뒤로 지금까지 계속하고 있는 게 있어요?', rom: 'yeoreobundo eotteon ireul sijakan dwiro jigeumkkaji gyesokago inneun ge isseoyo?', vi: 'Bạn có việc gì đã bắt đầu rồi duy trì đến tận bây giờ không?' },
      { r: ['s_iraero2', ['저도 한국에 오는 이래로 매일 한국어 일기를 쓰고 있어요.', 'jeodo hanguge oneun iraero maeil hangugeo ilgireul sseugo isseoyo.', '(sai)', 'Mẫu: -(으)ㄴ 이래로 → 온 이래로'], ['저도 한국에 온 이래로 한국어를 한 번도 안 썼어요.', 'jeodo hanguge on iraero hangugeoreul han beondo an sseosseoyo.', 'Từ khi đến Hàn tôi chưa dùng tiếng Hàn lần nào.', 'Lạc đề: cô ấy hỏi việc bạn duy trì đều đặn']], ok: [0], h: 'Nói: kể từ khi đến Hàn Quốc, ngày nào bạn cũng viết nhật ký tiếng Hàn' },
      { learn: ['sanran', 'hoegwi'] },
      { q: 'lp', w: 'sanran' },
      { q: 'rp', w: 'hoegwi' },
      { s: 'npc', w: 's_hoegwi' },
      { s: 'npc', ko: '저기 물 위로 뛰어오르는 물고기 보여요? 가을이 다가오니까 연어가 벌써 돌아오기 시작했어요.', rom: 'jeogi mul wiro ttwieooreuneun mulkkogi boyeoyo? gaeuri dagaonikka yeoneoga beolsseo doraogi sijakaesseoyo.', vi: 'Bạn thấy con cá nhảy lên mặt nước đằng kia không? Thu sắp đến nên cá hồi đã bắt đầu quay về rồi.' },
      { learn: ['doesallida'] },
      { q: 'rp', w: 'doesallida' },
      { s: 'npc', ko: '강을 되살린 건 시청만이 아니에요. 시민들이 쓰레기를 줍고, 대나무 숲을 지키면서 함께 만든 결과예요.', rom: 'gangeul doesallin geon sicheongmani anieyo. simindeuri sseuregireul jupkko, daenamu supeul jikimyeonseo hamkke mandeun gyeolgwayeyo.', vi: 'Người hồi sinh con sông không chỉ có tòa thị chính. Đó là kết quả người dân cùng tạo nên, nhặt rác và giữ gìn rừng tre.' },
      { q: 'build', w: 's_iraero', tiles: ['강을', '복원한', '이래로', '해마다', '가을이', '되면', '연어가', '돌아와요.'], extra: ['복원하는'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[태화강 국가정원 안내]\n· 십리대숲 산책로: 하루 종일 개방\n· 은하수길(밤 대숲 조명): 오후 7시 ~ 11시\n· 연어 관찰: 10월 ~ 11월, 생태관 2층 관찰창\n· 반려동물과 함께 올 때는 목줄을 해 주세요.\n· 대나무에 낙서하거나 잎을 꺾지 마세요.', ch: ['Có thể ngắm cá hồi từ tháng 10 đến tháng 11', 'Đường dạo rừng tre đóng cửa ban đêm', 'Được hái lá tre mang về', 'Không được mang thú cưng vào'], a: 0, vi: '연어 관찰: 10월 ~ 11월 = ngắm cá hồi từ tháng 10 đến tháng 11; 하루 종일 개방 = mở cửa cả ngày', pv: '[Hướng dẫn Vườn quốc gia sông Taehwa] Đường dạo rừng tre mười dặm: mở cả ngày. Đường Ngân Hà (đèn chiếu rừng tre ban đêm): 7 giờ – 11 giờ tối. Ngắm cá hồi: tháng 10 – tháng 11, cửa sổ quan sát tầng 2 nhà sinh thái. Đi cùng thú cưng thì hãy đeo dây dắt. Không viết vẽ lên tre hay bẻ lá.' },
      { q: 'mc', ins: 'Nghe: bây giờ cuối tuần người nói làm gì?', audio: '어릴 때 우리 동네 강은 냄새가 심해서 근처에도 가기 싫었어요. 그런데 시에서 하수 처리장을 만들고, 시민들도 강 청소에 함께 참여하면서 강이 조금씩 깨끗해졌어요. 지금은 주말마다 아이들과 강가에서 자전거를 타요.', ch: ['Đạp xe bên bờ sông cùng các con', 'Dọn rác ở nhà máy', 'Câu cá hồi để bán', 'Ở nhà vì mùi hôi'], a: 0, vi: '지금은 주말마다 아이들과 강가에서 자전거를 타요 = giờ cuối tuần nào tôi cũng đạp xe bên bờ sông với các con', pv: 'Hồi nhỏ, con sông ở khu nhà tôi bốc mùi nặng đến nỗi tôi chẳng muốn lại gần. Nhưng thành phố xây nhà máy xử lý nước thải, người dân cũng cùng tham gia dọn sông, nên con sông sạch dần lên. Giờ cuối tuần nào tôi cũng đạp xe bên bờ sông với các con.' },
      { q: 'type', w: 'hacheon' },
      { q: 'dict', w: 'sujil' },
      { s: 'npc', ko: '오늘 함께 걸어 줘서 고마워요. 가을에 다시 오면 연어가 돌아오는 모습을 꼭 보세요.', rom: 'oneul hamkke georeo jwoseo gomawoyo. gaeure dasi omyeon yeoneoga doraoneun moseubeul kkok boseyo.', vi: 'Cảm ơn bạn hôm nay đã cùng đi dạo. Mùa thu quay lại thì nhất định hãy xem cá hồi quay về nhé.' },
      { r: [['네, 가을에 꼭 다시 올게요!', 'ne, gaeure kkok dasi olgeyo!', 'Vâng, mùa thu tôi nhất định sẽ quay lại!'], ['아니요, 연어는 나무에서 자라요.', 'aniyo, yeoneoneun namueseo jarayo.', 'Không, cá hồi mọc trên cây.', 'Vô lý: cá hồi sống dưới nước'], 'aniyo'], ok: [0], h: 'Hứa mùa thu nhất định quay lại' }
    ]
  }
});

Object.assign(GRAMMAR, {
  g_bulguhago: {
    r: 'ulsan', title: '-(으)ㅁ에도 불구하고', mean: 'mặc dù … nhưng vẫn (kết quả trái với mong đợi)',
    rows: [['수출이 늘었음에도 불구하고 경제가 어렵다고 느껴요', 'suchuri neureosseumedo bulguhago gyeongjega eoryeoptago neukkyeoyo', 'Mặc dù xuất khẩu tăng, người ta vẫn thấy kinh tế khó khăn'], ['월급이 올랐음에도 불구하고 생활은 더 빠듯해졌어요', 'wolgeubi ollasseumedo bulguhago saenghwareun deo ppadeutaejyeosseoyo', 'Mặc dù lương tăng, cuộc sống còn chật vật hơn'], ['비가 많이 왔음에도 불구하고 경기는 계속됐어요', 'biga mani wasseumedo bulguhago gyeonggineun gyesokttwaesseoyo', 'Mặc dù mưa nhiều, trận đấu vẫn tiếp tục'], ['몸이 아팠음에도 불구하고 끝까지 일했어요', 'momi apasseumedo bulguhago kkeutkkaji ilhaesseoyo', 'Mặc dù bị ốm, tôi vẫn làm đến cùng'], ['많은 노력에도 불구하고 결과가 좋지 않았어요', 'maneun noryeogedo bulguhago gyeolgwaga jochi anasseoyo', 'Dù đã rất cố gắng, kết quả vẫn không tốt']],
    text: 'Nói vế sau xảy ra trái với điều người ta chờ đợi từ vế trước, như "mặc dù … nhưng vẫn". Biến động từ, tính từ thành danh từ bằng -(으)ㅁ rồi thêm 에도 불구하고: 늘다 → 늘었음에도 불구하고, 아프다 → 아팠음에도 불구하고, 학생이다 → 학생임에도 불구하고. Sau danh từ dùng thẳng N에도 불구하고 (노력에도 불구하고). Trang trọng, hay gặp trong tin tức và văn viết; nói thường thì dùng -는데도.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '금리가 (  ) 집값은 계속 오르고 있어요.', ch: ['올랐음에도 불구하고', '오른 이래로', '오르기에 앞서', '오르는 한이 있더라도'], a: 0, vi: 'Lãi suất tăng mà giá nhà vẫn tăng (trái mong đợi) → 올랐음에도 불구하고', pv: '(  ) lãi suất đã tăng, giá nhà vẫn tiếp tục lên.', chv: ['mặc dù đã tăng', 'kể từ khi tăng', 'trước khi tăng', 'dù có tăng đi nữa (quyết tâm)'] },
      { ins: '“Mặc dù trời rất nóng, nhiều người vẫn đến lễ hội” nói thế nào?', ch: ['날씨가 아주 더웠음에도 불구하고 많은 사람이 축제에 왔어요.', '날씨가 아주 더웠음에 불구하고 많은 사람이 축제에 왔어요.', '날씨가 아주 더웠음에도 불구하고 사람들이 더워했어요.', '날씨가 아주 덥기에 앞서 많은 사람이 축제에 왔어요.'], a: 0, vi: '-았/었음에도 불구하고 + kết quả trái mong đợi', chv: ['Mặc dù trời rất nóng, nhiều người vẫn đến lễ hội.', 'sai: thiếu 도 (음에도)', 'Mặc dù nóng, người ta thấy nóng (không trái ngược)', 'sai: -기에 앞서 là "trước khi"'] }
    ]
  },
  g_bulgwa: {
    r: 'ulsan', title: 'N에 불과하다', mean: 'chỉ là, vỏn vẹn (ít, nhỏ hơn người ta nghĩ)',
    rows: [['월급 인상률은 2%에 불과했어요', 'wolgeup insangnyureun i peosenteue bulgwahaesseoyo', 'Lương chỉ tăng vỏn vẹn 2%'], ['제 용돈은 한 달에 20만 원에 불과해요', 'je yongdoneun han dare isimman wone bulgwahaeyo', 'Tiền tiêu vặt của tôi chỉ có 200 nghìn won một tháng'], ['그건 소문에 불과해요', 'geugeon somune bulgwahaeyo', 'Đó chỉ là tin đồn thôi'], ['참가자는 열 명에 불과했어요', 'chamgajaneun yeol myeonge bulgwahaesseoyo', 'Người tham gia chỉ có mười người'], ['저는 아직 학생에 불과해요', 'jeoneun ajik haksaenge bulgwahaeyo', 'Tôi vẫn chỉ là học sinh thôi']],
    text: 'Nhấn mạnh con số, mức độ hay thân phận chỉ có thế, ít hoặc nhỏ hơn người ta nghĩ, như "chỉ là, vỏn vẹn". Gắn 에 불과하다 thẳng sau danh từ hay số lượng: 2%에 불과하다, 소문에 불과하다; trước danh từ dùng 에 불과한 N (열 명에 불과한 직원). Hay đi với 겨우, 단지. Văn viết và tin tức dùng nhiều; nói thường thì dùng N밖에 안 되다.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '이 마을에 사는 사람은 겨우 50명(  ).', ch: ['에 불과해요', '을 막론해요', '인 데 반해요', '에 앞서요'], a: 0, vi: 'Chỉ vỏn vẹn 50 người → 에 불과해요', pv: 'Người sống ở làng này (  ) 50 người.', chv: ['chỉ có', 'bất kể', 'trong khi', 'trước khi'] },
      { ins: '“Đó chỉ là ý kiến cá nhân của tôi thôi” nói thế nào?', ch: ['그건 제 개인적인 생각에 불과해요.', '그건 제 개인적인 생각이 불과해요.', '그건 제 개인적인 생각에 앞서요.', '그건 모든 사람의 생각에 불과해요.'], a: 0, vi: 'N에 불과하다: gắn 에, không dùng 이/가', chv: ['Đó chỉ là ý kiến cá nhân của tôi thôi.', 'sai: phải là 에', 'sai: 에 앞서 là "trước"', 'Đó chỉ là ý kiến của mọi người (sai ý)'] }
    ]
  },
  g_debanhae: {
    r: 'ulsan', title: '-(으)ㄴ/는 데 반해', mean: 'trong khi (so sánh hai điều trái ngược)',
    rows: [['정규직은 고용이 안정적인 데 반해 비정규직은 불안해요', 'jeonggyujigeun goyongi anjeongjeogin de banhae bijeonggyujigeun buranhaeyo', 'Lao động chính thức ổn định, trong khi lao động không chính thức bấp bênh'], ['제 고향은 일자리가 부족한 데 반해 울산은 많은 편이에요', 'je gohyangeun iljariga bujokan de banhae ulsaneun maneun pyeonieyo', 'Quê tôi thiếu việc, trong khi Ulsan khá nhiều việc'], ['형은 말이 많은 데 반해 동생은 조용해요', 'hyeongeun mari maneun de banhae dongsaengeun joyonghaeyo', 'Anh thì nói nhiều, trong khi em thì trầm'], ['수출은 늘어나는 데 반해 내수는 줄고 있어요', 'suchureun neureonaneun de banhae naesuneun julgo isseoyo', 'Xuất khẩu đang tăng, trong khi tiêu dùng trong nước giảm'], ['도시는 인구가 늘어난 데 반해 시골은 줄었어요', 'dosineun inguga neureonan de banhae sigoreun jureosseoyo', 'Thành phố tăng dân số, trong khi nông thôn giảm']],
    text: 'Đặt hai sự việc trái ngược cạnh nhau để so sánh, như "trong khi". Động từ ở hiện tại dùng -는 데 반해 (늘어나는 데 반해), ở quá khứ dùng -(으)ㄴ 데 반해 (늘어난 데 반해); tính từ dùng -(으)ㄴ 데 반해 (많은 데 반해, 부족한 데 반해); danh từ dùng N인 데 반해. Hai vế thường có 은/는 để đối chiếu. Giống -는 반면에 đã học nhưng trang trọng hơn.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '서울은 집값이 (  ) 지방은 집값이 싼 편이에요.', ch: ['비싼 데 반해', '비쌈에도 불구하고', '비싸기에 앞서', '비싼 이래로'], a: 0, vi: 'So hai điều trái ngược: Seoul đắt, trong khi địa phương rẻ → 비싼 데 반해', pv: 'Giá nhà ở Seoul (  ) giá nhà ở các địa phương thì khá rẻ.', chv: ['đắt, trong khi', 'mặc dù đắt', 'trước khi đắt', 'kể từ khi đắt'] },
      { ins: '“Mùa hè thì nóng, trong khi mùa đông lại rất lạnh” nói thế nào?', ch: ['여름은 더운 데 반해 겨울은 아주 추워요.', '여름은 덥는 데 반해 겨울은 아주 추워요.', '여름은 더운 데 반해 겨울도 아주 더워요.', '여름은 더운 데 반하고 겨울은 아주 추워요.'], a: 0, vi: 'Tính từ → -(으)ㄴ 데 반해: 덥다 → 더운 데 반해', chv: ['Mùa hè thì nóng, trong khi mùa đông lại rất lạnh.', 'sai: tính từ dùng -(으)ㄴ (더운)', 'Mùa hè nóng, trong khi mùa đông cũng nóng (không trái ngược)', 'sai: phải là 반해'] }
    ]
  },
  g_hanieodo: {
    r: 'ulsan', title: '-는 한이 있더라도', mean: 'dù có phải … đi nữa (vẫn quyết làm)',
    rows: [['일이 늦어지는 한이 있더라도 안전 수칙은 지켜야 해요', 'iri neujeojineun hani itteorado anjeon suchigeun jikyeoya haeyo', 'Dù công việc có bị chậm đi nữa, vẫn phải giữ quy tắc an toàn'], ['땀이 나는 한이 있더라도 안전모는 꼭 쓸게요', 'ttami naneun hani itteorado anjeonmoneun kkok sseulgeyo', 'Dù có đổ mồ hôi đi nữa, tôi nhất định đội mũ bảo hộ'], ['밤을 새우는 한이 있더라도 오늘 끝낼 거예요', 'bameul saeuneun hani itteorado oneul kkeunnael geoyeyo', 'Dù phải thức trắng đêm, hôm nay tôi cũng sẽ làm xong'], ['손해를 보는 한이 있더라도 약속은 지켜요', 'sonhaereul boneun hani itteorado yaksogeun jikyeoyo', 'Dù có bị thiệt, tôi vẫn giữ lời hứa'], ['굶는 한이 있더라도 남의 돈은 안 받아요', 'gumneun hani itteorado namui doneun an badayo', 'Dù có phải nhịn đói, tôi cũng không nhận tiền của người khác']],
    text: 'Nói quyết tâm làm (hoặc không làm) điều gì dù phải chịu tình huống xấu nhất, như "dù có phải … đi nữa". Gắn -는 한이 있더라도 vào gốc động từ: 늦어지다 → 늦어지는 한이 있더라도, 굶다 → 굶는 한이 있더라도. Vế trước là cái giá phải trả (thức trắng, bị thiệt, chậm trễ), vế sau là ý chí, hay đi với -아/어야 하다, -(으)ㄹ게요, -겠어요. Chỉ dùng với động từ.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '돈을 조금 (  ) 직원들의 안전 장비는 좋은 것으로 사겠어요.', ch: ['더 쓰는 한이 있더라도', '더 쓴 이래로', '더 쓰기에 앞서', '더 쓰는 데 반해'], a: 0, vi: 'Dù có phải tốn thêm tiền vẫn quyết mua đồ tốt → 쓰는 한이 있더라도', pv: 'Dù có phải (  ) tiền, tôi vẫn sẽ mua thiết bị an toàn tốt cho nhân viên.', chv: ['tiêu thêm đi nữa', 'kể từ khi tiêu thêm', 'trước khi tiêu thêm', 'trong khi tiêu thêm'] },
      { ins: '“Dù có phải đi bộ về nhà, tôi cũng không lái xe khi đã uống rượu” nói thế nào?', ch: ['집까지 걸어가는 한이 있더라도 술을 마시면 운전하지 않아요.', '집까지 걸어간 한이 있더라도 술을 마시면 운전하지 않아요.', '집까지 걸어가는 한이 있더라도 술을 마시면 꼭 운전해요.', '집까지 걸어가는 한이 있어서 술을 마시면 운전하지 않아요.'], a: 0, vi: 'Động từ + 는 한이 있더라도 + quyết tâm', chv: ['Dù có phải đi bộ về nhà, tôi cũng không lái xe khi đã uống rượu.', 'sai: dùng 는, không dùng quá khứ', 'Dù phải đi bộ về, uống rượu là tôi nhất định lái xe (sai ý)', 'sai: phải là 있더라도'] }
    ]
  },
  g_makron: {
    r: 'ulsan', title: 'N을/를 막론하고', mean: 'bất kể, không phân biệt (N nào cũng vậy)',
    rows: [['나이를 막론하고 누구나 새 기술을 배워야 해요', 'naireul mangnonhago nuguna sae gisureul baewoya haeyo', 'Bất kể tuổi tác, ai cũng phải học công nghệ mới'], ['직업을 막론하고 컴퓨터는 꼭 필요해요', 'jigeobeul mangnonhago keompyuteoneun kkok piryohaeyo', 'Bất kể nghề gì, máy tính đều rất cần'], ['남녀노소를 막론하고 모두 좋아하는 음식이에요', 'namnyeonosoreul mangnonhago modu joahaneun eumsigieyo', 'Món ăn mà mọi người, không kể già trẻ trai gái, đều thích'], ['이유를 막론하고 폭력은 안 돼요', 'iyureul mangnonhago pongnyeogeun an dwaeyo', 'Bất kể lý do gì, bạo lực là không được'], ['국적을 막론하고 누구나 신청할 수 있어요', 'gukjjeogeul mangnonhago nuguna sincheonghal su isseoyo', 'Bất kể quốc tịch, ai cũng đăng ký được']],
    text: 'Nói điều ở vế sau đúng với mọi trường hợp, không phân biệt N, như "bất kể, không kể". Gắn 을/를 막론하고 sau danh từ chỉ loại, phạm vi: 나이, 직업, 국적, 이유, 남녀노소. Vế sau hay có 누구나, 모두, 항상. Đọc là [망논하고]. Nghĩa gần N에 상관없이 nhưng trang trọng hơn; cũng nói N을/를 불문하고.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '이 대회는 (  ) 한국어를 공부하는 사람이면 누구나 참가할 수 있어요.', ch: ['국적을 막론하고', '국적에 불과하고', '국적인 데 반해', '국적에도 불구하고'], a: 0, vi: 'Bất kể quốc tịch → 국적을 막론하고', pv: 'Cuộc thi này, (  ) ai học tiếng Hàn cũng tham gia được.', chv: ['bất kể quốc tịch', 'chỉ là quốc tịch (sai)', 'trong khi là quốc tịch', 'mặc dù quốc tịch'] },
      { ins: '“Bất kể ngày đêm, phòng cấp cứu luôn mở cửa” nói thế nào?', ch: ['밤낮을 막론하고 응급실은 항상 문을 열어요.', '밤낮이 막론하고 응급실은 항상 문을 열어요.', '밤낮을 막론하고 응급실은 밤에만 문을 열어요.', '밤낮을 막론하기에 앞서 응급실은 항상 문을 열어요.'], a: 0, vi: 'N을/를 막론하고 + 항상, 누구나…', chv: ['Bất kể ngày đêm, phòng cấp cứu luôn mở cửa.', 'sai: phải là 을/를', 'Bất kể ngày đêm, chỉ mở ban đêm (mâu thuẫn)', 'sai: không dùng -기에 앞서'] }
    ]
  },
  g_apseo: {
    r: 'ulsan', title: '-기에 앞서', mean: 'trước khi (làm việc quan trọng)',
    rows: [['공장을 자동화하기에 앞서 직원 재교육부터 했어요', 'gongjangeul jadonghwahagie apseo jigwon jaegyoyukbuteo haesseoyo', 'Trước khi tự động hóa nhà máy, chúng tôi đào tạo lại nhân viên trước'], ['발표하기에 앞서 자료를 꼼꼼히 확인해요', 'balpyohagie apseo jaryoreul kkomkkomhi hwaginhaeyo', 'Trước khi thuyết trình, tôi kiểm tra tài liệu thật kỹ'], ['배에 타기에 앞서 구명조끼를 입으세요', 'baee tagie apseo gumyeongjokkireul ibeuseyo', 'Trước khi lên tàu, hãy mặc áo phao'], ['회의를 시작하기에 앞서 인사 말씀 드리겠습니다', 'hoeuireul sijakagie apseo insa malsseum deurigetsseumnida', 'Trước khi bắt đầu cuộc họp, tôi xin gửi lời chào'], ['계약하기에 앞서 내용을 잘 읽어 보세요', 'gyeyakagie apseo naeyongeul jal ilgeo boseyo', 'Trước khi ký hợp đồng, hãy đọc kỹ nội dung']],
    text: 'Nói việc làm trước một việc quan trọng, như "trước khi". Gắn -기에 앞서 vào gốc động từ: 타다 → 타기에 앞서, 시작하다 → 시작하기에 앞서. Sau danh từ dùng N에 앞서 (회의에 앞서). Trang trọng hơn -기 전에, hay gặp trong phát biểu, thông báo, hướng dẫn.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '새 제품을 (  ) 여러 번 안전 시험을 해요.', ch: ['출시하기에 앞서', '출시한 이래로', '출시하는 데 반해', '출시에 불과해'], a: 0, vi: 'Trước khi tung sản phẩm ra thị trường → 출시하기에 앞서', pv: '(  ) sản phẩm mới, người ta thử nghiệm an toàn nhiều lần.', chv: ['trước khi ra mắt', 'kể từ khi ra mắt', 'trong khi ra mắt', 'chỉ là ra mắt'] },
      { ins: '“Trước khi bắt đầu buổi học, chúng ta cùng nghe bài hát nhé” nói thế nào?', ch: ['수업을 시작하기에 앞서 노래를 같이 들어 봐요.', '수업을 시작하기 앞서에 노래를 같이 들어 봐요.', '수업을 시작한 이래로 노래를 같이 들어 봐요.', '수업을 시작하기에 앞서 노래를 듣지 마세요.'], a: 0, vi: '-기에 앞서 = trước khi (trang trọng)', chv: ['Trước khi bắt đầu buổi học, chúng ta cùng nghe bài hát nhé.', 'sai: phải là -기에 앞서', 'sai: -(으)ㄴ 이래로 là "kể từ khi"', 'Trước khi bắt đầu buổi học, đừng nghe nhạc (sai ý)'] }
    ]
  },
  g_iraero: {
    r: 'ulsan', title: '-(으)ㄴ 이래로', mean: 'kể từ khi … (đến nay vẫn vậy)',
    rows: [['강을 복원한 이래로 연어가 돌아와요', 'gangeul bogwonhan iraero yeoneoga dorawayo', 'Kể từ khi phục hồi con sông, cá hồi đã quay về'], ['한국에 온 이래로 매일 일기를 써요', 'hanguge on iraero maeil ilgireul sseoyo', 'Kể từ khi đến Hàn Quốc, ngày nào tôi cũng viết nhật ký'], ['회사를 세운 이래로 처음 있는 일이에요', 'hoesareul seun iraero cheoeum inneun irieyo', 'Đây là chuyện lần đầu tiên xảy ra kể từ khi lập công ty'], ['결혼한 이래로 한 번도 싸운 적이 없어요', 'gyeolhonhan iraero han beondo ssaun jeogi eopseoyo', 'Kể từ khi kết hôn, chúng tôi chưa cãi nhau lần nào'], ['관측을 시작한 이래로 가장 더운 여름이에요', 'gwanchugeul sijakan iraero gajang deoun yeoreumieyo', 'Là mùa hè nóng nhất kể từ khi bắt đầu đo đạc']],
    text: 'Lấy một việc trong quá khứ làm mốc, từ đó đến nay một tình trạng vẫn kéo dài, như "kể từ khi". Gắn -(으)ㄴ 이래로 vào gốc động từ: 오다 → 온 이래로, 복원하다 → 복원한 이래로. Sau danh từ dùng N 이래(로) (개교 이래). Hay đi với 처음, 가장, 계속, 한 번도. Trang trọng hơn -(으)ㄴ 후로.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '이 공원이 (  ) 주말마다 시민들이 많이 찾아와요.', ch: ['생긴 이래로', '생기기에 앞서', '생기는 데 반해', '생기는 한이 있더라도'], a: 0, vi: 'Kể từ khi công viên có → 생긴 이래로', pv: '(  ) công viên này có, cuối tuần nào người dân cũng đến đông.', chv: ['kể từ khi', 'trước khi', 'trong khi', 'dù có phải … đi nữa'] },
      { ins: '“Kể từ khi chuyển đến Ulsan, sáng nào tôi cũng đi bộ dọc sông” nói thế nào?', ch: ['울산에 이사 온 이래로 아침마다 강가를 걸어요.', '울산에 이사 오는 이래로 아침마다 강가를 걸어요.', '울산에 이사 온 이래로 강가에 한 번 갔어요.', '울산에 이사 오기 이래로 아침마다 강가를 걸어요.'], a: 0, vi: 'Động từ + (으)ㄴ 이래로 + việc kéo dài đến nay', chv: ['Kể từ khi chuyển đến Ulsan, sáng nào tôi cũng đi bộ dọc sông.', 'sai: dùng 온 (quá khứ)', 'Kể từ khi chuyển đến, tôi ra sông một lần (không kéo dài)', 'sai: không dùng -기'] }
    ]
  },
  g_dareum: {
    r: 'ulsan', title: 'N(이)나 다름없다', mean: 'chẳng khác gì N, coi như là N',
    rows: [['이 강은 죽은 강이나 다름없었어요', 'i gangeun jugeun gangina dareumeopseosseoyo', 'Con sông này chẳng khác gì sông chết'], ['지금은 새로 태어난 강이나 다름없네요', 'jigeumeun saero taeeonan gangina dareumeomneyo', 'Giờ thì chẳng khác gì con sông mới sinh ra'], ['선생님은 저에게 엄마나 다름없어요', 'seonsaengnimeun jeoege eommana dareumeopseoyo', 'Cô giáo đối với tôi chẳng khác gì mẹ'], ['일이 거의 끝난 거나 다름없어요', 'iri geoui kkeunnan geona dareumeopseoyo', 'Công việc coi như đã xong'], ['이 차는 새 차나 다름없어요', 'i chaneun sae chana dareumeopseoyo', 'Chiếc xe này chẳng khác gì xe mới']],
    text: 'Nói hai thứ trên thực tế gần như giống nhau, như "chẳng khác gì, coi như". Sau danh từ có patchim dùng 이나 다름없다 (강이나 다름없다), không patchim dùng 나 다름없다 (엄마나, 새 차나). Với động từ dùng -(으)ㄴ 거나 다름없다 (끝난 거나 다름없다). Quá khứ: 다름없었다. Trước danh từ: 가족이나 다름없는 친구.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '우리는 10년을 같이 살아서 (  ).', ch: ['가족이나 다름없어요', '가족에 불과해요', '가족을 막론해요', '가족인 데 반해요'], a: 0, vi: 'Sống cùng 10 năm, chẳng khác gì gia đình → 가족이나 다름없어요', pv: 'Chúng tôi sống cùng nhau 10 năm nên (  ).', chv: ['chẳng khác gì gia đình', 'chỉ là gia đình', 'bất kể gia đình', 'trong khi là gia đình'] },
      { ins: '“Đã làm được một nửa bài tập, coi như xong rồi” nói thế nào?', ch: ['숙제를 반이나 했으니까 다 한 거나 다름없어요.', '숙제를 반이나 했으니까 다 한 거이나 다름없어요.', '숙제를 반이나 했으니까 다 한 거나 다름있어요.', '숙제를 하나도 안 했으니까 다 한 거나 다름없어요.'], a: 0, vi: '-(으)ㄴ 거나 다름없다 = coi như đã …', chv: ['Đã làm một nửa bài tập rồi, coi như xong.', 'sai: 거 không có patchim → 거나', 'sai: phải là 다름없어요', 'Chưa làm gì mà coi như xong (vô lý)'] }
    ]
  }
});

TESTS.ulsan = [
  { sec: 'nghe', audio: '요즘 장사는 어떠세요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['손님이 늘었음에도 불구하고 재료값이 올라서 남는 게 별로 없어요.', '장사는 시장에서 해요.', '저는 사과를 좋아해요.', '가게가 커요.'], a: 0, vi: 'Hỏi việc buôn bán dạo này → -(으)ㅁ에도 불구하고.', pv: 'Dạo này buôn bán thế nào ạ?', chv: ['Mặc dù khách tăng nhưng giá nguyên liệu lên nên chẳng lãi mấy.', 'Tôi buôn bán ở chợ.', 'Tôi thích táo.', 'Cửa hàng rộng.'] },
  { sec: 'nghe', audio: '이번 공사, 일정이 너무 빠듯한데 안전 점검은 건너뛸까요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['아니요, 공사가 늦어지는 한이 있더라도 안전 점검은 꼭 해야 해요.', '공사는 내일 시작해요.', '안전모가 파란색이에요.', '저는 공사장에 안 가요.'], a: 0, vi: 'Hỏi có nên bỏ qua kiểm tra an toàn → -는 한이 있더라도.', pv: 'Công trình lần này lịch rất gấp, mình bỏ qua khâu kiểm tra an toàn nhé?', chv: ['Không, dù công trình có chậm đi nữa thì vẫn phải kiểm tra an toàn.', 'Công trình bắt đầu ngày mai.', 'Mũ bảo hộ màu xanh.', 'Tôi không đi công trường.'] },
  { sec: 'nghe', audio: '이 강이 예전에도 이렇게 깨끗했어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['아니요, 예전에는 죽은 강이나 다름없었는데 복원한 이래로 깨끗해졌어요.', '네, 강은 길어요.', '저는 수영을 못 해요.', '강에 배가 있어요.'], a: 0, vi: 'Hỏi về con sông ngày trước → N(이)나 다름없다, -(으)ㄴ 이래로.', pv: 'Con sông này ngày trước cũng sạch thế này à?', chv: ['Không, ngày trước chẳng khác gì sông chết, từ khi được phục hồi mới sạch lên.', 'Vâng, sông dài.', 'Tôi không biết bơi.', 'Trên sông có thuyền.'] },
  { sec: 'nghe', audio: '로봇 수업은 젊은 사람만 들을 수 있어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['아니요, 나이를 막론하고 누구나 신청할 수 있어요.', '로봇은 비싸요.', '수업은 재미있었어요.', '저는 젊어요.'], a: 0, vi: 'Hỏi có phải chỉ người trẻ → N을/를 막론하고.', pv: 'Lớp học robot chỉ người trẻ mới học được à?', chv: ['Không, bất kể tuổi tác ai cũng đăng ký được.', 'Robot đắt.', 'Lớp học đã rất vui.', 'Tôi trẻ.'] },
  { sec: 'nghe', audio: '장생포 고래바다여행선에서 안내 말씀 드립니다. 오늘은 바람이 강하게 불어 오후 2시 배는 운항하지 않습니다. 오전 10시 배는 예정대로 출발하며, 고래를 보지 못한 승객에게는 다음 탑승 때 사용할 수 있는 무료 승선권을 드립니다. 배에 타기에 앞서 반드시 구명조끼를 입어 주십시오.', ins: 'Thông báo nói gì?', ch: ['Chuyến tàu 2 giờ chiều nay không chạy', 'Tất cả chuyến tàu hôm nay bị hủy', 'Không thấy cá voi thì được hoàn tiền mặt', 'Lên tàu rồi mới mặc áo phao'], a: 0, vi: '오후 2시 배는 운항하지 않습니다 = chuyến 2 giờ chiều không chạy; 무료 승선권 = vé đi tàu miễn phí; 타기에 앞서 = trước khi lên', pv: 'Tàu du lịch biển cá voi Jangsaengpo xin thông báo. Hôm nay gió mạnh nên chuyến 2 giờ chiều không chạy. Chuyến 10 giờ sáng vẫn xuất phát theo dự kiến; hành khách không nhìn thấy cá voi sẽ được tặng vé miễn phí dùng cho lần sau. Trước khi lên tàu nhất định hãy mặc áo phao.' },
  { sec: 'nghe', audio: '저는 30년 동안 배를 만드는 용접공으로 일했어요. 예전에는 일이 힘든 데 반해 안전 장비는 많이 부족했어요. 지금은 로봇이 위험한 용접을 대신하고, 저는 젊은 근로자들에게 기술을 가르치고 있어요. 은퇴하기에 앞서 제 기술을 다 물려주고 싶어요.', ins: 'Câu nào đúng với người nói?', ch: ['Bây giờ ông dạy kỹ thuật cho người lao động trẻ', 'Ông mới làm thợ hàn được 3 năm', 'Ngày trước thiết bị an toàn rất đầy đủ', 'Ông đã nghỉ hưu rồi'], a: 0, vi: '젊은 근로자들에게 기술을 가르치고 있어요 = đang dạy kỹ thuật cho người lao động trẻ; 은퇴하기에 앞서 = trước khi nghỉ hưu (nên chưa nghỉ hưu)', pv: 'Tôi làm thợ hàn đóng tàu suốt 30 năm. Ngày trước công việc vất vả mà thiết bị an toàn lại thiếu nhiều. Giờ robot làm thay những mối hàn nguy hiểm, còn tôi dạy kỹ thuật cho các công nhân trẻ. Trước khi nghỉ hưu, tôi muốn truyền lại hết tay nghề của mình.' },
  { sec: 'đọc', ko: '[장생포 고래문화마을 이용 안내]\n· 운영 시간: 오전 9시 ~ 오후 6시 (월요일 휴무)\n· 입장료: 어른 2,000원, 어린이 1,500원\n· 울산 시민은 입장료 50% 할인\n· 고래박물관 표가 있으면 마을 입장료 무료\n· 마을 안에서는 자전거를 탈 수 없습니다.', ins: 'Câu nào đúng?', ch: ['Có vé bảo tàng cá voi thì vào làng miễn phí', 'Làng mở cửa cả thứ Hai', 'Người dân Ulsan được miễn phí hoàn toàn', 'Được đạp xe trong làng'], a: 0, vi: '고래박물관 표가 있으면 마을 입장료 무료 = có vé bảo tàng cá voi thì vào làng miễn phí; 월요일 휴무 = nghỉ thứ Hai', pv: '[Hướng dẫn làng văn hóa cá voi Jangsaengpo] Giờ mở cửa: 9 giờ sáng – 6 giờ chiều (nghỉ thứ Hai). Vé vào: người lớn 2.000 won, trẻ em 1.500 won. Người dân Ulsan giảm 50%. Có vé bảo tàng cá voi thì vào làng miễn phí. Không được đạp xe trong làng.' },
  { sec: 'đọc', ko: '가: 이번 달 매출은 어때요?\n나: 손님은 많았지만 실제로 남은 돈은 10만 원(    ).', ins: 'Chọn từ điền vào chỗ trống.', ch: ['에 불과해요', '을 막론하고요', '인 데 반해요', '에 앞서요'], a: 0, vi: 'Tiền còn lại chỉ vỏn vẹn 100 nghìn won → 에 불과해요.', pv: 'A: Doanh thu tháng này thế nào?  B: Khách thì đông nhưng tiền thực sự còn lại (  ) 100 nghìn won.', chv: ['chỉ là, vỏn vẹn', 'bất kể', 'trong khi', 'trước khi'] },
  { sec: 'đọc', ko: '가: 공장 문을 열기 전에 뭘 먼저 해요?\n나: 기계를 (    ) 안전 점검부터 해요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['돌리기에 앞서', '돌린 이래로', '돌리는 데 반해', '돌림에도 불구하고'], a: 0, vi: 'Trước khi cho máy chạy → 돌리기에 앞서.', pv: 'A: Trước khi mở cửa nhà máy, anh làm gì trước?  B: (  ) cho máy chạy, tôi kiểm tra an toàn trước.', chv: ['trước khi', 'kể từ khi', 'trong khi', 'mặc dù'] },
  { sec: 'đọc', ko: '울산은 한때 공업 도시로만 알려져 있었다. 공장이 늘어나면서 태화강은 폐수로 오염되어 물고기가 살 수 없는 강이나 다름없었다. 그러나 시와 시민들이 20년 가까이 하천 정화와 복원에 힘쓴 결과, 지금은 연어가 돌아오고 백로가 둥지를 트는 강이 되었다. 강가의 대나무 숲은 국가정원으로 지정되어 해마다 많은 관광객이 찾는다.', ins: 'Câu nào đúng với đoạn văn?', ch: ['Nhờ thành phố và người dân cùng nỗ lực, giờ cá hồi đã quay về sông', 'Sông Taehwa từ xưa đến nay luôn sạch', 'Chỉ có chính phủ làm sạch sông', 'Rừng tre bị chặt để xây nhà máy'], a: 0, vi: '시와 시민들이 … 힘쓴 결과, 지금은 연어가 돌아오고 = nhờ thành phố và người dân nỗ lực nên giờ cá hồi quay về', pv: 'Ulsan từng chỉ được biết đến như một thành phố công nghiệp. Khi nhà máy nhiều lên, sông Taehwa bị ô nhiễm bởi nước thải, chẳng khác gì một dòng sông cá không sống nổi. Nhưng nhờ thành phố và người dân nỗ lực làm sạch và phục hồi sông gần 20 năm, giờ đây nó đã thành con sông có cá hồi quay về và cò trắng làm tổ. Rừng tre bên sông được công nhận là vườn quốc gia, năm nào cũng đông khách du lịch.' }
];

Object.assign(NPCS, {
  ecojoo: { name: 'Chị Mina', ko: '경제 연구원 주민아', topic: 'economy' },
  safetykwak: { name: 'Chú Dongsu', ko: '조선소 안전 관리자 곽동수', topic: 'labor' },
  engineerseol: { name: 'Anh Jihoon', ko: '미래차 연구원 설지훈', topic: 'industry' },
  riverbong: { name: 'Cô Eunsuk', ko: '생태 해설사 봉은숙', topic: 'restore' },
  whalego: { name: 'Ông Manseok', ko: '고래 관광선 선장 고만석', topic: 'test' }
});

Object.assign(QUEST, {
  economy: { text: 'Gặp chị Mina ở viện nghiên cứu kinh tế', npc: 'ecojoo' },
  labor: { text: 'Đội mũ bảo hộ, gặp chú Dongsu ở cổng xưởng đóng tàu', npc: 'safetykwak' },
  industry: { text: 'Xem ô tô chạy hydro cùng anh Jihoon ở viện ô tô tương lai', npc: 'engineerseol' },
  restore: { text: 'Dạo rừng tre bên sông Taehwa cùng cô Eunsuk', npc: 'riverbong' },
  test_ulsan: { text: 'Làm bài thi thử với ông Manseok, thuyền trưởng tàu ngắm cá voi', npc: 'whalego' },
  done_ulsan: { text: 'Bạn đã học xong Vùng 28. Đi tàu KTX ở cổng phía đông tới Vùng 29 (thành phố hành chính Sejong)', npc: null }
});

TEST_INTRO.ulsan = [
  { s: 'npc', ko: '어서 와요! 나는 고래바다여행선 선장 고만석이라고 해요. 젊을 때는 이 바다에서 고래를 잡았지만, 지금은 고래를 보여 주는 배를 몰아요.', rom: 'eoseo wayo! naneun goraebadayeohaengseon seonjang gomanseogirago haeyo. jeolmeul ttaeneun i badaeseo goraereul jabatjjiman, jigeumeun goraereul boyeo juneun baereul morayo.', vi: 'Vào đi! Ông là Ko Manseok, thuyền trưởng tàu du lịch biển cá voi. Hồi trẻ ông săn cá voi ở vùng biển này, giờ thì ông lái tàu cho người ta ngắm cá voi.' },
  { s: 'npc', ko: '시험을 다 맞히면 다음 배에서 제일 좋은 자리를 내줄게요. 자, 시작해 볼까요?', rom: 'siheomeul da matimyeon daeum baeeseo jeil joeun jarireul naejulgeyo. ja, sijakae bolkkayo?', vi: 'Làm đúng hết bài thi, ông sẽ dành cho cháu chỗ ngồi đẹp nhất trên chuyến tàu sau. Nào, bắt đầu nhé? 6 câu nghe, 4 câu đọc, giống đề TOPIK II.' }
];
