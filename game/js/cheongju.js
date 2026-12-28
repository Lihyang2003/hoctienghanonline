// Hàn Du Ký — Vùng 31: Cheongju, quê hương sách in Jikji, đầu đông (TOPIK 5, vùng 4). Y tế và bảo hiểm, tâm lý con người, công nghệ sinh học, ghi chép và nghề in
REGIONS.cheongju = { n: 31, lv: 5, name: 'Cheongju quê hương sách in Jikji đầu đông', ko: '초겨울 직지의 고장 청주', short: 'Cheongju', topics: ['medsystem', 'psychology', 'biotech', 'printing'], test: 'sweeperguk', explore: 'cheongjucity', spawn: [130, 640] };
REGION_ORDER.push('cheongju');
Object.assign(TOPIC_NAME, { medsystem: 'Y tế và bảo hiểm', psychology: 'Tâm lý con người', biotech: 'Công nghệ sinh học', printing: 'Ghi chép và nghề in', cheongjucity: 'Khám phá Cheongju' });
Object.assign(TOPIC_KO, { medsystem: '의료 제도', psychology: '인간의 심리', biotech: '생명 공학', printing: '기록 문화와 인쇄', cheongjucity: '청주 직지와 수암골' });

Object.assign(W, {
  // ── Y tế và bảo hiểm ──
  uiryojedo: { ko: '의료 제도', rom: 'uiryo jedo', vi: 'Chế độ y tế, hệ thống y tế (cách một nước tổ chức việc khám chữa bệnh)', t: 'medsystem', ic: 'i:cjmedsys' },
  jillyobi: { ko: '진료비', rom: 'jillyobi', vi: 'Tiền khám chữa bệnh, viện phí', t: 'medsystem', ic: 'i:cjfee' },
  uiryojin: { ko: '의료진', rom: 'uiryojin', vi: 'Đội ngũ y tế (bác sĩ, điều dưỡng cùng chăm sóc người bệnh)', t: 'medsystem', ic: 'i:cjmedteam' },
  wongyeokjillyo: { ko: '원격 진료', rom: 'wongyeok jillyo', vi: 'Khám bệnh từ xa (bác sĩ khám qua màn hình, qua mạng)', t: 'medsystem', ic: 'i:cjremote' },
  uiyakpum: { ko: '의약품', rom: 'uiyakpum', vi: 'Dược phẩm, thuốc men', t: 'medsystem', ic: 'i:cjmedicine' },
  sagakjidae: { ko: '의료 사각지대', rom: 'uiryo sagakjjidae', vi: '"Điểm mù y tế": nơi, nhóm người khó được chăm sóc y tế (vùng núi xa, người già sống một mình…)', t: 'medsystem', ic: 'i:cjblindspot' },
  boheomnyo: { ko: '보험료', rom: 'boheomnyo', vi: 'Phí bảo hiểm (tiền đóng đều đặn hằng tháng)', t: 'medsystem', ic: 'i:cjpremium' },
  boninbudam: { ko: '본인 부담금', rom: 'bonin budamgeum', vi: 'Phần tiền người bệnh tự trả (sau khi bảo hiểm đã chi trả phần còn lại)', t: 'medsystem', ic: 'i:cjcopay' },
  gyeokcha: { ko: '의료 격차', rom: 'uiryo gyeokcha', vi: 'Chênh lệch về y tế (giữa thành phố và nông thôn, người giàu và người nghèo)', t: 'medsystem', ic: 'i:cjgap' },
  s_uiryo: { ko: '한국은 모든 국민이 건강 보험에 가입하는 의료 제도를 가지고 있어요.', rom: 'hangugeun modeun gungmini geongang boheome gaipaneun uiryo jedoreul gajigo isseoyo.', vi: 'Hàn Quốc có chế độ y tế mà mọi người dân đều tham gia bảo hiểm y tế.', t: 'medsystem' },
  s_manjeong: { ko: '구급차가 빨리 왔기에 망정이지 조금만 늦었으면 큰일 날 뻔했어요.', rom: 'gugeupchaga ppalli watkkie mangjeongiji jogeumman neujeosseumyeon keunil lal ppeonhaesseoyo.', vi: 'May mà xe cấp cứu đến nhanh, chứ chậm một chút thôi là suýt có chuyện lớn rồi.', t: 'medsystem' },
  s_manjeong2: { ko: '보험이 있었기에 망정이지 진료비가 정말 많이 나올 뻔했어요.', rom: 'boheomi isseotkkie mangjeongiji jillyobiga jeongmal mani naol ppeonhaesseoyo.', vi: 'May mà có bảo hiểm, chứ không thì tiền viện phí suýt nữa là rất nhiều.', t: 'medsystem' },
  s_nimankeum: { ko: '응급실은 생명을 다루는 곳이니만큼 늘 긴장을 늦추면 안 돼요.', rom: 'eunggeupsireun saengmyeongeul daruneun gosinimankeum neul ginjangeul neutchumyeon an dwaeyo.', vi: 'Phòng cấp cứu là nơi liên quan đến tính mạng, nên lúc nào cũng không được lơ là.', t: 'medsystem' },
  s_nimankeum2: { ko: '처음 시작하는 일이니만큼 더 꼼꼼하게 준비해야 해요.', rom: 'cheoeum sijakaneun irinimankeum deo kkomkkomhage junbihaeya haeyo.', vi: 'Vì là việc lần đầu bắt đầu nên càng phải chuẩn bị kỹ lưỡng.', t: 'medsystem' },
  s_bonin: { ko: '보험료를 꾸준히 내면 병원에 갈 때 본인 부담금만 내면 돼요.', rom: 'boheomnyoreul kkujunhi naemyeon byeongwone gal ttae bonin budamgeumman naemyeon dwaeyo.', vi: 'Nếu đóng phí bảo hiểm đều đặn thì khi đi viện chỉ cần trả phần tiền tự chi trả.', t: 'medsystem' },
  s_gyeokcha: { ko: '시골에는 큰 병원이 적어서 도시와의 의료 격차가 커요.', rom: 'sigoreneun keun byeongwoni jeogeoseo dosiwaui uiryo gyeokchaga keoyo.', vi: 'Ở nông thôn ít bệnh viện lớn nên chênh lệch y tế với thành phố rất lớn.', t: 'medsystem' },

  // ── Tâm lý con người ──
  simnihak: { ko: '심리학', rom: 'simnihak', vi: 'Tâm lý học', t: 'psychology', ic: 'i:cjpsych' },
  muuisik: { ko: '무의식', rom: 'muuisik', vi: 'Vô thức (phần tâm trí mà chính mình không nhận ra)', t: 'psychology', ic: 'i:cjunconscious' },
  jajongam: { ko: '자존감', rom: 'jajongam', vi: 'Lòng tự trọng, cảm giác mình có giá trị', t: 'psychology', ic: 'i:cjselfesteem' },
  yeoldeunggam: { ko: '열등감', rom: 'yeoldeunggam', vi: 'Mặc cảm tự ti (cảm thấy mình thua kém người khác)', t: 'psychology', ic: 'i:cjinferior' },
  pyeongyeon: { ko: '편견', rom: 'pyeongyeon', vi: 'Định kiến (nghĩ sai lệch về ai đó trước khi hiểu rõ)', t: 'psychology', ic: 'i:cjbias' },
  chakgak: { ko: '착각', rom: 'chakgak', vi: 'Sự nhầm tưởng (착각하다 = nhầm tưởng, tưởng nhầm)', t: 'psychology', ic: 'i:cjillusion' },
  donggibuyeo: { ko: '동기 부여', rom: 'donggi buyeo', vi: 'Tạo động lực (khiến người ta muốn làm việc gì đó)', t: 'psychology', ic: 'i:cjmotivate' },
  naehyangjeok: { ko: '내향적', rom: 'naehyangjeok', vi: 'Hướng nội (thích yên tĩnh, ở một mình để lấy lại năng lượng)', t: 'psychology', ic: 'i:cjintrovert' },
  hoeboktallyeok: { ko: '회복 탄력성', rom: 'hoebok tallyeoksseong', vi: 'Khả năng phục hồi (sức đứng dậy sau khó khăn, thất bại)', t: 'psychology', ic: 'i:cjresilience' },
  s_simni: { ko: '심리학에서는 우리가 하는 행동의 많은 부분이 무의식에서 나온다고 해요.', rom: 'simnihageseoneun uriga haneun haengdongui maneun bubuni muuisigeseo naondago haeyo.', vi: 'Tâm lý học cho rằng phần lớn hành động của chúng ta xuất phát từ vô thức.', t: 'psychology' },
  s_indeul: { ko: '남과 비교한들 무슨 소용이 있겠어요? 자존감은 나를 인정하는 데서 시작돼요.', rom: 'namgwa bigyohandeul museun soyongi itkkesseoyo? jajongameun nareul injeonghaneun deseo sijakdwaeyo.', vi: 'Có so sánh với người khác thì được ích gì? Lòng tự trọng bắt đầu từ việc công nhận chính mình.', t: 'psychology' },
  s_indeul2: { ko: '지금 자기를 탓한들 바뀌는 건 없으니 다음 시험을 준비하자고 말해 주세요.', rom: 'jigeum jagireul tatandeul bakkwineun geon eopseuni daeum siheomeul junbihajago malhae juseyo.', vi: 'Hãy nói với bạn ấy rằng bây giờ có tự trách mình thì cũng chẳng thay đổi được gì, nên cùng chuẩn bị cho kỳ thi sau.', t: 'psychology' },
  s_noramyeon: { ko: '편견 없이 사람들을 만나노라면 내가 얼마나 착각하고 있었는지 알게 돼요.', rom: 'pyeongyeon eopsi saramdeureul mannanoramyeon naega eolmana chakgakago isseonneunji alge dwaeyo.', vi: 'Cứ gặp gỡ mọi người mà không mang định kiến thì sẽ nhận ra mình đã nhầm tưởng nhiều thế nào.', t: 'psychology' },
  s_noramyeon2: { ko: '꾸준히 이야기를 나누노라면 마음이 조금씩 편해질 거예요.', rom: 'kkujunhi iyagireul nanunoramyeon maeumi jogeumssik pyeonhaejil geoyeyo.', vi: 'Cứ đều đặn trò chuyện thì lòng sẽ dần dần nhẹ nhõm hơn.', t: 'psychology' },
  s_naehyang: { ko: '내향적인 사람에게는 큰 칭찬보다 조용한 응원이 더 좋은 동기 부여가 될 때도 있어요.', rom: 'naehyangjeogin saramegeneun keun chingchanboda joyonghan eungwoni deo joeun donggi buyeoga doel ttaedo isseoyo.', vi: 'Với người hướng nội, đôi khi một lời cổ vũ lặng lẽ lại tạo động lực tốt hơn lời khen lớn.', t: 'psychology' },
  s_hoebok: { ko: '회복 탄력성이 높은 사람은 실패해도 다시 일어서는 힘이 강해요.', rom: 'hoebok tallyeoksseongi nopeun sarameun silpaehaedo dasi ireoseoneun himi ganghaeyo.', vi: 'Người có khả năng phục hồi cao thì dù thất bại vẫn có sức mạnh lớn để đứng dậy.', t: 'psychology' },

  // ── Công nghệ sinh học ──
  saengmyeonggonghak: { ko: '생명 공학', rom: 'saengmyeong gonghak', vi: 'Công nghệ sinh học', t: 'biotech', ic: 'i:cjbiotech' },
  yujeonja: { ko: '유전자', rom: 'yujeonja', vi: 'Gen (đơn vị di truyền cha mẹ truyền cho con)', t: 'biotech', ic: 'i:cjgene' },
  sepo: { ko: '세포', rom: 'sepo', vi: 'Tế bào', t: 'biotech', ic: 'i:cjcell' },
  julgisepo: { ko: '줄기세포', rom: 'julgisepo', vi: 'Tế bào gốc (có thể phát triển thành nhiều loại tế bào khác)', t: 'biotech', ic: 'i:cjstemcell' },
  imsangsiheom: { ko: '임상 시험', rom: 'imsang siheom', vi: 'Thử nghiệm lâm sàng (thử thuốc, cách chữa mới trên người)', t: 'biotech', ic: 'i:cjtrial' },
  sinyak: { ko: '신약', rom: 'sinyak', vi: 'Thuốc mới (vừa được nghiên cứu, phát triển)', t: 'biotech', ic: 'i:cjnewdrug' },
  bokje: { ko: '복제', rom: 'bokje', vi: 'Sự nhân bản, sao chép (복제하다 = nhân bản)', t: 'biotech', ic: 'i:cjclone' },
  saengmyeongyulli: { ko: '생명 윤리', rom: 'saengmyeong yulli', vi: 'Đạo đức sinh học (những điều đúng sai khi can thiệp vào sự sống)', t: 'biotech', ic: 'i:cjbioethics' },
  nanchibyeong: { ko: '난치병', rom: 'nanchippyeong', vi: 'Bệnh nan y, bệnh rất khó chữa', t: 'biotech', ic: 'i:cjincurable' },
  s_saengmyeong: { ko: '생명 공학은 생물의 유전자를 연구해서 사람에게 도움이 되는 기술을 만드는 학문이에요.', rom: 'saengmyeong gonghageun saengmurui yujeonjareul yeonguhaeseo saramege doumi doeneun gisureul mandeuneun hangmunieyo.', vi: 'Công nghệ sinh học là ngành nghiên cứu gen của sinh vật để tạo ra kỹ thuật có ích cho con người.', t: 'biotech' },
  s_geolchyeo: { ko: '이 줄기세포 연구는 10년에 걸쳐 진행되었어요.', rom: 'i julgisepo yeonguneun simnyeone geolchyeo jinhaengdoeeosseoyo.', vi: 'Nghiên cứu tế bào gốc này đã được tiến hành suốt 10 năm.', t: 'biotech' },
  s_geolchyeo2: { ko: '아니요, 몇 달에 걸쳐 매일 관찰해야 해요.', rom: 'aniyo, myeot dare geolchyeo maeil gwanchalhaeya haeyo.', vi: 'Không, phải quan sát mỗi ngày suốt mấy tháng.', t: 'biotech' },
  s_geuchiji: { ko: '임상 시험은 신약이 효과가 있는지 확인하는 데 그치지 않고 안전한지도 꼼꼼히 살펴요.', rom: 'imsang siheomeun sinyagi hyogwaga inneunji hwaginhaneun de geuchiji anko anjeonhanjido kkomkkomhi salpyeoyo.', vi: 'Thử nghiệm lâm sàng không chỉ dừng ở việc xác nhận thuốc mới có hiệu quả hay không mà còn xem xét kỹ xem có an toàn không.', t: 'biotech' },
  s_geuchiji2: { ko: '신약을 개발하는 데 그치지 않고 환자들에게 잘 쓰이는지도 계속 살펴요.', rom: 'sinyageul gaebalhaneun de geuchiji anko hwanjadeurege jal sseuineunjido gyesok salpyeoyo.', vi: 'Không dừng lại ở việc phát triển thuốc mới mà còn tiếp tục theo dõi xem thuốc có được dùng tốt cho bệnh nhân không.', t: 'biotech' },
  s_bokje: { ko: '동물을 복제하는 기술은 놀랍지만 생명 윤리 문제도 함께 생각해야 해요.', rom: 'dongmureul bokjehaneun gisureun nollapjjiman saengmyeong yulli munjedo hamkke saenggakaeya haeyo.', vi: 'Kỹ thuật nhân bản động vật thật đáng kinh ngạc, nhưng cũng phải cùng suy nghĩ về vấn đề đạo đức sinh học.', t: 'biotech' },
  s_nanchi: { ko: '언젠가는 줄기세포로 난치병을 고칠 수 있을 거예요.', rom: 'eonjenganeun julgiseporo nanchippyeongeul gochil su isseul geoyeyo.', vi: 'Một ngày nào đó có lẽ sẽ chữa được bệnh nan y bằng tế bào gốc.', t: 'biotech' },

  // ── Ghi chép và nghề in ──
  geumsokhwalja: { ko: '금속 활자', rom: 'geumsok hwalja', vi: 'Chữ in kim loại (con chữ đúc bằng kim loại để sắp lại và in)', t: 'printing', ic: 'i:cjmetaltype' },
  inswaesul: { ko: '인쇄술', rom: 'inswaesul', vi: 'Kỹ thuật in, nghề in', t: 'printing', ic: 'i:cjprinting' },
  mokpan: { ko: '목판', rom: 'mokpan', vi: 'Bản khắc gỗ (tấm gỗ khắc chữ để in)', t: 'printing', ic: 'i:cjwoodblock' },
  seungnyeo: { ko: '승려', rom: 'seungnyeo', vi: 'Nhà sư, tăng lữ', t: 'printing', ic: 'i:cjmonk' },
  hwesondoeda: { ko: '훼손되다', rom: 'hwesondoeda', vi: 'Bị hư hại, bị hủy hoại (sách, di tích, danh dự…)', t: 'printing', ic: 'i:cjdamage' },
  sabon: { ko: '사본', rom: 'sabon', vi: 'Bản sao (chép hoặc in lại từ bản gốc)', t: 'printing', ic: 'i:cjcopy' },
  girokyusan: { ko: '기록 유산', rom: 'girok yusan', vi: 'Di sản tư liệu (sách vở, ghi chép có giá trị để lại cho đời sau)', t: 'printing', ic: 'i:cjrecord' },
  hyeonjon: { ko: '현존하다', rom: 'hyeonjonhada', vi: 'Hiện còn tồn tại (đến ngày nay)', t: 'printing', ic: 'i:cjexist' },
  banhwan: { ko: '반환', rom: 'banhwan', vi: 'Sự trả lại, hoàn trả (반환하다 = trả lại)', t: 'printing', ic: 'i:cjreturn' },
  s_geumsok: { ko: '직지는 1377년에 청주 흥덕사에서 금속 활자로 찍은 책이에요. 고려의 인쇄술이 얼마나 뛰어났는지 보여 줘요.', rom: 'jikjineun cheonsambaekchilsipchillyeone cheongju heungdeokssaeseo geumsok hwaljaro jjigeun chaegieyo. goryeoui inswaesuri eolmana ttwieonanneunji boyeo jwoyo.', vi: 'Jikji là cuốn sách được in bằng chữ kim loại năm 1377 ở chùa Heungdeok, Cheongju. Nó cho thấy kỹ thuật in thời Goryeo xuất sắc đến mức nào.', t: 'printing' },
  s_mureup: { ko: '옛날 승려들은 추운 겨울에도 추위를 무릅쓰고 목판에 한 글자 한 글자 새겼어요.', rom: 'yennal seungnyeodeureun chuun gyeoureedo chuwireul mureupsseugo mokpane han geuljja han geuljja saegyeosseoyo.', vi: 'Các nhà sư ngày xưa dù mùa đông giá rét vẫn bất chấp cái lạnh, khắc từng chữ một lên bản gỗ.', t: 'printing' },
  s_mureup2: { ko: '학생들이 눈길을 무릅쓰고 박물관에 왔어요.', rom: 'haksaengdeuri nunkkireul mureupsseugo bangmulgwane wasseoyo.', vi: 'Học sinh đã bất chấp đường tuyết mà đến bảo tàng.', t: 'printing' },
  s_malmiam: { ko: '오랜 전쟁으로 말미암아 많은 책과 기록이 훼손되었어요.', rom: 'oraen jeonjaengeuro malmiama maneun chaekkwa girogi hwesondoeeosseoyo.', vi: 'Do chiến tranh kéo dài nên nhiều sách và tư liệu đã bị hư hại.', t: 'printing' },
  s_malmiam2: { ko: '오랜 세월로 말미암아 상권이 사라진 것 같아요.', rom: 'oraen seworo malmiama sangkkwoni sarajin geot gatayo.', vi: 'Có lẽ do năm tháng dài lâu mà quyển thượng đã mất đi.', t: 'printing' },
  s_hyeonjon: { ko: '직지는 현존하는 세계에서 가장 오래된 금속 활자본으로, 2001년에 세계 기록 유산이 되었어요.', rom: 'jikjineun hyeonjonhaneun segyeeseo gajang oraedoen geumsok hwaljaboneuro, icheonillyeone segye girok yusani doeeosseoyo.', vi: 'Jikji là sách in chữ kim loại cổ nhất thế giới hiện còn tồn tại, năm 2001 đã trở thành Di sản tư liệu thế giới.', t: 'printing' },
  s_banhwan: { ko: '직지는 지금 프랑스 국립도서관에 있어서 많은 사람이 반환을 바라고 있어요.', rom: 'jikjineun jigeum peurangseu gungnipdoseogwane isseoseo maneun sarami banhwaneul barago isseoyo.', vi: 'Jikji hiện đang ở Thư viện Quốc gia Pháp nên nhiều người mong được trả lại.', t: 'printing' },

  // ── Khám phá Cheongju (biển hiệu, đồ vật) ──
  cj_osong: { ko: '오송생명과학단지', rom: 'osong saengmyeong gwahak danji', vi: 'Khu khoa học sinh học Osong: nơi tập trung viện nghiên cứu, công ty dược và cơ quan quản lý thuốc, cạnh ga KTX Osong', t: 'cheongjucity' },
  cj_gugeupcha: { ko: '구급차', rom: 'gugeupcha', vi: 'Xe cấp cứu (ở Hàn Quốc gọi số 119)', t: 'cheongjucity' },
  cj_goinswae: { ko: '고인쇄박물관', rom: 'goinswae bangmulgwan', vi: 'Bảo tàng in cổ Cheongju, xây cạnh nền chùa Heungdeok cũ, nơi cuốn Jikji được in', t: 'cheongjucity' },
  cj_gyeranppang: { ko: '계란빵', rom: 'gyeranppang', vi: 'Bánh trứng: bánh nướng nhỏ có nguyên một quả trứng ở trên, món ăn vặt nóng hổi mùa đông', t: 'cheongjucity' },
  cj_suamgol: { ko: '수암골', rom: 'suamgol', vi: 'Làng bích họa Suamgol trên sườn đồi: xưa là xóm của người tị nạn sau chiến tranh, nay tường nhà đầy tranh vẽ', t: 'cheongjucity' },
  cj_seongangil: { ko: '성안길', rom: 'seongankkil', vi: 'Phố Seongan-gil, phố mua sắm ở khu trung tâm cũ của Cheongju (xưa nằm trong tường thành)', t: 'cheongjucity' },
  cj_sangdangsanseong: { ko: '상당산성', rom: 'sangdangsanseong', vi: 'Thành núi Sangdang trên dãy núi phía đông Cheongju, tường đá dài khoảng 4 km', t: 'cheongjucity' },
  cj_plataneoseu: { ko: '플라타너스', rom: 'peullataneoseu', vi: 'Cây tiêu huyền (platanus). Lối vào Cheongju nổi tiếng có hàng cây tiêu huyền cao vút hai bên đường', t: 'cheongjucity' },
  cj_jikji: { ko: '직지', rom: 'jikji', vi: 'Jikji (직지심체요절): sách Phật giáo in bằng chữ kim loại năm 1377 ở Cheongju, cổ nhất thế giới hiện còn', t: 'cheongjucity' },
  cj_teuri: { ko: '크리스마스트리', rom: 'keuriseumaseuteuri', vi: 'Cây thông Noel', t: 'cheongjucity' },
  cj_hoppang: { ko: '호빵', rom: 'hoppang', vi: 'Bánh bao hấp nóng (nhân đậu đỏ, rau, pizza…), bán nhiều ở cửa hàng tiện lợi vào mùa đông', t: 'cheongjucity' },
  cj_musimcheon: { ko: '무심천', rom: 'musimcheon', vi: 'Suối Musim chảy qua giữa Cheongju; hai bờ là đường đi bộ, mùa xuân hoa anh đào nở trắng', t: 'cheongjucity' },
  cj_wonang: { ko: '원앙', rom: 'wonang', vi: 'Uyên ương: vịt trống lông sặc sỡ, hay đi thành đôi; mùa đông về các con suối ở Hàn Quốc. Người Hàn tặng đôi uyên ương gỗ cho cô dâu chú rể', t: 'cheongjucity' }
});

Object.assign(TOPICS, {
  medsystem: {
    npc: 'doctorseong',
    steps: [
      { s: 'npc', ko: '어서 오세요. 저는 이 대학 병원 응급실에서 일하는 의사 성민호예요. 추운 날씨에 오느라 고생했어요.', rom: 'eoseo oseyo. jeoneun i daehak byeongwon eunggeupsireseo ilhaneun uisa seongminhoyeyo. chuun nalssie oneura gosaenghaesseoyo.', vi: 'Mời vào. Tôi là Seong Minho, bác sĩ làm ở phòng cấp cứu của bệnh viện đại học này. Trời lạnh thế mà bạn vẫn đến, vất vả rồi.' },
      { learn: ['uiryojedo', 'jillyobi'] },
      { q: 'lp', w: 'uiryojedo' },
      { q: 'rp', w: 'jillyobi' },
      { s: 'npc', w: 's_uiryo' },
      { r: [['그래서 진료비가 다른 나라보다 싼 편이군요!', 'geuraeseo jillyobiga dareun naraboda ssan pyeonigunyo!', 'Thảo nào tiền khám bệnh thuộc loại rẻ hơn các nước khác!'], ['네, 의료 제도는 겨울 옷이에요.', 'ne, uiryo jedoneun gyeoul osieyo.', 'Vâng, chế độ y tế là áo mùa đông.', 'Vô lý: chế độ y tế không phải quần áo'], 'aniyo'], ok: [0], h: 'Nói thảo nào tiền khám bệnh rẻ hơn các nước khác' },
      { learn: ['uiryojin', 'wongyeokjillyo'] },
      { q: 'lp', w: 'uiryojin' },
      { q: 'rp', w: 'wongyeokjillyo' },
      { s: 'npc', ko: '응급실 의료진은 밤낮없이 환자를 돌봐요. 요즘은 섬이나 산골에 사는 환자를 위해 화면으로 만나는 원격 진료도 시험하고 있어요.', rom: 'eunggeupsil uiryojineun bamnadeopsi hwanjareul dolbwayo. yojeumeun seomina sangore saneun hwanjareul wihae hwamyeoneuro mannaneun wongyeok jillyodo siheomhago isseoyo.', vi: 'Đội ngũ y tế phòng cấp cứu chăm sóc bệnh nhân ngày đêm. Dạo này chúng tôi còn đang thử khám từ xa qua màn hình cho bệnh nhân sống ở đảo hay vùng núi.' },
      { gram: 'g_manjeong' },
      { s: 'npc', w: 's_manjeong' },
      { s: 'npc', ko: '지난달에 수술을 받았다면서요? 병원비는 괜찮았어요?', rom: 'jinandare susureul badatdamyeonseoyo? byeongwonbineun gwaenchanasseoyo?', vi: 'Nghe nói tháng trước bạn phải phẫu thuật à? Tiền viện có ổn không?' },
      { r: ['s_manjeong2', ['보험이 있었기에 망정이어서 진료비가 정말 많이 나올 뻔했어요.', 'boheomi isseotkkie mangjeongieoseo jillyobiga jeongmal mani naol ppeonhaesseoyo.', '(sai)', 'Mẫu: -기에 망정이지 (không phải 망정이어서)'], ['보험이 없었기에 망정이지 진료비가 하나도 안 나왔어요.', 'boheomi eopseotkkie mangjeongiji jillyobiga hanado an nawasseoyo.', 'May mà không có bảo hiểm nên viện phí không tốn đồng nào.', 'Vô lý: không có bảo hiểm thì viện phí phải nhiều']], ok: [0], h: 'Nói: may mà có bảo hiểm, chứ không thì viện phí suýt nữa là rất nhiều' },
      { learn: ['uiyakpum', 'sagakjidae'] },
      { q: 'lp', w: 'uiyakpum' },
      { q: 'rp', w: 'sagakjidae' },
      { s: 'npc', ko: '의약품이 부족한 산골 마을이나 혼자 사는 어르신처럼 의료 사각지대에 있는 사람들도 많아요. 그래서 다음 달부터 원격 진료를 시작하기로 했어요.', rom: 'uiyakpumi bujokan sangol maeurina honja saneun eoreusincheoreom uiryo sagakjjidaee inneun saramdeuldo manayo. geuraeseo daeum dalbuteo wongyeok jillyoreul sijakagiro haesseoyo.', vi: 'Cũng có nhiều người ở "điểm mù y tế", như làng vùng núi thiếu thuốc men hay cụ già sống một mình. Vì vậy từ tháng sau chúng tôi quyết định bắt đầu khám từ xa.' },
      { gram: 'g_nimankeum' },
      { s: 'npc', w: 's_nimankeum' },
      { s: 'npc', ko: '원격 진료는 우리 병원에서도 처음 해 보는 일이에요. 그럼 어떻게 해야 할까요?', rom: 'wongyeok jillyoneun uri byeongwoneseodo cheoeum hae boneun irieyo. geureom eotteoke haeya halkkayo?', vi: 'Khám từ xa là việc bệnh viện chúng tôi cũng làm lần đầu. Vậy nên làm thế nào nhỉ?' },
      { r: ['s_nimankeum2', ['처음 시작하는 일이만큼 더 꼼꼼하게 준비해야 해요.', 'cheoeum sijakaneun irimankeum deo kkomkkomhage junbihaeya haeyo.', '(sai)', 'Mẫu: N(이)니만큼 → 일이니만큼'], ['처음 시작하는 일이니만큼 대충 준비해도 돼요.', 'cheoeum sijakaneun irinimankeum daechung junbihaedo dwaeyo.', 'Vì là việc lần đầu nên chuẩn bị qua loa cũng được.', 'Vô lý: việc lần đầu càng phải chuẩn bị kỹ']], ok: [0], h: 'Nói: vì là việc lần đầu nên càng phải chuẩn bị kỹ lưỡng' },
      { learn: ['boheomnyo', 'boninbudam'] },
      { q: 'lp', w: 'boheomnyo' },
      { q: 'rp', w: 'boninbudam' },
      { s: 'npc', w: 's_bonin' },
      { s: 'npc', ko: '외국인도 한국에 6개월 넘게 살면 건강 보험에 가입해야 해요. 처음엔 보험료가 아깝다고 느낄 수도 있지만, 아플 때 큰 도움이 돼요.', rom: 'oegugindo hanguge yukkaewol neomge salmyeon geongang boheome gaipaeya haeyo. cheoeumen boheomnyoga akkapttago neukkil sudo itjjiman, apeul ttae keun doumi dwaeyo.', vi: 'Người nước ngoài sống ở Hàn Quốc quá 6 tháng cũng phải tham gia bảo hiểm y tế. Lúc đầu có thể thấy tiếc tiền phí bảo hiểm, nhưng khi ốm thì giúp ích rất nhiều.' },
      { learn: ['gyeokcha'] },
      { q: 'rp', w: 'gyeokcha' },
      { s: 'npc', w: 's_gyeokcha' },
      { q: 'build', w: 's_manjeong', tiles: ['구급차가', '빨리', '왔기에', '망정이지', '조금만', '늦었으면', '큰일', '날', '뻔했어요.'], extra: ['왔는데'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[응급실 이용 안내]\n· 응급실은 24시간 운영합니다.\n· 환자의 상태가 위급한 순서대로 진료합니다. 먼저 온 순서가 아닙니다.\n· 가벼운 감기나 배탈은 가까운 동네 병원을 이용해 주세요.\n· 응급실 진료비는 일반 진료비보다 비쌀 수 있습니다.', ch: ['Bệnh nhân nguy cấp hơn được khám trước', 'Phòng cấp cứu chỉ mở cửa ban ngày', 'Ai đến trước được khám trước', 'Tiền khám ở phòng cấp cứu luôn rẻ hơn'], a: 0, vi: '위급한 순서대로 진료합니다 = khám theo thứ tự nguy cấp; 먼저 온 순서가 아닙니다 = không theo thứ tự đến trước', pv: '[Hướng dẫn sử dụng phòng cấp cứu] Phòng cấp cứu hoạt động 24 giờ. Khám theo thứ tự tình trạng nguy cấp của bệnh nhân, không phải theo thứ tự ai đến trước. Cảm nhẹ hay đau bụng xin hãy đến bệnh viện nhỏ gần nhà. Tiền khám ở phòng cấp cứu có thể đắt hơn tiền khám thông thường.' },
      { q: 'mc', ins: 'Nghe: từ tháng sau các cụ ở làng vùng núi có thể làm gì?', audio: '다음 달부터 산골 마을 어르신들은 병원에 직접 오지 않아도 진료를 받을 수 있습니다. 마을 회관에 있는 화면으로 의사와 이야기하고, 약은 택배로 받을 수 있습니다.', ch: ['Nói chuyện với bác sĩ qua màn hình ở nhà văn hóa làng', 'Được khám miễn phí ở bệnh viện lớn', 'Đi xe buýt miễn phí đến bệnh viện', 'Tự mua thuốc ở hiệu thuốc'], a: 0, vi: '마을 회관에 있는 화면으로 의사와 이야기하고 = nói chuyện với bác sĩ qua màn hình ở nhà văn hóa làng; 택배로 = qua dịch vụ chuyển phát', pv: 'Từ tháng sau, các cụ ở làng vùng núi không cần trực tiếp đến bệnh viện cũng được khám. Các cụ nói chuyện với bác sĩ qua màn hình ở nhà văn hóa làng và nhận thuốc qua chuyển phát.' },
      { q: 'type', w: 'uiryojin' },
      { q: 'dict', w: 'jillyobi' },
      { s: 'npc', ko: '오늘 이야기 들어 줘서 고마워요. 몸이 아프면 참지 말고 꼭 병원에 오세요.', rom: 'oneul iyagi deureo jwoseo gomawoyo. momi apeumyeon chamji malgo kkok byeongwone oseyo.', vi: 'Cảm ơn bạn hôm nay đã lắng nghe. Khi đau ốm đừng cố chịu, nhất định hãy đến bệnh viện nhé.' },
      { r: [['네, 선생님도 추운데 건강 조심하세요!', 'ne, seonsaengnimdo chuunde geongang josimhaseyo!', 'Vâng, trời lạnh, bác sĩ cũng giữ gìn sức khỏe nhé!'], ['아니요, 병원은 수영장이에요.', 'aniyo, byeongwoneun suyeongjangieyo.', 'Không, bệnh viện là bể bơi.', 'Vô lý: bệnh viện không phải bể bơi'], 'aniyo'], ok: [0], h: 'Chúc bác sĩ giữ gìn sức khỏe trong trời lạnh' }
    ]
  },
  psychology: {
    npc: 'counselorna',
    steps: [
      { s: 'npc', ko: '안녕하세요. 저는 이 마음 상담 센터에서 일하는 상담사 나예지예요. 따뜻한 차 한잔하면서 이야기해요.', rom: 'annyeonghaseyo. jeoneun i maeum sangdam senteoeseo ilhaneun sangdamsa nayejiyeyo. ttatteutan cha hanjanhamyeonseo iyagihaeyo.', vi: 'Xin chào. Tôi là Na Yeji, người tư vấn làm ở trung tâm tư vấn tâm lý này. Vừa uống tách trà nóng vừa nói chuyện nhé.' },
      { learn: ['simnihak', 'muuisik'] },
      { q: 'lp', w: 'simnihak' },
      { q: 'rp', w: 'muuisik' },
      { s: 'npc', w: 's_simni' },
      { r: [['그럼 제가 모르는 제 마음도 있겠네요. 신기해요!', 'geureom jega moreuneun je maeumdo itkkenneyo. singihaeyo!', 'Vậy là có cả phần tâm trí mà chính tôi không biết nhỉ. Thú vị quá!'], ['네, 무의식은 버스 정류장이에요.', 'ne, muuisigeun beoseu jeongnyujangieyo.', 'Vâng, vô thức là trạm xe buýt.', 'Vô lý: vô thức là một phần của tâm trí'], 'aniyo'], ok: [0], h: 'Ngạc nhiên nói vậy là có phần tâm trí mà chính mình không biết' },
      { learn: ['jajongam', 'yeoldeunggam'] },
      { q: 'lp', w: 'jajongam' },
      { q: 'rp', w: 'yeoldeunggam' },
      { s: 'npc', ko: '자존감이 낮으면 작은 실수에도 자기를 크게 탓해요. 남과 자꾸 비교하면 열등감이 생기기도 하고요.', rom: 'jajongami najeumyeon jageun silsuedo jagireul keuge tataeyo. namgwa jakku bigyohamyeon yeoldeunggami saenggigido hagoyo.', vi: 'Nếu lòng tự trọng thấp thì dù lỗi nhỏ cũng tự trách mình nặng nề. Cứ so sánh với người khác thì còn sinh ra mặc cảm tự ti nữa.' },
      { gram: 'g_indeul' },
      { s: 'npc', w: 's_indeul' },
      { s: 'npc', ko: '친구가 시험에 떨어져서 계속 자기를 탓하고 있어요. 뭐라고 위로해 주면 좋을까요?', rom: 'chinguga siheome tteoreojyeoseo gyesok jagireul tatago isseoyo. mworago wirohae jumyeon joeulkkayo?', vi: 'Bạn của bạn thi trượt nên cứ tự trách mình mãi. Nên an ủi thế nào thì tốt nhỉ?' },
      { r: ['s_indeul2', ['지금 자기를 탓하는들 바뀌는 건 없으니 다음 시험을 준비하자고 말해 주세요.', 'jigeum jagireul tataneundeul bakkwineun geon eopseuni daeum siheomeul junbihajago malhae juseyo.', '(sai)', 'Mẫu: gốc từ + (으)ㄴ들 → 탓한들'], ['지금 자기를 탓한들 모든 게 다 바뀌니까 계속 탓하라고 말해 주세요.', 'jigeum jagireul tatandeul modeun ge da bakkwinikka gyesok tatarago malhae juseyo.', 'Hãy bảo bạn ấy cứ tự trách tiếp vì có tự trách thì mọi thứ sẽ thay đổi hết.', 'Mâu thuẫn: -(으)ㄴ들 nghĩa là "dù có … cũng không"']], ok: [0], h: 'Nói: bây giờ có tự trách thì cũng chẳng thay đổi được gì, nên cùng chuẩn bị kỳ thi sau' },
      { learn: ['pyeongyeon', 'chakgak'] },
      { q: 'lp', w: 'pyeongyeon' },
      { q: 'rp', w: 'chakgak' },
      { s: 'npc', ko: '사람들은 첫인상만 보고 편견을 갖기 쉬워요. 그런데 나중에 보면 그건 내 착각이었던 경우가 많아요.', rom: 'saramdeureun cheodinsangman bogo pyeongyeoneul gatkki swiwoyo. geureonde najunge bomyeon geugeon nae chakgagieotdeon gyeonguga manayo.', vi: 'Người ta dễ mang định kiến chỉ dựa vào ấn tượng đầu tiên. Nhưng về sau nhìn lại thì nhiều khi đó chỉ là nhầm tưởng của mình.' },
      { gram: 'g_noramyeon' },
      { s: 'npc', w: 's_noramyeon' },
      { s: 'npc', ko: '상담을 처음 받는 분들은 “언제쯤 마음이 편해질까요?” 하고 자주 물어요. 그럴 때 뭐라고 말해 주면 좋을까요?', rom: 'sangdameul cheoeum banneun bundeureun eonjejjeum maeumi pyeonhaejilkkayo hago jaju mureoyo. geureol ttae mworago malhae jumyeon joeulkkayo?', vi: 'Những người lần đầu đến tư vấn hay hỏi: "Bao giờ thì lòng tôi nhẹ nhõm hơn?" Lúc đó nên nói gì với họ thì tốt?' },
      { r: ['s_noramyeon2', ['꾸준히 이야기를 나누었노라면 마음이 조금씩 편해질 거예요.', 'kkujunhi iyagireul nanueonnoramyeon maeumi jogeumssik pyeonhaejil geoyeyo.', '(sai)', 'Mẫu: gốc động từ + 노라면 (không chia quá khứ)'], ['꾸준히 이야기를 나누노라면 마음이 점점 더 무거워질 거예요.', 'kkujunhi iyagireul nanunoramyeon maeumi jeomjeom deo mugeowojil geoyeyo.', 'Cứ đều đặn trò chuyện thì lòng sẽ ngày càng nặng nề hơn.', 'Sai ý: lời khuyên phải là sẽ nhẹ nhõm hơn']], ok: [0], h: 'Nói: cứ đều đặn trò chuyện thì lòng sẽ dần dần nhẹ nhõm hơn' },
      { learn: ['donggibuyeo', 'naehyangjeok'] },
      { q: 'lp', w: 'donggibuyeo' },
      { q: 'rp', w: 'naehyangjeok' },
      { s: 'npc', w: 's_naehyang' },
      { s: 'npc', ko: '사람마다 마음이 움직이는 방법이 달라요. 그래서 상담할 때는 먼저 그 사람이 어떤 사람인지 잘 들어요.', rom: 'sarammada maeumi umjigineun bangbeobi dallayo. geuraeseo sangdamhal ttaeneun meonjeo geu sarami eotteon saraminji jal deureoyo.', vi: 'Mỗi người có một cách để lòng mình chuyển động. Vì thế khi tư vấn, trước hết tôi lắng nghe kỹ xem người đó là người thế nào.' },
      { learn: ['hoeboktallyeok'] },
      { q: 'rp', w: 'hoeboktallyeok' },
      { s: 'npc', w: 's_hoebok' },
      { q: 'build', w: 's_noramyeon', tiles: ['편견', '없이', '사람들을', '만나노라면', '내가', '얼마나', '착각하고', '있었는지', '알게', '돼요.'], extra: ['만났노라면'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[마음 상담 센터 안내]\n· 상담 시간: 평일 오전 9시 ~ 오후 8시\n· 첫 상담은 무료이며, 두 번째부터는 1회 10,000원입니다.\n· 청소년과 대학생은 모든 상담이 무료입니다.\n· 상담 내용은 비밀로 지켜집니다.\n· 전화나 홈페이지로 미리 예약해 주세요.', ch: ['Buổi tư vấn đầu tiên được miễn phí', 'Trung tâm mở cửa cả cuối tuần', 'Sinh viên phải trả 10.000 won mỗi lần', 'Nội dung tư vấn được công khai'], a: 0, vi: '첫 상담은 무료 = buổi tư vấn đầu miễn phí; 비밀로 지켜집니다 = được giữ bí mật', pv: '[Hướng dẫn trung tâm tư vấn tâm lý] Giờ tư vấn: ngày thường 9 giờ sáng – 8 giờ tối. Buổi tư vấn đầu tiên miễn phí, từ buổi thứ hai mỗi lần 10.000 won. Thanh thiếu niên và sinh viên được miễn phí mọi buổi. Nội dung tư vấn được giữ bí mật. Xin đặt lịch trước qua điện thoại hoặc trang web.' },
      { q: 'mc', ins: 'Nghe: nhiều người đã trả lời thế nào?', audio: '사람들은 보통 비싼 물건이 더 좋다고 생각해요. 그래서 똑같은 커피를 다른 컵에 담고 가격만 다르게 했더니, 많은 사람이 비싼 커피가 더 맛있다고 대답했어요. 이것도 일종의 착각이에요.', ch: ['Cà phê đắt thì ngon hơn', 'Cà phê rẻ thì ngon hơn', 'Hai cốc cà phê có vị khác hẳn nhau', 'Họ không muốn uống cà phê'], a: 0, vi: '비싼 커피가 더 맛있다고 대답했어요 = trả lời cà phê đắt ngon hơn; 일종의 착각 = một kiểu nhầm tưởng', pv: 'Người ta thường nghĩ đồ đắt thì tốt hơn. Vì vậy khi rót cùng một loại cà phê vào các cốc khác nhau và chỉ đổi giá, nhiều người đã trả lời rằng cà phê đắt ngon hơn. Đây cũng là một kiểu nhầm tưởng.' },
      { q: 'type', w: 'jajongam' },
      { q: 'dict', w: 'pyeongyeon' },
      { s: 'npc', ko: '오늘 이야기 나눠 줘서 고마워요. 힘들 때는 혼자 참지 말고 꼭 누군가에게 이야기하세요.', rom: 'oneul iyagi nanwo jwoseo gomawoyo. himdeul ttaeneun honja chamji malgo kkok nugungaege iyagihaseyo.', vi: 'Cảm ơn bạn hôm nay đã cùng trò chuyện. Khi mệt mỏi đừng chịu đựng một mình, nhất định hãy kể với ai đó.' },
      { r: [['네, 저도 제 마음을 더 소중히 여길게요!', 'ne, jeodo je maeumeul deo sojunghi yeogilgeyo!', 'Vâng, tôi cũng sẽ trân trọng cảm xúc của mình hơn!'], ['아니요, 마음은 냉장고에 넣었어요.', 'aniyo, maeumeun naengjanggoe neoeosseoyo.', 'Không, tôi cất tâm hồn vào tủ lạnh rồi.', 'Vô lý: tâm hồn không phải đồ vật'], 'aniyo'], ok: [0], h: 'Hứa sẽ trân trọng cảm xúc của mình hơn' }
    ]
  },
  biotech: {
    npc: 'researcherpyo',
    steps: [
      { s: 'npc', ko: '반가워요. 저는 오송생명과학단지의 연구소에서 일하는 연구원 표준서예요. 오늘은 실험실 밖에서 생명 공학 이야기를 해 볼게요.', rom: 'bangawoyo. jeoneun osong saengmyeong gwahak danjiui yeongusoeseo ilhaneun yeonguwon pyojunseoyeyo. oneureun silheomsil bakkeseo saengmyeong gonghak iyagireul hae bolgeyo.', vi: 'Rất vui được gặp bạn. Tôi là Pyo Junseo, nhà nghiên cứu làm ở một viện trong khu khoa học sinh học Osong. Hôm nay tôi sẽ kể chuyện công nghệ sinh học ở bên ngoài phòng thí nghiệm.' },
      { learn: ['saengmyeonggonghak', 'yujeonja'] },
      { q: 'lp', w: 'saengmyeonggonghak' },
      { q: 'rp', w: 'yujeonja' },
      { s: 'npc', w: 's_saengmyeong' },
      { r: [['그럼 생명 공학으로 병도 고칠 수 있겠네요!', 'geureom saengmyeong gonghageuro byeongdo gochil su itkkenneyo!', 'Vậy công nghệ sinh học cũng có thể chữa bệnh nhỉ!'], ['네, 유전자는 과일 가게예요.', 'ne, yujeonjaneun gwail gageyeyo.', 'Vâng, gen là cửa hàng hoa quả.', 'Vô lý: gen không phải cửa hàng'], 'aniyo'], ok: [0], h: 'Nói vậy công nghệ sinh học cũng có thể chữa bệnh' },
      { learn: ['sepo', 'julgisepo'] },
      { q: 'lp', w: 'sepo' },
      { q: 'rp', w: 'julgisepo' },
      { s: 'npc', ko: '우리 몸은 수십조 개의 세포로 이루어져 있어요. 그중에서 줄기세포는 여러 가지 세포로 자랄 수 있어서 연구자들이 아주 큰 관심을 갖고 있어요.', rom: 'uri momeun susipjjo gaeui seporo irueojyeo isseoyo. geujungeseo julgiseponeun yeoreo gaji seporo jaral su isseoseo yeongujadeuri aju keun gwansimeul gatkko isseoyo.', vi: 'Cơ thể chúng ta được tạo nên từ hàng chục nghìn tỉ tế bào. Trong đó, tế bào gốc có thể phát triển thành nhiều loại tế bào khác nhau nên các nhà nghiên cứu rất quan tâm.' },
      { gram: 'g_geolchyeo' },
      { s: 'npc', w: 's_geolchyeo' },
      { s: 'npc', ko: '세포를 관찰하는 실험은 하루 만에 끝날까요?', rom: 'seporeul gwanchalhaneun silheomeun haru mane kkeunnalkkayo?', vi: 'Thí nghiệm quan sát tế bào có xong trong một ngày không nhỉ?' },
      { r: ['s_geolchyeo2', ['아니요, 몇 달을 걸쳐 매일 관찰해야 해요.', 'aniyo, myeot dareul geolchyeo maeil gwanchalhaeya haeyo.', '(sai)', 'Mẫu: N에 걸쳐 → 몇 달에 걸쳐'], ['네, 몇 달에 걸쳐 하루 만에 끝나요.', 'ne, myeot dare geolchyeo haru mane kkeunnayo.', 'Vâng, suốt mấy tháng mà xong trong một ngày.', 'Mâu thuẫn: "suốt mấy tháng" mà lại "trong một ngày"']], ok: [0], h: 'Nói: không, phải quan sát mỗi ngày suốt mấy tháng' },
      { learn: ['imsangsiheom', 'sinyak'] },
      { q: 'lp', w: 'imsangsiheom' },
      { q: 'rp', w: 'sinyak' },
      { s: 'npc', ko: '신약 하나를 만드는 데 보통 10년 넘게 걸려요. 동물 실험이 끝나면 사람에게 직접 시험해 보는 임상 시험을 해요.', rom: 'sinyak hanareul mandeuneun de botong simnyeon neomge geollyeoyo. dongmul silheomi kkeunnamyeon saramege jikjjeop siheomhae boneun imsang siheomeul haeyo.', vi: 'Làm ra một loại thuốc mới thường mất hơn 10 năm. Thí nghiệm trên động vật xong thì làm thử nghiệm lâm sàng, thử trực tiếp trên người.' },
      { gram: 'g_geuchiji' },
      { s: 'npc', w: 's_geuchiji' },
      { s: 'npc', ko: '우리 연구소는 신약을 개발한 다음에 무엇을 할까요? 맞혀 보세요.', rom: 'uri yeongusoneun sinyageul gaebalhan daeume mueoseul halkkayo? matyeo boseyo.', vi: 'Phát triển xong thuốc mới thì viện chúng tôi làm gì tiếp? Bạn đoán thử xem.' },
      { r: ['s_geuchiji2', ['신약을 개발한 데 그치지 않고 환자들에게 잘 쓰이는지도 계속 살펴요.', 'sinyageul gaebalhan de geuchiji anko hwanjadeurege jal sseuineunjido gyesok salpyeoyo.', '(sai)', 'Mẫu: -는 데 그치지 않고 → 개발하는 데'], ['신약을 개발하는 데 그치지 않고 아무것도 하지 않아요.', 'sinyageul gaebalhaneun de geuchiji anko amugeotdo haji anayo.', 'Không dừng ở việc phát triển thuốc mà chẳng làm gì cả.', 'Mâu thuẫn: "không dừng ở" thì phải làm thêm việc khác']], ok: [0], h: 'Nói: không dừng ở việc phát triển thuốc mà còn tiếp tục theo dõi xem có dùng tốt cho bệnh nhân không' },
      { learn: ['bokje', 'saengmyeongyulli'] },
      { q: 'lp', w: 'bokje' },
      { q: 'rp', w: 'saengmyeongyulli' },
      { s: 'npc', w: 's_bokje' },
      { s: 'npc', ko: '과학이 빨리 발전할수록 할 수 있는 일과 해도 되는 일을 구별하는 게 더 중요해져요.', rom: 'gwahagi ppalli baljjeonhalsurok hal su inneun ilgwa haedo doeneun ireul gubyeolhaneun ge deo jungyohaejyeoyo.', vi: 'Khoa học càng phát triển nhanh thì việc phân biệt điều có thể làm và điều được phép làm càng trở nên quan trọng.' },
      { learn: ['nanchibyeong'] },
      { q: 'rp', w: 'nanchibyeong' },
      { s: 'npc', w: 's_nanchi' },
      { q: 'build', w: 's_geuchiji', tiles: ['임상', '시험은', '신약이', '효과가', '있는지', '확인하는', '데', '그치지', '않고', '안전한지도', '꼼꼼히', '살펴요.'], extra: ['확인한'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[연구소 견학 안내]\n· 견학 시간: 매주 수요일 오후 2시 ~ 4시\n· 대상: 중학생 이상, 한 번에 20명까지\n· 실험실 안에서는 음식을 먹을 수 없습니다.\n· 실험 도구는 연구원의 안내에 따라서만 만질 수 있습니다.\n· 견학 일주일 전까지 신청해야 합니다.', ch: ['Chỉ được chạm vào dụng cụ thí nghiệm theo hướng dẫn của nhà nghiên cứu', 'Được ăn uống trong phòng thí nghiệm', 'Học sinh tiểu học cũng được tham quan', 'Có thể đăng ký ngay trong ngày tham quan'], a: 0, vi: '연구원의 안내에 따라서만 만질 수 있습니다 = chỉ được chạm theo hướng dẫn của nhà nghiên cứu; 일주일 전까지 = trước một tuần', pv: '[Hướng dẫn tham quan viện nghiên cứu] Thời gian: 2 – 4 giờ chiều thứ Tư hằng tuần. Đối tượng: từ học sinh trung học cơ sở trở lên, mỗi lần tối đa 20 người. Không được ăn uống trong phòng thí nghiệm. Chỉ được chạm vào dụng cụ thí nghiệm theo hướng dẫn của nhà nghiên cứu. Phải đăng ký trước ngày tham quan một tuần.' },
      { q: 'mc', ins: 'Nghe: điều gì đã được phát hiện trong lúc thử nghiệm lâm sàng?', audio: '이 약은 처음에 고혈압 치료제로 개발되었어요. 그런데 임상 시험을 하는 동안 머리카락이 다시 나는 효과가 발견되어서, 지금은 탈모 치료제로도 쓰이고 있어요.', ch: ['Thuốc có tác dụng làm tóc mọc lại', 'Thuốc chữa khỏi hẳn bệnh cao huyết áp', 'Thuốc gây đau đầu', 'Thuốc không có tác dụng gì'], a: 0, vi: '머리카락이 다시 나는 효과가 발견되어서 = phát hiện tác dụng làm tóc mọc lại; 탈모 치료제 = thuốc trị rụng tóc', pv: 'Loại thuốc này ban đầu được phát triển để trị cao huyết áp. Nhưng trong lúc thử nghiệm lâm sàng, người ta phát hiện thuốc có tác dụng làm tóc mọc lại, nên nay nó còn được dùng làm thuốc trị rụng tóc.' },
      { q: 'type', w: 'yujeonja' },
      { q: 'dict', w: 'sinyak' },
      { s: 'npc', ko: '오늘 들어 줘서 고마워요. 언젠가 우리 연구가 아픈 사람들에게 희망이 되면 좋겠어요.', rom: 'oneul deureo jwoseo gomawoyo. eonjenga uri yeonguga apeun saramdeurege himangi doemyeon jokesseoyo.', vi: 'Cảm ơn bạn hôm nay đã lắng nghe. Mong một ngày nào đó nghiên cứu của chúng tôi trở thành hy vọng cho người bệnh.' },
      { r: [['네, 꼭 그렇게 될 거예요. 응원할게요!', 'ne, kkok geureoke doel geoyeyo. eungwonhalgeyo!', 'Vâng, nhất định sẽ như vậy. Tôi sẽ cổ vũ anh!'], ['아니요, 연구소는 빵집이에요.', 'aniyo, yeongusoneun ppangjjibieyo.', 'Không, viện nghiên cứu là tiệm bánh mì.', 'Vô lý: viện nghiên cứu không phải tiệm bánh'], 'aniyo'], ok: [0], h: 'Nói nhất định sẽ như vậy và cổ vũ anh ấy' }
    ]
  },
  printing: {
    npc: 'guidejin',
    steps: [
      { s: 'npc', ko: '어서 오세요. 나는 고인쇄박물관에서 해설을 맡고 있는 진옥희예요. 오늘은 청주가 자랑하는 책, 직지 이야기를 들려줄게요.', rom: 'eoseo oseyo. naneun goinswae bangmulgwaneseo haeseoreul matkko inneun jinokiyeyo. oneureun cheongjuga jaranghaneun chaek, jikji iyagireul deullyeojulgeyo.', vi: 'Mời vào. Tôi là Jin Okhee, phụ trách thuyết minh ở Bảo tàng in cổ. Hôm nay tôi sẽ kể chuyện Jikji, cuốn sách mà Cheongju tự hào.' },
      { learn: ['geumsokhwalja', 'inswaesul'] },
      { q: 'lp', w: 'geumsokhwalja' },
      { q: 'rp', w: 'inswaesul' },
      { s: 'npc', w: 's_geumsok' },
      { r: [['와, 그렇게 오래전에 금속 활자로 책을 찍었다니 정말 대단해요!', 'wa, geureoke oraejeone geumsok hwaljaro chaegeul jjigeotdani jeongmal daedanhaeyo!', 'Ồ, từ xa xưa như vậy mà đã in sách bằng chữ kim loại, thật tuyệt vời!'], ['네, 인쇄술은 겨울 운동이에요.', 'ne, inswaesureun gyeoul undongieyo.', 'Vâng, kỹ thuật in là môn thể thao mùa đông.', 'Vô lý: kỹ thuật in không phải thể thao'], 'aniyo'], ok: [0], h: 'Ngạc nhiên khen từ xa xưa đã in sách bằng chữ kim loại' },
      { learn: ['mokpan', 'seungnyeo'] },
      { q: 'lp', w: 'mokpan' },
      { q: 'rp', w: 'seungnyeo' },
      { s: 'npc', ko: '금속 활자가 나오기 전에는 나무판에 글자를 새긴 목판으로 책을 찍었어요. 직지를 만든 사람들도 절에 사는 승려들이었어요.', rom: 'geumsok hwaljaga naogi jeoneneun namupane geuljjareul saegin mokpaneuro chaegeul jjigeosseoyo. jikjireul mandeun saramdeuldo jeore saneun seungnyeodeurieosseoyo.', vi: 'Trước khi có chữ kim loại, người ta in sách bằng bản gỗ khắc chữ lên tấm gỗ. Những người làm ra Jikji cũng là các nhà sư sống trong chùa.' },
      { gram: 'g_mureup' },
      { s: 'npc', w: 's_mureup' },
      { s: 'npc', ko: '오늘 아침에 눈이 많이 왔는데도 학생들이 견학을 왔어요. 학생들이 어떻게 왔다고요?', rom: 'oneul achime nuni mani wanneundedo haksaengdeuri gyeonhageul wasseoyo. haksaengdeuri eotteoke watdagoyo?', vi: 'Sáng nay tuyết rơi nhiều mà học sinh vẫn đến tham quan. Học sinh đã đến như thế nào nhỉ?' },
      { r: ['s_mureup2', ['학생들이 눈길에 무릅쓰고 박물관에 왔어요.', 'haksaengdeuri nunkkire mureupsseugo bangmulgwane wasseoyo.', '(sai)', 'Mẫu: N을/를 무릅쓰고 → 눈길을 무릅쓰고'], ['학생들이 눈길을 무릅쓰고 집에서 쉬었어요.', 'haksaengdeuri nunkkireul mureupsseugo jibeseo swieosseoyo.', 'Học sinh bất chấp đường tuyết mà ở nhà nghỉ.', 'Vô lý: "bất chấp khó khăn" thì phải là vẫn làm việc khó']], ok: [0], h: 'Nói: học sinh đã bất chấp đường tuyết mà đến bảo tàng' },
      { learn: ['hwesondoeda', 'sabon'] },
      { q: 'lp', w: 'hwesondoeda' },
      { q: 'rp', w: 'sabon' },
      { s: 'npc', ko: '종이로 된 책은 불이나 물에 쉽게 훼손돼요. 그래서 중요한 책은 사본을 만들어 두고, 원래 책은 조심스럽게 보관해요.', rom: 'jongiro doen chaegeun burina mure swipge hwesondwaeyo. geuraeseo jungyohan chaegeun saboneul mandeureo dugo, wollae chaegeun josimseureopge bogwanhaeyo.', vi: 'Sách bằng giấy dễ bị hư hại vì lửa hay nước. Vì vậy với sách quan trọng, người ta làm sẵn bản sao, còn sách gốc thì cất giữ cẩn thận.' },
      { gram: 'g_malmiam' },
      { s: 'npc', w: 's_malmiam' },
      { s: 'npc', ko: '직지는 원래 상권과 하권 두 권이었는데 지금은 하권만 남아 있어요. 왜 그렇게 되었을까요?', rom: 'jikjineun wollae sangkkwongwa hakkwon du gwonieonneunde jigeumeun hakkwonman nama isseoyo. wae geureoke doeeosseulkkayo?', vi: 'Jikji vốn có hai quyển thượng và hạ, nhưng nay chỉ còn quyển hạ. Vì sao lại như vậy nhỉ?' },
      { r: ['s_malmiam2', ['오랜 세월을 말미암아 상권이 사라진 것 같아요.', 'oraen seworeul malmiama sangkkwoni sarajin geot gatayo.', '(sai)', 'Mẫu: N(으)로 말미암아 → 세월로 말미암아'], ['오랜 세월로 말미암아 상권이 새로 생긴 것 같아요.', 'oraen seworo malmiama sangkkwoni saero saenggin geot gatayo.', 'Có lẽ do năm tháng dài lâu mà quyển thượng mới sinh ra.', 'Vô lý: năm tháng làm mất đi chứ không sinh ra sách']], ok: [0], h: 'Nói: có lẽ do năm tháng dài lâu mà quyển thượng đã mất đi' },
      { learn: ['girokyusan', 'hyeonjon'] },
      { q: 'lp', w: 'girokyusan' },
      { q: 'rp', w: 'hyeonjon' },
      { s: 'npc', w: 's_hyeonjon' },
      { s: 'npc', ko: '세계 기록 유산은 유네스코가 인류가 함께 지켜야 할 기록으로 정한 거예요. 한국에는 훈민정음과 조선왕조실록도 있어요.', rom: 'segye girok yusaneun yuneseukoga illyuga hamkke jikyeoya hal girogeuro jeonghan geoyeyo. hangugeneun hunminjeongeumgwa joseon wangjo sillokdo isseoyo.', vi: 'Di sản tư liệu thế giới là những ghi chép mà UNESCO chọn là nhân loại cần cùng gìn giữ. Hàn Quốc còn có Huấn dân chính âm và Biên niên sử triều Joseon.' },
      { learn: ['banhwan'] },
      { q: 'rp', w: 'banhwan' },
      { s: 'npc', w: 's_banhwan' },
      { q: 'build', w: 's_malmiam', tiles: ['오랜', '전쟁으로', '말미암아', '많은', '책과', '기록이', '훼손되었어요.'], extra: ['전쟁을'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[박물관 관람 예절]\n· 오래된 책은 빛과 습기에 약해서 전시실을 늘 어둡고 서늘하게 유지합니다.\n· 전시실 안에는 음료를 가지고 들어갈 수 없습니다.\n· 금속 활자 체험은 2층 체험실에서 할 수 있습니다.\n· 어린이는 보호자와 함께 관람해야 합니다.', ch: ['Phòng trưng bày luôn được giữ tối và mát mẻ', 'Được mang đồ uống vào phòng trưng bày', 'Trải nghiệm in chữ kim loại ở tầng 1', 'Trẻ em có thể tự tham quan một mình'], a: 0, vi: '빛과 습기에 약해서 = vì yếu với ánh sáng và độ ẩm; 어둡고 서늘하게 유지합니다 = giữ tối và mát', pv: '[Quy tắc tham quan bảo tàng] Sách cổ yếu với ánh sáng và độ ẩm nên phòng trưng bày luôn được giữ tối và mát mẻ. Không được mang đồ uống vào phòng trưng bày. Trải nghiệm in chữ kim loại có ở phòng trải nghiệm tầng 2. Trẻ em phải tham quan cùng người giám hộ.' },
      { q: 'mc', ins: 'Nghe: Jikji đã sang Pháp bằng cách nào?', audio: '직지가 왜 프랑스에 있는지 궁금하지요? 백여 년 전, 한국에서 일하던 한 프랑스 외교관이 이 책을 사서 프랑스로 가져갔어요. 그 뒤 이 책은 프랑스 국립도서관에 들어가게 되었어요.', ch: ['Một nhà ngoại giao Pháp mua rồi mang về Pháp', 'Nhà vua tặng cho nước Pháp', 'Bị mất trong chiến tranh rồi trôi dạt sang Pháp', 'Một nhà sư mang sang Pháp'], a: 0, vi: '프랑스 외교관이 이 책을 사서 프랑스로 가져갔어요 = một nhà ngoại giao Pháp mua sách rồi mang về Pháp; 백여 년 전 = hơn một trăm năm trước', pv: 'Bạn tò mò vì sao Jikji lại ở Pháp phải không? Hơn một trăm năm trước, một nhà ngoại giao Pháp làm việc ở Hàn Quốc đã mua cuốn sách này và mang về Pháp. Sau đó cuốn sách được đưa vào Thư viện Quốc gia Pháp.' },
      { q: 'type', w: 'mokpan' },
      { q: 'dict', w: 'sabon' },
      { s: 'npc', ko: '오늘 끝까지 들어 줘서 고마워요. 기록이 남아 있기에 우리가 옛사람들의 생각을 알 수 있는 거예요.', rom: 'oneul kkeutkkaji deureo jwoseo gomawoyo. girogi nama itkkie uriga yetssaramdeurui saenggageul al su inneun geoyeyo.', vi: 'Cảm ơn bạn hôm nay đã nghe đến cuối. Nhờ những ghi chép còn lại mà chúng ta mới biết được suy nghĩ của người xưa.' },
      { r: [['네, 저도 오늘부터 일기를 써 볼게요!', 'ne, jeodo oneulbuteo ilgireul sseo bolgeyo!', 'Vâng, từ hôm nay tôi cũng sẽ thử viết nhật ký!'], ['아니요, 직지는 컴퓨터 게임이에요.', 'aniyo, jikjineun keompyuteo geimieyo.', 'Không, Jikji là trò chơi máy tính.', 'Vô lý: Jikji là cuốn sách in cổ'], 'aniyo'], ok: [0], h: 'Nói từ hôm nay bạn cũng sẽ thử viết nhật ký' }
    ]
  }
});

Object.assign(GRAMMAR, {
  g_manjeong: {
    r: 'cheongju', title: '-기에 망정이지', mean: 'may mà …, chứ không thì …',
    rows: [['구급차가 빨리 왔기에 망정이지 큰일 날 뻔했어요', 'gugeupchaga ppalli watkkie mangjeongiji keunil lal ppeonhaesseoyo', 'May mà xe cấp cứu đến nhanh, chứ không thì suýt có chuyện lớn'], ['우산을 가져왔기에 망정이지 다 젖을 뻔했어요', 'usaneul gajyeowatkkie mangjeongiji da jeojeul ppeonhaesseoyo', 'May mà mang ô theo, chứ không thì suýt ướt hết'], ['일찍 출발했기에 망정이지 기차를 놓칠 뻔했어요', 'iljjik chulbalhaetkkie mangjeongiji gichareul nochil ppeonhaesseoyo', 'May mà xuất phát sớm, chứ không thì suýt lỡ tàu'], ['보험이 있었기에 망정이지 병원비가 많이 나올 뻔했어요', 'boheomi isseotkkie mangjeongiji byeongwonbiga mani naol ppeonhaesseoyo', 'May mà có bảo hiểm, chứ không thì tiền viện suýt nữa rất nhiều'], ['친구가 도와줬기에 망정이지 혼자서는 못 했을 거예요', 'chinguga dowajwotkkie mangjeongiji honjaseoneun mot haesseul geoyeyo', 'May mà bạn giúp, chứ một mình thì chắc không làm được']],
    text: 'Nói may nhờ có việc ở vế trước nên đã tránh được kết quả xấu, như "may mà …, chứ không thì …". Gắn -기에 망정이지 vào gốc từ, thường ở quá khứ -았/었기에 망정이지 (왔기에 망정이지, 있었기에 망정이지). Vế sau hay là -(으)ㄹ 뻔했다 (suýt nữa) hoặc -았/었을 거예요 (chắc đã …). Cũng nói -(으)니까 망정이지, -아서/어서 망정이지. Thể hiện cảm giác nhẹ nhõm, hay dùng trong khẩu ngữ.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '지도를 미리 (  ) 길을 잃을 뻔했어요.', ch: ['봤기에 망정이지', '보는 데 그치지 않고', '본들', '보노라면'], a: 0, vi: 'May mà đã xem bản đồ trước → 봤기에 망정이지', pv: 'May mà đã (  ) bản đồ trước, chứ không thì suýt lạc đường.', chv: ['may mà đã xem', 'không dừng ở việc xem', 'dù có xem', 'cứ xem mãi thì'] },
      { ins: '“May mà mặc áo ấm, chứ không thì suýt bị cảm” nói thế nào?', ch: ['따뜻한 옷을 입었기에 망정이지 감기에 걸릴 뻔했어요.', '따뜻한 옷을 입었기에 망정이어서 감기에 걸릴 뻔했어요.', '따뜻한 옷을 안 입었기에 망정이지 감기에 안 걸렸어요.', '따뜻한 옷을 입은들 감기에 걸릴 뻔했어요.'], a: 0, vi: '-았/었기에 망정이지 + -(으)ㄹ 뻔했다', chv: ['May mà mặc áo ấm, chứ không thì suýt bị cảm.', 'sai: phải là 망정이지', 'May mà không mặc áo ấm nên không bị cảm (vô lý)', '"dù có mặc áo ấm" (sai ý)'] }
    ]
  },
  g_nimankeum: {
    r: 'cheongju', title: '-(으)니만큼', mean: 'vì (đã) … nên (tương xứng)',
    rows: [['생명을 다루는 곳이니만큼 늘 조심해야 해요', 'saengmyeongeul daruneun gosinimankeum neul josimhaeya haeyo', 'Vì là nơi liên quan đến tính mạng nên lúc nào cũng phải cẩn thận'], ['처음 하는 일이니만큼 꼼꼼하게 준비해야 해요', 'cheoeum haneun irinimankeum kkomkkomhage junbihaeya haeyo', 'Vì là việc lần đầu làm nên phải chuẩn bị kỹ lưỡng'], ['열심히 준비했으니만큼 좋은 결과가 있을 거예요', 'yeolsimhi junbihaesseunimankeum joeun gyeolgwaga isseul geoyeyo', 'Vì đã chuẩn bị chăm chỉ nên sẽ có kết quả tốt'], ['날씨가 추우니만큼 옷을 따뜻하게 입으세요', 'nalssiga chuunimankeum oseul ttatteutage ibeuseyo', 'Vì trời lạnh nên hãy mặc thật ấm'], ['값이 비싸니만큼 품질도 좋아요', 'gapssi bissanimankeum pumjildo joayo', 'Vì giá đắt nên chất lượng cũng tốt']],
    text: 'Nói lý do ở vế trước, và vế sau là điều tương xứng, đương nhiên theo lý do ấy, như "vì … nên (càng, cũng)". Gắn -(으)니만큼 vào gốc từ: gốc có patchim dùng -으니만큼, không có patchim dùng -니만큼 (비싸니만큼), gốc ㅂ bất quy tắc đổi thành 우 (춥다 → 추우니만큼); việc đã qua dùng -았/었으니만큼; danh từ dùng N(이)니만큼 (곳이니만큼). Khác -(으)니까 ở chỗ nhấn mạnh "tương xứng với mức độ ấy". Vế sau dùng được câu mệnh lệnh, rủ rê. Cũng nói -(으)니만치.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '오랜만에 가족들이 다 (  ) 맛있는 음식을 많이 준비할게요.', ch: ['모이니만큼', '모인들', '모이노라면', '모이기에 망정이지'], a: 0, vi: 'Vì lâu lắm cả nhà mới tụ họp → 모이니만큼', pv: 'Vì lâu lắm cả nhà mới (  ) đông đủ nên tôi sẽ chuẩn bị nhiều món ngon.', chv: ['vì tụ họp', 'dù có tụ họp', 'cứ tụ họp mãi thì', 'may mà tụ họp'] },
      { ins: '“Vì là kỳ thi quan trọng nên hãy ôn tập chăm chỉ” nói thế nào?', ch: ['중요한 시험이니만큼 열심히 복습하세요.', '중요한 시험이만큼 열심히 복습하세요.', '중요한 시험이니만큼 복습하지 마세요.', '중요한 시험인들 열심히 복습하세요.'], a: 0, vi: 'N(이)니만큼', chv: ['Vì là kỳ thi quan trọng nên hãy ôn tập chăm chỉ.', 'sai: phải là 시험이니만큼', 'Vì là kỳ thi quan trọng nên đừng ôn (vô lý)', '"dù là kỳ thi quan trọng" (sai ý)'] }
    ]
  },
  g_indeul: {
    r: 'cheongju', title: '-(으)ㄴ들', mean: 'dù có … thì cũng (không) …',
    rows: [['남과 비교한들 무슨 소용이 있겠어요?', 'namgwa bigyohandeul museun soyongi itkkesseoyo?', 'Có so sánh với người khác thì được ích gì?'], ['지금 후회한들 바뀌는 건 없어요', 'jigeum huhoehandeul bakkwineun geon eopseoyo', 'Bây giờ có hối hận thì cũng chẳng thay đổi được gì'], ['아무리 바쁜들 밥은 먹어야지요', 'amuri bappeundeul babeun meogeoyajiyo', 'Dù có bận đến đâu thì cũng phải ăn cơm chứ'], ['내가 말한들 그 사람이 듣겠어요?', 'naega malhandeul geu sarami deutkkesseoyo?', 'Tôi có nói thì người đó có nghe đâu?'], ['돈이 많은들 건강을 살 수는 없어요', 'doni maneundeul geongangeul sal suneun eopseoyo', 'Dù có nhiều tiền cũng không mua được sức khỏe']],
    text: 'Giả định hoặc thừa nhận một việc rồi nói rằng dù vậy kết quả cũng không như mong muốn, như "dù có … thì cũng (không), có … thì được gì". Gắn -(으)ㄴ들 vào gốc từ: gốc có patchim dùng -은들 (많은들), không có patchim dùng -ㄴ들 (비교한들, 바쁜들), gốc có ㄹ thì bỏ ㄹ (살다 → 산들); danh từ dùng N인들 (부자인들). Vế sau hay là câu hỏi tu từ (무슨 소용이 있겠어요?, 듣겠어요?) hoặc câu phủ định. Trang trọng, hay gặp trong văn viết và lời khuyên.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '이미 떠난 기차를 (  ) 다시 돌아오겠어요?', ch: ['쫓아간들', '쫓아가니만큼', '쫓아가기에 망정이지', '쫓아가는 데 그치지 않고'], a: 0, vi: 'Dù có đuổi theo thì tàu có quay lại không → 쫓아간들', pv: 'Chuyến tàu đã đi rồi, (  ) thì nó có quay lại không?', chv: ['dù có đuổi theo', 'vì đuổi theo', 'may mà đuổi theo', 'không dừng ở việc đuổi theo'] },
      { ins: '“Dù có nhiều tiền cũng không mua được hạnh phúc” nói thế nào?', ch: ['돈이 많은들 행복을 살 수는 없어요.', '돈이 많는들 행복을 살 수는 없어요.', '돈이 많은들 행복을 많이 살 수 있어요.', '돈이 많으니만큼 행복을 살 수는 없어요.'], a: 0, vi: 'Tính từ có patchim + 은들', chv: ['Dù có nhiều tiền cũng không mua được hạnh phúc.', 'sai: phải là 많은들', 'Dù nhiều tiền mà mua được nhiều hạnh phúc (mâu thuẫn)', '"vì nhiều tiền" (sai ý)'] }
    ]
  },
  g_noramyeon: {
    r: 'cheongju', title: '-노라면', mean: 'cứ (làm) … mãi thì (sẽ) …',
    rows: [['꾸준히 이야기를 나누노라면 마음이 편해질 거예요', 'kkujunhi iyagireul nanunoramyeon maeumi pyeonhaejil geoyeyo', 'Cứ đều đặn trò chuyện thì lòng sẽ nhẹ nhõm hơn'], ['사노라면 힘든 날도 있고 기쁜 날도 있어요', 'sanoramyeon himdeun naldo itkko gippeun naldo isseoyo', 'Sống ở đời thì có ngày vất vả, cũng có ngày vui'], ['한국 드라마를 계속 보노라면 듣기 실력이 늘어요', 'hanguk deuramareul gyesok bonoramyeon deutkki sillyeogi neureoyo', 'Cứ xem phim Hàn liên tục thì khả năng nghe sẽ tiến bộ'], ['열심히 걷노라면 어느새 산꼭대기에 도착해요', 'yeolsimhi geonnoramyeon eoneusae sankkokttaegie dochakaeyo', 'Cứ chăm chỉ bước đi thì chẳng mấy chốc đã tới đỉnh núi'], ['편견 없이 사람을 만나노라면 새로운 것을 알게 돼요', 'pyeongyeon eopsi sarameul mannanoramyeon saeroun geoseul alge dwaeyo', 'Cứ gặp người mà không mang định kiến thì sẽ biết được điều mới']],
    text: 'Nói nếu cứ tiếp tục làm một việc trong thời gian dài thì sẽ dẫn tới kết quả ở vế sau, như "cứ … (mãi) thì …". Gắn -노라면 vào gốc động từ (보노라면, 나누노라면, 걷노라면); gốc có ㄹ thì bỏ ㄹ (살다 → 사노라면). Không chia quá khứ ở vế trước. Mang sắc thái văn chương, hay gặp trong lời khuyên, lời bài hát; khẩu ngữ hay nói -다 보면.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '외국 생활을 오래 (  ) 고향 음식이 그리워져요.', ch: ['하노라면', '한들', '하니만큼', '하기에 망정이지'], a: 0, vi: 'Cứ sống ở nước ngoài lâu thì → 하노라면', pv: '(  ) cuộc sống ở nước ngoài lâu thì sẽ nhớ món ăn quê nhà.', chv: ['cứ (sống) mãi thì', 'dù có (sống)', 'vì (sống)', 'may mà (sống)'] },
      { ins: '“Cứ kiên trì luyện tập thì nhất định sẽ giỏi lên” nói thế nào?', ch: ['꾸준히 연습하노라면 꼭 실력이 늘 거예요.', '꾸준히 연습했노라면 꼭 실력이 늘 거예요.', '꾸준히 연습하노라면 실력이 줄어들 거예요.', '꾸준히 연습한들 꼭 실력이 늘 거예요.'], a: 0, vi: 'Gốc động từ + 노라면 (không chia quá khứ)', chv: ['Cứ kiên trì luyện tập thì nhất định sẽ giỏi lên.', 'sai: không dùng 했노라면', 'Cứ luyện tập thì sẽ kém đi (sai ý)', '"dù có luyện tập" (mâu thuẫn với vế sau)'] }
    ]
  },
  g_geolchyeo: {
    r: 'cheongju', title: 'N에 걸쳐(서)', mean: 'suốt, trải dài (khoảng thời gian, phạm vi)',
    rows: [['이 연구는 10년에 걸쳐 진행되었어요', 'i yeonguneun simnyeone geolchyeo jinhaengdoeeosseoyo', 'Nghiên cứu này đã được tiến hành suốt 10 năm'], ['몇 달에 걸쳐 매일 관찰해야 해요', 'myeot dare geolchyeo maeil gwanchalhaeya haeyo', 'Phải quan sát mỗi ngày suốt mấy tháng'], ['축제는 사흘에 걸쳐 열려요', 'chukjjeneun saheure geolchyeo yeollyeoyo', 'Lễ hội diễn ra suốt ba ngày'], ['전국에 걸쳐 눈이 내리겠습니다', 'jeongguge geolchyeo nuni naerigetsseumnida', 'Tuyết sẽ rơi trên khắp cả nước'], ['여러 차례에 걸쳐 회의를 했어요', 'yeoreo charyee geolchyeo hoeuireul haesseoyo', 'Đã họp qua nhiều lần']],
    text: 'Nói một việc kéo dài suốt một khoảng thời gian hoặc trải rộng trên một phạm vi, như "suốt, trong suốt, khắp". Gắn 에 걸쳐(서) sau danh từ chỉ thời gian (10년에 걸쳐), phạm vi, nơi chốn (전국에 걸쳐) hoặc số lần (여러 차례에 걸쳐). Trước danh từ dùng N에 걸친 N (3년에 걸친 연구). Trang trọng, hay gặp trong tin tức, báo cáo. 걸치다 nghĩa gốc là "vắt qua, trải qua".',
    drill: [
      { ins: 'Chọn từ đúng', ko: '이 다리는 5년(  ) 지어졌어요.', ch: ['에 걸쳐', '을 무릅쓰고', '으로 말미암아', '인들'], a: 0, vi: 'Được xây suốt 5 năm → 에 걸쳐', pv: 'Cây cầu này được xây (  ) 5 năm.', chv: ['suốt', 'bất chấp', 'do', 'dù là'] },
      { ins: '“Ngày mai sẽ mưa trên khắp cả nước” nói thế nào?', ch: ['내일은 전국에 걸쳐 비가 오겠습니다.', '내일은 전국을 걸쳐 비가 오겠습니다.', '내일은 전국에 걸쳐 비가 안 오겠습니다.', '내일은 전국으로 말미암아 비가 오겠습니다.'], a: 0, vi: 'N에 걸쳐', chv: ['Ngày mai sẽ mưa trên khắp cả nước.', 'sai: phải là 전국에 걸쳐', 'Ngày mai không mưa trên khắp cả nước (sai ý)', '"do cả nước" (sai ý)'] }
    ]
  },
  g_geuchiji: {
    r: 'cheongju', title: '-는 데 그치지 않고', mean: 'không chỉ dừng ở (việc) … mà còn …',
    rows: [['신약의 효과를 확인하는 데 그치지 않고 안전성도 살펴요', 'sinyagui hyogwareul hwaginhaneun de geuchiji anko anjeonsseongdo salpyeoyo', 'Không chỉ dừng ở việc xác nhận hiệu quả của thuốc mới mà còn xem xét cả độ an toàn'], ['그는 돈을 기부하는 데 그치지 않고 직접 봉사도 해요', 'geuneun doneul gibuhaneun de geuchiji anko jikjjeop bongsado haeyo', 'Anh ấy không chỉ quyên góp tiền mà còn trực tiếp đi làm tình nguyện'], ['책을 읽는 데 그치지 않고 느낀 점을 글로 써 봐요', 'chaegeul ingneun de geuchiji anko neukkin jeomeul geullo sseo bwayo', 'Đừng chỉ đọc sách mà hãy thử viết cảm nhận ra'], ['이 기술은 병을 고치는 데 그치지 않고 예방까지 할 수 있어요', 'i gisureun byeongeul gochineun de geuchiji anko yebangkkaji hal su isseoyo', 'Kỹ thuật này không chỉ chữa bệnh mà còn có thể phòng bệnh'], ['한국어를 배우는 데 그치지 않고 문화도 이해하고 싶어요', 'hangugeoreul baeuneun de geuchiji anko munhwado ihaehago sipeoyo', 'Tôi không chỉ muốn học tiếng Hàn mà còn muốn hiểu cả văn hóa']],
    text: 'Nói không chỉ dừng lại ở việc ở vế trước mà còn tiến thêm một bước, như "không chỉ (dừng ở) … mà còn …". Gắn -는 데 그치지 않고 vào gốc động từ (확인하는 데, 읽는 데); vế sau hay có 도, 까지. Với danh từ dùng N에 그치지 않고 (말에 그치지 않고). Thì của cả câu chia ở cuối câu, không chia ở vế trước. Trang trọng, hay gặp trong bài viết, tin tức. 그치다 nghĩa là "dừng, ngừng".',
    drill: [
      { ins: 'Chọn từ đúng', ko: '이 앱은 길을 (  ) 근처 맛집까지 소개해 줘요.', ch: ['알려 주는 데 그치지 않고', '알려 준들', '알려 주노라면', '알려 주니만큼'], a: 0, vi: 'Không chỉ chỉ đường mà còn → 알려 주는 데 그치지 않고', pv: 'Ứng dụng này (  ) mà còn giới thiệu cả quán ngon gần đó.', chv: ['không chỉ chỉ đường', 'dù có chỉ đường', 'cứ chỉ đường mãi thì', 'vì chỉ đường'] },
      { ins: '“Anh ấy không chỉ hứa mà còn thực sự hành động” nói thế nào?', ch: ['그는 약속하는 데 그치지 않고 실제로 행동했어요.', '그는 약속했는 데 그치지 않고 실제로 행동했어요.', '그는 약속하는 데 그치지 않고 아무것도 안 했어요.', '그는 약속하는 데 그쳐서 실제로 행동했어요.'], a: 0, vi: '-는 데 그치지 않고 (không chia quá khứ ở vế trước)', chv: ['Anh ấy không chỉ hứa mà còn thực sự hành động.', 'sai: phải là 약속하는 데', 'Không chỉ hứa mà chẳng làm gì (mâu thuẫn)', '"chỉ dừng ở việc hứa" (mâu thuẫn)'] }
    ]
  },
  g_malmiam: {
    r: 'cheongju', title: 'N(으)로 말미암아', mean: 'do, vì (nguyên nhân, thường dẫn tới kết quả xấu)',
    rows: [['오랜 전쟁으로 말미암아 많은 기록이 훼손되었어요', 'oraen jeonjaengeuro malmiama maneun girogi hwesondoeeosseoyo', 'Do chiến tranh kéo dài nên nhiều tư liệu đã bị hư hại'], ['폭설로 말미암아 비행기가 결항되었습니다', 'pokseollo malmiama bihaenggiga gyeolhangdoeeotsseumnida', 'Do tuyết rơi dày nên chuyến bay đã bị hủy'], ['작은 실수로 말미암아 큰 사고가 났어요', 'jageun silsuro malmiama keun sagoga nasseoyo', 'Do một lỗi nhỏ mà đã xảy ra tai nạn lớn'], ['그 사건으로 말미암아 법이 바뀌었어요', 'geu sakkeoneuro malmiama beobi bakkwieosseoyo', 'Do sự kiện đó mà luật đã thay đổi'], ['기후 변화로 말미암아 겨울이 짧아지고 있어요', 'gihu byeonhwaro malmiama gyeouri jjalbajigo isseoyo', 'Do biến đổi khí hậu mà mùa đông đang ngắn lại']],
    text: 'Nói nguyên nhân dẫn tới kết quả ở vế sau, như "do, vì, bởi". Gắn (으)로 말미암아 sau danh từ: có patchim dùng 으로 (전쟁으로), không có patchim hoặc có patchim ㄹ dùng 로 (실수로, 폭설로). Trước danh từ dùng N(으)로 말미암은 N. Rất trang trọng, hay gặp trong tin tức, sách lịch sử, thường nói về kết quả xấu. Gần nghĩa N(으)로 인해(서), và N 때문에 trong khẩu ngữ.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '갑자기 내린 폭우(  ) 도로가 물에 잠겼어요.', ch: ['로 말미암아', '에 걸쳐', '를 무릅쓰고', '인들'], a: 0, vi: 'Do mưa lớn bất ngờ → 로 말미암아', pv: '(  ) trận mưa lớn bất ngờ nên đường bị ngập nước.', chv: ['do', 'suốt', 'bất chấp', 'dù là'] },
      { ins: '“Do động đất mà nhiều ngôi nhà bị sập” nói thế nào?', ch: ['지진으로 말미암아 많은 집이 무너졌어요.', '지진을 말미암아 많은 집이 무너졌어요.', '지진으로 말미암아 많은 집이 새로 생겼어요.', '지진에 걸쳐 많은 집이 무너졌어요.'], a: 0, vi: 'N(으)로 말미암아', chv: ['Do động đất mà nhiều ngôi nhà bị sập.', 'sai: phải là 지진으로', 'Do động đất mà nhiều nhà mới mọc lên (vô lý)', '"suốt trận động đất" (sai ý)'] }
    ]
  },
  g_mureup: {
    r: 'cheongju', title: 'N을/를 무릅쓰고', mean: 'bất chấp, bất kể (khó khăn, nguy hiểm)',
    rows: [['추위를 무릅쓰고 목판에 글자를 새겼어요', 'chuwireul mureupsseugo mokpane geuljjareul saegyeosseoyo', 'Bất chấp cái rét, đã khắc chữ lên bản gỗ'], ['학생들이 눈길을 무릅쓰고 박물관에 왔어요', 'haksaengdeuri nunkkireul mureupsseugo bangmulgwane wasseoyo', 'Học sinh bất chấp đường tuyết đã đến bảo tàng'], ['소방관은 위험을 무릅쓰고 불 속으로 들어갔어요', 'sobanggwaneun wiheomeul mureupsseugo bul sogeuro deureogasseoyo', 'Người lính cứu hỏa bất chấp nguy hiểm lao vào đám cháy'], ['부모님의 반대를 무릅쓰고 결혼했어요', 'bumonimui bandaereul mureupsseugo gyeolhonhaesseoyo', 'Đã kết hôn bất chấp sự phản đối của bố mẹ'], ['부끄러움을 무릅쓰고 먼저 말을 걸었어요', 'bukkeureoumeul mureupsseugo meonjeo mareul georeosseoyo', 'Bất chấp ngượng ngùng, tôi đã bắt chuyện trước']],
    text: 'Nói vẫn làm việc ở vế sau dù phải chịu khó khăn, nguy hiểm hay sự phản đối, như "bất chấp, bất kể, mặc cho". Gắn 을/를 무릅쓰고 sau danh từ chỉ khó khăn (위험을, 추위를, 반대를). Vế sau là hành động có chủ ý. Hay gặp trong tin tức về người dũng cảm, chuyện lịch sử. 무릅쓰다 nghĩa là "chịu đựng, đương đầu (với khó khăn)"; chú ý viết 무릅, không phải 무릎 (đầu gối).',
    drill: [
      { ins: 'Chọn từ đúng', ko: '그 기자는 위험(  ) 전쟁 지역에서 취재했어요.', ch: ['을 무릅쓰고', '으로 말미암아', '에 걸쳐', '이니만큼'], a: 0, vi: 'Bất chấp nguy hiểm → 을 무릅쓰고', pv: 'Phóng viên đó đã đưa tin ở vùng chiến sự (  ) nguy hiểm.', chv: ['bất chấp', 'do', 'suốt', 'vì là'] },
      { ins: '“Cô ấy bất chấp bị cảm vẫn đi làm” nói thế nào?', ch: ['그녀는 감기를 무릅쓰고 출근했어요.', '그녀는 감기에 무릅쓰고 출근했어요.', '그녀는 감기를 무릅쓰고 집에서 쉬었어요.', '그녀는 감기로 말미암아 출근했어요.'], a: 0, vi: 'N을/를 무릅쓰고', chv: ['Cô ấy bất chấp bị cảm vẫn đi làm.', 'sai: phải là 감기를', 'Bất chấp bị cảm mà ở nhà nghỉ (vô lý)', '"do bị cảm mà đi làm" (vô lý)'] }
    ]
  }
});

TESTS.cheongju = [
  { sec: 'nghe', audio: '어제 눈길에 미끄러졌다면서요? 괜찮아요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['네, 두꺼운 옷을 입었기에 망정이지 크게 다칠 뻔했어요.', '눈이 하얘요.', '저는 내일 가요.', '길이 넓어요.'], a: 0, vi: 'Hỏi có sao không sau khi trượt ngã → -기에 망정이지.', pv: 'Nghe nói hôm qua bạn trượt ngã trên đường tuyết à? Có sao không?', chv: ['Vâng, may mà mặc áo dày, chứ không thì suýt bị thương nặng.', 'Tuyết trắng quá.', 'Ngày mai tôi đi.', 'Đường rộng.'] },
  { sec: 'nghe', audio: '이 다리는 짓는 데 얼마나 걸렸어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['5년에 걸쳐 지었대요.', '다리가 아파요.', '저는 건축가예요.', '강물이 차가워요.'], a: 0, vi: 'Hỏi xây mất bao lâu → N에 걸쳐.', pv: 'Cây cầu này xây mất bao lâu?', chv: ['Nghe nói xây suốt 5 năm.', 'Chân tôi đau.', 'Tôi là kiến trúc sư.', 'Nước sông lạnh.'] },
  { sec: 'nghe', audio: '지금이라도 그 사람한테 사과하면 용서해 줄까요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['이미 늦었어요. 지금 사과한들 받아 주지 않을 거예요.', '사과가 빨개요.', '저는 사과를 좋아해요.', '시장에 가요.'], a: 0, vi: 'Hỏi xin lỗi bây giờ có được tha thứ không → -(으)ㄴ들. (사과 vừa là "xin lỗi" vừa là "quả táo")', pv: 'Bây giờ xin lỗi người đó thì liệu có được tha thứ không?', chv: ['Muộn rồi. Bây giờ có xin lỗi thì người ta cũng sẽ không nhận đâu.', 'Quả táo đỏ.', 'Tôi thích táo.', 'Tôi đi chợ.'] },
  { sec: 'nghe', audio: '이번 겨울 봉사 활동은 어떻게 준비할까요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['날씨가 추우니만큼 따뜻한 옷과 장갑을 꼭 챙기세요.', '봉사는 즐거워요.', '저는 겨울이 싫어요.', '눈사람을 만들었어요.'], a: 0, vi: 'Hỏi nên chuẩn bị thế nào → -(으)니만큼.', pv: 'Hoạt động tình nguyện mùa đông này nên chuẩn bị thế nào?', chv: ['Vì trời lạnh nên nhất định hãy mang theo áo ấm và găng tay.', 'Tình nguyện vui lắm.', 'Tôi ghét mùa đông.', 'Tôi đã đắp người tuyết.'] },
  { sec: 'nghe', audio: '안내 말씀 드립니다. 다음 주 월요일부터 우리 병원에서 독감 예방 접종을 시작합니다. 65세 이상 어르신과 어린이는 무료로 접종하실 수 있으며, 그 밖의 분들은 본인 부담금 2만 원을 내셔야 합니다. 접종은 예약하신 분에 한해 오전 9시부터 오후 5시까지 1층 예방 접종실에서 받으실 수 있습니다.', ins: 'Thông báo nói gì?', ch: ['Người từ 65 tuổi trở lên được tiêm miễn phí', 'Ai cũng được tiêm miễn phí', 'Không cần đặt lịch trước', 'Phòng tiêm ở tầng 2'], a: 0, vi: '65세 이상 어르신과 어린이는 무료로 = người từ 65 tuổi trở lên và trẻ em được miễn phí; 예약하신 분에 한해 = chỉ người đã đặt lịch', pv: 'Xin thông báo. Từ thứ Hai tuần sau, bệnh viện chúng tôi bắt đầu tiêm phòng cúm. Người cao tuổi từ 65 tuổi trở lên và trẻ em được tiêm miễn phí, những người khác phải trả phần tự chi trả 20.000 won. Chỉ người đã đặt lịch mới được tiêm, từ 9 giờ sáng đến 5 giờ chiều ở phòng tiêm phòng tầng 1.' },
  { sec: 'nghe', audio: '저는 어릴 때부터 열등감이 심했어요. 늘 형과 비교를 당했거든요. 그런데 대학교 때 심리 상담을 받으면서 생각이 바뀌었어요. 상담 선생님은 남과 비교한들 달라지는 건 없으니 어제의 나와 비교하라고 하셨어요. 지금은 저도 상담사가 되어 학생들의 이야기를 듣고 있어요.', ins: 'Câu nào đúng với người nói?', ch: ['Bây giờ người nói làm nghề tư vấn tâm lý', 'Người nói chưa bao giờ đi tư vấn', 'Người nói luôn được khen hơn anh trai', 'Người nói khuyên nên so sánh mình với người khác'], a: 0, vi: '지금은 저도 상담사가 되어 = bây giờ tôi cũng trở thành người tư vấn; 비교를 당했거든요 = vì bị đem ra so sánh', pv: 'Từ nhỏ tôi đã rất tự ti, vì luôn bị đem ra so sánh với anh trai. Nhưng khi được tư vấn tâm lý hồi đại học, suy nghĩ của tôi đã thay đổi. Thầy tư vấn bảo có so sánh với người khác thì cũng chẳng thay đổi được gì, hãy so sánh với chính mình của ngày hôm qua. Giờ tôi cũng trở thành người tư vấn và đang lắng nghe câu chuyện của các bạn học sinh.' },
  { sec: 'đọc', ko: '[금속 활자 체험 안내]\n· 장소: 고인쇄박물관 체험실\n· 시간: 화~일 오전 10시, 오후 2시 (하루 두 번)\n· 대상: 초등학생 이상 누구나\n· 체험비: 3,000원 (직접 찍은 종이는 가져갈 수 있습니다)\n· 체험 30분 전까지 안내 데스크에서 신청하세요.', ins: 'Câu nào đúng?', ch: ['Được mang về tờ giấy tự tay in', 'Mỗi ngày có ba lượt trải nghiệm', 'Trải nghiệm không mất phí', 'Không cần đăng ký trước'], a: 0, vi: '직접 찍은 종이는 가져갈 수 있습니다 = được mang về tờ giấy tự in; 하루 두 번 = mỗi ngày hai lần', pv: '[Hướng dẫn trải nghiệm in chữ kim loại] Địa điểm: phòng trải nghiệm của Bảo tàng in cổ. Thời gian: thứ Ba – Chủ nhật, 10 giờ sáng và 2 giờ chiều (mỗi ngày hai lần). Đối tượng: mọi người từ học sinh tiểu học trở lên. Phí: 3.000 won (được mang về tờ giấy tự tay in). Hãy đăng ký ở quầy hướng dẫn trước giờ trải nghiệm 30 phút.' },
  { sec: 'đọc', ko: '가: 어제 그 추운 날씨에 산에 다녀왔어요?\n나: 네, 해 뜨는 걸 꼭 보고 싶어서 추위(    ) 올라갔어요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['를 무릅쓰고', '로 말미암아', '에 걸쳐', '인들'], a: 0, vi: 'Bất chấp cái lạnh → 를 무릅쓰고.', pv: 'A: Hôm qua trời lạnh thế mà bạn đã lên núi à?  B: Vâng, vì rất muốn ngắm mặt trời mọc nên tôi đã leo lên (  ) cái lạnh.', chv: ['bất chấp', 'do', 'suốt', 'dù là'] },
  { sec: 'đọc', ko: '가: 그 봉사 단체는 무슨 일을 해요?\n나: 어르신들께 연탄을 (    ) 집도 고쳐 드려요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['나눠 드리는 데 그치지 않고', '나눠 드린들', '나눠 드리노라면', '나눠 드리기에 망정이지'], a: 0, vi: 'Không chỉ chia than mà còn sửa nhà → -는 데 그치지 않고.', pv: 'A: Tổ chức tình nguyện đó làm gì?  B: Họ (  ) than tổ ong cho các cụ mà còn sửa nhà giúp nữa.', chv: ['không chỉ dừng ở việc chia', 'dù có chia', 'cứ chia mãi thì', 'may mà chia'] },
  { sec: 'đọc', ko: '직지는 고려 시대인 1377년에 청주 흥덕사에서 금속 활자로 찍은 불교 책이다. 현존하는 세계에서 가장 오래된 금속 활자본으로, 독일의 구텐베르크 성경보다 약 78년 앞선다. 원래 상권과 하권이 있었지만 지금은 하권 한 권만 남아 있으며, 이 책은 프랑스 국립도서관에 보관되어 있다. 직지는 2001년에 유네스코 세계 기록 유산으로 등재되었다.', ins: 'Câu nào đúng với đoạn văn?', ch: ['Hiện nay chỉ còn lại quyển hạ của Jikji', 'Jikji được in muộn hơn Kinh Thánh Gutenberg', 'Jikji đang được lưu giữ ở Cheongju', 'Jikji được in bằng bản khắc gỗ'], a: 0, vi: '하권 한 권만 남아 있으며 = chỉ còn lại một quyển hạ; 앞선다 = đi trước, sớm hơn', pv: 'Jikji là cuốn sách Phật giáo được in bằng chữ kim loại năm 1377 thời Goryeo ở chùa Heungdeok, Cheongju. Đây là sách in chữ kim loại cổ nhất thế giới hiện còn, sớm hơn Kinh Thánh Gutenberg của Đức khoảng 78 năm. Ban đầu có quyển thượng và quyển hạ, nhưng nay chỉ còn lại một quyển hạ, và cuốn sách này được lưu giữ ở Thư viện Quốc gia Pháp. Năm 2001, Jikji được ghi vào danh sách Di sản tư liệu thế giới của UNESCO.' }
];

Object.assign(NPCS, {
  doctorseong: { name: 'Anh Minho', ko: '응급의학과 의사 성민호', topic: 'medsystem' },
  counselorna: { name: 'Chị Yeji', ko: '심리 상담사 나예지', topic: 'psychology' },
  researcherpyo: { name: 'Anh Junseo', ko: '생명과학 연구원 표준서', topic: 'biotech' },
  guidejin: { name: 'Bà Okhee', ko: '고인쇄박물관 해설사 진옥희', topic: 'printing' },
  sweeperguk: { name: 'Chú Haksu', ko: '환경미화원 국학수', topic: 'test' }
});

Object.assign(QUEST, {
  medsystem: { text: 'Gặp anh Minho, bác sĩ cấp cứu, trước bệnh viện đại học', npc: 'doctorseong' },
  psychology: { text: 'Ghé trung tâm tư vấn tâm lý trò chuyện với chị Yeji', npc: 'counselorna' },
  biotech: { text: 'Gặp anh Junseo trước khu khoa học sinh học Osong', npc: 'researcherpyo' },
  printing: { text: 'Nghe bà Okhee thuyết minh trước Bảo tàng in cổ', npc: 'guidejin' },
  test_cheongju: { text: 'Làm bài thi thử với chú Haksu đang quét tuyết trên quảng trường', npc: 'sweeperguk' },
  done_cheongju: { text: 'Bạn đã học xong Vùng 31. Đi tàu KTX ở cổng phía đông tới Vùng 32 (Mokpo, thành phố cảng giữa mùa đông)', npc: null }
});

TEST_INTRO.cheongju = [
  { s: 'npc', ko: '어서 와요, 학생. 나는 이 거리를 이십 년째 청소하고 있는 환경미화원 국학수예요. 첫눈이 와서 새벽부터 눈을 쓸었어요.', rom: 'eoseo wayo, haksaeng. naneun i georireul isip nyeonjjae cheongsohago inneun hwangyeongmihwawon gukaksuyeyo. cheonnuni waseo saebyeokbuteo nuneul sseureosseoyo.', vi: 'Vào đây cháu. Chú là Guk Haksu, công nhân vệ sinh quét con phố này đã hai mươi năm. Tuyết đầu mùa rơi nên chú quét tuyết từ lúc tờ mờ sáng.' },
  { s: 'npc', ko: '시험을 다 맞히면 저기서 따끈한 호빵을 하나 사 줄게요. 눈 쓸듯이 차근차근 풀면 돼요. 자, 시작할까요?', rom: 'siheomeul da matimyeon jeogiseo ttakkeunhan hoppangeul hana sa julgeyo. nun sseuldeusi chageunchageun pulmyeon dwaeyo. ja, sijakalkkayo?', vi: 'Làm đúng hết bài thi, chú sẽ mua cho cháu một cái bánh bao nóng hổi ở đằng kia. Cứ từ từ làm như quét tuyết là được. Nào, bắt đầu nhé? 6 câu nghe, 4 câu đọc, giống đề TOPIK II.' }
];
