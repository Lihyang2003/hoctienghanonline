// Hàn Du Ký — Vùng 33: Goheung, thị trấn vũ trụ đầu xuân (TOPIK 5, vùng 6, vùng cuối của cấp). Phát triển vũ trụ, trí tuệ nhân tạo và xã hội, thảm họa và an toàn, chế độ giáo dục
REGIONS.goheung = { n: 33, lv: 5, name: 'Goheung thị trấn vũ trụ đầu xuân', ko: '이른 봄 우주 마을 고흥', short: 'Goheung', topics: ['spacedev', 'aisociety', 'disaster', 'edusystem'], test: 'directorban', explore: 'goheungcity', spawn: [130, 640] };
REGION_ORDER.push('goheung');
Object.assign(TOPIC_NAME, { spacedev: 'Phát triển vũ trụ', aisociety: 'Trí tuệ nhân tạo và xã hội', disaster: 'Thảm họa và an toàn', edusystem: 'Chế độ giáo dục', goheungcity: 'Khám phá Goheung' });
Object.assign(TOPIC_KO, { spacedev: '우주 개발', aisociety: '인공지능과 미래 사회', disaster: '재난과 안전', edusystem: '교육 제도', goheungcity: '고흥 우주 마을과 봄 바다' });

Object.assign(W, {
  // ── Phát triển vũ trụ ──
  ujugaebal: { ko: '우주 개발', rom: 'uju gaebal', vi: 'Phát triển vũ trụ (chế tạo tên lửa, vệ tinh, đưa người lên vũ trụ)', t: 'spacedev', ic: 'i:nrspacedev' },
  balsache: { ko: '발사체', rom: 'balssache', vi: 'Tên lửa đẩy (phương tiện mang vệ tinh lên vũ trụ)', t: 'spacedev', ic: 'i:nrlauncher' },
  ingongwiseong: { ko: '인공위성', rom: 'ingongwiseong', vi: 'Vệ tinh nhân tạo', t: 'spacedev', ic: 'i:nrsatellite' },
  gwedo: { ko: '궤도', rom: 'gwedo', vi: 'Quỹ đạo (đường bay vòng quanh Trái Đất)', t: 'spacedev', ic: 'i:nrorbit' },
  yeollyo: { ko: '연료', rom: 'yeollyo', vi: 'Nhiên liệu', t: 'spacedev', ic: 'i:nrfuel' },
  jeomhwa: { ko: '점화', rom: 'jeomhwa', vi: 'Sự châm lửa, đánh lửa (엔진을 점화하다 = khai hỏa động cơ)', t: 'spacedev', ic: 'i:nrignite' },
  gyosin: { ko: '교신', rom: 'gyosin', vi: 'Liên lạc qua sóng vô tuyến (교신하다)', t: 'spacedev', ic: 'i:nrcomm' },
  guksanhwa: { ko: '국산화', rom: 'guksanhwa', vi: 'Nội địa hóa (tự làm trong nước thứ trước đây phải nhập)', t: 'spacedev', ic: 'i:nrlocal' },
  doyak: { ko: '도약', rom: 'doyak', vi: 'Bước nhảy vọt (도약하다 = nhảy vọt, vươn lên)', t: 'spacedev', ic: 'i:nrleap' },
  s_ujugaebal: { ko: '우주 개발은 먼 이야기가 아니에요. 날씨 예보도 길 찾기도 모두 인공위성 덕분이에요.', rom: 'uju gaebareun meon iyagiga anieyo. nalssi yebodo gil chatkkido modu ingongwiseong deokppunieyo.', vi: 'Phát triển vũ trụ không phải chuyện xa vời. Dự báo thời tiết hay tìm đường đều nhờ có vệ tinh nhân tạo.', t: 'spacedev' },
  s_apdugo: { ko: '발사를 사흘 앞두고 연구원들은 밤을 새우며 발사체를 점검하고 있어요.', rom: 'balssareul saheul apttugo yeonguwondeureun bameul saeumyeo balssachereul jeomgeomhago isseoyo.', vi: 'Còn ba ngày nữa là phóng, các nhà nghiên cứu đang thức trắng đêm kiểm tra tên lửa.', t: 'spacedev' },
  s_apdugo2: { ko: '네, 저도 한국어 시험을 앞두고 잠을 못 잤어요.', rom: 'ne, jeodo hangugeo siheomeul apttugo jameul mot jasseoyo.', vi: 'Có ạ, em cũng mất ngủ trước ngày thi tiếng Hàn.', t: 'spacedev' },
  s_himibeo: { ko: '국민들의 응원에 힘입어 세 번째 도전에서 마침내 성공했어요.', rom: 'gungmindeurui eungwone himibeo se beonjjae dojeoneseo machimnae seonggonghaesseoyo.', vi: 'Nhờ sự cổ vũ của người dân, chúng tôi cuối cùng đã thành công ở lần thử thứ ba.', t: 'spacedev' },
  s_himibeo2: { ko: '부모님의 격려에 힘입어 계속 공부하고 있어요.', rom: 'bumonimui gyeongnyeoe himibeo gyesok gongbuhago isseoyo.', vi: 'Nhờ sự động viên của bố mẹ mà em vẫn tiếp tục học.', t: 'spacedev' },
  s_gyosin: { ko: '위성이 궤도에 들어가면 지상과 첫 교신을 해요. 그 신호가 올 때까지는 모두 숨을 죽이고 기다려요.', rom: 'wiseongi gwedoe deureogamyeon jisanggwa cheot gyosineul haeyo. geu sinhoga ol ttaekkajineun modu sumeul jugigo gidaryeoyo.', vi: 'Khi vệ tinh vào quỹ đạo, nó sẽ liên lạc lần đầu với mặt đất. Cho đến lúc tín hiệu ấy tới, ai cũng nín thở chờ.', t: 'spacedev' },
  s_guksanhwa: { ko: '엔진을 국산화하는 데 십 년이 넘게 걸렸지만, 그 시간이 새로운 도약을 만들었어요.', rom: 'enjineul guksanhwahaneun de sip nyeoni neomkke geollyeotjjiman, geu sigani saeroun doyageul mandeureosseoyo.', vi: 'Nội địa hóa động cơ mất hơn mười năm, nhưng chính quãng thời gian ấy đã tạo nên một bước nhảy vọt mới.', t: 'spacedev' },

  // ── Trí tuệ nhân tạo và xã hội ──
  algorijeum: { ko: '알고리즘', rom: 'algorijeum', vi: 'Thuật toán (các bước để giải một bài toán)', t: 'aisociety', ic: 'i:nralgo' },
  saengseonghyeong: { ko: '생성형 인공지능', rom: 'saengseonghyeong ingongjineung', vi: 'AI tạo sinh (AI tự viết chữ, vẽ tranh, làm nhạc)', t: 'aisociety', ic: 'i:nrgenai' },
  pandan: { ko: '판단', rom: 'pandan', vi: 'Sự phán đoán, đánh giá (판단하다)', t: 'aisociety', ic: 'i:nrjudge' },
  oryu: { ko: '오류', rom: 'oryu', vi: 'Lỗi, sai sót (오류가 생기다 = phát sinh lỗi)', t: 'aisociety', ic: 'i:nrerror' },
  gamsi: { ko: '감시', rom: 'gamsi', vi: 'Sự giám sát, theo dõi (감시하다)', t: 'aisociety', ic: 'i:nrwatch' },
  uijon: { ko: '의존', rom: 'uijon', vi: 'Sự phụ thuộc, dựa dẫm (N에 의존하다)', t: 'aisociety', ic: 'i:nrdepend' },
  gyuje: { ko: '규제', rom: 'gyuje', vi: 'Quy định hạn chế, sự quản lý (규제하다)', t: 'aisociety', ic: 'i:nrregulate' },
  tumyeongseong: { ko: '투명성', rom: 'tumyeongsseong', vi: 'Tính minh bạch', t: 'aisociety', ic: 'i:nrclear' },
  changuiseong: { ko: '창의성', rom: 'changuisseong', vi: 'Tính sáng tạo', t: 'aisociety', ic: 'i:nrcreative' },
  s_algorijeum: { ko: '알고리즘은 문제를 푸는 순서와 방법이에요. 우리가 매일 보는 영상도 알고리즘이 골라 줘요.', rom: 'algorijeumeun munjereul puneun sunseowa bangbeobieyo. uriga maeil boneun yeongsangdo algorijeumi golla jwoyo.', vi: 'Thuật toán là trình tự và cách giải một bài toán. Cả những video ta xem hằng ngày cũng do thuật toán chọn cho.', t: 'aisociety' },
  s_yeoji: { ko: '인공지능의 대답에는 틀릴 여지가 있으니까 꼭 다시 확인해야 해요.', rom: 'ingongjineungui daedabeneun teullil yeojiga isseunikka kkok dasi hwaginhaeya haeyo.', vi: 'Câu trả lời của AI vẫn có khả năng sai nên nhất định phải kiểm tra lại.', t: 'aisociety' },
  s_yeoji2: { ko: '아니요, 배운 자료가 잘못됐다면 틀릴 여지가 있어요.', rom: 'aniyo, baeun jaryoga jalmotdwaetdamyeon teullil yeojiga isseoyo.', vi: 'Không ạ, nếu dữ liệu nó học bị sai thì vẫn có khả năng sai.', t: 'aisociety' },
  s_ppundeoreo: { ko: '인공지능은 번역을 도와줄뿐더러 발음도 고쳐 줘요.', rom: 'ingongjineungeun beonyeogeul dowajulppundeoreo bareumdo gochyeo jwoyo.', vi: 'AI không những giúp dịch mà còn sửa cả phát âm cho mình.', t: 'aisociety' },
  s_ppundeoreo2: { ko: '시간을 아껴 줄뿐더러 생각을 정리하는 데도 도움이 돼요.', rom: 'siganeul akkyeo julppundeoreo saenggageul jeongnihaneun dedo doumi dwaeyo.', vi: 'Nó không những tiết kiệm thời gian mà còn giúp mình sắp xếp suy nghĩ.', t: 'aisociety' },
  s_uijon: { ko: '하지만 인공지능에 지나치게 의존하면 스스로 생각하고 판단하는 힘이 약해져요.', rom: 'hajiman ingongjineunge jinachige uijonhamyeon seuseuro saenggakago pandanhaneun himi yakaejeoyo.', vi: 'Nhưng nếu phụ thuộc quá mức vào AI thì khả năng tự suy nghĩ và phán đoán sẽ yếu đi.', t: 'aisociety' },
  s_gyuje: { ko: '기술이 빨리 발전할수록 안전하게 쓰기 위한 규제와 투명성이 필요해요.', rom: 'gisuri ppalli baljjeonhalssurok anjeonhage sseugi wihan gyujewa tumyeongsseongi piryohaeyo.', vi: 'Công nghệ càng phát triển nhanh thì càng cần quy định và sự minh bạch để dùng cho an toàn.', t: 'aisociety' },

  // ── Thảm họa và an toàn ──
  jaenan: { ko: '재난', rom: 'jaenan', vi: 'Thảm họa, tai họa (bão, động đất, cháy lớn…)', t: 'disaster', ic: 'i:nrdisaster' },
  jijin: { ko: '지진', rom: 'jijin', vi: 'Động đất', t: 'disaster', ic: 'i:nrquake' },
  hullyeon: { ko: '훈련', rom: 'hullyeon', vi: 'Sự tập luyện, diễn tập (대피 훈련 = diễn tập sơ tán)', t: 'disaster', ic: 'i:nrdrill' },
  daepiso: { ko: '대피소', rom: 'daepiso', vi: 'Nơi trú ẩn, điểm sơ tán', t: 'disaster', ic: 'i:nrshelter' },
  maenyueol: { ko: '매뉴얼', rom: 'maenyueol', vi: 'Sổ hướng dẫn, quy trình (manual)', t: 'disaster', ic: 'i:nrmanual' },
  ijaemin: { ko: '이재민', rom: 'ijaemin', vi: 'Người bị nạn, dân vùng thiên tai (mất nhà vì thảm họa)', t: 'disaster', ic: 'i:nrvictim' },
  guhomulpum: { ko: '구호 물품', rom: 'guho mulpum', vi: 'Hàng cứu trợ', t: 'disaster', ic: 'i:nrrelief' },
  bokgu: { ko: '복구', rom: 'bokkku', vi: 'Sự khôi phục, sửa lại như cũ (복구하다)', t: 'disaster', ic: 'i:nrrebuild' },
  anjeonbulgamjeung: { ko: '안전 불감증', rom: 'anjeon bulgamjjeung', vi: 'Sự chủ quan về an toàn (nghĩ rằng chắc không sao đâu)', t: 'disaster', ic: 'i:nrcareless' },
  s_museopge: { ko: '지진 경보가 울리기가 무섭게 아이들은 책상 밑으로 들어갔어요.', rom: 'jijin gyeongboga ulligiga museopkke aideureun chaekssang miteuro deureogasseoyo.', vi: 'Còi báo động đất vừa kêu là bọn trẻ chui ngay xuống gầm bàn.', t: 'disaster' },
  s_museopge2: { ko: '흔들림이 멈추기가 무섭게 계단으로 내려가서 넓은 곳으로 가야 해요.', rom: 'heundeullimi meomchugiga museopkke gyedaneuro naeryeogaseo neolbeun goseuro gaya haeyo.', vi: 'Rung lắc vừa dừng là phải xuống ngay bằng cầu thang rồi ra chỗ rộng.', t: 'disaster' },
  s_wajunge: { ko: '정신없는 와중에도 마을 사람들은 어르신들을 먼저 대피소로 모셨어요.', rom: 'jeongsineomneun wajungedo maeul saramdeureun eoreusindeureul meonjeo daepisoro mosyeosseoyo.', vi: 'Ngay giữa lúc rối ren, bà con trong làng vẫn đưa các cụ già tới nơi trú ẩn trước.', t: 'disaster' },
  s_wajunge2: { ko: '비가 쏟아지는 와중에도 대원들은 밤새 사람들을 구했어요.', rom: 'biga ssodajineun wajungedo daewondeureun bamsae saramdeureul guhaesseoyo.', vi: 'Ngay giữa lúc mưa như trút, các đội viên vẫn cứu người suốt đêm.', t: 'disaster' },
  s_ijaemin: { ko: '집을 잃은 이재민들에게 전국에서 구호 물품이 도착했어요.', rom: 'jibeul ireun ijaemindeurege jeongugeseo guho mulpumi dochakaesseoyo.', vi: 'Hàng cứu trợ từ khắp cả nước đã tới tay những người mất nhà vì thiên tai.', t: 'disaster' },
  s_hullyeon: { ko: '매뉴얼을 읽기만 하는 것보다 한 번이라도 직접 훈련을 해 보는 게 훨씬 도움이 돼요.', rom: 'maenyueoreul ilkkiman haneun geotppoda han beonirado jikjjeop hullyeoneul hae boneun ge hwolssin doumi dwaeyo.', vi: 'Tự mình diễn tập dù chỉ một lần cũng có ích hơn hẳn so với chỉ đọc sổ hướng dẫn.', t: 'disaster' },
  s_bulgamjeung: { ko: '설마 나한테 그런 일이 생기겠어? 이런 안전 불감증이 가장 위험해요.', rom: 'seolma nahante geureon iri saenggigesseo? ireon anjeon bulgamjjeungi gajang wiheomhaeyo.', vi: '"Lẽ nào chuyện đó lại xảy ra với mình?" Chính sự chủ quan như vậy mới nguy hiểm nhất.', t: 'disaster' },

  // ── Chế độ giáo dục ──
  gonggyoyuk: { ko: '공교육', rom: 'gonggyoyuk', vi: 'Giáo dục công (trường lớp do nhà nước lo)', t: 'edusystem', ic: 'i:nrpublic' },
  sagyoyuk: { ko: '사교육', rom: 'sagyoyuk', vi: 'Giáo dục tư (học thêm, gia sư, trung tâm)', t: 'edusystem', ic: 'i:nrprivate' },
  ipsi: { ko: '입시', rom: 'ipssi', vi: 'Kỳ thi tuyển sinh (nhất là thi đại học)', t: 'edusystem', ic: 'i:nrentrance' },
  jujipsik: { ko: '주입식 교육', rom: 'juipssik gyoyuk', vi: 'Lối dạy nhồi nhét (thầy đọc, trò học thuộc)', t: 'edusystem', ic: 'i:nrcram' },
  toron: { ko: '토론', rom: 'toron', vi: 'Thảo luận, tranh luận (토론하다)', t: 'edusystem', ic: 'i:nrdebate' },
  jeokseong: { ko: '적성', rom: 'jeoksseong', vi: 'Năng khiếu, sự hợp với việc gì (적성에 맞다 = hợp năng khiếu)', t: 'edusystem', ic: 'i:nraptitude' },
  jillo: { ko: '진로', rom: 'jillo', vi: 'Hướng đi tương lai (chọn ngành, chọn nghề)', t: 'edusystem', ic: 'i:nrcareer' },
  pyegyo: { ko: '폐교', rom: 'pyegyo', vi: 'Trường bị đóng cửa; việc đóng cửa trường (폐교되다)', t: 'edusystem', ic: 'i:nrclosed' },
  gyoyukgyeokcha: { ko: '교육 격차', rom: 'gyoyuk gyeokcha', vi: 'Chênh lệch giáo dục (giữa thành phố và nông thôn, giàu và nghèo)', t: 'edusystem', ic: 'i:nrgap' },
  s_gonggyoyuk: { ko: '공교육은 누구나 똑같이 배울 수 있도록 나라가 책임지는 교육이에요.', rom: 'gonggyoyugeun nuguna ttokkkachi baeul su itdorok naraga chaegimjineun gyoyugieyo.', vi: 'Giáo dục công là nền giáo dục do nhà nước chịu trách nhiệm để ai cũng được học như nhau.', t: 'edusystem' },
  s_gosahago: { ko: '우리 섬에는 학원은 고사하고 문구점도 하나 없어요.', rom: 'uri seomeneun hagwoneun gosahago mungujeomdo hana eopseoyo.', vi: 'Ở đảo của thầy, đừng nói trung tâm học thêm, đến một tiệm văn phòng phẩm cũng không có.', t: 'edusystem' },
  s_gosahago2: { ko: '제가 다닌 시골 학교는 컴퓨터는 고사하고 책상도 모자랐어요.', rom: 'jega danin sigol hakkyoneun keompyuteoneun gosahago chaekssangdo mojarasseoyo.', vi: 'Ngôi trường quê em từng học, đừng nói máy tính, đến bàn học còn thiếu.', t: 'edusystem' },
  s_jujipsik: { ko: '외우기만 하는 주입식 교육보다 자기 생각을 말하는 토론 수업이 아이들을 더 크게 키워요.', rom: 'oeugiman haneun juipssik gyoyukppoda jagi saenggageul malhaneun toron sueobi aideureul deo keuge kiwoyo.', vi: 'So với lối dạy nhồi nhét chỉ bắt học thuộc, giờ thảo luận để các em nói ra suy nghĩ của mình giúp các em lớn hơn nhiều.', t: 'edusystem' },
  s_ryeoya: { ko: '아이들 웃음소리를 들으면 이 학교를 떠나려야 떠날 수가 없어요.', rom: 'aideul useumssorireul deureumyeon i hakkyoreul tteonaryeoya tteonal suga eopseoyo.', vi: 'Nghe tiếng cười của bọn trẻ, thầy muốn rời ngôi trường này cũng không rời được.', t: 'edusystem' },
  s_ryeoya2: { ko: '아니요, 그런 날은 잊으려야 잊을 수가 없을 거예요.', rom: 'aniyo, geureon nareun ijeuryeoya ijeul suga eopseul geoyeyo.', vi: 'Không ạ, một ngày như thế chắc muốn quên cũng không quên được.', t: 'edusystem' },
  s_jillo: { ko: '점수보다 적성을 먼저 살펴보고 진로를 정하면 좋겠어요.', rom: 'jeomssuboda jeoksseongeul meonjeo salpyeobogo jilloreul jeonghamyeon jokesseoyo.', vi: 'Thầy mong các em xem năng khiếu của mình trước điểm số rồi mới chọn hướng đi.', t: 'edusystem' },

  // ── Khám phá Goheung (biển hiệu, đồ vật) ──
  nr_ujusenteo: { ko: '우주센터', rom: 'uju senteo', vi: 'Trung tâm vũ trụ: Goheung có bãi phóng vũ trụ của Hàn Quốc trên đảo Naro, mở năm 2009', t: 'goheungcity' },
  nr_balsadae: { ko: '발사대', rom: 'balssadae', vi: 'Bệ phóng: nơi dựng tên lửa trước khi phóng. Đặt sát biển để tên lửa bay ra phía không có người ở', t: 'goheungcity' },
  nr_gwahakgwan: { ko: '우주과학관', rom: 'uju gwahakkwan', vi: 'Nhà khoa học vũ trụ: có mô hình tên lửa, phòng mô phỏng không trọng lực', t: 'goheungcity' },
  nr_aicheheom: { ko: '인공지능 체험관', rom: 'ingongjineung cheheomgwan', vi: 'Nhà trải nghiệm trí tuệ nhân tạo: nói chuyện với robot, thử để AI vẽ tranh', t: 'goheungcity' },
  nr_anjeon: { ko: '119안전센터', rom: 'illilgu anjeon senteo', vi: 'Trạm cứu hỏa, cứu hộ. 119 (đọc là 일일구) là số gọi cứu hỏa và cấp cứu ở Hàn Quốc', t: 'goheungcity' },
  nr_bungyo: { ko: '분교', rom: 'bungyo', vi: 'Phân hiệu: điểm trường nhỏ ở đảo, ở quê, thuộc một trường lớn hơn, có khi chỉ vài học sinh', t: 'goheungcity' },
  nr_paryeongsan: { ko: '팔영산', rom: 'paryeongsan', vi: 'Núi Paryeong: ngọn núi có tám đỉnh đá nối nhau, đứng trên đỉnh nhìn thấy cả biển Nam', t: 'goheungcity' },
  nr_maehwa: { ko: '매화', rom: 'maehwa', vi: 'Hoa mơ (mai trắng): nở sớm nhất khi trời còn lạnh, báo xuân về', t: 'goheungcity' },
  nr_yujabat: { ko: '유자밭', rom: 'yujabat', vi: 'Vườn yuja (thanh yên): Goheung là vùng trồng yuja nổi tiếng nhất Hàn Quốc', t: 'goheungcity' },
  nr_samchi: { ko: '삼치구이', rom: 'samchigui', vi: 'Cá thu nướng: cá samchi đánh bắt quanh đảo Naro, thịt mềm và béo', t: 'goheungcity' },
  nr_buncheong: { ko: '분청사기', rom: 'buncheong sagi', vi: 'Gốm buncheong: gốm phủ lớp men đất trắng, vẽ hoa văn phóng khoáng. Goheung có nhiều lò nung cổ', t: 'goheungcity' },
  nr_ssukseom: { ko: '쑥섬', rom: 'ssukseom', vi: 'Đảo Ssuk (đảo Ngải Cứu): hòn đảo nhỏ có vườn hoa trên đỉnh và rất nhiều mèo, đi thuyền vài phút là tới', t: 'goheungcity' },
  nr_dongbaksae: { ko: '동박새', rom: 'dongbakssae', vi: 'Chim vành khuyên: chim nhỏ lông xanh, viền trắng quanh mắt, thích hút mật hoa mơ và hoa trà mi', t: 'goheungcity' }
});

Object.assign(TOPICS, {
  spacedev: {
    npc: 'rocketeerok',
    steps: [
      { s: 'npc', ko: '어서 와요! 나는 이 우주센터에서 발사체를 만드는 책임연구원 옥지안이에요. 마침 좋은 때 왔네요. 곧 발사가 있거든요.', rom: 'eoseo wayo! naneun i uju senteoeseo balssachereul mandeuneun chaegim yeonguwon okjianieyo. machim joeun ttae wanneyo. got balssaga itkkeodeunyo.', vi: 'Chào em! Chị là Ok Jian, nghiên cứu viên trưởng làm tên lửa đẩy ở trung tâm vũ trụ này. Em đến đúng lúc lắm, sắp có một vụ phóng đấy.' },
      { learn: ['ujugaebal', 'ingongwiseong'] },
      { q: 'lp', w: 'ujugaebal' },
      { q: 'rp', w: 'ingongwiseong' },
      { s: 'npc', w: 's_ujugaebal' },
      { r: [['우주가 우리 생활과 이렇게 가까운 줄 몰랐어요!', 'ujuga uri saenghwalgwa ireoke gakkaun jul mollasseoyo!', 'Em không ngờ vũ trụ lại gần với đời sống của mình như vậy!'], ['네, 인공위성은 바닷속에 살아요.', 'ne, ingongwiseongeun badatssoge sarayo.', 'Vâng, vệ tinh nhân tạo sống dưới đáy biển.', 'Vô lý: vệ tinh bay quanh Trái Đất, không ở dưới biển'], 'aniyo'], ok: [0], h: 'Nói em không ngờ vũ trụ lại gần với đời sống như vậy' },
      { learn: ['balsache', 'yeollyo'] },
      { q: 'lp', w: 'balsache' },
      { q: 'rp', w: 'yeollyo' },
      { s: 'npc', ko: '저기 발사대에 서 있는 게 우리 발사체예요. 무게의 대부분이 연료라서 아주 조심스럽게 다뤄야 해요.', rom: 'jeogi balssadaee seo inneun ge uri balssacheyeyo. mugeui daebubuni yeollyoraseo aju josimseureopkke darwoya haeyo.', vi: 'Thứ đang đứng trên bệ phóng kia là tên lửa của bọn chị. Phần lớn trọng lượng là nhiên liệu nên phải xử lý cực kỳ cẩn thận.' },
      { gram: 'g_apdugo' },
      { s: 'npc', w: 's_apdugo' },
      { s: 'npc', ko: '나도 떨려서 요즘 잠이 안 와요. 학생도 큰일을 앞두고 잠을 못 잔 적이 있어요?', rom: 'nado tteollyeoseo yojeum jami an wayo. haksaengdo keunireul apttugo jameul mot jan jeogi isseoyo?', vi: 'Chị cũng hồi hộp nên dạo này không ngủ được. Em có bao giờ mất ngủ trước một việc lớn chưa?' },
      { r: ['s_apdugo2', ['네, 저도 한국어 시험에 앞두고 잠을 못 잤어요.', 'ne, jeodo hangugeo siheome apttugo jameul mot jasseoyo.', '(sai)', 'Mẫu: N을/를 앞두고 → 시험을 앞두고'], ['네, 저도 시험을 끝내고 시험을 앞두고 있었어요.', 'ne, jeodo siheomeul kkeunnaego siheomeul apttugo isseosseoyo.', 'Có ạ, em thi xong rồi và sắp đến ngày thi đó.', 'Mâu thuẫn: thi xong rồi thì không còn "sắp thi"']], ok: [0], h: 'Nói em cũng mất ngủ trước ngày thi tiếng Hàn' },
      { learn: ['jeomhwa', 'gwedo'] },
      { q: 'lp', w: 'jeomhwa' },
      { q: 'rp', w: 'gwedo' },
      { s: 'npc', ko: '숫자를 거꾸로 세다가 영이 되면 엔진을 점화해요. 그리고 십오 분쯤 지나면 위성이 궤도에 도착해요. 짧지만 가장 긴 시간이에요.', rom: 'sutjjareul geokkuro sedaga yeongi doemyeon enjineul jeomhwahaeyo. geurigo sibo bunjjeum jinamyeon wiseongi gwedoe dochakaeyo. jjaltjjiman gajang gin siganieyo.', vi: 'Đếm ngược đến số không thì khai hỏa động cơ. Khoảng mười lăm phút sau vệ tinh tới quỹ đạo. Ngắn thôi mà là khoảng thời gian dài nhất.' },
      { gram: 'g_himibeo' },
      { s: 'npc', w: 's_himibeo' },
      { s: 'npc', ko: '두 번이나 실패했을 때 포기하고 싶었는데, 편지를 보내 준 초등학생들 덕분에 다시 일어났어요. 학생은 누구 덕분에 한국어를 계속 공부해요?', rom: 'du beonina silpaehaesseul ttae pogihago sipeonneunde, pyeonjireul bonae jun chodeunghakssaengdeul deokppune dasi ireonasseoyo. haksaengeun nugu deokppune hangugeoreul gyesok gongbuhaeyo?', vi: 'Lúc thất bại tới hai lần chị đã muốn bỏ cuộc, nhưng nhờ các em học sinh tiểu học gửi thư mà chị đứng dậy được. Còn em, nhờ ai mà em vẫn tiếp tục học tiếng Hàn?' },
      { r: ['s_himibeo2', ['부모님의 격려에 힘입고 계속 공부하고 있어요.', 'bumonimui gyeongnyeoe himipkko gyesok gongbuhago isseoyo.', '(sai)', 'Mẫu: N에 힘입어 (dạng cố định, không dùng 힘입고)'], ['부모님의 격려에 힘입어 공부를 그만뒀어요.', 'bumonimui gyeongnyeoe himibeo gongbureul geumandwosseoyo.', 'Nhờ sự động viên của bố mẹ mà em bỏ học.', 'Mâu thuẫn: N에 힘입어 dùng cho kết quả tốt']], ok: [0], h: 'Nói: nhờ sự động viên của bố mẹ mà em vẫn tiếp tục học' },
      { learn: ['gyosin', 'guksanhwa'] },
      { q: 'lp', w: 'gyosin' },
      { q: 'rp', w: 'guksanhwa' },
      { s: 'npc', w: 's_gyosin' },
      { learn: ['doyak'] },
      { q: 'rp', w: 'doyak' },
      { s: 'npc', w: 's_guksanhwa' },
      { q: 'build', w: 's_himibeo', tiles: ['국민들의', '응원에', '힘입어', '세', '번째', '도전에서', '마침내', '성공했어요.'], extra: ['앞두고'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[발사 관람 안내]\n· 발사 예정 시각: 4월 12일 오후 4시\n· 발사 두 시간 전부터 바닷가 도로는 다닐 수 없습니다.\n· 전망대에는 먼저 신청한 300명만 들어갈 수 있습니다.\n· 바람이 강하게 불면 발사가 미뤄질 수 있습니다.', ch: ['Gió mạnh thì vụ phóng có thể bị hoãn', 'Ai đến đài quan sát cũng vào được', 'Đường ven biển mở cho tới lúc phóng', 'Tên lửa phóng vào buổi sáng'], a: 0, vi: '바람이 강하게 불면 발사가 미뤄질 수 있습니다 = gió mạnh thì có thể hoãn phóng; 먼저 신청한 300명만 = chỉ 300 người đăng ký trước', pv: '[Hướng dẫn xem phóng] Giờ phóng dự kiến: 4 giờ chiều ngày 12 tháng 4. Từ hai tiếng trước khi phóng, đường ven biển bị cấm đi lại. Chỉ 300 người đăng ký trước được vào đài quan sát. Nếu gió thổi mạnh, vụ phóng có thể bị hoãn.' },
      { q: 'mc', ins: 'Nghe: vệ tinh này sẽ làm việc gì?', audio: '오늘 오후 고흥에서 발사된 인공위성이 무사히 궤도에 올랐습니다. 이 위성은 앞으로 삼 년 동안 하루에 열다섯 번씩 지구를 돌면서 산불과 바다의 변화를 살필 예정입니다.', ch: ['Theo dõi cháy rừng và thay đổi của biển', 'Chụp ảnh mặt trăng', 'Chở phi hành gia', 'Phát chương trình truyền hình'], a: 0, vi: '산불과 바다의 변화를 살필 예정입니다 = dự kiến theo dõi cháy rừng và những thay đổi của biển', pv: 'Vệ tinh nhân tạo được phóng từ Goheung chiều nay đã lên quỹ đạo an toàn. Trong ba năm tới, vệ tinh này sẽ bay quanh Trái Đất mỗi ngày mười lăm vòng để theo dõi cháy rừng và những thay đổi của biển.' },
      { q: 'type', w: 'gwedo' },
      { q: 'dict', w: 'balsache' },
      { s: 'npc', ko: '하늘을 올려다보는 사람이 많아질수록 우리의 꿈도 커져요. 발사하는 날 꼭 같이 봐요.', rom: 'haneureul ollyeodaboneun sarami manajilssurok uriui kkumdo keojeoyo. balssahaneun nal kkok gachi bwayo.', vi: 'Càng nhiều người ngước nhìn bầu trời thì ước mơ của chúng ta càng lớn. Ngày phóng nhất định cùng xem nhé.' },
      { r: [['네, 저도 큰 소리로 응원할게요!', 'ne, jeodo keun soriro eungwonhalgeyo!', 'Vâng, em cũng sẽ cổ vũ thật to!'], ['아니요, 발사대는 빵집이에요.', 'aniyo, balssadaeneun ppangjjibieyo.', 'Không, bệ phóng là tiệm bánh mì.', 'Vô lý: bệ phóng không phải tiệm bánh'], 'aniyo'], ok: [0], h: 'Hứa em cũng sẽ cổ vũ thật to' }
    ]
  },
  aisociety: {
    npc: 'mentortak',
    steps: [
      { s: 'npc', ko: '안녕하세요! 인공지능 체험관의 연구원 탁이준이에요. 옆에 있는 로봇은 제 친구 별이예요. 별이가 손님을 아주 좋아해요.', rom: 'annyeonghaseyo! ingongjineung cheheomgwanui yeonguwon tagijunieyo. yeope inneun roboseun je chingu byeoriyeyo. byeoriga sonnimeul aju joahaeyo.', vi: 'Chào em! Anh là Tak Ijun, nghiên cứu viên của nhà trải nghiệm trí tuệ nhân tạo. Robot bên cạnh là Byeori, bạn của anh. Byeori rất thích có khách.' },
      { learn: ['algorijeum', 'saengseonghyeong'] },
      { q: 'lp', w: 'algorijeum' },
      { q: 'rp', w: 'saengseonghyeong' },
      { s: 'npc', w: 's_algorijeum' },
      { r: [['그래서 비슷한 영상이 계속 나오는군요!', 'geuraeseo biseutan yeongsangi gyesok naoneungunyo!', 'Thảo nào mấy video giống nhau cứ hiện ra mãi!'], ['네, 알고리즘은 봄에 피는 꽃이에요.', 'ne, algorijeumeun bome pineun kkochieyo.', 'Vâng, thuật toán là hoa nở vào mùa xuân.', 'Vô lý: 알고리즘 là thuật toán, không phải hoa'], 'aniyo'], ok: [0], h: 'Nói thảo nào mấy video giống nhau cứ hiện ra mãi' },
      { learn: ['oryu', 'pandan'] },
      { q: 'lp', w: 'oryu' },
      { q: 'rp', w: 'pandan' },
      { s: 'npc', ko: '생성형 인공지능은 글도 쓰고 그림도 그리지만, 모르는 것을 아는 것처럼 말하는 오류도 있어요. 그래서 마지막 판단은 사람이 해야 해요.', rom: 'saengseonghyeong ingongjineungeun geuldo sseugo geurimdo geurijiman, moreuneun geoseul aneun geotcheoreom malhaneun oryudo isseoyo. geuraeseo majimak pandaneun sarami haeya haeyo.', vi: 'AI tạo sinh biết viết, biết vẽ, nhưng cũng có lỗi là nói điều nó không biết như thể nó biết. Vì vậy phán đoán cuối cùng phải do con người.' },
      { gram: 'g_yeoji' },
      { s: 'npc', w: 's_yeoji' },
      { s: 'npc', ko: '별이가 한국 역사 문제를 백 개나 맞혔어요. 그러면 별이의 말은 언제나 옳다고 할 수 있을까요?', rom: 'byeoriga hanguk yeokssa munjereul baek gaena matyeosseoyo. geureomyeon byeoriui mareun eonjena oltago hal su isseulkkayo?', vi: 'Byeori trả lời đúng tới một trăm câu hỏi lịch sử Hàn Quốc. Vậy có thể nói lời Byeori lúc nào cũng đúng không?' },
      { r: ['s_yeoji2', ['아니요, 배운 자료가 잘못됐다면 틀리는 여지가 있어요.', 'aniyo, baeun jaryoga jalmotdwaetdamyeon teullineun yeojiga isseoyo.', '(sai)', 'Mẫu: -(으)ㄹ 여지가 있다 → 틀릴 여지가 있어요'], ['네, 배운 자료가 잘못됐으니까 틀릴 여지가 없어요.', 'ne, baeun jaryoga jalmotdwaesseunikka teullil yeojiga eopseoyo.', 'Vâng, vì dữ liệu học bị sai nên không thể nào sai được.', 'Mâu thuẫn: dữ liệu sai thì phải có khả năng sai']], ok: [0], h: 'Nói không, nếu dữ liệu nó học bị sai thì vẫn có khả năng sai' },
      { learn: ['uijon', 'changuiseong'] },
      { q: 'lp', w: 'uijon' },
      { q: 'rp', w: 'changuiseong' },
      { gram: 'g_ppundeoreo' },
      { s: 'npc', w: 's_ppundeoreo' },
      { s: 'npc', ko: '저는 보고서를 쓰기 전에 별이하고 먼저 이야기해요. 시간도 아끼고 생각도 정리되거든요. 이 두 가지를 한 문장으로 말해 볼래요?', rom: 'jeoneun bogoseoreul sseugi jeone byeorihago meonjeo iyagihaeyo. sigando akkigo saenggakdo jeongnidoegeodeunyo. i du gajireul han munjangeuro malhae bollaeyo?', vi: 'Trước khi viết báo cáo anh thường nói chuyện với Byeori. Vừa tiết kiệm thời gian vừa sắp xếp được suy nghĩ. Em thử nói hai điều này trong một câu nhé?' },
      { r: ['s_ppundeoreo2', ['시간을 아껴 주는뿐더러 생각을 정리하는 데도 도움이 돼요.', 'siganeul akkyeo juneunppundeoreo saenggageul jeongnihaneun dedo doumi dwaeyo.', '(sai)', 'Mẫu: -(으)ㄹ뿐더러 → 아껴 줄뿐더러'], ['시간을 아껴 줄뿐더러 시간이 두 배로 더 걸려요.', 'siganeul akkyeo julppundeoreo sigani du baero deo geollyeoyo.', 'Không những tiết kiệm thời gian mà còn tốn gấp đôi thời gian.', 'Mâu thuẫn: tiết kiệm mà lại tốn gấp đôi']], ok: [0], h: 'Nói: không những tiết kiệm thời gian mà còn giúp sắp xếp suy nghĩ' },
      { s: 'npc', w: 's_uijon' },
      { learn: ['gamsi', 'gyuje'] },
      { q: 'lp', w: 'gamsi' },
      { q: 'rp', w: 'gyuje' },
      { s: 'npc', ko: '카메라와 인공지능을 함께 쓰면 길 잃은 아이를 금방 찾을 수 있어요. 하지만 같은 기술로 사람들을 하루 종일 감시할 수도 있어요.', rom: 'kamerawa ingongjineungeul hamkke sseumyeon gil ireun aireul geumbang chajeul su isseoyo. hajiman gateun gisullo saramdeureul haru jongil gamsihal sudo isseoyo.', vi: 'Dùng camera cùng với AI thì có thể tìm ra ngay đứa trẻ bị lạc. Nhưng cũng công nghệ ấy có thể dùng để giám sát mọi người suốt cả ngày.' },
      { learn: ['tumyeongseong'] },
      { q: 'rp', w: 'tumyeongseong' },
      { s: 'npc', w: 's_gyuje' },
      { q: 'build', w: 's_yeoji', tiles: ['인공지능의', '대답에는', '틀릴', '여지가', '있으니까', '꼭', '다시', '확인해야', '해요.'], extra: ['틀리는'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[체험관에서 인공지능을 쓸 때]\n· 이름, 전화번호, 주소는 입력하지 마세요.\n· 인공지능이 만든 그림에는 "인공지능이 만들었음"이라고 쓰세요.\n· 숙제에 쓸 때는 반드시 책이나 믿을 수 있는 자료로 확인하세요.\n· 한 사람이 30분까지 사용할 수 있습니다.', ch: ['Tranh do AI vẽ phải ghi rõ là AI làm', 'Phải nhập tên và địa chỉ để dùng', 'Mỗi người được dùng không giới hạn', 'Làm bài tập thì không cần kiểm tra lại'], a: 0, vi: '"인공지능이 만들었음"이라고 쓰세요 = hãy ghi "do AI tạo ra"; 입력하지 마세요 = đừng nhập; 30분까지 = tối đa 30 phút', pv: '[Khi dùng AI ở nhà trải nghiệm] Không nhập tên, số điện thoại, địa chỉ. Tranh do AI vẽ hãy ghi "do AI tạo ra". Khi dùng cho bài tập, nhất định phải kiểm tra bằng sách hoặc tài liệu đáng tin. Mỗi người dùng tối đa 30 phút.' },
      { q: 'mc', ins: 'Nghe: người nói nghĩ gì về AI?', audio: '저는 만화를 그리는 사람이에요. 처음에는 인공지능이 제 일을 빼앗을까 봐 무서웠어요. 그런데 써 보니까 색칠처럼 시간이 많이 걸리는 일을 도와줘서 이야기를 만드는 데 더 집중할 수 있게 됐어요. 그래도 주인공의 마음은 제가 직접 그려요.', ch: ['Nhờ AI giúp việc tốn thời gian nên tập trung hơn vào câu chuyện', 'Đã bỏ nghề vẽ truyện tranh vì AI', 'Để AI làm toàn bộ truyện', 'Chưa từng dùng thử AI'], a: 0, vi: '시간이 많이 걸리는 일을 도와줘서 이야기를 만드는 데 더 집중할 수 있게 됐어요 = nó giúp việc tốn thời gian nên tôi tập trung hơn vào việc dựng truyện', pv: 'Tôi là người vẽ truyện tranh. Lúc đầu tôi sợ AI cướp mất việc của mình. Nhưng dùng thử thì thấy nó giúp những việc tốn nhiều thời gian như tô màu, nên tôi có thể tập trung hơn vào việc dựng truyện. Dù vậy, tâm tư của nhân vật chính thì tôi vẫn tự tay vẽ.' },
      { q: 'type', w: 'pandan' },
      { q: 'dict', w: 'gyuje' },
      { s: 'npc', ko: '인공지능은 좋은 도구예요. 하지만 무엇을 꿈꿀지는 사람만 정할 수 있어요.', rom: 'ingongjineungeun joeun doguyeyo. hajiman mueoseul kkumkkuljineun saramman jeonghal su isseoyo.', vi: 'AI là một công cụ tốt. Nhưng mơ ước điều gì thì chỉ con người mới quyết định được.' },
      { r: [['네, 똑똑하게 쓰고 생각은 제가 할게요!', 'ne, ttokttokage sseugo saenggageun jega halgeyo!', 'Vâng, em sẽ dùng thật thông minh, còn suy nghĩ thì để em!'], ['아니요, 별이는 우산이에요.', 'aniyo, byeorineun usanieyo.', 'Không, Byeori là cái ô.', 'Vô lý: 별이 là robot'], 'aniyo'], ok: [0], h: 'Hứa sẽ dùng thông minh, còn suy nghĩ thì để em' }
    ]
  },
  disaster: {
    npc: 'rescuechiefma',
    steps: [
      { s: 'npc', ko: '반갑습니다. 119안전센터 구조대장 마은경이에요. 오늘은 마을 대피 훈련이 있는 날이에요. 같이 해 볼래요?', rom: 'bangapsseumnida. illilgu anjeon senteo gujodaejang maeungyeongieyo. oneureun maeul daepi hullyeoni inneun narieyo. gachi hae bollaeyo?', vi: 'Chào cháu. Cô là Ma Eungyeong, đội trưởng cứu hộ của trạm an toàn 119. Hôm nay là ngày làng diễn tập sơ tán. Cháu làm cùng nhé?' },
      { learn: ['jaenan', 'jijin'] },
      { q: 'lp', w: 'jaenan' },
      { q: 'rp', w: 'jijin' },
      { s: 'npc', ko: '재난은 예고 없이 찾아와요. 특히 지진은 언제 일어날지 아무도 몰라요. 그래서 평소에 준비해야 해요.', rom: 'jaenaneun yego eopssi chajawayo. teuki jijineun eonje ireonaljji amudo mollayo. geuraeseo pyeongsoe junbihaeya haeyo.', vi: 'Thảm họa đến mà không báo trước. Nhất là động đất, không ai biết khi nào xảy ra. Vì vậy phải chuẩn bị từ lúc bình thường.' },
      { r: [['그럼 저는 무엇부터 준비하면 될까요?', 'geureom jeoneun mueotppunteo junbihamyeon doelkkayo?', 'Vậy cháu nên chuẩn bị gì trước ạ?'], ['네, 지진은 맛있는 음식이에요.', 'ne, jijineun masinneun eumsigieyo.', 'Vâng, động đất là món ăn ngon.', 'Vô lý: 지진 là động đất, không phải món ăn'], 'aniyo'], ok: [0], h: 'Hỏi vậy cháu nên chuẩn bị gì trước' },
      { learn: ['hullyeon', 'daepiso'] },
      { q: 'lp', w: 'hullyeon' },
      { q: 'rp', w: 'daepiso' },
      { gram: 'g_museopge' },
      { s: 'npc', w: 's_museopge' },
      { s: 'npc', ko: '흔들리는 동안에는 머리를 보호하면서 기다려야 해요. 그럼 흔들림이 멈춘 바로 다음에는 어떻게 해야 할까요?', rom: 'heundeullineun donganeneun meorireul bohohamyeonseo gidaryeoya haeyo. geureom heundeullimi meomchun baro daeumeneun eotteoke haeya halkkayo?', vi: 'Trong lúc rung lắc thì phải che đầu và chờ. Vậy ngay sau khi rung lắc dừng thì phải làm gì?' },
      { r: ['s_museopge2', ['흔들림이 멈췄기가 무섭게 계단으로 내려가서 넓은 곳으로 가야 해요.', 'heundeullimi meomchwotkkiga museopkke gyedaneuro naeryeogaseo neolbeun goseuro gaya haeyo.', '(sai)', 'Mẫu: gốc động từ + 기(가) 무섭게 (không chia quá khứ) → 멈추기가 무섭게'], ['흔들림이 멈추기가 무섭게 엘리베이터를 타야 해요.', 'heundeullimi meomchugiga museopkke ellibeiteoreul taya haeyo.', 'Rung lắc vừa dừng là phải đi thang máy ngay.', 'Nguy hiểm: sau động đất không được đi thang máy, phải đi cầu thang']], ok: [0], h: 'Nói: rung lắc vừa dừng là phải xuống ngay bằng cầu thang rồi ra chỗ rộng' },
      { learn: ['maenyueol', 'anjeonbulgamjeung'] },
      { q: 'lp', w: 'maenyueol' },
      { q: 'rp', w: 'anjeonbulgamjeung' },
      { s: 'npc', w: 's_hullyeon' },
      { s: 'npc', w: 's_bulgamjeung' },
      { gram: 'g_wajunge' },
      { s: 'npc', w: 's_wajunge' },
      { s: 'npc', ko: '몇 해 전 태풍이 왔을 때는 비가 앞이 안 보일 만큼 쏟아졌어요. 그래도 우리 대원들은 밤새 사람들을 구했어요. 한 문장으로 말해 볼래요?', rom: 'myeot hae jeon taepungi wasseul ttaeneun biga api an boil mankeum ssodajeosseoyo. geuraedo uri daewondeureun bamsae saramdeureul guhaesseoyo. han munjangeuro malhae bollaeyo?', vi: 'Mấy năm trước có bão, mưa trút đến mức không nhìn thấy phía trước. Thế mà các đội viên của cô vẫn cứu người suốt đêm. Cháu thử nói bằng một câu nhé?' },
      { r: ['s_wajunge2', ['비가 쏟아질 와중에도 대원들은 밤새 사람들을 구했어요.', 'biga ssodajil wajungedo daewondeureun bamsae saramdeureul guhaesseoyo.', '(sai)', 'Mẫu: -는 와중에 (động từ) → 쏟아지는 와중에도'], ['비가 그친 뒤에 대원들은 집에서 쉬었어요.', 'biga geuchin dwie daewondeureun jibeseo swieosseoyo.', 'Mưa tạnh rồi các đội viên nghỉ ở nhà.', 'Sai ý: cô nói các đội viên cứu người ngay trong lúc mưa']], ok: [0], h: 'Nói: ngay giữa lúc mưa như trút, các đội viên vẫn cứu người suốt đêm' },
      { learn: ['ijaemin', 'guhomulpum'] },
      { q: 'lp', w: 'ijaemin' },
      { q: 'rp', w: 'guhomulpum' },
      { s: 'npc', w: 's_ijaemin' },
      { learn: ['bokgu'] },
      { q: 'rp', w: 'bokgu' },
      { s: 'npc', ko: '무너진 집과 도로를 복구하는 데는 몇 달이 걸렸지만, 자원봉사자들이 매일 와 줘서 마을이 다시 살아났어요.', rom: 'muneojin jipkkwa dororeul bokkkuhaneun deneun myeot dari geollyeotjjiman, jawonbongsajadeuri maeil wa jwoseo maeuri dasi saranasseoyo.', vi: 'Khôi phục nhà cửa và đường sá bị sập mất mấy tháng, nhưng nhờ tình nguyện viên ngày nào cũng tới mà làng đã sống lại.' },
      { q: 'build', w: 's_museopge', tiles: ['지진', '경보가', '울리기가', '무섭게', '아이들은', '책상', '밑으로', '들어갔어요.'], extra: ['울렸기가'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[지진이 났을 때 이렇게 하세요]\n1. 흔들리는 동안: 책상 아래로 들어가 머리를 보호합니다.\n2. 흔들림이 멈추면: 가스와 전기를 끄고 문을 열어 둡니다.\n3. 나갈 때: 엘리베이터 대신 계단을 이용합니다.\n4. 밖에서는: 건물에서 떨어진 넓은 곳으로 갑니다.', ch: ['Khi ra ngoài phải đi cầu thang, không đi thang máy', 'Đang rung thì phải chạy ra ngay', 'Rung xong phải đóng chặt cửa', 'Ra ngoài thì đứng sát tòa nhà'], a: 0, vi: '엘리베이터 대신 계단을 이용합니다 = dùng cầu thang thay cho thang máy; 문을 열어 둡니다 = mở sẵn cửa; 건물에서 떨어진 = cách xa tòa nhà', pv: '[Khi có động đất hãy làm thế này] 1. Trong lúc rung: chui xuống gầm bàn, che đầu. 2. Khi rung dừng: tắt ga và điện, mở sẵn cửa. 3. Khi ra ngoài: dùng cầu thang thay cho thang máy. 4. Ở ngoài: đi tới chỗ rộng, cách xa các tòa nhà.' },
      { q: 'mc', ins: 'Nghe: người dân phải đi đâu?', audio: '긴급 안내입니다. 오늘 밤 태풍이 고흥 앞바다를 지나면서 바닷물이 크게 높아지겠습니다. 바닷가에 사는 주민들께서는 저녁 여섯 시까지 초등학교 체육관으로 대피해 주시기 바랍니다. 담요와 물은 그곳에 준비되어 있습니다.', ch: ['Nhà thể thao của trường tiểu học', 'Bến thuyền ngoài biển', 'Bệnh viện trong thành phố', 'Ga tàu gần nhất'], a: 0, vi: '초등학교 체육관으로 대피해 주시기 바랍니다 = xin hãy sơ tán đến nhà thể thao trường tiểu học', pv: 'Thông báo khẩn. Đêm nay bão đi qua vùng biển trước Goheung, nước biển sẽ dâng cao. Bà con sống ven biển xin hãy sơ tán đến nhà thể thao trường tiểu học trước sáu giờ tối. Chăn và nước đã được chuẩn bị sẵn ở đó.' },
      { q: 'type', w: 'jijin' },
      { q: 'dict', w: 'hullyeon' },
      { s: 'npc', ko: '오늘 훈련 아주 잘했어요. 위험할 때는 언제든지 119예요. 잊지 마세요.', rom: 'oneul hullyeon aju jalhaesseoyo. wiheomhal ttaeneun eonjedeunji illilguyeyo. itjji maseyo.', vi: 'Hôm nay cháu diễn tập rất tốt. Gặp nguy hiểm thì lúc nào cũng gọi 119. Đừng quên nhé.' },
      { r: [['네, 119 꼭 기억할게요. 고맙습니다!', 'ne, illilgu kkok gieokalgeyo. gomapsseumnida!', 'Vâng, cháu nhất định sẽ nhớ 119. Cảm ơn cô!'], ['아니요, 119는 버스 번호예요.', 'aniyo, illilguneun beoseu beonhoyeyo.', 'Không, 119 là số xe buýt.', 'Sai: 119 là số gọi cứu hỏa và cấp cứu'], 'aniyo'], ok: [0], h: 'Hứa nhất định sẽ nhớ 119 và cảm ơn cô' }
    ]
  },
  edusystem: {
    npc: 'teachergeum',
    steps: [
      { s: 'npc', ko: '안녕! 바닷가 분교에 온 걸 환영해요. 나는 여기서 아이들 다섯 명을 가르치는 교사 금하늘이에요. 전교생이 다섯 명이라서 다 가족 같아요.', rom: 'annyeong! badatkka bungyoe on geol hwanyeonghaeyo. naneun yeogiseo aideul daseot myeongeul gareuchineun gyosa geumhaneurieyo. jeongyosaengi daseot myeongiraseo da gajok gatayo.', vi: 'Chào em! Chào mừng em đến phân hiệu ven biển. Thầy là Geum Haneul, giáo viên dạy năm em nhỏ ở đây. Cả trường có năm học sinh nên ai cũng như người nhà.' },
      { learn: ['gonggyoyuk', 'sagyoyuk'] },
      { q: 'lp', w: 'gonggyoyuk' },
      { q: 'rp', w: 'sagyoyuk' },
      { s: 'npc', w: 's_gonggyoyuk' },
      { r: [['그래서 섬에도 학교가 있어야 하는군요!', 'geuraeseo seomedo hakkyoga isseoya haneungunyo!', 'Vì thế mà ở đảo cũng phải có trường học nhỉ!'], ['네, 공교육은 공을 차는 운동이에요.', 'ne, gonggyoyugeun gongeul chaneun undongieyo.', 'Vâng, giáo dục công là môn đá bóng.', 'Sai: 공 ở đây là 公 (công), không phải quả bóng'], 'aniyo'], ok: [0], h: 'Nói vì thế mà ở đảo cũng phải có trường học' },
      { learn: ['ipsi', 'gyoyukgyeokcha'] },
      { q: 'lp', w: 'ipsi' },
      { q: 'rp', w: 'gyoyukgyeokcha' },
      { s: 'npc', ko: '도시 학생들은 입시 준비로 밤늦게까지 학원에 다녀요. 그래서 도시와 시골의 교육 격차가 크다고 걱정하는 사람이 많아요.', rom: 'dosi haksaengdeureun ipssi junbiro bamneutkkekkaji hagwone danyeoyo. geuraeseo dosiwa sigorui gyoyuk gyeokchaga keudago geokjjeonghaneun sarami manayo.', vi: 'Học sinh thành phố đi học thêm đến khuya để luyện thi. Vì thế nhiều người lo chênh lệch giáo dục giữa thành phố và nông thôn quá lớn.' },
      { gram: 'g_gosahago' },
      { s: 'npc', w: 's_gosahago' },
      { s: 'npc', ko: '그래도 바다와 별이 우리 교실이에요. 학생이 다닌 학교는 어땠어요?', rom: 'geuraedo badawa byeori uri gyosirieyo. haksaengi danin hakkyoneun eottaesseoyo?', vi: 'Nhưng bù lại biển và sao trời là lớp học của thầy trò. Trường em từng học thì thế nào?' },
      { r: ['s_gosahago2', ['제가 다닌 시골 학교는 컴퓨터를 고사하고 책상도 모자랐어요.', 'jega danin sigol hakkyoneun keompyuteoreul gosahago chaekssangdo mojarasseoyo.', '(sai)', 'Mẫu: N은/는 고사하고 → 컴퓨터는 고사하고'], ['제가 다닌 시골 학교는 컴퓨터는 고사하고 책상도 아주 많았어요.', 'jega danin sigol hakkyoneun keompyuteoneun gosahago chaekssangdo aju manasseoyo.', 'Trường quê em học, đừng nói máy tính, bàn học cũng rất nhiều.', 'Mâu thuẫn: vế sau 고사하고 phải là điều thiếu, không có']], ok: [0], h: 'Kể: trường quê em, đừng nói máy tính, đến bàn học còn thiếu' },
      { learn: ['jujipsik', 'toron'] },
      { q: 'lp', w: 'jujipsik' },
      { q: 'rp', w: 'toron' },
      { s: 'npc', w: 's_jujipsik' },
      { learn: ['pyegyo'] },
      { q: 'rp', w: 'pyegyo' },
      { s: 'npc', ko: '학생이 자꾸 줄어서 이 학교도 폐교될 뻔했어요. 그때 마을 어르신들이 학교를 지키자고 나섰어요.', rom: 'haksaengi jakku jureoseo i hakkyodo pyegyodoel ppeonhaesseoyo. geuttae maeul eoreusindeuri hakkyoreul jikijago naseosseoyo.', vi: 'Học sinh cứ ít dần nên trường này cũng suýt bị đóng cửa. Lúc đó các cụ trong làng đã đứng ra kêu gọi giữ trường.' },
      { gram: 'g_ryeoya' },
      { s: 'npc', w: 's_ryeoya' },
      { s: 'npc', ko: '지난 졸업식에는 졸업생이 단 한 명이었는데 온 마을 사람이 와서 함께 울고 웃었어요. 학생이라면 그런 날을 잊을 수 있겠어요?', rom: 'jinan joreopssigeneun joreopssaengi dan han myeongieonneunde on maeul sarami waseo hamkke ulgo useosseoyo. haksaengiramyeon geureon nareul ijeul su itkkesseoyo?', vi: 'Lễ tốt nghiệp vừa rồi chỉ có đúng một em tốt nghiệp, vậy mà cả làng tới, cùng khóc cùng cười. Nếu là em thì em có quên được ngày như thế không?' },
      { r: ['s_ryeoya2', ['아니요, 그런 날은 잊으러야 잊을 수가 없을 거예요.', 'aniyo, geureon nareun ijeureoya ijeul suga eopseul geoyeyo.', '(sai)', 'Mẫu: -(으)려야 -(으)ㄹ 수(가) 없다 → 잊으려야'], ['네, 그런 날은 잊으려야 잊을 수가 없으니까 벌써 잊었어요.', 'ne, geureon nareun ijeuryeoya ijeul suga eopseunikka beolsseo ijeosseoyo.', 'Vâng, ngày ấy muốn quên cũng không quên được nên em quên rồi.', 'Mâu thuẫn: không quên được mà lại quên rồi']], ok: [0], h: 'Nói không, ngày như thế muốn quên cũng không quên được' },
      { learn: ['jeokseong', 'jillo'] },
      { q: 'lp', w: 'jeokseong' },
      { q: 'rp', w: 'jillo' },
      { s: 'npc', w: 's_jillo' },
      { q: 'build', w: 's_ryeoya', tiles: ['아이들', '웃음소리를', '들으면', '이', '학교를', '떠나려야', '떠날', '수가', '없어요.'], extra: ['떠나러야'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '[바닷가 분교 봄 학기 알림]\n· 월요일: 도시 학교와 함께하는 인터넷 토론 수업\n· 수요일: 갯벌에서 배우는 과학 시간\n· 금요일: 우주센터 연구원과 만나는 진로 교실\n· 점심은 마을 식당에서 무료로 준비합니다.', ch: ['Thứ Sáu gặp nhà nghiên cứu để tìm hiểu hướng nghiệp', 'Học sinh phải trả tiền ăn trưa', 'Thứ Tư học trên mạng cả ngày', 'Thứ Hai trường nghỉ'], a: 0, vi: '우주센터 연구원과 만나는 진로 교실 = lớp hướng nghiệp gặp nhà nghiên cứu ở trung tâm vũ trụ; 무료로 = miễn phí', pv: '[Thông báo học kỳ xuân của phân hiệu ven biển] Thứ Hai: giờ thảo luận qua mạng cùng trường thành phố. Thứ Tư: giờ khoa học ngoài bãi bùn. Thứ Sáu: lớp hướng nghiệp gặp nhà nghiên cứu của trung tâm vũ trụ. Bữa trưa do quán ăn trong làng chuẩn bị miễn phí.' },
      { q: 'mc', ins: 'Nghe: vì sao người nói chuyển con về trường quê?', audio: '우리 가족은 작년에 서울에서 이곳으로 이사 왔어요. 도시에서는 아이가 학원을 네 군데나 다녀서 늘 피곤해했어요. 여기서는 학교가 끝나면 친구들과 바다에서 놀아요. 성적은 잘 모르겠지만 아이가 자주 웃게 돼서 정말 잘한 것 같아요.', ch: ['Vì ở thành phố con học thêm quá nhiều nên luôn mệt', 'Vì con muốn thi vào trường nổi tiếng', 'Vì trường thành phố đóng cửa', 'Vì học phí ở quê đắt hơn'], a: 0, vi: '학원을 네 군데나 다녀서 늘 피곤해했어요 = đi học thêm tới bốn chỗ nên lúc nào cũng mệt', pv: 'Năm ngoái gia đình tôi chuyển từ Seoul về đây. Ở thành phố, con tôi đi học thêm tới bốn chỗ nên lúc nào cũng mệt. Ở đây tan học là cháu chơi ngoài biển với bạn. Điểm số thì tôi không rõ, nhưng con hay cười hơn nên tôi thấy mình đã quyết định đúng.' },
      { q: 'type', w: 'toron' },
      { q: 'dict', w: 'jillo' },
      { s: 'npc', ko: '학교가 작다고 꿈까지 작은 건 아니에요. 우리 반 한 아이는 우주 비행사가 되고 싶대요.', rom: 'hakkyoga jaktago kkumkkaji jageun geon anieyo. uri ban han aineun uju bihaengsaga doego siptaeyo.', vi: 'Trường nhỏ không có nghĩa là ước mơ cũng nhỏ. Lớp thầy có một em bảo muốn làm phi hành gia đấy.' },
      { r: [['그 꿈이 꼭 이루어지면 좋겠어요!', 'geu kkumi kkok irueojimyeon jokesseoyo!', 'Em mong ước mơ đó nhất định thành hiện thực!'], ['아니요, 꿈은 문구점에서 팔아요.', 'aniyo, kkumeun mungujeomeseo parayo.', 'Không, ước mơ bán ở tiệm văn phòng phẩm.', 'Vô lý: ước mơ không bán ở tiệm'], 'aniyo'], ok: [0], h: 'Chúc ước mơ đó nhất định thành hiện thực' }
    ]
  }
});

Object.assign(GRAMMAR, {
  g_apdugo: {
    r: 'goheung', title: 'N을/를 앞두고', mean: 'sắp đến N, trước thềm N',
    rows: [['발사를 사흘 앞두고 밤을 새우며 점검해요', 'balssareul saheul apttugo bameul saeumyeo jeomgeomhaeyo', 'Còn ba ngày nữa là phóng nên thức đêm kiểm tra'], ['시험을 앞두고 잠을 못 잤어요', 'siheomeul apttugo jameul mot jasseoyo', 'Mất ngủ trước ngày thi'], ['설날을 앞두고 시장이 아주 붐벼요', 'seollareul apttugo sijangi aju bumbyeoyo', 'Sắp đến Tết nên chợ rất đông'], ['졸업을 앞두고 진로를 고민하고 있어요', 'joreobeul apttugo jilloreul gominhago isseoyo', 'Sắp tốt nghiệp nên đang băn khoăn về hướng đi'], ['결혼식을 한 달 앞두고 있어요', 'gyeolhonsigeul han dal apttugo isseoyo', 'Còn một tháng nữa là đến lễ cưới']],
    text: 'Nói một việc quan trọng sắp diễn ra và tình hình ngay trước việc đó, như "sắp đến …, trước thềm …". Đặt sau danh từ: N을/를 앞두고. Muốn nói còn bao lâu thì chen thời gian vào giữa: 발사를 사흘 앞두고 (còn ba ngày nữa là phóng). Cuối câu dùng N을/를 앞두고 있다; trước danh từ dùng N을/를 앞둔 N (시험을 앞둔 학생 = học sinh sắp thi). Hay gặp trong tin tức. 앞두다 nghĩa gốc là "để ở phía trước".',
    drill: [
      { ins: 'Chọn từ đúng', ko: '중요한 경기를 (  ) 선수들이 열심히 연습하고 있어요.', ch: ['앞두고', '힘입어', '고사하고', '무섭게'], a: 0, vi: 'Sắp đến trận đấu quan trọng → 경기를 앞두고', pv: 'Các cầu thủ đang chăm chỉ luyện tập (  ) trận đấu quan trọng.', chv: ['trước thềm', 'nhờ có', 'đừng nói đến', 'ngay khi vừa'] },
      { ins: '“Sắp cưới nên hai người rất bận” nói thế nào?', ch: ['결혼을 앞두고 두 사람은 아주 바빠요.', '결혼에 앞두고 두 사람은 아주 바빠요.', '결혼을 끝내고 두 사람은 아주 바빠요.', '결혼은 고사하고 두 사람은 아주 바빠요.'], a: 0, vi: 'N을/를 앞두고', chv: ['Sắp cưới nên hai người rất bận.', 'sai: phải là 결혼을 앞두고', 'Cưới xong rồi hai người rất bận (sai ý)', '"đừng nói đến cưới" (sai ý)'] }
    ]
  },
  g_himibeo: {
    r: 'goheung', title: 'N에 힘입어', mean: 'nhờ (sự giúp sức, ủng hộ của) N mà … (kết quả tốt)',
    rows: [['국민들의 응원에 힘입어 마침내 성공했어요', 'gungmindeurui eungwone himibeo machimnae seonggonghaesseoyo', 'Nhờ sự cổ vũ của người dân mà cuối cùng đã thành công'], ['부모님의 격려에 힘입어 계속 공부해요', 'bumonimui gyeongnyeoe himibeo gyesok gongbuhaeyo', 'Nhờ bố mẹ động viên mà tiếp tục học'], ['한류의 인기에 힘입어 관광객이 늘었어요', 'hallyuui inkkie himibeo gwangwanggaegi neureosseoyo', 'Nhờ làn sóng Hàn Quốc được ưa chuộng mà khách du lịch tăng'], ['기술 발전에 힘입어 생활이 편리해졌어요', 'gisul baljjeone himibeo saenghwari pyeollihaejeosseoyo', 'Nhờ công nghệ phát triển mà cuộc sống tiện lợi hơn'], ['독자들의 사랑에 힘입어 책이 다시 나왔어요', 'dokjjadeurui sarange himibeo chaegi dasi nawasseoyo', 'Nhờ độc giả yêu mến mà cuốn sách được in lại']],
    text: 'Nói nhờ được tiếp sức từ N (sự ủng hộ, cổ vũ, độ yêu thích, sự phát triển…) mà có kết quả tốt ở vế sau. Đặt sau danh từ: N에 힘입어. Trước danh từ dùng N에 힘입은 N. Vế sau là kết quả tích cực, không dùng cho kết quả xấu (kết quả xấu dùng N 탓에, N(으)로 말미암아). Trang trọng hơn N 덕분에, hay gặp trong tin tức, bài phát biểu. 힘입다 = 힘 (sức) + 입다 (nhận được, chịu).',
    drill: [
      { ins: 'Chọn từ đúng', ko: '많은 분들의 관심(  ) 전시회를 일주일 더 하기로 했어요.', ch: ['에 힘입어', '을 앞두고', '은 고사하고', '이기가 무섭게'], a: 0, vi: 'Nhờ được nhiều người quan tâm → 관심에 힘입어', pv: '(  ) sự quan tâm của nhiều người, chúng tôi quyết định mở triển lãm thêm một tuần.', chv: ['nhờ có', 'trước thềm', 'đừng nói đến', 'ngay khi vừa'] },
      { ins: '“Nhờ bạn bè giúp đỡ mà tôi khởi nghiệp thành công” nói thế nào?', ch: ['친구들의 도움에 힘입어 창업에 성공했어요.', '친구들의 도움에 힘입어 창업에 실패했어요.', '친구들의 도움은 고사하고 창업에 성공했어요.', '친구들의 도움을 앞두고 창업에 성공했어요.'], a: 0, vi: 'N에 힘입어 + kết quả tốt', chv: ['Nhờ bạn bè giúp đỡ mà tôi khởi nghiệp thành công.', 'Nhờ giúp đỡ mà thất bại (mâu thuẫn)', '"đừng nói đến giúp đỡ" (sai ý)', '"trước thềm giúp đỡ" (sai ý)'] }
    ]
  },
  g_yeoji: {
    r: 'goheung', title: '-(으)ㄹ 여지가 있다 / 없다', mean: 'còn / không còn khả năng, chỗ để …',
    rows: [['인공지능의 대답에는 틀릴 여지가 있어요', 'ingongjineungui daedabeneun teullil yeojiga isseoyo', 'Câu trả lời của AI vẫn có khả năng sai'], ['이 계획은 아직 고칠 여지가 있어요', 'i gyehoegeun ajik gochil yeojiga isseoyo', 'Kế hoạch này vẫn còn chỗ để sửa'], ['의심할 여지가 없어요', 'uisimhal yeojiga eopseoyo', 'Không còn gì để nghi ngờ'], ['그 말은 오해할 여지가 많아요', 'geu mareun ohaehal yeojiga manayo', 'Câu đó dễ gây hiểu lầm'], ['시간이 없어서 선택할 여지가 없었어요', 'sigani eopseoseo seontaekal yeojiga eopseosseoyo', 'Không có thời gian nên không có chỗ để lựa chọn']],
    text: 'Nói còn hay không còn khả năng, chỗ trống để một việc xảy ra. Gắn -(으)ㄹ 여지가 vào gốc động từ: gốc có patchim dùng -을 여지 (믿을 여지), không có patchim dùng -ㄹ 여지 (틀릴 여지, 의심할 여지). Theo sau là 있다, 없다, 많다, 남아 있다. Cũng dùng với danh từ: 개선의 여지 (chỗ để cải thiện). 의심할 여지가 없다 là cụm rất hay dùng, nghĩa là "chắc chắn". 여지 nghĩa gốc là "phần đất còn thừa".',
    drill: [
      { ins: 'Chọn từ đúng', ko: '두 사람의 생각이 비슷해서 합의할 (  ) 있어요.', ch: ['여지가', '와중에', '무섭게', '앞두고'], a: 0, vi: 'Còn khả năng đạt thỏa thuận → 합의할 여지가 있어요', pv: 'Hai người nghĩ giống nhau nên vẫn còn (  ) thỏa thuận.', chv: ['chỗ, khả năng để', 'giữa lúc', 'ngay khi vừa', 'trước thềm'] },
      { ins: '“Không còn gì để nghi ngờ” nói thế nào?', ch: ['의심할 여지가 없어요.', '의심하는 여지가 없어요.', '의심할 여지가 많아요.', '의심할뿐더러 없어요.'], a: 0, vi: '-(으)ㄹ 여지가 없다', chv: ['Không còn gì để nghi ngờ.', 'sai: phải là 의심할', 'Có nhiều chỗ đáng ngờ (ngược ý)', 'sai ngữ pháp'] }
    ]
  },
  g_ppundeoreo: {
    r: 'goheung', title: '-(으)ㄹ뿐더러', mean: 'không những … mà còn …',
    rows: [['인공지능은 번역을 도와줄뿐더러 발음도 고쳐 줘요', 'ingongjineungeun beonyeogeul dowajulppundeoreo bareumdo gochyeo jwoyo', 'AI không những giúp dịch mà còn sửa phát âm'], ['시간을 아껴 줄뿐더러 생각도 정리해 줘요', 'siganeul akkyeo julppundeoreo saenggakdo jeongnihae jwoyo', 'Không những tiết kiệm thời gian mà còn sắp xếp suy nghĩ'], ['이 방은 넓을뿐더러 햇빛도 잘 들어요', 'i bangeun neolbeulppundeoreo haetppitdo jal deureoyo', 'Phòng này không những rộng mà nắng còn vào nhiều'], ['그 식당은 비쌀뿐더러 맛도 없어요', 'geu sikttangeun bissalppundeoreo matdo eopseoyo', 'Quán đó không những đắt mà còn không ngon'], ['그는 좋은 선생님일뿐더러 좋은 친구예요', 'geuneun joeun seonsaengnimilppundeoreo joeun chinguyeyo', 'Anh ấy không chỉ là thầy giáo tốt mà còn là bạn tốt']],
    text: 'Nêu một điều rồi thêm một điều nữa cùng chiều (cùng tốt hoặc cùng xấu), như "không những … mà còn …". Gắn -(으)ㄹ뿐더러 vào gốc từ: gốc có patchim dùng -을뿐더러 (넓을뿐더러), không có patchim dùng -ㄹ뿐더러 (비쌀뿐더러); việc đã qua dùng -았/었을뿐더러; danh từ dùng N일뿐더러. Vế sau hay có 도. Nghĩa giống -(으)ㄹ 뿐만 아니라 nhưng dùng nhiều hơn trong văn viết. Viết liền -ㄹ뿐더러, không tách.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '지하철은 (  ) 길도 안 막혀요.', ch: ['빠를뿐더러', '빠르기가 무섭게', '빠르려야', '빠른 와중에'], a: 0, vi: 'Không những nhanh mà còn không tắc đường → 빠를뿐더러', pv: 'Tàu điện ngầm (  ) đường cũng không tắc.', chv: ['không những nhanh mà', 'vừa nhanh là', 'muốn nhanh cũng', 'giữa lúc nhanh'] },
      { ins: '“Người đó không những hát hay mà nhảy cũng giỏi” nói thế nào?', ch: ['그 사람은 노래를 잘할뿐더러 춤도 잘 춰요.', '그 사람은 노래를 잘하는뿐더러 춤도 잘 춰요.', '그 사람은 노래를 잘할뿐더러 춤은 전혀 못 춰요.', '그 사람은 노래를 앞두고 춤도 잘 춰요.'], a: 0, vi: '-(으)ㄹ뿐더러 + N도', chv: ['Người đó không những hát hay mà nhảy cũng giỏi.', 'sai: phải là 잘할뿐더러', 'Không những hát hay mà nhảy lại dở (trái chiều)', '"trước thềm bài hát" (sai ý)'] }
    ]
  },
  g_museopge: {
    r: 'goheung', title: '-기(가) 무섭게', mean: 'vừa … là … ngay lập tức',
    rows: [['경보가 울리기가 무섭게 책상 밑으로 들어갔어요', 'gyeongboga ulligiga museopkke chaekssang miteuro deureogasseoyo', 'Còi vừa kêu là chui ngay xuống gầm bàn'], ['흔들림이 멈추기가 무섭게 밖으로 나왔어요', 'heundeullimi meomchugiga museopkke bakkeuro nawasseoyo', 'Rung lắc vừa dừng là ra ngoài ngay'], ['수업이 끝나기가 무섭게 식당으로 뛰어갔어요', 'sueobi kkeunnagiga museopkke sikttangeuro ttwieogasseoyo', 'Vừa tan học là chạy ngay đến nhà ăn'], ['빵이 나오기가 무섭게 다 팔려요', 'ppangi naogiga museopkke da pallyeoyo', 'Bánh vừa ra lò là bán hết ngay'], ['눕기가 무섭게 잠들었어요', 'nupkkiga museopkke jamdeureosseoyo', 'Vừa nằm xuống là ngủ ngay']],
    text: 'Nhấn mạnh việc ở vế sau xảy ra ngay lập tức sau vế trước, nhanh đến mức đáng ngạc nhiên. Gắn -기(가) 무섭게 vào gốc động từ (울리기가 무섭게, 눕기가 무섭게); không chia quá khứ ở vế trước. Không dùng với tính từ. Mạnh hơn -자마자; cũng nói -기가 바쁘게. 무섭게 ở đây không có nghĩa "sợ" mà là "nhanh ghê gớm". Vế sau thường là việc đã xảy ra hoặc lặp lại, ít dùng cho câu ra lệnh, rủ rê (-(으)세요, -(으)ㅂ시다).',
    drill: [
      { ins: 'Chọn từ đúng', ko: '아이는 집에 (  ) 가방을 던지고 놀러 나갔어요.', ch: ['오기가 무섭게', '오려야', '올뿐더러', '올 여지가'], a: 0, vi: 'Vừa về nhà là quăng cặp đi chơi ngay → 오기가 무섭게', pv: 'Đứa bé (  ) nhà là quăng cặp rồi đi chơi.', chv: ['vừa về đến', 'muốn về cũng', 'không những về', 'khả năng về'] },
      { ins: '“Vừa nằm xuống là tôi ngủ ngay” nói thế nào?', ch: ['눕기가 무섭게 잠들었어요.', '누웠기가 무섭게 잠들었어요.', '눕기가 무섭게 세 시간 뒤에 잠들었어요.', '누울뿐더러 잠들었어요.'], a: 0, vi: 'Gốc động từ + 기가 무섭게', chv: ['Vừa nằm xuống là tôi ngủ ngay.', 'sai: không chia quá khứ', 'Vừa nằm là ba tiếng sau mới ngủ (mâu thuẫn)', '"không những nằm" (sai ý)'] }
    ]
  },
  g_wajunge: {
    r: 'goheung', title: '-(으)ㄴ/는 와중에', mean: 'ngay giữa lúc … (rối ren, bận rộn)',
    rows: [['정신없는 와중에도 어르신을 먼저 모셨어요', 'jeongsineomneun wajungedo eoreusineul meonjeo mosyeosseoyo', 'Giữa lúc rối ren vẫn đưa các cụ đi trước'], ['비가 쏟아지는 와중에도 사람들을 구했어요', 'biga ssodajineun wajungedo saramdeureul guhaesseoyo', 'Giữa lúc mưa trút vẫn cứu người'], ['바쁜 와중에 와 줘서 고마워요', 'bappeun wajunge wa jwoseo gomawoyo', 'Cảm ơn bạn đã đến giữa lúc bận rộn'], ['싸우는 와중에 전화가 왔어요', 'ssauneun wajunge jeonhwaga wasseoyo', 'Giữa lúc đang cãi nhau thì có điện thoại'], ['이사하는 와중에 지갑을 잃어버렸어요', 'isahaneun wajunge jigabeul ireobeoryeosseoyo', 'Giữa lúc chuyển nhà thì bị mất ví']],
    text: 'Nói một việc xảy ra ngay giữa lúc tình hình đang rối ren, bận rộn, khó khăn. Động từ và 있다/없다 dùng -는 와중에 (쏟아지는 와중에, 정신없는 와중에); tính từ dùng -(으)ㄴ 와중에 (바쁜 와중에); danh từ dùng N 와중에 (전쟁 와중에). Thêm 도 thành -는 와중에도 để nhấn mạnh "ngay cả giữa lúc … vẫn". 와중 nghĩa gốc là "trong xoáy nước", nên chỉ dùng cho tình huống hỗn loạn; lúc bình thường dùng -는 중에, -는 동안.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '모두가 이사 준비로 (  ) 형은 낮잠만 잤어요.', ch: ['바쁜 와중에도', '바쁘기가 무섭게', '바쁠 여지가', '바쁘려야'], a: 0, vi: 'Ngay giữa lúc bận rộn → 바쁜 와중에도', pv: '(  ) vì chuẩn bị chuyển nhà mà anh trai chỉ ngủ trưa.', chv: ['ngay giữa lúc mọi người bận', 'vừa bận là', 'khả năng bận', 'muốn bận cũng'] },
      { ins: '“Giữa lúc mưa như trút, trận đấu vẫn tiếp tục” nói thế nào?', ch: ['비가 쏟아지는 와중에도 경기는 계속됐어요.', '비가 쏟아질 와중에도 경기는 계속됐어요.', '비가 쏟아지기가 무섭게 경기는 멈췄어요.', '비는 고사하고 경기는 계속됐어요.'], a: 0, vi: 'Động từ + 는 와중에도', chv: ['Giữa lúc mưa như trút, trận đấu vẫn tiếp tục.', 'sai: phải là 쏟아지는', 'Mưa vừa trút là trận đấu dừng ngay (sai ý)', '"đừng nói đến mưa" (sai ý)'] }
    ]
  },
  g_gosahago: {
    r: 'goheung', title: 'N은/는 고사하고', mean: 'đừng nói đến N, ngay cả … cũng (không) …',
    rows: [['학원은 고사하고 문구점도 하나 없어요', 'hagwoneun gosahago mungujeomdo hana eopseoyo', 'Đừng nói trung tâm học thêm, đến tiệm văn phòng phẩm cũng không có'], ['컴퓨터는 고사하고 책상도 모자랐어요', 'keompyuteoneun gosahago chaekssangdo mojarasseoyo', 'Đừng nói máy tính, đến bàn học còn thiếu'], ['밥은 고사하고 물도 못 마셨어요', 'babeun gosahago muldo mot masyeosseoyo', 'Đừng nói cơm, đến nước cũng chưa được uống'], ['여행은 고사하고 하루도 못 쉬었어요', 'yeohaengeun gosahago harudo mot swieosseoyo', 'Đừng nói đi du lịch, nghỉ một ngày cũng không được'], ['칭찬은 고사하고 야단만 맞았어요', 'chingchaneun gosahago yadanman majasseoyo', 'Đừng nói được khen, chỉ toàn bị mắng']],
    text: 'Nói điều ở N thì khỏi cần bàn, vì ngay cả điều dễ hơn, nhỏ hơn ở vế sau cũng không được. Đặt sau danh từ: N은/는 고사하고; động từ đổi thành -기는 고사하고 (쉬기는 고사하고). Vế sau hay có N도, N조차, N만 và mang nghĩa phủ định hoặc không tốt. Gần nghĩa với N은/는커녕 nhưng trang trọng hơn một chút. 고사하다 ở đây nghĩa là "để sang một bên, khỏi nói".',
    drill: [
      { ins: 'Chọn từ đúng', ko: '너무 바빠서 점심(  ) 커피 한 잔도 못 마셨어요.', ch: ['은 고사하고', '에 힘입어', '을 앞두고', '일뿐더러'], a: 0, vi: 'Đừng nói bữa trưa, một ly cà phê cũng chưa uống → 점심은 고사하고', pv: 'Bận quá nên (  ) bữa trưa, một ly cà phê tôi cũng chưa uống được.', chv: ['đừng nói đến', 'nhờ có', 'trước thềm', 'không những là'] },
      { ins: '“Đừng nói tiết kiệm, đến tiền thuê nhà cũng khó mà trả” nói thế nào?', ch: ['저축은 고사하고 월세 내기도 힘들어요.', '저축을 고사하고 월세 내기도 힘들어요.', '저축은 고사하고 월세도 넉넉하게 내요.', '저축에 힘입어 월세 내기도 힘들어요.'], a: 0, vi: 'N은/는 고사하고 + N도 (phủ định)', chv: ['Đừng nói tiết kiệm, đến tiền thuê nhà cũng khó mà trả.', 'sai: phải là 저축은', 'Đừng nói tiết kiệm mà lại trả tiền nhà dư dả (mâu thuẫn)', '"nhờ tiết kiệm mà khó trả" (vô lý)'] }
    ]
  },
  g_ryeoya: {
    r: 'goheung', title: '-(으)려야 -(으)ㄹ 수(가) 없다', mean: 'muốn … cũng không … được',
    rows: [['이 학교를 떠나려야 떠날 수가 없어요', 'i hakkyoreul tteonaryeoya tteonal suga eopseoyo', 'Muốn rời ngôi trường này cũng không rời được'], ['그날은 잊으려야 잊을 수가 없어요', 'geunareun ijeuryeoya ijeul suga eopseoyo', 'Ngày ấy muốn quên cũng không quên được'], ['바빠서 쉬려야 쉴 수가 없어요', 'bappaseo swiryeoya swil suga eopseoyo', 'Bận quá muốn nghỉ cũng không nghỉ được'], ['너무 매워서 먹으려야 먹을 수가 없어요', 'neomu maewoseo meogeuryeoya meogeul suga eopseoyo', 'Cay quá muốn ăn cũng không ăn được'], ['하도 시끄러워서 자려야 잘 수가 없었어요', 'hado sikkeureowoseo jaryeoya jal suga eopseosseoyo', 'Ồn quá muốn ngủ cũng không ngủ được']],
    text: 'Nói dù có ý định làm cũng không thể làm được, như "muốn … cũng không … được". Lặp lại cùng một động từ: gốc động từ + (으)려야 + (으)ㄹ 수(가) 없다. Gốc có patchim dùng -으려야 … -을 수 없다 (잊으려야 잊을 수 없다), không có patchim dùng -려야 … -ㄹ 수 없다 (떠나려야 떠날 수 없다). 려야 là dạng rút gọn của -려고 하여야. Người Hàn hay nói nhầm thành -ㄹ래야 (잊을래야), dạng đúng chính tả là -(으)려야.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '이 노래는 너무 유명해서 (  ) 모를 수가 없어요.', ch: ['모르려야', '모를뿐더러', '모르기가 무섭게', '모르는 와중에'], a: 0, vi: 'Muốn không biết cũng không được → 모르려야 모를 수가 없어요', pv: 'Bài hát này nổi tiếng quá, (  ) cũng không thể không biết.', chv: ['muốn không biết', 'không những không biết', 'vừa không biết là', 'giữa lúc không biết'] },
      { ins: '“Bận quá, muốn nghỉ cũng không nghỉ được” nói thế nào?', ch: ['너무 바빠서 쉬려야 쉴 수가 없어요.', '너무 바빠서 쉬러야 쉴 수가 없어요.', '너무 바빠서 쉬려야 쉴 수가 있어요.', '너무 바빠서 쉬기가 무섭게 쉬어요.'], a: 0, vi: '-(으)려야 -(으)ㄹ 수가 없다', chv: ['Bận quá, muốn nghỉ cũng không nghỉ được.', 'sai: phải là 쉬려야', 'sai: phải kết thúc bằng 없어요', '"vừa nghỉ là nghỉ" (vô lý)'] }
    ]
  }
});

TESTS.goheung = [
  { sec: 'nghe', audio: '요즘 왜 이렇게 늦게까지 회사에 있어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['중요한 발표를 앞두고 준비할 게 많아서요.', '회사가 역 앞에 있어요.', '저는 아침을 안 먹어요.', '늦잠을 자고 싶어요.'], a: 0, vi: 'Hỏi vì sao dạo này ở công ty muộn → N을/를 앞두고.', pv: 'Sao dạo này bạn ở công ty muộn vậy?', chv: ['Vì sắp có buổi thuyết trình quan trọng nên nhiều thứ phải chuẩn bị.', 'Công ty ở trước ga.', 'Tôi không ăn sáng.', 'Tôi muốn ngủ nướng.'] },
  { sec: 'nghe', audio: '새로 나온 빵이 벌써 다 팔렸어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['네, 나오기가 무섭게 다 팔렸어요.', '네, 빵은 밀가루로 만들어요.', '아니요, 저는 밥을 좋아해요.', '빵집은 여덟 시에 열어요.'], a: 0, vi: 'Hỏi bánh mới đã bán hết rồi à → -기가 무섭게.', pv: 'Bánh mới ra đã bán hết rồi sao?', chv: ['Vâng, vừa ra lò là bán hết ngay.', 'Vâng, bánh mì làm từ bột mì.', 'Không, tôi thích cơm.', 'Tiệm bánh mở lúc tám giờ.'] },
  { sec: 'nghe', audio: '주말에 여행은 잘 다녀왔어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['여행은 고사하고 집에서 쉬지도 못했어요.', '여행 가방이 커요.', '주말은 토요일과 일요일이에요.', '비행기가 빨라요.'], a: 0, vi: 'Hỏi cuối tuần đi du lịch vui không → N은/는 고사하고.', pv: 'Cuối tuần bạn đi du lịch vui chứ?', chv: ['Đừng nói du lịch, nghỉ ở nhà tôi còn không được.', 'Vali du lịch to.', 'Cuối tuần là thứ Bảy và Chủ nhật.', 'Máy bay nhanh.'] },
  { sec: 'nghe', audio: '그 사람 말을 정말 믿어도 될까요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['네, 증거가 있으니까 의심할 여지가 없어요.', '네, 그 사람은 키가 커요.', '저는 말을 타 봤어요.', '아니요, 오늘은 안 추워요.'], a: 0, vi: 'Hỏi có tin được không → -(으)ㄹ 여지가 없다. (말 vừa là "lời nói" vừa là "ngựa")', pv: 'Có thật sự tin lời người đó được không?', chv: ['Được, có bằng chứng nên không còn gì để nghi ngờ.', 'Vâng, người đó cao.', 'Tôi đã từng cưỡi ngựa.', 'Không, hôm nay không lạnh.'] },
  { sec: 'nghe', audio: '우주센터에서 알려 드립니다. 오늘 오후 네 시로 예정되었던 발사가 높은 곳에서 부는 강한 바람 때문에 내일 같은 시각으로 미뤄졌습니다. 전망대 입장을 신청하신 분은 내일 그대로 오시면 됩니다. 내일 오실 수 없는 분은 오늘 저녁까지 전화로 취소해 주시기 바랍니다.', ins: 'Thông báo nói gì?', ch: ['Vụ phóng dời sang bốn giờ chiều mai', 'Vụ phóng bị hủy hẳn', 'Phải đăng ký đài quan sát lại từ đầu', 'Vụ phóng dời sang sáng nay'], a: 0, vi: '내일 같은 시각으로 미뤄졌습니다 = dời sang cùng giờ ngày mai; 내일 그대로 오시면 됩니다 = mai cứ thế đến là được', pv: 'Trung tâm vũ trụ xin thông báo. Vụ phóng dự kiến lúc bốn giờ chiều nay đã dời sang cùng giờ ngày mai vì gió mạnh ở trên cao. Quý vị đã đăng ký vào đài quan sát thì ngày mai cứ đến là được. Quý vị nào mai không đến được, xin gọi điện hủy trước tối nay.' },
  { sec: 'nghe', audio: '저는 스물네 명이 다니는 작은 학교에서 삼십 년 동안 아이들을 가르쳤어요. 몇 년 전 학생이 줄어서 학교가 문을 닫을 뻔했지요. 그때 졸업생들의 도움에 힘입어 학교에 작은 천문대를 만들었어요. 그 소문을 듣고 도시에서 이사 온 가족도 있어요. 지금은 학생이 서른 명이 넘어요.', ins: 'Câu nào đúng với người nói?', ch: ['Trường làm được đài thiên văn nhỏ nhờ cựu học sinh giúp', 'Trường đã đóng cửa mấy năm trước', 'Số học sinh hiện ít hơn trước', 'Người nói mới dạy được ba năm'], a: 0, vi: '졸업생들의 도움에 힘입어 학교에 작은 천문대를 만들었어요 = nhờ cựu học sinh giúp mà làm được đài thiên văn nhỏ', pv: 'Tôi đã dạy trẻ em ba mươi năm ở một ngôi trường nhỏ có hai mươi bốn học sinh. Mấy năm trước học sinh giảm nên trường suýt đóng cửa. Khi ấy nhờ cựu học sinh giúp đỡ, chúng tôi đã làm một đài thiên văn nhỏ trong trường. Có cả gia đình nghe tiếng mà từ thành phố chuyển về. Bây giờ trường có hơn ba mươi học sinh.' },
  { sec: 'đọc', ko: '[마을 대피 훈련 안내]\n· 날짜: 3월 15일(금) 오후 2시\n· 사이렌이 울리면 가까운 대피소로 걸어서 이동하세요.\n· 자동차는 이용하지 마세요.\n· 끝까지 참여하신 분께는 비상용 손전등을 드립니다.', ins: 'Câu nào đúng?', ch: ['Ai tham gia đến cuối được tặng đèn pin', 'Phải lái ô tô tới nơi trú ẩn', 'Buổi diễn tập vào sáng thứ Bảy', 'Nghe còi thì ở yên trong nhà'], a: 0, vi: '끝까지 참여하신 분께는 비상용 손전등을 드립니다 = tặng đèn pin khẩn cấp cho người tham gia đến cuối; 걸어서 이동 = đi bộ', pv: '[Thông báo diễn tập sơ tán của làng] Ngày: thứ Sáu 15 tháng 3, 2 giờ chiều. Khi còi kêu, hãy đi bộ tới nơi trú ẩn gần nhất. Không dùng ô tô. Người tham gia đến cuối được tặng đèn pin khẩn cấp.' },
  { sec: 'đọc', ko: '가: 어제 불이 났을 때 많이 놀라셨죠?\n나: 네, 그런데 그 정신없는 (    ) 옆집 할머니가 저를 먼저 깨워 주셨어요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['와중에도', '여지가', '뿐더러', '무섭게'], a: 0, vi: 'Ngay giữa lúc rối ren → 정신없는 와중에도.', pv: 'A: Hôm qua lúc cháy chắc bạn hoảng lắm nhỉ?  B: Vâng, vậy mà ngay (  ) rối ren ấy, bà hàng xóm vẫn đánh thức tôi trước.', chv: ['giữa lúc', 'khả năng', 'không những', 'ngay khi vừa'] },
  { sec: 'đọc', ko: '가: 매운 음식 잘 먹는다면서 왜 안 먹어요?\n나: 이건 너무 매워서 (    ) 먹을 수가 없어요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['먹으려야', '먹을뿐더러', '먹기가 무섭게', '먹는 와중에'], a: 0, vi: 'Muốn ăn cũng không ăn được → 먹으려야 먹을 수가 없다.', pv: 'A: Nghe nói bạn ăn cay giỏi mà sao không ăn?  B: Món này cay quá, (  ) cũng không ăn được.', chv: ['muốn ăn', 'không những ăn', 'vừa ăn là', 'giữa lúc ăn'] },
  { sec: 'đọc', ko: '전라남도 고흥에는 2009년에 문을 연 우주센터가 있다. 한국은 이곳에서 여러 번 실패를 겪었지만 포기하지 않았다. 2013년에는 나로호가 세 번째 도전에서 성공했고, 2022년에는 국내 기술로 만든 누리호가 인공위성을 궤도에 올려놓았다. 인구가 줄어 고민하던 고흥은 이 우주센터에 힘입어 우주를 꿈꾸는 사람들이 찾아오는 고장이 되었다.', ins: 'Câu nào đúng với đoạn văn?', ch: ['Tên lửa Nuri được làm bằng công nghệ trong nước', 'Tên lửa Naro thành công ngay lần đầu', 'Trung tâm vũ trụ mở cửa năm 2022', 'Dân số Goheung luôn tăng nhanh'], a: 0, vi: '국내 기술로 만든 누리호 = tên lửa Nuri làm bằng công nghệ trong nước; 세 번째 도전에서 성공 = thành công ở lần thử thứ ba', pv: 'Ở Goheung, tỉnh Nam Jeolla, có trung tâm vũ trụ mở cửa năm 2009. Tại đây Hàn Quốc đã nhiều lần thất bại nhưng không bỏ cuộc. Năm 2013, tên lửa Naro thành công ở lần thử thứ ba, và năm 2022, tên lửa Nuri làm bằng công nghệ trong nước đã đưa vệ tinh lên quỹ đạo. Goheung, nơi từng trăn trở vì dân số giảm, nhờ trung tâm vũ trụ này mà trở thành vùng đất đón những người mơ về vũ trụ.' }
];

Object.assign(NPCS, {
  rocketeerok: { name: 'Chị Jian', ko: '우주센터 책임연구원 옥지안', topic: 'spacedev' },
  mentortak: { name: 'Anh Ijun', ko: '인공지능 연구원 탁이준', topic: 'aisociety' },
  rescuechiefma: { name: 'Cô Eungyeong', ko: '119구조대장 마은경', topic: 'disaster' },
  teachergeum: { name: 'Thầy Haneul', ko: '분교 교사 금하늘', topic: 'edusystem' },
  directorban: { name: 'Ông Seokho', ko: '발사 통제실장 반석호', topic: 'test' }
});

Object.assign(QUEST, {
  spacedev: { text: 'Gặp chị Jian, nghiên cứu viên làm tên lửa, trước trung tâm vũ trụ', npc: 'rocketeerok' },
  aisociety: { text: 'Ghé nhà trải nghiệm trí tuệ nhân tạo gặp anh Ijun và robot Byeori', npc: 'mentortak' },
  disaster: { text: 'Diễn tập sơ tán cùng cô Eungyeong, đội trưởng cứu hộ, trước trạm 119', npc: 'rescuechiefma' },
  edusystem: { text: 'Thăm phân hiệu ven biển của thầy Haneul ở bãi cỏ phía tây', npc: 'teachergeum' },
  test_goheung: { text: 'Làm bài thi cuối TOPIK 5 với ông Seokho, người chỉ huy phóng, trên đài ngắm phóng', npc: 'directorban' },
  done_goheung: { text: 'Bạn đã học xong Vùng 33 và hết TOPIK 5. Chặng TOPIK 6 sẽ sớm mở', npc: null }
});

TEST_INTRO.goheung = [
  { s: 'npc', ko: '드디어 여기까지 왔군요. 나는 발사 통제실장 반석호예요. 발사 버튼을 누르기 전에 마지막 점검을 하는 사람이지요.', rom: 'deudieo yeogikkaji watkkunyo. naneun balssa tongjesiljang banseokhoyeyo. balssa beoteuneul nureugi jeone majimak jeomgeomeul haneun saramijiyo.', vi: 'Cuối cùng cháu cũng đến được đây. Bác là Ban Seokho, trưởng phòng điều khiển phóng. Bác là người kiểm tra lần cuối trước khi bấm nút phóng.' },
  { s: 'npc', ko: '이번에는 학생을 점검할 차례예요. 토픽 오 급의 마지막 시험, 준비됐나요? 십, 구, 팔… 자, 시작합시다!', rom: 'ibeoneneun haksaengeul jeomgeomhal charyeyeyo. topik o geubui majimak siheom, junbidwaennayo? sip, gu, pal, ja, sijakapssida!', vi: 'Lần này đến lượt kiểm tra cháu. Bài thi cuối của TOPIK 5, cháu sẵn sàng chưa? Mười, chín, tám… nào, bắt đầu! 6 câu nghe, 4 câu đọc, giống đề TOPIK II.' }
];
