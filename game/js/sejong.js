// Hàn Du Ký — Vùng 29: Thành phố hành chính Sejong đầu thu (TOPIK 5, vùng 2). Chính sách và hành chính, pháp luật và quyền lợi, dân số và gia đình, chữ Hangeul và tiếng Hàn
REGIONS.sejong = { n: 29, lv: 5, name: 'Thành phố hành chính Sejong đầu thu', ko: '초가을 행정도시 세종', short: 'Sejong', topics: ['policy', 'law', 'population', 'hangeul'], test: 'bikejeon', explore: 'sejongcity', spawn: [130, 640] };
REGION_ORDER.push('sejong');
Object.assign(TOPIC_NAME, { policy: 'Chính sách và hành chính', law: 'Pháp luật và quyền lợi', population: 'Dân số và gia đình', hangeul: 'Chữ Hangeul và tiếng Hàn', sejongcity: 'Khám phá Sejong' });
Object.assign(TOPIC_KO, { policy: '정책과 행정', law: '법과 권리', population: '인구와 가족', hangeul: '한글과 우리말', sejongcity: '세종 호수공원과 정부청사' });

Object.assign(W, {
  // ── Chính sách và hành chính ──
  haengjeong: { ko: '행정', rom: 'haengjeong', vi: 'Hành chính (công việc quản lý của nhà nước)', t: 'policy', ic: 'i:sjadmin' },
  jeongchaek: { ko: '정책', rom: 'jeongchaek', vi: 'Chính sách', t: 'policy', ic: 'i:sjpolicy' },
  gyunhyeong: { ko: '균형 발전', rom: 'gyunhyeong baljeon', vi: 'Phát triển cân bằng (giữa thủ đô và các địa phương)', t: 'policy', ic: 'i:sjbalance' },
  sihaeng: { ko: '시행하다', rom: 'sihaenghada', vi: 'Thi hành, đưa vào áp dụng (luật, chính sách); bị động: 시행되다', t: 'policy', ic: 'i:sjenforce' },
  gongcheonghoe: { ko: '공청회', rom: 'gongcheonghoe', vi: 'Buổi điều trần công khai (mở ra để nghe ý kiến người dân)', t: 'policy', ic: 'i:sjhearing' },
  yesan: { ko: '예산', rom: 'yesan', vi: 'Ngân sách', t: 'policy', ic: 'i:sjbudget' },
  segeum: { ko: '세금', rom: 'segeum', vi: 'Thuế (세금을 내다 = nộp thuế)', t: 'policy', ic: 'i:sjtax' },
  jiwongeum: { ko: '지원금', rom: 'jiwongeum', vi: 'Tiền hỗ trợ, tiền trợ cấp', t: 'policy', ic: 'i:sjsubsidy' },
  bujagyong: { ko: '부작용', rom: 'bujagyong', vi: 'Tác dụng phụ, hệ quả xấu ngoài ý muốn', t: 'policy', ic: 'i:sjside' },
  s_haengjeong: { ko: '세종은 여러 정부 부처가 모여 있는 행정 중심 도시예요.', rom: 'sejongeun yeoreo jeongbu bucheoga moyeo inneun haengjeong jungsim dosiyeyo.', vi: 'Sejong là thành phố trung tâm hành chính, nơi tập trung nhiều bộ ngành của chính phủ.', t: 'policy' },
  s_baway: { ko: '안내문에 나와 있는 바와 같이 새 교통 정책은 내년 봄부터 시행돼요.', rom: 'annaemune nawa inneun bawa gachi sae gyotong jeongchaegeun naenyeon bombuteo sihaengdwaeyo.', vi: 'Như trong tờ thông báo có ghi, chính sách giao thông mới sẽ được áp dụng từ mùa xuân năm sau.', t: 'policy' },
  s_baway2: { ko: '그래프에서 보는 바와 같이 시민들은 버스를 가장 많이 이용해요.', rom: 'geuraepeueseo boneun bawa gachi simindeureun beoseureul gajang mani iyonghaeyo.', vi: 'Như thấy trong biểu đồ, người dân đi xe buýt nhiều nhất.', t: 'policy' },
  s_neunga: { ko: '지난 공청회에서 버스를 늘리자는 사람이 있는가 하면 자전거 도로를 넓히자는 사람도 있었어요.', rom: 'jinan gongcheonghoeeseo beoseureul neullijaneun sarami inneunga hamyeon jajeongeo dororeul neolpijaneun saramdo isseosseoyo.', vi: 'Ở buổi điều trần lần trước, có người đề nghị tăng xe buýt thì cũng có người đề nghị mở rộng đường xe đạp.', t: 'policy' },
  s_neunga2: { ko: '아니요, 세금이 아깝다는 사람이 있는가 하면 복지를 위해 더 내겠다는 사람도 있어요.', rom: 'aniyo, segeumi akkaptaneun sarami inneunga hamyeon bokjjireul wihae deo naegetaneun saramdo isseoyo.', vi: 'Không ạ, có người tiếc tiền thuế thì cũng có người sẵn lòng nộp thêm vì phúc lợi.', t: 'policy' },
  s_yesan: { ko: '시민들이 낸 세금이 바로 나라의 예산이 되기 때문에 함부로 쓰면 안 돼요.', rom: 'simindeuri naen segeumi baro naraui yesani doegi ttaemune hamburo sseumyeon an dwaeyo.', vi: 'Tiền thuế người dân nộp chính là ngân sách của nhà nước, nên không được tiêu bừa bãi.', t: 'policy' },
  s_bujak: { ko: '좋은 정책도 부작용이 없는지 미리 꼼꼼히 살펴봐야 해요.', rom: 'joeun jeongchaekdo bujagyongi eomneunji miri kkomkkomhi salpyeobwaya haeyo.', vi: 'Dù là chính sách tốt cũng phải xem xét kỹ trước xem có tác dụng phụ gì không.', t: 'policy' },

  // ── Pháp luật và quyền lợi ──
  beomnyul: { ko: '법률', rom: 'beomnyul', vi: 'Pháp luật, luật pháp', t: 'law', ic: 'i:sjlaw' },
  gwolli: { ko: '권리', rom: 'gwolli', vi: 'Quyền, quyền lợi', t: 'law', ic: 'i:sjright' },
  uimu: { ko: '의무', rom: 'uimu', vi: 'Nghĩa vụ', t: 'law', ic: 'i:sjduty' },
  wiban: { ko: '위반하다', rom: 'wibanhada', vi: 'Vi phạm (luật, hợp đồng, quy định)', t: 'law', ic: 'i:sjviolate' },
  gyeyakseo: { ko: '계약서', rom: 'gyeyakseo', vi: 'Bản hợp đồng', t: 'law', ic: 'i:sjcontract' },
  pihaeja: { ko: '피해자', rom: 'pihaeja', vi: 'Người bị hại, nạn nhân', t: 'law', ic: 'i:sjvictim' },
  cheobeol: { ko: '처벌', rom: 'cheobeol', vi: 'Sự xử phạt, trừng phạt (처벌을 받다 = bị xử phạt)', t: 'law', ic: 'i:sjpunish' },
  jeunggeo: { ko: '증거', rom: 'jeunggeo', vi: 'Chứng cứ, bằng chứng', t: 'law', ic: 'i:sjevidence' },
  sosong: { ko: '소송', rom: 'sosong', vi: 'Vụ kiện (소송을 하다, 소송을 걸다 = kiện)', t: 'law', ic: 'i:sjlawsuit' },
  s_beomnyul: { ko: '외국인도 한국에서 일하면 법률에 따라 근로자의 권리를 보호받을 수 있어요.', rom: 'oegugindo hangugeseo ilhamyeon beomnyure ttara geullojaui gwollireul bohobadeul su isseoyo.', vi: 'Người nước ngoài làm việc ở Hàn Quốc cũng được pháp luật bảo vệ quyền lợi của người lao động.', t: 'law' },
  s_uihae: { ko: '근로 시간은 근로기준법에 의해 일주일에 52시간을 넘을 수 없어요.', rom: 'geullo siganeun geullogijunppeobe uihae iljuire osibi siganeul neomeul su eopseoyo.', vi: 'Theo Luật Tiêu chuẩn lao động, thời gian làm việc không được quá 52 giờ một tuần.', t: 'law' },
  s_uihae2: { ko: '아니요, 회사 규칙도 법에 의해 정해진 기준을 지켜야 해요.', rom: 'aniyo, hoesa gyuchikdo beobe uihae jeonghaejin gijuneul jikyeoya haeyo.', vi: 'Không ạ, quy định công ty cũng phải tuân theo tiêu chuẩn do luật đặt ra.', t: 'law' },
  s_hanhae: { ko: '이 무료 상담은 세종에 사는 외국인 근로자에 한해 받을 수 있어요.', rom: 'i muryo sangdameun sejonge saneun oegugin geullojae hanhae badeul su isseoyo.', vi: 'Buổi tư vấn miễn phí này chỉ dành cho người lao động nước ngoài sống ở Sejong.', t: 'law' },
  s_hanhae2: { ko: '아니요, 세종에 사는 근로자에 한해서 받을 수 있으니까 여행객은 안 돼요.', rom: 'aniyo, sejonge saneun geullojae hanhaeseo badeul su isseunikka yeohaenggaegeun an dwaeyo.', vi: 'Không, chỉ người lao động sống ở Sejong mới được nên khách du lịch thì không.', t: 'law' },
  s_gyeyak: { ko: '계약서에 서명하기 전에 일하는 시간과 월급이 제대로 적혀 있는지 확인하세요.', rom: 'gyeyakseoe seomyeonghagi jeone ilhaneun sigangwa wolgeubi jedaero jeokyeo inneunji hwaginhaseyo.', vi: 'Trước khi ký vào hợp đồng, hãy kiểm tra xem giờ làm và tiền lương có được ghi đúng không.', t: 'law' },
  s_jeunggeo: { ko: '소송을 하게 되면 문자나 사진 같은 증거를 잘 모아 두는 게 중요해요.', rom: 'sosongeul hage doemyeon munjana sajin gateun jeunggeoreul jal moa duneun ge jungyohaeyo.', vi: 'Nếu phải kiện tụng thì việc giữ kỹ các chứng cứ như tin nhắn, ảnh chụp là rất quan trọng.', t: 'law' },

  // ── Dân số và gia đình ──
  yugahyujik: { ko: '육아 휴직', rom: 'yuga hyujik', vi: 'Nghỉ phép để nuôi con (bố hoặc mẹ đều được nghỉ)', t: 'population', ic: 'i:sjparental' },
  matbeori: { ko: '맞벌이', rom: 'matbeori', vi: 'Vợ chồng cùng đi làm kiếm tiền', t: 'population', ic: 'i:sjdualincome' },
  chulsannyul: { ko: '출산율', rom: 'chulssannyul', vi: 'Tỷ lệ sinh', t: 'population', ic: 'i:sjbirthrate' },
  jeochulsan: { ko: '저출산', rom: 'jeochulsan', vi: 'Tình trạng tỷ lệ sinh thấp', t: 'population', ic: 'i:sjlowbirth' },
  boyuk: { ko: '보육', rom: 'boyuk', vi: 'Việc trông giữ, chăm sóc trẻ nhỏ (보육 시설 = cơ sở giữ trẻ)', t: 'population', ic: 'i:sjcare' },
  iningagu: { ko: '1인 가구', rom: 'irin gagu', vi: 'Hộ gia đình chỉ có một người (đọc là 일인 가구)', t: 'population', ic: 'i:sjsingle' },
  pyeonggyunsumyeong: { ko: '평균 수명', rom: 'pyeonggyun sumyeong', vi: 'Tuổi thọ trung bình', t: 'population', ic: 'i:sjlifespan' },
  buyang: { ko: '부양', rom: 'buyang', vi: 'Việc nuôi dưỡng, chu cấp cho người phụ thuộc (bố mẹ già, con nhỏ); 부양하다', t: 'population', ic: 'i:sjsupport' },
  bihon: { ko: '비혼', rom: 'bihon', vi: 'Việc tự chọn không kết hôn', t: 'population', ic: 'i:sjnomarry' },
  s_yuga: { ko: '우리 부부는 맞벌이라서 남편도 내년에 육아 휴직을 쓸 거예요.', rom: 'uri bubuneun matbeoriraseo nampyeondo naenyeone yuga hyujigeul sseul geoyeyo.', vi: 'Vợ chồng tôi cùng đi làm nên năm sau chồng tôi cũng sẽ nghỉ phép nuôi con.', t: 'population' },
  s_madang: { ko: '집값도 비싸고 일도 바쁜 마당에 아이를 더 낳기는 쉽지 않아요.', rom: 'jipkkapdo bissago ildo bappeun madange aireul deo nakineun swipjji anayo.', vi: 'Giá nhà đã đắt, công việc lại bận thế này thì sinh thêm con đâu có dễ.', t: 'population' },
  s_madang2: { ko: '네, 잠잘 시간도 부족한 마당에 운동은 생각도 못 해요.', rom: 'ne, jamjal sigando bujokan madange undongeun saenggakdo mot haeyo.', vi: 'Có ạ, thời gian ngủ còn không đủ thì tập thể dục tôi đâu dám nghĩ tới.', t: 'population' },
  s_damothae: { ko: '밤마다 우는 아이를 보다 못해 친정 엄마가 도와주러 오셨어요.', rom: 'bammada uneun aireul boda motae chinjeong eommaga dowajureo osyeosseoyo.', vi: 'Thấy cháu đêm nào cũng khóc, mẹ đẻ tôi không đành lòng nên đã đến giúp.', t: 'population' },
  s_damothae2: { ko: '네, 무거운 짐을 든 할머니를 보다 못해 제가 들어 드렸어요.', rom: 'ne, mugeoun jimeul deun halmeonireul boda motae jega deureo deuryeosseoyo.', vi: 'Có ạ, thấy bà cụ xách đồ nặng, tôi không đành lòng nên đã xách giúp bà.', t: 'population' },
  s_chulsan: { ko: '출산율은 낮아지는데 평균 수명은 길어져서 노인 인구가 빠르게 늘고 있어요.', rom: 'chulssannyureun najajineunde pyeonggyun sumyeongeun gireojyeoseo noin inguga ppareuge neulgo isseoyo.', vi: 'Tỷ lệ sinh giảm còn tuổi thọ trung bình lại kéo dài, nên dân số người già tăng nhanh.', t: 'population' },
  s_bihon: { ko: '요즘은 비혼을 선택하는 사람도 있고, 결혼해도 아이를 낳지 않는 부부도 있어요.', rom: 'yojeumeun bihoneul seontaekaneun saramdo itkko, gyeolhonhaedo aireul nachi anneun bubudo isseoyo.', vi: 'Dạo này có người chọn không kết hôn, cũng có cặp đã cưới nhưng không sinh con.', t: 'population' },

  // ── Chữ Hangeul và tiếng Hàn ──
  hunminjeongeum: { ko: '훈민정음', rom: 'hunminjeongeum', vi: 'Huấn dân chính âm: tên gọi chữ Hangeul lúc vua Sejong ban bố, nghĩa là "âm đúng để dạy dân"', t: 'hangeul', ic: 'i:sjhunmin' },
  banpo: { ko: '반포하다', rom: 'banpohada', vi: 'Ban bố, công bố rộng rãi cho cả nước (luật, chữ viết)', t: 'hangeul', ic: 'i:sjproclaim' },
  jaeum: { ko: '자음', rom: 'jaeum', vi: 'Phụ âm (ㄱ, ㄴ, ㄷ…)', t: 'hangeul', ic: 'i:sjconsonant' },
  moeum: { ko: '모음', rom: 'moeum', vi: 'Nguyên âm (ㅏ, ㅓ, ㅗ…)', t: 'hangeul', ic: 'i:sjvowel' },
  matchumbeop: { ko: '맞춤법', rom: 'matchumbeop', vi: 'Quy tắc chính tả', t: 'hangeul', ic: 'i:sjspelling' },
  pyojuneo: { ko: '표준어', rom: 'pyojuneo', vi: 'Ngôn ngữ chuẩn (tiếng chuẩn của cả nước)', t: 'hangeul', ic: 'i:sjstandard' },
  oeraeeo: { ko: '외래어', rom: 'oeraeeo', vi: 'Từ ngoại lai (mượn từ tiếng nước ngoài)', t: 'hangeul', ic: 'i:sjloanword' },
  sinjoeo: { ko: '신조어', rom: 'sinjoeo', vi: 'Từ mới xuất hiện (thường do giới trẻ tạo ra)', t: 'hangeul', ic: 'i:sjnewword' },
  sunurimal: { ko: '순우리말', rom: 'sunurimal', vi: 'Từ thuần Hàn (không có gốc Hán, không phải từ ngoại lai)', t: 'hangeul', ic: 'i:sjnative' },
  s_hunmin: { ko: '세종대왕은 백성들이 글을 쉽게 배울 수 있도록 훈민정음을 만들어 1446년에 반포했어요.', rom: 'sejongdaewangeun baekseongdeuri geureul swipge baeul su itdorok hunminjeongeumeul mandeureo cheonsabaeksasimnyungnyeone banpohaesseoyo.', vi: 'Vua Sejong đã tạo ra Huấn dân chính âm để dân chúng dễ học chữ, rồi ban bố vào năm 1446.', t: 'hangeul' },
  s_geujieop: { ko: '스물여덟 자로 거의 모든 소리를 적을 수 있다니 놀랍기 그지없어요.', rom: 'seumullyeodeol jaro geoui modeun sorireul jeogeul su itdani nollapkki geujieopseoyo.', vi: 'Chỉ với 28 chữ mà ghi được gần như mọi âm thanh, thật vô cùng kinh ngạc.', t: 'hangeul' },
  s_geujieop2: { ko: '처음 와서 아무것도 몰랐는데 친절하게 도와줘서 고맙기 그지없었어요.', rom: 'cheoeum waseo amugeotdo mollanneunde chinjeolhage dowajwoseo gomapkki geujieopseosseoyo.', vi: 'Mới đến chưa biết gì, được giúp tận tình nên tôi biết ơn vô cùng.', t: 'hangeul' },
  s_ttareum: { ko: '저는 사람들이 바르게 쓸 수 있도록 기준을 정리할 따름이에요.', rom: 'jeoneun saramdeuri bareuge sseul su itdorok gijuneul jeongnihal ttareumieyo.', vi: 'Tôi chỉ sắp xếp lại tiêu chuẩn để mọi người viết cho đúng mà thôi.', t: 'hangeul' },
  s_ttareum2: { ko: '비결은 없어요. 매일 조금씩 꾸준히 공부했을 따름이에요.', rom: 'bigyeoreun eopseoyo. maeil jogeumssik kkujunhi gongbuhaesseul ttareumieyo.', vi: 'Không có bí quyết gì đâu ạ. Tôi chỉ học đều đặn mỗi ngày một chút mà thôi.', t: 'hangeul' },
  s_oerae: { ko: '컴퓨터나 버스 같은 외래어는 우리말로 바꾸기 어려워서 그대로 써요.', rom: 'keompyuteona beoseu gateun oeraeeoneun urimallo bakkugi eoryeowoseo geudaero sseoyo.', vi: 'Những từ ngoại lai như 컴퓨터 (máy tính) hay 버스 (xe buýt) khó đổi sang từ tiếng Hàn nên người ta giữ nguyên.', t: 'hangeul' },
  s_urimal: { ko: '세종시에는 한누리대로처럼 순우리말로 지은 길 이름이 많아요.', rom: 'sejongsieneun hannuridaerocheoreom sunurimallo jieun gil ireumi manayo.', vi: 'Ở thành phố Sejong có nhiều tên đường đặt bằng từ thuần Hàn như đại lộ Hannuri.', t: 'hangeul' },

  // ── Khám phá Sejong (biển hiệu, đồ vật) ──
  sj_cheongsa: { ko: '정부세종청사', rom: 'jeongbu sejong cheongsa', vi: 'Khu tổ hợp chính phủ Sejong, nơi làm việc của nhiều bộ ngành', t: 'sejongcity' },
  sj_oksangjeongwon: { ko: '옥상정원', rom: 'oksang jeongwon', vi: 'Vườn trên mái. Mái các tòa nhà chính phủ ở Sejong nối với nhau thành một khu vườn rất dài', t: 'sejongcity' },
  sj_doseogwan: { ko: '국립세종도서관', rom: 'gungnip sejong doseogwan', vi: 'Thư viện quốc gia Sejong, tòa nhà cong như một trang sách đang lật', t: 'sejongcity' },
  sj_eoulling: { ko: '어울링', rom: 'eoulling', vi: 'Tên xe đạp công cộng của Sejong (từ 어울리다 = hòa hợp, đi cùng nhau)', t: 'sejongcity' },
  sj_beoseuchaero: { ko: '버스 전용 차로', rom: 'beoseu jeonyong charo', vi: 'Làn đường chỉ dành cho xe buýt', t: 'sejongcity' },
  sj_hannuri: { ko: '한누리대로', rom: 'hannuri daero', vi: 'Đại lộ Hannuri ở Sejong. 한누리 là từ thuần Hàn, nghĩa là "một thế giới lớn"', t: 'sejongcity' },
  sj_kosmoseu: { ko: '코스모스', rom: 'koseumoseu', vi: 'Hoa cánh bướm (cosmos), nở rộ ven đường đầu thu', t: 'sejongcity' },
  sj_mugunghwa: { ko: '무궁화', rom: 'mugunghwa', vi: 'Hoa mugunghwa (dâm bụt Hàn), quốc hoa của Hàn Quốc, nở suốt từ hè sang thu', t: 'sejongcity' },
  sj_yumocha: { ko: '유모차', rom: 'yumocha', vi: 'Xe đẩy em bé', t: 'sejongcity' },
  sj_hosugongwon: { ko: '호수공원', rom: 'hosugongwon', vi: 'Công viên hồ Sejong, có hồ nhân tạo lớn giữa thành phố', t: 'sejongcity' },
  sj_geumgang: { ko: '금강', rom: 'geumgang', vi: 'Sông Geum (Geumgang) chảy qua thành phố Sejong', t: 'sejongcity' },
  sj_ieungdari: { ko: '이응다리', rom: 'ieungdari', vi: 'Cầu Ieung: cầu đi bộ hình tròn như chữ ㅇ (이응) bắc qua sông Geum', t: 'sejongcity' },
  sj_goseumdochi: { ko: '고슴도치', rom: 'goseumdochi', vi: 'Con nhím gai (nhím nhỏ). Gặp nguy hiểm, nhím cuộn tròn lại và dựng gai lên', t: 'sejongcity' }
});

Object.assign(TOPICS, {
  policy: {
    npc: 'officerhan',
    steps: [
      { s: 'npc', ko: '어서 오세요. 저는 정부세종청사에서 일하는 공무원 한서연이에요. 세종에 오신 걸 환영해요.', rom: 'eoseo oseyo. jeoneun jeongbusejongcheongsaeseo ilhaneun gongmuwon hanseoyeonieyo. sejonge osin geol hwanyeonghaeyo.', vi: 'Mời vào. Tôi là Han Seoyeon, công chức làm việc ở khu chính phủ Sejong. Chào mừng bạn đến Sejong.' },
      { learn: ['haengjeong', 'jeongchaek'] },
      { q: 'lp', w: 'haengjeong' },
      { q: 'rp', w: 'jeongchaek' },
      { s: 'npc', w: 's_haengjeong' },
      { r: [['그럼 나라의 정책도 여기서 만들어요?', 'geureom naraui jeongchaekdo yeogiseo mandeureoyo?', 'Vậy chính sách của đất nước cũng được làm ra ở đây ạ?'], ['네, 정책은 맛있는 과일이에요.', 'ne, jeongchaegeun masinneun gwairieyo.', 'Vâng, chính sách là loại quả ngon.', 'Vô lý: chính sách không phải là quả'], 'aniyo'], ok: [0], h: 'Hỏi có phải chính sách của đất nước cũng được làm ra ở đây không' },
      { learn: ['gyunhyeong', 'sihaeng'] },
      { q: 'lp', w: 'gyunhyeong' },
      { q: 'rp', w: 'sihaeng' },
      { s: 'npc', ko: '서울에 모든 것이 모여 있으면 지방은 점점 비어 가요. 그래서 균형 발전을 위해 정부 기관을 세종으로 옮겼어요.', rom: 'seoure modeun geosi moyeo isseumyeon jibangeun jeomjeom bieo gayo. geuraeseo gyunhyeong baljeoneul wihae jeongbu gigwaneul sejongeuro omgyeosseoyo.', vi: 'Nếu mọi thứ đều dồn vào Seoul thì các địa phương sẽ dần trống vắng. Vì thế, để phát triển cân bằng, các cơ quan chính phủ đã được chuyển về Sejong.' },
      { gram: 'g_baway' },
      { s: 'npc', w: 's_baway' },
      { s: 'npc', ko: '이 그래프를 한번 보세요. 세종 시민들이 가장 많이 이용하는 교통수단이 뭐예요?', rom: 'i geuraepeureul hanbeon boseyo. sejong simindeuri gajang mani iyonghaneun gyotongsudani mwoyeyo?', vi: 'Bạn xem thử biểu đồ này. Phương tiện người dân Sejong dùng nhiều nhất là gì?' },
      { r: ['s_baway2', ['그래프에서 보는 바와 같게 시민들은 버스를 가장 많이 이용해요.', 'geuraepeueseo boneun bawa gatge simindeureun beoseureul gajang mani iyonghaeyo.', '(sai)', 'Mẫu: -는 바와 같이 (không dùng 같게)'], ['그래프에서 보는 바와 같이 시민들은 버스를 거의 이용하지 않아요.', 'geuraepeueseo boneun bawa gachi simindeureun beoseureul geoui iyonghaji anayo.', 'Như thấy trong biểu đồ, người dân hầu như không đi xe buýt.', 'Sai ý: biểu đồ cho thấy xe buýt được dùng nhiều nhất']], ok: [0], h: 'Nói: như thấy trong biểu đồ, người dân đi xe buýt nhiều nhất' },
      { learn: ['gongcheonghoe', 'yesan'] },
      { q: 'lp', w: 'gongcheonghoe' },
      { q: 'rp', w: 'yesan' },
      { s: 'npc', ko: '정책을 만들기 전에 공청회를 열어서 시민들의 의견을 들어요. 예산을 어디에 쓸지도 함께 이야기해요.', rom: 'jeongchaegeul mandeulgi jeone gongcheonghoereul yeoreoseo simindeurui uigyeoneul deureoyo. yesaneul eodie sseuljjido hamkke iyagihaeyo.', vi: 'Trước khi làm chính sách, chúng tôi mở buổi điều trần công khai để nghe ý kiến người dân. Cũng cùng bàn xem nên dùng ngân sách vào đâu.' },
      { gram: 'g_neunga' },
      { s: 'npc', w: 's_neunga' },
      { s: 'npc', ko: '여러분 나라 사람들은 세금에 대해 어떻게 생각해요? 다 같은 생각이에요?', rom: 'yeoreobun nara saramdeureun segeume daehae eotteoke saenggakaeyo? da gateun saenggagieyo?', vi: 'Người nước bạn nghĩ thế nào về thuế? Ai cũng nghĩ giống nhau à?' },
      { r: ['s_neunga2', ['아니요, 세금이 아깝다는 사람이 있은가 하면 복지를 위해 더 내겠다는 사람도 있어요.', 'aniyo, segeumi akkaptaneun sarami isseunga hamyeon bokjjireul wihae deo naegetaneun saramdo isseoyo.', '(sai)', 'Mẫu: 있다 + 는가 하면 → 있는가 하면'], ['네, 세금이 아깝다는 사람이 있는가 하면 다들 똑같이 생각해요.', 'ne, segeumi akkaptaneun sarami inneunga hamyeon dadeul ttokgachi saenggakaeyo.', 'Vâng, có người tiếc tiền thuế thì mọi người đều nghĩ giống nhau.', 'Sai ý: -는가 하면 dùng để nêu hai ý khác nhau']], ok: [0], h: 'Nói: không, có người tiếc tiền thuế thì cũng có người sẵn lòng nộp thêm vì phúc lợi' },
      { learn: ['segeum', 'jiwongeum'] },
      { q: 'lp', w: 'segeum' },
      { q: 'rp', w: 'jiwongeum' },
      { s: 'npc', w: 's_yesan' },
      { s: 'npc', ko: '올해는 아이를 키우는 가정에 주는 지원금도 늘었어요. 하지만 지원금만으로는 부족하다는 목소리도 있어요.', rom: 'olhaeneun aireul kiuneun gajeonge juneun jiwongeumdo neureosseoyo. hajiman jiwongeummaneuroneun bujokadaneun moksorido isseoyo.', vi: 'Năm nay tiền hỗ trợ cho gia đình nuôi con nhỏ cũng tăng. Nhưng cũng có ý kiến cho rằng chỉ tiền hỗ trợ thôi thì chưa đủ.' },
      { learn: ['bujagyong'] },
      { q: 'rp', w: 'bujagyong' },
      { s: 'npc', w: 's_bujak' },
      { q: 'build', w: 's_baway', tiles: ['안내문에', '나와', '있는', '바와', '같이', '새', '교통', '정책은', '내년', '봄부터', '시행돼요.'], extra: ['같게'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[시민 공청회 안내]\n· 주제: 시내버스 노선 개편\n· 일시: 9월 20일 (토) 오후 2시\n· 장소: 시청 대회의실\n· 대상: 시민 누구나 (신청 없이 참석 가능)\n· 참석자에게 기념품 증정', ch: ['Người dân có thể đến dự mà không cần đăng ký', 'Buổi điều trần diễn ra vào buổi sáng', 'Chủ đề là xây đường xe đạp', 'Chỉ công chức mới được tham dự'], a: 0, vi: '신청 없이 참석 가능 = có thể dự mà không cần đăng ký; 누구나 = bất kỳ ai', pv: '[Thông báo buổi điều trần công khai] Chủ đề: điều chỉnh tuyến xe buýt nội thành. Thời gian: 2 giờ chiều thứ Bảy 20/9. Địa điểm: phòng họp lớn tòa thị chính. Đối tượng: bất kỳ người dân nào (dự được không cần đăng ký). Tặng quà lưu niệm cho người tham dự.' },
      { q: 'mc', ins: 'Nghe: chính sách mới giúp gì cho người dân?', audio: '다음 달부터 우리 시에서는 만 65세 이상 어르신과 어린이가 시내버스를 무료로 탈 수 있습니다. 시는 이 정책으로 대중교통 이용이 늘고 교통 혼잡이 줄어들 것으로 기대하고 있습니다.', ch: ['Người già và trẻ em được đi xe buýt miễn phí', 'Mọi người được đi taxi miễn phí', 'Giá vé xe buýt tăng gấp đôi', 'Xe buýt ngừng chạy vào cuối tuần'], a: 0, vi: '어르신과 어린이가 시내버스를 무료로 탈 수 있습니다 = người già và trẻ em được đi xe buýt nội thành miễn phí', pv: 'Từ tháng sau, ở thành phố chúng ta, người cao tuổi từ đủ 65 tuổi và trẻ em có thể đi xe buýt nội thành miễn phí. Thành phố kỳ vọng chính sách này sẽ làm tăng lượng người dùng giao thông công cộng và giảm ùn tắc.' },
      { q: 'type', w: 'jeongchaek' },
      { q: 'dict', w: 'yesan' },
      { s: 'npc', ko: '오늘 함께해 줘서 고마워요. 다음에 공청회가 열리면 여러분도 꼭 의견을 말해 주세요.', rom: 'oneul hamkkehae jwoseo gomawoyo. daeume gongcheonghoega yeollimyeon yeoreobundo kkok uigyeoneul malhae juseyo.', vi: 'Cảm ơn bạn hôm nay đã cùng tôi. Lần sau có buổi điều trần, bạn cũng nhớ nói ý kiến của mình nhé.' },
      { r: [['네, 저도 꼭 제 의견을 말할게요!', 'ne, jeodo kkok je uigyeoneul malhalgeyo!', 'Vâng, tôi nhất định sẽ nói ý kiến của mình!'], ['아니요, 공청회는 노래방이에요.', 'aniyo, gongcheonghoeneun noraebangieyo.', 'Không, buổi điều trần là phòng hát karaoke.', 'Vô lý: buổi điều trần không phải phòng karaoke'], 'aniyo'], ok: [0], h: 'Hứa lần sau sẽ nói ý kiến của mình' }
    ]
  },
  law: {
    npc: 'lawyernam',
    steps: [
      { s: 'npc', ko: '안녕하세요. 저는 무료 법률 상담을 하는 변호사 남민재예요. 혹시 법 때문에 궁금한 거 있어요?', rom: 'annyeonghaseyo. jeoneun muryo beomnyul sangdameul haneun byeonhosa namminjaeyeyo. hoksi beop ttaemune gunggeumhan geo isseoyo?', vi: 'Xin chào. Tôi là Nam Minjae, luật sư tư vấn pháp luật miễn phí. Bạn có thắc mắc gì về luật không?' },
      { learn: ['beomnyul', 'gwolli'] },
      { q: 'lp', w: 'beomnyul' },
      { q: 'rp', w: 'gwolli' },
      { s: 'npc', w: 's_beomnyul' },
      { r: [['정말요? 그럼 월급을 못 받으면 어떻게 해야 해요?', 'jeongmallyo? geureom wolgeubeul mot badeumyeon eotteoke haeya haeyo?', 'Thật ạ? Vậy nếu không nhận được lương thì phải làm sao ạ?'], ['네, 법률은 매운 음식이에요.', 'ne, beomnyureun maeun eumsigieyo.', 'Vâng, pháp luật là món cay.', 'Vô lý: pháp luật không phải món ăn'], 'aniyo'], ok: [0], h: 'Hỏi nếu không nhận được lương thì phải làm sao' },
      { learn: ['uimu', 'wiban'] },
      { q: 'lp', w: 'uimu' },
      { q: 'rp', w: 'wiban' },
      { s: 'npc', ko: '권리가 있으면 의무도 있어요. 세금을 내고 법을 지키는 건 국민의 의무예요. 계약을 위반하면 책임을 져야 하고요.', rom: 'gwolliga isseumyeon uimudo isseoyo. segeumeul naego beobeul jikineun geon gungminui uimuyeyo. gyeyageul wibanhamyeon chaegimeul jyeoya hagoyo.', vi: 'Có quyền lợi thì cũng có nghĩa vụ. Nộp thuế và tuân thủ pháp luật là nghĩa vụ của công dân. Vi phạm hợp đồng thì phải chịu trách nhiệm.' },
      { gram: 'g_uihae' },
      { s: 'npc', w: 's_uihae' },
      { s: 'npc', ko: '회사 규칙은 누가 정해요? 사장님 마음대로 정할 수 있을까요?', rom: 'hoesa gyuchigeun nuga jeonghaeyo? sajangnim maeumdaero jeonghal su isseulkkayo?', vi: 'Quy định công ty do ai đặt ra? Giám đốc có thể tùy ý đặt ra không?' },
      { r: ['s_uihae2', ['아니요, 회사 규칙도 법을 의해 정해진 기준을 지켜야 해요.', 'aniyo, hoesa gyuchikdo beobeul uihae jeonghaejin gijuneul jikyeoya haeyo.', '(sai)', 'Mẫu: N에 의해 → 법에 의해'], ['네, 회사 규칙은 법에 의해 사장님 마음대로 정해요.', 'ne, hoesa gyuchigeun beobe uihae sajangnim maeumdaero jeonghaeyo.', 'Vâng, quy định công ty do giám đốc tùy ý đặt ra theo luật.', 'Sai ý: luật đặt ra tiêu chuẩn, không để tùy ý']], ok: [0], h: 'Nói: không, quy định công ty cũng phải tuân theo tiêu chuẩn do luật đặt ra' },
      { learn: ['gyeyakseo', 'pihaeja'] },
      { q: 'lp', w: 'gyeyakseo' },
      { q: 'rp', w: 'pihaeja' },
      { s: 'npc', ko: '아르바이트를 할 때도 계약서를 꼭 써야 해요. 계약서가 없으면 피해자가 되어도 도움을 받기 어려워요.', rom: 'areubaiteureul hal ttaedo gyeyakseoreul kkok sseoya haeyo. gyeyakseoga eopseumyeon pihaejaga doeeodo doumeul batkki eoryeowoyo.', vi: 'Đi làm thêm cũng nhất định phải ký hợp đồng. Không có hợp đồng thì dù bị hại cũng khó được giúp đỡ.' },
      { gram: 'g_hanhae' },
      { s: 'npc', w: 's_hanhae' },
      { s: 'npc', ko: '그럼 여행으로 잠깐 온 사람도 이 상담을 받을 수 있을까요?', rom: 'geureom yeohaengeuro jamkkan on saramdo i sangdameul badeul su isseulkkayo?', vi: 'Vậy người chỉ đến du lịch một thời gian ngắn có được tư vấn không nhỉ?' },
      { r: ['s_hanhae2', ['아니요, 세종에 사는 근로자를 한해서 받을 수 있으니까 여행객은 안 돼요.', 'aniyo, sejonge saneun geullojareul hanhaeseo badeul su isseunikka yeohaenggaegeun an dwaeyo.', '(sai)', 'Mẫu: N에 한해서 → 근로자에 한해서'], ['네, 세종에 사는 근로자에 한해서 받을 수 있으니까 여행객도 돼요.', 'ne, sejonge saneun geullojae hanhaeseo badeul su isseunikka yeohaenggaekdo dwaeyo.', 'Vâng, chỉ người lao động sống ở Sejong mới được nên khách du lịch cũng được.', 'Mâu thuẫn: "chỉ người lao động" thì khách du lịch không được']], ok: [0], h: 'Nói: không, chỉ người lao động sống ở Sejong mới được nên khách du lịch thì không' },
      { learn: ['cheobeol', 'jeunggeo'] },
      { q: 'lp', w: 'cheobeol' },
      { q: 'rp', w: 'jeunggeo' },
      { s: 'npc', w: 's_gyeyak' },
      { s: 'npc', ko: '법을 위반한 사람은 처벌을 받아요. 그런데 처벌을 하려면 먼저 분명한 증거가 있어야 해요.', rom: 'beobeul wibanhan sarameun cheobeoreul badayo. geureonde cheobeoreul haryeomyeon meonjeo bunmyeonghan jeunggeoga isseoya haeyo.', vi: 'Người vi phạm pháp luật sẽ bị xử phạt. Nhưng muốn xử phạt thì trước hết phải có chứng cứ rõ ràng.' },
      { learn: ['sosong'] },
      { q: 'rp', w: 'sosong' },
      { s: 'npc', w: 's_jeunggeo' },
      { q: 'build', w: 's_hanhae', tiles: ['이', '무료', '상담은', '세종에', '사는', '외국인', '근로자에', '한해', '받을', '수', '있어요.'], extra: ['근로자를'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[근로 계약서 확인 목록]\n· 일하는 날과 시간이 적혀 있나요?\n· 시급이 최저 임금보다 높은가요?\n· 월급 받는 날이 정해져 있나요?\n· 계약서는 두 장을 써서 한 장은 근로자가 가져가세요.', ch: ['Hợp đồng viết hai bản, người lao động giữ một bản', 'Không cần ghi ngày giờ làm việc', 'Lương theo giờ được thấp hơn lương tối thiểu', 'Chỉ chủ cửa hàng giữ hợp đồng'], a: 0, vi: '두 장을 써서 한 장은 근로자가 가져가세요 = viết hai bản, người lao động mang về một bản', pv: '[Danh sách kiểm tra hợp đồng lao động] Có ghi ngày và giờ làm việc không? Lương theo giờ có cao hơn lương tối thiểu không? Ngày nhận lương đã được định chưa? Hợp đồng viết hai bản, người lao động mang về một bản.' },
      { q: 'mc', ins: 'Nghe: người nói đã làm gì khi không được trả lương?', audio: '저는 식당에서 석 달 동안 일했는데 사장님이 월급을 주지 않았어요. 처음에는 너무 무서웠지만 일한 날짜를 적은 수첩과 문자를 모아서 노동청에 신고했어요. 결국 밀린 월급을 다 받았어요.', ch: ['Gom bằng chứng rồi báo lên cơ quan lao động', 'Bỏ việc và không làm gì cả', 'Cãi nhau to với ông chủ', 'Về nước ngay lập tức'], a: 0, vi: '수첩과 문자를 모아서 노동청에 신고했어요 = gom sổ tay và tin nhắn rồi báo lên Sở Lao động', pv: 'Tôi làm ở nhà hàng ba tháng mà ông chủ không trả lương. Lúc đầu tôi rất sợ, nhưng tôi đã gom cuốn sổ ghi ngày làm việc và các tin nhắn rồi báo lên Sở Lao động. Cuối cùng tôi đã nhận đủ số lương bị nợ.' },
      { q: 'type', w: 'gwolli' },
      { q: 'dict', w: 'uimu' },
      { s: 'npc', ko: '어려운 일이 생기면 혼자 걱정하지 말고 언제든지 상담하러 오세요.', rom: 'eoryeoun iri saenggimyeon honja geokjjeonghaji malgo eonjedeunji sangdamhareo oseyo.', vi: 'Có chuyện khó khăn thì đừng lo một mình, lúc nào cũng có thể đến tư vấn nhé.' },
      { r: [['감사합니다. 제 권리는 제가 꼭 지킬게요!', 'gamsahamnida. je gwollineun jega kkok jikilgeyo!', 'Cảm ơn anh. Tôi nhất định sẽ tự bảo vệ quyền lợi của mình!'], ['아니요, 변호사는 요리사예요.', 'aniyo, byeonhosaneun yorisayeyo.', 'Không, luật sư là đầu bếp.', 'Vô lý: luật sư không phải đầu bếp'], 'aniyo'], ok: [0], h: 'Cảm ơn và nói sẽ tự bảo vệ quyền lợi của mình' }
    ]
  },
  population: {
    npc: 'momyoon',
    steps: [
      { s: 'npc', ko: '안녕하세요! 저는 윤지영이에요. 지금 육아 휴직 중이라서 매일 아이랑 이 공원에 나와요.', rom: 'annyeonghaseyo! jeoneun yunjiyeongieyo. jigeum yuga hyujik jungiraseo maeil airang i gongwone nawayo.', vi: 'Xin chào! Tôi là Yoon Jiyoung. Tôi đang nghỉ phép nuôi con nên ngày nào cũng đưa con ra công viên này.' },
      { learn: ['yugahyujik', 'matbeori'] },
      { q: 'lp', w: 'yugahyujik' },
      { q: 'rp', w: 'matbeori' },
      { s: 'npc', w: 's_yuga' },
      { r: [['와, 아빠도 육아 휴직을 쓸 수 있어요?', 'wa, appado yuga hyujigeul sseul su isseoyo?', 'Ồ, bố cũng được nghỉ phép nuôi con ạ?'], ['네, 육아 휴직은 비행기예요.', 'ne, yuga hyujigeun bihaenggiyeyo.', 'Vâng, nghỉ phép nuôi con là máy bay.', 'Vô lý: nghỉ phép không phải máy bay'], 'aniyo'], ok: [0], h: 'Ngạc nhiên hỏi bố cũng được nghỉ phép nuôi con à' },
      { learn: ['chulsannyul', 'jeochulsan'] },
      { q: 'lp', w: 'chulsannyul' },
      { q: 'rp', w: 'jeochulsan' },
      { s: 'npc', ko: '세종은 젊은 부부가 많아서 한국에서 출산율이 가장 높은 도시예요. 그래도 나라 전체로 보면 저출산이 큰 문제예요.', rom: 'sejongeun jeolmeun bubuga manaseo hangugeseo chulssannyuri gajang nopeun dosiyeyo. geuraedo nara jeonchero bomyeon jeochulsani keun munjeyeyo.', vi: 'Sejong có nhiều cặp vợ chồng trẻ nên là thành phố có tỷ lệ sinh cao nhất Hàn Quốc. Dù vậy, nhìn cả nước thì tỷ lệ sinh thấp vẫn là vấn đề lớn.' },
      { gram: 'g_madang' },
      { s: 'npc', w: 's_madang' },
      { s: 'npc', ko: '여러분도 요즘 너무 바빠서 못 하는 일이 있어요?', rom: 'yeoreobundo yojeum neomu bappaseo mot haneun iri isseoyo?', vi: 'Dạo này bạn có việc gì bận quá nên không làm được không?' },
      { r: ['s_madang2', ['네, 잠잘 시간도 부족하는 마당에 운동은 생각도 못 해요.', 'ne, jamjal sigando bujokaneun madange undongeun saenggakdo mot haeyo.', '(sai)', 'Mẫu: tính từ + (으)ㄴ 마당에 → 부족한 마당에'], ['네, 잠잘 시간도 부족한 마당에 운동은 매일 세 시간씩 해요.', 'ne, jamjal sigando bujokan madange undongeun maeil se siganssik haeyo.', 'Có ạ, thời gian ngủ còn không đủ thì tôi tập thể dục mỗi ngày ba tiếng.', 'Mâu thuẫn: -는 마당에 dẫn tới việc khó làm, không làm được']], ok: [0], h: 'Nói: thời gian ngủ còn không đủ thì tập thể dục đâu dám nghĩ tới' },
      { learn: ['boyuk', 'iningagu'] },
      { q: 'lp', w: 'boyuk' },
      { q: 'rp', w: 'iningagu' },
      { s: 'npc', ko: '요즘은 집 근처에 보육 시설이 많아져서 조금 나아졌어요. 그런데 결혼을 안 하고 혼자 사는 1인 가구도 계속 늘고 있대요.', rom: 'yojeumeun jip geuncheoe boyuk siseori manajyeoseo jogeum naajyeosseoyo. geureonde gyeolhoneul an hago honja saneun irin gagudo gyesok neulgo ittaeyo.', vi: 'Dạo này gần nhà có nhiều cơ sở giữ trẻ hơn nên đỡ hơn một chút. Nhưng nghe nói hộ một người, không kết hôn và sống một mình, cũng đang tăng mãi.' },
      { gram: 'g_damothae' },
      { s: 'npc', w: 's_damothae' },
      { s: 'npc', ko: '혹시 누군가 힘들어하는 걸 보고 그냥 있을 수 없어서 도와준 적 있어요?', rom: 'hoksi nugunga himdeureohaneun geol bogo geunyang isseul su eopseoseo dowajun jeok isseoyo?', vi: 'Bạn từng thấy ai đó vất vả mà không thể đứng nhìn nên đã giúp chưa?' },
      { r: ['s_damothae2', ['네, 무거운 짐을 든 할머니를 봤다 못해 제가 들어 드렸어요.', 'ne, mugeoun jimeul deun halmeonireul bwatda motae jega deureo deuryeosseoyo.', '(sai)', 'Mẫu: gốc động từ + 다 못해 → 보다 못해 (không dùng 봤다)'], ['네, 무거운 짐을 든 할머니를 보다 못해 그냥 지나갔어요.', 'ne, mugeoun jimeul deun halmeonireul boda motae geunyang jinagasseoyo.', 'Có ạ, thấy bà cụ xách đồ nặng, tôi không đành lòng nên đi luôn.', 'Mâu thuẫn: "không đành lòng" thì phải giúp']], ok: [0], h: 'Kể: thấy bà cụ xách đồ nặng, bạn không đành lòng nên đã xách giúp' },
      { learn: ['pyeonggyunsumyeong', 'buyang'] },
      { q: 'lp', w: 'pyeonggyunsumyeong' },
      { q: 'rp', w: 'buyang' },
      { s: 'npc', w: 's_chulsan' },
      { s: 'npc', ko: '그래서 젊은 사람 한 명이 부양해야 하는 노인이 점점 많아진대요. 부모님을 부양하면서 아이까지 키우는 건 정말 힘들어요.', rom: 'geuraeseo jeolmeun saram han myeongi buyanghaeya haneun noini jeomjeom manajindaeyo. bumonimeul buyanghamyeonseo aikkaji kiuneun geon jeongmal himdeureoyo.', vi: 'Vì thế nghe nói số người già mà một người trẻ phải nuôi dưỡng ngày càng nhiều. Vừa chăm lo cho bố mẹ vừa nuôi con thì vất vả thật.' },
      { learn: ['bihon'] },
      { q: 'rp', w: 'bihon' },
      { s: 'npc', w: 's_bihon' },
      { q: 'build', w: 's_madang', tiles: ['집값도', '비싸고', '일도', '바쁜', '마당에', '아이를', '더', '낳기는', '쉽지', '않아요.'], extra: ['바쁘는'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[우리 시 출산·육아 지원 안내]\n· 첫째 아이 출산 축하금: 120만 원\n· 아이돌봄 서비스: 맞벌이 가정 우선\n· 공공 어린이집 대기 신청: 시청 누리집\n· 아빠 육아 휴직 교실: 매달 둘째 주 토요일', ch: ['Gia đình vợ chồng cùng đi làm được ưu tiên dịch vụ trông trẻ', 'Sinh con đầu được 1,2 triệu đồng Việt Nam', 'Lớp học cho bố mở vào chủ nhật hằng tuần', 'Phải đến tận nơi để đăng ký nhà trẻ'], a: 0, vi: '맞벌이 가정 우선 = ưu tiên gia đình vợ chồng cùng đi làm; 누리집 = trang web (từ thuần Hàn)', pv: '[Thông báo hỗ trợ sinh con và nuôi con của thành phố] Tiền mừng sinh con đầu: 1,2 triệu won. Dịch vụ trông trẻ: ưu tiên gia đình vợ chồng cùng đi làm. Đăng ký chờ nhà trẻ công lập: trên trang web của tòa thị chính. Lớp học nghỉ phép nuôi con cho bố: thứ Bảy tuần thứ hai hằng tháng.' },
      { q: 'mc', ins: 'Nghe: câu nào đúng với người nói?', audio: '저희 부부는 서울에서 살다가 3년 전에 세종으로 이사 왔어요. 서울에서는 회사까지 한 시간 넘게 걸렸는데 여기서는 자전거로 십 분이면 가요. 집 근처에 공원과 어린이집도 많아서 아이 키우기에 훨씬 편해요.', ch: ['Ở Sejong đi xe đạp mười phút là tới công ty', 'Vợ chồng chị ấy chuyển đến Sejong năm ngoái', 'Ở Seoul đi làm chỉ mất mười phút', 'Gần nhà ở Sejong không có nhà trẻ'], a: 0, vi: '여기서는 자전거로 십 분이면 가요 = ở đây đi xe đạp mười phút là tới', pv: 'Vợ chồng tôi sống ở Seoul rồi ba năm trước chuyển đến Sejong. Ở Seoul đi đến công ty mất hơn một tiếng, còn ở đây đi xe đạp mười phút là tới. Gần nhà có nhiều công viên và nhà trẻ nên nuôi con thuận tiện hơn nhiều.' },
      { q: 'type', w: 'matbeori' },
      { q: 'dict', w: 'boyuk' },
      { s: 'npc', ko: '얘기 들어 줘서 고마워요. 아이가 낮잠 잘 시간이라서 이제 들어가 볼게요.', rom: 'yaegi deureo jwoseo gomawoyo. aiga natjjam jal siganiraseo ije deureoga bolgeyo.', vi: 'Cảm ơn bạn đã nghe tôi kể. Đến giờ con ngủ trưa rồi nên tôi về đây.' },
      { r: [['네, 아이랑 좋은 시간 보내세요!', 'ne, airang joeun sigan bonaeseyo!', 'Vâng, chị và bé có thời gian vui vẻ nhé!'], ['아니요, 낮잠은 밤에 자요.', 'aniyo, natjjameun bame jayo.', 'Không, ngủ trưa thì ngủ vào ban đêm.', 'Vô lý: ngủ trưa là ngủ ban ngày'], 'aniyo'], ok: [0], h: 'Chúc chị và bé có thời gian vui vẻ' }
    ]
  },
  hangeul: {
    npc: 'linguistkang',
    steps: [
      { s: 'npc', ko: '반가워요. 저는 국어를 연구하는 강혜진이에요. 세종시라는 이름이 세종대왕에게서 왔다는 거 알아요?', rom: 'bangawoyo. jeoneun gugeoreul yeonguhaneun ganghyejinieyo. sejongsiraneun ireumi sejongdaewangegeseo watdaneun geo arayo?', vi: 'Rất vui được gặp bạn. Tôi là Kang Hyejin, nghiên cứu tiếng Hàn. Bạn có biết tên thành phố Sejong được đặt theo vua Sejong không?' },
      { learn: ['hunminjeongeum', 'banpo'] },
      { q: 'lp', w: 'hunminjeongeum' },
      { q: 'rp', w: 'banpo' },
      { s: 'npc', w: 's_hunmin' },
      { r: [['와, 그럼 한글이 만들어진 지 오백 년이 넘었네요!', 'wa, geureom hangeuri mandeureojin ji obaek nyeoni neomeonneyo!', 'Ồ, vậy chữ Hangeul ra đời đã hơn năm trăm năm rồi!'], ['네, 훈민정음은 아이스크림이에요.', 'ne, hunminjeongeumeun aiseukeurimieyo.', 'Vâng, Huấn dân chính âm là kem.', 'Vô lý: đó là tên chữ viết được ban bố'], 'aniyo'], ok: [0], h: 'Ngạc nhiên vì chữ Hangeul đã ra đời hơn năm trăm năm' },
      { learn: ['jaeum', 'moeum'] },
      { q: 'lp', w: 'jaeum' },
      { q: 'rp', w: 'moeum' },
      { s: 'npc', ko: '한글의 자음은 소리를 낼 때 입과 혀의 모양을 본떠서 만들었고, 모음은 하늘과 땅과 사람을 본떠서 만들었어요.', rom: 'hangeurui jaeumeun sorireul nael ttae ipkkwa hyeoui moyangeul bontteoseo mandeureotkko, moeumeun haneulgwa ttanggwa sarameul bontteoseo mandeureosseoyo.', vi: 'Phụ âm của Hangeul được tạo theo hình dạng miệng và lưỡi khi phát âm, còn nguyên âm được tạo theo hình trời, đất và người.' },
      { gram: 'g_geujieop' },
      { s: 'npc', w: 's_geujieop' },
      { s: 'npc', ko: '한국에 와서 처음 만난 사람이 친절하게 도와줬을 때 기분이 어땠어요?', rom: 'hanguge waseo cheoeum mannan sarami chinjeolhage dowajwosseul ttae gibuni eottaesseoyo?', vi: 'Khi mới đến Hàn Quốc, lúc người đầu tiên bạn gặp tận tình giúp bạn, bạn cảm thấy thế nào?' },
      { r: ['s_geujieop2', ['처음 와서 아무것도 몰랐는데 친절하게 도와줘서 고맙게 그지없었어요.', 'cheoeum waseo amugeotdo mollanneunde chinjeolhage dowajwoseo gomapge geujieopseosseoyo.', '(sai)', 'Mẫu: -기 그지없다 → 고맙기 그지없었어요'], ['처음 와서 아무것도 몰랐는데 친절하게 도와줘서 화가 나기 그지없었어요.', 'cheoeum waseo amugeotdo mollanneunde chinjeolhage dowajwoseo hwaga nagi geujieopseosseoyo.', 'Mới đến chưa biết gì, được giúp tận tình nên tôi tức giận vô cùng.', 'Vô lý: được giúp thì phải biết ơn']], ok: [0], h: 'Kể: mới đến chưa biết gì, được giúp tận tình nên bạn biết ơn vô cùng' },
      { learn: ['matchumbeop', 'pyojuneo'] },
      { q: 'lp', w: 'matchumbeop' },
      { q: 'rp', w: 'pyojuneo' },
      { s: 'npc', ko: '저는 맞춤법과 표준어를 연구하고, 새로 생긴 말을 사전에 올릴지 정하는 일도 해요.', rom: 'jeoneun matchumbeopkkwa pyojuneoreul yeonguhago, saero saenggin mareul sajeone ollilji jeonghaneun ildo haeyo.', vi: 'Tôi nghiên cứu chính tả và ngôn ngữ chuẩn, còn làm cả việc quyết định có đưa từ mới xuất hiện vào từ điển hay không.' },
      { gram: 'g_ttareum' },
      { s: 'npc', w: 's_ttareum' },
      { s: 'npc', ko: '한국어 실력이 많이 늘었네요. 비결이 뭐예요?', rom: 'hangugeo sillyeogi mani neureonneyo. bigyeori mwoyeyo?', vi: 'Tiếng Hàn của bạn tiến bộ nhiều quá. Bí quyết là gì vậy?' },
      { r: ['s_ttareum2', ['비결은 없어요. 매일 조금씩 꾸준히 공부했을 따름이 있어요.', 'bigyeoreun eopseoyo. maeil jogeumssik kkujunhi gongbuhaesseul ttareumi isseoyo.', '(sai)', 'Mẫu: -(으)ㄹ 따름이다 → 공부했을 따름이에요'], ['비결은 없어요. 공부를 하나도 안 했을 따름이에요.', 'bigyeoreun eopseoyo. gongbureul hanado an haesseul ttareumieyo.', 'Không có bí quyết. Tôi chỉ chẳng học gì thôi.', 'Vô lý: không học thì tiếng Hàn không tiến bộ']], ok: [0], h: 'Khiêm tốn nói: không có bí quyết, chỉ học đều đặn mỗi ngày một chút' },
      { learn: ['oeraeeo', 'sinjoeo'] },
      { q: 'lp', w: 'oeraeeo' },
      { q: 'rp', w: 'sinjoeo' },
      { s: 'npc', w: 's_oerae' },
      { s: 'npc', ko: '반대로 젊은 사람들이 만든 신조어는 빨리 생겼다가 빨리 사라지기도 해요.', rom: 'bandaero jeolmeun saramdeuri mandeun sinjoeoneun ppalli saenggyeottaga ppalli sarajigido haeyo.', vi: 'Ngược lại, từ mới do giới trẻ tạo ra có khi xuất hiện nhanh rồi cũng biến mất nhanh.' },
      { learn: ['sunurimal'] },
      { q: 'rp', w: 'sunurimal' },
      { s: 'npc', w: 's_urimal' },
      { q: 'build', w: 's_geujieop', tiles: ['스물여덟', '자로', '거의', '모든', '소리를', '적을', '수', '있다니', '놀랍기', '그지없어요.'], extra: ['놀랍게'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[한글날 행사 안내]\n· 날짜: 10월 9일 한글날\n· 장소: 호수공원 야외 무대\n· 내용: 한글 손글씨 대회, 외국인 한국어 말하기 대회\n· 참가 신청: 10월 1일까지 (외국인에 한해 참가비 무료)', ch: ['Người nước ngoài được miễn phí tham gia', 'Sự kiện tổ chức trong nhà', 'Hạn đăng ký là ngày 9 tháng 10', 'Chỉ có cuộc thi viết chữ đẹp'], a: 0, vi: '외국인에 한해 참가비 무료 = chỉ người nước ngoài được miễn phí; 야외 무대 = sân khấu ngoài trời; 손글씨 = chữ viết tay', pv: '[Thông báo sự kiện Ngày Hangeul] Ngày: 9/10, Ngày Hangeul. Địa điểm: sân khấu ngoài trời ở công viên hồ. Nội dung: cuộc thi viết chữ Hangeul bằng tay, cuộc thi nói tiếng Hàn cho người nước ngoài. Đăng ký tham gia: đến hết ngày 1/10 (chỉ người nước ngoài được miễn phí tham gia).' },
      { q: 'mc', ins: 'Nghe: người nói nghĩ gì về từ mới (신조어)?', audio: '요즘 학생들이 쓰는 신조어를 들으면 무슨 뜻인지 하나도 모르겠어요. 처음에는 걱정했지만, 말은 원래 시대에 따라 변하는 거라고 생각해요. 다만 공식적인 글을 쓸 때는 표준어를 쓰는 게 좋겠지요.', ch: ['Ngôn ngữ thay đổi theo thời đại, nhưng văn bản trang trọng nên dùng ngôn ngữ chuẩn', 'Nên cấm học sinh dùng từ mới', 'Người nói hiểu hết mọi từ mới của học sinh', 'Văn bản trang trọng nên dùng từ mới'], a: 0, vi: '말은 원래 시대에 따라 변하는 거 = ngôn ngữ vốn thay đổi theo thời đại; 공식적인 글 = văn bản trang trọng', pv: 'Dạo này nghe từ mới học sinh dùng, tôi chẳng hiểu nghĩa gì cả. Lúc đầu tôi lo, nhưng tôi nghĩ ngôn ngữ vốn thay đổi theo thời đại. Có điều khi viết văn bản trang trọng thì nên dùng ngôn ngữ chuẩn.' },
      { q: 'type', w: 'jaeum' },
      { q: 'dict', w: 'moeum' },
      { s: 'npc', ko: '오늘 한글 이야기를 함께해서 즐거웠어요. 앞으로도 한국어를 즐겁게 배우길 바라요.', rom: 'oneul hangeul iyagireul hamkkehaeseo jeulgeowosseoyo. apeurodo hangugeoreul jeulgeopge baeugil barayo.', vi: 'Hôm nay cùng nói chuyện về Hangeul thật vui. Mong bạn sau này vẫn học tiếng Hàn thật vui.' },
      { r: [['감사합니다. 한글이 더 좋아졌어요!', 'gamsahamnida. hangeuri deo joajyeosseoyo!', 'Cảm ơn cô. Tôi càng thích Hangeul hơn rồi!'], ['아니요, 한글은 운동화예요.', 'aniyo, hangeureun undonghwayeyo.', 'Không, Hangeul là giày thể thao.', 'Vô lý: Hangeul là chữ viết'], 'aniyo'], ok: [0], h: 'Cảm ơn và nói càng thích Hangeul hơn' }
    ]
  }
});

Object.assign(GRAMMAR, {
  g_baway: {
    r: 'sejong', title: '-(으)ㄴ/는 바와 같이', mean: 'như (đã nói, đã thấy, đã biết…)',
    rows: [['안내문에 나와 있는 바와 같이 새 정책은 내년부터 시행돼요', 'annaemune nawa inneun bawa gachi sae jeongchaegeun naenyeonbuteo sihaengdwaeyo', 'Như trong thông báo có ghi, chính sách mới sẽ áp dụng từ năm sau'], ['보시는 바와 같이 예산의 절반이 교육에 쓰여요', 'bosineun bawa gachi yesanui jeolbani gyoyuge sseuyeoyo', 'Như các bạn thấy, một nửa ngân sách được dùng cho giáo dục'], ['아시는 바와 같이 세종은 행정 중심 도시예요', 'asineun bawa gachi sejongeun haengjeong jungsim dosiyeyo', 'Như bạn đã biết, Sejong là thành phố trung tâm hành chính'], ['조사에서 나타난 바와 같이 시민들은 대중교통을 원해요', 'josaeseo natanan bawa gachi simindeureun daejunggyotongeul wonhaeyo', 'Như khảo sát đã cho thấy, người dân muốn có giao thông công cộng'], ['뉴스에서 보도된 바와 같이 지원금이 늘어나요', 'nyuseueseo bododoen bawa gachi jiwongeumi neureonayo', 'Như tin tức đã đưa, tiền hỗ trợ sẽ tăng']],
    text: 'Dẫn lại điều người nghe đã biết, đang thấy hoặc đã được nói tới, như "như (đã) …". Gắn -는 바와 같이 vào động từ ở hiện tại (보시는 바와 같이, 나와 있는 바와 같이), -(으)ㄴ 바와 같이 khi việc đã xảy ra (말씀드린 바와 같이, 나타난 바와 같이). 바 ở đây là "điều, cái". Rất trang trọng, hay gặp trong thuyết trình, báo cáo, tin tức. Cuối câu dùng -(으)ㄴ/는 바와 같다.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '그림에서 (  ) 세종시의 인구는 해마다 늘고 있습니다.', ch: ['보시는 바와 같이', '보시는가 하면', '보시는 마당에', '보시다 못해'], a: 0, vi: 'Như các bạn thấy trong hình → 보시는 바와 같이', pv: 'Như các bạn (  ) trong hình, dân số thành phố Sejong đang tăng hằng năm.', chv: ['như các bạn đang thấy', 'có lúc các bạn thấy thì', 'trong tình thế các bạn đang thấy', 'các bạn thấy mãi không chịu nổi'] },
      { ins: '“Như tôi đã nói lần trước, buổi họp chuyển sang thứ Sáu” nói thế nào?', ch: ['지난번에 말씀드린 바와 같이 회의는 금요일로 바뀌었습니다.', '지난번에 말씀드리는 바와 같이 회의는 금요일로 바뀌었습니다.', '지난번에 말씀드린 바와 같아서 회의는 금요일로 바뀌었습니다.', '지난번에 말씀드린 바와 같이 회의는 그대로 월요일입니다.'], a: 0, vi: 'Việc đã nói trong quá khứ → 말씀드린 바와 같이', chv: ['Như tôi đã nói lần trước, buổi họp chuyển sang thứ Sáu.', 'sai: việc đã nói rồi dùng 말씀드린', 'sai: giữa câu dùng 바와 같이', 'Như đã nói, họp vẫn thứ Hai (trái với đề)'] }
    ]
  },
  g_neunga: {
    r: 'sejong', title: '-는가 하면', mean: 'có … thì cũng có …, lúc thì … lúc lại …',
    rows: [['찬성하는 사람이 있는가 하면 반대하는 사람도 있어요', 'chanseonghaneun sarami inneunga hamyeon bandaehaneun saramdo isseoyo', 'Có người tán thành thì cũng có người phản đối'], ['돈을 아끼는 사람이 있는가 하면 다 쓰는 사람도 있어요', 'doneul akkineun sarami inneunga hamyeon da sseuneun saramdo isseoyo', 'Có người tiết kiệm tiền thì cũng có người tiêu sạch'], ['어떤 날은 더운가 하면 어떤 날은 쌀쌀해요', 'eotteon nareun deounga hamyeon eotteon nareun ssalssalhaeyo', 'Có hôm thì nóng, có hôm lại se lạnh'], ['아이가 웃는가 하면 금방 울어요', 'aiga unneunga hamyeon geumbang ureoyo', 'Đứa bé vừa cười đã lại khóc ngay'], ['도시에는 사람이 몰리는가 하면 시골은 점점 비어 가요', 'dosieneun sarami mollineunga hamyeon sigoreun jeomjeom bieo gayo', 'Người đổ về thành phố, còn nông thôn thì dần trống vắng']],
    text: 'Đặt hai sự việc khác nhau hoặc trái nhau cạnh nhau, như "có … thì cũng có …", "lúc thì … lúc lại …". Gắn -는가 하면 vào gốc động từ và 있다/없다 (있는가 하면, 웃는가 하면); với tính từ dùng -(으)ㄴ가 하면 (더운가 하면, 많은가 하면). Vế sau hay có 도 hoặc 어떤 … 은/는. Trang trọng; khẩu ngữ hay nói -는 사람도 있고 -는 사람도 있다.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '이 정책에 대해 (  ) 걱정하는 사람도 있어요.', ch: ['기대하는 사람이 있는가 하면', '기대하는 사람이 있는 바와 같이', '기대하는 사람이 있는 마당에', '기대하는 사람이 있다 못해'], a: 0, vi: 'Có người mong đợi thì cũng có người lo lắng → 있는가 하면', pv: 'Về chính sách này, (  ) cũng có người lo lắng.', chv: ['có người mong đợi thì', 'như có người mong đợi', 'trong tình thế có người mong đợi', 'có người mong đợi mãi không chịu nổi'] },
      { ins: '“Có hôm thì đông khách, có hôm lại vắng tanh” nói thế nào?', ch: ['어떤 날은 손님이 많은가 하면 어떤 날은 텅 비어요.', '어떤 날은 손님이 많는가 하면 어떤 날은 텅 비어요.', '어떤 날은 손님이 많은가 하면 어떤 날도 손님이 많아요.', '어떤 날은 손님이 많은 바와 같이 어떤 날은 텅 비어요.'], a: 0, vi: 'Tính từ 많다 → 많은가 하면', chv: ['Có hôm thì đông khách, có hôm lại vắng tanh.', 'sai: tính từ dùng -(으)ㄴ가 하면', 'sai: hai vế phải khác nhau', 'sai: 바와 같이 là "như"'] }
    ]
  },
  g_uihae: {
    r: 'sejong', title: 'N에 의해(서)', mean: 'bởi, do (ai, cái gì gây ra); theo, căn cứ vào N',
    rows: [['근로 시간은 법에 의해 정해져 있어요', 'geullo siganeun beobe uihae jeonghaejyeo isseoyo', 'Thời gian làm việc được luật quy định'], ['모든 국민은 법률에 의해 보호를 받아요', 'modeun gungmineun beomnyure uihae bohoreul badayo', 'Mọi công dân được pháp luật bảo vệ'], ['사고는 운전자의 부주의에 의해 일어났어요', 'sagoneun unjeonjaui bujuuie uihae ireonasseoyo', 'Tai nạn xảy ra do sự bất cẩn của tài xế'], ['순서는 규칙에 의해서 결정됩니다', 'sunseoneun gyuchige uihaeseo gyeoljeongdoemnida', 'Thứ tự được quyết định theo quy tắc'], ['대표는 투표에 의해 뽑혀요', 'daepyoneun tupyoe uihae ppopyeoyo', 'Người đại diện được chọn bằng bỏ phiếu']],
    text: 'Chỉ người hoặc việc gây ra, làm ra kết quả, hoặc căn cứ để làm, như "bởi, do, theo". Gắn 에 의해(서) sau danh từ: 법에 의해, 투표에 의해. Hay đi với câu bị động (-아/어지다, -되다, -받다, -히-). Trước danh từ dùng N에 의한 (사람에 의한 사고). Trang trọng, hay gặp trong tin tức, văn bản luật.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '이 건물은 유명한 건축가(  ) 설계되었어요.', ch: ['에 의해', '에 한해', '인 바와 같이', '인 마당에'], a: 0, vi: 'Được thiết kế bởi kiến trúc sư → 에 의해', pv: 'Tòa nhà này được thiết kế (  ) một kiến trúc sư nổi tiếng.', chv: ['bởi', 'chỉ riêng', 'như là', 'trong tình thế là'] },
      { ins: '“Tiền phạt được quyết định theo luật” nói thế nào?', ch: ['벌금은 법에 의해 정해져요.', '벌금은 법을 의해 정해져요.', '벌금은 법에 한해 정해져요.', '벌금은 법에 의해 마음대로 정해져요.'], a: 0, vi: 'N에 의해 + bị động 정해지다', chv: ['Tiền phạt được quyết định theo luật.', 'sai: phải là 에 의해', 'sai: 에 한해 là "chỉ riêng"', 'Tiền phạt quyết định tùy ý theo luật (mâu thuẫn)'] }
    ]
  },
  g_hanhae: {
    r: 'sejong', title: 'N에 한해(서)', mean: 'chỉ riêng với N, chỉ áp dụng trong phạm vi N',
    rows: [['이 상담은 외국인 근로자에 한해 받을 수 있어요', 'i sangdameun oegugin geullojae hanhae badeul su isseoyo', 'Buổi tư vấn này chỉ dành cho người lao động nước ngoài'], ['세종 시민에 한해 무료로 이용할 수 있어요', 'sejong simine hanhae muryoro iyonghal su isseoyo', 'Chỉ người dân Sejong mới được dùng miễn phí'], ['예약한 사람에 한해 들어갈 수 있어요', 'yeyakan sarame hanhae deureogal su isseoyo', 'Chỉ người đã đặt trước mới vào được'], ['오늘에 한해서 반값이에요', 'oneure hanhaeseo bangapsieyo', 'Chỉ riêng hôm nay giảm nửa giá'], ['급한 경우에 한해 전화로 신청하세요', 'geupan gyeonge hanhae jeonhwaro sincheonghaseyo', 'Chỉ trường hợp gấp mới đăng ký qua điện thoại']],
    text: 'Đặt giới hạn: chỉ N mới được, chỉ trong phạm vi N, như "chỉ riêng, chỉ áp dụng cho". Gắn 에 한해(서) sau danh từ: 시민에 한해, 오늘에 한해서. Với mệnh đề dùng -는 경우에 한해. Hay gặp trong thông báo, quy định, khuyến mãi. Đừng nhầm với -는 한이 있더라도 (dù có phải … đi nữa).',
    drill: [
      { ins: 'Chọn từ đúng', ko: '이 할인은 학생증이 있는 사람(  ) 받을 수 있어요.', ch: ['에 한해', '에 의해', '인가 하면', '인 바와 같이'], a: 0, vi: 'Chỉ người có thẻ học sinh mới được giảm → 에 한해', pv: 'Ưu đãi này (  ) người có thẻ học sinh mới được nhận.', chv: ['chỉ riêng', 'bởi', 'có … thì', 'như là'] },
      { ins: '“Chỉ riêng tháng này, đăng ký được miễn phí” nói thế nào?', ch: ['이번 달에 한해 무료로 신청할 수 있어요.', '이번 달을 한해 무료로 신청할 수 있어요.', '이번 달에 의해 무료로 신청할 수 있어요.', '이번 달에 한해 신청할 수 없어요.'], a: 0, vi: 'N에 한해 = chỉ trong N', chv: ['Chỉ riêng tháng này, đăng ký được miễn phí.', 'sai: phải là 에 한해', 'sai: 에 의해 là "bởi"', 'Chỉ tháng này không đăng ký được (sai ý)'] }
    ]
  },
  g_madang: {
    r: 'sejong', title: '-는 마당에', mean: 'trong tình thế (đã) … thế này thì',
    rows: [['일도 바쁜 마당에 아이를 더 낳기는 쉽지 않아요', 'ildo bappeun madange aireul deo nakineun swipjji anayo', 'Công việc đã bận thế này thì sinh thêm con đâu có dễ'], ['월급도 안 오르는 마당에 집값은 계속 올라요', 'wolgeupdo an oreuneun madange jipkkapseun gyesok ollayo', 'Lương còn chẳng tăng, vậy mà giá nhà cứ tăng mãi'], ['이렇게 된 마당에 포기할 수는 없어요', 'ireoke doen madange pogihal suneun eopseoyo', 'Chuyện đã thế này rồi thì không thể bỏ cuộc được'], ['다들 바쁜 마당에 혼자 쉴 수는 없지요', 'dadeul bappeun madange honja swil suneun eopjjiyo', 'Mọi người đều đang bận thế thì mình không thể nghỉ một mình được'], ['떠나는 마당에 무슨 말을 더 하겠어요', 'tteonaneun madange museun mareul deo hagesseoyo', 'Sắp đi rồi thì còn nói thêm gì nữa']],
    text: 'Nói tình thế hiện tại (thường khó khăn hoặc đã rồi), từ đó vế sau là điều khó làm, không thể làm, như "trong tình thế … thì". Gắn -는 마당에 vào động từ (오르는 마당에), -(으)ㄴ 마당에 vào tính từ hoặc việc đã xảy ra (바쁜 마당에, 이렇게 된 마당에). Vế sau hay là câu phủ định hoặc câu hỏi tu từ (못 해요, -(으)ㄹ 수 없어요, 무슨 … -겠어요). Mang sắc thái than thở.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '전기 요금도 (  ) 에어컨을 하루 종일 켤 수는 없어요.', ch: ['부담스러운 마당에', '부담스러운 바와 같이', '부담스러운가 하면', '부담스러울 따름에'], a: 0, vi: 'Tiền điện đã là gánh nặng thì không thể bật điều hòa cả ngày → 부담스러운 마당에', pv: 'Tiền điện (  ) thì không thể bật điều hòa cả ngày được.', chv: ['đã là gánh nặng thế này', 'như là gánh nặng', 'có lúc là gánh nặng thì', '(sai ngữ pháp)'] },
      { ins: '“Đến nước này rồi thì thử đến cùng thôi” nói thế nào?', ch: ['여기까지 온 마당에 끝까지 해 봐요.', '여기까지 오는 마당에 끝까지 해 봐요.', '여기까지 온 마당에 지금 그만둬요.', '여기까지 온 바와 같이 끝까지 해 봐요.'], a: 0, vi: 'Việc đã rồi → 온 마당에', chv: ['Đến nước này rồi thì thử đến cùng thôi.', 'sai: việc đã rồi dùng 온 마당에', 'Đến nước này rồi thì bỏ đi (trái ý đề)', 'sai: 바와 같이 là "như"'] }
    ]
  },
  g_damothae: {
    r: 'sejong', title: '-다 못해', mean: '… mãi không chịu nổi nên; … đến mức (thành ra)',
    rows: [['우는 아이를 보다 못해 엄마가 도와주러 왔어요', 'uneun aireul boda motae eommaga dowajureo wasseoyo', 'Thấy đứa bé khóc mãi không đành lòng, mẹ đã đến giúp'], ['기다리다 못해 먼저 집에 갔어요', 'gidarida motae meonjeo jibe gasseoyo', 'Đợi mãi không nổi nên tôi về nhà trước'], ['참다 못해 결국 화를 냈어요', 'chamda motae gyeolguk hwareul naesseoyo', 'Nhịn mãi không nổi, cuối cùng tôi đã nổi giận'], ['하늘이 맑다 못해 눈이 부셔요', 'haneuri makda motae nuni busyeoyo', 'Trời trong đến mức chói mắt'], ['너무 슬프다 못해 웃음이 나왔어요', 'neomu seulpeuda motae useumi nawasseoyo', 'Buồn quá đến mức bật cười']],
    text: 'Gắn vào động từ: làm, chịu đựng một việc mãi rồi không chịu nổi nữa nên làm vế sau (보다 못해, 기다리다 못해, 참다 못해). Gắn vào tính từ: mức độ cao quá đến mức thành trạng thái khác (맑다 못해 눈이 부시다). Chỉ gắn -다 못해 vào gốc từ, không chia thì ở vế trước (không nói 봤다 못해). Vế sau thường ở quá khứ.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '동생이 숙제를 못 해서 쩔쩔매길래 (  ) 제가 가르쳐 줬어요.', ch: ['보다 못해', '본 마당에', '보는 바와 같이', '보는가 하면'], a: 0, vi: 'Nhìn mãi không đành → 보다 못해', pv: 'Em tôi không làm được bài tập, cứ luống cuống, tôi (  ) nên đã dạy cho nó.', chv: ['nhìn mãi không đành lòng', 'trong tình thế đã nhìn', 'như đang thấy', 'có lúc nhìn thì'] },
      { ins: '“Chờ xe buýt mãi không nổi, tôi đi taxi” nói thế nào?', ch: ['버스를 기다리다 못해 택시를 탔어요.', '버스를 기다렸다 못해 택시를 탔어요.', '버스를 기다리다 못해 계속 버스를 기다렸어요.', '버스를 기다리는 바와 같이 택시를 탔어요.'], a: 0, vi: 'Gốc động từ + 다 못해, vế trước không chia quá khứ', chv: ['Chờ xe buýt mãi không nổi, tôi đi taxi.', 'sai: không dùng 기다렸다', 'Chờ mãi không nổi nên vẫn chờ tiếp (vô lý)', 'sai: 바와 같이 là "như"'] }
    ]
  },
  g_ttareum: {
    r: 'sejong', title: '-(으)ㄹ 따름이다', mean: 'chỉ … mà thôi; chỉ biết …',
    rows: [['저는 제 일을 했을 따름이에요', 'jeoneun je ireul haesseul ttareumieyo', 'Tôi chỉ làm việc của mình mà thôi'], ['도와주셔서 감사할 따름입니다', 'dowajusyeoseo gamsahal ttareumimnida', 'Tôi chỉ biết cảm ơn vì đã giúp đỡ'], ['규칙을 따랐을 따름이에요', 'gyuchigeul ttarasseul ttareumieyo', 'Tôi chỉ làm theo quy tắc thôi'], ['그저 놀라울 따름이에요', 'geujeo nollaul ttareumieyo', 'Chỉ có thể nói là đáng kinh ngạc'], ['기준을 정리할 따름이에요', 'gijuneul jeongnihal ttareumieyo', 'Tôi chỉ sắp xếp lại tiêu chuẩn thôi']],
    text: 'Nói "chỉ … mà thôi, không có gì khác", dùng khi khiêm tốn (했을 따름이에요) hoặc khi cảm xúc đầy đến mức chỉ biết làm một việc (감사할 따름이에요, 놀라울 따름이에요). Gắn -(으)ㄹ 따름이다 vào gốc từ: 하다 → 할 따름이다, việc đã làm → 했을 따름이다. Nghĩa giống -(으)ㄹ 뿐이다 nhưng trang trọng hơn; hay gặp trong phát biểu, phỏng vấn.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '큰 상을 받게 되어 그저 (  ).', ch: ['감사할 따름입니다', '감사하는가 합니다', '감사한 바와 같습니다', '감사하다 못합니다'], a: 0, vi: 'Chỉ biết cảm ơn → 감사할 따름입니다', pv: 'Được nhận giải lớn, tôi (  ).', chv: ['chỉ biết cảm ơn', '(sai ngữ pháp)', '(sai nghĩa: "giống như đã cảm ơn")', '(sai ngữ pháp)'] },
      { ins: '“Tôi chỉ nói sự thật thôi” nói thế nào?', ch: ['저는 사실을 말했을 따름이에요.', '저는 사실을 말했을 따름이 있어요.', '저는 사실을 말했을 따름이 아니에요.', '저는 거짓말을 했을 따름이에요.'], a: 0, vi: '-았/었을 따름이다 = chỉ (đã) … thôi', chv: ['Tôi chỉ nói sự thật thôi.', 'sai: phải là 따름이에요', 'sai: 따름이다 không phủ định như vậy', 'Tôi chỉ nói dối thôi (trái ý đề)'] }
    ]
  },
  g_geujieop: {
    r: 'sejong', title: '-기 그지없다', mean: 'vô cùng, khôn xiết',
    rows: [['스물여덟 자로 모든 소리를 적다니 놀랍기 그지없어요', 'seumullyeodeol jaro modeun sorireul jeokdani nollapkki geujieopseoyo', 'Ghi được mọi âm thanh chỉ với 28 chữ, thật vô cùng kinh ngạc'], ['다시 만나서 반갑기 그지없습니다', 'dasi mannaseo bangapkki geujieopseumnida', 'Được gặp lại, tôi vui mừng khôn xiết'], ['도와주신 분들께 고맙기 그지없어요', 'dowajusin bundeulkke gomapkki geujieopseoyo', 'Tôi vô cùng biết ơn những người đã giúp đỡ'], ['혼자 남은 밤은 쓸쓸하기 그지없었어요', 'honja nameun bameun sseulsseulhagi geujieopseosseoyo', 'Đêm còn lại một mình buồn hiu quạnh vô cùng'], ['가을 경치가 아름답기 그지없네요', 'gaeul gyeongchiga areumdapkki geujieomneyo', 'Phong cảnh mùa thu đẹp vô ngần']],
    text: 'Nói cảm xúc hay trạng thái lớn đến mức không có giới hạn, như "vô cùng, khôn xiết". Gắn -기 그지없다 vào gốc tính từ (반갑다 → 반갑기 그지없다, 놀랍다 → 놀랍기 그지없다). 그지없다 nghĩa gốc là "không có điểm cuối". Rất trang trọng, hay dùng trong văn viết, phát biểu, thư cảm ơn; khẩu ngữ thường nói 정말, 너무.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '오랜만에 고향 친구를 만나서 (  ).', ch: ['반갑기 그지없었어요', '반가운 바와 같았어요', '반가운 마당이었어요', '반갑다 못했어요'], a: 0, vi: 'Vui mừng khôn xiết → 반갑기 그지없었어요', pv: 'Lâu lắm mới gặp bạn cùng quê nên tôi (  ).', chv: ['vui mừng khôn xiết', '(sai ngữ pháp)', '(sai ngữ pháp)', '(sai ngữ pháp)'] },
      { ins: '“Bức tranh này đẹp vô cùng” nói thế nào?', ch: ['이 그림은 아름답기 그지없어요.', '이 그림은 아름답게 그지없어요.', '이 그림은 아름답기 그지있어요.', '이 그림은 아름다울 그지없어요.'], a: 0, vi: '-기 그지없다 sau gốc tính từ', chv: ['Bức tranh này đẹp vô cùng.', 'sai: phải là -기', 'sai: phải là 그지없다', 'sai: phải là 아름답기'] }
    ]
  }
});

TESTS.sejong = [
  { sec: 'nghe', audio: '이번 정책에 대해 시민들 반응은 어때요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['찬성하는 사람이 있는가 하면 반대하는 사람도 많아요.', '정책은 종이에 써요.', '저는 시민이에요.', '반응이 빨라요.'], a: 0, vi: 'Hỏi phản ứng của người dân → -는가 하면.', pv: 'Phản ứng của người dân về chính sách lần này thế nào?', chv: ['Có người tán thành thì cũng có nhiều người phản đối.', 'Chính sách viết trên giấy.', 'Tôi là người dân.', 'Phản ứng nhanh.'] },
  { sec: 'nghe', audio: '이 할인은 누구나 받을 수 있어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['아니요, 세종 시민에 한해 받을 수 있어요.', '할인은 좋아요.', '저는 누구예요.', '가게가 문을 닫았어요.'], a: 0, vi: 'Hỏi có phải ai cũng được giảm giá → N에 한해.', pv: 'Ưu đãi này ai cũng được nhận à?', chv: ['Không, chỉ người dân Sejong mới được nhận.', 'Giảm giá thì tốt.', 'Tôi là ai.', 'Cửa hàng đóng cửa rồi.'] },
  { sec: 'nghe', audio: '요즘 많이 피곤해 보여요. 운동은 하고 있어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['일이 이렇게 바쁜 마당에 운동할 시간이 어디 있어요.', '운동화가 예뻐요.', '저는 피곤을 좋아해요.', '헬스장은 2층이에요.'], a: 0, vi: 'Hỏi có tập thể dục không → -는 마당에.', pv: 'Dạo này trông bạn mệt lắm. Bạn có tập thể dục không?', chv: ['Công việc bận thế này thì lấy đâu ra thời gian tập.', 'Giày thể thao đẹp.', 'Tôi thích mệt.', 'Phòng tập ở tầng 2.'] },
  { sec: 'nghe', audio: '상을 받으셨는데 소감 한마디 해 주세요.', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['저는 맡은 일을 열심히 했을 따름입니다. 감사합니다.', '상은 무거워요.', '저는 한마디만 알아요.', '내일 받을 거예요.'], a: 0, vi: 'Được mời phát biểu khi nhận giải → -(으)ㄹ 따름이다 (khiêm tốn).', pv: 'Ông/bà vừa nhận giải, xin nói đôi lời cảm nghĩ.', chv: ['Tôi chỉ chăm chỉ làm việc được giao mà thôi. Xin cảm ơn.', 'Giải thưởng nặng.', 'Tôi chỉ biết một từ.', 'Ngày mai tôi sẽ nhận.'] },
  { sec: 'nghe', audio: '시청에서 알려 드립니다. 다음 달 1일부터 공공 자전거를 처음 30분 동안 무료로 이용할 수 있습니다. 30분이 넘으면 10분마다 200원이 추가됩니다. 이 혜택은 우리 시에 주소가 있는 시민에 한해 제공되며, 앱에서 신분 확인을 먼저 해야 합니다.', ins: 'Thông báo nói gì?', ch: ['Người có địa chỉ trong thành phố được đi xe đạp công cộng miễn phí 30 phút đầu', 'Ai cũng được đi miễn phí cả ngày', 'Quá 30 phút thì bị phạt 10.000 won', 'Không cần xác minh danh tính'], a: 0, vi: '처음 30분 동안 무료 = miễn phí 30 phút đầu; 주소가 있는 시민에 한해 = chỉ người dân có địa chỉ trong thành phố; 신분 확인 = xác minh danh tính', pv: 'Tòa thị chính xin thông báo. Từ ngày 1 tháng sau, có thể dùng xe đạp công cộng miễn phí trong 30 phút đầu. Quá 30 phút thì cứ mỗi 10 phút tính thêm 200 won. Ưu đãi này chỉ dành cho người dân có địa chỉ trong thành phố, và phải xác minh danh tính trên ứng dụng trước.' },
  { sec: 'nghe', audio: '저는 베트남에서 와서 세종에서 결혼 이민자로 살고 있어요. 처음에는 맞춤법이 너무 어려워서 아이 알림장을 읽다 못해 울기도 했어요. 그런데 주민센터 한국어 교실에서 공부한 이래로 지금은 학부모 모임에서 통역도 해요.', ins: 'Câu nào đúng với người nói?', ch: ['Bây giờ chị ấy còn làm phiên dịch ở buổi họp phụ huynh', 'Chị ấy đến từ Trung Quốc', 'Chị ấy chưa bao giờ học tiếng Hàn', 'Đọc sổ liên lạc của con lúc nào cũng dễ'], a: 0, vi: '지금은 학부모 모임에서 통역도 해요 = giờ còn làm phiên dịch ở buổi họp phụ huynh; 알림장 = sổ liên lạc của trường', pv: 'Tôi từ Việt Nam sang, sống ở Sejong theo diện kết hôn. Lúc đầu chính tả khó quá, đọc sổ liên lạc của con mãi không hiểu nổi, có lúc tôi đã khóc. Nhưng kể từ khi học ở lớp tiếng Hàn của trung tâm cư dân, giờ tôi còn làm phiên dịch ở buổi họp phụ huynh.' },
  { sec: 'đọc', ko: '[도서관 이용 안내]\n· 이용 시간: 오전 9시 ~ 오후 6시 (매월 둘째·넷째 월요일 휴관)\n· 회원증이 있는 사람에 한해 책을 빌릴 수 있습니다.\n· 한 사람이 5권까지, 2주 동안 빌릴 수 있습니다.\n· 열람실에서는 음식을 먹을 수 없습니다.', ins: 'Câu nào đúng?', ch: ['Chỉ người có thẻ thành viên mới được mượn sách', 'Thư viện nghỉ tất cả các thứ Hai', 'Mỗi người mượn được 10 quyển', 'Được ăn uống trong phòng đọc'], a: 0, vi: '회원증이 있는 사람에 한해 = chỉ người có thẻ thành viên; 둘째·넷째 월요일 휴관 = nghỉ thứ Hai tuần thứ hai và thứ tư', pv: '[Hướng dẫn sử dụng thư viện] Giờ mở cửa: 9 giờ sáng – 6 giờ chiều (nghỉ thứ Hai tuần thứ hai và thứ tư hằng tháng). Chỉ người có thẻ thành viên mới được mượn sách. Mỗi người mượn tối đa 5 quyển trong 2 tuần. Không được ăn trong phòng đọc.' },
  { sec: 'đọc', ko: '가: 이 서류는 아무나 신청할 수 있어요?\n나: 아니요, 외국인 등록증이 있는 사람(    ) 신청할 수 있어요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['에 한해', '에 의해', '인가 하면', '인 바와 같이'], a: 0, vi: 'Chỉ người có thẻ đăng ký người nước ngoài → 에 한해.', pv: 'A: Giấy tờ này ai cũng đăng ký được à?  B: Không, (  ) người có thẻ đăng ký người nước ngoài mới đăng ký được.', chv: ['chỉ riêng', 'bởi', 'có … thì', 'như là'] },
  { sec: 'đọc', ko: '가: 오늘 회의에서 뭐라고 발표했어요?\n나: 자료에 (    ) 올해 예산의 절반을 교육에 쓰기로 했다고 했어요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['나와 있는 바와 같이', '나와 있는 마당에', '나와 있다 못해', '나와 있는가 하면'], a: 0, vi: 'Như trong tài liệu có ghi → 나와 있는 바와 같이.', pv: 'A: Cuộc họp hôm nay đã công bố gì?  B: (  ) trong tài liệu, họ nói sẽ dùng một nửa ngân sách năm nay cho giáo dục.', chv: ['như có ghi', 'trong tình thế có ghi', 'có ghi mãi không chịu nổi', 'có ghi thì'] },
  { sec: 'đọc', ko: '세종시는 서울에 집중된 행정 기능을 나누어 나라의 균형 발전을 이루기 위해 만들어진 도시이다. 2012년에 출범한 이래로 여러 정부 부처와 공공 기관이 옮겨 왔고, 인구도 빠르게 늘었다. 젊은 부부가 많아 출산율이 전국에서 가장 높은 편이다. 하지만 아직 비어 있는 상가가 많고, 서울로 출퇴근하는 사람도 적지 않다는 문제가 있다.', ins: 'Câu nào đúng với đoạn văn?', ch: ['Sejong được lập ra để đất nước phát triển cân bằng hơn', 'Sejong ra đời trước năm 2000', 'Sejong có tỷ lệ sinh thấp nhất cả nước', 'Mọi cửa hàng ở Sejong đều đông khách'], a: 0, vi: '나라의 균형 발전을 이루기 위해 만들어진 도시 = thành phố được lập ra để đất nước phát triển cân bằng; 출범하다 = ra đời, đi vào hoạt động', pv: 'Thành phố Sejong được lập ra để chia sẻ các chức năng hành chính đang dồn vào Seoul, giúp đất nước phát triển cân bằng. Kể từ khi ra đời năm 2012, nhiều bộ ngành và cơ quan công đã chuyển về, dân số cũng tăng nhanh. Vì có nhiều cặp vợ chồng trẻ nên tỷ lệ sinh thuộc loại cao nhất cả nước. Tuy vậy, vẫn còn những vấn đề như nhiều cửa hàng bỏ trống và không ít người đi làm ở Seoul.' }
];

Object.assign(NPCS, {
  officerhan: { name: 'Chị Seoyeon', ko: '행정 공무원 한서연', topic: 'policy' },
  lawyernam: { name: 'Anh Minjae', ko: '마을 변호사 남민재', topic: 'law' },
  momyoon: { name: 'Chị Jiyoung', ko: '육아 휴직 중인 엄마 윤지영', topic: 'population' },
  linguistkang: { name: 'Cô Hyejin', ko: '국어 연구원 강혜진', topic: 'hangeul' },
  bikejeon: { name: 'Ông Taesik', ko: '공공 자전거 정비사 전태식', topic: 'test' }
});

Object.assign(QUEST, {
  policy: { text: 'Gặp chị Seoyeon trước khu chính phủ Sejong', npc: 'officerhan' },
  law: { text: 'Hỏi luật sư Minjae ở văn phòng tư vấn pháp luật miễn phí', npc: 'lawyernam' },
  population: { text: 'Trò chuyện với chị Jiyoung ở sân chơi trong công viên', npc: 'momyoon' },
  hangeul: { text: 'Nghe cô Hyejin kể chuyện chữ Hangeul trước thư viện', npc: 'linguistkang' },
  test_sejong: { text: 'Làm bài thi thử với ông Taesik ở trạm xe đạp công cộng', npc: 'bikejeon' },
  done_sejong: { text: 'Bạn đã học xong Vùng 29. Đi tàu KTX ở cổng phía đông tới Vùng 30 (thành phố nghệ thuật Gwangju)', npc: null }
});

TEST_INTRO.sejong = [
  { s: 'npc', ko: '어서 와요. 나는 공공 자전거를 고치는 정비사 전태식이에요. 공무원으로 일하다가 은퇴하고 지금은 이 일을 해요.', rom: 'eoseo wayo. naneun gonggong jajeongeoreul gochineun jeongbisa jeontaesigieyo. gongmuwoneuro ilhadaga euntoehago jigeumeun i ireul haeyo.', vi: 'Vào đi cháu. Ông là Jeon Taesik, thợ sửa xe đạp công cộng. Ông làm công chức rồi nghỉ hưu, giờ thì làm việc này.' },
  { s: 'npc', ko: '시험을 다 맞히면 내가 제일 잘 달리는 자전거를 골라 줄게요. 이응다리까지 한번 달려 봐요. 자, 시작할까요?', rom: 'siheomeul da matimyeon naega jeil jal dallineun jajeongeoreul golla julgeyo. ieungdarikkaji hanbeon dallyeo bwayo. ja, sijakalkkayo?', vi: 'Làm đúng hết bài thi, ông sẽ chọn cho cháu chiếc xe chạy tốt nhất. Cháu thử đạp tới cầu Ieung một vòng nhé. Nào, bắt đầu nhé? 6 câu nghe, 4 câu đọc, giống đề TOPIK II.' }
];
