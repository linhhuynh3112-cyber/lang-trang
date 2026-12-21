# Làng Trạng · Nhật ký chơi thử và ưu tiên nâng cấp

[Quy trình bàn giao](HANDOFF.md) · [Tiến độ](PROGRESS.md) · [Lộ trình](ROADMAP.md#ke-hoach-47-52)

## Việc còn mở

Ngày 21/12/2026, chưa phát hiện P0 trong tuyến đã chơi. Ưu tiên ở đây dùng để chọn ca kiểm tra trong từng phiếu. Đã kết thúc 39–46. Có thể tiếp tục chơi thử và xác minh. Đã hợp nhất LT-016 trong 0.2.1, còn thử trên iOS thật. Đã duyệt 0.3.0–0.8.0. Đã xác minh LT-008. Đã xác minh LT-011 và [LT-019](#lt-019) trên main. Đã xác minh [LT-020](#lt-020) sau #84. [Mục 52](https://github.com/linhhuynh3112-cyber/lang-trang/pull/85) đã hợp nhất. Theo yêu cầu chủ động cải tiến ngày 15/12, đã xác minh [LT-018](#lt-018) trên main 0.8.1 sau [#87](https://github.com/linhhuynh3112-cyber/lang-trang/pull/87). Đã xác minh [Mục 54](#san-082) sau [#89](https://github.com/linhhuynh3112-cyber/lang-trang/pull/89). Đã [tích hợp Sổ khám phá](#so-kham-pha) sau 54. Đã [xác minh 55](#can-cu-084) trên main 0.8.4. Đã [xác minh 56](#tui-085) trên main 0.8.5 sau [#95](https://github.com/linhhuynh3112-cyber/lang-trang/pull/95). Đã [chơi lại 57](#thuoc-086) trên main 0.8.6 và [58](#xuong-087) trên main 0.8.7. Đã [chơi lại 59](#bien-088) trên main 0.8.8. Đã [xác minh Mục 60](#sa-ban-089) trên main 0.8.9. Đã [xác minh Mục 61](#kiem-bien-0810) trên main 0.8.10. Đã [xác minh Mục 62](#hoi-0811) trên main 0.8.11. Đã [chơi Hội đèn và xác minh Mục 64](#canh-en-0100) trên main. Xem [tổng kết 53–55 và hướng tiếp theo](PROGRESS.md#sau-55). Tiếp tục audit. Các bản ghi cũ nêu trạng thái ở thời điểm thử.

| Mức | Mã | Điều người chơi gặp | Trạng thái | Phiếu liên quan |
|---|---|---|---|---|
| P1 | [LT-016](#lt-016) | Bản cũ cần đóng hết cửa sổ khi chuyển phiên bản | Đã xác minh trên main mô phỏng, chờ iOS thật | 0.2.1 · [#71](https://github.com/linhhuynh3112-cyber/lang-trang/pull/71) |
| P2 | [LT-012](#lt-012) | Đọc hai mốc để dự đoán miếng chêm, nhịp cầu, diện tích và đường rước | Đề xuất sư phạm, đạt mô phỏng, chờ trẻ giải thích | [57](docs/57/README.md) → [58 · Xưởng mộc](docs/58/README.md) → [92](https://github.com/linhhuynh3112-cyber/lang-trang/pull/182) → [93](https://github.com/linhhuynh3112-cyber/lang-trang/pull/184) → [94](#ruoc-94) |
| P2 | [LT-003](#lt-003) | Kéo nhanh trên màn hình cảm ứng | Đạt mô phỏng, chờ máy thật | [44](docs/39-46/44.md) |
| P3 | [LT-005](#lt-005) | Mô tả hình vẫn báo đang đi khi đã đến sân | Đạt nhãn trên main, chờ nghe bằng trình đọc màn hình | [44](docs/39-46/44.md) → [45](docs/39-46/45.md) |

P0 là sai kiến thức nghiêm trọng, mất dữ liệu, sai thưởng nghiêm trọng hoặc kẹt luồng chính. P1 gây trở ngại lớn cho mục tiêu hoặc phương thức điều khiển. P2 làm giảm trải nghiệm nhưng còn cách thay thế. P3 là điểm cần làm rõ với tác động hiện biết nhỏ. Giữ nguyên mã qua các phiên, xếp theo mức rồi theo ảnh hưởng. Khi sửa, ghi PR và chuyển sang chờ kiểm tra. Chỉ đưa vào lịch sử đã xử lý khi có SHA trên main và kết quả thử lại.

## Bằng chứng và cách nghiệm thu

LT-001 đến LT-005 phát hiện ngày 14/12/2026 trên `ce63acf` theo [nhật ký đầu](#lan-dau). LT-003 đến LT-005 đã thử lại ngày 14/12/2026 trên `354ae1a`, xem nhật ký 11 giờ 23. LT-001 và LT-002 tái hiện trên `d714d11`, bản thử #49, main `eb8c405`, nhánh #52 `536a06e` trên `b544728` và trên `354ae1a` ngày 14/12/2026. Đã xác minh [LT-006](#lt-006) và [LT-007](#lt-007) trên main. LT-004, LT-010, LT-012 và LT-014 là đề xuất sư phạm. Các mục khác là lỗi hoặc nghi vấn cần kiểm tra. Mỗi mục phụ thuộc vào phiếu liên kết trong bảng và các mục trước phiếu đó. Ảnh chụp từ main, đọc từ trái sang phải.

### LT-059

**21/12 · 09:21 · [Lượt hai thuyền](#doi-90)** · Đã xác minh trên main 3dd1d1c. Ba miền báo thay đổi ở thao tác đầu và ghi rõ thẻ khác đã hoàn thành. Xoay, tải lại, số dấu và ví đúng.

**Lỗi P2 · 21/12/2026 · Phát hiện 06:58, thử lại 07:06** · Chromium 131 Linux ngoại tuyến, 390 × 844, bàn phím và chạm mô phỏng. Ít gặp vì cần hai thẻ, nhưng trẻ có thể tưởng phép cộng sai vừa được công nhận.

Trên 6ab4c06 và main c92cc05 (0.35.0), mở kết quả 150 giây ở Ruộng bậc thang trên hai thẻ. Thẻ hai tua về đầu. Thẻ một chọn Gió mới và 70, 65, 40. Thẻ hai nhấn End vẫn thấy đèn sáng ở 150, phải chọn đàn mới thấy đề mới. Khi thẻ một giải xong, thẻ hai bấm Bay thử với 70 + 65 và thấy chiến thắng ở 165 mà không biết ai đã giải. Chưa thấy ghi đè hoặc thưởng lặp.

**Chờ main** · Bảo trì sau Mục 89, [#175](https://github.com/linhhuynh3112-cyber/lang-trang/pull/175) tại 142ddd8. [Ảnh trước và sau](https://github.com/linhhuynh3112-cyber/lang-trang/blob/142ddd88e20b6bdc16784fb63a52ff823510ba27/docs/89/hai-the.jpg). Kiểm tra lại bản lưu cùng miền khi tua và báo nguồn kết quả. Lần tua đầu thấy ngay đề mới (2 thao tác còn 1). Đã thử thêm Đầm sen 768 × 1024 bằng chạm, đổi Phố đèn không ảnh hưởng Đầm sen. Sau khi chủ dự án hợp nhất, thử lại cả hai miền, kiểm tra xoay ngang, phép tính, dấu và ví sau tải lại. Chỉ đóng khi đúng trên main.

**21/12 · 08:06** · [Chưa kiểm chứng lại hai thẻ](#cap-89), giữ trạng thái chờ main.

### LT-060

**21/12 · 09:24 · Đã xác minh trên [main 59e9b62](#doi-90)** · Phố đèn và Vịnh ngọc đều phải đổi lựa chọn sau Gió mới. Đã giải quyết việc dùng lại cặp vị trí, chưa đo khả năng giải thích của học sinh.

**21/12 · 09:21 · [Lượt hai thuyền](#doi-90)** · Đã xác nhận qua giao diện trên 3dd1d1c. [#178](https://github.com/linhhuynh3112-cyber/lang-trang/pull/178) tại ed6227e đổi hàng hiển thị, 0/12 cặp lặp. Chờ kiểm tra lại trên main.

**P2 · Rủi ro học tập · Phát hiện và kiểm tra dữ liệu lúc 08:06 ngày 21/12/2026** · [Mục 89](docs/89/README.md), 0.35.0. Phép tính đúng nhưng trẻ có thể giữ nguyên vị trí hai chặng tới trống qua cả hai đề ở hai trong bốn miền. Chưa quan sát cách trẻ giải.

**Cách kiểm tra** · So [dữ liệu đề](https://github.com/linhhuynh3112-cyber/lang-trang/blob/062b418c7bd97fc8ffd0599fc4c4b59775c8e52d/dist/lac-grade4.js) với [vị trí nút](https://github.com/linhhuynh3112-cyber/lang-trang/blob/062b418c7bd97fc8ffd0599fc4c4b59775c8e52d/dist/lac.js) trên main 062b418 và [#175](https://github.com/linhhuynh3112-cyber/lang-trang/pull/175) tại 142ddd8. Giữ cùng hàng ở cột đầu và cột thứ hai khi chọn Gió mới. Tại Phố đèn, chọn trên rồi dưới cho 75 + 50 = 125, sau đổi đề vẫn trên rồi dưới cho 70 + 65 = 135. Tại Vịnh ngọc, trên rồi giữa cho 65 + 45 = 110 và 30 + 55 = 85. Cả ba cặp mỗi miền đều dùng lại được. Chặng cuối khi có gió vẫn phải đổi. [Chi tiết đối chứng](#cap-89).

**Hướng xử lý và nghiệm thu** · Thử lại qua giao diện với Phố đèn và Đầm sen. Mong đợi đề sau đòi tính lại để chọn cả hai đường tới trống. Nếu xác nhận, xem xét hoán đổi nhánh của đề sau, kiểm tra từng cặp cũ phải đổi ít nhất một lựa chọn, vẫn có hai lối ra đúng và gợi ý không cho đáp án. Trước khi sửa cần bảo đảm bản lưu theo chỉ số nhánh vẫn khôi phục đúng đường, dấu và ví. Nếu phải đổi cấu trúc lưu, xin duyệt riêng. Không gộp vào bản bảo trì hai thẻ.

### LT-058

**21/12 · 10:29 · [Đã xác minh lại trên main fa52c2f](#dom-91)** · Sau #180, lời kể Đôi thuyền khớp hình ở 0, 139 và 140 giây tại Vịnh đá, 0 và 120 tại Đầm súng. Một sao mỗi bến đã thử, giữ ví khi mở lại ngoại tuyến. Đóng lần tái hiện này.

**21/12 · 10:21 · [Tái hiện một phần trên Đôi thuyền](#dom-91)** · P2, main ec46ef2, 0.36.0, Chromium 131 Linux ngoại tuyến. Đua xong Vịnh đá (390 × 844, 106%), Home về 0 hoặc End rồi ← tới 139 vẫn báo Tí đã về. Đầm súng (768 × 1024, 165%) cũng báo Lan múa hoa ở 0. Hình và đèn đúng, lời kể dễ làm trẻ hiểu nhầm khi tìm khoảng thời gian. Chưa đủ căn cứ quy cùng nguyên nhân với Cánh Lạc. Giữ kết quả đã xác minh bên dưới.

**Trên nhánh** · [#180](https://github.com/linhhuynh3112-cyber/lang-trang/pull/180) [33713e9 và ảnh](https://github.com/linhhuynh3112-cyber/lang-trang/blob/33713e9d3325e177516ff39694b128a2ea467b8a/docs/91/README.md). Dùng thời điểm của thanh tua cho cả lời và hình. Cần xác minh trên main rằng 0 chưa rời bến, 139 còn thắp đèn, 140 mới báo kết quả, tua và chơi tiếp giữ thưởng và ví. Phụ thuộc Mục 91.

**21/12 · 07:06 · [Đã xác minh trên main c92cc05](#the-89)** · Trống và đèn đúng mốc khi tua và bay lại.

**Lỗi P2 · Phát hiện 21/12/2026 lúc 03:01 · Thử lại 04:06** · [#170](https://github.com/linhhuynh3112-cyber/lang-trang/pull/170) 0.35.0, Chromium 131 Linux ngoại tuyến, 768 × 1024 và 390 × 844. Ở Phố đèn hoặc Đầm sen, đưa hai đàn về, chọn thanh tua rồi nhấn Home. Trên d16b91c, giây 0 đã sáng đèn thưởng và báo về đích, khác với Bay lại. Trẻ có thể hiểu sai thời điểm thắp đèn dù vẫn chơi được.

**Chờ main** · [Ảnh và phiếu 84898b3](https://github.com/linhhuynh3112-cyber/lang-trang/blob/84898b3216d12d310cfbf15e608ec13d662808b7/docs/89/README.md). Dùng thời điểm đang xem để đánh dấu trống, trăng, bật đèn và đổi lời báo. Sau khi chủ dự án hợp nhất, so với Bay lại. Kiểm tra trước và đúng mỗi mốc, tua lùi phải tắt đèn, giữ phép tính, kỉ vật và ví. Xem [chi tiết](#tua-89).

**21/12 · 05:06** · [Tua bằng chạm](#sen-89) trên 84898b3. Đèn tắt khi lùi từ 120 về 119 giây.

**21/12 · 06:07** · [Vịnh ngọc](#vinh-89) · Đèn ở Vịnh ngọc tắt khi tua về 179, sáng ở 180.

### LT-057

**21/12 · 07:06 · [Đã xác minh trên main c92cc05](#the-89)** · Hai miền gợi đúng chặng còn thiếu, không cho đáp án.

**Lỗi P2 · Phát hiện và thử lại 21/12/2026 · 02:07 giờ Việt Nam** · [#170](https://github.com/linhhuynh3112-cyber/lang-trang/pull/170), 0.35.0, Chromium 131 Linux ngoại tuyến, chạm mô phỏng, 390 × 844 và 768 × 1024. Ở Vịnh ngọc hoặc Ruộng bậc thang, đưa đàn đầu qua gió rồi chọn “Xem cách tính” khi thấy “Bay cùng nhau”. Trên ea30944, trò chơi hỏi còn bao nhiêu giây từ trống đến trăng dù chặng 3 đã khóa. Gợi ý lệch mục tiêu ở cả hai miền, vẫn có thể tự chơi tiếp.

**Chờ xác minh trên main** · [Ảnh và phiếu trước/sau](https://github.com/linhhuynh3112-cyber/lang-trang/blob/d16b91c1b9ed29de944cd0dfb1def82c2497b253/docs/89/README.md). Trên d16b91c gợi nhánh đầu khác và tổng cần giữ, sau khi đổi nhánh hỏi số hạng còn thiếu. Nghiệm thu cùng LT-056 sau khi chủ dự án hợp nhất. Thử cả hai miền, đổi đề, gợi ý phải đúng bước, giữ lựa chọn và không cho đáp án. Tải lại vẫn một dấu mỗi miền.

**21/12 · 05:06** · [Đầm sen trên 84898b3](#sen-89) hỏi đúng số hạng còn thiếu sau khi chọn 25 giây.

**21/12 · 06:07** · [Vịnh ngọc](#vinh-89) · Chọn 65 ở đàn sau, gợi ý hỏi số hạng ghép với 65, tải lại giữ lựa chọn.

### LT-056

**21/12 · 07:06 · [Đã xác minh trên main c92cc05](#the-89)** · Đã đổi đề ở cả hai miền, so hai đàn và giữ kỉ vật khi tải lại.

**Đề xuất P2 · 21/12/2026 · 01:00 · c82938d** · Chromium 131 Linux ngoại tuyến 768 × 1024. Qua Chợ nổi → Sân hội, chọn Hội sao rồi cho Lan diễn trước. Khi nhập 65, trò chơi cho biết chính xác độ lệch 15 giây. Đổi vai có tác dụng nhưng mỗi thứ tự chỉ có một lịch đúng. Có thể sửa bằng độ lệch mà chưa cần tự so hai phương án. Ưu tiên vì cả bốn hội cùng cơ chế. Chưa quan sát trẻ.

Sau [88](docs/88/README.md), [Mục 89](PROGRESS.md#lac-89). Muốn trẻ tự ghép chặng để chim Lạc kịp trống hội và trăng lên. Đo số đường hợp lệ cho cùng đề, đổi một chặng khi có gió, giữ phần đúng, kiểm tra đổi dữ kiện và phần thưởng khi trở lại. Giữ làng và chương trình. Chờ đối chiếu nhánh và main.

**21/12 · 02:07 · Chờ main** · [So cùng Hội diều](#lac-034) trên 0a7d542 và [#170](https://github.com/linhhuynh3112-cyber/lang-trang/pull/170). Từ không có đường bay đến tự ghép hai đường kịp cả hai mốc. Đã thử lại sau sửa LT-057. Đổi đề buộc tính lại nếu muốn đúng ngay, vẫn có thể thử từng nhánh.

**21/12 · 05:06** · [Hai đề Đầm sen](#sen-89) trên 84898b3. Mỗi đề đã chơi được hai đường, cần đổi vị trí khi đổi đề.

**21/12 · 06:07** · [Vịnh ngọc](#vinh-89) · Trên 6ab4c06 đã xem riêng được hai đàn ở cùng một giây, chờ xác minh trên main.

### LT-054

**Đã xác minh trên main ad9ffa9 sau [#166](https://github.com/linhhuynh3112-cyber/lang-trang/pull/166)** · [21/12/2026, Hội diều và Hội trống](#hoi-033).

**Đề xuất P2 · 20/12/2026, 23:01 · 3aea28c** · Chromium 131 Linux ngoại tuyến 768 × 1024. Chợ nổi → Hải đồ → Tranh làng → Đò → Hội quạt, đọc tin mưa to. Hiện chỉ đổi giờ, chưa thể xử lý hậu quả ở sân. Sau mỗi chuyến đều có tin đổi hẹn. Ưu tiên tận dụng động cơ giúp bạn, tránh đoán bằng cách thử hết vị trí.

Sau [86](docs/86/README.md), [Mục 87](PROGRESS.md#hoi-87). Từ hai sự cố cùng lúc, trẻ chọn thứ tự, tìm nguyên nhân, dùng vật phù hợp, nêu mục đích và thấy kết khác nhau. Đổi cảnh và vị trí, sửa một phần, tải lại, giữ kỉ vật duy nhất. Không đổi kinh tế, dữ liệu làng hay chương trình. Chờ xác minh nhánh rồi main.

### LT-053

**Đã xác minh trên main 3aea28c ngày 20/12 lúc 23:01** sau [#164](https://github.com/linhhuynh3112-cyber/lang-trang/pull/164). Xem [Hội sao](#do-032).

**Đề xuất P2 · 20/12/2026, 20:00 · a14699d** · Chromium 131 ngoại tuyến 768 × 1024. Chợ nổi → Hải đồ → Tranh làng → Bến Đò → treo tranh. Trẻ đổi được ai làm gì, nhưng khung cảnh không phụ thuộc vào lúc nào, ở đâu. Có thể thử hết bốn việc. Ưu tiên bài tiếp nối buộc đọc lời hẹn để đến đúng bến, đúng giờ khi câu và thứ tự cụm từ thay đổi.

Sau [85](docs/85/README.md), Mục 86. Tiếng Việt 4 Kết nối tập hai Bài 13 tr.57–58. Chọn căn cứ theo câu hỏi, lái đò đón đủ bạn rồi xử lý lời nhắn đổi hẹn, giữ phần đúng. Thử đảo thứ tự, thay dữ kiện, sửa riêng, quay lại giữa chuyến và xem kỉ vật không lặp. Giữ nguyên kho, tranh và bản lưu làng. Chờ thử nhánh và main.

### LT-052

**Đã xác minh trên main** · [#162](https://github.com/linhhuynh3112-cyber/lang-trang/pull/162) · a14699d · [Bến Đò, 20/12/2026](#tranh-031).

**Đề xuất P2 · 20/12/2026, 19:04 · f291077** · Chromium 131 ngoại tuyến 390 × 844. Hải đồ → Đèn kéo quân → Phố Hội → thắp đèn. Bóng trâu chạy, nhưng không thể kể ai đang làm gì hoặc đổi diễn biến. Sau bốn hoạt động thiên về Toán, ưu tiên cho trẻ dùng tiếng Việt để đạo diễn một cảnh và tự phát hiện khi câu làm đổi sai người hoặc việc.

Sau [84](docs/84/README.md), Mục 85. Tách chủ ngữ và vị ngữ, giữ đúng phần được giao khi đổi cảnh, xem hành động theo câu, tự tạo đoạn kết. Thử câu khác có độ dài chủ ngữ khác, sửa riêng, giữ bản dở và bộ tranh khi tải lại, không phát sinh thưởng kho. Tiếng Việt 4 Kết nối tập hai, Bài 3 tr.18. Không đổi chương trình hay tệp làng. Chờ kiểm tra nhánh và main.

### LT-051

**Đã xác minh trên main · 20/12/2026, 19:04 · f291077 sau [#160](https://github.com/linhhuynh3112-cyber/lang-trang/pull/160)** · [Phố Hội và Ngõ Trà](#den-030).

**Đề xuất P2 · Phát hiện và kiểm tra 20/12/2026 lúc 17:56 · 71a0106** · Chromium 131, ngoại tuyến 768 × 1024. Hải đồ → Đêm múa lân → Phố Hội. Đủ nhịp thì đèn sáng nhưng trẻ chỉ có thể xem lại, đổi bài hoặc ghé phố khác. Ưu tiên vì cả bốn phố đều thiếu cơ hội tự làm vật kỷ niệm và dùng lại kiến thức biểu thức ở tình huống hình học.

Mục 84 sau [83](docs/83/README.md). Tạo mặt đèn hình chữ nhật từ dây viền, thay kích thước và thấy bóng chuyển động. Đạt khi có nhiều khung hợp lệ, thấy phần thiếu hoặc thừa, giữ một cạnh khi sửa cạnh kia, đổi sang khung mới cùng chu vi và thử lại không nhân thưởng. Đối chiếu Toán 4 Kết nối tập một Bài 4 tr.16. Giữ nguyên kho, tệp làng, chương trình và đèn đã có. Chờ thử nhánh rồi main.

### LT-050

**Đề xuất P2 · Phát hiện và kiểm tra 20/12/2026 lúc 15:04 · main 464e87f** · Chromium 131, 768 × 1024, ngoại tuyến. Chợ nổi → Hải đồ → Máng tre → Xe hàng mùa gặt → Phố Hội hai sen. Sau khi mang bánh dẻo về, mới có thể đổi hàng, đi chuyến khác hoặc rời phố. Mầm nhắc bày cỗ nhưng trẻ chưa được góp tiết mục. Ưu tiên nối bốn phố với đêm hội và đưa việc tính giá trị biểu thức vào một quyết định trẻ thấy và nghe được.

**Kiểm tra 20/12 lúc 17:01 · 2303d22** · [Ngõ Trà](#tra-028) cũng dừng ở quà, cần năm lần chọn từ sân để vào phố. Đề nghị đo cả lối từ Hải đồ và lối sau khi nhận trà. Nhánh thử trước chưa có trên GitHub, chưa dùng làm bằng chứng.

Mục 83 sau [82](docs/82/README.md). Cho vào từ Hải đồ và từ kết quả giao hàng. Xếp động tác, thử nhịp, đổi riêng một động tác, thấy lân diễn đúng thứ tự. Tính lại khi số lần lặp thay đổi. Đạt khi có nhiều cách diễn, phản hồi thiếu hoặc thừa, giữ phần đúng khi tải lại, xem lại không thêm thưởng. Đối chiếu Toán 4 tập một Bài 4 tr.14–16. Giữ kinh tế, tệp làng và chương trình học. Chờ thử nhánh rồi main.

**Đã xác minh trên main · 20/12/2026 lúc 17:56 · 71a0106 sau [#158](https://github.com/linhhuynh3112-cyber/lang-trang/pull/158)** · [Phố Hội và Phố Cốm](#lan-029). Thử sai, sửa một ô, tải lại và đổi bài. Theo dõi việc tự làm đèn riêng ở LT-051.

### LT-049

**Đề xuất P2 · Phát hiện và kiểm tra 20/12/2026 lúc 13:58 · main 1eb187b** · Chromium 131 ngoại tuyến 390 × 844. Chợ nổi → Hải đồ → Máng tre bản Mây, tưới sen rồi lúa. Sau khi nhận dấu chỉ có thể đổi thứ tự, đổi vụ hoặc rời bản. Lúa và sen không đến tay người cần. Ưu tiên vì có thể nối thành quả với một quyết định mới và luyện thêm cách đọc số nhà theo dãy chẵn, lẻ.

Mục 82 sau [81](docs/81/README.md). Cho xem địa chỉ rồi chọn nhà, đổi hướng và tự tính lại số từ vị trí. Đạt khi sai dãy và sai vị trí được giải thích riêng, sửa được một nơi, thấy nhà nhận hàng, chơi lại với số khác, tải lại không lặp dấu. Giữ phần tưới, kho, cấu trúc tệp làng. Chờ kiểm chứng nhánh rồi main.

**Đã xác minh trên main · 20/12/2026 lúc 15:04 · 464e87f sau [#155](https://github.com/linhhuynh3112-cyber/lang-trang/pull/155)** · [Phố Hội hai sen](#pho-028). Sai dãy và sai bước có gợi ý riêng. Giữ biển 101 và hàng chục sau tải, đổi chiều và đổi số không thêm dấu. Còn nhiều lớp để tìm lại chuyến. Theo dõi lối vào ở LT-050.

### LT-048

**Đã xác minh · 20/12/2026 13:58 · main 1eb187b** · Sau [#153](https://github.com/linhhuynh3112-cyber/lang-trang/pull/153), [chơi ngoại tuyến](#mua-gat) cả hai thứ tự và vụ khác, giữ thửa đã tưới và dấu.

**Đề xuất P2 · Phát hiện và kiểm tra 20/12/2026 lúc 12:58 · main a1321a4** · Chromium 131 ngoại tuyến 768 × 1024. Chợ nổi → Hải đồ → Cống nước → Cồn Én rồi Xóm Dừa. Bơm đủ nước, đổi vụ. Trẻ đã điều tiết được ba khoang, nhưng đường nước cố định và cảnh hai xóm rất giống nhau. Ưu tiên vì sau khi biết tính ngược, trẻ có thể tự lập kế hoạch và thấy hệ quả dài hơn một lượt bơm.

Mục 81 sau [80](docs/80/README.md), mở từ Hải đồ. Cho trẻ lắp đường máng trên sườn núi, dùng phép cộng và trừ để chia tre cho lúa và sen. Đạt khi đổi thứ tự vẫn giải được, sửa đoạn sai giữ thửa đã tưới, đổi địa hình hoặc số đo phải tính lại, có biến đổi trên cả hai thửa, tải lại ngoại tuyến và chơi lại không cộng trùng. Giữ kho, bản lưu và luật cống. Chờ thử nhánh rồi xác minh trên main.

### LT-047

**Đã xác minh trên main · 20/12/2026 12:58 · a1321a4** · Sau [#151](https://github.com/linhhuynh3112-cyber/lang-trang/pull/151), [hai xóm](#hai-xom) đều sửa riêng được, giữ tiến độ khi tải lại, không tăng dấu lần hai.

**20/12/2026 · 11:59 · a777dc6** · [Gỗ sửa tháp](#go-thap). Nước rút 5 dm cho phép qua Tháp và khiến Hội cạn. Đổi được tuyến, vẫn chưa thể chuyển nước. Tiếp tục Mục 80 trên codex/cong-nuoc-80, chờ kiểm chứng trên main.

**Đề xuất P2 · 20/12/2026 · bed198e** · Chromium 131, 768 × 1024, ngoại tuyến. Hải đồ → Thóc giống, qua Ruộng và Tháp. Khi nước lên 2 dm, thử về theo lối cũ. Cầu đỏ báo vướng, có thể đổi đường và tính hai số nhưng không thể thử hạ mực nước hay thấy nước chuyển đi đâu. Trống hội cũng chỉ có một tuyến đúng mỗi chiều. Ưu tiên vì trẻ đã biết đọc số đo, có thể vận dụng để chủ động giữ nước cho cả ghe và ruộng.

- Sau 79, [phiếu 80](https://github.com/linhhuynh3112-cyber/lang-trang/blob/codex/cong-nuoc-80/docs/80/README.md). Chuyển nước giữa ba khoang, mỗi lần thấy một bên giảm và bên kia tăng. Chọn việc giúp trước, dự tính biến động, thử sai, sửa riêng một cống, tải lại giữ phần đúng, đổi thứ tự và kiểm tra không lặp dấu. Không sửa luật Hải đồ. Chờ kiểm tra nhánh và main.

### LT-046

**Đã xác minh trên bed198e ngày 20/12/2026** sau [#148](https://github.com/linhhuynh3112-cyber/lang-trang/pull/148). Xem [lượt chơi](#hai-do-main) và [phiếu 79](docs/79/README.md). Giữ ghi nhận gốc.

**Đề xuất P2 · 20/12/2026 · 1d49502** · Chromium 131, 768 × 1024, ngoại tuyến. Báo sai hướng B ở Cồn Cát, thoát, tải lại từ sân. Muốn sửa một số phải nhớ bốn nút Chợ nổi → Hoa tiêu → Đèn biển → Cứu hộ. Không thấy sổ cứu hộ trên đường vào chợ. Bài vẫn giữ, nhưng sau mỗi lần ngắt quãng trẻ phải tìm qua ba hoạt động khác.

- Sau 78, [phiếu 79](https://github.com/linhhuynh3112-cyber/lang-trang/blob/codex/hai-do-79/docs/79/README.md). Cần tìm lại Cứu hộ trong tối đa ba lần chọn, biết số huy hiệu, trở về đúng bài, giữ đường cũ. Dùng chính các bến làm nơi tập chọn luồng theo mực nước, thử sai, sửa một nhánh, đổi con nước, giữ dấu khi tải lại. Chờ kiểm tra trên nhánh và main.

### LT-045

**Đã xác minh 20/12 trên 1d49502** sau [#146](https://github.com/linhhuynh3112-cyber/lang-trang/pull/146). Xem [lượt chơi](#cuu-ho-main) và [phiếu](docs/78/README.md). Giữ ghi nhận gốc.

**Đề xuất P2 · 20/12/2026 · 81ade8a** · Chromium 131 ngoại tuyến 768 × 1024. Tại Đèn biển, Bến Sen, thử chiếu 90° rồi tăng từng nấc tới 120°. Một tia và báo lớn nhỏ đủ để dò. Khi đổi góc ở Rạch Dừa, chưa phải đối chiếu hai nguồn tin. Ưu tiên vì có thể luyện ngay cách chọn mốc và đọc góc trên cùng vùng biển, không thay chương trình.

- Sau 77, [phiếu 78](https://github.com/linhhuynh3112-cyber/lang-trang/blob/codex/song-dang-78/docs/78/README.md). Mỗi hướng có nhiều phao, cần cả hai để chọn. Sửa một tia giữ tia kia, phao trôi phải đọc lại hình. Thử đổi mốc, tải lại, không nhận trùng huy hiệu. Chờ xác minh nhánh và main. Chưa quan sát học sinh.

### LT-044

**Đã xác minh 20/12 trên 81ade8a** sau [#144](https://github.com/linhhuynh3112-cyber/lang-trang/pull/144). Xem [lượt chơi](#den-main) và [phiếu](docs/77/README.md). Giữ ghi nhận gốc.

**Đề xuất P2 · 20/12/2026 · a8ed7ed** · Chromium ngoại tuyến 768 × 1024. Chợ nổi → Hoa tiêu → Bến Sen, chọn phao và so với ê ke. Đã phân biệt góc tù với góc vuông nhưng chưa cần đặt tâm thước, chọn vạch 0° hay đo độ mở. Đây là khoảng trống của m-angles trong [bảng học liệu](docs/47-52/52-bao-phu.md), có thể luyện ngay ở bốn bến đã quen.

- [Phiếu 77](https://github.com/linhhuynh3112-cyber/lang-trang/blob/codex/den-bien-77/docs/77/README.md) · Thước và đèn phải thay đổi theo thao tác. Giữ tâm đúng khi đổi phía, đo từ hai hướng, chuyển số đo sang điều khiển tia sáng khi mốc đảo. Thử bản lưu cũ, tải lại, đi lại không tăng thưởng. Phụ thuộc Hoa tiêu, chờ xác minh trên nhánh rồi main. Chưa quan sát trẻ.

### LT-043

**Đã xác minh trên main a8ed7ed sau [#142](https://github.com/linhhuynh3112-cyber/lang-trang/pull/142)** · [Chơi đảo thứ tự](#tau-main), [phiếu 76](docs/76/README.md). Giữ lịch sử dưới đây.

**Đề xuất P2 · Phát hiện và kiểm tra 17/12/2026** · c2c8b48, Chromium ngoại tuyến mô phỏng 390 × 844. Luyện tập → Bưu ảnh → in tin 2 Bản Đào. Có thể kể lại hoặc đổi tin, chưa có cách tổ chức gửi thư. Trong Toán, m-order hỏi giá trị biểu thức nhưng kết quả chưa điều khiển chuyến đi. Ưu tiên vì nối được việc vừa làm với một quyết định mới mà không đổi kho hay tệp làng.

- [Phiếu 76](https://github.com/linhhuynh3112-cyber/lang-trang/blob/codex/tau-tre-76/docs/76/README.md) · Dùng ba ghi để chọn số thư, gói và cách tính, tự nhập kết quả, thấy tàu đi theo ray. Khi nhánh cũ đóng, cần tìm đường khác đạt cùng số. Đổi cách gói để chuyển từ nhân trước sang cộng trong ngoặc trước. Cần thử sửa một ghi, giữ hai ghi kia, tải lại, chơi lại không tăng thưởng. Phụ thuộc lối Bưu ảnh và m-order, chờ kiểm tra trên nhánh rồi main. Cần quan sát trẻ giải thích thứ tự tính.

### LT-042

**Đã xác minh trên main c2c8b48 sau [#140](https://github.com/linhhuynh3112-cyber/lang-trang/pull/140)** · [Lượt 15 giờ](#tranh-main) và [phiếu](docs/75/README.md). Giữ lịch sử trước hợp nhất.

**Đề xuất P2 · Phát hiện và kiểm tra 17/12/2026** · 7cffdc4, Chromium ngoại tuyến 768 × 1024 mô phỏng. Vào Luyện tập → Chợ Mây, giao đủ 6 yến mận rồi 1 tạ gạo. Dù động cơ khác nhau, cả hai kết thúc ở cùng cảnh núi với cờ và một dòng kết. Khoảng cách với Hội đèn là thiếu cảnh tiếp nối để chính trẻ kể lại hệ quả. Ưu tiên sau LT-041 để vận dụng tiếng Việt ngay tại bốn bản.

- [Phiếu 75](https://github.com/linhhuynh3112-cyber/lang-trang/blob/codex/tranh-75/docs/75/README.md) · Dùng lời kể để dựng cảnh, chỉ căn cứ, nhận tin đổi và sửa riêng một phần câu. Cần thấy thời gian, nơi, người và việc thay đổi, chuyển sang tin khác, tải lại vẫn giữ phần đúng và dấu duy nhất cho từng tranh. Tiếng Việt 4 Kết nối tập hai, B5 tr.26, B7 tr.32, B13 tr.57. Không đổi chương trình, kho hay tệp làng. Chờ thử nhánh và xác minh trên main. Cần quan sát trẻ giải thích.

### LT-041

**Đã xác minh trên main 7cffdc4 sau [#138](https://github.com/linhhuynh3112-cyber/lang-trang/pull/138)** · [Lượt 14 giờ](#cho-may-main) và [phiếu 74](docs/74/README.md). Giữ bản ghi trước hợp nhất dưới đây.

**Đề xuất P2 · 17/12/2026** · Trên 96ccec2, Luyện tập → Sổ khám phá, LT4-083 và LT4-084 cho chọn số. Trẻ có thể đoán khi đổi đơn vị, chưa thể dùng cân để thử và sửa từng kiện. Ưu tiên sau LT-039 vì phép đổi phục vụ trực tiếp quyết định giao hàng, không cần đổi cách chấm hay tệp làng.

- [Phiếu và ảnh](https://github.com/linhhuynh3112-cyber/lang-trang/blob/codex/can-may-74/docs/74/README.md) · Bản Đào, cân 25 kg, trừ sọt 2 kg, đủ 6 yến bằng hai cách. Cần tự nhập 23, chỉ sửa kiện sai, lưu khi thoát, đổi chuyến 7 yến và giữ một cờ. Kiểm tra bốn bản với dữ kiện khác, không cộng ví. Đã thử cục bộ trên nhánh từ 96ccec2, xem [nhật ký](#cho-may-74). Chờ xác minh trên main sau hợp nhất. Chưa biết trẻ có thể tự giải thích cách trừ bì.

### LT-038

**Đã xác minh trên main 96ccec2 · 17/12/2026** · [Sau #131](#cho-may-74). Gõ 158 cho 89 + 69 ở 390 × 844, gõ 108 rồi sửa hàng chục ở 768 × 1024. Cả hai cộng 12 vàng.

**17/12/2026** · [Khay đèn](#khay-73) · Gõ 107 rồi Enter ở 390 × 844. Dây trống trên f6324a2, hiện đủ ba chữ số và báo sai trên 4e48385. Chạm số vẫn dùng được trên main.

**17/12/2026** · [Hai thẻ](#cap-nhat-73) · dd59626 ở 768 × 1024 cũng để trống khi gõ 109. Chạm số được. Nhánh 4e48385 nhận phím, chờ main.

**17/12/2026** · [Tái hiện trên 6e2ef3a](#dinh-73) · 390 × 844, gõ 107 rồi Enter, ô trống. Bản bcebccf nhận đủ. Kiểm lại sau hợp nhất trên cả hai khổ với phông mặc định.

**17/12/2026** · [Ngõ Học](#ngo-hoc-73) · Gõ 53 và Enter ở 768 × 1024 đều có phản hồi trên 4fa75f3 và bcebccf. Chưa đủ kết luận lỗi đã hết trên main.

**Kiểm lại 17/12/2026** · [Nhánh #131](#gom-73) qua nhập phím và Enter hai khổ mặc định. Dùng phông dự phòng cục bộ cho ô số. Nguyên nhân sâu hơn chưa rõ, chờ kiểm lại trên main.

**Lỗi P2 · 17/12/2026 · ghi nhận ở [phiếu 72](docs/72/README.md), kiểm lại da5bc93** · Chromium 131 Linux 390 × 844, system-ui ánh xạ OpenAI Sans. Chạy node tools/offline-smoke.mjs với Chromium mặc định của hồ sơ thử. Luyện tập → Toán, nhập số và Enter. Đáng ra thấy phản hồi nhưng ô vẫn rỗng và chờ quá 15 giây tại dòng 116. Có thể chạm số trên dây. Chưa thấy ảnh hưởng đến chấm điểm hay mất dữ liệu. Phạm vi ảnh hưởng trên thiết bị thật chưa rõ.

- Bảo trì trong Mục 73. Dùng phông dự phòng cho riêng ô nhập số. Cần qua bài ngoại tuyến nguyên bản ở cả hai khổ với cấu hình từng lỗi, thử phím và chạm trên cùng câu. Chưa kết luận nguyên nhân nằm ở tệp phông. Chờ xác minh trên main.

### LT-040

**Đã xác minh trên main 96ccec2 · 17/12/2026** · [Sau #131](#cho-may-74). Ở cả hai khổ, 59/67 báo thiếu dây và thừa lẻ, 69/67 nhắc giữ dây. Tải lại ở 68 rồi trả một lẻ, giao được 67.

**17/12/2026** · [Khay đèn](#khay-73) · Xe 19/24 báo thiếu dây và thừa lẻ khi thử thêm chiếc thứ mười. Tải lại ở 27/24, bấm giao được nhắc giữ dây, trả ba lẻ thì giao được. Vẫn chờ xác minh trên main.

**Lỗi P2 · phát hiện và kiểm lại 17/12/2026** · [#131](https://github.com/linhhuynh3112-cyber/lang-trang/pull/131) bcebccf, Chromium 131 Linux 768 × 1024 ngoại tuyến. Trong Bến Hội, gói 88 + 68, kiểm 156, mở hòm, tháo dây. Xe cần 67. Xếp 6 dây và 9 lẻ, bấm thêm lẻ. Game chặn chiếc thứ mười nhưng bảo xếp thêm dây, khiến trẻ có thể tăng từ 69 lên 79. Ảnh hưởng trực tiếp đến việc so sánh hàng chục, hàng đơn vị. Vẫn trả lại được, chưa thấy mất đèn hay sai thưởng.

- [Ảnh trước, sau và biến thể](https://github.com/linhhuynh3112-cyber/lang-trang/blob/4e483855abdb8b78e65513f66a859e60b841fbfc/docs/73/README.md#kết-quả-bảo-trì-lt-039) · Bảo trì của LT-039, phụ thuộc Mục 73. Đã so từng hàng ở 4e48385. Sau khi chủ dự án hợp nhất, kiểm trên main cả hai khổ. Xe 69 phải nhắc giữ dây, trả hai lẻ được 67. Xe 59 phải nhận ra thiếu dây nhưng thừa lẻ. Thử lẻ trước, tải lại, giữ tổng kho và xe, không thưởng lặp.

### LT-039

**Đã xác minh trên main 96ccec2 · 17/12/2026** · [Sau #131](#cho-may-74). Sửa 108 thành 158 bằng hai chạm, giao 67 rồi đổi chuyến giao 36. Vẫn một dấu.

**17/12/2026** · [Khay đèn](#khay-73) · Hai chuyến Phố Gốm, đảo thứ tự gói kho. Khi khay đủ 19 chiếc, trả thêm bị chặn. Bó một dây rồi trả được. Sau tải lại vẫn một phố sáng.

**17/12/2026** · [Bến Hội](#cap-nhat-73) · Sửa 109 thành 129 trong hai chạm ở 4e48385. Tách lỗi chỉ sai cách xếp xe thành [LT-040](#lt-040).

**17/12/2026** · [Sân Đình](#dinh-73) · bcebccf giữ 35 đèn sau khi ghé Bến Hội. Chuyến mới trả một dây, giữ sáu chiếc lẻ. Chờ xác minh trên main.

**17/12/2026** · [Ngõ Học](#ngo-hoc-73) · bcebccf giữ hàng đơn vị khi sửa và lưu được 35 đèn giữa hai bước lấy lại phần thừa. Chờ xác minh trên main.

**Kiểm lại 17/12/2026** · [Phố Gốm](#gom-73) trên 720c318 luôn có đáp án giữa theo giá trị dù đổi vị trí. Tác động cả 64 bộ. Trên bcebccf đã thay đổi thứ hạng và nhắc đúng một hoặc hai chục. Kiểm lại cả hai bước ở mỗi phố khi lên main. Giữ mã vì cùng mục tiêu ngăn dò đáp án.

**Đề xuất P2 · 17/12/2026 · da5bc93** · Chromium 131 Linux 768 × 1024, chạm mô phỏng ngoại tuyến. Luyện tập → Toán, treo 146 cho 88 + 68. Game chỉ nhắc đọc lại. Gỡ hai đèn rồi treo hai đèn để sửa đúng một hàng. Trẻ có thể dò số mà không hiểu đổi 10 đơn vị thành một chục. Ưu tiên vì gặp ngay đầu hành trình học.

- Mục 73 · Phố đèn của Mây · `codex/den-73`. Ghép dây, đóng hòm, tách lại để giao, sửa mỗi phần sai, thử bộ số khác. Mục tiêu hai chạm thay hàng chục, bảo toàn số đèn khi đổi, lùi sau tải lại, bốn cảnh có kết quả, không nhân thưởng. Phụ thuộc Luyện tập và [Toán 4](docs/47-52/52-bao-phu.md) tập một bài 2 tr.9 và bài 11 tr.37. Chờ thử nhánh và kiểm trên main. Đổi luật thưởng, chương trình hay tệp làng cần duyệt riêng.

### LT-003

**390 × 844.** Từ giữa giỏ 1 kg, kéo ngay tới giữa nút Trái bằng 10 bước cảm ứng cách nhau khoảng 40 ms rồi thả. Cả ba giỏ vẫn dưới đất, `slots=[0,0,0]`. Chọn giỏ rồi chọn bên xe hoạt động được. Hướng dẫn hiện mời kéo thả nhưng không nói cần giữ lâu hay dùng chuột.

- Thử kéo ngay và nhấn giữ trên Safari iOS và Chrome Android. Đối chiếu xử lý kéo trong [app.js](dist/app.js). Nếu cần, hỗ trợ cử chỉ trực tiếp và hướng dẫn phù hợp thiết bị.
- Thả đúng đích phải chuyển một giỏ đúng một lần. Hủy, cuộn hoặc thả ngoài phải giữ nguyên. Kiểm tra lại thao tác hai chạm và kéo chuột.

![Sau kéo nhanh, sau đặt bằng bàn phím, xe lệch 1 và 5 kg, xe cân 3 và 3 kg](docs/audit/2026-12-14/xep-xe.jpg)

- **14/12/2026 · [#55](https://github.com/linhhuynh3112-cyber/lang-trang/pull/55), [main 5ab370c](https://github.com/linhhuynh3112-cyber/lang-trang/commit/5ab370c8856683c8ed3c06934058958826fdc059)** · [Kịch bản](tools/cart-load-smoke.mjs) trên Chromium 158 Linux, 390 × 844 và 768 × 1024. Kéo chuyển đúng một lần sang `[-1,0,0]`. Hủy, thả ngoài và ngón thứ hai chạm nền giữ nguyên bản lưu. Hai chạm và kéo chuột vẫn dùng được. [Xem trước và đổi góc](docs/39-46/xep-gio/thao-tac.jpg). Hạ thứ tự trong P2 vì chưa tái hiện sau sửa. Còn thử kéo nhanh, giữ và cuộn trên máy thật.

### LT-016

**20/12/2026 · a8ed7ed** · Thử cập nhật ngoại tuyến bằng Chromium ở hai khổ dọc, giữ tiến độ. Chưa có iOS thật.

**17/12/2026** · [Hai thẻ](#cap-nhat-73) · Thử cập nhật cục bộ từ dd59626. Đã giữ lượt 2 và ví ở cả hai khổ trên Chromium, chưa xác minh iOS.

16/12/2026 · Thử hai thẻ Chromium 131 từ `abc7be5` lên bản phát triển 0.13.0, giữ lượt dở số 2 với ví 40/20/8 ở 390 × 844, ví 52/20/8 sau hoàn thành ở 768 × 1024. Chờ iOS thật.

16/12/2026 · Chromium 131 hai thẻ, từ `147647f` lên bản thử Chợ nổi. Qua thông báo cập nhật, giữ lượt dở số 2 và ví 40/20/8 trên điện thoại mô phỏng, giữ ví 52/20/8 sau khi hoàn thành trên máy tính bảng mô phỏng. Vẫn cần iOS thật.

**16/12/2026 · [Lượt 65](#hoi-dieu-0110)** · Chuyển 0.10.0 sang bản thử 0.11.0 trên máy chủ cục bộ, hai thẻ, mất mạng. 390 giữ câu dở số 2 và ví 40/20/8. 768 hoàn thành, ví 52/20/8. Còn chờ iOS thật.

**16/12/2026 · [Lượt 64](#canh-en-0100)** · 0.9.0 → 0.10.0 qua máy chủ thử, hai khổ, hai thẻ, mất mạng. Giữ câu dở hoặc câu đã hoàn thành. Chưa xác minh iOS thật.

**16/12/2026 · [Lượt 62](#hoi-0811)** · Máy chủ thử chuyển 0.8.10 → 0.8.11 trên Chromium 131, cả hai khổ giữ được tiến độ khi ngoại tuyến. Chờ iOS thật.

**16/12/2026 · [Lượt 61](#kiem-bien-0810)** · Chromium 131, 390 và 768, máy chủ thử nâng 0.8.9 → 0.8.10 giữ bản lưu và trạng thái câu hỏi, còn một bộ nhớ đệm, không lặp nhắc. Chờ iOS thật.

**16/12/2026 · [Lượt 60](#sa-ban-089)** · Nâng từ 0.8.8 lên 0.8.9 trên máy chủ thử, đạt cả hai khổ Chromium. Kiểm tra hai thẻ, mở lại khi mất mạng và giữ trạng thái. Chưa có kết quả trên iOS thật.

**16/12/2026 · [Lượt 59](#bien-088)** · Máy chủ thử nâng 0.8.7 lên 0.8.8 trên Chromium 131 Linux cả hai khổ. Tải lại ngoại tuyến giữ trạng thái đã lưu, không lặp nhắc cập nhật. Vẫn chờ iOS thật.

**16/12/2026 · 01 giờ 15** · [Lượt 58](#xuong-087). Nâng 0.8.6 → 0.8.7 qua máy chủ thử tại hai khổ. Sau cập nhật chỉ một bộ nhớ đệm, giữ ví và trạng thái câu hỏi, mở lại không nhắc lặp. Đã kiểm tra sau khi bổ sung ba tệp mới vào máy chủ mô phỏng. Chờ Safari iOS thật.

**16/12/2026 · 00 giờ 15** · [Lượt 57](#thuoc-086). Chromium Linux 131, nâng ngoại tuyến từ `a95cfbf` lên bản của [#97](https://github.com/linhhuynh3112-cyber/lang-trang/pull/97) ở hai khổ. Khổ lớn đếm ngược 15 giây trước khi mở lại. Hai lần hết hạn ở mốc 15 giây của bài thử, đạt khi cho phép chờ tối đa 45 giây. Giữ nguyên bản lưu và chỉ còn một bộ đệm. Chưa kiểm chứng iOS thật.

**15/12/2026 · 20 giờ 05** · [Lượt 55](#can-cu-084), tiếp tục giữ P1 chờ iOS. Máy chủ cục bộ chuyển 0.8.3 → 0.8.4, gồm lúc bộ tệp chưa đồng bộ, hai thẻ, ngắt mạng và bài cũ. Sau cập nhật, 390 × 844 còn bài số 2 và 40 vàng. 768 × 1024 làm xong trước khi chuyển, còn 52 vàng. Một bộ nhớ đệm ở mỗi hồ sơ.

**15/12/2026 · 19 giờ 02** · [Sổ khám phá](#so-kham-pha). Giữ P1, thiếu máy iOS. Máy chủ thử chuyển 0.8.2 → 0.8.3 với hai thẻ, bản lưu cũ, lúc phát hành thiếu tệp đồng bộ và lúc ngắt mạng. Lần đầu trên 768 × 1024 kịch bản nhận nhầm tiêu đề “Có bản mới” vì chỉ dò số phiên bản. Chờ đúng “Đã cập nhật · 0.8.3” rồi thử lại cả hai khổ, giữ đúng bài dở và ví, còn một bộ nhớ đệm.


**15/12/2026 · 18 giờ 15** · [Lượt sân chung](#san-082) · Giữ P1. Chạy offline-smoke trên bản của [#89](https://github.com/linhhuynh3112-cyber/lang-trang/pull/89) với cập nhật giả lập, giữ 40 vàng cùng câu thứ hai hoặc 52 vàng và không còn câu dở. Chưa có iOS thật.

**15/12/2026 · 16 giờ 04 · Giữ P1** · Chromium 131 trên Linux, máy chủ cục bộ lần lượt phục vụ đúng hai bộ tệp 0.8.0 `ca5e8bb` và 0.8.1 `7914a6b` (cùng nội dung với main `c16b4b5`). Thử tải khi các tệp chưa đồng bộ, thử hai cửa sổ, rồi đóng cửa sổ thứ hai và cài khi mất mạng. Trên 390 × 844 còn câu số 2 và 40 vàng. Trên 768 × 1024 làm xong câu, chọn “Cập nhật ngay” rồi “Tiếp tục chơi”, còn 52 vàng. Cả hai giữ nguyên bản lưu đã đối chiếu, chỉ còn một bộ nhớ đệm sau khi tải lại. Chưa thử trên iOS thật.

**15/12/2026 · 15 giờ 03 · main 0.8.0 `10ff816`** · Kiểm tra nâng phiên bản mô phỏng lên 99.0.0 qua máy chủ thử. 390 × 844 còn câu 2 và 40 vàng. 768 × 1024 hoàn tất, 52 vàng, không còn câu dở. Không đổi trạng thái P1, cần iOS thật. [Môi trường và nhật ký](#kiem-tra-san).

**15/12/2026 · 14 giờ 07 · main 0.8.0 `10ff816`** · Chạy [kịch bản cập nhật](tools/offline-smoke.mjs) với bản kế tiếp giả lập 99.0.0, hai cửa sổ và ngoại tuyến. Tại 390 giữ câu dở số 2 và 40 vàng. Tại 768 hoàn thành câu trước khi đổi bản, giữ 52 vàng. Chờ iOS thật, giữ P1.

**P1 · Phát hiện và thử lại 14/12/2026** · Main `6099cf2` sau #69, game 0.2.0. Chromium 158 Linux, 390 × 844 và 768 × 1024 mô phỏng. Người chơi quay lại có thể bỏ lỡ cả bản sửa bài học nếu liên tục giữ thẻ hoặc ứng dụng cũ.

1. Mở game đã lưu ngoại tuyến, hoàn thành một câu Toán, để câu kế tiếp mở ở thẻ thứ hai. Khi máy chủ có bản mới, nối mạng, kiểm tra cập nhật ở thẻ đầu, tải lại. [Ảnh sau khi tải lại](docs/audit/2026-12-14/cho-cap-nhat.jpg) vẫn ghi đang chơi 0.2.0 dù đã tải bản mới. Chỉ khi đóng hết rồi mở lại mới đổi bản. Đã thử cả 0.1.0 → 0.2.0 và 0.2.0 → bản kế tiếp mô phỏng.
2. Mong nhận bản mới khi quay lại và tự chuyển lúc an toàn. Đã duyệt riêng nhánh `codex/update-021`. Kiểm tra lúc mở, quay lại, có mạng và mỗi 30 phút. Cho xem thay đổi, cập nhật ngay hoặc để sau. Chỉ kích hoạt khi tải đủ, không cắt bài, nhiệm vụ hoặc lượt ghi. Tôn trọng thẻ khác, giữ bản đang dùng khi lỗi.
3. Nghiệm thu từ bản có cơ chế mới trên một và hai cửa sổ, cả khi mất mạng, cập nhật thiếu tệp, làm dở và đã nhận thưởng. Mở lại đúng phiên bản, thấy ghi chú, giữ nguyên bản lưu, không thưởng lặp, không lặp tải trang. Cần thử Safari và biểu tượng Màn hình chính trên iOS thật. Các bản cũ chưa có điều khiển mới có thể cần đóng hết một lần.

- **14/12/2026 · [#71](https://github.com/linhhuynh3112-cyber/lang-trang/pull/71) đã hợp nhất, main `6391fdf`** · [Chuyển từ 0.2.0](docs/0.2.1/chuyen-ban.jpg) có thể cần đóng mọi cửa sổ một lần. Từ 0.2.1, [kiểm tra cập nhật](tools/offline-smoke.mjs) với [bản kế tiếp giả lập](docs/0.2.1/thu-nghiem.jpg) đạt ở hai khổ trên Chromium 158 Linux. Thiếu tệp thì giữ bộ cũ. Đủ tệp vẫn chờ thẻ thứ hai đóng. Thử lại khi ngoại tuyến thành công và tự chuyển ở sân sau khi nộp bài. Ghi chú chỉ hiện một lần. Chưa kết luận cho Safari hay ứng dụng Màn hình chính. Tiếp tục [quy trình trên máy thật](PROGRESS.md#cap-nhat-021) trước khi đóng mã.

### LT-012

**21/12/2026 · [Rước rồng](#ruoc-94)** · P2, đề xuất sư phạm. Trên cb9acbf, vào Sân hội → Rước rồng → Đồi chè. Đường vòng 12 m, chơi lại đi thẳng 10 m. Nhập lại m = 5 bị nhắc lấy 5 trừ 2, sửa riêng m và tổng, n = 3 còn nguyên. Đạt đổi dữ kiện trong mô phỏng. Có thể đếm bước và theo gợi ý. Chờ trẻ tự giải thích vì sao thay mốc làm đổi độ dài và vận dụng không gợi ý ở thế chưa gặp. Giữ tiêu chí cũ.

**21/12 · [Sân gạch hoa](#gach-93)** · Tại kết quả cầu 91fbcf8 chưa có bước chuyển từ đọc chiều dài sang diện tích. Trên [#184](https://github.com/linhhuynh3112-cyber/lang-trang/pull/184) ở bfdc8f7, thử lấy mốc 7 làm chiều ngang và tính cả hồ. Chỉ sửa số sai, hai số khác còn nguyên. Khi đổi đề, 18 m² phải ghi thành 1 800 dm². Đã xác minh sân trên main 67c3a8c. Giữ P2 vì có thể dùng gợi ý liên tục. Quan sát trẻ tự giải thích hai hiệu và phần hồ ở sân chưa gặp trước khi gợi ý, cùng tiêu chí hai kệ trước đây.

**21/12/2026 · [Chuyển từ kệ sang cầu](#cau-92)** · P2 vì có thể dò dù làm đúng. Trên ce01e14 chưa có Cầu tre ở Sân hội. [#182](https://github.com/linhhuynh3112-cyber/lang-trang/pull/182) có ba nhịp chung một cây tre. Đã thử trên nhánh 6e9bb55 và xác minh trên main 91fbcf8. Tại Đồi chè, giữ tổng 12 m, chọn sai một đầu nhịp, sửa riêng rồi đổi đề. Mong trẻ tính được từng hiệu khi gốc thước dịch. Trò buộc chọn đúng cặp nhưng vẫn gợi số mét thiếu hoặc thừa sau khi thử. Giữ mở tới khi có quan sát trẻ giải thích hai vạch ở Xưởng mộc và dự đoán nhịp ở tuyến lạ trước phản hồi. Cần đồng ý của phụ huynh.

**16/12/2026 · 01 giờ 15** · [Lượt 58](#xuong-087). Từ kệ đơn trên `0b52d55` sang [xưởng hai kệ](docs/58/README.md) trên `0d852da`. Chọn 4 + 3 đủ gỗ nhưng sai kệ. Đổi chỗ một lần thì đúng. Khi đảo khe phải tính lại. Đã xác minh cơ chế trên main, vẫn có thể dò. Giữ mở đến khi quan sát trẻ chỉ hai vạch từng kệ và giải thích vì sao đủ tổng vẫn có thể kê sai.

**16/12/2026 · 00 giờ 15** · [Lượt 57](#thuoc-086). Trên `a95cfbf` cả ba khe đều in đáp số. Trên main `bbb545b`, [ảnh và cách thử](docs/57/README.md), chêm đúng nhưng thiếu mốc chưa thể qua. Cả 2, 3, 4 cm đều phản hồi đúng. Đọc sai vạch chân vẫn giữ vạch sàn. Thước dịch từ 1 đến 2, hiệu 4 − 1 và 5 − 2 bằng nhau. Kệ thứ hai cần 6 − 2, dùng lại 3 cm thất bại. Đã xác minh cơ chế. Còn mở vì có thể dò. Khi có học sinh, cho trẻ chỉ hai đầu khe, giải thích vì sao dời thước vẫn kê cùng miếng, rồi dự đoán miếng cho kệ khác trước khi thử. Chưa có quan sát này.

**15/12/2026 · 18 giờ 15** · [Lượt sân chung](#san-082) · Trên main 0.8.2 đã có chân kệ, thước và chêm. Thử 3 và 4 cm, còn có thể ghép số ghi sẵn. Giữ mở đến khi thử cả 2 cm, hướng dẫn đọc hai mốc và quan sát cách giải thích.

**15/12/2026 · 15 giờ 03 · main 0.8.0 `10ff816`** · Ở hạt 82, 1 cm làm kệ nghiêng, 3 cm giúp Mực đặt tập mẫu. Đổi hạt 83, chọn lại 3 cm vẫn nghiêng, 4 cm mới đạt. Cần đọc số mới nếu muốn đúng ngay. Hình chỉ có mặt kệ và sách, khó tự kiểm tra theo lời gợi ý nhìn khe. Chưa có bằng chứng trẻ biết đo từ hình. Giữ đề xuất cần duyệt. [Môi trường và nhật ký](#kiem-tra-san).

**Đề xuất sư phạm · P2 · Phát hiện và kiểm tra 14/12/2026.** Main `c7fa895`, Chromium 158 Linux WebGL phần mềm ngoại tuyến. Trẻ có thể ghép hai số giống nhau mà chưa cần đọc thước. Phản hồi nghiêng và kết quả đúng, nhưng gợi ý thiếu hình để làm theo.

1. Sau khi giao rau, mở kệ, thử 1 cm rồi 5 cm, thoát, tải lại, xin “Nhờ một tay”. [Khe 3 cm, Người 82, 390 × 844](docs/audit/2026-12-14/ke-ba.jpg). Lời nhắc bảo nhìn khoảng trống dưới chân ngắn. Hình chỉ xoay thanh đỡ và sách. Không thấy chân, miếng chêm hoặc vạch thước. Đề và dòng đo đều ghi sẵn 3 cm.
2. [Khe 4 cm, Người 83, 768 × 1024](docs/audit/2026-12-14/ke-bon.jpg). Chọn 1 cm, 5 cm, rồi dùng lại 3 cm của hồ sơ trước vẫn nghiêng. Chọn 4 cm thì ngang. Trong từng hồ sơ, chơi lại vẫn cùng số đo và vị trí nút đúng.
3. Đề xuất vẽ chân kệ, mặt đất, miếng chêm và thước có vạch cùng tỉ lệ. Gắn gợi ý vào mốc 0 và đầu khe. Giữ mô tả số đo tương đương cho người không nhìn hình. Phụ thuộc [cảnh kệ](dist/cart-view.js) và [số đo, gợi ý](dist/cart-journey.js). Ngoài 39–46, chờ duyệt.
4. Nghiệm thu ở cả hai khổ với khe 2, 3, 4 cm. Tắt âm và giảm chuyển động vẫn nhận ra thiếu, thừa và vừa đủ. Hình và số khớp sau tải lại. Đổi khe để quan sát trẻ chỉ hai đầu đoạn đo và giải thích lựa chọn. Không nhân kiện hay ghi nhận thành thạo chỉ vì chọn đúng.

### LT-005

**Màn xếp xe ở cả hai kích thước, kiểm tra bổ sung bằng mã nguồn.** So cảnh 1 kg đối diện 5 kg với cảnh 3 kg mỗi bên. [cart-art.js](dist/cart-art.js) đặt cùng nhãn “Xe chở rau trên đường, ở cột 0 trên 3” cho hình ở cả hai trạng thái. Các nút vẫn ghi tổng từng bên nên còn cách đọc số.

- Tách mô tả bến xe, đường đi và sân chung. Tại bến, nêu bên nặng hoặc xe đã cân, phân biệt còn giỏ dưới đất.
- Kiểm tra tên truy cập của `.cart-scene` ở ba bước rồi nghe lại bằng trình đọc màn hình. Không đọc cột đường khi xe chưa xuất phát.

- **14/12/2026 · [#55](https://github.com/linhhuynh3112-cyber/lang-trang/pull/55), [main 5ab370c](https://github.com/linhhuynh3112-cyber/lang-trang/commit/5ab370c8856683c8ed3c06934058958826fdc059)** · Ở cả hai khổ Chromium, nhãn bến đọc số giỏ còn lại, “Phải nặng hơn” khi 1 và 5 kg rồi “Xe đã cân” khi mỗi bên 3 kg. Lên đường đọc cột 0 trên 3. Đi cùng Mầm tới Vừng vẫn đọc “Xe chở rau trên đường, ở cột 3 trên 3”. Khi dựng sân chung ở 45, cho biết đã đến nơi và ai nhận rau. Chưa nghe trên trình đọc màn hình.

- **14/12/2026 · [#58](https://github.com/linhhuynh3112-cyber/lang-trang/pull/58) trên [main 1216603](https://github.com/linhhuynh3112-cyber/lang-trang/commit/1216603fa0d3c0beb8a5397d5c5df53cfbf3a4c5).** Chromium 158, cả hai khổ. Bến báo xe đã cân, đường báo tuyến và mốc, sân báo “Vừng đã nhận rau bên bếp” rồi tên món khi mở lại. Không còn đọc mốc 3 như đang đi. Còn kiểm tra thứ tự đọc, tiếng Việt và chuyển tiêu điểm với VoiceOver hoặc TalkBack trước khi đóng LT-005.

- **14/12/2026 · Main `f4ea9d9`** · Trong lúc ghép lời ở cả hai khổ, hình xe báo “Sân chung bên bếp của Vừng.”, không còn đọc cột đường. Hình hai nhà có nhãn riêng chỉ nêu hai địa điểm, chưa phản ánh người đưa thư đang đứng bên nào (xem LT-011). LT-005 vẫn chờ nghe trên máy thật.

## Đã giải quyết

### LT-055

**Đề xuất P2 · 21/12/2026 lúc 00:01 · ad9ffa9** · Chromium 131 Linux ngoại tuyến, 390 × 844. Từ làng qua Chợ nổi, Hải đồ, Tranh làng, Đò, Đội cứu hội. Sau Hội diều, trẻ chọn được người mở màn nhưng chưa thể điều khiển thời điểm chuyển tiết mục. Đường vào dài năm lần chọn, còn có thể thử lần lượt bốn cụm từ. Ưu tiên vì cả bốn hội đều gặp và có thể mở rộng cách vận dụng sang Toán.

Sau [87](docs/87/README.md), [Mục 88](PROGRESS.md#nhac-88). Mở sân khấu ngay từ chợ và sau khi cứu hội. Chọn thứ tự, nhập mốc bằng giây, xử lý thay đổi giữa buổi và xem lại hệ quả. Thử đảo vai, đổi số, sai một mốc sửa riêng, quay lại ngoại tuyến và giữ mỗi hội một dấu. Toán 4 Kết nối tập một Bài 19 tr.66–67. Giữ bản lưu làng, kho, chương trình. Chờ thử nhánh và main.

**Đã xác minh** trên c82938d sau [#168](https://github.com/linhhuynh3112-cyber/lang-trang/pull/168). Xem [lượt thử](#nhac-034). Giới hạn về cách thử dần chuyển sang LT-056.

### LT-037

**Đề xuất P2 · 17/12/2026 · Chromium 131 Linux ngoại tuyến, main 1bd6888** · Từ Chợ nổi vào Đom đóm, chọn Vạt lúa và giúp cò mẹ tìm con. Chuyện dừng ở bờ ruộng. Phần luyện cho số đo để tính chu vi hoặc diện tích. Trẻ chưa thể thử xem cùng vòng tre có quây được hai mảnh đất khác diện tích hay không. Ưu tiên vì dễ nhầm độ dài với số ô và có thể kiểm chứng bằng thao tác.

- Mục 72 · Ruộng cò bay · `codex/co-72`. Dời bờ bằng chính số tre ban đầu, rồi giữ số ô cũ khi nhường tre cho xóm. So hai hình, trả lời phần dư, giữ hình khi sai, đổi kích thước, tải lại và kiểm tra mỗi xóm chỉ nhận một dấu. Chờ thử nhánh và xác minh trên main.
- Phụ thuộc Chợ nổi và [Toán 4](docs/47-52/52-bao-phu.md) tập một bài 4 tr.16, bài 36 tr.126, m-perimeter và m-area. Bài toán ngược tự soạn. Không đổi kinh tế, chương trình hay bản lưu làng. Thay đổi lớn cần duyệt riêng.

**Đã xác minh · 17/12/2026 · da5bc93 sau [#129](https://github.com/linhhuynh3112-cyber/lang-trang/pull/129)** · [Xóm Cau và Vườn Tre](#ruong-018) giữ số dấu và đề đổi mùa đúng. Chưa quan sát trẻ giải thích.

### LT-036

**Đề xuất P2 · phát hiện và kiểm tra 17/12/2026** · Main 50c4c51, Chromium 131 Linux ngoại tuyến, 768 × 1024. Chợ nổi → Các bến → Rạch Dừa → Đoàn rước. Khi Mầm đưa bạn về xóm, trẻ đổi được số và hướng giữa hai thuyền. Chưa có cách thử chia đều nhiều nhóm, xem riêng nhóm thừa và thiếu rồi thêm nhóm mới. Ưu tiên vì có thể dùng cùng vật thể để nối bài trung bình với bài tìm số chưa biết, giảm lợi thế nhớ vị trí.

- Mục 71 · Đầm đom đóm · `codex/dom-71`. Phụ thuộc Chợ nổi và Toán 4 m-average. Dự đoán trung bình của ba lá, chuyển từng con, thêm lá và chọn đàn tới theo trung bình mới. Bốn góc đầm, mỗi góc có một hệ quả nhìn thấy. Đo một lần hoàn tác, bảo toàn tổng khi chuyển, chơi lại tăng và giảm, tải lại không nhân thưởng. Không đổi kho hay bản lưu làng. Chờ thử nhánh và xác minh trên main.
- Căn cứ [thư viện](docs/47-52/52-bao-phu.md), tập hai bài 46 trang 29. Chia đều theo tổng thuộc bài học. Đàn thứ tư là vận dụng tự soạn. Chưa quan sát học sinh. Thay đổi lớn về chương trình hoặc tiến độ cần duyệt riêng.

**Xác minh 17/12/2026 trên main 1bd6888 sau [#127](https://github.com/linhhuynh3112-cyber/lang-trang/pull/127)** · [Hai góc đầm](#dam-017) đã thử cả tăng và giảm, giữ hoa khi đổi đàn. Không suy ra trẻ đã hiểu trung bình từ kết quả mô phỏng.

### LT-035

**Đề xuất P2 · 16/12/2026 · kiểm lại 17/12**. Chromium 131 Linux, ngoại tuyến, 768 × 1024 và 390 × 844. Main a4d7554, Chợ nổi → Các bến → Bến Trăng → Hoa tiêu. Vừng dẫn đoàn rước nhưng trẻ chỉ điều khiển một thuyền và đếm đèn. Muốn tự chia đèn trên hai thuyền và điều chỉnh khi đoàn đổi chỗ. Ưu tiên vì dùng lại cả bốn bến, tạo cơ hội áp dụng bài tổng và hiệu ở một tình huống khác.

- Mục 70 · Đoàn rước trên sông · `codex/ruoc-70`. Phụ thuộc Chợ nổi, Toán 4 m-sum-diff. Dành phần hơn, ghép đôi, chuyển đèn khi đổi yêu cầu, thấy từng thuyền đổi ngay. Nghiệm thu khi sửa riêng thuyền hoặc số, tổng không đổi lúc chuyển, tám chuyến có hệ quả trong hội, đổi đề và tải lại không nhân sao. Không đổi kho hay bản lưu làng. Đổi lớn cần duyệt riêng.
- Bản thử dist bafb02b ngày 17/12 đạt ca Bến Trăng hai đêm. Còn chỉnh cảnh thuyền nhỏ ở ngang và kiểm lại trên main sau hợp nhất. Chưa đo với trẻ.

**Đã xác minh 17/12 · 03:01 · main 50c4c51** · Sau [#125](https://github.com/linhhuynh3112-cyber/lang-trang/pull/125), Rạch Dừa hai đêm và đổi đề. Khi tải lại, số và hướng còn, lời nhắc lỗi trở về hướng dẫn chung. Tự sửa được, 2/8 sao, Hoa tiêu 0/8. [Phiếu 70](docs/70/README.md).

### LT-034

**Đề xuất P2 · 16/12/2026 · Sau Xưởng dệt cờ**. Trên main 43eca15, Chromium 131 Linux, 768 × 1024, ngoại tuyến, vào Chợ nổi → Rạch Dừa → Rối nước → Dệt cờ. Treo Sóng biếc và trở ra chợ. Hiện cờ chỉ ở thủy đình. Trẻ chưa thể mang cờ dẫn thuyền và dùng góc để chọn luồng. Ưu tiên vì mở cách vận dụng hình học ở cả bốn bến và dùng lại sản phẩm LT-033. Đây là khoảng trống trải nghiệm, không phải mất cờ.

- Mục 69 · Hoa tiêu nhí · `codex/hoa-tieu-69`. Phụ thuộc Chợ nổi, LT-033 cho cờ tùy chọn, [Toán 4](docs/47-52/52-bao-phu.md) m-angles. Chọn phao theo tia mốc, dùng ê ke và giải thích, đổi mốc ở cửa thứ hai. Đường về suy từ tính chất ra tên góc. Mỗi lần chỉ đổi một phần sai, nhìn thuyền đi đúng hướng, không mất tiến độ hay lặp đèn.
- Kiểm tra 16/12, cây dist thử `682a48a`. Đạt mô phỏng sau khi sửa vị trí lý do dễ đoán. Chờ xác minh trên main. Thử bến khác, kèm trường hợp chưa dệt cờ, đổi luồng và vào lại. Đổi lớn về chương trình, kho hoặc bản lưu cần duyệt riêng.

**Đã xác minh trên main** · 16–17/12 · a4d7554 sau [#123](https://github.com/linhhuynh3112-cyber/lang-trang/pull/123). Chơi Bến Trăng và Cồn Mây chưa dệt cờ, chọn sai phao, sửa lý do, đổi luồng, giữ 1/8 khi tải lại ngoại tuyến. Xem nhật ký hai ngày và [phiếu 69](docs/69/README.md).

### LT-033

**Đã xác minh ngày 16/12/2026** · Main 43eca15 sau [#121](https://github.com/linhhuynh3112-cyber/lang-trang/pull/121). [Sóng biếc và Sóng xa](#audit-69). Giữ lịch sử dưới đây.

**Đề xuất P2 · 16/12/2026 · 3a7eaf5 · [Sau Phường rối nước](#det-co-68)**. 768 × 1024, Chromium 131, ngoại tuyến. Diễn hai hồi Hội sen, mở sổ rồi về sân khấu. Sổ có dấu nhưng trẻ chưa thể tự tạo đồ trang trí cho vở. [Thư viện Toán 4](docs/47-52/52-bao-phu.md) cũng còn thiếu mô hình chia ô cho phép nhân phân số. Ưu tiên vì có thể dùng sản phẩm Toán làm đạo cụ cho cả bốn vở mà không đổi ví hoặc kho.

- Mục 68, dự kiến nhánh `codex/hoi-det-68`. Dệt cờ từ các dải dọc và ngang. Sai một sợi phải tháo được đúng sợi đó. Cùng phân số cho phép nhiều cách xếp. Phụ thuộc LT-032 và kỹ năng m-fraction-multiply tập 2 bài 63 trang 86.
- Cây dist thử `0ea6821` đã có tám mẫu. Chờ thử lại trên main với đơn khác. Cần thấy phần giao thay đổi, biết vì sao tử hoặc mẫu sai, vào lại còn nguyên cờ, không tăng số lượng khi đổi mẫu, không mất tiến độ sân rối. Chưa có quan sát học sinh. Đổi chương trình, kinh tế hoặc bản lưu làng cần duyệt riêng.

### LT-032

**Đã xác minh trên main 3a7eaf5 sau [#119](https://github.com/linhhuynh3112-cyber/lang-trang/pull/119) · 16/12/2026.** [Hội sen và Bếp nhà bè](#det-co-68) giữ lựa chọn, lời nhắc, giỏ, cờ và dấu. Đổi vai và đạo cụ theo lời kể. Tám hồi, hai thẻ, bốn khổ mô phỏng đều đạt. Các ghi chú sau là lịch sử.

**16/12/2026 · Chờ xác minh trên main.** [Chơi lại Cồn Mây](#thuy-dinh-15) sau Rạch Dừa. Bản thử giữ vai và đạo cụ khi mở lại, nhưng lời nhắc sai biến mất. Trẻ có thể diễn thử lại để nghe trống và đọc phản hồi. Cần quan sát trẻ có tự suy ra việc từ “ba tiếng tùng” hay tiếp tục dò.

**Đề xuất P2 · 16/12/2026 · [Phát hiện và thử lại](#roi-nuoc-67)**. Sau LT-031, đóng góp của trẻ cho lớp học ở Rạch Dừa dừng ở lời kể. Trên main `abc7be5` 0.12.0, Chromium 131 ngoại tuyến 768 × 1024, giao hàng cho thuyền xanh lá một đèn. Thấy Mầm chia quà nhưng chỉ có thể tiếp tục giao. Ưu tiên do cả bốn bến đều thiếu cách chơi tiếp câu chuyện, có thể tận dụng cảnh chợ để luyện đọc hiểu.

- Mục 67, `codex/roi-nuoc-67`, cây dist thử `38a5fde`. Vào Chợ nổi, chọn Rối nước rồi Sổ dấu. Tìm vai và việc qua lời kể. Hồi hai đổi nhân vật, phải suy ra hành động. Chọn sai nguyên nhân hoặc mục đích thì đọc lại dấu hiệu. Nhánh thử cho sửa riêng bằng một chạm, vẫn có thể dò. Hai hồi mỗi bến, không đòi có cờ.
- Nghiệm thu trên main bằng vở khác, không lặp dấu, giữ giỏ và cờ, thử hai thẻ, thoát và tải lại. Chờ đối chiếu ảnh và số đo ở docs/67/README.md khi có trên main. Chưa có quan sát trẻ. Giữ giới hạn duyệt riêng nếu thay tiến độ làng, chương trình hoặc kinh tế.

### LT-031

**Đã xác minh ngày 16/12/2026 trên main `abc7be5` sau [#116](https://github.com/linhhuynh3112-cyber/lang-trang/pull/116)**. [Rạch Dừa và tải lại](#roi-nuoc-67). Đủ tám tuyến, mở lại vẫn tám cờ, hai thẻ phát hiện giỏ đã đổi. Làng cũ giữ tiến độ, ví và kho. [Phiếu 66](docs/66/README.md). Giữ bản ghi trước hợp nhất bên dưới.

**Đề xuất P2 · 16/12/2026 · [Lần đầu và kiểm tra gần nhất](#cho-noi-66)**. Sau Đầm sen trên `147647f` (0.11.0, Chromium 131 ngoại tuyến 390 × 844), Mực đưa thuyền hoa về bến qua lời kể. Trẻ chưa thể tự giúp Mực giao hàng. Ưu tiên vì có thể luyện đọc chỉ dẫn tiếng Anh trong một chuyến đi ngay cả trước khi tạo làng. Phụ thuộc bối cảnh Hội diều, không yêu cầu đã thắng.

- Mục 66, nhánh dự kiến `codex/cho-noi-66`, cây dist thử `071090d`. Mở Chợ nổi, chọn sai thứ tự, sửa giỏ, đổi hàng theo yêu cầu và chọn đúng thuyền bằng hai dấu hiệu. Ở Bến Sen, đổi táo và xoài chỉ hai chạm, giữ chuối. Khách đổi táo thành cam, hai chạm nữa. Chọn cờ đỏ hai đèn bị nhắc đếm, một đèn được cờ. Tại Bến Trăng thử sức, đơn sau đổi cả quan hệ trước sau và vị trí thuyền.
- Chờ kiểm tra lại trên main bằng đơn khác, đủ hai mức ở bốn bến, giữ phần đúng qua tải lại ngoại tuyến, không nhân cờ khi chơi lại, kiểm ví và làng cũ. Đối chiếu phiếu docs/66/README.md khi nhánh xuất hiện. Không đổi chương trình hoặc thưởng kinh tế. Cần quan sát trẻ giải thích căn cứ trước khi kết luận hiệu quả học.

### LT-030

**Đã xác minh 16/12/2026 trên main `147647f` sau [#113](https://github.com/linhhuynh3112-cyber/lang-trang/pull/113)**. [Đầm sen, gió đổi và tải lại](#cho-noi-66). Đã mở đủ bốn diều và bốn sao bằng hồ sơ thử. Giữ bản ghi lúc còn trên nhánh dưới đây.

**Đề xuất P2 · Đang mở · 16/12/2026 lúc 10 giờ 30 · [lượt 65](#hoi-dieu-0110)**. Trên main `cf3b9c7` vẫn chỉ có diều kết hội của Bưu trạm. [#113](https://github.com/linhhuynh3112-cyber/lang-trang/pull/113) thêm Hội diều bốn gió. [Phiếu, ảnh và số đo](https://github.com/linhhuynh3112-cyber/lang-trang/blob/d9194566ce5f99a80e783ff3e63cac602697b25b/docs/65/README.md). Ưu tiên vì tạo hoạt động Toán cho cả người chưa xây làng. Chờ xác minh trên main.

- Chạm Hội diều, dự đoán phần thiếu, sửa một cổng, đón gió đổi, thoát và tải lại. Bãi sông 16 m, 7 + 7 + 3 dừng ở chặng ba dù dự đoán đúng. Đổi 7 đầu thành 4 còn 2 m. Gió đổi, đổi 11 thành 9 giữ 4 và 3. Đồi chè 28 m, đổi 13 thành 10 giữ 12 và 6. Đúng một lần chạm để sửa cổng, thêm hai thao tác dự đoán và thả. Trước đó không có thao tác điều khiển diều.
- Săn sao yêu cầu dùng hết dây. 7 + 5 + 3, chọn 5 sau 7 bị nhắc cộng hai chặng. Thoát, tải lại ngoại tuyến vẫn ở cổng hai, chọn 12 rồi 15. Lần sau phải đổi đường và chọn 6, 16, 23. Toán 4 T1 B2 tr.9, cộng trừ số tự nhiên cơ bản, vận dụng qua số đo tích lũy. Đối chiếu [thư viện](docs/47-52/52-bao-phu.md), đề tự soạn, chưa mở lại sách gốc.
- Mỹ thuật có bốn dáng diều và đuôi đung đưa trên nền hội 2D. Sân 3D giữ mô hình. Nút ở sân 106% thấy ngay, bảng dự đoán tới tám nút có thể gây phân vân. Chọn đường ảnh hưởng nơi diều dừng. Có thể đoán thử dần, đặc biệt đổi đúng cổng gió luôn cho vừa đủ. Việc Mây đón đò chỉ hiện bằng lời. Muốn xác nhận giá trị học, cho trẻ giải thích vì sao phải chọn 12 thay vì 5 rồi thử số mới. Chưa kết luận đạt AAA.
- Tiếp tục cùng [#113](https://github.com/linhhuynh3112-cyber/lang-trang/pull/113), kiểm tra lại sau thay đổi main. Chủ dự án xử lý hợp nhất vì xét duyệt tự động đã chặn. Chỉ đóng LT-030 sau khi chơi lại trên main gồm hai tuyến, sửa riêng, săn sao, bản lưu cũ và thưởng không lặp. Không mở PR thay thế.

**Đề xuất P2 · Phát hiện và kiểm tra 16/12/2026 lúc 09 giờ 18 · main `befd6c0` · [môi trường](#canh-en-0100)**. Diều kết nối bốn miền nhưng khi nhận đủ tem, trẻ chỉ xem diều và chơi lại các thư. Cơ hội vận dụng đo và tính sau nhiều lượt đọc. Không chặn chơi.

- Trên [Bản đồ thư](docs/64/en64-390-album.jpg), nhận đủ bốn tem, chọn Thả diều. Diều chuyển động ở màn kết và hiện trên nút khi trở về. Chưa điều khiển được đường bay của diều.
- Đề xuất một hội thả diều riêng có lối vào cho cả làng mới. Chọn đường qua cổng gió, đo dây từng chặng, dự tính phần còn lại, xem diều dừng ở đâu khi thiếu dây. Khi đổi gió, giữ đoạn đã đủ, thay đoạn còn thiếu rồi thả lại. Có cảnh và phần thưởng nhìn thấy khi quay về.
- Trước khi sửa, lập phiếu theo chuẩn [Hội đèn](QUALITY_STANDARDS.md#chuan-hoi-den), đối chiếu thư viện Toán 4. So hai tuyến cùng đích và biến thể đổi gió, thử thiếu, vừa đủ, thừa, sửa một đoạn, tải lại và chơi lại. Đạt khi dự đoán đúng bằng độ dài cộng dồn, có nhiều đường hợp lệ và không thưởng lặp. Phụ thuộc trải nghiệm [63](docs/63/README.md) và [64](docs/64/README.md). Đổi lớn về dữ liệu, chương trình hoặc kinh tế cần duyệt riêng.

### LT-029

**Đã xác minh cơ chế ngày 16/12/2026 lúc 09 giờ 18 · [#111](https://github.com/linhhuynh3112-cyber/lang-trang/pull/111) · main `befd6c0` · [Mục 64](docs/64/README.md)**. Lời thiếu chỉ ra hai nhà, mâu thuẫn không chọn nhà, đủ nhưng sai dẫn Én đến đúng nơi mô tả. Đổi chỗ, gỡ riêng một cụm, tải lại vẫn giữ phần đúng. Đã chơi lại qua bốn miền trên hai khổ. Chưa suy ra khả năng tự viết của trẻ.

**Đề xuất P2 · Phát hiện và kiểm tra ngày 16/12/2026 lúc 06 giờ 14 · main `ea203e4` · [môi trường](#hoi-0811)**. Cả tám lượt hiện luyện hiểu lời khách. Chưa có lượt nào cho trẻ tự chỉ đường bằng lời để người khác làm theo. Đề xuất tiếp vì có thể dùng chính sa bàn để thử xem lời mình nói đã đủ rõ chưa.

- Sau khi [trao diều](docs/62/hoi62-390-arrive.jpg), nghe lời tiếp theo của Mực. Trẻ được hỏi về lối, giữ một nhà và dẫn đi. Có thể [đến nhầm](docs/62/hoi62-390-miss.jpg) rồi thử cửa còn lại. Chưa có bằng chứng trẻ tự diễn đạt được chỉ dẫn.
- Đổi vai. Cho xem nơi cần trả vở rồi ghép lời nhắn từ các cụm từ. Nếu chỉ nói mái đỏ, bạn phải chỉ ra hai nhà có thể đúng và hỏi lại. Nói đủ nhưng sai thì bạn đi nhầm theo đúng lời. Sửa riêng một cụm rồi quan sát bạn đổi đường.
- Phụ thuộc [62](docs/62/README.md). Trước khi sửa lập phiếu, thử thiếu, mâu thuẫn, sai và đủ trên hai cách bố trí cùng một đích, thêm đích mới. Đạt khi bạn chỉ đến nơi nếu lời đủ và đúng, phản ứng khác nhau với hai đích và không có đích, giữ phần đúng qua tải lại, không tăng thưởng. Chưa mở rộng chương trình hay chấm điểm viết. Thay đổi lớn cần duyệt riêng.

### LT-028

**Đã xác minh cơ chế ngày 16/12/2026 lúc 06 giờ 14 · [#107](https://github.com/linhhuynh3112-cyber/lang-trang/pull/107) · main `ea203e4` · [Lượt 62](#hoi-0811)**. Chơi lại tám lời trên từng khổ. Ba lượt hỏi mái, ba lượt hỏi lối, hai lượt xác nhận đã đủ. Tải lại giữ dấu và câu trả lời. Một câu cố định đúng tối đa 3/8. Chưa quan sát học sinh tự đặt câu hỏi.

**Đề xuất P2 · Phát hiện và kiểm tra 16/12/2026 lúc 05 giờ 17 · main `815af41` · [môi trường](#kiem-bien-0810)**. Cả tám lời nhờ hiện đều đủ hai chi tiết. Trẻ có thể chọn căn cứ nhưng chưa có dịp nhận ra khi nào cần hỏi lại trước khi dẫn đường.

- Sau Đổi cảnh, đọc [lời Mực](docs/61/sau.jpg), tiếp tục [lời Mây](docs/61/leaf.jpg), lần lượt kiểm tra tám lời. Mỗi lần có đúng một đích xác định ngay từ đầu, kể cả khi màu mái được nói gián tiếp. Đây là giới hạn của bài luyện, không phải lỗi chấm.
- Đề xuất cho trẻ tự quyết định đã đủ dữ kiện chưa. Ví dụ khách chỉ nói qua ao sen, hai nhà cùng lối đều có thể đúng. Hỏi về mái để nhận chi tiết còn thiếu. Nếu hỏi lại điều đã biết, khách giải thích và cho thử tiếp. Không thưởng khi đoán.
- Sau [61](docs/61/README.md), lập phiếu rồi thử ca đủ, thiếu lối và thiếu mái, đổi khách và vị trí. Đạt khi hỏi đúng làm hai đích thu về một, giữ phần đã biết qua tải lại, bấm một câu cố định không qua mọi ca. Giữ luật thưởng. Đổi lớn chương trình hoặc dữ liệu lưu cần duyệt riêng.

### LT-027

**Đã xác minh cơ chế ngày 16/12/2026 lúc 05 giờ 17 · [#105](https://github.com/linhhuynh3112-cyber/lang-trang/pull/105) · main `815af41` · [Lượt 61](#kiem-bien-0810)**. Thử lại WebGL cả hai khổ. Mẹo đổi cả hai bên trên 390 qua 0/8 khi thiếu căn cứ, 2/8 khi có căn cứ đúng. Sửa riêng mái sau tải lại, dùng chi tiết mới khi chuyển sang Mây, không tăng thưởng. Chưa đo khả năng tự giải thích của trẻ.

**Đề xuất P2 · Phát hiện và kiểm tra 16/12/2026 lúc 04 giờ 12 · main `b4ef9b6` · [môi trường](#sa-ban-089)**. Cả tám lời nhờ đều có thể dùng một mẹo sau lượt đúng đầu. Giảm giá trị luyện đọc lại, không có thưởng lặp.

- 390 × 844, WebGL giảm chuyển động. Giúp Mực qua ao tới mái xanh, ghi nhớ bên của mốc và bên của mái trong cặp nhà. Bấm Đổi cảnh. Chọn bên đối diện ở cả hai bước, bỏ qua chữ. Thử lần lượt tám lời nhờ. Đúng 8/8. [Cảnh ban đầu](docs/60/tra-sach.jpg) và [cảnh đảo](docs/60/dao.jpg). Chưa quan sát trẻ dùng mẹo này.
- Mong đợi người chơi biết giải thích vì sao biển dẫn sai nhà. Đề xuất cho trẻ làm người kiểm tra đường của bạn, đối chiếu lời nhờ với biển, chỉ ra căn cứ rồi giữ hoặc sửa từng chặng và xem bạn đi. Dùng các ca đúng cả hai, sai riêng lối, sai riêng mái và sai cả hai. Đổi vị trí mốc và màu mái độc lập.
- Phụ thuộc [Mục 60](docs/60/README.md). [Ứng viên 61](PROGRESS.md#sau-60) cần lập phiếu trước khi sửa. Nghiệm thu khi chiến thuật luôn đảo hai bên không vượt đủ các ca, trẻ có thể dùng căn cứ đúng trên lời mới, giữ phần đúng qua tải lại, không thưởng thêm. Xin duyệt riêng nếu đổi lớn về lưu, học liệu hay kinh tế.

### LT-026

**Đã xác minh cơ chế trên main `b4ef9b6` sau [#103](https://github.com/linhhuynh3112-cyber/lang-trang/pull/103), 16/12/2026 lúc 04 giờ 12** · [Lượt 60](#sa-ban-089). Đặt biển trực tiếp, chọn nhầm mái rồi sửa một chặng, trao sách và đổi cảnh thành công. Tâm hai vùng cũ dẫn sai cả hai chặng khi đổi cảnh. Sơ đồ 2D hoạt động khi mất WebGL. Giới hạn mới về chiến thuật đảo bên được tách ở [LT-027](#lt-027).

**Đề xuất P2 · Phát hiện và kiểm tra 16/12/2026 lúc 02 giờ 16 · main `9b4022e` · [môi trường](#bien-088).** Ưu tiên vì toàn bộ tám lời nhờ dùng chung một sơ đồ, có thể tăng giá trị chơi lại và luyện đọc mốc mà không đổi chương trình.

- Sau biển tới lớp, mở [Hai ngả đường làng](docs/59/README.md). Chọn lối và mái, đi thử rồi đổi khách. Hiện khách đi trên tranh phẳng ở vị trí cố định, nút chữ điều khiển cả chuyến. Sang lượt sau không cần quan sát địa hình để tìm mốc.
- Mong muốn chạm hoặc dùng phím đặt từng biển trên sa bàn 3D thu nhỏ, nhìn khách dừng ở ngã rẽ và trao đồ đúng nhà. Đổi bố cục mà giữ nguyên yêu cầu để thử khả năng tìm mốc thay vì nhớ bên trái hoặc phải.
- [Ứng viên 60](PROGRESS.md#sau-59). Lập phiếu trước khi sửa. Tận dụng cảnh và tài nguyên hiện có. Kiểm tra hai bố cục, thao tác trực tiếp, phím, sửa riêng chặng sai, đồng bộ lời và hình, giảm chuyển động, đường dự phòng 2D, ngoại tuyến và không thưởng lặp. Xin duyệt riêng nếu cần thay đổi lớn về kiến trúc hay bản lưu.

### LT-025

**Đã xác minh cơ chế 16/12/2026 lúc 02 giờ 16** · [#101](https://github.com/linhhuynh3112-cyber/lang-trang/pull/101) vào main `9b4022e`. [Ảnh và cách chơi](docs/59/README.md) · [Nhật ký](#bien-088). Sau bài biển cũ đã có bốn đích và tám lời nhờ. Lặp đường của Mực cho Mây thì sai mốc dù đúng mái. Đổi riêng mốc rồi đi thử thì đúng. Tải lại giữa lượt giữ đường sai, chỉ một dấu biển khi về sân. Đạt tiêu chí chức năng. Chưa chứng minh trẻ biết giải thích hay loại trừ việc dò.

**Đề xuất P2 · Ghi nhận 14/12/2026 lúc 16 giờ 27 trên `f4ea9d9`, kiểm tra 16/12 lúc 01 giờ 14 trên `0d852da`.** Gộp quan sát cũ về biển vào một mã. Khác LT-011 về phản hồi giao thư. Ưu tiên vì lặp lại ở cả bốn lượt và có thể luyện đọc chỉ dẫn ngay trên sân hiện có.

- [Môi trường](#xuong-087). Từ Chuyến xe của Mầm sau khi giao rau, mở Viết biển tới lớp. Ghép “Qua nhà mái xanh” và “Rẽ ở bờ ao”. [Khách đứng bên ao](docs/audit/2026-12-16/bien-087.jpg). Esc, tải lại, bỏ mảnh cuối rồi rẽ ở cây bàng. Khách đến lớp. Chơi lại ngay, ghép theo thứ tự cũ vẫn đúng ở cả hạt 82 và 83, hai khổ, chỉ một dấu hoàn thành.
- Phản hồi đúng với nhiệm vụ hiện nay. Để luyện đọc hiểu thông tin Tiếng Việt 4 (gần vi-reading mức 1, chưa đối chiếu bài cụ thể), cần một đích khác khiến trẻ đọc lại chỉ dẫn. Thử cho khách mang đồ tới hai nơi, đổi yêu cầu và mốc. Giữ phần câu còn đúng, cho thấy khách đi đến đâu.
- [Ứng viên 59](PROGRESS.md#sau-58), phụ thuộc sơ đồ và mảnh câu có sẵn. Trước khi sửa cần lập phiếu. Nghiệm thu khi đáp án cũ dẫn sai nơi ở biến thể, sửa riêng mốc dẫn đúng, hình và lời khớp, mở lại giữ lựa chọn, không thưởng lặp. Không đổi chương trình, bản lưu hoặc kinh tế lớn khi chưa duyệt riêng.

### LT-009

**Đã xác minh cơ chế ngày 15/12/2026 · 21 giờ 13** · Main `07563b8` sau [#95](https://github.com/linhhuynh3112-cyber/lang-trang/pull/95). [Lượt 56](#tui-085) · [Bằng chứng](docs/56/README.md). Cốc sai vẫn nằm trong túi và có số chỉ đúng vị trí. Chỉ thay cỡ khi em chủ động đổi. Mở lại nếu lời kể không khớp, đổi nhầm cốc hoặc mất phần đúng.

**Lỗi phản hồi · P2 · Phát hiện và kiểm tra ngày 14/12/2026 lúc 11 giờ 23.** [Main 354ae1a](https://github.com/linhhuynh3112-cyber/lang-trang/commit/354ae1ad936273762c71117933c14a4d96eb8ccf), Chromium 158 Linux, WebGL phần mềm, ngoại tuyến trên hai khổ màn hình. Ở bước sửa sai, lời kể mâu thuẫn với trạng thái túi. Trẻ vẫn có thể tự bỏ cốc.

1. Giao rau, hẹn Vừng, chơi lại, lắp bàn, mở “Chuẩn bị túi cho khách”. Khi khách xin ba cốc nhỏ, thêm một cốc lớn rồi chọn “Thử xem”.
2. Khách nói “Small, please.” Lời kể cho biết khách đã nhấc cốc lớn ra, nhưng [ảnh 390 × 844](docs/audit/2026-12-14/coc-lon.jpg) vẫn có cốc lớn và bản lưu ghi `pieces=[1]`. Phải bấm “Bỏ vật cuối” trước khi thêm cốc nhỏ. Cũng tái hiện trong bản lưu ở 768 × 1024.
3. Mong đợi lời thoại khớp hành động. Đề xuất để khách chỉ vào cốc lớn và nhờ đổi, giữ quyền tự sửa cho trẻ. Kiểm tra cốc lớn ở đầu, giữa và cuối túi, thoát, vào lại, sửa đủ số cốc và xác nhận đúng một lần. Không thêm kiện hoặc đổi ví. Phụ thuộc hoạt động order trong [cart-journey.js](dist/cart-journey.js), ngoài phiếu 44, cần duyệt riêng.

**Thử lại 14/12/2026 trên main `52da3fa`**, Chromium 158 Linux ngoại tuyến, 768 × 1024 giảm chuyển động. [Cốc lớn ở đầu, giữa sau khi tải lại và cuối](docs/audit/2026-12-14/vi-tri-coc.jpg). Cả ba lần lời kể đều nói đã lấy cốc ra nhưng túi vẫn đủ ba chiếc. Thoát bằng Escape và tải lại giữ `[0,1,0]`. Bỏ dần rồi xếp đủ ba cốc nhỏ được “Thank you!”, chỉ một dấu hoàn tất đơn.

### LT-010

**Đã xác minh cơ chế ngày 15/12/2026 · 21 giờ 13** · Main `07563b8` sau [#95](https://github.com/linhhuynh3112-cyber/lang-trang/pull/95). [Lượt 56](#tui-085) · [Bằng chứng](docs/56/README.md). Khi xin giúp xuất hiện hai hoặc ba mẫu có thể đếm và chữ tương ứng. Không tự thêm cốc. Mở lại nếu mẫu khác đơn, xuất hiện trước khi xin hoặc sửa túi hộ. Chưa quan sát học sinh tự giải thích.

**Đề xuất sư phạm · P2 · Phát hiện và kiểm tra 14/12/2026.** [Main 52da3fa](https://github.com/linhhuynh3112-cyber/lang-trang/commit/52da3fab29fe7330f58050dfab2eeaee20739653), Chromium 158 Linux, cảm ứng mô phỏng ngoại tuyến. Trẻ mới học số đếm vẫn có thể thử tiếp nhưng thiếu cách nối từ tiếng Anh với số lượng ngay khi xin giúp.

1. Ở 390 × 844, sau khi giao rau và hẹn lắp bàn, mở túi rồi chọn “Nhờ một tay” khi khách xin “two small cups”. Giao đủ hai cốc, chơi lại với bộ giỏ khác, giữ bàn và xin giúp ở đơn “three small cups”.
2. [Hai gợi ý, thử thiếu và tự sửa](docs/audit/2026-12-14/goi-y-coc.jpg). Cả hai lần đều kể khách chỉ cốc nhỏ rồi giơ từng ngón tay. Hình vẫn là xe chở giỏ, không có ngón tay để đếm. Trong từng đơn, SVG trước và 1,2 giây sau khi xin giúp giống nhau, nhãn vẫn là “Sân chung bên bếp của Vừng.” Có thể bấm nút thêm đầu tiên hai lần, nếu thiếu thì bấm thêm một lần. Chưa biết trẻ thật có dùng mẹo này. Khác LT-009, xảy ra cả khi túi trống.
3. Mong đợi gợi ý giúp liên hệ “two”, “three” và “small” với đồ vật. Đề xuất hiện hai hoặc ba hình cốc nhỏ rỗng có thể đếm, kèm mô tả tương đương, để trẻ tự xếp. Phụ thuộc [cảnh túi](dist/cart-view.js) và [gợi ý](dist/cart-journey.js). Ngoài 39–46 sau [#61](https://github.com/linhhuynh3112-cyber/lang-trang/pull/61), chờ duyệt.
4. Nghiệm thu ở hai khổ, tắt âm và giảm chuyển động. Trước khi xin giúp không lộ đáp án. Sau khi xin, phân biệt được hai đơn bằng hình và bằng mô tả, túi không tự đổi. Thử sai cỡ, thiếu và thừa, tự sửa, mở lại không nhân thưởng. Đổi thứ tự đơn để quan sát trẻ giải thích và làm lại không cần gợi ý.

### LT-024

**Đã xác minh phần cơ chế · 15/12/2026 · 20 giờ 05** · Main `36b2d74` sau [#93](https://github.com/linhhuynh3112-cyber/lang-trang/pull/93). [Cảnh và số liệu](#can-cu-084) · [Phiếu, ảnh trước và sau](docs/55/README.md). Sau câu gốc, cần ghép đúng căn cứ và lý do ở cảnh khác. Thử lại cùng vị trí ở LT4-039 vẫn dừng ở câu đầu. Tách dấu hoàn thành khỏi kết quả đúng ngay và sau gợi ý. Nếu bỏ qua được cặp hoặc ghi tự làm sau khi đã nhận gợi ý ở cảnh mới, mở lại mã này. Trẻ vẫn có thể thử nhiều cặp hoặc nhớ nội dung đã gặp. Chưa kiểm tra năng lực đọc thực tế.


**Đề xuất sư phạm · P2 · Phát hiện và kiểm tra 15/12/2026 lúc 19 giờ 02** · [Sổ khám phá](#so-kham-pha), main `86c31fc` sau [#91](https://github.com/linhhuynh3112-cyber/lang-trang/pull/91). Ảnh hưởng cách hiểu kết quả của cả nhóm đọc. Dấu ghi hoàn thành, không có tiền thưởng hay thay đổi tiến độ chính.

- **Tái hiện** · Chromium Linux, ngoại tuyến, Người 82. Vào Luyện tập → Sổ khám phá → Tiếng Việt → Đọc và tìm bằng chứng. Chọn phương án trên cùng còn bấm được cho đến khi đúng, lặp lại đủ sáu câu.
- **Quan sát** · [390 × 844](docs/hoc-lieu/trial-390-loai-tru.jpg) đúng ngay 1/6 sau tổng cộng 12 lần chọn. [768 × 1024](docs/hoc-lieu/trial-768-loai-tru.jpg) đúng ngay 3/6 sau 11 lần chọn. Cả hai đều có dấu và ghi riêng số câu sửa. Không cần tìm chi tiết trong đoạn. Chưa quan sát trẻ thật.
- **Đích và cách thử ở Mục 55** · Phân biệt đã làm hết với biết tìm căn cứ. Cho trẻ chỉ ra chi tiết, giải thích vì sao chi tiết liên quan rồi dùng cách đọc ấy ở đoạn mới. Thử hai biến thể đổi thứ tự, thoát và làm tiếp. Chọn lần lượt không đủ để chứng minh vận dụng. Giữ cơ hội tự sửa, không đổi ví hay hạ kết quả cũ. Không phụ thuộc thay đổi chương trình học. Nếu cần đổi lớn dữ liệu lưu hoặc chương trình, xin duyệt riêng.

### LT-002

**15/12/2026 · 18 giờ 15 · Đã xác minh trên main 0.8.2** · [#89](https://github.com/linhhuynh3112-cyber/lang-trang/pull/89) · [Phiếu và hình](docs/54.md) · [Môi trường](#san-082). Tab rồi Enter trên “Thử xem” khi hẹn sửa giỏ. Khổ 390, nút sau phản hồi từ 833–877 px ngoài mép 824 về 696–740 trong mép 761. Khổ 768 còn thấy ở 777–821. Tab và Shift+Tab không mất nút. Các ghi chép sau là lịch sử.

**15/12/2026 · 15 giờ 03 · main 0.8.0 `10ff816`** · Lỗi P2, còn mở. Ở “Chêm chân kệ của Mực”, giữ lời hẹn “Mầm đợi bên chiếc giỏ”. Dùng Tab và Enter chọn 1 cm cho khe 3 cm, đến “Thử xem” rồi nhấn Enter. Trên 390 × 844, [trước khi thử](docs/audit/2026-12-15/080-ke-truoc.jpg) nút nằm ở y = 768–812 px. [Sau khi báo kệ nghiêng](docs/audit/2026-12-15/080-ke-sau.jpg), nút nằm ở 833–877, dưới mép 824. Sau 0,5 giây bảng vẫn cuộn 23 px, nút vẫn nhận tiêu điểm và khớp `:focus-visible` nhưng khuất hoàn toàn. Tab rồi Shift+Tab đưa nút trở lại.

Tái hiện với hạt 82 và 83. Bỏ lời hẹn ở hạt 82, nút còn thấy ở 767–811. Trên 768 × 1024 có lời hẹn, nút ở 868–912, mép dưới bảng 947. Trong 24 lần kiểm tra thêm vật, thử, xin gợi ý và bỏ vật trên ba việc ở hai khổ, chỉ lần thử kệ sai ở khổ nhỏ bị khuất. Không thấy mất tiêu điểm về BODY. Hoàn thành đưa tiêu điểm về tiêu đề. Đề xuất 54 cần duyệt. Sau khi hiện phản hồi, chỉ cuộn vừa đủ nếu nút vượt khung. Nghiệm thu khi thấy cả viền, không nhảy trang, đi tới và lùi đúng thứ tự, kể cả sau mở lại. [Môi trường và nhật ký](#kiem-tra-san).

**15/12/2026 · 14 giờ 07 · main 0.8.0 `10ff816`** · Hai khổ, Enter mở lời giải và đổi bài đều đưa tiêu điểm về tiêu đề bảng. Chưa kiểm tra lại kệ, van, bát lần này. Giữ mở.

**15/12/2026 · 09 giờ 16** · Main `faf9464` và bản nháp đầu `29e651f` so với [#85 `4dbd81d`](https://github.com/linhhuynh3112-cyber/lang-trang/commit/4dbd81d089bb76c695d97253fb103437fcc76944), hai khổ mô phỏng, hồ sơ Người 82, ngoại tuyến. Xem mẫu câu cộng đưa tiêu điểm về BODY trên bản cũ. Trên nhánh, nhấn Enter để xem mẫu và đổi bài đều đưa tiêu điểm đến tiêu đề hộp thoại. Chờ xác minh phần này trên main, chưa thử trình đọc màn hình.

**15/12/2026 · 05 giờ 30** · Trên main `5a03e21`, Chromium Linux, Canvas ngoại tuyến, cả hai khổ. Sau khi giao rau, mở Chia bữa rồi Dẫn nước. Enter ở cả hai cột, thử thiếu, xin giúp, bỏ vật cuối. Mỗi lần đợi 450 ms rồi Tab và Shift+Tab đều trở về đúng nút. Đóng và tải lại khi còn một bát bên trái, chia đủ 3 và 2 bát. Tưới đủ 2 và 3 gáo. Cả hai đưa tiêu điểm về tiêu đề món khi xong. Chưa kiểm lại bước xem lời giải, giữ mở. Tên nút trùng là vấn đề riêng LT-013.

**15/12/2026 · 03 giờ 24** · Main `fbece3d`, cả hai khổ. Enter chêm 3 cm, Tab rồi Shift+Tab trở lại đúng nút. Còn kiểm tra van, đặt bát và xem lời giải.

**15/12/2026 · 02 giờ 29** · Main `ac9ae5d`, hai khổ mô phỏng. Chêm kệ 3 cm bằng Enter vẫn mất tiêu điểm sau khi giao dịch hoàn tất. Kiểm tra lại trong [Mục 49](docs/47-52/phieu.md#49) trước khi đóng mã.

**Mở lại cho bước chêm kệ · P2 · Phát hiện và thử lại 14/12/2026.** [Main c7fa895](https://github.com/linhhuynh3112-cyber/lang-trang/commit/c7fa895f45ec0256371a57268ef90fa575de3f05), Chromium 158 Linux ngoại tuyến, Người 82, bàn phím, 390 × 844 và 768 × 1024 mô phỏng. Mất dấu sau từng lựa chọn, vẫn hoàn thành được bằng Tab. [Bước xếp giỏ đã sửa ở #55](#lt-002-xep-gio) vẫn giữ viền khi đặt 1 kg bên trái.

1. Giao rau, chọn canh, mở “Chêm chân kệ của Mực”. Tab tới “1 cm”, nhấn Enter. [Đối chiếu viền khi đặt giỏ, trước và sau Enter, rồi Tab](docs/audit/2026-12-14/phim-ke.jpg). Cả hai khổ đều chuyển từ nút sang `BODY`. Tab đầu tới “Đóng”, qua năm cỡ và “Bỏ vật cuối”, lần thứ tám mới tới “Thử xem”.
2. Nhấn Enter thử sai, chọn lại 3 cm bằng phím. Cả hai lần đều mất tiêu điểm. Thử đúng chuyển tới tiêu đề món, Escape đóng được bảng.
3. Giữ tiêu điểm ở nút có cùng hành động và giá trị sau khi vẽ lại. Kiểm tra cách [app.js](dist/app.js) so khóa nút có chứa số phiên bản chuyến xe. Giữ nguyên kiểm tra phiên bản khi ghi. Ngoài phạm vi #55, chờ duyệt.
4. Nghiệm thu ở cả hai khổ bằng Tab, Shift+Tab và Enter. Sau chọn, thử sai, bỏ và xin giúp phải thấy viền trong bảng, tới lui theo thứ tự lân cận. Thử đúng chuyển về tiêu đề, Escape đóng được, đặt giỏ vẫn giữ viền, không lặp thưởng.

**Thử lại 14/12/2026 trên main `67fff3f`** · Ở cả hai khổ, từ tiêu đề hoạt động, Tab qua “Đóng” tới nút bên trái, Enter. [Viền trước và sau khi mở van, đặt bát](docs/audit/2026-12-14/van-va-bat.jpg) biến mất. Sau 450 ms, tiêu điểm ở `BODY` trong cả bốn lần. Mở rộng kiểm tra LT-002 sang cả hai cột của hai hoạt động. Khi khôi phục tiêu điểm cần xác định đúng cột, không chỉ dựa vào tên nút.

**14/12/2026 · Main `90c7050` · Luyện tập Toán** · Cùng môi trường với [LT-015](#lt-015). Ở nút “Xem lời giải và đổi câu nhận thưởng”, nhấn Enter. [Sau 350 ms tiêu điểm từ nút rơi về `BODY`, Tab tới Đóng](docs/audit/2026-12-14/phim-loi-giai.jpg) ở cả hai khổ. Đóng rồi tải lại và mở Luyện tập thì tiêu điểm ở tiêu đề. Khi duyệt sửa, kiểm tra riêng chuyển bảng lời giải ở Mục 29. Cần đưa tiêu điểm vào tiêu đề ngay lần đầu, Tab được tới “Làm câu cùng kỹ năng”, Enter chuyển tới đáp án, Escape vẫn thoát. Chưa xác định chung nguyên nhân với sân.

### LT-013

**15/12/2026 · 18 giờ 15 · Đã xác minh trên main 0.8.2** · [#89](https://github.com/linhhuynh3112-cyber/lang-trang/pull/89) · [Phiếu và hình](docs/54.md) · [Môi trường](#san-082). Cây trợ năng phân biệt số luống và bàn, lượng có và cần, nguồn và đích khi chuyển. Kiểm tra sau thêm, bớt và tải lại. Đã sửa tên trùng, chưa kiểm tra trải nghiệm nghe thực tế. Các ghi chép sau là lịch sử.

**15/12/2026 · 15 giờ 03 · main 0.8.0 `10ff816`** · Trong cây trợ năng ở cả hai khổ, hai nút cùng tên “Mở van”, hai nút cùng tên “Đặt bát”. Tiêu đề cạnh nút có số nhưng tên nút vẫn trùng lúc đầu, sau thêm, sau bỏ và sau tải lại ngoại tuyến. Cần phân biệt đích ngay trong tên nút và thử với trình đọc màn hình. Giữ mở, đề xuất 54. [Môi trường và nhật ký](#kiem-tra-san).

**Lỗi trợ năng · P2 · Phát hiện và thử 14/12/2026.** [Main 67fff3f](https://github.com/linhhuynh3112-cyber/lang-trang/commit/67fff3f61e29a46cb419e3f1667e5aa224fd8d88), Chromium 158 Linux, ngoại tuyến, 390 × 844 và 768 × 1024 mô phỏng. Khó xác định đích mỗi lần chọn bằng danh sách nút. Vẫn có thể đọc tiêu đề liền trước. Chưa nghe trên trình đọc màn hình.

1. Sau khi giao rau, vào “Dẫn nước vào luống” rồi “Chia bữa ở sân làng”. Trong cây trợ năng của `.cart-houses`, đọc lần lượt tên hai nút lúc đầu và khi đã thêm một phần. [Ảnh hai cặp nút](docs/audit/2026-12-14/van-va-bat.jpg).
2. Cả hai tên đều là “Mở van” hoặc đều là “Đặt bát”. Số luống và số bàn nằm ở phần chữ riêng. Khác LT-002, ngay cả trước khi điều khiển, tên nút đã trùng.
3. Đề xuất [cart-view.js](dist/cart-view.js) đặt tên như “Mở van luống 1” và “Đặt bát bàn 2”, mô tả số đã có và số cần bằng chữ. Giữ nhãn nhìn thấy trong tên. Liên quan LT-002, ngoài 39–46, chờ duyệt.
4. Kiểm tra riêng danh sách nút và đi bằng Tab trước và sau thao tác, khi bỏ và tải lại. Phân biệt được đích và số phần cả khi không thấy biểu tượng. Kiểm tra với VoiceOver hoặc TalkBack trước khi kết luận về trải nghiệm nghe.

### LT-014

**15/12/2026 · 18 giờ 15 · Đã xác minh trên main 0.8.2** · [#89](https://github.com/linhhuynh3112-cyber/lang-trang/pull/89) · [Phiếu và hình](docs/54.md) · [Môi trường](#san-082). Tưới 3–3, thử sai, thoát và tải lại. Rút riêng một gáo bên trái giữ đủ ba gáo bên phải dù tưới theo thứ tự nào. Từ 7 hoặc 1 thao tác còn 1. Bàn ăn đổi đích 3–2. Chuyển qua lại một phần vẫn giữ tổng 5. Các ghi chép sau là lịch sử.

**15/12/2026 · 15 giờ 03 · main 0.8.0 `10ff816`** · Cùng đích 2–3, rót 3–3 rồi thử, thoát và mở lại ngoại tuyến. Game báo “Luống 1 đang nhận quá nhiều.” Bấm “Bỏ vật cuối” một lần sau khi [tưới trái trước](docs/audit/2026-12-15/080-tuoi-trai.jpg) cho 3–2, sau khi [tưới phải trước](docs/audit/2026-12-15/080-tuoi-phai.jpg) cho 2–3. Để đạt đích cần lần lượt 4 lần bỏ cộng 3 lần thêm hoặc 1 lần bỏ, chưa tính nút kiểm tra. Hai khổ cùng kết quả. Đối chứng chia bữa 3–3, đặt bên phải sau cùng, bỏ một bát đạt 3–2. Đề xuất 54 giữ nguyên phần đúng, cho sửa luống thừa trong một thao tác ở cả hai thứ tự. [Môi trường và nhật ký](#kiem-tra-san).

**Đề xuất sửa thao tác · P2 · Phát hiện và thử 14/12/2026.** Main `67fff3f`, Chromium 158 Linux ngoại tuyến, cảm ứng mô phỏng trên cả hai khổ. Một lỗi đếm có thể buộc trẻ làm lại cả luống đã đúng. Vẫn sửa được và kết quả chấm đúng.

1. Mục tiêu 2 gáo trái, 3 gáo phải. Mở van trái ba lần rồi phải ba lần. Thử, thoát, tải lại. Game báo luống 1 thừa. “Bỏ vật cuối” giảm bên phải từ 3 xuống 2. Phải bỏ bốn lần rồi thêm lại ba lần để đạt 2–3.
2. [Đối chứng trước và sau một lần bỏ](docs/audit/2026-12-14/bo-gao.jpg). Hàng trên làm trái trước, hàng dưới làm phải trước. Cùng hiển thị 3–3 và cùng lời nhắc, nhưng hàng dưới chỉ cần một lần bỏ. Không thấy dấu chỉ luống nào sẽ bị trừ.
3. Đề xuất cho trẻ rút một gáo ở luống tự chọn. Nếu giữ hoàn tác chung, ghi rõ đích sắp thay đổi. Phụ thuộc [điều khiển](dist/cart-view.js) và [thứ tự các lượt](dist/cart-journey.js). Ngoài lộ trình, chờ duyệt.
4. Nghiệm thu với cả hai thứ tự, cả khi tải lại. Trẻ nhận biết trước đích và sửa được luống thừa mà vẫn giữ luống đúng. Không âm số gáo, không tự điền, không thêm kiện khi chơi lại.

### LT-018

**21/12/2026 · [Trước Mục 94](#ruoc-94)** · Trên 5626fbe, 173 mẫu, không thấy trùng tọa độ. Làng đông còn che nhau. Giữ trạng thái đã xác minh, chưa suy ra nguyên nhân chung.

**21/12 · [Lượt lát sân](#gach-93)** · 91fbcf8, 134 mẫu không có cặp trùng tọa độ. Làng đông còn che khuất ở góc nhìn đang chơi. Giữ riêng hiện tượng này.

**21/12 · [Lượt Cầu tre](#cau-92)** · ce01e14. 193 mẫu không có cặp cùng tọa độ. Làng đông vẫn có lúc nhân vật che nhau. Chưa có căn cứ mở lại lỗi trùng vị trí.

**21/12 · 10:21 · [Làng hạt 82](#dom-91)** · ec46ef2. Còn khuất nhau ở làng đông. Không thấy trùng tọa độ ở cả làng chưa xây thêm và làng đông trong 93 mẫu. Giữ riêng hai quan sát.

**21/12 · 09:21 · [Lượt hai thuyền](#doi-90)** · 3dd1d1c, làng mới và đông, 313 mẫu không trùng tọa độ. Vẫn có che khuất ở làng đông.

**21/12 · 07:06 · [Đã xác minh trên main c92cc05](#the-89)** · Không trùng tọa độ trong 283 mẫu ở hai làng.

**21/12 · 06:07** · [Hạt 82 trên c022f3c](#vinh-89), chưa thấy trùng tọa độ trong 336 mẫu.

**21/12 · 05:06** · [Kiểm tra lại trên 07e7fff](#sen-89), 336 mẫu ở hai khổ, làng mới và làng đông.

**20/12/2026 · 15:04 · 464e87f** · [Kiểm tra lại cả hai làng](#pho-028). Có đứng gần, không ghi nhận trùng tọa độ. Giữ kết luận cũ trong phạm vi mẫu.

**20/12/2026 13:58 · 1eb187b** · [Hai mật độ](#mua-gat) đều chưa thấy trùng tọa độ. Làng đông có người đứng gần hơn, chưa quy chung nguyên nhân.

**20/12/2026 12:58 · a1321a4** · [Hai mật độ](#hai-xom) không tái hiện trùng vị trí. Khoảng cách gần nhất giảm từ 0,835 xuống 0,573 khi làng đông. Chưa suy ra nguyên nhân chung.

**20/12/2026 · 11:59 · a777dc6** · Chromium 131 WebGL SwiftShader, hạt 153, nắng, ngoại tuyến, 12 giây mỗi cảnh. 390 × 844 và 768 × 1024 lần lượt có 116 và 78 mẫu làng mới 8 người chưa xây thêm, khoảng cách nhỏ nhất 0,833 và 0,836. Thêm 5 nhà, 33 người, 122 và 68 mẫu, đều gần nhất 0,573 đơn vị. Còn che hình ở làng đông. Không có cặp trùng tọa độ trong 384 mẫu, chưa suy ra cùng nguyên nhân.

**20/12/2026 · 08:57 · bed198e** · LT-018, Chromium SwiftShader nắng hạt 153, 12 giây mỗi cảnh. Làng mới chưa xây thêm có 8 người, gần nhất 0,833 và 0,836 đơn vị ở 390 và 768. Làng thử thêm năm nhà có 33 người, gần nhất 0,573 cả hai khổ. Có chen hình ở làng đông, không gặp trùng tọa độ trong 197 mẫu. Không gộp nguyên nhân.

**20/12/2026 · 08:04 · 1d49502** · LT-018, Chromium SwiftShader, nắng hạt 153, mỗi cảnh 12 giây. 390 và 768, làng mới 8 người cách gần nhất 0,838 và 0,840 đơn vị. Làng thử thêm năm nhà, 33 người còn 0,573 ở cả hai khổ. Có chen hình theo góc nhìn, không trùng tọa độ trong 235 mẫu. Chưa suy ra cùng nguyên nhân. Giữ trạng thái.

**20/12/2026 · 07:04 · 81ade8a** · LT-018, Chromium SwiftShader, hạt 153 nắng, 12 giây mỗi cảnh. Làng mới 8 người và thêm năm nhà 33 người. 390 × 844 có 114 và 53 mẫu, khoảng cách nhỏ nhất 0,840 và 0,573. 768 × 1024 có 43 và 36 mẫu, nhỏ nhất 0,848 và 0,573. Làng đông còn chen gần, che dáng. Không thấy trùng tọa độ trong mẫu, chưa suy ra chung nguyên nhân.

**20/12/2026 · 05:58 · a8ed7ed** · Chromium SwiftShader, nắng hạt 153, 12 giây mỗi cảnh. Làng mới 8 người và mẫu thêm năm nhà 33 người. 390 × 844 có 159 và 142 mẫu, khoảng cách nhỏ nhất 0,833 và 0,573. 768 × 1024 có 92 và 87 mẫu, nhỏ nhất 0,836 và 0,573. Làng đông còn che dáng gần sân. Không cặp nào trùng tọa độ trong mẫu. Chưa kết luận hai cảnh cùng nguyên nhân.

**17/12/2026 · 15:06 · c2c8b48** · Chromium SwiftShader, mưa hạt 147, 12 giây mỗi cảnh. Làng mới chưa xây thêm 8 người và mẫu thêm năm nhà 33 người. 390 × 844 lấy 158 và 58 mẫu, 768 × 1024 lấy 50 và 39. Khoảng cách nhỏ nhất 0,888 và 0,573 ở điện thoại, 0,886 và 0,573 ở máy tính bảng mô phỏng. Làng đông vẫn che hình gần sân. Không có cặp trùng tọa độ trong mẫu, chưa quy chung nguyên nhân.

**17/12/2026 · 7cffdc4** · Chromium SwiftShader, hạt 146, mưa, 12 giây mỗi ca. Làng mới chưa xây thêm và mẫu thêm năm nhà, 8 và 33 cư dân. 390 × 844 lấy 173 và 58 mẫu, 768 × 1024 lấy 50 và 38. Khoảng cách nhỏ nhất trên mặt đất lần lượt 1 và 0,573 ở cả hai khổ. Làng đông có che hình ở sân. Không thấy trùng tọa độ trong mẫu, chưa suy ra cùng nguyên nhân với hiện tượng chen gần.

**17/12/2026 · 96ccec2** · Chromium 131 Linux, WebGL phần mềm, nắng, hạt 137, 12 giây mỗi mẫu. Làng mới 8 người và làng 33 người có thêm 5 nhà cấp hai. Lần lượt 135/136 khung ở 390 × 844 và 52/44 khung ở 768 × 1024. Khoảng cách nhỏ nhất 0,360 và 0,361 đơn vị. Có đứng gần ở cả hai, không thấy trùng tọa độ trong mẫu. Chưa suy ra cùng nguyên nhân.

**17/12/2026** · [Khay đèn](#khay-73) · f6324a2, Chromium 131 Linux, WebGL phần mềm, mưa, hạt 115, 12 giây mỗi cảnh. Làng mới 8 người và làng 33 người thêm 5 nhà cấp hai. Đo lần lượt 93 và 58 khung ở 390 × 844, 46 và 32 ở 768 × 1024. Khoảng cách nhỏ nhất 1 và 0,573 đơn vị ở cả hai khổ. Không trùng tọa độ trong mẫu. Mũ cư dân che nhau ở góc nhìn làng đông, chưa kết luận nguyên nhân.

**17/12/2026** · dd59626 · Chromium 131 Linux, WebGL phần mềm, nắng, hạt 93, 12 giây mỗi cảnh. Làng mới 8 người và làng thêm 5 nhà cấp hai 33 người có 105 và 65 khung ở 390 × 844, 43 và 45 ở 768 × 1024. Khoảng cách nhỏ nhất lần lượt 0,661 và 0,573 đơn vị ở cả hai khổ. Không trùng tọa độ trong mẫu, chưa loại trừ che nhau theo góc máy.

**17/12/2026** · 6e2ef3a · Chromium 131 Linux, WebGL phần mềm, mưa, hạt 92, 12 giây mỗi cảnh. Làng mới 8 người và làng thêm 5 nhà cấp hai 33 người có 88 và 83 khung ở 390 × 844, 53 và 39 ở 768 × 1024. Khoảng cách nhỏ nhất tương ứng 0,613 và 0,573 rồi 0,617 và 0,573 đơn vị. Không thấy trùng tọa độ trong mẫu. Chưa loại trừ che nhau trên màn hình.

**17/12/2026** · 4fa75f3 · Chromium 131 Linux, WebGL phần mềm, nắng cố định, hạt 88, 12 giây mỗi cảnh. Làng mới 8 người và làng thêm 5 nhà cấp hai 33 người lần lượt có 183 và 139 khung ở 390 × 844, 52 và 43 ở 768 × 1024. Khoảng cách nhỏ nhất mỗi cảnh xấp xỉ 0,36 đơn vị. Không thấy trùng tọa độ trong mẫu. Chưa loại trừ che nhau theo góc máy.

**17/12/2026 · dde9686** · Mưa, hạt 87, Chromium 131 Linux WebGL phần mềm, 12 giây mỗi cảnh. Làng mới 8 người và thêm 5 nhà cấp hai 33 người. Lần lượt 152 và 136 khung ở 390 × 844, 60 và 44 ở 768 × 1024. Gần nhất 0,3619–0,3624 đơn vị, không trùng tọa độ trong mẫu. Vẫn có thể che nhau khi chiếu ra màn hình. Không gộp nguyên nhân.

**17/12/2026 · da5bc93** · Hạt 87, mưa WebGL phần mềm, 12 giây mỗi ca. Chưa xây thêm 8 người và thêm 5 nhà cấp hai 33 người. 390 × 844 lấy 73 và 112 khung, 768 × 1024 lấy 75 và 68. Gần nhất 0,362 đến 0,363 đơn vị, không trùng tọa độ. Chưa loại trừ che nhau do góc nhìn, không quy chung nguyên nhân.

**17/12/2026 · 1bd6888** · Hạt 86, mưa WebGL phần mềm, 12 giây mỗi ca. Làng vừa tạo 8 người và làng thêm 5 nhà cấp hai 33 người. 390 × 844 lấy 158 và 106 khung, 768 × 1024 lấy 75 và 60. Khoảng cách nhỏ nhất lần lượt 0,661 và 0,573 đơn vị ở cả hai khổ. Có đứng gần, không ghi nhận trùng tọa độ. Không gộp nguyên nhân hay loại trừ che khuất khi chiếu lên màn hình.

**17/12 · 03:01 · 50c4c51** · Chromium 131 Linux, mưa, hạt 85, 12 giây mỗi cảnh. Làng mới 8 người và làng thêm 5 nhà cấp 2 có 33 người. 390 × 844 lấy 123/109 mẫu, 768 × 1024 lấy 71/59. Cả hai làng đều có khoảng cách gần 0,36 ô. Không gặp trùng tọa độ. Không suy ra cùng nguyên nhân hay loại trừ che khuất theo góc nhìn.

**17/12 · a4d7554** · Mưa mô phỏng, hạt 84, 12 giây mỗi cảnh. Làng mới chưa xây thêm 8 người và làng thêm 5 nhà cấp 2 có 33 người. 390 × 844 lấy 124/124 mẫu, 768 × 1024 lấy 74/67. Khoảng cách nhỏ nhất 1 và 0,573 ô, không trùng tọa độ. Ngày 16/12 hạt 83 có lúc gần 0,362 ô. Chen gần trong hình chiếu vẫn cần quan sát riêng.

16/12/2026 · 43eca15, Chromium 131 SwiftShader, hạt 82, mưa, 12 giây mỗi cảnh. Theo thứ tự 390 × 844 và 768 × 1024, làng mới chưa xây thêm 8 người (128 và 86 mẫu), gần nhất 1 ô. Mô phỏng làng đông 33 người với 5 nhà thêm (127 và 63 mẫu), gần nhất 0,573 ô. Không có cặp trùng x,y trong mẫu. Vẫn có thể che nhau theo góc chiếu. Chưa kết luận hai cảnh cùng nguyên nhân hoặc mọi thời điểm đều tách.

16/12/2026 · `3a7eaf5`, Chromium 131 SwiftShader, mưa 12 giây. Làng mới 8 người chưa xây thêm, 768 × 1024 hạt 2347696986 và 390 × 844 hạt 1845194006, gần nhất 0,373 và 0,969 ô. Làng 33 người 5 nhà cấp 2 hạt 82 gần nhất 0,573 ô cả hai khổ. Trong 267 mẫu không thấy trùng tọa độ. Có thể đứng sát, chưa quy chung nguyên nhân.

16/12/2026 · `90141cc`, Chromium 131 SwiftShader, mưa 12 giây. Làng mới chưa xây thêm có 8 người. Khoảng cách nhỏ nhất 0,360 ô ở 768 × 1024 (hạt 2736877760) và 0,992 ô ở 390 × 844 (hạt 2471770693). Làng thử 33 người, 5 nhà cấp 2, hạt 82, gần nhất 0,573 ô ở cả hai khổ. Không thấy cặp trùng tọa độ trong 399 mẫu cộng lại. Đứng sát khi nhìn từ sân vẫn có thể che nhau. Chưa kết luận cùng nguyên nhân.

16/12/2026 · `abc7be5`, Chromium 131 SwiftShader, mưa 12 giây. Làng chưa xây thêm 8 người, 768 × 1024 hạt 3430609917 và 390 × 844 hạt 4123427831, khoảng cách nhỏ nhất 1 và 0,811 ô. Làng thử 5 nhà cấp 2, 33 người, hạt 82, gần nhất 0,573 ô ở cả hai khổ. Không có cặp trùng tọa độ trong 313 mẫu. Chen gần qua góc nhìn vẫn khác trùng tọa độ, chưa quy chung nguyên nhân.

16/12/2026 · `147647f`, Chromium 131, SwiftShader, mưa 12 giây, 390 × 844 rồi 768 × 1024. Làng mới chưa xây thêm, 8 người, hạt 3117275944 và 1306068986, gần nhất 0,362 và 1 ô. Làng thử 5 nhà cấp 2, 33 người, hạt 82, cả hai khổ gần nhất 0,573 ô. Không có cặp trùng tọa độ trong 407 mẫu. Vẫn có thể nhìn chen nhau qua góc chiếu, chưa suy ra chung nguyên nhân.

**16/12/2026 · [Lượt 65](#hoi-dieu-0110)** · Main `cf3b9c7`, Chromium 131 ngoại tuyến, SwiftShader, mưa 12 giây mỗi cảnh. 395 mẫu không trùng tọa độ. Làng mới qua giao diện chưa xây thêm, 8 người. 390 hạt 244569871 có 131 mẫu, gần nhất 0,994 ô (800/801). 768 hạt 1172250818 có 91 mẫu, 0,915 ô (6/801). Làng đông dựng sẵn 33 người, 5 nhà cấp 2, hạt 82. 390 có 108 mẫu và 768 có 65 mẫu, cùng gần nhất 0,573 ô (0/24). Có ô che nhau trên hình khi đông, chưa thấy hai người cùng điểm. Không suy chung nguyên nhân hoặc loại trừ lúc ngoài mẫu.

**16/12/2026 · [Lượt 64](#canh-en-0100)** · Chromium 131 ngoại tuyến, WebGL SwiftShader, mưa 12 giây mỗi cảnh. Làng mới qua giao diện có 8 cư dân chưa xây thêm, làng đông dựng sẵn có 5 nhà cấp 2 và 33 cư dân. Ghi chiều rộng (hạt), số mẫu, khoảng cách nhỏ nhất và cặp mã.

- `82f573f` · mới 768 (240739983) 71 mẫu, 1,000 ô 1/5, đông 768 (82) 43 mẫu, 0,573 ô 0/24, mới 390 (2213058370) 46 mẫu, 0,615 ô 6/801, đông 390 (82) 60 mẫu, 0,573 ô 0/24.
- `befd6c0` · mới 768 (2915786455) 71 mẫu, 0,372 ô 6/801, đông 768 (82) 53 mẫu, 0,573 ô 0/24, mới 390 (2396015609) 145 mẫu, 0,970 ô 800/801, đông 390 (82) 122 mẫu, 0,573 ô 0/24.
- Không trùng tọa độ trong 220 + 391 mẫu. Ở làng đông các tán ô che nhau khi nhìn từ trên, khác với hai người đứng cùng điểm. Không suy ra chung nguyên nhân với làng mới, cũng chưa loại trừ các thời điểm ngoài mẫu.

**16/12/2026 · [Lượt 62](#hoi-0811)** · WebGL phần mềm dưới mưa, 12 giây mỗi cảnh. Tạo mới qua giao diện 8 cư dân, chưa xây thêm. Hồ sơ đông dựng sẵn 5 nhà cấp 2, 33 cư dân. Ghi chiều rộng (hạt), số mẫu, khoảng cách nhỏ nhất và mã cặp.

- `4175edc` · mới 768 (1489320407) 115 mẫu, 0,982 ô 6/801, đông 768 (82) 85 mẫu, 0,573 ô 0/24, mới 390 (727382600) 169 mẫu, 0,362 ô 6/801, đông 390 (82) 136 mẫu, 0,573 ô 0/24.
- `ea203e4` · mới 768 (1391795133) 118 mẫu, 1,000 ô 1/5, đông 768 (82) 93 mẫu, 0,573 ô 0/24, mới 390 (2061880766) 165 mẫu, 0,971 ô 800/801, đông 390 (82) 141 mẫu, 0,573 ô 0/24.
- Không có cặp trùng tọa độ trong 505 + 517 mẫu. Vẫn có che khuất ở tầm chơi khi nhiều ô sát nhau. Làng mới khác hạt. Không suy ra chen gần và trùng tọa độ cùng nguyên nhân hoặc kết luận ngoài khoảng đo.

**16/12/2026 · [Lượt 61](#kiem-bien-0810)** · WebGL phần mềm, mưa, 12 giây mỗi cảnh. Tạo mới qua giao diện 8 cư dân, chưa xây thêm. Hồ sơ đông dựng sẵn 5 nhà cấp 2, 33 cư dân. Ghi chiều rộng (hạt), số mẫu, khoảng cách nhỏ nhất và mã cặp.

- `bc87ea6` · mới 768 (3919672488) 117 mẫu, 0,824 ô 6/801, đông 768 (82) 89 mẫu, 0,573 ô 0/24, mới 390 (230505675) 173 mẫu, 0,391 ô 6/801, đông 390 (82) 139 mẫu, 0,573 ô 0/24.
- `815af41` · mới 768 (3491097226) 111 mẫu, 0,360 ô 6/801, đông 768 (82) 87 mẫu, 0,573 ô 0/24, mới 390 (3938547460) 166 mẫu, 0,615 ô 6/801, đông 390 (82) 137 mẫu, 0,573 ô 0/24.
- Không có trùng tọa độ trong 518 + 501 mẫu. Vẫn có người che nhau ở tầm chơi, nhất là khi cùng che ô ở làng đông. Làng mới khác hạt. Chưa quy hai hiện tượng về cùng nguyên nhân hoặc kết luận ngoài khoảng lấy mẫu.

**16/12/2026 · [Lượt 60](#sa-ban-089)** · Mưa, 12 giây mỗi cảnh trên Chromium WebGL phần mềm. [Làng mới](docs/audit/2026-12-16/lang-moi.jpg) tạo qua giao diện, 8 cư dân chưa xây thêm. [Làng đông](docs/audit/2026-12-16/lang-dong.jpg) thêm 5 nhà cấp 2, 33 cư dân. Sau tên cảnh là chiều rộng (hạt), số mẫu, khoảng cách nhỏ nhất và cặp mã.

- `5bb4f48` · mới 768 (1290394074) 114 mẫu, 0,360 ô 6/801, đông 768 (82) 89 mẫu, 0,573 ô 0/24, mới 390 (1769818731) 153 mẫu, 0,362 ô 6/801, đông 390 (82) 76 mẫu, 0,573 ô 0/24.
- `b4ef9b6` · mới 768 (3466382892) 109 mẫu, 0,967 ô 800/801, đông 768 (82) 91 mẫu, 0,573 ô 0/24, mới 390 (1338825931) 177 mẫu, 0,960 ô 800/801, đông 390 (82) 140 mẫu, 0,573 ô 0/24.
- Không có trùng tọa độ trong 432 + 517 mẫu. Vẫn đứng gần và che nhau theo góc nhìn, rõ hơn ở làng đông. Làng mới khác hạt, không so mức cải thiện và không kết luận hai mật độ cùng nguyên nhân. Mục 60 không đổi cư dân.

**16/12/2026 · [Lượt 59](#bien-088)** · Main `334a62c`, WebGL phần mềm trời mưa, 12 giây mỗi cảnh. Làng vừa tạo qua giao diện chưa xây thêm có 8 cư dân, ở 768 và 390 lần lượt 117 và 169 mẫu, gần nhất 0,974 ô (800/801) và 0,865 ô (6/801). Làng đông hạt 82, thêm 5 nhà cấp 2 có 33 cư dân, 84 và 142 mẫu, gần nhất 0,573 ô (0/24). Không có tọa độ trùng trong 512 mẫu. Cư dân vẫn che nhau ở góc nhìn đầu, rõ hơn khi đông. Chưa kết luận hai mật độ có cùng nguyên nhân. Mục 59 không đổi mã cư dân.

**16/12/2026 · 01 giờ 15** · [Lượt 58](#xuong-087). WebGL phần mềm, mưa, 12 giây mỗi cảnh. Trên `0b52d55`, 470 mẫu. Trên `0d852da`, 494 mẫu. Làng vừa tạo qua giao diện, chưa xây thêm, 8 cư dân, khoảng cách nhỏ nhất 6/801 ở 390 và 768 lần lượt 0,762 và 0,360 ô trước, 0,865 và 0,915 ô sau. Làng đông hạt 82, thêm 5 nhà cấp 2, 33 cư dân, cặp 0/24 gần nhất 0,573 ô cả hai khổ và hai bản. Vẫn có che hình ở góc nhìn mặc định. Không có cặp trùng tọa độ trong mẫu. Làng mới có hạt khác nhau, không suy ra tiến bộ hay nguyên nhân chung. Giữ trạng thái đã xử lý của lỗi trùng vị trí.

**16/12/2026 · 00 giờ 15** · [Lượt 57](#thuoc-086). Main `a95cfbf`, Chromium 131, WebGL phần mềm, mưa, 12 giây mỗi cảnh. Làng vừa tạo qua giao diện, chưa xây, 8 người, 390 và 768 lần lượt 149 và 113 mẫu, cặp 2/6 cách 2,445 ô ở cuối, gần nhất ở khổ nhỏ 6/801 cách 0,579 ô. Làng đông hạt 82, năm nhà cấp 2, 33 người, 108 và 79 mẫu, cặp 0/24 gần nhất 0,573 ô. Không thấy trùng tọa độ trong 449 mẫu. Vành nón vẫn có thể che nhau ở tầm chơi. Chưa kết luận hai cảnh có cùng nguyên nhân.

**15/12/2026 · 21 giờ 13** · [Lượt 56](#tui-085). Main `1e39853`, WebGL phần mềm, mưa, 12 giây mỗi cảnh. 768 rồi 390, làng mới và đông xen kẽ, 81 + 81 + 172 + 133 = 467 mẫu. Không có cặp trùng tọa độ. Làng vừa tạo qua UI, chưa xây, 8 người, cặp 2/6 cách 2,445 ô, có lúc 6/801 gần 0,360 ô ở 390. Làng thử hạt 82 với năm nhà cấp 2, 33 người, cặp 0/24 gần nhất 0,573 ô. Ở 106% một số vành nón vẫn che nhau. Không suy ra cùng nguyên nhân hoặc hiệu năng trên máy thật.

**15/12/2026 · 20 giờ 05** · [Lượt 55](#can-cu-084), trước thay đổi trên main `5d67f75`. Mưa, Chromium WebGL phần mềm, mỗi khổ và mật độ khoảng 12 giây. Làng mới tạo từ giao diện, 8 cư dân, cặp 2/6 cách 2,445 ô. Làng hạt 82 dựng năm nhà cấp 2, 33 cư dân, gần nhất 0/24 cách 0,573 ô. Không thấy trùng tọa độ qua 498 mẫu (106 + 88 + 166 + 138). Chưa loại trừ che nhau do góc nhìn, không suy ra chung nguyên nhân. Mục 55 không thay đổi 3D.

**15/12/2026 · 19 giờ 02** · [Lượt học liệu](#so-kham-pha). Main `aa678fc`, Chromium WebGL phần mềm, mưa, mỗi cảnh khoảng 12 giây ở mỗi khổ. Làng mới qua giao diện chưa xây thêm có 8 người, cặp 2 và 6 cách 2,445 ô. Làng hạt 82 thêm năm nhà cấp 2 có 33 người, gần nhất cặp 0 và 24 cách 0,573 ô. Không ghi nhận trùng tọa độ trong 293 mẫu (66 + 59 + 88 + 80). Vẫn có thể che nhau theo góc máy. Không gộp nguyên nhân.


**15/12/2026 · 18 giờ 15** · [Lượt sân chung](#san-082) · Thử lại main 0.8.1 trong mưa, WebGL phần mềm. Làng mới tạo qua giao diện, cặp 2 và 6 cách 2,445 ô. Hạt 82 thêm năm nhà cấp 2, gần nhất 0 và 24 cách 0,573 ô. Tổng 334 mẫu ở hai khổ, không thấy trùng tọa độ. Có lúc người đi cách nhau 0,36 ô. Không suy ra cùng nguyên nhân hay đã hết che khuất.

**15/12/2026 · 16 giờ 04 · Đã xác minh trên [main 0.8.1](https://github.com/linhhuynh3112-cyber/lang-trang/commit/c16b4b574fd7a15e82b552f5233459b4ca02457c) sau [#87](https://github.com/linhhuynh3112-cyber/lang-trang/pull/87)** · Chơi lại [phiếu 53](docs/53.md) trong [lượt giao rau](#giao-rau-081). Ở làng tạo qua giao diện chưa xây thêm, cặp 2 và 6 từ 0,414 lên 2,445 ô, trước sửa chỉ đứng sát nhau. Ở làng dựng năm nhà cấp 2, hạt 82, trước sửa trùng tọa độ hai cặp 5/27 và 23/31. Trên main mới, gần nhất 0/24 cách 0,573 ô. Kết quả vị trí khớp nhánh ở cả 40 mẫu theo cảnh, khổ, góc, độ phóng và thời tiết.

Đóng phần chỗ đứng đã kiểm tra. Không suy ra hai triệu chứng cùng nguyên nhân. Nón và ô có thể che nhau theo góc máy, người đi có thể lướt sát nhau. Thử tiếp ở làng đông xây dần qua giao diện. Nếu trùng điểm làm việc hoặc chen lại ở bếp, mở lại đúng mã này ở đầu P2. Các lần thử dưới đây giữ nguyên theo thời điểm ghi.

**15/12/2026 · 15 giờ 29 · Chờ xác minh trên main** · [Mục 53 · #87](https://github.com/linhhuynh3112-cyber/lang-trang/pull/87) · [Phiếu, ảnh và chuỗi khung hình](https://github.com/linhhuynh3112-cyber/lang-trang/blob/7914a6b1237954ab4d9b9dae52ab3acacdaa3cda/docs/53.md). Thử trên main 0.8.0 `ca5e8bb` và nhánh 0.8.1 `7914a6b`. Cùng máy Chromium 131 Linux mô phỏng WebGL phần mềm, hạt 82, sáng nắng, giây 4, tâm (−1, 0), 144%, hai khổ, bốn hướng. Tọa độ lấy từ cảnh, không ước lượng theo ảnh.

- Làng chưa xây thêm, 2 và 6 cách 0,414 ô trước sửa, 2,445 ô sau sửa. Ở mức chơi 106% nhìn thấy khoảng trống cạnh bếp.
- Năm nhà cấp 2 như mẫu trước, cặp 5 và 27 cùng cặp 23 và 31 trùng chỗ trên main. Trên nhánh, cặp gần nhất 0 và 24 cách 0,573 ô. Quan sát riêng 390 × 844 khi chuyển sang mưa, ở 4,1 rồi 4,4 và 4,8 giây. Chưa thấy trùng lại, một số ô vẫn che nhau theo góc nhìn.
- Điểm dừng cũ có thể lặp và hai người có thể né dọc cùng đường. Nhánh đặt chỗ khi lập chuyến và cho bước ngang khi gặp người đứng yên. Hai biểu hiện chưa đủ để khẳng định cùng nguyên nhân. Không đổi lịch, nghề hay dữ liệu sản xuất.

Đo độc lập trên nhánh, mỗi cảnh chạy liên tục ít nhất 60 giây. Tạo làng qua giao diện, sau đó mở ngoại tuyến hồ sơ thử đông. Đếm ID không âm kể cả 800 và 801. Khoảng cách theo ô, mỗi lần lấy mẫu dùng một danh sách vị trí vừa vẽ. Không thấy trùng chính xác trong các mẫu dưới đây.

| Hồ sơ và hạt | Rộng | Số ID | Số mẫu | Nhỏ nhất 2 và 6 | Cặp gần nhất và khoảng cách |
|---|---:|---:|---:|---:|---|
| Mới · 3407727025 | 390 | 8 | 188 | 2,445 | 6 và 801 · 0,823 |
| Đông · 82 | 390 | 33 | 147 | 1,738 | 7 và 26 · 0,333 |
| Mới · 1551457166 | 768 | 8 | 131 | 2,445 | 1 và 7 · 0,684 |
| Đông · 82 | 768 | 33 | 72 | 1,738 | 7 và 26 · 0,267 |

Mô phỏng logic riêng 10 lần/giây qua đổi ca vẫn có người đi sát nhau, có lúc khoảng 0,04 ô trong làng đông. Chưa suy ra đã hết che khuất. Thử bổ sung 216 cấu hình với 20.685 vị trí ở các buổi có giảm chuyển động không thấy trùng. Cần kiểm tra lại đúng bản trên main sau hợp nhất, cả lúc người đi ngang nhóm đang làm việc và khi chạm chọn dưới ô. [Nhật ký](#audit-cu-dan-53).

**15/12/2026 · 15 giờ 03 · main 0.8.0 `10ff816`** · Hạ, chiều mưa, WebGL phần mềm, DPR 1, chỉ tính cư dân có ID không âm. Đo riêng hai tình huống, giữ đầu P2. Đề xuất 53 chờ duyệt.

| Hồ sơ khi chạy khoảng 21 giây | 390 × 844 | 768 × 1024 | Cặp gần nhất |
|---|---|---|---|
| Tạo qua giao diện, chưa xây thêm, 8 người | 115 mẫu, 0,275 ô | 102 mẫu, 0,276 ô | 2 và 6 |
| Hồ sơ thử 82, 5 nhà cấp 2, 33 người | 64 mẫu, 0,00448 ô | 60 mẫu, 0,00440 ô | 12 và 23 |

Không thấy khoảng cách bằng 0 trong các mẫu động. Thử độc lập bằng cách giữ thời gian vẽ ở 4.000 ms từ đầu, tâm (−1, 0), 144%, xoay bốn hướng trên mỗi khổ. [Làng mới](docs/audit/2026-12-15/080-mua-moi.jpg) có cặp 2 và 6 cách 0,414 ô, không có cặp trùng. [Làng đông](docs/audit/2026-12-15/080-mua-dong.jpg) có 23 và 31 trùng chính xác tại x = 1,188 và y = −0,3 trong cả tám phép đo, giống cảnh nắng lượt trước. Nhà đặt ở hàng 2, cột −4, −3, −1, 0, 1. Ảnh hướng đầu chỉ minh họa độ che, tọa độ lấy từ cảnh. Chưa xác định thời lượng trùng khi chơi hay nguyên nhân chung. [Môi trường và nhật ký](#kiem-tra-san).

**15/12/2026 · 14 giờ 07 · main 0.8.0 `10ff816`** · Chromium 131 Linux, WebGL phần mềm, sáng nắng, DPR 1. Hai phép đo độc lập, chỉ tính ID không âm. Không suy ra cùng nguyên nhân.

| Hồ sơ | Khổ | Số mẫu vị trí trong khoảng 16 giây | Khoảng cách nhỏ nhất theo ô | Trùng đúng khi chạy |
|---|---|---:|---|---|
| Mới, 8 cư dân, hạt 550046660 | 390 × 844 | 122 | 2 và 6 cách 0,275 | Không thấy |
| Mới, 8 cư dân, hạt 2640880160 | 768 × 1024 | 70 | 2 và 6 cách 0,304 | Không thấy |
| Đông, 33 cư dân, hạt 82 | 390 × 844 | 88 | 12 và 23 cách 0,0044 | Không thấy |
| Đông, 33 cư dân, hạt 82 | 768 × 1024 | 47 | 12 và 20 cách 0,0093 | Không thấy |

- Làng mới qua Bắt đầu xây làng → Chọn thị trưởng → Tạo làng, chưa xây thêm. Làng đông dựng riêng từ Người, nữ, Trái Đất, thung lũng, 17 bài Toán, năm nhà cấp 2 tại x = −4, −3, −1, 0, 1 và y = 2. Quan sát mỗi lần Scene thay mảng residentPoses. Ở khổ lớn thu được ít mẫu hơn, không dùng số này làm FPS máy thật.
- Đối chứng khác với chạy liên tục. Khởi tạo lại và cố định thời gian vẽ Scene ở 4000 ms ngay từ đầu, tâm (−1, 0), phóng 144%, bốn hướng cách nhau 90°. [Làng mới](docs/audit/2026-12-15/080-start.jpg) hạt 822498086 và 1735507537 theo thứ tự hai khổ, cặp 2 và 6 cách 0,414 ô, không thấy trùng. [Làng đông](docs/audit/2026-12-15/080-five.jpg) cặp 23 và 31 trùng đúng (1,188 ô theo x và −0,300 ô theo y) cả bốn hướng ở hai khổ. Đây là cảnh cố định, chưa chứng minh thời lượng trùng trong lúc đi. Đề nghị kiểm tra thêm đường tới điểm làm việc, giữ đầu P2 và chờ duyệt.

**15/12/2026 · 13 giờ 11** · Main `faf9464`, Chromium 131 Linux, WebGL phần mềm, gió cố định, chạm mô phỏng. Lấy mẫu khoảng 12 giây sau khi có vị trí. [Làng mới](docs/audit/2026-12-15/gio-12s-moi.jpg) tạo qua giao diện, chưa xây thêm, 8 cư dân có ID không âm. Cặp 2 và 6 cách 0,275 ô ở 390 × 844 (hạt 4190163414), 0,288 ô ở 768 × 1024 (36002002). [Làng đông](docs/audit/2026-12-15/gio-12s-dong.jpg) dùng hồ sơ dựng hạt 82, 17 bài Toán và năm nhà cấp 2, 33 cư dân. Cặp đó cách 0,486 và 0,485 ô. Ở tầm chơi vẫn khó tách hình người quanh sân. Không ghi nhận hai ID trùng tọa độ ở bốn thời điểm lấy mẫu. Không bác bỏ lần trùng trước hoặc quy hai trường hợp về cùng nguyên nhân. Giữ đầu P2, chờ duyệt sửa.

**15/12/2026 · 12 giờ 06** · Main `faf9464`, Chromium 131 Linux WebGL phần mềm, nắng cố định. Sau khoảng 6 giây, [làng mới](docs/audit/2026-12-15/nang-6s-moi.jpg) qua giao diện mặc định, chưa xây thêm, 8 ID không âm, cặp 2 và 6 cách 0,332 ô ở 390 × 844 (hạt 874674297) và 0,320 ô ở 768 × 1024 (302245311). [Làng đông](docs/audit/2026-12-15/nang-6s-dong.jpg) dựng hạt 82, 17 bài và 5 nhà cấp 2 như mẫu 09 giờ 16, 33 ID không âm. Cùng cặp cách 0,486 và 0,543 ô. Người vẫn che nhau ở sân. Không thấy trùng tọa độ trong bốn khung đo, chưa suy ra nguyên nhân chung. Giữ đầu P2, cần duyệt riêng ngoài Mục 52.


**15/12/2026 · 11 giờ 02** · Main `faf9464`, Chromium 131 Linux, WebGL phần mềm, chạm mô phỏng, mưa cố định. Lấy mẫu sau khoảng 9 giây. Tạo làng mặc định từ hồ sơ trắng qua giao diện, chưa xây thêm, 8 cư dân có ID không âm. Cặp 2 và 6 cách 0,278 ô ở 390 × 844 (hạt 97644097) và 0,318 ô ở 768 × 1024 (54559028). Dựng lại làng hạt 82 với 17 bài và năm nhà cấp 2 như mẫu 09 giờ 16. Trong 33 ID không âm, cặp này cách 0,486 ô ở cả hai khổ. Cụm ô che mưa vẫn che nhau, chưa ghi nhận cặp trùng tọa độ đúng lúc lấy mẫu. Không suy ra cùng nguyên nhân. Giữ đầu P2, chưa sửa ngoài phiếu. [Sân mới](docs/audit/2026-12-15/mua-9s-moi.jpg) · [Sân đông](docs/audit/2026-12-15/mua-9s-dong.jpg).


**15/12/2026 · 10 giờ 09** · Main `faf9464` · Chromium 131 Linux WebGL phần mềm. Cố định mưa, chạm qua ba bước tạo làng mặc định, lấy mẫu sau khoảng 4 giây. [Sân chưa xây thêm](docs/audit/2026-12-15/mua-moi.jpg) có 8 ID không âm, cặp 2 và 6 cách 0,309 ô (390 × 844, hạt 3631754834) và 0,304 ô (768 × 1024, hạt 3421332095). [Làng đông](docs/audit/2026-12-15/mua-dong.jpg) dựng hạt 82, 17 bài và năm nhà cấp 2 như mẫu 09 giờ 16, 33 ID không âm. Cùng cặp cách 0,527 và 0,525 ô. Ô che mưa che khuất người ở sân. Không có cặp trùng tọa độ trong các khung đo, chưa loại trừ trùng ở lúc khác hay xác định cùng nguyên nhân. Giữ đầu P2, ngoài phiếu 52, chờ duyệt.

**15/12/2026 · 09 giờ 16** · Main `faf9464`, Chromium 131 Linux WebGL phần mềm, chạm mô phỏng, sáng nắng cố định. Từ hồ sơ trắng, Bắt đầu xây làng → Chọn thị trưởng → Tạo làng, chưa xây thêm. Sau khoảng 4 giây, cặp 2 và 6 cách nhau 0,317 ô ở 390 × 844 (hạt 2388502946), 0,304 ô ở 768 × 1024 (3955427687). [Ảnh sân mới](docs/audit/2026-12-15/main-070-start.jpg). Hồ sơ dựng riêng hạt 82, 17 bài, thêm 5 nhà cấp 2 tại y = 2, x = −4, −3, −1, 0, 1. [Cụm người che nhau](docs/audit/2026-12-15/main-070-five.jpg) trong 33 nhân vật có ID không âm. Không thấy khoảng cách bằng 0 tại hai mẫu lần này, chưa bác bỏ trùng tọa độ ở thời điểm khác. Giữ đầu P2, chưa sửa chuyển động. Cần duyệt riêng.

**15/12/2026 · 06 giờ 48 · Ưu tiên đầu P2** · Chủ dự án phản ánh cảnh vào làng thiếu tự nhiên. Tái hiện trên main 0.6.0 `8bb6acc`, Chromium Linux WebGL phần mềm, hai hồ sơ trắng. Chạm Bắt đầu xây làng → Chọn thị trưởng → Tạo làng theo mặc định. Chưa xây thêm, chưa đổi camera. Trong 12 giây đầu đã khó phân biệt người ở sân, chưa thấy chặn thao tác.

- [390 × 844, 106%](docs/audit/2026-12-15/san-390.jpg) · Hạt 3485923265, sáng nắng. Hai cư dân 6 và 2 cách nhau khoảng 0,30 / 0,33 / 0,27 ô ở ba lần lấy mẫu lúc vào sân, sau khoảng 4 và 12 giây. Người đi qua và người làm việc che nhau.
- [768 × 1024, 165%](docs/audit/2026-12-15/san-768.jpg) · Hạt 3906599389, sáng mưa. Khi vào sân, cặp 6 và 2 chỉ cách 0,30 ô. Ô che mưa chồng lên nhau. Ảnh cả hai khổ chụp sau khoảng 4 giây. Đây là chen gần, chưa chứng minh cùng nguyên nhân với trùng tọa độ ở làng đông.
- Đề xuất duyệt riêng việc tách điểm chờ, chia hướng đến và lệch thời điểm bắt đầu. Kiểm tra 60 giây từ lúc tạo, lúc tải lại và khi đổi ca, cả mưa, nắng và giảm chuyển động. Cần nhận ra từng người, chọn đúng Mầm và cư dân, giữ đường đi và sản lượng. Mục 51 không sửa chuyển động.

**15/12/2026 · 06 giờ 33** · Xác nhận trên main `8bb6acc` với làng đã xây qua UI, không cần sáu nhà. Hạt 82, 17 bài, ví thử 500 mỗi loại. Chromium Linux, Canvas 390 × 844 ngoại tuyến. Thêm và nâng nhà lên cấp 2 theo thứ tự x từ −4 đến 1, y = 2. Bỏ qua (−2, 2) do bị chặn đúng vì cắt lối nhà (−3, 2). Còn 250 vàng, 360 năng lượng, 500 ngoại giao. Đổi sang Mặt Trăng rồi về và khôi phục thành công. Dùng bản lưu năm nhà mới trong Scene WebGL phần mềm như dưới, bốn góc. [Ảnh 144%](docs/audit/2026-12-15/nam-nha.jpg). Ở giây thứ 4, ba cặp đang làm việc 30/29, 5/27 và 31/12 trùng vị trí ở cả bốn góc. Giữ P2, đề xuất phân chỗ đứng quanh đích, cần duyệt ngoài phiếu 51.

**Lỗi hiển thị · P2 · phát hiện và kiểm tra 15/12/2026.** Main `9af3a8a`, Chromium 158 Linux, WebGL phần mềm 390 × 844. Khó phân biệt người làm việc và đồ đang cầm. Chưa thấy chặn chơi.

1. Dùng Scene với Người 82 thung lũng, chỉ số thời kỳ 3, thêm nhà cấp 2 ở x từ −4 đến 1, y = 2 trong hồ sơ dựng. Tắt nhãn, sáng nắng, tâm (−1, 0), 144%, khung 4 giây. [Ảnh](docs/audit/2026-12-15/dong.jpg).
2. Mong đợi từng người có chỗ đứng. Thực tế hai người 30 và 33 cùng (−0,89, −3,30), nhiều người khác chen ở sân. Đây là phép thử tải, chưa xác nhận cùng mật độ qua xây dựng thông thường.
3. Mục 48 đối chiếu lớp che và theo chân. Thử tiếp bằng làng phát triển qua giao diện. Nếu cần đổi cách phân chỗ làm việc, trình duyệt phạm vi trước khi sửa lịch cư dân. Nghiệm thu với bốn góc quay, không xếp trùng điểm làm việc, giữ lối đi và sản lượng khi trở lại, đối chiếu Mục 51.

### LT-023

**Đã xác minh · 15/12/2026 · 14 giờ 07 · main 0.8.0 `10ff816` sau [#85](https://github.com/linhhuynh3112-cyber/lang-trang/pull/85)** · [Môi trường và giới hạn](#sau-85). [Đọc hiểu](tools/reading-smoke.mjs) · Hạt 7, Tiếng Việt 4 tập hai Bài 3 tr.17 liên quan đến tìm chi tiết và suy luận. Cơ bản tìm nhà văn hóa rồi sân trường, năng lượng 20 → 30 → 41. Nâng cao chọn sai, xin gợi ý, thoát và tải lại, đánh dấu từ, thử sai bước nhỏ rồi sửa. Từ việc kí tên để biết tác giả sang [dời tranh khỏi chỗ dột](docs/audit/2026-12-15/080-doc.jpg). Chọn ô D cũ và lí do cũ ở B đều giữ 36, chọn C mới lên 52. Báo cáo giữ hai đoạn. Trong 1.000 hạt mỗi mức, đề cơ bản mới không mở bằng “Ngày mai”, nâng cao có bốn mục đích. Bài dở 0.7.0 giữ nguyên cả câu cũ lệch thời gian để bảo toàn lịch sử. Chưa loại trừ nhớ tám cảnh.

**Lỗi học liệu · P1 · Phát hiện và kiểm tra 15/12/2026 · 13 giờ 11, giờ Việt Nam.** Trên main `faf9464` (0.7.0) và nháp `8414740` (0.8.0), chỉ cần nhớ một câu để nhận thưởng cho cả kỹ năng nâng cao. Ảnh hưởng trực tiếp đến đánh giá khả năng suy luận của trẻ. Đã sửa trên [#85 · bad4001](https://github.com/linhhuynh3112-cyber/lang-trang/blob/bad40018cafdf9502cf7e7de13bac51017cac9ea/PROGRESS.md#doc-hieu-52), chưa xác minh trên main.

- **Tái hiện** · Chromium 131 Linux, 390 × 844 và 768 × 1024, chạm mô phỏng, chuột và phím, Canvas ngoại tuyến. Hồ sơ riêng hạt 7, thời kỳ 1. Mở Luyện tập → Đọc hiểu thông tin, chọn sai, gợi ý, thoát, tải lại, sửa, đặt đồng hồ thử qua hạn rồi Ôn ngay. So hai mức bằng [kịch bản](https://github.com/linhhuynh3112-cyber/lang-trang/blob/bad40018cafdf9502cf7e7de13bac51017cac9ea/tools/reading-smoke.mjs).
- **Mong đợi** · Trẻ phải dùng chi tiết trong đoạn, tự sửa và vận dụng khi tình huống đổi. **Thực tế** · [Cơ bản](https://github.com/linhhuynh3112-cyber/lang-trang/blob/bad40018cafdf9502cf7e7de13bac51017cac9ea/docs/47-52/52-reading-place-main.jpg) kể “Ngày mai” nhưng hỏi “đã mang”. [Nâng cao](https://github.com/linhhuynh3112-cyber/lang-trang/blob/bad40018cafdf9502cf7e7de13bac51017cac9ea/docs/47-52/52-reading-purpose-main.jpg) và [ôn](https://github.com/linhhuynh3112-cyber/lang-trang/blob/bad40018cafdf9502cf7e7de13bac51017cac9ea/docs/47-52/52-reading-review-main.jpg) chọn cùng câu bảo vệ tranh ở D rồi C, ví 20 → 36 → 52. Trong 1.000 hạt, 158 câu cơ bản lệch thời gian, nâng cao chỉ có một đáp án đúng duy nhất xuyên suốt.
- **Cách sửa và thử lại** · [Đề mới](https://github.com/linhhuynh3112-cyber/lang-trang/blob/bad40018cafdf9502cf7e7de13bac51017cac9ea/docs/47-52/52-reading-purpose-pr.jpg) dùng chữ kí để tìm tác giả. [Khi ôn](https://github.com/linhhuynh3112-cyber/lang-trang/blob/bad40018cafdf9502cf7e7de13bac51017cac9ea/docs/47-52/52-reading-review-pr.jpg), mái dột khiến Lan dời giá tranh. Chọn D cũ hoặc câu chữ cũ ở B vẫn 36, chọn C mới lên 52. [Thử lại](https://github.com/linhhuynh3112-cyber/lang-trang/blob/bad40018cafdf9502cf7e7de13bac51017cac9ea/docs/47-52/52-reading-retry.jpg) giữ ô sai sau tải lại. Cơ bản tìm nhà văn hóa rồi sân trường, ví 20 → 30 → 41. Nhật ký hiện đúng hai đoạn. Bài 3 Tiếng Việt 4 tập hai trang 17 liên quan về kỹ năng, đoạn tự viết, chưa xác minh tương đương độ khó.
- **Nghiệm thu** · Sau khi Mục 52 lên main, thử lại cả hai khổ, bài dở cũ và mới, gợi ý đúng loại câu hỏi, không thưởng khi sai, chỉ thưởng một lần khi đúng, không đổi lịch sử. Bản sửa có 8 cảnh, 4 mục đích. Cùng mức, 1.000 cặp mỗi mức không lặp nội dung đáp án đúng liên tiếp nhưng vẫn trùng vị trí 263 lần cơ bản và 271 lần nâng cao. Chưa loại trừ học thuộc các cảnh. Đề xuất yêu cầu chỉ ra chi tiết làm bằng chứng cần duyệt riêng.

### LT-022

**Đã xác minh · 15/12/2026 · 14 giờ 07 · main 0.8.0 `10ff816` sau [#85](https://github.com/linhhuynh3112-cyber/lang-trang/pull/85)** · [Môi trường và giới hạn](#sau-85). [Phân số](tools/fraction-practice-smoke.mjs) · Cộng cùng mẫu và nhân, Toán 4 tập hai Bài 60 tr.74 và Bài 63 tr.86. Hạt 3, thử sai, gợi ý, Escape, tải lại ngoại tuyến, ô sai còn đánh dấu. Tính 5/20 + 5/20 rồi chuyển sang lượng sơn hai ngày 5/25 + 8/25. Nhân 3/9 × 3/11 rồi tìm diện tích trồng hoa 5/10 × 5/10. Mỗi hồ sơ tăng vàng 28 → 40 → 59. Cả bốn thứ hạng đều xuất hiện. Mẹo cũ chỉ đúng 250, 237, 276, 259 trên 1.000 hạt theo thứ tự cộng cơ bản, cộng nâng cao, nhân cơ bản, nhân nâng cao. Không có lựa chọn trùng trong mẫu. [Đổi bài sau lời giải](tools/book-review-smoke.mjs) và ôn đến hạn hạt 56, bấm lại A không tăng vàng, chọn B 12/50 mới lên 52. Bài dở từ 0.7.0 giữ đề, thứ tự đáp án và ví.

**15/12/2026 · 13 giờ 11** · Thử lại trên main `faf9464`, nháp `8414740` và [#85 · bad4001](https://github.com/linhhuynh3112-cyber/lang-trang/blob/bad40018cafdf9502cf7e7de13bac51017cac9ea/PROGRESS.md#doc-hieu-52). Chromium 131 Linux, 390 × 844 và 768 × 1024, chạm mô phỏng, chuột và phím, Canvas ngoại tuyến, hạt 3. Cộng và nhân phân số, thử sai, mở gợi ý, thoát, tải lại, tự sửa rồi tăng mức. Mẹo xếp tử số cũ đúng cả bốn mẫu trên main, sai cả bốn trên nhánh, vàng 28 → 40 → 59 khi tính đúng. Nhánh giữ ô sai khi quay lại, chờ main.

**15/12/2026 · 12 giờ 06** · Main 0.7.0 `faf9464` và [#85 · 8414740](https://github.com/linhhuynh3112-cyber/lang-trang/blob/84147401d3d4279e5fb78912727c2e2386227c74/PROGRESS.md) 0.8.0 nháp. Chromium 131 Linux Canvas 390 × 844 và 768 × 1024, thời kỳ 2, ngoại tuyến. Mở bài nhân phân số cơ bản → Gợi ý → Cùng làm bước đầu → chọn cộng rồi sửa thành nhân → xem lời giải → đổi bài → sai → thoát và tải lại → sửa → đặt đồng hồ thử qua hạn → Ôn ngay. Nhật ký có ba dòng kể cả mẫu, chỉ hai lần thưởng, vàng 28 → 40 → 52.

- Hạt 53, 10/80 rồi 2/56 cùng ở B. Hạt 56, 6/48 ở A, ôn 3/5 × 4/10, bấm A lần nữa vẫn 40 vàng. Chọn B (12/50) mới có 52. Hạt 56 trên nhánh giữ đáp án sai 4/48 khi quay lại. Với 1.000 hạt, câu 2 và 3 của cùng kỹ năng cơ bản trùng vị trí ở 259 ca nhân và 277 ca cộng. Có thể đoán trúng từng lần, chưa có bằng chứng trẻ tự vận dụng.
- Đã xem trực tiếp Toán 4 tập hai trang in 74 và 86 về cộng cùng mẫu và nhân phân số. [Màn hình trước](https://github.com/linhhuynh3112-cyber/lang-trang/blob/84147401d3d4279e5fb78912727c2e2386227c74/docs/47-52/52-page-main.jpg) · [Sau](https://github.com/linhhuynh3112-cyber/lang-trang/blob/84147401d3d4279e5fb78912727c2e2386227c74/docs/47-52/52-page-pr.jpg) · [Bảng đối chiếu](https://github.com/linhhuynh3112-cyber/lang-trang/blob/84147401d3d4279e5fb78912727c2e2386227c74/docs/47-52/52-bao-phu.md). Chưa có mô hình chia ô như sách cho phép nhân. Chưa chấm đủ hai mức ở mọi biến thể. Chờ xác minh trên main, chưa đóng mã.


**Lỗi học liệu · P1 · phát hiện và thử 15/12/2026 · 11 giờ 02** · Main 0.7.0 `faf9464`, nháp 0.8.0 `fa6ef4a` và [bản sửa 602becc](https://github.com/linhhuynh3112-cyber/lang-trang/blob/602becc9b2bb9dfa459f18916ee68aefa42191e8/PROGRESS.md). Tác động lớn tới việc luyện hai kỹ năng ở cả hai mức vì có thể lĩnh thưởng đều mà không tính. Chưa thấy sai số tiền hay trao trùng.

1. Chromium 131 Linux Canvas mô phỏng, 390 × 844 và 768 × 1024, mỗi phép một hồ sơ Người hạt 3 đặt thời kỳ 2. Vào Luyện tập Toán, thử sai, mở gợi ý, thoát, tải lại ngoại tuyến rồi thử chọn theo thứ tự tử số tăng dần. Chuyển từ cơ bản sang nâng cao qua Môn, mức bài và kỹ năng.
2. Mong đợi trẻ cần cộng hoặc nhân, nhận ra bước tính khi sai. Trên main xếp từ nhỏ tới lớn rồi lấy tử số thứ 2 và 3 cho cộng, thứ 1 và 2 cho nhân ở mức cơ bản và nâng cao tương ứng. Mỗi quy luật đúng 1.000/1.000 hạt từ 1 đến 1.000, số thứ tự câu 1. Khi quay lại còn gợi ý nhưng mất lựa chọn sai. [Cộng trước](https://github.com/linhhuynh3112-cyber/lang-trang/blob/602becc9b2bb9dfa459f18916ee68aefa42191e8/docs/47-52/52-add-main.jpg) · [Nhân trước](https://github.com/linhhuynh3112-cyber/lang-trang/blob/602becc9b2bb9dfa459f18916ee68aefa42191e8/docs/47-52/52-product-main.jpg).
3. Trên [#85](https://github.com/linhhuynh3112-cyber/lang-trang/pull/85), thay thứ hạng bằng cách tạo các tử số nhiễu khác nhau, giữ bốn phân số cùng mẫu. Câu đang làm từ bản cũ giữ bộ lựa chọn cũ. Khôi phục phương án đã nộp sai, đánh dấu “Thử lại” và nhắc phép tính. [Cộng sau](https://github.com/linhhuynh3112-cyber/lang-trang/blob/602becc9b2bb9dfa459f18916ee68aefa42191e8/docs/47-52/52-add-pr.jpg) · [Nhân sau](https://github.com/linhhuynh3112-cyber/lang-trang/blob/602becc9b2bb9dfa459f18916ee68aefa42191e8/docs/47-52/52-product-pr.jpg). Tỉ lệ đúng khi áp dụng mẹo cũ lần lượt 250, 237, 276, 259 trên 1.000 câu. Hạt 82 vẫn có thể tình cờ đoán trúng. Chưa kết luận trẻ đã hiểu.
4. Đợi xác minh main với `tools/fraction-practice-smoke.mjs`, cả hai mức, bốn vị trí thứ hạng đều xuất hiện, bốn lựa chọn khác nhau và chỉ một đáp án đúng. Thử thêm ôn khi đến hạn, đổi bài sau mẫu, mở lại bản cũ, ví và lịch sử không tăng khi sai. Phụ thuộc bộ câu lớp 4 và lưu bài dở. Cần đối chiếu SGK, không gắn nhãn đã duyệt. Chưa mở rộng ngoài phiếu 52.

### LT-017

**Đã xác minh · 15/12/2026 · 14 giờ 07 · main 0.8.0 `10ff816` sau [#85](https://github.com/linhhuynh3112-cyber/lang-trang/pull/85)** · [Môi trường và giới hạn](#sau-85). [Khôi phục](tools/review-recovery-smoke.mjs) · Hạt 82, hai thẻ. Ráp run hoặc chọn running ở câu Anna, kiểm tra sai, mở gợi ý, thử bước nhỏ ở trắc nghiệm, Escape, lưu mốc, tải lại ngoại tuyến. Sửa đúng rồi phục hồi mốc, vẫn thấy phần đã nhập, phản hồi và bước trợ giúp. Thêm s hoặc chọn runs chỉ tăng ngoại giao 8 → 16 một lần, một dòng đúng sau gợi ý. Ôn Peter, chọn cycles lên 24, báo cáo có hai dòng.

**15/12/2026 · 10 giờ 09** · Main `faf9464` → #85 `fa6ef4a`, Chromium 131 Canvas, cả hai khổ, ngoại tuyến. Ráp run, kiểm tra sai, mở gợi ý, lưu mốc Anh 82, hoàn thành rồi khôi phục. Main hiện dấu … và mất phản hồi. Trên nhánh còn run và phản hồi, thêm s nhận đúng một lần thưởng, ví Anh 8 → 16. Ví, bài dở, lịch ôn và lịch sử khớp mốc đã lưu. Kiểm tra tiếp hai lần nộp đồng thời và xác minh trên main.

**15/12/2026 · 09 giờ 16** · Main `faf9464` và bản nháp đầu `29e651f` so với [#85 `4dbd81d`](https://github.com/linhhuynh3112-cyber/lang-trang/commit/4dbd81d089bb76c695d97253fb103437fcc76944), hai khổ mô phỏng, hồ sơ Người 82, ngoại tuyến. Hiện tại đơn en-present. Ráp run cho Anna ____ to the library every morning. Kiểm tra, gợi ý, Escape, tải lại, mở bài. [Trước](https://github.com/linhhuynh3112-cyber/lang-trang/blob/4dbd81d089bb76c695d97253fb103437fcc76944/docs/47-52/52-rap-8000.jpg) mất cả chữ và phản hồi sai. [Sau](https://github.com/linhhuynh3112-cyber/lang-trang/blob/4dbd81d089bb76c695d97253fb103437fcc76944/docs/47-52/52-rap-8001.jpg) giữ run, còn phản hồi sai khi cuộn. Thêm s, kiểm tra, ngoại giao 8 → 16 và giữ sau tải lại. Trên nhánh chỉ lưu thứ tự thẻ đã nộp. Chờ xác minh main, thử lại mốc sao lưu và hai thẻ trình duyệt.

**15/12/2026 · 03 giờ 24** · Main `fbece3d`, cả hai khổ. Chọn running, xin gợi ý, Escape và tải lại ngoại tuyến còn trắc nghiệm và phản hồi sai. Sửa runs, ngoại giao 8 → 16. Giữ mở để thử ráp chữ, bước nhỏ, hai thẻ và khôi phục mốc với cùng câu.

**15/12/2026 · 02 giờ 29** · Main `ac9ae5d`, hai khổ mô phỏng. Câu Anna ____ to the library every morning. Chọn running, kiểm tra, gợi ý, Escape và tải lại ngoại tuyến. Mất cả nút đã chọn và phản hồi sai. Kiểm tra lại trong [Mục 49](docs/47-52/phieu.md#49) trước khi đóng mã.

**21 giờ 04 · 14/12/2026** · Tái hiện ở 390 × 844 trên main 787c070, cả khi tải lại ngoại tuyến. Giữ mã cũ. Mục 47 chỉ thay lối vào, không thay bản lưu câu hỏi.

**Lỗi duy trì lượt · P2 · Phát hiện và kiểm tra ngày 14/12/2026.** Main `b7301cd`, game 0.2.1, Chromium 158 Linux, 768 × 1024, giảm chuyển động, WebGL phần mềm, chạm mô phỏng, chuột và phím. Trẻ vẫn hoàn thành được bài và không mất điểm, nhưng bị mất ngữ cảnh của lần sai sau khi vô tình đóng bảng hoặc chuyển về làng.

1. Tạo làng Người mới, mở **Luyện tập → Tiếng Anh → Hiện tại đơn**. Nghe `Jack ____ to the village every morning.`, đổi sang trắc nghiệm, chọn sai `cycling`, nhấn **Kiểm tra**, nghe lại rồi mở gợi ý. [Trước khi thoát](docs/audit/2026-12-14/tieng-anh-truoc.jpg), game còn đáp án B, câu đã điền, phản hồi sai và gợi ý.
2. Nhấn Escape rồi mở **Luyện tập · Tiếp tục Tiếng Anh**. [Sau khi quay lại](docs/audit/2026-12-14/tieng-anh-sau.jpg), gợi ý và nhật ký `retry` vẫn còn, nhưng đáp án đã chọn, phản hồi **Chưa đúng** và chế độ trắc nghiệm đều mất. Bảng trở về ráp chữ trống. Tải lại khi ngoại tuyến cho cùng kết quả.
3. Mong đợi lượt đang làm trở lại cùng kiểu nhập, đáp án sai và phản hồi, để trẻ tiếp tục từ đúng điểm dừng. Cần lưu phần lựa chọn theo mã câu, từ chối dữ liệu cũ khi câu đã đổi và không biến một lần thử thành hai lần.
4. Nghiệm thu ở 390 × 844 và 768 × 1024 với ráp chữ và trắc nghiệm, cả sau Escape, tải lại, hai thẻ và khôi phục mốc. Thử sai, gợi ý, bước nhỏ rồi quay lại phải giữ đúng ngữ cảnh. Sửa đúng chỉ cộng 8 điểm ngoại giao một lần, lịch ôn và báo cáo vẫn ghi một lần tự sửa. Liên quan cơ chế học thích ứng Mục 29 và báo cáo Mục 35, cần duyệt trước khi triển khai.

### LT-015

**Đã xác minh · 15/12/2026 · 14 giờ 07 · main 0.8.0 `10ff816` sau [#85](https://github.com/linhhuynh3112-cyber/lang-trang/pull/85)** · [Môi trường và giới hạn](#sau-85). [Ngữ cảnh](tools/learning-coverage-smoke.mjs) · Cả hai mức, ngoài truyện và ba bối cảnh khung đèn, chậu cây, thẻ ngắm sao. Gợi ý → chọn trừ rồi sửa thành cộng → xem mẫu → tải lại → đổi câu. Đề và lời giải giữ ngữ cảnh, chưa thưởng khi xem mẫu, số câu đúng không tăng. Hạt 82, nhật ký phụ huynh giữ khung đèn cho 25 + 28 và 37 + 44, vàng 28 → 40 → 52.

**15/12/2026 · 10 giờ 09** · Mở rộng sang Góc phụ huynh. Main `faf9464` và nháp `4dbd81d`, hạt 82, cộng cơ bản ở xưởng đèn, tự sửa 25 + 28, ôn 37 + 44 rồi lọc nhật ký Toán. [Trước](https://github.com/linhhuynh3112-cyber/lang-trang/blob/fa6ef4a81e8d8c07fade5127ffd1eefae7c563e5/docs/47-52/52-report-main.jpg) đổi khung đèn thành chậu cây và hộp bút. [Sau](https://github.com/linhhuynh3112-cyber/lang-trang/blob/fa6ef4a81e8d8c07fade5127ffd1eefae7c563e5/docs/47-52/52-report-after.jpg) trên `fa6ef4a` giữ đúng hai đề bằng cách ghi bối cảnh xưởng. Bản cũ thiếu bối cảnh hiển thị đề gốc kèm cảnh báo. Đã thử đổi hồi và dữ liệu thiếu trường bằng kiểm thử. Xác minh lại trên main cả mẫu lẫn nhật ký, giữ kết quả, tiến độ và ví.

**15/12/2026 · 09 giờ 16** · Main `faf9464` và bản nháp đầu `29e651f` so với [#85 `4dbd81d`](https://github.com/linhhuynh3112-cyber/lang-trang/commit/4dbd81d089bb76c695d97253fb103437fcc76944), hai khổ mô phỏng, hồ sơ Người 82, ngoại tuyến. Nhập 59 ở 25 + 28, thoát và mở lại. Gợi ý → Cùng làm bước đầu → Trừ → Cộng → Xem lời giải. [Trước](https://github.com/linhhuynh3112-cyber/lang-trang/blob/4dbd81d089bb76c695d97253fb103437fcc76944/docs/47-52/52-mau-8000.jpg) chuyển sang chậu cây. [Sau](https://github.com/linhhuynh3112-cyber/lang-trang/blob/4dbd81d089bb76c695d97253fb103437fcc76944/docs/47-52/52-mau-8001.jpg) vẫn là khung đèn khi mở lại, vàng giữ 28. Chủ động đổi câu, [nhập 81 cho 37 + 44](https://github.com/linhhuynh3112-cyber/lang-trang/blob/4dbd81d089bb76c695d97253fb103437fcc76944/docs/47-52/52-van-dung.jpg) nhận 12 vàng, tải lại vẫn 40. Kiểm tra Mục 52 tiêu chí 1 và 3 với ba chương và ngoài truyện, hai mức. Chờ xác minh trên main.

**Lỗi P2 · Phát hiện và kiểm tra 14/12/2026** · [Main 90c7050](https://github.com/linhhuynh3112-cyber/lang-trang/commit/90c70500acde4b8f7b2c1bd119c06948637094c1) sau #66. Chromium 158 Linux ngoại tuyến, 390 × 844 và 768 × 1024 mô phỏng, Người · Trái Đất · thung lũng · hạt 82. Cả hai khổ đều đổi vật đếm đúng lúc trẻ cần đối chiếu bài mình vừa làm với lời giải. Phép tính và vàng vẫn đúng.

1. Vào Luyện tập → Toán → Giàn đèn trước sân. Trong “Môn, mức bài và kỹ năng”, chọn “Cộng số tự nhiên”, giữ Tự động · Cơ bản. Nhập 80 cho 37 + 44, Escape, tải lại, mở Luyện tập, sửa thành 81. Luyện thêm, mở gợi ý, cùng làm bước đầu, chọn Trừ rồi Cộng.
2. Với 33 và 41 khung đèn, chọn “Xem lời giải và đổi câu nhận thưởng”. Mong vẫn thấy đề khung đèn đến khi chủ động đổi câu. [Thực tế trước, sau, tải lại và đổi câu](docs/audit/2026-12-14/de-va-mau.jpg) cho thấy cùng câu số 3 thành 33 và 41 **chậu cây** ở nhà văn hóa, vẫn tính 74. Sau Escape và tải lại vẫn là chậu cây. Câu kế tiếp lại là khung đèn.
3. [Đối chứng nâng cao](docs/audit/2026-12-14/cong-nang-cao.jpg) giữ nguyên tấm thẻ. Trong [app.js](dist/app.js), đề Toán trong truyện dùng [workshopPrompt](dist/stories.js) còn bảng mẫu đọc `q.prompt`. Đề nghị dùng chung cách hiển thị theo chương, giữ nguyên dữ liệu câu, mã kỹ năng, bản lưu và quy tắc thưởng.
4. Có thể thử tiếp các chương khác. Cần duyệt phạm vi ngoài lộ trình trước khi sửa, liên quan Mục 29 và 35. Nghiệm thu cả hai mức, trong và ngoài truyện ở hai khổ. Trước, sau xem mẫu và khi mở lại phải khớp vật, đơn vị, số và phép tính. Xem mẫu ghi đúng một lượt mẫu, không tăng vàng hay số câu đúng. Chỉ đổi dữ kiện khi chọn câu mới và chỉ thưởng một lần khi làm đúng.

### LT-021

**Đã xác minh · 15/12/2026 · 14 giờ 07 · main 0.8.0 `10ff816` sau [#85](https://github.com/linhhuynh3112-cyber/lang-trang/pull/85)** · [Môi trường và giới hạn](#sau-85). Đề xuất đã thực hiện · Hiện tại đơn hạt 82. Ôn sau hạn mô phỏng chuyển Anna runs → Peter cycles. Chọn lại kỹ năng qua giao diện được Jack goes. Đổi sang nâng cao với Daisy và May, chọn paint theo chủ ngữ số nhiều và dấu hiệu thói quen, ngoại giao 24 → 36. Không lặp động từ ở 100 hạt mỗi mức trong kiểm thử. Dạng cơ bản vẫn có thể đoán theo đuôi, chưa có căn cứ về độ khó theo SGK Tiếng Anh 4.

**Đề xuất sư phạm · P2 · Phát hiện và thử 15/12/2026 · 10 giờ 09** · [Mục 52, tiêu chí 3](https://github.com/linhhuynh3112-cyber/lang-trang/pull/85). Nguy cơ nhớ nguyên từ để nhận thưởng ở một kỹ năng ôn lặp lại. Chưa quan sát học sinh.

1. Trên main `faf9464` và bản nháp `4dbd81d`, Chromium 131 Linux Canvas 390 × 844 và 768 × 1024, hạt 82. Chọn hiện tại đơn cơ bản, sửa Anna từ run thành runs, chuyển đồng hồ thử qua hạn rồi bấm Ôn ngay.
2. [Trước](https://github.com/linhhuynh3112-cyber/lang-trang/blob/fa6ef4a81e8d8c07fade5127ffd1eefae7c563e5/docs/47-52/52-review-main.jpg) đổi sang Lily nhưng vẫn chọn runs được điểm. [Sau](https://github.com/linhhuynh3112-cyber/lang-trang/blob/fa6ef4a81e8d8c07fade5127ffd1eefae7c563e5/docs/47-52/52-review-after.jpg) trên `fa6ef4a` đổi sang Peter và cycles. Cần chia động từ khác, vẫn có thể đoán theo đuôi. Chỉ là bài tham khảo A1 Movers.
3. Giữ cùng kỹ năng, đổi đáp án khi sinh câu kế, giữ câu đang làm và lịch ôn cũ. Kiểm thử 100 hạt ở mỗi mức, tải lại giữ nguyên câu. Chờ xác minh main với ôn đến hạn, tự chọn và chuyển độ khó. Phụ thuộc bộ tạo en-present. Chưa mở rộng sang kỹ năng khác.

### LT-020

**15/12/2026 · 06 giờ 48 · Đã xác minh trên main** · 0.7.0 `faf9464` sau [#84](https://github.com/linhhuynh3112-cyber/lang-trang/pull/84). [Chơi lại](tools/grove-smoke.mjs) trên Chromium Linux Canvas ngoại tuyến 390 × 844 và 768 × 1024, đối chiếu [WebGL và ảnh trước sau](PROGRESS.md#tien-do-51). Trong phút đầu, Xây dựng cho xem ngay đường vào, số dư và phần góp. Cả bốn lượt khớp dự báo. Giao một lần sau khi xây còn 3 giỏ, theo dấu còn 1. Nhấn đúp, tải lại vẫn một ca. Hết lượt còn lối học. Góp hạt tốn 2 giỏ, nhánh thiếu bị chặn, nhánh đủ còn 1 và 14/14/8.

**Đề xuất P2 · Phát hiện và kiểm tra 15/12/2026 · 06 giờ 33** · `8bb6acc`, 0.6.0, Người 82, Trái Đất thung lũng, sáng nắng. Chromium Linux, WebGL phần mềm 390 × 844 và 768 × 1024, hồ sơ riêng, chạm, chuột, phím và tải lại ngoại tuyến. Thường gặp khi mở Xây dựng, vẫn tự tính được nếu chuyển qua lại giữa các bảng.

1. Từ cùng bản lưu, so sánh đặt vườn (−4, 1) và tìm dấu bướm ở (−4, 2). Thử ô nước (5, 1), hủy rồi làm lại. Chọn giao dụng cụ khi kho trống, đổi sang giao một phần ăn. Ví và lượng còn lại khác nhau nhưng danh sách xây chỉ cho biết sản lượng riêng. Sau bốn bài, muốn góp hai giỏ cho kho giống thì phải tự nối thông tin từ ba bảng.
2. [Phiếu 51](docs/47-52/phieu.md#51) cho phép so sánh trước khi trả tiền. Dùng dự báo ca, lối đi và địa điểm thực. Nghiệm thu khi cả hai dự báo khớp kho sau giao, ca không lặp sau tải lại, còn đường học khi cạn lượt. Nhánh `codex/nga-re-51` thử được 3 và 1 giỏ, còn 5 bộ học liệu ở cả hai nhánh. Chờ xác minh sau hợp nhất. Phép cộng trừ số lượng hỗ trợ lập kế hoạch, chưa có căn cứ quy thành một bài SGK.

### LT-019

**15/12/2026 · 05 giờ 38 · Đã xác minh trên main** · 0.6.0 `8bb6acc` sau [#83](https://github.com/linhhuynh3112-cyber/lang-trang/pull/83). Chơi lại [hai thứ tự](tools/promise-smoke.mjs) với cùng thiết lập Người 82. Trong phút đầu sau khi đặt tên món, em thấy Mực còn xếp sách và chọn giúp Mầm hay Vừng trước. [Giỏ trước](docs/47-52/50-gio.jpg) có thuyền giấy, [bàn trước](docs/47-52/50-ban.jpg) có Mực cùng ăn. Lời bạn và sổ khớp sau khi làm nốt việc kia, mở lại ngoại tuyến và đổi hành tinh. Một kiện, ví 28/20/8. Đạt phiếu 50. Làng 83 đổi lời nhắn, chọn vị trí cũ bị báo sai ở cả hai nhánh. Vẫn có thể đoán lần hai, chưa đo được việc tự vận dụng của trẻ.

**15/12/2026 · 05 giờ 30** · Main `5a03e21` vẫn thiếu dòng kể lại ở cả hai thứ tự. Bản thử `codex/hen-50` (cây Git `3948019` trước đồng bộ tài liệu) có lời nhắn cho Mực, hai kết quả khác nhau và sổ ghi thứ tự. Chờ kiểm tra trên main sau khi hợp nhất. Giới hạn kể chuyện còn lại là cảnh bếp chỉ hiện kết quả, chưa thấy Mầm trên đường đưa cơm. Hai nút có thể được thử lần lượt. Chưa có quan sát học sinh, cần duyệt trước khi mở rộng phạm vi.

**Đề xuất kể chuyện · P2 · 15/12/2026, phát hiện và kiểm tra trên main `fbece3d`** · Mỗi lượt đến bếp đều gặp, vẫn làm xong việc. Chromium Linux, Người 82, mô phỏng chạm 390 × 844 và giảm chuyển động 768 × 1024, chuột và phím, ngoại tuyến.

1. Sau chuyến rau chọn Súp nắng đầu mùa. Hẹn Mầm, thoát và mở lại, đan quai, xem Sổ thị trưởng rồi làm bàn. Đảo thứ tự ở khổ lớn. Vật trong bếp thay đổi đúng nhưng sổ chỉ ghi “Chuyến xe của Mầm”. Làm xong cả hai thì cảnh giống nhau, không còn thấy lựa chọn nào đã giúp ai trước.
2. Trong [phiếu 50](docs/47-52/phieu.md#50), nối hai việc với nhu cầu của một người bạn. Để lời hẹn đầu quyết định cách giúp, có thể trở lại sau khi nghỉ. Nghiệm thu khi hai thứ tự để lại hai kết quả phân biệt trong cảnh, lời cư dân và sổ khớp với đồ đã làm sau tải lại, xem lại và đổi hành tinh. Không cộng thêm kiện hay tiền. Phụ thuộc bếp sau chuyến rau, không mở rộng kinh tế.

### LT-011

**Đã xác minh 15/12/2026 · 03 giờ 24** · Sau [#80](https://github.com/linhhuynh3112-cyber/lang-trang/pull/80), main `fbece3d`, cả hai khổ. Thử riêng bốn mảnh và câu chỉ có lời yêu cầu với mái nhà. Bác chờ ở ngã ba khi câu thiếu, nhắc đúng phần còn thiếu khi chỉ chọn cây bàng và yêu cầu đổi nếu chọn ao. Ghép đủ nhưng sai, mở lại ngoại tuyến rồi sửa ở thẻ hai, thấy Mực nhận thư. Một dấu, một kiện, ví không đổi. Xem [ảnh và kịch bản](PROGRESS.md#tien-do-49).

**15/12/2026 · 02 giờ 29** · Main `ac9ae5d`, hai khổ mô phỏng. [Chọn đúng mỗi mốc](docs/audit/2026-12-15/390partial.jpg) vẫn bị hỏi lại. [Sai mốc](docs/audit/2026-12-15/390wrong.jpg) rồi mở lại và [sửa đúng](docs/audit/2026-12-15/390right.jpg) thì cảnh bị thay bằng bếp, không thấy trao thư. Kiểm tra lại trong [Mục 49](docs/47-52/phieu.md#49) trước khi đóng mã.

**Lỗi phản hồi · P2 · Phát hiện và kiểm tra 14/12/2026.** [Main f4ea9d9](https://github.com/linhhuynh3112-cyber/lang-trang/commit/f4ea9d99cf3de0ab526f4debde854a2dbe4470d3), Chromium 158 Linux ngoại tuyến, WebGL phần mềm, 390 × 844 và 768 × 1024 mô phỏng. Dễ khiến trẻ bỏ mốc đã tìm đúng khi cần sửa cấu trúc câu. Vẫn tự sửa được, chưa thấy sai thưởng.

1. Giao rau cho Vừng, vào “Gửi lời chỉ đường”. Mực đợi ở nhà mái xanh cạnh cây bàng. Chọn riêng “cạnh cây bàng” rồi “Cho người giao thư đi thử”. Hình cho thấy người đưa thư cạnh nhà bên cây bàng, nhưng game hỏi “Bên cạnh nhà cần có gì nữa?”. Xin giúp vẫn hỏi chi tiết phân biệt hai nhà.
2. [Thử riêng bốn mảnh ở 390 × 844](docs/audit/2026-12-14/bon-manh.jpg). Câu hỏi giống nhau dù người giao thư đứng giữa, cạnh ao hay cạnh cây. [Ở 768 × 1024](docs/audit/2026-12-14/gui-thu.jpg), từ trái sang phải là mốc đúng đứng riêng, câu đủ nhưng sai mốc sau tải lại, đổi mốc và kết quả. Với câu đủ, game chỉ rõ đã tới ao và cần tìm cây bàng.
3. Mong đợi phản hồi phân biệt thiếu lời dẫn và sai địa điểm. Ví dụ khi đã có mốc đúng, “Em đã tìm đúng cây bàng. Hãy bắt đầu bằng lời yêu cầu rồi tả mái nhà. Đặt mốc này cuối câu nhé.” Để trẻ tự ghép. Kiểm tra [phản hồi và gợi ý](dist/cart-journey.js), [vị trí người giao thư](dist/cart-art.js) và tên truy cập của hình. Ngoài 39–46, cần duyệt trước khi sửa.
4. Nghiệm thu trên hai khổ với từng mảnh riêng, câu thiếu mốc, sai mốc và đúng. Lời nhắc và mô tả hình phải khớp với lựa chọn, không hỏi lại mốc đã đúng. Thoát và mở lại giữ câu dang dở, tự sửa và thử lại chỉ có một dấu hoàn tất, không tăng ví hoặc số kiện.

**Thử lại 14/12/2026 trên main `c7fa895`** · Ở cả hai khổ sau khi chêm kệ, chọn riêng “cạnh cây bàng” vẫn bị hỏi nhà cạnh gì. Bỏ và ghép đủ câu thì tìm đúng Mực. LT-011 còn mở.

### LT-008

**Đã xác minh ngày 15/12/2026 lúc 01 giờ 23** · [#76](https://github.com/linhhuynh3112-cyber/lang-trang/pull/76), main `9af3a8a`. Chromium 158 Linux, 390 × 844 và 768 × 1024, ngoại tuyến. [Kịch bản](tools/hud-smoke.mjs) chạm riêng Mầm và củ cà rốt, có và không có diều, đều mở cận cảnh. Lời mời chỉ nhận một lần khi chọn riêng. [Ảnh so sánh](PROGRESS.md#tien-do-47-52).

**15/12/2026 · 00 giờ 28** · Main `35fa2a6` vẫn nhận nhầm chạm ở 390 × 844. Tại (171, 365), lời mời phủ y = 329–388. Bản thử 0.3.0 trên `codex/ui-47` cùng gốc đặt nút ở y = 687–741. Tại 768 × 1024, Mầm ở (351, 441) vẫn nhận chạm trên cả hai bản. [Hồ sơ đối chiếu](#kiem-tra-47). Sau hợp nhất, chạy lại cả hai khổ có và không có sự kiện trước khi đóng.

**21 giờ 04 · 14/12/2026** · Đã duyệt trong Mục 47. [Kiểm tra lại trên main 787c070](docs/audit/2026-12-14/dieu-390.jpg) với tình huống diều cố định. Điểm (171, 365) vẫn kích hoạt lời mời. Kiểm tra trên nhánh rồi xác minh lại trên main trước khi đóng.

**Lỗi giao diện · Phát hiện và kiểm tra ngày 14/12/2026 · P2.** [Main b544728](https://github.com/linhhuynh3112-cyber/lang-trang/commit/b5447288dcb612ba236c0c5be15e30f083cd5ffd), Chromium 158 Linux, WebGL phần mềm, cảm ứng mô phỏng 390 × 844, ngoại tuyến. Lỗi xảy ra trước khi vào cận cảnh, khác LT-007. Trẻ có thể vào nhầm hoạt động nhưng còn đường qua nút mục tiêu.

1. Vào sân Người, thung lũng 82, sáng nắng, tâm (−1,04, −2,02), góc 0°, 106%. Đợi lời mời “Diều đòi làm học sinh”. Loại sự kiện thay đổi theo lượt.
2. Vị trí (171, 365) trên Mầm ban đầu thuộc bản đồ. Khi lời mời hiện, nút “Thu dây diều” phủ từ x=10 đến 240, y=329 đến 388. Chạm điểm cũ tham gia sự kiện, chuyển sang 150%. Có thể vào cảnh Mầm từ nút “Theo củ cà rốt lăn”.
3. Mong đợi Mầm và củ vẫn nhìn thấy, hai hành động có vùng riêng. [Ảnh trước và khi lời mời hiện](docs/audit/2026-12-14/su-kien.jpg). Đối chiếu bản trước #52 (dist trùng `5911656`), cùng tọa độ bị “Hứng chiếc bánh” che và nhận chạm.
4. Có thể kiểm tra tiếp bằng cách ghi phần tử dưới điểm chạm trước khi nhấn. Cần duyệt thay đổi vị trí lời mời trên bản đồ ngoài phạm vi đã hợp nhất của #52. Thử dời nút khi giao vùng với nhân vật. Nghiệm thu trên cả hai khổ, khi có và không có sự kiện, chạm Mầm và củ vào đúng cận cảnh, chạm nút vẫn tham gia sự kiện đúng một lần. Không cho chạm xuyên nút.

**Thử lại 14/12/2026 trên main `52da3fa`**, cùng cấu hình 390 × 844. [Trước, khi hiện lời mời, sau chạm và khi dùng phím](docs/audit/2026-12-14/dan-vit.jpg). Lần này “Giơ cờ cho đàn vịt” phủ x=10–225, y=329–388. Chạm (171, 365) vào sự kiện và phóng lên 150%. Dùng Enter trên mục tiêu vẫn đến được Mầm, Escape quay lại. Lỗi còn ở nhiều loại sự kiện.

### LT-004

**Cả hai kích thước.** Đặt hai giỏ đầu bên trái, giỏ cuối bên phải. Lượt đầu 1 + 2 = 3, lượt chơi lại 4 + 6 = 10. Cả hai đều qua với cùng chuỗi vị trí. Hàm `weights` trong [cart-journey.js](dist/cart-journey.js) luôn trả về hai số rồi đến tổng. Kết quả đúng chưa đủ để kết luận trẻ biết so sánh khối lượng.

- Sau Mục 45, dùng phiếu 46 để đổi thứ tự và lưu dự đoán trước khi thử. Giữ tương thích với vị trí giỏ đã lưu giữa lượt.
- Thử nhiều bộ có giỏ lớn ở từng vị trí. Lặp nguyên chuỗi thao tác không được luôn đúng. Cả hai cách xếp đối xứng vẫn hợp lệ, có phân biệt tự làm và dùng gợi ý.

- **14/12/2026 · 390 × 844 và 768 × 1024, `12c1982` và nhánh `e91811e`.** Trên bản trước và sau, lặp trái, trái, phải vẫn cân cả hai bộ. Ưu tiên LT-004 trong 46. Đối chiếu thư viện M1 Toán 4 Kết nối tri thức, tập 1. Cộng, trừ và so sánh khối lượng ở mức khởi động, chưa gắn số bài SGK. Thử đổi chỗ giỏ lớn để phân biệt suy luận với nhớ vị trí.

- **14/12/2026 · 14 giờ 30** · [Kiểm tra lại trên main 06373d4](#14-giờ-30--14122026--giờ-việt-nam). Vẫn qua được cả hai bộ bằng cùng vị trí. Tiếp tục trong 46.

- **Đã giải quyết phần cơ chế ngày 14/12/2026 · Mục 46, [#61](https://github.com/linhhuynh3112-cyber/lang-trang/pull/61) trên [main 95038c9](https://github.com/linhhuynh3112-cyber/lang-trang/commit/95038c9528df2d8bfc3fd6a1c9180df2067f7ac3).** Chromium 158 Linux, 390 × 844, ngoại tuyến, phím, chuột và chạm mô phỏng. [Trước và sau](docs/39-46/bo-gio/doi-chieu.jpg) · [Lặp vị trí rồi sửa](docs/39-46/bo-gio/tu-sua.jpg) · [Hai kết quả](docs/39-46/bo-gio/ket-qua.jpg). Cùng chuỗi trái, trái, phải bị chặn ở 10, 6, 4 kg. Đổi 6 kg sang phải thì đi được. Trên main đã thử lại cả khi đúng ngay và sau gợi ý. Bốn hạt giống, mỗi hạt 18 lượt trong kiểm thử, giỏ lớn thay đổi vị trí, nhận cả hai phía cân. Cần quan sát riêng để biết trẻ có giải thích được hay không.

- **14/12/2026 · 19 giờ 28** · [Chơi lại](tools/basket-smoke.mjs) trên `9a76617`, `387c3a1` và main `6391fdf`, 390 × 844. Dự đoán sai vẫn được ghi riêng khi xếp đúng ngay. Đổi vị trí giỏ lớn từ đầu sang giữa, xem cả ba gợi ý ở bộ sau. Báo cáo phân biệt hai cách làm. Chưa thấy LT-004 tái phát.

### LT-001

**768 × 1024 và 390 × 844.** Giao rau, chọn Súp nắng đầu mùa, hẹn sửa giỏ với Mầm. Chọn “Xếp lại xe với giỏ mới”, đóng bảng, tải lại ngoại tuyến và nhấn “Mầm đợi bên chiếc giỏ”.

- Lời hẹn vẫn lưu nhưng bảng mở ở bộ 4, 6, 10 kg. Nút “Đan quai vào đáy giỏ” chỉ xuất hiện lại khi về sân chung. Người chơi phải đi thêm một chuyến để làm việc được nhắc.
- Đối chiếu mục tiêu trong [app.js](dist/app.js) với các bước trong [cart-view.js](dist/cart-view.js). Cho phép trở về lời hẹn mà vẫn giữ cách xếp dở, hoặc chỉ dẫn rõ bước cần hoàn thành trước.
- Kiểm tra cả hẹn làm bàn với Vừng, trước và sau tải lại. Nút phải dẫn đúng việc được ghi, kỷ vật chỉ nhận một lần và kiện rau không tăng.

![Nút đan quai ở sân chung, lời nhắc trên bản đồ và màn xếp xe sau khi nhấn lời nhắc](docs/audit/2026-12-14/loi-hen.jpg)

- **Đã giải quyết ngày 14/12/2026 · [#58](https://github.com/linhhuynh3112-cyber/lang-trang/pull/58) trên [main 1216603](https://github.com/linhhuynh3112-cyber/lang-trang/commit/1216603fa0d3c0beb8a5397d5c5df53cfbf3a4c5).** Trước khi sửa, hai lời nhắc đều buộc giao thêm chuyến. Trên main, mở lại ngoại tuyến lúc 4 kg ở khay phải, nhấn Enter để đan quai hoặc lắp bàn ngay tại bến. Mỗi hồ sơ nhận đúng một kỷ vật, hết lời hẹn, giữ `slots=[1,0,0]`, tên Súp nắng đầu mùa và số kiện. [Đối chiếu](docs/39-46/bua-com/truoc-sau.jpg) · [Cả hai lời hẹn](docs/39-46/bua-com/hen.jpg). Đã thử đổi làng rồi về.

<a id="lt-002-xep-gio"></a>
### LT-002 · Xếp giỏ

**Cả hai kích thước.** Đưa tiêu điểm tới giỏ 1 kg, nhấn Enter, đưa tiêu điểm tới “Trái · 0 kg”, nhấn Enter. Giỏ sang trái nhưng `document.activeElement.tagName` đổi từ `BUTTON` sang `BODY` ở cả hai lượt. Người chơi mất dấu vị trí điều khiển mỗi lần đặt.

- Kiểm tra cách [app.js](dist/app.js) dựng lại hộp thoại khi số phiên bản thay đổi. Khôi phục tiêu điểm theo vị trí điều khiển ổn định.
- Dùng Tab, Shift+Tab và Enter xếp đủ ba giỏ, sửa một giỏ và thử cho xe lăn. Sau mỗi lần đặt phải thấy viền tiêu điểm ở nút hợp lệ trong bảng. Escape vẫn đóng được bảng.
- **Đã xác minh 14/12/2026 · [#55](https://github.com/linhhuynh3112-cyber/lang-trang/pull/55), [main 5ab370c](https://github.com/linhhuynh3112-cyber/lang-trang/commit/5ab370c8856683c8ed3c06934058958826fdc059)** · [Đối chiếu](docs/39-46/xep-gio/doi-chieu.jpg) trên Chromium 158 Linux ở 390 × 844 và 768 × 1024. Từ bản lưu cũ, dùng Tab, Shift+Tab, Enter đặt 1 kg trái, 2 và 3 kg phải, chuyển 2 kg sang trái. Cả bốn lần ở mỗi khổ đều giữ viền tại nút đích. Đi cùng Mầm đến Vừng, Escape đóng được bảng. [Bước xếp](dist/cart-load.js) cập nhật nút tại chỗ.

### LT-006

**Phát hiện ngày 14/12/2026 trên d714d11.** Tạo làng mẫu 82, chưa nhận chuyến, trời nắng ở 106%, Chromium WebGL 390 × 844. Lọc nhân vật hiện trên màn hình theo `p.id === 0 || p.cartIcon`. Có hai đối tượng, người làm vườn và người mang dấu chuyến xe. Khó biết nên chọn ai, dù nút mục tiêu vẫn hoạt động.

- Dùng lại đúng cư dân Mầm cho cảnh rơi cà rốt. Kiểm tra một đối tượng duy nhất ở sáu tư thế, bốn hướng, khi tải lại và khi hẹn sửa giỏ. Không để Mầm thay Vừng ở lời hẹn làm bàn.
- **Xác minh ngày 14/12/2026** · [Mục 42, PR #49](https://github.com/linhhuynh3112-cyber/lang-trang/pull/49) đã hợp nhất. Trên [main dea861f](https://github.com/linhhuynh3112-cyber/lang-trang/commit/dea861fc83bc98f7397f164065fd11f8960269ac), cùng hồ sơ và môi trường, `tools/mam-smoke.mjs` xác nhận chỉ một đối tượng trong [sáu tư thế](docs/39-46/mam/dien.jpg) và [bốn hướng](docs/39-46/mam/xoay.jpg). `tools/mam-visit.mjs` kiểm tra hai thẻ, tải lại và chạm Mầm. Bản lưu giữ nguyên. Kiểm thử hàm phân biệt hai lời hẹn. Mở lại cùng mã nếu xuất hiện hai Mầm.

### LT-007

**Đề xuất trải nghiệm · Phát hiện và kiểm tra ngày 14/12/2026, 10 giờ 28.** Trên [main eb8c405](https://github.com/linhhuynh3112-cyber/lang-trang/commit/eb8c4050aa90ae5d70973c18e9264d3d612f1269), Chromium 158 mô phỏng cảm ứng, WebGL ở 390 × 844 và 768 × 1024. Làng Người, thung lũng 82, sáng nắng, tâm (−1,04, −2,02), góc 0°, zoom 106%.

- Chờ củ rơi rồi chạm Mầm cạnh mái xanh. Bảng chuyến xe mở ngay trên nhân vật, tâm và zoom giữ nguyên. Có thể chơi tiếp nhưng khó quan sát Mầm và vật vừa rơi, nhất là khi thu xa. Chưa quan sát học sinh.
- [Mục 43](docs/39-46/43.md) đã đủ điều kiện sau #49. Tập trung vào nhân vật trước khi mở bảng, giữ lối trợ giúp và trở lại. Không thay luật giao rau.
- Nghiệm thu bằng ảnh cùng góc, thử ba lần ở từng mức 52%, 106%, 270% trên hai khổ. Khi thoát phải trả lại tâm, góc, zoom, tiêu điểm và trạng thái theo chân. Kiểm tra kéo, chụm, xoay, nhấn đôi và thoát giữa chuyển cảnh.
- **Đã giải quyết · 14/12/2026 · 10 giờ 44** · [#52](https://github.com/linhhuynh3112-cyber/lang-trang/pull/52) tại `536a06e`, xác minh trên [main b544728](https://github.com/linhhuynh3112-cyber/lang-trang/commit/b5447288dcb612ba236c0c5be15e30f083cd5ffd). Cùng làng, hai khổ, ngoại tuyến. [Kịch bản](tools/focus-smoke.mjs) trả đúng 18/18 lượt, giữ người đang theo chân. Ở 390 chạm củ tại (193, 408) và (192, 396) lần lượt ở 106% và 270% đều vào cận cảnh rồi thoát đúng chỗ. [Ảnh so sánh](docs/39-46/may-quay/doi-chieu.jpg) · [Vùng chạm](docs/39-46/may-quay/nut.jpg). Mở lại LT-007 nếu bảng che ngay khi chạm hoặc mất góc nhìn khi về sân.

<a id="lan-dau"></a>
## Nhật ký ngày 14/12/2026

- **Bản chạy** · [main ce63acf](https://github.com/linhhuynh3112-cyber/lang-trang/commit/ce63acf507346a6f679cf9440a45e599b648fa5d), sau #45. Đã đối chiếu riêng hành trình trên [#46 tại ae09828](https://github.com/linhhuynh3112-cyber/lang-trang/pull/46/commits/ae098287aa5946c6eb81140c906869adb5a2a344). PR này đã đóng, chưa hợp nhất. Không dùng bản đó để xác nhận Mục 42.
- **Thiết lập** · Node 22, máy chủ tĩnh theo HANDOFF, Chromium 158 trên Linux qua Playwright, WebGL phần mềm, 390 × 844 cảm ứng và 768 × 1024 chuột với giảm chuyển động. Dùng hồ sơ mới riêng `newGame('earth','valley','human','female',82)`, chờ sẵn sàng, ngắt mạng rồi tải lại. Thao tác qua giao diện và đọc bản lưu để kiểm chứng.
- **Đã chơi** · Thử xe trống, xếp lệch, xin Mầm gợi ý, đóng và tải lại, sửa cân rồi đi men bờ suối một chặng và chuyển qua cầu. Đặt tên món, hẹn sửa giỏ, chơi lại, đi cùng Mầm và đan quai. Sau hai lượt, sổ vẫn ghi một kiện rau, ví vàng, năng lượng và ngoại giao lần lượt là 28, 20 và 8.
- **Kiểm tra thêm** · Ở 390 × 844, mở van một lần, thử sai rồi sửa đủ 2 và 3 gáo. Bản lưu ghi hoàn thành tưới nước. Một số lần thao tác nhanh chưa ghi nhận nút chơi lại hoặc xác nhận tưới. Khi cuộn nút vào giữa và chờ giữa các bước thì hoàn thành được. Cần tách độ trễ mô phỏng khỏi lỗi nhập liệu trước khi lập mã mới.
- **Kiểm thử** · `npm test` đạt 275/275 và `node checks/offline.mjs --check` đạt. Chưa thử máy thật, âm thanh, trình đọc màn hình, học sinh, bản lưu cũ hoặc toàn bộ hành tinh. Đây là một tuyến chơi, chưa đủ để kết luận về cả game.
- **Lần tới** · Kiểm tra trạng thái Mục 42 và khả năng tìm thấy Mầm ở góc mặc định. Thử lại LT-002 bằng bàn phím từ lúc mở bảng, rồi đổi sang tuyến Vừng và nhiệm vụ chỉ đường. Ghi SHA, môi trường, kết quả, giới hạn và bước tiếp theo cho từng lần thử.

### 09 giờ 31 · 14/12/2026 · Giờ Việt Nam

- Sau [#47](https://github.com/linhhuynh3112-cyber/lang-trang/pull/47), main `d714d11` đạt 275/275. Chromium 158, Linux, WebGL phần mềm, 768 × 1024 giảm chuyển động, chuột và phím, hồ sơ 82 ngoại tuyến. LT-002 còn xảy ra khi chọn giỏ 1 kg, Tab ba lần và Enter đặt trái. Tiêu điểm về BODY.
- Thử lệch, tải lại, sửa cân và giao rau. LT-001 tái hiện với Vừng sau khi hẹn làm bàn và xếp lại xe. Mục tiêu ghi “Vừng đợi bên bàn ăn” nhưng mở bước xếp 4, 6, 10 kg. Hoàn thành chuyến thứ hai, lắp bàn, thử đường bờ ao rồi thay bằng cây bàng. Giao thư thành công, một kiện rau, ví 28/20/8. Phản hồi sai chỉ rõ mốc cần thay, chưa quan sát trẻ.
- Thêm LT-006. Kiểm tra tiếp nhận diện và thao tác chạm khi xoay, rồi chuyển sang tuyến chêm kệ. Không mở rộng Mục 42 sang lỗi xếp xe. Chưa thử máy thật.

### 09 giờ 43 · 14/12/2026 · Giờ Việt Nam

- Trên main `dea861f`, Chromium 158 mô phỏng 390 × 844, cảm ứng, WebGL, hồ sơ 82 riêng, âm thanh tắt. Đã thử xe trống, lệch, xin gợi ý, tải lại ngoại tuyến, sửa cân và giao rau. Ở kệ của Mực, miếng 1 cm khiến kệ vẫn nghiêng. Thay bằng 3 cm theo thước, kệ đứng thẳng và bản lưu ghi `done=["shelf"]`. Một kiện rau, ví 28/20/8.
- Đã xác minh LT-006 trên main. Không phát hiện lỗi mới ở tuyến này. Chưa thử máy thật hoặc với trẻ. Phiên sau ưu tiên camera và điều khiển ở Mục 43, đổi tuyến sang biển chỉ đường.

### 10 giờ 28 · 14/12/2026 · Giờ Việt Nam

- [#50](https://github.com/linhhuynh3112-cyber/lang-trang/pull/50) đã hợp nhất. Thêm LT-007 trên `eb8c405`. Không phát hiện P0. Node 22 đạt 279/279. Đã ghi ảnh gốc ở cả hai khổ cho Mục 43.
- Hồ sơ 82 riêng, 768 × 1024 ngoại tuyến, chuột và bàn phím, giảm chuyển động. Thử xe trống và xếp lệch, xin gợi ý, tải lại, sửa cân. LT-002 vẫn trả tiêu điểm về BODY. Hẹn Vừng, xếp lại xe và tải lại, LT-001 vẫn mở bến xe. Sau hai chuyến và lắp bàn, thử viết biển “Qua nhà mái xanh · Rẽ ở bờ ao”. Phản hồi chỉ rõ cây bàng, thay mảnh cuối thì khách tới lớp. Bản lưu ghi `sign=1`, ví 28/20/8, đúng một kiện rau.
- Ưu tiên Mục 43. Giữ LT-002 và LT-001 cho 44 và 45. Chưa thử máy thật, nhiệt, pin hoặc học sinh. Lượt kế tiếp kiểm tra thao tác trên bản đã hợp nhất và thử túi hàng của khách.

### 10 giờ 44 · 14/12/2026 · Giờ Việt Nam

- Sau [#51](https://github.com/linhhuynh3112-cyber/lang-trang/pull/51) và [#52](https://github.com/linhhuynh3112-cyber/lang-trang/pull/52), thử lại trên main `b544728`. Chromium 158 Linux, WebGL phần mềm và 2D, hồ sơ 82 riêng. Chạm Mầm, xem gợi ý, xoay, kéo, chụm, đổi hướng, trở về sân. LT-007 đã xác minh. Node 22 đạt 282/282. Chưa thử máy thật hoặc quan sát trẻ.
- 768 × 1024, chuột và bàn phím, giảm chuyển động, ngoại tuyến. Xe trống, xếp lệch, gợi ý, thoát, tải lại rồi cân đúng. LT-002 vẫn đưa tiêu điểm về BODY sau khi đặt giỏ. LT-001 vẫn mở màn xếp xe từ lời hẹn Vừng. Lắp bàn, sửa mốc bờ ao thành cây bàng. Khách đến lớp, một kiện rau, ví 28/20/8 như trên nhánh. Ghi LT-008 khi thử riêng lời mời. Một lần chạy focus-smoke đã hết 90 giây chờ sau chạm đôi ở 390. Lần chạy lại có ảnh đạt cả hai khổ. Chưa đủ bằng chứng quy nguyên nhân lần hết giờ cho lời mời.
- Tiếp theo kiểm tra PR Mục 44 và LT-002. Thử LT-003 nếu có thiết bị. Đổi sang túi hàng của khách. Giữ LT-001 cho Mục 45.

### 11 giờ 23 · 14/12/2026 · Giờ Việt Nam

- Sau [#53](https://github.com/linhhuynh3112-cyber/lang-trang/pull/53), main `354ae1a`, 282/282, ngoại tuyến đạt. Hồ sơ mới thung lũng 82, Chromium 158 Linux, WebGL phần mềm. Vào cận cảnh Mầm, giúp nhặt củ, thử xe trống rồi lệch 1 và 5 kg, gợi ý, thoát, tải lại, chuyển 2 kg, giao hàng. Lặp lại với 4, 6, 10 kg, lắp bàn, đổi cốc lớn thành nhỏ, sửa thiếu số lượng đến khi khách cảm ơn. Một kiện rau, ví 28/20/8.
- 390 × 844 chạm mô phỏng và phím, 768 × 1024 chuột và phím với giảm chuyển động. LT-002 về BODY và LT-005 đọc cột 0 khi còn ở sân trên cả hai. LT-003 kéo nhanh ở 390 giữ nguyên ba số 0. LT-001 vẫn đưa về xếp xe sau lời hẹn Vừng. LT-009 mới. Xe vẽ phẳng nhỏ, khó tách từng khay. Ưu tiên LT-002, LT-003, LT-005 ở [44](docs/39-46/44.md).
- Toán 4 Kết nối tri thức tập 1, [thư viện](dist/questions.js) có cộng, trừ và tổng hiệu. Chuyển 2 kg làm chênh lệch giảm 4 kg, mức khởi động dễ hơn bài tìm hai số. LT-004 vẫn qua với cùng chuỗi vị trí, chưa chứng minh biết vận dụng. Cốc nhỏ luyện số lượng và kích cỡ, gần mục how-many của A1 Movers. Chưa có căn cứ gắn đơn hàng với bài SGK cụ thể. Chưa thử thiết bị thật, trình đọc màn hình hay học sinh.

### 11 giờ 40 · 14/12/2026 · Giờ Việt Nam

- Đối chiếu `0130124` sau #54, [#55](https://github.com/linhhuynh3112-cyber/lang-trang/pull/55) `ff8444f` và [main 5ab370c](https://github.com/linhhuynh3112-cyber/lang-trang/commit/5ab370c8856683c8ed3c06934058958826fdc059). 286/286, ngoại tuyến, Chromium 158 Linux, SwiftShader, DPR 1, hồ sơ Người thung lũng 82 riêng. Chạm mô phỏng, chuột và phím ở 390 × 844 và 768 × 1024. Từ mục tiêu Mầm, thử thiếu, lệch, Escape, tải lại nguyên `rev=7`, tự sửa, đảo bên, đổi góc, hai thẻ, mất WebGL rồi khởi hành một lần. Thử thêm 2D ở 390. Đóng LT-002, LT-003 chờ máy thật, LT-005 còn ở sân nhận.
- So với [hình cũ](docs/audit/2026-12-14/xep-xe.jpg), hai tay Mầm và độ cao khay nay chỉ rõ bên nặng. Luyện cộng, so sánh kg và chuyển 2 kg để khử chênh lệch 4 kg. Trên nhánh #55 vẫn tái hiện LT-001, LT-004 và LT-009 khi hẹn bàn, xếp 4 + 6 = 10 và đổi cốc. Chưa thấy lỗi mới. Chưa đo độ mượt trên máy thật hoặc quan sát học sinh. Xe còn chuyển đột ngột từ cận cảnh 3D sang hình đường đi cũ.
- Lần tới ưu tiên LT-001 trong phiếu 45, thử cả hai lời hẹn sau tải lại. Kiểm tra LT-005 khi Vừng nhận rau. LT-008 và LT-009 chờ duyệt riêng. Giữ LT-004 cho 46.

### 12 giờ 22 · 14/12/2026 · Giờ Việt Nam

- Main `a5c7c1d` sau #56, 286/286. Chromium 158 Linux, WebGL phần mềm, ngoại tuyến, hồ sơ Người 82 riêng. 390 × 844 chạm và phím, 768 × 1024 chuột và phím giảm chuyển động. Lấy củ, thử thiếu rồi lệch, nhờ gợi ý, thoát, quay lại, đổi 2 kg để cân, men suối tới 1 rồi qua cầu tới 3. Chọn Súp nắng đầu mùa, hẹn giỏ ở 390 và bàn ở 768.
- LT-001 vẫn P1. Xếp lại, đặt 4 kg sang phải, tải lại. Cả hai lời nhắc mở đúng bản lưu `rev=17`, `slots=[1,0,0]` nhưng không có nút thực hiện lời hẹn. Phải cân lại và đi cùng Mầm mới làm được. Mỗi hồ sơ có một kỷ vật, một kiện ở sổ dự án 1 và ví 28/20/8. LT-005 vẫn đọc cột 3 khi đã đến. Kiểm tra lại cả hai trong 45, giữ nguyên vị trí giỏ khi làm việc đã hẹn.
- Phép cộng, trừ và so sánh khối lượng liên hệ M1 Toán 4 tập 1, mức khởi động, chưa gắn bài cụ thể. LT-004 còn đúng với 4 + 6 = 10. Xe chuyển từ mô hình 3D sang hình phẳng và không diễn tả dỡ hàng. Chưa thử máy thật hay quan sát trẻ.

### 13 giờ 40 · 14/12/2026 · Giờ Việt Nam

- Đối chiếu `a5c7c1d` (cùng mã game với `12c1982` sau #57) với `e91811e` và [#58](https://github.com/linhhuynh3112-cyber/lang-trang/pull/58) trên [main 1216603](https://github.com/linhhuynh3112-cyber/lang-trang/commit/1216603fa0d3c0beb8a5397d5c5df53cfbf3a4c5). Chromium 158 Linux, SwiftShader và Canvas, 390 × 844 và 768 × 1024, hồ sơ Người 82 riêng, ngoại tuyến. Chạm, kéo, chuột và phím. Thử thiếu giỏ, lệch 1 với 5, gợi ý, thoát và sửa thành 3 với 3. Men suối tới 1 rồi chuyển qua cầu tới 3, đặt tên và hẹn. Đã xác minh LT-001. LT-005 còn kiểm tra bằng âm thanh. LT-004 vẫn mở.
- Chơi lại trên main với bốn hồ sơ đã cân xe. Dùng [kịch bản giao](tools/meal-smoke.mjs). Cầu 2 → 3, men suối 1 → 2 → 3, cùng Mầm tới 3. Mỗi hồ sơ ghi một kiện cho dự án 1. Khi đã mở Mặt Trăng, kho 2 → 3, sổ dự án không tăng. Tải lại giữa lúc dỡ, bỏ qua, xem lại, hai thẻ và nhấn lặp đều giữ số kiện, ví không đổi. 295/295 đạt.
- [Khung hình](docs/39-46/bua-com/giao.jpg) cho thấy rau từ xe tới bếp và món đã dọn. Trẻ có thể giữ lời hẹn dù đã xếp dở chuyến khác. Cảnh cận vẫn tách khỏi đường thực trên bản đồ. Chưa đo độ liền mạch trên máy thật. [Phép đo bản đồ](PROGRESS.md#tien-do-39-46) cho thấy trung vị 2D khi CPU chậm 4 lần tăng 74,2 → 83,4 ms. Cần lặp trước khi kết luận. Chưa thử loa, iPhone, Android hay quan sát học sinh. Chưa thêm việc ngoài kế hoạch.

### 14 giờ 30 · 14/12/2026 · Giờ Việt Nam

- Main `06373d4` sau #59, 295/295. Hồ sơ thử riêng Người 82, 106%, Chromium 158 Linux, WebGL phần mềm, ngoại tuyến. 768 × 1024 chuột và phím giảm chuyển động rồi 390 × 844 chạm và phím. Nhận việc từ Mầm, thử thiếu giỏ, lệch 1 với 5 kg, xin gợi ý, thoát và tải lại, chuyển 2 kg sang trái, xe cân 3 với 3. Men suối rồi qua cầu tới Vừng. Chọn Súp nắng đầu mùa. Mở lại khi xếp dở, làm bàn hoặc sửa giỏ ngay ở bến. LT-001 không tái phát.
- LT-004 tái hiện trên cả hai khổ. Lặp trái, trái, phải với 4, 6, 10 kg vẫn đi được. Sổ dự án giữ một kiện, ví 28/20/8. Trục xe nghiêng, các nút cho biết bên nặng nhưng lời nhắc khi thử sai chưa nói lệch bao nhiêu. Chưa có căn cứ phân biệt tự làm và làm sau gợi ý. Trong 46 kiểm tra dự đoán, hai hướng cân và báo cáo riêng. Liên hệ cộng và trừ số tự nhiên M1 Toán 4 tập 1 mức khởi động, chưa xác định bài SGK. Chưa thử máy thật, trình đọc màn hình hay quan sát học sinh.

### 14 giờ 41 · 14/12/2026 · Giờ Việt Nam

- Đã xác minh [#61](https://github.com/linhhuynh3112-cyber/lang-trang/pull/61) trên [main 95038c9](https://github.com/linhhuynh3112-cyber/lang-trang/commit/95038c9528df2d8bfc3fd6a1c9180df2067f7ac3) sau #60. Đối chiếu `06373d4` với `e7204eb` ở cả hai khổ, thử lại trên main với bản cũ Người 82 ở 390 × 844. Từ xe đang xếp, vào bếp rồi chọn bộ mới, dự đoán, mở hai thẻ, nhấn lặp, tải lại và tạo mốc. Cách xếp cũ lệch 12 kg. Sau khi sửa, báo cáo ghi hai lần thử và không dùng gợi ý. Chơi lại độc lập, cùng bộ đó đúng ngay khi bấm lần đầu. Bộ 1, 5, 4 kg dùng gợi ý mức 3 được ghi riêng. Khôi phục chỉ còn giỏ đầu bên trái và 0 lần thử. Một kiện rau, ví và lịch học không đổi. LT-004 chuyển sang đã giải quyết. 303/303 đạt.
- Hết kế hoạch 39–46. Trẻ có thể chỉnh theo độ nghiêng trước khi bấm, cần kiểm tra khả năng giải thích bằng [phiếu hai buổi](docs/39-46/bo-gio/quan-sat.md). Chưa thử máy thật, hiệu năng dài hạn hoặc trình đọc màn hình. Cảnh xe và bếp còn tách khỏi đường trên bản đồ. Chưa có căn cứ kết luận đạt AAA. Lượt tới ưu tiên tái kiểm tra LT-008 ở 390 × 844 và LT-009 qua đơn cốc ở 768 × 1024. Chờ duyệt trước khi sửa.

### 15 giờ 30 · 14/12/2026 · Giờ Việt Nam

- Main `52da3fa` sau #62, hồ sơ thử Người 82, Chromium 158 Linux WebGL phần mềm ngoại tuyến, chuột, phím và chạm mô phỏng. Từ Mầm đến bếp Vừng, nấu canh, hẹn lắp bàn rồi giao hai và ba cốc. Ở 768 × 1024, xếp như bộ 1, 2, 3 với bộ 10, 6, 4 bị lệch 12 kg, chuyển 6 kg sang phải thì cân. LT-004 vẫn đạt. Một kiện thực phẩm, ví giữ 28/20/8. Các nút túi cao 44 px. LT-008 và LT-009 còn tái hiện. Thêm LT-010 sau khi đối chiếu hai gợi ý ở 390 × 844.
- [Thư viện](dist/questions.js) có cộng trừ tự nhiên mức khởi động M1 (Toán 4 Kết nối tri thức, tập 1). Đơn cốc luyện đọc số lượng và cỡ, gần “How many” mức 1 E1 (A1 Movers). Chưa có ánh xạ bài cụ thể của bộ lớp 4. Cảnh làng cho thấy xe và nhân vật, nhưng chuyển sang túi vẫn nhìn giỏ kg khi cần đếm cốc. Chưa đo hiệu năng dài hạn, nghe âm thanh, thử máy thật, trình đọc màn hình hay quan sát học sinh.

### 16 giờ 27 · 14/12/2026 · Giờ Việt Nam

- Main `f4ea9d9` sau #63, hồ sơ riêng Người 82, ngoại tuyến, chuột, phím và cảm ứng mô phỏng, giảm chuyển động ở 768 × 1024. Từ sân tuyết 106%, cân 1 + 2 = 3 kg, giao rau, chọn canh và hẹn lắp bàn. Thử lời nhắn thiếu và sai mốc, Escape, tải lại giữ “Hãy đến nhà mái xanh bên bờ ao”. Xin giúp, bỏ mảnh cuối, đổi sang cây bàng thì tìm được Mực. Gửi lại rồi sửa biển tới lớp từ ao sang cây bàng. Sau tải lại mỗi việc có một dấu, một kiện thực phẩm, ví 28/20/8. Nút ghép câu cao 44 px. Thêm LT-011 và kiểm tra nhãn LT-005.
- Trẻ luyện đọc tìm địa điểm và sắp lời chỉ dẫn, gần [Tiếng Việt 4 Kết nối tri thức tập 2, Đọc hiểu thông tin](dist/questions.js) (`vi-reading`, mức 1). Chưa xác minh bài cụ thể hay độ khó tương đương. Biển đổi vị trí nút nhưng vẫn dùng cùng mốc, nên chưa chứng minh trẻ vận dụng được với đích mới. Cảnh 3D chuyển sang sơ đồ phẳng, vị trí người giao thư đổi theo mảnh, hình xe phía trên vẫn chiếm chỗ khi đọc. Chưa thử máy thật, trình đọc màn hình, hiệu năng dài hạn hoặc quan sát trẻ.

### 16 giờ 35 · 14/12/2026 · Giờ Việt Nam

- Main `c7fa895` sau #64. Chromium 158 Linux, ngoại tuyến, chuột, phím, chạm mô phỏng, giảm chuyển động trên khổ lớn. Từ sân 106%, xếp 1 + 2 = 3 kg, giao rau, chọn canh, thử kệ trống, quá mỏng và quá dày. Tải lại giữ 5 cm, xin giúp, bỏ rồi sửa đúng. Chơi lại và gửi lời chỉ đường, tải lại còn hai dấu hoàn tất, một kiện thực phẩm, ví 28/20/8. LT-002 tái hiện ở kệ, LT-011 còn mở, thêm LT-012.
- Xe 3D thể hiện hai khay. Sang kệ, xe vẫn chiếm phần trên, chỉ có thanh sách nghiêng phía dưới. Nút cao 44 px. Kỹ năng so độ dài cùng đơn vị đơn giản hơn [Toán 4 Kết nối tri thức tập 1, Đổi đơn vị đo](dist/questions.js) (`m-unit`, mức 1). Chưa gắn được với bài cụ thể, chưa kiểm tra khả năng đổi đơn vị. Chưa thử thiết bị thật, trình đọc màn hình, hiệu năng dài hạn hay quan sát học sinh.

### 17 giờ 28 · 14/12/2026 · Giờ Việt Nam

- Main `67fff3f` sau #65, hồ sơ riêng Người 82, Chromium 158 Linux WebGL phần mềm, ngoại tuyến, chuột, phím và chạm mô phỏng, giảm chuyển động ở 768 × 1024. Từ sân 106% cân xe, giao rau cho Vừng, chọn canh. [Tưới rồi chia bữa](docs/audit/2026-12-14/tuoi-va-chia.jpg). Thử thiếu, xin giúp, thừa, tải lại và sửa. Tưới 2–3 thành công. Lặp cách đó khi chia bát thì bàn 1 thiếu, chuyển một bát từ phải sang trái thành 3–2 mới đủ. Chơi lại, tải lại vẫn có hai dấu hoàn tất, một kiện thực phẩm, ví 28/20/8.
- Kiểm tra lại nghi vấn [lượt đầu](#lan-dau). Chạm liên tiếp năm lần rồi “Thử xem” nhận đủ sáu sự kiện bấm ở cả hai khổ khi nút đã ở trong tầm nhìn. Chưa kiểm tra nút chơi lại xe trong chuỗi nhanh. Nút van 84 × 44 px. Xe 3D chuyển sang bảng biểu tượng dưới hình xe, tác động lên cây và người ăn chủ yếu được kể bằng chữ. LT-002 còn tái hiện, thêm LT-013 và LT-014.
- Luyện đếm và bù phần thiếu trong phạm vi 5, đơn giản hơn [cộng trừ tự nhiên Toán 4 Kết nối tri thức tập 1](dist/questions.js) (`m-add`, `m-subtract`, mức 0). Chưa có căn cứ gắn bài cụ thể hay kết luận trẻ hiểu cách phân chia. Chưa thử máy thật, trình đọc màn hình, hiệu năng dài hạn hoặc quan sát học sinh.

### 18 giờ 26 · 14/12/2026 · Giờ Việt Nam

- Main `90c7050` sau #66. Hồ sơ riêng như LT-015, WebGL phần mềm, chuột, phím và chạm mô phỏng, giảm chuyển động ở 768 × 1024. Đổi chéo hai mức ở cả hai khổ. Bảng bài che phần lớn làng 3D, tiến độ giàn đèn thể hiện qua ô đánh dấu và lời báo. Chưa thấy tràn ngang hay lỗi trang trong bốn lượt. Thêm LT-015, mở rộng LT-002.
- [Toán 4 Kết nối tri thức với cuộc sống, tập 1](dist/questions.js) · `m-add`, mức 0, cộng số tự nhiên. Tự sửa 80 thành 81 sau khi tải lại, xem mẫu 33 + 41, làm đúng 72 + 18. Vàng 28 → 40 → 40 → 52. Góc phụ huynh ghi một tự sửa, một mẫu, một đúng ngay. [Nâng cao](dist/advanced-math.js) cần tìm số buổi chiều rồi tính cả ngày. Nhập 117, xem mẫu 53 + 65 = 118, đổi sang 65 + 79 = 144. Vàng 28 → 28 → 46. Cả hai lịch ôn còn một ngày sau tải lại ngoại tuyến.
- Gợi ý nâng cao chỉ rõ cần tính buổi chiều trước, phản hồi sai ban đầu còn chung chung. Bước nhỏ chỉ đòi chọn phép cộng. Hai câu thay thế đều đúng ở A với hạt này nên chưa loại trừ đoán theo vị trí. Chưa có căn cứ gắn số bài cụ thể hoặc kết luận trẻ vận dụng được. Chưa thử máy thật, trình đọc màn hình, hiệu năng dài hạn hay quan sát học sinh.

### 18 giờ 45 · 14/12/2026 · Giờ Việt Nam

- Main `24f33e3` sau #67. Hồ sơ riêng Người, thung lũng, hạt 82, Chromium 158 Linux WebGL phần mềm, sân 106%, 390 × 844 và 768 × 1024 mô phỏng, giảm chuyển động ở khổ lớn. Mở Cài đặt bằng chạm rồi Escape. Chưa có lịch sử phiên bản. Người phụ trách đã yêu cầu bổ sung riêng mục này ở bản kế tiếp.
- [Bàn viết thư mời](docs/audit/2026-12-14/doc-hieu.jpg) qua chuột, chạm và phím. [Tiếng Việt 4 Kết nối tri thức tập 2](dist/questions.js), `vi-reading` hạng 1, giao diện Cơ bản. Chưa có số bài cụ thể. Chọn sai nơi Vy mang gạch, thoát, tải lại ngoại tuyến. Gợi ý chỉ câu đầu và đưa tiêu điểm về phương án. Sửa thành B (vườn hoa). Lặp B cho Sơn bị từ chối, phải tìm D (xưởng mộc). Năng lượng 20 → 30 → 30 → 41. Sau tải lại báo cáo ghi một câu sau gợi ý, một tự sửa, lịch ôn còn một ngày.
- Phản hồi sai ban đầu chưa nêu chi tiết cần tìm, đoạn văn cho phép dò cụm sau “đến”. Đổi vị trí đáp án có tác dụng trong cặp này, chưa chứng minh trẻ hiểu đoạn. Tranh bàn viết thư gợi bối cảnh nhưng kết quả chủ yếu nằm trong bảng che làng. Không thấy lỗi trang hay phát hiện mới cần tách mã. LT-002 ở bảng lời giải và LT-015 Toán vẫn mở. Chưa thử thiết bị thật, đọc màn hình, hiệu năng dài hạn hoặc quan sát trẻ.

### 19 giờ 13 · 14/12/2026 · Giờ Việt Nam

- Main `6099cf2` sau #69. Thêm LT-016. Chạy trên máy chủ cục bộ, hai hồ sơ riêng, Canvas 2D, phím, chuột và chạm mô phỏng. Làng mới 390 × 844 và làng cũ 768 × 1024. Cộng số tự nhiên [Toán 4 Kết nối tri thức tập 1](dist/questions.js), mức cơ bản, chưa có số bài. Tự sửa 128 → 129 và 52 → 53 bằng nhập số, không dựa vào vị trí. Mỗi lượt chỉ thêm 12 vàng.
- Tải thiếu bị từ chối. Sau khi tải đủ, thoát cả hai thẻ rồi mở ngoại tuyến giữ nguyên câu 2, ví 40/20/8. Trạng thái chờ nằm trong Cài đặt, khó thấy khi đang ở sân. Lượt này ưu tiên cập nhật, chưa đo tốc độ 3D, thử máy thật hoặc quan sát học sinh.

### 19 giờ 28 · 14/12/2026 · Giờ Việt Nam

- 0.2.1 · Main `6391fdf` sau #71, hồ sơ riêng, Chromium 158 Linux, chạm mô phỏng, phím và chuột. [LT-016](#lt-016) · Làm sai phép cộng rồi tự sửa bằng nhập số. 390 × 844 cập nhật thủ công sau khi đóng thẻ phụ, mở lại đúng câu 2 và ví 40/20/8. 768 × 1024 giảm chuyển động, không bị ngắt khi gõ, nộp xong về sân mới đếm 15 giây. Sau khi tự đổi bản và tải lại, ví vẫn 52/20/8. Bản 99.0.0 chỉ dùng thử cục bộ.
- [LT-004](#lt-004) · Ngoại tuyến 390 × 844, nhận việc xếp xe cho Mầm từ làng cũ, giao rau, chơi lại, đoán sai, thoát, tải lại rồi cân 10 = 6 + 4 kg. Bộ sau cân 1 + 4 = 5 kg theo gợi ý. Khôi phục mốc trả đúng giỏ đang xếp, tiến độ giao hàng, ví và lịch sử. Nhãn kg và dòng báo bên nặng giúp tự sửa. Hiểu được lý do và tự áp dụng sang bộ khác vẫn cần quan sát trẻ vì gợi ý cuối cho cả cách xếp.
- [Toán 4 Kết nối tri thức tập 1](dist/questions.js), cộng số tự nhiên và so sánh tổng khối lượng ở mức khởi động, chưa có căn cứ gắn số bài cụ thể. Mục tiêu giao rau gắn với việc cân xe, nhưng phần giải thích vẫn dựa nhiều vào chữ. Không có mã mới. Chưa đo tốc độ 3D dài hạn, kiểm tra trình đọc màn hình, Safari, máy thật hoặc học sinh.

### 20 giờ 34 · 14/12/2026 · Giờ Việt Nam

- 0.2.1 · Main `b7301cd`, hồ sơ Người mới trên bản GitHub Pages và máy chủ cục bộ riêng. Chơi trọn bài **Hiện tại đơn** bằng chuột, phím và chạm mô phỏng ở 768 × 1024, giảm chuyển động. Nghe câu có tốc độ 0,84, chọn sai `cycling`, nghe lại, mở gợi ý, thoát, mở lại ngoại tuyến rồi sửa thành `cycles`. Phản hồi giải thích dấu hiệu `every morning` và chủ ngữ số ít. Điểm ngoại giao 8 → 8 → 16, giữ 16 sau tải lại; vàng 28 và năng lượng 20 không đổi, không thấy lỗi console.
- Thêm [LT-017](#lt-017). Trước khi thoát còn đáp án, phản hồi sai và gợi ý; sau khi quay lại chỉ gợi ý được bảo toàn, bảng tự đổi về ráp chữ trống. Ảnh ở 768 × 1024 là trình duyệt mô phỏng. Bản chạy công khai được chơi bằng trình duyệt đám mây với hồ sơ tách biệt; bản cục bộ dùng bộ đọc giả lập để kiểm tra chính xác câu, ngôn ngữ `en-GB` và tốc độ. Không coi đây là xác minh chất lượng âm thanh loa thật.
- Kỹ năng đối chiếu nguồn `E1` trong [questions.js](dist/questions.js), Cambridge English A1 Movers; không thuộc bộ Kết nối tri thức lớp 4 và chưa có căn cứ tương ứng bài cụ thể trong sách giáo khoa. Bài yêu cầu vận dụng dấu hiệu thời gian và chia động từ, không thể chỉ nhớ vị trí vì đáp án được đổi thứ tự. Giao diện phủ gần hết cảnh 3D và câu chuyện chỉ dừng ở “Góc đón khách”, nên hệ quả lên làng còn yếu so với mục tiêu AAA. Tác vụ dài trên WebGL phần mềm có các khoảng 126–314 ms, chỉ ghi làm giới hạn mô phỏng, không suy ra FPS hay hiệu năng thiết bị thật. Chưa thử iOS, Android, trình đọc màn hình, giọng hệ thống thật hoặc quan sát học sinh.

### 21 giờ 04 · 14/12/2026 · giờ Việt Nam

- Main `787c070`, 0.2.1, Chromium 158 Linux mô phỏng, hồ sơ riêng, chạm, chuột và phím. [LT-008](#lt-008) ở 390 × 844, WebGL phần mềm, Người 82 sáng nắng 106%. Khi lời mời che Mầm, chạm đã vào sự kiện. Dùng mục tiêu để giúp Mầm, xếp 1 so với 2 + 3 kg, xe báo lệch 4 kg. Thoát, tải lại ngoại tuyến, chuyển giỏ 2 kg sang trái rồi đi tiếp. Ví giữ 28/20/8. Rèn cộng và so sánh khối lượng, chưa có mã bài Kết nối tri thức cho chuyến xe.
- [LT-017](#lt-017) ở 390 × 844, giảm chuyển động, đọc tiếng mô phỏng. A1 Movers cơ bản, `en-present` ở [thư viện](dist/advanced-en.js), chưa xác định bài SGK tương ứng. Với “Peter ____ to the village every morning”, thử running, xem gợi ý, thoát rồi vào lại. Mất lựa chọn và phản hồi, phải mở lại trắc nghiệm. Sửa thành runs sau khi tải lại ngoại tuyến, ngoại giao 8 → 16 đúng một lần. Chưa chứng minh vận dụng sang câu khác.
- Cảnh 3D bị che ngay lúc cần nhận ra nhân vật. Độ nghiêng và lời báo chênh lệch giúp sửa, nhưng trẻ có thể thuộc vị trí. Mở lời mời nhầm làm đứt mạch giúp Mầm. Ở 768 × 1024, chạm (351, 441) vẫn vào được Mầm khi có diều, sửa xe và đi tiếp ngoại tuyến. Kịch bản focus-smoke hết 90 giây khi chạm đôi ở 390, chưa kết luận nguyên nhân. Chưa thử học sinh, trình đọc màn hình, iOS hay hiệu năng máy thật. Không phát sinh mã mới. Tiếp theo kiểm tra cả hai đích chạm và điều hướng Mục 47.

<a id="kiem-tra-47"></a>
## Nhật ký ngày 15/12/2026

### 00 giờ 28 · 15/12/2026 · giờ Việt Nam

- Main `35fa2a6` (0.2.1) và bản thử Mục 47 (0.3.0, cùng gốc). Chromium 158 Linux, hồ sơ riêng, chuột, phím, chạm mô phỏng, ngoại tuyến. Người 82, sáng nắng 106%, WebGL phần mềm, 390 × 844 và 768 × 1024. Tái hiện [LT-008](#lt-008) với lời mời diều cố định. Bản thử cho chạm Mầm lẫn củ cà rốt vào cận cảnh, lời mời riêng vẫn hoạt động. Từ mục tiêu đến lúc xe lên đường, thử 1 đối diện 2 + 3, thoát, tải lại, chuyển 2 sang trái được 3 = 3. Ví 28/20/8.
- Thử vận dụng ở 768 × 1024, Canvas 2D, giảm chuyển động. Xếp 1 + 2 = 3, giao rau cho Vừng, đổi sang bộ 10, 6, 4. Lặp vị trí cũ bị báo bên trái nặng hơn 12 kg. Thoát, mở lại và sửa thành 10 = 6 + 4. Hai bản cùng ghi hai lần thử bộ mới, một kiện ở sổ giao, không cộng thêm vào kho hay ví. [Học liệu](dist/basket-lesson.js) ghi Toán 4, M1, mức 0, cộng và trừ số tự nhiên. [Thư viện](dist/questions.js) đối chiếu được tập 1 Kết nối tri thức với cuộc sống, chưa xác định số bài cụ thể.
- Trong phút đầu trên bản thử, bảng gỗ và la bàn thu gọn để lộ sân, mục tiêu gắn củ cà rốt. Mô hình và diễn xuất giữ nguyên. Chạm nhầm ít có cơ hội cắt ngang lời nhờ của Mầm ở góc mẫu. Bếp vẫn ở màn riêng. Đổi vị trí giỏ buộc thay cách xếp, chưa chứng minh học sinh hiểu vì sao. Cần tiếp tục theo dõi LT-016 trên iOS và LT-017 ở phần học tập. Điều hướng trong mô phỏng 3D từng quá hạn 6 giây trên cả hai bản khi chạy đồng thời, kiểm tra 2D đạt cả hai khổ. Chưa đo máy thật, trình đọc màn hình hoặc học sinh. Không thêm mã mới.

### 01 giờ 23 · 15/12/2026 · giờ Việt Nam

- Main `9af3a8a` · 0.3.0 sau #76. Đóng LT-008. Trong phút đầu có thể chọn Mầm khi có diều. Cân sai 1 đối diện 2 + 3 kg, thoát, tải lại ngoại tuyến và chuyển 2 sang trái, xe cân và đi tiếp. Ở 768 × 1024 dự phòng 2D, giao rau cho Vừng, đổi bộ giỏ. Xếp theo vị trí cũ lệch 12 kg, quay lại sửa 10 = 6 + 4, sổ vẫn một kiện và ví 28/20/8. Toán 4 tập 1 Kết nối tri thức, cộng trừ M1 mức 0 theo basket-lesson.js và questions.js, chưa rõ số bài.
- Chromium 158 Linux, chuột, phím và chạm mô phỏng, WebGL phần mềm hai khổ. Tắt nhãn thấy tay người mang giỏ khó phân biệt, cây lặp dáng và bờ thẳng, còn khoảng cách với tranh định hướng. Ghi LT-018 ở cảnh đông. Chưa thử iOS, Android, trình đọc màn hình hay học sinh thật. Ưu tiên đối chiếu Mục 48, giữ LT-016 và LT-017.

### 15/12/2026 · 02 giờ 29 · Trước Mục 49

- Main `ac9ae5d` sau [#78](https://github.com/linhhuynh3112-cyber/lang-trang/pull/78), 0.4.0. Chromium 158 Linux, WebGL phần mềm, 390 × 844 và 768 × 1024, chuột, phím, chạm mô phỏng, hồ sơ riêng Người 82 sau giao rau. Tái hiện LT-002, LT-011 và LT-017. Mở thư, chọn riêng mốc, xin giúp, dẫn tới [ao](docs/audit/2026-12-15/768wrong.jpg), thoát, mở lại ngoại tuyến và [đổi sang cây bàng](docs/audit/2026-12-15/768right.jpg). Trong phút đầu có hai nhà dễ so nhưng cảnh phẳng bị tách khỏi chuyến xe. Thứ tự mảnh cố định, chưa có lượt đổi đích để kiểm tra vận dụng. Đối chiếu cách diễn đạt nơi chốn với Tiếng Việt 4 V2, chưa đủ căn cứ gán câu cũ cho bài cụ thể.
- Chơi từ Mầm tới Vừng ở 768 × 1024, 2D giảm chuyển động. Đổi bộ 1, 2, 3 thành 10, 6, 4 kg. Lặp vị trí cũ lệch trái 12 kg, sửa thành 10 = 6 + 4 sau khi mở lại. Một kiện, ví 28/20/8. Không phát hiện mã mới. Chưa thử máy thật, trình đọc màn hình, trẻ thật hoặc xác minh LT-018 bằng làng đông xây qua giao diện. Giữ số đo dựng hình và giới hạn ở [Mục 48](PROGRESS.md#tien-do-48).

### 15/12/2026 · 03 giờ 24 · Trước Mục 50

- Main `fbece3d` · 0.5.0 · Chromium Linux, WebGL phần mềm, hồ sơ thử tách biệt, hai khổ như LT-019. [Thử thư](tools/mail-smoke.mjs) sau khi sửa câu Anna và chêm kệ. LT-011 đạt, LT-002 và LT-017 đạt một phần. Tiếng Việt lớp 4 V2 mức 1, luyện dùng mốc nơi chốn. Chọn lại cây bàng khi Vừng đợi ở ao thì sai, đổi mốc mới được. Chưa đối chiếu số bài sách.
- Trong phút đầu sau đặt tên món, có thể chọn giỏ hoặc bàn. Hình bếp 3D rõ đồ đã sửa nhưng sổ chưa ghi hệ quả. Ghi LT-019 sau hai thứ tự, một kiện, ví 28/20/8. Node 22 đạt 313/313. Chưa thử máy thật, trình đọc màn hình, học sinh hoặc xác minh LT-018 ở làng đông tự xây.

### 15/12/2026 · 05 giờ 30 · Kiểm tra lại trước khi gửi Mục 50

- Main `5a03e21`, 0.5.0 sau [#81](https://github.com/linhhuynh3112-cyber/lang-trang/pull/81). Chromium Linux, Người 82, 390 × 844 và 768 × 1024 mô phỏng, hồ sơ riêng, chuột, chạm và phím. Đặt tên Súp nắng đầu mùa, hẹn, tải lại ngoại tuyến, sửa giỏ và lắp bàn theo hai thứ tự. WebGL phần mềm hiển thị đúng vật đã sửa nhưng sổ chỉ có Chuyến xe của Mầm. LT-019 còn trên main. Chia bữa và tưới luống bằng phím trên Canvas không tái hiện mất tiêu điểm LT-002, ví 28/20/8. Đây là luyện đếm và phân phối theo yêu cầu, chưa có căn cứ gán cho bài lớp 4 cụ thể.
- Trên bản thử 0.6.0, đọc tin của Mực, nhầm ao rồi đổi sang gốc bàng sau khi mở lại, Mầm kể về thuyền giấy. Nhánh bàn cần phân biệt trước và sau tiếng trống. Đối chiếu Tiếng Việt 4 Kết nối tri thức V2, vi-place và vi-time mức 1, câu tự soạn. Node 22 đạt 313/313 trên main và 318/318 trên bản thử. Không thêm mã mới. Chưa thử máy thật, trình đọc màn hình và học sinh.

### 15/12/2026 · 05 giờ 38 · Sau khi hợp nhất Mục 50

- 0.6.0 `8bb6acc`, Chromium Linux mô phỏng 390 × 844 và 768 × 1024, WebGL phần mềm và Canvas. Đọc tin của Mực, thử sai, thoát, sửa, xem hậu quả và đối chiếu sổ. LT-019 chuyển sang đã giải quyết. Luyện nhận biết nơi chốn và thời gian, Tiếng Việt 4 V2 mức 1, chưa xác minh số bài SGK. Node 22 đạt 318/318, chỉ mục ngoại tuyến đạt, Pages triển khai thành công. Chưa thử máy thật, trình đọc màn hình hoặc học sinh.

### 15/12/2026 · 06 giờ 33 · Tính phần ăn

- Main `8bb6acc` · 0.6.0 · 318/318. Chơi lại hai lời hẹn của Mực, LT-019 vẫn đạt. Xây vườn hoặc theo dấu, thử sai, sửa và giao một phần. Xây còn 10 vàng, 14 năng lượng, 8 ngoại giao và 3 giỏ. Khám phá còn 28, 20, 8 và 1 giỏ. LT-020 mới. Xác nhận LT-018 với làng xây qua giao diện. LT-016 vẫn chờ iOS thật. Chưa thử bằng máy thật, trình đọc màn hình hoặc với học sinh.

### 15/12/2026 · 06 giờ 48 · Sân lúc mới vào và kho chung

- LT-018 nâng lên đầu P2 sau khi tái hiện ngay từ hai làng mới trên `8bb6acc`. LT-020 đạt trên `faf9464`, 0.7.0. Toán 4 M1 cộng số tự nhiên trên nhánh #84, 25 + 28 trả lời 59, thoát, sửa 53 ngoại tuyến, vàng tăng một lần. Bảng phần ăn còn cho đọc sẵn đáp số. 322/322, chưa thử máy thật, trình đọc màn hình hoặc học sinh.

### 15/12/2026 · 09 giờ 16 · 0.7.0 và 0.8.0 nháp · Học mẫu và tự sửa

- Main `faf9464` sau #84, [#85](https://github.com/linhhuynh3112-cyber/lang-trang/pull/85) `4dbd81d`. Chromium 131 Linux, 390 × 844 và 768 × 1024, phím, chuột, chạm mô phỏng. Node 22.16.0 đạt 322/322 trên main và 325/325 trên nhánh, chỉ mục ngoại tuyến khớp. Sửa sai trắc nghiệm ba môn, đối chiếu ví và lịch ôn khi tải lại. Tiếng Việt nhận biết danh từ “chiếc bàn”. LT-002, LT-015, LT-017 có tiến triển trên nhánh. LT-018 còn ở sân mới và đông.
- Mỹ thuật và truyện giữ tuyến Mầm, người đứng sát che công việc. Bảng Anh cần cuộn trên điện thoại. Bài cộng đổi số để trẻ tính lại, ráp chữ vẫn có thể thử mò. Không suy ra trẻ đã hiểu từ kết quả mô phỏng. Chưa đo hiệu năng máy thật, thử iOS, trình đọc màn hình hoặc học sinh. Tiếp tục rà nguồn theo ấn bản và khôi phục mốc. Chưa nghiệm thu #85. #82 chỉ chủ dự án hợp nhất.

### 15/12/2026 · 10 giờ 09 · Ôn khi đến hạn và khôi phục mốc

- Main 0.7.0 `faf9464` và [#85](https://github.com/linhhuynh3112-cyber/lang-trang/pull/85) 0.8.0 nháp `4dbd81d` → [`fa6ef4a` · phiếu và ảnh](https://github.com/linhhuynh3112-cyber/lang-trang/blob/fa6ef4a81e8d8c07fade5127ffd1eefae7c563e5/PROGRESS.md). Hồ sơ thử riêng từng môn, hạt 82. Chromium 131 Linux Canvas hai khổ, chuột, phím, cảm ứng mô phỏng. Đặt đồng hồ qua hạn nên ảnh hiện ngày 16/12. Chọn sai, thoát, quay lại ngoại tuyến, tự sửa, ôn, đọc báo cáo. Thẻ thứ hai nhận thay đổi. Chưa thử nộp đồng thời.
- LT-015, LT-017, LT-021 chờ main. Cộng có nhớ 53 → 81, danh từ chiếc bàn → ngọn đèn, hiện tại đơn runs → cycles trên nhánh. Ví cuối từng hồ sơ 52 vàng, 41 năng lượng và 24 ngoại giao. Mức cơ bản, địa chỉ SGK Toán và Việt mới sơ bộ. Nhãn phản hồi phân biệt tự sửa với đúng ngay, chưa chứng minh trẻ hiểu quy tắc. Truyện giữ đúng vật ở xưởng, chưa có hệ quả mới. LT-018 còn che khuất trong mưa.
- Node 22.16.0 main 322/322, nhánh 327/327, chỉ mục ngoại tuyến khớp. Các kịch bản khôi phục và ôn, báo cáo phụ huynh, bao phủ học liệu đều đạt trên nhánh. Chưa đo máy thật, trình đọc màn hình hoặc quan sát trẻ. Cần rà nguồn trước nghiệm thu #85. Giữ #82 cho chủ dự án.

### 15/12/2026 · 11 giờ 02 · Trồng hoa và sơn tường

- Main `faf9464` 0.7.0 và [#85 · 602becc](https://github.com/linhhuynh3112-cyber/lang-trang/blob/602becc9b2bb9dfa459f18916ee68aefa42191e8/PROGRESS.md) 0.8.0 nháp. LT-022 mới, chờ xác minh trên main. Cộng cùng mẫu 5/20 + 5/20 rồi tính hai ngày sơn 13/25. Nhân 3/9 với 3/11 rồi tính 5/10 của 5/10 khu đất. Mỗi tuyến 28 → 40 → 59 vàng gồm 1 vàng tích lũy 4%. Trên nhánh, sai không tăng ví, quay lại thấy lựa chọn sai kèm hướng tính, tự sửa và đọc nhật ký hai câu. Tình huống vườn hoa vẫn nối sang nhiệm vụ đèn, chưa thấy vườn thay đổi.
- Hai thẻ ngoại tuyến cùng gửi 9/99 qua Enter, một lần mỗi bản và khổ. Sau tải lại có 40 vàng, một câu, một dòng nhật ký. Không khẳng định mọi tình huống đồng thời. LT-018 còn chen gần ở cả hai mật độ.
- Node 22.16.0 đạt 322/322 trên main và 329/329 trên nhánh. Chỉ mục ngoại tuyến khớp. Đã chơi lại kịch bản ôn và khôi phục ba môn trên nhánh. Toán tập 2 bài 60, 63 mới đối chiếu nguồn thứ cấp. Chưa đo máy thật, trình đọc màn hình hoặc quan sát trẻ. Giữ #85 nháp, #82 dành cho chủ dự án.

### 15/12/2026 · 12 giờ 06 · Tra sách và ôn nhân phân số

- Main `faf9464` (0.7.0) và [#85 · 8414740](https://github.com/linhhuynh3112-cyber/lang-trang/blob/84147401d3d4279e5fb78912727c2e2386227c74/PROGRESS.md) (0.8.0 nháp). Tra cứu được 18 kỹ năng Toán và 15 Tiếng Việt theo trang in, một số chỉ khớp một phần. Đọc hiểu chưa gắn với bài cụ thể. [Chỉ mục cũ](https://github.com/linhhuynh3112-cyber/lang-trang/blob/84147401d3d4279e5fb78912727c2e2386227c74/docs/47-52/52-index-old.jpg) · [Chỉ mục mới](https://github.com/linhhuynh3112-cyber/lang-trang/blob/84147401d3d4279e5fb78912727c2e2386227c74/docs/47-52/52-index-pr.jpg). Ở 390 cần cuộn khi mở bảng. Tranh và tiến độ nhiệm vụ đèn vẫn hiện, chưa thêm hệ quả truyện.
- LT-022 thử sai, đổi đề sau mẫu, tự sửa, ôn qua hạn và kiểm tra ví bằng chuột, chạm mô phỏng, Enter và Escape. LT-018 kiểm tra cả hai mật độ. Node 22.16.0 đạt 322/322 trên main và 331/331 trên nhánh, chỉ mục ngoại tuyến khớp. Kịch bản ba môn và học mẫu hai mức đạt cả hai khổ. Chưa đo máy thật, thử trình đọc màn hình hoặc quan sát học sinh.
- Rà tiếp ngữ cảnh, hình và đơn vị theo từng biến thể. Giữ #85 nháp, #82 dành cho chủ dự án.

### 15/12/2026 · 13 giờ 11 · Giờ Việt Nam · Đọc hiểu tại hội làng

- Main 0.7.0 `faf9464` và [#85 · bad4001](https://github.com/linhhuynh3112-cyber/lang-trang/blob/bad40018cafdf9502cf7e7de13bac51017cac9ea/PROGRESS.md#doc-hieu-52) 0.8.0 nháp. Thêm [LT-023](#lt-023), tái kiểm tra [LT-022](#lt-022) và [LT-018](#lt-018). Ôn tìm địa điểm và suy luận, thử nhớ vị trí, đọc lại, tự sửa và xem báo cáo. Sau sửa ở khổ 390 thấy tranh đầu bài cùng bốn lựa chọn, còn cuộn khi xem gợi ý. Chuyện hội làng chưa tác động đến sân 3D.
- Node 22.16.0 đạt 322/322 trên main và 333/333 trên nhánh, chỉ mục ngoại tuyến khớp. Đã chơi hai khổ mô phỏng. Chưa thử máy thật, trình đọc màn hình, đo hiệu năng thực tế hay quan sát học sinh. Đọc [phiếu](https://github.com/linhhuynh3112-cyber/lang-trang/blob/bad40018cafdf9502cf7e7de13bac51017cac9ea/docs/47-52/phieu.md#52) trước khi rà tiếp. Giữ #85 nháp và dành #82 cho chủ dự án.

<a id="sau-85"></a>
### 15/12/2026 · 14 giờ 07 · Giờ Việt Nam · Sau khi hợp nhất #85

- Main [10ff816](https://github.com/linhhuynh3112-cyber/lang-trang/commit/10ff816f067a8bb558d3c2ea6f1ad9d0abbbe5fc), 0.8.0. Chromium 131 Linux, hồ sơ thử riêng, 390 × 844 và 768 × 1024, chạm mô phỏng, chuột, phím, đồng hồ mô phỏng qua hạn. Đã chơi đọc hiểu, phân số và hiện tại đơn trên Canvas, thử mở lại ngoại tuyến, hai thẻ và báo cáo. WebGL phần mềm cho sân làng. Node 22.16.0 đạt 333/333, chỉ mục ngoại tuyến khớp.
- Đã xác minh [LT-022](#lt-022), [LT-023](#lt-023), [LT-015](#lt-015), [LT-017](#lt-017), [LT-021](#lt-021). Nạp tám trường hợp bài dở từ mã 0.7.0 `faf9464` trên hai khổ, gồm đọc hiểu hai mức, cộng cơ bản và nhân nâng cao đã thử sai. Đề, lựa chọn và ví được giữ, sửa đúng chỉ thưởng một lần, mỗi hồ sơ có một dòng trong báo cáo. Không dùng dữ liệu người chơi.
- Trong phút đầu, trẻ thấy mục tiêu và dấu Thử lại, cần cuộn để xem hết gợi ý trên điện thoại. Tranh hội làng giúp đặt tình huống nhưng đáp án chưa đổi cảnh triển lãm. Còn [LT-018](#lt-018) và khoảng cách từ nhận biết tới tự giải thích. Chưa xác nhận mức khó tương đương sách, hiệu quả với trẻ thật, máy thật hay trình đọc màn hình. [Tổng kết 47–52 và đề xuất cần duyệt](PROGRESS.md#sau-52). Không thay đổi game.

<a id="kiem-tra-san"></a>
### 15/12/2026 · 15 giờ 03 · 0.8.0 · Sân chung sau khi giao rau

- Main [10ff816](https://github.com/linhhuynh3112-cyber/lang-trang/commit/10ff816f067a8bb558d3c2ea6f1ad9d0abbbe5fc) · [PR tài liệu #86](https://github.com/linhhuynh3112-cyber/lang-trang/pull/86). Chromium 131 Linux mô phỏng 390 × 844 và 768 × 1024, chuột, phím, chạm, giảm chuyển động ở khổ lớn khi chơi sân chung. Hồ sơ thử riêng Người, thung lũng, hạt 82, đã giao cà rốt, hẹn giỏ. Canvas ngoại tuyến, chọn việc qua giao diện, thử sai, xin gợi ý, Escape, tải lại, tự sửa và xem kết quả. WebGL phần mềm riêng cho [LT-018](#lt-018).
- Trong phút đầu, lời nhờ của Mực nêu rõ số cm nhưng khi sai có thể khuất nút [LT-002](#lt-002), hình chưa giúp đo [LT-012](#lt-012). Tưới và chia bữa luyện đếm từng phần. Mầm khóa van, Vừng mời năm người. [LT-013](#lt-013) và [LT-014](#lt-014) còn mở. Chơi lại tưới vẫn chỉ có ba việc hoàn thành, ví 28 vàng, 20 năng lượng, 8 ngoại giao, kho và lô giao không đổi. Không thấy lỗi JavaScript trong tuyến này.
- Node 22.16.0 đạt 333/333, chỉ mục ngoại tuyến khớp, [LT-016](#lt-016) còn chờ máy thật. Chưa đo hiệu năng thiết bị, nghe trình đọc màn hình hoặc quan sát trẻ. [Đánh giá và phạm vi học](PROGRESS.md#san-chung-080). Không sửa game, chờ duyệt 53–55.

<a id="audit-cu-dan-53"></a>
### 15/12/2026 · 15 giờ 29 · 0.8.0 → nhánh 0.8.1 · Cư dân và xe của Mầm

- Main `ca5e8bb` và [Mục 53 · #87](https://github.com/linhhuynh3112-cyber/lang-trang/pull/87). Chơi cả hai khổ 390 × 844, 768 × 1024 bằng chuột, phím và chạm mô phỏng. Theo chân cư dân, đổi buổi, trở về sân rồi vào việc của Mầm. Cân lệch 1 và 5 kg, thấy bên phải nặng hơn 4 kg, thoát, mở lại ngoại tuyến, chuyển giỏ 2 kg sang trái, đạt 3 và 3 kg. Xe đi tiếp, ví vẫn 28/20/8.
- [LT-018](#lt-018) giữ đầu P2, chờ main. 335/335 kiểm thử trên nhánh, chỉ mục và cập nhật ngoại tuyến đạt. Mục tiêu học là so sánh hai tổng. Chưa có căn cứ gắn mức khó với một bài cụ thể trong SGK. Chưa kiểm tra máy thật, người học hoặc trình đọc màn hình. LT-016 vẫn chờ iOS. Lượt kế tiếp kiểm tra PR và main trước khi chọn việc.

<a id="giao-rau-081"></a>
### 15/12/2026 · 16 giờ 04 · Giờ Việt Nam · 0.8.1 · Từ xe của Mầm tới bếp Vừng

- [#88](https://github.com/linhhuynh3112-cyber/lang-trang/pull/88) · So main `ca5e8bb`, [#87](https://github.com/linhhuynh3112-cyber/lang-trang/pull/87) `7914a6b`, rồi chơi lại trên main `c16b4b5`. Chromium 131 Linux, WebGL phần mềm, hồ sơ riêng, 390 × 844 và 768 × 1024 (giảm chuyển động ở khổ lớn), chuột, phím và chạm mô phỏng. Node 22 đạt lần lượt 333/333, 335/335 và 335/335, chỉ mục ngoại tuyến khớp.
- **Mỹ thuật và chuyển động** · Trong phút đầu thấy hai người cạnh bếp tách nhau. Khi đổi buổi có thể theo chân từng người. Còn che khuất khi mưa. [LT-018](#lt-018) đã xác minh ở bốn hướng 144%, thêm 52%, 106%, 270% ở hướng đầu và mưa lúc 4,1/4,4/4,8 giây. [Số đo hiệu năng](PROGRESS.md#cu-dan-53) chỉ đại diện máy thử.
- **Giao diện** · Từ mục tiêu mở xe, thấy bên phải nặng hơn 4 kg. Escape, tải lại ngoại tuyến vẫn giữ cách xếp. **Cách chơi** · Chuyển 2 kg từ phải sang trái, từ 1 và 5 thành 3 và 3. Đi qua cầu hoặc ven bờ, giao đúng một lô thực phẩm, ví 28/20/8 không đổi.
- **Truyện** · Chọn Súp nắng đầu mùa, hẹn sửa giỏ với Mầm hoặc làm bàn với Vừng. Tải lại vẫn giữ lời hẹn. **Học tập** · So sánh tổng khối lượng, chưa thử đổi bộ giỏ để loại trừ nhớ vị trí. Trong ca [LT-016](#lt-016), luyện cộng số tự nhiên qua đề khung đèn. Nhập 52 chưa có thưởng, sửa thành 53 được 12 vàng. [Thư viện](docs/47-52/52-bao-phu.md) gắn `m-add` với Toán 4 Kết nối tri thức tập 1 bài 2 trang 9, đề cơ bản tự soạn. Chưa có căn cứ gắn bài cân xe với bài đổi đơn vị.
- Chưa đo máy thật, trình đọc màn hình hoặc học sinh. Lượt tới lập phiếu 54 cho LT-002, LT-013 và LT-014 trước khi sửa. Chưa thay đổi quy tắc thưởng, dữ liệu lưu hoặc học liệu.

<a id="san-082"></a>
### 15/12/2026 · 18 giờ 15 · Giờ Việt Nam · 0.8.1 → 0.8.2 · Một gáo vừa đủ

- Đối chiếu lượt 17 giờ còn ở máy thử và chơi lại trên main `e776fc6`, nhánh [#89](https://github.com/linhhuynh3112-cyber/lang-trang/pull/89) `cfbbe1a` rồi main `eee36b0`. [Phiếu 54 và ảnh](docs/54.md) · [Tiến độ](PROGRESS.md#san-54). Hồ sơ riêng sau khi giao rau, hạt 82, 83. Chromium 131 Linux, Canvas, 390 × 844 và 768 × 1024, giảm chuyển động ở khổ lớn. Chuột, phím, chạm mô phỏng. Kiểm tra riêng [LT-018](#lt-018) ở làng mới và làng đông.
- **Mỹ thuật** · Trong phút đầu thấy cây, lá chuối và độ nghiêng của kệ thay hình chuyến xe. **UI** · [LT-002](#lt-002) và [LT-013](#lt-013) đạt trong mô phỏng. **Cách chơi** · [LT-014](#lt-014) cho rút hoặc chuyển một phần đúng nơi, thử sai rồi tự sửa sau tải lại ngoại tuyến. Hai thẻ cùng làng cập nhật lượt 12 → 13. Chơi lại tưới vẫn chỉ ghi ba việc, một lô rau, ví 28/20/8.
- **Truyện** · Mầm khóa van, Vừng mời cả bàn, Mực xếp sách. **Học tập** · Đếm tương ứng, giữ tổng khi chuyển, đổi bên thừa giữa bữa ăn và luống cây. Mới kiểm chứng khả năng thao tác. [LT-012](#lt-012) vẫn có thể dựa vào số ghi sẵn. Chưa có căn cứ coi việc ghép số là đạt bài lớp 4.
- Node 22.16.0 đạt 335/335 → 342/342 trên nhánh và main mới. Chỉ mục và mô phỏng cập nhật đạt. Chưa thử máy thật, trình đọc màn hình hoặc học sinh. [LT-016](#lt-016) giữ P1. Không ghi nhận P0 mới. Lượt tiếp theo lập phiếu 55, chưa thay chương trình học.

<a id="so-kham-pha"></a>
### 15/12/2026 · 19 giờ 02 · Giờ Việt Nam · Sổ khám phá lớp 4

- Main `aa678fc` (0.8.2) và [#91](https://github.com/linhhuynh3112-cyber/lang-trang/pull/91) `20126e0` (0.8.3). Hồ sơ thử riêng, Chromium Linux, chuột, Enter, chạm mô phỏng, 390 × 844 và 768 × 1024, giảm chuyển động ở khổ lớn. Cả hai bản đều giữ vàng ở 28 sau khi trả lời 59 cho 25 + 28, mở lại, xem gợi ý và lời giải. Đổi sang bài mới, nhập 81, ví lên 40 và giữ sau tải lại.
- **Giao diện và mỹ thuật** · Bản cũ chỉ có ba lối môn và các việc cũ. Trong phút đầu trên bản mới, từ sân chọn Luyện tập → Sổ khám phá → kỹ năng Toán. Sổ dùng biển sách, giấy và dấu chữ. Đã kiểm tra qua giao diện cả 100 câu trên mỗi khổ, nút đáp án cao từ 44 px, không tràn ngang. [Phiếu và ảnh](docs/hoc-lieu/README.md). Không đổi cảnh 3D. [LT-018](#lt-018) được kiểm tra riêng.
- **Chơi và truyện** · Từ Làng em, giúp Mầm đọc bản đồ để tìm bến, đúng ngay 3/4. Sửa câu còn lại sau khi mở lại ngoại tuyến. Kết quả có lời đáp và dấu trong sổ, chưa có chuyển động ở bến. Hai thẻ cùng trả lời và cùng bấm tiếp chỉ tới 2/6. Ví, bài chính, số câu và phần thưởng chính giữ nguyên. Dấu lưu trên trình duyệt và không theo tệp xuất.
- **Học tập** · So sánh phân số cùng mẫu (Toán 4 tập 2 bài 58), sửa một câu trong ba và mở ôn riêng câu đó. Đọc chi tiết (Tiếng Việt 4 tập 1 bài 1), tìm hướng trên bản đồ (Lịch sử và Địa lí 4 bài 1), thử nối ý tiếng Anh. Đề tự soạn, Công nghệ chưa có sách gốc. Vẫn có thể thử lần lượt để lấy dấu. Mục 55 cần đo khả năng chỉ ra căn cứ rồi áp dụng vào dữ kiện khác. Chưa có quan sát học sinh.
- [Đã hợp nhất và kiểm tra lại](PROGRESS.md#hl4) trên main `86c31fc` (0.8.3), cả 100 câu trên từng khổ, thêm lượt sai và tự sửa. [LT-024](#lt-024) mới là đề xuất cho 55. Node 22.16.0 đạt 342/342 → 346/346 trên PR và main, chỉ mục, cập nhật mô phỏng và [phát hành](https://github.com/linhhuynh3112-cyber/lang-trang/actions/runs/49535230574) đạt. [LT-016](#lt-016) chờ iOS. Chưa thử máy thật hoặc trình đọc màn hình, không suy ra hiệu năng thiết bị từ WebGL phần mềm.

<a id="can-cu-084"></a>
### 15/12/2026 · 20 giờ 05 · Giờ Việt Nam · 0.8.3 → 0.8.4 · Vì sao em biết?

- [Phiếu và ảnh](docs/55/README.md) · [#93](https://github.com/linhhuynh3112-cyber/lang-trang/pull/93) · main `5d67f75` → nhánh `6258393` → main `36b2d74`. Chromium Linux mô phỏng, Canvas, Người 82, hai khổ 390 × 844 và 768 × 1024, giảm chuyển động ở khổ lớn. Chuột, chạm, phím. Thử thêm Tab và Enter ở hạt 94. [LT-018](#lt-018) đo riêng trong 3D.
- **Chơi và giao diện** · [LT-024](#lt-024) trên gốc vẫn lấy được dấu bằng cách chọn đầu tiên còn lại, 1/6 và 2/6 đúng ngay. Trong phút đầu trên bản mới, sau câu gốc mở ngay cảnh khác. Phải khớp 6 cặp đọc và 3 cặp Toán. Ở mỗi khổ, cố ý sai hai cảnh mỗi nhóm, tải lại ngoại tuyến và sửa riêng phần sai. Sổ ghi đọc 4 tự làm, 2 sau gợi ý, Toán 1 tự làm, 2 sau gợi ý. Hai thẻ cùng tiến chỉ lên 2/6, giữ dấu cũ, bài chính 25 + 28 và ví.
- **Truyện, mỹ thuật, học tập** · Từ Mầm cuộn chiếu sang Vừng cất thóc, chọn hành động và giải thích vì sao đó là phòng mưa. Đoạn tự soạn theo kỹ năng đọc chi tiết, Tiếng Việt 4 tập 1 bài 1. Đổi từ phần bể sang độ dài luống, đối chiếu các ô gạch chéo cùng cỡ, Toán 4 tập 2 bài 58. Mức vận dụng do game đặt. Chưa có hệ quả ngoài sổ, chưa quan sát học sinh.
- Node 22.16.0 đạt 346/346 → 349/349 trên nhánh và main mới. Chỉ mục, thử ngoại tuyến, [phát hành](https://github.com/linhhuynh3112-cyber/lang-trang/actions/runs/49546614660) đạt. [LT-016](#lt-016) chờ iOS. Chưa đo pin hay hiệu năng máy thật, chưa dùng trình đọc màn hình. Lượt sau tái hiện [LT-009](#lt-009) và [LT-010](#lt-010) trước khi sửa.

<a id="tui-085"></a>
### 15/12/2026 · 21 giờ 13 · Giờ Việt Nam · 0.8.4 → 0.8.5 · Soạn túi theo lời khách

- Main `1e39853` → [#95](https://github.com/linhhuynh3112-cyber/lang-trang/pull/95) `d4dd85e` → main `07563b8`. [Phiếu và ảnh](docs/56/README.md). Chromium Linux, Người 82, Canvas, ngoại tuyến, 390 × 844 và 768 × 1024, tắt tiếng, chuột, phím, chạm mô phỏng. Đảo hai đơn và giảm chuyển động, thử cả nút đóng và Escape.
- **UI và cách chơi** · Trong phút đầu thêm nhỏ – lớn – nhỏ cho ba cốc, lớn – nhỏ cho hai cốc. [LT-009](#lt-009) từ bỏ hai rồi thêm hai đến đổi đúng một chiếc sau tải lại. Thử cả cuối túi, thiếu và thừa. Chơi lại và mở hai thẻ, nút cũ mất khi thẻ kia giao xong. Ví 28/20/8, kho 1/0/0, một dấu hoàn thành.
- **Mỹ thuật và truyện** · Cốc hoa sen có hai kích cỡ, dấu ! trên chiếc cần đổi. Khách nhắc đúng vật rồi cảm ơn. Quầy vẫn tách khỏi sân 3D, chưa thấy động tác nhận túi. [LT-018](#lt-018) đo riêng.
- **Học** · [LT-010](#lt-010), nhận biết two, three và small trong lời yêu cầu. Khi đảo nút, lặp nút đầu cho sai cỡ. Mẫu có hình và chữ sau khi xin. Vẫn có thể dò. Chưa đủ căn cứ gán bài lớp 4 hay chuẩn Movers, chưa quan sát trẻ.
- Node 22.16.0 từ 349/349 đến 353/353 trên nhánh và main mới. Chỉ mục, cập nhật ngoại tuyến từ 0.8.4 và [phát hành](https://github.com/linhhuynh3112-cyber/lang-trang/actions/runs/49559870680) đạt. [LT-016](#lt-016) còn chờ iOS, chưa thử giọng nói, trình đọc màn hình hoặc hiệu năng thiết bị. Lượt sau ưu tiên [LT-012](#lt-012).

## Nhật ký ngày 16/12/2026

<a id="thuoc-086"></a>
### 00 giờ 15 · 0.8.6 · Đo khe kệ của Mực

- Main `a95cfbf` → [#97](https://github.com/linhhuynh3112-cyber/lang-trang/pull/97) `83215b1` → main `bbb545b`. [So sánh cùng cảnh](docs/57/README.md). Chromium 131 Linux, Người 81–83 ở thung lũng Trái Đất. Sau giao rau, mở Chuyến xe của Mầm, chọn kệ. Canvas ngoại tuyến, 390 × 844 chạm mô phỏng, 768 × 1024 chuột, cả hai có phím, giảm chuyển động và tắt tiếng.
- **UI và cách chơi** · Trong phút đầu, từ ghép số và thử sang chỉ hai mốc, chêm và thử. Kệ nghiêng khi thiếu hoặc thừa. Thử sai vạch, tự sửa, đóng và tải lại giữa chừng. Qua cả sáu tổ hợp trên nhánh và main mới. Hai thẻ, một dấu hoàn thành, kho 1/0/0, ví 28/20/8.
- **Học** · [LT-012](#lt-012), Toán 4 trừ số nhỏ cơ bản, liên hệ m-subtract tập 1 bài 2 trang 9. Đo bằng hiệu là tình huống tự soạn, chưa đối chiếu riêng bài đo trong sách. Có thể thử từng miếng. Chưa quan sát trẻ.
- **Mỹ thuật và truyện** · Sách nghiêng theo miếng chêm, Mực xếp tập mẫu khi kệ ngang. Còn thiếu cảnh nhân vật thực sự dùng kệ trong sân 3D. [LT-018](#lt-018) kiểm tra riêng cả hai mật độ. Chưa đo hiệu năng trên thiết bị thật hoặc nghe trình đọc màn hình.
- Node 22.16.0 từ 353 lên 357 kiểm thử, đạt trên nhánh và main mới. Chỉ mục, [LT-016](#lt-016) mô phỏng và [phát hành](https://github.com/linhhuynh3112-cyber/lang-trang/actions/runs/49599693936) đạt. Lượt sau lấy main mới nhất, xem [ứng viên sau 57](PROGRESS.md#thuoc-57) trước khi lập phiếu.

<a id="xuong-087"></a>
### 01 giờ 15 · 16/12/2026 · Giờ Việt Nam · Xưởng mộc của Mực · 0.8.7

- Main `0b52d55` → [#99](https://github.com/linhhuynh3112-cyber/lang-trang/pull/99) `08621f1` → main `0d852da`. [Ảnh cùng cảnh và biến thể](docs/58/README.md). Hồ sơ riêng Người 82, 83 sau giao rau và chia bữa. Chromium Linux 131, Canvas ngoại tuyến, giảm chuyển động, tắt âm. 390 × 844 chạm mô phỏng, 768 × 1024 chuột, cả hai dùng phím. Đổi chéo điều khiển trên nhánh và thử thêm WebGL ở 390.
- **UI và cách chơi** · Trong phút đầu sau kệ đơn, mở xưởng, dự đoán hai độ dài rồi mới thử. Dư, thiếu, đủ tổng sai chỗ, Esc và tải lại, đổi chỗ, dịch đường cắt từng cm qua 3 + 3. Bốn lượt đạt trên nhánh và main mới. Hai thẻ, chỉ một dấu kệ. Ví 28/20/8, kho 1/0/0.
- **Học** · [LT-012](#lt-012), Toán 4 cộng trừ cơ bản, tập 1 bài 2, vận dụng tự soạn. 3 + 4 không còn đúng khi đảo khe. [LT-025](#lt-025) gộp ghi nhận biển tới lớp sau khi chơi lại.
- **Mỹ thuật và truyện** · Sen và Tre nghiêng theo sai lệch, Mực xếp sách khi cả hai kệ ngang. Chưa thấy nhân vật dùng kệ trong sân 3D. [LT-018](#lt-018) kiểm tra riêng ở hai mật độ.
- Node 22.16.0 từ 357 lên 361 ca đạt, chỉ mục ngoại tuyến, [LT-016](#lt-016) mô phỏng và [phát hành](https://github.com/linhhuynh3112-cyber/lang-trang/actions/runs/49612219039) đạt. Chưa có máy thật, trình đọc màn hình hay quan sát trẻ.
- Đo sân riêng bằng world-benchmark, 135%, Chromium 131 SwiftShader, trung vị 9 mẫu sau 4 lượt làm nóng, ms chi tiết / tiết kiệm trước → sau. 390 có 65,3 / 55,2 → 71,8 / 86,1. 768 có 98,3 / 123,6 → 96,2 / 134,0. 390 giả lập CPU chậm 4 lần có 85,7 / 80,5 → 76,0 / 79,6. Mã vẽ sân không đổi. Chỉ một đợt mỗi bản, chưa tách được ảnh hưởng tải máy, không suy ra FPS trên điện thoại.

<a id="bien-088"></a>
### 02 giờ 16 · 16/12/2026 · Giờ Việt Nam · Hai ngả đường làng · 0.8.8

- `334a62c` → [#101](https://github.com/linhhuynh3112-cyber/lang-trang/pull/101) `3a8fd6f` → main `9b4022e`. [Cùng cảnh và biến thể](docs/59/README.md). Người 82 và 83 sau giao rau và chia bữa, Chromium 131 Linux, Canvas ngoại tuyến 390 × 844 và 768 × 1024. Chuột, chạm mô phỏng, Enter, Esc, giảm chuyển động, tắt tiếng. Thêm WebGL phần mềm 390 trên nhánh.
- **Cách chơi và UI** · Viết biển, rẽ nhầm ao, tải lại, bỏ rồi chọn lại mốc. Trong phút đầu sau khi gắn biển, mở Hai ngả đường làng. Sai cả hai, xin gợi ý, sửa lối, đóng, mở lại, đổi mái một lần rồi đi thử. Hạt 83 giữ lối và đổi mái khi đổi khách. Đã chơi lại bốn tổ hợp và trọn tám lời nhờ ở hai khổ trên main. Tiêu điểm chuyển tới phản hồi và lời mới. Hai thẻ trên hồ sơ 82, ví 28/20/8, kho 1/0/0 và sổ giao giữ nguyên.
- **Học** · [LT-025](#lt-025), Tiếng Việt 4 vi-reading mức 1, gần kỹ năng tìm chi tiết tập hai bài 3 trang 17. Đoạn tự soạn có cả mốc gián tiếp và câu phủ định. Hai căn cứ chỉ tô sau khi đúng. Chưa xác nhận độ khó tương đương sách, chưa quan sát học sinh.
- **Mỹ thuật và truyện** · Khách mang sách, diều, hạt giống hoặc bát, có kết quả riêng khi tới nhà. Đường nét đứt vẫn hiện khi tắt chuyển động. Còn thiếu tương tác trực tiếp trong không gian làng [LT-026](#lt-026). Kiểm tra riêng [LT-018](#lt-018).
- Node 22.16 từ 361 lên 365 ca đạt. Chỉ mục, mở lại ngoại tuyến, [nâng bản mô phỏng](#lt-016) và [phát hành](https://github.com/linhhuynh3112-cyber/lang-trang/actions/runs/49625009333) đạt. Chưa thử thiết bị thật, nghe trình đọc màn hình hay đo FPS trên điện thoại.

<a id="sa-ban-089"></a>
### 04 giờ 12 · 16/12/2026 · Giờ Việt Nam · Đặt biển trên sa bàn 3D · 0.8.9

- `5bb4f48` → [#103](https://github.com/linhhuynh3112-cyber/lang-trang/pull/103) `a0df0fb` → main `b4ef9b6`. [Phiếu và ảnh](docs/60/README.md). Gộp kết quả thử chưa ghi của lượt trước trên cùng gốc. Chromium 131 Linux, SwiftShader, 390 × 844 và 768 × 1024, chuột, phím, chạm mô phỏng, ngoại tuyến. Tắt tiếng, thử giảm chuyển động.
- **Cách chơi và giao diện** · Trong phút đầu chọn ao, thử sai mái, Esc, tải lại, đổi riêng mái bằng Enter, theo Mực trả sách. Mây theo cây bàng, tìm mái màu lá. Đặt biển trên vật thể, 3 thao tác để đi, sửa một chặng và thử lại mất 2. Đổi cảnh rồi bấm vị trí cũ thất bại. Đã chơi lại cả hai hạt và hai khổ trên main. [LT-026](#lt-026) đạt. Mất WebGL vẫn tiếp tục được bằng sơ đồ.
- **Học tập** · Tìm chi tiết Tiếng Việt 4 mức 1, liên hệ một phần bài 3 tập hai trang 17. Thử đảo vị trí có quy luật dẫn đến [LT-027](#lt-027). Chưa đo mức hiểu của học sinh hay xác nhận độ khó tương đương sách.
- **Mỹ thuật và truyện** · Có bóng đổ, biển và dấu đường, khách dừng tại mốc và trao vật khi đúng. Đã sửa phản hồi nhận sách quá sớm và viền che đầu. Cảnh còn tách khỏi sân, chưa có hệ quả quan hệ dài hạn. Xem riêng [LT-018](#lt-018).
- Node 22.16 đạt 367/367, chỉ mục, hai thẻ, nâng bản thử và [Pages](https://github.com/linhhuynh3112-cyber/lang-trang/actions/runs/49648122372) đạt. Một lượt thử 2D trước khi chốt mã hết thời gian chờ sẵn sàng, thử lại trên mã cuối đạt cả hai khổ. Ví, kho, lượt và sổ giao không tăng. Chưa thử iOS [LT-016](#lt-016), cảm ứng thật, trình đọc màn hình hoặc FPS điện thoại.

<a id="kiem-bien-0810"></a>
### 05 giờ 17 · 16/12/2026 · Giờ Việt Nam · Kiểm tra biển cho bạn · 0.8.10

- `bc87ea6` → [#105](https://github.com/linhhuynh3112-cyber/lang-trang/pull/105) `9b43156` → main `815af41`. [Phiếu và ảnh](docs/61/README.md). Chromium 131 Linux, SwiftShader, 390 × 844 và 768 × 1024, chạm mô phỏng, phím, chuột, ngoại tuyến, giảm chuyển động trên 768. Đã chơi lại trên main.
- **Chơi và giao diện** · Trong phút đầu chọn nhầm “trả sách”, đọc giải thích, nhấn Esc rồi tải lại. Hai lựa chọn vẫn còn. Sửa căn cứ, giữ ao sen và đổi riêng mái đỏ sang xanh. Lượt ngắn nhất cần 4 thao tác thay cho 3 vì bổ sung hai căn cứ, giảm một lần đặt biển. Mất WebGL vẫn đi tiếp bằng sơ đồ. Ví, kho, lượt và sổ giao giữ nguyên.
- **Học** · [LT-027](#lt-027) đạt về cơ chế. Lời mới của Mây cần suy ra màu lá, Mầm cần loại lối bị dặn tránh. Tiếng Việt 4, tập hai bài 3 tr.17, tìm chi tiết mức 1, chỉ khớp một phần. Còn có thể thử dần. Xem [LT-028](#lt-028).
- **Mỹ thuật và truyện** · Dấu đường và cờ cho biết khách sẽ đi đâu. Mực được mượn truyện khi trả sách đúng nhà. Hệ quả còn ngắn, cảnh tách khỏi làng. [LT-018](#lt-018) chưa tái hiện trùng điểm.
- Node 22.16 đạt 368/368, chỉ mục, hai thẻ, nâng bản thử và [Pages](https://github.com/linhhuynh3112-cyber/lang-trang/actions/runs/49660989912) đạt. Thời gian dựng chế độ nhẹ khi giảm CPU 4 lần cao hơn trong hai lượt đo. Chưa xác định nguyên nhân. Chưa thử iOS [LT-016](#lt-016), cảm ứng thật, trình đọc màn hình, FPS máy thật hay học sinh.

<a id="hoi-0811"></a>
### 06 giờ 14 · 16/12/2026 · Giờ Việt Nam · Hỏi khách trước khi dẫn đường · 0.8.11

- `4175edc` → [#107](https://github.com/linhhuynh3112-cyber/lang-trang/pull/107) `abf10e5` → main `ea203e4`. [Phiếu và ảnh](docs/62/README.md). Chromium 131 Linux, 390 × 844 và 768 × 1024, chạm mô phỏng, chuột, Enter, ngoại tuyến, giảm chuyển động trên 768. Thử 2D và WebGL SwiftShader trên nhánh, chơi lại WebGL trên main.
- **Chơi và giao diện** · Trong phút đầu dẫn Mực trả sách rồi hỏi Mây. Bỏ sót nhà, hỏi lại lối, Esc, tải lại, hỏi màu, bỏ nhầm dấu và đến sai mái đỏ. Chọn lại mái xanh, hai bạn đi thả diều. Lượt thiếu cần 5 thao tác đúng thay vì 3 khi đủ. Dấu có chữ, nút cao từ 44 px, không tràn ngang ở màn đã đo. Hai thẻ cùng đi chỉ một lần có hiệu lực. Ví, kho, lượt và sổ giao không đổi.
- **Học** · [LT-028](#lt-028) đạt về cơ chế. Từ so màu lá chuyển sang [loại lối qua ao sen](docs/62/hoi62-768-answer.jpg), rồi nhận ra lời vá diều đã đủ. Tiếng Việt 4 tập hai bài 3 tr.17, tìm chi tiết mức 1, chỉ khớp một phần. Còn có thể thử từng cửa. Đề xuất [LT-029](#lt-029).
- **Mỹ thuật và truyện** · Đường chấm trên sa bàn tách đến hai nhà rồi thu về một. Nhân vật gặp nhau sát cửa, có lời kết nhưng chưa có cử chỉ trao vật riêng. [LT-018](#lt-018) chưa tái hiện trùng điểm.
- Node 22.16 đạt 370/370, chỉ mục, nâng phiên bản và [Pages](https://github.com/linhhuynh3112-cyber/lang-trang/actions/runs/49671210341) đạt. Sân 768 chế độ tiết kiệm, ba cặp trung vị ms trước → sau là 124,8 → 135,9, 147,0 → 121,4 và 141,2 → 135,0. Đổi thứ tự đo ở hai cặp cuối. Dao động hai chiều, mã dựng sân chính giữ nguyên, chưa quy nguyên nhân. Chưa thử máy thật, [iOS](#lt-016), trình đọc màn hình hoặc học sinh.

<a id="canh-en-0100"></a>
### 16/12/2026 · 09 giờ 18 (Việt Nam) · 0.9.0 → 0.10.0

- Chromium 131 Linux, hồ sơ riêng, chạm mô phỏng 390 × 844 ngoại tuyến. Trên `82f573f` sau [#109](https://github.com/linhhuynh3112-cyber/lang-trang/pull/109) và [#110](https://github.com/linhhuynh3112-cyber/lang-trang/pull/110), Sen hồng báo thừa 1 với 9 + 3. Thay 9 bằng 8, dịch thước, đo 9 − 5 = 4 cm. Chọn nhầm đợi mưa rồi sửa thành cuộn chiếu lúc đường khô (LT4-039, Tiếng Việt 4 T1 B1 tr.8–9, đọc bằng chứng, vận dụng, đoạn tự soạn). Thắp đèn, tải lại đến Cá chép.
- [#111](https://github.com/linhhuynh3112-cyber/lang-trang/pull/111) · [Ảnh và kết quả](docs/64/README.md). Trong phút đầu có thể dẫn Én đi nhầm và sửa lời. Trên main `befd6c0` tự chơi Đồng Vàng, gửi thuyền con còn hai nhà, nhầm nhà lá, thoát, tải lại và thay mái ngói. Giao bên ruộng, đọc “tránh thuyền con”, giữ mái đổi mốc, nhận Cuộn dây. Mở lại vẫn 1/4. Tiếng Việt 4 T2 B3 tr.17, đọc chi tiết mức cơ bản, khớp một phần. Lượt đầu có thể chép nhãn, lượt sửa cần loại mốc theo lời phủ định. Chưa quan sát học sinh.
- [LT-029](#lt-029) đã xác minh. Kịch bản bổ sung chuột, phím, chạm trên cả hai khổ dọc, 12 chặng và 8 thư tiếp sức, giảm chuyển động ở 768. Node 22 đạt 379/379, chỉ mục ngoại tuyến và [Pages](https://github.com/linhhuynh3112-cyber/lang-trang/actions/runs/49699975404) đạt. Chưa thử máy thật. Giữ [LT-016](#lt-016), theo dõi [LT-018](#lt-018), xem [LT-030](#lt-030) ở lượt sau.

<a id="hoi-dieu-0110"></a>
### 16/12/2026 · 10 giờ 30 (Việt Nam) · 0.10.0 trên main và 0.11.0 trên nhánh

- Sau [#112](https://github.com/linhhuynh3112-cyber/lang-trang/pull/112), main `cf3b9c7`, Chromium 131 Linux, hồ sơ riêng, chạm 768 × 1024 ngoại tuyến. Ở Phố Đèn chọn nhà lá còn hai nhà, thêm cầu gỗ bị báo nhầm mốc. Thoát và tải lại, thay bằng khóm sen. Tự giao đến nhà ngói cạnh sen. Sửa thư tránh sen, giữ cầu gỗ, thay mái nhà, được Sáo trúc 1/4. Tải lại còn tem. Tiếng Việt 4 T2 B3 tr.17, đọc chi tiết và loại mốc mức cơ bản, khớp một phần. [LT-018](#lt-018) đã kiểm cả hai làng.
- [LT-030](#lt-030) · [#113](https://github.com/linhhuynh3112-cyber/lang-trang/pull/113), mã `e842f26`, chỉ sửa phiếu ở `d919456`. Tự chơi Bãi sông, Đồi chè và Săn sao. Kịch bản bổ sung 390 × 844, 768 × 1024, 1280 × 720, xoay ngang 844 × 390. Thử chạm, phím, chuột, hai thẻ, 2D, giảm chuyển động. Chơi lại đủ bốn diều và bốn sao không nhân thưởng. Node 22 đạt 379/379 trên main, 382/382 trên nhánh, chỉ mục và nâng ngoại tuyến đạt. Kết quả đo sân trong phiếu chưa cho phép suy ra tốc độ máy thật. [CI #113](https://github.com/linhhuynh3112-cyber/lang-trang/actions/runs/49710385865) đạt ở `d919456`. Chưa thử iOS, Android thật, trình đọc màn hình hay học sinh.
- Xét duyệt tự động từ chối hợp nhất #113 vì thiếu PR audit và xác minh nhật ký trên main tại thời điểm yêu cầu. Giữ PR tính năng mở cho chủ dự án. Đợt này chỉ ghi audit, chưa phát hành 0.11.0. Tiếp tục [LT-016](#lt-016) và đối chiếu hai đầu nhánh trước khi thử lại.

<a id="cho-noi-66"></a>
### 11 giờ 15 · 16/12/2026 · Giờ Việt Nam · Hội diều và Chợ nổi

- Main `147647f` 0.11.0. Tự chơi Đầm sen, Chromium 131 cảm ứng mô phỏng 390 × 844 ngoại tuyến. Dây 51 m, 14 + 23 + 20 = 57, đoán dư 3 m bị dừng. Đổi 23 thành 17, đón gió đổi, thoát và tải lại. 18 + 17 + 20 thiếu 4 m, đổi 18 về 14 rồi chọn vừa đủ, thả được Chim lạc. Tải lại vẫn 1/4. Luyện cộng trừ số đo và đối chiếu dự đoán. 382 kiểm thử đạt.
- Bản thử 0.12.0, LT-031, 385 kiểm thử đạt. Thuyền và hàng phản hồi ngay khi đổi giỏ. Nút có cả chữ và hình. Chuyến đêm buộc đọc lại đơn khi đổi thứ tự, nhưng vẫn có thể thử dần. Kết thúc bằng cờ và lời kể, chưa thấy người nhận dùng quà trong sân 3D. Đối chiếu en-before-after, en-how-many và en-meaning lớp 4, chưa có trang sách xác nhận độ khó. Chưa quan sát trẻ, chưa đo máy thật hoặc xác minh trình đọc màn hình. Thời gian vẽ sân chi tiết 135% mô phỏng 390 tăng từ 70,5 lên 81,1 ms ở một cặp đo, cần đo lặp trước khi quy nguyên nhân. Chưa kết luận đạt AAA.

<a id="roi-nuoc-67"></a>
### 12 giờ 15 · 16/12/2026 · Giờ Việt Nam · Rạch Dừa và Phường rối nước

- Main `abc7be5` 0.12.0, 385 kiểm thử đạt. Tự chơi ngoại tuyến trên Chromium 131 cảm ứng mô phỏng 768 × 1024. Đơn thử sức yêu cầu diều trước táo, cam ở giữa. Xếp táo, cam, diều. Hai dấu hỏi chỉ đúng giỏ 1 và 3, đổi chỗ bằng hai chạm. Sau Esc và tải lại vẫn ở bước thay cam bằng bánh. Chọn nhầm xanh lá hai đèn rồi sửa về một đèn, nhận cờ, tải lại còn 1/8. Luyện đọc thứ tự và phủ định.
- Bản thử Mục 67, 387 kiểm thử đạt. Cùng đơn, mở sân khấu từ chợ. Giữ chèo thuyền khi đổi Vịt thành Rùa, sửa câu trả lời từ nguyên nhân cầu đang sửa sang mục đích đưa bạn đi học. Hồi hai giữ Ếch qua tải lại rồi thay gõ trống bằng treo đèn. Diễn lại vẫn 2/8 dấu. Đọc hiểu T2 bài 3 và trạng ngữ T2 bài 15 theo thư viện Tiếng Việt 4. Truyện tự viết. Nhận ra nguyên nhân và mục đích qua gợi ý chưa chứng minh trẻ tự giải thích được.
- Mái chèo từng vướng mặt rối, hiệu ứng kết màn làm dư 4 px ở 844 × 390. Đã sửa trên nhánh. Sân khấu 2D có vai phụ ra chào, dấu nằm ở sổ trong chợ, sân làng 3D chưa phản ánh kết quả. Lối vào phụ thuộc người chơi tìm thấy Chợ nổi. Cần đo máy thật, nghe trình đọc màn hình, quan sát học sinh trước khi kết luận về độ khó và mức hoàn thiện.

<a id="thuy-dinh-15"></a>
### 16/12/2026 · 15:07 giờ Việt Nam · Cồn Mây, Bếp nhà bè

- Main `90141cc` 0.12.0, Chromium 131 Linux, hồ sơ riêng, 390 × 844 cảm ứng mô phỏng, ngoại tuyến. Đọc thứ tự tiếng Anh, sửa chuối thành bánh ở giỏ đầu, đổi theo thư rồi chọn sai số đèn. Game nhắc đếm lại, chọn thuyền xanh lá một đèn, tải lại giữ 1/8 cờ. Mây dọn bữa tối, chỉ có thể nhận đơn hoặc đi bến tiếp.
- [LT-032](#lt-032), bản thử 0.13.0, cây dist `38a5fde`. Cùng đơn, mở thủy đình qua Chợ nổi. Trong phút đầu, nhận ra mỏ vàng, đổi Rùa sang Vịt một chạm giữ đèn rồi diễn. Chọn trời tối bị nhắc tìm mục đích. Hồi hai, thoát hai lần rồi tải lại vẫn có Rùa và đèn. Đổi đèn thành trống một chạm, diễn và chọn nguyên nhân các bè xa nhau. Diễn lại vẫn 2/8 dấu. Tiếng Việt 4 tập 2 bài 3 và 15, từ đọc chi tiết đến suy ra hành động và phân biệt nguyên nhân với mục đích.
- Sân khấu 2D có cử động và đạo cụ riêng, truyện nối được việc giao hàng. Nút vào còn nằm trong chợ. Chưa thấy dấu ở sân 3D. [LT-018](#lt-018) đo riêng trên WebGL. Main đạt 385 kiểm thử, bản thử 387. Không phát hiện P0/P1 mới trong tuyến này. Chưa đo trên iOS thật, chưa thử trình đọc màn hình hay quan sát học sinh. Chưa xác nhận AAA.

<a id="det-co-68"></a>
### 16/12/2026 · 16:10 giờ Việt Nam · Hội sen và Xưởng dệt cờ

- Main 0.13.0 `3a7eaf5` sau #119. Tự chơi Chromium 131 Linux, 768 × 1024 cảm ứng mô phỏng, Esc, tải lại ngoại tuyến. Sửa Vịt thành Ếch giữ trống, phân biệt gió át tiếng gọi với mục đích mời bạn. Hồi hai thoát lúc Vịt gõ trống, vào lại có gợi ý quả bưởi trôi xa. Chọn thuyền và mục đích vớt quả, diễn lại hồi một giữ 2/8. Vào Bếp nhà bè từ giỏ đang đổi, treo đèn rồi về giao hàng, tải lại giữ 3/8 dấu và 1/8 cờ chợ. [LT-032](#lt-032) đạt, Tiếng Việt 4 tập 2 bài 3 và 15. Kiểm thử 388/388. [LT-018](#lt-018) đo riêng.
- [LT-033](#lt-033) bản thử 0.14.0. Sen hồng, bỏ cột thừa một chạm, đổi 1/3 tương đương sang 4/12 theo lưới. Sen đôi tải lại còn gợi ý, suy ra ba hàng cho sáu ô. Đổi vị trí cột vẫn 2/8 cờ dệt. Lửa bếp mở đúng sân. Khung 2D, hoa ở giao điểm và cờ trên mái giúp kiểm tra kết quả. Vẫn phải đi qua Chợ nổi và Rối nước. Chưa có cờ ở sân 3D. Lời kể ngắn, vẫn có thể đếm ô thay vì tính nhẩm. Chưa thể kết luận AAA hay mức hiểu của trẻ. Chưa thử iOS thật và trình đọc màn hình. LT-016 còn chờ máy thật.

<a id="audit-69"></a>
### 16/12/2026 · 21:07 giờ Việt Nam · Từ sân rối ra sông

- Main 0.14.0 `43eca15` sau #121, 390/390 kiểm thử. [LT-033](#lt-033) · Chromium 131, hồ sơ riêng, cảm ứng mô phỏng, Esc, ngoại tuyến. 390 × 844 sửa cột thừa, sai tử 5, sai mẫu 9, treo 6/20, tìm hàng cho 9/20 sau tải lại. 768 × 1024 chọn cột 1, 3, 5 rồi hàng 4, 2, 1, gỡ riêng hàng 2, treo Sóng biếc, đưa bạn sang lớp. Tải lại còn mẫu 1/8. Toán 4 tập 2 bài 63 theo bảng học liệu. [LT-018](#lt-018) đo riêng.
- [LT-034](#lt-034) · Bản thử 0.15.0. Rạch Dừa mang cờ lên thuyền, mốc 5 giờ chọn C sai, tải lại còn ê ke và lý do đúng, đổi A một chạm. Mốc 8 giờ giữ phao, sửa lý do thành hai góc vuông. Đưa sách về, đổi luồng sang tù và nhọn vẫn 2/8 đèn. Thử thêm tám chuyến mỗi khổ 390 × 844, 768 × 1024, 844 × 390, 1280 × 720. Toán 4 tập 1 bài 8 trang 26, so sánh góc, chưa đo. Đọc trực tiếp sách. Phần suy ngược là vận dụng tự soạn.
- Cung và ê ke phản hồi trực tiếp, đèn đếm riêng ở chợ. Sân 3D giữ nguyên, thuyền đi trong hình 2D, lời kể ngắn, cờ ở tầm chơi nhỏ. Vẫn có thể thử lần lượt. Chưa thể suy ra trẻ hiểu góc hay đạt AAA. Chưa thử trẻ thật, trình đọc màn hình hoặc iOS thật cho LT-016.

### 21:55–22:06 · Bổ sung lượt 16/12 chưa đồng bộ

Main 0.15.0 a4d7554, Chromium 131 Linux ngoại tuyến, cảm ứng 768 × 1024. Bến Trăng, mốc 3 giờ chọn A sai, tải lại giữ lý do, đổi C góc bẹt. Mốc 6 giữ A, sửa hai góc vuông thành một. Đổi luồng, mốc 10 chọn C nhọn, mốc 1 chọn C tù, vẫn 1/8 đèn. Mở LT-035. Bản thử 390 × 844 sửa thuyền giữ 7 đôi, chuyển thiếu rồi tải lại, sửa thành 4 đèn được một sao. Phát hiện gợi ý về hiệu dễ gây hiểu sai khi đổi bên dẫn.

## Nhật ký ngày 17/12/2026

### 02:07 · Hoa tiêu và Đoàn rước

- Main a4d7554, 0.15.0. Hồ sơ mới 390 × 844 chạm ngoại tuyến. Mây chở rau, mốc 10 giờ chọn A thay vì C. Ê ke và lời nhắc còn sau thoát và tải lại. Đổi C giữ lý do góc tù, mốc 1 chọn A nhọn. Thấy nồi canh đã sẵn sàng, tải lại vẫn 1/8. Xác minh LT-034 và đo LT-018 như trên. 392 kiểm thử qua.
- Thử 0.16.0 bafb02b cùng môi trường. Bến Trăng tổng 19, sửa một chạm từ Sen sang Sao giữ 7 đôi. Chuyển 1 rồi thoát, vào lại, thử 2 và 3 thấy 9–10 thành 10–9. Gợi ý đã sửa thành bên bớt và bên thêm. Chuyển 4 mới khởi hành. Đổi đề tổng 14 vẫn một sao. Đêm hai cũng tổng 19, sửa ngược hướng giữ 1 đèn, tải lại 2/8. Toán 4 Kết nối tập một bài 25 trang 86–87, tách phần hơn rồi chia đôi. Chuyển đèn là vận dụng tự soạn, có thể thử dần nên chưa chứng minh trẻ biết giải thích.
- 395 kiểm thử qua. Hồi quy ngoại tuyến 8 chuyến × 4 khổ, nút từ 44 px, đã sửa thuyền biến mất khi nằm ngang. Tranh sông còn thuyền phụ trông như ở trên mái nhà. Chưa đạt bằng chứng hoàn thiện AAA. Chưa thử máy thật, iOS LT-016, trẻ, trình đọc màn hình hay tốc độ GPU. Chỉ tiếp tục 70.

### 03:03 · 17/12/2026 · Rạch Dừa · 0.16.0 · 50c4c51

Chromium 131 Linux, hồ sơ riêng ngoại tuyến, chạm mô phỏng 768 × 1024. Đêm một thiếu hai đèn, sửa 6 thành 7 đôi. Chuyển ngược 3, thoát và tải lại, đổi riêng nơi nhận thành Sen. Mầm đưa bạn về xóm. Đổi đề tổng 16 giữ một sao. Đêm hai tổng 17 như lần đầu nhưng Sao cần hơn 5, chuyển 1 sang Sao để soi bến sách. Mở lại Hội thuyền 2/8, Hoa tiêu 0/8. Xác minh LT-035 và đo lại LT-018. Không có phần ghi dở sau #124.

Thuyền phụ đã ở trong vùng nước, dấu cộng giúp đếm phần hơn. Lời nhờ còn ngắn, trẻ vẫn có thể dò bằng thử dần. Chọn LT-036 để trẻ phải tính lại với nhóm mới. Đã đối chiếu Toán 4 tập một bài 25 tr.86–87 và tập hai bài 46 tr.29. 395 kiểm thử và chỉ mục qua. Hai bản làng giữ nguyên sau vào chợ và Hoa tiêu. Chưa đo máy thật, iOS LT-016, trình đọc màn hình và khả năng giải thích của trẻ. Chưa kết luận đạt AAA.

<a id="dam-017"></a>
## 17/12/2026 · 04 giờ 03 · Vạt lúa và Đầm sen · 0.17.0 · 1bd6888

Chromium 131 Linux, hồ sơ riêng 768 × 1024 chạm mô phỏng ngoại tuyến. Vạt lúa 6, 7, 2. Chuyển A sang C rồi chuyển nhầm ngược. Thoát, tải lại, lùi một lần giữ A đủ 5. Chia đều rồi đón 1 để có 4 mỗi lá. Đổi đàn thành 5, 4, 9. Đầm sen 3, 2, 7 đón 8 để có 5 mỗi lá. Đổi đàn, tải lại giữ 2/4 hoa. Đối chiếu Toán 4 tập hai bài 46 tr.29. LT-036 đã xác minh, kiểm lại LT-018, chọn LT-037. Không còn phần ghi dở sau #126.

Lá báo rõ thừa thiếu và hoa ghi kết quả. Cò gặp mẹ qua lời kể, chưa thấy ruộng đổi theo việc trẻ làm. 398 kiểm thử và chỉ mục qua. Hai làng 106% và 165% giữ nguyên khi ghé chợ, Hoa tiêu và Đầm. Chưa thử iOS LT-016, máy thật, trình đọc màn hình hoặc quan sát trẻ. Chưa kết luận đạt AAA.

<a id="ruong-018"></a>
## 17/12/2026 · 05 giờ 04 · Xóm Cau và Vườn Tre · 0.18.0 · da5bc93

Chromium 131 Linux, chạm mô phỏng ngoại tuyến 768 × 1024. Xóm Cau 8 × 2, thử 6 × 4 thiếu một ô, sửa 5 × 5. Giảm dọc quá tay, thoát, tải lại, lùi một lần về 5 × 4. Giữ 16 ô bằng 4 × 4. Đáp 2 m rồi sửa 4 m, bè chở mạ. Đổi mùa thành 8 × 3. Vườn Tre 9 × 2 sang 6 × 5 rồi 6 × 3, dư 4 m làm diều. Tải lại 2/4 dấu. Đường đứt giúp so bờ, chưa biết trẻ có giải thích được hai hình. LT-037 đã xác minh. Không còn ghi dở sau #128.

400 kiểm thử và chỉ mục qua. Làng 106% và 165% giữ tệp khi ghé chợ. Kiểm lại LT-018. Bài ngoại tuyến gặp LT-038. Qua giao diện treo 146 rồi sửa 156 nhận 12 vàng, chọn LT-039. Chưa thử iOS, nhiệt, trình đọc màn hình hay học sinh. Chưa đạt căn cứ kết luận AAA.

<a id="gom-73"></a>
## 17/12/2026 · 08 giờ 06 · Toán và Phố Gốm · 0.18.0 → 0.19.0 trên [#131](https://github.com/linhhuynh3112-cyber/lang-trang/pull/131)

- Sau #130, main dde9686. Chromium 131 Linux ngoại tuyến, chạm mô phỏng 390 × 844. Luyện tập → Toán, 26 + 81, treo 117. Lời nhắc đọc lại chưa chỉ ra hàng sai. Gỡ hai và treo hai thành 107, nhận 12 vàng. Trên nhánh, ghé xưởng rồi về vẫn 117, chạm số 1 thứ hai rồi 0, nhận đúng 12 vàng. Kiểm thêm 768 × 1024. LT-018 có mẫu mới ở cả hai làng.
- [Phiếu và ảnh](https://github.com/linhhuynh3112-cyber/lang-trang/blob/bcebccf2d4a7e89ce337579b018a5219eafd8e04/docs/73/README.md). Phố Gốm 57 + 46, đóng hòm quá sớm, bó dây, chọn 83 thấy thiếu hai chục. Xếp lẻ trước, giao 34 thay vì 24. Thoát rồi lấy lại một dây, giữ bốn đèn lẻ. Sửa 99 thành 79, xe chạy, phố sáng và hiện bình gốm. Tải lại, đổi thứ tự, 79 + 46 giao 47 còn 78, giữ một dấu. Bến Hội giao 68, trả một chiếc lấy dấu thứ hai. Dấu lưu theo trình duyệt, không theo tệp xuất.
- Toán 4 Kết nối tập một bài 2 tr.9 và bài 11 tr.37, ôn cộng trừ số nhỏ và đổi hàng. Chọn giá trị giữa còn đúng 24/64. Vẫn có thể thử lần lượt. Cảnh phố 2D có phản hồi rõ khi đổi kho, chưa thay đổi chuyển động sân 3D. Chưa thử học sinh, máy thật, trình đọc màn hình hay đo lại tốc độ vẽ sân sau chỉnh phương án. Chưa kết luận AAA.
- bcebccf qua 404/404, chỉ mục, offline-smoke mặc định hai khổ dọc, cả bốn phố ở bốn khổ bằng chuột, phím và chạm mô phỏng, cỡ nút tối thiểu 44 px. [CI PR](https://github.com/linhhuynh3112-cyber/lang-trang/actions/runs/49947313814) và [CI nhánh](https://github.com/linhhuynh3112-cyber/lang-trang/actions/runs/49947306064) ban đầu đang chạy, sau đó thành công. Xét duyệt tự động từ chối hợp nhất vì kết quả đang chạy trước đó. Đã xác nhận #131 vẫn mở, giữ cho chủ dự án. Không chuyển mục, chưa đóng hai mã.

<a id="ngo-hoc-73"></a>
## 17/12/2026 · 09 giờ 05 · Ngõ Học · 0.18.0 và [0.19.0 trên #131](https://github.com/linhhuynh3112-cyber/lang-trang/pull/131)

- Chromium 131 Linux, hai hồ sơ thử riêng, ngoại tuyến 768 × 1024, 2D, chuột, phím và chạm mô phỏng. Hạt 71 cho cùng phép tính 39 + 24. Nhập 53, lời nhắc đọc lại chưa chỉ ra hàng sai. Trên main 4fa75f3 gỡ hai số rồi treo 6 và 3. Trên bcebccf sau khi ghé phố, chọn 5 rồi treo 6, giữ số 3. Cả hai nhận đúng 12 vàng, từ 28 lên 40.
- Ngõ Học cần đèn để Vy đọc sách. Bó 13 chiếc lẻ thành một dây và 3 chiếc. Chọn 83 thấy thừa hai chục, sửa thành 63. Hết lẻ phải tháo dây. Xếp 16, thoát rồi trở lại, lùi còn 15. Sửa 28 thành 48, thấy xe chạy, cửa sáng, Vy đọc sách. Đổi chuyến 67 + 25, xếp lẻ trước, xếp dư 11. Lấy lại một dây từ 45, tải lại còn 35, lấy lại một chiếc rồi giao 34, kho còn 58. Vẫn một dấu và ví 40/20/8.
- Toán 4 Kết nối tập một, bài 2 trang 9 và bài 11 trang 37. Số tự tạo mức ôn cơ bản, luyện cộng trừ, đổi chục và giữ hàng đúng. Vẫn có thể dò đáp án. Cảnh 2D cho thấy hệ quả khi giao, chưa chứng minh trẻ tự vận dụng. LT-018 đo riêng ở sân 3D. Chưa thử máy thật, trình đọc màn hình, học sinh hay hiệu năng dài hạn.
- Main 400/400, nhánh 404/404, chỉ mục ngoại tuyến đều đạt. offline-smoke qua cả hai khổ dọc trên hai bản. Kiểm tra thêm bốn khổ trên nhánh, nút từ 44 px, không ghi nhận tràn ngang hay lỗi trang. Chưa có mã mới. LT-038 và LT-039 chờ xác minh sau khi chủ dự án hợp nhất #131.

<a id="dinh-73"></a>
## 17/12/2026 · 10 giờ 00 · Sân Đình · 0.18.0 và [0.19.0 trên #131](https://github.com/linhhuynh3112-cyber/lang-trang/pull/131)

- LT-038 · Chromium 131 Linux ngoại tuyến, hai hồ sơ riêng, 390 × 844, 2D, hạt 92. Luyện tập → Toán, câu thứ hai 91 − 45. Bấm vào ô, gõ 107. [Main 6e2ef3a](docs/audit/2026-12-17/lt038-main.jpg) vẫn trống, Enter không chấm. [Nhánh bcebccf](docs/audit/2026-12-17/lt038-pr131.jpg) hiện 107 và báo sai khi nhấn Enter. Chạm 4 và 6 trên main, gõ lại 46 trên nhánh, cả hai từ 40 lên 52 vàng.
- Kiểm riêng 107 ở 390 × 844 bằng Playwright, mỗi cách 5 lần trên cùng ô, cả điền trực tiếp và gõ tuần tự. Phông gốc trên main đạt 0/5 mỗi cách, đổi riêng ô sang Arial, sans-serif đạt 5/5. Nhánh đạt 5/5, ép system-ui còn 0/5, trả phông gốc lại đạt 5/5. Có liên hệ với cấu hình phông trong môi trường này, chưa xác định nguyên nhân sâu hơn.
- LT-039 · Câu đầu 29 + 49. Treo 68, lời nhắc chung chưa chỉ ra chục nhớ. Main gỡ hai treo hai. Trên nhánh ghé Sân Đình, 48 + 37, xe thiếu một chiếc, tháo dây rồi sang Bến Hội đóng hòm. Quay lại còn 35 trên xe, thêm một chiếc. Chọn 59 thấy thừa một chục, sửa 49, cửa sáng và xe lân chạy. Về bài vẫn 68, chạm 6 rồi 7, giữ 8. Cả hai nhận 12 vàng. Tải lại, đổi chuyến 46 + 28, xếp lẻ trước, trả một dây từ 36 còn 26, kho 48. Vẫn một dấu, ví 40/20/8.
- Toán 4 Kết nối tập một, bài 2 trang 9 và bài 11 trang 37. Ôn cộng trừ có nhớ, đổi chục với số nhỏ tự soạn. Trẻ còn có thể dò số. Cảnh 2D cho thấy đèn sáng khi giao đúng, chưa đo được khả năng tự giải thích. LT-018 đo riêng trên sân 3D. Chưa thử học sinh, máy thật, trình đọc màn hình hay hiệu năng dài hạn.
- Node 22 đạt 400/400 trên main và 404/404 trên nhánh. Hai chỉ mục đạt. offline-smoke trên main dừng ở dòng 116 sau 15 giây tại 390 × 844, chưa chạy đến 768 × 1024. Nhánh qua cả hai khổ. Giữ #131 cho chủ dự án.

<a id="cap-nhat-73"></a>
## 17/12/2026 · 11 giờ 07 · Hai thẻ và Bến Hội · 0.18.0 → 0.19.0 thử cục bộ

- Chromium 131 Linux, hạt 103, 2D ngoại tuyến, phím, chuột và chạm mô phỏng. Luyện tập Toán 79 + 50, sửa 109 thành 129 trên dây mất bốn chạm ở dd59626 và hai trên #131. Cùng nhận 12 vàng. Để dở 92 − 51 ở thẻ thứ hai. Bản mới tải xong vẫn đợi đóng thẻ phụ. Ngắt mạng, thử lại, chỉ còn một bộ đệm, dữ liệu làng nguyên vẹn, ví 40/20/8. Gõ 41 lên 52 vàng. Thử ở 768 × 1024 với bcebccf và 390 × 844 với 4e48385.
- [LT-040](#lt-040) · Làm theo lời nhắc cũ tại 69 mất ba lần trả thay vì hai. Trên nhánh sửa, trả một lẻ, tải lại còn 68, trả thêm một rồi giao 67, còn 89. Bến sáng, thuyền về. Đổi chuyến 85, xếp lẻ trước, giao 36 còn 49, vẫn một dấu và ví 40/20/8 trên hồ sơ chơi phố. Toán 4 Kết nối tập một bài 2 trang 9 và bài 11 trang 37, ôn cộng trừ và đổi hàng. Câu chọn số vẫn có thể dò. Chưa thử học sinh, thiết bị thật, trình đọc màn hình hoặc hiệu năng dài hạn.
- Node 22 trên main 400/400, chỉ mục đạt, offline-smoke dừng ở dòng 116 tại 390 × 844 do LT-038. [#131](https://github.com/linhhuynh3112-cyber/lang-trang/pull/131) 4e48385 đạt 405/405, chỉ mục, ngoại tuyến hai khổ, bốn khổ giao diện và [CI](https://github.com/linhhuynh3112-cyber/lang-trang/actions/runs/49972900979). Giữ quyền hợp nhất cho chủ dự án.

<a id="khay-73"></a>
## 17/12/2026 · 12 giờ 08 · Khay đèn Phố Gốm · 0.18.0 và 0.19.0 thử cục bộ

- Chromium 131 Linux, hạt 115, hồ sơ riêng, 2D ngoại tuyến 390 × 844, chuột, phím và chạm mô phỏng. 70 + 77, sửa 107 thành 147 trên dây mất bốn chạm ở f6324a2 và hai ở [#131](https://github.com/linhhuynh3112-cyber/lang-trang/pull/131) 4e48385. Cả hai giữ 40/20/8 sau khi nhận 12 vàng và tải lại. [LT-038](#lt-038) còn trên main.
- [LT-039](#lt-039) và [LT-040](#lt-040) trên nhánh. Ông cần đèn bày gốm. Từ 57 + 46, xếp lẻ trước, thử trả vào khay đầy, sửa xe 19 → 29 → 27, tải lại còn 76 trong kho. Giao 24, chọn nhầm 89 được nhắc thừa một chục, sửa 79 thì phố sáng. Đổi chuyến 79 + 46, đóng hòm trước khi bó dây, xe 45 hết lẻ, tháo dây để giao 47, còn 78. Tải lại vẫn 1/4 phố, ví không đổi.
- Toán 4 Kết nối tập một bài 2 tr.9 và bài 11 tr.37. Số nhỏ tự soạn, ôn cộng trừ và đổi hàng. Phải tự chia dây để giao hàng. Khay cho đếm từng chiếc, còn số trên xe phải đọc dòng chữ nhỏ. Câu kiểm kho vẫn có thể dò. Chưa đo mức hiểu của trẻ, trình đọc màn hình, thiết bị thật hay hiệu năng dài hạn. Xem thêm [mẫu 3D LT-018](#lt-018).
- Node 22 đạt 400/400 và 405/405, hai chỉ mục ngoại tuyến đạt. offline-smoke trên main dừng tại dòng 116 sau 15 giây ở 390 × 844, chưa tới 768 × 1024. Nhánh qua cả hai khổ. Chưa thấy lỗi mới trong tuyến này. Chờ chủ dự án hợp nhất #131.

<a id="cho-may-74"></a>
## 17/12/2026 · 13 giờ 13 · Sau #131 và Chợ Mây · 0.19.0 → 0.20.0 thử trên nhánh

- 96ccec2 sau [#131](https://github.com/linhhuynh3112-cyber/lang-trang/pull/131) · Chromium 131 Linux, ngoại tuyến, hồ sơ riêng hạt 137, chuột, phím và chạm mô phỏng. LT-038, LT-039 và LT-040 đạt hai khổ dọc. Bến Hội 156 − 67 = 89, đảo thứ tự xếp, sau đó 85 − 36 = 49 ở 768. Ví sau bài Toán 40/20/8, không thưởng lại. Xem thêm [LT-018](#lt-018).
- [LT-041](#lt-041) · Ở 390, sửa quả cân 26 → 25 bằng một chạm. Thử tính cả sọt bị nhắc trừ bì. Giao thiếu 2 kg, thoát và tải lại vẫn có A và F. Giữ A, đổi F lấy C bằng hai chạm. Bản Đào nhận 23 + 20 + 17 kg. Ở 768, giao 23 + 7 + 30 rồi đổi sang 34 + 20 + 16 kg. Một cờ, ví 28/20/8. Cân nghiêng và cáp chạy cho thấy hệ quả. Các bản còn dùng chung cảnh núi, câu chuyện dừng ở lời cảm ơn và cờ.
- Đối chiếu Toán 4 Kết nối tập một B17 tr.56 và B2 tr.9. Đổi yến, tạ ra kg và trừ sọt. Câu tự soạn không có đáp án gợi sẵn, vẫn có thể thử dần. Node 22 đạt 405/405 trên main và 414/414 trên nhánh. Hai chỉ mục, thử ngoại tuyến hai khổ đạt. Kịch bản bổ sung qua tám chuyến ở bốn khổ. Chưa thử máy thật, trình đọc màn hình hay quan sát học sinh.

<a id="cho-may-main"></a>
### 17/12/2026 · 14:08 giờ Việt Nam · 0.20.0 · 7cffdc4

- LT-041 · Chơi trực tiếp qua Chromium ngoại tuyến mô phỏng 768 × 1024. Bản Đào, bớt 1 kg khi cân 26, nhập nhầm 25 được nhắc trừ sọt, gỡ 5 nhập 3 thành 23. Thiếu 2 kg, thoát và tải lại vẫn có A và F. Gỡ F, thêm C, giữ A, kéo cáp đủ 60. Đỉnh Gió thiếu 20 kg, đổi B và D lấy C và F thành 41 + 12 + 25 + 22 = 100. Hai cờ, ví 28/20/8 không đổi. Cân nghiêng rõ, nút dễ chạm, Enter hoạt động. Đổi yến và tạ, trừ bì theo Toán 4 Kết nối tập một B17 tr.56 và B2 tr.9. Phối hợp ba kiện khó hơn, vẫn có thể thử dần. Chưa quan sát học sinh.
- Bổ sung tự động tám chuyến ở bốn khổ, cờ sau tải lại, thẻ cũ, giảm chuyển động và dữ liệu làng. Node 22 đạt 414/414, thử ngoại tuyến hai khổ. Đo cảnh 3D SwiftShader 390 và 768 ở tốc độ thường khoảng 98–172 ms, mẫu tiết kiệm chậm hơn chi tiết, chưa đo máy thật. Xem LT-018. LT-016 còn chờ iOS. Tiếp theo LT-042, chỉ làm Mục 75.

<a id="tranh-main"></a>
### 17/12/2026 · 15:06 giờ Việt Nam · 0.21.0 · c2c8b48

- LT-042 · Chơi trực tiếp Chromium ngoại tuyến mô phỏng 390 × 844, hạt 147. Bản Đào tin 2, chọn Mây đi một mình bị nhắc đó là Ai, chọn ánh nến để giải thích rước đèn. Thoát và tải lại còn tin mới. Chạm Ai rồi đổi sang hai bạn, ba phần đúng giữ nguyên. Suối Vàng chuyển từ bờ suối tới gốc đào. Đồi Chè đổi thả diều thành đánh trống. Ba dấu còn sau tải lại, ví 28/20/8. Nút và phản hồi rõ, đèn hiện thành đôi. Tiếng Việt 4 Kết nối tập hai B5 tr.26, B7 tr.32, B13 tr.57. Trẻ có thể thử lần lượt, chưa đo được khả năng giải thích độc lập.
- Node 22 đạt 418/418, kiểm tra ngoại tuyến hai khổ, thử bổ sung tám tin và in lặp. Xem LT-018, LT-016 chờ iOS thật. Khoảng cách với Hội đèn là câu chuyện dừng ở sổ. Tiếp theo chỉ làm LT-043 với Toán 4 tập một B2 tr.11.

<a id="tau-main"></a>
### 20/12/2026 · 05:59 giờ Việt Nam · 0.22.0 · a8ed7ed

- LT-043 · Chromium 768 × 1024 mô phỏng ngoại tuyến, hạt 147. Bản Đào, cộng trước được nhắc về thư lẻ. Đi 2 + 4 × 3, thoát rồi tải lại vẫn khóa đường cũ. Đổi số túi, đi 2 + 3 × 4. Với 24 thư, nhân trước bị nhắc gộp hai màu. Đi (3 + 5) × 3 rồi (2 + 4) × 4. Còn 2 vé và ví 28/20/8 sau tải lại. Tàu đi theo lựa chọn nhưng báo giao trước khi tới. Toán 4 Kết nối tập một bài 2 tr.11, ôn và vận dụng. Chưa đo khả năng giải thích độc lập.
- Bến Sen, đặt ê ke, chọn A ở cửa đầu. Cửa sau chọn A sai, giữ lý do đúng và đổi sang B để đưa đàn vịt về, nhận một đèn. Từ bài 8 tr.26 chuyển sang thực hành bài 7 tr.23–24 trong LT-044. Node 22 đạt 421/421. Xem LT-016 và LT-018. Không phát hiện lỗi nghiêm trọng mới trong các tình huống này.

<a id="den-main"></a>
### 20/12/2026 · 07:05 giờ Việt Nam · 0.23.0 · 81ade8a

- LT-044 · Chromium 131 mô phỏng 768 × 1024, ngoại tuyến hạt 147. Chạm đổi gốc trái sang phải ở Bến Sen, giữ tâm đúng. Gõ 110° được báo đọc ngược, sửa 70°. Thoát ở 100°, tải lại, xoay hai nấc tới 120°, đón vịt. Rạch Dừa 130° rồi 80° bằng chuột. Đổi góc 110° rồi 60° bằng phím. Còn hai sao, ví 28/20/8. Có đèn lồng và sách nhưng câu chuyện khép lại ở bảng kết quả. Vẫn có thể dò tia.
- Toán 4 Kết nối tập một bài 7 tr.23–25 và bài 8 tr.26, từ đọc góc đến áp dụng đổi phía. Chưa quan sát trẻ. So sân 3D và LT-018 ở trên. 423/423 đạt, chưa thử iOS thật cho LT-016. Tiếp theo LT-045. Không thấy lỗi nghiêm trọng mới trong tuyến đã chơi.

<a id="cuu-ho-main"></a>
### 20/12/2026 · 08:07 giờ Việt Nam · 0.24.0 · 1d49502

- Sau #146, Chromium 131, hồ sơ riêng 768 × 1024, ngoại tuyến 2D. Cồn Cát nâng B trước rồi hạ A. Phao trôi, báo 60° cả hai tháp, được nhắc đọc ngược B. Thoát và tải lại giữ A, chỉ sửa B thành 120°, rùa về đàn. Đổi dòng báo 120° và 60° vẫn 1/8. Đá Bạc 2 giữ A sửa B bằng chuột, nhập 30° và 60° bằng phím, chim về tổ. Tải lại 2/8, ví 28/20/8.
- LT-045 đạt mô phỏng. Toán 4 Kết nối tập một B7 tr.23–25, B8 tr.26. Đọc góc theo mốc đổi bên khó hơn nhận dạng, dò tia vẫn có thể, cần quan sát trẻ giải thích vì sao đổi số. Hoạt cảnh đoàn tụ rõ, dấu tiến bộ khó tìm khi rời biển (LT-046). Sân 3D riêng ở LT-018, còn che hình trong đám đông. 426/426, thử ngoại tuyến hai khổ đạt. Chưa đo máy thật, iOS (LT-016), trình đọc màn hình hay học sinh.

<a id="hai-do-main"></a>
### 20/12/2026 · 08:57 giờ Việt Nam · 0.25.0 · bed198e

- Chromium 131 ngoại tuyến, hồ sơ thử riêng 768 × 1024, dự phòng 2D. Cồn Cát báo sai B, tải lại, Chợ nổi → Hải đồ → Cứu hộ còn hai số 60°, đổi B thành 120°, sổ 1/8. Thóc giống chọn A trước B, nước lên 2 dm vướng cầu, đổi B. Tải lại giữ 7 và 14, sửa 14 thành 10. Nước rút 3 dm chọn B trước A, gửi 7 và 16 vẫn một cờ. Trống hội sửa riêng A giữ 11 và 16. Tải lại 2/4, ví 28/20/8. LT-046 đạt mô phỏng.
- Toán 4 Kết nối tập một B2 tr.9, cộng trừ số nhỏ dễ hơn sách, phối hợp hai giới hạn là vận dụng riêng. Có thể dò cửa, cần tính hai số khi về. Màu đỏ kèm tên cửa, thuyền đi đúng nhánh, khó thấy tác động ngoài bến (LT-047). Chạm, chuột và phím dùng được. 428/428, cập nhật ngoại tuyến hai khổ qua. Sân 3D thử riêng ở LT-018. Chưa đo nhiệt, thử iOS thật (LT-016), trình đọc màn hình hay quan sát trẻ.

<a id="go-thap"></a>
### 20/12/2026 · 11:59 giờ Việt Nam · 0.25.0 · a777dc6

- Chromium 131 ngoại tuyến 390 × 844, hồ sơ riêng hạt 147, dự phòng 2D. Gỗ sửa tháp, chọn Sen và Tháp, vướng cầu vì 13 < 17. Một chạm đổi B sang Hội. Lúc về nước rút 5 dm, Hội cạn, chuyển lại Tháp. Nhập 13 và 17, thoát và tải lại, giữ 13 rồi sửa 17 thành 18, tháp sáng, được một cờ. Đổi con nước, chọn Hội trước Ruộng. Nước lên 2 dm, sửa riêng A sang Sen, nhập 17 và 18, vẫn 1/4, ví 28/20/8.
- Đọc vạch, tên cửa và cảnh ghe đi được bằng chạm, chuột và phím. Lời nhắc cộng 5 giúp sửa nhưng còn khả năng dò tuyến. Toán 4 Kết nối tập một Bài 2 tr.9, số nhỏ dễ hơn sách, tự vận dụng hai phép ngược chiều. Mục tiêu sửa tháp rõ, hệ quả ở bến chưa cho điều tiết nước (LT-047). Sân 3D xem LT-018. 428/428 và cập nhật ngoại tuyến qua hai khổ dọc. Chưa thử iOS thật (LT-016), nhiệt, trình đọc màn hình hay quan sát trẻ.

<a id="hai-xom"></a>
### 20/12/2026 · 12:58 giờ Việt Nam · 0.26.0 · a1321a4

- Chromium 131, 768 × 1024, 2D ngoại tuyến, hạt 147, chạm, chuột và phím. Cồn Én dùng 5 và 8 khiến ghe thiếu 1 dm. Sửa 6, tải lại còn 6 và 8, sửa riêng 9. Bơm đến 6/6/9 rồi nước rút còn 4/6/7. Xóm Dừa 9/9/3, bơm một lần 1 dm từ hồ sang ruộng, ghe vẫn 9. Mưa đưa 5/8/8 lên 6/8/10. Đổi thứ tự, sang vụ và tải lại vẫn 3/8, kho 28/20/8.
- Toán 4 Kết nối tập một Bài 2 tr.9, phép cộng trừ dễ hơn sách, phối hợp hai phép ngược là vận dụng riêng. Không dùng lại được cặp số cũ. Vạch và tên khoang hỗ trợ tự sửa, có thể dò. Thuyền và mực nước phản hồi rõ nhưng hệ quả ngắn, thiếu cảnh phân biệt từng xóm so với Hội đèn. Chọn LT-048.
- WebGL SwiftShader hạt 153 nắng, 12 giây mỗi cảnh ở 390 × 844 và 768 × 1024. Làng mới 8 người, 111 và 75 mẫu, gần nhất 0,835 và 0,836. Thêm năm nhà, 33 người, 118 và 64 mẫu, gần nhất 0,573 mỗi khổ. Không trùng tọa độ trong mẫu. 430/430, kiểm tra danh sách và chạy thử ngoại tuyến đạt. Chưa đo tốc độ máy thật, thử iOS hoặc quan sát trẻ.

<a id="mua-gat"></a>
### 20/12/2026 · 13:58 giờ Việt Nam · 0.27.0 · 1eb187b

- Hạt 156, Chromium 131 mô phỏng 390 × 844, 2D ngoại tuyến, chạm, chuột và phím. Sen trước dùng 24 m. Thử 20 bị báo vượt tổng 36. Sửa rồi tải lại giữa chừng còn chữ số 1 và sen, nhập tiếp 2. Đảo thứ tự dùng 16 và 20. Dốc Gió chặn nhánh cụt, thử 18 và 12 rồi 27 và 29. Tải lại vẫn 3/8 dấu, ví 28/20/8.
- Toán 4 Kết nối tập một Bài 2 tr.9. Số nhỏ dễ hơn sách, đổi thứ tự buộc tính lại phần dùng chung. Dấu cộng, phép đối chiếu và màu nước giúp tự sửa. Sau thu hoạch cảnh dừng ở hai thửa, thiếu người nhận so với động cơ giúp dân làng. Chọn LT-049, dựa vào Bài 3 tr.12.
- WebGL SwiftShader hạt 153 nắng, 12 giây mỗi cảnh, 390 × 844 rồi 768 × 1024. Làng mới 8 người, 134 và 71 mẫu, gần nhất 0,829 và 0,838. Thêm 5 nhà, 33 người, 122 và 61 mẫu, gần nhất 0,573 cả hai. Không trùng trong 388 mẫu. 432/432 và kiểm tra danh sách ngoại tuyến đạt. Chưa đo máy thật, iOS, trình đọc màn hình hoặc quan sát trẻ.

<a id="pho-028"></a>
### 20/12/2026 · 15:04 giờ Việt Nam · 0.28.0 · 464e87f

- Chromium 131 mô phỏng 768 × 1024, hạt 156, ngoại tuyến 2D, chạm, chuột và phím. Vào Phố Hội sau năm lần chọn từ sân. Giao 92 nhầm dãy, rồi nhầm cửa 90, thấy chỉ dẫn khác nhau. Giao 92, 90, 91. Treo 101 và 96. Gỡ 6, tải lại, còn 101 và 9, nhập 8 rồi Enter. Chuyến mới đổi dãy, cửa cũ không nhận 22, biển mới 32 và 31. Giữ 1/8 và ví 28/20/8. Toán 4 Kết nối tập một Bài 3 tr.12–13. Có thể thử mò cửa nhưng phải tính biển khi về. Cảnh lên đèn rõ, người nhận còn ít động tác. LT-049 đạt, đề xuất LT-050.
- LT-018, WebGL SwiftShader hạt 153 nắng, 12 giây mỗi cảnh, 390 × 844 và 768 × 1024. Làng mới 8 người, gần nhất 0,832 và 0,833 trong 110 và 75 mẫu. Làng thêm năm nhà, 33 người, gần nhất 0,573 ở cả hai trong 114 và 74 mẫu. Có chen hình, không trùng trong 373 mẫu, không suy cùng nguyên nhân. Kiểm tra ngoại tuyến và 435/435 đạt. Chưa có iOS, Android thật, trình đọc màn hình hay quan sát học sinh.

<a id="tra-028"></a>
### 20/12/2026 · 17:01 giờ Việt Nam · 0.28.0 · 2303d22

- LT-050, Chromium 131 ngoại tuyến 390 × 844, 2D, hạt 158, chạm, chuột và phím. Ngõ Trà hai gạo. Giao 48 nhầm dãy lẻ rồi cửa 50, gợi ý phân biệt chẵn lẻ và bước giảm 2. Giao 48, 49, 50. Treo 56 và 58, gỡ 8, tải lại còn 56 và 5, sửa thành 59. Đổi chiều ở chuyến sau, giao 38, 41, 40 rồi điền 47, 48. Vẫn 1/8 dấu và ví 28/20/8. Toán 4 Kết nối tập một Bài 3 tr.12–13. Cửa sáng và xe chuyển chỗ rõ, có thể dò cửa nhưng phải suy dãy mới khi quay về. Sau khi có trà, chưa thể góp điệu lân.
- LT-018, WebGL SwiftShader nắng, cùng hạt, mỗi cảnh 12 giây. 390 × 844 và 768 × 1024, làng mới 8 người gần nhất 1 trong 134 và 65 mẫu, thêm năm nhà 33 người còn 0,573 trong 130 và 70 mẫu. Nón che nhau ở làng đông, không trùng tọa độ trong 399 mẫu. Chưa kết luận cùng nguyên nhân. 435/435 và danh sách ngoại tuyến đạt. Chưa thử LT-016 trên iOS thật, Android thật, trình đọc màn hình hay quan sát trẻ. Không thêm mã.

<a id="lan-029"></a>
### 20/12/2026 · 17:56 giờ Việt Nam · 0.29.0 · 71a0106

- Chromium 131, hạt 160, ngoại tuyến 2D 768 × 1024, chạm, chuột và phím. Phố Hội 4 + 2 + 4 đủ 10 nhưng sai ô giữa. Sửa thành ba Lắc, thừa 2. Đổi đầu thành Gật, nhập 33, được nhắc chỉ kết một lần. Gỡ 3 cuối, tải lại còn hàng chục, thêm 1, diễn 31. Xem lại và đổi bài 9 × 2 + 4 = 22 vẫn một đèn. Phố Cốm 19, 29, 33, thử lại 19 bị từ chối, đổi 28. Tổng hai đèn, ví 28/20/8. Toán 4 Kết nối tập một Bài 4 tr.14–16. Có thể dò điệu, cần thay số lượt khi tính. Lân và ô sáng cùng nhịp, lời mời ngắn, chưa tạo được đèn cá nhân. LT-050 đạt, đề xuất LT-051.
- LT-018, SwiftShader nắng, 12 giây mỗi cảnh ở 390 × 844 và 768 × 1024. Làng mới 8 người cách gần nhất 0,647 và 0,635 trong 129 và 70 mẫu. Làng thêm năm nhà 33 người còn 0,360 trong 109 và 60 mẫu. Có chen hình, không trùng tọa độ trong 368 mẫu, chưa kết luận cùng nguyên nhân. 437/437 và danh sách ngoại tuyến đạt. LT-016 vẫn chờ iOS thật. Chưa thử máy thật, trình đọc màn hình hoặc quan sát trẻ.

<a id="den-030"></a>
### 20/12/2026 · 19:04 giờ Việt Nam · 0.30.0 · f291077

- LT-051, Chromium 131 Linux, hồ sơ thử 160 ngoại tuyến 2D 390 × 844, chạm mô phỏng, chuột và phím. Phố Hội dư 8, thiếu 2, giảm cao một lần còn 12 × 8. Thanh dự phòng cao 10. Nhập 12 quá dài, gỡ 2, tải lại còn 1, thêm 0 được 10 × 10. So khung rồi đổi đơn 34 cm, 9 × 8 thành 10 × 7, vẫn một bóng. Ngõ Trà 9 × 9 thành 12 × 6. Tải lại còn hai bóng, ví 28/20/8. Toán 4 tập một Bài 4 tr.16, vận dụng ngược. Viền rõ, có thể dò số. Câu chuyện dừng ở quà từng phố, xem LT-052.
- LT-018, SwiftShader nắng 12 giây mỗi cảnh, 390 × 844 và 768 × 1024. Làng mới 8 người, gần nhất 0,634 và 0,638 (119 và 76 mẫu). Thêm năm nhà 33 người, 0,360 ở cả hai (117 và 64 mẫu). Có che hình, không thấy trùng tọa độ trong 376 mẫu, chưa quy cùng nguyên nhân. 439/439, ngoại tuyến đạt. Chưa kiểm chứng LT-016 trên iOS, trình đọc màn hình hay học sinh thật.

<a id="tranh-031"></a>
### 20/12/2026 · 20:00 giờ Việt Nam · 0.31.0 · a14699d

- LT-052, Chromium 131 Linux ngoại tuyến 2D, 768 × 1024, hạt 160, chạm mô phỏng, chuột và Enter. Bạn áo xanh múa quạt, ngắt sau “áo” thiếu, sau “múa” thừa. Đổi cả việc bị nhắc giữ vị ngữ. Sửa riêng quạt, đổi sang rước đèn rồi Bé Na, đổi kết thả diều. Tải lại giữ tranh. Lượt sau ngắt sau “Na”, đổi việc trước người, vẫn 1/4, ví 28/20/8. Hành động đổi ngay, gợi ý đúng phần, phù hợp Tiếng Việt 4 tập hai Bài 3 tr.18. Còn có thể thử lần lượt, xem LT-053.
- LT-018, SwiftShader 12 giây/cảnh, 390 × 844 và 768 × 1024. Làng mới 8 người, khoảng cách nhỏ nhất 0,632 và 0,642 (136 và 80 mẫu). Thêm năm nhà 33 người, cùng 0,360 (130 và 69 mẫu). Còn che khuất ở tầm chơi, không thấy trùng tọa độ trong 415 mẫu. Chưa kết luận chung nguyên nhân. 441/441, kiểm tra ngoại tuyến đạt. LT-016 cần iOS thật. Chưa đo trên thiết bị thật, nghe trình đọc màn hình hay quan sát trẻ.

<a id="do-032"></a>
### 20/12/2026 · Giờ Việt Nam · 0.32.0 · 3aea28c

- 20:58–21:01, bổ sung lượt chưa đồng bộ. Chromium 131 Linux, ngoại tuyến 2D, hạt 160, 390 × 844. Hội sao, nhầm nơi với giờ, sửa căn cứ, đổi từ gốc đa sang hồ sen nhưng đổi cả giờ. Tải lại giữ lỗi, sửa riêng giờ tối. Kể về Tí, sửa một cụm. Vé khác đảo thứ tự, chọn nhầm rồi sửa, vẫn 1/4. LT-018, SwiftShader 12 giây/cảnh ở 390 và 768, mới 8 người khoảng cách nhỏ nhất 0,634 và 0,641, thêm năm nhà 33 người cùng 0,360. Không trùng tọa độ trong 388 mẫu.
- 23:01, cùng môi trường, 768 × 1024, cảm ứng mô phỏng, chuột và Enter. LT-053, sai căn cứ rồi sửa, tải lại giữa tin đổi bến, giữ hồ sen sửa giờ, ghép lại câu. Đổi vé, 1/4. Hội quạt lùi từ chiều tới tối, sửa riêng bến đã đổi nhầm. Tải lại còn Đèn sao và Quạt hoa 2/4, ví 28/20/8. Đối chiếu Tiếng Việt 4 Kết nối tập hai Bài 13 tr.57–58. Đảo cụm và đổi lịch buộc phân biệt khi nào với ở đâu, có thể thử dần. Thuyền, trời và hành khách cho thấy lựa chọn, còn thiếu cách giúp bạn khi mưa, xem LT-054 và Bài 15 tr.65–66.
- LT-018 cùng phép đo, làng mới 0,638 và 0,643 (93 và 63 mẫu), đông cùng 0,360 (94 và 55). Còn che nhau ở tầm chơi, không thấy trùng tọa độ trong 305 mẫu, chưa quy chung nguyên nhân. 443/443. Chưa đo máy thật, nghe trình đọc màn hình, thử iOS (LT-016) hoặc quan sát trẻ.

<a id="hoi-033"></a>
### 21/12/2026 · 00:01 giờ Việt Nam · 0.33.0 · ad9ffa9

- LT-054 · Chromium 131 Linux, ngoại tuyến 2D, hạt 160, 390 × 844, chạm mô phỏng, chuột và Enter. Hội diều, chọn nhầm nguyên nhân của Tí cho Lan, dùng dây thay đèn, sửa lại đúng một dụng cụ. Đổi bạn khi vừa đặt đèn, giúp Tí xong thì tải lại. Đèn vẫn sáng. Nhầm nguyên nhân với mục đích, ghép nhầm cụm về quạt rồi chỉ sửa ô sau. Tí dẫn đoàn. Hội trống giúp Na trước, 2/4. Chơi lại Hội diều, Lan mở màn, tải lại giữ hai dấu và ví 28/20/8. Tiếng Việt 4 tập hai Bài 15 tr.65–66, hình đổi ngay và câu mới về nối dây diều kiểm tra nghĩa. Chưa biết trẻ có tự đặt được câu. Sân khấu 2D còn tách khỏi làng, xem LT-055.
- LT-018 · SwiftShader, nắng 12 giây/cảnh, 390 × 844 và 768 × 1024. Mới 8 người, gần nhất 0,640 và 0,639 (108 và 76 mẫu). Thêm năm nhà 33 người, cùng 0,360 (116 và 70 mẫu). Có che nhau, không thấy trùng tọa độ trong 370 mẫu. Chưa kết luận chung nguyên nhân. 445/445 và kiểm tra danh sách ngoại tuyến đạt. Chưa thử máy thật, trình đọc màn hình hay học sinh. LT-016 còn chờ iOS thật.


<a id="nhac-034"></a>
### 21/12/2026 · 01:00 giờ Việt Nam · 0.34.0 · c82938d

- LT-055 · Chromium 131 Linux, hạt 160, ngoại tuyến 2D, 768 × 1024, chạm mô phỏng, chuột, phím số và Enter. Hai lần chọn từ làng vào Sân hội. Hội sao, Lan trước, 65 trống sân 15 giây, sửa 50 giữ 115. Thêm hoa đăng, tải lại giữ 70, hạ màn 135, đổi 2 phút 15 giây. Tí trước cần 65 rồi 85, cùng tổng và vẫn một dấu. Hội trống, Na trước, 60 và 90 thành 75 và 105, 1 phút 45 giây. Thoát, tải lại giữ 2/4 và ví 28/20/8. Dải thời gian và lời báo rõ, huy hiệu chỉ ở sân hội. Toán 4 Kết nối tập một Bài 19 tr.66–67, đổi hai chiều và cộng thời lượng. Xem LT-056.
- LT-018 · SwiftShader, sáng nắng 12 giây mỗi cảnh, 390 × 844 và 768 × 1024. Làng mới 8 người gần nhất 0,639 và 0,635 (115 và 62 mẫu). Thêm năm nhà 33 người cùng 0,360 (107 và 67 mẫu). Có che nhau ở tầm chơi, không trùng tọa độ trong 351 mẫu, chưa kết luận cùng nguyên nhân. 447/447 và danh sách ngoại tuyến đạt. LT-016 còn thiếu iOS thật. Chưa thử trình đọc màn hình hoặc học sinh.

<a id="lac-034"></a>
### 21/12/2026 · 02:07 giờ Việt Nam · main 0.34.0 0a7d542 và #170 0.35.0 ea30944 → d16b91c

- Chromium 131 Linux, hồ sơ riêng, hạt 160, 2D ngoại tuyến, chạm mô phỏng, chuột, phím số và Enter. 390 × 844, Hội diều trên cả hai bản. Mầm vào ở 60 giây chồng 15, sửa 75 giữ 120. Thêm hoa đăng, tải lại giữ 95, hạ màn 140, đổi 2 phút 20 giây. Nhận Diều sáo. Trên main dừng ở sân khấu. Trên nhánh, trong phút đầu chọn Gọi chim Lạc, chạm ba nhánh thấy đường vàng trên vịnh.
- LT-056 và LT-057 · Vịnh ngọc đến trống muộn ở 120, đổi 55 thành 45. Có gió đến trăng lúc 200, tải lại rồi chạm một lần đổi 70 thành 50. Lặp lối bị nhắc, 65 + 45 = 40 + 70, nhận Ngọc biển ở 180. Ruộng bậc thang 768 × 1024, 45 + 50 = 60 + 35. Gió mới đổi thành 55 + 50 = 40 + 65. Lúa vàng vẫn 1/4 sau tải lại, ví mỗi hồ sơ 28/20/8. Toán 4 Kết nối tập một Bài 19 tr.66–67, đổi phút ra giây, vận dụng thêm cộng, trừ và tìm số hạng. Đề do game soạn. Trẻ có thể so hai tổng, chưa đo được khả năng giải thích. Hai đàn gặp nhau và đèn sáng cho thấy kết quả, hai đường còn khó tách khi trùng nét. Kỉ vật chưa hiện ở làng 3D.
- LT-018 · main, SwiftShader, nắng sáng, 12 giây mỗi cảnh. Theo thứ tự 390 × 844 và 768 × 1024, làng mới 8 người gần nhất 0,634 và 0,634 (93 và 61 mẫu), thêm năm nhà 33 người cùng 0,360 (99 và 52 mẫu). Có che nhau khi đông, không có tọa độ trùng trong 305 mẫu. Chưa suy ra nguyên nhân chung hay tốc độ trên máy thật.
- Node 22.16, main 447/447, nhánh 449/449, danh sách ngoại tuyến đạt. Trên nhánh, lac-smoke bốn khổ đạt sau khi tách thao tác đổi đề bằng Enter do lần đầu chờ quá hạn ở 768. Chưa rõ nguyên nhân, tự chạm đổi đề được. offline-smoke đạt hai khổ. Chưa thử máy thật, trình đọc màn hình và học sinh. LT-016 chờ iOS thật.

<a id="tua-89"></a>
### 21/12/2026 · 03:01 và 04:06 giờ Việt Nam · main 92562d8 0.34.0 và #170 0.35.0

- Bổ sung lượt chưa đồng bộ lúc 03 giờ. Chromium 131 Linux, hạt 160, 2D ngoại tuyến, chạm mô phỏng, chuột, phím. 768 × 1024, cả hai bản Hội quạt, Na trước. Vào ở 70 trống sân 5 giây, sửa 65 giữ 150. Hoa đăng thêm 30, tải lại giữ 95. Hạ màn 180, đổi 3 phút, nhận Quạt sen. Nhánh cho gọi chim Lạc. Phố đèn thử 115 sớm, sửa 125. Gió thêm 25, đổi 75 thành 50. LT-057 gợi tìm số hạng sau khi chọn 55, tải lại ghép 70. Đổi đề phải chuyển từ tổng 125 sang 135. Hai nút Phố đèn và Gió mới trùng vị trí, chạm cách 104 ms bị chặn, 516 ms mở được. Phù hợp với cơ chế chống chạm đúp, giữ nguyên. LT-058 tái hiện ở cả hai miền, lượt đầu bị ngắt khi kiểm tra SVG.
- 04:06 · Chơi lại cùng cảnh d16b91c và bản sửa 84898b3. Phố đèn giây 124 → 125 đánh dấu trống, 199 → 200 mới sáng đèn. Gió mới 209 → 210, tải lại giữ Đèn gấm, 1/4 và ví 28/20/8. Đầm sen 390 × 844, 25 + 50 = 45 + 30, đèn tắt ở 119, sáng ở 120. Hai đường còn khó tách ở đoạn cuối. Toán 4 Kết nối tập một Bài 19 tr.66–67, đổi phút sang giây và vận dụng so tổng với thời điểm. Vẫn có thể thử dần. Chưa quan sát học sinh, máy thật hoặc trình đọc màn hình.
- LT-018 · main 3D SwiftShader, nắng sáng 12 giây mỗi cảnh. Theo thứ tự 390 và 768, làng mới 8 người và thêm năm nhà 33 người, khoảng cách nhỏ nhất lúc 03 giờ là 0,634 và 0,635, làng đông 0,360 ở cả hai khổ (339 mẫu). Lượt 04 giờ là 0,637 và 0,640, làng đông 0,360 ở cả hai khổ (247 mẫu). Có che nhau khi đông, không trùng tọa độ trong mẫu. Chưa suy ra cùng nguyên nhân hoặc hiệu năng máy thật.
- Node 22.16, main 447/447, bản sửa 449/449, danh sách ngoại tuyến đạt. lac-smoke đạt bốn khổ sau khi kiểm tra trực tiếp CSS và so ảnh vì SVG ẩn vẫn có kích thước. offline-smoke qua hai khổ. LT-016 còn chờ iOS thật.

<a id="sen-89"></a>
### 21/12/2026 · 05:06 giờ Việt Nam · main 07e7fff 0.34.0 và [#170](https://github.com/linhhuynh3112-cyber/lang-trang/pull/170) 84898b3 0.35.0

- Chromium 131 Linux, hai hồ sơ riêng, hạt 160, 390 × 844, 2D ngoại tuyến, chạm mô phỏng, phím và chuột. Cả hai bản, Chợ nổi → Sân hội → Hội trống, Tí trước. Cho Na vào ở giây 40, sân trống 10 giây. Sửa thành 30, giữ 90. Hoa đăng thêm 15, thoát và tải lại còn 45, đổi mốc cuối thành 105 rồi nhập 1 phút 45 giây. Nhận Trống đồng 1/4. Bản thử thêm nút Gọi chim Lạc ngay dưới Lịch mới.
- Đầm sen, 45 + 50 muộn, thay một chặng thành 45 + 30. Gió thêm 15, rút chặng cuối từ 45 xuống 30. Gợi ý đàn sau hỏi phải cộng gì với 25 để hai đàn tới cùng lúc. Tải lại, ghép 50. Chạm thanh tua, 74 → 75 mới đánh dấu trống, 119 → 120 → 119 bật rồi tắt đèn đúng lúc. Hai đường vàng và xanh vẫn khó tách ở chặng cuối. Đổi đề, hai vị trí cũ cho 80, đến sớm. Ghép 60 + 30 và 50 + 40, thêm 50 và 10 giây gió, cùng về sau 150 giây. Tải lại giữ Sen hồng 1/4, ví 28/20/8.
- Toán 4 Kết nối tri thức với cuộc sống tập một, Bài 19 tr.66–67. Đổi phút ra giây, vận dụng so tổng và tìm số hạng còn thiếu. Đổi đề buộc đổi cách ghép nhưng vẫn thử dần được. Chưa quan sát học sinh giải thích, chưa thử máy thật hoặc trình đọc màn hình. LT-056 đến LT-058 chờ xác minh sau khi chủ dự án hợp nhất #170.
- LT-018 trên main, 3D SwiftShader, sáng nắng, 12 giây mỗi cảnh. 390 × 844 và 768 × 1024, làng mới 8 người có khoảng cách nhỏ nhất lần lượt 0,636 và 0,634. Thêm năm nhà, 33 người, cả hai khổ đều 0,360. Có che nhau ở làng đông, không thấy trùng tọa độ trong 336 mẫu. Chưa kết luận chung nguyên nhân hoặc suy ra hiệu năng máy thật.
- Node 22.16, main 447/447, nhánh 449/449, danh sách ngoại tuyến đạt. offline-smoke trên main qua hai khổ dọc, LT-016 còn chờ iOS thật. lac-smoke trên nhánh qua hai khổ dọc và hai khổ ngang.

<a id="vinh-89"></a>
### 21/12/2026 · 06:07 giờ Việt Nam · main c022f3c 0.34.0 và [#170](https://github.com/linhhuynh3112-cyber/lang-trang/pull/170) 0.35.0

- Chromium 131 Linux, 2D ngoại tuyến, hạt 82, 768 × 1024, chuột, phím và chạm mô phỏng. Hội diều trên hai bản, Mầm trước. Lan vào ở 35 giây bị chồng màn 10 giây. Sửa 45, giữ 120. Thêm 20 giây hoa đăng, tải lại giữ 65. Hạ màn 140, đổi 2 phút 20 giây, nhận Diều sáo. Trên nhánh có thêm Gọi chim Lạc.
- LT-056 · Vịnh ngọc trên 84898b3, hai nét chồng ở chặng cuối, khó ghép từng phép tính với đường tương ứng. [Ảnh trước và sau](https://github.com/linhhuynh3112-cyber/lang-trang/blob/6ab4c06d87a5887a6f768a91c2b5bd1504a9bdd4/docs/89/tach-dan.jpg) · 6ab4c06 cho tách từng đàn bằng một lần chọn, từ 0 lên 2 đường xem riêng. Tại giây 145, cả hai đều đã bay 35 trong 70 giây chặng cuối. Vẫn chung cung khi xem cả hai.
- Chơi lại ở hai khổ dọc, thêm 390 × 844. Thử 55 + 45 sớm, đổi thành 55 + 55. Gió thêm 20, rút 70 còn 50. LT-057, đàn sau chọn 65, xem gợi ý, tải lại ghép 45. LT-058, thử 179 → 180. Đổi đề, trống từ 110 xuống 85 giây. Giây 56, xanh ở chặng 1 (56/60), vàng ở chặng 2 (26/55). Hai đường 60 + 25 và 30 + 55 cùng kịp trống. Gió 15, chọn 40, tới trăng ở 140. Bay lại và tải lại, Ngọc biển 1/4, ví 28/20/8.
- Toán 4 Kết nối tập một Bài 19 tr.66–67, đổi phút ra giây, so hai tổng và tìm số hạng. Có thể kiểm tra từng chặng để giải thích vì sao hai đàn đến cùng lúc. Chưa quan sát học sinh, vẫn có thể thử dần. Kỉ vật chưa nổi bật ở sân làng như Hội đèn trăng.
- LT-018 · main 3D SwiftShader, đặt trời nắng, 12 giây mỗi cảnh ở hai khổ dọc. Làng mới 8 người, khoảng cách nhỏ nhất 1,000. Thêm 5 nhà, 33 người, nhỏ nhất 0,573 ở cả hai khổ. Vẫn thấy che nhau khi đông, không trùng tọa độ trong 336 mẫu. Chưa suy ra cùng nguyên nhân hay hiệu năng máy thật.
- Node 22.16, main 447/447, nhánh 449/449 trước và 450/450 sau. Đã sửa lỗi nút Đàn vàng bị xử lý như chọn miền trong bản thử cục bộ. Sau sửa, danh sách ngoại tuyến, lac-smoke bốn khổ và offline-smoke hai khổ đạt. Chưa thử iOS thật hoặc trình đọc màn hình. Giữ #170 cho chủ dự án, LT-056 đến LT-058 chờ main.

<a id="the-89"></a>
### 21/12/2026 · 07:07 giờ Việt Nam · Từ Hội sao đến hai thẻ cùng miền

- Chromium 131 Linux, hồ sơ thử riêng ngoại tuyến, hạt 83, 2D 390 × 844. Trên f22733f (0.34.0), Chợ nổi → Sân hội → Hội sao. Tí 65 giây rồi Lan 50, hạ màn ở 105 thì sớm 10. Sửa 115. Thêm 20 giây hoa đăng, nhập 85, thoát và tải lại vẫn giữ 85. Sửa 135 (2 phút 15 giây), nhận Sao vàng 1/4. Node 22.16 đạt 447/447.
- [#170](https://github.com/linhhuynh3112-cyber/lang-trang/pull/170) đã được hợp nhất lúc 07:01 trong khi thử. Không ghi vào nhánh cũ. Đã lấy lại main c92cc05 (0.35.0), kiểm tra và triển khai GitHub thành công. Chơi lại Ruộng bậc thang như trên 6ab4c06. Ghép 35 + 60, chọn 45 tới sớm, sửa 55, gặp gió 10 thì rút về 45. Đàn sau chọn 60, gợi ý hỏi số còn thiếu, tải lại ghép 35. Đèn tắt ở 149, sáng ở 150. Đổi đề, 70 + 65 trễ, sửa 70 + 35. Đàn sau 40 + 65, cả hai thêm 40 và gió 20 để về lúc 165.
- Vịnh ngọc, cùng chặng 40 nhưng cần thêm 70 để kịp trống 110. Đề sau ghép 60 + 25 và 30 + 55. Tua giây 56, đổi đàn thấy xanh 56/60 ở chặng một, vàng 26/55 ở chặng hai, đồng hồ đứng yên. Trống đổi ở 84 → 85, đèn đổi ở 139 → 140. Bay lại và tải lại vẫn 2/4, ví 28/20/8.
- Toán 4 Kết nối tri thức tập một, Bài 19 tr. 66–67. Đổi phút ra giây, tìm số hạng và so tổng. Ghép chặng có gió khó hơn đổi đơn vị trực tiếp. Việc tách đàn giúp giải thích hai đường khác nhau về cùng lúc, vẫn có thể thử dần. Cảnh ruộng và thuyền phân biệt rõ, nhưng hệ quả của kỉ vật khi về làng còn mờ so với Hội đèn trăng.
- LT-018 · Main c92cc05, SwiftShader 3D, hạt 83, đặt trời nắng, 12 giây mỗi cảnh. Khoảng cách nhỏ nhất ở 390 × 844 và 768 × 1024 lần lượt là 0,3669 và 0,3661 với 8 cư dân mới, 0,3654 và 0,3665 với 33 cư dân sau thêm 5 nhà. Làng đông còn che nhau trên màn hình. Không có cặp trùng tọa độ trong 283 mẫu. Không suy ra chung nguyên nhân hay tốc độ máy thật.
- [LT-059](#lt-059) còn mở. Main và bản bảo trì đạt 450/450, chỉ mục ngoại tuyến khớp. Bản sửa qua lac-smoke bốn khổ và offline-smoke hai khổ dọc. Chưa thử máy thật, trình đọc màn hình, hai lần ghi đồng thời hay quan sát học sinh.

<a id="cap-89"></a>
### 21/12/2026 · 08:06 giờ Việt Nam · So vị trí hai chặng đầu

- Main 062b418 sau #176 và [#175](https://github.com/linhhuynh3112-cyber/lang-trang/pull/175) tại 142ddd8, 0.35.0. Không có phản hồi chặn. CI đã đạt trên hai đầu nhánh. Môi trường chạy trình duyệt ngắt kết nối, trả HTTP 502 khi thử lại. Không có kết quả tự chơi, npm test cục bộ hay ảnh mới. Chưa xác minh lại LT-059, LT-018 ở làng mới và làng đông, ngoại tuyến, thưởng, 3D, hiệu năng, điều khiển hoặc khả năng tiếp cận. Chưa thử máy thật hay quan sát học sinh.
- [LT-060](#lt-060) · Kiểm tra độc lập bằng JavaScript trên dữ liệu giống nhau ở hai bản. Tám đề × hai trạng thái gió × 27 cách ghép = 432 tổ hợp. Mỗi trạng thái có ba đường đạt cả hai mốc. Số cặp vị trí tới trống còn đúng sau đổi đề là Đầm sen 0/3, Ruộng bậc thang 1/3, Vịnh ngọc 3/3, Phố đèn 3/3. Theo đối chiếu trước với Toán 4 Kết nối tri thức tập một Bài 19 tr. 66–67, trẻ luyện đổi phút ra giây và tìm số hạng. Bài ghép nhiều chặng khó hơn đổi đơn vị trực tiếp. Chưa chứng minh trẻ cần vận dụng lại phép cộng ở hai miền cuối.
- Tiếp theo dùng hai thẻ Phố đèn, thử lại đường cũ bằng phím và chạm rồi đối chiếu Đầm sen. Kiểm tra nguồn kết quả, ví, dấu sau tải lại. Giữ #175 cho chủ dự án. Chưa chuyển mục.

<a id="doi-90"></a>
### 21/12/2026 · 09:21 giờ Việt Nam · Hai thẻ và hai thuyền

- Main 3dd1d1c sau #175 và #177, 0.35.0, khôi phục kết nối. Chromium 131 Linux, 2D ngoại tuyến, hạt 84. [LT-059](#lt-059) đã xác minh. Thẻ hai tua về 0, thẻ một đổi đề, End báo ngay và chuyển tiêu điểm tới thông báo. Thẻ hai bấm Bay thử sau chiến thắng của thẻ một thấy rõ nguồn kết quả. Xoay ngang rồi tải lại vẫn đúng ở Ruộng bậc thang 390 × 844 (150 → 165 giây), Đầm sen và Phố đèn 768 × 1024 (120 → 150 và 200 → 210). Dấu từng miền giữ một lần, ví 28/20/8.
- [LT-060](#lt-060) xác nhận trên giao diện. Phố đèn trên rồi dưới vẫn đúng ở cả hai đề (75 + 50, 70 + 65). Đầm sen trên rồi giữa đến 115 thay vì 90. Đổi 55 thành 30, ghép đàn sau 50 + 40, trăng lên ở 150. Trên [#178](https://github.com/linhhuynh3112-cyber/lang-trang/pull/178) tại ed6227e, 0.36.0, Phố đèn dùng lại vị trí được 145 thay vì 135. Sửa riêng 75 thành 65, qua gió 15 và tải lại ở 210. Cặp vị trí đúng lặp từ 7/12 xuống 0/12, giữ nguyên chỉ số cũ. [Ảnh và phiếu 90](https://github.com/linhhuynh3112-cyber/lang-trang/blob/ed6227e6ed23da86d44b0f213dd97f6427465736/docs/90/README.md).
- Trong phút đầu ở Sân hội, trẻ có thể chuyển một đèn làm cả hai thuyền đổi thời gian. Bến đa, Rồng muộn và Sen sớm 5 giây, đổi hai đèn giữ bốn đèn rồi chia lại khi nước đổi. Cùng về ở 95. Thẻ cũ báo đổi và hoàn thành. Phố lụa thoát, quay lại ngoại tuyến, đạt 165 rồi 185 giây, vẫn một đèn. Toán 4 Kết nối tri thức tập một Bài 19 tr. 66–67. Đổi phút ra giây rồi cân hai tổng là vận dụng khó hơn đổi đơn vị, vẫn có thể thử mò. Chưa quan sát học sinh.
- Sông, mái chèo, đèn trên thuyền và ở sân giúp đọc kết quả. Câu chuyện từng bến còn ngắn. Đã sửa sông co trái khi đua dọc. Hai khổ dọc, 844 × 390, 1280 × 800, chuột, chạm và phím mô phỏng. Sân hội 2D hạt 84, p95 khoảng khung qua 75 mẫu ở 390 và 768 lần lượt 33,3 và 50,1 ms trên main, đều 16,8 trên nhánh. Mẫu ngắn, chưa suy ra máy thật. Chưa thử iOS [LT-016](#lt-016) hay trình đọc màn hình.
- [LT-018](#lt-018) trên main 3D SwiftShader, hạt 84, nắng, 12 giây mỗi cảnh. Làng mới 8 người ở 390 và 768 gần nhất cùng 1 ô (126 và 53 mẫu). Thêm năm nhà, 33 người cùng 0,573 ô (80 và 54 mẫu). Còn che nhau ở tầm chơi, không trùng tọa độ trong 313 mẫu. Chưa kết luận cùng nguyên nhân.
- Main 450/450, nhánh 464/464, chỉ mục ngoại tuyến khớp. twin-smoke và lac-smoke qua bốn khổ, offline-smoke qua hai khổ dọc. Chưa thấy P0 mới. Kiểm tra lại LT-060 và đèn trên main trước khi đóng.
- 09:24 · GitHub xác nhận [#178](https://github.com/linhhuynh3112-cyber/lang-trang/pull/178) đã hợp nhất, main 59e9b62 trùng cây đã thử. [Kiểm thử và triển khai](https://github.com/linhhuynh3112-cyber/lang-trang/actions/runs/50713850498) thành công, chạy lại 464/464 và chỉ mục ngoại tuyến. Chromium ngoại tuyến hạt 84. Phố đèn 768 × 1024 muộn 10 giây với cặp cũ, sửa 75 thành 65, tải lại ở 210. Vịnh ngọc trên rồi giữa được 75 thay vì 85, thay 45 bằng 55, đàn sau 60 + 25. Tải lại ở 140, giữ 2/4. Đóng LT-060. Bến đa 390 × 844, đổi hai đèn mỗi lần, đua lại, thoát và tải lại vẫn đúng 95 giây, một đèn, ví 28/20/8. Dừng ở Mục 90. Phiên sau lấy main mới, kiểm tra PR và nhật ký trước khi chọn việc. LT-016 còn cần máy iOS thật.

<a id="dom-91"></a>
### 21/12/2026 · 10:21 · Đôi thuyền và đom đóm · giờ Việt Nam

- Đã đối chiếu #178, #179, bàn giao 09:24 và main ec46ef2, 0.36.0. Chợ nổi → Sân hội → Đôi thuyền. Vịnh đá sai 15, đổi 35 với 50, sau nước đổi thoát rồi tải lại, chuyển 20. Cùng về ở 140, đua lại giữ đèn. [LT-058](#lt-058) chỉ tái hiện lời kể khi tua ở Vịnh đá và Đầm súng.
- [#180](https://github.com/linhhuynh3112-cyber/lang-trang/pull/180) 0.37.0. [Phiếu và ảnh](https://github.com/linhhuynh3112-cyber/lang-trang/blob/33713e9d3325e177516ff39694b128a2ea467b8a/docs/91/README.md). Ở Vịnh đá, bật sớm làm ếch thức, tắt ở 20 đàn dừng, sửa 15 + 60. Lượt sau giữ 35, giảm 110 xuống 105 bằng một phím. Đổi đề phải tìm 40 → 60 rồi 90 → 155. Một sao, ví 28/20/8. Đầm súng lùi 40 về 35, thoát và tải lại ngoại tuyến giữ mốc 55, thêm 65 tới trống 120. Mục tiêu rõ khi tới bến, đường vào còn sâu. Cảnh đầm 2D có phản hồi trên vật, hệ quả truyện mới dừng ở tổ đom đóm và dấu sao.
- Toán 4 Kết nối tri thức tập một Bài 19 tr. 66–67, m-unit và m-add. Đổi phút giây, cộng rồi tính khoảng sáng là bước vận dụng tự soạn. Có thể dò theo lời nhắc. Chưa quan sát trẻ giải thích.
- [LT-018](#lt-018) trên main, Chromium 131 Linux 3D SwiftShader, nắng, 12 giây mỗi cảnh. Theo thứ tự 390 × 844 và 768 × 1024, làng mới 12 người gần nhất 0,413/0,413 ô (30/21 mẫu). Thêm 5 nhà cấp 2, 32 người còn 0,242/0,247 ô (25/17 mẫu). Có che khuất, chưa thấy trùng tọa độ. Chưa kết luận chung nguyên nhân.
- Main 464/464, nhánh 473/473. Kiểm tra chỉ mục ngoại tuyến, twin-smoke và glow-smoke bốn khổ, offline-smoke hai khổ dọc. Chạm, chuột, phím mô phỏng. Cảnh bay 390 sau bỏ bóng di động, p95 qua 70 khoảng khung mỗi lần là 16,8 và 16,7 ms. Chưa thấy P0 mới. Chưa thử máy thật, trình đọc hay iOS [LT-016](#lt-016). Chờ kiểm tra LT-058 trên main.
- 10:29 · [#180](https://github.com/linhhuynh3112-cyber/lang-trang/pull/180) đã hợp nhất tại [fa52c2f](https://github.com/linhhuynh3112-cyber/lang-trang/commit/fa52c2f70e859646c5fc562d2d767a43913dd1c5), 0.37.0. Trên [fc83020](https://github.com/linhhuynh3112-cyber/lang-trang/blob/fc830209899bec13178bf3861a4ffaf156341304/docs/91/README.md), đã sửa hai thanh trượt thiếu tên trong cây trợ năng Chromium và kiểm tra tên Lúc bật, Sáng trong ở bốn khổ. Chưa nghe bằng trình đọc thật. Actions, triển khai Pages và kiểm tra lại 473/473 cùng chỉ mục ngoại tuyến trên main đều qua.
- Chơi lại trên main, Vịnh đá 390 × 844 báo chưa rời bến, đang thắp đèn và nhận Sao biển đúng 0/139/140. Bật sớm, tắt sớm, tắt muộn rồi sửa, tải lại giữ tổ 35 → 140. Đầm súng 768 × 1024, lời đúng 0 và 120, lùi 40 về 35. Mở lại giữ 55, chỉnh 65, dẫn về, tải lại còn tổ 55 → 120. Hai hồ sơ thử đều giữ ví 28/20/8. Đóng LT-058. Dừng sau Mục 91. Lượt sau lấy main mới, đọc nhánh nhật ký và đối chiếu #181. Vẫn cần iOS thật cho LT-016.

<a id="cau-92"></a>
### 21/12/2026 · 11:18–11:21 giờ Việt Nam · 0.37.0 → 0.38.0 · Cầu tre chở quà

- Sau #180 và #181, main ce01e14. Chromium 131 Linux, hồ sơ riêng, chuột, phím, chạm mô phỏng. 768 × 1024, Bến đa, sửa lệch 5 giây, hai thuyền tới giây 95. Tua đầu không báo sớm (LT-058). Bật trễ lúc 30, sửa về 25. Đàn sau tải lại ngoại tuyến giữ 40, sáng thêm 55. Cá chép ★, ví 28/20/8. Chơi lại trên nhánh cùng kết quả.
- LT-018, WebGL SwiftShader, thung lũng 82 nắng, đo vị trí cư dân trong 12 giây mỗi cảnh. Theo thứ tự 390 × 844 và 768 × 1024, làng chưa xây thêm 12 người có khoảng cách nhỏ nhất 0,412661 và 0,412729 trong 54 và 44 mẫu. Thêm 5 nhà cấp 2 ở hàng 2 từ x = −3 tới 1, 32 người còn 0,241902 và 0,242054 trong 61 và 34 mẫu. Không suy từ che khuất ra trùng tọa độ hay cùng nguyên nhân.
- [Ảnh và phiếu #182](https://github.com/linhhuynh3112-cyber/lang-trang/blob/6e9bb55c8d3d3ad277e9db216846f20b4d0c9f35/docs/92/README.md). LT-012, 390 × 844, Đồi chè 3/4/5 → 4/3/5 sau một chạm. Bỏ 7 giữ 11 chọn 16, tăng B hai lần, thoát và tải lại vẫn 4/5/3. Đổi đề lấy 23 và 20, lùi A hai lần, vẫn một sao. Bến sen 768 × 1024 nhận hoa đăng. Toán 4 Kết nối tri thức tập một bài 2 tr. 9, ôn cộng trừ, tự soạn ba hiệu nhỏ. Cảnh SVG cho thấy tre hụt và Trâu dừng, câu chuyện dừng ở giao quà. Còn thiếu phản ứng ở làng 3D và quan sát cách trẻ nghĩ. 473/473 trên gốc, 482/482 trên nhánh, chỉ mục và chuyển bản ngoại tuyến qua. Chưa thử máy thật, trình đọc, nhiệt hay pin. Ưu tiên LT-016 trên iOS. Không thấy P0 mới trong ca này.
- [#182](https://github.com/linhhuynh3112-cyber/lang-trang/pull/182) đã hợp nhất tại [91fbcf8](https://github.com/linhhuynh3112-cyber/lang-trang/commit/91fbcf8725cb01c72ef7098768b6a2c206e339e8). Actions và triển khai Pages thành công. Trên main mới, kiểm lại 482/482 và chỉ mục ngoại tuyến. Chơi lại hai đề Đồi chè, thoát giữa lượt, giữ mốc 11, thay 7 bằng 16. Mở lại đúng cầu, không cộng sao lần hai. Bến sen vẫn sáng sau khi tải lại, cả hai hồ sơ giữ ví 28/20/8. Xem [#183](https://github.com/linhhuynh3112-cyber/lang-trang/pull/183). Dừng sau Mục 92, lấy main mới đầu lượt tới.

<a id="gach-93"></a>
### 21/12/2026 · 15:16 giờ Việt Nam · 0.38.0 → 0.39.0 · Sân gạch hoa

- Bổ sung phần kiểm tra sau #182 từ lượt 11 giờ còn thiếu trên #183. Main 91fbcf8, Chromium 131 Linux, hồ sơ riêng, phím, chuột và chạm mô phỏng ngoại tuyến. Xóm gốm 390 × 844, giữ 12 thay 21 bằng 17, lùi A một mét, tải lại giữ 5/4/5, nhận mái ngói. Bản Mây 768 × 1024 chọn 22 rồi 18, lùi B hai lần được 5/4/6, tải lại vẫn có cờ. Ví 28/20/8. Thử lại hai cầu trên nhánh cùng kết quả.
- LT-018, WebGL SwiftShader, Trái Đất thung lũng 82 nắng, lấy mẫu 12 giây mỗi cảnh. 390 và 768 lần lượt có 41 và 27 mẫu với 12 người khi chưa xây thêm, khoảng cách nhỏ nhất 0,41285 và 0,41273. Thêm năm nhà cấp 2 hàng 2 từ x = −3 đến 1, 32 người, 39 và 27 mẫu, nhỏ nhất 0,24220 và 0,24189. Chen gần và che hình chưa chứng minh chung nguyên nhân với lỗi trùng tọa độ.
- [Ảnh và phiếu #184](https://github.com/linhhuynh3112-cyber/lang-trang/blob/bfdc8f7be601a2ea40b76075b5b8d116137d9e04/docs/93/README.md). LT-012, Toán 4 Kết nối tri thức tập một bài 18 tr. 60–62. Tự soạn đo hai cạnh, trừ hồ rồi đổi đơn vị. Xóm gốm nhập 7 thay 4 và 16 thay 12. Sửa riêng từng số. Khi ghép bị kẹt, Gợi ý khoanh viên ngang đầu, Enter nhấc một lần, giữ hai viên dọc 4 m² cả sau tải lại. Đã thử hai cách lát 12 m² và sân 1 800 dm². Vẫn một hoa. Bản Mây từ chối gạch lấn hồ, ra ngoài, chồng nhau. Nhấc hai viên bên phải, sửa kín, mở lại giữ hoa văn. Cảnh SVG phản hồi trực tiếp, chưa có đoàn múa trong làng 3D. Dấu hoa riêng trình duyệt. Không thấy P0 trong ca đã chơi.
- 482/482 trên gốc, 492/492 trên nhánh. Hai kịch bản cầu và sân ở bốn khổ, chỉ mục và chuyển phiên bản ngoại tuyến qua. Số đo 3D chịu ảnh hưởng tải máy, chưa suy ra FPS. Ưu tiên LT-016 iOS, LT-012 quan sát học sinh và LT-003 chạm nhanh. Chưa thử máy thật hay trình đọc.
- 15:19 · [#184](https://github.com/linhhuynh3112-cyber/lang-trang/pull/184) đã hợp nhất tại [67c3a8c](https://github.com/linhhuynh3112-cyber/lang-trang/commit/67c3a8c35541d3c9adf6e6b752ac2dcb3839de74). Đã xác minh trên main và kiểm tra Actions, Pages thành công. Chơi lại Xóm gốm, sửa mốc 7 thành chiều ngang 4, sửa 16 thành 12, tải lại còn 4 m². Đổi sân 1 800 dm² rồi trở về sân 12 m² lát cách khác, vẫn 1/4 hoa. Bản Mây còn hoa văn sau khi tải lại. Ví 28/20/8, 492/492 và chỉ mục ngoại tuyến qua. Giữ LT-012 mở. Dừng sau Mục 93, lần sau đọc main mới và [#183](https://github.com/linhhuynh3112-cyber/lang-trang/pull/183).

<a id="ruoc-94"></a>
### 21/12/2026 · 16:18 giờ Việt Nam · Rước rồng đêm hội

- 0.39.0 tại 5626fbe sau #183 và #184. Chromium 131 Linux hồ sơ riêng, nắng, Người, thung lũng Trái Đất hạt 82. Không có PR mở đầu lượt. Trên 2D ngoại tuyến, 390 × 844 sửa chiều ngang và trừ hồ ở Đồi chè, gỡ một viên sau tải lại. 768 × 1024 thử lấn hồ rồi lát đủ Bến sen. Cả hai mở hội, giữ ví 28/20/8.
- LT-018, WebGL SwiftShader 12 giây mỗi cảnh. Làng chưa xây thêm 12 người ở hai khổ trên, 40 và 42 mẫu, khoảng cách nhỏ nhất 0,41276 và 0,41274. Thêm 5 nhà cấp 2 hàng 2, 32 người, 64 và 27 mẫu, nhỏ nhất 0,24220 và 0,24126. Còn chen gần và khuất ở tầm chơi, không có cặp bằng 0 trong mẫu. Thời gian vẽ ở 135% biến động khi đo lại, không suy ra FPS hay hiệu năng máy thật.
- 0.40.0 · [#185](https://github.com/linhhuynh3112-cyber/lang-trang/pull/185) từ 52a17d2, [đã hợp nhất](https://github.com/linhhuynh3112-cyber/lang-trang/commit/cb9acbf617201268a00bf9242ad53e7fb761504b). [Phiếu và ảnh](docs/94/README.md). Thử lại trên main cb9acbf, Đồi chè chặn ao, tải lại giữ đường, một chạm bỏ rẽ sai, sửa hai phép đo 12 → 10 m. Bến sen đổi thế 11 → 13 m. Ấn vẫn 1/4 mỗi hồ sơ, ví không đổi. Rồng nối theo đường, hai đèn sáng theo thứ tự, một chạm từ kết quả lát. Câu chuyện Lan và Tí còn ngắn, hệ quả giới hạn ở sân 2D. LT-012, Toán 4 Kết nối tri thức tập một, Bài 4 trang 16 bài tập 3. Biểu thức hai chữ gắn với đường tự chọn, phần lập đường khó hơn bài tính riêng.
- 492/492 → 502/502, Rước rồng và Sân gạch qua bốn khổ, kiểm tra ngoại tuyến và chuyển bản qua hai khổ sau lần chờ Cài đặt quá hạn. Actions và Pages thành công. Chưa thấy P0 mới. Ưu tiên LT-016 trên iOS thật, LT-012 quan sát học sinh và LT-003 chạm nhanh máy thật. Chưa thử trình đọc. Kết thúc Mục 94, lần sau đọc main mới và kiểm tra các PR trước khi chọn việc.
