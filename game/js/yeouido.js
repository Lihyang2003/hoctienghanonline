// Hàn Du Ký — Vùng 12: Phố văn phòng Yeouido (TOPIK 2, vùng 3). Phỏng vấn xin việc, họp, báo cáo và hạn chót, liên hoan công ty
REGIONS.yeouido = { n: 12, lv: 2, name: 'Phố văn phòng Yeouido', ko: '여의도 오피스 거리', short: 'Yeouido', topics: ['interview', 'meeting', 'deadline', 'dinner'], test: 'yang', explore: 'bizdistrict', spawn: [130, 640] };
REGION_ORDER.push('yeouido');
Object.assign(TOPIC_NAME, { interview: 'Phỏng vấn xin việc', meeting: 'Cuộc họp đầu tiên', deadline: 'Báo cáo và hạn chót', dinner: 'Liên hoan công ty', bizdistrict: 'Khám phá phố văn phòng' });
Object.assign(TOPIC_KO, { interview: '면접', meeting: '회의', deadline: '보고서 마감', dinner: '회식', bizdistrict: '여의도' });

Object.assign(W, {
  // ── Phỏng vấn xin việc ──
  myeonjeop: { ko: '면접', rom: 'myeonjeop', vi: 'Buổi phỏng vấn (xin việc, xin học) — 면접을 봐요 = đi phỏng vấn', t: 'interview', ic: 'i:jobinterview' },
  iryeokseo: { ko: '이력서', rom: 'iryeokseo', vi: 'Sơ yếu lý lịch, CV', t: 'interview', ic: 'i:resume' },
  jiwonhaeyo: { ko: '지원해요', rom: 'jiwonhaeyo', vi: 'Ứng tuyển, nộp đơn xin việc — từ gốc 지원하다', t: 'interview', ic: 'i:applyjob' },
  jagisogae: { ko: '자기소개', rom: 'jagisogae', vi: 'Phần tự giới thiệu bản thân', t: 'interview', ic: 'i:selfintro' },
  gyeongnyeok: { ko: '경력', rom: 'gyeongnyeok', vi: 'Kinh nghiệm làm việc', t: 'interview', ic: 'i:career' },
  jangjeom: { ko: '장점', rom: 'jangjeom', vi: 'Ưu điểm, điểm mạnh', t: 'interview', ic: 'i:strongpt' },
  danjeom: { ko: '단점', rom: 'danjeom', vi: 'Nhược điểm, điểm yếu', t: 'interview', ic: 'i:weakpt' },
  seongsilhaeyo: { ko: '성실해요', rom: 'seongsilhaeyo', vi: 'Chăm chỉ, chịu khó, có trách nhiệm — từ gốc 성실하다', t: 'interview', ic: 'i:diligent' },
  hapgyeok: { ko: '합격', rom: 'hapgyeok', vi: 'Việc đỗ, trúng tuyển (합격했어요 = đỗ rồi)', t: 'interview', ic: 'i:hired' },
  s_jagisogaehae: { ko: '간단하게 자기소개를 해 주시겠어요?', rom: 'gandanhage jagisogaereul hae jusigesseoyo?', vi: 'Bạn giới thiệu ngắn gọn về bản thân được không?', t: 'interview' },
  s_wihaeseo: { ko: '한국 회사에서 일하기 위해서 한국어를 열심히 공부했어요.', rom: 'hanguk hoesaeseo ilhagi wihaeseo hangugeoreul yeolsimhi gongbuhaesseoyo.', vi: 'Tôi đã chăm chỉ học tiếng Hàn để làm việc ở công ty Hàn Quốc.', t: 'interview' },
  s_gyeongnyeogi: { ko: '베트남에서 무역 회사에 이 년 동안 다녔어요.', rom: 'beteunameseo muyeok hoesae i nyeon dongan danyeosseoyo.', vi: 'Tôi đã làm ở một công ty thương mại tại Việt Nam được hai năm.', t: 'interview' },
  s_seongsilhan: { ko: '저는 성실한 편이에요.', rom: 'jeoneun seongsilhan pyeonieyo.', vi: 'Tôi thuộc kiểu người khá chăm chỉ.', t: 'interview' },
  s_geupan: { ko: '단점은 성격이 좀 급한 편이에요.', rom: 'danjeomeun seonggyeogi jom geupan pyeonieyo.', vi: 'Nhược điểm là tính tôi hơi nóng vội.', t: 'interview' },
  s_hapgyeokamyeon: { ko: '합격하면 다음 주 월요일부터 출근하게 될 거예요.', rom: 'hapgyeokamyeon daeum ju woryoilbuteo chulgeunhage doel geoyeyo.', vi: 'Nếu đỗ thì bạn sẽ bắt đầu đi làm từ thứ Hai tuần sau.', t: 'interview' },

  // ── Cuộc họp đầu tiên ──
  hoeui: { ko: '회의', rom: 'hoeui', vi: 'Cuộc họp (회의해요 = họp)', t: 'meeting', ic: 'i:meetingtbl' },
  hoeuisil: { ko: '회의실', rom: 'hoeuisil', vi: 'Phòng họp', t: 'meeting', ic: 'i:meetroom' },
  jaryo: { ko: '자료', rom: 'jaryo', vi: 'Tài liệu', t: 'meeting', ic: 'i:docs' },
  balpyo: { ko: '발표', rom: 'balpyo', vi: 'Bài thuyết trình, việc trình bày (발표해요 = thuyết trình)', t: 'meeting', ic: 'i:present' },
  uigyeon: { ko: '의견', rom: 'uigyeon', vi: 'Ý kiến', t: 'meeting', ic: 'i:opinion' },
  chamseokhaeyo: { ko: '참석해요', rom: 'chamseokaeyo', vi: 'Tham dự (cuộc họp, sự kiện) — từ gốc 참석하다', t: 'meeting', ic: 'i:attend' },
  iljeong: { ko: '일정', rom: 'iljeong', vi: 'Lịch trình, lịch làm việc', t: 'meeting', ic: 'i:planner' },
  miruyo: { ko: '미뤄요', rom: 'mirwoyo', vi: 'Hoãn, lùi lại — từ gốc 미루다', t: 'meeting', ic: 'i:postpone' },
  gyeoljeonghaeyo: { ko: '결정해요', rom: 'gyeoljeonghaeyo', vi: 'Quyết định — từ gốc 결정하다', t: 'meeting', ic: 'i:decide' },
  s_hoeuineun: { ko: '회의는 오후 세 시에 이 층 회의실에서 해요.', rom: 'hoeuineun ohu se sie i cheung hoeuisireseo haeyo.', vi: 'Cuộc họp lúc 3 giờ chiều ở phòng họp tầng 2.', t: 'meeting' },
  s_jaryoneun: { ko: '회의 자료는 제가 미리 복사해 놓았어요.', rom: 'hoeui jaryoneun jega miri boksahae noasseoyo.', vi: 'Tài liệu họp tôi đã photo sẵn rồi.', t: 'meeting' },
  s_gwanggoe: { ko: '오늘은 새 제품 광고에 대해서 이야기해 봅시다.', rom: 'oneureun sae jepum gwanggoe daehaeseo iyagihae bopsida.', vi: 'Hôm nay chúng ta cùng bàn về quảng cáo cho sản phẩm mới.', t: 'meeting' },
  s_inteonet: { ko: '인터넷으로 광고하는 게 좋겠어요.', rom: 'inteoneseuro gwanggohaneun ge jokesseoyo.', vi: 'Tôi nghĩ quảng cáo trên mạng thì tốt hơn.', t: 'meeting' },
  s_iljeongeul: { ko: '일정을 다음 주로 미루는 게 좋겠어요.', rom: 'iljeongeul daeum juro miruneun ge jokesseoyo.', vi: 'Nên lùi lịch sang tuần sau thì hơn.', t: 'meeting' },
  s_gyeoljeonghapsida: { ko: '좋아요. 그럼 그렇게 결정합시다.', rom: 'joayo. geureom geureoke gyeoljeonghapsida.', vi: 'Được. Vậy chúng ta quyết định như thế.', t: 'meeting' },

  // ── Báo cáo và hạn chót ──
  bogoseo: { ko: '보고서', rom: 'bogoseo', vi: 'Bản báo cáo', t: 'deadline', ic: 'i:reportdoc' },
  magam: { ko: '마감', rom: 'magam', vi: 'Hạn chót (마감일 = ngày hết hạn)', t: 'deadline', ic: 'i:deadline' },
  jechulhaeyo: { ko: '제출해요', rom: 'jechulhaeyo', vi: 'Nộp (giấy tờ, bài, báo cáo) — từ gốc 제출하다', t: 'deadline', ic: 'i:submit' },
  jeojang: { ko: '저장', rom: 'jeojang', vi: 'Việc lưu (tệp, dữ liệu) — 저장해요 = lưu', t: 'deadline', ic: 'i:savefile' },
  imeil: { ko: '이메일', rom: 'imeil', vi: 'Thư điện tử, email', t: 'deadline', ic: 'i:emailmsg' },
  cheombu: { ko: '첨부', rom: 'cheombu', vi: 'Việc đính kèm (파일을 첨부해요 = đính kèm tệp)', t: 'deadline', ic: 'i:attach' },
  chulgeun: { ko: '출근', rom: 'chulgeun', vi: 'Việc đi làm, đến công ty (출근해요)', t: 'deadline', ic: 'i:gotowork' },
  toegeun: { ko: '퇴근', rom: 'toegeun', vi: 'Việc tan làm, rời công ty về (퇴근해요)', t: 'deadline', ic: 'i:offwork' },
  yageun: { ko: '야근', rom: 'yageun', vi: 'Việc làm thêm buổi tối, tăng ca (야근해요)', t: 'deadline', ic: 'i:overtime' },
  s_neurago: { ko: '보고서를 쓰느라고 어젯밤에 잠을 못 잤어요.', rom: 'bogoseoreul sseuneurago eojetbame jameul mot jasseoyo.', vi: 'Mải viết báo cáo nên đêm qua tôi không ngủ được.', t: 'deadline' },
  s_ohudaseotsi: { ko: '오늘 오후 다섯 시까지 제출해야 돼요.', rom: 'oneul ohu daseot sikkaji jechulhaeya dwaeyo.', vi: 'Phải nộp trước 5 giờ chiều nay.', t: 'deadline' },
  s_nalagal: { ko: '저장을 안 해서 파일이 다 날아갈 뻔했어요.', rom: 'jeojangeul an haeseo pairi da naragal ppeonhaesseoyo.', vi: 'Tôi không lưu nên suýt nữa mất hết tệp.', t: 'deadline' },
  s_cheombuhae: { ko: '이메일에 파일을 첨부해서 보낼게요.', rom: 'imeire paireul cheombuhaeseo bonaelgeyo.', vi: 'Tôi sẽ đính kèm tệp vào email rồi gửi.', t: 'deadline' },
  s_jeongsi: { ko: '아니요, 오늘은 정시에 퇴근할 거예요.', rom: 'aniyo, oneureun jeongsie toegeunhal geoyeyo.', vi: 'Không, hôm nay tôi sẽ tan làm đúng giờ.', t: 'deadline' },

  // ── Liên hoan công ty ──
  hoesik: { ko: '회식', rom: 'hoesik', vi: 'Buổi liên hoan của công ty (ăn uống cùng nhau sau giờ làm)', t: 'dinner', ic: 'i:teamdinner' },
  bujangnim: { ko: '부장님', rom: 'bujangnim', vi: 'Trưởng phòng (cách gọi kính trọng)', t: 'dinner', ic: 'i:bossman' },
  dongnyo: { ko: '동료', rom: 'dongnyo', vi: 'Đồng nghiệp', t: 'dinner', ic: 'i:coworker' },
  gogigupda: { ko: '고기를 구워요', rom: 'gogireul guwoyo', vi: 'Nướng thịt — từ gốc 굽다', t: 'dinner', ic: 'i:grillmeat' },
  eumnyosu: { ko: '음료수', rom: 'eumnyosu', vi: 'Nước ngọt, đồ uống (không cồn)', t: 'dinner', ic: 'i:softdrink' },
  ttarayo: { ko: '따라요', rom: 'ttarayo', vi: 'Rót (đồ uống) — từ gốc 따르다', t: 'dinner', ic: 'i:pourdrink' },
  duson: { ko: '두 손으로', rom: 'du soneuro', vi: 'Bằng hai tay (cách lễ phép khi rót, đưa, nhận với người lớn)', t: 'dinner', ic: 'i:twohands' },
  jeogeung: { ko: '적응해요', rom: 'jeogeunghaeyo', vi: 'Thích nghi, quen dần — từ gốc 적응하다', t: 'dinner', ic: 'i:adapt' },
  geonbae: { ko: '건배', rom: 'geonbae', vi: 'Cạn ly, nâng ly chúc mừng (건배! = Cạn ly!)', t: 'dinner', ic: 'i:cheers' },
  s_eumnyosuro: { ko: '저는 술을 잘 못 마셔서 음료수로 할게요.', rom: 'jeoneun sureul jal mot masyeoseo eumnyosuro halgeyo.', vi: 'Em không uống được rượu nên em xin dùng nước ngọt ạ.', t: 'dinner' },
  s_dusonuro: { ko: '한국에서는 윗사람에게 술을 따를 때 두 손으로 따라요.', rom: 'hangugeseoneun witsaramege sureul ttareul ttae du soneuro ttarayo.', vi: 'Ở Hàn Quốc, khi rót rượu cho người lớn hơn thì rót bằng hai tay.', t: 'dinner' },
  s_silsuhalkkabwa: { ko: '처음이라서 실수할까 봐 걱정했어요.', rom: 'cheoeumiraseo silsuhalkka bwa geokjeonghaesseoyo.', vi: 'Vì là lần đầu nên em đã sợ mình làm sai.', t: 'dinner' },
  s_deokbune: { ko: '부장님 덕분에 회사 생활에 빨리 적응했어요.', rom: 'bujangnim deokbune hoesa saenghware ppalli jeogeunghaesseoyo.', vi: 'Nhờ trưởng phòng mà em đã nhanh quen với công việc ở công ty.', t: 'dinner' },
  s_meonjeo: { ko: '내일 출근해야 해서 먼저 들어가 보겠습니다.', rom: 'naeil chulgeunhaeya haeseo meonjeo deureoga bogetseumnida.', vi: 'Mai em phải đi làm nên em xin phép về trước ạ.', t: 'dinner' },

  // ── Khám phá phố văn phòng ──
  y_yeouido: { ko: '여의도', rom: 'yeouido', vi: 'Yeouido (đảo giữa sông Hán ở Seoul, khu tài chính và văn phòng)', t: 'bizdistrict' },
  y_bilding: { ko: '빌딩', rom: 'bilding', vi: 'Toà nhà cao tầng (thường là văn phòng)', t: 'bizdistrict' },
  y_gukhoe: { ko: '국회의사당', rom: 'gukoeuisadang', vi: 'Toà nhà Quốc hội (mái vòm xanh ở Yeouido)', t: 'bizdistrict' },
  y_jeunggwon: { ko: '증권 회사', rom: 'jeunggwon hoesa', vi: 'Công ty chứng khoán', t: 'bizdistrict' },
  y_hoejeonmun: { ko: '회전문', rom: 'hoejeonmun', vi: 'Cửa xoay (ở sảnh toà nhà)', t: 'bizdistrict' },
  y_foodtruck: { ko: '푸드트럭', rom: 'pudeuteureok', vi: 'Xe bán đồ ăn lưu động', t: 'bizdistrict' },
  y_daeyeoso: { ko: '자전거 대여소', rom: 'jajeongeo daeyeoso', vi: 'Trạm cho thuê xe đạp', t: 'bizdistrict' },
  y_taeksi: { ko: '택시 승강장', rom: 'taeksi seunggangjang', vi: 'Điểm đón taxi', t: 'bizdistrict' },
  y_gogijip: { ko: '고깃집', rom: 'gogitjip', vi: 'Quán thịt nướng', t: 'bizdistrict' },
  y_yunjungno: { ko: '윤중로', rom: 'yunjungno', vi: 'Đường Yunjung (con đường hoa anh đào nổi tiếng ở Yeouido)', t: 'bizdistrict' },
  y_gongwon: { ko: '여의도 공원', rom: 'yeouido gongwon', vi: 'Công viên Yeouido', t: 'bizdistrict' },
  y_jindotgae: { ko: '진돗개', rom: 'jindotgae', vi: 'Chó Jindo (giống chó của Hàn Quốc)', t: 'bizdistrict' }
});

Object.assign(TOPICS, {
  interview: {
    npc: 'kwon',
    steps: [
      { s: 'npc', ko: '안녕하세요. 한빛무역 인사팀 권 과장입니다. 면접 보러 오셨죠?', rom: 'annyeonghaseyo. hanbinmuyeok insatim gwon gwajangimnida. myeonjeop boreo osyeotjyo?', vi: 'Xin chào. Tôi là Kwon, quản lý phòng nhân sự công ty Hanbit. Bạn đến phỏng vấn đúng không?' },
      { learn: ['myeonjeop', 'iryeokseo'] },
      { q: 'lp', w: 'myeonjeop' },
      { q: 'rp', w: 'iryeokseo' },
      { r: [['네, 오늘 면접 보러 왔어요. 여기 이력서예요.', 'ne, oneul myeonjeop boreo wasseoyo. yeogi iryeokseoyeyo.', 'Vâng, hôm nay tôi đến phỏng vấn. Đây là CV của tôi.'], ['네, 면접을 봤어요.', 'ne, myeonjeobeul bwasseoyo.', 'Vâng, tôi đã phỏng vấn rồi.', 'Buổi phỏng vấn sắp bắt đầu, chưa xong'], 'aniyo'], ok: [0], h: 'Nói bạn đến phỏng vấn và đưa CV' },
      { learn: ['jagisogae'] },
      { q: 'lp', w: 'jagisogae' },
      { s: 'npc', w: 's_jagisogaehae' },
      { r: [['안녕하세요. 저는 베트남에서 온 {Nieyo}.', 'annyeonghaseyo. jeoneun beteunameseo on {Nrieyo}.', 'Xin chào. Tôi là {Nv}, đến từ Việt Nam.'], ['안녕하세요. 이력서예요.', 'annyeonghaseyo. iryeokseoyeyo.', 'Xin chào. Đây là CV.', 'Hãy nói tên và nơi bạn đến'], 'gamsa'], ok: [0], h: 'Chào và giới thiệu tên, nơi bạn đến' },
      { s: 'npc', ko: '우리 회사에 왜 지원했어요?', rom: 'uri hoesae wae jiwonhaesseoyo?', vi: 'Sao bạn ứng tuyển vào công ty chúng tôi?' },
      { learn: ['jiwonhaeyo'] },
      { q: 'lp', w: 'jiwonhaeyo' },
      { gram: 'g_wihae' },
      { r: ['s_wihaeseo', ['한국 회사에서 일하기 위해서 한국어를 공부할 거예요.', 'hanguk hoesaeseo ilhagi wihaeseo hangugeoreul gongbuhal geoyeyo.', 'Tôi sẽ học tiếng Hàn để làm ở công ty Hàn.', 'Bạn ĐÃ học rồi, hãy kể chuyện đã làm'], ['한국어를 공부하기 위해서 일했어요.', 'hangugeoreul gongbuhagi wihaeseo ilhaesseoyo.', 'Tôi đã đi làm để học tiếng Hàn.', 'Mục đích là LÀM VIỆC ở công ty Hàn']], ok: [0], h: 'Nói bạn đã chăm học tiếng Hàn để làm ở công ty Hàn' },
      { learn: ['gyeongnyeok'] },
      { q: 'lp', w: 'gyeongnyeok' },
      { s: 'npc', ko: '관련 경력이 있어요?', rom: 'gwallyeon gyeongnyeogi isseoyo?', vi: 'Bạn có kinh nghiệm liên quan không?' },
      { r: ['s_gyeongnyeogi', ['아니요, 경력이 없어요.', 'aniyo, gyeongnyeogi eopseoyo.', 'Không, tôi không có kinh nghiệm.', 'Bạn CÓ hai năm kinh nghiệm'], ['베트남에서 무역 회사에 이 년 동안 다닐 거예요.', 'beteunameseo muyeok hoesae i nyeon dongan danil geoyeyo.', 'Tôi sẽ làm ở công ty thương mại tại Việt Nam hai năm.', 'Chuyện ĐÃ qua: 다녔어요']], ok: [0], h: 'Kể bạn đã làm ở công ty thương mại tại Việt Nam hai năm' },
      { learn: ['jangjeom', 'danjeom'] },
      { q: 'lp', w: 'jangjeom' },
      { q: 'rp', w: 'danjeom' },
      { learn: ['seongsilhaeyo'] },
      { q: 'lp', w: 'seongsilhaeyo' },
      { s: 'npc', ko: '장점과 단점을 말해 보세요.', rom: 'jangjeomgwa danjeomeul malhae boseyo.', vi: 'Bạn hãy nói ưu điểm và nhược điểm của mình.' },
      { gram: 'g_pyeon' },
      { r: ['s_seongsilhan', ['저는 성실한 편해요.', 'jeoneun seongsilhan pyeonhaeyo.', '(sai)', 'Sau 편 là 이에요: 성실한 편이에요'], ['저는 성실하지 않아요.', 'jeoneun seongsilhaji anayo.', 'Tôi không chăm chỉ.', 'Đây là ƯU ĐIỂM, hãy nói điều tốt']], ok: [0], h: 'Nói ưu điểm: bạn khá chăm chỉ' },
      { r: ['s_geupan', ['단점은 성격이 좀 급하는 편이에요.', 'danjeomeun seonggyeogi jom geupaneun pyeonieyo.', '(sai)', 'Tính từ dùng -(으)ㄴ 편이에요: 급한 편이에요'], ['단점은 없어요.', 'danjeomeun eopseoyo.', 'Tôi không có nhược điểm.', 'Nói thật một nhược điểm nhỏ sẽ tốt hơn']], ok: [0], h: 'Nói nhược điểm: tính bạn hơi nóng vội' },
      { s: 'npc', ko: '솔직하게 말해 줘서 좋네요.', rom: 'soljikage malhae jwoseo jonneyo.', vi: 'Bạn nói thẳng thắn, tốt lắm.' },
      { learn: ['hapgyeok'] },
      { q: 'lp', w: 'hapgyeok' },
      { s: 'npc', w: 's_hapgyeokamyeon' },
      { q: 'build', w: 's_wihaeseo', tiles: ['한국 회사에서', '일하기', '위해서', '한국어를', '열심히', '공부했어요.'], extra: ['일하러'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '채용 안내\n모집: 무역 회사 사무직 1명\n필요한 것: 이력서, 자기소개서\n면접: 6월 10일 오전 10시', ch: ['Cần nộp CV và bản tự giới thiệu', 'Tuyển 10 người', 'Phỏng vấn buổi chiều', 'Không cần CV'], a: 0, vi: '필요한 것: 이력서, 자기소개서 = cần CV và bản tự giới thiệu', pv: 'Thông báo tuyển dụng. Tuyển: 1 nhân viên văn phòng công ty thương mại. Cần: CV, bản tự giới thiệu. Phỏng vấn: 10 giờ sáng ngày 10 tháng 6.' },
      { q: 'mc', ins: 'Nghe: ưu điểm của người này là gì?', audio: '저는 꼼꼼한 편이라서 실수를 잘 안 해요.', ch: ['Cẩn thận, ít mắc lỗi', 'Nói nhiều', 'Làm rất nhanh', 'Hay đến muộn'], a: 0, vi: '꼼꼼한 편이라서 = vì tôi khá cẩn thận', pv: 'Tôi là người khá cẩn thận nên ít khi mắc lỗi.' },
      { q: 'type', w: 'iryeokseo' },
      { q: 'dict', w: 'myeonjeop' },
      { s: 'npc', ko: '결과는 다음 주에 이메일로 알려 드릴게요.', rom: 'gyeolgwaneun daeum jue imeillo allyeo deurilgeyo.', vi: 'Tuần sau chúng tôi sẽ báo kết quả qua email.' },
      { r: [['네, 감사합니다. 안녕히 계세요!', 'ne, gamsahamnida. annyeonghi gyeseyo!', 'Vâng, cảm ơn chị. Tôi xin phép về ạ!'], ['네, 합격했어요.', 'ne, hapgyeokaesseoyo.', 'Vâng, tôi đỗ rồi.', 'Chưa có kết quả mà'], 'aniyo'], ok: [0], h: 'Cảm ơn và chào ra về' }
    ]
  },

  meeting: {
    npc: 'jaewon',
    steps: [
      { s: 'npc', ko: '합격 축하해요! 저는 마케팅팀 팀장 이재원이에요.', rom: 'hapgyeok chukahaeyo! jeoneun maketingtim timjang i jaewonieyo.', vi: 'Chúc mừng bạn trúng tuyển! Tôi là Lee Jaewon, trưởng nhóm marketing.' },
      { r: [['감사합니다. 앞으로 잘 부탁드립니다!', 'gamsahamnida. apeuro jal butakdeurimnida!', 'Cảm ơn anh. Từ nay mong anh giúp đỡ ạ!'], ['네, 팀장이에요.', 'ne, timjangieyo.', 'Vâng, là trưởng nhóm.', 'Hãy cảm ơn và nhờ anh giúp đỡ'], 'aniyo'], ok: [0], h: 'Cảm ơn và nói câu chào khi bắt đầu đi làm' },
      { learn: ['hoeui', 'hoeuisil'] },
      { q: 'lp', w: 'hoeui' },
      { q: 'rp', w: 'hoeuisil' },
      { s: 'npc', w: 's_hoeuineun' },
      { learn: ['chamseokhaeyo'] },
      { q: 'lp', w: 'chamseokhaeyo' },
      { r: [['네, 저도 참석할게요.', 'ne, jeodo chamseokalgeyo.', 'Vâng, tôi cũng sẽ dự.'], ['네, 회의실이에요.', 'ne, hoeuisirieyo.', 'Vâng, là phòng họp.', 'Hãy nói bạn sẽ dự'], 'aniyo'], ok: [0], h: 'Nói bạn cũng sẽ dự họp' },
      { learn: ['jaryo'] },
      { q: 'lp', w: 'jaryo' },
      { s: 'npc', ko: '회의 자료는 준비했어요?', rom: 'hoeui jaryoneun junbihaesseoyo?', vi: 'Bạn chuẩn bị tài liệu họp chưa?' },
      { r: ['s_jaryoneun', ['회의 자료는 제가 미리 복사해 버렸어요.', 'hoeui jaryoneun jega miri boksahae beoryeosseoyo.', 'Tôi lỡ photo tài liệu họp mất rồi.', 'Làm sẵn để chuẩn bị: -아/어 놓았어요'], ['회의 자료가 없어요.', 'hoeui jaryoga eopseoyo.', 'Không có tài liệu họp.', 'Bạn đã chuẩn bị sẵn rồi']], ok: [0], h: 'Nói bạn đã photo sẵn tài liệu họp' },
      { learn: ['balpyo', 'uigyeon'] },
      { q: 'lp', w: 'balpyo' },
      { q: 'rp', w: 'uigyeon' },
      { gram: 'g_daehae' },
      { s: 'npc', w: 's_gwanggoe' },
      { s: 'npc', ko: '새 제품 광고에 대해서 좋은 의견이 있어요?', rom: 'sae jepum gwanggoe daehaeseo joeun uigyeoni isseoyo?', vi: 'Bạn có ý kiến hay nào về quảng cáo sản phẩm mới không?' },
      { gram: 'g_neungejoke' },
      { r: ['s_inteonet', ['인터넷으로 광고하는 게 좋았어요.', 'inteoneseuro gwanggohaneun ge joasseoyo.', '(sai)', 'Đề xuất cho sắp tới: -는 게 좋겠어요'], ['광고에 대해서 몰라요.', 'gwanggoe daehaeseo mollayo.', 'Tôi không biết về quảng cáo.', 'Hãy đưa ra một ý kiến']], ok: [0], h: 'Đề xuất: quảng cáo trên mạng thì tốt hơn' },
      { learn: ['iljeong', 'miruyo'] },
      { q: 'lp', w: 'iljeong' },
      { q: 'rp', w: 'miruyo' },
      { s: 'npc', ko: '그런데 준비할 시간이 좀 부족하네요.', rom: 'geureonde junbihal sigani jom bujokaneyo.', vi: 'Nhưng thời gian chuẩn bị hơi thiếu nhỉ.' },
      { r: ['s_iljeongeul', ['일정을 다음 주로 미루는 게 좋았어요.', 'iljeongeul daeum juro miruneun ge joasseoyo.', '(sai)', 'Đề xuất cho sắp tới: 좋겠어요'], ['일정을 어제로 미루는 게 좋겠어요.', 'iljeongeul eojero miruneun ge jokesseoyo.', 'Nên lùi lịch về hôm qua thì hơn.', 'Lùi về SAU: 다음 주로']], ok: [0], h: 'Đề xuất lùi lịch sang tuần sau' },
      { learn: ['gyeoljeonghaeyo'] },
      { q: 'lp', w: 'gyeoljeonghaeyo' },
      { s: 'npc', w: 's_gyeoljeonghapsida' },
      { q: 'build', w: 's_iljeongeul', tiles: ['일정을', '다음 주로', '미루는', '게', '좋겠어요.'], extra: ['미뤄서'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '회의 안내\n날짜: 7월 3일 (수) 오후 2시\n장소: 3층 큰 회의실\n주제: 여름 휴가 일정에 대해서', ch: ['Họp về lịch nghỉ hè, ở tầng 3', 'Họp lúc 3 giờ chiều', 'Họp ở tầng 2', 'Họp về quảng cáo'], a: 0, vi: '여름 휴가 일정에 대해서 = về lịch nghỉ hè; 3층 = tầng 3', pv: 'Thông báo họp. Ngày: thứ Tư 3 tháng 7, 2 giờ chiều. Địa điểm: phòng họp lớn tầng 3. Chủ đề: lịch nghỉ hè.' },
      { q: 'mc', ins: 'Nghe: cuộc họp thế nào?', audio: '회의가 내일로 미뤄졌어요. 자료는 내일 아침까지 보내 주세요.', ch: ['Được lùi sang ngày mai', 'Bị huỷ hẳn', 'Bắt đầu ngay bây giờ', 'Đã xong rồi'], a: 0, vi: '내일로 미뤄졌어요 = đã được lùi sang ngày mai', pv: 'Cuộc họp đã được lùi sang ngày mai. Hãy gửi tài liệu trước sáng mai.' },
      { q: 'type', w: 'jaryo' },
      { q: 'dict', w: 'hoeui' },
      { s: 'npc', ko: '첫 회의 잘했어요. 수고했어요!', rom: 'cheot hoeui jalhaesseoyo. sugohaesseoyo!', vi: 'Cuộc họp đầu tiên bạn làm tốt lắm. Vất vả rồi!' },
      { r: [['감사합니다, 팀장님. 수고하셨습니다!', 'gamsahamnida, timjangnim. sugohasyeotseumnida!', 'Cảm ơn trưởng nhóm. Anh vất vả rồi ạ!'], ['네, 수고했어요.', 'ne, sugohaesseoyo.', 'Ừ, vất vả rồi.', 'Với cấp trên phải nói kính ngữ: 수고하셨습니다'], 'aniyo'], ok: [0], h: 'Cảm ơn trưởng nhóm, nói lịch sự với cấp trên' }
    ]
  },

  deadline: {
    npc: 'sumin',
    steps: [
      { s: 'npc', ko: '어, 얼굴이 피곤해 보여요. 무슨 일 있어요?', rom: 'eo, eolguri pigonhae boyeoyo. museun il isseoyo?', vi: 'Ơ, trông mặt bạn mệt mỏi quá. Có chuyện gì vậy?' },
      { learn: ['bogoseo'] },
      { q: 'lp', w: 'bogoseo' },
      { gram: 'g_neurago' },
      { r: ['s_neurago', ['보고서를 썼느라고 어젯밤에 잠을 못 잤어요.', 'bogoseoreul sseonneurago eojetbame jameul mot jasseoyo.', '(sai)', 'Không chia thì trước 느라고: 쓰느라고'], ['보고서를 쓰느라고 어젯밤에 잘 잤어요.', 'bogoseoreul sseuneurago eojetbame jal jasseoyo.', 'Mải viết báo cáo nên đêm qua ngủ ngon.', '-느라고 đi với kết quả KHÔNG tốt']], ok: [0], h: 'Kể vì mải viết báo cáo nên đêm qua không ngủ được' },
      { learn: ['magam', 'jechulhaeyo'] },
      { q: 'lp', w: 'magam' },
      { q: 'rp', w: 'jechulhaeyo' },
      { s: 'npc', ko: '보고서 마감이 언제예요?', rom: 'bogoseo magami eonjeyeyo?', vi: 'Hạn nộp báo cáo là khi nào?' },
      { r: ['s_ohudaseotsi', ['어제 오후 다섯 시까지 제출했어요.', 'eoje ohu daseot sikkaji jechulhaesseoyo.', 'Tôi đã nộp trước 5 giờ chiều hôm qua.', 'Hạn là HÔM NAY, bạn chưa nộp'], ['다섯 시에 퇴근해요.', 'daseot sie toegeunhaeyo.', 'Tôi tan làm lúc 5 giờ.', 'Hãy nói hạn nộp báo cáo']], ok: [0], h: 'Nói phải nộp trước 5 giờ chiều nay' },
      { learn: ['jeojang'] },
      { q: 'lp', w: 'jeojang' },
      { s: 'npc', ko: '그런데 아까 왜 소리를 질렀어요?', rom: 'geureonde akka wae sorireul jilleosseoyo?', vi: 'Mà lúc nãy sao bạn hét lên vậy?' },
      { gram: 'g_ppeon' },
      { r: ['s_nalagal', ['저장을 안 해서 파일이 다 날아갔을 뻔했어요.', 'jeojangeul an haeseo pairi da naragasseul ppeonhaesseoyo.', '(sai)', 'Gốc động từ + ㄹ 뻔했어요: 날아갈 뻔했어요'], ['저장을 해서 파일이 다 날아갈 뻔했어요.', 'jeojangeul haeseo pairi da naragal ppeonhaesseoyo.', 'Tôi đã lưu nên suýt mất hết tệp.', 'Vì KHÔNG lưu nên mới suýt mất']], ok: [0], h: 'Kể vì không lưu nên suýt mất hết tệp' },
      { s: 'npc', ko: '큰일 날 뻔했네요! 자주 저장하도록 하세요.', rom: 'keunil nal ppeonhaenneyo! jaju jeojanghadorok haseyo.', vi: 'Suýt nữa thì to chuyện rồi! Nhớ lưu thường xuyên nhé.' },
      { learn: ['imeil', 'cheombu'] },
      { q: 'lp', w: 'imeil' },
      { q: 'rp', w: 'cheombu' },
      { s: 'npc', ko: '보고서는 어떻게 제출해요?', rom: 'bogoseoneun eotteoke jechulhaeyo?', vi: 'Báo cáo thì nộp bằng cách nào?' },
      { r: ['s_cheombuhae', ['이메일에 파일을 저장해서 보낼게요.', 'imeire paireul jeojanghaeseo bonaelgeyo.', 'Tôi sẽ lưu tệp vào email rồi gửi.', 'Gắn tệp vào email là 첨부해요'], ['이메일을 받았어요.', 'imeireul badasseoyo.', 'Tôi đã nhận email.', 'Hãy nói cách nộp']], ok: [0], h: 'Nói bạn sẽ đính kèm tệp vào email rồi gửi' },
      { learn: ['chulgeun', 'toegeun', 'yageun'] },
      { q: 'lp', w: 'chulgeun' },
      { q: 'lp', w: 'toegeun' },
      { q: 'rp', w: 'yageun' },
      { s: 'npc', ko: '오늘도 야근해요?', rom: 'oneuldo yageunhaeyo?', vi: 'Hôm nay bạn lại làm thêm à?' },
      { r: ['s_jeongsi', ['아니요, 오늘은 정시에 출근할 거예요.', 'aniyo, oneureun jeongsie chulgeunhal geoyeyo.', 'Không, hôm nay tôi sẽ đi làm đúng giờ.', 'Buổi tối là TAN làm: 퇴근'], ['네, 정시에 퇴근했어요.', 'ne, jeongsie toegeunhaesseoyo.', 'Vâng, tôi tan làm đúng giờ rồi.', 'Chuyện tối nay, chưa xảy ra']], ok: [0], h: 'Nói hôm nay bạn sẽ tan làm đúng giờ' },
      { q: 'build', w: 's_neurago', tiles: ['보고서를', '쓰느라고', '어젯밤에', '잠을', '못', '잤어요.'], extra: ['썼느라고'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '공지\n이번 달 보고서 마감: 6월 28일 (금) 오후 6시\n이메일로 제출하세요.\n파일 이름에 팀 이름을 꼭 쓰세요.', ch: ['Nộp bằng email trước 6 giờ chiều thứ Sáu', 'Nộp bản giấy', 'Hạn là thứ Hai', 'Không cần ghi tên nhóm'], a: 0, vi: '이메일로 제출하세요 = hãy nộp bằng email', pv: 'Thông báo. Hạn nộp báo cáo tháng này: 6 giờ chiều thứ Sáu 28 tháng 6. Hãy nộp bằng email. Nhớ ghi tên nhóm vào tên tệp.' },
      { q: 'mc', ins: 'Nghe: vì sao hôm qua người này tan làm muộn?', audio: '어제 회의 자료를 만드느라고 늦게 퇴근했어요.', ch: ['Vì mải làm tài liệu họp', 'Vì đi liên hoan', 'Vì tắc đường', 'Vì ngủ quên'], a: 0, vi: '회의 자료를 만드느라고 = vì mải làm tài liệu họp', pv: 'Hôm qua vì mải làm tài liệu họp nên tôi tan làm muộn.' },
      { q: 'type', w: 'magam' },
      { q: 'dict', w: 'bogoseo' },
      { s: 'npc', ko: '다 끝나면 같이 커피 한잔해요.', rom: 'da kkeunnamyeon gachi keopi hanjanhaeyo.', vi: 'Làm xong hết thì mình đi uống cà phê nhé.' },
      { r: [['좋아요, 선배님! 빨리 끝낼게요.', 'joayo, seonbaenim! ppalli kkeunnaelgeyo.', 'Hay quá chị! Em sẽ làm xong nhanh.'], ['네, 커피예요.', 'ne, keopiyeyo.', 'Vâng, là cà phê.', 'Hãy nhận lời mời'], 'aniyo'], ok: [0], h: 'Nhận lời và hứa làm xong nhanh' }
    ]
  },

  dinner: {
    npc: 'gobujang',
    steps: [
      { s: 'npc', ko: '오늘은 우리 팀 회식이에요. 새로 온 사람 환영회예요!', rom: 'oneureun uri tim hoesigieyo. saero on saram hwanyeonghoeyeyo!', vi: 'Hôm nay là buổi liên hoan của nhóm mình. Tiệc chào mừng người mới đấy!' },
      { learn: ['hoesik', 'bujangnim'] },
      { q: 'lp', w: 'hoesik' },
      { q: 'rp', w: 'bujangnim' },
      { r: [['초대해 주셔서 감사합니다, 부장님!', 'chodaehae jusyeoseo gamsahamnida, bujangnim!', 'Cảm ơn trưởng phòng đã mời em ạ!'], ['네, 회식했어요.', 'ne, hoesikaesseoyo.', 'Vâng, em liên hoan rồi.', 'Buổi liên hoan mới bắt đầu, hãy cảm ơn'], 'aniyo'], ok: [0], h: 'Cảm ơn trưởng phòng đã mời' },
      { learn: ['gogigupda', 'dongnyo'] },
      { q: 'lp', w: 'gogigupda' },
      { q: 'rp', w: 'dongnyo' },
      { s: 'npc', ko: '고기는 동료들이 구울 거예요. 뭐 마실래요?', rom: 'gogineun dongnyodeuri guul geoyeyo. mwo masillaeyo?', vi: 'Thịt thì các đồng nghiệp sẽ nướng. Bạn muốn uống gì?' },
      { learn: ['eumnyosu'] },
      { q: 'lp', w: 'eumnyosu' },
      { r: ['s_eumnyosuro', ['저는 술을 잘 마셔서 음료수로 할게요.', 'jeoneun sureul jal masyeoseo eumnyosuro halgeyo.', 'Em uống rượu giỏi nên em dùng nước ngọt.', 'Lý do phải là KHÔNG uống được: 못 마셔서'], ['저는 고기를 구워요.', 'jeoneun gogireul guwoyo.', 'Em nướng thịt.', 'Ông hỏi bạn muốn UỐNG gì']], ok: [0], h: 'Nói bạn không uống được rượu nên dùng nước ngọt' },
      { s: 'npc', ko: '괜찮아요. 회식에서 술을 꼭 마실 필요는 없어요.', rom: 'gwaenchanayo. hoesigeseo sureul kkok masil piryoneun eopseoyo.', vi: 'Không sao. Đi liên hoan không nhất thiết phải uống rượu.' },
      { learn: ['ttarayo', 'duson'] },
      { q: 'lp', w: 'ttarayo' },
      { q: 'rp', w: 'duson' },
      { s: 'npc', w: 's_dusonuro' },
      { gram: 'g_kkabwa' },
      { r: ['s_silsuhalkkabwa', ['처음이라서 실수할까 봐 기뻤어요.', 'cheoeumiraseo silsuhalkka bwa gippeosseoyo.', 'Vì là lần đầu nên em vui vì sợ làm sai.', '-(으)ㄹ까 봐 đi với lo lắng, sợ hãi'], ['처음이라서 실수하기 위해서 걱정했어요.', 'cheoeumiraseo silsuhagi wihaeseo geokjeonghaesseoyo.', '(sai)', 'Sợ điều có thể xảy ra: -(으)ㄹ까 봐']], ok: [0], h: 'Nói vì là lần đầu nên bạn đã sợ mình làm sai' },
      { s: 'npc', ko: '하하, 잘하고 있어요. 회사 생활은 어때요?', rom: 'haha, jalhago isseoyo. hoesa saenghwareun eottaeyo?', vi: 'Haha, bạn đang làm tốt mà. Cuộc sống ở công ty thế nào?' },
      { learn: ['jeogeung'] },
      { q: 'lp', w: 'jeogeung' },
      { gram: 'g_deokbun' },
      { r: ['s_deokbune', ['부장님 때문에 회사 생활에 빨리 적응했어요.', 'bujangnim ttaemune hoesa saenghware ppalli jeogeunghaesseoyo.', 'Tại trưởng phòng mà em nhanh quen với công ty.', '때문에 nghe như trách; cảm ơn thì dùng 덕분에'], ['부장님 덕분에 회사 생활이 힘들어요.', 'bujangnim deokbune hoesa saenghwari himdeureoyo.', 'Nhờ trưởng phòng mà công việc vất vả.', '덕분에 đi với kết quả TỐT']], ok: [0], h: 'Cảm ơn: nhờ trưởng phòng mà bạn nhanh quen với công ty' },
      { learn: ['geonbae'] },
      { q: 'lp', w: 'geonbae' },
      { s: 'npc', ko: '자, 다 같이 건배합시다! 우리 팀을 위하여!', rom: 'ja, da gachi geonbaehapsida! uri timeul wihayeo!', vi: 'Nào, cùng nâng ly nào! Vì nhóm chúng ta!' },
      { r: [['위하여!', 'wihayeo!', 'Vì nhóm chúng ta! (hô theo khi cạn ly)'], ['잘 먹겠습니다!', 'jal meokgetseumnida!', 'Em xin phép ăn ạ!', 'Mọi người đang hô cạn ly, hãy hô theo'], 'aniyo'], ok: [0], h: 'Hô theo khi cạn ly' },
      { q: 'build', w: 's_deokbune', tiles: ['부장님', '덕분에', '회사 생활에', '빨리', '적응했어요.'], extra: ['때문에'] },
      { q: 'mc', ins: 'Câu nào đúng?', ko: '회식 안내\n일시: 금요일 저녁 7시\n장소: 회사 앞 고깃집\n술을 못 마시는 사람은 음료수를 주문하세요.', ch: ['Ai không uống được rượu thì gọi nước ngọt', 'Liên hoan tối thứ Năm', 'Ăn ở nhà hàng xa công ty', 'Ai cũng phải uống rượu'], a: 0, vi: '술을 못 마시는 사람은 음료수를 주문하세요 = ai không uống được rượu thì gọi nước ngọt', pv: 'Thông báo liên hoan. Thời gian: 7 giờ tối thứ Sáu. Địa điểm: quán thịt nướng trước công ty. Ai không uống được rượu thì gọi nước ngọt.' },
      { q: 'mc', ins: 'Nghe: vì sao người này lật thịt liên tục?', audio: '고기가 탈까 봐 계속 뒤집었어요.', ch: ['Sợ thịt bị cháy', 'Vì thịt chưa đến', 'Vì muốn ăn nhanh', 'Vì trưởng phòng bảo'], a: 0, vi: '고기가 탈까 봐 = sợ thịt bị cháy', pv: 'Sợ thịt bị cháy nên tôi lật liên tục.' },
      { q: 'type', w: 'hoesik' },
      { q: 'dict', w: 'dongnyo' },
      { s: 'npc', ko: '벌써 시간이 늦었네요. 내일 출근해야 하죠?', rom: 'beolsseo sigani neujeonneyo. naeil chulgeunhaeya hajyo?', vi: 'Đã muộn rồi nhỉ. Mai còn phải đi làm đúng không?' },
      { r: ['s_meonjeo', ['내일 퇴근해야 해서 먼저 들어가 보겠습니다.', 'naeil toegeunhaeya haeseo meonjeo deureoga bogetseumnida.', 'Mai em phải tan làm nên em xin về trước.', 'Sáng mai phải ĐI LÀM: 출근'], ['부장님, 저는 더 마실게요!', 'bujangnim, jeoneun deo masilgeyo!', 'Trưởng phòng ơi, em sẽ uống thêm!', 'Bạn muốn về trước mà']], ok: [0], h: 'Xin phép về trước vì mai phải đi làm' },
      { s: 'npc', ko: '그래요. 조심히 들어가요!', rom: 'geuraeyo. josimhi deureogayo!', vi: 'Ừ. Về cẩn thận nhé!' },
      { r: [['네, 감사합니다. 안녕히 계세요!', 'ne, gamsahamnida. annyeonghi gyeseyo!', 'Vâng, em cảm ơn. Em chào trưởng phòng ạ!'], ['안녕히 가세요.', 'annyeonghi gaseyo.', 'Chào (người ra về).', 'BẠN là người về, trưởng phòng ở lại: 안녕히 계세요'], 'joesong'], ok: [0], h: 'Cảm ơn và chào trưởng phòng ở lại' }
    ]
  }
});

Object.assign(GRAMMAR, {
  g_wihae: {
    r: 'yeouido', title: '-기 위해서 / N을/를 위해서', mean: 'để … (nói mục đích), vì …',
    rows: [['한국 회사에서 일하기 위해서 공부했어요', 'hanguk hoesaeseo ilhagi wihaeseo gongbuhaesseoyo', 'Tôi học để làm ở công ty Hàn'], ['비행기 표를 사기 위해서 돈을 모아요', 'bihaenggi pyoreul sagi wihaeseo doneul moayo', 'Tôi để dành tiền để mua vé máy bay'], ['면접을 보기 위해서 서울에 왔어요', 'myeonjeobeul bogi wihaeseo seoure wasseoyo', 'Tôi đến Seoul để đi phỏng vấn'], ['건강을 위해서 매일 걸어요', 'geongangeul wihaeseo maeil georeoyo', 'Tôi đi bộ mỗi ngày vì sức khoẻ'], ['가족을 위해서 열심히 일해요', 'gajogeul wihaeseo yeolsimhi ilhaeyo', 'Tôi làm việc chăm chỉ vì gia đình']],
    text: 'Bỏ 다 của động từ rồi thêm 기 위해서, không cần nhìn phụ âm cuối và không chia thì: 일하다 → 일하기 위해서, 사다 → 사기 위해서. Thì của câu nằm ở vế sau. Với danh từ dùng N을/를 위해서 (건강을 위해서 = vì sức khoẻ). Không dùng với tính từ. Gần với -(으)러 가요 đã học, nhưng -(으)러 chỉ đi với 가다, 오다, 다니다, còn -기 위해서 đi với mọi động từ và nghe trang trọng hơn, hợp khi phỏng vấn, khi viết. Hô khi cạn ly: “위하여!” (vì …!) cũng từ chữ này.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '살을 (  ) 위해서 매일 운동해요.', ch: ['빼기', '빼러', '빼서', '빼고'], a: 0, vi: '빼다 → 빼기 위해서', pv: 'Tôi tập thể dục mỗi ngày để (  ) cân.', chv: ['giảm', 'để giảm (chỉ đi với 가다, 오다)', 'giảm rồi nên', 'giảm và'] },
      { ins: '“Tôi đến Hàn Quốc để học đại học” nói thế nào?', ch: ['대학교에서 공부하기 위해서 한국에 왔어요.', '대학교에서 공부했기 위해서 한국에 왔어요.', '한국에 오기 위해서 대학교에서 공부했어요.', '대학교에서 공부하는 위해서 한국에 왔어요.'], a: 0, vi: 'Gốc động từ + 기 위해서, không chia thì', chv: ['Tôi đến Hàn Quốc để học đại học.', 'sai: không chia thì trước 기', 'Tôi học đại học để đến Hàn Quốc.', 'sai: phải là 기'] }
    ]
  },
  g_pyeon: {
    r: 'yeouido', title: '-(으)ㄴ/는 편이에요', mean: 'thuộc loại …, khá là … (nói mềm mỏng, không khẳng định tuyệt đối)',
    rows: [['저는 성실한 편이에요', 'jeoneun seongsilhan pyeonieyo', 'Tôi thuộc kiểu khá chăm chỉ'], ['성격이 좀 급한 편이에요', 'seonggyeogi jom geupan pyeonieyo', 'Tính tôi hơi nóng vội'], ['이 식당은 싼 편이에요', 'i sikdangeun ssan pyeonieyo', 'Quán này khá rẻ'], ['저는 많이 먹는 편이에요', 'jeoneun mani meongneun pyeonieyo', 'Tôi thuộc loại ăn nhiều'], ['일찍 일어나는 편이에요', 'iljjik ireonaneun pyeonieyo', 'Tôi thường dậy khá sớm']],
    text: 'Tính từ: không có phụ âm cuối thêm ㄴ 편이에요 (급하다 → 급한 편이에요), có phụ âm cuối thêm 은 편이에요 (작다 → 작은 편이에요). Động từ: thêm 는 편이에요 (먹다 → 먹는 편이에요), thường kèm 잘, 많이, 자주, 일찍. Dùng để nói về tính cách, thói quen một cách mềm mỏng, không tuyệt đối, nên rất hay dùng khi phỏng vấn. Phủ định: -(으)ㄴ/는 편이 아니에요.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '제 동생은 키가 (  ) 편이에요.', ch: ['큰', '크는', '커서', '크게'], a: 0, vi: '크다 là tính từ → 큰 편이에요', pv: 'Em tôi thuộc dạng người (  ).', chv: ['cao', 'sai: tính từ không dùng 는', 'cao nên', 'một cách cao'] },
      { ins: 'Bạn hay ăn nhiều. Nói mềm mỏng thế nào?', ch: ['저는 많이 먹는 편이에요.', '저는 많이 먹은 편이에요.', '저는 많이 먹을 편이에요.', '저는 많이 먹는 편해요.'], a: 0, vi: 'Động từ + 는 편이에요', chv: ['Tôi thuộc loại ăn nhiều.', 'sai: thói quen dùng 는', 'sai', 'sai: sau 편 là 이에요'] }
    ]
  },
  g_daehae: {
    r: 'yeouido', title: 'N에 대해서 / N에 대한 N', mean: 'về …, liên quan đến …',
    rows: [['새 제품 광고에 대해서 이야기해요', 'sae jepum gwanggoe daehaeseo iyagihaeyo', 'Nói chuyện về quảng cáo sản phẩm mới'], ['한국 문화에 대해서 알고 싶어요', 'hanguk munhwae daehaeseo algo sipeoyo', 'Tôi muốn biết về văn hoá Hàn Quốc'], ['그 문제에 대해서 어떻게 생각해요?', 'geu munjee daehaeseo eotteoke saenggakaeyo?', 'Bạn nghĩ thế nào về vấn đề đó?'], ['회사에 대해서 질문이 있어요', 'hoesae daehaeseo jilmuni isseoyo', 'Tôi có câu hỏi về công ty'], ['환경에 대한 책', 'hwangyeonge daehan chaek', 'Cuốn sách về môi trường']],
    text: 'Gắn 에 대해서 ngay sau danh từ, không đổi theo phụ âm cuối: 광고 → 광고에 대해서. Hay đi với 이야기하다, 알다, 생각하다, 질문하다, 발표하다. Đứng trước một danh từ thì dùng 에 대한 + N (환경에 대한 책 = sách về môi trường). Nói ngắn: 에 대해.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '오늘 수업에서 한국 역사(  ) 배웠어요.', ch: ['에 대해서', '에 대한', '를 위해서', '에서'], a: 0, vi: 'Học VỀ lịch sử, đứng trước động từ → 에 대해서', pv: 'Trong giờ học hôm nay tôi đã học (  ) lịch sử Hàn Quốc.', chv: ['về', 'về (chỉ đứng trước danh từ)', 'vì', 'ở'] },
      { ins: 'Chọn câu đúng', ch: ['이 문제에 대한 의견을 말해 주세요.', '이 문제에 대해서 의견이에요.', '이 문제를 대해서 의견을 말해 주세요.', '이 문제에 대하는 의견을 말해 주세요.'], a: 0, vi: 'Trước danh từ 의견 → 에 대한', chv: ['Hãy nói ý kiến về vấn đề này.', 'sai', 'sai: phải là 에', 'sai: phải là 대한'] }
    ]
  },
  g_neungejoke: {
    r: 'yeouido', title: '-는 게 좋겠어요', mean: 'nên … thì hơn (góp ý, đề xuất nhẹ nhàng)',
    rows: [['일정을 다음 주로 미루는 게 좋겠어요', 'iljeongeul daeum juro miruneun ge jokesseoyo', 'Nên lùi lịch sang tuần sau thì hơn'], ['인터넷으로 광고하는 게 좋겠어요', 'inteoneseuro gwanggohaneun ge jokesseoyo', 'Quảng cáo trên mạng thì hơn'], ['오늘은 일찍 쉬는 게 좋겠어요', 'oneureun iljjik swineun ge jokesseoyo', 'Hôm nay nên nghỉ sớm thì hơn'], ['택시를 타는 게 좋겠어요', 'taeksireul taneun ge jokesseoyo', 'Đi taxi thì hơn'], ['밤에는 커피를 안 마시는 게 좋겠어요', 'bameneun keopireul an masineun ge jokesseoyo', 'Buổi tối không uống cà phê thì hơn']],
    text: 'Gắn 는 게 좋겠어요 vào gốc động từ, không cần nhìn phụ âm cuối: 미루다 → 미루는 게 좋겠어요, 먹다 → 먹는 게 좋겠어요. 게 là 것이 nói gọn. Dùng để góp ý, đề xuất một cách lịch sự, rất hay gặp trong cuộc họp. Khuyên đừng làm: 안 -는 게 좋겠어요 hoặc -지 않는 게 좋겠어요. Cùng ý với -(으)세요 nhưng mềm hơn nhiều.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '비가 오니까 우산을 (  ) 게 좋겠어요.', ch: ['가져가는', '가져간', '가져가서', '가져가고'], a: 0, vi: '가져가다 → 가져가는 게 좋겠어요', pv: 'Trời mưa nên (  ) ô theo thì hơn.', chv: ['mang theo', 'sai: dùng 는', 'mang theo rồi nên', 'mang theo và'] },
      { ins: 'Bạn bị cảm. Đồng nghiệp góp ý:', ch: ['오늘은 집에서 쉬는 게 좋겠어요.', '오늘은 집에서 쉬는 게 좋았어요.', '오늘은 집에서 쉬기 위해서 좋겠어요.', '오늘은 집에서 쉰 게 좋겠어요.'], a: 0, vi: 'Góp ý → -는 게 좋겠어요', chv: ['Hôm nay ở nhà nghỉ thì hơn.', 'Hôm nay ở nhà nghỉ đã tốt. (sai nghĩa)', 'sai', 'sai: dùng 는'] }
    ]
  },
  g_neurago: {
    r: 'yeouido', title: '-느라고', mean: 'vì mải … nên (không làm được việc khác)',
    rows: [['보고서를 쓰느라고 잠을 못 잤어요', 'bogoseoreul sseuneurago jameul mot jasseoyo', 'Mải viết báo cáo nên không ngủ được'], ['일하느라고 점심을 못 먹었어요', 'ilhaneurago jeomsimeul mot meogeosseoyo', 'Mải làm việc nên chưa ăn trưa'], ['게임을 하느라고 숙제를 안 했어요', 'geimeul haneurago sukjereul an haesseoyo', 'Mải chơi game nên không làm bài tập'], ['전화하느라고 버스를 놓쳤어요', 'jeonhwahaneurago beoseureul nochyeosseoyo', 'Mải gọi điện nên lỡ xe buýt'], ['이사 준비하느라고 바빠요', 'isa junbihaneurago bappayo', 'Đang mải chuẩn bị chuyển nhà nên bận']],
    text: 'Bỏ 다 rồi thêm 느라고, không cần nhìn phụ âm cuối và không chia thì: 쓰다 → 쓰느라고, 먹다 → 먹느라고 (gốc có ㄹ cuối thì bỏ ㄹ: 만들다 → 만드느라고). Hai vế cùng một người làm. Vế sau là kết quả không hay hoặc lời giải thích, xin lỗi (못 잤어요, 늦었어요, 바빠요). Không dùng với tính từ, vế sau không là lời rủ, lời dặn. Khác -는 바람에 đã học: -는 바람에 là chuyện bất ngờ xảy đến, -느라고 là vì chính mình đang mải làm một việc.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '친구하고 (  ) 수업에 늦었어요.', ch: ['이야기하느라고', '이야기했느라고', '이야기하느라서', '이야기하기 위해서'], a: 0, vi: 'Không chia thì trước 느라고', pv: '(  ) với bạn nên tôi đến lớp muộn.', chv: ['mải nói chuyện', 'sai: không chia thì trước 느라고', 'sai', 'để nói chuyện'] },
      { ins: 'Câu nào dùng -느라고 đúng?', ch: ['시험 공부를 하느라고 바빠요.', '날씨가 춥느라고 감기에 걸렸어요.', '숙제를 하느라고 같이 놀아요.', '비가 오느라고 늦었어요.'], a: 0, vi: 'Mình mải làm việc gì + kết quả không hay', chv: ['Mải ôn thi nên tôi bận.', 'sai: không dùng với tính từ', 'sai: vế sau phải là kết quả không hay', 'sai: mưa không phải việc mình làm (dùng -는 바람에)'] }
    ]
  },
  g_ppeon: {
    r: 'yeouido', title: '-(으)ㄹ 뻔했어요', mean: 'suýt nữa thì … (nhưng may là không)',
    rows: [['파일이 날아갈 뻔했어요', 'pairi naragal ppeonhaesseoyo', 'Suýt nữa mất tệp'], ['늦잠을 자서 지각할 뻔했어요', 'neutjameul jaseo jigakal ppeonhaesseoyo', 'Ngủ quên nên suýt đi muộn'], ['길에서 넘어질 뻔했어요', 'gireseo neomeojil ppeonhaesseoyo', 'Suýt ngã trên đường'], ['마감을 놓칠 뻔했어요', 'magameul nochil ppeonhaesseoyo', 'Suýt trễ hạn chót'], ['너무 웃겨서 죽을 뻔했어요', 'neomu utgyeoseo jugeul ppeonhaesseoyo', 'Buồn cười muốn chết (nói quá)']],
    text: 'Gốc động từ không có phụ âm cuối thêm ㄹ 뻔했어요 (날아가다 → 날아갈 뻔했어요), có phụ âm cuối thêm 을 뻔했어요 (죽다 → 죽을 뻔했어요). Luôn ở quá khứ 뻔했어요. Nói một chuyện xấu đã gần xảy ra nhưng không xảy ra. Hay đi với 하마터면 (suýt chút nữa) ở đầu câu. Cũng dùng để nói quá: 배고파서 죽을 뻔했어요 (đói muốn chết).',
    drill: [
      { ins: 'Chọn từ đúng', ko: '길이 막혀서 비행기를 (  ) 뻔했어요.', ch: ['놓칠', '놓친', '놓쳐서', '놓치는'], a: 0, vi: '놓치다 → 놓칠 뻔했어요', pv: 'Tắc đường nên tôi suýt (  ) máy bay.', chv: ['lỡ', 'sai: dùng ㄹ', 'lỡ nên', 'sai: dùng ㄹ'] },
      { ins: '“Suýt nữa tôi quên mật khẩu” nói thế nào?', ch: ['비밀번호를 잊어버릴 뻔했어요.', '비밀번호를 잊어버렸을 뻔했어요.', '비밀번호를 잊어버릴 뻔해요.', '비밀번호를 잊어버리는 바람에 뻔했어요.'], a: 0, vi: 'Gốc + ㄹ 뻔했어요, luôn ở quá khứ', chv: ['Suýt nữa tôi quên mật khẩu.', 'sai: không chia thì trước ㄹ', 'sai: luôn là 뻔했어요', 'sai'] }
    ]
  },
  g_kkabwa: {
    r: 'yeouido', title: '-(으)ㄹ까 봐', mean: 'sợ rằng …, lo là … (nên làm gì đó, nên lo)',
    rows: [['실수할까 봐 걱정했어요', 'silsuhalkka bwa geokjeonghaesseoyo', 'Tôi đã sợ mình làm sai'], ['고기가 탈까 봐 계속 뒤집었어요', 'gogiga talkka bwa gyesok dwijibeosseoyo', 'Sợ thịt cháy nên lật liên tục'], ['늦을까 봐 택시를 탔어요', 'neujeulkka bwa taeksireul tasseoyo', 'Sợ muộn nên đi taxi'], ['비가 올까 봐 우산을 가져왔어요', 'biga olkka bwa usaneul gajyeowasseoyo', 'Sợ mưa nên mang ô'], ['잊어버릴까 봐 메모했어요', 'ijeobeorilkka bwa memohaesseoyo', 'Sợ quên nên ghi chú lại']],
    text: 'Không có phụ âm cuối thêm ㄹ까 봐 (하다 → 할까 봐), có phụ âm cuối thêm 을까 봐 (늦다 → 늦을까 봐). Dùng được với cả tính từ (춥다 → 추울까 봐). Vế trước là điều mình sợ có thể xảy ra; vế sau là việc mình làm để phòng, hoặc 걱정이에요, 걱정했어요. Vế sau không là lời rủ, lời dặn. Khác -(으)ㄹ 뻔했어요: 뻔했어요 là chuyện suýt xảy ra, -(으)ㄹ까 봐 là chuyện mình lo sẽ xảy ra.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '시험에 (  ) 봐 걱정이에요.', ch: ['떨어질까', '떨어질', '떨어지까', '떨어져서'], a: 0, vi: '떨어지다 → 떨어질까 봐', pv: 'Tôi lo là (  ) kỳ thi.', chv: ['sẽ trượt (sợ rằng)', 'sai: thiếu 까', 'sai: cần ㄹ', 'trượt nên'] },
      { ins: 'Bạn sợ trời lạnh nên mặc áo khoác. Câu nào đúng?', ch: ['추울까 봐 코트를 입었어요.', '추울까 봐 코트를 입읍시다.', '추운까 봐 코트를 입었어요.', '추울 뻔해서 코트를 입었어요.'], a: 0, vi: 'Tính từ 춥다 → 추울까 봐', chv: ['Sợ lạnh nên tôi mặc áo khoác.', 'sai: vế sau không là lời rủ', 'sai: cần ㄹ까 봐', 'sai'] }
    ]
  },
  g_deokbun: {
    r: 'yeouido', title: 'N 덕분에 / -(으)ㄴ 덕분에', mean: 'nhờ … mà (kết quả tốt, kèm lòng biết ơn)',
    rows: [['부장님 덕분에 빨리 적응했어요', 'bujangnim deokbune ppalli jeogeunghaesseoyo', 'Nhờ trưởng phòng mà tôi nhanh quen việc'], ['친구가 도와준 덕분에 이사를 잘 했어요', 'chinguga dowajun deokbune isareul jal haesseoyo', 'Nhờ bạn giúp mà chuyển nhà suôn sẻ'], ['열심히 공부한 덕분에 합격했어요', 'yeolsimhi gongbuhan deokbune hapgyeokaesseoyo', 'Nhờ học chăm mà đỗ'], ['선생님 덕분에 한국어가 늘었어요', 'seonsaengnim deokbune hangugeoga neureosseoyo', 'Nhờ thầy mà tiếng Hàn tiến bộ'], ['덕분에 잘 지내요', 'deokbune jal jinaeyo', 'Nhờ anh chị mà tôi vẫn khoẻ (câu lịch sự)']],
    text: 'Danh từ: N 덕분에 (부장님 덕분에). Động từ, chuyện đã xảy ra: không có phụ âm cuối thêm ㄴ 덕분에 (도와주다 → 도와준 덕분에), có phụ âm cuối thêm 은 덕분에 (받다 → 받은 덕분에). Vế sau là kết quả TỐT, có ý cảm ơn. Kết quả xấu thì dùng 때문에. Khi được hỏi 잘 지내요?, người Hàn hay đáp 덕분에 잘 지내요 cho lịch sự.',
    drill: [
      { ins: 'Chọn từ đúng', ko: '친구가 길을 (  ) 덕분에 쉽게 찾았어요.', ch: ['알려 준', '알려 주는', '알려 줄', '알려 줘서'], a: 0, vi: 'Chuyện đã xảy ra → 준 덕분에', pv: 'Nhờ bạn (  ) đường mà tôi tìm dễ dàng.', chv: ['đã chỉ', 'sai: chuyện đã qua dùng ㄴ', 'sai', 'chỉ cho nên'] },
      { ins: 'Câu nào dùng 덕분에 đúng?', ch: ['선배 덕분에 일을 빨리 끝냈어요.', '늦잠 덕분에 지각했어요.', '비 덕분에 옷이 젖었어요.', '감기 덕분에 회사에 못 갔어요.'], a: 0, vi: '덕분에 + kết quả tốt', chv: ['Nhờ đàn chị mà tôi xong việc nhanh.', 'sai: kết quả xấu dùng 때문에', 'sai: kết quả xấu', 'sai: kết quả xấu'] }
    ]
  }
});

TESTS.yeouido = [
  { sec: 'nghe', audio: '왜 우리 회사에 지원했어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['무역 일을 배우기 위해서 지원했어요.', '내일 지원할 거예요.', '이력서예요.', '네, 지원했어요.'], a: 0, vi: 'Hỏi 왜 (vì sao) → trả lời mục đích, lý do.', pv: 'Sao bạn ứng tuyển vào công ty chúng tôi?', chv: ['Tôi ứng tuyển để học nghề thương mại.', 'Mai tôi sẽ ứng tuyển.', 'Là CV.', 'Vâng, tôi đã ứng tuyển.'] },
  { sec: 'nghe', audio: '회의가 몇 시에 있어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['오후 세 시에 있어요.', '회의실에 있어요.', '네, 회의가 있어요.', '팀장님이 해요.'], a: 0, vi: 'Hỏi 몇 시 → trả lời giờ.', pv: 'Cuộc họp lúc mấy giờ?', chv: ['Lúc 3 giờ chiều.', 'Ở phòng họp.', 'Vâng, có họp.', 'Trưởng nhóm làm.'] },
  { sec: 'nghe', audio: '보고서 마감이 언제예요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['이번 주 금요일까지예요.', '보고서를 썼어요.', '이메일로 보내요.', '마감이 없어요?'], a: 0, vi: 'Hỏi 언제 → trả lời thời gian.', pv: 'Hạn nộp báo cáo là khi nào?', chv: ['Đến thứ Sáu tuần này.', 'Tôi đã viết báo cáo.', 'Gửi bằng email.', 'Không có hạn à?'] },
  { sec: 'nghe', audio: '어제 왜 회식에 안 왔어요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['일을 하느라고 못 갔어요. 죄송해요.', '회식이 재미있었어요.', '내일 갈게요.', '고기를 먹었어요.'], a: 0, vi: 'Hỏi lý do không đến → giải thích và xin lỗi.', pv: 'Hôm qua sao bạn không đến buổi liên hoan?', chv: ['Tôi mải làm việc nên không đi được. Xin lỗi.', 'Liên hoan vui lắm.', 'Mai tôi sẽ đi.', 'Tôi đã ăn thịt.'] },
  { sec: 'nghe', audio: '성격이 어때요?', ins: 'Nghe và chọn câu trả lời đúng.', ch: ['밝고 성실한 편이에요.', '스물다섯 살이에요.', '베트남 사람이에요.', '회사원이에요.'], a: 0, vi: 'Hỏi tính cách → nói tính cách.', pv: 'Tính cách bạn thế nào?', chv: ['Tôi khá vui vẻ và chăm chỉ.', '25 tuổi.', 'Người Việt Nam.', 'Nhân viên công ty.'] },
  { sec: 'nghe', audio: '내일 회의가 다음 주 월요일로 미뤄졌어요. 그래서 발표 자료는 금요일까지 보내 주면 돼요.', ins: 'Có chuyện gì?', ch: ['Họp lùi sang thứ Hai tuần sau, gửi tài liệu trước thứ Sáu', 'Họp vẫn vào ngày mai', 'Không cần tài liệu nữa', 'Cuộc họp bị huỷ'], a: 0, vi: '다음 주 월요일로 미뤄졌어요 = đã lùi sang thứ Hai tuần sau', pv: 'Cuộc họp ngày mai đã lùi sang thứ Hai tuần sau. Vì vậy tài liệu thuyết trình gửi trước thứ Sáu là được.' },
  { sec: 'đọc', ko: '채용 공고\n한빛무역에서 신입 사원을 뽑습니다.\n한국어를 잘하는 사람은 지원하세요.\n서류 마감: 9월 30일', ins: 'Câu nào đúng?', ch: ['Cần người giỏi tiếng Hàn, hạn nộp hồ sơ 30/9', 'Tuyển người có 10 năm kinh nghiệm', 'Phỏng vấn ngày 30/9', 'Chỉ tuyển người Hàn'], a: 0, vi: '한국어를 잘하는 사람 = người giỏi tiếng Hàn; 서류 마감 = hạn nộp hồ sơ.', pv: 'Thông báo tuyển dụng. Công ty Hanbit tuyển nhân viên mới. Người giỏi tiếng Hàn hãy ứng tuyển. Hạn nộp hồ sơ: 30 tháng 9.' },
  { sec: 'đọc', ko: '가: 길이 많이 막혀요.\n나: 그럼 지하철을 타는 (    ).', ins: 'Chọn từ điền vào chỗ trống.', ch: ['게 좋겠어요', '덕분에', '바람에', '뻔했어요'], a: 0, vi: 'Góp ý → -는 게 좋겠어요.', pv: 'A: Đường tắc lắm.  B: Vậy (  ) đi tàu điện ngầm.', chv: ['thì hơn', 'nhờ', 'vì (kết quả không hay)', 'suýt'] },
  { sec: 'đọc', ko: '가: 마감 시간 지켰어요?\n나: 네, 하마터면 (    ) 뻔했어요.', ins: 'Chọn từ điền vào chỗ trống.', ch: ['늦을', '늦는', '늦어서', '늦게'], a: 0, vi: 'Gốc + (으)ㄹ 뻔했어요: 늦을 뻔했어요.', pv: 'A: Bạn kịp hạn chót không?  B: Vâng, suýt nữa thì (  ).', chv: ['muộn', 'sai', 'muộn nên', 'một cách muộn'] },
  { sec: 'đọc', ko: '저는 작년에 여의도에 있는 회사에 취직했어요. 처음에는 실수할까 봐 걱정했지만 동료들 덕분에 빨리 적응했어요.', ins: 'Câu nào đúng?', ch: ['Nhờ đồng nghiệp mà nhanh quen việc', 'Vào công ty năm nay', 'Chưa bao giờ lo lắng', 'Công ty ở Ilsan'], a: 0, vi: '동료들 덕분에 빨리 적응했어요 = nhờ đồng nghiệp mà nhanh quen việc.', pv: 'Năm ngoái tôi vào làm ở một công ty tại Yeouido. Lúc đầu tôi sợ mình làm sai nhưng nhờ các đồng nghiệp mà tôi nhanh quen việc.' }
];

Object.assign(NPCS, {
  kwon: { name: 'Chị Kwon', ko: '인사팀 권 과장', topic: 'interview' },
  jaewon: { name: 'Anh Jaewon', ko: '마케팅팀 이재원 팀장', topic: 'meeting' },
  sumin: { name: 'Chị Sumin', ko: '선배 직원 수민', topic: 'deadline' },
  gobujang: { name: 'Ông Go', ko: '고 부장님', topic: 'dinner' },
  yang: { name: 'Bà Yang', ko: '한빛무역 양 대표', topic: 'test' }
});

QUEST.done_apt = { text: 'Đi tàu điện ngầm đến Yeouido để học vùng 3 của TOPIK 2', npc: null };
Object.assign(QUEST, {
  interview: { text: 'Đi phỏng vấn xin việc với chị Kwon trước toà nhà công ty Hanbit', npc: 'kwon' },
  meeting: { text: 'Dự cuộc họp đầu tiên với anh Jaewon, trưởng nhóm', npc: 'jaewon' },
  deadline: { text: 'Nói chuyện với chị Sumin ở quán cà phê về bản báo cáo', npc: 'sumin' },
  dinner: { text: 'Đi liên hoan công ty với ông Go ở quán thịt nướng', npc: 'gobujang' },
  test_yeouido: { text: 'Thi thử với bà Yang, giám đốc công ty, ở công viên Yeouido', npc: 'yang' },
  done_yeouido: { text: 'Vùng tiếp theo của TOPIK 2 sẽ mở ở bản sau. Ôn từ và ngữ pháp trong Sổ từ nhé', npc: null }
});

TEST_INTRO.yeouido = [
  { s: 'npc', ko: '어서 오세요. 저는 한빛무역 대표예요.', rom: 'eoseo oseyo. jeoneun hanbinmuyeok daepyoyeyo.', vi: 'Chào bạn. Tôi là giám đốc công ty Hanbit.' },
  { s: 'npc', ko: '토픽 2급 세 번째 시험이에요. 잘 들어 보세요!', rom: 'topik igeup se beonjjae siheomieyo. jal deureo boseyo!', vi: 'Đây là bài thi thứ ba của TOPIK cấp 2. Nghe thật kỹ nhé! 6 câu nghe, 4 câu đọc, giống đề TOPIK I.' }
];
