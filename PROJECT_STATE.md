# PROJECT_STATE — Hàn Du Ký (한유기 · 韓遊記)

> File điều phối trung tâm. Không xoá lịch sử; chỉ thêm hoặc đổi trạng thái.

- **Dự án:** game học tiếng Hàn cho người Việt. Người chơi đi lại trong một thế giới chia vùng, mỗi vùng là một nhóm chủ đề của một cấp TOPIK. Luyện nghe, đọc và viết. Điện thoại, màn hình ngang, miễn phí.
- **Ngày khởi tạo:** 2026-12-22.
- **Loại dự án:** Mới (Track A).
- **Giai đoạn hiện tại:** bản 0.36 (chọn thẳng TOPIK và vùng muốn học, cảnh 3D, tiếng môi trường và bản đồ cho cả 33 vùng) = Vùng 1 Làng + Vùng 2 Chợ + Vùng 3 Trường tiếng Hàn + Vùng 4 Công viên sông Hàn + Vùng 5 Bãi biển Haeundae + Vùng 6 Phố Myeongdong + Vùng 7 Làng Hanok Jeonju + Vùng 8 Đảo Jeju + Vùng 9 Phố đại học Sinchon (đủ TOPIK 1, 9 vùng) + Vùng 10 Khu trượt tuyết Pyeongchang (TOPIK 2 vùng 1) + Vùng 11 Khu chung cư Ilsan (TOPIK 2 vùng 2) + Vùng 12 Phố văn phòng Yeouido (TOPIK 2 vùng 3) + Vùng 13 Cố đô Gyeongju (TOPIK 2 vùng 4) + Vùng 14 Vịnh sinh thái Suncheon (TOPIK 2 vùng 5) + Vùng 15 Thành phố sân bay Incheon (TOPIK 2 vùng 6, đủ TOPIK 2) + Vùng 16 Phố truyền thông Sangam (TOPIK 3 vùng 1) + Vùng 17 Thành phố khoa học Daejeon (TOPIK 3 vùng 2) + Vùng 18 Làng văn hoá Gamcheon ở Busan (TOPIK 3 vùng 3) + Vùng 19 Bãi biển Gwangalli ở Busan (TOPIK 3 vùng 4) + Vùng 20 Làng Hahoe ở Andong (TOPIK 3 vùng 5) + Vùng 21 Thành phố hồ Chuncheon (TOPIK 3 vùng 6, đủ TOPIK 3) + Vùng 22 Phố Seongsu và rừng Seoul (TOPIK 4 vùng 1) + Vùng 23 Daegu giữa mùa hè (TOPIK 4 vùng 2) + Vùng 24 Sokcho và núi Seorak mùa thu (TOPIK 4 vùng 3) + Vùng 25 Gwanghwamun mùa tuyết (TOPIK 4 vùng 4) + Vùng 26 Đồi chè Boseong mùa xuân (TOPIK 4 vùng 5) + Vùng 27 Thành phố sách Paju mùa mưa (TOPIK 4 vùng 6, đủ TOPIK 4) + Vùng 28 Thành phố công nghiệp Ulsan cuối hè (TOPIK 5 vùng 1) + Vùng 29 Thành phố hành chính Sejong đầu thu (TOPIK 5 vùng 2) + Vùng 30 Thành phố nghệ thuật Gwangju cuối thu (TOPIK 5 vùng 3) + Vùng 31 Cheongju quê hương sách in Jikji đầu đông (TOPIK 5 vùng 4) + Vùng 32 Mokpo thành phố cảng giữa mùa đông (TOPIK 5 vùng 5) + Vùng 33 Goheung thị trấn vũ trụ đầu xuân (TOPIK 5 vùng 6, đủ TOPIK 5), ngữ pháp, giọng Hàn thu sẵn, nhạc và tiếng bấm. Duyệt 1 đã ĐỒNG Ý ngày 2026-12-22.
- **Link chơi:** artifact https://claude.ai/artifact/3GTcLC26ePzKwD6Gq4woZG và GitHub Pages https://lihyang2003.github.io/hoctienghanonline/game/ (tự cập nhật vài phút sau mỗi lần đẩy lên nhánh main).
- **Cổng:** Duyệt 1 = bản 0.1 Vùng 1, đã ĐỒNG Ý ngày 2026-12-22. Không tự duyệt.
- **Phạm vi dùng:** chỉ dùng nội bộ, không phát hành (chủ dự án, 2026-12-22), nên giọng edge-tts dùng được.

## Quyết định của chủ dự án
- 2026-12-30: người học vào thẳng vùng của TOPIK mình muốn, không cần học xong cấp thấp hơn. Không vùng nào được khoá.
- 2026-12-30: cảnh không được xoay khi nhân vật di chuyển, bản đồ chỉ trượt theo hướng đi; mỗi vùng có ô tròn bản đồ và bản đồ tổng quan.
- 2026-12-22: thế giới mở kiểu bán mở. Mỗi cấp TOPIK có nhiều vùng, mỗi vùng chứa vài chủ đề của cấp đó.
- 2026-12-22: người học là người Việt; chơi trên điện thoại; miễn phí; màn hình ngang; làm Vùng 1 TOPIK 1 trước.
- 2026-12-22: chữ Hàn nào cũng phải xem được nghĩa tiếng Việt, có hướng dẫn tiếng Việt.
- 2026-12-22: làm tiếp Vùng 2 Khu chợ; thêm âm thanh (nhạc nền, tiếng bấm, giọng đọc để nghe); thêm học ngữ pháp.
- 2026-12-22: TOPIK 2 có 6 vùng; làm vùng 1 của TOPIK 2 trước (Claude chọn chủ đề khu trượt tuyết Pyeongchang).
- 2026-12-23: TOPIK 3 có 6 vùng; làm vùng 1, 2, 3 của TOPIK 3 (Vùng 16, 17, 18). Làm lại trang chủ cho đẹp, không bị tràn.

## Lựa chọn Claude tự đặt (chủ dự án chưa chốt)
- Tên game "Hàn Du Ký", làng "Làng Hoa Anh Đào (벚꽃 마을)", 2 nhân vật Mai (마이) và Hoàng (호앙; đổi từ Nam theo Duyệt 1).
- Web (canvas 2D, không thư viện), đăng làm artifact riêng tư trên claude.ai. Hình vẽ bằng code, không dùng ảnh AI, không tốn phí.
- Giọng đọc (từ 0.2): giọng Microsoft Neural tạo sẵn bằng edge-tts (SunHi nữ, InJoon nam, Hyunsu nam), mỗi người dân một giọng và cao độ riêng, có bản đọc chậm. Câu chưa thu thì dùng giọng của máy (Web Speech). Lưu ý: edge-tts dùng dịch vụ đọc trong trình duyệt Edge, điều khoản cho dùng thương mại chưa rõ; trước khi phát hành chính thức nên đổi sang dịch vụ có giấy phép (Azure TTS trả phí, hoặc thu giọng người thật).
- Viết: bàn phím Hangul tự làm trong game (kiểu 2 hàng chuẩn Hàn Quốc), có nút Gợi ý chỉ phím cần bấm. Chưa có tập viết tay theo nét.
- Thi thử: 10 câu dạng giống đề TOPIK I (6 nghe, 4 đọc), tự soạn, không chép đề thật. Đạt 7/10.
- Lưu tiến trình trong trình duyệt (localStorage).
- Chủ đề Vùng 11 (khu chung cư Ilsan: chuyển nhà, báo hỏng, tiếng ồn hàng xóm, nhận hàng giao) do Claude chọn; bỏ chủ đề phân loại rác vì các từ 분리수거, 쓰레기, 버려요 đã có ở vùng trước.
- Chủ đề Vùng 12 (phố văn phòng Yeouido: phỏng vấn xin việc, cuộc họp đầu tiên, báo cáo và hạn chót, liên hoan công ty) do Claude chọn, vì TOPIK II hỏi nhiều về công việc. Mã vùng là yeouido (không dùng office vì đã là tên một kiểu nhân vật).
- Chủ đề Vùng 13 (cố đô Gyeongju: tham quan di tích, chuyện xưa Silla, lễ hội đèn lồng, đổi trả đồ lưu niệm) do Claude chọn, vì TOPIK II hay hỏi về văn hoá, lịch sử và khiếu nại. Mã vùng là gyeongju; mã nhân vật seoguide và dohyunv vì seo và dohyun đã có.
- Chủ đề Vùng 14 (vịnh sinh thái Suncheon: bảo vệ môi trường, thời tiết và thiên tai, ngắm chim di cư, một ngày làm nông) do Claude chọn, vì TOPIK II hay hỏi về môi trường, khí hậu và đời sống nông thôn. Mã vùng là suncheon; mã nhân vật taehow, ryubird, ohfarm, hanjang để không trùng mã cũ; chữ đầu biển hiệu là w_.
- Chủ đề Vùng 15 (thành phố sân bay Incheon: gia hạn visa, khám ở bệnh viện lớn, làm tình nguyện, ra sân bay về nước) do Claude chọn, vì đây là việc thật người Việt ở Hàn hay gặp và hợp làm vùng kết thúc TOPIK 2. Mã vùng là incheon; mã nhân vật jangofc, drlim, soheevol, minjiair, kwonjang; chữ đầu biển hiệu là n_. Cổng phía đông (tàu sân bay) đi tới Vùng 16.
- Chủ đề Vùng 16 (phố truyền thông Sangam DMC: tin tức, lên sóng truyền hình, quảng cáo, mạng xã hội và YouTube) do Claude chọn, vì TOPIK II cấp 3 hay hỏi về tin tức, quảng cáo và đời sống mạng. Mã vùng là sangam; mã nhân vật reporterha, pdkang, minaad, junyt, baedir; chữ đầu biển hiệu là o_. Cổng phía đông (tàu KTX) đi tới Vùng 17 Daejeon.
- Chủ đề Vùng 17 (thành phố khoa học Daejeon: phát minh, robot và trí tuệ nhân tạo, vũ trụ và ngắm sao, làm thí nghiệm) do Claude chọn, vì TOPIK II cấp 3 hay có bài đọc về khoa học, công nghệ và AI. Mã vùng là daejeon; mã nhân vật drnoh, engyoon, astrosong, labmin, profseok; chữ đầu biển hiệu là e_. Cổng phía đông (tàu KTX) đi tới Vùng 18 Gamcheon (Busan).
- Chủ đề Vùng 18 (làng văn hoá Gamcheon ở Busan: tranh tường và triển lãm, tính cách, hiểu lầm và làm lành, đám cưới) do Claude chọn, vì TOPIK II cấp 3 hay hỏi về nghệ thuật, tính cách và quan hệ giữa người với người. Mã vùng là gamcheon; mã nhân vật painterkim, cafehan, yerinfr, bridehana, elderpark; chữ đầu biển hiệu là v_. Cổng phía đông (tàu điện ngầm) đi tới Vùng 19 Gwangalli.
- Chủ đề Vùng 19 (bãi biển Gwangalli ở Busan lúc chạng vạng: lễ hội pháo hoa, cổ vũ bóng chày, khiếu nại ở khách sạn, an toàn khi tắm biển) do Claude chọn, vì TOPIK II cấp 3 hay hỏi về lễ hội, thể thao, cách phàn nàn lịch sự và quy định an toàn. Mã vùng là gwangalli; mã nhân vật festjeon, fansua, frontkang, rescuejo, yachtchoi; chữ đầu biển hiệu là l_. Cổng phía đông (xe buýt liên tỉnh) đi tới Vùng 20 Hahoe.
- Chủ đề Vùng 20 (làng cổ Hahoe ở Andong chiều thu dịp Chuseok: Tết Trung thu, lễ nghi và khác biệt văn hoá, múa mặt nạ, khám Đông y) do Claude chọn, vì TOPIK II cấp 3 hay hỏi về ngày lễ, phép lịch sự, văn hoá truyền thống và sức khoẻ. Mã vùng là hahoe; mã nhân vật grandokja, elderryu, talminjae, hanuiheo, ferryjang; chữ đầu biển hiệu là f_. Cổng phía đông đi Vùng 21 Chuncheon (xe buýt liên tỉnh).
- Chủ đề Vùng 21 (thành phố hồ Chuncheon cuối đông, mùa lễ tốt nghiệp: tiết kiệm và chi tiêu, làn sóng Hàn Quốc và phim truyền hình, thi bằng lái xe, tốt nghiệp và chia tay) do Claude chọn, vì TOPIK II cấp 3 hay hỏi về tiền bạc, văn hoá đại chúng, luật giao thông và các dịp chia tay; vùng này khép lại TOPIK 3 nên bài thi do thầy hiệu trưởng trường tiếng Hàn chấm. Mã vùng là chuncheon; mã nhân vật bankseo, guidekang, driveback, teacherim, principal; chữ đầu biển hiệu là r_. Cổng phía đông đi Vùng 22 Seongsu (tàu ITX-Cheongchun).
- Chủ đề Vùng 22 (phố Seongsu và rừng Seoul đầu hè: khởi nghiệp, cân bằng công việc và cuộc sống, mua bán đồ cũ, nuôi thú cưng) do Claude chọn, vì TOPIK II cấp 4 hay hỏi về đời sống công sở, kinh tế và các vấn đề xã hội gần gũi; Seongsu là khu xưởng cũ thành phố khởi nghiệp, có chợ đồ cũ và rừng Seoul. Mã vùng là seongsu; mã nhân vật founderyoon, remotekim, secondpark, dogjung, shoemakeroh; chữ đầu biển hiệu là g_. Cổng phía đông đi Vùng 23 Daegu (tàu KTX).
- Chủ đề Vùng 23 (Daegu giữa mùa hè: khám sức khỏe, tập luyện và ăn uống, sức khỏe tinh thần, nắng nóng) do Claude chọn, vì TOPIK II cấp 4 hay hỏi về sức khỏe, lối sống và thời tiết khắc nghiệt; Daegu nổi tiếng nóng nhất Hàn Quốc (“대프리카”) và có chợ thuốc bắc 약령시 lâu đời. Mã vùng là daegu; mã nhân vật drseo, trainerbae, counselmin, shelterkang, herbmaster; chữ đầu biển hiệu là dg_. Cổng phía đông đi Vùng 24 Sokcho (xe buýt cao tốc).
- Chủ đề Vùng 24 (Sokcho và núi Seorak mùa thu: bảo vệ thiên nhiên, biến đổi khí hậu, rác thải và tái chế, tiết kiệm năng lượng) do Claude chọn, vì TOPIK II cấp 4 hay hỏi về môi trường; núi Seorak là vườn quốc gia nổi tiếng mùa lá phong, có sơn dương 산양 là loài nguy cấp, và Sokcho có làng Abai, phà kéo dây 갯배. Mã vùng là sokcho; mã nhân vật rangerchoi, climateyoon, cleanerjo, pensionlee, abaigran; người đi đường skc1–skc7 (không dùng sk1–sk3 vì trùng người trượt tuyết Vùng 10); chữ đầu biển hiệu là sk_. Cổng phía đông đi Vùng 25 Gwanghwamun (xe buýt đi Seoul).
- Chủ đề Vùng 25 (Gwanghwamun mùa tuyết: báo chí và tin giả, thủ tục hành chính, lịch sử Joseon, chia sẻ mùa đông) do Claude chọn, vì TOPIK II cấp 4 hay hỏi về truyền thông, đời sống công dân, lịch sử và việc thiện; quảng trường Gwanghwamun ở trung tâm Seoul có tượng vua Sejong, tượng tướng Yi Sun-sin, cổng chính cung Gyeongbokgung và suối Cheonggyecheon, mùa đông có lễ hội ánh sáng và việc chuyền than tổ ong 연탄 cho nhà khó khăn. Mã vùng là gwanghwamun; mã nhân vật deskjin, minwonyu, palacehan, shareoh, sumunjang; người đi đường ghc1–ghc7, tình nguyện viên ghv1–ghv3, lính gác ghg1–ghg2; chữ đầu biển hiệu là gh_. Không dùng tên tổ chức thật. Cổng phía đông đi Vùng 26 Boseong (xe buýt đi Boseong).
- Chủ đề Vùng 26 (Đồi chè Boseong mùa xuân: văn hóa trà, về quê làm nông, khoảng cách thế hệ, đặc sản và bán hàng trực tuyến) do Claude chọn, vì TOPIK II cấp 4 hay hỏi về truyền thống, nông thôn già đi, quan hệ giữa các thế hệ và kinh tế địa phương; Boseong ở tỉnh Jeollanam-do có đồi chè xanh xếp tầng nổi tiếng, đường hàng tuyết tùng, lễ hội trà xanh đầu tháng 5. Mã vùng là boseong; mã nhân vật teamaster, farmerkang, grandmajeong, livepark, icecreamkim; người đi đường bsc1–bsc7, người hái chè bsp1–bsp3, bà bán rau rừng bsg1; chữ đầu biển hiệu là bs_. Không dùng tên công ty hay đồi chè có thật. Cổng phía đông đi Vùng 27 Paju (xe buýt đi Paju).
- Chủ đề Vùng 27 (Thành phố sách Paju mùa mưa: xuất bản và biên tập, bản quyền và đạo văn, mùa mưa và đời sống, học tập suốt đời) do Claude chọn, vì TOPIK II cấp 4 hay hỏi về sách và đọc, sở hữu trí tuệ, thời tiết cực đoan và giáo dục người lớn; Paju có thành phố sách (출판도시) tập trung nhà xuất bản, xưởng in, hiệu sách, gần làng nghệ thuật Heyri, và mùa mưa dầm (장마) cuối tháng 6 đến tháng 7. Chủ đề nghệ thuật bị bỏ vì các từ 전시회, 작품, 감상, 화가… đã có ở vùng trước. Mã vùng là paju; mã nhân vật editoryoo, authorbaek, bookcafeshin, latebloomer, printerjung; người đi đường che ô pjc1–pjc6, trẻ mặc áo mưa pjc7, pjk1, pjk2, khách và người xem pjs1–pjs4; chữ đầu biển hiệu là pj_. Không dùng tên nhà xuất bản có thật; không ghi năm lập thành phố sách. Đây là vùng cuối TOPIK 4; cổng phía đông đi Vùng 28 Ulsan (tàu KTX đi Ulsan).
- Chủ đề Vùng 28 (Thành phố công nghiệp Ulsan cuối hè: kinh tế và giá cả, lao động và việc làm, công nghiệp và đổi mới, hồi sinh dòng sông) do Claude chọn, vì TOPIK II cấp 5 hay hỏi về kinh tế, việc làm, công nghệ và môi trường; Ulsan là thành phố của xưởng đóng tàu, ô tô và hóa dầu, có sông Taehwa từng ô nhiễm rồi được phục hồi (cá hồi quay về, rừng tre 십리대숲, cò trắng), tranh khắc đá Bangudae và làng cá voi Jangsaengpo. Mã vùng là ulsan; mã nhân vật ecojoo, safetykwak, engineerseol, riverbong, whalego; người đi đường ulc1–ulc7, trẻ ở đài phun uls1, uls2, khách xem tranh khắc uls3, tài xế ở trạm hydro uls4; chữ đầu biển hiệu là ul_. Không dùng tên công ty có thật. Từ 복원 đã có ở Gwanghwamun (bogwon) nên chủ đề sông dùng 생물 다양성. Cổng phía đông đi Vùng 29 Sejong (tàu KTX đi Sejong).
- Chủ đề Vùng 29 (Thành phố hành chính Sejong đầu thu: chính sách và hành chính, pháp luật và quyền lợi, dân số và gia đình, chữ Hangeul và tiếng Hàn) do Claude chọn, vì TOPIK II cấp 5 hay hỏi về chính sách, luật, dân số và ngôn ngữ; Sejong là thành phố hành chính có khu chính phủ với vườn trên mái, thư viện quốc gia mái cong như trang sách, xe đạp công cộng 어울링, đường xe buýt nhanh, công viên hồ, sông Geum và cầu tròn 이응다리, tên thành phố đặt theo vua Sejong. Mã vùng là sejong; mã nhân vật officerhan, lawyernam, momyoon, linguistkang, bikejeon; người đi đường sjc1–sjc7, người chụp ảnh hoa sjs1, trẻ ở sân chơi sjk1, sjk2; chữ đầu biển hiệu là sj_. Không dùng tên cơ quan hay người có thật ngoài tên địa danh. Thêm đồ wrench (cờ lê) cho drawChibi. Văn phòng tư vấn pháp luật chỉ có biểu tượng cán cân, không có chữ Hàn. Cổng phía đông đi Vùng 30 Gwangju (tàu KTX đi Gwangju).
- Chủ đề Vùng 30 (Thành phố nghệ thuật Gwangju cuối thu: mỹ thuật đương đại, văn học và nhà văn, pansori và quốc nhạc, triết học và đạo đức) do Claude chọn, vì TOPIK II cấp 5 hay có bài đọc về nghệ thuật, văn học, văn hóa truyền thống và các vấn đề đạo đức; Gwangju có triển lãm Biennale, Trung tâm Văn hóa châu Á, khu Yangnim có nhà gạch đỏ cũ và làng Chim cánh cụt treo đồ cũ trên tường, phố 충장로, núi Mudeung và sông Yeongsan, miền Jeolla nổi tiếng pansori và kimchi. Mã vùng là gwangju; mã nhân vật curatorbaek, poetmoon, singerim, profkwon, gogumaoh; người đi đường gwc1–gwc7, người vẽ tranh gws1, hai bà muối kimchi gwa1, gwa2, trẻ xem diễn gwk1, gwk2; chữ đầu biển hiệu là gw_. Không dùng tên người có thật. Thêm đồ rgloves (găng cao su đỏ) và brush (cọ vẽ) cho drawChibi. Ngôi nhà gạch đỏ không có chữ Hàn. Từ 판소리 có mã pansoriart để khỏi trùng mã chủ đề pansori; ngữ pháp -(으)ㅁ으로써 có mã g_eumsseo vì g_eumeuro đã là -(으)므로 ở Vùng 25. Cổng phía đông đi Vùng 31 Cheongju (tàu KTX đi Cheongju).
- Chủ đề Vùng 31 (Cheongju quê hương sách in Jikji đầu đông: y tế và bảo hiểm, tâm lý con người, công nghệ sinh học, ghi chép và nghề in) do Claude chọn, vì TOPIK II cấp 5 hay có bài đọc về chế độ y tế, tâm lý học, khoa học sự sống và di sản tư liệu; Cheongju có khu khoa học sự sống Osong, Bảo tàng in cổ nơi in sách Jikji (sách in chữ kim loại cổ nhất còn lại, bản duy nhất đang ở Thư viện Quốc gia Pháp), làng bích họa Suamgol, phố Seongan-gil, thành núi Sangdang và suối Musim. Mã vùng là cheongju; mã nhân vật doctorseong, counselorna, researcherpyo, guidejin, sweeperguk; người đi đường cjc1–cjc7, người bán bánh trứng cjs1, người bán bánh bao cjs2, hai trẻ chơi tuyết cjk1, cjk2; chữ đầu biển hiệu là cj_. Không dùng tên người có thật. Người thi thử là công nhân vệ sinh môi trường quét tuyết, vì cảnh chia than tổ ong đã có ở Vùng 25. Thêm đồ earmuff (bịt tai lông) và snowball (nắm tuyết) cho drawChibi. Phòng tư vấn tâm lý chỉ có biểu tượng trái tim và chiếc lá, không có chữ Hàn. Từ 훼손되다 có mã hwesondoeda vì hweson đã là 훼손하다 ở Vùng 24. Tuyết rơi dùng chung cách vẽ với Vùng 10, 21 và 25, không có bướm. Cổng phía đông đi Vùng 32 Mokpo (tàu KTX đi Mokpo).
- Chủ đề Vùng 32 (Mokpo thành phố cảng giữa mùa đông: ngoại giao và quan hệ quốc tế, xã hội đa văn hóa, biển và nghề cá, lịch sử cận đại) do Claude chọn, vì TOPIK II cấp 5 hay có bài đọc về quan hệ quốc tế, gia đình đa văn hóa, tài nguyên biển và thời kỳ cận đại; Mokpo là cảng mở cửa năm 1897, có Bảo tàng lịch sử cận đại, nhiều gia đình đa văn hóa và nghề nuôi rong biển. Chị Thu ở trung tâm hỗ trợ gia đình đa văn hóa là người Việt (Hà Nội) để người học thấy gần gũi. Cờ trên nhà giao lưu quốc tế chỉ có cờ Hàn, cờ Việt và ba cờ giao lưu vẽ chung chung, cố ý không giống cờ nước nào khác. Từ 다문화 사회 có mã damunhwasahoe vì damunhwa đã là 다문화 가정 ở Vùng 15. Chữ Hàn trên cảnh đều là từ khám phá; tranh tường trung tâm đa văn hóa chỉ có bàn tay và trái tim, không có chữ. Tuyết rơi dùng chung cách vẽ với Vùng 31, không có bướm. Là vùng cuối hiện có, chưa có cổng phía đông.

## Nội dung Vùng 1
| Chủ đề | Nhân vật | Từ và câu |
|---|---|---|
| Chào hỏi 인사 | Bà Kim, sân làng | 10 |
| Giới thiệu 자기소개 | Minjun, bên ao sen | 15 |
| Gia đình 가족 | Jiwoo, nhà mái xanh | 25 |
| Nhà cửa 집 | Cô chủ nhà trọ | 17 |
| Khám phá 마을 | 9 biển hiệu, cái cây, con mèo | 11 |
| Thi thử | Trưởng thôn, nhà văn hoá | 10 câu |

## Nội dung Vùng 2 · Chợ Hoa Anh Đào 벚꽃 시장
| Chủ đề | Nhân vật | Từ và câu |
|---|---|---|
| Số và tiền 숫자 | Ông Han, sạp bánh gạo | 19 |
| Đồ ăn 음식 | Cô Park, sạp hoa quả | 19 |
| Mua sắm 쇼핑 | Chị Soyeon, sạp quần áo | 15 |
| Gọi món 주문 | Bác chủ quán, quán Matna | 16 |
| Khám phá 시장 | 11 biển hiệu, cầu, đèn lồng, chó con | 12 |
| Thi thử | Ông Choi, phòng quản lý chợ | 10 câu |

## Nội dung Vùng 3 · Trường tiếng Hàn 한국어 학교
| Chủ đề | Nhân vật | Từ và câu |
|---|---|---|
| Trường lớp 학교 | Cô Lee, cửa trường | 21 |
| Giờ và ngày 시간 | Chú bảo vệ, cổng trường | 30 |
| Một ngày của tôi 하루 | Yuki (bạn người Nhật), trước thư viện | 21 |
| Đi lại 교통 | Anh Junho, ga 봄역 | 21 |
| Khám phá 거리 | 10 biển hiệu, cột cờ, đèn giao thông, chim bồ câu | 11 |
| Thi thử | Thầy hiệu trưởng Kang, sân trường | 10 câu |

Bản đồ 2200×1300: thư viện, hiệu sách, trường có đồng hồ chạy theo giờ thật, quán cà phê, ga tàu điện; sân trường có rào, cổng, cột cờ; đường hai làn có xe con, taxi, xe buýt chạy; đèn giao thông đổi màu, xe dừng khi đèn đỏ hoặc khi người chơi đứng trên vạch sang đường; phía nam là công viên, chung cư, bãi xe đạp.

## Nội dung Vùng 4 · Công viên sông Hàn 한강 공원
| Chủ đề | Nhân vật | Từ và câu |
|---|---|---|
| Thời tiết và mùa 날씨 | Ông Oh đang thả diều, bãi cỏ | 21 |
| Sở thích 취미 | Anh Hyun hát rong với ghi-ta | 23 |
| Cơ thể và sức khoẻ 몸과 건강 | Cô y tá Seo, lều sơ cứu | 21 |
| Hẹn gặp, gọi điện 약속 | Sora, bến thuyền | 18 |
| Khám phá 한강 | 11 biển hiệu và đồ vật, đàn vịt | 12 |
| Thi thử | Chị Min, quầy thông tin 안내소 | 10 câu |

Bản đồ 2400×1150: đường ven sông trên cao, quầy 매점, lều sơ cứu, quầy thông tin; đường xe đạp; bãi cỏ có đài phun nước chạy, lều cắm trại, diều bay, bàn ô; lối đi gỗ, lan can; sông có cầu xe chạy, bến thuyền đi ra được, du thuyền neo và một du thuyền chạy ngang. Cổng phía tây về trường; trường có cổng phía đông ra sông.

## Nội dung Vùng 5 · Bãi biển Haeundae 해운대 해변
| Chủ đề | Nhân vật | Từ và câu |
|---|---|---|
| Du lịch 여행 | Chị Yuna hướng dẫn viên, quầy vé 매표소 | 19 |
| Khách sạn và vị trí 호텔 | Anh Park lễ tân, khách sạn 바다 호텔 | 17 |
| Bưu điện 우체국 | Chú Jung, bưu điện và hòm thư | 18 |
| Sinh nhật 생일 | Bé Dami, tiệc trên bãi cát | 18 |
| Khám phá 해운대 | 11 biển hiệu và đồ vật, hải âu | 12 |
| Thi thử | Thuyền trưởng Bae, ngọn hải đăng | 10 câu |

Bản đồ 2400×1200: vỉa hè gạch đỏ có khách sạn, bưu điện, quán 횟집, tiệm bánh, quầy vé; lối gỗ ven biển; bãi cát có ô che nắng, chòi cứu hộ 구조대, lâu đài cát, tiệc sinh nhật có bóng bay; sóng vỗ bờ; đê chắn sóng đi ra được tới ngọn hải đăng, thuyền neo. Cổng phía tây về sông Hàn; sông Hàn có cổng phía đông ra biển.

## Nội dung Vùng 6 · Phố Myeongdong 명동 거리
| Chủ đề | Nhân vật | Từ và câu |
|---|---|---|
| Nghề nghiệp 직업 | Chị Hana phóng viên, trước bách hoá | 15 |
| Ngân hàng 은행 | Anh Yoon, ngân hàng Myeongdong | 19 |
| Hỏi đường 길 찾기 | Chú cảnh sát Cho, đồn cảnh sát 파출소 | 16 |
| Màu sắc và thử đồ 색깔 | Chị Ara, cửa hàng quần áo | 19 |
| Khám phá 명동 | 11 biển hiệu và đồ vật, chim sẻ | 12 |
| Thi thử | Hoạ sĩ Shin, quảng trường | 10 câu |

Bản đồ 2400×1200: dãy phía bắc có ngân hàng (máy ATM), quầy đổi tiền, cửa hàng mỹ phẩm, cửa hàng quần áo (giá áo ngoài phố), bách hoá; con hẻm có biển chỉ lên tháp Namsan; phố đi bộ lát đá có xe tteokbokki và chả cá bốc hơi, người đi đường qua lại; ngã tư có la bàn lát đá; phía tây nam là quảng trường có tượng, giá vẽ, ghế; phía đông nam là đồn cảnh sát và lối xuống ga tàu điện 명동역. Cổng phía tây đi tàu về Busan; biển Haeundae có cổng phía đông “Tàu KTX lên Seoul”.

## Nội dung Vùng 7 · Làng Hanok Jeonju 전주 한옥마을
| Chủ đề | Nhân vật | Từ và câu |
|---|---|---|
| Ngày lễ 명절 | Bà Sunja mặc hanbok, sân chum tương | 17 |
| Nấu ăn và vị 요리 | Cô Oksun, quán cơm trộn 비빔밥 | 19 |
| Cảm xúc 기분 | Bé Jiho, dưới cây hồng có diều mắc | 16 |
| Làm khách 손님 | Ông Han đội mũ gat, nhà nghỉ hanok 민박 | 17 |
| Khám phá 한옥마을 | 12 biển hiệu và đồ vật, chim ác là | 13 |
| Thi thử | Nghệ nhân quạt Bae, đình bên hồ sen | 10 câu |

Bản đồ 2400×1200: núi xa và mái ngói phía sau, tường đá; dãy nhà hanok phía bắc (tiệm giấy hanji có dây phơi giấy màu, quán cơm trộn, nhà nghỉ 민박, xưởng quạt 부채); phố lát đá có đèn lồng, khách mặc hanbok đi dạo; phía tây nam là sân chum tương 장독대, chiếu chơi yut, xích đu 그네; giữa là cây hồng có diều mắc, giếng 우물; phía đông nam là hồ sen và đình 정자 có giá quạt. Cổng phía tây đi tàu về Seoul; Myeongdong có cổng phía đông “Tàu KTX đi Jeonju”.

## Nội dung Vùng 8 · Đảo Jeju 제주도
| Chủ đề | Nhân vật | Từ và câu |
|---|---|---|
| Thể thao 운동 | Anh Dohyun, huấn luyện viên đeo còi, sân bóng | 19 |
| Hiệu thuốc 약국 | Dược sĩ Seo, hiệu thuốc 약국 | 18 |
| Việc nhà 집안일 | Chị Mira cầm chổi, nhà nghỉ mái tranh | 15 |
| Thiên nhiên 자연 | Chú Taeho, hướng dẫn viên đường Olle | 17 |
| Khám phá 제주도 | 11 biển hiệu và đồ vật, ngựa lùn 조랑말 | 12 |
| Thi thử | Bà haenyeo Go đeo kính lặn, bờ đá đen | 10 câu |

Bản đồ 2400×1200: núi Halla phía sau; phía bắc là sân bay 공항 với hai tượng ông đá 돌하르방, nhà nghỉ mái tranh 초가집 có dây phơi đồ, hiệu thuốc, nhà tranh có cổng 정낭, vườn quýt 귤밭 và hai cối xay gió 풍차 quay; đường Olle lát đá đỏ có vạch xanh cam ở giữa; phía tây nam là sân bóng (hai cầu thủ chạy) và sân bóng rổ; giữa là ruộng hoa cải vàng 유채꽃 trong tường đá 밭담; bãi ngựa; phía đông nam là bờ đá đen và biển có phao tewak trôi. Đi từ cổng phía đông Làng Hanok (“Bay ra đảo Jeju”).

## Nội dung Vùng 9 · Phố đại học Sinchon 신촌 (vùng cuối TOPIK 1)
| Chủ đề | Nhân vật | Từ và câu |
|---|---|---|
| Thuê phòng 방 구하기 | Chú Jang cầm chìa khoá, văn phòng nhà đất 부동산 | 17 |
| Gọi điện thoại 전화 | Chị Yuri đeo thẻ nhân viên, cửa hàng điện thoại 휴대폰 | 14 |
| Thư viện 도서관 | Cô Song, thủ thư ôm sách | 15 |
| Tiệm làm tóc 미용실 | Anh Ryu tóc nhuộm cầm kéo | 15 |
| Khám phá 대학가 | 11 biển hiệu và đồ vật, con sóc 다람쥐 | 12 |
| Thi thử | Giáo sư Lee trên bãi cỏ | 10 câu |

Bản đồ 2400×1200: phía xa là nhà cao tầng và núi; phía bắc là văn phòng nhà đất, cửa hàng điện thoại, tiệm tóc có cột sọc xoay, thư viện, giảng đường gạch đỏ “한빛대학교” (trường đặt tên tự nghĩ) và ký túc xá 기숙사; phố đi bộ lát gạch đỏ ở giữa; phía tây nam là hội chợ câu lạc bộ 동아리 (âm nhạc, ảnh, bóng đá), bảng tin 게시판, bãi xe đạp; cổng chính 정문 dẫn vào bãi cỏ 잔디밭 có tháp đồng hồ 시계탑, cây ngân hạnh 은행나무 vàng lá rụng, nhà ăn sinh viên 학생 식당. Đi từ cổng phía đông đảo Jeju (“Bay về Seoul (Sinchon)”). Thi xong Vùng 9 là học xong TOPIK 1.

## Nội dung Vùng 10 · Khu trượt tuyết Pyeongchang 평창 스키장 (TOPIK 2 · vùng 1)
| Chủ đề | Nhân vật | Từ và câu |
|---|---|---|
| Đặt phòng nhà nghỉ 펜션 예약 | Bà Hwang, chủ nhà nghỉ gỗ 펜션 | 17 |
| Thuê đồ trượt tuyết 장비 대여 | Anh Woojin, tiệm cho thuê đồ | 18 |
| Phòng y tế 의무실 | Bác sĩ Moon | 13 |
| Đồ thất lạc 분실물 | Chị Eunji, quầy đồ thất lạc trong nhà trượt tuyết | 16 |
| Khám phá 스키장 | biển hiệu và đồ vật, con thỏ 토끼 | 12 |
| Thi thử | Thầy Baek dưới chân dốc trượt | 10 câu |

Bản đồ 2400×1200 phủ tuyết: núi tuyết có đường trượt và cáp treo ở phía xa; phía bắc là nhà nghỉ gỗ, giá cắm ván, tiệm cho thuê đồ, phòng y tế, nhà trượt tuyết 스키하우스 có quầy đồ thất lạc, nhà nghỉ trên núi 산장 và quán cà phê; lối đi rải cát ở giữa; phía tây nam có người tuyết, xe trượt, trẻ con ném tuyết, hồ băng; phía đông nam là dốc trượt có vệt chải tuyết, người trượt tuyết đi xuống và ghế cáp treo chạy lên. Tuyết rơi. Đi từ cổng phía đông Sinchon (“Tàu KTX lên Pyeongchang”).

## Nội dung Vùng 11 · Khu chung cư Ilsan 일산 아파트 단지 (TOPIK 2 · vùng 2)
| Chủ đề | Nhân vật | Từ và câu |
|---|---|---|
| Chuyển nhà 이사 | Anh Seokjin, công ty chuyển nhà 이삿짐센터 | 14 |
| Báo hỏng, gọi sửa 고장 신고 | Chị Bora, ban quản lý 관리사무소 | 17 |
| Hàng xóm và tiếng ồn 층간 소음 | Bà Cha ở tầng dưới | 17 |
| Nhận hàng giao 택배 | Anh Taeyang, người giao hàng | 14 |
| Khám phá 아파트 단지 | biển hiệu và đồ vật, mèo hoang 길고양이 | 12 |
| Thi thử | Cô Na, trưởng ban quản lý, ở vườn phía đông nam | 10 câu |

Bản đồ 2400×1200: hàng phía bắc là 4 tòa chung cư 101동–104동 (ban công, sảnh, số tòa to), thùng đồ chuyển nhà và xe thang 사다리차 có thang nâng chạy lên xuống, chốt bảo vệ, hộp thư, nhà ban quản lý; đường nội khu có gờ giảm tốc, vạch qua đường, chữ 천천히 và 30, xe tải giao hàng và xe máy giao hàng chạy qua lại; phía nam là sân chơi (cầu trượt có trẻ con, bập bênh, ngựa lò xo, thảm cao su), nhà người già 경로당, bãi đỗ xe, vườn có cây zelkova, ghế và hoa. Đi từ cổng phía đông Pyeongchang (“Xe buýt đến Ilsan”).

## Nội dung Vùng 12 · Phố văn phòng Yeouido 여의도 오피스 거리 (TOPIK 2 · vùng 3)
| Chủ đề | Nhân vật | Từ và câu |
|---|---|---|
| Phỏng vấn xin việc 면접 | Chị Kwon, phòng nhân sự công ty Hanbit 한빛무역 | 15 |
| Cuộc họp đầu tiên 회의 | Anh Jaewon, trưởng nhóm marketing | 15 |
| Báo cáo và hạn chót 보고서 마감 | Chị Sumin, đồng nghiệp đi trước, ở quán cà phê | 14 |
| Liên hoan công ty 회식 | Ông Go, trưởng phòng, ở quán thịt nướng | 14 |
| Khám phá 여의도 | biển hiệu và đồ vật, chó Jindo 진돗개 | 12 |
| Thi thử | Bà Yang, giám đốc công ty, ở công viên Yeouido | 10 câu |

Bản đồ 2400×1200: hàng phía bắc là toà nhà kính công ty Hanbit (có cửa xoay), công ty chứng khoán, quán cà phê thấp có bàn ô ngoài trời và toà Quốc hội mái vòm xanh ở phía sau, ngân hàng, Yeouido Tower, điểm đón taxi; đại lộ 4 làn có xe con, taxi, xe buýt chạy hai chiều, vạch qua đường; quảng trường phía tây nam có hai xe bán đồ ăn (떡볶이, cà phê) và người xếp hàng; giữa là quán thịt nướng 고깃집 화로 có bàn nướng ngoài trời, đồng nghiệp đứng quanh, khói bay; phía đông nam là công viên Yeouido với trạm xe đạp và đường hoa anh đào 윤중로. Đi từ cổng phía đông Ilsan (“Tàu điện đến Yeouido”).

## Nội dung Vùng 13 · Cố đô Gyeongju 경주 역사 도시 (TOPIK 2 · vùng 4)
| Chủ đề | Nhân vật | Từ và câu |
|---|---|---|
| Tham quan di tích 문화재 관람 | Cô Seo, hướng dẫn viên, trước chùa Bulguksa | 15 |
| Chuyện xưa Silla 신라 이야기 | Ông Moon, người kể chuyện ở khu lăng mộ | 15 |
| Lễ hội đèn lồng 연등 축제 | Anh Dohyun, tình nguyện viên lễ hội | 15 |
| Đổi trả đồ lưu niệm 기념품 교환 | Chị Yerin, chủ quầy đồ lưu niệm | 15 |
| Khám phá 경주 | biển hiệu và đồ vật, chú rùa 거북이 | 14 |
| Thi thử | Ông Jung, giám đốc Bảo tàng quốc gia Gyeongju | 10 câu |

Bản đồ 2400×1200 buổi chiều: hàng phía bắc là chùa Bulguksa trên nền đá có bậc thang, tháp đá Seokga, dãy nhà hanok (한복 대여, 경주빵, 기념품, bảo tàng), quầy đồ lưu niệm, lầu chuông có chuông đồng; đường đá giữa có cột đèn lồng; phía tây nam là các lăng mộ cỏ Daereungwon và đài thiên văn Cheomseongdae giữa ruộng hoa cải vàng; giữa là quảng trường lễ hội với sân khấu, dây đèn lồng đung đưa, quầy thông tin và người xem; phía đông nam là hồ Wolji có hoa sen, đình soi bóng nước, cây liễu và chú rùa bò chậm. Đi từ cổng phía đông Yeouido (“Tàu KTX đi Gyeongju”).

## Nội dung Vùng 14 · Vịnh sinh thái Suncheon 순천만 습지 (TOPIK 2 · vùng 5)
| Chủ đề | Nhân vật | Từ và câu |
|---|---|---|
| Bảo vệ môi trường 환경 보호 | Chị Nari, tình nguyện viên ở khu phân loại rác cạnh bảo tàng sinh thái | 15 |
| Thời tiết và thiên tai 기후와 재난 | Anh Taeho, nhân viên trạm khí tượng | 15 |
| Ngắm chim di cư 철새 관찰 | Ông Ryu, người ngắm chim trên chòi quan sát giữa bãi sậy | 15 |
| Một ngày làm nông 농사 체험 | Bà Oh, nông dân ở ruộng lúa phía tây nam | 15 |
| Khám phá 순천만 | biển hiệu và đồ vật, sếu đen 흑두루미 | 14 |
| Thi thử | Bà Han, trưởng bảo tàng sinh thái | 10 câu |

Bản đồ 2400×1200 lúc hoàng hôn: phía bắc là vịnh có đảo sậy và thuyền, bảo tàng sinh thái, khu phân loại rác, trạm khí tượng có máy đo gió quay, vườn quốc gia có bồn hoa và tháp ngắm cảnh; giữa là đường đất; phía tây nam là ruộng lúa (một thửa đã gặt), bù nhìn, đống rơm và chòi canh ruộng; giữa phía nam là bãi bùn có cua và cá thòi lòi; phía đông nam là bãi sậy lớn có lối gỗ uốn lượn dẫn tới chòi quan sát chim với ống nhòm; đàn sếu bay ngang trời. Bãi sậy chỉ đi được trên lối gỗ, bãi bùn không đi vào được. Đi từ cổng phía đông Gyeongju (“Xe buýt đi Suncheon”).

## Nội dung Vùng 15 · Thành phố sân bay Incheon 인천 송도 (TOPIK 2 · vùng 6)
| Chủ đề | Nhân vật | Từ và câu |
|---|---|---|
| Gia hạn visa 비자 연장 | Anh Jang, nhân viên Cục xuất nhập cảnh | 15 |
| Khám ở bệnh viện lớn 종합병원 진료 | Bác sĩ Lim, khoa nội bệnh viện đa khoa | 15 |
| Làm tình nguyện 봉사 활동 | Chị Sohee, trung tâm hỗ trợ gia đình đa văn hoá | 15 |
| Ra sân bay về nước 출국하는 날 | Chị Minji, nhân viên hãng bay | 15 |
| Khám phá 인천 | biển hiệu và đồ vật, hải cẩu đốm 점박이물범 | 14 |
| Thi thử | Ông Kwon, giám đốc trung tâm hỗ trợ người nước ngoài (ở công viên, qua cầu) | 10 câu |

Bản đồ 2400×1200 ban ngày: nền trời có nhà kính cao tầng Songdo và cầu Incheon trên biển; hàng phía bắc là Cục xuất nhập cảnh có cột cờ, bệnh viện đa khoa có phòng cấp cứu và xe cứu thương, trung tâm đa văn hoá có dây cờ, lối xuống tàu sân bay, nhà ga sân bay mái lượn sóng có bảng giờ bay, xe đẩy hành lý; đại lộ lát gạch có hành khách kéo vali; phía tây nam là công viên Songdo có kênh nước biển (không đi xuống nước được), hai cây cầu gỗ, taxi nước chạy dọc kênh, xe buýt limousine ở bến; phía đông nam là sân bay rào lưới có tháp điều khiển, máy bay đỗ, máy bay chạy đà cất cánh, người đứng xem. Đi từ cổng phía đông Suncheon (“Xe buýt đi Incheon”).

## Nội dung Vùng 16 · Phố truyền thông Sangam 상암 DMC (TOPIK 3 · vùng 1)
| Chủ đề | Nhân vật | Từ và câu |
|---|---|---|
| Tin tức 뉴스 | Chị Ha, phóng viên đài truyền hình | 15 |
| Lên sóng 방송 출연 | Anh Kang, đạo diễn chương trình (PD) | 15 |
| Quảng cáo 광고 | Chị Mina, nhân viên công ty quảng cáo | 15 |
| Mạng xã hội 소셜 미디어 | Anh Jun, YouTuber làm video ẩm thực | 15 |
| Khám phá 상암 | biển hiệu và đồ vật, chú lửng chó 너구리 | 14 |
| Thi thử | Ông Bae, giám đốc đài truyền hình (ở công viên Haneul) | 10 câu |

Bản đồ 2400×1200 ban ngày: nền trời có nhà kính cao tầng và sân vận động World Cup; hàng phía bắc là toà nhà đài truyền hình có đèn ON AIR và người quay phim, hội trường công cộng, tháp bảng điện tử chạy 3 cảnh quảng cáo, lối vào ga DMC, xe bán đồ ăn; phố chính lát gạch đỏ có dải đèn LED; quảng trường có xe truyền hình lưu động, giàn máy quay, sân khấu ngoài trời với màn hình "● LIVE" và cột âm thanh nhảy, đèn vòng quay video; bậc gỗ đi xuống công viên Haneul có cỏ lau bạc đung đưa, hoa cánh bướm, 4 tuabin gió quay, chòi nghỉ. Cổng phía tây về Incheon. Nhạc riêng nhịp nhanh có tiếng hi-hat.

## Nội dung Vùng 17 · Thành phố khoa học Daejeon 대전 과학도시 (TOPIK 3 · vùng 2)
| Chủ đề | Nhân vật | Từ và câu |
|---|---|---|
| Phát minh 발명 | Tiến sĩ Noh, nhà phát minh (trước bảo tàng khoa học) | 15 |
| Robot và trí tuệ nhân tạo 로봇과 인공지능 | Chị Yoon, kỹ sư nhà trải nghiệm robot, cùng robot Ttokttoki | 15 |
| Vũ trụ và ngắm sao 우주와 별 | Chị Yuri, nhà nghiên cứu đài thiên văn | 15 |
| Làm thí nghiệm 과학 실험 | Anh Minjae, nghiên cứu viên viện Daedeok | 15 |
| Khám phá 대전 | biển hiệu và đồ vật, chú rái cá 수달 | 14 |
| Thi thử | Giáo sư Seok, giám đốc bảo tàng khoa học (bên sông Gapcheon) | 10 câu |

Bản đồ 2400×1200 ban ngày: nền trời có đồi xanh, nhà cao tầng và tàu đệm từ chạy trên ray cao; hàng phía bắc là bảo tàng khoa học, viện nghiên cứu, nhà trải nghiệm robot có robot vẫy tay, ga KTX Daejeon, tiệm bánh mì; quảng trường Expo lát đá có đài phun nước theo nhạc đổi màu, tháp Hanbit, đài thiên văn, xe đạp công cộng Tashu, robot giao hàng chạy qua lại; bậc gỗ xuống công viên ven sông, sông Gapcheon có cầu Expo đi được. Cổng phía tây về Sangam. Nhạc riêng.

## Nội dung Vùng 18 · Làng văn hoá Gamcheon 감천문화마을 (Busan) (TOPIK 3 · vùng 3)
| Chủ đề | Nhân vật | Từ và câu |
|---|---|---|
| Tranh tường và triển lãm 벽화와 전시회 | Chị Daeun, hoạ sĩ vẽ tranh tường (trước bảo tàng mỹ thuật nhỏ) | 15 |
| Tính cách 성격 | Chị Jisu, chủ quán cà phê bậc thang | 15 |
| Hiểu lầm và làm lành 오해와 화해 | Chị Yerin, sinh viên (bên hòm thư chậm) | 15 |
| Đám cưới 결혼식 | Chị Hana, cô dâu sắp cưới (ở cổng hoa cưới) | 15 |
| Khám phá 감천 | biển hiệu và đồ vật, mèo con 아기 고양이 | 14 |
| Thi thử | Bà Park, trưởng thôn (trước đài ngắm cảnh Haneulmaru) | 10 câu |

Bản đồ 2400×1200 ban ngày: nền trời là sườn đồi phủ kín nhà nhỏ nhiều màu; hàng phía bắc là bảo tàng mỹ thuật nhỏ vẽ cá, quán cà phê bậc thang có sân thượng, dãy nhà nhiều màu xếp tầng có bồn nước xanh, đài ngắm cảnh Haneulmaru, quầy chả cá Busan; đường làng có vạch vàng và cá vẽ chỉ đường; quảng trường có bức tường đôi cánh để chụp ảnh, tượng Hoàng tử bé và cáo (khăn bay trong gió), xưởng thủ công, cổng hoa cưới có cánh hoa rơi, hòm thư chậm có ốc sên, xe bánh hotteok, biển cá chỉ đường; bậc thang sơn cầu vồng xuống hẻm dưới; lan can xanh nhìn xuống mái nhà và cảng Gamcheon có tàu chở hàng chạy qua. Cổng phía tây về Daejeon. Nhạc riêng nhịp chậm.

## Nội dung Vùng 19 · Bãi biển Gwangalli 광안리 해수욕장 (Busan) (TOPIK 3 · vùng 4)
| Chủ đề | Nhân vật | Từ và câu |
|---|---|---|
| Lễ hội pháo hoa 불꽃축제 | Anh Taemin, sinh viên người Busan (trên tấm chiếu ở bãi cát) | 15 |
| Cổ vũ bóng chày 야구 응원 | Chị Sua, fan bóng chày (trước quán gà rán có màn hình lớn) | 15 |
| Khiếu nại ở khách sạn 불만과 항의 | Chị Minseo, lễ tân (trước khách sạn ven biển) | 15 |
| An toàn khi tắm biển 물놀이 안전 | Anh Hyeonu, nhân viên cứu hộ (bên chòi cứu hộ) | 15 |
| Khám phá 광안리 | biển hiệu và đồ vật, ốc mượn hồn 소라게 | 14 |
| Thi thử | Ông Mansik, thuyền trưởng du thuyền (ở bến du thuyền) | 10 câu |

Bản đồ 2400×1300 lúc chạng vạng: trời tím hồng có sao và trăng khuyết, bóng núi Hwangnyeongsan, nhà cao tầng sáng đèn; hàng phía bắc là chợ cá sống Millak có bể cá, quán cà phê view biển, quán gà rán có màn hình lớn chiếu trận bóng chày (có lúc hiện HOME RUN!), khách sạn ven biển, quầy vé du thuyền hình cánh buồm; đường ven biển; đường dạo lát đá có quầng đèn ấm, sân khấu hát rong (người hát ôm đàn, nốt nhạc bay), khán đài pháo hoa, biển chỉ màn drone, biển nhắc mang rác về; bậc đá xuống bãi cát có chòi cứu hộ, cờ đỏ bay, ô che nắng, chiếu giữ chỗ, tượng cát hình cá voi, bến du thuyền; ngoài biển có sóng vỗ bờ, cầu Gwangan hai tầng đèn đổi màu, pháo hoa nổ và đàn drone xếp hình tròn, trái tim, ngôi sao. Ba người đi dạo, một em bé đeo phao bơi đi dọc bãi cát.

## Nội dung Vùng 20 · Làng Hahoe 안동 하회마을 (Andong) (TOPIK 3 · vùng 5)
| Chủ đề | Nhân vật | Từ và câu |
|---|---|---|
| Tết Trung thu Chuseok 추석 | Bà Okja, bà cụ trong làng (trước nhà mái tranh, có bàn nặn bánh songpyeon) | 15 |
| Lễ nghi và khác biệt văn hoá 예절과 문화 차이 | Ông Seongho, bậc cao niên nhà trưởng tộc (trước nhà 종갓집) | 15 |
| Múa mặt nạ Hahoe 하회탈춤 | Anh Minjae, người diễn múa mặt nạ (bên sân diễn) | 15 |
| Khám Đông y 한의원 | Bác sĩ Đông y Yunjeong (trước phòng khám, có giá phơi thuốc) | 15 |
| Khám phá 하회마을 | biển hiệu và đồ vật, chuồn chuồn ớt 고추잠자리 | 14 |
| Thi thử | Ông Deoksu, người lái đò (ở bến đò) | 10 câu |

Bản đồ 2400×1300 chiều thu: trời xanh pha vàng, núi xa, đồi lá đỏ vàng, khúc sông phía bắc; hàng phía bắc là bảo tàng mặt nạ thế giới (cửa kính bày mặt nạ quý tộc, cô Bune và mặt nạ nước ngoài), nhà trưởng tộc mái ngói, phòng khám Đông y mái ngói có giá phơi thuốc, nhà mái tranh tường đất (chuỗi ớt đỏ, quả bầu trên mái, khói bếp bay), bàn nặn songpyeon, chum tương, nhà ngói; đường làng đất; ngõ đất có lá rụng với cặp trụ jangseung, sân múa mặt nạ (hai vũ công đeo mặt nạ múa, trống, vòng âm thanh và nốt nhạc), cây zelkova thiêng có dây rơm và giấy ước nguyện bay, cây hồng, cây phong đỏ, tường đất lợp ngói; ruộng lúa đã gặt có khóm lúa chín, đống rơm, bù nhìn; bãi cát trắng có rặng thông; sông Nakdong lăn tăn sóng, bến đò có đò ngang bập bềnh, bờ vách Buyongdae bên kia sông; lá vàng đỏ rơi; người đi đường (cô mặc hanbok, bé trai cầm mặt nạ, cụ ông đội gat). Biển 부용대 đặt ở bến đò vì đò chở khách qua vách Buyongdae.

## Nội dung Vùng 21 · Thành phố hồ Chuncheon 춘천 호반도시 (TOPIK 3 · vùng 6)
| Chủ đề | Nhân vật | Từ và câu |
|---|---|---|
| Tiết kiệm và chi tiêu 저축과 소비 | Chị Jiwon, nhân viên ngân hàng (trước ngân hàng) | 15 |
| Làn sóng Hàn Quốc 한류와 드라마 | Anh Junho, hướng dẫn viên du lịch (trên lối đi gỗ, gần bến đò đảo Nami) | 15 |
| Thi bằng lái xe 운전면허 | Thầy Gyeongsu, thầy dạy lái xe (bên sân tập lái) | 15 |
| Tốt nghiệp và chia tay 졸업과 작별 | Cô Seoyeon, cô giáo tiếng Hàn (trước trường tiếng Hàn) | 15 |
| Khám phá 춘천 | biển hiệu và đồ vật, vịt cổ xanh 청둥오리 | 13 |
| Thi cuối TOPIK 3 | Thầy Hyeonsik, hiệu trưởng trường tiếng Hàn (bên khung ảnh tốt nghiệp) | 10 câu |

Bản đồ 2400×1300 cuối đông: trời xanh nhạt, núi tuyết xa, đồi thông phủ tuyết, dãy chung cư thấp; hàng phía bắc là ngân hàng (biểu tượng ₩, không chữ), phố ẩm thực hai quán 닭갈비 và 막국수 (khói bếp bay), trường tiếng Hàn 한국어학당 có đồng hồ, trường dạy lái xe 운전학원; vỉa hè lát gạch có tuyết, đèn đường, đường đã dọn tuyết có vạch vàng; công viên tuyết có người tuyết, cây trụi lá phủ tuyết, thông tuyết, khung ảnh tốt nghiệp có hai tân sinh viên mặc áo choàng và mũ tốt nghiệp bay lên; sân tập lái có cọc nón, đèn giao thông và xe tập lái chạy vòng; đường ray xe đạp có ga 레일바이크 và xe đạp ray chạy qua lại; lối đi gỗ ven hồ; hồ Uiam có băng mỏng ven bờ, vịt bơi, cầu kính 소양강 스카이워크 đi ra giữa hồ được, bến đò 남이섬 có đò máy bập bềnh, ga cáp treo 케이블카 với cabin chạy qua hồ; xa xa là đảo Nami với hàng metasequoia; tuyết rơi; người đi đường (tân sinh viên, du khách đội mũ len, em bé mặc áo phao).

## Nội dung Vùng 22 · Phố Seongsu và rừng Seoul 성수동과 서울숲 (TOPIK 4 · vùng 1)
| Chủ đề | Nhân vật | Từ và câu |
|---|---|---|
| Khởi nghiệp 창업 | Chị Hayoon, chủ công ty khởi nghiệp (trước văn phòng chia sẻ) | 15 |
| Cân bằng công việc và cuộc sống 재택근무와 워라밸 | Anh Seungmin, thiết kế web (bàn cà phê ngoài trời) | 15 |
| Mua bán đồ cũ 중고 거래 | Chị Sora, người bán ở chợ đồ cũ | 15 |
| Nuôi thú cưng 반려동물 | Anh Jiho, huấn luyện chó (cạnh sân chơi cho chó) | 15 |
| Khám phá 성수동 | biển hiệu và đồ vật, hươu sao 꽃사슴 | 13 |
| Thi thử | Bác Gilsu, thợ đóng giày thủ công (trước tiệm giày) | 10 câu |

Bản đồ 2400×1300 đầu hè: trời xanh, mây trắng, núi thấp và nhà cao tầng phía xa; hàng phía bắc là văn phòng chia sẻ 공유 오피스 có vườn trên mái, tiệm giày thủ công 수제화, quán cà phê xưởng gạch đỏ mái răng cưa có ống khói (không chữ), cửa hàng pop-up 팝업 스토어 có bóng bay và hàng người xếp hàng, đường ray trên cao với ga 성수역 và tàu tuyến 2 chạy vào ga, dừng rồi chạy tiếp; vỉa hè gạch đỏ kiểu xương cá, bàn cà phê ngoài trời, trạm xe đạp 따릉이, đường phố có vạch qua đường; khu giữa có chợ đồ cũ 플리마켓 ba lều (quần áo, đĩa nhạc, gốm và cây), đài phun nước dưới sàn có em bé chạy chơi, sân chơi cho chó có hàng rào trắng, rào nhảy, đường hầm và ba chú chó; rừng Seoul có vườn bướm 나비정원 bằng kính, bãi cỏ hươu sao có hàng rào gỗ, lối đi rải sỏi, đường xe đạp ven sông có lan can; sông Hàn có cầu 성수대교 xe chạy hai chiều và du thuyền chạy qua lại; hạt bông trắng bay, bướm bay; người đi đường (cô gái cầm cà phê, anh chàng xem điện thoại, em bé đội mũ).

## Nội dung Vùng 23 · Daegu giữa mùa hè 한여름의 대구 (TOPIK 4 · vùng 2)
| Chủ đề | Nhân vật | Từ và câu |
|---|---|---|
| Khám sức khỏe 건강검진 | Bác sĩ Mina (trước trung tâm khám sức khỏe) | 15 |
| Tập luyện và ăn uống 운동과 식단 | Anh Junseo, huấn luyện viên (khu dụng cụ tập ngoài trời) | 15 |
| Sức khỏe tinh thần 마음 건강 | Chị Seoyeon, chuyên viên tư vấn tâm lý (trước trung tâm tư vấn) | 15 |
| Nắng nóng 폭염 | Chú Dongsu, nhân viên phường (trước nhà tránh nóng) | 15 |
| Khám phá 대구 | biển hiệu và đồ vật, cò xám 왜가리 | 13 |
| Thi thử | Ông Jeongman, chủ tiệm thuốc bắc (chợ 약령시) | 10 câu |

Bản đồ 2400×1300 giữa hè: trời nắng gắt, núi Palgong và tháp 83 phía xa; hàng phía bắc là trung tâm khám sức khỏe 건강검진센터, cổng chợ thuốc bắc 약령시, hai tiệm thuốc bắc có tủ ngăn kéo và nia phơi thuốc (một tiệm có biển 약재), trung tâm tư vấn tâm lý 심리 상담 센터, nhà tránh nóng 무더위 쉼터 có băng rôn và cờ Taegukgi; vỉa hè có ô che nắng 그늘막 ở chỗ qua đường, cột phun sương mát, đèn đường, hàng cây zelkova; đường phố hai vạch qua đường; công viên có thảm cao su xanh với dụng cụ tập (máy xoay eo, xà đơn, ghế gập bụng, máy đi bộ trên không có cô đang tập), gác chuông 달구벌대종 trên quảng trường đá, chuông được đánh mỗi 14 giây có vòng âm thanh lan ra, quầy bánh bao dẹt 납작만두 có hơi nước bốc lên; đường đi bộ đỏ và đường xe đạp ven suối Sincheon 신천, liễu, sậy, cầu đá bước qua suối 징검다리 có cò trắng đứng, vịt mẹ dẫn vịt con bơi, cò xám đi dạo; người đi đường che ô, quạt tay, em bé cầm kem, người chạy bộ, cụ ông chống gậy.

## Nội dung Vùng 24 · Sokcho và núi Seorak mùa thu 가을의 속초와 설악산 (TOPIK 4 · vùng 3)
| Chủ đề | Nhân vật | Từ và câu |
|---|---|---|
| Bảo vệ thiên nhiên 자연 보호 | Anh Minjae, kiểm lâm vườn quốc gia (trước cổng núi Seorak) | 15 |
| Biến đổi khí hậu 기후 변화 | Chị Hana, nghiên cứu viên (trước trạm quan trắc khí hậu) | 15 |
| Rác thải và tái chế 쓰레기와 재활용 | Chú Taeho, công nhân môi trường (điểm thu gom rác) | 15 |
| Tiết kiệm năng lượng 에너지를 아끼는 생활 | Cô Sunhee, chủ nhà nghỉ lợp pin mặt trời | 15 |
| Khám phá 속초 | biển hiệu và đồ vật, sơn dương 산양 | 13 |
| Thi thử | Bà Bokja, chủ quán dồi Abai (làng Abai) | 10 câu |

Bản đồ 2400×1300 mùa thu: trời xanh trong, núi Seorak đá xám lởm chởm và sườn núi đỏ vàng lá phong; hàng phía bắc là cổng núi Seorak 설악산, biển cẩn thận cháy rừng 산불 조심, trạm quan trắc khí hậu có chong chóng đo gió quay và hộp đo nhiệt, cổng chợ hải sản 관광수산시장 có đèn lồng, tiệm gà sốt 닭강정, giàn phơi mực đung đưa, nhà nghỉ gỗ lợp pin mặt trời có tia nắng lướt qua, điểm thu gom rác năm thùng phân loại; vỉa hè lát gạch phủ lá rụng; khu chân núi có tảng đá rung 흔들바위 trên nền đá granite, đường mòn rào dây, biển cấm vào, cây phong đỏ, sơn dương gặm cỏ; làng Abai 아바이마을 có cổng gỗ, ba nhà thấp, quán dồi có nồi hấp bốc hơi; đường gỗ ven hồ Cheongchoho 청초호; bến phà kéo dây 갯배 có phà chở người kéo dây qua lại; phía đông có hải đăng, ghế ngắm biển, đình Yeonggeumjeong 영금정 trên ghềnh đá có sóng vỗ, hải âu bay; lá phong rơi khắp nơi.

## Nội dung Vùng 33 · Goheung thị trấn vũ trụ đầu xuân 이른 봄 우주 마을 고흥 (TOPIK 5 · vùng 6)
| Chủ đề | Nhân vật | Từ và câu |
|---|---|---|
| Phát triển vũ trụ 우주 개발 | Chị Jian, nghiên cứu viên làm tên lửa (trước trung tâm vũ trụ) | 16 |
| Trí tuệ nhân tạo và xã hội 인공지능과 미래 사회 | Anh Ijun, nghiên cứu viên trí tuệ nhân tạo (trước nhà trải nghiệm AI, cạnh robot Byeori) | 16 |
| Thảm họa và an toàn 재난과 안전 | Cô Eungyeong, đội trưởng đội cứu hộ 119 (trước trạm an toàn 119) | 16 |
| Chế độ giáo dục 교육 제도 | Thầy Haneul, giáo viên phân hiệu ven biển (sân trường) | 16 |
| Khám phá 고흥 우주 마을과 봄 바다 | biển hiệu, chim vành khuyên 동박새 | 13 |
| Thi thử | Ông Seokho, người chỉ huy phóng (đài ngắm phóng) | 10 câu |

Bản đồ 2400×1300 đầu xuân: núi Palyeongsan, dãy nhà vũ trụ ở phố bắc, bệ phóng bên kia vịnh; phía nam có phân hiệu, quảng trường vẽ quỹ đạo, quán cá thu nướng, vườn yuja, lối dạo gỗ, biển và đảo Ssuk. Hoa mơ nở. Cứ 64 giây có một lần phóng tên lửa: bảng đếm ngược, khai hỏa, bay lên, khói; tiếng bíp và tiếng phóng khớp với hình.

## Nội dung Vùng 32 · Mokpo thành phố cảng giữa mùa đông 한겨울 항구 도시 목포 (TOPIK 5 · vùng 5)
| Chủ đề | Nhân vật | Từ và câu |
|---|---|---|
| Ngoại giao và quan hệ quốc tế 외교와 국제 관계 | Bà Seonhee, nhà ngoại giao về hưu (trước nhà giao lưu quốc tế) | 16 |
| Xã hội đa văn hóa 다문화 사회 | Chị Thu, phiên dịch viên người Việt ở trung tâm hỗ trợ gia đình đa văn hóa (trước trung tâm) | 16 |
| Biển và nghề cá 해양과 수산업 | Chú Daeho, ngư dân nuôi rong biển (cạnh giàn phơi rong) | 16 |
| Lịch sử cận đại 근대 역사 | Thầy Seokjin, giáo viên lịch sử (trước Bảo tàng lịch sử cận đại) | 16 |
| Khám phá 목포 항구와 유달산 | biển hiệu và đồ vật, chim cốc 가마우지 | 13 |
| Thi thử | Chú Jeonghun, thuyền trưởng tàu khách (trước bến tàu khách) | 10 câu |

Bản đồ 2400×1090 giữa mùa đông: trời xanh nhạt có mây, núi đá Yudalsan nhiều đỉnh granit nhọn có thông lùn, tuyết bám khe đá và đình nhỏ trên đỉnh, đảo Goha phía đông; cáp treo có ga trên vai núi, một trụ thép và hai sợi cáp chạy vào trạm, bốn cabin màu chạy hai chiều; phố cảng cũ dưới chân núi có nhà mái ngói phủ tuyết, vài nhà gạch đỏ thời cận đại và chung cư phía đông; vỉa hè lát gạch đỏ thẫm có tuyết đọng; hàng phía bắc có cột biển 유달산, cây trà mi, Bảo tàng lịch sử cận đại gạch đỏ hai tầng có cửa sổ vòm và biển 근대역사관, trung tâm đa văn hóa có mái hiên bảy màu, tranh tường bàn tay nhiều màu da và dây cờ đuôi nheo, nhà giao lưu quốc tế kính xanh có quả địa cầu và năm cột cờ, sạp đồ khô treo cá vàng khô với biển 건어물, bể bạch tuộc với biển 세발낙지, quán cá đuối mái ngói có rèm hình cá đuối với biển 홍어, trạm cáp treo có bánh xe lớn trên mái với biển 해상케이블카; đường ven cảng có hai vạch qua đường; bên kia đường là bãi tuyết phía tây có cây trà mi hoa đỏ (동백꽃) và hai trẻ ném tuyết, quảng trường bến tàu có la bàn lát đá, bến tàu khách mái sóng trắng với biển 여객선, xe trà thanh yên với biển 유자차, ống nhòm ngắm đảo và bảng 다도해, bãi bê tông cảng cá có ba giàn phơi rong biển, cột biển 목포대교; kè bê tông mép sơn vàng đen có cọc buộc tàu và lốp chắn va; biển mùa đông có phao nuôi rong, đảo nhỏ phủ tuyết, tàu khách và tàu cá dập dềnh, mòng biển, đá Gatbawi sát bờ và cầu Mokpo dây văng hai tháp chữ A; tuyết rơi nhẹ.

## Nội dung Vùng 31 · Cheongju quê hương sách in Jikji đầu đông 초겨울 직지의 고장 청주 (TOPIK 5 · vùng 4)
| Chủ đề | Nhân vật | Từ và câu |
|---|---|---|
| Y tế và bảo hiểm 의료 제도 | Anh Minho, bác sĩ cấp cứu (trước bệnh viện có xe cấp cứu) | 16 |
| Tâm lý con người 인간의 심리 | Chị Yeji, chuyên viên tư vấn tâm lý (trước phòng tư vấn) | 16 |
| Công nghệ sinh học 생명 공학 | Anh Junseo, nhà nghiên cứu khoa học sự sống (trước khu Osong) | 16 |
| Ghi chép và nghề in 기록 문화와 인쇄 | Bà Okhee, hướng dẫn viên Bảo tàng in cổ (trước bảo tàng) | 16 |
| Khám phá 청주 직지와 수암골 | biển hiệu và đồ vật, chim uyên ương 원앙 | 13 |
| Thi thử | Chú Haksu, công nhân vệ sinh môi trường quét tuyết từ sáng sớm (trên quảng trường) | 10 câu |

Bản đồ 2400×1090 đầu đông có tuyết đầu mùa: trời xám xanh nhạt, núi xa phủ tuyết, dãy núi gần có tường thành Sangdang với ba vọng lâu chạy trên sống núi, phố thấp tầng và chung cư mái phủ tuyết, hàng cây trơ cành; vỉa hè đá granite có tuyết đọng; hàng phía bắc có khu khoa học sự sống Osong (khối kính xanh, tháp trắng, tượng chuỗi ADN, biển 오송생명과학단지), bệnh viện trắng có hộp chữ thập xanh trên mái và mái hiên đỏ, xe cấp cứu có chữ 구급차, phòng tư vấn tâm lý mái đầu hồi phủ tuyết có vòng hoa trên cửa, Bảo tàng in cổ mái ngói cong có dải dancheong và biển 고인쇄박물관, xe bánh trứng mái sọc cam với biển 계란빵, tường bích họa Suamgol trên dốc có nhà mái màu và bậc thang với biển 수암골, biển phố 성안길, cột biển 상당산성; đường hai chiều có vệt tuyết tan và hai vạch qua đường; bên kia đường là bãi tuyết phía tây có cây tiêu huyền trơ cành (플라타너스), người tuyết và hai trẻ cầm nắm tuyết, quảng trường đá xám có tượng sách mở Jikji trên bệ khắc 직지, hai ghế, cây thông Noel trong vòng tròn đá có đèn, tủ hấp bánh bao đỏ với biển 호빵, bãi lau khô phía đông có uyên ương; lối tuyết nén, lối đất và cầu gỗ ven suối có lan can, suối Musim có mép băng, lau khô và hai con vịt bơi; tuyết rơi nhẹ.

## Nội dung Vùng 30 · Thành phố nghệ thuật Gwangju cuối thu 늦가을 예술의 도시 광주 (TOPIK 5 · vùng 3)
| Chủ đề | Nhân vật | Từ và câu |
|---|---|---|
| Mỹ thuật đương đại 현대 미술 | Chị Soyoon, giám tuyển triển lãm (trước tòa Biennale) | 16 |
| Văn học và nhà văn 문학과 작가 | Cô Daeun, nhà thơ khu Yangnim (trước ngôi nhà gạch đỏ) | 16 |
| Pansori và quốc nhạc 판소리와 국악 | Bà Bokrye, nghệ nhân pansori (trước sân diễn trên quảng trường) | 16 |
| Triết học và đạo đức 철학과 윤리 | Thầy Dohyun, giáo sư triết (trước Trung tâm Văn hóa châu Á) | 16 |
| Khám phá 광주 비엔날레와 양림동 | biển hiệu và đồ vật, sóc xám 청설모 | 13 |
| Thi thử | Ông Manseok, người bán khoai nướng, từng là thầy dạy mỹ thuật (cạnh xe khoai nướng) | 10 câu |

Bản đồ 2400×1090 cuối thu: trời xanh nhạt hơi mờ, núi xa, núi Mudeung rộng phủ màu thu có hàng cột đá trên đỉnh, phố thấp tầng và chung cư, hàng cây đỏ vàng; vỉa hè gạch đỏ phủ lá bạch quả; hàng phía bắc có tòa triển lãm mái chéo với ba băng rôn và biển 광주비엔날레, Trung tâm Văn hóa châu Á thấp dưới mái cỏ có màn hình và hộp kính lấy sáng, biển 국립아시아문화전당, ngôi nhà gạch đỏ hai tầng có ống khói và dây thường xuân đỏ, tường làng Chim cánh cụt treo đồng hồ cũ, xe đạp, nồi và tượng chim cánh cụt với biển 펭귄마을, xe khoai nướng có lò bốc khói và biển 군고구마, biển phố 충장로, cột biển 무등산; đường hai chiều vạch vàng đôi có hai vạch qua đường; bên kia đường là bãi cỏ đã ngả vàng phía tây có cây hồng chừa quả cho chim khách (까치밥) và giá vẽ có người đang vẽ, quảng trường đá có kệ hoa cúc nhiều tầng, hai ghế, sân diễn pansori có bình phong, người đánh trống ngồi và hai trẻ xem, góc muối kimchi có hai bà đeo găng đỏ, bãi lau bạc phía đông có sóc xám; lối đất và cầu gỗ ven sông có lan can, sông Yeongsan có lá trôi, lau ven bờ và hai con vịt bơi; lá vàng đỏ bay.

## Nội dung Vùng 29 · Thành phố hành chính Sejong đầu thu 초가을 행정도시 세종 (TOPIK 5 · vùng 2)
| Chủ đề | Nhân vật | Từ và câu |
|---|---|---|
| Chính sách và hành chính 정책과 행정 | Chị Seoyeon, công chức (trước khu chính phủ) | 16 |
| Pháp luật và quyền lợi 법과 권리 | Anh Minjae, luật sư tư vấn miễn phí (trước văn phòng tư vấn pháp luật) | 16 |
| Dân số và gia đình 인구와 가족 | Chị Jiyoung, mẹ đang nghỉ phép nuôi con (cạnh sân chơi trong công viên) | 16 |
| Chữ Hangeul và tiếng Hàn 한글과 우리말 | Cô Hyejin, nhà nghiên cứu tiếng Hàn (trước thư viện) | 16 |
| Khám phá 세종 호수공원과 정부청사 | biển hiệu và đồ vật, nhím gai 고슴도치 | 13 |
| Thi thử | Ông Taesik, thợ sửa xe đạp công cộng (trước trạm 어울링) | 10 câu |

Bản đồ 2400×1090 đầu thu: trời xanh cao có mây ti, núi xa, dãy chung cư cao tầng mới, hàng cây lấm tấm vàng cam; hàng phía bắc có khu chính phủ dài thấp ba khối với tầng trệt cột trống, dải kính, vườn trên mái và biển 정부세종청사, văn phòng tư vấn pháp luật mặt đá bốn cột có cán cân trên trán tường, thư viện hộp kính có mái trắng cong vút lên như trang sách và biển 국립세종도서관, trạm xe đạp có cột thuê xe, bốn xe và biển 어울링, trạm xe buýt mái kính có bảng tuyến và cột biển 버스 전용 차로, biển đại lộ 한누리대로; đường có làn xe buýt riêng sơn đỏ viền xanh và hai vạch qua đường; công viên có bãi cỏ phía tây với ba luống hoa cánh bướm, quảng trường lát gạch có bụi hoa mugunghwa, hai ghế, sân chơi trên thảm cao su (xích đu, tháp, cầu trượt) có hai trẻ, xe đẩy em bé, biển 호수공원, hồ bờ gỗ có lá súng, lau sậy và hai con vịt bơi vòng; đường đi bộ và đường xe đạp xanh ven sông, lan can, sông Geum có cầu tròn Ieung trên các trụ với người đi trên cầu; lá vàng cam bay.

## Nội dung Vùng 28 · Thành phố công nghiệp Ulsan cuối hè 늦여름 산업도시 울산 (TOPIK 5 · vùng 1)
| Chủ đề | Nhân vật | Từ và câu |
|---|---|---|
| Kinh tế và giá cả 경제와 물가 | Chị Mina, nhà nghiên cứu kinh tế (trước viện kinh tế) | 16 |
| Lao động và việc làm 노동과 고용 | Chú Dongsu, quản lý an toàn xưởng đóng tàu (trước cổng xưởng) | 16 |
| Công nghiệp và đổi mới 산업과 혁신 | Anh Jihoon, nhà nghiên cứu ô tô tương lai (trước viện ô tô) | 16 |
| Hồi sinh dòng sông 생태 복원 | Cô Eunsuk, thuyết minh viên sinh thái (lối vào rừng tre) | 16 |
| Khám phá 울산 태화강과 장생포 | biển hiệu và đồ vật, cò trắng 백로 | 13 |
| Thi thử | Ông Manseok, thuyền trưởng tàu ngắm cá voi (trước bảo tàng cá voi) | 10 câu |

Bản đồ 2400×1090 cuối hè: trời xanh nắng, mây tích trắng, núi xa và đường chân trời cảng có cần cẩu, bồn chứa tròn, ống khói, thân tàu; hàng phía bắc có viện kinh tế tháp kính với bảng điện tử biểu đồ (không có chữ Hàn), cổng xưởng đóng tàu có biển 조선소 với thân tàu đang đóng, giàn giáo, cần cẩu cổng đỏ trắng có xe con chạy dọc dầm và tấm thép đung đưa, tia lửa hàn; viện ô tô tương lai có xe trên bệ và tay robot, trạm nạp hydro có biển 수소 충전소 và xe đang nạp, bảo tàng cá voi có biển 고래박물관 và tượng cá voi trên mái, chồng container nhiều màu; đường có vạch qua đường. Quảng trường đá sáng phía nam có vách đá khắc hình cá voi, hươu, người đi săn (반구대 암각화), đài phun đuôi cá voi có tia nước và hai trẻ chơi, hai cây tử vi nở hoa trong bồn đá, lầu Taehwaru (태화루), rừng tre hai hàng so le có lối đất phía trước, biển chỉ đường 십리대숲 và 간절곶; đường chạy bộ đỏ có lan can thép, sông Taehwa xanh lam có cá hồi nhảy, cò trắng đi quanh.

## Nội dung Vùng 27 · Thành phố sách Paju mùa mưa 장마철 파주 출판도시 (TOPIK 4 · vùng 6)
| Chủ đề | Nhân vật | Từ và câu |
|---|---|---|
| Xuất bản và biên tập 출판과 편집 | Chị Haeun, biên tập viên (trước nhà xuất bản) | 16 |
| Bản quyền và đạo văn 저작권과 표절 | Anh Seungmin, tác giả webtoon (trước xưởng vẽ webtoon) | 16 |
| Mùa mưa và đời sống 장마철 생활 | Chị Daeun, chủ quán cà phê sách (trước quán cà phê sách) | 16 |
| Học tập suốt đời 평생 학습 | Ông Youngsoo, học sinh 70 tuổi (trước hiệu sách cũ) | 16 |
| Khám phá 파주 출판도시 | biển hiệu và đồ vật, nhái bén 청개구리 | 13 |
| Thi thử | Chú Taeho, chủ xưởng in (trước xưởng in) | 10 câu |

Bản đồ 2400×1090 mùa mưa: trời xám nhiều mây, núi xa mờ sương, mưa rơi thành vệt khắp màn hình (tắt đom đóm), phủ màu xám xanh nhẹ; hàng phía bắc có bia thép gỉ 출판도시, nhà xuất bản bê tông và gỗ có tầng trệt kính đầy kệ sách sáng đèn, hiệu sách cũ có biển 헌책방 và hai xe sách phủ ni lông, quán cà phê sách có biển 북카페 với mái hiên sâu 처마 nước nhỏ giọt và hai khách trú mưa, xưởng vẽ webtoon có màn hình khung truyện (không có chữ Hàn), xưởng in có biển 인쇄소 với máy in ba trục quay và tờ giấy trượt ra khay; vỉa hè và đường nhựa ướt bóng có vũng nước và vệt đèn phản chiếu. Quảng trường lát đá ướt phía nam có tủ kính chữ in kim loại 활자, vũng nước lớn 물웅덩이 có vòng gợn mưa và hai trẻ mặc áo mưa 우비, tượng sách mở bằng đồng 조각상, kệ sách tranh có biển 그림책, biển chỉ đường 헤이리 마을 và 갈대 습지; lối gỗ ven đầm lau sậy có cọc và dây thừng, nhái bén nhảy quanh. Người đi đường che ô đủ màu (cả ô trong suốt).

## Nội dung Vùng 26 · Đồi chè Boseong mùa xuân 봄날의 보성 녹차밭 (TOPIK 4 · vùng 5)
| Chủ đề | Nhân vật | Từ và câu |
|---|---|---|
| Văn hóa trà 차 문화 | Cô Jiyeon, cô giáo trà đạo (trước quán trà, cạnh bàn trà) | 15 |
| Về quê làm nông 귀농과 농촌 | Anh Minho, thanh niên về quê trồng chè (trước lán sao chè có chảo gang) | 16 |
| Khoảng cách thế hệ 세대 차이 | Bà Sunja, bà cụ hái chè (giữa các luống chè) | 16 |
| Đặc sản và bán hàng trực tuyến 특산물과 온라인 판매 | Chị Seoyun, người bán sản phẩm trà qua phát trực tiếp (cạnh bộ phát trực tiếp) | 16 |
| Khám phá 보성 녹차밭 | biển hiệu và đồ vật, hoẵng nước 고라니 | 13 |
| Thi thử | Anh Junho, chủ quán kem trà xanh (trước quán kem) | 10 câu |

Bản đồ 2400×1080 mùa xuân: trời xanh có mây, núi xa lốm đốm đỗ quyên, đồi chè xếp tầng phía sau; hàng phía bắc là hàng tuyết tùng với biển 삼나무 길, quán trà mái ngói có biển 찻집 và đèn lồng đỏ, bàn trà thấp ngoài hiên có ấm men ngọc 다기, lán sao chè có bếp gạch và hai chảo gang 가마솥 bốc hơi, cửa hàng sản phẩm trà (không có chữ Hàn), bộ phát trực tiếp có chấm LIVE nhấp nháy và trái tim bay lên, quán kem có biển 녹차 아이스크림 và cây kem khổng lồ trên mái; đường đất và đường quê trải nhựa; bên kia đường là đồi chè 녹차밭 5 hàng luống chia 4 khoảnh bởi 3 lối đất, cổng lễ hội 녹차 축제 ở lối giữa, ba người hái chè đeo giỏ, giỏ hái chè xếp chồng 찻잎 바구니; phía tây là bãi cỏ có tuyết tùng, bụi đỗ quyên, cối xay nước 물레방아 bánh xe quay và nước rơi từ máng; phía đông là đồi đỗ quyên 철쭉, bà cụ bán rau rừng 봄나물 trên chiếu, biển 율포 해변; phía nam là đường đất và suối trong có đá cuội; hoẵng nước đi lại giữa các bụi hoa.

## Nội dung Vùng 25 · Gwanghwamun mùa tuyết 눈 내리는 광화문 (TOPIK 4 · vùng 4)
| Chủ đề | Nhân vật | Từ và câu |
|---|---|---|
| Báo chí và tin giả 언론과 가짜 뉴스 | Anh Dohun, phóng viên báo (sạp báo trước tòa soạn có bảng tin chạy chữ) | 15 |
| Thủ tục hành chính 민원 처리 | Chị Jimin, nhân viên phòng tiếp dân của ủy ban quận (cạnh máy cấp giấy tờ) | 15 |
| Lịch sử triều Joseon 조선의 역사 | Chú Sangwoo, thuyết minh viên cung Gyeongbokgung (trước cổng Gwanghwamun) | 15 |
| Chia sẻ mùa đông 겨울 나눔 | Cô Eunsook, người làm ở tổ chức sẻ chia (điểm sẻ chia than tổ ong) | 15 |
| Khám phá 광화문 | biển hiệu và đồ vật, chim chào mào 직박구리 | 13 |
| Thi thử | Chú Taesik, diễn viên đóng vai lính gác cổng 수문장 (cạnh cổng Gwanghwamun) | 10 câu |

Bản đồ 2400×1080 mùa đông có tuyết rơi: trời xám nhạt, núi Bugaksan phủ tuyết phía sau, hàng thông phủ tuyết; hàng phía bắc là tòa báo có bảng tin chạy chữ, sạp báo, phòng dân vụ, máy cấp giấy tờ, tường cung, cổng Gwanghwamun 광화문 có biển tên, hai lính gác đứng yên, cờ phướn hai bên, tượng linh thú Haechi 해치, mái điện Geunjeongjeon 근정전 phía sau; quầy bánh cá 붕어빵 bốc hơi, quầy hạt dẻ nướng 군밤, điểm chuyền than tổ ong 연탄; vỉa hè và đường ướt có vạch qua đường; quảng trường đá có tượng vua Sejong ngồi kèm quả cầu thiên văn, đồng hồ mặt trời và thước đo mưa, tượng tướng Yi Sun-sin kèm mô hình thuyền rùa, cổng vòm đèn lễ hội ánh sáng 빛 축제 nhấp nháy, người tuyết, ghế đá, dãy tình nguyện viên chuyền than; bồn hoa phủ tuyết; phía nam là bờ đá và suối Cheonggyecheon 청계천 có đá bước qua; chim chào mào bay quanh cây.

## Ngữ pháp (grammar.js)
- Vùng 1: 이에요/예요, 은/는, đếm người 명, 이/가 있어요/없어요, 에 있어요.
- Vùng 2: số Hán-Hàn, tiền 백/천/만 원, 을/를 좋아해요, 도, 이거/그거/저거, tính từ -아요/어요, 주세요, món + số đếm + 주세요, 하고.
- Vùng 3 (trong school.js): phủ định 안, nói giờ 시/분, thời gian + 에, động từ -아요/어요/해요, nơi + 에 가요/와요, nơi + 에서 + động từ, phương tiện + 로/으로.
- Vùng 4 (trong river.js): tính từ bất quy tắc ㅂ (덥다 → 더워요), nối câu -고, -(으)ㄹ 수 있어요/없어요, -고 싶어요, quá khứ -았/었어요, mệnh lệnh lịch sự -(으)세요, cấm -지 마세요, rủ -(으)ㄹ까요?, -지만.
- Vùng 5 (trong beach.js): -(으)러 가요/와요, -(으)ㄹ 거예요, 에서~까지 / 부터~까지, vị trí 위/아래/앞/뒤/옆/안 + 에 있어요, số + 층, -아/어 주세요, 에게/한테, ngày tháng 월·일, số thuần Hàn + 살.
- Vùng 6 (trong city.js): kính ngữ -(으)세요?, N이/가 되고 싶어요, (으)로 = đổi sang / về phía, -아/어 드릴까요?, -아/어야 해요, -아/어서 (rồi), -(으)면, -아/어도 돼요?, tính từ + (으)ㄴ + N.
- Vùng 7 (trong hanok.js): N 때 / -(으)ㄹ 때, -아/어 봤어요, -고 있어요, -아/어 보세요, -아/어서 (vì … nên), -네요, đuôi trang trọng -(스)ㅂ니다/-(스)ㅂ니까?, kính ngữ riêng 드세요/주무세요/계세요.
- Vùng 8 (trong jeju.js): -는 것을 좋아해요, 못 + động từ, số thuần Hàn + 번 / 하루에, -기 전에 / -(으)ㄴ 후에, -지 않아요, -(으)ㄹ게요, N보다 (더), 제일 / 가장.
- Vùng 9 (trong campus.js): động từ + 는 + N, -겠어요 (đoán), -(으)려고 해요, -(으)니까, N 동안, -(으)ㄴ 적이 있어요/없어요, tính từ + 게, tính từ + 아/어 보여요.
- Vùng 10 (trong ski.js, TOPIK 2): -기로 했어요, -아/어 주시겠어요?, -(으)ㄴ데요/-는데요, -(으)ㄹ 줄 알아요/몰라요, -(으)ㄴ 지 ~ 됐어요, -(으)면 안 돼요, -(으)ㄴ/는 것 같아요, -아/어 있어요.
- Vùng 11 (trong apt.js, TOPIK 2): -게 됐어요, -아/어 놓았어요, -아/어 버렸어요, -도록 하세요/할게요, -는 바람에, -거든요, -다고 했어요, -자마자.
- Vùng 12 (trong yeouido.js, TOPIK 2): -기 위해서, -(으)ㄴ/는 편이에요, N에 대해서, -는 게 좋겠어요, -느라고, -(으)ㄹ 뻔했어요, -(으)ㄹ까 봐, 덕분에.
- Vùng 13 (trong gyeongju.js, TOPIK 2): -(으)ㄹ 만해요, -아/어 보니까, -던, -대요/-(이)래요, bị động 이/히/리/기, -(으)ㄹ수록, 대신에, -(으)ㄴ/는 김에.
- Vùng 14 (trong suncheon.js, TOPIK 2): -기 때문에, -(으)ㄴ/는 대로, -아/어지다, -(으)ㄹ지도 몰라요, -(으)면서, -다가, -더라고요, 아무리 -아/어도.
- Vùng 15 (trong incheon.js, TOPIK 2): -(으)려면, -(으)ㄴ/는지, -(으)ㄹ 정도로, -고 나서, -기도 하다, -(으)ㄹ 뿐만 아니라, -(으)ㄹ 줄 몰랐어요 / 알았어요, -았/었으면 좋겠어요.
- Vùng 16 (trong sangam.js, TOPIK 3): -에 따르면, -(으)ㄴ/는 탓에, -(ㄴ/는)다면, -더니, -(으)ㄴ/는 데다가, -기만 하면, -다(가) 보니(까), -(으)ㄹ 걸 그랬어요.
- Vùng 17 (trong daejeon.js, TOPIK 3): -게 하다, -는 데 (쓰여요 · 좋아요 · 걸려요), -(으)ㄹ 리가 없어요, -나 봐요 · -(으)ㄴ가 봐요, -(으)ㄹ 텐데, -곤 했어요, -아/어 가지고, -(으)ㄴ 채로.
- Vùng 18 (trong gamcheon.js, TOPIK 3): -(으)ㄹ 만큼, -기는 하지만, -던데요, -(으)ㄴ/는 척하다, -(으)ㄴ/는데도, -고 말았어요, -(으)ㄹ 겸, -아/어야지요.
- Vùng 19 (trong gwangalli.js, TOPIK 3): -잖아요, -(으)ㄹ 테니까, -(으)ㄹ 때마다, -다(가) 보면, -냐고 했어요 / 물어봤어요, -(으)라고 했어요, -아/어서 그런지, -지 그래요?.
- Vùng 20 (trong hahoe.js, TOPIK 3): -자고 했어요, -는 사이에, -는 반면에, -(으)ㄹ걸요, -든지, sai khiến -이/히/리/기/우-, -는 길에, -아/어 두다.
- Vùng 21 (trong chuncheon.js, TOPIK 3): -(으)ㄴ 끝에, -아/어 봤자, -기 마련이다, -더라도, -다시피, -는 수가 있다, -았/었더라면, -(으)ㄹ 셈이다.
- Vùng 22 (trong seongsu.js, TOPIK 4): -기 나름이다, -(으)ㄴ/는 이상, -기 십상이다, -(으)ㄹ 지경이다, -았/었더니, -기는커녕 · N은/는커녕, -는 한, -(으)ㄹ 게 뻔하다.
- Vùng 23 (trong daegu.js, TOPIK 4): N에 비해, -아/어야, -아/어 대다, -(으)ㄹ 게 아니라, -기 일쑤이다, -(으)ㄴ 나머지, -(으)ㄹ 우려가 있다, -(으)ㄹ 수밖에 없다.
- Vùng 24 (trong sokcho.js, TOPIK 4): -(으)ㄹ 뿐이다, -고 보니(까), N(으)로 인해, N조차, N에 따라(서), -(으)나 마나, N만 해도, -는 한편.
- Vùng 25 (trong gwanghwamun.js, TOPIK 4): -(으)ㄴ/는 가운데, -(ㄴ/는)다고 해서, -고자, -(으)므로, N(이)야말로, -기에, -(으)ㄴ/는 듯하다, N마저.
- Vùng 26 (trong boseong.js, TOPIK 4): N에 달려 있다, -(으)ㄹ 무렵, -고 해서, -(으)ㄹ까 하다, -아/어 오다 · -아/어 가다, -다니, -자, -다면서요?
- Vùng 27 (trong paju.js, TOPIK 4): -아/어서야, N을/를 비롯해(서), N을/를 통해(서), -는 법이다, -는 통에, N치고, -느니 (차라리), -아/어 내다.
- Vùng 28 (trong ulsan.js, TOPIK 5): -(으)ㅁ에도 불구하고, N에 불과하다, -(으)ㄴ/는 데 반해, -는 한이 있더라도, N을/를 막론하고, -기에 앞서, -(으)ㄴ 이래로, N(이)나 다름없다.
- Vùng 29 (trong sejong.js, TOPIK 5): -(으)ㄴ/는 바와 같이, -는가 하면, N에 의해(서), N에 한해(서), -는 마당에, -다 못해, -(으)ㄹ 따름이다, -기 그지없다.
- Vùng 30 (trong gwangju.js, TOPIK 5): N에 있어서, N을/를 바탕으로, -(으)ㄹ 법하다, -(으)ㅁ으로써, N은/는 물론, -는 둥 마는 둥, -거니와, -(으)ㄴ/는 터라.
- Vùng 31 (trong cheongju.js, TOPIK 5): -기에 망정이지, -(으)니만큼, -(으)ㄴ들, -노라면, N에 걸쳐(서), -는 데 그치지 않고, N(으)로 말미암아, N을/를 무릅쓰고.
- Vùng 32 (trong mokpo.js, TOPIK 5): -(으)ㄹ지언정, -고서야, -(으)ㄹ세라, N 못지않게, -(으)ㄹ락 말락 하다, -(으)ㄹ 바에는, -건만, -는 셈 치고.
- Vùng 33 (trong goheung.js, TOPIK 5): N을/를 앞두고, N에 힘입어, -(으)ㄹ 여지가 있다/없다, -(으)ㄹ뿐더러, -기(가) 무섭게, -(으)ㄴ/는 와중에, N은/는 고사하고, -(으)려야 -(으)ㄹ 수(가) 없다.
- Mỗi điểm: thẻ ngữ pháp trong bài (bảng ví dụ chạm để nghe + giải thích tiếng Việt) rồi 1–2 câu luyện; Ôn nhanh xen 2 câu ngữ pháp; Sổ từ có tab Ngữ pháp theo vùng.

## Trạng thái artifact
| Artifact | Role | Trạng thái | Cập nhật |
|---|---|---|---|
| game/ bản 0.1 | Frontend | Xong: màn mở đầu, chọn nhân vật, làng đi được (kéo hoặc chạm để đi), 5 nhân vật, 4 bài học, thi thử, Sổ từ có Ôn nhanh, cài đặt, giấy chứng nhận | 2026-12-22 |
| Kiểm tra 0.1 | Tester | Chụp màn 844×390 trong Chromium không giọng Hàn: màn mở đầu, làng, lời thoại, chọn câu, câu hỏi hình, gõ chữ, thi thử, Sổ từ, màn kết. Bot chạy hết 4 chủ đề không kẹt. Kiểm tra ghép chữ Hangul cho mọi từ: 0 lỗi. Chưa thử trên điện thoại thật, chưa nghe giọng đọc thật | 2026-12-22 |
| Artifact "Hàn Du Ký · Làng Hoa Anh Đào" | DevOps | Bản 0.1: https://claude.ai/artifact/3GTcLC26ePzKwD6Gq4woZG, slug 125ad514-6ece-4631-8cd3-65ff17c7c7a7, version 1797905781-2086, 7 file. Chủ dự án đã mở công khai (public): lần đăng sau phải kèm shared_live public và artifact_title. Đăng từ bản chép ở scratchpad vì thư mục HanDuKy chưa được thêm vào phiên | 2026-12-22 |

| Bản 0.1.1 | Frontend | Chủ dự án yêu cầu: chữ Hàn nào cũng xem được nghĩa tiếng Việt. Thêm nút “Xem nghĩa” ở phần trả lời; trả lời xong thì hiện nghĩa mọi đáp án và nghĩa câu hỏi; câu thi thử có nghĩa từng đáp án; chú thích bàn phím (phụ âm, nguyên âm); bảng Hướng dẫn tiếng Việt (nút ? và tự mở lần đầu); nhãn tên kèm chủ đề trên đầu nhân vật. Version 1797907837-964f | 2026-12-22 |
| Bản 0.2 | Frontend | Vùng 2 Khu chợ (bản đồ 2200×1200: dãy cửa hàng, hàng sạp mái sọc, xe hotteok, lều 포장마차, dây đèn lồng, kênh, cầu, công viên liễu); đi lại hai vùng qua cổng (chưa thi xong vẫn đi được sau khi hỏi); 14 điểm ngữ pháp; giọng Hàn thu sẵn 307 câu (4 tệp mp3, ~4,7 MB, bản chậm tải sau); nhạc riêng cho chợ; tiếng bấm cho mọi nút; mở tiếng khi iPhone để im lặng; lưu cũ tự chuyển sang dạng mới | 2026-12-22 |
| Kiểm tra 0.2 | Tester | Playwright 844×390: kiểm tra dữ liệu (mọi từ đều học được, mọi đáp án tiếng Hàn có nghĩa), bot chạy hết 4 chủ đề chợ không kẹt, thi chợ 10/10 ra giấy chứng nhận đúng vùng, chợ → làng → chợ, Sổ từ tab Ngữ pháp, giọng thu sẵn phát được (cả bản chậm), ván mới từ đầu. Chưa thử điện thoại thật, chưa có người Hàn nghe lại giọng | 2026-12-22 |
| Artifact bản 0.2 | DevOps | Version 1797909792-8f4f, 15 file (js, audio) | 2026-12-22 |
| Bản 0.3 | Frontend | Vùng 3 Trường tiếng Hàn (school.js, art_school.js, bố cục và xe chạy trong world.js), cổng chợ ↔ trường, nhạc riêng, 21 biểu tượng mới, 3 hình minh hoạ (lớp học, sách, đồng hồ 3 giờ), giọng thu sẵn thêm 185 câu (5 giọng người mới); nhãn cổng và chữ nút cổng lấy từ dữ liệu cổng | 2026-12-22 |
| Kiểm tra 0.3 | Tester | Kiểm tra dữ liệu 0 lỗi (262 từ, 21 điểm ngữ pháp); bot học hết 4 chủ đề Vùng 3 không kẹt, 3 sao; thi 10/10 ra giấy chứng nhận Vùng 3; chợ → trường (hỏi “Đi luôn” khi chưa thi chợ) → chợ; tệp giọng v_school tải được; ảnh chụp bản đồ, sân trường, vạch sang đường, ga, công viên. Chưa thử điện thoại thật | 2026-12-22 |
| Artifact bản 0.3 | DevOps | Version 1797911223-3203, 19 file | 2026-12-22 |
| Bản 0.4 | Frontend | Vùng 4 Công viên sông Hàn (river.js, art_river.js, bố cục trong world.js), cổng trường ↔ sông, nhạc riêng, 37 biểu tượng mới, 2 hình minh hoạ (bảng dự báo thời tiết, màn hình điện thoại), đồ cầm tay cho nhân vật (ghi-ta, điện thoại), giọng thu sẵn thêm 211 câu (5 giọng người mới); sửa lỗi gợn nước ao Vùng 1 vẽ nhầm lên các vùng khác | 2026-12-22 |
| Kiểm tra 0.4 | Tester | Kiểm tra dữ liệu 0 lỗi (356 từ, 30 điểm ngữ pháp, mỗi vùng 10 câu thi); bot học hết 4 chủ đề Vùng 4 không kẹt, 3 sao; thi 10/10 ra giấy chứng nhận Vùng 4 (“Vùng 5 sẽ mở ở bản sau”); sông → trường → sông qua cổng; tệp giọng v_river tải được; ảnh chụp bãi cỏ, đài phun nước, lối gỗ, cầu, bến thuyền, biểu tượng. Chưa thử điện thoại thật | 2026-12-22 |
| Artifact bản 0.4 | DevOps | Version 1797912596-a30f, 23 file | 2026-12-22 |
| Bản 0.5 | Frontend | Vùng 5 Bãi biển Haeundae (beach.js, art_beach.js, bố cục trong world.js), cổng sông ↔ biển, nhạc riêng, 30 biểu tượng mới (có 7 biểu tượng vị trí: hộp + bóng đỏ), đồ cầm tay (cờ, gói hàng, mũ tiệc, mũ thuyền trưởng), sóng biển, hải âu, bóng bay, giọng thu sẵn thêm 208 câu (5 giọng người mới) | 2026-12-22 |
| Kiểm tra 0.5 | Tester | Kiểm tra dữ liệu 0 lỗi (439 từ, 39 điểm ngữ pháp, mỗi vùng 10 câu thi, không từ nào học không tới); bot học hết 4 chủ đề Vùng 5 không kẹt, 3 sao; thi 10/10 ra giấy chứng nhận Vùng 5 (“Vùng 6 sẽ mở ở bản sau”); sông → biển → sông qua cổng; tệp giọng v_beach tạo xong; ảnh chụp vỉa hè, bãi cát, tiệc sinh nhật, đê chắn sóng, hải đăng, cổng sông. Chưa thử điện thoại thật | 2026-12-22 |
| Artifact bản 0.5 | DevOps | Version 1797914225-ddaa, 27 file | 2026-12-22 |
| Bản 0.6 | Frontend | Vùng 6 Phố Myeongdong (city.js, art_city.js, bố cục trong world.js), cổng biển ↔ Myeongdong (đi tàu KTX), nhạc riêng, 23 biểu tượng mới, 9 nhân vật mới (5 người dạy, 4 hình nghề), đồ nghề cho nhân vật (micro, mũ cảnh sát, mũ đầu bếp, mũ nồi và bảng màu, kính râm, vô lăng, túi mua sắm), 4 người đi đường, hơi nóng xe đồ ăn, giọng thu sẵn thêm 211 câu (5 giọng người mới); biểu tượng nhân vật đội mũ cao được thu nhỏ cho khỏi mất đỉnh mũ | 2026-12-22 |
| Kiểm tra 0.6 | Tester | Kiểm tra dữ liệu 0 lỗi (520 từ, 48 điểm ngữ pháp, mỗi vùng 10 câu thi, không từ nào học không tới, không id nào đè id cũ); bot học hết 4 chủ đề Vùng 6 không kẹt, 3 sao; thi 10/10 ra giấy chứng nhận Vùng 6 (“Vùng 7 sẽ mở ở bản sau”); biển → Myeongdong → biển qua cổng; ảnh chụp dãy cửa hàng, ngã tư, quảng trường, ga tàu điện, biểu tượng, lời thoại. Chưa thử điện thoại thật | 2026-12-22 |
| Artifact bản 0.6 | DevOps | Version 1797916485-508d, 31 file | 2026-12-22 |
| Bản 0.7 | Frontend | Vùng 7 Làng Hanok Jeonju (hanok.js, art_hanok.js, bố cục trong world.js), cổng Myeongdong ↔ Jeonju (đi tàu KTX), nhạc riêng (ngũ cung, chậm), 29 biểu tượng mới (8 mặt cảm xúc, đồ bếp, vị, ngày lễ, nhà hanok), 9 nhân vật mới (5 người dạy, 1 hình hanbok, 3 khách đi dạo), mũ gat, khăn trùm đầu, quạt cầm tay, hồ sen có mặt nước lấp lánh (không đi xuyên qua), giếng, xích đu, giá quạt, dây phơi giấy hanji, diều mắc trên cây, chim ác là; giọng thu sẵn thêm 219 câu (5 giọng người mới) | 2026-12-22 |
| Kiểm tra 0.7 | Tester | Kiểm tra dữ liệu 0 lỗi (602 từ, 56 điểm ngữ pháp, mỗi vùng 10 câu thi, không từ nào học không tới, không id hay chữ Hàn nào trùng cái cũ); bot học hết 4 chủ đề Vùng 7 không kẹt, 3 sao; thi 10/10 ra giấy chứng nhận Vùng 7 (“Vùng 8 sẽ mở ở bản sau”); Myeongdong → Jeonju → Myeongdong qua cổng; ảnh chụp lối vào, dãy nhà hanok, sân chum tương, cây hồng và giếng, hồ sen và đình, nhà nghỉ, lưới biểu tượng, màn kết quả thi. Chưa thử điện thoại thật | 2026-12-22 |
| Artifact bản 0.7 | DevOps | Version 1797923761-7211, 35 file | 2026-12-22 |
| Bản 0.8 | Frontend | Vùng 8 Đảo Jeju (jeju.js, art_jeju.js, bố cục trong world.js), cổng Jeonju ↔ Jeju (đi máy bay), nhạc riêng (nhanh, có tiếng hi-hat), 32 biểu tượng mới, cây quýt và cây cọ, nhà mái tranh, tượng ông đá, cổng 정낭, cối xay gió quay, ngựa lùn, biển có phao; 5 giọng mới | 2026-12-22 |
| Kiểm tra 0.8 | Tester | Kiểm tra dữ liệu 0 lỗi (682 từ, 64 điểm ngữ pháp, mỗi vùng 10 câu thi, không từ nào học không tới, không id hay chữ Hàn nào trùng cái cũ); bot học hết 4 chủ đề Vùng 8 đều 3 sao, thi thử 10/10; đi cổng Jeonju → Jeju tới đúng chỗ; chỗ đứng nói chuyện với 5 nhân vật đều đi tới được; giọng v_jeju.mp3 tạo xong | 2026-12-22 |
| Artifact bản 0.8 | DevOps | Version 1797925828-bcae, 39 file | 2026-12-22 |
| Bản 0.9 | Frontend | Vùng 9 Phố đại học Sinchon (campus.js, art_campus.js, bố cục trong world.js), cổng Jeju ↔ Sinchon (đi máy bay), nhạc riêng, 28 biểu tượng mới, cây ngân hạnh vàng, giảng đường, tháp đồng hồ, cổng trường, hội chợ câu lạc bộ, con sóc; 5 giọng mới; đổi nhân vật Nam → Hoàng (호앙) và thu lại các câu có tên; giấy chứng nhận vùng cuối báo xong TOPIK 1 | 2026-12-22 |
| Kiểm tra 0.9 | Tester | Kiểm tra dữ liệu 0 lỗi (754 từ, 72 điểm ngữ pháp, mỗi vùng 10 câu thi, không từ nào học không tới, không id hay chữ Hàn nào trùng cái cũ); bot học hết 4 chủ đề Vùng 9 đều 3 sao, thi thử 10/10, giấy chứng nhận báo “Bạn đã học xong TOPIK 1”; đi cổng Jeju → Sinchon tới đúng chỗ; dò đường từ chỗ đến: 5 nhân vật, 11 biển hiệu và con sóc đều tới được; ảnh chụp phố, cổng trường, bãi cỏ, hội chợ, lưới biểu tượng; giọng v_campus.mp3 tạo xong. Chưa thử điện thoại thật | 2026-12-22 |
| Artifact bản 0.9 | DevOps | Version 1797928008-e201, 43 file | 2026-12-22 |
| Bản 0.10 | Frontend | Vùng 10 Khu trượt tuyết Pyeongchang, vùng 1 của TOPIK 2 (ski.js, art_ski.js, bố cục trong world.js), cổng Sinchon ↔ Pyeongchang (đi tàu KTX), nhạc riêng, 35 biểu tượng mới, cây thông phủ tuyết, nhà gỗ mái tuyết có cột băng, cáp treo chạy có người ngồi, người trượt tuyết, người tuyết, xe trượt, hồ băng, con thỏ, tuyết rơi; đồ mới cho nhân vật (mũ len, khăn quàng, mũ bảo hiểm, kính trượt tuyết, gậy trượt); 5 giọng mới; giấy chứng nhận ghi đúng cấp TOPIK của vùng; hàng nút vùng trong Sổ từ cuộn ngang và tự cuộn tới vùng đang xem | 2026-12-22 |
| Kiểm tra 0.10 | Tester | Kiểm tra dữ liệu 0 lỗi (830 từ, 80 điểm ngữ pháp, mỗi vùng 10 câu thi, không từ nào học không tới, không id hay chữ Hàn mới nào trùng cái cũ); bot học hết 4 chủ đề Vùng 10 đều 3 sao, 0 lỗi; thi thử 10/10; giấy chứng nhận ghi TOPIK 2; đi cổng Sinchon → Pyeongchang tới đúng chỗ; ảnh chụp dãy nhà gỗ, nhà trượt tuyết, hồ băng, dốc trượt và cáp treo, lưới biểu tượng, Sổ từ; giọng v_ski.mp3 tạo xong. Chưa thử điện thoại thật | 2026-12-22 |
| Artifact bản 0.10 | DevOps | Version 1797930855-e1a2, 47 file | 2026-12-22 |
| Bản 0.11 | Frontend | Vùng 11 Khu chung cư Ilsan, vùng 2 của TOPIK 2 (apt.js, art_apt.js, bố cục trong world.js), cổng Pyeongchang ↔ Ilsan (đi xe buýt), nhạc riêng, 34 biểu tượng mới, tòa chung cư, xe thang có thang nâng chạy, xe giao hàng, xe máy giao hàng chạy, sân chơi có trẻ con chơi cầu trượt và bập bênh, nhà người già, cây zelkova, mèo hoang; 5 giọng mới | 2026-12-23 |
| Kiểm tra 0.11 | Tester | Kiểm tra dữ liệu 0 lỗi (904 từ, 88 điểm ngữ pháp, mỗi vùng 10 câu thi, không từ nào học không tới, không id hay chữ Hàn mới nào trùng cái cũ; đã đổi id bà Cha thành chagran vì trùng từ cha 차); bot học hết 4 chủ đề Vùng 11 đều 3 sao, 0 lỗi; thi thử 10/10; giấy chứng nhận ghi Vùng 11, TOPIK 2; đi cổng Pyeongchang → Ilsan tới đúng chỗ; ảnh chụp dãy chung cư và xe thang, đường có xe giao hàng, sân chơi, nhà người già, bãi đỗ xe và vườn; giọng v_apt.mp3 tạo xong. Chưa thử điện thoại thật | 2026-12-23 |
| Artifact bản 0.11 | DevOps | Version 1797992997-783a, 51 file | 2026-12-23 |
| Bản 0.12 | Frontend | Vùng 12 Phố văn phòng Yeouido, vùng 3 của TOPIK 2 (yeouido.js, art_yeouido.js, bố cục trong world.js), cổng Ilsan ↔ Yeouido (tàu điện ngầm), nhạc riêng, 36 biểu tượng mới, toà nhà kính, cửa xoay, quán cà phê, toà Quốc hội ở xa, xe chạy trên đại lộ, xe bán đồ ăn, quán thịt nướng có khói, trạm xe đạp, đường hoa anh đào, chó Jindo; đồ cầm tay mới (cốc cà phê, kẹp tài liệu); 5 giọng mới | 2026-12-23 |
| Kiểm tra 0.12 | Tester | Kiểm tra dữ liệu 0 lỗi (974 từ, 96 điểm ngữ pháp, mỗi vùng 10 câu thi, không từ nào học không tới, không id hay chữ Hàn mới nào trùng cái cũ); bot học hết 4 chủ đề Vùng 12 đều 3 sao, 0 lỗi; thi thử 10/10; giấy chứng nhận ghi Vùng 12, TOPIK 2; đi cổng Ilsan → Yeouido tới đúng chỗ; ảnh chụp dãy toà nhà, quán cà phê, quán thịt nướng, xe đồ ăn, công viên, lưới 36 biểu tượng. Chưa thử điện thoại thật | 2026-12-23 |
| Artifact bản 0.12 | DevOps | Version 1797995872-f0d3, 55 file | 2026-12-23 |
| Bản 0.13 | Frontend | Vùng 13 Cố đô Gyeongju, vùng 4 của TOPIK 2 (gyeongju.js, art_gyeongju.js, bố cục trong world.js), cổng Yeouido ↔ Gyeongju (tàu KTX), nhạc riêng, 36 biểu tượng mới, chùa Bulguksa, tháp Seokga, Cheomseongdae, lăng mộ cỏ, lầu chuông, sân khấu lễ hội, dây đèn lồng đung đưa, hồ Wolji có đình và hoa sen, chú rùa; đồ cầm tay mới (đèn lồng); 5 giọng mới | 2026-12-23 |
| Kiểm tra 0.13 | Tester | Kiểm tra dữ liệu 0 lỗi (1048 từ, 104 điểm ngữ pháp, mỗi vùng 10 câu thi, không từ nào học không tới, không id hay chữ Hàn mới nào trùng cái cũ); bot học hết 4 chủ đề Vùng 13 đều 3 sao; thi thử 10/10; giấy chứng nhận đúng vùng; đi cổng Yeouido → Gyeongju tới đúng chỗ; ảnh chụp chùa, tháp, lăng mộ, sân khấu lễ hội, hồ Wolji, lưới 36 biểu tượng. Chưa thử điện thoại thật | 2026-12-23 |
| Artifact bản 0.13 | DevOps | Version 1797997837-12a0, 59 file | 2026-12-23 |
| Bản 0.14 | Frontend | Vùng 14 Vịnh sinh thái Suncheon, vùng 5 của TOPIK 2 (suncheon.js, art_suncheon.js, bố cục trong world.js), cổng Gyeongju ↔ Suncheon (xe buýt), nhạc riêng, 36 biểu tượng mới, bảo tàng sinh thái, khu phân loại rác, trạm khí tượng, tháp ngắm cảnh, ruộng lúa, bãi bùn có cua, bãi sậy đung đưa với lối gỗ và chòi ngắm chim, đàn sếu bay, sếu đen đi theo; đồ cầm tay mới (kẹp rác, ống nhòm, liềm); 5 giọng mới | 2026-12-23 |
| Kiểm tra 0.14 | Tester | Kiểm tra dữ liệu 0 lỗi (1122 từ, 112 điểm ngữ pháp, mỗi vùng 10 câu thi, không từ nào học không tới, không id hay chữ Hàn mới nào trùng cái cũ); bot học hết 4 chủ đề Vùng 14 đều 3 sao; thi thử 10/10; đi cổng Gyeongju → Suncheon tới đúng chỗ; bãi sậy chặn, lối gỗ và chòi đi được, tới nói chuyện được với ông Ryu; ảnh chụp bảo tàng, trạm khí tượng, ruộng lúa, bãi bùn, bãi sậy, chòi ngắm chim, tháp. Chưa thử điện thoại thật | 2026-12-23 |
| Artifact bản 0.14 | DevOps | Version 1797999971-c6ca, 63 file | 2026-12-23 |
| Bản 0.15 | Frontend | Vùng 15 Thành phố sân bay Incheon, vùng 6 và vùng cuối của TOPIK 2 (incheon.js, art_incheon.js, bố cục trong world.js), cổng Suncheon ↔ Incheon (xe buýt), nhạc riêng, 36 biểu tượng mới, Cục xuất nhập cảnh, bệnh viện có phòng cấp cứu, trung tâm đa văn hoá, nhà ga sân bay, tháp điều khiển, máy bay đỗ và cất cánh, kênh nước có cầu và taxi nước, hải cẩu đốm đi theo; đồ cầm tay mới (vali kéo); 5 giọng mới | 2026-12-23 |
| Kiểm tra 0.15 | Tester | Kiểm tra dữ liệu 0 lỗi (1196 từ, 120 điểm ngữ pháp, mỗi vùng 10 câu thi, không từ nào học không tới, không id hay chữ Hàn mới nào trùng cái cũ); bot học hết 4 chủ đề Vùng 15 đều 3 sao; thi thử 10/10; giấy chứng nhận đúng vùng; đi cổng Suncheon → Incheon tới đúng chỗ; kênh và rào sân bay chặn, cầu đi qua được; ảnh chụp đại lộ, công viên và kênh, sân bay, lưới 36 biểu tượng. Chưa thử điện thoại thật | 2026-12-23 |
| Artifact bản 0.15 | DevOps | Version 1798002148-ae35, 67 file | 2026-12-23 |
| Trang chủ mới 0.15.1 | Designer + Frontend | Con dấu 韓遊記, nhãn Nghe/Đọc/Viết/Ngữ pháp, đường đi các vùng theo cấp TOPIK (tự cập nhật, thay dải chữ dài bị tràn), Mai và Hoàng đứng bên phải; đã xem ở 1864×884, 844×390, 780×360. Artifact version 1798008109-7097 | 2026-12-23 |
| Bản 0.16 | Frontend | Vùng 16 Phố truyền thông Sangam, vùng 1 của TOPIK 3 (sangam.js, art_sangam.js, bố cục trong world.js), cổng Incheon ↔ Sangam (tàu sân bay), nhạc riêng, 36 biểu tượng mới, đài truyền hình, bảng điện tử động, sân khấu LIVE động, tuabin gió quay, chú lửng chó đi lang thang; giọng 5 nhân vật mới | 2026-12-23 |
| Kiểm tra 0.16 | Tester | Kiểm tra dữ liệu 0 lỗi (1270 từ, 128 điểm ngữ pháp, mỗi vùng 10 câu thi, không từ nào học không tới, không id hay chữ Hàn mới nào trùng cái cũ); bot học hết 4 chủ đề Vùng 16 đều 3 sao; thi thử 10/10; giấy chứng nhận ghi TOPIK 3, vùng 16; đi cổng Incheon → Sangam tới đúng chỗ; ảnh chụp đài truyền hình, bảng điện tử, sân khấu, công viên đều ổn | 2026-12-23 |
| Artifact bản 0.16 | DevOps | Version 1798010503-c557, 71 file | 2026-12-23 |
| Bản 0.17 | Frontend | Vùng 17 Thành phố khoa học Daejeon, vùng 2 của TOPIK 3 (daejeon.js, art_daejeon.js, bố cục trong world.js), cổng Sangam ↔ Daejeon (tàu KTX), nhạc riêng, 36 biểu tượng mới, tàu đệm từ, đài phun nước động, robot động, rái cá đi lang thang; giọng 5 nhân vật mới. Sửa lỗi nhạc Sangam (thang âm thiếu 1 nốt làm báo lỗi âm thanh) | 2026-12-23 |
| Kiểm tra 0.17 | Tester | Kiểm tra dữ liệu 0 lỗi (1344 từ, 136 điểm ngữ pháp, mỗi vùng 10 câu thi, không từ nào học không tới, không id hay chữ Hàn mới nào trùng cái cũ); bot học hết 4 chủ đề Vùng 17 đều 3 sao; thi thử 10/10; giấy chứng nhận ghi TOPIK 3, vùng 17; đi cổng Sangam → Daejeon tới đúng chỗ; không còn lỗi trong console; ảnh chụp bảo tàng, tháp, đài phun nước, sông và cầu đều ổn | 2026-12-23 |
| Artifact bản 0.17 | DevOps | Version 1798012689-3aed, 75 file | 2026-12-23 |
| Bản 0.18 | Frontend | Vùng 18 Làng văn hoá Gamcheon (Busan), vùng 3 của TOPIK 3 (gamcheon.js, art_gamcheon.js, bố cục trong world.js), cổng Daejeon ↔ Gamcheon (tàu KTX), nhạc riêng, 36 biểu tượng mới, khăn tượng bay, cánh hoa rơi, tàu chạy ngoài cảng, mèo con đi lang thang; voan và bó hoa cho cô dâu; giọng 5 nhân vật mới | 2026-12-23 |
| Kiểm tra 0.18 | Tester | Kiểm tra dữ liệu 0 lỗi (1418 từ, 144 điểm ngữ pháp, mỗi vùng 10 câu thi, không từ nào học không tới, không id hay chữ Hàn mới nào trùng cái cũ); bot học hết 4 chủ đề Vùng 18 đều 3 sao; thi thử 10/10; giấy chứng nhận ghi TOPIK 3, vùng 18; đi cổng Daejeon → Gamcheon tới đúng chỗ; trang chủ ghi TOPIK 3 · 3/6 vùng; không có lỗi trong console; ảnh chụp các toà nhà, quảng trường, hẻm dưới và cảng đều ổn | 2026-12-23 |
| Artifact bản 0.18 | DevOps | Version 1798013657-c06a, 79 file | 2026-12-23 |
| Bản 0.19 | Frontend | Vùng 19 Bãi biển Gwangalli (Busan), vùng 4 của TOPIK 3 (gwangalli.js, art_gwangalli.js, bố cục trong world.js), cổng Gamcheon ↔ Gwangalli (tàu điện ngầm), nhạc riêng, 36 biểu tượng mới, cầu Gwangan đèn đổi màu, pháo hoa, drone, sóng vỗ bờ, màn hình bóng chày, cờ đỏ bay, ốc mượn hồn; túi ni lông cam cổ vũ, que phát sáng, phao cứu hộ, phao bơi; giọng 5 nhân vật mới | 2026-12-23 |
| Kiểm tra 0.19 | Tester | Kiểm tra dữ liệu 0 lỗi (1492 từ, 152 điểm ngữ pháp, mỗi vùng 10 câu thi, không từ nào học không tới, không id hay chữ Hàn mới nào trùng cái cũ); bot học hết 4 chủ đề Vùng 19 đều 3 sao, không sai câu nào; thi thử 10/10 (nghe 6/6, đọc 4/4); giấy chứng nhận ghi vùng 19; đi cổng Gamcheon ↔ Gwangalli tới đúng chỗ cả hai chiều; không đi xuống biển được; không có lỗi trong console; ảnh chụp dãy nhà, đường dạo, bãi cát, pháo hoa và cầu đều ổn | 2026-12-23 |
| Artifact bản 0.19 | DevOps | Version 1798019512-0de5, 83 file | 2026-12-23 |
| Bản 0.20 | Frontend | Vùng 20 Làng Hahoe (Andong), vùng 5 của TOPIK 3 (hahoe.js, art_hahoe.js, bố cục trong world.js), cổng Gwangalli ↔ Hahoe (xe buýt liên tỉnh), nhạc riêng, 36 biểu tượng mới, mặt nạ Hahoe vẽ bằng code (quý tộc, cô Bune), vũ công múa mặt nạ, giấy ước nguyện bay, đò ngang, khói bếp, sóng sông, lá thu rơi, chuồn chuồn ớt; nón rơm, mái chèo, râu dài, đĩa songpyeon, gói thuốc; giọng 5 nhân vật mới | 2026-12-23 |
| Kiểm tra 0.20 | Tester | Kiểm tra dữ liệu 0 lỗi (1566 từ, 160 điểm ngữ pháp, mỗi vùng 10 câu thi, không từ nào học không tới, không id hay chữ Hàn mới nào trùng cái cũ; sửa 2 tên biểu tượng trùng và 1 tên hình trùng); bot học hết 4 chủ đề Vùng 20 đều 3 sao, không sai câu nào; thi thử 10/10 (Nghe 6/6, Đọc 4/4), hiện giấy chứng nhận; cổng Hahoe ↔ Gwangalli đến đúng chỗ; sông chặn đúng; 13 biển và 5 nhân vật đều tới gần được; console chỉ có lỗi favicon; xem ảnh chụp từng khu | 2026-12-23 |
| Artifact bản 0.20 | DevOps | Version 1798021376-083e, 87 file | 2026-12-23 |
| Bản 0.21 | Frontend | Vùng 21 Thành phố hồ Chuncheon, vùng 6 của TOPIK 3, đủ TOPIK 3 (chuncheon.js, art_chuncheon.js, bố cục trong world.js), cổng Hahoe ↔ Chuncheon (xe buýt liên tỉnh), nhạc riêng, 36 biểu tượng mới, tuyết rơi, mũ tốt nghiệp tung lên, xe tập lái chạy vòng, xe đạp ray, đò máy, cáp treo qua hồ, vịt bơi, cầu kính đi ra giữa hồ được, vịt cổ xanh; áo choàng và mũ tốt nghiệp, bìa kẹp hồ sơ, áo phao; giọng 5 nhân vật mới | 2026-12-28 |
| Kiểm tra 0.21 | Tester | Kiểm tra dữ liệu 0 lỗi (1639 từ, 168 điểm ngữ pháp, mỗi vùng 10 câu thi, không từ nào học không tới, không id hay chữ Hàn mới nào trùng cái cũ; đổi 5 từ trùng id và 1 tên biểu tượng trùng); bot học hết 4 chủ đề Vùng 21 đều 3 sao; thi cuối 10/10; dòng nhiệm vụ báo xong TOPIK 3; 12 biển, 5 nhân vật, thú cưng và cổng đều tới gần được; cổng Hahoe → Chuncheon có ở mép đông Hahoe; lên được cầu kính tới mép, hồ chặn đúng; console chỉ có lỗi favicon; xem ảnh chụp từng khu | 2026-12-28 |
| Artifact bản 0.21 | DevOps | Version 1798425289-2037, 91 file | 2026-12-28 |
| Bản 0.22 | Frontend | Vùng 22 Phố Seongsu và rừng Seoul, vùng 1 của TOPIK 4 (seongsu.js, art_seongsu.js, bố cục trong world.js), cổng Chuncheon ↔ Seongsu (tàu ITX-Cheongchun), đường đi các cấp có TOPIK 4 · 6 vùng, nhạc riêng, 36 biểu tượng mới, tàu điện trên cao chạy vào ga, đài phun nước dưới sàn, chó chạy trong sân, bóng bay, xe chạy trên cầu, du thuyền, hươu sao; laptop, chó nhỏ có dây dắt, giày da trên tay; giọng 5 nhân vật mới | 2026-12-28 |
| Kiểm tra 0.22 | Tester | Kiểm tra dữ liệu 0 lỗi mới (1712 từ, 176 điểm ngữ pháp, mỗi vùng 10 câu thi, không từ nào học không tới, không id hay chữ Hàn mới nào trùng cái cũ; đổi 4 từ trùng id và 1 mã ngữ pháp trùng với Vùng 13); bot học hết 4 chủ đề Vùng 22 đều 3 sao; thi thử 10/10; dòng nhiệm vụ báo xong Vùng 22; 12 biển, 5 nhân vật, thú cưng và cổng đều tới gần được; cổng Chuncheon → Seongsu có ở mép đông Chuncheon; sông chặn đúng, vào được sân chơi cho chó qua cổng; trang chủ hiện TOPIK 4 · 1/6 vùng; console chỉ có lỗi favicon; xem ảnh chụp từng khu và tấm 36 biểu tượng | 2026-12-28 |
| Artifact bản 0.22 | DevOps | Version 1798428509-62d3, 95 file | 2026-12-28 |
| Bản 0.23 | Frontend | Vùng 23 Daegu giữa mùa hè, vùng 2 của TOPIK 4 (daegu.js, art_daegu.js, bố cục trong world.js), cổng Seongsu ↔ Daegu (tàu KTX), nhạc riêng, 36 biểu tượng mới, cột phun sương, chuông lớn được đánh, hơi nước quầy bánh, suối chảy, cò trắng, vịt mẹ và vịt con, máy đi bộ có người tập, cò xám đi dạo; ô che nắng, quạt tay, kem, tạ tay, khăn buộc đầu; giọng 5 nhân vật mới | 2026-12-28 |
| Kiểm tra 0.23 | Tester | Kiểm tra dữ liệu 0 lỗi mới (1785 từ, 184 điểm ngữ pháp, mỗi vùng 10 câu thi, không từ nào học không tới, không id hay chữ Hàn mới nào trùng cái cũ; đổi thú cưng rái cá 수달 thành cò xám 왜가리 vì trùng Vùng 17 Daejeon); bot học hết 4 chủ đề Vùng 23 đều 3 sao; thi thử 10/10; giấy chứng nhận và dòng nhiệm vụ báo xong Vùng 23; cổng Seongsu → Daegu có ở mép đông Seongsu; xem ảnh chụp từng khu và tấm 36 biểu tượng, sửa gác chuông quá cao đè lên đường, cây liễu che ghế gập bụng, biển giá ở quầy bánh trông như mũi tên; console chỉ có lỗi favicon | 2026-12-28 |
| Artifact bản 0.23 | DevOps | Version 1798435365-a1d2, 99 file | 2026-12-28 |
| Bản 0.24 | Frontend | Vùng 24 Sokcho và núi Seorak mùa thu, vùng 3 của TOPIK 4 (sokcho.js, art_sokcho.js, bố cục trong world.js), cổng Daegu ↔ Sokcho (xe buýt cao tốc), nhạc riêng, 36 biểu tượng mới, chong chóng đo gió, mực phơi đung đưa, tia nắng trên pin mặt trời, nồi dồi bốc hơi, phà kéo dây chạy qua lại, sóng vỗ ghềnh đá, hải âu, sơn dương; giọng 5 nhân vật mới | 2026-12-28 |
| Kiểm tra 0.24 | Tester | Kiểm tra dữ liệu 0 lỗi mới (1858 từ, 192 điểm ngữ pháp, mỗi vùng 10 câu thi, không từ nào học không tới, không id hay chữ Hàn mới nào trùng cái cũ); thêm bước kiểm tra khóa LOOK/ICONS/ART trùng giữa các file art, bắt được người đi đường sk1–sk3 đè người trượt tuyết Vùng 10 và biểu tượng endangered đè Vùng 14, đã đổi tên; bot học hết 4 chủ đề Vùng 24 đều 3 sao, không sai; thi thử 10/10; giấy chứng nhận và dòng nhiệm vụ báo xong Vùng 24; cổng Daegu → Sokcho có ở mép đông Daegu; xem ảnh chụp từng khu và tấm 36 biểu tượng, sửa mái đình che nhân vật, bọt sóng trông như mặt người, cây hồng che lối đi, ba biểu tượng khó đọc (túi rác trả phí, tua bin gió lẫn vào nền, giẫm hoa); console không lỗi | 2026-12-28 |
| Artifact bản 0.24 | DevOps | Version 1798437915-9cc0, 103 file | 2026-12-28 |
| Bản 0.25 | Frontend | Vùng 25 Gwanghwamun mùa tuyết, vùng 4 của TOPIK 4 (gwanghwamun.js, art_gwanghwamun.js, bố cục trong world.js), cổng Sokcho ↔ Gwanghwamun (xe buýt đi Seoul), nhạc riêng, 36 biểu tượng mới, bảng tin chạy chữ, cờ phướn bay, đèn lễ hội nhấp nháy, quầy bánh cá bốc hơi, dãy tình nguyện viên chuyền than, tuyết rơi, chim chào mào; giọng 5 nhân vật mới; giấy chứng nhận chỉ viết thường chữ đầu tên chủ đề (giữ chữ hoa của tên riêng như Joseon) | 2026-12-28 |
| Kiểm tra 0.25 | Tester | Kiểm tra dữ liệu 0 lỗi mới (1931 từ, 200 điểm ngữ pháp, mỗi vùng 10 câu thi, không từ nào học không tới, không id, chữ Hàn hay khóa LOOK/ICONS/ART nào trùng cái cũ; đã đổi từ 접수 trùng Vùng Incheon thành 수수료, 눈꽃 trùng Chuncheon thành 빛 축제, biểu tượng opinion và king trùng thành pubopinion và joseonking); bot học hết 4 chủ đề Vùng 25 đều 3 sao, không sai; thi thử 10/10; giấy chứng nhận và dòng nhiệm vụ báo xong Vùng 25; cổng Sokcho → Gwanghwamun có ở mép đông Sokcho; xem ảnh chụp từng khu, sửa tượng Sejong trông như hộp vàng, nhân vật bị tượng che (thêm chiều sâu va chạm), tình nguyện viên quá nhỏ và bị cây che, nhãn cổng Sokcho đè đầu nhân vật; console không lỗi | 2026-12-28 |
| Artifact bản 0.25 | DevOps | Version 1798440090-261b, 107 file | 2026-12-28 |
| Bản 0.26 | Frontend | Vùng 26 Đồi chè Boseong mùa xuân, vùng 5 của TOPIK 4 (boseong.js, art_boseong.js, bố cục trong world.js), cổng Gwanghwamun ↔ Boseong (xe buýt đi Boseong), nhạc riêng, 36 biểu tượng mới, đồi chè xếp luống, chảo gang bốc hơi, bộ phát trực tiếp nhấp nháy, cối xay nước quay, hoẵng nước; giọng 5 nhân vật mới | 2026-12-28 |
| Kiểm tra 0.26 | Tester | Kiểm tra dữ liệu 0 lỗi mới (2007 từ, 208 điểm ngữ pháp, mỗi vùng 10 câu thi, không từ nào học không tới, không id, chữ Hàn hay khóa LOOK/ICONS/ART nào trùng cái cũ; đã đổi câu s_damyeon trùng Vùng Sangam thành s_dameonseo); bot học hết 4 chủ đề Vùng 26 đều 3 sao, không sai; thi thử 10/10; dòng nhiệm vụ báo xong Vùng 26; cổng Gwanghwamun → Boseong có ở mép đông Gwanghwamun; xem ảnh chụp từng khu, sửa hàng tuyết tùng phía nam che mất đường quê và nhãn cổng đè đầu cô Eunsook; console không lỗi | 2026-12-28 |
| Artifact bản 0.26 | DevOps | Version 1798442279-356c, 111 file | 2026-12-28 |
| Bản 0.27 | Frontend | Vùng 27 Thành phố sách Paju mùa mưa, vùng 6 của TOPIK 4 (paju.js, art_paju.js, bố cục trong world.js), cổng Boseong ↔ Paju (xe buýt đi Paju), nhạc riêng, 36 biểu tượng mới, mưa rơi, người che ô và trẻ mặc áo mưa (thêm đồ umbrella, raincoat, papers, coffee cho drawChibi), nước nhỏ giọt từ mái hiên, vòng gợn trên vũng nước, máy in quay, nhái bén; giọng 5 nhân vật mới | 2026-12-28 |
| Kiểm tra 0.27 | Tester | Kiểm tra dữ liệu 0 lỗi mới (2084 từ, 216 điểm ngữ pháp, mỗi vùng 10 câu thi, không từ nào học không tới, không id, chữ Hàn hay khóa LOOK/ICONS/ART nào trùng cái cũ; tên biểu tượng downpour đã có nên dùng pjdownpour); bot học hết 4 chủ đề Vùng 27 đều 18/18, không sai; thi thử 10/10 (Nghe 6/6, Đọc 4/4); dòng nhiệm vụ báo xong cả TOPIK 4; cổng Boseong → Paju có ở mép đông Boseong; xem ảnh chụp từng khu, sửa vệt phản chiếu hình hộp trên đường, dời lau sậy xuống để không che người đi trên lối gỗ, chỉnh đèn bàn trong xưởng vẽ và đường trượt tờ giấy in; console chỉ có lỗi favicon 404 | 2026-12-28 |
| Artifact bản 0.27 | DevOps | Version 1798444342-2187, 115 file | 2026-12-28 |
| Bản 0.28 | Frontend | Vùng 28 Thành phố công nghiệp Ulsan cuối hè, vùng 1 của TOPIK 5 (ulsan.js, art_ulsan.js, bố cục trong world.js), cổng Paju ↔ Ulsan (tàu KTX đi Ulsan), nhạc riêng, 36 biểu tượng mới, thêm đồ hardhat và hivis cho drawChibi, cần cẩu chạy, tia lửa hàn, tia nước đài phun, cá hồi nhảy, cò trắng; trang chủ thêm TOPIK 5 · 6 vùng; giọng 5 nhân vật mới | 2026-12-28 |
| Kiểm tra 0.28 | Tester | Kiểm tra dữ liệu 0 lỗi mới (2161 từ, 224 điểm ngữ pháp, mỗi vùng 10 câu thi, không từ nào học không tới, không chữ Hàn hay khóa LOOK/ICONS/ART nào trùng; sửa id bogwon trùng với Gwanghwamun); bot học hết 4 chủ đề Vùng 28 đều 18/18, không sai; thi thử 10/10 (Nghe 6/6, Đọc 4/4); mở đủ 12 biển và cò trắng; cổng Paju → Ulsan tới đúng chỗ; xem ảnh chụp từng khu, vẽ lại thân tàu cho ra con tàu, hạ cần cẩu cho thấy cả dầm, rút ngắn tre và dời lầu Taehwaru, cây tử vi xuống để không che mặt đường, xếp lại rừng tre để không che người đi trong lối, dời nhãn cổng Paju khỏi biển 헤이리 마을; giọng đủ 6196/6196 câu (232 câu Ulsan); console chỉ có lỗi favicon 404 | 2026-12-28 |
| Artifact bản 0.28 | DevOps | Version 1798448065-ede9, 119 file | 2026-12-28 |
| Bản 0.29 | Frontend | Vùng 29 Thành phố hành chính Sejong đầu thu, vùng 2 của TOPIK 5 (sejong.js, art_sejong.js, bố cục trong world.js), cổng Ulsan ↔ Sejong (tàu KTX đi Sejong), nhạc riêng, 36 biểu tượng mới, thêm đồ cờ lê cho drawChibi, hồ chặn đi qua, vịt bơi, nhím gai biết cuộn tròn, cầu tròn Ieung vẽ trên sông; giọng 5 nhân vật mới | 2026-12-28 |
| Kiểm tra 0.29 | Tester | Kiểm tra dữ liệu 0 lỗi mới (2238 từ, 232 điểm ngữ pháp, mỗi vùng 10 câu thi, không từ nào học không tới, không id, chữ Hàn hay khóa LOOK/ICONS/ART nào trùng); bot học hết 4 chủ đề Vùng 29 đều 18/18, không sai; thi thử 10/10 (Nghe 6/6, Đọc 4/4); mở đủ 12 biển và nhím; cổng Ulsan → Sejong tới đúng chỗ; xem ảnh chụp từng khu, thêm mặt kính dốc dưới mái thư viện, giãn xe đạp ở trạm cho khỏi chồng nhau. Chưa thử trên điện thoại thật; tiếng Hàn cần người bản ngữ soát | 2026-12-28 |
| Artifact bản 0.29 | DevOps | Version 1798450742-06eb, 123 file | 2026-12-28 |
| Bản 0.30 | Frontend | Vùng 30 Thành phố nghệ thuật Gwangju cuối thu, vùng 3 của TOPIK 5 (gwangju.js, art_gwangju.js, bố cục trong world.js), cổng Sejong ↔ Gwangju (tàu KTX đi Gwangju), nhạc riêng, 36 biểu tượng mới, thêm đồ găng đỏ và cọ vẽ cho drawChibi, sông chặn đi qua, vịt bơi, sóc xám nhảy khi chạy và ngồi gặm hạt khi đứng, lá bạch quả và lá phong bay; giọng 5 nhân vật mới | 2026-12-28 |
| Kiểm tra 0.30 | Tester | Kiểm tra dữ liệu 0 lỗi mới (2315 từ, 240 điểm ngữ pháp, mỗi vùng 10 câu thi, không từ nào học không tới, không id, chữ Hàn hay khóa LOOK/ICONS/ART nào trùng; đổi g_eumeuro thành g_eumsseo vì trùng Vùng 25); bot học hết 4 chủ đề Vùng 30 đều 18/18, không sai; thi thử 10/10 (Nghe 6/6, Đọc 4/4); mở đủ 12 biển và sóc; cổng Sejong → Gwangju tới đúng chỗ; xem ảnh chụp từng khu, dời lau sậy xuống mép nước cho khỏi chọc qua lan can. Chưa thử trên điện thoại thật; tiếng Hàn cần người bản ngữ soát | 2026-12-28 |
| Artifact bản 0.30 | DevOps | Version 1798456415-2e0c, 127 file | 2026-12-28 |
| Bản 0.31 | Frontend | Vùng 31 Cheongju quê hương sách in Jikji đầu đông, vùng 4 của TOPIK 5 (cheongju.js, art_cheongju.js, bố cục trong world.js), cổng Gwangju ↔ Cheongju (tàu KTX đi Cheongju), nhạc riêng, 36 biểu tượng mới, thêm đồ bịt tai lông và nắm tuyết cho drawChibi, suối chặn đi qua, vịt bơi, uyên ương đi lạch bạch khi chạy và rỉa lông khi đứng, tuyết rơi; giọng 5 nhân vật mới | 2026-12-28 |
| Kiểm tra 0.31 | Tester | Kiểm tra dữ liệu 0 lỗi mới (2392 từ, 248 điểm ngữ pháp, mỗi vùng 10 câu thi, không từ nào học không tới, không id, chữ Hàn hay khóa LOOK/ICONS/ART nào trùng; đổi mã hweson thành hwesondoeda vì trùng Vùng 24); bot học hết 4 chủ đề Vùng 31 đều 18/18, không sai; thi thử 10/10 (Nghe 6/6, Đọc 4/4); mở đủ 12 biển và uyên ương; cổng Gwangju → Cheongju tới đúng chỗ; xem ảnh chụp từng khu và 36 biểu tượng, sửa vòng đá cho cây thông Noel đứng giữa, thêm bụi cây và hàng rào cho sườn đồi Suamgol. Chưa thử trên điện thoại thật; tiếng Hàn cần người bản ngữ soát | 2026-12-28 |
| Artifact bản 0.31 | DevOps | Version 1798459574-4077, 131 file | 2026-12-28 |
| Bản 0.32 | Frontend | Vùng 32 Mokpo thành phố cảng giữa mùa đông, vùng 5 của TOPIK 5 (mokpo.js, art_mokpo.js, bố cục trong world.js), cổng Cheongju ↔ Mokpo (tàu KTX đi Mokpo), nhạc riêng, 36 biểu tượng mới, thêm tà áo dài và mũ thuyền trưởng cho drawChibi, biển chặn đi qua, cáp treo chạy, tàu dập dềnh, chim cốc đi lạch bạch khi chạy và dang cánh phơi khi đứng | 2026-12-28 |
| Kiểm tra 0.32 | Tester | Kiểm tra dữ liệu 0 lỗi mới (2469 từ, 256 điểm ngữ pháp, mỗi vùng 10 câu thi, không từ nào học không tới, không id, chữ Hàn hay khóa LOOK/ICONS/ART nào trùng; đổi mã damunhwa thành damunhwasahoe vì trùng Vùng 15); bot học hết 4 chủ đề Vùng 32 đều 18/18, không sai; thi thử 10/10 (Nghe 6/6, Đọc 4/4); mở đủ 12 biển hiệu và chim cốc; cổng Cheongju ↔ Mokpo đi được hai chiều; 36 biểu tượng vẽ không lỗi; đổi ba cờ trông giống cờ thật sang cờ chung chung; dời cầu Mokpo lên cho thấy được mặt cầu và sang phía đông để không chồng lên tàu cá; giọng đọc đủ hết câu | 2026-12-28 |
| Artifact bản 0.32 | DevOps | Version 1798462871-d02c, 135 file | 2026-12-28 |
| Bản 0.33 | Frontend | Cảnh 3D bằng three.js r187 cho cả 32 vùng (scene3d.js, vendor/three.*): camera phối cảnh, nhà có bề dày, bóng đổ, nước động có phản chiếu và bọt, cỏ 3D, cây đung đưa, tuyết/mưa/cánh hoa, nhoè xa gần, đêm có đèn loé. Tranh vẽ nhà và nhân vật giữ nguyên, được dựng đứng trong không gian 3D. Âm thanh môi trường cho cả 32 vùng (ambience.js): 14 loại tiếng nền, hơn 50 tiếng lẻ, tiếng nước to dần khi lại gần, tiếng bước chân theo mặt đường, tiếng con vật khi chạm; hạ xuống khi có giọng đọc, tắt khi vào bài học. Cài đặt thêm "Tiếng môi trường" và "Cảnh 3D" | 2026-12-29 |
| Kiểm tra 0.33 | Tester | Xem ảnh chụp 3D đủ 32 vùng; khoảng 58 khung hình/giây ở 915×412 trên card GT 710; bấm thử 545 nhân vật, biển và thú cưng, 62 cổng đều nhận; máy chậm (giả lập 95 ms mỗi khung) tự giảm độ nét rồi về 2D; không có WebGL thì chạy 2D; tắt/bật 3D trong Cài đặt được. Âm thanh: đo độ to 24 giây ở điểm xuất phát của từng vùng, −33 đến −46 dB, không vỡ tiếng (giọng đọc −18 LUFS). Chưa có ai nghe bằng tai; chưa thử trên điện thoại thật | 2026-12-29 |
| Artifact bản 0.33 | DevOps | Version 1798540532-7321, 140 file | 2026-12-29 |
| Bản 0.34 | Frontend | Theo góp ý của chủ dự án: (1) cảnh 3D không còn xoay hay nghiêng khi đi; camera đổi sang chiếu song song, góc cố định, cả bản đồ trượt đều theo hướng đi; giảm nhoè ở mép trên và mép dưới. (2) Ô tròn bản đồ ở góc phải (minimap.js): chỗ đang đứng, người dạy, lối sang vùng, nơi cần tới. Chạm vào thì mở bản đồ tổng quan của vùng, có ghim và danh sách chủ đề, lối đi, địa điểm kèm tiếng Hàn, phiên âm, nghĩa tiếng Việt; chạm để nghe. Có đủ ở 32 vùng | 2026-12-30 |
| Kiểm tra 0.34 | Tester | Đi 4 hướng, đo 5 điểm trên cảnh: mọi điểm dịch cùng một đoạn (lệch 0 điểm ảnh); chạm màn hình đổi ra toạ độ đúng. Bản đồ 32 vùng: số ghim và số dòng khớp dữ liệu, xem ảnh đủ 32 bản đồ, nhãn không bị cắt ở màn hình 740×340. Chế độ 2D vẫn có ô tròn. Chưa thử trên điện thoại thật | 2026-12-30 |
| Artifact bản 0.34 | DevOps | Version 1798599250-f2d0, 141 file | 2026-12-30 |
| Bản 0.35 | Frontend | (1) Vùng 33 Goheung thị trấn vũ trụ đầu xuân, vùng 6 và cũng là vùng cuối của TOPIK 5 (goheung.js, art_goheung.js, bố cục trong world.js), cổng Mokpo ↔ Goheung, nhạc và tiếng môi trường riêng, 36 biểu tượng mới, cảnh phóng tên lửa. (2) Theo góp ý của chủ dự án: nút của mọi hộp thoại đứng yên ở đáy, chỉ phần chữ ở giữa cuộn (Hướng dẫn, Cài đặt, Giấy chứng nhận, thẻ từ, hộp hỏi lại); Sổ từ giữ yên thanh chọn vùng và chủ đề; màn học cũng vậy. (3) Nút hồng ở cổng ghi ngắn "Sang Goheung" thay cho câu dài bị tràn. (4) gen_voice.py có thêm --only <vùng> để chỉ ghép giọng vùng mới | 2026-12-30 |
| Kiểm tra 0.35 | Tester | Bot chạy trọn 4 bài (40 bước mỗi bài) và bài thi 10/10, 0 lỗi; 12 biển và chim đều mở được nghĩa; qua lại cổng Mokpo được cả hai chiều; 229 câu giọng thường và 229 câu đọc chậm đều có tiếng, giọng của 32 vùng cũ không đổi. Hộp thoại và màn học thử ở 915×412 và 667×330: mọi nút nằm trọn trong màn hình. Chế độ 2D chạy được. Chưa thử trên điện thoại thật, chưa có người giỏi tiếng Hàn soát câu | 2026-12-30 |
| Artifact bản 0.35 | DevOps | Version 1798601392-2d8b, 145 file | 2026-12-30 |
| Bản 0.36 | Frontend | Bảng “Chọn vùng” (5 cấp TOPIK, thẻ từng vùng ghi chủ đề và tiến độ), mở từ trang chủ, màn chào và nút tên vùng trong game; bỏ hộp hỏi “chưa thi xong” ở cổng; sửa câu chữ Hướng dẫn và Giấy chứng nhận. Vùng mới tự có trong bảng | 2026-12-30 |
| Kiểm tra 0.36 | Tester | Người mới vào thẳng TOPIK 3, đổi vùng trong game sang TOPIK 5 và mở bài học ngay, đổi ý ở màn chào sang TOPIK 2, qua cổng không bị hỏi, 33 điểm xuất phát đều đứng được, 0 lỗi; xem ở 915×412 và 667×330. Chưa thử trên điện thoại thật | 2026-12-30 |
| Artifact bản 0.36 | DevOps | Version 1798605958-6244, 145 file | 2026-12-30 |

## Log phê duyệt (chỉ con người)
| Cổng | Kết quả | Người duyệt | Ngày | Ghi chú |
|---|---|---|---|---|
| Duyệt 1 (bản 0.1 Vùng 1) | ĐỒNG Ý | Chủ dự án | 2026-12-22 | Giữ tên game Hàn Du Ký; đổi nhân vật Nam → Hoàng (호앙); game chỉ dùng nội bộ, không phát hành |

## Ghi chú kỹ thuật
- `game/js/data.js`: nội dung Vùng 1 và bảng REGIONS. `school.js`, `river.js`, `beach.js`, `city.js`: nội dung và ngữ pháp Vùng 3, 4, 5, 6. `market.js`: nội dung Vùng 2 (gắn thêm vào W, TOPICS, NPCS, QUEST, TESTS). `grammar.js`: ngữ pháp. Thêm vùng mới = thêm một file dữ liệu như market.js + bố cục trong world.js + đường đi trong ARRIVE (main.js).
- Giọng đọc: `node tools/voice_lines.js > tools/voice_lines.json` rồi `python tools/gen_voice.py` (cần edge-tts, ffmpeg). Ra `game/audio/`. Câu đã tạo được giữ trong `tools/voice_cache/`, chạy lại chỉ tạo câu mới. Đổi câu chữ trong dữ liệu thì phải chạy lại.
- `game/js/art_market.js`: người bán, 27 biểu tượng đồ ăn, quần áo, món ăn, mặt tiền cửa hàng, sạp, cổng chợ, chó con, cây liễu.
- `game/js/hangul.js`: ghép phím thành chữ Hangul và tách chữ thành phím (cho Gợi ý).
- `game/js/art.js`: nhân vật chibi, biểu tượng từ, nhà hanok, nhà mái tôn, đình, cây.
- `game/js/world.js`: bản đồ 2000×1300, va chạm, vẽ theo chiều sâu, cánh hoa, bóng mây, mũi tên chỉ đường.
- `game/js/scene3d.js`: bộ vẽ 3D dùng chung, đọc thẳng bố cục trong world.js. Vùng mới tự có 3D; chỉ cần khai vùng nước (WATER), tuyết (SNOW), sắc ánh sáng (MOOD), màu cánh hoa (PETAL). world.js vẫn giữ bộ vẽ 2D làm dự phòng.
- `game/js/minimap.js`: ô tròn bản đồ và bản đồ tổng quan, tự dựng từ world.js; vùng mới không cần khai thêm.
- `game/js/ambience.js`: âm thanh môi trường tự tổng hợp. Vùng mới cần thêm một dòng trong MAP. Thêm tiếng mới thì đo độ to rồi thêm hệ số vào CAL.
- `game/js/lesson.js`: các dạng bài: lời thoại, chọn câu trả lời, thẻ từ, thẻ ngữ pháp, nghe/đọc chọn đáp án, chọn hình, xếp câu, gõ chữ, nghe rồi gõ, thi thử, ôn nhanh.
- `game/js/main.js`: lưu, giọng đọc, âm thanh tự tạo, điều khiển, HUD, hộp thoại.
- Chạy thử: `python -m http.server` trong `game/` rồi mở trình duyệt ở cỡ 844×390. Thêm `?dev` vào địa chỉ để có `window.__hdk` (dịch chuyển người chơi, đi vùng) và `Lesson._L` cho bot kiểm thử; không có `?dev` thì hai thứ này tắt.
- Mỗi cổng mang sẵn label, lx, ly, arrow, act (chữ nút) trong world.js; vùng mới chỉ cần thêm cổng và dòng ARRIVE. Nút hồng ở cổng tự ghi "Sang <tên ngắn của vùng>".
- Hộp thoại mới: đặt phần chữ trong `<div class="pb">`, hàng nút `.row` nằm ngay sau nó để nút luôn đứng yên.

## Việc tiếp theo (sau Duyệt 1)
- Thử trên điện thoại thật: giọng đọc tiếng Hàn trên iOS và Android, cỡ chữ, nút bấm.
- Nhờ người giỏi tiếng Hàn soát lại toàn bộ câu chữ.
- TOPIK 2: 6 vùng (chủ dự án chốt). Đã xong vùng 1 (Vùng 10), vùng 2 (Vùng 11), vùng 3 (Vùng 12), vùng 4 (Vùng 13), vùng 5 (Vùng 14) và vùng 6 (Vùng 15): đủ 6 vùng TOPIK 2. TOPIK 3: 6 vùng (chủ dự án chốt 2026-12-23); đã xong vùng 1 (Vùng 16), vùng 2 (Vùng 17), vùng 3 (Vùng 18), vùng 4 (Vùng 19), vùng 5 (Vùng 20) và vùng 6 (Vùng 21): đủ 6 vùng TOPIK 3. TOPIK 4: 6 vùng (chủ dự án chốt 2026-12-28); đã xong vùng 1 (Vùng 22), vùng 2 (Vùng 23), vùng 3 (Vùng 24), vùng 4 (Vùng 25), vùng 5 (Vùng 26) và vùng 6 (Vùng 27): đủ 6 vùng TOPIK 4. TOPIK 5: 6 vùng (chủ dự án chốt 2026-12-28); đã xong vùng 1 (Vùng 28), vùng 2 (Vùng 29), vùng 3 (Vùng 30), vùng 4 (Vùng 31), vùng 5 (Vùng 32) và vùng 6 (Vùng 33): đủ 6 vùng TOPIK 5. Số vùng của TOPIK 6 chưa chốt, phải hỏi chủ dự án trước khi làm.
- Trước khi phát hành thật: đổi nguồn giọng đọc sang dịch vụ có giấy phép rõ ràng.
