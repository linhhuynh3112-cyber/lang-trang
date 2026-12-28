# Bắt đầu phiên phát triển mới

Xem [phiếu Mục 99](docs/99/README.md) và [tiến độ](PROGRESS.md#duong-trang-99). Thứ tự chặng, điều kiện thi, chăm Ba sừng và nghề làng ở `dist/road-rules.js`. Luật câu đố ở `dist/riddle-rules.js`, hình ở `dist/riddle-art.js`. Đề thi và việc chăm ở `dist/exam.js`. Dáng Ba sừng ở `dist/dino-mesh.js`, đồ làng nghề ở `dist/guild-mesh.js`. Thứ tự mở trò ở `dist/fest-list.js`. Đi trọn đường bằng `node tools/road-smoke.mjs [dist|site]`.

Xem [phiếu Mục 98](docs/98/README.md) và [tiến độ](PROGRESS.md#lang-co-nghe-98). Dáng công trình ở `dist/heritage.js`. Giao diện bảng ở `dist/folk.css`, hình khắc ở `dist/folk-art.js`. Câu hỏi phụ việc ở `dist/helping.js`. Luật tiền ở `dist/stall-rules.js`, màn hình ở `dist/stall.js`. Sửa bất kỳ tệp nào trong dist, kể cả CSS, phải chạy lại `npm run index`, nếu không bản ngoại tuyến sẽ không sẵn sàng.

Xem [phiếu Mục 97](docs/97/README.md) và [tiến độ](PROGRESS.md#lang-co-viec-97). Thêm hoạt động mới thì khai tên ở `dist/resident-life.js` và dáng 3D ở `dist/work-mesh.js`. Số người ngoài trời ở `dist/village-shifts.js`.

Xem [phiếu Mục 96](docs/96/README.md) và [tiến độ](PROGRESS.md#hoc-ki-2-96). Chín trò mới dùng chung khung `dist/station.js`, luật chấm ở `dist/station-rules.js`, nội dung ở `dist/st-*.js`. Thêm câu cho ngân hàng luyện tập ở `dist/hk2-*.js`, luôn nối vào cuối để giữ bản lưu cũ. Kiểm tra bằng `node tools/station-smoke.mjs [dist|site] [mã trò]`.

Xem [phiếu Mục 95](docs/95/README.md) và [tiến độ](PROGRESS.md#dai-hoi-95). Vào **Đại hội** từ màn hình đầu hoặc trong làng. Thêm trò mới ở `dist/fest-list.js` và `dist/fest-games.js`, kèm tranh trong `dist/assets/fest`. Chạy `npm ci`, `npm run index`, `npm test`, `npm run build`, rồi `node tools/fest-smoke.mjs site`.

Xem [phiếu Mục 94](docs/94/README.md), [tiến độ](PROGRESS.md#ruoc-94) và [nhật ký](AUDIT_BACKLOG.md#lt-012). Đọc cả nhánh của PR nhật ký nếu đang mở. Vào Chợ nổi → Sân hội → Rước rồng hoặc mở hội sau khi lát. Thử Đồi chè hai đường 12 và 10 m, rồi đổi thế Bến sen. Kiểm tra ấn sau khi thoát và tải lại.

Xem [phiếu Mục 93](docs/93/README.md) và [tiến độ](PROGRESS.md#gach-93). Chợ nổi → Sân hội → Cầu tre chở quà → Sân gạch hoa. Kiểm tra thêm lối từ kết quả Xóm gốm. Thử giữ hai viên dọc rồi nhấc riêng viên ngang đặt trước. Chạy `node tools/gach-smoke.mjs` và `node tools/tre-smoke.mjs` ở cổng 8000. Khi [#183](https://github.com/linhhuynh3112-cyber/lang-trang/pull/183) còn mở, đọc [nhật ký trên nhánh](https://github.com/linhhuynh3112-cyber/lang-trang/blob/codex/nhat-ky-cau-92/AUDIT_BACKLOG.md).

Xem [phiếu Mục 92](docs/92/README.md) và [tiến độ](PROGRESS.md#tre-92). Chợ nổi → Sân hội → Cầu tre chở quà. Thử Đồi chè rồi Bến sen, chỉ hai mốc sau khi nước lên và sửa đúng một vết. Chạy thêm `node tools/tre-smoke.mjs` ở cổng 8000. Đọc [LT-012](AUDIT_BACKLOG.md#lt-012) trên nhánh audit nếu PR còn mở.

Xem [phiếu Mục 91](docs/91/README.md) và [tiến độ](PROGRESS.md#dom-91). Tại kết quả Đôi thuyền, thử Home rồi End để kiểm tra [LT-058](AUDIT_BACKLOG.md#lt-058). Chọn Dẫn đom đóm về nhà, dẫn hai đàn và mở lại Các bến để xem sao. Chạy thêm `node tools/glow-smoke.mjs` cùng máy chủ thử ở cổng 8000.

Xem [phiếu Mục 90](docs/90/README.md) và [tiến độ](PROGRESS.md#thuyen-90). Chợ nổi → Sân hội → Đôi thuyền. Đã thử trên main ở Bến đa, quay về sân xem đèn và kiểm tra [LT-060](AUDIT_BACKLOG.md#lt-060) qua Gió mới. Chạy thêm `node tools/twin-smoke.mjs` và `node tools/lac-smoke.mjs` với máy chủ thử ở cổng 8000.

## Việc đầu tiên của mỗi phiên

Đọc [AGENTS.md](AGENTS.md), [chuẩn Hội đèn trăng](QUALITY_STANDARDS.md#chuan-hoi-den) và [tiến độ mới nhất](PROGRESS.md#tien-do-47-52). Áp dụng chuẩn này cho mọi bản nâng cấp sau 0.9.0, kể cả khi tiếp tục một đề xuất cũ. Đối chiếu GitHub trước khi chọn việc. Nếu phiên trước còn thiếu bằng chứng hoặc chưa đủ mức thay đổi, tiếp tục cùng mục và cùng PR nếu đã mở.

Trước khi sửa, ghi vào phiếu điều trẻ thấy trong 60 giây đầu, hành động mới, kỹ năng cần dùng, phần thưởng và lý do quay lại. Khi bàn giao, ghi kết quả từng tiêu chí, bằng chứng, phần chưa thử và việc cần làm tiếp. Các mốc bên dưới ghi lại tình trạng tại thời điểm bàn giao.

**21/12 · 16:18** · [#185](https://github.com/linhhuynh3112-cyber/lang-trang/pull/185) đã hợp nhất, xác minh 0.40.0 tại cb9acbf. Xem [nhật ký](AUDIT_BACKLOG.md#ruoc-94). Nếu PR tài liệu còn mở, đọc và cập nhật [bản trên nhánh](https://github.com/linhhuynh3112-cyber/lang-trang/blob/codex/nhat-ky-ruoc-94/AUDIT_BACKLOG.md#ruoc-94) sau khi kiểm tra đầu nhánh. Đã chơi Đồi chè và Bến sen. Lượt sau thử Xóm gốm và Bản Mây, kiểm tra LT-012 khi đổi đường, không làm lại Mục 94.

**21/12 · 15:19** · [Nhật ký](AUDIT_BACKLOG.md#gach-93) trong [#183](https://github.com/linhhuynh3112-cyber/lang-trang/pull/183). Khi còn mở, đọc và cập nhật [bản trên nhánh](https://github.com/linhhuynh3112-cyber/lang-trang/blob/codex/nhat-ky-cau-92/AUDIT_BACKLOG.md#gach-93). Mục 93 [#184](https://github.com/linhhuynh3112-cyber/lang-trang/pull/184) đã hợp nhất tại 67c3a8c. Đã thử lại Xóm gốm và Bản Mây trên main. LT-012 còn thiếu quan sát trẻ, LT-018 không trùng ở 134 mẫu. Lượt sau lấy main mới.

**21/12 · 11:21** · Đọc [nhật ký](AUDIT_BACKLOG.md#cau-92). Khi [#183](https://github.com/linhhuynh3112-cyber/lang-trang/pull/183) còn mở, đọc và cập nhật [bản trên nhánh audit](https://github.com/linhhuynh3112-cyber/lang-trang/blob/codex/nhat-ky-cau-92/AUDIT_BACKLOG.md#cau-92). Mục 92 [#182](https://github.com/linhhuynh3112-cyber/lang-trang/pull/182) đã hợp nhất. Đã chơi lại hai đề Đồi chè và Bến sen trên main 91fbcf8. LT-012 còn cần trẻ giải thích, LT-018 chưa thấy trùng trong 193 mẫu. Lấy main mới trước lượt sau.

**21/12 · 10:29** · Xem [nhật ký](AUDIT_BACKLOG.md#dom-91). Khi [#181](https://github.com/linhhuynh3112-cyber/lang-trang/pull/181) còn mở, đọc và cập nhật [bản trên nhánh audit](https://github.com/linhhuynh3112-cyber/lang-trang/blob/codex/nhat-ky-sau-90/AUDIT_BACKLOG.md#dom-91). [#180](https://github.com/linhhuynh3112-cyber/lang-trang/pull/180) đã hợp nhất. Xác minh LT-058 và hai đàn ở Vịnh đá, Đầm súng trên fa52c2f. Lượt sau lấy main mới trước khi chọn mục. Giữ giới hạn duyệt riêng.

**21/12 · 09:24** · Đọc [nhật ký mới nhất](AUDIT_BACKLOG.md#doi-90) trên nhánh PR audit đang mở trước khi sửa. [LT-059](AUDIT_BACKLOG.md#lt-059) đã xác minh trên main 3dd1d1c sau #175. Mục 90 [#178](https://github.com/linhhuynh3112-cyber/lang-trang/pull/178) đã hợp nhất tại 59e9b62. Đã xác minh [LT-060](AUDIT_BACKLOG.md#lt-060) và đèn ở Bến đa. Lượt sau lấy main mới và đối chiếu [#179](https://github.com/linhhuynh3112-cyber/lang-trang/pull/179) trước khi chọn việc. Giữ giới hạn duyệt riêng.

**21/12 · 08:06** · Đọc [nhật ký mới nhất](AUDIT_BACKLOG.md#cap-89) trên nhánh PR tài liệu nếu còn mở và [tiến độ](PROGRESS.md#bay-89). Lượt này mất kết nối. Thử lại hai thẻ Phố đèn trên main và [#175](https://github.com/linhhuynh3112-cyber/lang-trang/pull/175), so cặp vị trí qua hai đề với Đầm sen. Giữ PR bảo trì cho chủ dự án.

**21/12 · 07:07** · [Kết quả sau #170](AUDIT_BACKLOG.md#the-89) · [Tiến độ](PROGRESS.md#bay-89). Mục 89 đã lên main c92cc05. Bảo trì LT-059 tại [#175](https://github.com/linhhuynh3112-cyber/lang-trang/pull/175) chờ chủ dự án hợp nhất. Khi có trên main, thử lại hai thẻ, đổi đề rồi tua, kiểm tra nguồn kết quả và ví. Trước khi ghi, đọc bản mới nhất trên nhánh PR nhật ký nếu có. Các ghi chú chờ #170 bên dưới thuộc các lượt trước.

**21/12 · [Mục 89](PROGRESS.md#bay-89)** · Đối chiếu main, PR và [phiếu](docs/89/README.md). Đọc và cập nhật [nhật ký](AUDIT_BACKLOG.md#lt-056) trên nhánh PR tài liệu nếu còn mở. Thử Vịnh ngọc, Ruộng bậc thang, đổi gió, tải lại, kiểm tra kỉ vật và ví. Chỉ đóng LT-056 sau khi xác minh trên main.

**Bổ sung Mục 89** · Giữ [#170](https://github.com/linhhuynh3112-cyber/lang-trang/pull/170) cho chủ dự án. Thử “Xem cách tính” lúc có gió, khi chặng 3 đã khóa và sau khi chọn 40 giây ở [hai miền](docs/89/README.md).

LT-056 · Sau khi chủ dự án hợp nhất #170, mở Vịnh ngọc, đổi đề và tua tới giây 56. So từng đàn với [ảnh](docs/89/tach-dan.jpg), kiểm tra giây không nhảy khi chuyển giữa Đàn xanh, Đàn vàng và Cả hai.

LT-059 · Sau khi chủ dự án hợp nhất bản bảo trì, mở hai thẻ Ruộng bậc thang. Đổi đề ở thẻ đầu rồi tua ở thẻ sau, thử lại khi thẻ đầu đã giải xong. Đối chiếu [lời báo](docs/89/hai-the.jpg), dấu và ví sau tải lại.

LT-058 · Khi có Mục 89 trên main, so Bay lại với tua ở 0, trước và đúng thời điểm trăng lên. Xem [phiếu](docs/89/README.md). Giữ #170 cho chủ dự án.

**21/12 · Sau #168** · Xem [nhật ký](AUDIT_BACKLOG.md#nhac-034) và [tiến độ](PROGRESS.md#lac-89). Nếu còn mở, đọc và cập nhật nhánh PR “Tài liệu · Nhật ký audit và ưu tiên nâng cấp Làng Trạng”. Kiểm tra main và các PR trước khi làm Mục 89.

**21/12 · 02:07 · Mục 89 đang chờ** · Đọc [lượt chơi](AUDIT_BACKLOG.md#lac-034) và [tiến độ](PROGRESS.md#lac-89). Chỉ tiếp tục trên [#170](https://github.com/linhhuynh3112-cyber/lang-trang/pull/170) khi còn mở. Lần hợp nhất trước đã bị từ chối, để chủ dự án hợp nhất. Khi có trên main, thử lại gợi ý đàn sau ở Vịnh ngọc và Ruộng bậc thang, đổi đề và tải lại trước khi đóng LT-056 và LT-057.

**21/12 · 04:06** · Đã ghi [hai lượt thử](AUDIT_BACKLOG.md#tua-89). Xem [tiến độ](PROGRESS.md#lac-89). Đối chiếu [#170](https://github.com/linhhuynh3112-cyber/lang-trang/pull/170), giữ việc hợp nhất cho chủ dự án. Khi có trên main, kiểm tra LT-056 đến LT-058, nhất là khi tua lùi một giây trước đích.

**21/12 · 05:06** · Xem [Hội trống và Đầm sen](AUDIT_BACKLOG.md#sen-89) và [tiến độ](PROGRESS.md#lac-89). Để chủ dự án hợp nhất [#170](https://github.com/linhhuynh3112-cyber/lang-trang/pull/170). Khi có trên main, thử lại gợi ý đàn sau, đổi đề và chạm thanh tua qua hai mốc. Trước khi ghi, tìm PR nhật ký đang mở và lấy bản mới nhất trên nhánh đó.

**21/12 · 06:07** · [Hội diều và Vịnh ngọc](AUDIT_BACKLOG.md#vinh-89) · [Tiến độ](PROGRESS.md#lac-89). Giữ [#170](https://github.com/linhhuynh3112-cyber/lang-trang/pull/170) cho chủ dự án. Khi đã có trên main, thử đổi đàn ở giây 56 của đề mới, so mốc trống, tua trước đích và tải lại. Đọc bản mới nhất trên nhánh PR nhật ký nếu còn mở.

**21/12 · [Mục 88](PROGRESS.md#san-88)** · Kiểm tra main, PR, [LT-055](AUDIT_BACKLOG.md#lt-055) và [phiếu](docs/88/README.md). Khi có PR nhật ký đang mở, đọc và cập nhật ngay trên nhánh đó. Thử Hội sao và Hội trống qua Chợ nổi → Sân hội, so với đường từ Đội cứu hội. Đổi người mở màn, tải lại khi có hoa đăng, kiểm tra dấu và ví. Chỉ đóng LT-055 sau xác minh trên main.

**21/12 · Sau #166** · Xem [nhật ký](AUDIT_BACKLOG.md#hoi-033) và [tiến độ](PROGRESS.md#nhac-88). Nếu còn mở, đọc và ghi trên nhánh PR “Tài liệu · Nhật ký audit và ưu tiên nâng cấp Làng Trạng”. Kiểm tra main và PR trước khi tiếp tục Mục 88.

**20/12 · [Mục 87](PROGRESS.md#cuu-87)** · Đối chiếu SHA, PR, [nhật ký mới nhất](AUDIT_BACKLOG.md#lt-054) và [phiếu](docs/87/README.md). Thử đổi bạn khi vừa đặt dụng cụ, đảo thứ tự khai hội, ghép câu mới, kiểm tra dấu và ví sau tải lại. Chỉ cập nhật LT-054 thành đã giải quyết sau khi chơi trên main.

**20/12 · Sau #164** · Đọc và cập nhật [nhật ký](AUDIT_BACKLOG.md#do-032) trên nhánh PR “Tài liệu · Nhật ký audit và ưu tiên nâng cấp Làng Trạng” nếu còn mở. Xác minh main và PR trước khi làm [Mục 87](PROGRESS.md#hoi-87).

**20/12 · [Mục 86](PROGRESS.md#do-86)** · Kiểm tra PR và SHA main, đọc [phiếu](docs/86/README.md) và [LT-053](AUDIT_BACKLOG.md#lt-053) trên nhánh nhật ký mới nhất nếu còn mở. Thử lại Hội sao ở vé khác, phân biệt đổi bến với đổi giờ, kể lại theo thứ tự mới, kiểm tra kỉ vật sau tải lại trước khi cập nhật trạng thái.

**20/12 · Sau #162** · Xem [nhật ký](AUDIT_BACKLOG.md#tranh-031) và [hướng Mục 86](PROGRESS.md#do-86). Nếu PR “Tài liệu · Nhật ký audit và ưu tiên nâng cấp Làng Trạng” đang mở, đọc và cập nhật AUDIT_BACKLOG.md trên chính nhánh đó, đối chiếu main và giữ mọi bổ sung.

**20/12 · [Mục 85](PROGRESS.md#tranh-85)** · Xem PR, SHA và [phiếu](docs/85/README.md). Đối chiếu [LT-052](AUDIT_BACKLOG.md#lt-052) với nhánh nhật ký còn mở. Trên main thử lại Bến Đò, đổi câu và thứ tự đổi người, việc, tải lại sau khi đổi kết rồi mới cập nhật trạng thái.

**20/12 · Sau #160** · Đọc [nhật ký](AUDIT_BACKLOG.md#den-030) và [Mục 85](PROGRESS.md#tranh-85). Nếu có PR “Tài liệu · Nhật ký audit và ưu tiên nâng cấp Làng Trạng” mở, đọc và cập nhật AUDIT_BACKLOG.md ngay trên nhánh đó, giữ lịch sử.

**20/12 · [Mục 84](PROGRESS.md#den-84)** · Kiểm tra PR và SHA main, đọc [phiếu Đèn kéo quân](docs/84/README.md) và [LT-051](AUDIT_BACKLOG.md#lt-051) trên nhánh nhật ký mới nhất nếu đang mở. Chơi lại một khung khác ở Phố Hội, thử thanh dự phòng, thoát và kiểm tra lại bộ sưu tập trên main trước khi kết luận.

**20/12 · Sau #158** · Đọc [nhật ký múa lân](AUDIT_BACKLOG.md#lan-029), [Mục 84](PROGRESS.md#den-84) và nhật ký trên nhánh PR tài liệu nếu còn mở. Xác minh nhánh trước khi tiếp tục.

**20/12 · [Mục 83](PROGRESS.md#lan-83)** · Đối chiếu SHA và PR trước khi tiếp tục. [Phiếu Đêm múa lân](docs/83/README.md). Từ Hải đồ hoặc quà Xe hàng, thử Phố Cốm bài đầu và bài bốn. Xác minh trên main trước khi cập nhật [LT-050](AUDIT_BACKLOG.md#lt-050).

**20/12 · Sau #156** · Đọc [nhật ký Ngõ Trà](AUDIT_BACKLOG.md#tra-028) và [Mục 83](PROGRESS.md#lan-83). Kiểm tra PR đang mở để cập nhật đúng nhánh trước khi viết tiếp.

**20/12 · Sau #155** · Đã kiểm tra [Phố Hội](AUDIT_BACKLOG.md#pho-028). Đối chiếu PR và main trước [Mục 83](PROGRESS.md#lan-83). Đọc nhật ký trên nhánh PR tài liệu còn mở trước khi ghi, dùng cùng PR.

**20/12 · [Mục 82](PROGRESS.md#xe-82)** · [Phiếu Xe hàng mùa gặt](docs/82/README.md) sau #154. Đối chiếu PR và main trước khi tiếp tục. Chợ nổi → Hải đồ → Máng tre bản Mây → Xe hàng mùa gặt hoặc Chở mùa về khi tưới xong. Thử đổi kiện, sửa riêng một biển và tải lại ngoại tuyến. Chạy node tools/courier-smoke.mjs và node tools/flume-smoke.mjs với dist phục vụ ở cổng 8000. Chỉ khép [LT-049](AUDIT_BACKLOG.md#lt-049) sau xác minh trên main. Đọc và cập nhật đúng nhánh PR nhật ký nếu có bản mới hơn.

**20/12 · Sau #153** · Đã thử [Máng tre](AUDIT_BACKLOG.md#mua-gat). Kiểm tra GitHub trước khi bắt đầu [Mục 82](PROGRESS.md#xe-82). Đọc bản mới nhất trên nhánh PR “Tài liệu · Nhật ký audit và ưu tiên nâng cấp Làng Trạng” nếu còn mở, cập nhật cùng PR.

**20/12 · Sau #152** · [Máng tre bản Mây](docs/81/README.md) trên codex/mang-tre-81. Đối chiếu [tiến độ](PROGRESS.md#mang-81) và GitHub. Nếu còn mở, xử lý trong cùng PR. Sau hợp nhất, kiểm tra Bản Mây hai thứ tự và Dốc Gió trên main. Đọc bản [nhật ký](AUDIT_BACKLOG.md#lt-048) mới nhất trong PR audit nếu có, cập nhật LT-048 sau khi thử.

**20/12 · Sau #151** · [Hai xóm](AUDIT_BACKLOG.md#hai-xom) đã xác minh. Đọc bản mới nhất trên nhánh PR “Tài liệu · Nhật ký audit và ưu tiên nâng cấp Làng Trạng” nếu còn mở, cập nhật cùng PR. Tiếp tục [Mục 81](PROGRESS.md#mang-81) sau khi kiểm tra nhánh và PR.

**20/12 · Sau [#150](https://github.com/linhhuynh3112-cyber/lang-trang/pull/150)** · Xem [Mục 80](PROGRESS.md#cong-80) và [phiếu](docs/80/README.md). Kiểm tra GitHub trước. Nếu PR còn mở, tiếp tục trên codex/cong-nuoc-80. Sau hợp nhất, thử lại Xóm Dừa và Cồn Én trên main rồi cập nhật [LT-047](AUDIT_BACKLOG.md#lt-047) trong PR nhật ký. Đọc bản mới nhất trên nhánh nhật ký trước khi ghi.

**20/12 · Sau #149** · [Gỗ sửa tháp](AUDIT_BACKLOG.md#go-thap) đã thử. Đọc đầu nhánh PR audit còn mở trước khi cập nhật. Tiếp tục bản dở codex/cong-nuoc-80, kiểm tra PR và [LT-047](AUDIT_BACKLOG.md#lt-047) trước khi sửa.

**20/12 · Sau #148** · Đã [xác minh Hải đồ](AUDIT_BACKLOG.md#hai-do-main). Kiểm tra codex/cong-nuoc-80 và [LT-047](AUDIT_BACKLOG.md#lt-047). Ưu tiên đọc và cập nhật AUDIT_BACKLOG.md trên nhánh PR nhật ký còn mở.

**20/12 · [Mục 79](PROGRESS.md#hai-do-79)** · [#147](https://github.com/linhhuynh3112-cyber/lang-trang/pull/147) đã vào eb53027. Đọc [nhật ký](AUDIT_BACKLOG.md#lt-046) và ưu tiên phiên bản trên nhánh PR audit đang mở nếu có. Kiểm tra codex/hai-do-79. Sau hợp nhất, từ sân vào Chợ nổi → Hải đồ → Cứu hộ, kiểm tra bài dở. Chơi lại [Thóc giống và Trống hội](docs/79/README.md) khi nước lên và rút, thử nhập sai, thoát, giữ phần đúng và so cờ với ví trước khi đóng LT-046. LT-016 chờ iOS thật.

**20/12 · Sau #146** · Đã [chơi lại 78](AUDIT_BACKLOG.md#cuu-ho-main). Mở [nhật ký](AUDIT_BACKLOG.md#lt-046) ở đầu nhánh PR audit còn mở nếu có, đối chiếu main trước khi cập nhật cùng PR. Tiếp tục 79, kiểm tra codex/hai-do-79 và đường vào bài dở.

**20/12 · [Mục 78](PROGRESS.md#cuu-ho-78)** · [#145](https://github.com/linhhuynh3112-cyber/lang-trang/pull/145) đã vào a7c1861. Đọc [nhật ký](AUDIT_BACKLOG.md#lt-045), ưu tiên bản trên nhánh PR audit còn mở nếu có. Kiểm tra codex/song-dang-78. Khi đã hợp nhất, chơi lại [Cồn Cát và Đá Bạc 2](docs/78/README.md) trên main, đổi thứ tự chỉnh hai tia, tải lại khi báo sai một góc và so huy hiệu, ví trước khi đóng LT-045. LT-016 chờ iOS thật.

**20/12 · [Audit sau Đèn biển](AUDIT_BACKLOG.md#den-main)** · Sau #144 đã xác minh LT-044. Đọc [LT-045](AUDIT_BACKLOG.md#lt-045) và bản AUDIT_BACKLOG.md trên nhánh PR nhật ký mới nhất nếu còn mở, cập nhật cùng PR. Kiểm tra codex/song-dang-78 trước khi làm tiếp.

**20/12 · [Mục 77](PROGRESS.md#den-77)** · [#143](https://github.com/linhhuynh3112-cyber/lang-trang/pull/143) đã vào 8f36776. Đọc [nhật ký](AUDIT_BACKLOG.md#lt-044) và phiên bản mới nhất trên nhánh PR audit nếu còn mở. Kiểm tra PR codex/den-bien-77. Khi đã vào main, chơi lại [Đèn biển](docs/77/README.md) ở Bến Sen và Rạch Dừa, đổi phía cầu, tải lại khi chiếu đèn và so sao cùng ví trước khi đóng LT-044. LT-016 vẫn chờ iOS thật.

**20/12 · [Audit Đèn biển](AUDIT_BACKLOG.md#tau-main)** · Đã xác minh LT-043 sau #142. Đọc bản AUDIT_BACKLOG.md của PR nhật ký đang mở trước khi ghi và kiểm tra codex/den-bien-77. Chỉ tiếp tục [LT-044](AUDIT_BACKLOG.md#lt-044) nếu chưa vào main.

**17/12 · [Mục 76](PROGRESS.md#tau-76)** · Đọc [nhật ký](AUDIT_BACKLOG.md#lt-043) trên nhánh PR audit mới nhất nếu còn mở. [#141](https://github.com/linhhuynh3112-cyber/lang-trang/pull/141) đã vào 0094478. Kiểm tra codex/tau-tre-76. Nếu đã hợp nhất, chơi lại [Tàu tre](docs/76/README.md) trên main, đi hai đường theo thứ tự ngược, đổi sang túi hai màu, tải lại giữa chuyến và kiểm tra vé, ví trước khi đóng LT-043. LT-016 còn chờ iOS thật.

**17/12 · [Audit 15 giờ](AUDIT_BACKLOG.md#tranh-main)** · Xác minh LT-042 trên c2c8b48 sau [#140](https://github.com/linhhuynh3112-cyber/lang-trang/pull/140). Đọc [LT-043](AUDIT_BACKLOG.md#lt-043) và kiểm tra PR codex/tau-tre-76 trước khi tiếp tục. Các ghi chú chờ Mục 75 là lịch sử.

**17/12 · [Mục 75](PROGRESS.md#tranh-75)** · Đọc [nhật ký mới nhất](AUDIT_BACKLOG.md#lt-042) và kiểm tra cả nhánh PR nhật ký đang mở trước khi viết. [#139](https://github.com/linhhuynh3112-cyber/lang-trang/pull/139) đã vào fb61af6. Kiểm tra PR codex/tranh-75. Nếu đã hợp nhất, chơi lại [Bản Đào và Suối Vàng](docs/75/README.md) trên main mới, thử tin thay chủ ngữ và vị ngữ, tải lại sổ, đối chiếu ví trước khi đóng LT-042. Chưa có máy thật hay học sinh.

**17/12 · 14:08 · [Audit 0.20.0](AUDIT_BACKLOG.md#cho-may-main)** · Đã xác minh LT-041 sau [#138](https://github.com/linhhuynh3112-cyber/lang-trang/pull/138) trên 7cffdc4. Giữ phần chờ trong phiếu cũ làm lịch sử. Đọc [LT-042](AUDIT_BACKLOG.md#lt-042), kiểm tra PR mở và nhánh codex/tranh-75 trước khi tiếp tục Mục 75. LT-016 chờ máy thật.

**17/12 · [Mục 74](PROGRESS.md#may-74)** · [Phiếu và ảnh](docs/74/README.md) · [LT-041](AUDIT_BACKLOG.md#lt-041). Kiểm tra PR và đầu nhánh audit mới nhất. Nếu Mục 74 đã vào main, chơi Bản Đào và Đỉnh Gió, thử sai bì, đổi đúng một kiện, tải lại và kiểm cờ. Giữ các ghi chú chờ #131 bên dưới làm lịch sử, #131 đã hợp nhất ở 96ccec2.

**17/12/2026 · [Mục 73](PROGRESS.md#den-73)** · [Phiếu và ảnh](docs/73/README.md) · [Nhật ký #130](AUDIT_BACKLOG.md#lt-038) đã vào dde9686. Đọc bản mới nhất trên nhánh [PR audit đang mở](https://github.com/linhhuynh3112-cyber/lang-trang/pulls?q=is%3Apr+is%3Aopen+audit) trước khi ghi. Kiểm tra codex/den-73. Nếu đã hợp nhất, thử lại ô nhập số và giao 67 ở Bến Hội trên main trước khi chuyển LT-038, LT-039 sang lịch sử. Nếu còn mở, tiếp tục đúng PR.

Bảo trì LT-039 · Trên [#131](https://github.com/linhhuynh3112-cyber/lang-trang/pull/131) thử Bến Hội 69/67 và 59/67, bấm thêm lẻ, đối chiếu [ảnh](docs/73/README.md#kết-quả-bảo-trì-lt-039). Giữ quyền hợp nhất cho chủ dự án. Sau đó xác minh lại trên main.

Khi kiểm lại [#131](https://github.com/linhhuynh3112-cyber/lang-trang/pull/131), thử thêm Phố Gốm 57 + 46, chọn 83, kiểm tra lời nhắc thiếu hai chục rồi giao 24. Thử đổi chuyến, giữ một dấu. Đối chiếu [phiếu](docs/73/README.md) trước khi xử lý LT-039.

**17/12 · [Sau #131](AUDIT_BACKLOG.md#cho-may-74)** · Đã xác minh LT-038, LT-039 và LT-040 trên 96ccec2. [Tiến độ](PROGRESS.md#sau-den-73). Kiểm tra PR Mục 74 và đọc đầu nhánh PR nhật ký còn mở trước khi làm tiếp. Khi Chợ Mây vào main, kiểm LT-041 với hai cách xếp Bản Đào và một đơn tính theo tạ. LT-016 vẫn cần iOS thật.

**17/12/2026 · [Sau #129](PROGRESS.md#audit-73)** · Đọc [nhật ký](AUDIT_BACKLOG.md#lt-038) ở đầu nhánh PR audit đang mở. LT-037 đã xác minh. Kiểm tra PR trước khi tiếp tục Mục 73, gồm thử lại nhập số ở cấu hình mặc định.

**17/12/2026 · [Khay đèn Phố Gốm](AUDIT_BACKLOG.md#khay-73)** · [Tiến độ](PROGRESS.md#khay-73). Chờ chủ dự án hợp nhất #131. Sau đó thử nhập số mặc định ở cả hai khổ, thử trả vào khay 19 chiếc và tải lại khi xe có 27/24. LT-016 vẫn cần iOS thật.

**17/12/2026 · [Hai thẻ và Bến Hội](AUDIT_BACKLOG.md#cap-nhat-73)** · [Tiến độ](PROGRESS.md#cap-nhat-73). Chờ chủ dự án hợp nhất #131. Sau đó kiểm LT-038, LT-039 và LT-040 trên main. Bến Hội cần 67, thử bấm thêm lẻ khi xe có 69 rồi 59. LT-016 còn chờ iOS thật.

**17/12/2026 · [Sân Đình](AUDIT_BACKLOG.md#dinh-73)** · [Tiến độ](PROGRESS.md#dinh-73). LT-038 tái hiện trên 6e2ef3a ở 390 × 844. Chờ chủ dự án xử lý #131. Sau hợp nhất, gõ 107 rồi Enter trên hồ sơ mới, kiểm cả hai khổ và đối chiếu với cách chạm từng số.

**17/12/2026 · [Ngõ Học](AUDIT_BACKLOG.md#ngo-hoc-73)** · [Tiến độ](PROGRESS.md#ngo-hoc-73). Khi #131 đã vào main, kiểm lại nhập phím với hồ sơ mới và cảnh giao 34 đèn sau khi tải lại ở 35. Giữ LT-038 và LT-039 mở đến lúc đó.

**17/12/2026 · Mục 73 đang chờ chủ dự án** · [Bàn giao](PROGRESS.md#kiem-gom-73) · [Nhật ký](AUDIT_BACKLOG.md#gom-73). Đọc AUDIT_BACKLOG.md tại đầu nhánh [PR audit đang mở](https://github.com/linhhuynh3112-cyber/lang-trang/pulls?q=is%3Apr+is%3Aopen+in%3Atitle+audit) trước khi cập nhật. Thao tác hợp nhất [#131](https://github.com/linhhuynh3112-cyber/lang-trang/pull/131) bị từ chối. Giữ PR mở cho chủ dự án, không tạo bản thay thế. Sau khi hợp nhất, kiểm lại LT-038 và LT-039 trên main mới nhất.

**17/12/2026 · [Mục 72](PROGRESS.md#co-72)** · [Phiếu và ảnh](docs/72/README.md) · [LT-037](AUDIT_BACKLOG.md#lt-037). Nhật ký #128 đã vào main. Đọc bản trên nhánh [PR audit đang mở](https://github.com/linhhuynh3112-cyber/lang-trang/pulls?q=is%3Apr+is%3Aopen+in%3Atitle+audit) trước khi ghi. Nếu Ruộng cò bay còn mở, tiếp tục cùng PR. Sau hợp nhất, kiểm trên main ở Xóm Cau và Vườn Tre, đổi mùa, lùi sau tải lại và đối chiếu số dấu. Xem giới hạn phông chữ khi thử nhập số trong phiếu.

**17/12/2026 · [Sau #127](PROGRESS.md#audit-72)** · Đọc [nhật ký](AUDIT_BACKLOG.md#lt-037) trên nhánh PR audit mới nhất trước khi ghi. LT-036 đã xác minh. Tiếp tục riêng Ruộng cò bay, kiểm tra nhánh và PR trước khi làm.

**17/12/2026 · [Mục 71](PROGRESS.md#dom-71)** · [Phiếu](docs/71/README.md) · [LT-036](AUDIT_BACKLOG.md#lt-036). Nhật ký #126 đã vào main. Kiểm tra [PR audit đang mở](https://github.com/linhhuynh3112-cyber/lang-trang/pulls?q=is%3Apr+is%3Aopen+in%3Atitle+audit) và đọc đúng nhánh trước khi ghi. Nếu Đầm đom đóm còn mở, tiếp tục cùng PR. Sau hợp nhất, thử Vạt lúa và Đầm sen, lùi sau tải lại, đổi đàn và so số hoa trước khi chọn việc tiếp.

**17/12/2026 · [Sau #125](PROGRESS.md#audit-71)** · Đọc [nhật ký](AUDIT_BACKLOG.md#lt-036) ở nhánh của [PR audit đang mở](https://github.com/linhhuynh3112-cyber/lang-trang/pulls?q=is%3Apr+is%3Aopen+in%3Atitle+audit) trước khi ghi. Rạch Dừa đã xác minh. Tiếp tục duy nhất Mục 71 trên `codex/dom-71`. Kiểm cả hai biến thể, sửa riêng, tải lại và không lặp thưởng. Giữ LT-016 chờ iOS thật.

**17/12/2026 · [Mục 70](PROGRESS.md#ruoc-70)** · [Phiếu](docs/70/README.md) · [LT-035](AUDIT_BACKLOG.md#lt-035). Nhật ký #124 đã vào main. Nếu PR Đoàn rước còn mở, chỉ tiếp tục trên PR đó. Khi đã hợp nhất, chơi lại ở Rạch Dừa, đổi hướng và số, thoát, tải lại, kiểm sao và đèn Hoa tiêu riêng. Xác minh trước khi chọn mục mới. Đọc bản mới nhất trên [PR audit mở](https://github.com/linhhuynh3112-cyber/lang-trang/pulls?q=is%3Apr+is%3Aopen+in%3Atitle+audit), cập nhật đúng nhánh nếu có.

**17/12/2026 · [Sau #123](PROGRESS.md#audit-70)** · Đọc [nhật ký](AUDIT_BACKLOG.md#lt-035) trên nhánh của [PR audit đang mở](https://github.com/linhhuynh3112-cyber/lang-trang/pulls?q=is%3Apr+is%3Aopen+in%3Atitle+audit) trước khi ghi. Đã bổ sung lượt tối 16/12. Tiếp tục duy nhất Mục 70 trên `codex/ruoc-70`. Kiểm cảnh ngang, sửa riêng hướng, đổi đề và vào lại. Giữ LT-016 chờ iOS thật.

**16/12/2026 · [Mục 69](PROGRESS.md#hoa-tieu-69)** · [Phiếu và ảnh](docs/69/README.md) · [LT-034](AUDIT_BACKLOG.md#lt-034). Kiểm tra [PR nhật ký đang mở](https://github.com/linhhuynh3112-cyber/lang-trang/pulls?q=is%3Apr+is%3Aopen+in%3Atitle+audit) và đọc bản trên đúng nhánh. #122 đã hợp nhất. Nếu Mục 69 còn mở, tiếp tục cùng PR. Nếu đã vào main, thử Hoa tiêu ở bến khác khi chưa có cờ, đổi mốc, sửa riêng góc và lý do, tải lại, kiểm tra đèn trước khi chọn việc tiếp.

**16/12/2026 · [Sau Xưởng dệt cờ](PROGRESS.md#audit-69)** · Đọc [nhật ký](AUDIT_BACKLOG.md#audit-69) và kiểm tra [PR audit mở](https://github.com/linhhuynh3112-cyber/lang-trang/pulls?q=is%3Apr+is%3Aopen+in%3Atitle+audit). Khi còn mở, đọc và cập nhật đúng nhánh đó. #121 đã xác minh. Tiếp tục [LT-034](AUDIT_BACKLOG.md#lt-034) trên nhánh Mục 69 nếu đang mở, không làm trùng.

**16/12/2026 · [Mục 68](PROGRESS.md#det-co-68)** · [Phiếu và ảnh](docs/68/README.md). Đọc [LT-033](AUDIT_BACKLOG.md#lt-033) và [PR audit đang mở](https://github.com/linhhuynh3112-cyber/lang-trang/pulls?q=is%3Apr+is%3Aopen+in%3Atitle+audit). Cập nhật đúng nhánh nếu còn mở. Nếu Mục 68 đã hợp nhất, xác minh Sóng biếc và Sóng xa trên main, đổi sợi, thử sai tử hoặc mẫu, mở lại, kiểm tra cờ và tiến độ rối. Nếu chưa, tiếp tục cùng PR.

**16/12/2026 · [Sau Phường rối nước](PROGRESS.md#audit-68)** · [LT-032 đã xác minh](AUDIT_BACKLOG.md#det-co-68). Đối chiếu main và [nhánh PR audit đang mở](https://github.com/linhhuynh3112-cyber/lang-trang/pulls?q=is%3Apr+is%3Aopen+in%3Atitle+audit), cập nhật cùng PR nếu còn mở. Tiếp tục Mục 68, kiểm tra LT-033 sau khi hợp nhất.

**16/12/2026 · [Mục 67](PROGRESS.md#roi-nuoc-67)** · [Phiếu và ảnh](docs/67/README.md). Đọc [LT-032](AUDIT_BACKLOG.md#lt-032) trên main và trên đầu nhánh [PR audit đang mở](https://github.com/linhhuynh3112-cyber/lang-trang/pulls?q=is%3Apr+is%3Aopen+in%3Atitle+audit). Cập nhật cùng PR nếu còn mở. Tiếp tục Mục 67 nếu chưa hợp nhất. Sau hợp nhất thử Bếp nhà bè từ Sổ dấu, đổi vai, sửa động tác, giải thích căn cứ và tải lại. Kiểm tra cả chợ và làng cũ.

**16/12/2026 · [Cồn Mây](PROGRESS.md#audit-con-may)** · Đọc [nhật ký](AUDIT_BACKLOG.md#thuy-dinh-15) trên nhánh [PR audit đang mở](https://github.com/linhhuynh3112-cyber/lang-trang/pulls?q=is%3Apr+is%3Aopen+in%3Atitle+audit) trước khi ghi. Tiếp tục cùng Mục 67, kiểm tra PR và main trước khi xác minh LT-032.

**16/12/2026 · [Sau Chợ nổi](PROGRESS.md#audit-67)** · Đã xác minh [LT-031](AUDIT_BACKLOG.md#roi-nuoc-67) trên main 0.12.0. Đọc bản mới nhất trên nhánh [PR audit đang mở](https://github.com/linhhuynh3112-cyber/lang-trang/pulls?q=is%3Apr+is%3Aopen+in%3Atitle+audit), đối chiếu main và cập nhật cùng PR. Tiếp tục [LT-032](AUDIT_BACKLOG.md#lt-032) nếu Mục 67 còn mở. Sau khi hợp nhất, chơi lại trên main. Những ghi chú sau phản ánh thời điểm cũ.

**16/12/2026 · [Mục 66 · Chợ nổi](PROGRESS.md#cho-noi-66)** · [Phiếu, ảnh và cách chơi](docs/66/README.md). Lấy main mới nhất và đối chiếu [LT-031](AUDIT_BACKLOG.md#lt-031) với bản mới nhất trên nhánh [PR audit đang mở](https://github.com/linhhuynh3112-cyber/lang-trang/pulls?q=is%3Apr+is%3Aopen+in%3Atitle+audit). Nếu Mục 66 còn mở, tiếp tục cùng PR. Khi có trên main, thử đơn khác tại Rạch Dừa và Cồn Mây, đổi giỏ, thoát và tải lại, không nhân cờ, kiểm làng cũ. Cập nhật cùng PR audit khi còn mở.

**16/12/2026 · [Sau Hội diều](PROGRESS.md#audit-66)** · [Đã xác minh LT-030](AUDIT_BACKLOG.md#cho-noi-66) trên main 0.11.0 sau #113. Đọc đầu nhánh [PR audit đang mở](https://github.com/linhhuynh3112-cyber/lang-trang/pulls?q=is%3Apr+is%3Aopen+in%3Atitle+audit), đối chiếu main và cập nhật cùng PR. Tiếp tục [LT-031](AUDIT_BACKLOG.md#lt-031) trên nhánh Chợ nổi nếu có, xác minh lại khi vào main. Các ghi chú sau là mốc cũ.

**16/12/2026 · [Mục 65 · Hội diều bốn gió](PROGRESS.md#hoi-dieu-65)** · Đọc [AUDIT_BACKLOG.md](AUDIT_BACKLOG.md) trên đầu nhánh [PR audit đang mở](https://github.com/linhhuynh3112-cyber/lang-trang/pulls?q=is%3Apr+is%3Aopen+in%3Atitle+audit), đối chiếu main, cập nhật cùng PR. Chỉ bắt đầu đợt mới khi PR cũ đã hợp nhất. [LT-030](AUDIT_BACKLOG.md#lt-030) · [Phiếu và ảnh](docs/65/README.md). Chờ xác minh trên main.

**16/12/2026 · [Mục 64 · Bưu trạm Cánh Én](PROGRESS.md#canh-en-64)** · Đọc [PR audit đang mở](https://github.com/linhhuynh3112-cyber/lang-trang/pulls?q=is%3Apr+is%3Aopen+audit) trước khi cập nhật nhật ký trên cùng nhánh. [LT-029](AUDIT_BACKLOG.md#lt-029) · [Phiếu và ảnh](docs/64/README.md). [#111](https://github.com/linhhuynh3112-cyber/lang-trang/pull/111) đã vào main `befd6c0`. [Đã chơi lại](AUDIT_BACKLOG.md#canh-en-0100). Lượt sau lấy main mới, đối chiếu [LT-030](AUDIT_BACKLOG.md#lt-030) với chuẩn Hội đèn trước khi chọn mục.

**Audit 16/12/2026 · Sau Mục 64** · Main `cf3b9c7` vẫn là 0.10.0. [Mục 65 · #113](https://github.com/linhhuynh3112-cyber/lang-trang/pull/113) đã thử trên nhánh, [LT-030](AUDIT_BACKLOG.md#lt-030) chờ xác minh trên main. [Nhật ký và việc tiếp theo](AUDIT_BACKLOG.md#hoi-dieu-0110). Để chủ dự án xử lý hợp nhất #113 đã bị chặn. Không làm trùng hoặc chuyển mục. Đọc bản mới nhất trên nhánh [PR audit đang mở](https://github.com/linhhuynh3112-cyber/lang-trang/pulls?q=is%3Apr+is%3Aopen+in%3Atitle+audit) trước khi cập nhật cùng PR.

**16/12/2026 · 0.9.0** · [Mục 63 · Hội đèn trăng](PROGRESS.md#hoi-den-63) đã vào `main` qua [#109](https://github.com/linhhuynh3112-cyber/lang-trang/pull/109) tại `a1f382b`. [Kết quả và ảnh](docs/63/README.md). Đề xuất đổi vai [LT-029](AUDIT_BACKLOG.md#lt-029) vẫn chờ xem xét trong phạm vi một bản đủ lớn.

**16/12/2026 · 0.8.11** · [Mục 62](PROGRESS.md#hoi-62) từ `4175edc`. [Phiếu và ảnh](docs/62/README.md). Dẫn Mực trả sách rồi hỏi Mây về mái, đổi sang Mực trả vở để hỏi lối. [LT-028](AUDIT_BACKLOG.md#lt-028). [#107](https://github.com/linhhuynh3112-cyber/lang-trang/pull/107) đã vào main `ea203e4`. [Đã chơi lại](AUDIT_BACKLOG.md#hoi-0811). Lượt sau lấy main mới rồi xem [LT-029](AUDIT_BACKLOG.md#lt-029). Đọc AUDIT_BACKLOG.md ở đầu nhánh [PR audit đang mở](https://github.com/linhhuynh3112-cyber/lang-trang/pulls?q=is%3Apr+is%3Aopen+in%3Atitle+audit), đối chiếu main và cập nhật cùng PR. Sau hợp nhất mới bắt đầu đợt khác từ main. Các mốc dưới là lịch sử.

**16/12/2026 · 0.8.10** · [Mục 61](PROGRESS.md#kiem-bien-61) từ `bc87ea6`. [Phiếu và ảnh](docs/61/README.md). [#105](https://github.com/linhhuynh3112-cyber/lang-trang/pull/105) đã vào main `815af41`. [Đã chơi lại](AUDIT_BACKLOG.md#kiem-bien-0810). Lượt sau lấy main mới rồi xem [LT-028](AUDIT_BACKLOG.md#lt-028). Thử [LT-027](AUDIT_BACKLOG.md#lt-027) bằng cách kiểm biển cho Mực rồi chuyển sang Mây. Đọc AUDIT_BACKLOG.md ở đầu nhánh [PR audit đang mở](https://github.com/linhhuynh3112-cyber/lang-trang/pulls?q=is%3Apr+is%3Aopen+in%3Atitle+audit), đối chiếu main và cập nhật cùng PR. Khi đã hợp nhất, bắt đầu đợt mới từ main và giữ lịch sử.

**16/12/2026 · 0.8.9** · [Mục 60](PROGRESS.md#sa-ban-60) từ `5bb4f48`. [Phiếu và ảnh](docs/60/README.md). [#103](https://github.com/linhhuynh3112-cyber/lang-trang/pull/103) đã vào main `b4ef9b6`. [Đã chơi lại](AUDIT_BACKLOG.md#sa-ban-089). Lượt sau đọc main mới rồi xem [LT-027](AUDIT_BACKLOG.md#lt-027). Kiểm tra [LT-026](AUDIT_BACKLOG.md#lt-026) bằng cách đổi cảnh khi Mực đã trả sách. Đọc AUDIT_BACKLOG.md trên đầu nhánh [PR audit đang mở](https://github.com/linhhuynh3112-cyber/lang-trang/pulls?q=is%3Apr+is%3Aopen+in%3Atitle+audit), đối chiếu main, cập nhật cùng PR. Sau hợp nhất bắt đầu đợt mới từ main, giữ lịch sử. Các mốc dưới là lịch sử.

**16/12/2026 · 0.8.8** · [Mục 59](PROGRESS.md#bien-59) từ `334a62c`. [Phiếu và ảnh](docs/59/README.md). [#101](https://github.com/linhhuynh3112-cyber/lang-trang/pull/101) đã vào main `9b4022e`. [Đã chơi lại](AUDIT_BACKLOG.md#bien-088). Lượt tới đọc main mới rồi xem [LT-026](AUDIT_BACKLOG.md#lt-026). Đọc AUDIT_BACKLOG.md trên đầu nhánh [PR audit đang mở](https://github.com/linhhuynh3112-cyber/lang-trang/pulls?q=is%3Apr+is%3Aopen+in%3Atitle+audit), đối chiếu main, cập nhật cùng PR. Sau hợp nhất bắt đầu đợt mới từ main, giữ lịch sử. Các mốc dưới là lịch sử.

**16/12/2026 · 0.8.7** · [Mục 58](PROGRESS.md#xuong-58) từ `0b52d55`. Xem [phiếu và ảnh](docs/58/README.md). [#99](https://github.com/linhhuynh3112-cyber/lang-trang/pull/99) đã vào main `0d852da`. [Đã chơi lại](AUDIT_BACKLOG.md#xuong-087). Lượt sau đọc main mới và xem [LT-025](AUDIT_BACKLOG.md#lt-025). Đọc AUDIT_BACKLOG.md mới nhất ở đầu nhánh [PR audit đang mở](https://github.com/linhhuynh3112-cyber/lang-trang/pulls?q=is%3Apr+is%3Aopen+in%3Atitle+audit), đối chiếu main và cập nhật cùng PR. Khi đã hợp nhất, mở đợt mới từ main, giữ lịch sử. Các mốc dưới là lịch sử.

**16/12/2026 · 0.8.6** · [Mục 57](PROGRESS.md#thuoc-57) từ `a95cfbf`, [#97](https://github.com/linhhuynh3112-cyber/lang-trang/pull/97) đã vào main `bbb545b`. [LT-012](AUDIT_BACKLOG.md#thuoc-086) đã xác minh cơ chế, chờ quan sát trẻ. Chơi lại [kệ của Mực](docs/57/README.md) với khe 2, 3, 4 cm. Đọc AUDIT_BACKLOG.md trên đầu nhánh [PR audit đang mở](https://github.com/linhhuynh3112-cyber/lang-trang/pulls?q=is%3Apr+is%3Aopen+in%3Atitle+audit), đối chiếu main và cập nhật cùng PR. Nếu đợt trước đã hợp nhất, mở đợt mới từ main và giữ lịch sử. Các mốc dưới là lịch sử.

**15/12/2026 · 21 giờ 13 · 0.8.5** · [#95](https://github.com/linhhuynh3112-cyber/lang-trang/pull/95) đã vào main `07563b8`. Đã [xác minh LT-009 và LT-010](AUDIT_BACKLOG.md#tui-085). Lượt sau lấy main mới và xem [ứng viên 57](PROGRESS.md#tui-56) cho LT-012. LT-016 chờ iOS thật. [Phiếu chơi thử](docs/56/README.md). Đọc [nhật ký](AUDIT_BACKLOG.md) trên đầu nhánh [PR audit đang mở](https://github.com/linhhuynh3112-cyber/lang-trang/pulls?q=is%3Apr+is%3Aopen+in%3Atitle+audit), đối chiếu main rồi cập nhật cùng PR. Các mốc dưới đây là lịch sử.

**15/12/2026 · 20 giờ 05 · 0.8.4** · [#93](https://github.com/linhhuynh3112-cyber/lang-trang/pull/93) vào main `36b2d74`. [Kiểm tra lại LT-024](AUDIT_BACKLOG.md#can-cu-084) · [Tổng kết và hướng 56](PROGRESS.md#sau-55). Lượt sau lấy main mới, chơi lại túi hàng LT-009 và LT-010 rồi lập phiếu. LT-016 chờ iOS thật. Đọc AUDIT_BACKLOG.md ở đầu nhánh [PR nhật ký đang mở](https://github.com/linhhuynh3112-cyber/lang-trang/pulls?q=is%3Apr+is%3Aopen+in%3Atitle+%22Nh%E1%BA%ADt+k%C3%BD+audit%22), đối chiếu main, cập nhật cùng PR cho đến khi hợp nhất. Các mốc dưới đây là lịch sử.

**15/12/2026 · 19 giờ 02 · 0.8.3** · [Sổ khám phá](PROGRESS.md#hl4) đã lên main `86c31fc` sau [#91](https://github.com/linhhuynh3112-cyber/lang-trang/pull/91). [Kết quả chơi lại](AUDIT_BACKLOG.md#so-kham-pha). Vào Luyện tập hoặc Làng em → Đố vui quanh làng. Dấu lưu riêng trên máy. Lượt tới lập phiếu 55, thử [LT-024](AUDIT_BACKLOG.md#lt-024) và kiểm tra khả năng vận dụng trên đoạn khác. LT-016 chờ iOS. Đối chiếu main với AUDIT_BACKLOG.md trên đầu nhánh [PR nhật ký đang mở](https://github.com/linhhuynh3112-cyber/lang-trang/pulls?q=is%3Apr+is%3Aopen+in%3Atitle+%22Nh%E1%BA%ADt+k%C3%BD+audit%22). Cập nhật cùng PR cho đến khi hợp nhất. Các mốc bên dưới là lịch sử.

**15/12/2026 · 18 giờ 15 · 0.8.2** · [#89](https://github.com/linhhuynh3112-cyber/lang-trang/pull/89) đã hợp nhất ở `eee36b0`. [Xác minh LT-002, LT-013, LT-014](AUDIT_BACKLOG.md#san-082) · [Mục 54](PROGRESS.md#san-54). Đọc [PR audit đang mở](https://github.com/linhhuynh3112-cyber/lang-trang/pulls?q=is%3Apr+is%3Aopen+in%3Atitle+%22Nh%E1%BA%ADt+k%C3%BD+audit%22) từ đầu nhánh và đối chiếu main. Cập nhật cùng PR, chỉ mở đợt mới sau khi hợp nhất, giữ mọi ghi chép cũ. LT-016 chờ iOS. Lượt sau làm 55, yêu cầu dùng bằng chứng trong tình huống mới. Theo yêu cầu ngày 15/12, ưu tiên mở rộng Toán và Tiếng Việt từ sách lớp 4, câu đố phụ Lịch sử, Địa lí, Khoa học, Công nghệ và tiếng Anh A1 Movers kèm một phần A2 Flyers. Bộ luyện riêng chưa tích hợp vào game. Không đưa tệp sách vào kho. Giữ phạm vi từng phiếu, tiến độ cũ và điều kiện hợp nhất. Các mốc sau là lịch sử.

**15/12/2026 · 16 giờ 04 · 0.8.1** · [#87](https://github.com/linhhuynh3112-cyber/lang-trang/pull/87) đã vào [main](https://github.com/linhhuynh3112-cyber/lang-trang/commit/c16b4b574fd7a15e82b552f5233459b4ca02457c). Đã [kiểm tra lại LT-018 và giao rau](AUDIT_BACKLOG.md#giao-rau-081). Xem [tiến độ 53](PROGRESS.md#cu-dan-53). LT-016 cần iOS thật. Đọc [nhật ký mới nhất](https://github.com/linhhuynh3112-cyber/lang-trang/pulls?q=is%3Apr+is%3Aopen+in%3Atitle+%22Nh%E1%BA%ADt+k%C3%BD+audit%22) trên đầu nhánh PR, đối chiếu main và cập nhật [#88](https://github.com/linhhuynh3112-cyber/lang-trang/pull/88) nếu còn mở. Khi đã hợp nhất, mở đợt từ main mới nhất, giữ lịch sử. Lượt sau lập phiếu 54 về tự sửa ở sân chung (LT-002, LT-013, LT-014) theo [lộ trình](ROADMAP.md). Các mốc dưới là lịch sử.

**15/12/2026 · 15 giờ 29 · Cư dân** · Đã hợp nhất đợt tài liệu #86 tại `ca5e8bb`. Mở [PR nhật ký đang hoạt động](https://github.com/linhhuynh3112-cyber/lang-trang/pulls?q=is%3Apr+is%3Aopen+in%3Atitle+%22Nh%E1%BA%ADt+k%C3%BD+audit%22), đọc [audit](AUDIT_BACKLOG.md#audit-cu-dan-53) ở đầu nhánh rồi đối chiếu main trước khi cập nhật cùng PR. Kiểm tra [Mục 53 · #87](https://github.com/linhhuynh3112-cyber/lang-trang/pull/87), [tiến độ nhánh](https://github.com/linhhuynh3112-cyber/lang-trang/blob/7914a6b1237954ab4d9b9dae52ab3acacdaa3cda/PROGRESS.md#cu-dan-53) và [bằng chứng](https://github.com/linhhuynh3112-cyber/lang-trang/blob/7914a6b1237954ab4d9b9dae52ab3acacdaa3cda/docs/53.md). LT-018 chờ xác minh trên main, LT-016 còn cần iOS. Theo yêu cầu chủ động cải tiến ngày 15/12, tiếp tục tuần tự 53–55, mỗi lượt một mục. Chỉ bắt đầu 54 sau khi xác nhận 53 đã hợp nhất ở lượt trước. Giữ các điều kiện hợp nhất và giới hạn của chủ dự án. Các mốc cũ phía dưới là lịch sử.

**15/12/2026 · 15 giờ 03 · Sân chung** · Main `10ff816` (0.8.0). Đọc [nhật ký](AUDIT_BACKLOG.md#kiem-tra-san) ở đầu nhánh [#86](https://github.com/linhhuynh3112-cyber/lang-trang/pull/86) nếu còn mở, đối chiếu main và [tiến độ](PROGRESS.md#san-chung-080). LT-002 còn khuất nút khi có lời hẹn, LT-013 trùng tên, LT-014 cần 7 hoặc 1 thao tác. LT-016 chờ iOS, LT-018 vẫn đầu P2. Lượt tới thử túi hàng LT-009 và LT-010, tiếp tục tách hai mật độ làng. [Đề xuất 53–55](PROGRESS.md#sau-52) chờ chủ dự án duyệt trước khi sửa. Các mốc cũ bên dưới để đối chiếu.

**15/12/2026 · 14 giờ 07 · Bàn giao sau Mục 52** · Main [10ff816](https://github.com/linhhuynh3112-cyber/lang-trang/commit/10ff816f067a8bb558d3c2ea6f1ad9d0abbbe5fc), 0.8.0. [#82](https://github.com/linhhuynh3112-cyber/lang-trang/pull/82) và [#85](https://github.com/linhhuynh3112-cyber/lang-trang/pull/85) đã hợp nhất theo phê duyệt riêng. [Tổng kết 47–52 và đề xuất 53–55](PROGRESS.md#sau-52) đang chờ duyệt kế hoạch mới. Tiếp tục chơi thử trên main, chưa thêm tính năng. LT-016 cần iOS thật, LT-018 giữ đầu P2. Ưu tiên kế tiếp là thử đường bàn phím trên sân chung và đối chiếu LT-002, LT-013.

Mở [danh sách PR audit](https://github.com/linhhuynh3112-cyber/lang-trang/pulls?q=is%3Apr+is%3Aopen+in%3Atitle+%22Nh%E1%BA%ADt+k%C3%BD+audit%22). Đọc AUDIT_BACKLOG.md ở đầu nhánh PR đang mở trước khi so với [main](https://github.com/linhhuynh3112-cyber/lang-trang/blob/main/AUDIT_BACKLOG.md), kể cả khi main chưa có tệp. Đọc lại trước khi ghi, cập nhật cùng PR và giữ lịch sử. Khi đã hợp nhất mới bắt đầu đợt từ main mới nhất. Nếu chỉ đóng, đối chiếu lý do và bảo toàn phát hiện, không thay thế PR bị chặn. Các mốc bên dưới là lịch sử.

**15/12/2026 · Đồng bộ trước khi hợp nhất #85** · [#82](https://github.com/linhhuynh3112-cyber/lang-trang/pull/82) đã hợp nhất tại `46b8dac`. [Nhật ký audit](AUDIT_BACKLOG.md) đã có trên main. Chủ dự án duyệt riêng việc hợp nhất #82 và #85 lần này, giữ nguyên các giới hạn của lịch. Sau khi GitHub xác nhận #85 đã hợp nhất, lấy main mới nhất, kiểm tra lại các mục đang chờ xác minh, tổng kết 47–52 và đề xuất kế hoạch để duyệt. Tiếp tục audit, chưa phát triển ngoài lộ trình. Vẫn cần rà hình, đơn vị và độ khó, chưa thử với học sinh thật. Các ghi chép bên dưới phản ánh thời điểm từng phiên.

**15/12/2026 · 13 giờ 08** · Main `faf9464` (0.7.0). [#85](https://github.com/linhhuynh3112-cyber/lang-trang/pull/85) còn nháp. [LT-023](https://github.com/linhhuynh3112-cyber/lang-trang/blob/codex/audit-50-recheck/AUDIT_BACKLOG.md#lt-023) đã sửa trên nhánh và thử ngoại tuyến, chờ main. [Xem ảnh và cách thử](PROGRESS.md#doc-hieu-52). Đọc [nhật ký mới nhất trên #82](https://github.com/linhhuynh3112-cyber/lang-trang/blob/codex/audit-50-recheck/AUDIT_BACKLOG.md) trước khi đối chiếu main và cập nhật cùng PR. Rà tiếp các biến thể làm tròn, đổi đơn vị, hình và lời giải. Chưa nghiệm thu Mục 52, chưa triển khai sau 52. LT-018 giữ đầu P2, sửa cần duyệt riêng. Chỉ chủ dự án hợp nhất #82, không tự hợp nhất PR từng bị chặn.

**15/12/2026 · 12 giờ 04** · Main `faf9464` (0.7.0), [Mục 52 · #85](https://github.com/linhhuynh3112-cyber/lang-trang/pull/85) còn nháp. Đã đối chiếu kỹ năng với trang in trong bốn sách, có địa chỉ cho 18 kỹ năng Toán và 15 Tiếng Việt. LT-022 đã thử đổi bài sau lời giải và ôn đến hạn, chờ main. Tiếp theo rà ngữ cảnh, hình, đơn vị và hai biến thể mỗi kỹ năng, nhất là đọc hiểu, làm tròn và đổi đơn vị. Chưa kết luận đủ chương trình. Đọc [nhật ký mới nhất](https://github.com/linhhuynh3112-cyber/lang-trang/blob/codex/audit-50-recheck/AUDIT_BACKLOG.md) trước khi đối chiếu main và cập nhật #82. LT-018 giữ đầu P2, sửa cần duyệt riêng. Chỉ chủ dự án hợp nhất #82. Không tự hợp nhất PR bị chặn ở tài khoản cũ.

**15/12/2026 · 10 giờ 59** · Main `faf9464` (0.7.0), [Mục 52 · #85](https://github.com/linhhuynh3112-cyber/lang-trang/pull/85) vẫn nháp. LT-022 đã xử lý trên nhánh cho cộng và nhân phân số, đợi xác minh main. Đã thử đổi mức và hai thẻ cùng nộp. Đọc [nhật ký #82](https://github.com/linhhuynh3112-cyber/lang-trang/blob/codex/audit-50-recheck/AUDIT_BACKLOG.md) rồi đối chiếu main trước khi ghi. Tiếp theo thử ôn đến hạn với phân số, rà nguồn gốc bài 60, 63 và các dạng còn lại. LT-018 đầu P2, sửa ngoài phiếu cần duyệt. Chỉ chủ dự án hợp nhất #82. Không tự hợp nhất PR từng bị chặn ở tài khoản cũ.

**15/12/2026 · 10 giờ 06** · Main `faf9464` (0.7.0). [#85 · Mục 52](https://github.com/linhhuynh3112-cyber/lang-trang/pull/85) còn nháp. LT-015 đã giữ vật trong đề ở nhật ký phụ huynh, LT-017 đã thử khôi phục mốc, LT-021 đã đổi động từ khi ôn trên nhánh. Đợi xác minh main. Đọc [bản audit đang mở](https://github.com/linhhuynh3112-cyber/lang-trang/blob/codex/audit-50-recheck/AUDIT_BACKLOG.md) trước khi làm, đối chiếu main rồi cập nhật ngay trên #82. Tiếp theo đối chiếu nguồn bài/trang, thử đổi mức và hai thẻ nộp đồng thời trên #85. LT-018 còn chen ở sân mới và sân đông, sửa cần duyệt riêng. Chỉ chủ dự án hợp nhất #82. Không tự hợp nhất PR bị chặn ở tài khoản cũ.

**15/12/2026 · 09 giờ 12** · Main `faf9464` (0.7.0). [Mục 52 · #85](https://github.com/linhhuynh3112-cyber/lang-trang/pull/85) đang là bản nháp trên `codex/hoc-lieu-52`. Tiếp tục đúng PR, rà nguồn và thử khôi phục bài Anh. LT-015, LT-017 và phần xem mẫu LT-002 chờ xác minh trên main. LT-018 còn xảy ra ngay khi tạo làng, cần duyệt riêng. Đọc [nhật ký mới nhất trên #82](https://github.com/linhhuynh3112-cyber/lang-trang/blob/codex/audit-50-recheck/AUDIT_BACKLOG.md) trước khi làm. Chỉ cập nhật tài liệu trên #82, dành việc hợp nhất cho chủ dự án. Không tự hợp nhất PR bị chặn ở tài khoản cũ.

**15/12/2026 · 13 giờ 11** · Main `faf9464` (0.7.0). Mục 52 · [#85 · bad4001](https://github.com/linhhuynh3112-cyber/lang-trang/blob/bad40018cafdf9502cf7e7de13bac51017cac9ea/PROGRESS.md#doc-hieu-52) (0.8.0 nháp). [LT-023](https://github.com/linhhuynh3112-cyber/lang-trang/blob/codex/audit-50-recheck/AUDIT_BACKLOG.md#lt-023) đọc hiểu đã sửa trên nhánh, chờ main. LT-022 đã chơi lại cả hai mức. [LT-018](https://github.com/linhhuynh3112-cyber/lang-trang/blob/codex/audit-50-recheck/AUDIT_BACKLOG.md#lt-018) giữ đầu P2, sửa cần duyệt riêng. Rà tiếp hình, đơn vị, làm tròn và mức khó theo [bảng nguồn](https://github.com/linhhuynh3112-cyber/lang-trang/blob/bad40018cafdf9502cf7e7de13bac51017cac9ea/docs/47-52/52-bao-phu.md). Đầu phiên đọc [nhật ký mới nhất](https://github.com/linhhuynh3112-cyber/lang-trang/blob/codex/audit-50-recheck/AUDIT_BACKLOG.md), đối chiếu main, cập nhật cùng [#82](https://github.com/linhhuynh3112-cyber/lang-trang/pull/82) khi còn mở. Chỉ chủ dự án hợp nhất #82. Không tự hợp nhất PR từng bị chặn.

**15/12/2026 · 12 giờ 06** · Main `faf9464` (0.7.0), [Mục 52 · #85](https://github.com/linhhuynh3112-cyber/lang-trang/pull/85) còn nháp tại [8414740](https://github.com/linhhuynh3112-cyber/lang-trang/blob/84147401d3d4279e5fb78912727c2e2386227c74/PROGRESS.md). Đã đối chiếu kỹ năng với trang in trong bốn sách, có địa chỉ cho 18 kỹ năng Toán và 15 Tiếng Việt. LT-022 đã thử đổi bài sau lời giải và ôn đến hạn, chờ main. Tiếp theo rà ngữ cảnh, hình, đơn vị và hai biến thể mỗi kỹ năng, nhất là đọc hiểu, làm tròn và đổi đơn vị. Chưa kết luận đủ chương trình. Đọc [nhật ký mới nhất](https://github.com/linhhuynh3112-cyber/lang-trang/blob/codex/audit-50-recheck/AUDIT_BACKLOG.md) trước khi đối chiếu main và cập nhật #82. LT-018 giữ đầu P2, sửa cần duyệt riêng. Chỉ chủ dự án hợp nhất #82. Không tự hợp nhất PR bị chặn ở tài khoản cũ.

**15/12/2026 · 11 giờ 02** · Main `faf9464` (0.7.0), [Mục 52 · #85](https://github.com/linhhuynh3112-cyber/lang-trang/pull/85) vẫn nháp tại [602becc](https://github.com/linhhuynh3112-cyber/lang-trang/blob/602becc9b2bb9dfa459f18916ee68aefa42191e8/PROGRESS.md). LT-022 đã xử lý trên nhánh cho cộng và nhân phân số, đợi xác minh main. Đã thử đổi mức và hai thẻ cùng nộp. Đọc [nhật ký #82](https://github.com/linhhuynh3112-cyber/lang-trang/blob/codex/audit-50-recheck/AUDIT_BACKLOG.md) rồi đối chiếu main trước khi ghi. Tiếp theo thử ôn đến hạn với phân số, rà nguồn gốc bài 60, 63 và các dạng còn lại. LT-018 đầu P2, sửa ngoài phiếu cần duyệt. Chỉ chủ dự án hợp nhất #82. Không tự hợp nhất PR từng bị chặn ở tài khoản cũ.

**15/12/2026 · 10 giờ 09** · Main `faf9464` (0.7.0). [#85 · Mục 52](https://github.com/linhhuynh3112-cyber/lang-trang/pull/85) còn nháp tại [fa6ef4a](https://github.com/linhhuynh3112-cyber/lang-trang/blob/fa6ef4a81e8d8c07fade5127ffd1eefae7c563e5/PROGRESS.md). LT-015 đã giữ vật trong đề ở nhật ký phụ huynh, LT-017 đã thử khôi phục mốc, LT-021 đã đổi động từ khi ôn trên nhánh. Đợi xác minh main. Đọc [bản audit đang mở](https://github.com/linhhuynh3112-cyber/lang-trang/blob/codex/audit-50-recheck/AUDIT_BACKLOG.md) trước khi làm, đối chiếu main rồi cập nhật ngay trên #82. Tiếp theo đối chiếu nguồn bài/trang, thử đổi mức và hai thẻ nộp đồng thời trên #85. LT-018 còn chen ở sân mới và sân đông, sửa cần duyệt riêng. Chỉ chủ dự án hợp nhất #82. Không tự hợp nhất PR bị chặn ở tài khoản cũ.

**15/12/2026 · 09 giờ 12** · Main `faf9464` (0.7.0). [Mục 52 · #85](https://github.com/linhhuynh3112-cyber/lang-trang/pull/85) đang là bản nháp trên `codex/hoc-lieu-52`. Tiếp tục đúng PR, rà nguồn và thử khôi phục bài Anh. LT-015, LT-017 và phần xem mẫu LT-002 chờ xác minh trên main. LT-018 còn xảy ra ngay khi tạo làng, cần duyệt riêng. Đọc [nhật ký mới nhất trên #82](https://github.com/linhhuynh3112-cyber/lang-trang/blob/codex/audit-50-recheck/AUDIT_BACKLOG.md) trước khi làm. Chỉ cập nhật tài liệu trên #82, dành việc hợp nhất cho chủ dự án. Không tự hợp nhất PR bị chặn ở tài khoản cũ.

**15/12/2026 · 06 giờ 48** · [#84](https://github.com/linhhuynh3112-cyber/lang-trang/pull/84) đã hợp nhất Mục 51. Main `faf9464`, 0.7.0, [LT-020](AUDIT_BACKLOG.md#lt-020) đã xác minh. [LT-018](AUDIT_BACKLOG.md#lt-018) gặp ngay khi tạo làng, ưu tiên đầu P2, cần duyệt riêng. Đọc [#82](https://github.com/linhhuynh3112-cyber/lang-trang/pull/82) khi còn mở, chưa thử lại hợp nhất PR này nếu chưa được chủ dự án tái xác nhận riêng. Kiểm tra nhánh, PR và lượt đang chạy trước [Mục 52](docs/47-52/phieu.md#52).

**15/12/2026 · 06 giờ 33** · Main `8bb6acc` sau #83. [LT-018](AUDIT_BACKLOG.md#lt-018) gặp lại với năm nhà mới, cần duyệt sửa lịch. [LT-020](AUDIT_BACKLOG.md#lt-020) thuộc [Mục 51](docs/47-52/phieu.md#51). Kiểm tra PR của `codex/nga-re-51` trước khi tiếp tục. Đọc nhánh [#82](https://github.com/linhhuynh3112-cyber/lang-trang/pull/82) nếu còn mở.

**15/12/2026 · 05 giờ 38 · 0.6.0** · [#83](https://github.com/linhhuynh3112-cyber/lang-trang/pull/83) đã hợp nhất Mục 50. Chơi lại trên main `8bb6acc` xác minh [LT-019](AUDIT_BACKLOG.md#lt-019) ở cả hai thứ tự và hai lời nhắn đổi mốc, 318/318 đạt. Đọc nhánh [#82](https://github.com/linhhuynh3112-cyber/lang-trang/pull/82) trước khi ghi nếu còn mở. Phiên sau đối chiếu [phiếu 51](docs/47-52/phieu.md#51) và LT-018 ở làng đông xây qua giao diện.

**15/12/2026 · 05 giờ 30** · Main `5a03e21` sau [#81](https://github.com/linhhuynh3112-cyber/lang-trang/pull/81). [LT-002](AUDIT_BACKLOG.md#lt-002) đạt thêm ở van và bát. [LT-019](AUDIT_BACKLOG.md#lt-019) còn trên main 0.5.0. Tiếp tục đúng nhánh `codex/hen-50`, kiểm tra PR trước khi làm tiếp.

**15/12/2026 · 03 giờ 24** · [#80](https://github.com/linhhuynh3112-cyber/lang-trang/pull/80) đã hợp nhất Mục 49, main `fbece3d`. LT-011 đạt, LT-002 và LT-017 còn kiểm tra thêm. Xem [LT-019](AUDIT_BACKLOG.md#lt-019) và nhánh `codex/hen-50` trước khi tiếp tục [Mục 50](docs/47-52/phieu.md#50).

**15/12/2026 · Mục 51 · 0.7.0** · [Bên cánh bướm, số dư và ảnh](PROGRESS.md#tien-do-51) trên `codex/nga-re-51` từ `8bb6acc`. Đọc [nhật ký mới nhất](https://github.com/linhhuynh3112-cyber/lang-trang/blob/codex/audit-50-recheck/AUDIT_BACKLOG.md) trong [#82](https://github.com/linhhuynh3112-cyber/lang-trang/pull/82) nếu còn mở và đối chiếu main. Hệ thống chặn hợp nhất #82, cần chủ dự án xác nhận lại riêng trước khi thử lại. Kiểm tra PR tính năng trước khi làm tiếp. Sau hợp nhất, chạy lại `tools/grove-smoke.mjs` trên main cho LT-020, xem LT-018 ngay khi tạo làng và ở làng năm nhà. Phiên kế tiếp mới chuyển [Mục 52](docs/47-52/phieu.md#52) nếu 51 đã hợp nhất.

**15/12/2026 · Mục 50 · 0.6.0** · Xem [Phần cơm của Mực, ảnh và giới hạn](PROGRESS.md#tien-do-50) trên `codex/hen-50`, nền `5a03e21` sau [#81](https://github.com/linhhuynh3112-cyber/lang-trang/pull/81). Kiểm tra PR trước khi tiếp tục. Nếu đã hợp nhất, chạy lại `tools/promise-smoke.mjs` trên main và cập nhật [LT-019](AUDIT_BACKLOG.md#lt-019) trong [#82](https://github.com/linhhuynh3112-cyber/lang-trang/pull/82) nếu còn mở, nếu không hãy đọc lại main và đối chiếu PR trước khi ghi. Đối chiếu hai thứ tự sửa đồ, lời nhắn làng 83 và ví trước khi chọn [Mục 51](docs/47-52/phieu.md#51). Luân phiên kiểm tra làng xây qua giao diện cho LT-018. LT-016 chờ iOS thật.

**15/12/2026 · Mục 49 · 0.5.0** · Nhánh `codex/thu-49` trên `504827d` sau [#79](https://github.com/linhhuynh3112-cyber/lang-trang/pull/79). Đọc [tiến độ, ảnh và giới hạn](PROGRESS.md#tien-do-49), kiểm tra PR trước khi làm tiếp. Sau hợp nhất, chạy lại `tools/mail-smoke.mjs` trên main để cập nhật [LT-011](AUDIT_BACKLOG.md#lt-011), LT-017 và phần sân chung của LT-002 trong PR audit. Kiểm tra thêm tiêu điểm khi xem lời giải và LT-018 ở làng chơi thực. Phiên sau mới chuyển sang [Mục 50](docs/47-52/phieu.md#50) nếu 49 đã hợp nhất.

**15/12/2026 · 02 giờ 29** · [#78](https://github.com/linhhuynh3112-cyber/lang-trang/pull/78) đã hợp nhất Mục 48, main `ac9ae5d`. [Nhật ký](AUDIT_BACKLOG.md#lt-011) xác nhận LT-011, LT-002 và LT-017 còn mở. Kiểm tra nhánh `codex/thu-49` và PR trước khi tiếp tục [Mục 49](docs/47-52/phieu.md#49).

**15/12/2026 · Mục 48 · 0.4.0** · [Ảnh và kết quả chơi](PROGRESS.md#tien-do-48) trên `codex/art-48` sau [#77](https://github.com/linhhuynh3112-cyber/lang-trang/pull/77), main `4164389`. Kiểm tra PR của nhánh trước khi làm tiếp. Phiên sau, nếu 48 đã hợp nhất, thử lại Mầm, Vừng và [LT-018](AUDIT_BACKLOG.md#lt-018) trên main, ưu tiên làng xây qua giao diện. Đối chiếu thời gian vẽ trên [thiết bị](QUALITY_STANDARDS.md#thiet-bi) khi có máy. Đọc [phiếu 49](docs/47-52/phieu.md#49) trước khi triển khai vòng chơi mới. Giữ nguyên hồ sơ lớp 4 và kiểm tra lại phép cân khi đổi vị trí giỏ.

**15/12/2026 · 01 giờ 23** · [#76](https://github.com/linhhuynh3112-cyber/lang-trang/pull/76) đã hợp nhất. Main `9af3a8a`, 0.3.0, xác minh [LT-008](AUDIT_BACKLOG.md#lt-008) đạt cả hai khổ. [LT-018](AUDIT_BACKLOG.md#lt-018) cần đối chiếu thêm ở làng đông. Kiểm tra nhánh `codex/art-48` và PR trước khi tiếp tục [Mục 48](docs/47-52/phieu.md#48).

**15/12/2026 · Mục 47 · 0.3.0** · Xem [ảnh và kết quả](PROGRESS.md#tien-do-47-52) trên `codex/ui-47` sau [#75](https://github.com/linhhuynh3112-cyber/lang-trang/pull/75). Kiểm tra trạng thái PR trước khi làm tiếp. Sau hợp nhất, chạy lại `tools/hud-smoke.mjs` trên main ở cả hai khổ để xác minh [LT-008](AUDIT_BACKLOG.md#lt-008). Phiên kế tiếp mới chuyển sang [48](docs/47-52/phieu.md#48) nếu 47 đã hợp nhất. Lưu ý giới hạn iOS của LT-016 và giữ LT-017 cho 52.

**15/12/2026 · 00 giờ 28** · [Audit Mục 47](AUDIT_BACKLOG.md#kiem-tra-47) trên main `35fa2a6` và bản thử `codex/ui-47`. LT-008 còn trên 0.2.1, chờ xác minh sau khi 0.3.0 vào main. Đổi giỏ 10, 6, 4 kg, tự sửa và giao lại không nhân thưởng. Kiểm tra PR Mục 47 trước khi tiếp tục. Chưa chuyển sang 48.

**14/12/2026 · 21 giờ 04** Đã duyệt lộ trình 0.3.0–0.8.0 sau Mục 46. [Audit trên main 787c070](AUDIT_BACKLOG.md#21-giờ-04--14122026--giờ-việt-nam) tái hiện LT-008 và LT-017 ở 390 × 844. Node 22 đạt 307/307, danh sách ngoại tuyến khớp. Chưa thử máy thật. Kiểm tra nhánh `codex/ui-47` và PR trước khi tiếp tục Mục 47 về giao diện sân làng và LT-008. Giữ LT-017 cho phần học tập. Bản game hiện tại vẫn là 0.2.1.

**14/12/2026 · 20 giờ 34** · Main `b7301cd` · 0.2.1. [Audit Tiếng Anh](AUDIT_BACKLOG.md#20-giờ-34--14122026--giờ-việt-nam) phát hiện [LT-017](AUDIT_BACKLOG.md#lt-017): thoát rồi quay lại giữ gợi ý nhưng mất đáp án sai, phản hồi và chế độ trắc nghiệm. Điểm ngoại giao, lịch ôn và tải lại ngoại tuyến vẫn đúng. Bản mới nhất ở PR tài liệu audit nếu PR còn mở. Đã hết 39–46, không tự sửa LT-017 hoặc mở giai đoạn mới khi chưa được duyệt. Lượt sau ưu tiên tái hiện LT-017 ở 390 × 844 hoặc luân phiên sang hành trình khác.

**14/12/2026 · 19 giờ 28** · [#71](https://github.com/linhhuynh3112-cyber/lang-trang/pull/71) đã hợp nhất, main `6391fdf` · 0.2.1. [Nhật ký](AUDIT_BACKLOG.md#19-giờ-28--14122026--giờ-việt-nam) · [LT-016](AUDIT_BACKLOG.md#lt-016) đạt trên Chromium mô phỏng. Còn [đối chứng hai cách mở trên iOS thật](PROGRESS.md#cap-nhat-021). Không xóa dữ liệu trang. Có thể luân phiên sang nghe Tiếng Anh ở 768 × 1024. Đã hết 39–46, chờ duyệt kế hoạch mới.

**14/12/2026 · 0.2.1** · [LT-016](AUDIT_BACKLOG.md#lt-016) trên `codex/update-021` từ main `9a76617` sau [#70](https://github.com/linhhuynh3112-cyber/lang-trang/pull/70). Kiểm tra đầu PR, đối chiếu [bằng chứng và thử lại](PROGRESS.md#cap-nhat-021). Chờ xác minh trên main và iOS thật. Giữ bài dở khi thử, không xóa dữ liệu trang. Từ 0.2.0 có thể cần đóng mọi cửa sổ một lần, từ 0.2.1 mới có tự chuyển bản ở sân. Chưa duyệt lộ trình mới.

**14/12/2026 · 19 giờ 13** · Đã hợp nhất [#69](https://github.com/linhhuynh3112-cyber/lang-trang/pull/69), main `6099cf2`, 305/305 đạt. [LT-016](AUDIT_BACKLOG.md#lt-016) tái hiện trên hai khổ mô phỏng. Đã duyệt cập nhật an toàn 0.2.1, kiểm tra nhánh `codex/update-021` và PR trước khi làm tiếp. Cần đối chứng trên iOS thật.

**14/12/2026 · Lịch sử phiên bản** · Yêu cầu riêng sau Mục 46 trên `codex/lich-su-phien-ban`, từ main `153d529` sau [#68](https://github.com/linhhuynh3112-cyber/lang-trang/pull/68). Kiểm tra PR trước khi tiếp tục. Mở Cài đặt → Lịch sử phiên bản, kể cả khi không có mạng. [Ảnh và kiểm tra](PROGRESS.md#lich-su-phien-ban). Chờ duyệt lộ trình mới.

**Khi phát hành bản game tiếp theo**, cập nhật `version` ở [package.json](package.json), thêm một mục đầu [releases.js](dist/releases.js) cùng số phiên bản, ngày Việt Nam dạng YYYY-MM-DD, tên ngắn và những thay đổi người chơi thấy. Giữ các mục cũ. PR chỉ sửa tài liệu không tăng phiên bản. Chạy lại bộ lệnh ngoại tuyến bên dưới và `node tools/offline-smoke.mjs` với Chromium để thử cả lúc bản mới còn chờ và sau khi mở lại.

**14/12/2026 · 18 giờ 45** · Main `24f33e3` sau #67. [Đọc hiểu Tiếng Việt](AUDIT_BACKLOG.md#18-giờ-45--14122026--giờ-việt-nam) qua hai khổ mô phỏng ngoại tuyến. Lặp B không được thưởng, tự sửa D thành công. 303/303 đạt. Chưa thử trên máy thật. Kiểm tra PR lịch sử phiên bản trong Cài đặt trước khi làm tiếp. Lượt audit sau thử nghe Tiếng Anh và điểm ngoại giao.

**14/12/2026 · 18 giờ 26** · Main `90c7050` sau #66. [LT-015](AUDIT_BACKLOG.md#lt-015) đổi khung đèn thành chậu cây khi xem mẫu Toán cơ bản. [LT-002](AUDIT_BACKLOG.md#lt-002) mất tiêu điểm khi mở lời giải. Lượt tới đổi sang đọc hiểu Tiếng Việt, thử chọn nhầm, mở gợi ý, kiểm tra tiêu điểm, năng lượng và báo cáo sau khi tải lại ngoại tuyến. Chờ duyệt kế hoạch sau 46.

**14/12/2026 · 17 giờ 28** · Main `67fff3f` sau #65. [LT-002](AUDIT_BACKLOG.md#lt-002) mất tiêu điểm ở van và bát. [LT-013](AUDIT_BACKLOG.md#lt-013) trùng tên nút trong cây trợ năng. [LT-014](AUDIT_BACKLOG.md#lt-014) đề xuất sửa riêng từng luống. Lượt tới đổi sang Luyện tập Toán trong thư viện, đối chiếu gợi ý, tự sửa, vàng và lịch học sau khi tải lại. Chờ duyệt trước khi sửa game.

**14/12/2026 · 16 giờ 35** · Main `c7fa895` sau #64. [LT-002](AUDIT_BACKLOG.md#lt-002) mất tiêu điểm ở kệ, xếp xe vẫn đạt. [LT-011](AUDIT_BACKLOG.md#lt-011) còn tái hiện. [LT-012](AUDIT_BACKLOG.md#lt-012) đề xuất cho trẻ nhìn và đo khe dưới chân kệ. Lượt tới thử “Dẫn nước vào luống”, đối chiếu hai nút mở van bằng bàn phím và tên truy cập, thử thừa, thiếu, tự sửa và tải lại. Chờ duyệt trước khi sửa game.

**14/12/2026 · 16 giờ 27** · Main `f4ea9d9` sau #63. [LT-011](AUDIT_BACKLOG.md#lt-011) hỏi lại mốc đã đúng khi lời chỉ đường chưa đủ, cần duyệt sửa. [LT-005](AUDIT_BACKLOG.md#lt-005) vẫn chờ thử trình đọc màn hình. Lượt tới thử “Chêm chân kệ của Mực”, so thước với hình và lời nhắc khi miếng chêm quá dày, quá mỏng và vừa đủ. Chỉ tiếp tục audit trong khi chờ duyệt kế hoạch mới.

**14/12/2026 · 15 giờ 30** · Main `52da3fa` sau #62. [LT-008](AUDIT_BACKLOG.md#lt-008) và [LT-009](AUDIT_BACKLOG.md#lt-009) còn tái hiện. [LT-010](AUDIT_BACKLOG.md#lt-010) đề xuất giúp trẻ đếm cốc khi xin gợi ý, chờ duyệt. Lượt tới đổi sang “Gửi lời chỉ đường” ở sân chung, thử sai, xin giúp, tự sửa và tải lại. Chỉ audit cho đến khi có kế hoạch mới được duyệt.

**14/12/2026 · Kết thúc 39–46** · Đã hợp nhất [#61](https://github.com/linhhuynh3112-cyber/lang-trang/pull/61) trên [main 95038c9](https://github.com/linhhuynh3112-cyber/lang-trang/commit/95038c9528df2d8bfc3fd6a1c9180df2067f7ac3). [LT-004 đã xác minh](AUDIT_BACKLOG.md#lt-004). 303/303 đạt. Từ sân làng và Mầm đến giao rau, đặt tên món, đổi bộ giỏ và xem báo cáo đã chơi được trên trình duyệt mô phỏng. [Phiếu hai buổi](docs/39-46/bo-gio/quan-sat.md) vẫn trống. Chưa thử thiết bị thật. Tiếp tục audit theo [danh sách](AUDIT_BACKLOG.md), thử LT-008 và LT-009. Không tự mở giai đoạn mới khi chưa được duyệt.

**14/12/2026 · Mục 46** · Nhánh `codex/46-bo-gio` sau [#60](https://github.com/linhhuynh3112-cyber/lang-trang/pull/60). [LT-004](AUDIT_BACKLOG.md#lt-004) chờ xác minh trên main. Chạy `node tools/basket-smoke.mjs`, kiểm tra dự đoán, tự sửa và báo cáo sau khôi phục. [Phiếu quan sát trống](docs/39-46/bo-gio/quan-sat.md). Đây là mục cuối, tiếp tục audit và chờ duyệt kế hoạch mới.

**14/12/2026 · 14 giờ 30** · [LT-004](AUDIT_BACKLOG.md#lt-004) tái hiện trên main `06373d4`. Mục cuối đang thử trên `codex/46-bo-gio`. Kiểm tra PR trước khi tiếp tục. Giữ bộ giỏ cũ và phân biệt chưa có dữ liệu với không dùng gợi ý.

**14/12/2026 · Sau [#58](https://github.com/linhhuynh3112-cyber/lang-trang/pull/58) trên [main 1216603](https://github.com/linhhuynh3112-cyber/lang-trang/commit/1216603fa0d3c0beb8a5397d5c5df53cfbf3a4c5)** · Mục 45 đã hợp nhất. 295/295 đạt, bốn hồ sơ giao rau ngoại tuyến đúng số kiện. [LT-001 đã giải quyết](AUDIT_BACKLOG.md#lt-001). [LT-005](AUDIT_BACKLOG.md#lt-005) chờ trình đọc màn hình. Phiên kế tiếp đối chiếu PR và [nhật ký](AUDIT_BACKLOG.md), làm [46](docs/39-46/46.md) với [LT-004](AUDIT_BACKLOG.md#lt-004) nếu chưa có phiên khác. Giữ vị trí giỏ đang xếp ở bản lưu cũ. LT-008 và LT-009 cần duyệt phạm vi.

**14/12/2026 · Mục 45** · Nhánh `codex/45-bua-com` trên `12c1982` sau [#57](https://github.com/linhhuynh3112-cyber/lang-trang/pull/57). [Giao rau đến lời hẹn](docs/39-46/bua-com/giao.jpg). [LT-001 và LT-005](AUDIT_BACKLOG.md#lt-001) chờ kiểm tra lại trên main. Chạy `node tools/meal-smoke.mjs`, đối chiếu số kiện, tên món và lời hẹn khi xếp dở. Kiểm tra PR trước khi tiếp tục. [LT-004](AUDIT_BACKLOG.md#lt-004) dành cho 46.

**14/12/2026 · 12 giờ 22** · [LT-001 và LT-005](AUDIT_BACKLOG.md#lt-001) còn tái hiện trên cả hai khổ ở `a5c7c1d`. Kiểm tra nhánh `codex/45-bua-com` trước khi làm tiếp. Thử giữ lời hẹn khi đã xếp một giỏ, kiểm tra cả sổ giao lẫn kho.

**14/12/2026 · Sau [#55](https://github.com/linhhuynh3112-cyber/lang-trang/pull/55)** · Đã kiểm tra Mục 44 trên [main 5ab370c](https://github.com/linhhuynh3112-cyber/lang-trang/commit/5ab370c8856683c8ed3c06934058958826fdc059). [LT-002 đã giải quyết](AUDIT_BACKLOG.md#lt-002). LT-003 đạt trên mô phỏng, còn thử máy thật. Phiên sau đối chiếu PR và [tiến độ](PROGRESS.md#tien-do-39-46) rồi làm [45 · Từ chiếc xe đến bữa cơm](docs/39-46/45.md). Ưu tiên LT-001, thử lời hẹn của cả Mầm và Vừng sau tải lại và so nhãn LT-005 khi đã đến sân. Kiểm tra hồi quy với `node tools/cart-load-smoke.mjs`. Chưa phát triển 45 trong phiên này.

**14/12/2026 · [Mục 44](docs/39-46/44.md)** · Kiểm tra PR của `codex/44-xep-gio` từ `0130124`, [ảnh và số đo](PROGRESS.md#tien-do-39-46). Trên nhánh đã sửa LT-002, LT-003 và mô tả bến của LT-005. Chờ xác minh trên main bằng `node tools/cart-load-smoke.mjs` và bàn phím từ bản lưu cũ. LT-005 còn lời mô tả ở sân nhận hàng. Chỉ bắt đầu [45](docs/39-46/45.md) ở phiên sau khi 44 đã hợp nhất. Khi đó thử [LT-001](AUDIT_BACKLOG.md#lt-001) sau hẹn bàn và đan giỏ. Giữ LT-004 cho 46, LT-008 và LT-009 chờ duyệt.

**14/12/2026 · 11 giờ 23** · [Audit tuyến túi hàng](AUDIT_BACKLOG.md#lt-009) trên `354ae1a`. Kiểm tra nhánh `codex/44-xep-gio` trước khi bắt đầu. LT-009 ở bước sau giao rau cần duyệt riêng.

**14/12/2026 · Sau [#52](https://github.com/linhhuynh3112-cyber/lang-trang/pull/52)** · Mục 43 đã vào main tại `b544728`. [LT-007](AUDIT_BACKLOG.md#lt-007) đã xác minh ở hai khổ. Đọc nhật ký cuối tệp và kiểm tra PR [Mục 44](docs/39-46/44.md) trước khi bắt đầu. Ưu tiên [LT-002](AUDIT_BACKLOG.md#lt-002) khi xếp giỏ, kiểm tra LT-003, LT-005 và thử túi hàng của khách. Giữ LT-001 cho 45. [LT-008](AUDIT_BACKLOG.md#lt-008) cần duyệt riêng. Khi thử chạm Mầm, ghi lại cả lời mời sự kiện và phần tử dưới điểm chạm. [Thử 10 phút](QUALITY_STANDARDS.md#thiet-bi) trên iPhone và Android vẫn chờ thiết bị.

[Kho mã](https://github.com/linhhuynh3112-cyber/lang-trang) · [Game trên GitHub Pages](https://linhhuynh3112-cyber.github.io/lang-trang/) · [PR đang mở](https://github.com/linhhuynh3112-cyber/lang-trang/pulls) · [GitHub Actions](https://github.com/linhhuynh3112-cyber/lang-trang/actions)

## Câu lệnh có thể dán vào phiên mới

> Tiếp tục phát triển Làng Trạng tại https://github.com/linhhuynh3112-cyber/lang-trang. Đọc AGENTS.md trên main mới nhất và làm theo toàn bộ tài liệu được dẫn, gồm QUALITY_STANDARDS.md và phiếu chi tiết trong ROADMAP.md. Đối chiếu GitHub. Làm trọn một mục kế tiếp theo chuẩn tối thiểu 0.9.0 Hội đèn trăng. Gộp các cải tiến nhỏ liên quan, kiểm thử và đối chiếu đủ năm tiêu chí với ảnh chụp từ game đang chạy, cập nhật PROGRESS.md, mở một PR riêng cho tôi duyệt. Không tự merge. Nếu đã có PR cho mục đó, kiểm tra và xử lý trên PR hiện tại.

Nếu muốn chỉ định mục, thay “một mục kế tiếp” bằng tên mục trong [lộ trình](ROADMAP.md). Khi có phản hồi, dùng “Tiếp tục Mục N trên PR hiện tại, xử lý các tiêu chí chưa đạt và kiểm thử lại. Không tự merge.”

## Chơi thử và bàn giao sau mỗi lần audit

1. Đọc [danh sách ưu tiên](AUDIT_BACKLOG.md) trên main và tìm [PR audit đang mở](https://github.com/linhhuynh3112-cyber/lang-trang/pulls?q=is%3Apr+is%3Aopen+audit+in%3Atitle). Nếu có, đọc cả bản trên đầu nhánh PR để giữ những phát hiện chưa hợp nhất. Đối chiếu mã với PR tính năng và tiến độ trước khi chọn việc.
2. Dùng hồ sơ thử riêng trên main mới nhất. Chơi qua giao diện, thử sai rồi sửa, thoát và vào lại. Đổi tuyến chơi theo gợi ý cuối nhật ký. Khi đối chiếu một PR, ghi riêng SHA và kết quả của từng bản.
3. Sau mỗi lượt, cập nhật AUDIT_BACKLOG.md ngay cả khi không thấy lỗi mới. Gộp theo mã, bổ sung bằng chứng, xếp lại ưu tiên và ghi bước kiểm tra tiếp. Chỉ đóng sau khi thử lại trên main đã có bản sửa. Giữ lịch sử ngắn và tránh đưa dữ liệu người chơi vào kho.
4. Cập nhật cùng PR tài liệu audit nếu còn mở. Nếu chưa có, tạo nhánh riêng từ main và mở PR “Tài liệu · Nhật ký audit và ưu tiên nâng cấp Làng Trạng”. Kiểm tra lại đầu nhánh trước khi ghi để tránh đè cập nhật song song. Liên kết bản ghi trong PROGRESS.md và báo đường dẫn PR. Không tự merge.
5. Dùng ưu tiên để chọn ca thử và đề xuất sửa trong phạm vi phiếu đang làm. Giữ thứ tự lộ trình và PR tính năng riêng. Báo ngay nếu gặp nguy cơ mất dữ liệu hoặc kẹt luồng chính.

## Chọn đúng việc

1. Đọc [quy tắc](AGENTS.md), [tiến độ](PROGRESS.md), [lộ trình](ROADMAP.md) và [thiết kế](GAME_DESIGN.md). Với giai đoạn 39–46, đọc [chuẩn chung](QUALITY_STANDARDS.md) và xem [cảnh mẫu](GAME_DESIGN.md#san-lang). Xem thêm [CLAUDE.md](CLAUDE.md) khi phối hợp trên cùng kho.
2. Kiểm tra `git status --short`, `git fetch origin main` và `git log --first-parent -10 --oneline origin/main`. Đối chiếu tiêu đề, mô tả và kết quả hợp nhất trên GitHub. Với bản sao nông, xem danh sách PR đã hợp nhất để bù lịch sử thiếu.
3. Nếu PR trước còn mở, kiểm tra phản hồi và CI. Báo phần còn chờ duyệt, tránh mở PR trùng hoặc phát triển chồng lên thay đổi chưa hợp nhất. Nếu PR đóng mà chưa hợp nhất, xác minh phần nào thực sự đã có trong main.
4. Khi PR trước đã hợp nhất, chọn mục kế tiếp theo số trong lộ trình. Tạo nhánh từ `origin/main`. Ví dụ cho Mục 39 dùng `git switch -c codex/39-san-lang origin/main` trong thư mục làm việc sạch. Giữ nguyên mọi thay đổi đang có của người khác.
5. Với mỗi bản nâng cấp sau 0.9.0, mở [chuẩn tối thiểu](QUALITY_STANDARDS.md#chuan-hoi-den) và [phiếu tham chiếu](docs/63/README.md). Gom các đề xuất liên quan thành một mục đủ lớn trong phạm vi đã duyệt. Các phiếu 39–52 là tài liệu lịch sử.
6. Đọc mã và kiểm thử hiện có. Ghi rõ phần bản thử đã làm được, khoảng trống cần xử lý và tình huống người chơi dùng để nghiệm thu.

<a id="kiem-thu"></a>
## Kiểm thử

Chạy từ thư mục gốc với Node.js 22 và Python 3. Game chạy trực tiếp từ [dist](dist/). Không cần bước biên dịch cho bản web hiện tại.

```sh
node --version
npm test
python3 -m http.server 8000 --directory dist
```

Mở [bản chạy cục bộ](http://localhost:8000/) khi máy chủ đang chạy. Dùng hồ sơ thử riêng cho các phép thử khôi phục hoặc thay làng. Nếu sửa tệp chạy trong dist, chạy `node checks/offline.mjs` để tạo lại danh sách ngoại tuyến, kiểm tra thay đổi rồi chạy các lệnh sau trong cửa sổ lệnh khác.

```sh
node checks/offline.mjs --check
npm test
git diff --check
git diff --cached --check
git status --short
```

| Khi thay đổi | Thử thêm |
|---|---|
| Bản đồ và cư dân | Chuột, bàn phím, cảm ứng ở 390 × 844 và 768 × 1024. Kéo, thu phóng, chọn ô, theo chân, đổi giờ, giảm chuyển động. Xem [kiểm thử đường đi](checks/resident-routes.test.js). |
| Kinh tế, học tập và bản lưu | Làng mới và cũ, thiếu hàng hoặc hết lượt, nhấn lặp, mở hai thẻ, tải lại và khôi phục. So sánh ví, kho và tiến độ trước sau. |
| Giao diện | Chụp màn hình từ bản chạy thực tế. Kiểm tra nút đóng, quay lại, chữ tiếng Việt, vùng chạm và lỗi console. Phân biệt mô phỏng với thiết bị thật. |
| Hiệu năng | Ghi cùng cảnh, mức zoom, thiết bị, trình duyệt và cách đo trước sau. Xem [hướng dẫn đầu tệp benchmark](tools/map-benchmark.mjs). |

## Bàn giao lại sau mỗi mục

- Điền [phiếu duyệt từng tiêu chí](QUALITY_STANDARDS.md#phieu-duyet) vào PR. So ảnh trước và sau, trả lời câu hỏi cuối phiếu thực hiện. Nếu chưa đạt, sửa trong cùng nhánh và thử lại.
- Ở [bảng tiến độ](PROGRESS.md#tien-do-47-52), ghi nhánh, trạng thái, bằng chứng và phần còn thiếu so với [chuẩn Hội đèn trăng](QUALITY_STANDARDS.md#chuan-hoi-den). Ghi mã PR khi đã có. Chỉ ghi “Đã hợp nhất” sau khi xác nhận trên GitHub.

- Cập nhật [tiến độ](PROGRESS.md) trong cùng nhánh. Kiểm tra danh sách tệp, loại trừ dữ liệu cá nhân, bản lưu thử và tệp tạm.
- Mở một PR vào main. Ghi số mục, thay đổi người chơi thấy, cách thử, ảnh nếu sửa giao diện, kết quả tự động và môi trường chưa thử. Kiểm tra CI rồi gửi người phụ trách liên kết PR. Không tự hợp nhất.
- [Quy trình xuất bản](.github/workflows/test.yml) chạy kiểm thử trên PR. Khi thay đổi vào main, kiểm tra tiếp bước đóng gói dist và triển khai Pages. Nếu trang còn cũ, đối chiếu commit đã triển khai, trạng thái Actions và bộ nhớ đệm ngoại tuyến trước khi kết luận. Sao lưu làng trước mọi thao tác xóa dữ liệu trang.
- Dừng sau một PR. Khi nhận “Làm tiếp”, quay lại bước kiểm tra GitHub.
